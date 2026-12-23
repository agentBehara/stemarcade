// Straight Lines: Angle Between Lines & Distance from a Point — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='linedist', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const num=(v,d)=>isFinite(+v)&&v!==''&&v!=null?+v:d;
const sg=v=>v<0?'−'+fmt(-v):fmt(v);                 // "−3" with a true minus sign
const fp=v=>v<0?'('+sg(v)+')':fmt(v);               // a factor in brackets when negative
const eq=(a,b,c)=>{ let o=''; const add=(v,s)=>{ if(Math.abs(v)<1e-12) return; const m=Math.abs(v), body=(s&&Math.abs(m-1)<1e-12)?s:fmt(m)+s; o+=o?(v<0?' − ':' + ')+body:(v<0?'−':'')+body; };
  add(a,'x'); add(b,'y'); add(c,''); return (o||'0')+' = 0'; };
const pt=(x,y)=>fmt(Math.abs(x)<1e-9?0:x)+', '+fmt(Math.abs(y)<1e-9?0:y);
const ICON={house:'🏠',rail:'🚦',roads:'🏪',laser:'🔦'};
const S={min:-10,max:10,step:0.5}, SC={min:-60,max:60,step:0.5}, SP={min:-30,max:30,step:0.5};
TB.topic({
id:ID, subj:'math', ord:105, short:"d = |ax₀ + by₀ + c| ÷ √(a² + b²)",
hint:[],
// a distance / angle / parallel word with a 2-variable linear equation (no z, no plane) beats Coordinate Geometry's point boost,
// Linear Equations in Two Variables and 3D Lines & Planes; or a named term (perpendicular distance, angle between two lines …)
route:[{re:'^(?!.*(\\bz\\b|\\dz\\b|plane|plano|समतल|తలం|தளம்|ಸಮತಲ|\\b3d\\b))(?=.*(perpendic|distan|shortest|angle|ángulo|parallel|paralel|square-on|लंब|दूरी|कोण|समांतर|లంబ|దూర|కోణ|సమాంతర|செங்குத்து|தூர|கோண|இணை|ಲಂಬ|ದೂರ|ಕೋನ|ಸಮಾಂತರ))(?=.*([xy]\\s*[-+−]\\s*\\d*\\.?\\d*\\s*[xy]\\s*[-+−=]|\\by\\s*=\\s*[-−]?\\d*\\.?\\d*\\s*x\\b))',kw:'ldw',s:30}],
formula:'d = |ax₀ + by₀ + c| ÷ √(a² + b²) · tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)| · d∥ = |c₁ − c₂| ÷ √(a² + b²)',
params:{ a1:Object.assign({l:'p.a1',u:''},S), b1:Object.assign({l:'p.b1',u:''},S), c1:Object.assign({l:'p.c1',u:''},SC),
         a2:Object.assign({l:'p.a2',u:''},S), b2:Object.assign({l:'p.b2',u:''},S), c2:Object.assign({l:'p.c2',u:''},SC),
         x0:Object.assign({l:'p.x0',u:''},SP), y0:Object.assign({l:'p.y0',u:''},SP) },
examples:[
  {id:'house',set:{a1:3,b1:4,c1:-12,a2:1,b2:-1,c2:4,x0:8,y0:6}},
  {id:'rail',set:{a1:1,b1:-2,c1:4,a2:1,b2:-2,c2:-6,x0:2,y0:6}},
  {id:'roads',set:{a1:3,b1:-1,c1:0,a2:1,b2:-2,c2:4,x0:6,y0:2}},
  {id:'laser',set:{a1:1,b1:1,c1:-10,a2:1,b2:-1,c2:0,x0:1,y0:2}}
],
calc(p){ const a1=num(p.a1,3), b1=num(p.b1,4), c1=num(p.c1,0), a2=num(p.a2,1), b2=num(p.b2,-1), c2=num(p.c2,0), x0=num(p.x0,0), y0=num(p.y0,0);
  const n1=Math.hypot(a1,b1), n2=Math.hypot(a2,b2), ok=n1>1e-9&&n2>1e-9, v=a1*x0+b1*y0+c1;
  const d=n1>1e-9?Math.abs(v)/n1:NaN, F=n1>1e-9?[x0-a1*v/(n1*n1),y0-b1*v/(n1*n1)]:[NaN,NaN];
  const cr=a1*b2-a2*b1, par=ok&&Math.abs(cr)<1e-9*n1*n2;
  const th=ok?Math.acos(clamp(Math.abs(a1*a2+b1*b2)/(n1*n2),0,1))/RAD:NaN;
  let gap=NaN, I=[NaN,NaN]; if(par){ const k=(a1*a2+b1*b2)/(n1*n1); gap=Math.abs(c1-c2/k)/n1; } else if(ok) I=[(b1*c2-b2*c1)/cr,(c1*a2-c2*a1)/cr];
  const m1=Math.abs(b1)>1e-12?-a1/b1:Infinity, m2=Math.abs(b2)>1e-12?-a2/b2:Infinity;
  const perp=ok&&Math.abs(a1*a2+b1*b2)<1e-9*n1*n2;
  return {a1,b1,c1,a2,b2,c2,x0,y0,n1,n2,ok,v,d,F,par,perp,same:par&&gap<1e-9,gap,th:par?0:th,I,m1,m2}; },
vals(p,r,ex){ const rows=[['L₁',eq(r.a1,r.b1,r.c1)],['L₂',eq(r.a2,r.b2,r.c2)],['P','('+pt(r.x0,r.y0)+')']];
  if(!r.ok) return rows.concat([[tx('v.d'),tx('bad')]]);
  rows.push([tx('v.d'),fmt(r.d)+' m'],[tx('v.foot'),'('+pt(r.F[0],r.F[1])+')'],[tx('v.ang'),fmt(r.th)+'°']);
  rows.push(r.same?[tx('v.gap'),tx('v.same')]:r.par?[tx('v.gap'),fmt(r.gap)+' m']:[tx('v.int'),'('+pt(r.I[0],r.I[1])+')']);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], L1=eq(r.a1,r.b1,r.c1), L2=eq(r.a2,r.b2,r.c2), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and equations are filled in with {placeholders}.
  out.push(['house','rail','roads','laser'].includes(ex.id)?S('ex.'+ex.id,{P:pt(r.x0,r.y0),L1,L2}):undefined);
  if(!r.ok){ out.push(S('bad')); return out; }
  out.push(S('idea'));
  out.push(S('calc',{a:fp(r.a1),x:fp(r.x0),b:fp(r.b1),y:fp(r.y0),c:fp(r.c1),v:fmt(Math.abs(r.v)),n:fmt(r.n1),d:fmt(r.d),F:pt(r.F[0],r.F[1])}));
  out.push(r.same?S('same'):r.par?S('par',{gap:fmt(r.gap)}):S('cross'+(ex.id==='house'||ex.id==='laser'?'B':'')+(r.perp?'R':''),{I:pt(r.I[0],r.I[1]).replace(/-/g,'−'),th:fmt(r.th)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const u='m';
  if(!r.ok) return [tx('bad'),tx('t2',{f:'—'}),tx('t3.rail'),tx('t4s')];
  const o={p:pt(r.x0,r.y0),a:fp(r.a1),b:fp(r.b1),x:fp(r.x0),y:fp(r.y0),c:fp(r.c1),v:fmt(Math.abs(r.v)),n:fmt(r.n1),d:fmt(r.d),u,f:pt(r.F[0],r.F[1]),
    m1:isFinite(r.m1)?sg(r.m1):'—',m2:isFinite(r.m2)?sg(r.m2):'—',th:fmt(r.th),i:pt(r.I[0],r.I[1]),g:fmt(r.gap)};
  const fin=isFinite(r.m1)&&isFinite(r.m2); o.pr=fin?sg(+(r.m1*r.m2).toFixed(4)):'—';
  const t5=r.par?(fin?tx('t5par',o):tx('t5parv')):r.perp?(fin?tx('t5perp',o):tx('t5perpv')):tx('t5no',o);
  return [tx('t1',o),tx('t2',o),tx('t3.'+(ICON[ex.id]?ex.id:'house'),o),r.same?tx('t4s'):r.par?tx('t4p',o):tx('t4',o),t5]; },
draw(c,W,H,p,r,t,ex){
  const id=ICON[ex.id]?ex.id:'house', fin=t>=999, k=fin?1:clamp((t%7)/2.5,0,1);
  sky(c,W,H); c.save();
  const PL=30, PR=570, PT=56, PB=526, P=[r.x0,r.y0];
  const pts=[P]; if(isFinite(r.F[0])) pts.push(r.F);
  const proj=(a,b,cc,x,y)=>{ const n2=a*a+b*b; if(n2<1e-18) return null; const w=(a*x+b*y+cc)/n2; return [x-a*w,y-b*w]; };
  const F2=r.par?proj(r.a2,r.b2,r.c2,r.F[0],r.F[1]):null; if(F2) pts.push(F2);
  if(!r.par&&isFinite(r.I[0])&&Math.hypot(r.I[0]-P[0],r.I[1]-P[1])<70) pts.push(r.I);
  let x0=Math.min(...pts.map(q=>q[0])), x1=Math.max(...pts.map(q=>q[0])), y0=Math.min(...pts.map(q=>q[1])), y1=Math.max(...pts.map(q=>q[1]));
  const cx=(x0+x1)/2, cy=(y0+y1)/2, span=Math.max(x1-x0,y1-y0,6)*1.4, s=(PB-PT)/span, sx=(PL+PR)/2, sy=(PT+PB)/2;
  const X=x=>sx+(x-cx)*s, Y=y=>sy-(y-cy)*s;
  c.beginPath(); c.rect(PL,PT,PR-PL,PB-PT); c.clip();
  // grid and axes
  const nice=v=>{ const q=Math.pow(10,Math.floor(Math.log10(v))), m=v/q; return (m<=1?1:m<=2?2:m<=5?5:10)*q; }, st=nice(span/8);
  const wx0=cx-(sx-PL)/s, wx1=cx+(PR-sx)/s, wy0=cy-(PB-sy)/s, wy1=cy+(sy-PT)/s;
  c.strokeStyle=THEME.grid.replace('0.06','0.13'); c.lineWidth=1; c.beginPath();
  for(let g=Math.ceil(wx0/st)*st; g<=wx1; g+=st){ c.moveTo(X(g),PT); c.lineTo(X(g),PB); } for(let g=Math.ceil(wy0/st)*st; g<=wy1; g+=st){ c.moveTo(PL,Y(g)); c.lineTo(PR,Y(g)); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); if(wx0<0&&wx1>0){ c.moveTo(X(0),PT); c.lineTo(X(0),PB); } if(wy0<0&&wy1>0){ c.moveTo(PL,Y(0)); c.lineTo(PR,Y(0)); } c.stroke();
  // the two lines, dressed for the example
  const seg=(a,b,cc)=>{ const n=Math.hypot(a,b); if(n<1e-9) return null; const Q=proj(a,b,cc,cx,cy), dx=-b/n, dy=a/n, L=span*2; return [X(Q[0]-dx*L),Y(Q[1]-dy*L),X(Q[0]+dx*L),Y(Q[1]+dy*L)]; };
  const stroke=(S,col,w,dash,off)=>{ if(!S) return; c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash||[]); c.lineDashOffset=off||0; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(S[2],S[3]); c.stroke(); c.setLineDash([]); };
  const S1=seg(r.a1,r.b1,r.c1), S2=seg(r.a2,r.b2,r.c2), mv=fin?0:-t*30;
  [[S1,1],[S2,2]].forEach(([Sg,i])=>{ if(!Sg) return;
    if(id==='house'||id==='roads'){ stroke(Sg,i===1||id==='roads'?'#78909c':'#90a4ae',i===1?26:18); stroke(Sg,'rgba(255,255,255,0.8)',2,[14,12],mv); }
    else if(id==='rail'){ const L=Math.hypot(Sg[2]-Sg[0],Sg[3]-Sg[1]), ux=(Sg[2]-Sg[0])/L, uy=(Sg[3]-Sg[1])/L, nx=-uy, ny=ux;
      c.strokeStyle='#8d6e63'; c.lineWidth=5; c.beginPath(); for(let q=0;q<L;q+=16){ const x=Sg[0]+ux*q, y=Sg[1]+uy*q; if(x<PL-20||x>PR+20||y<PT-20||y>PB+20) continue; c.moveTo(x-nx*11,y-ny*11); c.lineTo(x+nx*11,y+ny*11); } c.stroke();
      [-6,6].forEach(o=>stroke([Sg[0]+nx*o,Sg[1]+ny*o,Sg[2]+nx*o,Sg[3]+ny*o],'#b0bec5',2.5)); }
    else { stroke(Sg,i===1?'#8d6e63':'#a1887f',i===1?16:10); stroke(Sg,'rgba(0,0,0,0.25)',16,[3,9]); } });
  // the perpendicular from P to its foot F on L₁ (a footpath, a laser beam …)
  if(r.ok){ const Fx=X(r.F[0]), Fy=Y(r.F[1]), Px=X(P[0]), Py=Y(P[1]), ex2=Px+(Fx-Px)*k, ey2=Py+(Fy-Py)*k;
    if(id==='laser'){ c.strokeStyle='#ff1744'; c.lineWidth=4; c.shadowColor='#ff1744'; c.shadowBlur=12; c.beginPath(); c.moveTo(Px,Py); c.lineTo(ex2,ey2); c.stroke(); c.shadowBlur=0; }
    else { c.strokeStyle=THEME.good; c.lineWidth=4; c.setLineDash([10,7]); c.beginPath(); c.moveTo(Px,Py); c.lineTo(ex2,ey2); c.stroke(); c.setLineDash([]); }
    if(k>=1&&r.d*s>14){ const ux=(Px-Fx)/(r.d*s), uy=(Py-Fy)/(r.d*s), m=Math.hypot(r.a1,r.b1), wx=-r.b1/m, wy=r.a1/m, q=12;
      c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(Fx+ux*q,Fy+uy*q); c.lineTo(Fx+ux*q+wx*q,Fy+uy*q-wy*q); c.lineTo(Fx+wx*q,Fy-wy*q); c.stroke(); }
    c.fillStyle=id==='laser'?'#ff1744':THEME.good; c.beginPath(); c.arc(Fx,Fy,k>=1?7:4,0,7); c.fill();
    // the angle where the lines meet, or the gap between parallel lines
    if(r.par&&F2&&!r.same){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(Fx,Fy); c.lineTo(Fx+(X(F2[0])-Fx)*k,Fy+(Y(F2[1])-Fy)*k); c.stroke(); }
    else if(!r.par&&isFinite(r.I[0])){ const Ix=X(r.I[0]), Iy=Y(r.I[1]);
      if(Ix>PL&&Ix<PR&&Iy>PT&&Iy<PB){ let A1=Math.atan2(-r.a1,-r.b1), A2=Math.atan2(-r.a2,-r.b2); let dA=A2-A1; while(dA>Math.PI/2) dA-=Math.PI; while(dA<-Math.PI/2) dA+=Math.PI;
        c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.arc(Ix,Iy,34,-A1,-(A1+dA*k),dA>0); c.stroke(); c.fillStyle=THEME.force; c.beginPath(); c.arc(Ix,Iy,5,0,7); c.fill(); } } }
  c.restore(); c.save();
  // labels (kept inside the scene)
  const inX=x=>clamp(x,PL+40,PR-40), inY=y=>clamp(y,PT+16,PB-16);
  const lab=(Sg,f,txt,col)=>{ if(Sg) label(c,txt,inX(Sg[0]+(Sg[2]-Sg[0])*f),inY(Sg[1]+(Sg[3]-Sg[1])*f),col,14); };
  const vis=Sg=>{ if(!Sg) return 0.5; for(let f=0.3;f<=0.7;f+=0.02){ const x=Sg[0]+(Sg[2]-Sg[0])*f, y=Sg[1]+(Sg[3]-Sg[1])*f; if(x>PL+40&&x<PR-40&&y>PT+20&&y<PB-20) return f; } return 0.5; };
  lab(S1,vis(S1)+0.04,'L₁',THEME.ink); lab(S2,Math.min(0.72,vis(S2)+0.12),'L₂',THEME.muted);
  const Px=X(P[0]), Py=Y(P[1]);
  c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ICON[id],inX(Px),inY(Py-4));
  label(c,'P('+pt(r.x0,r.y0)+')',inX(Px),inY(Py-34),THEME.ink,14);
  if(r.ok){ const Fx=X(r.F[0]), Fy=Y(r.F[1]);
    label(c,'d = '+fmt(r.d)+' m',inX((Px+Fx)/2+24),inY((Py+Fy)/2),id==='laser'?'#ff5252':THEME.good,15);
    if(k>=1) label(c,'F('+pt(r.F[0],r.F[1])+')',inX(Fx),inY(Fy+28),THEME.muted,13);
    if(r.par&&F2&&!r.same) label(c,tx('c.gap')+' = '+fmt(r.gap)+' m',inX((Fx+X(F2[0]))/2),inY((Fy+Y(F2[1]))/2-22),THEME.gold,15);
    else if(!r.par&&isFinite(r.I[0])){ const Ix=X(r.I[0]), Iy=Y(r.I[1]); if(Ix>PL&&Ix<PR&&Iy>PT&&Iy<PB) label(c,'θ = '+fmt(r.th)+'°',inX(Ix+56),inY(Iy-30),THEME.force,15); } }
  const lines=['L₁: '+eq(r.a1,r.b1,r.c1),'L₂: '+eq(r.a2,r.b2,r.c2)];
  if(r.ok){ lines.push('d = |'+fp(r.a1)+'·'+fp(r.x0)+' + '+fp(r.b1)+'·'+fp(r.y0)+' + '+fp(r.c1)+'|','   ÷ √('+fp(r.a1)+'² + '+fp(r.b1)+'²) = '+fmt(r.d)+' m');
    lines.push(r.same?'L₁ = L₂':r.par?'L₁ ∥ L₂: '+fmt(r.gap)+' m':r.perp?'θ = 90°  (L₁ ⊥ L₂, m₁m₂ = −1)':'θ = '+fmt(r.th)+'°'); }
  readout(c,lines,590,60);
  label(c,exName(this,ex),300,26,THEME.ink,16);
  c.restore();
},
problems(p,r,ex){
  let cur;
  if(!r.ok) cur={steps:['a² + b² = 0',tx('bad')],ans:'—'};
  else { const st=['d = |a₁x₀ + b₁y₀ + c₁| ÷ √(a₁² + b₁²)',`= |${fmt(r.v)}| ÷ ${fmt(r.n1)} = ${fmt(r.d)} m`];
    if(r.par) st.push(`a₁b₂ − a₂b₁ = 0  ⇒  L₁ ∥ L₂,  ${tx('v.gap')} = ${fmt(r.gap)} m`);
    else st.push(`cos θ = |${fmt(r.a1*r.a2+r.b1*r.b2)}| ÷ (${fmt(r.n1)} × ${fmt(r.n2)})  ⇒  θ = ${fmt(r.th)}°`);
    cur={steps:st,ans:'d = '+fmt(r.d)+' m; '+(r.par?tx('v.gap')+' = '+fmt(r.gap)+' m':'θ = '+fmt(r.th)+'°')}; }
  cur.from=true; cur.q=tx('q1',{p:pt(r.x0,r.y0),e1:eq(r.a1,r.b1,r.c1),e2:eq(r.a2,r.b2,r.c2)});
  // 2: point to line, a Pythagorean normal so √(a² + b²) is whole
  const [a,b,n]=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[6,8,10],[3,-4,5],[5,-12,13]]), x2=rint(-6,9), y2=rint(-6,9), c2=rint(-30,30), v2=a*x2+b*y2+c2;
  const q2={q:tx('q2',{p:pt(x2,y2),e:eq(a,b,c2)}),steps:['d = |ax₀ + by₀ + c| ÷ √(a² + b²)',`= |${fp(a)}·${fp(x2)} + ${fp(b)}·${fp(y2)} + ${fp(c2)}| ÷ √(${a*a+b*b}) = ${Math.abs(v2)} ÷ ${n}`],ans:fmt(Math.abs(v2)/n)+' m'};
  // 3: parallel lines, the second one possibly scaled
  const [a3,b3,n3]=pick([[3,4,5],[5,12,13],[4,-3,5],[8,6,10],[1,1,Math.SQRT2]]), k3=pick([1,2,3]), c31=rint(-20,10), c32=c31+pick([5,10,15,20,-10,-5]);
  const q3={q:tx('q3',{e1:eq(a3,b3,c31),e2:eq(k3*a3,k3*b3,k3*c32)}),steps:[k3===1?tx('s3b'):tx('s3a',{k:k3})+'  ⇒  '+eq(a3,b3,c32),`d = |${fp(c31)} − ${fp(c32)}| ÷ √(${a3*a3+b3*b3}) = ${Math.abs(c31-c32)} ÷ ${fmt(n3)}`],ans:fmt(Math.abs(c31-c32)/n3)+' m'};
  // 4: angle between two roads from their slopes
  const [m1,m2]=pick([[3,0.5],[2,-3],[3,-2],[2,-0.5],[0.5,-3],[1,2],[1,3],[4,-0.25],[1,-1],[2,1]]), c41=rint(1,9), c42=rint(1,9), den=1+m1*m2;
  const th=Math.abs(den)<1e-12?90:Math.atan(Math.abs((m1-m2)/den))/RAD;
  let q4={q:tx('q4',{m1:sg(m1),m2:sg(m2),c1:c41,c2:c42}),steps:['tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|',Math.abs(den)<1e-12?tx('s4c'):`= |(${sg(m1)} − ${fp(m2)}) ÷ (1 + ${fp(m1)}·${fp(m2)})| = ${fmt(Math.abs((m1-m2)/den))}`],ans:'θ = '+fmt(th)+'°'};
  // or: the line through a point parallel / perpendicular to a given line (m∥ = m, m⊥ = −1 ÷ m)
  if(pick([0,1])){ const [a5,b5]=pick([[1,-2],[2,-1],[1,2],[3,-1],[1,-3],[2,1],[1,1],[1,-1]]), c5=rint(-9,9), x5=rint(-4,6), y5=rint(-4,6), per=pick([0,1]);
    const A=per?b5:a5, B=per?-a5:b5, C=-(A*x5+B*y5), m5=-a5/b5, mm=per?-1/m5:m5;
    q4={q:tx(per?'q5p':'q5a',{e:eq(a5,b5,c5),p:pt(x5,y5)}),steps:[`m = −a ÷ b = ${sg(+m5.toFixed(4))}`,per?`m⊥ = −1 ÷ m = ${sg(+mm.toFixed(4))}   (m × m⊥ = −1)`:`m∥ = m = ${sg(+mm.toFixed(4))}`,`y − ${fp(y5)} = ${fp(+mm.toFixed(4))}(x − ${fp(x5)})  ⇒  ${eq(A<0?-A:A,A<0?-B:B,A<0?-C:C)}`],ans:eq(A<0?-A:A,A<0?-B:B,A<0?-C:C)}; }
  return [cur,q2,q3,q4]; },
// "3x + 4y − 12 = 0", "y = 2x + 1" → L₁ then L₂; "(8, 6)" → P
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-').replace(/[×·]/g,'*'), s=raw.replace(/[a-z]{2,}/g,m=>';'.repeat(m.length));
  const OK=/[0-9.xy+\-* ]/, used=[], E=[]; let from=0;
  // the terms of one side; a term with no + or − in front starts a new expression ("… + 1 y y = −x" in Spanish: "y" means "and")
  const terms=t=>{ const out=[]; const re=/([+\-])?\s*(\d+(?:\.\d+)?|\.\d+)?(?:\s*\*\s*)?([xy])?/g; let m;
    while((m=re.exec(t))){ if(!m[0]){ re.lastIndex++; continue; } if(m[2]==null&&!m[3]) continue; out.push({op:m[1]||'',v:(m[1]==='-'?-1:1)*(m[2]==null?1:+m[2]),x:m[3]||'c'}); } return out; };
  const sum=l=>{ const o={x:0,y:0,c:0}; l.forEach(k=>{ o[k.x]+=k.v; }); return o; };
  for(let i=0;i<s.length&&E.length<2;i++){ if(s[i]!=='=') continue; let l=i, r2=i; while(l>from&&OK.test(s[l-1])) l--; while(r2<s.length-1&&OK.test(s[r2+1])) r2++;
    let Lt=terms(s.slice(l,i)); const Rt=terms(s.slice(i+1,r2+1)); if(!Lt.length||!Rt.length) continue;
    let st=0; Lt.forEach((k,j)=>{ if(j&&!k.op) st=j; }); Lt=Lt.slice(st); let en=Rt.length; Rt.some((k,j)=>{ if(j&&!k.op){ en=j; return true; } return false; });
    const Lh=sum(Lt), Rh=sum(Rt.slice(0,en)); let a=Lh.x-Rh.x, b=Lh.y-Rh.y, cc=Lh.c-Rh.c; if(Math.abs(a)<1e-12&&Math.abs(b)<1e-12) continue;
    if(a<0||(a===0&&b<0)){ a=-a; b=-b; cc=-cc; } E.push([a,b,cc]); used.push([l,r2]); from=i+1; }
  E.forEach((e,j)=>{ const n=j+1; setP('a'+n,e[0],null); setP('b'+n,e[1],null); setP('c'+n,e[2],'L'+(n===1?'₁':'₂')+': '+eq(e[0],e[1],e[2])); });
  const m=raw.match(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/);
  if(m){ setP('x0',+m[1],null); setP('y0',+m[2],'P('+m[1]+', '+m[2]+')'); used.push([m.index,m.index+m[0].length]); }
  nums.forEach(n=>{ if(used.some(([a,b])=>n.at>=a-1&&n.at<=b)) n.kind='used'; }); },
tests:[
  ["en","shortest path from a house at (8, 6) to the road 3x + 4y − 12 = 0","house",{"x0":8,"y0":6,"a1":3,"b1":4,"c1":-12}],
  ["en","parallel railway tracks x − 2y + 4 = 0 and x − 2y − 6 = 0: gap between them","rail",{"a1":1,"b1":-2,"c1":4,"a2":1,"b2":-2,"c2":-6}],
  ["en","road intersection: angle between the lines y = 3x and y = 0.5x + 2","roads",{"a1":3,"b1":-1,"c1":0,"a2":0.5,"b2":-1,"c2":2}],
  ["en","laser pointer at (1, 2) aimed square-on at the wall x + y − 10 = 0: perpendicular distance","laser",{"x0":1,"y0":2,"a1":1,"b1":1,"c1":-10}],
  ["es","distancia perpendicular de la casa en (8, 6) a la carretera 3x + 4y − 12 = 0","house",{"x0":8,"y0":6,"a1":3,"b1":4,"c1":-12}],
  ["es","ángulo entre dos rectas en un cruce de calles: y = 2x + 1 y y = −x + 4","roads",{"a1":2,"b1":-1,"c1":1,"a2":1,"b2":1,"c2":-4}],
  ["hi","घर (2, 3) से सड़क तक: रेखा 4x + 3y − 5 = 0, लंबवत दूरी","house",{"x0":2,"y0":3,"a1":4,"b1":3,"c1":-5}],
  ["te","సమాంతర రైలు పట్టాలు 3x + 4y + 5 = 0, 3x + 4y − 15 = 0 మధ్య దూరం","rail",{"a1":3,"b1":4,"c1":5,"a2":3,"b2":4,"c2":-15}],
  ["ta","சாலைச் சந்திப்பு: y = 2x + 1, y = −x + 4 கோடுகளுக்கு இடையிலான கோணம்","roads",{"a1":2,"b1":-1,"c1":1,"a2":1,"b2":1,"c2":-4}],
  ["kn","ಲೇಸರ್ (0, 0) ಇಂದ ಗೋಡೆ x − y + 6 = 0 ಗೆ ಲಂಬ ದೂರ","laser",{"x0":0,"y0":0,"a1":1,"b1":-1,"c1":6}]
],
i18n:{
 en:{
   "sw.ex.house":"A house stands at P({P}) and a straight road follows {L1} (units in m).","sw.ex.rail":"Two railway tracks follow {L1} and {L2}.","sw.ex.roads":"Two roads cross: {L1} and {L2}.","sw.ex.laser":"A laser at P({P}) points square-on at a wall along {L1}.","sw.bad":"But a and b cannot both be 0: that is not a line. Change them to draw a line again.","sw.idea":"The <b>shortest</b> way from a point to a line meets it at a right angle (90°). Its length: plug the point into the line's rule, take the size, and divide by √(a² + b²).","sw.calc":"|{a} × {x} + {b} × {y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = <b>{d} m</b>, meeting the line at F({F}).","sw.same":"The two lines are the same line.","sw.par":"The two lines are <b>parallel</b>: they never meet and stay <b>{gap} m</b> apart everywhere.","sw.cross":"The two lines cross at ({I}) at an angle of <b>{th}°</b>.","sw.crossR":"The two lines cross at ({I}) at an angle of <b>{th}°</b> (a right angle).","sw.crossB":"The two lines on the board (L₁ and L₂) cross at ({I}) at an angle of <b>{th}°</b>.","sw.crossBR":"The two lines on the board (L₁ and L₂) cross at ({I}) at an angle of <b>{th}°</b> (a right angle).","sw.try":"Try it: move P and watch the green distance line stay at 90° to the road.",
  "name":"Straight Lines: Angle Between Lines & Distance from a Point",
  "fsub":"for L: ax + by + c = 0, the distance from P(x₀, y₀) is |ax₀ + by₀ + c| ÷ √(a² + b²); lines with slopes m₁ and m₂ meet at an angle θ with tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|",
  "idea":"The shortest way from a point to a line is the perpendicular, and its length comes straight from the line's equation. Two lines either meet at an angle fixed by their slopes, or they are parallel and stay the same distance apart.",
  "p.a1":"L₁: a₁","p.b1":"L₁: b₁","p.c1":"L₁: c₁","p.a2":"L₂: a₂","p.b2":"L₂: b₂","p.c2":"L₂: c₂","p.x0":"P: x₀","p.y0":"P: y₀",
  "ex.house":"🏠 Shortest path from a house to a road","ex.rail":"🚆 Gap between parallel railway tracks","ex.roads":"🚦 Angle where two roads cross","ex.laser":"🔦 Laser pointed square-on at a wall",
  "v.d":"distance from P to L₁","v.foot":"foot of the perpendicular F","v.ang":"angle between L₁ and L₂","v.int":"meeting point","v.gap":"gap between L₁ and L₂","v.same":"0 (the same line)",
  "bad":"a and b cannot both be 0: that is not a line.",
  "t1":"The distance from P({p}) to L₁ is |{a}·{x} + {b}·{y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = {d} {u}.",
  "t2":"Why: the shortest path meets L₁ at 90°, at the foot F({f}). Any other path to the line is the slanted side of a right triangle, so it is longer.",
  "t3.house":"Ask: where should the footpath from the house meet the road so that it is shortest? (At F({f}): {d} {u} of path.)",
  "t3.rail":"Ask: why are railway tracks laid parallel? (Parallel lines ax + by + c₁ = 0 and ax + by + c₂ = 0 stay |c₁ − c₂| ÷ √(a² + b²) apart everywhere.)",
  "t3.roads":"Ask: at what angle do the roads cross? With slopes m₁ = {m1} and m₂ = {m2}, tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|, so θ = {th}°.",
  "t3.laser":"Ask: the laser must hit the wall square-on, at 90°. Where does the spot land? (At F({f}), {d} {u} from the laser.)",
  "t4":"L₁ and L₂ meet at ({i}) at an angle of {th}°: cos θ = |a₁a₂ + b₁b₂| ÷ (√(a₁² + b₁²) × √(a₂² + b₂²)).",
  "t4p":"L₁ and L₂ are parallel (a₁b₂ = a₂b₁): they never meet, and the gap between them is {g} {u} everywhere.",
  "t4s":"L₁ and L₂ are the same line: every point of one lies on the other.",
  "q1":"On the board: find the distance from P({p}) to L₁: {e1}, and how L₁ meets L₂: {e2}.",
  "q2":"A house is at ({p}) and a straight road is {e} (in m). How long is the shortest footpath to the road?",
  "q3":"Two parallel railway tracks are {e1} and {e2} (in m). Find the gap between them.",
  "s3a":"Make the x and y terms match: divide L₂ by {k}","s3b":"The x and y terms already match.",
  "q4":"Two straight roads are y = {m1}x + {c1} and y = {m2}x + {c2}. Find the acute angle at which they cross.",
  "s4c":"1 + m₁m₂ = 0, so the roads are perpendicular: θ = 90°.",
  "c.gap":"gap",
  "t5par":"Parallel test: m₁ = m₂ = {m1}, so L₁ ∥ L₂: equal slopes (a₁b₂ = a₂b₁).","t5parv":"Both lines are vertical (no slope), so they are parallel.","t5perp":"Perpendicular test: m₁ × m₂ = {m1} × {m2} = −1, so L₁ ⊥ L₂ (a₁a₂ + b₁b₂ = 0).","t5perpv":"One line is vertical and the other horizontal, so they are perpendicular (a₁a₂ + b₁b₂ = 0).","t5no":"Check: m₁ = {m1}, m₂ = {m2}. Parallel needs m₁ = m₂; perpendicular needs m₁ × m₂ = −1. Here m₁ × m₂ = {pr}, so they are neither.","q5a":"Find the equation of the line through ({p}) parallel to {e}.","q5p":"Find the equation of the line through ({p}) perpendicular to {e}."
 },
 es:{
   "sw.ex.house":"Una casa está en P({P}) y una carretera recta sigue {L1} (unidades en m).","sw.ex.rail":"Dos vías de tren siguen {L1} y {L2}.","sw.ex.roads":"Dos carreteras se cruzan: {L1} y {L2}.","sw.ex.laser":"Un láser en P({P}) apunta de frente a una pared a lo largo de {L1}.","sw.bad":"Pero a y b no pueden ser 0 a la vez: eso no es una recta. Cámbialos para volver a dibujar una recta.","sw.idea":"El camino <b>más corto</b> de un punto a una recta llega a ella en ángulo recto (90°). Su longitud: mete el punto en la regla de la recta, toma su tamaño y divide entre √(a² + b²).","sw.calc":"|{a} × {x} + {b} × {y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = <b>{d} m</b>, y llega a la recta en F({F}).","sw.same":"Las dos rectas son la misma recta.","sw.par":"Las dos rectas son <b>paralelas</b>: nunca se cortan y están a <b>{gap} m</b> en todas partes.","sw.cross":"Las dos rectas se cortan en ({I}) con un ángulo de <b>{th}°</b>.","sw.crossR":"Las dos rectas se cortan en ({I}) con un ángulo de <b>{th}°</b> (un ángulo recto).","sw.crossB":"Las dos rectas del tablero (L₁ y L₂) se cortan en ({I}) con un ángulo de <b>{th}°</b>.","sw.crossBR":"Las dos rectas del tablero (L₁ y L₂) se cortan en ({I}) con un ángulo de <b>{th}°</b> (un ángulo recto).","sw.try":"Pruébalo: mueve P y mira cómo la línea verde de distancia sigue a 90° de la carretera.",
  "name":"Rectas: ángulo entre rectas y distancia de un punto",
  "fsub":"para L: ax + by + c = 0, la distancia desde P(x₀, y₀) es |ax₀ + by₀ + c| ÷ √(a² + b²); rectas de pendientes m₁ y m₂ se cortan con un ángulo θ tal que tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|",
  "idea":"El camino más corto de un punto a una recta es la perpendicular, y su longitud sale directamente de la ecuación de la recta. Dos rectas se cortan con un ángulo fijado por sus pendientes, o son paralelas y mantienen la misma distancia.",
  "p.a1":"L₁: a₁","p.b1":"L₁: b₁","p.c1":"L₁: c₁","p.a2":"L₂: a₂","p.b2":"L₂: b₂","p.c2":"L₂: c₂","p.x0":"P: x₀","p.y0":"P: y₀",
  "ex.house":"🏠 Camino más corto de una casa a la carretera","ex.rail":"🚆 Separación entre vías de tren paralelas","ex.roads":"🚦 Ángulo en el cruce de dos calles","ex.laser":"🔦 Láser perpendicular a una pared",
  "v.d":"distancia de P a L₁","v.foot":"pie de la perpendicular F","v.ang":"ángulo entre L₁ y L₂","v.int":"punto de corte","v.gap":"separación entre L₁ y L₂","v.same":"0 (la misma recta)",
  "bad":"a y b no pueden ser 0 a la vez: eso no es una recta.",
  "t1":"La distancia de P({p}) a L₁ es |{a}·{x} + {b}·{y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = {d} {u}.",
  "t2":"Por qué: el camino más corto llega a L₁ a 90°, en el pie F({f}). Cualquier otro camino es el lado inclinado de un triángulo rectángulo, así que es más largo.",
  "t3.house":"Pregunta: ¿dónde debe llegar a la carretera el camino desde la casa para ser el más corto? (En F({f}): {d} {u} de camino.)",
  "t3.rail":"Pregunta: ¿por qué las vías del tren son paralelas? (Las rectas ax + by + c₁ = 0 y ax + by + c₂ = 0 están siempre a |c₁ − c₂| ÷ √(a² + b²).)",
  "t3.roads":"Pregunta: ¿con qué ángulo se cruzan las calles? Con pendientes m₁ = {m1} y m₂ = {m2}, tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|, así que θ = {th}°.",
  "t3.laser":"Pregunta: el láser debe llegar a la pared de frente, a 90°. ¿Dónde cae el punto? (En F({f}), a {d} {u} del láser.)",
  "t4":"L₁ y L₂ se cortan en ({i}) con un ángulo de {th}°: cos θ = |a₁a₂ + b₁b₂| ÷ (√(a₁² + b₁²) × √(a₂² + b₂²)).",
  "t4p":"L₁ y L₂ son paralelas (a₁b₂ = a₂b₁): nunca se cortan y la separación entre ellas es {g} {u} en todas partes.",
  "t4s":"L₁ y L₂ son la misma recta: cada punto de una está en la otra.",
  "q1":"En la pizarra: halla la distancia de P({p}) a L₁: {e1}, y cómo corta L₁ a L₂: {e2}.",
  "q2":"Una casa está en ({p}) y una carretera recta es {e} (en m). ¿Cuánto mide el camino más corto hasta la carretera?",
  "q3":"Dos vías de tren paralelas son {e1} y {e2} (en m). Halla la separación entre ellas.",
  "s3a":"Iguala los términos en x e y: divide L₂ entre {k}","s3b":"Los términos en x e y ya coinciden.",
  "q4":"Dos calles rectas son y = {m1}x + {c1} e y = {m2}x + {c2}. Halla el ángulo agudo con que se cruzan.",
  "s4c":"1 + m₁m₂ = 0, así que las calles son perpendiculares: θ = 90°.",
  "c.gap":"separación",
  "t5par":"Prueba de paralelas: m₁ = m₂ = {m1}, así que L₁ ∥ L₂: pendientes iguales (a₁b₂ = a₂b₁).","t5parv":"Las dos rectas son verticales (sin pendiente), así que son paralelas.","t5perp":"Prueba de perpendiculares: m₁ × m₂ = {m1} × {m2} = −1, así que L₁ ⊥ L₂ (a₁a₂ + b₁b₂ = 0).","t5perpv":"Una recta es vertical y la otra horizontal, así que son perpendiculares (a₁a₂ + b₁b₂ = 0).","t5no":"Comprueba: m₁ = {m1}, m₂ = {m2}. Paralelas exige m₁ = m₂; perpendiculares exige m₁ × m₂ = −1. Aquí m₁ × m₂ = {pr}: no son ni lo uno ni lo otro.","q5a":"Halla la ecuación de la recta que pasa por ({p}) y es paralela a {e}.","q5p":"Halla la ecuación de la recta que pasa por ({p}) y es perpendicular a {e}."
 },
 hi:{
   "sw.ex.house":"एक घर P({P}) पर है और एक सीधी सड़क {L1} पर चलती है (इकाई m में)।","sw.ex.rail":"दो रेल पटरियाँ {L1} और {L2} पर चलती हैं।","sw.ex.roads":"दो सड़कें काटती हैं: {L1} और {L2}।","sw.ex.laser":"P({P}) पर रखा लेज़र {L1} के साथ बनी दीवार पर सीधे सामने से निशाना लगाता है।","sw.bad":"पर a और b दोनों 0 नहीं हो सकते: वह रेखा नहीं है। फिर से रेखा बनाने के लिए इन्हें बदलो।","sw.idea":"किसी बिंदु से रेखा तक का <b>सबसे छोटा</b> रास्ता उसे समकोण (90°) पर मिलता है। इसकी लंबाई: बिंदु को रेखा के नियम में रखो, उसका आकार (धनात्मक मान) लो, और √(a² + b²) से भाग दो।","sw.calc":"|{a} × {x} + {b} × {y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = <b>{d} m</b>, जो रेखा से F({F}) पर मिलता है।","sw.same":"दोनों रेखाएँ एक ही रेखा हैं।","sw.par":"दोनों रेखाएँ <b>समांतर</b> हैं: वे कभी नहीं मिलतीं और हर जगह <b>{gap} m</b> दूर रहती हैं।","sw.cross":"दोनों रेखाएँ ({I}) पर <b>{th}°</b> के कोण पर काटती हैं।","sw.crossR":"दोनों रेखाएँ ({I}) पर <b>{th}°</b> के कोण (समकोण) पर काटती हैं।","sw.crossB":"बोर्ड की दोनों रेखाएँ (L₁ और L₂) ({I}) पर <b>{th}°</b> के कोण पर काटती हैं।","sw.crossBR":"बोर्ड की दोनों रेखाएँ (L₁ और L₂) ({I}) पर <b>{th}°</b> के कोण (समकोण) पर काटती हैं।","sw.try":"करके देखो: P खिसकाओ और देखो हरी दूरी रेखा सड़क से 90° पर बनी रहती है।",
  "name":"सरल रेखाएँ: रेखाओं के बीच का कोण और बिंदु से दूरी",
  "fsub":"L: ax + by + c = 0 के लिए बिंदु P(x₀, y₀) की दूरी |ax₀ + by₀ + c| ÷ √(a² + b²) है; ढाल m₁ और m₂ वाली रेखाएँ कोण θ पर मिलती हैं, tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|",
  "idea":"किसी बिंदु से रेखा तक सबसे छोटा रास्ता लंब है, और उसकी लंबाई सीधे रेखा के समीकरण से मिलती है। दो रेखाएँ या तो अपनी ढालों से तय कोण पर मिलती हैं, या समांतर होकर हर जगह समान दूरी पर रहती हैं।",
  "p.a1":"L₁: a₁","p.b1":"L₁: b₁","p.c1":"L₁: c₁","p.a2":"L₂: a₂","p.b2":"L₂: b₂","p.c2":"L₂: c₂","p.x0":"P: x₀","p.y0":"P: y₀",
  "ex.house":"🏠 घर से सड़क तक सबसे छोटा रास्ता","ex.rail":"🚆 समांतर रेल पटरियों के बीच की दूरी","ex.roads":"🚦 दो सड़कों के चौराहे का कोण","ex.laser":"🔦 दीवार पर लंबवत लेज़र",
  "v.d":"P से L₁ की दूरी","v.foot":"लंब का पाद F","v.ang":"L₁ और L₂ के बीच का कोण","v.int":"मिलन बिंदु","v.gap":"L₁ और L₂ के बीच की दूरी","v.same":"0 (एक ही रेखा)",
  "bad":"a और b दोनों 0 नहीं हो सकते: तब यह रेखा नहीं है।",
  "t1":"P({p}) से L₁ की दूरी |{a}·{x} + {b}·{y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = {d} {u} है।",
  "t2":"क्यों: सबसे छोटा रास्ता L₁ से 90° पर, पाद F({f}) पर मिलता है। कोई भी दूसरा रास्ता समकोण त्रिभुज की तिरछी भुजा है, इसलिए लंबा है।",
  "t3.house":"पूछिए: घर से पगडंडी सड़क से कहाँ मिले कि वह सबसे छोटी हो? (F({f}) पर: {d} {u} रास्ता।)",
  "t3.rail":"पूछिए: रेल की पटरियाँ समांतर क्यों बिछाई जाती हैं? (समांतर रेखाएँ ax + by + c₁ = 0 और ax + by + c₂ = 0 हर जगह |c₁ − c₂| ÷ √(a² + b²) दूर रहती हैं।)",
  "t3.roads":"पूछिए: सड़कें किस कोण पर काटती हैं? ढाल m₁ = {m1} और m₂ = {m2} से tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|, इसलिए θ = {th}°।",
  "t3.laser":"पूछिए: लेज़र को दीवार पर ठीक 90° पर पड़ना है। बिंदु कहाँ पड़ेगा? (F({f}) पर, लेज़र से {d} {u} दूर।)",
  "t4":"L₁ और L₂ बिंदु ({i}) पर {th}° के कोण पर मिलती हैं: cos θ = |a₁a₂ + b₁b₂| ÷ (√(a₁² + b₁²) × √(a₂² + b₂²))।",
  "t4p":"L₁ और L₂ समांतर हैं (a₁b₂ = a₂b₁): वे कभी नहीं मिलतीं, और उनके बीच की दूरी हर जगह {g} {u} है।",
  "t4s":"L₁ और L₂ एक ही रेखा हैं: एक का हर बिंदु दूसरी पर है।",
  "q1":"बोर्ड पर: P({p}) से L₁: {e1} की दूरी ज्ञात कीजिए, और L₁ रेखा L₂: {e2} से कैसे मिलती है।",
  "q2":"एक घर ({p}) पर है और एक सीधी सड़क {e} है (m में)। सड़क तक सबसे छोटी पगडंडी कितनी लंबी है?",
  "q3":"दो समांतर रेल पटरियाँ {e1} और {e2} हैं (m में)। उनके बीच की दूरी ज्ञात कीजिए।",
  "s3a":"x और y के पद समान कीजिए: L₂ को {k} से भाग दीजिए","s3b":"x और y के पद पहले से समान हैं।",
  "q4":"दो सीधी सड़कें y = {m1}x + {c1} और y = {m2}x + {c2} हैं। वे किस न्यून कोण पर काटती हैं?",
  "s4c":"1 + m₁m₂ = 0, इसलिए सड़कें लंबवत हैं: θ = 90°।",
  "c.gap":"दूरी",
  "t5par":"समांतर की जाँच: m₁ = m₂ = {m1}, इसलिए L₁ ∥ L₂: ढालें बराबर हैं (a₁b₂ = a₂b₁)।","t5parv":"दोनों रेखाएँ ऊर्ध्वाधर हैं (ढाल परिभाषित नहीं), इसलिए वे समांतर हैं।","t5perp":"लंब की जाँच: m₁ × m₂ = {m1} × {m2} = −1, इसलिए L₁ ⊥ L₂ (a₁a₂ + b₁b₂ = 0)।","t5perpv":"एक रेखा ऊर्ध्वाधर और दूसरी क्षैतिज है, इसलिए वे परस्पर लंब हैं (a₁a₂ + b₁b₂ = 0)।","t5no":"जाँचिए: m₁ = {m1}, m₂ = {m2}। समांतर के लिए m₁ = m₂; लंब के लिए m₁ × m₂ = −1। यहाँ m₁ × m₂ = {pr}, इसलिए दोनों में से कोई नहीं।","q5a":"({p}) से होकर जाने वाली और {e} के समांतर रेखा का समीकरण ज्ञात कीजिए।","q5p":"({p}) से होकर जाने वाली और {e} पर लंब रेखा का समीकरण ज्ञात कीजिए।"
 },
 te:{
   "sw.ex.house":"ఒక ఇల్లు P({P}) వద్ద ఉంది, ఒక సరళ రహదారి {L1} వెంట ఉంది (ప్రమాణాలు m లో).","sw.ex.rail":"రెండు రైలు పట్టాలు {L1}, {L2} వెంట ఉన్నాయి.","sw.ex.roads":"రెండు రహదారులు ఖండించుకుంటాయి: {L1}, {L2}.","sw.ex.laser":"P({P}) వద్ద ఉన్న లేజర్ {L1} వెంట ఉన్న గోడకు నేరుగా ఎదురుగా గురిపెడుతుంది.","sw.bad":"కానీ a, b రెండూ 0 కాకూడదు: అది రేఖ కాదు. మళ్లీ రేఖ గీయడానికి వాటిని మార్చు.","sw.idea":"ఒక బిందువు నుంచి రేఖకు <b>అతి చిన్న</b> దారి దాన్ని లంబకోణం (90°) వద్ద కలుస్తుంది. దాని పొడవు: బిందువును రేఖ నియమంలో పెట్టి, దాని పరిమాణం (ధన విలువ) తీసుకుని, √(a² + b²) తో భాగించు.","sw.calc":"|{a} × {x} + {b} × {y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = <b>{d} m</b>, రేఖను F({F}) వద్ద కలుస్తుంది.","sw.same":"రెండు రేఖలూ ఒకే రేఖ.","sw.par":"రెండు రేఖలు <b>సమాంతరం</b>: అవి ఎప్పుడూ కలవవు, అన్నిచోట్లా <b>{gap} m</b> దూరంలో ఉంటాయి.","sw.cross":"రెండు రేఖలు ({I}) వద్ద <b>{th}°</b> కోణంలో ఖండించుకుంటాయి.","sw.crossR":"రెండు రేఖలు ({I}) వద్ద <b>{th}°</b> కోణంలో (లంబకోణం) ఖండించుకుంటాయి.","sw.crossB":"బోర్డుపై ఉన్న రెండు రేఖలు (L₁, L₂) ({I}) వద్ద <b>{th}°</b> కోణంలో ఖండించుకుంటాయి.","sw.crossBR":"బోర్డుపై ఉన్న రెండు రేఖలు (L₁, L₂) ({I}) వద్ద <b>{th}°</b> కోణంలో (లంబకోణం) ఖండించుకుంటాయి.","sw.try":"ప్రయత్నించు: P ని కదిలించి ఆకుపచ్చ దూర రేఖ రహదారికి 90° వద్దే ఉండటం చూడు.",
  "name":"సరళ రేఖలు: రేఖల మధ్య కోణం, బిందువు నుండి దూరం",
  "fsub":"L: ax + by + c = 0 కి P(x₀, y₀) నుండి దూరం |ax₀ + by₀ + c| ÷ √(a² + b²); వాలులు m₁, m₂ ఉన్న రేఖలు θ కోణంలో కలుస్తాయి, tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|",
  "idea":"ఒక బిందువు నుండి రేఖకు అతి చిన్న దారి లంబం, దాని పొడవు నేరుగా రేఖ సమీకరణం నుండి వస్తుంది. రెండు రేఖలు వాటి వాలులు నిర్ణయించే కోణంలో కలుస్తాయి, లేదా సమాంతరంగా ఉండి ఎప్పుడూ ఒకే దూరంలో ఉంటాయి.",
  "p.a1":"L₁: a₁","p.b1":"L₁: b₁","p.c1":"L₁: c₁","p.a2":"L₂: a₂","p.b2":"L₂: b₂","p.c2":"L₂: c₂","p.x0":"P: x₀","p.y0":"P: y₀",
  "ex.house":"🏠 ఇంటి నుండి రోడ్డుకు అతి చిన్న దారి","ex.rail":"🚆 సమాంతర రైలు పట్టాల మధ్య దూరం","ex.roads":"🚦 రెండు రోడ్లు కలిసే కోణం","ex.laser":"🔦 గోడకు లంబంగా లేజర్",
  "v.d":"P నుండి L₁ కి దూరం","v.foot":"లంబ పాదం F","v.ang":"L₁, L₂ మధ్య కోణం","v.int":"కలిసే బిందువు","v.gap":"L₁, L₂ మధ్య దూరం","v.same":"0 (ఒకే రేఖ)",
  "bad":"a, b రెండూ 0 కాకూడదు: అప్పుడు అది రేఖ కాదు.",
  "t1":"P({p}) నుండి L₁ కి దూరం |{a}·{x} + {b}·{y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = {d} {u}.",
  "t2":"ఎందుకు: అతి చిన్న దారి L₁ ని 90° వద్ద, పాదం F({f}) వద్ద కలుస్తుంది. వేరే ఏ దారి అయినా లంబకోణ త్రిభుజపు ఏటవాలు భుజం, కాబట్టి పొడవు ఎక్కువ.",
  "t3.house":"అడగండి: ఇంటి నుండి కాలిబాట రోడ్డును ఎక్కడ కలిస్తే అతి చిన్నది? (F({f}) వద్ద: {d} {u} దారి.)",
  "t3.rail":"అడగండి: రైలు పట్టాలను సమాంతరంగా ఎందుకు వేస్తారు? (సమాంతర రేఖలు ax + by + c₁ = 0, ax + by + c₂ = 0 ప్రతిచోటా |c₁ − c₂| ÷ √(a² + b²) దూరంలో ఉంటాయి.)",
  "t3.roads":"అడగండి: రోడ్లు ఏ కోణంలో ఖండించుకుంటాయి? వాలులు m₁ = {m1}, m₂ = {m2} తో tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|, కాబట్టి θ = {th}°.",
  "t3.laser":"అడగండి: లేజర్ గోడను సరిగ్గా 90° వద్ద తాకాలి. చుక్క ఎక్కడ పడుతుంది? (F({f}) వద్ద, లేజర్ నుండి {d} {u}.)",
  "t4":"L₁, L₂ లు ({i}) వద్ద {th}° కోణంలో కలుస్తాయి: cos θ = |a₁a₂ + b₁b₂| ÷ (√(a₁² + b₁²) × √(a₂² + b₂²)).",
  "t4p":"L₁, L₂ సమాంతరాలు (a₁b₂ = a₂b₁): అవి ఎప్పుడూ కలవవు, వాటి మధ్య దూరం ప్రతిచోటా {g} {u}.",
  "t4s":"L₁, L₂ ఒకే రేఖ: ఒక దానిలోని ప్రతి బిందువు మరో దానిపై ఉంటుంది.",
  "q1":"బోర్డుపై: P({p}) నుండి L₁: {e1} కి దూరం, L₁ రేఖ L₂: {e2} ని ఎలా కలుస్తుందో కనుగొనండి.",
  "q2":"ఒక ఇల్లు ({p}) వద్ద ఉంది, ఒక సరళ రోడ్డు {e} (m లో). రోడ్డుకు అతి చిన్న కాలిబాట పొడవు ఎంత?",
  "q3":"రెండు సమాంతర రైలు పట్టాలు {e1}, {e2} (m లో). వాటి మధ్య దూరం కనుగొనండి.",
  "s3a":"x, y పదాలను సమానం చేయండి: L₂ ని {k} తో భాగించండి","s3b":"x, y పదాలు ఇప్పటికే సమానం.",
  "q4":"రెండు సరళ రోడ్లు y = {m1}x + {c1}, y = {m2}x + {c2}. అవి ఖండించుకునే అల్పకోణం కనుగొనండి.",
  "s4c":"1 + m₁m₂ = 0, కాబట్టి రోడ్లు లంబంగా ఉన్నాయి: θ = 90°.",
  "c.gap":"దూరం",
  "t5par":"సమాంతర పరీక్ష: m₁ = m₂ = {m1}, కాబట్టి L₁ ∥ L₂: వాలులు సమానం (a₁b₂ = a₂b₁).","t5parv":"రెండు రేఖలూ నిలువుగా ఉన్నాయి (వాలు నిర్వచించబడలేదు), కాబట్టి అవి సమాంతరం.","t5perp":"లంబ పరీక్ష: m₁ × m₂ = {m1} × {m2} = −1, కాబట్టి L₁ ⊥ L₂ (a₁a₂ + b₁b₂ = 0).","t5perpv":"ఒక రేఖ నిలువుగా, మరొకటి అడ్డంగా ఉంది, కాబట్టి అవి పరస్పరం లంబం (a₁a₂ + b₁b₂ = 0).","t5no":"సరిచూడండి: m₁ = {m1}, m₂ = {m2}. సమాంతరానికి m₁ = m₂; లంబానికి m₁ × m₂ = −1. ఇక్కడ m₁ × m₂ = {pr}, కాబట్టి రెండూ కాదు.","q5a":"({p}) గుండా వెళ్తూ {e} కి సమాంతరంగా ఉండే రేఖ సమీకరణం కనుగొనండి.","q5p":"({p}) గుండా వెళ్తూ {e} కి లంబంగా ఉండే రేఖ సమీకరణం కనుగొనండి."
 },
 ta:{
   "sw.ex.house":"ஒரு வீடு P({P}) இல் உள்ளது, ஒரு நேரான சாலை {L1} வழியே செல்கிறது (அலகுகள் m இல்).","sw.ex.rail":"இரண்டு ரயில் தண்டவாளங்கள் {L1}, {L2} வழியே செல்கின்றன.","sw.ex.roads":"இரண்டு சாலைகள் வெட்டுகின்றன: {L1}, {L2}.","sw.ex.laser":"P({P}) இலுள்ள லேசர் {L1} வழியே உள்ள சுவரை நேர் எதிரே குறிவைக்கிறது.","sw.bad":"ஆனால் a, b இரண்டும் 0 ஆக இருக்க முடியாது: அது கோடு அல்ல. மீண்டும் கோடு வரைய அவற்றை மாற்று.","sw.idea":"ஒரு புள்ளியிலிருந்து கோட்டுக்கு <b>மிகக் குறுகிய</b> வழி அதைச் செங்கோணத்தில் (90°) சந்திக்கிறது. அதன் நீளம்: புள்ளியைக் கோட்டின் விதியில் இட்டு, அதன் அளவை (நேர் மதிப்பு) எடுத்து, √(a² + b²) ஆல் வகு.","sw.calc":"|{a} × {x} + {b} × {y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = <b>{d} m</b>, கோட்டை F({F}) இல் சந்திக்கிறது.","sw.same":"இரண்டு கோடுகளும் ஒரே கோடு.","sw.par":"இரண்டு கோடுகளும் <b>இணையானவை</b>: அவை ஒருபோதும் சந்திப்பதில்லை, எல்லா இடத்திலும் <b>{gap} m</b> இடைவெளியில் உள்ளன.","sw.cross":"இரண்டு கோடுகளும் ({I}) இல் <b>{th}°</b> கோணத்தில் வெட்டுகின்றன.","sw.crossR":"இரண்டு கோடுகளும் ({I}) இல் <b>{th}°</b> கோணத்தில் (செங்கோணம்) வெட்டுகின்றன.","sw.crossB":"பலகையிலுள்ள இரண்டு கோடுகளும் (L₁, L₂) ({I}) இல் <b>{th}°</b> கோணத்தில் வெட்டுகின்றன.","sw.crossBR":"பலகையிலுள்ள இரண்டு கோடுகளும் (L₁, L₂) ({I}) இல் <b>{th}°</b> கோணத்தில் (செங்கோணம்) வெட்டுகின்றன.","sw.try":"முயன்று பார்: P ஐ நகர்த்தி, பச்சைத் தொலைவுக் கோடு சாலைக்கு 90° இல் இருப்பதைப் பார்.",
  "name":"நேர்க்கோடுகள்: கோடுகளுக்கு இடையிலான கோணம், புள்ளியிலிருந்து தூரம்",
  "fsub":"L: ax + by + c = 0-க்கு P(x₀, y₀)-இலிருந்து தூரம் |ax₀ + by₀ + c| ÷ √(a² + b²); சாய்வுகள் m₁, m₂ உள்ள கோடுகள் θ கோணத்தில் சந்திக்கின்றன, tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|",
  "idea":"ஒரு புள்ளியிலிருந்து கோட்டுக்கு மிகக் குறுகிய வழி செங்குத்து, அதன் நீளம் கோட்டின் சமன்பாட்டிலிருந்தே கிடைக்கிறது. இரு கோடுகள் சாய்வுகள் தீர்மானிக்கும் கோணத்தில் சந்திக்கின்றன, அல்லது இணையாக எப்போதும் ஒரே தூரத்தில் இருக்கின்றன.",
  "p.a1":"L₁: a₁","p.b1":"L₁: b₁","p.c1":"L₁: c₁","p.a2":"L₂: a₂","p.b2":"L₂: b₂","p.c2":"L₂: c₂","p.x0":"P: x₀","p.y0":"P: y₀",
  "ex.house":"🏠 வீட்டிலிருந்து சாலைக்கு குறுகிய வழி","ex.rail":"🚆 இணை இரயில் தண்டவாளங்களின் இடைவெளி","ex.roads":"🚦 இரு சாலைகள் வெட்டும் கோணம்","ex.laser":"🔦 சுவருக்குச் செங்குத்தாக லேசர்",
  "v.d":"P-இலிருந்து L₁-க்கு தூரம்","v.foot":"செங்குத்தின் அடி F","v.ang":"L₁, L₂ இடையிலான கோணம்","v.int":"சந்திக்கும் புள்ளி","v.gap":"L₁, L₂ இடைவெளி","v.same":"0 (ஒரே கோடு)",
  "bad":"a, b இரண்டும் 0 ஆக இருக்க முடியாது: அது கோடு அல்ல.",
  "t1":"P({p})-இலிருந்து L₁-க்கு தூரம் |{a}·{x} + {b}·{y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = {d} {u}.",
  "t2":"ஏன்: மிகக் குறுகிய வழி L₁-ஐ 90°-இல், அடி F({f})-இல் சந்திக்கிறது. வேறு எந்த வழியும் செங்கோண முக்கோணத்தின் சாய்ந்த பக்கம், எனவே நீளமானது.",
  "t3.house":"கேளுங்கள்: வீட்டிலிருந்து நடைபாதை சாலையை எங்கு சந்தித்தால் மிகக் குறுகியது? (F({f})-இல்: {d} {u} பாதை.)",
  "t3.rail":"கேளுங்கள்: இரயில் தண்டவாளங்கள் ஏன் இணையாக அமைக்கப்படுகின்றன? (இணைக் கோடுகள் ax + by + c₁ = 0, ax + by + c₂ = 0 எங்கும் |c₁ − c₂| ÷ √(a² + b²) இடைவெளியில் உள்ளன.)",
  "t3.roads":"கேளுங்கள்: சாலைகள் எந்தக் கோணத்தில் வெட்டுகின்றன? சாய்வுகள் m₁ = {m1}, m₂ = {m2} எனில் tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|, எனவே θ = {th}°.",
  "t3.laser":"கேளுங்கள்: லேசர் சுவரை சரியாக 90°-இல் தாக்க வேண்டும். புள்ளி எங்கே விழும்? (F({f})-இல், லேசரிலிருந்து {d} {u}.)",
  "t4":"L₁, L₂ ஆகியவை ({i})-இல் {th}° கோணத்தில் சந்திக்கின்றன: cos θ = |a₁a₂ + b₁b₂| ÷ (√(a₁² + b₁²) × √(a₂² + b₂²)).",
  "t4p":"L₁, L₂ இணையானவை (a₁b₂ = a₂b₁): அவை ஒருபோதும் சந்திக்காது, அவற்றின் இடைவெளி எங்கும் {g} {u}.",
  "t4s":"L₁, L₂ ஒரே கோடு: ஒன்றின் ஒவ்வொரு புள்ளியும் மற்றொன்றில் உள்ளது.",
  "q1":"பலகையில்: P({p})-இலிருந்து L₁: {e1}-க்கு தூரத்தையும், L₁ கோடு L₂: {e2}-ஐ எப்படிச் சந்திக்கிறது என்பதையும் காண்க.",
  "q2":"ஒரு வீடு ({p})-இல் உள்ளது, ஒரு நேர்ச் சாலை {e} (m-இல்). சாலைக்கு மிகக் குறுகிய நடைபாதையின் நீளம் என்ன?",
  "q3":"இரண்டு இணை இரயில் தண்டவாளங்கள் {e1}, {e2} (m-இல்). அவற்றின் இடைவெளியைக் காண்க.",
  "s3a":"x, y உறுப்புகளைச் சமமாக்குக: L₂-ஐ {k}-ஆல் வகுக்க","s3b":"x, y உறுப்புகள் ஏற்கெனவே சமம்.",
  "q4":"இரண்டு நேர்ச் சாலைகள் y = {m1}x + {c1}, y = {m2}x + {c2}. அவை வெட்டும் குறுங்கோணத்தைக் காண்க.",
  "s4c":"1 + m₁m₂ = 0, எனவே சாலைகள் செங்குத்தானவை: θ = 90°.",
  "c.gap":"இடைவெளி",
  "t5par":"இணைச் சோதனை: m₁ = m₂ = {m1}, எனவே L₁ ∥ L₂: சாய்வுகள் சமம் (a₁b₂ = a₂b₁).","t5parv":"இரு கோடுகளும் செங்குத்தானவை (சாய்வு வரையறுக்கப்படவில்லை), எனவே அவை இணை.","t5perp":"செங்குத்துச் சோதனை: m₁ × m₂ = {m1} × {m2} = −1, எனவே L₁ ⊥ L₂ (a₁a₂ + b₁b₂ = 0).","t5perpv":"ஒரு கோடு செங்குத்தாகவும் மற்றொன்று கிடைமட்டமாகவும் உள்ளது; எனவே அவை ஒன்றுக்கொன்று செங்குத்து (a₁a₂ + b₁b₂ = 0).","t5no":"சரிபாருங்கள்: m₁ = {m1}, m₂ = {m2}. இணைக்கு m₁ = m₂; செங்குத்துக்கு m₁ × m₂ = −1. இங்கே m₁ × m₂ = {pr}, எனவே இரண்டும் இல்லை.","q5a":"({p}) வழியாகச் சென்று {e} க்கு இணையான கோட்டின் சமன்பாட்டைக் காண்க.","q5p":"({p}) வழியாகச் சென்று {e} க்குச் செங்குத்தான கோட்டின் சமன்பாட்டைக் காண்க."
 },
 kn:{
   "sw.ex.house":"ಒಂದು ಮನೆ P({P}) ನಲ್ಲಿದೆ ಮತ್ತು ಒಂದು ನೇರ ರಸ್ತೆ {L1} ಉದ್ದಕ್ಕೂ ಸಾಗುತ್ತದೆ (ಏಕಮಾನ m ನಲ್ಲಿ).","sw.ex.rail":"ಎರಡು ರೈಲು ಹಳಿಗಳು {L1} ಮತ್ತು {L2} ಉದ್ದಕ್ಕೂ ಸಾಗುತ್ತವೆ.","sw.ex.roads":"ಎರಡು ರಸ್ತೆಗಳು ಛೇದಿಸುತ್ತವೆ: {L1} ಮತ್ತು {L2}.","sw.ex.laser":"P({P}) ನಲ್ಲಿರುವ ಲೇಸರ್ {L1} ಉದ್ದಕ್ಕಿರುವ ಗೋಡೆಗೆ ನೇರವಾಗಿ ಎದುರಿನಿಂದ ಗುರಿಯಿಡುತ್ತದೆ.","sw.bad":"ಆದರೆ a ಮತ್ತು b ಎರಡೂ 0 ಆಗುವಂತಿಲ್ಲ: ಅದು ರೇಖೆಯಲ್ಲ. ಮತ್ತೆ ರೇಖೆ ಬರೆಯಲು ಅವನ್ನು ಬದಲಿಸಿ.","sw.idea":"ಒಂದು ಬಿಂದುವಿನಿಂದ ರೇಖೆಗೆ <b>ಅತಿ ಚಿಕ್ಕ</b> ದಾರಿ ಅದನ್ನು ಲಂಬಕೋನದಲ್ಲಿ (90°) ಸಂಧಿಸುತ್ತದೆ. ಅದರ ಉದ್ದ: ಬಿಂದುವನ್ನು ರೇಖೆಯ ನಿಯಮದಲ್ಲಿ ಇಟ್ಟು, ಅದರ ಗಾತ್ರ (ಧನ ಮೌಲ್ಯ) ತೆಗೆದುಕೊಂಡು, √(a² + b²) ಯಿಂದ ಭಾಗಿಸಿ.","sw.calc":"|{a} × {x} + {b} × {y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = <b>{d} m</b>, ರೇಖೆಯನ್ನು F({F}) ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ.","sw.same":"ಎರಡೂ ರೇಖೆಗಳು ಒಂದೇ ರೇಖೆ.","sw.par":"ಎರಡು ರೇಖೆಗಳು <b>ಸಮಾಂತರ</b>: ಅವು ಎಂದಿಗೂ ಸಂಧಿಸುವುದಿಲ್ಲ ಮತ್ತು ಎಲ್ಲೆಡೆ <b>{gap} m</b> ದೂರದಲ್ಲಿರುತ್ತವೆ.","sw.cross":"ಎರಡು ರೇಖೆಗಳು ({I}) ನಲ್ಲಿ <b>{th}°</b> ಕೋನದಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ.","sw.crossR":"ಎರಡು ರೇಖೆಗಳು ({I}) ನಲ್ಲಿ <b>{th}°</b> ಕೋನದಲ್ಲಿ (ಲಂಬಕೋನ) ಛೇದಿಸುತ್ತವೆ.","sw.crossB":"ಫಲಕದ ಎರಡು ರೇಖೆಗಳು (L₁ ಮತ್ತು L₂) ({I}) ನಲ್ಲಿ <b>{th}°</b> ಕೋನದಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ.","sw.crossBR":"ಫಲಕದ ಎರಡು ರೇಖೆಗಳು (L₁ ಮತ್ತು L₂) ({I}) ನಲ್ಲಿ <b>{th}°</b> ಕೋನದಲ್ಲಿ (ಲಂಬಕೋನ) ಛೇದಿಸುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: P ಸರಿಸಿ, ಹಸಿರು ದೂರದ ರೇಖೆ ರಸ್ತೆಗೆ 90° ನಲ್ಲೇ ಇರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸರಳ ರೇಖೆಗಳು: ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ ಮತ್ತು ಬಿಂದುವಿನಿಂದ ದೂರ",
  "fsub":"L: ax + by + c = 0 ಗೆ P(x₀, y₀) ಯಿಂದ ದೂರ |ax₀ + by₀ + c| ÷ √(a² + b²); ಇಳಿಜಾರುಗಳು m₁, m₂ ಇರುವ ರೇಖೆಗಳು θ ಕೋನದಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ, tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|",
  "idea":"ಬಿಂದುವಿನಿಂದ ರೇಖೆಗೆ ಅತಿ ಚಿಕ್ಕ ದಾರಿ ಲಂಬ, ಅದರ ಉದ್ದ ನೇರವಾಗಿ ರೇಖೆಯ ಸಮೀಕರಣದಿಂದ ಸಿಗುತ್ತದೆ. ಎರಡು ರೇಖೆಗಳು ಇಳಿಜಾರುಗಳು ನಿರ್ಧರಿಸುವ ಕೋನದಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ, ಅಥವಾ ಸಮಾಂತರವಾಗಿದ್ದು ಎಲ್ಲೆಡೆ ಒಂದೇ ದೂರದಲ್ಲಿರುತ್ತವೆ.",
  "p.a1":"L₁: a₁","p.b1":"L₁: b₁","p.c1":"L₁: c₁","p.a2":"L₂: a₂","p.b2":"L₂: b₂","p.c2":"L₂: c₂","p.x0":"P: x₀","p.y0":"P: y₀",
  "ex.house":"🏠 ಮನೆಯಿಂದ ರಸ್ತೆಗೆ ಅತಿ ಚಿಕ್ಕ ದಾರಿ","ex.rail":"🚆 ಸಮಾಂತರ ರೈಲು ಹಳಿಗಳ ನಡುವಿನ ಅಂತರ","ex.roads":"🚦 ಎರಡು ರಸ್ತೆಗಳು ಸೇರುವ ಕೋನ","ex.laser":"🔦 ಗೋಡೆಗೆ ಲಂಬವಾಗಿ ಲೇಸರ್",
  "v.d":"P ಯಿಂದ L₁ ಗೆ ದೂರ","v.foot":"ಲಂಬದ ಪಾದ F","v.ang":"L₁, L₂ ನಡುವಿನ ಕೋನ","v.int":"ಸಂಧಿಸುವ ಬಿಂದು","v.gap":"L₁, L₂ ನಡುವಿನ ಅಂತರ","v.same":"0 (ಒಂದೇ ರೇಖೆ)",
  "bad":"a, b ಎರಡೂ 0 ಆಗಿರಲು ಸಾಧ್ಯವಿಲ್ಲ: ಆಗ ಅದು ರೇಖೆಯಲ್ಲ.",
  "t1":"P({p}) ಯಿಂದ L₁ ಗೆ ದೂರ |{a}·{x} + {b}·{y} + {c}| ÷ √({a}² + {b}²) = {v} ÷ {n} = {d} {u}.",
  "t2":"ಏಕೆ: ಅತಿ ಚಿಕ್ಕ ದಾರಿ L₁ ಅನ್ನು 90° ಯಲ್ಲಿ, ಪಾದ F({f}) ನಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ. ಬೇರೆ ಯಾವುದೇ ದಾರಿ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಓರೆ ಬಾಹು, ಆದ್ದರಿಂದ ಉದ್ದ.",
  "t3.house":"ಕೇಳಿ: ಮನೆಯಿಂದ ಕಾಲುದಾರಿ ರಸ್ತೆಯನ್ನು ಎಲ್ಲಿ ಸೇರಿದರೆ ಅತಿ ಚಿಕ್ಕದು? (F({f}) ನಲ್ಲಿ: {d} {u} ದಾರಿ.)",
  "t3.rail":"ಕೇಳಿ: ರೈಲು ಹಳಿಗಳನ್ನು ಸಮಾಂತರವಾಗಿ ಏಕೆ ಹಾಕುತ್ತಾರೆ? (ಸಮಾಂತರ ರೇಖೆಗಳು ax + by + c₁ = 0, ax + by + c₂ = 0 ಎಲ್ಲೆಡೆ |c₁ − c₂| ÷ √(a² + b²) ದೂರದಲ್ಲಿರುತ್ತವೆ.)",
  "t3.roads":"ಕೇಳಿ: ರಸ್ತೆಗಳು ಯಾವ ಕೋನದಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ? ಇಳಿಜಾರುಗಳು m₁ = {m1}, m₂ = {m2} ಆದರೆ tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)|, ಆದ್ದರಿಂದ θ = {th}°.",
  "t3.laser":"ಕೇಳಿ: ಲೇಸರ್ ಗೋಡೆಯನ್ನು ಸರಿಯಾಗಿ 90° ಯಲ್ಲಿ ತಾಗಬೇಕು. ಬಿಂದು ಎಲ್ಲಿ ಬೀಳುತ್ತದೆ? (F({f}) ನಲ್ಲಿ, ಲೇಸರ್‌ನಿಂದ {d} {u}.)",
  "t4":"L₁, L₂ ಗಳು ({i}) ನಲ್ಲಿ {th}° ಕೋನದಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ: cos θ = |a₁a₂ + b₁b₂| ÷ (√(a₁² + b₁²) × √(a₂² + b₂²)).",
  "t4p":"L₁, L₂ ಸಮಾಂತರ (a₁b₂ = a₂b₁): ಅವು ಎಂದಿಗೂ ಸಂಧಿಸುವುದಿಲ್ಲ, ಅವುಗಳ ನಡುವಿನ ಅಂತರ ಎಲ್ಲೆಡೆ {g} {u}.",
  "t4s":"L₁, L₂ ಒಂದೇ ರೇಖೆ: ಒಂದರ ಪ್ರತಿ ಬಿಂದುವೂ ಇನ್ನೊಂದರ ಮೇಲಿದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: P({p}) ಯಿಂದ L₁: {e1} ಗೆ ದೂರ, ಮತ್ತು L₁ ರೇಖೆ L₂: {e2} ಅನ್ನು ಹೇಗೆ ಸಂಧಿಸುತ್ತದೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಮನೆ ({p}) ನಲ್ಲಿದೆ, ಒಂದು ನೇರ ರಸ್ತೆ {e} (m ನಲ್ಲಿ). ರಸ್ತೆಗೆ ಅತಿ ಚಿಕ್ಕ ಕಾಲುದಾರಿಯ ಉದ್ದ ಎಷ್ಟು?",
  "q3":"ಎರಡು ಸಮಾಂತರ ರೈಲು ಹಳಿಗಳು {e1}, {e2} (m ನಲ್ಲಿ). ಅವುಗಳ ನಡುವಿನ ಅಂತರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"x, y ಪದಗಳನ್ನು ಸಮ ಮಾಡಿ: L₂ ಅನ್ನು {k} ಯಿಂದ ಭಾಗಿಸಿ","s3b":"x, y ಪದಗಳು ಈಗಾಗಲೇ ಸಮ.",
  "q4":"ಎರಡು ನೇರ ರಸ್ತೆಗಳು y = {m1}x + {c1}, y = {m2}x + {c2}. ಅವು ಛೇದಿಸುವ ಲಘುಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4c":"1 + m₁m₂ = 0, ಆದ್ದರಿಂದ ರಸ್ತೆಗಳು ಲಂಬವಾಗಿವೆ: θ = 90°.",
  "c.gap":"ಅಂತರ",
  "t5par":"ಸಮಾಂತರ ಪರೀಕ್ಷೆ: m₁ = m₂ = {m1}, ಆದ್ದರಿಂದ L₁ ∥ L₂: ಇಳಿಜಾರುಗಳು ಸಮ (a₁b₂ = a₂b₁).","t5parv":"ಎರಡೂ ರೇಖೆಗಳು ಲಂಬವಾಗಿ ನಿಂತಿವೆ (ಇಳಿಜಾರು ವ್ಯಾಖ್ಯಾನವಾಗಿಲ್ಲ), ಆದ್ದರಿಂದ ಅವು ಸಮಾಂತರ.","t5perp":"ಲಂಬ ಪರೀಕ್ಷೆ: m₁ × m₂ = {m1} × {m2} = −1, ಆದ್ದರಿಂದ L₁ ⊥ L₂ (a₁a₂ + b₁b₂ = 0).","t5perpv":"ಒಂದು ರೇಖೆ ಲಂಬವಾಗಿ, ಇನ್ನೊಂದು ಅಡ್ಡವಾಗಿ ಇದೆ; ಆದ್ದರಿಂದ ಅವು ಪರಸ್ಪರ ಲಂಬ (a₁a₂ + b₁b₂ = 0).","t5no":"ಪರಿಶೀಲಿಸಿ: m₁ = {m1}, m₂ = {m2}. ಸಮಾಂತರಕ್ಕೆ m₁ = m₂; ಲಂಬಕ್ಕೆ m₁ × m₂ = −1. ಇಲ್ಲಿ m₁ × m₂ = {pr}, ಆದ್ದರಿಂದ ಎರಡೂ ಅಲ್ಲ.","q5a":"({p}) ಮೂಲಕ ಹೋಗುವ ಮತ್ತು {e} ಗೆ ಸಮಾಂತರವಾದ ರೇಖೆಯ ಸಮೀಕರಣ ಕಂಡುಹಿಡಿಯಿರಿ.","q5p":"({p}) ಮೂಲಕ ಹೋಗುವ ಮತ್ತು {e} ಗೆ ಲಂಬವಾದ ರೇಖೆಯ ಸಮೀಕರಣ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["perpendicular distance","distance of a point from a line","distance from a point to a line","angle between two lines","angle between the lines","foot of the perpendicular","distance between parallel lines"],
    ex:{house:["footpath","shortest path","house to the road","house to a road"],rail:["railway track","railway line","parallel tracks","rail tracks"],roads:["road intersection","roads cross","crossroads","junction"],laser:["laser pointer","laser","square-on"]},
    param:{c1:["constant"]},
    ldw:["perpendicular distance","distance of a point from a line","distance from a point to a line","angle between two lines","angle between the lines","foot of the perpendicular","distance between parallel lines","gap between parallel"]},
  es:{law:["distancia perpendicular","distancia de un punto a una recta","ángulo entre dos rectas","ángulo entre las rectas","pie de la perpendicular","distancia entre rectas paralelas"],
    ex:{house:["camino más corto","casa a la carretera","la casa"],rail:["vías del tren","vías de tren","vía férrea"],roads:["cruce de calles","cruce de carreteras"],laser:["puntero láser","láser"]},
    param:{c1:["constante"]},
    ldw:["distancia perpendicular","distancia de un punto a una recta","ángulo entre dos rectas","ángulo entre las rectas","pie de la perpendicular","distancia entre rectas paralelas"]},
  hi:{law:["लंबवत दूरी","लांबिक दूरी","रेखाओं के बीच का कोण","लंब का पाद","समांतर रेखाओं के बीच"],
    ex:{house:["पगडंडी","सड़क तक","सड़क की"],rail:["रेल पटरि","पटरियों"],roads:["चौराहे","सड़कों के बीच"],laser:["लेज़र"]},
    param:{c1:["अचर"]},
    ldw:["लंबवत दूरी","लांबिक दूरी","रेखाओं के बीच का कोण","लंब का पाद","समांतर रेखाओं के बीच"]},
  te:{law:["లంబ దూరం","రేఖల మధ్య కోణం","లంబ పాదం","సమాంతర రేఖల మధ్య"],
    ex:{house:["ఇంటి నుండి","కాలిబాట"],rail:["రైలు పట్టాలు","పట్టాల"],roads:["కూడలి","రోడ్ల మధ్య"],laser:["లేజర్"]},
    param:{c1:["స్థిరాంకం"]},
    ldw:["లంబ దూరం","రేఖల మధ్య కోణం","లంబ పాదం","సమాంతర రేఖల మధ్య","సమాంతర రైలు పట్టాలు"]},
  ta:{law:["செங்குத்துத் தூரம்","கோடுகளுக்கு இடையிலான கோணம்","செங்குத்தின் அடி","இணைக் கோடுகளுக்கு இடையிலான"],
    ex:{house:["வீட்டிலிருந்து","நடைபாதை"],rail:["தண்டவாள"],roads:["சாலைச் சந்திப்பு","சந்திப்பு"],laser:["லேசர்"]},
    param:{c1:["மாறிலி"]},
    ldw:["செங்குத்துத் தூரம்","கோடுகளுக்கு இடையிலான கோணம்","செங்குத்தின் அடி","இணைக் கோடுகளுக்கு இடையிலான"]},
  kn:{law:["ಲಂಬ ದೂರ","ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ","ಲಂಬದ ಪಾದ","ಸಮಾಂತರ ರೇಖೆಗಳ ನಡುವಿನ"],
    ex:{house:["ಮನೆಯಿಂದ","ಕಾಲುದಾರಿ"],rail:["ರೈಲು ಹಳಿ","ಹಳಿಗಳ"],roads:["ಛೇದಕ","ರಸ್ತೆಗಳು ಸೇರುವ"],laser:["ಲೇಸರ್"]},
    param:{c1:["ಸ್ಥಿರಾಂಕ"]},
    ldw:["ಲಂಬ ದೂರ","ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ","ಲಂಬದ ಪಾದ","ಸಮಾಂತರ ರೇಖೆಗಳ ನಡುವಿನ"]}
}
});
})(window.TB);
