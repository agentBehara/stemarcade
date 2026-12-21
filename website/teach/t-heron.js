// Heron's Formula — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='heron', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const HT=[[13,14,15],[5,5,6],[5,5,8],[10,13,13],[9,10,17],[7,15,20],[6,25,29],[17,25,28],[13,20,21],[11,13,20]];   // whole-number sides with whole-number areas
const hA=(a,b,c)=>{ const s=(a+b+c)/2, P=s*(s-a)*(s-b)*(s-c); return {s,P,A:P>0?Math.sqrt(P):0}; };
TB.topic({
id:ID, subj:'math', ord:71, short:"A = √(s(s−a)(s−b)(s−c))",
hint:["length"],
// "heron / three sides / semi-perimeter / triangular …": a triangle's area from its three sides (beats plain area, Pythagoras and angle-sum)
route:[{kw:'hw',s:10},{kw:'bg',s:16}],   // bg: Brahmagupta's formula beats the circle-theorems cyclic quadrilateral
formula:'A = √(s(s − a)(s − b)(s − c))',
params:{ a:{l:'p.a',u:'m',min:1,max:200,step:0.5,kind:'length'}, b:{l:'p.b',u:'m',min:1,max:200,step:0.5,kind:'length'}, c:{l:'p.c',u:'m',min:1,max:200,step:0.5,kind:'length'}, d:{l:'p.d',u:'m',min:1,max:200,step:0.5,kind:'length'} },
examples:[
  {id:'park',set:{a:50,b:60,c:70,d:40},obj:'park'},
  {id:'sail',set:{a:4,b:5,c:6,d:4},obj:'sail'},
  {id:'plot',set:{a:120,b:150,c:90,d:100},obj:'plot'},
  {id:'gable',set:{a:5,b:5,c:8,d:5},obj:'gable'},
  {id:'temple',set:{a:30,b:40,c:30,d:50},obj:'temple'}
],
calc(p){ const a=+p.a||0, b=+p.b||0, c=+p.c||0, s=(a+b+c)/2, sa=s-a, sb=s-b, sc=s-c, P=s*sa*sb*sc, ok=sa>1e-9&&sb>1e-9&&sc>1e-9;
  const A=ok?Math.sqrt(P):0, L=Math.max(a,b,c), bad=sa<=sb&&sa<=sc?'a':sb<=sc?'b':'c';
  return {s,sa,sb,sc,P,ok,A,per:a+b+c,L,bad,badv:Math.min(sa,sb,sc)}; },
vals(p,r,ex){ if(ex.id==='temple'){ const Q=this.bq(p); return [['a, b, c, d',[p.a,p.b,p.c,p.d].map(v=>fmt(v)).join(', ')+' m'],[tx('v.s')+' s',fmt(Q.s)+' m'],[tx('v.area')+' A',Q.ok?fmt(Q.A)+' m²':tx('c.no')]]; }
  return [[tx('p.a'),fmt(p.a)+' m'],[tx('p.b'),fmt(p.b)+' m'],[tx('p.c'),fmt(p.c)+' m'],[tx('v.per'),fmt(r.per)+' m'],[tx('v.s')+' s',fmt(r.s)+' m'],
  ['s − a · s − b · s − c',fmt(r.sa)+' · '+fmt(r.sb)+' · '+fmt(r.sc)],[tx('v.area')+' A',r.ok?fmt(r.A)+' m²':tx('c.no')]]; },
simple(p,r,ex){ const out=[], g=v=>fmt(v).replace('-','−'), ab=v=>q(v)==='='?'':'about ', a=fmt(p.a), b=fmt(p.b), c=fmt(p.c), d=fmt(p.d), q=v=>Math.abs(v*100-Math.round(v*100))<1e-6?'=':'≈';
  if(ex.id==='temple'){ const Q=this.bq(p), s=Q.s;
    out.push(`A temple courtyard has four sides: ${a} m, ${b} m, ${c} m and ${d} m (m = metres). Its four corners lie on one circle (the dashed circle).`);
    out.push('<b>Brahmagupta\'s rule</b> finds the area (the space inside, in m², square metres) from the four sides alone. It works only when the corners lie on a circle.');
    out.push(`Half the perimeter: (${a} + ${b} + ${c} + ${d}) ÷ 2 = ${fmt(s)}. Take each side away from it: ${[p.a,p.b,p.c,p.d].map(v=>g(s-v)).join(', ')}.`);
    out.push(Q.ok?`Multiply those four: ${ab(Q.P)}${fmt(Q.P)}. The area is its square root (the number that times itself gives it): ${ab(Q.A)}<b>${fmt(Q.A)} m²</b>.`:'One of those gaps is 0 or less: the longest side is at least as long as the other three together, so these sides <b>cannot make</b> a four-sided shape.');
    out.push('Try it: make side d as short as it goes. The courtyard becomes almost a triangle, and the rule is almost Heron\'s rule for triangles.'); return out; }
  const what={park:'A park',sail:'A boat sail',plot:'A plot of farm land',gable:'A roof gable (the triangle at the end of a roof)'}[ex.id]||'A shape';
  const ask={park:'How much ground does it cover?',sail:'How much cloth does it need?',plot:'How much land is it?',gable:'How much wall needs paint?'}[ex.id]||'';
  out.push(`${what} is a triangle with sides ${a} m, ${b} m and ${c} m (m = metres). ${ask}`);
  out.push('<b>Heron\'s rule</b> finds a triangle\'s area (the space inside, in m², square metres) from its three sides alone. No height is needed.');
  out.push(`Half the perimeter: (${a} + ${b} + ${c}) ÷ 2 = ${fmt(r.s)}. Take each side away from it: ${g(r.sa)}, ${g(r.sb)} and ${g(r.sc)}.`);
  if(r.ok) out.push(`Multiply all four: ${fmt(r.s)} × ${fmt(r.sa)} × ${fmt(r.sb)} × ${fmt(r.sc)} ${q(r.P)} ${fmt(r.P)}. The area is its square root (the number that times itself gives it): ${ab(r.A)}<b>${fmt(r.A)} m²</b>.`);
  else out.push(`One gap is ${r.badv<0?'below 0':'0'}: the two shorter sides add up to ${fmt(r.per-r.L)} m, ${r.badv<0?'less than':'only as much as'} the longest side, ${fmt(r.L)} m. They ${r.badv<0?'cannot meet':'lie flat in a line'}, so there is <b>no triangle</b>.`);
  out.push(r.ok?'Try it: make side c almost as long as a and b together. The triangle gets flat and the area shrinks toward 0.':'Try it: make side c shorter than the other two together. The triangle closes again.');
  return out; },
talk(p,r,ex){ if(ex.id==='temple'){ const Q=this.bq(p); return [tx('t1.bg',{s:fmt(Q.s),A:fmt(Q.A)}),tx('t2.bg'),tx('t3.bg'),tx('t4')]; }
  const o={a:fmt(p.a),b:fmt(p.b),c:fmt(p.c),s:fmt(r.s),sa:fmt(r.sa),sb:fmt(r.sb),sc:fmt(r.sc),A:fmt(r.A),k:r.bad,v:fmt(r.badv),
    kg:fmt(r.A/40),ha:fmt(r.A/10000,3),L:fmt(r.A/10),m:fmt(r.A*0.8)};
  return [tx('t1',o),tx(r.ok?'t2':'t2x',o),r.ok?tx('t3.'+ex.id,o):tx('t3x'),tx('t4')]; },
drawBG(c,W,H,p,t){ const a=+p.a||1,b=+p.b||1,cc=+p.c||1,d=+p.d||1, Q=this.bq(p), fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1);
  sky(c,W,H); c.fillStyle='#66bb6a'; c.fillRect(0,0,W,H);
  if(Q.ok){ const pq=Q.p, xb=(a*a+pq*pq-b*b)/(2*pq), yb=Math.sqrt(Math.max(0,a*a-xb*xb)), xd=(d*d+pq*pq-cc*cc)/(2*pq), yd=-Math.sqrt(Math.max(0,d*d-xd*xd));
    const pts=[[0,0],[xb,yb],[pq,0],[xd,yd]], xs=pts.map(P=>P[0]), ys=pts.map(P=>P[1]), x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys), sc=Math.min(440/(x1-x0||1),400/(y1-y0||1));
    const S=P=>[60+(P[0]-x0)*sc+(440-(x1-x0)*sc)/2,80+(y1-P[1])*sc]; const V=pts.map(S);
    const cx=(V[0][0]+V[2][0])/2, cy=(V[0][1]+V[2][1])/2; // circumcircle (through A, B, C)
    const [A,B,C]=V, dd=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1]));
    if(Math.abs(dd)>1e-6){ const ux=((A[0]**2+A[1]**2)*(B[1]-C[1])+(B[0]**2+B[1]**2)*(C[1]-A[1])+(C[0]**2+C[1]**2)*(A[1]-B[1]))/dd, uy=((A[0]**2+A[1]**2)*(C[0]-B[0])+(B[0]**2+B[1]**2)*(A[0]-C[0])+(C[0]**2+C[1]**2)*(B[0]-A[0]))/dd;
      c.strokeStyle=THEME.muted; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.arc(ux,uy,Math.hypot(A[0]-ux,A[1]-uy),0,7*k); c.stroke(); c.setLineDash([]); }
    c.fillStyle='#8d6e63'; c.globalAlpha=0.55; c.beginPath(); V.forEach((P,i)=>i?c.lineTo(...P):c.moveTo(...P)); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    const g=[(V[0][0]+V[1][0]+V[2][0]+V[3][0])/4,(V[0][1]+V[1][1]+V[2][1]+V[3][1])/4];
    [[0,1,'a',a],[1,2,'b',b],[2,3,'c',cc],[3,0,'d',d]].forEach(([i,j,n,v])=>{ const m=[(V[i][0]+V[j][0])/2,(V[i][1]+V[j][1])/2], dx=m[0]-g[0], dy=m[1]-g[1], L=Math.hypot(dx,dy)||1; label(c,n+' = '+fmt(v)+' m',m[0]+dx/L*30,clamp(m[1]+dy/L*30,30,520),THEME.ink,14); });
    label(c,tx('c.area',{A:fmt(Q.A)}),g[0],g[1],THEME.gold,17);
  } else label(c,tx('c.noq'),300,270,THEME.force,18);
  readout(c,['s = (a + b + c + d) ÷ 2 = '+fmt(Q.s),'(s − a)(s − b)(s − c)(s − d) = '+fmt(Q.P),Q.ok?'A = √'+fmt(Q.P)+' = '+fmt(Q.A)+' m²':'✗'],W-400,20); },
bq(p){ const a=+p.a||0,b=+p.b||0,c=+p.c||0,d=+p.d||0, s=(a+b+c+d)/2, P=(s-a)*(s-b)*(s-c)*(s-d), ok=P>1e-9&&Math.max(a,b,c,d)<s;
  const den=a*b+c*d, pp=den>0?(a*c+b*d)*(a*d+b*c)/den:0; return {s,P,ok,A:ok?Math.sqrt(P):0,p:Math.sqrt(Math.max(pp,0))}; },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='temple') return this.drawBG(c,W,H,p,t);
  const o=ex.obj, fin=t>=999, ph=fin?1:(t%8)/8, a=+p.a||1, b=+p.b||1, cc=+p.c||1;
  const baseY=o==='gable'||o==='sail'?372:440, X0=50, BW=470, BH=baseY-110;
  // ---- setting ----
  sky(c,W,H);
  if(o==='sail'){ c.fillStyle='#1565c0'; c.fillRect(0,430,W,H-430); c.strokeStyle='rgba(255,255,255,0.55)'; c.lineWidth=2;
    for(let i=0;i<9;i++){ const x=((i*130+t*40)%1100)-80; c.beginPath(); c.moveTo(x,460+(i%3)*24); c.quadraticCurveTo(x+20,452+(i%3)*24,x+40,460+(i%3)*24); c.stroke(); } }
  else { c.fillStyle=o==='plot'?'#8d6e63':'#66bb6a'; c.fillRect(0,o==='gable'?470:baseY+6,W,H); }
  // ---- triangle (side c on the ground, a on the right, b on the left) ----
  let P0,P1,P2,pts;
  if(r.ok){ const xc=(b*b+cc*cc-a*a)/(2*cc), h=Math.sqrt(Math.max(0,b*b-xc*xc)), mnx=Math.min(0,xc), mxx=Math.max(cc,xc);
    const k=Math.min(BW/Math.max(mxx-mnx,1e-6),BH/Math.max(h,1e-6)), ox=X0+(BW-(mxx-mnx)*k)/2-mnx*k;
    P0=[ox,baseY]; P1=[ox+cc*k,baseY]; P2=[ox+xc*k,baseY-h*k]; pts=[P0,P1,P2]; }
  else { const L=r.L, k=BW/L, ox=X0, s1=r.L===cc?b:r.L===b?cc:a, s2=r.L===cc?a:r.L===b?a:b;   // longest side flat, the other two cannot meet
    P0=[ox,baseY]; P1=[ox+L*k,baseY]; P2=null; pts=[P0,P1];
    const e1=[ox+s1*k*Math.cos(35*RAD),baseY-s1*k*Math.sin(35*RAD)], e2=[P1[0]-s2*k*Math.cos(35*RAD),baseY-s2*k*Math.sin(35*RAD)];
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.stroke();
    c.strokeStyle=THEME.force; c.setLineDash([10,7]); c.beginPath(); c.moveTo(...P0); c.lineTo(...e1); c.moveTo(...P1); c.lineTo(...e2); c.stroke(); c.setLineDash([]);
    const bl=0.5+0.5*Math.sin(t*4); c.globalAlpha=fin?1:0.55+0.45*bl; label(c,'⚠ '+tx('c.no'),X0+BW/2,150,THEME.force,20); c.globalAlpha=1;
    label(c,fmt(s1)+' + '+fmt(s2)+' ≤ '+fmt(r.L),X0+BW/2,190,THEME.force,16); }
  if(r.ok){
    if(o==='gable'){ const wx0=Math.min(P0[0],P2[0]), wx1=Math.max(P1[0],P2[0]); c.fillStyle='#e0c9a6'; c.fillRect(P0[0],baseY,P1[0]-P0[0],470-baseY); c.fillStyle='#6d4c41'; const dw=Math.min(50,(P1[0]-P0[0])*0.2); c.fillRect((P0[0]+P1[0])/2-dw/2,470-Math.min(80,98),dw,Math.min(80,98));
      c.fillStyle='#90caf9'; const ww=Math.min(40,(P1[0]-P0[0])*0.14); c.fillRect(P0[0]+(P1[0]-P0[0])*0.15,baseY+24,ww,ww); c.fillRect(P1[0]-(P1[0]-P0[0])*0.15-ww,baseY+24,ww,ww); void wx0; void wx1; }
    if(o==='sail'){ const hx0=Math.min(P0[0],P2[0])-30, hx1=Math.max(P1[0],P2[0])+30; c.fillStyle='#8d4f2a'; c.beginPath(); c.moveTo(hx0,baseY+14); c.lineTo(hx1,baseY+14); c.lineTo(hx1-40,baseY+62); c.lineTo(hx0+30,baseY+62); c.closePath(); c.fill();
      c.strokeStyle='#5d4037'; c.lineWidth=6; c.beginPath(); c.moveTo(P0[0],baseY+14); c.lineTo(P0[0],Math.min(P2[1],baseY)-6); c.stroke(); }
    const fill=o==='park'?'#43a047':o==='sail'?'#fafafa':o==='plot'?'#c8a165':'#b23c17';
    c.fillStyle=fill; c.globalAlpha=0.9; c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.lineTo(...P2); c.closePath(); c.fill(); c.globalAlpha=1;
    c.save(); c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.lineTo(...P2); c.closePath(); c.clip();
    if(o==='plot'){ c.strokeStyle='#558b2f'; c.lineWidth=3; for(let x=0;x<W;x+=22){ const sw=fin?0:Math.sin(t*2+x)*2; c.beginPath(); c.moveTo(x+sw,0); c.lineTo(x,H); c.stroke(); } }
    if(o==='gable'){ c.strokeStyle='rgba(0,0,0,0.25)'; c.lineWidth=2; for(let y=baseY;y>0;y-=16){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); } }
    if(o==='sail'){ c.strokeStyle='rgba(30,60,120,0.25)'; c.lineWidth=2; for(let y=baseY;y>0;y-=26){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); } }
    if(o==='park'){ c.fillStyle='rgba(255,255,255,0.18)'; for(let i=0;i<30;i++){ const gx=(i*97)%W, gy=(i*53)%H; c.fillRect(gx,gy,4,8); } }
    // the area "fills in" with a sweep, then stays
    const sw=fin?1:clamp(ph*1.6,0,1); c.fillStyle='rgba(255,201,77,0.28)'; c.fillRect(0,0,Math.min(...pts.map(q=>q[0]))+(Math.max(...pts.map(q=>q[0]))-Math.min(...pts.map(q=>q[0])))*sw,H); c.restore();
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.lineTo(...P2); c.closePath(); c.stroke();
    if(o==='park'||o==='plot'){ [P0,P1,P2].forEach(q=>{ c.fillStyle=o==='park'?'#2e7d32':'#6d4c41'; if(o==='park'){ c.beginPath(); c.arc(q[0],q[1]-16,13,0,7); c.fill(); } else c.fillRect(q[0]-3,q[1]-20,6,22); }); }
    // a walker (or a boat flag) goes round the edge: perimeter = a + b + c
    const segs=[[P0,P1],[P1,P2],[P2,P0]], lens=segs.map(([u,v])=>Math.hypot(v[0]-u[0],v[1]-u[1])), tot=lens.reduce((x,y)=>x+y,0)||1; let d=(fin?0:ph)*tot, i=0; while(i<2&&d>lens[i]){ d-=lens[i]; i++; }
    const [u,v]=segs[i], f=lens[i]?clamp(d/lens[i],0,1):0, wx=u[0]+(v[0]-u[0])*f, wy=u[1]+(v[1]-u[1])*f;
    if(o==='park') person(c,wx,wy,0.42,THEME.gold); else { c.fillStyle=THEME.gold; c.beginPath(); c.arc(wx,wy,7,0,7); c.fill(); }
    // side labels, pushed away from the middle
    const g=[(P0[0]+P1[0]+P2[0])/3,(P0[1]+P1[1]+P2[1])/3];
    const side=(u,v,txt,col)=>{ const mx=(u[0]+v[0])/2, my=(u[1]+v[1])/2, dx=mx-g[0], dy=my-g[1], n=Math.hypot(dx,dy)||1; label(c,txt,mx+dx/n*30,clamp(my+dy/n*30,40,515),col,16); };
    side(P0,P1,'c = '+fmt(cc)+' m',THEME.vel); side(P1,P2,'a = '+fmt(a)+' m',THEME.force); side(P2,P0,'b = '+fmt(b)+' m',THEME.good);
    label(c,tx('c.area',{A:fmt(r.A)}),clamp(g[0],90,470),clamp(g[1]+(o==='gable'?0:6),70,500),THEME.gold,17);
  } else { label(c,'c = '+fmt(cc)+' m',X0+BW/2,baseY+28,THEME.vel,16); label(c,'a = '+fmt(a)+' m · b = '+fmt(b)+' m',X0+BW/2,baseY-200,THEME.ink,16); }
  readout(c,[`s = (${fmt(a)} + ${fmt(b)} + ${fmt(cc)}) ÷ 2 = ${fmt(r.s)}`,`s − a = ${fmt(r.sa)},  s − b = ${fmt(r.sb)},  s − c = ${fmt(r.sc)}`,
    `s(s − a)(s − b)(s − c) = ${fmt(r.P)}`,r.ok?`A = √${fmt(r.P)} = ${fmt(r.A)} m²`:`${fmt(r.P)} ≤ 0  ✗`],W-400,20);
},
problems(p,r,ex){ if(ex.id==='temple') return this.probBG(p);
  const s1=`s = (${fmt(p.a)} + ${fmt(p.b)} + ${fmt(p.c)}) ÷ 2 = ${fmt(r.s)}`, s2=`s(s − a)(s − b)(s − c) = ${fmt(r.s)} × ${fmt(r.sa)} × ${fmt(r.sb)} × ${fmt(r.sc)} = ${fmt(r.P)}`;
  const cur={from:true,q:tx('q1',{w:exT(this,ex,'w'),a:fmt(p.a),b:fmt(p.b),c:fmt(p.c)}),steps:r.ok?[s1,s2,`A = √${fmt(r.P)}`]:[s1,s2,tx('s1x',{k:r.bad,v:fmt(r.badv)})],ans:r.ok?`A = ${fmt(r.A)} m²`:tx('a1x')};
  const T2=pick(HT), h2=hA(...T2);
  const q2={q:tx('q2',{a:T2[0],b:T2[1],c:T2[2]}),steps:[`s = (${T2[0]} + ${T2[1]} + ${T2[2]}) ÷ 2 = ${h2.s}`,`A = √(${h2.s} × ${h2.s-T2[0]} × ${h2.s-T2[1]} × ${h2.s-T2[2]}) = √${fmt(h2.P)}`],ans:`A = ${fmt(h2.A)} m²`};
  const e=pick([4,6,8,10,12]), s3=1.5*e, P3=s3*(e/2)**3, A3=Math.sqrt(P3);
  const q3={q:tx('q3',{a:e}),steps:[`s = 3 × ${e} ÷ 2 = ${fmt(s3)}; s − a = ${fmt(e/2)}`,`A = √(${fmt(s3)} × ${fmt(e/2)} × ${fmt(e/2)} × ${fmt(e/2)}) = √${fmt(P3)}`,tx('s3c',{a:e,A:fmt(A3)})],ans:`A ≈ ${fmt(A3)} cm²`};
  const T4=pick(HT.slice(0,6)), m4=pick([10,20,30]), k4=pick([5,8,12,15]), h4=hA(T4[0]*m4/10*2,T4[1]*m4/10*2,T4[2]*m4/10*2), sides=T4.map(x=>x*m4/10*2);
  const q4={q:tx('q4',{a:sides[0],b:sides[1],c:sides[2],k:k4}),steps:[`s = ${fmt(h4.s)}; A = √(${fmt(h4.s)} × ${fmt(h4.s-sides[0])} × ${fmt(h4.s-sides[1])} × ${fmt(h4.s-sides[2])}) = ${fmt(h4.A)} m²`,tx('s4b',{A:fmt(h4.A),k:k4,v:fmt(h4.A*k4)})],ans:tx('a4',{v:fmt(h4.A*k4)})};
  return [cur,q2,q3,q4]; },
probBG(p){ const Q=this.bq(p), F=v=>fmt(v);
  const cur={from:true,q:tx('q1.bg',{a:F(p.a),b:F(p.b),c:F(p.c),d:F(p.d)}),steps:['s = (a + b + c + d) ÷ 2 = '+F(Q.s),`A = √((s − a)(s − b)(s − c)(s − d)) = √${F(Q.P)}`],ans:Q.ok?F(Q.A)+' m²':tx('c.no')};
  const S=pick([[5,5,5,5],[6,6,6,6],[3,4,5,6],[2,7,7,8]]), s2=(S[0]+S[1]+S[2]+S[3])/2, P2=(s2-S[0])*(s2-S[1])*(s2-S[2])*(s2-S[3]);
  const q2={q:tx('q1.bg',{a:S[0],b:S[1],c:S[2],d:S[3]}),steps:['s = '+s2,`A = √(${s2-S[0]} × ${s2-S[1]} × ${s2-S[2]} × ${s2-S[3]})`],ans:F(Math.sqrt(P2))+' m²'};
  const a3=pick([4,6,8,10]);
  const q3={q:tx('q3.bg',{a:a3}),steps:[tx('s3.bg'),`A = √(${a3}⁴) = ${a3}²`],ans:`${a3*a3} m²`};
  const t4=pick([[3,4,5],[5,12,13],[6,8,10]]), s4=(t4[0]+t4[1]+t4[2])/2;
  const q4={q:tx('q4.bg',{a:t4[0],b:t4[1],c:t4[2]}),steps:['s = '+s4,`d = 0 ⇒ A = √(${s4} × ${s4-t4[0]} × ${s4-t4[1]} × ${s4-t4[2]})`],ans:`${t4[0]*t4[1]/2} m²`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const ls=nums.filter(n=>n.kind==='length'||(!n.kind&&n.v>0)), keys=['a','b','c'];
  ls.slice(0,3).forEach((n,i)=>{ setP(keys[i],n.v*(n.kind==='length'?n.f:1)); if(!n.kind) n.kind='used'; }); },
tests:[
  ["en","heron's formula: triangular park with sides 50 m, 60 m and 70 m","park",{"a":50,"b":60,"c":70}],
  ["en","area of a boat sail with three sides 4 m, 5 m and 6 m","sail",{"a":4,"b":5,"c":6}],
  ["en","triangular plot of land, sides 120 m, 150 m, 90 m","plot",{"a":120,"b":150,"c":90}],
  ["en","roof gable: sides 5 m, 5 m and 8 m, area?","gable",{"a":5,"b":5,"c":8}],
  ["es","parque triangular con lados de 50 m, 60 m y 70 m: fórmula de Herón","park",{"a":50,"b":60,"c":70}],
  ["es","vela de un barco con tres lados de 4 m, 5 m y 6 m","sail",{"a":4,"b":5,"c":6}],
  ["hi","हीरोन का सूत्र: त्रिभुजाकार पार्क की भुजाएँ 50 m, 60 m और 70 m","park",{"a":50,"b":60,"c":70}],
  ["hi","त्रिभुजाकार खेत की तीन भुजाएँ 120 m, 150 m, 90 m","plot",{"a":120,"b":150,"c":90}],
  ["te","హెరాన్ సూత్రం: త్రిభుజాకార పార్కు భుజాలు 50 m, 60 m, 70 m","park",{"a":50,"b":60,"c":70}],
  ["te","పడవ తెరచాప మూడు భుజాలు 4 m, 5 m, 6 m","sail",{"a":4,"b":5,"c":6}],
  ["ta","ஹீரோன் சூத்திரம்: முக்கோண வடிவப் பூங்கா பக்கங்கள் 50 m, 60 m, 70 m","park",{"a":50,"b":60,"c":70}],
  ["ta","கூரையின் முக்கோணச் சுவர் 5 m, 5 m, 8 m மூன்று பக்கங்கள்","gable",{"a":5,"b":5,"c":8}],
  ["kn","ಹೆರಾನ್ ಸೂತ್ರ: ತ್ರಿಕೋನಾಕಾರದ ಉದ್ಯಾನದ ಬಾಹುಗಳು 50 m, 60 m, 70 m","park",{"a":50,"b":60,"c":70}],
  ["kn","ತ್ರಿಕೋನಾಕಾರದ ಜಮೀನು ಮೂರು ಬಾಹುಗಳು 120 m, 150 m, 90 m","plot",{"a":120,"b":150,"c":90}],
  ["en","brahmagupta's formula: cyclic quadrilateral temple courtyard with sides 30 m, 40 m, 30 m and 50 m","temple",{"a":30,"b":40,"c":30,"d":50}],
  ["es","fórmula de brahmagupta: patio de un templo, cuadrilátero cíclico de lados 30 m, 40 m, 30 m y 50 m","temple",{"a":30,"b":40,"c":30,"d":50}],
  ["hi","ब्रह्मगुप्त सूत्र: चक्रीय चतुर्भुज मंदिर का आँगन 30 m, 40 m, 30 m, 50 m","temple",{"a":30,"b":40,"c":30,"d":50}],
  ["te","బ్రహ్మగుప్త సూత్రం: చక్రీయ చతుర్భుజ ఆలయ ప్రాంగణం 30 m, 40 m, 30 m, 50 m","temple",{"a":30,"b":40,"c":30,"d":50}],
  ["ta","பிரம்மகுப்தர் சூத்திரம்: வட்ட நாற்கரக் கோயில் முற்றம் 30 m, 40 m, 30 m, 50 m","temple",{"a":30,"b":40,"c":30,"d":50}],
  ["kn","ಬ್ರಹ್ಮಗುಪ್ತ ಸೂತ್ರ: ಚಕ್ರೀಯ ಚತುರ್ಭುಜ ದೇವಾಲಯದ ಅಂಗಳ 30 m, 40 m, 30 m, 50 m","temple",{"a":30,"b":40,"c":30,"d":50}]
],
i18n:{
 en:{
  "name":"Heron's Formula",
  "fsub":"s = (a + b + c) ÷ 2 is the semi-perimeter; no height needed",
  "idea":"If you know all three sides of a triangle, you can find its area without measuring any height.",
  "p.a":"side a","p.b":"side b","p.c":"side c (base)",
  "ex.park":"🌳 Triangular park","ex.sail":"⛵ Boat sail","ex.plot":"🌾 Farm land plot","ex.gable":"🏠 Roof gable",
  "park.w":"triangular park","sail.w":"boat sail","plot.w":"plot of farm land","gable.w":"roof gable (the triangle at the end of a roof)",
  "v.per":"perimeter","v.s":"semi-perimeter","v.area":"area",
  "t1":"Half the perimeter first: s = ({a} + {b} + {c}) ÷ 2 = {s} m.",
  "t2":"Then multiply s by its three gaps: A = √({s} × {sa} × {sb} × {sc}) = {A} m².",
  "t2x":"Here s − {k} = {v}: the two shorter sides together are not longer than the longest one, so these lengths cannot close into a triangle.",
  "t3.park":"Ask: grass seed covers 40 m² per kg. How much seed for this park? (about {kg} kg)",
  "t3.sail":"A bigger sail catches more wind: this sail has {A} m² of cloth, and the sailor never had to measure its height.",
  "t3.plot":"Surveyors measure a field's three sides with a tape and use this formula: {A} m² is {ha} hectare.",
  "t3.gable":"Paint for this gable: if 1 litre covers 10 m², you need about {L} litres.",
  "t3x":"Ask the class: why must each side be shorter than the other two added together? (the triangle inequality)",
  "t4":"Heron of Alexandria wrote this rule about 2000 years ago. It works for every triangle: sharp, blunt or right-angled.",
  "q1":"On the board: a {w} has sides {a} m, {b} m and {c} m. What is its area?",
  "s1x":"s − {k} = {v} is not positive, so the product is not positive",
  "a1x":"No triangle: these three sides cannot meet",
  "q2":"A triangular plot has sides {a} m, {b} m and {c} m. Find its area.",
  "q3":"Use Heron's formula to find the area of an equilateral triangle of side {a} cm.",
  "s3c":"Check: (√3 ÷ 4) × {a}² ≈ {A}, the same answer",
  "q4":"A triangular lawn has sides {a} m, {b} m and {c} m. Grass turf costs {k} per m². What is the total cost?",
  "s4b":"Cost = {A} × {k} = {v}",
  "a4":"Total cost ≈ {v}",
  "c.no":"not a triangle!","c.area":"area ≈ {A} m²",
  "p.d":"side d (4-sided plot)",
  "ex.temple":"🛕 Temple courtyard: Brahmagupta's formula",
  "t1.bg":"Four sides on one circle (a cyclic quadrilateral): s = {s} m and Brahmagupta's formula gives A = √((s − a)(s − b)(s − c)(s − d)) = {A} m².",
  "t2.bg":"Brahmagupta (628 CE) found this formula; set d = 0 and it becomes Heron's formula for a triangle.",
  "t3.bg":"It works only if the four corners lie on a circle; for other quadrilaterals, split along a diagonal and use Heron twice.",
  "c.noq":"no such quadrilateral",
  "q1.bg":"A cyclic quadrilateral has sides {a} m, {b} m, {c} m and {d} m. Find its area.",
  "q3.bg":"A square has side {a} m. Check its area with Brahmagupta's formula.",
  "s3.bg":"s = 2a, so each bracket is a",
  "q4.bg":"Use Brahmagupta's formula with d = 0 for a triangle with sides {a} m, {b} m and {c} m."
 },
 es:{
  "name":"Fórmula de Herón",
  "fsub":"s = (a + b + c) ÷ 2 es el semiperímetro; no hace falta la altura",
  "idea":"Si conoces los tres lados de un triángulo, puedes hallar su área sin medir ninguna altura.",
  "p.a":"lado a","p.b":"lado b","p.c":"lado c (base)",
  "ex.park":"🌳 Parque triangular","ex.sail":"⛵ Vela de un barco","ex.plot":"🌾 Terreno de cultivo","ex.gable":"🏠 Hastial del tejado",
  "park.w":"parque triangular","sail.w":"vela de barco","plot.w":"terreno de cultivo","gable.w":"hastial (el triángulo al final del tejado)",
  "v.per":"perímetro","v.s":"semiperímetro","v.area":"área",
  "t1":"Primero la mitad del perímetro: s = ({a} + {b} + {c}) ÷ 2 = {s} m.",
  "t2":"Luego multiplica s por sus tres diferencias: A = √({s} × {sa} × {sb} × {sc}) = {A} m².",
  "t2x":"Aquí s − {k} = {v}: los dos lados cortos juntos no superan al más largo, así que estas medidas no pueden cerrar un triángulo.",
  "t3.park":"Pregunta: la semilla de césped cubre 40 m² por kg. ¿Cuánta semilla necesita el parque? (unos {kg} kg)",
  "t3.sail":"Una vela más grande recoge más viento: esta tiene {A} m² de tela, y nadie tuvo que medir su altura.",
  "t3.plot":"Los topógrafos miden con cinta los tres lados de un campo y usan esta fórmula: {A} m² son {ha} hectáreas.",
  "t3.gable":"Pintura para el hastial: si 1 litro cubre 10 m², hacen falta unos {L} litros.",
  "t3x":"Pregunta a la clase: ¿por qué cada lado debe ser menor que la suma de los otros dos? (desigualdad triangular)",
  "t4":"Herón de Alejandría escribió esta regla hace unos 2000 años. Sirve para cualquier triángulo: agudo, obtuso o rectángulo.",
  "q1":"En la pizarra: un {w} tiene lados de {a} m, {b} m y {c} m. ¿Cuál es su área?",
  "s1x":"s − {k} = {v} no es positivo, así que el producto tampoco lo es",
  "a1x":"No hay triángulo: estos tres lados no pueden unirse",
  "q2":"Un terreno triangular tiene lados de {a} m, {b} m y {c} m. Halla su área.",
  "q3":"Usa la fórmula de Herón para hallar el área de un triángulo equilátero de lado {a} cm.",
  "s3c":"Comprueba: (√3 ÷ 4) × {a}² ≈ {A}, el mismo resultado",
  "q4":"Un césped triangular tiene lados de {a} m, {b} m y {c} m. El tepe cuesta {k} por m². ¿Cuál es el costo total?",
  "s4b":"Costo = {A} × {k} = {v}",
  "a4":"Costo total ≈ {v}",
  "c.no":"¡no es un triángulo!","c.area":"área ≈ {A} m²",
  "p.d":"lado d (terreno de 4 lados)",
  "ex.temple":"🛕 Patio de un templo: fórmula de Brahmagupta",
  "t1.bg":"Cuatro lados sobre una circunferencia (cuadrilátero cíclico): s = {s} m y la fórmula de Brahmagupta da A = √((s − a)(s − b)(s − c)(s − d)) = {A} m².",
  "t2.bg":"Brahmagupta (628 d. C.) halló esta fórmula; con d = 0 se convierte en la fórmula de Herón del triángulo.",
  "t3.bg":"Solo vale si las cuatro esquinas están en una circunferencia; para otros cuadriláteros, divide por una diagonal y usa Herón dos veces.",
  "c.noq":"ese cuadrilátero no existe",
  "q1.bg":"Un cuadrilátero cíclico tiene lados de {a} m, {b} m, {c} m y {d} m. Halla su área.",
  "q3.bg":"Un cuadrado tiene lado {a} m. Comprueba su área con la fórmula de Brahmagupta.",
  "s3.bg":"s = 2a, así que cada paréntesis vale a",
  "q4.bg":"Usa la fórmula de Brahmagupta con d = 0 para un triángulo de lados {a} m, {b} m y {c} m."
 },
 hi:{
  "name":"हीरोन का सूत्र",
  "fsub":"s = (a + b + c) ÷ 2 अर्धपरिमाप है; ऊँचाई की ज़रूरत नहीं",
  "idea":"अगर त्रिभुज की तीनों भुजाएँ पता हों, तो ऊँचाई मापे बिना उसका क्षेत्रफल निकाला जा सकता है।",
  "p.a":"भुजा a","p.b":"भुजा b","p.c":"भुजा c (आधार)",
  "ex.park":"🌳 त्रिभुजाकार पार्क","ex.sail":"⛵ नाव का पाल","ex.plot":"🌾 खेत का भूखंड","ex.gable":"🏠 छत का त्रिकोणीय सिरा",
  "park.w":"त्रिभुजाकार पार्क","sail.w":"नाव का पाल","plot.w":"खेत का भूखंड","gable.w":"छत का त्रिकोणीय सिरा",
  "v.per":"परिमाप","v.s":"अर्धपरिमाप","v.area":"क्षेत्रफल",
  "t1":"पहले आधा परिमाप: s = ({a} + {b} + {c}) ÷ 2 = {s} m।",
  "t2":"फिर s को उसके तीनों अंतरों से गुणा कीजिए: A = √({s} × {sa} × {sb} × {sc}) = {A} m²।",
  "t2x":"यहाँ s − {k} = {v} है: दोनों छोटी भुजाएँ मिलकर भी सबसे लंबी भुजा से बड़ी नहीं हैं, इसलिए इनसे त्रिभुज नहीं बन सकता।",
  "t3.park":"पूछिए: घास का बीज 1 किलो में 40 m² ढकता है। इस पार्क के लिए कितना बीज चाहिए? (लगभग {kg} किलो)",
  "t3.sail":"बड़ा पाल ज़्यादा हवा पकड़ता है: इस पाल में {A} m² कपड़ा है, और नाविक को इसकी ऊँचाई नहीं मापनी पड़ी।",
  "t3.plot":"सर्वेक्षक खेत की तीनों भुजाएँ फीते से मापकर यही सूत्र लगाते हैं: {A} m² यानी {ha} हेक्टेयर।",
  "t3.gable":"इस सिरे को रंगने के लिए: 1 लीटर पेंट 10 m² ढकता है, तो लगभग {L} लीटर चाहिए।",
  "t3x":"कक्षा से पूछिए: हर भुजा बाकी दो भुजाओं के योग से छोटी क्यों होनी चाहिए? (त्रिभुज असमिका)",
  "t4":"अलेक्ज़ेंड्रिया के हीरोन ने यह नियम लगभग 2000 साल पहले लिखा था। यह हर त्रिभुज पर लागू होता है: न्यूनकोण, अधिककोण या समकोण।",
  "q1":"बोर्ड पर: एक {w} की भुजाएँ {a} m, {b} m और {c} m हैं। उसका क्षेत्रफल कितना है?",
  "s1x":"s − {k} = {v} धनात्मक नहीं है, इसलिए गुणनफल भी धनात्मक नहीं है",
  "a1x":"त्रिभुज नहीं बनता: ये तीन भुजाएँ आपस में नहीं मिल सकतीं",
  "q2":"एक त्रिभुजाकार भूखंड की भुजाएँ {a} m, {b} m और {c} m हैं। उसका क्षेत्रफल ज्ञात कीजिए।",
  "q3":"हीरोन के सूत्र से {a} cm भुजा वाले समबाहु त्रिभुज का क्षेत्रफल ज्ञात कीजिए।",
  "s3c":"जाँच: (√3 ÷ 4) × {a}² ≈ {A}, वही उत्तर",
  "q4":"एक त्रिभुजाकार लॉन की भुजाएँ {a} m, {b} m और {c} m हैं। घास लगाने का खर्च {k} प्रति m² है। कुल खर्च कितना होगा?",
  "s4b":"खर्च = {A} × {k} = {v}",
  "a4":"कुल खर्च ≈ {v}",
  "c.no":"त्रिभुज नहीं बनता!","c.area":"क्षेत्रफल ≈ {A} m²",
  "p.d":"भुजा d (चार भुजा वाला भूखंड)",
  "ex.temple":"🛕 मंदिर का आँगन: ब्रह्मगुप्त सूत्र",
  "t1.bg":"चारों कोने एक वृत्त पर (चक्रीय चतुर्भुज): s = {s} m, और ब्रह्मगुप्त सूत्र से A = √((s − a)(s − b)(s − c)(s − d)) = {A} m²।",
  "t2.bg":"ब्रह्मगुप्त (628 ई.) ने यह सूत्र दिया; d = 0 रखने पर यह त्रिभुज का हीरोन सूत्र बन जाता है।",
  "t3.bg":"यह तभी लागू है जब चारों कोने एक वृत्त पर हों; अन्य चतुर्भुजों को विकर्ण से बाँटकर दो बार हीरोन लगाइए।",
  "c.noq":"ऐसा चतुर्भुज नहीं बनता",
  "q1.bg":"एक चक्रीय चतुर्भुज की भुजाएँ {a} m, {b} m, {c} m और {d} m हैं। उसका क्षेत्रफल ज्ञात कीजिए।",
  "q3.bg":"एक वर्ग की भुजा {a} m है। ब्रह्मगुप्त सूत्र से उसका क्षेत्रफल जाँचिए।",
  "s3.bg":"s = 2a, इसलिए हर कोष्ठक a है",
  "q4.bg":"भुजाओं {a} m, {b} m, {c} m वाले त्रिभुज के लिए d = 0 लेकर ब्रह्मगुप्त सूत्र लगाइए।"
 },
 te:{
  "name":"హెరాన్ సూత్రం",
  "fsub":"s = (a + b + c) ÷ 2 అర్ధ చుట్టుకొలత; ఎత్తు అవసరం లేదు",
  "idea":"త్రిభుజం మూడు భుజాలు తెలిస్తే, ఎత్తు కొలవకుండానే దాని వైశాల్యం కనుగొనవచ్చు.",
  "p.a":"భుజం a","p.b":"భుజం b","p.c":"భుజం c (భూమి)",
  "ex.park":"🌳 త్రిభుజాకార పార్కు","ex.sail":"⛵ పడవ తెరచాప","ex.plot":"🌾 పొలం స్థలం","ex.gable":"🏠 పైకప్పు త్రిభుజ గోడ",
  "park.w":"త్రిభుజాకార పార్కు","sail.w":"పడవ తెరచాప","plot.w":"పొలం స్థలం","gable.w":"పైకప్పు చివరి త్రిభుజ గోడ",
  "v.per":"చుట్టుకొలత","v.s":"అర్ధ చుట్టుకొలత","v.area":"వైశాల్యం",
  "t1":"ముందు సగం చుట్టుకొలత: s = ({a} + {b} + {c}) ÷ 2 = {s} m.",
  "t2":"తర్వాత s ను మూడు తేడాలతో గుణించండి: A = √({s} × {sa} × {sb} × {sc}) = {A} m².",
  "t2x":"ఇక్కడ s − {k} = {v}: రెండు చిన్న భుజాలు కలిపినా పొడవైన భుజం కంటే ఎక్కువ కావు, కాబట్టి ఈ కొలతలతో త్రిభుజం ఏర్పడదు.",
  "t3.park":"అడగండి: గడ్డి విత్తనం కిలోకు 40 m² కప్పుతుంది. ఈ పార్కుకు ఎంత విత్తనం కావాలి? (సుమారు {kg} కిలోలు)",
  "t3.sail":"పెద్ద తెరచాప ఎక్కువ గాలి పడుతుంది: ఇందులో {A} m² గుడ్డ ఉంది, దాని ఎత్తు కొలవాల్సిన అవసరం రాలేదు.",
  "t3.plot":"సర్వేయర్లు పొలం మూడు భుజాలను టేపుతో కొలిచి ఈ సూత్రం వాడతారు: {A} m² అంటే {ha} హెక్టార్లు.",
  "t3.gable":"ఈ గోడకు రంగు: 1 లీటరు 10 m² కప్పితే, సుమారు {L} లీటర్లు కావాలి.",
  "t3x":"తరగతిని అడగండి: ప్రతి భుజం మిగతా రెండింటి మొత్తం కంటే ఎందుకు చిన్నదిగా ఉండాలి? (త్రిభుజ అసమానత)",
  "t4":"అలెగ్జాండ్రియాకు చెందిన హెరాన్ ఈ నియమాన్ని సుమారు 2000 ఏళ్ల క్రితం రాశాడు. ఇది ప్రతి త్రిభుజానికీ పనిచేస్తుంది: అల్పకోణ, అధికకోణ, లంబకోణ.",
  "q1":"బోర్డుపై: ఒక {w} భుజాలు {a} m, {b} m, {c} m. దాని వైశాల్యం ఎంత?",
  "s1x":"s − {k} = {v} ధనాత్మకం కాదు, కాబట్టి లబ్ధం కూడా ధనాత్మకం కాదు",
  "a1x":"త్రిభుజం ఏర్పడదు: ఈ మూడు భుజాలు కలవవు",
  "q2":"ఒక త్రిభుజాకార స్థలం భుజాలు {a} m, {b} m, {c} m. దాని వైశాల్యం కనుగొనండి.",
  "q3":"హెరాన్ సూత్రంతో {a} cm భుజం గల సమబాహు త్రిభుజ వైశాల్యం కనుగొనండి.",
  "s3c":"సరిచూడండి: (√3 ÷ 4) × {a}² ≈ {A}, అదే జవాబు",
  "q4":"ఒక త్రిభుజాకార పచ్చిక భుజాలు {a} m, {b} m, {c} m. గడ్డి వేయడానికి m² కు {k} ఖర్చు. మొత్తం ఖర్చు ఎంత?",
  "s4b":"ఖర్చు = {A} × {k} = {v}",
  "a4":"మొత్తం ఖర్చు ≈ {v}",
  "c.no":"త్రిభుజం కాదు!","c.area":"వైశాల్యం ≈ {A} m²",
  "p.d":"భుజం d (నాలుగు భుజాల స్థలం)",
  "ex.temple":"🛕 ఆలయ ప్రాంగణం: బ్రహ్మగుప్త సూత్రం",
  "t1.bg":"నాలుగు మూలలు ఒకే వృత్తంపై (చక్రీయ చతుర్భుజం): s = {s} m, బ్రహ్మగుప్త సూత్రం A = √((s − a)(s − b)(s − c)(s − d)) = {A} m² ఇస్తుంది.",
  "t2.bg":"బ్రహ్మగుప్తుడు (క్రీ.శ. 628) ఈ సూత్రం కనుగొన్నాడు; d = 0 అయితే అది త్రిభుజానికి హెరాన్ సూత్రం అవుతుంది.",
  "t3.bg":"నాలుగు మూలలు ఒకే వృత్తంపై ఉంటేనే ఇది పనిచేస్తుంది; ఇతర చతుర్భుజాలను కర్ణం వెంట విభజించి రెండుసార్లు హెరాన్ వాడండి.",
  "c.noq":"అలాంటి చతుర్భుజం లేదు",
  "q1.bg":"ఒక చక్రీయ చతుర్భుజ భుజాలు {a} m, {b} m, {c} m, {d} m. దాని వైశాల్యం కనుక్కోండి.",
  "q3.bg":"ఒక చతురస్ర భుజం {a} m. బ్రహ్మగుప్త సూత్రంతో వైశాల్యం సరిచూడండి.",
  "s3.bg":"s = 2a, కాబట్టి ప్రతి కుండలీకరణం a",
  "q4.bg":"భుజాలు {a} m, {b} m, {c} m ఉన్న త్రిభుజానికి d = 0 తో బ్రహ్మగుప్త సూత్రం వాడండి."
 },
 ta:{
  "name":"ஹீரோன் சூத்திரம்",
  "fsub":"s = (a + b + c) ÷ 2 அரைச்சுற்றளவு; உயரம் தேவையில்லை",
  "idea":"முக்கோணத்தின் மூன்று பக்கங்களும் தெரிந்தால், உயரத்தை அளக்காமலேயே அதன் பரப்பளவைக் காணலாம்.",
  "p.a":"பக்கம் a","p.b":"பக்கம் b","p.c":"பக்கம் c (அடிப்பக்கம்)",
  "ex.park":"🌳 முக்கோண வடிவப் பூங்கா","ex.sail":"⛵ படகின் பாய்","ex.plot":"🌾 விவசாய நிலம்","ex.gable":"🏠 கூரையின் முக்கோணச் சுவர்",
  "park.w":"முக்கோண வடிவப் பூங்கா","sail.w":"படகின் பாய்","plot.w":"விவசாய நிலம்","gable.w":"கூரையின் முக்கோணச் சுவர்",
  "v.per":"சுற்றளவு","v.s":"அரைச்சுற்றளவு","v.area":"பரப்பளவு",
  "t1":"முதலில் பாதிச் சுற்றளவு: s = ({a} + {b} + {c}) ÷ 2 = {s} m.",
  "t2":"பிறகு s-ஐ அதன் மூன்று வேறுபாடுகளால் பெருக்குக: A = √({s} × {sa} × {sb} × {sc}) = {A} m².",
  "t2x":"இங்கு s − {k} = {v}: இரண்டு சிறிய பக்கங்களின் கூடுதல் நீளமான பக்கத்தை விடப் பெரிதல்ல, எனவே இந்த நீளங்களால் முக்கோணம் அமையாது.",
  "t3.park":"கேளுங்கள்: புல் விதை ஒரு கிலோவுக்கு 40 m² பரவும். இந்தப் பூங்காவுக்கு எவ்வளவு விதை? (சுமார் {kg} கிலோ)",
  "t3.sail":"பெரிய பாய் அதிகக் காற்றைப் பிடிக்கும்: இதில் {A} m² துணி உள்ளது; அதன் உயரத்தை அளக்கவே தேவையில்லை.",
  "t3.plot":"நில அளவையாளர்கள் மூன்று பக்கங்களையும் நாடாவால் அளந்து இந்தச் சூத்திரத்தைப் பயன்படுத்துவர்: {A} m² என்பது {ha} ஹெக்டேர்.",
  "t3.gable":"இந்தச் சுவருக்கு வண்ணம்: 1 லிட்டர் 10 m² பூசும் என்றால், சுமார் {L} லிட்டர் தேவை.",
  "t3x":"வகுப்பில் கேளுங்கள்: ஒவ்வொரு பக்கமும் மற்ற இரண்டின் கூடுதலை விட ஏன் சிறியதாக இருக்க வேண்டும்? (முக்கோணச் சமனின்மை)",
  "t4":"அலெக்சாந்திரியாவின் ஹீரோன் சுமார் 2000 ஆண்டுகளுக்கு முன் இதை எழுதினார். குறுங்கோண, விரிகோண, செங்கோண என எல்லா முக்கோணங்களுக்கும் பொருந்தும்.",
  "q1":"பலகையில்: ஒரு {w} பக்கங்கள் {a} m, {b} m, {c} m. அதன் பரப்பளவு என்ன?",
  "s1x":"s − {k} = {v} நேர்மமல்ல, எனவே பெருக்கற்பலனும் நேர்மமல்ல",
  "a1x":"முக்கோணம் அமையாது: இந்த மூன்று பக்கங்களும் சந்திக்க முடியாது",
  "q2":"ஒரு முக்கோண நிலத்தின் பக்கங்கள் {a} m, {b} m, {c} m. அதன் பரப்பளவைக் காண்க.",
  "q3":"ஹீரோன் சூத்திரத்தால் {a} cm பக்கமுள்ள சமபக்க முக்கோணத்தின் பரப்பளவைக் காண்க.",
  "s3c":"சரிபார்ப்பு: (√3 ÷ 4) × {a}² ≈ {A}, அதே விடை",
  "q4":"ஒரு முக்கோணப் புல்வெளியின் பக்கங்கள் {a} m, {b} m, {c} m. புல் பதிக்க ஒரு m²-க்கு {k} செலவு. மொத்தச் செலவு என்ன?",
  "s4b":"செலவு = {A} × {k} = {v}",
  "a4":"மொத்தச் செலவு ≈ {v}",
  "c.no":"முக்கோணம் அல்ல!","c.area":"பரப்பளவு ≈ {A} m²",
  "p.d":"பக்கம் d (நான்கு பக்க நிலம்)",
  "ex.temple":"🛕 கோயில் முற்றம்: பிரம்மகுப்தர் சூத்திரம்",
  "t1.bg":"நான்கு மூலைகளும் ஒரே வட்டத்தில் (வட்ட நாற்கரம்): s = {s} m, பிரம்மகுப்தர் சூத்திரம் A = √((s − a)(s − b)(s − c)(s − d)) = {A} m² தரும்.",
  "t2.bg":"பிரம்மகுப்தர் (கி.பி. 628) இந்தச் சூத்திரத்தைக் கண்டார்; d = 0 எனில் இது முக்கோணத்துக்கான ஹீரோன் சூத்திரம் ஆகும்.",
  "t3.bg":"நான்கு மூலைகளும் ஒரு வட்டத்தில் இருந்தால் மட்டுமே இது பொருந்தும்; மற்ற நாற்கரங்களை மூலைவிட்டத்தால் பிரித்து இருமுறை ஹீரோன் பயன்படுத்துக.",
  "c.noq":"அத்தகைய நாற்கரம் இல்லை",
  "q1.bg":"ஒரு வட்ட நாற்கரத்தின் பக்கங்கள் {a} m, {b} m, {c} m, {d} m. அதன் பரப்பு காண்க.",
  "q3.bg":"ஒரு சதுரத்தின் பக்கம் {a} m. பிரம்மகுப்தர் சூத்திரத்தால் அதன் பரப்பைச் சரிபார்க்க.",
  "s3.bg":"s = 2a, எனவே ஒவ்வோர் அடைப்பும் a",
  "q4.bg":"பக்கங்கள் {a} m, {b} m, {c} m உள்ள முக்கோணத்துக்கு d = 0 கொண்டு பிரம்மகுப்தர் சூத்திரம் பயன்படுத்துக."
 },
 kn:{
  "name":"ಹೆರಾನ್‌ನ ಸೂತ್ರ",
  "fsub":"s = (a + b + c) ÷ 2 ಅರೆ ಸುತ್ತಳತೆ; ಎತ್ತರ ಬೇಕಿಲ್ಲ",
  "idea":"ತ್ರಿಭುಜದ ಮೂರೂ ಬಾಹುಗಳು ಗೊತ್ತಿದ್ದರೆ, ಎತ್ತರ ಅಳೆಯದೆಯೇ ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಬಹುದು.",
  "p.a":"ಬಾಹು a","p.b":"ಬಾಹು b","p.c":"ಬಾಹು c (ಪಾದ)",
  "ex.park":"🌳 ತ್ರಿಕೋನಾಕಾರದ ಉದ್ಯಾನ","ex.sail":"⛵ ದೋಣಿಯ ಹಾಯಿ","ex.plot":"🌾 ಕೃಷಿ ಜಮೀನು","ex.gable":"🏠 ಛಾವಣಿಯ ತ್ರಿಕೋನ ಗೋಡೆ",
  "park.w":"ತ್ರಿಕೋನಾಕಾರದ ಉದ್ಯಾನ","sail.w":"ದೋಣಿಯ ಹಾಯಿ","plot.w":"ಕೃಷಿ ಜಮೀನು","gable.w":"ಛಾವಣಿಯ ತ್ರಿಕೋನ ಗೋಡೆ",
  "v.per":"ಸುತ್ತಳತೆ","v.s":"ಅರೆ ಸುತ್ತಳತೆ","v.area":"ವಿಸ್ತೀರ್ಣ",
  "t1":"ಮೊದಲು ಅರ್ಧ ಸುತ್ತಳತೆ: s = ({a} + {b} + {c}) ÷ 2 = {s} m.",
  "t2":"ನಂತರ s ಅನ್ನು ಅದರ ಮೂರು ವ್ಯತ್ಯಾಸಗಳಿಂದ ಗುಣಿಸಿ: A = √({s} × {sa} × {sb} × {sc}) = {A} m².",
  "t2x":"ಇಲ್ಲಿ s − {k} = {v}: ಎರಡು ಚಿಕ್ಕ ಬಾಹುಗಳು ಸೇರಿದರೂ ಉದ್ದದ ಬಾಹುವಿಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಅಳತೆಗಳಿಂದ ತ್ರಿಭುಜ ಆಗದು.",
  "t3.park":"ಕೇಳಿ: ಹುಲ್ಲಿನ ಬೀಜ ಒಂದು ಕಿಲೋಗೆ 40 m² ಆವರಿಸುತ್ತದೆ. ಈ ಉದ್ಯಾನಕ್ಕೆ ಎಷ್ಟು ಬೀಜ ಬೇಕು? (ಸುಮಾರು {kg} ಕಿಲೋ)",
  "t3.sail":"ದೊಡ್ಡ ಹಾಯಿ ಹೆಚ್ಚು ಗಾಳಿ ಹಿಡಿಯುತ್ತದೆ: ಇದರಲ್ಲಿ {A} m² ಬಟ್ಟೆ ಇದೆ; ಅದರ ಎತ್ತರ ಅಳೆಯುವ ಅಗತ್ಯವೇ ಬರಲಿಲ್ಲ.",
  "t3.plot":"ಭೂಮಾಪಕರು ಜಮೀನಿನ ಮೂರು ಬಾಹುಗಳನ್ನು ಟೇಪಿನಿಂದ ಅಳೆದು ಈ ಸೂತ್ರ ಬಳಸುತ್ತಾರೆ: {A} m² ಅಂದರೆ {ha} ಹೆಕ್ಟೇರ್.",
  "t3.gable":"ಈ ಗೋಡೆಗೆ ಬಣ್ಣ: 1 ಲೀಟರ್ 10 m² ಆವರಿಸಿದರೆ, ಸುಮಾರು {L} ಲೀಟರ್ ಬೇಕು.",
  "t3x":"ತರಗತಿಯನ್ನು ಕೇಳಿ: ಪ್ರತಿ ಬಾಹು ಉಳಿದೆರಡರ ಮೊತ್ತಕ್ಕಿಂತ ಏಕೆ ಚಿಕ್ಕದಿರಬೇಕು? (ತ್ರಿಭುಜ ಅಸಮಾನತೆ)",
  "t4":"ಅಲೆಕ್ಸಾಂಡ್ರಿಯಾದ ಹೆರಾನ್ ಸುಮಾರು 2000 ವರ್ಷಗಳ ಹಿಂದೆ ಈ ನಿಯಮ ಬರೆದನು. ಲಘುಕೋನ, ಅಧಿಕಕೋನ, ಲಂಬಕೋನ ಎಲ್ಲ ತ್ರಿಭುಜಗಳಿಗೂ ಇದು ಅನ್ವಯಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು {w} ಬಾಹುಗಳು {a} m, {b} m, {c} m. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?",
  "s1x":"s − {k} = {v} ಧನಾತ್ಮಕವಲ್ಲ, ಆದ್ದರಿಂದ ಗುಣಲಬ್ಧವೂ ಧನಾತ್ಮಕವಲ್ಲ",
  "a1x":"ತ್ರಿಭುಜ ಆಗದು: ಈ ಮೂರು ಬಾಹುಗಳು ಸೇರಲಾರವು",
  "q2":"ಒಂದು ತ್ರಿಕೋನಾಕಾರದ ಜಮೀನಿನ ಬಾಹುಗಳು {a} m, {b} m, {c} m. ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಹೆರಾನ್‌ನ ಸೂತ್ರದಿಂದ {a} cm ಬಾಹುವಿನ ಸಮಬಾಹು ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3c":"ಪರಿಶೀಲನೆ: (√3 ÷ 4) × {a}² ≈ {A}, ಅದೇ ಉತ್ತರ",
  "q4":"ಒಂದು ತ್ರಿಕೋನಾಕಾರದ ಹುಲ್ಲುಹಾಸಿನ ಬಾಹುಗಳು {a} m, {b} m, {c} m. ಹುಲ್ಲು ಹಾಕಲು ಪ್ರತಿ m² ಗೆ {k} ಖರ್ಚು. ಒಟ್ಟು ಖರ್ಚು ಎಷ್ಟು?",
  "s4b":"ಖರ್ಚು = {A} × {k} = {v}",
  "a4":"ಒಟ್ಟು ಖರ್ಚು ≈ {v}",
  "c.no":"ತ್ರಿಭುಜ ಅಲ್ಲ!","c.area":"ವಿಸ್ತೀರ್ಣ ≈ {A} m²",
  "p.d":"ಬಾಹು d (ನಾಲ್ಕು ಬಾಹುಗಳ ಜಮೀನು)",
  "ex.temple":"🛕 ದೇವಾಲಯದ ಅಂಗಳ: ಬ್ರಹ್ಮಗುಪ್ತ ಸೂತ್ರ",
  "t1.bg":"ನಾಲ್ಕು ಮೂಲೆಗಳು ಒಂದೇ ವೃತ್ತದ ಮೇಲೆ (ಚಕ್ರೀಯ ಚತುರ್ಭುಜ): s = {s} m, ಬ್ರಹ್ಮಗುಪ್ತ ಸೂತ್ರ A = √((s − a)(s − b)(s − c)(s − d)) = {A} m² ಕೊಡುತ್ತದೆ.",
  "t2.bg":"ಬ್ರಹ್ಮಗುಪ್ತ (ಕ್ರಿ.ಶ. 628) ಈ ಸೂತ್ರ ಕಂಡುಹಿಡಿದರು; d = 0 ಆದರೆ ಇದು ತ್ರಿಭುಜದ ಹೆರಾನ್ ಸೂತ್ರವಾಗುತ್ತದೆ.",
  "t3.bg":"ನಾಲ್ಕು ಮೂಲೆಗಳು ಒಂದು ವೃತ್ತದ ಮೇಲಿದ್ದರೆ ಮಾತ್ರ ಇದು ಅನ್ವಯಿಸುತ್ತದೆ; ಇತರ ಚತುರ್ಭುಜಗಳನ್ನು ಕರ್ಣದಿಂದ ವಿಭಾಗಿಸಿ ಎರಡು ಬಾರಿ ಹೆರಾನ್ ಬಳಸಿ.",
  "c.noq":"ಅಂತಹ ಚತುರ್ಭುಜ ಇಲ್ಲ",
  "q1.bg":"ಒಂದು ಚಕ್ರೀಯ ಚತುರ್ಭುಜದ ಬಾಹುಗಳು {a} m, {b} m, {c} m, {d} m. ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3.bg":"ಒಂದು ಚೌಕದ ಬಾಹು {a} m. ಬ್ರಹ್ಮಗುಪ್ತ ಸೂತ್ರದಿಂದ ಅದರ ವಿಸ್ತೀರ್ಣ ಪರಿಶೀಲಿಸಿ.",
  "s3.bg":"s = 2a, ಆದ್ದರಿಂದ ಪ್ರತಿ ಆವರಣ a",
  "q4.bg":"ಬಾಹುಗಳು {a} m, {b} m, {c} m ಇರುವ ತ್ರಿಭುಜಕ್ಕೆ d = 0 ಇಟ್ಟು ಬ್ರಹ್ಮಗುಪ್ತ ಸೂತ್ರ ಬಳಸಿ."
 }
},
kw:{
  en:{law:["brahmagupta","heron's","heron formula","herons formula","semi-perimeter","semiperimeter","three sides","area of a triangle","area of triangle","triangular"],
    bg:["brahmagupta"],ex:{temple:["brahmagupta","cyclic quadrilateral","courtyard","four sides"],park:["park","lawn"],sail:["sail","boat","yacht"],plot:["plot","land","farm","field"],gable:["gable","roof","attic"]},
    param:{a:["side"]},
    hw:["heron's","heron formula","herons formula","semi-perimeter","semiperimeter","three sides","area of a triangle","area of triangle","triangular","sides of a triangle","triangle with sides"]},
  es:{law:["brahmagupta","herón","heron","semiperímetro","tres lados","área de un triángulo","triangular"],
    bg:["brahmagupta"],ex:{temple:["brahmagupta","cuadrilátero cíclico","patio"],park:["parque","césped"],sail:["vela","barco","velero"],plot:["terreno","parcela","finca","campo"],gable:["hastial","tejado","techo"]},
    param:{a:["lado"]},
    hw:["herón","semiperímetro","tres lados","área de un triángulo","triangular","lados de un triángulo"]},
  hi:{law:["ब्रह्मगुप्त","हीरोन","हेरॉन","अर्धपरिमाप","तीन भुजा","त्रिभुजाकार","त्रिकोणीय"],
    bg:["ब्रह्मगुप्त"],ex:{temple:["ब्रह्मगुप्त","चक्रीय चतुर्भुज","आँगन"],park:["पार्क","बगीचा","लॉन"],sail:["पाल","नाव"],plot:["खेत","भूखंड","ज़मीन","जमीन"],gable:["छत"]},
    param:{a:["भुजा"]},
    hw:["हीरोन","हेरॉन","अर्धपरिमाप","तीन भुजा","त्रिभुजाकार","त्रिकोणीय"]},
  te:{law:["బ్రహ్మగుప్త","హెరాన్","అర్ధ చుట్టుకొలత","మూడు భుజాల","మూడు భుజాలు","త్రిభుజాకార"],
    bg:["బ్రహ్మగుప్త"],ex:{temple:["బ్రహ్మగుప్త","చక్రీయ చతుర్భుజ","ప్రాంగణ"],park:["పార్కు","పార్క్","పచ్చిక"],sail:["తెరచాప","పడవ"],plot:["పొలం","స్థలం","భూమి"],gable:["పైకప్పు"]},
    param:{a:["భుజం"]},
    hw:["హెరాన్","అర్ధ చుట్టుకొలత","మూడు భుజాల","మూడు భుజాలు","త్రిభుజాకార"]},
  ta:{law:["பிரம்மகுப்த","ஹீரோன்","அரைச்சுற்றளவு","மூன்று பக்க","முக்கோண வடிவ"],
    bg:["பிரம்மகுப்த"],ex:{temple:["பிரம்மகுப்த","வட்ட நாற்கர","முற்றம்"],park:["பூங்கா","புல்வெளி"],sail:["பாய்","படகு"],plot:["நிலம்","வயல்"],gable:["கூரை"]},
    param:{a:["பக்கம்"]},
    hw:["ஹீரோன்","அரைச்சுற்றளவு","மூன்று பக்க","முக்கோண வடிவ","முக்கோணச் சுவர்"]},
  kn:{law:["ಬ್ರಹ್ಮಗುಪ್ತ","ಹೆರಾನ್","ಅರೆ ಸುತ್ತಳತೆ","ಮೂರು ಬಾಹು","ತ್ರಿಕೋನಾಕಾರ"],
    bg:["ಬ್ರಹ್ಮಗುಪ್ತ"],ex:{temple:["ಬ್ರಹ್ಮಗುಪ್ತ","ಚಕ್ರೀಯ ಚತುರ್ಭುಜ","ಅಂಗಳ"],park:["ಉದ್ಯಾನ","ಪಾರ್ಕ್","ಹುಲ್ಲುಹಾಸು"],sail:["ಹಾಯಿ","ದೋಣಿ"],plot:["ಜಮೀನು","ಹೊಲ","ಭೂಮಿ"],gable:["ಛಾವಣಿ"]},
    param:{a:["ಬಾಹು"]},
    hw:["ಹೆರಾನ್","ಅರೆ ಸುತ್ತಳತೆ","ಮೂರು ಬಾಹು","ತ್ರಿಕೋನಾಕಾರ"]}
}
});
})(window.TB);
