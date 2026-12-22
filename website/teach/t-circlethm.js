// Circle Theorems: Chords, Angles, Cyclic Quadrilaterals & Tangents — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='circlethm', tx=TB.tr(ID);
const dist=(P,Q)=>Math.hypot(Q[0]-P[0],Q[1]-P[1]);
const angAt=(P,Q,R)=>{ const a=Math.atan2(P[1]-Q[1],P[0]-Q[0]), b=Math.atan2(R[1]-Q[1],R[0]-Q[0]); let d=Math.abs(a-b)/RAD; if(d>180) d=360-d; return d; };
const MODE={bridge:'chord',theatre:'arc',pond:'cyc',wheel:'tan',lamp:'two',park:'tri'};
TB.topic({
id:ID, subj:'math', ord:132, short:"∠A⁠O⁠B = 2 × ∠A⁠P⁠B",
route:[{kw:'cb',s:12}],   // circle-theorem words beat derivative tangents and the arc-length topic
hint:["length","angle"],
formula:'∠A⁠O⁠B = 2 × ∠A⁠P⁠B',
params:{ r:{l:'p.r',u:'m',min:0.1,max:50,step:0.1,kind:'length'}, d:{l:'p.d',u:'m',min:0,max:150,step:0.1,kind:'length'},
  th:{l:'p.th',u:'°',min:20,max:320,step:1,kind:'angle'}, u:{l:'p.u',u:'°',min:0,max:360,step:1} },
examples:[
  {id:'bridge',set:{r:10,d:6,th:100,u:180}},
  {id:'theatre',set:{r:8,d:0,th:100,u:180}},
  {id:'pond',set:{r:5,d:0,th:120,u:120}},
  {id:'wheel',set:{r:0.35,d:1,th:90,u:90}},
  {id:'lamp',set:{r:6,d:10,th:90,u:180}},
  {id:'park',set:{r:20,d:0,th:140,u:180}}
],
calc(p){ const r=Math.max(+p.r||1,0.01), th=clamp(+p.th||90,1,359), u=clamp(+p.u||0,0,360);
  const dc=clamp(+p.d||0,0,r*0.999), chord=2*Math.sqrt(Math.max(r*r-dc*dc,0));
  const k=Math.max((+p.d||0)/r,1.0001), dt=k*r, tl=Math.sqrt(dt*dt-r*r), tang=2*Math.asin(1/k)/RAD;
  return {r,th,u,dc,chord,dt,tl,tang,ins:th/2}; },
geo(p,r,ex){ // unit-circle positions (radians) for each mode
  const m=MODE[ex.id], D=RAD; const pt=a=>[Math.cos(a*D),Math.sin(a*D)];
  if(m==='arc'){ const A=-90-r.th/2, B=-90+r.th/2, P=B+(r.u/360)*(360-r.th); return {A:pt(A),B:pt(B),P:pt(P)}; }
  if(m==='cyc'){ const B=330, Dd=200, A=Dd+(5+r.u/360*120), C=330+(5+r.th/320*220); const o={A:pt(A),B:pt(B),C:pt(C),D:pt(Dd)}; o.ang=[angAt(o.D,o.A,o.B),angAt(o.A,o.B,o.C),angAt(o.B,o.C,o.D),angAt(o.C,o.D,o.A)]; return o; }
  if(m==='tri'){ const A=pt(210), B=pt(330), C=pt(30+(r.th-20)/300*120), a=dist(B,C), b=dist(A,C), c=dist(A,B), s=(a+b+c)/2, ar=Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))/2;
    const I=[(a*A[0]+b*B[0]+c*C[0])/(a+b+c),(a*A[1]+b*B[1]+c*C[1])/(a+b+c)]; return {A,B,C,I,ri:ar/s,sides:[a,b,c],ang:[angAt(C,A,B),angAt(A,B,C),angAt(B,C,A)]}; }
  return {}; },
vals(p,r,ex){ const m=MODE[ex.id], g=this.geo(p,r,ex), M=v=>fmt(v)+' m', A=v=>fmt(v,1)+'°';
  if(m==='chord') return [[tx('p.r'),M(r.r)],[tx('v.dc'),M(r.dc)],[tx('v.half'),M(r.chord/2)],[tx('v.chord'),M(r.chord)]];
  if(m==='arc') return [[tx('v.central'),A(r.th)],[tx('v.inscribed'),A(r.ins)],[tx('v.seat'),A(r.u)]];
  if(m==='cyc') return [['∠A + ∠C',A(g.ang[0])+' + '+A(g.ang[2])+' = '+A(g.ang[0]+g.ang[2])],['∠B + ∠D',A(g.ang[1])+' + '+A(g.ang[3])+' = '+A(g.ang[1]+g.ang[3])]];
  if(m==='tan') return [[tx('p.r'),M(r.r)],[tx('v.contact'),'90°'],[tx('v.turn'),M(2*Math.PI*r.r)]];
  if(m==='two') return [[tx('v.op'),M(r.dt)],[tx('p.r'),M(r.r)],[tx('v.tl'),M(r.tl)+' = '+M(r.tl)],[tx('v.tang'),A(r.tang)]];
  return [[tx('v.R'),M(r.r)],[tx('v.ri'),M(g.ri*r.r)],[tx('v.angs'),g.ang.map(A).join(', ')]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const E=(x,y)=>Math.abs(x-N(y))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', out=[], m=MODE[ex.id], g=this.geo(p,r,ex), F=v=>fmt(v), A=v=>fmt(v,1), N=v=>+String(fmt(v)).replace(/,/g,''), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(m==='chord'){
    out.push(S('ch0',{r:F(r.r),d:F(r.dc)})+(p.d>=r.r?' '+S('ch0x'):''));
    out.push(S('ch1'));
    out.push(S('ch2',{r:F(r.r),d:F(r.dc),eq:E(Math.sqrt(N(r.r)**2-N(r.dc)**2),r.chord/2),h:F(r.chord/2)}));
    out.push(S('ch3',{h:F(r.chord/2),eq:E(2*N(r.chord/2),r.chord),c:F(r.chord)}));
    out.push(S('chTry')); }
  else if(m==='arc'){
    out.push(S('ar0',{th:A(r.th)}));
    out.push(S('ar1'));
    const dia=Math.abs(r.th-180)<0.5; out.push(S('ar2',{th:A(r.th),i:A(r.ins)})+' '+S(dia?'arDia':'arSame'));
    out.push(S('arTry')); }
  else if(m==='cyc'){
    out.push(S('cy0'));
    out.push(S('cy1'));
    out.push(S('cy2',{a:A(g.ang[0]),c:A(g.ang[2]),e1:Math.abs(+A(g.ang[0])+ +A(g.ang[2])-180)<1e-9?'=':'≈',b:A(g.ang[1]),d:A(g.ang[3]),e2:Math.abs(+A(g.ang[1])+ +A(g.ang[3])-180)<1e-9?'=':'≈'}));
    out.push(S('cy3'));
    out.push(S('cyTry')); }
  else if(m==='tan'){
    out.push(S('tn0',{r:F(r.r)}));
    out.push(S('tn1'));
    out.push(S('tn2',{r:F(r.r),c:F(2*Math.PI*r.r)}));
    out.push(S('tnTry')); }
  else if(m==='two'){ const ins=(+p.d||0)<=r.r;
    out.push(S('tw0',{d:F(r.dt),r:F(r.r)})+(ins?' '+S('tw0x'):''));
    out.push(S('tw1'));
    out.push(ins?S('twNo'):S('tw2',{d:F(r.dt),r:F(r.r),eq:E(Math.sqrt(N(r.dt)**2-N(r.r)**2),r.tl),t:F(r.tl),a:A(r.tang)}));
    out.push(S('twTry')); }
  else {
    out.push(S('pk0',{r:F(r.r)}));
    out.push(S('pk1'));
    out.push(S('pk2',{angs:g.ang.map(A).join('°, ')+'°',ri:F(g.ri*r.r)}));
    out.push(S('pkTry')); }
  return out; },
talk(p,r,ex){ const m=MODE[ex.id], g=this.geo(p,r,ex), F=v=>fmt(v), A=v=>fmt(v,1);
  if(m==='chord') return [tx('t1.chord',{r:F(r.r),d:F(r.dc),h:F(r.chord/2),c:F(r.chord)}),tx('t2.chord'),tx('t3.chord'),tx('t4.chord')];
  if(m==='arc') return [tx('t1.arc',{c:A(r.th),i:A(r.ins)}),tx(Math.abs(r.th-180)<0.5?'t2.semi':'t2.arc'),tx('t3.arc'),tx('t4.arc')];
  if(m==='cyc') return [tx('t1.cyc',{a:A(g.ang[0]),c:A(g.ang[2]),b:A(g.ang[1]),d:A(g.ang[3])}),tx('t2.cyc'),tx('t3.cyc'),tx('t4.cyc')];
  if(m==='tan') return [tx('t1.tan',{r:F(r.r)}),tx('t2.tan'),tx('t3.tan'),tx('t4.tan')];
  if(m==='two') return [tx('t1.two',{d:F(r.dt),r:F(r.r),l:F(r.tl)}),tx('t2.two',{a:A(r.tang)}),tx('t3.two'),tx('t4.two')];
  return [tx('t1.tri',{R:F(r.r),ri:F(g.ri*r.r)}),tx('t2.tri'),tx('t3.tri'),tx('t4.tri')]; },
draw(c,W,H,p,r,t,ex){
  const m=MODE[ex.id], g=this.geo(p,r,ex), fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.55,0,1);
  sky(c,W,H);
  let R=190, cx=300, cy=290; if(m==='two'){ const kk=r.dt/r.r; R=Math.min(190,560/(kk+1)); cx=50+R; }
  if(m==='tan'){ R=150; cx=300; cy=330; }
  const S=P=>[cx+R*P[0],cy-R*P[1]];
  // scenery
  if(m==='chord'){ c.fillStyle='#4fc3f7'; c.globalAlpha=0.35; c.fillRect(0,cy+r.dc/r.r*R,W,H); c.globalAlpha=1; }
  if(m==='cyc'){ c.fillStyle='#4fc3f7'; c.globalAlpha=0.3; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.globalAlpha=1; }
  if(m==='tan'){ c.fillStyle='#78909c'; c.fillRect(0,cy+R,W,H-cy-R); }
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,cy,5,0,7); c.fill(); label(c,'O',cx-18,cy-14,THEME.ink,14);
  if(m==='chord'){ const dd=r.dc/r.r, hh=Math.sqrt(Math.max(1-dd*dd,0)), y=cy+dd*R*0.0+dd*R, A=[cx-hh*R,y], B=[cx+hh*R,y], M=[cx,y];
    c.strokeStyle='#8d6e63'; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,Math.atan2(y-cy,hh*R),Math.atan2(y-cy,-hh*R),true); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke();
    const f=k; c.strokeStyle=THEME.vel; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx,cy+(y-cy)*f); c.stroke(); c.setLineDash([]);
    if(f>=1){ c.strokeStyle=THEME.vel; c.lineWidth=2; c.strokeRect(cx,y-12,12,12); }
    c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...B); c.stroke();
    label(c,'d = '+fmt(r.dc)+' m',cx-70,(cy+y)/2,THEME.vel,15); label(c,'r = '+fmt(r.r)+' m',(cx+B[0])/2+30,(cy+y)/2-10,THEME.force,15);
    label(c,fmt(r.chord/2)+' m',(A[0]+M[0])/2,y+24,THEME.gold,14); label(c,fmt(r.chord/2)+' m',(B[0]+M[0])/2,y+24,THEME.gold,14);
    readout(c,['(½ AB)² = r² − d²',`½ AB = √(${fmt(r.r)}² − ${fmt(r.dc)}²) = ${fmt(r.chord/2)} m`,`AB = ${fmt(r.chord)} m`],W-380,24);
  } else if(m==='arc'){ const A=S(g.A), B=S(g.B), Pm=r.u/360, P=S(g.P);
    c.strokeStyle=THEME.good; c.lineWidth=8; c.beginPath(); c.arc(cx,cy,R,Math.atan2(A[1]-cy,A[0]-cx),Math.atan2(B[1]-cy,B[0]-cx),true); c.stroke();
    c.fillStyle='#8d6e63'; c.fillRect((A[0]+B[0])/2-50,Math.max(A[1],B[1])+12,100,14);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(cx,cy); c.lineTo(...B); c.stroke();
    // seats: a moving viewer (others faint) — same angle everywhere
    for(let i=0;i<5;i++){ const uu=((i+0.5)/5); const a0=-90+r.th/2+uu*(360-r.th), Q=S([Math.cos(a0*RAD),Math.sin(a0*RAD)]); c.fillStyle=THEME.muted; c.beginPath(); c.arc(Q[0],Q[1],5,0,7); c.fill(); }
    const a1=-90+r.th/2+(fin?Pm:((Pm+ph*0.6)%1))*(360-r.th), P2=S([Math.cos(a1*RAD),Math.sin(a1*RAD)]);
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(...P2); c.lineTo(...B); c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(P2[0],P2[1],8,0,7); c.fill(); label(c,'P',P2[0]+(P2[0]>cx?18:-18),P2[1]-16,THEME.force,15);
    label(c,'A',A[0]-16,A[1]+16,THEME.ink,14); label(c,'B',B[0]+16,B[1]+16,THEME.ink,14);
    label(c,fmt(r.th,1)+'°',cx,cy+34,THEME.vel,16); label(c,fmt(r.ins,1)+'°',P2[0]+(cx-P2[0])*0.22,P2[1]+(cy-P2[1])*0.22,THEME.force,16);
    readout(c,['∠A⁠O⁠B = '+fmt(r.th,1)+'°','∠A⁠P⁠B = ½ ∠A⁠O⁠B = '+fmt(r.ins,1)+'°',tx('c.same')],W-360,24);
  } else if(m==='cyc'){ const P=['A','B','C','D'].map(L=>S(g[L])), f=clamp(k*1.2,0,1);
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); P.forEach((Q,i)=>{ if(i/4<=f) i?c.lineTo(...Q):c.moveTo(...Q); }); if(f>=1) c.closePath(); c.stroke();
    P.forEach((Q,i)=>{ c.fillStyle='#ffe082'; c.beginPath(); c.arc(Q[0],Q[1],9,0,7); c.fill(); const dx=Q[0]-cx, dy=Q[1]-cy, L=Math.hypot(dx,dy)||1;
      label(c,'ABCD'[i],Q[0]+dx/L*24,Q[1]+dy/L*24,THEME.ink,14); label(c,fmt(g.ang[i],1)+'°',Q[0]-dx/L*44,Q[1]-dy/L*44,i%2?THEME.vel:THEME.force,14); });
    readout(c,[`∠A + ∠C = ${fmt(g.ang[0],1)}° + ${fmt(g.ang[2],1)}° = ${fmt(g.ang[0]+g.ang[2],1)}°`,`∠B + ∠D = ${fmt(g.ang[1],1)}° + ${fmt(g.ang[3],1)}° = ${fmt(g.ang[1]+g.ang[3],1)}°`],W-420,24);
  } else if(m==='tan'){ const roll=fin?0:(t*0.8)%6.283, ox=cx+(fin?0:Math.sin(t*0.6)*60);
    c.save(); c.translate(ox-cx,0); c.strokeStyle=THEME.muted; c.lineWidth=2; for(let i=0;i<8;i++){ const a=roll+i*Math.PI/4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a)); c.stroke(); } c.restore();
    const T=[ox,cy+R]; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(40,T[1]); c.lineTo(W-40,T[1]); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(ox,cy); c.lineTo(...T); c.stroke(); c.strokeStyle=THEME.force; c.lineWidth=2; c.strokeRect(ox,T[1]-14,14,14);
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(ox,cy,6,0,7); c.fill();
    label(c,'r = '+fmt(r.r)+' m',ox+60,cy+R/2,THEME.force,15); label(c,tx('c.tangent'),W-160,T[1]-20,THEME.gold,15); label(c,'90°',ox+40,T[1]-30,THEME.good,15);
    readout(c,[tx('c.perp'),tx('c.one')],W-420,24);
  } else if(m==='two'){ const kk=r.dt/r.r, P=[cx+kk*R,cy], a=Math.acos(1/kk), T1=[cx+R*Math.cos(a),cy-R*Math.sin(a)], T2=[cx+R*Math.cos(a),cy+R*Math.sin(a)], f=k;
    c.fillStyle='#4fc3f7'; c.globalAlpha=0.3; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.globalAlpha=1;
    c.strokeStyle=THEME.gold; c.lineWidth=4; [T1,T2].forEach(T=>{ c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(T[0]-P[0])*f,P[1]+(T[1]-P[1])*f); c.stroke(); });
    c.strokeStyle=THEME.force; c.lineWidth=2; [T1,T2].forEach(T=>{ c.beginPath(); c.moveTo(cx,cy); c.lineTo(...T); c.stroke(); });
    c.setLineDash([6,5]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...P); c.stroke(); c.setLineDash([]);
    c.fillStyle='#ffca28'; c.fillRect(P[0]-4,P[1]-40,8,40); c.beginPath(); c.arc(P[0],P[1]-44,9,0,7); c.fill();
    label(c,'P',P[0]+18,P[1]+14,THEME.ink,14); label(c,'T₁',T1[0]-6,T1[1]-22,THEME.ink,14); label(c,'T₂',T2[0]-6,T2[1]+22,THEME.ink,14);
    if(f>=1){ label(c,fmt(r.tl)+' m',(P[0]+T1[0])/2+10,(P[1]+T1[1])/2-18,THEME.gold,15); label(c,fmt(r.tl)+' m',(P[0]+T2[0])/2+10,(P[1]+T2[1])/2+18,THEME.gold,15); }
    readout(c,['PT₁ = PT₂ = √(OP² − r²)',`= √(${fmt(r.dt)}² − ${fmt(r.r)}²) = ${fmt(r.tl)} m`,`∠T₁PT₂ = ${fmt(r.tang,1)}°`],W-370,24);
  } else { const A=S(g.A), B=S(g.B), C=S(g.C), I=S(g.I), f=k;
    c.fillStyle='#81c784'; c.globalAlpha=0.35; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.fill(); c.globalAlpha=1;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.arc(I[0],I[1],g.ri*R*f,0,7); c.stroke(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(I[0],I[1],5,0,7); c.fill();
    c.fillStyle='#4fc3f7'; c.globalAlpha=0.25; c.beginPath(); c.arc(I[0],I[1],g.ri*R*f,0,7); c.fill(); c.globalAlpha=1;
    label(c,'I',I[0]+14,I[1]-12,THEME.vel,14); [['A',A],['B',B],['C',C]].forEach(([L,P])=>label(c,L,P[0]+(P[0]-cx)*0.1,P[1]+(P[1]-cy)*0.1,THEME.ink,14));
    readout(c,[tx('c.circum')+': R = '+fmt(r.r)+' m',tx('c.in')+': r = '+fmt(g.ri*r.r)+' m',tx('c.oi')],W-400,24);
  } },
problems(p,r,ex){ const m=MODE[ex.id], g=this.geo(p,r,ex), F=v=>fmt(v), A=v=>fmt(v,1); let cur;
  if(m==='chord') cur={from:true,q:tx('q1.chord',{r:F(r.r),d:F(r.dc)}),steps:[tx('s.perp'),`(½ AB)² = ${F(r.r)}² − ${F(r.dc)}² = ${F(r.r*r.r-r.dc*r.dc)}`,`½ AB = ${F(r.chord/2)} m`],ans:`AB = ${F(r.chord)} m`};
  else if(m==='arc') cur={from:true,q:tx('q1.arc',{c:A(r.th)}),steps:[tx('s.half'),`∠A⁠P⁠B = ½ × ${A(r.th)}°`],ans:`${A(r.ins)}°`};
  else if(m==='cyc') cur={from:true,q:tx('q1.cyc',{a:A(g.ang[0]),b:A(g.ang[1])}),steps:[tx('s.cyc'),`∠C = 180° − ${A(g.ang[0])}°`,`∠D = 180° − ${A(g.ang[1])}°`],ans:`∠C = ${A(180-g.ang[0])}°, ∠D = ${A(180-g.ang[1])}°`};
  else if(m==='tan') cur={from:true,q:tx('q1.tan',{r:F(r.r)}),steps:[tx('s.tan'),'∠O⁠T⁠X = 90°'],ans:tx('a1.tan',{r:F(r.r)})};
  else if(m==='two') cur={from:true,q:tx('q1.two',{d:F(r.dt),r:F(r.r)}),steps:[tx('s.tan'),`PT² = OP² − r² = ${F(r.dt)}² − ${F(r.r)}² = ${F(r.dt*r.dt-r.r*r.r)}`],ans:`PT₁ = PT₂ = ${F(r.tl)} m`};
  else cur={from:true,q:tx('q1.tri',{a:A(g.ang[0]),b:A(g.ang[1])}),steps:[tx('s.tri'),`∠C = 180° − ${A(g.ang[0])}° − ${A(g.ang[1])}°`],ans:`∠C = ${A(g.ang[2])}°`};
  const T=pick([[13,5,12],[10,6,8],[25,7,24],[17,8,15]]);
  const q2={q:tx('q2',{r:T[0],d:T[1]}),steps:[tx('s.perp'),`(½ AB)² = ${T[0]}² − ${T[1]}² = ${T[2]*T[2]}`],ans:`AB = ${2*T[2]} cm`};
  const cA=pick([70,84,100,130,150]);
  const q3={q:tx('q3',{c:cA}),steps:[tx('s.half'),`½ × ${cA}° = ${cA/2}°`],ans:`${cA/2}°`};
  const x4=pick([65,72,85,98,110]);
  const q4={q:tx('q4',{a:x4}),steps:[tx('s.cyc'),`180° − ${x4}° = ${180-x4}°`],ans:`${180-x4}°`};
  const T5=pick([[5,13,12],[6,10,8],[7,25,24],[8,17,15]]);
  const q5={q:tx('q5',{r:T5[0],d:T5[1]}),steps:[tx('s.tan'),`PT² = ${T5[1]}² − ${T5[0]}² = ${T5[2]*T5[2]}`],ans:`${T5[2]} cm`};
  const x6=pick([28,35,42,55,63]);
  const q6={q:tx('q6',{a:x6}),steps:[tx('s.semi'),`180° − 90° − ${x6}° = ${90-x6}°`],ans:`${90-x6}°`};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const m=MODE[x.ex.id];
  const L=nums.filter(n=>n.kind==='length'), A=nums.filter(n=>n.kind==='angle'); const v=n=>n.v*(n.f||1);
  if(!L.length&&!A.length){ const bare=nums.filter(n=>!n.kind); bare.forEach(n=>n.kind='used'); bare.forEach(n=>L.push(n)); }
  // the length nearest a "radius" word is r, the other is d
  const rw=(x.KW.rad||[]).map(w=>{ const i=q.indexOf(w); return i; }).filter(i=>i>=0);
  const near=n=>rw.length?Math.min(...rw.map(i=>Math.abs(i-(n.at||0)))):1e9;
  let ri=0; if(L.length>1&&rw.length){ ri=near(L[0])<=near(L[1])?0:1; }
  if(L[ri]) setP('r',v(L[ri])); if(L[1-ri]&&L.length>1) setP('d',v(L[1-ri]));
  if(A[0]) setP('th',m==='arc'&&x.has(q,x.KW.insc||[])&&!x.has(q,x.KW.cen||[])?2*A[0].v:A[0].v); },
tests:[
  ["en","arch bridge: circle radius 10 m, chord 6 m from the centre","bridge",{"r":10,"d":6}],
  ["en","theatre seats on a circle: angle at the centre 100°, angle subtended at the circumference","theatre",{"th":100}],
  ["en","cyclic quadrilateral: four lamps round a pond of radius 5 m","pond",{"r":5}],
  ["en","bicycle wheel radius 0.35 m touches the road: tangent perpendicular to radius","wheel",{"r":0.35}],
  ["en","two tangents from a lamp post 10 m from the centre of a round pond, radius 6 m","lamp",{"r":6,"d":10}],
  ["en","incircle and circumcircle of a triangle, circumradius 20 m","park",{"r":20}],
  ["es","puente en arco: radio 10 m, cuerda a 6 m del centro","bridge",{"r":10,"d":6}],
  ["es","dos tangentes desde una farola a 10 m del centro de un estanque de radio 6 m","lamp",{"r":6,"d":10}],
  ["hi","चक्रीय चतुर्भुज: 5 m त्रिज्या वाले तालाब के चारों ओर चार दीपक","pond",{"r":5}],
  ["hi","सड़क पहिये की स्पर्श रेखा है, त्रिज्या 0.35 m, स्पर्श रेखा त्रिज्या पर लंब","wheel",{"r":0.35}],
  ["te","వృత్త కేంద్రం వద్ద కోణం 100°, పరిధిపై కోణం: థియేటర్ సీట్లు","theatre",{"th":100}],
  ["te","వంతెన వంపు: వ్యాసార్ధం 10 m, జ్యా కేంద్రం నుండి 6 m","bridge",{"r":10,"d":6}],
  ["ta","முக்கோணப் பூங்காவின் உள்வட்டம், சுற்றுவட்டம், ஆரம் 20 m","park",{"r":20}],
  ["ta","வெளிப்புள்ளியிலிருந்து இரண்டு தொடுகோடுகள்: மையத்திலிருந்து 10 m, ஆரம் 6 m","lamp",{"r":6,"d":10}],
  ["kn","ವೃತ್ತದ ಕೇಂದ್ರದಲ್ಲಿ ಕೋನ 100°, ಪರಿಧಿಯಲ್ಲಿ ಕೋನ: ರಂಗಮಂದಿರದ ಆಸನಗಳು","theatre",{"th":100}],
  ["kn","ಚಕ್ರೀಯ ಚತುರ್ಭುಜ: ತ್ರಿಜ್ಯ 5 m ಕೊಳದ ಸುತ್ತ ನಾಲ್ಕು ದೀಪಗಳು","pond",{"r":5}]
],
i18n:{
 en:{
  "sw.ch0":"An arch bridge is part of a circle with radius {r} m (centre to edge). The road under it is a <b>chord</b> (a straight line joining two points on the circle), {d} m from the centre.","sw.ch0x":"(A chord must be closer than the radius, so the board uses just under it.)","sw.ch1":"A line from the centre that meets a chord at a right angle cuts it exactly <b>in half</b>. That makes a right triangle: radius, distance and half the chord.","sw.ch2":"Right-triangle rule: half-chord × half-chord = {r} × {r} − {d} × {d}, so half the chord {eq} {h} m.","sw.ch3":"The whole chord is 2 × {h} {eq} <b>{c} m</b>. The closer to the centre, the longer it gets; through the centre it is the diameter.","sw.chTry":"Try it: move the distance d toward 0 and watch the chord grow into the diameter.","sw.ar0":"Theatre seats lie on a circle round the stage edge AB. From the centre, AB takes up an angle of {th}°.","sw.ar1":"Circle rule: the angle at the <b>centre</b> is <b>twice</b> the angle seen from any point on the rest of the circle.","sw.ar2":"So from seat P the stage fills {th} ÷ 2 = <b>{i}°</b>, wherever P sits on that arc.","sw.arSame":"Every seat there sees the stage at the same angle.","sw.arDia":"AB is a diameter here, so the angle at P is a <b>right angle</b>.","sw.arTry":"Try it: move P along the circle: the angle at P stays the same.","sw.cy0":"Four lamps stand on the edge of a round pond. Joining them makes a <b>cyclic quadrilateral</b>: a four-sided shape with every corner on one circle.","sw.cy1":"Rule: <b>opposite</b> corners of such a shape always add to <b>180°</b> (a straight line).","sw.cy2":"Corners A and C: {a} + {c} {e1} 180. Corners B and D: {b} + {d} {e2} 180.","sw.cy3":"Why: each opposite pair together looks at the whole circle, 360° from the centre, and half of 360 is 180.","sw.cyTry":"Try it: move one lamp along the circle: two angles change, but each opposite pair still adds to 180°.","sw.tn0":"A wheel of radius {r} m rolls on a flat road. The road is a <b>tangent</b>: a line touching the circle at just one point.","sw.tn1":"Rule: a tangent always meets the radius at the touching point at a <b>right angle</b> (90°).","sw.tn2":"So the spoke straight down to the road is upright. One full turn rolls the wheel 2 × π × {r} ≈ <b>{c} m</b> (π, pi, is about 3.14).","sw.tnTry":"Try it: change the radius and watch the distance per turn grow in step.","sw.tw0":"A lamp post P stands {d} m from the centre of a round fountain of radius {r} m. Two straight lines from P just touch the circle (tangents).","sw.tw0x":"(P must be outside the circle for tangents.)","sw.tw1":"Rules: each tangent meets the radius at 90°, and the <b>two tangents from one point are equal</b> in length.","sw.twNo":"With P on the circle edge (or inside it) the tangents shrink to nothing: no real tangents can be drawn.","sw.tw2":"Right-triangle rule: tangent × tangent = {d} × {d} − {r} × {r}, so each tangent {eq} <b>{t} m</b>. They meet at P at {a}°.","sw.twTry":"Try it: move P farther away and watch the tangents get longer and the angle between them shrink.","sw.pk0":"A triangular park fits inside a circle of radius {r} m that passes through all 3 corners (the <b>circumcircle</b>).","sw.pk1":"Every triangle has an outside circle through its corners and an inside circle touching all 3 sides (the <b>incircle</b>), centred where the corner-halving lines meet.","sw.pk2":"Here the angles are {angs} (they add to 180°) and the inside circle has radius ≈ <b>{ri} m</b>.","sw.pkTry":"Try it: change the angle and watch the inside circle grow largest when the triangle is most even.",
  "name":"Circle Theorems: Chords, Angles & Tangents",
  "fsub":"perpendicular from the centre bisects a chord · angle in a semicircle = 90° · cyclic quadrilateral: opposite angles add to 180° · tangent ⟂ radius",
  "idea":"The centre controls everything: the angle an arc makes at the centre is twice the angle it makes anywhere on the rest of the circle.",
  "p.r":"radius r","p.d":"distance d from the centre","p.th":"angle at the centre","p.u":"position of P",
  "ex.bridge":"🌉 Arch bridge: chord and centre","ex.theatre":"🎭 Theatre seats: angles on an arc","ex.pond":"⛲ Lamps round a pond: cyclic quadrilateral","ex.wheel":"🚲 Wheel on the road: tangent","ex.lamp":"🏮 Two tangents from a lamp post","ex.park":"🔺 Triangular park: incircle and circumcircle",
  "v.dc":"distance of chord from O","v.half":"half chord","v.chord":"chord AB","v.central":"angle at the centre","v.inscribed":"angle at P","v.seat":"position of P","v.contact":"angle radius–road","v.turn":"distance per turn",
  "v.op":"distance OP","v.tl":"tangents PT₁, PT₂","v.tang":"angle between tangents","v.R":"circumradius","v.ri":"inradius","v.angs":"angles A, B, C",
  "t1.chord":"The perpendicular from O cuts the chord in half: half-chord² = r² − d² = {r}² − {d}², so half-chord = {h} m and the chord is {c} m.",
  "t2.chord":"Converse: the perpendicular bisector of any chord passes through the centre. Two chords' bisectors meet at the centre: that is how to find the centre of a broken plate.",
  "t3.chord":"Equal chords are equally far from the centre, and equal chords make equal angles at the centre.",
  "t4.chord":"Ask: move the chord closer to the centre. What happens to its length? (It grows; the longest chord is the diameter.)",
  "t1.arc":"Arc AB makes {c}° at the centre and {i}° at P: the angle at the centre is twice the angle at the circumference.",
  "t2.arc":"Every seat on the same arc sees the stage at the same angle: angles in the same segment are equal.",
  "t2.semi":"Here AB is a diameter, so every angle at P is 90°: the angle in a semicircle is a right angle.",
  "t3.arc":"Ask: set the angle at the centre to 180°. What angle does every seat see? (90°: angle in a semicircle.)",
  "t4.arc":"Carpenters check a semicircle with a set square: the corner always touches the curve.",
  "t1.cyc":"All four corners lie on one circle, so opposite angles add to 180°: {a}° + {c}° and {b}° + {d}°.",
  "t2.cyc":"Converse: if a pair of opposite angles of a quadrilateral adds to 180°, its four corners lie on a circle (it is cyclic).",
  "t3.cyc":"Why? ∠A and ∠C stand on two arcs that together make the whole circle: their central angles add to 360°, so the angles add to 180°.",
  "t4.cyc":"Ask: can a parallelogram that is not a rectangle be cyclic? (No: its opposite angles are equal, so they would both be 90°.)",
  "t1.tan":"The road touches the wheel at one point only: it is a tangent. The spoke to that point (radius {r} m) is perpendicular to the road.",
  "t2.tan":"From a point inside the circle: no tangent; on the circle: exactly one; outside: exactly two.",
  "t3.tan":"Ask: why do the spokes not slip at the contact point? (The radius there is vertical: the wheel pushes straight down.)",
  "t4.tan":"A tangent is the limit of a secant whose two crossing points move together into one.",
  "t1.two":"P is {d} m from the centre and r = {r} m. Each tangent is √(OP² − r²) = {l} m: the two tangents from an outside point are equal.",
  "t2.two":"The angle between the tangents is {a}°. OP bisects it, and the radii to T₁ and T₂ make 90° with the tangents.",
  "t3.two":"Proof: triangles OT₁P and OT₂P have OT₁ = OT₂, OP common and right angles at T: they are congruent (R⁠H⁠S).",
  "t4.two":"Ask: walk the lamp post further away. What happens to the tangent length and to the angle between the tangents?",
  "t1.tri":"Every triangle has a circumcircle through its 3 corners (radius {R} m, centre where the perpendicular bisectors meet) and an incircle touching its 3 sides (radius {ri} m, centre I where the angle bisectors meet).",
  "t2.tri":"The incircle is the biggest round fountain that fits in the park; the circumcircle is the smallest round fence around it.",
  "t3.tri":"In a right triangle the circumcentre is the midpoint of the hypotenuse (angle in a semicircle).",
  "t4.tri":"Ask: where is the circumcentre of an obtuse triangle? (Outside the triangle.)",
  "q1.chord":"On the board: a circle of radius {r} m has a chord {d} m from the centre. How long is the chord?","s.perp":"The perpendicular from the centre bisects the chord",
  "q1.arc":"On the board: arc AB makes {c}° at the centre. What angle does it make at P on the circle?","s.half":"Angle at the circumference = ½ × angle at the centre",
  "q1.cyc":"On the board: in cyclic quadrilateral A⁠B⁠C⁠D, ∠A = {a}° and ∠B = {b}°. Find ∠C and ∠D.","s.cyc":"Opposite angles of a cyclic quadrilateral add to 180°",
  "q1.tan":"On the board: a wheel of radius {r} m stands on a road. What angle does the radius to the contact point make with the road?","s.tan":"A tangent is perpendicular to the radius at the point of contact","a1.tan":"90°, whatever the radius ({r} m)",
  "q1.two":"On the board: P is {d} m from the centre of a circle of radius {r} m. How long are the tangents from P?",
  "q1.tri":"On the board: the triangle in the circle has ∠A = {a}° and ∠B = {b}°. Find ∠C.","s.tri":"Angles of a triangle add to 180°",
  "q2":"A circle has radius {r} cm. A chord is {d} cm from the centre. How long is the chord?",
  "q3":"An arc makes {c}° at the centre. What angle does it make at a point on the rest of the circle?",
  "q4":"One angle of a cyclic quadrilateral is {a}°. What is the opposite angle?",
  "q5":"A point is {d} cm from the centre of a circle of radius {r} cm. How long is a tangent from that point?",
  "q6":"AB is a diameter and C is on the circle. ∠C⁠A⁠B = {a}°. Find ∠C⁠B⁠A.","s.semi":"∠A⁠C⁠B = 90° (angle in a semicircle)",
  "c.same":"same angle from every seat","c.tangent":"tangent","c.perp":"radius ⟂ tangent","c.one":"touches at one point","c.circum":"circumcircle","c.in":"incircle","c.oi":"bisectors meet at I"
 },
 es:{
  "sw.ch0":"Un puente en arco es parte de una circunferencia de radio {r} m (del centro al borde). La calle de debajo es una <b>cuerda</b> (una recta que une dos puntos de la circunferencia), a {d} m del centro.","sw.ch0x":"(Una cuerda debe estar más cerca que el radio, así que la pizarra usa un valor justo por debajo.)","sw.ch1":"Una recta desde el centro que corta una cuerda en ángulo recto la divide exactamente <b>por la mitad</b>. Eso forma un triángulo rectángulo: radio, distancia y media cuerda.","sw.ch2":"Regla del triángulo rectángulo: media cuerda × media cuerda = {r} × {r} − {d} × {d}, así que la media cuerda {eq} {h} m.","sw.ch3":"La cuerda entera es 2 × {h} {eq} <b>{c} m</b>. Cuanto más cerca del centro, más larga; si pasa por el centro es el diámetro.","sw.chTry":"Pruébalo: lleva la distancia d hacia 0 y mira cómo la cuerda crece hasta ser el diámetro.","sw.ar0":"Los asientos de un teatro están en una circunferencia alrededor del borde del escenario AB. Desde el centro, AB ocupa un ángulo de {th}°.","sw.ar1":"Regla de la circunferencia: el ángulo en el <b>centro</b> es el <b>doble</b> del ángulo visto desde cualquier punto del resto de la circunferencia.","sw.ar2":"Así que desde el asiento P el escenario ocupa {th} ÷ 2 = <b>{i}°</b>, esté donde esté P en ese arco.","sw.arSame":"Todos los asientos de ahí ven el escenario con el mismo ángulo.","sw.arDia":"Aquí AB es un diámetro, así que el ángulo en P es un <b>ángulo recto</b>.","sw.arTry":"Pruébalo: mueve P por la circunferencia: el ángulo en P no cambia.","sw.cy0":"Cuatro farolas están en el borde de un estanque redondo. Al unirlas se forma un <b>cuadrilátero cíclico</b>: una figura de cuatro lados con todas sus esquinas en una circunferencia.","sw.cy1":"Regla: las esquinas <b>opuestas</b> de esa figura siempre suman <b>180°</b> (una línea recta).","sw.cy2":"Esquinas A y C: {a} + {c} {e1} 180. Esquinas B y D: {b} + {d} {e2} 180.","sw.cy3":"Por qué: cada pareja opuesta, junta, abarca toda la circunferencia, 360° desde el centro, y la mitad de 360 es 180.","sw.cyTry":"Pruébalo: mueve una farola por la circunferencia: cambian dos ángulos, pero cada pareja opuesta sigue sumando 180°.","sw.tn0":"Una rueda de radio {r} m rueda por una calle plana. La calle es una <b>tangente</b>: una recta que toca la circunferencia en un solo punto.","sw.tn1":"Regla: una tangente siempre forma un <b>ángulo recto</b> (90°) con el radio en el punto donde toca.","sw.tn2":"Así que el rayo que baja derecho hasta la calle está vertical. Una vuelta completa hace avanzar la rueda 2 × π × {r} ≈ <b>{c} m</b> (π, pi, es más o menos 3.14).","sw.tnTry":"Pruébalo: cambia el radio y mira cómo la distancia por vuelta crece al mismo ritmo.","sw.tw0":"Una farola P está a {d} m del centro de una fuente redonda de radio {r} m. Dos rectas desde P apenas tocan la circunferencia (tangentes).","sw.tw0x":"(Para que haya tangentes, P debe estar fuera de la circunferencia.)","sw.tw1":"Reglas: cada tangente forma 90° con el radio, y las <b>dos tangentes desde un mismo punto miden lo mismo</b>.","sw.twNo":"Con P en el borde de la circunferencia (o dentro) las tangentes se encogen hasta nada: no se puede dibujar ninguna tangente real.","sw.tw2":"Regla del triángulo rectángulo: tangente × tangente = {d} × {d} − {r} × {r}, así que cada tangente {eq} <b>{t} m</b>. Se juntan en P formando {a}°.","sw.twTry":"Pruébalo: aleja P y mira cómo las tangentes se alargan y el ángulo entre ellas se achica.","sw.pk0":"Un parque triangular cabe dentro de una circunferencia de radio {r} m que pasa por sus 3 esquinas (la <b>circunferencia circunscrita</b>).","sw.pk1":"Todo triángulo tiene una circunferencia por fuera que pasa por sus esquinas y otra por dentro que toca los 3 lados (la <b>circunferencia inscrita</b>), con centro donde se cruzan las rectas que parten las esquinas por la mitad.","sw.pk2":"Aquí los ángulos miden {angs} (suman 180°) y la circunferencia de dentro tiene radio ≈ <b>{ri} m</b>.","sw.pkTry":"Pruébalo: cambia el ángulo y mira cómo la circunferencia de dentro es más grande cuando el triángulo es más parejo.",
  "name":"Teoremas de la circunferencia: cuerdas, ángulos y tangentes",
  "fsub":"la perpendicular desde el centro biseca una cuerda · ángulo inscrito en una semicircunferencia = 90° · cuadrilátero cíclico: ángulos opuestos suman 180° · tangente ⟂ radio",
  "idea":"El centro lo controla todo: el ángulo que un arco forma en el centro es el doble del que forma en cualquier punto del resto de la circunferencia.",
  "p.r":"radio r","p.d":"distancia d al centro","p.th":"ángulo central","p.u":"posición de P",
  "ex.bridge":"🌉 Puente en arco: cuerda y centro","ex.theatre":"🎭 Asientos de teatro: ángulos en un arco","ex.pond":"⛲ Farolas en un estanque: cuadrilátero cíclico","ex.wheel":"🚲 Rueda en la calle: tangente","ex.lamp":"🏮 Dos tangentes desde una farola","ex.park":"🔺 Parque triangular: circunferencias inscrita y circunscrita",
  "v.dc":"distancia de la cuerda a O","v.half":"media cuerda","v.chord":"cuerda AB","v.central":"ángulo central","v.inscribed":"ángulo en P","v.seat":"posición de P","v.contact":"ángulo radio–calle","v.turn":"distancia por vuelta",
  "v.op":"distancia OP","v.tl":"tangentes PT₁, PT₂","v.tang":"ángulo entre tangentes","v.R":"radio circunscrito","v.ri":"radio inscrito","v.angs":"ángulos A, B, C",
  "t1.chord":"La perpendicular desde O corta la cuerda por la mitad: (media cuerda)² = r² − d² = {r}² − {d}², así que la media cuerda mide {h} m y la cuerda {c} m.",
  "t2.chord":"Recíproco: la mediatriz de cualquier cuerda pasa por el centro. Las mediatrices de dos cuerdas se cortan en el centro: así se halla el centro de un plato roto.",
  "t3.chord":"Cuerdas iguales están a igual distancia del centro y forman ángulos centrales iguales.",
  "t4.chord":"Pregunta: acerca la cuerda al centro. ¿Qué pasa con su longitud? (Crece; la cuerda más larga es el diámetro.)",
  "t1.arc":"El arco AB forma {c}° en el centro y {i}° en P: el ángulo central es el doble del ángulo inscrito.",
  "t2.arc":"Todos los asientos del mismo arco ven el escenario con el mismo ángulo: los ángulos en el mismo segmento son iguales.",
  "t2.semi":"Aquí AB es un diámetro, así que todo ángulo en P mide 90°: el ángulo inscrito en una semicircunferencia es recto.",
  "t3.arc":"Pregunta: pon el ángulo central en 180°. ¿Qué ángulo ve cada asiento? (90°: ángulo en una semicircunferencia.)",
  "t4.arc":"Los carpinteros comprueban un semicírculo con una escuadra: la esquina siempre toca la curva.",
  "t1.cyc":"Las cuatro esquinas están en una circunferencia, así que los ángulos opuestos suman 180°: {a}° + {c}° y {b}° + {d}°.",
  "t2.cyc":"Recíproco: si un par de ángulos opuestos de un cuadrilátero suma 180°, sus cuatro vértices están en una circunferencia (es cíclico).",
  "t3.cyc":"¿Por qué? ∠A y ∠C abarcan dos arcos que juntos forman toda la circunferencia: sus ángulos centrales suman 360°, así que ellos suman 180°.",
  "t4.cyc":"Pregunta: ¿puede ser cíclico un paralelogramo que no es rectángulo? (No: sus ángulos opuestos son iguales, así que ambos serían de 90°.)",
  "t1.tan":"La calle toca la rueda en un solo punto: es una tangente. El rayo hasta ese punto (radio {r} m) es perpendicular a la calle.",
  "t2.tan":"Desde un punto interior: ninguna tangente; sobre la circunferencia: exactamente una; exterior: exactamente dos.",
  "t3.tan":"Pregunta: ¿por qué la rueda no resbala en el punto de contacto? (Allí el radio es vertical: la rueda empuja recto hacia abajo.)",
  "t4.tan":"Una tangente es el límite de una secante cuyos dos puntos de corte se juntan en uno.",
  "t1.two":"P está a {d} m del centro y r = {r} m. Cada tangente mide √(OP² − r²) = {l} m: las dos tangentes desde un punto exterior son iguales.",
  "t2.two":"El ángulo entre las tangentes es {a}°. OP lo biseca, y los radios a T₁ y T₂ forman 90° con las tangentes.",
  "t3.two":"Demostración: los triángulos OT₁P y OT₂P tienen OT₁ = OT₂, OP común y ángulos rectos en T: son congruentes (R⁠H⁠S).",
  "t4.two":"Pregunta: aleja la farola. ¿Qué pasa con la longitud de las tangentes y con el ángulo entre ellas?",
  "t1.tri":"Todo triángulo tiene una circunferencia circunscrita por sus 3 vértices (radio {R} m, centro donde se cortan las mediatrices) y una inscrita que toca sus 3 lados (radio {ri} m, centro I donde se cortan las bisectrices).",
  "t2.tri":"La inscrita es la fuente redonda más grande que cabe en el parque; la circunscrita es la cerca redonda más pequeña que lo rodea.",
  "t3.tri":"En un triángulo rectángulo el circuncentro es el punto medio de la hipotenusa (ángulo en una semicircunferencia).",
  "t4.tri":"Pregunta: ¿dónde está el circuncentro de un triángulo obtusángulo? (Fuera del triángulo.)",
  "q1.chord":"En la pizarra: una circunferencia de radio {r} m tiene una cuerda a {d} m del centro. ¿Cuánto mide la cuerda?","s.perp":"La perpendicular desde el centro biseca la cuerda",
  "q1.arc":"En la pizarra: el arco AB forma {c}° en el centro. ¿Qué ángulo forma en P sobre la circunferencia?","s.half":"Ángulo inscrito = ½ × ángulo central",
  "q1.cyc":"En la pizarra: en el cuadrilátero cíclico A⁠B⁠C⁠D, ∠A = {a}° y ∠B = {b}°. Halla ∠C y ∠D.","s.cyc":"Los ángulos opuestos de un cuadrilátero cíclico suman 180°",
  "q1.tan":"En la pizarra: una rueda de radio {r} m está sobre la calle. ¿Qué ángulo forma el radio al punto de contacto con la calle?","s.tan":"La tangente es perpendicular al radio en el punto de contacto","a1.tan":"90°, sea cual sea el radio ({r} m)",
  "q1.two":"En la pizarra: P está a {d} m del centro de una circunferencia de radio {r} m. ¿Cuánto miden las tangentes desde P?",
  "q1.tri":"En la pizarra: el triángulo inscrito tiene ∠A = {a}° y ∠B = {b}°. Halla ∠C.","s.tri":"Los ángulos de un triángulo suman 180°",
  "q2":"Una circunferencia tiene radio {r} cm. Una cuerda está a {d} cm del centro. ¿Cuánto mide la cuerda?",
  "q3":"Un arco forma {c}° en el centro. ¿Qué ángulo forma en un punto del resto de la circunferencia?",
  "q4":"Un ángulo de un cuadrilátero cíclico mide {a}°. ¿Cuánto mide el opuesto?",
  "q5":"Un punto está a {d} cm del centro de una circunferencia de radio {r} cm. ¿Cuánto mide una tangente desde ese punto?",
  "q6":"AB es un diámetro y C está en la circunferencia. ∠C⁠A⁠B = {a}°. Halla ∠C⁠B⁠A.","s.semi":"∠A⁠C⁠B = 90° (ángulo en una semicircunferencia)",
  "c.same":"mismo ángulo desde cada asiento","c.tangent":"tangente","c.perp":"radio ⟂ tangente","c.one":"toca en un punto","c.circum":"circunscrita","c.in":"inscrita","c.oi":"bisectrices se cortan en I"
 },
 hi:{
  "sw.ch0":"एक मेहराबदार पुल {r} m त्रिज्या (केंद्र से किनारे तक) वाले वृत्त का हिस्सा है। उसके नीचे की सड़क एक <b>जीवा</b> (वृत्त के दो बिंदुओं को जोड़ने वाली सीधी रेखा) है, जो केंद्र से {d} m दूर है।","sw.ch0x":"(जीवा त्रिज्या से पास होनी चाहिए, इसलिए बोर्ड उससे थोड़ा कम मान लेता है।)","sw.ch1":"केंद्र से निकली जो रेखा जीवा से समकोण पर मिलती है, वह उसे ठीक <b>आधा</b> काटती है। इससे एक समकोण त्रिभुज बनता है: त्रिज्या, दूरी और आधी जीवा।","sw.ch2":"समकोण त्रिभुज का नियम: आधी जीवा × आधी जीवा = {r} × {r} − {d} × {d}, इसलिए आधी जीवा {eq} {h} m।","sw.ch3":"पूरी जीवा 2 × {h} {eq} <b>{c} m</b> है। केंद्र के जितनी पास, उतनी लंबी; केंद्र से होकर जाए तो वह व्यास है।","sw.chTry":"करके देखो: दूरी d को 0 की ओर ले जाओ और जीवा को बढ़कर व्यास बनते देखो।","sw.ar0":"रंगमंच की सीटें मंच के किनारे AB के चारों ओर एक वृत्त पर हैं। केंद्र से AB {th}° का कोण बनाता है।","sw.ar1":"वृत्त का नियम: <b>केंद्र</b> पर बना कोण वृत्त के बाकी किसी भी बिंदु से देखे गए कोण का <b>दोगुना</b> होता है।","sw.ar2":"इसलिए सीट P से मंच {th} ÷ 2 = <b>{i}°</b> घेरता है, P उस चाप पर कहीं भी हो।","sw.arSame":"वहाँ की हर सीट से मंच एक ही कोण पर दिखता है।","sw.arDia":"यहाँ AB एक व्यास है, इसलिए P पर कोण <b>समकोण</b> है।","sw.arTry":"करके देखो: P को वृत्त पर खिसकाओ: P पर कोण वही रहता है।","sw.cy0":"एक गोल तालाब के किनारे चार दीपक खड़े हैं। इन्हें जोड़ने से एक <b>चक्रीय चतुर्भुज</b> बनता है: चार भुजाओं वाली आकृति जिसका हर कोना एक ही वृत्त पर है।","sw.cy1":"नियम: ऐसी आकृति के <b>आमने-सामने</b> के कोने हमेशा मिलकर <b>180°</b> (एक सरल रेखा) होते हैं।","sw.cy2":"कोने A और C: {a} + {c} {e1} 180। कोने B और D: {b} + {d} {e2} 180।","sw.cy3":"क्यों: आमने-सामने की हर जोड़ी मिलकर पूरे वृत्त को देखती है, केंद्र से 360°, और 360 का आधा 180 है।","sw.cyTry":"करके देखो: एक दीपक को वृत्त पर खिसकाओ: दो कोण बदलते हैं, पर आमने-सामने की हर जोड़ी फिर भी 180° रहती है।","sw.tn0":"{r} m त्रिज्या का एक पहिया समतल सड़क पर लुढ़कता है। सड़क एक <b>स्पर्श रेखा</b> है: वह रेखा जो वृत्त को सिर्फ़ एक बिंदु पर छूती है।","sw.tn1":"नियम: स्पर्श रेखा छूने वाले बिंदु पर त्रिज्या से हमेशा <b>समकोण</b> (90°) पर मिलती है।","sw.tn2":"इसलिए सड़क तक सीधी नीचे जाती तीली खड़ी है। एक पूरे चक्कर में पहिया 2 × π × {r} ≈ <b>{c} m</b> लुढ़कता है (π, पाई, लगभग 3.14 है)।","sw.tnTry":"करके देखो: त्रिज्या बदलो और देखो कि हर चक्कर की दूरी उसी हिसाब से बढ़ती है।","sw.tw0":"एक लैंप पोस्ट P, {r} m त्रिज्या वाले गोल फव्वारे के केंद्र से {d} m दूर है। P से दो सीधी रेखाएँ वृत्त को बस छूती हैं (स्पर्श रेखाएँ)।","sw.tw0x":"(स्पर्श रेखाओं के लिए P वृत्त के बाहर होना चाहिए।)","sw.tw1":"नियम: हर स्पर्श रेखा त्रिज्या से 90° पर मिलती है, और <b>एक बिंदु से खींची दो स्पर्श रेखाएँ लंबाई में बराबर</b> होती हैं।","sw.twNo":"P वृत्त के किनारे पर (या अंदर) हो तो स्पर्श रेखाएँ सिकुड़कर शून्य हो जाती हैं: कोई असली स्पर्श रेखा नहीं खींची जा सकती।","sw.tw2":"समकोण त्रिभुज का नियम: स्पर्श रेखा × स्पर्श रेखा = {d} × {d} − {r} × {r}, इसलिए हर स्पर्श रेखा {eq} <b>{t} m</b>। वे P पर {a}° पर मिलती हैं।","sw.twTry":"करके देखो: P को दूर ले जाओ और देखो कि स्पर्श रेखाएँ लंबी होती हैं और उनके बीच का कोण घटता है।","sw.pk0":"एक त्रिभुजाकार पार्क {r} m त्रिज्या वाले ऐसे वृत्त के अंदर आता है जो उसके तीनों कोनों से होकर जाता है (<b>परिवृत्त</b>)।","sw.pk1":"हर त्रिभुज का एक बाहरी वृत्त होता है जो उसके कोनों से होकर जाता है, और एक अंदरूनी वृत्त जो तीनों भुजाओं को छूता है (<b>अंतःवृत्त</b>); उसका केंद्र वहाँ होता है जहाँ कोनों को आधा करने वाली रेखाएँ मिलती हैं।","sw.pk2":"यहाँ कोण {angs} हैं (मिलकर 180°) और अंदरूनी वृत्त की त्रिज्या ≈ <b>{ri} m</b> है।","sw.pkTry":"करके देखो: कोण बदलो और देखो कि त्रिभुज जितना संतुलित हो, अंदरूनी वृत्त उतना बड़ा होता है।",
  "name":"वृत्त प्रमेय: जीवा, कोण और स्पर्श रेखाएँ",
  "fsub":"केंद्र से डाला लंब जीवा को समद्विभाजित करता है · अर्धवृत्त में कोण = 90° · चक्रीय चतुर्भुज: सम्मुख कोणों का योग 180° · स्पर्श रेखा ⟂ त्रिज्या",
  "idea":"केंद्र ही सब तय करता है: किसी चाप द्वारा केंद्र पर बना कोण, वृत्त के शेष भाग के किसी भी बिंदु पर बने कोण का दोगुना होता है।",
  "p.r":"त्रिज्या r","p.d":"केंद्र से दूरी d","p.th":"केंद्र पर कोण","p.u":"P की स्थिति",
  "ex.bridge":"🌉 मेहराबदार पुल: जीवा और केंद्र","ex.theatre":"🎭 रंगमंच की सीटें: चाप पर कोण","ex.pond":"⛲ तालाब के चारों ओर दीपक: चक्रीय चतुर्भुज","ex.wheel":"🚲 सड़क पर पहिया: स्पर्श रेखा","ex.lamp":"🏮 लैंप पोस्ट से दो स्पर्श रेखाएँ","ex.park":"🔺 त्रिभुजाकार पार्क: अंतःवृत्त और परिवृत्त",
  "v.dc":"O से जीवा की दूरी","v.half":"आधी जीवा","v.chord":"जीवा AB","v.central":"केंद्र पर कोण","v.inscribed":"P पर कोण","v.seat":"P की स्थिति","v.contact":"त्रिज्या–सड़क कोण","v.turn":"एक चक्कर में दूरी",
  "v.op":"दूरी OP","v.tl":"स्पर्श रेखाएँ PT₁, PT₂","v.tang":"स्पर्श रेखाओं के बीच कोण","v.R":"परित्रिज्या","v.ri":"अंतःत्रिज्या","v.angs":"कोण A, B, C",
  "t1.chord":"O से डाला लंब जीवा को आधा करता है: (आधी जीवा)² = r² − d² = {r}² − {d}², इसलिए आधी जीवा {h} m और जीवा {c} m।",
  "t2.chord":"विलोम: किसी जीवा का लंब समद्विभाजक केंद्र से होकर जाता है। दो जीवाओं के लंब समद्विभाजक केंद्र पर मिलते हैं: टूटी प्लेट का केंद्र ऐसे ढूँढते हैं।",
  "t3.chord":"बराबर जीवाएँ केंद्र से बराबर दूरी पर होती हैं और केंद्र पर बराबर कोण बनाती हैं।",
  "t4.chord":"पूछिए: जीवा को केंद्र के पास लाइए। उसकी लंबाई का क्या होता है? (बढ़ती है; सबसे लंबी जीवा व्यास है।)",
  "t1.arc":"चाप AB केंद्र पर {c}° और P पर {i}° बनाता है: केंद्र पर कोण परिधि पर बने कोण का दोगुना है।",
  "t2.arc":"एक ही चाप पर हर सीट से मंच एक ही कोण पर दिखता है: एक ही वृत्तखंड के कोण बराबर होते हैं।",
  "t2.semi":"यहाँ AB व्यास है, इसलिए P पर हर कोण 90° है: अर्धवृत्त में बना कोण समकोण होता है।",
  "t3.arc":"पूछिए: केंद्र पर कोण 180° कीजिए। हर सीट कौन-सा कोण देखती है? (90°: अर्धवृत्त में कोण।)",
  "t4.arc":"बढ़ई सेट स्क्वेयर से अर्धवृत्त जाँचते हैं: कोना हमेशा वक्र को छूता है।",
  "t1.cyc":"चारों कोने एक ही वृत्त पर हैं, इसलिए सम्मुख कोणों का योग 180° है: {a}° + {c}° और {b}° + {d}°।",
  "t2.cyc":"विलोम: यदि किसी चतुर्भुज के सम्मुख कोणों के एक युग्म का योग 180° हो, तो उसके चारों शीर्ष एक वृत्त पर होते हैं (वह चक्रीय है)।",
  "t3.cyc":"क्यों? ∠A और ∠C दो चापों पर बने हैं जो मिलकर पूरा वृत्त बनाते हैं: उनके केंद्रीय कोणों का योग 360°, इसलिए इन कोणों का योग 180°।",
  "t4.cyc":"पूछिए: क्या आयत न होने वाला समांतर चतुर्भुज चक्रीय हो सकता है? (नहीं: उसके सम्मुख कोण बराबर हैं, तो दोनों 90° होने चाहिए।)",
  "t1.tan":"सड़क पहिये को केवल एक बिंदु पर छूती है: वह स्पर्श रेखा है। उस बिंदु तक की तीली (त्रिज्या {r} m) सड़क पर लंब है।",
  "t2.tan":"वृत्त के अंदर के बिंदु से: कोई स्पर्श रेखा नहीं; वृत्त पर: ठीक एक; बाहर: ठीक दो।",
  "t3.tan":"पूछिए: संपर्क बिंदु पर पहिया क्यों नहीं फिसलता? (वहाँ त्रिज्या ऊर्ध्वाधर है: पहिया सीधा नीचे दबाता है।)",
  "t4.tan":"स्पर्श रेखा उस छेदक रेखा की सीमा है जिसके दोनों कटान बिंदु पास आकर एक हो जाते हैं।",
  "t1.two":"P केंद्र से {d} m दूर है और r = {r} m। हर स्पर्श रेखा √(OP² − r²) = {l} m: बाहरी बिंदु से खींची दोनों स्पर्श रेखाएँ बराबर हैं।",
  "t2.two":"स्पर्श रेखाओं के बीच का कोण {a}° है। OP उसे समद्विभाजित करता है, और T₁, T₂ तक की त्रिज्याएँ स्पर्श रेखाओं से 90° बनाती हैं।",
  "t3.two":"उपपत्ति: त्रिभुज OT₁P और OT₂P में OT₁ = OT₂, OP उभयनिष्ठ और T पर समकोण: वे सर्वांगसम हैं (R⁠H⁠S)।",
  "t4.two":"पूछिए: लैंप पोस्ट को दूर ले जाइए। स्पर्श रेखा की लंबाई और उनके बीच के कोण का क्या होता है?",
  "t1.tri":"हर त्रिभुज का एक परिवृत्त होता है जो 3 शीर्षों से गुज़रता है (त्रिज्या {R} m, केंद्र जहाँ लंब समद्विभाजक मिलते हैं) और एक अंतःवृत्त जो 3 भुजाओं को छूता है (त्रिज्या {ri} m, केंद्र I जहाँ कोण समद्विभाजक मिलते हैं)।",
  "t2.tri":"अंतःवृत्त पार्क में समाने वाला सबसे बड़ा गोल फव्वारा है; परिवृत्त उसे घेरने वाली सबसे छोटी गोल बाड़ है।",
  "t3.tri":"समकोण त्रिभुज में परिकेंद्र कर्ण का मध्य-बिंदु होता है (अर्धवृत्त में कोण)।",
  "t4.tri":"पूछिए: अधिककोण त्रिभुज का परिकेंद्र कहाँ होता है? (त्रिभुज के बाहर।)",
  "q1.chord":"बोर्ड पर: {r} m त्रिज्या वाले वृत्त में केंद्र से {d} m दूर एक जीवा है। जीवा कितनी लंबी है?","s.perp":"केंद्र से डाला लंब जीवा को समद्विभाजित करता है",
  "q1.arc":"बोर्ड पर: चाप AB केंद्र पर {c}° बनाता है। वृत्त पर बिंदु P पर वह कौन-सा कोण बनाता है?","s.half":"परिधि पर कोण = ½ × केंद्र पर कोण",
  "q1.cyc":"बोर्ड पर: चक्रीय चतुर्भुज A⁠B⁠C⁠D में ∠A = {a}° और ∠B = {b}°। ∠C और ∠D ज्ञात कीजिए।","s.cyc":"चक्रीय चतुर्भुज के सम्मुख कोणों का योग 180° है",
  "q1.tan":"बोर्ड पर: {r} m त्रिज्या का पहिया सड़क पर खड़ा है। संपर्क बिंदु तक की त्रिज्या सड़क से कौन-सा कोण बनाती है?","s.tan":"स्पर्श रेखा संपर्क बिंदु पर त्रिज्या पर लंब होती है","a1.tan":"90°, त्रिज्या ({r} m) कुछ भी हो",
  "q1.two":"बोर्ड पर: P, {r} m त्रिज्या वाले वृत्त के केंद्र से {d} m दूर है। P से स्पर्श रेखाएँ कितनी लंबी हैं?",
  "q1.tri":"बोर्ड पर: वृत्त के अंदर बने त्रिभुज में ∠A = {a}° और ∠B = {b}°। ∠C ज्ञात कीजिए।","s.tri":"त्रिभुज के कोणों का योग 180° है",
  "q2":"एक वृत्त की त्रिज्या {r} cm है। एक जीवा केंद्र से {d} cm दूर है। जीवा कितनी लंबी है?",
  "q3":"एक चाप केंद्र पर {c}° बनाता है। वृत्त के शेष भाग के किसी बिंदु पर वह कौन-सा कोण बनाता है?",
  "q4":"चक्रीय चतुर्भुज का एक कोण {a}° है। सम्मुख कोण कितना है?",
  "q5":"एक बिंदु {r} cm त्रिज्या वाले वृत्त के केंद्र से {d} cm दूर है। उस बिंदु से स्पर्श रेखा कितनी लंबी है?",
  "q6":"AB व्यास है और C वृत्त पर है। ∠C⁠A⁠B = {a}°। ∠C⁠B⁠A ज्ञात कीजिए।","s.semi":"∠A⁠C⁠B = 90° (अर्धवृत्त में कोण)",
  "c.same":"हर सीट से वही कोण","c.tangent":"स्पर्श रेखा","c.perp":"त्रिज्या ⟂ स्पर्श रेखा","c.one":"एक बिंदु पर छूती है","c.circum":"परिवृत्त","c.in":"अंतःवृत्त","c.oi":"समद्विभाजक I पर मिलते हैं"
 },
 te:{
  "sw.ch0":"ఒక వంపు వంతెన వ్యాసార్థం {r} m (కేంద్రం నుంచి అంచు వరకు) ఉన్న వృత్తంలో భాగం. దాని కింద ఉన్న రోడ్డు ఒక <b>జ్యా</b> (వృత్తంపై రెండు బిందువులను కలిపే సరళ రేఖ), కేంద్రం నుంచి దాని దూరం {d} m.","sw.ch0x":"(జ్యా వ్యాసార్థం కంటే దగ్గరగా ఉండాలి, కాబట్టి బోర్డు దానికంటే కొంచెం తక్కువ విలువ వాడుతుంది.)","sw.ch1":"కేంద్రం నుంచి జ్యాను లంబ కోణంలో కలిసే రేఖ దాన్ని సరిగ్గా <b>సగానికి</b> కోస్తుంది. దాంతో ఒక లంబకోణ త్రిభుజం ఏర్పడుతుంది: వ్యాసార్థం, దూరం, సగం జ్యా.","sw.ch2":"లంబకోణ త్రిభుజ నియమం: సగం జ్యా × సగం జ్యా = {r} × {r} − {d} × {d}, కాబట్టి సగం జ్యా {eq} {h} m.","sw.ch3":"మొత్తం జ్యా 2 × {h} {eq} <b>{c} m</b>. కేంద్రానికి ఎంత దగ్గరైతే అంత పొడవు; కేంద్రం గుండా వెళ్తే అది వ్యాసం.","sw.chTry":"ప్రయత్నించండి: దూరం d ని 0 వైపు జరిపి, జ్యా పెరిగి వ్యాసం కావడం చూడండి.","sw.ar0":"థియేటర్ సీట్లు వేదిక అంచు AB చుట్టూ ఒక వృత్తంపై ఉన్నాయి. కేంద్రం నుంచి AB చేసే కోణం {th}°.","sw.ar1":"వృత్త నియమం: <b>కేంద్రం</b> వద్ద కోణం, వృత్తంలోని మిగతా ఏ బిందువు నుంచి చూసిన కోణానికైనా <b>రెట్టింపు</b>.","sw.ar2":"కాబట్టి సీటు P నుంచి వేదిక ఆక్రమించే కోణం {th} ÷ 2 = <b>{i}°</b>, P ఆ చాపంపై ఎక్కడ ఉన్నా.","sw.arSame":"అక్కడి ప్రతి సీటు నుంచీ వేదిక ఒకే కోణంలో కనిపిస్తుంది.","sw.arDia":"ఇక్కడ AB వ్యాసం, కాబట్టి P వద్ద కోణం <b>లంబ కోణం</b>.","sw.arTry":"ప్రయత్నించండి: P ని వృత్తం వెంట జరపండి: P వద్ద కోణం మారదు.","sw.cy0":"ఒక గుండ్రటి చెరువు అంచున నాలుగు దీపాలు ఉన్నాయి. వాటిని కలిపితే <b>చక్రీయ చతుర్భుజం</b> వస్తుంది: ప్రతి మూలా ఒకే వృత్తంపై ఉన్న నాలుగు భుజాల ఆకారం.","sw.cy1":"నియమం: అలాంటి ఆకారంలో <b>ఎదురెదురు</b> మూలల మొత్తం ఎప్పుడూ <b>180°</b> (ఒక సరళ రేఖ).","sw.cy2":"మూలలు A, C: {a} + {c} {e1} 180. మూలలు B, D: {b} + {d} {e2} 180.","sw.cy3":"ఎందుకు: ప్రతి ఎదురెదురు జత కలిసి మొత్తం వృత్తాన్ని చూస్తుంది, కేంద్రం నుంచి 360°, 360 లో సగం 180.","sw.cyTry":"ప్రయత్నించండి: ఒక దీపాన్ని వృత్తం వెంట జరపండి: రెండు కోణాలు మారతాయి, కానీ ప్రతి ఎదురెదురు జత మొత్తం 180° గానే ఉంటుంది.","sw.tn0":"వ్యాసార్థం {r} m ఉన్న చక్రం చదునైన రోడ్డుపై దొర్లుతుంది. రోడ్డు ఒక <b>స్పర్శరేఖ</b>: వృత్తాన్ని ఒకే ఒక బిందువు వద్ద తాకే రేఖ.","sw.tn1":"నియమం: స్పర్శరేఖ తాకే బిందువు వద్ద వ్యాసార్థాన్ని ఎప్పుడూ <b>లంబ కోణంలో</b> (90°) కలుస్తుంది.","sw.tn2":"కాబట్టి రోడ్డు వరకు నేరుగా కిందికి ఉన్న ఆకు (స్పోక్) నిలువుగా ఉంటుంది. ఒక పూర్తి భ్రమణంలో చక్రం దొర్లే దూరం 2 × π × {r} ≈ <b>{c} m</b> (π, పై, సుమారు 3.14).","sw.tnTry":"ప్రయత్నించండి: వ్యాసార్థం మార్చి, ఒక్కో భ్రమణానికి దూరం అదే నిష్పత్తిలో పెరగడం చూడండి.","sw.tw0":"దీప స్తంభం P, వ్యాసార్థం {r} m ఉన్న గుండ్రటి ఫౌంటెన్ కేంద్రం నుంచి {d} m దూరంలో ఉంది. P నుంచి రెండు సరళ రేఖలు వృత్తాన్ని కేవలం తాకుతాయి (స్పర్శరేఖలు).","sw.tw0x":"(స్పర్శరేఖలకు P వృత్తం బయట ఉండాలి.)","sw.tw1":"నియమాలు: ప్రతి స్పర్శరేఖ వ్యాసార్థాన్ని 90° వద్ద కలుస్తుంది, <b>ఒక బిందువు నుంచి గీసిన రెండు స్పర్శరేఖల పొడవులు సమానం</b>.","sw.twNo":"P వృత్తం అంచుపై (లేదా లోపల) ఉంటే స్పర్శరేఖలు కుంచించుకుపోయి ఏమీ ఉండవు: నిజమైన స్పర్శరేఖ గీయలేం.","sw.tw2":"లంబకోణ త్రిభుజ నియమం: స్పర్శరేఖ × స్పర్శరేఖ = {d} × {d} − {r} × {r}, కాబట్టి ప్రతి స్పర్శరేఖ {eq} <b>{t} m</b>. అవి P వద్ద కలిసే కోణం {a}°.","sw.twTry":"ప్రయత్నించండి: P ని ఇంకా దూరం జరిపి, స్పర్శరేఖలు పొడవవడం, వాటి మధ్య కోణం తగ్గడం చూడండి.","sw.pk0":"ఒక త్రిభుజాకార పార్కు, దాని 3 మూలల గుండా వెళ్ళే వ్యాసార్థం {r} m ఉన్న వృత్తం లోపల పడుతుంది (<b>పరివృత్తం</b>).","sw.pk1":"ప్రతి త్రిభుజానికి మూలల గుండా వెళ్ళే బయటి వృత్తం, 3 భుజాలనూ తాకే లోపలి వృత్తం (<b>అంతర్వృత్తం</b>) ఉంటాయి; లోపలి వృత్త కేంద్రం మూలలను సగం చేసే రేఖలు కలిసే చోట ఉంటుంది.","sw.pk2":"ఇక్కడ కోణాలు {angs} (మొత్తం 180°), లోపలి వృత్తం వ్యాసార్థం ≈ <b>{ri} m</b>.","sw.pkTry":"ప్రయత్నించండి: కోణం మార్చి, త్రిభుజం ఎంత సమంగా ఉంటే లోపలి వృత్తం అంత పెద్దదవడం చూడండి.",
  "name":"వృత్త సిద్ధాంతాలు: జ్యాలు, కోణాలు, స్పర్శరేఖలు",
  "fsub":"కేంద్రం నుండి లంబం జ్యాను సమద్విఖండన చేస్తుంది · అర్ధవృత్తంలో కోణం = 90° · చక్రీయ చతుర్భుజం: ఎదుటి కోణాల మొత్తం 180° · స్పర్శరేఖ ⟂ వ్యాసార్ధం",
  "idea":"కేంద్రమే అన్నీ నిర్ణయిస్తుంది: ఒక చాపం కేంద్రం వద్ద చేసే కోణం, వృత్తంలో మిగిలిన భాగంలో ఏ బిందువు వద్ద చేసే కోణానికైనా రెట్టింపు.",
  "p.r":"వ్యాసార్ధం r","p.d":"కేంద్రం నుండి దూరం d","p.th":"కేంద్రం వద్ద కోణం","p.u":"P స్థానం",
  "ex.bridge":"🌉 వంపు వంతెన: జ్యా, కేంద్రం","ex.theatre":"🎭 థియేటర్ సీట్లు: చాపంపై కోణాలు","ex.pond":"⛲ చెరువు చుట్టూ దీపాలు: చక్రీయ చతుర్భుజం","ex.wheel":"🚲 రోడ్డుపై చక్రం: స్పర్శరేఖ","ex.lamp":"🏮 దీప స్తంభం నుండి రెండు స్పర్శరేఖలు","ex.park":"🔺 త్రిభుజాకార పార్కు: అంతర్వృత్తం, పరివృత్తం",
  "v.dc":"O నుండి జ్యా దూరం","v.half":"సగం జ్యా","v.chord":"జ్యా AB","v.central":"కేంద్రం వద్ద కోణం","v.inscribed":"P వద్ద కోణం","v.seat":"P స్థానం","v.contact":"వ్యాసార్ధం–రోడ్డు కోణం","v.turn":"ఒక చుట్టుకు దూరం",
  "v.op":"దూరం OP","v.tl":"స్పర్శరేఖలు PT₁, PT₂","v.tang":"స్పర్శరేఖల మధ్య కోణం","v.R":"పరివృత్త వ్యాసార్ధం","v.ri":"అంతర్వృత్త వ్యాసార్ధం","v.angs":"కోణాలు A, B, C",
  "t1.chord":"O నుండి లంబం జ్యాను సగం చేస్తుంది: (సగం జ్యా)² = r² − d² = {r}² − {d}², కాబట్టి సగం జ్యా {h} m, జ్యా {c} m.",
  "t2.chord":"విపర్యయం: ఏ జ్యా లంబ సమద్విఖండన రేఖైనా కేంద్రం గుండా వెళ్తుంది. రెండు జ్యాల లంబ సమద్విఖండన రేఖలు కేంద్రంలో కలుస్తాయి: విరిగిన పళ్లెం కేంద్రాన్ని ఇలా కనుక్కోవచ్చు.",
  "t3.chord":"సమాన జ్యాలు కేంద్రం నుండి సమాన దూరంలో ఉంటాయి, కేంద్రం వద్ద సమాన కోణాలు చేస్తాయి.",
  "t4.chord":"అడగండి: జ్యాను కేంద్రానికి దగ్గరగా జరపండి. దాని పొడవు ఏమవుతుంది? (పెరుగుతుంది; పొడవైన జ్యా వ్యాసం.)",
  "t1.arc":"చాపం AB కేంద్రం వద్ద {c}°, P వద్ద {i}° చేస్తుంది: కేంద్రం వద్ద కోణం పరిధిపై కోణానికి రెట్టింపు.",
  "t2.arc":"ఒకే చాపంపై ప్రతి సీటు నుండి వేదిక ఒకే కోణంలో కనిపిస్తుంది: ఒకే వృత్తఖండంలోని కోణాలు సమానం.",
  "t2.semi":"ఇక్కడ AB వ్యాసం, కాబట్టి P వద్ద ప్రతి కోణం 90°: అర్ధవృత్తంలోని కోణం లంబకోణం.",
  "t3.arc":"అడగండి: కేంద్రం వద్ద కోణాన్ని 180° చేయండి. ప్రతి సీటు ఏ కోణం చూస్తుంది? (90°: అర్ధవృత్తంలో కోణం.)",
  "t4.arc":"వడ్రంగులు సెట్ స్క్వేర్‌తో అర్ధవృత్తాన్ని పరీక్షిస్తారు: మూల ఎప్పుడూ వంపును తాకుతుంది.",
  "t1.cyc":"నాలుగు మూలలు ఒకే వృత్తంపై ఉన్నాయి, కాబట్టి ఎదుటి కోణాల మొత్తం 180°: {a}° + {c}°, {b}° + {d}°.",
  "t2.cyc":"విపర్యయం: ఒక చతుర్భుజంలో ఒక జత ఎదుటి కోణాల మొత్తం 180° అయితే దాని నాలుగు శీర్షాలు ఒక వృత్తంపై ఉంటాయి (అది చక్రీయం).",
  "t3.cyc":"ఎందుకు? ∠A, ∠C రెండు చాపాలపై ఉన్నాయి, అవి కలిసి మొత్తం వృత్తం: వాటి కేంద్ర కోణాల మొత్తం 360°, కాబట్టి ఈ కోణాల మొత్తం 180°.",
  "t4.cyc":"అడగండి: దీర్ఘచతురస్రం కాని సమాంతర చతుర్భుజం చక్రీయం కాగలదా? (కాదు: దాని ఎదుటి కోణాలు సమానం, కాబట్టి రెండూ 90° కావాలి.)",
  "t1.tan":"రోడ్డు చక్రాన్ని ఒకే బిందువు వద్ద తాకుతుంది: అది స్పర్శరేఖ. ఆ బిందువుకు ఆకు (వ్యాసార్ధం {r} m) రోడ్డుకు లంబం.",
  "t2.tan":"వృత్తం లోపలి బిందువు నుండి: స్పర్శరేఖ లేదు; వృత్తంపై: సరిగ్గా ఒకటి; బయట: సరిగ్గా రెండు.",
  "t3.tan":"అడగండి: స్పర్శ బిందువు వద్ద చక్రం ఎందుకు జారదు? (అక్కడ వ్యాసార్ధం నిలువుగా ఉంది: చక్రం నేరుగా కిందికి నొక్కుతుంది.)",
  "t4.tan":"స్పర్శరేఖ అంటే రెండు ఖండన బిందువులు దగ్గరై ఒకటైన ఛేదనరేఖ యొక్క పరిమితి.",
  "t1.two":"P కేంద్రం నుండి {d} m, r = {r} m. ప్రతి స్పర్శరేఖ √(OP² − r²) = {l} m: బాహ్య బిందువు నుండి గీసిన రెండు స్పర్శరేఖలు సమానం.",
  "t2.two":"స్పర్శరేఖల మధ్య కోణం {a}°. OP దానిని సమద్విఖండన చేస్తుంది, T₁, T₂ లకు వ్యాసార్ధాలు స్పర్శరేఖలతో 90° చేస్తాయి.",
  "t3.two":"నిరూపణ: OT₁P, OT₂P త్రిభుజాల్లో OT₁ = OT₂, OP ఉమ్మడి, T వద్ద లంబకోణాలు: అవి సర్వసమానం (ల.క.భు).",
  "t4.two":"అడగండి: దీప స్తంభాన్ని దూరంగా జరపండి. స్పర్శరేఖ పొడవు, వాటి మధ్య కోణం ఏమవుతాయి?",
  "t1.tri":"ప్రతి త్రిభుజానికి 3 శీర్షాల గుండా వెళ్లే పరివృత్తం (వ్యాసార్ధం {R} m, లంబ సమద్విఖండన రేఖలు కలిసే చోట కేంద్రం), 3 భుజాలను తాకే అంతర్వృత్తం (వ్యాసార్ధం {ri} m, కోణ సమద్విఖండన రేఖలు కలిసే I కేంద్రం) ఉంటాయి.",
  "t2.tri":"అంతర్వృత్తం పార్కులో పట్టే అతిపెద్ద గుండ్రటి ఫౌంటెన్; పరివృత్తం దాని చుట్టూ అతిచిన్న గుండ్రటి కంచె.",
  "t3.tri":"లంబకోణ త్రిభుజంలో పరికేంద్రం కర్ణం మధ్య బిందువు (అర్ధవృత్తంలో కోణం).",
  "t4.tri":"అడగండి: అధికకోణ త్రిభుజ పరికేంద్రం ఎక్కడ ఉంటుంది? (త్రిభుజం బయట.)",
  "q1.chord":"బోర్డుపై: వ్యాసార్ధం {r} m ఉన్న వృత్తంలో కేంద్రం నుండి {d} m దూరంలో ఒక జ్యా ఉంది. జ్యా పొడవు ఎంత?","s.perp":"కేంద్రం నుండి లంబం జ్యాను సమద్విఖండన చేస్తుంది",
  "q1.arc":"బోర్డుపై: చాపం AB కేంద్రం వద్ద {c}° చేస్తుంది. వృత్తంపై P వద్ద అది ఏ కోణం చేస్తుంది?","s.half":"పరిధిపై కోణం = ½ × కేంద్రం వద్ద కోణం",
  "q1.cyc":"బోర్డుపై: చక్రీయ చతుర్భుజం A⁠B⁠C⁠D లో ∠A = {a}°, ∠B = {b}°. ∠C, ∠D కనుక్కోండి.","s.cyc":"చక్రీయ చతుర్భుజంలో ఎదుటి కోణాల మొత్తం 180°",
  "q1.tan":"బోర్డుపై: వ్యాసార్ధం {r} m చక్రం రోడ్డుపై ఉంది. స్పర్శ బిందువుకు వ్యాసార్ధం రోడ్డుతో ఏ కోణం చేస్తుంది?","s.tan":"స్పర్శ బిందువు వద్ద స్పర్శరేఖ వ్యాసార్ధానికి లంబం","a1.tan":"90°, వ్యాసార్ధం ({r} m) ఎంతైనా",
  "q1.two":"బోర్డుపై: P, వ్యాసార్ధం {r} m వృత్త కేంద్రం నుండి {d} m దూరంలో ఉంది. P నుండి స్పర్శరేఖల పొడవు ఎంత?",
  "q1.tri":"బోర్డుపై: వృత్తంలోని త్రిభుజంలో ∠A = {a}°, ∠B = {b}°. ∠C కనుక్కోండి.","s.tri":"త్రిభుజ కోణాల మొత్తం 180°",
  "q2":"ఒక వృత్త వ్యాసార్ధం {r} cm. ఒక జ్యా కేంద్రం నుండి {d} cm దూరంలో ఉంది. జ్యా పొడవు ఎంత?",
  "q3":"ఒక చాపం కేంద్రం వద్ద {c}° చేస్తుంది. వృత్తంలో మిగిలిన భాగంలోని బిందువు వద్ద అది ఏ కోణం చేస్తుంది?",
  "q4":"చక్రీయ చతుర్భుజంలో ఒక కోణం {a}°. ఎదుటి కోణం ఎంత?",
  "q5":"ఒక బిందువు వ్యాసార్ధం {r} cm వృత్త కేంద్రం నుండి {d} cm దూరంలో ఉంది. ఆ బిందువు నుండి స్పర్శరేఖ పొడవు ఎంత?",
  "q6":"AB వ్యాసం, C వృత్తంపై ఉంది. ∠C⁠A⁠B = {a}°. ∠C⁠B⁠A కనుక్కోండి.","s.semi":"∠A⁠C⁠B = 90° (అర్ధవృత్తంలో కోణం)",
  "c.same":"ప్రతి సీటు నుండి అదే కోణం","c.tangent":"స్పర్శరేఖ","c.perp":"వ్యాసార్ధం ⟂ స్పర్శరేఖ","c.one":"ఒకే బిందువు వద్ద తాకుతుంది","c.circum":"పరివృత్తం","c.in":"అంతర్వృత్తం","c.oi":"సమద్విఖండన రేఖలు I వద్ద"
 },
 ta:{
  "sw.ch0":"ஒரு வளைவுப் பாலம் ஆரம் {r} m (மையத்திலிருந்து விளிம்பு வரை) உள்ள வட்டத்தின் ஒரு பகுதி. அதன் கீழுள்ள சாலை ஒரு <b>நாண்</b> (வட்டத்தின் இரண்டு புள்ளிகளை இணைக்கும் நேர்கோடு), மையத்திலிருந்து அதன் தொலைவு {d} m.","sw.ch0x":"(நாண் ஆரத்தை விட அருகில் இருக்க வேண்டும், எனவே பலகை அதைவிடச் சற்றுக் குறைவான மதிப்பை எடுக்கிறது.)","sw.ch1":"மையத்திலிருந்து நாணைச் செங்கோணத்தில் சந்திக்கும் கோடு அதைச் சரியாகப் <b>பாதியாக</b> வெட்டுகிறது. இதனால் ஒரு செங்கோண முக்கோணம் உருவாகிறது: ஆரம், தொலைவு, பாதி நாண்.","sw.ch2":"செங்கோண முக்கோண விதி: பாதி நாண் × பாதி நாண் = {r} × {r} − {d} × {d}, எனவே பாதி நாண் {eq} {h} m.","sw.ch3":"முழு நாண் 2 × {h} {eq} <b>{c} m</b>. மையத்துக்கு எவ்வளவு அருகிலோ அவ்வளவு நீளம்; மையம் வழியாகச் சென்றால் அது விட்டம்.","sw.chTry":"முயன்று பாருங்கள்: தொலைவு d ஐ 0 நோக்கி நகர்த்தி, நாண் வளர்ந்து விட்டமாவதைப் பாருங்கள்.","sw.ar0":"அரங்க இருக்கைகள் மேடையின் விளிம்பு AB ஐச் சுற்றி ஒரு வட்டத்தில் உள்ளன. மையத்திலிருந்து AB உண்டாக்கும் கோணம் {th}°.","sw.ar1":"வட்ட விதி: <b>மையத்தில்</b> உள்ள கோணம், வட்டத்தின் மற்ற எந்தப் புள்ளியிலிருந்து பார்க்கும் கோணத்துக்கும் <b>இரு மடங்கு</b>.","sw.ar2":"எனவே இருக்கை P இலிருந்து மேடை நிரப்பும் கோணம் {th} ÷ 2 = <b>{i}°</b>, P அந்த வில்லில் எங்கிருந்தாலும்.","sw.arSame":"அங்குள்ள ஒவ்வோர் இருக்கையிலிருந்தும் மேடை அதே கோணத்தில் தெரிகிறது.","sw.arDia":"இங்கே AB ஒரு விட்டம், எனவே P இல் உள்ள கோணம் <b>செங்கோணம்</b>.","sw.arTry":"முயன்று பாருங்கள்: P ஐ வட்டத்தின் வழியே நகர்த்துங்கள்: P இல் உள்ள கோணம் மாறுவதில்லை.","sw.cy0":"ஒரு வட்டமான குளத்தின் விளிம்பில் நான்கு விளக்குகள் உள்ளன. அவற்றை இணைத்தால் <b>வட்ட நாற்கரம்</b> கிடைக்கிறது: ஒவ்வொரு மூலையும் ஒரே வட்டத்தில் உள்ள நான்கு பக்க வடிவம்.","sw.cy1":"விதி: அத்தகைய வடிவத்தின் <b>எதிரெதிர்</b> மூலைகளின் கூடுதல் எப்போதும் <b>180°</b> (ஒரு நேர்கோடு).","sw.cy2":"மூலைகள் A, C: {a} + {c} {e1} 180. மூலைகள் B, D: {b} + {d} {e2} 180.","sw.cy3":"ஏன்: ஒவ்வோர் எதிரெதிர் இணையும் சேர்ந்து முழு வட்டத்தையும் பார்க்கிறது, மையத்திலிருந்து 360°, 360 இன் பாதி 180.","sw.cyTry":"முயன்று பாருங்கள்: ஒரு விளக்கை வட்டத்தின் வழியே நகர்த்துங்கள்: இரண்டு கோணங்கள் மாறுகின்றன, ஆனால் ஒவ்வோர் எதிரெதிர் இணையின் கூடுதலும் 180° ஆகவே உள்ளது.","sw.tn0":"ஆரம் {r} m உள்ள சக்கரம் சமதளச் சாலையில் உருள்கிறது. சாலை ஒரு <b>தொடுகோடு</b>: வட்டத்தை ஒரே ஒரு புள்ளியில் தொடும் கோடு.","sw.tn1":"விதி: தொடுகோடு தொடும் புள்ளியில் ஆரத்தை எப்போதும் <b>செங்கோணத்தில்</b> (90°) சந்திக்கிறது.","sw.tn2":"எனவே சாலை வரை நேராகக் கீழே உள்ள ஆரக்கால் செங்குத்தாக நிற்கிறது. ஒரு முழுச் சுற்றில் சக்கரம் உருளும் தூரம் 2 × π × {r} ≈ <b>{c} m</b> (π, பை, சுமார் 3.14).","sw.tnTry":"முயன்று பாருங்கள்: ஆரத்தை மாற்றி, ஒரு சுற்றுக்கான தூரம் அதே விகிதத்தில் வளர்வதைப் பாருங்கள்.","sw.tw0":"விளக்குக் கம்பம் P, ஆரம் {r} m உள்ள வட்டமான நீரூற்றின் மையத்திலிருந்து {d} m தொலைவில் உள்ளது. P இலிருந்து இரண்டு நேர்கோடுகள் வட்டத்தை வெறுமனே தொடுகின்றன (தொடுகோடுகள்).","sw.tw0x":"(தொடுகோடுகளுக்கு P வட்டத்துக்கு வெளியே இருக்க வேண்டும்.)","sw.tw1":"விதிகள்: ஒவ்வொரு தொடுகோடும் ஆரத்தை 90° இல் சந்திக்கிறது, <b>ஒரு புள்ளியிலிருந்து வரையும் இரண்டு தொடுகோடுகளின் நீளமும் சமம்</b>.","sw.twNo":"P வட்ட விளிம்பில் (அல்லது உள்ளே) இருந்தால் தொடுகோடுகள் சுருங்கி ஒன்றுமில்லாமல் போகின்றன: உண்மையான தொடுகோடு வரைய முடியாது.","sw.tw2":"செங்கோண முக்கோண விதி: தொடுகோடு × தொடுகோடு = {d} × {d} − {r} × {r}, எனவே ஒவ்வொரு தொடுகோடும் {eq} <b>{t} m</b>. அவை P இல் சந்திக்கும் கோணம் {a}°.","sw.twTry":"முயன்று பாருங்கள்: P ஐ இன்னும் தொலைவுக்கு நகர்த்தி, தொடுகோடுகள் நீள்வதையும் அவற்றுக்கு இடையிலான கோணம் சுருங்குவதையும் பாருங்கள்.","sw.pk0":"ஒரு முக்கோணப் பூங்கா, அதன் 3 மூலைகள் வழியாகச் செல்லும் ஆரம் {r} m உள்ள வட்டத்தின் உள்ளே பொருந்துகிறது (<b>சுற்றுவட்டம்</b>).","sw.pk1":"ஒவ்வொரு முக்கோணத்துக்கும் மூலைகள் வழியாகச் செல்லும் வெளி வட்டமும், 3 பக்கங்களையும் தொடும் உள் வட்டமும் (<b>உள்வட்டம்</b>) உண்டு; உள்வட்டத்தின் மையம் மூலைகளைப் பாதியாக்கும் கோடுகள் சந்திக்கும் இடத்தில் உள்ளது.","sw.pk2":"இங்கே கோணங்கள் {angs} (கூடுதல் 180°), உள் வட்டத்தின் ஆரம் ≈ <b>{ri} m</b>.","sw.pkTry":"முயன்று பாருங்கள்: கோணத்தை மாற்றி, முக்கோணம் எவ்வளவு சமமாக உள்ளதோ உள் வட்டம் அவ்வளவு பெரிதாவதைப் பாருங்கள்.",
  "name":"வட்டத் தேற்றங்கள்: நாண்கள், கோணங்கள், தொடுகோடுகள்",
  "fsub":"மையத்திலிருந்து செங்குத்து நாணை இருசமக்கூறிடும் · அரைவட்டக் கோணம் = 90° · வட்ட நாற்கரம்: எதிர்க் கோணங்களின் கூடுதல் 180° · தொடுகோடு ⟂ ஆரம்",
  "idea":"மையமே எல்லாவற்றையும் தீர்மானிக்கிறது: ஒரு வில் மையத்தில் தாங்கும் கோணம், வட்டத்தின் மீதிப் பகுதியில் எந்தப் புள்ளியிலும் தாங்கும் கோணத்தின் இருமடங்கு.",
  "p.r":"ஆரம் r","p.d":"மையத்திலிருந்து தொலைவு d","p.th":"மையக் கோணம்","p.u":"P இன் இடம்",
  "ex.bridge":"🌉 வளைவுப் பாலம்: நாணும் மையமும்","ex.theatre":"🎭 அரங்க இருக்கைகள்: வில்லில் கோணங்கள்","ex.pond":"⛲ குளத்தைச் சுற்றி விளக்குகள்: வட்ட நாற்கரம்","ex.wheel":"🚲 சாலையில் சக்கரம்: தொடுகோடு","ex.lamp":"🏮 விளக்குக் கம்பத்திலிருந்து இரண்டு தொடுகோடுகள்","ex.park":"🔺 முக்கோணப் பூங்கா: உள்வட்டம், சுற்றுவட்டம்",
  "v.dc":"O இலிருந்து நாணின் தொலைவு","v.half":"அரை நாண்","v.chord":"நாண் AB","v.central":"மையக் கோணம்","v.inscribed":"P இல் கோணம்","v.seat":"P இன் இடம்","v.contact":"ஆரம்–சாலைக் கோணம்","v.turn":"ஒரு சுற்றில் தொலைவு",
  "v.op":"தொலைவு OP","v.tl":"தொடுகோடுகள் PT₁, PT₂","v.tang":"தொடுகோடுகளுக்கு இடையே கோணம்","v.R":"சுற்றுவட்ட ஆரம்","v.ri":"உள்வட்ட ஆரம்","v.angs":"கோணங்கள் A, B, C",
  "t1.chord":"O இலிருந்து வரையும் செங்குத்து நாணைப் பாதியாக்கும்: (அரை நாண்)² = r² − d² = {r}² − {d}², எனவே அரை நாண் {h} m, நாண் {c} m.",
  "t2.chord":"மறுதலை: எந்த நாணின் செங்குத்து இருசமவெட்டியும் மையம் வழியே செல்லும். இரண்டு நாண்களின் இருசமவெட்டிகள் மையத்தில் சந்திக்கும்: உடைந்த தட்டின் மையத்தை இப்படிக் காணலாம்.",
  "t3.chord":"சம நாண்கள் மையத்திலிருந்து சம தொலைவில் இருக்கும், மையத்தில் சம கோணங்களைத் தாங்கும்.",
  "t4.chord":"கேளுங்கள்: நாணை மையத்துக்கு அருகே நகர்த்துங்கள். அதன் நீளம் என்னவாகும்? (கூடும்; மிக நீண்ட நாண் விட்டம்.)",
  "t1.arc":"வில் AB மையத்தில் {c}°, P இல் {i}° தாங்கும்: மையக் கோணம் பரிதிக் கோணத்தின் இருமடங்கு.",
  "t2.arc":"ஒரே வில்லில் உள்ள ஒவ்வோர் இருக்கையிலிருந்தும் மேடை ஒரே கோணத்தில் தெரியும்: ஒரே வட்டத்துண்டில் உள்ள கோணங்கள் சமம்.",
  "t2.semi":"இங்கு AB விட்டம், எனவே P இல் ஒவ்வொரு கோணமும் 90°: அரைவட்டத்தில் உள்ள கோணம் செங்கோணம்.",
  "t3.arc":"கேளுங்கள்: மையக் கோணத்தை 180° ஆக்குங்கள். ஒவ்வோர் இருக்கையும் என்ன கோணம் காணும்? (90°: அரைவட்டக் கோணம்.)",
  "t4.arc":"தச்சர்கள் மூலைமட்டத்தால் அரைவட்டத்தைச் சரிபார்ப்பர்: மூலை எப்போதும் வளைவைத் தொடும்.",
  "t1.cyc":"நான்கு மூலைகளும் ஒரே வட்டத்தில் உள்ளன, எனவே எதிர்க் கோணங்களின் கூடுதல் 180°: {a}° + {c}°, {b}° + {d}°.",
  "t2.cyc":"மறுதலை: ஒரு நாற்கரத்தின் ஒரு சோடி எதிர்க் கோணங்களின் கூடுதல் 180° எனில் அதன் நான்கு உச்சிகளும் ஒரு வட்டத்தில் இருக்கும் (அது வட்ட நாற்கரம்).",
  "t3.cyc":"ஏன்? ∠A, ∠C இரண்டு விற்களின் மேல் உள்ளன, அவை சேர்ந்து முழு வட்டம்: அவற்றின் மையக் கோணங்களின் கூடுதல் 360°, எனவே இந்தக் கோணங்களின் கூடுதல் 180°.",
  "t4.cyc":"கேளுங்கள்: செவ்வகம் அல்லாத இணைகரம் வட்ட நாற்கரமாக இருக்க முடியுமா? (முடியாது: எதிர்க் கோணங்கள் சமம், எனவே இரண்டும் 90° ஆக வேண்டும்.)",
  "t1.tan":"சாலை சக்கரத்தை ஒரே புள்ளியில் தொடுகிறது: அது தொடுகோடு. அந்தப் புள்ளிக்கான ஆரக்கால் (ஆரம் {r} m) சாலைக்குச் செங்குத்து.",
  "t2.tan":"வட்டத்தின் உள்ளே உள்ள புள்ளியிலிருந்து: தொடுகோடு இல்லை; வட்டத்தின் மேல்: சரியாக ஒன்று; வெளியே: சரியாக இரண்டு.",
  "t3.tan":"கேளுங்கள்: தொடுபுள்ளியில் சக்கரம் ஏன் வழுக்குவதில்லை? (அங்கே ஆரம் செங்குத்து: சக்கரம் நேராகக் கீழே அழுத்தும்.)",
  "t4.tan":"தொடுகோடு என்பது இரண்டு வெட்டுப்புள்ளிகளும் நெருங்கி ஒன்றாகும் வெட்டுக்கோட்டின் எல்லை.",
  "t1.two":"P மையத்திலிருந்து {d} m, r = {r} m. ஒவ்வொரு தொடுகோடும் √(OP² − r²) = {l} m: வெளிப்புள்ளியிலிருந்து வரையும் இரண்டு தொடுகோடுகளும் சமம்.",
  "t2.two":"தொடுகோடுகளுக்கு இடையிலான கோணம் {a}°. OP அதை இருசமக்கூறிடும், T₁, T₂ க்கான ஆரங்கள் தொடுகோடுகளுடன் 90° ஆக்கும்.",
  "t3.two":"நிரூபணம்: OT₁P, OT₂P முக்கோணங்களில் OT₁ = OT₂, OP பொது, T இல் செங்கோணங்கள்: அவை சர்வசமம் (செ.க.ப).",
  "t4.two":"கேளுங்கள்: விளக்குக் கம்பத்தைத் தொலைவில் நகர்த்துங்கள். தொடுகோட்டு நீளமும் அவற்றுக்கு இடையிலான கோணமும் என்னவாகும்?",
  "t1.tri":"ஒவ்வொரு முக்கோணத்துக்கும் 3 உச்சிகள் வழியே செல்லும் சுற்றுவட்டம் (ஆரம் {R} m, செங்குத்து இருசமவெட்டிகள் சந்திக்கும் மையம்), 3 பக்கங்களையும் தொடும் உள்வட்டம் (ஆரம் {ri} m, கோண இருசமவெட்டிகள் சந்திக்கும் மையம் I) உண்டு.",
  "t2.tri":"உள்வட்டம் பூங்காவுக்குள் பொருந்தும் மிகப்பெரிய வட்ட நீரூற்று; சுற்றுவட்டம் அதைச் சுற்றும் மிகச்சிறிய வட்ட வேலி.",
  "t3.tri":"செங்கோண முக்கோணத்தில் சுற்றுவட்ட மையம் கர்ணத்தின் நடுப்புள்ளி (அரைவட்டக் கோணம்).",
  "t4.tri":"கேளுங்கள்: விரிகோண முக்கோணத்தின் சுற்றுவட்ட மையம் எங்கே? (முக்கோணத்துக்கு வெளியே.)",
  "q1.chord":"பலகையில்: ஆரம் {r} m உள்ள வட்டத்தில் மையத்திலிருந்து {d} m தொலைவில் ஒரு நாண் உள்ளது. நாணின் நீளம் என்ன?","s.perp":"மையத்திலிருந்து செங்குத்து நாணை இருசமக்கூறிடும்",
  "q1.arc":"பலகையில்: வில் AB மையத்தில் {c}° தாங்குகிறது. வட்டத்தின் மேல் P இல் அது என்ன கோணம் தாங்கும்?","s.half":"பரிதிக் கோணம் = ½ × மையக் கோணம்",
  "q1.cyc":"பலகையில்: வட்ட நாற்கரம் A⁠B⁠C⁠D இல் ∠A = {a}°, ∠B = {b}°. ∠C, ∠D காண்க.","s.cyc":"வட்ட நாற்கரத்தின் எதிர்க் கோணங்களின் கூடுதல் 180°",
  "q1.tan":"பலகையில்: ஆரம் {r} m சக்கரம் சாலையில் நிற்கிறது. தொடுபுள்ளிக்கான ஆரம் சாலையுடன் என்ன கோணம் ஆக்கும்?","s.tan":"தொடுபுள்ளியில் தொடுகோடு ஆரத்துக்குச் செங்குத்து","a1.tan":"90°, ஆரம் ({r} m) எதுவானாலும்",
  "q1.two":"பலகையில்: P, ஆரம் {r} m வட்ட மையத்திலிருந்து {d} m தொலைவில். P இலிருந்து தொடுகோடுகளின் நீளம் என்ன?",
  "q1.tri":"பலகையில்: வட்டத்தினுள் உள்ள முக்கோணத்தில் ∠A = {a}°, ∠B = {b}°. ∠C காண்க.","s.tri":"முக்கோணக் கோணங்களின் கூடுதல் 180°",
  "q2":"ஒரு வட்டத்தின் ஆரம் {r} cm. ஒரு நாண் மையத்திலிருந்து {d} cm தொலைவில். நாணின் நீளம் என்ன?",
  "q3":"ஒரு வில் மையத்தில் {c}° தாங்குகிறது. வட்டத்தின் மீதிப் பகுதியில் உள்ள புள்ளியில் அது என்ன கோணம் தாங்கும்?",
  "q4":"வட்ட நாற்கரத்தின் ஒரு கோணம் {a}°. எதிர்க் கோணம் என்ன?",
  "q5":"ஒரு புள்ளி ஆரம் {r} cm வட்ட மையத்திலிருந்து {d} cm தொலைவில் உள்ளது. அந்தப் புள்ளியிலிருந்து தொடுகோட்டின் நீளம் என்ன?",
  "q6":"AB விட்டம், C வட்டத்தின் மேல். ∠C⁠A⁠B = {a}°. ∠C⁠B⁠A காண்க.","s.semi":"∠A⁠C⁠B = 90° (அரைவட்டக் கோணம்)",
  "c.same":"ஒவ்வோர் இருக்கையிலும் அதே கோணம்","c.tangent":"தொடுகோடு","c.perp":"ஆரம் ⟂ தொடுகோடு","c.one":"ஒரு புள்ளியில் தொடும்","c.circum":"சுற்றுவட்டம்","c.in":"உள்வட்டம்","c.oi":"இருசமவெட்டிகள் I இல்"
 },
 kn:{
  "sw.ch0":"ಒಂದು ಕಮಾನು ಸೇತುವೆ ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ಅಂಚಿನವರೆಗೆ) ಇರುವ ವೃತ್ತದ ಭಾಗ. ಅದರ ಕೆಳಗಿನ ರಸ್ತೆ ಒಂದು <b>ಜ್ಯಾ</b> (ವೃತ್ತದ ಎರಡು ಬಿಂದುಗಳನ್ನು ಜೋಡಿಸುವ ಸರಳ ರೇಖೆ), ಕೇಂದ್ರದಿಂದ ಅದರ ದೂರ {d} m.","sw.ch0x":"(ಜ್ಯಾ ತ್ರಿಜ್ಯಕ್ಕಿಂತ ಹತ್ತಿರವಿರಬೇಕು, ಆದ್ದರಿಂದ ಫಲಕ ಅದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮೌಲ್ಯ ಬಳಸುತ್ತದೆ.)","sw.ch1":"ಕೇಂದ್ರದಿಂದ ಜ್ಯಾವನ್ನು ಲಂಬಕೋನದಲ್ಲಿ ಸಂಧಿಸುವ ರೇಖೆ ಅದನ್ನು ಸರಿಯಾಗಿ <b>ಅರ್ಧ</b> ಮಾಡುತ್ತದೆ. ಇದರಿಂದ ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜ ಆಗುತ್ತದೆ: ತ್ರಿಜ್ಯ, ದೂರ, ಅರ್ಧ ಜ್ಯಾ.","sw.ch2":"ಲಂಬಕೋನ ತ್ರಿಭುಜದ ನಿಯಮ: ಅರ್ಧ ಜ್ಯಾ × ಅರ್ಧ ಜ್ಯಾ = {r} × {r} − {d} × {d}, ಆದ್ದರಿಂದ ಅರ್ಧ ಜ್ಯಾ {eq} {h} m.","sw.ch3":"ಪೂರ್ಣ ಜ್ಯಾ 2 × {h} {eq} <b>{c} m</b>. ಕೇಂದ್ರಕ್ಕೆ ಎಷ್ಟು ಹತ್ತಿರವೋ ಅಷ್ಟು ಉದ್ದ; ಕೇಂದ್ರದ ಮೂಲಕ ಹೋದರೆ ಅದು ವ್ಯಾಸ.","sw.chTry":"ಪ್ರಯತ್ನಿಸಿ: ದೂರ d ಅನ್ನು 0 ಕಡೆಗೆ ಸರಿಸಿ, ಜ್ಯಾ ಬೆಳೆದು ವ್ಯಾಸವಾಗುವುದನ್ನು ನೋಡಿ.","sw.ar0":"ರಂಗಮಂದಿರದ ಆಸನಗಳು ವೇದಿಕೆಯ ಅಂಚು AB ಸುತ್ತ ಒಂದು ವೃತ್ತದ ಮೇಲಿವೆ. ಕೇಂದ್ರದಿಂದ AB ಮಾಡುವ ಕೋನ {th}°.","sw.ar1":"ವೃತ್ತದ ನಿಯಮ: <b>ಕೇಂದ್ರ</b>ದಲ್ಲಿನ ಕೋನ, ವೃತ್ತದ ಉಳಿದ ಯಾವುದೇ ಬಿಂದುವಿನಿಂದ ಕಾಣುವ ಕೋನದ <b>ಎರಡು ಪಟ್ಟು</b>.","sw.ar2":"ಆದ್ದರಿಂದ ಆಸನ P ಯಿಂದ ವೇದಿಕೆ ಆವರಿಸುವ ಕೋನ {th} ÷ 2 = <b>{i}°</b>, P ಆ ಕಂಸದ ಮೇಲೆ ಎಲ್ಲೇ ಇರಲಿ.","sw.arSame":"ಅಲ್ಲಿನ ಪ್ರತಿ ಆಸನದಿಂದಲೂ ವೇದಿಕೆ ಒಂದೇ ಕೋನದಲ್ಲಿ ಕಾಣುತ್ತದೆ.","sw.arDia":"ಇಲ್ಲಿ AB ಒಂದು ವ್ಯಾಸ, ಆದ್ದರಿಂದ P ಯಲ್ಲಿನ ಕೋನ <b>ಲಂಬಕೋನ</b>.","sw.arTry":"ಪ್ರಯತ್ನಿಸಿ: P ಅನ್ನು ವೃತ್ತದ ಮೇಲೆ ಸರಿಸಿ: P ಯಲ್ಲಿನ ಕೋನ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.cy0":"ಒಂದು ದುಂಡಗಿನ ಕೊಳದ ಅಂಚಿನಲ್ಲಿ ನಾಲ್ಕು ದೀಪಗಳಿವೆ. ಅವುಗಳನ್ನು ಜೋಡಿಸಿದರೆ <b>ಚಕ್ರೀಯ ಚತುರ್ಭುಜ</b> ಸಿಗುತ್ತದೆ: ಪ್ರತಿ ಮೂಲೆಯೂ ಒಂದೇ ವೃತ್ತದ ಮೇಲಿರುವ ನಾಲ್ಕು ಬಾಹುಗಳ ಆಕಾರ.","sw.cy1":"ನಿಯಮ: ಅಂತಹ ಆಕಾರದ <b>ಎದುರುಬದುರು</b> ಮೂಲೆಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ <b>180°</b> (ಒಂದು ಸರಳ ರೇಖೆ).","sw.cy2":"ಮೂಲೆಗಳು A ಮತ್ತು C: {a} + {c} {e1} 180. ಮೂಲೆಗಳು B ಮತ್ತು D: {b} + {d} {e2} 180.","sw.cy3":"ಏಕೆ: ಪ್ರತಿ ಎದುರುಬದುರು ಜೋಡಿ ಸೇರಿ ಇಡೀ ವೃತ್ತವನ್ನು ನೋಡುತ್ತದೆ, ಕೇಂದ್ರದಿಂದ 360°, 360 ರ ಅರ್ಧ 180.","sw.cyTry":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ದೀಪವನ್ನು ವೃತ್ತದ ಮೇಲೆ ಸರಿಸಿ: ಎರಡು ಕೋನಗಳು ಬದಲಾಗುತ್ತವೆ, ಆದರೆ ಪ್ರತಿ ಎದುರುಬದುರು ಜೋಡಿಯ ಮೊತ್ತ 180° ಆಗಿಯೇ ಇರುತ್ತದೆ.","sw.tn0":"ತ್ರಿಜ್ಯ {r} m ಇರುವ ಚಕ್ರ ಸಮತಟ್ಟಾದ ರಸ್ತೆಯ ಮೇಲೆ ಉರುಳುತ್ತದೆ. ರಸ್ತೆ ಒಂದು <b>ಸ್ಪರ್ಶಕ</b>: ವೃತ್ತವನ್ನು ಒಂದೇ ಒಂದು ಬಿಂದುವಿನಲ್ಲಿ ಮುಟ್ಟುವ ರೇಖೆ.","sw.tn1":"ನಿಯಮ: ಸ್ಪರ್ಶಕ ಮುಟ್ಟುವ ಬಿಂದುವಿನಲ್ಲಿ ತ್ರಿಜ್ಯವನ್ನು ಯಾವಾಗಲೂ <b>ಲಂಬಕೋನ</b>ದಲ್ಲಿ (90°) ಸಂಧಿಸುತ್ತದೆ.","sw.tn2":"ಆದ್ದರಿಂದ ರಸ್ತೆಯವರೆಗೆ ನೇರವಾಗಿ ಕೆಳಗಿರುವ ಕಡ್ಡಿ ನೇರವಾಗಿ ನಿಂತಿದೆ. ಒಂದು ಪೂರ್ಣ ಸುತ್ತಿನಲ್ಲಿ ಚಕ್ರ ಉರುಳುವ ದೂರ 2 × π × {r} ≈ <b>{c} m</b> (π, ಪೈ, ಸುಮಾರು 3.14).","sw.tnTry":"ಪ್ರಯತ್ನಿಸಿ: ತ್ರಿಜ್ಯ ಬದಲಿಸಿ, ಪ್ರತಿ ಸುತ್ತಿನ ದೂರ ಅದೇ ಪ್ರಮಾಣದಲ್ಲಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.tw0":"ದೀಪದ ಕಂಬ P, ತ್ರಿಜ್ಯ {r} m ಇರುವ ದುಂಡಗಿನ ಕಾರಂಜಿಯ ಕೇಂದ್ರದಿಂದ {d} m ದೂರದಲ್ಲಿದೆ. P ಯಿಂದ ಎರಡು ಸರಳ ರೇಖೆಗಳು ವೃತ್ತವನ್ನು ಕೇವಲ ಮುಟ್ಟುತ್ತವೆ (ಸ್ಪರ್ಶಕಗಳು).","sw.tw0x":"(ಸ್ಪರ್ಶಕಗಳಿಗಾಗಿ P ವೃತ್ತದ ಹೊರಗಿರಬೇಕು.)","sw.tw1":"ನಿಯಮಗಳು: ಪ್ರತಿ ಸ್ಪರ್ಶಕ ತ್ರಿಜ್ಯವನ್ನು 90° ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ, ಮತ್ತು <b>ಒಂದು ಬಿಂದುವಿನಿಂದ ಎಳೆದ ಎರಡು ಸ್ಪರ್ಶಕಗಳ ಉದ್ದ ಸಮ</b>.","sw.twNo":"P ವೃತ್ತದ ಅಂಚಿನಲ್ಲಿ (ಅಥವಾ ಒಳಗೆ) ಇದ್ದರೆ ಸ್ಪರ್ಶಕಗಳು ಕುಗ್ಗಿ ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ: ನಿಜವಾದ ಸ್ಪರ್ಶಕ ಎಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.","sw.tw2":"ಲಂಬಕೋನ ತ್ರಿಭುಜದ ನಿಯಮ: ಸ್ಪರ್ಶಕ × ಸ್ಪರ್ಶಕ = {d} × {d} − {r} × {r}, ಆದ್ದರಿಂದ ಪ್ರತಿ ಸ್ಪರ್ಶಕ {eq} <b>{t} m</b>. ಅವು P ಯಲ್ಲಿ ಸಂಧಿಸುವ ಕೋನ {a}°.","sw.twTry":"ಪ್ರಯತ್ನಿಸಿ: P ಅನ್ನು ಇನ್ನಷ್ಟು ದೂರ ಸರಿಸಿ, ಸ್ಪರ್ಶಕಗಳು ಉದ್ದವಾಗುವುದನ್ನು ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಕೋನ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.pk0":"ಒಂದು ತ್ರಿಭುಜಾಕಾರದ ಉದ್ಯಾನ, ಅದರ 3 ಮೂಲೆಗಳ ಮೂಲಕ ಹೋಗುವ ತ್ರಿಜ್ಯ {r} m ಇರುವ ವೃತ್ತದ ಒಳಗೆ ಹೊಂದುತ್ತದೆ (<b>ಪರಿವೃತ್ತ</b>).","sw.pk1":"ಪ್ರತಿ ತ್ರಿಭುಜಕ್ಕೂ ಮೂಲೆಗಳ ಮೂಲಕ ಹೋಗುವ ಹೊರ ವೃತ್ತ ಮತ್ತು 3 ಬಾಹುಗಳನ್ನೂ ಮುಟ್ಟುವ ಒಳ ವೃತ್ತ (<b>ಅಂತರ್ವೃತ್ತ</b>) ಇರುತ್ತವೆ; ಒಳ ವೃತ್ತದ ಕೇಂದ್ರ ಮೂಲೆಗಳನ್ನು ಅರ್ಧ ಮಾಡುವ ರೇಖೆಗಳು ಸಂಧಿಸುವಲ್ಲಿ ಇರುತ್ತದೆ.","sw.pk2":"ಇಲ್ಲಿ ಕೋನಗಳು {angs} (ಮೊತ್ತ 180°), ಒಳ ವೃತ್ತದ ತ್ರಿಜ್ಯ ≈ <b>{ri} m</b>.","sw.pkTry":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನ ಬದಲಿಸಿ, ತ್ರಿಭುಜ ಎಷ್ಟು ಸಮವಾಗಿದೆಯೋ ಒಳ ವೃತ್ತ ಅಷ್ಟು ದೊಡ್ಡದಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವೃತ್ತ ಪ್ರಮೇಯಗಳು: ಜ್ಯಾಗಳು, ಕೋನಗಳು, ಸ್ಪರ್ಶಕಗಳು",
  "fsub":"ಕೇಂದ್ರದಿಂದ ಲಂಬವು ಜ್ಯಾವನ್ನು ಅರ್ಧಿಸುತ್ತದೆ · ಅರ್ಧವೃತ್ತದಲ್ಲಿ ಕೋನ = 90° · ಚಕ್ರೀಯ ಚತುರ್ಭುಜ: ಎದುರು ಕೋನಗಳ ಮೊತ್ತ 180° · ಸ್ಪರ್ಶಕ ⟂ ತ್ರಿಜ್ಯ",
  "idea":"ಕೇಂದ್ರವೇ ಎಲ್ಲವನ್ನೂ ನಿರ್ಧರಿಸುತ್ತದೆ: ಒಂದು ಕಂಸವು ಕೇಂದ್ರದಲ್ಲಿ ಉಂಟುಮಾಡುವ ಕೋನ, ವೃತ್ತದ ಉಳಿದ ಭಾಗದ ಯಾವುದೇ ಬಿಂದುವಿನಲ್ಲಿ ಉಂಟುಮಾಡುವ ಕೋನದ ಎರಡರಷ್ಟು.",
  "p.r":"ತ್ರಿಜ್ಯ r","p.d":"ಕೇಂದ್ರದಿಂದ ದೂರ d","p.th":"ಕೇಂದ್ರದಲ್ಲಿ ಕೋನ","p.u":"P ಯ ಸ್ಥಾನ",
  "ex.bridge":"🌉 ಕಮಾನು ಸೇತುವೆ: ಜ್ಯಾ ಮತ್ತು ಕೇಂದ್ರ","ex.theatre":"🎭 ರಂಗಮಂದಿರದ ಆಸನಗಳು: ಕಂಸದ ಮೇಲಿನ ಕೋನಗಳು","ex.pond":"⛲ ಕೊಳದ ಸುತ್ತ ದೀಪಗಳು: ಚಕ್ರೀಯ ಚತುರ್ಭುಜ","ex.wheel":"🚲 ರಸ್ತೆಯ ಮೇಲೆ ಚಕ್ರ: ಸ್ಪರ್ಶಕ","ex.lamp":"🏮 ದೀಪದ ಕಂಬದಿಂದ ಎರಡು ಸ್ಪರ್ಶಕಗಳು","ex.park":"🔺 ತ್ರಿಭುಜಾಕಾರದ ಉದ್ಯಾನ: ಅಂತರ್ವೃತ್ತ ಮತ್ತು ಪರಿವೃತ್ತ",
  "v.dc":"O ಇಂದ ಜ್ಯಾದ ದೂರ","v.half":"ಅರ್ಧ ಜ್ಯಾ","v.chord":"ಜ್ಯಾ AB","v.central":"ಕೇಂದ್ರದಲ್ಲಿ ಕೋನ","v.inscribed":"P ಯಲ್ಲಿ ಕೋನ","v.seat":"P ಯ ಸ್ಥಾನ","v.contact":"ತ್ರಿಜ್ಯ–ರಸ್ತೆ ಕೋನ","v.turn":"ಒಂದು ಸುತ್ತಿನ ದೂರ",
  "v.op":"ದೂರ OP","v.tl":"ಸ್ಪರ್ಶಕಗಳು PT₁, PT₂","v.tang":"ಸ್ಪರ್ಶಕಗಳ ನಡುವಿನ ಕೋನ","v.R":"ಪರಿವೃತ್ತದ ತ್ರಿಜ್ಯ","v.ri":"ಅಂತರ್ವೃತ್ತದ ತ್ರಿಜ್ಯ","v.angs":"ಕೋನಗಳು A, B, C",
  "t1.chord":"O ಇಂದ ಲಂಬವು ಜ್ಯಾವನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ: (ಅರ್ಧ ಜ್ಯಾ)² = r² − d² = {r}² − {d}², ಆದ್ದರಿಂದ ಅರ್ಧ ಜ್ಯಾ {h} m, ಜ್ಯಾ {c} m.",
  "t2.chord":"ವಿಲೋಮ: ಯಾವುದೇ ಜ್ಯಾದ ಲಂಬಾರ್ಧಕವು ಕೇಂದ್ರದ ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಎರಡು ಜ್ಯಾಗಳ ಲಂಬಾರ್ಧಕಗಳು ಕೇಂದ್ರದಲ್ಲಿ ಸೇರುತ್ತವೆ: ಒಡೆದ ತಟ್ಟೆಯ ಕೇಂದ್ರವನ್ನು ಹೀಗೆ ಕಂಡುಹಿಡಿಯಬಹುದು.",
  "t3.chord":"ಸಮ ಜ್ಯಾಗಳು ಕೇಂದ್ರದಿಂದ ಸಮ ದೂರದಲ್ಲಿರುತ್ತವೆ ಮತ್ತು ಕೇಂದ್ರದಲ್ಲಿ ಸಮ ಕೋನಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತವೆ.",
  "t4.chord":"ಕೇಳಿ: ಜ್ಯಾವನ್ನು ಕೇಂದ್ರದ ಹತ್ತಿರ ಸರಿಸಿ. ಅದರ ಉದ್ದ ಏನಾಗುತ್ತದೆ? (ಹೆಚ್ಚುತ್ತದೆ; ಅತಿ ಉದ್ದದ ಜ್ಯಾ ವ್ಯಾಸ.)",
  "t1.arc":"ಕಂಸ AB ಕೇಂದ್ರದಲ್ಲಿ {c}° ಮತ್ತು P ಯಲ್ಲಿ {i}° ಉಂಟುಮಾಡುತ್ತದೆ: ಕೇಂದ್ರದಲ್ಲಿನ ಕೋನ ಪರಿಧಿಯ ಮೇಲಿನ ಕೋನದ ಎರಡರಷ್ಟು.",
  "t2.arc":"ಒಂದೇ ಕಂಸದ ಮೇಲಿನ ಪ್ರತಿ ಆಸನದಿಂದ ವೇದಿಕೆ ಒಂದೇ ಕೋನದಲ್ಲಿ ಕಾಣುತ್ತದೆ: ಒಂದೇ ವೃತ್ತಖಂಡದ ಕೋನಗಳು ಸಮ.",
  "t2.semi":"ಇಲ್ಲಿ AB ವ್ಯಾಸ, ಆದ್ದರಿಂದ P ಯಲ್ಲಿ ಪ್ರತಿ ಕೋನವೂ 90°: ಅರ್ಧವೃತ್ತದಲ್ಲಿನ ಕೋನ ಲಂಬಕೋನ.",
  "t3.arc":"ಕೇಳಿ: ಕೇಂದ್ರದಲ್ಲಿನ ಕೋನವನ್ನು 180° ಮಾಡಿ. ಪ್ರತಿ ಆಸನ ಯಾವ ಕೋನ ನೋಡುತ್ತದೆ? (90°: ಅರ್ಧವೃತ್ತದಲ್ಲಿ ಕೋನ.)",
  "t4.arc":"ಬಡಗಿಗಳು ಸೆಟ್ ಸ್ಕ್ವೇರ್‌ನಿಂದ ಅರ್ಧವೃತ್ತ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ: ಮೂಲೆ ಯಾವಾಗಲೂ ವಕ್ರವನ್ನು ಮುಟ್ಟುತ್ತದೆ.",
  "t1.cyc":"ನಾಲ್ಕೂ ಮೂಲೆಗಳು ಒಂದೇ ವೃತ್ತದ ಮೇಲಿವೆ, ಆದ್ದರಿಂದ ಎದುರು ಕೋನಗಳ ಮೊತ್ತ 180°: {a}° + {c}° ಮತ್ತು {b}° + {d}°.",
  "t2.cyc":"ವಿಲೋಮ: ಒಂದು ಚತುರ್ಭುಜದ ಒಂದು ಜೊತೆ ಎದುರು ಕೋನಗಳ ಮೊತ್ತ 180° ಆದರೆ ಅದರ ನಾಲ್ಕು ಶೃಂಗಗಳು ಒಂದು ವೃತ್ತದ ಮೇಲಿರುತ್ತವೆ (ಅದು ಚಕ್ರೀಯ).",
  "t3.cyc":"ಏಕೆ? ∠A ಮತ್ತು ∠C ಎರಡು ಕಂಸಗಳ ಮೇಲಿವೆ, ಅವು ಸೇರಿ ಇಡೀ ವೃತ್ತ: ಅವುಗಳ ಕೇಂದ್ರ ಕೋನಗಳ ಮೊತ್ತ 360°, ಆದ್ದರಿಂದ ಈ ಕೋನಗಳ ಮೊತ್ತ 180°.",
  "t4.cyc":"ಕೇಳಿ: ಆಯತವಲ್ಲದ ಸಮಾಂತರ ಚತುರ್ಭುಜ ಚಕ್ರೀಯವಾಗಬಹುದೇ? (ಇಲ್ಲ: ಅದರ ಎದುರು ಕೋನಗಳು ಸಮ, ಆದ್ದರಿಂದ ಎರಡೂ 90° ಆಗಬೇಕು.)",
  "t1.tan":"ರಸ್ತೆ ಚಕ್ರವನ್ನು ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಮುಟ್ಟುತ್ತದೆ: ಅದು ಸ್ಪರ್ಶಕ. ಆ ಬಿಂದುವಿಗೆ ಕಡ್ಡಿ (ತ್ರಿಜ್ಯ {r} m) ರಸ್ತೆಗೆ ಲಂಬ.",
  "t2.tan":"ವೃತ್ತದ ಒಳಗಿನ ಬಿಂದುವಿನಿಂದ: ಸ್ಪರ್ಶಕ ಇಲ್ಲ; ವೃತ್ತದ ಮೇಲೆ: ನಿಖರವಾಗಿ ಒಂದು; ಹೊರಗೆ: ನಿಖರವಾಗಿ ಎರಡು.",
  "t3.tan":"ಕೇಳಿ: ಸ್ಪರ್ಶ ಬಿಂದುವಿನಲ್ಲಿ ಚಕ್ರ ಏಕೆ ಜಾರುವುದಿಲ್ಲ? (ಅಲ್ಲಿ ತ್ರಿಜ್ಯ ಲಂಬವಾಗಿದೆ: ಚಕ್ರ ನೇರವಾಗಿ ಕೆಳಗೆ ಒತ್ತುತ್ತದೆ.)",
  "t4.tan":"ಸ್ಪರ್ಶಕವು ಎರಡು ಛೇದನ ಬಿಂದುಗಳು ಹತ್ತಿರ ಬಂದು ಒಂದಾಗುವ ಛೇದಕ ರೇಖೆಯ ಮಿತಿ.",
  "t1.two":"P ಕೇಂದ್ರದಿಂದ {d} m, r = {r} m. ಪ್ರತಿ ಸ್ಪರ್ಶಕ √(OP² − r²) = {l} m: ಹೊರಗಿನ ಬಿಂದುವಿನಿಂದ ಎಳೆದ ಎರಡು ಸ್ಪರ್ಶಕಗಳು ಸಮ.",
  "t2.two":"ಸ್ಪರ್ಶಕಗಳ ನಡುವಿನ ಕೋನ {a}°. OP ಅದನ್ನು ಅರ್ಧಿಸುತ್ತದೆ, ಮತ್ತು T₁, T₂ ಗೆ ತ್ರಿಜ್ಯಗಳು ಸ್ಪರ್ಶಕಗಳೊಂದಿಗೆ 90° ಮಾಡುತ್ತವೆ.",
  "t3.two":"ಸಾಧನೆ: OT₁P ಮತ್ತು OT₂P ತ್ರಿಭುಜಗಳಲ್ಲಿ OT₁ = OT₂, OP ಸಾಮಾನ್ಯ, T ಯಲ್ಲಿ ಲಂಬಕೋನಗಳು: ಅವು ಸರ್ವಸಮ (ಲಂ.ಕ.ಬಾ).",
  "t4.two":"ಕೇಳಿ: ದೀಪದ ಕಂಬವನ್ನು ದೂರ ಸರಿಸಿ. ಸ್ಪರ್ಶಕದ ಉದ್ದ ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಕೋನ ಏನಾಗುತ್ತವೆ?",
  "t1.tri":"ಪ್ರತಿ ತ್ರಿಭುಜಕ್ಕೂ 3 ಶೃಂಗಗಳ ಮೂಲಕ ಹೋಗುವ ಪರಿವೃತ್ತ (ತ್ರಿಜ್ಯ {R} m, ಲಂಬಾರ್ಧಕಗಳು ಸೇರುವಲ್ಲಿ ಕೇಂದ್ರ) ಮತ್ತು 3 ಬಾಹುಗಳನ್ನು ಮುಟ್ಟುವ ಅಂತರ್ವೃತ್ತ (ತ್ರಿಜ್ಯ {ri} m, ಕೋನಾರ್ಧಕಗಳು ಸೇರುವ ಕೇಂದ್ರ I) ಇರುತ್ತವೆ.",
  "t2.tri":"ಅಂತರ್ವೃತ್ತವು ಉದ್ಯಾನದೊಳಗೆ ಹಿಡಿಸುವ ಅತಿ ದೊಡ್ಡ ದುಂಡು ಕಾರಂಜಿ; ಪರಿವೃತ್ತವು ಅದರ ಸುತ್ತಲಿನ ಅತಿ ಸಣ್ಣ ದುಂಡು ಬೇಲಿ.",
  "t3.tri":"ಲಂಬಕೋನ ತ್ರಿಭುಜದಲ್ಲಿ ಪರಿಕೇಂದ್ರವು ವಿಕರ್ಣದ ಮಧ್ಯಬಿಂದು (ಅರ್ಧವೃತ್ತದಲ್ಲಿ ಕೋನ).",
  "t4.tri":"ಕೇಳಿ: ವಿಶಾಲಕೋನ ತ್ರಿಭುಜದ ಪರಿಕೇಂದ್ರ ಎಲ್ಲಿದೆ? (ತ್ರಿಭುಜದ ಹೊರಗೆ.)",
  "q1.chord":"ಫಲಕದಲ್ಲಿ: ತ್ರಿಜ್ಯ {r} m ವೃತ್ತದಲ್ಲಿ ಕೇಂದ್ರದಿಂದ {d} m ದೂರದಲ್ಲಿ ಒಂದು ಜ್ಯಾ ಇದೆ. ಜ್ಯಾ ಎಷ್ಟು ಉದ್ದ?","s.perp":"ಕೇಂದ್ರದಿಂದ ಲಂಬವು ಜ್ಯಾವನ್ನು ಅರ್ಧಿಸುತ್ತದೆ",
  "q1.arc":"ಫಲಕದಲ್ಲಿ: ಕಂಸ AB ಕೇಂದ್ರದಲ್ಲಿ {c}° ಉಂಟುಮಾಡುತ್ತದೆ. ವೃತ್ತದ ಮೇಲಿನ P ಯಲ್ಲಿ ಅದು ಯಾವ ಕೋನ ಮಾಡುತ್ತದೆ?","s.half":"ಪರಿಧಿಯ ಮೇಲಿನ ಕೋನ = ½ × ಕೇಂದ್ರದಲ್ಲಿನ ಕೋನ",
  "q1.cyc":"ಫಲಕದಲ್ಲಿ: ಚಕ್ರೀಯ ಚತುರ್ಭುಜ A⁠B⁠C⁠D ಯಲ್ಲಿ ∠A = {a}°, ∠B = {b}°. ∠C ಮತ್ತು ∠D ಕಂಡುಹಿಡಿಯಿರಿ.","s.cyc":"ಚಕ್ರೀಯ ಚತುರ್ಭುಜದ ಎದುರು ಕೋನಗಳ ಮೊತ್ತ 180°",
  "q1.tan":"ಫಲಕದಲ್ಲಿ: ತ್ರಿಜ್ಯ {r} m ಚಕ್ರ ರಸ್ತೆಯ ಮೇಲಿದೆ. ಸ್ಪರ್ಶ ಬಿಂದುವಿಗೆ ತ್ರಿಜ್ಯ ರಸ್ತೆಯೊಂದಿಗೆ ಯಾವ ಕೋನ ಮಾಡುತ್ತದೆ?","s.tan":"ಸ್ಪರ್ಶ ಬಿಂದುವಿನಲ್ಲಿ ಸ್ಪರ್ಶಕವು ತ್ರಿಜ್ಯಕ್ಕೆ ಲಂಬ","a1.tan":"90°, ತ್ರಿಜ್ಯ ({r} m) ಎಷ್ಟೇ ಇರಲಿ",
  "q1.two":"ಫಲಕದಲ್ಲಿ: P, ತ್ರಿಜ್ಯ {r} m ವೃತ್ತದ ಕೇಂದ್ರದಿಂದ {d} m ದೂರದಲ್ಲಿದೆ. P ಇಂದ ಸ್ಪರ್ಶಕಗಳು ಎಷ್ಟು ಉದ್ದ?",
  "q1.tri":"ಫಲಕದಲ್ಲಿ: ವೃತ್ತದೊಳಗಿನ ತ್ರಿಭುಜದಲ್ಲಿ ∠A = {a}°, ∠B = {b}°. ∠C ಕಂಡುಹಿಡಿಯಿರಿ.","s.tri":"ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 180°",
  "q2":"ಒಂದು ವೃತ್ತದ ತ್ರಿಜ್ಯ {r} cm. ಒಂದು ಜ್ಯಾ ಕೇಂದ್ರದಿಂದ {d} cm ದೂರದಲ್ಲಿದೆ. ಜ್ಯಾ ಎಷ್ಟು ಉದ್ದ?",
  "q3":"ಒಂದು ಕಂಸ ಕೇಂದ್ರದಲ್ಲಿ {c}° ಉಂಟುಮಾಡುತ್ತದೆ. ವೃತ್ತದ ಉಳಿದ ಭಾಗದ ಬಿಂದುವಿನಲ್ಲಿ ಅದು ಯಾವ ಕೋನ ಮಾಡುತ್ತದೆ?",
  "q4":"ಚಕ್ರೀಯ ಚತುರ್ಭುಜದ ಒಂದು ಕೋನ {a}°. ಎದುರು ಕೋನ ಎಷ್ಟು?",
  "q5":"ಒಂದು ಬಿಂದು ತ್ರಿಜ್ಯ {r} cm ವೃತ್ತದ ಕೇಂದ್ರದಿಂದ {d} cm ದೂರದಲ್ಲಿದೆ. ಆ ಬಿಂದುವಿನಿಂದ ಸ್ಪರ್ಶಕ ಎಷ್ಟು ಉದ್ದ?",
  "q6":"AB ವ್ಯಾಸ, C ವೃತ್ತದ ಮೇಲಿದೆ. ∠C⁠A⁠B = {a}°. ∠C⁠B⁠A ಕಂಡುಹಿಡಿಯಿರಿ.","s.semi":"∠A⁠C⁠B = 90° (ಅರ್ಧವೃತ್ತದಲ್ಲಿ ಕೋನ)",
  "c.same":"ಪ್ರತಿ ಆಸನದಿಂದ ಅದೇ ಕೋನ","c.tangent":"ಸ್ಪರ್ಶಕ","c.perp":"ತ್ರಿಜ್ಯ ⟂ ಸ್ಪರ್ಶಕ","c.one":"ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಮುಟ್ಟುತ್ತದೆ","c.circum":"ಪರಿವೃತ್ತ","c.in":"ಅಂತರ್ವೃತ್ತ","c.oi":"ಅರ್ಧಕಗಳು I ಯಲ್ಲಿ ಸೇರುತ್ತವೆ"
 }
},
kw:{
  en:{law:["circle theorem","chord","tangent","cyclic quadrilateral","inscribed angle","angle at the centre","angle at the center","semicircle","incircle","circumcircle","subtended"],
    cb:["circle theorem","two tangents","tangents from","cyclic quadrilateral","inscribed angle","angle at the centre","angle at the center","incircle","circumcircle","perpendicular to the radius"],rad:["radius"],cen:["angle at the centre","angle at the center","central angle"],
    ex:{bridge:["chord","perpendicular bisector of a chord"],theatre:["theatre","theater","seats","inscribed angle","subtended","same segment","angle at the centre","angle at the center"],pond:["cyclic","four lamps","opposite angles"],
      wheel:["wheel","road","touches the road","perpendicular to radius"],lamp:["two tangents","lamp post","external point","tangent length"],park:["incircle","circumcircle","inscribed circle","circumscribed","triangular park"]},
    param:{r:["radius"]},insc:["at the circumference","inscribed","on the circle"]},
  es:{law:["teorema de la circunferencia","cuerda","tangente","cuadrilátero cíclico","ángulo inscrito","ángulo central","semicircunferencia","inscrita","circunscrita"],
    cb:["teorema de la circunferencia","dos tangentes","cuadrilátero cíclico","ángulo inscrito","ángulo central","perpendicular al radio"],rad:["radio"],cen:["ángulo central","en el centro"],
    ex:{bridge:["cuerda"],theatre:["teatro","asientos","ángulo inscrito","ángulo central"],pond:["cíclico","farolas","estanque"],wheel:["rueda","calle","perpendicular al radio"],lamp:["dos tangentes","farola","punto exterior"],park:["inscrita","circunscrita","parque triangular"]},
    param:{r:["radio"]},insc:["inscrito"]},
  hi:{law:["वृत्त प्रमेय","जीवा ","स्पर्श रेखा","चक्रीय चतुर्भुज","अर्धवृत्त","अंतःवृत्त","परिवृत्त","केंद्र पर कोण"],
    cb:["वृत्त प्रमेय","दो स्पर्श रेखा","चक्रीय चतुर्भुज","अंतःवृत्त","परिवृत्त","त्रिज्या पर लंब","केंद्र पर कोण"],rad:["त्रिज्या"],cen:["केंद्र पर"],
    ex:{bridge:["जीवा "],theatre:["रंगमंच","सीट","केंद्र पर कोण","परिधि पर कोण"],pond:["चक्रीय","दीपक","तालाब"],wheel:["पहिया","पहिये","सड़क","त्रिज्या पर लंब"],lamp:["दो स्पर्श रेखा","लैंप","बाहरी बिंदु"],park:["अंतःवृत्त","परिवृत्त","त्रिभुजाकार पार्क"]},
    param:{r:["त्रिज्या"]},insc:["परिधि पर"]},
  te:{law:["వృత్త సిద్ధాంత","జ్యా ","స్పర్శరేఖ","చక్రీయ చతుర్భుజ","అర్ధవృత్త","అంతర్వృత్త","పరివృత్త","కేంద్రం వద్ద కోణం"],
    cb:["వృత్త సిద్ధాంత","రెండు స్పర్శరేఖ","చక్రీయ చతుర్భుజ","అంతర్వృత్త","పరివృత్త","వ్యాసార్ధానికి లంబ","కేంద్రం వద్ద కోణం"],rad:["వ్యాసార్ధ"],cen:["కేంద్రం వద్ద"],
    ex:{bridge:["జ్యా "],theatre:["థియేటర్","సీట్లు","కేంద్రం వద్ద కోణం","పరిధిపై కోణం"],pond:["చక్రీయ","దీపాలు","చెరువు"],wheel:["చక్రం","రోడ్డు"],lamp:["రెండు స్పర్శరేఖ","దీప స్తంభ","బాహ్య బిందు"],park:["అంతర్వృత్త","పరివృత్త","త్రిభుజాకార పార్కు"]},
    param:{r:["వ్యాసార్ధం"]},insc:["పరిధిపై"]},
  ta:{law:["வட்டத் தேற்ற","நாண் ","தொடுகோடு","வட்ட நாற்கர","அரைவட்ட","உள்வட்ட","சுற்றுவட்ட","மையக் கோண"],
    cb:["வட்டத் தேற்ற","இரண்டு தொடுகோடு","வெளிப்புள்ளியிலிருந்து","வட்ட நாற்கர","உள்வட்ட","சுற்றுவட்ட","மையக் கோண"],rad:["ஆரம்"],cen:["மையக் கோண","மையத்தில்"],
    ex:{bridge:["நாண் ","நாணின்"],theatre:["அரங்க","இருக்கை","மையக் கோண","பரிதிக் கோண"],pond:["வட்ட நாற்கர","விளக்குகள்","குளம்"],wheel:["சக்கர","சாலை"],lamp:["இரண்டு தொடுகோடு","விளக்குக் கம்ப","வெளிப்புள்ளி"],park:["உள்வட்ட","சுற்றுவட்ட","முக்கோணப் பூங்கா"]},
    param:{r:["ஆரம்"]},insc:["பரிதி"]},
  kn:{law:["ವೃತ್ತ ಪ್ರಮೇಯ","ಜ್ಯಾ ","ಸ್ಪರ್ಶಕ","ಚಕ್ರೀಯ ಚತುರ್ಭುಜ","ಅರ್ಧವೃತ್ತ","ಅಂತರ್ವೃತ್ತ","ಪರಿವೃತ್ತ","ಕೇಂದ್ರದಲ್ಲಿ ಕೋನ"],
    cb:["ವೃತ್ತ ಪ್ರಮೇಯ","ಎರಡು ಸ್ಪರ್ಶಕ","ಚಕ್ರೀಯ ಚತುರ್ಭುಜ","ಅಂತರ್ವೃತ್ತ","ಪರಿವೃತ್ತ","ತ್ರಿಜ್ಯಕ್ಕೆ ಲಂಬ","ಕೇಂದ್ರದಲ್ಲಿ ಕೋನ"],rad:["ತ್ರಿಜ್ಯ"],cen:["ಕೇಂದ್ರದಲ್ಲಿ"],
    ex:{bridge:["ಜ್ಯಾ "],theatre:["ರಂಗಮಂದಿರ","ಆಸನ","ಕೇಂದ್ರದಲ್ಲಿ ಕೋನ","ಪರಿಧಿಯಲ್ಲಿ ಕೋನ"],pond:["ಚಕ್ರೀಯ","ದೀಪಗಳು","ಕೊಳ"],wheel:["ಚಕ್ರ","ರಸ್ತೆ"],lamp:["ಎರಡು ಸ್ಪರ್ಶಕ","ದೀಪದ ಕಂಬ","ಹೊರಗಿನ ಬಿಂದು"],park:["ಅಂತರ್ವೃತ್ತ","ಪರಿವೃತ್ತ","ತ್ರಿಭುಜಾಕಾರದ ಉದ್ಯಾನ"]},
    param:{r:["ತ್ರಿಜ್ಯ"]},insc:["ಪರಿಧಿಯಲ್ಲಿ"]}
}
});
})(window.TB);
