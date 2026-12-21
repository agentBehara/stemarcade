// Quadrilaterals: Family, Diagonals & Mid-point Theorem — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='quads', tx=TB.tr(ID);
const SH={gate:'para',tile:'rhom',kite:'kite',canal:'trap',ladder:'mid',balance:'cen'};
const LOOK={gate:'#8d6e63',tile:'#4fc3f7',kite:'#ef5350',canal:'#81c784',ladder:'#ffb74d',balance:'#ba68c8'};
const dist=(P,Q)=>Math.hypot(Q[0]-P[0],Q[1]-P[1]);
const angAt=(P,Q,R)=>{ const a=Math.atan2(P[1]-Q[1],P[0]-Q[0]), b=Math.atan2(R[1]-Q[1],R[0]-Q[0]); let d=Math.abs(a-b)/RAD; if(d>180) d=360-d; return d; };
const mid=(P,Q)=>[(P[0]+Q[0])/2,(P[1]+Q[1])/2];
TB.topic({
id:ID, subj:'math', ord:131, short:"∠A + ∠B + ∠C + ∠D = 360°",
hint:["length","angle"],
formula:'∠A + ∠B + ∠C + ∠D = 360°',
params:{ a:{l:'p.a',u:'m',min:0.2,max:20,step:0.1,kind:'length'}, b:{l:'p.b',u:'m',min:0.2,max:20,step:0.1,kind:'length'},
  ang:{l:'p.ang',u:'°',min:30,max:150,step:1,kind:'angle'}, h:{l:'p.h',u:'m',min:0.2,max:20,step:0.1,kind:'length'} },
examples:[
  {id:'gate',set:{a:4,b:2.5,ang:60,h:2}},
  {id:'tile',set:{a:0.3,b:0.3,ang:60,h:0.3}},
  {id:'kite',set:{a:0.4,b:0.7,ang:100,h:0.5}},
  {id:'canal',set:{a:6,b:2,ang:60,h:1.5}},
  {id:'ladder',set:{a:2,b:1.2,ang:70,h:1}},
  {id:'balance',set:{a:0.25,b:0.3,ang:65,h:0.2}}
],
calc(p){ const a=Math.max(+p.a||1,0.01), b0=Math.max(+p.b||1,0.01), g=clamp(+p.ang||60,1,179)*RAD, h=Math.max(+p.h||1,0.01);
  return {a,b:b0,g,h}; },
shape(p,ex){ const {a,b,g,h}=this.calc(p), s=SH[ex.id]; let V, tri=false;
  if(s==='para') V=[[0,0],[a,0],[a+b*Math.cos(g),b*Math.sin(g)],[b*Math.cos(g),b*Math.sin(g)]];
  else if(s==='rhom') V=[[0,0],[a,0],[a+a*Math.cos(g),a*Math.sin(g)],[a*Math.cos(g),a*Math.sin(g)]];
  else if(s==='kite'){ const hx=a*Math.sin(g/2), hy=a*Math.cos(g/2), bb=Math.max(b,hx*1.02), dy=Math.sqrt(bb*bb-hx*hx); V=[[0,0],[-hx,-hy],[0,-hy-dy],[hx,-hy]]; }
  else if(s==='trap') V=[[0,0],[b,0],[(b+a)/2,h],[(b-a)/2,h]];
  else { tri=true; V=[[0,0],[b,0],[a*Math.cos(g),a*Math.sin(g)]]; }
  return {V,tri,s}; },
info(p,ex){ const {V,tri,s}=this.shape(p,ex), n=V.length;
  const sides=V.map((P,i)=>dist(P,V[(i+1)%n])), angs=V.map((P,i)=>angAt(V[(i+n-1)%n],P,V[(i+1)%n]));
  const o={V,tri,s,sides,angs};
  if(!tri){ o.d1=dist(V[0],V[2]); o.d2=dist(V[1],V[3]); const A=V[0],C=V[2],B=V[1],D=V[3];
    const den=(C[0]-A[0])*(D[1]-B[1])-(C[1]-A[1])*(D[0]-B[0]); const u=Math.abs(den)<1e-12?0.5:((B[0]-A[0])*(D[1]-B[1])-(B[1]-A[1])*(D[0]-B[0]))/den;
    o.O=[A[0]+u*(C[0]-A[0]),A[1]+u*(C[1]-A[1])]; o.u=u; o.v=dist(B,o.O)/Math.max(o.d2,1e-9);
    o.cross=angAt(A,o.O,B); o.area=0.5*Math.abs(V.reduce((t,P,i)=>t+P[0]*V[(i+1)%n][1]-V[(i+1)%n][0]*P[1],0)); }
  else { const [A,B,C]=V; o.M1=mid(A,C); o.M2=mid(B,C); o.mseg=dist(o.M1,o.M2); o.D=mid(B,C); o.G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3]; o.med=dist(A,o.D); o.AG=dist(A,o.G); o.GD=dist(o.G,o.D); }
  return o; },
vals(p,r,ex){ const o=this.info(p,ex), m=v=>fmt(v)+' m', d=v=>fmt(v,1)+'°';
  if(o.tri){ if(o.s==='mid') return [[tx('v.base')+' AB',m(o.sides[0])],[tx('v.mseg'),m(o.mseg)],['AB ÷ 2',m(o.sides[0]/2)],[tx('v.angs'),o.angs.map(d).join(', ')]];
    return [[tx('v.med')+' AD',m(o.med)],['AG',m(o.AG)],['GD',m(o.GD)],['AG ÷ GD',fmt(o.AG/Math.max(o.GD,1e-9),2)]]; }
  return [[tx('v.sides'),o.sides.map(v=>fmt(v)).join(', ')+' m'],[tx('v.angs'),o.angs.map(d).join(', ')],[tx('v.sum'),d(o.angs.reduce((x,y)=>x+y,0))],
    [tx('v.diag'),m(o.d1)+', '+m(o.d2)],[tx('v.cross'),d(o.cross)],[tx('v.area'),fmt(o.area)+' m²']]; },
simple(p,r,ex){ const out=[], o=this.info(p,ex), s=o.s, F=v=>fmt(v), D=v=>fmt(v,1), sum=D(o.angs.reduce((x,y)=>x+y,0)), sq=Math.abs(o.angs[0]-90)<0.5;
  const four='Any four-sided shape (quadrilateral) splits into 2 triangles along a diagonal (a corner-to-corner line), so its 4 angles add to 2 × 180 = <b>360°</b>.';
  if(s==='para'){
    out.push(`A folding gate is a <b>parallelogram</b>: a slanted rectangle whose opposite sides are parallel (never meet). Its sides are ${F(o.sides[0])} m and ${F(o.sides[1])} m.`);
    out.push(four);
    out.push(`Opposite angles are equal, and neighbours add to 180°: ${D(o.angs[0])} + ${D(o.angs[1])} = 180. All four: ${sum}°.`);
    out.push(`The diagonals (${F(o.d1)} m and ${F(o.d2)} m) cut each other exactly in half.`+(sq?' At 90° it is a <b>rectangle</b>, and the diagonals are equal too.':''));
    out.push('Try it: set the angle to 90° and watch the gate become a rectangle with equal diagonals.'); }
  else if(s==='rhom'){
    out.push(`A floor tile is a <b>rhombus</b>: all 4 sides equal (${F(o.sides[0])} m), like a pushed-over square.`);
    out.push(four);
    out.push(`The diagonals (${F(o.d1)} m and ${F(o.d2)} m) cross at ${D(o.cross)}°: a right angle, and each cuts the other in half.`);
    out.push(`Area = half of diagonal × diagonal: ${F(o.d1)} × ${F(o.d2)} ÷ 2 ≈ <b>${F(o.area)} m²</b>.`+(sq?' At 90° the rhombus is a <b>square</b>.':''));
    out.push('Try it: change the angle toward 90° and watch the two diagonals become equal.'); }
  else if(s==='kite'){
    out.push(`A festival kite has two pairs of equal sides next to each other: ${F(o.sides[0])} m and ${F(o.sides[1])} m.`+(p.b<o.sides[1]-1e-9?' (The long side was too short to close the shape, so the board lengthened it.)':''));
    out.push(four);
    out.push(`The long stick (spine) is a line of <b>symmetry</b> (fold line): the two angles between unequal sides are equal, ${D(o.angs[1])}° each.`);
    out.push(`The two sticks (diagonals, ${F(o.d1)} m and ${F(o.d2)} m) cross at ${D(o.cross)}°, a right angle.`);
    out.push('Try it: change the angle at the top and watch the cross-stick get longer or shorter.'); }
  else if(s==='trap'){
    out.push(`A canal's cross-section is a <b>trapezium</b>: one pair of parallel sides, the top (${F(o.sides[2])} m) and the bottom (${F(o.sides[0])} m), ${F(p.h)} m apart.`);
    out.push(four);
    out.push(`The slanted sides are equal, so the two bottom angles match: ${D(o.angs[0])}° and ${D(o.angs[1])}°. The two angles along one slanted side add to 180°: ${D(o.angs[0])} + ${D(o.angs[3])} = 180.`);
    out.push(`Area = average of the parallel sides × height: (${F(o.sides[2])} + ${F(o.sides[0])}) ÷ 2 × ${F(p.h)} ≈ <b>${F(o.area)} m²</b> of water when full.`);
    out.push('Try it: make the top as long as the bottom and watch the trapezium become a rectangle.'); }
  else if(s==='mid'){
    out.push(`An A-frame ladder makes a triangle. A bar joins the middles (midpoints) of its two legs. The floor gap AB is ${F(o.sides[0])} m.`);
    out.push('<b>Mid-point rule</b>: a line joining the middles of two sides of a triangle is parallel to the third side and exactly <b>half</b> as long.');
    out.push(`So the bar = ${F(o.sides[0])} ÷ 2 = <b>${F(o.mseg)} m</b>, and it is parallel to the floor.`);
    out.push('Try it: spread the ladder wider and watch the bar grow at half the rate.'); }
  else {
    out.push(`A cardboard triangle. A <b>median</b> is a line from a corner to the middle of the opposite side; here AD is ${F(o.med)} m.`);
    out.push('All three medians meet at one point, the <b>centroid</b> G: the balance point. The triangle balances on a pencil there.');
    out.push(`G splits each median 2 : 1: AG = ${F(o.AG)} m and GD = ${F(o.GD)} m, and ${F(o.AG)} ≈ 2 × ${F(o.GD)}.`);
    out.push('Try it: change a side and watch G move, always two thirds of the way down each median.'); }
  return out; },
talk(p,r,ex){ const o=this.info(p,ex), F=v=>fmt(v), D=v=>fmt(v,1), s=o.s;
  if(s==='para') return [tx('t1.para',{a:F(o.sides[0]),b:F(o.sides[1]),x:D(o.angs[0]),y:D(o.angs[1]),d1:F(o.d1),d2:F(o.d2),h1:F(o.d1/2),h2:F(o.d2/2)}),tx(Math.abs(o.angs[0]-90)<0.5?'t2.rect':'t2.para'),tx('t3.cond'),tx('t3.sym'),tx('t4.sum'),tx('t5.fam')];
  if(s==='rhom') return [tx('t1.rhom',{a:F(o.sides[0]),d1:F(o.d1),d2:F(o.d2),c:D(o.cross),A:F(o.area)}),tx(Math.abs(o.angs[0]-90)<0.5?'t2.sq':'t2.rhom'),tx('t3.rhom'),tx('t4.sum'),tx('t5.fam')];
  if(s==='kite') return [tx('t1.kite',{a:F(o.sides[0]),b:F(o.sides[1]),d1:F(o.d1),d2:F(o.d2),c:D(o.cross),x:D(o.angs[1])}),tx('t2.kite'),tx('t3.kite'),tx('t4.sum'),tx('t5.fam')];
  if(s==='trap') return [tx('t1.trap',{a:F(o.sides[2]),b:F(o.sides[0]),x:D(o.angs[0]),y:D(o.angs[1]),d1:F(o.d1),d2:F(o.d2)}),tx('t2.trap'),tx('t3.trap'),tx('t4.sum'),tx('t5.fam')];
  if(s==='mid') return [tx('t1.mid',{b:F(o.sides[0]),m:F(o.mseg)}),tx('t2.mid'),tx('t3.mid'),tx('t4.mid')];
  return [tx('t1.cen',{m:F(o.med),g:F(o.AG),d:F(o.GD)}),tx('t2.cen'),tx('t3.cen'),tx('t4.cen')]; },
draw(c,W,H,p,r,t,ex){
  const o=this.info(p,ex), fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.55,0,1), col=LOOK[ex.id];
  sky(c,W,H);
  // fit the figure into a box on the left
  const xs=o.V.map(P=>P[0]), ys=o.V.map(P=>P[1]); let x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
  if(!o.tri&&false) x1=x1; const bw=560, bh=380, sc=Math.min(bw/Math.max(x1-x0,1e-6),bh/Math.max(y1-y0,1e-6));
  const ox=40+(bw-(x1-x0)*sc)/2, oy=90+(bh-(y1-y0)*sc)/2; const S=P=>[ox+(P[0]-x0)*sc,oy+(y1-P[1])*sc];
  const V=o.V.map(S), n=V.length, Lb=['A','B','C','D'];
  // object look
  c.fillStyle=col; c.globalAlpha=0.35; c.beginPath(); V.forEach((P,i)=>i?c.lineTo(...P):c.moveTo(...P)); c.closePath(); c.fill(); c.globalAlpha=1;
  if(ex.id==='kite'){ c.strokeStyle='#fff8e1'; c.lineWidth=2; c.beginPath(); c.moveTo(...V[2]); for(let i=1;i<=12;i++) c.lineTo(V[2][0]+Math.sin(i*0.9+t*3)*14,V[2][1]+i*9); c.stroke(); }
  if(ex.id==='canal'){ c.fillStyle='#4fc3f7'; c.globalAlpha=0.55; const wl=0.6+0.1*Math.sin(t*2); c.beginPath(); const A=V[0],B=V[1],C=V[2],D=V[3];
    const L=[A[0]+(D[0]-A[0])*wl,A[1]+(D[1]-A[1])*wl], R=[B[0]+(C[0]-B[0])*wl,B[1]+(C[1]-B[1])*wl]; c.moveTo(...A); c.lineTo(...B); c.lineTo(...R); c.lineTo(...L); c.closePath(); c.fill(); c.globalAlpha=1; }
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); V.forEach((P,i)=>i?c.lineTo(...P):c.moveTo(...P)); c.closePath(); c.stroke();
  // vertex letters and angles
  const cen=[V.reduce((s,P)=>s+P[0],0)/n,V.reduce((s,P)=>s+P[1],0)/n];
  V.forEach((P,i)=>{ const dx=P[0]-cen[0], dy=P[1]-cen[1], L=Math.hypot(dx,dy)||1; label(c,Lb[i],P[0]+dx/L*22,P[1]+dy/L*22,THEME.ink,15);
    if(n===4||o.s==='mid'){ const ia=Math.min(1,k*n*0.5-i*0.5); if(ia>0||fin) label(c,fmt(o.angs[i],1)+'°',P[0]-dx/L*46,P[1]-dy/L*46,THEME.gold,13); } });
  if(n===4){ // diagonals grow, meet at O
    const A=V[0],B=V[1],C=V[2],D=V[3], f=clamp(k*1.4-0.2,0,1);
    c.setLineDash([7,6]); c.lineWidth=2.5; c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(...A); c.lineTo(A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f); c.stroke();
    c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(...B); c.lineTo(B[0]+(D[0]-B[0])*f,B[1]+(D[1]-B[1])*f); c.stroke(); c.setLineDash([]);
    if(f>=1){ const O=S(o.O); c.fillStyle=THEME.good; c.beginPath(); c.arc(O[0],O[1],6,0,7); c.fill(); label(c,'O',O[0]+16,O[1]-14,THEME.good,14);
      if(Math.abs(o.cross-90)<0.5){ c.strokeStyle=THEME.good; c.lineWidth=2; const ua=[(A[0]-O[0]),(A[1]-O[1])], ub=[(B[0]-O[0]),(B[1]-O[1])], la=Math.hypot(...ua)||1, lb=Math.hypot(...ub)||1, q=12;
        c.beginPath(); c.moveTo(O[0]+ua[0]/la*q,O[1]+ua[1]/la*q); c.lineTo(O[0]+ua[0]/la*q+ub[0]/lb*q,O[1]+ua[1]/la*q+ub[1]/lb*q); c.lineTo(O[0]+ub[0]/lb*q,O[1]+ub[1]/lb*q); c.stroke(); } }
    // side lengths
    V.forEach((P,i)=>{ const Q=V[(i+1)%4], M=mid(P,Q), dx=M[0]-cen[0], dy=M[1]-cen[1], L=Math.hypot(dx,dy)||1; label(c,fmt(o.sides[i])+' m',M[0]+dx/L*26,M[1]+dy/L*26,THEME.muted,13); });
    if(o.s==='para'&&k>=1&&!fin){ // central symmetry: a ghost turns 180° about O
      const O=S(o.O), q=(t%8)/8, rot=clamp((q-0.7)/0.25,0,1)*Math.PI; c.save(); c.translate(O[0],O[1]); c.rotate(rot); c.strokeStyle=THEME.gold; c.globalAlpha=0.6; c.lineWidth=2; c.beginPath(); V.forEach((P,i)=>i?c.lineTo(P[0]-O[0],P[1]-O[1]):c.moveTo(P[0]-O[0],P[1]-O[1])); c.closePath(); c.stroke(); c.restore(); }
    const lines=[`∠A + ∠B + ∠C + ∠D = ${fmt(o.angs.reduce((x,y)=>x+y,0),1)}°`,`AC = ${fmt(o.d1)} m,  BD = ${fmt(o.d2)} m`,`AO : OC = ${fmt(o.u,2)} : ${fmt(1-o.u,2)}`,`∠A⁠O⁠B = ${fmt(o.cross,1)}°`];
    readout(c,lines,W-330,24);
    label(c,tx('c.'+o.s),W-180,470,col,20);
  } else {
    const [A,B,C]=V;
    if(o.s==='mid'){ const M1=S(o.M1), M2=S(o.M2), f=clamp(k*1.3,0,1);
      [M1,M2].forEach(M=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(M[0],M[1],6,0,7); c.fill(); });
      c.strokeStyle=THEME.gold; c.lineWidth=5; c.beginPath(); c.moveTo(...M1); c.lineTo(M1[0]+(M2[0]-M1[0])*f,M1[1]+(M2[1]-M1[1])*f); c.stroke();
      label(c,'P',M1[0]-20,M1[1],THEME.gold,14); label(c,'Q',M2[0]+20,M2[1],THEME.gold,14);
      label(c,'PQ = '+fmt(o.mseg)+' m',(M1[0]+M2[0])/2,(M1[1]+M2[1])/2-22,THEME.gold,15); label(c,'AB = '+fmt(o.sides[0])+' m',(A[0]+B[0])/2,A[1]+28,THEME.vel,15);
      readout(c,['P, Q = '+tx('c.mids'),'PQ ∥ AB','PQ = ½ AB',`${fmt(o.mseg)} = ½ × ${fmt(o.sides[0])}`],W-330,24);
    } else { const D=S(o.D), G=S(o.G), M3=S(mid(o.V[0],o.V[2])), M4=S(mid(o.V[0],o.V[1])), f=clamp(k*1.3,0,1);
      [[A,D],[B,M3],[C,M4]].forEach(([P,Q],i)=>{ c.strokeStyle=[THEME.vel,THEME.force,THEME.fric][i]; c.lineWidth=2.5; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(Q[0]-P[0])*f,P[1]+(Q[1]-P[1])*f); c.stroke(); });
      if(f>=1){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(G[0],G[1],8,0,7); c.fill(); label(c,'G',G[0]+18,G[1]-14,THEME.gold,15);
        // central symmetry: the triangle turned 180° about D makes a parallelogram
        const A2=[2*D[0]-A[0],2*D[1]-A[1]]; c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(...B); c.lineTo(...A2); c.lineTo(...C); c.stroke(); c.setLineDash([]); }
      label(c,'D',D[0]+14,D[1]+16,THEME.vel,14);
      // pencil under G
      c.fillStyle='#ffca28'; c.fillRect(G[0]-5,Math.max(G[1]+10,oy+bh-10),10,40);
      readout(c,[`AD = ${fmt(o.med)} m`,`AG = ${fmt(o.AG)} m,  GD = ${fmt(o.GD)} m`,'AG : GD = 2 : 1'],W-330,24);
    }
  } },
problems(p,r,ex){ const o=this.info(p,ex), F=v=>fmt(v), D=v=>fmt(v,1); let cur;
  if(o.tri&&o.s==='mid') cur={from:true,q:tx('q1.mid',{b:F(o.sides[0])}),steps:[tx('s1.mid'),`PQ = ½ × ${F(o.sides[0])}`],ans:F(o.mseg)+' m'};
  else if(o.tri) cur={from:true,q:tx('q1.cen',{m:F(o.med)}),steps:['AG : GD = 2 : 1',`AG = ⅔ × ${F(o.med)} = ${F(o.AG)} m`,`GD = ⅓ × ${F(o.med)} = ${F(o.GD)} m`],ans:`AG = ${F(o.AG)} m, GD = ${F(o.GD)} m`};
  else if(o.s==='rhom') cur={from:true,q:tx('q1.rhom',{d1:F(o.d1),d2:F(o.d2)}),steps:[tx('s1.rhom'),`a² = (${F(o.d1/2)})² + (${F(o.d2/2)})²`,`A = ½ × ${F(o.d1)} × ${F(o.d2)} = ${F(o.area)} m²`],ans:`${F(o.sides[0])} m, ${F(o.area)} m²`};
  else cur={from:true,q:tx('q1.quad',{x:D(o.angs[0]),y:D(o.angs[1]),z:D(o.angs[2])}),steps:['∠D = 360° − (∠A + ∠B + ∠C)',`∠D = 360° − ${D(o.angs[0]+o.angs[1]+o.angs[2])}°`],ans:`∠D = ${D(o.angs[3])}°`};
  const x=pick([55,65,70,72,80,110]);
  const q2={q:tx('q2',{x}),steps:[tx('s2a'),`180° − ${x}° = ${180-x}°`],ans:`${x}°, ${180-x}°, ${x}°, ${180-x}°`};
  const a3=rint(70,110), b3=rint(60,120,5), c3=rint(70,100);
  const q3={q:tx('q3',{a:a3,b:b3,c:c3}),steps:['∠A + ∠B + ∠C + ∠D = 360°',`∠D = 360° − (${a3}° + ${b3}° + ${c3}°)`],ans:`∠D = ${360-a3-b3-c3}°`};
  const T=pick([[6,8,5],[10,24,13],[16,12,10],[18,24,15]]);
  const q4={q:tx('q4',{d1:T[0],d2:T[1]}),steps:[tx('s1.rhom'),`a² = ${T[0]/2}² + ${T[1]/2}² = ${T[2]*T[2]}`],ans:`${T[2]} cm`};
  const b5=pick([8,10,12,14,18]);
  const q5={q:tx('q5',{b:b5}),steps:[tx('s1.mid'),`PQ = ½ × ${b5}`],ans:`${b5/2} cm`};
  const m6=pick([9,12,15,18]);
  const q6={q:tx('q6',{m:m6}),steps:['AG : GD = 2 : 1',`AG = ⅔ × ${m6} = ${m6*2/3}`],ans:`AG = ${m6*2/3} cm, GD = ${m6/3} cm`};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const ex=x.ex, s=SH[ex.id];
  const L=nums.filter(n=>n.kind==='length'), A=nums.filter(n=>n.kind==='angle');
  if(A[0]) setP('ang',A[0].v);
  if(!L.length){ const bare=nums.filter(n=>!n.kind); bare.forEach(n=>n.kind='used'); if(bare[0]) L.push({v:bare[0].v,f:1}); if(bare[1]) L.push({v:bare[1].v,f:1}); }
  const v=i=>L[i].v*(L[i].f||1);
  if(s==='trap'){ if(L[0]) setP('a',v(0)); if(L[1]) setP('b',v(1)); if(L[2]) setP('h',v(2)); return; }
  if(s==='rhom'){ if(L[0]){ setP('a',v(0)); setP('b',v(0)); } return; }
  if(s==='mid'||s==='cen'){ if(L[0]) setP('b',v(0)); if(L[1]) setP('a',v(1)); return; }
  if(L[0]) setP('a',v(0)); if(L[1]) setP('b',v(1)); },
tests:[
  ["en","folding gate parallelogram with sides 4 m and 2.5 m at 60°","gate",{"a":4,"b":2.5,"ang":60}],
  ["en","rhombus floor tile, side 0.3 m, angle 60°","tile",{"a":0.3,"ang":60}],
  ["en","festival kite quadrilateral: short sides 0.4 m, long sides 0.7 m, top angle 100°","kite",{"a":0.4,"b":0.7,"ang":100}],
  ["en","trapezium canal: top 6 m, bottom 2 m, depth 1.5 m","canal",{"a":6,"b":2,"h":1.5}],
  ["en","mid-point theorem: a-frame ladder rung joining the midpoints, base 1.2 m","ladder",{"b":1.2}],
  ["en","medians and centroid: balance a cardboard triangle on a pencil","balance",{}],
  ["es","puerta plegable en forma de paralelogramo con lados de 4 m y 2.5 m a 60°","gate",{"a":4,"b":2.5,"ang":60}],
  ["es","teorema del punto medio en una escalera de tijera","ladder",{}],
  ["hi","समांतर चतुर्भुज फाटक, भुजाएँ 4 m और 2.5 m, कोण 60°","gate",{"a":4,"b":2.5,"ang":60}],
  ["hi","समचतुर्भुज टाइल, भुजा 0.3 m","tile",{"a":0.3}],
  ["te","గాలిపటం చతుర్భుజం: చిన్న భుజాలు 0.4 m, పొడవైన భుజాలు 0.7 m","kite",{"a":0.4,"b":0.7}],
  ["te","త్రిభుజ మధ్యగత రేఖలు కలిసే బిందువు, అట్ట త్రిభుజం","balance",{}],
  ["ta","சரிவகக் கால்வாய்: மேல் 6 m, அடி 2 m, ஆழம் 1.5 m","canal",{"a":6,"b":2,"h":1.5}],
  ["ta","இணைகரக் கதவு, பக்கங்கள் 4 m, 2.5 m","gate",{"a":4,"b":2.5}],
  ["kn","ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ: ಏಣಿಯ ಮಧ್ಯದ ಮೆಟ್ಟಿಲು","ladder",{}],
  ["kn","ವಜ್ರಾಕೃತಿ ಟೈಲ್, ಬಾಹು 0.3 m","tile",{"a":0.3}]
],
i18n:{
 en:{
  "name":"Quadrilaterals: Family, Diagonals & Mid-point Theorem",
  "fsub":"parallelogram, rectangle, rhombus, square, kite, trapezium · mid-point theorem · medians meet at the centroid",
  "idea":"A diagonal cuts any quadrilateral into two triangles, so its angles add to 360°; each special quadrilateral has its own rules for sides, angles and diagonals.",
  "p.a":"side a","p.b":"side b","p.ang":"angle","p.h":"height h",
  "ex.gate":"🚧 Folding gate: parallelogram","ex.tile":"🔷 Rhombus floor tile","ex.kite":"🪁 Festival kite","ex.canal":"🌾 Canal: trapezium","ex.ladder":"🪜 A-frame ladder: mid-point theorem","ex.balance":"✏️ Balance a triangle: centroid",
  "v.sides":"sides AB, BC, CD, DA","v.angs":"angles","v.sum":"angle sum","v.diag":"diagonals AC, BD","v.cross":"angle between diagonals","v.area":"area","v.base":"base","v.mseg":"segment PQ","v.med":"median",
  "t1.para":"Opposite sides are equal ({a} m and {b} m); opposite angles are equal; neighbours add to 180°: {x}° + {y}° = 180°. The diagonals {d1} m and {d2} m cut each other in half ({h1} m and {h2} m).",
  "t2.para":"Make the angle 90° and the parallelogram becomes a rectangle: then the diagonals are also equal.",
  "t2.rect":"At 90° this is a rectangle: a parallelogram with equal diagonals.",
  "t3.cond":"A quadrilateral is a parallelogram if any one is true: both pairs of opposite sides equal, both pairs of opposite angles equal, the diagonals bisect each other, or one pair of sides is equal and parallel.",
  "t3.sym":"Central symmetry: turn a parallelogram 180° about O (where the diagonals meet) and it lands on itself.",
  "t4.sum":"Draw one diagonal: two triangles, 180° + 180° = 360°. That is why every quadrilateral's angles add to 360°.",
  "t5.fam":"Family: every square is a rectangle and a rhombus; every rectangle and rhombus is a parallelogram; a parallelogram is a trapezium with two pairs of parallel sides (some books say exactly one pair).",
  "t1.rhom":"All four sides are {a} m. The diagonals {d1} m and {d2} m cross at {c}°: they bisect each other at right angles. Area = ½ × d₁ × d₂ = {A} m².",
  "t2.rhom":"Make the angle 90° and the rhombus becomes a square: equal diagonals too.",
  "t2.sq":"At 90° this is a square: equal sides, right angles, equal diagonals that cross at 90°.",
  "t3.rhom":"Ask: a rhombus has diagonals 6 cm and 8 cm. How long is a side? (Half-diagonals 3 and 4 → side 5.)",
  "t1.kite":"Two pairs of equal neighbouring sides ({a} m and {b} m). The diagonals {d1} m and {d2} m cross at {c}°. The angles between unequal sides are equal ({x}° each).",
  "t2.kite":"The long diagonal (the kite's spine) is a line of symmetry and the perpendicular bisector of the cross-stick.",
  "t3.kite":"Ask: is a rhombus a kite? (Yes: its neighbouring sides are equal too.)",
  "t1.trap":"One pair of parallel sides: top {a} m, bottom {b} m. Equal legs (isosceles trapezium) give equal base angles ({x}° and {y}°) and equal diagonals ({d1} m and {d2} m).",
  "t2.trap":"The angles along each leg add to 180°, because the top and bottom are parallel (co-interior angles).",
  "t3.trap":"Canals and dam walls are trapezium-shaped: the sloping sides stop the soil from falling in.",
  "t1.mid":"P and Q are the midpoints of AC and BC. PQ = {m} m is exactly half of AB = {b} m, and PQ is parallel to AB.",
  "t2.mid":"Mid-point theorem: the segment joining the midpoints of two sides of a triangle is parallel to the third side and half as long.",
  "t3.mid":"Converse: a line through the midpoint of one side, parallel to another side, cuts the third side in half.",
  "t4.mid":"Ask: join the midpoints of the four sides of any quadrilateral. What shape do you get? (Always a parallelogram.)",
  "t1.cen":"The three medians meet at the centroid G. On median AD = {m} m: AG = {g} m and GD = {d} m, so AG = 2 × GD.",
  "t2.cen":"G is the balance point: a cardboard triangle balances on a pencil placed at G.",
  "t3.cen":"Central symmetry: turn the triangle 180° about D, the midpoint of BC, and the two copies make a parallelogram with AD as half a diagonal.",
  "t4.cen":"Ask: why must the three medians pass through one point? (Each divides the others in the ratio 2 : 1.)",
  "q1.quad":"On the board: three angles of the quadrilateral are {x}°, {y}° and {z}°. Find the fourth angle.",
  "q1.rhom":"On the board: a rhombus has diagonals {d1} m and {d2} m. Find its side and its area.","s1.rhom":"The diagonals bisect each other at 90°: use Pythagoras on half-diagonals",
  "q1.mid":"On the board: AB = {b} m. P and Q are midpoints of AC and BC. How long is PQ?","s1.mid":"Mid-point theorem: PQ = ½ AB",
  "q1.cen":"On the board: median AD is {m} m. Find AG and GD, where G is the centroid.",
  "q2":"One angle of a parallelogram is {x}°. Find the other three angles.","s2a":"Neighbouring angles add to 180°; opposite angles are equal",
  "q3":"Three angles of a quadrilateral are {a}°, {b}° and {c}°. Find the fourth.",
  "q4":"The diagonals of a rhombus are {d1} cm and {d2} cm. How long is each side?",
  "q5":"In a triangle, the base is {b} cm. How long is the segment joining the midpoints of the other two sides?",
  "q6":"A median of a triangle is {m} cm long. How far is the centroid from the vertex and from the side?",
  "c.para":"parallelogram","c.rhom":"rhombus","c.kite":"kite","c.trap":"trapezium","c.mids":"midpoints"
 },
 es:{
  "name":"Cuadriláteros: familia, diagonales y teorema del punto medio",
  "fsub":"paralelogramo, rectángulo, rombo, cuadrado, deltoide, trapecio · teorema del punto medio · las medianas se cortan en el baricentro",
  "idea":"Una diagonal divide cualquier cuadrilátero en dos triángulos, así que sus ángulos suman 360°; cada cuadrilátero especial tiene sus reglas de lados, ángulos y diagonales.",
  "p.a":"lado a","p.b":"lado b","p.ang":"ángulo","p.h":"altura h",
  "ex.gate":"🚧 Puerta plegable: paralelogramo","ex.tile":"🔷 Baldosa en rombo","ex.kite":"🪁 Cometa de fiesta","ex.canal":"🌾 Canal: trapecio","ex.ladder":"🪜 Escalera de tijera: punto medio","ex.balance":"✏️ Equilibrar un triángulo: baricentro",
  "v.sides":"lados AB, BC, CD, DA","v.angs":"ángulos","v.sum":"suma de ángulos","v.diag":"diagonales AC, BD","v.cross":"ángulo entre diagonales","v.area":"área","v.base":"base","v.mseg":"segmento PQ","v.med":"mediana",
  "t1.para":"Los lados opuestos son iguales ({a} m y {b} m); los ángulos opuestos son iguales; los vecinos suman 180°: {x}° + {y}° = 180°. Las diagonales {d1} m y {d2} m se cortan por la mitad ({h1} m y {h2} m).",
  "t2.para":"Con un ángulo de 90° el paralelogramo se vuelve rectángulo: entonces las diagonales también son iguales.",
  "t2.rect":"A 90° es un rectángulo: un paralelogramo con diagonales iguales.",
  "t3.cond":"Un cuadrilátero es paralelogramo si se cumple una de estas: lados opuestos iguales, ángulos opuestos iguales, diagonales que se bisecan, o un par de lados iguales y paralelos.",
  "t3.sym":"Simetría central: gira el paralelogramo 180° alrededor de O (donde se cortan las diagonales) y cae sobre sí mismo.",
  "t4.sum":"Traza una diagonal: dos triángulos, 180° + 180° = 360°. Por eso los ángulos de todo cuadrilátero suman 360°.",
  "t5.fam":"Familia: todo cuadrado es rectángulo y rombo; todo rectángulo y rombo es paralelogramo; un paralelogramo es un trapecio con dos pares de lados paralelos (algunos libros piden exactamente un par).",
  "t1.rhom":"Los cuatro lados miden {a} m. Las diagonales {d1} m y {d2} m se cortan a {c}°: se bisecan en ángulo recto. Área = ½ × d₁ × d₂ = {A} m².",
  "t2.rhom":"Con 90° el rombo se vuelve cuadrado: también con diagonales iguales.",
  "t2.sq":"A 90° es un cuadrado: lados iguales, ángulos rectos y diagonales iguales que se cortan a 90°.",
  "t3.rhom":"Pregunta: un rombo tiene diagonales de 6 cm y 8 cm. ¿Cuánto mide un lado? (Semidiagonales 3 y 4 → lado 5.)",
  "t1.kite":"Dos pares de lados vecinos iguales ({a} m y {b} m). Las diagonales {d1} m y {d2} m se cortan a {c}°. Los ángulos entre lados desiguales son iguales ({x}° cada uno).",
  "t2.kite":"La diagonal larga (la varilla central de la cometa) es eje de simetría y mediatriz de la varilla transversal.",
  "t3.kite":"Pregunta: ¿un rombo es un deltoide? (Sí: también tiene lados vecinos iguales.)",
  "t1.trap":"Un par de lados paralelos: arriba {a} m, abajo {b} m. Con lados oblicuos iguales (trapecio isósceles) los ángulos de la base son iguales ({x}° y {y}°) y las diagonales también ({d1} m y {d2} m).",
  "t2.trap":"Los ángulos de cada lado oblicuo suman 180°, porque arriba y abajo son paralelos (ángulos conjugados internos).",
  "t3.trap":"Los canales y las presas tienen forma de trapecio: los lados inclinados evitan que la tierra se derrumbe.",
  "t1.mid":"P y Q son los puntos medios de AC y BC. PQ = {m} m es justo la mitad de AB = {b} m, y PQ es paralelo a AB.",
  "t2.mid":"Teorema del punto medio: el segmento que une los puntos medios de dos lados de un triángulo es paralelo al tercero y mide la mitad.",
  "t3.mid":"Recíproco: una recta por el punto medio de un lado, paralela a otro lado, corta al tercero por la mitad.",
  "t4.mid":"Pregunta: une los puntos medios de los cuatro lados de cualquier cuadrilátero. ¿Qué figura sale? (Siempre un paralelogramo.)",
  "t1.cen":"Las tres medianas se cortan en el baricentro G. En la mediana AD = {m} m: AG = {g} m y GD = {d} m, así que AG = 2 × GD.",
  "t2.cen":"G es el punto de equilibrio: un triángulo de cartón se sostiene sobre un lápiz puesto en G.",
  "t3.cen":"Simetría central: gira el triángulo 180° alrededor de D, punto medio de BC, y las dos copias forman un paralelogramo con AD como media diagonal.",
  "t4.cen":"Pregunta: ¿por qué las tres medianas pasan por un mismo punto? (Cada una divide a las otras en razón 2 : 1.)",
  "q1.quad":"En la pizarra: tres ángulos del cuadrilátero miden {x}°, {y}° y {z}°. Halla el cuarto.",
  "q1.rhom":"En la pizarra: un rombo tiene diagonales de {d1} m y {d2} m. Halla su lado y su área.","s1.rhom":"Las diagonales se bisecan a 90°: usa Pitágoras con las semidiagonales",
  "q1.mid":"En la pizarra: AB = {b} m. P y Q son puntos medios de AC y BC. ¿Cuánto mide PQ?","s1.mid":"Teorema del punto medio: PQ = ½ AB",
  "q1.cen":"En la pizarra: la mediana AD mide {m} m. Halla AG y GD, siendo G el baricentro.",
  "q2":"Un ángulo de un paralelogramo mide {x}°. Halla los otros tres.","s2a":"Los ángulos vecinos suman 180°; los opuestos son iguales",
  "q3":"Tres ángulos de un cuadrilátero miden {a}°, {b}° y {c}°. Halla el cuarto.",
  "q4":"Las diagonales de un rombo miden {d1} cm y {d2} cm. ¿Cuánto mide cada lado?",
  "q5":"En un triángulo la base mide {b} cm. ¿Cuánto mide el segmento que une los puntos medios de los otros dos lados?",
  "q6":"Una mediana de un triángulo mide {m} cm. ¿A qué distancia está el baricentro del vértice y del lado?",
  "c.para":"paralelogramo","c.rhom":"rombo","c.kite":"deltoide","c.trap":"trapecio","c.mids":"puntos medios"
 },
 hi:{
  "name":"चतुर्भुज: परिवार, विकर्ण और मध्य-बिंदु प्रमेय",
  "fsub":"समांतर चतुर्भुज, आयत, समचतुर्भुज, वर्ग, पतंग, समलंब · मध्य-बिंदु प्रमेय · माध्यिकाएँ केन्द्रक पर मिलती हैं",
  "idea":"एक विकर्ण किसी भी चतुर्भुज को दो त्रिभुजों में बाँटता है, इसलिए उसके कोणों का योग 360° है; हर विशेष चतुर्भुज की भुजाओं, कोणों और विकर्णों के अपने नियम हैं।",
  "p.a":"भुजा a","p.b":"भुजा b","p.ang":"कोण","p.h":"ऊँचाई h",
  "ex.gate":"🚧 मोड़ने वाला फाटक: समांतर चतुर्भुज","ex.tile":"🔷 समचतुर्भुज टाइल","ex.kite":"🪁 त्योहार की पतंग","ex.canal":"🌾 नहर: समलंब","ex.ladder":"🪜 दोमुँही सीढ़ी: मध्य-बिंदु प्रमेय","ex.balance":"✏️ त्रिभुज का संतुलन: केन्द्रक",
  "v.sides":"भुजाएँ AB, BC, CD, DA","v.angs":"कोण","v.sum":"कोणों का योग","v.diag":"विकर्ण AC, BD","v.cross":"विकर्णों के बीच कोण","v.area":"क्षेत्रफल","v.base":"आधार","v.mseg":"रेखाखंड PQ","v.med":"माध्यिका",
  "t1.para":"सम्मुख भुजाएँ बराबर ({a} m और {b} m); सम्मुख कोण बराबर; आसन्न कोणों का योग 180°: {x}° + {y}° = 180°। विकर्ण {d1} m और {d2} m एक-दूसरे को समद्विभाजित करते हैं ({h1} m और {h2} m)।",
  "t2.para":"कोण 90° कीजिए तो समांतर चतुर्भुज आयत बन जाता है: तब विकर्ण भी बराबर होते हैं।",
  "t2.rect":"90° पर यह आयत है: बराबर विकर्णों वाला समांतर चतुर्भुज।",
  "t3.cond":"चतुर्भुज समांतर चतुर्भुज है यदि इनमें से कोई एक सत्य हो: सम्मुख भुजाएँ बराबर, सम्मुख कोण बराबर, विकर्ण परस्पर समद्विभाजित, या एक युग्म भुजाएँ बराबर और समांतर।",
  "t3.sym":"केंद्रीय सममिति: समांतर चतुर्भुज को O (विकर्णों का मिलन बिंदु) के परितः 180° घुमाइए, वह स्वयं पर आ जाता है।",
  "t4.sum":"एक विकर्ण खींचिए: दो त्रिभुज, 180° + 180° = 360°। इसीलिए हर चतुर्भुज के कोणों का योग 360° है।",
  "t5.fam":"परिवार: हर वर्ग एक आयत और समचतुर्भुज है; हर आयत और समचतुर्भुज समांतर चतुर्भुज है; समांतर चतुर्भुज में समांतर भुजाओं के दो युग्म होते हैं, समलंब में कम से कम एक।",
  "t1.rhom":"चारों भुजाएँ {a} m हैं। विकर्ण {d1} m और {d2} m, {c}° पर काटते हैं: वे परस्पर लंब समद्विभाजक हैं। क्षेत्रफल = ½ × d₁ × d₂ = {A} m²।",
  "t2.rhom":"कोण 90° कीजिए तो समचतुर्भुज वर्ग बन जाता है: विकर्ण भी बराबर।",
  "t2.sq":"90° पर यह वर्ग है: बराबर भुजाएँ, समकोण, और 90° पर काटते बराबर विकर्ण।",
  "t3.rhom":"पूछिए: समचतुर्भुज के विकर्ण 6 cm और 8 cm हैं। भुजा कितनी है? (आधे विकर्ण 3 और 4 → भुजा 5।)",
  "t1.kite":"आसन्न बराबर भुजाओं के दो युग्म ({a} m और {b} m)। विकर्ण {d1} m और {d2} m, {c}° पर काटते हैं। असमान भुजाओं के बीच के कोण बराबर हैं (प्रत्येक {x}°)।",
  "t2.kite":"लंबा विकर्ण (पतंग की रीढ़) सममिति रेखा है और आड़ी तीली का लंब समद्विभाजक है।",
  "t3.kite":"पूछिए: क्या समचतुर्भुज एक पतंग है? (हाँ: उसकी आसन्न भुजाएँ भी बराबर हैं।)",
  "t1.trap":"समांतर भुजाओं का एक युग्म: ऊपर {a} m, नीचे {b} m। बराबर तिरछी भुजाओं (समद्विबाहु समलंब) से आधार कोण बराबर ({x}° और {y}°) और विकर्ण बराबर ({d1} m और {d2} m)।",
  "t2.trap":"हर तिरछी भुजा के साथ के कोणों का योग 180° है, क्योंकि ऊपर और नीचे की भुजाएँ समांतर हैं (अंतः कोण)।",
  "t3.trap":"नहरें और बाँध की दीवारें समलंब आकार की होती हैं: ढलवाँ किनारे मिट्टी को गिरने से रोकते हैं।",
  "t1.mid":"P और Q, AC और BC के मध्य-बिंदु हैं। PQ = {m} m, AB = {b} m का ठीक आधा है, और PQ, AB के समांतर है।",
  "t2.mid":"मध्य-बिंदु प्रमेय: त्रिभुज की दो भुजाओं के मध्य-बिंदुओं को मिलाने वाला रेखाखंड तीसरी भुजा के समांतर और उसका आधा होता है।",
  "t3.mid":"विलोम: एक भुजा के मध्य-बिंदु से दूसरी भुजा के समांतर खींची रेखा तीसरी भुजा को समद्विभाजित करती है।",
  "t4.mid":"पूछिए: किसी चतुर्भुज की चारों भुजाओं के मध्य-बिंदु मिलाइए। कौन-सी आकृति बनती है? (हमेशा समांतर चतुर्भुज।)",
  "t1.cen":"तीनों माध्यिकाएँ केन्द्रक G पर मिलती हैं। माध्यिका AD = {m} m पर: AG = {g} m और GD = {d} m, यानी AG = 2 × GD।",
  "t2.cen":"G संतुलन बिंदु है: G पर रखी पेंसिल पर गत्ते का त्रिभुज टिक जाता है।",
  "t3.cen":"केंद्रीय सममिति: त्रिभुज को BC के मध्य-बिंदु D के परितः 180° घुमाइए, दोनों प्रतियाँ मिलकर समांतर चतुर्भुज बनाती हैं, AD आधा विकर्ण।",
  "t4.cen":"पूछिए: तीनों माध्यिकाएँ एक ही बिंदु से क्यों गुज़रती हैं? (हर एक बाकी को 2 : 1 में बाँटती है।)",
  "q1.quad":"बोर्ड पर: चतुर्भुज के तीन कोण {x}°, {y}° और {z}° हैं। चौथा कोण ज्ञात कीजिए।",
  "q1.rhom":"बोर्ड पर: समचतुर्भुज के विकर्ण {d1} m और {d2} m हैं। भुजा और क्षेत्रफल ज्ञात कीजिए।","s1.rhom":"विकर्ण 90° पर समद्विभाजित करते हैं: आधे विकर्णों पर पाइथागोरस लगाइए",
  "q1.mid":"बोर्ड पर: AB = {b} m। P और Q, AC और BC के मध्य-बिंदु हैं। PQ कितना है?","s1.mid":"मध्य-बिंदु प्रमेय: PQ = ½ AB",
  "q1.cen":"बोर्ड पर: माध्यिका AD = {m} m। केन्द्रक G के लिए AG और GD ज्ञात कीजिए।",
  "q2":"समांतर चतुर्भुज का एक कोण {x}° है। बाकी तीन कोण ज्ञात कीजिए।","s2a":"आसन्न कोणों का योग 180°; सम्मुख कोण बराबर",
  "q3":"चतुर्भुज के तीन कोण {a}°, {b}° और {c}° हैं। चौथा ज्ञात कीजिए।",
  "q4":"समचतुर्भुज के विकर्ण {d1} cm और {d2} cm हैं। हर भुजा कितनी है?",
  "q5":"एक त्रिभुज का आधार {b} cm है। बाकी दो भुजाओं के मध्य-बिंदुओं को मिलाने वाला रेखाखंड कितना लंबा है?",
  "q6":"त्रिभुज की एक माध्यिका {m} cm है। केन्द्रक शीर्ष से और भुजा से कितनी दूर है?",
  "c.para":"समांतर चतुर्भुज","c.rhom":"समचतुर्भुज","c.kite":"पतंग","c.trap":"समलंब","c.mids":"मध्य-बिंदु"
 },
 te:{
  "name":"చతుర్భుజాలు: కుటుంబం, కర్ణాలు, మధ్య బిందు సిద్ధాంతం",
  "fsub":"సమాంతర చతుర్భుజం, దీర్ఘచతురస్రం, సమచతుర్భుజం, చతురస్రం, గాలిపటం, ట్రెపీజియం · మధ్య బిందు సిద్ధాంతం · మధ్యగత రేఖలు గురుత్వ కేంద్రంలో కలుస్తాయి",
  "idea":"ఒక కర్ణం ఏ చతుర్భుజాన్నైనా రెండు త్రిభుజాలుగా విభజిస్తుంది, కాబట్టి కోణాల మొత్తం 360°; ప్రతి ప్రత్యేక చతుర్భుజానికి భుజాలు, కోణాలు, కర్ణాలకు సొంత నియమాలు ఉన్నాయి.",
  "p.a":"భుజం a","p.b":"భుజం b","p.ang":"కోణం","p.h":"ఎత్తు h",
  "ex.gate":"🚧 మడత గేటు: సమాంతర చతుర్భుజం","ex.tile":"🔷 సమచతుర్భుజ టైలు","ex.kite":"🪁 పండుగ గాలిపటం","ex.canal":"🌾 కాలువ: ట్రెపీజియం","ex.ladder":"🪜 మడత నిచ్చెన: మధ్య బిందు సిద్ధాంతం","ex.balance":"✏️ త్రిభుజ సమతుల్యం: గురుత్వ కేంద్రం",
  "v.sides":"భుజాలు AB, BC, CD, DA","v.angs":"కోణాలు","v.sum":"కోణాల మొత్తం","v.diag":"కర్ణాలు AC, BD","v.cross":"కర్ణాల మధ్య కోణం","v.area":"వైశాల్యం","v.base":"భూమి","v.mseg":"రేఖాఖండం PQ","v.med":"మధ్యగత రేఖ",
  "t1.para":"ఎదుటి భుజాలు సమానం ({a} m, {b} m); ఎదుటి కోణాలు సమానం; ప్రక్క కోణాల మొత్తం 180°: {x}° + {y}° = 180°. కర్ణాలు {d1} m, {d2} m ఒకదానినొకటి సమద్విఖండన చేస్తాయి ({h1} m, {h2} m).",
  "t2.para":"కోణాన్ని 90° చేస్తే సమాంతర చతుర్భుజం దీర్ఘచతురస్రం అవుతుంది: అప్పుడు కర్ణాలు కూడా సమానం.",
  "t2.rect":"90° వద్ద ఇది దీర్ఘచతురస్రం: సమాన కర్ణాలున్న సమాంతర చతుర్భుజం.",
  "t3.cond":"ఇందులో ఏదైనా ఒకటి నిజమైతే చతుర్భుజం సమాంతర చతుర్భుజం: ఎదుటి భుజాలు సమానం, ఎదుటి కోణాలు సమానం, కర్ణాలు పరస్పరం సమద్విఖండన, లేదా ఒక జత భుజాలు సమానం, సమాంతరం.",
  "t3.sym":"కేంద్ర సౌష్ఠవం: సమాంతర చతుర్భుజాన్ని O (కర్ణాలు కలిసే చోటు) చుట్టూ 180° తిప్పితే అది తనపైనే పడుతుంది.",
  "t4.sum":"ఒక కర్ణం గీయండి: రెండు త్రిభుజాలు, 180° + 180° = 360°. అందుకే ప్రతి చతుర్భుజ కోణాల మొత్తం 360°.",
  "t5.fam":"కుటుంబం: ప్రతి చతురస్రం దీర్ఘచతురస్రం, సమచతుర్భుజం కూడా; ప్రతి దీర్ఘచతురస్రం, సమచతుర్భుజం సమాంతర చతుర్భుజం; సమాంతర చతుర్భుజంలో రెండు జతల సమాంతర భుజాలు, ట్రెపీజియంలో కనీసం ఒక జత.",
  "t1.rhom":"నాలుగు భుజాలు {a} m. కర్ణాలు {d1} m, {d2} m {c}° వద్ద ఖండించుకుంటాయి: అవి పరస్పరం లంబ సమద్విఖండన చేస్తాయి. వైశాల్యం = ½ × d₁ × d₂ = {A} m².",
  "t2.rhom":"కోణాన్ని 90° చేస్తే సమచతుర్భుజం చతురస్రం అవుతుంది: కర్ణాలు కూడా సమానం.",
  "t2.sq":"90° వద్ద ఇది చతురస్రం: సమాన భుజాలు, లంబకోణాలు, 90° వద్ద ఖండించుకునే సమాన కర్ణాలు.",
  "t3.rhom":"అడగండి: సమచతుర్భుజ కర్ణాలు 6 cm, 8 cm. భుజం ఎంత? (సగం కర్ణాలు 3, 4 → భుజం 5.)",
  "t1.kite":"రెండు జతల సమాన ప్రక్క భుజాలు ({a} m, {b} m). కర్ణాలు {d1} m, {d2} m {c}° వద్ద ఖండించుకుంటాయి. అసమాన భుజాల మధ్య కోణాలు సమానం (ఒక్కొక్కటి {x}°).",
  "t2.kite":"పొడవైన కర్ణం (గాలిపటం వెన్నెముక) సౌష్ఠవ రేఖ, అడ్డ పుల్లకు లంబ సమద్విఖండన రేఖ.",
  "t3.kite":"అడగండి: సమచతుర్భుజం గాలిపటమా? (అవును: దాని ప్రక్క భుజాలు కూడా సమానం.)",
  "t1.trap":"ఒక జత సమాంతర భుజాలు: పైన {a} m, కింద {b} m. సమాన వాలు భుజాలు (సమద్విబాహు ట్రెపీజియం) వల్ల భూ కోణాలు సమానం ({x}°, {y}°), కర్ణాలు సమానం ({d1} m, {d2} m).",
  "t2.trap":"ప్రతి వాలు భుజం వెంట కోణాల మొత్తం 180°, ఎందుకంటే పై, కింది భుజాలు సమాంతరం (అంతర కోణాలు).",
  "t3.trap":"కాలువలు, ఆనకట్ట గోడలు ట్రెపీజియం ఆకారంలో ఉంటాయి: వాలు గట్లు మట్టి కూలకుండా ఆపుతాయి.",
  "t1.mid":"P, Q లు AC, BC ల మధ్య బిందువులు. PQ = {m} m, AB = {b} m లో సరిగ్గా సగం, PQ, AB కి సమాంతరం.",
  "t2.mid":"మధ్య బిందు సిద్ధాంతం: త్రిభుజంలో రెండు భుజాల మధ్య బిందువులను కలిపే రేఖాఖండం మూడో భుజానికి సమాంతరం, దానిలో సగం.",
  "t3.mid":"విపర్యయం: ఒక భుజం మధ్య బిందువు గుండా మరో భుజానికి సమాంతరంగా గీసిన రేఖ మూడో భుజాన్ని సమద్విఖండన చేస్తుంది.",
  "t4.mid":"అడగండి: ఏ చతుర్భుజంలోనైనా నాలుగు భుజాల మధ్య బిందువులను కలపండి. ఏ ఆకారం వస్తుంది? (ఎప్పుడూ సమాంతర చతుర్భుజం.)",
  "t1.cen":"మూడు మధ్యగత రేఖలు గురుత్వ కేంద్రం G వద్ద కలుస్తాయి. మధ్యగత రేఖ AD = {m} m పై: AG = {g} m, GD = {d} m, అంటే AG = 2 × GD.",
  "t2.cen":"G సమతుల్య బిందువు: G వద్ద ఉంచిన పెన్సిల్‌పై అట్ట త్రిభుజం నిలుస్తుంది.",
  "t3.cen":"కేంద్ర సౌష్ఠవం: త్రిభుజాన్ని BC మధ్య బిందువు D చుట్టూ 180° తిప్పితే రెండు ప్రతులు కలిసి సమాంతర చతుర్భుజం అవుతాయి, AD సగం కర్ణం.",
  "t4.cen":"అడగండి: మూడు మధ్యగత రేఖలు ఒకే బిందువు గుండా ఎందుకు వెళ్తాయి? (ప్రతి ఒక్కటి మిగతావాటిని 2 : 1 లో విభజిస్తుంది.)",
  "q1.quad":"బోర్డుపై: చతుర్భుజంలో మూడు కోణాలు {x}°, {y}°, {z}°. నాలుగో కోణం కనుక్కోండి.",
  "q1.rhom":"బోర్డుపై: సమచతుర్భుజ కర్ణాలు {d1} m, {d2} m. భుజం, వైశాల్యం కనుక్కోండి.","s1.rhom":"కర్ణాలు 90° వద్ద సమద్విఖండన చేస్తాయి: సగం కర్ణాలపై పైథాగరస్ వాడండి",
  "q1.mid":"బోర్డుపై: AB = {b} m. P, Q లు AC, BC ల మధ్య బిందువులు. PQ ఎంత?","s1.mid":"మధ్య బిందు సిద్ధాంతం: PQ = ½ AB",
  "q1.cen":"బోర్డుపై: మధ్యగత రేఖ AD = {m} m. గురుత్వ కేంద్రం G కి AG, GD కనుక్కోండి.",
  "q2":"సమాంతర చతుర్భుజంలో ఒక కోణం {x}°. మిగతా మూడు కోణాలు కనుక్కోండి.","s2a":"ప్రక్క కోణాల మొత్తం 180°; ఎదుటి కోణాలు సమానం",
  "q3":"చతుర్భుజంలో మూడు కోణాలు {a}°, {b}°, {c}°. నాలుగోది కనుక్కోండి.",
  "q4":"సమచతుర్భుజ కర్ణాలు {d1} cm, {d2} cm. ప్రతి భుజం ఎంత?",
  "q5":"ఒక త్రిభుజం భూమి {b} cm. మిగతా రెండు భుజాల మధ్య బిందువులను కలిపే రేఖాఖండం పొడవు ఎంత?",
  "q6":"ఒక త్రిభుజ మధ్యగత రేఖ {m} cm. గురుత్వ కేంద్రం శీర్షం నుండి, భుజం నుండి ఎంత దూరంలో ఉంది?",
  "c.para":"సమాంతర చతుర్భుజం","c.rhom":"సమచతుర్భుజం","c.kite":"గాలిపటం","c.trap":"ట్రెపీజియం","c.mids":"మధ్య బిందువులు"
 },
 ta:{
  "name":"நாற்கரங்கள்: குடும்பம், மூலைவிட்டங்கள், நடுப்புள்ளித் தேற்றம்",
  "fsub":"இணைகரம், செவ்வகம், சாய்சதுரம், சதுரம், பட்டம், சரிவகம் · நடுப்புள்ளித் தேற்றம் · நடுக்கோடுகள் நடுக்கோட்டு மையத்தில் சந்திக்கும்",
  "idea":"ஒரு மூலைவிட்டம் எந்த நாற்கரத்தையும் இரண்டு முக்கோணங்களாகப் பிரிக்கும், எனவே கோணங்களின் கூடுதல் 360°; ஒவ்வொரு சிறப்பு நாற்கரத்துக்கும் பக்கம், கோணம், மூலைவிட்டங்களுக்குத் தனி விதிகள் உண்டு.",
  "p.a":"பக்கம் a","p.b":"பக்கம் b","p.ang":"கோணம்","p.h":"உயரம் h",
  "ex.gate":"🚧 மடிக்கும் கதவு: இணைகரம்","ex.tile":"🔷 சாய்சதுரத் தரை ஓடு","ex.kite":"🪁 திருவிழாப் பட்டம்","ex.canal":"🌾 கால்வாய்: சரிவகம்","ex.ladder":"🪜 மடிப்பு ஏணி: நடுப்புள்ளித் தேற்றம்","ex.balance":"✏️ முக்கோணச் சமநிலை: நடுக்கோட்டு மையம்",
  "v.sides":"பக்கங்கள் AB, BC, CD, DA","v.angs":"கோணங்கள்","v.sum":"கோணக் கூடுதல்","v.diag":"மூலைவிட்டங்கள் AC, BD","v.cross":"மூலைவிட்டங்களுக்கு இடையே கோணம்","v.area":"பரப்பு","v.base":"அடிப்பக்கம்","v.mseg":"கோட்டுத்துண்டு PQ","v.med":"நடுக்கோடு",
  "t1.para":"எதிர்ப் பக்கங்கள் சமம் ({a} m, {b} m); எதிர்க் கோணங்கள் சமம்; அடுத்துள்ள கோணங்களின் கூடுதல் 180°: {x}° + {y}° = 180°. மூலைவிட்டங்கள் {d1} m, {d2} m ஒன்றையொன்று இருசமக்கூறிடும் ({h1} m, {h2} m).",
  "t2.para":"கோணத்தை 90° ஆக்கினால் இணைகரம் செவ்வகமாகும்: அப்போது மூலைவிட்டங்களும் சமம்.",
  "t2.rect":"90° இல் இது செவ்வகம்: சம மூலைவிட்டங்கள் உள்ள இணைகரம்.",
  "t3.cond":"இவற்றில் ஏதேனும் ஒன்று உண்மையானால் நாற்கரம் இணைகரம்: எதிர்ப் பக்கங்கள் சமம், எதிர்க் கோணங்கள் சமம், மூலைவிட்டங்கள் ஒன்றையொன்று இருசமக்கூறிடும், அல்லது ஒரு சோடிப் பக்கங்கள் சமமாகவும் இணையாகவும்.",
  "t3.sym":"மையச் சமச்சீர்: இணைகரத்தை O (மூலைவிட்டங்கள் சந்திக்கும் இடம்) பற்றி 180° சுழற்றினால் அது தன் மேலேயே பொருந்தும்.",
  "t4.sum":"ஒரு மூலைவிட்டம் வரையுங்கள்: இரண்டு முக்கோணங்கள், 180° + 180° = 360°. அதனால்தான் ஒவ்வொரு நாற்கரத்தின் கோணக் கூடுதல் 360°.",
  "t5.fam":"குடும்பம்: ஒவ்வொரு சதுரமும் செவ்வகமும் சாய்சதுரமும் ஆகும்; ஒவ்வொரு செவ்வகமும் சாய்சதுரமும் இணைகரம்; இணைகரத்தில் இரண்டு சோடி இணைப் பக்கங்கள், சரிவகத்தில் குறைந்தது ஒரு சோடி.",
  "t1.rhom":"நான்கு பக்கங்களும் {a} m. மூலைவிட்டங்கள் {d1} m, {d2} m {c}° இல் வெட்டும்: அவை ஒன்றையொன்று செங்குத்தாக இருசமக்கூறிடும். பரப்பு = ½ × d₁ × d₂ = {A} m².",
  "t2.rhom":"கோணத்தை 90° ஆக்கினால் சாய்சதுரம் சதுரமாகும்: மூலைவிட்டங்களும் சமம்.",
  "t2.sq":"90° இல் இது சதுரம்: சம பக்கங்கள், செங்கோணங்கள், 90° இல் வெட்டும் சம மூலைவிட்டங்கள்.",
  "t3.rhom":"கேளுங்கள்: சாய்சதுரத்தின் மூலைவிட்டங்கள் 6 cm, 8 cm. பக்கம் எவ்வளவு? (பாதி மூலைவிட்டங்கள் 3, 4 → பக்கம் 5.)",
  "t1.kite":"அடுத்தடுத்த சமப் பக்கங்கள் இரண்டு சோடி ({a} m, {b} m). மூலைவிட்டங்கள் {d1} m, {d2} m {c}° இல் வெட்டும். சமமில்லாப் பக்கங்களுக்கு இடையிலான கோணங்கள் சமம் (ஒவ்வொன்றும் {x}°).",
  "t2.kite":"நீண்ட மூலைவிட்டம் (பட்டத்தின் முதுகெலும்பு) சமச்சீர்க் கோடு, குறுக்குக் குச்சியின் செங்குத்து இருசமவெட்டி.",
  "t3.kite":"கேளுங்கள்: சாய்சதுரம் ஒரு பட்டமா? (ஆம்: அதன் அடுத்தடுத்த பக்கங்களும் சமம்.)",
  "t1.trap":"ஒரு சோடி இணைப் பக்கங்கள்: மேலே {a} m, கீழே {b} m. சமமான சாய்ந்த பக்கங்கள் (இருசமபக்கச் சரிவகம்) அடிக்கோணங்களைச் சமமாக்கும் ({x}°, {y}°), மூலைவிட்டங்களும் சமம் ({d1} m, {d2} m).",
  "t2.trap":"ஒவ்வொரு சாய்ந்த பக்கத்திலும் உள்ள கோணங்களின் கூடுதல் 180°, ஏனெனில் மேல், கீழ்ப் பக்கங்கள் இணை (உள் கோணங்கள்).",
  "t3.trap":"கால்வாய்களும் அணைச் சுவர்களும் சரிவக வடிவில் உள்ளன: சாய்ந்த கரைகள் மண் சரியாமல் தடுக்கும்.",
  "t1.mid":"P, Q என்பவை AC, BC இன் நடுப்புள்ளிகள். PQ = {m} m என்பது AB = {b} m இன் சரியாகப் பாதி, PQ ஆனது AB க்கு இணை.",
  "t2.mid":"நடுப்புள்ளித் தேற்றம்: முக்கோணத்தின் இரண்டு பக்கங்களின் நடுப்புள்ளிகளை இணைக்கும் கோட்டுத்துண்டு மூன்றாம் பக்கத்துக்கு இணை, அதன் பாதி நீளம்.",
  "t3.mid":"மறுதலை: ஒரு பக்கத்தின் நடுப்புள்ளி வழியே மற்றொரு பக்கத்துக்கு இணையாக வரையும் கோடு மூன்றாம் பக்கத்தை இருசமக்கூறிடும்.",
  "t4.mid":"கேளுங்கள்: எந்த நாற்கரத்திலும் நான்கு பக்கங்களின் நடுப்புள்ளிகளை இணையுங்கள். என்ன வடிவம் கிடைக்கும்? (எப்போதும் இணைகரம்.)",
  "t1.cen":"மூன்று நடுக்கோடுகளும் நடுக்கோட்டு மையம் G இல் சந்திக்கும். நடுக்கோடு AD = {m} m இல்: AG = {g} m, GD = {d} m, அதாவது AG = 2 × GD.",
  "t2.cen":"G சமநிலைப் புள்ளி: G இல் வைத்த பென்சிலின் மேல் அட்டை முக்கோணம் நிற்கும்.",
  "t3.cen":"மையச் சமச்சீர்: முக்கோணத்தை BC இன் நடுப்புள்ளி D பற்றி 180° சுழற்றினால் இரண்டு நகல்களும் சேர்ந்து இணைகரம் ஆகும், AD பாதி மூலைவிட்டம்.",
  "t4.cen":"கேளுங்கள்: மூன்று நடுக்கோடுகளும் ஏன் ஒரே புள்ளி வழியே செல்கின்றன? (ஒவ்வொன்றும் மற்றவற்றை 2 : 1 இல் பிரிக்கும்.)",
  "q1.quad":"பலகையில்: நாற்கரத்தின் மூன்று கோணங்கள் {x}°, {y}°, {z}°. நான்காம் கோணம் காண்க.",
  "q1.rhom":"பலகையில்: சாய்சதுரத்தின் மூலைவிட்டங்கள் {d1} m, {d2} m. பக்கம், பரப்பு காண்க.","s1.rhom":"மூலைவிட்டங்கள் 90° இல் இருசமக்கூறிடும்: பாதி மூலைவிட்டங்களில் பித்தாகரஸ் பயன்படுத்துக",
  "q1.mid":"பலகையில்: AB = {b} m. P, Q என்பவை AC, BC இன் நடுப்புள்ளிகள். PQ எவ்வளவு?","s1.mid":"நடுப்புள்ளித் தேற்றம்: PQ = ½ AB",
  "q1.cen":"பலகையில்: நடுக்கோடு AD = {m} m. நடுக்கோட்டு மையம் G க்கு AG, GD காண்க.",
  "q2":"இணைகரத்தின் ஒரு கோணம் {x}°. மற்ற மூன்று கோணங்களைக் காண்க.","s2a":"அடுத்துள்ள கோணங்களின் கூடுதல் 180°; எதிர்க் கோணங்கள் சமம்",
  "q3":"நாற்கரத்தின் மூன்று கோணங்கள் {a}°, {b}°, {c}°. நான்காவதைக் காண்க.",
  "q4":"சாய்சதுரத்தின் மூலைவிட்டங்கள் {d1} cm, {d2} cm. ஒவ்வொரு பக்கமும் எவ்வளவு?",
  "q5":"ஒரு முக்கோணத்தின் அடிப்பக்கம் {b} cm. மற்ற இரண்டு பக்கங்களின் நடுப்புள்ளிகளை இணைக்கும் கோட்டுத்துண்டின் நீளம் என்ன?",
  "q6":"முக்கோணத்தின் ஒரு நடுக்கோடு {m} cm. நடுக்கோட்டு மையம் உச்சியிலிருந்தும் பக்கத்திலிருந்தும் எவ்வளவு தொலைவில் உள்ளது?",
  "c.para":"இணைகரம்","c.rhom":"சாய்சதுரம்","c.kite":"பட்டம்","c.trap":"சரிவகம்","c.mids":"நடுப்புள்ளிகள்"
 },
 kn:{
  "name":"ಚತುರ್ಭುಜಗಳು: ಕುಟುಂಬ, ಕರ್ಣಗಳು ಮತ್ತು ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ",
  "fsub":"ಸಮಾಂತರ ಚತುರ್ಭುಜ, ಆಯತ, ವಜ್ರಾಕೃತಿ, ಚೌಕ, ಗಾಳಿಪಟ, ತ್ರಾಪಿಜ್ಯ · ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ · ಮಧ್ಯರೇಖೆಗಳು ಗುರುತ್ವ ಕೇಂದ್ರದಲ್ಲಿ ಸೇರುತ್ತವೆ",
  "idea":"ಒಂದು ಕರ್ಣವು ಯಾವುದೇ ಚತುರ್ಭುಜವನ್ನು ಎರಡು ತ್ರಿಭುಜಗಳಾಗಿ ಕತ್ತರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೋನಗಳ ಮೊತ್ತ 360°; ಪ್ರತಿ ವಿಶೇಷ ಚತುರ್ಭುಜಕ್ಕೂ ಬಾಹು, ಕೋನ, ಕರ್ಣಗಳ ತನ್ನದೇ ನಿಯಮಗಳಿವೆ.",
  "p.a":"ಬಾಹು a","p.b":"ಬಾಹು b","p.ang":"ಕೋನ","p.h":"ಎತ್ತರ h",
  "ex.gate":"🚧 ಮಡಚುವ ಗೇಟು: ಸಮಾಂತರ ಚತುರ್ಭುಜ","ex.tile":"🔷 ವಜ್ರಾಕೃತಿ ನೆಲದ ಟೈಲ್","ex.kite":"🪁 ಹಬ್ಬದ ಗಾಳಿಪಟ","ex.canal":"🌾 ಕಾಲುವೆ: ತ್ರಾಪಿಜ್ಯ","ex.ladder":"🪜 ಮಡಚುವ ಏಣಿ: ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ","ex.balance":"✏️ ತ್ರಿಭುಜದ ಸಮತೋಲನ: ಗುರುತ್ವ ಕೇಂದ್ರ",
  "v.sides":"ಬಾಹುಗಳು AB, BC, CD, DA","v.angs":"ಕೋನಗಳು","v.sum":"ಕೋನಗಳ ಮೊತ್ತ","v.diag":"ಕರ್ಣಗಳು AC, BD","v.cross":"ಕರ್ಣಗಳ ನಡುವಿನ ಕೋನ","v.area":"ವಿಸ್ತೀರ್ಣ","v.base":"ಪಾದ","v.mseg":"ರೇಖಾಖಂಡ PQ","v.med":"ಮಧ್ಯರೇಖೆ",
  "t1.para":"ಎದುರು ಬಾಹುಗಳು ಸಮ ({a} m ಮತ್ತು {b} m); ಎದುರು ಕೋನಗಳು ಸಮ; ಪಕ್ಕದ ಕೋನಗಳ ಮೊತ್ತ 180°: {x}° + {y}° = 180°. ಕರ್ಣಗಳು {d1} m ಮತ್ತು {d2} m ಪರಸ್ಪರ ಅರ್ಧಿಸುತ್ತವೆ ({h1} m ಮತ್ತು {h2} m).",
  "t2.para":"ಕೋನವನ್ನು 90° ಮಾಡಿದರೆ ಸಮಾಂತರ ಚತುರ್ಭುಜ ಆಯತವಾಗುತ್ತದೆ: ಆಗ ಕರ್ಣಗಳೂ ಸಮ.",
  "t2.rect":"90° ಯಲ್ಲಿ ಇದು ಆಯತ: ಸಮ ಕರ್ಣಗಳ ಸಮಾಂತರ ಚತುರ್ಭುಜ.",
  "t3.cond":"ಇವುಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಒಂದು ನಿಜವಾದರೆ ಚತುರ್ಭುಜ ಸಮಾಂತರ ಚತುರ್ಭುಜ: ಎದುರು ಬಾಹುಗಳು ಸಮ, ಎದುರು ಕೋನಗಳು ಸಮ, ಕರ್ಣಗಳು ಪರಸ್ಪರ ಅರ್ಧಿಸುತ್ತವೆ, ಅಥವಾ ಒಂದು ಜೊತೆ ಬಾಹುಗಳು ಸಮ ಮತ್ತು ಸಮಾಂತರ.",
  "t3.sym":"ಕೇಂದ್ರ ಸಮಮಿತಿ: ಸಮಾಂತರ ಚತುರ್ಭುಜವನ್ನು O (ಕರ್ಣಗಳು ಸೇರುವ ಬಿಂದು) ಸುತ್ತ 180° ತಿರುಗಿಸಿದರೆ ಅದು ತನ್ನ ಮೇಲೆಯೇ ಬೀಳುತ್ತದೆ.",
  "t4.sum":"ಒಂದು ಕರ್ಣ ಎಳೆಯಿರಿ: ಎರಡು ತ್ರಿಭುಜಗಳು, 180° + 180° = 360°. ಅದಕ್ಕೇ ಪ್ರತಿ ಚತುರ್ಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 360°.",
  "t5.fam":"ಕುಟುಂಬ: ಪ್ರತಿ ಚೌಕವೂ ಆಯತ ಮತ್ತು ವಜ್ರಾಕೃತಿ; ಪ್ರತಿ ಆಯತ ಮತ್ತು ವಜ್ರಾಕೃತಿ ಸಮಾಂತರ ಚತುರ್ಭುಜ; ಸಮಾಂತರ ಚತುರ್ಭುಜದಲ್ಲಿ ಎರಡು ಜೊತೆ ಸಮಾಂತರ ಬಾಹುಗಳು, ತ್ರಾಪಿಜ್ಯದಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದು ಜೊತೆ.",
  "t1.rhom":"ನಾಲ್ಕೂ ಬಾಹುಗಳು {a} m. ಕರ್ಣಗಳು {d1} m ಮತ್ತು {d2} m {c}° ಯಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ: ಅವು ಪರಸ್ಪರ ಲಂಬವಾಗಿ ಅರ್ಧಿಸುತ್ತವೆ. ವಿಸ್ತೀರ್ಣ = ½ × d₁ × d₂ = {A} m².",
  "t2.rhom":"ಕೋನವನ್ನು 90° ಮಾಡಿದರೆ ವಜ್ರಾಕೃತಿ ಚೌಕವಾಗುತ್ತದೆ: ಕರ್ಣಗಳೂ ಸಮ.",
  "t2.sq":"90° ಯಲ್ಲಿ ಇದು ಚೌಕ: ಸಮ ಬಾಹುಗಳು, ಲಂಬಕೋನಗಳು, 90° ಯಲ್ಲಿ ಛೇದಿಸುವ ಸಮ ಕರ್ಣಗಳು.",
  "t3.rhom":"ಕೇಳಿ: ವಜ್ರಾಕೃತಿಯ ಕರ್ಣಗಳು 6 cm ಮತ್ತು 8 cm. ಬಾಹು ಎಷ್ಟು? (ಅರ್ಧ ಕರ್ಣಗಳು 3, 4 → ಬಾಹು 5.)",
  "t1.kite":"ಪಕ್ಕದ ಸಮ ಬಾಹುಗಳ ಎರಡು ಜೊತೆ ({a} m ಮತ್ತು {b} m). ಕರ್ಣಗಳು {d1} m ಮತ್ತು {d2} m {c}° ಯಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ. ಅಸಮ ಬಾಹುಗಳ ನಡುವಿನ ಕೋನಗಳು ಸಮ (ಪ್ರತಿಯೊಂದೂ {x}°).",
  "t2.kite":"ಉದ್ದ ಕರ್ಣ (ಗಾಳಿಪಟದ ಬೆನ್ನೆಲುಬು) ಸಮಮಿತಿ ರೇಖೆ ಮತ್ತು ಅಡ್ಡ ಕಡ್ಡಿಯ ಲಂಬಾರ್ಧಕ.",
  "t3.kite":"ಕೇಳಿ: ವಜ್ರಾಕೃತಿ ಗಾಳಿಪಟವೇ? (ಹೌದು: ಅದರ ಪಕ್ಕದ ಬಾಹುಗಳೂ ಸಮ.)",
  "t1.trap":"ಒಂದು ಜೊತೆ ಸಮಾಂತರ ಬಾಹುಗಳು: ಮೇಲೆ {a} m, ಕೆಳಗೆ {b} m. ಸಮ ಓರೆ ಬಾಹುಗಳು (ಸಮದ್ವಿಬಾಹು ತ್ರಾಪಿಜ್ಯ) ಪಾದ ಕೋನಗಳನ್ನು ಸಮ ({x}°, {y}°) ಮತ್ತು ಕರ್ಣಗಳನ್ನು ಸಮ ({d1} m, {d2} m) ಮಾಡುತ್ತವೆ.",
  "t2.trap":"ಪ್ರತಿ ಓರೆ ಬಾಹುವಿನ ಕೋನಗಳ ಮೊತ್ತ 180°, ಏಕೆಂದರೆ ಮೇಲಿನ ಮತ್ತು ಕೆಳಗಿನ ಬಾಹುಗಳು ಸಮಾಂತರ (ಒಳ ಕೋನಗಳು).",
  "t3.trap":"ಕಾಲುವೆಗಳು ಮತ್ತು ಅಣೆಕಟ್ಟು ಗೋಡೆಗಳು ತ್ರಾಪಿಜ್ಯ ಆಕಾರದಲ್ಲಿವೆ: ಓರೆ ದಡಗಳು ಮಣ್ಣು ಕುಸಿಯದಂತೆ ತಡೆಯುತ್ತವೆ.",
  "t1.mid":"P ಮತ್ತು Q, AC ಮತ್ತು BC ಗಳ ಮಧ್ಯಬಿಂದುಗಳು. PQ = {m} m, AB = {b} m ನ ಸರಿಯಾಗಿ ಅರ್ಧ, ಮತ್ತು PQ, AB ಗೆ ಸಮಾಂತರ.",
  "t2.mid":"ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ: ತ್ರಿಭುಜದ ಎರಡು ಬಾಹುಗಳ ಮಧ್ಯಬಿಂದುಗಳನ್ನು ಸೇರಿಸುವ ರೇಖಾಖಂಡ ಮೂರನೇ ಬಾಹುವಿಗೆ ಸಮಾಂತರ ಮತ್ತು ಅದರ ಅರ್ಧ.",
  "t3.mid":"ವಿಲೋಮ: ಒಂದು ಬಾಹುವಿನ ಮಧ್ಯಬಿಂದುವಿನ ಮೂಲಕ ಇನ್ನೊಂದು ಬಾಹುವಿಗೆ ಸಮಾಂತರವಾಗಿ ಎಳೆದ ರೇಖೆ ಮೂರನೇ ಬಾಹುವನ್ನು ಅರ್ಧಿಸುತ್ತದೆ.",
  "t4.mid":"ಕೇಳಿ: ಯಾವುದೇ ಚತುರ್ಭುಜದ ನಾಲ್ಕು ಬಾಹುಗಳ ಮಧ್ಯಬಿಂದುಗಳನ್ನು ಸೇರಿಸಿ. ಯಾವ ಆಕೃತಿ ಸಿಗುತ್ತದೆ? (ಯಾವಾಗಲೂ ಸಮಾಂತರ ಚತುರ್ಭುಜ.)",
  "t1.cen":"ಮೂರು ಮಧ್ಯರೇಖೆಗಳು ಗುರುತ್ವ ಕೇಂದ್ರ G ಯಲ್ಲಿ ಸೇರುತ್ತವೆ. ಮಧ್ಯರೇಖೆ AD = {m} m ಮೇಲೆ: AG = {g} m, GD = {d} m, ಅಂದರೆ AG = 2 × GD.",
  "t2.cen":"G ಸಮತೋಲನ ಬಿಂದು: G ಯಲ್ಲಿ ಇಟ್ಟ ಪೆನ್ಸಿಲ್ ಮೇಲೆ ರಟ್ಟಿನ ತ್ರಿಭುಜ ನಿಲ್ಲುತ್ತದೆ.",
  "t3.cen":"ಕೇಂದ್ರ ಸಮಮಿತಿ: ತ್ರಿಭುಜವನ್ನು BC ಯ ಮಧ್ಯಬಿಂದು D ಸುತ್ತ 180° ತಿರುಗಿಸಿದರೆ ಎರಡು ಪ್ರತಿಗಳು ಸೇರಿ ಸಮಾಂತರ ಚತುರ್ಭುಜವಾಗುತ್ತವೆ, AD ಅರ್ಧ ಕರ್ಣ.",
  "t4.cen":"ಕೇಳಿ: ಮೂರು ಮಧ್ಯರೇಖೆಗಳು ಒಂದೇ ಬಿಂದುವಿನ ಮೂಲಕ ಏಕೆ ಹೋಗುತ್ತವೆ? (ಪ್ರತಿಯೊಂದೂ ಉಳಿದವನ್ನು 2 : 1 ರಲ್ಲಿ ವಿಭಾಗಿಸುತ್ತದೆ.)",
  "q1.quad":"ಫಲಕದಲ್ಲಿ: ಚತುರ್ಭುಜದ ಮೂರು ಕೋನಗಳು {x}°, {y}° ಮತ್ತು {z}°. ನಾಲ್ಕನೇ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.rhom":"ಫಲಕದಲ್ಲಿ: ವಜ್ರಾಕೃತಿಯ ಕರ್ಣಗಳು {d1} m ಮತ್ತು {d2} m. ಬಾಹು ಮತ್ತು ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","s1.rhom":"ಕರ್ಣಗಳು 90° ಯಲ್ಲಿ ಅರ್ಧಿಸುತ್ತವೆ: ಅರ್ಧ ಕರ್ಣಗಳ ಮೇಲೆ ಪೈಥಾಗೊರಸ್ ಬಳಸಿ",
  "q1.mid":"ಫಲಕದಲ್ಲಿ: AB = {b} m. P ಮತ್ತು Q, AC ಮತ್ತು BC ಗಳ ಮಧ್ಯಬಿಂದುಗಳು. PQ ಎಷ್ಟು?","s1.mid":"ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ: PQ = ½ AB",
  "q1.cen":"ಫಲಕದಲ್ಲಿ: ಮಧ್ಯರೇಖೆ AD = {m} m. ಗುರುತ್ವ ಕೇಂದ್ರ G ಗೆ AG ಮತ್ತು GD ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಸಮಾಂತರ ಚತುರ್ಭುಜದ ಒಂದು ಕೋನ {x}°. ಉಳಿದ ಮೂರು ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s2a":"ಪಕ್ಕದ ಕೋನಗಳ ಮೊತ್ತ 180°; ಎದುರು ಕೋನಗಳು ಸಮ",
  "q3":"ಚತುರ್ಭುಜದ ಮೂರು ಕೋನಗಳು {a}°, {b}° ಮತ್ತು {c}°. ನಾಲ್ಕನೆಯದನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ವಜ್ರಾಕೃತಿಯ ಕರ್ಣಗಳು {d1} cm ಮತ್ತು {d2} cm. ಪ್ರತಿ ಬಾಹು ಎಷ್ಟು?",
  "q5":"ಒಂದು ತ್ರಿಭುಜದ ಪಾದ {b} cm. ಉಳಿದ ಎರಡು ಬಾಹುಗಳ ಮಧ್ಯಬಿಂದುಗಳನ್ನು ಸೇರಿಸುವ ರೇಖಾಖಂಡ ಎಷ್ಟು ಉದ್ದ?",
  "q6":"ತ್ರಿಭುಜದ ಒಂದು ಮಧ್ಯರೇಖೆ {m} cm. ಗುರುತ್ವ ಕೇಂದ್ರವು ಶೃಂಗದಿಂದ ಮತ್ತು ಬಾಹುವಿನಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿದೆ?",
  "c.para":"ಸಮಾಂತರ ಚತುರ್ಭುಜ","c.rhom":"ವಜ್ರಾಕೃತಿ","c.kite":"ಗಾಳಿಪಟ","c.trap":"ತ್ರಾಪಿಜ್ಯ","c.mids":"ಮಧ್ಯಬಿಂದುಗಳು"
 }
},
kw:{
  en:{law:["quadrilateral","parallelogram","rhombus","trapezium","trapezoid","mid-point theorem","midpoint theorem","centroid","median of a triangle","medians"],
    ex:{gate:["parallelogram","folding gate","gate","opposite sides"],tile:["rhombus","tile","diamond","square tile"],kite:["kite","festival kite"],canal:["trapezium","trapezoid","canal","dam"],
      ladder:["mid-point","midpoint","a-frame","rung","midsegment"],balance:["centroid","median","balance","pencil","cardboard"]},
    param:{a:["side"],ang:["angle"]}},
  es:{law:["cuadrilátero","paralelogramo","rombo","trapecio","punto medio","baricentro","mediana"],
    ex:{gate:["paralelogramo","puerta plegable","puerta"],tile:["rombo","baldosa"],kite:["cometa","deltoide","papalote"],canal:["trapecio","canal","presa"],ladder:["punto medio","escalera de tijera","peldaño"],balance:["baricentro","mediana","equilibr","lápiz"]},
    param:{a:["lado"],ang:["ángulo"]}},
  hi:{law:["चतुर्भुज","समांतर चतुर्भुज","समचतुर्भुज","समलंब","मध्य-बिंदु","मध्य बिंदु","केन्द्रक","केंद्रक","माध्यिका"],
    ex:{gate:["समांतर चतुर्भुज","फाटक","गेट"],tile:["समचतुर्भुज","टाइल"],kite:["पतंग"],canal:["समलंब","नहर","बाँध"],ladder:["मध्य-बिंदु","मध्य बिंदु","सीढ़ी","डंडा"],balance:["केन्द्रक","केंद्रक","माध्यिका","संतुलन","पेंसिल"]},
    param:{a:["भुजा"],ang:["कोण"]}},
  te:{law:["చతుర్భుజ","సమాంతర చతుర్భుజ","సమచతుర్భుజ","ట్రెపీజియం","మధ్య బిందు","మధ్యగత రేఖ"],
    ex:{gate:["సమాంతర చతుర్భుజ","గేటు","గేట్"],tile:["సమచతుర్భుజ","టైలు","టైల్"],kite:["గాలిపట"],canal:["ట్రెపీజియం","కాలువ","ఆనకట్ట"],ladder:["మధ్య బిందు","నిచ్చెన","మెట్టు"],balance:["మధ్యగత","సమతుల్య","అట్ట త్రిభుజ"]},
    param:{a:["భుజం"],ang:["కోణం"]}},
  ta:{law:["நாற்கர","இணைகர","சாய்சதுர","சரிவக","நடுப்புள்ளி","நடுக்கோட்டு மைய","நடுக்கோடு"],
    ex:{gate:["இணைகர","கதவு"],tile:["சாய்சதுர","தரை ஓடு"],kite:["பட்டம்","பட்டத்"],canal:["சரிவக","கால்வாய்","அணை"],ladder:["நடுப்புள்ளி","ஏணி","படி"],balance:["நடுக்கோட்டு மைய","நடுக்கோடு","சமநிலை","பென்சில்"]},
    param:{a:["பக்க"],ang:["கோண"]}},
  kn:{law:["ಚತುರ್ಭುಜ","ಸಮಾಂತರ ಚತುರ್ಭುಜ","ವಜ್ರಾಕೃತಿ","ತ್ರಾಪಿಜ್ಯ","ಮಧ್ಯಬಿಂದು","ಗುರುತ್ವ ಕೇಂದ್ರ","ಮಧ್ಯರೇಖೆ"],
    ex:{gate:["ಸಮಾಂತರ ಚತುರ್ಭುಜ","ಗೇಟು","ಗೇಟ್"],tile:["ವಜ್ರಾಕೃತಿ","ಟೈಲ್"],kite:["ಗಾಳಿಪಟ"],canal:["ತ್ರಾಪಿಜ್ಯ","ಕಾಲುವೆ","ಅಣೆಕಟ್ಟು"],ladder:["ಮಧ್ಯಬಿಂದು","ಏಣಿ","ಮೆಟ್ಟಿಲು"],balance:["ಗುರುತ್ವ ಕೇಂದ್ರ","ಮಧ್ಯರೇಖೆ","ಸಮತೋಲನ","ಪೆನ್ಸಿಲ್"]},
    param:{a:["ಬಾಹು"],ang:["ಕೋನ"]}}
}
});
})(window.TB);
