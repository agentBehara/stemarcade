// Lenses & Mirrors — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='lens', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// signed number with a real minus sign: +10, −6
const sg=(x,d)=>(x<-1e-12?'−':x>1e-12?'+':'')+fmt(Math.abs(x),d);
// New Cartesian sign convention (NCERT): distances from the lens/mirror, light travels left → right, u is negative.
// convex lens: 1/v − 1/u = 1/f, m = v/u.  concave mirror: f negative, 1/v + 1/u = 1/f, m = −v/u.
const cart=(p,r,ex)=>{ const mir=ex.dev==='mirror'; return {mir,fC:mir?-p.f:p.f,uC:-p.u,vC:mir?-r.vr:r.vr}; };
// convex mirror (rear-view): f = +f, u = −u, image behind the mirror: v = u·f ÷ (u + f) (positive), m = −v/u = f ÷ (u + f), always virtual, upright, smaller
const cvx=p=>{ const v=p.u*p.f/(p.u+p.f); return {v,m:v/p.u}; };
function ext(x,y,dx,dy){ let k=1e9; if(dx>0) k=Math.min(k,(960-x)/dx); if(dx<0) k=Math.min(k,-x/dx); if(dy>0) k=Math.min(k,(540-y)/dy); if(dy<0) k=Math.min(k,-y/dy); return [x+dx*k,y+dy*k]; }
function pulse(c,pts,t,col){ const L=[]; let tot=0; for(let i=1;i<pts.length;i++){ const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); L.push(l); tot+=l; }
  c.fillStyle=col; for(let k=0;k<3;k++){ let s=((((t*0.45+k/3)%1)+1)%1)*tot; for(let i=0;i<L.length;i++){ if(s<=L[i]){ const a=pts[i], b=pts[i+1], q=L[i]?s/L[i]:0; c.beginPath(); c.arc(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,5,0,7); c.fill(); break; } s-=L[i]; } } }
function nature(r){ if(r.inf) return tx('n.inf'); return tx(r.real?'n.ri':'n.ve')+', '+tx(r.M>1.02?'n.big':r.M<0.98?'n.small':'n.same'); }
TB.topic({
id:ID, subj:'phy', ord:10, short:"1/f = 1/v − 1/u",
hint:[],
formula:'1/f = 1/v − 1/u',
params:{ f:{l:'p.f',u:'cm',min:2,max:100,step:0.5}, u:{l:'p.u',u:'cm',min:1,max:400,step:0.5} },
examples:[   // dev = convex lens or concave mirror
  {id:'magnifier',set:{f:10,u:6},dev:'lens'},
  {id:'camera',set:{f:5,u:100},dev:'lens'},
  {id:'projector',set:{f:10,u:10.5},dev:'lens'},
  {id:'headlight',set:{f:8,u:8},dev:'mirror'},
  {id:'rearview',set:{f:60,u:400},dev:'convex'}
],
calc(p){ const inv=1/p.f-1/p.u, inf=Math.abs(inv)<1e-9, vr=inf?Infinity:1/inv, m=inf?NaN:-vr/p.u;   // vr > 0: real image
  return {inf,vr,real:!inf&&vr>0,m,M:Math.abs(m)}; },
vals(p,r,ex){ if(ex.id==='rearview'){ const q=cvx(p); return [[tx('v.dev'),tx('w.convex')],[tx('v.f'),'f = +'+fmt(p.f)+' cm'],[tx('v.u'),'u = −'+fmt(p.u)+' cm'],[tx('v.v'),'v = +'+fmt(q.v,2)+' cm'],[tx('v.m'),'m = +'+fmt(q.m,2)],[tx('v.nat'),tx('n.ve')+', '+tx('n.small')],[tx('v.R'),'R = 2f = '+fmt(2*p.f)+' cm']]; }
  const k=cart(p,r,ex);
  return [[tx('v.dev'),tx(k.mir?'w.mirror':'w.lens')],[tx('v.f'),'f = '+sg(k.fC)+' cm'],[tx('v.u'),'u = '+sg(k.uC)+' cm'],[tx('v.v'),r.inf?'v = ∞':'v = '+sg(k.vC,2)+' cm'],
    [tx('v.m'),r.inf?'—':'m = '+sg(r.m,2)],[tx('v.nat'),nature(r)]].concat(k.mir?[]:[[tx('v.P'),'P = 100 ÷ f = '+sg(100/k.fC,2)+' D']]); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=fmt(p.f), u=fmt(p.u), out=[], mir=ex.dev==='mirror', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex.'+ex.id,{f,u}));
  if(ex.id==='rearview'){ const q=cvx(p), v=fmt(q.v,2), m=fmt(q.m,2);
    out.push(S('rv1'));
    out.push(S('rv2',{v,u,m,eq:fmt(+v.replace(/,/g,'')/p.u,2)===m?'=':'≈'}));
    out.push(S('rv3'));
    out.push(S('rvTry')); return out; }
  out.push(S(mir?'focusMir':'focusLens',{f}));
  if(r.inf){ out.push(S('inf',{u,f}));
    out.push(S(mir?'infMir':'infLens')); }
  else { const v=fmt(Math.abs(r.vr),2), M=fmt(r.M,2), side=r.real?(mir?'front':'other'):(mir?'behind':'same');
    out.push(S(p.u<p.f?'inside':'outside',{u,f}));
    out.push(S('img.'+side,{v})+' '+S('size',{v,u,M,eq:fmt(+v.replace(/,/g,'')/p.u,2)===M?'=':'≈',sz:S(r.M>1.02?'bigger':r.M<0.98?'smaller':'same')})); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='rearview'){ const q=cvx(p); return [tx('x1',{u:fmt(p.u),f:fmt(p.f),v:fmt(q.v,2),m:fmt(q.m,2)}),tx('x2'),tx('t4.rearview'),tx('tm',{f:fmt(p.f),R:fmt(2*p.f)}),tx('x3')]; }
  const k=cart(p,r,ex), o={f:sg(k.fC),u:sg(k.uC),v:sg(k.vC,2)};
  return [r.inf?tx('t1i',{f:fmt(p.f)}):tx(k.mir?'t1m':'t1l',o), r.inf?tx('t2i'):tx('t2',{m:sg(r.m,2),nat:nature(r)}), tx('t3'), tx('t4.'+ex.id),
    tx('t5',{f:fmt(p.f),R:fmt(p.f)}), tx('t6',{P:sg(100/p.f,2),f2:fmt(p.f/2)}), tx('t7')].concat(ex.dev==='mirror'?[tx('tm',{f:fmt(p.f),R:fmt(2*p.f)})]:[]); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  if(ex.id==='rearview'){   // convex mirror on a car door: the car behind is the object; a small upright virtual image behind the mirror
    const q=cvx(p), Y=300, x0=780, s=Math.min(700/Math.max(p.u,1),150/p.f,30), xo=x0-p.u*s, ho=130, xi=x0+q.v*s, hi=q.m*ho, xF=x0+p.f*s, xC=x0+2*p.f*s;
    c.fillStyle='#78909c'; c.fillRect(0,Y+60,W,90); c.strokeStyle='#eceff1'; c.lineWidth=4; c.setLineDash([30,24]); c.lineDashOffset=t>=999?0:-t*60; c.beginPath(); c.moveTo(0,Y+105); c.lineTo(W,Y+105); c.stroke(); c.setLineDash([]);
    c.fillStyle='#c62828'; rr(c,x0+30,Y+70,150,70,12); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(x0+70,Y+142,16,0,7); c.arc(x0+150,Y+142,16,0,7); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([8,6]); c.beginPath(); c.moveTo(0,Y); c.lineTo(W,Y); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.ink; c.lineWidth=5; c.beginPath(); c.moveTo(x0+16,Y-150); c.quadraticCurveTo(x0-16,Y,x0+16,Y+150); c.stroke();
    c.lineWidth=2; for(let i=-6;i<=6;i++){ const y=Y+i*23, xx=x0+16-14*(1-(i/6.5)**2); c.beginPath(); c.moveTo(xx+2,y); c.lineTo(xx+14,y-9); c.stroke(); }
    const P=[xo,Y-ho], A1=[x0,Y-ho], O=[x0,Y], E1=ext(A1[0],A1[1],-(xF-x0),-ho), E2=ext(O[0],O[1],-(x0-xo),ho);
    c.strokeStyle=THEME.gold; c.lineWidth=2.5; [[P,A1,E1],[P,O,E2]].forEach(pts=>{ c.beginPath(); c.moveTo(...pts[0]); c.lineTo(...pts[1]); c.lineTo(...pts[2]); c.stroke(); });
    c.setLineDash([6,6]); c.lineWidth=1.8; c.beginPath(); c.moveTo(...A1); c.lineTo(xF,Y); c.moveTo(...O); c.lineTo(xi,Y-hi); c.stroke(); c.setLineDash([]);
    pulse(c,[P,A1,E1],t,THEME.gold); pulse(c,[P,O,E2],t+0.15,THEME.gold);
        arrow(c,xo,Y,xo,Y-ho,THEME.good,null,5); label(c,tx('c.car'),xo,Y+30,THEME.good,15);
    c.setLineDash([7,5]); arrow(c,xi,Y,xi,Y-Math.max(hi,4),THEME.force,null,4); c.setLineDash([]); label(c,tx('c.vimg'),clamp(xi,60,900),Y-hi-34,THEME.force,14);
    c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.ink;
    [[xF,'F'],[xC,'C']].forEach(([x,n])=>{ if(x<946){ c.fillRect(x-1.5,Y-7,3,14); c.fillText(n,x,Y+20); } }); c.fillText('P',x0-14,Y+20);
    label(c,tx('w.convex'),x0,Y-175,THEME.ink,15);
    readout(c,['1/v + 1/u = 1/f','u = −'+fmt(p.u)+' cm · f = +'+fmt(p.f)+' cm','v = +'+fmt(q.v,2)+' cm · m = +'+fmt(q.m,2)],14,12);
    return;
  }
  const k=cart(p,r,ex), mir=k.mir, d=p.u, f=p.f, Y=290, dir=mir?-1:1, x0=mir?800:480;
  const cap=25*Math.max(d,f), far=!r.inf&&Math.abs(r.vr)>cap, vfit=r.inf?0:Math.min(Math.abs(r.vr),cap);
  let s; if(!mir){ const L=Math.max(d,f*1.15,(!r.real&&!r.inf)?vfit:0), R=Math.max(f*1.15,r.real?vfit:0); s=Math.min(430/L,430/R,30); }
  else { const F=Math.max(d,f*1.15,r.real?vfit:0), B=(!r.real&&!r.inf)?vfit:0; s=Math.min(740/F,B?130/B:99,30); }
  const xo=x0-d*s, ho=r.inf?70:clamp(150/Math.max(r.M,1),6,80), xi=r.inf?NaN:x0+dir*r.vr*s, hi=r.inf?0:r.m*ho, show=!r.inf&&!far;
  // the setting
  if(ex.id==='magnifier'){ c.fillStyle='rgba(161,136,127,0.35)'; c.fillRect(0,515,W,25); c.fillStyle='#6d4c41'; rr(c,x0-9,24,18,Y-140-24,6); c.fill(); }
  else if(ex.id==='camera'){ const w=Math.max(150,(r.real&&show?xi-x0:0)+90); c.fillStyle='rgba(40,40,52,0.55)'; rr(c,x0-60,Y-178,w,26,8); c.fill(); rr(c,x0-60,Y+152,w,26,8); c.fill(); }
  else if(ex.id==='projector'){ c.fillStyle='rgba(120,120,135,0.3)'; rr(c,Math.max(4,xo-80),Y-120,x0-xo+100,240,14); c.fill(); const g=c.createRadialGradient(xo-40,Y,4,xo-40,Y,46); g.addColorStop(0,'rgba(255,240,160,0.9)'); g.addColorStop(1,'rgba(255,240,160,0)'); c.fillStyle=g; c.beginPath(); c.arc(xo-40,Y,46,0,7); c.fill();
    if(r.real&&show){ c.fillStyle='rgba(245,245,245,0.35)'; c.fillRect(xi+4,Y-190,14,380); } }
  else { c.fillStyle='rgba(200,40,40,0.3)'; c.beginPath(); c.moveTo(x0+24,Y-170); c.lineTo(W,Y-215); c.lineTo(W,Y+215); c.lineTo(x0+24,Y+170); c.closePath(); c.fill(); }
  // axis, F and 2F (C) marks
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([8,6]); c.beginPath(); c.moveTo(0,Y); c.lineTo(W,Y); c.stroke(); c.setLineDash([]);
  c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.ink;
  const marks=mir?[[x0-f*s,'F'],[x0-2*f*s,'C']]:[[x0-f*s,'F'],[x0+f*s,'F'],[x0-2*f*s,'2F'],[x0+2*f*s,'2F']];
  marks.forEach(([x,n])=>{ if(x>14&&x<946) c.fillRect(x-1.5,Y-7,3,14); });
  // the lens or mirror
  if(!mir){ c.fillStyle='rgba(120,200,255,0.3)'; c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.ellipse(x0,Y,13,140,0,0,7); c.fill(); c.stroke(); }
  else { c.strokeStyle=THEME.ink; c.lineWidth=5; c.beginPath(); c.moveTo(x0-16,Y-160); c.quadraticCurveTo(x0+16,Y,x0-16,Y+160); c.stroke(); c.lineWidth=2; for(let i=-7;i<=7;i++){ const y=Y+i*21; c.beginPath(); c.moveTo(x0+2-Math.abs(i)*1.3,y); c.lineTo(x0+14-Math.abs(i)*1.3,y-9); c.stroke(); } }
  // rays from the tip of the object: parallel → through F; through the centre (pole)
  const P=[xo,Y-ho], A1=[x0,Y-ho], O=[x0,Y], d1=mir?[-f*s,ho]:[f*s,ho], d2=[(x0-xo)*dir,ho], E1=ext(A1[0],A1[1],d1[0],d1[1]), E2=ext(O[0],O[1],d2[0],d2[1]);
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; [[P,A1,E1],[P,O,E2]].forEach(pts=>{ c.beginPath(); c.moveTo(...pts[0]); c.lineTo(...pts[1]); c.lineTo(...pts[2]); c.stroke(); });
  if(show&&!r.real){ c.setLineDash([6,6]); c.lineWidth=1.8; c.beginPath(); c.moveTo(...A1); c.lineTo(xi,Y-hi); c.moveTo(...O); c.lineTo(xi,Y-hi); c.stroke(); c.setLineDash([]); }
  if(ex.id==='headlight'){ c.strokeStyle='rgba(255,215,90,0.55)'; c.lineWidth=2; [-120,-60,60,120].forEach(h=>{ const M=[x0-Math.abs(h)*0.06,Y+h], sgn=r.real?1:-1, dd=r.inf||far?[-1,0]:[(xi-M[0])*sgn,(Y-M[1])*sgn], E=ext(M[0],M[1],dd[0],dd[1]);
      c.beginPath(); c.moveTo(xo,Y); c.lineTo(...M); c.lineTo(...E); c.stroke(); pulse(c,[[xo,Y],M,E],t+h/240,'rgba(255,225,120,0.9)'); });
    const g=c.createRadialGradient(xo,Y,2,xo,Y,30); g.addColorStop(0,'rgba(255,250,200,1)'); g.addColorStop(1,'rgba(255,230,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(xo,Y,30,0,7); c.fill(); }
  pulse(c,[P,A1,E1],t,THEME.gold); pulse(c,[P,O,E2],t+0.15,THEME.gold);
  // object and image
  arrow(c,xo,Y,xo,Y-ho,THEME.good,null,5);
  if(ho<30) label(c,tx('c.obj'),xo,Y+30,THEME.good,15); else label(c,tx('c.obj'),xo-12,Y-ho/2,THEME.good,15,'right');
  if(show){ if(!r.real) c.setLineDash([7,5]); arrow(c,xi,Y,xi,Y-hi,THEME.force,null,5); c.setLineDash([]);
    label(c,tx(r.real?'c.img':'c.vimg'),xi+14,Y-hi/2+(Math.abs(hi)<30?(hi>0?-26:26):0),THEME.force,15,'left'); }
  else if(far){ const xe=r.real===!mir?930:30; label(c,tx('c.far',{v:sg(k.vC,0)}),xe,Y+44,THEME.force,15,r.real===!mir?'right':'left'); }
  else { label(c,tx('c.beam'),mir?x0-330:x0+230,Y-ho-34,THEME.gold,16); }
  // F, 2F, C labels on top (below the axis where the object or image stands on the mark)
  c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.ink;
  marks.forEach(([x,n])=>{ if(x>14&&x<946) c.fillText(n,x,(Math.abs(x-xo)<18||(show&&Math.abs(x-xi)<18))?Y+(ho<30&&Math.abs(x-xo)<40?52:18):Y-18); });
  // distances
  const span=(a,b,y,txt,col)=>{ c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(a,y); c.lineTo(b,y); c.moveTo(a,y-7); c.lineTo(a,y+7); c.moveTo(b,y-7); c.lineTo(b,y+7); c.stroke(); label(c,txt,(a+b)/2,y,col,15); };
  span(xo,x0,Y+178,'u = '+sg(k.uC)+' cm',THEME.good);
  if(show) span(x0,clamp(xi,4,956),Y+212,'v = '+sg(k.vC,1)+' cm',THEME.force);
  readout(c,[mir?'1/v + 1/u = 1/f':'1/v − 1/u = 1/f','f = '+sg(k.fC)+' cm','u = '+sg(k.uC)+' cm',r.inf?'v = ∞':'v = '+sg(k.vC,2)+' cm',r.inf?'m: —':'m = '+sg(r.m,2)].concat(mir?[]:['P = '+sg(100/k.fC,2)+' D']),mir?16:W,16);
},
problems(p,r,ex){
  const k=cart(p,r,ex), F=fmt(p.f), D=fmt(p.u), qv=cvx(p);
  const cur=ex.id==='rearview'?{from:true,q:tx('q1x',{f:F,d:D}),steps:['1/v + 1/u = 1/f · u = −'+D+' cm · f = +'+F+' cm',`1/v = 1/f − 1/u = 1/${F} + 1/${D}`,`v = +${fmt(qv.v,2)} cm · m = −v/u = +${fmt(qv.m,2)}`],ans:'v = +'+fmt(qv.v,2)+' cm · m = +'+fmt(qv.m,2)+' ('+tx('n.ve')+', '+tx('n.small')+')'}:{from:true,q:tx(k.mir?'q1m':'q1l',{f:F,d:D}),
    steps:[tx(k.mir?'s1m':'s1l',{f:F,d:D}),k.mir?`1/v = 1/f − 1/u = −1/${F} + 1/${D}`:`1/v = 1/f + 1/u = 1/${F} − 1/${D}`,
      r.inf?tx('s1i'):`v = ${sg(k.vC,2)} cm`,...(r.inf?[]:[k.mir?`m = −v ÷ u = ${sg(r.m,2)}`:`m = v ÷ u = ${sg(k.vC,2)} ÷ (${sg(k.uC)}) = ${sg(r.m,2)}`])],
    ans:r.inf?tx('a.inf'):`v = ${sg(k.vC,2)} cm, m = ${sg(r.m,2)} (${nature(r)})`};
  const [f2,d2]=pick([[10,15],[10,30],[15,20],[20,30],[12,18],[10,20]]), v2=f2*d2/(d2-f2), m2=-v2/d2;
  const q2={q:tx('q2',{f:f2,d:d2}),steps:[tx('s1l',{f:f2,d:d2}),`1/v = 1/${f2} − 1/${d2} = ${d2-f2}/${f2*d2}`,`v = +${fmt(v2)} cm`,`m = v ÷ u = ${fmt(v2)} ÷ (−${d2}) = ${sg(m2,2)}`],ans:`v = +${fmt(v2)} cm, m = ${sg(m2,2)} (${tx('n.ri')})`};
  const [f3,d3]=pick([[10,5],[12,8],[15,10],[20,15],[10,6]]), v3=f3*d3/(d3-f3), m3=-v3/d3;
  const q3={q:tx('q3',{f:f3,d:d3}),steps:[tx('s1l',{f:f3,d:d3}),`1/v = 1/${f3} − 1/${d3} = −${f3-d3}/${f3*d3}`,`v = ${sg(v3)} cm`,`m = v ÷ u = ${sg(v3)} ÷ (−${d3}) = ${sg(m3,2)}`],ans:`v = ${sg(v3)} cm, m = ${sg(m3,2)} (${tx('n.ve')})`};
  const [f4,d4]=pick([[10,15],[15,30],[20,30],[10,30]]), v4=f4*d4/(f4-d4), m4=v4/d4;
  const q4={q:tx('q4',{f:f4,d:d4}),steps:[tx('s1m',{f:f4,d:d4}),`1/v = 1/f − 1/u = −1/${f4} + 1/${d4} = −${d4-f4}/${f4*d4}`,`v = ${sg(v4)} cm`,`m = −v ÷ u = ${sg(m4,2)}`],ans:`v = ${sg(v4)} cm, m = ${sg(m4,2)} (${tx('n.ri')})`};
  const [n5,R5,pl]=pick([[1.5,20,0],[1.5,30,0],[1.5,10,1],[1.5,15,1],[1.6,30,0],[1.6,12,1]]), f5=pl?R5/(n5-1):R5/(2*(n5-1));
  const q5={q:tx(pl?'q5p':'q5',{n:n5,R:R5}),steps:['1/f = (n − 1)(1/R₁ − 1/R₂)',pl?`1/f = (${n5} − 1)(1/${R5} − 1/∞) = ${fmt(n5-1,2)}/${R5}`:`1/f = (${n5} − 1)(1/${R5} + 1/${R5}) = ${fmt(2*(n5-1),2)}/${R5}`,`f = ${sg(f5,2)} cm`],ans:`f = ${sg(f5,2)} cm`};
  const [a6,b6]=pick([[20,-40],[25,-50],[10,-20],[20,20],[50,-25],[40,10]]), P6=100/a6+100/b6, F6=100/P6;
  const q6={q:tx('q6',{a:sg(a6),b:sg(b6)}),steps:['P = 1/f = 100 ÷ f (cm)',`P = ${sg(100/a6,2)} D + (${sg(100/b6,2)} D) = ${sg(P6,2)} D`,`f = 100 ÷ P = ${sg(F6,2)} cm`],ans:`P = ${sg(P6,2)} D, f = ${sg(F6,2)} cm`};
  const [R7,d7,v7]=pick([[10,30,90],[20,60,180],[5,20,30],[10,60,45],[6,24,36]]);
  const q7={q:tx('q7',{R:R7,d:d7}),steps:['n₂/v − n₁/u = (n₂ − n₁)/R',`1.5/v − 1/(−${d7}) = 0.5/${R7}`,`1.5/v = ${fmt(0.5/R7,4)} − ${fmt(1/d7,4)} → v = +${v7} cm`],ans:`v = +${v7} cm (${tx('n.ri')})`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const K=x.KW, items=[]; let m;
  const re=/(\d+(?:\.\d+)?)\s*(cm|सेमी|सें\.?मी|సెం\.?మీ|సెంటీమీటర్|செ\.?மீ|சென்டிமீட்டர்|ಸೆಂ\.?ಮೀ|ಸೆಂಟಿಮೀಟರ್|centímetro)/g;
  while((m=re.exec(q))){ const v=+m[1]; items.push({v,at:m.index}); const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; }
  x.byKind('length').forEach(n=>items.push({v:n.v*n.f*100,at:n.at+1}));
  if(!items.length) return; items.sort((a,b)=>a.at-b.at);
  const fp=[]; (K.foc||[]).forEach(w=>{ let i=q.indexOf(w); while(i>=0){ fp.push(i); i=q.indexOf(w,i+1); } });
  let fi=-1; if(fp.length){ let best=1e9; items.forEach((it,i)=>{ const dd=Math.min(...fp.map(a=>Math.abs(a-it.at))); if(dd<best){ best=dd; fi=i; } }); }
  if(fi>=0) setP('f',items[fi].v,tx('und.f',{f:fmt(items[fi].v)}));
  const rest=items.filter((it,i)=>i!==fi); if(rest[0]) setP('u',rest[0].v,tx('und.u',{u:fmt(rest[0].v)}));
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","magnifying glass with focal length 10 cm held 6 cm from an ant","magnifier",{"f":10,"u":6}],
  ["en","camera lens f = 5 cm, a person 1 m away","camera",{"f":5,"u":100}],
  ["en","projector lens of focal length 10 cm with the slide 10.5 cm away","projector",{"f":10,"u":10.5}],
  ["en","car headlight: concave mirror of focal length 8 cm, bulb 8 cm from the mirror","headlight",{"f":8,"u":8}],
  ["en","now the object is 10 cm from the mirror","headlight",{"f":8,"u":10}],
  ["en","rear-view convex mirror of focal length 60 cm, a car 400 cm behind","rearview",{"f":60,"u":400}],
  ["es","retrovisor: espejo convexo de distancia focal 60 cm, un coche a 400 cm","rearview",{"f":60,"u":400}],
  ["hi","पीछे देखने का उत्तल दर्पण, फोकस दूरी 60 cm, कार 400 cm पीछे","rearview",{"f":60,"u":400}],
  ["te","వెనుక చూసే కుంభాకార దర్పణం, నాభ్యంతరం 60 cm, కారు 400 cm వెనుక","rearview",{"f":60,"u":400}],
  ["ta","பின்னோக்கும் குவி ஆடி, குவியத் தொலைவு 60 cm, கார் 400 cm பின்னால்","rearview",{"f":60,"u":400}],
  ["kn","ಹಿಂದೆ ನೋಡುವ ಪೀನ ದರ್ಪಣ, ನಾಭಿದೂರ 60 cm, ಕಾರು 400 cm ಹಿಂದೆ","rearview",{"f":60,"u":400}],
  ["es","lupa de distancia focal 10 cm a 6 cm de una hormiga","magnifier",{"f":10,"u":6}],
  ["es","faro de coche: espejo cóncavo de distancia focal 8 cm, bombilla a 8 cm","headlight",{"f":8,"u":8}],
  ["hi","आवर्धक लेंस, फोकस दूरी 10 सेमी, चींटी 6 सेमी दूर","magnifier",{"f":10,"u":6}],
  ["hi","कैमरा लेंस की फोकस दूरी 5 सेमी, व्यक्ति 1 मीटर दूर","camera",{"f":5,"u":100}],
  ["te","ప్రొజెక్టర్ కటకం నాభ్యంతరం 10 సెం.మీ, స్లయిడ్ 10.5 సెం.మీ దూరంలో","projector",{"f":10,"u":10.5}],
  ["te","భూతద్దం నాభ్యంతరం 10 సెం.మీ, చీమ 6 సెం.మీ దూరంలో","magnifier",{"f":10,"u":6}],
  ["ta","கார் முகப்பு விளக்கு குழி ஆடி, குவியத் தொலைவு 8 செ.மீ, பல்பு 8 செ.மீ தொலைவில்","headlight",{"f":8,"u":8}],
  ["ta","புரொஜெக்டர் லென்ஸ் குவியத் தொலைவு 10 செ.மீ, ஸ்லைடு 10.5 செ.மீ தொலைவில்","projector",{"f":10,"u":10.5}],
  ["kn","ಕ್ಯಾಮೆರಾ ಮಸೂರದ ಸಂಗಮ ದೂರ 5 ಸೆಂ.ಮೀ, ವ್ಯಕ್ತಿ 1 ಮೀಟರ್ ದೂರ","camera",{"f":5,"u":100}],
  ["kn","ಭೂತಗನ್ನಡಿ ಸಂಗಮ ದೂರ 10 ಸೆಂ.ಮೀ, ಇರುವೆ 6 ಸೆಂ.ಮೀ ದೂರ","magnifier",{"f":10,"u":6}]
],
// every string, by language; keys are written without the "lens." prefix
i18n:{
 en:{
  "sw.ex.magnifier":"You hold a magnifying glass (a convex lens, thicker in the middle) {u} cm from a small object. Its focal length is {f} cm.","sw.ex.camera":"A camera lens with a focal length of {f} cm looks at a person {u} cm away.","sw.ex.projector":"A projector lens (focal length {f} cm) has the slide {u} cm behind it, and throws the picture onto a far screen.","sw.ex.headlight":"A car headlight has a curved-in (concave) mirror with a focal length of {f} cm. The bulb sits {u} cm in front of it.","sw.ex.rearview":"A car's wing mirror bulges out (a <b>convex</b> mirror), focal length {f} cm. A car behind is {u} cm away.","sw.rv1":"A mirror that bulges out spreads light apart, so it always shows an image that is the right way up and <b>smaller</b>, and it seems to be behind the mirror.","sw.rv2":"Here the image seems {v} cm behind the mirror. Its size is {v} ÷ {u} {eq} <b>{m}</b> times the real car: smaller.","sw.rv3":"That is why a small mirror can show a wide road behind you, but cars look farther away than they really are.","sw.rvTry":"Try it: move the object distance slider: the image stays upright and small, wherever the car is.","sw.focusMir":"A curved-in mirror reflects light to a point called the <b>focus</b> (F), {f} cm away: the focal length. Where the object stands compared with F decides the picture (the <b>image</b>).","sw.focusLens":"A convex lens bends light to a point called the <b>focus</b> (F), {f} cm away: the focal length. Where the object stands compared with F decides the picture (the <b>image</b>).","sw.inf":"The object is exactly at F ({u} cm = {f} cm). The light leaves as a <b>parallel beam</b> and never meets again, so no image forms.","sw.infMir":"That is just what a headlight wants: a straight, strong beam down the road.","sw.infLens":"Move it a little closer and you get a magnified image; a little farther and the image forms far away.","sw.inside":"The object is <b>inside</b> F ({u} cm is less than {f} cm). The light spreads out, so you see a <b>virtual</b> image (one you cannot catch on a screen), the right way up.","sw.outside":"The object is <b>outside</b> F ({u} cm is more than {f} cm). The light meets again and makes a <b>real</b> image (one you can catch on a screen), upside down.","sw.img.front":"The image is {v} cm in front of the mirror.","sw.img.other":"The image is {v} cm on the other side of the lens.","sw.img.behind":"The image is {v} cm behind the mirror.","sw.img.same":"The image is {v} cm on the same side as the object.","sw.size":"Its size is {v} ÷ {u} {eq} <b>{M}</b> times the object: {sz}.","sw.bigger":"bigger","sw.smaller":"smaller","sw.same":"the same size","sw.try":"Try it: slide the object distance slider closer to F and watch the image grow and move.",
  "name":"Lenses & Mirrors",
  "ex.rearview":"🚗 Rear-view convex mirror","w.convex":"convex mirror","v.R":"radius of curvature","x1":"The car is {u} cm in front of a convex mirror with f = {f} cm. The image is {v} cm behind the mirror and m = +{m}: virtual, upright and smaller.","x2":"A convex mirror always gives a virtual, upright, smaller image, wherever the object is. So it shows a wide field of view in a small mirror; cars behind look smaller and farther than they really are.","t4.rearview":"Convex mirrors are used as rear-view (wing) mirrors, at sharp road bends and in shops and ATMs as security mirrors, because they show a wide area.","tm":"Mirror words: the pole P is the centre of the mirror's surface; the centre of curvature C is the centre of the sphere it is cut from, and the radius of curvature is R = PC. The principal focus F lies halfway between P and C, so R = 2f: here f = {f} cm, R = {R} cm.","x3":"Ask: a plane mirror, a concave mirror and a convex mirror: which one can show a whole bus behind you in a mirror the size of your hand?","q1x":"On the board: a car is {d} cm in front of a convex rear-view mirror of focal length {f} cm. Where is the image, and what is the magnification?","c.car":"car behind",
  "fsub":"m = v/u · mirror: 1/v + 1/u = 1/f, m = −v/u · distances from the lens or mirror, u is negative",
  "idea":"A convex lens or a concave mirror bends light to a focus. Where the object stands, compared with F, decides where the image forms and how big it is.",
  "p.f":"focal length f","p.u":"object distance",
  "ex.magnifier":"🔍 Magnifying glass","ex.camera":"📷 Camera focusing","ex.projector":"📽️ Projector","ex.headlight":"🚗 Headlight reflector",
  "w.lens":"convex lens","w.mirror":"concave mirror",
  "v.dev":"device","v.f":"focal length","v.u":"object distance","v.v":"image distance","v.m":"magnification","v.nat":"image",
  "n.ri":"real and inverted","n.ve":"virtual and upright","n.big":"magnified","n.small":"diminished","n.same":"same size","n.inf":"at infinity: the light leaves as a parallel beam",
  "t1l":"Lens formula 1/v − 1/u = 1/f, with u = {u} cm and f = {f} cm, gives v = {v} cm.",
  "t1m":"Mirror formula 1/v + 1/u = 1/f, with u = {u} cm and f = {f} cm, gives v = {v} cm.",
  "t1i":"The object is at the focus (distance = f = {f} cm): the rays leave parallel, so the image is at infinity.",
  "t2":"Magnification m = {m}: the image is {nat}. A minus sign means upside down.",
  "t2i":"Move the object a little: inside F the light spreads out, outside F it meets again far away.",
  "t3":"Ask: slide the object closer and closer to F. What happens to the image? (It moves away and grows; at F it goes to infinity.)",
  "t4.magnifier":"A magnifying glass is used with the object inside F: you see a virtual, upright, bigger image on the same side as the object.",
  "t4.camera":"A camera makes a small, real, upside-down image on its sensor and focuses by moving the lens. Your eye focuses by changing the shape of its lens.",
  "t4.projector":"The slide sits just outside F, upside down, so a big real picture forms on the far screen. Move the slide a little and the screen must move a lot.",
  "t4.headlight":"The bulb sits at the focus of a concave mirror, so the reflected light leaves as a parallel beam. Torches use the same idea.",
  "c.obj":"object","c.img":"image","c.vimg":"virtual image","c.beam":"parallel beam","c.far":"image far away: v = {v} cm",
  "q1l":"On the board: a convex lens with f = {f} cm and an object {d} cm in front of it. Find the image distance v and the magnification m.",
  "q1m":"On the board: a concave mirror with focal length {f} cm and an object {d} cm in front of it. Find the image distance v and the magnification m.",
  "q2":"A convex lens has a focal length of {f} cm. An object stands {d} cm in front of it. Find where the image forms and its magnification.",
  "q3":"A magnifying glass has a focal length of {f} cm. You hold it {d} cm above a stamp. Find v and the magnification.",
  "q4":"A concave mirror has a focal length of {f} cm. A candle stands {d} cm in front of it. Find v and m.",
  "s1l":"Signs: u = −{d} cm, f = +{f} cm","s1m":"Signs: u = −{d} cm, f = −{f} cm","s1i":"1/v = 0, so v is infinite",
  "a.inf":"the image is at infinity (a parallel beam)",
  "und.f":"focal length = {f} cm","und.u":"object distance = {u} cm",
  "v.P":"power",
  "t5":"Lens-maker's formula: 1/f = (n − 1)(1/R₁ − 1/R₂). A glass lens (n = 1.5) with two equal curved faces has f = R, so this f = {f} cm lens needs faces of radius R = {R} cm. Flatter faces or a glass with smaller n give a longer f.",
  "t6":"Power of a lens: P = 1/f with f in metres, measured in dioptres (D). This lens has P = {P} D. Thin lenses in contact add their powers, P = P₁ + P₂, so two of these together have f = {f2} cm. Opticians add powers like this when they test eyes.",
  "t7":"Refraction at one curved surface (n₁ → n₂): n₂/v − n₁/u = (n₂ − n₁)/R. A lens is two such surfaces one after the other; putting both together gives the lens-maker's formula.",
  "q5":"A thin double-convex lens is made of glass with n = {n}. Both faces have radius of curvature {R} cm. Find its focal length.",
  "q5p":"A plano-convex lens is made of glass with n = {n}. The curved face has radius {R} cm and the other face is flat. Find its focal length.",
  "q6":"Two thin lenses of focal lengths {a} cm and {b} cm are placed in contact. Find the power and focal length of the combination.",
  "q7":"A point object in air is {d} cm in front of the convex surface of a long glass rod (n = 1.5, R = +{R} cm). Where is the image formed inside the glass?"
 },
 es:{
  "sw.ex.magnifier":"Sostienes una lupa (una lente convexa, más gruesa en el centro) a {u} cm de un objeto pequeño. Su distancia focal es {f} cm.","sw.ex.camera":"La lente de una cámara, con distancia focal de {f} cm, mira a una persona a {u} cm.","sw.ex.projector":"La lente de un proyector (distancia focal {f} cm) tiene la diapositiva {u} cm detrás y lanza la imagen a una pantalla lejana.","sw.ex.headlight":"El faro de un coche tiene un espejo curvado hacia dentro (cóncavo) con distancia focal de {f} cm. La bombilla está {u} cm delante de él.","sw.ex.rearview":"El retrovisor lateral de un coche está abombado hacia fuera (un espejo <b>convexo</b>), distancia focal {f} cm. Un coche detrás está a {u} cm.","sw.rv1":"Un espejo abombado hacia fuera separa la luz, así que siempre muestra una imagen derecha y <b>más pequeña</b>, que parece estar detrás del espejo.","sw.rv2":"Aquí la imagen parece estar {v} cm detrás del espejo. Su tamaño es {v} ÷ {u} {eq} <b>{m}</b> veces el coche real: más pequeña.","sw.rv3":"Por eso un espejo pequeño puede mostrar una carretera ancha detrás de ti, pero los coches parecen más lejos de lo que están.","sw.rvTry":"Pruébalo: mueve el control de distancia del objeto: la imagen sigue derecha y pequeña, esté donde esté el coche.","sw.focusMir":"Un espejo curvado hacia dentro refleja la luz hacia un punto llamado <b>foco</b> (F), a {f} cm: la distancia focal. Dónde está el objeto respecto de F decide la imagen (la <b>imagen</b> que se forma).","sw.focusLens":"Una lente convexa desvía la luz hacia un punto llamado <b>foco</b> (F), a {f} cm: la distancia focal. Dónde está el objeto respecto de F decide la imagen (la <b>imagen</b> que se forma).","sw.inf":"El objeto está justo en F ({u} cm = {f} cm). La luz sale como un <b>haz paralelo</b> y nunca vuelve a juntarse, así que no se forma imagen.","sw.infMir":"Eso es justo lo que quiere un faro: un haz recto y fuerte por la carretera.","sw.infLens":"Acércalo un poco y obtienes una imagen aumentada; aléjalo un poco y la imagen se forma muy lejos.","sw.inside":"El objeto está <b>dentro</b> de F ({u} cm es menos que {f} cm). La luz se abre, así que ves una imagen <b>virtual</b> (que no se puede recoger en una pantalla), derecha.","sw.outside":"El objeto está <b>fuera</b> de F ({u} cm es más que {f} cm). La luz vuelve a juntarse y forma una imagen <b>real</b> (que se puede recoger en una pantalla), al revés.","sw.img.front":"La imagen está {v} cm delante del espejo.","sw.img.other":"La imagen está {v} cm al otro lado de la lente.","sw.img.behind":"La imagen está {v} cm detrás del espejo.","sw.img.same":"La imagen está {v} cm del mismo lado que el objeto.","sw.size":"Su tamaño es {v} ÷ {u} {eq} <b>{M}</b> veces el objeto: {sz}.","sw.bigger":"más grande","sw.smaller":"más pequeña","sw.same":"del mismo tamaño","sw.try":"Pruébalo: acerca el control de distancia del objeto a F y mira cómo la imagen crece y se mueve.",
  "name":"Lentes y espejos",
  "ex.rearview":"🚗 Retrovisor convexo","w.convex":"espejo convexo","v.R":"radio de curvatura","x1":"El coche está a {u} cm delante de un espejo convexo con f = {f} cm. La imagen está {v} cm detrás del espejo y m = +{m}: virtual, derecha y más pequeña.","x2":"Un espejo convexo siempre da una imagen virtual, derecha y más pequeña, esté donde esté el objeto. Así muestra un campo de visión amplio en un espejo pequeño; los coches de atrás parecen más pequeños y lejanos de lo que están.","t4.rearview":"Los espejos convexos se usan como retrovisores laterales, en curvas cerradas de carretera y en tiendas y cajeros como espejos de seguridad, porque muestran una zona amplia.","tm":"Palabras del espejo: el polo P es el centro de la superficie del espejo; el centro de curvatura C es el centro de la esfera de la que se corta, y el radio de curvatura es R = PC. El foco principal F está a mitad de camino entre P y C, así que R = 2f: aquí f = {f} cm, R = {R} cm.","x3":"Pregunta: espejo plano, cóncavo o convexo: ¿cuál puede mostrar un autobús entero detrás de ti en un espejo del tamaño de tu mano?","q1x":"En la pizarra: un coche está a {d} cm delante de un retrovisor convexo de distancia focal {f} cm. ¿Dónde está la imagen y cuál es el aumento?","c.car":"coche detrás",
  "fsub":"m = v/u · espejo: 1/v + 1/u = 1/f, m = −v/u · distancias medidas desde la lente o el espejo, u es negativa",
  "idea":"Una lente convergente o un espejo cóncavo desvía la luz hacia un foco. La posición del objeto respecto de F decide dónde se forma la imagen y de qué tamaño.",
  "p.f":"distancia focal f","p.u":"distancia del objeto",
  "ex.magnifier":"🔍 Lupa","ex.camera":"📷 Enfoque de una cámara","ex.projector":"📽️ Proyector","ex.headlight":"🚗 Reflector del faro",
  "w.lens":"lente convexa","w.mirror":"espejo cóncavo",
  "v.dev":"dispositivo","v.f":"distancia focal","v.u":"distancia del objeto","v.v":"distancia de la imagen","v.m":"aumento","v.nat":"imagen",
  "n.ri":"real e invertida","n.ve":"virtual y derecha","n.big":"aumentada","n.small":"reducida","n.same":"del mismo tamaño","n.inf":"en el infinito: la luz sale como un haz paralelo",
  "t1l":"La ecuación de la lente 1/v − 1/u = 1/f, con u = {u} cm y f = {f} cm, da v = {v} cm.",
  "t1m":"La ecuación del espejo 1/v + 1/u = 1/f, con u = {u} cm y f = {f} cm, da v = {v} cm.",
  "t1i":"El objeto está en el foco (distancia = f = {f} cm): los rayos salen paralelos, así que la imagen está en el infinito.",
  "t2":"Aumento m = {m}: la imagen es {nat}. Un signo menos significa invertida.",
  "t2i":"Mueve un poco el objeto: dentro de F la luz se abre, fuera de F vuelve a juntarse muy lejos.",
  "t3":"Pregunta: acerca el objeto cada vez más a F. ¿Qué le pasa a la imagen? (Se aleja y crece; en F se va al infinito.)",
  "t4.magnifier":"La lupa se usa con el objeto dentro de F: ves una imagen virtual, derecha y más grande, del mismo lado que el objeto.",
  "t4.camera":"Una cámara forma una imagen real, pequeña e invertida en su sensor y enfoca moviendo la lente. Tu ojo enfoca cambiando la forma de su cristalino.",
  "t4.projector":"La diapositiva está justo fuera de F, al revés, y en la pantalla lejana se forma una imagen real grande. Si la diapositiva se mueve un poco, la pantalla debe moverse mucho.",
  "t4.headlight":"La bombilla está en el foco de un espejo cóncavo, así que la luz reflejada sale como un haz paralelo. Las linternas usan la misma idea.",
  "c.obj":"objeto","c.img":"imagen","c.vimg":"imagen virtual","c.beam":"haz paralelo","c.far":"imagen muy lejos: v = {v} cm",
  "q1l":"En la pizarra: una lente convexa con f = {f} cm y un objeto a {d} cm delante. Halla la distancia de la imagen v y el aumento m.",
  "q1m":"En la pizarra: un espejo cóncavo de distancia focal {f} cm y un objeto a {d} cm delante. Halla la distancia de la imagen v y el aumento m.",
  "q2":"Una lente convexa tiene distancia focal {f} cm. Un objeto está a {d} cm delante. Halla dónde se forma la imagen y su aumento.",
  "q3":"Una lupa tiene distancia focal {f} cm. La sostienes a {d} cm sobre un sello. Halla v y el aumento.",
  "q4":"Un espejo cóncavo tiene distancia focal {f} cm. Una vela está a {d} cm delante. Halla v y m.",
  "s1l":"Signos: u = −{d} cm, f = +{f} cm","s1m":"Signos: u = −{d} cm, f = −{f} cm","s1i":"1/v = 0, así que v es infinita",
  "a.inf":"la imagen está en el infinito (un haz paralelo)",
  "und.f":"distancia focal = {f} cm","und.u":"distancia del objeto = {u} cm",
  "v.P":"potencia",
  "t5":"Fórmula del fabricante de lentes: 1/f = (n − 1)(1/R₁ − 1/R₂). Una lente de vidrio (n = 1.5) con dos caras curvas iguales tiene f = R, así que esta lente de f = {f} cm necesita caras de radio R = {R} cm. Caras más planas o un vidrio con menor n dan una f mayor.",
  "t6":"Potencia de una lente: P = 1/f con f en metros, medida en dioptrías (D). Esta lente tiene P = {P} D. Las lentes delgadas en contacto suman sus potencias, P = P₁ + P₂: dos de estas juntas tienen f = {f2} cm. Los ópticos suman potencias así al graduar la vista.",
  "t7":"Refracción en una superficie curva (n₁ → n₂): n₂/v − n₁/u = (n₂ − n₁)/R. Una lente son dos superficies así, una tras otra; juntándolas sale la fórmula del fabricante de lentes.",
  "q5":"Una lente delgada biconvexa es de vidrio con n = {n}. Sus dos caras tienen radio de curvatura {R} cm. Halla su distancia focal.",
  "q5p":"Una lente plano-convexa es de vidrio con n = {n}. La cara curva tiene radio {R} cm y la otra es plana. Halla su distancia focal.",
  "q6":"Dos lentes delgadas de distancias focales {a} cm y {b} cm se colocan en contacto. Halla la potencia y la distancia focal del conjunto.",
  "q7":"Un objeto puntual en el aire está a {d} cm delante de la cara convexa de una varilla larga de vidrio (n = 1.5, R = +{R} cm). ¿Dónde se forma la imagen dentro del vidrio?"
 },
 hi:{
  "sw.ex.magnifier":"आप एक आवर्धक लेंस (उत्तल लेंस, बीच में मोटा) किसी छोटी वस्तु से {u} cm दूर पकड़ते हैं। इसकी फोकस दूरी {f} cm है।","sw.ex.camera":"{f} cm फोकस दूरी वाला कैमरे का लेंस {u} cm दूर खड़े एक व्यक्ति को देखता है।","sw.ex.projector":"प्रोजेक्टर के लेंस (फोकस दूरी {f} cm) के {u} cm पीछे स्लाइड है, और वह चित्र को दूर के पर्दे पर डालता है।","sw.ex.headlight":"कार की हेडलाइट में अंदर की ओर मुड़ा (अवतल) दर्पण है जिसकी फोकस दूरी {f} cm है। बल्ब उसके {u} cm सामने है।","sw.ex.rearview":"कार का बगल वाला दर्पण बाहर की ओर उभरा (<b>उत्तल</b> दर्पण) है, फोकस दूरी {f} cm। पीछे की एक कार {u} cm दूर है।","sw.rv1":"बाहर की ओर उभरा दर्पण प्रकाश को फैला देता है, इसलिए वह हमेशा सीधा और <b>छोटा</b> प्रतिबिंब दिखाता है, जो दर्पण के पीछे लगता है।","sw.rv2":"यहाँ प्रतिबिंब दर्पण के {v} cm पीछे लगता है। उसका आकार {v} ÷ {u} {eq} <b>{m}</b> गुना असली कार है: छोटा।","sw.rv3":"इसीलिए छोटा दर्पण पीछे की चौड़ी सड़क दिखा सकता है, पर कारें असल से ज़्यादा दूर लगती हैं।","sw.rvTry":"करके देखिए: बिंब की दूरी का स्लाइडर खिसकाइए: कार कहीं भी हो, प्रतिबिंब सीधा और छोटा रहता है।","sw.focusMir":"अंदर की ओर मुड़ा दर्पण प्रकाश को एक बिंदु पर परावर्तित करता है जिसे <b>फोकस</b> (F) कहते हैं, {f} cm दूर: यही फोकस दूरी है। वस्तु F की तुलना में कहाँ है, यही तय करता है कि चित्र (<b>प्रतिबिंब</b>) कैसा बनेगा।","sw.focusLens":"उत्तल लेंस प्रकाश को एक बिंदु पर मोड़ता है जिसे <b>फोकस</b> (F) कहते हैं, {f} cm दूर: यही फोकस दूरी है। वस्तु F की तुलना में कहाँ है, यही तय करता है कि चित्र (<b>प्रतिबिंब</b>) कैसा बनेगा।","sw.inf":"वस्तु ठीक F पर है ({u} cm = {f} cm)। प्रकाश <b>समांतर किरण-पुंज</b> बनकर निकलता है और फिर कभी नहीं मिलता, इसलिए कोई प्रतिबिंब नहीं बनता।","sw.infMir":"हेडलाइट को यही चाहिए: सड़क पर सीधी, तेज़ रोशनी।","sw.infLens":"इसे थोड़ा पास लाइए तो बड़ा प्रतिबिंब मिलता है; थोड़ा दूर ले जाइए तो प्रतिबिंब बहुत दूर बनता है।","sw.inside":"वस्तु F के <b>अंदर</b> है ({u} cm, {f} cm से कम है)। प्रकाश फैल जाता है, इसलिए आपको सीधा <b>आभासी</b> प्रतिबिंब (जिसे पर्दे पर नहीं पकड़ सकते) दिखता है।","sw.outside":"वस्तु F के <b>बाहर</b> है ({u} cm, {f} cm से ज़्यादा है)। प्रकाश फिर से मिलता है और उल्टा <b>वास्तविक</b> प्रतिबिंब (जिसे पर्दे पर पकड़ सकते हैं) बनाता है।","sw.img.front":"प्रतिबिंब दर्पण के {v} cm सामने है।","sw.img.other":"प्रतिबिंब लेंस के दूसरी ओर {v} cm पर है।","sw.img.behind":"प्रतिबिंब दर्पण के {v} cm पीछे है।","sw.img.same":"प्रतिबिंब वस्तु की ही ओर {v} cm पर है।","sw.size":"उसका आकार {v} ÷ {u} {eq} <b>{M}</b> गुना वस्तु है: {sz}।","sw.bigger":"बड़ा","sw.smaller":"छोटा","sw.same":"उतना ही बड़ा","sw.try":"करके देखिए: बिंब की दूरी का स्लाइडर F के पास लाइए और प्रतिबिंब को बढ़ते और खिसकते देखिए।",
  "name":"लेंस और दर्पण",
  "ex.rearview":"🚗 पीछे देखने का उत्तल दर्पण","w.convex":"उत्तल दर्पण","v.R":"वक्रता त्रिज्या","x1":"कार उत्तल दर्पण (f = {f} cm) के सामने {u} cm पर है। प्रतिबिंब दर्पण के पीछे {v} cm पर है और m = +{m}: आभासी, सीधा और छोटा।","x2":"उत्तल दर्पण वस्तु कहीं भी हो, हमेशा आभासी, सीधा और छोटा प्रतिबिंब बनाता है। इसलिए छोटे दर्पण में बड़ा दृष्टि-क्षेत्र दिखता है; पीछे की कारें असल से छोटी और दूर दिखती हैं।","t4.rearview":"उत्तल दर्पण वाहनों में पीछे देखने वाले दर्पण के रूप में, सड़क के तीखे मोड़ों पर और दुकानों व एटीएम में सुरक्षा दर्पण के रूप में लगते हैं, क्योंकि वे बड़ा क्षेत्र दिखाते हैं।","tm":"दर्पण के पद: ध्रुव P दर्पण की सतह का मध्य बिंदु है; वक्रता केंद्र C उस गोले का केंद्र है जिससे दर्पण कटा है, और वक्रता त्रिज्या R = PC है। मुख्य फोकस F, P और C के ठीक बीच में है, इसलिए R = 2f: यहाँ f = {f} cm, R = {R} cm।","x3":"पूछिए: समतल, अवतल और उत्तल दर्पण में से कौन-सा हथेली जितने छोटे दर्पण में पीछे की पूरी बस दिखा सकता है?","q1x":"बोर्ड पर: एक कार {f} cm फोकस दूरी वाले उत्तल दर्पण के सामने {d} cm पर है। प्रतिबिंब कहाँ बनेगा और आवर्धन कितना है?","c.car":"पीछे की कार",
  "fsub":"m = v/u · दर्पण: 1/v + 1/u = 1/f, m = −v/u · दूरियाँ लेंस या दर्पण से मापी जाती हैं, u ऋणात्मक है",
  "idea":"उत्तल लेंस या अवतल दर्पण प्रकाश को एक फोकस पर मोड़ता है। बिंब F की तुलना में कहाँ रखा है, यही तय करता है कि प्रतिबिंब कहाँ और कितना बड़ा बनेगा।",
  "p.f":"फोकस दूरी f","p.u":"बिंब की दूरी",
  "ex.magnifier":"🔍 आवर्धक लेंस","ex.camera":"📷 कैमरे का फोकस","ex.projector":"📽️ प्रोजेक्टर","ex.headlight":"🚗 हेडलाइट का परावर्तक",
  "w.lens":"उत्तल लेंस","w.mirror":"अवतल दर्पण",
  "v.dev":"उपकरण","v.f":"फोकस दूरी","v.u":"बिंब की दूरी","v.v":"प्रतिबिंब की दूरी","v.m":"आवर्धन","v.nat":"प्रतिबिंब",
  "n.ri":"वास्तविक और उल्टा","n.ve":"आभासी और सीधा","n.big":"आवर्धित","n.small":"छोटा","n.same":"समान आकार का","n.inf":"अनंत पर: प्रकाश समांतर किरण-पुंज के रूप में निकलता है",
  "t1l":"लेंस सूत्र 1/v − 1/u = 1/f में u = {u} cm और f = {f} cm रखने पर v = {v} cm मिलता है।",
  "t1m":"दर्पण सूत्र 1/v + 1/u = 1/f में u = {u} cm और f = {f} cm रखने पर v = {v} cm मिलता है।",
  "t1i":"बिंब फोकस पर है (दूरी = f = {f} cm): किरणें समांतर निकलती हैं, इसलिए प्रतिबिंब अनंत पर बनता है।",
  "t2":"आवर्धन m = {m}: प्रतिबिंब {nat} है। ऋण चिह्न का अर्थ है उल्टा।",
  "t2i":"बिंब को थोड़ा खिसकाइए: F के भीतर प्रकाश फैल जाता है, F के बाहर वह बहुत दूर फिर मिलता है।",
  "t3":"पूछिए: बिंब को F के और पास लाते जाएँ तो प्रतिबिंब का क्या होगा? (वह दूर जाता है और बड़ा होता है; F पर वह अनंत पर चला जाता है।)",
  "t4.magnifier":"आवर्धक लेंस में बिंब F के भीतर रखते हैं: बिंब की ओर ही आभासी, सीधा और बड़ा प्रतिबिंब दिखता है।",
  "t4.camera":"कैमरा अपने संवेदक पर छोटा, वास्तविक, उल्टा प्रतिबिंब बनाता है और लेंस को खिसकाकर फोकस करता है। हमारी आँख अपने लेंस का आकार बदलकर फोकस करती है।",
  "t4.projector":"स्लाइड F के ठीक बाहर उल्टी रखी जाती है, इसलिए दूर के पर्दे पर बड़ा वास्तविक चित्र बनता है। स्लाइड थोड़ी खिसके तो पर्दे को बहुत खिसकाना पड़ता है।",
  "t4.headlight":"बल्ब अवतल दर्पण के फोकस पर रहता है, इसलिए परावर्तित प्रकाश समांतर किरण-पुंज बनकर निकलता है। टॉर्च में भी यही उपाय है।",
  "c.obj":"बिंब","c.img":"प्रतिबिंब","c.vimg":"आभासी प्रतिबिंब","c.beam":"समांतर किरण-पुंज","c.far":"प्रतिबिंब बहुत दूर: v = {v} cm",
  "q1l":"बोर्ड पर: f = {f} cm वाला उत्तल लेंस, उसके सामने {d} cm पर एक बिंब। प्रतिबिंब की दूरी v और आवर्धन m ज्ञात कीजिए।",
  "q1m":"बोर्ड पर: {f} cm फोकस दूरी वाला अवतल दर्पण, उसके सामने {d} cm पर एक बिंब। प्रतिबिंब की दूरी v और आवर्धन m ज्ञात कीजिए।",
  "q2":"एक उत्तल लेंस की फोकस दूरी {f} cm है। उसके सामने {d} cm पर एक बिंब है। प्रतिबिंब कहाँ बनेगा और उसका आवर्धन कितना है?",
  "q3":"एक आवर्धक लेंस की फोकस दूरी {f} cm है। आप उसे डाक टिकट से {d} cm ऊपर रखते हैं। v और आवर्धन ज्ञात कीजिए।",
  "q4":"एक अवतल दर्पण की फोकस दूरी {f} cm है। उसके सामने {d} cm पर एक मोमबत्ती है। v और m ज्ञात कीजिए।",
  "s1l":"चिह्न: u = −{d} cm, f = +{f} cm","s1m":"चिह्न: u = −{d} cm, f = −{f} cm","s1i":"1/v = 0, इसलिए v अनंत है",
  "a.inf":"प्रतिबिंब अनंत पर है (समांतर किरण-पुंज)",
  "und.f":"फोकस दूरी = {f} cm","und.u":"बिंब की दूरी = {u} cm",
  "v.P":"क्षमता",
  "t5":"लेंस-निर्माता सूत्र: 1/f = (n − 1)(1/R₁ − 1/R₂)। काँच (n = 1.5) के दोनों ओर बराबर वक्र तलों वाले लेंस में f = R होता है, इसलिए f = {f} cm वाले इस लेंस के तलों की वक्रता त्रिज्या R = {R} cm चाहिए। चपटे तल या कम n वाला काँच f को बढ़ाते हैं।",
  "t6":"लेंस की क्षमता: P = 1/f (f मीटर में), मात्रक डाइऑप्टर (D)। इस लेंस की P = {P} D है। संपर्क में रखे पतले लेंसों की क्षमताएँ जुड़ती हैं, P = P₁ + P₂, इसलिए ऐसे दो लेंस मिलकर f = {f2} cm देते हैं। नेत्र-जाँच में चश्मासाज़ इसी तरह क्षमताएँ जोड़ते हैं।",
  "t7":"एक वक्र तल पर अपवर्तन (n₁ → n₂): n₂/v − n₁/u = (n₂ − n₁)/R। लेंस ऐसे दो तल एक के बाद एक है; दोनों को मिलाने से लेंस-निर्माता सूत्र मिलता है।",
  "q5":"एक पतला उभयोत्तल लेंस n = {n} वाले काँच का है। दोनों तलों की वक्रता त्रिज्या {R} cm है। उसकी फोकस दूरी ज्ञात कीजिए।",
  "q5p":"एक समतल-उत्तल लेंस n = {n} वाले काँच का है। वक्र तल की त्रिज्या {R} cm है और दूसरा तल समतल है। उसकी फोकस दूरी ज्ञात कीजिए।",
  "q6":"{a} cm और {b} cm फोकस दूरी वाले दो पतले लेंस संपर्क में रखे हैं। संयोजन की क्षमता और फोकस दूरी ज्ञात कीजिए।",
  "q7":"वायु में एक बिंदु बिंब काँच की लंबी छड़ (n = 1.5, R = +{R} cm) के उत्तल तल से {d} cm आगे है। काँच के भीतर प्रतिबिंब कहाँ बनेगा?"
 },
 te:{
  "sw.ex.magnifier":"మీరు ఒక భూతద్దాన్ని (మధ్యలో మందంగా ఉండే కుంభాకార కటకం) ఒక చిన్న వస్తువు నుంచి {u} cm దూరంలో పట్టుకున్నారు. దాని నాభ్యంతరం {f} cm.","sw.ex.camera":"{f} cm నాభ్యంతరం ఉన్న కెమెరా కటకం {u} cm దూరంలో ఉన్న ఒక వ్యక్తిని చూస్తుంది.","sw.ex.projector":"ప్రొజెక్టర్ కటకం (నాభ్యంతరం {f} cm) వెనుక {u} cm దూరంలో స్లైడ్ ఉంది, అది బొమ్మను దూరంగా ఉన్న తెరపై వేస్తుంది.","sw.ex.headlight":"కారు హెడ్‌లైట్‌లో లోపలికి వంగిన (పుటాకార) దర్పణం ఉంది, దాని నాభ్యంతరం {f} cm. బల్బు దానికి {u} cm ముందు ఉంది.","sw.ex.rearview":"కారు పక్క దర్పణం బయటికి ఉబ్బి ఉంటుంది (<b>కుంభాకార</b> దర్పణం), నాభ్యంతరం {f} cm. వెనుక ఒక కారు {u} cm దూరంలో ఉంది.","sw.rv1":"బయటికి ఉబ్బిన దర్పణం కాంతిని విస్తరింపజేస్తుంది, కాబట్టి అది ఎప్పుడూ నిటారుగా, <b>చిన్నగా</b> ఉండే ప్రతిబింబాన్ని చూపిస్తుంది, అది దర్పణం వెనుక ఉన్నట్టు కనిపిస్తుంది.","sw.rv2":"ఇక్కడ ప్రతిబింబం దర్పణం వెనుక {v} cm వద్ద కనిపిస్తుంది. దాని పరిమాణం {v} ÷ {u} {eq} <b>{m}</b> రెట్లు అసలు కారు: చిన్నది.","sw.rv3":"అందుకే చిన్న దర్పణం మీ వెనుక ఉన్న వెడల్పాటి రోడ్డును చూపగలదు, కానీ కార్లు అసలు కంటే దూరంగా ఉన్నట్టు కనిపిస్తాయి.","sw.rvTry":"ప్రయత్నించండి: వస్తు దూరం స్లైడర్ కదిలించండి: కారు ఎక్కడ ఉన్నా ప్రతిబింబం నిటారుగా, చిన్నగానే ఉంటుంది.","sw.focusMir":"లోపలికి వంగిన దర్పణం కాంతిని <b>నాభి</b> (F) అనే బిందువు వైపు పరావర్తనం చేస్తుంది, అది {f} cm దూరంలో ఉంటుంది: అదే నాభ్యంతరం. వస్తువు F తో పోలిస్తే ఎక్కడ ఉందో దానిపై బొమ్మ (<b>ప్రతిబింబం</b>) ఆధారపడుతుంది.","sw.focusLens":"కుంభాకార కటకం కాంతిని <b>నాభి</b> (F) అనే బిందువు వైపు వంచుతుంది, అది {f} cm దూరంలో ఉంటుంది: అదే నాభ్యంతరం. వస్తువు F తో పోలిస్తే ఎక్కడ ఉందో దానిపై బొమ్మ (<b>ప్రతిబింబం</b>) ఆధారపడుతుంది.","sw.inf":"వస్తువు సరిగ్గా F వద్ద ఉంది ({u} cm = {f} cm). కాంతి <b>సమాంతర కిరణ పుంజంగా</b> బయటికి వెళ్లి మళ్లీ ఎప్పుడూ కలవదు, కాబట్టి ప్రతిబింబం ఏర్పడదు.","sw.infMir":"హెడ్‌లైట్‌కు కావలసింది సరిగ్గా ఇదే: రోడ్డుపై నేరుగా, బలంగా వెళ్లే కాంతి.","sw.infLens":"దాన్ని కొంచెం దగ్గరికి తెస్తే పెద్దదైన ప్రతిబింబం వస్తుంది; కొంచెం దూరం జరిపితే ప్రతిబింబం చాలా దూరంలో ఏర్పడుతుంది.","sw.inside":"వస్తువు F <b>లోపల</b> ఉంది ({u} cm, {f} cm కంటే తక్కువ). కాంతి విస్తరిస్తుంది, కాబట్టి మీకు నిటారుగా ఉండే <b>మిథ్యా</b> ప్రతిబింబం (తెరపై పట్టలేనిది) కనిపిస్తుంది.","sw.outside":"వస్తువు F <b>బయట</b> ఉంది ({u} cm, {f} cm కంటే ఎక్కువ). కాంతి మళ్లీ కలిసి తలకిందులుగా ఉండే <b>నిజ</b> ప్రతిబింబాన్ని (తెరపై పట్టగలిగేది) ఏర్పరుస్తుంది.","sw.img.front":"ప్రతిబింబం దర్పణం ముందు {v} cm వద్ద ఉంది.","sw.img.other":"ప్రతిబింబం కటకం అవతలి వైపు {v} cm వద్ద ఉంది.","sw.img.behind":"ప్రతిబింబం దర్పణం వెనుక {v} cm వద్ద ఉంది.","sw.img.same":"ప్రతిబింబం వస్తువు ఉన్న వైపే {v} cm వద్ద ఉంది.","sw.size":"దాని పరిమాణం {v} ÷ {u} {eq} <b>{M}</b> రెట్లు వస్తువు: {sz}.","sw.bigger":"పెద్దది","sw.smaller":"చిన్నది","sw.same":"అంతే పరిమాణం","sw.try":"ప్రయత్నించండి: వస్తు దూరం స్లైడర్‌ను F కి దగ్గరగా జరిపి ప్రతిబింబం పెరగడం, కదలడం చూడండి.",
  "name":"కటకాలు, దర్పణాలు",
  "ex.rearview":"🚗 వెనుక చూసే కుంభాకార దర్పణం","w.convex":"కుంభాకార దర్పణం","v.R":"వక్రతా వ్యాసార్ధం","x1":"కారు కుంభాకార దర్పణం (f = {f} cm) ముందు {u} cm దూరంలో ఉంది. ప్రతిబింబం దర్పణం వెనుక {v} cm వద్ద, m = +{m}: మిథ్యా, నిటారు, చిన్నది.","x2":"కుంభాకార దర్పణం వస్తువు ఎక్కడ ఉన్నా ఎప్పుడూ మిథ్యా, నిటారు, చిన్న ప్రతిబింబాన్నే ఇస్తుంది. కాబట్టి చిన్న దర్పణంలో విశాలమైన దృష్టి క్షేత్రం కనిపిస్తుంది; వెనుక కార్లు అసలు కంటే చిన్నగా, దూరంగా కనిపిస్తాయి.","t4.rearview":"కుంభాకార దర్పణాలను వాహనాల్లో వెనుక చూసే దర్పణాలుగా, రోడ్డు మలుపుల వద్ద, దుకాణాలు, ఏటీఎంలలో భద్రతా దర్పణాలుగా వాడతారు, ఎందుకంటే అవి విశాల ప్రాంతాన్ని చూపిస్తాయి.","tm":"దర్పణ పదాలు: ధ్రువం P దర్పణ ఉపరితల మధ్య బిందువు; వక్రతా కేంద్రం C దర్పణం కోసిన గోళం కేంద్రం, వక్రతా వ్యాసార్ధం R = PC. ప్రధాన నాభి F, P మరియు C ల మధ్యలో ఉంటుంది, కాబట్టి R = 2f: ఇక్కడ f = {f} cm, R = {R} cm.","x3":"అడగండి: సమతల, పుటాకార, కుంభాకార దర్పణాల్లో ఏది అరచేతి అంత దర్పణంలో వెనుక ఉన్న మొత్తం బస్సును చూపించగలదు?","q1x":"బోర్డుపై: ఒక కారు {f} cm నాభ్యంతరం ఉన్న కుంభాకార దర్పణం ముందు {d} cm దూరంలో ఉంది. ప్రతిబింబం ఎక్కడ ఏర్పడుతుంది, ఆవర్ధనం ఎంత?","c.car":"వెనుక కారు",
  "fsub":"m = v/u · దర్పణం: 1/v + 1/u = 1/f, m = −v/u · దూరాలను కటకం లేదా దర్పణం నుండి కొలుస్తాం, u రుణాత్మకం",
  "idea":"కుంభాకార కటకం లేదా పుటాకార దర్పణం కాంతిని నాభి వద్దకు మళ్లిస్తుంది. వస్తువు F తో పోలిస్తే ఎక్కడ ఉందో, దానిపైనే ప్రతిబింబం ఎక్కడ, ఎంత పెద్దగా ఏర్పడుతుందో ఆధారపడుతుంది.",
  "p.f":"నాభ్యంతరం f","p.u":"వస్తు దూరం",
  "ex.magnifier":"🔍 భూతద్దం","ex.camera":"📷 కెమెరా ఫోకస్","ex.projector":"📽️ ప్రొజెక్టర్","ex.headlight":"🚗 హెడ్‌లైట్ పరావర్తకం",
  "w.lens":"కుంభాకార కటకం","w.mirror":"పుటాకార దర్పణం",
  "v.dev":"సాధనం","v.f":"నాభ్యంతరం","v.u":"వస్తు దూరం","v.v":"ప్రతిబింబ దూరం","v.m":"ఆవర్ధనం","v.nat":"ప్రతిబింబం",
  "n.ri":"నిజ, తలకిందులు","n.ve":"మిథ్యా, నిటారు","n.big":"పెద్దది","n.small":"చిన్నది","n.same":"అదే పరిమాణం","n.inf":"అనంత దూరంలో: కాంతి సమాంతర కిరణ పుంజంగా వెళ్తుంది",
  "t1l":"కటక సూత్రం 1/v − 1/u = 1/f లో u = {u} cm, f = {f} cm ప్రతిక్షేపిస్తే v = {v} cm.",
  "t1m":"దర్పణ సూత్రం 1/v + 1/u = 1/f లో u = {u} cm, f = {f} cm ప్రతిక్షేపిస్తే v = {v} cm.",
  "t1i":"వస్తువు నాభి వద్ద ఉంది (దూరం = f = {f} cm): కిరణాలు సమాంతరంగా వెళ్తాయి, కాబట్టి ప్రతిబింబం అనంత దూరంలో ఏర్పడుతుంది.",
  "t2":"ఆవర్ధనం m = {m}: ప్రతిబింబం {nat}. రుణ గుర్తు అంటే తలకిందులు.",
  "t2i":"వస్తువును కొంచెం జరపండి: F లోపల కాంతి విస్తరిస్తుంది, F బయట చాలా దూరంలో మళ్ళీ కలుస్తుంది.",
  "t3":"అడగండి: వస్తువును F కు ఇంకా దగ్గరగా జరుపుతూ ఉంటే ప్రతిబింబానికి ఏమవుతుంది? (దూరంగా వెళ్తూ పెద్దదవుతుంది; F వద్ద అనంత దూరానికి వెళ్తుంది.)",
  "t4.magnifier":"భూతద్దంలో వస్తువును F లోపల ఉంచుతాం: వస్తువు వైపే మిథ్యా, నిటారు, పెద్ద ప్రతిబింబం కనిపిస్తుంది.",
  "t4.camera":"కెమెరా తన సెన్సర్‌పై చిన్న, నిజ, తలకిందుల ప్రతిబింబాన్ని ఏర్పరుస్తుంది, కటకాన్ని జరిపి ఫోకస్ చేస్తుంది. మన కన్ను తన కటకం ఆకారాన్ని మార్చి ఫోకస్ చేస్తుంది.",
  "t4.projector":"స్లయిడ్‌ను F కు కొంచెం బయట తలకిందులుగా ఉంచుతారు, కాబట్టి దూరంగా ఉన్న తెరపై పెద్ద నిజ చిత్రం ఏర్పడుతుంది. స్లయిడ్ కొంచెం జరిగితే తెరను చాలా జరపాలి.",
  "t4.headlight":"బల్బు పుటాకార దర్పణం నాభి వద్ద ఉంటుంది, కాబట్టి పరావర్తన కాంతి సమాంతర కిరణ పుంజంగా వెళ్తుంది. టార్చిలోనూ ఇదే ఉపాయం.",
  "c.obj":"వస్తువు","c.img":"ప్రతిబింబం","c.vimg":"మిథ్యా ప్రతిబింబం","c.beam":"సమాంతర కిరణ పుంజం","c.far":"ప్రతిబింబం చాలా దూరం: v = {v} cm",
  "q1l":"బోర్డుపై: f = {f} cm ఉన్న కుంభాకార కటకం, దాని ముందు {d} cm వద్ద ఒక వస్తువు. ప్రతిబింబ దూరం v, ఆవర్ధనం m కనుగొనండి.",
  "q1m":"బోర్డుపై: నాభ్యంతరం {f} cm ఉన్న పుటాకార దర్పణం, దాని ముందు {d} cm వద్ద ఒక వస్తువు. ప్రతిబింబ దూరం v, ఆవర్ధనం m కనుగొనండి.",
  "q2":"ఒక కుంభాకార కటకం నాభ్యంతరం {f} cm. దాని ముందు {d} cm వద్ద వస్తువు ఉంది. ప్రతిబింబం ఎక్కడ ఏర్పడుతుంది, దాని ఆవర్ధనం ఎంత?",
  "q3":"ఒక భూతద్దం నాభ్యంతరం {f} cm. దాన్ని స్టాంపుకు {d} cm పైన పట్టుకున్నారు. v, ఆవర్ధనం కనుగొనండి.",
  "q4":"ఒక పుటాకార దర్పణం నాభ్యంతరం {f} cm. దాని ముందు {d} cm వద్ద కొవ్వొత్తి ఉంది. v, m కనుగొనండి.",
  "s1l":"గుర్తులు: u = −{d} cm, f = +{f} cm","s1m":"గుర్తులు: u = −{d} cm, f = −{f} cm","s1i":"1/v = 0, కాబట్టి v అనంతం",
  "a.inf":"ప్రతిబింబం అనంత దూరంలో (సమాంతర కిరణ పుంజం)",
  "und.f":"నాభ్యంతరం = {f} cm","und.u":"వస్తు దూరం = {u} cm",
  "v.P":"సామర్థ్యం",
  "t5":"కటక తయారీదారు సూత్రం: 1/f = (n − 1)(1/R₁ − 1/R₂). గాజు (n = 1.5) తో రెండు సమాన వక్రతలాలున్న కటకానికి f = R, కాబట్టి f = {f} cm ఉన్న ఈ కటకానికి వక్రతా వ్యాసార్ధం R = {R} cm కావాలి. చదునైన తలాలు లేదా తక్కువ n గల గాజు f ను పెంచుతాయి.",
  "t6":"కటక సామర్థ్యం: P = 1/f (f మీటర్లలో), ప్రమాణం డయాప్టర్ (D). ఈ కటకానికి P = {P} D. స్పర్శలో ఉన్న పలుచని కటకాల సామర్థ్యాలు కలుస్తాయి, P = P₁ + P₂, కాబట్టి ఇలాంటి రెండు కలిపితే f = {f2} cm. కంటి పరీక్షలో కళ్లద్దాల నిపుణులు ఇలాగే సామర్థ్యాలు కలుపుతారు.",
  "t7":"ఒక వక్రతలం వద్ద వక్రీభవనం (n₁ → n₂): n₂/v − n₁/u = (n₂ − n₁)/R. కటకం అంటే ఇలాంటి రెండు తలాలు ఒకదాని తర్వాత ఒకటి; రెండింటినీ కలిపితే కటక తయారీదారు సూత్రం వస్తుంది.",
  "q5":"ఒక పలుచని ద్వికుంభాకార కటకం n = {n} గల గాజుతో చేశారు. రెండు తలాల వక్రతా వ్యాసార్ధం {R} cm. దాని నాభ్యంతరం కనుక్కోండి.",
  "q5p":"ఒక సమతల-కుంభాకార కటకం n = {n} గల గాజుతో చేశారు. వక్రతలం వ్యాసార్ధం {R} cm, రెండో తలం సమతలం. దాని నాభ్యంతరం కనుక్కోండి.",
  "q6":"{a} cm, {b} cm నాభ్యంతరాలున్న రెండు పలుచని కటకాలను స్పర్శలో ఉంచారు. సంయోగ సామర్థ్యం, నాభ్యంతరం కనుక్కోండి.",
  "q7":"గాలిలో ఒక బిందు వస్తువు పొడవైన గాజు కడ్డీ (n = 1.5, R = +{R} cm) కుంభాకార తలానికి {d} cm ముందు ఉంది. గాజు లోపల ప్రతిబింబం ఎక్కడ ఏర్పడుతుంది?"
 },
 ta:{
  "sw.ex.magnifier":"நீங்கள் ஒரு உருப்பெருக்கியை (நடுவில் தடிமனான குவி லென்ஸ்) ஒரு சிறிய பொருளிலிருந்து {u} cm தொலைவில் பிடிக்கிறீர்கள். அதன் குவியத் தொலைவு {f} cm.","sw.ex.camera":"{f} cm குவியத் தொலைவுள்ள கேமரா லென்ஸ் {u} cm தொலைவில் உள்ள ஒருவரைப் பார்க்கிறது.","sw.ex.projector":"புரொஜெக்டர் லென்ஸின் (குவியத் தொலைவு {f} cm) பின்னால் {u} cm இல் படச்சில்லு உள்ளது; அது படத்தைத் தொலைவில் உள்ள திரையில் வீசுகிறது.","sw.ex.headlight":"காரின் முகப்பு விளக்கில் உள்நோக்கி வளைந்த (குழி) ஆடி உள்ளது; அதன் குவியத் தொலைவு {f} cm. பல்பு அதற்கு {u} cm முன்னால் உள்ளது.","sw.ex.rearview":"காரின் பக்க ஆடி வெளிநோக்கிப் புடைத்துள்ளது (<b>குவி</b> ஆடி), குவியத் தொலைவு {f} cm. பின்னால் ஒரு கார் {u} cm தொலைவில் உள்ளது.","sw.rv1":"வெளிநோக்கிப் புடைத்த ஆடி ஒளியை விரித்துவிடுகிறது, எனவே அது எப்போதும் நேரான, <b>சிறிய</b> பிம்பத்தைக் காட்டுகிறது; அது ஆடிக்குப் பின்னால் இருப்பது போலத் தெரிகிறது.","sw.rv2":"இங்கே பிம்பம் ஆடிக்கு {v} cm பின்னால் தெரிகிறது. அதன் அளவு {v} ÷ {u} {eq} <b>{m}</b> மடங்கு உண்மையான கார்: சிறியது.","sw.rv3":"அதனால்தான் சிறிய ஆடி உங்களுக்குப் பின்னால் உள்ள அகலமான சாலையைக் காட்ட முடிகிறது, ஆனால் கார்கள் உண்மையை விடத் தொலைவில் இருப்பது போலத் தெரிகின்றன.","sw.rvTry":"முயன்று பாருங்கள்: பொருளின் தொலைவு நகர்த்தியை நகர்த்துங்கள்: கார் எங்கிருந்தாலும் பிம்பம் நேராகவும் சிறியதாகவும் இருக்கும்.","sw.focusMir":"உள்நோக்கி வளைந்த ஆடி ஒளியை <b>குவியம்</b> (F) என்ற புள்ளிக்கு எதிரொளிக்கிறது; அது {f} cm தொலைவில் உள்ளது: அதுவே குவியத் தொலைவு. பொருள் F ஐ ஒப்பிட்டு எங்கே நிற்கிறது என்பதே படத்தை (<b>பிம்பம்</b>) முடிவு செய்கிறது.","sw.focusLens":"குவி லென்ஸ் ஒளியை <b>குவியம்</b> (F) என்ற புள்ளிக்கு வளைக்கிறது; அது {f} cm தொலைவில் உள்ளது: அதுவே குவியத் தொலைவு. பொருள் F ஐ ஒப்பிட்டு எங்கே நிற்கிறது என்பதே படத்தை (<b>பிம்பம்</b>) முடிவு செய்கிறது.","sw.inf":"பொருள் சரியாக F இல் உள்ளது ({u} cm = {f} cm). ஒளி <b>இணைக் கற்றையாக</b> வெளியேறி மீண்டும் சந்திப்பதே இல்லை, எனவே பிம்பம் உருவாகாது.","sw.infMir":"முகப்பு விளக்குக்கு வேண்டியது இதுவே: சாலையில் நேராகச் செல்லும் வலுவான ஒளிக்கற்றை.","sw.infLens":"சற்று அருகில் கொண்டுவந்தால் பெரிதான பிம்பம் கிடைக்கும்; சற்றுத் தள்ளினால் பிம்பம் வெகு தொலைவில் உருவாகும்.","sw.inside":"பொருள் F க்கு <b>உள்ளே</b> உள்ளது ({u} cm என்பது {f} cm ஐ விடக் குறைவு). ஒளி விரிகிறது, எனவே நேரான <b>மாயப்</b> பிம்பம் (திரையில் பிடிக்க முடியாதது) தெரிகிறது.","sw.outside":"பொருள் F க்கு <b>வெளியே</b> உள்ளது ({u} cm என்பது {f} cm ஐ விட அதிகம்). ஒளி மீண்டும் சந்தித்துத் தலைகீழான <b>மெய்ப்</b> பிம்பத்தை (திரையில் பிடிக்கக்கூடியது) உருவாக்குகிறது.","sw.img.front":"பிம்பம் ஆடிக்கு {v} cm முன்னால் உள்ளது.","sw.img.other":"பிம்பம் லென்ஸின் மறுபக்கம் {v} cm இல் உள்ளது.","sw.img.behind":"பிம்பம் ஆடிக்கு {v} cm பின்னால் உள்ளது.","sw.img.same":"பிம்பம் பொருள் உள்ள அதே பக்கம் {v} cm இல் உள்ளது.","sw.size":"அதன் அளவு {v} ÷ {u} {eq} <b>{M}</b> மடங்கு பொருள்: {sz}.","sw.bigger":"பெரியது","sw.smaller":"சிறியது","sw.same":"அதே அளவு","sw.try":"முயன்று பாருங்கள்: பொருளின் தொலைவு நகர்த்தியை F க்கு அருகில் நகர்த்தி, பிம்பம் பெரிதாகி நகர்வதைப் பாருங்கள்.",
  "name":"லென்ஸ்களும் ஆடிகளும்",
  "ex.rearview":"🚗 பின்னோக்கும் குவி ஆடி","w.convex":"குவி ஆடி","v.R":"வளைவு ஆரம்","x1":"கார் குவி ஆடியின் (f = {f} cm) முன் {u} cm தொலைவில் உள்ளது. பிம்பம் ஆடிக்குப் பின்னால் {v} cm இல், m = +{m}: மாயப் பிம்பம், நேரானது, சிறியது.","x2":"பொருள் எங்கு இருந்தாலும் குவி ஆடி எப்போதும் மாய, நேரான, சிறிய பிம்பத்தையே தரும். எனவே சிறிய ஆடியில் பரந்த பார்வைப் பரப்பு தெரியும்; பின்னால் வரும் கார்கள் உண்மையை விடச் சிறியதாகவும் தொலைவாகவும் தெரியும்.","t4.rearview":"குவி ஆடிகள் வாகனங்களில் பின்னோக்கும் ஆடிகளாகவும், சாலையின் கூர்மையான வளைவுகளிலும், கடைகள், ஏடிஎம்களில் பாதுகாப்பு ஆடிகளாகவும் பயன்படுகின்றன, ஏனெனில் அவை பரந்த பகுதியைக் காட்டும்.","tm":"ஆடியின் சொற்கள்: ஆடி மையம் P ஆடியின் பரப்பின் நடுப்புள்ளி; வளைவு மையம் C ஆடி வெட்டப்பட்ட கோளத்தின் மையம், வளைவு ஆரம் R = PC. முதன்மைக் குவியம் F, P க்கும் C க்கும் நடுவில் உள்ளது, எனவே R = 2f: இங்கே f = {f} cm, R = {R} cm.","x3":"கேளுங்கள்: சமதள, குழி, குவி ஆடிகளில் எது உள்ளங்கை அளவு ஆடியில் பின்னால் உள்ள முழுப் பேருந்தையும் காட்டும்?","q1x":"பலகையில்: ஒரு கார் {f} cm குவியத் தொலைவுள்ள குவி ஆடியின் முன் {d} cm தொலைவில் உள்ளது. பிம்பம் எங்கே தோன்றும், உருப்பெருக்கம் என்ன?","c.car":"பின்னால் கார்",
  "fsub":"m = v/u · ஆடி: 1/v + 1/u = 1/f, m = −v/u · தொலைவுகள் லென்ஸ் அல்லது ஆடியிலிருந்து அளக்கப்படும், u எதிர்க்குறி",
  "idea":"குவி லென்ஸ் அல்லது குழி ஆடி ஒளியை ஒரு குவியத்துக்குத் திருப்புகிறது. பொருள் F ஐ ஒப்பிட்டு எங்கே உள்ளது என்பதே பிம்பம் எங்கே, எவ்வளவு பெரிதாகத் தோன்றும் என்பதை முடிவு செய்கிறது.",
  "p.f":"குவியத் தொலைவு f","p.u":"பொருளின் தொலைவு",
  "ex.magnifier":"🔍 உருப்பெருக்கி","ex.camera":"📷 கேமரா குவியப்படுத்தல்","ex.projector":"📽️ புரொஜெக்டர்","ex.headlight":"🚗 முகப்பு விளக்கு எதிரொளிப்பான்",
  "w.lens":"குவி லென்ஸ்","w.mirror":"குழி ஆடி",
  "v.dev":"கருவி","v.f":"குவியத் தொலைவு","v.u":"பொருளின் தொலைவு","v.v":"பிம்பத்தின் தொலைவு","v.m":"உருப்பெருக்கம்","v.nat":"பிம்பம்",
  "n.ri":"மெய், தலைகீழ்","n.ve":"மாய, நேரான","n.big":"பெரிதானது","n.small":"சிறிதானது","n.same":"அதே அளவு","n.inf":"ஈறிலாத் தொலைவில்: ஒளி இணைக் கற்றையாகச் செல்கிறது",
  "t1l":"லென்ஸ் சமன்பாடு 1/v − 1/u = 1/f இல் u = {u} cm, f = {f} cm எனில் v = {v} cm.",
  "t1m":"ஆடிச் சமன்பாடு 1/v + 1/u = 1/f இல் u = {u} cm, f = {f} cm எனில் v = {v} cm.",
  "t1i":"பொருள் குவியத்தில் உள்ளது (தொலைவு = f = {f} cm): கதிர்கள் இணையாகச் செல்கின்றன, எனவே பிம்பம் ஈறிலாத் தொலைவில் உள்ளது.",
  "t2":"உருப்பெருக்கம் m = {m}: பிம்பம் {nat}. எதிர்க்குறி என்றால் தலைகீழ்.",
  "t2i":"பொருளைச் சற்று நகர்த்துங்கள்: F க்கு உள்ளே ஒளி விரிகிறது, F க்கு வெளியே வெகு தொலைவில் மீண்டும் சேர்கிறது.",
  "t3":"கேளுங்கள்: பொருளை F க்கு மேலும் மேலும் அருகில் நகர்த்தினால் பிம்பத்துக்கு என்ன ஆகும்? (விலகிச் சென்று பெரிதாகும்; F இல் ஈறிலாத் தொலைவுக்குச் செல்லும்.)",
  "t4.magnifier":"உருப்பெருக்கியில் பொருளை F க்கு உள்ளே வைக்கிறோம்: பொருள் இருக்கும் பக்கமே மாய, நேரான, பெரிய பிம்பம் தெரிகிறது.",
  "t4.camera":"கேமரா தன் உணரியில் சிறிய, மெய், தலைகீழ் பிம்பத்தை உருவாக்கி, லென்ஸை நகர்த்திக் குவியப்படுத்துகிறது. நம் விழி தன் லென்ஸின் வடிவத்தை மாற்றிக் குவியப்படுத்துகிறது.",
  "t4.projector":"ஸ்லைடு F க்குச் சற்று வெளியே தலைகீழாக வைக்கப்படுகிறது, எனவே தொலைவிலுள்ள திரையில் பெரிய மெய்ப் படம் தோன்றுகிறது. ஸ்லைடு சற்று நகர்ந்தால் திரையை நிறைய நகர்த்த வேண்டும்.",
  "t4.headlight":"பல்பு குழி ஆடியின் குவியத்தில் உள்ளது, எனவே எதிரொளித்த ஒளி இணைக் கற்றையாகச் செல்கிறது. டார்ச்சிலும் இதே முறைதான்.",
  "c.obj":"பொருள்","c.img":"பிம்பம்","c.vimg":"மாயப் பிம்பம்","c.beam":"இணைக் கற்றை","c.far":"பிம்பம் வெகு தொலைவில்: v = {v} cm",
  "q1l":"பலகையில்: f = {f} cm உள்ள குவி லென்ஸ், அதன் முன் {d} cm இல் ஒரு பொருள். பிம்பத் தொலைவு v, உருப்பெருக்கம் m காண்க.",
  "q1m":"பலகையில்: குவியத் தொலைவு {f} cm உள்ள குழி ஆடி, அதன் முன் {d} cm இல் ஒரு பொருள். பிம்பத் தொலைவு v, உருப்பெருக்கம் m காண்க.",
  "q2":"ஒரு குவி லென்ஸின் குவியத் தொலைவு {f} cm. அதன் முன் {d} cm இல் ஒரு பொருள் உள்ளது. பிம்பம் எங்கே தோன்றும், அதன் உருப்பெருக்கம் என்ன?",
  "q3":"ஓர் உருப்பெருக்கியின் குவியத் தொலைவு {f} cm. அதைத் தபால் தலைக்கு {d} cm மேலே பிடிக்கிறீர்கள். v, உருப்பெருக்கம் காண்க.",
  "q4":"ஒரு குழி ஆடியின் குவியத் தொலைவு {f} cm. அதன் முன் {d} cm இல் ஒரு மெழுகுவர்த்தி உள்ளது. v, m காண்க.",
  "s1l":"குறிகள்: u = −{d} cm, f = +{f} cm","s1m":"குறிகள்: u = −{d} cm, f = −{f} cm","s1i":"1/v = 0, எனவே v ஈறிலி",
  "a.inf":"பிம்பம் ஈறிலாத் தொலைவில் (இணைக் கற்றை)",
  "und.f":"குவியத் தொலைவு = {f} cm","und.u":"பொருளின் தொலைவு = {u} cm",
  "v.P":"திறன்",
  "t5":"லென்ஸ் உருவாக்குநர் சமன்பாடு: 1/f = (n − 1)(1/R₁ − 1/R₂). கண்ணாடியால் (n = 1.5) இரு சம வளைபரப்புகள் கொண்ட லென்ஸுக்கு f = R; எனவே f = {f} cm உள்ள இந்த லென்ஸுக்கு வளைவு ஆரம் R = {R} cm தேவை. தட்டையான பரப்புகள் அல்லது குறைந்த n கண்ணாடி f ஐ நீட்டும்.",
  "t6":"லென்ஸின் திறன்: P = 1/f (f மீட்டரில்), அலகு டையாப்டர் (D). இந்த லென்ஸுக்கு P = {P} D. தொடுகையில் உள்ள மெல்லிய லென்ஸ்களின் திறன்கள் கூடுகின்றன, P = P₁ + P₂; எனவே இப்படி இரண்டு சேர்ந்தால் f = {f2} cm. கண் பரிசோதனையில் கண்ணாடி வல்லுநர்கள் இப்படியே திறன்களைக் கூட்டுகிறார்கள்.",
  "t7":"ஒரு வளைபரப்பில் ஒளிவிலகல் (n₁ → n₂): n₂/v − n₁/u = (n₂ − n₁)/R. லென்ஸ் என்பது இப்படி இரண்டு பரப்புகள் ஒன்றன்பின் ஒன்று; இரண்டையும் சேர்த்தால் லென்ஸ் உருவாக்குநர் சமன்பாடு கிடைக்கும்.",
  "q5":"ஒரு மெல்லிய இருபுறக் குவி லென்ஸ் n = {n} உள்ள கண்ணாடியால் ஆனது. இரு பரப்புகளின் வளைவு ஆரமும் {R} cm. அதன் குவியத் தொலைவு காண்க.",
  "q5p":"ஒரு சமதள-குவி லென்ஸ் n = {n} உள்ள கண்ணாடியால் ஆனது. வளைபரப்பின் ஆரம் {R} cm, மற்றது சமதளம். அதன் குவியத் தொலைவு காண்க.",
  "q6":"{a} cm, {b} cm குவியத் தொலைவுகள் கொண்ட இரு மெல்லிய லென்ஸ்கள் தொடுகையில் வைக்கப்பட்டுள்ளன. சேர்க்கையின் திறனும் குவியத் தொலைவும் காண்க.",
  "q7":"காற்றில் ஒரு புள்ளிப் பொருள் நீண்ட கண்ணாடிக் கம்பியின் (n = 1.5, R = +{R} cm) குவிபரப்பிலிருந்து {d} cm முன்னே உள்ளது. கண்ணாடிக்குள் பிம்பம் எங்கே தோன்றும்?"
 },
 kn:{
  "sw.ex.magnifier":"ನೀವು ಒಂದು ಭೂತಗನ್ನಡಿಯನ್ನು (ಮಧ್ಯದಲ್ಲಿ ದಪ್ಪವಾದ ಪೀನ ಮಸೂರ) ಒಂದು ಸಣ್ಣ ವಸ್ತುವಿನಿಂದ {u} cm ದೂರದಲ್ಲಿ ಹಿಡಿದಿದ್ದೀರಿ. ಅದರ ಸಂಗಮ ದೂರ {f} cm.","sw.ex.camera":"{f} cm ಸಂಗಮ ದೂರದ ಕ್ಯಾಮೆರಾ ಮಸೂರ {u} cm ದೂರದಲ್ಲಿರುವ ಒಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು ನೋಡುತ್ತದೆ.","sw.ex.projector":"ಪ್ರೊಜೆಕ್ಟರ್ ಮಸೂರದ (ಸಂಗಮ ದೂರ {f} cm) ಹಿಂದೆ {u} cm ನಲ್ಲಿ ಸ್ಲೈಡ್ ಇದೆ; ಅದು ಚಿತ್ರವನ್ನು ದೂರದ ಪರದೆಯ ಮೇಲೆ ಬೀರುತ್ತದೆ.","sw.ex.headlight":"ಕಾರಿನ ಹೆಡ್‌ಲೈಟ್‌ನಲ್ಲಿ ಒಳಕ್ಕೆ ಬಾಗಿದ (ನಿಮ್ನ) ದರ್ಪಣವಿದೆ, ಅದರ ಸಂಗಮ ದೂರ {f} cm. ಬಲ್ಬ್ ಅದರ {u} cm ಮುಂದೆ ಇದೆ.","sw.ex.rearview":"ಕಾರಿನ ಪಕ್ಕದ ದರ್ಪಣ ಹೊರಕ್ಕೆ ಉಬ್ಬಿದೆ (<b>ಪೀನ</b> ದರ್ಪಣ), ಸಂಗಮ ದೂರ {f} cm. ಹಿಂದೆ ಒಂದು ಕಾರು {u} cm ದೂರದಲ್ಲಿದೆ.","sw.rv1":"ಹೊರಕ್ಕೆ ಉಬ್ಬಿದ ದರ್ಪಣ ಬೆಳಕನ್ನು ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಯಾವಾಗಲೂ ನೇರವಾದ, <b>ಚಿಕ್ಕ</b> ಪ್ರತಿಬಿಂಬವನ್ನು ತೋರಿಸುತ್ತದೆ; ಅದು ದರ್ಪಣದ ಹಿಂದೆ ಇರುವಂತೆ ಕಾಣುತ್ತದೆ.","sw.rv2":"ಇಲ್ಲಿ ಪ್ರತಿಬಿಂಬ ದರ್ಪಣದ {v} cm ಹಿಂದೆ ಕಾಣುತ್ತದೆ. ಅದರ ಗಾತ್ರ {v} ÷ {u} {eq} <b>{m}</b> ಪಟ್ಟು ನಿಜವಾದ ಕಾರು: ಚಿಕ್ಕದು.","sw.rv3":"ಅದಕ್ಕೇ ಚಿಕ್ಕ ದರ್ಪಣ ನಿಮ್ಮ ಹಿಂದಿನ ಅಗಲವಾದ ರಸ್ತೆಯನ್ನು ತೋರಿಸಬಲ್ಲದು, ಆದರೆ ಕಾರುಗಳು ನಿಜಕ್ಕಿಂತ ದೂರದಲ್ಲಿರುವಂತೆ ಕಾಣುತ್ತವೆ.","sw.rvTry":"ಪ್ರಯತ್ನಿಸಿ: ವಸ್ತುವಿನ ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ: ಕಾರು ಎಲ್ಲೇ ಇದ್ದರೂ ಪ್ರತಿಬಿಂಬ ನೇರವಾಗಿ, ಚಿಕ್ಕದಾಗಿಯೇ ಇರುತ್ತದೆ.","sw.focusMir":"ಒಳಕ್ಕೆ ಬಾಗಿದ ದರ್ಪಣ ಬೆಳಕನ್ನು <b>ಸಂಗಮ ಬಿಂದು</b> (F) ಎಂಬ ಬಿಂದುವಿಗೆ ಪ್ರತಿಫಲಿಸುತ್ತದೆ, ಅದು {f} cm ದೂರದಲ್ಲಿದೆ: ಅದೇ ಸಂಗಮ ದೂರ. ವಸ್ತು F ಗೆ ಹೋಲಿಸಿದರೆ ಎಲ್ಲಿ ನಿಂತಿದೆ ಎಂಬುದೇ ಚಿತ್ರವನ್ನು (<b>ಪ್ರತಿಬಿಂಬ</b>) ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.focusLens":"ಪೀನ ಮಸೂರ ಬೆಳಕನ್ನು <b>ಸಂಗಮ ಬಿಂದು</b> (F) ಎಂಬ ಬಿಂದುವಿಗೆ ಬಾಗಿಸುತ್ತದೆ, ಅದು {f} cm ದೂರದಲ್ಲಿದೆ: ಅದೇ ಸಂಗಮ ದೂರ. ವಸ್ತು F ಗೆ ಹೋಲಿಸಿದರೆ ಎಲ್ಲಿ ನಿಂತಿದೆ ಎಂಬುದೇ ಚಿತ್ರವನ್ನು (<b>ಪ್ರತಿಬಿಂಬ</b>) ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.inf":"ವಸ್ತು ಸರಿಯಾಗಿ F ನಲ್ಲಿದೆ ({u} cm = {f} cm). ಬೆಳಕು <b>ಸಮಾಂತರ ಕಿರಣ ಪುಂಜವಾಗಿ</b> ಹೊರಡುತ್ತದೆ ಮತ್ತು ಮತ್ತೆ ಎಂದೂ ಸೇರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರತಿಬಿಂಬ ಉಂಟಾಗುವುದಿಲ್ಲ.","sw.infMir":"ಹೆಡ್‌ಲೈಟ್‌ಗೆ ಬೇಕಾದುದೇ ಇದು: ರಸ್ತೆಯ ಮೇಲೆ ನೇರವಾದ, ಬಲವಾದ ಬೆಳಕಿನ ಪುಂಜ.","sw.infLens":"ಅದನ್ನು ಸ್ವಲ್ಪ ಹತ್ತಿರ ತಂದರೆ ದೊಡ್ಡದಾದ ಪ್ರತಿಬಿಂಬ ಸಿಗುತ್ತದೆ; ಸ್ವಲ್ಪ ದೂರ ಸರಿಸಿದರೆ ಪ್ರತಿಬಿಂಬ ತುಂಬಾ ದೂರದಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ.","sw.inside":"ವಸ್ತು F ನ <b>ಒಳಗೆ</b> ಇದೆ ({u} cm, {f} cm ಗಿಂತ ಕಡಿಮೆ). ಬೆಳಕು ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ನೇರವಾದ <b>ಮಿಥ್ಯಾ</b> ಪ್ರತಿಬಿಂಬ (ಪರದೆಯ ಮೇಲೆ ಹಿಡಿಯಲಾಗದ್ದು) ಕಾಣುತ್ತದೆ.","sw.outside":"ವಸ್ತು F ನ <b>ಹೊರಗೆ</b> ಇದೆ ({u} cm, {f} cm ಗಿಂತ ಹೆಚ್ಚು). ಬೆಳಕು ಮತ್ತೆ ಸೇರಿ ತಲೆಕೆಳಗಾದ <b>ಸತ್ಯ</b> ಪ್ರತಿಬಿಂಬವನ್ನು (ಪರದೆಯ ಮೇಲೆ ಹಿಡಿಯಬಹುದಾದ್ದು) ಉಂಟುಮಾಡುತ್ತದೆ.","sw.img.front":"ಪ್ರತಿಬಿಂಬ ದರ್ಪಣದ {v} cm ಮುಂದೆ ಇದೆ.","sw.img.other":"ಪ್ರತಿಬಿಂಬ ಮಸೂರದ ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ {v} cm ನಲ್ಲಿದೆ.","sw.img.behind":"ಪ್ರತಿಬಿಂಬ ದರ್ಪಣದ {v} cm ಹಿಂದೆ ಇದೆ.","sw.img.same":"ಪ್ರತಿಬಿಂಬ ವಸ್ತು ಇರುವ ಅದೇ ಬದಿಯಲ್ಲಿ {v} cm ನಲ್ಲಿದೆ.","sw.size":"ಅದರ ಗಾತ್ರ {v} ÷ {u} {eq} <b>{M}</b> ಪಟ್ಟು ವಸ್ತು: {sz}.","sw.bigger":"ದೊಡ್ಡದು","sw.smaller":"ಚಿಕ್ಕದು","sw.same":"ಅಷ್ಟೇ ಗಾತ್ರ","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವಸ್ತುವಿನ ದೂರದ ಸ್ಲೈಡರ್ ಅನ್ನು F ಗೆ ಹತ್ತಿರ ಸರಿಸಿ ಪ್ರತಿಬಿಂಬ ದೊಡ್ಡದಾಗಿ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಮಸೂರಗಳು ಮತ್ತು ದರ್ಪಣಗಳು",
  "ex.rearview":"🚗 ಹಿಂದೆ ನೋಡುವ ಪೀನ ದರ್ಪಣ","w.convex":"ಪೀನ ದರ್ಪಣ","v.R":"ವಕ್ರತಾ ತ್ರಿಜ್ಯ","x1":"ಕಾರು ಪೀನ ದರ್ಪಣದ (f = {f} cm) ಮುಂದೆ {u} cm ದೂರದಲ್ಲಿದೆ. ಪ್ರತಿಬಿಂಬ ದರ್ಪಣದ ಹಿಂದೆ {v} cm ನಲ್ಲಿ, m = +{m}: ಮಿಥ್ಯಾ, ನೇರ, ಚಿಕ್ಕದು.","x2":"ವಸ್ತು ಎಲ್ಲೇ ಇದ್ದರೂ ಪೀನ ದರ್ಪಣ ಯಾವಾಗಲೂ ಮಿಥ್ಯಾ, ನೇರ, ಚಿಕ್ಕ ಪ್ರತಿಬಿಂಬವನ್ನೇ ನೀಡುತ್ತದೆ. ಆದ್ದರಿಂದ ಚಿಕ್ಕ ದರ್ಪಣದಲ್ಲಿ ವಿಶಾಲ ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ ಕಾಣುತ್ತದೆ; ಹಿಂದಿನ ಕಾರುಗಳು ನಿಜಕ್ಕಿಂತ ಚಿಕ್ಕದಾಗಿ, ದೂರವಾಗಿ ಕಾಣುತ್ತವೆ.","t4.rearview":"ಪೀನ ದರ್ಪಣಗಳನ್ನು ವಾಹನಗಳಲ್ಲಿ ಹಿಂದೆ ನೋಡುವ ದರ್ಪಣಗಳಾಗಿ, ರಸ್ತೆಯ ತೀಕ್ಷ್ಣ ತಿರುವುಗಳಲ್ಲಿ, ಅಂಗಡಿ ಮತ್ತು ಎಟಿಎಂಗಳಲ್ಲಿ ಭದ್ರತಾ ದರ್ಪಣಗಳಾಗಿ ಬಳಸುತ್ತಾರೆ, ಏಕೆಂದರೆ ಅವು ವಿಶಾಲ ಪ್ರದೇಶವನ್ನು ತೋರಿಸುತ್ತವೆ.","tm":"ದರ್ಪಣದ ಪದಗಳು: ಧ್ರುವ P ದರ್ಪಣದ ಮೇಲ್ಮೈಯ ಮಧ್ಯಬಿಂದು; ವಕ್ರತಾ ಕೇಂದ್ರ C ದರ್ಪಣವನ್ನು ಕತ್ತರಿಸಿದ ಗೋಳದ ಕೇಂದ್ರ, ವಕ್ರತಾ ತ್ರಿಜ್ಯ R = PC. ಪ್ರಧಾನ ನಾಭಿ F, P ಮತ್ತು C ಗಳ ನಡುವೆ ಅರ್ಧದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ R = 2f: ಇಲ್ಲಿ f = {f} cm, R = {R} cm.","x3":"ಕೇಳಿ: ಸಮತಲ, ನಿಮ್ನ, ಪೀನ ದರ್ಪಣಗಳಲ್ಲಿ ಯಾವುದು ಅಂಗೈ ಗಾತ್ರದ ದರ್ಪಣದಲ್ಲಿ ಹಿಂದಿರುವ ಇಡೀ ಬಸ್ಸನ್ನು ತೋರಿಸಬಲ್ಲದು?","q1x":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಕಾರು {f} cm ನಾಭಿದೂರದ ಪೀನ ದರ್ಪಣದ ಮುಂದೆ {d} cm ದೂರದಲ್ಲಿದೆ. ಪ್ರತಿಬಿಂಬ ಎಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ, ವರ್ಧನೆ ಎಷ್ಟು?","c.car":"ಹಿಂದಿನ ಕಾರು",
  "fsub":"m = v/u · ದರ್ಪಣ: 1/v + 1/u = 1/f, m = −v/u · ದೂರಗಳನ್ನು ಮಸೂರ ಅಥವಾ ದರ್ಪಣದಿಂದ ಅಳೆಯಲಾಗುತ್ತದೆ, u ಋಣಾತ್ಮಕ",
  "idea":"ಪೀನ ಮಸೂರ ಅಥವಾ ನಿಮ್ನ ದರ್ಪಣ ಬೆಳಕನ್ನು ಸಂಗಮ ಬಿಂದುವಿಗೆ ಬಾಗಿಸುತ್ತದೆ. ವಸ್ತು F ಗೆ ಹೋಲಿಸಿದರೆ ಎಲ್ಲಿದೆ ಎಂಬುದೇ ಪ್ರತಿಬಿಂಬ ಎಲ್ಲಿ, ಎಷ್ಟು ದೊಡ್ಡದಾಗಿ ಉಂಟಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "p.f":"ಸಂಗಮ ದೂರ f","p.u":"ವಸ್ತುವಿನ ದೂರ",
  "ex.magnifier":"🔍 ಭೂತಗನ್ನಡಿ","ex.camera":"📷 ಕ್ಯಾಮೆರಾ ಫೋಕಸ್","ex.projector":"📽️ ಪ್ರೊಜೆಕ್ಟರ್","ex.headlight":"🚗 ಹೆಡ್‌ಲೈಟ್ ಪ್ರತಿಫಲಕ",
  "w.lens":"ಪೀನ ಮಸೂರ","w.mirror":"ನಿಮ್ನ ದರ್ಪಣ",
  "v.dev":"ಸಾಧನ","v.f":"ಸಂಗಮ ದೂರ","v.u":"ವಸ್ತುವಿನ ದೂರ","v.v":"ಪ್ರತಿಬಿಂಬದ ದೂರ","v.m":"ವರ್ಧನೆ","v.nat":"ಪ್ರತಿಬಿಂಬ",
  "n.ri":"ನೈಜ ಮತ್ತು ತಲೆಕೆಳಗು","n.ve":"ಮಿಥ್ಯ ಮತ್ತು ನೇರ","n.big":"ವರ್ಧಿತ","n.small":"ಚಿಕ್ಕದು","n.same":"ಅದೇ ಗಾತ್ರ","n.inf":"ಅನಂತದಲ್ಲಿ: ಬೆಳಕು ಸಮಾಂತರ ಕಿರಣಪುಂಜವಾಗಿ ಹೊರಡುತ್ತದೆ",
  "t1l":"ಮಸೂರ ಸೂತ್ರ 1/v − 1/u = 1/f ನಲ್ಲಿ u = {u} cm, f = {f} cm ಆದರೆ v = {v} cm.",
  "t1m":"ದರ್ಪಣ ಸೂತ್ರ 1/v + 1/u = 1/f ನಲ್ಲಿ u = {u} cm, f = {f} cm ಆದರೆ v = {v} cm.",
  "t1i":"ವಸ್ತು ಸಂಗಮ ಬಿಂದುವಿನಲ್ಲಿದೆ (ದೂರ = f = {f} cm): ಕಿರಣಗಳು ಸಮಾಂತರವಾಗಿ ಹೊರಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಬಿಂಬ ಅನಂತದಲ್ಲಿದೆ.",
  "t2":"ವರ್ಧನೆ m = {m}: ಪ್ರತಿಬಿಂಬ {nat}. ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ತಲೆಕೆಳಗು.",
  "t2i":"ವಸ್ತುವನ್ನು ಸ್ವಲ್ಪ ಸರಿಸಿ: F ಒಳಗೆ ಬೆಳಕು ಹರಡುತ್ತದೆ, F ಹೊರಗೆ ತುಂಬಾ ದೂರದಲ್ಲಿ ಮತ್ತೆ ಸೇರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ವಸ್ತುವನ್ನು F ಗೆ ಇನ್ನೂ ಹತ್ತಿರ ಸರಿಸುತ್ತಾ ಹೋದರೆ ಪ್ರತಿಬಿಂಬಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ದೂರ ಸರಿದು ದೊಡ್ಡದಾಗುತ್ತದೆ; F ನಲ್ಲಿ ಅನಂತಕ್ಕೆ ಹೋಗುತ್ತದೆ.)",
  "t4.magnifier":"ಭೂತಗನ್ನಡಿಯಲ್ಲಿ ವಸ್ತುವನ್ನು F ಒಳಗೆ ಇಡುತ್ತೇವೆ: ವಸ್ತುವಿನ ಕಡೆಯೇ ಮಿಥ್ಯ, ನೇರ, ದೊಡ್ಡ ಪ್ರತಿಬಿಂಬ ಕಾಣುತ್ತದೆ.",
  "t4.camera":"ಕ್ಯಾಮೆರಾ ತನ್ನ ಸಂವೇದಕದ ಮೇಲೆ ಚಿಕ್ಕ, ನೈಜ, ತಲೆಕೆಳಗಾದ ಪ್ರತಿಬಿಂಬ ಉಂಟುಮಾಡಿ, ಮಸೂರವನ್ನು ಸರಿಸಿ ಫೋಕಸ್ ಮಾಡುತ್ತದೆ. ನಮ್ಮ ಕಣ್ಣು ತನ್ನ ಮಸೂರದ ಆಕಾರ ಬದಲಿಸಿ ಫೋಕಸ್ ಮಾಡುತ್ತದೆ.",
  "t4.projector":"ಸ್ಲೈಡ್ ಅನ್ನು F ನ ಸ್ವಲ್ಪ ಹೊರಗೆ ತಲೆಕೆಳಗಾಗಿ ಇಡುತ್ತಾರೆ, ಆದ್ದರಿಂದ ದೂರದ ಪರದೆಯ ಮೇಲೆ ದೊಡ್ಡ ನೈಜ ಚಿತ್ರ ಮೂಡುತ್ತದೆ. ಸ್ಲೈಡ್ ಸ್ವಲ್ಪ ಸರಿದರೆ ಪರದೆಯನ್ನು ತುಂಬಾ ಸರಿಸಬೇಕು.",
  "t4.headlight":"ಬಲ್ಬ್ ನಿಮ್ನ ದರ್ಪಣದ ಸಂಗಮ ಬಿಂದುವಿನಲ್ಲಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಫಲಿತ ಬೆಳಕು ಸಮಾಂತರ ಕಿರಣಪುಂಜವಾಗಿ ಹೊರಡುತ್ತದೆ. ಟಾರ್ಚ್‌ಗಳಲ್ಲೂ ಇದೇ ಉಪಾಯ.",
  "c.obj":"ವಸ್ತು","c.img":"ಪ್ರತಿಬಿಂಬ","c.vimg":"ಮಿಥ್ಯ ಪ್ರತಿಬಿಂಬ","c.beam":"ಸಮಾಂತರ ಕಿರಣಪುಂಜ","c.far":"ಪ್ರತಿಬಿಂಬ ತುಂಬಾ ದೂರ: v = {v} cm",
  "q1l":"ಫಲಕದಲ್ಲಿ: f = {f} cm ಇರುವ ಪೀನ ಮಸೂರ, ಅದರ ಮುಂದೆ {d} cm ನಲ್ಲಿ ಒಂದು ವಸ್ತು. ಪ್ರತಿಬಿಂಬದ ದೂರ v ಮತ್ತು ವರ್ಧನೆ m ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1m":"ಫಲಕದಲ್ಲಿ: ಸಂಗಮ ದೂರ {f} cm ಇರುವ ನಿಮ್ನ ದರ್ಪಣ, ಅದರ ಮುಂದೆ {d} cm ನಲ್ಲಿ ಒಂದು ವಸ್ತು. ಪ್ರತಿಬಿಂಬದ ದೂರ v ಮತ್ತು ವರ್ಧನೆ m ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಪೀನ ಮಸೂರದ ಸಂಗಮ ದೂರ {f} cm. ಅದರ ಮುಂದೆ {d} cm ನಲ್ಲಿ ವಸ್ತು ಇದೆ. ಪ್ರತಿಬಿಂಬ ಎಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ, ಅದರ ವರ್ಧನೆ ಎಷ್ಟು?",
  "q3":"ಒಂದು ಭೂತಗನ್ನಡಿಯ ಸಂಗಮ ದೂರ {f} cm. ಅದನ್ನು ಅಂಚೆ ಚೀಟಿಯಿಂದ {d} cm ಮೇಲೆ ಹಿಡಿದಿದ್ದೀರಿ. v ಮತ್ತು ವರ್ಧನೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ನಿಮ್ನ ದರ್ಪಣದ ಸಂಗಮ ದೂರ {f} cm. ಅದರ ಮುಂದೆ {d} cm ನಲ್ಲಿ ಮೇಣದಬತ್ತಿ ಇದೆ. v ಮತ್ತು m ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1l":"ಚಿಹ್ನೆಗಳು: u = −{d} cm, f = +{f} cm","s1m":"ಚಿಹ್ನೆಗಳು: u = −{d} cm, f = −{f} cm","s1i":"1/v = 0, ಆದ್ದರಿಂದ v ಅನಂತ",
  "a.inf":"ಪ್ರತಿಬಿಂಬ ಅನಂತದಲ್ಲಿದೆ (ಸಮಾಂತರ ಕಿರಣಪುಂಜ)",
  "und.f":"ಸಂಗಮ ದೂರ = {f} cm","und.u":"ವಸ್ತುವಿನ ದೂರ = {u} cm",
  "v.P":"ಸಾಮರ್ಥ್ಯ",
  "t5":"ಮಸೂರ ತಯಾರಕರ ಸೂತ್ರ: 1/f = (n − 1)(1/R₁ − 1/R₂). ಗಾಜಿನ (n = 1.5) ಎರಡು ಸಮ ವಕ್ರ ಮೇಲ್ಮೈಗಳ ಮಸೂರಕ್ಕೆ f = R; ಆದ್ದರಿಂದ f = {f} cm ಇರುವ ಈ ಮಸೂರಕ್ಕೆ ವಕ್ರತಾ ತ್ರಿಜ್ಯ R = {R} cm ಬೇಕು. ಚಪ್ಪಟೆ ಮೇಲ್ಮೈಗಳು ಅಥವಾ ಕಡಿಮೆ n ಗಾಜು f ಅನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ.",
  "t6":"ಮಸೂರದ ಸಾಮರ್ಥ್ಯ: P = 1/f (f ಮೀಟರ್‌ಗಳಲ್ಲಿ), ಏಕಮಾನ ಡಯಾಪ್ಟರ್ (D). ಈ ಮಸೂರಕ್ಕೆ P = {P} D. ಸಂಪರ್ಕದಲ್ಲಿರುವ ತೆಳು ಮಸೂರಗಳ ಸಾಮರ್ಥ್ಯಗಳು ಕೂಡುತ್ತವೆ, P = P₁ + P₂; ಇಂಥ ಎರಡು ಸೇರಿದರೆ f = {f2} cm. ಕಣ್ಣಿನ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಕನ್ನಡಕ ತಜ್ಞರು ಹೀಗೆಯೇ ಸಾಮರ್ಥ್ಯ ಕೂಡಿಸುತ್ತಾರೆ.",
  "t7":"ಒಂದು ವಕ್ರ ಮೇಲ್ಮೈಯಲ್ಲಿ ವಕ್ರೀಭವನ (n₁ → n₂): n₂/v − n₁/u = (n₂ − n₁)/R. ಮಸೂರ ಎಂದರೆ ಇಂಥ ಎರಡು ಮೇಲ್ಮೈಗಳು ಒಂದರ ನಂತರ ಒಂದು; ಎರಡನ್ನೂ ಸೇರಿಸಿದರೆ ಮಸೂರ ತಯಾರಕರ ಸೂತ್ರ ಸಿಗುತ್ತದೆ.",
  "q5":"ಒಂದು ತೆಳು ದ್ವಿಪೀನ ಮಸೂರ n = {n} ಇರುವ ಗಾಜಿನಿಂದ ಮಾಡಲಾಗಿದೆ. ಎರಡೂ ಮೇಲ್ಮೈಗಳ ವಕ್ರತಾ ತ್ರಿಜ್ಯ {R} cm. ಅದರ ಸಂಗಮ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5p":"ಒಂದು ಸಮತಲ-ಪೀನ ಮಸೂರ n = {n} ಇರುವ ಗಾಜಿನಿಂದ ಮಾಡಲಾಗಿದೆ. ವಕ್ರ ಮೇಲ್ಮೈಯ ತ್ರಿಜ್ಯ {R} cm, ಇನ್ನೊಂದು ಚಪ್ಪಟೆ. ಅದರ ಸಂಗಮ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"{a} cm ಮತ್ತು {b} cm ಸಂಗಮ ದೂರಗಳ ಎರಡು ತೆಳು ಮಸೂರಗಳನ್ನು ಸಂಪರ್ಕದಲ್ಲಿ ಇಡಲಾಗಿದೆ. ಸಂಯೋಜನೆಯ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಸಂಗಮ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"ಗಾಳಿಯಲ್ಲಿನ ಒಂದು ಬಿಂದು ವಸ್ತು ಉದ್ದ ಗಾಜಿನ ಸರಳಿನ (n = 1.5, R = +{R} cm) ಪೀನ ಮೇಲ್ಮೈಯಿಂದ {d} cm ಮುಂದಿದೆ. ಗಾಜಿನೊಳಗೆ ಪ್ರತಿಬಿಂಬ ಎಲ್ಲಿ ಉಂಟಾಗುತ್ತದೆ?"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, foc = words for the focal length
kw:{
  en:{law:["lens maker","lensmaker","lenses in contact","combination of lenses","power of a lens","lens","convex","concave","focal length","magnif","mirror","image distance","object distance","real image","virtual image","1/f"],
    ex:{rearview:["rear-view","rear view","rearview","convex mirror","wing mirror","side mirror","security mirror"],magnifier:["magnifying","magnifier","hand lens","ant","stamp","reading glass"],camera:["camera","eye ","photo"],projector:["projector","slide","screen","cinema"],headlight:["headlight","head light","reflector","car light","concave mirror"]},
    param:{f:["focal"],u:["distance","object"]},foc:["focal","f =","f="]},
  es:{law:["fabricante de lentes","lentes en contacto","potencia de una lente","lente","convexa","cóncav","distancia focal","espejo","aumento","imagen real","imagen virtual","lupa"],
    ex:{rearview:["retrovisor","espejo convexo"],magnifier:["lupa","hormiga","sello"],camera:["cámara","ojo","foto"],projector:["proyector","diapositiva","pantalla"],headlight:["faro","reflector","espejo cóncavo"]},
    param:{f:["focal"],u:["distancia del objeto"]},foc:["focal"]},
  hi:{law:["लेंस-निर्माता","लेंस निर्माता","लेंस की क्षमता","लेंसों का संयोजन","लेंस","उत्तल","अवतल","फोकस दूरी","दर्पण","आवर्धन","प्रतिबिंब"],
    ex:{rearview:["उत्तल दर्पण","पीछे देखने"],magnifier:["आवर्धक","चींटी","डाक टिकट"],camera:["कैमरा","आँख","आंख"],projector:["प्रोजेक्टर","स्लाइड","पर्दे","परदे"],headlight:["हेडलाइट","परावर्तक","अवतल दर्पण"]},
    param:{f:["फोकस दूरी"],u:["बिंब की दूरी"]},foc:["फोकस","फ़ोकस"]},
  te:{law:["కటక తయారీదారు","కటక సామర్థ్య","కటకాల సంయోగ","కటక","కుంభాకార","పుటాకార","నాభ్యంతర","దర్పణ","ఆవర్ధన","ప్రతిబింబ"],
    ex:{rearview:["కుంభాకార దర్పణ","వెనుక చూసే"],magnifier:["భూతద్దం","చీమ","స్టాంపు"],camera:["కెమెరా","కన్ను"],projector:["ప్రొజెక్టర్","స్లయిడ్","తెరపై"],headlight:["హెడ్‌లైట్","హెడ్ లైట్","పరావర్తక","పుటాకార దర్పణం"]},
    param:{f:["నాభ్యంతర"],u:["వస్తు దూరం"]},foc:["నాభ్యంతర","నాభి"]},
  ta:{law:["லென்ஸ் உருவாக்குநர்","லென்ஸின் திறன்","லென்ஸ்களின் சேர்க்கை","லென்ஸ்","குவி லென்ஸ்","குழி ஆடி","குவி ஆடி","குவியத் தொலைவு","உருப்பெருக்க","பிம்ப"],
    ex:{rearview:["குவி ஆடி","பின்னோக்கும்"],magnifier:["உருப்பெருக்கி","எறும்பு","தபால் தலை"],camera:["கேமரா","புகைப்பட"],projector:["புரொஜெக்டர்","ப்ரொஜெக்டர்","திரையில்"],headlight:["முகப்பு விளக்கு","ஹெட்லைட்","குழி ஆடி"]},
    param:{f:["குவியத் தொலைவு"],u:["பொருளின் தொலைவு"]},foc:["குவியத் தொலைவு","குவிய"]},
  kn:{law:["ಮಸೂರ ತಯಾರಕರ","ಮಸೂರದ ಸಾಮರ್ಥ್ಯ","ಮಸೂರಗಳ ಸಂಯೋಜನೆ","ಮಸೂರ","ಪೀನ","ನಿಮ್ನ","ಸಂಗಮ ದೂರ","ದರ್ಪಣ","ವರ್ಧನೆ","ಪ್ರತಿಬಿಂಬ"],
    ex:{rearview:["ಪೀನ ದರ್ಪಣ","ಹಿಂದೆ ನೋಡುವ"],magnifier:["ಭೂತಗನ್ನಡಿ","ಇರುವೆ","ಅಂಚೆ ಚೀಟಿ"],camera:["ಕ್ಯಾಮೆರಾ","ಕಣ್ಣು"],projector:["ಪ್ರೊಜೆಕ್ಟರ್","ಪರದೆ","ಸ್ಲೈಡ್"],headlight:["ಹೆಡ್‌ಲೈಟ್","ಹೆಡ್ ಲೈಟ್","ಪ್ರತಿಫಲಕ","ನಿಮ್ನ ದರ್ಪಣ"]},
    param:{f:["ಸಂಗಮ ದೂರ"],u:["ವಸ್ತುವಿನ ದೂರ"]},foc:["ಸಂಗಮ","ನಾಭಿ"]}
}
});
})(window.TB);
