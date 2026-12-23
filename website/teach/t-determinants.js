// Determinants & Area of a Triangle — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='determinants', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GAT=function(p,r,ex){ return [tx('g1',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d),e:fmt(r.e),f:fmt(r.f)}),tx('g2',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d)})]; }, GAP=function(p,r,ex){ return []; };
const MODES=['ad − bc','x = Δₓ/Δ','½|Δ|','|A| 3 × 3','A⁻¹'];   // area scale factor · Cramer's rule · triangle area / collinear · 3 × 3 by cofactors · inverse by the adjoint
const det2=(p,q,r,s)=>p*s-q*r, M2=M=>`[${M.map(row=>row.map(v=>fmt(v,3)).join(', ')).join('; ')}]`;
// 3 × 3: A = [a b e; c d f; g h i] (the augmented matrix of the two equations, with a third row)
const minors3=A=>[0,1,2].map(j=>{ const k=[0,1,2].filter(x=>x!==j); return det2(A[1][k[0]],A[1][k[1]],A[2][k[0]],A[2][k[1]]); });
const md=v=>Math.max(0,MODES.indexOf(v));   // any unknown choice → ad − bc
const LOOK={turn:{ic:'🎮',col:'#29b6f6'},stall:{ic:'🍎',col:'#ef5350'},map:{ic:'🗺️',col:'#66bb6a'},poles:{ic:'💡',col:'#ffb300'},press:{ic:'🏭',col:'#7e57c2'}};
const pt=(x,y)=>`(${fmt(x)}, ${fmt(y)})`;
const nice=s=>{ const p=Math.pow(10,Math.floor(Math.log10(s))), m=s/p; return (m<=1?1:m<=2?2:m<=5?5:10)*p; };
TB.topic({
id:ID, subj:'math', ord:91, short:"Δ = ad − bc",
hint:[],
// determinant / Cramer / collinear words (any language) beat Linear Equations' x-y equation boost, Coordinate Geometry's (x, y) boost and Heron's area words
route:[{re:'determinant|\\bcramer|collinear|\\bdet\\s*\\(|\\|\\s*a\\s*\\|', kw:'dw', s:24}],
formula:'Δ = |a b; c d| = ad − bc',
params:{ a:{l:'p.a',u:'',min:-10,max:10,step:0.5}, b:{l:'p.b',u:'',min:-10,max:10,step:0.5},
         c:{l:'p.c',u:'',min:-10,max:10,step:0.5}, d:{l:'p.d',u:'',min:-10,max:10,step:0.5},
         e:{l:'p.e',u:'',min:-50,max:500,step:0.5}, f:{l:'p.f',u:'',min:-50,max:500,step:0.5},
         g:{l:'p.g',u:'',min:-10,max:10,step:0.5}, h:{l:'p.h',u:'',min:-10,max:10,step:0.5}, i:{l:'p.i',u:'',min:-10,max:10,step:0.5},
         m:{l:'p.m',choice:MODES} },
examples:[
  {id:'stall',set:{a:2,b:1,c:1,d:3,e:250,f:250,g:1,h:2,i:3,m:MODES[1]}},
  {id:'map',set:{a:4,b:2,c:1,d:5,e:1,f:1,g:2,h:1,i:3,m:MODES[2]}},
  {id:'poles',set:{a:2,b:4,c:1,d:2,e:0,f:1,g:1,h:1,i:1,m:MODES[2]}},
  {id:'press',set:{a:2,b:1,c:0.5,d:1.5,e:0,f:0,g:1,h:0,i:2,m:MODES[0]}},
  {id:'turn',set:{a:0,b:-1,c:1,d:0,e:1,f:2,g:1,h:0,i:1,m:MODES[0]}}
],
calc(p){ const g=(k,lo,hi,df)=>{ const v=+p[k]; return isFinite(v)?clamp(v,lo,hi):df; };
  const a=g('a',-10,10,1), b=g('b',-10,10,0), c=g('c',-10,10,0), d=g('d',-10,10,1), e=g('e',-50,500,0), f=g('f',-50,500,0), m=md(p.m);
  const D=a*d-b*c, Dx=e*d-b*f, Dy=a*f-e*c, z=Math.abs(D)<1e-9;
  const x=z?NaN:Dx/D, y=z?NaN:Dy/D, same=z&&Math.abs(Dx)<1e-9&&Math.abs(Dy)<1e-9;
  const P=[e,f], Q=[e+a,f+c], R=[e+b,f+d], A=Math.abs(D)/2;
  const G=g('g',-10,10,1), Hh=g('h',-10,10,0), I=g('i',-10,10,1), A3=[[a,b,e],[c,d,f],[G,Hh,I]], mi=minors3(A3), cof=[mi[0],-mi[1],mi[2]], D3=a*cof[0]+b*cof[1]+e*cof[2];
  const adj=[[d,-b],[-c,a]], inv=z?null:adj.map(row=>row.map(v=>v/D));
  return {a,b,c,d,e,f,m,D,Dx,Dy,z,x,y,same,P,Q,R,A,S:Math.abs(D),A3,mi,cof,D3,adj,inv}; },
vals(p,r,ex){ const D=['Δ = ad − bc',`${fmt(r.a)} × ${fmt(r.d)} − ${fmt(r.b)} × ${fmt(r.c)} = ${fmt(r.D)}`];
  if(r.m===3) return [[tx('v.mode'),tx('m.3')],['A',M2(r.A3)],['M₁₁, M₁₂, M₁₃',r.mi.map(v=>fmt(v)).join(', ')],['C₁₁, C₁₂, C₁₃',r.cof.map(v=>fmt(v)).join(', ')],['|A|',fmt(r.D3)],['|Aᵀ|',fmt(r.D3)]];
  if(r.m===4) return [[tx('v.mode'),tx('m.4')],['A',M2([[r.a,r.b],[r.c,r.d]])],D,[tx('c.adj'),M2(r.adj)],['A⁻¹',r.z?tx('c.sing'):M2(r.inv)],
    ['X = A⁻¹B',r.z?'—':`x = ${fmt(r.x)}, y = ${fmt(r.y)}`]];
  if(r.m===1) return [[tx('v.mode'),tx('m.1')],D,['Δₓ = ed − bf',fmt(r.Dx)],['Δᵧ = af − ec',fmt(r.Dy)],
    [tx('v.sol'),r.z?tx(r.same?'v.many':'v.none'):`x = ${fmt(r.x)}, y = ${fmt(r.y)}`]];
  if(r.m===2) return [[tx('v.mode'),tx('m.2')],[tx('v.pts'),`${pt(...r.P)} ${pt(...r.Q)} ${pt(...r.R)}`],D,
    [tx('v.area'),fmt(r.A)+' '+exT(this,ex,'u')],[tx('v.col'),tx(r.z?'v.yes':'v.no')]];
  return [[tx('v.mode'),tx('m.0')],['A',`[${fmt(r.a)} ${fmt(r.b)}; ${fmt(r.c)} ${fmt(r.d)}]`],D,[tx('v.scale'),'× '+fmt(r.S)],
    [tx('v.orient'),tx(r.z?'v.flat':r.D>0?'v.keep':'v.flip')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=v=>fmt(v).replace(/^-/,'−'), P=v=>v<0?'('+f(v)+')':f(v), out=[], S=(k,v)=>tx('sw.'+k,v), q=(v,w)=>S(w+(v===1?'1':'N'),{n:f(v)}), dl=`${P(r.a)} × ${P(r.d)} − ${P(r.b)} × ${P(r.c)} = <b>${f(r.D)}</b>`;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['stall','map','poles','press','turn'].includes(ex.id)?ex.id:'turn';
  out.push(S(id,{A1:q(r.a,'apple'),B1:q(r.b,'banana'),A2:q(r.c,'apple'),B2:q(r.d,'banana'),e:f(r.e),f:f(r.f),P:pt(...r.P),Q:pt(...r.Q),R:pt(...r.R),a:f(r.a),b:f(r.b),c:f(r.c),d:f(r.d)}));
  out.push(S('idea'));
  if(r.m===3){ out.push(S('m3a'));
    out.push(S('m3b',{a:f(r.a),c0:P(r.cof[0]),b:P(r.b),c1:P(r.cof[1]),e:P(r.e),c2:P(r.cof[2]),D:f(r.D3)}));
    out.push(S('try3')); return out; }
  out.push(S(r.m===2?'deltaM2':'delta',{dl}));
  if(r.m===1) out.push(r.z?S(r.same?'zMany':'zNone'):S(ex.id==='stall'?'cramerStall':'cramer',{Dx:f(r.Dx),D:P(r.D),x:f(r.x),Dy:f(r.Dy),y:f(r.y)}));
  else if(r.m===2) out.push(r.z?S('line'):S('area',{A:fmt(r.A),u:exT(this,ex,'u')||S('squ')}));
  else if(r.m===4) out.push(r.z?S('noInv'):S('inv',{M:M2(r.inv)}));
  else out.push(r.z?S('flat'):S(r.D<0?'scaleFlip':'scale',{S:fmt(r.S)})+(Math.abs(r.S-1)<1e-9?' '+S('same'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const o={a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d),e:fmt(r.e),f:fmt(r.f),D:fmt(r.D),Dx:fmt(r.Dx),Dy:fmt(r.Dy),x:fmt(r.x),y:fmt(r.y),
    S:fmt(r.S),A:fmt(r.A),P:pt(...r.P),Q:pt(...r.Q),R:pt(...r.R),u:exT(this,ex,'u')};
  const pr=tx('t5',{D:fmt(r.D),nD:fmt(-r.D),kD:fmt(2*r.D)});
  if(r.m===3){ const q={a:fmt(r.a),b:fmt(r.b),e:fmt(r.e),c1:fmt(r.cof[0]),c2:fmt(r.cof[1]),c3:fmt(r.cof[2]),D3:fmt(r.D3),m1:fmt(r.mi[0]),m2:fmt(r.mi[1]),m3:fmt(r.mi[2])};
    return [tx('t1.3',q),tx('t2.3',q),tx('t3.3'),tx('t4.'+ex.id,o),pr]; }
  if(r.m===4){ const q={adj:M2(r.adj),inv:r.z?'—':M2(r.inv),X:r.z?'—':`x = ${fmt(r.x)}, y = ${fmt(r.y)}`};
    return [tx(r.z?'t1.4z':'t1.4',q),tx('t2.4'),tx(r.z?'t3.4z':'t3.4',q),tx('t4.'+ex.id,o),pr]; }
  return [tx('t1.'+r.m+(r.z?'z':''),o),tx(r.z?'t2z':'t2',o),tx('t3.'+r.m,o),tx('t4.'+ex.id,o),pr]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky2); const L=LOOK[ex.id]||LOOK.stall, fin=t>=999, ph=fin?1:(t%7)/7, k=fin?1:clamp(ph/0.45,0,1);
  const m=r.m, sm=k*k*(3-2*k);
  if(m>=3){ this._draw34(c,W,H,r,t,ex,L); return; }
  // world points the view must show
  let pts=[[0,0]];
  if(m===0) pts.push([1,0],[0,1],[1,1],[r.a,r.c],[r.b,r.d],[r.a+r.b,r.c+r.d]);
  else if(m===1){ if(!r.z&&Math.abs(r.x)<1e5&&Math.abs(r.y)<1e5) pts.push([r.x,r.y],[r.x*1.25,r.y*1.25]); else pts.push([5,5],[-5,-5]); }
  else pts.push(r.P,r.Q,r.R);
  let x0=Math.min(...pts.map(q=>q[0])), x1=Math.max(...pts.map(q=>q[0])), y0=Math.min(...pts.map(q=>q[1])), y1=Math.max(...pts.map(q=>q[1]));
  const sp=Math.max(x1-x0,y1-y0,2), cx=(x0+x1)/2, cy=(y0+y1)/2, PL=360, PR=935, PT=60, PB=525, pw=PR-PL, ph2=PB-PT;
  const s=Math.min(pw,ph2)/(sp*1.25), ox=(PL+PR)/2-cx*s, oy=(PT+PB)/2+cy*s, X=v=>ox+v*s, Y=v=>oy-v*s;
  const wx0=(PL-ox)/s, wx1=(PR-ox)/s, wy0=(oy-PB)/s, wy1=(oy-PT)/s, st=nice(sp/8);
  c.save(); c.beginPath(); c.rect(PL,PT,pw,ph2); c.clip();
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath();
  for(let gx=Math.ceil(wx0/st)*st; gx<=wx1; gx+=st){ c.moveTo(X(gx),PT); c.lineTo(X(gx),PB); }
  for(let gy=Math.ceil(wy0/st)*st; gy<=wy1; gy+=st){ c.moveTo(PL,Y(gy)); c.lineTo(PR,Y(gy)); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(PL,Y(0)); c.lineTo(PR,Y(0)); c.moveTo(X(0),PT); c.lineTo(X(0),PB); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; const ax=clamp(Y(0)+4,PT+2,PB-16), ay=clamp(X(0)-6,PL+14,PR-4);
  for(let gx=Math.ceil(wx0/st)*st; gx<=wx1; gx+=st) if(Math.abs(gx)>st/2&&X(gx)>PL+12&&X(gx)<PR-12) c.fillText(fmt(gx),X(gx),ax);
  c.textAlign='right'; c.textBaseline='middle'; for(let gy=Math.ceil(wy0/st)*st; gy<=wy1; gy+=st) if(Math.abs(gy)>st/2&&Y(gy)>PT+10&&Y(gy)<PB-10) c.fillText(fmt(gy),ay,Y(gy));
  const poly=(q,fill,al,stroke)=>{ c.beginPath(); q.forEach(([u,v],i)=>i?c.lineTo(X(u),Y(v)):c.moveTo(X(u),Y(v))); c.closePath(); c.globalAlpha=al; c.fillStyle=fill; c.fill(); c.globalAlpha=1; if(stroke){ c.strokeStyle=stroke; c.lineWidth=3; c.stroke(); } };
  if(m===0){ // the unit square turns into the parallelogram: M = I + k(A − I)
    const A=[1+sm*(r.a-1),sm*r.b,sm*r.c,1+sm*(r.d-1)], T=(u,v)=>[A[0]*u+A[1]*v,A[2]*u+A[3]*v];
    c.strokeStyle=THEME.path; c.lineWidth=1; c.globalAlpha=0.5; c.beginPath();
    for(let i=-3;i<=4;i++){ const p1=T(i,-3), p2=T(i,4), p3=T(-3,i), p4=T(4,i); c.moveTo(X(p1[0]),Y(p1[1])); c.lineTo(X(p2[0]),Y(p2[1])); c.moveTo(X(p3[0]),Y(p3[1])); c.lineTo(X(p4[0]),Y(p4[1])); } c.stroke(); c.globalAlpha=1;
    c.setLineDash([6,5]); poly([[0,0],[1,0],[1,1],[0,1]],THEME.muted,0.12,THEME.muted); c.setLineDash([]);
    poly([[0,0],T(1,0),T(1,1),T(0,1)],L.col,0.45,THEME.ink);
    c.restore(); c.save();
    const e1=T(1,0), e2=T(0,1); arrow(c,X(0),Y(0),X(e1[0]),Y(e1[1]),THEME.vel,'',4); arrow(c,X(0),Y(0),X(e2[0]),Y(e2[1]),THEME.force,'',4);
    if(k>=1){ label(c,`(${fmt(r.a)}, ${fmt(r.c)})`,clamp(X(r.a),PL+40,PR-40),clamp(Y(r.c)-18,PT+12,PB-12),THEME.vel,14); label(c,`(${fmt(r.b)}, ${fmt(r.d)})`,clamp(X(r.b),PL+40,PR-40),clamp(Y(r.d)+18,PT+12,PB-12),THEME.force,14); }
    label(c,tx('c.area')+' = |Δ| = '+fmt(r.S),(PL+PR)/2,PB-14,THEME.gold,17);
    if(r.z&&k>=1) label(c,tx('c.flat'),(PL+PR)/2,PT+16,THEME.force,16); }
  else if(m===1){ // two lines a x + b y = e and c x + d y = f, drawn one after the other, meeting at (x, y)
    const line=(A,B,C,col,frac)=>{ if(Math.abs(A)<1e-9&&Math.abs(B)<1e-9) return; let p1,p2;
      if(Math.abs(B)>=Math.abs(A)){ p1=[wx0,(C-A*wx0)/B]; p2=[wx1,(C-A*wx1)/B]; } else { p1=[(C-B*wy0)/A,wy0]; p2=[(C-B*wy1)/A,wy1]; }
      c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.moveTo(X(p1[0]),Y(p1[1])); c.lineTo(X(p1[0]+(p2[0]-p1[0])*frac),Y(p1[1]+(p2[1]-p1[1])*frac)); c.stroke(); };
    line(r.a,r.b,r.e,THEME.vel,fin?1:clamp(ph/0.25,0,1)); line(r.c,r.d,r.f,THEME.force,fin?1:clamp((ph-0.25)/0.25,0,1));
    c.restore(); c.save();
    if(!r.z&&(fin||ph>0.5)){ const px=X(r.x), py=Y(r.y), rad=fin?9:7+3*Math.sin(t*6); if(px>PL&&px<PR&&py>PT&&py<PB){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,rad,0,7); c.fill(); } }
    label(c,`${fmt(r.a)}x + ${fmt(r.b)}y = ${fmt(r.e)}`,PL+120,PT+16,THEME.vel,15); label(c,`${fmt(r.c)}x + ${fmt(r.d)}y = ${fmt(r.f)}`,PL+120,PT+44,THEME.force,15);
    label(c,r.z?tx(r.same?'c.many':'c.none'):`x = ${fmt(r.x)}, y = ${fmt(r.y)}`,(PL+PR)/2,PB-14,THEME.gold,17); }
  else { // triangle P Q R, edges drawn in turn; Δ = 0 → the three points lie on one line
    const V=[r.P,r.Q,r.R], kk=fin?1:clamp(ph/0.5,0,1);
    if(kk>=1&&!r.z) poly(V,L.col,0.4,null);
    c.strokeStyle=r.z?THEME.force:THEME.ink; c.lineWidth=3; c.beginPath();
    for(let i=0;i<3;i++){ const f=clamp(kk*3-i,0,1); if(f<=0) break; const A=V[i], B=V[(i+1)%3]; c.moveTo(X(A[0]),Y(A[1])); c.lineTo(X(A[0]+(B[0]-A[0])*f),Y(A[1]+(B[1]-A[1])*f)); } c.stroke();
    c.restore(); c.save();
    ['P','Q','R'].forEach((n,i)=>{ const q=V[i]; c.fillStyle=L.col; c.beginPath(); c.arc(X(q[0]),Y(q[1]),7,0,7); c.fill();
      label(c,n+' '+pt(...q),clamp(X(q[0]),PL+50,PR-50),clamp(Y(q[1])+(i===2?-22:22),PT+12,PB-40),THEME.ink,14); });
    label(c,r.z?tx('c.col'):tx('c.area')+' = ½|Δ| = '+fmt(r.A),(PL+PR)/2,PB-14,r.z?THEME.force:THEME.gold,17); }
  c.restore();
  // left panel: the determinant with live numbers, then the example's picture
  const lines=m===1?['Δ = ad − bc = '+fmt(r.D),'Δₓ = ed − bf = '+fmt(r.Dx),'Δᵧ = af − ec = '+fmt(r.Dy),r.z?'Δ = 0':`x = Δₓ/Δ = ${fmt(r.x)}`,r.z?'':`y = Δᵧ/Δ = ${fmt(r.y)}`].filter(Boolean)
    :m===2?['Δ = ad − bc',`= ${fmt(r.a)}·${fmt(r.d)} − ${fmt(r.b)}·${fmt(r.c)} = ${fmt(r.D)}`,'½|Δ| = '+fmt(r.A)]
    :['Δ = ad − bc',`= ${fmt(r.a)}·${fmt(r.d)} − ${fmt(r.b)}·${fmt(r.c)}`,'= '+fmt(r.D)];
  readout(c,lines,16,16);
  // the matrix drawn as a determinant with bars
  const mx=40, my=250; c.save(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx,my+90); c.moveTo(mx+190,my); c.lineTo(mx+190,my+90); c.stroke();
  c.font='800 26px '+CF; c.textAlign='center'; c.textBaseline='middle'; const hl=fin?-1:Math.floor(t*1.2)%2;
  [[r.a,0,0],[r.b,1,0],[r.c,0,1],[r.d,1,1]].forEach(([v,i,j])=>{ const diag=i===j; c.fillStyle=(hl===0&&diag)?THEME.vel:(hl===1&&!diag)?THEME.force:THEME.ink; c.fillText(fmt(v),mx+52+i*88,my+24+j*44); });
  c.restore();
  label(c,tx('c.ex.'+ex.id),150,395,THEME.muted,15);
  c.save(); c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.ic,150,470+(fin?0:5*Math.sin(t*2))); c.restore();
},
// modes 4–5: a 3 × 3 determinant expanded by cofactors of row 1; the inverse of A by its adjoint, and X = A⁻¹B
_draw34(c,W,H,r,t,ex,L){ const fin=t>=999, BIG=(x0,y0,M,cw,chh,hl,bar)=>{ const n=M.length;
    c.fillStyle=THEME.panel; rr(c,x0-12,y0-10,n*cw+24,n*chh+20,10); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath();
    if(bar){ c.moveTo(x0-4,y0-4); c.lineTo(x0-4,y0+n*chh+4); c.moveTo(x0+n*cw+4,y0-4); c.lineTo(x0+n*cw+4,y0+n*chh+4); }
    else { c.moveTo(x0+6,y0-4); c.lineTo(x0-4,y0-4); c.lineTo(x0-4,y0+n*chh+4); c.lineTo(x0+6,y0+n*chh+4); c.moveTo(x0+n*cw-6,y0-4); c.lineTo(x0+n*cw+4,y0-4); c.lineTo(x0+n*cw+4,y0+n*chh+4); c.lineTo(x0+n*cw-6,y0+n*chh+4); }
    c.stroke(); c.font='800 '+(cw<60?18:22)+'px '+CF; c.textAlign='center'; c.textBaseline='middle';
    M.forEach((row,i)=>row.forEach((v,j)=>{ const s=hl?hl(i,j):0; c.globalAlpha=s<0?0.25:1; c.fillStyle=s>0?THEME.gold:THEME.ink; c.fillText(fmt(v,3),x0+j*cw+cw/2,y0+i*chh+chh/2,cw-6); c.globalAlpha=1; })); };
  if(r.m===3){ const j=fin?0:Math.floor(t/2.2)%3, A=r.A3, sg=['+','−','+'];
    BIG(380,90,A,86,60,(i,jj)=>i===0&&jj===j?1:(i===0||jj===j)?-1:0,true);
    c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(372,120); c.lineTo(646,120); c.moveTo(380+j*86+43,82); c.lineTo(380+j*86+43,278); c.stroke();
    const k=[0,1,2].filter(x=>x!==j), mm=[[A[1][k[0]],A[1][k[1]]],[A[2][k[0]],A[2][k[1]]]];
    BIG(730,130,mm,70,52,null,true); label(c,'M₁'+'₁₂₃'[j]+' = '+fmt(r.mi[j]),800,262,THEME.vel,16);
    label(c,'C₁'+'₁₂₃'[j]+' = '+sg[j]+'M₁'+'₁₂₃'[j]+' = '+fmt(r.cof[j]),800,292,THEME.good,16);
    // the sign pattern of cofactors
    c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; [['+','−','+'],['−','+','−'],['+','−','+']].forEach((row,i)=>row.forEach((s,jj)=>{ c.fillStyle=i===0&&jj===j?THEME.gold:THEME.muted; c.fillText(s,760+jj*26,40+i*0+(i*20)); }));
    const ex3=`|A| = ${fmt(r.a)}(${fmt(r.cof[0])}) + ${fmt(r.b)}(${fmt(r.cof[1])}) + ${fmt(r.e)}(${fmt(r.cof[2])}) = ${fmt(r.D3)}`;
    label(c,ex3,640,350,THEME.gold,17); label(c,tx('c.minor')+' · '+tx('c.cof'),640,385,THEME.muted,14);
    readout(c,['|A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃','Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ','|A| = '+fmt(r.D3)],16,16); }
  else { const A=[[r.a,r.b],[r.c,r.d]], ph=fin?2:Math.floor(t/2)%3;
    BIG(380,110,A,78,56,null,false); label(c,'A',458,250,THEME.gold,18);
    c.fillStyle=THEME.ink; c.font='900 28px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('→',570,166);
    BIG(610,110,r.adj,78,56,(i,j)=>ph>=0?(i===j?1:0):0,false); label(c,tx('c.adj'),688,250,THEME.gold,16);
    if(r.z) label(c,'|A| = 0 → '+tx('c.sing'),640,330,THEME.force,18);
    else { if(ph>=1){ label(c,'A⁻¹ = '+tx('c.adj')+' ÷ '+fmt(r.D)+' = '+M2(r.inv),640,320,THEME.good,17); }
      if(ph>=2){ label(c,`X = A⁻¹B = A⁻¹[${fmt(r.e)}; ${fmt(r.f)}] → x = ${fmt(r.x)}, y = ${fmt(r.y)}`,640,360,THEME.vel,16); label(c,'A · A⁻¹ = I',640,395,THEME.muted,14); } }
    readout(c,[tx('c.adj')+' = [d −b; −c a]','A⁻¹ = '+tx('c.adj')+' ÷ |A|','|A| = '+fmt(r.D)],16,16); }
  label(c,tx('c.ex.'+ex.id),150,395,THEME.muted,15);
  c.save(); c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.ic,150,470+(fin?0:5*Math.sin(t*2))); c.restore(); },
problems(p,r,ex){ let cur;
  if(r.m===1) cur={from:true,q:tx('q1.1',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d),e:fmt(r.e),f:fmt(r.f)}),
    steps:[`Δ = ${fmt(r.a)} × ${fmt(r.d)} − ${fmt(r.b)} × ${fmt(r.c)} = ${fmt(r.D)}`,`Δₓ = ${fmt(r.e)} × ${fmt(r.d)} − ${fmt(r.b)} × ${fmt(r.f)} = ${fmt(r.Dx)}, Δᵧ = ${fmt(r.a)} × ${fmt(r.f)} − ${fmt(r.e)} × ${fmt(r.c)} = ${fmt(r.Dy)}`,
      r.z?tx(r.same?'v.many':'v.none'):`x = ${fmt(r.Dx)} ÷ ${fmt(r.D)} = ${fmt(r.x)}, y = ${fmt(r.Dy)} ÷ ${fmt(r.D)} = ${fmt(r.y)}`],
    ans:r.z?tx(r.same?'v.many':'v.none'):`x = ${fmt(r.x)}, y = ${fmt(r.y)}`};
  else if(r.m===2){ const [x1,y1]=r.P,[x2,y2]=r.Q,[x3,y3]=r.R;
    cur={from:true,q:tx('q1.2',{P:pt(x1,y1),Q:pt(x2,y2),R:pt(x3,y3)}),
      steps:['½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|',`= ½|${fmt(x1)}(${fmt(y2-y3)}) + ${fmt(x2)}(${fmt(y3-y1)}) + ${fmt(x3)}(${fmt(y1-y2)})| = ½ × ${fmt(r.S)}`,
        r.z?tx('a.col'):`= ${fmt(r.A)}`],ans:r.z?tx('a.col'):fmt(r.A)+' '+exT(this,ex,'u')}; }
  else cur={from:true,q:tx('q1.0',{a:fmt(r.a),b:fmt(r.b),c:fmt(r.c),d:fmt(r.d)}),steps:['Δ = ad − bc',`Δ = ${fmt(r.a)} × ${fmt(r.d)} − ${fmt(r.b)} × ${fmt(r.c)} = ${fmt(r.D)}`,`1 × |Δ| = ${fmt(r.S)}`],
    ans:`Δ = ${fmt(r.D)}; ${tx('c.area')} = ${fmt(r.S)}`};
  // 2: Cramer's rule with a whole-number answer
  const a2=rint(1,5), b2=rint(1,4), c2=rint(1,4); let d2=rint(2,6); if(a2*d2-b2*c2===0) d2++; const x2=rint(1,9), y2=rint(1,9), e2=a2*x2+b2*y2, f2=c2*x2+d2*y2, D2=a2*d2-b2*c2;
  const q2={q:tx('q2',{a:a2,b:b2,c:c2,d:d2,e:e2,f:f2}),steps:[`Δ = ${a2} × ${d2} − ${b2} × ${c2} = ${D2}`,`Δₓ = ${e2} × ${d2} − ${b2} × ${f2} = ${e2*d2-b2*f2}, Δᵧ = ${a2} × ${f2} − ${e2} × ${c2} = ${a2*f2-e2*c2}`,`x = ${e2*d2-b2*f2} ÷ ${D2} = ${x2}, y = ${a2*f2-e2*c2} ÷ ${D2} = ${y2}`],ans:`x = ${x2}, y = ${y2}`};
  // 3: area of a triangle from its corners
  const P3=[rint(0,3),rint(0,3)], Q3=[rint(5,9),rint(0,4)]; let R3=[rint(2,6),rint(5,9)];
  const S3=v=>P3[0]*(Q3[1]-v[1])+Q3[0]*(v[1]-P3[1])+v[0]*(P3[1]-Q3[1]); if(S3(R3)===0) R3=[R3[0]+1,R3[1]];
  const s3=S3(R3);
  const q3={q:tx('q3',{P:pt(...P3),Q:pt(...Q3),R:pt(...R3)}),steps:['½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|',`= ½|${P3[0]}(${Q3[1]-R3[1]}) + ${Q3[0]}(${R3[1]-P3[1]}) + ${R3[0]}(${P3[1]-Q3[1]})| = ½ × ${Math.abs(s3)}`],ans:fmt(Math.abs(s3)/2)};
  // 4: k that makes three points collinear (Δ = 0)
  const x41=rint(0,3), sp=rint(1,3), y41=rint(0,5), dy=2*rint(1,4), k4=y41+dy/2;
  const q4={q:tx('q4',{P:pt(x41,y41),x:x41+sp,R:pt(x41+2*sp,y41+dy)}),steps:[tx('s4'),`${x41}(k − ${y41+dy}) + ${x41+sp}(${y41+dy} − ${y41}) + ${x41+2*sp}(${y41} − k) = 0`,`${2*sp}k = ${2*sp*k4} ⇒ k = ${k4}`],ans:'k = '+k4};
  // 5: properties of determinants; 6: minors and cofactors; 7: inverse by the adjoint; 8: matrix method X = A⁻¹B
  const D5=pick([-6,-4,-3,2,3,5,7]), n5=pick([2,3]);
  const q5={q:tx('q5',{D:D5,n:n5}),steps:[`|Aᵀ| = |A| = ${D5}`,`|2A| = 2${n5===3?'³':'²'} × ${D5} = ${Math.pow(2,n5)*D5}`,tx('s5',{v:-D5})],ans:`${D5}, ${Math.pow(2,n5)*D5}, ${-D5}`};
  const a6=rint(1,9), b6=rint(-5,5), c6=rint(-5,5), d6=rint(1,9);
  const q6={q:tx('q6',{A:M2([[a6,b6],[c6,d6]])}),steps:[`M₁₁ = ${d6}, M₁₂ = ${c6}, M₂₁ = ${b6}, M₂₂ = ${a6}`,`C₁₁ = ${d6}, C₁₂ = ${-c6}, C₂₁ = ${-b6}, C₂₂ = ${a6}`],ans:`C = ${M2([[d6,-c6],[-b6,a6]])}`};
  const [a7,b7,c7,d7]=pick([[3,1,5,2],[2,5,1,3],[4,3,1,1],[5,2,2,1],[3,2,4,3],[7,3,2,1],[2,1,3,2],[1,2,3,7]]), D7=a7*d7-b7*c7;
  const q7={q:tx('q7',{A:M2([[a7,b7],[c7,d7]])}),steps:[`|A| = ${a7} × ${d7} − ${b7} × ${c7} = ${D7}`,`${tx('c.adj')} = ${M2([[d7,-b7],[-c7,a7]])}`,`A⁻¹ = ${tx('c.adj')} ÷ ${D7}`],ans:`A⁻¹ = ${M2([[d7/D7,-b7/D7],[-c7/D7,a7/D7]])}`};
  const x8=rint(1,6), y8=rint(1,6), e8=a7*x8+b7*y8, f8=c7*x8+d7*y8;
  const q8={q:tx('q8',{a:a7,b:b7,c:c7,d:d7,e:e8,f:f8}),steps:[`A = ${M2([[a7,b7],[c7,d7]])}, |A| = ${D7}, A⁻¹ = ${M2([[d7/D7,-b7/D7],[-c7/D7,a7/D7]])}`,`X = A⁻¹B = A⁻¹[${e8}; ${f8}]`],ans:`x = ${x8}, y = ${y8}`};
  if(r.m===3){ const A=r.A3; cur={from:true,q:tx('q1.3',{A:M2(A)}),steps:[`M₁₁ = ${fmt(r.mi[0])}, M₁₂ = ${fmt(r.mi[1])}, M₁₃ = ${fmt(r.mi[2])}`,`C₁₁ = ${fmt(r.cof[0])}, C₁₂ = ${fmt(r.cof[1])}, C₁₃ = ${fmt(r.cof[2])}`,
      `|A| = ${fmt(r.a)} × ${fmt(r.cof[0])} + ${fmt(r.b)} × ${fmt(r.cof[1])} + ${fmt(r.e)} × ${fmt(r.cof[2])} = ${fmt(r.D3)}`],ans:'|A| = '+fmt(r.D3)};
    return [cur,q5,q6,q7]; }
  if(r.m===4){ cur={from:true,q:tx('q1.4',{A:M2([[r.a,r.b],[r.c,r.d]]),e:fmt(r.e),f:fmt(r.f)}),steps:[`|A| = ${fmt(r.D)}`,`${tx('c.adj')} = ${M2(r.adj)}`,r.z?tx('c.sing'):`A⁻¹ = ${M2(r.inv)}`],
      ans:r.z?tx('c.sing'):`A⁻¹ = ${M2(r.inv)}; x = ${fmt(r.x)}, y = ${fmt(r.y)}`};
    return [cur,q7,q8,q6]; }
  return [cur,pick([q2,q8]),pick([q3,q5]),pick([q4,q6])]; },
// "2x + y = 250, x + 3y = 250" → Cramer; three points "(1, 1), (5, 2), (3, 6)" → triangle; otherwise a, b, c, d in order
parse(q,nums,setP,x){ const s=q.replace(/−/g,'-'), N='(-?\\d+(?:\\.\\d+)?)', used=[];
  const co=v=>v===''||v==null?1:v==='-'?-1:+v;
  const eq=[...s.matchAll(/(-?\d*\.?\d*)\s*x\s*([+-])\s*(\d*\.?\d*)\s*y\s*=\s*(-?\d+(?:\.\d+)?)/g)];
  if(eq.length>=2){ const r1=eq[0], r2=eq[1], A=co(r1[1]), B=co(r1[3])*(r1[2]==='-'?-1:1), C=co(r2[1]), D=co(r2[3])*(r2[2]==='-'?-1:1);
    setP('a',A); setP('b',B); setP('c',C); setP('d',D); setP('e',+r1[4]); setP('f',+r2[4]); setP('m',MODES[1],tx('m.1'));
    used.push(A,B,C,D,+r1[4],+r2[4],Math.abs(A),Math.abs(B),Math.abs(C),Math.abs(D)); }
  else { const P=[...s.matchAll(new RegExp('\\(\\s*'+N+'\\s*,\\s*'+N+'\\s*\\)','g'))].map(m=>[+m[1],+m[2]]);
    if(P.length>=3){ const [p1,p2,p3]=P; setP('e',p1[0]); setP('f',p1[1]); setP('a',p2[0]-p1[0]); setP('c',p2[1]-p1[1]); setP('b',p3[0]-p1[0]); setP('d',p3[1]-p1[1]);
      setP('m',MODES[2],tx('m.2')+': '+P.slice(0,3).map(q=>pt(...q)).join(' ')); P.slice(0,3).forEach(q=>used.push(q[0],q[1])); }
    else { const ns=nums.filter(n=>n.kind!=='used'); if(ns.length>=4){ ['a','b','c','d'].forEach((k,i)=>{ setP(k,ns[i].v); used.push(ns[i].v); }); } } }
  nums.forEach(n=>{ if(used.includes(n.v)) n.kind='used'; });
  if(!eq.length||eq.length<2){ if(x.has(q,x.KW.cw||[])&&!x.has(q,x.KW.tw||[])) setP('m',MODES[1],tx('m.1')); }
  if(x.has(q,x.KW.w3||[])){ const dm=/3\s*[x×]\s*3/.exec(x.raw), nn=nums.filter(n=>!(dm&&n.at>=dm.index&&n.at<dm.index+dm[0].length)).map(n=>n.v);
    if(nn.length>=9){ [['a',0],['b',1],['e',2],['c',3],['d',4],['f',5],['g',6],['h',7],['i',8]].forEach(([k,j])=>setP(k,nn[j])); nums.forEach(n=>{ n.kind='used'; }); }
    setP('m',MODES[3],tx('m.3')); }
  else if(x.has(q,x.KW.wi||[])) setP('m',MODES[4],tx('m.4')); },
tests:[
  ["en", "rotation matrix turning a game sprite: transformation of the unit square", "turn", {"a": 0, "b": -1, "c": 1, "d": 0}],
  ["es", "matriz de giro para girar un personaje de videojuego", "turn", {"a": 0, "b": -1}],
  ["hi", "घूर्णन आव्यूह से खेल के पात्र को घुमाना", "turn", {"a": 0, "b": -1}],
  ["te", "భ్రమణ మాత్రికతో ఆట పాత్రను తిప్పడం", "turn", {"a": 0, "b": -1}],
  ["ta", "சுழற்சி அணியால் விளையாட்டுப் பாத்திரத்தைச் சுழற்றுதல்", "turn", {"a": 0, "b": -1}],
  ["kn", "ಭ್ರಮಣ ಮಾತೃಕೆಯಿಂದ ಆಟದ ಪಾತ್ರವನ್ನು ತಿರುಗಿಸುವುದು", "turn", {"a": 0, "b": -1}],
  ["en","Cramer's rule at a fruit stall: 2x + y = 250, x + 3y = 250 (apples and bananas)","stall",{"a":2,"b":1,"c":1,"d":3,"e":250,"f":250,"m":"x = Δₓ/Δ"}],
  ["en","determinant: area of a triangular garden on the school map with vertices (1, 1), (5, 2), (3, 6)","map",{"a":4,"c":1,"b":2,"d":5,"e":1,"f":1,"m":"½|Δ|"}],
  ["en","are the street lights at (0, 1), (2, 2), (4, 3) collinear? use a determinant","poles",{"a":2,"c":1,"b":4,"d":2,"e":0,"f":1,"m":"½|Δ|"}],
  ["en","factory press: determinant of the matrix 2, 1, 0.5, 1.5 as the area scale factor","press",{"a":2,"b":1,"c":0.5,"d":1.5,"m":"ad − bc"}],
  ["en","two bills: 3x + 2y = 50, x + 4y = 40, solve by Cramer's rule","stall",{"a":3,"b":2,"c":1,"d":4,"e":50,"f":40,"m":"x = Δₓ/Δ"}],
  ["es","regla de Cramer en un puesto de frutas: 2x + y = 300, x + 2y = 240","stall",{"a":2,"b":1,"c":1,"d":2,"e":300,"f":240,"m":"x = Δₓ/Δ"}],
  ["es","determinante: ¿son colineales las farolas en (0, 0), (3, 1), (6, 2)?","poles",{"a":3,"c":1,"b":6,"d":2,"e":0,"f":0,"m":"½|Δ|"}],
  ["hi","सारणिक से विद्यालय के नक्शे पर त्रिभुजाकार बगीचे का क्षेत्रफल: शीर्ष (2, 1), (6, 3), (3, 7)","map",{"a":4,"c":2,"b":1,"d":6,"e":2,"f":1,"m":"½|Δ|"}],
  ["te","క్రామర్ నియమం: పండ్ల దుకాణం 2x + y = 250, x + 3y = 250","stall",{"a":2,"b":1,"c":1,"d":3,"e":250,"f":250,"m":"x = Δₓ/Δ"}],
  ["ta","அணிக்கோவை: தெரு விளக்குகள் (0, 1), (2, 2), (4, 3) ஒரே கோட்டிலமைந்தவையா?","poles",{"a":2,"c":1,"b":4,"d":2,"e":0,"f":1,"m":"½|Δ|"}],
  ["kn","ನಿರ್ಧಾರಕ: ಕಾರ್ಖಾನೆಯ ಒತ್ತು ಯಂತ್ರ, ಮಾತೃಕೆ 3, 1, 1, 2 ವಿಸ್ತೀರ್ಣ ಗುಣಕ","press",{"a":3,"b":1,"c":1,"d":2,"m":"ad − bc"}],
  ["en","3 × 3 determinant by cofactors for the factory press: rows 2, 1, 3; 1, 2, 1; 0, 1, 4","press",{"a":2,"b":1,"e":3,"c":1,"d":2,"f":1,"g":0,"h":1,"i":4,"m":"|A| 3 × 3"}],
  ["en","inverse of a matrix by the adjoint: fruit stall bills 2x + y = 250, x + 3y = 250","stall",{"a":2,"b":1,"c":1,"d":3,"e":250,"f":250,"m":"A⁻¹"}],
  ["es","determinante 3 × 3 por cofactores, prensa de fábrica: 2, 1, 3; 1, 2, 1; 0, 1, 4","press",{"a":2,"e":3,"i":4,"m":"|A| 3 × 3"}],
  ["es","inversa por la adjunta en el puesto de frutas: 2x + y = 300, x + 2y = 240","stall",{"a":2,"d":2,"e":300,"m":"A⁻¹"}],
  ["hi","सहखंडों से 3 × 3 सारणिक, कारखाने की प्रेस: 2, 1, 3; 1, 2, 1; 0, 1, 4","press",{"a":2,"e":3,"i":4,"m":"|A| 3 × 3"}],
  ["hi","सहखंडज से आव्यूह का व्युत्क्रम, फल की दुकान: 2x + y = 250, x + 3y = 250","stall",{"a":2,"d":3,"m":"A⁻¹"}],
  ["te","సహకారకాలతో 3 × 3 నిర్ధారకం, కర్మాగార ప్రెస్: 2, 1, 3; 1, 2, 1; 0, 1, 4","press",{"a":2,"e":3,"i":4,"m":"|A| 3 × 3"}],
  ["te","అనుబంధ మాత్రికతో విలోమ మాత్రిక, పండ్ల దుకాణం: 2x + y = 250, x + 3y = 250","stall",{"a":2,"d":3,"m":"A⁻¹"}],
  ["ta","இணைக்காரணிகளால் 3 × 3 அணிக்கோவை, தொழிற்சாலை அழுத்தி: 2, 1, 3; 1, 2, 1; 0, 1, 4","press",{"a":2,"e":3,"i":4,"m":"|A| 3 × 3"}],
  ["ta","சேர்ப்பு அணி மூலம் நேர்மாறு அணி, பழக்கடை: 2x + y = 250, x + 3y = 250","stall",{"a":2,"d":3,"m":"A⁻¹"}],
  ["kn","ಸಹಾಂಶಗಳಿಂದ 3 × 3 ನಿರ್ಧಾರಕ, ಕಾರ್ಖಾನೆಯ ಒತ್ತು ಯಂತ್ರ: 2, 1, 3; 1, 2, 1; 0, 1, 4","press",{"a":2,"e":3,"i":4,"m":"|A| 3 × 3"}],
  ["kn","ಅನುಬಂಧ ಮಾತೃಕೆಯಿಂದ ವಿಲೋಮ, ಹಣ್ಣಿನ ಅಂಗಡಿ: 2x + y = 250, x + 3y = 250","stall",{"a":2,"d":3,"m":"A⁻¹"}]
],
i18n:{
 en:{
  "sw.apple1":"{n} apple","sw.appleN":"{n} apples","sw.banana1":"{n} banana","sw.bananaN":"{n} bananas","sw.squ":"square units","sw.stall":"At a fruit stall, bill 1: {A1} and {B1} cost {e}. Bill 2: {A2} and {B2} cost {f}. What does each fruit cost?","sw.map":"A triangular garden on a school map has corners {P}, {Q} and {R}.","sw.poles":"Three street-light poles stand at {P}, {Q} and {R}. Are they in a straight line?","sw.press":"A factory press stretches a square stamp using the four numbers {a}, {b}, {c}, {d}.","sw.turn":"A game turns a picture using the four numbers {a}, {b}, {c}, {d}.","sw.idea":"A <b>determinant</b> is one number made from a 2 × 2 table [a b; c d]: cross-multiply and subtract, a × d − b × c. It tells how much areas get bigger.","sw.m3a":"For a 3 × 3 table, use the top row: each number times the little 2 × 2 determinant left when you cover its row and column, with signs + − +.","sw.m3b":"{a} × {c0} + {b} × {c1} + {e} × {c2} = <b>{D}</b>.","sw.try3":"Try it: make one row a copy of another and watch the determinant become 0.","sw.delta":"Δ = {dl}.","sw.deltaM2":"Δ = {dl}. (a, c) and (b, d) are the steps from the first point to the other two.","sw.zMany":"Δ = 0, so the two bills don't give one answer (too many answers).","sw.zNone":"Δ = 0, so the two bills don't give one answer (no answer).","sw.cramerStall":"Cramer's rule: swap in the right-hand numbers. apple x = {Dx} ÷ {D} = <b>{x}</b>, banana y = {Dy} ÷ {D} = <b>{y}</b>.","sw.cramer":"Cramer's rule: swap in the right-hand numbers. x = {Dx} ÷ {D} = <b>{x}</b>, y = {Dy} ÷ {D} = <b>{y}</b>.","sw.line":"Δ = 0: the triangle is squashed flat, so the three points are <b>in a straight line</b>.","sw.area":"Triangle area = half of |Δ| = <b>{A} {u}</b>. Not 0, so the points are not in a line.","sw.noInv":"Δ = 0, so the table has no \"undo\" (inverse): the shape was squashed flat.","sw.inv":"The \"undo\" table (inverse) is [d −b; −c a] ÷ Δ = {M}.","sw.flat":"Δ = 0: every shape is squashed <b>flat</b> into a line.","sw.scale":"Every area is multiplied by {S}.","sw.scaleFlip":"Every area is multiplied by {S}, and the picture is flipped like a mirror image.","sw.same":"Area stays the same.","sw.try":"Try it: change d and watch the gold area number change; find a value that makes Δ = 0.",
  "ex.turn":"🎮 Rotating a game sprite with a matrix","c.ex.turn":"game sprite turned by A","turn.u":"square units","t4.turn":"Computer games and phone screens turn, flip and zoom pictures by multiplying every point by a 2 × 2 matrix. A rotation keeps areas, so its determinant is 1.","g1":"Any pair of equations ax + by = e, cx + dy = f is ONE matrix equation AX = B: A = [{a} {b}; {c} {d}], X = [x; y], B = [{e}; {f}]. If |A| ≠ 0, X = A⁻¹B (the A⁻¹ view shows it).","g2":"A matrix is a transformation: A sends (1, 0) to ({a}, {c}) and (0, 1) to ({b}, {d}), and any vector v to A·v. Rotation by 90°: [0 −1; 1 0]; reflection in the x-axis: [1 0; 0 −1]; enlargement ×k: [k 0; 0 k]. Doing A and then B is the product BA, and the order matters.",
  "p.g":"g (row 3)",
  "p.h":"h (row 3)",
  "p.i":"i (row 3, column 3)",
  "m.3":"3 × 3 by cofactors",
  "m.4":"inverse by the adjoint",
  "c.adj":"adj A",
  "c.sing":"singular: no inverse",
  "c.minor":"minor: delete the row and column",
  "c.cof":"cofactor: minor with sign",
  "t1.3":"Expand along row 1: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = {a} × ({c1}) + {b} × ({c2}) + {e} × ({c3}) = {D3}.",
  "t2.3":"Minor Mᵢⱼ: delete row i and column j and take the 2 × 2 determinant. Cofactor Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, with signs + − + / − + − / + − +. Here M₁₁ = {m1}, M₁₂ = {m2}, M₁₃ = {m3}.",
  "t3.3":"Ask: expanding along any row or column gives the same |A|. Why do we pick the row or column with the most zeros?",
  "t1.4":"adj A swaps a and d and changes the signs of b and c: adj A = {adj}. Then A⁻¹ = adj A ÷ |A| = {inv}, and A · A⁻¹ = I.",
  "t1.4z":"|A| = 0: A is singular, so A⁻¹ does not exist, even though adj A = {adj} does.",
  "t2.4":"For a 3 × 3 matrix, adj A is the transpose of the matrix of cofactors, and A · adj A = |A| I. A is invertible exactly when |A| ≠ 0.",
  "t3.4":"Matrix method: write the equations as AX = B; then X = A⁻¹B gives {X}, the same answer as Cramer's rule.",
  "t3.4z":"The matrix method fails when |A| = 0: the equations have no solution or infinitely many.",
  "t5":"Properties: |Aᵀ| = |A|; swapping two rows changes the sign (here {D} → {nD}); multiplying one row by 2 doubles it ({kD}); a zero row or two equal rows give 0; adding a multiple of one row to another changes nothing; |AB| = |A| |B|.",
  "q5":"A is a {n} × {n} matrix with |A| = {D}. Find |Aᵀ|, |2A| and the determinant after two rows are swapped.",
  "s5":"swap two rows → sign changes: {v}",
  "q6":"Find the minors and cofactors of A = {A}.",
  "q7":"Find adj A and A⁻¹ for A = {A}.",
  "q8":"Solve by the matrix method (X = A⁻¹B): {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q1.3":"On the board: find |A| for A = {A} by expanding along row 1 with cofactors.",
  "q1.4":"On the board: A = {A}. Find adj A and A⁻¹, then solve AX = B with B = [{e}; {f}].",
  "name":"Determinants & Area of a Triangle","fsub":"a 2 × 2 determinant is the signed area scale factor; it solves equations (Cramer) and gives triangle areas",
  "idea":"A matrix moves the unit square to a parallelogram whose area is |ad − bc|. The same number solves two equations by Cramer's rule, and half of it is the area of a triangle; zero means the points lie on one line.",
  "p.a":"a (row 1)","p.b":"b (row 1)","p.c":"c (row 2)","p.d":"d (row 2)","p.e":"e (right side 1 / x of P / a₁₃)","p.f":"f (right side 2 / y of P / a₂₃)","p.m":"what Δ is used for",
  "ex.stall":"🍎 Fruit stall: two prices from two bills","ex.map":"🗺️ School map: triangular garden","ex.poles":"💡 Street lights in a straight line?","ex.press":"🏭 Factory press stretches a stamp",
  "stall.u":"","map.u":"square units","poles.u":"square units","press.u":"",
  "m.0":"area scale factor","m.1":"Cramer's rule","m.2":"triangle area",
  "v.mode":"used for","v.sol":"solution","v.many":"Δ = 0: infinitely many solutions (same line)","v.none":"Δ = 0: no solution (parallel lines)",
  "v.pts":"corners P, Q, R","v.area":"area = ½|Δ|","v.col":"collinear?","v.yes":"yes, Δ = 0","v.no":"no, Δ ≠ 0",
  "v.scale":"areas multiplied by |Δ|","v.orient":"orientation","v.keep":"kept (Δ > 0)","v.flip":"flipped (Δ < 0)","v.flat":"squashed to a line (Δ = 0)",
  "t1.0":"The unit square becomes a parallelogram of area |Δ| = |{a} × {d} − {b} × {c}| = {S}: every area is multiplied by {S}.",
  "t1.0z":"Δ = {a} × {d} − {b} × {c} = 0: the square is squashed onto a line, so the area becomes 0 and the matrix has no inverse.",
  "t1.1":"Δ = {D}, Δₓ = {Dx} and Δᵧ = {Dy}, so x = Δₓ ÷ Δ = {x} and y = Δᵧ ÷ Δ = {y}.",
  "t1.1z":"Δ = 0: the two lines have the same slope, so they are parallel or the same line, and Cramer's rule gives no single answer.",
  "t1.2":"Corners {P}, {Q}, {R}: area = ½|Δ| = ½ × {S} = {A} {u}.",
  "t1.2z":"Δ = 0, so the area is 0: {P}, {Q} and {R} are collinear (they lie on one straight line).",
  "t2":"The sign matters: Δ = {D}. Positive keeps the order of the corners anticlockwise, negative flips the shape over.",
  "t2z":"Δ = 0 is the special case: no area, no inverse, no unique solution. Try nudging one number by 0.5 and watch the area appear.",
  "t3.0":"Ask: if Δ = {D}, what happens to a shape of area 10 on the grid? (It becomes {S} × 10.)",
  "t3.1":"Ask: why must Δ not be 0 before we divide? What do the two lines look like when it is?",
  "t3.2":"Ask: why do we take half of |Δ|? (The two sides from P span a parallelogram; the triangle is half of it.)",
  "t4.stall":"Two bills with the same two fruits give two equations; Cramer's rule finds both prices at once: x = {x}, y = {y}.",
  "t4.map":"Surveyors find the area of any plot by cutting it into triangles and adding ½|Δ| for each one.",
  "t4.poles":"Road engineers check that poles or bus stops line up: Δ = 0 means they are on one straight line.",
  "t4.press":"A press or a photo editor that stretches and shears a design multiplies its area by |Δ| = {S}.",
  "q1.0":"On the board: find the determinant of A = [{a} {b}; {c} {d}] and the area of the image of the unit square.",
  "q1.1":"On the board: solve {a}x + {b}y = {e} and {c}x + {d}y = {f} by Cramer's rule.",
  "q1.2":"On the board: find the area of the triangle with corners {P}, {Q} and {R}. Are they collinear?",
  "a.col":"area 0: the points are collinear",
  "q2":"Solve by Cramer's rule: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q3":"Find the area of the triangle with vertices {P}, {Q} and {R}.",
  "q4":"Find k so that the points {P}, ({x}, k) and {R} are collinear.","s4":"Collinear ⇔ area = 0 ⇔ Δ = 0",
  "c.area":"area","c.flat":"Δ = 0: flat!","c.none":"no solution","c.many":"same line","c.col":"Δ = 0: collinear",
  "c.ex.stall":"two bills","c.ex.map":"garden corners","c.ex.poles":"three poles","c.ex.press":"stamp stretched"
 },
 es:{
  "sw.apple1":"{n} manzana","sw.appleN":"{n} manzanas","sw.banana1":"{n} plátano","sw.bananaN":"{n} plátanos","sw.squ":"unidades cuadradas","sw.stall":"En un puesto de fruta, ticket 1: {A1} y {B1} cuestan {e}. Ticket 2: {A2} y {B2} cuestan {f}. ¿Cuánto cuesta cada fruta?","sw.map":"Un jardín triangular en un plano del colegio tiene sus esquinas en {P}, {Q} y {R}.","sw.poles":"Tres farolas están en {P}, {Q} y {R}. ¿Están en línea recta?","sw.press":"Una prensa de fábrica estira un sello cuadrado usando los cuatro números {a}, {b}, {c}, {d}.","sw.turn":"Un videojuego gira una imagen usando los cuatro números {a}, {b}, {c}, {d}.","sw.idea":"Un <b>determinante</b> es un solo número sacado de una tabla 2 × 2 [a b; c d]: multiplica en cruz y resta, a × d − b × c. Dice cuánto se agrandan las áreas.","sw.m3a":"Para una tabla 3 × 3, usa la fila de arriba: cada número por el pequeño determinante 2 × 2 que queda al tapar su fila y su columna, con signos + − +.","sw.m3b":"{a} × {c0} + {b} × {c1} + {e} × {c2} = <b>{D}</b>.","sw.try3":"Pruébalo: haz una fila igual a otra y mira cómo el determinante pasa a 0.","sw.delta":"Δ = {dl}.","sw.deltaM2":"Δ = {dl}. (a, c) y (b, d) son los pasos desde el primer punto hasta los otros dos.","sw.zMany":"Δ = 0, así que los dos tickets no dan una sola respuesta (demasiadas respuestas).","sw.zNone":"Δ = 0, así que los dos tickets no dan una sola respuesta (ninguna respuesta).","sw.cramerStall":"Regla de Cramer: pon los números de la derecha en su lugar. manzana x = {Dx} ÷ {D} = <b>{x}</b>, plátano y = {Dy} ÷ {D} = <b>{y}</b>.","sw.cramer":"Regla de Cramer: pon los números de la derecha en su lugar. x = {Dx} ÷ {D} = <b>{x}</b>, y = {Dy} ÷ {D} = <b>{y}</b>.","sw.line":"Δ = 0: el triángulo queda aplastado, así que los tres puntos están <b>en línea recta</b>.","sw.area":"Área del triángulo = la mitad de |Δ| = <b>{A} {u}</b>. No es 0, así que los puntos no están en línea.","sw.noInv":"Δ = 0, así que la tabla no tiene \"deshacer\" (inversa): la figura quedó aplastada.","sw.inv":"La tabla de \"deshacer\" (inversa) es [d −b; −c a] ÷ Δ = {M}.","sw.flat":"Δ = 0: todas las figuras quedan <b>aplastadas</b> en una línea.","sw.scale":"Toda área se multiplica por {S}.","sw.scaleFlip":"Toda área se multiplica por {S}, y la imagen se da la vuelta como en un espejo.","sw.same":"El área no cambia.","sw.try":"Pruébalo: cambia d y mira cómo cambia el número dorado del área; busca un valor que haga Δ = 0.",
  "ex.turn":"🎮 Girar un personaje de videojuego con una matriz","c.ex.turn":"personaje girado por A","turn.u":"unidades cuadradas","t4.turn":"Los videojuegos y las pantallas de móvil giran, reflejan y amplían imágenes multiplicando cada punto por una matriz 2 × 2. Un giro conserva las áreas, así que su determinante es 1.","g1":"Todo par de ecuaciones ax + by = e, cx + dy = f es UNA ecuación matricial AX = B: A = [{a} {b}; {c} {d}], X = [x; y], B = [{e}; {f}]. Si |A| ≠ 0, X = A⁻¹B (la vista A⁻¹ lo muestra).","g2":"Una matriz es una transformación: A lleva (1, 0) a ({a}, {c}) y (0, 1) a ({b}, {d}), y cualquier vector v a A·v. Giro de 90°: [0 −1; 1 0]; reflexión en el eje x: [1 0; 0 −1]; ampliación ×k: [k 0; 0 k]. Aplicar A y luego B es el producto BA, y el orden importa.",
  "p.g":"g (fila 3)",
  "p.h":"h (fila 3)",
  "p.i":"i (fila 3, columna 3)",
  "m.3":"3 × 3 por cofactores",
  "m.4":"inversa por la adjunta",
  "c.adj":"Adj(A)",
  "c.sing":"singular: sin inversa",
  "c.minor":"menor: quita fila y columna",
  "c.cof":"cofactor: menor con signo",
  "t1.3":"Desarrolla por la fila 1: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = {a} × ({c1}) + {b} × ({c2}) + {e} × ({c3}) = {D3}.",
  "t2.3":"Menor Mᵢⱼ: quita la fila i y la columna j y calcula el determinante 2 × 2. Cofactor Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, con signos + − + / − + − / + − +. Aquí M₁₁ = {m1}, M₁₂ = {m2}, M₁₃ = {m3}.",
  "t3.3":"Pregunta: desarrollar por cualquier fila o columna da el mismo |A|. ¿Por qué elegimos la que tiene más ceros?",
  "t1.4":"La adjunta intercambia a y d y cambia el signo de b y c: adj A = {adj}. Así A⁻¹ = adj A ÷ |A| = {inv}, y A · A⁻¹ = I.",
  "t1.4z":"|A| = 0: A es singular, así que A⁻¹ no existe, aunque adj A = {adj} sí.",
  "t2.4":"Para una matriz 3 × 3, adj A es la traspuesta de la matriz de cofactores, y A · adj A = |A| I. A es invertible justo cuando |A| ≠ 0.",
  "t3.4":"Método matricial: escribe las ecuaciones como AX = B; entonces X = A⁻¹B da {X}, lo mismo que la regla de Cramer.",
  "t3.4z":"El método matricial falla si |A| = 0: las ecuaciones no tienen solución o tienen infinitas.",
  "t5":"Propiedades: |Aᵀ| = |A|; intercambiar dos filas cambia el signo (aquí {D} → {nD}); multiplicar una fila por 2 lo duplica ({kD}); una fila de ceros o dos filas iguales dan 0; sumar a una fila un múltiplo de otra no cambia nada; |AB| = |A| |B|.",
  "q5":"A es una matriz {n} × {n} con |A| = {D}. Halla |Aᵀ|, |2A| y el determinante tras intercambiar dos filas.",
  "s5":"intercambiar dos filas → cambia el signo: {v}",
  "q6":"Halla los menores y cofactores de A = {A}.",
  "q7":"Halla adj A y A⁻¹ para A = {A}.",
  "q8":"Resuelve por el método matricial (X = A⁻¹B): {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q1.3":"En la pizarra: halla |A| para A = {A} desarrollando por la fila 1 con cofactores.",
  "q1.4":"En la pizarra: A = {A}. Halla adj A y A⁻¹, y resuelve AX = B con B = [{e}; {f}].",
  "name":"Determinantes y área de un triángulo","fsub":"un determinante 2 × 2 es el factor de escala del área con signo; resuelve ecuaciones (Cramer) y da áreas de triángulos",
  "idea":"Una matriz lleva el cuadrado unidad a un paralelogramo de área |ad − bc|. El mismo número resuelve dos ecuaciones por la regla de Cramer, y su mitad es el área de un triángulo; cero significa que los puntos están en una recta.",
  "p.a":"a (fila 1)","p.b":"b (fila 1)","p.c":"c (fila 2)","p.d":"d (fila 2)","p.e":"e (lado derecho 1 / x de P / a₁₃)","p.f":"f (lado derecho 2 / y de P / a₂₃)","p.m":"para qué se usa Δ",
  "ex.stall":"🍎 Puesto de frutas: dos precios con dos tickets","ex.map":"🗺️ Mapa escolar: jardín triangular","ex.poles":"💡 ¿Farolas en línea recta?","ex.press":"🏭 Prensa de fábrica estira un sello",
  "stall.u":"","map.u":"unidades cuadradas","poles.u":"unidades cuadradas","press.u":"",
  "m.0":"factor de escala del área","m.1":"regla de Cramer","m.2":"área del triángulo",
  "v.mode":"se usa para","v.sol":"solución","v.many":"Δ = 0: infinitas soluciones (misma recta)","v.none":"Δ = 0: sin solución (rectas paralelas)",
  "v.pts":"vértices P, Q, R","v.area":"área = ½|Δ|","v.col":"¿colineales?","v.yes":"sí, Δ = 0","v.no":"no, Δ ≠ 0",
  "v.scale":"las áreas se multiplican por |Δ|","v.orient":"orientación","v.keep":"se mantiene (Δ > 0)","v.flip":"se invierte (Δ < 0)","v.flat":"aplastado en una recta (Δ = 0)",
  "t1.0":"El cuadrado unidad se vuelve un paralelogramo de área |Δ| = |{a} × {d} − {b} × {c}| = {S}: toda área se multiplica por {S}.",
  "t1.0z":"Δ = {a} × {d} − {b} × {c} = 0: el cuadrado se aplasta sobre una recta, el área se vuelve 0 y la matriz no tiene inversa.",
  "t1.1":"Δ = {D}, Δₓ = {Dx} y Δᵧ = {Dy}, así que x = Δₓ ÷ Δ = {x} e y = Δᵧ ÷ Δ = {y}.",
  "t1.1z":"Δ = 0: las dos rectas tienen la misma pendiente; son paralelas o la misma, y Cramer no da una única respuesta.",
  "t1.2":"Vértices {P}, {Q}, {R}: área = ½|Δ| = ½ × {S} = {A} {u}.",
  "t1.2z":"Δ = 0, así que el área es 0: {P}, {Q} y {R} son colineales (están en una misma recta).",
  "t2":"El signo importa: Δ = {D}. Positivo mantiene el orden de los vértices antihorario; negativo da la vuelta a la figura.",
  "t2z":"Δ = 0 es el caso especial: sin área, sin inversa, sin solución única. Mueve un número 0.5 y verás aparecer el área.",
  "t3.0":"Pregunta: si Δ = {D}, ¿qué le pasa a una figura de área 10 en la cuadrícula? (Pasa a {S} × 10.)",
  "t3.1":"Pregunta: ¿por qué Δ no puede ser 0 antes de dividir? ¿Cómo se ven las dos rectas cuando lo es?",
  "t3.2":"Pregunta: ¿por qué tomamos la mitad de |Δ|? (Los dos lados desde P forman un paralelogramo; el triángulo es su mitad.)",
  "t4.stall":"Dos tickets con las mismas dos frutas dan dos ecuaciones; Cramer halla los dos precios a la vez: x = {x}, y = {y}.",
  "t4.map":"Los topógrafos hallan el área de cualquier terreno dividiéndolo en triángulos y sumando ½|Δ| de cada uno.",
  "t4.poles":"Los ingenieros de caminos comprueban que postes o paradas estén alineados: Δ = 0 significa una misma recta.",
  "t4.press":"Una prensa o un editor de fotos que estira e inclina un diseño multiplica su área por |Δ| = {S}.",
  "q1.0":"En la pizarra: halla el determinante de A = [{a} {b}; {c} {d}] y el área de la imagen del cuadrado unidad.",
  "q1.1":"En la pizarra: resuelve {a}x + {b}y = {e} y {c}x + {d}y = {f} por la regla de Cramer.",
  "q1.2":"En la pizarra: halla el área del triángulo de vértices {P}, {Q} y {R}. ¿Son colineales?",
  "a.col":"área 0: los puntos son colineales",
  "q2":"Resuelve por la regla de Cramer: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q3":"Halla el área del triángulo de vértices {P}, {Q} y {R}.",
  "q4":"Halla k para que los puntos {P}, ({x}, k) y {R} sean colineales.","s4":"Colineales ⇔ área = 0 ⇔ Δ = 0",
  "c.area":"área","c.flat":"Δ = 0: ¡plano!","c.none":"sin solución","c.many":"misma recta","c.col":"Δ = 0: colineales",
  "c.ex.stall":"dos tickets","c.ex.map":"vértices del jardín","c.ex.poles":"tres postes","c.ex.press":"sello estirado"
 },
 hi:{
  "sw.apple1":"{n} सेब","sw.appleN":"{n} सेब","sw.banana1":"{n} केला","sw.bananaN":"{n} केले","sw.squ":"वर्ग इकाई","sw.stall":"फल की दुकान पर, बिल 1: {A1} और {B1} का दाम {e}। बिल 2: {A2} और {B2} का दाम {f}। हर फल का दाम क्या है?","sw.map":"स्कूल के नक्शे पर एक त्रिभुजाकार बगीचे के कोने {P}, {Q} और {R} पर हैं।","sw.poles":"तीन बिजली के खंभे {P}, {Q} और {R} पर खड़े हैं। क्या वे एक सीधी रेखा में हैं?","sw.press":"एक कारखाने की प्रेस चार संख्याओं {a}, {b}, {c}, {d} से एक वर्गाकार ठप्पे को खींचती है।","sw.turn":"एक खेल चार संख्याओं {a}, {b}, {c}, {d} से एक चित्र को घुमाता है।","sw.idea":"<b>सारणिक</b> 2 × 2 सारणी [a b; c d] से बनी एक संख्या है: तिरछा गुणा करके घटाइए, a × d − b × c। यह बताता है कि क्षेत्रफल कितना बड़ा होता है।","sw.m3a":"3 × 3 सारणी के लिए ऊपर की पंक्ति लीजिए: हर संख्या को उस छोटे 2 × 2 सारणिक से गुणा कीजिए जो उसकी पंक्ति और स्तंभ ढकने पर बचता है, चिह्न + − + के साथ।","sw.m3b":"{a} × {c0} + {b} × {c1} + {e} × {c2} = <b>{D}</b>।","sw.try3":"करके देखिए: एक पंक्ति को दूसरी की नकल बनाइए और सारणिक को 0 होते देखिए।","sw.delta":"Δ = {dl}।","sw.deltaM2":"Δ = {dl}। (a, c) और (b, d) पहले बिंदु से बाकी दो बिंदुओं तक के कदम हैं।","sw.zMany":"Δ = 0, इसलिए दोनों बिल एक उत्तर नहीं देते (बहुत सारे उत्तर)।","sw.zNone":"Δ = 0, इसलिए दोनों बिल एक उत्तर नहीं देते (कोई उत्तर नहीं)।","sw.cramerStall":"क्रेमर का नियम: दाईं ओर की संख्याएँ बदलकर रखिए। सेब x = {Dx} ÷ {D} = <b>{x}</b>, केला y = {Dy} ÷ {D} = <b>{y}</b>।","sw.cramer":"क्रेमर का नियम: दाईं ओर की संख्याएँ बदलकर रखिए। x = {Dx} ÷ {D} = <b>{x}</b>, y = {Dy} ÷ {D} = <b>{y}</b>।","sw.line":"Δ = 0: त्रिभुज पिचककर सपाट हो गया, इसलिए तीनों बिंदु <b>एक सीधी रेखा में</b> हैं।","sw.area":"त्रिभुज का क्षेत्रफल = |Δ| का आधा = <b>{A} {u}</b>। 0 नहीं है, इसलिए बिंदु एक रेखा में नहीं हैं।","sw.noInv":"Δ = 0, इसलिए सारणी का कोई \"पूर्ववत\" (व्युत्क्रम) नहीं: आकृति पिचककर सपाट हो गई।","sw.inv":"\"पूर्ववत\" सारणी (व्युत्क्रम) [d −b; −c a] ÷ Δ = {M} है।","sw.flat":"Δ = 0: हर आकृति पिचककर एक रेखा में <b>सपाट</b> हो जाती है।","sw.scale":"हर क्षेत्रफल इस संख्या से गुणा होता है: {S}।","sw.scaleFlip":"हर क्षेत्रफल इस संख्या से गुणा होता है: {S}, और चित्र दर्पण प्रतिबिंब की तरह पलट जाता है।","sw.same":"क्षेत्रफल वही रहता है।","sw.try":"करके देखिए: d बदलिए और क्षेत्रफल की सुनहरी संख्या बदलते देखिए; ऐसा मान ढूँढिए जिससे Δ = 0 हो।",
  "ex.turn":"🎮 आव्यूह से खेल के पात्र को घुमाना","c.ex.turn":"A से घुमाया पात्र","turn.u":"वर्ग इकाई","t4.turn":"कंप्यूटर खेल और फ़ोन स्क्रीन हर बिंदु को 2 × 2 आव्यूह से गुणा करके चित्र घुमाते, पलटते और बड़ा करते हैं। घूर्णन क्षेत्रफल नहीं बदलता, इसलिए उसका सारणिक 1 है।","g1":"समीकरणों का कोई भी युग्म ax + by = e, cx + dy = f एक आव्यूह समीकरण AX = B है: A = [{a} {b}; {c} {d}], X = [x; y], B = [{e}; {f}]। यदि |A| ≠ 0 तो X = A⁻¹B (A⁻¹ दृश्य यह दिखाता है)।","g2":"आव्यूह एक रूपांतरण है: A, (1, 0) को ({a}, {c}) पर और (0, 1) को ({b}, {d}) पर, तथा किसी भी सदिश v को A·v पर ले जाता है। 90° घूर्णन: [0 −1; 1 0]; x-अक्ष में परावर्तन: [1 0; 0 −1]; k गुना आवर्धन: [k 0; 0 k]। पहले A फिर B करना गुणनफल BA है, और क्रम मायने रखता है।",
  "p.g":"g (पंक्ति 3)",
  "p.h":"h (पंक्ति 3)",
  "p.i":"i (पंक्ति 3, स्तंभ 3)",
  "m.3":"सहखंडों से 3 × 3",
  "m.4":"सहखंडज से व्युत्क्रम",
  "c.adj":"सहखंडज A",
  "c.sing":"अव्युत्क्रमणीय: व्युत्क्रम नहीं",
  "c.minor":"उपसारणिक: पंक्ति और स्तंभ हटाएँ",
  "c.cof":"सहखंड: चिह्न सहित उपसारणिक",
  "t1.3":"पंक्ति 1 के अनुदिश प्रसार: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = {a} × ({c1}) + {b} × ({c2}) + {e} × ({c3}) = {D3}।",
  "t2.3":"उपसारणिक Mᵢⱼ: पंक्ति i और स्तंभ j हटाकर 2 × 2 सारणिक लें। सहखंड Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, चिह्न + − + / − + − / + − +। यहाँ M₁₁ = {m1}, M₁₂ = {m2}, M₁₃ = {m3}।",
  "t3.3":"पूछिए: किसी भी पंक्ति या स्तंभ के अनुदिश प्रसार करने पर वही |A| मिलता है। हम सबसे अधिक शून्य वाली पंक्ति क्यों चुनते हैं?",
  "t1.4":"सहखंडज में a और d की अदला-बदली होती है और b, c के चिह्न बदलते हैं: सहखंडज A = {adj}। तब A⁻¹ = सहखंडज A ÷ |A| = {inv}, और A · A⁻¹ = I।",
  "t1.4z":"|A| = 0: A अव्युत्क्रमणीय है, इसलिए A⁻¹ नहीं है, यद्यपि सहखंडज A = {adj} है।",
  "t2.4":"3 × 3 आव्यूह के लिए सहखंडज A, सहखंडों के आव्यूह का परिवर्त है, और A · (सहखंडज A) = |A| I। A व्युत्क्रमणीय है ठीक तब जब |A| ≠ 0।",
  "t3.4":"आव्यूह विधि: समीकरणों को AX = B लिखें; तब X = A⁻¹B से {X} मिलता है, क्रेमर नियम वाला ही उत्तर।",
  "t3.4z":"|A| = 0 हो तो आव्यूह विधि विफल: समीकरणों का कोई हल नहीं या अनंत हल।",
  "t5":"गुण: |Aᵀ| = |A|; दो पंक्तियाँ बदलने पर चिह्न बदलता है (यहाँ {D} → {nD}); एक पंक्ति को 2 से गुणा करने पर दोगुना ({kD}); शून्य पंक्ति या दो समान पंक्तियाँ हों तो 0; एक पंक्ति में दूसरी का गुणज जोड़ने से कुछ नहीं बदलता; |AB| = |A| |B|।",
  "q5":"A एक {n} × {n} आव्यूह है जिसमें |A| = {D}। |Aᵀ|, |2A| और दो पंक्तियाँ बदलने के बाद का सारणिक ज्ञात कीजिए।",
  "s5":"दो पंक्तियाँ बदलें → चिह्न बदलता है: {v}",
  "q6":"A = {A} के उपसारणिक और सहखंड ज्ञात कीजिए।",
  "q7":"A = {A} के लिए सहखंडज A और A⁻¹ ज्ञात कीजिए।",
  "q8":"आव्यूह विधि (X = A⁻¹B) से हल कीजिए: {a}x + {b}y = {e}, {c}x + {d}y = {f}।",
  "q1.3":"बोर्ड पर: A = {A} के लिए पंक्ति 1 के सहखंडों से |A| ज्ञात कीजिए।",
  "q1.4":"बोर्ड पर: A = {A}। सहखंडज A और A⁻¹ ज्ञात कीजिए, फिर B = [{e}; {f}] के साथ AX = B हल कीजिए।",
  "name":"सारणिक और त्रिभुज का क्षेत्रफल","fsub":"2 × 2 सारणिक क्षेत्रफल का चिह्न सहित पैमाना गुणक है; यह समीकरण हल करता है (क्रेमर) और त्रिभुज का क्षेत्रफल देता है",
  "idea":"आव्यूह इकाई वर्ग को एक समांतर चतुर्भुज में बदलता है जिसका क्षेत्रफल |ad − bc| है। यही संख्या क्रेमर नियम से दो समीकरण हल करती है, और इसका आधा त्रिभुज का क्षेत्रफल है; शून्य का अर्थ है कि बिंदु एक ही रेखा पर हैं।",
  "p.a":"a (पंक्ति 1)","p.b":"b (पंक्ति 1)","p.c":"c (पंक्ति 2)","p.d":"d (पंक्ति 2)","p.e":"e (दायाँ पक्ष 1 / P का x / a₁₃)","p.f":"f (दायाँ पक्ष 2 / P का y / a₂₃)","p.m":"Δ का उपयोग",
  "ex.stall":"🍎 फल की दुकान: दो बिलों से दो दाम","ex.map":"🗺️ विद्यालय का नक्शा: त्रिभुजाकार बगीचा","ex.poles":"💡 क्या सड़क की बत्तियाँ एक सीध में हैं?","ex.press":"🏭 कारखाने का प्रेस ठप्पा खींचता है",
  "stall.u":"","map.u":"वर्ग इकाई","poles.u":"वर्ग इकाई","press.u":"",
  "m.0":"क्षेत्रफल पैमाना गुणक","m.1":"क्रेमर नियम","m.2":"त्रिभुज का क्षेत्रफल",
  "v.mode":"उपयोग","v.sol":"हल","v.many":"Δ = 0: अनंत हल (एक ही रेखा)","v.none":"Δ = 0: कोई हल नहीं (समांतर रेखाएँ)",
  "v.pts":"शीर्ष P, Q, R","v.area":"क्षेत्रफल = ½|Δ|","v.col":"संरेख?","v.yes":"हाँ, Δ = 0","v.no":"नहीं, Δ ≠ 0",
  "v.scale":"क्षेत्रफल |Δ| से गुणा","v.orient":"दिशा-क्रम","v.keep":"बना रहता है (Δ > 0)","v.flip":"पलट जाता है (Δ < 0)","v.flat":"रेखा में दब गया (Δ = 0)",
  "t1.0":"इकाई वर्ग |Δ| = |{a} × {d} − {b} × {c}| = {S} क्षेत्रफल वाला समांतर चतुर्भुज बन जाता है: हर क्षेत्रफल {S} से गुणा होता है।",
  "t1.0z":"Δ = {a} × {d} − {b} × {c} = 0: वर्ग दबकर एक रेखा बन जाता है, क्षेत्रफल 0 हो जाता है और आव्यूह का व्युत्क्रम नहीं होता।",
  "t1.1":"Δ = {D}, Δₓ = {Dx} और Δᵧ = {Dy}, इसलिए x = Δₓ ÷ Δ = {x} और y = Δᵧ ÷ Δ = {y}।",
  "t1.1z":"Δ = 0: दोनों रेखाओं की प्रवणता एक है, वे समांतर हैं या एक ही रेखा, इसलिए क्रेमर नियम एक उत्तर नहीं देता।",
  "t1.2":"शीर्ष {P}, {Q}, {R}: क्षेत्रफल = ½|Δ| = ½ × {S} = {A} {u}।",
  "t1.2z":"Δ = 0, इसलिए क्षेत्रफल 0 है: {P}, {Q} और {R} संरेख हैं (एक ही सीधी रेखा पर)।",
  "t2":"चिह्न मायने रखता है: Δ = {D}। धनात्मक शीर्षों का वामावर्त क्रम बनाए रखता है, ऋणात्मक आकृति को पलट देता है।",
  "t2z":"Δ = 0 विशेष स्थिति है: न क्षेत्रफल, न व्युत्क्रम, न एक हल। किसी एक संख्या को 0.5 बदलिए और क्षेत्रफल प्रकट होते देखिए।",
  "t3.0":"पूछिए: यदि Δ = {D}, तो ग्रिड पर 10 क्षेत्रफल वाली आकृति का क्या होगा? (वह {S} × 10 हो जाएगी।)",
  "t3.1":"पूछिए: भाग देने से पहले Δ शून्य क्यों नहीं होना चाहिए? तब दोनों रेखाएँ कैसी दिखती हैं?",
  "t3.2":"पूछिए: हम |Δ| का आधा क्यों लेते हैं? (P से दो भुजाएँ एक समांतर चतुर्भुज बनाती हैं; त्रिभुज उसका आधा है।)",
  "t4.stall":"एक ही दो फलों वाले दो बिल दो समीकरण देते हैं; क्रेमर नियम दोनों दाम एक साथ निकालता है: x = {x}, y = {y}।",
  "t4.map":"सर्वेक्षक किसी भी भूखंड को त्रिभुजों में बाँटकर हर एक का ½|Δ| जोड़ते हैं।",
  "t4.poles":"सड़क इंजीनियर जाँचते हैं कि खंभे या बस स्टॉप एक सीध में हैं: Δ = 0 का अर्थ है एक ही सीधी रेखा।",
  "t4.press":"डिज़ाइन को खींचने और तिरछा करने वाला प्रेस या फ़ोटो संपादक उसका क्षेत्रफल |Δ| = {S} से गुणा करता है।",
  "q1.0":"बोर्ड पर: A = [{a} {b}; {c} {d}] का सारणिक और इकाई वर्ग के प्रतिबिंब का क्षेत्रफल ज्ञात कीजिए।",
  "q1.1":"बोर्ड पर: {a}x + {b}y = {e} और {c}x + {d}y = {f} को क्रेमर नियम से हल कीजिए।",
  "q1.2":"बोर्ड पर: शीर्ष {P}, {Q} और {R} वाले त्रिभुज का क्षेत्रफल ज्ञात कीजिए। क्या वे संरेख हैं?",
  "a.col":"क्षेत्रफल 0: बिंदु संरेख हैं",
  "q2":"क्रेमर नियम से हल कीजिए: {a}x + {b}y = {e}, {c}x + {d}y = {f}।",
  "q3":"शीर्ष {P}, {Q} और {R} वाले त्रिभुज का क्षेत्रफल ज्ञात कीजिए।",
  "q4":"k का मान ज्ञात कीजिए ताकि बिंदु {P}, ({x}, k) और {R} संरेख हों।","s4":"संरेख ⇔ क्षेत्रफल = 0 ⇔ Δ = 0",
  "c.area":"क्षेत्रफल","c.flat":"Δ = 0: चपटा!","c.none":"कोई हल नहीं","c.many":"एक ही रेखा","c.col":"Δ = 0: संरेख",
  "c.ex.stall":"दो बिल","c.ex.map":"बगीचे के शीर्ष","c.ex.poles":"तीन खंभे","c.ex.press":"खिंचा ठप्पा"
 },
 te:{
  "sw.apple1":"{n} ఆపిల్","sw.appleN":"{n} ఆపిళ్లు","sw.banana1":"{n} అరటిపండు","sw.bananaN":"{n} అరటిపండ్లు","sw.squ":"చదరపు యూనిట్లు","sw.stall":"ఒక పండ్ల దుకాణంలో బిల్లు 1: {A1}, {B1} ధర {e}. బిల్లు 2: {A2}, {B2} ధర {f}. ఒక్కో పండు ధర ఎంత?","sw.map":"పాఠశాల పటంలో ఒక త్రిభుజాకార తోట మూలలు: {P}, {Q}, {R}.","sw.poles":"మూడు వీధి దీపాల స్తంభాలు ఉన్న చోట్లు: {P}, {Q}, {R}. అవి ఒకే సరళ రేఖపై ఉన్నాయా?","sw.press":"ఒక కర్మాగార ప్రెస్ నాలుగు సంఖ్యలతో ({a}, {b}, {c}, {d}) ఒక చతురస్ర ముద్రను సాగదీస్తుంది.","sw.turn":"ఒక ఆట నాలుగు సంఖ్యలతో ({a}, {b}, {c}, {d}) ఒక బొమ్మను తిప్పుతుంది.","sw.idea":"<b>నిర్ధారకం</b> అంటే 2 × 2 పట్టిక [a b; c d] నుంచి వచ్చే ఒక సంఖ్య: అడ్డంగా గుణించి తీసివేయండి, a × d − b × c. వైశాల్యాలు ఎంత పెద్దవవుతాయో అది చెబుతుంది.","sw.m3a":"3 × 3 పట్టికకు పై వరుస వాడండి: ప్రతి సంఖ్యను, దాని వరుస, నిలువు వరుస కప్పినప్పుడు మిగిలే చిన్న 2 × 2 నిర్ధారకంతో గుణించండి, గుర్తులు + − + తో.","sw.m3b":"{a} × {c0} + {b} × {c1} + {e} × {c2} = <b>{D}</b>.","sw.try3":"ప్రయత్నించండి: ఒక వరుసను మరో వరుసకు నకలుగా చేసి, నిర్ధారకం 0 అవడం చూడండి.","sw.delta":"Δ = {dl}.","sw.deltaM2":"Δ = {dl}. (a, c), (b, d) అంటే మొదటి బిందువు నుంచి మిగతా రెండు బిందువులకు వేసే అడుగులు.","sw.zMany":"Δ = 0, కాబట్టి రెండు బిల్లులు ఒకే జవాబు ఇవ్వవు (చాలా జవాబులు).","sw.zNone":"Δ = 0, కాబట్టి రెండు బిల్లులు ఒకే జవాబు ఇవ్వవు (జవాబు లేదు).","sw.cramerStall":"క్రామర్ నియమం: కుడివైపు సంఖ్యలను మార్చి పెట్టండి. ఆపిల్ x = {Dx} ÷ {D} = <b>{x}</b>, అరటిపండు y = {Dy} ÷ {D} = <b>{y}</b>.","sw.cramer":"క్రామర్ నియమం: కుడివైపు సంఖ్యలను మార్చి పెట్టండి. x = {Dx} ÷ {D} = <b>{x}</b>, y = {Dy} ÷ {D} = <b>{y}</b>.","sw.line":"Δ = 0: త్రిభుజం చదునుగా నలిగిపోయింది, కాబట్టి మూడు బిందువులు <b>ఒకే సరళ రేఖపై</b> ఉన్నాయి.","sw.area":"త్రిభుజ వైశాల్యం = |Δ| లో సగం = <b>{A} {u}</b>. 0 కాదు, కాబట్టి బిందువులు ఒకే రేఖపై లేవు.","sw.noInv":"Δ = 0, కాబట్టి పట్టికకు \"రద్దు\" (విలోమం) లేదు: ఆకారం చదునుగా నలిగిపోయింది.","sw.inv":"\"రద్దు\" పట్టిక (విలోమం) [d −b; −c a] ÷ Δ = {M}.","sw.flat":"Δ = 0: ప్రతి ఆకారం నలిగి ఒక రేఖగా <b>చదునవుతుంది</b>.","sw.scale":"ప్రతి వైశాల్యం ఈ సంఖ్యతో గుణించబడుతుంది: {S}.","sw.scaleFlip":"ప్రతి వైశాల్యం ఈ సంఖ్యతో గుణించబడుతుంది: {S}, బొమ్మ అద్దపు ప్రతిబింబంలా తిరగబడుతుంది.","sw.same":"వైశాల్యం మారదు.","sw.try":"ప్రయత్నించండి: d ని మార్చి, బంగారు వైశాల్య సంఖ్య మారడం చూడండి; Δ = 0 అయ్యే విలువను కనుగొనండి.",
  "ex.turn":"🎮 మాత్రికతో ఆట పాత్రను తిప్పడం","c.ex.turn":"A తో తిప్పిన పాత్ర","turn.u":"చదరపు యూనిట్లు","t4.turn":"కంప్యూటర్ ఆటలు, ఫోన్ తెరలు ప్రతి బిందువును 2 × 2 మాత్రికతో గుణించి చిత్రాలను తిప్పుతాయి, ప్రతిబింబిస్తాయి, పెద్దవి చేస్తాయి. భ్రమణం వైశాల్యాన్ని మార్చదు, కాబట్టి దాని నిర్ధారకం 1.","g1":"ఏ సమీకరణ జంట ax + by = e, cx + dy = f అయినా ఒకే మాత్రికా సమీకరణం AX = B: A = [{a} {b}; {c} {d}], X = [x; y], B = [{e}; {f}]. |A| ≠ 0 అయితే X = A⁻¹B (A⁻¹ దృశ్యం దీన్ని చూపుతుంది).","g2":"మాత్రిక ఒక రూపాంతరం: A, (1, 0) ని ({a}, {c}) కి, (0, 1) ని ({b}, {d}) కి, ఏ సదిశ v నైనా A·v కి తీసుకెళ్తుంది. 90° భ్రమణం: [0 −1; 1 0]; x-అక్షంలో ప్రతిబింబం: [1 0; 0 −1]; k రెట్ల వ్యాకోచం: [k 0; 0 k]. మొదట A తర్వాత B చేయడం లబ్ధం BA, క్రమం ముఖ్యం.",
  "p.g":"g (వరుస 3)",
  "p.h":"h (వరుస 3)",
  "p.i":"i (వరుస 3, నిలువు 3)",
  "m.3":"సహకారకాలతో 3 × 3",
  "m.4":"అనుబంధ మాత్రికతో విలోమం",
  "c.adj":"అనుబంధ A",
  "c.sing":"విలోమం లేదు",
  "c.minor":"ఉపనిర్ధారకం: వరుస, నిలువు వరుస తొలగించండి",
  "c.cof":"సహకారకం: గుర్తుతో ఉపనిర్ధారకం",
  "t1.3":"1వ వరుస వెంట విస్తరణ: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = {a} × ({c1}) + {b} × ({c2}) + {e} × ({c3}) = {D3}.",
  "t2.3":"ఉపనిర్ధారకం Mᵢⱼ: i వ వరుస, j వ నిలువు వరుస తొలగించి 2 × 2 నిర్ధారకం తీసుకోండి. సహకారకం Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, గుర్తులు + − + / − + − / + − +. ఇక్కడ M₁₁ = {m1}, M₁₂ = {m2}, M₁₃ = {m3}.",
  "t3.3":"అడగండి: ఏ వరుస లేదా నిలువు వరుస వెంట విస్తరించినా అదే |A| వస్తుంది. ఎక్కువ సున్నాలున్న వరుసను ఎందుకు ఎంచుకుంటాం?",
  "t1.4":"అనుబంధ మాత్రికలో a, d లు స్థానాలు మారతాయి, b, c ల గుర్తులు మారతాయి: అనుబంధ A = {adj}. అప్పుడు A⁻¹ = అనుబంధ A ÷ |A| = {inv}, A · A⁻¹ = I.",
  "t1.4z":"|A| = 0: A కి విలోమం లేదు, అనుబంధ A = {adj} ఉన్నా కూడా.",
  "t2.4":"3 × 3 మాత్రికకు అనుబంధ A అంటే సహకారకాల మాత్రిక పరివర్తు, A · (అనుబంధ A) = |A| I. |A| ≠ 0 అయినప్పుడే A కి విలోమం ఉంటుంది.",
  "t3.4":"మాత్రికా పద్ధతి: సమీకరణాలను AX = B గా రాయండి; X = A⁻¹B నుండి {X}, క్రామర్ నియమం ఇచ్చే జవాబే.",
  "t3.4z":"|A| = 0 అయితే మాత్రికా పద్ధతి పనిచేయదు: సమీకరణాలకు సాధన లేదు లేదా అనంత సాధనలు.",
  "t5":"ధర్మాలు: |Aᵀ| = |A|; రెండు వరుసలు మార్చితే గుర్తు మారుతుంది (ఇక్కడ {D} → {nD}); ఒక వరుసను 2 తో గుణిస్తే రెట్టింపు ({kD}); సున్నా వరుస లేదా రెండు సమాన వరుసలు ఉంటే 0; ఒక వరుసకు మరో వరుస గుణిజం కలిపితే మార్పు లేదు; |AB| = |A| |B|.",
  "q5":"A ఒక {n} × {n} మాత్రిక, |A| = {D}. |Aᵀ|, |2A|, రెండు వరుసలు మార్చిన తర్వాత నిర్ధారకం కనుగొనండి.",
  "s5":"రెండు వరుసలు మార్చితే → గుర్తు మారుతుంది: {v}",
  "q6":"A = {A} యొక్క ఉపనిర్ధారకాలు, సహకారకాలు కనుగొనండి.",
  "q7":"A = {A} కి అనుబంధ A, A⁻¹ కనుగొనండి.",
  "q8":"మాత్రికా పద్ధతి (X = A⁻¹B) తో సాధించండి: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q1.3":"బోర్డుపై: A = {A} కి 1వ వరుస సహకారకాలతో |A| కనుగొనండి.",
  "q1.4":"బోర్డుపై: A = {A}. అనుబంధ A, A⁻¹ కనుగొని, B = [{e}; {f}] తో AX = B సాధించండి.",
  "name":"నిర్ధారకాలు, త్రిభుజ వైశాల్యం","fsub":"2 × 2 నిర్ధారకం గుర్తుతో కూడిన వైశాల్య స్కేలు గుణకం; ఇది సమీకరణాలను సాధిస్తుంది (క్రామర్), త్రిభుజ వైశాల్యాన్ని ఇస్తుంది",
  "idea":"మాత్రిక ఏకాంక చతురస్రాన్ని |ad − bc| వైశాల్యం గల సమాంతర చతుర్భుజంగా మారుస్తుంది. అదే సంఖ్య క్రామర్ నియమంతో రెండు సమీకరణాలను సాధిస్తుంది, దానిలో సగం త్రిభుజ వైశాల్యం; సున్నా అంటే బిందువులు ఒకే రేఖపై ఉన్నాయి.",
  "p.a":"a (వరుస 1)","p.b":"b (వరుస 1)","p.c":"c (వరుస 2)","p.d":"d (వరుస 2)","p.e":"e (కుడి వైపు 1 / P యొక్క x / a₁₃)","p.f":"f (కుడి వైపు 2 / P యొక్క y / a₂₃)","p.m":"Δ ఉపయోగం",
  "ex.stall":"🍎 పండ్ల దుకాణం: రెండు బిల్లుల నుండి రెండు ధరలు","ex.map":"🗺️ పాఠశాల పటం: త్రిభుజాకార తోట","ex.poles":"💡 వీధి దీపాలు ఒకే వరుసలో ఉన్నాయా?","ex.press":"🏭 కర్మాగార ప్రెస్ ముద్రను సాగదీస్తుంది",
  "stall.u":"","map.u":"చదరపు యూనిట్లు","poles.u":"చదరపు యూనిట్లు","press.u":"",
  "m.0":"వైశాల్య స్కేలు గుణకం","m.1":"క్రామర్ నియమం","m.2":"త్రిభుజ వైశాల్యం",
  "v.mode":"ఉపయోగం","v.sol":"సాధన","v.many":"Δ = 0: అనంత సాధనలు (ఒకే రేఖ)","v.none":"Δ = 0: సాధన లేదు (సమాంతర రేఖలు)",
  "v.pts":"శీర్షాలు P, Q, R","v.area":"వైశాల్యం = ½|Δ|","v.col":"సరేఖీయాలా?","v.yes":"అవును, Δ = 0","v.no":"కాదు, Δ ≠ 0",
  "v.scale":"వైశాల్యాలు |Δ| తో గుణించబడతాయి","v.orient":"దిశా క్రమం","v.keep":"అలాగే ఉంటుంది (Δ > 0)","v.flip":"తిరగబడుతుంది (Δ < 0)","v.flat":"రేఖగా నలిగింది (Δ = 0)",
  "t1.0":"ఏకాంక చతురస్రం |Δ| = |{a} × {d} − {b} × {c}| = {S} వైశాల్యం గల సమాంతర చతుర్భుజం అవుతుంది: ప్రతి వైశాల్యం {S} తో గుణించబడుతుంది.",
  "t1.0z":"Δ = {a} × {d} − {b} × {c} = 0: చతురస్రం ఒక రేఖగా నలిగిపోతుంది, వైశాల్యం 0 అవుతుంది, మాత్రికకు విలోమం ఉండదు.",
  "t1.1":"Δ = {D}, Δₓ = {Dx}, Δᵧ = {Dy}, కాబట్టి x = Δₓ ÷ Δ = {x}, y = Δᵧ ÷ Δ = {y}.",
  "t1.1z":"Δ = 0: రెండు రేఖల వాలు ఒకటే, అవి సమాంతరం లేదా ఒకే రేఖ, కాబట్టి క్రామర్ నియమం ఒకే జవాబు ఇవ్వదు.",
  "t1.2":"శీర్షాలు {P}, {Q}, {R}: వైశాల్యం = ½|Δ| = ½ × {S} = {A} {u}.",
  "t1.2z":"Δ = 0, కాబట్టి వైశాల్యం 0: {P}, {Q}, {R} సరేఖీయాలు (ఒకే సరళరేఖపై ఉన్నాయి).",
  "t2":"గుర్తు ముఖ్యం: Δ = {D}. ధనాత్మకం శీర్షాల అపసవ్య క్రమాన్ని ఉంచుతుంది, ఋణాత్మకం ఆకారాన్ని తిరగేస్తుంది.",
  "t2z":"Δ = 0 ప్రత్యేక సందర్భం: వైశాల్యం లేదు, విలోమం లేదు, ఏకైక సాధన లేదు. ఒక సంఖ్యను 0.5 మార్చి వైశాల్యం కనిపించడం చూడండి.",
  "t3.0":"అడగండి: Δ = {D} అయితే, గ్రిడ్‌పై 10 వైశాల్యం గల ఆకారానికి ఏమవుతుంది? (అది {S} × 10 అవుతుంది.)",
  "t3.1":"అడగండి: భాగించే ముందు Δ ఎందుకు సున్నా కాకూడదు? అప్పుడు రెండు రేఖలు ఎలా ఉంటాయి?",
  "t3.2":"అడగండి: |Δ| లో సగం ఎందుకు తీసుకుంటాం? (P నుండి రెండు భుజాలు సమాంతర చతుర్భుజం ఏర్పరుస్తాయి; త్రిభుజం దానిలో సగం.)",
  "t4.stall":"అవే రెండు పండ్లతో రెండు బిల్లులు రెండు సమీకరణాలు ఇస్తాయి; క్రామర్ నియమం రెండు ధరలను ఒకేసారి కనుగొంటుంది: x = {x}, y = {y}.",
  "t4.map":"సర్వేయర్లు ఏ స్థలాన్నైనా త్రిభుజాలుగా విభజించి ప్రతి దానికి ½|Δ| కలుపుతారు.",
  "t4.poles":"రోడ్డు ఇంజనీర్లు స్తంభాలు లేదా బస్ స్టాప్‌లు ఒకే వరుసలో ఉన్నాయో చూస్తారు: Δ = 0 అంటే ఒకే సరళరేఖ.",
  "t4.press":"డిజైన్‌ను సాగదీసి వాల్చే ప్రెస్ లేదా ఫోటో ఎడిటర్ దాని వైశాల్యాన్ని |Δ| = {S} తో గుణిస్తుంది.",
  "q1.0":"బోర్డుపై: A = [{a} {b}; {c} {d}] నిర్ధారకం, ఏకాంక చతురస్ర ప్రతిబింబ వైశాల్యం కనుగొనండి.",
  "q1.1":"బోర్డుపై: {a}x + {b}y = {e}, {c}x + {d}y = {f} ను క్రామర్ నియమంతో సాధించండి.",
  "q1.2":"బోర్డుపై: శీర్షాలు {P}, {Q}, {R} గల త్రిభుజ వైశాల్యం కనుగొనండి. అవి సరేఖీయాలా?",
  "a.col":"వైశాల్యం 0: బిందువులు సరేఖీయాలు",
  "q2":"క్రామర్ నియమంతో సాధించండి: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q3":"శీర్షాలు {P}, {Q}, {R} గల త్రిభుజ వైశాల్యం కనుగొనండి.",
  "q4":"బిందువులు {P}, ({x}, k), {R} సరేఖీయాలు అయ్యేలా k కనుగొనండి.","s4":"సరేఖీయం ⇔ వైశాల్యం = 0 ⇔ Δ = 0",
  "c.area":"వైశాల్యం","c.flat":"Δ = 0: చదునైంది!","c.none":"సాధన లేదు","c.many":"ఒకే రేఖ","c.col":"Δ = 0: సరేఖీయం",
  "c.ex.stall":"రెండు బిల్లులు","c.ex.map":"తోట శీర్షాలు","c.ex.poles":"మూడు స్తంభాలు","c.ex.press":"సాగిన ముద్ర"
 },
 ta:{
  "sw.apple1":"{n} ஆப்பிள்","sw.appleN":"{n} ஆப்பிள்கள்","sw.banana1":"{n} வாழைப்பழம்","sw.bananaN":"{n} வாழைப்பழங்கள்","sw.squ":"சதுர அலகுகள்","sw.stall":"ஒரு பழக்கடையில், ரசீது 1: {A1}, {B1} விலை {e}. ரசீது 2: {A2}, {B2} விலை {f}. ஒவ்வொரு பழத்தின் விலை என்ன?","sw.map":"பள்ளி வரைபடத்தில் ஒரு முக்கோணத் தோட்டத்தின் மூலைகள்: {P}, {Q}, {R}.","sw.poles":"மூன்று தெருவிளக்குக் கம்பங்கள் உள்ள இடங்கள்: {P}, {Q}, {R}. அவை ஒரே நேர்கோட்டில் உள்ளனவா?","sw.press":"ஒரு தொழிற்சாலை அழுத்தி நான்கு எண்களைக் ({a}, {b}, {c}, {d}) கொண்டு ஒரு சதுர முத்திரையை நீட்டுகிறது.","sw.turn":"ஒரு விளையாட்டு நான்கு எண்களைக் ({a}, {b}, {c}, {d}) கொண்டு ஒரு படத்தைத் திருப்புகிறது.","sw.idea":"<b>அணிக்கோவை</b> என்பது 2 × 2 அட்டவணை [a b; c d] இலிருந்து வரும் ஓர் எண்: குறுக்காகப் பெருக்கிக் கழியுங்கள், a × d − b × c. பரப்புகள் எவ்வளவு பெரிதாகின்றன என்பதை அது சொல்கிறது.","sw.m3a":"3 × 3 அட்டவணைக்கு மேல் வரிசையைப் பயன்படுத்துங்கள்: ஒவ்வோர் எண்ணையும், அதன் வரிசையையும் நிரலையும் மூடும்போது மீதமுள்ள சிறிய 2 × 2 அணிக்கோவையால் பெருக்குங்கள், குறிகள் + − + உடன்.","sw.m3b":"{a} × {c0} + {b} × {c1} + {e} × {c2} = <b>{D}</b>.","sw.try3":"முயன்று பாருங்கள்: ஒரு வரிசையை இன்னொன்றின் நகலாக்கி, அணிக்கோவை 0 ஆவதைப் பாருங்கள்.","sw.delta":"Δ = {dl}.","sw.deltaM2":"Δ = {dl}. (a, c), (b, d) என்பவை முதல் புள்ளியிலிருந்து மற்ற இரண்டு புள்ளிகளுக்கான அடிகள்.","sw.zMany":"Δ = 0, எனவே இரண்டு ரசீதுகளும் ஒரே விடையைத் தருவதில்லை (பல விடைகள்).","sw.zNone":"Δ = 0, எனவே இரண்டு ரசீதுகளும் ஒரே விடையைத் தருவதில்லை (விடை இல்லை).","sw.cramerStall":"கிராமர் விதி: வலப்புற எண்களை மாற்றி வையுங்கள். ஆப்பிள் x = {Dx} ÷ {D} = <b>{x}</b>, வாழைப்பழம் y = {Dy} ÷ {D} = <b>{y}</b>.","sw.cramer":"கிராமர் விதி: வலப்புற எண்களை மாற்றி வையுங்கள். x = {Dx} ÷ {D} = <b>{x}</b>, y = {Dy} ÷ {D} = <b>{y}</b>.","sw.line":"Δ = 0: முக்கோணம் தட்டையாக நசுங்கிவிட்டது, எனவே மூன்று புள்ளிகளும் <b>ஒரே நேர்கோட்டில்</b> உள்ளன.","sw.area":"முக்கோணப் பரப்பு = |Δ| இல் பாதி = <b>{A} {u}</b>. 0 அல்ல, எனவே புள்ளிகள் ஒரே கோட்டில் இல்லை.","sw.noInv":"Δ = 0, எனவே அட்டவணைக்கு \"செயல்நீக்கம்\" (நேர்மாறு) இல்லை: வடிவம் தட்டையாக நசுங்கிவிட்டது.","sw.inv":"\"செயல்நீக்க\" அட்டவணை (நேர்மாறு) [d −b; −c a] ÷ Δ = {M}.","sw.flat":"Δ = 0: ஒவ்வொரு வடிவமும் நசுங்கி ஒரு கோடாகத் <b>தட்டையாகிறது</b>.","sw.scale":"ஒவ்வொரு பரப்பும் இந்த எண்ணால் பெருக்கப்படுகிறது: {S}.","sw.scaleFlip":"ஒவ்வொரு பரப்பும் இந்த எண்ணால் பெருக்கப்படுகிறது: {S}, படம் கண்ணாடிப் பிம்பம் போலத் திரும்புகிறது.","sw.same":"பரப்பு மாறாமல் இருக்கிறது.","sw.try":"முயன்று பாருங்கள்: d ஐ மாற்றி, தங்கப் பரப்பு எண் மாறுவதைப் பாருங்கள்; Δ = 0 ஆக்கும் மதிப்பைக் கண்டுபிடியுங்கள்.",
  "ex.turn":"🎮 அணியால் விளையாட்டுப் பாத்திரத்தைச் சுழற்றுதல்","c.ex.turn":"A ஆல் சுழற்றிய பாத்திரம்","turn.u":"சதுர அலகுகள்","t4.turn":"கணினி விளையாட்டுகளும் கைப்பேசித் திரைகளும் ஒவ்வொரு புள்ளியையும் 2 × 2 அணியால் பெருக்கிப் படங்களைச் சுழற்றுகின்றன, புரட்டுகின்றன, பெரிதாக்குகின்றன. சுழற்சி பரப்பை மாற்றாது; எனவே அதன் அணிக்கோவை 1.","g1":"எந்தச் சமன்பாட்டுச் சோடி ax + by = e, cx + dy = f உம் ஒரே அணிச் சமன்பாடு AX = B: A = [{a} {b}; {c} {d}], X = [x; y], B = [{e}; {f}]. |A| ≠ 0 எனில் X = A⁻¹B (A⁻¹ காட்சி இதைக் காட்டுகிறது).","g2":"அணி ஒரு உருமாற்றம்: A, (1, 0) ஐ ({a}, {c}) க்கும் (0, 1) ஐ ({b}, {d}) க்கும், எந்த வெக்டர் v ஐயும் A·v க்கும் அனுப்புகிறது. 90° சுழற்சி: [0 −1; 1 0]; x-அச்சில் எதிரொளிப்பு: [1 0; 0 −1]; k மடங்கு பெரிதாக்கல்: [k 0; 0 k]. முதலில் A பின் B செய்வது பெருக்கல் BA; வரிசை முக்கியம்.",
  "p.g":"g (நிரை 3)",
  "p.h":"h (நிரை 3)",
  "p.i":"i (நிரை 3, நிரல் 3)",
  "m.3":"இணைக்காரணிகளால் 3 × 3",
  "m.4":"சேர்ப்பு அணியால் நேர்மாறு",
  "c.adj":"சேர்ப்பு அணி A",
  "c.sing":"பூஜ்ஜியக் கோவை: நேர்மாறு இல்லை",
  "c.minor":"சிற்றணிக்கோவை: நிரை, நிரல் நீக்கு",
  "c.cof":"இணைக்காரணி: குறியுடன் சிற்றணிக்கோவை",
  "t1.3":"நிரை 1 வழியே விரிவு: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = {a} × ({c1}) + {b} × ({c2}) + {e} × ({c3}) = {D3}.",
  "t2.3":"சிற்றணிக்கோவை Mᵢⱼ: நிரை i, நிரல் j ஐ நீக்கி 2 × 2 அணிக்கோவை எடு. இணைக்காரணி Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, குறிகள் + − + / − + − / + − +. இங்கு M₁₁ = {m1}, M₁₂ = {m2}, M₁₃ = {m3}.",
  "t3.3":"கேளுங்கள்: எந்த நிரை அல்லது நிரல் வழியே விரித்தாலும் அதே |A| வரும். அதிக பூஜ்ஜியங்கள் உள்ள நிரையை ஏன் தேர்வு செய்கிறோம்?",
  "t1.4":"சேர்ப்பு அணியில் a, d இடம் மாறுகின்றன, b, c குறிகள் மாறுகின்றன: சேர்ப்பு அணி A = {adj}. எனவே A⁻¹ = சேர்ப்பு அணி A ÷ |A| = {inv}, A · A⁻¹ = I.",
  "t1.4z":"|A| = 0: A க்கு நேர்மாறு இல்லை, சேர்ப்பு அணி A = {adj} இருந்தாலும்.",
  "t2.4":"3 × 3 அணிக்கு சேர்ப்பு அணி A என்பது இணைக்காரணி அணியின் நிரை நிரல் மாற்று, A · (சேர்ப்பு அணி A) = |A| I. |A| ≠ 0 எனில் மட்டுமே A க்கு நேர்மாறு உண்டு.",
  "t3.4":"அணி முறை: சமன்பாடுகளை AX = B என எழுது; X = A⁻¹B இலிருந்து {X}, கிராமர் விதி தரும் அதே விடை.",
  "t3.4z":"|A| = 0 எனில் அணி முறை தோல்வி: சமன்பாடுகளுக்குத் தீர்வு இல்லை அல்லது எண்ணற்ற தீர்வுகள்.",
  "t5":"பண்புகள்: |Aᵀ| = |A|; இரு நிரைகளை மாற்றினால் குறி மாறும் (இங்கு {D} → {nD}); ஒரு நிரையை 2 ஆல் பெருக்கினால் இருமடங்கு ({kD}); பூஜ்ஜிய நிரை அல்லது இரு சம நிரைகள் இருந்தால் 0; ஒரு நிரையுடன் மற்றொன்றின் மடங்கைக் கூட்டினால் மாற்றமில்லை; |AB| = |A| |B|.",
  "q5":"A ஒரு {n} × {n} அணி, |A| = {D}. |Aᵀ|, |2A|, இரு நிரைகளை மாற்றிய பின் அணிக்கோவை காண்க.",
  "s5":"இரு நிரைகளை மாற்று → குறி மாறும்: {v}",
  "q6":"A = {A} இன் சிற்றணிக்கோவைகள், இணைக்காரணிகள் காண்க.",
  "q7":"A = {A} க்கு சேர்ப்பு அணி A, A⁻¹ காண்க.",
  "q8":"அணி முறையில் (X = A⁻¹B) தீர்க்க: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q1.3":"பலகையில்: A = {A} க்கு நிரை 1 இணைக்காரணிகளால் |A| காண்க.",
  "q1.4":"பலகையில்: A = {A}. சேர்ப்பு அணி A, A⁻¹ கண்டு, B = [{e}; {f}] உடன் AX = B ஐத் தீர்க்க.",
  "name":"அணிக்கோவைகளும் முக்கோணப் பரப்பும்","fsub":"2 × 2 அணிக்கோவை குறியுடன் கூடிய பரப்பு அளவுக் காரணி; அது சமன்பாடுகளைத் தீர்க்கிறது (கிராமர்), முக்கோணப் பரப்பைத் தருகிறது",
  "idea":"ஓர் அணி அலகுச் சதுரத்தை |ad − bc| பரப்புள்ள இணைகரமாக மாற்றுகிறது. அதே எண் கிராமரின் விதியால் இரு சமன்பாடுகளைத் தீர்க்கிறது; அதன் பாதி முக்கோணத்தின் பரப்பு; பூஜ்யம் என்றால் புள்ளிகள் ஒரே கோட்டில் உள்ளன.",
  "p.a":"a (நிரை 1)","p.b":"b (நிரை 1)","p.c":"c (நிரை 2)","p.d":"d (நிரை 2)","p.e":"e (வலப்பக்கம் 1 / P-இன் x / a₁₃)","p.f":"f (வலப்பக்கம் 2 / P-இன் y / a₂₃)","p.m":"Δ-இன் பயன்",
  "ex.stall":"🍎 பழக்கடை: இரு ரசீதுகளிலிருந்து இரு விலைகள்","ex.map":"🗺️ பள்ளி வரைபடம்: முக்கோணத் தோட்டம்","ex.poles":"💡 தெரு விளக்குகள் ஒரே வரிசையிலா?","ex.press":"🏭 தொழிற்சாலை அழுத்தி முத்திரையை நீட்டுகிறது",
  "stall.u":"","map.u":"சதுர அலகுகள்","poles.u":"சதுர அலகுகள்","press.u":"",
  "m.0":"பரப்பு அளவுக் காரணி","m.1":"கிராமரின் விதி","m.2":"முக்கோணப் பரப்பு",
  "v.mode":"பயன்","v.sol":"தீர்வு","v.many":"Δ = 0: எண்ணற்ற தீர்வுகள் (ஒரே கோடு)","v.none":"Δ = 0: தீர்வு இல்லை (இணைகோடுகள்)",
  "v.pts":"முனைகள் P, Q, R","v.area":"பரப்பு = ½|Δ|","v.col":"ஒரே கோட்டிலா?","v.yes":"ஆம், Δ = 0","v.no":"இல்லை, Δ ≠ 0",
  "v.scale":"பரப்புகள் |Δ| ஆல் பெருக்கப்படும்","v.orient":"திசை வரிசை","v.keep":"மாறாது (Δ > 0)","v.flip":"புரளும் (Δ < 0)","v.flat":"கோடாக நசுங்கியது (Δ = 0)",
  "t1.0":"அலகுச் சதுரம் |Δ| = |{a} × {d} − {b} × {c}| = {S} பரப்புள்ள இணைகரம் ஆகிறது: ஒவ்வொரு பரப்பும் {S} ஆல் பெருக்கப்படுகிறது.",
  "t1.0z":"Δ = {a} × {d} − {b} × {c} = 0: சதுரம் ஒரு கோடாக நசுங்குகிறது, பரப்பு 0 ஆகிறது, அணிக்கு நேர்மாறு இல்லை.",
  "t1.1":"Δ = {D}, Δₓ = {Dx}, Δᵧ = {Dy}, எனவே x = Δₓ ÷ Δ = {x}, y = Δᵧ ÷ Δ = {y}.",
  "t1.1z":"Δ = 0: இரு கோடுகளுக்கும் ஒரே சாய்வு; அவை இணை அல்லது ஒரே கோடு, எனவே கிராமரின் விதி ஒரே விடை தராது.",
  "t1.2":"முனைகள் {P}, {Q}, {R}: பரப்பு = ½|Δ| = ½ × {S} = {A} {u}.",
  "t1.2z":"Δ = 0, எனவே பரப்பு 0: {P}, {Q}, {R} ஒரே கோட்டிலமைந்தவை.",
  "t2":"குறி முக்கியம்: Δ = {D}. நேர்க்குறி முனைகளின் இடஞ்சுழி வரிசையைக் காக்கிறது, எதிர்க்குறி வடிவத்தைப் புரட்டுகிறது.",
  "t2z":"Δ = 0 சிறப்பு நிலை: பரப்பு இல்லை, நேர்மாறு இல்லை, தனித்தீர்வு இல்லை. ஓர் எண்ணை 0.5 மாற்றிப் பரப்பு தோன்றுவதைப் பாருங்கள்.",
  "t3.0":"கேளுங்கள்: Δ = {D} எனில், கட்டத்தில் 10 பரப்புள்ள வடிவத்திற்கு என்ன ஆகும்? (அது {S} × 10 ஆகும்.)",
  "t3.1":"கேளுங்கள்: வகுப்பதற்கு முன் Δ ஏன் பூஜ்யமாக இருக்கக்கூடாது? அப்போது இரு கோடுகளும் எப்படி இருக்கும்?",
  "t3.2":"கேளுங்கள்: |Δ|-இன் பாதியை ஏன் எடுக்கிறோம்? (P-இலிருந்து இரு பக்கங்கள் ஓர் இணைகரத்தை அமைக்கின்றன; முக்கோணம் அதன் பாதி.)",
  "t4.stall":"அதே இரு பழங்களுடன் இரு ரசீதுகள் இரு சமன்பாடுகளைத் தருகின்றன; கிராமரின் விதி இரு விலைகளையும் ஒரே நேரத்தில் காண்கிறது: x = {x}, y = {y}.",
  "t4.map":"நில அளவையாளர்கள் எந்த நிலத்தையும் முக்கோணங்களாகப் பிரித்து ஒவ்வொன்றுக்கும் ½|Δ| கூட்டுகிறார்கள்.",
  "t4.poles":"சாலைப் பொறியாளர்கள் கம்பங்கள் அல்லது நிறுத்தங்கள் ஒரே வரிசையில் உள்ளனவா எனச் சரிபார்க்கிறார்கள்: Δ = 0 என்றால் ஒரே நேர்கோடு.",
  "t4.press":"வடிவமைப்பை நீட்டிச் சாய்க்கும் அழுத்தி அல்லது படத் திருத்தி அதன் பரப்பை |Δ| = {S} ஆல் பெருக்குகிறது.",
  "q1.0":"பலகையில்: A = [{a} {b}; {c} {d}]-இன் அணிக்கோவையும் அலகுச் சதுரத்தின் பிம்பப் பரப்பும் காண்க.",
  "q1.1":"பலகையில்: {a}x + {b}y = {e}, {c}x + {d}y = {f} ஐக் கிராமரின் விதியால் தீர்க்க.",
  "q1.2":"பலகையில்: முனைகள் {P}, {Q}, {R} உள்ள முக்கோணத்தின் பரப்பு காண்க. அவை ஒரே கோட்டிலமைந்தவையா?",
  "a.col":"பரப்பு 0: புள்ளிகள் ஒரே கோட்டிலமைந்தவை",
  "q2":"கிராமரின் விதியால் தீர்க்க: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q3":"முனைகள் {P}, {Q}, {R} உள்ள முக்கோணத்தின் பரப்பு காண்க.",
  "q4":"புள்ளிகள் {P}, ({x}, k), {R} ஒரே கோட்டிலமைய k காண்க.","s4":"ஒரே கோடு ⇔ பரப்பு = 0 ⇔ Δ = 0",
  "c.area":"பரப்பு","c.flat":"Δ = 0: தட்டை!","c.none":"தீர்வு இல்லை","c.many":"ஒரே கோடு","c.col":"Δ = 0: ஒரே கோடு",
  "c.ex.stall":"இரு ரசீதுகள்","c.ex.map":"தோட்ட முனைகள்","c.ex.poles":"மூன்று கம்பங்கள்","c.ex.press":"நீண்ட முத்திரை"
 },
 kn:{
  "sw.apple1":"{n} ಸೇಬು","sw.appleN":"{n} ಸೇಬುಗಳು","sw.banana1":"{n} ಬಾಳೆಹಣ್ಣು","sw.bananaN":"{n} ಬಾಳೆಹಣ್ಣುಗಳು","sw.squ":"ಚದರ ಏಕಮಾನಗಳು","sw.stall":"ಒಂದು ಹಣ್ಣಿನ ಅಂಗಡಿಯಲ್ಲಿ, ಬಿಲ್ 1: {A1} ಮತ್ತು {B1} ಬೆಲೆ {e}. ಬಿಲ್ 2: {A2} ಮತ್ತು {B2} ಬೆಲೆ {f}. ಪ್ರತಿ ಹಣ್ಣಿನ ಬೆಲೆ ಎಷ್ಟು?","sw.map":"ಶಾಲೆಯ ನಕ್ಷೆಯಲ್ಲಿ ಒಂದು ತ್ರಿಕೋನಾಕಾರದ ತೋಟದ ಮೂಲೆಗಳು: {P}, {Q} ಮತ್ತು {R}.","sw.poles":"ಮೂರು ಬೀದಿದೀಪದ ಕಂಬಗಳಿರುವ ಸ್ಥಳಗಳು: {P}, {Q} ಮತ್ತು {R}. ಅವು ಒಂದೇ ಸರಳ ರೇಖೆಯಲ್ಲಿವೆಯೇ?","sw.press":"ಒಂದು ಕಾರ್ಖಾನೆಯ ಪ್ರೆಸ್ ನಾಲ್ಕು ಸಂಖ್ಯೆಗಳನ್ನು ({a}, {b}, {c}, {d}) ಬಳಸಿ ಒಂದು ಚೌಕ ಮುದ್ರೆಯನ್ನು ಹಿಗ್ಗಿಸುತ್ತದೆ.","sw.turn":"ಒಂದು ಆಟ ನಾಲ್ಕು ಸಂಖ್ಯೆಗಳನ್ನು ({a}, {b}, {c}, {d}) ಬಳಸಿ ಒಂದು ಚಿತ್ರವನ್ನು ತಿರುಗಿಸುತ್ತದೆ.","sw.idea":"<b>ನಿರ್ಧಾರಕ</b> ಎಂದರೆ 2 × 2 ಕೋಷ್ಟಕ [a b; c d] ಯಿಂದ ಬರುವ ಒಂದು ಸಂಖ್ಯೆ: ಅಡ್ಡವಾಗಿ ಗುಣಿಸಿ ಕಳೆಯಿರಿ, a × d − b × c. ವಿಸ್ತೀರ್ಣಗಳು ಎಷ್ಟು ದೊಡ್ಡದಾಗುತ್ತವೆ ಎಂಬುದನ್ನು ಅದು ಹೇಳುತ್ತದೆ.","sw.m3a":"3 × 3 ಕೋಷ್ಟಕಕ್ಕೆ ಮೇಲಿನ ಸಾಲನ್ನು ಬಳಸಿ: ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು, ಅದರ ಸಾಲು ಮತ್ತು ಕಾಲಮ್ ಮುಚ್ಚಿದಾಗ ಉಳಿಯುವ ಚಿಕ್ಕ 2 × 2 ನಿರ್ಧಾರಕದಿಂದ ಗುಣಿಸಿ, ಚಿಹ್ನೆಗಳು + − + ಜೊತೆ.","sw.m3b":"{a} × {c0} + {b} × {c1} + {e} × {c2} = <b>{D}</b>.","sw.try3":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಸಾಲನ್ನು ಇನ್ನೊಂದರ ನಕಲು ಮಾಡಿ, ನಿರ್ಧಾರಕ 0 ಆಗುವುದನ್ನು ನೋಡಿ.","sw.delta":"Δ = {dl}.","sw.deltaM2":"Δ = {dl}. (a, c) ಮತ್ತು (b, d) ಎಂದರೆ ಮೊದಲ ಬಿಂದುವಿನಿಂದ ಉಳಿದ ಎರಡು ಬಿಂದುಗಳಿಗೆ ಇಡುವ ಹೆಜ್ಜೆಗಳು.","sw.zMany":"Δ = 0, ಆದ್ದರಿಂದ ಎರಡು ಬಿಲ್‌ಗಳು ಒಂದೇ ಉತ್ತರ ಕೊಡುವುದಿಲ್ಲ (ಅನೇಕ ಉತ್ತರಗಳು).","sw.zNone":"Δ = 0, ಆದ್ದರಿಂದ ಎರಡು ಬಿಲ್‌ಗಳು ಒಂದೇ ಉತ್ತರ ಕೊಡುವುದಿಲ್ಲ (ಉತ್ತರವಿಲ್ಲ).","sw.cramerStall":"ಕ್ರೇಮರ್ ನಿಯಮ: ಬಲಬದಿಯ ಸಂಖ್ಯೆಗಳನ್ನು ಬದಲಿಸಿ ಇಡಿ. ಸೇಬು x = {Dx} ÷ {D} = <b>{x}</b>, ಬಾಳೆಹಣ್ಣು y = {Dy} ÷ {D} = <b>{y}</b>.","sw.cramer":"ಕ್ರೇಮರ್ ನಿಯಮ: ಬಲಬದಿಯ ಸಂಖ್ಯೆಗಳನ್ನು ಬದಲಿಸಿ ಇಡಿ. x = {Dx} ÷ {D} = <b>{x}</b>, y = {Dy} ÷ {D} = <b>{y}</b>.","sw.line":"Δ = 0: ತ್ರಿಭುಜ ಚಪ್ಪಟೆಯಾಗಿ ಅಪ್ಪಚ್ಚಿಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಮೂರೂ ಬಿಂದುಗಳು <b>ಒಂದೇ ಸರಳ ರೇಖೆಯಲ್ಲಿವೆ</b>.","sw.area":"ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ = |Δ| ಯ ಅರ್ಧ = <b>{A} {u}</b>. 0 ಅಲ್ಲ, ಆದ್ದರಿಂದ ಬಿಂದುಗಳು ಒಂದೇ ರೇಖೆಯಲ್ಲಿಲ್ಲ.","sw.noInv":"Δ = 0, ಆದ್ದರಿಂದ ಕೋಷ್ಟಕಕ್ಕೆ \"ರದ್ದು\" (ವಿಲೋಮ) ಇಲ್ಲ: ಆಕೃತಿ ಚಪ್ಪಟೆಯಾಗಿ ಅಪ್ಪಚ್ಚಿಯಾಯಿತು.","sw.inv":"\"ರದ್ದು\" ಕೋಷ್ಟಕ (ವಿಲೋಮ) [d −b; −c a] ÷ Δ = {M}.","sw.flat":"Δ = 0: ಪ್ರತಿ ಆಕೃತಿಯೂ ಅಪ್ಪಚ್ಚಿಯಾಗಿ ಒಂದು ರೇಖೆಯಾಗಿ <b>ಚಪ್ಪಟೆ</b>ಯಾಗುತ್ತದೆ.","sw.scale":"ಪ್ರತಿ ವಿಸ್ತೀರ್ಣವೂ ಈ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ: {S}.","sw.scaleFlip":"ಪ್ರತಿ ವಿಸ್ತೀರ್ಣವೂ ಈ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ: {S}, ಮತ್ತು ಚಿತ್ರ ಕನ್ನಡಿ ಬಿಂಬದಂತೆ ತಿರುಗುತ್ತದೆ.","sw.same":"ವಿಸ್ತೀರ್ಣ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: d ಬದಲಿಸಿ, ಚಿನ್ನದ ವಿಸ್ತೀರ್ಣ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ; Δ = 0 ಮಾಡುವ ಮೌಲ್ಯವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "ex.turn":"🎮 ಮಾತೃಕೆಯಿಂದ ಆಟದ ಪಾತ್ರವನ್ನು ತಿರುಗಿಸುವುದು","c.ex.turn":"A ಯಿಂದ ತಿರುಗಿಸಿದ ಪಾತ್ರ","turn.u":"ಚದರ ಘಟಕಗಳು","t4.turn":"ಕಂಪ್ಯೂಟರ್ ಆಟಗಳು ಮತ್ತು ಫೋನ್ ಪರದೆಗಳು ಪ್ರತಿ ಬಿಂದುವನ್ನು 2 × 2 ಮಾತೃಕೆಯಿಂದ ಗುಣಿಸಿ ಚಿತ್ರಗಳನ್ನು ತಿರುಗಿಸುತ್ತವೆ, ಪ್ರತಿಫಲಿಸುತ್ತವೆ, ದೊಡ್ಡದಾಗಿಸುತ್ತವೆ. ಭ್ರಮಣ ವಿಸ್ತೀರ್ಣ ಬದಲಿಸದು, ಆದ್ದರಿಂದ ಅದರ ನಿರ್ಧಾರಕ 1.","g1":"ಯಾವುದೇ ಸಮೀಕರಣ ಜೋಡಿ ax + by = e, cx + dy = f ಒಂದೇ ಮಾತೃಕಾ ಸಮೀಕರಣ AX = B: A = [{a} {b}; {c} {d}], X = [x; y], B = [{e}; {f}]. |A| ≠ 0 ಆದರೆ X = A⁻¹B (A⁻¹ ನೋಟ ಇದನ್ನು ತೋರಿಸುತ್ತದೆ).","g2":"ಮಾತೃಕೆ ಒಂದು ರೂಪಾಂತರ: A, (1, 0) ಅನ್ನು ({a}, {c}) ಗೆ, (0, 1) ಅನ್ನು ({b}, {d}) ಗೆ, ಯಾವುದೇ ಸದಿಶ v ಅನ್ನು A·v ಗೆ ಕಳುಹಿಸುತ್ತದೆ. 90° ಭ್ರಮಣ: [0 −1; 1 0]; x-ಅಕ್ಷದಲ್ಲಿ ಪ್ರತಿಫಲನ: [1 0; 0 −1]; k ಪಟ್ಟು ಹಿಗ್ಗಿಸುವಿಕೆ: [k 0; 0 k]. ಮೊದಲು A ನಂತರ B ಮಾಡುವುದು ಗುಣಲಬ್ಧ BA, ಕ್ರಮ ಮುಖ್ಯ.",
  "p.g":"g (ಸಾಲು 3)",
  "p.h":"h (ಸಾಲು 3)",
  "p.i":"i (ಸಾಲು 3, ಕಂಬಸಾಲು 3)",
  "m.3":"ಸಹಾಂಶಗಳಿಂದ 3 × 3",
  "m.4":"ಅನುಬಂಧದಿಂದ ವಿಲೋಮ",
  "c.adj":"ಅನುಬಂಧ A",
  "c.sing":"ವಿಲೋಮ ಇಲ್ಲ",
  "c.minor":"ಉಪನಿರ್ಧಾರಕ: ಸಾಲು, ಕಂಬಸಾಲು ತೆಗೆಯಿರಿ",
  "c.cof":"ಸಹಾಂಶ: ಚಿಹ್ನೆಯೊಂದಿಗೆ ಉಪನಿರ್ಧಾರಕ",
  "t1.3":"ಸಾಲು 1 ರ ಉದ್ದಕ್ಕೂ ವಿಸ್ತರಣೆ: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ = {a} × ({c1}) + {b} × ({c2}) + {e} × ({c3}) = {D3}.",
  "t2.3":"ಉಪನಿರ್ಧಾರಕ Mᵢⱼ: ಸಾಲು i ಮತ್ತು ಕಂಬಸಾಲು j ತೆಗೆದು 2 × 2 ನಿರ್ಧಾರಕ ತೆಗೆದುಕೊಳ್ಳಿ. ಸಹಾಂಶ Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, ಚಿಹ್ನೆಗಳು + − + / − + − / + − +. ಇಲ್ಲಿ M₁₁ = {m1}, M₁₂ = {m2}, M₁₃ = {m3}.",
  "t3.3":"ಕೇಳಿ: ಯಾವುದೇ ಸಾಲು ಅಥವಾ ಕಂಬಸಾಲಿನ ಉದ್ದಕ್ಕೂ ವಿಸ್ತರಿಸಿದರೂ ಅದೇ |A| ಬರುತ್ತದೆ. ಹೆಚ್ಚು ಸೊನ್ನೆಗಳಿರುವ ಸಾಲನ್ನು ಏಕೆ ಆರಿಸುತ್ತೇವೆ?",
  "t1.4":"ಅನುಬಂಧ ಮಾತೃಕೆಯಲ್ಲಿ a, d ಸ್ಥಾನ ಬದಲಾಗುತ್ತವೆ, b, c ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: ಅನುಬಂಧ A = {adj}. ಆಗ A⁻¹ = ಅನುಬಂಧ A ÷ |A| = {inv}, ಮತ್ತು A · A⁻¹ = I.",
  "t1.4z":"|A| = 0: A ಗೆ ವಿಲೋಮ ಇಲ್ಲ, ಅನುಬಂಧ A = {adj} ಇದ್ದರೂ ಸಹ.",
  "t2.4":"3 × 3 ಮಾತೃಕೆಗೆ ಅನುಬಂಧ A ಎಂದರೆ ಸಹಾಂಶಗಳ ಮಾತೃಕೆಯ ಪರಿವರ್ತ, ಮತ್ತು A · (ಅನುಬಂಧ A) = |A| I. |A| ≠ 0 ಆದಾಗ ಮಾತ್ರ A ಗೆ ವಿಲೋಮ ಇದೆ.",
  "t3.4":"ಮಾತೃಕಾ ವಿಧಾನ: ಸಮೀಕರಣಗಳನ್ನು AX = B ಎಂದು ಬರೆಯಿರಿ; X = A⁻¹B ಇಂದ {X}, ಕ್ರೇಮರ್ ನಿಯಮದ ಅದೇ ಉತ್ತರ.",
  "t3.4z":"|A| = 0 ಆದರೆ ಮಾತೃಕಾ ವಿಧಾನ ವಿಫಲ: ಸಮೀಕರಣಗಳಿಗೆ ಪರಿಹಾರ ಇಲ್ಲ ಅಥವಾ ಅನಂತ ಪರಿಹಾರಗಳು.",
  "t5":"ಗುಣಗಳು: |Aᵀ| = |A|; ಎರಡು ಸಾಲುಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿದರೆ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ (ಇಲ್ಲಿ {D} → {nD}); ಒಂದು ಸಾಲನ್ನು 2 ರಿಂದ ಗುಣಿಸಿದರೆ ಇಮ್ಮಡಿ ({kD}); ಸೊನ್ನೆ ಸಾಲು ಅಥವಾ ಎರಡು ಸಮ ಸಾಲುಗಳಿದ್ದರೆ 0; ಒಂದು ಸಾಲಿಗೆ ಇನ್ನೊಂದರ ಗುಣಕ ಸೇರಿಸಿದರೆ ಬದಲಾವಣೆ ಇಲ್ಲ; |AB| = |A| |B|.",
  "q5":"A ಒಂದು {n} × {n} ಮಾತೃಕೆ, |A| = {D}. |Aᵀ|, |2A| ಮತ್ತು ಎರಡು ಸಾಲುಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿದ ನಂತರದ ನಿರ್ಧಾರಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ಎರಡು ಸಾಲು ಅದಲುಬದಲು → ಚಿಹ್ನೆ ಬದಲು: {v}",
  "q6":"A = {A} ಯ ಉಪನಿರ್ಧಾರಕಗಳು ಮತ್ತು ಸಹಾಂಶಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"A = {A} ಗೆ ಅನುಬಂಧ A ಮತ್ತು A⁻¹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q8":"ಮಾತೃಕಾ ವಿಧಾನದಿಂದ (X = A⁻¹B) ಬಿಡಿಸಿ: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q1.3":"ಫಲಕದಲ್ಲಿ: A = {A} ಗೆ ಸಾಲು 1 ರ ಸಹಾಂಶಗಳಿಂದ |A| ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.4":"ಫಲಕದಲ್ಲಿ: A = {A}. ಅನುಬಂಧ A ಮತ್ತು A⁻¹ ಕಂಡುಹಿಡಿದು, B = [{e}; {f}] ನೊಂದಿಗೆ AX = B ಬಿಡಿಸಿ.",
  "name":"ನಿರ್ಧಾರಕಗಳು ಮತ್ತು ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ","fsub":"2 × 2 ನಿರ್ಧಾರಕವು ಚಿಹ್ನೆಯೊಂದಿಗಿನ ವಿಸ್ತೀರ್ಣ ಪ್ರಮಾಣ ಗುಣಕ; ಇದು ಸಮೀಕರಣಗಳನ್ನು ಬಿಡಿಸುತ್ತದೆ (ಕ್ರೇಮರ್) ಮತ್ತು ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ನೀಡುತ್ತದೆ",
  "idea":"ಮಾತೃಕೆಯು ಏಕಮಾನ ಚೌಕವನ್ನು |ad − bc| ವಿಸ್ತೀರ್ಣದ ಸಮಾಂತರ ಚತುರ್ಭುಜವಾಗಿಸುತ್ತದೆ. ಅದೇ ಸಂಖ್ಯೆ ಕ್ರೇಮರ್ ನಿಯಮದಿಂದ ಎರಡು ಸಮೀಕರಣಗಳನ್ನು ಬಿಡಿಸುತ್ತದೆ, ಅದರ ಅರ್ಧ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ; ಸೊನ್ನೆ ಎಂದರೆ ಬಿಂದುಗಳು ಒಂದೇ ರೇಖೆಯಲ್ಲಿವೆ.",
  "p.a":"a (ಸಾಲು 1)","p.b":"b (ಸಾಲು 1)","p.c":"c (ಸಾಲು 2)","p.d":"d (ಸಾಲು 2)","p.e":"e (ಬಲಬದಿ 1 / P ಯ x / a₁₃)","p.f":"f (ಬಲಬದಿ 2 / P ಯ y / a₂₃)","p.m":"Δ ಬಳಕೆ",
  "ex.stall":"🍎 ಹಣ್ಣಿನ ಅಂಗಡಿ: ಎರಡು ಬಿಲ್‌ಗಳಿಂದ ಎರಡು ಬೆಲೆಗಳು","ex.map":"🗺️ ಶಾಲೆಯ ನಕ್ಷೆ: ತ್ರಿಕೋನ ತೋಟ","ex.poles":"💡 ಬೀದಿ ದೀಪಗಳು ಒಂದೇ ಸಾಲಿನಲ್ಲಿವೆಯೇ?","ex.press":"🏭 ಕಾರ್ಖಾನೆಯ ಒತ್ತು ಯಂತ್ರ ಮುದ್ರೆಯನ್ನು ಹಿಗ್ಗಿಸುತ್ತದೆ",
  "stall.u":"","map.u":"ಚದರ ಏಕಮಾನ","poles.u":"ಚದರ ಏಕಮಾನ","press.u":"",
  "m.0":"ವಿಸ್ತೀರ್ಣ ಪ್ರಮಾಣ ಗುಣಕ","m.1":"ಕ್ರೇಮರ್ ನಿಯಮ","m.2":"ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ",
  "v.mode":"ಬಳಕೆ","v.sol":"ಪರಿಹಾರ","v.many":"Δ = 0: ಅನಂತ ಪರಿಹಾರಗಳು (ಒಂದೇ ರೇಖೆ)","v.none":"Δ = 0: ಪರಿಹಾರವಿಲ್ಲ (ಸಮಾಂತರ ರೇಖೆಗಳು)",
  "v.pts":"ಶೃಂಗಗಳು P, Q, R","v.area":"ವಿಸ್ತೀರ್ಣ = ½|Δ|","v.col":"ಏಕರೇಖೀಯವೇ?","v.yes":"ಹೌದು, Δ = 0","v.no":"ಇಲ್ಲ, Δ ≠ 0",
  "v.scale":"ವಿಸ್ತೀರ್ಣಗಳು |Δ| ದಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತವೆ","v.orient":"ದಿಕ್ಕಿನ ಕ್ರಮ","v.keep":"ಉಳಿಯುತ್ತದೆ (Δ > 0)","v.flip":"ತಿರುಗುತ್ತದೆ (Δ < 0)","v.flat":"ರೇಖೆಯಾಗಿ ಚಪ್ಪಟೆ (Δ = 0)",
  "t1.0":"ಏಕಮಾನ ಚೌಕವು |Δ| = |{a} × {d} − {b} × {c}| = {S} ವಿಸ್ತೀರ್ಣದ ಸಮಾಂತರ ಚತುರ್ಭುಜವಾಗುತ್ತದೆ: ಪ್ರತಿ ವಿಸ್ತೀರ್ಣವೂ {S} ರಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ.",
  "t1.0z":"Δ = {a} × {d} − {b} × {c} = 0: ಚೌಕವು ಒಂದು ರೇಖೆಯಾಗಿ ಚಪ್ಪಟೆಯಾಗುತ್ತದೆ, ವಿಸ್ತೀರ್ಣ 0 ಆಗುತ್ತದೆ, ಮಾತೃಕೆಗೆ ವಿಲೋಮವಿಲ್ಲ.",
  "t1.1":"Δ = {D}, Δₓ = {Dx}, Δᵧ = {Dy}, ಆದ್ದರಿಂದ x = Δₓ ÷ Δ = {x}, y = Δᵧ ÷ Δ = {y}.",
  "t1.1z":"Δ = 0: ಎರಡೂ ರೇಖೆಗಳ ಇಳಿಜಾರು ಒಂದೇ; ಅವು ಸಮಾಂತರ ಅಥವಾ ಒಂದೇ ರೇಖೆ, ಆದ್ದರಿಂದ ಕ್ರೇಮರ್ ನಿಯಮ ಒಂದೇ ಉತ್ತರ ಕೊಡದು.",
  "t1.2":"ಶೃಂಗಗಳು {P}, {Q}, {R}: ವಿಸ್ತೀರ್ಣ = ½|Δ| = ½ × {S} = {A} {u}.",
  "t1.2z":"Δ = 0, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ 0: {P}, {Q}, {R} ಏಕರೇಖೀಯ (ಒಂದೇ ಸರಳರೇಖೆಯಲ್ಲಿವೆ).",
  "t2":"ಚಿಹ್ನೆ ಮುಖ್ಯ: Δ = {D}. ಧನ ಚಿಹ್ನೆ ಶೃಂಗಗಳ ಅಪ್ರದಕ್ಷಿಣ ಕ್ರಮವನ್ನು ಉಳಿಸುತ್ತದೆ, ಋಣ ಚಿಹ್ನೆ ಆಕೃತಿಯನ್ನು ತಿರುಗಿಸುತ್ತದೆ.",
  "t2z":"Δ = 0 ವಿಶೇಷ ಸ್ಥಿತಿ: ವಿಸ್ತೀರ್ಣವಿಲ್ಲ, ವಿಲೋಮವಿಲ್ಲ, ಏಕೈಕ ಪರಿಹಾರವಿಲ್ಲ. ಒಂದು ಸಂಖ್ಯೆಯನ್ನು 0.5 ಬದಲಿಸಿ ವಿಸ್ತೀರ್ಣ ಕಾಣುವುದನ್ನು ನೋಡಿ.",
  "t3.0":"ಕೇಳಿ: Δ = {D} ಆದರೆ, ಜಾಲದ ಮೇಲೆ 10 ವಿಸ್ತೀರ್ಣದ ಆಕೃತಿಗೆ ಏನಾಗುತ್ತದೆ? (ಅದು {S} × 10 ಆಗುತ್ತದೆ.)",
  "t3.1":"ಕೇಳಿ: ಭಾಗಿಸುವ ಮೊದಲು Δ ಏಕೆ ಸೊನ್ನೆಯಾಗಬಾರದು? ಆಗ ಎರಡು ರೇಖೆಗಳು ಹೇಗಿರುತ್ತವೆ?",
  "t3.2":"ಕೇಳಿ: |Δ| ದ ಅರ್ಧವನ್ನು ಏಕೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ? (P ಯಿಂದ ಎರಡು ಬಾಹುಗಳು ಸಮಾಂತರ ಚತುರ್ಭುಜ ರಚಿಸುತ್ತವೆ; ತ್ರಿಭುಜ ಅದರ ಅರ್ಧ.)",
  "t4.stall":"ಅದೇ ಎರಡು ಹಣ್ಣುಗಳ ಎರಡು ಬಿಲ್‌ಗಳು ಎರಡು ಸಮೀಕರಣ ನೀಡುತ್ತವೆ; ಕ್ರೇಮರ್ ನಿಯಮ ಎರಡೂ ಬೆಲೆಗಳನ್ನು ಒಮ್ಮೆಗೇ ಕಂಡುಹಿಡಿಯುತ್ತದೆ: x = {x}, y = {y}.",
  "t4.map":"ಭೂಮಾಪಕರು ಯಾವುದೇ ಜಮೀನನ್ನು ತ್ರಿಭುಜಗಳಾಗಿ ವಿಭಾಗಿಸಿ ಪ್ರತಿಯೊಂದರ ½|Δ| ಕೂಡಿಸುತ್ತಾರೆ.",
  "t4.poles":"ರಸ್ತೆ ಎಂಜಿನಿಯರ್‌ಗಳು ಕಂಬಗಳು ಅಥವಾ ನಿಲ್ದಾಣಗಳು ಒಂದೇ ಸಾಲಿನಲ್ಲಿವೆಯೇ ಎಂದು ನೋಡುತ್ತಾರೆ: Δ = 0 ಎಂದರೆ ಒಂದೇ ಸರಳರೇಖೆ.",
  "t4.press":"ವಿನ್ಯಾಸವನ್ನು ಹಿಗ್ಗಿಸಿ ವಾಲಿಸುವ ಒತ್ತು ಯಂತ್ರ ಅಥವಾ ಚಿತ್ರ ಸಂಪಾದಕ ಅದರ ವಿಸ್ತೀರ್ಣವನ್ನು |Δ| = {S} ರಿಂದ ಗುಣಿಸುತ್ತದೆ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: A = [{a} {b}; {c} {d}] ನ ನಿರ್ಧಾರಕ ಮತ್ತು ಏಕಮಾನ ಚೌಕದ ಪ್ರತಿಬಿಂಬದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.1":"ಫಲಕದಲ್ಲಿ: {a}x + {b}y = {e} ಮತ್ತು {c}x + {d}y = {f} ಅನ್ನು ಕ್ರೇಮರ್ ನಿಯಮದಿಂದ ಬಿಡಿಸಿ.",
  "q1.2":"ಫಲಕದಲ್ಲಿ: ಶೃಂಗಗಳು {P}, {Q}, {R} ಇರುವ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ. ಅವು ಏಕರೇಖೀಯವೇ?",
  "a.col":"ವಿಸ್ತೀರ್ಣ 0: ಬಿಂದುಗಳು ಏಕರೇಖೀಯ",
  "q2":"ಕ್ರೇಮರ್ ನಿಯಮದಿಂದ ಬಿಡಿಸಿ: {a}x + {b}y = {e}, {c}x + {d}y = {f}.",
  "q3":"ಶೃಂಗಗಳು {P}, {Q}, {R} ಇರುವ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಬಿಂದುಗಳು {P}, ({x}, k), {R} ಏಕರೇಖೀಯವಾಗಲು k ಕಂಡುಹಿಡಿಯಿರಿ.","s4":"ಏಕರೇಖೀಯ ⇔ ವಿಸ್ತೀರ್ಣ = 0 ⇔ Δ = 0",
  "c.area":"ವಿಸ್ತೀರ್ಣ","c.flat":"Δ = 0: ಚಪ್ಪಟೆ!","c.none":"ಪರಿಹಾರವಿಲ್ಲ","c.many":"ಒಂದೇ ರೇಖೆ","c.col":"Δ = 0: ಏಕರೇಖೀಯ",
  "c.ex.stall":"ಎರಡು ಬಿಲ್‌ಗಳು","c.ex.map":"ತೋಟದ ಶೃಂಗಗಳು","c.ex.poles":"ಮೂರು ಕಂಬಗಳು","c.ex.press":"ಹಿಗ್ಗಿದ ಮುದ್ರೆ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; dw = route boost; cw = Cramer words, tw = triangle words (read by parse)
kw:{
  en:{w3:["3 × 3","3x3","cofactor","minor"],wi:["adjoint","inverse of a matrix","matrix method","a⁻¹"],law:["cofactor","minors and cofactors","adjoint","inverse of a matrix","matrix method","properties of determinants","3 × 3 determinant","determinant","cramer","collinear","area scale factor","ad - bc","ad − bc"],
    ex:{turn:["game sprite", "rotation matrix", "reflection matrix", "transformation matrix"],stall:["fruit stall","apples and bananas","two bills"],map:["school map","triangular garden","vertices"],poles:["street light","lamp post","poles","in a straight line"],press:["factory press","stamp","area scale factor","stretch"]},
    param:{a:["entry"]},
    dw:["rotation matrix","transformation matrix","reflection matrix","cofactor","adjoint","inverse of a matrix","matrix method","determinant","cramer","collinear","area scale factor"],cw:["cramer","solve"],tw:["triangle","vertices","collinear"]},
  es:{w3:["3 × 3","cofactor","menor"],wi:["adjunta","inversa","método matricial"],law:["cofactor","adjunta","inversa de una matriz","método matricial","propiedades de los determinantes","determinante","regla de cramer","colineal","factor de escala del área"],
    ex:{turn:["videojuego", "matriz de giro", "matriz de reflexión"],stall:["puesto de frutas","manzanas y plátanos","dos tickets"],map:["mapa escolar","jardín triangular","vértices"],poles:["farola","poste","en línea recta"],press:["prensa","sello","estira"]},
    param:{a:["entrada"]},
    dw:["matriz de giro","matriz de transformación","cofactor","adjunta","inversa de la matriz","inversa por la adjunta","determinante","colineal"],cw:["cramer","resuelve"],tw:["triángulo","vértices","colineal"]},
  hi:{w3:["3 × 3","सहखंडों","उपसारणिक"],wi:["सहखंडज","व्युत्क्रम","आव्यूह विधि"],law:["सहखंड","उपसारणिक","सहखंडज","आव्यूह का व्युत्क्रम","आव्यूह विधि","सारणिकों के गुण","सारणिक","क्रेमर","संरेख"],
    ex:{turn:["खेल के पात्र", "घूर्णन आव्यूह"],stall:["फल की दुकान","सेब और केले","दो बिल"],map:["विद्यालय के नक्शे","नक्शा","त्रिभुजाकार बगीचा","बगीचे"],poles:["सड़क की बत्ति","खंभे","एक सीध"],press:["कारखाने का प्रेस","प्रेस","ठप्पा"]},
    param:{a:["अवयव"]},
    dw:["घूर्णन आव्यूह","रूपांतरण आव्यूह","सहखंड","सहखंडज","आव्यूह का व्युत्क्रम","सारणिक","क्रेमर","संरेख"],cw:["क्रेमर","हल"],tw:["त्रिभुज","शीर्ष","संरेख"]},
  te:{w3:["3 × 3","సహకారక","ఉపనిర్ధారక"],wi:["అనుబంధ మాత్రిక","విలోమ","మాత్రికా పద్ధతి"],law:["సహకారక","ఉపనిర్ధారక","అనుబంధ మాత్రిక","విలోమ మాత్రిక","మాత్రికా పద్ధతి","నిర్ధారకాల ధర్మాలు","నిర్ధారక","క్రామర్","సరేఖీయ"],
    ex:{turn:["ఆట పాత్ర", "భ్రమణ మాత్రిక"],stall:["పండ్ల దుకాణ","ఆపిల్","రెండు బిల్లులు"],map:["పాఠశాల పటం","త్రిభుజాకార తోట","తోట"],poles:["వీధి దీపా","స్తంభాలు","ఒకే వరుస"],press:["కర్మాగార ప్రెస్","ప్రెస్","ముద్ర"]},
    param:{a:["మూలకం"]},
    dw:["భ్రమణ మాత్రిక","రూపాంతర మాత్రిక","సహకారక","అనుబంధ మాత్రిక","విలోమ మాత్రిక","నిర్ధారక","క్రామర్","సరేఖీయ"],cw:["క్రామర్","సాధించ"],tw:["త్రిభుజ","శీర్షాలు","సరేఖీయ"]},
  ta:{w3:["3 × 3","இணைக்காரணி","சிற்றணிக்கோவை"],wi:["சேர்ப்பு அணி","நேர்மாறு","அணி முறை"],law:["இணைக்காரணி","சிற்றணிக்கோவை","சேர்ப்பு அணி","நேர்மாறு அணி","அணி முறை","அணிக்கோவையின் பண்புகள்","அணிக்கோவை","கிராமர்","ஒரே கோட்டிலமை"],
    ex:{turn:["விளையாட்டுப் பாத்திர", "சுழற்சி அணி"],stall:["பழக்கடை","ஆப்பிள்","இரு ரசீது"],map:["பள்ளி வரைபட","முக்கோணத் தோட்ட","தோட்ட"],poles:["தெரு விளக்கு","கம்பங்கள்","ஒரே வரிசை"],press:["அழுத்தி","தொழிற்சாலை","முத்திரை"]},
    param:{a:["உறுப்பு"]},
    dw:["சுழற்சி அணி","உருமாற்ற அணி","இணைக்காரணி","சேர்ப்பு அணி","நேர்மாறு அணி","அணிக்கோவை","கிராமர்","ஒரே கோட்டிலமை"],cw:["கிராமர்","தீர்க்க"],tw:["முக்கோண","முனைகள்","ஒரே கோட்டிலமை"]},
  kn:{w3:["3 × 3","ಸಹಾಂಶ","ಉಪನಿರ್ಧಾರಕ"],wi:["ಅನುಬಂಧ","ವಿಲೋಮ","ಮಾತೃಕಾ ವಿಧಾನ"],law:["ಸಹಾಂಶ","ಉಪನಿರ್ಧಾರಕ","ಅನುಬಂಧ ಮಾತೃಕೆ","ವಿಲೋಮ ಮಾತೃಕೆ","ಮಾತೃಕಾ ವಿಧಾನ","ನಿರ್ಧಾರಕಗಳ ಗುಣ","ನಿರ್ಧಾರಕ","ಕ್ರೇಮರ್","ಏಕರೇಖೀಯ"],
    ex:{turn:["ಆಟದ ಪಾತ್ರ", "ಭ್ರಮಣ ಮಾತೃಕೆ"],stall:["ಹಣ್ಣಿನ ಅಂಗಡಿ","ಸೇಬು","ಎರಡು ಬಿಲ್"],map:["ಶಾಲೆಯ ನಕ್ಷೆ","ತ್ರಿಕೋನ ತೋಟ","ತೋಟ"],poles:["ಬೀದಿ ದೀಪ","ಕಂಬಗಳು","ಒಂದೇ ಸಾಲ"],press:["ಒತ್ತು ಯಂತ್ರ","ಕಾರ್ಖಾನೆ","ಮುದ್ರೆ"]},
    param:{a:["ಅಂಶ"]},
    dw:["ಭ್ರಮಣ ಮಾತೃಕೆ","ರೂಪಾಂತರ ಮಾತೃಕೆ","ಸಹಾಂಶ","ಅನುಬಂಧ ಮಾತೃಕೆ","ವಿಲೋಮ","ನಿರ್ಧಾರಕ","ಕ್ರೇಮರ್","ಏಕರೇಖೀಯ"],cw:["ಕ್ರೇಮರ್","ಬಿಡಿಸಿ"],tw:["ತ್ರಿಭುಜ","ಶೃಂಗ","ಏಕರೇಖೀಯ"]}
}
});
})(window.TB);
