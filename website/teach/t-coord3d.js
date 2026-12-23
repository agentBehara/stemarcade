// Introduction to 3D Geometry (distance and section formula) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='coord3d', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const U=ex=>ex&&ex.u||'m';
const z0=v=>Math.abs(v)<1e-9?0:v;
const tri=(a)=>a.map(v=>fmt(z0(v))).join(', ');
// a vector as x î + y ĵ + z k̂ (signs written out)
const vec=v=>{ const U=['î','ĵ','k̂']; let o=''; v.forEach((a,i)=>{ a=z0(a); if(!o) o=fmt(a)+U[i]; else o+=(a<0?' − ':' + ')+fmt(Math.abs(a))+U[i]; }); return o; };
const PQ=p=>[[+p.x1||0,+p.y1||0,+p.z1||0],[+p.x2||0,+p.y2||0,+p.z2||0]];
const TRIPLE=/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/g;
const QUAD=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[6,6,7,11],[2,10,11,15],[3,4,12,13]];
const C={min:-50,max:50,step:0.01};
// internal or external division (choice param; anything unknown → internal)
const DIV=['R = (mQ + nP) ÷ (m + n)','R = (mQ − nP) ÷ (m − n)'];
const di=v=>Math.max(0,DIV.indexOf(v));
// where a point lies: octant 1–8 by the signs of (x, y, z), or on a coordinate plane / axis
const OCT={'+++':1,'-++':2,'--+':3,'+-+':4,'++-':5,'-+-':6,'---':7,'+--':8};
const sgn3=v=>'('+v.map(a=>Math.abs(a)<1e-9?'0':a>0?'+':'−').join(', ')+')';
function where(v){ const z=v.map(a=>Math.abs(a)<1e-9); const nz=z.filter(Boolean).length;
  if(nz===3) return tx('c.origin'); if(nz===2) return tx('c.axis',{a:'xyz'[z.indexOf(false)]});
  if(nz===1) return tx('c.plane',{pl:z[0]?'YZ':z[1]?'ZX':'XY'}); return tx('c.oct',{o:OCT[v.map(a=>a>0?'+':'-').join('')]}); }
TB.topic({
id:ID, subj:'math', ord:88, short:"PQ = √(Δx² + Δy² + Δz²)",
hint:[],
route:[{re:'\\(\\s*-?\\d+(\\.\\d+)?\\s*,\\s*-?\\d+(\\.\\d+)?\\s*,\\s*-?\\d+(\\.\\d+)?\\s*\\)',kw:'c3b',s:14}],   // a point written (x, y, z) or 3D words beat Coordinate Geometry's (x, y) and Vectors
formula:'PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²) · R = (mQ + nP) ÷ (m + n)',
params:{ x1:Object.assign({l:'p.x1',u:''},C), y1:Object.assign({l:'p.y1',u:''},C), z1:Object.assign({l:'p.z1',u:''},C),
         x2:Object.assign({l:'p.x2',u:''},C), y2:Object.assign({l:'p.y2',u:''},C), z2:Object.assign({l:'p.z2',u:''},C),
         m:{l:'p.m',u:'',min:1,max:10,step:1}, n:{l:'p.n',u:'',min:1,max:10,step:1}, div:{l:'p.div',choice:DIV} },
examples:[
  {id:'drone',set:{x1:1,y1:1,z1:0,x2:4,y2:3,z2:2.5,m:1,n:1,div:DIV[0]},u:'m'},
  {id:'building',set:{x1:0,y1:0,z1:0,x2:20,y2:12,z2:30,m:1,n:2,div:DIV[0]},u:'m'},
  {id:'flight',set:{x1:-20,y1:-10,z1:0,x2:30,y2:20,z2:10,m:2,n:3,div:DIV[0]},u:'km'},
  {id:'molecule',set:{x1:0,y1:0,z1:0,x2:5.64,y2:5.64,z2:5.64,m:1,n:1,div:DIV[0]},u:'Å'},
  {id:'robot',set:{x1:2,y1:3,z1:1,x2:5,y2:1,z2:4,m:2,n:1,div:DIV[0]},u:'m'}
],
calc(p){ const [P,Q]=PQ(p), m=clamp(Math.round(+p.m)||1,1,10), n=clamp(Math.round(+p.n)||1,1,10);
  const D=[Q[0]-P[0],Q[1]-P[1],Q[2]-P[2]], f=Math.hypot(D[0],D[1]), d=Math.hypot(f,D[2]);
  const ext=di(p.div)===1, inf=ext&&m===n, R=P.map((v,i)=>inf?NaN:z0(ext?(m*Q[i]-n*v)/(m-n):(m*Q[i]+n*v)/(m+n))), M=P.map((v,i)=>z0((v+Q[i])/2));
  return {P,Q,D,f,d,m,n,R,M,ext,inf}; },
vals(p,r,ex){ const u=' '+U(ex); return [['P',`(${tri(r.P)})`],['Q',`(${tri(r.Q)})`],['Δx, Δy, Δz',tri(r.D)+u],[tx('v.f'),fmt(r.f)+u],[tx('v.d'),fmt(r.d)+u],
  ['m : n',r.m+' : '+r.n],[tx(r.ext?'v.Re':'v.R'),r.inf?tx('noR'):`(${tri(r.R)})`],[tx('v.mid'),`(${tri(r.M)})`],[tx('v.pv'),'OP = '+vec(r.P)],[tx('v.pq'),'OQ − OP = '+vec(r.D)],[tx('v.oct'),'P: '+where(r.P)+';  Q: '+where(r.Q)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], u=U(ex), id=['drone','building','flight','molecule','robot'].includes(ex.id)?ex.id:'drone', g=v=>fmt(z0(v)), q=v=>Math.abs(v*100-Math.round(v*100))<1e-6?'=':'≈', sq=v=>fmt(z0(v)*z0(v)), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and points are filled in with {placeholders}.
  const un=u==='m'?S('un_m'):u==='km'?S('un_km'):u==='Å'?S('un_A'):u;
  out.push(S('ex_'+id,{P:tri(r.P),Q:tri(r.Q)})+' '+S('nums',{u,un}));
  out.push(S('idea'));
  out.push(S(r.D[2]<0?'stepsDown':'stepsUp',{a:g(r.D[0]),b:g(r.D[1]),c:r.D[2]<0?g(-r.D[2]):g(r.D[2]),x2:sq(r.D[0]),y2:sq(r.D[1]),q:q(r.f),f:fmt(r.f),u}));
  out.push(S('climb',{f:fmt(r.f),z2:sq(r.D[2]),q:q(r.d),d:fmt(r.d),u})+(r.d<1e-9?' '+S('same'):''));
  out.push(r.inf?S('inf'):r.ext?S('ext',{m:r.m,n:r.n,R:tri(r.R),end:r.m>r.n?'Q':'P'}):r.m===r.n?S('half',{R:tri(r.R)}):S('frac',{m:r.m,mn:r.m+r.n,R:tri(r.R)}));
  out.push(S('try'));
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ const u=U(ex);
  return [tx('t1',{p:tri(r.P),q:tri(r.Q),dx:fmt(z0(r.D[0])),dy:fmt(z0(r.D[1])),dz:fmt(z0(r.D[2])),u}),
    tx('t2',{f:fmt(r.f),dz:fmt(Math.abs(r.D[2])),d:fmt(r.d),u}),
    tx('t3.'+ex.id,{P:exT(this,ex,'P'),Q:exT(this,ex,'Q'),d:fmt(r.d),u,mid:tri(r.M),f:fmt(r.f),dz:fmt(Math.abs(r.D[2])),op:vec(r.P),oq:vec(r.Q),pq:vec(r.D)}),
    r.inf?tx('t4inf'):r.ext?tx('t4e',{m:r.m,n:r.n,r:tri(r.R)}):tx('t4',{m:r.m,n:r.n,r:tri(r.R),fr:r.m+'/'+(r.m+r.n)}),
    tx('t5',{p:tri(r.P),s:sgn3(r.P),o:where(r.P)}),
    tx('t6',{op:vec(r.P),oq:vec(r.Q),pq:vec(r.D),d:fmt(r.d),u}),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, tt=t>=999?0:t, k=t>=999?1:clamp((t%8)/2.5,0,1), u=U(ex);
  if(id==='flight') sky(c,W,H,THEME.sky2,THEME.sky); else sky(c,W,H);
  c.save();
  // a slowly turning oblique view: yaw ψ about the z-axis, then tilt ε
  const ps=(-38+12*Math.sin(tt*0.35))*RAD, ep=24*RAD, cps=Math.cos(ps), sps=Math.sin(ps), ce=Math.cos(ep), se=Math.sin(ep);
  const all=[r.P,r.Q,[0,0,0]]; if(r.ext&&!r.inf) all.push(r.R); const lo=[0,1,2].map(i=>Math.min(...all.map(q=>q[i]))), hi=[0,1,2].map(i=>Math.max(...all.map(q=>q[i])));
  const ctr=[0,1,2].map(i=>(lo[i]+hi[i])/2), span=Math.max(...[0,1,2].map(i=>hi[i]-lo[i]),1);
  // fit: project the (slightly enlarged) bounding box at the middle yaw and scale it to the scene
  const c0=Math.cos(-38*RAD), s0=Math.sin(-38*RAD); let mX=1e-9, mY=1e-9;
  for(let i=0;i<8;i++){ const x=(i&1?hi[0]:lo[0])-ctr[0], y=(i&2?hi[1]:lo[1])-ctr[1], z=(i&4?hi[2]:lo[2])-ctr[2], e=1.25;
    mX=Math.max(mX,Math.abs(e*(x*c0-y*s0))); mY=Math.max(mY,Math.abs(e*(z*ce+(x*s0+y*c0)*se))); }
  const S=Math.min(265/mX,200/mY,4000), cx=340, cy=305;
  const pr=v=>{ const x=v[0]-ctr[0], y=v[1]-ctr[1], z=v[2]-ctr[2], xr=x*cps-y*sps, yr=x*sps+y*cps; return [cx+S*xr, cy-S*(z*ce+yr*se)]; };
  const ln=(a,b,col,w,dash)=>{ const A=pr(a), B=pr(b); c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash||[]); c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(B[0],B[1]); c.stroke(); c.setLineDash([]); };
  // the floor grid (z = 0) and the axes
  const g=Math.pow(10,Math.floor(Math.log10(span/2))), gx0=Math.floor(lo[0]/g)*g, gx1=Math.ceil(hi[0]/g)*g, gy0=Math.floor(lo[1]/g)*g, gy1=Math.ceil(hi[1]/g)*g;
  if((gx1-gx0)/g<=24&&(gy1-gy0)/g<=24){ c.strokeStyle=THEME.grid.replace('0.06','0.16'); c.lineWidth=1; c.beginPath();
    const seg=(A,B)=>{ const a=pr(A), b=pr(B); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); };
    for(let x=gx0;x<=gx1+1e-9;x+=g) seg([x,gy0,0],[x,gy1,0]); for(let y=gy0;y<=gy1+1e-9;y+=g) seg([gx0,y,0],[gx1,y,0]); c.stroke(); }
  const L=span*0.62; [[0,'x'],[1,'y'],[2,'z']].forEach(([i,nm])=>{ const a=[0,0,0], b=[0,0,0]; a[i]=Math.min(lo[i],0)-span*0.08; b[i]=Math.max(hi[i],0)+span*0.12; const A=pr(a), B=pr(b); arrow(c,A[0],A[1],B[0],B[1],THEME.muted,null,2); label(c,nm,B[0]+(i===2?0:12),B[1]-(i===2?14:4),THEME.muted,15); });
  // the example's picture
  if(id==='drone'){ const mx=[Math.max(hi[0],0.5),Math.max(hi[1],0.5),Math.max(hi[2],0.5)], ed=[[0,0,0],[mx[0],0,0],[mx[0],mx[1],0],[0,mx[1],0]];
    for(let i=0;i<4;i++){ const a=ed[i], b=ed[(i+1)%4]; ln(a,b,'rgba(141,110,99,0.8)',2); ln([a[0],a[1],mx[2]],[b[0],b[1],mx[2]],'rgba(141,110,99,0.5)',1.5); ln(a,[a[0],a[1],mx[2]],'rgba(141,110,99,0.5)',1.5); } }
  if(id==='building'||id==='molecule'){ const A=r.P, B=r.Q, cor=[];
    for(let i=0;i<8;i++) cor.push([i&1?B[0]:A[0],i&2?B[1]:A[1],i&4?B[2]:A[2]]);
    const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
    if(id==='building'){ c.fillStyle='rgba(120,144,156,0.28)'; [[0,1,5,4],[1,3,7,5],[0,2,6,4],[2,3,7,6]].forEach(f=>{ c.beginPath(); f.forEach((j,i)=>{ const q=pr(cor[j]); i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]); }); c.closePath(); c.fill(); });
      c.fillStyle='rgba(255,213,79,0.55)'; for(let fl=1;fl<6;fl++) for(let w=1;w<4;w++){ const q=pr([A[0]+(B[0]-A[0])*w/4,A[1],A[2]+(B[2]-A[2])*fl/6]); c.fillRect(q[0]-4,q[1]-3,8,6); } }
    E.forEach(([i,j])=>ln(cor[i],cor[j],id==='building'?'#78909c':THEME.muted,id==='building'?2.5:1.5,id==='molecule'?[4,4]:null)); }
  // position vectors: arrows from the origin O to P and Q
  const O0=pr([0,0,0]), pP=pr(r.P), pQ=pr(r.Q);
  if(Math.hypot(pP[0]-O0[0],pP[1]-O0[1])>14) arrow(c,O0[0],O0[1],pP[0],pP[1],THEME.good,null,2.5);
  if(Math.hypot(pQ[0]-O0[0],pQ[1]-O0[1])>14) arrow(c,O0[0],O0[1],pQ[0],pQ[1],THEME.good,null,2.5);
  c.fillStyle=THEME.good; c.beginPath(); c.arc(O0[0],O0[1],5,0,7); c.fill(); label(c,'O',O0[0]-14,O0[1]+16,THEME.good,15);
  if(id==='robot'){ c.fillStyle='#ff8f00'; rr(c,O0[0]-26,O0[1]-6,52,22,6); c.fill(); }
  // drop lines from P and Q to the floor and the axes
  [r.P,r.Q].forEach(v=>{ ln(v,[v[0],v[1],0],THEME.muted,1.5,[5,5]); ln([v[0],v[1],0],[v[0],0,0],THEME.muted,1,[3,5]); ln([v[0],v[1],0],[0,v[1],0],THEME.muted,1,[3,5]); });
  // the floor gap (√(Δx² + Δy²)) and the rise Δz: Pythagoras twice
  const F=[r.Q[0],r.Q[1],r.P[2]]; ln(r.P,F,THEME.gold,2.5,[8,5]); ln(F,r.Q,THEME.fric,2.5,[8,5]);
  // PQ grows, R slides into place
  const Qk=r.P.map((v,i)=>v+(r.Q[i]-v)*k); ln(r.P,Qk,THEME.vel,4);
  if(r.ext&&!r.inf&&k>=1) ln(r.m>r.n?r.Q:r.P,r.R,THEME.force,2.5,[4,6]);   // the line extended beyond the segment to R
  const a0=pr(r.P), b0=pr(r.Q), Rp=pr(r.R);
  const ball=(q,col,rad)=>{ c.fillStyle=col; c.beginPath(); c.arc(q[0],q[1],rad,0,7); c.fill(); };
  if(id==='molecule'){ ball(a0,'#7e57c2',16); ball(b0,'#43a047',22); } else { ball(a0,THEME.vel,8); ball(b0,THEME.vel,8); }
  if(k>=1&&!r.inf){ ball(Rp,THEME.force,8); }
  // a moving object along PQ
  const f=(tt*0.12)%1, mv=pr(r.P.map((v,i)=>v+(r.Q[i]-v)*(t>=999?r.m/(r.m+r.n):f)));
  c.font='28px '+CF; c.textAlign='center'; c.textBaseline='middle';
  if(id==='drone') c.fillText('🚁',mv[0],mv[1]-18); else if(id==='flight') c.fillText('✈️',mv[0],mv[1]-18);
  else if(id==='robot'){ const el=[O0[0]+(mv[0]-O0[0])*0.35,Math.min(O0[1],mv[1])-60]; c.strokeStyle='#f9a825'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(O0[0],O0[1]); c.lineTo(el[0],el[1]); c.lineTo(mv[0],mv[1]); c.stroke(); c.lineCap='butt';
    c.fillStyle='#455a64'; c.beginPath(); c.arc(el[0],el[1],7,0,7); c.fill(); c.fillText('🦾',mv[0],mv[1]-18); c.font='24px '+CF; c.fillText('📦',b0[0],b0[1]-14); }
  const side=(q,o)=>q[0]<cx?-o:o;
  label(c,'P('+tri(r.P)+')',a0[0]+side(a0,10),a0[1]+26,THEME.vel,15,a0[0]<cx?'right':'left');
  label(c,'Q('+tri(r.Q)+')',b0[0]+side(b0,10),b0[1]-26,THEME.vel,15,b0[0]<cx?'right':'left');
  label(c,exT(this,ex,'P'),a0[0],a0[1]+52,THEME.muted,13); label(c,exT(this,ex,'Q'),b0[0],b0[1]-52,THEME.muted,13);
  if(k>=1&&!r.inf) label(c,'R ('+r.m+' : '+(r.ext?'−':'')+r.n+')',Rp[0]+(Rp[0]<cx?-14:14),Rp[1]+20,THEME.force,14,Rp[0]<cx?'right':'left');
  readout(c,['PQ = √('+fmt(r.D[0]*r.D[0])+' + '+fmt(r.D[1]*r.D[1])+' + '+fmt(r.D[2]*r.D[2])+')','     = '+fmt(r.d)+' '+u,'√(Δx² + Δy²) = '+fmt(r.f)+' '+u+'   Δz = '+fmt(z0(r.D[2]))+' '+u,r.inf?'R: m = n → —':'R = ('+tri(r.R)+')','OQ − OP = '+vec(r.D)],W-370,16);
  c.restore();
},
problems(p,r,ex){ const u=U(ex);
  const cur={from:true,q:tx(r.ext?'q1e':'q1',{p:tri(r.P),q:tri(r.Q),u,m:r.m,n:r.n}),
    steps:[`Δx = ${fmt(z0(r.D[0]))}, Δy = ${fmt(z0(r.D[1]))}, Δz = ${fmt(z0(r.D[2]))}`,`PQ = √(${fmt(r.D[0]*r.D[0])} + ${fmt(r.D[1]*r.D[1])} + ${fmt(r.D[2]*r.D[2])}) = ${fmt(r.d)} ${u}`,
      r.inf?tx('t4inf'):r.ext?`R = (${r.m}·Q − ${r.n}·P) ÷ (${r.m} − ${r.n}) = (${tri(r.R)})`:`R = (${r.m}·Q + ${r.n}·P) ÷ ${r.m+r.n} = (${tri(r.R)})`],ans:`PQ = ${fmt(r.d)} ${u}`+(r.inf?'':`, R = (${tri(r.R)})`)};
  const [d1,d2,d3,dd]=pick(QUAD), sg=()=>pick([1,-1]), A2=[rint(-5,5),rint(-5,5),rint(0,6)], dv=[d1*sg(),d2*sg(),d3], B2=A2.map((v,i)=>v+dv[i]);
  const q2={q:tx('q2',{a:tri(A2),b:tri(B2)}),steps:[`Δx = ${dv[0]}, Δy = ${dv[1]}, Δz = ${dv[2]}`,`AB = √(${dv[0]*dv[0]} + ${dv[1]*dv[1]} + ${dv[2]*dv[2]}) = √${dd*dd} = ${dd} m`],ans:`${dd} m`};
  const [m3,n3]=pick([[1,2],[2,1],[1,3],[3,2],[2,3],[3,1]]), A3=[rint(-6,6),rint(-6,6),rint(-6,6)], st=[rint(-3,3),rint(-3,3),rint(1,3)], B3=A3.map((v,i)=>v+(m3+n3)*st[i]), R3=A3.map((v,i)=>v+m3*st[i]);
  let q3={q:tx('q3',{a:tri(A3),b:tri(B3),m:m3,n:n3}),steps:[`R = (m·B + n·A) ÷ (m + n),  m = ${m3}, n = ${n3}`,
    `x = (${m3}×${B3[0]} + ${n3}×${A3[0]}) ÷ ${m3+n3} = ${R3[0]},  y = (${m3}×${B3[1]} + ${n3}×${A3[1]}) ÷ ${m3+n3} = ${R3[1]},  z = (${m3}×${B3[2]} + ${n3}×${A3[2]}) ÷ ${m3+n3} = ${R3[2]}`],ans:`(${tri(R3)})`};
  const G=[rint(-3,4),rint(-3,4),rint(2,6)], A4=[rint(-6,6),rint(-6,6),rint(1,9)], B4=[rint(-6,6),rint(-6,6),rint(1,9)], C4=G.map((v,i)=>3*v-A4[i]-B4[i]);
  let q4={q:tx('q4',{a:tri(A4),b:tri(B4),c:tri(C4)}),steps:[tx('s4a'),`G = (${A4[0]+B4[0]+C4[0]} ÷ 3, ${A4[1]+B4[1]+C4[1]} ÷ 3, ${A4[2]+B4[2]+C4[2]} ÷ 3) = (${tri(G)})`],ans:`G = (${tri(G)})`};
  if(r.ext){ // external division: R = (mB − nA) ÷ (m − n), R outside AB
    const [m5,n5]=pick([[2,1],[3,1],[3,2],[1,2],[1,3],[2,3]]), dd5=m5-n5<0?'('+(m5-n5)+')':m5-n5, A5=[rint(-6,6),rint(-6,6),rint(-6,6)], st5=[rint(-3,3),rint(-3,3),rint(1,3)], B5=A5.map((v,i)=>v+(m5-n5)*st5[i]), R5=A5.map((v,i)=>v+m5*st5[i]);
    q3={q:tx('q5',{a:tri(A5),b:tri(B5),m:m5,n:n5}),steps:[`R = (m·B − n·A) ÷ (m − n),  m = ${m5}, n = ${n5}`,
      `x = (${m5}×${B5[0]} − ${n5}×${A5[0]}) ÷ ${dd5} = ${R5[0]},  y = (${m5}×${B5[1]} − ${n5}×${A5[1]}) ÷ ${dd5} = ${R5[1]},  z = (${m5}×${B5[2]} − ${n5}×${A5[2]}) ÷ ${dd5} = ${R5[2]}`],ans:`(${tri(R5)})`}; }
  if(pick([0,1])){ // which octant (or plane)?
    const pt=()=>[pick([-1,1])*rint(1,9),pick([-1,1])*rint(1,9),pick([-1,1])*rint(1,9)], A6=pt(), B6=pt(), C6=[pick([-1,1])*rint(1,9),0,pick([-1,1])*rint(1,9)];
    q4={q:tx('q6',{a:tri(A6),b:tri(B6),c:tri(C6)}),steps:[tx('s6a'),...[['A',A6],['B',B6],['C',C6]].map(([nm,v])=>`${nm}: ${sgn3(v)} → ${where(v)}`)],ans:[['A',A6],['B',B6],['C',C6]].map(([nm,v])=>nm+': '+where(v)).join('; ')}; }
  const [m7,n7]=pick([[1,2],[2,1],[1,3],[3,1],[3,2],[2,3]]), A7=[rint(-5,5),rint(-5,5),rint(-5,5)], st7=[rint(-3,3),rint(-3,3),rint(1,3)], B7=A7.map((v,i)=>v+(m7+n7)*st7[i]), D7=B7.map((v,i)=>v-A7[i]), R7=A7.map((v,i)=>v+m7*st7[i]);
  const q7={q:tx('q7',{a:vec(A7),b:vec(B7),m:m7,n:n7}),steps:[`AB = b − a = (${vec(B7)}) − (${vec(A7)}) = ${vec(D7)}`,
    `r = (m·b + n·a) ÷ (m + n) = (${m7}(${vec(B7)}) + ${n7}(${vec(A7)})) ÷ ${m7+n7} = ${vec(R7)}`],ans:`AB = ${vec(D7)};  r = ${vec(R7)}`};
  return [cur,q2,q3,q4,q7]; },
parse(q,nums,setP,x){ const s=q.replace(/−/g,'-');
  if(x.has(s,(x.KW&&x.KW.extw)||[])) setP('div',DIV[1],tx('und.ext'));
  const used=v=>nums.forEach(n=>{ if(!n.kind&&n.v===v) n.kind='used'; });
  const pts=[]; let m; TRIPLE.lastIndex=0; while((m=TRIPLE.exec(s))&&pts.length<2) pts.push([+m[1],+m[2],+m[3]]);
  if(pts[0]){ ['x1','y1','z1'].forEach((k,i)=>setP(k,pts[0][i],null)); }
  if(pts[1]){ ['x2','y2','z2'].forEach((k,i)=>setP(k,pts[1][i],null)); }
  pts.forEach(P=>P.forEach(used));
  if((m=s.match(/(\d+)\s*:\s*(\d+)/))){ setP('m',+m[1],null); setP('n',+m[2],'m : n = '+m[1]+' : '+m[2]); used(+m[1]); used(+m[2]); }
  else if(x.has(s,(x.KW&&x.KW.midw)||[])) { setP('m',1,null); setP('n',1,'m : n = 1 : 1'); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","robot arm in a factory: gripper at position vector (2, 3, 1), box at (5, 1, 4); find PQ = OQ − OP and the point dividing it 2:1","robot",{"x1":2,"y1":3,"z1":1,"x2":5,"y2":1,"z2":4,"m":2,"n":1}],
  ["es","brazo robótico en una fábrica: vector de posición de la pinza (2, 3, 1), caja en (5, 1, 4), razón 2:1","robot",{"x1":2,"y1":3,"z1":1,"x2":5,"y2":1,"z2":4,"m":2,"n":1}],
  ["hi","रोबोट भुजा: स्थिति सदिश (2, 3, 1) और (5, 1, 4), अनुपात 2:1","robot",{"x1":2,"y1":3,"z1":1,"x2":5,"y2":1,"z2":4,"m":2,"n":1}],
  ["te","రోబో చేయి: స్థాన సదిశలు (2, 3, 1), (5, 1, 4), నిష్పత్తి 2:1","robot",{"x1":2,"y1":3,"z1":1,"x2":5,"y2":1,"z2":4,"m":2,"n":1}],
  ["ta","ரோபோ கை: நிலை வெக்டர்கள் (2, 3, 1), (5, 1, 4), விகிதம் 2:1","robot",{"x1":2,"y1":3,"z1":1,"x2":5,"y2":1,"z2":4,"m":2,"n":1}],
  ["kn","ರೋಬೋ ತೋಳು: ಸ್ಥಾನ ಸದಿಶಗಳು (2, 3, 1), (5, 1, 4), ಅನುಪಾತ 2:1","robot",{"x1":2,"y1":3,"z1":1,"x2":5,"y2":1,"z2":4,"m":2,"n":1}],
  ["en","flight path from (0, 0, 0) to (30, 40, 10) km extended: the point dividing it externally in the ratio 3:1","flight",{"x2":30,"y2":40,"z2":10,"m":3,"n":1,"div":"R = (mQ − nP) ÷ (m − n)"}],
  ["es","ruta de vuelo de (0, 0, 0) a (30, 40, 10): punto que la divide externamente en la razón 3:1","flight",{"m":3,"n":1,"div":"R = (mQ − nP) ÷ (m − n)"}],
  ["hi","त्रिविमीय: उड़ान पथ (0, 0, 0) से (30, 40, 10), अनुपात 3:1 में बाह्य विभाजन","flight",{"m":3,"n":1,"div":"R = (mQ − nP) ÷ (m − n)"}],
  ["te","త్రిమితీయ: విమాన మార్గం (0, 0, 0) నుండి (30, 40, 10), 3:1 నిష్పత్తిలో బాహ్యంగా విభజించే బిందువు","flight",{"m":3,"n":1,"div":"R = (mQ − nP) ÷ (m − n)"}],
  ["ta","முப்பரிமாண வடிவியல்: விமானப் பாதை (0, 0, 0), (30, 40, 10) ஐ 3:1 விகிதத்தில் வெளிப்புறமாகப் பிரிக்கும் புள்ளி","flight",{"m":3,"n":1,"div":"R = (mQ − nP) ÷ (m − n)"}],
  ["kn","ಮೂರು ಆಯಾಮ: ಹಾರಾಟ ಪಥ (0, 0, 0) ಇಂದ (30, 40, 10), 3:1 ಅನುಪಾತದಲ್ಲಿ ಬಾಹ್ಯವಾಗಿ ವಿಭಜಿಸುವ ಬಿಂದು","flight",{"m":3,"n":1,"div":"R = (mQ − nP) ÷ (m − n)"}],
  ["en","drone flies from (1, 1, 0) to (4, 3, 2.5) in a room: 3D distance and midpoint","drone",{"x1":1,"y1":1,"z1":0,"x2":4,"y2":3,"z2":2.5,"m":1,"n":1}],
  ["en","opposite corners of a building at (0, 0, 0) and (20, 12, 30): distance, and the point dividing it 1:2","building",{"x1":0,"y1":0,"z1":0,"x2":20,"y2":12,"z2":30,"m":1,"n":2}],
  ["en","flight path from (-20, -10, 0) to (30, 20, 10) km in 3D, divide in the ratio 2:3","flight",{"x1":-20,"y1":-10,"z1":0,"x2":30,"y2":20,"z2":10,"m":2,"n":3}],
  ["en","salt crystal unit cell: ions at (0, 0, 0) and (5.64, 5.64, 5.64), 3d distance","molecule",{"x2":5.64,"y2":5.64,"z2":5.64}],
  ["es","un dron va de (2, 1, 0) a (6, 4, 12) en el espacio: distancia en 3d","drone",{"x1":2,"y1":1,"z1":0,"x2":6,"y2":4,"z2":12}],
  ["hi","त्रिविमीय ज्यामिति: ड्रोन (1, 2, 3) से (4, 6, 15) तक, दूरी","drone",{"x1":1,"y1":2,"z1":3,"x2":4,"y2":6,"z2":15}],
  ["te","త్రిమితీయ జ్యామితి: విమాన మార్గం (0, 0, 0) నుండి (30, 40, 10), నిష్పత్తి 1:4","flight",{"x2":30,"y2":40,"z2":10,"m":1,"n":4}],
  ["ta","முப்பரிமாண வடிவியல்: கட்டடத்தின் மூலைகள் (0, 0, 0), (12, 16, 21)","building",{"x2":12,"y2":16,"z2":21}],
  ["kn","ಮೂರು ಆಯಾಮ: ಉಪ್ಪಿನ ಹರಳಿನ ಅಯಾನುಗಳು (0, 0, 0) ಮತ್ತು (2, 3, 6) ಮಧ್ಯಬಿಂದು","molecule",{"x2":2,"y2":3,"z2":6,"m":1,"n":1}]
],
i18n:{
 en:{
   "sw.ex_drone":"A drone flies from its charging pad P({P}) to a ceiling lamp Q({Q}).","sw.ex_building":"A cable runs inside a building from a bottom corner P({P}) to a top corner Q({Q}).","sw.ex_flight":"A plane takes off at P({P}) and climbs to a cruise point Q({Q}).","sw.ex_molecule":"In a salt crystal, ion A sits at P({P}) and ion B at Q({Q}).","sw.ex_robot":"A robot arm's gripper is at P({P}) and a box is at Q({Q}).","sw.nums":"The three numbers are along, across and up, in {u} ({un}).","sw.un_m":"m = metres","sw.un_km":"km = kilometres","sw.un_A":"Å = ångströms, tiny units for atoms","sw.idea":"In space every point needs <b>three</b> numbers. The straight-line distance is <b>Pythagoras used twice</b>: once across the floor, once going up.","sw.stepsUp":"Steps from P to Q: {a}, {b} and {c} up. Floor gap: square root of ({x2} + {y2}) {q} {f} {u}.","sw.stepsDown":"Steps from P to Q: {a}, {b} and {c} down. Floor gap: square root of ({x2} + {y2}) {q} {f} {u}.","sw.climb":"Add the climb: square root of ({f}² + {z2}) {q} <b>{d} {u}</b>.","sw.same":"P and Q are the same point.","sw.inf":"With m = n there is no outside point that splits the line that way: it would be infinitely far away.","sw.ext":"R splits the line {m} : {n} from <b>outside</b> the segment: R = ({R}), on the line beyond the {end} end.","sw.half":"The halfway point R = ({R}).","sw.frac":"R is {m}/{mn} of the way from P to Q: R = ({R}).","sw.try":"Try it: set both up numbers (z) to 0. The problem becomes a flat map, and Pythagoras is needed only once.",
  "v.pv":"position vector of P","v.pq":"vector PQ",
  "ex.robot":"🦾 Robot arm in a factory","robot.P":"gripper now","robot.Q":"box to pick up","t3.robot":"Ask: the base of the robot arm is the origin O. The gripper is at OP = {op} and the box at OQ = {oq}. Which vector moves the gripper to the box? (PQ = OQ − OP = {pq}, length {d} {u}.)","t6":"Position vectors: from the origin O, OP = {op} and OQ = {oq}. Subtract them: PQ = OQ − OP = {pq}, and |PQ| = {d} {u}.","t7":"Section formula in vector form: if a and b are the position vectors of A and B, the point dividing AB internally in m : n has r = (m·b + n·a) ÷ (m + n); the midpoint is (a + b) ÷ 2.","q7":"Points A and B have position vectors a = {a} and b = {b}. Find the vector AB and the position vector of the point dividing AB internally in the ratio {m} : {n}.",
  "name":"3D Geometry: Distance & Section Formula",
  "fsub":"P(x₁, y₁, z₁), Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²); R divides PQ in the ratio m : n",
  "idea":"In space every point needs three numbers: along x, along y and up z. The 2D distance and section formulas simply gain a z term: it is Pythagoras used twice.",
  "p.x1":"P: x₁","p.y1":"P: y₁","p.z1":"P: z₁","p.x2":"Q: x₂","p.y2":"Q: y₂","p.z2":"Q: z₂","p.m":"ratio m","p.n":"ratio n",
  "ex.drone":"🚁 Drone in a room","ex.building":"🏢 Corners of a building","ex.flight":"✈️ Flight path","ex.molecule":"🧂 Ions in a salt crystal",
  "drone.P":"charging pad","drone.Q":"ceiling lamp","building.P":"base corner","building.Q":"top corner","flight.P":"take-off","flight.Q":"cruise point","molecule.P":"ion A","molecule.Q":"ion B",
  "v.f":"gap on the floor","v.d":"distance PQ","v.R":"R (divides PQ in m : n)","v.mid":"midpoint",
  "t1":"P = ({p}) and Q = ({q}). The steps between them are Δx = {dx}, Δy = {dy} and Δz = {dz} {u}.",
  "t2":"Why it works: on the floor the gap is √(Δx² + Δy²) = {f} {u}. Then go up {dz} {u} and use Pythagoras again: PQ = √({f}² + {dz}²) = {d} {u}.",
  "t3.drone":"Ask: the drone flies straight from the {P} to the {Q}. How long is the flight, and where is it halfway? ({d} {u}, at ({mid}).)",
  "t3.building":"Ask: a cable runs inside the building from the {P} to the {Q}. How long is it? ({d} {u}: longer than any edge of the block.)",
  "t3.flight":"Ask: the plane climbs {dz} {u} while it covers {f} {u} over the ground. Is the path nearer {f} or {dz} {u}? (It is {d} {u}.)",
  "t3.molecule":"Ask: the ions are {d} {u} apart along the cube's long diagonal. Where is the point halfway between them? (At ({mid}), the centre of the cube.)",
  "t4":"The section formula: R = (m·Q + n·P) ÷ (m + n). With m : n = {m} : {n}, R = ({r}): it is {fr} of the way from P to Q.",
  "q1":"On the board: P({p}) and Q({q}), in {u}. Find PQ and the point R that divides PQ in the ratio {m} : {n}.",
  "q2":"A drone flies straight from A({a}) to B({b}) (in m). How far does it fly?",
  "q3":"Find the point that divides the line from A({a}) to B({b}) internally in the ratio {m} : {n}.",
  "q4":"Three drones hover at A({a}), B({b}) and C({c}). A camera drone goes to the centroid of the triangle ABC. Where is that?",
  "s4a":"Centroid G = ((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3, (z₁ + z₂ + z₃) ÷ 3).",
  "p.div":"division","v.Re":"R (divides PQ externally in m : n)","noR":"none: with m = n the point would be at infinity","v.oct":"where the points lie","t4e":"External division: R = (m·Q − n·P) ÷ (m − n). With m : n = {m} : {n}, R = ({r}) lies on line PQ but outside the segment, on the side of the larger part.","t4inf":"With m = n there is no external point: m − n = 0, so R would be at infinity.","t5":"P({p}) has signs {s}, so it lies {o}. The coordinate planes XY (z = 0), YZ (x = 0) and ZX (y = 0) cut space into 8 octants.","c.origin":"at the origin","c.axis":"on the {a}-axis","c.plane":"on the {pl}-plane","c.oct":"in octant {o}","q5":"Find the point that divides the line through A({a}) and B({b}) externally in the ratio {m} : {n}.","q6":"Where do the points A({a}), B({b}) and C({c}) lie: in which octant, or on which coordinate plane?","s6a":"Read the signs of (x, y, z): octants 1–4 have z > 0 and go round as (+, +), (−, +), (−, −), (+, −) for (x, y); octants 5–8 repeat this with z < 0. A zero coordinate puts the point on a plane.","und.ext":"external division",
  "q1e":"On the board: P({p}) and Q({q}), in {u}. Find PQ and the point R that divides PQ externally in the ratio {m} : {n}."
 },
 es:{
   "sw.ex_drone":"Un dron vuela desde su base de carga P({P}) hasta una lámpara del techo Q({Q}).","sw.ex_building":"Un cable va por dentro de un edificio desde una esquina de abajo P({P}) hasta una esquina de arriba Q({Q}).","sw.ex_flight":"Un avión despega en P({P}) y sube hasta un punto de crucero Q({Q}).","sw.ex_molecule":"En un cristal de sal, el ion A está en P({P}) y el ion B en Q({Q}).","sw.ex_robot":"La pinza de un brazo robot está en P({P}) y una caja está en Q({Q}).","sw.nums":"Los tres números son a lo largo, a lo ancho y hacia arriba, en {u} ({un}).","sw.un_m":"m = metros","sw.un_km":"km = kilómetros","sw.un_A":"Å = ángstroms, unidades diminutas para átomos","sw.idea":"En el espacio cada punto necesita <b>tres</b> números. La distancia en línea recta es <b>Pitágoras usado dos veces</b>: una por el suelo y otra hacia arriba.","sw.stepsUp":"Pasos de P a Q: {a}, {b} y {c} hacia arriba. Distancia en el suelo: raíz cuadrada de ({x2} + {y2}) {q} {f} {u}.","sw.stepsDown":"Pasos de P a Q: {a}, {b} y {c} hacia abajo. Distancia en el suelo: raíz cuadrada de ({x2} + {y2}) {q} {f} {u}.","sw.climb":"Suma la subida: raíz cuadrada de ({f}² + {z2}) {q} <b>{d} {u}</b>.","sw.same":"P y Q son el mismo punto.","sw.inf":"Con m = n no hay ningún punto exterior que divida la recta así: estaría infinitamente lejos.","sw.ext":"R divide la recta {m} : {n} desde <b>fuera</b> del segmento: R = ({R}), en la recta más allá del extremo {end}.","sw.half":"El punto medio R = ({R}).","sw.frac":"R está a {m}/{mn} del camino de P a Q: R = ({R}).","sw.try":"Pruébalo: pon a 0 los dos números de altura (z). El problema se vuelve un mapa plano y Pitágoras se usa solo una vez.",
  "v.pv":"vector de posición de P","v.pq":"vector PQ",
  "ex.robot":"🦾 Brazo robótico en una fábrica","robot.P":"pinza ahora","robot.Q":"caja por recoger","t3.robot":"Pregunta: la base del brazo robótico es el origen O. La pinza está en OP = {op} y la caja en OQ = {oq}. ¿Qué vector lleva la pinza a la caja? (PQ = OQ − OP = {pq}, longitud {d} {u}.)","t6":"Vectores de posición: desde el origen O, OP = {op} y OQ = {oq}. Al restarlos: PQ = OQ − OP = {pq}, y |PQ| = {d} {u}.","t7":"Fórmula de sección en forma vectorial: si a y b son los vectores de posición de A y B, el punto que divide AB internamente en m : n tiene r = (m·b + n·a) ÷ (m + n); el punto medio es (a + b) ÷ 2.","q7":"Los puntos A y B tienen vectores de posición a = {a} y b = {b}. Halla el vector AB y el vector de posición del punto que divide AB internamente en la razón {m} : {n}.",
  "name":"Geometría en 3D: distancia y fórmula de sección",
  "fsub":"P(x₁, y₁, z₁), Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²); R divide PQ en la razón m : n",
  "idea":"En el espacio cada punto necesita tres números: por x, por y y hacia arriba por z. Las fórmulas de distancia y de sección en 2D solo ganan un término en z: es Pitágoras usado dos veces.",
  "p.x1":"P: x₁","p.y1":"P: y₁","p.z1":"P: z₁","p.x2":"Q: x₂","p.y2":"Q: y₂","p.z2":"Q: z₂","p.m":"razón m","p.n":"razón n",
  "ex.drone":"🚁 Dron en una habitación","ex.building":"🏢 Esquinas de un edificio","ex.flight":"✈️ Ruta de un avión","ex.molecule":"🧂 Iones en un cristal de sal",
  "drone.P":"base de carga","drone.Q":"lámpara del techo","building.P":"esquina de la base","building.Q":"esquina superior","flight.P":"despegue","flight.Q":"punto de crucero","molecule.P":"ion A","molecule.Q":"ion B",
  "v.f":"separación en el suelo","v.d":"distancia PQ","v.R":"R (divide PQ en m : n)","v.mid":"punto medio",
  "t1":"P = ({p}) y Q = ({q}). Los pasos entre ellos son Δx = {dx}, Δy = {dy} y Δz = {dz} {u}.",
  "t2":"Por qué funciona: en el suelo la separación es √(Δx² + Δy²) = {f} {u}. Luego sube {dz} {u} y usa Pitágoras otra vez: PQ = √({f}² + {dz}²) = {d} {u}.",
  "t3.drone":"Pregunta: el dron vuela en línea recta de la {P} a la {Q}. ¿Cuánto mide el vuelo y dónde está la mitad? ({d} {u}, en ({mid}).)",
  "t3.building":"Pregunta: un cable va por dentro del edificio desde la {P} hasta la {Q}. ¿Cuánto mide? ({d} {u}: más que cualquier arista del bloque.)",
  "t3.flight":"Pregunta: el avión sube {dz} {u} mientras recorre {f} {u} sobre el suelo. ¿La ruta se parece más a {f} o a {dz} {u}? (Mide {d} {u}.)",
  "t3.molecule":"Pregunta: los iones están a {d} {u} por la diagonal larga del cubo. ¿Dónde está el punto medio entre ellos? (En ({mid}), el centro del cubo.)",
  "t4":"La fórmula de sección: R = (m·Q + n·P) ÷ (m + n). Con m : n = {m} : {n}, R = ({r}): está a {fr} del camino de P a Q.",
  "q1":"En la pizarra: P({p}) y Q({q}), en {u}. Halla PQ y el punto R que divide PQ en la razón {m} : {n}.",
  "q2":"Un dron vuela en línea recta de A({a}) a B({b}) (en m). ¿Qué distancia recorre?",
  "q3":"Halla el punto que divide el segmento de A({a}) a B({b}) internamente en la razón {m} : {n}.",
  "q4":"Tres drones flotan en A({a}), B({b}) y C({c}). Un dron con cámara va al baricentro del triángulo ABC. ¿Dónde está?",
  "s4a":"Baricentro G = ((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3, (z₁ + z₂ + z₃) ÷ 3).",
  "p.div":"división","v.Re":"R (divide PQ externamente en m : n)","noR":"no existe: con m = n el punto estaría en el infinito","v.oct":"dónde están los puntos","t4e":"División externa: R = (m·Q − n·P) ÷ (m − n). Con m : n = {m} : {n}, R = ({r}) está en la recta PQ pero fuera del segmento, del lado de la parte mayor.","t4inf":"Con m = n no hay punto externo: m − n = 0, así que R estaría en el infinito.","t5":"P({p}) tiene signos {s}, así que está {o}. Los planos coordenados XY (z = 0), YZ (x = 0) y ZX (y = 0) dividen el espacio en 8 octantes.","c.origin":"en el origen","c.axis":"en el eje {a}","c.plane":"en el plano {pl}","c.oct":"en el octante {o}","q5":"Halla el punto que divide la recta por A({a}) y B({b}) externamente en la razón {m} : {n}.","q6":"¿Dónde están los puntos A({a}), B({b}) y C({c}): en qué octante, o en qué plano coordenado?","s6a":"Mira los signos de (x, y, z): los octantes 1–4 tienen z > 0 y van como (+, +), (−, +), (−, −), (+, −) para (x, y); los octantes 5–8 repiten esto con z < 0. Una coordenada cero pone el punto en un plano.","und.ext":"división externa",
  "q1e":"En la pizarra: P({p}) y Q({q}), en {u}. Halla PQ y el punto R que divide PQ externamente en la razón {m} : {n}."
 },
 hi:{
   "sw.ex_drone":"एक ड्रोन अपने चार्जिंग पैड P({P}) से छत के लैंप Q({Q}) तक उड़ता है।","sw.ex_building":"एक तार इमारत के अंदर नीचे के कोने P({P}) से ऊपर के कोने Q({Q}) तक जाता है।","sw.ex_flight":"एक विमान P({P}) पर उड़ान भरता है और क्रूज़ बिंदु Q({Q}) तक चढ़ता है।","sw.ex_molecule":"नमक के क्रिस्टल में आयन A, P({P}) पर है और आयन B, Q({Q}) पर।","sw.ex_robot":"रोबोट बाँह का पकड़ने वाला सिरा P({P}) पर है और एक डिब्बा Q({Q}) पर।","sw.nums":"तीनों संख्याएँ लंबाई में, चौड़ाई में और ऊपर की ओर हैं, {u} में ({un})।","sw.un_m":"m = मीटर","sw.un_km":"km = किलोमीटर","sw.un_A":"Å = ऐंग्स्ट्रॉम, परमाणुओं के लिए बहुत छोटी इकाई","sw.idea":"अंतरिक्ष में हर बिंदु को <b>तीन</b> संख्याएँ चाहिए। सीधी-रेखा की दूरी <b>दो बार पाइथागोरस</b> है: एक बार फ़र्श पर, एक बार ऊपर की ओर।","sw.stepsUp":"P से Q तक कदम: {a}, {b} और {c} ऊपर। फ़र्श पर दूरी: ({x2} + {y2}) का वर्गमूल {q} {f} {u}।","sw.stepsDown":"P से Q तक कदम: {a}, {b} और {c} नीचे। फ़र्श पर दूरी: ({x2} + {y2}) का वर्गमूल {q} {f} {u}।","sw.climb":"चढ़ाई जोड़ो: ({f}² + {z2}) का वर्गमूल {q} <b>{d} {u}</b>।","sw.same":"P और Q एक ही बिंदु हैं।","sw.inf":"m = n होने पर कोई बाहरी बिंदु रेखा को इस तरह नहीं बाँटता: वह अनंत दूर होगा।","sw.ext":"R रेखा को खंड के <b>बाहर</b> से {m} : {n} में बाँटता है: R = ({R}), रेखा पर {end} सिरे के आगे।","sw.half":"बीच का बिंदु R = ({R})।","sw.frac":"R, P से Q तक के रास्ते का {m}/{mn} भाग है: R = ({R})।","sw.try":"करके देखो: ऊपर वाली दोनों संख्याएँ (z) 0 कर दो। प्रश्न एक समतल नक्शा बन जाता है, और पाइथागोरस केवल एक बार चाहिए।",
  "v.pv":"P का स्थिति सदिश","v.pq":"सदिश PQ",
  "ex.robot":"🦾 कारखाने में रोबोट भुजा","robot.P":"अभी पकड़ने वाला सिरा","robot.Q":"उठाने वाला डिब्बा","t3.robot":"पूछिए: रोबोट भुजा का आधार मूल बिंदु O है। पकड़ने वाला सिरा OP = {op} पर है और डिब्बा OQ = {oq} पर। कौन-सा सदिश सिरे को डिब्बे तक ले जाता है? (PQ = OQ − OP = {pq}, लंबाई {d} {u}।)","t6":"स्थिति सदिश: मूल बिंदु O से OP = {op} और OQ = {oq}। इन्हें घटाइए: PQ = OQ − OP = {pq}, और |PQ| = {d} {u}।","t7":"सदिश रूप में विभाजन सूत्र: यदि a और b, A और B के स्थिति सदिश हैं, तो AB को m : n में अंतःविभाजित करने वाले बिंदु का r = (m·b + n·a) ÷ (m + n); मध्यबिंदु (a + b) ÷ 2 है।","q7":"बिंदुओं A और B के स्थिति सदिश a = {a} और b = {b} हैं। सदिश AB और AB को अनुपात {m} : {n} में अंतःविभाजित करने वाले बिंदु का स्थिति सदिश ज्ञात कीजिए।",
  "name":"त्रिविमीय ज्यामिति: दूरी और विभाजन सूत्र",
  "fsub":"P(x₁, y₁, z₁), Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²); R, PQ को m : n में बाँटता है",
  "idea":"अंतरिक्ष में हर बिंदु के लिए तीन संख्याएँ चाहिए: x के साथ, y के साथ और ऊपर z। द्विविमीय दूरी और विभाजन सूत्रों में बस z का पद जुड़ जाता है: यह दो बार पाइथागोरस है।",
  "p.x1":"P: x₁","p.y1":"P: y₁","p.z1":"P: z₁","p.x2":"Q: x₂","p.y2":"Q: y₂","p.z2":"Q: z₂","p.m":"अनुपात m","p.n":"अनुपात n",
  "ex.drone":"🚁 कमरे में ड्रोन","ex.building":"🏢 इमारत के कोने","ex.flight":"✈️ विमान का उड़ान पथ","ex.molecule":"🧂 नमक के क्रिस्टल में आयन",
  "drone.P":"चार्जिंग पैड","drone.Q":"छत का लैंप","building.P":"नीचे का कोना","building.Q":"ऊपर का कोना","flight.P":"उड़ान का आरंभ","flight.Q":"ऊँचाई पर बिंदु","molecule.P":"आयन A","molecule.Q":"आयन B",
  "v.f":"फ़र्श पर दूरी","v.d":"दूरी PQ","v.R":"R (PQ को m : n में बाँटता है)","v.mid":"मध्यबिंदु",
  "t1":"P = ({p}) और Q = ({q})। इनके बीच के कदम Δx = {dx}, Δy = {dy} और Δz = {dz} {u} हैं।",
  "t2":"क्यों: फ़र्श पर दूरी √(Δx² + Δy²) = {f} {u} है। फिर {dz} {u} ऊपर जाइए और दोबारा पाइथागोरस लगाइए: PQ = √({f}² + {dz}²) = {d} {u}।",
  "t3.drone":"पूछिए: ड्रोन {P} से {Q} तक सीधा उड़ता है। उड़ान कितनी लंबी है, और आधा रास्ता कहाँ है? ({d} {u}, ({mid}) पर।)",
  "t3.building":"पूछिए: इमारत के अंदर एक केबल {P} से {Q} तक जाती है। वह कितनी लंबी है? ({d} {u}: किसी भी किनारे से लंबी।)",
  "t3.flight":"पूछिए: विमान ज़मीन के ऊपर {f} {u} चलते हुए {dz} {u} ऊपर चढ़ता है। पथ {f} के पास है या {dz} {u} के? (यह {d} {u} है।)",
  "t3.molecule":"पूछिए: घन के लंबे विकर्ण पर आयन {d} {u} दूर हैं। उनके बीच का आधा बिंदु कहाँ है? (({mid}) पर, घन के केंद्र में।)",
  "t4":"विभाजन सूत्र: R = (m·Q + n·P) ÷ (m + n)। m : n = {m} : {n} पर R = ({r}): यह P से Q के रास्ते का {fr} भाग है।",
  "q1":"बोर्ड पर: P({p}) और Q({q}), {u} में। PQ और वह बिंदु R ज्ञात कीजिए जो PQ को {m} : {n} के अनुपात में बाँटता है।",
  "q2":"एक ड्रोन A({a}) से B({b}) तक सीधा उड़ता है (m में)। वह कितनी दूरी तय करता है?",
  "q3":"A({a}) से B({b}) तक की रेखा को {m} : {n} के अनुपात में अंतःविभाजित करने वाला बिंदु ज्ञात कीजिए।",
  "q4":"तीन ड्रोन A({a}), B({b}) और C({c}) पर ठहरे हैं। कैमरा ड्रोन इस त्रिभुज के केंद्रक पर जाता है। वह कहाँ है?",
  "s4a":"केंद्रक G = ((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3, (z₁ + z₂ + z₃) ÷ 3)।",
  "p.div":"विभाजन","v.Re":"R (PQ को m : n में बाह्यतः विभाजित करता है)","noR":"कोई नहीं: m = n होने पर बिंदु अनंत पर होगा","v.oct":"बिंदु कहाँ स्थित हैं","t4e":"बाह्य विभाजन: R = (m·Q − n·P) ÷ (m − n)। m : n = {m} : {n} के साथ R = ({r}) रेखा PQ पर है, पर रेखाखंड के बाहर, बड़े भाग की ओर।","t4inf":"m = n होने पर कोई बाह्य बिंदु नहीं होता: m − n = 0, इसलिए R अनंत पर होगा।","t5":"P({p}) के चिह्न {s} हैं, इसलिए यह {o} है। निर्देशांक तल XY (z = 0), YZ (x = 0) और ZX (y = 0) आकाश को 8 अष्टांशों में बाँटते हैं।","c.origin":"मूल बिंदु पर","c.axis":"{a}-अक्ष पर","c.plane":"{pl}-तल पर","c.oct":"अष्टांश {o} में","q5":"A({a}) और B({b}) से होकर जाने वाली रेखा को अनुपात {m} : {n} में बाह्यतः विभाजित करने वाला बिंदु ज्ञात कीजिए।","q6":"बिंदु A({a}), B({b}) और C({c}) कहाँ स्थित हैं: किस अष्टांश में, या किस निर्देशांक तल पर?","s6a":"(x, y, z) के चिह्न देखिए: अष्टांश 1–4 में z > 0 है और (x, y) के लिए क्रम (+, +), (−, +), (−, −), (+, −) है; अष्टांश 5–8 में यही क्रम z < 0 के साथ है। कोई निर्देशांक शून्य हो तो बिंदु किसी तल पर है।","und.ext":"बाह्य विभाजन",
  "q1e":"बोर्ड पर: P({p}) और Q({q}), {u} में। PQ और वह बिंदु R ज्ञात कीजिए जो PQ को {m} : {n} के अनुपात में बाह्यतः विभाजित करता है।"
 },
 te:{
   "sw.ex_drone":"ఒక డ్రోన్ తన ఛార్జింగ్ ప్యాడ్ P({P}) నుంచి పైకప్పు దీపం Q({Q}) వరకు ఎగురుతుంది.","sw.ex_building":"ఒక తీగ భవనం లోపల కింది మూల P({P}) నుంచి పై మూల Q({Q}) వరకు వెళ్తుంది.","sw.ex_flight":"ఒక విమానం P({P}) వద్ద బయలుదేరి ప్రయాణ ఎత్తు బిందువు Q({Q}) వరకు ఎక్కుతుంది.","sw.ex_molecule":"ఉప్పు స్ఫటికంలో అయాన్ A, P({P}) వద్ద, అయాన్ B, Q({Q}) వద్ద ఉన్నాయి.","sw.ex_robot":"రోబో చేయి పట్టుకునే కొన P({P}) వద్ద, ఒక పెట్టె Q({Q}) వద్ద ఉన్నాయి.","sw.nums":"మూడు సంఖ్యలు పొడవు వెంట, అడ్డంగా, పైకి, {u} లో ({un}).","sw.un_m":"m = మీటర్లు","sw.un_km":"km = కిలోమీటర్లు","sw.un_A":"Å = ఆంగ్‌స్ట్రామ్‌లు, పరమాణువుల కోసం చాలా చిన్న ప్రమాణాలు","sw.idea":"అంతరిక్షంలో ప్రతి బిందువుకు <b>మూడు</b> సంఖ్యలు కావాలి. సరళరేఖ దూరం అంటే <b>పైథాగరస్‌ను రెండుసార్లు వాడటం</b>: ఒకసారి నేల మీద, ఒకసారి పైకి.","sw.stepsUp":"P నుంచి Q కి అడుగులు: {a}, {b}, {c} పైకి. నేలపై దూరం: ({x2} + {y2}) యొక్క వర్గమూలం {q} {f} {u}.","sw.stepsDown":"P నుంచి Q కి అడుగులు: {a}, {b}, {c} కిందికి. నేలపై దూరం: ({x2} + {y2}) యొక్క వర్గమూలం {q} {f} {u}.","sw.climb":"ఎక్కుడును కలుపు: ({f}² + {z2}) యొక్క వర్గమూలం {q} <b>{d} {u}</b>.","sw.same":"P, Q ఒకే బిందువు.","sw.inf":"m = n అయినప్పుడు రేఖను అలా విభజించే బయటి బిందువు ఏదీ లేదు: అది అనంత దూరంలో ఉంటుంది.","sw.ext":"R రేఖను ఖండం <b>బయటి</b> నుంచి {m} : {n} లో విభజిస్తుంది: R = ({R}), రేఖపై {end} చివర దాటి.","sw.half":"మధ్య బిందువు R = ({R}).","sw.frac":"R అనేది P నుంచి Q కి దారిలో {m}/{mn} వంతు వద్ద ఉంది: R = ({R}).","sw.try":"ప్రయత్నించు: పైకి సంఖ్యలు రెండింటినీ (z) 0 చేయి. సమస్య ఒక చదునైన పటం అవుతుంది, పైథాగరస్ ఒక్కసారే చాలు.",
  "v.pv":"P స్థాన సదిశ","v.pq":"సదిశ PQ",
  "ex.robot":"🦾 కర్మాగారంలో రోబో చేయి","robot.P":"ఇప్పుడు పట్టుకొనే కొన","robot.Q":"ఎత్తవలసిన పెట్టె","t3.robot":"అడగండి: రోబో చేయి ఆధారం మూలబిందువు O. పట్టుకొనే కొన OP = {op} వద్ద, పెట్టె OQ = {oq} వద్ద ఉన్నాయి. ఏ సదిశ కొనను పెట్టె దగ్గరకు తీసుకెళ్తుంది? (PQ = OQ − OP = {pq}, పొడవు {d} {u}.)","t6":"స్థాన సదిశలు: మూలబిందువు O నుండి OP = {op}, OQ = {oq}. వాటిని తీసివేయండి: PQ = OQ − OP = {pq}, |PQ| = {d} {u}.","t7":"సదిశ రూపంలో విభజన సూత్రం: a, b లు A, B ల స్థాన సదిశలు అయితే, AB ని m : n లో అంతరంగా విభజించే బిందువు r = (m·b + n·a) ÷ (m + n); మధ్యబిందువు (a + b) ÷ 2.","q7":"A, B బిందువుల స్థాన సదిశలు a = {a}, b = {b}. సదిశ AB ని, AB ని {m} : {n} నిష్పత్తిలో అంతరంగా విభజించే బిందువు స్థాన సదిశను కనుగొనండి.",
  "name":"త్రిమితీయ జ్యామితి: దూరం, విభజన సూత్రం",
  "fsub":"P(x₁, y₁, z₁), Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²); R, PQ ని m : n నిష్పత్తిలో విభజిస్తుంది",
  "idea":"అంతరాళంలో ప్రతి బిందువుకు మూడు సంఖ్యలు కావాలి: x వెంట, y వెంట, పైకి z. ద్విమితీయ దూర, విభజన సూత్రాలకు z పదం మాత్రమే కలుస్తుంది: ఇది రెండుసార్లు వాడిన పైథాగరస్.",
  "p.x1":"P: x₁","p.y1":"P: y₁","p.z1":"P: z₁","p.x2":"Q: x₂","p.y2":"Q: y₂","p.z2":"Q: z₂","p.m":"నిష్పత్తి m","p.n":"నిష్పత్తి n",
  "ex.drone":"🚁 గదిలో డ్రోన్","ex.building":"🏢 భవనం మూలలు","ex.flight":"✈️ విమాన మార్గం","ex.molecule":"🧂 ఉప్పు స్ఫటికంలో అయాన్లు",
  "drone.P":"ఛార్జింగ్ ప్యాడ్","drone.Q":"పైకప్పు దీపం","building.P":"కింది మూల","building.Q":"పై మూల","flight.P":"బయలుదేరే చోటు","flight.Q":"ఎత్తులోని బిందువు","molecule.P":"అయాన్ A","molecule.Q":"అయాన్ B",
  "v.f":"నేలపై దూరం","v.d":"దూరం PQ","v.R":"R (PQ ని m : n లో విభజిస్తుంది)","v.mid":"మధ్యబిందువు",
  "t1":"P = ({p}), Q = ({q}). వాటి మధ్య అడుగులు Δx = {dx}, Δy = {dy}, Δz = {dz} {u}.",
  "t2":"ఎందుకు: నేలపై దూరం √(Δx² + Δy²) = {f} {u}. తర్వాత {dz} {u} పైకి వెళ్లి మళ్లీ పైథాగరస్ వాడండి: PQ = √({f}² + {dz}²) = {d} {u}.",
  "t3.drone":"అడగండి: డ్రోన్ {P} నుండి {Q} కి నేరుగా ఎగురుతుంది. ప్రయాణం ఎంత పొడవు, సగం దారి ఎక్కడ? ({d} {u}, ({mid}) వద్ద.)",
  "t3.building":"అడగండి: భవనం లోపల ఒక తీగ {P} నుండి {Q} వరకు వెళ్తుంది. దాని పొడవు ఎంత? ({d} {u}: ఏ అంచు కంటే అయినా పొడవు.)",
  "t3.flight":"అడగండి: విమానం నేలపై {f} {u} ప్రయాణిస్తూ {dz} {u} పైకి ఎక్కుతుంది. మార్గం {f} కి దగ్గరా, {dz} {u} కి దగ్గరా? (అది {d} {u}.)",
  "t3.molecule":"అడగండి: ఘనం పొడవైన కర్ణం వెంట అయాన్లు {d} {u} దూరంలో ఉన్నాయి. వాటి మధ్య సగం బిందువు ఎక్కడ? (({mid}) వద్ద, ఘనం కేంద్రంలో.)",
  "t4":"విభజన సూత్రం: R = (m·Q + n·P) ÷ (m + n). m : n = {m} : {n} తో R = ({r}): ఇది P నుండి Q దారిలో {fr} భాగం.",
  "q1":"బోర్డుపై: P({p}), Q({q}), {u} లో. PQ ని, PQ ని {m} : {n} నిష్పత్తిలో విభజించే బిందువు R ని కనుగొనండి.",
  "q2":"ఒక డ్రోన్ A({a}) నుండి B({b}) కి నేరుగా ఎగురుతుంది (m లో). అది ఎంత దూరం ఎగురుతుంది?",
  "q3":"A({a}) నుండి B({b}) వరకు రేఖను {m} : {n} నిష్పత్తిలో అంతరంగా విభజించే బిందువును కనుగొనండి.",
  "q4":"మూడు డ్రోన్లు A({a}), B({b}), C({c}) వద్ద ఉన్నాయి. కెమెరా డ్రోన్ ఈ త్రిభుజం గురుత్వ కేంద్రానికి వెళ్తుంది. అది ఎక్కడ?",
  "s4a":"గురుత్వ కేంద్రం G = ((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3, (z₁ + z₂ + z₃) ÷ 3).",
  "p.div":"విభజన","v.Re":"R (PQ ని m : n లో బాహ్యంగా విభజిస్తుంది)","noR":"లేదు: m = n అయితే బిందువు అనంతం వద్ద ఉంటుంది","v.oct":"బిందువులు ఎక్కడ ఉన్నాయి","t4e":"బాహ్య విభజన: R = (m·Q − n·P) ÷ (m − n). m : n = {m} : {n} తో R = ({r}) రేఖ PQ పై ఉంది, కానీ రేఖాఖండం బయట, పెద్ద భాగం వైపు.","t4inf":"m = n అయితే బాహ్య బిందువు ఉండదు: m − n = 0, కాబట్టి R అనంతం వద్ద ఉంటుంది.","t5":"P({p}) గుర్తులు {s}, కాబట్టి అది {o} ఉంది. నిరూపక తలాలు XY (z = 0), YZ (x = 0), ZX (y = 0) అంతరాళాన్ని 8 అష్టాంశాలుగా విభజిస్తాయి.","c.origin":"మూలబిందువు వద్ద","c.axis":"{a}-అక్షంపై","c.plane":"{pl}-తలంపై","c.oct":"అష్టాంశం {o} లో","q5":"A({a}), B({b}) గుండా వెళ్ళే రేఖను {m} : {n} నిష్పత్తిలో బాహ్యంగా విభజించే బిందువు కనుగొనండి.","q6":"A({a}), B({b}), C({c}) బిందువులు ఎక్కడ ఉన్నాయి: ఏ అష్టాంశంలో, లేదా ఏ నిరూపక తలంపై?","s6a":"(x, y, z) గుర్తులు చూడండి: అష్టాంశాలు 1–4 లో z > 0, (x, y) కి క్రమం (+, +), (−, +), (−, −), (+, −); అష్టాంశాలు 5–8 లో ఇదే క్రమం z < 0 తో. ఏదైనా నిరూపకం సున్నా అయితే బిందువు ఒక తలంపై ఉంటుంది.","und.ext":"బాహ్య విభజన",
  "q1e":"బోర్డుపై: P({p}), Q({q}), {u} లో. PQ ని, PQ ని {m} : {n} నిష్పత్తిలో బాహ్యంగా విభజించే బిందువు R ని కనుగొనండి."
 },
 ta:{
   "sw.ex_drone":"ஒரு ட்ரோன் தன் மின்னேற்றத் தளம் P({P}) இலிருந்து கூரை விளக்கு Q({Q}) வரை பறக்கிறது.","sw.ex_building":"ஒரு கம்பி கட்டடத்தின் உள்ளே கீழ் மூலை P({P}) இலிருந்து மேல் மூலை Q({Q}) வரை செல்கிறது.","sw.ex_flight":"ஒரு விமானம் P({P}) இல் புறப்பட்டு பயண உயரப் புள்ளி Q({Q}) வரை ஏறுகிறது.","sw.ex_molecule":"உப்புப் படிகத்தில் அயனி A, P({P}) இலும் அயனி B, Q({Q}) இலும் உள்ளன.","sw.ex_robot":"ரோபோ கையின் பிடிப்பான் P({P}) இலும் ஒரு பெட்டி Q({Q}) இலும் உள்ளன.","sw.nums":"மூன்று எண்களும் நீளவாக்கில், குறுக்கே, மேலே, {u} இல் ({un}).","sw.un_m":"m = மீட்டர்","sw.un_km":"km = கிலோமீட்டர்","sw.un_A":"Å = ஆங்ஸ்ட்ராம், அணுக்களுக்கான மிகச் சிறிய அலகுகள்","sw.idea":"வெளியில் ஒவ்வொரு புள்ளிக்கும் <b>மூன்று</b> எண்கள் தேவை. நேர்க்கோட்டுத் தூரம் என்பது <b>பித்தகோரஸை இருமுறை பயன்படுத்துவது</b>: ஒருமுறை தரையில், ஒருமுறை மேலே.","sw.stepsUp":"P இலிருந்து Q க்குப் படிகள்: {a}, {b}, {c} மேலே. தரை இடைவெளி: ({x2} + {y2}) இன் வர்க்கமூலம் {q} {f} {u}.","sw.stepsDown":"P இலிருந்து Q க்குப் படிகள்: {a}, {b}, {c} கீழே. தரை இடைவெளி: ({x2} + {y2}) இன் வர்க்கமூலம் {q} {f} {u}.","sw.climb":"ஏற்றத்தைச் சேர்: ({f}² + {z2}) இன் வர்க்கமூலம் {q} <b>{d} {u}</b>.","sw.same":"P யும் Q வும் ஒரே புள்ளி.","sw.inf":"m = n ஆக இருக்கும்போது கோட்டை அப்படிப் பிரிக்கும் வெளிப் புள்ளி எதுவும் இல்லை: அது முடிவிலா தூரத்தில் இருக்கும்.","sw.ext":"R கோட்டை துண்டின் <b>வெளியே</b> இருந்து {m} : {n} இல் பிரிக்கிறது: R = ({R}), கோட்டில் {end} முனைக்கு அப்பால்.","sw.half":"நடுப்புள்ளி R = ({R}).","sw.frac":"R என்பது P இலிருந்து Q வரையிலான வழியில் {m}/{mn} பங்கில் உள்ளது: R = ({R}).","sw.try":"செய்து பார்: மேல் எண்கள் இரண்டையும் (z) 0 ஆக்கு. கணக்கு ஒரு தட்டையான வரைபடமாகிறது, பித்தகோரஸ் ஒருமுறை மட்டுமே தேவை.",
  "v.pv":"P இன் நிலை வெக்டர்","v.pq":"வெக்டர் PQ",
  "ex.robot":"🦾 தொழிற்சாலையில் ரோபோ கை","robot.P":"இப்போது பிடிக்கும் முனை","robot.Q":"எடுக்க வேண்டிய பெட்டி","t3.robot":"கேளுங்கள்: ரோபோ கையின் அடிப்பகுதி ஆதி O. பிடிக்கும் முனை OP = {op} இல், பெட்டி OQ = {oq} இல் உள்ளன. எந்த வெக்டர் முனையைப் பெட்டிக்குக் கொண்டு செல்லும்? (PQ = OQ − OP = {pq}, நீளம் {d} {u}.)","t6":"நிலை வெக்டர்கள்: ஆதி O இலிருந்து OP = {op}, OQ = {oq}. கழியுங்கள்: PQ = OQ − OP = {pq}, |PQ| = {d} {u}.","t7":"வெக்டர் வடிவில் பிரிவு சூத்திரம்: a, b என்பவை A, B இன் நிலை வெக்டர்கள் எனில், AB ஐ m : n இல் உட்புறமாகப் பிரிக்கும் புள்ளி r = (m·b + n·a) ÷ (m + n); நடுப்புள்ளி (a + b) ÷ 2.","q7":"A, B புள்ளிகளின் நிலை வெக்டர்கள் a = {a}, b = {b}. வெக்டர் AB ஐயும், AB ஐ {m} : {n} விகிதத்தில் உட்புறமாகப் பிரிக்கும் புள்ளியின் நிலை வெக்டரையும் காண்க.",
  "name":"முப்பரிமாண வடிவியல்: தூரம், பிரிவு சூத்திரம்",
  "fsub":"P(x₁, y₁, z₁), Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²); R, PQ-ஐ m : n விகிதத்தில் பிரிக்கிறது",
  "idea":"வெளியில் ஒவ்வொரு புள்ளிக்கும் மூன்று எண்கள் தேவை: x வழியே, y வழியே, மேலே z. இருபரிமாணத் தூர, பிரிவு சூத்திரங்களில் z உறுப்பு மட்டும் சேர்கிறது: இது இருமுறை பயன்படுத்திய பித்தாகரஸ்.",
  "p.x1":"P: x₁","p.y1":"P: y₁","p.z1":"P: z₁","p.x2":"Q: x₂","p.y2":"Q: y₂","p.z2":"Q: z₂","p.m":"விகிதம் m","p.n":"விகிதம் n",
  "ex.drone":"🚁 அறையில் ட்ரோன்","ex.building":"🏢 கட்டடத்தின் மூலைகள்","ex.flight":"✈️ விமானப் பாதை","ex.molecule":"🧂 உப்புப் படிகத்தில் அயனிகள்",
  "drone.P":"மின்னேற்றத் தளம்","drone.Q":"கூரை விளக்கு","building.P":"அடி மூலை","building.Q":"மேல் மூலை","flight.P":"புறப்படும் இடம்","flight.Q":"உயரத்தில் புள்ளி","molecule.P":"அயனி A","molecule.Q":"அயனி B",
  "v.f":"தரையில் இடைவெளி","v.d":"தூரம் PQ","v.R":"R (PQ-ஐ m : n-இல் பிரிக்கும்)","v.mid":"நடுப்புள்ளி",
  "t1":"P = ({p}), Q = ({q}). அவற்றுக்கு இடையிலான படிகள் Δx = {dx}, Δy = {dy}, Δz = {dz} {u}.",
  "t2":"ஏன்: தரையில் இடைவெளி √(Δx² + Δy²) = {f} {u}. பிறகு {dz} {u} மேலே சென்று மீண்டும் பித்தாகரஸ்: PQ = √({f}² + {dz}²) = {d} {u}.",
  "t3.drone":"கேளுங்கள்: ட்ரோன் {P}-இலிருந்து {Q}-க்கு நேராகப் பறக்கிறது. பயணம் எவ்வளவு நீளம், பாதி வழி எங்கே? ({d} {u}, ({mid})-இல்.)",
  "t3.building":"கேளுங்கள்: கட்டடத்தின் உள்ளே ஒரு கம்பி {P}-இலிருந்து {Q} வரை செல்கிறது. அதன் நீளம் என்ன? ({d} {u}: எந்த விளிம்பையும் விட நீளம்.)",
  "t3.flight":"கேளுங்கள்: விமானம் தரைக்கு மேல் {f} {u} கடக்கும்போது {dz} {u} உயர்கிறது. பாதை {f}-க்கு அருகிலா, {dz} {u}-க்கு அருகிலா? (அது {d} {u}.)",
  "t3.molecule":"கேளுங்கள்: கனசதுரத்தின் நீண்ட மூலைவிட்டத்தில் அயனிகள் {d} {u} இடைவெளியில் உள்ளன. அவற்றின் நடுப்புள்ளி எங்கே? (({mid})-இல், கனசதுரத்தின் மையத்தில்.)",
  "t4":"பிரிவு சூத்திரம்: R = (m·Q + n·P) ÷ (m + n). m : n = {m} : {n} எனில் R = ({r}): இது P-இலிருந்து Q வழியில் {fr} பங்கு.",
  "q1":"பலகையில்: P({p}), Q({q}), {u}-இல். PQ-ஐயும், PQ-ஐ {m} : {n} விகிதத்தில் பிரிக்கும் புள்ளி R-ஐயும் காண்க.",
  "q2":"ஒரு ட்ரோன் A({a})-இலிருந்து B({b})-க்கு நேராகப் பறக்கிறது (m-இல்). அது எவ்வளவு தூரம் பறக்கிறது?",
  "q3":"A({a})-இலிருந்து B({b}) வரையிலான கோட்டை {m} : {n} விகிதத்தில் உட்புறமாகப் பிரிக்கும் புள்ளியைக் காண்க.",
  "q4":"மூன்று ட்ரோன்கள் A({a}), B({b}), C({c})-இல் உள்ளன. கேமரா ட்ரோன் இந்த முக்கோணத்தின் நடுக்கோட்டு மையத்துக்குச் செல்கிறது. அது எங்கே?",
  "s4a":"நடுக்கோட்டு மையம் G = ((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3, (z₁ + z₂ + z₃) ÷ 3).",
  "p.div":"பிரிவு","v.Re":"R (PQ ஐ m : n இல் வெளிப்புறமாகப் பிரிக்கிறது)","noR":"இல்லை: m = n எனில் புள்ளி முடிவிலியில் இருக்கும்","v.oct":"புள்ளிகள் எங்கே உள்ளன","t4e":"வெளிப்பிரிவு: R = (m·Q − n·P) ÷ (m − n). m : n = {m} : {n} எனில் R = ({r}) கோடு PQ மீது உள்ளது, ஆனால் கோட்டுத்துண்டுக்கு வெளியே, பெரிய பகுதியின் பக்கம்.","t4inf":"m = n எனில் வெளிப்புறப் புள்ளி இல்லை: m − n = 0, எனவே R முடிவிலியில் இருக்கும்.","t5":"P({p}) இன் குறிகள் {s}; எனவே அது {o} உள்ளது. ஆய அச்சுத் தளங்கள் XY (z = 0), YZ (x = 0), ZX (y = 0) வெளியை 8 எண்மங்களாகப் பிரிக்கின்றன.","c.origin":"ஆதியில்","c.axis":"{a}-அச்சின் மீது","c.plane":"{pl}-தளத்தின் மீது","c.oct":"எண்மம் {o} இல்","q5":"A({a}), B({b}) வழியாகச் செல்லும் கோட்டை {m} : {n} விகிதத்தில் வெளிப்புறமாகப் பிரிக்கும் புள்ளியைக் காண்க.","q6":"A({a}), B({b}), C({c}) புள்ளிகள் எங்கே உள்ளன: எந்த எண்மத்தில், அல்லது எந்த ஆயத் தளத்தின் மீது?","s6a":"(x, y, z) இன் குறிகளைப் பாருங்கள்: எண்மங்கள் 1–4 இல் z > 0, (x, y) க்கு வரிசை (+, +), (−, +), (−, −), (+, −); எண்மங்கள் 5–8 இல் இதே வரிசை z < 0 உடன். ஓர் ஆயத்தொலை பூச்சியம் எனில் புள்ளி ஒரு தளத்தின் மீது உள்ளது.","und.ext":"வெளிப்பிரிவு",
  "q1e":"பலகையில்: P({p}), Q({q}), {u} இல். PQ ஐயும், PQ ஐ {m} : {n} விகிதத்தில் வெளிப்புறமாகப் பிரிக்கும் புள்ளி R ஐயும் காண்க."
 },
 kn:{
   "sw.ex_drone":"ಒಂದು ಡ್ರೋನ್ ತನ್ನ ಚಾರ್ಜಿಂಗ್ ಪ್ಯಾಡ್ P({P}) ನಿಂದ ಛಾವಣಿಯ ದೀಪ Q({Q}) ವರೆಗೆ ಹಾರುತ್ತದೆ.","sw.ex_building":"ಒಂದು ತಂತಿ ಕಟ್ಟಡದ ಒಳಗೆ ಕೆಳಗಿನ ಮೂಲೆ P({P}) ನಿಂದ ಮೇಲಿನ ಮೂಲೆ Q({Q}) ವರೆಗೆ ಹೋಗುತ್ತದೆ.","sw.ex_flight":"ಒಂದು ವಿಮಾನ P({P}) ನಲ್ಲಿ ಹಾರಿ ಪ್ರಯಾಣದ ಎತ್ತರದ ಬಿಂದು Q({Q}) ವರೆಗೆ ಏರುತ್ತದೆ.","sw.ex_molecule":"ಉಪ್ಪಿನ ಹರಳಿನಲ್ಲಿ ಅಯಾನು A, P({P}) ನಲ್ಲಿ ಮತ್ತು ಅಯಾನು B, Q({Q}) ನಲ್ಲಿ ಇದೆ.","sw.ex_robot":"ರೋಬೋಟ್ ತೋಳಿನ ಹಿಡಿಕೆ P({P}) ನಲ್ಲಿ ಮತ್ತು ಒಂದು ಪೆಟ್ಟಿಗೆ Q({Q}) ನಲ್ಲಿ ಇದೆ.","sw.nums":"ಮೂರು ಸಂಖ್ಯೆಗಳು ಉದ್ದಕ್ಕೆ, ಅಡ್ಡಕ್ಕೆ ಮತ್ತು ಮೇಲಕ್ಕೆ, {u} ನಲ್ಲಿ ({un}).","sw.un_m":"m = ಮೀಟರ್","sw.un_km":"km = ಕಿಲೋಮೀಟರ್","sw.un_A":"Å = ಆಂಗ್‌ಸ್ಟ್ರಾಮ್, ಪರಮಾಣುಗಳಿಗೆ ತುಂಬಾ ಚಿಕ್ಕ ಮಾನಗಳು","sw.idea":"ಆಕಾಶದಲ್ಲಿ ಪ್ರತಿ ಬಿಂದುವಿಗೆ <b>ಮೂರು</b> ಸಂಖ್ಯೆಗಳು ಬೇಕು. ನೇರ ರೇಖೆಯ ದೂರ ಎಂದರೆ <b>ಪೈಥಾಗರಸ್ ಅನ್ನು ಎರಡು ಬಾರಿ ಬಳಸುವುದು</b>: ಒಮ್ಮೆ ನೆಲದ ಮೇಲೆ, ಒಮ್ಮೆ ಮೇಲಕ್ಕೆ.","sw.stepsUp":"P ಯಿಂದ Q ಗೆ ಹೆಜ್ಜೆಗಳು: {a}, {b} ಮತ್ತು {c} ಮೇಲಕ್ಕೆ. ನೆಲದ ಅಂತರ: ({x2} + {y2}) ರ ವರ್ಗಮೂಲ {q} {f} {u}.","sw.stepsDown":"P ಯಿಂದ Q ಗೆ ಹೆಜ್ಜೆಗಳು: {a}, {b} ಮತ್ತು {c} ಕೆಳಕ್ಕೆ. ನೆಲದ ಅಂತರ: ({x2} + {y2}) ರ ವರ್ಗಮೂಲ {q} {f} {u}.","sw.climb":"ಏರಿಕೆಯನ್ನು ಸೇರಿಸು: ({f}² + {z2}) ರ ವರ್ಗಮೂಲ {q} <b>{d} {u}</b>.","sw.same":"P ಮತ್ತು Q ಒಂದೇ ಬಿಂದು.","sw.inf":"m = n ಆದಾಗ ರೇಖೆಯನ್ನು ಹಾಗೆ ವಿಭಜಿಸುವ ಹೊರಗಿನ ಬಿಂದು ಯಾವುದೂ ಇಲ್ಲ: ಅದು ಅನಂತ ದೂರದಲ್ಲಿರುತ್ತದೆ.","sw.ext":"R ರೇಖೆಯನ್ನು ಖಂಡದ <b>ಹೊರಗಿನಿಂದ</b> {m} : {n} ರಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ: R = ({R}), ರೇಖೆಯ ಮೇಲೆ {end} ತುದಿಯ ಆಚೆ.","sw.half":"ಮಧ್ಯ ಬಿಂದು R = ({R}).","sw.frac":"R ಎಂಬುದು P ಯಿಂದ Q ಗೆ ಹಾದಿಯ {m}/{mn} ಭಾಗದಲ್ಲಿದೆ: R = ({R}).","sw.try":"ಮಾಡಿ ನೋಡು: ಮೇಲಿನ ಎರಡೂ ಸಂಖ್ಯೆಗಳನ್ನು (z) 0 ಮಾಡು. ಸಮಸ್ಯೆ ಒಂದು ಚಪ್ಪಟೆ ನಕ್ಷೆಯಾಗುತ್ತದೆ, ಪೈಥಾಗರಸ್ ಒಮ್ಮೆ ಮಾತ್ರ ಸಾಕು.",
  "v.pv":"P ಯ ಸ್ಥಾನ ಸದಿಶ","v.pq":"ಸದಿಶ PQ",
  "ex.robot":"🦾 ಕಾರ್ಖಾನೆಯಲ್ಲಿ ರೋಬೋ ತೋಳು","robot.P":"ಈಗ ಹಿಡಿಯುವ ತುದಿ","robot.Q":"ಎತ್ತಬೇಕಾದ ಪೆಟ್ಟಿಗೆ","t3.robot":"ಕೇಳಿ: ರೋಬೋ ತೋಳಿನ ಬುಡ ಮೂಲಬಿಂದು O. ಹಿಡಿಯುವ ತುದಿ OP = {op} ನಲ್ಲಿ, ಪೆಟ್ಟಿಗೆ OQ = {oq} ನಲ್ಲಿ ಇವೆ. ಯಾವ ಸದಿಶ ತುದಿಯನ್ನು ಪೆಟ್ಟಿಗೆಗೆ ಒಯ್ಯುತ್ತದೆ? (PQ = OQ − OP = {pq}, ಉದ್ದ {d} {u}.)","t6":"ಸ್ಥಾನ ಸದಿಶಗಳು: ಮೂಲಬಿಂದು O ನಿಂದ OP = {op}, OQ = {oq}. ಕಳೆಯಿರಿ: PQ = OQ − OP = {pq}, |PQ| = {d} {u}.","t7":"ಸದಿಶ ರೂಪದಲ್ಲಿ ವಿಭಜನ ಸೂತ್ರ: a, b ಗಳು A, B ಯ ಸ್ಥಾನ ಸದಿಶಗಳಾದರೆ, AB ಯನ್ನು m : n ನಲ್ಲಿ ಆಂತರಿಕವಾಗಿ ವಿಭಜಿಸುವ ಬಿಂದು r = (m·b + n·a) ÷ (m + n); ಮಧ್ಯಬಿಂದು (a + b) ÷ 2.","q7":"A, B ಬಿಂದುಗಳ ಸ್ಥಾನ ಸದಿಶಗಳು a = {a}, b = {b}. ಸದಿಶ AB ಮತ್ತು AB ಯನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ಆಂತರಿಕವಾಗಿ ವಿಭಜಿಸುವ ಬಿಂದುವಿನ ಸ್ಥಾನ ಸದಿಶ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ತ್ರಿಆಯಾಮ ರೇಖಾಗಣಿತ: ದೂರ ಮತ್ತು ವಿಭಜನಾ ಸೂತ್ರ",
  "fsub":"P(x₁, y₁, z₁), Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²); R, PQ ಅನ್ನು m : n ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ",
  "idea":"ಅಂತರಿಕ್ಷದಲ್ಲಿ ಪ್ರತಿ ಬಿಂದುವಿಗೆ ಮೂರು ಸಂಖ್ಯೆಗಳು ಬೇಕು: x ಉದ್ದಕ್ಕೆ, y ಉದ್ದಕ್ಕೆ, ಮೇಲಕ್ಕೆ z. ದ್ವಿಆಯಾಮ ದೂರ ಮತ್ತು ವಿಭಜನಾ ಸೂತ್ರಗಳಿಗೆ z ಪದ ಮಾತ್ರ ಸೇರುತ್ತದೆ: ಇದು ಎರಡು ಬಾರಿ ಬಳಸಿದ ಪೈಥಾಗೊರಸ್.",
  "p.x1":"P: x₁","p.y1":"P: y₁","p.z1":"P: z₁","p.x2":"Q: x₂","p.y2":"Q: y₂","p.z2":"Q: z₂","p.m":"ಅನುಪಾತ m","p.n":"ಅನುಪಾತ n",
  "ex.drone":"🚁 ಕೋಣೆಯಲ್ಲಿ ಡ್ರೋನ್","ex.building":"🏢 ಕಟ್ಟಡದ ಮೂಲೆಗಳು","ex.flight":"✈️ ವಿಮಾನದ ಹಾರಾಟ ಪಥ","ex.molecule":"🧂 ಉಪ್ಪಿನ ಹರಳಿನಲ್ಲಿ ಅಯಾನುಗಳು",
  "drone.P":"ಚಾರ್ಜಿಂಗ್ ಪ್ಯಾಡ್","drone.Q":"ಚಾವಣಿಯ ದೀಪ","building.P":"ಕೆಳಗಿನ ಮೂಲೆ","building.Q":"ಮೇಲಿನ ಮೂಲೆ","flight.P":"ಹೊರಡುವ ಸ್ಥಳ","flight.Q":"ಎತ್ತರದ ಬಿಂದು","molecule.P":"ಅಯಾನು A","molecule.Q":"ಅಯಾನು B",
  "v.f":"ನೆಲದ ಮೇಲಿನ ಅಂತರ","v.d":"ದೂರ PQ","v.R":"R (PQ ಅನ್ನು m : n ನಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ)","v.mid":"ಮಧ್ಯಬಿಂದು",
  "t1":"P = ({p}), Q = ({q}). ಅವುಗಳ ನಡುವಿನ ಹೆಜ್ಜೆಗಳು Δx = {dx}, Δy = {dy}, Δz = {dz} {u}.",
  "t2":"ಏಕೆ: ನೆಲದ ಮೇಲೆ ಅಂತರ √(Δx² + Δy²) = {f} {u}. ನಂತರ {dz} {u} ಮೇಲೆ ಹೋಗಿ ಮತ್ತೆ ಪೈಥಾಗೊರಸ್ ಬಳಸಿ: PQ = √({f}² + {dz}²) = {d} {u}.",
  "t3.drone":"ಕೇಳಿ: ಡ್ರೋನ್ {P} ಯಿಂದ {Q} ಗೆ ನೇರವಾಗಿ ಹಾರುತ್ತದೆ. ಹಾರಾಟ ಎಷ್ಟು ಉದ್ದ, ಅರ್ಧ ದಾರಿ ಎಲ್ಲಿ? ({d} {u}, ({mid}) ನಲ್ಲಿ.)",
  "t3.building":"ಕೇಳಿ: ಕಟ್ಟಡದ ಒಳಗೆ ಒಂದು ತಂತಿ {P} ಯಿಂದ {Q} ವರೆಗೆ ಹೋಗುತ್ತದೆ. ಅದರ ಉದ್ದ ಎಷ್ಟು? ({d} {u}: ಯಾವುದೇ ಅಂಚಿಗಿಂತ ಉದ್ದ.)",
  "t3.flight":"ಕೇಳಿ: ವಿಮಾನ ನೆಲದ ಮೇಲೆ {f} {u} ಕ್ರಮಿಸುವಾಗ {dz} {u} ಮೇಲೇರುತ್ತದೆ. ಪಥ {f} ಗೆ ಹತ್ತಿರವೇ, {dz} {u} ಗೆ ಹತ್ತಿರವೇ? (ಅದು {d} {u}.)",
  "t3.molecule":"ಕೇಳಿ: ಘನದ ಉದ್ದ ಕರ್ಣದ ಮೇಲೆ ಅಯಾನುಗಳು {d} {u} ಅಂತರದಲ್ಲಿವೆ. ಅವುಗಳ ನಡುವಿನ ಮಧ್ಯಬಿಂದು ಎಲ್ಲಿ? (({mid}) ನಲ್ಲಿ, ಘನದ ಕೇಂದ್ರದಲ್ಲಿ.)",
  "t4":"ವಿಭಜನಾ ಸೂತ್ರ: R = (m·Q + n·P) ÷ (m + n). m : n = {m} : {n} ಆದಾಗ R = ({r}): ಇದು P ಯಿಂದ Q ದಾರಿಯ {fr} ಭಾಗ.",
  "q1":"ಫಲಕದಲ್ಲಿ: P({p}), Q({q}), {u} ನಲ್ಲಿ. PQ ಮತ್ತು PQ ಅನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುವ ಬಿಂದು R ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಡ್ರೋನ್ A({a}) ಯಿಂದ B({b}) ಗೆ ನೇರವಾಗಿ ಹಾರುತ್ತದೆ (m ನಲ್ಲಿ). ಅದು ಎಷ್ಟು ದೂರ ಹಾರುತ್ತದೆ?",
  "q3":"A({a}) ಯಿಂದ B({b}) ವರೆಗಿನ ರೇಖೆಯನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ಒಳಗಿನಿಂದ ವಿಭಜಿಸುವ ಬಿಂದುವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಮೂರು ಡ್ರೋನ್‌ಗಳು A({a}), B({b}), C({c}) ನಲ್ಲಿವೆ. ಕ್ಯಾಮೆರಾ ಡ್ರೋನ್ ಈ ತ್ರಿಭುಜದ ಗುರುತ್ವ ಕೇಂದ್ರಕ್ಕೆ ಹೋಗುತ್ತದೆ. ಅದು ಎಲ್ಲಿದೆ?",
  "s4a":"ಗುರುತ್ವ ಕೇಂದ್ರ G = ((x₁ + x₂ + x₃) ÷ 3, (y₁ + y₂ + y₃) ÷ 3, (z₁ + z₂ + z₃) ÷ 3).",
  "p.div":"ವಿಭಜನೆ","v.Re":"R (PQ ಅನ್ನು m : n ನಲ್ಲಿ ಬಾಹ್ಯವಾಗಿ ವಿಭಜಿಸುತ್ತದೆ)","noR":"ಇಲ್ಲ: m = n ಆದರೆ ಬಿಂದು ಅನಂತದಲ್ಲಿರುತ್ತದೆ","v.oct":"ಬಿಂದುಗಳು ಎಲ್ಲಿವೆ","t4e":"ಬಾಹ್ಯ ವಿಭಜನೆ: R = (m·Q − n·P) ÷ (m − n). m : n = {m} : {n} ಆದಾಗ R = ({r}) ರೇಖೆ PQ ಮೇಲಿದೆ, ಆದರೆ ರೇಖಾಖಂಡದ ಹೊರಗೆ, ದೊಡ್ಡ ಭಾಗದ ಕಡೆ.","t4inf":"m = n ಆದರೆ ಬಾಹ್ಯ ಬಿಂದು ಇರುವುದಿಲ್ಲ: m − n = 0, ಆದ್ದರಿಂದ R ಅನಂತದಲ್ಲಿರುತ್ತದೆ.","t5":"P({p}) ಯ ಚಿಹ್ನೆಗಳು {s}, ಆದ್ದರಿಂದ ಅದು {o} ಇದೆ. ನಿರ್ದೇಶಾಂಕ ಸಮತಲಗಳು XY (z = 0), YZ (x = 0), ZX (y = 0) ಆಕಾಶವನ್ನು 8 ಅಷ್ಟಮಾಂಶಗಳಾಗಿ ವಿಭಜಿಸುತ್ತವೆ.","c.origin":"ಮೂಲಬಿಂದುವಿನಲ್ಲಿ","c.axis":"{a}-ಅಕ್ಷದ ಮೇಲೆ","c.plane":"{pl}-ಸಮತಲದ ಮೇಲೆ","c.oct":"ಅಷ್ಟಮಾಂಶ {o} ರಲ್ಲಿ","q5":"A({a}) ಮತ್ತು B({b}) ಮೂಲಕ ಹೋಗುವ ರೇಖೆಯನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ಬಾಹ್ಯವಾಗಿ ವಿಭಜಿಸುವ ಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"A({a}), B({b}) ಮತ್ತು C({c}) ಬಿಂದುಗಳು ಎಲ್ಲಿವೆ: ಯಾವ ಅಷ್ಟಮಾಂಶದಲ್ಲಿ, ಅಥವಾ ಯಾವ ನಿರ್ದೇಶಾಂಕ ಸಮತಲದ ಮೇಲೆ?","s6a":"(x, y, z) ಚಿಹ್ನೆಗಳನ್ನು ನೋಡಿ: ಅಷ್ಟಮಾಂಶ 1–4 ರಲ್ಲಿ z > 0, (x, y) ಗೆ ಕ್ರಮ (+, +), (−, +), (−, −), (+, −); ಅಷ್ಟಮಾಂಶ 5–8 ರಲ್ಲಿ ಇದೇ ಕ್ರಮ z < 0 ಜೊತೆ. ಯಾವುದಾದರೂ ನಿರ್ದೇಶಾಂಕ ಸೊನ್ನೆಯಾದರೆ ಬಿಂದು ಒಂದು ಸಮತಲದ ಮೇಲಿದೆ.","und.ext":"ಬಾಹ್ಯ ವಿಭಜನೆ",
  "q1e":"ಫಲಕದಲ್ಲಿ: P({p}) ಮತ್ತು Q({q}), {u} ನಲ್ಲಿ. PQ ಮತ್ತು PQ ಅನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ಬಾಹ್ಯವಾಗಿ ವಿಭಜಿಸುವ ಬಿಂದು R ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, c3b = route-boost words, midw = midpoint words
kw:{
  en:{law:["3d geometry","3d distance","3-d","three dimensional","three-dimensional","in space","z-axis","z axis","octant","x, y, z","section formula in 3d","external division","divides externally","externally","octants"],
    ex:{drone:["drone","quadcopter"],building:["corners of a building","building corner","opposite corners","cuboid building"],flight:["flight path","plane flies","aircraft path","take-off"],molecule:["salt crystal","unit cell","ions in","crystal lattice","molecule in space"],robot:["robot arm","robotic arm","gripper"]},
    param:{m:["ratio"]},
    c3b:["3d geometry","3d distance","in 3d"," 3d ","3-d","three dimensional","three-dimensional","z-axis","octant","position vector","section formula in vector form"],midw:["midpoint","halfway","mid-point"],extw:["externally","external division","external ratio"]},
  es:{law:["geometría en 3d","geometría en el espacio","tridimensional","en el espacio","eje z","octante","división externa","externamente"],
    ex:{drone:["dron"],building:["esquinas de un edificio","esquina del edificio","esquinas opuestas"],flight:["ruta de un avión","trayectoria de vuelo","ruta de vuelo"],molecule:["cristal de sal","celda unidad","iones en"],robot:["brazo robótico","brazo robot","pinza"]},
    param:{m:["razón"]},
    c3b:["geometría en 3d","geometría en el espacio","tridimensional","en 3d","distancia en 3d","eje z","octante","vector de posición","vectores de posición"],midw:["punto medio","mitad"],extw:["externamente","división externa"]},
  hi:{law:["त्रिविमीय","तीन विमा","त्रि-आयामी","अष्टांश","z-अक्ष","बाह्य विभाजन","बाह्यतः"],
    ex:{drone:["ड्रोन"],building:["इमारत के कोने","भवन के कोने"],flight:["उड़ान पथ","विमान"],molecule:["नमक के क्रिस्टल","क्रिस्टल","आयन"],robot:["रोबोट"]},
    param:{m:["अनुपात"]},
    c3b:["त्रिविमीय","तीन विमा","त्रि-आयामी","अष्टांश","स्थिति सदिश"],midw:["मध्यबिंदु","मध्य बिंदु"],extw:["बाह्य","बाह्यतः"]},
  te:{law:["త్రిమితీయ","మూడు కొలతల","అష్టాంశ","z-అక్షం","బాహ్య విభజన","బాహ్యంగా"],
    ex:{drone:["డ్రోన్"],building:["భవనం మూల","భవన మూల"],flight:["విమాన మార్గ","విమానం"],molecule:["ఉప్పు స్ఫటిక","స్ఫటికం","అయాన్"],robot:["రోబో"]},
    param:{m:["నిష్పత్తి"]},
    c3b:["త్రిమితీయ","మూడు కొలతల","అష్టాంశ","స్థాన సదిశ"],midw:["మధ్యబిందువు","మధ్య బిందువు"],extw:["బాహ్య"]},
  ta:{law:["முப்பரிமாண","மூன்று பரிமாண","எண்மம்","z-அச்சு","வெளிப்புறமாகப் பிரிக்கும்","வெளிப்பிரிவு"],
    ex:{drone:["ட்ரோன்"],building:["கட்டடத்தின் மூலை","கட்டட மூலை"],flight:["விமானப் பாதை","விமானம்"],molecule:["உப்புப் படிக","படிகத்தில்","அயனி"],robot:["ரோபோ"]},
    param:{m:["விகிதம்"]},
    c3b:["முப்பரிமாண","மூன்று பரிமாண","நிலை வெக்டர்"],midw:["நடுப்புள்ளி"],extw:["வெளிப்புறமாக","வெளிப்பிரிவு"]},
  kn:{law:["ತ್ರಿಆಯಾಮ","ಮೂರು ಆಯಾಮ","ಅಷ್ಟಮಾಂಶ","z-ಅಕ್ಷ","ಬಾಹ್ಯ ವಿಭಜನೆ","ಬಾಹ್ಯವಾಗಿ"],
    ex:{drone:["ಡ್ರೋನ್"],building:["ಕಟ್ಟಡದ ಮೂಲೆ"],flight:["ಹಾರಾಟ ಪಥ","ವಿಮಾನ"],molecule:["ಉಪ್ಪಿನ ಹರಳ","ಹರಳಿನ","ಅಯಾನು"],robot:["ರೋಬೋ"]},
    param:{m:["ಅನುಪಾತ"]},
    c3b:["ತ್ರಿಆಯಾಮ","ಮೂರು ಆಯಾಮ","ಸ್ಥಾನ ಸದಿಶ"],midw:["ಮಧ್ಯಬಿಂದು"],extw:["ಬಾಹ್ಯ"]}
}
});
})(window.TB);
