// Geometric Proof: Two-Column Proofs, Congruence & the Centroid — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='geoproof', tx=TB.tr(ID);
const dist=(P,Q)=>Math.hypot(Q[0]-P[0],Q[1]-P[1]);
const WJ='⁠', V3=(a,b,c)=>a+WJ+b+WJ+c;   // three-letter names (A⁠B⁠D) joined invisibly
// steps (statements) per example; reasons are i18n keys r.<ex>.<i>
const NSTEP={scissors:3,roof:4,easel:4,well:4,truss:3,centroid:4};
TB.topic({
id:ID, subj:'math', ord:136, short:"⇒ … ∴ □",
hint:["angle","length"],
formula:'P ⇒ Q ⇒ … ∴ □',
route:[{kw:'gb',s:10}],   // proof words beat the triangle and constructions topics
params:{ a1:{l:'p.a1',u:'°',min:20,max:140,step:1,kind:'angle'}, a2:{l:'p.a2',u:'°',min:20,max:140,step:1,kind:'angle'}, s:{l:'p.s',u:'m',min:1,max:20,step:0.5,kind:'length'} },
examples:[
  {id:'scissors',set:{a1:40,a2:60,s:4}},
  {id:'roof',set:{a1:35,a2:55,s:8}},
  {id:'easel',set:{a1:40,a2:60,s:2}},
  {id:'well',set:{a1:60,a2:60,s:10}},
  {id:'truss',set:{a1:60,a2:50,s:6}},
  {id:'centroid',set:{a1:60,a2:70,s:9}}
],
calc(p){ const a1=clamp(+p.a1||40,1,179), a2r=clamp(+p.a2||40,1,179), a2=Math.min(a2r,175-a1), a3=180-a1-a2, s=Math.max(+p.s||1,0.1);
  const base=(B,ang1,ang2)=>{ const C=[B,0], k=B*Math.sin(ang2*RAD)/Math.sin((ang1+ang2)*RAD); return [[0,0],C,[k*Math.cos(ang1*RAD),k*Math.sin(ang1*RAD)]]; };
  const T=base(s,a1,a2);   // triangle A⁠B⁠C with ∠A = a1, ∠B = a2, AB = s
  const iso={b:(180-a1)/2, base:2*s*Math.sin(a1*RAD/2)};
  const hP=s/2*Math.tan(clamp(a1,5,85)*RAD), PA=Math.hypot(s/2,hP);
  const A=T[0],B=T[1],C=T[2], D=[(B[0]+C[0])/2,(B[1]+C[1])/2], G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  return {a1,a2,a3,s,T,iso,hP,PA,med:dist(A,D),AG:dist(A,G),GD:dist(G,D),bc:dist(B,C),ca:dist(C,A)}; },
vals(p,r,ex){ const A=v=>fmt(v,1)+'°', M=v=>fmt(v)+' m';
  if(ex.id==='scissors') return [['∠1 = ∠3',A(r.a1)],['∠2 = ∠4',A(180-r.a1)],['∠1 + ∠2',A(180)]];
  if(ex.id==='roof') return [['∠A, ∠B',A(r.a1)+', '+A(r.a2)],['∠C',A(r.a3)],[tx('v.sum'),A(r.a1+r.a2+r.a3)]];
  if(ex.id==='easel') return [['AB = AC',M(r.s)],['∠A',A(r.a1)],['∠B = ∠C',A(r.iso.b)],['BC',M(r.iso.base)]];
  if(ex.id==='well') return [['AB',M(r.s)],['AM = MB',M(r.s/2)],['PM',M(r.hP)],['PA = PB',M(r.PA)]];
  if(ex.id==='truss') return [['AB',M(r.s)],['BC, CA',M(r.bc)+', '+M(r.ca)],['∠A, ∠B, ∠C',[r.a1,r.a2,r.a3].map(A).join(', ')]];
  return [[tx('v.med')+' AD',M(r.med)],['AG',M(r.AG)],['GD',M(r.GD)],['AG : GD','2 : 1']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), A=v=>fmt(v,1)+'°', M=v=>fmt(v)+' m', id=ex.id;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages).
  const idea=S('idea');
  if(id==='scissors'){ out.push(S('sc1',{a:A(r.a1)})); out.push(idea);
    out.push(S('sc2',{a:fmt(r.a1,1),b:A(180-r.a1)}));
    out.push(S('sc3',{b:A(180-r.a1),bn:fmt(180-r.a1,1),a:A(r.a1)}));
    out.push(S('sc4')); return out; }
  if(id==='roof'){ out.push(S('rf1',{a:A(r.a1),b:A(r.a2)})); out.push(idea);
    out.push(S('rf2'));
    out.push(S('rf3',{a:fmt(r.a1,1),b:fmt(r.a2,1),c:A(r.a3)}));
    out.push(S('rf4')); return out; }
  if(id==='easel'){ out.push(S('es1',{s:M(r.s),a:A(r.a1)})); out.push(idea);
    out.push(S('es2'));
    out.push(S('es3',{a:fmt(r.a1,1),b:A(r.iso.b)}));
    out.push(S('es4')); return out; }
  if(id==='well'){ out.push(S('wl1',{s:M(r.s)})); out.push(idea);
    out.push(S('wl2',{h:M(r.s/2)}));
    out.push(S('wl3',{pa:M(r.PA)}));
    out.push(S('wl4')); return out; }
  if(id==='truss'){ out.push(S('tr1',{a:M(r.s),b:M(r.bc),c:M(r.ca)})); out.push(idea);
    out.push(S('tr2'));
    out.push(S('tr3',{a:A(r.a1),b:A(r.a2),c:A(r.a3)}));
    out.push(S('tr4')); return out; }
  out.push(S('ce1',{m:M(r.med)})); out.push(idea);
  out.push(S('ce2'));
  out.push(S('ce3',{ag:M(r.AG),gd:M(r.GD)}));
  out.push(S('ce4')); return out; },
talk(p,r,ex){ const o={a:fmt(r.a1,1),b:fmt(180-r.a1,1),c:fmt(r.a2,1),d:fmt(r.a3,1),s:fmt(r.s),e:fmt(r.iso.b,1),P:fmt(r.PA),m:fmt(r.med),g:fmt(r.AG),q:fmt(r.GD),bc:fmt(r.bc),ca:fmt(r.ca),
    abd:V3('A','B','D'),acd:V3('A','C','D'),pma:V3('P','M','A'),pmb:V3('P','M','B'),gde:V3('G','D','E'),gab:V3('G','A','B'),abc:V3('A','B','C'),pqr:V3('P','Q','R')};
  const n=NSTEP[ex.id], steps=[]; for(let i=1;i<=n;i++) steps.push(tx('r.'+ex.id+'.'+i,o));
  return [tx('t1.'+ex.id,o),tx('t.proof')+' '+steps.join(' · '),tx('t3.'+ex.id,o),tx('t.how')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, n=NSTEP[ex.id], ph=fin?1:(t%9)/9, shown=fin?n:Math.min(n,Math.floor(ph*(n+1.5)));
  sky(c,W,H); c.save();
  const fit=(pts,bx,by,bw,bh)=>{ const xs=pts.map(P=>P[0]), ys=pts.map(P=>P[1]); const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    const sc=Math.min(bw/Math.max(x1-x0,1e-6),bh/Math.max(y1-y0,1e-6)); const ox=bx+(bw-(x1-x0)*sc)/2, oy=by+(bh-(y1-y0)*sc)/2; return P=>[ox+(P[0]-x0)*sc,oy+(y1-P[1])*sc]; };
  const tri=(P,fill)=>{ c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.lineTo(...P[2]); c.closePath(); if(fill){ c.fillStyle=fill; c.globalAlpha=0.35; c.fill(); c.globalAlpha=1; } c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke(); };
  const tick=(P,Q,nT,col)=>{ const m=[(P[0]+Q[0])/2,(P[1]+Q[1])/2], L=dist(P,Q)||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L; c.strokeStyle=col; c.lineWidth=2.5; for(let i=0;i<nT;i++){ const o=(i-(nT-1)/2)*7; c.beginPath(); c.moveTo(m[0]+ux*o-uy*8,m[1]+uy*o+ux*8); c.lineTo(m[0]+ux*o+uy*8,m[1]+uy*o-ux*8); c.stroke(); } };
  const LB=(P,t2,dx,dy,col)=>label(c,t2,P[0]+dx,P[1]+dy,col||THEME.ink,14);
  let lines=[];
  if(ex.id==='scissors'){ const O=[300,280], a=r.a1*RAD, L=230;
    c.strokeStyle='#90a4ae'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(O[0]-L,O[1]); c.lineTo(O[0]+L,O[1]); c.stroke();
    c.strokeStyle='#b0bec5'; c.beginPath(); c.moveTo(O[0]-L*Math.cos(a),O[1]+L*Math.sin(a)); c.lineTo(O[0]+L*Math.cos(a),O[1]-L*Math.sin(a)); c.stroke(); c.lineCap='butt';
    [[0,a,THEME.force,'1'],[a,Math.PI,THEME.vel,'2'],[Math.PI,Math.PI+a,THEME.force,'3'],[Math.PI+a,2*Math.PI,THEME.vel,'4']].forEach(([s0,s1,col,nm],i)=>{ c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.arc(O[0],O[1],40+i%2*12,-s1,-s0); c.stroke(); const m=(s0+s1)/2; LB([O[0]+80*Math.cos(m),O[1]-80*Math.sin(m)],nm,0,0,col); });
    lines=[`∠1 + ∠2 = 180°`,`∠2 + ∠3 = 180°`,`∠1 = ∠3 = ${fmt(r.a1,1)}°`];
  } else if(ex.id==='roof'){ const S=fit(r.T,70,110,480,330), P=r.T.map(S); tri(P,'#ffcc80');
    const [A,B,C]=P; c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.moveTo(C[0]-200,C[1]); c.lineTo(C[0]+200,C[1]); c.stroke(); c.setLineDash([]);
    LB(A,'A',-14,14); LB(B,'B',14,14); LB(C,'C',0,-22); LB(A,fmt(r.a1,1)+'°',44,-14,THEME.force); LB(B,fmt(r.a2,1)+'°',-44,-14,THEME.vel);
    if(shown>=2){ LB(C,fmt(r.a1,1)+'°',-70,14,THEME.force); LB(C,fmt(r.a2,1)+'°',70,14,THEME.vel); LB(C,fmt(r.a3,1)+'°',0,30,THEME.good); }
    LB([C[0]+190,C[1]],'ℓ ∥ AB',0,-18,THEME.gold);
    lines=['ℓ ∥ AB',`∠A = ${fmt(r.a1,1)}°, ∠B = ${fmt(r.a2,1)}°`,`∠A + ∠C + ∠B = 180°`,`∠C = ${fmt(r.a3,1)}°`];
  } else if(ex.id==='easel'){ const h=r.s*Math.cos(r.a1*RAD/2), b=r.s*Math.sin(r.a1*RAD/2), pts=[[0,h],[-b,0],[b,0],[0,0]], S=fit(pts.slice(0,3),120,90,420,360), [A,B,C,D]=pts.map(S);
    tri([A,B,C],'#a5d6a7'); tick(A,B,1,THEME.gold); tick(A,C,1,THEME.gold);
    if(shown>=1){ c.setLineDash([6,5]); c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); c.moveTo(...A); c.lineTo(...D); c.stroke(); c.setLineDash([]); LB(D,'D',0,20,THEME.vel); }
    LB(A,'A',0,-20); LB(B,'B',-16,14); LB(C,'C',16,14); LB(A,fmt(r.a1,1)+'°',0,36,THEME.force);
    if(shown>=3){ LB(B,fmt(r.iso.b,1)+'°',46,-14,THEME.good); LB(C,fmt(r.iso.b,1)+'°',-46,-14,THEME.good); }
    lines=['AB = AC = '+fmt(r.s)+' m','∠B⁠A⁠D = ∠C⁠A⁠D, AD = AD','△'+V3('A','B','D')+' ≅ △'+V3('A','C','D')+' (S⁠A⁠S)','∠B = ∠C = '+fmt(r.iso.b,1)+'°'];
  } else if(ex.id==='well'){ const pts=[[-r.s/2,0],[r.s/2,0],[0,r.hP],[0,0]], S=fit(pts.slice(0,3),90,100,460,330), [A,B,P,M]=pts.map(S);
    c.fillStyle='#7cb342'; c.fillRect(0,A[1]+20,W,H); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke();
    c.setLineDash([6,5]); c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(M[0],Math.min(P[1],M[1])-30); c.lineTo(M[0],M[1]+18); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.strokeRect(M[0],M[1]-12,12,12); tick(A,M,1,THEME.gold); tick(M,B,1,THEME.gold);
    if(shown>=3){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(...A); c.lineTo(...P); c.lineTo(...B); c.stroke(); tick(A,P,2,THEME.force); tick(B,P,2,THEME.force); }
    c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🏠',A[0],A[1]-18); c.fillText('🏠',B[0],B[1]-18); c.fillText('⛲',P[0],P[1]-6);
    LB(A,'A',-20,16); LB(B,'B',20,16); LB(M,'M',0,22,THEME.vel); LB(P,'P',22,-14,THEME.force);
    lines=['AM = MB = '+fmt(r.s/2)+' m','∠'+V3('P','M','A')+' = ∠'+V3('P','M','B')+' = 90°, PM = PM','△'+V3('P','M','A')+' ≅ △'+V3('P','M','B')+' (S⁠A⁠S)','PA = PB = '+fmt(r.PA)+' m'];
  } else if(ex.id==='truss'){ const T2=r.T.map(P=>[P[0]+r.s*1.25,P[1]]), S=fit(r.T.concat(T2),60,120,520,300), P1=r.T.map(S), P2=T2.map(S);
    tri(P1,'#90caf9'); tri(P2,'#90caf9'); [[0,1,1],[1,2,2],[2,0,3]].forEach(([i,j,nT])=>{ if(shown>=1){ tick(P1[i],P1[j],nT,THEME.gold); tick(P2[i],P2[j],nT,THEME.gold); } });
    ['A','B','C'].forEach((L,i)=>{ LB(P1[i],L,i===1?14:-14,i===2?-20:14); LB(P2[i],['P','Q','R'][i],i===1?14:-14,i===2?-20:14); });
    lines=['AB = PQ, BC = QR, CA = RP','△'+V3('A','B','C')+' ≅ △'+V3('P','Q','R')+' (S⁠S⁠S)','∠A = ∠P = '+fmt(r.a1,1)+'°, ∠B = ∠Q = '+fmt(r.a2,1)+'°'];
  } else { const S=fit(r.T,90,100,460,360), [A,B,C]=r.T.map(S), D=[(B[0]+C[0])/2,(B[1]+C[1])/2], E=[(A[0]+C[0])/2,(A[1]+C[1])/2], G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
    tri([A,B,C],'#ce93d8'); c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); c.moveTo(...A); c.lineTo(...D); c.moveTo(...B); c.lineTo(...E); c.stroke();
    if(shown>=1){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(...D); c.lineTo(...E); c.stroke(); }
    c.fillStyle=THEME.force; c.beginPath(); c.arc(G[0],G[1],7,0,7); c.fill();
    LB(A,'A',-14,14); LB(B,'B',14,14); LB(C,'C',0,-20); LB(D,'D',18,0,THEME.vel); LB(E,'E',-18,0,THEME.vel); LB(G,'G',0,-20,THEME.force);
    lines=['DE ∥ AB, DE = ½ AB','△'+V3('G','D','E')+' ∼ △'+V3('G','A','B'),'GD : GA = DE : AB = 1 : 2','AG = ⅔ AD = '+fmt(r.AG)+' m'];
  }
  // the statement column: each line gets a tick as the proof advances
  const bx=W-370, by=40; c.fillStyle=THEME.panel; rr(c,bx,by,350,lines.length*40+20,12); c.fill();
  c.font='700 15px '+CF; c.textAlign='left'; c.textBaseline='middle';
  lines.forEach((l,i)=>{ const on=i<shown; c.fillStyle=on?THEME.ink:THEME.muted; c.globalAlpha=on?1:0.35; c.fillText((i+1)+'. '+l,bx+14,by+30+i*40,300); c.globalAlpha=1; if(on){ c.fillStyle=THEME.good; c.fillText('✓',bx+322,by+30+i*40); } });
  c.restore(); },
problems(p,r,ex){ const F=v=>fmt(v), A=v=>fmt(v,1); let cur;
  if(ex.id==='scissors') cur={from:true,q:tx('q1.scissors',{a:A(r.a1)}),steps:[tx('s.lin'),`∠2 = 180° − ${A(r.a1)}° = ${A(180-r.a1)}°`,tx('s.vert')],ans:`∠2 = ∠4 = ${A(180-r.a1)}°, ∠3 = ${A(r.a1)}°`};
  else if(ex.id==='roof') cur={from:true,q:tx('q1.roof',{a:A(r.a1),b:A(r.a2)}),steps:[tx('s.sum'),`∠C = 180° − ${A(r.a1)}° − ${A(r.a2)}°`],ans:`${A(r.a3)}°`};
  else if(ex.id==='easel') cur={from:true,q:tx('q1.easel',{a:A(r.a1)}),steps:[tx('s.iso'),`∠B = ∠C = (180° − ${A(r.a1)}°) ÷ 2`],ans:`${A(r.iso.b)}°`};
  else if(ex.id==='well') cur={from:true,q:tx('q1.well',{s:F(r.s),h:F(r.hP)}),steps:[tx('s.pb'),`PA = √(${F(r.s/2)}² + ${F(r.hP)}²)`],ans:`PA = PB = ${F(r.PA)} m`};
  else if(ex.id==='truss') cur={from:true,q:tx('q1.truss',{s:F(r.s),b:F(r.bc),c:F(r.ca)}),steps:[tx('s.sss'),'△'+V3('A','B','C')+' ≅ △'+V3('P','Q','R')],ans:`∠P = ${A(r.a1)}°`};
  else cur={from:true,q:tx('q1.centroid',{m:F(r.med)}),steps:['AG : GD = 2 : 1',`AG = ⅔ × ${F(r.med)} = ${F(r.AG)} m`],ans:`AG = ${F(r.AG)} m, GD = ${F(r.GD)} m`};
  const x2=pick([35,48,62,75,110]);
  const q2={q:tx('q2',{x:x2}),steps:[tx('s.lin'),tx('s.vert')],ans:`${x2}°, ${180-x2}°, ${180-x2}°`};
  const a3=rint(30,80), b3=rint(30,70);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[tx('s.ext'),`${a3}° + ${b3}° = ${a3+b3}°`],ans:`${a3+b3}°`};
  const t4=pick([30,40,50,70,80]);
  const q4={q:tx('q4',{a:t4}),steps:[tx('s.iso'),`(180° − ${t4}°) ÷ 2 = ${(180-t4)/2}°`],ans:`${(180-t4)/2}°`};
  const c5=pick([1,2,3,4]); const q5={q:tx('q5.'+c5),steps:[tx('s5.'+c5),tx('s5b')],ans:['S⁠S⁠S','S⁠A⁠S','A⁠S⁠A','R⁠H⁠S'][c5-1]};
  const m6=pick([6,9,12,15]);
  const q6={q:tx('q6',{m:m6}),steps:['AG : GD = 2 : 1',`AG = ⅔ × ${m6} = ${m6*2/3}`],ans:`AG = ${m6*2/3} cm, GD = ${m6/3} cm`};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ nums.filter(n=>n.kind==='angle'&&n.v===180).forEach(n=>n.kind='used'); const A=nums.filter(n=>n.kind==='angle'), L=nums.filter(n=>n.kind==='length');
  if(A[0]) setP('a1',A[0].v); if(A[1]) setP('a2',A[1].v); if(L[0]) setP('s',L[0].v*(L[0].f||1)); },
tests:[
  ["en","two-column proof that vertically opposite angles are equal: scissors open at 40°","scissors",{"a1":40}],
  ["en","two-column proof: angles of a triangle add to 180°, roof truss with angles 35° and 55°","roof",{"a1":35,"a2":55}],
  ["en","prove the base angles of an isosceles triangle are equal: easel legs 2 m, apex 40°","easel",{"a1":40,"s":2}],
  ["en","prove the perpendicular bisector theorem: a well equidistant from two houses 10 m apart","well",{"s":10}],
  ["en","SSS congruence proof for a bridge truss with side 6 m","truss",{"s":6}],
  ["en","prove the medians meet at the centroid, median ratio 2:1","centroid",{}],
  ["es","demostración en dos columnas: los ángulos opuestos por el vértice son iguales, tijeras a 40°","scissors",{"a1":40}],
  ["hi","सिद्ध कीजिए कि समद्विबाहु त्रिभुज के आधार कोण बराबर हैं, शीर्ष कोण 40°","easel",{"a1":40}],
  ["te","త్రిభుజ కోణాల మొత్తం 180° అని నిరూపించండి: పైకప్పు కోణాలు 35°, 55°","roof",{"a1":35,"a2":55}],
  ["ta","சர்வசமம் என நிரூபிக்க: பாலத் தாங்கி முக்கோணம், பக்கம் 6 m","truss",{"s":6}],
  ["kn","ಲಂಬಾರ್ಧಕ ಪ್ರಮೇಯವನ್ನು ಸಾಧಿಸಿ: ಎರಡು ಮನೆಗಳಿಂದ ಸಮ ದೂರದ ಬಾವಿ, 10 m","well",{"s":10}]
],
i18n:{
 en:{
   "sw.idea":"A <b>proof</b> is a chain of steps. Each new fact needs a reason: something we were given, a definition, or a rule already proved. How the picture looks is never a reason.","sw.sc1":"Scissor blades cross like an X. One angle between them is {a} (degrees).","sw.sc2":"Angles side by side on a straight line add to 180°: the next angle is 180 − {a} = {b}.","sw.sc3":"The angle opposite also sits next to that {b} angle, so it is 180 − {bn} = <b>{a}</b>. Opposite angles are always <b>equal</b>.","sw.sc4":"Try it: open the scissors to 90°. All four angles become 90°.","sw.rf1":"A roof frame is a triangle. Its two bottom angles are {a} and {b}.","sw.rf2":"Draw a line through the top corner, parallel to the bottom (never meeting it). The two angles beside the top copy the bottom angles, and all three angles there make a straight line: 180°.","sw.rf3":"So the top angle is 180 − {a} − {b} = <b>{c}</b>. Every triangle's angles add up to 180°.","sw.rf4":"Try it: make both bottom angles bigger. The top angle gets smaller to keep the total at 180°.","sw.es1":"An easel has two equal legs, each {s} (metres), with {a} between them at the top.","sw.es2":"Split the top angle in half with a line down the middle. The two halves are <b>congruent</b> (exactly the same shape and size): equal leg, equal half-angle and a shared middle line.","sw.es3":"So the two bottom angles are equal: (180 − {a}) ÷ 2 = <b>{b}</b> each.","sw.es4":"Try it: open the top angle wider. Both bottom angles shrink together, always equal.","sw.wl1":"Two houses, A and B, are {s} (metres) apart. A well P is dug on the line that crosses AB at its middle, at a right angle.","sw.wl2":"The two triangles P-middle-A and P-middle-B are <b>congruent</b> (exactly the same shape and size): equal halves of {h}, a right angle each, and a shared side.","sw.wl3":"So the well is the same distance from both houses: PA = PB ≈ <b>{pa}</b>. Fair for both!","sw.wl4":"Try it: change the angle. P moves up or down the middle line, but stays equally far from A and B.","sw.tr1":"A bridge frame uses triangles with sides {a}, {b} and {c} (metres).","sw.tr2":"If two triangles have the same three sides, they are <b>congruent</b> (exactly the same shape and size). This is the side-side-side rule.","sw.tr3":"So these three lengths fix the angles too: {a}, {b} and {c}. A triangle frame <b>cannot change shape</b>, which is why bridges use triangles.","sw.tr4":"Try it: change the angles. A new triangle appears, but each set of three sides gives only one shape.","sw.ce1":"A median joins a corner of a triangle to the middle of the opposite side. Median AD is {m} (metres) long.","sw.ce2":"The three medians all cross at one point G, the <b>centroid</b>: the balance point of a triangle-shaped plate. The proof uses similar triangles (same shape, different size).","sw.ce3":"G cuts the median 2 : 1: AG ≈ {ag} and GD ≈ {gd}. AG is <b>twice</b> GD.","sw.ce4":"Try it: change the angles. The triangle changes, but G always splits every median 2 : 1.",
  "name":"Geometric Proof: Two-Column Proofs & Congruence",
  "fsub":"each statement has a reason: given, definition, postulate or an earlier theorem · triangles congruent by S⁠S⁠S, S⁠A⁠S, A⁠S⁠A, R⁠H⁠S · medians meet at the centroid",
  "idea":"A proof is a chain: start from what is given, and justify every new statement with a definition, a postulate or a theorem already proved.",
  "p.a1":"angle 1","p.a2":"angle 2","p.s":"side s",
  "ex.scissors":"✂️ Scissors: vertical angles","ex.roof":"🏠 Roof truss: angle sum of a triangle","ex.easel":"🎨 Easel: isosceles base angles","ex.well":"⛲ Well between two houses: perpendicular bisector","ex.truss":"🌉 Bridge truss: S⁠S⁠S congruence","ex.centroid":"✏️ Medians meet at the centroid",
  "v.sum":"angle sum","v.med":"median",
  "t1.scissors":"The blades cross at {a}°. The angles opposite each other are both {a}°; the other pair are both {b}°.",
  "t1.roof":"Truss angles {a}° and {c}°, so the top angle is {d}°: the three angles always add to 180°.",
  "t1.easel":"Equal legs of {s} m and apex {a}°, so each base angle is {e}°.",
  "t1.well":"The well P is on the perpendicular bisector of AB, so it is the same distance, {P} m, from both houses.",
  "t1.truss":"Two triangles with sides {s} m, {bc} m and {ca} m: the same three sides fix the same triangle, so a triangle truss cannot change shape.",
  "t1.centroid":"Median AD = {m} m; the centroid G divides it as AG = {g} m and GD = {q} m: exactly 2 : 1.",
  "t.proof":"Proof (statement — reason):",
  "r.scissors.1":"∠1 + ∠2 = 180° — linear pair","r.scissors.2":"∠2 + ∠3 = 180° — linear pair","r.scissors.3":"∠1 = ∠3 — subtract ∠2 from equals",
  "r.roof.1":"draw ℓ through C parallel to AB — parallel postulate","r.roof.2":"the angles at C next to ℓ equal ∠A and ∠B — alternate angles","r.roof.3":"the three angles at C make a straight line — 180°","r.roof.4":"so ∠A + ∠B + ∠C = 180°",
  "r.easel.1":"draw AD bisecting ∠A — construction","r.easel.2":"AB = AC — given; AD = AD — common side","r.easel.3":"△{abd} ≅ △{acd} — S⁠A⁠S","r.easel.4":"∠B = ∠C — corresponding parts of congruent triangles",
  "r.well.1":"AM = MB — M is the midpoint","r.well.2":"∠{pma} = ∠{pmb} = 90°, PM common","r.well.3":"△{pma} ≅ △{pmb} — S⁠A⁠S","r.well.4":"PA = PB — corresponding parts",
  "r.truss.1":"AB = PQ, BC = QR, CA = RP — measured","r.truss.2":"△{abc} ≅ △{pqr} — S⁠S⁠S","r.truss.3":"all corresponding angles are equal",
  "r.centroid.1":"D, E midpoints, so DE ∥ AB and DE = ½ AB — mid-point theorem","r.centroid.2":"△{gde} ∼ △{gab} — alternate angles (A⁠A)","r.centroid.3":"GD : GA = 1 : 2 — similar triangles","r.centroid.4":"the same holds for every median, so all three pass through G",
  "t3.scissors":"Ask: if one angle is 90°, what are the other three? (All 90°: the lines are perpendicular.)",
  "t3.roof":"Ask: can a triangle have two obtuse angles? (No: they alone would add to more than 180°.)",
  "t3.easel":"Converse: if two angles of a triangle are equal, the sides opposite them are equal.",
  "t3.well":"Converse: any point the same distance from A and B lies on the perpendicular bisector. That is how a well can serve two houses fairly.",
  "t3.truss":"Congruence tests: S⁠S⁠S, S⁠A⁠S, A⁠S⁠A (or A⁠A⁠S) and R⁠H⁠S. A⁠A⁠A only gives similar triangles, and S⁠S⁠A does not work in general.",
  "t3.centroid":"The centroid is the balance point of a triangle-shaped plate: it lies 2/3 of the way down every median.",
  "t.how":"Two-column or flow-chart proofs list every statement with its reason; no step may rely on how the picture looks.",
  "q1.scissors":"On the board: two lines cross and ∠1 = {a}°. Find ∠2, ∠3 and ∠4.","s.lin":"Angles on a straight line add to 180° (linear pair)","s.vert":"Vertically opposite angles are equal",
  "q1.roof":"On the board: a triangle has ∠A = {a}° and ∠B = {b}°. Find ∠C and give the reason.","s.sum":"Angle sum of a triangle is 180°",
  "q1.easel":"On the board: an isosceles triangle has apex angle {a}°. Find the base angles.","s.iso":"The base angles of an isosceles triangle are equal",
  "q1.well":"On the board: two houses are {s} m apart; the well is {h} m from their midpoint, on the perpendicular bisector. How far is it from each house?","s.pb":"Points on the perpendicular bisector are equidistant from A and B",
  "q1.truss":"On the board: △A⁠B⁠C and △P⁠Q⁠R both have sides {s} m, {b} m and {c} m. Are they congruent, and what is ∠P?","s.sss":"Three pairs of equal sides: S⁠S⁠S",
  "q1.centroid":"On the board: median AD = {m} m. Find AG and GD.",
  "q2":"Two lines cross. One angle is {x}°. Find the other three angles.",
  "q3":"An exterior angle of a triangle is formed at C. The interior opposite angles are {a}° and {b}°. Find the exterior angle.","s.ext":"Exterior angle = sum of the two interior opposite angles",
  "q4":"An isosceles triangle has an apex angle of {a}°. Find each base angle.",
  "q5.1":"Two triangles have all three sides equal in pairs. Which test shows they are congruent?","s5.1":"Three sides","q5.2":"Two sides and the angle between them are equal. Which test?","s5.2":"Side, included angle, side",
  "q5.3":"Two angles and the side between them are equal. Which test?","s5.3":"Angle, included side, angle","q5.4":"Two right triangles have equal hypotenuses and one equal side. Which test?","s5.4":"Right angle, hypotenuse, side","s5b":"Match the given parts to a congruence test",
  "q6":"A median of a triangle is {m} cm. How far is the centroid from the vertex and from the midpoint of the side?"
 },
 es:{
   "sw.idea":"Una <b>demostración</b> es una cadena de pasos. Cada dato nuevo necesita una razón: algo que nos dieron, una definición o una regla ya demostrada. Cómo se ve el dibujo nunca es una razón.","sw.sc1":"Las hojas de las tijeras se cruzan como una X. Un ángulo entre ellas mide {a} (grados).","sw.sc2":"Los ángulos uno al lado del otro sobre una recta suman 180°: el ángulo de al lado es 180 − {a} = {b}.","sw.sc3":"El ángulo opuesto también está al lado de ese ángulo de {b}, así que mide 180 − {bn} = <b>{a}</b>. Los ángulos opuestos siempre son <b>iguales</b>.","sw.sc4":"Pruébalo: abre las tijeras a 90°. Los cuatro ángulos pasan a medir 90°.","sw.rf1":"La estructura de un tejado es un triángulo. Sus dos ángulos de abajo miden {a} y {b}.","sw.rf2":"Traza una recta por la esquina de arriba, paralela a la base (nunca se cruzan). Los dos ángulos junto a la esquina de arriba copian los ángulos de abajo, y los tres ángulos de ahí forman una línea recta: 180°.","sw.rf3":"Así que el ángulo de arriba mide 180 − {a} − {b} = <b>{c}</b>. Los ángulos de todo triángulo suman 180°.","sw.rf4":"Pruébalo: agranda los dos ángulos de abajo. El de arriba se hace más pequeño para que el total siga siendo 180°.","sw.es1":"Un caballete tiene dos patas iguales, de {s} (metros) cada una, con {a} entre ellas arriba.","sw.es2":"Divide el ángulo de arriba por la mitad con una línea por el centro. Las dos mitades son <b>congruentes</b> (exactamente con la misma forma y tamaño): pata igual, medio ángulo igual y una línea central compartida.","sw.es3":"Así que los dos ángulos de abajo son iguales: (180 − {a}) ÷ 2 = <b>{b}</b> cada uno.","sw.es4":"Pruébalo: abre más el ángulo de arriba. Los dos ángulos de abajo se encogen juntos, siempre iguales.","sw.wl1":"Dos casas, A y B, están a {s} (metros) de distancia. Se cava un pozo P en la recta que corta AB por su punto medio, en ángulo recto.","sw.wl2":"Los dos triángulos P-punto medio-A y P-punto medio-B son <b>congruentes</b> (exactamente con la misma forma y tamaño): mitades iguales de {h}, un ángulo recto cada uno y un lado compartido.","sw.wl3":"Así que el pozo está a la misma distancia de las dos casas: PA = PB ≈ <b>{pa}</b>. ¡Justo para las dos!","sw.wl4":"Pruébalo: cambia el ángulo. P sube o baja por la línea del medio, pero sigue a la misma distancia de A y B.","sw.tr1":"La estructura de un puente usa triángulos de lados {a}, {b} y {c} (metros).","sw.tr2":"Si dos triángulos tienen los mismos tres lados, son <b>congruentes</b> (exactamente con la misma forma y tamaño). Es la regla lado-lado-lado.","sw.tr3":"Así que estas tres longitudes fijan también los ángulos: {a}, {b} y {c}. Un marco triangular <b>no puede cambiar de forma</b>; por eso los puentes usan triángulos.","sw.tr4":"Pruébalo: cambia los ángulos. Aparece un triángulo nuevo, pero cada trío de lados da una sola forma.","sw.ce1":"Una mediana une una esquina de un triángulo con el punto medio del lado opuesto. La mediana AD mide {m} (metros).","sw.ce2":"Las tres medianas se cortan en un punto G, el <b>baricentro</b>: el punto de equilibrio de una placa con forma de triángulo. La demostración usa triángulos semejantes (misma forma, distinto tamaño).","sw.ce3":"G corta la mediana en 2 : 1: AG ≈ {ag} y GD ≈ {gd}. AG es el <b>doble</b> de GD.","sw.ce4":"Pruébalo: cambia los ángulos. El triángulo cambia, pero G siempre divide cada mediana en 2 : 1.",
  "name":"Demostración geométrica: dos columnas y congruencia",
  "fsub":"cada afirmación tiene una razón: dato, definición, postulado o teorema anterior · triángulos congruentes por L⁠L⁠L, L⁠A⁠L, A⁠L⁠A, R⁠H⁠S · las medianas se cortan en el baricentro",
  "idea":"Una demostración es una cadena: parte de los datos y justifica cada nueva afirmación con una definición, un postulado o un teorema ya demostrado.",
  "p.a1":"ángulo 1","p.a2":"ángulo 2","p.s":"lado s",
  "ex.scissors":"✂️ Tijeras: ángulos opuestos por el vértice","ex.roof":"🏠 Cercha del techo: suma de ángulos","ex.easel":"🎨 Caballete: ángulos de la base del isósceles","ex.well":"⛲ Pozo entre dos casas: mediatriz","ex.truss":"🌉 Armadura de puente: congruencia L⁠L⁠L","ex.centroid":"✏️ Las medianas se cortan en el baricentro",
  "v.sum":"suma de ángulos","v.med":"mediana",
  "t1.scissors":"Las hojas se cruzan a {a}°. Los ángulos opuestos miden ambos {a}°; el otro par, ambos {b}°.",
  "t1.roof":"Ángulos de la cercha {a}° y {c}°, así que el de arriba mide {d}°: los tres siempre suman 180°.",
  "t1.easel":"Patas iguales de {s} m y vértice de {a}°, así que cada ángulo de la base mide {e}°.",
  "t1.well":"El pozo P está en la mediatriz de AB, así que está a la misma distancia, {P} m, de las dos casas.",
  "t1.truss":"Dos triángulos con lados {s} m, {bc} m y {ca} m: los mismos tres lados fijan el mismo triángulo, por eso una armadura triangular no cambia de forma.",
  "t1.centroid":"Mediana AD = {m} m; el baricentro G la divide en AG = {g} m y GD = {q} m: exactamente 2 : 1.",
  "t.proof":"Demostración (afirmación — razón):",
  "r.scissors.1":"∠1 + ∠2 = 180° — par lineal","r.scissors.2":"∠2 + ∠3 = 180° — par lineal","r.scissors.3":"∠1 = ∠3 — restar ∠2 de iguales",
  "r.roof.1":"traza ℓ por C paralela a AB — postulado de las paralelas","r.roof.2":"los ángulos en C junto a ℓ son iguales a ∠A y ∠B — alternos internos","r.roof.3":"los tres ángulos en C forman un llano — 180°","r.roof.4":"por tanto ∠A + ∠B + ∠C = 180°",
  "r.easel.1":"traza AD bisectriz de ∠A — construcción","r.easel.2":"AB = AC — dato; AD = AD — lado común","r.easel.3":"△{abd} ≅ △{acd} — L⁠A⁠L","r.easel.4":"∠B = ∠C — partes correspondientes de triángulos congruentes",
  "r.well.1":"AM = MB — M es el punto medio","r.well.2":"∠{pma} = ∠{pmb} = 90°, PM común","r.well.3":"△{pma} ≅ △{pmb} — L⁠A⁠L","r.well.4":"PA = PB — partes correspondientes",
  "r.truss.1":"AB = PQ, BC = QR, CA = RP — medidos","r.truss.2":"△{abc} ≅ △{pqr} — L⁠L⁠L","r.truss.3":"todos los ángulos correspondientes son iguales",
  "r.centroid.1":"D, E puntos medios, así que DE ∥ AB y DE = ½ AB — teorema del punto medio","r.centroid.2":"△{gde} ∼ △{gab} — ángulos alternos (AA)","r.centroid.3":"GD : GA = 1 : 2 — triángulos semejantes","r.centroid.4":"lo mismo vale para cada mediana, así que las tres pasan por G",
  "t3.scissors":"Pregunta: si un ángulo mide 90°, ¿cuánto miden los otros tres? (Todos 90°: las rectas son perpendiculares.)",
  "t3.roof":"Pregunta: ¿puede un triángulo tener dos ángulos obtusos? (No: solos ya sumarían más de 180°.)",
  "t3.easel":"Recíproco: si dos ángulos de un triángulo son iguales, los lados opuestos a ellos son iguales.",
  "t3.well":"Recíproco: todo punto a igual distancia de A y B está en la mediatriz. Así un pozo sirve a dos casas por igual.",
  "t3.truss":"Criterios de congruencia: L⁠L⁠L, L⁠A⁠L, A⁠L⁠A (o A⁠A⁠L) y R⁠H⁠S (hipotenusa-cateto). A⁠A⁠A solo da triángulos semejantes, y L⁠L⁠A no sirve en general.",
  "t3.centroid":"El baricentro es el punto de equilibrio de una placa triangular: está a 2/3 del vértice en cada mediana.",
  "t.how":"Las demostraciones en dos columnas o en diagrama de flujo escriben cada afirmación con su razón; ningún paso puede depender de cómo se ve el dibujo.",
  "q1.scissors":"En la pizarra: dos rectas se cortan y ∠1 = {a}°. Halla ∠2, ∠3 y ∠4.","s.lin":"Los ángulos sobre una recta suman 180° (par lineal)","s.vert":"Los ángulos opuestos por el vértice son iguales",
  "q1.roof":"En la pizarra: un triángulo tiene ∠A = {a}° y ∠B = {b}°. Halla ∠C y da la razón.","s.sum":"Los ángulos de un triángulo suman 180°",
  "q1.easel":"En la pizarra: un triángulo isósceles tiene un ángulo en el vértice de {a}°. Halla los ángulos de la base.","s.iso":"Los ángulos de la base de un triángulo isósceles son iguales",
  "q1.well":"En la pizarra: dos casas están a {s} m; el pozo está a {h} m de su punto medio, sobre la mediatriz. ¿A qué distancia está de cada casa?","s.pb":"Los puntos de la mediatriz equidistan de A y B",
  "q1.truss":"En la pizarra: △A⁠B⁠C y △P⁠Q⁠R tienen lados {s} m, {b} m y {c} m. ¿Son congruentes? ¿Cuánto mide ∠P?","s.sss":"Tres pares de lados iguales: L⁠L⁠L",
  "q1.centroid":"En la pizarra: la mediana AD mide {m} m. Halla AG y GD.",
  "q2":"Dos rectas se cortan. Un ángulo mide {x}°. Halla los otros tres.",
  "q3":"Se forma un ángulo exterior en C. Los ángulos interiores no adyacentes miden {a}° y {b}°. Halla el ángulo exterior.","s.ext":"Ángulo exterior = suma de los dos interiores no adyacentes",
  "q4":"Un triángulo isósceles tiene un ángulo en el vértice de {a}°. Halla cada ángulo de la base.",
  "q5.1":"Dos triángulos tienen los tres lados iguales dos a dos. ¿Qué criterio prueba que son congruentes?","s5.1":"Tres lados","q5.2":"Dos lados y el ángulo comprendido son iguales. ¿Qué criterio?","s5.2":"Lado, ángulo comprendido, lado",
  "q5.3":"Dos ángulos y el lado comprendido son iguales. ¿Qué criterio?","s5.3":"Ángulo, lado comprendido, ángulo","q5.4":"Dos triángulos rectángulos tienen hipotenusas iguales y un cateto igual. ¿Qué criterio?","s5.4":"Ángulo recto, hipotenusa, cateto","s5b":"Relaciona los datos con un criterio de congruencia",
  "q6":"Una mediana de un triángulo mide {m} cm. ¿A qué distancia está el baricentro del vértice y del punto medio del lado?"
 },
 hi:{
   "sw.idea":"<b>उपपत्ति</b> कदमों की एक शृंखला है। हर नए तथ्य को एक कारण चाहिए: जो हमें दिया गया था, कोई परिभाषा, या पहले से सिद्ध कोई नियम। चित्र कैसा दिखता है, यह कभी कारण नहीं होता।","sw.sc1":"कैंची के फल X की तरह एक-दूसरे को काटते हैं। उनके बीच एक कोण {a} (डिग्री) है।","sw.sc2":"सीधी रेखा पर अगल-बगल के कोण जुड़कर 180° होते हैं: अगला कोण 180 − {a} = {b} है।","sw.sc3":"सामने वाला कोण भी उसी {b} वाले कोण के बगल में है, इसलिए वह 180 − {bn} = <b>{a}</b> है। शीर्षाभिमुख कोण हमेशा <b>बराबर</b> होते हैं।","sw.sc4":"करके देखो: कैंची को 90° तक खोलो। चारों कोण 90° हो जाते हैं।","sw.rf1":"छत का ढाँचा एक त्रिभुज है। उसके नीचे के दो कोण {a} और {b} हैं।","sw.rf2":"ऊपर वाले कोने से होकर नीचे की भुजा के समांतर (उससे कभी न मिलने वाली) एक रेखा खींचो। ऊपर के बगल वाले दो कोण नीचे के कोणों के बराबर होते हैं, और वहाँ के तीनों कोण मिलकर सीधी रेखा बनाते हैं: 180°।","sw.rf3":"इसलिए ऊपर का कोण 180 − {a} − {b} = <b>{c}</b> है। हर त्रिभुज के कोणों का योग 180° होता है।","sw.rf4":"करके देखो: नीचे के दोनों कोण बड़े करो। कुल 180° रखने के लिए ऊपर का कोण छोटा हो जाता है।","sw.es1":"एक चित्रफलक के दो बराबर पैर हैं, हर एक {s} (मीटर), और ऊपर उनके बीच {a} का कोण है।","sw.es2":"बीच से नीचे जाती एक रेखा से ऊपर के कोण को आधा बाँटो। दोनों आधे भाग <b>सर्वांगसम</b> (बिल्कुल एक जैसे आकार और माप के) हैं: बराबर पैर, बराबर आधा कोण और एक साझी बीच वाली रेखा।","sw.es3":"इसलिए नीचे के दोनों कोण बराबर हैं: हर एक (180 − {a}) ÷ 2 = <b>{b}</b>।","sw.es4":"करके देखो: ऊपर का कोण और खोलो। नीचे के दोनों कोण साथ-साथ छोटे होते हैं, हमेशा बराबर।","sw.wl1":"दो घर, A और B, {s} (मीटर) दूर हैं। एक कुआँ P उस रेखा पर खोदा जाता है जो AB को उसके बीच में समकोण पर काटती है।","sw.wl2":"दोनों त्रिभुज P-मध्य-A और P-मध्य-B <b>सर्वांगसम</b> (बिल्कुल एक जैसे आकार और माप के) हैं: {h} के बराबर आधे भाग, हर एक में समकोण, और एक साझी भुजा।","sw.wl3":"इसलिए कुआँ दोनों घरों से बराबर दूरी पर है: PA = PB ≈ <b>{pa}</b>। दोनों के लिए बराबर!","sw.wl4":"करके देखो: कोण बदलो। P बीच वाली रेखा पर ऊपर-नीचे खिसकता है, पर A और B से बराबर दूर रहता है।","sw.tr1":"पुल का ढाँचा {a}, {b} और {c} (मीटर) भुजाओं वाले त्रिभुजों से बना है।","sw.tr2":"अगर दो त्रिभुजों की तीनों भुजाएँ बराबर हों, तो वे <b>सर्वांगसम</b> (बिल्कुल एक जैसे आकार और माप के) होते हैं। यह भुजा-भुजा-भुजा नियम है।","sw.tr3":"इसलिए ये तीन लंबाइयाँ कोण भी तय कर देती हैं: {a}, {b} और {c}। त्रिभुज वाला ढाँचा <b>आकार नहीं बदल सकता</b>, इसीलिए पुलों में त्रिभुज लगाए जाते हैं।","sw.tr4":"करके देखो: कोण बदलो। एक नया त्रिभुज बनता है, पर तीन भुजाओं का हर समूह सिर्फ़ एक ही आकार देता है।","sw.ce1":"माध्यिका त्रिभुज के एक कोने को सामने की भुजा के मध्य से जोड़ती है। माध्यिका AD की लंबाई {m} (मीटर) है।","sw.ce2":"तीनों माध्यिकाएँ एक बिंदु G पर काटती हैं, यह <b>केन्द्रक</b> है: त्रिभुज के आकार की प्लेट का संतुलन बिंदु। उपपत्ति में समरूप त्रिभुज (एक जैसा आकार, अलग माप) काम आते हैं।","sw.ce3":"G माध्यिका को 2 : 1 में काटता है: AG ≈ {ag} और GD ≈ {gd}। AG, GD का <b>दोगुना</b> है।","sw.ce4":"करके देखो: कोण बदलो। त्रिभुज बदलता है, पर G हर माध्यिका को हमेशा 2 : 1 में बाँटता है।",
  "name":"ज्यामितीय उपपत्ति: दो-स्तंभ उपपत्ति और सर्वांगसमता",
  "fsub":"हर कथन का कारण: दिया हुआ, परिभाषा, अभिधारणा या पहले सिद्ध प्रमेय · त्रिभुज सर्वांगसम: S⁠S⁠S, S⁠A⁠S, A⁠S⁠A, R⁠H⁠S · माध्यिकाएँ केन्द्रक पर मिलती हैं",
  "idea":"उपपत्ति एक शृंखला है: दिए हुए से शुरू कीजिए और हर नए कथन को किसी परिभाषा, अभिधारणा या पहले सिद्ध प्रमेय से उचित ठहराइए।",
  "p.a1":"कोण 1","p.a2":"कोण 2","p.s":"भुजा s",
  "ex.scissors":"✂️ कैंची: शीर्षाभिमुख कोण","ex.roof":"🏠 छत का ढाँचा: त्रिभुज के कोणों का योग","ex.easel":"🎨 चित्रफलक: समद्विबाहु के आधार कोण","ex.well":"⛲ दो घरों के बीच कुआँ: लंब समद्विभाजक","ex.truss":"🌉 पुल का ढाँचा: S⁠S⁠S सर्वांगसमता","ex.centroid":"✏️ माध्यिकाएँ केन्द्रक पर मिलती हैं",
  "v.sum":"कोणों का योग","v.med":"माध्यिका",
  "t1.scissors":"फलक {a}° पर काटते हैं। आमने-सामने के कोण दोनों {a}° हैं; दूसरा युग्म दोनों {b}°।",
  "t1.roof":"ढाँचे के कोण {a}° और {c}°, इसलिए ऊपरी कोण {d}°: तीनों कोणों का योग हमेशा 180°।",
  "t1.easel":"बराबर टाँगें {s} m और शीर्ष कोण {a}°, इसलिए हर आधार कोण {e}°।",
  "t1.well":"कुआँ P, AB के लंब समद्विभाजक पर है, इसलिए वह दोनों घरों से समान दूरी, {P} m, पर है।",
  "t1.truss":"दो त्रिभुज जिनकी भुजाएँ {s} m, {bc} m और {ca} m: वही तीन भुजाएँ वही त्रिभुज तय करती हैं, इसलिए त्रिभुजाकार ढाँचा आकार नहीं बदलता।",
  "t1.centroid":"माध्यिका AD = {m} m; केन्द्रक G उसे AG = {g} m और GD = {q} m में बाँटता है: ठीक 2 : 1।",
  "t.proof":"उपपत्ति (कथन — कारण):",
  "r.scissors.1":"∠1 + ∠2 = 180° — रैखिक युग्म","r.scissors.2":"∠2 + ∠3 = 180° — रैखिक युग्म","r.scissors.3":"∠1 = ∠3 — बराबरों में से ∠2 घटाइए",
  "r.roof.1":"C से AB के समांतर ℓ खींचिए — समांतर अभिधारणा","r.roof.2":"ℓ के पास C पर बने कोण ∠A और ∠B के बराबर — एकांतर कोण","r.roof.3":"C पर तीनों कोण एक सरल रेखा बनाते हैं — 180°","r.roof.4":"अतः ∠A + ∠B + ∠C = 180°",
  "r.easel.1":"∠A को समद्विभाजित करती AD खींचिए — रचना","r.easel.2":"AB = AC — दिया है; AD = AD — उभयनिष्ठ भुजा","r.easel.3":"△{abd} ≅ △{acd} — S⁠A⁠S","r.easel.4":"∠B = ∠C — सर्वांगसम त्रिभुजों के संगत भाग",
  "r.well.1":"AM = MB — M मध्य-बिंदु है","r.well.2":"∠{pma} = ∠{pmb} = 90°, PM उभयनिष्ठ","r.well.3":"△{pma} ≅ △{pmb} — S⁠A⁠S","r.well.4":"PA = PB — संगत भाग",
  "r.truss.1":"AB = PQ, BC = QR, CA = RP — मापा गया","r.truss.2":"△{abc} ≅ △{pqr} — S⁠S⁠S","r.truss.3":"सभी संगत कोण बराबर हैं",
  "r.centroid.1":"D, E मध्य-बिंदु, इसलिए DE ∥ AB और DE = ½ AB — मध्य-बिंदु प्रमेय","r.centroid.2":"△{gde} ∼ △{gab} — एकांतर कोण (A⁠A)","r.centroid.3":"GD : GA = 1 : 2 — समरूप त्रिभुज","r.centroid.4":"यही हर माध्यिका के लिए सत्य है, इसलिए तीनों G से गुज़रती हैं",
  "t3.scissors":"पूछिए: यदि एक कोण 90° हो तो बाकी तीन? (सभी 90°: रेखाएँ लंब हैं।)",
  "t3.roof":"पूछिए: क्या त्रिभुज में दो अधिक कोण हो सकते हैं? (नहीं: वे अकेले ही 180° से अधिक हो जाएँगे।)",
  "t3.easel":"विलोम: यदि त्रिभुज के दो कोण बराबर हों, तो उनके सामने की भुजाएँ बराबर होती हैं।",
  "t3.well":"विलोम: A और B से समान दूरी वाला हर बिंदु लंब समद्विभाजक पर होता है। ऐसे एक कुआँ दो घरों की बराबर सेवा करता है।",
  "t3.truss":"सर्वांगसमता कसौटियाँ: S⁠S⁠S, S⁠A⁠S, A⁠S⁠A (या A⁠A⁠S) और R⁠H⁠S। A⁠A⁠A से केवल समरूप त्रिभुज मिलते हैं, और S⁠S⁠A सामान्यतः काम नहीं करता।",
  "t3.centroid":"केन्द्रक त्रिभुजाकार प्लेट का संतुलन बिंदु है: वह हर माध्यिका पर शीर्ष से 2/3 दूरी पर है।",
  "t.how":"दो-स्तंभ या प्रवाह-चित्र उपपत्ति हर कथन को उसके कारण के साथ लिखती है; कोई चरण चित्र के दिखने पर निर्भर नहीं हो सकता।",
  "q1.scissors":"बोर्ड पर: दो रेखाएँ काटती हैं और ∠1 = {a}°। ∠2, ∠3 और ∠4 ज्ञात कीजिए।","s.lin":"सरल रेखा पर कोणों का योग 180° (रैखिक युग्म)","s.vert":"शीर्षाभिमुख कोण बराबर होते हैं",
  "q1.roof":"बोर्ड पर: त्रिभुज में ∠A = {a}° और ∠B = {b}°। ∠C ज्ञात कीजिए और कारण दीजिए।","s.sum":"त्रिभुज के कोणों का योग 180° है",
  "q1.easel":"बोर्ड पर: समद्विबाहु त्रिभुज का शीर्ष कोण {a}° है। आधार कोण ज्ञात कीजिए।","s.iso":"समद्विबाहु त्रिभुज के आधार कोण बराबर होते हैं",
  "q1.well":"बोर्ड पर: दो घर {s} m दूर हैं; कुआँ उनके मध्य-बिंदु से {h} m दूर लंब समद्विभाजक पर है। वह हर घर से कितनी दूर है?","s.pb":"लंब समद्विभाजक के बिंदु A और B से समदूरस्थ होते हैं",
  "q1.truss":"बोर्ड पर: △A⁠B⁠C और △P⁠Q⁠R दोनों की भुजाएँ {s} m, {b} m और {c} m हैं। क्या वे सर्वांगसम हैं, और ∠P कितना है?","s.sss":"बराबर भुजाओं के तीन युग्म: S⁠S⁠S",
  "q1.centroid":"बोर्ड पर: माध्यिका AD = {m} m। AG और GD ज्ञात कीजिए।",
  "q2":"दो रेखाएँ काटती हैं। एक कोण {x}° है। बाकी तीन कोण ज्ञात कीजिए।",
  "q3":"त्रिभुज में C पर बहिष्कोण बना है। अंतः सम्मुख कोण {a}° और {b}° हैं। बहिष्कोण ज्ञात कीजिए।","s.ext":"बहिष्कोण = दोनों अंतः सम्मुख कोणों का योग",
  "q4":"समद्विबाहु त्रिभुज का शीर्ष कोण {a}° है। हर आधार कोण ज्ञात कीजिए।",
  "q5.1":"दो त्रिभुजों की तीनों भुजाएँ युग्मों में बराबर हैं। कौन-सी कसौटी सर्वांगसमता दिखाती है?","s5.1":"तीन भुजाएँ","q5.2":"दो भुजाएँ और उनके बीच का कोण बराबर हैं। कौन-सी कसौटी?","s5.2":"भुजा, अंतर्गत कोण, भुजा",
  "q5.3":"दो कोण और उनके बीच की भुजा बराबर हैं। कौन-सी कसौटी?","s5.3":"कोण, अंतर्गत भुजा, कोण","q5.4":"दो समकोण त्रिभुजों के कर्ण बराबर हैं और एक भुजा बराबर है। कौन-सी कसौटी?","s5.4":"समकोण, कर्ण, भुजा","s5b":"दिए गए भागों को किसी सर्वांगसमता कसौटी से मिलाइए",
  "q6":"त्रिभुज की एक माध्यिका {m} cm है। केन्द्रक शीर्ष से और भुजा के मध्य-बिंदु से कितनी दूर है?"
 },
 te:{
   "sw.idea":"<b>నిరూపణ</b> అంటే అడుగుల గొలుసు. ప్రతి కొత్త విషయానికి ఒక కారణం కావాలి: మనకు ఇచ్చినది, ఒక నిర్వచనం, లేదా ఇప్పటికే నిరూపించిన నియమం. బొమ్మ ఎలా కనిపిస్తుందనేది ఎప్పుడూ కారణం కాదు.","sw.sc1":"కత్తెర అంచులు X లాగా ఖండించుకుంటాయి. వాటి మధ్య ఒక కోణం {a} (డిగ్రీలు).","sw.sc2":"సరళ రేఖపై పక్కపక్కన ఉన్న కోణాల మొత్తం 180°: పక్క కోణం 180 − {a} = {b}.","sw.sc3":"ఎదురు కోణం కూడా అదే {b} కోణం పక్కనే ఉంది, కాబట్టి అది 180 − {bn} = <b>{a}</b>. శీర్షాభిముఖ కోణాలు ఎప్పుడూ <b>సమానం</b>.","sw.sc4":"ప్రయత్నించు: కత్తెరను 90° వరకు తెరువు. నాలుగు కోణాలూ 90° అవుతాయి.","sw.rf1":"పైకప్పు చట్రం ఒక త్రిభుజం. దాని కింది రెండు కోణాలు {a}, {b}.","sw.rf2":"పై మూల గుండా, కింది భుజానికి సమాంతరంగా (దాన్ని ఎప్పుడూ కలవని) ఒక రేఖ గీయి. పై మూల పక్కన ఉన్న రెండు కోణాలు కింది కోణాలకు సమానం, అక్కడి మూడు కోణాలు కలిసి సరళ రేఖ అవుతాయి: 180°.","sw.rf3":"కాబట్టి పై కోణం 180 − {a} − {b} = <b>{c}</b>. ప్రతి త్రిభుజం కోణాల మొత్తం 180°.","sw.rf4":"ప్రయత్నించు: కింది రెండు కోణాలను పెంచు. మొత్తం 180° గా ఉంచడానికి పై కోణం చిన్నదవుతుంది.","sw.es1":"చిత్రపటం స్టాండ్‌కు రెండు సమాన కాళ్లు, ఒక్కొక్కటి {s} (మీటర్లు), పైన వాటి మధ్య కోణం {a}.","sw.es2":"మధ్యగా కిందికి గీసిన రేఖతో పై కోణాన్ని సగానికి విభజించు. రెండు సగాలు <b>సర్వసమానం</b> (సరిగ్గా ఒకే ఆకారం, పరిమాణం): సమాన కాలు, సమాన సగ కోణం, ఉమ్మడి మధ్య రేఖ.","sw.es3":"కాబట్టి కింది రెండు కోణాలు సమానం: ఒక్కొక్కటి (180 − {a}) ÷ 2 = <b>{b}</b>.","sw.es4":"ప్రయత్నించు: పై కోణాన్ని ఇంకా విశాలం చేయి. కింది రెండు కోణాలు కలిసి తగ్గుతాయి, ఎప్పుడూ సమానంగా.","sw.wl1":"A, B అనే రెండు ఇళ్ల మధ్య దూరం {s} (మీటర్లు). AB రేఖాఖండాన్ని దాని మధ్యలో లంబకోణంలో ఖండించే రేఖపై P అనే బావి తవ్వుతారు.","sw.wl2":"P-మధ్య-A, P-మధ్య-B అనే రెండు త్రిభుజాలు <b>సర్వసమానం</b> (సరిగ్గా ఒకే ఆకారం, పరిమాణం): {h} చొప్పున సమాన సగాలు, ఒక్కోదానిలో ఒక లంబకోణం, ఉమ్మడి భుజం.","sw.wl3":"కాబట్టి బావి రెండు ఇళ్లకూ సమాన దూరంలో ఉంది: PA = PB ≈ <b>{pa}</b>. ఇద్దరికీ న్యాయం!","sw.wl4":"ప్రయత్నించు: కోణం మార్చు. P మధ్య రేఖ వెంట పైకి కిందికి కదులుతుంది, కానీ A నుంచి, B నుంచి సమాన దూరంలోనే ఉంటుంది.","sw.tr1":"వంతెన చట్రం {a}, {b}, {c} (మీటర్లు) భుజాలున్న త్రిభుజాలను వాడుతుంది.","sw.tr2":"రెండు త్రిభుజాల మూడు భుజాలు సమానమైతే, అవి <b>సర్వసమానం</b> (సరిగ్గా ఒకే ఆకారం, పరిమాణం). ఇదే భుజం-భుజం-భుజం నియమం.","sw.tr3":"కాబట్టి ఈ మూడు పొడవులు కోణాలను కూడా నిర్ణయిస్తాయి: {a}, {b}, {c}. త్రిభుజ చట్రం <b>ఆకారం మార్చుకోలేదు</b>, అందుకే వంతెనల్లో త్రిభుజాలు వాడతారు.","sw.tr4":"ప్రయత్నించు: కోణాలు మార్చు. కొత్త త్రిభుజం వస్తుంది, కానీ ప్రతి మూడు భుజాల జట్టు ఒకే ఆకారాన్ని ఇస్తుంది.","sw.ce1":"మధ్యగత రేఖ త్రిభుజం ఒక మూలను ఎదురు భుజం మధ్య బిందువుతో కలుపుతుంది. మధ్యగత రేఖ AD పొడవు {m} (మీటర్లు).","sw.ce2":"మూడు మధ్యగత రేఖలూ G అనే ఒకే బిందువులో కలుస్తాయి, అదే <b>గురుత్వ కేంద్రం</b>: త్రిభుజాకార పలక సమతుల్య బిందువు. నిరూపణలో సరూప త్రిభుజాలు (ఒకే ఆకారం, వేరే పరిమాణం) వాడతారు.","sw.ce3":"G మధ్యగత రేఖను 2 : 1 లో విభజిస్తుంది: AG ≈ {ag}, GD ≈ {gd}. AG పొడవు GD పొడవుకు <b>రెట్టింపు</b>.","sw.ce4":"ప్రయత్నించు: కోణాలు మార్చు. త్రిభుజం మారుతుంది, కానీ G ప్రతి మధ్యగత రేఖను ఎప్పుడూ 2 : 1 లో విభజిస్తుంది.",
  "name":"జ్యామితీయ నిరూపణ: రెండు నిలువు వరుసల నిరూపణ, సర్వసమానత్వం",
  "fsub":"ప్రతి ప్రవచనానికి కారణం: ఇచ్చినది, నిర్వచనం, స్వీకృతం లేదా ముందే నిరూపించిన సిద్ధాంతం · సర్వసమాన త్రిభుజాలు: భు.భు.భు, భు.కో.భు, కో.భు.కో, ల.క.భు · మధ్యగత రేఖలు గురుత్వ కేంద్రంలో కలుస్తాయి",
  "idea":"నిరూపణ ఒక గొలుసు: ఇచ్చిన దాని నుండి మొదలుపెట్టి, ప్రతి కొత్త ప్రవచనాన్ని నిర్వచనం, స్వీకృతం లేదా ముందే నిరూపించిన సిద్ధాంతంతో సమర్థించండి.",
  "p.a1":"కోణం 1","p.a2":"కోణం 2","p.s":"భుజం s",
  "ex.scissors":"✂️ కత్తెర: శీర్షాభిముఖ కోణాలు","ex.roof":"🏠 పైకప్పు చట్రం: త్రిభుజ కోణాల మొత్తం","ex.easel":"🎨 చిత్రపటం స్టాండ్: సమద్విబాహు భూ కోణాలు","ex.well":"⛲ రెండు ఇళ్ల మధ్య బావి: లంబ సమద్విఖండన రేఖ","ex.truss":"🌉 వంతెన చట్రం: భు.భు.భు సర్వసమానత్వం","ex.centroid":"✏️ మధ్యగత రేఖలు ఒకే బిందువులో కలుస్తాయి",
  "v.sum":"కోణాల మొత్తం","v.med":"మధ్యగత రేఖ",
  "t1.scissors":"బ్లేడ్లు {a}° వద్ద ఖండించుకుంటాయి. ఎదురెదురు కోణాలు రెండూ {a}°; మరో జత రెండూ {b}°.",
  "t1.roof":"చట్రం కోణాలు {a}°, {c}°, కాబట్టి పై కోణం {d}°: మూడు కోణాల మొత్తం ఎప్పుడూ 180°.",
  "t1.easel":"సమాన కాళ్లు {s} m, శీర్ష కోణం {a}°, కాబట్టి ప్రతి భూ కోణం {e}°.",
  "t1.well":"బావి P, AB లంబ సమద్విఖండన రేఖపై ఉంది, కాబట్టి రెండు ఇళ్ల నుండి సమాన దూరం, {P} m.",
  "t1.truss":"భుజాలు {s} m, {bc} m, {ca} m ఉన్న రెండు త్రిభుజాలు: అవే మూడు భుజాలు అదే త్రిభుజాన్ని నిర్ణయిస్తాయి, కాబట్టి త్రిభుజాకార చట్రం ఆకారం మారదు.",
  "t1.centroid":"మధ్యగత రేఖ AD = {m} m; G దానిని AG = {g} m, GD = {q} m గా విభజిస్తుంది: సరిగ్గా 2 : 1.",
  "t.proof":"నిరూపణ (ప్రవచనం — కారణం):",
  "r.scissors.1":"∠1 + ∠2 = 180° — రేఖీయ జత","r.scissors.2":"∠2 + ∠3 = 180° — రేఖీయ జత","r.scissors.3":"∠1 = ∠3 — సమానాల నుండి ∠2 తీసివేయండి",
  "r.roof.1":"C గుండా AB కి సమాంతరంగా ℓ గీయండి — సమాంతర స్వీకృతం","r.roof.2":"ℓ పక్కన C వద్ద కోణాలు ∠A, ∠B కి సమానం — ఏకాంతర కోణాలు","r.roof.3":"C వద్ద మూడు కోణాలు సరళరేఖను ఏర్పరుస్తాయి — 180°","r.roof.4":"కాబట్టి ∠A + ∠B + ∠C = 180°",
  "r.easel.1":"∠A ని సమద్విఖండన చేసే AD గీయండి — నిర్మాణం","r.easel.2":"AB = AC — ఇచ్చినది; AD = AD — ఉమ్మడి భుజం","r.easel.3":"△{abd} ≅ △{acd} — భు.కో.భు","r.easel.4":"∠B = ∠C — సర్వసమాన త్రిభుజాల అనురూప భాగాలు",
  "r.well.1":"AM = MB — M మధ్య బిందువు","r.well.2":"∠{pma} = ∠{pmb} = 90°, PM ఉమ్మడి","r.well.3":"△{pma} ≅ △{pmb} — భు.కో.భు","r.well.4":"PA = PB — అనురూప భాగాలు",
  "r.truss.1":"AB = PQ, BC = QR, CA = RP — కొలిచినవి","r.truss.2":"△{abc} ≅ △{pqr} — భు.భు.భు","r.truss.3":"అన్ని అనురూప కోణాలు సమానం",
  "r.centroid.1":"D, E మధ్య బిందువులు, కాబట్టి DE ∥ AB, DE = ½ AB — మధ్య బిందు సిద్ధాంతం","r.centroid.2":"△{gde} ∼ △{gab} — ఏకాంతర కోణాలు (కో.కో)","r.centroid.3":"GD : GA = 1 : 2 — సరూప త్రిభుజాలు","r.centroid.4":"ప్రతి మధ్యగత రేఖకూ ఇదే, కాబట్టి మూడూ G గుండా వెళ్తాయి",
  "t3.scissors":"అడగండి: ఒక కోణం 90° అయితే మిగతా మూడు? (అన్నీ 90°: రేఖలు లంబం.)",
  "t3.roof":"అడగండి: త్రిభుజంలో రెండు అధిక కోణాలు ఉండవచ్చా? (లేదు: అవే 180° మించిపోతాయి.)",
  "t3.easel":"విపర్యయం: త్రిభుజంలో రెండు కోణాలు సమానమైతే వాటికి ఎదుటి భుజాలు సమానం.",
  "t3.well":"విపర్యయం: A, B ల నుండి సమాన దూరంలోని ప్రతి బిందువు లంబ సమద్విఖండన రేఖపై ఉంటుంది. ఇలా ఒక బావి రెండు ఇళ్లకు సమానంగా సేవ చేస్తుంది.",
  "t3.truss":"సర్వసమానత్వ నియమాలు: భు.భు.భు, భు.కో.భు, కో.భు.కో (లేదా కో.కో.భు), ల.క.భు. కో.కో.కో సరూప త్రిభుజాలను మాత్రమే ఇస్తుంది, భు.భు.కో సాధారణంగా పనిచేయదు.",
  "t3.centroid":"గురుత్వ కేంద్రం త్రిభుజాకార పలక సమతుల్య బిందువు: అది ప్రతి మధ్యగత రేఖపై శీర్షం నుండి 2/3 దూరంలో ఉంటుంది.",
  "t.how":"రెండు నిలువు వరుసల లేదా ప్రవాహ చిత్ర నిరూపణ ప్రతి ప్రవచనాన్ని దాని కారణంతో రాస్తుంది; ఏ దశా బొమ్మ ఎలా కనిపిస్తుందనే దానిపై ఆధారపడకూడదు.",
  "q1.scissors":"బోర్డుపై: రెండు రేఖలు ఖండించుకుంటాయి, ∠1 = {a}°. ∠2, ∠3, ∠4 కనుక్కోండి.","s.lin":"సరళరేఖపై కోణాల మొత్తం 180° (రేఖీయ జత)","s.vert":"శీర్షాభిముఖ కోణాలు సమానం",
  "q1.roof":"బోర్డుపై: త్రిభుజంలో ∠A = {a}°, ∠B = {b}°. ∠C కనుక్కొని కారణం చెప్పండి.","s.sum":"త్రిభుజ కోణాల మొత్తం 180°",
  "q1.easel":"బోర్డుపై: సమద్విబాహు త్రిభుజ శీర్ష కోణం {a}°. భూ కోణాలు కనుక్కోండి.","s.iso":"సమద్విబాహు త్రిభుజ భూ కోణాలు సమానం",
  "q1.well":"బోర్డుపై: రెండు ఇళ్ల మధ్య దూరం {s} m; బావి వాటి మధ్య బిందువు నుండి {h} m దూరంలో లంబ సమద్విఖండన రేఖపై ఉంది. ప్రతి ఇంటి నుండి ఎంత దూరం?","s.pb":"లంబ సమద్విఖండన రేఖపై బిందువులు A, B ల నుండి సమదూరంలో ఉంటాయి",
  "q1.truss":"బోర్డుపై: △A⁠B⁠C, △P⁠Q⁠R రెండింటి భుజాలు {s} m, {b} m, {c} m. అవి సర్వసమానమా, ∠P ఎంత?","s.sss":"మూడు జతల సమాన భుజాలు: భు.భు.భు",
  "q1.centroid":"బోర్డుపై: మధ్యగత రేఖ AD = {m} m. AG, GD కనుక్కోండి.",
  "q2":"రెండు రేఖలు ఖండించుకుంటాయి. ఒక కోణం {x}°. మిగతా మూడు కోణాలు కనుక్కోండి.",
  "q3":"త్రిభుజంలో C వద్ద బాహ్య కోణం ఏర్పడింది. అంతర ఎదుటి కోణాలు {a}°, {b}°. బాహ్య కోణం కనుక్కోండి.","s.ext":"బాహ్య కోణం = రెండు అంతర ఎదుటి కోణాల మొత్తం",
  "q4":"సమద్విబాహు త్రిభుజ శీర్ష కోణం {a}°. ప్రతి భూ కోణం కనుక్కోండి.",
  "q5.1":"రెండు త్రిభుజాల మూడు భుజాలూ జతలుగా సమానం. ఏ నియమం సర్వసమానత్వం చూపుతుంది?","s5.1":"మూడు భుజాలు","q5.2":"రెండు భుజాలు, వాటి మధ్య కోణం సమానం. ఏ నియమం?","s5.2":"భుజం, మధ్య కోణం, భుజం",
  "q5.3":"రెండు కోణాలు, వాటి మధ్య భుజం సమానం. ఏ నియమం?","s5.3":"కోణం, మధ్య భుజం, కోణం","q5.4":"రెండు లంబకోణ త్రిభుజాల కర్ణాలు సమానం, ఒక భుజం సమానం. ఏ నియమం?","s5.4":"లంబకోణం, కర్ణం, భుజం","s5b":"ఇచ్చిన భాగాలను సర్వసమానత్వ నియమంతో జతచేయండి",
  "q6":"త్రిభుజ మధ్యగత రేఖ {m} cm. గురుత్వ కేంద్రం శీర్షం నుండి, భుజం మధ్య బిందువు నుండి ఎంత దూరం?"
 },
 ta:{
   "sw.idea":"<b>நிரூபணம்</b> என்பது படிகளின் சங்கிலி. ஒவ்வொரு புதிய உண்மைக்கும் ஒரு காரணம் தேவை: நமக்குக் கொடுக்கப்பட்டது, ஒரு வரையறை, அல்லது ஏற்கெனவே நிரூபிக்கப்பட்ட விதி. படம் எப்படித் தெரிகிறது என்பது ஒருபோதும் காரணம் ஆகாது.","sw.sc1":"கத்தரிக்கோல் அலகுகள் X போல வெட்டிக்கொள்கின்றன. அவற்றுக்கு இடையே ஒரு கோணம் {a} (பாகை).","sw.sc2":"நேர்கோட்டில் அடுத்தடுத்த கோணங்களின் கூடுதல் 180°: பக்கத்துக் கோணம் 180 − {a} = {b}.","sw.sc3":"எதிர்க் கோணமும் அதே {b} அளவுள்ள கோணத்தின் பக்கத்தில் உள்ளது, எனவே அது 180 − {bn} = <b>{a}</b>. குத்தெதிர்க் கோணங்கள் எப்போதும் <b>சமம்</b>.","sw.sc4":"செய்து பார்: கத்தரிக்கோலை 90° அளவுக்குத் திற. நான்கு கோணங்களும் 90° ஆகின்றன.","sw.rf1":"கூரைச் சட்டம் ஒரு முக்கோணம். அதன் கீழ் இரண்டு கோணங்கள் {a}, {b}.","sw.rf2":"மேல் மூலை வழியே, அடிப்பக்கத்துக்கு இணையாக (அதை ஒருபோதும் சந்திக்காத) ஒரு கோடு வரை. மேல் மூலையின் பக்கத்தில் உள்ள இரண்டு கோணங்கள் அடிக் கோணங்களுக்குச் சமம், அங்குள்ள மூன்று கோணங்களும் சேர்ந்து நேர்கோடு ஆகின்றன: 180°.","sw.rf3":"எனவே மேல் கோணம் 180 − {a} − {b} = <b>{c}</b>. ஒவ்வொரு முக்கோணத்தின் கோணங்களின் கூடுதல் 180°.","sw.rf4":"செய்து பார்: கீழ் இரண்டு கோணங்களையும் பெரிதாக்கு. மொத்தத்தை 180° ஆக வைக்க மேல் கோணம் சிறிதாகிறது.","sw.es1":"ஓவியத் தாங்கிக்கு இரண்டு சம கால்கள், ஒவ்வொன்றும் {s} (மீட்டர்), மேலே அவற்றுக்கு இடையே கோணம் {a}.","sw.es2":"நடுவே கீழிறங்கும் கோட்டால் மேல் கோணத்தைப் பாதியாகப் பிரி. இரண்டு பாதிகளும் <b>சர்வசமம்</b> (சரியாக ஒரே வடிவம், அளவு): சம கால், சம அரைக் கோணம், பொது நடுக்கோடு.","sw.es3":"எனவே கீழ் இரண்டு கோணங்களும் சமம்: ஒவ்வொன்றும் (180 − {a}) ÷ 2 = <b>{b}</b>.","sw.es4":"செய்து பார்: மேல் கோணத்தை இன்னும் அகலமாக்கு. கீழ் இரண்டு கோணங்களும் சேர்ந்து சுருங்குகின்றன, எப்போதும் சமமாக.","sw.wl1":"A, B என்ற இரண்டு வீடுகளுக்கு இடையே தூரம் {s} (மீட்டர்). AB என்ற கோட்டுத்துண்டை அதன் நடுவில் செங்கோணத்தில் வெட்டும் கோட்டில் P என்ற கிணறு தோண்டப்படுகிறது.","sw.wl2":"P-நடு-A, P-நடு-B என்ற இரண்டு முக்கோணங்களும் <b>சர்வசமம்</b> (சரியாக ஒரே வடிவம், அளவு): தலா {h} அளவுள்ள சம பாதிகள், ஒவ்வொன்றிலும் ஒரு செங்கோணம், பொதுப் பக்கம்.","sw.wl3":"எனவே கிணறு இரண்டு வீடுகளிலிருந்தும் சம தூரத்தில் உள்ளது: PA = PB ≈ <b>{pa}</b>. இருவருக்கும் நியாயம்!","sw.wl4":"செய்து பார்: கோணத்தை மாற்று. P நடுக்கோட்டில் மேலும் கீழும் நகர்கிறது, ஆனால் A, B இரண்டிலிருந்தும் சம தூரத்திலேயே இருக்கிறது.","sw.tr1":"பாலத் தாங்கி {a}, {b}, {c} (மீட்டர்) பக்கங்கள் கொண்ட முக்கோணங்களைப் பயன்படுத்துகிறது.","sw.tr2":"இரண்டு முக்கோணங்களின் மூன்று பக்கங்களும் சமம் என்றால், அவை <b>சர்வசமம்</b> (சரியாக ஒரே வடிவம், அளவு). இதுவே பக்கம்-பக்கம்-பக்கம் விதி.","sw.tr3":"எனவே இந்த மூன்று நீளங்கள் கோணங்களையும் நிர்ணயிக்கின்றன: {a}, {b}, {c}. முக்கோணச் சட்டம் <b>வடிவம் மாற முடியாது</b>, அதனால்தான் பாலங்களில் முக்கோணங்கள் பயன்படுகின்றன.","sw.tr4":"செய்து பார்: கோணங்களை மாற்று. புதிய முக்கோணம் தோன்றுகிறது, ஆனால் ஒவ்வொரு மூன்று பக்கத் தொகுப்பும் ஒரே ஒரு வடிவத்தையே தருகிறது.","sw.ce1":"நடுக்கோடு முக்கோணத்தின் ஒரு மூலையை எதிர்ப் பக்கத்தின் நடுப்புள்ளியுடன் இணைக்கிறது. AD என்ற நடுக்கோட்டின் நீளம் {m} (மீட்டர்).","sw.ce2":"மூன்று நடுக்கோடுகளும் G என்ற ஒரே புள்ளியில் சந்திக்கின்றன, அதுவே <b>நடுக்கோட்டு மையம்</b>: முக்கோண வடிவத் தகட்டின் சமநிலைப் புள்ளி. நிரூபணம் வடிவொத்த முக்கோணங்களை (ஒரே வடிவம், வேறு அளவு) பயன்படுத்துகிறது.","sw.ce3":"G நடுக்கோட்டை 2 : 1 என்ற விகிதத்தில் வெட்டுகிறது: AG ≈ {ag}, GD ≈ {gd}. AG நீளம் GD நீளத்தின் <b>இரு மடங்கு</b>.","sw.ce4":"செய்து பார்: கோணங்களை மாற்று. முக்கோணம் மாறுகிறது, ஆனால் G ஒவ்வொரு நடுக்கோட்டையும் எப்போதும் 2 : 1 என்ற விகிதத்தில் பிரிக்கிறது.",
  "name":"வடிவியல் நிரூபணம்: இரு நிரல் நிரூபணமும் சர்வசமமும்",
  "fsub":"ஒவ்வொரு கூற்றுக்கும் காரணம்: கொடுக்கப்பட்டது, வரையறை, எடுகோள் அல்லது முன்பு நிரூபித்த தேற்றம் · சர்வசம முக்கோணங்கள்: ப.ப.ப, ப.கோ.ப, கோ.ப.கோ, செ.க.ப · நடுக்கோடுகள் நடுக்கோட்டு மையத்தில் சந்திக்கும்",
  "idea":"நிரூபணம் ஒரு சங்கிலி: கொடுக்கப்பட்டதிலிருந்து தொடங்கி, ஒவ்வொரு புதிய கூற்றையும் வரையறை, எடுகோள் அல்லது முன்பு நிரூபித்த தேற்றத்தால் நியாயப்படுத்துக.",
  "p.a1":"கோணம் 1","p.a2":"கோணம் 2","p.s":"பக்கம் s",
  "ex.scissors":"✂️ கத்தரிக்கோல்: குத்தெதிர்க் கோணங்கள்","ex.roof":"🏠 கூரைச் சட்டம்: முக்கோணக் கோணக் கூடுதல்","ex.easel":"🎨 ஓவியத் தாங்கி: இருசமபக்க அடிக்கோணங்கள்","ex.well":"⛲ இரண்டு வீடுகளுக்கு இடையே கிணறு: செங்குத்து இருசமவெட்டி","ex.truss":"🌉 பாலத் தாங்கி: ப.ப.ப சர்வசமம்","ex.centroid":"✏️ நடுக்கோடுகள் ஒரே புள்ளியில் சந்திக்கும்",
  "v.sum":"கோணக் கூடுதல்","v.med":"நடுக்கோடு",
  "t1.scissors":"அலகுகள் {a}° இல் வெட்டுகின்றன. எதிரெதிர்க் கோணங்கள் இரண்டும் {a}°; மற்ற சோடி இரண்டும் {b}°.",
  "t1.roof":"சட்டக் கோணங்கள் {a}°, {c}°, எனவே மேல் கோணம் {d}°: மூன்று கோணங்களின் கூடுதல் எப்போதும் 180°.",
  "t1.easel":"சமக் கால்கள் {s} m, உச்சிக் கோணம் {a}°, எனவே ஒவ்வோர் அடிக்கோணமும் {e}°.",
  "t1.well":"கிணறு P, AB இன் செங்குத்து இருசமவெட்டியில் உள்ளது, எனவே இரண்டு வீடுகளிலிருந்தும் சம தொலைவு, {P} m.",
  "t1.truss":"பக்கங்கள் {s} m, {bc} m, {ca} m உள்ள இரண்டு முக்கோணங்கள்: அதே மூன்று பக்கங்கள் அதே முக்கோணத்தை உறுதிசெய்யும், எனவே முக்கோணச் சட்டம் வடிவம் மாறாது.",
  "t1.centroid":"நடுக்கோடு AD = {m} m; G அதை AG = {g} m, GD = {q} m எனப் பிரிக்கும்: சரியாக 2 : 1.",
  "t.proof":"நிரூபணம் (கூற்று — காரணம்):",
  "r.scissors.1":"∠1 + ∠2 = 180° — நேரிய சோடி","r.scissors.2":"∠2 + ∠3 = 180° — நேரிய சோடி","r.scissors.3":"∠1 = ∠3 — சமங்களிலிருந்து ∠2 ஐக் கழிக்க",
  "r.roof.1":"C வழியே AB க்கு இணையாக ℓ வரைக — இணை எடுகோள்","r.roof.2":"ℓ அருகே C இல் உள்ள கோணங்கள் ∠A, ∠B க்குச் சமம் — ஒன்றுவிட்ட கோணங்கள்","r.roof.3":"C இல் மூன்று கோணங்களும் நேர்கோடு — 180°","r.roof.4":"எனவே ∠A + ∠B + ∠C = 180°",
  "r.easel.1":"∠A ஐ இருசமக்கூறிடும் AD வரைக — வரைதல்","r.easel.2":"AB = AC — கொடுக்கப்பட்டது; AD = AD — பொதுப் பக்கம்","r.easel.3":"△{abd} ≅ △{acd} — ப.கோ.ப","r.easel.4":"∠B = ∠C — சர்வசம முக்கோணங்களின் ஒத்த பகுதிகள்",
  "r.well.1":"AM = MB — M நடுப்புள்ளி","r.well.2":"∠{pma} = ∠{pmb} = 90°, PM பொது","r.well.3":"△{pma} ≅ △{pmb} — ப.கோ.ப","r.well.4":"PA = PB — ஒத்த பகுதிகள்",
  "r.truss.1":"AB = PQ, BC = QR, CA = RP — அளந்தவை","r.truss.2":"△{abc} ≅ △{pqr} — ப.ப.ப","r.truss.3":"எல்லா ஒத்த கோணங்களும் சமம்",
  "r.centroid.1":"D, E நடுப்புள்ளிகள், எனவே DE ∥ AB, DE = ½ AB — நடுப்புள்ளித் தேற்றம்","r.centroid.2":"△{gde} ∼ △{gab} — ஒன்றுவிட்ட கோணங்கள் (கோ.கோ)","r.centroid.3":"GD : GA = 1 : 2 — வடிவொத்த முக்கோணங்கள்","r.centroid.4":"ஒவ்வொரு நடுக்கோட்டுக்கும் இதுவே, எனவே மூன்றும் G வழியே செல்லும்",
  "t3.scissors":"கேளுங்கள்: ஒரு கோணம் 90° எனில் மற்ற மூன்று? (எல்லாம் 90°: கோடுகள் செங்குத்து.)",
  "t3.roof":"கேளுங்கள்: முக்கோணத்தில் இரண்டு விரிகோணங்கள் இருக்குமா? (இருக்காது: அவையே 180° ஐத் தாண்டும்.)",
  "t3.easel":"மறுதலை: முக்கோணத்தின் இரண்டு கோணங்கள் சமம் எனில் அவற்றுக்கு எதிர்ப் பக்கங்கள் சமம்.",
  "t3.well":"மறுதலை: A, B இலிருந்து சம தொலைவிலுள்ள ஒவ்வொரு புள்ளியும் செங்குத்து இருசமவெட்டியில் இருக்கும். இப்படி ஒரு கிணறு இரண்டு வீடுகளுக்கும் சமமாகப் பயன்படும்.",
  "t3.truss":"சர்வசமச் சோதனைகள்: ப.ப.ப, ப.கோ.ப, கோ.ப.கோ (அல்லது கோ.கோ.ப), செ.க.ப. கோ.கோ.கோ வடிவொத்த முக்கோணங்களை மட்டுமே தரும், ப.ப.கோ பொதுவாகச் செயல்படாது.",
  "t3.centroid":"நடுக்கோட்டு மையம் முக்கோணத் தட்டின் சமநிலைப் புள்ளி: அது ஒவ்வொரு நடுக்கோட்டிலும் உச்சியிலிருந்து 2/3 தொலைவில்.",
  "t.how":"இரு நிரல் அல்லது பாய்வுப்பட நிரூபணம் ஒவ்வொரு கூற்றையும் அதன் காரணத்துடன் எழுதும்; எந்தப் படியும் படம் எப்படித் தெரிகிறது என்பதைச் சார்ந்திருக்கக் கூடாது.",
  "q1.scissors":"பலகையில்: இரண்டு கோடுகள் வெட்டுகின்றன, ∠1 = {a}°. ∠2, ∠3, ∠4 காண்க.","s.lin":"நேர்கோட்டில் கோணங்களின் கூடுதல் 180° (நேரிய சோடி)","s.vert":"குத்தெதிர்க் கோணங்கள் சமம்",
  "q1.roof":"பலகையில்: முக்கோணத்தில் ∠A = {a}°, ∠B = {b}°. ∠C காண்க, காரணம் தருக.","s.sum":"முக்கோணக் கோணங்களின் கூடுதல் 180°",
  "q1.easel":"பலகையில்: இருசமபக்க முக்கோணத்தின் உச்சிக் கோணம் {a}°. அடிக்கோணங்களைக் காண்க.","s.iso":"இருசமபக்க முக்கோணத்தின் அடிக்கோணங்கள் சமம்",
  "q1.well":"பலகையில்: இரண்டு வீடுகள் {s} m இடைவெளியில்; கிணறு அவற்றின் நடுப்புள்ளியிலிருந்து {h} m தொலைவில் செங்குத்து இருசமவெட்டியில். ஒவ்வொரு வீட்டிலிருந்தும் எவ்வளவு தொலைவு?","s.pb":"செங்குத்து இருசமவெட்டியிலுள்ள புள்ளிகள் A, B இலிருந்து சம தொலைவில் இருக்கும்",
  "q1.truss":"பலகையில்: △A⁠B⁠C, △P⁠Q⁠R இரண்டின் பக்கங்களும் {s} m, {b} m, {c} m. அவை சர்வசமமா, ∠P என்ன?","s.sss":"மூன்று சோடிச் சம பக்கங்கள்: ப.ப.ப",
  "q1.centroid":"பலகையில்: நடுக்கோடு AD = {m} m. AG, GD காண்க.",
  "q2":"இரண்டு கோடுகள் வெட்டுகின்றன. ஒரு கோணம் {x}°. மற்ற மூன்று கோணங்களைக் காண்க.",
  "q3":"முக்கோணத்தில் C இல் வெளிக்கோணம் அமைகிறது. உள் எதிர்க் கோணங்கள் {a}°, {b}°. வெளிக்கோணம் காண்க.","s.ext":"வெளிக்கோணம் = இரண்டு உள் எதிர்க் கோணங்களின் கூடுதல்",
  "q4":"இருசமபக்க முக்கோணத்தின் உச்சிக் கோணம் {a}°. ஒவ்வோர் அடிக்கோணமும் காண்க.",
  "q5.1":"இரண்டு முக்கோணங்களின் மூன்று பக்கங்களும் சோடிகளாகச் சமம். எந்தச் சோதனை சர்வசமத்தைக் காட்டும்?","s5.1":"மூன்று பக்கங்கள்","q5.2":"இரண்டு பக்கங்களும் இடைப்பட்ட கோணமும் சமம். எந்தச் சோதனை?","s5.2":"பக்கம், இடைக்கோணம், பக்கம்",
  "q5.3":"இரண்டு கோணங்களும் இடைப்பட்ட பக்கமும் சமம். எந்தச் சோதனை?","s5.3":"கோணம், இடைப்பக்கம், கோணம்","q5.4":"இரண்டு செங்கோண முக்கோணங்களின் கர்ணங்கள் சமம், ஒரு பக்கமும் சமம். எந்தச் சோதனை?","s5.4":"செங்கோணம், கர்ணம், பக்கம்","s5b":"கொடுத்த பகுதிகளை ஒரு சர்வசமச் சோதனையுடன் பொருத்துக",
  "q6":"முக்கோணத்தின் ஒரு நடுக்கோடு {m} cm. நடுக்கோட்டு மையம் உச்சியிலிருந்தும் பக்கத்தின் நடுப்புள்ளியிலிருந்தும் எவ்வளவு தொலைவு?"
 },
 kn:{
   "sw.idea":"<b>ಸಾಧನೆ</b> ಎಂದರೆ ಹಂತಗಳ ಸರಪಳಿ. ಪ್ರತಿ ಹೊಸ ಸಂಗತಿಗೆ ಒಂದು ಕಾರಣ ಬೇಕು: ನಮಗೆ ಕೊಟ್ಟದ್ದು, ಒಂದು ವ್ಯಾಖ್ಯೆ, ಅಥವಾ ಈಗಾಗಲೇ ಸಾಧಿಸಿದ ನಿಯಮ. ಚಿತ್ರ ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂಬುದು ಎಂದಿಗೂ ಕಾರಣವಲ್ಲ.","sw.sc1":"ಕತ್ತರಿಯ ಅಲಗುಗಳು X ನಂತೆ ಛೇದಿಸುತ್ತವೆ. ಅವುಗಳ ನಡುವಿನ ಒಂದು ಕೋನ {a} (ಡಿಗ್ರಿ).","sw.sc2":"ಸರಳ ರೇಖೆಯ ಮೇಲೆ ಅಕ್ಕಪಕ್ಕದ ಕೋನಗಳ ಮೊತ್ತ 180°: ಪಕ್ಕದ ಕೋನ 180 − {a} = {b}.","sw.sc3":"ಎದುರಿನ ಕೋನವೂ ಅದೇ {b} ಅಳತೆಯ ಕೋನದ ಪಕ್ಕದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದು 180 − {bn} = <b>{a}</b>. ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು ಯಾವಾಗಲೂ <b>ಸಮ</b>.","sw.sc4":"ಮಾಡಿ ನೋಡು: ಕತ್ತರಿಯನ್ನು 90° ಅಳತೆಗೆ ತೆರೆ. ನಾಲ್ಕೂ ಕೋನಗಳು 90° ಆಗುತ್ತವೆ.","sw.rf1":"ಛಾವಣಿ ಚೌಕಟ್ಟು ಒಂದು ತ್ರಿಭುಜ. ಅದರ ಕೆಳಗಿನ ಎರಡು ಕೋನಗಳು {a} ಮತ್ತು {b}.","sw.rf2":"ಮೇಲಿನ ಮೂಲೆಯ ಮೂಲಕ, ಕೆಳಗಿನ ಬಾಹುವಿಗೆ ಸಮಾಂತರವಾಗಿ (ಅದನ್ನು ಎಂದಿಗೂ ಸೇರದ) ಒಂದು ರೇಖೆ ಎಳೆ. ಮೇಲಿನ ಮೂಲೆಯ ಪಕ್ಕದ ಎರಡು ಕೋನಗಳು ಕೆಳಗಿನ ಕೋನಗಳಿಗೆ ಸಮ, ಅಲ್ಲಿನ ಮೂರೂ ಕೋನಗಳು ಸೇರಿ ಸರಳ ರೇಖೆ ಆಗುತ್ತವೆ: 180°.","sw.rf3":"ಆದ್ದರಿಂದ ಮೇಲಿನ ಕೋನ 180 − {a} − {b} = <b>{c}</b>. ಪ್ರತಿ ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 180°.","sw.rf4":"ಮಾಡಿ ನೋಡು: ಕೆಳಗಿನ ಎರಡೂ ಕೋನಗಳನ್ನು ದೊಡ್ಡದು ಮಾಡು. ಒಟ್ಟು 180° ಆಗಿ ಉಳಿಯಲು ಮೇಲಿನ ಕೋನ ಚಿಕ್ಕದಾಗುತ್ತದೆ.","sw.es1":"ಚಿತ್ರಪಟ ಸ್ಟ್ಯಾಂಡ್‌ಗೆ ಎರಡು ಸಮ ಕಾಲುಗಳು, ಪ್ರತಿಯೊಂದೂ {s} (ಮೀಟರ್), ಮೇಲೆ ಅವುಗಳ ನಡುವಿನ ಕೋನ {a}.","sw.es2":"ಮಧ್ಯದಲ್ಲಿ ಕೆಳಗೆ ಇಳಿಯುವ ರೇಖೆಯಿಂದ ಮೇಲಿನ ಕೋನವನ್ನು ಅರ್ಧ ಮಾಡು. ಎರಡು ಅರ್ಧಗಳು <b>ಸರ್ವಸಮ</b> (ನಿಖರವಾಗಿ ಒಂದೇ ಆಕಾರ, ಗಾತ್ರ): ಸಮ ಕಾಲು, ಸಮ ಅರ್ಧ ಕೋನ, ಸಾಮಾನ್ಯ ಮಧ್ಯರೇಖೆ.","sw.es3":"ಆದ್ದರಿಂದ ಕೆಳಗಿನ ಎರಡು ಕೋನಗಳು ಸಮ: ಪ್ರತಿಯೊಂದೂ (180 − {a}) ÷ 2 = <b>{b}</b>.","sw.es4":"ಮಾಡಿ ನೋಡು: ಮೇಲಿನ ಕೋನವನ್ನು ಇನ್ನಷ್ಟು ಅಗಲ ಮಾಡು. ಕೆಳಗಿನ ಎರಡೂ ಕೋನಗಳು ಜೊತೆಯಾಗಿ ಕುಗ್ಗುತ್ತವೆ, ಯಾವಾಗಲೂ ಸಮವಾಗಿ.","sw.wl1":"A, B ಎಂಬ ಎರಡು ಮನೆಗಳ ನಡುವಿನ ದೂರ {s} (ಮೀಟರ್). AB ಎಂಬ ರೇಖಾಖಂಡವನ್ನು ಅದರ ಮಧ್ಯದಲ್ಲಿ ಲಂಬಕೋನದಲ್ಲಿ ಛೇದಿಸುವ ರೇಖೆಯ ಮೇಲೆ P ಎಂಬ ಬಾವಿ ತೋಡುತ್ತಾರೆ.","sw.wl2":"P-ಮಧ್ಯ-A ಮತ್ತು P-ಮಧ್ಯ-B ಎಂಬ ಎರಡು ತ್ರಿಭುಜಗಳು <b>ಸರ್ವಸಮ</b> (ನಿಖರವಾಗಿ ಒಂದೇ ಆಕಾರ, ಗಾತ್ರ): ತಲಾ {h} ಅಳತೆಯ ಸಮ ಅರ್ಧಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಒಂದು ಲಂಬಕೋನ, ಸಾಮಾನ್ಯ ಬಾಹು.","sw.wl3":"ಆದ್ದರಿಂದ ಬಾವಿ ಎರಡೂ ಮನೆಗಳಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿದೆ: PA = PB ≈ <b>{pa}</b>. ಇಬ್ಬರಿಗೂ ನ್ಯಾಯ!","sw.wl4":"ಮಾಡಿ ನೋಡು: ಕೋನ ಬದಲಿಸು. P ಮಧ್ಯರೇಖೆಯ ಮೇಲೆ ಮೇಲೆ-ಕೆಳಗೆ ಸರಿಯುತ್ತದೆ, ಆದರೆ A ಮತ್ತು B ಎರಡರಿಂದಲೂ ಸಮಾನ ದೂರದಲ್ಲೇ ಇರುತ್ತದೆ.","sw.tr1":"ಸೇತುವೆ ಚೌಕಟ್ಟು {a}, {b} ಮತ್ತು {c} (ಮೀಟರ್) ಬಾಹುಗಳಿರುವ ತ್ರಿಭುಜಗಳನ್ನು ಬಳಸುತ್ತದೆ.","sw.tr2":"ಎರಡು ತ್ರಿಭುಜಗಳ ಮೂರೂ ಬಾಹುಗಳು ಸಮವಾಗಿದ್ದರೆ, ಅವು <b>ಸರ್ವಸಮ</b> (ನಿಖರವಾಗಿ ಒಂದೇ ಆಕಾರ, ಗಾತ್ರ). ಇದೇ ಬಾಹು-ಬಾಹು-ಬಾಹು ನಿಯಮ.","sw.tr3":"ಆದ್ದರಿಂದ ಈ ಮೂರು ಉದ್ದಗಳು ಕೋನಗಳನ್ನೂ ನಿಗದಿ ಮಾಡುತ್ತವೆ: {a}, {b} ಮತ್ತು {c}. ತ್ರಿಭುಜ ಚೌಕಟ್ಟು <b>ಆಕಾರ ಬದಲಿಸಲಾರದು</b>, ಅದಕ್ಕೇ ಸೇತುವೆಗಳಲ್ಲಿ ತ್ರಿಭುಜಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.","sw.tr4":"ಮಾಡಿ ನೋಡು: ಕೋನಗಳನ್ನು ಬದಲಿಸು. ಹೊಸ ತ್ರಿಭುಜ ಕಾಣುತ್ತದೆ, ಆದರೆ ಪ್ರತಿ ಮೂರು ಬಾಹುಗಳ ಗುಂಪು ಒಂದೇ ಆಕಾರ ಕೊಡುತ್ತದೆ.","sw.ce1":"ಮಧ್ಯರೇಖೆ ತ್ರಿಭುಜದ ಒಂದು ಮೂಲೆಯನ್ನು ಎದುರು ಬಾಹುವಿನ ಮಧ್ಯಬಿಂದುವಿಗೆ ಸೇರಿಸುತ್ತದೆ. AD ಎಂಬ ಮಧ್ಯರೇಖೆಯ ಉದ್ದ {m} (ಮೀಟರ್).","sw.ce2":"ಮೂರೂ ಮಧ್ಯರೇಖೆಗಳು G ಎಂಬ ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ, ಅದೇ <b>ಗುರುತ್ವ ಕೇಂದ್ರ</b>: ತ್ರಿಭುಜಾಕಾರದ ತಟ್ಟೆಯ ಸಮತೋಲನ ಬಿಂದು. ಸಾಧನೆಯಲ್ಲಿ ಸಮರೂಪ ತ್ರಿಭುಜಗಳನ್ನು (ಒಂದೇ ಆಕಾರ, ಬೇರೆ ಗಾತ್ರ) ಬಳಸುತ್ತಾರೆ.","sw.ce3":"G ಮಧ್ಯರೇಖೆಯನ್ನು 2 : 1 ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ: AG ≈ {ag}, GD ≈ {gd}. AG ಉದ್ದ GD ಉದ್ದದ <b>ಎರಡರಷ್ಟು</b>.","sw.ce4":"ಮಾಡಿ ನೋಡು: ಕೋನಗಳನ್ನು ಬದಲಿಸು. ತ್ರಿಭುಜ ಬದಲಾಗುತ್ತದೆ, ಆದರೆ G ಯಾವಾಗಲೂ ಪ್ರತಿ ಮಧ್ಯರೇಖೆಯನ್ನು 2 : 1 ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ.",
  "name":"ರೇಖಾಗಣಿತದ ಸಾಧನೆ: ಎರಡು ಕಾಲಂ ಸಾಧನೆ ಮತ್ತು ಸರ್ವಸಮತೆ",
  "fsub":"ಪ್ರತಿ ಹೇಳಿಕೆಗೆ ಕಾರಣ: ದತ್ತ, ವ್ಯಾಖ್ಯೆ, ಆಧಾರ ಪ್ರತಿಜ್ಞೆ ಅಥವಾ ಹಿಂದೆ ಸಾಧಿಸಿದ ಪ್ರಮೇಯ · ಸರ್ವಸಮ ತ್ರಿಭುಜಗಳು: ಬಾ.ಬಾ.ಬಾ, ಬಾ.ಕೋ.ಬಾ, ಕೋ.ಬಾ.ಕೋ, ಲಂ.ಕ.ಬಾ · ಮಧ್ಯರೇಖೆಗಳು ಗುರುತ್ವ ಕೇಂದ್ರದಲ್ಲಿ ಸೇರುತ್ತವೆ",
  "idea":"ಸಾಧನೆ ಒಂದು ಸರಪಳಿ: ದತ್ತದಿಂದ ಆರಂಭಿಸಿ, ಪ್ರತಿ ಹೊಸ ಹೇಳಿಕೆಯನ್ನು ವ್ಯಾಖ್ಯೆ, ಆಧಾರ ಪ್ರತಿಜ್ಞೆ ಅಥವಾ ಹಿಂದೆ ಸಾಧಿಸಿದ ಪ್ರಮೇಯದಿಂದ ಸಮರ್ಥಿಸಿ.",
  "p.a1":"ಕೋನ 1","p.a2":"ಕೋನ 2","p.s":"ಬಾಹು s",
  "ex.scissors":"✂️ ಕತ್ತರಿ: ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು","ex.roof":"🏠 ಛಾವಣಿ ಚೌಕಟ್ಟು: ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ","ex.easel":"🎨 ಚಿತ್ರಪಟ ಸ್ಟ್ಯಾಂಡ್: ಸಮದ್ವಿಬಾಹು ಪಾದ ಕೋನಗಳು","ex.well":"⛲ ಎರಡು ಮನೆಗಳ ನಡುವೆ ಬಾವಿ: ಲಂಬಾರ್ಧಕ","ex.truss":"🌉 ಸೇತುವೆ ಚೌಕಟ್ಟು: ಬಾ.ಬಾ.ಬಾ ಸರ್ವಸಮತೆ","ex.centroid":"✏️ ಮಧ್ಯರೇಖೆಗಳು ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಸೇರುತ್ತವೆ",
  "v.sum":"ಕೋನಗಳ ಮೊತ್ತ","v.med":"ಮಧ್ಯರೇಖೆ",
  "t1.scissors":"ಅಲಗುಗಳು {a}° ಯಲ್ಲಿ ಛೇದಿಸುತ್ತವೆ. ಎದುರುಬದುರು ಕೋನಗಳು ಎರಡೂ {a}°; ಇನ್ನೊಂದು ಜೊತೆ ಎರಡೂ {b}°.",
  "t1.roof":"ಚೌಕಟ್ಟಿನ ಕೋನಗಳು {a}° ಮತ್ತು {c}°, ಆದ್ದರಿಂದ ಮೇಲಿನ ಕೋನ {d}°: ಮೂರು ಕೋನಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 180°.",
  "t1.easel":"ಸಮ ಕಾಲುಗಳು {s} m ಮತ್ತು ಶೃಂಗ ಕೋನ {a}°, ಆದ್ದರಿಂದ ಪ್ರತಿ ಪಾದ ಕೋನ {e}°.",
  "t1.well":"ಬಾವಿ P, AB ಯ ಲಂಬಾರ್ಧಕದ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಮನೆಗಳಿಂದ ಸಮ ದೂರ, {P} m.",
  "t1.truss":"ಬಾಹುಗಳು {s} m, {bc} m, {ca} m ಇರುವ ಎರಡು ತ್ರಿಭುಜಗಳು: ಅದೇ ಮೂರು ಬಾಹುಗಳು ಅದೇ ತ್ರಿಭುಜವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ತ್ರಿಭುಜಾಕಾರದ ಚೌಕಟ್ಟು ಆಕಾರ ಬದಲಿಸುವುದಿಲ್ಲ.",
  "t1.centroid":"ಮಧ್ಯರೇಖೆ AD = {m} m; G ಅದನ್ನು AG = {g} m ಮತ್ತು GD = {q} m ಆಗಿ ವಿಭಾಗಿಸುತ್ತದೆ: ನಿಖರವಾಗಿ 2 : 1.",
  "t.proof":"ಸಾಧನೆ (ಹೇಳಿಕೆ — ಕಾರಣ):",
  "r.scissors.1":"∠1 + ∠2 = 180° — ರೇಖೀಯ ಜೊತೆ","r.scissors.2":"∠2 + ∠3 = 180° — ರೇಖೀಯ ಜೊತೆ","r.scissors.3":"∠1 = ∠3 — ಸಮಗಳಿಂದ ∠2 ಕಳೆಯಿರಿ",
  "r.roof.1":"C ಮೂಲಕ AB ಗೆ ಸಮಾಂತರವಾಗಿ ℓ ಎಳೆಯಿರಿ — ಸಮಾಂತರ ಆಧಾರ ಪ್ರತಿಜ್ಞೆ","r.roof.2":"ℓ ಪಕ್ಕದಲ್ಲಿ C ಯ ಕೋನಗಳು ∠A ಮತ್ತು ∠B ಗೆ ಸಮ — ಪರ್ಯಾಯ ಕೋನಗಳು","r.roof.3":"C ಯಲ್ಲಿ ಮೂರು ಕೋನಗಳು ಸರಳರೇಖೆ ರಚಿಸುತ್ತವೆ — 180°","r.roof.4":"ಆದ್ದರಿಂದ ∠A + ∠B + ∠C = 180°",
  "r.easel.1":"∠A ಯನ್ನು ಅರ್ಧಿಸುವ AD ಎಳೆಯಿರಿ — ರಚನೆ","r.easel.2":"AB = AC — ದತ್ತ; AD = AD — ಸಾಮಾನ್ಯ ಬಾಹು","r.easel.3":"△{abd} ≅ △{acd} — ಬಾ.ಕೋ.ಬಾ","r.easel.4":"∠B = ∠C — ಸರ್ವಸಮ ತ್ರಿಭುಜಗಳ ಅನುರೂಪ ಭಾಗಗಳು",
  "r.well.1":"AM = MB — M ಮಧ್ಯಬಿಂದು","r.well.2":"∠{pma} = ∠{pmb} = 90°, PM ಸಾಮಾನ್ಯ","r.well.3":"△{pma} ≅ △{pmb} — ಬಾ.ಕೋ.ಬಾ","r.well.4":"PA = PB — ಅನುರೂಪ ಭಾಗಗಳು",
  "r.truss.1":"AB = PQ, BC = QR, CA = RP — ಅಳೆದವು","r.truss.2":"△{abc} ≅ △{pqr} — ಬಾ.ಬಾ.ಬಾ","r.truss.3":"ಎಲ್ಲಾ ಅನುರೂಪ ಕೋನಗಳು ಸಮ",
  "r.centroid.1":"D, E ಮಧ್ಯಬಿಂದುಗಳು, ಆದ್ದರಿಂದ DE ∥ AB, DE = ½ AB — ಮಧ್ಯಬಿಂದು ಪ್ರಮೇಯ","r.centroid.2":"△{gde} ∼ △{gab} — ಪರ್ಯಾಯ ಕೋನಗಳು (ಕೋ.ಕೋ)","r.centroid.3":"GD : GA = 1 : 2 — ಸಮರೂಪ ತ್ರಿಭುಜಗಳು","r.centroid.4":"ಪ್ರತಿ ಮಧ್ಯರೇಖೆಗೂ ಇದೇ, ಆದ್ದರಿಂದ ಮೂರೂ G ಮೂಲಕ ಹೋಗುತ್ತವೆ",
  "t3.scissors":"ಕೇಳಿ: ಒಂದು ಕೋನ 90° ಆದರೆ ಉಳಿದ ಮೂರು? (ಎಲ್ಲವೂ 90°: ರೇಖೆಗಳು ಲಂಬ.)",
  "t3.roof":"ಕೇಳಿ: ತ್ರಿಭುಜದಲ್ಲಿ ಎರಡು ವಿಶಾಲ ಕೋನಗಳಿರಬಹುದೇ? (ಇಲ್ಲ: ಅವೇ 180° ಮೀರುತ್ತವೆ.)",
  "t3.easel":"ವಿಲೋಮ: ತ್ರಿಭುಜದ ಎರಡು ಕೋನಗಳು ಸಮವಾದರೆ ಅವುಗಳ ಎದುರಿನ ಬಾಹುಗಳು ಸಮ.",
  "t3.well":"ವಿಲೋಮ: A ಮತ್ತು B ಯಿಂದ ಸಮ ದೂರದ ಪ್ರತಿ ಬಿಂದುವೂ ಲಂಬಾರ್ಧಕದ ಮೇಲಿರುತ್ತದೆ. ಹೀಗೆ ಒಂದು ಬಾವಿ ಎರಡು ಮನೆಗಳಿಗೆ ಸಮವಾಗಿ ಸೇವೆ ನೀಡುತ್ತದೆ.",
  "t3.truss":"ಸರ್ವಸಮತೆಯ ನಿಯಮಗಳು: ಬಾ.ಬಾ.ಬಾ, ಬಾ.ಕೋ.ಬಾ, ಕೋ.ಬಾ.ಕೋ (ಅಥವಾ ಕೋ.ಕೋ.ಬಾ), ಲಂ.ಕ.ಬಾ. ಕೋ.ಕೋ.ಕೋ ಸಮರೂಪ ತ್ರಿಭುಜಗಳನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ, ಬಾ.ಬಾ.ಕೋ ಸಾಮಾನ್ಯವಾಗಿ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "t3.centroid":"ಗುರುತ್ವ ಕೇಂದ್ರವು ತ್ರಿಭುಜಾಕಾರದ ತಟ್ಟೆಯ ಸಮತೋಲನ ಬಿಂದು: ಅದು ಪ್ರತಿ ಮಧ್ಯರೇಖೆಯ ಮೇಲೆ ಶೃಂಗದಿಂದ 2/3 ದೂರದಲ್ಲಿದೆ.",
  "t.how":"ಎರಡು ಕಾಲಂ ಅಥವಾ ಹರಿವು ಚಿತ್ರದ ಸಾಧನೆ ಪ್ರತಿ ಹೇಳಿಕೆಯನ್ನು ಅದರ ಕಾರಣದೊಂದಿಗೆ ಬರೆಯುತ್ತದೆ; ಯಾವ ಹಂತವೂ ಚಿತ್ರ ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಬಾರದು.",
  "q1.scissors":"ಫಲಕದಲ್ಲಿ: ಎರಡು ರೇಖೆಗಳು ಛೇದಿಸುತ್ತವೆ, ∠1 = {a}°. ∠2, ∠3, ∠4 ಕಂಡುಹಿಡಿಯಿರಿ.","s.lin":"ಸರಳರೇಖೆಯ ಮೇಲಿನ ಕೋನಗಳ ಮೊತ್ತ 180° (ರೇಖೀಯ ಜೊತೆ)","s.vert":"ಶೃಂಗಾಭಿಮುಖ ಕೋನಗಳು ಸಮ",
  "q1.roof":"ಫಲಕದಲ್ಲಿ: ತ್ರಿಭುಜದಲ್ಲಿ ∠A = {a}°, ∠B = {b}°. ∠C ಕಂಡುಹಿಡಿದು ಕಾರಣ ಕೊಡಿ.","s.sum":"ತ್ರಿಭುಜದ ಕೋನಗಳ ಮೊತ್ತ 180°",
  "q1.easel":"ಫಲಕದಲ್ಲಿ: ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜದ ಶೃಂಗ ಕೋನ {a}°. ಪಾದ ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s.iso":"ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜದ ಪಾದ ಕೋನಗಳು ಸಮ",
  "q1.well":"ಫಲಕದಲ್ಲಿ: ಎರಡು ಮನೆಗಳ ನಡುವಿನ ದೂರ {s} m; ಬಾವಿ ಅವುಗಳ ಮಧ್ಯಬಿಂದುವಿನಿಂದ {h} m ದೂರದಲ್ಲಿ ಲಂಬಾರ್ಧಕದ ಮೇಲಿದೆ. ಪ್ರತಿ ಮನೆಯಿಂದ ಎಷ್ಟು ದೂರ?","s.pb":"ಲಂಬಾರ್ಧಕದ ಮೇಲಿನ ಬಿಂದುಗಳು A ಮತ್ತು B ಯಿಂದ ಸಮದೂರದಲ್ಲಿರುತ್ತವೆ",
  "q1.truss":"ಫಲಕದಲ್ಲಿ: △A⁠B⁠C ಮತ್ತು △P⁠Q⁠R ಎರಡರ ಬಾಹುಗಳೂ {s} m, {b} m, {c} m. ಅವು ಸರ್ವಸಮವೇ, ∠P ಎಷ್ಟು?","s.sss":"ಸಮ ಬಾಹುಗಳ ಮೂರು ಜೊತೆಗಳು: ಬಾ.ಬಾ.ಬಾ",
  "q1.centroid":"ಫಲಕದಲ್ಲಿ: ಮಧ್ಯರೇಖೆ AD = {m} m. AG ಮತ್ತು GD ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಎರಡು ರೇಖೆಗಳು ಛೇದಿಸುತ್ತವೆ. ಒಂದು ಕೋನ {x}°. ಉಳಿದ ಮೂರು ಕೋನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ತ್ರಿಭುಜದಲ್ಲಿ C ಯಲ್ಲಿ ಬಾಹ್ಯ ಕೋನ ಉಂಟಾಗಿದೆ. ಒಳ ಎದುರು ಕೋನಗಳು {a}° ಮತ್ತು {b}°. ಬಾಹ್ಯ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.","s.ext":"ಬಾಹ್ಯ ಕೋನ = ಎರಡು ಒಳ ಎದುರು ಕೋನಗಳ ಮೊತ್ತ",
  "q4":"ಸಮದ್ವಿಬಾಹು ತ್ರಿಭುಜದ ಶೃಂಗ ಕೋನ {a}°. ಪ್ರತಿ ಪಾದ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5.1":"ಎರಡು ತ್ರಿಭುಜಗಳ ಮೂರೂ ಬಾಹುಗಳು ಜೊತೆಯಾಗಿ ಸಮ. ಯಾವ ನಿಯಮ ಸರ್ವಸಮತೆ ತೋರಿಸುತ್ತದೆ?","s5.1":"ಮೂರು ಬಾಹುಗಳು","q5.2":"ಎರಡು ಬಾಹುಗಳು ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಕೋನ ಸಮ. ಯಾವ ನಿಯಮ?","s5.2":"ಬಾಹು, ಒಳಗೊಂಡ ಕೋನ, ಬಾಹು",
  "q5.3":"ಎರಡು ಕೋನಗಳು ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಬಾಹು ಸಮ. ಯಾವ ನಿಯಮ?","s5.3":"ಕೋನ, ಒಳಗೊಂಡ ಬಾಹು, ಕೋನ","q5.4":"ಎರಡು ಲಂಬಕೋನ ತ್ರಿಭುಜಗಳ ವಿಕರ್ಣಗಳು ಸಮ ಮತ್ತು ಒಂದು ಬಾಹು ಸಮ. ಯಾವ ನಿಯಮ?","s5.4":"ಲಂಬಕೋನ, ವಿಕರ್ಣ, ಬಾಹು","s5b":"ಕೊಟ್ಟ ಭಾಗಗಳನ್ನು ಸರ್ವಸಮತೆಯ ನಿಯಮಕ್ಕೆ ಹೊಂದಿಸಿ",
  "q6":"ತ್ರಿಭುಜದ ಒಂದು ಮಧ್ಯರೇಖೆ {m} cm. ಗುರುತ್ವ ಕೇಂದ್ರ ಶೃಂಗದಿಂದ ಮತ್ತು ಬಾಹುವಿನ ಮಧ್ಯಬಿಂದುವಿನಿಂದ ಎಷ್ಟು ದೂರ?"
 }
},
kw:{
  en:{law:["proof","prove","two-column","flow proof","congruence","congruent","sss","sas","asa","rhs","theorem"],
    gb:["two-column","flow proof","prove the","prove that"],
    ex:{scissors:["vertical angles","vertically opposite","scissors"],roof:["angle sum","angles of a triangle","roof truss","triangle add to 180"],easel:["isosceles","base angles","easel"],well:["perpendicular bisector","equidistant","well"],truss:["sss","truss","rigid","congruence proof"],centroid:["medians","centroid","2:1","median"]},
    param:{a1:["angle"]}},
  es:{law:["demostración","demuestra","dos columnas","congruencia","congruentes","lll","lal","teorema"],
    gb:["dos columnas","demuestra que"],
    ex:{scissors:["opuestos por el vértice","tijeras"],roof:["suma de ángulos","cercha","techo"],easel:["isósceles","ángulos de la base","caballete"],well:["mediatriz","equidista","pozo"],truss:["armadura","lll","rígid"],centroid:["medianas","baricentro"]},
    param:{a1:["ángulo"]}},
  hi:{law:["उपपत्ति","सिद्ध कीजिए","सर्वांगसम","प्रमेय","दो-स्तंभ"],
    gb:["सिद्ध कीजिए"],
    ex:{scissors:["शीर्षाभिमुख","कैंची"],roof:["कोणों का योग","छत"],easel:["समद्विबाहु","आधार कोण","चित्रफलक"],well:["लंब समद्विभाजक","कुआँ","समदूरस्थ"],truss:["पुल का ढाँचा"],centroid:["माध्यिकाएँ","केन्द्रक","केंद्रक"]},
    param:{a1:["कोण"]}},
  te:{law:["నిరూపణ","నిరూపించండి","సర్వసమాన","సిద్ధాంతం"],
    gb:["నిరూపించండి"],
    ex:{scissors:["శీర్షాభిముఖ","కత్తెర"],roof:["కోణాల మొత్తం","పైకప్పు"],easel:["సమద్విబాహు","భూ కోణాలు"],well:["లంబ సమద్విఖండన","బావి","సమదూర"],truss:["వంతెన చట్ర"],centroid:["మధ్యగత రేఖలు","కలిసే బిందువు"]},
    param:{a1:["కోణం"]}},
  ta:{law:["நிரூபணம்","நிரூபி","சர்வசம","தேற்றம்"],
    gb:["நிரூபிக்க"],
    ex:{scissors:["குத்தெதிர்","கத்தரிக்கோல்"],roof:["கோணக் கூடுதல்","கூரை"],easel:["இருசமபக்க","அடிக்கோண"],well:["செங்குத்து இருசமவெட்டி","கிணறு","சம தொலைவ"],truss:["பாலத் தாங்கி"],centroid:["நடுக்கோடுகள்","நடுக்கோட்டு மைய"]},
    param:{a1:["கோணம்"]}},
  kn:{law:["ಸಾಧನೆ","ಸಾಧಿಸಿ","ಸರ್ವಸಮ","ಪ್ರಮೇಯ"],
    gb:["ಸಾಧಿಸಿ"],
    ex:{scissors:["ಶೃಂಗಾಭಿಮುಖ","ಕತ್ತರಿ"],roof:["ಕೋನಗಳ ಮೊತ್ತ","ಛಾವಣಿ"],easel:["ಸಮದ್ವಿಬಾಹು","ಪಾದ ಕೋನ"],well:["ಲಂಬಾರ್ಧಕ","ಬಾವಿ","ಸಮ ದೂರ"],truss:["ಸೇತುವೆ ಚೌಕಟ್ಟು"],centroid:["ಮಧ್ಯರೇಖೆಗಳು","ಗುರುತ್ವ ಕೇಂದ್ರ"]},
    param:{a1:["ಕೋನ"]}}
}
});
})(window.TB);
