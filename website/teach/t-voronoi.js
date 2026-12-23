// Voronoi Diagrams: Perpendicular Bisectors, Cells, Nearest Site, Adding a Site, Largest Empty Circle — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='voronoi', tx=TB.tr(ID), J='⁠';
const MD=['⊥ AB','▦ V(Pᵢ)','📍 → Pᵢ','➕ P','◯ r ma'+J+'x'], MK=['bis','cell','near','add','lec'], mi=v=>Math.max(0,MD.indexOf(v));
const W0=10, H0=8, NM='ABCDEFG';
const SITES={pumps:[[2,3],[8,5],[5,7]],towers:[[2,2],[6,1],[8,5],[4,6],[1,7]],hospital:[[2,6],[7,7],[5,3],[9,2]],shops:[[2,2],[8,2],[5,6],[2,7]],camp:[[1,1],[9,2],[3,6],[8,7]]};
const clip=(poly,a,b,c)=>{ const out=[]; for(let i=0;i<poly.length;i++){ const P=poly[i], Q=poly[(i+1)%poly.length], fp=a*P[0]+b*P[1]-c, fq=a*Q[0]+b*Q[1]-c;
  if(fp<=1e-12) out.push(P); if((fp<-1e-12&&fq>1e-12)||(fp>1e-12&&fq<-1e-12)){ const t=fp/(fp-fq); out.push([P[0]+t*(Q[0]-P[0]),P[1]+t*(Q[1]-P[1])]); } } return out; };
const cells=S=>S.map((p,i)=>{ let poly=[[0,0],[W0,0],[W0,H0],[0,H0]]; S.forEach((q,j)=>{ if(i===j||(q[0]===p[0]&&q[1]===p[1])) return; const a=q[0]-p[0], b=q[1]-p[1], c=(q[0]*q[0]+q[1]*q[1]-p[0]*p[0]-p[1]*p[1])/2; poly=clip(poly,a,b,c); }); return poly; });
const area=P=>{ let s=0; for(let i=0;i<P.length;i++){ const a=P[i], b=P[(i+1)%P.length]; s+=a[0]*b[1]-b[0]*a[1]; } return Math.abs(s)/2; };
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const bisector=(A,B)=>{ const mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2, dx=B[0]-A[0], dy=B[1]-A[1];
  if(Math.abs(dy)<1e-12) return {mx,my,eq:'x = '+fmt(mx,3),m:Infinity}; if(Math.abs(dx)<1e-12) return {mx,my,eq:'y = '+fmt(my,3),m:0};
  const m=-dx/dy, c=my-m*mx; return {mx,my,m,c,eq:'y = '+fmt(m,3)+'x '+(c<0?'− ':'+ ')+fmt(Math.abs(c),3)}; };
TB.topic({
id:ID, subj:'math', ord:177, short:"|PA| = |PB| ⇔ P on ⊥ AB",
hint:[],
route:[{re:'vorono[iï]|nearest (site|neighbou?r site)|largest empty circle|diagrama de voronoi|c[ií]rculo vac[ií]o m[aá]s grande|celdas? de voronoi',kw:'vow',s:30}],
formula:'⊥ AB: through ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2) with gradient −(x₂ − x₁) ÷ (y₂ − y₁)',
params:{ md:{l:'p.md',choice:MD}, qx:{l:'p.qx',u:'km',min:0,max:10,step:0.5}, qy:{l:'p.qy',u:'km',min:0,max:8,step:0.5} },
examples:[
  {id:'pumps',set:{md:MD[0],qx:5,qy:4}},
  {id:'towers',set:{md:MD[1],qx:5,qy:4}},
  {id:'hospital',set:{md:MD[2],qx:6.5,qy:5}},
  {id:'shops',set:{md:MD[3],qx:5,qy:3.5}},
  {id:'camp',set:{md:MD[4],qx:5,qy:4}}
],
calc(p){ return {mo:mi(p.md)}; },
st(p,e){ const S=(SITES[e.id]||SITES.towers).map(s=>s.slice()), mo=mi(p.md), Q=[p.qx,p.qy], C=cells(S), R={S,C,Q,mo};
  R.bis=bisector(S[0],S[1]); R.dA=dist(Q,S[0]); R.dB=dist(Q,S[1]);
  R.d=S.map(s=>dist(Q,s)); R.ni=R.d.indexOf(Math.min(...R.d)); R.areas=C.map(area);
  const S2=S.concat([Q]); R.C2=cells(S2); R.newA=area(R.C2[S.length]); R.lost=C.map((c,i)=>area(c)-area(R.C2[i]));
  let best=null; const inner=v=>v[0]>1e-6&&v[0]<W0-1e-6&&v[1]>1e-6&&v[1]<H0-1e-6; for(const only of [true,false]){ C.forEach((poly,i)=>poly.forEach(v=>{ if(only&&!inner(v)) return; const r=Math.min(...S.map(s=>dist(v,s))); if(!best||r>best.r+1e-9) best={c:v,r,i}; })); if(best) break; } R.lec=best; R.on=S.map((s,i)=>Math.abs(dist(best.c,s)-best.r)<1e-6?i:-1).filter(i=>i>=0);
  return R; },
vals(p,r0,e){ const R=this.st(p,e), S=R.S, P=i=>NM[i]+'('+S[i].join(', ')+')';
  if(R.mo===0) return [[tx('v.sites'),P(0)+', '+P(1)],[tx('v.mid'),'('+fmt(R.bis.mx,3)+', '+fmt(R.bis.my,3)+')'],['⊥ AB',R.bis.eq],['|QA|, |QB|',fmt(R.dA,3)+', '+fmt(R.dB,3)]];
  if(R.mo===1) return [[tx('v.n'),String(S.length)],[tx('v.areas'),R.areas.map((a,i)=>NM[i]+' '+fmt(a,2)).join(', ')]];
  if(R.mo===2) return [['Q','('+fmt(p.qx)+', '+fmt(p.qy)+')'],[tx('v.near'),NM[R.ni]],[tx('v.dist'),fmt(R.d[R.ni],3)+' km']];
  if(R.mo===3) return [[tx('v.new'),'('+fmt(p.qx)+', '+fmt(p.qy)+')'],[tx('v.newA'),fmt(R.newA,2)+' km²'],[tx('v.lose'),R.lost.map((l,i)=>l>1e-6?NM[i]+' '+fmt(l,2):'').filter(Boolean).join(', ')||'—']];
  return [[tx('v.centre'),'('+fmt(R.lec.c[0],3)+', '+fmt(R.lec.c[1],3)+')'],[tx('v.r'),fmt(R.lec.r,3)+' km'],[tx('v.on'),R.on.map(i=>NM[i]).join(', ')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,e){ const R=this.st(p,e), S=R.S, mo=R.mo, f=v=>fmt(v,2), q=`(${fmt(p.qx)}, ${fmt(p.qy)})`, P=i=>NM[i]+'('+S[i].join(', ')+')', out=[], W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(['pumps','towers','hospital','shops','camp'].includes(e.id)?W('ex_'+e.id,{list:S.map((s,i)=>P(i)).join(', '),n:S.length,q}):undefined);
  out.push(W('idea'));
  if(mo===0){ out.push(W('bis',{mx:fmt(R.bis.mx,2),my:fmt(R.bis.my,2)}));
    const v={q,dA:f(R.dA),dB:f(R.dB),who:R.dA<R.dB?'A':'B'};
    out.push(W(Math.abs(R.dA-R.dB)<1e-9?'both':'belong',v)); }
  else if(mo===1){ const big=R.areas.indexOf(Math.max(...R.areas)); out.push(W('cells',{n:S.length,big:NM[big],a:f(R.areas[big])})); }
  else if(mo===2) out.push(W('near',{q,list:R.d.map((d,i)=>NM[i]+' '+f(d)).join(', '),nm:NM[R.ni]}));
  else if(mo===3) out.push(W('newSite',{a:f(R.newA)}));
  else out.push(W('lec',{x:f(R.lec.c[0]),y:f(R.lec.c[1]),r:f(R.lec.r),on:R.on.map(i=>NM[i]).join(', ')}));
  out.push(W(mo===3?'tryNew':mo===4||mo===1?'tryView':'tryQ'));
  return out; },
talk(p,r0,e){ const R=this.st(p,e), S=R.S, o={A:'('+S[0].join(', ')+')',B:'('+S[1].join(', ')+')',mx:fmt(R.bis.mx,3),my:fmt(R.bis.my,3),eq:R.bis.eq,q:'('+fmt(p.qx)+', '+fmt(p.qy)+')',dA:fmt(R.dA,3),dB:fmt(R.dB,3),n:S.length,N:NM[R.ni],d:fmt(R.d[R.ni],3),na:fmt(R.newA,2),cx:fmt(R.lec.c[0],3),cy:fmt(R.lec.c[1],3),r:fmt(R.lec.r,3),on:R.on.map(i=>NM[i]).join(', '),big:NM[R.areas.indexOf(Math.max(...R.areas))]};
  return [tx('t1.'+MK[R.mo],o),tx('t2.'+MK[R.mo],o),tx('t3'),tx('t4.'+e.id)]; },
draw(c,W,H,p,r0,t,e){
  sky(c,W,H); c.save(); const fin=t>=999, R=this.st(p,e), S=R.S, mo=R.mo, sc=55, x0=40, y0=500, X=v=>x0+v*sc, Y=v=>y0-v*sc;
  label(c,{pumps:'💧',towers:'📡',hospital:'🏥',shops:'🍦',camp:'🏕️'}[e.id]+' '+tx('c.m.'+MK[mo]),220,26,THEME.gold,17);
  c.fillStyle=THEME.panel; c.fillRect(X(0),Y(H0),W0*sc,H0*sc); c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=W0;i++){ c.beginPath(); c.moveTo(X(i),Y(0)); c.lineTo(X(i),Y(H0)); c.stroke(); } for(let j=0;j<=H0;j++){ c.beginPath(); c.moveTo(X(0),Y(j)); c.lineTo(X(W0),Y(j)); c.stroke(); }
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; for(let i=0;i<=W0;i+=2) c.fillText(String(i),X(i),Y(0)+14); c.textAlign='right'; for(let j=0;j<=H0;j+=2) c.fillText(String(j),X(0)-4,Y(j)+4);
  const pal=['rgba(57,208,255,0.22)','rgba(255,95,168,0.22)','rgba(61,220,151,0.22)','rgba(255,201,77,0.25)','rgba(160,130,255,0.25)','rgba(255,150,80,0.25)','rgba(200,200,200,0.25)'];
  const poly=(P,fill,stroke,lw)=>{ if(!P.length) return; c.beginPath(); P.forEach((v,i)=>i?c.lineTo(X(v[0]),Y(v[1])):c.moveTo(X(v[0]),Y(v[1]))); c.closePath(); if(fill){ c.fillStyle=fill; c.fill(); } if(stroke){ c.strokeStyle=stroke; c.lineWidth=lw||2; c.stroke(); } };
  const ph=fin?1:(t%6)/5;
  if(mo===0){ const A=S[0], B=S[1], b=R.bis; c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.lineWidth=2; c.beginPath(); c.moveTo(X(A[0]),Y(A[1])); c.lineTo(X(B[0]),Y(B[1])); c.stroke(); c.setLineDash([]);
    c.save(); c.beginPath(); c.rect(X(0),Y(H0),W0*sc,H0*sc); c.clip(); c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); const dx=-(B[1]-A[1]), dy=B[0]-A[0], L=Math.hypot(dx,dy); c.moveTo(X(b.mx-dx/L*20),Y(b.my-dy/L*20)); c.lineTo(X(b.mx+dx/L*20),Y(b.my+dy/L*20)); c.stroke();
    const s=fin?2:(Math.sin(t*0.9)*4), P=[b.mx+dx/L*s,b.my+dy/L*s]; c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(X(P[0]),Y(P[1])); c.lineTo(X(A[0]),Y(A[1])); c.moveTo(X(P[0]),Y(P[1])); c.lineTo(X(B[0]),Y(B[1])); c.stroke(); c.fillStyle=THEME.good; c.beginPath(); c.arc(X(P[0]),Y(P[1]),6,0,7); c.fill(); c.restore();
    label(c,'|PA| = |PB| = '+fmt(dist(P,A),2),X(P[0]),Y(P[1])-20,THEME.good,13);
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(b.mx),Y(b.my),5,0,7); c.fill(); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(p.qx),Y(p.qy),6,0,7); c.fill(); label(c,'Q',X(p.qx)+14,Y(p.qy)-12,THEME.force,13); }
  else { const CC=mo===3?R.C2:R.C, SS=mo===3?S.concat([R.Q]):S;
    CC.forEach((P,i)=>{ c.save(); poly(P); c.clip(); if(mo===1&&!fin){ c.fillStyle=pal[i%7]; c.beginPath(); c.arc(X(SS[i][0]),Y(SS[i][1]),ph*600,0,7); c.fill(); } else { c.fillStyle=pal[i%7]; c.fillRect(0,0,W,H); } c.restore();
      poly(P,null,mo===3&&i===SS.length-1?THEME.force:THEME.ink,mo===3&&i===SS.length-1?(fin?4:3+2*Math.sin(t*4)):2); });
    if(mo===3){ R.C.forEach(P=>{ c.setLineDash([4,5]); poly(P,null,THEME.muted,1.5); c.setLineDash([]); }); }
    if(mo===2){ const k=fin?R.ni:Math.floor(t*1.5)%S.length; S.forEach((s,i)=>{ c.strokeStyle=i===R.ni?THEME.gold:THEME.muted; c.lineWidth=i===R.ni?4:1.5; c.setLineDash(i===R.ni?[]:[5,5]); c.beginPath(); c.moveTo(X(p.qx),Y(p.qy)); c.lineTo(X(s[0]),Y(s[1])); c.stroke(); c.setLineDash([]); if(i===k) label(c,fmt(R.d[i],2),(X(p.qx)+X(s[0]))/2,(Y(p.qy)+Y(s[1]))/2,i===R.ni?THEME.gold:THEME.ink,13); });
      c.fillStyle=THEME.force; c.beginPath(); c.arc(X(p.qx),Y(p.qy),8,0,7); c.fill(); label(c,'Q',X(p.qx)+16,Y(p.qy)-12,THEME.force,13); }
    if(mo===4){ const L=R.lec; c.save(); c.beginPath(); c.rect(X(0),Y(H0),W0*sc,H0*sc); c.clip(); c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.arc(X(L.c[0]),Y(L.c[1]),L.r*sc*ph,0,7); c.stroke(); c.restore(); c.fillStyle=THEME.good; c.beginPath(); c.arc(X(L.c[0]),Y(L.c[1]),6,0,7); c.fill(); label(c,'r = '+fmt(L.r,2)+' km',X(L.c[0]),Y(L.c[1])-18,THEME.good,14); }
    if(mo===3){ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(p.qx),Y(p.qy),9,0,7); c.fill(); label(c,NM[S.length],X(p.qx)+16,Y(p.qy)-12,THEME.force,14); } }
  S.forEach((s,i)=>{ c.fillStyle=mo===2&&i===R.ni?THEME.gold:THEME.vel; c.beginPath(); c.arc(X(s[0]),Y(s[1]),9,0,7); c.fill(); label(c,NM[i],X(s[0])+16,Y(s[1])-12,THEME.ink,14); });
  let L; const P=i=>NM[i]+'('+S[i].join(', ')+')';
  if(mo===0) L=[P(0)+',  '+P(1),`M = (${fmt(R.bis.mx,3)}, ${fmt(R.bis.my,3)})`,R.bis.eq,`|QA| = ${fmt(R.dA,3)},  |QB| = ${fmt(R.dB,3)}`];
  else if(mo===1) L=S.map((s,i)=>`${P(i)}: ${fmt(R.areas[i],2)} km²`);
  else if(mo===2) L=S.map((s,i)=>`|Q${NM[i]}| = ${fmt(R.d[i],3)}${i===R.ni?'  ✓':''}`);
  else if(mo===3) L=[`${NM[S.length]}(${fmt(p.qx)}, ${fmt(p.qy)}): ${fmt(R.newA,2)} km²`,...R.lost.map((l,i)=>l>1e-6?`${NM[i]}: −${fmt(l,2)} km²`:'').filter(Boolean)];
  else L=[`(${fmt(R.lec.c[0],3)}, ${fmt(R.lec.c[1],3)})`,`r = ${fmt(R.lec.r,3)} km`,R.on.map(i=>NM[i]).join(', ')];
  readout(c,L,640,60);
  c.restore(); },
problems(p,r0,e){ const R=this.st(p,e), S=R.S, mo=R.mo, P=i=>NM[i]+'('+S[i].join(', ')+')', q=`(${fmt(p.qx)}, ${fmt(p.qy)})`; let cur;
  if(mo===0) cur={from:true,q:tx('q1.bis',{A:P(0),B:P(1)}),steps:[`M = (${fmt(R.bis.mx,3)}, ${fmt(R.bis.my,3)})`,isFinite(R.bis.m)&&R.bis.m!==0?`m(AB) = ${fmt((S[1][1]-S[0][1])/(S[1][0]-S[0][0]),3)} ⇒ m(⊥) = ${fmt(R.bis.m,3)}`:'AB ∥ '+(R.bis.m===0?'y':'x'),R.bis.eq],ans:R.bis.eq};
  else if(mo===1) cur={from:true,q:tx('q1.cell',{n:S.length}),steps:[tx('s.cell'),R.areas.map((a,i)=>NM[i]+' '+fmt(a,2)).join(', ')],ans:NM[R.areas.indexOf(Math.max(...R.areas))]};
  else if(mo===2) cur={from:true,q:tx('q1.near',{q}),steps:[R.d.map((d,i)=>'|Q'+NM[i]+'| = '+fmt(d,3)).join(', '),tx('s.near',{N:NM[R.ni]})],ans:NM[R.ni]+', '+fmt(R.d[R.ni],3)+' km'};
  else if(mo===3) cur={from:true,q:tx('q1.add',{q}),steps:[tx('s.add'),`${fmt(R.newA,2)} km²`],ans:fmt(R.newA,2)+' km²'};
  else cur={from:true,q:tx('q1.lec',{n:S.length}),steps:[tx('s.lec'),`(${fmt(R.lec.c[0],3)}, ${fmt(R.lec.c[1],3)}), r = ${fmt(R.lec.r,3)}`],ans:fmt(R.lec.r,3)+' km'};
  const A2=[rint(0,4),rint(0,4)], B2=[A2[0]+pick([2,4,6]),A2[1]+pick([2,4,-2])], b2=bisector(A2,B2);
  const q2={q:tx('q2',{A:'('+A2.join(', ')+')',B:'('+B2.join(', ')+')'}),steps:[`M = (${fmt(b2.mx,3)}, ${fmt(b2.my,3)})`,`m(AB) = ${fmt((B2[1]-A2[1])/(B2[0]-A2[0]),3)} ⇒ m(⊥) = ${fmt(b2.m,3)}`],ans:b2.eq};
  const T3=[[1,1],[7,2],[4,6]], Q3=[rint(0,8),rint(0,7)], d3=T3.map(s=>dist(Q3,s)), n3=d3.indexOf(Math.min(...d3));
  const q3={q:tx('q3',{q:'('+Q3.join(', ')+')'}),steps:[d3.map((d,i)=>'|Q'+NM[i]+'| = '+fmt(d,3)).join(', '),tx('s.near',{N:NM[n3]})],ans:NM[n3]};
  const a4=pick([2,4,6]), b4=pick([2,4,6]); const V4=[a4/2,b4/2], r4=Math.hypot(a4,b4)/2;
  const q4={q:tx('q4',{a:a4,b:b4}),steps:[tx('s.cc'),`(${fmt(V4[0])}, ${fmt(V4[1])}),  r = √(${a4/2}² + ${b4/2}²) = ${fmt(r4,3)}`],ans:`(${fmt(V4[0])}, ${fmt(V4[1])})`};
  const w5=pick([4,6,8]), h5=pick([3,5]);
  const q5={q:tx('q5',{w:2*w5,h:h5}),steps:[`⊥ AB: x = ${w5}`,`${w5} × ${h5} = ${w5*h5}`],ans:w5*h5+' km²'};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const m=x.raw.match(/\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*\)/); if(m){ setP('qx',+m[1],'Q = ('+m[1]+', '+m[2]+')'); setP('qy',+m[2],' '); }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","perpendicular bisector between two village water pumps: which pump is nearer, voronoi, Q at (5, 4)","pumps",{"md":MD[0],"qx":5,"qy":4}],
  ["en","voronoi diagram of phone masts: the cell each mast serves","towers",{"md":MD[1]}],
  ["en","voronoi: nearest hospital to a home at (6.5, 5)","hospital",{"md":MD[2],"qx":6.5,"qy":5}],
  ["en","voronoi: adding a new ice-cream stall at (5, 3.5)","shops",{"md":MD[3],"qx":5,"qy":3.5}],
  ["en","largest empty circle: quietest campsite far from villages, voronoi","camp",{"md":MD[4]}],
  ["es","diagrama de voronoi: hospital más cercano a una casa en (3, 4)","hospital",{"md":MD[2],"qx":3,"qy":4}],
  ["es","círculo vacío más grande: campamento tranquilo lejos de los pueblos, voronoi","camp",{"md":MD[4]}],
  ["hi","वोरोनोई आरेख: मोबाइल टावर के क्षेत्र","towers",{"md":MD[1]}],
  ["hi","वोरोनोई: नई आइसक्रीम दुकान (6, 2) पर जोड़ें","shops",{"md":MD[3],"qx":6,"qy":2}],
  ["te","వొరొనోయ్ చిత్రం: (2, 3) వద్ద ఇంటికి అతి సమీప ఆసుపత్రి","hospital",{"md":MD[2],"qx":2,"qy":3}],
  ["te","వొరొనోయ్: రెండు నీటి పంపుల లంబ సమద్విఖండన రేఖ, (4, 5)","pumps",{"md":MD[0],"qx":4,"qy":5}],
  ["ta","வோரனாய் வரைபடம்: மிகப் பெரிய வெற்று வட்டம், அமைதியான முகாம்","camp",{"md":MD[4]}],
  ["ta","வோரனாய்: புதிய ஐஸ்கிரீம் கடை (7, 5) இல்","shops",{"md":MD[3],"qx":7,"qy":5}],
  ["kn","ವೊರೊನಾಯ್ ರೇಖಾಚಿತ್ರ: ಮೊಬೈಲ್ ಗೋಪುರಗಳ ಪ್ರದೇಶ","towers",{"md":MD[1]}],
  ["kn","ವೊರೊನಾಯ್: (8, 6) ಮನೆಗೆ ಅತಿ ಸಮೀಪದ ಆಸ್ಪತ್ರೆ","hospital",{"md":MD[2],"qx":8,"qy":6}]
],
i18n:{
 en:{
   "sw.ex_pumps":"A village has water pumps at {list} (in km).","sw.ex_towers":"Phone masts stand at {n} places on a 10 km × 8 km map.","sw.ex_hospital":"A town has {n} hospitals. A home is at Q{q}.","sw.ex_shops":"{n} ice-cream stalls share a park. A new stall opens at {q}.","sw.ex_camp":"A field has {n} noisy spots. Where is the quietest place to camp?","sw.idea":"A <b>Voronoi diagram</b> splits a map into cells: every point belongs to its <b>nearest</b> site. The border between two sites is the line of points equally far from both (the perpendicular bisector).","sw.bis":"The border between A and B passes through their midpoint ({mx}, {my}) at right angles to AB.","sw.belong":"Q{q} is {dA} km from A and {dB} km from B, so it belongs to <b>{who}</b>.","sw.both":"Q{q} is {dA} km from A and {dB} km from B, so it belongs to <b>both (it is on the border)</b>.","sw.cells":"The {n} sites make {n} cells. The biggest cell belongs to <b>{big}</b> ({a} km²): it serves the most land.","sw.near":"From Q{q}, the distances are {list} km. The nearest is <b>{nm}</b>, so Q is in {nm}'s cell.","sw.newSite":"The new site takes a cell of <b>{a} km²</b> from its neighbours. Cells far away do not change.","sw.lec":"The quietest spot is the centre of the largest circle with no site inside: ({x}, {y}), <b>{r} km</b> from the nearest spots ({on}).","sw.tryNew":"Try it: move the new stall with the x and y sliders and watch the size of its cell change.","sw.tryView":"Try it: switch the view to \"📍 → Pᵢ\" and move point Q to find which cell it falls in.","sw.tryQ":"Try it: move point Q with the sliders and see which cell it falls in.",
  "name":"Voronoi Diagrams: Nearest Sites, Cells and the Largest Empty Circle",
  "fsub":"every point belongs to the cell of its nearest site; cell edges lie on perpendicular bisectors",
  "idea":"Given sites (towers, hospitals, shops), a Voronoi diagram splits the map into cells: each point goes to its nearest site. The edge between two neighbouring cells lies on the perpendicular bisector of the two sites, where both are equally far. Adding a site carves out a new cell; the centre of the largest empty circle (farthest from every site) is at a vertex of the diagram or on the boundary.",
  "p.md":"view","p.qx":"point Q: x","p.qy":"point Q: y",
  "ex.pumps":"💧 Two village water pumps (perpendicular bisector)","ex.towers":"📡 Phone masts and the areas they serve","ex.hospital":"🏥 Nearest hospital to a home","ex.shops":"🍦 A new ice-cream stall joins the market","ex.camp":"🏕️ Quietest campsite: largest empty circle",
  "v.sites":"sites","v.mid":"midpoint","v.n":"number of sites","v.areas":"cell areas (km²)","v.near":"nearest site","v.dist":"distance","v.new":"new site","v.newA":"area of the new cell","v.lose":"area lost (km²)","v.centre":"centre","v.r":"radius","v.on":"sites on the circle",
  "c.m.bis":"perpendicular bisector","c.m.cell":"Voronoi cells","c.m.near":"nearest site","c.m.add":"adding a site","c.m.lec":"largest empty circle",
  "t1.bis":"A{A} and B{B}: midpoint ({mx}, {my}); the perpendicular bisector is {eq}. Every point on it is equally far from A and B.",
  "t2.bis":"Gradient of the bisector = −1 ÷ gradient of AB. Points on A's side are nearer A: Q is {dA} km from A and {dB} km from B.",
  "t1.cell":"The {n} sites split the field into {n} cells; the largest cell belongs to {big}. Each edge is part of a perpendicular bisector.",
  "t2.cell":"Three cells meet at a vertex that is equally far from three sites: the centre of the circle through them.",
  "t1.near":"From Q{q} the nearest site is {N}, {d} km away: Q lies in {N}'s cell.",
  "t2.near":"To find the nearest site you only need to know which cell the point is in — no need to measure to every site.",
  "t1.add":"A new site at {q} takes a cell of {na} km² from its neighbours; cells far away do not change.",
  "t2.add":"To add a site: draw the bisectors with its nearby sites, keep the parts that enclose it, and erase the old edges inside the new cell.",
  "t1.lec":"The largest empty circle has centre ({cx}, {cy}) and radius {r} km, touching {on}: no site is closer to that point.",
  "t2.lec":"Its centre is always at a Voronoi vertex (or on the edge of the region), so only those points need checking.",
  "t3":"Ask: where would you put one more site to serve people best, and how would the cells change?",
  "t4.pumps":"In a village with two hand pumps, households on each side of the bisector walk to their nearer pump.",
  "t4.towers":"Mobile networks plan which mast serves which area with Voronoi-like cells.",
  "t4.hospital":"Emergency services use nearest-site maps to send the closest ambulance.",
  "t4.shops":"A new stall takes customers only from its neighbours: the Voronoi diagram shows from whom and how many.",
  "t4.camp":"Planners use the largest empty circle to place a noisy site, or a quiet campsite, as far as possible from homes.",
  "q1.bis":"On the board: find the equation of the perpendicular bisector of {A} and {B}.",
  "q1.cell":"On the board: for the {n} sites, which site has the largest Voronoi cell?",
  "q1.near":"On the board: which site is nearest to Q{q}, and how far is it?",
  "q1.add":"On the board: a new site is added at {q}. Find the area of its Voronoi cell.",
  "q1.lec":"On the board: for the {n} sites in the field, find the centre and radius of the largest empty circle.",
  "q2":"Find the equation of the perpendicular bisector of A{A} and B{B}.",
  "q3":"Sites A(1, 1), B(7, 2), C(4, 6). Which site is nearest to Q{q}?",
  "q4":"Sites at (0, 0), ({a}, 0) and (0, {b}). Find the Voronoi vertex equally far from all three.",
  "q5":"A field 0 ≤ x ≤ {w}, 0 ≤ y ≤ {h} has sites A(1, 1) and B({w} − 1, 1). Find the area of A's cell.",
  "s.cell":"each cell is the region nearer its site than any other; add up its area","s.near":"the smallest distance is to {N}","s.add":"bisectors with its neighbours enclose the new cell","s.lec":"check every Voronoi vertex and corner; the farthest from its sites wins","s.cc":"the vertex is the circumcentre: on the bisectors x = a ÷ 2 and y = b ÷ 2"
 },
 es:{
   "sw.ex_pumps":"Un pueblo tiene bombas de agua en {list} (en km).","sw.ex_towers":"Hay antenas de telefonía en {n} lugares de un mapa de 10 km × 8 km.","sw.ex_hospital":"Una ciudad tiene {n} hospitales. Una casa está en Q{q}.","sw.ex_shops":"{n} puestos de helados se reparten un parque. Un puesto nuevo abre en {q}.","sw.ex_camp":"Un campo tiene {n} lugares ruidosos. ¿Dónde está el sitio más tranquilo para acampar?","sw.idea":"Un <b>diagrama de Voronoi</b> divide un mapa en celdas: cada punto pertenece a su sitio <b>más cercano</b>. La frontera entre dos sitios es la línea de puntos que están igual de lejos de ambos (la mediatriz).","sw.bis":"La frontera entre A y B pasa por su punto medio ({mx}, {my}) formando ángulo recto con AB.","sw.belong":"Q{q} está a {dA} km de A y a {dB} km de B, así que pertenece a <b>{who}</b>.","sw.both":"Q{q} está a {dA} km de A y a {dB} km de B, así que pertenece a <b>los dos (está en la frontera)</b>.","sw.cells":"Los {n} sitios forman {n} celdas. La celda más grande es de <b>{big}</b> ({a} km²): atiende la mayor superficie.","sw.near":"Desde Q{q}, las distancias son {list} km. El más cercano es <b>{nm}</b>, así que Q está en la celda de {nm}.","sw.newSite":"El sitio nuevo toma a sus vecinos una celda de <b>{a} km²</b>. Las celdas lejanas no cambian.","sw.lec":"El lugar más tranquilo es el centro del círculo más grande sin ningún sitio dentro: ({x}, {y}), a <b>{r} km</b> de los lugares más cercanos ({on}).","sw.tryNew":"Pruébalo: mueve el puesto nuevo con los controles x e y y mira cómo cambia el tamaño de su celda.","sw.tryView":"Pruébalo: cambia la vista a \"📍 → Pᵢ\" y mueve el punto Q para ver en qué celda cae.","sw.tryQ":"Pruébalo: mueve el punto Q con los controles y mira en qué celda cae.",
  "name":"Diagramas de Voronoi: sitio más cercano, celdas y el círculo vacío más grande",
  "fsub":"cada punto pertenece a la celda de su sitio más cercano; los bordes de las celdas están en mediatrices",
  "idea":"Dados unos sitios (antenas, hospitales, tiendas), un diagrama de Voronoi divide el mapa en celdas: cada punto va a su sitio más cercano. El borde entre dos celdas vecinas está en la mediatriz de los dos sitios, donde ambos quedan a igual distancia. Añadir un sitio recorta una celda nueva; el centro del círculo vacío más grande (lo más lejos posible de todos los sitios) está en un vértice del diagrama o en el borde.",
  "p.md":"vista","p.qx":"punto Q: x","p.qy":"punto Q: y",
  "ex.pumps":"💧 Dos bombas de agua de un pueblo (mediatriz)","ex.towers":"📡 Antenas de telefonía y las zonas que cubren","ex.hospital":"🏥 Hospital más cercano a una casa","ex.shops":"🍦 Un nuevo puesto de helados entra al mercado","ex.camp":"🏕️ Campamento más tranquilo: círculo vacío más grande",
  "v.sites":"sitios","v.mid":"punto medio","v.n":"número de sitios","v.areas":"áreas de las celdas (km²)","v.near":"sitio más cercano","v.dist":"distancia","v.new":"sitio nuevo","v.newA":"área de la celda nueva","v.lose":"área perdida (km²)","v.centre":"centro","v.r":"radio","v.on":"sitios sobre el círculo",
  "c.m.bis":"mediatriz","c.m.cell":"celdas de Voronoi","c.m.near":"sitio más cercano","c.m.add":"añadir un sitio","c.m.lec":"círculo vacío más grande",
  "t1.bis":"A{A} y B{B}: punto medio ({mx}, {my}); la mediatriz es {eq}. Cada punto de ella está a igual distancia de A y de B.",
  "t2.bis":"Pendiente de la mediatriz = −1 ÷ pendiente de AB. Los puntos del lado de A están más cerca de A: Q está a {dA} km de A y a {dB} km de B.",
  "t1.cell":"Los {n} sitios dividen el terreno en {n} celdas; la celda mayor es la de {big}. Cada borde es parte de una mediatriz.",
  "t2.cell":"Tres celdas se juntan en un vértice que está a igual distancia de tres sitios: el centro del círculo que pasa por ellos.",
  "t1.near":"Desde Q{q} el sitio más cercano es {N}, a {d} km: Q está en la celda de {N}.",
  "t2.near":"Para hallar el sitio más cercano basta saber en qué celda está el punto; no hace falta medir hasta cada sitio.",
  "t1.add":"Un sitio nuevo en {q} toma una celda de {na} km² de sus vecinos; las celdas lejanas no cambian.",
  "t2.add":"Para añadir un sitio: traza las mediatrices con sus sitios cercanos, quédate con las partes que lo encierran y borra los bordes viejos dentro de la celda nueva.",
  "t1.lec":"El círculo vacío más grande tiene centro ({cx}, {cy}) y radio {r} km, y toca {on}: ningún sitio está más cerca de ese punto.",
  "t2.lec":"Su centro siempre está en un vértice de Voronoi (o en el borde de la región), así que solo hay que revisar esos puntos.",
  "t3":"Pregunta: ¿dónde pondrías un sitio más para atender mejor a la gente y cómo cambiarían las celdas?",
  "t4.pumps":"En un pueblo con dos bombas manuales, las familias de cada lado de la mediatriz van a la bomba más cercana.",
  "t4.towers":"Las redes móviles planifican qué antena cubre cada zona con celdas tipo Voronoi.",
  "t4.hospital":"Los servicios de emergencia usan mapas de sitio más cercano para enviar la ambulancia más próxima.",
  "t4.shops":"Un puesto nuevo solo quita clientes a sus vecinos: el diagrama de Voronoi muestra a quiénes y cuántos.",
  "t4.camp":"Los planificadores usan el círculo vacío más grande para situar una instalación ruidosa, o un campamento tranquilo, lo más lejos posible de las casas.",
  "q1.bis":"En la pizarra: halla la ecuación de la mediatriz de {A} y {B}.",
  "q1.cell":"En la pizarra: para los {n} sitios, ¿qué sitio tiene la celda de Voronoi más grande?",
  "q1.near":"En la pizarra: ¿qué sitio está más cerca de Q{q} y a qué distancia?",
  "q1.add":"En la pizarra: se añade un sitio nuevo en {q}. Halla el área de su celda de Voronoi.",
  "q1.lec":"En la pizarra: para los {n} sitios del terreno, halla el centro y el radio del círculo vacío más grande.",
  "q2":"Halla la ecuación de la mediatriz de A{A} y B{B}.",
  "q3":"Sitios A(1, 1), B(7, 2), C(4, 6). ¿Qué sitio está más cerca de Q{q}?",
  "q4":"Sitios en (0, 0), ({a}, 0) y (0, {b}). Halla el vértice de Voronoi a igual distancia de los tres.",
  "q5":"Un terreno 0 ≤ x ≤ {w}, 0 ≤ y ≤ {h} tiene los sitios A(1, 1) y B({w} − 1, 1). Halla el área de la celda de A.",
  "s.cell":"cada celda es la región más cercana a su sitio que a cualquier otro; suma su área","s.near":"la menor distancia es hasta {N}","s.add":"las mediatrices con sus vecinos encierran la celda nueva","s.lec":"revisa cada vértice de Voronoi y cada esquina; gana el más lejano de sus sitios","s.cc":"el vértice es el circuncentro: sobre las mediatrices x = a ÷ 2 e y = b ÷ 2"
 },
 hi:{
   "sw.ex_pumps":"एक गाँव में {list} पर पानी के हैंडपंप हैं (km में)।","sw.ex_towers":"10 km × 8 km के नक्शे पर {n} जगहों पर मोबाइल टावर खड़े हैं।","sw.ex_hospital":"एक शहर में {n} अस्पताल हैं। एक घर Q{q} पर है।","sw.ex_shops":"एक पार्क में {n} आइसक्रीम की दुकानें हैं। एक नई दुकान {q} पर खुलती है।","sw.ex_camp":"एक मैदान में {n} शोर वाली जगहें हैं। शिविर लगाने की सबसे शांत जगह कहाँ है?","sw.idea":"<b>वोरोनोई आरेख</b> नक्शे को क्षेत्रों में बाँटता है: हर बिंदु अपने <b>निकटतम</b> स्थल का होता है। दो स्थलों के बीच की सीमा उन बिंदुओं की रेखा है जो दोनों से बराबर दूर हैं (लंब समद्विभाजक)।","sw.bis":"A और B के बीच की सीमा उनके मध्य बिंदु ({mx}, {my}) से होकर AB के समकोण पर जाती है।","sw.belong":"Q{q} A से {dA} km और B से {dB} km दूर है, इसलिए वह <b>{who}</b> का है।","sw.both":"Q{q} A से {dA} km और B से {dB} km दूर है, इसलिए वह <b>दोनों का है (वह सीमा पर है)</b>।","sw.cells":"{n} स्थल {n} क्षेत्र बनाते हैं। सबसे बड़ा क्षेत्र <b>{big}</b> का है ({a} km²): वह सबसे ज़्यादा ज़मीन की सेवा करता है।","sw.near":"Q{q} से दूरियाँ {list} km हैं। सबसे निकट <b>{nm}</b> है, इसलिए Q, {nm} के क्षेत्र में है।","sw.newSite":"नया स्थल अपने पड़ोसियों से <b>{a} km²</b> का क्षेत्र ले लेता है। दूर के क्षेत्र नहीं बदलते।","sw.lec":"सबसे शांत जगह उस सबसे बड़े वृत्त का केंद्र है जिसके अंदर कोई स्थल नहीं: ({x}, {y}), निकटतम जगहों ({on}) से <b>{r} km</b> दूर।","sw.tryNew":"करके देखो: नई दुकान को x और y स्लाइडर से खिसकाओ और उसके क्षेत्र का आकार बदलते देखो।","sw.tryView":"करके देखो: दृश्य को \"📍 → Pᵢ\" पर बदलो और बिंदु Q को खिसकाकर देखो कि वह किस क्षेत्र में आता है।","sw.tryQ":"करके देखो: बिंदु Q को स्लाइडर से खिसकाओ और देखो कि वह किस क्षेत्र में आता है।",
  "name":"वोरोनोई आरेख: निकटतम स्थल, क्षेत्र और सबसे बड़ा खाली वृत्त",
  "fsub":"हर बिंदु अपने निकटतम स्थल के क्षेत्र में है; क्षेत्रों की सीमाएँ लंब समद्विभाजकों पर हैं",
  "idea":"स्थल (टावर, अस्पताल, दुकानें) दिए हों तो वोरोनोई आरेख नक्शे को क्षेत्रों में बाँटता है: हर बिंदु अपने निकटतम स्थल का होता है। दो पड़ोसी क्षेत्रों की सीमा दोनों स्थलों के लंब समद्विभाजक पर होती है, जहाँ दोनों बराबर दूर हैं। नया स्थल जोड़ने पर नया क्षेत्र कटता है; सबसे बड़े खाली वृत्त (हर स्थल से सबसे दूर) का केंद्र आरेख के किसी शीर्ष पर या सीमा पर होता है।",
  "p.md":"दृश्य","p.qx":"बिंदु Q: x","p.qy":"बिंदु Q: y",
  "ex.pumps":"💧 गाँव के दो हैंडपंप (लंब समद्विभाजक)","ex.towers":"📡 मोबाइल टावर और उनके क्षेत्र","ex.hospital":"🏥 घर से निकटतम अस्पताल","ex.shops":"🍦 बाज़ार में नई आइसक्रीम दुकान","ex.camp":"🏕️ सबसे शांत शिविर: सबसे बड़ा खाली वृत्त",
  "v.sites":"स्थल","v.mid":"मध्य बिंदु","v.n":"स्थलों की संख्या","v.areas":"क्षेत्रों के क्षेत्रफल (km²)","v.near":"निकटतम स्थल","v.dist":"दूरी","v.new":"नया स्थल","v.newA":"नए क्षेत्र का क्षेत्रफल","v.lose":"घटा क्षेत्रफल (km²)","v.centre":"केंद्र","v.r":"त्रिज्या","v.on":"वृत्त पर स्थल",
  "c.m.bis":"लंब समद्विभाजक","c.m.cell":"वोरोनोई क्षेत्र","c.m.near":"निकटतम स्थल","c.m.add":"नया स्थल जोड़ना","c.m.lec":"सबसे बड़ा खाली वृत्त",
  "t1.bis":"A{A} और B{B}: मध्य बिंदु ({mx}, {my}); लंब समद्विभाजक {eq} है। इस पर हर बिंदु A और B से बराबर दूर है।",
  "t2.bis":"समद्विभाजक की प्रवणता = −1 ÷ AB की प्रवणता। A की ओर के बिंदु A के निकट हैं: Q, A से {dA} km और B से {dB} km दूर है।",
  "t1.cell":"{n} स्थल मैदान को {n} क्षेत्रों में बाँटते हैं; सबसे बड़ा क्षेत्र {big} का है। हर सीमा किसी लंब समद्विभाजक का भाग है।",
  "t2.cell":"तीन क्षेत्र एक शीर्ष पर मिलते हैं जो तीन स्थलों से बराबर दूर है: उनसे होकर जाने वाले वृत्त का केंद्र।",
  "t1.near":"Q{q} से निकटतम स्थल {N} है, {d} km दूर: Q, {N} के क्षेत्र में है।",
  "t2.near":"निकटतम स्थल जानने के लिए बस यह जानना है कि बिंदु किस क्षेत्र में है — हर स्थल तक मापने की ज़रूरत नहीं।",
  "t1.add":"{q} पर नया स्थल पड़ोसियों से {na} km² का क्षेत्र लेता है; दूर के क्षेत्र नहीं बदलते।",
  "t2.add":"स्थल जोड़ने के लिए: पास के स्थलों से समद्विभाजक खींचें, उसे घेरने वाले भाग रखें और नए क्षेत्र के भीतर की पुरानी सीमाएँ मिटाएँ।",
  "t1.lec":"सबसे बड़े खाली वृत्त का केंद्र ({cx}, {cy}) और त्रिज्या {r} km है, जो {on} को छूता है: उस बिंदु के निकट कोई स्थल नहीं।",
  "t2.lec":"इसका केंद्र सदा किसी वोरोनोई शीर्ष पर (या क्षेत्र की सीमा पर) होता है, इसलिए केवल वही बिंदु जाँचने हैं।",
  "t3":"पूछें: लोगों की सबसे अच्छी सेवा के लिए एक और स्थल कहाँ रखेंगे, और क्षेत्र कैसे बदलेंगे?",
  "t4.pumps":"दो हैंडपंप वाले गाँव में समद्विभाजक के हर ओर के परिवार अपने निकट वाले पंप पर जाते हैं।",
  "t4.towers":"मोबाइल नेटवर्क वोरोनोई जैसे क्षेत्रों से तय करते हैं कि कौन-सा टावर किस इलाके को सेवा दे।",
  "t4.hospital":"आपात सेवाएँ निकटतम एम्बुलेंस भेजने के लिए निकटतम-स्थल नक्शे लेती हैं।",
  "t4.shops":"नई दुकान केवल पड़ोसियों से ग्राहक लेती है: वोरोनोई आरेख दिखाता है किससे और कितने।",
  "t4.camp":"योजनाकार शोर वाली जगह, या शांत शिविर, घरों से जितना हो सके दूर रखने के लिए सबसे बड़ा खाली वृत्त लेते हैं।",
  "q1.bis":"बोर्ड पर: {A} और {B} के लंब समद्विभाजक का समीकरण ज्ञात करें।",
  "q1.cell":"बोर्ड पर: {n} स्थलों में किस स्थल का वोरोनोई क्षेत्र सबसे बड़ा है?",
  "q1.near":"बोर्ड पर: Q{q} के निकटतम कौन-सा स्थल है, और कितनी दूर?",
  "q1.add":"बोर्ड पर: {q} पर नया स्थल जोड़ा गया। उसके वोरोनोई क्षेत्र का क्षेत्रफल ज्ञात करें।",
  "q1.lec":"बोर्ड पर: मैदान के {n} स्थलों के लिए सबसे बड़े खाली वृत्त का केंद्र और त्रिज्या ज्ञात करें।",
  "q2":"A{A} और B{B} के लंब समद्विभाजक का समीकरण ज्ञात करें।",
  "q3":"स्थल A(1, 1), B(7, 2), C(4, 6)। Q{q} के निकटतम कौन-सा स्थल है?",
  "q4":"स्थल (0, 0), ({a}, 0) और (0, {b}) पर हैं। तीनों से बराबर दूर वोरोनोई शीर्ष ज्ञात करें।",
  "q5":"मैदान 0 ≤ x ≤ {w}, 0 ≤ y ≤ {h} में स्थल A(1, 1) और B({w} − 1, 1) हैं। A के क्षेत्र का क्षेत्रफल ज्ञात करें।",
  "s.cell":"हर क्षेत्र वह भाग है जो अपने स्थल के किसी और से अधिक निकट है; उसका क्षेत्रफल जोड़ें","s.near":"सबसे छोटी दूरी {N} तक है","s.add":"पड़ोसियों के साथ समद्विभाजक नया क्षेत्र घेरते हैं","s.lec":"हर वोरोनोई शीर्ष और कोना जाँचें; जो अपने स्थलों से सबसे दूर हो वही","s.cc":"शीर्ष परिकेंद्र है: समद्विभाजकों x = a ÷ 2 और y = b ÷ 2 पर"
 },
 te:{
   "sw.ex_pumps":"ఒక గ్రామంలో నీటి పంపులు ఈ చోట్ల ఉన్నాయి: {list} (km లో).","sw.ex_towers":"10 km × 8 km పటంపై మొత్తం {n} చోట్ల మొబైల్ టవర్లు ఉన్నాయి.","sw.ex_hospital":"ఒక పట్టణంలో మొత్తం {n} ఆసుపత్రులు ఉన్నాయి. ఒక ఇల్లు Q{q} వద్ద ఉంది.","sw.ex_shops":"ఒక పార్కులో మొత్తం {n} ఐస్‌క్రీమ్ దుకాణాలు ఉన్నాయి. ఒక కొత్త దుకాణం {q} వద్ద తెరుచుకుంటుంది.","sw.ex_camp":"ఒక మైదానంలో మొత్తం {n} శబ్దం ఉండే చోట్లు ఉన్నాయి. శిబిరం వేయడానికి అత్యంత నిశ్శబ్ద స్థలం ఏది?","sw.idea":"<b>వొరొనోయ్ చిత్రం</b> పటాన్ని ప్రాంతాలుగా విభజిస్తుంది: ప్రతి బిందువు తనకు <b>అతి సమీప</b> స్థలానికి చెందుతుంది. రెండు స్థలాల మధ్య సరిహద్దు, రెండింటికీ సమాన దూరంలో ఉండే బిందువుల రేఖ (లంబ సమద్విఖండన రేఖ).","sw.bis":"A, B మధ్య సరిహద్దు వాటి మధ్య బిందువు ({mx}, {my}) గుండా AB కి లంబంగా వెళ్తుంది.","sw.belong":"Q{q} A నుండి {dA} km, B నుండి {dB} km దూరంలో ఉంది, కాబట్టి అది <b>{who}</b> స్థలానికి చెందుతుంది.","sw.both":"Q{q} A నుండి {dA} km, B నుండి {dB} km దూరంలో ఉంది, కాబట్టి అది <b>రెండింటికీ చెందుతుంది (అది సరిహద్దుపై ఉంది)</b>.","sw.cells":"మొత్తం {n} స్థలాలు {n} ప్రాంతాలను ఏర్పరుస్తాయి. అతిపెద్ద ప్రాంతం <b>{big}</b> స్థలానిది ({a} km²): అది ఎక్కువ భూమికి సేవ చేస్తుంది.","sw.near":"Q{q} నుండి దూరాలు {list} km. అతి సమీపమైనది <b>{nm}</b>, కాబట్టి Q, {nm} స్థలం ప్రాంతంలో ఉంది.","sw.newSite":"కొత్త స్థలం తన పొరుగు స్థలాల నుండి <b>{a} km²</b> ప్రాంతాన్ని తీసుకుంటుంది. దూరంగా ఉన్న ప్రాంతాలు మారవు.","sw.lec":"అత్యంత నిశ్శబ్ద స్థలం, లోపల ఏ స్థలమూ లేని అతిపెద్ద వృత్తం కేంద్రం: ({x}, {y}), అతి సమీప చోట్ల ({on}) నుండి <b>{r} km</b> దూరం.","sw.tryNew":"ప్రయత్నించండి: కొత్త దుకాణాన్ని x, y స్లైడర్లతో జరిపి, దాని ప్రాంతం పరిమాణం మారడం చూడండి.","sw.tryView":"ప్రయత్నించండి: దృశ్యాన్ని \"📍 → Pᵢ\" కు మార్చి, బిందువు Q ని జరిపి అది ఏ ప్రాంతంలో పడుతుందో కనుగొనండి.","sw.tryQ":"ప్రయత్నించండి: బిందువు Q ని స్లైడర్లతో జరిపి, అది ఏ ప్రాంతంలో పడుతుందో చూడండి.",
  "name":"వొరొనోయ్ చిత్రాలు: అతి సమీప స్థలం, ప్రాంతాలు, అతిపెద్ద ఖాళీ వృత్తం",
  "fsub":"ప్రతి బిందువు దాని అతి సమీప స్థల ప్రాంతానికి చెందుతుంది; ప్రాంత సరిహద్దులు లంబ సమద్విఖండన రేఖలపై ఉంటాయి",
  "idea":"స్థలాలు (టవర్లు, ఆసుపత్రులు, దుకాణాలు) ఇస్తే వొరొనోయ్ చిత్రం పటాన్ని ప్రాంతాలుగా విభజిస్తుంది: ప్రతి బిందువు దాని అతి సమీప స్థలానికి వెళ్తుంది. రెండు పొరుగు ప్రాంతాల సరిహద్దు ఆ రెండు స్థలాల లంబ సమద్విఖండన రేఖపై ఉంటుంది, అక్కడ రెండూ సమాన దూరం. కొత్త స్థలం చేరిస్తే కొత్త ప్రాంతం ఏర్పడుతుంది; అతిపెద్ద ఖాళీ వృత్త కేంద్రం (అన్ని స్థలాల నుంచి అత్యంత దూరం) చిత్రపు శీర్షం వద్ద లేదా సరిహద్దుపై ఉంటుంది.",
  "p.md":"దృశ్యం","p.qx":"బిందువు Q: x","p.qy":"బిందువు Q: y",
  "ex.pumps":"💧 గ్రామంలో రెండు నీటి పంపులు (లంబ సమద్విఖండన రేఖ)","ex.towers":"📡 మొబైల్ టవర్లు, అవి సేవ చేసే ప్రాంతాలు","ex.hospital":"🏥 ఇంటికి అతి సమీప ఆసుపత్రి","ex.shops":"🍦 మార్కెట్‌లో కొత్త ఐస్‌క్రీమ్ దుకాణం","ex.camp":"🏕️ నిశ్శబ్ద శిబిరం: అతిపెద్ద ఖాళీ వృత్తం",
  "v.sites":"స్థలాలు","v.mid":"మధ్య బిందువు","v.n":"స్థలాల సంఖ్య","v.areas":"ప్రాంత వైశాల్యాలు (km²)","v.near":"అతి సమీప స్థలం","v.dist":"దూరం","v.new":"కొత్త స్థలం","v.newA":"కొత్త ప్రాంత వైశాల్యం","v.lose":"కోల్పోయిన వైశాల్యం (km²)","v.centre":"కేంద్రం","v.r":"వ్యాసార్ధం","v.on":"వృత్తంపై స్థలాలు",
  "c.m.bis":"లంబ సమద్విఖండన రేఖ","c.m.cell":"వొరొనోయ్ ప్రాంతాలు","c.m.near":"అతి సమీప స్థలం","c.m.add":"స్థలం చేర్చడం","c.m.lec":"అతిపెద్ద ఖాళీ వృత్తం",
  "t1.bis":"A{A}, B{B}: మధ్య బిందువు ({mx}, {my}); లంబ సమద్విఖండన రేఖ {eq}. దానిపై ప్రతి బిందువు A, B ల నుంచి సమాన దూరం.",
  "t2.bis":"సమద్విఖండన రేఖ వాలు = −1 ÷ AB వాలు. A వైపు బిందువులు A కి దగ్గర: Q, A నుంచి {dA} km, B నుంచి {dB} km.",
  "t1.cell":"{n} స్థలాలు మైదానాన్ని {n} ప్రాంతాలుగా విభజిస్తాయి; అతిపెద్ద ప్రాంతం {big} ది. ప్రతి సరిహద్దు ఒక లంబ సమద్విఖండన రేఖ భాగం.",
  "t2.cell":"మూడు ప్రాంతాలు మూడు స్థలాల నుంచి సమాన దూరంలో ఉన్న శీర్షం వద్ద కలుస్తాయి: వాటి గుండా వెళ్లే వృత్త కేంద్రం.",
  "t1.near":"Q{q} నుంచి అతి సమీప స్థలం {N}, {d} km దూరం: Q, {N} ప్రాంతంలో ఉంది.",
  "t2.near":"అతి సమీప స్థలం కనుగొనాలంటే బిందువు ఏ ప్రాంతంలో ఉందో తెలిస్తే చాలు — ప్రతి స్థలానికి కొలవాల్సిన అవసరం లేదు.",
  "t1.add":"{q} వద్ద కొత్త స్థలం పొరుగువాటి నుంచి {na} km² ప్రాంతం తీసుకుంటుంది; దూరపు ప్రాంతాలు మారవు.",
  "t2.add":"స్థలం చేర్చడానికి: దగ్గరి స్థలాలతో సమద్విఖండన రేఖలు గీయండి, దాన్ని చుట్టే భాగాలు ఉంచండి, కొత్త ప్రాంతంలోని పాత సరిహద్దులు చెరిపేయండి.",
  "t1.lec":"అతిపెద్ద ఖాళీ వృత్త కేంద్రం ({cx}, {cy}), వ్యాసార్ధం {r} km, {on} ను తాకుతుంది: ఆ బిందువుకు దగ్గరగా ఏ స్థలమూ లేదు.",
  "t2.lec":"దాని కేంద్రం ఎప్పుడూ ఒక వొరొనోయ్ శీర్షం వద్ద (లేదా ప్రాంత సరిహద్దుపై) ఉంటుంది, కాబట్టి ఆ బిందువులే సరిచూడాలి.",
  "t3":"అడగండి: ప్రజలకు ఉత్తమ సేవకు ఇంకొక స్థలం ఎక్కడ పెడతారు, ప్రాంతాలు ఎలా మారతాయి?",
  "t4.pumps":"రెండు చేతి పంపులున్న గ్రామంలో సమద్విఖండన రేఖకు ప్రతి వైపు కుటుంబాలు దగ్గరి పంపుకు వెళ్తాయి.",
  "t4.towers":"మొబైల్ నెట్‌వర్కులు వొరొనోయ్ లాంటి ప్రాంతాలతో ఏ టవర్ ఏ ప్రాంతానికి సేవ చేయాలో ప్రణాళిక చేస్తాయి.",
  "t4.hospital":"అత్యవసర సేవలు దగ్గరి అంబులెన్స్ పంపడానికి అతి సమీప స్థల పటాలు వాడతాయి.",
  "t4.shops":"కొత్త దుకాణం పొరుగువాటి నుంచే వినియోగదారులను తీసుకుంటుంది: ఎవరి నుంచి, ఎంతమందో వొరొనోయ్ చిత్రం చూపుతుంది.",
  "t4.camp":"శబ్దం చేసే స్థలాన్ని, లేదా నిశ్శబ్ద శిబిరాన్ని ఇళ్లకు వీలైనంత దూరంగా పెట్టడానికి ప్రణాళికకర్తలు అతిపెద్ద ఖాళీ వృత్తం వాడతారు.",
  "q1.bis":"బోర్డుపై: {A}, {B} ల లంబ సమద్విఖండన రేఖ సమీకరణం కనుగొనండి.",
  "q1.cell":"బోర్డుపై: {n} స్థలాల్లో ఏ స్థలానికి అతిపెద్ద వొరొనోయ్ ప్రాంతం ఉంది?",
  "q1.near":"బోర్డుపై: Q{q} కి అతి సమీప స్థలం ఏది, ఎంత దూరం?",
  "q1.add":"బోర్డుపై: {q} వద్ద కొత్త స్థలం చేర్చారు. దాని వొరొనోయ్ ప్రాంత వైశాల్యం కనుగొనండి.",
  "q1.lec":"బోర్డుపై: మైదానంలోని {n} స్థలాలకు అతిపెద్ద ఖాళీ వృత్త కేంద్రం, వ్యాసార్ధం కనుగొనండి.",
  "q2":"A{A}, B{B} ల లంబ సమద్విఖండన రేఖ సమీకరణం కనుగొనండి.",
  "q3":"స్థలాలు A(1, 1), B(7, 2), C(4, 6). Q{q} కి అతి సమీప స్థలం ఏది?",
  "q4":"స్థలాలు (0, 0), ({a}, 0), (0, {b}). మూడింటి నుంచి సమాన దూరంలోని వొరొనోయ్ శీర్షం కనుగొనండి.",
  "q5":"మైదానం 0 ≤ x ≤ {w}, 0 ≤ y ≤ {h} లో స్థలాలు A(1, 1), B({w} − 1, 1). A ప్రాంత వైశాల్యం కనుగొనండి.",
  "s.cell":"ప్రతి ప్రాంతం తన స్థలానికి మిగతావాటి కంటే దగ్గరగా ఉన్న భాగం; దాని వైశాల్యం కలపండి","s.near":"అతి తక్కువ దూరం {N} కి","s.add":"పొరుగువాటితో సమద్విఖండన రేఖలు కొత్త ప్రాంతాన్ని చుడతాయి","s.lec":"ప్రతి వొరొనోయ్ శీర్షం, మూల సరిచూడండి; తన స్థలాల నుంచి అత్యంత దూరమైనదే","s.cc":"శీర్షం పరివృత్త కేంద్రం: సమద్విఖండన రేఖలు x = a ÷ 2, y = b ÷ 2 పై"
 },
 ta:{
   "sw.ex_pumps":"ஒரு கிராமத்தில் நீர்க் குழாய்கள் இந்த இடங்களில் உள்ளன: {list} (km இல்).","sw.ex_towers":"10 km × 8 km வரைபடத்தில் மொத்தம் {n} இடங்களில் கைபேசிக் கோபுரங்கள் உள்ளன.","sw.ex_hospital":"ஒரு நகரத்தில் மொத்தம் {n} மருத்துவமனைகள் உள்ளன. ஒரு வீடு Q{q} என்ற இடத்தில் உள்ளது.","sw.ex_shops":"ஒரு பூங்காவில் மொத்தம் {n} ஐஸ்கிரீம் கடைகள் உள்ளன. ஒரு புதிய கடை {q} என்ற இடத்தில் திறக்கிறது.","sw.ex_camp":"ஒரு வயலில் மொத்தம் {n} இரைச்சலான இடங்கள் உள்ளன. முகாமிட மிக அமைதியான இடம் எது?","sw.idea":"<b>வோரனாய் வரைபடம்</b> ஒரு வரைபடத்தைப் பகுதிகளாகப் பிரிக்கிறது: ஒவ்வொரு புள்ளியும் தனக்கு <b>மிக அருகிலுள்ள</b> இடத்துக்குச் சொந்தம். இரு இடங்களுக்கு இடையிலான எல்லை, இரண்டிலிருந்தும் சம தூரத்தில் உள்ள புள்ளிகளின் கோடு (செங்குத்து இருசமவெட்டி).","sw.bis":"A, B இடையிலான எல்லை அவற்றின் நடுப்புள்ளி ({mx}, {my}) வழியாக AB க்குச் செங்கோணத்தில் செல்கிறது.","sw.belong":"Q{q} A இலிருந்து {dA} km, B இலிருந்து {dB} km தொலைவில் உள்ளது, எனவே அது <b>{who}</b> இடத்துக்குச் சொந்தம்.","sw.both":"Q{q} A இலிருந்து {dA} km, B இலிருந்து {dB} km தொலைவில் உள்ளது, எனவே அது <b>இரண்டுக்கும் சொந்தம் (அது எல்லையில் உள்ளது)</b>.","sw.cells":"மொத்தம் {n} இடங்கள் {n} பகுதிகளை உருவாக்குகின்றன. மிகப் பெரிய பகுதி <b>{big}</b> இடத்துக்குச் சொந்தம் ({a} km²): அது அதிக நிலத்துக்குச் சேவை செய்கிறது.","sw.near":"Q{q} புள்ளியிலிருந்து தூரங்கள் {list} km. மிக அருகிலுள்ளது <b>{nm}</b>, எனவே Q, {nm} இடத்தின் பகுதியில் உள்ளது.","sw.newSite":"புதிய இடம் தன் அண்டை இடங்களிடமிருந்து <b>{a} km²</b> பகுதியை எடுத்துக்கொள்கிறது. தொலைவிலுள்ள பகுதிகள் மாறுவதில்லை.","sw.lec":"மிக அமைதியான இடம், உள்ளே எந்த இடமும் இல்லாத மிகப் பெரிய வட்டத்தின் மையம்: ({x}, {y}), அருகிலுள்ள இடங்களிலிருந்து ({on}) <b>{r} km</b> தொலைவு.","sw.tryNew":"முயன்று பாருங்கள்: புதிய கடையை x, y நகர்த்திகளால் நகர்த்தி, அதன் பகுதியின் அளவு மாறுவதைப் பாருங்கள்.","sw.tryView":"முயன்று பாருங்கள்: காட்சியை \"📍 → Pᵢ\" க்கு மாற்றி, புள்ளி Q ஐ நகர்த்தி அது எந்தப் பகுதியில் விழுகிறது எனக் காணுங்கள்.","sw.tryQ":"முயன்று பாருங்கள்: புள்ளி Q ஐ நகர்த்திகளால் நகர்த்தி, அது எந்தப் பகுதியில் விழுகிறது எனப் பாருங்கள்.",
  "name":"வோரனாய் வரைபடங்கள்: அருகிலுள்ள இடம், பகுதிகள், மிகப் பெரிய வெற்று வட்டம்",
  "fsub":"ஒவ்வொரு புள்ளியும் அதற்கு மிக அருகிலுள்ள இடத்தின் பகுதிக்குச் சொந்தம்; பகுதி எல்லைகள் செங்குத்து இருசமவெட்டிகளில் உள்ளன",
  "idea":"இடங்கள் (கோபுரங்கள், மருத்துவமனைகள், கடைகள்) தரப்பட்டால் வோரனாய் வரைபடம் வரைபடத்தைப் பகுதிகளாகப் பிரிக்கிறது: ஒவ்வொரு புள்ளியும் மிக அருகிலுள்ள இடத்துக்குச் செல்கிறது. இரு அண்டைப் பகுதிகளின் எல்லை அந்த இரு இடங்களின் செங்குத்து இருசமவெட்டியில் உள்ளது; அங்கு இரண்டும் சம தூரம். புதிய இடம் சேர்த்தால் புதிய பகுதி வெட்டப்படும்; மிகப் பெரிய வெற்று வட்டத்தின் மையம் (எல்லா இடங்களிலிருந்தும் மிகத் தொலைவு) வரைபட முனையிலோ எல்லையிலோ இருக்கும்.",
  "p.md":"காட்சி","p.qx":"புள்ளி Q: x","p.qy":"புள்ளி Q: y",
  "ex.pumps":"💧 கிராமத்தின் இரு நீர்க் குழாய்கள் (செங்குத்து இருசமவெட்டி)","ex.towers":"📡 கைபேசிக் கோபுரங்களும் அவற்றின் பகுதிகளும்","ex.hospital":"🏥 வீட்டுக்கு அருகிலுள்ள மருத்துவமனை","ex.shops":"🍦 சந்தையில் புதிய ஐஸ்கிரீம் கடை","ex.camp":"🏕️ அமைதியான முகாம்: மிகப் பெரிய வெற்று வட்டம்",
  "v.sites":"இடங்கள்","v.mid":"நடுப்புள்ளி","v.n":"இடங்களின் எண்ணிக்கை","v.areas":"பகுதிப் பரப்புகள் (km²)","v.near":"அருகிலுள்ள இடம்","v.dist":"தூரம்","v.new":"புதிய இடம்","v.newA":"புதிய பகுதியின் பரப்பு","v.lose":"இழந்த பரப்பு (km²)","v.centre":"மையம்","v.r":"ஆரம்","v.on":"வட்டத்திலுள்ள இடங்கள்",
  "c.m.bis":"செங்குத்து இருசமவெட்டி","c.m.cell":"வோரனாய் பகுதிகள்","c.m.near":"அருகிலுள்ள இடம்","c.m.add":"இடம் சேர்த்தல்","c.m.lec":"மிகப் பெரிய வெற்று வட்டம்",
  "t1.bis":"A{A}, B{B}: நடுப்புள்ளி ({mx}, {my}); செங்குத்து இருசமவெட்டி {eq}. அதிலுள்ள ஒவ்வொரு புள்ளியும் A, B இலிருந்து சம தூரம்.",
  "t2.bis":"இருசமவெட்டியின் சாய்வு = −1 ÷ AB இன் சாய்வு. A பக்கப் புள்ளிகள் A க்கு அருகில்: Q, A இலிருந்து {dA} km, B இலிருந்து {dB} km.",
  "t1.cell":"{n} இடங்கள் களத்தை {n} பகுதிகளாகப் பிரிக்கின்றன; மிகப் பெரிய பகுதி {big} உடையது. ஒவ்வொரு எல்லையும் ஒரு செங்குத்து இருசமவெட்டியின் பகுதி.",
  "t2.cell":"மூன்று பகுதிகள் மூன்று இடங்களிலிருந்து சம தூரமுள்ள முனையில் சந்திக்கின்றன: அவற்றின் வழிச் செல்லும் வட்டத்தின் மையம்.",
  "t1.near":"Q{q} இலிருந்து அருகிலுள்ள இடம் {N}, {d} km தொலைவு: Q, {N} இன் பகுதியில் உள்ளது.",
  "t2.near":"அருகிலுள்ள இடத்தைக் காண புள்ளி எந்தப் பகுதியில் உள்ளது என்பதை அறிந்தால் போதும் — ஒவ்வொரு இடத்துக்கும் அளக்கத் தேவையில்லை.",
  "t1.add":"{q} இல் புதிய இடம் அண்டைகளிடமிருந்து {na} km² பகுதியை எடுக்கிறது; தொலைவிலுள்ள பகுதிகள் மாறுவதில்லை.",
  "t2.add":"இடம் சேர்க்க: அருகிலுள்ள இடங்களுடன் இருசமவெட்டிகளை வரைந்து, அதைச் சூழும் பகுதிகளை வைத்து, புதிய பகுதிக்குள் உள்ள பழைய எல்லைகளை அழிக்கவும்.",
  "t1.lec":"மிகப் பெரிய வெற்று வட்டத்தின் மையம் ({cx}, {cy}), ஆரம் {r} km; அது {on} ஐத் தொடுகிறது: அந்தப் புள்ளிக்கு அருகில் எந்த இடமும் இல்லை.",
  "t2.lec":"அதன் மையம் எப்போதும் ஒரு வோரனாய் முனையில் (அல்லது பகுதியின் எல்லையில்) இருக்கும்; எனவே அந்தப் புள்ளிகளையே சோதிக்க வேண்டும்.",
  "t3":"கேளுங்கள்: மக்களுக்குச் சிறந்த சேவைக்கு இன்னும் ஓர் இடத்தை எங்கு வைப்பீர்கள், பகுதிகள் எப்படி மாறும்?",
  "t4.pumps":"இரு கைக் குழாய்கள் உள்ள கிராமத்தில் இருசமவெட்டியின் ஒவ்வொரு பக்கக் குடும்பங்களும் அருகிலுள்ள குழாய்க்குச் செல்கின்றன.",
  "t4.towers":"கைபேசி வலையமைப்புகள் வோரனாய் போன்ற பகுதிகளால் எந்தக் கோபுரம் எந்தப் பகுதிக்குச் சேவை செய்யும் எனத் திட்டமிடுகின்றன.",
  "t4.hospital":"அவசர சேவைகள் அருகிலுள்ள ஆம்புலன்ஸை அனுப்ப அருகிலுள்ள-இட வரைபடங்களைப் பயன்படுத்துகின்றன.",
  "t4.shops":"புதிய கடை அண்டைக் கடைகளிடமிருந்து மட்டுமே வாடிக்கையாளர்களை எடுக்கிறது: யாரிடமிருந்து, எத்தனை என வோரனாய் வரைபடம் காட்டுகிறது.",
  "t4.camp":"சத்தமான இடத்தை, அல்லது அமைதியான முகாமை வீடுகளிலிருந்து இயன்றவரை தொலைவில் வைக்கத் திட்டமிடுவோர் மிகப் பெரிய வெற்று வட்டத்தைப் பயன்படுத்துகின்றனர்.",
  "q1.bis":"பலகையில்: {A}, {B} இன் செங்குத்து இருசமவெட்டியின் சமன்பாட்டைக் காண்க.",
  "q1.cell":"பலகையில்: {n} இடங்களில் எந்த இடத்துக்கு மிகப் பெரிய வோரனாய் பகுதி?",
  "q1.near":"பலகையில்: Q{q} க்கு அருகிலுள்ள இடம் எது, எவ்வளவு தொலைவு?",
  "q1.add":"பலகையில்: {q} இல் புதிய இடம் சேர்க்கப்பட்டது. அதன் வோரனாய் பகுதியின் பரப்பைக் காண்க.",
  "q1.lec":"பலகையில்: களத்திலுள்ள {n} இடங்களுக்கு மிகப் பெரிய வெற்று வட்டத்தின் மையம், ஆரம் காண்க.",
  "q2":"A{A}, B{B} இன் செங்குத்து இருசமவெட்டியின் சமன்பாட்டைக் காண்க.",
  "q3":"இடங்கள் A(1, 1), B(7, 2), C(4, 6). Q{q} க்கு அருகிலுள்ள இடம் எது?",
  "q4":"இடங்கள் (0, 0), ({a}, 0), (0, {b}). மூன்றிலிருந்தும் சம தூரமுள்ள வோரனாய் முனையைக் காண்க.",
  "q5":"களம் 0 ≤ x ≤ {w}, 0 ≤ y ≤ {h} இல் இடங்கள் A(1, 1), B({w} − 1, 1). A இன் பகுதிப் பரப்பைக் காண்க.",
  "s.cell":"ஒவ்வொரு பகுதியும் தன் இடத்துக்கு மற்றவற்றை விட அருகிலுள்ள பரப்பு; அதன் பரப்பைக் கூட்டுக","s.near":"மிகக் குறைந்த தூரம் {N} க்கு","s.add":"அண்டைகளுடனான இருசமவெட்டிகள் புதிய பகுதியைச் சூழ்கின்றன","s.lec":"ஒவ்வொரு வோரனாய் முனையையும் மூலையையும் சோதிக்க; தன் இடங்களிலிருந்து மிகத் தொலைவானதே","s.cc":"முனை சுற்றுவட்ட மையம்: இருசமவெட்டிகள் x = a ÷ 2, y = b ÷ 2 இல்"
 },
 kn:{
   "sw.ex_pumps":"ಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ನೀರಿನ ಪಂಪುಗಳು ಈ ಸ್ಥಳಗಳಲ್ಲಿವೆ: {list} (km ನಲ್ಲಿ).","sw.ex_towers":"10 km × 8 km ನಕ್ಷೆಯ ಮೇಲೆ ಒಟ್ಟು {n} ಸ್ಥಳಗಳಲ್ಲಿ ಮೊಬೈಲ್ ಗೋಪುರಗಳಿವೆ.","sw.ex_hospital":"ಒಂದು ಪಟ್ಟಣದಲ್ಲಿ ಒಟ್ಟು {n} ಆಸ್ಪತ್ರೆಗಳಿವೆ. ಒಂದು ಮನೆ Q{q} ಬಿಂದುವಿನಲ್ಲಿದೆ.","sw.ex_shops":"ಒಂದು ಉದ್ಯಾನದಲ್ಲಿ ಒಟ್ಟು {n} ಐಸ್‌ಕ್ರೀಮ್ ಅಂಗಡಿಗಳಿವೆ. ಒಂದು ಹೊಸ ಅಂಗಡಿ {q} ಬಿಂದುವಿನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.","sw.ex_camp":"ಒಂದು ಮೈದಾನದಲ್ಲಿ ಒಟ್ಟು {n} ಗದ್ದಲದ ಸ್ಥಳಗಳಿವೆ. ಶಿಬಿರ ಹಾಕಲು ಅತ್ಯಂತ ಶಾಂತ ಸ್ಥಳ ಯಾವುದು?","sw.idea":"<b>ವೊರೊನಾಯ್ ರೇಖಾಚಿತ್ರ</b> ನಕ್ಷೆಯನ್ನು ಪ್ರದೇಶಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ: ಪ್ರತಿ ಬಿಂದುವೂ ತನಗೆ <b>ಅತಿ ಸಮೀಪದ</b> ತಾಣಕ್ಕೆ ಸೇರುತ್ತದೆ. ಎರಡು ತಾಣಗಳ ನಡುವಿನ ಗಡಿ, ಎರಡರಿಂದಲೂ ಸಮ ದೂರದಲ್ಲಿರುವ ಬಿಂದುಗಳ ರೇಖೆ (ಲಂಬ ಸಮದ್ವಿಭಾಜಕ).","sw.bis":"A ಮತ್ತು B ನಡುವಿನ ಗಡಿ ಅವುಗಳ ಮಧ್ಯಬಿಂದು ({mx}, {my}) ಮೂಲಕ AB ಗೆ ಲಂಬವಾಗಿ ಹಾದುಹೋಗುತ್ತದೆ.","sw.belong":"Q{q} A ಯಿಂದ {dA} km ಮತ್ತು B ಯಿಂದ {dB} km ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದು <b>{who}</b> ತಾಣಕ್ಕೆ ಸೇರುತ್ತದೆ.","sw.both":"Q{q} A ಯಿಂದ {dA} km ಮತ್ತು B ಯಿಂದ {dB} km ದೂರದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದು <b>ಎರಡಕ್ಕೂ ಸೇರುತ್ತದೆ (ಅದು ಗಡಿಯ ಮೇಲಿದೆ)</b>.","sw.cells":"ಒಟ್ಟು {n} ತಾಣಗಳು {n} ಪ್ರದೇಶಗಳನ್ನು ರೂಪಿಸುತ್ತವೆ. ಅತಿ ದೊಡ್ಡ ಪ್ರದೇಶ <b>{big}</b> ತಾಣದ್ದು ({a} km²): ಅದು ಹೆಚ್ಚು ನೆಲಕ್ಕೆ ಸೇವೆ ನೀಡುತ್ತದೆ.","sw.near":"Q{q} ಬಿಂದುವಿನಿಂದ ದೂರಗಳು {list} km. ಅತಿ ಸಮೀಪದ್ದು <b>{nm}</b>, ಆದ್ದರಿಂದ Q, {nm} ತಾಣದ ಪ್ರದೇಶದಲ್ಲಿದೆ.","sw.newSite":"ಹೊಸ ತಾಣ ತನ್ನ ನೆರೆಯ ತಾಣಗಳಿಂದ <b>{a} km²</b> ಪ್ರದೇಶವನ್ನು ಪಡೆಯುತ್ತದೆ. ದೂರದ ಪ್ರದೇಶಗಳು ಬದಲಾಗುವುದಿಲ್ಲ.","sw.lec":"ಅತ್ಯಂತ ಶಾಂತ ಸ್ಥಳ, ಒಳಗೆ ಯಾವ ತಾಣವೂ ಇಲ್ಲದ ಅತಿ ದೊಡ್ಡ ವೃತ್ತದ ಕೇಂದ್ರ: ({x}, {y}), ಅತಿ ಸಮೀಪದ ಸ್ಥಳಗಳಿಂದ ({on}) <b>{r} km</b> ದೂರ.","sw.tryNew":"ಪ್ರಯತ್ನಿಸಿ: ಹೊಸ ಅಂಗಡಿಯನ್ನು x ಮತ್ತು y ಸ್ಲೈಡರ್‌ಗಳಿಂದ ಸರಿಸಿ, ಅದರ ಪ್ರದೇಶದ ಗಾತ್ರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryView":"ಪ್ರಯತ್ನಿಸಿ: ನೋಟವನ್ನು \"📍 → Pᵢ\" ಗೆ ಬದಲಿಸಿ, ಬಿಂದು Q ಅನ್ನು ಸರಿಸಿ ಅದು ಯಾವ ಪ್ರದೇಶದಲ್ಲಿ ಬೀಳುತ್ತದೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ.","sw.tryQ":"ಪ್ರಯತ್ನಿಸಿ: ಬಿಂದು Q ಅನ್ನು ಸ್ಲೈಡರ್‌ಗಳಿಂದ ಸರಿಸಿ, ಅದು ಯಾವ ಪ್ರದೇಶದಲ್ಲಿ ಬೀಳುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  "name":"ವೊರೊನಾಯ್ ರೇಖಾಚಿತ್ರಗಳು: ಅತಿ ಸಮೀಪದ ತಾಣ, ಪ್ರದೇಶಗಳು, ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತ",
  "fsub":"ಪ್ರತಿ ಬಿಂದು ತನ್ನ ಅತಿ ಸಮೀಪದ ತಾಣದ ಪ್ರದೇಶಕ್ಕೆ ಸೇರಿದೆ; ಪ್ರದೇಶಗಳ ಗಡಿಗಳು ಲಂಬ ಸಮದ್ವಿಭಾಜಕಗಳ ಮೇಲಿವೆ",
  "idea":"ತಾಣಗಳು (ಗೋಪುರಗಳು, ಆಸ್ಪತ್ರೆಗಳು, ಅಂಗಡಿಗಳು) ಕೊಟ್ಟರೆ ವೊರೊನಾಯ್ ರೇಖಾಚಿತ್ರ ನಕ್ಷೆಯನ್ನು ಪ್ರದೇಶಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ: ಪ್ರತಿ ಬಿಂದು ತನ್ನ ಅತಿ ಸಮೀಪದ ತಾಣಕ್ಕೆ ಹೋಗುತ್ತದೆ. ಎರಡು ನೆರೆಯ ಪ್ರದೇಶಗಳ ಗಡಿ ಆ ಎರಡು ತಾಣಗಳ ಲಂಬ ಸಮದ್ವಿಭಾಜಕದ ಮೇಲಿದೆ, ಅಲ್ಲಿ ಎರಡೂ ಸಮ ದೂರ. ಹೊಸ ತಾಣ ಸೇರಿಸಿದರೆ ಹೊಸ ಪ್ರದೇಶ ಕತ್ತರಿಸುತ್ತದೆ; ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತದ ಕೇಂದ್ರ (ಎಲ್ಲ ತಾಣಗಳಿಂದ ಅತಿ ದೂರ) ರೇಖಾಚಿತ್ರದ ಶೃಂಗದಲ್ಲಿ ಅಥವಾ ಗಡಿಯಲ್ಲಿ ಇರುತ್ತದೆ.",
  "p.md":"ನೋಟ","p.qx":"ಬಿಂದು Q: x","p.qy":"ಬಿಂದು Q: y",
  "ex.pumps":"💧 ಹಳ್ಳಿಯ ಎರಡು ನೀರಿನ ಪಂಪುಗಳು (ಲಂಬ ಸಮದ್ವಿಭಾಜಕ)","ex.towers":"📡 ಮೊಬೈಲ್ ಗೋಪುರಗಳು ಮತ್ತು ಅವುಗಳ ಪ್ರದೇಶ","ex.hospital":"🏥 ಮನೆಗೆ ಅತಿ ಸಮೀಪದ ಆಸ್ಪತ್ರೆ","ex.shops":"🍦 ಮಾರುಕಟ್ಟೆಗೆ ಹೊಸ ಐಸ್‌ಕ್ರೀಮ್ ಅಂಗಡಿ","ex.camp":"🏕️ ಶಾಂತ ಶಿಬಿರ: ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತ",
  "v.sites":"ತಾಣಗಳು","v.mid":"ಮಧ್ಯಬಿಂದು","v.n":"ತಾಣಗಳ ಸಂಖ್ಯೆ","v.areas":"ಪ್ರದೇಶಗಳ ವಿಸ್ತೀರ್ಣ (km²)","v.near":"ಅತಿ ಸಮೀಪದ ತಾಣ","v.dist":"ದೂರ","v.new":"ಹೊಸ ತಾಣ","v.newA":"ಹೊಸ ಪ್ರದೇಶದ ವಿಸ್ತೀರ್ಣ","v.lose":"ಕಳೆದ ವಿಸ್ತೀರ್ಣ (km²)","v.centre":"ಕೇಂದ್ರ","v.r":"ತ್ರಿಜ್ಯ","v.on":"ವೃತ್ತದ ಮೇಲಿನ ತಾಣಗಳು",
  "c.m.bis":"ಲಂಬ ಸಮದ್ವಿಭಾಜಕ","c.m.cell":"ವೊರೊನಾಯ್ ಪ್ರದೇಶಗಳು","c.m.near":"ಅತಿ ಸಮೀಪದ ತಾಣ","c.m.add":"ತಾಣ ಸೇರಿಸುವುದು","c.m.lec":"ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತ",
  "t1.bis":"A{A}, B{B}: ಮಧ್ಯಬಿಂದು ({mx}, {my}); ಲಂಬ ಸಮದ್ವಿಭಾಜಕ {eq}. ಅದರ ಮೇಲಿನ ಪ್ರತಿ ಬಿಂದು A, B ಗಳಿಂದ ಸಮ ದೂರ.",
  "t2.bis":"ಸಮದ್ವಿಭಾಜಕದ ಇಳಿಜಾರು = −1 ÷ AB ಇಳಿಜಾರು. A ಕಡೆಯ ಬಿಂದುಗಳು A ಗೆ ಹತ್ತಿರ: Q, A ಯಿಂದ {dA} km, B ಯಿಂದ {dB} km.",
  "t1.cell":"{n} ತಾಣಗಳು ಮೈದಾನವನ್ನು {n} ಪ್ರದೇಶಗಳಾಗಿ ವಿಭಜಿಸುತ್ತವೆ; ಅತಿ ದೊಡ್ಡ ಪ್ರದೇಶ {big} ದು. ಪ್ರತಿ ಗಡಿ ಒಂದು ಲಂಬ ಸಮದ್ವಿಭಾಜಕದ ಭಾಗ.",
  "t2.cell":"ಮೂರು ಪ್ರದೇಶಗಳು ಮೂರು ತಾಣಗಳಿಂದ ಸಮ ದೂರದ ಶೃಂಗದಲ್ಲಿ ಸೇರುತ್ತವೆ: ಅವುಗಳ ಮೂಲಕ ಹಾದುಹೋಗುವ ವೃತ್ತದ ಕೇಂದ್ರ.",
  "t1.near":"Q{q} ಯಿಂದ ಅತಿ ಸಮೀಪದ ತಾಣ {N}, {d} km ದೂರ: Q, {N} ಪ್ರದೇಶದಲ್ಲಿದೆ.",
  "t2.near":"ಅತಿ ಸಮೀಪದ ತಾಣ ತಿಳಿಯಲು ಬಿಂದು ಯಾವ ಪ್ರದೇಶದಲ್ಲಿದೆ ಎಂದು ತಿಳಿದರೆ ಸಾಕು — ಪ್ರತಿ ತಾಣಕ್ಕೆ ಅಳೆಯಬೇಕಿಲ್ಲ.",
  "t1.add":"{q} ನಲ್ಲಿ ಹೊಸ ತಾಣ ನೆರೆಯವುಗಳಿಂದ {na} km² ಪ್ರದೇಶ ಪಡೆಯುತ್ತದೆ; ದೂರದ ಪ್ರದೇಶಗಳು ಬದಲಾಗವು.",
  "t2.add":"ತಾಣ ಸೇರಿಸಲು: ಹತ್ತಿರದ ತಾಣಗಳೊಂದಿಗೆ ಸಮದ್ವಿಭಾಜಕ ಎಳೆಯಿರಿ, ಅದನ್ನು ಸುತ್ತುವ ಭಾಗ ಉಳಿಸಿ, ಹೊಸ ಪ್ರದೇಶದೊಳಗಿನ ಹಳೆಯ ಗಡಿ ಅಳಿಸಿ.",
  "t1.lec":"ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತದ ಕೇಂದ್ರ ({cx}, {cy}), ತ್ರಿಜ್ಯ {r} km; ಅದು {on} ಅನ್ನು ಮುಟ್ಟುತ್ತದೆ: ಆ ಬಿಂದುವಿಗೆ ಹತ್ತಿರ ಯಾವ ತಾಣವೂ ಇಲ್ಲ.",
  "t2.lec":"ಅದರ ಕೇಂದ್ರ ಯಾವಾಗಲೂ ಒಂದು ವೊರೊನಾಯ್ ಶೃಂಗದಲ್ಲಿ (ಅಥವಾ ಪ್ರದೇಶದ ಗಡಿಯಲ್ಲಿ) ಇರುತ್ತದೆ; ಆದ್ದರಿಂದ ಆ ಬಿಂದುಗಳನ್ನೇ ಪರೀಕ್ಷಿಸಬೇಕು.",
  "t3":"ಕೇಳಿ: ಜನರಿಗೆ ಉತ್ತಮ ಸೇವೆಗೆ ಇನ್ನೊಂದು ತಾಣ ಎಲ್ಲಿ ಇಡುತ್ತೀರಿ, ಪ್ರದೇಶಗಳು ಹೇಗೆ ಬದಲಾಗುತ್ತವೆ?",
  "t4.pumps":"ಎರಡು ಕೈಪಂಪುಗಳಿರುವ ಹಳ್ಳಿಯಲ್ಲಿ ಸಮದ್ವಿಭಾಜಕದ ಪ್ರತಿ ಬದಿಯ ಕುಟುಂಬಗಳು ಹತ್ತಿರದ ಪಂಪಿಗೆ ಹೋಗುತ್ತವೆ.",
  "t4.towers":"ಮೊಬೈಲ್ ಜಾಲಗಳು ವೊರೊನಾಯ್ ಮಾದರಿ ಪ್ರದೇಶಗಳಿಂದ ಯಾವ ಗೋಪುರ ಯಾವ ಪ್ರದೇಶಕ್ಕೆ ಸೇವೆ ನೀಡಬೇಕು ಎಂದು ಯೋಜಿಸುತ್ತವೆ.",
  "t4.hospital":"ತುರ್ತು ಸೇವೆಗಳು ಹತ್ತಿರದ ಆಂಬುಲೆನ್ಸ್ ಕಳುಹಿಸಲು ಅತಿ ಸಮೀಪದ ತಾಣ ನಕ್ಷೆ ಬಳಸುತ್ತವೆ.",
  "t4.shops":"ಹೊಸ ಅಂಗಡಿ ನೆರೆಯವರಿಂದ ಮಾತ್ರ ಗ್ರಾಹಕರನ್ನು ಪಡೆಯುತ್ತದೆ: ಯಾರಿಂದ, ಎಷ್ಟು ಎಂದು ವೊರೊನಾಯ್ ರೇಖಾಚಿತ್ರ ತೋರಿಸುತ್ತದೆ.",
  "t4.camp":"ಗದ್ದಲದ ತಾಣವನ್ನು, ಅಥವಾ ಶಾಂತ ಶಿಬಿರವನ್ನು ಮನೆಗಳಿಂದ ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ಇಡಲು ಯೋಜಕರು ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತ ಬಳಸುತ್ತಾರೆ.",
  "q1.bis":"ಫಲಕದಲ್ಲಿ: {A}, {B} ಗಳ ಲಂಬ ಸಮದ್ವಿಭಾಜಕದ ಸಮೀಕರಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.cell":"ಫಲಕದಲ್ಲಿ: {n} ತಾಣಗಳಲ್ಲಿ ಯಾವ ತಾಣಕ್ಕೆ ಅತಿ ದೊಡ್ಡ ವೊರೊನಾಯ್ ಪ್ರದೇಶ?",
  "q1.near":"ಫಲಕದಲ್ಲಿ: Q{q} ಗೆ ಅತಿ ಸಮೀಪದ ತಾಣ ಯಾವುದು, ಎಷ್ಟು ದೂರ?",
  "q1.add":"ಫಲಕದಲ್ಲಿ: {q} ನಲ್ಲಿ ಹೊಸ ತಾಣ ಸೇರಿಸಲಾಗಿದೆ. ಅದರ ವೊರೊನಾಯ್ ಪ್ರದೇಶದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.lec":"ಫಲಕದಲ್ಲಿ: ಮೈದಾನದ {n} ತಾಣಗಳಿಗೆ ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತದ ಕೇಂದ್ರ, ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"A{A}, B{B} ಗಳ ಲಂಬ ಸಮದ್ವಿಭಾಜಕದ ಸಮೀಕರಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ತಾಣಗಳು A(1, 1), B(7, 2), C(4, 6). Q{q} ಗೆ ಅತಿ ಸಮೀಪದ ತಾಣ ಯಾವುದು?",
  "q4":"ತಾಣಗಳು (0, 0), ({a}, 0), (0, {b}). ಮೂರರಿಂದಲೂ ಸಮ ದೂರದ ವೊರೊನಾಯ್ ಶೃಂಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಮೈದಾನ 0 ≤ x ≤ {w}, 0 ≤ y ≤ {h} ನಲ್ಲಿ ತಾಣಗಳು A(1, 1), B({w} − 1, 1). A ಪ್ರದೇಶದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.cell":"ಪ್ರತಿ ಪ್ರದೇಶ ತನ್ನ ತಾಣಕ್ಕೆ ಇತರಕ್ಕಿಂತ ಹತ್ತಿರವಿರುವ ಭಾಗ; ಅದರ ವಿಸ್ತೀರ್ಣ ಕೂಡಿಸಿ","s.near":"ಅತಿ ಕಡಿಮೆ ದೂರ {N} ಗೆ","s.add":"ನೆರೆಯವುಗಳೊಂದಿಗಿನ ಸಮದ್ವಿಭಾಜಕಗಳು ಹೊಸ ಪ್ರದೇಶ ಸುತ್ತುವರಿಯುತ್ತವೆ","s.lec":"ಪ್ರತಿ ವೊರೊನಾಯ್ ಶೃಂಗ ಮತ್ತು ಮೂಲೆ ಪರೀಕ್ಷಿಸಿ; ತನ್ನ ತಾಣಗಳಿಂದ ಅತಿ ದೂರದ್ದೇ","s.cc":"ಶೃಂಗ ಪರಿಕೇಂದ್ರ: ಸಮದ್ವಿಭಾಜಕಗಳು x = a ÷ 2, y = b ÷ 2 ಮೇಲೆ"
 }
},
kw:{
  en:{law:["voronoi","nearest site","largest empty circle","voronoi cell","voronoi diagram"],
    ex:{pumps:["water pumps","two village water pumps"],towers:["phone masts","mobile towers"],hospital:["nearest hospital"],shops:["ice-cream stall","new stall"],camp:["campsite","quietest"]},
    vow:["voronoi","largest empty circle"],param:{qx:["point"]}},
  es:{law:["voronoi","sitio más cercano","círculo vacío más grande","diagrama de voronoi"],
    ex:{pumps:["bombas de agua"],towers:["antenas de telefonía"],hospital:["hospital más cercano"],shops:["puesto de helados"],camp:["campamento"]},
    vow:["voronoi","círculo vacío más grande"],param:{qx:["punto"]}},
  hi:{law:["वोरोनोई","निकटतम स्थल","सबसे बड़ा खाली वृत्त"],
    ex:{pumps:["हैंडपंप"],towers:["मोबाइल टावर"],hospital:["निकटतम अस्पताल"],shops:["आइसक्रीम दुकान"],camp:["शिविर"]},
    vow:["वोरोनोई","सबसे बड़ा खाली वृत्त"],param:{qx:["बिंदु"]}},
  te:{law:["వొరొనోయ్","అతి సమీప స్థలం","అతిపెద్ద ఖాళీ వృత్తం"],
    ex:{pumps:["నీటి పంపుల"],towers:["మొబైల్ టవర్"],hospital:["అతి సమీప ఆసుపత్రి"],shops:["ఐస్‌క్రీమ్ దుకాణం"],camp:["శిబిరం"]},
    vow:["వొరొనోయ్","అతిపెద్ద ఖాళీ వృత్తం"],param:{qx:["బిందువు"]}},
  ta:{law:["வோரனாய்","அருகிலுள்ள இடம்","மிகப் பெரிய வெற்று வட்டம்"],
    ex:{pumps:["நீர்க் குழாய்"],towers:["கைபேசிக் கோபுர"],hospital:["அருகிலுள்ள மருத்துவமனை"],shops:["ஐஸ்கிரீம் கடை"],camp:["முகாம்"]},
    vow:["வோரனாய்","மிகப் பெரிய வெற்று வட்டம்"],param:{qx:["புள்ளி"]}},
  kn:{law:["ವೊರೊನಾಯ್","ಅತಿ ಸಮೀಪದ ತಾಣ","ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತ"],
    ex:{pumps:["ನೀರಿನ ಪಂಪು"],towers:["ಮೊಬೈಲ್ ಗೋಪುರ"],hospital:["ಸಮೀಪದ ಆಸ್ಪತ್ರೆ"],shops:["ಐಸ್‌ಕ್ರೀಮ್ ಅಂಗಡಿ"],camp:["ಶಿಬಿರ"]},
    vow:["ವೊರೊನಾಯ್","ಅತಿ ದೊಡ್ಡ ಖಾಲಿ ವೃತ್ತ"],param:{qx:["ಬಿಂದು"]}}
}
});
})(window.TB);
