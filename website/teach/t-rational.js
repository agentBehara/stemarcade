// Rational Functions: Asymptotes, Holes & End Behaviour — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint,exT}=TB;
const ID='rational', tx=TB.tr(ID);
// three shapes (choice): same degree top and bottom, bottom one higher (squared pole), top one higher (double zero, slant asymptote)
const M=['a(x − z)(x − h) ÷ ((x − p)(x − h))','a(x − z)(x − h) ÷ ((x − p)²(x − h))','a(x − z)²(x − h) ÷ ((x − p)(x − h))','f + g','f − g','f × g','f ÷ g'], md=v=>Math.max(0,M.indexOf(v));
// G4: closure. f = a ÷ (x − p), g = (x − z) ÷ (x − h); f + g, f − g, f × g, f ÷ g is again (polynomial) ÷ (polynomial)
const OPS=['+','−','×','÷'], OPK=['add','sub','mul','div'];
const pmul=(A,B)=>{ const o=new Array(A.length+B.length-1).fill(0); A.forEach((u,i)=>B.forEach((v,j)=>{ o[i+j]+=u*v; })); return o; };
const padd=(A,B,k=1)=>{ const n=Math.max(A.length,B.length), o=new Array(n).fill(0); A.forEach((u,i)=>{ o[n-A.length+i]+=u; }); B.forEach((v,j)=>{ o[n-B.length+j]+=k*v; }); while(o.length>1&&Math.abs(o[0])<1e-12) o.shift(); return o; };
const pval=(A,x)=>A.reduce((s0,c0)=>s0*x+c0,0);
const pdivr=(A,r)=>{ const o=[]; let c0=0; for(let i=0;i<A.length-1;i++){ c0=c0*r+A[i]; o.push(c0); } return o.length?o:[0]; };   // A ÷ (x − r) when A(r) = 0
const pstr=A=>{ const n=A.length-1; let o=''; A.forEach((c0,i)=>{ const pw=n-i; if(Math.abs(c0)<1e-12) return; const m=Math.abs(c0), num=(Math.abs(m-1)<1e-12&&pw)?'':fmt(m,4), v=pw===0?'':pw===1?'x':'x'+(pw===2?'²':pw===3?'³':'^'+pw);
  o+=o?(c0<0?' − ':' + ')+num+v:(c0<0?'−':'')+num+v; }); return o||'0'; };
const opCalc=(mode,a,z,pp,h)=>{ const op=mode-3, L=x=>[1,-x];
  let N, D=[pp,h], ex=[pp,h];
  if(op===0) N=padd(pmul([a],L(h)),pmul(L(z),L(pp)));
  else if(op===1) N=padd(pmul([a],L(h)),pmul(L(z),L(pp)),-1);
  else if(op===2) N=pmul([a],L(z));
  else { N=pmul([a],L(h)); D=[pp,z]; ex=[pp,h,z]; }
  const holes=[]; D=D.slice();
  for(let i=0;i<D.length;i++){ if(N.length>1&&Math.abs(pval(N,D[i]))<1e-9){ holes.push(D[i]); N=pdivr(N,D[i]); D.splice(i,1); i--; } else if(N.length===1&&Math.abs(N[0])<1e-12) break; }
  const V=[...new Set(D.map(v=>+v.toFixed(9)))], excl=[...new Set(ex.map(v=>+v.toFixed(9)))].sort((u,v)=>u-v), H=excl.filter(x=>!V.some(v=>Math.abs(v-x)<1e-9));
  const R=x=>{ let v=pval(N,x); D.forEach(d=>v/=x-d); return v; }, fF=x=>a/(x-pp), gF=x=>(x-z)/(x-h);
  const Dp=D.reduce((P,d)=>pmul(P,L(d)),[1]);
  const den=D.length?D.map(d=>fac(d)).join(''):'1', num=pstr(N), res=(den==='1'?num:(N.length>1&&N.filter(c0=>Math.abs(c0)>1e-12).length>1?'('+num+')':num)+' ÷ '+(D.length>1?'('+den+')':den));
  return {mode,op,a,z,pp,h,N,D,Dp,V,H,excl,R,fF,gF,res,resE:(N.length>1?'('+num+')':num)+' ÷ ('+pstr(Dp)+')',
    fs:fmt(a)+' ÷ '+fac(pp),gs:fac(z)+' ÷ '+fac(h)}; };
const sg=v=>v<0?'− '+fmt(-v):'+ '+fmt(v);                 // "x − 3" / "x + 3"
const fac=r=>Math.abs(r)<1e-9?'x':'(x '+sg(-r)+')';
const expand=R=>{ let c=[1]; R.forEach(r=>{ const n=new Array(c.length+1).fill(0); c.forEach((v,i)=>{ n[i]+=v; n[i+1]-=v*r; }); c=n; }); return c; }; // highest power first
const ivs=(cut,sgn)=>{ // where f(x) ≥ 0: + intervals and the zeros, never an asymptote or a hole. cut = sorted [{x,k:'z'|'v'|'h'}]
  const el=[]; for(let i=0;i<=cut.length;i++){ el.push({iv:i,on:sgn[i]>0}); if(i<cut.length) el.push({pt:i,on:cut[i].k==='z'}); }
  const out=[]; let run=null; const flush=()=>{ if(!run) return; const a=run[0], b=run[run.length-1];
    if(run.length===1&&a.pt!=null){ out.push('x = '+fmt(cut[a.pt].x)); run=null; return; }
    const L=a.pt!=null?'['+fmt(cut[a.pt].x):a.iv===0?'(−∞':'('+fmt(cut[a.iv-1].x), R=b.pt!=null?fmt(cut[b.pt].x)+']':b.iv===cut.length?'∞)':fmt(cut[b.iv].x)+')';
    out.push(L+', '+R); run=null; };
  el.forEach(e=>{ if(e.on){ (run=run||[]).push(e); } else flush(); }); flush();
  return out.length?out.join(' ∪ '):'∅'; };
const lineStr=(m,c)=>'y = '+(Math.abs(m-1)<1e-9?'':Math.abs(m+1)<1e-9?'−':fmt(m))+'x '+sg(c);
TB.topic({
id:ID, subj:'math', ord:140, short:"f = P(x) ÷ Q(x)",
hint:[],
route:[{kw:'opw',s:50},{re:'asymptot|as[ií]ntota|end behaviou?r|comportamiento (final|en los extremos)|limits? at infinity|l[ií]mite al infinito|hole in the graph|sign chart|\\(x\\s*[-−+]\\s*\\d+(\\.\\d+)?\\)\\s*²?\\s*/\\s*\\(x\\s*[-−+]\\s*\\d',kw:'raw',s:40},{kw:'rfw',s:44}],
formula:'f(x) = P(x) ÷ Q(x)',
params:{ a:{l:'p.a',u:'',min:0.5,max:8,step:0.5}, z:{l:'p.z',u:'',min:-10,max:10,step:0.5}, p:{l:'p.p',u:'',min:-10,max:10,step:0.5}, h:{l:'p.h',u:'',min:-10,max:10,step:0.5}, m:{l:'p.m',choice:M} },
examples:[
  {id:'cost',set:{a:2,z:-3,p:0,h:7,m:M[0]}},
  {id:'lens',set:{a:3,z:0,p:3,h:-6,m:M[0]}},
  {id:'mix',set:{a:1,z:-2,p:-8,h:5,m:M[0]}},
  {id:'taps',set:{a:4,z:0,p:-4,h:6,m:M[0]}},
  {id:'ramp',set:{a:1,z:1,p:3,h:-4,m:M[2]}}
],
calc(p){ const mode=md(p.m), a=p.a, z=p.z, pp=p.p, h=p.h; if(mode>=3) return opCalc(mode,a,z,pp,h);
  let N=mode===2?[z,z,h]:[z,h], D=mode===1?[pp,pp,h]:[pp,h]; const holes=[];
  // cancel common factors; a cancelled x that is still a root of the bottom is an asymptote, not a hole
  for(let i=0;i<N.length;i++){ const j=D.findIndex(d=>Math.abs(d-N[i])<1e-9); if(j>=0){ holes.push(N[i]); N.splice(i,1); D.splice(j,1); i--; } }
  const f=x=>{ let v=a; N.forEach(r=>v*=x-r); D.forEach(r=>v/=x-r); return v; };
  const H=[...new Set(holes)].filter(x=>!D.some(d=>Math.abs(d-x)<1e-9)).map(x=>({x,y:f(x)}));
  const Z=[...new Set(N)].filter(x=>!D.some(d=>Math.abs(d-x)<1e-9)&&!H.some(q=>Math.abs(q.x-x)<1e-9)), V=[...new Set(D)];
  const n=N.length, m=D.length; let end, s1=0, s0=0;
  if(n<m) end=0; else if(n===m) end=1; else { const P=expand(N).map(v=>v*a), Q=expand(D); s1=P[0]/Q[0]; s0=(P[1]-s1*Q[1])/Q[0]; end=2; }
  const cut=[...Z.map(x=>({x,k:'z'})),...V.map(x=>({x,k:'v'})),...H.map(q=>({x:q.x,k:'h'}))].sort((u,v)=>u.x-v.x), sgn=[];
  for(let i=0;i<=cut.length;i++){ const lo=i?cut[i-1].x:cut.length?cut[0].x-2:-1, hi=i<cut.length?cut[i].x:lo+4; const xm=(lo+hi)/2; sgn.push(Math.sign(f(xm))); }
  const X=100, F=f(X); return {mode,a,N,D,f,H,Z,V,n,m,end,s1,s0,cut,sgn,sol:ivs(cut,sgn),X,F}; },
fstr(p,r){ const z=p.z, pp=p.p, h=p.h, A=fmt(p.a)==='1'?'':fmt(p.a); const top=r.mode===2?fac(z)+'²'+fac(h):fac(z)+fac(h), bot=r.mode===1?fac(pp)+'²'+fac(h):fac(pp)+fac(h); return A+top+' ÷ ('+bot+')'; },
endStr(r){ return r.end===0?'y = 0':r.end===1?'y = '+fmt(r.a):lineStr(r.s1,r.s0); },
lists(r){ const L=a=>a.length?a.map(v=>fmt(v)).join(', '):'—'; return {Z:L(r.Z),V:L(r.V),O:r.H.length?r.H.map(q=>'('+fmt(q.x)+', '+fmt(q.y,3)+')').join(', '):'—'}; },
ovals(r){ const L=a0=>a0.length?a0.map(v=>fmt(v)).join(', '):'—';
  return [['f(x)',r.fs],['g(x)',r.gs],['f '+OPS[r.op]+' g',r.res],[tx('v.excl'),r.excl.length?'x ≠ '+L(r.excl):'—'],[tx('v.va'),L(r.V)],[tx('v.hole'),L(r.H)]]; },
vals(p,r,ex){ if(r.mode>=3) return this.ovals(r); const l=this.lists(r); return [['f(x)',this.fstr(p,r)],[tx('v.zero'),l.Z],[tx('v.va'),l.V],[tx('v.hole'),l.O],[tx('v.end'),this.endStr(r)],['f('+r.X+')',fmt(r.F,4)],['f(x) ≥ 0',r.sol]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), L=a=>a.length?a.map(v=>fmt(v)).join(', '):S('none');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); formulas and numbers are filled in with {placeholders}.
  out.push(['cost','lens','mix','taps','ramp'].includes(ex.id)?S('ex_'+ex.id):'');
  out.push(S('idea'));
  if(r.mode>=3){
    out.push(S('op'+r.op,{fs:r.fs,gs:r.gs,o:OPS[r.op],res:r.res}));
    out.push(S('never',{x:r.excl.length>1?S('or',{a:r.excl.slice(0,-1).map(v=>fmt(v)).join(', '),b:fmt(r.excl[r.excl.length-1])}):fmt(r.excl[0])})+(r.H.length?' '+S('holeOp',{h:L(r.H)}):'')+' '+S('asy',{v:L(r.V)}));
    out.push(S('tryOp')); return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); }
  const l=this.lists(r);
  out.push(S('f1',{f:this.fstr(p,r),z:l.Z,v:l.V})+(r.H.length?' '+S('hole1',{fac:fac(p.h),o:l.O}):''));
  out.push((r.end===0?S('end0'):r.end===1?S('end1',{a:fmt(r.a)}):S('end2',{e:this.endStr(r)}))+' '+S('check',{x:r.X,F:fmt(r.F,3)}));
  out.push(S('tryP'));
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ if(r.mode>=3){ const L=a0=>a0.length?a0.map(v=>fmt(v)).join(', '):'—', o={f:r.fs,g:r.gs,op:OPS[r.op],R:r.res,E:r.resE,X:L(r.excl),H:L(r.H),V:L(r.V),dp:fac(r.pp),dh:fac(r.h),nz:fac(r.z)};
    return [tx('o.t1',o),tx('o.t2.'+OPK[r.op],o),tx(r.H.length?'o.t3h':'o.t3',o),tx('o.t4'),tx('t6')]; }
  const l=this.lists(r), o={Z:l.Z,V:l.V,O:l.O,a:fmt(p.a),F:fmt(r.F,4),X:r.X,E:this.endStr(r),p:fmt(p.p),z:fmt(p.z),S:r.sol};
  const t2=r.V.length===0?tx('t2.none',o):tx('t2.'+r.mode,o);
  return [tx('t1',o),t2,tx('t3',o),tx('t4.'+ex.id,o),tx('t5'),tx('t6')]; },
drawOp(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, ph=fin?1:(t%7)/7;
  const crit=[r.pp,r.h,r.z,...r.V], lo=Math.min(...crit), hi=Math.max(...crit), mid=(lo+hi)/2, half=clamp((hi-lo)/2+5,6,20), XL=mid-half, XR=mid+half;
  const x0=50, x1=600, y0=30, y1=380, Yc=clamp(Math.abs(r.a)+3,4,12), PX=x=>x0+(x-XL)/(XR-XL)*(x1-x0), PY=y=>(y0+y1)/2-y/Yc*(y1-y0)/2;
  c.strokeStyle=THEME.grid.replace('0.06','0.18'); c.lineWidth=1; c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,PY(0)); c.lineTo(x1,PY(0)); if(XL<0&&XR>0){ c.moveTo(PX(0),y0); c.lineTo(PX(0),y1); } c.stroke();
  c.setLineDash([9,7]); c.lineWidth=2.5; c.strokeStyle=THEME.force; r.V.forEach(v=>{ c.beginPath(); c.moveTo(PX(v),y0); c.lineTo(PX(v),y1); c.stroke(); }); c.setLineDash([]);
  const plot=(F,col,lw,dash,poles,upto)=>{ c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip(); c.strokeStyle=col; c.lineWidth=lw; c.setLineDash(dash); c.beginPath(); let pen=false, prev=null;
    for(let i=0;i<=600;i++){ const x=XL+(XR-XL)*i/600; if(x>upto) break; const y=F(x), bad=!isFinite(y)||poles.some(v=>prev!=null&&(prev-v)*(x-v)<=0);
      if(bad||Math.abs(y)>Yc*4){ pen=false; prev=x; continue; } pen?c.lineTo(PX(x),PY(y)):c.moveTo(PX(x),PY(y)); pen=true; prev=x; } c.stroke(); c.restore(); };
  plot(r.fF,THEME.gold,2,[6,5],[r.pp],XR); plot(r.gF,THEME.good,2,[2,5],[r.h],XR);
  const up=fin?XR:XL+(XR-XL)*clamp(ph/0.6,0,1); plot(r.R,THEME.vel,4,[],r.V,up);
  r.H.forEach(x=>{ const y=r.R(x); if(!isFinite(y)) return; const Y=clamp(PY(y),y0+6,y1-6); c.fillStyle=THEME.sky; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(PX(x),Y,7,0,7); c.fill(); c.stroke(); label(c,'○ x = '+fmt(x),PX(x),Y>y0+40?Y-22:Y+22,THEME.ink,12); });
  r.V.forEach(v=>label(c,'x = '+fmt(v),PX(v),y0+14,THEME.force,13));
  label(c,'f',x0+20,y0+14,THEME.gold,15); label(c,'g',x0+44,y0+14,THEME.good,15); label(c,'f '+OPS[r.op]+' g',x0+90,y0+14,THEME.vel,15);
  // a tracer checks the closure numerically: f(x) op g(x) equals the simplified fraction
  const xt=XL+(XR-XL)*(fin?0.83:clamp(0.05+ph,0,0.98)), fv=r.fF(xt), gv=r.gF(xt), ov=[fv+gv,fv-gv,fv*gv,fv/gv][r.op], yt=r.R(xt);
  if(isFinite(yt)&&Math.abs(yt)<Yc*1.05){ c.fillStyle=THEME.force; c.beginPath(); c.arc(PX(xt),PY(yt),7,0,7); c.fill(); }
  readout(c,['x = '+fmt(xt,3),'f = '+fmt(fv,4)+',  g = '+fmt(gv,4),'f '+OPS[r.op]+' g = '+fmt(ov,4),tx('c.simp')+' = '+fmt(yt,4)],W-330,20);
  // the algebra, written out (bottom)
  c.fillStyle=THEME.panel; rr(c,40,410,880,118,12); c.fill();
  c.font='800 20px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText('('+r.fs+') '+OPS[r.op]+' ('+r.gs+')',60,440,840);
  c.fillStyle=THEME.vel; c.fillText('= '+r.res,60,474,840); c.font='700 15px '+CF; c.fillStyle=THEME.force; c.fillText((r.excl.length?'x ≠ '+r.excl.map(v=>fmt(v)).join(', ')+'  ·  ':'')+tx('c.closed'),60,507,840);
  c.restore(); },
draw(c,W,H,p,r,t,ex){ if(r.mode>=3) return this.drawOp(c,W,H,p,r,t,ex);
  sky(c,W,H); c.save();
  const crit=[...r.Z,...r.V,...r.H.map(q=>q.x)], lo=Math.min(...crit), hi=Math.max(...crit), mid=(lo+hi)/2, half=clamp((hi-lo)/2+6,8,20);
  const x0=50, x1=600, y0=30, y1=380, XL=mid-half, XR=mid+half;
  const lineY=x=>r.end===0?0:r.end===1?r.a:r.s1*x+r.s0;
  const Yc=clamp(Math.max(Math.abs(lineY(XL)),Math.abs(lineY(XR)),Math.abs(r.a))*1.6+3,6,60);
  const PX=x=>x0+(x-XL)/(XR-XL)*(x1-x0), PY=y=>(y0+y1)/2-y/Yc*(y1-y0)/2;
  // grid + axes
  c.strokeStyle=THEME.grid.replace('0.06','0.18'); c.lineWidth=1; c.strokeRect(x0,y0,x1-x0,y1-y0);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,PY(0)); c.lineTo(x1,PY(0)); if(XL<0&&XR>0){ c.moveTo(PX(0),y0); c.lineTo(PX(0),y1); } c.stroke();
  // asymptotes
  c.setLineDash([9,7]); c.lineWidth=2.5; c.strokeStyle=THEME.force; r.V.forEach(v=>{ c.beginPath(); c.moveTo(PX(v),y0); c.lineTo(PX(v),y1); c.stroke(); });
  c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(x0,clamp(PY(lineY(XL)),y0-200,y1+200)); c.lineTo(x1,clamp(PY(lineY(XR)),y0-200,y1+200)); c.stroke(); c.setLineDash([]);
  // the curve, broken at every asymptote
  c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip();
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); let pen=false, prev=null;
  for(let i=0;i<=600;i++){ const x=XL+(XR-XL)*i/600, y=r.f(x), bad=!isFinite(y)||r.V.some(v=>prev!=null&&(prev-v)*(x-v)<=0);
    if(bad||Math.abs(y)>Yc*4){ pen=false; prev=x; continue; } const X=PX(x), Y=PY(y); pen?c.lineTo(X,Y):c.moveTo(X,Y); pen=true; prev=x; }
  c.stroke(); c.restore();
  r.Z.forEach(z=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(PX(z),PY(0),7,0,7); c.fill(); });
  r.H.forEach(q=>{ const Y=clamp(PY(q.y),y0+6,y1-6); c.fillStyle=THEME.sky; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(PX(q.x),Y,8,0,7); c.fill(); c.stroke(); label(c,'○ x = '+fmt(q.x),PX(q.x),Y>y0+40?Y-24:Y+24,THEME.ink,13); });
  // a tracer running to the right edge (x → ∞): the readout shows f(x) settling on the end-behaviour line
  const fin=t>=999, ph=fin?1:(t%7)/7, xt=XL+(XR-XL)*clamp(0.05+ph,0,1)*0.98; const yt=r.f(xt);
  if(isFinite(yt)&&Math.abs(yt)<Yc*1.05){ c.fillStyle=THEME.force; c.beginPath(); c.arc(PX(xt),PY(yt),8,0,7); c.fill(); }
  r.V.forEach(v=>label(c,'x = '+fmt(v),PX(v),y0+14,THEME.force,14));
  label(c,this.endStr(r),x1-70,clamp(PY(lineY(XR-2))+(lineY(XR-2)>0?-20:20),y0+14,y1-14),THEME.good,14);
  label(c,'x',x1-8,PY(0)+16,THEME.muted,13);
  // sign chart
  const sy=470, sx0=60, sx1=900; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(sx0,sy); c.lineTo(sx1,sy); c.stroke();
  label(c,tx('c.sign'),sx0+70,sy-42,THEME.muted,13);
  const n=r.cut.length, SX=i=>sx0+(sx1-sx0)*(i+1)/(n+1);
  for(let i=0;i<=n;i++){ const xa=i?SX(i-1):sx0, xb=i<n?SX(i):sx1, s=r.sgn[i]; c.fillStyle=s>0?THEME.good:THEME.force; c.globalAlpha=0.25; c.fillRect(xa,sy-14,xb-xa,28); c.globalAlpha=1; label(c,s>0?'+':'−',(xa+xb)/2,sy,s>0?THEME.good:THEME.force,18); }
  r.cut.forEach((q,i)=>{ c.strokeStyle=q.k==='v'?THEME.force:q.k==='h'?THEME.muted:THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(SX(i),sy-18); c.lineTo(SX(i),sy+18); c.stroke(); label(c,(q.k==='v'?'∞ ':q.k==='h'?'○ ':'0 ')+fmt(q.x),SX(i),sy+30,q.k==='v'?THEME.force:THEME.gold,13); });
  // context picture (bottom right)
  const bx=640, by=250; c.fillStyle=THEME.panel; rr(c,bx,by,300,150,12); c.fill();
  if(ex.id==='cost'){ for(let i=0;i<4;i++){ c.fillStyle=['#ef5350','#42a5f5','#66bb6a','#ffca28'][i]; c.fillRect(bx+30+i*60,by+60,46,52); c.fillRect(bx+22+i*60,by+60,62,14); } label(c,'÷ x',bx+150,by+30,THEME.gold,16); }
  else if(ex.id==='lens'){ c.fillStyle='#ffca28'; c.fillRect(bx+30,by+70,10,50); c.fillStyle='#ff7043'; c.beginPath(); c.arc(bx+35,by+64,6+2*Math.sin(t*6),0,7); c.fill(); c.strokeStyle='#4fc3f7'; c.lineWidth=4; c.beginPath(); c.ellipse(bx+150,by+90,10,50,0,0,7); c.stroke(); c.fillStyle='#b0bec5'; c.fillRect(bx+255,by+40,12,95); label(c,'u, v',bx+150,by+22,THEME.gold,15); }
  else if(ex.id==='mix'){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx+110,by+30); c.lineTo(bx+120,by+135); c.lineTo(bx+180,by+135); c.lineTo(bx+190,by+30); c.stroke(); const lv=clamp(0.3+0.5*(fin?1:(t%5)/5),0,1); c.fillStyle='rgba(255,152,0,'+(0.35+0.4*lv)+')'; c.fillRect(bx+117,by+135-95*lv,66,95*lv); }
  else if(ex.id==='taps'){ c.fillStyle='rgba(79,195,247,0.25)'; c.fillRect(bx+90,by+50,120,85); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(bx+90,by+50,120,85); const lv=fin?0.8:((t%6)/6)*0.8; c.fillStyle='#29b6f6'; c.fillRect(bx+92,by+133-81*lv,116,81*lv); c.fillStyle='#90a4ae'; c.fillRect(bx+60,by+25,45,10); c.fillRect(bx+195,by+25,45,10); c.fillStyle='#4fc3f7'; c.fillRect(bx+100,by+35,4,96-81*lv); c.fillRect(bx+196,by+35,4,96-81*lv); }
  else { c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(bx+30,by+130); c.lineTo(bx+270,by+130); c.lineTo(bx+270,by+50); c.closePath(); c.fill(); const k=fin?0.6:(t%4)/4; c.fillStyle='#ffca28'; c.beginPath(); c.arc(bx+30+240*k,by+122-80*k,9,0,7); c.fill(); label(c,'y = mx + c',bx+110,by+30,THEME.good,15); }
  const l=this.lists(r); readout(c,['f(x) = '+this.fstr(p,r),'x = '+fmt(xt,3)+':  f = '+fmt(yt,3),'x → ±∞:  '+this.endStr(r),'f('+r.X+') = '+fmt(r.F,4)],W-330,20);
  c.restore(); },
problems(p,r,ex){ if(r.mode>=3){ const P=this.problems({a:2,z:-3,p:0,h:7,m:M[0]},this.calc({a:2,z:-3,p:0,h:7,m:M[0]}),ex), st=[
      [tx('o.s.add',{d:'('+fac(r.pp)+fac(r.h)+')'}),`${fmt(r.a)}${fac(r.h)} + ${fac(r.z)}${fac(r.pp)} = ${pstr(padd(pmul([r.a],[1,-r.h]),pmul([1,-r.z],[1,-r.pp])))}`],
      [tx('o.s.add',{d:'('+fac(r.pp)+fac(r.h)+')'}),`${fmt(r.a)}${fac(r.h)} − ${fac(r.z)}${fac(r.pp)} = ${pstr(padd(pmul([r.a],[1,-r.h]),pmul([1,-r.z],[1,-r.pp]),-1))}`],
      [tx('o.s.mul'),`${fmt(r.a)}${fac(r.z)} ÷ (${fac(r.pp)}${fac(r.h)})`],
      [tx('o.s.div',{g:fac(r.h)+' ÷ '+fac(r.z)}),`${fmt(r.a)}${fac(r.h)} ÷ (${fac(r.pp)}${fac(r.z)})`]][r.op];
    P[0]={from:true,q:tx('o.q1',{f:r.fs,g:r.gs,op:OPS[r.op]}),steps:st.concat([tx(r.H.length?'o.s.h':'o.s.x',{X:r.excl.map(v=>fmt(v)).join(', '),H:r.H.map(v=>fmt(v)).join(', ')})]),ans:r.res+(r.excl.length?',  x ≠ '+r.excl.map(v=>fmt(v)).join(', '):'')};
    return P; }
  const l=this.lists(r), E=this.endStr(r);
  const cur={from:true,q:tx('q1',{f:this.fstr(p,r)}),steps:[tx('s1a',{O:l.O}),tx('s1b',{V:l.V,Z:l.Z}),tx('s1c.'+r.end,{E})],ans:'○ '+l.O+';  x = '+l.V+';  0 → '+l.Z+';  '+E};
  const a2=pick([2,3,4,5,6]), c2=pick([1,2,4,5]), b2=rint(1,9), d2=rint(1,9);
  const q2={q:tx('q2',{a:a2,b:b2,c:c2,d:d2}),steps:[`(${a2}x² + ${b2}x) ÷ (${c2}x² + ${d2}) = (${a2} + ${b2}/x) ÷ (${c2} + ${d2}/x²)`,`x → ∞: ${b2}/x → 0, ${d2}/x² → 0`,`→ ${a2}/${c2} = ${fmt(a2/c2,3)}`],ans:'y = '+fmt(a2/c2,3)};
  const k3=pick([1,2,3,4,5]), m3=pick([-4,-3,-2,-1,6,7].filter(v=>v!==-k3)), hy=2*k3/(k3-m3);
  const q3={q:tx('q3',{kk:k3*k3,s:sg(-(k3+m3)),km:sg(k3*m3)}),steps:[`(x − ${k3})(x + ${k3}) ÷ ((x − ${k3})(x ${sg(-m3)}))`,tx('s3b',{k:k3,y:fmt(hy,3)}),tx('s3c',{m:m3})],ans:'○ ('+k3+', '+fmt(hy,3)+');  x = '+m3+';  y = 1'};
  const z4=rint(-5,5), p4=pick([-6,-4,-2,1,3,6].filter(v=>v!==z4)), lo4=Math.min(z4,p4), hi4=Math.max(z4,p4);
  const s4=z4<p4?`(−∞, ${z4}] ∪ (${p4}, ∞)`:`(−∞, ${p4}) ∪ [${z4}, ∞)`;
  const q4={q:tx('q4',{z:sg(-z4),p:sg(-p4)}),steps:[tx('s4a',{z:z4,p:p4}),`x < ${lo4}: + ;  ${lo4} < x < ${hi4}: − ;  x > ${hi4}: +`,tx('s4c',{p:p4})],ans:s4};
  const k5=pick([2,3,4,5,6,7]);
  const q5={q:tx('q5',{k:k5}),steps:[`1/(x − ${k5}) + 1/(x + ${k5}) = ((x + ${k5}) + (x − ${k5})) ÷ ((x − ${k5})(x + ${k5}))`,`= 2x ÷ (x² − ${k5*k5}),  x ≠ ±${k5}`],ans:`2x ÷ (x² − ${k5*k5})`};
  const b6=pick([1,2,3,-1,-2]), c6=pick([1,2,3,5,-3]), d6=pick([1,2,3,4]), q6c=b6+d6, rem=c6+d6*q6c;
  const q6={q:tx('q6',{b:sg(b6),c:sg(c6),d:d6}),steps:[`x² ${sg(b6)}x ${sg(c6)} = (x − ${d6})(x ${sg(q6c)}) ${sg(rem)}`,`f(x) = x ${sg(q6c)} + ${fmt(rem)} ÷ (x − ${d6})`,tx('s6c')],ans:`y = x ${sg(q6c)}`};
  return [cur,q2,q3,q4,q5,q6]; },
pickEx(x){ return Object.values(this.kw).some(o=>(o.opw||[]).some(w=>x.q.includes(w)))?this.examples[0]:null; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase().replace(/−/g,'-');
  const om=low.replace(/[−–]/g,'-').match(/(\d+(?:\.\d+)?)\s*\/\s*\(\s*x\s*([-+])\s*(\d+(?:\.\d+)?)\s*\)\s*([-+*×·÷\/])\s*\(\s*x\s*([-+])\s*(\d+(?:\.\d+)?)\s*\)\s*\/\s*\(\s*x\s*([-+])\s*(\d+(?:\.\d+)?)\s*\)/);
  if(om||x.has(q,K.opw||[])){ let op=0;
    if(om){ op='+-*×·÷/'.indexOf(om[4]); op=op<=0?0:op===1?1:op<=4?2:3; const sv=(sg0,v)=>(sg0==='-'?1:-1)*+v;
      setP('a',+om[1],'f = '+om[1]+' ÷ (x '+om[2]+' '+om[3]+')'); setP('p',sv(om[2],om[3]),null); setP('z',sv(om[5],om[6]),null); setP('h',sv(om[7],om[8]),'g = (x '+om[5]+' '+om[6]+') ÷ (x '+om[7]+' '+om[8]+')'); }
    else { const W=['ow.add','ow.sub','ow.mul','ow.div'].map(k=>K[k.replace('.','')]||[]); const i=W.findIndex(l=>x.has(q,l)); op=i<0?0:i; }
    setP('m',M[3+op],tx('und.op')+': f '+OPS[op]+' g'); nums.forEach(n=>{ n.kind='used'; }); return; }
  const used=v=>nums.forEach(n=>{ if(Math.abs(Math.abs(n.v)-Math.abs(v))<1e-9) n.kind='used'; });
  const sl=x.has(q,K.slw), hi=x.has(q,K.hiw);
  // (x ± z)[²]/(x ± p)[²]
  const m=low.match(/(\d+(?:\.\d+)?)?\s*\(\s*x\s*([-+])\s*(\d+(?:\.\d+)?)\s*\)\s*(²|\^\s*2)?\s*\/\s*\(\s*x\s*([-+])\s*(\d+(?:\.\d+)?)\s*\)\s*(²|\^\s*2)?/);
  if(m){ const z=(m[2]==='-'?1:-1)*+m[3], pp=(m[5]==='-'?1:-1)*+m[6]; setP('z',z,'0 → x = '+fmt(z)); setP('p',pp,'x = '+fmt(pp)+' ∞'); used(+m[3]); used(+m[6]); if(m[4]) used(2); if(m[7]) used(2);
    if(m[1]){ setP('a',+m[1],'a = '+m[1]); used(+m[1]); }
    if(m[4]&&!m[7]) setP('m',M[2],tx('und.2')); else if(m[7]&&!m[4]) setP('m',M[1],tx('und.1')); else setP('m',M[0],tx('und.0'));
    const hv=x.p.h; if(!x.has(q,K.holew)&&(hv===z||hv===pp)) setP('h',[7,-7,9,-9].find(v=>v!==z&&v!==pp),tx('und.h')); }
  else { if(sl) setP('m',M[2],tx('und.2')); else if(hi) setP('m',M[1],tx('und.1')); }
  const take=(re,k,lab)=>{ const mm=low.match(re); if(!mm) return; const v=+mm[1]; setP(k,v,lab+' '+fmt(v)); used(v); };
  take(/(?:hole|agujero|hueco|छिद्र|రంధ్ర|துளை|ರಂಧ್ರ)[^\d-]{0,12}(-?\d+(?:\.\d+)?)/,'h','○ x =');
  take(/(?:asymptote|asíntota|अनंतस्पर्शी|అనంతస్పర్శి|தொலைத்தொடு|அணுகு|ಅನಂತಸ್ಪರ್ಶಿ)[^\d=]{0,14}x\s*=\s*(-?\d+(?:\.\d+)?)/,'p','∞ x =');
  take(/(?:zero|cero|शून्यक|శూన్య|சூனிய|ಶೂನ್ಯ)[^\d-]{0,12}(-?\d+(?:\.\d+)?)/,'z','0 → x ='); },
tests:[
  ["en","rational function y = (x - 2)/(x - 3): vertical asymptote and end behaviour","cost",{"z":2,"p":3,"m":M[0]}],
  ["en","average cost per t-shirt for the school club as a rational function, horizontal asymptote","cost",{}],
  ["en","lens image distance graph with an asymptote at x = 5","lens",{"p":5}],
  ["en","juice mix strength as a rational function with a hole at x = 4","mix",{"h":4}],
  ["en","two taps filling a tank together: rational function, asymptotes","taps",{}],
  ["en","slant asymptote of y = (x - 1)²/(x - 3) on a ramp","ramp",{"z":1,"p":3,"m":M[2]}],
  ["en","sign chart: solve (x + 1)/(x - 4) >= 0, rational inequality","cost",{"z":-1,"p":4}],
  ["es","función racional y = (x - 1)/(x + 2): asíntota vertical y comportamiento final","cost",{"z":1,"p":-2}],
  ["es","costo medio por camiseta, función racional con asíntota","cost",{}],
  ["hi","परिमेय फलन y = (x - 3)/(x + 1) की अनंतस्पर्शी","cost",{"z":3,"p":-1}],
  ["hi","दो नल मिलकर टंकी भरते हैं: परिमेय फलन","taps",{}],
  ["te","అకరణీయ ప్రమేయం y = (x - 4)/(x - 1) అనంతస్పర్శి","cost",{"z":4,"p":1}],
  ["te","కటకం ప్రతిబింబ దూరం అకరణీయ ప్రమేయం","lens",{}],
  ["ta","விகிதமுறு சார்பு y = (x + 2)/(x - 5) தொலைத்தொடுகோடு","cost",{"z":-2,"p":5}],
  ["ta","பழச்சாறு கலவை விகிதமுறு சார்பு, துளை x = 3","mix",{"h":3}],
  ["kn","ಭಾಗಲಬ್ಧ ಫಲನ y = (x - 2)/(x + 3) ಅನಂತಸ್ಪರ್ಶಿ","cost",{"z":2,"p":-3}],
  ["kn","ಇಳಿಜಾರು ದಾರಿ ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ ಭಾಗಲಬ್ಧ ಫಲನ","ramp",{"m":M[2]}],
  ["en","rational expressions: 2/(x - 1) + (x + 3)/(x - 4), simplify","cost",{"m":"f + g","a":2,"p":1,"z":-3,"h":4}],
  ["en","rational expressions closed under division: 3/(x + 2) ÷ (x - 1)/(x - 5)","cost",{"m":"f ÷ g","a":3,"p":-2,"z":1,"h":5}],
  ["es","expresiones racionales: 2/(x - 3) × (x + 1)/(x - 2)","cost",{"m":"f × g","a":2,"p":3,"z":-1,"h":2}],
  ["hi","परिमेय व्यंजक: 4/(x - 2) - (x + 1)/(x + 3)","cost",{"m":"f − g","a":4,"p":2,"z":-1,"h":-3}],
  ["te","అకరణీయ సమాసాలు: 1/(x + 1) + (x - 2)/(x - 3)","cost",{"m":"f + g","a":1,"p":-1,"z":2,"h":3}],
  ["ta","விகிதமுறு கோவைகள்: 5/(x - 1) × (x - 4)/(x + 2)","cost",{"m":"f × g","a":5,"p":1,"z":4,"h":-2}],
  ["kn","ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳು: 2/(x + 4) ÷ (x + 1)/(x - 3)","cost",{"m":"f ÷ g","a":2,"p":-4,"z":-1,"h":3}]
],
i18n:{
 en:{
   "sw.none":"none","sw.or":"{a} or {b}","sw.ex_cost":"The average cost of one T-shirt falls as you print more of them.","sw.ex_lens":"A lens makes an image; how far away the image forms depends on where the object is.","sw.ex_mix":"Pouring juice into a jug of watery juice changes how strong the drink is.","sw.ex_taps":"Two taps filling a tank together take less time than either one alone.","sw.ex_ramp":"Some graphs end up following a sloping line, like a ramp.","sw.idea":"A <b>rational function</b> is a fraction of formulas. Where the top is 0, so is the value (a <b>zero</b>). Where the bottom is 0, you cannot divide: the graph shoots off beside a dashed line (an <b>asymptote</b>).","sw.op0":"f(x) = {fs} and g(x) = {gs}. Add like ordinary fractions: f {o} g = <b>{res}</b>. The answer is still one formula over another.","sw.op1":"f(x) = {fs} and g(x) = {gs}. Subtract like ordinary fractions: f {o} g = <b>{res}</b>. The answer is still one formula over another.","sw.op2":"f(x) = {fs} and g(x) = {gs}. Multiply like ordinary fractions: f {o} g = <b>{res}</b>. The answer is still one formula over another.","sw.op3":"f(x) = {fs} and g(x) = {gs}. Divide like ordinary fractions: f {o} g = <b>{res}</b>. The answer is still one formula over another.","sw.never":"x can never be {x}, because a bottom would be 0.","sw.holeOp":"At x = {h} a factor cancels, leaving a <b>hole</b> (one missing point) instead of an asymptote.","sw.asy":"Asymptotes: x = {v}.","sw.tryOp":"Try it: pick another operation. Every answer is again a fraction of formulas.","sw.f1":"f(x) = {f}: one formula divided by another. Zeros (top is 0): x = {z}. Asymptotes (bottom is 0): x = {v}.","sw.hole1":"The factor {fac} is on top and bottom, so it cancels, leaving a <b>hole</b> (a missing point) at {o}.","sw.end0":"Far to the left and right the graph flattens toward <b>y = 0</b>: the bottom grows faster than the top.","sw.end1":"Far to the left and right the graph flattens toward <b>y = {a}</b>: top and bottom grow equally fast.","sw.end2":"Far to the left and right the graph follows the sloping line <b>{e}</b>: the top grows faster.","sw.check":"Check: f({x}) ≈ {F}.","sw.tryP":"Try it: move p. The dashed asymptote moves with it.",
  "v.excl":"excluded x","o.t1":"f(x) = {f} and g(x) = {g} are rational. f {op} g = {R}: again a polynomial ÷ a polynomial, so rational expressions are closed under {op}.","o.t2.add":"To add, use the common denominator {dp}{dh}: multiply each top by the other bottom, then add the tops. Expanded: {E}.","o.t2.sub":"To subtract, use the common denominator {dp}{dh} and subtract the tops (the minus applies to the whole second top). Expanded: {E}.","o.t2.mul":"To multiply, multiply the tops and the bottoms, then cancel any common factor. Expanded: {E}.","o.t2.div":"To divide, multiply by the reciprocal of g: flip {g} to {dh} ÷ {nz}. Expanded: {E}.","o.t3":"Excluded values: x ≠ {X} (no bottom may be 0, and for ÷ g may not be 0 either). Vertical asymptotes of the result: {V}.","o.t3h":"Excluded values: x ≠ {X}. A factor cancelled, so x = {H} is a hole, not an asymptote: the simplified formula has a value there, but the original expression does not.","o.t4":"Ask: are rational expressions like the rational numbers? (Yes: closed under + − × ÷, except division by zero, just like fractions.)","o.q1":"On the board: f(x) = {f}, g(x) = {g}. Write f {op} g as one simplified rational expression and state the excluded values.","o.s.add":"common denominator {d}: multiply each top by the other bottom","o.s.mul":"multiply the tops and the bottoms","o.s.div":"multiply by the reciprocal {g}","o.s.h":"cancel the common factor; x ≠ {X} (hole at x = {H})","o.s.x":"x ≠ {X}","und.op":"rational expressions","c.simp":"simplified","c.closed":"polynomial ÷ polynomial: still rational",
  "name":"Rational Functions: Asymptotes, Holes & End Behaviour",
  "fsub":"zeros where the top is 0; vertical asymptotes where the bottom is 0; a cancelled factor leaves a hole; degrees decide the end behaviour",
  "idea":"A rational function is one polynomial divided by another. Factor both: a factor that cancels leaves a hole, the bottom's other zeros give vertical asymptotes, and comparing the degrees tells you where the graph heads as x → ±∞.",
  "p.a":"a: leading factor","p.z":"z: zero of the top","p.p":"p: zero of the bottom","p.h":"h: cancelled factor","p.m":"shape",
  "ex.cost":"👕 Average cost per T-shirt","ex.lens":"🔍 Lens: image distance","ex.mix":"🧃 Juice mix strength","ex.taps":"🚰 Two taps fill a tank","ex.ramp":"⛰️ Slant asymptote ramp",
  "v.zero":"zeros","v.va":"vertical asymptotes","v.hole":"holes","v.end":"end behaviour",
  "t1":"Zeros: x = {Z}. Vertical asymptotes: x = {V}. Holes: {O}. A hole is where (x − h) ÷ (x − h) cancelled: the graph is missing one point there.",
  "t2.0":"Top and bottom have the same degree, so f(x) → a = {a} as x → ±∞: the horizontal asymptote is {E}. Check: f({X}) = {F}.",
  "t2.1":"The bottom has the higher degree, so f(x) → 0 as x → ±∞ ({E}). The squared factor (x − {p})² is never negative, so f has the same sign on both sides of x = {p}. Check: f({X}) = {F}.",
  "t2.2":"The top is one degree higher: long division gives f(x) = (line) + remainder ÷ (x − {p}). The remainder part → 0, so the slant asymptote is {E}. The double zero at x = {z} only touches the axis. Check: f({X}) = {F}.",
  "t2.none":"Here the bottom's factor cancelled completely, so there is no vertical asymptote, only a hole. As x → ±∞, f(x) follows {E}. Check: f({X}) = {F}.",
  "t3":"Sign chart: the sign can change only at a zero or an asymptote. Here f(x) ≥ 0 on {S}. Ask: why is the asymptote never included in the answer?",
  "t4.cost":"Story: printing club T-shirts costs a fixed setup fee plus a cost per shirt. The average cost per shirt is (fixed + per-shirt × x) ÷ x: it falls towards the per-shirt cost (the horizontal asymptote) but never reaches it.",
  "t4.lens":"Story: for a convex lens of focal length f, the image distance is v = fu ÷ (u − f). As the object nears the focus (u → f) the image runs off to infinity: a vertical asymptote. Far away objects focus at v → f.",
  "t4.mix":"Story: pour x cups of juice into a jug that already has some juice and water. Strength = juice ÷ total is a rational function that heads towards pure juice (y → 1) but never gets there.",
  "t4.taps":"Story: two taps that fill a tank alone in 4 h and in x h fill it together in 4x ÷ (x + 4) hours. That time tends to 0 as x → 0 and to 4 h as x → ∞: a very slow second tap hardly helps.",
  "t4.ramp":"Story: when the top has one more degree, the far ends of the graph follow a sloping line, like a ramp. Engineers use the slant asymptote to estimate large-x behaviour quickly.",
  "t5":"Limits at infinity: divide the top and the bottom by the highest power of x in the bottom. Terms like 3/x and 5/x² → 0, and what is left is the limit.",
  "t6":"Rational expressions add, subtract, multiply and divide like fractions (common denominator, factor, cancel), and the result is again rational. Always note the x-values that make any bottom zero: they stay excluded.",
  "q1":"On the board: f(x) = {f}. Find the holes, vertical asymptotes, zeros and end behaviour.",
  "s1a":"Factor and cancel common factors: holes at {O}.",
  "s1b":"Remaining bottom = 0 → vertical asymptotes x = {V}; remaining top = 0 → zeros x = {Z}.",
  "s1c.0":"Bottom degree higher → {E}.","s1c.1":"Same degree → ratio of leading terms: {E}.","s1c.2":"Top one degree higher → divide: slant asymptote {E}.",
  "q2":"Find the limit of ({a}x² + {b}x) ÷ ({c}x² + {d}) as x → ∞.",
  "q3":"For f(x) = (x² − {kk}) ÷ (x² {s}x {km}), find the hole, the vertical asymptote and the horizontal asymptote.",
  "s3b":"Cancel (x − {k}): hole at x = {k}, y = {y}.","s3c":"Bottom zero x = {m} → vertical asymptote; same degree → y = 1.",
  "q4":"Solve (x {z}) ÷ (x {p}) ≥ 0 with a sign chart.",
  "s4a":"Critical points: zero x = {z} (allowed), asymptote x = {p} (never allowed).","s4c":"Keep the + intervals, include x = the zero, exclude x = {p}.",
  "q5":"Add and simplify 1/(x − {k}) + 1/(x + {k}).",
  "q6":"Find the slant asymptote of f(x) = (x² {b}x {c}) ÷ (x − {d}).","s6c":"The remainder part → 0 as x → ±∞.",
  "c.sign":"sign of f(x)",
  "und.0":"same degree","und.1":"bottom degree higher","und.2":"slant asymptote","und.h":"extra cancelled factor away from the graph"
 },
 es:{
   "sw.none":"ninguno","sw.or":"{a} o {b}","sw.ex_cost":"El costo medio de una camiseta baja cuantas más imprimes.","sw.ex_lens":"Una lente forma una imagen; a qué distancia se forma depende de dónde está el objeto.","sw.ex_mix":"Echar zumo en una jarra de zumo aguado cambia lo fuerte que es la bebida.","sw.ex_taps":"Dos grifos que llenan juntos un depósito tardan menos que cualquiera de los dos solo.","sw.ex_ramp":"Algunas gráficas acaban siguiendo una línea inclinada, como una rampa.","sw.idea":"Una <b>función racional</b> es una fracción de fórmulas. Donde el numerador es 0, el valor también lo es (un <b>cero</b>). Donde el denominador es 0, no se puede dividir: la gráfica se dispara junto a una línea discontinua (una <b>asíntota</b>).","sw.op0":"f(x) = {fs} y g(x) = {gs}. Suma como fracciones normales: f {o} g = <b>{res}</b>. La respuesta sigue siendo una fórmula sobre otra.","sw.op1":"f(x) = {fs} y g(x) = {gs}. Resta como fracciones normales: f {o} g = <b>{res}</b>. La respuesta sigue siendo una fórmula sobre otra.","sw.op2":"f(x) = {fs} y g(x) = {gs}. Multiplica como fracciones normales: f {o} g = <b>{res}</b>. La respuesta sigue siendo una fórmula sobre otra.","sw.op3":"f(x) = {fs} y g(x) = {gs}. Divide como fracciones normales: f {o} g = <b>{res}</b>. La respuesta sigue siendo una fórmula sobre otra.","sw.never":"x nunca puede ser {x}, porque un denominador sería 0.","sw.holeOp":"En x = {h} un factor se cancela y deja un <b>agujero</b> (un punto que falta) en vez de una asíntota.","sw.asy":"Asíntotas: x = {v}.","sw.tryOp":"Pruébalo: elige otra operación. Cada respuesta vuelve a ser una fracción de fórmulas.","sw.f1":"f(x) = {f}: una fórmula dividida entre otra. Ceros (numerador 0): x = {z}. Asíntotas (denominador 0): x = {v}.","sw.hole1":"El factor {fac} está arriba y abajo, así que se cancela y deja un <b>agujero</b> (un punto que falta) en {o}.","sw.end0":"Muy a la izquierda y a la derecha la gráfica se aplana hacia <b>y = 0</b>: el denominador crece más rápido que el numerador.","sw.end1":"Muy a la izquierda y a la derecha la gráfica se aplana hacia <b>y = {a}</b>: numerador y denominador crecen igual de rápido.","sw.end2":"Muy a la izquierda y a la derecha la gráfica sigue la línea inclinada <b>{e}</b>: el numerador crece más rápido.","sw.check":"Comprueba: f({x}) ≈ {F}.","sw.tryP":"Pruébalo: mueve p. La asíntota discontinua se mueve con él.",
  "v.excl":"x excluidos","o.t1":"f(x) = {f} y g(x) = {g} son racionales. f {op} g = {R}: de nuevo un polinomio ÷ un polinomio, así que las expresiones racionales son cerradas bajo {op}.","o.t2.add":"Para sumar, usa el denominador común {dp}{dh}: multiplica cada numerador por el otro denominador y suma los numeradores. Desarrollado: {E}.","o.t2.sub":"Para restar, usa el denominador común {dp}{dh} y resta los numeradores (el menos afecta a todo el segundo numerador). Desarrollado: {E}.","o.t2.mul":"Para multiplicar, multiplica numeradores y denominadores y cancela los factores comunes. Desarrollado: {E}.","o.t2.div":"Para dividir, multiplica por el recíproco de g: invierte {g} en {dh} ÷ {nz}. Desarrollado: {E}.","o.t3":"Valores excluidos: x ≠ {X} (ningún denominador puede ser 0 y, en ÷, g tampoco). Asíntotas verticales del resultado: {V}.","o.t3h":"Valores excluidos: x ≠ {X}. Se canceló un factor, así que x = {H} es un hueco, no una asíntota: la fórmula simplificada tiene valor ahí, pero la expresión original no.","o.t4":"Pregunta: ¿las expresiones racionales se parecen a los números racionales? (Sí: cerradas bajo + − × ÷, salvo la división entre cero, igual que las fracciones.)","o.q1":"En la pizarra: f(x) = {f}, g(x) = {g}. Escribe f {op} g como una sola expresión racional simplificada e indica los valores excluidos.","o.s.add":"denominador común {d}: multiplica cada numerador por el otro denominador","o.s.mul":"multiplica numeradores y denominadores","o.s.div":"multiplica por el recíproco {g}","o.s.h":"cancela el factor común; x ≠ {X} (hueco en x = {H})","o.s.x":"x ≠ {X}","und.op":"expresiones racionales","c.simp":"simplificada","c.closed":"polinomio ÷ polinomio: sigue siendo racional",
  "name":"Funciones racionales: asíntotas, agujeros y comportamiento final",
  "fsub":"ceros donde el numerador es 0; asíntotas verticales donde el denominador es 0; un factor que se cancela deja un agujero; los grados deciden el comportamiento final",
  "idea":"Una función racional es un polinomio dividido entre otro. Factoriza ambos: un factor que se cancela deja un agujero, los demás ceros del denominador dan asíntotas verticales y al comparar los grados sabes hacia dónde va la gráfica cuando x → ±∞.",
  "p.a":"a: factor principal","p.z":"z: cero del numerador","p.p":"p: cero del denominador","p.h":"h: factor cancelado","p.m":"forma",
  "ex.cost":"👕 Costo medio por camiseta","ex.lens":"🔍 Lente: distancia de la imagen","ex.mix":"🧃 Concentración de jugo","ex.taps":"🚰 Dos grifos llenan un tanque","ex.ramp":"⛰️ Rampa: asíntota oblicua",
  "v.zero":"ceros","v.va":"asíntotas verticales","v.hole":"agujeros","v.end":"comportamiento final",
  "t1":"Ceros: x = {Z}. Asíntotas verticales: x = {V}. Agujeros: {O}. Un agujero aparece donde (x − h) ÷ (x − h) se canceló: a la gráfica le falta un punto.",
  "t2.0":"Numerador y denominador tienen el mismo grado, así que f(x) → a = {a} cuando x → ±∞: la asíntota horizontal es {E}. Comprueba: f({X}) = {F}.",
  "t2.1":"El denominador tiene mayor grado, así que f(x) → 0 cuando x → ±∞ ({E}). El factor (x − {p})² nunca es negativo, así que f tiene el mismo signo a ambos lados de x = {p}. Comprueba: f({X}) = {F}.",
  "t2.2":"El numerador tiene un grado más: la división larga da f(x) = (recta) + resto ÷ (x − {p}). La parte del resto → 0, así que la asíntota oblicua es {E}. El cero doble en x = {z} solo toca el eje. Comprueba: f({X}) = {F}.",
  "t2.none":"Aquí el factor del denominador se canceló por completo: no hay asíntota vertical, solo un agujero. Cuando x → ±∞, f(x) sigue {E}. Comprueba: f({X}) = {F}.",
  "t3":"Tabla de signos: el signo solo puede cambiar en un cero o en una asíntota. Aquí f(x) ≥ 0 en {S}. Pregunta: ¿por qué la asíntota nunca entra en la respuesta?",
  "t4.cost":"Historia: imprimir camisetas del club cuesta una cuota fija más un costo por camiseta. El costo medio es (fijo + costo × x) ÷ x: baja hacia el costo por camiseta (la asíntota horizontal) pero nunca lo alcanza.",
  "t4.lens":"Historia: para una lente convexa de distancia focal f, la imagen está a v = fu ÷ (u − f). Si el objeto se acerca al foco (u → f), la imagen se va al infinito: una asíntota vertical. Los objetos lejanos enfocan en v → f.",
  "t4.mix":"Historia: vierte x tazas de jugo en una jarra que ya tiene jugo y agua. La concentración = jugo ÷ total es una función racional que tiende a jugo puro (y → 1) sin llegar nunca.",
  "t4.taps":"Historia: dos grifos que llenan un tanque solos en 4 h y en x h lo llenan juntos en 4x ÷ (x + 4) horas. Ese tiempo tiende a 0 si x → 0 y a 4 h si x → ∞: el segundo grifo lento casi no ayuda.",
  "t4.ramp":"Historia: si el numerador tiene un grado más, los extremos de la gráfica siguen una recta inclinada, como una rampa. Los ingenieros usan la asíntota oblicua para estimar valores grandes rápidamente.",
  "t5":"Límites al infinito: divide numerador y denominador entre la mayor potencia de x del denominador. Términos como 3/x y 5/x² → 0, y lo que queda es el límite.",
  "t6":"Las expresiones racionales se suman, restan, multiplican y dividen como fracciones (común denominador, factorizar, cancelar) y el resultado sigue siendo racional. Anota siempre los valores de x que anulan un denominador: siguen excluidos.",
  "q1":"En la pizarra: f(x) = {f}. Halla los agujeros, las asíntotas verticales, los ceros y el comportamiento final.",
  "s1a":"Factoriza y cancela los factores comunes: agujeros en {O}.",
  "s1b":"Denominador restante = 0 → asíntotas verticales x = {V}; numerador restante = 0 → ceros x = {Z}.",
  "s1c.0":"Denominador de mayor grado → {E}.","s1c.1":"Mismo grado → cociente de los coeficientes principales: {E}.","s1c.2":"Numerador un grado mayor → divide: asíntota oblicua {E}.",
  "q2":"Halla el límite de ({a}x² + {b}x) ÷ ({c}x² + {d}) cuando x → ∞.",
  "q3":"Para f(x) = (x² − {kk}) ÷ (x² {s}x {km}), halla el agujero, la asíntota vertical y la asíntota horizontal.",
  "s3b":"Cancela (x − {k}): agujero en x = {k}, y = {y}.","s3c":"Cero del denominador x = {m} → asíntota vertical; mismo grado → y = 1.",
  "q4":"Resuelve (x {z}) ÷ (x {p}) ≥ 0 con una tabla de signos.",
  "s4a":"Puntos críticos: cero x = {z} (se incluye), asíntota x = {p} (nunca se incluye).","s4c":"Toma los intervalos +, incluye el cero y excluye x = {p}.",
  "q5":"Suma y simplifica 1/(x − {k}) + 1/(x + {k}).",
  "q6":"Halla la asíntota oblicua de f(x) = (x² {b}x {c}) ÷ (x − {d}).","s6c":"La parte del resto → 0 cuando x → ±∞.",
  "c.sign":"signo de f(x)",
  "und.0":"mismo grado","und.1":"denominador de mayor grado","und.2":"asíntota oblicua","und.h":"factor cancelado extra, lejos de la gráfica"
 },
 hi:{
   "sw.none":"कोई नहीं","sw.or":"{a} या {b}","sw.ex_cost":"जितनी ज़्यादा टी-शर्ट छापो, एक टी-शर्ट की औसत लागत उतनी घटती है।","sw.ex_lens":"लेंस एक प्रतिबिंब बनाता है; प्रतिबिंब कितनी दूर बनता है, यह वस्तु की जगह पर निर्भर है।","sw.ex_mix":"पतले रस के जग में रस डालने से पेय कितना गाढ़ा है, यह बदल जाता है।","sw.ex_taps":"दो नल मिलकर टंकी भरें तो किसी एक नल से अकेले भरने से कम समय लगता है।","sw.ex_ramp":"कुछ आलेख आख़िर में एक ढलवाँ रेखा के साथ चलते हैं, जैसे कोई ढलान।","sw.idea":"<b>परिमेय फलन</b> सूत्रों की एक भिन्न है। जहाँ ऊपर का भाग 0 है, वहाँ मान भी 0 है (एक <b>शून्यक</b>)। जहाँ नीचे का भाग 0 है, वहाँ भाग नहीं दे सकते: आलेख एक टूटी रेखा (<b>अनंतस्पर्शी</b>) के पास तेज़ी से भाग निकलता है।","sw.op0":"f(x) = {fs} और g(x) = {gs}। साधारण भिन्नों की तरह जोड़ो: f {o} g = <b>{res}</b>। उत्तर फिर भी एक सूत्र के ऊपर दूसरा सूत्र है।","sw.op1":"f(x) = {fs} और g(x) = {gs}। साधारण भिन्नों की तरह घटाओ: f {o} g = <b>{res}</b>। उत्तर फिर भी एक सूत्र के ऊपर दूसरा सूत्र है।","sw.op2":"f(x) = {fs} और g(x) = {gs}। साधारण भिन्नों की तरह गुणा करो: f {o} g = <b>{res}</b>। उत्तर फिर भी एक सूत्र के ऊपर दूसरा सूत्र है।","sw.op3":"f(x) = {fs} और g(x) = {gs}। साधारण भिन्नों की तरह भाग दो: f {o} g = <b>{res}</b>। उत्तर फिर भी एक सूत्र के ऊपर दूसरा सूत्र है।","sw.never":"x कभी {x} नहीं हो सकता, क्योंकि तब कोई नीचे का भाग 0 होगा।","sw.holeOp":"x = {h} पर एक गुणनखंड कट जाता है, और अनंतस्पर्शी की जगह एक <b>छिद्र</b> (एक गायब बिंदु) रह जाता है।","sw.asy":"अनंतस्पर्शी: x = {v}।","sw.tryOp":"करके देखो: कोई दूसरी संक्रिया चुनो। हर उत्तर फिर से सूत्रों की भिन्न है।","sw.f1":"f(x) = {f}: एक सूत्र को दूसरे से भाग। शून्यक (ऊपर 0): x = {z}। अनंतस्पर्शी (नीचे 0): x = {v}।","sw.hole1":"गुणनखंड {fac} ऊपर और नीचे दोनों में है, इसलिए कट जाता है और {o} पर एक <b>छिद्र</b> (गायब बिंदु) छोड़ता है।","sw.end0":"बहुत बाएँ और दाएँ आलेख <b>y = 0</b> की ओर सपाट होता है: नीचे का भाग ऊपर वाले से तेज़ बढ़ता है।","sw.end1":"बहुत बाएँ और दाएँ आलेख <b>y = {a}</b> की ओर सपाट होता है: ऊपर और नीचे के भाग बराबर तेज़ी से बढ़ते हैं।","sw.end2":"बहुत बाएँ और दाएँ आलेख ढलवाँ रेखा <b>{e}</b> के साथ चलता है: ऊपर का भाग तेज़ बढ़ता है।","sw.check":"जाँच: f({x}) ≈ {F}।","sw.tryP":"करके देखो: p खिसकाओ। टूटी रेखा वाली अनंतस्पर्शी भी साथ खिसकती है।",
  "v.excl":"वर्जित x","o.t1":"f(x) = {f} और g(x) = {g} परिमेय हैं। f {op} g = {R}: फिर से बहुपद ÷ बहुपद, इसलिए परिमेय व्यंजक {op} के अंतर्गत संवृत हैं।","o.t2.add":"जोड़ने के लिए उभयनिष्ठ हर {dp}{dh} लें: हर अंश को दूसरे हर से गुणा करें, फिर अंश जोड़ें। विस्तार: {E}।","o.t2.sub":"घटाने के लिए उभयनिष्ठ हर {dp}{dh} लें और अंश घटाएँ (ऋण चिह्न पूरे दूसरे अंश पर लगता है)। विस्तार: {E}।","o.t2.mul":"गुणा करने के लिए अंशों और हरों को गुणा करें, फिर उभयनिष्ठ गुणनखंड काटें। विस्तार: {E}।","o.t2.div":"भाग देने के लिए g के व्युत्क्रम से गुणा करें: {g} को उलटकर {dh} ÷ {nz}। विस्तार: {E}।","o.t3":"वर्जित मान: x ≠ {X} (कोई हर 0 नहीं हो सकता, और ÷ में g भी 0 नहीं)। परिणाम की ऊर्ध्वाधर अनंतस्पर्शी: {V}।","o.t3h":"वर्जित मान: x ≠ {X}। एक गुणनखंड कट गया, इसलिए x = {H} छिद्र है, अनंतस्पर्शी नहीं: सरल सूत्र का वहाँ मान है, पर मूल व्यंजक का नहीं।","o.t4":"पूछें: क्या परिमेय व्यंजक परिमेय संख्याओं जैसे हैं? (हाँ: + − × ÷ के अंतर्गत संवृत, शून्य से भाग को छोड़कर, बिल्कुल भिन्नों की तरह।)","o.q1":"बोर्ड पर: f(x) = {f}, g(x) = {g}। f {op} g को एक सरल परिमेय व्यंजक के रूप में लिखें और वर्जित मान बताएँ।","o.s.add":"उभयनिष्ठ हर {d}: हर अंश को दूसरे हर से गुणा करें","o.s.mul":"अंशों को और हरों को गुणा करें","o.s.div":"व्युत्क्रम {g} से गुणा करें","o.s.h":"उभयनिष्ठ गुणनखंड काटें; x ≠ {X} (x = {H} पर छिद्र)","o.s.x":"x ≠ {X}","und.op":"परिमेय व्यंजक","c.simp":"सरल रूप","c.closed":"बहुपद ÷ बहुपद: फिर भी परिमेय",
  "name":"परिमेय फलन: अनंतस्पर्शी, छिद्र और अंत्य व्यवहार",
  "fsub":"अंश = 0 पर शून्यक; हर = 0 पर ऊर्ध्वाधर अनंतस्पर्शी; कटने वाला गुणनखंड छिद्र छोड़ता है; घातें अंत्य व्यवहार तय करती हैं",
  "idea":"परिमेय फलन एक बहुपद को दूसरे बहुपद से भाग देना है। दोनों के गुणनखंड करें: कटने वाला गुणनखंड छिद्र छोड़ता है, हर के बाकी शून्यक ऊर्ध्वाधर अनंतस्पर्शी देते हैं, और घातों की तुलना बताती है कि x → ±∞ पर आलेख कहाँ जाता है।",
  "p.a":"a: अग्र गुणांक","p.z":"z: अंश का शून्यक","p.p":"p: हर का शून्यक","p.h":"h: कटा गुणनखंड","p.m":"आकार",
  "ex.cost":"👕 प्रति टी-शर्ट औसत लागत","ex.lens":"🔍 लेंस: प्रतिबिंब दूरी","ex.mix":"🧃 जूस मिश्रण की सांद्रता","ex.taps":"🚰 दो नल टंकी भरते हैं","ex.ramp":"⛰️ तिरछी अनंतस्पर्शी ढलान",
  "v.zero":"शून्यक","v.va":"ऊर्ध्वाधर अनंतस्पर्शी","v.hole":"छिद्र","v.end":"अंत्य व्यवहार",
  "t1":"शून्यक: x = {Z}। ऊर्ध्वाधर अनंतस्पर्शी: x = {V}। छिद्र: {O}। छिद्र वहाँ होता है जहाँ (x − h) ÷ (x − h) कट गया: आलेख में एक बिंदु नहीं है।",
  "t2.0":"अंश और हर की घात समान है, इसलिए x → ±∞ पर f(x) → a = {a}: क्षैतिज अनंतस्पर्शी {E} है। जाँचें: f({X}) = {F}।",
  "t2.1":"हर की घात बड़ी है, इसलिए x → ±∞ पर f(x) → 0 ({E})। वर्ग गुणनखंड (x − {p})² कभी ऋणात्मक नहीं, इसलिए x = {p} के दोनों ओर f का चिह्न समान है। जाँचें: f({X}) = {F}।",
  "t2.2":"अंश की घात एक अधिक है: लंबे भाग से f(x) = (रेखा) + शेषफल ÷ (x − {p})। शेष भाग → 0, इसलिए तिरछी अनंतस्पर्शी {E} है। x = {z} पर दोहरा शून्यक अक्ष को केवल छूता है। जाँचें: f({X}) = {F}।",
  "t2.none":"यहाँ हर का गुणनखंड पूरा कट गया: कोई ऊर्ध्वाधर अनंतस्पर्शी नहीं, केवल छिद्र। x → ±∞ पर f(x), {E} के पास जाता है। जाँचें: f({X}) = {F}।",
  "t3":"चिह्न सारणी: चिह्न केवल शून्यक या अनंतस्पर्शी पर बदल सकता है। यहाँ f(x) ≥ 0 का हल {S} है। पूछें: अनंतस्पर्शी उत्तर में कभी शामिल क्यों नहीं होती?",
  "t4.cost":"कहानी: क्लब की टी-शर्ट छपवाने में एक स्थिर शुल्क और प्रति शर्ट लागत लगती है। औसत लागत = (स्थिर + प्रति शर्ट × x) ÷ x: यह प्रति शर्ट लागत (क्षैतिज अनंतस्पर्शी) की ओर घटती है पर उस तक कभी नहीं पहुँचती।",
  "t4.lens":"कहानी: फोकस दूरी f वाले उत्तल लेंस के लिए प्रतिबिंब दूरी v = fu ÷ (u − f)। वस्तु फोकस के पास आए (u → f) तो प्रतिबिंब अनंत की ओर भागता है: ऊर्ध्वाधर अनंतस्पर्शी। दूर की वस्तुएँ v → f पर बनती हैं।",
  "t4.mix":"कहानी: जूस और पानी वाले जग में x कप जूस डालें। सांद्रता = जूस ÷ कुल, एक परिमेय फलन है जो शुद्ध जूस (y → 1) की ओर जाता है पर कभी पहुँचता नहीं।",
  "t4.taps":"कहानी: अकेले 4 घंटे और x घंटे में टंकी भरने वाले दो नल साथ में 4x ÷ (x + 4) घंटे लेते हैं। यह समय x → 0 पर 0 की ओर और x → ∞ पर 4 घंटे की ओर जाता है: बहुत धीमा दूसरा नल लगभग मदद नहीं करता।",
  "t4.ramp":"कहानी: अंश की घात एक अधिक हो तो आलेख के दूर के सिरे एक झुकी रेखा, ढलान की तरह, के साथ चलते हैं। अभियंता बड़े x का व्यवहार जल्दी आँकने के लिए तिरछी अनंतस्पर्शी का उपयोग करते हैं।",
  "t5":"अनंत पर सीमा: अंश और हर को हर में x की सबसे बड़ी घात से भाग दें। 3/x और 5/x² जैसे पद → 0, और जो बचता है वही सीमा है।",
  "t6":"परिमेय व्यंजक भिन्नों की तरह जोड़े, घटाए, गुणा और भाग किए जाते हैं (सामान्य हर, गुणनखंड, काटना), और परिणाम फिर परिमेय होता है। हर को शून्य करने वाले x के मान हमेशा लिखें: वे बाहर ही रहते हैं।",
  "q1":"बोर्ड पर: f(x) = {f}। छिद्र, ऊर्ध्वाधर अनंतस्पर्शी, शून्यक और अंत्य व्यवहार ज्ञात करें।",
  "s1a":"गुणनखंड करें और उभयनिष्ठ गुणनखंड काटें: छिद्र {O} पर।",
  "s1b":"बचा हर = 0 → ऊर्ध्वाधर अनंतस्पर्शी x = {V}; बचा अंश = 0 → शून्यक x = {Z}।",
  "s1c.0":"हर की घात बड़ी → {E}।","s1c.1":"समान घात → अग्र गुणांकों का अनुपात: {E}।","s1c.2":"अंश की घात एक अधिक → भाग दें: तिरछी अनंतस्पर्शी {E}।",
  "q2":"x → ∞ पर ({a}x² + {b}x) ÷ ({c}x² + {d}) की सीमा ज्ञात करें।",
  "q3":"f(x) = (x² − {kk}) ÷ (x² {s}x {km}) के लिए छिद्र, ऊर्ध्वाधर अनंतस्पर्शी और क्षैतिज अनंतस्पर्शी ज्ञात करें।",
  "s3b":"(x − {k}) काटें: छिद्र x = {k}, y = {y} पर।","s3c":"हर का शून्यक x = {m} → ऊर्ध्वाधर अनंतस्पर्शी; समान घात → y = 1।",
  "q4":"चिह्न सारणी से (x {z}) ÷ (x {p}) ≥ 0 हल करें।",
  "s4a":"क्रांतिक बिंदु: शून्यक x = {z} (शामिल), अनंतस्पर्शी x = {p} (कभी शामिल नहीं)।","s4c":"+ अंतराल लें, शून्यक शामिल करें, x = {p} बाहर रखें।",
  "q5":"1/(x − {k}) + 1/(x + {k}) को जोड़कर सरल करें।",
  "q6":"f(x) = (x² {b}x {c}) ÷ (x − {d}) की तिरछी अनंतस्पर्शी ज्ञात करें।","s6c":"x → ±∞ पर शेष भाग → 0।",
  "c.sign":"f(x) का चिह्न",
  "und.0":"समान घात","und.1":"हर की घात बड़ी","und.2":"तिरछी अनंतस्पर्शी","und.h":"अतिरिक्त कटा गुणनखंड, आलेख से दूर"
 },
 te:{
   "sw.none":"ఏదీ లేదు","sw.or":"{a} లేదా {b}","sw.ex_cost":"ఎక్కువ టీ-షర్టులు ముద్రించే కొద్దీ ఒక్క టీ-షర్టు సగటు ఖర్చు తగ్గుతుంది.","sw.ex_lens":"కటకం ఒక ప్రతిబింబాన్ని ఏర్పరుస్తుంది; ప్రతిబింబం ఎంత దూరంలో ఏర్పడుతుందనేది వస్తువు ఎక్కడ ఉందో దానిపై ఆధారపడుతుంది.","sw.ex_mix":"నీళ్ల రసం ఉన్న జగ్గులో రసం పోస్తే పానీయం ఎంత చిక్కగా ఉందో మారుతుంది.","sw.ex_taps":"రెండు కుళాయిలు కలిసి ట్యాంకు నింపితే, ఏ ఒక్కటి ఒంటరిగా నింపేదానికంటే తక్కువ సమయం పడుతుంది.","sw.ex_ramp":"కొన్ని గ్రాఫ్‌లు చివరికి ఒక వాలు రేఖను అనుసరిస్తాయి, ఏటవాలు దారిలా.","sw.idea":"<b>అకరణీయ ప్రమేయం</b> అంటే సూత్రాల భిన్నం. పైభాగం 0 అయిన చోట విలువ కూడా 0 (ఒక <b>శూన్యం</b>). కిందిభాగం 0 అయిన చోట భాగించలేం: గ్రాఫ్ ఒక చుక్కల గీత (<b>అనంతస్పర్శి</b>) పక్కన దూసుకుపోతుంది.","sw.op0":"f(x) = {fs}, g(x) = {gs}. మామూలు భిన్నాల్లాగే కూడు: f {o} g = <b>{res}</b>. జవాబు ఇప్పటికీ ఒక సూత్రంపై మరో సూత్రమే.","sw.op1":"f(x) = {fs}, g(x) = {gs}. మామూలు భిన్నాల్లాగే తీసివేయి: f {o} g = <b>{res}</b>. జవాబు ఇప్పటికీ ఒక సూత్రంపై మరో సూత్రమే.","sw.op2":"f(x) = {fs}, g(x) = {gs}. మామూలు భిన్నాల్లాగే గుణించు: f {o} g = <b>{res}</b>. జవాబు ఇప్పటికీ ఒక సూత్రంపై మరో సూత్రమే.","sw.op3":"f(x) = {fs}, g(x) = {gs}. మామూలు భిన్నాల్లాగే భాగించు: f {o} g = <b>{res}</b>. జవాబు ఇప్పటికీ ఒక సూత్రంపై మరో సూత్రమే.","sw.never":"x ఎప్పటికీ {x} కాలేదు, ఎందుకంటే అప్పుడు ఒక కిందిభాగం 0 అవుతుంది.","sw.holeOp":"x = {h} వద్ద ఒక కారణాంకం రద్దవుతుంది, అనంతస్పర్శికి బదులు ఒక <b>రంధ్రం</b> (తప్పిపోయిన ఒక బిందువు) మిగులుతుంది.","sw.asy":"అనంతస్పర్శులు: x = {v}.","sw.tryOp":"ప్రయత్నించు: వేరే పరిక్రియను ఎంచుకో. ప్రతి జవాబు మళ్లీ సూత్రాల భిన్నమే.","sw.f1":"f(x) = {f}: ఒక సూత్రాన్ని మరో సూత్రంతో భాగించడం. శూన్యాలు (పైభాగం 0): x = {z}. అనంతస్పర్శులు (కిందిభాగం 0): x = {v}.","sw.hole1":"కారణాంకం {fac} పైన, కింద రెండిట్లోనూ ఉంది, కాబట్టి అది రద్దయి {o} వద్ద ఒక <b>రంధ్రం</b> (తప్పిపోయిన బిందువు) మిగులుస్తుంది.","sw.end0":"చాలా ఎడమకు, కుడికి గ్రాఫ్ <b>y = 0</b> వైపు చదునవుతుంది: కిందిభాగం పైభాగం కంటే వేగంగా పెరుగుతుంది.","sw.end1":"చాలా ఎడమకు, కుడికి గ్రాఫ్ <b>y = {a}</b> వైపు చదునవుతుంది: పైభాగం, కిందిభాగం సమాన వేగంతో పెరుగుతాయి.","sw.end2":"చాలా ఎడమకు, కుడికి గ్రాఫ్ వాలు రేఖ <b>{e}</b> ను అనుసరిస్తుంది: పైభాగం వేగంగా పెరుగుతుంది.","sw.check":"సరిచూడు: f({x}) ≈ {F}.","sw.tryP":"ప్రయత్నించు: p ని కదిలించు. చుక్కల అనంతస్పర్శి కూడా దానితో కదులుతుంది.",
  "v.excl":"మినహాయించిన x","o.t1":"f(x) = {f}, g(x) = {g} అకరణీయాలు. f {op} g = {R}: మళ్ళీ బహుపది ÷ బహుపది, కాబట్టి అకరణీయ సమాసాలు {op} కింద సంవృతం.","o.t2.add":"కూడటానికి ఉమ్మడి హారం {dp}{dh} తీసుకోండి: ప్రతి లవాన్ని మరో హారంతో గుణించి, లవాలను కలపండి. విస్తరణ: {E}.","o.t2.sub":"తీసివేయడానికి ఉమ్మడి హారం {dp}{dh} తీసుకుని లవాలను తీసివేయండి (మైనస్ రెండో లవం మొత్తానికీ వర్తిస్తుంది). విస్తరణ: {E}.","o.t2.mul":"గుణించడానికి లవాలను, హారాలను గుణించి, ఉమ్మడి కారణాంకాలను రద్దు చేయండి. విస్తరణ: {E}.","o.t2.div":"భాగించడానికి g వ్యుత్క్రమంతో గుణించండి: {g} ని తిప్పితే {dh} ÷ {nz}. విస్తరణ: {E}.","o.t3":"మినహాయించిన విలువలు: x ≠ {X} (ఏ హారమూ 0 కాకూడదు, ÷ లో g కూడా 0 కాకూడదు). ఫలితం నిలువు అనంతస్పర్శులు: {V}.","o.t3h":"మినహాయించిన విలువలు: x ≠ {X}. ఒక కారణాంకం రద్దయింది, కాబట్టి x = {H} రంధ్రం, అనంతస్పర్శి కాదు: సూక్ష్మీకరించిన సూత్రానికి అక్కడ విలువ ఉంది, అసలు సమాసానికి లేదు.","o.t4":"అడగండి: అకరణీయ సమాసాలు అకరణీయ సంఖ్యల లాంటివేనా? (అవును: + − × ÷ కింద సంవృతం, సున్నాతో భాగహారం తప్ప, భిన్నాల లాగే.)","o.q1":"బోర్డుపై: f(x) = {f}, g(x) = {g}. f {op} g ని ఒకే సూక్ష్మ అకరణీయ సమాసంగా రాసి, మినహాయించిన విలువలు చెప్పండి.","o.s.add":"ఉమ్మడి హారం {d}: ప్రతి లవాన్ని మరో హారంతో గుణించండి","o.s.mul":"లవాలను, హారాలను గుణించండి","o.s.div":"వ్యుత్క్రమం {g} తో గుణించండి","o.s.h":"ఉమ్మడి కారణాంకం రద్దు; x ≠ {X} (x = {H} వద్ద రంధ్రం)","o.s.x":"x ≠ {X}","und.op":"అకరణీయ సమాసాలు","c.simp":"సూక్ష్మ రూపం","c.closed":"బహుపది ÷ బహుపది: ఇంకా అకరణీయమే",
  "name":"అకరణీయ ప్రమేయాలు: అనంతస్పర్శులు, రంధ్రాలు, అంత్య ప్రవర్తన",
  "fsub":"లవం = 0 వద్ద శూన్యాలు; హారం = 0 వద్ద నిలువు అనంతస్పర్శులు; రద్దయ్యే కారణాంకం రంధ్రం వదులుతుంది; పరిమాణాలు అంత్య ప్రవర్తనను నిర్ణయిస్తాయి",
  "idea":"అకరణీయ ప్రమేయం అంటే ఒక బహుపదిని మరో బహుపదితో భాగించడం. రెండింటినీ కారణాంకాలుగా విడదీయండి: రద్దయ్యే కారణాంకం రంధ్రం వదులుతుంది, హారం మిగిలిన శూన్యాలు నిలువు అనంతస్పర్శులు ఇస్తాయి, పరిమాణాల పోలిక x → ±∞ అయినప్పుడు రేఖాచిత్రం ఎటు వెళ్తుందో చెబుతుంది.",
  "p.a":"a: ప్రధాన గుణకం","p.z":"z: లవం శూన్యం","p.p":"p: హారం శూన్యం","p.h":"h: రద్దయిన కారణాంకం","p.m":"ఆకారం",
  "ex.cost":"👕 ఒక్కో టీ-షర్టు సగటు ఖర్చు","ex.lens":"🔍 కటకం: ప్రతిబింబ దూరం","ex.mix":"🧃 రసం మిశ్రమ గాఢత","ex.taps":"🚰 రెండు కుళాయిలు ట్యాంకు నింపడం","ex.ramp":"⛰️ వాలు అనంతస్పర్శి ర్యాంపు",
  "v.zero":"శూన్యాలు","v.va":"నిలువు అనంతస్పర్శులు","v.hole":"రంధ్రాలు","v.end":"అంత్య ప్రవర్తన",
  "t1":"శూన్యాలు: x = {Z}. నిలువు అనంతస్పర్శులు: x = {V}. రంధ్రాలు: {O}. (x − h) ÷ (x − h) రద్దయిన చోట రంధ్రం ఉంటుంది: రేఖాచిత్రంలో ఒక బిందువు ఉండదు.",
  "t2.0":"లవం, హారం పరిమాణం సమానం, కాబట్టి x → ±∞ అయినప్పుడు f(x) → a = {a}: క్షితిజ అనంతస్పర్శి {E}. సరిచూడండి: f({X}) = {F}.",
  "t2.1":"హారం పరిమాణం ఎక్కువ, కాబట్టి x → ±∞ అయినప్పుడు f(x) → 0 ({E}). వర్గ కారణాంకం (x − {p})² ఎప్పుడూ ఋణం కాదు, కాబట్టి x = {p} కి రెండు వైపులా f గుర్తు ఒకటే. సరిచూడండి: f({X}) = {F}.",
  "t2.2":"లవం పరిమాణం ఒకటి ఎక్కువ: దీర్ఘ భాగహారం f(x) = (రేఖ) + శేషం ÷ (x − {p}) ఇస్తుంది. శేష భాగం → 0, కాబట్టి వాలు అనంతస్పర్శి {E}. x = {z} వద్ద ద్వి శూన్యం అక్షాన్ని తాకుతుంది మాత్రమే. సరిచూడండి: f({X}) = {F}.",
  "t2.none":"ఇక్కడ హారం కారణాంకం పూర్తిగా రద్దయింది: నిలువు అనంతస్పర్శి లేదు, రంధ్రం మాత్రమే. x → ±∞ అయినప్పుడు f(x), {E} ని అనుసరిస్తుంది. సరిచూడండి: f({X}) = {F}.",
  "t3":"గుర్తుల పట్టిక: గుర్తు శూన్యం లేదా అనంతస్పర్శి వద్ద మాత్రమే మారగలదు. ఇక్కడ f(x) ≥ 0 అయ్యేది {S} పై. అడగండి: అనంతస్పర్శి సమాధానంలో ఎప్పుడూ ఎందుకు ఉండదు?",
  "t4.cost":"కథ: క్లబ్ టీ-షర్టులు ముద్రించడానికి స్థిర రుసుము, ప్రతి షర్టుకు ఖర్చు ఉంటాయి. సగటు ఖర్చు = (స్థిర + ఒక్కో షర్టు × x) ÷ x: ఇది ఒక్కో షర్టు ఖర్చు (క్షితిజ అనంతస్పర్శి) వైపు తగ్గుతుంది కానీ ఎప్పుడూ చేరదు.",
  "t4.lens":"కథ: నాభ్యంతరం f ఉన్న కుంభాకార కటకానికి ప్రతిబింబ దూరం v = fu ÷ (u − f). వస్తువు నాభికి దగ్గరైతే (u → f) ప్రతిబింబం అనంతానికి పోతుంది: నిలువు అనంతస్పర్శి. దూర వస్తువులు v → f వద్ద ఏర్పడతాయి.",
  "t4.mix":"కథ: రసం, నీళ్లు ఉన్న జగ్గులో x కప్పుల రసం పోయండి. గాఢత = రసం ÷ మొత్తం, ఇది స్వచ్ఛ రసం (y → 1) వైపు వెళ్లే అకరణీయ ప్రమేయం, కానీ ఎప్పుడూ చేరదు.",
  "t4.taps":"కథ: ఒంటరిగా 4 గంటలు, x గంటల్లో ట్యాంకు నింపే రెండు కుళాయిలు కలిసి 4x ÷ (x + 4) గంటలు తీసుకుంటాయి. x → 0 అయితే ఈ సమయం 0 వైపు, x → ∞ అయితే 4 గంటల వైపు వెళ్తుంది: చాలా నెమ్మదిగా ఉండే రెండో కుళాయి దాదాపు సాయపడదు.",
  "t4.ramp":"కథ: లవం పరిమాణం ఒకటి ఎక్కువైతే రేఖాచిత్రం దూర చివర్లు ఒక వాలు రేఖను, ర్యాంపులా, అనుసరిస్తాయి. పెద్ద x ప్రవర్తనను త్వరగా అంచనా వేయడానికి ఇంజనీర్లు వాలు అనంతస్పర్శిని వాడతారు.",
  "t5":"అనంతం వద్ద అవధి: లవం, హారాలను హారంలోని x యొక్క అత్యధిక ఘాతంతో భాగించండి. 3/x, 5/x² లాంటి పదాలు → 0, మిగిలేదే అవధి.",
  "t6":"అకరణీయ సమాసాలను భిన్నాల్లాగే కూడవచ్చు, తీసివేయవచ్చు, గుణించవచ్చు, భాగించవచ్చు (సామాన్య హారం, కారణాంకాలు, రద్దు), ఫలితం మళ్లీ అకరణీయమే. ఏ హారాన్నైనా సున్నా చేసే x విలువలను రాయండి: అవి ఎప్పుడూ మినహాయింపే.",
  "q1":"బోర్డుపై: f(x) = {f}. రంధ్రాలు, నిలువు అనంతస్పర్శులు, శూన్యాలు, అంత్య ప్రవర్తన కనుగొనండి.",
  "s1a":"కారణాంకాలుగా విడదీసి ఉమ్మడివి రద్దు చేయండి: రంధ్రాలు {O} వద్ద.",
  "s1b":"మిగిలిన హారం = 0 → నిలువు అనంతస్పర్శులు x = {V}; మిగిలిన లవం = 0 → శూన్యాలు x = {Z}.",
  "s1c.0":"హారం పరిమాణం ఎక్కువ → {E}.","s1c.1":"సమాన పరిమాణం → ప్రధాన గుణకాల నిష్పత్తి: {E}.","s1c.2":"లవం పరిమాణం ఒకటి ఎక్కువ → భాగించండి: వాలు అనంతస్పర్శి {E}.",
  "q2":"x → ∞ అయినప్పుడు ({a}x² + {b}x) ÷ ({c}x² + {d}) అవధిని కనుగొనండి.",
  "q3":"f(x) = (x² − {kk}) ÷ (x² {s}x {km}) కి రంధ్రం, నిలువు అనంతస్పర్శి, క్షితిజ అనంతస్పర్శి కనుగొనండి.",
  "s3b":"(x − {k}) రద్దు: రంధ్రం x = {k}, y = {y} వద్ద.","s3c":"హారం శూన్యం x = {m} → నిలువు అనంతస్పర్శి; సమాన పరిమాణం → y = 1.",
  "q4":"గుర్తుల పట్టికతో (x {z}) ÷ (x {p}) ≥ 0 సాధించండి.",
  "s4a":"సందిగ్ధ బిందువులు: శూన్యం x = {z} (చేర్చాలి), అనంతస్పర్శి x = {p} (ఎప్పుడూ చేర్చకూడదు).","s4c":"+ అంతరాలు తీసుకోండి, శూన్యం చేర్చండి, x = {p} మినహాయించండి.",
  "q5":"1/(x − {k}) + 1/(x + {k}) ని కూడి సూక్ష్మీకరించండి.",
  "q6":"f(x) = (x² {b}x {c}) ÷ (x − {d}) వాలు అనంతస్పర్శిని కనుగొనండి.","s6c":"x → ±∞ అయినప్పుడు శేష భాగం → 0.",
  "c.sign":"f(x) గుర్తు",
  "und.0":"సమాన పరిమాణం","und.1":"హారం పరిమాణం ఎక్కువ","und.2":"వాలు అనంతస్పర్శి","und.h":"అదనపు రద్దు కారణాంకం, రేఖాచిత్రానికి దూరంగా"
 },
 ta:{
   "sw.none":"எதுவும் இல்லை","sw.or":"{a} அல்லது {b}","sw.ex_cost":"அதிக டி-சட்டைகளை அச்சிடும்போது ஒரு டி-சட்டையின் சராசரிச் செலவு குறைகிறது.","sw.ex_lens":"ஒரு வில்லை பிம்பத்தை உருவாக்குகிறது; பிம்பம் எவ்வளவு தொலைவில் உருவாகிறது என்பது பொருள் எங்கே உள்ளது என்பதைப் பொறுத்தது.","sw.ex_mix":"நீர்த்த சாறு உள்ள குடுவையில் சாறு ஊற்றினால் பானம் எவ்வளவு அடர்த்தி என்பது மாறுகிறது.","sw.ex_taps":"இரண்டு குழாய்கள் சேர்ந்து தொட்டியை நிரப்பினால், எந்த ஒன்றும் தனியாக நிரப்புவதை விடக் குறைந்த நேரம் ஆகும்.","sw.ex_ramp":"சில வரைபடங்கள் இறுதியில் ஒரு சாய்ந்த கோட்டைப் பின்பற்றுகின்றன, சரிவுப் பாதை போல.","sw.idea":"<b>விகிதமுறு சார்பு</b> என்பது சூத்திரங்களின் பின்னம். மேல்பகுதி 0 ஆகும் இடத்தில் மதிப்பும் 0 (ஒரு <b>பூச்சியம்</b>). கீழ்ப்பகுதி 0 ஆகும் இடத்தில் வகுக்க முடியாது: வரைபடம் ஒரு புள்ளிக்கோட்டின் (<b>தொலைத்தொடுகோடு</b>) அருகே பாய்ந்து செல்கிறது.","sw.op0":"f(x) = {fs}, g(x) = {gs}. சாதாரணப் பின்னங்களைப் போலவே கூட்டு: f {o} g = <b>{res}</b>. விடை இப்போதும் ஒரு சூத்திரத்தின் மேல் இன்னொரு சூத்திரமே.","sw.op1":"f(x) = {fs}, g(x) = {gs}. சாதாரணப் பின்னங்களைப் போலவே கழி: f {o} g = <b>{res}</b>. விடை இப்போதும் ஒரு சூத்திரத்தின் மேல் இன்னொரு சூத்திரமே.","sw.op2":"f(x) = {fs}, g(x) = {gs}. சாதாரணப் பின்னங்களைப் போலவே பெருக்கு: f {o} g = <b>{res}</b>. விடை இப்போதும் ஒரு சூத்திரத்தின் மேல் இன்னொரு சூத்திரமே.","sw.op3":"f(x) = {fs}, g(x) = {gs}. சாதாரணப் பின்னங்களைப் போலவே வகு: f {o} g = <b>{res}</b>. விடை இப்போதும் ஒரு சூத்திரத்தின் மேல் இன்னொரு சூத்திரமே.","sw.never":"x ஒருபோதும் {x} ஆக இருக்க முடியாது, ஏனெனில் அப்போது ஒரு கீழ்ப்பகுதி 0 ஆகும்.","sw.holeOp":"x = {h} இல் ஒரு காரணி நீங்குகிறது, தொலைத்தொடுகோட்டுக்குப் பதிலாக ஒரு <b>துளை</b> (விடுபட்ட ஒரு புள்ளி) மிஞ்சுகிறது.","sw.asy":"தொலைத்தொடுகோடுகள்: x = {v}.","sw.tryOp":"செய்து பார்: வேறு செயலைத் தேர்ந்தெடு. ஒவ்வொரு விடையும் மீண்டும் சூத்திரங்களின் பின்னமே.","sw.f1":"f(x) = {f}: ஒரு சூத்திரத்தை இன்னொன்றால் வகுத்தல். பூச்சியங்கள் (மேல்பகுதி 0): x = {z}. தொலைத்தொடுகோடுகள் (கீழ்ப்பகுதி 0): x = {v}.","sw.hole1":"காரணி {fac} மேலும் கீழும் உள்ளது, எனவே அது நீங்கி {o} இல் ஒரு <b>துளை</b> (விடுபட்ட புள்ளி) விடுகிறது.","sw.end0":"மிகவும் இடப்பக்கமும் வலப்பக்கமும் வரைபடம் <b>y = 0</b> நோக்கித் தட்டையாகிறது: கீழ்ப்பகுதி மேல்பகுதியை விட வேகமாக வளர்கிறது.","sw.end1":"மிகவும் இடப்பக்கமும் வலப்பக்கமும் வரைபடம் <b>y = {a}</b> நோக்கித் தட்டையாகிறது: மேல்பகுதியும் கீழ்ப்பகுதியும் சம வேகத்தில் வளர்கின்றன.","sw.end2":"மிகவும் இடப்பக்கமும் வலப்பக்கமும் வரைபடம் சாய்ந்த கோடு <b>{e}</b> ஐப் பின்பற்றுகிறது: மேல்பகுதி வேகமாக வளர்கிறது.","sw.check":"சரிபார்: f({x}) ≈ {F}.","sw.tryP":"செய்து பார்: p ஐ நகர்த்து. புள்ளிக்கோட்டுத் தொலைத்தொடுகோடும் அதனுடன் நகர்கிறது.",
  "v.excl":"விலக்கப்பட்ட x","o.t1":"f(x) = {f}, g(x) = {g} விகிதமுறு கோவைகள். f {op} g = {R}: மீண்டும் பல்லுறுப்புக்கோவை ÷ பல்லுறுப்புக்கோவை, எனவே விகிதமுறு கோவைகள் {op} இன் கீழ் மூடியவை.","o.t2.add":"கூட்ட பொதுப் பகுதி {dp}{dh} எடுக்கவும்: ஒவ்வொரு தொகுதியையும் மற்றப் பகுதியால் பெருக்கி, தொகுதிகளைக் கூட்டுக. விரிவு: {E}.","o.t2.sub":"கழிக்க பொதுப் பகுதி {dp}{dh} எடுத்துத் தொகுதிகளைக் கழிக்கவும் (கழித்தல் குறி இரண்டாம் தொகுதி முழுவதற்கும்). விரிவு: {E}.","o.t2.mul":"பெருக்க தொகுதிகளையும் பகுதிகளையும் பெருக்கி, பொதுக் காரணிகளை நீக்குக. விரிவு: {E}.","o.t2.div":"வகுக்க g இன் தலைகீழியால் பெருக்குக: {g} ஐத் திருப்பினால் {dh} ÷ {nz}. விரிவு: {E}.","o.t3":"விலக்கப்பட்ட மதிப்புகள்: x ≠ {X} (எந்தப் பகுதியும் 0 ஆகக்கூடாது, ÷ இல் g உம் 0 ஆகக்கூடாது). விடையின் நிலைத் தொலைத்தொடுகோடுகள்: {V}.","o.t3h":"விலக்கப்பட்ட மதிப்புகள்: x ≠ {X}. ஒரு காரணி நீங்கியது, எனவே x = {H} ஒரு துளை, தொலைத்தொடுகோடு அல்ல: சுருக்கிய சூத்திரத்துக்கு அங்கு மதிப்பு உண்டு, மூலக் கோவைக்கு இல்லை.","o.t4":"கேளுங்கள்: விகிதமுறு கோவைகள் விகிதமுறு எண்களைப் போன்றவையா? (ஆம்: + − × ÷ இன் கீழ் மூடியவை, பூஜ்ஜியத்தால் வகுத்தல் தவிர, பின்னங்களைப் போலவே.)","o.q1":"பலகையில்: f(x) = {f}, g(x) = {g}. f {op} g ஐ ஒரே சுருக்கிய விகிதமுறு கோவையாக எழுதி, விலக்கப்பட்ட மதிப்புகளைக் கூறுக.","o.s.add":"பொதுப் பகுதி {d}: ஒவ்வொரு தொகுதியையும் மற்றப் பகுதியால் பெருக்குக","o.s.mul":"தொகுதிகளையும் பகுதிகளையும் பெருக்குக","o.s.div":"தலைகீழி {g} ஆல் பெருக்குக","o.s.h":"பொதுக் காரணியை நீக்குக; x ≠ {X} (x = {H} இல் துளை)","o.s.x":"x ≠ {X}","und.op":"விகிதமுறு கோவைகள்","c.simp":"சுருக்கியது","c.closed":"பல்லுறுப்புக்கோவை ÷ பல்லுறுப்புக்கோவை: இன்னும் விகிதமுறு",
  "name":"விகிதமுறு சார்புகள்: தொலைத்தொடுகோடுகள், துளைகள், முடிவு நடத்தை",
  "fsub":"தொகுதி = 0 இல் பூச்சியங்கள்; பகுதி = 0 இல் நிலைக்குத்து தொலைத்தொடுகோடுகள்; நீங்கும் காரணி துளையை விடுகிறது; படிகள் முடிவு நடத்தையைத் தீர்மானிக்கின்றன",
  "idea":"விகிதமுறு சார்பு என்பது ஒரு பல்லுறுப்புக்கோவையை மற்றொன்றால் வகுப்பது. இரண்டையும் காரணிப்படுத்துக: நீங்கும் காரணி துளையை விடுகிறது, பகுதியின் மற்ற பூச்சியங்கள் நிலைக்குத்து தொலைத்தொடுகோடுகளைத் தருகின்றன, படிகளை ஒப்பிட்டால் x → ±∞ ஆகும்போது வரைபடம் எங்கே செல்கிறது என்று தெரியும்.",
  "p.a":"a: முதன்மைக் கெழு","p.z":"z: தொகுதியின் பூச்சியம்","p.p":"p: பகுதியின் பூச்சியம்","p.h":"h: நீங்கிய காரணி","p.m":"வடிவம்",
  "ex.cost":"👕 ஒரு சட்டைக்கான சராசரி செலவு","ex.lens":"🔍 வில்லை: பிம்ப தூரம்","ex.mix":"🧃 பழச்சாறு கலவையின் செறிவு","ex.taps":"🚰 இரு குழாய்கள் தொட்டியை நிரப்புதல்","ex.ramp":"⛰️ சாய்வு தொலைத்தொடுகோடு சரிவு",
  "v.zero":"பூச்சியங்கள்","v.va":"நிலைக்குத்து தொலைத்தொடுகோடுகள்","v.hole":"துளைகள்","v.end":"முடிவு நடத்தை",
  "t1":"பூச்சியங்கள்: x = {Z}. நிலைக்குத்து தொலைத்தொடுகோடுகள்: x = {V}. துளைகள்: {O}. (x − h) ÷ (x − h) நீங்கிய இடத்தில் துளை: வரைபடத்தில் ஒரு புள்ளி இல்லை.",
  "t2.0":"தொகுதிக்கும் பகுதிக்கும் ஒரே படி, எனவே x → ±∞ ஆகும்போது f(x) → a = {a}: கிடைமட்ட தொலைத்தொடுகோடு {E}. சரிபார்: f({X}) = {F}.",
  "t2.1":"பகுதியின் படி அதிகம், எனவே x → ±∞ ஆகும்போது f(x) → 0 ({E}). வர்கக் காரணி (x − {p})² ஒருபோதும் குறையல்ல, எனவே x = {p} இன் இருபுறமும் f க்கு ஒரே குறி. சரிபார்: f({X}) = {F}.",
  "t2.2":"தொகுதியின் படி ஒன்று அதிகம்: நீள் வகுத்தல் f(x) = (கோடு) + மீதி ÷ (x − {p}) தருகிறது. மீதிப் பகுதி → 0, எனவே சாய்வு தொலைத்தொடுகோடு {E}. x = {z} இல் இரட்டைப் பூச்சியம் அச்சைத் தொடுகிறது மட்டுமே. சரிபார்: f({X}) = {F}.",
  "t2.none":"இங்கே பகுதியின் காரணி முழுவதும் நீங்கியது: நிலைக்குத்து தொலைத்தொடுகோடு இல்லை, துளை மட்டுமே. x → ±∞ ஆகும்போது f(x), {E} ஐப் பின்பற்றுகிறது. சரிபார்: f({X}) = {F}.",
  "t3":"குறி அட்டவணை: குறி பூச்சியத்திலோ தொலைத்தொடுகோட்டிலோ மட்டுமே மாற முடியும். இங்கே f(x) ≥ 0 ஆவது {S} இல். கேளுங்கள்: தொலைத்தொடுகோடு ஏன் விடையில் ஒருபோதும் சேராது?",
  "t4.cost":"கதை: மன்றச் சட்டைகள் அச்சிட ஒரு நிலையான கட்டணமும் ஒவ்வொரு சட்டைக்கும் செலவும் உண்டு. சராசரி செலவு = (நிலையான + ஒரு சட்டை × x) ÷ x: இது ஒரு சட்டைச் செலவை (கிடைமட்ட தொலைத்தொடுகோடு) நோக்கிக் குறைகிறது, ஆனால் ஒருபோதும் அடையாது.",
  "t4.lens":"கதை: குவியத் தூரம் f உள்ள குவி வில்லைக்கு பிம்ப தூரம் v = fu ÷ (u − f). பொருள் குவியத்தை நெருங்கினால் (u → f) பிம்பம் முடிவிலிக்கு ஓடுகிறது: நிலைக்குத்து தொலைத்தொடுகோடு. தொலைவுப் பொருள்கள் v → f இல் குவிகின்றன.",
  "t4.mix":"கதை: பழச்சாறும் நீரும் உள்ள குடுவையில் x கோப்பை பழச்சாறு ஊற்றுக. செறிவு = சாறு ÷ மொத்தம், இது தூய சாற்றை (y → 1) நோக்கிச் செல்லும் விகிதமுறு சார்பு, ஆனால் ஒருபோதும் அடையாது.",
  "t4.taps":"கதை: தனியாக 4 மணி நேரத்திலும் x மணி நேரத்திலும் தொட்டியை நிரப்பும் இரு குழாய்கள் சேர்ந்து 4x ÷ (x + 4) மணி நேரம் எடுக்கின்றன. x → 0 எனில் இந்நேரம் 0 நோக்கியும், x → ∞ எனில் 4 மணி நேரம் நோக்கியும் செல்கிறது: மிக மெதுவான இரண்டாம் குழாய் கிட்டத்தட்ட உதவாது.",
  "t4.ramp":"கதை: தொகுதியின் படி ஒன்று அதிகமானால் வரைபடத்தின் தொலை முனைகள் ஒரு சாய்ந்த கோட்டை, சரிவு போல, பின்பற்றுகின்றன. பெரிய x இன் நடத்தையை விரைவாக மதிப்பிட பொறியாளர்கள் சாய்வு தொலைத்தொடுகோட்டைப் பயன்படுத்துகின்றனர்.",
  "t5":"முடிவிலியில் எல்லை: தொகுதியையும் பகுதியையும் பகுதியில் உள்ள x இன் மிக உயர்ந்த அடுக்கால் வகுக்கவும். 3/x, 5/x² போன்ற உறுப்புகள் → 0, மீதமுள்ளதே எல்லை.",
  "t6":"விகிதமுறு கோவைகளைப் பின்னங்கள் போலவே கூட்டலாம், கழிக்கலாம், பெருக்கலாம், வகுக்கலாம் (பொதுப் பகுதி, காரணிப்படுத்தல், நீக்கல்), விடை மீண்டும் விகிதமுறுவே. எந்தப் பகுதியையும் பூச்சியமாக்கும் x மதிப்புகளைக் குறிக்கவும்: அவை விலக்கப்பட்டவையே.",
  "q1":"பலகையில்: f(x) = {f}. துளைகள், நிலைக்குத்து தொலைத்தொடுகோடுகள், பூச்சியங்கள், முடிவு நடத்தை காண்க.",
  "s1a":"காரணிப்படுத்திப் பொதுக் காரணிகளை நீக்குக: துளைகள் {O} இல்.",
  "s1b":"மீதமுள்ள பகுதி = 0 → நிலைக்குத்து தொலைத்தொடுகோடுகள் x = {V}; மீதமுள்ள தொகுதி = 0 → பூச்சியங்கள் x = {Z}.",
  "s1c.0":"பகுதியின் படி அதிகம் → {E}.","s1c.1":"ஒரே படி → முதன்மைக் கெழுக்களின் விகிதம்: {E}.","s1c.2":"தொகுதியின் படி ஒன்று அதிகம் → வகுக்க: சாய்வு தொலைத்தொடுகோடு {E}.",
  "q2":"x → ∞ ஆகும்போது ({a}x² + {b}x) ÷ ({c}x² + {d}) இன் எல்லை காண்க.",
  "q3":"f(x) = (x² − {kk}) ÷ (x² {s}x {km}) க்கு துளை, நிலைக்குத்து தொலைத்தொடுகோடு, கிடைமட்ட தொலைத்தொடுகோடு காண்க.",
  "s3b":"(x − {k}) ஐ நீக்குக: துளை x = {k}, y = {y} இல்.","s3c":"பகுதியின் பூச்சியம் x = {m} → நிலைக்குத்து தொலைத்தொடுகோடு; ஒரே படி → y = 1.",
  "q4":"குறி அட்டவணை மூலம் (x {z}) ÷ (x {p}) ≥ 0 ஐத் தீர்க்க.",
  "s4a":"மாறுநிலைப் புள்ளிகள்: பூச்சியம் x = {z} (சேர்க்கலாம்), தொலைத்தொடுகோடு x = {p} (ஒருபோதும் சேராது).","s4c":"+ இடைவெளிகளை எடு, பூச்சியத்தைச் சேர், x = {p} ஐ விலக்கு.",
  "q5":"1/(x − {k}) + 1/(x + {k}) ஐக் கூட்டிச் சுருக்குக.",
  "q6":"f(x) = (x² {b}x {c}) ÷ (x − {d}) இன் சாய்வு தொலைத்தொடுகோட்டைக் காண்க.","s6c":"x → ±∞ ஆகும்போது மீதிப் பகுதி → 0.",
  "c.sign":"f(x) இன் குறி",
  "und.0":"ஒரே படி","und.1":"பகுதியின் படி அதிகம்","und.2":"சாய்வு தொலைத்தொடுகோடு","und.h":"கூடுதல் நீங்கிய காரணி, வரைபடத்துக்கு வெளியே"
 },
 kn:{
   "sw.none":"ಯಾವುದೂ ಇಲ್ಲ","sw.or":"{a} ಅಥವಾ {b}","sw.ex_cost":"ಹೆಚ್ಚು ಟೀ-ಶರ್ಟ್ ಮುದ್ರಿಸಿದಂತೆ ಒಂದು ಟೀ-ಶರ್ಟ್‌ನ ಸರಾಸರಿ ವೆಚ್ಚ ಇಳಿಯುತ್ತದೆ.","sw.ex_lens":"ಮಸೂರ ಪ್ರತಿಬಿಂಬವನ್ನು ಮಾಡುತ್ತದೆ; ಪ್ರತಿಬಿಂಬ ಎಷ್ಟು ದೂರದಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ ಎಂಬುದು ವಸ್ತು ಎಲ್ಲಿದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ.","sw.ex_mix":"ನೀರು ಸೇರಿದ ರಸದ ಜಗ್ಗಿಗೆ ರಸ ಸುರಿದರೆ ಪಾನೀಯ ಎಷ್ಟು ಗಾಢ ಎಂಬುದು ಬದಲಾಗುತ್ತದೆ.","sw.ex_taps":"ಎರಡು ನಲ್ಲಿಗಳು ಒಟ್ಟಿಗೆ ಟ್ಯಾಂಕ್ ತುಂಬಿಸಿದರೆ, ಯಾವುದೇ ಒಂದು ಒಂಟಿಯಾಗಿ ತುಂಬಿಸುವುದಕ್ಕಿಂತ ಕಡಿಮೆ ಸಮಯ ಹಿಡಿಯುತ್ತದೆ.","sw.ex_ramp":"ಕೆಲವು ನಕ್ಷೆಗಳು ಕೊನೆಗೆ ಒಂದು ಓರೆ ರೇಖೆಯನ್ನು ಅನುಸರಿಸುತ್ತವೆ, ಇಳಿಜಾರಿನಂತೆ.","sw.idea":"<b>ಭಾಗಲಬ್ಧ ಫಲನ</b> ಎಂದರೆ ಸೂತ್ರಗಳ ಭಿನ್ನರಾಶಿ. ಮೇಲ್ಭಾಗ 0 ಆಗುವಲ್ಲಿ ಮೌಲ್ಯವೂ 0 (ಒಂದು <b>ಶೂನ್ಯ</b>). ಕೆಳಭಾಗ 0 ಆಗುವಲ್ಲಿ ಭಾಗಿಸಲಾಗದು: ನಕ್ಷೆ ಒಂದು ಚುಕ್ಕೆ ರೇಖೆಯ (<b>ಅನಂತಸ್ಪರ್ಶಿ</b>) ಪಕ್ಕ ಚಿಮ್ಮಿ ಹೋಗುತ್ತದೆ.","sw.op0":"f(x) = {fs} ಮತ್ತು g(x) = {gs}. ಸಾಮಾನ್ಯ ಭಿನ್ನರಾಶಿಗಳಂತೆಯೇ ಕೂಡಿಸು: f {o} g = <b>{res}</b>. ಉತ್ತರ ಈಗಲೂ ಒಂದು ಸೂತ್ರದ ಮೇಲೆ ಇನ್ನೊಂದು ಸೂತ್ರ.","sw.op1":"f(x) = {fs} ಮತ್ತು g(x) = {gs}. ಸಾಮಾನ್ಯ ಭಿನ್ನರಾಶಿಗಳಂತೆಯೇ ಕಳೆ: f {o} g = <b>{res}</b>. ಉತ್ತರ ಈಗಲೂ ಒಂದು ಸೂತ್ರದ ಮೇಲೆ ಇನ್ನೊಂದು ಸೂತ್ರ.","sw.op2":"f(x) = {fs} ಮತ್ತು g(x) = {gs}. ಸಾಮಾನ್ಯ ಭಿನ್ನರಾಶಿಗಳಂತೆಯೇ ಗುಣಿಸು: f {o} g = <b>{res}</b>. ಉತ್ತರ ಈಗಲೂ ಒಂದು ಸೂತ್ರದ ಮೇಲೆ ಇನ್ನೊಂದು ಸೂತ್ರ.","sw.op3":"f(x) = {fs} ಮತ್ತು g(x) = {gs}. ಸಾಮಾನ್ಯ ಭಿನ್ನರಾಶಿಗಳಂತೆಯೇ ಭಾಗಿಸು: f {o} g = <b>{res}</b>. ಉತ್ತರ ಈಗಲೂ ಒಂದು ಸೂತ್ರದ ಮೇಲೆ ಇನ್ನೊಂದು ಸೂತ್ರ.","sw.never":"x ಎಂದಿಗೂ {x} ಆಗಲಾರದು, ಏಕೆಂದರೆ ಆಗ ಒಂದು ಕೆಳಭಾಗ 0 ಆಗುತ್ತದೆ.","sw.holeOp":"x = {h} ಯಲ್ಲಿ ಒಂದು ಅಪವರ್ತನ ರದ್ದಾಗುತ್ತದೆ, ಅನಂತಸ್ಪರ್ಶಿಯ ಬದಲು ಒಂದು <b>ರಂಧ್ರ</b> (ಕಾಣೆಯಾದ ಒಂದು ಬಿಂದು) ಉಳಿಯುತ್ತದೆ.","sw.asy":"ಅನಂತಸ್ಪರ್ಶಿಗಳು: x = {v}.","sw.tryOp":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ಕ್ರಿಯೆ ಆರಿಸು. ಪ್ರತಿ ಉತ್ತರವೂ ಮತ್ತೆ ಸೂತ್ರಗಳ ಭಿನ್ನರಾಶಿ.","sw.f1":"f(x) = {f}: ಒಂದು ಸೂತ್ರವನ್ನು ಇನ್ನೊಂದರಿಂದ ಭಾಗಿಸುವುದು. ಶೂನ್ಯಗಳು (ಮೇಲ್ಭಾಗ 0): x = {z}. ಅನಂತಸ್ಪರ್ಶಿಗಳು (ಕೆಳಭಾಗ 0): x = {v}.","sw.hole1":"ಅಪವರ್ತನ {fac} ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಎರಡರಲ್ಲೂ ಇದೆ, ಆದ್ದರಿಂದ ಅದು ರದ್ದಾಗಿ {o} ಯಲ್ಲಿ ಒಂದು <b>ರಂಧ್ರ</b> (ಕಾಣೆಯಾದ ಬಿಂದು) ಬಿಡುತ್ತದೆ.","sw.end0":"ತುಂಬಾ ಎಡಕ್ಕೆ ಮತ್ತು ಬಲಕ್ಕೆ ನಕ್ಷೆ <b>y = 0</b> ಕಡೆಗೆ ಚಪ್ಪಟೆಯಾಗುತ್ತದೆ: ಕೆಳಭಾಗ ಮೇಲ್ಭಾಗಕ್ಕಿಂತ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.end1":"ತುಂಬಾ ಎಡಕ್ಕೆ ಮತ್ತು ಬಲಕ್ಕೆ ನಕ್ಷೆ <b>y = {a}</b> ಕಡೆಗೆ ಚಪ್ಪಟೆಯಾಗುತ್ತದೆ: ಮೇಲ್ಭಾಗ ಮತ್ತು ಕೆಳಭಾಗ ಸಮಾನ ವೇಗದಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ.","sw.end2":"ತುಂಬಾ ಎಡಕ್ಕೆ ಮತ್ತು ಬಲಕ್ಕೆ ನಕ್ಷೆ ಓರೆ ರೇಖೆ <b>{e}</b> ಅನ್ನು ಅನುಸರಿಸುತ್ತದೆ: ಮೇಲ್ಭಾಗ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.check":"ಪರಿಶೀಲಿಸು: f({x}) ≈ {F}.","sw.tryP":"ಮಾಡಿ ನೋಡು: p ಸರಿಸು. ಚುಕ್ಕೆ ಅನಂತಸ್ಪರ್ಶಿಯೂ ಅದರೊಂದಿಗೆ ಸರಿಯುತ್ತದೆ.",
  "v.excl":"ಹೊರಗಿಟ್ಟ x","o.t1":"f(x) = {f} ಮತ್ತು g(x) = {g} ಭಾಗಲಬ್ಧ. f {op} g = {R}: ಮತ್ತೆ ಬಹುಪದಿ ÷ ಬಹುಪದಿ, ಆದ್ದರಿಂದ ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳು {op} ಅಡಿಯಲ್ಲಿ ಸಂವೃತ.","o.t2.add":"ಕೂಡಿಸಲು ಸಾಮಾನ್ಯ ಛೇದ {dp}{dh} ತೆಗೆದುಕೊಳ್ಳಿ: ಪ್ರತಿ ಅಂಶವನ್ನು ಇನ್ನೊಂದು ಛೇದದಿಂದ ಗುಣಿಸಿ, ಅಂಶಗಳನ್ನು ಕೂಡಿಸಿ. ವಿಸ್ತರಣೆ: {E}.","o.t2.sub":"ಕಳೆಯಲು ಸಾಮಾನ್ಯ ಛೇದ {dp}{dh} ತೆಗೆದುಕೊಂಡು ಅಂಶಗಳನ್ನು ಕಳೆಯಿರಿ (ಋಣ ಚಿಹ್ನೆ ಎರಡನೇ ಅಂಶ ಪೂರ್ತಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ). ವಿಸ್ತರಣೆ: {E}.","o.t2.mul":"ಗುಣಿಸಲು ಅಂಶಗಳನ್ನು ಮತ್ತು ಛೇದಗಳನ್ನು ಗುಣಿಸಿ, ಸಾಮಾನ್ಯ ಅಪವರ್ತನಗಳನ್ನು ರದ್ದುಮಾಡಿ. ವಿಸ್ತರಣೆ: {E}.","o.t2.div":"ಭಾಗಿಸಲು g ಯ ವ್ಯುತ್ಕ್ರಮದಿಂದ ಗುಣಿಸಿ: {g} ತಿರುಗಿಸಿದರೆ {dh} ÷ {nz}. ವಿಸ್ತರಣೆ: {E}.","o.t3":"ಹೊರಗಿಟ್ಟ ಮೌಲ್ಯಗಳು: x ≠ {X} (ಯಾವ ಛೇದವೂ 0 ಆಗಬಾರದು, ÷ ನಲ್ಲಿ g ಕೂಡ 0 ಆಗಬಾರದು). ಫಲಿತಾಂಶದ ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು: {V}.","o.t3h":"ಹೊರಗಿಟ್ಟ ಮೌಲ್ಯಗಳು: x ≠ {X}. ಒಂದು ಅಪವರ್ತನ ರದ್ದಾಯಿತು, ಆದ್ದರಿಂದ x = {H} ರಂಧ್ರ, ಅನಂತಸ್ಪರ್ಶಿ ಅಲ್ಲ: ಸರಳ ಸೂತ್ರಕ್ಕೆ ಅಲ್ಲಿ ಮೌಲ್ಯವಿದೆ, ಮೂಲ ಅಭಿವ್ಯಕ್ತಿಗೆ ಇಲ್ಲ.","o.t4":"ಕೇಳಿ: ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳಂತೆಯೇ? (ಹೌದು: + − × ÷ ಅಡಿಯಲ್ಲಿ ಸಂವೃತ, ಸೊನ್ನೆಯಿಂದ ಭಾಗಿಸುವುದನ್ನು ಬಿಟ್ಟು, ಭಿನ್ನರಾಶಿಗಳಂತೆಯೇ.)","o.q1":"ಫಲಕದಲ್ಲಿ: f(x) = {f}, g(x) = {g}. f {op} g ಅನ್ನು ಒಂದೇ ಸರಳ ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಯಾಗಿ ಬರೆದು ಹೊರಗಿಟ್ಟ ಮೌಲ್ಯಗಳನ್ನು ತಿಳಿಸಿ.","o.s.add":"ಸಾಮಾನ್ಯ ಛೇದ {d}: ಪ್ರತಿ ಅಂಶವನ್ನು ಇನ್ನೊಂದು ಛೇದದಿಂದ ಗುಣಿಸಿ","o.s.mul":"ಅಂಶಗಳನ್ನು ಮತ್ತು ಛೇದಗಳನ್ನು ಗುಣಿಸಿ","o.s.div":"ವ್ಯುತ್ಕ್ರಮ {g} ಯಿಂದ ಗುಣಿಸಿ","o.s.h":"ಸಾಮಾನ್ಯ ಅಪವರ್ತನ ರದ್ದು; x ≠ {X} (x = {H} ನಲ್ಲಿ ರಂಧ್ರ)","o.s.x":"x ≠ {X}","und.op":"ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳು","c.simp":"ಸರಳ ರೂಪ","c.closed":"ಬಹುಪದಿ ÷ ಬಹುಪದಿ: ಇನ್ನೂ ಭಾಗಲಬ್ಧ",
  "name":"ಭಾಗಲಬ್ಧ ಫಲನಗಳು: ಅನಂತಸ್ಪರ್ಶಿಗಳು, ರಂಧ್ರಗಳು, ಅಂತ್ಯ ವರ್ತನೆ",
  "fsub":"ಅಂಶ = 0 ಇರುವಲ್ಲಿ ಶೂನ್ಯಗಳು; ಛೇದ = 0 ಇರುವಲ್ಲಿ ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು; ರದ್ದಾಗುವ ಅಪವರ್ತನ ರಂಧ್ರ ಬಿಡುತ್ತದೆ; ಡಿಗ್ರಿಗಳು ಅಂತ್ಯ ವರ್ತನೆ ನಿರ್ಧರಿಸುತ್ತವೆ",
  "idea":"ಭಾಗಲಬ್ಧ ಫಲನ ಎಂದರೆ ಒಂದು ಬಹುಪದವನ್ನು ಇನ್ನೊಂದರಿಂದ ಭಾಗಿಸುವುದು. ಎರಡನ್ನೂ ಅಪವರ್ತಿಸಿ: ರದ್ದಾಗುವ ಅಪವರ್ತನ ರಂಧ್ರ ಬಿಡುತ್ತದೆ, ಛೇದದ ಉಳಿದ ಶೂನ್ಯಗಳು ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳನ್ನು ಕೊಡುತ್ತವೆ, ಡಿಗ್ರಿಗಳ ಹೋಲಿಕೆ x → ±∞ ಆದಾಗ ನಕ್ಷೆ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ ಎಂದು ತಿಳಿಸುತ್ತದೆ.",
  "p.a":"a: ಮುಖ್ಯ ಗುಣಾಂಕ","p.z":"z: ಅಂಶದ ಶೂನ್ಯ","p.p":"p: ಛೇದದ ಶೂನ್ಯ","p.h":"h: ರದ್ದಾದ ಅಪವರ್ತನ","p.m":"ಆಕಾರ",
  "ex.cost":"👕 ಪ್ರತಿ ಟೀ-ಶರ್ಟ್ ಸರಾಸರಿ ವೆಚ್ಚ","ex.lens":"🔍 ಮಸೂರ: ಪ್ರತಿಬಿಂಬ ದೂರ","ex.mix":"🧃 ಹಣ್ಣಿನ ರಸ ಮಿಶ್ರಣದ ಸಾಂದ್ರತೆ","ex.taps":"🚰 ಎರಡು ನಲ್ಲಿಗಳು ತೊಟ್ಟಿ ತುಂಬುವುದು","ex.ramp":"⛰️ ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ ಇಳಿಜಾರು",
  "v.zero":"ಶೂನ್ಯಗಳು","v.va":"ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು","v.hole":"ರಂಧ್ರಗಳು","v.end":"ಅಂತ್ಯ ವರ್ತನೆ",
  "t1":"ಶೂನ್ಯಗಳು: x = {Z}. ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು: x = {V}. ರಂಧ್ರಗಳು: {O}. (x − h) ÷ (x − h) ರದ್ದಾದಲ್ಲಿ ರಂಧ್ರ: ನಕ್ಷೆಯಲ್ಲಿ ಒಂದು ಬಿಂದು ಇರುವುದಿಲ್ಲ.",
  "t2.0":"ಅಂಶ ಮತ್ತು ಛೇದದ ಡಿಗ್ರಿ ಸಮ, ಆದ್ದರಿಂದ x → ±∞ ಆದಾಗ f(x) → a = {a}: ಅಡ್ಡ ಅನಂತಸ್ಪರ್ಶಿ {E}. ಪರಿಶೀಲಿಸಿ: f({X}) = {F}.",
  "t2.1":"ಛೇದದ ಡಿಗ್ರಿ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ x → ±∞ ಆದಾಗ f(x) → 0 ({E}). ವರ್ಗ ಅಪವರ್ತನ (x − {p})² ಎಂದೂ ಋಣವಲ್ಲ, ಆದ್ದರಿಂದ x = {p} ಯ ಎರಡೂ ಕಡೆ f ನ ಚಿಹ್ನೆ ಒಂದೇ. ಪರಿಶೀಲಿಸಿ: f({X}) = {F}.",
  "t2.2":"ಅಂಶದ ಡಿಗ್ರಿ ಒಂದು ಹೆಚ್ಚು: ದೀರ್ಘ ಭಾಗಾಕಾರ f(x) = (ರೇಖೆ) + ಶೇಷ ÷ (x − {p}) ಕೊಡುತ್ತದೆ. ಶೇಷ ಭಾಗ → 0, ಆದ್ದರಿಂದ ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ {E}. x = {z} ಯಲ್ಲಿ ದ್ವಿಶೂನ್ಯ ಅಕ್ಷವನ್ನು ಮುಟ್ಟುತ್ತದೆ ಮಾತ್ರ. ಪರಿಶೀಲಿಸಿ: f({X}) = {F}.",
  "t2.none":"ಇಲ್ಲಿ ಛೇದದ ಅಪವರ್ತನ ಪೂರ್ತಿ ರದ್ದಾಯಿತು: ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿ ಇಲ್ಲ, ರಂಧ್ರ ಮಾತ್ರ. x → ±∞ ಆದಾಗ f(x), {E} ಅನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ಪರಿಶೀಲಿಸಿ: f({X}) = {F}.",
  "t3":"ಚಿಹ್ನೆ ಕೋಷ್ಟಕ: ಚಿಹ್ನೆ ಶೂನ್ಯ ಅಥವಾ ಅನಂತಸ್ಪರ್ಶಿಯಲ್ಲಿ ಮಾತ್ರ ಬದಲಾಗಬಹುದು. ಇಲ್ಲಿ f(x) ≥ 0 ಆಗುವುದು {S} ನಲ್ಲಿ. ಕೇಳಿ: ಅನಂತಸ್ಪರ್ಶಿ ಉತ್ತರದಲ್ಲಿ ಎಂದೂ ಏಕೆ ಸೇರುವುದಿಲ್ಲ?",
  "t4.cost":"ಕಥೆ: ಕ್ಲಬ್ ಟೀ-ಶರ್ಟ್ ಮುದ್ರಿಸಲು ಸ್ಥಿರ ಶುಲ್ಕ ಮತ್ತು ಪ್ರತಿ ಶರ್ಟ್ ವೆಚ್ಚ ಇರುತ್ತದೆ. ಸರಾಸರಿ ವೆಚ್ಚ = (ಸ್ಥಿರ + ಪ್ರತಿ ಶರ್ಟ್ × x) ÷ x: ಇದು ಪ್ರತಿ ಶರ್ಟ್ ವೆಚ್ಚದ (ಅಡ್ಡ ಅನಂತಸ್ಪರ್ಶಿ) ಕಡೆ ಇಳಿಯುತ್ತದೆ, ಆದರೆ ಎಂದೂ ತಲುಪುವುದಿಲ್ಲ.",
  "t4.lens":"ಕಥೆ: ನಾಭಿದೂರ f ಇರುವ ಪೀನ ಮಸೂರಕ್ಕೆ ಪ್ರತಿಬಿಂಬ ದೂರ v = fu ÷ (u − f). ವಸ್ತು ನಾಭಿಯ ಹತ್ತಿರ ಬಂದರೆ (u → f) ಪ್ರತಿಬಿಂಬ ಅನಂತಕ್ಕೆ ಓಡುತ್ತದೆ: ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿ. ದೂರದ ವಸ್ತುಗಳು v → f ನಲ್ಲಿ ಮೂಡುತ್ತವೆ.",
  "t4.mix":"ಕಥೆ: ರಸ ಮತ್ತು ನೀರು ಇರುವ ಜಗ್‌ಗೆ x ಕಪ್ ರಸ ಸುರಿಯಿರಿ. ಸಾಂದ್ರತೆ = ರಸ ÷ ಒಟ್ಟು, ಇದು ಶುದ್ಧ ರಸದ (y → 1) ಕಡೆ ಹೋಗುವ ಭಾಗಲಬ್ಧ ಫಲನ, ಆದರೆ ಎಂದೂ ತಲುಪುವುದಿಲ್ಲ.",
  "t4.taps":"ಕಥೆ: ಒಂಟಿಯಾಗಿ 4 ಗಂಟೆ ಮತ್ತು x ಗಂಟೆಯಲ್ಲಿ ತೊಟ್ಟಿ ತುಂಬುವ ಎರಡು ನಲ್ಲಿಗಳು ಒಟ್ಟಿಗೆ 4x ÷ (x + 4) ಗಂಟೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ. x → 0 ಆದರೆ ಈ ಸಮಯ 0 ಕಡೆ, x → ∞ ಆದರೆ 4 ಗಂಟೆಯ ಕಡೆ ಹೋಗುತ್ತದೆ: ತುಂಬಾ ನಿಧಾನದ ಎರಡನೇ ನಲ್ಲಿ ಬಹುತೇಕ ನೆರವಾಗದು.",
  "t4.ramp":"ಕಥೆ: ಅಂಶದ ಡಿಗ್ರಿ ಒಂದು ಹೆಚ್ಚಾದರೆ ನಕ್ಷೆಯ ದೂರದ ತುದಿಗಳು ಒಂದು ಓರೆ ರೇಖೆಯನ್ನು, ಇಳಿಜಾರಿನಂತೆ, ಅನುಸರಿಸುತ್ತವೆ. ದೊಡ್ಡ x ವರ್ತನೆಯನ್ನು ಬೇಗ ಅಂದಾಜಿಸಲು ಎಂಜಿನಿಯರ್‌ಗಳು ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ ಬಳಸುತ್ತಾರೆ.",
  "t5":"ಅನಂತದಲ್ಲಿ ಮಿತಿ: ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಛೇದದಲ್ಲಿರುವ x ನ ಅತಿ ದೊಡ್ಡ ಘಾತದಿಂದ ಭಾಗಿಸಿ. 3/x, 5/x² ನಂತಹ ಪದಗಳು → 0, ಉಳಿದದ್ದೇ ಮಿತಿ.",
  "t6":"ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳನ್ನು ಭಿನ್ನರಾಶಿಗಳಂತೆಯೇ ಕೂಡಿಸಬಹುದು, ಕಳೆಯಬಹುದು, ಗುಣಿಸಬಹುದು, ಭಾಗಿಸಬಹುದು (ಸಾಮಾನ್ಯ ಛೇದ, ಅಪವರ್ತನ, ರದ್ದು), ಫಲಿತಾಂಶ ಮತ್ತೆ ಭಾಗಲಬ್ಧವೇ. ಯಾವುದೇ ಛೇದವನ್ನು ಸೊನ್ನೆ ಮಾಡುವ x ಬೆಲೆಗಳನ್ನು ಬರೆಯಿರಿ: ಅವು ಹೊರಗೇ ಇರುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: f(x) = {f}. ರಂಧ್ರಗಳು, ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು, ಶೂನ್ಯಗಳು, ಅಂತ್ಯ ವರ್ತನೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಅಪವರ್ತಿಸಿ ಸಾಮಾನ್ಯ ಅಪವರ್ತನಗಳನ್ನು ರದ್ದುಮಾಡಿ: ರಂಧ್ರಗಳು {O} ನಲ್ಲಿ.",
  "s1b":"ಉಳಿದ ಛೇದ = 0 → ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು x = {V}; ಉಳಿದ ಅಂಶ = 0 → ಶೂನ್ಯಗಳು x = {Z}.",
  "s1c.0":"ಛೇದದ ಡಿಗ್ರಿ ಹೆಚ್ಚು → {E}.","s1c.1":"ಸಮ ಡಿಗ್ರಿ → ಮುಖ್ಯ ಗುಣಾಂಕಗಳ ಅನುಪಾತ: {E}.","s1c.2":"ಅಂಶದ ಡಿಗ್ರಿ ಒಂದು ಹೆಚ್ಚು → ಭಾಗಿಸಿ: ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ {E}.",
  "q2":"x → ∞ ಆದಾಗ ({a}x² + {b}x) ÷ ({c}x² + {d}) ನ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"f(x) = (x² − {kk}) ÷ (x² {s}x {km}) ಗೆ ರಂಧ್ರ, ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿ, ಅಡ್ಡ ಅನಂತಸ್ಪರ್ಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3b":"(x − {k}) ರದ್ದು: ರಂಧ್ರ x = {k}, y = {y} ನಲ್ಲಿ.","s3c":"ಛೇದದ ಶೂನ್ಯ x = {m} → ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿ; ಸಮ ಡಿಗ್ರಿ → y = 1.",
  "q4":"ಚಿಹ್ನೆ ಕೋಷ್ಟಕದಿಂದ (x {z}) ÷ (x {p}) ≥ 0 ಬಿಡಿಸಿ.",
  "s4a":"ನಿರ್ಣಾಯಕ ಬಿಂದುಗಳು: ಶೂನ್ಯ x = {z} (ಸೇರಿಸಬಹುದು), ಅನಂತಸ್ಪರ್ಶಿ x = {p} (ಎಂದೂ ಸೇರದು).","s4c":"+ ಅಂತರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ, ಶೂನ್ಯ ಸೇರಿಸಿ, x = {p} ಬಿಡಿ.",
  "q5":"1/(x − {k}) + 1/(x + {k}) ಕೂಡಿಸಿ ಸರಳಗೊಳಿಸಿ.",
  "q6":"f(x) = (x² {b}x {c}) ÷ (x − {d}) ನ ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s6c":"x → ±∞ ಆದಾಗ ಶೇಷ ಭಾಗ → 0.",
  "c.sign":"f(x) ನ ಚಿಹ್ನೆ",
  "und.0":"ಸಮ ಡಿಗ್ರಿ","und.1":"ಛೇದದ ಡಿಗ್ರಿ ಹೆಚ್ಚು","und.2":"ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ","und.h":"ಹೆಚ್ಚುವರಿ ರದ್ದಾದ ಅಪವರ್ತನ, ನಕ್ಷೆಯಿಂದ ದೂರ"
 }
},
kw:{
  en:{opw:["rational expressions","sum of rational","product of rational","closed under"],owadd:["add","sum","plus"],owsub:["subtract","difference","minus"],owmul:["multiply","product","times"],owdiv:["divide","quotient"],law:["rational function","asymptote","end behaviour","end behavior","limit at infinity","limits at infinity","rational inequalit","rational expression"],
    ex:{cost:["average cost","t-shirt","per item","sign chart","rational inequalit"],lens:["lens","image distance"],mix:["juice","mix strength","concentration"],taps:["two taps","fill a tank","pipes"],ramp:["slant","oblique","ramp"]},
    rfw:["rational function","rational inequalit","rational expression"],raw:["asymptote","sign chart"],slw:["slant","oblique"],hiw:["bottom degree higher","squared denominator"],holew:["hole"],param:{a:["leading"]}},
  es:{opw:["expresiones racionales","suma de expresiones racionales","cerradas bajo"],owadd:["suma","sumar"],owsub:["resta","restar"],owmul:["multiplica","producto"],owdiv:["divide","cociente"],law:["función racional","asíntota","comportamiento final","límite al infinito","expresión racional","desigualdad racional"],
    ex:{cost:["costo medio","camiseta"],lens:["lente","distancia de la imagen"],mix:["jugo","concentración"],taps:["grifos","llenan un tanque"],ramp:["oblicua","rampa"]},
    rfw:["función racional","desigualdad racional","expresión racional"],raw:["asíntota","tabla de signos"],slw:["oblicua"],hiw:["denominador al cuadrado"],holew:["agujero","hueco"],param:{a:["coeficiente principal"]}},
  hi:{opw:["परिमेय व्यंजक","परिमेय व्यंजकों"],owadd:["जोड़"],owsub:["घटा"],owmul:["गुणा"],owdiv:["भाग"],law:["परिमेय फलन","अनंतस्पर्शी","अंत्य व्यवहार","अनंत पर सीमा","परिमेय व्यंजक"],
    ex:{cost:["औसत लागत","टी-शर्ट"],lens:["लेंस","प्रतिबिंब दूरी"],mix:["जूस","सांद्रता"],taps:["दो नल","टंकी"],ramp:["तिरछी","ढलान"]},
    rfw:["परिमेय फलन","परिमेय व्यंजक"],raw:["अनंतस्पर्शी","चिह्न सारणी"],slw:["तिरछी"],hiw:["हर की घात बड़ी"],holew:["छिद्र"],param:{a:["अग्र गुणांक"]}},
  te:{opw:["అకరణీయ సమాసాలు","అకరణీయ సమాస"],owadd:["కూడిక","కలప"],owsub:["తీసివేత"],owmul:["గుణకార","గుణించ"],owdiv:["భాగహార","భాగించ"],law:["అకరణీయ ప్రమేయ","అనంతస్పర్శి","అంత్య ప్రవర్తన","అనంతం వద్ద అవధి","అకరణీయ సమాస"],
    ex:{cost:["సగటు ఖర్చు","టీ-షర్టు"],lens:["కటకం","ప్రతిబింబ దూరం"],mix:["రసం","గాఢత"],taps:["రెండు కుళాయిలు","ట్యాంకు"],ramp:["వాలు అనంతస్పర్శి","ర్యాంపు"]},
    rfw:["అకరణీయ ప్రమేయ","అకరణీయ సమాస"],raw:["అనంతస్పర్శి","గుర్తుల పట్టిక"],slw:["వాలు అనంతస్పర్శి"],hiw:["హారం పరిమాణం ఎక్కువ"],holew:["రంధ్ర"],param:{a:["ప్రధాన గుణకం"]}},
  ta:{opw:["விகிதமுறு கோவைகள்","விகிதமுறு கோவை"],owadd:["கூட்டல்","கூட்டு"],owsub:["கழித்தல்","கழி"],owmul:["பெருக்கல்","பெருக்கு"],owdiv:["வகுத்தல்","வகு"],law:["விகிதமுறு சார்பு","தொலைத்தொடுகோடு","தொலைத்தொடு கோடு","முடிவு நடத்தை","முடிவிலியில் எல்லை","விகிதமுறு கோவை"],
    ex:{cost:["சராசரி செலவு","சட்டை"],lens:["வில்லை","பிம்ப தூரம்"],mix:["பழச்சாறு","செறிவு"],taps:["இரு குழாய்","தொட்டி"],ramp:["சாய்வு தொலைத்தொடு","சரிவு"]},
    rfw:["விகிதமுறு சார்பு","விகிதமுறு கோவை"],raw:["தொலைத்தொடு","குறி அட்டவணை"],slw:["சாய்வு தொலைத்தொடு"],hiw:["பகுதியின் படி அதிகம்"],holew:["துளை"],param:{a:["முதன்மைக் கெழு"]}},
  kn:{opw:["ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿ","ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿಗಳು"],owadd:["ಕೂಡಿಸು","ಸಂಕಲನ"],owsub:["ಕಳೆ","ವ್ಯವಕಲನ"],owmul:["ಗುಣಿಸು","ಗುಣಾಕಾರ"],owdiv:["ಭಾಗಿಸು","ಭಾಗಾಕಾರ"],law:["ಭಾಗಲಬ್ಧ ಫಲನ","ಅನಂತಸ್ಪರ್ಶಿ","ಅಂತ್ಯ ವರ್ತನೆ","ಅನಂತದಲ್ಲಿ ಮಿತಿ","ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿ"],
    ex:{cost:["ಸರಾಸರಿ ವೆಚ್ಚ","ಟೀ-ಶರ್ಟ್"],lens:["ಮಸೂರ","ಪ್ರತಿಬಿಂಬ ದೂರ"],mix:["ಹಣ್ಣಿನ ರಸ","ಸಾಂದ್ರತೆ"],taps:["ಎರಡು ನಲ್ಲಿ","ತೊಟ್ಟಿ"],ramp:["ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ","ಇಳಿಜಾರು"]},
    rfw:["ಭಾಗಲಬ್ಧ ಫಲನ","ಭಾಗಲಬ್ಧ ಅಭಿವ್ಯಕ್ತಿ"],raw:["ಅನಂತಸ್ಪರ್ಶಿ","ಚಿಹ್ನೆ ಕೋಷ್ಟಕ"],slw:["ಓರೆ ಅನಂತಸ್ಪರ್ಶಿ"],hiw:["ಛೇದದ ಡಿಗ್ರಿ ಹೆಚ್ಚು"],holew:["ರಂಧ್ರ"],param:{a:["ಮುಖ್ಯ ಗುಣಾಂಕ"]}}
}
});
})(window.TB);
