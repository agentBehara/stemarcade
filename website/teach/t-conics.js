// Conic Sections: Parabola, Ellipse, Hyperbola (PF = e × PD) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='conics', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const U=ex=>ex&&ex.u||'m';   // the example's length unit (AU for the orbit)
// (x − h), (y − k): the centre (vertex of a parabola) moved to (h, k)
const sh=(v,c)=>Math.abs(c)<1e-12?v:'('+v+(c>0?' − ':' + ')+fmt(Math.abs(c))+')';
function eqOf(r){ const A=fmt(r.a*r.a), B=fmt(r.b*r.b), X=sh('x',r.h), Y=sh('y',r.k);
  return r.ty==='par'?Y+'² = '+fmt(4*r.a)+X:r.ty==='circ'?X+'² + '+Y+'² = '+A:r.ty==='ell'?X+'²/'+A+' + '+Y+'²/'+B+' = 1':X+'²/'+A+' − '+Y+'²/'+B+' = 1'; }
// a circle's general form x² + y² + 2gx + 2fy + c = 0
function genOf(r){ let o='x² + y²'; const t=(v,w)=>{ if(Math.abs(v)<1e-12) return; o+=(v<0?' − ':' + ')+fmt(Math.abs(v))+w; }; t(-2*r.h,'x'); t(-2*r.k,'y'); t(r.h*r.h+r.k*r.k-r.a*r.a,''); return o+' = 0'; }
const P2=v=>fmt(Math.abs(v)<1e-12?0:v);
const HUGE=1e9;
TB.topic({
id:ID, subj:'math', ord:87, short:"PF = e × PD",
hint:[],
route:[{re:'\\)\\s*(²|\\^\\s*2)\\s*\\+\\s*\\(?\\s*y|x\\s*(²|\\^\\s*2)\\s*\\+\\s*y\\s*(²|\\^\\s*2)|[xy]\\s*(²|\\^\\s*2)\\s*/\\s*\\d|y\\s*(²|\\^\\s*2)\\s*=\\s*\\d+(\\.\\d+)?\\s*x',kw:'cnb',s:14}],   // conic words and x²/a² equations beat Kepler (orbit, eccentricity), Quadratics and projectile "parabola"
formula:'PF = e × PD · e < 1 ellipse · e = 1 parabola · e > 1 hyperbola',
params:{ a:{l:'p.a',u:'',min:0.1,max:50,step:0.01}, e:{l:'p.e',u:'',min:0,max:3,step:0.01}, h:{l:'p.h',u:'',min:-50,max:50,step:0.5}, k:{l:'p.k',u:'',min:-50,max:50,step:0.5} },
examples:[
  {id:'dish',set:{a:0.6,e:1,h:0,k:0},u:'m'},
  {id:'orbit',set:{a:0.39,e:0.21,h:0,k:0},u:'AU'},
  {id:'tower',set:{a:20,e:1.25,h:0,k:0},u:'m'},
  {id:'gallery',set:{a:15,e:0.6,h:0,k:0},u:'m'}
],
calc(p){ const a=clamp(+p.a||1,0.01,1e4), e=clamp(isFinite(+p.e)?+p.e:0.5,0,3);
  let ty,b=NaN,c,lr,dx,s=NaN;
  if(Math.abs(e-1)<=0.005){ ty='par'; c=a; lr=4*a; dx=-a; }
  else if(e<1){ ty=e<0.005?'circ':'ell'; b=a*Math.sqrt(1-e*e); c=a*e; lr=2*b*b/a; dx=ty==='circ'?Infinity:a/e; }
  else { ty='hyp'; b=a*Math.sqrt(e*e-1); c=a*e; lr=2*b*b/a; dx=a/e; s=b/a; }
  const h=isFinite(+p.h)?+p.h:0, k=isFinite(+p.k)?+p.k:0;
  return {a,e,h,k,ty,b,c,lr,dx,s,near:ty==='par'?a:Math.abs(a-c),far:(ty==='ell'||ty==='circ')?a+c:Infinity}; },
vals(p,r,ex){ const u=' '+U(ex), v=[[tx('v.ty'),tx('ty.'+r.ty)],[tx('p.e'),fmt(r.e,2)],[tx('v.eq'),eqOf(r)],['a',fmt(r.a)+u]];
  if(r.ty!=='par') v.push(['b',fmt(r.b)+u]);
  const H=r.h?fmt(r.h)+' ':'', Hs=r.h?fmt(r.h)+' − ':'';
  v.push([tx('v.C'),'('+P2(r.h)+', '+P2(r.k)+')']);
  v.push([tx('v.f'),r.ty==='par'?'('+P2(r.h+r.a)+', '+P2(r.k)+')':r.ty==='circ'?'('+P2(r.h)+', '+P2(r.k)+')':'('+(r.h?fmt(r.h)+' ± ':'±')+fmt(r.c)+', '+P2(r.k)+')'],[tx('v.lr'),fmt(r.lr)+u]);
  if(r.ty==='circ') v.push([tx('v.gen'),genOf(r)]);
  if(r.ty!=='circ') v.push([tx('v.dir'),'x = '+(r.ty==='par'?P2(r.h-r.a):(r.h?fmt(r.h)+' ± ':'±')+fmt(r.dx))]);
  if(r.ty==='hyp') v.push([tx('v.asy'),'y = ±'+fmt(r.s,3)+'x']);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const u=' '+U(ex), e=fmt(r.e,2), out=[], ty=tx('ty.'+r.ty), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(['dish','orbit','tower','gallery'].includes(ex.id)?ex.id:'dish')+' '+S(r.ty==='ell'?'coneAn':'coneA',{e,ty}));
  out.push(r.ty==='circ'?S('circ',{a:fmt(r.a),u}):S('focus',{e}));
  if(r.ty!=='circ') out.push(r.ty==='par'?S(ex.id==='dish'?'parDish':'par',{a:fmt(r.a),u})
    :r.ty==='hyp'?S('hyp',{a:fmt(r.a),w:fmt(2*r.a),u})
    :r.ty==='ell'?S('ell',{L:fmt(2*r.a),W:fmt(2*r.b),F:fmt(2*r.c),u})
    :S('foci',{F:fmt(2*r.c),u}));
  if(r.ty==='ell'&&ex.id==='orbit') out.push(S('orbitT',{n:fmt(r.near),f:fmt(r.far),u}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const u=U(ex);
  return [tx('t1',{e:fmt(r.e,2),ty:tx('ty.'+r.ty),eq:eqOf(r)}),
    r.ty==='circ'?tx('t2c',{a:fmt(r.a),u}):tx('t2',{e:fmt(r.e,2)}),
    r.ty==='circ'&&ex.id==='gallery'?tx('t3.gc',{l:fmt(2*Math.PI*r.a),u}):tx('t3.'+ex.id,{c:fmt(r.ty==='par'?r.a:r.near),u,near:fmt(r.near),far:fmt(r.far),w:fmt(2*r.a),d:fmt(2*r.c),l:fmt(2*r.a)}),
    r.ty==='circ'?tx('t5c',{h:P2(r.h),k:P2(r.k),a:fmt(r.a),eq:eqOf(r),g:genOf(r)}):r.ty==='par'?tx('t4.par',{a:fmt(r.a),u,lr:fmt(r.lr)}):r.ty==='hyp'?tx('t4.hyp',{b:fmt(r.b),c:fmt(r.c),u,lr:fmt(r.lr),s:fmt(r.s,3)}):tx('t4.ell',{b:fmt(r.b),c:fmt(r.c),u,lr:fmt(r.lr)}),
    tx(r.h||r.k?'t5s':'t5o',{h:P2(r.h),k:P2(r.k),eq:eqOf(r)})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, tt=t>=999?2.2:t, k=t>=999?1:clamp((t%8)/1.5,0,1), a=r.a, e=r.e;
  if(id==='orbit'){ c.fillStyle='#070b1e'; c.fillRect(0,0,W,H); c.fillStyle='rgba(255,255,255,0.7)'; for(let i=0;i<60;i++) c.fillRect((i*7919)%W,(i*104729)%H,i%5?1.5:2.5,i%5?1.5:2.5); }
  else sky(c,W,H);
  c.save();
  // ---- left: the double cone and the cutting plane (its tilt follows e)
  const ax=135, ay=290, tn=Math.tan(60*RAD), ph=Math.asin(Math.min(1,e*Math.sin(60*RAD)));
  c.fillStyle='rgba(154,163,212,0.18)'; c.strokeStyle=THEME.muted; c.lineWidth=2;
  [[1],[-1]].forEach(([s])=>{ c.beginPath(); c.moveTo(ax,ay); c.lineTo(ax-200/tn,ay-s*200); c.lineTo(ax+200/tn,ay-s*200); c.closePath(); c.fill(); c.stroke(); });
  const pc=[ax,ay+75], L=170*k, dxp=Math.cos(ph), dyp=-Math.sin(ph);
  c.strokeStyle='rgba(255,201,77,0.55)'; c.lineWidth=10; c.beginPath(); c.moveTo(pc[0]-L*dxp,pc[1]-L*dyp); c.lineTo(pc[0]+L*dxp,pc[1]+L*dyp); c.stroke();
  c.fillStyle=THEME.vel; for(let i=-40;i<=40;i++){ const x=pc[0]+L*dxp*i/40, y=pc[1]+L*dyp*i/40;
    if(Math.abs(y-ay)<=200&&Math.abs(x-ax)<=Math.abs(y-ay)/tn) { c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } }
  label(c,tx('ty.'+r.ty)+' · e = '+fmt(e,2),ax,30,THEME.vel,17); label(c,tx('c.cone'),ax,66,THEME.muted,14); label(c,tx('c.plane'),ax,522,THEME.gold,14);
  // ---- right: the curve with its focus and directrix
  const X0=285, X1=945, Y0=135, Y1=525;
  let xmin,xmax,ymax;
  if(r.ty==='par'){ xmin=-1.4*a; xmax=5*a; ymax=4.6*a; }
  else if(r.ty==='hyp'){ xmax=Math.max(2.6*a,1.25*r.c); xmin=-xmax; ymax=xmax*0.6; }
  else { xmax=1.18*a; if(r.dx<1.7*a) xmax=1.08*r.dx; xmin=-xmax; ymax=Math.max(1.18*r.b,0.32*xmax); }
  const S=Math.min((X1-X0)/(xmax-xmin),(Y1-Y0)/(2*ymax)), ox=(X0+X1)/2-S*(xmin+xmax)/2, oy=(Y0+Y1)/2;
  const X=x=>ox+S*x, Y=y=>oy-S*y;
  c.save(); c.beginPath(); c.rect(X0,Y0,X1-X0,Y1-Y0); c.clip();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,oy); c.lineTo(X1,oy); if(X(0)>X0&&X(0)<X1){ c.moveTo(X(0),Y0); c.lineTo(X(0),Y1); } c.stroke();
  const sft=Math.abs(r.h)>1e-9||Math.abs(r.k)>1e-9;
  if(sft){ c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); if(Y(-r.k)>Y0&&Y(-r.k)<Y1){ c.moveTo(X0,Y(-r.k)); c.lineTo(X1,Y(-r.k)); } if(X(-r.h)>X0&&X(-r.h)<X1){ c.moveTo(X(-r.h),Y0); c.lineTo(X(-r.h),Y1); } c.stroke(); }
  // the curve as a list of points (branches drawn separately)
  const branches=[];
  if(r.ty==='par'){ const B=[]; for(let i=0;i<=80;i++){ const y=-ymax+2*ymax*i/80; B.push([y*y/(4*a),y]); } branches.push(B); }
  else if(r.ty==='hyp'){ const um=Math.log(2*xmax/a+Math.sqrt(4*xmax*xmax/(a*a)-1)); [1,-1].forEach(sg=>{ const B=[]; for(let i=0;i<=80;i++){ const u=-um+2*um*i/80; B.push([sg*a*Math.cosh(u),r.b*Math.sinh(u)]); } branches.push(B); }); }
  else { const B=[]; for(let i=0;i<=96;i++){ const f=i/96*2*Math.PI; B.push([a*Math.cos(f),r.b*Math.sin(f)]); } branches.push(B); }
  // the example's picture behind the curve
  if(id==='tower'&&r.ty==='hyp'){ const yb=-ymax*0.92, yt=ymax*0.6, P=[];
    for(let i=0;i<=30;i++){ const y=yb+(yt-yb)*i/30; P.push([a*Math.sqrt(1+y*y/(r.b*r.b)),y]); }
    c.fillStyle='rgba(158,158,158,0.45)'; c.beginPath(); P.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); for(let i=P.length-1;i>=0;i--) c.lineTo(X(-P[i][0]),Y(P[i][1])); c.closePath(); c.fill();
    c.fillStyle='rgba(230,236,245,0.6)'; for(let i=0;i<5;i++){ const f=((tt*0.25+i/5)%1), w=P[P.length-1][0]; c.beginPath(); c.arc(X((i-2)*w*0.35),Y(yt)-f*90,14+f*22,0,7); c.fill(); } }
  if(id==='gallery'&&r.ty!=='hyp'&&r.ty!=='par'){ c.fillStyle='rgba(215,185,142,0.35)'; c.beginPath(); branches[0].forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); c.closePath(); c.fill(); }
  c.lineWidth=id==='dish'||id==='gallery'?7:3.5; c.strokeStyle=id==='dish'?'#b0bec5':id==='gallery'?'#8d6e63':THEME.vel;
  branches.forEach(B=>{ c.beginPath(); B.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); c.stroke(); });
  if(r.ty==='hyp'){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([6,6]); c.beginPath(); c.moveTo(X(-xmax),Y(-r.s*xmax)); c.lineTo(X(xmax),Y(r.s*xmax)); c.moveTo(X(-xmax),Y(r.s*xmax)); c.lineTo(X(xmax),Y(-r.s*xmax)); c.stroke(); c.setLineDash([]); }
  // directrix (or directrices) and foci
  const dirs=r.ty==='par'?[r.dx]:r.ty==='circ'?[]:[r.dx,-r.dx], foci=r.ty==='par'?[a]:r.ty==='circ'?[0]:[r.c,-r.c];
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([8,6]); dirs.forEach(d=>{ c.beginPath(); c.moveTo(X(d),Y0); c.lineTo(X(d),Y1); c.stroke(); }); c.setLineDash([]);
  // the moving point P: PF (pink) and PD (gold)
  let P, F=[foci[0],0], pf, pd;
  if(r.ty==='par'){ const tau=1.6*Math.sin(tt*0.6); P=[a*tau*tau,2*a*tau]; pf=P[0]+a; pd=P[0]+a; }
  else if(r.ty==='hyp'){ const u=1.1*Math.sin(tt*0.6); P=[a*Math.cosh(u),r.b*Math.sinh(u)]; pf=e*P[0]-a; pd=P[0]-r.dx; }
  else { const f=tt*0.6; P=[a*Math.cos(f),r.b*Math.sin(f)]; pf=r.ty==='circ'?a:a-e*P[0]; pd=r.ty==='circ'?NaN:r.dx-P[0]; }
  if(id==='dish'&&r.ty==='par'){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([10,8]); c.lineDashOffset=-tt*30;
    [-1.4,-0.7,0.7,1.4].forEach(tau=>{ const q=[a*tau*tau,2*a*tau]; c.beginPath(); c.moveTo(X1,Y(q[1])); c.lineTo(X(q[0]),Y(q[1])); c.lineTo(X(a),Y(0)); c.stroke(); }); c.setLineDash([]); c.lineDashOffset=0; }
  if(id==='gallery'&&foci.length===2){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(X(-r.c),Y(0)); c.lineTo(X(P[0]),Y(P[1])); c.stroke(); c.setLineDash([]);
    c.strokeStyle='rgba(255,201,77,0.5)'; for(let i=0;i<3;i++){ const f=(tt*0.4+i/3)%1; c.beginPath(); c.arc(X(-r.c),Y(0),8+f*60,0,7); c.stroke(); } }
  c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(X(P[0]),Y(P[1])); c.lineTo(X(F[0]),Y(0)); c.stroke();
  if(dirs.length){ const dn=r.ty==='hyp'?(P[0]>0?r.dx:-r.dx):dirs[0]; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(X(P[0]),Y(P[1])); c.lineTo(X(dn),Y(P[1])); c.stroke(); }
  c.restore();
  // foci, P and the example's objects (outside the clip, positions kept on the panel)
  const cx_=x=>clamp(X(x),X0+8,X1-8), cy_=y=>clamp(Y(y),Y0+8,Y1-8);
  foci.forEach((f,i)=>{ if(id==='orbit'&&i===0){ c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('☀️',cx_(f),cy_(0)); }
    else { c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx_(f),cy_(0),7,0,7); c.fill(); } });
  if(id==='dish'){ c.fillStyle='#455a64'; c.fillRect(cx_(foci[0])-9,cy_(0)-9,18,18); }
  if(id==='gallery'&&foci.length===2){ person(c,cx_(-r.c),cy_(0)+34,0.42,'#ef6c00'); person(c,cx_(r.c),cy_(0)+34,0.42,'#3949ab'); }
  if(id==='orbit'){ c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(cx_(P[0]),cy_(P[1]),10,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(cx_(P[0])+2,cy_(P[1])-2,4,0,7); c.fill(); }
  else { c.fillStyle=THEME.vel; c.beginPath(); c.arc(cx_(P[0]),cy_(P[1]),7,0,7); c.fill(); }
  label(c,'P',cx_(P[0])+16,cy_(P[1])-16,THEME.vel,14);
  label(c,'F',cx_(foci[0]),cy_(0)+24,THEME.gold,14);
  if(sft){ const kc=t>=999?1:clamp((tt%8)/2,0,1); c.fillStyle=THEME.force; c.beginPath(); c.arc(cx_(0),cy_(0),6,0,7); c.fill(); label(c,'C('+P2(r.h)+', '+P2(r.k)+')',cx_(0)-46*kc,cy_(0)-24,THEME.force,14);
    if(X(-r.h)>X0+10&&X(-r.h)<X1-10&&Y(-r.k)>Y0+10&&Y(-r.k)<Y1-10) label(c,'O',X(-r.h)-14,Y(-r.k)+16,THEME.ink,13); }
  if(dirs.length&&X(dirs[0])>X0&&X(dirs[0])<X1) label(c,tx('c.dir'),X(dirs[0]),Y1-14,THEME.gold,13);
  // numbers
  const lines=[tx('ty.'+r.ty)+' · e = '+fmt(e,2),eqOf(r),
    r.ty==='circ'?'PF = a = '+fmt(a)+' '+U(ex):'PF ÷ PD = '+fmt(pf,2)+' ÷ '+fmt(pd,2)+' = '+fmt(e,2)];
  readout(c,lines,X0+4,12);
  c.restore();
},
problems(p,r,ex){ const u=U(ex), A=fmt(r.a), E=fmt(r.e,2);
  let steps,ans;
  if(r.ty==='par'){ steps=[tx('s1t',{e:E,ty:tx('ty.par')})+'  y² = 4ax = '+fmt(4*r.a)+'x',`F = (a, 0) = (${A}, 0),  x = −a = −${A}`,`4a = ${fmt(r.lr)} ${u}`]; ans=`F = (${A}, 0), 4a = ${fmt(r.lr)} ${u}`; }
  else if(r.ty==='hyp'){ steps=[tx('s1t',{e:E,ty:tx('ty.hyp')})+`  b = a√(e² − 1) = ${A} × ${fmt(Math.sqrt(r.e*r.e-1),3)} = ${fmt(r.b)} ${u}`,`c = ae = ${fmt(r.c)} ${u}  →  F = (±${fmt(r.c)}, 0)`,`2b² ÷ a = ${fmt(r.lr)} ${u}`]; ans=`b = ${fmt(r.b)} ${u}, F = (±${fmt(r.c)}, 0), ${fmt(r.lr)} ${u}`; }
  else { steps=[tx('s1t',{e:E,ty:tx('ty.'+r.ty)})+`  b = a√(1 − e²) = ${A} × ${fmt(Math.sqrt(1-r.e*r.e),3)} = ${fmt(r.b)} ${u}`,`c = ae = ${fmt(r.c)} ${u}  →  F = (±${fmt(r.c)}, 0)`,`2b² ÷ a = ${fmt(r.lr)} ${u}`]; ans=`b = ${fmt(r.b)} ${u}, F = (±${fmt(r.c)}, 0), ${fmt(r.lr)} ${u}`; }
  if(r.ty==='circ'){ steps=[tx('s1t',{e:E,ty:tx('ty.circ')})+`  C = (${P2(r.h)}, ${P2(r.k)}),  r = a = ${A} ${u}`,eqOf(r),'⇒  '+genOf(r)]; ans=eqOf(r); }
  const cur={from:true,q:tx(r.ty==='circ'?'q1c':'q1',{a:A,u,e:E,h:P2(r.h),k:P2(r.k)}),steps,ans};
  const [D,d]=pick([[1.2,0.15],[0.8,0.1],[2.4,0.3],[1.6,0.2],[3,0.5],[0.9,0.1]]), h=D/2, f2=h*h/(4*d);
  const q2={q:tx('q2',{D:fmt(D),d:fmt(d)}),steps:[tx('s2a',{d:fmt(d),h:fmt(h)}),`${fmt(h)}² = 4a × ${fmt(d)}  →  a = ${fmt(h*h)} ÷ ${fmt(4*d)} = ${fmt(f2)} m`],ans:`${fmt(f2)} m`};
  const [a3,b3,c3]=pick([[5,4,3],[10,8,6],[13,12,5],[25,24,7],[15,12,9],[17,15,8]]);
  const q3={q:tx('q3',{L:2*a3,Wd:2*b3}),steps:[tx('s3a',{L:2*a3,Wd:2*b3,a:a3,b:b3}),`c = √(a² − b²) = √(${a3*a3} − ${b3*b3}) = ${c3} m`,`e = c ÷ a = ${c3}/${a3} = ${fmt(c3/a3,3)}`],ans:`F = (±${c3}, 0), e = ${fmt(c3/a3,3)}`};
  const [a4,b4,c4]=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[12,5,13],[9,12,15]]);
  let q4={q:tx('q4',{A:a4*a4,B:b4*b4}),steps:[`a² = ${a4*a4}, b² = ${b4*b4}  →  a = ${a4}, b = ${b4};  2a = ${2*a4} m`,`c = √(a² + b²) = √(${a4*a4} + ${b4*b4}) = ${c4}  →  F = (±${c4}, 0)`,`e = c ÷ a = ${c4}/${a4} = ${fmt(c4/a4,3)}`],ans:`2a = ${2*a4} m, F = (±${c4}, 0), e = ${fmt(c4/a4,3)}`};
  if(r.ty==='circ'){ // a circle from its general equation: complete the squares
    const h5=rint(-6,6), k5=rint(-6,6), r5=pick([2,3,4,5,6,7,10,13]), o={h:h5,k:k5,a:r5};
    const g={h:h5,k:k5,a:r5}, F5=h5*h5+k5*k5-r5*r5;
    q4={q:tx('q5',{eq:genOf(g)}),steps:[tx('s5a'),`${eqOf({ty:'circ',a:r5,b:r5,h:h5,k:k5})}`,`C = (${h5}, ${k5}),  r = √(${h5*h5} + ${k5*k5} ${F5<0?'+':'−'} ${Math.abs(F5)}) = √${r5*r5} = ${r5}`],ans:`C(${h5}, ${k5}), r = ${r5}`}; }
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const s=q.replace(/−/g,'-'), KW=x.KW||{};
  const used=v=>nums.forEach(n=>{ if(!n.kind&&n.v===v) n.kind='used'; });
  let gotE=false, gotA=false, m;
  const SQ='\\s*(?:²|\\^\\s*2)', NUM='(\\d+(?:\\.\\d+)?)';
  const cre=new RegExp('(?:\\(\\s*x\\s*([+-])\\s*'+NUM+'\\s*\\)|x)'+SQ+'\\s*\\+\\s*(?:\\(\\s*y\\s*([+-])\\s*'+NUM+'\\s*\\)|y)'+SQ+'\\s*=\\s*'+NUM);
  const gre=/x\s*(?:²|\^\s*2)\s*\+\s*y\s*(?:²|\^\s*2)((?:\s*[+-]\s*\d*(?:\.\d+)?\s*[xy]?)+)\s*=\s*0/;
  const circ=(h,k,R,txt)=>{ setP('h',h,null); setP('k',k,null); setP('e',0,null); setP('a',R,txt); nums.forEach(n=>{ n.kind='used'; }); gotE=gotA=true; };
  if((m=s.match(cre))&&(m[2]||m[4]||!/\//.test(s))){ const h=m[2]?(m[1]==='-'?1:-1)*m[2]:0, k=m[4]?(m[3]==='-'?1:-1)*m[4]:0; circ(h,k,Math.sqrt(+m[5]),'C('+fmt(h)+', '+fmt(k)+'), r = √'+m[5]+' = '+fmt(Math.sqrt(+m[5]))); }
  else if((m=s.match(gre))){ let D=0,E=0,F=0; const re=/([+-])\s*(\d*(?:\.\d+)?)\s*([xy]?)/g; let t;
    while((t=re.exec(m[1]))){ if(!t[2]&&!t[3]) continue; const v=(t[1]==='-'?-1:1)*(t[2]===''?1:+t[2]); if(t[3]==='x') D+=v; else if(t[3]==='y') E+=v; else F+=v; }
    const h=-D/2, k=-E/2, R2=h*h+k*k-F; if(R2>0) circ(h,k,Math.sqrt(R2),'C('+fmt(h)+', '+fmt(k)+'), r = '+fmt(Math.sqrt(R2))); }
  // an equation: x²/A ± y²/B = 1, or y² = kx
  if((m=s.match(/x\s*(?:²|\^\s*2)\s*\/\s*(\d+(?:\.\d+)?)\s*([+-])\s*y\s*(?:²|\^\s*2)\s*\/\s*(\d+(?:\.\d+)?)\s*=\s*1/))){
    const A=+m[1], B=+m[3]; let a,e;
    if(m[2]==='-'){ a=Math.sqrt(A); e=Math.sqrt(1+B/A); } else if(A>=B){ a=Math.sqrt(A); e=Math.sqrt(1-B/A); } else { a=Math.sqrt(B); e=Math.sqrt(1-A/B); }
    setP('a',a,'a = √'+fmt(Math.max(A,m[2]==='-'?A:B))+' = '+fmt(a)); setP('e',e,'e = '+fmt(e,3)); [A,B,1,2].forEach(used); gotE=gotA=true; }
  else if((m=s.match(/y\s*(?:²|\^\s*2)\s*=\s*(\d+(?:\.\d+)?)\s*x/))){ const a=+m[1]/4; setP('a',a,'4a = '+fmt(+m[1])+' → a = '+fmt(a)); setP('e',1,'e = 1'); used(+m[1]); used(2); gotE=gotA=true; }
  if(!gotE){ if((m=s.match(/(?:^|[^a-z])e\s*=\s*(\d+(?:\.\d+)?)/))){ setP('e',+m[1]); used(+m[1]); gotE=true; }
    else for(const w of (KW.ew||[])){ const i=s.indexOf(w); if(i<0) continue; const mm=s.slice(i+w.length).match(/^[^\d]{0,14}?(\d+(?:\.\d+)?)/); if(mm){ setP('e',+mm[1]); used(+mm[1]); gotE=true; break; } } }
  if(!gotA){ if((m=s.match(/(\d+(?:\.\d+)?)\s*(au|ua)(?![a-z])/))){ setP('a',+m[1],'a = '+m[1]+' AU'); used(+m[1]); gotA=true; }
    else { const ls=x.byKind('length'); if(ls[0]){ const v=ls[0].v*ls[0].f; setP('a',v,'a = '+fmt(v)+' m'); gotA=true; }
      else if((m=s.match(/(?:^|[^a-z])a\s*=\s*(\d+(?:\.\d+)?)/))){ setP('a',+m[1]); used(+m[1]); gotA=true; } } }
  if(!gotE){ const e0=x.p.e;
    if(x.has(s,KW.parw||[])) setP('e',1,'e = 1');
    else if(x.has(s,KW.hypw||[])&&!(e0>1.005)) setP('e',1.5,'e = 1.5');
    else if(x.has(s,KW.ellw||[])&&!(e0<0.995)) setP('e',0.6,'e = 0.6'); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","whispering gallery dome as a circle: (x − 3)² + (y − 4)² = 25, equation of a circle","gallery",{"a":5,"e":0,"h":3,"k":4}],
  ["en","whispering gallery: equation of a circle x² + y² − 6x − 8y = 0, find centre and radius","gallery",{"a":5,"e":0,"h":3,"k":4}],
  ["es","galería de los susurros circular: ecuación de la circunferencia (x − 2)² + (y + 1)² = 49","gallery",{"a":7,"e":0,"h":2,"k":-1}],
  ["hi","फुसफुसाहट गुंबद गैलरी, वृत्त का समीकरण (x − 3)² + (y − 4)² = 25","gallery",{"a":5,"e":0,"h":3,"k":4}],
  ["te","గుసగుసల గ్యాలరీ, వృత్త సమీకరణం x² + y² − 4x + 6y − 12 = 0","gallery",{"a":5,"e":0,"h":2,"k":-3}],
  ["ta","கிசுகிசு மாடம், வட்டத்தின் சமன்பாடு (x + 1)² + (y − 2)² = 9","gallery",{"a":3,"e":0,"h":-1,"k":2}],
  ["kn","ಪಿಸುಮಾತು ಗುಮ್ಮಟ, ವೃತ್ತದ ಸಮೀಕರಣ (x − 3)² + (y − 4)² = 25","gallery",{"a":5,"e":0,"h":3,"k":4}],
  ["en","satellite dish with focal length 0.6 m: a parabola, where is the focus?","dish",{"a":0.6,"e":1}],
  ["en","planet orbit as a conic section: ellipse with a = 0.39 AU and e = 0.21","orbit",{"a":0.39,"e":0.21}],
  ["en","cooling tower hyperbola x²/400 − y²/225 = 1","tower",{"a":20,"e":1.25}],
  ["en","whispering gallery ellipse x²/225 + y²/144 = 1","gallery",{"a":15,"e":0.6}],
  ["es","antena parabólica con distancia focal de 0.8 m, sección cónica","dish",{"a":0.8,"e":1}],
  ["hi","शीतलन टावर का अतिपरवलय, a = 25 मीटर, उत्केंद्रता 1.4","tower",{"a":25,"e":1.4}],
  ["te","గుసగుసల గ్యాలరీ దీర్ఘవృత్తం a = 10 మీటర్లు, ఉత్కేంద్రత 0.8","gallery",{"a":10,"e":0.8}],
  ["ta","செயற்கைக்கோள் டிஷ் பரவளையம், குவியத் தூரம் 1.2 மீட்டர்","dish",{"a":1.2,"e":1}],
  ["kn","ಗ್ರಹದ ಕಕ್ಷೆ ದೀರ್ಘವೃತ್ತ ಶಂಕುಜ, ಉತ್ಕೇಂದ್ರೀಯತೆ 0.5","orbit",{"e":0.5}]
],
i18n:{
 en:{
  "sw.dish":"A satellite dish is curved so all signals bounce to one spot, the receiver.","sw.orbit":"A planet goes around the Sun on a curved path (distances in AU: 1 AU is the Earth–Sun distance).","sw.tower":"A power station's cooling tower has curved sides with a narrow waist.","sw.gallery":"In a whispering gallery, a whisper at one spot is heard clearly at another spot far away.","sw.coneAn":"All these curves come from slicing a cone, and one number, e (the <b>eccentricity</b>), tells which curve. Here e = {e}: an <b>{ty}</b>.","sw.coneA":"All these curves come from slicing a cone, and one number, e (the <b>eccentricity</b>), tells which curve. Here e = {e}: a <b>{ty}</b>.","sw.circ":"e = 0 gives a circle: every point is the same distance, {a}{u}, from the centre.","sw.focus":"Each curve has a special point, the <b>focus</b>, and a line, the <b>directrix</b>. For every point on the curve: distance to focus = {e} × distance to the line.","sw.par":"e = 1: the point is equally far from both. The focus is {a}{u} from the bottom of the curve.","sw.parDish":"e = 1: the point is equally far from both. The focus is {a}{u} from the bottom of the curve: that is where the receiver goes.","sw.hyp":"e is more than 1, so the curve opens out in two arms. Its narrowest width is 2 × {a} = {w}{u}.","sw.ell":"e is less than 1, so the curve closes into an oval, {L}{u} long and {W}{u} wide. The two foci are {F}{u} apart.","sw.foci":"The two foci are {F}{u} apart.","sw.orbitT":"With the Sun at a focus, the planet comes as close as {n}{u} and goes as far as {f}{u}.","sw.try":"Try it: slide e from 0 up to 2 and watch the circle stretch into an ellipse, open into a parabola at 1, and split into a hyperbola.",
  "name":"Conic Sections: Parabola, Ellipse, Hyperbola",
  "fsub":"every point P obeys PF = e × PD (F = focus, D = directrix): e < 1 ellipse, e = 1 parabola, e > 1 hyperbola",
  "idea":"Slice a double cone with a flat plane and you get a circle, an ellipse, a parabola or a hyperbola. One number, the eccentricity e, tells them apart: it compares a point's distance from the focus with its distance from the directrix.",
  "p.a":"a: semi-axis (parabola: focal length)","p.e":"eccentricity e",
  "ex.dish":"📡 Satellite dish","ex.orbit":"🪐 Planet orbit","ex.tower":"🏭 Cooling tower","ex.gallery":"🗣️ Whispering gallery",
  "ty.circ":"circle","ty.ell":"ellipse","ty.par":"parabola","ty.hyp":"hyperbola",
  "v.ty":"curve","v.eq":"equation","v.f":"focus F","v.lr":"latus rectum","v.dir":"directrix","v.asy":"asymptotes",
  "t1":"With e = {e} the plane cuts the cone in this curve: {ty}. Its equation is {eq}.",
  "t2":"Every point P on it obeys PF = e × PD: its distance from the focus F is {e} times its distance from the directrix. Watch the moving point: the ratio PF ÷ PD never changes.",
  "t2c":"e = 0 gives a circle: every point is a = {a} {u} from the centre, and both foci sit at the centre.",
  "t3.dish":"Ask: why is the receiver at the focus, {c} {u} from the bottom of the dish? (A parabola reflects every ray parallel to its axis through the focus.)",
  "t3.orbit":"Ask: the Sun sits at a focus, not at the centre. How close and how far does the planet get? ({near} and {far} {u}: a − c and a + c.)",
  "t3.tower":"Ask: why build a cooling tower as a hyperbola turned about its axis? (Straight steel bars can make the curved shell, and the narrow waist, {w} {u} wide, speeds up the rising air.)",
  "t3.gallery":"Ask: two people stand at the foci, {d} {u} apart. Why can they hear a whisper? (Sound from one focus bounces off the wall straight to the other, and every path has the same length 2a = {l} {u}.)",
  "t4.ell":"For an ellipse b² = a² − c²: here b = {b} {u}, c = {c} {u}, and the latus rectum 2b² ÷ a = {lr} {u}.",
  "t4.par":"For the parabola y² = 4ax the focus is a = {a} {u} from the vertex, and the latus rectum is 4a = {lr} {u}.",
  "t4.hyp":"For a hyperbola b² = c² − a²: here b = {b} {u}, c = {c} {u}, the latus rectum 2b² ÷ a = {lr} {u}, and the asymptotes are y = ±{s}x.",
  "q1":"On the board: a = {a} {u} and e = {e}. Name the conic, then find b, the foci and the latus rectum.",
  "s1t":"e = {e}: {ty}.",
  "q2":"A satellite dish is {D} m across and {d} m deep. How far from the bottom should the receiver go?",
  "s2a":"Put the vertex at the origin: y² = 4ax, and the rim point ({d}, {h}) lies on it.",
  "q3":"An elliptical whispering gallery is {L} m long and {Wd} m wide. Where should two people stand, and what is e?",
  "s3a":"2a = {L} and 2b = {Wd}, so a = {a} and b = {b}.",
  "q4":"The side of a cooling tower follows x²/{A} − y²/{B} = 1 (in m). Find its narrowest width, its foci and its eccentricity.",
  "c.cone":"double cone","c.plane":"cutting plane","c.dir":"directrix",
  "p.h":"h: centre x","p.k":"k: centre y","v.C":"centre C (vertex of a parabola)","v.gen":"general form","t5o":"Move the centre with the sliders h and k: in the equation x becomes x − h and y becomes y − k.","t5s":"The centre is moved to C({h}, {k}): replace x by x − h and y by y − k, so the equation becomes {eq}.","t5c":"A circle with centre C({h}, {k}) and radius r = {a}: {eq}. Multiplied out, it is the general form {g}.","q1c":"On the board: a circle with centre ({h}, {k}) and radius {a} {u}. Write its equation in standard and general form.","q5":"Find the centre and the radius of the circle {eq}.","s5a":"Complete the squares in x and in y:",
  "t3.gc":"Ask: in a round gallery (like Gol Gumbaz in Vijayapura or St Paul's in London) a whisper creeps along the wall. Why? (The circular wall reflects the sound again and again at the same shallow angle, so it hugs the wall: {l} {u} for a full lap.)"
 },
 es:{
  "sw.dish":"Una antena parabólica está curvada para que todas las señales reboten a un solo punto, el receptor.","sw.orbit":"Un planeta gira alrededor del Sol por un camino curvo (distancias en UA: 1 UA es la distancia Tierra–Sol).","sw.tower":"La torre de refrigeración de una central tiene los lados curvos con una cintura estrecha.","sw.gallery":"En una galería de los susurros, un susurro en un punto se oye con claridad en otro punto lejano.","sw.coneAn":"Todas estas curvas salen de cortar un cono, y un solo número, e (la <b>excentricidad</b>), dice qué curva es. Aquí e = {e}: una <b>{ty}</b>.","sw.coneA":"Todas estas curvas salen de cortar un cono, y un solo número, e (la <b>excentricidad</b>), dice qué curva es. Aquí e = {e}: una <b>{ty}</b>.","sw.circ":"e = 0 da una circunferencia: todos los puntos están a la misma distancia del centro, {a}{u}.","sw.focus":"Cada curva tiene un punto especial, el <b>foco</b>, y una recta, la <b>directriz</b>. Para cada punto de la curva: distancia al foco = {e} × distancia a la recta.","sw.par":"e = 1: el punto está igual de lejos de los dos. El foco está a {a}{u} del fondo de la curva.","sw.parDish":"e = 1: el punto está igual de lejos de los dos. El foco está a {a}{u} del fondo de la curva: ahí va el receptor.","sw.hyp":"e es mayor que 1, así que la curva se abre en dos brazos. Su anchura mínima es 2 × {a} = {w}{u}.","sw.ell":"e es menor que 1, así que la curva se cierra en un óvalo de {L}{u} de largo y {W}{u} de ancho. Los dos focos están a {F}{u} uno del otro.","sw.foci":"Los dos focos están a {F}{u} uno del otro.","sw.orbitT":"Con el Sol en un foco, el planeta se acerca hasta {n}{u} y se aleja hasta {f}{u}.","sw.try":"Pruébalo: desliza e de 0 a 2 y mira cómo la circunferencia se estira en una elipse, se abre en una parábola en 1 y se parte en una hipérbola.",
  "name":"Secciones cónicas: parábola, elipse, hipérbola",
  "fsub":"todo punto P cumple PF = e × PD (F = foco, D = directriz): e < 1 elipse, e = 1 parábola, e > 1 hipérbola",
  "idea":"Corta un cono doble con un plano y obtienes una circunferencia, una elipse, una parábola o una hipérbola. Un solo número, la excentricidad e, las distingue: compara la distancia de un punto al foco con su distancia a la directriz.",
  "p.a":"a: semieje (parábola: distancia focal)","p.e":"excentricidad e",
  "ex.dish":"📡 Antena parabólica","ex.orbit":"🪐 Órbita de un planeta","ex.tower":"🏭 Torre de refrigeración","ex.gallery":"🗣️ Galería de los susurros",
  "ty.circ":"circunferencia","ty.ell":"elipse","ty.par":"parábola","ty.hyp":"hipérbola",
  "v.ty":"curva","v.eq":"ecuación","v.f":"foco F","v.lr":"lado recto","v.dir":"directriz","v.asy":"asíntotas",
  "t1":"Con e = {e} el plano corta el cono en esta curva: {ty}. Su ecuación es {eq}.",
  "t2":"Todo punto P de la curva cumple PF = e × PD: su distancia al foco F es {e} veces su distancia a la directriz. Mira el punto que se mueve: el cociente PF ÷ PD no cambia.",
  "t2c":"e = 0 da una circunferencia: todo punto está a a = {a} {u} del centro, y los dos focos coinciden en el centro.",
  "t3.dish":"Pregunta: ¿por qué el receptor está en el foco, a {c} {u} del fondo de la antena? (Una parábola refleja cada rayo paralelo a su eje hacia el foco.)",
  "t3.orbit":"Pregunta: el Sol está en un foco, no en el centro. ¿Cuánto se acerca y cuánto se aleja el planeta? ({near} y {far} {u}: a − c y a + c.)",
  "t3.tower":"Pregunta: ¿por qué una torre de refrigeración tiene forma de hipérbola girada sobre su eje? (Barras rectas de acero forman la pared curva, y la cintura estrecha, de {w} {u}, acelera el aire que sube.)",
  "t3.gallery":"Pregunta: dos personas están en los focos, a {d} {u} una de otra. ¿Por qué oyen un susurro? (El sonido que sale de un foco rebota en la pared y va directo al otro, y todos los caminos miden 2a = {l} {u}.)",
  "t4.ell":"En una elipse b² = a² − c²: aquí b = {b} {u}, c = {c} {u}, y el lado recto 2b² ÷ a = {lr} {u}.",
  "t4.par":"En la parábola y² = 4ax el foco está a a = {a} {u} del vértice, y el lado recto mide 4a = {lr} {u}.",
  "t4.hyp":"En una hipérbola b² = c² − a²: aquí b = {b} {u}, c = {c} {u}, el lado recto 2b² ÷ a = {lr} {u}, y las asíntotas son y = ±{s}x.",
  "q1":"En la pizarra: a = {a} {u} y e = {e}. Di qué cónica es y halla b, los focos y el lado recto.",
  "s1t":"e = {e}: {ty}.",
  "q2":"Una antena parabólica mide {D} m de ancho y {d} m de profundidad. ¿A qué distancia del fondo va el receptor?",
  "s2a":"Pon el vértice en el origen: y² = 4ax, y el punto del borde ({d}, {h}) está en la curva.",
  "q3":"Una galería de los susurros elíptica mide {L} m de largo y {Wd} m de ancho. ¿Dónde deben ponerse dos personas y cuánto vale e?",
  "s3a":"2a = {L} y 2b = {Wd}, así que a = {a} y b = {b}.",
  "q4":"El perfil de una torre de refrigeración sigue x²/{A} − y²/{B} = 1 (en m). Halla su anchura mínima, sus focos y su excentricidad.",
  "c.cone":"cono doble","c.plane":"plano de corte","c.dir":"directriz",
  "p.h":"h: centro x","p.k":"k: centro y","v.C":"centro C (vértice de una parábola)","v.gen":"forma general","t5o":"Mueve el centro con los deslizadores h y k: en la ecuación x pasa a ser x − h, e y pasa a ser y − k.","t5s":"El centro se mueve a C({h}, {k}): cambia x por x − h e y por y − k, y la ecuación queda {eq}.","t5c":"Una circunferencia de centro C({h}, {k}) y radio r = {a}: {eq}. Desarrollada, es la forma general {g}.","q1c":"En la pizarra: una circunferencia de centro ({h}, {k}) y radio {a} {u}. Escribe su ecuación en forma ordinaria y general.","q5":"Halla el centro y el radio de la circunferencia {eq}.","s5a":"Completa los cuadrados en x y en y:",
  "t3.gc":"Pregunta: en una galería redonda (como Gol Gumbaz en la India o la catedral de San Pablo en Londres) un susurro recorre la pared. ¿Por qué? (La pared circular refleja el sonido una y otra vez con el mismo ángulo rasante, así que va pegado a la pared: {l} {u} por vuelta.)"
 },
 hi:{
  "sw.dish":"उपग्रह डिश इस तरह मुड़ी होती है कि सारे संकेत टकराकर एक ही जगह, रिसीवर पर, पहुँचें।","sw.orbit":"एक ग्रह सूर्य के चारों ओर एक मुड़े हुए रास्ते पर घूमता है (दूरियाँ AU में: 1 AU पृथ्वी से सूर्य की दूरी है)।","sw.tower":"बिजलीघर के कूलिंग टावर की दीवारें मुड़ी हुई हैं और बीच में कमर पतली है।","sw.gallery":"फुसफुसाहट वाली दीर्घा में एक जगह की फुसफुसाहट दूर की दूसरी जगह साफ़ सुनाई देती है।","sw.coneAn":"ये सभी वक्र एक शंकु को काटने से बनते हैं, और एक संख्या, e (<b>उत्केंद्रता</b>), बताती है कि कौन-सा वक्र है। यहाँ e = {e}: <b>{ty}</b>।","sw.coneA":"ये सभी वक्र एक शंकु को काटने से बनते हैं, और एक संख्या, e (<b>उत्केंद्रता</b>), बताती है कि कौन-सा वक्र है। यहाँ e = {e}: <b>{ty}</b>।","sw.circ":"e = 0 से वृत्त बनता है: हर बिंदु केंद्र से बराबर दूरी पर है: {a}{u}।","sw.focus":"हर वक्र का एक खास बिंदु होता है, <b>नाभि</b>, और एक रेखा, <b>नियता</b>। वक्र के हर बिंदु के लिए: नाभि से दूरी = {e} × रेखा से दूरी।","sw.par":"e = 1: बिंदु दोनों से बराबर दूर है। नाभि वक्र के तले से {a}{u} पर है।","sw.parDish":"e = 1: बिंदु दोनों से बराबर दूर है। नाभि वक्र के तले से {a}{u} पर है: रिसीवर वहीं लगता है।","sw.hyp":"e 1 से ज़्यादा है, इसलिए वक्र दो भुजाओं में खुल जाता है। उसकी सबसे कम चौड़ाई 2 × {a} = {w}{u} है।","sw.ell":"e 1 से कम है, इसलिए वक्र बंद होकर अंडाकार बनता है: लंबाई {L}{u}, चौड़ाई {W}{u}। दोनों नाभियों के बीच की दूरी {F}{u} है।","sw.foci":"दोनों नाभियों के बीच की दूरी {F}{u} है।","sw.orbitT":"सूर्य एक नाभि पर होने से ग्रह सबसे पास {n}{u} तक आता है और सबसे दूर {f}{u} तक जाता है।","sw.try":"करके देखिए: e को 0 से 2 तक खिसकाइए और देखिए वृत्त खिंचकर दीर्घवृत्त बनता है, 1 पर खुलकर परवलय, और फिर बँटकर अतिपरवलय।",
  "name":"शंकु परिच्छेद: परवलय, दीर्घवृत्त, अतिपरवलय",
  "fsub":"हर बिंदु P के लिए PF = e × PD (F = नाभि, D = नियता): e < 1 दीर्घवृत्त, e = 1 परवलय, e > 1 अतिपरवलय",
  "idea":"दोहरे शंकु को एक समतल से काटिए: वृत्त, दीर्घवृत्त, परवलय या अतिपरवलय मिलता है। एक ही संख्या, उत्केंद्रता e, इन्हें अलग करती है: यह बिंदु की नाभि से दूरी की तुलना नियता से उसकी दूरी से करती है।",
  "p.a":"a: अर्ध-अक्ष (परवलय: नाभीय दूरी)","p.e":"उत्केंद्रता e",
  "ex.dish":"📡 सैटेलाइट डिश","ex.orbit":"🪐 ग्रह की कक्षा","ex.tower":"🏭 शीतलन टावर","ex.gallery":"🗣️ फुसफुसाहट गैलरी",
  "ty.circ":"वृत्त","ty.ell":"दीर्घवृत्त","ty.par":"परवलय","ty.hyp":"अतिपरवलय",
  "v.ty":"वक्र","v.eq":"समीकरण","v.f":"नाभि F","v.lr":"नाभिलंब","v.dir":"नियता","v.asy":"अनंतस्पर्शी",
  "t1":"e = {e} पर समतल शंकु को इस वक्र में काटता है: {ty}। इसका समीकरण {eq} है।",
  "t2":"इस पर हर बिंदु P के लिए PF = e × PD: नाभि F से उसकी दूरी नियता से दूरी की {e} गुना है। चलते बिंदु को देखिए: अनुपात PF ÷ PD कभी नहीं बदलता।",
  "t2c":"e = 0 पर वृत्त बनता है: हर बिंदु केंद्र से a = {a} {u} दूर है, और दोनों नाभियाँ केंद्र पर हैं।",
  "t3.dish":"पूछिए: रिसीवर नाभि पर, डिश के तल से {c} {u} दूर क्यों लगाते हैं? (परवलय अक्ष के समांतर हर किरण को नाभि की ओर परावर्तित करता है।)",
  "t3.orbit":"पूछिए: सूर्य केंद्र पर नहीं, एक नाभि पर है। ग्रह सबसे पास और सबसे दूर कितना जाता है? ({near} और {far} {u}: a − c और a + c।)",
  "t3.tower":"पूछिए: शीतलन टावर को अक्ष के चारों ओर घुमाए गए अतिपरवलय जैसा क्यों बनाते हैं? (सीधी इस्पात की छड़ें वक्र दीवार बना देती हैं, और {w} {u} चौड़ी पतली कमर ऊपर उठती हवा को तेज़ करती है।)",
  "t3.gallery":"पूछिए: दो लोग नाभियों पर, {d} {u} दूर खड़े हैं। वे फुसफुसाहट क्यों सुन लेते हैं? (एक नाभि से निकली ध्वनि दीवार से टकराकर सीधी दूसरी नाभि पर जाती है, और हर रास्ते की लंबाई 2a = {l} {u} है।)",
  "t4.ell":"दीर्घवृत्त में b² = a² − c²: यहाँ b = {b} {u}, c = {c} {u}, और नाभिलंब 2b² ÷ a = {lr} {u}।",
  "t4.par":"परवलय y² = 4ax में नाभि शीर्ष से a = {a} {u} दूर है, और नाभिलंब 4a = {lr} {u}।",
  "t4.hyp":"अतिपरवलय में b² = c² − a²: यहाँ b = {b} {u}, c = {c} {u}, नाभिलंब 2b² ÷ a = {lr} {u}, और अनंतस्पर्शी y = ±{s}x हैं।",
  "q1":"बोर्ड पर: a = {a} {u} और e = {e}। शंकु परिच्छेद का नाम बताइए, फिर b, नाभियाँ और नाभिलंब ज्ञात कीजिए।",
  "s1t":"e = {e}: {ty}।",
  "q2":"एक सैटेलाइट डिश {D} m चौड़ी और {d} m गहरी है। रिसीवर तल से कितनी दूर लगाना चाहिए?",
  "s2a":"शीर्ष को मूलबिंदु पर रखें: y² = 4ax, और किनारे का बिंदु ({d}, {h}) इस पर है।",
  "q3":"एक दीर्घवृत्ताकार फुसफुसाहट गैलरी {L} m लंबी और {Wd} m चौड़ी है। दो लोग कहाँ खड़े हों, और e कितना है?",
  "s3a":"2a = {L} और 2b = {Wd}, अतः a = {a} और b = {b}।",
  "q4":"एक शीतलन टावर की दीवार x²/{A} − y²/{B} = 1 (m में) का पालन करती है। उसकी सबसे कम चौड़ाई, नाभियाँ और उत्केंद्रता ज्ञात कीजिए।",
  "c.cone":"दोहरा शंकु","c.plane":"काटने वाला समतल","c.dir":"नियता",
  "p.h":"h: केंद्र का x","p.k":"k: केंद्र का y","v.C":"केंद्र C (परवलय का शीर्ष)","v.gen":"व्यापक रूप","t5o":"स्लाइडर h और k से केंद्र खिसकाइए: समीकरण में x की जगह x − h और y की जगह y − k आ जाता है।","t5s":"केंद्र C({h}, {k}) पर है: x को x − h से और y को y − k से बदलिए, तो समीकरण {eq} बनता है।","t5c":"केंद्र C({h}, {k}) और त्रिज्या r = {a} वाला वृत्त: {eq}। गुणा करके खोलने पर व्यापक रूप {g} मिलता है।","q1c":"बोर्ड पर: केंद्र ({h}, {k}) और त्रिज्या {a} {u} वाला वृत्त। इसका समीकरण मानक और व्यापक रूप में लिखिए।","q5":"वृत्त {eq} का केंद्र और त्रिज्या ज्ञात कीजिए।","s5a":"x और y में पूर्ण वर्ग बनाइए:",
  "t3.gc":"पूछिए: गोल गैलरी (जैसे विजयपुरा का गोल गुंबज) में फुसफुसाहट दीवार के साथ-साथ चलती है। क्यों? (गोल दीवार ध्वनि को बार-बार एक ही छोटे कोण पर परावर्तित करती है, इसलिए ध्वनि दीवार से चिपकी रहती है: पूरे चक्कर में {l} {u}।)"
 },
 te:{
  "sw.dish":"ఉపగ్రహ డిష్ ఎలా వంగి ఉంటుందంటే అన్ని సంకేతాలు ఒకే చోటుకు, రిసీవర్‌కు, పరావర్తనం చెందుతాయి.","sw.orbit":"ఒక గ్రహం సూర్యుని చుట్టూ వంకర దారిలో తిరుగుతుంది (దూరాలు AU లో: 1 AU అంటే భూమి–సూర్యుడి దూరం).","sw.tower":"విద్యుత్ కేంద్రపు కూలింగ్ టవర్ గోడలు వంగి ఉంటాయి, మధ్యలో సన్నని నడుము ఉంటుంది.","sw.gallery":"గుసగుసల గ్యాలరీలో ఒక చోట గుసగుస మరో దూరపు చోట స్పష్టంగా వినిపిస్తుంది.","sw.coneAn":"ఈ వక్రాలన్నీ ఒక శంకువును కోయడం వల్ల వస్తాయి, ఒకే సంఖ్య e (<b>ఉత్కేంద్రత</b>) ఏ వక్రమో చెబుతుంది. ఇక్కడ e = {e}: <b>{ty}</b>.","sw.coneA":"ఈ వక్రాలన్నీ ఒక శంకువును కోయడం వల్ల వస్తాయి, ఒకే సంఖ్య e (<b>ఉత్కేంద్రత</b>) ఏ వక్రమో చెబుతుంది. ఇక్కడ e = {e}: <b>{ty}</b>.","sw.circ":"e = 0 వృత్తాన్ని ఇస్తుంది: ప్రతి బిందువు కేంద్రం నుంచి ఒకే దూరంలో ఉంటుంది: {a}{u}.","sw.focus":"ప్రతి వక్రానికి ఒక ప్రత్యేక బిందువు, <b>నాభి</b>, ఒక రేఖ, <b>నియతరేఖ</b> ఉంటాయి. వక్రంపై ప్రతి బిందువుకు: నాభికి దూరం = {e} × రేఖకు దూరం.","sw.par":"e = 1: బిందువు రెండింటికీ సమాన దూరంలో ఉంటుంది. నాభి వక్రం అడుగు నుంచి {a}{u} దూరంలో ఉంది.","sw.parDish":"e = 1: బిందువు రెండింటికీ సమాన దూరంలో ఉంటుంది. నాభి వక్రం అడుగు నుంచి {a}{u} దూరంలో ఉంది: రిసీవర్ అక్కడే పెడతారు.","sw.hyp":"e 1 కంటే ఎక్కువ, కాబట్టి వక్రం రెండు భుజాలుగా తెరుచుకుంటుంది. దాని అతి తక్కువ వెడల్పు 2 × {a} = {w}{u}.","sw.ell":"e 1 కంటే తక్కువ, కాబట్టి వక్రం మూసుకుని అండాకారం అవుతుంది: పొడవు {L}{u}, వెడల్పు {W}{u}. రెండు నాభుల మధ్య దూరం {F}{u}.","sw.foci":"రెండు నాభుల మధ్య దూరం {F}{u}.","sw.orbitT":"సూర్యుడు ఒక నాభి వద్ద ఉండడంతో, గ్రహం అతి దగ్గరగా {n}{u} వరకు వస్తుంది, అతి దూరంగా {f}{u} వరకు వెళ్తుంది.","sw.try":"ప్రయత్నించండి: e ను 0 నుంచి 2 వరకు జరిపి, వృత్తం సాగి దీర్ఘవృత్తంగా, 1 వద్ద తెరుచుకుని పరావలయంగా, తర్వాత చీలి అతిపరావలయంగా మారడం చూడండి.",
  "name":"శాంకవాలు: పరావలయం, దీర్ఘవృత్తం, అతిపరావలయం",
  "fsub":"ప్రతి బిందువు P కి PF = e × PD (F = నాభి, D = నియతరేఖ): e < 1 దీర్ఘవృత్తం, e = 1 పరావలయం, e > 1 అతిపరావలయం",
  "idea":"రెండు శంకువుల జతను ఒక తలంతో కోస్తే వృత్తం, దీర్ఘవృత్తం, పరావలయం లేదా అతిపరావలయం వస్తుంది. ఒకే సంఖ్య, ఉత్కేంద్రత e, వాటిని వేరు చేస్తుంది: బిందువుకు నాభి నుండి దూరాన్ని నియతరేఖ నుండి దూరంతో పోలుస్తుంది.",
  "p.a":"a: అర్ధాక్షం (పరావలయం: నాభి దూరం)","p.e":"ఉత్కేంద్రత e",
  "ex.dish":"📡 శాటిలైట్ డిష్","ex.orbit":"🪐 గ్రహ కక్ష్య","ex.tower":"🏭 శీతలీకరణ టవర్","ex.gallery":"🗣️ గుసగుసల గ్యాలరీ",
  "ty.circ":"వృత్తం","ty.ell":"దీర్ఘవృత్తం","ty.par":"పరావలయం","ty.hyp":"అతిపరావలయం",
  "v.ty":"వక్రం","v.eq":"సమీకరణం","v.f":"నాభి F","v.lr":"నాభిలంబం","v.dir":"నియతరేఖ","v.asy":"అనంతస్పర్శరేఖలు",
  "t1":"e = {e} వద్ద తలం శంకువును ఈ వక్రంలో కోస్తుంది: {ty}. దాని సమీకరణం {eq}.",
  "t2":"దానిపై ప్రతి బిందువు P కి PF = e × PD: నాభి F నుండి దాని దూరం నియతరేఖ నుండి దూరానికి {e} రెట్లు. కదిలే బిందువును చూడండి: నిష్పత్తి PF ÷ PD ఎప్పుడూ మారదు.",
  "t2c":"e = 0 అయితే వృత్తం: ప్రతి బిందువు కేంద్రం నుండి a = {a} {u} దూరంలో ఉంటుంది, రెండు నాభులూ కేంద్రం వద్దే.",
  "t3.dish":"అడగండి: రిసీవర్‌ను నాభి వద్ద, డిష్ అడుగు నుండి {c} {u} దూరంలో ఎందుకు పెడతారు? (అక్షానికి సమాంతరంగా వచ్చే ప్రతి కిరణాన్ని పరావలయం నాభి వైపు పరావర్తనం చేస్తుంది.)",
  "t3.orbit":"అడగండి: సూర్యుడు కేంద్రంలో కాదు, ఒక నాభి వద్ద ఉన్నాడు. గ్రహం ఎంత దగ్గరగా, ఎంత దూరంగా వెళ్తుంది? ({near}, {far} {u}: a − c, a + c.)",
  "t3.tower":"అడగండి: శీతలీకరణ టవర్‌ను అక్షం చుట్టూ తిప్పిన అతిపరావలయంలా ఎందుకు కడతారు? (నేరుగా ఉండే ఉక్కు కడ్డీలతోనే వంపు గోడ తయారవుతుంది, {w} {u} వెడల్పు ఉన్న సన్నని నడుము పైకి లేచే గాలిని వేగవంతం చేస్తుంది.)",
  "t3.gallery":"అడగండి: ఇద్దరు వ్యక్తులు నాభుల వద్ద, {d} {u} దూరంలో నిలబడ్డారు. గుసగుస ఎందుకు వినిపిస్తుంది? (ఒక నాభి నుండి వచ్చే శబ్దం గోడకు తగిలి నేరుగా రెండో నాభికి చేరుతుంది; ప్రతి దారి పొడవు 2a = {l} {u}.)",
  "t4.ell":"దీర్ఘవృత్తంలో b² = a² − c²: ఇక్కడ b = {b} {u}, c = {c} {u}, నాభిలంబం 2b² ÷ a = {lr} {u}.",
  "t4.par":"పరావలయం y² = 4ax లో నాభి శీర్షం నుండి a = {a} {u} దూరంలో ఉంది, నాభిలంబం 4a = {lr} {u}.",
  "t4.hyp":"అతిపరావలయంలో b² = c² − a²: ఇక్కడ b = {b} {u}, c = {c} {u}, నాభిలంబం 2b² ÷ a = {lr} {u}, అనంతస్పర్శరేఖలు y = ±{s}x.",
  "q1":"బోర్డుపై: a = {a} {u}, e = {e}. శాంకవం పేరు చెప్పి, b, నాభులు, నాభిలంబం కనుగొనండి.",
  "s1t":"e = {e}: {ty}.",
  "q2":"ఒక శాటిలైట్ డిష్ వెడల్పు {D} m, లోతు {d} m. రిసీవర్‌ను అడుగు నుండి ఎంత దూరంలో పెట్టాలి?",
  "s2a":"శీర్షాన్ని మూలబిందువు వద్ద ఉంచండి: y² = 4ax, అంచు బిందువు ({d}, {h}) దానిపై ఉంది.",
  "q3":"ఒక దీర్ఘవృత్తాకార గుసగుసల గ్యాలరీ పొడవు {L} m, వెడల్పు {Wd} m. ఇద్దరు ఎక్కడ నిలబడాలి, e ఎంత?",
  "s3a":"2a = {L}, 2b = {Wd}, కాబట్టి a = {a}, b = {b}.",
  "q4":"ఒక శీతలీకరణ టవర్ గోడ x²/{A} − y²/{B} = 1 (m లో) ను పాటిస్తుంది. దాని కనిష్ఠ వెడల్పు, నాభులు, ఉత్కేంద్రత కనుగొనండి.",
  "c.cone":"జంట శంకువు","c.plane":"కోసే తలం","c.dir":"నియతరేఖ",
  "p.h":"h: కేంద్రం x","p.k":"k: కేంద్రం y","v.C":"కేంద్రం C (పరావలయ శీర్షం)","v.gen":"సాధారణ రూపం","t5o":"స్లైడర్లు h, k తో కేంద్రాన్ని జరపండి: సమీకరణంలో x స్థానంలో x − h, y స్థానంలో y − k వస్తాయి.","t5s":"కేంద్రం C({h}, {k}) కి జరిగింది: x ని x − h తో, y ని y − k తో మార్చండి, అప్పుడు సమీకరణం {eq}.","t5c":"కేంద్రం C({h}, {k}), వ్యాసార్ధం r = {a} గల వృత్తం: {eq}. విస్తరిస్తే సాధారణ రూపం {g}.","q1c":"బోర్డుపై: కేంద్రం ({h}, {k}), వ్యాసార్ధం {a} {u} గల వృత్తం. దాని సమీకరణాన్ని ప్రామాణిక, సాధారణ రూపాల్లో రాయండి.","q5":"వృత్తం {eq} కేంద్రం, వ్యాసార్ధం కనుగొనండి.","s5a":"x లోనూ y లోనూ పూర్ణ వర్గాలు చేయండి:",
  "t3.gc":"అడగండి: గుండ్రని గ్యాలరీలో (విజయపురలోని గోల్ గుంబజ్ లాగా) గుసగుస గోడ వెంబడే ప్రయాణిస్తుంది. ఎందుకు? (వృత్తాకార గోడ శబ్దాన్ని మళ్ళీ మళ్ళీ అదే చిన్న కోణంలో పరావర్తనం చేస్తుంది, కాబట్టి శబ్దం గోడను అంటిపెట్టుకుని వెళ్తుంది: ఒక పూర్తి చుట్టుకు {l} {u}.)"
 },
 ta:{
  "sw.dish":"செயற்கைக்கோள் தட்டு எல்லாச் சமிக்ஞைகளும் ஒரே இடத்துக்கு, ஏற்பிக்கு, தெறிக்கும்படி வளைக்கப்பட்டுள்ளது.","sw.orbit":"ஒரு கோள் சூரியனைச் சுற்றி வளைந்த பாதையில் செல்கிறது (தூரங்கள் AU இல்: 1 AU என்பது பூமி–சூரியன் தூரம்).","sw.tower":"மின்நிலையத்தின் குளிர்விப்புக் கோபுரத்துக்கு வளைந்த பக்கங்களும் குறுகிய இடையும் உள்ளன.","sw.gallery":"கிசுகிசு அரங்கில் ஓர் இடத்தில் கிசுகிசுப்பது தொலைவில் உள்ள இன்னோர் இடத்தில் தெளிவாகக் கேட்கிறது.","sw.coneAn":"இந்த வளைவுகள் அனைத்தும் ஒரு கூம்பை வெட்டுவதால் வருகின்றன; ஒரே எண் e (<b>மையத்தொலைத் தகவு</b>) எந்த வளைவு என்று சொல்கிறது. இங்கே e = {e}: <b>{ty}</b>.","sw.coneA":"இந்த வளைவுகள் அனைத்தும் ஒரு கூம்பை வெட்டுவதால் வருகின்றன; ஒரே எண் e (<b>மையத்தொலைத் தகவு</b>) எந்த வளைவு என்று சொல்கிறது. இங்கே e = {e}: <b>{ty}</b>.","sw.circ":"e = 0 வட்டத்தைத் தருகிறது: ஒவ்வொரு புள்ளியும் மையத்திலிருந்து ஒரே தூரத்தில் உள்ளது: {a}{u}.","sw.focus":"ஒவ்வொரு வளைவுக்கும் ஒரு சிறப்புப் புள்ளி, <b>குவியம்</b>, ஒரு கோடு, <b>இயக்குவரை</b> உண்டு. வளைவின் ஒவ்வொரு புள்ளிக்கும்: குவியத்துக்குத் தூரம் = {e} × கோட்டுக்குத் தூரம்.","sw.par":"e = 1: புள்ளி இரண்டிலிருந்தும் சம தூரத்தில் உள்ளது. குவியம் வளைவின் அடியிலிருந்து {a}{u} தொலைவில் உள்ளது.","sw.parDish":"e = 1: புள்ளி இரண்டிலிருந்தும் சம தூரத்தில் உள்ளது. குவியம் வளைவின் அடியிலிருந்து {a}{u} தொலைவில் உள்ளது: ஏற்பி அங்கேதான் வைக்கப்படுகிறது.","sw.hyp":"e 1 ஐ விட அதிகம், எனவே வளைவு இரண்டு கிளைகளாகத் திறக்கிறது. அதன் மிகக் குறைந்த அகலம் 2 × {a} = {w}{u}.","sw.ell":"e 1 ஐ விடக் குறைவு, எனவே வளைவு மூடி முட்டை வடிவம் ஆகிறது: நீளம் {L}{u}, அகலம் {W}{u}. இரண்டு குவியங்களுக்கு இடையிலான தூரம் {F}{u}.","sw.foci":"இரண்டு குவியங்களுக்கு இடையிலான தூரம் {F}{u}.","sw.orbitT":"சூரியன் ஒரு குவியத்தில் இருப்பதால், கோள் மிக அருகில் {n}{u} வரை வருகிறது, மிகத் தொலைவில் {f}{u} வரை செல்கிறது.","sw.try":"முயன்று பாருங்கள்: e ஐ 0 முதல் 2 வரை நகர்த்தி, வட்டம் நீண்டு நீள்வட்டமாகவும், 1 இல் திறந்து பரவளையமாகவும், பிறகு பிரிந்து அதிபரவளையமாகவும் மாறுவதைப் பாருங்கள்.",
  "name":"கூம்பு வெட்டுகள்: பரவளையம், நீள்வட்டம், அதிபரவளையம்",
  "fsub":"ஒவ்வொரு புள்ளி P-க்கும் PF = e × PD (F = குவியம், D = இயக்குவரை): e < 1 நீள்வட்டம், e = 1 பரவளையம், e > 1 அதிபரவளையம்",
  "idea":"இரட்டைக் கூம்பை ஒரு தளத்தால் வெட்டினால் வட்டம், நீள்வட்டம், பரவளையம் அல்லது அதிபரவளையம் கிடைக்கும். மையத்தொலைத் தகவு e என்ற ஒரே எண் அவற்றைப் பிரிக்கிறது: புள்ளிக்குக் குவியத்திலிருந்து உள்ள தூரத்தை இயக்குவரையிலிருந்து உள்ள தூரத்துடன் ஒப்பிடுகிறது.",
  "p.a":"a: அரை அச்சு (பரவளையம்: குவியத் தூரம்)","p.e":"மையத்தொலைத் தகவு e",
  "ex.dish":"📡 செயற்கைக்கோள் டிஷ்","ex.orbit":"🪐 கோளின் சுற்றுப்பாதை","ex.tower":"🏭 குளிரூட்டும் கோபுரம்","ex.gallery":"🗣️ கிசுகிசுப்புக் கூடம்",
  "ty.circ":"வட்டம்","ty.ell":"நீள்வட்டம்","ty.par":"பரவளையம்","ty.hyp":"அதிபரவளையம்",
  "v.ty":"வளைவரை","v.eq":"சமன்பாடு","v.f":"குவியம் F","v.lr":"செவ்வகலம்","v.dir":"இயக்குவரை","v.asy":"தொலைத்தொடுகோடுகள்",
  "t1":"e = {e}-இல் தளம் கூம்பை இந்த வளைவரையில் வெட்டுகிறது: {ty}. அதன் சமன்பாடு {eq}.",
  "t2":"அதிலுள்ள ஒவ்வொரு புள்ளி P-க்கும் PF = e × PD: குவியம் F-இலிருந்து அதன் தூரம் இயக்குவரையிலிருந்து உள்ள தூரத்தின் {e} மடங்கு. நகரும் புள்ளியைப் பாருங்கள்: PF ÷ PD விகிதம் மாறுவதே இல்லை.",
  "t2c":"e = 0 எனில் வட்டம்: ஒவ்வொரு புள்ளியும் மையத்திலிருந்து a = {a} {u} தொலைவில்; இரு குவியங்களும் மையத்திலேயே.",
  "t3.dish":"கேளுங்கள்: பெறுவியை ஏன் குவியத்தில், டிஷ்ஷின் அடியிலிருந்து {c} {u} தொலைவில் வைக்கிறார்கள்? (அச்சுக்கு இணையாக வரும் ஒவ்வொரு கதிரையும் பரவளையம் குவியத்தை நோக்கி எதிரொளிக்கிறது.)",
  "t3.orbit":"கேளுங்கள்: சூரியன் மையத்தில் அல்ல, ஒரு குவியத்தில் உள்ளது. கோள் எவ்வளவு அருகிலும் எவ்வளவு தொலைவிலும் செல்கிறது? ({near}, {far} {u}: a − c, a + c.)",
  "t3.tower":"கேளுங்கள்: குளிரூட்டும் கோபுரத்தை அச்சைச் சுற்றிச் சுழற்றிய அதிபரவளையமாக ஏன் கட்டுகிறார்கள்? (நேரான எஃகுக் கம்பிகளாலேயே வளைந்த சுவர் உருவாகும்; {w} {u} அகலமுள்ள குறுகிய இடுப்பு மேலே எழும் காற்றை வேகப்படுத்தும்.)",
  "t3.gallery":"கேளுங்கள்: இருவர் குவியங்களில், {d} {u} இடைவெளியில் நிற்கிறார்கள். கிசுகிசுப்பு ஏன் கேட்கிறது? (ஒரு குவியத்திலிருந்து வரும் ஒலி சுவரில் பட்டு நேராக மற்றக் குவியத்தை அடைகிறது; ஒவ்வொரு பாதையின் நீளமும் 2a = {l} {u}.)",
  "t4.ell":"நீள்வட்டத்தில் b² = a² − c²: இங்கே b = {b} {u}, c = {c} {u}, செவ்வகலம் 2b² ÷ a = {lr} {u}.",
  "t4.par":"பரவளையம் y² = 4ax-இல் குவியம் முனையிலிருந்து a = {a} {u} தொலைவில்; செவ்வகலம் 4a = {lr} {u}.",
  "t4.hyp":"அதிபரவளையத்தில் b² = c² − a²: இங்கே b = {b} {u}, c = {c} {u}, செவ்வகலம் 2b² ÷ a = {lr} {u}, தொலைத்தொடுகோடுகள் y = ±{s}x.",
  "q1":"பலகையில்: a = {a} {u}, e = {e}. கூம்பு வெட்டின் பெயரைக் கூறி, b, குவியங்கள், செவ்வகலம் காண்க.",
  "s1t":"e = {e}: {ty}.",
  "q2":"ஒரு செயற்கைக்கோள் டிஷ் {D} m அகலமும் {d} m ஆழமும் கொண்டது. பெறுவியை அடியிலிருந்து எவ்வளவு தொலைவில் வைக்க வேண்டும்?",
  "s2a":"முனையை ஆதியில் வையுங்கள்: y² = 4ax; விளிம்புப் புள்ளி ({d}, {h}) அதன் மேல் உள்ளது.",
  "q3":"ஒரு நீள்வட்டக் கிசுகிசுப்புக் கூடம் {L} m நீளமும் {Wd} m அகலமும் கொண்டது. இருவர் எங்கே நிற்க வேண்டும், e என்ன?",
  "s3a":"2a = {L}, 2b = {Wd}, எனவே a = {a}, b = {b}.",
  "q4":"ஒரு குளிரூட்டும் கோபுரத்தின் சுவர் x²/{A} − y²/{B} = 1 (m-இல்) ஐப் பின்பற்றுகிறது. அதன் குறைந்த அகலம், குவியங்கள், மையத்தொலைத் தகவு காண்க.",
  "c.cone":"இரட்டைக் கூம்பு","c.plane":"வெட்டும் தளம்","c.dir":"இயக்குவரை",
  "p.h":"h: மையத்தின் x","p.k":"k: மையத்தின் y","v.C":"மையம் C (பரவளையத்தின் முனை)","v.gen":"பொது வடிவம்","t5o":"h, k நகர்த்திகளால் மையத்தை நகர்த்துங்கள்: சமன்பாட்டில் x என்பது x − h ஆகவும் y என்பது y − k ஆகவும் மாறும்.","t5s":"மையம் C({h}, {k}) க்கு நகர்ந்துள்ளது: x ஐ x − h ஆலும் y ஐ y − k ஆலும் மாற்றுங்கள்; சமன்பாடு {eq} ஆகிறது.","t5c":"மையம் C({h}, {k}), ஆரம் r = {a} கொண்ட வட்டம்: {eq}. விரித்தால் பொது வடிவம் {g}.","q1c":"பலகையில்: மையம் ({h}, {k}), ஆரம் {a} {u} கொண்ட வட்டம். அதன் சமன்பாட்டைத் திட்ட வடிவிலும் பொது வடிவிலும் எழுதுக.","q5":"வட்டம் {eq} இன் மையத்தையும் ஆரத்தையும் காண்க.","s5a":"x இலும் y இலும் முழு வர்க்கம் ஆக்குங்கள்:",
  "t3.gc":"கேளுங்கள்: வட்டமான மாடத்தில் (விஜயபுராவின் கோல் கும்பஸ் போல) கிசுகிசு சுவரை ஒட்டியே செல்கிறது. ஏன்? (வட்டச் சுவர் ஒலியை மீண்டும் மீண்டும் அதே சிறிய கோணத்தில் எதிரொளிக்கிறது; எனவே ஒலி சுவரை ஒட்டிச் செல்கிறது: ஒரு முழுச் சுற்றுக்கு {l} {u}.)"
 },
 kn:{
  "sw.dish":"ಉಪಗ್ರಹ ಡಿಶ್ ಎಲ್ಲಾ ಸಂಕೇತಗಳು ಒಂದೇ ಜಾಗಕ್ಕೆ, ರಿಸೀವರ್‌ಗೆ, ಪ್ರತಿಫಲಿಸುವಂತೆ ಬಾಗಿದೆ.","sw.orbit":"ಒಂದು ಗ್ರಹ ಸೂರ್ಯನ ಸುತ್ತ ಬಾಗಿದ ದಾರಿಯಲ್ಲಿ ಸುತ್ತುತ್ತದೆ (ದೂರಗಳು AU ನಲ್ಲಿ: 1 AU ಎಂದರೆ ಭೂಮಿ–ಸೂರ್ಯ ದೂರ).","sw.tower":"ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ತಂಪಾಗಿಸುವ ಗೋಪುರಕ್ಕೆ ಬಾಗಿದ ಬದಿಗಳು ಮತ್ತು ಕಿರಿದಾದ ಸೊಂಟ ಇದೆ.","sw.gallery":"ಪಿಸುಮಾತಿನ ಗ್ಯಾಲರಿಯಲ್ಲಿ ಒಂದು ಜಾಗದ ಪಿಸುಮಾತು ದೂರದ ಇನ್ನೊಂದು ಜಾಗದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸುತ್ತದೆ.","sw.coneAn":"ಈ ಎಲ್ಲಾ ವಕ್ರರೇಖೆಗಳು ಒಂದು ಶಂಕುವನ್ನು ಕತ್ತರಿಸುವುದರಿಂದ ಬರುತ್ತವೆ; ಒಂದೇ ಸಂಖ್ಯೆ e (<b>ಉತ್ಕೇಂದ್ರೀಯತೆ</b>) ಯಾವ ವಕ್ರರೇಖೆ ಎಂದು ಹೇಳುತ್ತದೆ. ಇಲ್ಲಿ e = {e}: <b>{ty}</b>.","sw.coneA":"ಈ ಎಲ್ಲಾ ವಕ್ರರೇಖೆಗಳು ಒಂದು ಶಂಕುವನ್ನು ಕತ್ತರಿಸುವುದರಿಂದ ಬರುತ್ತವೆ; ಒಂದೇ ಸಂಖ್ಯೆ e (<b>ಉತ್ಕೇಂದ್ರೀಯತೆ</b>) ಯಾವ ವಕ್ರರೇಖೆ ಎಂದು ಹೇಳುತ್ತದೆ. ಇಲ್ಲಿ e = {e}: <b>{ty}</b>.","sw.circ":"e = 0 ವೃತ್ತವನ್ನು ಕೊಡುತ್ತದೆ: ಪ್ರತಿ ಬಿಂದುವೂ ಕೇಂದ್ರದಿಂದ ಒಂದೇ ದೂರದಲ್ಲಿದೆ: {a}{u}.","sw.focus":"ಪ್ರತಿ ವಕ್ರರೇಖೆಗೂ ಒಂದು ವಿಶೇಷ ಬಿಂದು, <b>ನಾಭಿ</b>, ಮತ್ತು ಒಂದು ರೇಖೆ, <b>ನಿಯತಾ ರೇಖೆ</b> ಇರುತ್ತವೆ. ವಕ್ರರೇಖೆಯ ಪ್ರತಿ ಬಿಂದುವಿಗೂ: ನಾಭಿಗೆ ದೂರ = {e} × ರೇಖೆಗೆ ದೂರ.","sw.par":"e = 1: ಬಿಂದು ಎರಡರಿಂದಲೂ ಸಮ ದೂರದಲ್ಲಿದೆ. ನಾಭಿ ವಕ್ರರೇಖೆಯ ತಳದಿಂದ {a}{u} ದೂರದಲ್ಲಿದೆ.","sw.parDish":"e = 1: ಬಿಂದು ಎರಡರಿಂದಲೂ ಸಮ ದೂರದಲ್ಲಿದೆ. ನಾಭಿ ವಕ್ರರೇಖೆಯ ತಳದಿಂದ {a}{u} ದೂರದಲ್ಲಿದೆ: ರಿಸೀವರ್ ಅಲ್ಲೇ ಇಡುತ್ತಾರೆ.","sw.hyp":"e 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ವಕ್ರರೇಖೆ ಎರಡು ತೋಳುಗಳಾಗಿ ತೆರೆಯುತ್ತದೆ. ಅದರ ಅತಿ ಕಡಿಮೆ ಅಗಲ 2 × {a} = {w}{u}.","sw.ell":"e 1 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ವಕ್ರರೇಖೆ ಮುಚ್ಚಿ ಅಂಡಾಕಾರವಾಗುತ್ತದೆ: ಉದ್ದ {L}{u}, ಅಗಲ {W}{u}. ಎರಡು ನಾಭಿಗಳ ನಡುವಿನ ದೂರ {F}{u}.","sw.foci":"ಎರಡು ನಾಭಿಗಳ ನಡುವಿನ ದೂರ {F}{u}.","sw.orbitT":"ಸೂರ್ಯ ಒಂದು ನಾಭಿಯಲ್ಲಿರುವುದರಿಂದ, ಗ್ರಹ ಅತಿ ಹತ್ತಿರ {n}{u} ವರೆಗೆ ಬರುತ್ತದೆ ಮತ್ತು ಅತಿ ದೂರ {f}{u} ವರೆಗೆ ಹೋಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: e ಅನ್ನು 0 ಯಿಂದ 2 ರವರೆಗೆ ಸರಿಸಿ, ವೃತ್ತ ಹಿಗ್ಗಿ ದೀರ್ಘವೃತ್ತವಾಗುವುದನ್ನು, 1 ನಲ್ಲಿ ತೆರೆದು ಪರವಲಯವಾಗುವುದನ್ನು, ನಂತರ ಒಡೆದು ಅತಿಪರವಲಯವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಶಂಕುಜಗಳು: ಪರವಲಯ, ದೀರ್ಘವೃತ್ತ, ಅತಿಪರವಲಯ",
  "fsub":"ಪ್ರತಿ ಬಿಂದು P ಗೆ PF = e × PD (F = ನಾಭಿ, D = ನಿಯತಾ ರೇಖೆ): e < 1 ದೀರ್ಘವೃತ್ತ, e = 1 ಪರವಲಯ, e > 1 ಅತಿಪರವಲಯ",
  "idea":"ಎರಡು ಶಂಕುಗಳ ಜೋಡಿಯನ್ನು ಒಂದು ಸಮತಲದಿಂದ ಕತ್ತರಿಸಿದರೆ ವೃತ್ತ, ದೀರ್ಘವೃತ್ತ, ಪರವಲಯ ಅಥವಾ ಅತಿಪರವಲಯ ಸಿಗುತ್ತದೆ. ಉತ್ಕೇಂದ್ರೀಯತೆ e ಎಂಬ ಒಂದೇ ಸಂಖ್ಯೆ ಅವುಗಳನ್ನು ಬೇರ್ಪಡಿಸುತ್ತದೆ: ಬಿಂದುವಿನ ನಾಭಿಯಿಂದ ದೂರವನ್ನು ನಿಯತಾ ರೇಖೆಯಿಂದ ದೂರದೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ.",
  "p.a":"a: ಅರ್ಧ ಅಕ್ಷ (ಪರವಲಯ: ನಾಭಿ ದೂರ)","p.e":"ಉತ್ಕೇಂದ್ರೀಯತೆ e",
  "ex.dish":"📡 ಉಪಗ್ರಹ ಡಿಶ್","ex.orbit":"🪐 ಗ್ರಹದ ಕಕ್ಷೆ","ex.tower":"🏭 ತಂಪುಗೊಳಿಸುವ ಗೋಪುರ","ex.gallery":"🗣️ ಪಿಸುಮಾತಿನ ಗ್ಯಾಲರಿ",
  "ty.circ":"ವೃತ್ತ","ty.ell":"ದೀರ್ಘವೃತ್ತ","ty.par":"ಪರವಲಯ","ty.hyp":"ಅತಿಪರವಲಯ",
  "v.ty":"ವಕ್ರ","v.eq":"ಸಮೀಕರಣ","v.f":"ನಾಭಿ F","v.lr":"ನಾಭಿಲಂಬ","v.dir":"ನಿಯತಾ ರೇಖೆ","v.asy":"ಅನಂತಸ್ಪರ್ಶಿಗಳು",
  "t1":"e = {e} ನಲ್ಲಿ ಸಮತಲವು ಶಂಕುವನ್ನು ಈ ವಕ್ರದಲ್ಲಿ ಕತ್ತರಿಸುತ್ತದೆ: {ty}. ಅದರ ಸಮೀಕರಣ {eq}.",
  "t2":"ಅದರ ಮೇಲಿನ ಪ್ರತಿ ಬಿಂದು P ಗೆ PF = e × PD: ನಾಭಿ F ನಿಂದ ಅದರ ದೂರ ನಿಯತಾ ರೇಖೆಯಿಂದ ದೂರದ {e} ಪಟ್ಟು. ಚಲಿಸುವ ಬಿಂದುವನ್ನು ನೋಡಿ: PF ÷ PD ಅನುಪಾತ ಎಂದಿಗೂ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t2c":"e = 0 ಆದರೆ ವೃತ್ತ: ಪ್ರತಿ ಬಿಂದು ಕೇಂದ್ರದಿಂದ a = {a} {u} ದೂರದಲ್ಲಿದೆ, ಎರಡೂ ನಾಭಿಗಳು ಕೇಂದ್ರದಲ್ಲೇ ಇವೆ.",
  "t3.dish":"ಕೇಳಿ: ಗ್ರಾಹಕವನ್ನು ನಾಭಿಯಲ್ಲಿ, ಡಿಶ್‌ನ ತಳದಿಂದ {c} {u} ದೂರದಲ್ಲಿ ಏಕೆ ಇಡುತ್ತಾರೆ? (ಅಕ್ಷಕ್ಕೆ ಸಮಾಂತರವಾಗಿ ಬರುವ ಪ್ರತಿ ಕಿರಣವನ್ನು ಪರವಲಯ ನಾಭಿಯತ್ತ ಪ್ರತಿಫಲಿಸುತ್ತದೆ.)",
  "t3.orbit":"ಕೇಳಿ: ಸೂರ್ಯ ಕೇಂದ್ರದಲ್ಲಲ್ಲ, ಒಂದು ನಾಭಿಯಲ್ಲಿದೆ. ಗ್ರಹ ಎಷ್ಟು ಹತ್ತಿರ ಮತ್ತು ಎಷ್ಟು ದೂರ ಹೋಗುತ್ತದೆ? ({near} ಮತ್ತು {far} {u}: a − c ಮತ್ತು a + c.)",
  "t3.tower":"ಕೇಳಿ: ತಂಪುಗೊಳಿಸುವ ಗೋಪುರವನ್ನು ಅಕ್ಷದ ಸುತ್ತ ತಿರುಗಿಸಿದ ಅತಿಪರವಲಯದಂತೆ ಏಕೆ ಕಟ್ಟುತ್ತಾರೆ? (ನೇರ ಉಕ್ಕಿನ ಸರಳುಗಳಿಂದಲೇ ಬಾಗಿದ ಗೋಡೆ ಆಗುತ್ತದೆ; {w} {u} ಅಗಲದ ಕಿರಿದಾದ ಸೊಂಟ ಮೇಲೇರುವ ಗಾಳಿಯನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ.)",
  "t3.gallery":"ಕೇಳಿ: ಇಬ್ಬರು ನಾಭಿಗಳಲ್ಲಿ, {d} {u} ಅಂತರದಲ್ಲಿ ನಿಂತಿದ್ದಾರೆ. ಪಿಸುಮಾತು ಏಕೆ ಕೇಳುತ್ತದೆ? (ಒಂದು ನಾಭಿಯಿಂದ ಬಂದ ಶಬ್ದ ಗೋಡೆಗೆ ತಾಗಿ ನೇರವಾಗಿ ಇನ್ನೊಂದು ನಾಭಿಗೆ ಹೋಗುತ್ತದೆ; ಪ್ರತಿ ದಾರಿಯ ಉದ್ದ 2a = {l} {u}.)",
  "t4.ell":"ದೀರ್ಘವೃತ್ತದಲ್ಲಿ b² = a² − c²: ಇಲ್ಲಿ b = {b} {u}, c = {c} {u}, ನಾಭಿಲಂಬ 2b² ÷ a = {lr} {u}.",
  "t4.par":"ಪರವಲಯ y² = 4ax ನಲ್ಲಿ ನಾಭಿ ಶೃಂಗದಿಂದ a = {a} {u} ದೂರದಲ್ಲಿದೆ; ನಾಭಿಲಂಬ 4a = {lr} {u}.",
  "t4.hyp":"ಅತಿಪರವಲಯದಲ್ಲಿ b² = c² − a²: ಇಲ್ಲಿ b = {b} {u}, c = {c} {u}, ನಾಭಿಲಂಬ 2b² ÷ a = {lr} {u}, ಅನಂತಸ್ಪರ್ಶಿಗಳು y = ±{s}x.",
  "q1":"ಫಲಕದಲ್ಲಿ: a = {a} {u}, e = {e}. ಶಂಕುಜದ ಹೆಸರು ಹೇಳಿ, ನಂತರ b, ನಾಭಿಗಳು ಮತ್ತು ನಾಭಿಲಂಬ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1t":"e = {e}: {ty}.",
  "q2":"ಒಂದು ಉಪಗ್ರಹ ಡಿಶ್ {D} m ಅಗಲ ಮತ್ತು {d} m ಆಳ ಇದೆ. ಗ್ರಾಹಕವನ್ನು ತಳದಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿ ಇಡಬೇಕು?",
  "s2a":"ಶೃಂಗವನ್ನು ಮೂಲಬಿಂದುವಿನಲ್ಲಿ ಇಡಿ: y² = 4ax; ಅಂಚಿನ ಬಿಂದು ({d}, {h}) ಅದರ ಮೇಲಿದೆ.",
  "q3":"ಒಂದು ದೀರ್ಘವೃತ್ತಾಕಾರದ ಪಿಸುಮಾತಿನ ಗ್ಯಾಲರಿ {L} m ಉದ್ದ ಮತ್ತು {Wd} m ಅಗಲ ಇದೆ. ಇಬ್ಬರು ಎಲ್ಲಿ ನಿಲ್ಲಬೇಕು, e ಎಷ್ಟು?",
  "s3a":"2a = {L}, 2b = {Wd}, ಆದ್ದರಿಂದ a = {a}, b = {b}.",
  "q4":"ಒಂದು ತಂಪುಗೊಳಿಸುವ ಗೋಪುರದ ಗೋಡೆ x²/{A} − y²/{B} = 1 (m ನಲ್ಲಿ) ಅನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ಅದರ ಕನಿಷ್ಠ ಅಗಲ, ನಾಭಿಗಳು ಮತ್ತು ಉತ್ಕೇಂದ್ರೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.cone":"ಜೋಡಿ ಶಂಕು","c.plane":"ಕತ್ತರಿಸುವ ಸಮತಲ","c.dir":"ನಿಯತಾ ರೇಖೆ",
  "p.h":"h: ಕೇಂದ್ರದ x","p.k":"k: ಕೇಂದ್ರದ y","v.C":"ಕೇಂದ್ರ C (ಪರವಲಯದ ಶೃಂಗ)","v.gen":"ಸಾಮಾನ್ಯ ರೂಪ","t5o":"h ಮತ್ತು k ಸ್ಲೈಡರ್‌ಗಳಿಂದ ಕೇಂದ್ರವನ್ನು ಸರಿಸಿ: ಸಮೀಕರಣದಲ್ಲಿ x ಬದಲು x − h, y ಬದಲು y − k ಬರುತ್ತದೆ.","t5s":"ಕೇಂದ್ರ C({h}, {k}) ಗೆ ಸರಿದಿದೆ: x ಅನ್ನು x − h ಇಂದ, y ಅನ್ನು y − k ಇಂದ ಬದಲಿಸಿ; ಸಮೀಕರಣ {eq} ಆಗುತ್ತದೆ.","t5c":"ಕೇಂದ್ರ C({h}, {k}) ಮತ್ತು ತ್ರಿಜ್ಯ r = {a} ಇರುವ ವೃತ್ತ: {eq}. ಬಿಡಿಸಿದರೆ ಸಾಮಾನ್ಯ ರೂಪ {g}.","q1c":"ಫಲಕದಲ್ಲಿ: ಕೇಂದ್ರ ({h}, {k}) ಮತ್ತು ತ್ರಿಜ್ಯ {a} {u} ಇರುವ ವೃತ್ತ. ಅದರ ಸಮೀಕರಣವನ್ನು ಪ್ರಮಾಣಿತ ಮತ್ತು ಸಾಮಾನ್ಯ ರೂಪಗಳಲ್ಲಿ ಬರೆಯಿರಿ.","q5":"ವೃತ್ತ {eq} ನ ಕೇಂದ್ರ ಮತ್ತು ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","s5a":"x ಮತ್ತು y ಯಲ್ಲಿ ಪೂರ್ಣ ವರ್ಗ ಮಾಡಿ:",
  "t3.gc":"ಕೇಳಿ: ದುಂಡನೆಯ ಗ್ಯಾಲರಿಯಲ್ಲಿ (ವಿಜಯಪುರದ ಗೋಲ ಗುಮ್ಮಟದಂತೆ) ಪಿಸುಮಾತು ಗೋಡೆಯ ಉದ್ದಕ್ಕೂ ಸಾಗುತ್ತದೆ. ಏಕೆ? (ವೃತ್ತಾಕಾರದ ಗೋಡೆ ಶಬ್ದವನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಅದೇ ಸಣ್ಣ ಕೋನದಲ್ಲಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಶಬ್ದ ಗೋಡೆಗೆ ಅಂಟಿಕೊಂಡು ಸಾಗುತ್ತದೆ: ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿಗೆ {l} {u}.)"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words,
// cnb = route-boost words, ew = eccentricity words (a number follows), parw / hypw / ellw = the curve named in the prompt
kw:{
  en:{law:["conic","parabola","hyperbola","ellipse","directrix","latus rectum","foci","eccentricity","equation of a circle","circle with centre","centre and radius"],
    ex:{dish:["satellite dish","dish antenna","parabolic dish","parabolic reflector"],orbit:["planet orbit","orbit of a planet","planet's orbit","orbit as a conic","orbit as an ellipse"],tower:["cooling tower","power station tower"],gallery:["whispering gallery","whisper"]},
    param:{a:["axis"],e:["eccentricity"]},
    cnb:["conic","directrix","latus rectum","hyperbola","hyperbolic","foci","focus and directrix","satellite dish","cooling tower","whispering gallery","equation of a circle","circle with centre","centre and radius"],
    ew:["eccentricity"],parw:["parabola","parabolic"],hypw:["hyperbola","hyperbolic"],ellw:["ellipse","elliptical"]},
  es:{law:["cónica","cónicas","parábola","hipérbola","elipse","directriz","lado recto","focos","excentricidad","ecuación de la circunferencia","centro y radio"],
    ex:{dish:["antena parabólica","antena de plato","reflector parabólico"],orbit:["órbita de un planeta","órbita del planeta","órbita elíptica"],tower:["torre de refrigeración","torre de enfriamiento"],gallery:["galería de los susurros","susurro"]},
    param:{a:["semieje"],e:["excentricidad"]},
    cnb:["cónica","directriz","lado recto","hipérbola","antena parabólica","torre de refrigeración","torre de enfriamiento","galería de los susurros","ecuación de la circunferencia","centro y radio"],
    ew:["excentricidad"],parw:["parábola","parabólica"],hypw:["hipérbola","hiperbólica"],ellw:["elipse","elíptica"]},
  hi:{law:["शंकु परिच्छेद","परवलय","अतिपरवलय","दीर्घवृत्त","नियता","नाभिलंब","उत्केंद्रता","उत्केन्द्रता","वृत्त का समीकरण"],
    ex:{dish:["सैटेलाइट डिश","डिश एंटीना"],orbit:["ग्रह की कक्षा","ग्रह कक्षा"],tower:["शीतलन टावर","कूलिंग टावर"],gallery:["फुसफुसाहट","गुंबद गैलरी"]},
    param:{a:["अर्ध-अक्ष","अर्धाक्ष"],e:["उत्केंद्रता"]},
    cnb:["शंकु परिच्छेद","अतिपरवलय","नियता","नाभिलंब","सैटेलाइट डिश","शीतलन टावर","कूलिंग टावर","फुसफुसाहट","वृत्त का समीकरण"],
    ew:["उत्केंद्रता","उत्केन्द्रता"],parw:["परवलय"],hypw:["अतिपरवलय"],ellw:["दीर्घवृत्त"]},
  te:{law:["శాంకవ","శంకువు ఛేదన","పరావలయ","అతిపరావలయ","దీర్ఘవృత్త","నియతరేఖ","నాభిలంబ","ఉత్కేంద్రత","వృత్త సమీకరణ"],
    ex:{dish:["శాటిలైట్ డిష్","డిష్ యాంటెనా"],orbit:["గ్రహ కక్ష్య","గ్రహం కక్ష్య"],tower:["శీతలీకరణ టవర్","కూలింగ్ టవర్"],gallery:["గుసగుస"]},
    param:{a:["అర్ధాక్ష"],e:["ఉత్కేంద్రత"]},
    cnb:["శాంకవ","శంకువు ఛేదన","అతిపరావలయ","నియతరేఖ","నాభిలంబ","శాటిలైట్ డిష్","శీతలీకరణ టవర్","కూలింగ్ టవర్","గుసగుస","వృత్త సమీకరణ"],
    ew:["ఉత్కేంద్రత"],parw:["పరావలయ"],hypw:["అతిపరావలయ"],ellw:["దీర్ఘవృత్త"]},
  ta:{law:["கூம்பு வெட்டு","பரவளைய","அதிபரவளைய","நீள்வட்ட","இயக்குவரை","செவ்வகல","மையத்தொலைத் தகவு","வட்டத்தின் சமன்பாடு"],
    ex:{dish:["செயற்கைக்கோள் டிஷ்","டிஷ் ஆண்டெனா"],orbit:["கோளின் சுற்றுப்பாதை","கோள் சுற்றுப்பாதை"],tower:["குளிரூட்டும் கோபுர","குளிர்விப்புக் கோபுர"],gallery:["கிசுகிசு"]},
    param:{a:["அரை அச்சு"],e:["மையத்தொலைத் தகவு"]},
    cnb:["கூம்பு வெட்டு","அதிபரவளைய","இயக்குவரை","செவ்வகல","செயற்கைக்கோள் டிஷ்","குளிரூட்டும் கோபுர","கிசுகிசு","வட்டத்தின் சமன்பாடு"],
    ew:["மையத்தொலைத் தகவு","மையப்பிறழ்வு"],parw:["பரவளைய"],hypw:["அதிபரவளைய"],ellw:["நீள்வட்ட"]},
  kn:{law:["ಶಂಕುಜ","ಶಂಕು ಛೇದ","ಪರವಲಯ","ಅತಿಪರವಲಯ","ದೀರ್ಘವೃತ್ತ","ನಿಯತಾ ರೇಖೆ","ನಾಭಿಲಂಬ","ಉತ್ಕೇಂದ್ರೀಯತೆ","ವೃತ್ತದ ಸಮೀಕರಣ"],
    ex:{dish:["ಉಪಗ್ರಹ ಡಿಶ್","ಡಿಶ್ ಆಂಟೆನಾ"],orbit:["ಗ್ರಹದ ಕಕ್ಷೆ","ಗ್ರಹ ಕಕ್ಷೆ"],tower:["ತಂಪುಗೊಳಿಸುವ ಗೋಪುರ","ಕೂಲಿಂಗ್ ಟವರ್"],gallery:["ಪಿಸುಮಾತು"]},
    param:{a:["ಅರ್ಧ ಅಕ್ಷ"],e:["ಉತ್ಕೇಂದ್ರೀಯತೆ"]},
    cnb:["ಶಂಕುಜ","ಶಂಕು ಛೇದ","ಅತಿಪರವಲಯ","ನಿಯತಾ ರೇಖೆ","ನಾಭಿಲಂಬ","ಉಪಗ್ರಹ ಡಿಶ್","ತಂಪುಗೊಳಿಸುವ ಗೋಪುರ","ಕೂಲಿಂಗ್ ಟವರ್","ಪಿಸುಮಾತು","ವೃತ್ತದ ಸಮೀಕರಣ"],
    ew:["ಉತ್ಕೇಂದ್ರೀಯತೆ","ಉತ್ಕೇಂದ್ರತೆ"],parw:["ಪರವಲಯ"],hypw:["ಅತಿಪರವಲಯ"],ellw:["ದೀರ್ಘವೃತ್ತ"]}
}
});
})(window.TB);
