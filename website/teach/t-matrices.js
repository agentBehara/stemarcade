// Matrices (Addition & Multiplication) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='matrices', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GAT=function(p,r,ex){ const BA=mul2(r.B,r.A), AB=mul2(r.A,r.B); return [tx('g1',{ab:mat(AB),ba:mat(BA)}),tx('g2')]; }, GAP=function(p,r,ex){ const k=pick([2,3,-1,0.5]), A=pick([[[2,4],[1,3]],[[6,0],[2,8]],[[1,-2],[3,5]]]);
  const qa={q:tx('qk',{k,A:mat(A)}),steps:[tx('sk1',{k}),`kA = [${k} × ${A[0][0]}, ${k} × ${A[0][1]}; ${k} × ${A[1][0]}, ${k} × ${A[1][1]}]`],ans:'kA = '+mat(A.map(row=>row.map(v=>k*v)))};
  const S=pick([[0.8,0.3,0.5],[0.9,0.2,0.6],[0.7,0.4,0.5]]), P=[[S[0],S[1]],[1-S[0],1-S[1]]], x=[S[2],1-S[2]], y=[P[0][0]*x[0]+P[0][1]*x[1],P[1][0]*x[0]+P[1][1]*x[1]];
  const qb={q:tx('qmk',{a:fmt(S[0]*100),b:fmt((1-S[1])*100),x:fmt(S[2]*100)}),steps:[`P = ${mat(P)},  x₀ = [${fmt(x[0])}; ${fmt(x[1])}]`,`x₁ = P x₀ = [${fmt(S[0])} × ${fmt(x[0])} + ${fmt(S[1])} × ${fmt(x[1])}; ${fmt(1-S[0])} × ${fmt(x[0])} + ${fmt(1-S[1])} × ${fmt(x[1])}]`],ans:`x₁ = [${fmt(y[0],3)}; ${fmt(y[1],3)}] → ${fmt(100*y[0],3)} % · ${fmt(100*y[1],3)} %`};
  const T=pick([[[[0,-1],[1,0]],'r90'],[[[1,0],[0,-1]],'rx'],[[[2,0],[0,2]],'d2'],[[[0,1],[1,0]],'ryx']]), v=pick([[3,1],[2,5],[-1,4]]);
  const w=[T[0][0][0]*v[0]+T[0][0][1]*v[1],T[0][1][0]*v[0]+T[0][1][1]*v[1]];
  const qc={q:tx('qv',{M:mat(T[0]),x:v[0],y:v[1]}),steps:[`[${T[0][0][0]} × ${v[0]} + ${T[0][0][1]} × ${v[1]}; ${T[0][1][0]} × ${v[0]} + ${T[0][1][1]} × ${v[1]}]`,tx('tv.'+T[1])],ans:`(${w[0]}, ${w[1]})`};
  return [qa,qb,qc]; };
const SUB=['₁','₂'], KEYS=['a11','a12','a21','a22','b11','b12','b21','b22'];
const A_=p=>[[p.a11,p.a12],[p.a21,p.a22]], B_=p=>[[p.b11,p.b12],[p.b21,p.b22]];
const mat=M=>`[${fmt(M[0][0])}, ${fmt(M[0][1])}; ${fmt(M[1][0])}, ${fmt(M[1][1])}]`;
const OPS=['×','+','Aᵀ','A = P + Q','xₙ₊₁ = P xₙ'], MODE=op=>['mul','add','tr','pq','mk'][Math.max(0,OPS.indexOf(op))];
// mode 5 (US AP Precalculus): a 2-state Markov chain. P = the columns of A scaled to add to 1; x₀ = (b₁₁, b₂₁) scaled to add to 1  MARKOV_DONE
const markov=(A,B)=>{ const P=[[0,0],[0,0]]; for(let j=0;j<2;j++){ const s=A[0][j]+A[1][j]; for(let i=0;i<2;i++) P[i][j]=s>0?A[i][j]/s:(i===j?1:0); }
  const s0=B[0][0]+B[1][0], x0=s0>0?[B[0][0]/s0,B[1][0]/s0]:[0.5,0.5], xs=[x0]; for(let n=0;n<8;n++){ const v=xs[n]; xs.push([P[0][0]*v[0]+P[0][1]*v[1],P[1][0]*v[0]+P[1][1]*v[1]]); }
  const a=P[1][0], b=P[0][1], ss=a+b>1e-12?[b/(a+b),a/(a+b)]:x0; return {P,x0,xs,ss}; };
const vec=v=>`[${fmt(v[0],3)}; ${fmt(v[1],3)}]`, pc=v=>fmt(100*v,3)+' %';
function drawMk(c,W,H,r,t){ const M=r.M, P=M.P, fin=t>=999, n=fin?8:Math.floor(t*0.75)%9, f=fin?1:(t*0.75)%1, x=M.xs[n];
  sky(c,W,H,THEME.sky2,THEME.sky); c.save();
  const S=[[150,250],[430,250]], R=58, COL=[THEME.vel,THEME.force];
  // arrows: stay loops and moves, each labelled with its probability
  const loop=(k,pv)=>{ const [cx,cy]=S[k]; c.strokeStyle=COL[k]; c.lineWidth=2+4*pv; c.beginPath(); c.arc(cx,cy-R-30,32,Math.PI*0.75,Math.PI*2.25); c.stroke(); label(c,fmt(pv,3),cx,cy-R-78,COL[k],15); };
  const move=(a,b,pv,up)=>{ const [x1,y1]=S[a], [x2,y2]=S[b], my=up?y1-95:y1+95, sx=x1+(x2>x1?R:-R)*0.75, ex=x2+(x2>x1?-R:R)*0.75, sy=y1+(up?-R:R)*0.55;
    c.strokeStyle=COL[a]; c.lineWidth=2+4*pv; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo((x1+x2)/2,my,ex,sy); c.stroke();
    const tx0=ex, ang=Math.atan2(sy-my,ex-(x1+x2)/2); c.fillStyle=COL[a]; c.beginPath(); c.moveTo(tx0,sy); c.lineTo(tx0-14*Math.cos(ang-0.4),sy-14*Math.sin(ang-0.4)); c.lineTo(tx0-14*Math.cos(ang+0.4),sy-14*Math.sin(ang+0.4)); c.closePath(); c.fill();
    label(c,fmt(pv,3),(x1+x2)/2,up?my+10:my-10,COL[a],15);
    // a moving dot shows the share flowing along this arrow during the step
    if(!fin&&pv>0){ const u=f, qx=(1-u)*(1-u)*sx+2*(1-u)*u*(x1+x2)/2+u*u*ex, qy=(1-u)*(1-u)*sy+2*(1-u)*u*my+u*u*sy; c.fillStyle=THEME.gold; c.beginPath(); c.arc(qx,qy,4+5*pv,0,7); c.fill(); } };
  loop(0,P[0][0]); loop(1,P[1][1]); move(0,1,P[1][0],true); move(1,0,P[0][1],false);
  S.forEach(([cx,cy],k)=>{ c.fillStyle=THEME.panel; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
    c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.clip(); c.fillStyle=COL[k]; c.globalAlpha=0.45; c.fillRect(cx-R,cy+R-2*R*x[k],2*R,2*R*x[k]); c.restore();
    c.strokeStyle=COL[k]; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    label(c,'S'+SUB[k],cx,cy-16,THEME.ink,18); label(c,pc(x[k]),cx,cy+16,THEME.ink,15); });
  label(c,tx('c.step',{n})+':  x'+String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])+' = '+vec(x),290,440,THEME.gold,16);
  // right: share of S₁ at each step, heading for the steady state
  const gx=620, gy=110, gw=300, gh=230, bw=gw/9;
  c.fillStyle=THEME.panel; rr(c,gx-14,gy-40,gw+28,gh+80,12); c.fill(); label(c,'S₁: x₀ … x₈',gx+gw/2,gy-22,THEME.vel,14);
  c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  for(let i=0;i<=n;i++){ const h=gh*M.xs[i][0]; c.fillStyle=i===n?THEME.gold:THEME.vel; c.globalAlpha=i===n?1:0.6; c.fillRect(gx+i*bw+4,gy+gh-h,bw-8,h); c.globalAlpha=1; }
  const sy=gy+gh-gh*M.ss[0]; c.strokeStyle=THEME.good; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(gx,sy); c.lineTo(gx+gw,sy); c.stroke(); c.setLineDash([]);
  label(c,tx('v.ss')+' '+pc(M.ss[0]),gx+gw/2,clamp(sy-14,gy+8,gy+gh-8),THEME.good,13);
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let i=0;i<9;i++) c.fillText(String(i),gx+i*bw+bw/2,gy+gh+5);
  readout(c,['P = '+mat(P.map(row=>row.map(v=>+v.toFixed(3)))),'xₙ₊₁ = P xₙ','s = P s = '+vec(M.ss)],610,400);
  c.restore(); }
const T_=M=>[[M[0][0],M[1][0]],[M[0][1],M[1][1]]], hlf=(A,s)=>A.map((row,i)=>row.map((v,j)=>(v+s*A[j][i])/2));
const mul2=(A,B)=>[0,1].map(i=>[0,1].map(j=>A[i][0]*B[0][j]+A[i][1]*B[1][j]));
// what kind of 2 × 2 matrix A is (keys of the ty.* strings)
const kinds=A=>{ const d=A[0][1]===0&&A[1][0]===0, z=d&&A[0][0]===0&&A[1][1]===0, sc=d&&A[0][0]===A[1][1], out=['sq'];
  if(z) out.push('zero'); else if(sc&&A[0][0]===1) out.push('id'); else if(sc) out.push('sc'); else if(d) out.push('diag');
  if(A[0][1]===A[1][0]) out.push('sym'); return out; };
const cellTxt=(p,i,j,C)=>{ const A=A_(p), B=B_(p), n='c'+SUB[i]+SUB[j]+' = ', m=MODE(p.op);
  if(m==='tr') return 'a'+SUB[i]+SUB[j]+' = '+fmt(A[i][j])+' → (Aᵀ)'+SUB[j]+SUB[i]+' = '+fmt(A[i][j]);
  if(m==='pq') return 'p'+SUB[i]+SUB[j]+' = ½('+fmt(A[i][j])+' + '+fmt(A[j][i])+') = '+fmt((A[i][j]+A[j][i])/2)+', q'+SUB[i]+SUB[j]+' = ½('+fmt(A[i][j])+' − '+fmt(A[j][i])+') = '+fmt((A[i][j]-A[j][i])/2);
  return (p.op==='+')?n+`${fmt(A[i][j])} + ${fmt(B[i][j])} = ${fmt(C[i][j])}`:n+`${fmt(A[i][0])} × ${fmt(B[0][j])} + ${fmt(A[i][1])} × ${fmt(B[1][j])} = ${fmt(C[i][j])}`; };
const LOOK={shop:{ic:'🏪',col:'#ff8a3d'},league:{ic:'⚽',col:'#3ddc97'},image:{ic:'🖼️',col:'#9aa3d4'},routes:{ic:'🛣️',col:'#ffc94d'}};
const P={}; KEYS.forEach(k=>{ P[k]={l:'p.'+k,u:'',min:0,max:255,step:1}; }); P.op={l:'p.op',choice:OPS};
TB.topic({
id:ID, subj:'math', ord:24, short:"C = A × B",
hint:[],
route:[{re:'\\[\\s*\\[', kw:'mb', s:10}],   // a matrix written [[a, b], [c, d]] or the word "matrix" (any language) belongs here
formula:'cᵢⱼ = aᵢ₁·b₁ⱼ + aᵢ₂·b₂ⱼ',
params:P,
examples:[
  {id:'shop',set:{a11:20,a12:15,a21:30,a22:10,b11:10,b12:3,b21:40,b22:8,op:'×'}},
  {id:'league',set:{a11:9,a12:1,a21:7,a22:6,b11:3,b12:2,b21:1,b22:1,op:'×'}},
  {id:'image',set:{a11:60,a12:120,a21:200,a22:90,b11:40,b12:40,b21:40,b22:40,op:'+'}},
  {id:'routes',set:{a11:2,a12:1,a21:1,a22:3,b11:1,b12:2,b21:2,b22:1,op:'×'}}
],
calc(p){ const A=A_(p), B=B_(p), C=[[0,0],[0,0]], op=p.op==='+'?'+':'×', mode=MODE(p.op);
  for(let i=0;i<2;i++) for(let j=0;j<2;j++) C[i][j]=op==='+'?A[i][j]+B[i][j]:A[i][0]*B[0][j]+A[i][1]*B[1][j];
  const At=T_(A), Pm=hlf(A,1), Qm=hlf(A,-1);
  return {A,B,C,op,mode,At,P:Pm,Q:Qm,ABt:T_(mul2(A,B)),sym:A[0][1]===A[1][0],M:markov(A,B)}; },
vals(p,r,ex){ const ty=[tx('v.ord'),'2 × 2 · '+kinds(r.A).map(k=>tx('ty.'+k)).join(', ')];
  if(r.mode==='mk'){ const M=r.M; return [['P',mat(M.P.map(row=>row.map(v=>+v.toFixed(3))))],['x₀',vec(M.x0)],['x₁ = P x₀',vec(M.xs[1])],['x₂ = P x₁',vec(M.xs[2])],[tx('v.ss'),vec(M.ss)]]; }
  if(r.mode==='tr') return [['A',mat(r.A)],['Aᵀ',mat(r.At)],[tx('k.sym'),tx(r.sym?'v.yes':'v.no')],['(AB)ᵀ = BᵀAᵀ',mat(r.ABt)],ty];
  if(r.mode==='pq') return [['A',mat(r.A)],['P = ½(A + Aᵀ)',mat(r.P)],['Q = ½(A − Aᵀ)',mat(r.Q)],[tx('v.c11'),cellTxt(p,0,1,r.C)],ty];
  return [['A',mat(r.A)],['B',mat(r.B)],['C = A '+r.op+' B',mat(r.C)],[tx('v.c11'),cellTxt(p,0,0,r.C)],ty]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const A=r.A, B=r.B, C=r.C, f=v=>fmt(v), id=ex.id, out=[], S=(k,v)=>tx('sw.'+k,v), q=(v,k)=>S('n.'+k+(v===1?'1':'N'),{n:fmt(v)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and tables are filled in with {placeholders}; counted words ("1 pen"/"2 pens") are keys too.
  if(r.mode==='mk'){ const M=r.M, P=M.P;
    out.push(S('mk1'));
    out.push(S('mk2',{s1:pc(P[0][0]),m1:pc(P[1][0]),m2:pc(P[0][1]),s2:pc(P[1][1])}));
    out.push(S('mk3',{a:pc(M.x0[0]),b:pc(M.x0[1]),c:pc(M.xs[1][0]),d:pc(M.xs[1][1])}));
    out.push(S('mk4',{ss:pc(M.ss[0])}));
    out.push(S('tryMk')); return out; }
  if(r.mode==='tr'||r.mode==='pq'){
    out.push(S('tab',{a:f(A[0][0]),b:f(A[0][1]),c:f(A[1][0]),d:f(A[1][1])}));
    out.push(S('tr'));
    if(r.mode==='tr'){ out.push(S('swap',{b:f(A[0][1]),c:f(A[1][0])}));
      out.push(S(r.sym?'sym':'nsym',{b:f(A[0][1]),c:f(A[1][0])})); }
    else { out.push(S('pq1',{P:mat(r.P)}));
      out.push(S('pq2',{Q:mat(r.Q)})); }
    out.push(S('tryTr')); return out; }
  const st={shop:()=>S('st.shop',{a:q(A[0][0],'pen'),b:q(A[0][1],'book'),c:f(A[1][0]),d:f(A[1][1]),p1:f(B[0][0]),p2:f(B[1][0]),g1:f(B[0][1]),g2:f(B[1][1])}),
    league:()=>S('st.league',{w1:q(A[0][0],'win'),d1:q(A[0][1],'draw'),w2:q(A[1][0],'win'),d2:q(A[1][1],'draw'),pw:f(B[0][0]),pd:f(B[1][0])}),
    routes:()=>S('st.routes',{r1:q(A[0][0],'road'),r2:f(A[0][1])}),image:()=>S('st.image')};
  out.push((st[id]||st.shop)()+' '+S('matrix'));
  if(r.op==='+'){ out.push(S('add'));
    out.push(S('addTL',{a:f(A[0][0]),b:f(B[0][0]),c:f(C[0][0])})+(id==='image'&&Math.max(...C.flat())>255?' '+S('white'):'')); }
  else { out.push(S('mul'));
    out.push(S('mulTL',{a:f(A[0][0]),b:f(B[0][0]),c:f(A[0][1]),d:f(B[1][0]),e:f(C[0][0])})+' '+(['shop','league','routes'].includes(id)?S('tl.'+id):''));
    out.push(S(['shop','league','routes'].includes(id)?'bl.'+id:'bl',{a:f(A[1][0]),b:f(B[0][0]),c:f(A[1][1]),d:f(B[1][0]),e:f(C[1][0])})); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const C=r.C, k={a11:fmt(p.a11),a12:fmt(p.a12),b11:fmt(p.b11),b21:fmt(p.b21),c11:fmt(C[0][0]),c12:fmt(C[0][1]),c21:fmt(C[1][0]),c22:fmt(C[1][1])};
  const add=r.op==='+', t2=add?(ex.id==='image'?'t2.image':'t2.add'):(ex.id==='image'?'t2.mul':'t2.'+ex.id);
  const ty=tx('t5',{t:kinds(r.A).map(q=>tx('ty.'+q)).join(', ')});
  if(r.mode==='mk'){ const M=r.M, P=M.P, o={p11:pc(P[0][0]),p21:pc(P[1][0]),p12:pc(P[0][1]),p22:pc(P[1][1]),x0:vec(M.x0),x1:vec(M.xs[1]),ss:vec(M.ss)}; return [tx('mk.t1',o),tx('mk.t2',o),tx('mk.t3',o),tx('mk.t4')]; }
  if(r.mode==='tr') return [tx('t1.tr',{a12:fmt(p.a12),a21:fmt(p.a21)}),tx('t2.tr',{abt:mat(r.ABt)}),tx(r.sym?'t3.sym':'t3.nsym',{a12:fmt(p.a12),a21:fmt(p.a21)}),tx('t4'),ty];
  if(r.mode==='pq') return [tx('t1.pq',{P:mat(r.P),Q:mat(r.Q)}),tx('t2.pq',{q12:fmt(r.Q[0][1]),q21:fmt(r.Q[1][0])}),tx('t3.pq'),tx('t4'),ty];
  return [tx(add?'t1.add':'t1.mul',k),tx(t2,k),tx(add?'t3.add':'t3.mul'),tx('t4'),ty]; },
draw(c,W,H,p,r,t,ex){
  if(r.mode==='mk') return drawMk(c,W,H,r,t);
  const LK=LOOK[ex.id]||LOOK.shop, add=r.op==='+', fin=t>=999, T=8, idx=fin?3:Math.floor((t%T)/2), ci=idx>>1, cj=idx&1, ph=fin?1:((t%T)%2)/2;
  sky(c,W,H,THEME.sky2,THEME.sky);
  const cw=92, ch=62, ccw=114, ay=168, ax=128, bx=372, cx=620;
  const rl=n=>exT(this,ex,'rl').replace('#',n), kl=[exT(this,ex,'k1'),exT(this,ex,'k2')], cl=[exT(this,ex,'c1'),exT(this,ex,'c2')];
  const grid=(x0,M,w,name,hiCell,col)=>{
    c.fillStyle=THEME.panel; rr(c,x0-8,ay-8,2*w+16,2*ch+16,10); c.fill();
    for(let i=0;i<2;i++) for(let j=0;j<2;j++){ const on=hiCell(i,j); if(on){ c.fillStyle=col; c.globalAlpha=0.28+0.2*on; rr(c,x0+j*w+3,ay+i*ch+3,w-6,ch-6,8); c.fill(); c.globalAlpha=1; }
      c.fillStyle=THEME.ink; c.font=`800 ${String(fmt(M[i][j])).length>6?18:22}px ${CF}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(M[i][j]),x0+j*w+w/2,ay+i*ch+ch/2,w-8); }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x0+6,ay-6); c.lineTo(x0-4,ay-6); c.lineTo(x0-4,ay+2*ch+6); c.lineTo(x0+6,ay+2*ch+6);
    c.moveTo(x0+2*w-6,ay-6); c.lineTo(x0+2*w+4,ay-6); c.lineTo(x0+2*w+4,ay+2*ch+6); c.lineTo(x0+2*w-6,ay+2*ch+6); c.stroke();
    c.font='800 20px '+CF; c.fillStyle=THEME.gold; c.fillText(name,x0+w,ay+2*ch+30); };
  // column titles and row titles
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='alphabetic';
  const md=r.mode, pulse=0.5+0.5*Math.sin(t*4);
  if(md==='tr'||md==='pq'){ // transpose: A → Aᵀ, and A + Aᵀ (always symmetric); split: P (symmetric) + Q (skew-symmetric) = A
    const G=md==='tr'?[[r.A,'A'],[r.At,'Aᵀ'],[r.A.map((row,i)=>row.map((v,j)=>v+r.A[j][i])),'A + Aᵀ']]:[[r.P,'P'],[r.Q,'Q'],[r.A,'A']];
    grid(ax,G[0][0],cw,G[0][1],(i,j)=>i===ci&&j===cj?1:0,THEME.vel); grid(bx,G[1][0],cw,G[1][1],(i,j)=>md==='tr'?(i===cj&&j===ci?1:0):(i===ci&&j===cj?1:0),THEME.force);
    grid(cx,G[2][0],ccw,G[2][1],(i,j)=>i===ci&&j===cj?0.6+0.4*pulse:0,THEME.good);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,5]); [ax,bx].forEach(x0=>{ c.beginPath(); c.moveTo(x0+4,ay+4); c.lineTo(x0+2*cw-4,ay+2*ch-4); c.stroke(); }); c.setLineDash([]);
    c.fillStyle=THEME.ink; c.font='900 30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(md==='tr'?'→':'+',(ax+2*cw+bx)/2,ay+ch); c.fillText(md==='tr'?'⇒':'=',(bx+2*cw+cx)/2,ay+ch);
    const sy=md==='tr'?(r.sym?'✓ A = Aᵀ: '+tx('k.sym'):'✗ A ≠ Aᵀ'):'Pᵀ = P · Qᵀ = −Q';
    label(c,cellTxt(p,ci,cj,r.C),480,350,THEME.good,17); label(c,sy,480,385,THEME.gold,15); }
  else {
  for(let j=0;j<2;j++){ c.fillText(kl[j],ax+j*cw+cw/2,ay-16,cw-6); c.fillText(cl[j],bx+j*cw+cw/2,ay-16,cw-6); c.fillText(cl[j],cx+j*ccw+ccw/2,ay-16,ccw-6); }
  c.textAlign='right'; c.textBaseline='middle'; for(let i=0;i<2;i++) c.fillText(rl(i+1),ax-14,ay+i*ch+ch/2,ax-22);
  grid(ax,r.A,cw,'A',(i,j)=>add?(i===ci&&j===cj?1:0):(i===ci?(j===0?(ph<0.5||fin?1:0.4):(ph>=0.5||fin?1:0.4)):0),THEME.vel);
  grid(bx,r.B,cw,'B',(i,j)=>add?(i===ci&&j===cj?1:0):(j===cj?(i===0?(ph<0.5||fin?1:0.4):(ph>=0.5||fin?1:0.4)):0),THEME.force);
  grid(cx,r.C,ccw,'C',(i,j)=>i===ci&&j===cj?0.6+0.4*pulse:0,THEME.good);
  c.fillStyle=THEME.ink; c.font='900 34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(r.op,(ax+2*cw+bx)/2,ay+ch); c.fillText('=',(bx+2*cw+cx)/2,ay+ch);
  label(c,cellTxt(p,ci,cj,r.C),480,372,THEME.good,20); }
  const RC=md==='tr'?r.At:md==='pq'?r.A:r.C;   // the picture shows Aᵀ in the transpose mode (an image flipped across its diagonal)
  // the example picture (bottom strip)
  c.fillStyle=THEME.panel; rr(c,20,400,920,130,14); c.fill();
  c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LK.ic,64,465);
  if(ex.id==='image'){ // pixels before and after
    const sq=(x0,M)=>{ for(let i=0;i<2;i++) for(let j=0;j<2;j++){ const g=Math.round(clamp(M[i][j],0,255)); c.fillStyle=`rgb(${g},${g},${g})`; c.fillRect(x0+j*52,412+i*52,50,50); } };
    sq(250,r.A); arrow(c,380,465,520,465,THEME.gold,null,5); sq(560,RC);
    label(c,'A',226,465,THEME.muted,15); label(c,md==='tr'?'Aᵀ':'C',682,465,THEME.muted,15); label(c,md==='tr'?'ᵀ':md==='pq'?'P + Q':'+ B',450,438,THEME.gold,15);
    if(Math.max(...RC.flat())>255) label(c,'> 255 → 255',800,465,THEME.force,15);
  } else if(ex.id==='routes'){ // village → junction → city roads
    const yv=[428,502], X=[200,450,700];
    const road=(x1,y1,x2,y2,n)=>{ n=Math.min(n,6); for(let k=0;k<n;k++){ const off=(k-(n-1)/2)*7; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x1,y1+off); c.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+off*2.2,x2,y2+off); c.stroke(); } };
    for(let i=0;i<2;i++) for(let j=0;j<2;j++){ road(X[0],yv[i],X[1],yv[j],r.A[i][j]); road(X[1],yv[i],X[2],yv[j],r.B[i][j]); }
    ['🏘️','🚦','🏙️'].forEach((e,k)=>yv.forEach(y=>{ c.font='26px '+CF; c.fillText(e,X[k],y); }));
    const jj=Math.floor(t*0.5)%2, s=fin?1:(t%2)/2, a=s<0.5?s*2:1, b=s<0.5?0:(s-0.5)*2;
    const dx=s<0.5?X[0]+(X[1]-X[0])*a:X[1]+(X[2]-X[1])*b, dy=s<0.5?yv[ci]+(yv[jj]-yv[ci])*a:yv[jj]+(yv[cj]-yv[jj])*b;
    c.fillStyle=THEME.force; c.beginPath(); c.arc(dx,dy,7,0,7); c.fill();
    label(c,rl(ci+1)+' → '+cl[cj]+': '+fmt(RC[ci][cj]),860,465,THEME.good,14);
  } else { // grouped bars: column j of C for both rows
    const mx=Math.max(1,...RC.flat().map(Math.abs)), g=fin?1:clamp(((t%T)/T)*2,0,1);
    for(let j=0;j<2;j++) for(let i=0;i<2;i++){ const h=88*g*Math.abs(RC[i][j])/mx, x0=220+j*320+i*96; c.fillStyle=i?LK.col:THEME.vel; rr(c,x0,512-h,70,Math.max(h,2),6); c.fill();
      c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText(fmt(RC[i][j]),x0+35,Math.max(512-h-6,424)); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(rl(i+1),x0+35,526,90); }
    c.fillStyle=THEME.gold; c.font='800 14px '+CF; c.textAlign='left'; for(let j=0;j<2;j++) c.fillText(cl[j],220+j*320+196,470,110);
  }
  readout(c,[exName(this,ex),md==='tr'?'(Aᵀ)ᵢⱼ = aⱼᵢ':md==='pq'?'A = ½(A + Aᵀ) + ½(A − Aᵀ)':'C = A '+r.op+' B'],16,10);
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){
  const C=r.C, steps=[0,1].flatMap(i=>[0,1].map(j=>cellTxt(p,i,j,C)));
  const cur={from:true,q:tx('q1',{op:r.op,A:mat(r.A),B:mat(r.B)}),steps,ans:'C = '+mat(C)};
  const A2=[[rint(1,9),rint(1,9)],[rint(1,9),rint(1,9)]], B2=[[rint(1,9),rint(1,9)],[rint(1,9),rint(1,9)]], S2=A2.map((row,i)=>row.map((v,j)=>v+B2[i][j]));
  const q2={q:tx('q2',{A:mat(A2),B:mat(B2)}),steps:[`[${A2[0][0]} + ${B2[0][0]}, ${A2[0][1]} + ${B2[0][1]}] = [${S2[0][0]}, ${S2[0][1]}]`,`[${A2[1][0]} + ${B2[1][0]}, ${A2[1][1]} + ${B2[1][1]}] = [${S2[1][0]}, ${S2[1][1]}]`],ans:'A + B = '+mat(S2)};
  const p1=pick([10,12,15]), n1=pick([4,5,6]), p2=pick([8,20]), n2=pick([3,10]), cp=pick([5,10]), cn=pick([30,40,50]), m=p1*cp+n1*cn, tu=p2*cp+n2*cn;
  const q3={q:tx('q3',{p1,n1,p2,n2,cp,cn}),steps:[`[${p1}, ${n1}; ${p2}, ${n2}] × [${cp}; ${cn}]`,`${p1} × ${cp} + ${n1} × ${cn} = ${m}`,`${p2} × ${cp} + ${n2} × ${cn} = ${tu}`],ans:tx('a3',{m,t:tu})};
  const w=pick([6,8,10]), d=pick([2,3,5]), l=pick([1,4]), pts=3*w+d;
  const q4={q:tx('q4',{w,d,l}),steps:[`[${w}, ${d}, ${l}] × [3; 1; 0]`,`${w} × 3 + ${d} × 1 + ${l} × 0 = ${pts}`],ans:tx('a4',{n:pts})};
  // 5: order and type of a matrix; 6: (AB)ᵀ = BᵀAᵀ; 7: symmetric + skew-symmetric parts
  const [m5,n5]=pick([[1,3],[1,4],[3,1],[4,1],[2,2],[3,3],[2,3],[3,2],[2,4]]), t5=m5===1?'row':n5===1?'col':m5===n5?'sq':'rect';
  const q5={q:tx('q5',{m:m5,n:n5}),steps:[`${m5} × ${n5}: ${m5} × ${n5} = ${m5*n5}`,tx('ty.'+t5)],ans:tx('a5',{m:m5,n:n5,e:m5*n5,t:tx('ty.'+t5)})};
  const A6=[[rint(1,5),rint(0,4)],[rint(0,4),rint(1,5)]], B6=[[rint(1,4),rint(0,3)],[rint(0,3),rint(1,4)]], AB6=mul2(A6,B6), BtAt=mul2(T_(B6),T_(A6));
  const q6={q:tx('q6',{A:mat(A6),B:mat(B6)}),steps:[`AB = ${mat(AB6)} ⇒ (AB)ᵀ = ${mat(T_(AB6))}`,`Bᵀ = ${mat(T_(B6))}, Aᵀ = ${mat(T_(A6))} ⇒ BᵀAᵀ = ${mat(BtAt)}`],ans:`(AB)ᵀ = BᵀAᵀ = ${mat(BtAt)}`};
  const A7=[[rint(1,9),rint(1,9)],[rint(1,9),rint(1,9)]], P7=hlf(A7,1), Q7=hlf(A7,-1);
  const q7={q:tx('q7',{A:mat(A7)}),steps:[`Aᵀ = ${mat(T_(A7))}`,`P = ½(A + Aᵀ) = ${mat(P7)}`,`Q = ½(A − Aᵀ) = ${mat(Q7)}`],ans:`A = ${mat(P7)} + ${mat(Q7)}`};
  if(r.mode==='tr'){ const c1={from:true,q:tx('q1t',{A:mat(r.A)}),steps:[tx('s1t'),`Aᵀ = ${mat(r.At)}`,`a₁₂ = ${fmt(p.a12)}, a₂₁ = ${fmt(p.a21)} ⇒ ${tx(r.sym?'k.sym':'k.nsym')}`],ans:`Aᵀ = ${mat(r.At)}`};
    return [c1,q6,q7,q5]; }
  if(r.mode==='mk'){ const M=r.M, P=M.P, Ps=mat(P.map(row=>row.map(v=>+v.toFixed(3)))), x0=M.x0, x1=M.xs[1], x2=M.xs[2];
    const c1={from:true,q:tx('q1m',{P:Ps,x0:vec(x0)}),steps:[`x₁ = [${fmt(P[0][0],3)} × ${fmt(x0[0],3)} + ${fmt(P[0][1],3)} × ${fmt(x0[1],3)}; ${fmt(P[1][0],3)} × ${fmt(x0[0],3)} + ${fmt(P[1][1],3)} × ${fmt(x0[1],3)}] = ${vec(x1)}`,`x₂ = P x₁ = ${vec(x2)}`],ans:`x₁ = ${vec(x1)}, x₂ = ${vec(x2)}`};
    const [a8,b8]=pick([[0.2,0.6],[0.1,0.4],[0.3,0.3],[0.25,0.5],[0.4,0.2]]), s1=b8/(a8+b8);
    const q8={q:tx('q8m',{a:a8,b:b8}),steps:[tx('s8m',{a:a8,b:b8}),`s₁ = ${b8} ÷ (${a8} + ${b8}) = ${fmt(s1,3)}`],ans:tx('a8m',{s1:fmt(100*s1,3),s2:fmt(100*(1-s1),3)})};
    return [c1,q8,q6,q5]; }
  if(r.mode==='pq'){ const c1={from:true,q:tx('q1p',{A:mat(r.A)}),steps:[`Aᵀ = ${mat(r.At)}`,`P = ½(A + Aᵀ) = ${mat(r.P)}`,`Q = ½(A − Aᵀ) = ${mat(r.Q)}`],ans:`A = ${mat(r.P)} + ${mat(r.Q)}`};
    return [c1,q7,q6,q5]; }
  return [cur,pick([q2,q5]),q3,pick([q4,q6])];
},
parse(q,nums,setP,x){
  if(x.has(q,x.KW.mkw)) setP('op',OPS[4]); else if(x.has(q,x.KW.pqw)) setP('op','A = P + Q'); else if(x.has(q,x.KW.trw)) setP('op','Aᵀ'); else if(x.has(q,x.KW.mul)) setP('op','×'); else if(x.has(q,x.KW.add)) setP('op','+');
  const dim=x.raw.match(/\b2\s*[x×]\s*2\b/), list=nums.filter(n=>!(dim&&n.at>=dim.index&&n.at<dim.index+dim[0].length));
  const v=list.map(n=>n.v); nums.forEach(n=>{ n.kind='used'; });
  // a whole matrix at once: three cells written directly (clamped like setP), one tag for the matrix
  const put=(ks,vals,txt)=>{ ks.forEach((k,i)=>{ if(i) x.p[k]=clamp(Math.round(vals[i]),0,255); }); setP(ks[0],Math.round(vals[0]),txt); };
  if(v.length>=4) put(['a11','a12','a21','a22'],v.slice(0,4),'A = '+mat([[v[0],v[1]],[v[2],v[3]]]));
  if(v.length>=8) put(['b11','b12','b21','b22'],v.slice(4,8),'B = '+mat([[v[4],v[5]],[v[6],v[7]]]));
  else if(MODE(x.p.op)==='mk'&&v.length===6) put(['b11','b21'],v.slice(4,6),'x₀ ∝ ['+fmt(v[4])+'; '+fmt(v[5])+']');
  else if(x.ex.id==='image'&&(v.length===1||v.length===5)){ const b=v[v.length-1]; put(['b11','b12','b21','b22'],[b,b,b,b],tx('und.k',{v:fmt(b)})); setP('op','+'); }
  },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","matrix product: stall sales A = [[20, 15], [30, 10]] times prices B = [[10, 3], [40, 8]]","shop",{"a11":20,"a12":15,"a21":30,"a22":10,"b11":10,"b12":3,"b21":40,"b22":8,"op":"×"}],
  ["en","league table matrix: wins and draws [[9, 1], [7, 6]] times points [[3, 2], [1, 1]]","league",{"a11":9,"a12":1,"a21":7,"a22":6,"b11":3,"b21":1,"op":"×"}],
  ["en","brighten an image: pixel matrix [[60, 120], [200, 90]] plus 40","image",{"a11":60,"a22":90,"b11":40,"b22":40,"op":"+"}],
  ["en","routes matrix: roads from villages to junctions [[2, 1], [1, 3]], junctions to cities [[1, 2], [2, 1]]","routes",{"a11":2,"a22":3,"b12":2,"b22":1,"op":"×"}],
  ["es","matriz de ventas del puesto [[20, 15], [30, 10]] por precios [[10, 3], [40, 8]]","shop",{"a11":20,"a21":30,"b21":40,"op":"×"}],
  ["hi","मैट्रिक्स गुणा: दुकान की बिक्री [[20, 15], [30, 10]] और कीमतें [[10, 3], [40, 8]]","shop",{"a11":20,"a21":30,"b21":40,"op":"×"}],
  ["te","మాత్రికల గుణకారం: లీగ్ గెలుపులు, డ్రాలు [[9, 1], [7, 6]], పాయింట్లు [[3, 2], [1, 1]]","league",{"a11":9,"a21":7,"b11":3,"op":"×"}],
  ["ta","அணிகள்: படத்தின் பிக்சல்கள் [[60, 120], [200, 90]], ஒளிர்வை 40 கூட்டு","image",{"a12":120,"a21":200,"b11":40,"op":"+"}],
  ["kn","ಮಾತೃಕೆ: ಹಳ್ಳಿಗಳಿಂದ ಜಂಕ್ಷನ್‌ಗಳಿಗೆ ರಸ್ತೆಗಳು [[2, 1], [1, 3]], ಜಂಕ್ಷನ್‌ಗಳಿಂದ ನಗರಗಳಿಗೆ [[1, 2], [2, 1]]","routes",{"a11":2,"a22":3,"b12":2,"op":"×"}],
  ["en","transpose of the matrix: flip the image pixels [[60, 120], [200, 90]] across the diagonal","image",{"a11":60,"a12":120,"a21":200,"a22":90,"op":"Aᵀ"}],
  ["en","write the stall sales matrix [[20, 15], [30, 10]] as a sum of a symmetric and a skew-symmetric matrix","shop",{"a11":20,"a12":15,"a21":30,"a22":10,"op":"A = P + Q"}],
  ["es","traspuesta de la matriz de la tabla de la liga [[9, 1], [7, 6]]","league",{"a11":9,"a12":1,"a21":7,"a22":6,"op":"Aᵀ"}],
  ["es","matriz simétrica y antisimétrica: la imagen [[60, 120], [200, 90]] como suma","image",{"a11":60,"a12":120,"op":"A = P + Q"}],
  ["hi","आव्यूह का परिवर्त: दुकान की बिक्री [[20, 15], [30, 10]]","shop",{"a11":20,"a12":15,"a21":30,"a22":10,"op":"Aᵀ"}],
  ["hi","सममित और विषम सममित आव्यूहों का योग: चित्र [[60, 120], [200, 90]]","image",{"a11":60,"a21":200,"op":"A = P + Q"}],
  ["te","మాత్రిక పరివర్తు: లీగ్ పట్టిక [[9, 1], [7, 6]]","league",{"a11":9,"a12":1,"a21":7,"op":"Aᵀ"}],
  ["te","సౌష్ఠవ, వక్ర సౌష్ఠవ మాత్రికల మొత్తం: దుకాణం అమ్మకాలు [[20, 15], [30, 10]]","shop",{"a11":20,"a21":30,"op":"A = P + Q"}],
  ["ta","நிரை நிரல் மாற்று அணி: படத்தின் பிக்சல்கள் [[60, 120], [200, 90]]","image",{"a12":120,"a21":200,"op":"Aᵀ"}],
  ["ta","சமச்சீர் மற்றும் எதிர் சமச்சீர் அணிகளின் கூடுதல்: லீக் அட்டவணை [[9, 1], [7, 6]]","league",{"a11":9,"a21":7,"op":"A = P + Q"}],
  ["kn","ಮಾತೃಕೆಯ ಪರಿವರ್ತ: ಅಂಗಡಿ ಮಾರಾಟ [[20, 15], [30, 10]]","shop",{"a11":20,"a21":30,"op":"Aᵀ"}],
  ["en","markov chain for two stalls: transition matrix [[90, 20], [10, 80]], start shares 60 and 40","shop",{"a11":90,"a12":20,"a21":10,"a22":80,"b11":60,"b21":40,"op":"xₙ₊₁ = P xₙ"}],
  ["es","cadena de markov entre dos puestos: matriz de transición [[90, 20], [10, 80]], cuotas iniciales 60 y 40","shop",{"a11":90,"a12":20,"a21":10,"a22":80,"b11":60,"b21":40,"op":"xₙ₊₁ = P xₙ"}],
  ["hi","दो दुकानों की मार्कोव शृंखला: संक्रमण आव्यूह [[90, 20], [10, 80]], आरंभ 60 और 40","shop",{"a11":90,"a12":20,"a21":10,"a22":80,"b11":60,"b21":40,"op":"xₙ₊₁ = P xₙ"}],
  ["te","రెండు దుకాణాల మార్కోవ్ గొలుసు: పరివర్తన మాత్రిక [[90, 20], [10, 80]], ప్రారంభం 60, 40","shop",{"a11":90,"a12":20,"a21":10,"a22":80,"b11":60,"b21":40,"op":"xₙ₊₁ = P xₙ"}],
  ["ta","இரண்டு கடைகளின் மார்கோவ் சங்கிலி: மாற்ற அணி [[90, 20], [10, 80]], தொடக்கம் 60, 40","shop",{"a11":90,"a12":20,"a21":10,"a22":80,"b11":60,"b21":40,"op":"xₙ₊₁ = P xₙ"}],
  ["kn","ಎರಡು ಅಂಗಡಿಗಳ ಮಾರ್ಕೋವ್ ಸರಪಳಿ: ಸಂಕ್ರಮಣ ಮಾತೃಕೆ [[90, 20], [10, 80]], ಆರಂಭ 60 ಮತ್ತು 40","shop",{"a11":90,"a12":20,"a21":10,"a22":80,"b11":60,"b21":40,"op":"xₙ₊₁ = P xₙ"}],
  ["kn","ಸಮಮಿತ ಮತ್ತು ವಕ್ರ ಸಮಮಿತ ಮಾತೃಕೆಗಳ ಮೊತ್ತ: ಚಿತ್ರದ ಪಿಕ್ಸೆಲ್ [[60, 120], [200, 90]]","image",{"a11":60,"a21":200,"op":"A = P + Q"}]
],
// every string, by language; keys are written without the "matrices." prefix
i18n:{
 en:{
   "sw.n.pen1":"{n} pen","sw.n.penN":"{n} pens","sw.n.book1":"{n} notebook","sw.n.bookN":"{n} notebooks","sw.n.win1":"{n} win","sw.n.winN":"{n} wins","sw.n.draw1":"{n} draw","sw.n.drawN":"{n} draws","sw.n.road1":"{n} road","sw.n.roadN":"{n} roads","sw.mk1":"Two states, S₁ and S₂ (for example sunny and rainy days). Each step, things stay or move with fixed chances.","sw.mk2":"A <b>transition matrix</b> holds those chances. From S₁: stay {s1}, move {m1}. From S₂: move {m2}, stay {s2}.","sw.mk3":"Start: {a} in S₁ and {b} in S₂. After one step: {c} in S₁ and {d} in S₂.","sw.mk4":"After many steps the shares stop changing: <b>{ss}</b> in S₁ (the \"steady state\").","sw.tryMk":"Try it: change the numbers in matrix A and watch the blue bars move toward the green dashed line.","sw.tab":"Matrix A is a table of 4 numbers: top row {a}, {b}; bottom row {c}, {d}.","sw.tr":"The <b>transpose</b> flips the table over its diagonal (top-left to bottom-right): rows become columns.","sw.swap":"So {b} (top right) and {c} (bottom left) swap places; the diagonal numbers stay.","sw.sym":"Here both are {b}, so the table looks the same flipped: A is <b>symmetric</b>.","sw.nsym":"{b} ≠ {c}, so the flipped table is different: A is <b>not symmetric</b>.","sw.pq1":"Any table = a <b>symmetric part</b> (same when flipped) + a <b>skew part</b> (turns negative when flipped). Average A and its flip: symmetric part {P}.","sw.pq2":"Half the difference: skew part {Q}. Its diagonal is always 0.","sw.tryTr":"Try it: make the top-right and bottom-left numbers equal and see what changes.","sw.st.shop":"Stall 1 sells {a} and {b}; stall 2 sells {c} and {d}. Table B holds the price of each ({p1} and {p2}) and the profit on each ({g1} and {g2}).","sw.st.league":"Team 1 has {w1} and {d1}; team 2 has {w2} and {d2}. Table B holds the points: {pw} per win and {pd} per draw (rule 1).","sw.st.routes":"Village 1 has {r1} to junction 1 and {r2} to junction 2. Table B counts roads from each junction on to the cities.","sw.st.image":"A tiny picture of 4 dots (pixels). Each number is a dot's brightness, from 0 (black) to 255 (white).","sw.matrix":"A <b>matrix</b> is just a table of numbers like this.","sw.add":"To <b>add</b> two tables, add the numbers in the same place.","sw.addTL":"Top-left: {a} + {b} = <b>{c}</b>. The same for all 4 places.","sw.white":"A screen shows anything above 255 as pure white.","sw.mul":"To <b>multiply</b>, go along a row of A and down a column of B: multiply the pairs and add.","sw.mulTL":"Top-left: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.tl.shop":"That is the sale value of stall 1.","sw.tl.league":"That is team 1's points with rule 1.","sw.tl.routes":"That is the number of ways from village 1 to city 1.","sw.bl.shop":"Bottom-left: {a} × {b} + {c} × {d} = <b>{e}</b> for stall 2.","sw.bl.league":"Bottom-left: {a} × {b} + {c} × {d} = <b>{e}</b> for team 2.","sw.bl.routes":"Bottom-left: {a} × {b} + {c} × {d} = <b>{e}</b> from village 2 to city 1.","sw.bl":"Bottom-left: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.try":"Try it: change the top-left number of A and watch the green line under the tables update.",
  "v.ss":"steady state",
  "c.step":"step {n}",
  "mk.t1":"Transition matrix: each column says where a state goes next. From S₁: stay {p11}, move to S₂ {p21}. From S₂: move to S₁ {p12}, stay {p22}. Each column adds to 1.",
  "mk.t2":"Step by step: x₁ = P x₀. Starting from x₀ = {x0}, after one step x₁ = {x1}.",
  "mk.t3":"After many steps the vector stops changing: the steady state s with P s = s is {ss}. Ask: does it depend on where we start?",
  "mk.t4":"Real uses: market share between two brands, the weather (sunny or rainy) from day to day, students moving between clubs. The numbers in the matrix are probabilities.",
  "q1m":"On the board the transition matrix is P = {P} and the start vector is x₀ = {x0}. Find x₁ = P x₀ and x₂ = P x₁.",
  "q8m":"Weather: after a sunny day it rains with probability {a}; after a rainy day the sun comes out with probability {b}. Find the long-run share of sunny days (the steady state).",
  "s8m":"In the steady state the flows balance: {a} × s₁ = {b} × s₂, with s₁ + s₂ = 1",
  "a8m":"sunny {s1} %, rainy {s2} %",
  "g1":"Order matters: with these numbers AB = {ab} but BA = {ba}. Matrix multiplication is not commutative, yet it is associative, (AB)C = A(BC), and distributive, A(B + C) = AB + AC.","g2":"Transition (Markov) matrices model change: column j holds the chances of moving from state j to each state, so each column adds to 1. Multiplying the state vector by the matrix gives next year's shares (customers, weather, voters); repeating it settles to a steady state.","qk":"Find kA for k = {k} and A = {A}.","sk1":"Multiply every entry of A by {k}","qmk":"Each year {a}% of brand X's customers stay with X, and {b}% of brand Y's customers switch to X. Today X has {x}% of the market. Use a transition matrix to find the shares next year.","qv":"Find the image of the point ({x}, {y}) under the matrix {M}, and describe the transformation.","tv.r90":"rotation by 90° anticlockwise about the origin","tv.rx":"reflection in the x-axis","tv.d2":"enlargement by scale factor 2 from the origin","tv.ryx":"reflection in the line y = x",
  "v.yes":"yes",
  "v.no":"no",
  "v.ord":"order and type of A",
  "ty.sq":"square",
  "ty.zero":"zero matrix",
  "ty.id":"identity matrix",
  "ty.sc":"scalar matrix",
  "ty.diag":"diagonal matrix",
  "ty.sym":"symmetric",
  "ty.row":"row matrix",
  "ty.col":"column matrix",
  "ty.rect":"rectangular matrix",
  "k.sym":"symmetric",
  "k.nsym":"not symmetric",
  "t1.tr":"Transpose: rows become columns. a₁₂ = {a12} moves to row 2, column 1 of Aᵀ and a₂₁ = {a21} moves up; the diagonal stays. Doing it twice gives back A: (Aᵀ)ᵀ = A.",
  "t2.tr":"Properties: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ and (AB)ᵀ = BᵀAᵀ (the order flips). Here (AB)ᵀ = BᵀAᵀ = {abt}.",
  "t3.sym":"A is symmetric (Aᵀ = A) because a₁₂ = a₂₁ = {a12}. Ask: why is a table of distances between towns always symmetric?",
  "t3.nsym":"A is not symmetric: a₁₂ = {a12} but a₂₁ = {a21}. Ask: which change makes Aᵀ = A? Why is a table of distances between towns always symmetric?",
  "t1.pq":"Every square matrix is a symmetric part plus a skew-symmetric part: P = ½(A + Aᵀ) and Q = ½(A − Aᵀ). Here P = {P} and Q = {Q}.",
  "t2.pq":"P is symmetric (Pᵀ = P). Q is skew-symmetric (Qᵀ = −Q): q₁₂ = {q12} and q₂₁ = {q21} are opposites, and its diagonal is 0.",
  "t3.pq":"Ask: why must every diagonal entry of a skew-symmetric matrix be 0? (a = −a only for a = 0.)",
  "t5":"Order and type: A has 2 rows and 2 columns, so its order is 2 × 2. Here it is: {t}. A row matrix has one row (1 × n), a column matrix one column (m × 1); a diagonal matrix has zeros off the diagonal, a scalar matrix equal diagonal entries, the identity I has 1s, and the zero matrix O only 0s.",
  "q5":"A matrix has {m} rows and {n} columns. What is its order, how many elements does it have, and what type is it?",
  "a5":"order {m} × {n}, {e} elements, {t}",
  "q6":"A = {A} and B = {B}. Find (AB)ᵀ and BᵀAᵀ, and compare them.",
  "q7":"Write A = {A} as the sum of a symmetric matrix P and a skew-symmetric matrix Q.",
  "q1t":"On the board: A = {A}. Find Aᵀ. Is A symmetric?",
  "s1t":"rows of A become columns of Aᵀ: (Aᵀ)ᵢⱼ = aⱼᵢ",
  "q1p":"On the board: A = {A}. Write A as P + Q with P symmetric and Q skew-symmetric.",
  "name":"Matrices (Addition & Multiplication)",
  "fsub":"Multiply: row i of A times column j of B, then add. Add: add the cells in the same place (cᵢⱼ = aᵢⱼ + bᵢⱼ).",
  "idea":"A matrix is a table of numbers. Multiplying matrices combines two tables, such as quantities × prices, in one step.",
  "p.a11":"A: row 1, column 1","p.a12":"A: row 1, column 2","p.a21":"A: row 2, column 1","p.a22":"A: row 2, column 2",
  "p.b11":"B: row 1, column 1","p.b12":"B: row 1, column 2","p.b21":"B: row 2, column 1","p.b22":"B: row 2, column 2","p.op":"operation",
  "ex.shop":"🏪 Stall sales × prices","ex.league":"⚽ League points table","ex.image":"🖼️ Image brightness","ex.routes":"🛣️ Routes between towns",
  "shop.rl":"stall #","shop.k1":"pens","shop.k2":"notebooks","shop.c1":"sale value","shop.c2":"profit",
  "league.rl":"team #","league.k1":"wins","league.k2":"draws","league.c1":"3 per win","league.c2":"2 per win",
  "image.rl":"row #","image.k1":"left","image.k2":"right","image.c1":"left","image.c2":"right",
  "routes.rl":"village #","routes.k1":"junction 1","routes.k2":"junction 2","routes.c1":"city 1","routes.c2":"city 2",
  "v.c11":"first cell",
  "t1.mul":"Row × column: c₁₁ = {a11} × {b11} + {a12} × {b21} = {c11}.",
  "t1.add":"Add the cells in the same place: c₁₁ = {a11} + {b11} = {c11}.",
  "t2.shop":"Stall 1 sells goods worth {c11} and makes {c12} profit; stall 2 sells {c21} and makes {c22} profit.",
  "t2.league":"With 3 points for a win, team 1 has {c11} and team 2 has {c21}; with 2 points for a win they have {c12} and {c22}. The rule can change the champion!",
  "t2.image":"Every pixel gets brighter by its B value: the top-left pixel goes from {a11} to {c11}. Screens show values above 255 as pure white.",
  "t2.routes":"There are {c11} ways from village 1 to city 1: roads to each junction times roads onward, added over both junctions.",
  "t2.add":"Each cell of C is the sum of the two cells in the same place: {c11}, {c12}, {c21}, {c22}.",
  "t2.mul":"Each cell of C mixes a whole row of A with a whole column of B: {c11}, {c12}, {c21}, {c22}.",
  "t3.mul":"Ask: is A × B the same as B × A? Swap the two tables and compare.",
  "t3.add":"Ask: is A + B the same as B + A? Why is adding easier than multiplying?",
  "t4":"Spreadsheets, phone cameras and video-game graphics do millions of these row × column sums every second.",
  "q1":"On the board: A = {A} and B = {B}. Find C = A {op} B.",
  "q2":"Add the matrices A = {A} and B = {B}.",
  "q3":"On Monday a shop sells {p1} pens and {n1} notebooks; on Tuesday it sells {p2} pens and {n2} notebooks. A pen costs {cp} and a notebook costs {cn}. Use a matrix product to find the sales on each day.",
  "a3":"Monday {m}, Tuesday {t}",
  "q4":"Leena's team won {w} matches, drew {d} and lost {l}. A win gives 3 points, a draw 1 and a loss 0. Find the points as a row × column product.",
  "a4":"{n} points",
  "und.k":"brighter by {v}"
 },
 es:{
   "sw.n.pen1":"{n} bolígrafo","sw.n.penN":"{n} bolígrafos","sw.n.book1":"{n} cuaderno","sw.n.bookN":"{n} cuadernos","sw.n.win1":"{n} victoria","sw.n.winN":"{n} victorias","sw.n.draw1":"{n} empate","sw.n.drawN":"{n} empates","sw.n.road1":"{n} camino","sw.n.roadN":"{n} caminos","sw.mk1":"Dos estados, S₁ y S₂ (por ejemplo, días de sol y de lluvia). En cada paso, las cosas se quedan o cambian con probabilidades fijas.","sw.mk2":"Una <b>matriz de transición</b> guarda esas probabilidades. Desde S₁: quedarse {s1}, cambiar {m1}. Desde S₂: cambiar {m2}, quedarse {s2}.","sw.mk3":"Inicio: {a} en S₁ y {b} en S₂. Tras un paso: {c} en S₁ y {d} en S₂.","sw.mk4":"Tras muchos pasos las partes dejan de cambiar: <b>{ss}</b> en S₁ (el \"estado estacionario\").","sw.tryMk":"Pruébalo: cambia los números de la matriz A y mira cómo las barras azules se acercan a la línea verde discontinua.","sw.tab":"La matriz A es una tabla de 4 números: fila de arriba {a}, {b}; fila de abajo {c}, {d}.","sw.tr":"La <b>traspuesta</b> da la vuelta a la tabla sobre su diagonal (de arriba a la izquierda a abajo a la derecha): las filas pasan a ser columnas.","sw.swap":"Así que {b} (arriba a la derecha) y {c} (abajo a la izquierda) cambian de sitio; los números de la diagonal se quedan.","sw.sym":"Aquí los dos son {b}, así que la tabla se ve igual al darle la vuelta: A es <b>simétrica</b>.","sw.nsym":"{b} ≠ {c}, así que la tabla volteada es distinta: A <b>no es simétrica</b>.","sw.pq1":"Cualquier tabla = una <b>parte simétrica</b> (igual al voltearla) + una <b>parte antisimétrica</b> (cambia de signo al voltearla). La media de A y su volteada: parte simétrica {P}.","sw.pq2":"La mitad de la diferencia: parte antisimétrica {Q}. Su diagonal siempre es 0.","sw.tryTr":"Pruébalo: haz iguales los números de arriba a la derecha y de abajo a la izquierda y mira qué cambia.","sw.st.shop":"El puesto 1 vende {a} y {b}; el puesto 2 vende {c} y {d}. La tabla B guarda el precio de cada uno ({p1} y {p2}) y la ganancia de cada uno ({g1} y {g2}).","sw.st.league":"El equipo 1 tiene {w1} y {d1}; el equipo 2 tiene {w2} y {d2}. La tabla B guarda los puntos: {pw} por victoria y {pd} por empate (regla 1).","sw.st.routes":"El pueblo 1 tiene {r1} al cruce 1 y {r2} al cruce 2. La tabla B cuenta los caminos de cada cruce a las ciudades.","sw.st.image":"Una imagen diminuta de 4 puntos (píxeles). Cada número es el brillo de un punto, de 0 (negro) a 255 (blanco).","sw.matrix":"Una <b>matriz</b> es solo una tabla de números como esta.","sw.add":"Para <b>sumar</b> dos tablas, suma los números que están en el mismo sitio.","sw.addTL":"Arriba a la izquierda: {a} + {b} = <b>{c}</b>. Igual en los 4 sitios.","sw.white":"Una pantalla muestra todo lo que pasa de 255 como blanco puro.","sw.mul":"Para <b>multiplicar</b>, recorre una fila de A y baja por una columna de B: multiplica las parejas y suma.","sw.mulTL":"Arriba a la izquierda: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.tl.shop":"Es el valor de las ventas del puesto 1.","sw.tl.league":"Son los puntos del equipo 1 con la regla 1.","sw.tl.routes":"Es el número de caminos del pueblo 1 a la ciudad 1.","sw.bl.shop":"Abajo a la izquierda: {a} × {b} + {c} × {d} = <b>{e}</b> para el puesto 2.","sw.bl.league":"Abajo a la izquierda: {a} × {b} + {c} × {d} = <b>{e}</b> para el equipo 2.","sw.bl.routes":"Abajo a la izquierda: {a} × {b} + {c} × {d} = <b>{e}</b> del pueblo 2 a la ciudad 1.","sw.bl":"Abajo a la izquierda: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.try":"Pruébalo: cambia el número de arriba a la izquierda de A y mira cómo se actualiza la línea verde bajo las tablas.",
  "v.ss":"estado estacionario",
  "c.step":"paso {n}",
  "mk.t1":"Matriz de transición: cada columna dice adónde va un estado. Desde S₁: se queda {p11}, pasa a S₂ {p21}. Desde S₂: pasa a S₁ {p12}, se queda {p22}. Cada columna suma 1.",
  "mk.t2":"Paso a paso: x₁ = P x₀. Partiendo de x₀ = {x0}, tras un paso x₁ = {x1}.",
  "mk.t3":"Tras muchos pasos el vector deja de cambiar: el estado estacionario s con P s = s es {ss}. Pregunta: ¿depende de dónde empezamos?",
  "mk.t4":"Usos reales: la cuota de mercado de dos marcas, el tiempo (sol o lluvia) de un día a otro, alumnos que cambian de club. Los números de la matriz son probabilidades.",
  "q1m":"En la pizarra la matriz de transición es P = {P} y el vector inicial es x₀ = {x0}. Halla x₁ = P x₀ y x₂ = P x₁.",
  "q8m":"El tiempo: tras un día de sol llueve con probabilidad {a}; tras un día de lluvia sale el sol con probabilidad {b}. Halla la proporción de días de sol a la larga (el estado estacionario).",
  "s8m":"En el estado estacionario los flujos se equilibran: {a} × s₁ = {b} × s₂, con s₁ + s₂ = 1",
  "a8m":"sol {s1} %, lluvia {s2} %",
  "g1":"El orden importa: con estos números AB = {ab} pero BA = {ba}. El producto de matrices no es conmutativo, pero sí asociativo, (AB)C = A(BC), y distributivo, A(B + C) = AB + AC.","g2":"Las matrices de transición (de Markov) modelan cambios: la columna j guarda las probabilidades de pasar del estado j a cada estado, así que cada columna suma 1. Multiplicar el vector de estado por la matriz da las cuotas del año siguiente (clientes, clima, votantes); repetirlo lleva a un estado estable.","qk":"Halla kA para k = {k} y A = {A}.","sk1":"Multiplica cada elemento de A por {k}","qmk":"Cada año el {a}% de los clientes de la marca X sigue con X y el {b}% de los clientes de Y se pasa a X. Hoy X tiene el {x}% del mercado. Usa una matriz de transición para hallar las cuotas del año que viene.","qv":"Halla la imagen del punto ({x}, {y}) mediante la matriz {M} y describe la transformación.","tv.r90":"giro de 90° en sentido antihorario alrededor del origen","tv.rx":"reflexión en el eje x","tv.d2":"homotecia de razón 2 desde el origen","tv.ryx":"reflexión en la recta y = x",
  "v.yes":"sí",
  "v.no":"no",
  "v.ord":"orden y tipo de A",
  "ty.sq":"cuadrada",
  "ty.zero":"matriz nula",
  "ty.id":"matriz identidad",
  "ty.sc":"matriz escalar",
  "ty.diag":"matriz diagonal",
  "ty.sym":"simétrica",
  "ty.row":"matriz fila",
  "ty.col":"matriz columna",
  "ty.rect":"matriz rectangular",
  "k.sym":"simétrica",
  "k.nsym":"no simétrica",
  "t1.tr":"Traspuesta: las filas pasan a ser columnas. a₁₂ = {a12} va a la fila 2, columna 1 de Aᵀ y a₂₁ = {a21} sube; la diagonal se queda. Hacerlo dos veces devuelve A: (Aᵀ)ᵀ = A.",
  "t2.tr":"Propiedades: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ y (AB)ᵀ = BᵀAᵀ (el orden se invierte). Aquí (AB)ᵀ = BᵀAᵀ = {abt}.",
  "t3.sym":"A es simétrica (Aᵀ = A) porque a₁₂ = a₂₁ = {a12}. Pregunta: ¿por qué una tabla de distancias entre pueblos siempre es simétrica?",
  "t3.nsym":"A no es simétrica: a₁₂ = {a12} pero a₂₁ = {a21}. Pregunta: ¿qué cambio hace que Aᵀ = A? ¿Por qué una tabla de distancias entre pueblos siempre es simétrica?",
  "t1.pq":"Toda matriz cuadrada es una parte simétrica más una antisimétrica: P = ½(A + Aᵀ) y Q = ½(A − Aᵀ). Aquí P = {P} y Q = {Q}.",
  "t2.pq":"P es simétrica (Pᵀ = P). Q es antisimétrica (Qᵀ = −Q): q₁₂ = {q12} y q₂₁ = {q21} son opuestos, y su diagonal es 0.",
  "t3.pq":"Pregunta: ¿por qué toda entrada diagonal de una matriz antisimétrica es 0? (a = −a solo si a = 0.)",
  "t5":"Orden y tipo: A tiene 2 filas y 2 columnas, así que su orden es 2 × 2. Aquí es: {t}. Una matriz fila tiene una fila (1 × n), una matriz columna una columna (m × 1); una diagonal tiene ceros fuera de la diagonal, una escalar entradas diagonales iguales, la identidad I tiene unos y la nula O solo ceros.",
  "q5":"Una matriz tiene {m} filas y {n} columnas. ¿Cuál es su orden, cuántos elementos tiene y de qué tipo es?",
  "a5":"orden {m} × {n}, {e} elementos, {t}",
  "q6":"A = {A} y B = {B}. Halla (AB)ᵀ y BᵀAᵀ y compáralas.",
  "q7":"Escribe A = {A} como suma de una matriz simétrica P y una antisimétrica Q.",
  "q1t":"En la pizarra: A = {A}. Halla Aᵀ. ¿Es A simétrica?",
  "s1t":"las filas de A pasan a ser columnas de Aᵀ: (Aᵀ)ᵢⱼ = aⱼᵢ",
  "q1p":"En la pizarra: A = {A}. Escribe A como P + Q con P simétrica y Q antisimétrica.",
  "name":"Matrices (suma y multiplicación)",
  "fsub":"Multiplicar: fila i de A por columna j de B, y luego sumar. Sumar: se suman las casillas del mismo lugar (cᵢⱼ = aᵢⱼ + bᵢⱼ).",
  "idea":"Una matriz es una tabla de números. Multiplicar matrices combina dos tablas, como cantidades × precios, en un solo paso.",
  "p.a11":"A: fila 1, columna 1","p.a12":"A: fila 1, columna 2","p.a21":"A: fila 2, columna 1","p.a22":"A: fila 2, columna 2",
  "p.b11":"B: fila 1, columna 1","p.b12":"B: fila 1, columna 2","p.b21":"B: fila 2, columna 1","p.b22":"B: fila 2, columna 2","p.op":"operación",
  "ex.shop":"🏪 Ventas del puesto × precios","ex.league":"⚽ Tabla de puntos de la liga","ex.image":"🖼️ Brillo de una imagen","ex.routes":"🛣️ Rutas entre pueblos",
  "shop.rl":"puesto #","shop.k1":"bolígrafos","shop.k2":"cuadernos","shop.c1":"valor vendido","shop.c2":"ganancia",
  "league.rl":"equipo #","league.k1":"victorias","league.k2":"empates","league.c1":"3 por victoria","league.c2":"2 por victoria",
  "image.rl":"fila #","image.k1":"izquierda","image.k2":"derecha","image.c1":"izquierda","image.c2":"derecha",
  "routes.rl":"aldea #","routes.k1":"cruce 1","routes.k2":"cruce 2","routes.c1":"ciudad 1","routes.c2":"ciudad 2",
  "v.c11":"primera casilla",
  "t1.mul":"Fila × columna: c₁₁ = {a11} × {b11} + {a12} × {b21} = {c11}.",
  "t1.add":"Suma las casillas del mismo lugar: c₁₁ = {a11} + {b11} = {c11}.",
  "t2.shop":"El puesto 1 vende por valor de {c11} y gana {c12}; el puesto 2 vende {c21} y gana {c22}.",
  "t2.league":"Con 3 puntos por victoria, el equipo 1 tiene {c11} y el equipo 2 tiene {c21}; con 2 puntos por victoria tienen {c12} y {c22}. ¡La regla puede cambiar al campeón!",
  "t2.image":"Cada píxel se aclara según su valor en B: el píxel de arriba a la izquierda pasa de {a11} a {c11}. Las pantallas muestran los valores mayores que 255 como blanco puro.",
  "t2.routes":"Hay {c11} caminos de la aldea 1 a la ciudad 1: los caminos a cada cruce por los caminos que siguen, sumados en los dos cruces.",
  "t2.add":"Cada casilla de C es la suma de las dos casillas del mismo lugar: {c11}, {c12}, {c21}, {c22}.",
  "t2.mul":"Cada casilla de C combina una fila entera de A con una columna entera de B: {c11}, {c12}, {c21}, {c22}.",
  "t3.mul":"Pregunta: ¿A × B es lo mismo que B × A? Intercambia las dos tablas y compara.",
  "t3.add":"Pregunta: ¿A + B es lo mismo que B + A? ¿Por qué sumar es más fácil que multiplicar?",
  "t4":"Las hojas de cálculo, las cámaras de los celulares y los gráficos de videojuegos hacen millones de estas sumas fila × columna cada segundo.",
  "q1":"En la pizarra: A = {A} y B = {B}. Halla C = A {op} B.",
  "q2":"Suma las matrices A = {A} y B = {B}.",
  "q3":"El lunes una tienda vende {p1} bolígrafos y {n1} cuadernos; el martes vende {p2} bolígrafos y {n2} cuadernos. Un bolígrafo cuesta {cp} y un cuaderno {cn}. Usa un producto de matrices para hallar las ventas de cada día.",
  "a3":"Lunes {m}, martes {t}",
  "q4":"El equipo de Leena ganó {w} partidos, empató {d} y perdió {l}. Una victoria da 3 puntos, un empate 1 y una derrota 0. Halla los puntos como un producto fila × columna.",
  "a4":"{n} puntos",
  "und.k":"más brillo: {v}"
 },
 hi:{
   "sw.n.pen1":"{n} पेन","sw.n.penN":"{n} पेन","sw.n.book1":"{n} कॉपी","sw.n.bookN":"{n} कॉपियाँ","sw.n.win1":"{n} जीत","sw.n.winN":"{n} जीत","sw.n.draw1":"{n} ड्रॉ","sw.n.drawN":"{n} ड्रॉ","sw.n.road1":"{n} सड़क","sw.n.roadN":"{n} सड़कें","sw.mk1":"दो अवस्थाएँ, S₁ और S₂ (जैसे धूप वाले और बारिश वाले दिन)। हर कदम पर चीज़ें तय संभावनाओं से वहीं रहती हैं या बदलती हैं।","sw.mk2":"<b>संक्रमण आव्यूह</b> उन संभावनाओं को रखता है। S₁ से: रुकना {s1}, बदलना {m1}। S₂ से: बदलना {m2}, रुकना {s2}।","sw.mk3":"शुरुआत: S₁ में {a} और S₂ में {b}। एक कदम बाद: S₁ में {c} और S₂ में {d}।","sw.mk4":"कई कदमों के बाद हिस्से बदलना बंद कर देते हैं: S₁ में <b>{ss}</b> (\"स्थायी अवस्था\")।","sw.tryMk":"करके देखो: आव्यूह A की संख्याएँ बदलो और देखो नीली छड़ें हरी टूटी रेखा की ओर बढ़ती हैं।","sw.tab":"आव्यूह A, 4 संख्याओं की एक तालिका है: ऊपर की पंक्ति {a}, {b}; नीचे की पंक्ति {c}, {d}।","sw.tr":"<b>परिवर्त</b> (ट्रांसपोज़) तालिका को उसके विकर्ण (ऊपर-बाएँ से नीचे-दाएँ) पर पलटता है: पंक्तियाँ स्तंभ बन जाती हैं।","sw.swap":"तो {b} (ऊपर दाएँ) और {c} (नीचे बाएँ) जगह बदलते हैं; विकर्ण की संख्याएँ वहीं रहती हैं।","sw.sym":"यहाँ दोनों {b} हैं, इसलिए पलटने पर तालिका वैसी ही दिखती है: A <b>सममित</b> है।","sw.nsym":"{b} ≠ {c}, इसलिए पलटी तालिका अलग है: A <b>सममित नहीं</b> है।","sw.pq1":"कोई भी तालिका = एक <b>सममित भाग</b> (पलटने पर वही) + एक <b>विषम-सममित भाग</b> (पलटने पर ऋणात्मक)। A और उसके पलटे रूप का औसत: सममित भाग {P}।","sw.pq2":"अंतर का आधा: विषम-सममित भाग {Q}। इसका विकर्ण हमेशा 0 होता है।","sw.tryTr":"करके देखो: ऊपर-दाएँ और नीचे-बाएँ की संख्याएँ बराबर करो और देखो क्या बदलता है।","sw.st.shop":"दुकान 1 {a} और {b} बेचती है; दुकान 2 {c} और {d} बेचती है। तालिका B में हर एक की कीमत ({p1} और {p2}) और हर एक पर लाभ ({g1} और {g2}) है।","sw.st.league":"टीम 1 के पास {w1} और {d1} हैं; टीम 2 के पास {w2} और {d2} हैं। तालिका B में अंक हैं: हर जीत पर {pw} और हर ड्रॉ पर {pd} (नियम 1)।","sw.st.routes":"गाँव 1 से चौराहे 1 तक {r1} और चौराहे 2 तक {r2} हैं। तालिका B हर चौराहे से शहरों तक की सड़कें गिनती है।","sw.st.image":"4 बिंदुओं (पिक्सेल) की एक छोटी तस्वीर। हर संख्या एक बिंदु की चमक है, 0 (काला) से 255 (सफ़ेद) तक।","sw.matrix":"<b>आव्यूह</b> बस ऐसी ही संख्याओं की एक तालिका है।","sw.add":"दो तालिकाओं को <b>जोड़ने</b> के लिए, एक ही जगह की संख्याएँ जोड़ो।","sw.addTL":"ऊपर-बाएँ: {a} + {b} = <b>{c}</b>। सभी 4 जगहों के लिए ऐसा ही।","sw.white":"स्क्रीन 255 से ऊपर कुछ भी शुद्ध सफ़ेद दिखाती है।","sw.mul":"<b>गुणा</b> करने के लिए, A की एक पंक्ति के साथ और B के एक स्तंभ में नीचे चलो: जोड़ियों को गुणा करो और जोड़ो।","sw.mulTL":"ऊपर-बाएँ: {a} × {b} + {c} × {d} = <b>{e}</b>।","sw.tl.shop":"यह दुकान 1 की बिक्री का मूल्य है।","sw.tl.league":"यह नियम 1 से टीम 1 के अंक हैं।","sw.tl.routes":"यह गाँव 1 से शहर 1 तक के रास्तों की संख्या है।","sw.bl.shop":"नीचे-बाएँ: दुकान 2 के लिए {a} × {b} + {c} × {d} = <b>{e}</b>।","sw.bl.league":"नीचे-बाएँ: टीम 2 के लिए {a} × {b} + {c} × {d} = <b>{e}</b>।","sw.bl.routes":"नीचे-बाएँ: गाँव 2 से शहर 1 तक {a} × {b} + {c} × {d} = <b>{e}</b>।","sw.bl":"नीचे-बाएँ: {a} × {b} + {c} × {d} = <b>{e}</b>।","sw.try":"करके देखो: A की ऊपर-बाएँ संख्या बदलो और देखो तालिकाओं के नीचे की हरी पंक्ति बदलती है।",
  "v.ss":"स्थायी अवस्था",
  "c.step":"चरण {n}",
  "mk.t1":"संक्रमण आव्यूह: हर स्तंभ बताता है कि कोई अवस्था आगे कहाँ जाती है। S₁ से: वहीं रहे {p11}, S₂ में जाए {p21}। S₂ से: S₁ में जाए {p12}, वहीं रहे {p22}। हर स्तंभ का योग 1 है।",
  "mk.t2":"चरण-दर-चरण: x₁ = P x₀। x₀ = {x0} से शुरू करके एक चरण बाद x₁ = {x1}।",
  "mk.t3":"कई चरणों के बाद सदिश बदलना बंद कर देता है: P s = s वाली स्थायी अवस्था s = {ss} है। पूछिए: क्या यह इस पर निर्भर करती है कि हम कहाँ से शुरू करते हैं?",
  "mk.t4":"वास्तविक उपयोग: दो ब्रांडों का बाज़ार हिस्सा, दिन-प्रतिदिन मौसम (धूप या बारिश), क्लब बदलते विद्यार्थी। आव्यूह की संख्याएँ प्रायिकताएँ हैं।",
  "q1m":"बोर्ड पर संक्रमण आव्यूह P = {P} और आरंभिक सदिश x₀ = {x0} है। x₁ = P x₀ और x₂ = P x₁ ज्ञात कीजिए।",
  "q8m":"मौसम: धूप वाले दिन के बाद बारिश की प्रायिकता {a} है; बारिश वाले दिन के बाद धूप की प्रायिकता {b} है। लंबे समय में धूप वाले दिनों का हिस्सा (स्थायी अवस्था) ज्ञात कीजिए।",
  "s8m":"स्थायी अवस्था में प्रवाह संतुलित होते हैं: {a} × s₁ = {b} × s₂, और s₁ + s₂ = 1",
  "a8m":"धूप {s1} %, बारिश {s2} %",
  "g1":"क्रम मायने रखता है: इन संख्याओं से AB = {ab} पर BA = {ba}। आव्यूह गुणन क्रमविनिमेय नहीं है, फिर भी साहचर्य, (AB)C = A(BC), और वितरण, A(B + C) = AB + AC, नियम मानता है।","g2":"संक्रमण (मार्कोव) आव्यूह परिवर्तन का मॉडल हैं: स्तंभ j में अवस्था j से हर अवस्था में जाने की प्रायिकताएँ हैं, इसलिए हर स्तंभ का योग 1 है। अवस्था सदिश को आव्यूह से गुणा करने पर अगले वर्ष के हिस्से (ग्राहक, मौसम, मतदाता) मिलते हैं; बार-बार करने पर स्थायी अवस्था आती है।","qk":"k = {k} और A = {A} के लिए kA ज्ञात कीजिए।","sk1":"A के हर अवयव को {k} से गुणा कीजिए","qmk":"हर वर्ष ब्रांड X के {a}% ग्राहक X के साथ रहते हैं, और ब्रांड Y के {b}% ग्राहक X पर आ जाते हैं। आज बाज़ार में X का {x}% हिस्सा है। संक्रमण आव्यूह से अगले वर्ष के हिस्से ज्ञात कीजिए।","qv":"आव्यूह {M} के अंतर्गत बिंदु ({x}, {y}) का प्रतिबिंब ज्ञात कीजिए और रूपांतरण का वर्णन कीजिए।","tv.r90":"मूलबिंदु के परितः 90° वामावर्त घूर्णन","tv.rx":"x-अक्ष में परावर्तन","tv.d2":"मूलबिंदु से 2 गुना आवर्धन","tv.ryx":"रेखा y = x में परावर्तन",
  "v.yes":"हाँ",
  "v.no":"नहीं",
  "v.ord":"A की कोटि और प्रकार",
  "ty.sq":"वर्ग",
  "ty.zero":"शून्य आव्यूह",
  "ty.id":"तत्समक आव्यूह",
  "ty.sc":"अदिश आव्यूह",
  "ty.diag":"विकर्ण आव्यूह",
  "ty.sym":"सममित",
  "ty.row":"पंक्ति आव्यूह",
  "ty.col":"स्तंभ आव्यूह",
  "ty.rect":"आयताकार आव्यूह",
  "k.sym":"सममित",
  "k.nsym":"सममित नहीं",
  "t1.tr":"परिवर्त: पंक्तियाँ स्तंभ बन जाती हैं। a₁₂ = {a12}, Aᵀ की पंक्ति 2, स्तंभ 1 में जाता है और a₂₁ = {a21} ऊपर आता है; विकर्ण वहीं रहता है। दो बार करने पर A वापस: (Aᵀ)ᵀ = A।",
  "t2.tr":"गुण: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ और (AB)ᵀ = BᵀAᵀ (क्रम उलट जाता है)। यहाँ (AB)ᵀ = BᵀAᵀ = {abt}।",
  "t3.sym":"A सममित है (Aᵀ = A) क्योंकि a₁₂ = a₂₁ = {a12}। पूछिए: नगरों के बीच दूरियों की तालिका सदा सममित क्यों होती है?",
  "t3.nsym":"A सममित नहीं है: a₁₂ = {a12} पर a₂₁ = {a21}। पूछिए: कौन-सा बदलाव Aᵀ = A बना देगा? नगरों के बीच दूरियों की तालिका सदा सममित क्यों होती है?",
  "t1.pq":"हर वर्ग आव्यूह एक सममित भाग और एक विषम सममित भाग का योग है: P = ½(A + Aᵀ) और Q = ½(A − Aᵀ)। यहाँ P = {P} और Q = {Q}।",
  "t2.pq":"P सममित है (Pᵀ = P)। Q विषम सममित है (Qᵀ = −Q): q₁₂ = {q12} और q₂₁ = {q21} विपरीत हैं, और इसका विकर्ण 0 है।",
  "t3.pq":"पूछिए: विषम सममित आव्यूह का हर विकर्ण अवयव 0 क्यों होता है? (a = −a केवल a = 0 पर।)",
  "t5":"कोटि और प्रकार: A में 2 पंक्तियाँ और 2 स्तंभ हैं, अतः इसकी कोटि 2 × 2 है। यहाँ यह है: {t}। पंक्ति आव्यूह में एक पंक्ति (1 × n), स्तंभ आव्यूह में एक स्तंभ (m × 1); विकर्ण आव्यूह में विकर्ण के बाहर शून्य, अदिश आव्यूह में समान विकर्ण अवयव, तत्समक I में 1 और शून्य आव्यूह O में केवल 0 होते हैं।",
  "q5":"एक आव्यूह में {m} पंक्तियाँ और {n} स्तंभ हैं। इसकी कोटि क्या है, इसमें कितने अवयव हैं और यह किस प्रकार का है?",
  "a5":"कोटि {m} × {n}, {e} अवयव, {t}",
  "q6":"A = {A} और B = {B}। (AB)ᵀ और BᵀAᵀ ज्ञात कीजिए और तुलना कीजिए।",
  "q7":"A = {A} को एक सममित आव्यूह P और एक विषम सममित आव्यूह Q के योग के रूप में लिखिए।",
  "q1t":"बोर्ड पर: A = {A}। Aᵀ ज्ञात कीजिए। क्या A सममित है?",
  "s1t":"A की पंक्तियाँ Aᵀ के स्तंभ बनती हैं: (Aᵀ)ᵢⱼ = aⱼᵢ",
  "q1p":"बोर्ड पर: A = {A}। A को P + Q के रूप में लिखिए, जहाँ P सममित और Q विषम सममित है।",
  "name":"आव्यूह (योग और गुणन)",
  "fsub":"गुणन: A की पंक्ति i को B के स्तंभ j से गुणा करके जोड़ें। योग: एक ही स्थान के खाने जोड़ें (cᵢⱼ = aᵢⱼ + bᵢⱼ)।",
  "idea":"आव्यूह संख्याओं की एक तालिका है। आव्यूहों का गुणन दो तालिकाओं को, जैसे मात्रा × दाम, एक ही चरण में जोड़ देता है।",
  "p.a11":"A: पंक्ति 1, स्तंभ 1","p.a12":"A: पंक्ति 1, स्तंभ 2","p.a21":"A: पंक्ति 2, स्तंभ 1","p.a22":"A: पंक्ति 2, स्तंभ 2",
  "p.b11":"B: पंक्ति 1, स्तंभ 1","p.b12":"B: पंक्ति 1, स्तंभ 2","p.b21":"B: पंक्ति 2, स्तंभ 1","p.b22":"B: पंक्ति 2, स्तंभ 2","p.op":"संक्रिया",
  "ex.shop":"🏪 दुकान की बिक्री × दाम","ex.league":"⚽ लीग अंक तालिका","ex.image":"🖼️ चित्र की चमक","ex.routes":"🛣️ कस्बों के बीच रास्ते",
  "shop.rl":"दुकान #","shop.k1":"पेन","shop.k2":"कॉपियाँ","shop.c1":"बिक्री मूल्य","shop.c2":"लाभ",
  "league.rl":"टीम #","league.k1":"जीत","league.k2":"ड्रॉ","league.c1":"जीत पर 3","league.c2":"जीत पर 2",
  "image.rl":"पंक्ति #","image.k1":"बायाँ","image.k2":"दायाँ","image.c1":"बायाँ","image.c2":"दायाँ",
  "routes.rl":"गाँव #","routes.k1":"चौराहा 1","routes.k2":"चौराहा 2","routes.c1":"शहर 1","routes.c2":"शहर 2",
  "v.c11":"पहला खाना",
  "t1.mul":"पंक्ति × स्तंभ: c₁₁ = {a11} × {b11} + {a12} × {b21} = {c11}।",
  "t1.add":"एक ही स्थान के खाने जोड़िए: c₁₁ = {a11} + {b11} = {c11}।",
  "t2.shop":"दुकान 1 {c11} का सामान बेचती है और {c12} लाभ कमाती है; दुकान 2 {c21} का बेचती है और {c22} लाभ कमाती है।",
  "t2.league":"जीत पर 3 अंक हों तो टीम 1 के {c11} और टीम 2 के {c21} अंक हैं; जीत पर 2 अंक हों तो {c12} और {c22}। नियम बदलने से विजेता बदल सकता है!",
  "t2.image":"हर पिक्सेल अपने B मान जितना चमकीला होता है: ऊपर-बाएँ का पिक्सेल {a11} से {c11} हो जाता है। स्क्रीन 255 से ऊपर के मान शुद्ध सफ़ेद दिखाती है।",
  "t2.routes":"गाँव 1 से शहर 1 तक {c11} रास्ते हैं: हर चौराहे तक के रास्ते × आगे के रास्ते, दोनों चौराहों का जोड़।",
  "t2.add":"C का हर खाना उसी स्थान के दो खानों का योग है: {c11}, {c12}, {c21}, {c22}।",
  "t2.mul":"C का हर खाना A की पूरी पंक्ति और B के पूरे स्तंभ को मिलाता है: {c11}, {c12}, {c21}, {c22}।",
  "t3.mul":"पूछिए: क्या A × B और B × A बराबर हैं? दोनों तालिकाओं को बदलकर तुलना कीजिए।",
  "t3.add":"पूछिए: क्या A + B और B + A बराबर हैं? जोड़ना गुणा करने से आसान क्यों है?",
  "t4":"स्प्रेडशीट, फ़ोन के कैमरे और वीडियो गेम के चित्र हर सेकंड ऐसे लाखों पंक्ति × स्तंभ योग करते हैं।",
  "q1":"बोर्ड पर: A = {A} और B = {B}। C = A {op} B ज्ञात कीजिए।",
  "q2":"आव्यूह A = {A} और B = {B} को जोड़िए।",
  "q3":"सोमवार को एक दुकान {p1} पेन और {n1} कॉपियाँ बेचती है; मंगलवार को {p2} पेन और {n2} कॉपियाँ। एक पेन का दाम {cp} और एक कॉपी का {cn} है। आव्यूह गुणन से हर दिन की बिक्री ज्ञात कीजिए।",
  "a3":"सोमवार {m}, मंगलवार {t}",
  "q4":"लीना की टीम ने {w} मैच जीते, {d} ड्रॉ किए और {l} हारे। जीत पर 3 अंक, ड्रॉ पर 1 और हार पर 0 मिलते हैं। पंक्ति × स्तंभ गुणन से अंक ज्ञात कीजिए।",
  "a4":"{n} अंक",
  "und.k":"चमक +{v}"
 },
 te:{
   "sw.n.pen1":"{n} పెన్ను","sw.n.penN":"{n} పెన్నులు","sw.n.book1":"{n} నోట్‌బుక్","sw.n.bookN":"{n} నోట్‌బుక్‌లు","sw.n.win1":"{n} గెలుపు","sw.n.winN":"{n} గెలుపులు","sw.n.draw1":"{n} డ్రా","sw.n.drawN":"{n} డ్రాలు","sw.n.road1":"{n} రహదారి","sw.n.roadN":"{n} రహదారులు","sw.mk1":"రెండు స్థితులు, S₁, S₂ (ఉదాహరణకు ఎండ రోజులు, వాన రోజులు). ప్రతి అడుగులో విషయాలు స్థిర అవకాశాలతో అక్కడే ఉంటాయి లేదా మారతాయి.","sw.mk2":"<b>పరివర్తన మాత్రిక</b> ఆ అవకాశాలను ఉంచుతుంది. S₁ నుంచి: ఉండటం {s1}, మారడం {m1}. S₂ నుంచి: మారడం {m2}, ఉండటం {s2}.","sw.mk3":"మొదలు: S₁ లో {a}, S₂ లో {b}. ఒక అడుగు తర్వాత: S₁ లో {c}, S₂ లో {d}.","sw.mk4":"చాలా అడుగుల తర్వాత వాటాలు మారడం ఆగిపోతుంది: S₁ లో <b>{ss}</b> (\"స్థిర స్థితి\").","sw.tryMk":"ప్రయత్నించు: మాత్రిక A లోని సంఖ్యలను మార్చి నీలి కడ్డీలు ఆకుపచ్చ చుక్కల గీత వైపు కదలడం చూడు.","sw.tab":"మాత్రిక A అనేది 4 సంఖ్యల పట్టిక: పై వరుస {a}, {b}; కింది వరుస {c}, {d}.","sw.tr":"<b>పరివర్తి</b> పట్టికను దాని కర్ణం (పై-ఎడమ నుంచి కింది-కుడి) మీద తిప్పుతుంది: వరుసలు నిలువు వరుసలవుతాయి.","sw.swap":"కాబట్టి {b} (పై కుడి), {c} (కింది ఎడమ) స్థానాలు మార్చుకుంటాయి; కర్ణంపై సంఖ్యలు అలాగే ఉంటాయి.","sw.sym":"ఇక్కడ రెండూ {b}, కాబట్టి తిప్పినా పట్టిక ఒకేలా కనిపిస్తుంది: A <b>సౌష్ఠవం</b>.","sw.nsym":"{b} ≠ {c}, కాబట్టి తిప్పిన పట్టిక వేరు: A <b>సౌష్ఠవం కాదు</b>.","sw.pq1":"ఏ పట్టిక అయినా = ఒక <b>సౌష్ఠవ భాగం</b> (తిప్పినా అదే) + ఒక <b>విషమ సౌష్ఠవ భాగం</b> (తిప్పితే రుణం అవుతుంది). A, దాని తిప్పిన రూపం సగటు: సౌష్ఠవ భాగం {P}.","sw.pq2":"తేడాలో సగం: విషమ సౌష్ఠవ భాగం {Q}. దాని కర్ణం ఎప్పుడూ 0.","sw.tryTr":"ప్రయత్నించు: పై-కుడి, కింది-ఎడమ సంఖ్యలను సమానం చేసి ఏమి మారుతుందో చూడు.","sw.st.shop":"దుకాణం 1 {a}, {b} అమ్ముతుంది; దుకాణం 2 {c}, {d} అమ్ముతుంది. పట్టిక B లో ప్రతిదాని ధర ({p1}, {p2}), ప్రతిదానిపై లాభం ({g1}, {g2}) ఉన్నాయి.","sw.st.league":"జట్టు 1 కి {w1}, {d1} ఉన్నాయి; జట్టు 2 కి {w2}, {d2} ఉన్నాయి. పట్టిక B లో పాయింట్లు: ప్రతి గెలుపుకు {pw}, ప్రతి డ్రాకు {pd} (నియమం 1).","sw.st.routes":"గ్రామం 1 నుంచి కూడలి 1 కి {r1}, కూడలి 2 కి {r2} ఉన్నాయి. పట్టిక B ప్రతి కూడలి నుంచి నగరాలకు రహదారులను లెక్కిస్తుంది.","sw.st.image":"4 చుక్కల (పిక్సెల్‌ల) చిన్న చిత్రం. ప్రతి సంఖ్య ఒక చుక్క ప్రకాశం, 0 (నలుపు) నుంచి 255 (తెలుపు) వరకు.","sw.matrix":"<b>మాత్రిక</b> అంటే ఇలాంటి సంఖ్యల పట్టిక మాత్రమే.","sw.add":"రెండు పట్టికలను <b>కూడడానికి</b>, ఒకే స్థానంలో ఉన్న సంఖ్యలను కూడు.","sw.addTL":"పై-ఎడమ: {a} + {b} = <b>{c}</b>. మొత్తం 4 స్థానాలకూ ఇలాగే.","sw.white":"తెర 255 కంటే ఎక్కువ ఉన్నదాన్ని స్వచ్ఛమైన తెలుపుగా చూపిస్తుంది.","sw.mul":"<b>గుణించడానికి</b>, A లోని ఒక వరుస వెంట, B లోని ఒక నిలువు వరుస కిందికి వెళ్లు: జతలను గుణించి కూడు.","sw.mulTL":"పై-ఎడమ: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.tl.shop":"అది దుకాణం 1 అమ్మకాల విలువ.","sw.tl.league":"అది నియమం 1 తో జట్టు 1 పాయింట్లు.","sw.tl.routes":"అది గ్రామం 1 నుంచి నగరం 1 కి దారుల సంఖ్య.","sw.bl.shop":"కింది-ఎడమ: దుకాణం 2 కి {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl.league":"కింది-ఎడమ: జట్టు 2 కి {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl.routes":"కింది-ఎడమ: గ్రామం 2 నుంచి నగరం 1 కి {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl":"కింది-ఎడమ: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.try":"ప్రయత్నించు: A లోని పై-ఎడమ సంఖ్యను మార్చి పట్టికల కింద ఆకుపచ్చ గీత మారడం చూడు.",
  "v.ss":"స్థిర స్థితి",
  "c.step":"దశ {n}",
  "mk.t1":"పరివర్తన మాత్రిక: ప్రతి నిలువు వరుస ఒక స్థితి తర్వాత ఎక్కడికి వెళ్తుందో చెబుతుంది. S₁ నుండి: అక్కడే ఉండటం {p11}, S₂ కి వెళ్లడం {p21}. S₂ నుండి: S₁ కి వెళ్లడం {p12}, అక్కడే ఉండటం {p22}. ప్రతి నిలువు వరుస మొత్తం 1.",
  "mk.t2":"దశలవారీగా: x₁ = P x₀. x₀ = {x0} తో మొదలుపెడితే ఒక దశ తర్వాత x₁ = {x1}.",
  "mk.t3":"చాలా దశల తర్వాత సదిశ మారడం ఆగిపోతుంది: P s = s అయ్యే స్థిర స్థితి s = {ss}. అడగండి: ఇది మనం ఎక్కడ మొదలుపెట్టామో దానిపై ఆధారపడుతుందా?",
  "mk.t4":"నిజ జీవిత వినియోగాలు: రెండు బ్రాండ్ల మార్కెట్ వాటా, రోజురోజుకూ వాతావరణం (ఎండ లేదా వాన), క్లబ్‌లు మారే విద్యార్థులు. మాత్రికలోని సంఖ్యలు సంభావ్యతలు.",
  "q1m":"బోర్డుపై పరివర్తన మాత్రిక P = {P}, ప్రారంభ సదిశ x₀ = {x0}. x₁ = P x₀, x₂ = P x₁ కనుగొనండి.",
  "q8m":"వాతావరణం: ఎండ రోజు తర్వాత వాన వచ్చే సంభావ్యత {a}; వాన రోజు తర్వాత ఎండ వచ్చే సంభావ్యత {b}. దీర్ఘకాలంలో ఎండ రోజుల వాటా (స్థిర స్థితి) కనుగొనండి.",
  "s8m":"స్థిర స్థితిలో ప్రవాహాలు సమతుల్యమవుతాయి: {a} × s₁ = {b} × s₂, s₁ + s₂ = 1",
  "a8m":"ఎండ {s1} %, వాన {s2} %",
  "g1":"క్రమం ముఖ్యం: ఈ సంఖ్యలతో AB = {ab} కానీ BA = {ba}. మాత్రికా గుణకారం వినిమయం కాదు, అయినా సాహచర్యం, (AB)C = A(BC), విభాజనం, A(B + C) = AB + AC, పాటిస్తుంది.","g2":"పరివర్తన (మార్కోవ్) మాత్రికలు మార్పును నమూనా చేస్తాయి: నిలువు వరుస j లో స్థితి j నుంచి ప్రతి స్థితికి వెళ్లే సంభావ్యతలు ఉంటాయి, కాబట్టి ప్రతి నిలువు వరుస మొత్తం 1. స్థితి సదిశను మాత్రికతో గుణిస్తే వచ్చే ఏడాది వాటాలు (వినియోగదారులు, వాతావరణం, ఓటర్లు) వస్తాయి; పునరావృతం చేస్తే స్థిర స్థితి వస్తుంది.","qk":"k = {k}, A = {A} కి kA కనుగొనండి.","sk1":"A లోని ప్రతి మూలకాన్ని {k} తో గుణించండి","qmk":"ప్రతి ఏడాది బ్రాండ్ X వినియోగదారుల్లో {a}% X తోనే ఉంటారు, బ్రాండ్ Y వినియోగదారుల్లో {b}% X కి మారతారు. ఈరోజు మార్కెట్‌లో X వాటా {x}%. పరివర్తన మాత్రికతో వచ్చే ఏడాది వాటాలు కనుగొనండి.","qv":"మాత్రిక {M} కింద బిందువు ({x}, {y}) ప్రతిబింబం కనుగొని రూపాంతరాన్ని వివరించండి.","tv.r90":"మూలబిందువు చుట్టూ 90° అపసవ్య భ్రమణం","tv.rx":"x-అక్షంలో ప్రతిబింబం","tv.d2":"మూలబిందువు నుంచి 2 రెట్ల వ్యాకోచం","tv.ryx":"y = x రేఖలో ప్రతిబింబం",
  "v.yes":"అవును",
  "v.no":"కాదు",
  "v.ord":"A క్రమం, రకం",
  "ty.sq":"చతురస్ర",
  "ty.zero":"శూన్య మాత్రిక",
  "ty.id":"తత్సమ మాత్రిక",
  "ty.sc":"అదిశ మాత్రిక",
  "ty.diag":"వికర్ణ మాత్రిక",
  "ty.sym":"సౌష్ఠవ",
  "ty.row":"అడ్డు వరుస మాత్రిక",
  "ty.col":"నిలువు వరుస మాత్రిక",
  "ty.rect":"దీర్ఘచతురస్ర మాత్రిక",
  "k.sym":"సౌష్ఠవం",
  "k.nsym":"సౌష్ఠవం కాదు",
  "t1.tr":"పరివర్తు: అడ్డు వరుసలు నిలువు వరుసలవుతాయి. a₁₂ = {a12}, Aᵀ లో 2వ అడ్డు వరుస, 1వ నిలువు వరుసకు వెళ్తుంది, a₂₁ = {a21} పైకి వస్తుంది; వికర్ణం అలాగే ఉంటుంది. రెండుసార్లు చేస్తే A తిరిగి: (Aᵀ)ᵀ = A.",
  "t2.tr":"ధర్మాలు: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ, (AB)ᵀ = BᵀAᵀ (క్రమం తారుమారు). ఇక్కడ (AB)ᵀ = BᵀAᵀ = {abt}.",
  "t3.sym":"a₁₂ = a₂₁ = {a12} కాబట్టి A సౌష్ఠవ మాత్రిక (Aᵀ = A). అడగండి: పట్టణాల మధ్య దూరాల పట్టిక ఎప్పుడూ సౌష్ఠవం ఎందుకు?",
  "t3.nsym":"A సౌష్ఠవం కాదు: a₁₂ = {a12}, కానీ a₂₁ = {a21}. అడగండి: ఏ మార్పు Aᵀ = A చేస్తుంది? పట్టణాల మధ్య దూరాల పట్టిక ఎప్పుడూ సౌష్ఠవం ఎందుకు?",
  "t1.pq":"ప్రతి చతురస్ర మాత్రిక ఒక సౌష్ఠవ భాగం, ఒక వక్ర సౌష్ఠవ భాగాల మొత్తం: P = ½(A + Aᵀ), Q = ½(A − Aᵀ). ఇక్కడ P = {P}, Q = {Q}.",
  "t2.pq":"P సౌష్ఠవం (Pᵀ = P). Q వక్ర సౌష్ఠవం (Qᵀ = −Q): q₁₂ = {q12}, q₂₁ = {q21} వ్యతిరేకాలు, దాని వికర్ణం 0.",
  "t3.pq":"అడగండి: వక్ర సౌష్ఠవ మాత్రికలో ప్రతి వికర్ణ మూలకం 0 ఎందుకు? (a = −a అంటే a = 0 మాత్రమే.)",
  "t5":"క్రమం, రకం: A లో 2 అడ్డు వరుసలు, 2 నిలువు వరుసలు, కాబట్టి దాని క్రమం 2 × 2. ఇక్కడ ఇది: {t}. అడ్డు వరుస మాత్రికలో ఒక అడ్డు వరుస (1 × n), నిలువు వరుస మాత్రికలో ఒక నిలువు వరుస (m × 1); వికర్ణ మాత్రికలో వికర్ణం బయట సున్నాలు, అదిశ మాత్రికలో సమాన వికర్ణ మూలకాలు, తత్సమ I లో 1లు, శూన్య మాత్రిక O లో 0లు మాత్రమే.",
  "q5":"ఒక మాత్రికలో {m} అడ్డు వరుసలు, {n} నిలువు వరుసలు ఉన్నాయి. దాని క్రమం ఏమిటి, ఎన్ని మూలకాలు, ఏ రకం?",
  "a5":"క్రమం {m} × {n}, {e} మూలకాలు, {t}",
  "q6":"A = {A}, B = {B}. (AB)ᵀ, BᵀAᵀ కనుగొని పోల్చండి.",
  "q7":"A = {A} ను సౌష్ఠవ మాత్రిక P, వక్ర సౌష్ఠవ మాత్రిక Q ల మొత్తంగా రాయండి.",
  "q1t":"బోర్డుపై: A = {A}. Aᵀ కనుగొనండి. A సౌష్ఠవమా?",
  "s1t":"A అడ్డు వరుసలు Aᵀ నిలువు వరుసలవుతాయి: (Aᵀ)ᵢⱼ = aⱼᵢ",
  "q1p":"బోర్డుపై: A = {A}. P సౌష్ఠవం, Q వక్ర సౌష్ఠవం అయ్యేలా A = P + Q గా రాయండి.",
  "name":"మాత్రికలు (కూడిక, గుణకారం)",
  "fsub":"గుణకారం: A లోని అడ్డువరుస i ని B లోని నిలువువరుస j తో గుణించి కలపండి. కూడిక: ఒకే స్థానంలోని గడులను కలపండి (cᵢⱼ = aᵢⱼ + bᵢⱼ).",
  "idea":"మాత్రిక అంటే సంఖ్యల పట్టిక. మాత్రికల గుణకారం రెండు పట్టికలను, ఉదాహరణకు పరిమాణం × ధర, ఒకే అడుగులో కలుపుతుంది.",
  "p.a11":"A: అడ్డువరుస 1, నిలువువరుస 1","p.a12":"A: అడ్డువరుస 1, నిలువువరుస 2","p.a21":"A: అడ్డువరుస 2, నిలువువరుస 1","p.a22":"A: అడ్డువరుస 2, నిలువువరుస 2",
  "p.b11":"B: అడ్డువరుస 1, నిలువువరుస 1","p.b12":"B: అడ్డువరుస 1, నిలువువరుస 2","p.b21":"B: అడ్డువరుస 2, నిలువువరుస 1","p.b22":"B: అడ్డువరుస 2, నిలువువరుస 2","p.op":"ప్రక్రియ",
  "ex.shop":"🏪 దుకాణం అమ్మకాలు × ధరలు","ex.league":"⚽ లీగ్ పాయింట్ల పట్టిక","ex.image":"🖼️ చిత్రం ప్రకాశం","ex.routes":"🛣️ ఊళ్ల మధ్య దారులు",
  "shop.rl":"దుకాణం #","shop.k1":"పెన్నులు","shop.k2":"నోట్‌బుక్‌లు","shop.c1":"అమ్మకం విలువ","shop.c2":"లాభం",
  "league.rl":"జట్టు #","league.k1":"గెలుపులు","league.k2":"డ్రాలు","league.c1":"గెలుపుకు 3","league.c2":"గెలుపుకు 2",
  "image.rl":"అడ్డువరుస #","image.k1":"ఎడమ","image.k2":"కుడి","image.c1":"ఎడమ","image.c2":"కుడి",
  "routes.rl":"గ్రామం #","routes.k1":"కూడలి 1","routes.k2":"కూడలి 2","routes.c1":"నగరం 1","routes.c2":"నగరం 2",
  "v.c11":"మొదటి గడి",
  "t1.mul":"అడ్డువరుస × నిలువువరుస: c₁₁ = {a11} × {b11} + {a12} × {b21} = {c11}.",
  "t1.add":"ఒకే స్థానంలోని గడులను కలపండి: c₁₁ = {a11} + {b11} = {c11}.",
  "t2.shop":"దుకాణం 1 {c11} విలువ అమ్మి {c12} లాభం పొందుతుంది; దుకాణం 2 {c21} అమ్మి {c22} లాభం పొందుతుంది.",
  "t2.league":"గెలుపుకు 3 పాయింట్లు అయితే జట్టు 1 కి {c11}, జట్టు 2 కి {c21}; గెలుపుకు 2 అయితే {c12}, {c22}. నియమం మారితే విజేత మారవచ్చు!",
  "t2.image":"ప్రతి పిక్సెల్ తన B విలువ మేరకు ప్రకాశిస్తుంది: పైన ఎడమ పిక్సెల్ {a11} నుండి {c11} అవుతుంది. 255 కంటే ఎక్కువ విలువలను తెర పూర్తి తెలుపుగా చూపిస్తుంది.",
  "t2.routes":"గ్రామం 1 నుండి నగరం 1 కి {c11} దారులు: ప్రతి కూడలికి దారులు × తర్వాతి దారులు, రెండు కూడళ్లకూ కలిపి.",
  "t2.add":"C లోని ప్రతి గడి ఒకే స్థానంలోని రెండు గడుల మొత్తం: {c11}, {c12}, {c21}, {c22}.",
  "t2.mul":"C లోని ప్రతి గడి A లోని పూర్తి అడ్డువరుసను B లోని పూర్తి నిలువువరుసతో కలుపుతుంది: {c11}, {c12}, {c21}, {c22}.",
  "t3.mul":"అడగండి: A × B, B × A ఒకటేనా? రెండు పట్టికలను మార్చి పోల్చండి.",
  "t3.add":"అడగండి: A + B, B + A ఒకటేనా? కూడిక గుణకారం కంటే ఎందుకు సులువు?",
  "t4":"స్ప్రెడ్‌షీట్‌లు, ఫోన్ కెమెరాలు, వీడియో గేమ్ బొమ్మలు ప్రతి సెకనుకు ఇలాంటి లక్షల అడ్డువరుస × నిలువువరుస మొత్తాలు చేస్తాయి.",
  "q1":"బోర్డుపై: A = {A}, B = {B}. C = A {op} B కనుగొనండి.",
  "q2":"మాత్రికలు A = {A}, B = {B} లను కూడండి.",
  "q3":"సోమవారం ఒక దుకాణం {p1} పెన్నులు, {n1} నోట్‌బుక్‌లు అమ్ముతుంది; మంగళవారం {p2} పెన్నులు, {n2} నోట్‌బుక్‌లు. పెన్ను ధర {cp}, నోట్‌బుక్ ధర {cn}. మాత్రికల గుణకారంతో ప్రతి రోజు అమ్మకాలు కనుగొనండి.",
  "a3":"సోమవారం {m}, మంగళవారం {t}",
  "q4":"లీనా జట్టు {w} మ్యాచ్‌లు గెలిచింది, {d} డ్రా చేసింది, {l} ఓడింది. గెలుపుకు 3, డ్రాకు 1, ఓటమికి 0 పాయింట్లు. అడ్డువరుస × నిలువువరుస లబ్ధంగా పాయింట్లు కనుగొనండి.",
  "a4":"{n} పాయింట్లు",
  "und.k":"ప్రకాశం +{v}"
 },
 ta:{
   "sw.n.pen1":"{n} பேனா","sw.n.penN":"{n} பேனாக்கள்","sw.n.book1":"{n} நோட்டுப் புத்தகம்","sw.n.bookN":"{n} நோட்டுப் புத்தகங்கள்","sw.n.win1":"{n} வெற்றி","sw.n.winN":"{n} வெற்றிகள்","sw.n.draw1":"{n} சமநிலை","sw.n.drawN":"{n} சமநிலைகள்","sw.n.road1":"{n} சாலை","sw.n.roadN":"{n} சாலைகள்","sw.mk1":"இரண்டு நிலைகள், S₁, S₂ (எடுத்துக்காட்டாக வெயில் நாட்கள், மழை நாட்கள்). ஒவ்வொரு படியிலும் நிலையான வாய்ப்புகளுடன் அப்படியே இருக்கின்றன அல்லது மாறுகின்றன.","sw.mk2":"<b>நிலைமாற்ற அணி</b> அந்த வாய்ப்புகளை வைத்திருக்கிறது. S₁ இலிருந்து: தங்குதல் {s1}, மாறுதல் {m1}. S₂ இலிருந்து: மாறுதல் {m2}, தங்குதல் {s2}.","sw.mk3":"தொடக்கம்: S₁ இல் {a}, S₂ இல் {b}. ஒரு படிக்குப் பின்: S₁ இல் {c}, S₂ இல் {d}.","sw.mk4":"பல படிகளுக்குப் பின் பங்குகள் மாறுவது நிற்கிறது: S₁ இல் <b>{ss}</b> (\"நிலைத்த நிலை\").","sw.tryMk":"முயன்று பார்: அணி A இன் எண்களை மாற்றி நீலக் கம்பிகள் பச்சைப் புள்ளிக் கோட்டை நோக்கி நகர்வதைப் பார்.","sw.tab":"அணி A என்பது 4 எண்களின் அட்டவணை: மேல் நிரை {a}, {b}; கீழ் நிரை {c}, {d}.","sw.tr":"<b>நிரை நிரல் மாற்று</b> அட்டவணையை அதன் மூலைவிட்டத்தின் (மேல்-இடது முதல் கீழ்-வலது) மேல் புரட்டுகிறது: நிரைகள் நிரல்களாகின்றன.","sw.swap":"எனவே {b} (மேல் வலது), {c} (கீழ் இடது) இடம் மாறுகின்றன; மூலைவிட்ட எண்கள் அப்படியே இருக்கின்றன.","sw.sym":"இங்கு இரண்டும் {b}, எனவே புரட்டினாலும் அட்டவணை ஒன்றுபோல் தெரிகிறது: A <b>சமச்சீர்</b>.","sw.nsym":"{b} ≠ {c}, எனவே புரட்டிய அட்டவணை வேறு: A <b>சமச்சீர் அல்ல</b>.","sw.pq1":"எந்த அட்டவணையும் = ஒரு <b>சமச்சீர் பகுதி</b> (புரட்டினாலும் அதே) + ஒரு <b>எதிர்ச் சமச்சீர் பகுதி</b> (புரட்டினால் எதிர்மறையாகும்). A, அதன் புரட்டிய வடிவத்தின் சராசரி: சமச்சீர் பகுதி {P}.","sw.pq2":"வேறுபாட்டில் பாதி: எதிர்ச் சமச்சீர் பகுதி {Q}. அதன் மூலைவிட்டம் எப்போதும் 0.","sw.tryTr":"முயன்று பார்: மேல்-வலது, கீழ்-இடது எண்களைச் சமமாக்கி என்ன மாறுகிறது என்று பார்.","sw.st.shop":"கடை 1 {a}, {b} விற்கிறது; கடை 2 {c}, {d} விற்கிறது. அட்டவணை B இல் ஒவ்வொன்றின் விலையும் ({p1}, {p2}) ஒவ்வொன்றின் லாபமும் ({g1}, {g2}) உள்ளன.","sw.st.league":"அணி 1 க்கு {w1}, {d1} உள்ளன; அணி 2 க்கு {w2}, {d2} உள்ளன. அட்டவணை B இல் புள்ளிகள்: ஒவ்வொரு வெற்றிக்கும் {pw}, ஒவ்வொரு சமநிலைக்கும் {pd} (விதி 1).","sw.st.routes":"கிராமம் 1 இலிருந்து சந்திப்பு 1 க்கு {r1}, சந்திப்பு 2 க்கு {r2} உள்ளன. அட்டவணை B ஒவ்வொரு சந்திப்பிலிருந்தும் நகரங்களுக்கான சாலைகளை எண்ணுகிறது.","sw.st.image":"4 புள்ளிகள் (பிக்சல்கள்) கொண்ட ஒரு சிறு படம். ஒவ்வொரு எண்ணும் ஒரு புள்ளியின் ஒளிர்வு, 0 (கருப்பு) முதல் 255 (வெள்ளை) வரை.","sw.matrix":"<b>அணி</b> என்பது இதுபோன்ற எண்களின் அட்டவணை மட்டுமே.","sw.add":"இரண்டு அட்டவணைகளைக் <b>கூட்ட</b>, ஒரே இடத்திலுள்ள எண்களைக் கூட்டு.","sw.addTL":"மேல்-இடது: {a} + {b} = <b>{c}</b>. 4 இடங்களுக்கும் இப்படியே.","sw.white":"திரை 255 க்கு மேலான எதையும் தூய வெள்ளையாகக் காட்டுகிறது.","sw.mul":"<b>பெருக்க</b>, A இன் ஒரு நிரை வழியே, B இன் ஒரு நிரல் வழியே கீழே செல்: இணைகளைப் பெருக்கிக் கூட்டு.","sw.mulTL":"மேல்-இடது: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.tl.shop":"அது கடை 1 இன் விற்பனை மதிப்பு.","sw.tl.league":"அது விதி 1 இன்படி அணி 1 இன் புள்ளிகள்.","sw.tl.routes":"அது கிராமம் 1 இலிருந்து நகரம் 1 க்கான வழிகளின் எண்ணிக்கை.","sw.bl.shop":"கீழ்-இடது: கடை 2 க்கு {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl.league":"கீழ்-இடது: அணி 2 க்கு {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl.routes":"கீழ்-இடது: கிராமம் 2 இலிருந்து நகரம் 1 க்கு {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl":"கீழ்-இடது: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.try":"முயன்று பார்: A இன் மேல்-இடது எண்ணை மாற்றி அட்டவணைகளுக்குக் கீழுள்ள பச்சை வரி மாறுவதைப் பார்.",
  "v.ss":"நிலைத்த நிலை",
  "c.step":"படி {n}",
  "mk.t1":"மாற்ற அணி: ஒவ்வொரு நிரலும் ஒரு நிலை அடுத்து எங்கே செல்கிறது என்று கூறுகிறது. S₁ இலிருந்து: அங்கேயே இருப்பது {p11}, S₂ க்குச் செல்வது {p21}. S₂ இலிருந்து: S₁ க்குச் செல்வது {p12}, அங்கேயே இருப்பது {p22}. ஒவ்வொரு நிரலின் கூடுதலும் 1.",
  "mk.t2":"படிப்படியாக: x₁ = P x₀. x₀ = {x0} இலிருந்து தொடங்கினால் ஒரு படிக்குப் பின் x₁ = {x1}.",
  "mk.t3":"பல படிகளுக்குப் பின் வெக்டர் மாறுவது நின்றுவிடும்: P s = s ஆகும் நிலைத்த நிலை s = {ss}. கேளுங்கள்: இது நாம் தொடங்கும் இடத்தைப் பொறுத்ததா?",
  "mk.t4":"நடைமுறைப் பயன்கள்: இரண்டு பிராண்டுகளின் சந்தைப் பங்கு, நாளுக்கு நாள் வானிலை (வெயில் அல்லது மழை), மன்றங்களை மாற்றும் மாணவர்கள். அணியில் உள்ள எண்கள் நிகழ்தகவுகள்.",
  "q1m":"பலகையில் மாற்ற அணி P = {P}, தொடக்க வெக்டர் x₀ = {x0}. x₁ = P x₀, x₂ = P x₁ ஆகியவற்றைக் கண்டுபிடிக்கவும்.",
  "q8m":"வானிலை: வெயில் நாளுக்குப் பின் மழை வரும் நிகழ்தகவு {a}; மழை நாளுக்குப் பின் வெயில் வரும் நிகழ்தகவு {b}. நீண்ட காலத்தில் வெயில் நாள்களின் பங்கை (நிலைத்த நிலை) கண்டுபிடிக்கவும்.",
  "s8m":"நிலைத்த நிலையில் ஓட்டங்கள் சமநிலையில் உள்ளன: {a} × s₁ = {b} × s₂, s₁ + s₂ = 1",
  "a8m":"வெயில் {s1} %, மழை {s2} %",
  "g1":"வரிசை முக்கியம்: இந்த எண்களுடன் AB = {ab}, ஆனால் BA = {ba}. அணிப் பெருக்கல் பரிமாற்றுப் பண்பு கொண்டதல்ல; ஆனால் சேர்ப்பு, (AB)C = A(BC), பங்கீடு, A(B + C) = AB + AC, பண்புகள் உண்டு.","g2":"மாறுநிலை (மார்க்கோவ்) அணிகள் மாற்றத்தை மாதிரியாக்குகின்றன: நிரல் j இல் நிலை j இலிருந்து ஒவ்வொரு நிலைக்கும் செல்லும் நிகழ்தகவுகள் உள்ளன; எனவே ஒவ்வொரு நிரலின் கூட்டல் 1. நிலை வெக்டரை அணியால் பெருக்கினால் அடுத்த ஆண்டுப் பங்குகள் (வாடிக்கையாளர், வானிலை, வாக்காளர்) கிடைக்கும்; மீண்டும் மீண்டும் செய்தால் நிலைத்த நிலை வரும்.","qk":"k = {k}, A = {A} க்கு kA காண்க.","sk1":"A இன் ஒவ்வொரு உறுப்பையும் {k} ஆல் பெருக்குக","qmk":"ஒவ்வொரு ஆண்டும் X நிறுவனத்தின் {a}% வாடிக்கையாளர்கள் X இலேயே தங்குகின்றனர்; Y இன் {b}% வாடிக்கையாளர்கள் X க்கு மாறுகின்றனர். இன்று சந்தையில் X இன் பங்கு {x}%. மாறுநிலை அணி மூலம் அடுத்த ஆண்டுப் பங்குகளைக் காண்க.","qv":"அணி {M} இன் கீழ் புள்ளி ({x}, {y}) இன் பிம்பத்தைக் கண்டு உருமாற்றத்தை விவரிக்கவும்.","tv.r90":"ஆதியைச் சுற்றி 90° இடஞ்சுழிச் சுழற்சி","tv.rx":"x-அச்சில் எதிரொளிப்பு","tv.d2":"ஆதியிலிருந்து 2 மடங்கு பெரிதாக்கல்","tv.ryx":"y = x கோட்டில் எதிரொளிப்பு",
  "v.yes":"ஆம்",
  "v.no":"இல்லை",
  "v.ord":"A இன் வரிசை, வகை",
  "ty.sq":"சதுர",
  "ty.zero":"பூஜ்ஜிய அணி",
  "ty.id":"அலகு அணி",
  "ty.sc":"திசையிலி அணி",
  "ty.diag":"மூலைவிட்ட அணி",
  "ty.sym":"சமச்சீர்",
  "ty.row":"நிரை அணி",
  "ty.col":"நிரல் அணி",
  "ty.rect":"செவ்வக அணி",
  "k.sym":"சமச்சீர்",
  "k.nsym":"சமச்சீர் அல்ல",
  "t1.tr":"நிரை நிரல் மாற்று: நிரைகள் நிரல்களாகின்றன. a₁₂ = {a12}, Aᵀ இல் நிரை 2, நிரல் 1 க்குச் செல்கிறது, a₂₁ = {a21} மேலே வருகிறது; மூலைவிட்டம் அப்படியே. இருமுறை செய்தால் A திரும்பும்: (Aᵀ)ᵀ = A.",
  "t2.tr":"பண்புகள்: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ, (AB)ᵀ = BᵀAᵀ (வரிசை மாறுகிறது). இங்கு (AB)ᵀ = BᵀAᵀ = {abt}.",
  "t3.sym":"a₁₂ = a₂₁ = {a12} எனவே A சமச்சீர் அணி (Aᵀ = A). கேளுங்கள்: ஊர்களுக்கு இடையிலான தொலைவு அட்டவணை ஏன் எப்போதும் சமச்சீர்?",
  "t3.nsym":"A சமச்சீர் அல்ல: a₁₂ = {a12}, ஆனால் a₂₁ = {a21}. கேளுங்கள்: எந்த மாற்றம் Aᵀ = A ஆக்கும்? ஊர்களுக்கு இடையிலான தொலைவு அட்டவணை ஏன் எப்போதும் சமச்சீர்?",
  "t1.pq":"ஒவ்வொரு சதுர அணியும் ஒரு சமச்சீர் பகுதியும் ஓர் எதிர் சமச்சீர் பகுதியும் சேர்ந்தது: P = ½(A + Aᵀ), Q = ½(A − Aᵀ). இங்கு P = {P}, Q = {Q}.",
  "t2.pq":"P சமச்சீர் (Pᵀ = P). Q எதிர் சமச்சீர் (Qᵀ = −Q): q₁₂ = {q12}, q₂₁ = {q21} எதிரெதிர், அதன் மூலைவிட்டம் 0.",
  "t3.pq":"கேளுங்கள்: எதிர் சமச்சீர் அணியின் ஒவ்வொரு மூலைவிட்ட உறுப்பும் ஏன் 0? (a = −a என்பது a = 0 க்கு மட்டும்.)",
  "t5":"வரிசை, வகை: A இல் 2 நிரைகள், 2 நிரல்கள், எனவே அதன் வரிசை 2 × 2. இங்கு இது: {t}. நிரை அணியில் ஒரு நிரை (1 × n), நிரல் அணியில் ஒரு நிரல் (m × 1); மூலைவிட்ட அணியில் மூலைவிட்டத்துக்கு வெளியே பூஜ்ஜியம், திசையிலி அணியில் சம மூலைவிட்ட உறுப்புகள், அலகு அணி I இல் 1, பூஜ்ஜிய அணி O இல் 0 மட்டும்.",
  "q5":"ஓர் அணியில் {m} நிரைகள், {n} நிரல்கள் உள்ளன. அதன் வரிசை என்ன, எத்தனை உறுப்புகள், எந்த வகை?",
  "a5":"வரிசை {m} × {n}, {e} உறுப்புகள், {t}",
  "q6":"A = {A}, B = {B}. (AB)ᵀ, BᵀAᵀ காண்க, ஒப்பிடுக.",
  "q7":"A = {A} ஐ ஒரு சமச்சீர் அணி P, ஓர் எதிர் சமச்சீர் அணி Q இன் கூடுதலாக எழுதுக.",
  "q1t":"பலகையில்: A = {A}. Aᵀ காண்க. A சமச்சீரா?",
  "s1t":"A இன் நிரைகள் Aᵀ இன் நிரல்களாகின்றன: (Aᵀ)ᵢⱼ = aⱼᵢ",
  "q1p":"பலகையில்: A = {A}. P சமச்சீர், Q எதிர் சமச்சீர் என A = P + Q என எழுதுக.",
  "name":"அணிகள் (கூட்டல், பெருக்கல்)",
  "fsub":"பெருக்கல்: A இன் நிரை i ஐ B இன் நிரல் j ஆல் பெருக்கிக் கூட்டவும். கூட்டல்: ஒரே இடத்திலுள்ள கட்டங்களைக் கூட்டவும் (cᵢⱼ = aᵢⱼ + bᵢⱼ).",
  "idea":"அணி என்பது எண்களின் அட்டவணை. அணிப் பெருக்கல் இரண்டு அட்டவணைகளை, எடுத்துக்காட்டாக அளவு × விலை, ஒரே படியில் இணைக்கிறது.",
  "p.a11":"A: நிரை 1, நிரல் 1","p.a12":"A: நிரை 1, நிரல் 2","p.a21":"A: நிரை 2, நிரல் 1","p.a22":"A: நிரை 2, நிரல் 2",
  "p.b11":"B: நிரை 1, நிரல் 1","p.b12":"B: நிரை 1, நிரல் 2","p.b21":"B: நிரை 2, நிரல் 1","p.b22":"B: நிரை 2, நிரல் 2","p.op":"செயல்",
  "ex.shop":"🏪 கடை விற்பனை × விலைகள்","ex.league":"⚽ லீக் புள்ளிப் பட்டியல்","ex.image":"🖼️ படத்தின் ஒளிர்வு","ex.routes":"🛣️ ஊர்களுக்கிடையே வழிகள்",
  "shop.rl":"கடை #","shop.k1":"பேனாக்கள்","shop.k2":"நோட்டுகள்","shop.c1":"விற்பனை மதிப்பு","shop.c2":"லாபம்",
  "league.rl":"அணி #","league.k1":"வெற்றிகள்","league.k2":"சமநிலைகள்","league.c1":"வெற்றிக்கு 3","league.c2":"வெற்றிக்கு 2",
  "image.rl":"நிரை #","image.k1":"இடது","image.k2":"வலது","image.c1":"இடது","image.c2":"வலது",
  "routes.rl":"கிராமம் #","routes.k1":"சந்திப்பு 1","routes.k2":"சந்திப்பு 2","routes.c1":"நகரம் 1","routes.c2":"நகரம் 2",
  "v.c11":"முதல் கட்டம்",
  "t1.mul":"நிரை × நிரல்: c₁₁ = {a11} × {b11} + {a12} × {b21} = {c11}.",
  "t1.add":"ஒரே இடத்திலுள்ள கட்டங்களைக் கூட்டுங்கள்: c₁₁ = {a11} + {b11} = {c11}.",
  "t2.shop":"கடை 1 {c11} மதிப்புக்கு விற்று {c12} லாபம் ஈட்டுகிறது; கடை 2 {c21} க்கு விற்று {c22} லாபம் ஈட்டுகிறது.",
  "t2.league":"வெற்றிக்கு 3 புள்ளிகள் என்றால் அணி 1 க்கு {c11}, அணி 2 க்கு {c21}; வெற்றிக்கு 2 என்றால் {c12}, {c22}. விதி மாறினால் வெற்றியாளர் மாறலாம்!",
  "t2.image":"ஒவ்வொரு பிக்சலும் தன் B மதிப்பு அளவு ஒளிர்கிறது: மேல் இடது பிக்சல் {a11} இலிருந்து {c11} ஆகிறது. 255 க்கு மேலான மதிப்புகளைத் திரை முழு வெள்ளையாகக் காட்டும்.",
  "t2.routes":"கிராமம் 1 இலிருந்து நகரம் 1 க்கு {c11} வழிகள்: ஒவ்வொரு சந்திப்புக்கான வழிகள் × அடுத்த வழிகள், இரண்டு சந்திப்புகளுக்கும் கூட்டி.",
  "t2.add":"C இன் ஒவ்வொரு கட்டமும் ஒரே இடத்திலுள்ள இரண்டு கட்டங்களின் கூடுதல்: {c11}, {c12}, {c21}, {c22}.",
  "t2.mul":"C இன் ஒவ்வொரு கட்டமும் A இன் முழு நிரையையும் B இன் முழு நிரலையும் இணைக்கிறது: {c11}, {c12}, {c21}, {c22}.",
  "t3.mul":"கேளுங்கள்: A × B உம் B × A உம் ஒன்றா? இரண்டு அட்டவணைகளையும் மாற்றி ஒப்பிடுங்கள்.",
  "t3.add":"கேளுங்கள்: A + B உம் B + A உம் ஒன்றா? கூட்டல் பெருக்கலை விட ஏன் எளிது?",
  "t4":"விரிதாள்கள், கைப்பேசிக் கேமராக்கள், வீடியோ விளையாட்டுப் படங்கள் ஒவ்வொரு வினாடியும் இப்படிப்பட்ட லட்சக்கணக்கான நிரை × நிரல் கூட்டல்களைச் செய்கின்றன.",
  "q1":"பலகையில்: A = {A}, B = {B}. C = A {op} B ஐக் காண்க.",
  "q2":"A = {A}, B = {B} ஆகிய அணிகளைக் கூட்டுக.",
  "q3":"திங்கள் அன்று ஒரு கடை {p1} பேனாக்களும் {n1} நோட்டுகளும் விற்கிறது; செவ்வாய் அன்று {p2} பேனாக்களும் {n2} நோட்டுகளும். ஒரு பேனா விலை {cp}, ஒரு நோட்டு விலை {cn}. அணிப் பெருக்கல் மூலம் ஒவ்வொரு நாளின் விற்பனையைக் காண்க.",
  "a3":"திங்கள் {m}, செவ்வாய் {t}",
  "q4":"லீனாவின் அணி {w} போட்டிகளில் வென்றது, {d} சமநிலை, {l} தோல்வி. வெற்றிக்கு 3, சமநிலைக்கு 1, தோல்விக்கு 0 புள்ளிகள். நிரை × நிரல் பெருக்கலாகப் புள்ளிகளைக் காண்க.",
  "a4":"{n} புள்ளிகள்",
  "und.k":"ஒளிர்வு +{v}"
 },
 kn:{
   "sw.n.pen1":"{n} ಪೆನ್ನು","sw.n.penN":"{n} ಪೆನ್ನುಗಳು","sw.n.book1":"{n} ನೋಟ್‌ಬುಕ್","sw.n.bookN":"{n} ನೋಟ್‌ಬುಕ್‌ಗಳು","sw.n.win1":"{n} ಗೆಲುವು","sw.n.winN":"{n} ಗೆಲುವುಗಳು","sw.n.draw1":"{n} ಡ್ರಾ","sw.n.drawN":"{n} ಡ್ರಾಗಳು","sw.n.road1":"{n} ರಸ್ತೆ","sw.n.roadN":"{n} ರಸ್ತೆಗಳು","sw.mk1":"ಎರಡು ಸ್ಥಿತಿಗಳು, S₁ ಮತ್ತು S₂ (ಉದಾಹರಣೆಗೆ ಬಿಸಿಲು ದಿನಗಳು ಮತ್ತು ಮಳೆ ದಿನಗಳು). ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ನಿಗದಿತ ಸಂಭವನೀಯತೆಗಳೊಂದಿಗೆ ಹಾಗೆಯೇ ಉಳಿಯುತ್ತವೆ ಅಥವಾ ಬದಲಾಗುತ್ತವೆ.","sw.mk2":"<b>ಪರಿವರ್ತನ ಮಾತೃಕೆ</b> ಆ ಸಂಭವನೀಯತೆಗಳನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ. S₁ ನಿಂದ: ಉಳಿಯುವುದು {s1}, ಬದಲಾಗುವುದು {m1}. S₂ ನಿಂದ: ಬದಲಾಗುವುದು {m2}, ಉಳಿಯುವುದು {s2}.","sw.mk3":"ಆರಂಭ: S₁ ನಲ್ಲಿ {a} ಮತ್ತು S₂ ನಲ್ಲಿ {b}. ಒಂದು ಹೆಜ್ಜೆಯ ನಂತರ: S₁ ನಲ್ಲಿ {c} ಮತ್ತು S₂ ನಲ್ಲಿ {d}.","sw.mk4":"ಅನೇಕ ಹೆಜ್ಜೆಗಳ ನಂತರ ಪಾಲುಗಳು ಬದಲಾಗುವುದು ನಿಲ್ಲುತ್ತದೆ: S₁ ನಲ್ಲಿ <b>{ss}</b> (\"ಸ್ಥಿರ ಸ್ಥಿತಿ\").","sw.tryMk":"ಪ್ರಯತ್ನಿಸಿ: ಮಾತೃಕೆ A ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಬದಲಿಸಿ, ನೀಲಿ ಕಂಬಿಗಳು ಹಸಿರು ಚುಕ್ಕೆ ಗೆರೆಯ ಕಡೆಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.tab":"ಮಾತೃಕೆ A ಎಂದರೆ 4 ಸಂಖ್ಯೆಗಳ ಕೋಷ್ಟಕ: ಮೇಲಿನ ಸಾಲು {a}, {b}; ಕೆಳಗಿನ ಸಾಲು {c}, {d}.","sw.tr":"<b>ಪರಿವರ್ತ</b> ಕೋಷ್ಟಕವನ್ನು ಅದರ ಕರ್ಣದ (ಮೇಲೆ-ಎಡದಿಂದ ಕೆಳಗೆ-ಬಲಕ್ಕೆ) ಮೇಲೆ ತಿರುಗಿಸುತ್ತದೆ: ಸಾಲುಗಳು ಕಾಲಂಗಳಾಗುತ್ತವೆ.","sw.swap":"ಆದ್ದರಿಂದ {b} (ಮೇಲೆ ಬಲ) ಮತ್ತು {c} (ಕೆಳಗೆ ಎಡ) ಸ್ಥಾನ ಬದಲಿಸುತ್ತವೆ; ಕರ್ಣದ ಸಂಖ್ಯೆಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ.","sw.sym":"ಇಲ್ಲಿ ಎರಡೂ {b}, ಆದ್ದರಿಂದ ತಿರುಗಿಸಿದರೂ ಕೋಷ್ಟಕ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತದೆ: A <b>ಸಮಮಿತ</b>.","sw.nsym":"{b} ≠ {c}, ಆದ್ದರಿಂದ ತಿರುಗಿಸಿದ ಕೋಷ್ಟಕ ಬೇರೆ: A <b>ಸಮಮಿತವಲ್ಲ</b>.","sw.pq1":"ಯಾವುದೇ ಕೋಷ್ಟಕ = ಒಂದು <b>ಸಮಮಿತ ಭಾಗ</b> (ತಿರುಗಿಸಿದರೂ ಅದೇ) + ಒಂದು <b>ವಿಷಮ ಸಮಮಿತ ಭಾಗ</b> (ತಿರುಗಿಸಿದರೆ ಋಣವಾಗುತ್ತದೆ). A ಮತ್ತು ಅದರ ತಿರುಗಿಸಿದ ರೂಪದ ಸರಾಸರಿ: ಸಮಮಿತ ಭಾಗ {P}.","sw.pq2":"ವ್ಯತ್ಯಾಸದ ಅರ್ಧ: ವಿಷಮ ಸಮಮಿತ ಭಾಗ {Q}. ಅದರ ಕರ್ಣ ಯಾವಾಗಲೂ 0.","sw.tryTr":"ಪ್ರಯತ್ನಿಸಿ: ಮೇಲೆ-ಬಲ ಮತ್ತು ಕೆಳಗೆ-ಎಡ ಸಂಖ್ಯೆಗಳನ್ನು ಸಮ ಮಾಡಿ ಏನು ಬದಲಾಗುತ್ತದೆ ಎಂದು ನೋಡಿ.","sw.st.shop":"ಅಂಗಡಿ 1 {a} ಮತ್ತು {b} ಮಾರುತ್ತದೆ; ಅಂಗಡಿ 2 {c} ಮತ್ತು {d} ಮಾರುತ್ತದೆ. ಕೋಷ್ಟಕ B ಯಲ್ಲಿ ಪ್ರತಿಯೊಂದರ ಬೆಲೆ ({p1} ಮತ್ತು {p2}) ಮತ್ತು ಪ್ರತಿಯೊಂದರ ಲಾಭ ({g1} ಮತ್ತು {g2}) ಇವೆ.","sw.st.league":"ತಂಡ 1 ಕ್ಕೆ {w1} ಮತ್ತು {d1} ಇವೆ; ತಂಡ 2 ಕ್ಕೆ {w2} ಮತ್ತು {d2} ಇವೆ. ಕೋಷ್ಟಕ B ಯಲ್ಲಿ ಅಂಕಗಳು: ಪ್ರತಿ ಗೆಲುವಿಗೆ {pw} ಮತ್ತು ಪ್ರತಿ ಡ್ರಾಗೆ {pd} (ನಿಯಮ 1).","sw.st.routes":"ಹಳ್ಳಿ 1 ರಿಂದ ಜಂಕ್ಷನ್ 1 ಕ್ಕೆ {r1} ಮತ್ತು ಜಂಕ್ಷನ್ 2 ಕ್ಕೆ {r2} ಇವೆ. ಕೋಷ್ಟಕ B ಪ್ರತಿ ಜಂಕ್ಷನ್‌ನಿಂದ ನಗರಗಳಿಗೆ ರಸ್ತೆಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.st.image":"4 ಚುಕ್ಕೆಗಳ (ಪಿಕ್ಸೆಲ್‌ಗಳ) ಒಂದು ಪುಟ್ಟ ಚಿತ್ರ. ಪ್ರತಿ ಸಂಖ್ಯೆ ಒಂದು ಚುಕ್ಕೆಯ ಹೊಳಪು, 0 (ಕಪ್ಪು) ಯಿಂದ 255 (ಬಿಳಿ) ವರೆಗೆ.","sw.matrix":"<b>ಮಾತೃಕೆ</b> ಎಂದರೆ ಇಂತಹ ಸಂಖ್ಯೆಗಳ ಕೋಷ್ಟಕ ಅಷ್ಟೇ.","sw.add":"ಎರಡು ಕೋಷ್ಟಕಗಳನ್ನು <b>ಕೂಡಿಸಲು</b>, ಒಂದೇ ಸ್ಥಾನದ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸಿ.","sw.addTL":"ಮೇಲೆ-ಎಡ: {a} + {b} = <b>{c}</b>. ಎಲ್ಲಾ 4 ಸ್ಥಾನಗಳಿಗೂ ಹೀಗೆಯೇ.","sw.white":"ಪರದೆ 255 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನದನ್ನು ಶುದ್ಧ ಬಿಳಿಯಾಗಿ ತೋರಿಸುತ್ತದೆ.","sw.mul":"<b>ಗುಣಿಸಲು</b>, A ಯ ಒಂದು ಸಾಲಿನ ಉದ್ದಕ್ಕೂ ಮತ್ತು B ಯ ಒಂದು ಕಾಲಂನ ಕೆಳಗೆ ಹೋಗಿ: ಜೋಡಿಗಳನ್ನು ಗುಣಿಸಿ ಕೂಡಿಸಿ.","sw.mulTL":"ಮೇಲೆ-ಎಡ: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.tl.shop":"ಅದು ಅಂಗಡಿ 1 ರ ಮಾರಾಟದ ಮೌಲ್ಯ.","sw.tl.league":"ಅದು ನಿಯಮ 1 ರಂತೆ ತಂಡ 1 ರ ಅಂಕಗಳು.","sw.tl.routes":"ಅದು ಹಳ್ಳಿ 1 ರಿಂದ ನಗರ 1 ಕ್ಕೆ ದಾರಿಗಳ ಸಂಖ್ಯೆ.","sw.bl.shop":"ಕೆಳಗೆ-ಎಡ: ಅಂಗಡಿ 2 ಕ್ಕೆ {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl.league":"ಕೆಳಗೆ-ಎಡ: ತಂಡ 2 ಕ್ಕೆ {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl.routes":"ಕೆಳಗೆ-ಎಡ: ಹಳ್ಳಿ 2 ರಿಂದ ನಗರ 1 ಕ್ಕೆ {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.bl":"ಕೆಳಗೆ-ಎಡ: {a} × {b} + {c} × {d} = <b>{e}</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: A ಯ ಮೇಲೆ-ಎಡ ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಕೋಷ್ಟಕಗಳ ಕೆಳಗಿನ ಹಸಿರು ಸಾಲು ನವೀಕರಣಗೊಳ್ಳುವುದನ್ನು ನೋಡಿ.",
  "v.ss":"ಸ್ಥಿರ ಸ್ಥಿತಿ",
  "c.step":"ಹಂತ {n}",
  "mk.t1":"ಸಂಕ್ರಮಣ ಮಾತೃಕೆ: ಪ್ರತಿ ಕಾಲಂ ಒಂದು ಸ್ಥಿತಿ ಮುಂದೆ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ. S₁ ನಿಂದ: ಅಲ್ಲೇ ಉಳಿಯುವುದು {p11}, S₂ ಗೆ ಹೋಗುವುದು {p21}. S₂ ನಿಂದ: S₁ ಗೆ ಹೋಗುವುದು {p12}, ಅಲ್ಲೇ ಉಳಿಯುವುದು {p22}. ಪ್ರತಿ ಕಾಲಂನ ಮೊತ್ತ 1.",
  "mk.t2":"ಹಂತ ಹಂತವಾಗಿ: x₁ = P x₀. x₀ = {x0} ನಿಂದ ಆರಂಭಿಸಿದರೆ ಒಂದು ಹಂತದ ನಂತರ x₁ = {x1}.",
  "mk.t3":"ಅನೇಕ ಹಂತಗಳ ನಂತರ ಸದಿಶ ಬದಲಾಗುವುದು ನಿಲ್ಲುತ್ತದೆ: P s = s ಆಗುವ ಸ್ಥಿರ ಸ್ಥಿತಿ s = {ss}. ಕೇಳಿ: ಇದು ನಾವು ಎಲ್ಲಿಂದ ಆರಂಭಿಸುತ್ತೇವೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸುತ್ತದೆಯೇ?",
  "mk.t4":"ನಿಜ ಜೀವನದ ಬಳಕೆಗಳು: ಎರಡು ಬ್ರ್ಯಾಂಡ್‌ಗಳ ಮಾರುಕಟ್ಟೆ ಪಾಲು, ದಿನದಿಂದ ದಿನಕ್ಕೆ ಹವಾಮಾನ (ಬಿಸಿಲು ಅಥವಾ ಮಳೆ), ಕ್ಲಬ್ ಬದಲಿಸುವ ವಿದ್ಯಾರ್ಥಿಗಳು. ಮಾತೃಕೆಯ ಸಂಖ್ಯೆಗಳು ಸಂಭವನೀಯತೆಗಳು.",
  "q1m":"ಫಲಕದಲ್ಲಿ ಸಂಕ್ರಮಣ ಮಾತೃಕೆ P = {P}, ಆರಂಭಿಕ ಸದಿಶ x₀ = {x0}. x₁ = P x₀ ಮತ್ತು x₂ = P x₁ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q8m":"ಹವಾಮಾನ: ಬಿಸಿಲಿನ ದಿನದ ನಂತರ ಮಳೆ ಬರುವ ಸಂಭವನೀಯತೆ {a}; ಮಳೆಯ ದಿನದ ನಂತರ ಬಿಸಿಲು ಬರುವ ಸಂಭವನೀಯತೆ {b}. ದೀರ್ಘಾವಧಿಯಲ್ಲಿ ಬಿಸಿಲಿನ ದಿನಗಳ ಪಾಲು (ಸ್ಥಿರ ಸ್ಥಿತಿ) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s8m":"ಸ್ಥಿರ ಸ್ಥಿತಿಯಲ್ಲಿ ಹರಿವುಗಳು ಸಮತೋಲನದಲ್ಲಿರುತ್ತವೆ: {a} × s₁ = {b} × s₂, s₁ + s₂ = 1",
  "a8m":"ಬಿಸಿಲು {s1} %, ಮಳೆ {s2} %",
  "g1":"ಕ್ರಮ ಮುಖ್ಯ: ಈ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ AB = {ab} ಆದರೆ BA = {ba}. ಮಾತೃಕೆ ಗುಣಾಕಾರ ಪರಿವರ್ತನೀಯವಲ್ಲ, ಆದರೂ ಸಹವರ್ತನೀಯ, (AB)C = A(BC), ಮತ್ತು ವಿತರಣಾ, A(B + C) = AB + AC, ನಿಯಮ ಪಾಲಿಸುತ್ತದೆ.","g2":"ಪರಿವರ್ತನಾ (ಮಾರ್ಕೊವ್) ಮಾತೃಕೆಗಳು ಬದಲಾವಣೆಯನ್ನು ಮಾದರಿಗೊಳಿಸುತ್ತವೆ: ಕಾಲಂ j ಯಲ್ಲಿ ಸ್ಥಿತಿ j ಯಿಂದ ಪ್ರತಿ ಸ್ಥಿತಿಗೆ ಹೋಗುವ ಸಂಭವನೀಯತೆಗಳಿವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಕಾಲಂನ ಮೊತ್ತ 1. ಸ್ಥಿತಿ ಸದಿಶವನ್ನು ಮಾತೃಕೆಯಿಂದ ಗುಣಿಸಿದರೆ ಮುಂದಿನ ವರ್ಷದ ಪಾಲುಗಳು (ಗ್ರಾಹಕರು, ಹವಾಮಾನ, ಮತದಾರರು) ಸಿಗುತ್ತವೆ; ಪುನರಾವರ್ತಿಸಿದರೆ ಸ್ಥಿರ ಸ್ಥಿತಿ ಬರುತ್ತದೆ.","qk":"k = {k} ಮತ್ತು A = {A} ಗೆ kA ಕಂಡುಹಿಡಿಯಿರಿ.","sk1":"A ಯ ಪ್ರತಿ ಅಂಶವನ್ನು {k} ಯಿಂದ ಗುಣಿಸಿ","qmk":"ಪ್ರತಿ ವರ್ಷ ಬ್ರ್ಯಾಂಡ್ X ನ {a}% ಗ್ರಾಹಕರು X ನಲ್ಲೇ ಉಳಿಯುತ್ತಾರೆ, ಬ್ರ್ಯಾಂಡ್ Y ನ {b}% ಗ್ರಾಹಕರು X ಗೆ ಬದಲಾಗುತ್ತಾರೆ. ಇಂದು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ X ಪಾಲು {x}%. ಪರಿವರ್ತನಾ ಮಾತೃಕೆಯಿಂದ ಮುಂದಿನ ವರ್ಷದ ಪಾಲುಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","qv":"ಮಾತೃಕೆ {M} ಅಡಿಯಲ್ಲಿ ಬಿಂದು ({x}, {y}) ಯ ಪ್ರತಿಬಿಂಬ ಕಂಡುಹಿಡಿದು ರೂಪಾಂತರವನ್ನು ವಿವರಿಸಿ.","tv.r90":"ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ 90° ಅಪ್ರದಕ್ಷಿಣ ಭ್ರಮಣ","tv.rx":"x-ಅಕ್ಷದಲ್ಲಿ ಪ್ರತಿಫಲನ","tv.d2":"ಮೂಲಬಿಂದುವಿನಿಂದ 2 ಪಟ್ಟು ಹಿಗ್ಗಿಸುವಿಕೆ","tv.ryx":"y = x ರೇಖೆಯಲ್ಲಿ ಪ್ರತಿಫಲನ",
  "v.yes":"ಹೌದು",
  "v.no":"ಇಲ್ಲ",
  "v.ord":"A ಯ ಕ್ರಮ, ಬಗೆ",
  "ty.sq":"ಚೌಕ",
  "ty.zero":"ಶೂನ್ಯ ಮಾತೃಕೆ",
  "ty.id":"ಏಕಮಾನ ಮಾತೃಕೆ",
  "ty.sc":"ಅದಿಶ ಮಾತೃಕೆ",
  "ty.diag":"ಕರ್ಣೀಯ ಮಾತೃಕೆ",
  "ty.sym":"ಸಮಮಿತ",
  "ty.row":"ಸಾಲು ಮಾತೃಕೆ",
  "ty.col":"ಕಂಬಸಾಲು ಮಾತೃಕೆ",
  "ty.rect":"ಆಯತ ಮಾತೃಕೆ",
  "k.sym":"ಸಮಮಿತ",
  "k.nsym":"ಸಮಮಿತವಲ್ಲ",
  "t1.tr":"ಪರಿವರ್ತ: ಸಾಲುಗಳು ಕಂಬಸಾಲುಗಳಾಗುತ್ತವೆ. a₁₂ = {a12}, Aᵀ ಯ 2ನೇ ಸಾಲು, 1ನೇ ಕಂಬಸಾಲಿಗೆ ಹೋಗುತ್ತದೆ, a₂₁ = {a21} ಮೇಲೆ ಬರುತ್ತದೆ; ಕರ್ಣ ಹಾಗೆಯೇ ಇರುತ್ತದೆ. ಎರಡು ಬಾರಿ ಮಾಡಿದರೆ A ಮರಳುತ್ತದೆ: (Aᵀ)ᵀ = A.",
  "t2.tr":"ಗುಣಗಳು: (A + B)ᵀ = Aᵀ + Bᵀ, (kA)ᵀ = kAᵀ ಮತ್ತು (AB)ᵀ = BᵀAᵀ (ಕ್ರಮ ತಿರುಗುತ್ತದೆ). ಇಲ್ಲಿ (AB)ᵀ = BᵀAᵀ = {abt}.",
  "t3.sym":"a₁₂ = a₂₁ = {a12} ಆದ್ದರಿಂದ A ಸಮಮಿತ (Aᵀ = A). ಕೇಳಿ: ಊರುಗಳ ನಡುವಿನ ದೂರಗಳ ಕೋಷ್ಟಕ ಯಾವಾಗಲೂ ಸಮಮಿತ ಏಕೆ?",
  "t3.nsym":"A ಸಮಮಿತವಲ್ಲ: a₁₂ = {a12}, ಆದರೆ a₂₁ = {a21}. ಕೇಳಿ: ಯಾವ ಬದಲಾವಣೆ Aᵀ = A ಮಾಡುತ್ತದೆ? ಊರುಗಳ ನಡುವಿನ ದೂರಗಳ ಕೋಷ್ಟಕ ಯಾವಾಗಲೂ ಸಮಮಿತ ಏಕೆ?",
  "t1.pq":"ಪ್ರತಿ ಚೌಕ ಮಾತೃಕೆ ಒಂದು ಸಮಮಿತ ಭಾಗ ಮತ್ತು ಒಂದು ವಕ್ರ ಸಮಮಿತ ಭಾಗದ ಮೊತ್ತ: P = ½(A + Aᵀ), Q = ½(A − Aᵀ). ಇಲ್ಲಿ P = {P}, Q = {Q}.",
  "t2.pq":"P ಸಮಮಿತ (Pᵀ = P). Q ವಕ್ರ ಸಮಮಿತ (Qᵀ = −Q): q₁₂ = {q12}, q₂₁ = {q21} ವಿರುದ್ಧಗಳು, ಅದರ ಕರ್ಣ 0.",
  "t3.pq":"ಕೇಳಿ: ವಕ್ರ ಸಮಮಿತ ಮಾತೃಕೆಯ ಪ್ರತಿ ಕರ್ಣೀಯ ಧಾತು 0 ಏಕೆ? (a = −a ಎಂದರೆ a = 0 ಮಾತ್ರ.)",
  "t5":"ಕ್ರಮ ಮತ್ತು ಬಗೆ: A ಯಲ್ಲಿ 2 ಸಾಲು, 2 ಕಂಬಸಾಲು, ಆದ್ದರಿಂದ ಅದರ ಕ್ರಮ 2 × 2. ಇಲ್ಲಿ ಇದು: {t}. ಸಾಲು ಮಾತೃಕೆಯಲ್ಲಿ ಒಂದು ಸಾಲು (1 × n), ಕಂಬಸಾಲು ಮಾತೃಕೆಯಲ್ಲಿ ಒಂದು ಕಂಬಸಾಲು (m × 1); ಕರ್ಣೀಯ ಮಾತೃಕೆಯಲ್ಲಿ ಕರ್ಣದ ಹೊರಗೆ ಸೊನ್ನೆ, ಅದಿಶ ಮಾತೃಕೆಯಲ್ಲಿ ಸಮ ಕರ್ಣೀಯ ಧಾತುಗಳು, ಏಕಮಾನ I ಯಲ್ಲಿ 1, ಶೂನ್ಯ ಮಾತೃಕೆ O ಯಲ್ಲಿ 0 ಮಾತ್ರ.",
  "q5":"ಒಂದು ಮಾತೃಕೆಯಲ್ಲಿ {m} ಸಾಲು, {n} ಕಂಬಸಾಲುಗಳಿವೆ. ಅದರ ಕ್ರಮ ಏನು, ಎಷ್ಟು ಧಾತುಗಳು, ಯಾವ ಬಗೆ?",
  "a5":"ಕ್ರಮ {m} × {n}, {e} ಧಾತುಗಳು, {t}",
  "q6":"A = {A}, B = {B}. (AB)ᵀ ಮತ್ತು BᵀAᵀ ಕಂಡುಹಿಡಿದು ಹೋಲಿಸಿ.",
  "q7":"A = {A} ಅನ್ನು ಸಮಮಿತ ಮಾತೃಕೆ P ಮತ್ತು ವಕ್ರ ಸಮಮಿತ ಮಾತೃಕೆ Q ಗಳ ಮೊತ್ತವಾಗಿ ಬರೆಯಿರಿ.",
  "q1t":"ಫಲಕದಲ್ಲಿ: A = {A}. Aᵀ ಕಂಡುಹಿಡಿಯಿರಿ. A ಸಮಮಿತವೇ?",
  "s1t":"A ಯ ಸಾಲುಗಳು Aᵀ ಯ ಕಂಬಸಾಲುಗಳಾಗುತ್ತವೆ: (Aᵀ)ᵢⱼ = aⱼᵢ",
  "q1p":"ಫಲಕದಲ್ಲಿ: A = {A}. P ಸಮಮಿತ, Q ವಕ್ರ ಸಮಮಿತ ಆಗುವಂತೆ A = P + Q ಎಂದು ಬರೆಯಿರಿ.",
  "name":"ಮಾತೃಕೆಗಳು (ಸಂಕಲನ, ಗುಣಾಕಾರ)",
  "fsub":"ಗುಣಾಕಾರ: A ಯ ಸಾಲು i ಅನ್ನು B ಯ ಕಾಲಂ j ಇಂದ ಗುಣಿಸಿ ಕೂಡಿಸಿ. ಸಂಕಲನ: ಒಂದೇ ಸ್ಥಾನದ ಮನೆಗಳನ್ನು ಕೂಡಿಸಿ (cᵢⱼ = aᵢⱼ + bᵢⱼ).",
  "idea":"ಮಾತೃಕೆ ಎಂದರೆ ಸಂಖ್ಯೆಗಳ ಕೋಷ್ಟಕ. ಮಾತೃಕೆಗಳ ಗುಣಾಕಾರ ಎರಡು ಕೋಷ್ಟಕಗಳನ್ನು, ಉದಾಹರಣೆಗೆ ಪ್ರಮಾಣ × ಬೆಲೆ, ಒಂದೇ ಹಂತದಲ್ಲಿ ಸೇರಿಸುತ್ತದೆ.",
  "p.a11":"A: ಸಾಲು 1, ಕಾಲಂ 1","p.a12":"A: ಸಾಲು 1, ಕಾಲಂ 2","p.a21":"A: ಸಾಲು 2, ಕಾಲಂ 1","p.a22":"A: ಸಾಲು 2, ಕಾಲಂ 2",
  "p.b11":"B: ಸಾಲು 1, ಕಾಲಂ 1","p.b12":"B: ಸಾಲು 1, ಕಾಲಂ 2","p.b21":"B: ಸಾಲು 2, ಕಾಲಂ 1","p.b22":"B: ಸಾಲು 2, ಕಾಲಂ 2","p.op":"ಕ್ರಿಯೆ",
  "ex.shop":"🏪 ಅಂಗಡಿ ಮಾರಾಟ × ಬೆಲೆಗಳು","ex.league":"⚽ ಲೀಗ್ ಅಂಕ ಪಟ್ಟಿ","ex.image":"🖼️ ಚಿತ್ರದ ಹೊಳಪು","ex.routes":"🛣️ ಊರುಗಳ ನಡುವಿನ ದಾರಿಗಳು",
  "shop.rl":"ಅಂಗಡಿ #","shop.k1":"ಪೆನ್ನುಗಳು","shop.k2":"ನೋಟ್‌ಬುಕ್‌ಗಳು","shop.c1":"ಮಾರಾಟ ಮೌಲ್ಯ","shop.c2":"ಲಾಭ",
  "league.rl":"ತಂಡ #","league.k1":"ಗೆಲುವುಗಳು","league.k2":"ಡ್ರಾಗಳು","league.c1":"ಗೆಲುವಿಗೆ 3","league.c2":"ಗೆಲುವಿಗೆ 2",
  "image.rl":"ಸಾಲು #","image.k1":"ಎಡ","image.k2":"ಬಲ","image.c1":"ಎಡ","image.c2":"ಬಲ",
  "routes.rl":"ಹಳ್ಳಿ #","routes.k1":"ಜಂಕ್ಷನ್ 1","routes.k2":"ಜಂಕ್ಷನ್ 2","routes.c1":"ನಗರ 1","routes.c2":"ನಗರ 2",
  "v.c11":"ಮೊದಲ ಮನೆ",
  "t1.mul":"ಸಾಲು × ಕಾಲಂ: c₁₁ = {a11} × {b11} + {a12} × {b21} = {c11}.",
  "t1.add":"ಒಂದೇ ಸ್ಥಾನದ ಮನೆಗಳನ್ನು ಕೂಡಿಸಿ: c₁₁ = {a11} + {b11} = {c11}.",
  "t2.shop":"ಅಂಗಡಿ 1 {c11} ಮೌಲ್ಯದ ಮಾರಾಟ ಮಾಡಿ {c12} ಲಾಭ ಗಳಿಸುತ್ತದೆ; ಅಂಗಡಿ 2 {c21} ಮಾರಾಟ ಮಾಡಿ {c22} ಲಾಭ ಗಳಿಸುತ್ತದೆ.",
  "t2.league":"ಗೆಲುವಿಗೆ 3 ಅಂಕವಾದರೆ ತಂಡ 1 ಕ್ಕೆ {c11}, ತಂಡ 2 ಕ್ಕೆ {c21}; ಗೆಲುವಿಗೆ 2 ಆದರೆ {c12}, {c22}. ನಿಯಮ ಬದಲಾದರೆ ವಿಜೇತ ಬದಲಾಗಬಹುದು!",
  "t2.image":"ಪ್ರತಿ ಪಿಕ್ಸೆಲ್ ತನ್ನ B ಮೌಲ್ಯದಷ್ಟು ಹೊಳೆಯುತ್ತದೆ: ಮೇಲಿನ ಎಡ ಪಿಕ್ಸೆಲ್ {a11} ಇಂದ {c11} ಆಗುತ್ತದೆ. 255 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯಗಳನ್ನು ಪರದೆ ಪೂರ್ಣ ಬಿಳಿಯಾಗಿ ತೋರಿಸುತ್ತದೆ.",
  "t2.routes":"ಹಳ್ಳಿ 1 ಇಂದ ನಗರ 1 ಕ್ಕೆ {c11} ದಾರಿಗಳಿವೆ: ಪ್ರತಿ ಜಂಕ್ಷನ್‌ಗೆ ಇರುವ ದಾರಿಗಳು × ಮುಂದಿನ ದಾರಿಗಳು, ಎರಡೂ ಜಂಕ್ಷನ್‌ಗಳಿಗೆ ಕೂಡಿಸಿ.",
  "t2.add":"C ಯ ಪ್ರತಿ ಮನೆ ಒಂದೇ ಸ್ಥಾನದ ಎರಡು ಮನೆಗಳ ಮೊತ್ತ: {c11}, {c12}, {c21}, {c22}.",
  "t2.mul":"C ಯ ಪ್ರತಿ ಮನೆ A ಯ ಇಡೀ ಸಾಲನ್ನು B ಯ ಇಡೀ ಕಾಲಂ ಜೊತೆ ಸೇರಿಸುತ್ತದೆ: {c11}, {c12}, {c21}, {c22}.",
  "t3.mul":"ಕೇಳಿ: A × B ಮತ್ತು B × A ಒಂದೇ ಆಗಿವೆಯೇ? ಎರಡು ಕೋಷ್ಟಕಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿ ಹೋಲಿಸಿ.",
  "t3.add":"ಕೇಳಿ: A + B ಮತ್ತು B + A ಒಂದೇ ಆಗಿವೆಯೇ? ಕೂಡಿಸುವುದು ಗುಣಿಸುವುದಕ್ಕಿಂತ ಏಕೆ ಸುಲಭ?",
  "t4":"ಸ್ಪ್ರೆಡ್‌ಶೀಟ್‌ಗಳು, ಫೋನ್ ಕ್ಯಾಮೆರಾಗಳು ಮತ್ತು ವಿಡಿಯೋ ಗೇಮ್ ಚಿತ್ರಗಳು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಇಂತಹ ಲಕ್ಷಾಂತರ ಸಾಲು × ಕಾಲಂ ಮೊತ್ತಗಳನ್ನು ಮಾಡುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: A = {A}, B = {B}. C = A {op} B ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"A = {A} ಮತ್ತು B = {B} ಮಾತೃಕೆಗಳನ್ನು ಕೂಡಿಸಿ.",
  "q3":"ಸೋಮವಾರ ಒಂದು ಅಂಗಡಿ {p1} ಪೆನ್ನುಗಳು ಮತ್ತು {n1} ನೋಟ್‌ಬುಕ್‌ಗಳನ್ನು ಮಾರುತ್ತದೆ; ಮಂಗಳವಾರ {p2} ಪೆನ್ನುಗಳು ಮತ್ತು {n2} ನೋಟ್‌ಬುಕ್‌ಗಳು. ಪೆನ್ನಿನ ಬೆಲೆ {cp}, ನೋಟ್‌ಬುಕ್ ಬೆಲೆ {cn}. ಮಾತೃಕೆ ಗುಣಾಕಾರದಿಂದ ಪ್ರತಿ ದಿನದ ಮಾರಾಟ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a3":"ಸೋಮವಾರ {m}, ಮಂಗಳವಾರ {t}",
  "q4":"ಲೀನಾಳ ತಂಡ {w} ಪಂದ್ಯ ಗೆದ್ದಿತು, {d} ಡ್ರಾ, {l} ಸೋಲು. ಗೆಲುವಿಗೆ 3, ಡ್ರಾಗೆ 1, ಸೋಲಿಗೆ 0 ಅಂಕ. ಸಾಲು × ಕಾಲಂ ಗುಣಲಬ್ಧವಾಗಿ ಅಂಕಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a4":"{n} ಅಂಕಗಳು",
  "und.k":"ಹೊಳಪು +{v}"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{mkw:["markov", "transition matrix", "steady state", "state vector"],trw:["transpose"],pqw:["skew-symmetric","skew symmetric","symmetric and","symmetric part"],law:["transpose","symmetric matrix","skew-symmetric","skew symmetric","order of a matrix","identity matrix","diagonal matrix","matrix","matrices","matrix multiplication","row by column","row × column"],
    ex:{shop:["stall","shop sales","sales","prices"],league:["league","wins and draws","points table"],image:["image","pixel","brighten","brightness"],routes:["routes","roads","villages","junction"]},
    mb:["matrix","matrices","row by column","row × column"],
    mul:["times","multipl","product"," x ","*"],add:["plus","add ","adding","sum of","brighten"]},
  es:{mkw:["markov", "matriz de transición", "estado estacionario", "vector de estado"],trw:["traspuesta","transpuesta"],pqw:["antisimétrica"],law:["traspuesta","transpuesta","matriz simétrica","antisimétrica","matriz identidad","matriz","matrices","fila por columna"],
    ex:{shop:["puesto","ventas","precios"],league:["liga","victorias","tabla de puntos"],image:["imagen","píxel","pixel","brillo"],routes:["rutas","caminos","aldeas","cruce"]},
    mb:["matriz","matrices","fila por columna"],
    mul:["por ","multiplica","producto"],add:["más ","suma","aclara"]},
  hi:{mkw:["मार्कोव", "संक्रमण आव्यूह", "स्थायी अवस्था"],trw:["परिवर्त"],pqw:["विषम सममित"],law:["परिवर्त","सममित आव्यूह","विषम सममित","तत्समक आव्यूह","विकर्ण आव्यूह","आव्यूह","मैट्रिक्स","पंक्ति × स्तंभ"],
    ex:{shop:["दुकान","बिक्री","कीमत"],league:["लीग","जीत","अंक तालिका"],image:["चित्र","पिक्सेल","चमक"],routes:["रास्त","सड़क","गाँव","चौराह"]},
    mb:["आव्यूह","मैट्रिक्स"],
    mul:["गुणा","गुणन"],add:["जोड़","योग","चमक"]},
  te:{mkw:["మార్కోవ్", "పరివర్తన మాత్రిక", "స్థిర స్థితి"],trw:["పరివర్తు"],pqw:["వక్ర సౌష్ఠవ"],law:["పరివర్తు","సౌష్ఠవ మాత్రిక","వక్ర సౌష్ఠవ","తత్సమ మాత్రిక","వికర్ణ మాత్రిక","మాత్రిక","మ్యాట్రిక్స్"],
    ex:{shop:["దుకాణ","అమ్మకా","ధరలు"],league:["లీగ్","గెలుపులు","పాయింట్ల పట్టిక"],image:["చిత్రం","పిక్సెల్","ప్రకాశ"],routes:["దారులు","రోడ్లు","గ్రామా","కూడలి"]},
    mb:["మాత్రిక","మ్యాట్రిక్స్"],
    mul:["గుణకార","గుణించ"],add:["కూడిక","కలుప","ప్రకాశ"]},
  ta:{mkw:["மார்கோவ்", "மாற்ற அணி", "நிலைத்த நிலை"],trw:["நிரை நிரல் மாற்று"],pqw:["எதிர் சமச்சீர்"],law:["நிரை நிரல் மாற்று அணி","சமச்சீர் அணி","எதிர் சமச்சீர்","அலகு அணி","மூலைவிட்ட அணி","அணிகள்","அணிப் பெருக்க","அணிக் கூட்ட","மேட்ரிக்ஸ்"],
    ex:{shop:["கடை","விற்பனை","விலைகள்"],league:["லீக்","வெற்றிகள்","புள்ளிப் பட்டியல்"],image:["படத்தின்","பிக்சல்","ஒளிர்வ"],routes:["வழிகள்","சாலைகள்","கிராம","சந்திப்பு"]},
    mb:["அணிகள்","அணிப் பெருக்க","அணிக் கூட்ட","மேட்ரிக்ஸ்"],
    mul:["பெருக்க"],add:["கூட்டு","கூட்டல்","ஒளிர்வ"]},
  kn:{mkw:["ಮಾರ್ಕೋವ್", "ಸಂಕ್ರಮಣ ಮಾತೃಕೆ", "ಸ್ಥಿರ ಸ್ಥಿತಿ"],trw:["ಪರಿವರ್ತ"],pqw:["ವಕ್ರ ಸಮಮಿತ"],law:["ಪರಿವರ್ತ","ಸಮಮಿತ ಮಾತೃಕೆ","ವಕ್ರ ಸಮಮಿತ","ಏಕಮಾನ ಮಾತೃಕೆ","ಕರ್ಣೀಯ ಮಾತೃಕೆ","ಮಾತೃಕೆ","ಮ್ಯಾಟ್ರಿಕ್ಸ್"],
    ex:{shop:["ಅಂಗಡಿ","ಮಾರಾಟ","ಬೆಲೆಗಳು"],league:["ಲೀಗ್","ಗೆಲುವು","ಅಂಕ ಪಟ್ಟಿ"],image:["ಚಿತ್ರದ","ಪಿಕ್ಸೆಲ್","ಹೊಳಪು"],routes:["ದಾರಿಗಳು","ರಸ್ತೆಗಳು","ಹಳ್ಳಿ","ಜಂಕ್ಷನ್"]},
    mb:["ಮಾತೃಕೆ","ಮ್ಯಾಟ್ರಿಕ್ಸ್"],
    mul:["ಗುಣಾಕಾರ","ಗುಣಿಸ"],add:["ಸಂಕಲನ","ಕೂಡಿಸ","ಹೊಳಪು"]}
}
});
})(window.TB);
