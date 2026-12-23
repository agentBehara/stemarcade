// Limits & Approaching a Value — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='limits', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const sup=s=>String(s).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const small=x=>{ const a=Math.abs(x); if(a>0&&a<0.001){ const e=-Math.floor(Math.log10(a)), m=a*Math.pow(10,e); return fmt(m,2)+' × 10⁻'+sup(e); } return fmt(x,a<1?4:3); };
// value with n steps, and the limit, for each example (a = the fixed number of that example)
const V={zoom:(a,n)=>{ const x=a+1/n; return x*x+a*x+a*a; },zeno:(a,n)=>a*(1-Math.pow(0.5,n)),poly:(a,n)=>0.5*n*a*a*Math.sin(2*Math.PI/n),speed:(a,n)=>10*a+5/n};
const L={zoom:a=>3*a*a,zeno:a=>a,poly:a=>Math.PI*a*a,speed:a=>10*a};
const U={zoom:'',zeno:' m',poly:' m²',speed:' m/s'};
// two more cases as a mode (choice param; anything unknown → the example's own limit):
// trig: sin(ax) ÷ x as x = 1/n → 0 tends to a;  fp: first principle for f(x) = x², ((a + h)² − a²) ÷ h = 2a + h → 2a
V.trig=(a,n)=>n*Math.sin(a/n); L.trig=a=>a; U.trig='';
V.fp=(a,n)=>2*a+1/n; L.fp=a=>2*a; U.fp='';
// D-G3: L'Hôpital (1 − cos ax) ÷ x² → a²/2 (0/0 twice) and rationalising (√(x² + a²) − a) ÷ x² → 1/(2a), x = 1/n
V.lh=(a,n)=>{ const x=1/n; return (1-Math.cos(a*x))/(x*x); }; L.lh=a=>a*a/2; U.lh='';
V.rat=(a,n)=>{ const x=1/n; return (Math.sqrt(x*x+a*a)-a)/(x*x); }; L.rat=a=>1/(2*a); U.rat='';
const FX={trig:a=>x=>Math.abs(x)<1e-12?a:Math.sin(a*x)/x,lh:a=>x=>Math.abs(x)<1e-9?a*a/2:(1-Math.cos(a*x))/(x*x),rat:a=>x=>Math.abs(x)<1e-9?1/(2*a):(Math.sqrt(x*x+a*a)-a)/(x*x)};
const FS={trig:a=>'y = sin('+fmt(a)+'x) ÷ x',lh:a=>'y = (1 − cos '+fmt(a)+'x) ÷ x²',rat:a=>'y = (√(x² + '+fmt(a*a,4)+') − '+fmt(a)+') ÷ x²'};
// G4: squeeze theorem. sq: g = −ax² ≤ f = ax² sin(1/x) ≤ h = ax², x = 1/n → 0, limit 0;  sqs: g = cos x ≤ f = sin x ÷ x ≤ h = 1, x = 1/n → 0, limit 1
V.sq=(a,n)=>a*Math.sin(n)/(n*n); L.sq=()=>0; U.sq='';
V.sqs=(a,n)=>n*Math.sin(1/n); L.sqs=()=>1; U.sqs='';
const SQ={sq:{f:a=>x=>Math.abs(x)<1e-12?0:a*x*x*Math.sin(1/x),g:a=>x=>-a*x*x,h:a=>x=>a*x*x},sqs:{f:a=>x=>Math.abs(x)<1e-12?1:Math.sin(x)/x,g:a=>x=>Math.cos(x),h:a=>x=>1}};
const LIMS=['f → L','sin(ax) ÷ x','(f(a + h) − f(a)) ÷ h','(1 − cos ax) ÷ x²','(√(x² + a²) − a) ÷ x²','x² sin(1/x)','cos x ≤ sin x ÷ x ≤ 1'], MK=[null,'trig','fp','lh','rat','sq','sqs'];
const li=v=>Math.max(0,LIMS.indexOf(v));
TB.topic({
id:ID, subj:'math', ord:36, short:"x → a ⇒ f(x) → L",
hint:[],
// "limit of / as x approaches / tends to / Zeno / instantaneous": getting closer and closer (not a speed limit or inequality)
route:[{kw:'sqw',s:30},{re:'\\blim(?=[\\s_(])|\\blimit (of|as)\\b|\\blimits and\\b|limiting value|approach(es|ing)? (the )?(value|limit|\\d)|\\btends? to\\b|x\\s*(→|->)|\\bzeno|instantaneous (speed|rate)|smaller and smaller',kw:'limw',s:14},{kw:'fpw',s:30},{re:"l['’]h[oô]s?pital|lhopital",kw:'lhw',s:30},{kw:'ratw',s:24}],   // + 'first principle' words beat the derivative topics
formula:'x → a ⇒ f(x) → L',
params:{ n:{l:'p.n',u:'',min:3,max:60,step:1}, a:{l:'p.a',u:'',min:0.5,max:20,step:0.5}, lim:{l:'p.lim',choice:LIMS} },
examples:[
  {id:'zoom',set:{n:4,a:2,lim:LIMS[0]}},
  {id:'zeno',set:{n:5,a:8,lim:LIMS[0]}},
  {id:'poly',set:{n:8,a:5,lim:LIMS[0]}},
  {id:'speed',set:{n:10,a:2,lim:LIMS[0]}}
],
calc(p){ const n=clamp(Math.round(p.n),3,60), a=p.a, o={n,h:1/n,V:{},L:{},g:{},mode:li(p.lim)}; for(const k in V){ o.V[k]=V[k](a,n); o.L[k]=L[k](a); o.g[k]=Math.abs(o.L[k]-o.V[k]); } return o; },
vals(p,r,ex){ const id=MK[r.mode]||ex.id, u=U[id];
  if(SQ[id]){ const S=SQ[id], x=r.h; return [['x = 1/n',fmt(x,4)],['g(x)',fmt(S.g(p.a)(x),5)],['f(x)',fmt(S.f(p.a)(x),5)],['h(x)',fmt(S.h(p.a)(x),5)],[tx('v.L'),fmt(r.L[id],4)],[tx('v.g'),small(r.g[id])]]; }
  const _u=u, lt=k=>r.mode?tx(id+'.'+k):exT(this,ex,k);
  const o=[[lt('la')+' a',fmt(p.a)+(id==='zeno'||id==='poly'?' m':id==='speed'?' s':'')],[lt('ln')+' n',String(r.n)]];
  if(id==='zoom'||id==='speed'||r.mode) o.push(['h = 1/n',fmt(r.h,4)]);
  o.push([tx('v.V'),fmt(r.V[id],4)+u],[tx('v.L'),fmt(r.L[id],4)+u],[tx('v.g'),small(r.g[id])+u]); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=MK[r.mode]||ex.id, a=fmt(p.a), n=r.n, V=fmt(r.V[id],4).replace(/^-/,'−'), Lm=fmt(r.L[id],4), g0=r.g[id], u=U[id]||'', h=fmt(r.h,4), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const ids=['zoom','zeno','poly','speed','trig','fp','lh','rat','sq','sqs'], v={a,n,h,ah:fmt(p.a+r.h,4),a2:fmt(p.a*p.a,4),V,Lm,u,g:fmt(g0,4)};
  out.push(ids.includes(id)?S('ex.'+id,v):undefined);
  out.push(S(id==='sq'||id==='sqs'?'squeeze':'idea'));
  out.push(S(g0<1e-12?'nowTiny':g0<0.001?'nowSmall':'now',v));
  out.push(ids.includes(id)?S('lim.'+id,v):undefined);
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=MK[r.mode]||ex.id, o={n:r.n,a:fmt(p.a),V:fmt(r.V[id],4),L:fmt(r.L[id],4),g:small(r.g[id]),h:fmt(r.h,4),x:fmt(p.a+r.h,4)};
  return [tx('t1',o),tx('t2.'+id,o),tx('t3',o),tx('t4.'+id,o),tx('tsq'),tx('tlh')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const id=MK[r.mode]||ex.id, a=p.a, n=r.n, Lv=r.L[id], Vv=r.V[id], ph=t>=999?1:(t%8)/8; c.save();
  // ---- picture (top left) ----
  if(SQ[id]){ // squeeze: g ≤ f ≤ h near x = 0, zooming in; the band between g and h closes on the limit
    const S=SQ[id], fF=S.f(a), gF=S.g(a), hF=S.h(a), wz=t>=999?3/n:Math.max(3/n,(3/n)*4*Math.pow(0.35,(t%6)/2)), x0=70, x1=540, y0=40, y1=250, N=400;
    let lo=Infinity, hi=-Infinity; for(let i=0;i<=N;i++){ const xx=-wz+2*wz*i/N; [fF(xx),gF(xx),hF(xx)].forEach(v=>{ lo=Math.min(lo,v); hi=Math.max(hi,v); }); }
    const pad=(hi-lo)*0.12||0.5, X=v=>x0+(v+wz)/(2*wz)*(x1-x0), Y=v=>y1-(v-lo+pad)/(hi-lo+2*pad)*(y1-y0);
    c.strokeStyle=THEME.grid.replace('0.06','0.25'); c.lineWidth=1; c.strokeRect(x0,y0,x1-x0,y1-y0);
    c.fillStyle='rgba(76,175,80,0.18)'; c.beginPath(); for(let i=0;i<=N;i++){ const xx=-wz+2*wz*i/N; i?c.lineTo(X(xx),Y(hF(xx))):c.moveTo(X(xx),Y(hF(xx))); } for(let i=N;i>=0;i--){ const xx=-wz+2*wz*i/N; c.lineTo(X(xx),Y(gF(xx))); } c.closePath(); c.fill();
    c.strokeStyle=THEME.good; c.lineWidth=2.5; c.setLineDash([7,5]); [gF,hF].forEach(F=>{ c.beginPath(); for(let i=0;i<=N;i++){ const xx=-wz+2*wz*i/N; i?c.lineTo(X(xx),Y(F(xx))):c.moveTo(X(xx),Y(F(xx))); } c.stroke(); }); c.setLineDash([]);
    c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=N;i++){ const xx=-wz+2*wz*i/N; i?c.lineTo(X(xx),Y(fF(xx))):c.moveTo(X(xx),Y(fF(xx))); } c.stroke();
    c.fillStyle=THEME.sky; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(0),Y(Lv),7,0,7); c.fill(); c.stroke();
    const xp=r.h; if(xp<=wz){ const yg=Y(gF(xp)), yh=Y(hF(xp)); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(xp),yg); c.lineTo(X(xp),yh); c.stroke();
      [[yg,THEME.good],[Y(fF(xp)),THEME.gold],[yh,THEME.good]].forEach(([yy,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(X(xp),yy,6,0,7); c.fill(); }); }
    label(c,id==='sq'?'−'+fmt(a)+'x² ≤ '+fmt(a)+'x² sin(1/x) ≤ '+fmt(a)+'x²':'cos x ≤ sin x ÷ x ≤ 1',x0+170,id==='sq'?y0+18:y1-18,THEME.muted,14);
    label(c,'g',x1-14,clamp(Y(gF(wz)),y0+10,y1-10),THEME.good,14); label(c,'h',x1-14,clamp(Y(hF(wz))-(id==='sqs'?12:0),y0+10,y1-10),THEME.good,14);
    label(c,'x → 0: L = '+fmt(Lv),X(0),clamp(Y(Lv)+(id==='sqs'?28:-26),y0+12,y1-12),THEME.force,14); }
  else if(id==='zoom'){ const wz=t>=999?2:2*Math.pow(0.3,(t%6)/2.2), x0=70, x1=540, y0=40, y1=250, f=x=>x*x+a*x+a*a, S=[];
    let lo=Infinity, hi=-Infinity; for(let i=0;i<=60;i++){ const xx=a-wz+2*wz*i/60, v=f(xx); S.push([xx,v]); lo=Math.min(lo,v); hi=Math.max(hi,v); }
    const pad=(hi-lo)*0.12||1, X=v=>x0+(v-(a-wz))/(2*wz)*(x1-x0), Y=v=>y1-(v-lo+pad)/(hi-lo+2*pad)*(y1-y0);
    c.strokeStyle=THEME.grid.replace('0.06','0.25'); c.lineWidth=1; c.strokeRect(x0,y0,x1-x0,y1-y0);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); S.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); c.stroke();
    c.fillStyle=THEME.sky; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(a),Y(f(a)),8,0,7); c.fill(); c.stroke();
    const xp=a+r.h; if(xp<=a+wz){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(xp),Y(f(xp)),7,0,7); c.fill(); }
    label(c,tx('c.zoom',{z:fmt(2/wz,1)}),x0+80,y0+20,THEME.muted,14); label(c,'x = '+fmt(a)+': 0 ÷ 0',X(a),Math.min(Y(f(a))+30,y1-12),THEME.force,14); }
  else if(id==='zeno'){ const x0=60, x1=520, fy=235, P=d=>x0+(x1-x0)*d/a;
    c.fillStyle='#8d6e63'; c.fillRect(20,fy,560,10); c.fillStyle='#b0bec5'; c.fillRect(x1,60,26,fy-60); c.strokeStyle='#78909c'; c.lineWidth=2; for(let yy=70;yy<fy;yy+=22){ c.beginPath(); c.moveTo(x1,yy); c.lineTo(x1+26,yy); c.stroke(); }
    const k=t>=999?n:Math.min(n,Math.floor(ph*1.3*(n+1)));
    c.strokeStyle=THEME.vel; c.lineWidth=2.5; for(let i=0;i<Math.min(k,12);i++){ const s=P(a*(1-Math.pow(0.5,i))), e=P(a*(1-Math.pow(0.5,i+1))); c.beginPath(); c.moveTo(s,fy-4); c.quadraticCurveTo((s+e)/2,fy-4-Math.max(6,(e-s)*0.5),e,fy-4); c.stroke(); }
    const d=a*(1-Math.pow(0.5,k)); person(c,P(d)-8,fy,0.9,THEME.gold);
    label(c,tx('c.gap',{g:small(a-d)}),300,80,THEME.force,15); label(c,tx('c.step',{k}),300,115,THEME.vel,14); }
  else if(id==='poly'){ const cx=190, cy=145, R=100, rot=t>=999?0:t*0.15;
    c.fillStyle='rgba(255,95,168,0.35)'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
    c.fillStyle='#64b5f6'; c.beginPath(); for(let i=0;i<n;i++){ const an=rot+i*2*Math.PI/n; c.lineTo(cx+R*Math.cos(an),cy+R*Math.sin(an)); } c.closePath(); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.stroke();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.cos(rot),cy+R*Math.sin(rot)); c.stroke();
    label(c,'n = '+n,cx,cy+R+22,THEME.ink,15); label(c,'r = '+fmt(a)+' m',420,90,THEME.gold,15); label(c,tx('c.sliver'),420,140,THEME.force,14); }
  else if(FX[id]){ // the curve near x = 0: a hole at 0, heading for the limit
    const wz=t>=999?3/n:Math.max(3/n,(3/n)*4*Math.pow(0.35,(t%6)/2)), x0=70, x1=540, y0=40, y1=250, f=FX[id](a), S=[];
    let lo=Infinity, hi=-Infinity; for(let i=0;i<=80;i++){ const xx=-wz+2*wz*i/80, v=f(xx); S.push([xx,v]); lo=Math.min(lo,v); hi=Math.max(hi,v); }
    const pad=(hi-lo)*0.15||1, X=v=>x0+(v+wz)/(2*wz)*(x1-x0), Y=v=>y1-(v-lo+pad)/(hi-lo+2*pad)*(y1-y0);
    c.strokeStyle=THEME.grid.replace('0.06','0.25'); c.lineWidth=1; c.strokeRect(x0,y0,x1-x0,y1-y0);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); S.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); c.stroke();
    c.fillStyle=THEME.sky; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(0),Y(Lv),8,0,7); c.fill(); c.stroke();
    if(r.h<=wz){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(r.h),Y(f(r.h)),7,0,7); c.fill(); }
    label(c,FS[id](a),x0+120,y0+20,THEME.muted,14); label(c,'x = 0: 0 ÷ 0',X(0),clamp(Y(Lv)+30,y0+12,y1-12),THEME.force,14); }
  else if(id==='fp'){ // a square tile of side a grows by h: the extra area is 2ah + h²
    const s0=120, hp=clamp(s0*r.h/a,2,90)*(t>=999?1:0.55+0.45*Math.abs(Math.sin(t*0.8))), x0=110, y0=40+(90-hp);
    c.fillStyle='rgba(154,163,212,0.35)'; c.fillRect(x0,y0+hp,s0,s0); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x0,y0+hp,s0,s0);
    c.fillStyle='rgba(255,201,77,0.55)'; c.fillRect(x0+s0,y0+hp,hp,s0); c.fillRect(x0,y0,s0,hp); c.fillStyle='rgba(255,95,168,0.6)'; c.fillRect(x0+s0,y0,hp,hp);
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(x0,y0,s0+hp,s0+hp);
    label(c,'a = '+fmt(a),x0+s0/2,y0+hp+s0+18,THEME.ink,14); label(c,'h',x0+s0+hp/2,y0+hp+s0+18,THEME.gold,14);
    label(c,'(a + h)² − a² = 2ah + h²',410,90,THEME.gold,15); label(c,'÷ h → 2a + h',410,130,THEME.force,15); label(c,'h → 0: 2a',410,170,THEME.good,15); }
  else { const x0=70, x1=540, y0=40, y1=250, tm=a+1, sm_=5*tm*tm, X=v=>x0+v/tm*(x1-x0), Y=v=>y1-v/sm_*(y1-y0);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0,y1); c.lineTo(x1,y1); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=50;i++){ const tt=tm*i/50; i?c.lineTo(X(tt),Y(5*tt*tt)):c.moveTo(X(tt),Y(0)); } c.stroke();
    const hh=t>=999?r.h:r.h*(1+3*(1-ph)), A=[X(a),Y(5*a*a)], B=[X(a+hh),Y(5*(a+hh)*(a+hh))], sl=(B[1]-A[1])/(B[0]-A[0]);
    c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); c.moveTo(A[0]-80,A[1]-80*sl); c.lineTo(Math.min(B[0]+80,x1),A[1]+(Math.min(B[0]+80,x1)-A[0])*sl); c.stroke();
    const ts=10*a*(y1-y0)/sm_*(tm/(x1-x0)); c.strokeStyle=THEME.good; c.setLineDash([6,5]); c.beginPath(); c.moveTo(A[0]-90,A[1]+90*ts); c.lineTo(A[0]+90,A[1]-90*ts); c.stroke(); c.setLineDash([]);
    [A,B].forEach((q,i)=>{ c.fillStyle=i?THEME.force:THEME.gold; c.beginPath(); c.arc(q[0],q[1],6,0,7); c.fill(); });
    label(c,'s = 5t²',x0+60,y0+16,THEME.vel,14); label(c,'t = '+fmt(a)+' s',A[0],y1+18,THEME.gold,13); }
  // ---- the values approaching the limit ----
  const gx0=70, gx1=900, gy0=310, gy1=490, N=Math.max(n,10), vs=SQ[id]?[SQ[id].g(a)(1/3),SQ[id].h(a)(1/3),Lv,Vv]:[V[id](a,3),Lv,Vv], lo0=Math.min(...vs), hi0=Math.max(...vs), pad=(hi0-lo0)*0.15||1;
  const GX=k=>gx0+(k-3)/(N-3)*(gx1-gx0), GY=v=>gy1-(v-lo0+pad)/(hi0-lo0+2*pad)*(gy1-gy0);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0-10); c.lineTo(gx0,gy1); c.lineTo(gx1+20,gy1); c.stroke();
  c.strokeStyle=THEME.good; c.lineWidth=2.5; c.setLineDash([10,7]); c.beginPath(); c.moveTo(gx0,GY(Lv)); c.lineTo(gx1+20,GY(Lv)); c.stroke(); c.setLineDash([]);
  const kk=t>=999?n:3+Math.floor(clamp(ph*1.25,0,1)*(n-3));
  if(SQ[id]){ c.strokeStyle=THEME.good; c.lineWidth=2; c.setLineDash([5,4]); [SQ[id].g(a),SQ[id].h(a)].forEach(F=>{ c.beginPath(); for(let k=3;k<=N;k++){ k>3?c.lineTo(GX(k),GY(F(1/k))):c.moveTo(GX(k),GY(F(1/k))); } c.stroke(); }); c.setLineDash([]); }
  c.globalAlpha=0.3; c.fillStyle=THEME.muted; for(let k=n+1;k<=N;k++){ c.beginPath(); c.arc(GX(k),GY(V[id](a,k)),3.5,0,7); c.fill(); } c.globalAlpha=1;
  for(let k=3;k<=kk;k++){ c.fillStyle=k===n?THEME.force:THEME.vel; c.beginPath(); c.arc(GX(k),GY(V[id](a,k)),k===n?7:4.5,0,7); c.fill(); }
  label(c,'L = '+fmt(Lv,4)+U[id],gx1-60,GY(Lv)+(GY(Lv)>gy0+30?-20:20),THEME.good,15);
  label(c,'n = '+n+' → '+fmt(Vv,4),clamp(GX(n),150,780),clamp(GY(Vv)+(Vv>Lv?-26:26),gy0,gy1+8),THEME.force,14);
  label(c,tx('c.n'),gx1-10,gy1+24,THEME.muted,13);
  // ---- readout ----
  const R=id==='zoom'?['f(x) = (x³ − a³) ÷ (x − a)',`x = ${fmt(a)} + ${fmt(r.h,4)}: f = ${fmt(Vv,4)}`,`x → ${fmt(a)}: f(x) → 3a² = ${fmt(Lv,4)}`]
    :id==='zeno'?['d = a (1 − (½)ⁿ)',`d = ${fmt(Vv,4)} m`,`n → ∞: d → a = ${fmt(Lv)} m`]
    :id==='poly'?['A = ½ n r² sin(360° ÷ n)',`A = ${fmt(Vv,4)} m²`,`n → ∞: A → πr² = ${fmt(Lv,4)} m²`]
    :id==='trig'?[`sin(${fmt(a)}x) ÷ x,  x = ${fmt(r.h,4)}`,`= ${fmt(Vv,4)}`,`x → 0: → ${fmt(a)}`]
    :id==='sq'?[`−${fmt(a)}x² ≤ ${fmt(a)}x² sin(1/x) ≤ ${fmt(a)}x²`,`x = ${fmt(r.h,4)}: ${fmt(-a*r.h*r.h,5)} ≤ ${fmt(Vv,5)} ≤ ${fmt(a*r.h*r.h,5)}`,`x → 0: ±${fmt(a)}x² → 0 ⇒ f → 0`]
    :id==='sqs'?['cos x ≤ sin x ÷ x ≤ 1',`x = ${fmt(r.h,4)}: ${fmt(Math.cos(r.h),5)} ≤ ${fmt(Vv,5)} ≤ 1`,'x → 0: cos x → 1 ⇒ sin x ÷ x → 1']
    :id==='lh'?[`(1 − cos ${fmt(a)}x) ÷ x²,  x = ${fmt(r.h,4)}`,`= ${fmt(Vv,4)}`,`0 ÷ 0 → (${fmt(a)} sin ${fmt(a)}x) ÷ 2x → ${fmt(a*a,4)} cos ${fmt(a)}x ÷ 2 → ${fmt(Lv,4)}`]
    :id==='rat'?[`(√(x² + ${fmt(a*a,4)}) − ${fmt(a)}) ÷ x²,  x = ${fmt(r.h,4)}`,`= ${fmt(Vv,4)}`,`× (√(x² + a²) + a): 1 ÷ (√(x² + a²) + a) → ${fmt(Lv,4)}`]
    :id==='fp'?['f(x) = x²:  (f(a + h) − f(a)) ÷ h = 2a + h',`= ${fmt(Vv,4)}`,`h → 0: f′(${fmt(a)}) = 2a = ${fmt(Lv,4)}`]
    :['v̄ = (s(t + h) − s(t)) ÷ h = 10t + 5h',`v̄ = ${fmt(Vv,4)} m/s`,`h → 0: v̄ → 10t = ${fmt(Lv,4)} m/s`];
  R.push('|L − f| = '+small(r.g[id])); readout(c,R,W-350,20);
  c.restore();
},
problems(p,r,ex){
  const id=MK[r.mode]||ex.id, a=p.a, n=r.n, V_=fmt(r.V[id],4), L_=fmt(r.L[id],4); let cur;
  if(id==='sq') cur={from:true,q:tx('q1.sq',{a:fmt(a),x:fmt(r.h,4)}),steps:[`−1 ≤ sin(1/x) ≤ 1 ⇒ −${fmt(a)}x² ≤ f(x) ≤ ${fmt(a)}x²`,`x = ${fmt(r.h,4)}: ${fmt(-a*r.h*r.h,5)} ≤ ${fmt(r.V.sq,5)} ≤ ${fmt(a*r.h*r.h,5)}`,`x → 0: −${fmt(a)}x² → 0, ${fmt(a)}x² → 0 ⇒ f(x) → 0`],ans:`${fmt(r.V.sq,5)}; → 0`};
  else if(id==='sqs') cur={from:true,q:tx('q1.sqs',{x:fmt(r.h,4)}),steps:[`cos ${fmt(r.h,4)} = ${fmt(Math.cos(r.h),5)}`,`sin ${fmt(r.h,4)} ÷ ${fmt(r.h,4)} = ${fmt(r.V.sqs,5)} ≤ 1`,`x → 0: cos x → 1 ⇒ sin x ÷ x → 1`],ans:`${fmt(r.V.sqs,5)}; → 1`};
  else if(id==='lh') cur={from:true,q:tx('q1.lh',{a:fmt(a),x:fmt(r.h,4)}),steps:[`x = ${fmt(r.h,4)}: ${V_}`,`0 ÷ 0 ⇒ ${fmt(a)} sin(${fmt(a)}x) ÷ 2x`,`0 ÷ 0 ⇒ ${fmt(a*a,4)} cos(${fmt(a)}x) ÷ 2 → ${L_}`],ans:`${V_}; → ${L_}`};
  else if(id==='rat') cur={from:true,q:tx('q1.rat',{a:fmt(a),aa:fmt(a*a,4),x:fmt(r.h,4)}),steps:[`x = ${fmt(r.h,4)}: ${V_}`,`× (√(x² + ${fmt(a*a,4)}) + ${fmt(a)}) ÷ (√(x² + ${fmt(a*a,4)}) + ${fmt(a)}): x² ÷ (x²(√(x² + ${fmt(a*a,4)}) + ${fmt(a)}))`,`= 1 ÷ (√(x² + ${fmt(a*a,4)}) + ${fmt(a)}) → 1 ÷ ${fmt(2*a)} = ${L_}`],ans:`${V_}; → ${L_}`};
  else if(id==='trig') cur={from:true,q:tx('q1.trig',{a:fmt(a),x:fmt(r.h,4)}),steps:[`sin(${fmt(a)}x) ÷ x = ${fmt(a)} × (sin θ ÷ θ),  θ = ${fmt(a)}x`,`x = ${fmt(r.h,4)}: ${V_}`,`x → 0: sin θ ÷ θ → 1 ⇒ ${fmt(a)}`],ans:`${V_}; → ${fmt(a)}`};
  else if(id==='fp') cur={from:true,q:tx('q1.fp',{a:fmt(a),h:fmt(r.h,4)}),steps:[`((${fmt(a)} + h)² − ${fmt(a)}²) ÷ h = (2 × ${fmt(a)} × h + h²) ÷ h = ${fmt(2*a)} + h`,`h = ${fmt(r.h,4)}: ${V_}`,`h → 0: f′(${fmt(a)}) = ${L_}`],ans:`${V_}; f′(${fmt(a)}) = ${L_}`};
  else if(id==='zoom') cur={from:true,q:tx('q1.zoom',{a:fmt(a),x:fmt(a+r.h,4)}),steps:[`x³ − a³ = (x − a)(x² + ax + a²) ⇒ f(x) = x² + ${fmt(a)}x + ${fmt(a*a,4)}`,`f(${fmt(a+r.h,4)}) = ${V_}`,`x → ${fmt(a)}: f(x) → 3 × ${fmt(a)}² = ${L_}`],ans:`f = ${V_}; f(x) → ${L_}`};
  else if(id==='zeno') cur={from:true,q:tx('q1.zeno',{a:fmt(a),n}),steps:[`d = ${fmt(a)} × (1 − (½)${sup(n)}) = ${V_} m`,`n → ∞: (½)ⁿ → 0 ⇒ d → ${fmt(a)} m`],ans:`${V_} m; → ${fmt(a)} m`};
  else if(id==='poly') cur={from:true,q:tx('q1.poly',{a:fmt(a),n}),steps:[`A = ½ × ${n} × ${fmt(a)}² × sin(${fmt(360/n,2)}°) = ${V_} m²`,`n → ∞: A → π × ${fmt(a)}² = ${L_} m²`],ans:`${V_} m²; → ${L_} m²`};
  else { const b=a+r.h; cur={from:true,q:tx('q1.speed',{a:fmt(a),b:fmt(b,4)}),steps:[`(5 × ${fmt(b,4)}² − 5 × ${fmt(a)}²) ÷ ${fmt(r.h,4)} = ${V_} m/s`,`= 10 × ${fmt(a)} + 5 × ${fmt(r.h,4)}`,`h → 0: v̄ → 10 × ${fmt(a)} = ${L_} m/s`],ans:`${V_} m/s; → ${L_} m/s`}; }
  const c2=pick([2,3,4,5,6,7,8]);
  let q2={q:tx('q2',{c:c2,cc:c2*c2}),steps:[`x² − ${c2*c2} = (x − ${c2})(x + ${c2})`,`(x + ${c2}) → ${c2} + ${c2} = ${2*c2}`],ans:`${2*c2}`};
  const a3=pick([2,3,4,5,6]), c3=pick([1,2,4]), b3=rint(1,9), d3=rint(1,9);
  const q3={q:tx('q3',{a:a3,b:b3,c:c3,d:d3}),steps:[tx('s3a'),`(${a3} + ${b3}/x) ÷ (${c3} + ${d3}/x)`,`${b3}/x → 0, ${d3}/x → 0 ⇒ ${a3}/${c3} = ${fmt(a3/c3,3)}`],ans:`${fmt(a3/c3,3)}`};
  const D=pick([8,16,32,64]), k4=pick([3,4,5,6]), w4=D*(1-Math.pow(0.5,k4));
  const q4={q:tx('q4',{d:D,k:k4}),steps:[`${D} × (1 − (½)${sup(k4)}) = ${fmt(w4,4)} m`,`k → ∞: (½)ᵏ → 0 ⇒ ${D} m`],ans:`${fmt(w4,4)} m; → ${D} m`};
  if(id==='trig'){ const [p5,q5]=pick([[2,3],[3,2],[4,2],[5,3],[1,4],[6,4]]), ty=pick([0,1]);
    q2=ty?{q:tx('q5t',{p:p5}),steps:[`tan(${p5}x) ÷ x = (sin(${p5}x) ÷ x) × (1 ÷ cos(${p5}x))`,`x → 0: ${p5} × 1 = ${p5}`],ans:String(p5)}
      :{q:tx('q5',{p:p5,q:q5}),steps:[`sin(${p5}x) ÷ sin(${q5}x) = (sin(${p5}x) ÷ ${p5}x) × (${q5}x ÷ sin(${q5}x)) × (${p5} ÷ ${q5})`,`x → 0: 1 × 1 × ${p5}/${q5} = ${fmt(p5/q5,3)}`],ans:fmt(p5/q5,3)}; }
  if(id==='fp'){ const a6=pick([1,2,3,4]), b6=pick([2,3,5,-4]), d6=2*a6+b6;
    q2={q:tx('q6',{a:a6,b:b6<0?'− '+(-b6):'+ '+b6}),steps:[`f(${a6} + h) − f(${a6}) = (${a6} + h)² ${b6<0?'−':'+'} ${Math.abs(b6)}(${a6} + h) − (${a6*a6} ${b6<0?'−':'+'} ${Math.abs(b6*a6)}) = ${2*a6+b6}h + h²`,`÷ h: ${d6} + h`,`h → 0: f′(${a6}) = ${d6}`],ans:`f′(${a6}) = ${d6}`}; }
  const k7=pick([4,9,16,25,36]), r7=Math.sqrt(k7);
  const q7={q:tx('q7',{k:k7}),steps:[`× (√x + ${r7}) ÷ (√x + ${r7}): (x − ${k7}) ÷ ((x − ${k7})(√x + ${r7}))`,`= 1 ÷ (√x + ${r7}) → 1 ÷ ${2*r7}`],ans:fmt(1/(2*r7),4)};
  const q8={q:tx('q8'),steps:[tx('s8a'),'−x² ≤ x² sin(1/x) ≤ x²',tx('s8c')],ans:'0'};
  const k9=pick([2,3,4,5,7]);
  const q9={q:tx('q9',{k:k9}),steps:[tx('s9a'),`(${k9}e^(${k9}x)) ÷ 1 → ${k9} × 1`],ans:String(k9)};
  return [cur,q2,q3,q4,q7,q8,q9]; },
pickEx(x){ const K=this.kw, q=x.q, has=(l)=>l.some(w=>q.includes(w)); const all=g=>Object.values(K).flatMap(o=>o[g]||[]); if(has(all('lhw'))||has(all('ratw'))||has(all('sqw'))) return this.examples[0];
  if(/\bsin\b|\bsen\b|\btan\b/.test(q)&&!has(all('fpw'))) return this.examples[0]; if(has(all('fpw'))) return this.examples[3]; return null; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(); let gotA=false, gotN=false;
  const tm=low.replace(/−/g,'-').match(/(?:sin|sen)\s*\(?\s*(\d+(?:\.\d+)?)?\s*x\s*\)?\s*(?:\/|÷)\s*x/), fp=x.has(q,K.fpw||[]);
  const lhm=x.has(q,K.lhw||[]), rtm=x.has(q,K.ratw||[]), sqm=x.has(q,K.sqw||[]);
  if(sqm){ const one=/1\s*(?:\/|÷)\s*x/.test(low); setP('lim',one?LIMS[5]:LIMS[6],tx(one?'sq.und':'sqs.und')); gotA=true;
    const cm=one&&low.match(/(\d+(?:\.\d+)?)\s*x\s*(?:²|\^\s*2)\s*(?:sin|sen)/); if(cm){ setP('a',+cm[1],'a = '+cm[1]); }
    nums.forEach(nn=>{ if(!/^(n|h)$/.test(nn.kind||'')) nn.kind='used'; }); }
  else if(lhm||rtm){ setP('lim',lhm?LIMS[3]:LIMS[4],tx(lhm?'lh.und':'rat.und')); const mm=lhm?low.match(/cos\s*\(?\s*(\d+(?:\.\d+)?)\s*x/):low.match(/x\s*²\s*\+\s*(\d+(?:\.\d+)?)/); if(mm){ const v=lhm?+mm[1]:Math.sqrt(+mm[1]); setP('a',v,'a = '+fmt(v)); gotA=true; nums.forEach(nn=>{ if(nn.v===+mm[1]||nn.v===1||nn.v===2||nn.v===0) nn.kind='used'; }); } }
  else if(fp) setP('lim',LIMS[2],tx('fp.und'));
  else if(tm){ setP('lim',LIMS[1],tx('trig.und')); const v=tm[1]?+tm[1]:1; setP('a',v,'sin('+fmt(v)+'x) ÷ x'); gotA=true; nums.forEach(nn=>{ if(nn.v===v||nn.v===0) nn.kind='used'; }); }
  if(fp){ const m=low.match(/\bx\s*=\s*(\d+(?:\.\d+)?)/); if(m){ setP('a',+m[1],'a = '+m[1]); gotA=true; nums.forEach(nn=>{ if(nn.v===+m[1]||nn.v===2) nn.kind='used'; }); } }
  const take=(re,f)=>{ const m=low.match(re); if(!m) return; const at=m.index+m[0].lastIndexOf(m[1]); nums.forEach(nn=>{ if(nn.at===at) nn.kind='used'; }); f(+m[1]); };
  take(/(?:→|->|approaches|approaching|tends to|tiende a|se acerca a|की ओर|సమీపిస్తే|நெருங்கும்போது|ಸಮೀಪಿಸಿದಾಗ)\s*(-?\d+(?:\.\d+)?)/,v=>{ if(gotA) return; setP('a',v,'x → '+fmt(v)); gotA=true; });
  take(/\bt\s*=\s*(\d+(?:\.\d+)?)/,v=>{ setP('a',v,'t = '+fmt(v)+' s'); gotA=true; });
  nums.forEach(m=>{ if(m.kind==='used') return; const aft=low.slice(m.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart().slice(0,14), bef=low.slice(Math.max(0,m.at-14),m.at);
    if(x.has(bef,K.hw)&&m.v>0){ m.kind='used'; setP('n',Math.round(1/m.v),'h = '+fmt(m.v)+' → n = '+Math.round(1/m.v)); gotN=true; return; }
    if(!gotN&&x.has(aft,K.nw)){ m.kind='used'; setP('n',m.v); gotN=true; return; }
    if(!gotA&&(m.kind==='length'||x.has(bef,K.rw))){ m.kind='used'; setP('a',m.v); gotA=true; return; } }); },
tests:[
  ["en","squeeze theorem: limit of 3x² sin(1/x) as x → 0","zoom",{"lim":"x² sin(1/x)","a":3}],
  ["en","sandwich theorem: show sin x / x → 1 using cos x ≤ sin x / x ≤ 1","zoom",{"lim":"cos x ≤ sin x ÷ x ≤ 1"}],
  ["es","teorema del sándwich: límite de x² sin(1/x) cuando x tiende a 0","zoom",{"lim":"x² sin(1/x)"}],
  ["es","teorema del sándwich: sin x / x tiende a 1 con cos x ≤ sin x / x ≤ 1","zoom",{"lim":"cos x ≤ sin x ÷ x ≤ 1"}],
  ["hi","सैंडविच प्रमेय: 2x² sin(1/x) की सीमा, x → 0","zoom",{"lim":"x² sin(1/x)","a":2}],
  ["hi","सैंडविच प्रमेय: cos x ≤ sin x / x ≤ 1 से सीमा","zoom",{"lim":"cos x ≤ sin x ÷ x ≤ 1"}],
  ["te","శాండ్‌విచ్ సిద్ధాంతం: x² sin(1/x) అవధి, x → 0","zoom",{"lim":"x² sin(1/x)"}],
  ["te","శాండ్‌విచ్ సిద్ధాంతం: cos x ≤ sin x / x ≤ 1 అవధి","zoom",{"lim":"cos x ≤ sin x ÷ x ≤ 1"}],
  ["ta","சாண்ட்விச் தேற்றம்: 4x² sin(1/x) எல்லை, x → 0","zoom",{"lim":"x² sin(1/x)","a":4}],
  ["ta","சாண்ட்விச் தேற்றம்: cos x ≤ sin x / x ≤ 1 எல்லை","zoom",{"lim":"cos x ≤ sin x ÷ x ≤ 1"}],
  ["kn","ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: x² sin(1/x) ಮಿತಿ, x → 0","zoom",{"lim":"x² sin(1/x)"}],
  ["kn","ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: cos x ≤ sin x / x ≤ 1 ಮಿತಿ","zoom",{"lim":"cos x ≤ sin x ÷ x ≤ 1"}],
  ["en", "L'Hôpital's rule: limit of (1 - cos 4x)/x² as x → 0", "zoom", {"lim": "(1 − cos ax) ÷ x²", "a": 4}],
  ["es", "regla de L'Hôpital: límite de (1 - cos 3x)/x² cuando x tiende a 0", "zoom", {"lim": "(1 − cos ax) ÷ x²", "a": 3}],
  ["hi", "लोपिताल नियम: (1 - cos 2x)/x² की सीमा, x → 0", "zoom", {"lim": "(1 − cos ax) ÷ x²", "a": 2}],
  ["te", "లోపిటాల్ నియమం: (1 - cos 5x)/x² అవధి, x → 0", "zoom", {"lim": "(1 − cos ax) ÷ x²", "a": 5}],
  ["ta", "லோபிட்டால் விதி: (1 - cos 6x)/x² எல்லை, x → 0", "zoom", {"lim": "(1 − cos ax) ÷ x²", "a": 6}],
  ["kn", "ಲೋಪಿಟಾಲ್ ನಿಯಮ: (1 - cos 2x)/x² ಮಿತಿ, x → 0", "zoom", {"lim": "(1 − cos ax) ÷ x²", "a": 2}],
  ["en", "rationalise with the conjugate: limit of (√(x² + 9) - 3)/x² as x → 0", "zoom", {"lim": "(√(x² + a²) − a) ÷ x²", "a": 3}],
  ["es", "racionalizar con el conjugado: límite de (√(x² + 16) - 4)/x² cuando x tiende a 0", "zoom", {"lim": "(√(x² + a²) − a) ÷ x²", "a": 4}],
  ["hi", "परिमेयीकरण: (√(x² + 4) - 2)/x² की सीमा, x → 0", "zoom", {"lim": "(√(x² + a²) − a) ÷ x²", "a": 2}],
  ["te", "సంయుగ్మంతో అవధి: (√(x² + 25) - 5)/x², x → 0", "zoom", {"lim": "(√(x² + a²) − a) ÷ x²", "a": 5}],
  ["ta", "இணையியம் மூலம் எல்லை: (√(x² + 9) - 3)/x², x → 0", "zoom", {"lim": "(√(x² + a²) − a) ÷ x²", "a": 3}],
  ["kn", "ಸಂಯುಗ್ಮದಿಂದ ಮಿತಿ: (√(x² + 16) - 4)/x², x → 0", "zoom", {"lim": "(√(x² + a²) − a) ÷ x²", "a": 4}],
  ["en","limit of sin 3x / x as x → 0","zoom",{"a":3,"lim":"sin(ax) ÷ x"}],
  ["en","derivative of x² at x = 4 from first principles","speed",{"a":4,"lim":"(f(a + h) − f(a)) ÷ h"}],
  ["es","límite de sen 2x / x cuando x tiende a 0","zoom",{"a":2,"lim":"sin(ax) ÷ x"}],
  ["es","derivada de x² en x = 3 por el primer principio","speed",{"a":3,"lim":"(f(a + h) − f(a)) ÷ h"}],
  ["hi","सीमा मान: sin 4x / x, x → 0","zoom",{"a":4,"lim":"sin(ax) ÷ x"}],
  ["hi","प्रथम सिद्धांत से x² का अवकलज, x = 3 पर","speed",{"a":3,"lim":"(f(a + h) − f(a)) ÷ h"}],
  ["te","అవధి విలువ: sin 5x / x, x → 0","zoom",{"a":5,"lim":"sin(ax) ÷ x"}],
  ["te","ప్రథమ సూత్రం ద్వారా x² అవకలజం, x = 2 వద్ద","speed",{"a":2,"lim":"(f(a + h) − f(a)) ÷ h"}],
  ["ta","எல்லை மதிப்பு: sin 2x / x, x → 0","zoom",{"a":2,"lim":"sin(ax) ÷ x"}],
  ["ta","முதல் கொள்கை மூலம் x² இன் வகைக்கெழு, x = 5 இல்","speed",{"a":5,"lim":"(f(a + h) − f(a)) ÷ h"}],
  ["kn","ಮಿತಿ ಮೌಲ್ಯ: sin 3x / x, x → 0","zoom",{"a":3,"lim":"sin(ax) ÷ x"}],
  ["kn","ಪ್ರಥಮ ತತ್ವದಿಂದ x² ನ ಅವಕಲಜ, x = 4 ರಲ್ಲಿ","speed",{"a":4,"lim":"(f(a + h) − f(a)) ÷ h"}],
  ["en","limit as x approaches 3 of (x³ − 27)/(x − 3), zoom in on the curve","zoom",{"a":3}],
  ["en","Zeno: walk to a wall 8 m away, each step half the remaining distance, 10 steps","zeno",{"a":8,"n":10}],
  ["en","limit of the area of a polygon in a circle of radius 5 m with 24 sides","poly",{"a":5,"n":24}],
  ["en","instantaneous speed as a limit: ball falling s = 5t², at t = 2 s, interval 0.1 s","speed",{"a":2,"n":10}],
  ["es","límite cuando x tiende a 4, acercando el zoom a la curva","zoom",{"a":4}],
  ["hi","ज़ेनो: दीवार 6 मीटर दूर, हर कदम बचे हुए का आधा, 8 कदम, सीमा मान","zeno",{"a":6,"n":8}],
  ["te","అవధి విలువ: 5 మీటర్ల వ్యాసార్ధం గల వృత్తంలో 30 భుజాల బహుభుజి వైశాల్యం","poly",{"a":5,"n":30}],
  ["ta","எல்லை மதிப்பு: விழும் பந்தின் சராசரி வேகம், t = 3, இடைவெளி 0.25","speed",{"a":3,"n":4}],
  ["kn","ಮಿತಿ ಮೌಲ್ಯ: x → 2 ಆದಾಗ ವಕ್ರರೇಖೆಯನ್ನು ಹತ್ತಿರದಿಂದ ನೋಡಿ","zoom",{"a":2}]
],
i18n:{
 en:{
   "sw.ex.zoom":"The rule f(x) = (x³ − {a}³) ÷ (x − {a}) breaks at x = {a}: it gives 0 ÷ 0, which has no answer. So we sneak up close: x = {a} + 1/{n} = {ah}.","sw.ex.zeno":"You walk toward a wall {a} m away. Each step covers <b>half</b> of what is left. You take {n} steps.","sw.ex.poly":"We draw a shape with {n} equal sides inside a circle of radius {a} m (m: metres) and find its area.","sw.ex.speed":"A dropped ball falls 5 × t × t metres in t seconds. We find its average speed just after t = {a} s, over a tiny time of 1/{n} = {h} s.","sw.ex.trig":"We look at sin({a}x) ÷ x. At x = 0 it is 0 ÷ 0, so we try a tiny x = 1/{n} = {h}.","sw.ex.fp":"For f(x) = x × x, the slope at x = {a} is found from (f({a} + h) − f({a})) ÷ h, with a tiny step h = {h}.","sw.ex.lh":"We look at (1 − cos {a}x) ÷ (x × x). At x = 0 it is 0 ÷ 0, so we try a tiny x = {h}.","sw.ex.rat":"We look at (√(x² + {a2}) − {a}) ÷ x². At x = 0 it is 0 ÷ 0, so we try a tiny x = {h}.","sw.ex.sq":"The curve {a}x² × sin(1/x) wiggles faster and faster near x = 0. We try x = {h}.","sw.ex.sqs":"We look at sin x ÷ x near x = 0, where it is 0 ÷ 0. We try x = {h}.","sw.squeeze":"<b>Squeeze</b>: if a curve is trapped between two others that meet at the same number, it must go there too.","sw.idea":"A <b>limit</b> is the number we get closer and closer to, even if we never land exactly on it.","sw.nowTiny":"Now the value is <b>{V}{u}</b>. The limit is <b>{Lm}{u}</b>, and the gap is too tiny to show.","sw.nowSmall":"Now the value is <b>{V}{u}</b>. The limit is <b>{Lm}{u}</b>, and the gap is less than 0.001{u}.","sw.now":"Now the value is <b>{V}{u}</b>. The limit is <b>{Lm}{u}</b>, and the gap is only {g}{u}.","sw.lim.zoom":"The limit is 3 × {a} × {a} = {Lm}.","sw.lim.zeno":"You never quite touch the wall, but the distance walked heads for {a} m.","sw.lim.poly":"More sides hug the circle, so the area heads for π × {a} × {a} = {Lm} m².","sw.lim.speed":"As the time gets tinier, the average speed heads for 10 × {a} = {Lm} m/s: the speed at that instant.","sw.lim.trig":"As x shrinks, sin({a}x) ÷ x heads for {a}.","sw.lim.fp":"The answer is 2 × {a} + h, which heads for 2 × {a} = {Lm}.","sw.lim.lh":"It heads for {a} × {a} ÷ 2 = {Lm}.","sw.lim.rat":"It heads for 1 ÷ (2 × {a}) = {Lm}.","sw.lim.sq":"It is trapped between −{a}x² and {a}x², which both go to 0, so it goes to 0.","sw.lim.sqs":"It is trapped between cos x and 1, which both go to 1, so it goes to 1.","sw.try":"Try it: move the n slider up and watch the gap shrink.",
  "t2.sq":"Squeeze: −1 ≤ sin(1/x) ≤ 1, so −{a}x² ≤ {a}x² sin(1/x) ≤ {a}x². At x = {h} the middle value is {V}, trapped between ±{a}x². Both bounds → 0, so the wiggling curve is forced to 0 too.","t4.sq":"Ask: why can't we just put x = 0? (sin(1/x) has no limit: it swings between −1 and 1 faster and faster.) The squeeze still works because the two bounds shrink to 0.","t2.sqs":"Squeeze: for small x (in radians), cos x ≤ sin x ÷ x ≤ 1. At x = {h}: sin x ÷ x = {V}. As x → 0, cos x → 1 and the top bound is 1, so sin x ÷ x → 1.","t4.sqs":"Where the bounds come from: in a unit circle, triangle area ≤ sector area ≤ tangent-triangle area gives sin x ≤ x ≤ tan x. Divide by sin x and flip: cos x ≤ sin x ÷ x ≤ 1.","q1.sq":"On the board: f(x) = {a}x² sin(1/x). Find f({x}) and use the squeeze theorem to find the limit as x → 0.","q1.sqs":"On the board: find sin x ÷ x at x = {x} (radians), check that cos x ≤ sin x ÷ x ≤ 1, and find the limit as x → 0.","sq.und":"squeeze theorem: x² sin(1/x)","sqs.und":"squeeze theorem: sin x ÷ x",
  "lh.la":"coefficient","lh.ln":"x = 1/n,","rat.la":"a","rat.ln":"x = 1/n,","t2.lh":"At x = 0 both top and bottom are 0. L'Hôpital: differentiate top and bottom separately — twice here: (1 − cos ax) ÷ x² → a sin ax ÷ 2x → a² cos ax ÷ 2 → a²/2 = {L}. At x = {h} the value is {V}.","t4.lh":"Ask: why may we differentiate top and bottom separately only for 0/0 or ∞/∞? (Otherwise the rule gives wrong answers, e.g. (x + 1) ÷ (x + 2) at 0.)","t2.rat":"0 ÷ 0 with a root: multiply top and bottom by the conjugate √(x² + a²) + a. The top becomes x², which cancels, leaving 1 ÷ (√(x² + a²) + a) → 1/(2a) = {L}. At x = {h}: {V}.","t4.rat":"Algebra first: factor and cancel, or rationalise with the conjugate, then substitute. Calculators near 0 can lose digits here; algebra cannot.","q1.lh":"On the board: find (1 − cos {a}x) ÷ x² at x = {x}, then use L'Hôpital's rule for the limit as x → 0.","q1.rat":"On the board: find (√(x² + {aa}) − {a}) ÷ x² at x = {x}, then rationalise to find the limit as x → 0.","tsq":"Squeeze theorem: if g(x) ≤ f(x) ≤ h(x) and g and h have the same limit L, then f → L too. Example: −x² ≤ x² sin(1/x) ≤ x², so it → 0; and cos x ≤ sin x ÷ x ≤ 1 gives sin x ÷ x → 1.","tlh":"Limit laws: the limit of a sum, product or quotient is the sum, product or quotient of the limits (if they exist and the bottom is not 0). For 0/0 first try factor-and-cancel, rationalising, or L'Hôpital's rule.","q7":"Find the limit of (√x − √{k}) ÷ (x − {k}) as x → {k}.","q8":"Use the squeeze theorem to find the limit of x² sin(1/x) as x → 0.","s8a":"−1 ≤ sin(1/x) ≤ 1 for every x ≠ 0, so multiply by x² ≥ 0:","s8c":"−x² → 0 and x² → 0, so the middle → 0.","q9":"Use L'Hôpital's rule to find the limit of (e^({k}x) − 1) ÷ x as x → 0.","s9a":"At x = 0: 0 ÷ 0, so differentiate top and bottom:","lh.und":"L'Hôpital's rule","rat.und":"rationalise with the conjugate",
  "name":"Limits & Approaching a Value",
  "fsub":"as x gets closer to a (or n grows), f gets as close as we like to L; the value at the point itself does not matter",
  "idea":"A limit is the value a quantity heads for when something gets closer and closer to a point, or more and more steps are taken. It may never be reached, yet the gap can be made as small as we like.",
  "p.n":"n: steps / sides","p.a":"a: the fixed number",
  "ex.zoom":"🔍 Zooming into a curve","ex.zeno":"🚶 Zeno's walk to a wall","ex.poly":"⭕ Polygon becoming a circle","ex.speed":"⏱️ Speed over a shorter interval",
  "zoom.la":"point","zoom.ln":"x = a + 1/n,","zeno.la":"distance to the wall","zeno.ln":"steps","poly.la":"radius","poly.ln":"sides","speed.la":"time","speed.ln":"interval 1/n,",
  "v.V":"value now","v.L":"limit L","v.g":"gap to the limit",
  "t1":"With n = {n} the value is {V}. The limit is {L}, and the gap is only {g}.",
  "t2.zoom":"f(x) = (x³ − {a}³) ÷ (x − {a}) is 0 ÷ 0 at x = {a}, so it has no value there. But f({x}) = {V}, and as x → {a}, f(x) → 3 × {a}² = {L}.",
  "t2.zeno":"Each step covers half of what is left. After {n} steps you have walked {V} m and {g} m remain: the distance heads for {a} m.",
  "t2.poly":"A regular polygon with {n} sides inside a circle of radius {a} m has area {V} m². More sides hug the circle, so the area → πr² = {L} m².",
  "t2.speed":"A dropped ball falls s = 5t² metres. Its average speed from t = {a} s over the next {h} s is {V} m/s. As the interval shrinks it → {L} m/s, the speed at that instant.",
  "t3":"Ask: does the value ever reach {L} exactly? For any n it does not, but we can make the gap smaller than any number we choose.",
  "t4.zoom":"Zoom in far enough on any smooth curve and it looks like a straight line. Maps, calculators and game engines use this all the time.",
  "t4.zeno":"Zeno's puzzle: infinitely many steps, yet a finite distance, because ½ + ¼ + ⅛ + … adds up to exactly 1.",
  "t4.poly":"Archimedes used polygons with 96 sides to show that π lies between 3.1408 and 3.1429.",
  "t4.speed":"A speedometer cannot wait an hour: it shows the average speed over a tiny time, which is very close to this limit.",
  "q1.zoom":"On the board: f(x) = (x³ − {a}³) ÷ (x − {a}). Find f({x}) and the value f(x) approaches as x → {a}.",
  "q1.zeno":"On the board: a wall is {a} m away and each step covers half of the gap left. How far have you walked after {n} steps, and what does the distance approach?",
  "q1.poly":"On the board: a regular polygon with {n} sides inside a circle of radius {a} m. Find its area and the value it approaches as the number of sides grows.",
  "q1.speed":"On the board: a ball falls s = 5t² metres. Find its average speed from t = {a} s to t = {b} s, and the speed it approaches as the interval shrinks.",
  "q2":"Find the value that (x² − {cc}) ÷ (x − {c}) approaches as x → {c}.",
  "q3":"Find the value that ({a}x + {b}) ÷ ({c}x + {d}) approaches as x becomes very large.",
  "q4":"You walk towards a wall {d} m away, each step covering half of the distance left. How far have you walked after {k} steps, and what is the limit?",
  "s3a":"Divide the top and the bottom by x:",
  "c.zoom":"zoom × {z}","c.gap":"gap left: {g} m","c.step":"step {k}","c.sliver":"pink gaps shrink","c.n":"n →",
  "p.lim":"which limit","trig.la":"coefficient","trig.ln":"x = 1/n,","fp.la":"point","fp.ln":"h = 1/n,","t2.trig":"Put θ = {a}x. Then sin({a}x) ÷ x = {a} × (sin θ ÷ θ). At x = {h} it is {V}. Because sin θ ÷ θ → 1 as θ → 0, the limit is {a}.","t4.trig":"Ask: why is sin θ ≈ θ for small angles in radians? Pendulum clocks and the small-angle rule rest on this limit: sin x ÷ x → 1 as x → 0.","t2.fp":"First principle: f′(a) is the limit of (f(a + h) − f(a)) ÷ h as h → 0. For f(x) = x² the quotient is 2a + h: with h = {h} it is {V}, and as h → 0 it tends to 2a = {L}.","t4.fp":"Ask: a square tile of side {a} m grows by a thin strip h. Why is the extra area almost exactly 2ah? (The tiny corner h² becomes negligible.) That is why the derivative of x² is 2x.","q1.trig":"On the board: find sin({a}x) ÷ x at x = {x}, and its limit as x → 0.","q1.fp":"On the board: use the first principle to find the derivative of f(x) = x² at x = {a}. First work out the quotient for h = {h}.","q5":"Find the limit of sin({p}x) ÷ sin({q}x) as x → 0.","q5t":"Find the limit of tan({p}x) ÷ x as x → 0.","q6":"Use the first principle to find f′({a}) for f(x) = x² {b}x.","trig.und":"limit of sin(ax) ÷ x","fp.und":"first principle"
 },
 es:{
   "sw.ex.zoom":"La regla f(x) = (x³ − {a}³) ÷ (x − {a}) falla en x = {a}: da 0 ÷ 0, que no tiene respuesta. Así que nos acercamos a escondidas: x = {a} + 1/{n} = {ah}.","sw.ex.zeno":"Caminas hacia una pared a {a} m. Cada paso recorre la <b>mitad</b> de lo que queda. Das {n} pasos.","sw.ex.poly":"Dibujamos una figura de {n} lados iguales dentro de un círculo de radio {a} m (m: metros) y hallamos su área.","sw.ex.speed":"Una pelota que se suelta cae 5 × t × t metros en t segundos. Hallamos su velocidad media justo después de t = {a} s, en un tiempo diminuto de 1/{n} = {h} s.","sw.ex.trig":"Miramos sin({a}x) ÷ x. En x = 0 da 0 ÷ 0, así que probamos un x diminuto = 1/{n} = {h}.","sw.ex.fp":"Para f(x) = x × x, la pendiente en x = {a} se halla con (f({a} + h) − f({a})) ÷ h, con un paso diminuto h = {h}.","sw.ex.lh":"Miramos (1 − cos {a}x) ÷ (x × x). En x = 0 da 0 ÷ 0, así que probamos un x diminuto = {h}.","sw.ex.rat":"Miramos (√(x² + {a2}) − {a}) ÷ x². En x = 0 da 0 ÷ 0, así que probamos un x diminuto = {h}.","sw.ex.sq":"La curva {a}x² × sin(1/x) ondula cada vez más rápido cerca de x = 0. Probamos x = {h}.","sw.ex.sqs":"Miramos sin x ÷ x cerca de x = 0, donde da 0 ÷ 0. Probamos x = {h}.","sw.squeeze":"<b>Encaje</b>: si una curva está atrapada entre otras dos que llegan al mismo número, ella también tiene que llegar ahí.","sw.idea":"Un <b>límite</b> es el número al que nos acercamos cada vez más, aunque nunca caigamos justo en él.","sw.nowTiny":"Ahora el valor es <b>{V}{u}</b>. El límite es <b>{Lm}{u}</b>, y la distancia es demasiado pequeña para verse.","sw.nowSmall":"Ahora el valor es <b>{V}{u}</b>. El límite es <b>{Lm}{u}</b>, y la distancia es menor que 0.001{u}.","sw.now":"Ahora el valor es <b>{V}{u}</b>. El límite es <b>{Lm}{u}</b>, y la distancia es solo {g}{u}.","sw.lim.zoom":"El límite es 3 × {a} × {a} = {Lm}.","sw.lim.zeno":"Nunca llegas a tocar la pared, pero la distancia recorrida tiende a {a} m.","sw.lim.poly":"Más lados se ajustan al círculo, así que el área tiende a π × {a} × {a} = {Lm} m².","sw.lim.speed":"Cuanto más diminuto es el tiempo, la velocidad media tiende a 10 × {a} = {Lm} m/s: la velocidad en ese instante.","sw.lim.trig":"Cuando x se encoge, sin({a}x) ÷ x tiende a {a}.","sw.lim.fp":"La respuesta es 2 × {a} + h, que tiende a 2 × {a} = {Lm}.","sw.lim.lh":"Tiende a {a} × {a} ÷ 2 = {Lm}.","sw.lim.rat":"Tiende a 1 ÷ (2 × {a}) = {Lm}.","sw.lim.sq":"Está atrapada entre −{a}x² y {a}x², que van las dos a 0, así que va a 0.","sw.lim.sqs":"Está atrapada entre cos x y 1, que van los dos a 1, así que va a 1.","sw.try":"Pruébalo: sube el control n y mira cómo se encoge la distancia.",
  "t2.sq":"Sándwich: −1 ≤ sin(1/x) ≤ 1, así que −{a}x² ≤ {a}x² sin(1/x) ≤ {a}x². En x = {h} el valor del medio es {V}, atrapado entre ±{a}x². Las dos cotas → 0, así que la curva que oscila también se ve obligada a ir a 0.","t4.sq":"Pregunta: ¿por qué no basta con poner x = 0? (sin(1/x) no tiene límite: oscila entre −1 y 1 cada vez más rápido.) El sándwich funciona igual porque las dos cotas se encogen a 0.","t2.sqs":"Sándwich: para x pequeño (en radianes), cos x ≤ sin x ÷ x ≤ 1. En x = {h}: sin x ÷ x = {V}. Cuando x → 0, cos x → 1 y la cota de arriba es 1, así que sin x ÷ x → 1.","t4.sqs":"De dónde salen las cotas: en un círculo unidad, área del triángulo ≤ área del sector ≤ área del triángulo tangente da sin x ≤ x ≤ tan x. Divide entre sin x e invierte: cos x ≤ sin x ÷ x ≤ 1.","q1.sq":"En la pizarra: f(x) = {a}x² sin(1/x). Halla f({x}) y usa el teorema del sándwich para hallar el límite cuando x → 0.","q1.sqs":"En la pizarra: halla sin x ÷ x en x = {x} (radianes), comprueba que cos x ≤ sin x ÷ x ≤ 1 y halla el límite cuando x → 0.","sq.und":"teorema del sándwich: x² sin(1/x)","sqs.und":"teorema del sándwich: sin x ÷ x",
  "lh.la":"coeficiente","lh.ln":"x = 1/n,","rat.la":"a","rat.ln":"x = 1/n,","t2.lh":"En x = 0 el numerador y el denominador valen 0. L'Hôpital: deriva arriba y abajo por separado, aquí dos veces: (1 − cos ax) ÷ x² → a sin ax ÷ 2x → a² cos ax ÷ 2 → a²/2 = {L}. En x = {h} el valor es {V}.","t4.lh":"Pregunta: ¿por qué solo se puede derivar arriba y abajo por separado en 0/0 o ∞/∞? (Si no, la regla falla: por ejemplo (x + 1) ÷ (x + 2) en 0.)","t2.rat":"0 ÷ 0 con una raíz: multiplica arriba y abajo por el conjugado √(x² + a²) + a. Arriba queda x², que se cancela, y queda 1 ÷ (√(x² + a²) + a) → 1/(2a) = {L}. En x = {h}: {V}.","t4.rat":"Primero el álgebra: factoriza y cancela, o racionaliza con el conjugado, y luego sustituye. Cerca de 0 la calculadora puede perder cifras; el álgebra no.","q1.lh":"En la pizarra: halla (1 − cos {a}x) ÷ x² en x = {x} y usa la regla de L'Hôpital para el límite cuando x → 0.","q1.rat":"En la pizarra: halla (√(x² + {aa}) − {a}) ÷ x² en x = {x} y racionaliza para hallar el límite cuando x → 0.","tsq":"Teorema del sándwich: si g(x) ≤ f(x) ≤ h(x) y g y h tienen el mismo límite L, entonces f → L. Ejemplo: −x² ≤ x² sin(1/x) ≤ x², así que → 0; y cos x ≤ sin x ÷ x ≤ 1 da sin x ÷ x → 1.","tlh":"Leyes de los límites: el límite de una suma, producto o cociente es la suma, producto o cociente de los límites (si existen y el denominador no es 0). Con 0/0 prueba primero factorizar y cancelar, racionalizar o la regla de L'Hôpital.","q7":"Halla el límite de (√x − √{k}) ÷ (x − {k}) cuando x → {k}.","q8":"Usa el teorema del sándwich para hallar el límite de x² sin(1/x) cuando x → 0.","s8a":"−1 ≤ sin(1/x) ≤ 1 para todo x ≠ 0; multiplica por x² ≥ 0:","s8c":"−x² → 0 y x² → 0, así que lo del medio → 0.","q9":"Usa la regla de L'Hôpital para hallar el límite de (e^({k}x) − 1) ÷ x cuando x → 0.","s9a":"En x = 0: 0 ÷ 0, así que deriva arriba y abajo:","lh.und":"regla de L'Hôpital","rat.und":"racionalizar con el conjugado",
  "name":"Límites: acercarse a un valor",
  "fsub":"cuando x se acerca a a (o n crece), f se acerca tanto como queramos a L; el valor en el punto mismo no importa",
  "idea":"Un límite es el valor al que se dirige una cantidad cuando algo se acerca cada vez más a un punto, o se dan cada vez más pasos. Quizá nunca se alcance, pero la diferencia puede hacerse tan pequeña como queramos.",
  "p.n":"n: pasos / lados","p.a":"a: el número fijo",
  "ex.zoom":"🔍 Hacer zoom en una curva","ex.zeno":"🚶 El paseo de Zenón hacia una pared","ex.poly":"⭕ Polígono que se vuelve círculo","ex.speed":"⏱️ Velocidad en un intervalo menor",
  "zoom.la":"punto","zoom.ln":"x = a + 1/n,","zeno.la":"distancia a la pared","zeno.ln":"pasos","poly.la":"radio","poly.ln":"lados","speed.la":"tiempo","speed.ln":"intervalo 1/n,",
  "v.V":"valor actual","v.L":"límite L","v.g":"distancia al límite",
  "t1":"Con n = {n} el valor es {V}. El límite es {L} y la diferencia es solo {g}.",
  "t2.zoom":"f(x) = (x³ − {a}³) ÷ (x − {a}) da 0 ÷ 0 en x = {a}: ahí no tiene valor. Pero f({x}) = {V}, y cuando x → {a}, f(x) → 3 × {a}² = {L}.",
  "t2.zeno":"Cada paso recorre la mitad de lo que falta. Tras {n} pasos has andado {V} m y faltan {g} m: la distancia se dirige a {a} m.",
  "t2.poly":"Un polígono regular de {n} lados dentro de un círculo de radio {a} m tiene área {V} m². Con más lados se pega al círculo y el área → πr² = {L} m².",
  "t2.speed":"Una pelota que cae recorre s = 5t² metros. Su velocidad media desde t = {a} s durante los {h} s siguientes es {V} m/s. Al encoger el intervalo → {L} m/s, la velocidad en ese instante.",
  "t3":"Pregunta: ¿llega el valor exactamente a {L}? Para ningún n, pero podemos hacer la diferencia menor que cualquier número que elijamos.",
  "t4.zoom":"Si haces suficiente zoom en una curva suave, parece una recta. Los mapas, las calculadoras y los videojuegos lo usan constantemente.",
  "t4.zeno":"El acertijo de Zenón: infinitos pasos, pero una distancia finita, porque ½ + ¼ + ⅛ + … suma exactamente 1.",
  "t4.poly":"Arquímedes usó polígonos de 96 lados para demostrar que π está entre 3,1408 y 3,1429.",
  "t4.speed":"Un velocímetro no puede esperar una hora: muestra la velocidad media en un tiempo diminuto, muy cerca de este límite.",
  "q1.zoom":"En la pizarra: f(x) = (x³ − {a}³) ÷ (x − {a}). Halla f({x}) y el valor al que se acerca f(x) cuando x → {a}.",
  "q1.zeno":"En la pizarra: una pared está a {a} m y cada paso recorre la mitad de lo que falta. ¿Cuánto has andado tras {n} pasos y a qué valor se acerca la distancia?",
  "q1.poly":"En la pizarra: un polígono regular de {n} lados dentro de un círculo de radio {a} m. Halla su área y el valor al que se acerca cuando aumentan los lados.",
  "q1.speed":"En la pizarra: una pelota cae s = 5t² metros. Halla su velocidad media de t = {a} s a t = {b} s, y la velocidad a la que se acerca al encoger el intervalo.",
  "q2":"Halla el valor al que se acerca (x² − {cc}) ÷ (x − {c}) cuando x → {c}.",
  "q3":"Halla el valor al que se acerca ({a}x + {b}) ÷ ({c}x + {d}) cuando x se hace muy grande.",
  "q4":"Caminas hacia una pared a {d} m y cada paso recorre la mitad de lo que falta. ¿Cuánto has andado tras {k} pasos y cuál es el límite?",
  "s3a":"Divide el numerador y el denominador entre x:",
  "c.zoom":"zoom × {z}","c.gap":"falta: {g} m","c.step":"paso {k}","c.sliver":"los huecos rosas encogen","c.n":"n →",
  "p.lim":"qué límite","trig.la":"coeficiente","trig.ln":"x = 1/n,","fp.la":"punto","fp.ln":"h = 1/n,","t2.trig":"Toma θ = {a}x. Entonces sin({a}x) ÷ x = {a} × (sin θ ÷ θ). En x = {h} vale {V}. Como sin θ ÷ θ → 1 cuando θ → 0, el límite es {a}.","t4.trig":"Pregunta: ¿por qué sin θ ≈ θ para ángulos pequeños en radianes? Los relojes de péndulo y la regla del ángulo pequeño se basan en este límite: sin x ÷ x → 1 cuando x → 0.","t2.fp":"Primer principio: f′(a) es el límite de (f(a + h) − f(a)) ÷ h cuando h → 0. Para f(x) = x² el cociente es 2a + h: con h = {h} vale {V}, y cuando h → 0 tiende a 2a = {L}.","t4.fp":"Pregunta: una baldosa cuadrada de lado {a} m crece una franja fina h. ¿Por qué el área extra es casi exactamente 2ah? (La esquinita h² se vuelve despreciable.) Por eso la derivada de x² es 2x.","q1.trig":"En la pizarra: halla sin({a}x) ÷ x en x = {x}, y su límite cuando x → 0.","q1.fp":"En la pizarra: usa el primer principio para hallar la derivada de f(x) = x² en x = {a}. Primero calcula el cociente para h = {h}.","q5":"Halla el límite de sin({p}x) ÷ sin({q}x) cuando x → 0.","q5t":"Halla el límite de tan({p}x) ÷ x cuando x → 0.","q6":"Usa el primer principio para hallar f′({a}) si f(x) = x² {b}x.","trig.und":"límite de sin(ax) ÷ x","fp.und":"primer principio"
 },
 hi:{
   "sw.ex.zoom":"नियम f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} पर टूट जाता है: यह 0 ÷ 0 देता है, जिसका कोई उत्तर नहीं। इसलिए हम चुपके से पास जाते हैं: x = {a} + 1/{n} = {ah}।","sw.ex.zeno":"तुम {a} m दूर एक दीवार की ओर चलते हो। हर कदम बची दूरी का <b>आधा</b> तय करता है। तुम {n} कदम चलते हो।","sw.ex.poly":"हम {a} m (m: मीटर) त्रिज्या वाले वृत्त के अंदर {n} बराबर भुजाओं वाली आकृति बनाते हैं और उसका क्षेत्रफल निकालते हैं।","sw.ex.speed":"गिराई गई गेंद t सेकंड में 5 × t × t मीटर गिरती है। हम t = {a} s के ठीक बाद, 1/{n} = {h} s के छोटे समय में उसकी औसत चाल निकालते हैं।","sw.ex.trig":"हम sin({a}x) ÷ x देखते हैं। x = 0 पर यह 0 ÷ 0 है, इसलिए हम छोटा x = 1/{n} = {h} लेते हैं।","sw.ex.fp":"f(x) = x × x के लिए, x = {a} पर ढाल (f({a} + h) − f({a})) ÷ h से निकलती है, छोटे कदम h = {h} के साथ।","sw.ex.lh":"हम (1 − cos {a}x) ÷ (x × x) देखते हैं। x = 0 पर यह 0 ÷ 0 है, इसलिए हम छोटा x = {h} लेते हैं।","sw.ex.rat":"हम (√(x² + {a2}) − {a}) ÷ x² देखते हैं। x = 0 पर यह 0 ÷ 0 है, इसलिए हम छोटा x = {h} लेते हैं।","sw.ex.sq":"वक्र {a}x² × sin(1/x) x = 0 के पास तेज़ और तेज़ लहराता है। हम x = {h} लेते हैं।","sw.ex.sqs":"हम x = 0 के पास sin x ÷ x देखते हैं, जहाँ यह 0 ÷ 0 है। हम x = {h} लेते हैं।","sw.squeeze":"<b>सैंडविच नियम</b>: अगर कोई वक्र दो ऐसे वक्रों के बीच फँसा हो जो एक ही संख्या पर मिलते हैं, तो उसे भी वहीं जाना होगा।","sw.idea":"<b>सीमा</b> वह संख्या है जिसके हम पास और पास आते जाते हैं, भले ही ठीक उस पर कभी न पहुँचें।","sw.nowTiny":"अब मान <b>{V}{u}</b> है। सीमा <b>{Lm}{u}</b> है, और अंतर दिखाने के लिए बहुत छोटा है।","sw.nowSmall":"अब मान <b>{V}{u}</b> है। सीमा <b>{Lm}{u}</b> है, और अंतर 0.001{u} से कम है।","sw.now":"अब मान <b>{V}{u}</b> है। सीमा <b>{Lm}{u}</b> है, और अंतर केवल {g}{u} है।","sw.lim.zoom":"सीमा 3 × {a} × {a} = {Lm} है।","sw.lim.zeno":"तुम दीवार को कभी पूरा नहीं छूते, पर चली गई दूरी {a} m की ओर जाती है।","sw.lim.poly":"ज़्यादा भुजाएँ वृत्त से चिपकती हैं, इसलिए क्षेत्रफल π × {a} × {a} = {Lm} m² की ओर जाता है।","sw.lim.speed":"समय जितना छोटा होता है, औसत चाल 10 × {a} = {Lm} m/s की ओर जाती है: उस पल की चाल।","sw.lim.trig":"x के सिकुड़ने पर sin({a}x) ÷ x, {a} की ओर जाता है।","sw.lim.fp":"उत्तर 2 × {a} + h है, जो 2 × {a} = {Lm} की ओर जाता है।","sw.lim.lh":"यह {a} × {a} ÷ 2 = {Lm} की ओर जाता है।","sw.lim.rat":"यह 1 ÷ (2 × {a}) = {Lm} की ओर जाता है।","sw.lim.sq":"यह −{a}x² और {a}x² के बीच फँसा है, जो दोनों 0 की ओर जाते हैं, इसलिए यह 0 की ओर जाता है।","sw.lim.sqs":"यह cos x और 1 के बीच फँसा है, जो दोनों 1 की ओर जाते हैं, इसलिए यह 1 की ओर जाता है।","sw.try":"करके देखो: n स्लाइडर बढ़ाओ और देखो अंतर सिकुड़ता है।",
  "t2.sq":"सैंडविच प्रमेय: −1 ≤ sin(1/x) ≤ 1, इसलिए −{a}x² ≤ {a}x² sin(1/x) ≤ {a}x²। x = {h} पर बीच वाला मान {V} है, जो ±{a}x² के बीच फँसा है। दोनों सीमाएँ → 0, इसलिए डोलता वक्र भी 0 की ओर जाने को मजबूर है।","t4.sq":"पूछें: सीधे x = 0 क्यों नहीं रख सकते? (sin(1/x) की कोई सीमा नहीं: वह −1 और 1 के बीच और तेज़ी से झूलता है।) फिर भी सैंडविच काम करता है क्योंकि दोनों सीमाएँ 0 तक सिकुड़ती हैं।","t2.sqs":"सैंडविच प्रमेय: छोटे x (रेडियन में) के लिए cos x ≤ sin x ÷ x ≤ 1। x = {h} पर: sin x ÷ x = {V}। x → 0 पर cos x → 1 और ऊपरी सीमा 1 है, इसलिए sin x ÷ x → 1।","t4.sqs":"सीमाएँ कहाँ से आती हैं: इकाई वृत्त में त्रिभुज का क्षेत्रफल ≤ त्रिज्यखंड का क्षेत्रफल ≤ स्पर्शरेखा वाले त्रिभुज का क्षेत्रफल, यानी sin x ≤ x ≤ tan x। sin x से भाग देकर उलटें: cos x ≤ sin x ÷ x ≤ 1।","q1.sq":"बोर्ड पर: f(x) = {a}x² sin(1/x)। f({x}) ज्ञात करें और सैंडविच प्रमेय से x → 0 पर सीमा ज्ञात करें।","q1.sqs":"बोर्ड पर: x = {x} (रेडियन) पर sin x ÷ x ज्ञात करें, जाँचें कि cos x ≤ sin x ÷ x ≤ 1, और x → 0 पर सीमा ज्ञात करें।","sq.und":"सैंडविच प्रमेय: x² sin(1/x)","sqs.und":"सैंडविच प्रमेय: sin x ÷ x",
  "lh.la":"गुणांक","lh.ln":"x = 1/n,","rat.la":"a","rat.ln":"x = 1/n,","t2.lh":"x = 0 पर अंश और हर दोनों 0 हैं। लोपिताल नियम: अंश और हर का अलग-अलग अवकलन करें — यहाँ दो बार: (1 − cos ax) ÷ x² → a sin ax ÷ 2x → a² cos ax ÷ 2 → a²/2 = {L}। x = {h} पर मान {V} है।","t4.lh":"पूछें: अंश और हर का अलग-अलग अवकलन केवल 0/0 या ∞/∞ में ही क्यों? (वरना नियम गलत उत्तर देता है, जैसे 0 पर (x + 1) ÷ (x + 2)।)","t2.rat":"मूल के साथ 0 ÷ 0: अंश और हर को संयुग्मी √(x² + a²) + a से गुणा करें। अंश x² बनता है जो कट जाता है, बचता है 1 ÷ (√(x² + a²) + a) → 1/(2a) = {L}। x = {h} पर: {V}।","t4.rat":"पहले बीजगणित: गुणनखंड करके काटें या संयुग्मी से परिमेयीकरण करें, फिर मान रखें। 0 के पास कैलकुलेटर अंक खो सकता है; बीजगणित नहीं।","q1.lh":"बोर्ड पर: x = {x} पर (1 − cos {a}x) ÷ x² ज्ञात करें, फिर x → 0 पर सीमा के लिए लोपिताल नियम लगाएँ।","q1.rat":"बोर्ड पर: x = {x} पर (√(x² + {aa}) − {a}) ÷ x² ज्ञात करें, फिर परिमेयीकरण से x → 0 पर सीमा ज्ञात करें।","tsq":"सैंडविच प्रमेय: यदि g(x) ≤ f(x) ≤ h(x) और g, h की सीमा एक ही L है, तो f → L। उदाहरण: −x² ≤ x² sin(1/x) ≤ x², इसलिए → 0; और cos x ≤ sin x ÷ x ≤ 1 से sin x ÷ x → 1।","tlh":"सीमा के नियम: योग, गुणनफल या भागफल की सीमा सीमाओं का योग, गुणनफल या भागफल है (यदि वे हों और हर 0 न हो)। 0/0 पर पहले गुणनखंड करके काटना, परिमेयीकरण या लोपिताल नियम आज़माएँ।","q7":"x → {k} पर (√x − √{k}) ÷ (x − {k}) की सीमा ज्ञात करें।","q8":"सैंडविच प्रमेय से x → 0 पर x² sin(1/x) की सीमा ज्ञात करें।","s8a":"हर x ≠ 0 के लिए −1 ≤ sin(1/x) ≤ 1, इसलिए x² ≥ 0 से गुणा करें:","s8c":"−x² → 0 और x² → 0, इसलिए बीच वाला → 0।","q9":"लोपिताल नियम से x → 0 पर (e^({k}x) − 1) ÷ x की सीमा ज्ञात करें।","s9a":"x = 0 पर 0 ÷ 0, इसलिए अंश और हर का अवकलन करें:","lh.und":"लोपिताल नियम","rat.und":"संयुग्मी से परिमेयीकरण",
  "name":"सीमाएँ: किसी मान की ओर अग्रसर होना",
  "fsub":"जब x, a के पास आता है (या n बढ़ता है), f जितना चाहें L के पास आ जाता है; उसी बिंदु पर मान से फ़र्क नहीं पड़ता",
  "idea":"सीमा वह मान है जिसकी ओर कोई राशि बढ़ती है जब कुछ किसी बिंदु के और पास आता है, या अधिक से अधिक कदम लिए जाते हैं। शायद वह कभी न पहुँचे, पर अंतर जितना चाहें उतना छोटा किया जा सकता है।",
  "p.n":"n: कदम / भुजाएँ","p.a":"a: स्थिर संख्या",
  "ex.zoom":"🔍 वक्र को ज़ूम करना","ex.zeno":"🚶 ज़ेनो की दीवार तक चाल","ex.poly":"⭕ बहुभुज से वृत्त","ex.speed":"⏱️ छोटे अंतराल में चाल",
  "zoom.la":"बिंदु","zoom.ln":"x = a + 1/n,","zeno.la":"दीवार तक दूरी","zeno.ln":"कदम","poly.la":"त्रिज्या","poly.ln":"भुजाएँ","speed.la":"समय","speed.ln":"अंतराल 1/n,",
  "v.V":"अभी का मान","v.L":"सीमा L","v.g":"सीमा से अंतर",
  "t1":"n = {n} पर मान {V} है। सीमा {L} है, और अंतर केवल {g} है।",
  "t2.zoom":"f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} पर 0 ÷ 0 है, इसलिए वहाँ इसका कोई मान नहीं। पर f({x}) = {V}, और x → {a} होने पर f(x) → 3 × {a}² = {L}।",
  "t2.zeno":"हर कदम बची दूरी का आधा तय करता है। {n} कदमों के बाद आप {V} m चल चुके हैं और {g} m बचे हैं: दूरी {a} m की ओर बढ़ती है।",
  "t2.poly":"{a} m त्रिज्या के वृत्त के अंदर {n} भुजाओं वाले समबहुभुज का क्षेत्रफल {V} m² है। अधिक भुजाएँ वृत्त से सट जाती हैं, इसलिए क्षेत्रफल → πr² = {L} m²।",
  "t2.speed":"गिरती गेंद s = 5t² मीटर गिरती है। t = {a} s से अगले {h} s में उसकी औसत चाल {V} m/s है। अंतराल छोटा करने पर यह → {L} m/s, उसी क्षण की चाल।",
  "t3":"पूछिए: क्या मान कभी ठीक {L} तक पहुँचता है? किसी भी n पर नहीं, पर अंतर को हम अपनी चुनी किसी भी संख्या से छोटा कर सकते हैं।",
  "t4.zoom":"किसी भी चिकने वक्र को पर्याप्त ज़ूम करें तो वह सीधी रेखा जैसा दिखता है। नक्शे, कैलकुलेटर और खेल यही उपयोग करते हैं।",
  "t4.zeno":"ज़ेनो की पहेली: अनंत कदम, फिर भी सीमित दूरी, क्योंकि ½ + ¼ + ⅛ + … का योग ठीक 1 है।",
  "t4.poly":"आर्किमिडीज़ ने 96 भुजाओं वाले बहुभुजों से दिखाया कि π, 3.1408 और 3.1429 के बीच है।",
  "t4.speed":"स्पीडोमीटर एक घंटा नहीं रुक सकता: वह बहुत छोटे समय की औसत चाल दिखाता है, जो इस सीमा के बहुत पास है।",
  "q1.zoom":"बोर्ड पर: f(x) = (x³ − {a}³) ÷ (x − {a})। f({x}) ज्ञात कीजिए और वह मान बताइए जिसकी ओर x → {a} पर f(x) जाता है।",
  "q1.zeno":"बोर्ड पर: दीवार {a} m दूर है और हर कदम बची दूरी का आधा तय करता है। {n} कदमों के बाद आप कितना चले, और दूरी किस मान की ओर जाती है?",
  "q1.poly":"बोर्ड पर: {a} m त्रिज्या के वृत्त के अंदर {n} भुजाओं वाला समबहुभुज। उसका क्षेत्रफल और भुजाएँ बढ़ने पर वह किस मान की ओर जाता है, ज्ञात कीजिए।",
  "q1.speed":"बोर्ड पर: गेंद s = 5t² मीटर गिरती है। t = {a} s से t = {b} s तक उसकी औसत चाल और अंतराल छोटा होने पर वह किस चाल की ओर जाती है, ज्ञात कीजिए।",
  "q2":"x → {c} होने पर (x² − {cc}) ÷ (x − {c}) किस मान की ओर जाता है?",
  "q3":"x बहुत बड़ा होने पर ({a}x + {b}) ÷ ({c}x + {d}) किस मान की ओर जाता है?",
  "q4":"आप {d} m दूर दीवार की ओर चलते हैं, हर कदम बची दूरी का आधा। {k} कदमों के बाद आप कितना चले, और सीमा क्या है?",
  "s3a":"अंश और हर दोनों को x से भाग दीजिए:",
  "c.zoom":"ज़ूम × {z}","c.gap":"बची दूरी: {g} m","c.step":"कदम {k}","c.sliver":"गुलाबी खाली भाग घटते हैं","c.n":"n →",
  "p.lim":"कौन-सी सीमा","trig.la":"गुणांक","trig.ln":"x = 1/n,","fp.la":"बिंदु","fp.ln":"h = 1/n,","t2.trig":"θ = {a}x रखिए। तब sin({a}x) ÷ x = {a} × (sin θ ÷ θ)। x = {h} पर यह {V} है। θ → 0 पर sin θ ÷ θ → 1, इसलिए सीमा {a} है।","t4.trig":"पूछिए: छोटे कोणों (रेडियन में) के लिए sin θ ≈ θ क्यों? लोलक घड़ियाँ और छोटे कोण का नियम इसी सीमा पर टिके हैं: x → 0 पर sin x ÷ x → 1।","t2.fp":"प्रथम सिद्धांत: f′(a), h → 0 पर (f(a + h) − f(a)) ÷ h की सीमा है। f(x) = x² के लिए यह भागफल 2a + h है: h = {h} पर {V}, और h → 0 पर यह 2a = {L} की ओर जाता है।","t4.fp":"पूछिए: भुजा {a} m की एक वर्गाकार टाइल पतली पट्टी h से बढ़ती है। अतिरिक्त क्षेत्रफल लगभग ठीक 2ah क्यों है? (छोटा कोना h² नगण्य हो जाता है।) इसीलिए x² का अवकलज 2x है।","q1.trig":"बोर्ड पर: x = {x} पर sin({a}x) ÷ x ज्ञात कीजिए, और x → 0 पर इसकी सीमा।","q1.fp":"बोर्ड पर: प्रथम सिद्धांत से x = {a} पर f(x) = x² का अवकलज ज्ञात कीजिए। पहले h = {h} के लिए भागफल निकालिए।","q5":"x → 0 पर sin({p}x) ÷ sin({q}x) की सीमा ज्ञात कीजिए।","q5t":"x → 0 पर tan({p}x) ÷ x की सीमा ज्ञात कीजिए।","q6":"प्रथम सिद्धांत से f(x) = x² {b}x के लिए f′({a}) ज्ञात कीजिए।","trig.und":"sin(ax) ÷ x की सीमा","fp.und":"प्रथम सिद्धांत"
 },
 te:{
   "sw.ex.zoom":"నియమం f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} వద్ద విఫలమవుతుంది: అది 0 ÷ 0 ఇస్తుంది, దానికి సమాధానం లేదు. కాబట్టి మెల్లగా దగ్గరికి వెళ్తాం: x = {a} + 1/{n} = {ah}.","sw.ex.zeno":"నువ్వు {a} m దూరంలో ఉన్న గోడ వైపు నడుస్తావు. ప్రతి అడుగు మిగిలిన దానిలో <b>సగం</b> దాటుతుంది. నువ్వు {n} అడుగులు వేస్తావు.","sw.ex.poly":"{a} m (m: మీటర్లు) వ్యాసార్ధం ఉన్న వృత్తం లోపల {n} సమాన భుజాల ఆకారం గీసి దాని వైశాల్యం కనుగొందాం.","sw.ex.speed":"వదిలిన బంతి t సెకన్లలో 5 × t × t మీటర్లు పడుతుంది. t = {a} s తర్వాత వెంటనే, 1/{n} = {h} s అనే చిన్న సమయంలో దాని సగటు వడిని కనుగొందాం.","sw.ex.trig":"sin({a}x) ÷ x ను చూద్దాం. x = 0 వద్ద అది 0 ÷ 0, కాబట్టి చిన్న x = 1/{n} = {h} ప్రయత్నిద్దాం.","sw.ex.fp":"f(x) = x × x కి, x = {a} వద్ద వాలు (f({a} + h) − f({a})) ÷ h నుంచి వస్తుంది, చిన్న అడుగు h = {h} తో.","sw.ex.lh":"(1 − cos {a}x) ÷ (x × x) ను చూద్దాం. x = 0 వద్ద అది 0 ÷ 0, కాబట్టి చిన్న x = {h} ప్రయత్నిద్దాం.","sw.ex.rat":"(√(x² + {a2}) − {a}) ÷ x² ను చూద్దాం. x = 0 వద్ద అది 0 ÷ 0, కాబట్టి చిన్న x = {h} ప్రయత్నిద్దాం.","sw.ex.sq":"వక్రం {a}x² × sin(1/x) x = 0 దగ్గర మరింత వేగంగా ఊగుతుంది. x = {h} ప్రయత్నిద్దాం.","sw.ex.sqs":"x = 0 దగ్గర sin x ÷ x ను చూద్దాం, అక్కడ అది 0 ÷ 0. x = {h} ప్రయత్నిద్దాం.","sw.squeeze":"<b>శాండ్‌విచ్ నియమం</b>: ఒక వక్రం ఒకే సంఖ్య వద్ద కలిసే మరో రెండు వక్రాల మధ్య చిక్కుకుంటే, అది కూడా అక్కడికే వెళ్లాలి.","sw.idea":"<b>అవధి</b> అంటే మనం దగ్గరగా, ఇంకా దగ్గరగా వెళ్లే సంఖ్య, సరిగ్గా దానిపై ఎప్పుడూ చేరకపోయినా.","sw.nowTiny":"ఇప్పుడు విలువ <b>{V}{u}</b>. అవధి <b>{Lm}{u}</b>, తేడా చూపించలేనంత చిన్నది.","sw.nowSmall":"ఇప్పుడు విలువ <b>{V}{u}</b>. అవధి <b>{Lm}{u}</b>, తేడా 0.001{u} కంటే తక్కువ.","sw.now":"ఇప్పుడు విలువ <b>{V}{u}</b>. అవధి <b>{Lm}{u}</b>, తేడా {g}{u} మాత్రమే.","sw.lim.zoom":"అవధి 3 × {a} × {a} = {Lm}.","sw.lim.zeno":"నువ్వు గోడను ఎప్పుడూ పూర్తిగా తాకవు, కానీ నడిచిన దూరం {a} m వైపు వెళ్తుంది.","sw.lim.poly":"ఎక్కువ భుజాలు వృత్తాన్ని హత్తుకుంటాయి, కాబట్టి వైశాల్యం π × {a} × {a} = {Lm} m² వైపు వెళ్తుంది.","sw.lim.speed":"సమయం చిన్నదయ్యే కొద్దీ సగటు వడి 10 × {a} = {Lm} m/s వైపు వెళ్తుంది: ఆ క్షణంలో వడి.","sw.lim.trig":"x తగ్గుతుంటే sin({a}x) ÷ x, {a} వైపు వెళ్తుంది.","sw.lim.fp":"సమాధానం 2 × {a} + h, అది 2 × {a} = {Lm} వైపు వెళ్తుంది.","sw.lim.lh":"అది {a} × {a} ÷ 2 = {Lm} వైపు వెళ్తుంది.","sw.lim.rat":"అది 1 ÷ (2 × {a}) = {Lm} వైపు వెళ్తుంది.","sw.lim.sq":"అది −{a}x², {a}x² మధ్య చిక్కుకుంది, ఆ రెండూ 0 కి వెళ్తాయి, కాబట్టి అది 0 కి వెళ్తుంది.","sw.lim.sqs":"అది cos x, 1 మధ్య చిక్కుకుంది, ఆ రెండూ 1 కి వెళ్తాయి, కాబట్టి అది 1 కి వెళ్తుంది.","sw.try":"ప్రయత్నించు: n స్లైడర్ పెంచి తేడా తగ్గడం చూడు.",
  "t2.sq":"శాండ్‌విచ్ సిద్ధాంతం: −1 ≤ sin(1/x) ≤ 1, కాబట్టి −{a}x² ≤ {a}x² sin(1/x) ≤ {a}x². x = {h} వద్ద మధ్య విలువ {V}, ఇది ±{a}x² మధ్య చిక్కుకుంది. రెండు హద్దులూ → 0, కాబట్టి ఊగే వక్రం కూడా 0 కి వెళ్ళక తప్పదు.","t4.sq":"అడగండి: నేరుగా x = 0 ఎందుకు పెట్టలేం? (sin(1/x) కి అవధి లేదు: అది −1, 1 మధ్య ఇంకా వేగంగా ఊగుతుంది.) అయినా శాండ్‌విచ్ పని చేస్తుంది, ఎందుకంటే రెండు హద్దులూ 0 కి కుంచించుకుపోతాయి.","t2.sqs":"శాండ్‌విచ్ సిద్ధాంతం: చిన్న x (రేడియన్లలో) కి cos x ≤ sin x ÷ x ≤ 1. x = {h} వద్ద: sin x ÷ x = {V}. x → 0 అయినప్పుడు cos x → 1, పై హద్దు 1, కాబట్టి sin x ÷ x → 1.","t4.sqs":"హద్దులు ఎక్కడి నుంచి: ఏకాంక వృత్తంలో త్రిభుజ వైశాల్యం ≤ సెక్టార్ వైశాల్యం ≤ స్పర్శరేఖ త్రిభుజ వైశాల్యం, అంటే sin x ≤ x ≤ tan x. sin x తో భాగించి తిప్పితే: cos x ≤ sin x ÷ x ≤ 1.","q1.sq":"బోర్డుపై: f(x) = {a}x² sin(1/x). f({x}) కనుగొని, శాండ్‌విచ్ సిద్ధాంతంతో x → 0 అవధి కనుగొనండి.","q1.sqs":"బోర్డుపై: x = {x} (రేడియన్లు) వద్ద sin x ÷ x కనుగొని, cos x ≤ sin x ÷ x ≤ 1 అని సరిచూసి, x → 0 అవధి కనుగొనండి.","sq.und":"శాండ్‌విచ్ సిద్ధాంతం: x² sin(1/x)","sqs.und":"శాండ్‌విచ్ సిద్ధాంతం: sin x ÷ x",
  "lh.la":"గుణకం","lh.ln":"x = 1/n,","rat.la":"a","rat.ln":"x = 1/n,","t2.lh":"x = 0 వద్ద లవం, హారం రెండూ 0. లోపిటాల్ నియమం: లవం, హారాలను విడివిడిగా అవకలనం చేయండి — ఇక్కడ రెండుసార్లు: (1 − cos ax) ÷ x² → a sin ax ÷ 2x → a² cos ax ÷ 2 → a²/2 = {L}. x = {h} వద్ద విలువ {V}.","t4.lh":"అడగండి: లవం, హారాలను విడిగా అవకలనం 0/0 లేదా ∞/∞ లోనే ఎందుకు? (లేకపోతే నియమం తప్పు జవాబు ఇస్తుంది, ఉదా. 0 వద్ద (x + 1) ÷ (x + 2).)","t2.rat":"వర్గమూలంతో 0 ÷ 0: లవం, హారాలను సంయుగ్మం √(x² + a²) + a తో గుణించండి. లవం x² అయి రద్దవుతుంది, 1 ÷ (√(x² + a²) + a) → 1/(2a) = {L} మిగులుతుంది. x = {h} వద్ద: {V}.","t4.rat":"ముందు బీజగణితం: కారణాంకాలు చేసి రద్దు చేయండి లేదా సంయుగ్మంతో అకరణీయ రహితం చేయండి, తర్వాత ప్రతిక్షేపించండి. 0 దగ్గర కాలిక్యులేటర్ అంకెలు కోల్పోవచ్చు; బీజగణితం కోల్పోదు.","q1.lh":"బోర్డుపై: x = {x} వద్ద (1 − cos {a}x) ÷ x² కనుగొని, x → 0 అవధికి లోపిటాల్ నియమం వాడండి.","q1.rat":"బోర్డుపై: x = {x} వద్ద (√(x² + {aa}) − {a}) ÷ x² కనుగొని, సంయుగ్మంతో x → 0 అవధి కనుగొనండి.","tsq":"శాండ్‌విచ్ సిద్ధాంతం: g(x) ≤ f(x) ≤ h(x), g, h లకు ఒకే అవధి L ఉంటే f → L. ఉదా: −x² ≤ x² sin(1/x) ≤ x², కాబట్టి → 0; cos x ≤ sin x ÷ x ≤ 1 నుంచి sin x ÷ x → 1.","tlh":"అవధి నియమాలు: మొత్తం, లబ్ధం, భాగఫలం అవధి = అవధుల మొత్తం, లబ్ధం, భాగఫలం (అవి ఉండి హారం 0 కాకపోతే). 0/0 అయితే ముందు కారణాంకాలు చేసి రద్దు, సంయుగ్మం లేదా లోపిటాల్ నియమం ప్రయత్నించండి.","q7":"x → {k} అయినప్పుడు (√x − √{k}) ÷ (x − {k}) అవధి కనుగొనండి.","q8":"శాండ్‌విచ్ సిద్ధాంతంతో x → 0 అయినప్పుడు x² sin(1/x) అవధి కనుగొనండి.","s8a":"ప్రతి x ≠ 0 కి −1 ≤ sin(1/x) ≤ 1, కాబట్టి x² ≥ 0 తో గుణించండి:","s8c":"−x² → 0, x² → 0, కాబట్టి మధ్యది → 0.","q9":"లోపిటాల్ నియమంతో x → 0 అయినప్పుడు (e^({k}x) − 1) ÷ x అవధి కనుగొనండి.","s9a":"x = 0 వద్ద 0 ÷ 0, కాబట్టి లవం, హారాలను అవకలనం చేయండి:","lh.und":"లోపిటాల్ నియమం","rat.und":"సంయుగ్మంతో అకరణీయ రహితం",
  "name":"అవధులు: ఒక విలువను సమీపించడం",
  "fsub":"x, a కి దగ్గరయ్యే కొద్దీ (లేదా n పెరిగే కొద్దీ) f మనం కోరినంత L కి దగ్గరవుతుంది; ఆ బిందువు వద్ద విలువతో పని లేదు",
  "idea":"ఏదైనా ఒక బిందువుకు దగ్గరవుతూ పోతున్నప్పుడు, లేదా అడుగులు పెరుగుతూ పోతున్నప్పుడు ఒక రాశి చేరబోయే విలువే అవధి. అది ఎప్పటికీ చేరకపోవచ్చు, కానీ తేడాను మనం కోరినంత చిన్నది చేయవచ్చు.",
  "p.n":"n: అడుగులు / భుజాలు","p.a":"a: స్థిర సంఖ్య",
  "ex.zoom":"🔍 వక్రాన్ని జూమ్ చేయడం","ex.zeno":"🚶 గోడ వైపు జీనో నడక","ex.poly":"⭕ వృత్తంగా మారే బహుభుజి","ex.speed":"⏱️ చిన్న అంతరంలో వేగం",
  "zoom.la":"బిందువు","zoom.ln":"x = a + 1/n,","zeno.la":"గోడకు దూరం","zeno.ln":"అడుగులు","poly.la":"వ్యాసార్ధం","poly.ln":"భుజాలు","speed.la":"కాలం","speed.ln":"అంతరం 1/n,",
  "v.V":"ఇప్పటి విలువ","v.L":"అవధి L","v.g":"అవధికి తేడా",
  "t1":"n = {n} వద్ద విలువ {V}. అవధి {L}, తేడా కేవలం {g}.",
  "t2.zoom":"f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} వద్ద 0 ÷ 0, కాబట్టి అక్కడ విలువ లేదు. కానీ f({x}) = {V}, x → {a} అయితే f(x) → 3 × {a}² = {L}.",
  "t2.zeno":"ప్రతి అడుగు మిగిలిన దూరంలో సగం కవర్ చేస్తుంది. {n} అడుగుల తర్వాత {V} m నడిచారు, {g} m మిగిలింది: దూరం {a} m వైపు వెళ్తుంది.",
  "t2.poly":"{a} m వ్యాసార్ధం గల వృత్తంలో {n} భుజాల క్రమ బహుభుజి వైశాల్యం {V} m². భుజాలు పెరిగితే అది వృత్తానికి అతుక్కుంటుంది, వైశాల్యం → πr² = {L} m².",
  "t2.speed":"పడే బంతి s = 5t² మీటర్లు పడుతుంది. t = {a} s నుంచి తర్వాతి {h} s లో సగటు వేగం {V} m/s. అంతరం తగ్గితే అది → {L} m/s, ఆ క్షణంలో వేగం.",
  "t3":"అడగండి: విలువ ఎప్పుడైనా సరిగ్గా {L} చేరుతుందా? ఏ n కీ చేరదు, కానీ తేడాను మనం ఎంచుకునే ఏ సంఖ్య కంటే అయినా చిన్నది చేయవచ్చు.",
  "t4.zoom":"నునుపైన ఏ వక్రాన్ని అయినా తగినంత జూమ్ చేస్తే సరళరేఖలా కనిపిస్తుంది. పటాలు, కాలిక్యులేటర్లు, ఆటలు దీన్నే వాడతాయి.",
  "t4.zeno":"జీనో చిక్కుప్రశ్న: అనంతమైన అడుగులు, అయినా పరిమిత దూరం, ఎందుకంటే ½ + ¼ + ⅛ + … మొత్తం సరిగ్గా 1.",
  "t4.poly":"ఆర్కిమెడిస్ 96 భుజాల బహుభుజులతో π విలువ 3.1408, 3.1429 మధ్య ఉందని చూపాడు.",
  "t4.speed":"స్పీడోమీటర్ గంటసేపు ఆగదు: అతి చిన్న కాలంలో సగటు వేగం చూపుతుంది, అది ఈ అవధికి చాలా దగ్గర.",
  "q1.zoom":"బోర్డుపై: f(x) = (x³ − {a}³) ÷ (x − {a}). f({x}) కనుగొనండి, x → {a} అయినప్పుడు f(x) చేరే విలువ చెప్పండి.",
  "q1.zeno":"బోర్డుపై: గోడ {a} m దూరంలో ఉంది, ప్రతి అడుగు మిగిలిన దూరంలో సగం. {n} అడుగుల తర్వాత ఎంత నడిచారు, దూరం ఏ విలువను సమీపిస్తుంది?",
  "q1.poly":"బోర్డుపై: {a} m వ్యాసార్ధం గల వృత్తంలో {n} భుజాల క్రమ బహుభుజి. దాని వైశాల్యం, భుజాలు పెరిగినప్పుడు అది సమీపించే విలువ కనుగొనండి.",
  "q1.speed":"బోర్డుపై: బంతి s = 5t² మీటర్లు పడుతుంది. t = {a} s నుంచి t = {b} s వరకు సగటు వేగం, అంతరం తగ్గినప్పుడు అది సమీపించే వేగం కనుగొనండి.",
  "q2":"x → {c} అయినప్పుడు (x² − {cc}) ÷ (x − {c}) ఏ విలువను సమీపిస్తుంది?",
  "q3":"x చాలా పెద్దదైనప్పుడు ({a}x + {b}) ÷ ({c}x + {d}) ఏ విలువను సమీపిస్తుంది?",
  "q4":"{d} m దూరంలోని గోడ వైపు నడుస్తున్నారు, ప్రతి అడుగు మిగిలిన దూరంలో సగం. {k} అడుగుల తర్వాత ఎంత నడిచారు, అవధి ఎంత?",
  "s3a":"లవాన్ని, హారాన్ని x తో భాగించండి:",
  "c.zoom":"జూమ్ × {z}","c.gap":"మిగిలింది: {g} m","c.step":"అడుగు {k}","c.sliver":"గులాబీ ఖాళీలు తగ్గుతాయి","c.n":"n →",
  "p.lim":"ఏ అవధి","trig.la":"గుణకం","trig.ln":"x = 1/n,","fp.la":"బిందువు","fp.ln":"h = 1/n,","t2.trig":"θ = {a}x అనుకోండి. అప్పుడు sin({a}x) ÷ x = {a} × (sin θ ÷ θ). x = {h} వద్ద ఇది {V}. θ → 0 అయినప్పుడు sin θ ÷ θ → 1, కాబట్టి అవధి {a}.","t4.trig":"అడగండి: చిన్న కోణాలకు (రేడియన్లలో) sin θ ≈ θ ఎందుకు? లోలక గడియారాలు, చిన్న కోణ నియమం ఈ అవధిపై ఆధారపడతాయి: x → 0 అయితే sin x ÷ x → 1.","t2.fp":"ప్రథమ సూత్రం: h → 0 అయినప్పుడు (f(a + h) − f(a)) ÷ h అవధే f′(a). f(x) = x² కి ఈ భాగఫలం 2a + h: h = {h} వద్ద {V}, h → 0 అయితే 2a = {L} ని సమీపిస్తుంది.","t4.fp":"అడగండి: భుజం {a} m గల చతురస్రాకార టైల్ సన్నని పట్టీ h తో పెరుగుతుంది. అదనపు వైశాల్యం దాదాపు సరిగ్గా 2ah ఎందుకు? (చిన్న మూల h² నగణ్యం అవుతుంది.) అందుకే x² అవకలజం 2x.","q1.trig":"బోర్డుపై: x = {x} వద్ద sin({a}x) ÷ x ని, x → 0 అయినప్పుడు దాని అవధిని కనుగొనండి.","q1.fp":"బోర్డుపై: ప్రథమ సూత్రంతో x = {a} వద్ద f(x) = x² అవకలజం కనుగొనండి. ముందు h = {h} కి భాగఫలం లెక్కించండి.","q5":"x → 0 అయినప్పుడు sin({p}x) ÷ sin({q}x) అవధి కనుగొనండి.","q5t":"x → 0 అయినప్పుడు tan({p}x) ÷ x అవధి కనుగొనండి.","q6":"ప్రథమ సూత్రంతో f(x) = x² {b}x కి f′({a}) కనుగొనండి.","trig.und":"sin(ax) ÷ x అవధి","fp.und":"ప్రథమ సూత్రం"
 },
 ta:{
   "sw.ex.zoom":"விதி f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} இல் உடைகிறது: அது 0 ÷ 0 தருகிறது, அதற்கு விடை இல்லை. எனவே மெல்ல நெருங்குகிறோம்: x = {a} + 1/{n} = {ah}.","sw.ex.zeno":"நீ {a} m தொலைவிலுள்ள சுவரை நோக்கி நடக்கிறாய். ஒவ்வொரு அடியும் மீதமுள்ளதில் <b>பாதியைக்</b> கடக்கிறது. நீ {n} அடிகள் வைக்கிறாய்.","sw.ex.poly":"{a} m (m: மீட்டர்) ஆரமுள்ள வட்டத்துக்குள் {n} சம பக்கங்கள் கொண்ட வடிவத்தை வரைந்து அதன் பரப்பைக் காண்கிறோம்.","sw.ex.speed":"விடப்பட்ட பந்து t விநாடிகளில் 5 × t × t மீட்டர் விழுகிறது. t = {a} s க்குச் சற்றுப் பின், 1/{n} = {h} s என்ற சிறு நேரத்தில் அதன் சராசரி வேகத்தைக் காண்கிறோம்.","sw.ex.trig":"sin({a}x) ÷ x ஐப் பார்க்கிறோம். x = 0 இல் அது 0 ÷ 0, எனவே சிறிய x = 1/{n} = {h} ஐ முயல்கிறோம்.","sw.ex.fp":"f(x) = x × x க்கு, x = {a} இல் சாய்வு (f({a} + h) − f({a})) ÷ h இலிருந்து கிடைக்கிறது, சிறிய அடி h = {h} உடன்.","sw.ex.lh":"(1 − cos {a}x) ÷ (x × x) ஐப் பார்க்கிறோம். x = 0 இல் அது 0 ÷ 0, எனவே சிறிய x = {h} ஐ முயல்கிறோம்.","sw.ex.rat":"(√(x² + {a2}) − {a}) ÷ x² ஐப் பார்க்கிறோம். x = 0 இல் அது 0 ÷ 0, எனவே சிறிய x = {h} ஐ முயல்கிறோம்.","sw.ex.sq":"வளைவு {a}x² × sin(1/x) x = 0 அருகே மேலும் மேலும் வேகமாக அலைகிறது. x = {h} ஐ முயல்கிறோம்.","sw.ex.sqs":"x = 0 அருகே sin x ÷ x ஐப் பார்க்கிறோம், அங்கு அது 0 ÷ 0. x = {h} ஐ முயல்கிறோம்.","sw.squeeze":"<b>இடைச்செருகல் விதி</b>: ஒரு வளைவு, ஒரே எண்ணில் சந்திக்கும் வேறு இரண்டு வளைவுகளுக்கு இடையே சிக்கியிருந்தால், அதுவும் அங்கேயே செல்ல வேண்டும்.","sw.idea":"<b>எல்லை</b> என்பது நாம் மேலும் மேலும் நெருங்கும் எண், அதன்மேல் சரியாக ஒருபோதும் இறங்காவிட்டாலும்.","sw.nowTiny":"இப்போது மதிப்பு <b>{V}{u}</b>. எல்லை <b>{Lm}{u}</b>, இடைவெளி காட்ட முடியாத அளவு சிறியது.","sw.nowSmall":"இப்போது மதிப்பு <b>{V}{u}</b>. எல்லை <b>{Lm}{u}</b>, இடைவெளி 0.001{u} க்கும் குறைவு.","sw.now":"இப்போது மதிப்பு <b>{V}{u}</b>. எல்லை <b>{Lm}{u}</b>, இடைவெளி {g}{u} மட்டுமே.","sw.lim.zoom":"எல்லை 3 × {a} × {a} = {Lm}.","sw.lim.zeno":"நீ சுவரை ஒருபோதும் முழுமையாகத் தொடுவதில்லை, ஆனால் நடந்த தொலைவு {a} m ஐ நோக்கிச் செல்கிறது.","sw.lim.poly":"அதிகப் பக்கங்கள் வட்டத்தை ஒட்டுகின்றன, எனவே பரப்பு π × {a} × {a} = {Lm} m² ஐ நோக்கிச் செல்கிறது.","sw.lim.speed":"நேரம் சிறியதாக ஆக, சராசரி வேகம் 10 × {a} = {Lm} m/s ஐ நோக்கிச் செல்கிறது: அந்தக் கணத்தின் வேகம்.","sw.lim.trig":"x சுருங்கும்போது sin({a}x) ÷ x, {a} ஐ நோக்கிச் செல்கிறது.","sw.lim.fp":"விடை 2 × {a} + h, அது 2 × {a} = {Lm} ஐ நோக்கிச் செல்கிறது.","sw.lim.lh":"அது {a} × {a} ÷ 2 = {Lm} ஐ நோக்கிச் செல்கிறது.","sw.lim.rat":"அது 1 ÷ (2 × {a}) = {Lm} ஐ நோக்கிச் செல்கிறது.","sw.lim.sq":"அது −{a}x², {a}x² இடையே சிக்கியுள்ளது, அவை இரண்டும் 0 க்குச் செல்கின்றன, எனவே அது 0 க்குச் செல்கிறது.","sw.lim.sqs":"அது cos x, 1 இடையே சிக்கியுள்ளது, அவை இரண்டும் 1 க்குச் செல்கின்றன, எனவே அது 1 க்குச் செல்கிறது.","sw.try":"முயன்று பார்: n நகர்த்தியைக் கூட்டி இடைவெளி சுருங்குவதைப் பார்.",
  "t2.sq":"சாண்ட்விச் தேற்றம்: −1 ≤ sin(1/x) ≤ 1, எனவே −{a}x² ≤ {a}x² sin(1/x) ≤ {a}x². x = {h} இல் நடு மதிப்பு {V}, இது ±{a}x² க்கு இடையே சிக்கியுள்ளது. இரு வரம்புகளும் → 0, எனவே அலையும் வளைவரையும் 0 ஐ நோக்கிச் செல்ல வேண்டும்.","t4.sq":"கேளுங்கள்: நேரடியாக x = 0 ஏன் வைக்க முடியாது? (sin(1/x) க்கு எல்லை இல்லை: அது −1, 1 இடையே மேலும் வேகமாக அலைகிறது.) இருந்தும் சாண்ட்விச் வேலை செய்கிறது, ஏனெனில் இரு வரம்புகளும் 0 க்குச் சுருங்குகின்றன.","t2.sqs":"சாண்ட்விச் தேற்றம்: சிறிய x (ரேடியனில்) க்கு cos x ≤ sin x ÷ x ≤ 1. x = {h} இல்: sin x ÷ x = {V}. x → 0 ஆகும்போது cos x → 1, மேல் வரம்பு 1, எனவே sin x ÷ x → 1.","t4.sqs":"வரம்புகள் எங்கிருந்து: அலகு வட்டத்தில் முக்கோணப் பரப்பு ≤ வட்டக்கோணப்பகுதிப் பரப்பு ≤ தொடுகோட்டு முக்கோணப் பரப்பு, அதாவது sin x ≤ x ≤ tan x. sin x ஆல் வகுத்துத் தலைகீழாக்க: cos x ≤ sin x ÷ x ≤ 1.","q1.sq":"பலகையில்: f(x) = {a}x² sin(1/x). f({x}) காண்க, சாண்ட்விச் தேற்றம் மூலம் x → 0 ஆகும்போது எல்லை காண்க.","q1.sqs":"பலகையில்: x = {x} (ரேடியன்) இல் sin x ÷ x காண்க, cos x ≤ sin x ÷ x ≤ 1 எனச் சரிபார்த்து, x → 0 ஆகும்போது எல்லை காண்க.","sq.und":"சாண்ட்விச் தேற்றம்: x² sin(1/x)","sqs.und":"சாண்ட்விச் தேற்றம்: sin x ÷ x",
  "lh.la":"கெழு","lh.ln":"x = 1/n,","rat.la":"a","rat.ln":"x = 1/n,","t2.lh":"x = 0 இல் தொகுதியும் பகுதியும் 0. லோபிட்டால் விதி: தொகுதியையும் பகுதியையும் தனித்தனியே வகையிடுக — இங்கே இருமுறை: (1 − cos ax) ÷ x² → a sin ax ÷ 2x → a² cos ax ÷ 2 → a²/2 = {L}. x = {h} இல் மதிப்பு {V}.","t4.lh":"கேளுங்கள்: தொகுதி, பகுதியைத் தனியே வகையிடுவது 0/0 அல்லது ∞/∞ இல் மட்டும் ஏன்? (இல்லையெனில் விதி தவறான விடை தரும், எ.கா. 0 இல் (x + 1) ÷ (x + 2).)","t2.rat":"மூலத்துடன் 0 ÷ 0: தொகுதியையும் பகுதியையும் இணையியம் √(x² + a²) + a ஆல் பெருக்குக. தொகுதி x² ஆகி நீங்குகிறது, 1 ÷ (√(x² + a²) + a) → 1/(2a) = {L} மீதம். x = {h} இல்: {V}.","t4.rat":"முதலில் இயற்கணிதம்: காரணிப்படுத்தி நீக்குக அல்லது இணையியத்தால் விகிதமுறாக்குக, பிறகு பிரதியிடுக. 0 அருகே கணிப்பான் இலக்கங்களை இழக்கலாம்; இயற்கணிதம் இழக்காது.","q1.lh":"பலகையில்: x = {x} இல் (1 − cos {a}x) ÷ x² காண்க, பிறகு x → 0 எல்லைக்கு லோபிட்டால் விதியைப் பயன்படுத்துக.","q1.rat":"பலகையில்: x = {x} இல் (√(x² + {aa}) − {a}) ÷ x² காண்க, பிறகு விகிதமுறாக்கி x → 0 எல்லை காண்க.","tsq":"சாண்ட்விச் தேற்றம்: g(x) ≤ f(x) ≤ h(x), g, h க்கு ஒரே எல்லை L எனில் f → L. எ.கா: −x² ≤ x² sin(1/x) ≤ x², எனவே → 0; cos x ≤ sin x ÷ x ≤ 1 இலிருந்து sin x ÷ x → 1.","tlh":"எல்லை விதிகள்: கூட்டல், பெருக்கல், வகுத்தலின் எல்லை = எல்லைகளின் கூட்டல், பெருக்கல், வகுத்தல் (அவை இருந்து பகுதி 0 இல்லையெனில்). 0/0 எனில் முதலில் காரணிப்படுத்தி நீக்கல், விகிதமுறாக்கல் அல்லது லோபிட்டால் விதியை முயல்க.","q7":"x → {k} ஆகும்போது (√x − √{k}) ÷ (x − {k}) இன் எல்லை காண்க.","q8":"சாண்ட்விச் தேற்றம் மூலம் x → 0 ஆகும்போது x² sin(1/x) இன் எல்லை காண்க.","s8a":"ஒவ்வொரு x ≠ 0 க்கும் −1 ≤ sin(1/x) ≤ 1, எனவே x² ≥ 0 ஆல் பெருக்குக:","s8c":"−x² → 0, x² → 0, எனவே நடுவில் உள்ளது → 0.","q9":"லோபிட்டால் விதி மூலம் x → 0 ஆகும்போது (e^({k}x) − 1) ÷ x இன் எல்லை காண்க.","s9a":"x = 0 இல் 0 ÷ 0, எனவே தொகுதியையும் பகுதியையும் வகையிடுக:","lh.und":"லோபிட்டால் விதி","rat.und":"இணையியத்தால் விகிதமுறாக்கல்",
  "name":"எல்லைகள்: ஒரு மதிப்பை நெருங்குதல்",
  "fsub":"x, a-ஐ நெருங்க நெருங்க (அல்லது n வளர வளர) f நாம் விரும்பும் அளவு L-ஐ நெருங்கும்; அந்தப் புள்ளியிலேயே உள்ள மதிப்பு முக்கியமல்ல",
  "idea":"ஏதோ ஒன்று ஒரு புள்ளியை மேலும் மேலும் நெருங்கும்போது, அல்லது மேலும் மேலும் அடிகள் எடுக்கும்போது ஒரு அளவு நோக்கிச் செல்லும் மதிப்பே எல்லை. அது ஒருபோதும் எட்டப்படாமல் இருக்கலாம், ஆனால் இடைவெளியை நாம் விரும்பும் அளவு சிறிதாக்கலாம்.",
  "p.n":"n: அடிகள் / பக்கங்கள்","p.a":"a: நிலையான எண்",
  "ex.zoom":"🔍 வளைவரையை உருப்பெருக்குதல்","ex.zeno":"🚶 சுவரை நோக்கி ஜீனோவின் நடை","ex.poly":"⭕ வட்டமாகும் பலகோணம்","ex.speed":"⏱️ சிறிய இடைவெளியில் வேகம்",
  "zoom.la":"புள்ளி","zoom.ln":"x = a + 1/n,","zeno.la":"சுவர் வரை தொலைவு","zeno.ln":"அடிகள்","poly.la":"ஆரம்","poly.ln":"பக்கங்கள்","speed.la":"நேரம்","speed.ln":"இடைவெளி 1/n,",
  "v.V":"இப்போதைய மதிப்பு","v.L":"எல்லை L","v.g":"எல்லைக்கு இடைவெளி",
  "t1":"n = {n} எனில் மதிப்பு {V}. எல்லை {L}, இடைவெளி வெறும் {g}.",
  "t2.zoom":"f(x) = (x³ − {a}³) ÷ (x − {a}) என்பது x = {a}-இல் 0 ÷ 0; எனவே அங்கு மதிப்பு இல்லை. ஆனால் f({x}) = {V}; x → {a} எனில் f(x) → 3 × {a}² = {L}.",
  "t2.zeno":"ஒவ்வோர் அடியும் மீதமுள்ள தொலைவில் பாதியைக் கடக்கிறது. {n} அடிகளுக்குப் பின் {V} m நடந்தீர்கள், {g} m மீதம்: தொலைவு {a} m-ஐ நோக்கிச் செல்கிறது.",
  "t2.poly":"{a} m ஆரமுள்ள வட்டத்தினுள் {n} பக்க ஒழுங்கு பலகோணத்தின் பரப்பு {V} m². பக்கங்கள் கூடினால் அது வட்டத்தை ஒட்டும்; பரப்பு → πr² = {L} m².",
  "t2.speed":"விழும் பந்து s = 5t² மீட்டர் விழுகிறது. t = {a} s முதல் அடுத்த {h} s-இல் சராசரி வேகம் {V} m/s. இடைவெளி சுருங்கினால் அது → {L} m/s, அந்தக் கணத்தின் வேகம்.",
  "t3":"கேளுங்கள்: மதிப்பு எப்போதாவது சரியாக {L}-ஐ அடையுமா? எந்த n-க்கும் அடையாது; ஆனால் இடைவெளியை நாம் தேர்ந்தெடுக்கும் எந்த எண்ணையும் விடச் சிறிதாக்கலாம்.",
  "t4.zoom":"எந்த மென்மையான வளைவரையையும் போதுமான அளவு உருப்பெருக்கினால் அது நேர்கோடு போலத் தெரியும். வரைபடங்கள், கணிப்பான்கள், விளையாட்டுகள் இதைப் பயன்படுத்துகின்றன.",
  "t4.zeno":"ஜீனோவின் புதிர்: முடிவில்லா அடிகள், ஆனால் முடிவுள்ள தொலைவு; ஏனெனில் ½ + ¼ + ⅛ + … கூடுதல் சரியாக 1.",
  "t4.poly":"ஆர்க்கிமிடிஸ் 96 பக்கப் பலகோணங்களைக் கொண்டு π, 3.1408-க்கும் 3.1429-க்கும் இடையில் உள்ளது எனக் காட்டினார்.",
  "t4.speed":"வேகமானி ஒரு மணி நேரம் காத்திருக்க முடியாது: மிகச் சிறிய நேரத்தின் சராசரி வேகத்தைக் காட்டுகிறது; அது இந்த எல்லைக்கு மிக அருகில்.",
  "q1.zoom":"பலகையில்: f(x) = (x³ − {a}³) ÷ (x − {a}). f({x})-ஐக் காண்க; x → {a} எனும்போது f(x) நெருங்கும் மதிப்பைக் காண்க.",
  "q1.zeno":"பலகையில்: சுவர் {a} m தொலைவில்; ஒவ்வோர் அடியும் மீதமுள்ள தொலைவில் பாதி. {n} அடிகளுக்குப் பின் எவ்வளவு நடந்தீர்கள், தொலைவு எந்த மதிப்பை நெருங்குகிறது?",
  "q1.poly":"பலகையில்: {a} m ஆரமுள்ள வட்டத்தினுள் {n} பக்க ஒழுங்கு பலகோணம். அதன் பரப்பையும் பக்கங்கள் கூடும்போது அது நெருங்கும் மதிப்பையும் காண்க.",
  "q1.speed":"பலகையில்: பந்து s = 5t² மீட்டர் விழுகிறது. t = {a} s முதல் t = {b} s வரை சராசரி வேகத்தையும் இடைவெளி சுருங்கும்போது அது நெருங்கும் வேகத்தையும் காண்க.",
  "q2":"x → {c} எனும்போது (x² − {cc}) ÷ (x − {c}) எந்த மதிப்பை நெருங்கும்?",
  "q3":"x மிகப் பெரிதாகும்போது ({a}x + {b}) ÷ ({c}x + {d}) எந்த மதிப்பை நெருங்கும்?",
  "q4":"{d} m தொலைவில் உள்ள சுவரை நோக்கி நடக்கிறீர்கள்; ஒவ்வோர் அடியும் மீதமுள்ள தொலைவில் பாதி. {k} அடிகளுக்குப் பின் எவ்வளவு நடந்தீர்கள், எல்லை என்ன?",
  "s3a":"தொகுதியையும் பகுதியையும் x-ஆல் வகுக்கவும்:",
  "c.zoom":"உருப்பெருக்கம் × {z}","c.gap":"மீதம்: {g} m","c.step":"அடி {k}","c.sliver":"இளஞ்சிவப்பு இடைவெளிகள் சுருங்கும்","c.n":"n →",
  "p.lim":"எந்த எல்லை","trig.la":"கெழு","trig.ln":"x = 1/n,","fp.la":"புள்ளி","fp.ln":"h = 1/n,","t2.trig":"θ = {a}x என்க. அப்போது sin({a}x) ÷ x = {a} × (sin θ ÷ θ). x = {h} இல் இது {V}. θ → 0 எனும்போது sin θ ÷ θ → 1, எனவே எல்லை {a}.","t4.trig":"கேளுங்கள்: சிறிய கோணங்களுக்கு (ரேடியனில்) sin θ ≈ θ ஏன்? ஊசல் கடிகாரங்களும் சிறிய கோண விதியும் இந்த எல்லையை நம்பியுள்ளன: x → 0 எனில் sin x ÷ x → 1.","t2.fp":"முதல் கொள்கை: h → 0 எனும்போது (f(a + h) − f(a)) ÷ h இன் எல்லையே f′(a). f(x) = x² க்கு இந்த ஈவு 2a + h: h = {h} இல் {V}; h → 0 எனில் அது 2a = {L} ஐ நெருங்கும்.","t4.fp":"கேளுங்கள்: பக்கம் {a} m கொண்ட சதுர ஓடு மெல்லிய பட்டை h அளவு வளர்கிறது. கூடுதல் பரப்பு ஏறக்குறைய சரியாக 2ah ஏன்? (சிறிய மூலை h² புறக்கணிக்கத்தக்கது.) அதனால்தான் x² இன் வகைக்கெழு 2x.","q1.trig":"பலகையில்: x = {x} இல் sin({a}x) ÷ x ஐயும், x → 0 எனும்போது அதன் எல்லையையும் காண்க.","q1.fp":"பலகையில்: முதல் கொள்கை மூலம் x = {a} இல் f(x) = x² இன் வகைக்கெழுவைக் காண்க. முதலில் h = {h} க்கு ஈவைக் கணக்கிடுக.","q5":"x → 0 எனும்போது sin({p}x) ÷ sin({q}x) இன் எல்லையைக் காண்க.","q5t":"x → 0 எனும்போது tan({p}x) ÷ x இன் எல்லையைக் காண்க.","q6":"முதல் கொள்கை மூலம் f(x) = x² {b}x க்கு f′({a}) ஐக் காண்க.","trig.und":"sin(ax) ÷ x இன் எல்லை","fp.und":"முதல் கொள்கை"
 },
 kn:{
   "sw.ex.zoom":"ನಿಯಮ f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} ನಲ್ಲಿ ಮುರಿಯುತ್ತದೆ: ಅದು 0 ÷ 0 ಕೊಡುತ್ತದೆ, ಅದಕ್ಕೆ ಉತ್ತರವಿಲ್ಲ. ಆದ್ದರಿಂದ ಮೆಲ್ಲನೆ ಹತ್ತಿರ ಹೋಗುತ್ತೇವೆ: x = {a} + 1/{n} = {ah}.","sw.ex.zeno":"ನೀನು {a} m ದೂರದ ಗೋಡೆಯ ಕಡೆಗೆ ನಡೆಯುತ್ತೀಯ. ಪ್ರತಿ ಹೆಜ್ಜೆ ಉಳಿದದ್ದರ <b>ಅರ್ಧ</b> ಕ್ರಮಿಸುತ್ತದೆ. ನೀನು {n} ಹೆಜ್ಜೆ ಇಡುತ್ತೀಯ.","sw.ex.poly":"{a} m (m: ಮೀಟರ್) ತ್ರಿಜ್ಯದ ವೃತ್ತದೊಳಗೆ {n} ಸಮ ಬಾಹುಗಳ ಆಕಾರ ಬರೆದು ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯುತ್ತೇವೆ.","sw.ex.speed":"ಬಿಟ್ಟ ಚೆಂಡು t ಸೆಕೆಂಡುಗಳಲ್ಲಿ 5 × t × t ಮೀಟರ್ ಬೀಳುತ್ತದೆ. t = {a} s ಆದ ತಕ್ಷಣ, 1/{n} = {h} s ಎಂಬ ಸಣ್ಣ ಸಮಯದಲ್ಲಿ ಅದರ ಸರಾಸರಿ ವೇಗ ಕಂಡುಹಿಡಿಯುತ್ತೇವೆ.","sw.ex.trig":"sin({a}x) ÷ x ನೋಡೋಣ. x = 0 ನಲ್ಲಿ ಅದು 0 ÷ 0, ಆದ್ದರಿಂದ ಸಣ್ಣ x = 1/{n} = {h} ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.","sw.ex.fp":"f(x) = x × x ಗೆ, x = {a} ನಲ್ಲಿ ಇಳಿಜಾರು (f({a} + h) − f({a})) ÷ h ಯಿಂದ ಸಿಗುತ್ತದೆ, ಸಣ್ಣ ಹೆಜ್ಜೆ h = {h} ಜೊತೆ.","sw.ex.lh":"(1 − cos {a}x) ÷ (x × x) ನೋಡೋಣ. x = 0 ನಲ್ಲಿ ಅದು 0 ÷ 0, ಆದ್ದರಿಂದ ಸಣ್ಣ x = {h} ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.","sw.ex.rat":"(√(x² + {a2}) − {a}) ÷ x² ನೋಡೋಣ. x = 0 ನಲ್ಲಿ ಅದು 0 ÷ 0, ಆದ್ದರಿಂದ ಸಣ್ಣ x = {h} ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.","sw.ex.sq":"ವಕ್ರ {a}x² × sin(1/x) x = 0 ಹತ್ತಿರ ಇನ್ನಷ್ಟು ವೇಗವಾಗಿ ಅಲೆಯುತ್ತದೆ. x = {h} ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.","sw.ex.sqs":"x = 0 ಹತ್ತಿರ sin x ÷ x ನೋಡೋಣ, ಅಲ್ಲಿ ಅದು 0 ÷ 0. x = {h} ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.","sw.squeeze":"<b>ಸ್ಯಾಂಡ್‌ವಿಚ್ ನಿಯಮ</b>: ಒಂದು ವಕ್ರ, ಒಂದೇ ಸಂಖ್ಯೆಯಲ್ಲಿ ಸೇರುವ ಬೇರೆ ಎರಡು ವಕ್ರಗಳ ನಡುವೆ ಸಿಕ್ಕಿಬಿದ್ದರೆ, ಅದೂ ಅಲ್ಲಿಗೇ ಹೋಗಬೇಕು.","sw.idea":"<b>ಮಿತಿ</b> ಎಂದರೆ ನಾವು ಹತ್ತಿರ, ಇನ್ನೂ ಹತ್ತಿರ ಹೋಗುವ ಸಂಖ್ಯೆ, ನಿಖರವಾಗಿ ಅದರ ಮೇಲೆ ಎಂದಿಗೂ ಇಳಿಯದಿದ್ದರೂ.","sw.nowTiny":"ಈಗ ಮೌಲ್ಯ <b>{V}{u}</b>. ಮಿತಿ <b>{Lm}{u}</b>, ಅಂತರ ತೋರಿಸಲಾಗದಷ್ಟು ಚಿಕ್ಕದು.","sw.nowSmall":"ಈಗ ಮೌಲ್ಯ <b>{V}{u}</b>. ಮಿತಿ <b>{Lm}{u}</b>, ಅಂತರ 0.001{u} ಕ್ಕಿಂತ ಕಡಿಮೆ.","sw.now":"ಈಗ ಮೌಲ್ಯ <b>{V}{u}</b>. ಮಿತಿ <b>{Lm}{u}</b>, ಅಂತರ ಕೇವಲ {g}{u}.","sw.lim.zoom":"ಮಿತಿ 3 × {a} × {a} = {Lm}.","sw.lim.zeno":"ನೀನು ಗೋಡೆಯನ್ನು ಎಂದಿಗೂ ಪೂರ್ತಿ ಮುಟ್ಟುವುದಿಲ್ಲ, ಆದರೆ ನಡೆದ ದೂರ {a} m ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.poly":"ಹೆಚ್ಚು ಬಾಹುಗಳು ವೃತ್ತಕ್ಕೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ π × {a} × {a} = {Lm} m² ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.speed":"ಸಮಯ ಚಿಕ್ಕದಾದಂತೆ ಸರಾಸರಿ ವೇಗ 10 × {a} = {Lm} m/s ಕಡೆಗೆ ಹೋಗುತ್ತದೆ: ಆ ಕ್ಷಣದ ವೇಗ.","sw.lim.trig":"x ಕುಗ್ಗಿದಂತೆ sin({a}x) ÷ x, {a} ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.fp":"ಉತ್ತರ 2 × {a} + h, ಅದು 2 × {a} = {Lm} ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.lh":"ಅದು {a} × {a} ÷ 2 = {Lm} ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.rat":"ಅದು 1 ÷ (2 × {a}) = {Lm} ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.sq":"ಅದು −{a}x² ಮತ್ತು {a}x² ನಡುವೆ ಸಿಕ್ಕಿದೆ, ಅವೆರಡೂ 0 ಗೆ ಹೋಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದು 0 ಗೆ ಹೋಗುತ್ತದೆ.","sw.lim.sqs":"ಅದು cos x ಮತ್ತು 1 ನಡುವೆ ಸಿಕ್ಕಿದೆ, ಅವೆರಡೂ 1 ಗೆ ಹೋಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದು 1 ಗೆ ಹೋಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: n ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಅಂತರ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "t2.sq":"ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: −1 ≤ sin(1/x) ≤ 1, ಆದ್ದರಿಂದ −{a}x² ≤ {a}x² sin(1/x) ≤ {a}x². x = {h} ನಲ್ಲಿ ನಡುವಿನ ಮೌಲ್ಯ {V}, ಇದು ±{a}x² ನಡುವೆ ಸಿಕ್ಕಿಕೊಂಡಿದೆ. ಎರಡೂ ಎಲ್ಲೆಗಳು → 0, ಆದ್ದರಿಂದ ಅಲುಗಾಡುವ ವಕ್ರರೇಖೆಯೂ 0 ಕಡೆಗೆ ಹೋಗಲೇಬೇಕು.","t4.sq":"ಕೇಳಿ: ನೇರವಾಗಿ x = 0 ಏಕೆ ಇಡಲಾಗದು? (sin(1/x) ಗೆ ಮಿತಿ ಇಲ್ಲ: ಅದು −1 ಮತ್ತು 1 ನಡುವೆ ಇನ್ನೂ ವೇಗವಾಗಿ ತೂಗುತ್ತದೆ.) ಆದರೂ ಸ್ಯಾಂಡ್‌ವಿಚ್ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಏಕೆಂದರೆ ಎರಡೂ ಎಲ್ಲೆಗಳು 0 ಗೆ ಕುಗ್ಗುತ್ತವೆ.","t2.sqs":"ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: ಸಣ್ಣ x (ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ) ಗೆ cos x ≤ sin x ÷ x ≤ 1. x = {h} ನಲ್ಲಿ: sin x ÷ x = {V}. x → 0 ಆದಾಗ cos x → 1, ಮೇಲಿನ ಎಲ್ಲೆ 1, ಆದ್ದರಿಂದ sin x ÷ x → 1.","t4.sqs":"ಎಲ್ಲೆಗಳು ಎಲ್ಲಿಂದ: ಏಕಮಾನ ವೃತ್ತದಲ್ಲಿ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ≤ ತ್ರಿಜ್ಯಾಂತರ ವಿಸ್ತೀರ್ಣ ≤ ಸ್ಪರ್ಶಕ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ, ಅಂದರೆ sin x ≤ x ≤ tan x. sin x ನಿಂದ ಭಾಗಿಸಿ ತಿರುಗಿಸಿದರೆ: cos x ≤ sin x ÷ x ≤ 1.","q1.sq":"ಫಲಕದಲ್ಲಿ: f(x) = {a}x² sin(1/x). f({x}) ಕಂಡುಹಿಡಿದು, ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯದಿಂದ x → 0 ಆದಾಗ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q1.sqs":"ಫಲಕದಲ್ಲಿ: x = {x} (ರೇಡಿಯನ್) ನಲ್ಲಿ sin x ÷ x ಕಂಡುಹಿಡಿದು, cos x ≤ sin x ÷ x ≤ 1 ಎಂದು ಪರಿಶೀಲಿಸಿ, x → 0 ಆದಾಗ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","sq.und":"ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: x² sin(1/x)","sqs.und":"ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: sin x ÷ x",
  "lh.la":"ಗುಣಾಂಕ","lh.ln":"x = 1/n,","rat.la":"a","rat.ln":"x = 1/n,","t2.lh":"x = 0 ಯಲ್ಲಿ ಅಂಶ ಮತ್ತು ಛೇದ ಎರಡೂ 0. ಲೋಪಿಟಾಲ್ ನಿಯಮ: ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಬೇರೆ ಬೇರೆಯಾಗಿ ಅವಕಲಿಸಿ — ಇಲ್ಲಿ ಎರಡು ಬಾರಿ: (1 − cos ax) ÷ x² → a sin ax ÷ 2x → a² cos ax ÷ 2 → a²/2 = {L}. x = {h} ನಲ್ಲಿ ಬೆಲೆ {V}.","t4.lh":"ಕೇಳಿ: ಅಂಶ, ಛೇದವನ್ನು ಬೇರೆಯಾಗಿ ಅವಕಲಿಸುವುದು 0/0 ಅಥವಾ ∞/∞ ನಲ್ಲಿ ಮಾತ್ರ ಏಕೆ? (ಇಲ್ಲದಿದ್ದರೆ ನಿಯಮ ತಪ್ಪು ಉತ್ತರ ಕೊಡುತ್ತದೆ, ಉದಾ. 0 ನಲ್ಲಿ (x + 1) ÷ (x + 2).)","t2.rat":"ವರ್ಗಮೂಲದೊಂದಿಗೆ 0 ÷ 0: ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಸಂಯುಗ್ಮ √(x² + a²) + a ಯಿಂದ ಗುಣಿಸಿ. ಅಂಶ x² ಆಗಿ ರದ್ದಾಗುತ್ತದೆ, 1 ÷ (√(x² + a²) + a) → 1/(2a) = {L} ಉಳಿಯುತ್ತದೆ. x = {h} ನಲ್ಲಿ: {V}.","t4.rat":"ಮೊದಲು ಬೀಜಗಣಿತ: ಅಪವರ್ತಿಸಿ ರದ್ದುಮಾಡಿ ಅಥವಾ ಸಂಯುಗ್ಮದಿಂದ ಭಾಗಲಬ್ಧೀಕರಿಸಿ, ನಂತರ ಆದೇಶಿಸಿ. 0 ಹತ್ತಿರ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಅಂಕೆಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳಬಹುದು; ಬೀಜಗಣಿತವಲ್ಲ.","q1.lh":"ಫಲಕದಲ್ಲಿ: x = {x} ನಲ್ಲಿ (1 − cos {a}x) ÷ x² ಕಂಡುಹಿಡಿದು, x → 0 ಮಿತಿಗೆ ಲೋಪಿಟಾಲ್ ನಿಯಮ ಬಳಸಿ.","q1.rat":"ಫಲಕದಲ್ಲಿ: x = {x} ನಲ್ಲಿ (√(x² + {aa}) − {a}) ÷ x² ಕಂಡುಹಿಡಿದು, ಭಾಗಲಬ್ಧೀಕರಿಸಿ x → 0 ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","tsq":"ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ: g(x) ≤ f(x) ≤ h(x) ಮತ್ತು g, h ಗೆ ಒಂದೇ ಮಿತಿ L ಇದ್ದರೆ f → L. ಉದಾ: −x² ≤ x² sin(1/x) ≤ x², ಆದ್ದರಿಂದ → 0; cos x ≤ sin x ÷ x ≤ 1 ನಿಂದ sin x ÷ x → 1.","tlh":"ಮಿತಿ ನಿಯಮಗಳು: ಮೊತ್ತ, ಗುಣಲಬ್ಧ, ಭಾಗಲಬ್ಧದ ಮಿತಿ = ಮಿತಿಗಳ ಮೊತ್ತ, ಗುಣಲಬ್ಧ, ಭಾಗಲಬ್ಧ (ಅವು ಇದ್ದು ಛೇದ 0 ಅಲ್ಲದಿದ್ದರೆ). 0/0 ಆದರೆ ಮೊದಲು ಅಪವರ್ತಿಸಿ ರದ್ದು, ಭಾಗಲಬ್ಧೀಕರಣ ಅಥವಾ ಲೋಪಿಟಾಲ್ ನಿಯಮ ಪ್ರಯತ್ನಿಸಿ.","q7":"x → {k} ಆದಾಗ (√x − √{k}) ÷ (x − {k}) ನ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q8":"ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯದಿಂದ x → 0 ಆದಾಗ x² sin(1/x) ನ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s8a":"ಪ್ರತಿ x ≠ 0 ಗೆ −1 ≤ sin(1/x) ≤ 1, ಆದ್ದರಿಂದ x² ≥ 0 ಯಿಂದ ಗುಣಿಸಿ:","s8c":"−x² → 0 ಮತ್ತು x² → 0, ಆದ್ದರಿಂದ ಮಧ್ಯದ್ದು → 0.","q9":"ಲೋಪಿಟಾಲ್ ನಿಯಮದಿಂದ x → 0 ಆದಾಗ (e^({k}x) − 1) ÷ x ನ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s9a":"x = 0 ನಲ್ಲಿ 0 ÷ 0, ಆದ್ದರಿಂದ ಅಂಶ ಮತ್ತು ಛೇದವನ್ನು ಅವಕಲಿಸಿ:","lh.und":"ಲೋಪಿಟಾಲ್ ನಿಯಮ","rat.und":"ಸಂಯುಗ್ಮದಿಂದ ಭಾಗಲಬ್ಧೀಕರಣ",
  "name":"ಮಿತಿಗಳು: ಒಂದು ಮೌಲ್ಯವನ್ನು ಸಮೀಪಿಸುವುದು",
  "fsub":"x, a ಗೆ ಹತ್ತಿರವಾದಂತೆ (ಅಥವಾ n ಹೆಚ್ಚಾದಂತೆ) f ನಾವು ಬಯಸಿದಷ್ಟು L ಗೆ ಹತ್ತಿರವಾಗುತ್ತದೆ; ಆ ಬಿಂದುವಿನಲ್ಲೇ ಇರುವ ಮೌಲ್ಯ ಮುಖ್ಯವಲ್ಲ",
  "idea":"ಏನಾದರೂ ಒಂದು ಬಿಂದುವಿಗೆ ಹೆಚ್ಚು ಹೆಚ್ಚು ಹತ್ತಿರವಾದಾಗ, ಅಥವಾ ಹೆಚ್ಚು ಹೆಚ್ಚು ಹೆಜ್ಜೆಗಳನ್ನಿಟ್ಟಾಗ ಒಂದು ಪರಿಮಾಣ ಸಾಗುವ ಮೌಲ್ಯವೇ ಮಿತಿ. ಅದು ಎಂದಿಗೂ ತಲುಪದಿರಬಹುದು, ಆದರೆ ಅಂತರವನ್ನು ನಾವು ಬಯಸಿದಷ್ಟು ಚಿಕ್ಕದು ಮಾಡಬಹುದು.",
  "p.n":"n: ಹೆಜ್ಜೆಗಳು / ಬಾಹುಗಳು","p.a":"a: ಸ್ಥಿರ ಸಂಖ್ಯೆ",
  "ex.zoom":"🔍 ವಕ್ರರೇಖೆಯನ್ನು ಜೂಮ್ ಮಾಡುವುದು","ex.zeno":"🚶 ಗೋಡೆಯತ್ತ ಜೀನೋ ನಡಿಗೆ","ex.poly":"⭕ ವೃತ್ತವಾಗುವ ಬಹುಭುಜ","ex.speed":"⏱️ ಚಿಕ್ಕ ಅವಧಿಯಲ್ಲಿ ವೇಗ",
  "zoom.la":"ಬಿಂದು","zoom.ln":"x = a + 1/n,","zeno.la":"ಗೋಡೆಗೆ ದೂರ","zeno.ln":"ಹೆಜ್ಜೆಗಳು","poly.la":"ತ್ರಿಜ್ಯ","poly.ln":"ಬಾಹುಗಳು","speed.la":"ಸಮಯ","speed.ln":"ಅಂತರ 1/n,",
  "v.V":"ಈಗಿನ ಮೌಲ್ಯ","v.L":"ಮಿತಿ L","v.g":"ಮಿತಿಗೆ ಅಂತರ",
  "t1":"n = {n} ಆದಾಗ ಮೌಲ್ಯ {V}. ಮಿತಿ {L}, ಅಂತರ ಕೇವಲ {g}.",
  "t2.zoom":"f(x) = (x³ − {a}³) ÷ (x − {a}) x = {a} ನಲ್ಲಿ 0 ÷ 0; ಆದ್ದರಿಂದ ಅಲ್ಲಿ ಮೌಲ್ಯವಿಲ್ಲ. ಆದರೆ f({x}) = {V}; x → {a} ಆದಾಗ f(x) → 3 × {a}² = {L}.",
  "t2.zeno":"ಪ್ರತಿ ಹೆಜ್ಜೆ ಉಳಿದ ದೂರದ ಅರ್ಧ ಕ್ರಮಿಸುತ್ತದೆ. {n} ಹೆಜ್ಜೆಗಳ ನಂತರ {V} m ನಡೆದಿದ್ದೀರಿ, {g} m ಉಳಿದಿದೆ: ದೂರ {a} m ಕಡೆಗೆ ಸಾಗುತ್ತದೆ.",
  "t2.poly":"{a} m ತ್ರಿಜ್ಯದ ವೃತ್ತದೊಳಗೆ {n} ಬಾಹುಗಳ ನಿಯಮಿತ ಬಹುಭುಜದ ವಿಸ್ತೀರ್ಣ {V} m². ಬಾಹುಗಳು ಹೆಚ್ಚಾದರೆ ಅದು ವೃತ್ತಕ್ಕೆ ಅಂಟುತ್ತದೆ; ವಿಸ್ತೀರ್ಣ → πr² = {L} m².",
  "t2.speed":"ಬೀಳುವ ಚೆಂಡು s = 5t² ಮೀಟರ್ ಬೀಳುತ್ತದೆ. t = {a} s ನಿಂದ ಮುಂದಿನ {h} s ನಲ್ಲಿ ಸರಾಸರಿ ವೇಗ {V} m/s. ಅಂತರ ಕುಗ್ಗಿದರೆ ಅದು → {L} m/s, ಆ ಕ್ಷಣದ ವೇಗ.",
  "t3":"ಕೇಳಿ: ಮೌಲ್ಯ ಎಂದಾದರೂ ನಿಖರವಾಗಿ {L} ತಲುಪುತ್ತದೆಯೇ? ಯಾವ n ಗೂ ಇಲ್ಲ; ಆದರೆ ಅಂತರವನ್ನು ನಾವು ಆರಿಸುವ ಯಾವುದೇ ಸಂಖ್ಯೆಗಿಂತ ಚಿಕ್ಕದು ಮಾಡಬಹುದು.",
  "t4.zoom":"ಯಾವುದೇ ನಯವಾದ ವಕ್ರರೇಖೆಯನ್ನು ಸಾಕಷ್ಟು ಜೂಮ್ ಮಾಡಿದರೆ ಅದು ನೇರ ರೇಖೆಯಂತೆ ಕಾಣುತ್ತದೆ. ನಕ್ಷೆಗಳು, ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು, ಆಟಗಳು ಇದನ್ನೇ ಬಳಸುತ್ತವೆ.",
  "t4.zeno":"ಜೀನೋನ ಒಗಟು: ಅನಂತ ಹೆಜ್ಜೆಗಳು, ಆದರೂ ಸೀಮಿತ ದೂರ; ಏಕೆಂದರೆ ½ + ¼ + ⅛ + … ಮೊತ್ತ ನಿಖರವಾಗಿ 1.",
  "t4.poly":"ಆರ್ಕಿಮಿಡೀಸ್ 96 ಬಾಹುಗಳ ಬಹುಭುಜಗಳಿಂದ π ಮೌಲ್ಯ 3.1408 ಮತ್ತು 3.1429 ರ ನಡುವೆ ಇದೆ ಎಂದು ತೋರಿಸಿದನು.",
  "t4.speed":"ವೇಗಮಾಪಕ ಒಂದು ಗಂಟೆ ಕಾಯಲಾರದು: ಅತಿ ಚಿಕ್ಕ ಸಮಯದ ಸರಾಸರಿ ವೇಗ ತೋರಿಸುತ್ತದೆ; ಅದು ಈ ಮಿತಿಗೆ ಬಹಳ ಹತ್ತಿರ.",
  "q1.zoom":"ಫಲಕದಲ್ಲಿ: f(x) = (x³ − {a}³) ÷ (x − {a}). f({x}) ಕಂಡುಹಿಡಿಯಿರಿ; x → {a} ಆದಾಗ f(x) ಸಮೀಪಿಸುವ ಮೌಲ್ಯ ತಿಳಿಸಿ.",
  "q1.zeno":"ಫಲಕದಲ್ಲಿ: ಗೋಡೆ {a} m ದೂರದಲ್ಲಿದೆ; ಪ್ರತಿ ಹೆಜ್ಜೆ ಉಳಿದ ದೂರದ ಅರ್ಧ. {n} ಹೆಜ್ಜೆಗಳ ನಂತರ ಎಷ್ಟು ನಡೆದಿರಿ, ದೂರ ಯಾವ ಮೌಲ್ಯವನ್ನು ಸಮೀಪಿಸುತ್ತದೆ?",
  "q1.poly":"ಫಲಕದಲ್ಲಿ: {a} m ತ್ರಿಜ್ಯದ ವೃತ್ತದೊಳಗೆ {n} ಬಾಹುಗಳ ನಿಯಮಿತ ಬಹುಭುಜ. ಅದರ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಬಾಹುಗಳು ಹೆಚ್ಚಾದಾಗ ಅದು ಸಮೀಪಿಸುವ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.speed":"ಫಲಕದಲ್ಲಿ: ಚೆಂಡು s = 5t² ಮೀಟರ್ ಬೀಳುತ್ತದೆ. t = {a} s ನಿಂದ t = {b} s ವರೆಗೆ ಸರಾಸರಿ ವೇಗ ಮತ್ತು ಅಂತರ ಕುಗ್ಗಿದಾಗ ಅದು ಸಮೀಪಿಸುವ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"x → {c} ಆದಾಗ (x² − {cc}) ÷ (x − {c}) ಯಾವ ಮೌಲ್ಯವನ್ನು ಸಮೀಪಿಸುತ್ತದೆ?",
  "q3":"x ಬಹಳ ದೊಡ್ಡದಾದಾಗ ({a}x + {b}) ÷ ({c}x + {d}) ಯಾವ ಮೌಲ್ಯವನ್ನು ಸಮೀಪಿಸುತ್ತದೆ?",
  "q4":"{d} m ದೂರದ ಗೋಡೆಯತ್ತ ನಡೆಯುತ್ತೀರಿ; ಪ್ರತಿ ಹೆಜ್ಜೆ ಉಳಿದ ದೂರದ ಅರ್ಧ. {k} ಹೆಜ್ಜೆಗಳ ನಂತರ ಎಷ್ಟು ನಡೆದಿರಿ, ಮಿತಿ ಎಷ್ಟು?",
  "s3a":"ಅಂಶ ಮತ್ತು ಛೇದ ಎರಡನ್ನೂ x ನಿಂದ ಭಾಗಿಸಿ:",
  "c.zoom":"ಜೂಮ್ × {z}","c.gap":"ಉಳಿದಿದೆ: {g} m","c.step":"ಹೆಜ್ಜೆ {k}","c.sliver":"ಗುಲಾಬಿ ಖಾಲಿಗಳು ಕುಗ್ಗುತ್ತವೆ","c.n":"n →",
  "p.lim":"ಯಾವ ಮಿತಿ","trig.la":"ಗುಣಾಂಕ","trig.ln":"x = 1/n,","fp.la":"ಬಿಂದು","fp.ln":"h = 1/n,","t2.trig":"θ = {a}x ಎನ್ನಿ. ಆಗ sin({a}x) ÷ x = {a} × (sin θ ÷ θ). x = {h} ಆದಾಗ ಇದು {V}. θ → 0 ಆದಾಗ sin θ ÷ θ → 1, ಆದ್ದರಿಂದ ಮಿತಿ {a}.","t4.trig":"ಕೇಳಿ: ಸಣ್ಣ ಕೋನಗಳಿಗೆ (ರೇಡಿಯನ್‌ಗಳಲ್ಲಿ) sin θ ≈ θ ಏಕೆ? ಲೋಲಕದ ಗಡಿಯಾರಗಳು ಮತ್ತು ಸಣ್ಣ ಕೋನದ ನಿಯಮ ಈ ಮಿತಿಯನ್ನು ಆಧರಿಸಿವೆ: x → 0 ಆದಾಗ sin x ÷ x → 1.","t2.fp":"ಪ್ರಥಮ ತತ್ವ: h → 0 ಆದಾಗ (f(a + h) − f(a)) ÷ h ನ ಮಿತಿಯೇ f′(a). f(x) = x² ಗೆ ಈ ಭಾಗಲಬ್ಧ 2a + h: h = {h} ಆದಾಗ {V}; h → 0 ಆದಾಗ ಅದು 2a = {L} ಅನ್ನು ಸಮೀಪಿಸುತ್ತದೆ.","t4.fp":"ಕೇಳಿ: ಬಾಹು {a} m ಇರುವ ಚೌಕಾಕಾರದ ಟೈಲ್ ತೆಳು ಪಟ್ಟಿ h ನಷ್ಟು ಬೆಳೆಯುತ್ತದೆ. ಹೆಚ್ಚುವರಿ ವಿಸ್ತೀರ್ಣ ಸುಮಾರು ನಿಖರವಾಗಿ 2ah ಏಕೆ? (ಚಿಕ್ಕ ಮೂಲೆ h² ನಗಣ್ಯವಾಗುತ್ತದೆ.) ಅದಕ್ಕೇ x² ನ ಅವಕಲಜ 2x.","q1.trig":"ಫಲಕದಲ್ಲಿ: x = {x} ಆದಾಗ sin({a}x) ÷ x ಮತ್ತು x → 0 ಆದಾಗ ಅದರ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q1.fp":"ಫಲಕದಲ್ಲಿ: ಪ್ರಥಮ ತತ್ವದಿಂದ x = {a} ಯಲ್ಲಿ f(x) = x² ನ ಅವಕಲಜ ಕಂಡುಹಿಡಿಯಿರಿ. ಮೊದಲು h = {h} ಗೆ ಭಾಗಲಬ್ಧ ಲೆಕ್ಕಹಾಕಿ.","q5":"x → 0 ಆದಾಗ sin({p}x) ÷ sin({q}x) ನ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q5t":"x → 0 ಆದಾಗ tan({p}x) ÷ x ನ ಮಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"ಪ್ರಥಮ ತತ್ವದಿಂದ f(x) = x² {b}x ಗೆ f′({a}) ಕಂಡುಹಿಡಿಯಿರಿ.","trig.und":"sin(ax) ÷ x ನ ಮಿತಿ","fp.und":"ಪ್ರಥಮ ತತ್ವ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; limw = route boost; the other groups are read by parse()
kw:{
  en:{sqw:["squeeze theorem","squeeze rule","sandwich theorem","sandwich rule","pinching theorem"],lhw:["l'hôpital", "l'hopital", "lhopital", "l'hospital"],ratw:["rationalis", "rationaliz", "conjugate"],law:["limit of","limits","approaches","tends to","first principle","first principles","sin x / x"],
    ex:{zoom:["zoom","0/0","hole in the graph"],zeno:["zeno","half the remaining","halfway"],poly:["polygon in a circle","inscribed polygon","more sides"],speed:["instantaneous speed","interval","speedometer"]},
    param:{n:["steps"]},
    limw:["limit of","limit as","approaches the value","limiting value"],
    hw:["interval","gap of","time gap"],nw:["steps","sides","terms"],rw:["radius","wall"],fpw:["first principle","from first principles","definition of the derivative"]},
  es:{sqw:["teorema del sándwich","teorema del sandwich","teorema del emparedado","teorema de compresión"],lhw:["l'hôpital", "l'hopital"],ratw:["racionaliz", "conjugado"],law:["límite","tiende a","se acerca a","primer principio","primeros principios"],
    ex:{zoom:["zoom","curva"],zeno:["zenón","zenon","mitad de lo que falta"],poly:["polígono en un círculo","polígono inscrito"],speed:["velocidad instantánea","intervalo"]},
    limw:["límite cuando","límite de","tiende a"],
    hw:["intervalo"],nw:["pasos","lados","términos"],rw:["radio","pared"],fpw:["primer principio","primeros principios","definición de derivada"]},
  hi:{sqw:["सैंडविच प्रमेय"],lhw:["लोपिताल"],ratw:["परिमेयीकरण", "संयुग्मी"],law:["सीमा मान","की ओर अग्रसर","प्रथम सिद्धांत"],
    ex:{zoom:["ज़ूम","वक्र"],zeno:["ज़ेनो","जेनो","बचे हुए का आधा"],poly:["वृत्त में बहुभुज","बहुभुज से वृत्त"],speed:["तात्क्षणिक चाल","अंतराल"]},
    limw:["सीमा मान","की ओर अग्रसर","ज़ेनो"],
    hw:["अंतराल"],nw:["कदम","भुजा"],rw:["त्रिज्या","दीवार"],fpw:["प्रथम सिद्धांत","प्रथम सिद्धान्त"]},
  te:{sqw:["శాండ్‌విచ్ సిద్ధాంత","శాండ్విచ్ సిద్ధాంత"],lhw:["లోపిటాల్"],ratw:["సంయుగ్మ", "అకరణీయ రహిత"],law:["అవధి విలువ","సమీపిస్తుంది","ప్రథమ సూత్ర"],
    ex:{zoom:["జూమ్","వక్రం"],zeno:["జీనో","మిగిలిన దూరంలో సగం"],poly:["వృత్తంలో","వృత్తంగా మారే"],speed:["తక్షణ వేగం","అంతరం"]},
    limw:["అవధి విలువ","జీనో"],
    hw:["అంతరం"],nw:["అడుగులు","భుజాల"],rw:["వ్యాసార్ధం","గోడ"],fpw:["ప్రథమ సూత్ర","మొదటి సూత్ర"]},
  ta:{sqw:["சாண்ட்விச் தேற்றம்"],lhw:["லோபிட்டால்"],ratw:["விகிதமுறாக்க", "இணையியம்"],law:["எல்லை மதிப்பு","நெருங்கும்","முதல் கொள்கை"],
    ex:{zoom:["உருப்பெருக்","வளைவரை"],zeno:["ஜீனோ","மீதமுள்ள தொலைவில் பாதி"],poly:["வட்டத்தினுள்","வட்டமாகும்"],speed:["கண வேகம்","சராசரி வேகம்","இடைவெளி"]},
    limw:["எல்லை மதிப்பு","ஜீனோ"],
    hw:["இடைவெளி"],nw:["அடிகள்","பக்க"],rw:["ஆரம்","சுவர்"],fpw:["முதல் கொள்கை","அடிப்படைக் கொள்கை"]},
  kn:{sqw:["ಸ್ಯಾಂಡ್‌ವಿಚ್ ಪ್ರಮೇಯ","ಸ್ಯಾಂಡ್ವಿಚ್ ಪ್ರಮೇಯ"],lhw:["ಲೋಪಿಟಾಲ್"],ratw:["ಭಾಗಲಬ್ಧೀಕರ", "ಸಂಯುಗ್ಮ"],law:["ಮಿತಿ ಮೌಲ್ಯ","ಸಮೀಪಿಸು","ಪ್ರಥಮ ತತ್ವ"],
    ex:{zoom:["ಜೂಮ್","ವಕ್ರರೇಖೆ"],zeno:["ಜೀನೋ","ಉಳಿದ ದೂರದ ಅರ್ಧ"],poly:["ವೃತ್ತದೊಳಗೆ","ವೃತ್ತವಾಗುವ"],speed:["ಕ್ಷಣಿಕ ವೇಗ","ಅಂತರ"]},
    limw:["ಮಿತಿ ಮೌಲ್ಯ","ಜೀನೋ"],
    hw:["ಅಂತರ"],nw:["ಹೆಜ್ಜೆ","ಬಾಹು"],rw:["ತ್ರಿಜ್ಯ","ಗೋಡೆ"],fpw:["ಪ್ರಥಮ ತತ್ವ","ಮೊದಲ ತತ್ವ"]}
}
});
})(window.TB);
