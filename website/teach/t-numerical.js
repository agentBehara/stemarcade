// Numerical Methods: Roots, Iteration, Newton–Raphson, Trapezium/Simpson and Euler — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='numerical', tx=TB.tr(ID);
const MD=['f(a)·f(b) < 0','xₙ₊₁ = g(xₙ)','xₙ₊₁ = xₙ − f ÷ f′','½h[y₀ + 2(y₁ + …) + yₙ]','⅓h[y₀ + 4y₁ + 2y₂ + … + yₙ]','h[y(x½) + y(x₁½) + …]','yₙ₊₁ = yₙ + h·(xₙ + yₙ)','x′ = ax + by, y′ = cx + dy'];
const MK=['sgn','fix','nr','trap','simp','mid','eul','sys'], mi=v=>Math.max(0,MD.indexOf(v));
const FN=['x³ − 2x − 5','cos x − x','eˣ − 3x'], fni=v=>Math.max(0,FN.indexOf(v));
const GS=['∛(2x + 5)','cos x','eˣ ÷ 3'];
const f=(k,x)=>k===0?x*x*x-2*x-5:k===1?Math.cos(x)-x:Math.exp(x)-3*x;
const d=(k,x)=>k===0?3*x*x-2:k===1?-Math.sin(x)-1:Math.exp(x)-3;
const g=(k,x)=>k===0?Math.cbrt(2*x+5):k===1?Math.cos(x):Math.exp(x)/3;
const F=(k,x)=>k===0?x*x*x*x/4-x*x-5*x:k===1?Math.sin(x)-x*x/2:Math.exp(x)-1.5*x*x;
const f2=(k,x)=>k===0?6*x:k===1?-Math.cos(x):Math.exp(x);
const ex=x=>2*Math.exp(x)-x-1;   // exact solution of dy/dx = x + y, y(0) = 1
// mode 8: coupled linear system x′ = ax + by, y′ = cx + dy (IB AI 5.15–5.18, FM coupled systems). The first two are second-order equations written as a system.
const SYS=['x″ + 0.4x′ + x = 0','x″ + x = 0','x′ = x + 2y, y′ = 2x + y','x′ = −2x + y, y′ = x − 2y','x′ = 0.2x + y, y′ = −x + 0.2y'], SA=[[0,1,-1,-0.4],[0,1,-1,0],[1,2,2,1],[-2,1,1,-2],[0.2,1,-1,0.2]], si=v=>Math.max(0,SYS.indexOf(v));
const sysEq=A=>{ const tm=(v,s,first)=>Math.abs(v)<1e-9?'':(v<0?(first?'−':' − '):(first?'':' + '))+(Math.abs(Math.abs(v)-1)<1e-9?'':fmt(Math.abs(v)))+s;
  return ["x′ = "+(tm(A[0],'x',1)+tm(A[1],'y',!A[0])||'0'),"y′ = "+(tm(A[2],'x',1)+tm(A[3],'y',!A[2])||'0')]; };
const eig=A=>{ const tr=A[0]+A[3], det=A[0]*A[3]-A[1]*A[2], D=tr*tr-4*det;
  if(D<-1e-12){ const p=tr/2, q=Math.sqrt(-D)/2; return {tr,det,D,cx:true,p,q,ty:Math.abs(p)<1e-9?'cen':p<0?'ss':'us'}; }
  const s=Math.sqrt(Math.max(0,D)), l1=(tr+s)/2, l2=(tr-s)/2; return {tr,det,D,cx:false,l1,l2,ty:det<0?'sad':tr<0?'sn':'un'}; };
const rk=(A,x,y,T,N)=>{ const h=T/N, F=(x,y)=>[A[0]*x+A[1]*y,A[2]*x+A[3]*y], P=[[x,y]];
  for(let i=0;i<N;i++){ const k1=F(x,y), k2=F(x+h/2*k1[0],y+h/2*k1[1]), k3=F(x+h/2*k2[0],y+h/2*k2[1]), k4=F(x+h*k3[0],y+h*k3[1]); x+=h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]); y+=h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]); P.push([x,y]); } return P; };
TB.topic({
id:ID, subj:'math', ord:172, short:"xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)",
hint:[],
route:[{re:"phase (portrait|plane|diagram)|coupled (linear )?(system|differential|equation|first[- ]order)|system of (linear )?differential equations|second[- ]order[^.?]*euler|euler[^.?]*(second[- ]order|coupled|system)|retrato de fase|plano de fase|sistemas? (de ecuaciones diferenciales )?acoplad|कला चित्र|युग्मित अवकल|దశా చిత్ర|యుగ్మ అవకల|கட்ட உருவப்பட|இணைந்த வகைக்கெழு|ಹಂತ ಚಿತ್ರ|ಯುಗ್ಮ ಅವಕಲ",kw:'phw',s:44},{re:"numerical (method|integration|solution)|fixed[- ]point|cobweb|staircase diagram|newton[- –]raphson|change of sign|sign change|simpson'?s rule|mid-?ordinate|trapezium rule|m[eé]todo num[eé]rico|punto fijo|diagrama de telara|newton-raphson|cambio de signo|regla de simpson|ordenada media",kw:'nmw',s:40}],
formula:'xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ),  ∫ ≈ ½h[y₀ + 2(y₁ + … + yₙ₋₁) + yₙ],  yₙ₊₁ = yₙ + h·f(xₙ, yₙ)',
params:{ md:{l:'p.md',choice:MD}, fn:{l:'p.fn',choice:FN}, sys:{l:'p.sys',choice:SYS}, a:{l:'p.a',u:'',min:-2,max:3,step:0.05}, h:{l:'p.h',u:'',min:0.05,max:2,step:0.05}, n:{l:'p.n',u:'',min:1,max:12,step:1} },
examples:[
  {id:'box',set:{md:MD[0],fn:FN[0],a:2,h:0.5,n:4}},
  {id:'calc',set:{md:MD[1],fn:FN[1],a:1,h:0.5,n:8}},
  {id:'phone',set:{md:MD[2],fn:FN[0],a:1.5,h:0.5,n:4}},
  {id:'field',set:{md:MD[3],fn:FN[0],a:2.5,h:0.5,n:4}},
  {id:'river',set:{md:MD[4],fn:FN[2],a:-2,h:0.5,n:4}},
  {id:'growth',set:{md:MD[6],fn:FN[0],a:0,h:0.2,n:5}},
  {id:'spring',set:{md:MD[7],fn:FN[0],sys:SYS[0],a:2,h:0.25,n:12}},
  {id:'tanks',set:{md:MD[7],fn:FN[0],sys:SYS[3],a:3,h:0.1,n:10}}
],
calc(p){ const mo=mi(p.md), k=fni(p.fn), a=p.a, h=p.h, n=Math.round(p.n), R={mo,k,a,h,n};
  if(mo===0){ R.b=a+h; R.fa=f(k,a); R.fb=f(k,R.b); R.ch=R.fa*R.fb<0; let cnt=0; for(let i=0;i<200;i++){ const u=a+h*i/200, v=a+h*(i+1)/200; if(f(k,u)*f(k,v)<=0) cnt++; } R.roots=cnt; }
  else if(mo===1||mo===2){ const xs=[a]; let x=a, bad=''; for(let i=0;i<n;i++){ if(mo===1) x=g(k,x); else { const dv=d(k,x); if(Math.abs(dv)<1e-9){ bad='flat'; break; } x=x-f(k,x)/dv; } if(!isFinite(x)||Math.abs(x)>1e6){ bad='div'; break; } xs.push(x); }
    R.xs=xs; R.x=xs[xs.length-1]; R.fx=f(k,R.x); R.bad=bad; R.conv=!bad&&Math.abs(R.fx)<1e-3; if(mo===1){ R.gd=k===0?2/(3*Math.pow(Math.cbrt(2*R.x+5),2)):k===1?-Math.sin(R.x):Math.exp(R.x)/3; } }
  else if(mo<6){ const N=mo===4?2*Math.ceil(n/2):n, b=a+N*h, ys=[]; for(let i=0;i<=N;i++) ys.push(f(k,a+i*h));
    let est; if(mo===3) est=h/2*(ys[0]+ys[N]+2*ys.slice(1,N).reduce((s,v)=>s+v,0));
    else if(mo===4){ let s=ys[0]+ys[N]; for(let i=1;i<N;i++) s+=(i%2?4:2)*ys[i]; est=h/3*s; }
    else { let s=0; for(let i=0;i<N;i++) s+=f(k,a+(i+0.5)*h); est=h*s; }
    const exa=F(k,b)-F(k,a), cv=f2(k,(a+b)/2); Object.assign(R,{N,b,ys,est,exa,err:est-exa,cv}); }
  else if(mo===7){ const s=si(p.sys), A=SA[s], E=eig(A), x0=clamp(+a||0,-3,3), y0=1, P=[[x0,y0]]; let x=x0, y=y0;
    for(let i=0;i<n;i++){ const dx=A[0]*x+A[1]*y, dy=A[2]*x+A[3]*y; x+=h*dx; y+=h*dy; P.push([x,y]); }
    const T=n*h, Ex=rk(A,x0,y0,T,Math.max(40,n*20)), ex2=Ex[Ex.length-1]; Object.assign(R,{s,A,E,x0,y0,P,T,Ex,xe:ex2[0],ye:ex2[1],xu:x,yu:y,err:Math.hypot(x-ex2[0],y-ex2[1]),so:s<2}); }
  else { const xs=[0], ys=[1]; for(let i=0;i<n;i++){ const x=xs[i], y=ys[i]; ys.push(y+h*(x+y)); xs.push(x+h); } Object.assign(R,{xs,ys,X:n*h,Y:ys[n],E:ex(n*h)}); R.err=R.E-R.Y; }
  return R; },
vals(p,r,e){ const mo=r.mo;
  if(mo===7){ const E=r.E, q=sysEq(r.A); return [[tx('v.sys'),q.join(', ')],['A','['+fmt(r.A[0])+', '+fmt(r.A[1])+'; '+fmt(r.A[2])+', '+fmt(r.A[3])+']'],['tr A, |A|',fmt(E.tr,3)+', '+fmt(E.det,3)],['λ',E.cx?fmt(E.p,3)+' ± '+fmt(E.q,3)+'i':fmt(E.l1,3)+', '+fmt(E.l2,3)],[tx('v.type'),tx('ty.'+E.ty)],
    ['h, n',fmt(r.h,3)+', '+r.n],['('+tx('v.euler')+') t = '+fmt(r.T,3),'('+fmt(r.xu,4)+', '+fmt(r.yu,4)+')'],[tx('v.exact'),'('+fmt(r.xe,4)+', '+fmt(r.ye,4)+')'],[tx('v.err'),fmt(r.err,4)]]; }
  if(mo===0) return [['[a, b]','['+fmt(r.a,3)+', '+fmt(r.b,3)+']'],['f(a)',fmt(r.fa,4)],['f(b)',fmt(r.fb,4)],[tx('v.sign'),r.ch?tx('w.yes'):tx('w.no')]];
  if(mo===1||mo===2) return [['x₀',fmt(r.a,3)],['n',String(r.xs.length-1)],['xₙ',fmt(r.x,6)],['f(xₙ)',fmt(r.fx,6)],...(mo===1?[["g′(xₙ)",fmt(r.gd,3)]]:[]),[tx('v.state'),r.bad?tx('w.fail'):r.conv?tx('w.conv'):tx('w.more')]];
  if(mo<6) return [['a → b',fmt(r.a,3)+' → '+fmt(r.b,3)],['n, h',r.N+', '+fmt(r.h,3)],[tx('v.est'),fmt(r.est,5)],[tx('v.exact'),fmt(r.exa,5)],[tx('v.err'),fmt(r.err,5)]];
  return [['h',fmt(r.h,3)],['xₙ',fmt(r.X,3)],['yₙ ('+tx('v.euler')+')',fmt(r.Y,5)],['y = 2eˣ − x − 1',fmt(r.E,5)],[tx('v.err'),fmt(r.err,5)]]; },
simple(p,r,ex){ const out=[], mo=r.mo, k=r.k, f3=v=>fmt(v,3), f4=v=>fmt(v,3), f5=v=>Math.abs(v)<0.01&&v!==0?fmt(v,4):fmt(v,3), q=v=>Math.abs(parseFloat(fmt(v,3).replace(/,/g,''))-v)<1e-9?'=':'≈', y='y = '+FN[k];
  if(mo===0){ out.push(`We look for an x that makes ${FN[k]} equal to 0, somewhere between x = ${f3(r.a)} and x = ${f3(r.b)}.`);
    out.push('Such an x is a <b>root</b>. If the value is below 0 at one end and above 0 at the other (a <b>sign change</b>), a smooth graph must cross 0 in between.');
    out.push(`f(${f3(r.a)}) ${q(r.fa)} ${f4(r.fa)} and f(${f3(r.b)}) ${q(r.fb)} ${f4(r.fb)}.`);
    out.push(r.ch?'One is below 0 and one above: a root is <b>trapped</b> between them.':'Both have the same sign: <b>no sign change</b>. There may be no root inside, or two that cancel out.');
    out.push('Try it: make the gap h smaller while keeping a sign change. The root is trapped more and more tightly.'); return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); }
  if(mo===1||mo===2){ const xs=r.xs.slice(0,4).map(f4).join(', ')+(r.xs.length>4?', …':'');
    out.push(mo===1?`To solve ${FN[k]} = 0, we start at x = ${f3(r.a)} and apply the rule x → ${GS[k]} again and again (up to ${r.n} times).`:`A phone solves ${FN[k]} = 0 by starting from a guess, x = ${f3(r.a)}, and improving it up to ${r.n} times.`);
    out.push(mo===1?'<b>Iteration</b>: feed each answer back into the rule. If the numbers settle down, they settle on a root (where the value is 0).':'<b>Newton–Raphson</b>: from a guess, slide down the tangent (the line that just touches the curve) to where it meets 0. That point is the next guess.');
    out.push(`The guesses: ${xs}${r.bad?'':`${r.xs.length>4?' → '+fmt(r.x,3):''}. Check: f(${fmt(r.x,3)}) ≈ ${Math.abs(r.fx)<5e-4?'0':fmt(r.fx,3)}.`}`);
    out.push(r.bad?(r.bad==='flat'?'The tangent became flat, so it never meets 0: the method <b>fails</b>. Pick another start.':'The guesses run away to huge numbers: the method <b>fails</b> from this start.')
      :r.conv?`f is almost 0, so the root is about <b>${fmt(r.x,3)}</b>.${mo===1?` It settles because the rule changes slowly there (its slope ${fmt(r.gd,3)} is between −1 and 1).`:''}`
      :'f is not close to 0 yet: more steps are needed, or the guesses are not settling.');
    out.push(mo===1?'Try it: start from a different x. The guesses still settle on the same root, or wander off.':'Try it: change the start. Newton usually gets there in very few steps, but a bad start can send it away.');
    return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); }
  if(mo<6){ out.push(`We want the area under ${y} from x = ${f3(r.a)} to x = ${f3(r.b)}, like the area of a field measured in strips.`);
    out.push(mo===3?`Cut it into ${r.N} strips, each ${f3(r.h)} wide. Treat each strip as a <b>trapezium</b> (a strip with a straight, slanted top) and add them up.`
      :mo===4?`Cut it into ${r.N} strips (always an even number), each ${f3(r.h)} wide. <b>Simpson's rule</b> gives pairs of strips curved tops, so it fits curves very well.`
      :`Cut it into ${r.N} strips, each ${f3(r.h)} wide. Each strip is a <b>rectangle</b> as tall as the curve at the strip's middle.`);
    out.push(`Estimate ≈ <b>${fmt(r.est,3)}</b>. The exact answer is ${fmt(r.exa,3)}, so the error is ${f5(r.err)}.${r.exa<0?' (Area below the x-axis counts as negative.)':''}`);
    if(mo!==4) out.push(r.cv>0?`Here the curve bends upward, so ${mo===3?'slanted tops sit a little above it: a slight overestimate':'middle heights sit a little below it: a slight underestimate'}.`:`Here the curve bends downward, so ${mo===3?'slanted tops sit a little below it: a slight underestimate':'middle heights sit a little above it: a slight overestimate'}.`);
    out.push('Try it: use more strips. The error shrinks fast.'); return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); }
  if(mo===6){ out.push('A growth model: the slope at each point is x + y, and we start at y = 1 when x = 0.');
    out.push('<b>Euler\'s method</b> walks along the slope in small steps: new y = old y + step × slope.');
    out.push(`Step 1: slope = 0 + 1 = 1, so y = 1 + ${f3(r.h)} × 1 = ${f4(r.ys[1])}. Repeat ${r.n} ${r.n===1?'time':'times'} to reach x = ${f3(r.X)}: y ≈ <b>${fmt(r.Y,3)}</b>.`);
    out.push(`The exact answer is ${fmt(r.E,3)}, so Euler is ${f5(r.err)} too low: each step follows the old slope, while the true curve keeps getting steeper.`);
    out.push('Try it: halve the step size h. The error roughly halves.'); return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); }
  const E=r.E, kind={ss:'spirals in to the middle, like a bump that dies away',us:'spirals outward: the swing grows',cen:'goes round in closed loops forever',sad:'comes in one way and shoots off another',sn:'heads straight into the middle',un:'moves away from the middle'}[E.ty];
  out.push(r.so?`A car's suspension is a spring: x is how far it is pushed, y how fast it moves. Here ${sysEq(r.A).join(' and ')} (′ means "rate of change").`:`Two linked tanks: x and y change together: ${sysEq(r.A).join(' and ')} (′ means "rate of change").`);
  out.push('Each quantity\'s rate of change depends on the other, so both are stepped together. <b>Euler\'s method</b>: new value = old value + step × rate.');
  out.push(`Start at (${f3(r.x0)}, 1). After ${r.n} ${r.n===1?'step':'steps'} of ${f3(r.h)}: (${f4(r.xu)}, ${f4(r.yu)}). The exact path ends at (${f4(r.xe)}, ${f4(r.ye)}): off by ${f4(r.err)}.`);
  out.push(`Over time the point <b>${kind}</b>.`);
  out.push('Try it: make h smaller. The Euler dots hug the exact path more closely.');
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,e){ if(r.mo===7){ const E=r.E, o={eq:SYS[r.s],l:E.cx?fmt(E.p,3)+' ± '+fmt(E.q,3)+'i':fmt(E.l1,3)+' '+tx('w.and')+' '+fmt(E.l2,3),ty:tx('ty.'+E.ty),tr:fmt(E.tr,3),det:fmt(E.det,3),h:fmt(r.h,3),n:r.n,T:fmt(r.T,3),err:fmt(r.err,4),x:fmt(r.xu,4),y:fmt(r.yu,4)};
    return [tx(r.so?'ts.1so':'ts.1',o),tx('ts.2',o),tx('ts.3.'+E.ty,o),tx('ts.4',o),tx('t4.'+(e.id==='tanks'?'tanks':'spring'))]; }
  const mo=r.mo, o={a:fmt(r.a,3),b:fmt(r.b,3),fa:fmt(r.fa,4),fb:fmt(r.fb,4),F:FN[r.k],G:GS[r.k],n:r.n,x:fmt(r.x,6),gd:fmt(r.gd,3),N:r.N,h:fmt(r.h,3),est:fmt(r.est,5),exa:fmt(r.exa,5),err:fmt(r.err,5),Y:fmt(r.Y,5),E:fmt(r.E,5),X:fmt(r.X,3)};
  let k1=MK[mo]; if(mo===0&&!r.ch) k1='sgnN'; if((mo===1||mo===2)&&r.bad) k1=MK[mo]+'F';
  let k2='t2.'+MK[mo]; if(mo===3||mo===5) k2+=(r.cv>0?'U':'D');
  return [tx('t1.'+k1,o),tx(k2,o),tx('t3'),tx('t4.'+e.id)]; },
draw(c,W,H,p,r,t,e){
  if(r.mo===7) return this.drawSys(c,W,H,r,t,e);
  sky(c,W,H); c.save(); const fin=t>=999, mo=r.mo, k=r.k, x0=50, x1=600, y0=60, y1=480;
  let XL=-2.5, XR=4.2; if(mo>=3&&mo<6){ const w=r.b-r.a; XL=r.a-0.25*w; XR=r.b+0.25*w; } if(mo===6){ XL=-0.1*r.X-0.05; XR=r.X*1.1+0.05; } if(mo===1){ const fx=r.xs.filter(v=>Math.abs(v)<8); XL=Math.max(-3,Math.min(...fx)-0.4); XR=Math.min(6,Math.max(...fx)+0.4); if(XR-XL<1.2){ const m=(XL+XR)/2; XL=m-0.6; XR=m+0.6; } }
  const fy=mo===6?ex:x=>f(k,x); let lo=Infinity, hi=-Infinity; for(let i=0;i<=120;i++){ const v=fy(XL+(XR-XL)*i/120); if(isFinite(v)){ lo=Math.min(lo,v); hi=Math.max(hi,v); } }
  if(mo===1){ lo=XL; hi=XR; } if(mo<3){ lo=Math.max(lo,-12); hi=Math.min(hi,12); }
  if(mo!==1){ lo=Math.min(lo,0); hi=Math.max(hi,0); } if(hi-lo<1e-6) hi=lo+1; const pad=mo===1?0:(hi-lo)*0.08; lo-=pad; hi+=pad;
  const X=v=>x0+(v-XL)/(XR-XL)*(x1-x0), Y=v=>y1-(clamp(v,lo-(hi-lo),hi+(hi-lo))-lo)/(hi-lo)*(y1-y0);
  c.fillStyle=THEME.panel; c.fillRect(x0,y0,x1-x0,y1-y0);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); if(lo<0&&hi>0){ c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); } if(XL<0&&XR>0){ c.moveTo(X(0),y0); c.lineTo(X(0),y1); } c.stroke();
  c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip();
  const curve=(fun,col,w)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); for(let i=0;i<=240;i++){ const v=XL+(XR-XL)*i/240; i?c.lineTo(X(v),Y(fun(v))):c.moveTo(X(v),Y(fun(v))); } c.stroke(); };
  const ph=fin?1:(t%7)/5;
  if(mo===6){ // slope field of dy/dx = x + y, Euler polyline, exact curve
    c.strokeStyle=THEME.muted; c.lineWidth=1.2; for(let i=0;i<=14;i++) for(let j=0;j<=10;j++){ const xx=XL+(XR-XL)*(i+0.5)/15, yy=lo+(hi-lo)*(j+0.5)/11, s=xx+yy, ux=(XR-XL)/40, sx=X(xx), sy=Y(yy), dx=X(xx+ux)-sx, dy=Y(yy+s*ux)-sy, L=Math.hypot(dx,dy)||1; c.beginPath(); c.moveTo(sx-dx/L*8,sy-dy/L*8); c.lineTo(sx+dx/L*8,sy+dy/L*8); c.stroke(); }
    curve(ex,THEME.vel,3); const sh=fin?r.n:Math.min(r.n,Math.floor(ph*r.n)); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=sh;i++){ i?c.lineTo(X(r.xs[i]),Y(r.ys[i])):c.moveTo(X(r.xs[i]),Y(r.ys[i])); } c.stroke();
    for(let i=0;i<=sh;i++){ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.xs[i]),Y(r.ys[i]),5,0,7); c.fill(); }
  } else {
    if(mo>=3){ const N=r.N, sh=fin?N:Math.min(N,1+Math.floor(ph*N));
      for(let i=0;i<sh;i++){ const u=r.a+i*r.h, v=u+r.h; c.fillStyle='rgba(255,201,77,0.35)'; c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath();
        if(mo===3){ c.moveTo(X(u),Y(0)); c.lineTo(X(u),Y(f(k,u))); c.lineTo(X(v),Y(f(k,v))); c.lineTo(X(v),Y(0)); }
        else if(mo===5){ const m=f(k,(u+v)/2); c.moveTo(X(u),Y(0)); c.lineTo(X(u),Y(m)); c.lineTo(X(v),Y(m)); c.lineTo(X(v),Y(0)); }
        else { const j=i-(i%2), A=r.a+j*r.h, y0_=f(k,A), y1_=f(k,A+r.h), y2_=f(k,A+2*r.h); const q=x=>{ const s=(x-A)/r.h; return y0_*(s-1)*(s-2)/2-y1_*s*(s-2)+y2_*s*(s-1)/2; }; c.moveTo(X(u),Y(0)); for(let z=0;z<=12;z++){ const xx=u+r.h*z/12; c.lineTo(X(xx),Y(q(xx))); } c.lineTo(X(v),Y(0)); }
        c.closePath(); c.fill(); c.stroke(); } }
    if(mo===1) curve(x=>x,THEME.muted,2);
    curve(mo===1?x=>g(k,x):x=>f(k,x),THEME.vel,3.5);
    if(mo===0){ [r.a,r.b].forEach((v,i)=>{ const fv=f(k,v); c.strokeStyle=fv<0?THEME.force:THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(X(v),Y(0)); c.lineTo(X(v),Y(fv)); c.stroke(); c.fillStyle=c.strokeStyle; c.beginPath(); c.arc(X(v),Y(fv),7,0,7); c.fill(); });
      c.fillStyle=r.ch?'rgba(61,220,151,0.18)':'rgba(255,95,168,0.15)'; c.fillRect(X(r.a),y0,X(r.b)-X(r.a),y1-y0);
      const u=r.a+(r.b-r.a)*(fin?1:(t%4)/4), fu=f(k,u); c.fillStyle=fu<0?THEME.force:THEME.good; c.beginPath(); c.arc(X(u),Y(fu),9,0,7); c.fill(); }
    if(mo===1||mo===2){ const xs=r.xs, sh=fin?xs.length-1:Math.min(xs.length-1,Math.floor(ph*(xs.length-1)+0.5)); c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath();
      if(mo===1){ c.moveTo(X(xs[0]),Y(xs[0])); for(let i=0;i<sh;i++){ c.lineTo(X(xs[i]),Y(xs[i+1])); c.lineTo(X(xs[i+1]),Y(xs[i+1])); } c.stroke(); }
      else { for(let i=0;i<sh;i++){ c.moveTo(X(xs[i]),Y(0)); c.lineTo(X(xs[i]),Y(f(k,xs[i]))); c.lineTo(X(xs[i+1]),Y(0)); } c.stroke(); }
      for(let i=0;i<=sh;i++){ c.fillStyle=i===sh?THEME.gold:THEME.force; c.beginPath(); c.arc(X(xs[i]),mo===1?Y(xs[i]):Y(0),i===sh?7:4,0,7); c.fill(); } }
  }
  c.restore();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; for(let i=0;i<=6;i++){ const v=XL+(XR-XL)*i/6; c.fillText(fmt(v,2),X(v),y1+16); }
  label(c,({box:'📦',calc:'🧮',phone:'📱',field:'🌾',river:'🌊',growth:'📈',spring:'🚗',tanks:'🛢️'}[e.id]||'')+' '+tx('c.m.'+MK[mo]),x0+150,28,THEME.gold,16);
  label(c,mo===6?"dy/dx = x + y":mo===1?'y = '+GS[k]+',  y = x':'y = '+FN[k],x1-110,y0+18,THEME.vel,14);
  let L;
  if(mo===0) L=[`f(${fmt(r.a,3)}) = ${fmt(r.fa,4)}`,`f(${fmt(r.b,3)}) = ${fmt(r.fb,4)}`,r.ch?tx('c.root'):tx('c.noroot')];
  else if(mo===1||mo===2){ L=r.xs.slice(0,9).map((v,i)=>`x${String(i).replace(/\d/g,q=>'₀₁₂₃₄₅₆₇₈₉'[q])} = ${fmt(v,6)}`); if(r.bad) L.push(tx(r.bad==='flat'?'c.flat':'c.div')); }
  else if(mo<6) L=[`n = ${r.N},  h = ${fmt(r.h,3)}`,`≈ ${fmt(r.est,5)}`,`${tx('v.exact')}: ${fmt(r.exa,5)}`,`${tx('v.err')}: ${fmt(r.err,5)}`];
  else { L=[]; for(let i=0;i<=Math.min(r.n,7);i++) L.push(`x = ${fmt(r.xs[i],3)}:  y ≈ ${fmt(r.ys[i],5)}`); if(r.n>7) L.push(`x = ${fmt(r.X,3)}:  y ≈ ${fmt(r.Y,5)}`); }
  readout(c,L,630,60);
  c.restore(); },
drawSys(c,W,H,r,t,e){ sky(c,W,H); c.save(); const fin=t>=999, A=r.A, E=r.E, L=4, x0=40, y0=64, S=420, X=v=>x0+(v+L)/(2*L)*S, Y=v=>y0+S-(v+L)/(2*L)*S;
  c.fillStyle=THEME.panel; c.fillRect(x0,y0,S,S); c.save(); c.beginPath(); c.rect(x0,y0,S,S); c.clip();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=-L;i<=L;i++){ c.beginPath(); c.moveTo(X(i),y0); c.lineTo(X(i),y0+S); c.moveTo(x0,Y(i)); c.lineTo(x0+S,Y(i)); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(0),y0); c.lineTo(X(0),y0+S); c.moveTo(x0,Y(0)); c.lineTo(x0+S,Y(0)); c.stroke();
  // direction field
  c.strokeStyle=THEME.muted; c.lineWidth=1.2; for(let i=0;i<=12;i++) for(let j=0;j<=12;j++){ const x=-L+2*L*(i+0.5)/13, y=-L+2*L*(j+0.5)/13, dx=A[0]*x+A[1]*y, dy=A[2]*x+A[3]*y, m=Math.hypot(dx,dy); if(m<1e-9) continue;
    const ux=dx/m*7, uy=-dy/m*7, sx=X(x), sy=Y(y); c.beginPath(); c.moveTo(sx-ux,sy-uy); c.lineTo(sx+ux,sy+uy); c.stroke(); c.beginPath(); c.arc(sx+ux,sy+uy,1.6,0,7); c.fillStyle=THEME.muted; c.fill(); }
  // eigenvector lines (real eigenvalues)
  if(!E.cx){ [E.l1,E.l2].forEach(l=>{ let vx=A[1], vy=l-A[0]; if(Math.hypot(vx,vy)<1e-9){ vx=l-A[3]; vy=A[2]; } if(Math.hypot(vx,vy)<1e-9){ vx=1; vy=0; } const m=Math.hypot(vx,vy)/8;
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([7,6]); c.beginPath(); c.moveTo(X(-vx/m),Y(-vy/m)); c.lineTo(X(vx/m),Y(vy/m)); c.stroke(); c.setLineDash([]); }); }
  // phase portrait: trajectories from points on a circle
  c.strokeStyle='rgba(150,160,220,0.55)'; c.lineWidth=1.6; for(let k=0;k<8;k++){ const a=k*Math.PI/4+0.3, P=rk(A,3.6*Math.cos(a),3.6*Math.sin(a),8,240); c.beginPath(); P.forEach(([x,y],i)=>{ if(Math.abs(x)>9||Math.abs(y)>9) return; i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)); }); c.stroke(); }
  // exact path and Euler steps from (x₀, y₀)
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); r.Ex.forEach(([x,y],i)=>i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y))); c.stroke();
  const sh=fin?r.n:Math.min(r.n,Math.floor((t%7)/5*r.n)); c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=sh;i++){ const [x,y]=r.P[i]; i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)); } c.stroke();
  for(let i=0;i<=sh;i++){ const [x,y]=r.P[i]; c.fillStyle=i===sh?THEME.gold:THEME.force; c.beginPath(); c.arc(X(x),Y(y),i===sh?6:4,0,7); c.fill(); }
  c.restore();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; [-4,-2,2,4].forEach(v=>{ c.fillText(String(v),X(v),y0+S+14); c.fillText(String(v),x0-14,Y(v)); }); c.fillText('x',x0+S+12,Y(0)); c.fillText(r.so?"y = x′":'y',X(0),y0-10);
  label(c,(e.id==='tanks'?'🛢️ ':'🚗 ')+tx('c.m.sys'),x0+S/2,26,THEME.gold,16);
  const q=sysEq(A), Ls=[...(r.so?[SYS[r.s]+'  ⇔']:[]),q[0]+',  '+q[1],'tr A = '+fmt(E.tr,3)+',  |A| = '+fmt(E.det,3),'λ = '+(E.cx?fmt(E.p,3)+' ± '+fmt(E.q,3)+'i':fmt(E.l1,3)+',  '+fmt(E.l2,3)),'→ '+tx('ty.'+E.ty),
    'xₙ₊₁ = xₙ + h·xₙ′,  yₙ₊₁ = yₙ + h·yₙ′','h = '+fmt(r.h,3)+',  t = '+fmt(r.T,3),tx('v.euler')+': ('+fmt(r.xu,3)+', '+fmt(r.yu,3)+')',tx('v.exact')+': ('+fmt(r.xe,3)+', '+fmt(r.ye,3)+')'];
  readout(c,Ls,490,64);
  c.lineWidth=4; [[THEME.vel,'c.exact'],[THEME.force,'c.eul'],[THEME.gold,'c.evec']].forEach(([col,k],i)=>{ if(k==='c.evec'&&E.cx) return; c.strokeStyle=col; c.beginPath(); c.moveTo(500,330+i*28); c.lineTo(530,330+i*28); c.stroke(); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx(k),540,330+i*28,400); });
  c.restore(); },
problems(p,r,e){ if(r.mo===7){ const A=r.A, q=sysEq(A), E=r.E, [x1,y1]=r.P[1], h=fmt(r.h,3);
    const cur={from:true,q:tx('qs1',{s:q.join(', '),x:fmt(r.x0,3),y:fmt(r.y0,3),h}),steps:[`x₁ = ${fmt(r.x0,3)} + ${h} × (${fmt(A[0]*r.x0+A[1]*r.y0,4)}) = ${fmt(x1,4)}`,`y₁ = ${fmt(r.y0,3)} + ${h} × (${fmt(A[2]*r.x0+A[3]*r.y0,4)}) = ${fmt(y1,4)}`,'λ = '+(E.cx?fmt(E.p,3)+' ± '+fmt(E.q,3)+'i':fmt(E.l1,3)+', '+fmt(E.l2,3))+' → '+tx('ty.'+E.ty)],ans:'('+fmt(x1,4)+', '+fmt(y1,4)+'), '+tx('ty.'+E.ty)};
    const B=pick([[1,2,2,1],[-3,1,1,-3],[0,1,-4,0],[-1,-2,2,-1],[2,1,0,3],[1,-1,2,4]]), F=eig(B), qb=sysEq(B);
    const q2={q:tx('qs2',{s:qb.join(', ')}),steps:[`A = [${B[0]}, ${B[1]}; ${B[2]}, ${B[3]}]: tr A = ${fmt(F.tr,3)}, |A| = ${fmt(F.det,3)}, (tr A)² − 4|A| = ${fmt(F.D,3)}`,`λ² − (${fmt(F.tr,3)})λ + ${fmt(F.det,3)} = 0 ⇒ λ = `+(F.cx?fmt(F.p,3)+' ± '+fmt(F.q,3)+'i':fmt(F.l1,3)+', '+fmt(F.l2,3))],ans:tx('ty.'+F.ty)};
    const k3=pick([0.2,0.5]), w3=pick([1,4]), x3=pick([1,2]), h3=pick([0.1,0.2]), v1=0+h3*(-w3*x3-k3*0), x31=x3+h3*0, x32=x31+h3*v1, v2=v1+h3*(-w3*x31-k3*v1);
    const q3={q:tx('qs3',{k:k3,w:w3,x:x3,h:h3}),steps:[tx('ss3',{k:k3,w:w3}),`x₁ = ${x3} + ${h3} × 0 = ${fmt(x31,4)},  v₁ = 0 + ${h3} × (−${w3} × ${x3}) = ${fmt(v1,4)}`,`x₂ = ${fmt(x31,4)} + ${h3} × (${fmt(v1,4)}) = ${fmt(x32,4)},  v₂ = ${fmt(v2,4)}`],ans:'x₂ = '+fmt(x32,4)+',  v₂ = '+fmt(v2,4)};
    const P=this.problems(Object.assign({},p,{md:MD[6]}),this.calc(Object.assign({},p,{md:MD[6]})),e); return [cur,q2,q3,P[5]]; }
  const mo=r.mo, F0=FN[r.k], o={a:fmt(r.a,3),b:fmt(r.b,3),F:F0,G:GS[r.k],n:r.n,h:fmt(r.h,3),N:r.N}; let cur;
  if(mo===0) cur={from:true,q:tx('q1.sgn',o),steps:[`f(${o.a}) = ${fmt(r.fa,4)},  f(${o.b}) = ${fmt(r.fb,4)}`,r.ch?tx('s.ch',o):tx('s.noch')],ans:r.ch?tx('w.yes'):tx('w.no')};
  else if(mo===1||mo===2){ const st=r.xs.slice(1,5).map((v,i)=>`x${'₁₂₃₄'[i]} = ${fmt(v,6)}`); if(!st.length) st.push(tx(r.bad==='flat'?'c.flat':'c.div'));
    cur={from:true,q:tx('q1.'+MK[mo],o),steps:[mo===1?`xₙ₊₁ = ${GS[r.k]}`:`xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)`,...st],ans:r.bad&&r.xs.length<2?tx('w.fail'):fmt(r.x,6)}; }
  else if(mo<6) cur={from:true,q:tx('q1.int',{...o,m:tx('c.m.'+MK[mo])}),steps:[`h = ${o.h},  n = ${r.N}`,'y: '+r.ys.slice(0,6).map(v=>fmt(v,4)).join(', ')+(r.ys.length>6?', …':''),`≈ ${fmt(r.est,5)}`],ans:fmt(r.est,5)};
  else cur={from:true,q:tx('q1.eul',o),steps:[`y₁ = 1 + ${o.h}(0 + 1) = ${fmt(r.ys[1],5)}`,`y${r.n>9?'ₙ':'₀₁₂₃₄₅₆₇₈₉'[r.n]} ≈ ${fmt(r.Y,5)}`],ans:fmt(r.Y,5)};
  const A2=pick([1.5,2,2.5]), B2=A2+0.5, K2=Math.round(Math.pow(A2+0.25,3)+A2+0.25), g2=x=>x*x*x+x-K2;
  const q2={q:tx('q2',{k:K2,a:A2,b:B2}),steps:[`f(${A2}) = ${fmt(g2(A2),4)},  f(${B2}) = ${fmt(g2(B2),4)}`,g2(A2)*g2(B2)<0?tx('s.ch',{a:A2,b:B2}):tx('s.noch')],ans:g2(A2)*g2(B2)<0?tx('w.yes'):tx('w.no')};
  const x3=pick([0.5,1,1.5]); let z=x3; const s3=[]; for(let i=1;i<=3;i++){ const z0=z; z=Math.cos(z); s3.push(`x${'₁₂₃'[i-1]} = cos(${fmt(z0,5)}) = ${fmt(z,5)}`); }
  const q3={q:tx('q3',{x:x3}),steps:s3,ans:fmt(z,5)};
  const k4=pick([2,3,5,7]), x4=pick([1,2]); let w=x4; const s4=[]; for(let i=1;i<=2;i++){ const nw=w-(w*w-k4)/(2*w); s4.push(`x${'₁₂'[i-1]} = ${fmt(w,5)} − (${fmt(w,5)}² − ${k4}) ÷ (2 × ${fmt(w,5)}) = ${fmt(nw,5)}`); w=nw; }
  const q4={q:tx('q4',{k:k4,x:x4}),steps:s4,ans:fmt(w,5)};
  const n5=pick([2,4]), b5=pick([1,2]), h5=b5/n5; let t5=0; for(let i=0;i<=n5;i++){ const yv=Math.sqrt(1+Math.pow(i*h5,3)); t5+=(i===0||i===n5?1:2)*yv; } t5*=h5/2;
  const q5={q:tx('q5',{n:n5,b:b5}),steps:[`h = ${b5} ÷ ${n5} = ${fmt(h5,3)}`,`½ × ${fmt(h5,3)} × [y₀ + 2(…) + y${'₀₁₂₃₄'[n5]}]`],ans:fmt(t5,4)};
  const h6=pick([0.1,0.2,0.25]); const y1=1+h6*1, y2=y1+h6*(h6+y1);
  const q6={q:tx('q6',{h:h6}),steps:[`y₁ = 1 + ${h6}(0 + 1) = ${fmt(y1,4)}`,`y₂ = ${fmt(y1,4)} + ${h6}(${h6} + ${fmt(y1,4)}) = ${fmt(y2,4)}`],ans:fmt(y2,4)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/−/g,'-'), used=v=>nums.forEach(u=>{ if(Math.abs(u.v-v)<1e-9||Math.abs(u.v+v)<1e-9) u.kind='used'; });
  const K=x.KW||{}; if(x.has(q,K.phw)||(x.ex&&x.ex.set.md===MD[7])){ setP('md',MD[7]); const sk=[['sad',2],['node',3],['uns',4],['cen',1],['dmp',0]].find(([g])=>x.has(q,K['ph'+g]||[])); if(sk) setP('sys',SYS[sk[1]]);
    let m=raw.match(/x\s*(?:0|₀)\s*=\s*(-?\d+(?:\.\d+)?)/); if(m){ setP('a',+m[1],'x₀ = '+m[1]); used(+m[1]); } m=raw.match(/\bh\s*=\s*(\d+(?:\.\d+)?)/); if(m){ setP('h',+m[1],'h = '+m[1]); used(+m[1]); }
    m=raw.match(/(\d+)\s*(?:steps|pasos|चरण|సోపాన|దశ|படி|ಹಂತ)/); if(m){ setP('n',+m[1]); used(+m[1]); } nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); return; }
  if(/cos/.test(raw)) setP('fn',FN[1],'y = co\u2060s x − x'); else if(/e\s*\^\s*x|eˣ|\bexp/.test(raw)) setP('fn',FN[2],'y = eˣ − 3x'); else if(/x\s*(³|\^\s*3)/.test(raw)) setP('fn',FN[0],'y = x³ − 2x − 5');
  const mode=x.ex?mi(x.ex.set.md):mi(x.p.md);
  let m=raw.match(/x\s*(?:0|₀)\s*=\s*(-?\d+(?:\.\d+)?)/); if(m){ setP('a',+m[1],'x₀ = '+m[1]); used(+m[1]); }
  m=raw.match(/\bh\s*=\s*(\d+(?:\.\d+)?)/); if(m){ setP('h',+m[1],'h = '+m[1]); used(+m[1]); }
  m=raw.match(/(\d+)\s*(?:strips|intervals|steps|iterations|tiras|pasos|iteraciones|पट्टि|चरण|पुनरावृत्ति|పట్టీ|సోపాన|పునరావృత|பட்டை|படி|மறுசெய்கை|ಪಟ್ಟಿ|ಹಂತ|ಪುನರಾವರ್ತನೆ)/); const N=m?+m[1]:0; if(m){ setP('n',N); used(N); }
  m=raw.match(/(-?\d+(?:\.\d+)?)\s*(?:to|a|से|నుండి|నుంచి|முதல்|இலிருந்து|ರಿಂದ)\s*(-?\d+(?:\.\d+)?)/);
  if(m&&!/x\s*(?:0|₀)\s*=/.test(raw)){ const A=+m[1], B=+m[2]; setP('a',A,'a = '+A); used(A); used(B); if(B>A){ const hh=mode===0?B-A:N?(B-A)/(mode===4?2*Math.ceil(N/2):N):0; if(hh) setP('h',+hh.toFixed(4),'h = '+fmt(hh,3)); } }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","phase portrait of a damped spring x'' + 0.4x' + x = 0 as a coupled system, Euler with h = 0.25, 12 steps","spring",{"md":MD[7],"sys":SYS[0],"h":0.25,"n":12}],
  ["en","coupled linear system of two mixing tanks x' = -2x + y, y' = x - 2y: eigenvalues and phase plane, stable node","tanks",{"md":MD[7],"sys":SYS[3]}],
  ["es","retrato de fase de un sistema acoplado: punto de silla, valores propios","spring",{"md":MD[7],"sys":SYS[2]}],
  ["hi","युग्मित अवकल समीकरण: दो टंकियाँ, कला चित्र और आइगेन मान","tanks",{"md":MD[7]}],
  ["te","దశా చిత్రం: అవమందిత స్ప్రింగ్, యుగ్మ అవకల సమీకరణాలు","spring",{"md":MD[7]}],
  ["ta","கட்ட உருவப்படம்: இணைந்த வகைக்கெழுச் சமன்பாடுகள், இரண்டு தொட்டிகள்","tanks",{"md":MD[7]}],
  ["kn","ಹಂತ ಚಿತ್ರ: ಯುಗ್ಮ ಅವಕಲ ಸಮೀಕರಣಗಳು, ಕುಗ್ಗುವ ಸ್ಪ್ರಿಂಗ್","spring",{"md":MD[7]}],
  ["en","change of sign for a box design: x³ − 2x − 5 = 0 from 2 to 2.5","box",{"md":MD[0],"fn":FN[0],"a":2,"h":0.5}],
  ["en","fixed-point iteration cobweb: press cos on a calculator, x = cos x, x0 = 1, 8 iterations","calc",{"md":MD[1],"fn":FN[1],"a":1,"n":8}],
  ["en","newton-raphson: phone solver for x³ − 2x − 5 = 0, x0 = 1.5, 4 iterations","phone",{"md":MD[2],"fn":FN[0],"a":1.5,"n":4}],
  ["en","trapezium rule: area of a field under y = x³ − 2x − 5 from 2.5 to 4.5 with 4 strips","field",{"md":MD[3],"a":2.5,"n":4,"h":0.5}],
  ["en","simpson's rule for a river cross-section y = e^x − 3x from -2 to 0, 4 strips","river",{"md":MD[4],"fn":FN[2],"a":-2,"n":4,"h":0.5}],
  ["en","numerical method: euler steps for a growth model dy/dx = x + y, h = 0.2, 5 steps","growth",{"md":MD[6],"h":0.2,"n":5}],
  ["es","método de newton-raphson: solucionador del teléfono, x³ − 2x − 5, x0 = 2, 3 iteraciones","phone",{"md":MD[2],"a":2,"n":3}],
  ["es","diagrama de telaraña, punto fijo: calculadora x = cos x, x0 = 0.5, 6 iteraciones","calc",{"md":MD[1],"fn":FN[1],"a":0.5,"n":6}],
  ["hi","न्यूटन-रैफसन विधि: फ़ोन सॉल्वर x³ − 2x − 5, x0 = 2, 3 पुनरावृत्ति","phone",{"md":MD[2],"a":2,"n":3}],
  ["hi","समलंब नियम: खेत का क्षेत्रफल, 2 से 4 तक 4 पट्टियाँ","field",{"md":MD[3],"a":2,"n":4,"h":0.5}],
  ["te","స్థిర బిందు పునరావృతి: కాలిక్యులేటర్ x = cos x, x0 = 1.5, 5 పునరావృతాలు","calc",{"md":MD[1],"fn":FN[1],"a":1.5,"n":5}],
  ["te","సంఖ్యాత్మక పద్ధతి: పెరుగుదల నమూనా ఆయిలర్ సోపానాలు, h = 0.1, 6 సోపానాలు","growth",{"md":MD[6],"h":0.1,"n":6}],
  ["ta","சிம்ப்சன் விதி: ஆற்றின் குறுக்குவெட்டு, e^x − 3x, -2 முதல் 0 வரை 4 பட்டைகள்","river",{"md":MD[4],"fn":FN[2],"a":-2,"n":4,"h":0.5}],
  ["ta","குறி மாற்றம்: பெட்டி வடிவமைப்பு x³ − 2x − 5, 2 முதல் 3 வரை","box",{"md":MD[0],"a":2,"h":1}],
  ["kn","ನ್ಯೂಟನ್-ರಾಫ್ಸನ್ ವಿಧಾನ: ಫೋನ್ ಪರಿಹಾರಕ x³ − 2x − 5, x0 = 3, 5 ಪುನರಾವರ್ತನೆ","phone",{"md":MD[2],"a":3,"n":5}],
  ["kn","ಸಮಲಂಬ ನಿಯಮ: ಹೊಲದ ವಿಸ್ತೀರ್ಣ, 2.5 ರಿಂದ 4.5 ವರೆಗೆ 4 ಪಟ್ಟಿಗಳು","field",{"md":MD[3],"a":2.5,"n":4,"h":0.5}]
],
i18n:{
 en:{
  "p.sys":"system x′ = Ax","ex.spring":"🚗 Car suspension: second-order equation as a system","ex.tanks":"🛢️ Two linked tanks: coupled equations","v.sys":"system","v.type":"equilibrium at (0, 0)","w.and":"and","c.m.sys":"phase plane: x′ = Ax and Euler steps","c.exact":"exact path","c.eul":"Euler steps","c.evec":"eigenvector lines","ty.ss":"stable spiral","ty.us":"unstable spiral","ty.cen":"centre","ty.sad":"saddle (unstable)","ty.sn":"stable node","ty.un":"unstable node","ts.1so":"The second-order equation {eq} becomes two first-order equations by setting y = x′: x′ = y and y′ = x″. Now one point (x, y) moves in the phase plane.","ts.1":"The system {eq} is coupled: the rate of change of x depends on y and the rate of change of y depends on x, so both are solved together.","ts.2":"The eigenvalues of A are {l} (trace {tr}, determinant {det}): the origin is a {ty}.","ts.3.ss":"Complex eigenvalues with negative real part: paths spiral in to the origin, like a damped oscillation.","ts.3.us":"Complex eigenvalues with positive real part: paths spiral outwards, the oscillation grows.","ts.3.cen":"Purely imaginary eigenvalues: paths are closed loops, undamped oscillation (simple harmonic motion).","ts.3.sad":"One positive and one negative eigenvalue: paths come in along one eigenvector line and leave along the other.","ts.3.sn":"Two negative eigenvalues: every path heads straight into the origin, with no oscillation.","ts.3.un":"Two positive eigenvalues: every path moves away from the origin.","ts.4":"Euler for a system steps both variables at once: xₙ₊₁ = xₙ + h·x′ₙ and yₙ₊₁ = yₙ + h·y′ₙ. With h = {h} and {n} steps it reaches ({x}, {y}) at t = {T}, {err} from the exact point.","t4.spring":"A car's suspension is a damped spring: engineers check the eigenvalues so that a bump dies away quickly without bouncing.","t4.tanks":"Salt water flowing between two linked tanks gives coupled equations; the same maths models drug levels in blood and tissue.","qs1":"On the board: for {s} with x = {x}, y = {y} at t = 0, take one Euler step with h = {h}. What kind of equilibrium is (0, 0)?","qs2":"Find the eigenvalues of {s} and classify the equilibrium at the origin.","qs3":"A spring obeys x″ + {k}x′ + {w}x = 0 with x = {x}, x′ = 0 at t = 0. Use Euler's method with h = {h} for two steps.","ss3":"let v = x′: x′ = v, v′ = −{w}x − {k}v",
  "name":"Numerical Methods: Roots, Iteration and Approximate Integrals",
  "fsub":"when algebra cannot solve it, approximate: trap a root, iterate towards it, or add up strips",
  "idea":"Many equations and integrals have no exact formula. A change of sign traps a root; fixed-point iteration xₙ₊₁ = g(xₙ) and Newton–Raphson home in on it; the trapezium, mid-ordinate and Simpson rules add up strips; Euler's method steps along a slope field. Each can fail, and spotting when is part of the skill.",
  "p.md":"method","p.fn":"function f(x)","p.a":"start x₀ or lower limit a","p.h":"step or strip width h","p.n":"iterations or strips n",
  "ex.box":"📦 Box design: trap the root (change of sign)","ex.calc":"🧮 Pressing cos again and again (cobweb)","ex.phone":"📱 How a phone solver finds roots (Newton–Raphson)","ex.field":"🌾 Area of a field from widths (trapezium rule)","ex.river":"🌊 River cross-section (Simpson's rule)","ex.growth":"📈 Growth model step by step (Euler)",
  "v.sign":"sign change?","v.state":"status","v.est":"estimate","v.exact":"exact","v.err":"error","v.euler":"Euler",
  "w.yes":"yes","w.no":"no","w.fail":"fails","w.conv":"converged","w.more":"needs more steps",
  "c.m.sgn":"change of sign","c.m.fix":"fixed-point iteration","c.m.nr":"Newton–Raphson","c.m.trap":"trapezium rule","c.m.simp":"Simpson's rule","c.m.mid":"mid-ordinate rule","c.m.eul":"Euler's method",
  "c.root":"sign change: root inside","c.noroot":"no sign change","c.flat":"f′(x) = 0: stops","c.div":"diverges",
  "t1.sgn":"f({a}) = {fa} and f({b}) = {fb} have opposite signs, and f = {F} is continuous, so a root lies between {a} and {b}.",
  "t1.sgnN":"f({a}) = {fa} and f({b}) = {fb} have the same sign: no sign change. There may still be two roots inside (try eˣ − 3x on [0, 2]).",
  "t2.sgn":"Change of sign fails at a repeated root (the curve touches the axis) and across an asymptote such as 1 ÷ (x − 1), which changes sign with no root.",
  "t1.fix":"Rearranging f(x) = 0 as x = {G} and iterating {n} times gives x ≈ {x}; here |g′(x)| = |{gd}|.",
  "t1.fixF":"x = {G} runs away from the root: the iteration diverges.",
  "t2.fix":"It converges when |g′(x)| < 1 near the root: g′ > 0 gives a staircase, g′ < 0 gives a cobweb. Different rearrangements behave differently.",
  "t1.nr":"Newton–Raphson from x₀ = {a}: each tangent hits the axis closer to the root; after {n} steps x ≈ {x}.",
  "t1.nrF":"From x₀ = {a} Newton–Raphson fails: a tangent is flat (f′(x) = 0) or the values shoot away.",
  "t2.nr":"Near a root the number of correct digits roughly doubles each step. It fails when f′(xₙ) ≈ 0, or when the start is near a turning point.",
  "t1.trap":"With n = {N} strips of width h = {h}, the trapezium rule gives {est}; the exact area is {exa}, error {err}.",
  "t1.simp":"Simpson's rule with n = {N} (even) strips fits parabolas: {est} against the exact {exa}, error only {err}.",
  "t1.mid":"The mid-ordinate rule uses the height at the middle of each strip: {est} against the exact {exa}, error {err}.",
  "t2.trapU":"Here the curve is concave up (f″ > 0): trapezia lie above it, so the rule overestimates. Halving h cuts the error to about a quarter.",
  "t2.trapD":"Here the curve is concave down (f″ < 0): trapezia lie below it, so the rule underestimates. Halving h cuts the error to about a quarter.",
  "t2.midU":"For a concave-up curve the mid-ordinate rule underestimates — the opposite of the trapezium rule — so the true value lies between them.",
  "t2.midD":"For a concave-down curve the mid-ordinate rule overestimates — the opposite of the trapezium rule — so the true value lies between them.",
  "t2.simp":"Simpson's rule is exact for cubics and its error falls like h⁴: halving h makes it about 16 times smaller.",
  "t1.eul":"Euler with h = {h}: after {n} steps, at x = {X}, y ≈ {Y}; the exact value is {E}.",
  "t2.eul":"Each step follows the slope at the start of the step: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). On a curving solution it falls behind; smaller h means smaller error.",
  "t3":"Ask: how would you check this answer? Change n or h and see whether the result settles.",
  "t4.box":"Engineers trap a design value between two trials whose errors have opposite signs, then narrow the interval.",
  "t4.calc":"Type any number, then press cos over and over (radians): the display settles on 0.739085…, the root of x = cos x.",
  "t4.phone":"Calculators, phones and spreadsheets solve equations with Newton–Raphson in a handful of steps.",
  "t4.field":"Surveyors measure widths of an irregular field every few metres and add trapezia to get its area.",
  "t4.river":"Hydrologists use Simpson's rule on depth readings across a river to find the cross-section and the flow.",
  "t4.growth":"Weather, population and game-physics programs move a model forward in small Euler-type time steps.",
  "q1.sgn":"On the board: f(x) = {F}. Does f change sign on [{a}, {b}]? What can you conclude?",
  "q1.fix":"On the board: iterate xₙ₊₁ = {G} from x₀ = {a}. Find x₁ to x₄.",
  "q1.nr":"On the board: use Newton–Raphson on f(x) = {F} from x₀ = {a}. Find x₁ to x₄.",
  "q1.int":"On the board: estimate ∫ ({F}) dx from {a} to {b} by the {m} with h = {h}.",
  "q1.eul":"On the board: dy/dx = x + y, y(0) = 1. Use Euler's method with h = {h} for {n} steps.",
  "q2":"Show that x³ + x − {k} = 0 has a root between {a} and {b}.",
  "q3":"Use xₙ₊₁ = cos xₙ with x₀ = {x} (radians) to find x₃.",
  "q4":"Use Newton–Raphson on x² − {k} = 0 from x₀ = {x} to find x₂, an estimate of √{k}.",
  "q5":"Use the trapezium rule with {n} strips to estimate ∫ √(1 + x³) dx from 0 to {b}.",
  "q6":"dy/dx = x + y, y(0) = 1. Use Euler's method with h = {h} to estimate y after two steps.",
  "s.ch":"sign change and f is continuous, so a root lies in ({a}, {b})","s.noch":"no sign change on this interval"
 },
 es:{
  "p.sys":"sistema x′ = Ax","ex.spring":"🚗 Suspensión de un coche: ecuación de segundo orden como sistema","ex.tanks":"🛢️ Dos depósitos unidos: ecuaciones acopladas","v.sys":"sistema","v.type":"equilibrio en (0, 0)","w.and":"y","c.m.sys":"plano de fase: x′ = Ax y pasos de Euler","c.exact":"trayectoria exacta","c.eul":"pasos de Euler","c.evec":"rectas de vectores propios","ty.ss":"espiral estable","ty.us":"espiral inestable","ty.cen":"centro","ty.sad":"punto de silla (inestable)","ty.sn":"nodo estable","ty.un":"nodo inestable","ts.1so":"La ecuación de segundo orden {eq} se convierte en dos de primer orden con y = x′: x′ = y e y′ = x″. Ahora un punto (x, y) se mueve en el plano de fase.","ts.1":"El sistema {eq} está acoplado: la variación de x depende de y y la de y depende de x, así que se resuelven juntas.","ts.2":"Los valores propios de A son {l} (traza {tr}, determinante {det}): el origen es un {ty}.","ts.3.ss":"Valores propios complejos con parte real negativa: las trayectorias giran hacia el origen, como una oscilación amortiguada.","ts.3.us":"Valores propios complejos con parte real positiva: las trayectorias giran hacia fuera, la oscilación crece.","ts.3.cen":"Valores propios imaginarios puros: trayectorias cerradas, oscilación sin amortiguar (movimiento armónico simple).","ts.3.sad":"Un valor propio positivo y otro negativo: las trayectorias llegan por una recta propia y se van por la otra.","ts.3.sn":"Dos valores propios negativos: toda trayectoria va directa al origen, sin oscilar.","ts.3.un":"Dos valores propios positivos: toda trayectoria se aleja del origen.","ts.4":"Euler para un sistema avanza las dos variables a la vez: xₙ₊₁ = xₙ + h·x′ₙ e yₙ₊₁ = yₙ + h·y′ₙ. Con h = {h} y {n} pasos llega a ({x}, {y}) en t = {T}, a {err} del punto exacto.","t4.spring":"La suspensión de un coche es un muelle amortiguado: los ingenieros miran los valores propios para que un bache se apague rápido sin rebotar.","t4.tanks":"El agua salada que pasa entre dos depósitos unidos da ecuaciones acopladas; las mismas modelan un fármaco en sangre y tejidos.","qs1":"En la pizarra: para {s} con x = {x}, y = {y} en t = 0, da un paso de Euler con h = {h}. ¿Qué tipo de equilibrio es (0, 0)?","qs2":"Halla los valores propios de {s} y clasifica el equilibrio en el origen.","qs3":"Un muelle cumple x″ + {k}x′ + {w}x = 0 con x = {x}, x′ = 0 en t = 0. Usa el método de Euler con h = {h} dos pasos.","ss3":"sea v = x′: x′ = v, v′ = −{w}x − {k}v",
  "name":"Métodos numéricos: raíces, iteración e integrales aproximadas",
  "fsub":"cuando el álgebra no lo resuelve, aproxima: encierra una raíz, itera hacia ella o suma franjas",
  "idea":"Muchas ecuaciones e integrales no tienen fórmula exacta. Un cambio de signo encierra una raíz; la iteración de punto fijo xₙ₊₁ = g(xₙ) y Newton–Raphson se acercan a ella; las reglas del trapecio, del punto medio y de Simpson suman franjas; el método de Euler avanza sobre un campo de pendientes. Todos pueden fallar, y saber cuándo es parte de la habilidad.",
  "p.md":"método","p.fn":"función f(x)","p.a":"inicio x₀ o límite inferior a","p.h":"paso o ancho de franja h","p.n":"iteraciones o franjas n",
  "ex.box":"📦 Diseño de una caja: encerrar la raíz (cambio de signo)","ex.calc":"🧮 Pulsar cos una y otra vez (telaraña)","ex.phone":"📱 Cómo halla raíces un teléfono (Newton–Raphson)","ex.field":"🌾 Área de un campo con anchos (regla del trapecio)","ex.river":"🌊 Sección de un río (regla de Simpson)","ex.growth":"📈 Modelo de crecimiento paso a paso (Euler)",
  "v.sign":"¿cambio de signo?","v.state":"estado","v.est":"estimación","v.exact":"exacto","v.err":"error","v.euler":"método de Euler",
  "w.yes":"sí","w.no":"no","w.fail":"falla","w.conv":"convergió","w.more":"faltan pasos",
  "c.m.sgn":"cambio de signo","c.m.fix":"iteración de punto fijo","c.m.nr":"método de Newton–Raphson","c.m.trap":"regla del trapecio","c.m.simp":"regla de Simpson","c.m.mid":"regla del punto medio","c.m.eul":"método de Euler",
  "c.root":"cambio de signo: hay raíz","c.noroot":"sin cambio de signo","c.flat":"f′(x) = 0: se detiene","c.div":"diverge",
  "t1.sgn":"f({a}) = {fa} y f({b}) = {fb} tienen signos opuestos y f = {F} es continua, así que hay una raíz entre {a} y {b}.",
  "t1.sgnN":"f({a}) = {fa} y f({b}) = {fb} tienen el mismo signo: no hay cambio de signo. Aun así puede haber dos raíces dentro (prueba eˣ − 3x en [0, 2]).",
  "t2.sgn":"El cambio de signo falla en una raíz doble (la curva toca el eje) y al cruzar una asíntota como 1 ÷ (x − 1), que cambia de signo sin raíz.",
  "t1.fix":"Reescribiendo f(x) = 0 como x = {G} e iterando {n} veces se obtiene x ≈ {x}; aquí |g′(x)| = |{gd}|.",
  "t1.fixF":"x = {G} se aleja de la raíz: la iteración diverge.",
  "t2.fix":"Converge cuando |g′(x)| < 1 cerca de la raíz: g′ > 0 da una escalera, g′ < 0 una telaraña. Cada reordenación se comporta distinto.",
  "t1.nr":"Newton–Raphson desde x₀ = {a}: cada tangente corta el eje más cerca de la raíz; tras {n} pasos x ≈ {x}.",
  "t1.nrF":"Desde x₀ = {a} Newton–Raphson falla: una tangente es horizontal (f′(x) = 0) o los valores se disparan.",
  "t2.nr":"Cerca de la raíz el número de cifras correctas casi se duplica en cada paso. Falla si f′(xₙ) ≈ 0 o si se empieza cerca de un máximo o un mínimo.",
  "t1.trap":"Con n = {N} franjas de ancho h = {h}, la regla del trapecio da {est}; el área exacta es {exa}, con error {err}.",
  "t1.simp":"La regla de Simpson con n = {N} franjas (par) ajusta parábolas: {est} frente al exacto {exa}, error de solo {err}.",
  "t1.mid":"La regla del punto medio usa la altura en el centro de cada franja: {est} frente al exacto {exa}, error {err}.",
  "t2.trapU":"Aquí la curva es cóncava hacia arriba (f″ > 0): los trapecios quedan por encima y la regla sobreestima. Reducir h a la mitad deja el error en un cuarto.",
  "t2.trapD":"Aquí la curva es cóncava hacia abajo (f″ < 0): los trapecios quedan por debajo y la regla subestima. Reducir h a la mitad deja el error en un cuarto.",
  "t2.midU":"En una curva cóncava hacia arriba la regla del punto medio subestima — lo contrario que el trapecio — así que el valor real queda entre ambas.",
  "t2.midD":"En una curva cóncava hacia abajo la regla del punto medio sobreestima — lo contrario que el trapecio — así que el valor real queda entre ambas.",
  "t2.simp":"La regla de Simpson es exacta para cúbicas y su error baja como h⁴: con h a la mitad es unas 16 veces menor.",
  "t1.eul":"Euler con h = {h}: tras {n} pasos, en x = {X}, y ≈ {Y}; el valor exacto es {E}.",
  "t2.eul":"Cada paso sigue la pendiente al inicio del paso: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). En una solución curva se queda atrás; un h menor da menos error.",
  "t3":"Pregunta: ¿cómo comprobarías esta respuesta? Cambia n o h y mira si el resultado se estabiliza.",
  "t4.box":"Los ingenieros encierran un valor de diseño entre dos pruebas con errores de signo opuesto y luego estrechan el intervalo.",
  "t4.calc":"Escribe cualquier número y pulsa cos una y otra vez (radianes): la pantalla se fija en 0.739085…, la raíz de x = cos x.",
  "t4.phone":"Calculadoras, teléfonos y hojas de cálculo resuelven ecuaciones con Newton–Raphson en pocos pasos.",
  "t4.field":"Los topógrafos miden anchos de un campo irregular cada pocos metros y suman trapecios para hallar su área.",
  "t4.river":"Los hidrólogos aplican la regla de Simpson a profundidades medidas a lo ancho de un río para hallar la sección y el caudal.",
  "t4.growth":"Los programas de clima, poblaciones y física de videojuegos avanzan el modelo en pequeños pasos tipo Euler.",
  "q1.sgn":"En la pizarra: f(x) = {F}. ¿Cambia f de signo en [{a}, {b}]? ¿Qué puedes concluir?",
  "q1.fix":"En la pizarra: itera xₙ₊₁ = {G} desde x₀ = {a}. Halla de x₁ a x₄.",
  "q1.nr":"En la pizarra: aplica Newton–Raphson a f(x) = {F} desde x₀ = {a}. Halla de x₁ a x₄.",
  "q1.int":"En la pizarra: estima ∫ ({F}) dx de {a} a {b} con la {m} y h = {h}.",
  "q1.eul":"En la pizarra: dy/dx = x + y, y(0) = 1. Usa el método de Euler con h = {h} durante {n} pasos.",
  "q2":"Demuestra que x³ + x − {k} = 0 tiene una raíz entre {a} y {b}.",
  "q3":"Usa xₙ₊₁ = cos xₙ con x₀ = {x} (radianes) para hallar x₃.",
  "q4":"Aplica Newton–Raphson a x² − {k} = 0 desde x₀ = {x} para hallar x₂, una estimación de √{k}.",
  "q5":"Usa la regla del trapecio con {n} franjas para estimar ∫ √(1 + x³) dx de 0 a {b}.",
  "q6":"dy/dx = x + y, y(0) = 1. Usa el método de Euler con h = {h} para estimar y tras dos pasos.",
  "s.ch":"hay cambio de signo y f es continua, así que hay una raíz en ({a}, {b})","s.noch":"no hay cambio de signo en este intervalo"
 },
 hi:{
  "p.sys":"निकाय x′ = Ax","ex.spring":"🚗 कार का सस्पेंशन: द्वितीय कोटि समीकरण निकाय के रूप में","ex.tanks":"🛢️ दो जुड़ी टंकियाँ: युग्मित समीकरण","v.sys":"निकाय","v.type":"(0, 0) पर साम्य","w.and":"और","c.m.sys":"कला तल: x′ = Ax और ऑयलर चरण","c.exact":"यथार्थ पथ","c.eul":"ऑयलर चरण","c.evec":"आइगेन सदिश रेखाएँ","ty.ss":"स्थायी सर्पिल","ty.us":"अस्थायी सर्पिल","ty.cen":"केंद्र","ty.sad":"काठी बिंदु (अस्थायी)","ty.sn":"स्थायी नोड","ty.un":"अस्थायी नोड","ts.1so":"द्वितीय कोटि समीकरण {eq}, y = x′ रखने पर दो प्रथम कोटि समीकरण बन जाता है: x′ = y और y′ = x″। अब एक बिंदु (x, y) कला तल में चलता है।","ts.1":"निकाय {eq} युग्मित है: x के बदलने की दर y पर और y की दर x पर निर्भर है, इसलिए दोनों साथ हल होते हैं।","ts.2":"A के आइगेन मान {l} हैं (अनुरेख {tr}, सारणिक {det}): मूल बिंदु एक {ty} है।","ts.3.ss":"ऋणात्मक वास्तविक भाग वाले सम्मिश्र आइगेन मान: पथ घूमते हुए मूल बिंदु में जाते हैं, अवमंदित दोलन की तरह।","ts.3.us":"धनात्मक वास्तविक भाग वाले सम्मिश्र आइगेन मान: पथ बाहर की ओर घूमते हैं, दोलन बढ़ता है।","ts.3.cen":"शुद्ध काल्पनिक आइगेन मान: पथ बंद लूप हैं, बिना अवमंदन का दोलन (सरल आवर्त गति)।","ts.3.sad":"एक धनात्मक और एक ऋणात्मक आइगेन मान: पथ एक आइगेन रेखा से आते हैं और दूसरी पर निकल जाते हैं।","ts.3.sn":"दो ऋणात्मक आइगेन मान: हर पथ सीधा मूल बिंदु में जाता है, कोई दोलन नहीं।","ts.3.un":"दो धनात्मक आइगेन मान: हर पथ मूल बिंदु से दूर जाता है।","ts.4":"निकाय के लिए ऑयलर दोनों चर एक साथ बढ़ाता है: xₙ₊₁ = xₙ + h·x′ₙ और yₙ₊₁ = yₙ + h·y′ₙ। h = {h} और {n} चरणों में यह t = {T} पर ({x}, {y}) तक पहुँचता है, यथार्थ बिंदु से {err} दूर।","t4.spring":"कार का सस्पेंशन एक अवमंदित स्प्रिंग है: इंजीनियर आइगेन मान जाँचते हैं ताकि झटका बिना उछले जल्दी शांत हो।","t4.tanks":"दो जुड़ी टंकियों के बीच बहता नमकीन पानी युग्मित समीकरण देता है; यही गणित रक्त और ऊतक में दवा का स्तर बताता है।","qs1":"बोर्ड पर: {s} के लिए, t = 0 पर x = {x}, y = {y}, h = {h} से एक ऑयलर चरण लो। (0, 0) किस प्रकार का साम्य है?","qs2":"{s} के आइगेन मान निकालो और मूल बिंदु के साम्य का प्रकार बताओ।","qs3":"एक स्प्रिंग x″ + {k}x′ + {w}x = 0 का पालन करती है, t = 0 पर x = {x}, x′ = 0। h = {h} से ऑयलर विधि के दो चरण लो।","ss3":"v = x′ रखो: x′ = v, v′ = −{w}x − {k}v",
  "name":"संख्यात्मक विधियाँ: मूल, पुनरावृत्ति और सन्निकट समाकल",
  "fsub":"जब बीजगणित हल न दे, सन्निकटन करें: मूल को घेरें, उसकी ओर पुनरावृत्ति करें, या पट्टियाँ जोड़ें",
  "idea":"कई समीकरणों और समाकलों का कोई सटीक सूत्र नहीं होता। चिह्न परिवर्तन मूल को घेरता है; स्थिर बिंदु पुनरावृत्ति xₙ₊₁ = g(xₙ) और न्यूटन–रैफसन उसके पास पहुँचते हैं; समलंब, मध्य-कोटि और सिम्पसन नियम पट्टियाँ जोड़ते हैं; ऑयलर विधि ढाल क्षेत्र पर कदम बढ़ाती है। हर विधि विफल हो सकती है, और कब — यह पहचानना भी कौशल है।",
  "p.md":"विधि","p.fn":"फलन f(x)","p.a":"आरंभ x₀ या निम्न सीमा a","p.h":"कदम या पट्टी चौड़ाई h","p.n":"पुनरावृत्तियाँ या पट्टियाँ n",
  "ex.box":"📦 डिब्बे का डिज़ाइन: मूल को घेरें (चिह्न परिवर्तन)","ex.calc":"🧮 बार-बार कोज्या बटन दबाना (मकड़जाल)","ex.phone":"📱 फ़ोन मूल कैसे निकालता है (न्यूटन–रैफसन)","ex.field":"🌾 चौड़ाइयों से खेत का क्षेत्रफल (समलंब नियम)","ex.river":"🌊 नदी का अनुप्रस्थ काट (सिम्पसन नियम)","ex.growth":"📈 कदम-दर-कदम वृद्धि मॉडल (ऑयलर)",
  "v.sign":"चिह्न परिवर्तन?","v.state":"स्थिति","v.est":"अनुमान","v.exact":"सटीक","v.err":"त्रुटि","v.euler":"ऑयलर",
  "w.yes":"हाँ","w.no":"नहीं","w.fail":"विफल","w.conv":"अभिसारी","w.more":"और कदम चाहिए",
  "c.m.sgn":"चिह्न परिवर्तन","c.m.fix":"स्थिर बिंदु पुनरावृत्ति","c.m.nr":"न्यूटन–रैफसन","c.m.trap":"समलंब नियम","c.m.simp":"सिम्पसन नियम","c.m.mid":"मध्य-कोटि नियम","c.m.eul":"ऑयलर विधि",
  "c.root":"चिह्न परिवर्तन: भीतर मूल","c.noroot":"चिह्न परिवर्तन नहीं","c.flat":"f′(x) = 0: रुक गया","c.div":"अपसारी",
  "t1.sgn":"f({a}) = {fa} और f({b}) = {fb} के चिह्न विपरीत हैं, और f = {F} सतत है, इसलिए {a} और {b} के बीच एक मूल है।",
  "t1.sgnN":"f({a}) = {fa} और f({b}) = {fb} के चिह्न समान हैं: चिह्न परिवर्तन नहीं। फिर भी भीतर दो मूल हो सकते हैं ([0, 2] पर eˣ − 3x आज़माएँ)।",
  "t2.sgn":"चिह्न परिवर्तन विधि दोहरे मूल पर (वक्र अक्ष को छूता है) और 1 ÷ (x − 1) जैसी अनंतस्पर्शी के पार विफल होती है, जहाँ बिना मूल के चिह्न बदलता है।",
  "t1.fix":"f(x) = 0 को x = {G} लिखकर {n} बार पुनरावृत्ति से x ≈ {x}; यहाँ |g′(x)| = |{gd}|।",
  "t1.fixF":"x = {G} मूल से दूर भागता है: पुनरावृत्ति अपसारी है।",
  "t2.fix":"मूल के पास |g′(x)| < 1 हो तो अभिसरण होता है: g′ > 0 पर सीढ़ी, g′ < 0 पर मकड़जाल बनता है। अलग पुनर्व्यवस्थाएँ अलग व्यवहार करती हैं।",
  "t1.nr":"x₀ = {a} से न्यूटन–रैफसन: हर स्पर्श रेखा अक्ष को मूल के और पास काटती है; {n} कदमों बाद x ≈ {x}।",
  "t1.nrF":"x₀ = {a} से न्यूटन–रैफसन विफल: कोई स्पर्श रेखा क्षैतिज है (f′(x) = 0) या मान दूर भाग जाते हैं।",
  "t2.nr":"मूल के पास हर कदम पर सही अंकों की संख्या लगभग दोगुनी होती है। f′(xₙ) ≈ 0 होने पर, या मोड़ बिंदु के पास शुरू करने पर यह विफल होती है।",
  "t1.trap":"h = {h} चौड़ाई की n = {N} पट्टियों से समलंब नियम {est} देता है; सटीक क्षेत्रफल {exa}, त्रुटि {err}।",
  "t1.simp":"n = {N} (सम) पट्टियों से सिम्पसन नियम परवलय बैठाता है: सटीक {exa} के सामने {est}, त्रुटि केवल {err}।",
  "t1.mid":"मध्य-कोटि नियम हर पट्टी के बीच की ऊँचाई लेता है: सटीक {exa} के सामने {est}, त्रुटि {err}।",
  "t2.trapU":"यहाँ वक्र ऊपर की ओर अवतल है (f″ > 0): समलंब उसके ऊपर रहते हैं, इसलिए नियम अधिक अनुमान देता है। h आधा करने पर त्रुटि लगभग चौथाई।",
  "t2.trapD":"यहाँ वक्र नीचे की ओर अवतल है (f″ < 0): समलंब उसके नीचे रहते हैं, इसलिए नियम कम अनुमान देता है। h आधा करने पर त्रुटि लगभग चौथाई।",
  "t2.midU":"ऊपर की ओर अवतल वक्र पर मध्य-कोटि नियम कम अनुमान देता है — समलंब नियम का उल्टा — इसलिए सही मान दोनों के बीच है।",
  "t2.midD":"नीचे की ओर अवतल वक्र पर मध्य-कोटि नियम अधिक अनुमान देता है — समलंब नियम का उल्टा — इसलिए सही मान दोनों के बीच है।",
  "t2.simp":"सिम्पसन नियम घन फलनों के लिए सटीक है और उसकी त्रुटि h⁴ की तरह घटती है: h आधा करने पर लगभग 16 गुना कम।",
  "t1.eul":"h = {h} के साथ ऑयलर: {n} कदमों बाद x = {X} पर y ≈ {Y}; सटीक मान {E}।",
  "t2.eul":"हर कदम आरंभ बिंदु की ढाल पर चलता है: yₙ₊₁ = yₙ + h·f(xₙ, yₙ)। मुड़ते हल पर यह पीछे रह जाता है; छोटा h, कम त्रुटि।",
  "t3":"पूछें: इस उत्तर को कैसे जाँचेंगे? n या h बदलकर देखें कि परिणाम स्थिर होता है या नहीं।",
  "t4.box":"अभियंता डिज़ाइन मान को विपरीत चिह्न की त्रुटियों वाले दो प्रयासों के बीच घेरते हैं, फिर अंतराल छोटा करते हैं।",
  "t4.calc":"कोई भी संख्या लिखें, फिर बार-बार कोज्या बटन दबाएँ (रेडियन): प्रदर्शन 0.739085… पर ठहरता है, जो x = cos x का मूल है।",
  "t4.phone":"कैलकुलेटर, फ़ोन और स्प्रेडशीट कुछ ही कदमों में न्यूटन–रैफसन से समीकरण हल करते हैं।",
  "t4.field":"सर्वेक्षक अनियमित खेत की चौड़ाई हर कुछ मीटर पर मापकर समलंब जोड़ते हैं और क्षेत्रफल पाते हैं।",
  "t4.river":"जल वैज्ञानिक नदी के आर-पार गहराई मापों पर सिम्पसन नियम लगाकर अनुप्रस्थ काट और प्रवाह निकालते हैं।",
  "t4.growth":"मौसम, जनसंख्या और खेल भौतिकी के कार्यक्रम मॉडल को छोटे ऑयलर जैसे समय-कदमों में आगे बढ़ाते हैं।",
  "q1.sgn":"बोर्ड पर: f(x) = {F}। क्या [{a}, {b}] पर f का चिह्न बदलता है? आप क्या निष्कर्ष निकालते हैं?",
  "q1.fix":"बोर्ड पर: x₀ = {a} से xₙ₊₁ = {G} की पुनरावृत्ति करें। x₁ से x₄ ज्ञात करें।",
  "q1.nr":"बोर्ड पर: x₀ = {a} से f(x) = {F} पर न्यूटन–रैफसन लगाएँ। x₁ से x₄ ज्ञात करें।",
  "q1.int":"बोर्ड पर: {m} से h = {h} लेकर {a} से {b} तक ∫ ({F}) dx का अनुमान लगाएँ।",
  "q1.eul":"बोर्ड पर: dy/dx = x + y, y(0) = 1। h = {h} से {n} कदम ऑयलर विधि लगाएँ।",
  "q2":"दिखाएँ कि x³ + x − {k} = 0 का एक मूल {a} और {b} के बीच है।",
  "q3":"x₀ = {x} (रेडियन) से xₙ₊₁ = cos xₙ लेकर x₃ ज्ञात करें।",
  "q4":"x₀ = {x} से x² − {k} = 0 पर न्यूटन–रैफसन लगाकर x₂ ज्ञात करें, जो √{k} का अनुमान है।",
  "q5":"{n} पट्टियों के समलंब नियम से 0 से {b} तक ∫ √(1 + x³) dx का अनुमान लगाएँ।",
  "q6":"dy/dx = x + y, y(0) = 1। h = {h} से ऑयलर विधि लगाकर दो कदम बाद y का अनुमान लगाएँ।",
  "s.ch":"चिह्न बदलता है और f सतत है, इसलिए ({a}, {b}) में एक मूल है","s.noch":"इस अंतराल पर चिह्न परिवर्तन नहीं"
 },
 te:{
  "p.sys":"వ్యవస్థ x′ = Ax","ex.spring":"🚗 కారు సస్పెన్షన్: రెండో క్రమ సమీకరణం వ్యవస్థగా","ex.tanks":"🛢️ కలిపిన రెండు ట్యాంకులు: యుగ్మ సమీకరణాలు","v.sys":"వ్యవస్థ","v.type":"(0, 0) వద్ద సమతాస్థితి","w.and":"మరియు","c.m.sys":"దశా తలం: x′ = Ax, ఆయిలర్ దశలు","c.exact":"కచ్చితమైన దారి","c.eul":"ఆయిలర్ దశలు","c.evec":"ఐగెన్ సదిశ రేఖలు","ty.ss":"స్థిర సర్పిలం","ty.us":"అస్థిర సర్పిలం","ty.cen":"కేంద్రం","ty.sad":"జీను బిందువు (అస్థిరం)","ty.sn":"స్థిర నోడ్","ty.un":"అస్థిర నోడ్","ts.1so":"రెండో క్రమ సమీకరణం {eq} లో y = x′ అంటే రెండు మొదటి క్రమ సమీకరణాలు వస్తాయి: x′ = y, y′ = x″. ఇప్పుడు ఒక బిందువు (x, y) దశా తలంలో కదులుతుంది.","ts.1":"వ్యవస్థ {eq} యుగ్మమైనది: x మార్పు రేటు y పై, y మార్పు రేటు x పై ఆధారపడతాయి, కాబట్టి రెండింటినీ కలిపి సాధిస్తాం.","ts.2":"A ఐగెన్ విలువలు {l} (ట్రేస్ {tr}, నిర్ధారకం {det}): మూలబిందువు ఒక {ty}.","ts.3.ss":"ఋణ వాస్తవ భాగంతో సంకీర్ణ ఐగెన్ విలువలు: దారులు సుడితిరుగుతూ మూలబిందువులోకి వెళ్తాయి, అవమందిత డోలనంలా.","ts.3.us":"ధన వాస్తవ భాగంతో సంకీర్ణ ఐగెన్ విలువలు: దారులు బయటకు సుడితిరుగుతాయి, డోలనం పెరుగుతుంది.","ts.3.cen":"శుద్ధ కల్పిత ఐగెన్ విలువలు: దారులు మూసిన వలయాలు, అవమందనం లేని డోలనం (సరళ హరాత్మక చలనం).","ts.3.sad":"ఒక ధన, ఒక ఋణ ఐగెన్ విలువ: దారులు ఒక ఐగెన్ రేఖ వెంట వచ్చి మరొకదాని వెంట వెళ్లిపోతాయి.","ts.3.sn":"రెండు ఋణ ఐగెన్ విలువలు: ప్రతి దారి నేరుగా మూలబిందువులోకి, డోలనం లేకుండా.","ts.3.un":"రెండు ధన ఐగెన్ విలువలు: ప్రతి దారి మూలబిందువు నుంచి దూరంగా వెళ్తుంది.","ts.4":"వ్యవస్థకు ఆయిలర్ రెండు చరరాశులనూ ఒకేసారి ముందుకు జరుపుతుంది: xₙ₊₁ = xₙ + h·x′ₙ, yₙ₊₁ = yₙ + h·y′ₙ. h = {h}, {n} దశలతో t = {T} వద్ద ({x}, {y}) చేరుతుంది, కచ్చిత బిందువు నుంచి {err} దూరం.","t4.spring":"కారు సస్పెన్షన్ ఒక అవమందిత స్ప్రింగ్: గుంత తాకిడి ఎగరకుండా త్వరగా ఆగేలా ఇంజనీర్లు ఐగెన్ విలువలు చూస్తారు.","t4.tanks":"కలిపిన రెండు ట్యాంకుల మధ్య ఉప్పునీరు ప్రవహిస్తే యుగ్మ సమీకరణాలు వస్తాయి; అదే గణితం రక్తం, కణజాలంలో మందు స్థాయిని చెబుతుంది.","qs1":"బోర్డుపై: {s} కు t = 0 వద్ద x = {x}, y = {y}, h = {h} తో ఒక ఆయిలర్ దశ వేయండి. (0, 0) ఏ రకమైన సమతాస్థితి?","qs2":"{s} ఐగెన్ విలువలు కనుగొని మూలబిందువు వద్ద సమతాస్థితిని వర్గీకరించండి.","qs3":"ఒక స్ప్రింగ్ x″ + {k}x′ + {w}x = 0 పాటిస్తుంది, t = 0 వద్ద x = {x}, x′ = 0. h = {h} తో ఆయిలర్ పద్ధతి రెండు దశలు వేయండి.","ss3":"v = x′ అనుకోండి: x′ = v, v′ = −{w}x − {k}v",
  "name":"సంఖ్యాత్మక పద్ధతులు: మూలాలు, పునరావృతి, ఉజ్జాయింపు సమాకలనాలు",
  "fsub":"బీజగణితం సాధించలేనప్పుడు ఉజ్జాయించండి: మూలాన్ని బంధించండి, దాని వైపు పునరావృతం చేయండి, లేదా పట్టీలు కలపండి",
  "idea":"చాలా సమీకరణాలు, సమాకలనాలకు ఖచ్చిత సూత్రం ఉండదు. గుర్తు మార్పు మూలాన్ని బంధిస్తుంది; స్థిర బిందు పునరావృతి xₙ₊₁ = g(xₙ), న్యూటన్–రాఫ్సన్ దాని దగ్గరికి చేరతాయి; సమలంబ చతుర్భుజ, మధ్య కోటి, సింప్సన్ నియమాలు పట్టీలను కలుపుతాయి; ఆయిలర్ పద్ధతి వాలు క్షేత్రంపై అడుగులు వేస్తుంది. ప్రతిదీ విఫలం కావచ్చు, ఎప్పుడో గుర్తించడం కూడా నైపుణ్యమే.",
  "p.md":"పద్ధతి","p.fn":"ప్రమేయం f(x)","p.a":"ప్రారంభం x₀ లేదా దిగువ హద్దు a","p.h":"అడుగు లేదా పట్టీ వెడల్పు h","p.n":"పునరావృతాలు లేదా పట్టీలు n",
  "ex.box":"📦 పెట్టె రూపకల్పన: మూలాన్ని బంధించు (గుర్తు మార్పు)","ex.calc":"🧮 మళ్లీ మళ్లీ కొసైన్ బటన్ (సాలెగూడు)","ex.phone":"📱 ఫోన్ మూలాలను ఎలా కనుగొంటుంది (న్యూటన్–రాఫ్సన్)","ex.field":"🌾 వెడల్పులతో పొలం వైశాల్యం (సమలంబ చతుర్భుజ నియమం)","ex.river":"🌊 నది అడ్డుకోత (సింప్సన్ నియమం)","ex.growth":"📈 అడుగు అడుగుగా పెరుగుదల నమూనా (ఆయిలర్)",
  "v.sign":"గుర్తు మారిందా?","v.state":"స్థితి","v.est":"అంచనా","v.exact":"ఖచ్చిత విలువ","v.err":"దోషం","v.euler":"ఆయిలర్",
  "w.yes":"అవును","w.no":"లేదు","w.fail":"విఫలం","w.conv":"అభిసరించింది","w.more":"మరిన్ని అడుగులు కావాలి",
  "c.m.sgn":"గుర్తు మార్పు","c.m.fix":"స్థిర బిందు పునరావృతి","c.m.nr":"న్యూటన్–రాఫ్సన్","c.m.trap":"సమలంబ చతుర్భుజ నియమం","c.m.simp":"సింప్సన్ నియమం","c.m.mid":"మధ్య కోటి నియమం","c.m.eul":"ఆయిలర్ పద్ధతి",
  "c.root":"గుర్తు మార్పు: లోపల మూలం","c.noroot":"గుర్తు మార్పు లేదు","c.flat":"f′(x) = 0: ఆగిపోయింది","c.div":"అపసరిస్తుంది",
  "t1.sgn":"f({a}) = {fa}, f({b}) = {fb} వ్యతిరేక గుర్తులు, f = {F} అవిచ్ఛిన్నం, కాబట్టి {a}, {b} మధ్య ఒక మూలం ఉంది.",
  "t1.sgnN":"f({a}) = {fa}, f({b}) = {fb} ఒకే గుర్తు: గుర్తు మార్పు లేదు. అయినా లోపల రెండు మూలాలు ఉండవచ్చు ([0, 2] పై eˣ − 3x ప్రయత్నించండి).",
  "t2.sgn":"పునరావృత మూలం వద్ద (వక్రం అక్షాన్ని తాకుతుంది), 1 ÷ (x − 1) లాంటి అనంత స్పర్శరేఖ దాటేటప్పుడు (మూలం లేకుండా గుర్తు మారుతుంది) గుర్తు మార్పు విఫలమవుతుంది.",
  "t1.fix":"f(x) = 0 ను x = {G} గా రాసి {n} సార్లు పునరావృతం చేస్తే x ≈ {x}; ఇక్కడ |g′(x)| = |{gd}|.",
  "t1.fixF":"x = {G} మూలం నుంచి దూరమవుతుంది: పునరావృతి అపసరిస్తుంది.",
  "t2.fix":"మూలం దగ్గర |g′(x)| < 1 అయితే అభిసరిస్తుంది: g′ > 0 మెట్ల ఆకారం, g′ < 0 సాలెగూడు ఇస్తుంది. వేర్వేరు పునర్వ్యవస్థీకరణలు వేర్వేరుగా ప్రవర్తిస్తాయి.",
  "t1.nr":"x₀ = {a} నుంచి న్యూటన్–రాఫ్సన్: ప్రతి స్పర్శరేఖ అక్షాన్ని మూలానికి మరింత దగ్గరగా ఖండిస్తుంది; {n} అడుగుల తర్వాత x ≈ {x}.",
  "t1.nrF":"x₀ = {a} నుంచి న్యూటన్–రాఫ్సన్ విఫలం: ఒక స్పర్శరేఖ సమతలం (f′(x) = 0) లేదా విలువలు దూరంగా పోతాయి.",
  "t2.nr":"మూలం దగ్గర ప్రతి అడుగుకూ సరైన అంకెల సంఖ్య దాదాపు రెట్టింపవుతుంది. f′(xₙ) ≈ 0 అయితే, లేదా మలుపు బిందువు దగ్గర మొదలుపెడితే విఫలమవుతుంది.",
  "t1.trap":"h = {h} వెడల్పు n = {N} పట్టీలతో సమలంబ చతుర్భుజ నియమం {est} ఇస్తుంది; ఖచ్చిత వైశాల్యం {exa}, దోషం {err}.",
  "t1.simp":"n = {N} (సరి) పట్టీలతో సింప్సన్ నియమం పరావలయాలు అమరుస్తుంది: ఖచ్చిత {exa} కి {est}, దోషం కేవలం {err}.",
  "t1.mid":"మధ్య కోటి నియమం ప్రతి పట్టీ మధ్యలోని ఎత్తు వాడుతుంది: ఖచ్చిత {exa} కి {est}, దోషం {err}.",
  "t2.trapU":"ఇక్కడ వక్రం పైకి పుటాకారం (f″ > 0): సమలంబాలు దానిపైన ఉంటాయి, కాబట్టి నియమం ఎక్కువ అంచనా ఇస్తుంది. h సగం చేస్తే దోషం దాదాపు నాలుగో వంతు.",
  "t2.trapD":"ఇక్కడ వక్రం కిందికి పుటాకారం (f″ < 0): సమలంబాలు దాని కింద ఉంటాయి, కాబట్టి నియమం తక్కువ అంచనా ఇస్తుంది. h సగం చేస్తే దోషం దాదాపు నాలుగో వంతు.",
  "t2.midU":"పైకి పుటాకార వక్రంపై మధ్య కోటి నియమం తక్కువ అంచనా ఇస్తుంది — సమలంబ నియమానికి వ్యతిరేకం — కాబట్టి నిజ విలువ రెండింటి మధ్య ఉంటుంది.",
  "t2.midD":"కిందికి పుటాకార వక్రంపై మధ్య కోటి నియమం ఎక్కువ అంచనా ఇస్తుంది — సమలంబ నియమానికి వ్యతిరేకం — కాబట్టి నిజ విలువ రెండింటి మధ్య ఉంటుంది.",
  "t2.simp":"సింప్సన్ నియమం ఘనాలకు ఖచ్చితం, దాని దోషం h⁴ లా తగ్గుతుంది: h సగం చేస్తే దాదాపు 16 రెట్లు తక్కువ.",
  "t1.eul":"h = {h} తో ఆయిలర్: {n} అడుగుల తర్వాత x = {X} వద్ద y ≈ {Y}; ఖచ్చిత విలువ {E}.",
  "t2.eul":"ప్రతి అడుగు ప్రారంభ బిందువు వాలును అనుసరిస్తుంది: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). వంగే సాధనపై వెనుకబడుతుంది; చిన్న h అంటే తక్కువ దోషం.",
  "t3":"అడగండి: ఈ సమాధానాన్ని ఎలా సరిచూస్తారు? n లేదా h మార్చి ఫలితం స్థిరపడుతుందో చూడండి.",
  "t4.box":"ఇంజినీర్లు వ్యతిరేక గుర్తు దోషాలున్న రెండు ప్రయత్నాల మధ్య రూపకల్పన విలువను బంధించి, అంతరాన్ని తగ్గిస్తారు.",
  "t4.calc":"ఏదైనా సంఖ్య టైప్ చేసి మళ్లీ మళ్లీ కొసైన్ బటన్ నొక్కండి (రేడియన్లు): తెర 0.739085… వద్ద స్థిరపడుతుంది, అది x = cos x మూలం.",
  "t4.phone":"కాలిక్యులేటర్లు, ఫోన్లు, స్ప్రెడ్‌షీట్లు కొన్ని అడుగుల్లోనే న్యూటన్–రాఫ్సన్‌తో సమీకరణాలు సాధిస్తాయి.",
  "t4.field":"సర్వేయర్లు అక్రమ పొలం వెడల్పులను కొన్ని మీటర్లకు ఒకసారి కొలిచి సమలంబాలు కలిపి వైశాల్యం కనుగొంటారు.",
  "t4.river":"జల శాస్త్రవేత్తలు నది అడ్డంగా లోతు కొలతలపై సింప్సన్ నియమం వాడి అడ్డుకోత, ప్రవాహం కనుగొంటారు.",
  "t4.growth":"వాతావరణ, జనాభా, ఆట భౌతిక కార్యక్రమాలు నమూనాను చిన్న ఆయిలర్ తరహా కాల అడుగుల్లో ముందుకు నడుపుతాయి.",
  "q1.sgn":"బోర్డుపై: f(x) = {F}. [{a}, {b}] పై f గుర్తు మారుతుందా? ఏమి నిర్ధారించవచ్చు?",
  "q1.fix":"బోర్డుపై: x₀ = {a} నుంచి xₙ₊₁ = {G} పునరావృతం చేయండి. x₁ నుంచి x₄ కనుగొనండి.",
  "q1.nr":"బోర్డుపై: x₀ = {a} నుంచి f(x) = {F} పై న్యూటన్–రాఫ్సన్ వాడండి. x₁ నుంచి x₄ కనుగొనండి.",
  "q1.int":"బోర్డుపై: {m} తో h = {h} తీసుకుని {a} నుంచి {b} వరకు ∫ ({F}) dx అంచనా వేయండి.",
  "q1.eul":"బోర్డుపై: dy/dx = x + y, y(0) = 1. h = {h} తో {n} అడుగులు ఆయిలర్ పద్ధతి వాడండి.",
  "q2":"x³ + x − {k} = 0 కి {a}, {b} మధ్య ఒక మూలం ఉందని చూపండి.",
  "q3":"x₀ = {x} (రేడియన్లు) నుంచి xₙ₊₁ = cos xₙ వాడి x₃ కనుగొనండి.",
  "q4":"x₀ = {x} నుంచి x² − {k} = 0 పై న్యూటన్–రాఫ్సన్ వాడి √{k} అంచనా అయిన x₂ కనుగొనండి.",
  "q5":"{n} పట్టీల సమలంబ చతుర్భుజ నియమంతో 0 నుంచి {b} వరకు ∫ √(1 + x³) dx అంచనా వేయండి.",
  "q6":"dy/dx = x + y, y(0) = 1. h = {h} తో ఆయిలర్ పద్ధతి వాడి రెండు అడుగుల తర్వాత y అంచనా వేయండి.",
  "s.ch":"గుర్తు మారింది, f అవిచ్ఛిన్నం, కాబట్టి ({a}, {b}) లో ఒక మూలం ఉంది","s.noch":"ఈ అంతరంలో గుర్తు మార్పు లేదు"
 },
 ta:{
  "p.sys":"அமைப்பு x′ = Ax","ex.spring":"🚗 மகிழுந்து அதிர்வுதாங்கி: இரண்டாம் வரிசைச் சமன்பாடு அமைப்பாக","ex.tanks":"🛢️ இணைந்த இரண்டு தொட்டிகள்: இணைந்த சமன்பாடுகள்","v.sys":"அமைப்பு","v.type":"(0, 0) இல் சமநிலை","w.and":"மற்றும்","c.m.sys":"கட்டத் தளம்: x′ = Ax, ஆய்லர் படிகள்","c.exact":"துல்லியப் பாதை","c.eul":"ஆய்லர் படிகள்","c.evec":"ஐகன் திசையன் கோடுகள்","ty.ss":"நிலைச் சுருள்","ty.us":"நிலையற்ற சுருள்","ty.cen":"மையம்","ty.sad":"சேணப் புள்ளி (நிலையற்றது)","ty.sn":"நிலைக் கணு","ty.un":"நிலையற்ற கணு","ts.1so":"இரண்டாம் வரிசைச் சமன்பாடு {eq} இல் y = x′ என வைத்தால் இரண்டு முதல் வரிசைச் சமன்பாடுகள்: x′ = y, y′ = x″. இப்போது ஒரு புள்ளி (x, y) கட்டத் தளத்தில் நகர்கிறது.","ts.1":"அமைப்பு {eq} இணைந்தது: x இன் மாறுவீதம் y ஐயும், y இன் மாறுவீதம் x ஐயும் சார்ந்துள்ளன, எனவே இரண்டையும் சேர்த்துத் தீர்க்கிறோம்.","ts.2":"A இன் ஐகன் மதிப்புகள் {l} (சுவடு {tr}, அணிக்கோவை {det}): ஆதிப்புள்ளி ஒரு {ty}.","ts.3.ss":"எதிர் மெய்ப்பகுதி கொண்ட சிக்கல் ஐகன் மதிப்புகள்: பாதைகள் சுருண்டு ஆதிக்குள் செல்கின்றன, தணிந்த அலைவு போல.","ts.3.us":"நேர் மெய்ப்பகுதி கொண்ட சிக்கல் ஐகன் மதிப்புகள்: பாதைகள் வெளிநோக்கிச் சுருள்கின்றன, அலைவு பெருகுகிறது.","ts.3.cen":"முற்றிலும் கற்பனை ஐகன் மதிப்புகள்: பாதைகள் மூடிய சுற்றுகள், தணிவில்லா அலைவு (எளிய சீரிசை இயக்கம்).","ts.3.sad":"ஒரு நேர், ஒரு எதிர் ஐகன் மதிப்பு: பாதைகள் ஒரு ஐகன் கோட்டின் வழியே வந்து மற்றதன் வழியே விலகுகின்றன.","ts.3.sn":"இரண்டு எதிர் ஐகன் மதிப்புகள்: ஒவ்வொரு பாதையும் அலைவின்றி நேரே ஆதிக்குள் செல்கிறது.","ts.3.un":"இரண்டு நேர் ஐகன் மதிப்புகள்: ஒவ்வொரு பாதையும் ஆதியிலிருந்து விலகுகிறது.","ts.4":"அமைப்புக்கான ஆய்லர் இரு மாறிகளையும் ஒரே நேரத்தில் முன்னகர்த்தும்: xₙ₊₁ = xₙ + h·x′ₙ, yₙ₊₁ = yₙ + h·y′ₙ. h = {h}, {n} படிகளில் t = {T} இல் ({x}, {y}) ஐ அடைகிறது, துல்லியப் புள்ளியிலிருந்து {err} தொலைவு.","t4.spring":"மகிழுந்தின் அதிர்வுதாங்கி ஒரு தணிந்த சுருள்வில்: குழியின் அதிர்ச்சி துள்ளாமல் விரைவில் அடங்க பொறியாளர்கள் ஐகன் மதிப்புகளைச் சோதிக்கின்றனர்.","t4.tanks":"இணைந்த இரண்டு தொட்டிகளுக்கு இடையே ஓடும் உப்புநீர் இணைந்த சமன்பாடுகளைத் தருகிறது; இதே கணிதம் இரத்தம், திசுவில் மருந்தின் அளவைக் காட்டும்.","qs1":"பலகையில்: {s} க்கு, t = 0 இல் x = {x}, y = {y}, h = {h} உடன் ஒரு ஆய்லர் படி எடுக்கவும். (0, 0) எந்த வகைச் சமநிலை?","qs2":"{s} இன் ஐகன் மதிப்புகளைக் கண்டு ஆதியில் உள்ள சமநிலையை வகைப்படுத்துக.","qs3":"ஒரு சுருள்வில் x″ + {k}x′ + {w}x = 0 ஐப் பின்பற்றுகிறது, t = 0 இல் x = {x}, x′ = 0. h = {h} உடன் ஆய்லர் முறையில் இரண்டு படிகள் எடுக்கவும்.","ss3":"v = x′ என்க: x′ = v, v′ = −{w}x − {k}v",
  "name":"எண்ணியல் முறைகள்: மூலங்கள், மறுசெய்கை, தோராயத் தொகையீடுகள்",
  "fsub":"இயற்கணிதம் தீர்க்க முடியாதபோது தோராயமாக்குக: மூலத்தைச் சிறைப்படுத்துக, அதை நோக்கி மறுசெய்க, அல்லது பட்டைகளைக் கூட்டுக",
  "idea":"பல சமன்பாடுகளுக்கும் தொகையீடுகளுக்கும் துல்லியச் சூத்திரம் இல்லை. குறி மாற்றம் மூலத்தைச் சிறைப்படுத்துகிறது; நிலைப்புள்ளி மறுசெய்கை xₙ₊₁ = g(xₙ), நியூட்டன்–ராப்சன் அதை நெருங்குகின்றன; சரிவக, நடுக்கோட்டு, சிம்ப்சன் விதிகள் பட்டைகளைக் கூட்டுகின்றன; ஆய்லர் முறை சாய்வுப் புலத்தில் அடியெடுக்கிறது. ஒவ்வொன்றும் தோற்கலாம்; எப்போது எனக் கண்டறிவதும் திறனே.",
  "p.md":"முறை","p.fn":"சார்பு f(x)","p.a":"தொடக்கம் x₀ அல்லது கீழ் எல்லை a","p.h":"அடி அல்லது பட்டை அகலம் h","p.n":"மறுசெய்கைகள் அல்லது பட்டைகள் n",
  "ex.box":"📦 பெட்டி வடிவமைப்பு: மூலத்தைச் சிறைப்படுத்து (குறி மாற்றம்)","ex.calc":"🧮 மீண்டும் மீண்டும் கொசைன் பொத்தான் (சிலந்தி வலை)","ex.phone":"📱 கைபேசி மூலங்களை எப்படிக் காண்கிறது (நியூட்டன்–ராப்சன்)","ex.field":"🌾 அகலங்களிலிருந்து வயலின் பரப்பு (சரிவக விதி)","ex.river":"🌊 ஆற்றின் குறுக்குவெட்டு (சிம்ப்சன் விதி)","ex.growth":"📈 படிப்படியாக வளர்ச்சி மாதிரி (ஆய்லர்)",
  "v.sign":"குறி மாறியதா?","v.state":"நிலை","v.est":"மதிப்பீடு","v.exact":"துல்லிய மதிப்பு","v.err":"பிழை","v.euler":"ஆய்லர்",
  "w.yes":"ஆம்","w.no":"இல்லை","w.fail":"தோல்வி","w.conv":"குவிந்தது","w.more":"மேலும் படிகள் தேவை",
  "c.m.sgn":"குறி மாற்றம்","c.m.fix":"நிலைப்புள்ளி மறுசெய்கை","c.m.nr":"நியூட்டன்–ராப்சன்","c.m.trap":"சரிவக விதி","c.m.simp":"சிம்ப்சன் விதி","c.m.mid":"நடுக்கோட்டு விதி","c.m.eul":"ஆய்லர் முறை",
  "c.root":"குறி மாற்றம்: உள்ளே மூலம்","c.noroot":"குறி மாற்றம் இல்லை","c.flat":"f′(x) = 0: நின்றது","c.div":"விரிகிறது",
  "t1.sgn":"f({a}) = {fa}, f({b}) = {fb} எதிர்க் குறிகள்; f = {F} தொடர்ச்சியானது; எனவே {a}, {b} இடையே ஒரு மூலம் உள்ளது.",
  "t1.sgnN":"f({a}) = {fa}, f({b}) = {fb} ஒரே குறி: குறி மாற்றம் இல்லை. ஆனாலும் உள்ளே இரண்டு மூலங்கள் இருக்கலாம் ([0, 2] இல் eˣ − 3x முயல்க).",
  "t2.sgn":"மீள்மூலத்தில் (வளைவு அச்சைத் தொடுகிறது), 1 ÷ (x − 1) போன்ற அணுகுகோட்டைக் கடக்கும்போது (மூலமின்றிக் குறி மாறும்) குறி மாற்ற முறை தோற்கும்.",
  "t1.fix":"f(x) = 0 ஐ x = {G} என மாற்றி {n} முறை மறுசெய்தால் x ≈ {x}; இங்கு |g′(x)| = |{gd}|.",
  "t1.fixF":"x = {G} மூலத்திலிருந்து விலகுகிறது: மறுசெய்கை விரிகிறது.",
  "t2.fix":"மூலத்தருகே |g′(x)| < 1 எனில் குவிகிறது: g′ > 0 படிக்கட்டு, g′ < 0 சிலந்தி வலை தரும். வேறுபட்ட மாற்றியமைப்புகள் வேறுபட்டு நடக்கும்.",
  "t1.nr":"x₀ = {a} இலிருந்து நியூட்டன்–ராப்சன்: ஒவ்வொரு தொடுகோடும் அச்சை மூலத்துக்கு மேலும் அருகில் வெட்டுகிறது; {n} படிகளுக்குப் பின் x ≈ {x}.",
  "t1.nrF":"x₀ = {a} இலிருந்து நியூட்டன்–ராப்சன் தோற்கிறது: ஒரு தொடுகோடு கிடைமட்டம் (f′(x) = 0) அல்லது மதிப்புகள் விலகுகின்றன.",
  "t2.nr":"மூலத்தருகே ஒவ்வொரு படியிலும் சரியான இலக்கங்கள் ஏறக்குறைய இரட்டிப்பாகின்றன. f′(xₙ) ≈ 0 எனில், அல்லது திருப்புப் புள்ளி அருகே தொடங்கினால் தோற்கும்.",
  "t1.trap":"h = {h} அகல n = {N} பட்டைகளுடன் சரிவக விதி {est} தருகிறது; துல்லியப் பரப்பு {exa}, பிழை {err}.",
  "t1.simp":"n = {N} (இரட்டை) பட்டைகளுடன் சிம்ப்சன் விதி பரவளையங்களைப் பொருத்துகிறது: துல்லிய {exa} க்கு {est}, பிழை {err} மட்டுமே.",
  "t1.mid":"நடுக்கோட்டு விதி ஒவ்வொரு பட்டையின் நடுவிலுள்ள உயரத்தைப் பயன்படுத்துகிறது: துல்லிய {exa} க்கு {est}, பிழை {err}.",
  "t2.trapU":"இங்கு வளைவு மேல்நோக்கிக் குழிவு (f″ > 0): சரிவகங்கள் அதன் மேலே; எனவே விதி மிகை மதிப்பீடு தரும். h ஐப் பாதியாக்கினால் பிழை ஏறக்குறைய கால் பங்கு.",
  "t2.trapD":"இங்கு வளைவு கீழ்நோக்கிக் குழிவு (f″ < 0): சரிவகங்கள் அதன் கீழே; எனவே விதி குறை மதிப்பீடு தரும். h ஐப் பாதியாக்கினால் பிழை ஏறக்குறைய கால் பங்கு.",
  "t2.midU":"மேல்நோக்கிக் குழிவு வளைவில் நடுக்கோட்டு விதி குறை மதிப்பீடு தரும் — சரிவக விதிக்கு நேர்மாறு — எனவே உண்மை மதிப்பு இரண்டுக்கும் இடையே.",
  "t2.midD":"கீழ்நோக்கிக் குழிவு வளைவில் நடுக்கோட்டு விதி மிகை மதிப்பீடு தரும் — சரிவக விதிக்கு நேர்மாறு — எனவே உண்மை மதிப்பு இரண்டுக்கும் இடையே.",
  "t2.simp":"சிம்ப்சன் விதி முப்படிகளுக்குத் துல்லியம்; அதன் பிழை h⁴ போலக் குறைகிறது: h ஐப் பாதியாக்கினால் ஏறக்குறைய 16 மடங்கு குறைவு.",
  "t1.eul":"h = {h} உடன் ஆய்லர்: {n} படிகளுக்குப் பின் x = {X} இல் y ≈ {Y}; துல்லிய மதிப்பு {E}.",
  "t2.eul":"ஒவ்வொரு படியும் தொடக்கப் புள்ளியின் சாய்வைப் பின்பற்றுகிறது: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). வளையும் தீர்வில் பின்தங்கும்; சிறிய h, குறைந்த பிழை.",
  "t3":"கேளுங்கள்: இந்த விடையை எப்படிச் சரிபார்ப்பீர்கள்? n அல்லது h ஐ மாற்றி விடை நிலைபெறுகிறதா எனப் பாருங்கள்.",
  "t4.box":"பொறியாளர்கள் எதிர்க் குறிப் பிழைகளுள்ள இரண்டு முயற்சிகளுக்கு இடையே வடிவமைப்பு மதிப்பைச் சிறைப்படுத்திப் பின் இடைவெளியைக் குறைக்கின்றனர்.",
  "t4.calc":"ஏதேனும் எண்ணை அடித்து மீண்டும் மீண்டும் கொசைன் பொத்தானை அழுத்துங்கள் (ரேடியன்): திரை 0.739085… இல் நிலைக்கும், அது x = cos x இன் மூலம்.",
  "t4.phone":"கணிப்பான்கள், கைபேசிகள், விரிதாள்கள் சில படிகளிலேயே நியூட்டன்–ராப்சனால் சமன்பாடுகளைத் தீர்க்கின்றன.",
  "t4.field":"நில அளவையாளர்கள் ஒழுங்கற்ற வயலின் அகலங்களைச் சில மீட்டருக்கு ஒருமுறை அளந்து சரிவகங்களைக் கூட்டிப் பரப்பைக் காண்கின்றனர்.",
  "t4.river":"நீரியலாளர்கள் ஆற்றின் குறுக்கே ஆழ அளவீடுகளில் சிம்ப்சன் விதியைப் பயன்படுத்தி குறுக்குவெட்டையும் ஓட்டத்தையும் காண்கின்றனர்.",
  "t4.growth":"வானிலை, மக்கள்தொகை, விளையாட்டு இயற்பியல் நிரல்கள் மாதிரியைச் சிறிய ஆய்லர் வகைக் கால அடிகளில் முன்னகர்த்துகின்றன.",
  "q1.sgn":"பலகையில்: f(x) = {F}. [{a}, {b}] இல் f குறி மாறுகிறதா? என்ன முடிவு செய்யலாம்?",
  "q1.fix":"பலகையில்: x₀ = {a} இலிருந்து xₙ₊₁ = {G} ஐ மறுசெய்க. x₁ முதல் x₄ வரை காண்க.",
  "q1.nr":"பலகையில்: x₀ = {a} இலிருந்து f(x) = {F} க்கு நியூட்டன்–ராப்சனைப் பயன்படுத்துக. x₁ முதல் x₄ வரை காண்க.",
  "q1.int":"பலகையில்: {m} மூலம் h = {h} கொண்டு {a} முதல் {b} வரை ∫ ({F}) dx மதிப்பிடுக.",
  "q1.eul":"பலகையில்: dy/dx = x + y, y(0) = 1. h = {h} உடன் {n} படிகள் ஆய்லர் முறையைப் பயன்படுத்துக.",
  "q2":"x³ + x − {k} = 0 க்கு {a}, {b} இடையே ஒரு மூலம் உண்டு எனக் காட்டுக.",
  "q3":"x₀ = {x} (ரேடியன்) இலிருந்து xₙ₊₁ = cos xₙ கொண்டு x₃ காண்க.",
  "q4":"x₀ = {x} இலிருந்து x² − {k} = 0 க்கு நியூட்டன்–ராப்சனைப் பயன்படுத்தி √{k} இன் மதிப்பீடான x₂ காண்க.",
  "q5":"{n} பட்டைகள் கொண்ட சரிவக விதியால் 0 முதல் {b} வரை ∫ √(1 + x³) dx மதிப்பிடுக.",
  "q6":"dy/dx = x + y, y(0) = 1. h = {h} உடன் ஆய்லர் முறையால் இரண்டு படிகளுக்குப் பின் y மதிப்பிடுக.",
  "s.ch":"குறி மாறுகிறது, f தொடர்ச்சியானது; எனவே ({a}, {b}) இல் ஒரு மூலம் உள்ளது","s.noch":"இந்த இடைவெளியில் குறி மாற்றம் இல்லை"
 },
 kn:{
  "p.sys":"ವ್ಯವಸ್ಥೆ x′ = Ax","ex.spring":"🚗 ಕಾರಿನ ಸಸ್ಪೆನ್ಷನ್: ಎರಡನೇ ಕ್ರಮದ ಸಮೀಕರಣ ವ್ಯವಸ್ಥೆಯಾಗಿ","ex.tanks":"🛢️ ಜೋಡಿಸಿದ ಎರಡು ಟ್ಯಾಂಕ್‌ಗಳು: ಯುಗ್ಮ ಸಮೀಕರಣಗಳು","v.sys":"ವ್ಯವಸ್ಥೆ","v.type":"(0, 0) ಯಲ್ಲಿ ಸಮತೋಲನ","w.and":"ಮತ್ತು","c.m.sys":"ಹಂತ ತಲ: x′ = Ax, ಆಯ್ಲರ್ ಹಂತಗಳು","c.exact":"ನಿಖರ ದಾರಿ","c.eul":"ಆಯ್ಲರ್ ಹಂತಗಳು","c.evec":"ಐಗನ್ ಸದಿಶ ರೇಖೆಗಳು","ty.ss":"ಸ್ಥಿರ ಸುರುಳಿ","ty.us":"ಅಸ್ಥಿರ ಸುರುಳಿ","ty.cen":"ಕೇಂದ್ರ","ty.sad":"ಜೀನು ಬಿಂದು (ಅಸ್ಥಿರ)","ty.sn":"ಸ್ಥಿರ ಗಂಟು","ty.un":"ಅಸ್ಥಿರ ಗಂಟು","ts.1so":"ಎರಡನೇ ಕ್ರಮದ ಸಮೀಕರಣ {eq} ನಲ್ಲಿ y = x′ ಎಂದರೆ ಎರಡು ಮೊದಲ ಕ್ರಮದ ಸಮೀಕರಣಗಳು: x′ = y, y′ = x″. ಈಗ ಒಂದು ಬಿಂದು (x, y) ಹಂತ ತಲದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ.","ts.1":"ವ್ಯವಸ್ಥೆ {eq} ಯುಗ್ಮವಾಗಿದೆ: x ಬದಲಾವಣೆ ದರ y ಮೇಲೆ, y ದರ x ಮೇಲೆ ಅವಲಂಬಿಸಿವೆ, ಆದ್ದರಿಂದ ಎರಡನ್ನೂ ಒಟ್ಟಿಗೆ ಬಿಡಿಸುತ್ತೇವೆ.","ts.2":"A ಯ ಐಗನ್ ಮೌಲ್ಯಗಳು {l} (ಜಾಡು {tr}, ನಿರ್ಧಾರಕ {det}): ಮೂಲಬಿಂದು ಒಂದು {ty}.","ts.3.ss":"ಋಣ ವಾಸ್ತವ ಭಾಗದ ಸಂಕೀರ್ಣ ಐಗನ್ ಮೌಲ್ಯಗಳು: ದಾರಿಗಳು ಸುರುಳಿಯಾಗಿ ಮೂಲಬಿಂದುವಿನೊಳಗೆ ಹೋಗುತ್ತವೆ, ಕುಗ್ಗುವ ಆಂದೋಲನದಂತೆ.","ts.3.us":"ಧನ ವಾಸ್ತವ ಭಾಗದ ಸಂಕೀರ್ಣ ಐಗನ್ ಮೌಲ್ಯಗಳು: ದಾರಿಗಳು ಹೊರಕ್ಕೆ ಸುರುಳಿಯಾಗುತ್ತವೆ, ಆಂದೋಲನ ಬೆಳೆಯುತ್ತದೆ.","ts.3.cen":"ಶುದ್ಧ ಕಾಲ್ಪನಿಕ ಐಗನ್ ಮೌಲ್ಯಗಳು: ದಾರಿಗಳು ಮುಚ್ಚಿದ ಸುತ್ತುಗಳು, ಕುಗ್ಗದ ಆಂದೋಲನ (ಸರಳ ಹರಾತ್ಮಕ ಚಲನೆ).","ts.3.sad":"ಒಂದು ಧನ, ಒಂದು ಋಣ ಐಗನ್ ಮೌಲ್ಯ: ದಾರಿಗಳು ಒಂದು ಐಗನ್ ರೇಖೆಯಲ್ಲಿ ಬಂದು ಇನ್ನೊಂದರಲ್ಲಿ ದೂರ ಹೋಗುತ್ತವೆ.","ts.3.sn":"ಎರಡು ಋಣ ಐಗನ್ ಮೌಲ್ಯಗಳು: ಪ್ರತಿ ದಾರಿಯೂ ಆಂದೋಲನವಿಲ್ಲದೆ ನೇರವಾಗಿ ಮೂಲಬಿಂದುವಿಗೆ ಹೋಗುತ್ತದೆ.","ts.3.un":"ಎರಡು ಧನ ಐಗನ್ ಮೌಲ್ಯಗಳು: ಪ್ರತಿ ದಾರಿಯೂ ಮೂಲಬಿಂದುವಿನಿಂದ ದೂರ ಹೋಗುತ್ತದೆ.","ts.4":"ವ್ಯವಸ್ಥೆಗೆ ಆಯ್ಲರ್ ಎರಡೂ ಚರಗಳನ್ನು ಒಟ್ಟಿಗೆ ಮುಂದೆ ಸರಿಸುತ್ತದೆ: xₙ₊₁ = xₙ + h·x′ₙ, yₙ₊₁ = yₙ + h·y′ₙ. h = {h}, {n} ಹಂತಗಳಲ್ಲಿ t = {T} ನಲ್ಲಿ ({x}, {y}) ತಲುಪುತ್ತದೆ, ನಿಖರ ಬಿಂದುವಿನಿಂದ {err} ದೂರ.","t4.spring":"ಕಾರಿನ ಸಸ್ಪೆನ್ಷನ್ ಒಂದು ಕುಗ್ಗುವ ಸ್ಪ್ರಿಂಗ್: ಗುಂಡಿಯ ಆಘಾತ ಪುಟಿಯದೆ ಬೇಗ ಶಮನವಾಗಲು ಎಂಜಿನಿಯರ್‌ಗಳು ಐಗನ್ ಮೌಲ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.","t4.tanks":"ಜೋಡಿಸಿದ ಎರಡು ಟ್ಯಾಂಕ್‌ಗಳ ನಡುವೆ ಹರಿಯುವ ಉಪ್ಪುನೀರು ಯುಗ್ಮ ಸಮೀಕರಣಗಳನ್ನು ಕೊಡುತ್ತದೆ; ಇದೇ ಗಣಿತ ರಕ್ತ ಮತ್ತು ಅಂಗಾಂಶದಲ್ಲಿ ಔಷಧದ ಮಟ್ಟ ತೋರಿಸುತ್ತದೆ.","qs1":"ಫಲಕದಲ್ಲಿ: {s} ಗೆ t = 0 ನಲ್ಲಿ x = {x}, y = {y}, h = {h} ಬಳಸಿ ಒಂದು ಆಯ್ಲರ್ ಹಂತ ಇಡಿ. (0, 0) ಯಾವ ಬಗೆಯ ಸಮತೋಲನ?","qs2":"{s} ನ ಐಗನ್ ಮೌಲ್ಯಗಳನ್ನು ಕಂಡುಹಿಡಿದು ಮೂಲಬಿಂದುವಿನ ಸಮತೋಲನವನ್ನು ವರ್ಗೀಕರಿಸಿ.","qs3":"ಒಂದು ಸ್ಪ್ರಿಂಗ್ x″ + {k}x′ + {w}x = 0 ಪಾಲಿಸುತ್ತದೆ, t = 0 ನಲ್ಲಿ x = {x}, x′ = 0. h = {h} ಬಳಸಿ ಆಯ್ಲರ್ ವಿಧಾನದ ಎರಡು ಹಂತ ಇಡಿ.","ss3":"v = x′ ಎನ್ನಿ: x′ = v, v′ = −{w}x − {k}v",
  "name":"ಸಂಖ್ಯಾತ್ಮಕ ವಿಧಾನಗಳು: ಮೂಲಗಳು, ಪುನರಾವರ್ತನೆ, ಅಂದಾಜು ಸಮಾಕಲನಗಳು",
  "fsub":"ಬೀಜಗಣಿತ ಬಿಡಿಸಲಾಗದಾಗ ಅಂದಾಜಿಸಿ: ಮೂಲವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ, ಅದರತ್ತ ಪುನರಾವರ್ತಿಸಿ, ಅಥವಾ ಪಟ್ಟಿಗಳನ್ನು ಕೂಡಿಸಿ",
  "idea":"ಅನೇಕ ಸಮೀಕರಣ, ಸಮಾಕಲನಗಳಿಗೆ ನಿಖರ ಸೂತ್ರವಿಲ್ಲ. ಚಿಹ್ನೆ ಬದಲಾವಣೆ ಮೂಲವನ್ನು ಸೆರೆಹಿಡಿಯುತ್ತದೆ; ಸ್ಥಿರ ಬಿಂದು ಪುನರಾವರ್ತನೆ xₙ₊₁ = g(xₙ), ನ್ಯೂಟನ್–ರಾಫ್ಸನ್ ಅದನ್ನು ಸಮೀಪಿಸುತ್ತವೆ; ಸಮಲಂಬ, ಮಧ್ಯ ನಿರ್ದೇಶಾಂಕ, ಸಿಂಪ್ಸನ್ ನಿಯಮಗಳು ಪಟ್ಟಿಗಳನ್ನು ಕೂಡಿಸುತ್ತವೆ; ಆಯ್ಲರ್ ವಿಧಾನ ಇಳಿಜಾರು ಕ್ಷೇತ್ರದಲ್ಲಿ ಹೆಜ್ಜೆ ಇಡುತ್ತದೆ. ಪ್ರತಿಯೊಂದೂ ವಿಫಲವಾಗಬಹುದು; ಯಾವಾಗ ಎಂದು ಗುರುತಿಸುವುದೂ ಕೌಶಲ.",
  "p.md":"ವಿಧಾನ","p.fn":"ಉತ್ಪನ್ನ f(x)","p.a":"ಆರಂಭ x₀ ಅಥವಾ ಕೆಳ ಮಿತಿ a","p.h":"ಹೆಜ್ಜೆ ಅಥವಾ ಪಟ್ಟಿ ಅಗಲ h","p.n":"ಪುನರಾವರ್ತನೆಗಳು ಅಥವಾ ಪಟ್ಟಿಗಳು n",
  "ex.box":"📦 ಪೆಟ್ಟಿಗೆ ವಿನ್ಯಾಸ: ಮೂಲ ಸೆರೆಹಿಡಿಯಿರಿ (ಚಿಹ್ನೆ ಬದಲಾವಣೆ)","ex.calc":"🧮 ಮತ್ತೆ ಮತ್ತೆ ಕೊಸೈನ್ ಗುಂಡಿ (ಜೇಡರ ಬಲೆ)","ex.phone":"📱 ಫೋನ್ ಮೂಲಗಳನ್ನು ಹೇಗೆ ಕಂಡುಹಿಡಿಯುತ್ತದೆ (ನ್ಯೂಟನ್–ರಾಫ್ಸನ್)","ex.field":"🌾 ಅಗಲಗಳಿಂದ ಹೊಲದ ವಿಸ್ತೀರ್ಣ (ಸಮಲಂಬ ನಿಯಮ)","ex.river":"🌊 ನದಿಯ ಅಡ್ಡಛೇದ (ಸಿಂಪ್ಸನ್ ನಿಯಮ)","ex.growth":"📈 ಹೆಜ್ಜೆ ಹೆಜ್ಜೆಯಾಗಿ ಬೆಳವಣಿಗೆ ಮಾದರಿ (ಆಯ್ಲರ್)",
  "v.sign":"ಚಿಹ್ನೆ ಬದಲಾಯಿತೇ?","v.state":"ಸ್ಥಿತಿ","v.est":"ಅಂದಾಜು","v.exact":"ನಿಖರ ಮೌಲ್ಯ","v.err":"ದೋಷ","v.euler":"ಆಯ್ಲರ್",
  "w.yes":"ಹೌದು","w.no":"ಇಲ್ಲ","w.fail":"ವಿಫಲ","w.conv":"ಅಭಿಸರಿಸಿತು","w.more":"ಇನ್ನಷ್ಟು ಹೆಜ್ಜೆ ಬೇಕು",
  "c.m.sgn":"ಚಿಹ್ನೆ ಬದಲಾವಣೆ","c.m.fix":"ಸ್ಥಿರ ಬಿಂದು ಪುನರಾವರ್ತನೆ","c.m.nr":"ನ್ಯೂಟನ್–ರಾಫ್ಸನ್","c.m.trap":"ಸಮಲಂಬ ನಿಯಮ","c.m.simp":"ಸಿಂಪ್ಸನ್ ನಿಯಮ","c.m.mid":"ಮಧ್ಯ ನಿರ್ದೇಶಾಂಕ ನಿಯಮ","c.m.eul":"ಆಯ್ಲರ್ ವಿಧಾನ",
  "c.root":"ಚಿಹ್ನೆ ಬದಲಾವಣೆ: ಒಳಗೆ ಮೂಲ","c.noroot":"ಚಿಹ್ನೆ ಬದಲಾವಣೆ ಇಲ್ಲ","c.flat":"f′(x) = 0: ನಿಂತಿತು","c.div":"ಅಪಸರಿಸುತ್ತದೆ",
  "t1.sgn":"f({a}) = {fa}, f({b}) = {fb} ವಿರುದ್ಧ ಚಿಹ್ನೆಗಳು; f = {F} ನಿರಂತರ; ಆದ್ದರಿಂದ {a}, {b} ನಡುವೆ ಒಂದು ಮೂಲವಿದೆ.",
  "t1.sgnN":"f({a}) = {fa}, f({b}) = {fb} ಒಂದೇ ಚಿಹ್ನೆ: ಚಿಹ್ನೆ ಬದಲಾವಣೆ ಇಲ್ಲ. ಆದರೂ ಒಳಗೆ ಎರಡು ಮೂಲಗಳಿರಬಹುದು ([0, 2] ರಲ್ಲಿ eˣ − 3x ಪ್ರಯತ್ನಿಸಿ).",
  "t2.sgn":"ಪುನರಾವರ್ತಿತ ಮೂಲದಲ್ಲಿ (ವಕ್ರ ಅಕ್ಷವನ್ನು ಮುಟ್ಟುತ್ತದೆ) ಮತ್ತು 1 ÷ (x − 1) ನಂತಹ ಅನಂತಸ್ಪರ್ಶಿ ದಾಟುವಾಗ (ಮೂಲವಿಲ್ಲದೆ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ) ಈ ವಿಧಾನ ವಿಫಲ.",
  "t1.fix":"f(x) = 0 ಅನ್ನು x = {G} ಎಂದು ಬರೆದು {n} ಬಾರಿ ಪುನರಾವರ್ತಿಸಿದರೆ x ≈ {x}; ಇಲ್ಲಿ |g′(x)| = |{gd}|.",
  "t1.fixF":"x = {G} ಮೂಲದಿಂದ ದೂರ ಸರಿಯುತ್ತದೆ: ಪುನರಾವರ್ತನೆ ಅಪಸರಿಸುತ್ತದೆ.",
  "t2.fix":"ಮೂಲದ ಬಳಿ |g′(x)| < 1 ಆದರೆ ಅಭಿಸರಿಸುತ್ತದೆ: g′ > 0 ಮೆಟ್ಟಿಲು, g′ < 0 ಜೇಡರ ಬಲೆ ಕೊಡುತ್ತದೆ. ಬೇರೆ ಮರುಜೋಡಣೆಗಳು ಬೇರೆಯಾಗಿ ವರ್ತಿಸುತ್ತವೆ.",
  "t1.nr":"x₀ = {a} ಯಿಂದ ನ್ಯೂಟನ್–ರಾಫ್ಸನ್: ಪ್ರತಿ ಸ್ಪರ್ಶಕ ಅಕ್ಷವನ್ನು ಮೂಲಕ್ಕೆ ಇನ್ನಷ್ಟು ಹತ್ತಿರ ಛೇದಿಸುತ್ತದೆ; {n} ಹೆಜ್ಜೆಗಳ ನಂತರ x ≈ {x}.",
  "t1.nrF":"x₀ = {a} ಯಿಂದ ನ್ಯೂಟನ್–ರಾಫ್ಸನ್ ವಿಫಲ: ಒಂದು ಸ್ಪರ್ಶಕ ಸಮತಲ (f′(x) = 0) ಅಥವಾ ಮೌಲ್ಯಗಳು ದೂರ ಹಾರುತ್ತವೆ.",
  "t2.nr":"ಮೂಲದ ಬಳಿ ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ ಸರಿಯಾದ ಅಂಕಿಗಳು ಸುಮಾರು ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. f′(xₙ) ≈ 0 ಆದರೆ, ಅಥವಾ ತಿರುವು ಬಿಂದುವಿನ ಬಳಿ ಆರಂಭಿಸಿದರೆ ವಿಫಲ.",
  "t1.trap":"h = {h} ಅಗಲದ n = {N} ಪಟ್ಟಿಗಳೊಂದಿಗೆ ಸಮಲಂಬ ನಿಯಮ {est} ಕೊಡುತ್ತದೆ; ನಿಖರ ವಿಸ್ತೀರ್ಣ {exa}, ದೋಷ {err}.",
  "t1.simp":"n = {N} (ಸಮ) ಪಟ್ಟಿಗಳೊಂದಿಗೆ ಸಿಂಪ್ಸನ್ ನಿಯಮ ಪರವಲಯಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ: ನಿಖರ {exa} ಗೆ {est}, ದೋಷ ಕೇವಲ {err}.",
  "t1.mid":"ಮಧ್ಯ ನಿರ್ದೇಶಾಂಕ ನಿಯಮ ಪ್ರತಿ ಪಟ್ಟಿಯ ಮಧ್ಯದ ಎತ್ತರ ಬಳಸುತ್ತದೆ: ನಿಖರ {exa} ಗೆ {est}, ದೋಷ {err}.",
  "t2.trapU":"ಇಲ್ಲಿ ವಕ್ರ ಮೇಲ್ಮುಖ ನಿಮ್ನ (f″ > 0): ಸಮಲಂಬಗಳು ಅದರ ಮೇಲಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ನಿಯಮ ಹೆಚ್ಚು ಅಂದಾಜು ಕೊಡುತ್ತದೆ. h ಅರ್ಧ ಮಾಡಿದರೆ ದೋಷ ಸುಮಾರು ಕಾಲು ಭಾಗ.",
  "t2.trapD":"ಇಲ್ಲಿ ವಕ್ರ ಕೆಳಮುಖ ನಿಮ್ನ (f″ < 0): ಸಮಲಂಬಗಳು ಅದರ ಕೆಳಗಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ನಿಯಮ ಕಡಿಮೆ ಅಂದಾಜು ಕೊಡುತ್ತದೆ. h ಅರ್ಧ ಮಾಡಿದರೆ ದೋಷ ಸುಮಾರು ಕಾಲು ಭಾಗ.",
  "t2.midU":"ಮೇಲ್ಮುಖ ನಿಮ್ನ ವಕ್ರದಲ್ಲಿ ಮಧ್ಯ ನಿರ್ದೇಶಾಂಕ ನಿಯಮ ಕಡಿಮೆ ಅಂದಾಜು ಕೊಡುತ್ತದೆ — ಸಮಲಂಬ ನಿಯಮಕ್ಕೆ ವಿರುದ್ಧ — ಆದ್ದರಿಂದ ನಿಜ ಮೌಲ್ಯ ಎರಡರ ನಡುವೆ.",
  "t2.midD":"ಕೆಳಮುಖ ನಿಮ್ನ ವಕ್ರದಲ್ಲಿ ಮಧ್ಯ ನಿರ್ದೇಶಾಂಕ ನಿಯಮ ಹೆಚ್ಚು ಅಂದಾಜು ಕೊಡುತ್ತದೆ — ಸಮಲಂಬ ನಿಯಮಕ್ಕೆ ವಿರುದ್ಧ — ಆದ್ದರಿಂದ ನಿಜ ಮೌಲ್ಯ ಎರಡರ ನಡುವೆ.",
  "t2.simp":"ಸಿಂಪ್ಸನ್ ನಿಯಮ ಘನ ಬಹುಪದಗಳಿಗೆ ನಿಖರ; ಅದರ ದೋಷ h⁴ ನಂತೆ ಇಳಿಯುತ್ತದೆ: h ಅರ್ಧ ಮಾಡಿದರೆ ಸುಮಾರು 16 ಪಟ್ಟು ಕಡಿಮೆ.",
  "t1.eul":"h = {h} ನೊಂದಿಗೆ ಆಯ್ಲರ್: {n} ಹೆಜ್ಜೆಗಳ ನಂತರ x = {X} ನಲ್ಲಿ y ≈ {Y}; ನಿಖರ ಮೌಲ್ಯ {E}.",
  "t2.eul":"ಪ್ರತಿ ಹೆಜ್ಜೆ ಆರಂಭ ಬಿಂದುವಿನ ಇಳಿಜಾರನ್ನು ಅನುಸರಿಸುತ್ತದೆ: yₙ₊₁ = yₙ + h·f(xₙ, yₙ). ಬಾಗುವ ಪರಿಹಾರದಲ್ಲಿ ಹಿಂದುಳಿಯುತ್ತದೆ; ಚಿಕ್ಕ h, ಕಡಿಮೆ ದೋಷ.",
  "t3":"ಕೇಳಿ: ಈ ಉತ್ತರವನ್ನು ಹೇಗೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ? n ಅಥವಾ h ಬದಲಿಸಿ ಫಲಿತಾಂಶ ಸ್ಥಿರವಾಗುತ್ತದೆಯೇ ನೋಡಿ.",
  "t4.box":"ಎಂಜಿನಿಯರ್‌ಗಳು ವಿರುದ್ಧ ಚಿಹ್ನೆಯ ದೋಷಗಳ ಎರಡು ಪ್ರಯತ್ನಗಳ ನಡುವೆ ವಿನ್ಯಾಸ ಮೌಲ್ಯವನ್ನು ಸೆರೆಹಿಡಿದು ನಂತರ ಅಂತರವನ್ನು ಕಿರಿದಾಗಿಸುತ್ತಾರೆ.",
  "t4.calc":"ಯಾವುದೇ ಸಂಖ್ಯೆ ಒತ್ತಿ ಮತ್ತೆ ಮತ್ತೆ ಕೊಸೈನ್ ಗುಂಡಿ ಒತ್ತಿ (ರೇಡಿಯನ್): ಪರದೆ 0.739085… ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ, ಅದು x = cos x ನ ಮೂಲ.",
  "t4.phone":"ಕ್ಯಾಲ್ಕುಲೇಟರ್, ಫೋನ್, ಸ್ಪ್ರೆಡ್‌ಶೀಟ್‌ಗಳು ಕೆಲವೇ ಹೆಜ್ಜೆಗಳಲ್ಲಿ ನ್ಯೂಟನ್–ರಾಫ್ಸನ್‌ನಿಂದ ಸಮೀಕರಣ ಬಿಡಿಸುತ್ತವೆ.",
  "t4.field":"ಸರ್ವೇಕ್ಷಕರು ಅನಿಯಮಿತ ಹೊಲದ ಅಗಲವನ್ನು ಕೆಲವು ಮೀಟರ್‌ಗೊಮ್ಮೆ ಅಳೆದು ಸಮಲಂಬಗಳನ್ನು ಕೂಡಿಸಿ ವಿಸ್ತೀರ್ಣ ಪಡೆಯುತ್ತಾರೆ.",
  "t4.river":"ಜಲಶಾಸ್ತ್ರಜ್ಞರು ನದಿಗೆ ಅಡ್ಡಲಾಗಿ ಆಳ ಅಳತೆಗಳ ಮೇಲೆ ಸಿಂಪ್ಸನ್ ನಿಯಮ ಬಳಸಿ ಅಡ್ಡಛೇದ ಮತ್ತು ಹರಿವು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "t4.growth":"ಹವಾಮಾನ, ಜನಸಂಖ್ಯೆ, ಆಟದ ಭೌತಶಾಸ್ತ್ರದ ಕ್ರಮವಿಧಿಗಳು ಮಾದರಿಯನ್ನು ಚಿಕ್ಕ ಆಯ್ಲರ್ ಮಾದರಿಯ ಕಾಲ ಹೆಜ್ಜೆಗಳಲ್ಲಿ ಮುಂದೆ ಸಾಗಿಸುತ್ತವೆ.",
  "q1.sgn":"ಫಲಕದಲ್ಲಿ: f(x) = {F}. [{a}, {b}] ಮೇಲೆ f ನ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆಯೇ? ಏನು ತೀರ್ಮಾನಿಸಬಹುದು?",
  "q1.fix":"ಫಲಕದಲ್ಲಿ: x₀ = {a} ಯಿಂದ xₙ₊₁ = {G} ಪುನರಾವರ್ತಿಸಿ. x₁ ರಿಂದ x₄ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.nr":"ಫಲಕದಲ್ಲಿ: x₀ = {a} ಯಿಂದ f(x) = {F} ಗೆ ನ್ಯೂಟನ್–ರಾಫ್ಸನ್ ಬಳಸಿ. x₁ ರಿಂದ x₄ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.int":"ಫಲಕದಲ್ಲಿ: {m} ಬಳಸಿ h = {h} ತೆಗೆದುಕೊಂಡು {a} ಯಿಂದ {b} ವರೆಗೆ ∫ ({F}) dx ಅಂದಾಜಿಸಿ.",
  "q1.eul":"ಫಲಕದಲ್ಲಿ: dy/dx = x + y, y(0) = 1. h = {h} ನೊಂದಿಗೆ {n} ಹೆಜ್ಜೆ ಆಯ್ಲರ್ ವಿಧಾನ ಬಳಸಿ.",
  "q2":"x³ + x − {k} = 0 ಗೆ {a}, {b} ನಡುವೆ ಒಂದು ಮೂಲವಿದೆ ಎಂದು ತೋರಿಸಿ.",
  "q3":"x₀ = {x} (ರೇಡಿಯನ್) ಯಿಂದ xₙ₊₁ = cos xₙ ಬಳಸಿ x₃ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"x₀ = {x} ಯಿಂದ x² − {k} = 0 ಗೆ ನ್ಯೂಟನ್–ರಾಫ್ಸನ್ ಬಳಸಿ √{k} ಅಂದಾಜಾದ x₂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"{n} ಪಟ್ಟಿಗಳ ಸಮಲಂಬ ನಿಯಮದಿಂದ 0 ಯಿಂದ {b} ವರೆಗೆ ∫ √(1 + x³) dx ಅಂದಾಜಿಸಿ.",
  "q6":"dy/dx = x + y, y(0) = 1. h = {h} ನೊಂದಿಗೆ ಆಯ್ಲರ್ ವಿಧಾನದಿಂದ ಎರಡು ಹೆಜ್ಜೆಗಳ ನಂತರ y ಅಂದಾಜಿಸಿ.",
  "s.ch":"ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ, f ನಿರಂತರ; ಆದ್ದರಿಂದ ({a}, {b}) ನಲ್ಲಿ ಒಂದು ಮೂಲವಿದೆ","s.noch":"ಈ ಅಂತರದಲ್ಲಿ ಚಿಹ್ನೆ ಬದಲಾವಣೆ ಇಲ್ಲ"
 }
},
kw:{
  en:{phdmp:["damped spring", "suspension"],phcen:["centre", "center", "undamped"],phuns:["unstable spiral"],phnode:["stable node", "two tanks", "mixing tanks"],phsad:["saddle"],phw:["phase portrait", "phase plane", "coupled system", "coupled linear system", "coupled differential", "system of differential equations", "second-order system"],law:["phase portrait","phase plane","coupled system","numerical method","change of sign","fixed-point iteration","cobweb","staircase diagram","newton-raphson","newton–raphson","trapezium rule","simpson's rule","mid-ordinate"],
    ex:{spring:["damped spring", "car suspension", "second order", "x'' +"],tanks:["two tanks", "mixing tanks", "linked tanks"],box:["box design","trap the root"],calc:["press cos","cos on a calculator","x = cos x"],phone:["phone solver","newton-raphson"],field:["area of a field","trapezium rule"],river:["river cross-section","simpson's rule"],growth:["growth model","euler steps"]},
    nmw:["numerical method","fixed-point","cobweb","newton-raphson"],param:{h:["step"],n:["strips"]}},
  es:{phdmp:["muelle amortiguado", "suspensión"],phcen:["centro", "sin amortiguar"],phuns:["espiral inestable"],phnode:["nodo estable", "dos depósitos"],phsad:["punto de silla"],phw:["retrato de fase", "plano de fase", "sistema acoplado", "ecuaciones acopladas"],law:["retrato de fase","plano de fase","sistema acoplado","método numérico","cambio de signo","punto fijo","telaraña","newton-raphson","regla de simpson","regla del punto medio"],
    ex:{spring:["muelle amortiguado", "suspensión", "punto de silla"],tanks:["dos depósitos", "depósitos unidos"],box:["diseño de una caja"],calc:["calculadora","x = cos x"],phone:["solucionador del teléfono","newton-raphson"],field:["área de un campo","trapecio"],river:["sección de un río","simpson"],growth:["modelo de crecimiento","pasos de euler"]},
    nmw:["método numérico","punto fijo","telaraña"],param:{h:["paso"],n:["franjas"]}},
  hi:{phdmp:["अवमंदित स्प्रिंग", "सस्पेंशन"],phcen:["अवमंदन रहित"],phuns:["अस्थायी सर्पिल"],phnode:["स्थायी नोड", "दो टंकियाँ"],phsad:["काठी बिंदु"],phw:["कला चित्र", "कला तल", "युग्मित अवकल", "युग्मित समीकरण"],law:["कला चित्र","युग्मित अवकल","संख्यात्मक विधि","चिह्न परिवर्तन","स्थिर बिंदु पुनरावृत्ति","न्यूटन-रैफसन","न्यूटन–रैफसन","समलंब नियम","सिम्पसन नियम","मध्य-कोटि"],
    ex:{spring:["अवमंदित स्प्रिंग", "सस्पेंशन"],tanks:["दो टंकियाँ", "जुड़ी टंकियाँ"],box:["डिब्बे का डिज़ाइन"],calc:["कैलकुलेटर","x = cos x"],phone:["फ़ोन सॉल्वर","न्यूटन-रैफसन"],field:["खेत का क्षेत्रफल","समलंब नियम"],river:["नदी का अनुप्रस्थ काट","सिम्पसन"],growth:["वृद्धि मॉडल"]},
    nmw:["संख्यात्मक विधि","न्यूटन-रैफसन","स्थिर बिंदु","समलंब नियम","सिम्पसन नियम","चिह्न परिवर्तन"],param:{h:["कदम"],n:["पट्टियाँ"]}},
  te:{phdmp:["అవమందిత స్ప్రింగ్", "సస్పెన్షన్"],phcen:["అవమందనం లేని"],phuns:["అస్థిర సర్పిలం"],phnode:["స్థిర నోడ్", "రెండు ట్యాంకులు"],phsad:["జీను బిందువు"],phw:["దశా చిత్రం", "దశా తలం", "యుగ్మ అవకల", "యుగ్మ సమీకరణ"],law:["దశా చిత్రం","యుగ్మ అవకల","సంఖ్యాత్మక పద్ధతి","గుర్తు మార్పు","స్థిర బిందు పునరావృతి","న్యూటన్-రాఫ్సన్","న్యూటన్–రాఫ్సన్","సమలంబ చతుర్భుజ నియమం","సింప్సన్ నియమం","మధ్య కోటి"],
    ex:{spring:["అవమందిత స్ప్రింగ్", "సస్పెన్షన్"],tanks:["రెండు ట్యాంకులు", "కలిపిన ట్యాంకులు"],box:["పెట్టె రూపకల్పన"],calc:["కాలిక్యులేటర్","x = cos x"],phone:["ఫోన్","న్యూటన్-రాఫ్సన్"],field:["పొలం వైశాల్యం"],river:["నది అడ్డుకోత","సింప్సన్"],growth:["పెరుగుదల నమూనా"]},
    nmw:["సంఖ్యాత్మక పద్ధతి","న్యూటన్-రాఫ్సన్","స్థిర బిందు","సింప్సన్ నియమం","గుర్తు మార్పు"],param:{h:["అడుగు"],n:["పట్టీలు"]}},
  ta:{phdmp:["தணிந்த சுருள்வில்", "அதிர்வுதாங்கி"],phcen:["தணிவில்லா"],phuns:["நிலையற்ற சுருள்"],phnode:["நிலைக் கணு", "இரண்டு தொட்டிகள்"],phsad:["சேணப் புள்ளி"],phw:["கட்ட உருவப்படம்", "கட்டத் தளம்", "இணைந்த வகைக்கெழு", "இணைந்த சமன்பாடு"],law:["கட்ட உருவப்படம்","இணைந்த வகைக்கெழு","எண்ணியல் முறை","குறி மாற்றம்","நிலைப்புள்ளி மறுசெய்கை","நியூட்டன்-ராப்சன்","நியூட்டன்–ராப்சன்","சரிவக விதி","சிம்ப்சன் விதி","நடுக்கோட்டு விதி"],
    ex:{spring:["தணிந்த சுருள்வில்", "அதிர்வுதாங்கி"],tanks:["இரண்டு தொட்டிகள்", "இணைந்த தொட்டிகள்"],box:["பெட்டி வடிவமைப்பு"],calc:["கணிப்பான்","x = cos x"],phone:["கைபேசி","நியூட்டன்-ராப்சன்"],field:["வயலின் பரப்பு"],river:["ஆற்றின் குறுக்குவெட்டு","சிம்ப்சன்"],growth:["வளர்ச்சி மாதிரி"]},
    nmw:["எண்ணியல் முறை","நியூட்டன்-ராப்சன்","நிலைப்புள்ளி","சிம்ப்சன் விதி","குறி மாற்றம்","சரிவக விதி"],param:{h:["அடி"],n:["பட்டைகள்"]}},
  kn:{phdmp:["ಕುಗ್ಗುವ ಸ್ಪ್ರಿಂಗ್", "ಸಸ್ಪೆನ್ಷನ್"],phcen:["ಕುಗ್ಗದ"],phuns:["ಅಸ್ಥಿರ ಸುರುಳಿ"],phnode:["ಸ್ಥಿರ ಗಂಟು", "ಎರಡು ಟ್ಯಾಂಕ್"],phsad:["ಜೀನು ಬಿಂದು"],phw:["ಹಂತ ಚಿತ್ರ", "ಹಂತ ತಲ", "ಯುಗ್ಮ ಅವಕಲ", "ಯುಗ್ಮ ಸಮೀಕರಣ"],law:["ಹಂತ ಚಿತ್ರ","ಯುಗ್ಮ ಅವಕಲ","ಸಂಖ್ಯಾತ್ಮಕ ವಿಧಾನ","ಚಿಹ್ನೆ ಬದಲಾವಣೆ","ಸ್ಥಿರ ಬಿಂದು ಪುನರಾವರ್ತನೆ","ನ್ಯೂಟನ್-ರಾಫ್ಸನ್","ನ್ಯೂಟನ್–ರಾಫ್ಸನ್","ಸಮಲಂಬ ನಿಯಮ","ಸಿಂಪ್ಸನ್ ನಿಯಮ","ಮಧ್ಯ ನಿರ್ದೇಶಾಂಕ"],
    ex:{spring:["ಕುಗ್ಗುವ ಸ್ಪ್ರಿಂಗ್", "ಸಸ್ಪೆನ್ಷನ್"],tanks:["ಎರಡು ಟ್ಯಾಂಕ್", "ಜೋಡಿಸಿದ ಟ್ಯಾಂಕ್"],box:["ಪೆಟ್ಟಿಗೆ ವಿನ್ಯಾಸ"],calc:["ಕ್ಯಾಲ್ಕುಲೇಟರ್","x = cos x"],phone:["ಫೋನ್ ಪರಿಹಾರಕ","ನ್ಯೂಟನ್-ರಾಫ್ಸನ್"],field:["ಹೊಲದ ವಿಸ್ತೀರ್ಣ"],river:["ನದಿಯ ಅಡ್ಡಛೇದ","ಸಿಂಪ್ಸನ್"],growth:["ಬೆಳವಣಿಗೆ ಮಾದರಿ"]},
    nmw:["ಸಂಖ್ಯಾತ್ಮಕ ವಿಧಾನ","ನ್ಯೂಟನ್-ರಾಫ್ಸನ್","ಸ್ಥಿರ ಬಿಂದು","ಸಿಂಪ್ಸನ್ ನಿಯಮ","ಸಮಲಂಬ ನಿಯಮ","ಚಿಹ್ನೆ ಬದಲಾವಣೆ"],param:{h:["ಹೆಜ್ಜೆ"],n:["ಪಟ್ಟಿಗಳು"]}}
}
});
})(window.TB);
