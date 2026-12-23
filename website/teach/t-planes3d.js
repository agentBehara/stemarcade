// 3D Lines & Planes (direction ratios, angle between) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='planes3d', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const KINDS=['L₁ ∠ L₂','L ∠ Π','Π₁ ∠ Π₂','d(L₁, L₂)','d(P, Π)'];   // two lines · a line and a plane · two planes · shortest distance (skew / coplanar lines) · point to plane
const kd=v=>Math.max(0,KINDS.indexOf(v));   // any unknown choice → two lines
const V3=(a,b,c)=>[a,b,c], dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2], len=u=>Math.hypot(u[0],u[1],u[2]);
const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]], sc=(u,s)=>u.map(x=>x*s), add=(u,v)=>u.map((x,i)=>x+v[i]);
const unit=u=>{ const l=len(u); return l>1e-12?sc(u,1/l):[0,0,1]; };
const tri=u=>`(${fmt(u[0])}, ${fmt(u[1])}, ${fmt(u[2])})`;
const eqn=(n,d)=>{ let s=''; ['x','y','z'].forEach((v,i)=>{ const a=n[i]; if(Math.abs(a)<1e-12) return; const m=Math.abs(a);
  s+=(s?(a<0?' − ':' + '):(a<0?'−':''))+(m===1?'':fmt(m))+v; }); return (s||'0')+' = '+fmt(d||0); };
const cart2=(a,d)=>['x','y','z'].map((v,i)=>(Math.abs(a[i])<1e-9?v:`(${v} ${a[i]<0?'+':'−'} ${fmt(Math.abs(a[i]))})`)+'/'+fmt(d[i])).join(' = ');   // Cartesian form of r = a + μd
// the plane n·r = d in normal form (r·n̂ = p, p ≥ 0), intercept form and its foot from O (point-normal form)
const pforms=(n,d)=>{ const L=len(n); if(L<1e-9) return {nf:'—',ic:'—',r0:'—',ok:false}; const s=d<0?-1:1, nh=sc(n,s/L);
  const ok=Math.abs(d)>1e-9&&n.every(v=>Math.abs(v)>1e-9);
  return {nf:`r · (${nh.map(v=>fmt(v,3)).join(', ')}) = ${fmt(Math.abs(d)/L,3)}`,ic:ok?n.map((v,i)=>'xyz'[i]+'/'+(d/v<0?'('+fmt(d/v,3)+')':fmt(d/v,3))).join(' + ')+' = 1':'—',r0:tri(sc(n,d/(L*L))),ok}; };
const LOOK={roof:{c1:'#a1887f',c2:'#d84315',ic:'🏠'},laser:{c1:'#ef5350',c2:'#90a4ae',ic:'🔦'},aircraft:{c1:'#42a5f5',c2:'#ffa726',ic:'✈️'},solar:{c1:'#5c7cfa',c2:'#66bb6a',ic:'☀️'}};
TB.topic({
id:ID, subj:'math', ord:94, short:"cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (|v₁||v₂|)",
hint:[],
// direction-ratio / angle-between / plane-equation words (any language) beat 3D Geometry's (x, y, z) point boost and Vectors
route:[{re:'(?<![a-z])[xy]\\s*[-+−]\\s*\\d*\\.?\\d*\\s*z\\s*=|(plane|plano|wall|समतल|తలం|தளம்|ಸಮತಲ)[^.:]{0,24}(?<![a-z])[xyz]\\s*=\\s*-?\\d|direction (ratio|cosine)|angle between (the |two )?(planes|lines|line)',kw:'pb',s:26}],
formula:'cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²))',
params:{ a1:{l:'p.a1',u:'',min:-10,max:10,step:0.5}, b1:{l:'p.b1',u:'',min:-10,max:10,step:0.5}, c1:{l:'p.c1',u:'',min:-10,max:10,step:0.5},
         a2:{l:'p.a2',u:'',min:-10,max:10,step:0.5}, b2:{l:'p.b2',u:'',min:-10,max:10,step:0.5}, c2:{l:'p.c2',u:'',min:-10,max:10,step:0.5},
         k:{l:'p.k',choice:KINDS}, px:{l:'p.px',u:'',min:-10,max:10,step:0.5}, py:{l:'p.py',u:'',min:-10,max:10,step:0.5}, pz:{l:'p.pz',u:'',min:-10,max:10,step:0.5}, dd:{l:'p.dd',u:'',min:-20,max:20,step:0.5} },
examples:[
  {id:'roof',set:{a1:0,b1:1,c1:1.5,a2:0,b2:-1,c2:1.5,k:KINDS[2],px:1,py:1,pz:3,dd:4}},
  {id:'laser',set:{a1:2,b1:1,c1:2,a2:1,b2:0,c2:0,k:KINDS[1],px:4,py:2,pz:3,dd:3}},
  {id:'aircraft',set:{a1:2,b1:2,c1:1,a2:3,b2:4,c2:0,k:KINDS[0],px:0,py:0,pz:3,dd:4}},
  {id:'solar',set:{a1:0,b1:-1,c1:2,a2:0,b2:0,c2:1,k:KINDS[2],px:2,py:1,pz:2,dd:0}}
],
calc(p){ const g=(k,df)=>{ const v=+p[k]; return isFinite(v)?clamp(v,-10,10):df; };
  const v1=V3(g('a1',1),g('b1',0),g('c1',0)), v2=V3(g('a2',0),g('b2',1),g('c2',0)), m=kd(p.k);
  const n1=len(v1), n2=len(v2), z=n1<1e-9||n2<1e-9, d=dot(v1,v2), q=z?NaN:clamp(Math.abs(d)/(n1*n2),0,1);
  const th=z?NaN:(m===1?Math.asin(q):Math.acos(q))/RAD, par=!z&&len(cross(v1,v2))<1e-9*n1*n2, perp=!z&&Math.abs(d)<1e-9;
  const Pp=V3(g('px',0),g('py',0),g('pz',0)), dd=isFinite(+p.dd)?clamp(+p.dd,-20,20):0;
  // two lines r = λd₁ (through O) and r = P + μd₂: (a₂ − a₁)·(d₁ × d₂) decides coplanarity; |…| / |d₁ × d₂| is the shortest distance
  const n=cross(v1,v2), nl=len(n), S3=dot(Pp,n); let sd=0, Q1=[0,0,0], Q2=Pp, rel='skew';
  if(!z){ if(par){ sd=len(cross(Pp,v1))/n1; const l=dot(Pp,v1)/(n1*n1); Q1=sc(v1,l); Q2=Pp; rel='par'; }
    else { sd=Math.abs(S3)/nl; const a=dot(v1,v1), b=dot(v1,v2), cc=dot(v2,v2), w=sc(Pp,-1), dw=dot(v1,w), ew=dot(v2,w), den=a*cc-b*b, la=(b*ew-cc*dw)/den, mu=(a*ew-b*dw)/den; Q1=sc(v1,la); Q2=add(Pp,sc(v2,mu)); rel=Math.abs(S3)<1e-9?'meet':'skew'; } }
  // point P and the plane n·r = d (n = v₂): distance, foot of the perpendicular
  const num=dot(v2,Pp)-dd, pd=n2>1e-9?Math.abs(num)/n2:NaN, foot=n2>1e-9?add(Pp,sc(v2,-num/(n2*n2))):Pp;
  return {v1,v2,m,n1,n2,z,d,q,th,par,perp,P:Pp,dd,n,nn:nl,S3,sd,Q1,Q2,rel,num,pd,foot}; },
vals(p,r,ex){ if(r.m===3) return [[tx('v.kind'),tx('k.3')],['L₁','r = λ'+tri(r.v1)],['L₂','r = '+tri(r.P)+' + μ'+tri(r.v2)],[tx('v.cart'),cart2(r.P,r.v2)],['d₁ × d₂',tri(r.n)],['(a₂ − a₁)·(d₁ × d₂)',fmt(r.S3,3)],[tx('v.sd'),r.z?'—':fmt(r.sd,3)],[tx('v.rel'),tx(r.z?'s.zero':'c.'+r.rel)]];
  if(r.m===4){ const F=pforms(r.v2,r.dd); return [[tx('v.kind'),tx('k.4')],['Π',eqn(r.v2,r.dd)],[tx('v.nf'),F.nf],[tx('v.ic'),F.ic],['P',tri(r.P)],[tx('v.pd'),r.n2>1e-9?fmt(r.pd,3):'—'],[tx('v.foot'),tri(r.foot)]]; }
  const L1=r.m===2?'Π₁: n₁':r.m===1?'L: d':'L₁: d₁', L2=r.m===0?'L₂: d₂':r.m===1?'Π: n':'Π₂: n₂';
  const dc=r.z?'—':`(${fmt(r.v1[0]/r.n1,3)}, ${fmt(r.v1[1]/r.n1,3)}, ${fmt(r.v1[2]/r.n1,3)})`;
  return [[tx('v.kind'),tx('k.'+r.m)],[L1,tri(r.v1)],[L2,tri(r.v2)],[tx('v.dc'),dc],['a₁a₂ + b₁b₂ + c₁c₂',fmt(r.d)],
    [(r.m===1?'sin θ':'cos θ'),r.z?'—':fmt(r.q,4)],['θ',r.z?'—':fmt(r.th,2)+'°'],[tx('v.spec'),tx(r.z?'s.zero':r.perp?'s.perp'+r.m:r.par?'s.par'+r.m:'s.none')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], v1=tri(r.v1), v2=tri(r.v2), m=r.m, ln=u=>fmt(len(u),3), sq=u=>u.map(x=>x<0?'(−'+fmt(-x)+')²':fmt(x)+'²').join(' + '), M=v=>fmt(v).replace(/^-/,'−'), S=(k,v)=>tx('sw.'+k,v);
  out.push(S('q.'+ex.id)+' '+S('dir3'));
  if(m===3){ out.push(S('sk.idea'));
    out.push(r.z?S('sk.zero'):S('sk.gap',{v1,P:tri(r.P),v2,d:fmt(r.sd,3),rel:tx('c.'+r.rel)}));
    out.push(S('sk.try')); return out; }
  if(m===4){ out.push(S('pl.idea',{v2,dd:fmt(r.dd)}));
    out.push(r.n2<1e-9?S('pl.zero'):S('pl.dist',{P:tri(r.P),d:fmt(r.pd,3)})+(Math.abs(r.pd)<1e-9?' '+S('pl.on'):''));
    out.push(S('pl.try')); return out; }
  out.push(S('dot')+' '+(m===1?S('dot.1'):m===2?S('dot.2'):''));
  if(r.z){ out.push(S('zero')); }
  else { out.push(S(r.d<0?'dpn':'dp',{d:M(r.d),a:fmt(-r.d),s1:sq(r.v1),l1:ln(r.v1),s2:sq(r.v2),l2:ln(r.v2)}));
    out.push(S('ang',{f:m===1?'sin':'cos',d:fmt(Math.abs(r.d)),l1:ln(r.v1),l2:ln(r.v2),q:fmt(r.q,3),t:fmt(r.th,2)})+(r.perp?' '+S(m===1?'perp1':'perp'):r.par?' '+S(m===1?'par1':'par'):'')); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(r.m>=3){ const F=pforms(r.v2,r.dd), o={L1:'r = λ'+tri(r.v1),L2:'r = '+tri(r.P)+' + μ'+tri(r.v2),c2:cart2(r.P,r.v2),s:fmt(r.S3,3),nn:fmt(r.nn,3),sd:fmt(r.sd,3),st:tx(r.z?'s.zero':'c.'+r.rel),
      P:tri(r.P),e:eqn(r.v2,r.dd),num:fmt(r.num,3),n2:fmt(r.n2,3),pd:fmt(r.pd,3),nf:F.nf,ic:F.ic,r0:F.r0,n:tri(r.v2)};
    if(r.m===3) return [tx('m3.t1',o),tx(r.z?'t1.z':r.par?'m3.t2p':'m3.t2',o),tx('m3.t3',o),tx('m3.t4',o),tx('t3.'+ex.id,{th:fmt(r.th,2)})];
    return [tx(r.n2>1e-9?'m4.t1':'t1.z',o),tx('m4.t2',o),tx(F.ok?'m4.t3':'m4.t3n',o),tx('m4.t4',o)]; }
  const o={v1:tri(r.v1),v2:tri(r.v2),d:fmt(r.d),n1:fmt(r.n1,3),n2:fmt(r.n2,3),q:fmt(r.q,4),th:fmt(r.th,2),e2:eqn(r.v2,0),e1:eqn(r.v1,0)};
  return [tx(r.z?'t1.z':'t1.'+r.m,o),tx('t2.'+r.m,o),tx('t3.'+ex.id,o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky2); const L=LOOK[ex.id]||LOOK.aircraft, fin=t>=999;
  const phi=fin?0.55:0.55+0.45*Math.sin(t*0.6), el=0.42, S=62, cx=330, cy=320;
  const P=w=>{ const x=w[0]*Math.cos(phi)-w[1]*Math.sin(phi), y=w[0]*Math.sin(phi)+w[1]*Math.cos(phi); return [cx+S*x,cy-S*(w[2]*Math.cos(el)+y*Math.sin(el))]; };
  const seg=(a,b,col,wd,dash)=>{ const A=P(a), B=P(b); c.strokeStyle=col; c.lineWidth=wd; c.setLineDash(dash||[]); c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(B[0],B[1]); c.stroke(); c.setLineDash([]); };
  c.save();
  // the ground grid z = 0 and the axes
  c.globalAlpha=0.5; for(let i=-3;i<=3;i++){ seg([i,-3,0],[i,3,0],THEME.grid,1); seg([-3,i,0],[3,i,0],THEME.grid,1); } c.globalAlpha=1;
  [[[3.4,0,0],'x'],[[0,3.4,0],'y'],[[0,0,3.2],'z']].forEach(([w,n])=>{ const A=P([0,0,0]), B=P(w); arrow(c,A[0],A[1],B[0],B[1],THEME.muted,'',2); c.fillStyle=THEME.muted; c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; const Q=P(sc(w,1.1)); c.fillText(n,Q[0],Q[1]); });
  const plane=(n,col,al)=>{ const nn=unit(n), e=Math.abs(nn[2])>0.95?[1,0,0]:[0,0,1], u=unit(cross(nn,e)); let v=cross(nn,u); if(v[2]<0) v=sc(v,-1);
    const s=2.5, lo=ex.id==='roof'?-s*1.4:-s, hi=ex.id==='roof'?0:s;   // a roof face hangs down from the ridge, so the two faces make a gable
    const Q=[add(sc(u,s),sc(v,hi)),add(sc(u,-s),sc(v,hi)),add(sc(u,-s),sc(v,lo)),add(sc(u,s),sc(v,lo))].map(P);
    c.globalAlpha=al; c.fillStyle=col; c.beginPath(); Q.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle=col; c.lineWidth=2; c.stroke();
    if(ex.id==='solar'&&col===L.c1){ c.strokeStyle='#90caf9'; c.lineWidth=1; for(let i=1;i<4;i++){ const a=P(add(sc(u,-s+i*s/2),sc(v,-s))), b=P(add(sc(u,-s+i*s/2),sc(v,s))); c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); } } };
  const line=(d,col,lab)=>{ const dd=unit(d); seg(sc(dd,-2.6),[0,0,0],col,3,[7,5]); const A=P([0,0,0]), B=P(sc(dd,2.8)); arrow(c,A[0],A[1],B[0],B[1],col,'',4); return B; };
  const normal=(n,col)=>{ const A=P([0,0,0]), B=P(sc(unit(n),2.2)); c.setLineDash([5,4]); arrow(c,A[0],A[1],B[0],B[1],col,'',3); c.setLineDash([]); return B; };
  if(r.m>=3){ // shortest distance between two lines (and coplanarity) · distance of a point from a plane; the view zooms out to fit the point
    const R=Math.max(3,len(r.P)*1.1,r.m===3?Math.max(len(r.Q1),len(r.Q2))*1.15:0,r.m===4&&r.n2>1e-9?Math.abs(r.dd)/r.n2*1.2:0), f=3/R, Q=w=>P(sc(w,f)), sg2=(a,b,col,wd,dash)=>seg(sc(a,f),sc(b,f),col,wd,dash);
    c.save(); c.globalAlpha=0.5; for(let i=-3;i<=3;i++){ seg([i,-3,0],[i,3,0],THEME.grid,1); seg([-3,i,0],[3,i,0],THEME.grid,1); } c.globalAlpha=1;
    [[[3.4,0,0],'x'],[[0,3.4,0],'y'],[[0,0,3.2],'z']].forEach(([w,n])=>{ const A=P([0,0,0]), B=P(w); arrow(c,A[0],A[1],B[0],B[1],THEME.muted,'',2); c.fillStyle=THEME.muted; c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; const Q2=P(sc(w,1.1)); c.fillText(n,Q2[0],Q2[1]); });
    const grow=fin?1:clamp(((t%6)-0.5)/2,0,1), dot2=(w,col)=>{ const q=Q(w); c.fillStyle=col; c.beginPath(); c.arc(q[0],q[1],7,0,7); c.fill(); return q; };
    if(r.m===3&&!r.z){ const u1=unit(r.v1), u2=unit(r.v2), s1=dot(r.Q1,u1), s2=dot(add(r.Q2,sc(r.P,-1)),u2), e=R*0.45;
      sg2(sc(u1,Math.min(0,s1)-e),sc(u1,Math.max(0,s1)+e),L.c1,4); sg2(add(r.P,sc(u2,Math.min(0,s2)-e)),add(r.P,sc(u2,Math.max(0,s2)+e)),L.c2,4);
      const A1=dot2([0,0,0],L.c1), A2=dot2(r.P,L.c2); label(c,'a₁',clamp(A1[0]-18,20,620),clamp(A1[1]+20,20,520),L.c1,14); label(c,'a₂',clamp(A2[0]+18,20,620),clamp(A2[1]-18,20,520),L.c2,14);
      if(r.sd>1e-9){ const E=add(r.Q1,sc(add(r.Q2,sc(r.Q1,-1)),grow)); sg2(r.Q1,E,THEME.gold,4,[6,4]); const a=Q(r.Q1), b=Q(r.Q2); c.fillStyle=THEME.gold; [a,b].forEach(q=>{ c.beginPath(); c.arc(q[0],q[1],5,0,7); c.fill(); });
        if(grow>=1) label(c,'d = '+fmt(r.sd,3),clamp((a[0]+b[0])/2+44,60,600),clamp((a[1]+b[1])/2,30,510),THEME.gold,15); }
      else { const q=Q(r.Q1); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(q[0],q[1],10+4*Math.sin(t*3),0,7); c.stroke(); } }
    else if(r.m===4&&r.n2>1e-9){ const nh=unit(r.v2), F0=sc(nh,r.dd/r.n2), e=Math.abs(nh[2])>0.95?[1,0,0]:[0,0,1], u=unit(cross(nh,e)), v=cross(nh,u), s2=R*0.75;
      const C0=add(F0,sc(add(r.foot,sc(F0,-1)),1)), Qs=[add(C0,add(sc(u,s2),sc(v,s2))),add(C0,add(sc(u,-s2),sc(v,s2))),add(C0,add(sc(u,-s2),sc(v,-s2))),add(C0,add(sc(u,s2),sc(v,-s2)))].map(Q);
      c.globalAlpha=0.3; c.fillStyle=L.c2; c.beginPath(); Qs.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle=L.c2; c.lineWidth=2; c.stroke();
      const E=add(r.P,sc(add(r.foot,sc(r.P,-1)),grow)); sg2(r.P,E,THEME.gold,4,[6,4]); const a=dot2(r.P,L.c1); dot2(r.foot,THEME.gold);
      label(c,'P '+tri(r.P),clamp(a[0]+20,60,600),clamp(a[1]-22,20,520),L.c1,14); const b=Q(r.foot); if(grow>=1) label(c,'d = '+fmt(r.pd,3),clamp((a[0]+b[0])/2+50,60,600),clamp((a[1]+b[1])/2+18,30,510),THEME.gold,15);
      const nb=Q(add(r.foot,sc(nh,R*0.35))); c.setLineDash([5,4]); arrow(c,b[0],b[1],nb[0],nb[1],THEME.muted,'',3); c.setLineDash([]); label(c,'n',clamp(nb[0]+14,20,620),clamp(nb[1]-10,20,520),THEME.muted,14); }
    c.restore();
    const lines=r.m===3?[tx('c.sd'),'L₁: r = λ'+tri(r.v1),'L₂: r = '+tri(r.P)+' + μ'+tri(r.v2),'(a₂ − a₁)·(d₁ × d₂) = '+fmt(r.S3,3),r.z?'—':'d = '+fmt(r.sd,3)]
      :[tx('c.pd'),'Π: '+eqn(r.v2,r.dd),'P = '+tri(r.P),r.n2>1e-9?`d = |${fmt(r.num,3)}| / ${fmt(r.n2,3)} = ${fmt(r.pd,3)}`:'—'];
    readout(c,lines,610,20);
    label(c,tx(r.m===3?(r.z?'s.zero':'c.'+r.rel):r.n2>1e-9?(Math.abs(r.pd)<1e-9?'c.on':'c.off'):'s.zero'),780,lines.length*24+70,THEME.gold,15);
    label(c,tx('c.'+ex.id),780,350,THEME.muted,15);
    c.save(); c.font='56px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.ic,840,440+(fin?0:6*Math.sin(t*2))); c.restore();
    return; }
  let a1,a2, tips=[];
  if(r.z){ /* a zero vector: only the axes */ }
  else if(r.m===0){ tips.push([line(r.v1,L.c1),'d₁',L.c1],[line(r.v2,L.c2),'d₂',L.c2]); a1=unit(r.v1); a2=unit(r.v2); if(dot(a1,a2)<0) a2=sc(a2,-1); }
  else if(r.m===1){ plane(r.v2,L.c2,0.32); tips.push([normal(r.v2,THEME.muted),'n',THEME.muted],[line(r.v1,L.c1),'d',L.c1]);
    a1=unit(r.v1); const nn=unit(r.v2), pr=add(a1,sc(nn,-dot(a1,nn))); a2=len(pr)>1e-6?unit(pr):a1; }
  else { plane(r.v1,L.c1,0.32); plane(r.v2,L.c2,0.32); tips.push([normal(r.v1,L.c1),'n₁',L.c1],[normal(r.v2,L.c2),'n₂',L.c2]); a1=unit(r.v1); a2=unit(r.v2); if(dot(a1,a2)<0) a2=sc(a2,-1); }
  // the angle θ: an arc that grows between the two directions
  if(!r.z&&a1){ const grow=fin?1:clamp(((t%6)-0.5)/2,0,1), ang=Math.acos(clamp(dot(a1,a2),-1,1)), w=len(cross(a1,a2))>1e-9?unit(add(a2,sc(a1,-dot(a1,a2)))):null;
    if(w&&ang>1e-6){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); for(let i=0;i<=24;i++){ const s=ang*grow*i/24, q=P(sc(add(sc(a1,Math.cos(s)),sc(w,Math.sin(s))),1.3)); i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]); } c.stroke();
      const mid=P(sc(add(sc(a1,Math.cos(ang/2)),sc(w,Math.sin(ang/2))),1.75)); if(grow>=1) label(c,'θ',mid[0],mid[1],THEME.gold,16); } }
  c.restore();
  tips.forEach(([q,n,col])=>label(c,n,clamp(q[0]+16,20,620),clamp(q[1]-12,20,520),col,15));
  // right panel: the formula with live numbers
  const f=r.m===1?'sin θ = |n·d| / (|n||d|)':r.m===2?'cos θ = |n₁·n₂| / (|n₁||n₂|)':'cos θ = |d₁·d₂| / (|d₁||d₂|)';
  readout(c,[f,(r.m===0?'d₁ = ':r.m===1?'d = ':'n₁ = ')+tri(r.v1),(r.m===0?'d₂ = ':r.m===1?'n = ':'n₂ = ')+tri(r.v2),
    r.z?'|v| = 0':`= |${fmt(r.d)}| / (${fmt(r.n1,3)} × ${fmt(r.n2,3)}) = ${fmt(r.q,4)}`,r.z?'θ = —':'θ = '+fmt(r.th,2)+'°'],610,20);
  if(r.m!==0) label(c,r.m===1?'Π: '+eqn(r.v2,0):'Π₁: '+eqn(r.v1,0),780,200,r.m===1?L.c2:L.c1,15);
  if(r.m===2) label(c,'Π₂: '+eqn(r.v2,0),780,232,L.c2,15);
  label(c,tx(r.z?'s.zero':r.perp?'s.perp'+r.m:r.par?'s.par'+r.m:'s.none'),780,290,THEME.gold,15);
  label(c,tx('c.'+ex.id),780,350,THEME.muted,15);
  c.save(); c.font='56px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.ic,840,440+(fin?0:6*Math.sin(t*2))); c.restore();
},
problems(p,r,ex){ const fx=v=>tri(v);
  if(r.m===3){ const ln=(a,d,m)=>`r = ${tri(a)} + ${m||'λ'}${tri(d)}`, cart=(a,d)=>['x','y','z'].map((v,i)=>(Math.abs(a[i])<1e-9?v:`(${v} ${a[i]<0?'+':'−'} ${fmt(Math.abs(a[i]))})`)+'/'+fmt(d[i])).join(' = ');
    const cur={from:true,q:tx('q1.3',{v1:tri(r.v1),v2:tri(r.v2),P:tri(r.P)}),steps:r.z?[tx('s.zero'),'—']:r.par?[tx('c.par'),`d = |(a₂ − a₁) × d₁| / |d₁| = ${fmt(r.sd,3)}`]:
      [`d₁ × d₂ = ${tri(r.n)};  |d₁ × d₂| = ${fmt(r.nn,3)}`,`(a₂ − a₁)·(d₁ × d₂) = ${fmt(r.S3,3)}`,`d = |${fmt(r.S3,3)}| / ${fmt(r.nn,3)}`],ans:r.z?'—':'d = '+fmt(r.sd,3)};
    const a2=[rint(-3,3),rint(-3,3),rint(-3,3)], d2=pick([[1,2,3],[2,-1,2],[3,0,4],[1,1,1],[2,3,-1]]);
    const q2={q:tx('q2.3',{a:tri(a2),d:tri(d2)}),steps:[tx('s2.3'),ln(a2,d2)],ans:cart(a2,d2)};
    const S=pick([[[1,0,0],[0,1,0],[0,0,1],[1,1,0]],[[0,0,0],[1,2,2],[0,3,0],[2,1,-2]],[[1,1,0],[2,-1,1],[3,5,2],[1,2,0]],[[0,0,0],[1,1,1],[2,0,0],[1,-1,0]]]);
    const n3=cross(S[1],S[3]), w3=add(S[2],sc(S[0],-1)), s3=dot(w3,n3), N3=len(n3);
    const q3={q:tx('q3.3',{l1:ln(S[0],S[1]),l2:ln(S[2],S[3],'μ')}),steps:[`d₁ × d₂ = ${tri(n3)};  a₂ − a₁ = ${tri(w3)}`,`d = |${fmt(s3)}| / ${fmt(N3,3)}`],ans:'d = '+fmt(Math.abs(s3)/N3,3)};
    const C=pick([[[1,2,3],[1,1,1],[2,3,4],[2,1,0]],[[0,0,0],[1,0,1],[1,1,1],[0,1,0]],[[1,0,0],[1,1,0],[0,0,2],[1,0,1]],[[2,1,1],[1,2,1],[3,3,2],[2,1,1]]]);
    const n4=cross(C[1],C[3]), s4=dot(add(C[2],sc(C[0],-1)),n4);
    const q4={q:tx('q4.3',{l1:ln(C[0],C[1]),l2:ln(C[2],C[3],'μ')}),steps:[`(a₂ − a₁)·(d₁ × d₂) = ${tri(add(C[2],sc(C[0],-1)))}·${tri(n4)}`,`= ${fmt(s4)}`],ans:tx(Math.abs(s4)<1e-9?'c.copy':'c.copn')};
    return [cur,q2,q3,q4]; }
  if(r.m===4){ const cur={from:true,q:tx('q1.4',{P:tri(r.P),e:eqn(r.v2,r.dd)}),steps:r.n2>1e-9?[`|a x₁ + b y₁ + c z₁ − d| = |${fmt(r.num,3)}|`,`√(a² + b² + c²) = ${fmt(r.nn,3)}`]:[tx('s.zero'),'—'],ans:r.n2>1e-9?'d = '+fmt(r.pd,3):'—'};
    const N=pick([[1,2,2],[2,3,6],[0,3,4],[2,-1,2],[6,2,3]]), d2=rint(1,9), m2=len(N);
    const q2={q:tx('q2.4',{e:eqn(N,d2)}),steps:[`|n| = ${fmt(m2)};  n̂ = (${N.map(v=>fmt(v)+'/'+fmt(m2)).join(', ')})`,`r · n̂ = ${fmt(d2)}/${fmt(m2)}`],ans:`p = ${fmt(d2/m2,3)}`};
    const I=pick([[2,3,6],[1,2,3],[3,4,6],[2,4,4]]), k3=pick([12,24]), n3=I.map(v=>k3/v);
    const q3={q:tx('q3.4',{e:eqn(n3,k3)}),steps:[`÷ ${k3}:  ${n3.map((v,i)=>'xyz'[i]+'/'+fmt(k3/v)).join(' + ')} = 1`,tx('s3.4')],ans:`(${fmt(I[0])}, 0, 0), (0, ${fmt(I[1])}, 0), (0, 0, ${fmt(I[2])})`};
    const P4=[rint(-3,3),rint(-3,3),rint(-3,3)], N4=pick([[1,2,3],[2,-1,1],[1,1,1],[3,0,4]]);
    const q4={q:tx('q4.4',{P:tri(P4),n:tri(N4)}),steps:['n · (r − r₀) = 0',`${eqn(N4,0).replace(' = 0','')} = ${fmt(dot(N4,P4))}`],ans:eqn(N4,dot(N4,P4))};
    return [cur,q2,q3,q4]; }
  const s1=r.z?[tx('s.zero'),'θ = —']:[`a₁a₂ + b₁b₂ + c₁c₂ = ${fmt(r.d)};  |v₁| = ${fmt(r.n1,3)}, |v₂| = ${fmt(r.n2,3)}`,`${r.m===1?'sin':'cos'} θ = |${fmt(r.d)}| / (${fmt(r.n1,3)} × ${fmt(r.n2,3)}) = ${fmt(r.q,4)}`];
  const cur={from:true,q:tx('q1.'+r.m,{v1:fx(r.v1),v2:fx(r.v2),e1:eqn(r.v1,0),e2:eqn(r.v2,0)}),steps:s1,ans:r.z?'—':'θ = '+fmt(r.th,2)+'°'};
  const ang=(u,v,sn)=>{ const q=Math.abs(dot(u,v))/(len(u)*len(v)); return [q,(sn?Math.asin(q):Math.acos(q))/RAD]; };
  // 2: two lines from direction ratios
  const L2=pick([[[1,2,2],[2,-1,2]],[[2,2,1],[3,4,0]],[[1,1,0],[0,1,1]],[[1,2,2],[2,1,-2]],[[3,4,0],[4,3,0]],[[1,0,1],[1,1,0]]]), A2=ang(L2[0],L2[1]);
  const q2={q:tx('q2',{v1:fx(L2[0]),v2:fx(L2[1])}),steps:[`a₁a₂ + b₁b₂ + c₁c₂ = ${dot(L2[0],L2[1])};  |d₁| = ${fmt(len(L2[0]),3)}, |d₂| = ${fmt(len(L2[1]),3)}`,`cos θ = ${fmt(A2[0],4)}`],ans:'θ = '+fmt(A2[1],2)+'°'};
  // 3: two planes from their equations
  const P3=pick([[[1,1,0],[0,1,1]],[[2,-1,1],[1,1,2]],[[1,2,2],[2,1,-2]],[[3,4,0],[4,3,0]],[[1,0,1],[1,1,0]],[[1,1,1],[1,-1,0]]]), d3=[rint(1,9),rint(1,9)], A3=ang(P3[0],P3[1]);
  const q3={q:tx('q3',{e1:eqn(P3[0],d3[0]),e2:eqn(P3[1],d3[1])}),steps:[`n₁ = ${fx(P3[0])}, n₂ = ${fx(P3[1])}`,`cos θ = |${dot(P3[0],P3[1])}| / (${fmt(len(P3[0]),3)} × ${fmt(len(P3[1]),3)}) = ${fmt(A3[0],4)}`],ans:'θ = '+fmt(A3[1],2)+'°'};
  // 4: a line and a plane
  const P4=pick([[[1,2,2],[2,-1,2]],[[0,0,1],[1,1,1]],[[2,1,2],[1,0,0]],[[1,1,0],[1,0,0]],[[3,4,0],[0,0,1]],[[2,-1,2],[0,0,1]]]), d4=rint(1,9), A4=ang(P4[0],P4[1],true);
  const q4={q:tx('q4',{v:fx(P4[0]),e:eqn(P4[1],d4)}),steps:[`d = ${fx(P4[0])}, n = ${fx(P4[1])}`,`sin θ = |${dot(P4[0],P4[1])}| / (${fmt(len(P4[0]),3)} × ${fmt(len(P4[1]),3)}) = ${fmt(A4[0],4)}`],ans:'θ = '+fmt(A4[1],2)+'°'};
  return [cur,q2,q3,q4]; },
// plane equations "x + 2y − 2z = 5" → normals; triples "(2, 1, 2)" or "2, 1, 2" → direction ratios; plane / line words pick the kind
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-'), K=x.KW, used=[], N='(-?\\d+(?:\\.\\d+)?)';
  { const dw=x.has(q,K.dw||[]); let pl=null; const pm=/((?:[+-]?\s*\d*\.?\d*\s*(?<![a-z])[xyz](?![a-z])\s*)+)=\s*(-?\d+(?:\.\d+)?)/.exec(raw);
    if(pm){ const n=[0,0,0]; for(const tm of pm[1].matchAll(/([+-]?)\s*(\d*\.?\d*)\s*([xyz])/g)) n['xyz'.indexOf(tm[3])]+=(tm[2]===''?1:+tm[2])*(tm[1]==='-'?-1:1); pl={n,d:+pm[2]}; }
    if(dw||x.has(q,K.cop||[])){ const tr=[], last=(ws,i)=>Math.max(-1,...(ws||[]).map(w=>raw.lastIndexOf(w,i)));
      for(const m of raw.matchAll(new RegExp('\\(\\s*'+N+'\\s*,\\s*'+N+'\\s*,\\s*'+N+'\\s*\\)','g'))) tr.push({v:[+m[1],+m[2],+m[3]],pt:last(K.ptw,m.index)>last(K.drw,m.index)});
      nums.forEach(n=>{ n.kind='used'; }); const pts=tr.filter(o=>o.pt).map(o=>o.v), drs=tr.filter(o=>!o.pt).map(o=>o.v);
      const setV=(i,v)=>{ setP('a'+i,v[0]); setP('b'+i,v[1]); setP('c'+i,v[2]); }, setPt=v=>{ setP('px',v[0],'P = '+tri(v)); x.p.py=clamp(v[1],-10,10); x.p.pz=clamp(v[2],-10,10); };
      if(pl&&dw){ setV(2,pl.n); setP('dd',pl.d,'Π: '+eqn(pl.n,pl.d)); if(pts.length) setPt(pts[pts.length-1]); setP('k',KINDS[4],tx('k.4')); return; }
      if(drs[0]) setV(1,drs[0]); if(drs[1]) setV(2,drs[1]); if(pts.length>=2) setPt(add(pts[1],sc(pts[0],-1))); else if(pts.length) setPt(pts[0]); setP('k',KINDS[3],tx('k.3')); return; } }
  const planes=[], lines=[];
  for(const m of raw.matchAll(/((?:[+-]?\s*\d*\.?\d*\s*(?<![a-z])[xyz](?![a-z])\s*)+)=\s*(-?\d+(?:\.\d+)?)/g)){
    const n=[0,0,0]; for(const tm of m[1].matchAll(/([+-]?)\s*(\d*\.?\d*)\s*([xyz])/g)){ const v=(tm[2]===''?1:+tm[2])*(tm[1]==='-'?-1:1); n['xyz'.indexOf(tm[3])]+=v; used.push(Math.abs(v)); }
    used.push(+m[2]); planes.push({n,at:m.index}); }
  for(const m of raw.matchAll(new RegExp('\\(\\s*'+N+'\\s*,\\s*'+N+'\\s*,\\s*'+N+'\\s*\\)','g'))){ const v=[+m[1],+m[2],+m[3]]; lines.push({n:v,at:m.index}); v.forEach(a=>used.push(Math.abs(a))); }
  nums.forEach(n=>{ if(used.includes(Math.abs(n.v))) n.kind='used'; });
  if(!planes.length&&!lines.length){ const f=nums.filter(n=>n.kind!=='used'); if(f.length>=6) lines.push({n:[f[0].v,f[1].v,f[2].v]},{n:[f[3].v,f[4].v,f[5].v]}); else if(f.length>=3) lines.push({n:[f[0].v,f[1].v,f[2].v]}); f.slice(0,6).forEach(n=>n.kind='used'); }
  const set=(i,v)=>{ setP('a'+i,v[0]); setP('b'+i,v[1]); setP('c'+i,v[2]); };
  const hp=x.has(q,K.pw||[]), hl=x.has(q,K.lw||[]);
  if(planes.length>=2){ set(1,planes[0].n); set(2,planes[1].n); setP('k',KINDS[2],tx('k.2')); }
  else if(planes.length===1&&lines.length){ set(1,lines[0].n); set(2,planes[0].n); setP('k',KINDS[1],tx('k.1')); }
  else if(lines.length>=2){ set(1,lines[0].n); set(2,lines[1].n); if(hp&&hl) setP('k',KINDS[1],tx('k.1')); else if(hp) setP('k',KINDS[2],tx('k.2')); else if(hl) setP('k',KINDS[0],tx('k.0')); }
  else if(lines.length===1) set(1,lines[0].n);
  else if(planes.length===1) set(2,planes[0].n); },
tests:[
  ["en","angle between the two roof faces, planes y + 1.5z = 4 and -y + 1.5z = 4","roof",{"a1":0,"b1":1,"c1":1.5,"a2":0,"b2":-1,"c2":1.5,"k":"Π₁ ∠ Π₂"}],
  ["en","laser beam with direction ratios (2, 1, 2) meets the wall plane x = 3: angle between the line and the plane","laser",{"a1":2,"b1":1,"c1":2,"a2":1,"b2":0,"c2":0,"k":"L ∠ Π"}],
  ["en","two aircraft flying along direction ratios (2, 2, 1) and (3, 4, 0): angle between their paths","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"k":"L₁ ∠ L₂"}],
  ["en","solar panel tilt: angle between the panel plane -y + 2z = 0 and the ground z = 0","solar",{"a1":0,"b1":-1,"c1":2,"a2":0,"b2":0,"c2":1,"k":"Π₁ ∠ Π₂"}],
  ["es","ángulo entre dos planos de las caras del tejado: y + z = 2, -y + z = 2","roof",{"a1":0,"b1":1,"c1":1,"a2":0,"b2":-1,"c2":1,"k":"Π₁ ∠ Π₂"}],
  ["hi","दिक्-अनुपात (2, 1, 2) वाली लेज़र किरण और दीवार का समतल x = 3: रेखा और समतल के बीच कोण","laser",{"a1":2,"b1":1,"c1":2,"a2":1,"b2":0,"c2":0,"k":"L ∠ Π"}],
  ["te","రెండు విమానాల దిక్ నిష్పత్తులు (2, 2, 1), (3, 4, 0): రేఖల మధ్య కోణం","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"k":"L₁ ∠ L₂"}],
  ["ta","சூரியத் தகடு சாய்வு: தளங்கள் -y + 2z = 0, z = 0 இடையே கோணம்","solar",{"a1":0,"b1":-1,"c1":2,"a2":0,"b2":0,"c2":1,"k":"Π₁ ∠ Π₂"}],
  ["kn","ಛಾವಣಿಯ ಎರಡು ಮುಖಗಳ ಸಮತಲಗಳು y + 1.5z = 4, -y + 1.5z = 4 ನಡುವಿನ ಕೋನ","roof",{"a1":0,"b1":1,"c1":1.5,"a2":0,"b2":-1,"c2":1.5,"k":"Π₁ ∠ Π₂"}],
  ["en","two aircraft: path 1 through the origin with direction ratios (2, 2, 1), path 2 through the point (0, 0, 3) with direction ratios (3, 4, 0): shortest distance between the skew lines","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"px":0,"py":0,"pz":3,"k":"d(L₁, L₂)"}],
  ["en","distance of the laser source at the point (4, 2, 3) from the wall plane 2x + y + 2z = 5","laser",{"a2":2,"b2":1,"c2":2,"dd":5,"px":4,"py":2,"pz":3,"k":"d(P, Π)"}],
  ["es","dos aviones: ruta 1 por el origen con números directores (2, 2, 1), ruta 2 por el punto (0, 0, 3) con números directores (3, 4, 0): distancia mínima entre las rectas","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"px":0,"py":0,"pz":3,"k":"d(L₁, L₂)"}],
  ["es","distancia del láser en el punto (4, 2, 3) al plano de la pared 2x + y + 2z = 5","laser",{"a2":2,"b2":1,"c2":2,"dd":5,"px":4,"py":2,"pz":3,"k":"d(P, Π)"}],
  ["hi","दो विमानों के पथ: मूल बिंदु से दिक्-अनुपात (2, 2, 1) वाली रेखा, बिंदु (0, 0, 3) से दिक्-अनुपात (3, 4, 0) वाली रेखा: रेखाओं के बीच न्यूनतम दूरी","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"px":0,"py":0,"pz":3,"k":"d(L₁, L₂)"}],
  ["hi","लेज़र स्रोत बिंदु (4, 2, 3) से दीवार के समतल 2x + y + 2z = 5 की दूरी","laser",{"a2":2,"b2":1,"c2":2,"dd":5,"px":4,"py":2,"pz":3,"k":"d(P, Π)"}],
  ["te","రెండు విమానాల మార్గాలు: మూలబిందువు గుండా దిక్ నిష్పత్తులు (2, 2, 1), బిందువు (0, 0, 3) గుండా దిక్ నిష్పత్తులు (3, 4, 0): రేఖల మధ్య కనిష్ఠ దూరం","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"px":0,"py":0,"pz":3,"k":"d(L₁, L₂)"}],
  ["te","లేజర్ మూలం బిందువు (4, 2, 3) నుండి గోడ తలం 2x + y + 2z = 5 కు దూరం","laser",{"a2":2,"b2":1,"c2":2,"dd":5,"px":4,"py":2,"pz":3,"k":"d(P, Π)"}],
  ["ta","இரு விமானப் பாதைகள்: ஆதிப்புள்ளி வழியே திசை விகிதங்கள் (2, 2, 1), புள்ளி (0, 0, 3) வழியே திசை விகிதங்கள் (3, 4, 0): கோடுகளுக்கு இடையே மீச்சிறு தொலைவு","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"px":0,"py":0,"pz":3,"k":"d(L₁, L₂)"}],
  ["ta","லேசர் மூலம் புள்ளி (4, 2, 3) இலிருந்து சுவர் தளம் 2x + y + 2z = 5 க்கு உள்ள தொலைவு","laser",{"a2":2,"b2":1,"c2":2,"dd":5,"px":4,"py":2,"pz":3,"k":"d(P, Π)"}],
  ["kn","ಎರಡು ವಿಮಾನಗಳ ಪಥ: ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ ದಿಕ್ ಅನುಪಾತ (2, 2, 1), ಬಿಂದು (0, 0, 3) ಮೂಲಕ ದಿಕ್ ಅನುಪಾತ (3, 4, 0): ರೇಖೆಗಳ ನಡುವಿನ ಕನಿಷ್ಠ ದೂರ","aircraft",{"a1":2,"b1":2,"c1":1,"a2":3,"b2":4,"c2":0,"px":0,"py":0,"pz":3,"k":"d(L₁, L₂)"}],
  ["kn","ಲೇಸರ್ ಮೂಲ ಬಿಂದು (4, 2, 3) ಇಂದ ಗೋಡೆಯ ಸಮತಲ 2x + y + 2z = 5 ಕ್ಕೆ ದೂರ","laser",{"a2":2,"b2":1,"c2":2,"dd":5,"px":4,"py":2,"pz":3,"k":"d(P, Π)"}]
],
i18n:{
 en:{
   "sw.q.roof":"Two faces of a roof meet at the top ridge.","sw.q.laser":"A laser beam hits a flat wall.","sw.q.aircraft":"Two aircraft fly on straight paths in 3D space.","sw.q.solar":"A solar panel is tilted up from the flat ground.","sw.dir3":"In 3D, a direction is three numbers (across, along, up).","sw.sk.idea":"Two straight lines in 3D may cross, run side by side, or miss each other completely (<b>skew</b>, like a road under a bridge).","sw.sk.zero":"One direction is all zeros, so there is no line.","sw.sk.gap":"Line 1 goes through the start in direction {v1}; line 2 goes through {P} in direction {v2}. Their closest gap is <b>{d}</b>: {rel}.","sw.sk.try":"Try it: change line 2's direction and watch the gold gap between the lines change.","sw.pl.idea":"A flat <b>plane</b> is set by the arrow sticking straight out of it (its <b>normal</b>, {v2}) and one number ({dd}).","sw.pl.zero":"The normal is all zeros, so there is no plane.","sw.pl.dist":"The point {P} is <b>{d}</b> from the plane, measured straight along the normal.","sw.pl.on":"It lies on the plane.","sw.pl.try":"Try it: change the point and watch the gold distance change.","sw.dot":"To find the angle, multiply matching numbers and add (the <b>dot product</b>), then divide by the two lengths.","sw.dot.1":"A plane is set by its normal (the arrow straight out of it), so here we use sin instead of cos.","sw.dot.2":"Each plane is described by its normal (the arrow straight out of it).","sw.zero":"One set of numbers is all zeros, so there is no direction and no angle.","sw.dp":"Dot product: {d}. Lengths: √({s1}) = {l1} and √({s2}) = {l2}.","sw.dpn":"Dot product: {d} (we use its size, {a}). Lengths: √({s1}) = {l1} and √({s2}) = {l2}.","sw.ang":"{f} θ = {d} ÷ ({l1} × {l2}) = {q}, so the angle is <b>{t}°</b>.","sw.perp1":"The beam runs along the wall.","sw.perp":"They are at right angles.","sw.par1":"The beam hits the wall straight on.","sw.par":"They are parallel.","sw.try":"Try it: change one of the numbers and watch the gold angle θ in the picture change.",
  "name":"3D Lines & Planes (direction ratios, angle between)","fsub":"a line is fixed by its direction ratios, a plane by its normal; the angle comes from the dot product",
  "idea":"Describe a line by direction ratios (a, b, c) and a plane ax + by + cz = d by its normal (a, b, c). The angle between two lines or two planes comes from cos θ = |v₁·v₂| / (|v₁||v₂|). For a line and a plane use sin θ, because the normal is at 90° to the plane.",
  "p.a1":"a₁","p.b1":"b₁","p.c1":"c₁","p.a2":"a₂","p.b2":"b₂","p.c2":"c₂","p.k":"what is compared",
  "ex.roof":"🏠 Angle between two roof faces","ex.laser":"🔦 Laser beam meeting a wall","ex.aircraft":"✈️ Paths of two aircraft","ex.solar":"☀️ Solar panel tilt",
  "k.0":"two lines","k.1":"a line and a plane","k.2":"two planes",
  "v.kind":"compared","v.dc":"direction cosines of v₁","v.spec":"special case",
  "s.none":"neither parallel nor perpendicular","s.zero":"a vector is (0, 0, 0): no direction",
  "s.perp0":"lines are perpendicular (dot = 0)","s.par0":"lines are parallel (ratios equal)",
  "s.perp1":"line is parallel to the plane (θ = 0°)","s.par1":"line is perpendicular to the plane (θ = 90°)",
  "s.perp2":"planes are perpendicular (dot = 0)","s.par2":"planes are parallel (normals equal in ratio)",
  "t1.0":"Directions {v1} and {v2}: dot = {d}, so cos θ = |{d}| / ({n1} × {n2}) = {q} and θ = {th}°.",
  "t1.1":"Line {v1}, plane {e2} with normal {v2}: sin θ = |{d}| / ({n1} × {n2}) = {q}, so the line meets the plane at θ = {th}°.",
  "t1.2":"Planes {e1} and {e2}: the angle between them equals the angle between their normals: cos θ = {q}, θ = {th}°.",
  "t1.z":"One vector is (0, 0, 0): it has no direction, so no angle can be found. Move a slider away from zero.",
  "t2.0":"Only the ratios matter: (2, 2, 1) and (4, 4, 2) are the same direction. Perpendicular lines have a₁a₂ + b₁b₂ + c₁c₂ = 0 (now {d}).",
  "t2.1":"Why sine? The normal makes 90° − θ with the line, and cos(90° − θ) = sin θ. If the dot is 0 (now {d}) the line runs parallel to the plane.",
  "t2.2":"Two planes meet at the same angle as their normals (or 180° minus it); we take the acute one with |…|. Dot = {d}.",
  "t3.roof":"Ask: the formula gives the acute angle {th}°. What angle does a carpenter cut at the ridge between the two roof faces?",
  "t3.laser":"Ask: when does the beam hit the wall head-on (θ = 90°)? What must the direction ratios be then?",
  "t3.aircraft":"Ask: do two paths at {th}° have to meet? (In 3D, lines can be skew: neither parallel nor crossing.)",
  "t3.solar":"Ask: the panel is tilted {th}° from the ground. Why do panels in places far from the equator tilt more?",
  "t4.roof":"Builders use the angle between roof planes to cut the ridge beam and the tiles so the faces meet cleanly.",
  "t4.laser":"Laser levels and scanners measure the angle a beam makes with a wall to find distances and check walls are flat.",
  "t4.aircraft":"Air traffic control tracks each aircraft's direction in 3D; the angle between paths tells how quickly they close in.",
  "t4.solar":"A good rule of thumb: tilt a fixed panel by about the place's latitude so the sun's rays meet it nearly head-on.",
  "q1.0":"On the board: find the angle between the lines with direction ratios {v1} and {v2}.",
  "q1.1":"On the board: find the angle between the line with direction ratios {v1} and the plane {e2}.",
  "q1.2":"On the board: find the angle between the planes {e1} and {e2}.",
  "q2":"Find the angle between the lines with direction ratios {v1} and {v2}.",
  "q3":"Find the angle between the planes {e1} and {e2}.",
  "q4":"Find the angle between the line with direction ratios {v} and the plane {e}.",
  "c.roof":"two roof faces","c.laser":"beam and wall","c.aircraft":"two flight paths","c.solar":"panel and ground",
  "p.px":"point P: x","p.py":"point P: y","p.pz":"point P: z",
  "p.dd":"d (plane n·r = d)","k.3":"shortest distance between two lines","k.4":"distance of a point from a plane",
  "v.cart":"L₂ in Cartesian form","v.sd":"shortest distance","v.rel":"the two lines",
  "v.nf":"normal form","v.ic":"intercept form","v.pd":"distance d(P, Π)",
  "v.foot":"foot of the perpendicular","c.sd":"skew lines: shortest distance","c.pd":"distance from a plane",
  "c.skew":"skew: not coplanar","c.meet":"coplanar: they intersect","c.par":"parallel (coplanar)",
  "c.on":"P lies on the plane","c.off":"P is off the plane","c.copy":"coplanar",
  "c.copn":"not coplanar","m3.t1":"Vector form r = a + λb: L₁ is {L1} and L₂ is {L2}. Cartesian form of L₂: {c2}.","m3.t2":"Shortest distance = |(a₂ − a₁)·(d₁ × d₂)| / |d₁ × d₂| = |{s}| / {nn} = {sd}. The gold segment is perpendicular to both lines.",
  "m3.t2p":"Parallel lines: d = |(a₂ − a₁) × d| / |d| = {sd}. They lie in one plane, so they are coplanar.","m3.t3":"Coplanarity test: the lines lie in one plane exactly when (a₂ − a₁)·(d₁ × d₂) = 0. Now it is {s}: {st}.","m3.t4":"Skew lines exist only in 3D: they are neither parallel nor meeting. Ask: two straight pipes cross a room at different heights. How would you find the gap between them?",
  "m4.t1":"Distance from P{P} to {e}: |a x₁ + b y₁ + c z₁ − d| / √(a² + b² + c²) = |{num}| / {n2} = {pd}.","m4.t2":"Normal form: {nf}. Here n̂ is the unit normal and the number on the right is the plane's distance from the origin.","m4.t3":"Intercept form: {ic}. The plane cuts the x, y and z axes at those numbers.",
  "m4.t3n":"This plane has no intercept form: it passes through the origin or runs parallel to an axis.","m4.t4":"Point-normal form: n · (r − r₀) = 0 is the plane through r₀ = {r0} with normal n = {n}.","q1.3":"On the board: L₁: r = λ{v1} and L₂: r = {P} + μ{v2}. Find the shortest distance between them.",
  "q2.3":"Find the vector and Cartesian equations of the line through {a} parallel to {d}.","s2.3":"vector form: r = a + λb","q3.3":"Find the shortest distance between the lines {l1} and {l2}.",
  "q4.3":"Are the lines {l1} and {l2} coplanar?","q1.4":"On the board: find the distance of the point {P} from the plane {e}.","q2.4":"Write the plane {e} in normal form and find its distance from the origin.",
  "q3.4":"Find the intercepts that the plane {e} cuts on the axes.","s3.4":"intercept form: x/a + y/b + z/c = 1","q4.4":"Find the plane through {P} perpendicular to the vector {n}."
 },
 es:{
   "sw.q.roof":"Dos caras de un tejado se juntan en la cumbrera.","sw.q.laser":"Un rayo láser choca con una pared plana.","sw.q.aircraft":"Dos aviones vuelan en trayectorias rectas en el espacio 3D.","sw.q.solar":"Un panel solar está inclinado sobre el suelo plano.","sw.dir3":"En 3D, una dirección son tres números (a lo ancho, a lo largo, hacia arriba).","sw.sk.idea":"Dos rectas en 3D pueden cortarse, ir paralelas o no tocarse nunca (<b>se cruzan</b>, como una carretera bajo un puente).","sw.sk.zero":"Una dirección es todo ceros, así que no hay recta.","sw.sk.gap":"La recta 1 pasa por el origen con dirección {v1}; la recta 2 pasa por {P} con dirección {v2}. Su separación mínima es <b>{d}</b>: {rel}.","sw.sk.try":"Pruébalo: cambia la dirección de la recta 2 y mira cómo cambia el hueco dorado entre las rectas.","sw.pl.idea":"Un <b>plano</b> queda fijado por la flecha que sale recta de él (su <b>normal</b>, {v2}) y un número ({dd}).","sw.pl.zero":"La normal es todo ceros, así que no hay plano.","sw.pl.dist":"El punto {P} está a <b>{d}</b> del plano, medido recto a lo largo de la normal.","sw.pl.on":"Está en el plano.","sw.pl.try":"Pruébalo: cambia el punto y mira cómo cambia la distancia dorada.","sw.dot":"Para hallar el ángulo, multiplica los números que se corresponden y suma (el <b>producto escalar</b>), y luego divide entre las dos longitudes.","sw.dot.1":"Un plano queda fijado por su normal (la flecha que sale recta de él), así que aquí usamos seno en lugar de coseno.","sw.dot.2":"Cada plano se describe con su normal (la flecha que sale recta de él).","sw.zero":"Un grupo de números es todo ceros, así que no hay dirección ni ángulo.","sw.dp":"Producto escalar: {d}. Longitudes: √({s1}) = {l1} y √({s2}) = {l2}.","sw.dpn":"Producto escalar: {d} (usamos su tamaño, {a}). Longitudes: √({s1}) = {l1} y √({s2}) = {l2}.","sw.ang":"{f} θ = {d} ÷ ({l1} × {l2}) = {q}, así que el ángulo es <b>{t}°</b>.","sw.perp1":"El rayo va a lo largo de la pared.","sw.perp":"Forman un ángulo recto.","sw.par1":"El rayo choca de frente con la pared.","sw.par":"Son paralelos.","sw.try":"Pruébalo: cambia uno de los números y mira cómo cambia el ángulo dorado θ del dibujo.",
  "name":"Rectas y planos en 3D (números directores, ángulo entre)","fsub":"una recta queda fijada por sus números directores, un plano por su normal; el ángulo sale del producto escalar",
  "idea":"Describe una recta por sus números directores (a, b, c) y un plano ax + by + cz = d por su normal (a, b, c). El ángulo entre dos rectas o dos planos sale de cos θ = |v₁·v₂| / (|v₁||v₂|). Para una recta y un plano usa sen θ, porque la normal forma 90° con el plano.",
  "p.a1":"a₁","p.b1":"b₁","p.c1":"c₁","p.a2":"a₂","p.b2":"b₂","p.c2":"c₂","p.k":"qué se compara",
  "ex.roof":"🏠 Ángulo entre dos caras del tejado","ex.laser":"🔦 Rayo láser que llega a una pared","ex.aircraft":"✈️ Rutas de dos aviones","ex.solar":"☀️ Inclinación de un panel solar",
  "k.0":"dos rectas","k.1":"una recta y un plano","k.2":"dos planos",
  "v.kind":"se compara","v.dc":"cosenos directores de v₁","v.spec":"caso especial",
  "s.none":"ni paralelos ni perpendiculares","s.zero":"un vector es (0, 0, 0): sin dirección",
  "s.perp0":"rectas perpendiculares (producto = 0)","s.par0":"rectas paralelas (razones iguales)",
  "s.perp1":"recta paralela al plano (θ = 0°)","s.par1":"recta perpendicular al plano (θ = 90°)",
  "s.perp2":"planos perpendiculares (producto = 0)","s.par2":"planos paralelos (normales proporcionales)",
  "t1.0":"Direcciones {v1} y {v2}: producto = {d}, así que cos θ = |{d}| / ({n1} × {n2}) = {q} y θ = {th}°.",
  "t1.1":"Recta {v1}, plano {e2} con normal {v2}: sen θ = |{d}| / ({n1} × {n2}) = {q}, así que la recta corta al plano con θ = {th}°.",
  "t1.2":"Planos {e1} y {e2}: el ángulo entre ellos es el de sus normales: cos θ = {q}, θ = {th}°.",
  "t1.z":"Un vector es (0, 0, 0): no tiene dirección, así que no hay ángulo. Aleja un deslizador de cero.",
  "t2.0":"Solo importan las razones: (2, 2, 1) y (4, 4, 2) son la misma dirección. Las rectas perpendiculares cumplen a₁a₂ + b₁b₂ + c₁c₂ = 0 (ahora {d}).",
  "t2.1":"¿Por qué seno? La normal forma 90° − θ con la recta, y cos(90° − θ) = sen θ. Si el producto es 0 (ahora {d}) la recta es paralela al plano.",
  "t2.2":"Dos planos se cortan con el mismo ángulo que sus normales (o 180° menos ese); tomamos el agudo con |…|. Producto = {d}.",
  "t3.roof":"Pregunta: la fórmula da el ángulo agudo {th}°. ¿Qué ángulo corta un carpintero en la cumbrera entre las dos caras?",
  "t3.laser":"Pregunta: ¿cuándo llega el rayo de frente a la pared (θ = 90°)? ¿Cómo deben ser entonces los números directores?",
  "t3.aircraft":"Pregunta: ¿dos rutas a {th}° tienen que cruzarse? (En 3D las rectas pueden cruzarse sin cortarse: ni paralelas ni secantes.)",
  "t3.solar":"Pregunta: el panel está inclinado {th}° respecto al suelo. ¿Por qué los paneles lejos del ecuador se inclinan más?",
  "t4.roof":"Los constructores usan el ángulo entre los planos del tejado para cortar la viga de cumbrera y las tejas.",
  "t4.laser":"Los niveles láser y los escáneres miden el ángulo del rayo con la pared para hallar distancias y comprobar que es plana.",
  "t4.aircraft":"El control aéreo sigue la dirección de cada avión en 3D; el ángulo entre rutas indica lo rápido que se acercan.",
  "t4.solar":"Regla práctica: inclina un panel fijo unos grados iguales a la latitud del lugar para que los rayos lleguen casi de frente.",
  "q1.0":"En la pizarra: halla el ángulo entre las rectas de números directores {v1} y {v2}.",
  "q1.1":"En la pizarra: halla el ángulo entre la recta de números directores {v1} y el plano {e2}.",
  "q1.2":"En la pizarra: halla el ángulo entre los planos {e1} y {e2}.",
  "q2":"Halla el ángulo entre las rectas de números directores {v1} y {v2}.",
  "q3":"Halla el ángulo entre los planos {e1} y {e2}.",
  "q4":"Halla el ángulo entre la recta de números directores {v} y el plano {e}.",
  "c.roof":"dos caras del tejado","c.laser":"rayo y pared","c.aircraft":"dos rutas de vuelo","c.solar":"panel y suelo",
  "p.px":"punto P: x","p.py":"punto P: y","p.pz":"punto P: z",
  "p.dd":"d (plano n·r = d)","k.3":"distancia mínima entre dos rectas","k.4":"distancia de un punto a un plano",
  "v.cart":"L₂ en forma cartesiana","v.sd":"distancia mínima","v.rel":"las dos rectas",
  "v.nf":"forma normal","v.ic":"forma de intersecciones","v.pd":"distancia d(P, Π)",
  "v.foot":"pie de la perpendicular","c.sd":"rectas que se cruzan: distancia mínima","c.pd":"distancia a un plano",
  "c.skew":"se cruzan: no coplanares","c.meet":"coplanares: se cortan","c.par":"paralelas (coplanares)",
  "c.on":"P está en el plano","c.off":"P está fuera del plano","c.copy":"coplanares",
  "c.copn":"no coplanares","m3.t1":"Forma vectorial r = a + λb: L₁ es {L1} y L₂ es {L2}. Forma cartesiana de L₂: {c2}.","m3.t2":"Distancia mínima = |(a₂ − a₁)·(d₁ × d₂)| / |d₁ × d₂| = |{s}| / {nn} = {sd}. El segmento dorado es perpendicular a las dos rectas.",
  "m3.t2p":"Rectas paralelas: d = |(a₂ − a₁) × d| / |d| = {sd}. Están en un mismo plano, así que son coplanares.","m3.t3":"Prueba de coplanaridad: las rectas están en un plano justo cuando (a₂ − a₁)·(d₁ × d₂) = 0. Ahora vale {s}: {st}.","m3.t4":"Las rectas que se cruzan solo existen en 3D: ni paralelas ni secantes. Pregunta: dos tubos rectos cruzan un cuarto a distinta altura. ¿Cómo hallarías la separación entre ellos?",
  "m4.t1":"Distancia de P{P} a {e}: |a x₁ + b y₁ + c z₁ − d| / √(a² + b² + c²) = |{num}| / {n2} = {pd}.","m4.t2":"Forma normal: {nf}. n̂ es la normal unitaria y el número de la derecha es la distancia del plano al origen.","m4.t3":"Forma de intersecciones: {ic}. El plano corta los ejes x, y, z en esos números.",
  "m4.t3n":"Este plano no tiene forma de intersecciones: pasa por el origen o es paralelo a un eje.","m4.t4":"Forma punto-normal: n · (r − r₀) = 0 es el plano que pasa por r₀ = {r0} con normal n = {n}.","q1.3":"En la pizarra: L₁: r = λ{v1} y L₂: r = {P} + μ{v2}. Halla la distancia mínima entre ellas.",
  "q2.3":"Halla las ecuaciones vectorial y cartesiana de la recta que pasa por {a} y es paralela a {d}.","s2.3":"forma vectorial: r = a + λb","q3.3":"Halla la distancia mínima entre las rectas {l1} y {l2}.",
  "q4.3":"¿Son coplanares las rectas {l1} y {l2}?","q1.4":"En la pizarra: halla la distancia del punto {P} al plano {e}.","q2.4":"Escribe el plano {e} en forma normal y halla su distancia al origen.",
  "q3.4":"Halla las intersecciones del plano {e} con los ejes.","s3.4":"forma de intersecciones: x/a + y/b + z/c = 1","q4.4":"Halla el plano que pasa por {P} y es perpendicular al vector {n}."
 },
 hi:{
   "sw.q.roof":"छत के दो फलक ऊपर की धार पर मिलते हैं।","sw.q.laser":"एक लेज़र किरण समतल दीवार से टकराती है।","sw.q.aircraft":"दो विमान त्रिविमीय आकाश में सीधे पथों पर उड़ते हैं।","sw.q.solar":"एक सौर पैनल समतल ज़मीन से ऊपर झुका है।","sw.dir3":"त्रिविमीय में एक दिशा तीन संख्याएँ होती है (आर-पार, लंबाई में, ऊपर)।","sw.sk.idea":"त्रिविमीय में दो सीधी रेखाएँ काट सकती हैं, साथ-साथ चल सकती हैं, या एक-दूसरे से पूरी तरह चूक सकती हैं (<b>विषमतलीय</b>, जैसे पुल के नीचे की सड़क)।","sw.sk.zero":"एक दिशा पूरी शून्य है, इसलिए कोई रेखा नहीं।","sw.sk.gap":"रेखा 1 मूल बिंदु से दिशा {v1} में जाती है; रेखा 2 बिंदु {P} से दिशा {v2} में जाती है। उनका न्यूनतम अंतर <b>{d}</b> है: {rel}।","sw.sk.try":"करके देखिए: रेखा 2 की दिशा बदलिए और रेखाओं के बीच सुनहरे अंतर को बदलते देखिए।","sw.pl.idea":"एक सपाट <b>समतल</b> उससे सीधे बाहर निकले तीर (उसका <b>अभिलंब</b>, {v2}) और एक संख्या ({dd}) से तय होता है।","sw.pl.zero":"अभिलंब पूरा शून्य है, इसलिए कोई समतल नहीं।","sw.pl.dist":"बिंदु {P} समतल से <b>{d}</b> दूर है, अभिलंब के साथ सीधा नापा गया।","sw.pl.on":"यह समतल पर स्थित है।","sw.pl.try":"करके देखिए: बिंदु बदलिए और सुनहरी दूरी बदलते देखिए।","sw.dot":"कोण पाने के लिए मेल खाती संख्याओं को गुणा करके जोड़िए (<b>अदिश गुणनफल</b>), फिर दोनों लंबाइयों से भाग दीजिए।","sw.dot.1":"समतल अपने अभिलंब (उससे सीधे बाहर निकला तीर) से तय होता है, इसलिए यहाँ cos की जगह sin लेते हैं।","sw.dot.2":"हर समतल अपने अभिलंब (उससे सीधे बाहर निकला तीर) से बताया जाता है।","sw.zero":"संख्याओं का एक समूह पूरा शून्य है, इसलिए न कोई दिशा है न कोण।","sw.dp":"अदिश गुणनफल: {d}। लंबाइयाँ: √({s1}) = {l1} और √({s2}) = {l2}।","sw.dpn":"अदिश गुणनफल: {d} (हम इसका आकार लेते हैं, {a})। लंबाइयाँ: √({s1}) = {l1} और √({s2}) = {l2}।","sw.ang":"{f} θ = {d} ÷ ({l1} × {l2}) = {q}, इसलिए कोण <b>{t}°</b> है।","sw.perp1":"किरण दीवार के साथ-साथ चलती है।","sw.perp":"वे समकोण पर हैं।","sw.par1":"किरण दीवार से सीधी टकराती है।","sw.par":"वे समांतर हैं।","sw.try":"करके देखिए: कोई एक संख्या बदलिए और चित्र में सुनहरे कोण θ को बदलते देखिए।",
  "name":"त्रिविमीय रेखाएँ और समतल (दिक्-अनुपात, बीच का कोण)","fsub":"रेखा अपने दिक्-अनुपातों से और समतल अपने अभिलंब से तय होता है; कोण अदिश गुणनफल से मिलता है",
  "idea":"रेखा को दिक्-अनुपात (a, b, c) से और समतल ax + by + cz = d को उसके अभिलंब (a, b, c) से लिखिए। दो रेखाओं या दो समतलों के बीच का कोण cos θ = |v₁·v₂| / (|v₁||v₂|) से मिलता है। रेखा और समतल के लिए sin θ लीजिए, क्योंकि अभिलंब समतल से 90° पर है।",
  "p.a1":"a₁","p.b1":"b₁","p.c1":"c₁","p.a2":"a₂","p.b2":"b₂","p.c2":"c₂","p.k":"किनकी तुलना",
  "ex.roof":"🏠 छत के दो फलकों के बीच कोण","ex.laser":"🔦 दीवार से मिलती लेज़र किरण","ex.aircraft":"✈️ दो विमानों के पथ","ex.solar":"☀️ सौर पैनल का झुकाव",
  "k.0":"दो रेखाएँ","k.1":"एक रेखा और एक समतल","k.2":"दो समतल",
  "v.kind":"तुलना","v.dc":"v₁ की दिक्-कोज्याएँ","v.spec":"विशेष स्थिति",
  "s.none":"न समांतर, न लंबवत","s.zero":"एक सदिश (0, 0, 0) है: कोई दिशा नहीं",
  "s.perp0":"रेखाएँ लंबवत हैं (गुणनफल = 0)","s.par0":"रेखाएँ समांतर हैं (अनुपात बराबर)",
  "s.perp1":"रेखा समतल के समांतर है (θ = 0°)","s.par1":"रेखा समतल पर लंब है (θ = 90°)",
  "s.perp2":"समतल परस्पर लंब हैं (गुणनफल = 0)","s.par2":"समतल समांतर हैं (अभिलंब समानुपाती)",
  "t1.0":"दिशाएँ {v1} और {v2}: गुणनफल = {d}, इसलिए cos θ = |{d}| / ({n1} × {n2}) = {q} और θ = {th}°।",
  "t1.1":"रेखा {v1}, समतल {e2} जिसका अभिलंब {v2}: sin θ = |{d}| / ({n1} × {n2}) = {q}, इसलिए रेखा समतल से θ = {th}° पर मिलती है।",
  "t1.2":"समतल {e1} और {e2}: इनके बीच का कोण इनके अभिलंबों के बीच के कोण के बराबर है: cos θ = {q}, θ = {th}°।",
  "t1.z":"एक सदिश (0, 0, 0) है: उसकी कोई दिशा नहीं, इसलिए कोण नहीं निकलता। किसी स्लाइडर को शून्य से हटाइए।",
  "t2.0":"केवल अनुपात मायने रखते हैं: (2, 2, 1) और (4, 4, 2) एक ही दिशा हैं। लंबवत रेखाओं में a₁a₂ + b₁b₂ + c₁c₂ = 0 (अभी {d})।",
  "t2.1":"sin क्यों? अभिलंब रेखा से 90° − θ बनाता है, और cos(90° − θ) = sin θ। यदि गुणनफल 0 हो (अभी {d}) तो रेखा समतल के समांतर है।",
  "t2.2":"दो समतल उसी कोण पर मिलते हैं जिस पर उनके अभिलंब (या 180° में से वह); |…| लेकर हम न्यून कोण लेते हैं। गुणनफल = {d}।",
  "t3.roof":"पूछिए: सूत्र न्यून कोण {th}° देता है। बढ़ई छत के दोनों फलकों के बीच शिखर पर कौन सा कोण काटता है?",
  "t3.laser":"पूछिए: किरण दीवार से सीधी (θ = 90°) कब टकराती है? तब दिक्-अनुपात कैसे होने चाहिए?",
  "t3.aircraft":"पूछिए: क्या {th}° पर चलते दो पथ ज़रूर मिलते हैं? (त्रिविमीय में रेखाएँ विषमतलीय हो सकती हैं: न समांतर, न प्रतिच्छेदी।)",
  "t3.solar":"पूछिए: पैनल ज़मीन से {th}° झुका है। भूमध्य रेखा से दूर के स्थानों में पैनल अधिक क्यों झुकाए जाते हैं?",
  "t4.roof":"निर्माता छत के समतलों के बीच के कोण से शिखर की धरन और टाइलें काटते हैं ताकि फलक ठीक से मिलें।",
  "t4.laser":"लेज़र लेवल और स्कैनर किरण और दीवार के बीच का कोण मापकर दूरी निकालते हैं और दीवार की समतलता जाँचते हैं।",
  "t4.aircraft":"वायु यातायात नियंत्रण हर विमान की त्रिविमीय दिशा पर नज़र रखता है; पथों के बीच का कोण बताता है कि वे कितनी जल्दी पास आते हैं।",
  "t4.solar":"एक सरल नियम: स्थिर पैनल को लगभग उस स्थान के अक्षांश जितना झुकाइए ताकि सूर्य की किरणें लगभग सीधी पड़ें।",
  "q1.0":"बोर्ड पर: दिक्-अनुपात {v1} और {v2} वाली रेखाओं के बीच का कोण ज्ञात कीजिए।",
  "q1.1":"बोर्ड पर: दिक्-अनुपात {v1} वाली रेखा और समतल {e2} के बीच का कोण ज्ञात कीजिए।",
  "q1.2":"बोर्ड पर: समतलों {e1} और {e2} के बीच का कोण ज्ञात कीजिए।",
  "q2":"दिक्-अनुपात {v1} और {v2} वाली रेखाओं के बीच का कोण ज्ञात कीजिए।",
  "q3":"समतलों {e1} और {e2} के बीच का कोण ज्ञात कीजिए।",
  "q4":"दिक्-अनुपात {v} वाली रेखा और समतल {e} के बीच का कोण ज्ञात कीजिए।",
  "c.roof":"छत के दो फलक","c.laser":"किरण और दीवार","c.aircraft":"दो उड़ान पथ","c.solar":"पैनल और ज़मीन",
  "p.px":"बिंदु P: x","p.py":"बिंदु P: y","p.pz":"बिंदु P: z",
  "p.dd":"d (समतल n·r = d)","k.3":"दो रेखाओं के बीच न्यूनतम दूरी","k.4":"बिंदु की समतल से दूरी",
  "v.cart":"L₂ कार्तीय रूप में","v.sd":"न्यूनतम दूरी","v.rel":"दोनों रेखाएँ",
  "v.nf":"अभिलंब रूप","v.ic":"अंतःखंड रूप","v.pd":"दूरी d(P, Π)",
  "v.foot":"लंब का पाद","c.sd":"विषमतलीय रेखाएँ: न्यूनतम दूरी","c.pd":"समतल से दूरी",
  "c.skew":"विषमतलीय: समतलीय नहीं","c.meet":"समतलीय: प्रतिच्छेदी","c.par":"समांतर (समतलीय)",
  "c.on":"P समतल पर है","c.off":"P समतल से बाहर है","c.copy":"समतलीय",
  "c.copn":"समतलीय नहीं","m3.t1":"सदिश रूप r = a + λb: L₁ है {L1} और L₂ है {L2}। L₂ का कार्तीय रूप: {c2}।","m3.t2":"न्यूनतम दूरी = |(a₂ − a₁)·(d₁ × d₂)| / |d₁ × d₂| = |{s}| / {nn} = {sd}। सुनहरा खंड दोनों रेखाओं पर लंब है।",
  "m3.t2p":"समांतर रेखाएँ: d = |(a₂ − a₁) × d| / |d| = {sd}। वे एक ही समतल में हैं, अतः समतलीय हैं।","m3.t3":"समतलीयता की जाँच: रेखाएँ ठीक तब एक समतल में होती हैं जब (a₂ − a₁)·(d₁ × d₂) = 0। अभी यह {s} है: {st}।","m3.t4":"विषमतलीय रेखाएँ केवल 3D में होती हैं: न समांतर, न प्रतिच्छेदी। पूछिए: दो सीधे पाइप कमरे को अलग-अलग ऊँचाई पर पार करते हैं। उनके बीच की दूरी कैसे निकालेंगे?",
  "m4.t1":"P{P} से {e} की दूरी: |a x₁ + b y₁ + c z₁ − d| / √(a² + b² + c²) = |{num}| / {n2} = {pd}।","m4.t2":"अभिलंब रूप: {nf}। यहाँ n̂ इकाई अभिलंब है और दाईं ओर की संख्या मूल बिंदु से समतल की दूरी है।","m4.t3":"अंतःखंड रूप: {ic}। समतल x, y और z अक्षों को इन संख्याओं पर काटता है।",
  "m4.t3n":"इस समतल का अंतःखंड रूप नहीं है: यह मूल बिंदु से जाता है या किसी अक्ष के समांतर है।","m4.t4":"बिंदु-अभिलंब रूप: n · (r − r₀) = 0 वह समतल है जो r₀ = {r0} से जाता है और जिसका अभिलंब n = {n} है।","q1.3":"बोर्ड पर: L₁: r = λ{v1} और L₂: r = {P} + μ{v2}। इनके बीच न्यूनतम दूरी ज्ञात कीजिए।",
  "q2.3":"{a} से जाने वाली और {d} के समांतर रेखा के सदिश और कार्तीय समीकरण ज्ञात कीजिए।","s2.3":"सदिश रूप: r = a + λb","q3.3":"रेखाओं {l1} और {l2} के बीच न्यूनतम दूरी ज्ञात कीजिए।",
  "q4.3":"क्या रेखाएँ {l1} और {l2} समतलीय हैं?","q1.4":"बोर्ड पर: बिंदु {P} की समतल {e} से दूरी ज्ञात कीजिए।","q2.4":"समतल {e} को अभिलंब रूप में लिखिए और मूल बिंदु से इसकी दूरी ज्ञात कीजिए।",
  "q3.4":"समतल {e} द्वारा अक्षों पर काटे गए अंतःखंड ज्ञात कीजिए।","s3.4":"अंतःखंड रूप: x/a + y/b + z/c = 1","q4.4":"{P} से जाने वाला और सदिश {n} पर लंब समतल ज्ञात कीजिए।"
 },
 te:{
   "sw.q.roof":"పైకప్పు రెండు ముఖాలు పై శిఖరం వద్ద కలుస్తాయి.","sw.q.laser":"ఒక లేజర్ కిరణం చదునైన గోడను తాకుతుంది.","sw.q.aircraft":"రెండు విమానాలు త్రిమితీయ ఆకాశంలో సరళ మార్గాల్లో ఎగురుతాయి.","sw.q.solar":"ఒక సౌర ఫలకం చదునైన నేల నుండి పైకి వంచబడింది.","sw.dir3":"త్రిమితీయంలో ఒక దిశ మూడు సంఖ్యలు (అడ్డంగా, పొడవుగా, పైకి).","sw.sk.idea":"త్రిమితీయంలో రెండు సరళ రేఖలు ఖండించుకోవచ్చు, పక్కపక్కనే సాగవచ్చు, లేదా ఒకదానినొకటి పూర్తిగా తప్పిపోవచ్చు (<b>అసమతలీయం</b>, వంతెన కింద రోడ్డులా).","sw.sk.zero":"ఒక దిశ అంతా సున్నాలు, కాబట్టి రేఖ లేదు.","sw.sk.gap":"రేఖ 1 మూలబిందువు గుండా {v1} దిశలో వెళ్తుంది; రేఖ 2 బిందువు {P} గుండా {v2} దిశలో వెళ్తుంది. వాటి కనిష్ఠ ఎడం <b>{d}</b>: {rel}.","sw.sk.try":"ప్రయత్నించండి: రేఖ 2 దిశ మార్చి, రేఖల మధ్య బంగారు ఎడం మారడం చూడండి.","sw.pl.idea":"చదునైన <b>తలం</b> దాని నుండి నేరుగా బయటకు వచ్చే బాణం (దాని <b>అభిలంబం</b>, {v2}), ఒక సంఖ్య ({dd}) తో నిర్ణయమవుతుంది.","sw.pl.zero":"అభిలంబం అంతా సున్నాలు, కాబట్టి తలం లేదు.","sw.pl.dist":"బిందువు {P} తలం నుండి <b>{d}</b> దూరంలో ఉంది, అభిలంబం వెంట నేరుగా కొలిచినది.","sw.pl.on":"ఇది తలంపై ఉంది.","sw.pl.try":"ప్రయత్నించండి: బిందువును మార్చి, బంగారు దూరం మారడం చూడండి.","sw.dot":"కోణం కనుక్కోవడానికి సరిపోలే సంఖ్యలను గుణించి కూడండి (<b>అదిశ లబ్ధం</b>), తర్వాత రెండు పొడవులతో భాగించండి.","sw.dot.1":"తలం దాని అభిలంబం (దాని నుండి నేరుగా బయటకు వచ్చే బాణం) తో నిర్ణయమవుతుంది, కాబట్టి ఇక్కడ cos బదులు sin వాడతాం.","sw.dot.2":"ప్రతి తలాన్ని దాని అభిలంబం (దాని నుండి నేరుగా బయటకు వచ్చే బాణం) తో వర్ణిస్తాం.","sw.zero":"ఒక సంఖ్యల సమూహం అంతా సున్నాలు, కాబట్టి దిశ లేదు, కోణం లేదు.","sw.dp":"అదిశ లబ్ధం: {d}. పొడవులు: √({s1}) = {l1}, √({s2}) = {l2}.","sw.dpn":"అదిశ లబ్ధం: {d} (దాని పరిమాణం {a} వాడతాం). పొడవులు: √({s1}) = {l1}, √({s2}) = {l2}.","sw.ang":"{f} θ = {d} ÷ ({l1} × {l2}) = {q}, కాబట్టి కోణం <b>{t}°</b>.","sw.perp1":"కిరణం గోడ వెంట సాగుతుంది.","sw.perp":"అవి లంబకోణంలో ఉన్నాయి.","sw.par1":"కిరణం గోడను నేరుగా తాకుతుంది.","sw.par":"అవి సమాంతరం.","sw.try":"ప్రయత్నించండి: ఒక సంఖ్యను మార్చి, చిత్రంలో బంగారు కోణం θ మారడం చూడండి.",
  "name":"త్రిమితీయ రేఖలు, తలాలు (దిక్ నిష్పత్తులు, మధ్య కోణం)","fsub":"రేఖ దాని దిక్ నిష్పత్తులతో, తలం దాని అభిలంబంతో నిర్ణయమవుతుంది; కోణం అదిశ లబ్ధం నుండి వస్తుంది",
  "idea":"రేఖను దిక్ నిష్పత్తులు (a, b, c) తో, తలం ax + by + cz = d ని దాని అభిలంబం (a, b, c) తో వర్ణించండి. రెండు రేఖలు లేదా రెండు తలాల మధ్య కోణం cos θ = |v₁·v₂| / (|v₁||v₂|) నుండి వస్తుంది. రేఖ, తలానికి sin θ వాడండి, ఎందుకంటే అభిలంబం తలానికి 90° వద్ద ఉంటుంది.",
  "p.a1":"a₁","p.b1":"b₁","p.c1":"c₁","p.a2":"a₂","p.b2":"b₂","p.c2":"c₂","p.k":"దేనిని పోల్చాలి",
  "ex.roof":"🏠 పైకప్పు రెండు ముఖాల మధ్య కోణం","ex.laser":"🔦 గోడను తాకే లేజర్ కిరణం","ex.aircraft":"✈️ రెండు విమానాల మార్గాలు","ex.solar":"☀️ సౌర ఫలకం వాలు",
  "k.0":"రెండు రేఖలు","k.1":"ఒక రేఖ, ఒక తలం","k.2":"రెండు తలాలు",
  "v.kind":"పోలిక","v.dc":"v₁ దిక్ కొసైన్లు","v.spec":"ప్రత్యేక సందర్భం",
  "s.none":"సమాంతరం కాదు, లంబం కాదు","s.zero":"ఒక సదిశ (0, 0, 0): దిశ లేదు",
  "s.perp0":"రేఖలు లంబం (లబ్ధం = 0)","s.par0":"రేఖలు సమాంతరం (నిష్పత్తులు సమానం)",
  "s.perp1":"రేఖ తలానికి సమాంతరం (θ = 0°)","s.par1":"రేఖ తలానికి లంబం (θ = 90°)",
  "s.perp2":"తలాలు లంబం (లబ్ధం = 0)","s.par2":"తలాలు సమాంతరం (అభిలంబాలు అనుపాతం)",
  "t1.0":"దిశలు {v1}, {v2}: లబ్ధం = {d}, కాబట్టి cos θ = |{d}| / ({n1} × {n2}) = {q}, θ = {th}°.",
  "t1.1":"రేఖ {v1}, అభిలంబం {v2} గల తలం {e2}: sin θ = |{d}| / ({n1} × {n2}) = {q}, కాబట్టి రేఖ తలాన్ని θ = {th}° వద్ద కలుస్తుంది.",
  "t1.2":"తలాలు {e1}, {e2}: వాటి మధ్య కోణం వాటి అభిలంబాల మధ్య కోణానికి సమానం: cos θ = {q}, θ = {th}°.",
  "t1.z":"ఒక సదిశ (0, 0, 0): దానికి దిశ లేదు, కాబట్టి కోణం రాదు. ఒక స్లైడర్‌ను సున్నా నుండి జరపండి.",
  "t2.0":"నిష్పత్తులే ముఖ్యం: (2, 2, 1), (4, 4, 2) ఒకే దిశ. లంబ రేఖలకు a₁a₂ + b₁b₂ + c₁c₂ = 0 (ఇప్పుడు {d}).",
  "t2.1":"sin ఎందుకు? అభిలంబం రేఖతో 90° − θ చేస్తుంది, cos(90° − θ) = sin θ. లబ్ధం 0 అయితే (ఇప్పుడు {d}) రేఖ తలానికి సమాంతరం.",
  "t2.2":"రెండు తలాలు వాటి అభిలంబాల కోణం వద్దే (లేదా 180° నుండి అది తీసివేసి) కలుస్తాయి; |…| తో అల్పకోణం తీసుకుంటాం. లబ్ధం = {d}.",
  "t3.roof":"అడగండి: సూత్రం అల్పకోణం {th}° ఇస్తుంది. వడ్రంగి పైకప్పు రెండు ముఖాల మధ్య శిఖరం వద్ద ఏ కోణం కోస్తాడు?",
  "t3.laser":"అడగండి: కిరణం గోడను ఎదురుగా (θ = 90°) ఎప్పుడు తాకుతుంది? అప్పుడు దిక్ నిష్పత్తులు ఎలా ఉండాలి?",
  "t3.aircraft":"అడగండి: {th}° వద్ద ఉన్న రెండు మార్గాలు తప్పక కలుస్తాయా? (త్రిమితీయంలో రేఖలు అసమతలీయాలు కావచ్చు: సమాంతరం కాదు, ఖండించవు.)",
  "t3.solar":"అడగండి: ఫలకం నేల నుండి {th}° వాలి ఉంది. భూమధ్యరేఖకు దూరంగా ఉన్న చోట్ల ఫలకాలు ఎక్కువ ఎందుకు వాలుతాయి?",
  "t4.roof":"నిర్మాణదారులు పైకప్పు తలాల మధ్య కోణంతో శిఖర దూలం, పెంకులను కోస్తారు, అప్పుడు ముఖాలు చక్కగా కలుస్తాయి.",
  "t4.laser":"లేజర్ లెవెల్‌లు, స్కానర్‌లు కిరణం గోడతో చేసే కోణాన్ని కొలిచి దూరాలు కనుగొంటాయి, గోడ చదునుగా ఉందో చూస్తాయి.",
  "t4.aircraft":"వాయు రద్దీ నియంత్రణ ప్రతి విమానం త్రిమితీయ దిశను గమనిస్తుంది; మార్గాల మధ్య కోణం అవి ఎంత త్వరగా దగ్గరవుతాయో చెబుతుంది.",
  "t4.solar":"సులభ నియమం: స్థిర ఫలకాన్ని ఆ ప్రదేశ అక్షాంశం అంత వాల్చండి, అప్పుడు సూర్య కిరణాలు దాదాపు ఎదురుగా పడతాయి.",
  "q1.0":"బోర్డుపై: దిక్ నిష్పత్తులు {v1}, {v2} గల రేఖల మధ్య కోణం కనుగొనండి.",
  "q1.1":"బోర్డుపై: దిక్ నిష్పత్తులు {v1} గల రేఖ, తలం {e2} మధ్య కోణం కనుగొనండి.",
  "q1.2":"బోర్డుపై: తలాలు {e1}, {e2} మధ్య కోణం కనుగొనండి.",
  "q2":"దిక్ నిష్పత్తులు {v1}, {v2} గల రేఖల మధ్య కోణం కనుగొనండి.",
  "q3":"తలాలు {e1}, {e2} మధ్య కోణం కనుగొనండి.",
  "q4":"దిక్ నిష్పత్తులు {v} గల రేఖ, తలం {e} మధ్య కోణం కనుగొనండి.",
  "c.roof":"పైకప్పు రెండు ముఖాలు","c.laser":"కిరణం, గోడ","c.aircraft":"రెండు విమాన మార్గాలు","c.solar":"ఫలకం, నేల",
  "p.px":"బిందువు P: x","p.py":"బిందువు P: y","p.pz":"బిందువు P: z",
  "p.dd":"d (తలం n·r = d)","k.3":"రెండు రేఖల మధ్య కనిష్ఠ దూరం","k.4":"బిందువు నుండి తలానికి దూరం",
  "v.cart":"కార్టీసియన్ రూపంలో L₂","v.sd":"కనిష్ఠ దూరం","v.rel":"రెండు రేఖలు",
  "v.nf":"అభిలంబ రూపం","v.ic":"అంతఃఖండ రూపం","v.pd":"దూరం d(P, Π)",
  "v.foot":"లంబ పాదం","c.sd":"అసమతలీయ రేఖలు: కనిష్ఠ దూరం","c.pd":"తలం నుండి దూరం",
  "c.skew":"అసమతలీయం: ఒకే తలంలో లేవు","c.meet":"సమతలీయం: ఖండించుకుంటాయి","c.par":"సమాంతరం (సమతలీయం)",
  "c.on":"P తలంపై ఉంది","c.off":"P తలం బయట ఉంది","c.copy":"సమతలీయం",
  "c.copn":"సమతలీయం కాదు","m3.t1":"సదిశ రూపం r = a + λb: L₁ = {L1}, L₂ = {L2}. L₂ కార్టీసియన్ రూపం: {c2}.","m3.t2":"కనిష్ఠ దూరం = |(a₂ − a₁)·(d₁ × d₂)| / |d₁ × d₂| = |{s}| / {nn} = {sd}. బంగారు రంగు ఖండం రెండు రేఖలకూ లంబంగా ఉంటుంది.",
  "m3.t2p":"సమాంతర రేఖలు: d = |(a₂ − a₁) × d| / |d| = {sd}. అవి ఒకే తలంలో ఉంటాయి, కాబట్టి సమతలీయం.","m3.t3":"సమతలీయత పరీక్ష: (a₂ − a₁)·(d₁ × d₂) = 0 అయినప్పుడే రేఖలు ఒకే తలంలో ఉంటాయి. ఇప్పుడు అది {s}: {st}.","m3.t4":"అసమతలీయ రేఖలు 3D లోనే ఉంటాయి: సమాంతరం కావు, ఖండించుకోవు. అడగండి: రెండు తిన్నని పైపులు గదిని వేర్వేరు ఎత్తుల్లో దాటుతాయి. వాటి మధ్య ఖాళీ ఎలా కనుగొంటారు?",
  "m4.t1":"P{P} నుండి {e} కి దూరం: |a x₁ + b y₁ + c z₁ − d| / √(a² + b² + c²) = |{num}| / {n2} = {pd}.","m4.t2":"అభిలంబ రూపం: {nf}. ఇక్కడ n̂ ఏకాంక అభిలంబం, కుడివైపు సంఖ్య మూలబిందువు నుండి తలం దూరం.","m4.t3":"అంతఃఖండ రూపం: {ic}. తలం x, y, z అక్షాలను ఆ సంఖ్యల వద్ద ఖండిస్తుంది.",
  "m4.t3n":"ఈ తలానికి అంతఃఖండ రూపం లేదు: ఇది మూలబిందువు గుండా వెళ్తుంది లేదా ఒక అక్షానికి సమాంతరం.","m4.t4":"బిందు-అభిలంబ రూపం: n · (r − r₀) = 0 అనేది r₀ = {r0} గుండా వెళ్లే, అభిలంబం n = {n} గల తలం.","q1.3":"బోర్డుపై: L₁: r = λ{v1}, L₂: r = {P} + μ{v2}. వాటి మధ్య కనిష్ఠ దూరం కనుగొనండి.",
  "q2.3":"{a} గుండా వెళ్తూ {d} కి సమాంతరంగా ఉన్న రేఖ సదిశ, కార్టీసియన్ సమీకరణాలు కనుగొనండి.","s2.3":"సదిశ రూపం: r = a + λb","q3.3":"రేఖలు {l1}, {l2} మధ్య కనిష్ఠ దూరం కనుగొనండి.",
  "q4.3":"రేఖలు {l1}, {l2} సమతలీయాలా?","q1.4":"బోర్డుపై: బిందువు {P} నుండి తలం {e} కి దూరం కనుగొనండి.","q2.4":"తలం {e} ను అభిలంబ రూపంలో రాసి మూలబిందువు నుండి దాని దూరం కనుగొనండి.",
  "q3.4":"తలం {e} అక్షాలపై చేసే అంతఃఖండాలు కనుగొనండి.","s3.4":"అంతఃఖండ రూపం: x/a + y/b + z/c = 1","q4.4":"{P} గుండా వెళ్తూ సదిశ {n} కి లంబంగా ఉన్న తలం కనుగొనండి."
 },
 ta:{
   "sw.q.roof":"கூரையின் இரு முகங்கள் மேல் முகட்டில் சந்திக்கின்றன.","sw.q.laser":"ஒரு லேசர் கதிர் தட்டையான சுவரைத் தாக்குகிறது.","sw.q.aircraft":"இரண்டு விமானங்கள் முப்பரிமாண வெளியில் நேர்ப் பாதைகளில் பறக்கின்றன.","sw.q.solar":"ஒரு சூரியத் தகடு தட்டையான தரையிலிருந்து மேலே சாய்க்கப்பட்டுள்ளது.","sw.dir3":"முப்பரிமாணத்தில் ஒரு திசை என்பது மூன்று எண்கள் (குறுக்கே, நீளவாக்கில், மேலே).","sw.sk.idea":"முப்பரிமாணத்தில் இரு நேர்கோடுகள் வெட்டலாம், அருகருகே செல்லலாம், அல்லது ஒன்றையொன்று முழுவதும் தவறவிடலாம் (<b>ஒரு தளத்தில் இல்லாதவை</b>, பாலத்தின் கீழுள்ள சாலை போல).","sw.sk.zero":"ஒரு திசை முழுவதும் பூஜ்ஜியங்கள், எனவே கோடு இல்லை.","sw.sk.gap":"கோடு 1 ஆதிப்புள்ளி வழியே {v1} திசையில் செல்கிறது; கோடு 2 புள்ளி {P} வழியே {v2} திசையில் செல்கிறது. அவற்றின் மீச்சிறு இடைவெளி <b>{d}</b>: {rel}.","sw.sk.try":"செய்து பாருங்கள்: கோடு 2-இன் திசையை மாற்றி, கோடுகளுக்கு இடையேயான தங்க இடைவெளி மாறுவதைப் பாருங்கள்.","sw.pl.idea":"தட்டையான <b>தளம்</b> அதிலிருந்து நேராக வெளியே நீட்டும் அம்பு (அதன் <b>செங்குத்துக்கோடு</b>, {v2}) மற்றும் ஓர் எண் ({dd}) மூலம் அமைகிறது.","sw.pl.zero":"செங்குத்துக்கோடு முழுவதும் பூஜ்ஜியங்கள், எனவே தளம் இல்லை.","sw.pl.dist":"புள்ளி {P} தளத்திலிருந்து <b>{d}</b> தொலைவில் உள்ளது, செங்குத்துக்கோட்டின் வழியே நேராக அளந்தது.","sw.pl.on":"இது தளத்தின் மீது உள்ளது.","sw.pl.try":"செய்து பாருங்கள்: புள்ளியை மாற்றி, தங்கத் தொலைவு மாறுவதைப் பாருங்கள்.","sw.dot":"கோணத்தைக் காண, பொருந்தும் எண்களைப் பெருக்கிக் கூட்டுங்கள் (<b>புள்ளிப் பெருக்கம்</b>), பிறகு இரு நீளங்களால் வகுங்கள்.","sw.dot.1":"தளம் அதன் செங்குத்துக்கோட்டால் (அதிலிருந்து நேராக வெளியே நீட்டும் அம்பு) அமைகிறது, எனவே இங்கே cos-க்குப் பதில் sin பயன்படுத்துகிறோம்.","sw.dot.2":"ஒவ்வொரு தளமும் அதன் செங்குத்துக்கோட்டால் (அதிலிருந்து நேராக வெளியே நீட்டும் அம்பு) விவரிக்கப்படுகிறது.","sw.zero":"ஒரு எண் தொகுதி முழுவதும் பூஜ்ஜியங்கள், எனவே திசையும் இல்லை, கோணமும் இல்லை.","sw.dp":"புள்ளிப் பெருக்கம்: {d}. நீளங்கள்: √({s1}) = {l1}, √({s2}) = {l2}.","sw.dpn":"புள்ளிப் பெருக்கம்: {d} (அதன் அளவான {a} பயன்படுத்துகிறோம்). நீளங்கள்: √({s1}) = {l1}, √({s2}) = {l2}.","sw.ang":"{f} θ = {d} ÷ ({l1} × {l2}) = {q}, எனவே கோணம் <b>{t}°</b>.","sw.perp1":"கதிர் சுவரை ஒட்டியே செல்கிறது.","sw.perp":"அவை செங்கோணத்தில் உள்ளன.","sw.par1":"கதிர் சுவரை நேராகத் தாக்குகிறது.","sw.par":"அவை இணையானவை.","sw.try":"செய்து பாருங்கள்: ஓர் எண்ணை மாற்றி, படத்தில் தங்கக் கோணம் θ மாறுவதைப் பாருங்கள்.",
  "name":"முப்பரிமாணக் கோடுகளும் தளங்களும் (திசை விகிதங்கள், இடைக்கோணம்)","fsub":"கோடு அதன் திசை விகிதங்களால், தளம் அதன் செங்கோட்டால் நிர்ணயிக்கப்படுகிறது; கோணம் புள்ளிப் பெருக்கலில் இருந்து வருகிறது",
  "idea":"கோட்டைத் திசை விகிதங்கள் (a, b, c) மூலமும், தளம் ax + by + cz = d ஐ அதன் செங்கோடு (a, b, c) மூலமும் விவரியுங்கள். இரு கோடுகள் அல்லது இரு தளங்களுக்கு இடையேயான கோணம் cos θ = |v₁·v₂| / (|v₁||v₂|). கோடு மற்றும் தளத்திற்கு sin θ, ஏனெனில் செங்கோடு தளத்திற்கு 90°-இல் உள்ளது.",
  "p.a1":"a₁","p.b1":"b₁","p.c1":"c₁","p.a2":"a₂","p.b2":"b₂","p.c2":"c₂","p.k":"எவை ஒப்பிடப்படுகின்றன",
  "ex.roof":"🏠 கூரையின் இரு முகங்களுக்கு இடையே கோணம்","ex.laser":"🔦 சுவரைச் சந்திக்கும் லேசர் கதிர்","ex.aircraft":"✈️ இரு விமானங்களின் பாதைகள்","ex.solar":"☀️ சூரியத் தகட்டின் சாய்வு",
  "k.0":"இரு கோடுகள்","k.1":"ஒரு கோடும் ஒரு தளமும்","k.2":"இரு தளங்கள்",
  "v.kind":"ஒப்பீடு","v.dc":"v₁-இன் திசைக் கொசைன்கள்","v.spec":"சிறப்பு நிலை",
  "s.none":"இணையும் அல்ல, செங்குத்தும் அல்ல","s.zero":"ஒரு வெக்டர் (0, 0, 0): திசை இல்லை",
  "s.perp0":"கோடுகள் செங்குத்து (பெருக்கல் = 0)","s.par0":"கோடுகள் இணை (விகிதங்கள் சமம்)",
  "s.perp1":"கோடு தளத்திற்கு இணை (θ = 0°)","s.par1":"கோடு தளத்திற்குச் செங்குத்து (θ = 90°)",
  "s.perp2":"தளங்கள் செங்குத்து (பெருக்கல் = 0)","s.par2":"தளங்கள் இணை (செங்கோடுகள் விகிதசமம்)",
  "t1.0":"திசைகள் {v1}, {v2}: பெருக்கல் = {d}, எனவே cos θ = |{d}| / ({n1} × {n2}) = {q}, θ = {th}°.",
  "t1.1":"கோடு {v1}, செங்கோடு {v2} உள்ள தளம் {e2}: sin θ = |{d}| / ({n1} × {n2}) = {q}, எனவே கோடு தளத்தை θ = {th}°-இல் சந்திக்கிறது.",
  "t1.2":"தளங்கள் {e1}, {e2}: அவற்றுக்கு இடையேயான கோணம் அவற்றின் செங்கோடுகளுக்கு இடையேயான கோணமே: cos θ = {q}, θ = {th}°.",
  "t1.z":"ஒரு வெக்டர் (0, 0, 0): அதற்குத் திசை இல்லை, எனவே கோணம் காண முடியாது. ஒரு நகர்த்தியைப் பூஜ்யத்திலிருந்து நகர்த்துங்கள்.",
  "t2.0":"விகிதங்கள் மட்டுமே முக்கியம்: (2, 2, 1), (4, 4, 2) ஒரே திசை. செங்குத்துக் கோடுகளுக்கு a₁a₂ + b₁b₂ + c₁c₂ = 0 (இப்போது {d}).",
  "t2.1":"ஏன் sin? செங்கோடு கோட்டுடன் 90° − θ அமைக்கிறது, cos(90° − θ) = sin θ. பெருக்கல் 0 எனில் (இப்போது {d}) கோடு தளத்திற்கு இணை.",
  "t2.2":"இரு தளங்கள் அவற்றின் செங்கோடுகளின் கோணத்திலேயே (அல்லது 180° கழித்து) சந்திக்கின்றன; |…| கொண்டு குறுங்கோணம் எடுக்கிறோம். பெருக்கல் = {d}.",
  "t3.roof":"கேளுங்கள்: சூத்திரம் குறுங்கோணம் {th}° தருகிறது. தச்சர் கூரையின் இரு முகங்களுக்கு இடையே உச்சியில் எந்தக் கோணத்தில் வெட்டுவார்?",
  "t3.laser":"கேளுங்கள்: கதிர் சுவரை நேராக (θ = 90°) எப்போது தாக்கும்? அப்போது திசை விகிதங்கள் எப்படி இருக்க வேண்டும்?",
  "t3.aircraft":"கேளுங்கள்: {th}° இல் உள்ள இரு பாதைகள் கட்டாயம் சந்திக்குமா? (முப்பரிமாணத்தில் கோடுகள் ஒருதளமற்றவையாக இருக்கலாம்: இணையும் அல்ல, வெட்டும் அல்ல.)",
  "t3.solar":"கேளுங்கள்: தகடு தரையிலிருந்து {th}° சாய்ந்துள்ளது. நிலநடுக்கோட்டிலிருந்து தொலைவான இடங்களில் தகடுகள் ஏன் அதிகம் சாய்க்கப்படுகின்றன?",
  "t4.roof":"கட்டுநர்கள் கூரைத் தளங்களுக்கு இடையேயான கோணத்தைக் கொண்டு உச்சி உத்திரத்தையும் ஓடுகளையும் வெட்டுகிறார்கள்.",
  "t4.laser":"லேசர் மட்டக்கருவிகளும் வருடிகளும் கதிர் சுவருடன் அமைக்கும் கோணத்தை அளந்து தூரத்தையும் சுவரின் தட்டைத்தன்மையையும் காண்கின்றன.",
  "t4.aircraft":"வான் போக்குவரத்துக் கட்டுப்பாடு ஒவ்வொரு விமானத்தின் முப்பரிமாணத் திசையைக் கண்காணிக்கிறது; பாதைகளின் இடைக்கோணம் அவை எவ்வளவு வேகமாக நெருங்குகின்றன எனக் காட்டுகிறது.",
  "t4.solar":"எளிய விதி: நிலையான தகட்டை அந்த இடத்தின் அட்சரேகை அளவுக்குச் சாய்த்தால் சூரியக் கதிர்கள் கிட்டத்தட்ட நேராக விழும்.",
  "q1.0":"பலகையில்: திசை விகிதங்கள் {v1}, {v2} உள்ள கோடுகளுக்கு இடையேயான கோணம் காண்க.",
  "q1.1":"பலகையில்: திசை விகிதங்கள் {v1} உள்ள கோட்டிற்கும் தளம் {e2}-க்கும் இடையேயான கோணம் காண்க.",
  "q1.2":"பலகையில்: தளங்கள் {e1}, {e2} இடையேயான கோணம் காண்க.",
  "q2":"திசை விகிதங்கள் {v1}, {v2} உள்ள கோடுகளுக்கு இடையேயான கோணம் காண்க.",
  "q3":"தளங்கள் {e1}, {e2} இடையேயான கோணம் காண்க.",
  "q4":"திசை விகிதங்கள் {v} உள்ள கோட்டிற்கும் தளம் {e}-க்கும் இடையேயான கோணம் காண்க.",
  "c.roof":"கூரையின் இரு முகங்கள்","c.laser":"கதிரும் சுவரும்","c.aircraft":"இரு விமானப் பாதைகள்","c.solar":"தகடும் தரையும்",
  "p.px":"புள்ளி P: x","p.py":"புள்ளி P: y","p.pz":"புள்ளி P: z",
  "p.dd":"d (தளம் n·r = d)","k.3":"இரு கோடுகளுக்கு இடையே மீச்சிறு தொலைவு","k.4":"புள்ளியிலிருந்து தளத்திற்கான தொலைவு",
  "v.cart":"கார்டீசியன் வடிவில் L₂","v.sd":"மீச்சிறு தொலைவு","v.rel":"இரு கோடுகள்",
  "v.nf":"செங்குத்து வடிவம்","v.ic":"வெட்டுத்துண்டு வடிவம்","v.pd":"தொலைவு d(P, Π)",
  "v.foot":"செங்குத்தின் அடி","c.sd":"ஒரு தளம் அமையாக் கோடுகள்: மீச்சிறு தொலைவு","c.pd":"தளத்திலிருந்து தொலைவு",
  "c.skew":"ஒரு தளத்தில் இல்லை","c.meet":"ஒரே தளம்: வெட்டுகின்றன","c.par":"இணை (ஒரே தளம்)",
  "c.on":"P தளத்தின் மேல் உள்ளது","c.off":"P தளத்திற்கு வெளியே","c.copy":"ஒரே தளத்தில் உள்ளன",
  "c.copn":"ஒரே தளத்தில் இல்லை","m3.t1":"வெக்டர் வடிவம் r = a + λb: L₁ = {L1}, L₂ = {L2}. L₂ இன் கார்டீசியன் வடிவம்: {c2}.","m3.t2":"மீச்சிறு தொலைவு = |(a₂ − a₁)·(d₁ × d₂)| / |d₁ × d₂| = |{s}| / {nn} = {sd}. பொன்னிறக் கோட்டுத்துண்டு இரு கோடுகளுக்கும் செங்குத்து.",
  "m3.t2p":"இணைகோடுகள்: d = |(a₂ − a₁) × d| / |d| = {sd}. அவை ஒரே தளத்தில் உள்ளன.","m3.t3":"ஒரே தள சோதனை: (a₂ − a₁)·(d₁ × d₂) = 0 ஆகும்போது மட்டுமே கோடுகள் ஒரே தளத்தில் இருக்கும். இப்போது அது {s}: {st}.","m3.t4":"ஒரு தளம் அமையாக் கோடுகள் 3D இல் மட்டுமே: இணையும் அல்ல, வெட்டுவதும் இல்லை. கேளுங்கள்: இரு நேரான குழாய்கள் அறையை வெவ்வேறு உயரங்களில் கடக்கின்றன. அவற்றுக்கு இடையே இடைவெளியை எப்படிக் காண்பீர்கள்?",
  "m4.t1":"P{P} இலிருந்து {e} க்குத் தொலைவு: |a x₁ + b y₁ + c z₁ − d| / √(a² + b² + c²) = |{num}| / {n2} = {pd}.","m4.t2":"செங்குத்து வடிவம்: {nf}. இங்கே n̂ அலகுச் செங்குத்து; வலப்புற எண் ஆதியிலிருந்து தளத்தின் தொலைவு.","m4.t3":"வெட்டுத்துண்டு வடிவம்: {ic}. தளம் x, y, z அச்சுகளை அந்த எண்களில் வெட்டுகிறது.",
  "m4.t3n":"இந்தத் தளத்திற்கு வெட்டுத்துண்டு வடிவம் இல்லை: அது ஆதி வழியே செல்கிறது அல்லது ஓர் அச்சுக்கு இணையாக உள்ளது.","m4.t4":"புள்ளி-செங்குத்து வடிவம்: n · (r − r₀) = 0 என்பது r₀ = {r0} வழியே செல்லும், செங்குத்து n = {n} உள்ள தளம்.","q1.3":"பலகையில்: L₁: r = λ{v1}, L₂: r = {P} + μ{v2}. அவற்றுக்கு இடையே மீச்சிறு தொலைவைக் காண்க.",
  "q2.3":"{a} வழியே {d} க்கு இணையாகச் செல்லும் கோட்டின் வெக்டர், கார்டீசியன் சமன்பாடுகளைக் காண்க.","s2.3":"வெக்டர் வடிவம்: r = a + λb","q3.3":"கோடுகள் {l1}, {l2} இடையே மீச்சிறு தொலைவைக் காண்க.",
  "q4.3":"கோடுகள் {l1}, {l2} ஒரே தளத்தில் உள்ளனவா?","q1.4":"பலகையில்: புள்ளி {P} இலிருந்து தளம் {e} க்குத் தொலைவைக் காண்க.","q2.4":"தளம் {e} ஐச் செங்குத்து வடிவில் எழுதி ஆதியிலிருந்து அதன் தொலைவைக் காண்க.",
  "q3.4":"தளம் {e} அச்சுகளில் வெட்டும் வெட்டுத்துண்டுகளைக் காண்க.","s3.4":"வெட்டுத்துண்டு வடிவம்: x/a + y/b + z/c = 1","q4.4":"{P} வழியே சென்று வெக்டர் {n} க்குச் செங்குத்தான தளத்தைக் காண்க."
 },
 kn:{
   "sw.q.roof":"ಛಾವಣಿಯ ಎರಡು ಮುಖಗಳು ಮೇಲಿನ ಏಣಿನಲ್ಲಿ ಸೇರುತ್ತವೆ.","sw.q.laser":"ಒಂದು ಲೇಸರ್ ಕಿರಣ ಸಮತಟ್ಟಾದ ಗೋಡೆಗೆ ತಾಗುತ್ತದೆ.","sw.q.aircraft":"ಎರಡು ವಿಮಾನಗಳು ತ್ರಿಆಯಾಮ ಆಕಾಶದಲ್ಲಿ ನೇರ ಪಥಗಳಲ್ಲಿ ಹಾರುತ್ತವೆ.","sw.q.solar":"ಒಂದು ಸೌರ ಫಲಕ ಸಮತಟ್ಟಾದ ನೆಲದಿಂದ ಮೇಲೆ ಓರೆಯಾಗಿದೆ.","sw.dir3":"ತ್ರಿಆಯಾಮದಲ್ಲಿ ಒಂದು ದಿಕ್ಕು ಮೂರು ಸಂಖ್ಯೆಗಳು (ಅಡ್ಡ, ಉದ್ದ, ಮೇಲೆ).","sw.sk.idea":"ತ್ರಿಆಯಾಮದಲ್ಲಿ ಎರಡು ನೇರ ರೇಖೆಗಳು ಛೇದಿಸಬಹುದು, ಪಕ್ಕಪಕ್ಕ ಸಾಗಬಹುದು, ಅಥವಾ ಒಂದನ್ನೊಂದು ಪೂರ್ತಿ ತಪ್ಪಿಸಬಹುದು (<b>ಓರೆ</b>, ಸೇತುವೆಯ ಕೆಳಗಿನ ರಸ್ತೆಯಂತೆ).","sw.sk.zero":"ಒಂದು ದಿಕ್ಕು ಎಲ್ಲಾ ಸೊನ್ನೆಗಳು, ಆದ್ದರಿಂದ ರೇಖೆ ಇಲ್ಲ.","sw.sk.gap":"ರೇಖೆ 1 ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ {v1} ದಿಕ್ಕಿನಲ್ಲಿ ಹೋಗುತ್ತದೆ; ರೇಖೆ 2 ಬಿಂದು {P} ಮೂಲಕ {v2} ದಿಕ್ಕಿನಲ್ಲಿ ಹೋಗುತ್ತದೆ. ಅವುಗಳ ಕನಿಷ್ಠ ಅಂತರ <b>{d}</b>: {rel}.","sw.sk.try":"ಮಾಡಿ ನೋಡಿ: ರೇಖೆ 2 ರ ದಿಕ್ಕನ್ನು ಬದಲಿಸಿ, ರೇಖೆಗಳ ನಡುವಿನ ಚಿನ್ನದ ಅಂತರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.pl.idea":"ಸಮತಟ್ಟಾದ <b>ಸಮತಲ</b> ಅದರಿಂದ ನೇರವಾಗಿ ಹೊರಚಾಚಿದ ಬಾಣ (ಅದರ <b>ಲಂಬ</b>, {v2}) ಮತ್ತು ಒಂದು ಸಂಖ್ಯೆ ({dd}) ಯಿಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ.","sw.pl.zero":"ಲಂಬ ಎಲ್ಲಾ ಸೊನ್ನೆಗಳು, ಆದ್ದರಿಂದ ಸಮತಲ ಇಲ್ಲ.","sw.pl.dist":"ಬಿಂದು {P} ಸಮತಲದಿಂದ <b>{d}</b> ದೂರದಲ್ಲಿದೆ, ಲಂಬದ ಉದ್ದಕ್ಕೂ ನೇರವಾಗಿ ಅಳೆದದ್ದು.","sw.pl.on":"ಇದು ಸಮತಲದ ಮೇಲಿದೆ.","sw.pl.try":"ಮಾಡಿ ನೋಡಿ: ಬಿಂದುವನ್ನು ಬದಲಿಸಿ, ಚಿನ್ನದ ದೂರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.dot":"ಕೋನ ಕಂಡುಹಿಡಿಯಲು ಹೊಂದುವ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ ಕೂಡಿಸಿ (<b>ಅದಿಶ ಗುಣಲಬ್ಧ</b>), ನಂತರ ಎರಡು ಉದ್ದಗಳಿಂದ ಭಾಗಿಸಿ.","sw.dot.1":"ಸಮತಲ ಅದರ ಲಂಬದಿಂದ (ಅದರಿಂದ ನೇರವಾಗಿ ಹೊರಚಾಚಿದ ಬಾಣ) ನಿರ್ಧಾರವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ cos ಬದಲು sin ಬಳಸುತ್ತೇವೆ.","sw.dot.2":"ಪ್ರತಿ ಸಮತಲವನ್ನು ಅದರ ಲಂಬದಿಂದ (ಅದರಿಂದ ನೇರವಾಗಿ ಹೊರಚಾಚಿದ ಬಾಣ) ವಿವರಿಸಲಾಗುತ್ತದೆ.","sw.zero":"ಒಂದು ಸಂಖ್ಯೆಗಳ ಗುಂಪು ಎಲ್ಲಾ ಸೊನ್ನೆಗಳು, ಆದ್ದರಿಂದ ದಿಕ್ಕೂ ಇಲ್ಲ, ಕೋನವೂ ಇಲ್ಲ.","sw.dp":"ಅದಿಶ ಗುಣಲಬ್ಧ: {d}. ಉದ್ದಗಳು: √({s1}) = {l1} ಮತ್ತು √({s2}) = {l2}.","sw.dpn":"ಅದಿಶ ಗುಣಲಬ್ಧ: {d} (ಅದರ ಗಾತ್ರ {a} ಬಳಸುತ್ತೇವೆ). ಉದ್ದಗಳು: √({s1}) = {l1} ಮತ್ತು √({s2}) = {l2}.","sw.ang":"{f} θ = {d} ÷ ({l1} × {l2}) = {q}, ಆದ್ದರಿಂದ ಕೋನ <b>{t}°</b>.","sw.perp1":"ಕಿರಣ ಗೋಡೆಯ ಉದ್ದಕ್ಕೂ ಸಾಗುತ್ತದೆ.","sw.perp":"ಅವು ಲಂಬಕೋನದಲ್ಲಿವೆ.","sw.par1":"ಕಿರಣ ಗೋಡೆಗೆ ನೇರವಾಗಿ ತಾಗುತ್ತದೆ.","sw.par":"ಅವು ಸಮಾಂತರ.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಬದಲಿಸಿ, ಚಿತ್ರದಲ್ಲಿ ಚಿನ್ನದ ಕೋನ θ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ತ್ರಿಆಯಾಮ ರೇಖೆಗಳು ಮತ್ತು ಸಮತಲಗಳು (ದಿಕ್ ಅನುಪಾತಗಳು, ನಡುವಿನ ಕೋನ)","fsub":"ರೇಖೆ ತನ್ನ ದಿಕ್ ಅನುಪಾತಗಳಿಂದ, ಸಮತಲ ತನ್ನ ಲಂಬದಿಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ; ಕೋನ ಅದಿಶ ಗುಣಲಬ್ಧದಿಂದ ಬರುತ್ತದೆ",
  "idea":"ರೇಖೆಯನ್ನು ದಿಕ್ ಅನುಪಾತಗಳು (a, b, c) ಮೂಲಕ, ಸಮತಲ ax + by + cz = d ಅನ್ನು ಅದರ ಲಂಬ (a, b, c) ಮೂಲಕ ವಿವರಿಸಿ. ಎರಡು ರೇಖೆಗಳು ಅಥವಾ ಎರಡು ಸಮತಲಗಳ ನಡುವಿನ ಕೋನ cos θ = |v₁·v₂| / (|v₁||v₂|). ರೇಖೆ ಮತ್ತು ಸಮತಲಕ್ಕೆ sin θ ಬಳಸಿ, ಏಕೆಂದರೆ ಲಂಬವು ಸಮತಲಕ್ಕೆ 90° ಯಲ್ಲಿದೆ.",
  "p.a1":"a₁","p.b1":"b₁","p.c1":"c₁","p.a2":"a₂","p.b2":"b₂","p.c2":"c₂","p.k":"ಯಾವುದನ್ನು ಹೋಲಿಸಬೇಕು",
  "ex.roof":"🏠 ಛಾವಣಿಯ ಎರಡು ಮುಖಗಳ ನಡುವಿನ ಕೋನ","ex.laser":"🔦 ಗೋಡೆಗೆ ತಾಗುವ ಲೇಸರ್ ಕಿರಣ","ex.aircraft":"✈️ ಎರಡು ವಿಮಾನಗಳ ಪಥಗಳು","ex.solar":"☀️ ಸೌರ ಫಲಕದ ಓರೆ",
  "k.0":"ಎರಡು ರೇಖೆಗಳು","k.1":"ಒಂದು ರೇಖೆ ಮತ್ತು ಒಂದು ಸಮತಲ","k.2":"ಎರಡು ಸಮತಲಗಳು",
  "v.kind":"ಹೋಲಿಕೆ","v.dc":"v₁ ನ ದಿಕ್ ಕೊಸೈನ್‌ಗಳು","v.spec":"ವಿಶೇಷ ಸ್ಥಿತಿ",
  "s.none":"ಸಮಾಂತರವೂ ಅಲ್ಲ, ಲಂಬವೂ ಅಲ್ಲ","s.zero":"ಒಂದು ಸದಿಶ (0, 0, 0): ದಿಕ್ಕಿಲ್ಲ",
  "s.perp0":"ರೇಖೆಗಳು ಲಂಬ (ಗುಣಲಬ್ಧ = 0)","s.par0":"ರೇಖೆಗಳು ಸಮಾಂತರ (ಅನುಪಾತಗಳು ಸಮ)",
  "s.perp1":"ರೇಖೆ ಸಮತಲಕ್ಕೆ ಸಮಾಂತರ (θ = 0°)","s.par1":"ರೇಖೆ ಸಮತಲಕ್ಕೆ ಲಂಬ (θ = 90°)",
  "s.perp2":"ಸಮತಲಗಳು ಲಂಬ (ಗುಣಲಬ್ಧ = 0)","s.par2":"ಸಮತಲಗಳು ಸಮಾಂತರ (ಲಂಬಗಳು ಅನುಪಾತೀಯ)",
  "t1.0":"ದಿಕ್ಕುಗಳು {v1}, {v2}: ಗುಣಲಬ್ಧ = {d}, ಆದ್ದರಿಂದ cos θ = |{d}| / ({n1} × {n2}) = {q}, θ = {th}°.",
  "t1.1":"ರೇಖೆ {v1}, ಲಂಬ {v2} ಇರುವ ಸಮತಲ {e2}: sin θ = |{d}| / ({n1} × {n2}) = {q}, ಆದ್ದರಿಂದ ರೇಖೆ ಸಮತಲವನ್ನು θ = {th}° ಯಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ.",
  "t1.2":"ಸಮತಲಗಳು {e1}, {e2}: ಅವುಗಳ ನಡುವಿನ ಕೋನ ಅವುಗಳ ಲಂಬಗಳ ನಡುವಿನ ಕೋನಕ್ಕೆ ಸಮ: cos θ = {q}, θ = {th}°.",
  "t1.z":"ಒಂದು ಸದಿಶ (0, 0, 0): ಅದಕ್ಕೆ ದಿಕ್ಕಿಲ್ಲ, ಆದ್ದರಿಂದ ಕೋನ ಸಿಗದು. ಒಂದು ಸ್ಲೈಡರನ್ನು ಸೊನ್ನೆಯಿಂದ ಸರಿಸಿ.",
  "t2.0":"ಅನುಪಾತಗಳು ಮಾತ್ರ ಮುಖ್ಯ: (2, 2, 1) ಮತ್ತು (4, 4, 2) ಒಂದೇ ದಿಕ್ಕು. ಲಂಬ ರೇಖೆಗಳಿಗೆ a₁a₂ + b₁b₂ + c₁c₂ = 0 (ಈಗ {d}).",
  "t2.1":"sin ಏಕೆ? ಲಂಬವು ರೇಖೆಯೊಂದಿಗೆ 90° − θ ಮಾಡುತ್ತದೆ, cos(90° − θ) = sin θ. ಗುಣಲಬ್ಧ 0 ಆದರೆ (ಈಗ {d}) ರೇಖೆ ಸಮತಲಕ್ಕೆ ಸಮಾಂತರ.",
  "t2.2":"ಎರಡು ಸಮತಲಗಳು ಅವುಗಳ ಲಂಬಗಳ ಕೋನದಲ್ಲೇ (ಅಥವಾ 180° ಯಿಂದ ಅದನ್ನು ಕಳೆದು) ಸಂಧಿಸುತ್ತವೆ; |…| ಬಳಸಿ ಲಘುಕೋನ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ. ಗುಣಲಬ್ಧ = {d}.",
  "t3.roof":"ಕೇಳಿ: ಸೂತ್ರ ಲಘುಕೋನ {th}° ಕೊಡುತ್ತದೆ. ಬಡಗಿ ಛಾವಣಿಯ ಎರಡು ಮುಖಗಳ ನಡುವೆ ಶಿಖರದಲ್ಲಿ ಯಾವ ಕೋನದಲ್ಲಿ ಕತ್ತರಿಸುತ್ತಾನೆ?",
  "t3.laser":"ಕೇಳಿ: ಕಿರಣ ಗೋಡೆಗೆ ನೇರವಾಗಿ (θ = 90°) ಯಾವಾಗ ತಾಗುತ್ತದೆ? ಆಗ ದಿಕ್ ಅನುಪಾತಗಳು ಹೇಗಿರಬೇಕು?",
  "t3.aircraft":"ಕೇಳಿ: {th}° ಯಲ್ಲಿರುವ ಎರಡು ಪಥಗಳು ಸಂಧಿಸಲೇಬೇಕೇ? (ತ್ರಿಆಯಾಮದಲ್ಲಿ ರೇಖೆಗಳು ವಿಷಮತಲೀಯವಾಗಿರಬಹುದು: ಸಮಾಂತರವೂ ಅಲ್ಲ, ಛೇದಿಸುವುದೂ ಇಲ್ಲ.)",
  "t3.solar":"ಕೇಳಿ: ಫಲಕ ನೆಲದಿಂದ {th}° ಓರೆಯಾಗಿದೆ. ಭೂಮಧ್ಯರೇಖೆಯಿಂದ ದೂರದ ಸ್ಥಳಗಳಲ್ಲಿ ಫಲಕಗಳು ಹೆಚ್ಚು ಓರೆಯಾಗಿರುವುದು ಏಕೆ?",
  "t4.roof":"ನಿರ್ಮಾಣಗಾರರು ಛಾವಣಿಯ ಸಮತಲಗಳ ನಡುವಿನ ಕೋನದಿಂದ ಶಿಖರದ ತೊಲೆ ಮತ್ತು ಹೆಂಚುಗಳನ್ನು ಕತ್ತರಿಸುತ್ತಾರೆ.",
  "t4.laser":"ಲೇಸರ್ ಮಟ್ಟಗಳು ಮತ್ತು ಸ್ಕ್ಯಾನರ್‌ಗಳು ಕಿರಣ ಗೋಡೆಯೊಂದಿಗೆ ಮಾಡುವ ಕೋನ ಅಳೆದು ದೂರ ಮತ್ತು ಗೋಡೆಯ ಸಮತಟ್ಟನ್ನು ಪರಿಶೀಲಿಸುತ್ತವೆ.",
  "t4.aircraft":"ವಾಯು ಸಂಚಾರ ನಿಯಂತ್ರಣ ಪ್ರತಿ ವಿಮಾನದ ತ್ರಿಆಯಾಮ ದಿಕ್ಕನ್ನು ಗಮನಿಸುತ್ತದೆ; ಪಥಗಳ ನಡುವಿನ ಕೋನ ಅವು ಎಷ್ಟು ಬೇಗ ಹತ್ತಿರವಾಗುತ್ತವೆ ಎಂದು ತಿಳಿಸುತ್ತದೆ.",
  "t4.solar":"ಸರಳ ನಿಯಮ: ಸ್ಥಿರ ಫಲಕವನ್ನು ಆ ಸ್ಥಳದ ಅಕ್ಷಾಂಶದಷ್ಟು ಓರೆ ಮಾಡಿದರೆ ಸೂರ್ಯನ ಕಿರಣಗಳು ಬಹುತೇಕ ನೇರವಾಗಿ ಬೀಳುತ್ತವೆ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: ದಿಕ್ ಅನುಪಾತಗಳು {v1}, {v2} ಇರುವ ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.1":"ಫಲಕದಲ್ಲಿ: ದಿಕ್ ಅನುಪಾತಗಳು {v1} ಇರುವ ರೇಖೆ ಮತ್ತು ಸಮತಲ {e2} ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.2":"ಫಲಕದಲ್ಲಿ: ಸಮತಲಗಳು {e1}, {e2} ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ದಿಕ್ ಅನುಪಾತಗಳು {v1}, {v2} ಇರುವ ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಸಮತಲಗಳು {e1}, {e2} ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ದಿಕ್ ಅನುಪಾತಗಳು {v} ಇರುವ ರೇಖೆ ಮತ್ತು ಸಮತಲ {e} ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.roof":"ಛಾವಣಿಯ ಎರಡು ಮುಖ","c.laser":"ಕಿರಣ ಮತ್ತು ಗೋಡೆ","c.aircraft":"ಎರಡು ಹಾರಾಟ ಪಥ","c.solar":"ಫಲಕ ಮತ್ತು ನೆಲ",
  "p.px":"ಬಿಂದು P: x","p.py":"ಬಿಂದು P: y","p.pz":"ಬಿಂದು P: z",
  "p.dd":"d (ಸಮತಲ n·r = d)","k.3":"ಎರಡು ರೇಖೆಗಳ ನಡುವಿನ ಕನಿಷ್ಠ ದೂರ","k.4":"ಬಿಂದುವಿನಿಂದ ಸಮತಲಕ್ಕೆ ದೂರ",
  "v.cart":"ಕಾರ್ಟೀಸಿಯನ್ ರೂಪದಲ್ಲಿ L₂","v.sd":"ಕನಿಷ್ಠ ದೂರ","v.rel":"ಎರಡು ರೇಖೆಗಳು",
  "v.nf":"ಲಂಬ ರೂಪ","v.ic":"ಅಂತಃಖಂಡ ರೂಪ","v.pd":"ದೂರ d(P, Π)",
  "v.foot":"ಲಂಬದ ಪಾದ","c.sd":"ಓರೆ ರೇಖೆಗಳು: ಕನಿಷ್ಠ ದೂರ","c.pd":"ಸಮತಲದಿಂದ ದೂರ",
  "c.skew":"ಓರೆ: ಏಕತಲೀಯವಲ್ಲ","c.meet":"ಏಕತಲೀಯ: ಛೇದಿಸುತ್ತವೆ","c.par":"ಸಮಾಂತರ (ಏಕತಲೀಯ)",
  "c.on":"P ಸಮತಲದ ಮೇಲಿದೆ","c.off":"P ಸಮತಲದ ಹೊರಗಿದೆ","c.copy":"ಏಕತಲೀಯ",
  "c.copn":"ಏಕತಲೀಯವಲ್ಲ","m3.t1":"ಸದಿಶ ರೂಪ r = a + λb: L₁ = {L1}, L₂ = {L2}. L₂ ನ ಕಾರ್ಟೀಸಿಯನ್ ರೂಪ: {c2}.","m3.t2":"ಕನಿಷ್ಠ ದೂರ = |(a₂ − a₁)·(d₁ × d₂)| / |d₁ × d₂| = |{s}| / {nn} = {sd}. ಚಿನ್ನದ ಬಣ್ಣದ ಖಂಡ ಎರಡೂ ರೇಖೆಗಳಿಗೆ ಲಂಬ.",
  "m3.t2p":"ಸಮಾಂತರ ರೇಖೆಗಳು: d = |(a₂ − a₁) × d| / |d| = {sd}. ಅವು ಒಂದೇ ಸಮತಲದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಏಕತಲೀಯ.","m3.t3":"ಏಕತಲೀಯತೆ ಪರೀಕ್ಷೆ: (a₂ − a₁)·(d₁ × d₂) = 0 ಆದಾಗ ಮಾತ್ರ ರೇಖೆಗಳು ಒಂದೇ ಸಮತಲದಲ್ಲಿರುತ್ತವೆ. ಈಗ ಅದು {s}: {st}.","m3.t4":"ಓರೆ ರೇಖೆಗಳು 3D ಯಲ್ಲಿ ಮಾತ್ರ: ಸಮಾಂತರವೂ ಅಲ್ಲ, ಛೇದಿಸುವುದೂ ಇಲ್ಲ. ಕೇಳಿ: ಎರಡು ನೇರ ಕೊಳವೆಗಳು ಕೋಣೆಯನ್ನು ಬೇರೆ ಬೇರೆ ಎತ್ತರದಲ್ಲಿ ದಾಟುತ್ತವೆ. ಅವುಗಳ ನಡುವಿನ ಅಂತರ ಹೇಗೆ ಕಂಡುಹಿಡಿಯುವಿರಿ?",
  "m4.t1":"P{P} ಇಂದ {e} ಗೆ ದೂರ: |a x₁ + b y₁ + c z₁ − d| / √(a² + b² + c²) = |{num}| / {n2} = {pd}.","m4.t2":"ಲಂಬ ರೂಪ: {nf}. ಇಲ್ಲಿ n̂ ಏಕಮಾನ ಲಂಬ; ಬಲಗಡೆಯ ಸಂಖ್ಯೆ ಮೂಲಬಿಂದುವಿನಿಂದ ಸಮತಲದ ದೂರ.","m4.t3":"ಅಂತಃಖಂಡ ರೂಪ: {ic}. ಸಮತಲವು x, y, z ಅಕ್ಷಗಳನ್ನು ಆ ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.",
  "m4.t3n":"ಈ ಸಮತಲಕ್ಕೆ ಅಂತಃಖಂಡ ರೂಪವಿಲ್ಲ: ಅದು ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ ಹೋಗುತ್ತದೆ ಅಥವಾ ಒಂದು ಅಕ್ಷಕ್ಕೆ ಸಮಾಂತರ.","m4.t4":"ಬಿಂದು-ಲಂಬ ರೂಪ: n · (r − r₀) = 0 ಎಂದರೆ r₀ = {r0} ಮೂಲಕ ಹೋಗುವ, ಲಂಬ n = {n} ಇರುವ ಸಮತಲ.","q1.3":"ಫಲಕದಲ್ಲಿ: L₁: r = λ{v1}, L₂: r = {P} + μ{v2}. ಅವುಗಳ ನಡುವಿನ ಕನಿಷ್ಠ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2.3":"{a} ಮೂಲಕ ಹೋಗುವ, {d} ಗೆ ಸಮಾಂತರವಾದ ರೇಖೆಯ ಸದಿಶ ಮತ್ತು ಕಾರ್ಟೀಸಿಯನ್ ಸಮೀಕರಣಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s2.3":"ಸದಿಶ ರೂಪ: r = a + λb","q3.3":"ರೇಖೆಗಳು {l1}, {l2} ನಡುವಿನ ಕನಿಷ್ಠ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4.3":"ರೇಖೆಗಳು {l1}, {l2} ಏಕತಲೀಯವೇ?","q1.4":"ಫಲಕದಲ್ಲಿ: ಬಿಂದು {P} ಇಂದ ಸಮತಲ {e} ಗೆ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.","q2.4":"ಸಮತಲ {e} ಯನ್ನು ಲಂಬ ರೂಪದಲ್ಲಿ ಬರೆದು ಮೂಲಬಿಂದುವಿನಿಂದ ಅದರ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3.4":"ಸಮತಲ {e} ಅಕ್ಷಗಳ ಮೇಲೆ ಮಾಡುವ ಅಂತಃಖಂಡಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","s3.4":"ಅಂತಃಖಂಡ ರೂಪ: x/a + y/b + z/c = 1","q4.4":"{P} ಮೂಲಕ ಹೋಗುವ, ಸದಿಶ {n} ಗೆ ಲಂಬವಾದ ಸಮತಲ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; pb = route boost; pw / lw = plane / line words (read by parse)
kw:{
  en:{law:["shortest distance between","skew lines","distance of the point","from the plane","coplanar lines","direction ratio","direction cosine","angle between two planes","angle between the planes","angle between two lines","angle between the lines","line and the plane","line and a plane","normal vector","equation of a plane"],
    ex:{roof:["roof faces","roof planes","two roof"],laser:["laser","beam meets"],aircraft:["two aircraft","both aircraft","jet paths"],solar:["solar panel tilt","panel tilt","tilted panel"]},
    param:{a1:["ratio"]},
    pb:["direction ratio","direction cosine","angle between two planes","angle between the planes","angle between the two planes","angle between two lines","angle between the lines","line and the plane","line and a plane","normal vector","normal to the plane"],
    dw:["distance","skew"],cop:["coplanar"],ptw:["point","through","passes","source at"],drw:["direction","ratios","parallel to","along"],
    pw:["plane","wall","ground","floor","roof face"],lw:["line","beam","path","ray"]},
  es:{law:["distancia mínima entre","rectas que se cruzan","distancia del punto","al plano","números directores","cosenos directores","ángulo entre dos planos","ángulo entre los planos","ángulo entre dos rectas","recta y el plano","recta y un plano","vector normal"],
    ex:{roof:["caras del tejado","planos del tejado"],laser:["láser","rayo láser"],aircraft:["dos aviones","rutas de dos aviones"],solar:["inclinación del panel","panel solar inclinado"]},
    param:{a1:["razón"]},
    pb:["números directores","cosenos directores","ángulo entre dos planos","ángulo entre los planos","ángulo entre dos rectas","recta y el plano","vector normal"],
    dw:["distancia","se cruzan","alabead"],cop:["coplanar"],ptw:["punto","pasa por","por el"],drw:["directores","dirección","paralela a"],
    pw:["plano","pared","suelo"],lw:["recta","rayo","ruta"]},
  hi:{law:["न्यूनतम दूरी","विषमतलीय रेखा","समतल से दूरी","समतलीय रेखा","दिक्-अनुपात","दिक् अनुपात","दिक्-कोज्या","समतलों के बीच","रेखाओं के बीच कोण","रेखा और समतल","अभिलंब सदिश"],
    ex:{roof:["छत के दो फलक","छत के फलक"],laser:["लेज़र","लेजर"],aircraft:["दो विमानों","दोनों विमान"],solar:["पैनल का झुकाव","सौर पैनल का झुकाव"]},
    param:{a1:["अनुपात"]},
    pb:["दिक्-अनुपात","दिक् अनुपात","दिक्-कोज्या","समतलों के बीच","रेखाओं के बीच कोण","रेखा और समतल","अभिलंब सदिश"],
    dw:["दूरी","विषमतलीय"],cop:["समतलीय"],ptw:["बिंदु","से होकर"],drw:["अनुपात","दिशा","समांतर"],
    pw:["समतल","दीवार","ज़मीन"],lw:["रेखा","किरण","पथ"]},
  te:{law:["కనిష్ఠ దూరం","తలానికి దూరం","సమతలీయ రేఖ","దిక్ నిష్పత్తు","దిక్ కొసైన్","తలాల మధ్య","రేఖల మధ్య కోణం","రేఖ, తలం","అభిలంబ సదిశ"],
    ex:{roof:["పైకప్పు రెండు ముఖా","పైకప్పు ముఖా"],laser:["లేజర్"],aircraft:["రెండు విమానాల","రెండు విమాన"],solar:["ఫలకం వాలు","సౌర ఫలక"]},
    param:{a1:["నిష్పత్తి"]},
    pb:["దిక్ నిష్పత్తు","దిక్ కొసైన్","తలాల మధ్య","రేఖల మధ్య కోణం","అభిలంబ సదిశ"],
    dw:["దూరం","అసమతలీయ"],cop:["సమతలీయ"],ptw:["బిందువు","గుండా"],drw:["నిష్పత్తు","దిశ","సమాంతర"],
    pw:["తలం","తలాల","గోడ","నేల"],lw:["రేఖ","కిరణ","మార్గ"]},
  ta:{law:["மீச்சிறு தொலைவு","தளத்திற்கான தொலைவு","திசை விகித","திசைக் கொசைன்","தளங்களுக்கு இடையே","தளங்கள் இடையே","கோடுகளுக்கு இடையே","கோடு மற்றும் தளம்","செங்கோட்டு வெக்டர்"],
    ex:{roof:["கூரையின் இரு முக","கூரை முக"],laser:["லேசர்"],aircraft:["இரு விமான","இரண்டு விமான"],solar:["தகடு சாய்வு","சூரியத் தகடு"]},
    param:{a1:["விகிதம்"]},
    pb:["திசை விகித","திசைக் கொசைன்","தளங்களுக்கு இடையே","கோடுகளுக்கு இடையே","கோடு மற்றும் தளம்","செங்கோட்டு வெக்டர்"],
    dw:["தொலைவு","தூரம்"],cop:["ஒரே தளத்தில்"],ptw:["புள்ளி","வழியே"],drw:["விகித","திசை","இணையாக"],
    pw:["தளம்","தளங்கள்","சுவர்","தரை"],lw:["கோடு","கதிர்","பாதை"]},
  kn:{law:["ಕನಿಷ್ಠ ದೂರ","ಸಮತಲಕ್ಕೆ ದೂರ","ಏಕತಲೀಯ ರೇಖೆ","ದಿಕ್ ಅನುಪಾತ","ದಿಕ್ ಕೊಸೈನ್","ಸಮತಲಗಳ ನಡುವಿನ","ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ","ರೇಖೆ ಮತ್ತು ಸಮತಲ","ಲಂಬ ಸದಿಶ"],
    ex:{roof:["ಛಾವಣಿಯ ಎರಡು ಮುಖ","ಛಾವಣಿಯ ಮುಖ"],laser:["ಲೇಸರ್"],aircraft:["ಎರಡು ವಿಮಾನ"],solar:["ಫಲಕದ ಓರೆ","ಸೌರ ಫಲಕ"]},
    param:{a1:["ಅನುಪಾತ"]},
    pb:["ದಿಕ್ ಅನುಪಾತ","ದಿಕ್ ಕೊಸೈನ್","ಸಮತಲಗಳ ನಡುವಿನ","ರೇಖೆಗಳ ನಡುವಿನ ಕೋನ","ರೇಖೆ ಮತ್ತು ಸಮತಲ","ಲಂಬ ಸದಿಶ"],
    dw:["ದೂರ","ಓರೆ ರೇಖೆ"],cop:["ಏಕತಲೀಯ"],ptw:["ಬಿಂದು","ಮೂಲಕ"],drw:["ಅನುಪಾತ","ದಿಕ್ಕ","ಸಮಾಂತರ"],
    pw:["ಸಮತಲ","ಗೋಡೆ","ನೆಲ"],lw:["ರೇಖೆ","ಕಿರಣ","ಪಥ"]}
}
});
})(window.TB);
