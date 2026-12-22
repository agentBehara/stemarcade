// Coordinate Geometry — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='coord', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const par=v=>v<0?'('+fmt(v)+')':fmt(v);
const pt=(x,y)=>'('+fmt(x)+', '+fmt(y)+')';
const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
const U=s=>s?' '+s:'';
TB.topic({
id:ID, subj:'math', ord:16, short:"d = √((x₂ − x₁)² + (y₂ − y₁)²)",
hint:[],
route:[{re:'\\(\\s*-?\\d+(\\.\\d+)?\\s*,\\s*-?\\d+(\\.\\d+)?\\s*\\)',s:10}],   // a point written (x, y) belongs here
formula:'AB = √((x₂ − x₁)² + (y₂ − y₁)²)  ·  P = ((m·x₂ + n·x₁) ÷ (m + n), (m·y₂ + n·y₁) ÷ (m + n))',
params:{ x1:{l:'p.x1',u:'',min:-20,max:20,step:0.5}, y1:{l:'p.y1',u:'',min:-20,max:20,step:0.5}, x2:{l:'p.x2',u:'',min:-20,max:20,step:0.5}, y2:{l:'p.y2',u:'',min:-20,max:20,step:0.5},
         m:{l:'p.m',u:'',min:0,max:10,step:0.5}, n:{l:'p.n',u:'',min:0.5,max:10,step:0.5} },
examples:[
  {id:'delivery',set:{x1:1,y1:2,x2:7,y2:10,m:1,n:1},ic:['🏪','🏠','🛵']},
  {id:'meet',set:{x1:2,y1:3,x2:10,y2:9,m:1,n:1},ic:['🏠','🏡','☕']},
  {id:'road',set:{x1:-2,y1:1,x2:10,y2:7,m:1,n:2},ic:['🏘️','🏫','🚏']},
  {id:'treasure',set:{x1:1,y1:1,x2:7,y2:4,m:2,n:1},ic:['🌴','🪨','❌']},
  {id:'plot',set:{x1:-4,y1:-2,x2:6,y2:-2,m:2,n:6},ic:['🌾','🌾','🌾']},
  {id:'circ',set:{x1:2,y1:1,x2:6,y2:4,m:1,n:1},ic:['📡','📱','📡']}
],
calc(p){ const dx=p.x2-p.x1, dy=p.y2-p.y1, d=Math.hypot(dx,dy), s=p.m+p.n;
  return {dx,dy,d,g:Math.abs(dx)+Math.abs(dy),mx:(p.x1+p.x2)/2,my:(p.y1+p.y2)/2,px:(p.m*p.x2+p.n*p.x1)/s,py:(p.m*p.y2+p.n*p.y1)/s,ap:d*p.m/s,pb:d*p.n/s}; },
vals(p,r,ex){ if(ex.id==='plot'){ const T=this.tri(p); return [['A, B, C',pt(p.x1,p.y1)+' '+pt(p.x2,p.y2)+' '+pt(p.m,p.n)],[tx('v.sides'),fmt(T.ab)+', '+fmt(T.bc)+', '+fmt(T.ca)],[tx('v.per'),fmt(T.P)],[tx('v.area'),fmt(T.area)],[tx('v.quad'),[this.quad(p.x1,p.y1),this.quad(p.x2,p.y2),this.quad(p.m,p.n)].join(', ')]]; }
  if(ex.id==='circ') return [[tx('v.centre'),pt(p.x1,p.y1)],['P',pt(p.x2,p.y2)],['r',fmt(r.d)],[tx('v.eq'),'(x − ('+fmt(p.x1)+'))² + (y − ('+fmt(p.y1)+'))² = '+fmt(r.d*r.d)]];
  const u=exT(this,ex,'u'), rows=[['A',pt(p.x1,p.y1)],['B',pt(p.x2,p.y2)],[tx('v.d'),fmt(r.d)+U(u)],[tx('v.mid'),pt(r.mx,r.my)],[tx('v.sec',{m:fmt(p.m),n:fmt(p.n)}),pt(r.px,r.py)]];
  if(ex.id==='delivery') rows.push([tx('v.grid'),fmt(r.g)+U(u)]); return rows; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), f=fmt, out=[], id=ex.id, u=U(exT(this,ex,'u')), N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and points are filled in with {placeholders}.
  const A=pt(p.x1,p.y1), B=pt(p.x2,p.y2), ax=Math.abs(r.dx), ay=Math.abs(r.dy), grid=S('grid'), ap=v=>Math.abs(v-N(v))<1e-9?'':'≈ ';
  if(id==='plot'){ const T=this.tri(p);
    out.push(S('pl0',{A,B,C:pt(p.m,p.n)}));
    out.push(grid);
    out.push(S('pl1',{ab:f(T.ab),bc:f(T.bc),ca:f(T.ca),P:f(T.P)}));
    out.push(T.area<1e-9?S('pl0a'):S('pl2',{a:f(T.area)})+(T.right?' '+S('plR'):''));
    out.push(S('plTry')); return out; }
  if(id==='circ'){
    out.push(S('ci0',{A,B}));
    out.push(S('ci1'));
    out.push(S('ci2',{ax:f(ax),ay:f(ay),s:f(r.dx*r.dx+r.dy*r.dy),ap:ap(r.d),d:f(r.d)}));
    out.push(r.d<1e-9?S('ci3z'):S('ci3',{d2:f(r.d*r.d)}));
    out.push(S('ciTry')); return out; }
  out.push(S(id==='road'&&p.m===1?'road1':id,{A,B,m:f(p.m),n:f(p.n)}));
  out.push(grid);
  if(r.d<1e-9){ out.push(S('same')); out.push(S('sameTry')); return out; }
  out.push(S('ab',{ax:f(ax),lr:S(r.dx<0?'left':'right'),ay:f(ay),du:S(r.dy<0?'down':'up'),s:f(r.dx*r.dx+r.dy*r.dy),ap:ap(r.d),d:f(r.d)+u}));
  if(id==='delivery') out.push(S('dl',{ax:f(ax),ay:f(ay),g:f(r.g)+u})+' '+(ax<1e-9||ay<1e-9?S('dlSame'):S('dlDrone',{s:f(r.g-r.d)+u})));
  else if(id==='meet') out.push(S('mt',{x1:f(p.x1),x2:f(p.x2),mx:f(r.mx),y1:f(p.y1),y2:f(p.y2),my:f(r.my),M:pt(r.mx,r.my),h:f(r.d/2)+u}));
  else out.push(p.m<1e-9?S('rd0',{m:f(p.m),n:f(p.n),A}):S('rd',{m:f(p.m),n:f(p.n),t:f(p.m+p.n),P:pt(r.px,r.py),e1:eq(N(r.d)*p.m/(p.m+p.n),r.ap),ap:f(r.ap)+u,e2:eq(N(r.d)*p.n/(p.m+p.n),r.pb),pb:f(r.pb)+u}));
  out.push(S(id==='delivery'?'dlTry':id==='meet'?'mtTry':'rdTry'));
  return out; },
talk(p,r,ex){ const u=exT(this,ex,'u');
  const t1=tx('t1',{x2:par(p.x2),x1:par(p.x1),y2:par(p.y2),y1:par(p.y1),a:fmt(r.dx*r.dx),b:fmt(r.dy*r.dy),d:fmt(r.d)+U(u)});
  const t2=tx('t2',{m:fmt(p.m),n:fmt(p.n),P:pt(r.px,r.py),M:pt(r.mx,r.my)});
  const k={g:fmt(r.g)+U(u),dx:fmt(Math.abs(r.dx)),dy:fmt(Math.abs(r.dy)),d:fmt(r.d)+U(u),h:fmt(r.d/2)+U(u),ap:fmt(r.ap)+U(u),pb:fmt(r.pb)+U(u),m:fmt(p.m),n:fmt(p.n),Q:pt((p.n*p.x2+p.m*p.x1)/(p.m+p.n),(p.n*p.y2+p.m*p.y1)/(p.m+p.n))};
  const tq=tx('t5',{A:pt(p.x1,p.y1),qa:this.quad(p.x1,p.y1),B:pt(p.x2,p.y2),qb:this.quad(p.x2,p.y2)});
  if(ex.id==='plot'){ const T=this.tri(p); return [tx('t1.plot',{P:fmt(T.P),A:fmt(T.area)}),tq,tx(T.right?'t3.right':'t3.plot'),tx('t6')]; }
  if(ex.id==='circ') return [tx('t1.circ',{h:fmt(p.x1),k:fmt(p.y1),r:fmt(r.d),r2:fmt(r.d*r.d)}),tx('t2.circ'),tq,tx('t6')];
  return [t1,t2,tx('t3.'+ex.id,k),tx('t4.'+ex.id),tq]; },
quad(x,y){ const W2='\u2060'; return Math.abs(x)<1e-9||Math.abs(y)<1e-9?'0':x>0&&y>0?'I':x<0&&y>0?'I'+W2+'I':x<0?'I'+W2+'I'+W2+'I':'I'+W2+'V'; },
tri(p){ const A=[p.x1,p.y1],B=[p.x2,p.y2],C=[p.m,p.n], d=(P,Q)=>Math.hypot(Q[0]-P[0],Q[1]-P[1]), ab=d(A,B), bc=d(B,C), ca=d(C,A);
  const sh=0.5*Math.abs(A[0]*B[1]-B[0]*A[1]+B[0]*C[1]-C[0]*B[1]+C[0]*A[1]-A[0]*C[1]); const s=[ab,bc,ca].sort((a,b)=>a-b);
  return {A,B,C,ab,bc,ca,P:ab+bc+ca,area:sh,right:Math.abs(s[0]*s[0]+s[1]*s[1]-s[2]*s[2])<1e-6*Math.max(1,s[2]*s[2])}; },
draw2(c,W,H,p,r,t,ex){ sky(c,W,H,THEME.sky,THEME.sky); const ph=t>=999?1:clamp(((t%7)/7)/0.65,0,1), T=this.tri(p), circ=ex.id==='circ';
  const R=r.d, xs=circ?[p.x1-R,p.x1+R,0]:[0,p.x1,p.x2,p.m], ys=circ?[p.y1-R,p.y1+R,0]:[0,p.y1,p.y2,p.n];
  const X0=Math.min(...xs)-1.5, X1=Math.max(...xs)+1.5, Y0=Math.min(...ys)-1.5, Y1=Math.max(...ys)+1.5, gx=40, gy=26, gw=540, gh=480, s=Math.min(gw/(X1-X0),gh/(Y1-Y0));
  const ox=gx+(gw-(X1-X0)*s)/2, oy=gy+gh-(gh-(Y1-Y0)*s)/2, X=x=>ox+(x-X0)*s, Y=y=>oy-(y-Y0)*s, st=nice(Math.max(1,24/s));
  c.save(); c.lineWidth=1; c.strokeStyle=THEME.grid; for(let v=Math.ceil(X0/st)*st;v<=X1;v+=st){ c.beginPath(); c.moveTo(X(v),Y(Y0)); c.lineTo(X(v),Y(Y1)); c.stroke(); } for(let v=Math.ceil(Y0/st)*st;v<=Y1;v+=st){ c.beginPath(); c.moveTo(X(X0),Y(v)); c.lineTo(X(X1),Y(v)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X(X0),Y(0)); c.lineTo(X(X1),Y(0)); c.moveTo(X(0),Y(Y0)); c.lineTo(X(0),Y(Y1)); c.stroke();
  // quadrant names
  [[1,1,'I'],[-1,1,'I\u2060I'],[-1,-1,'I\u2060I\u2060I'],[1,-1,'I\u2060V']].forEach(([sx,sy,q])=>{ const qx=sx>0?(X(0)+X(X1))/2:(X(X0)+X(0))/2, qy=sy>0?(Y(0)+Y(Y1))/2:(Y(Y0)+Y(0))/2; if(Math.abs(qx-X(0))>30&&Math.abs(qy-Y(0))>30){ c.fillStyle=THEME.muted; c.globalAlpha=0.5; c.font='800 28px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(q,qx,qy); c.globalAlpha=1; } });
  if(circ){ const A=[X(p.x1),Y(p.y1)], B=[X(p.x2),Y(p.y2)]; c.fillStyle='#4fc3f7'; c.globalAlpha=0.18; c.beginPath(); c.arc(A[0],A[1],R*s,0,7); c.fill(); c.globalAlpha=1;
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.arc(A[0],A[1],R*s,0,7*ph); c.stroke(); c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke();
    c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('📡',A[0],A[1]-18); c.fillText('📱',B[0],B[1]-16);
    label(c,'C'+pt(p.x1,p.y1),A[0],A[1]+22,THEME.vel,14); label(c,'P'+pt(p.x2,p.y2),B[0],B[1]+22,THEME.force,14); label(c,'r = '+fmt(R),(A[0]+B[0])/2,(A[1]+B[1])/2-16,THEME.force,14);
    readout(c,['(x − h)² + (y − k)² = r²','(x − ('+fmt(p.x1)+'))² + (y − ('+fmt(p.y1)+'))² = '+fmt(R*R),'r = √('+fmt(r.dx*r.dx)+' + '+fmt(r.dy*r.dy)+') = '+fmt(R)],W-360,24); }
  else { const V=[T.A,T.B,T.C].map(P=>[X(P[0]),Y(P[1])]); c.fillStyle='#9ccc65'; c.globalAlpha=0.45*ph+0.1; c.beginPath(); V.forEach((P,i)=>i?c.lineTo(...P):c.moveTo(...P)); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    ['A','B','C'].forEach((L,i)=>{ const P=[T.A,T.B,T.C][i]; c.fillStyle=THEME.gold; c.beginPath(); c.arc(V[i][0],V[i][1],6,0,7); c.fill(); label(c,L+pt(P[0],P[1]),V[i][0],V[i][1]-20,THEME.ink,14); });
    readout(c,['AB = '+fmt(T.ab)+', BC = '+fmt(T.bc)+', CA = '+fmt(T.ca),'P = '+fmt(T.P),'A = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|','A = '+fmt(T.area)],W-380,24); }
  c.restore(); },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='plot'||ex.id==='circ') return this.draw2(c,W,H,p,r,t,ex);
  sky(c,W,H,THEME.sky,THEME.sky);
  const id=ex.id, u=exT(this,ex,'u'), ph=t>=999?1:clamp(((t%7)/7)/0.65,0,1), same=Math.abs(p.m-p.n)<1e-9;
  const xs=[0,p.x1,p.x2,r.px], ys=[0,p.y1,p.y2,r.py];
  let X0=Math.min(...xs)-1.5, X1=Math.max(...xs)+1.5, Y0=Math.min(...ys)-1.5, Y1=Math.max(...ys)+1.5;
  const gx=42, gy=26, gw=548, gh=470, s=Math.min(gw/(X1-X0),gh/(Y1-Y0)), ox=gx+(gw-(X1-X0)*s)/2, oy=gy+gh-(gh-(Y1-Y0)*s)/2;
  const X=x=>ox+(x-X0)*s, Y=y=>oy-(y-Y0)*s, st=nice(Math.max(1,24/s));
  c.save();
  if(id==='treasure'){ c.fillStyle='rgba(214,170,90,0.22)'; c.fillRect(X(X0),Y(Y1),(X1-X0)*s,(Y1-Y0)*s); }
  if(id==='delivery'&&st===1&&s>=16){ c.fillStyle='rgba(150,150,180,0.22)'; for(let gx0=Math.ceil(X0);gx0<X1-1;gx0++) for(let gy0=Math.ceil(Y0);gy0<Y1-1;gy0++){ rr(c,X(gx0)+4,Y(gy0+1)+4,s-8,s-8,3); c.fill(); } }
  // grid, axes and numbers
  c.lineWidth=1; c.strokeStyle=THEME.grid; c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center';
  const lab=Math.max(st,nice(Math.max(1,40/s)));
  for(let v=Math.ceil(X0/st)*st;v<=X1;v+=st){ c.beginPath(); c.moveTo(X(v),Y(Y0)); c.lineTo(X(v),Y(Y1)); c.stroke(); if(Math.abs(v/lab-Math.round(v/lab))<1e-9&&Math.abs(v)>1e-9) c.fillText(fmt(v),X(v),Y(0)+16); }
  c.textAlign='right'; for(let v=Math.ceil(Y0/st)*st;v<=Y1;v+=st){ c.beginPath(); c.moveTo(X(X0),Y(v)); c.lineTo(X(X1),Y(v)); c.stroke(); if(Math.abs(v/lab-Math.round(v/lab))<1e-9&&Math.abs(v)>1e-9) c.fillText(fmt(v),X(0)-5,Y(v)+4); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X(X0),Y(0)); c.lineTo(X(X1),Y(0)); c.moveTo(X(0),Y(Y0)); c.lineTo(X(0),Y(Y1)); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText('x',X(X1)-14,Y(0)-8); c.fillText('y',X(0)+8,Y(Y1)+14); c.fillText('O',X(0)+4,Y(0)+16);
  const A=[X(p.x1),Y(p.y1)], B=[X(p.x2),Y(p.y2)], P=[X(r.px),Y(r.py)], M=[X(r.mx),Y(r.my)];
  // the segment (a road for the road example), legs Δx and Δy
  if(id==='road'){ c.strokeStyle='#5d6470'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.lineCap='butt'; c.strokeStyle='#ffd54f'; c.setLineDash([10,10]); c.lineWidth=2; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.setLineDash([]); }
  else { c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=THEME.fric; c.lineWidth=2.5; c.setLineDash([7,6]); c.beginPath(); c.moveTo(...A); c.lineTo(B[0],A[1]); c.lineTo(...B); c.stroke(); c.setLineDash([]);
  if(Math.abs(r.dx)>1e-9) label(c,'Δx = '+fmt(r.dx),(A[0]+B[0])/2,A[1]+(r.dy>=0?18:-18),THEME.fric,13);
  if(Math.abs(r.dy)>1e-9) label(c,'Δy = '+fmt(r.dy),B[0]+(r.dx>=0?10:-10),(A[1]+B[1])/2,THEME.fric,13,r.dx>=0?'left':'right');
  // the traveller
  c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle';
  if(id==='delivery'){ const L1=Math.abs(B[0]-A[0]), L2=Math.abs(B[1]-A[1]), L=L1+L2||1, k=ph*L; const q=k<=L1?[A[0]+(B[0]-A[0])*(L1?k/L1:0),A[1]]:[B[0],A[1]+(B[1]-A[1])*(L2?(k-L1)/L2:0)]; c.fillText(ex.ic[2],q[0],q[1]-12); }
  else if(id==='meet'){ const f=ph; c.fillText('🧍',A[0]+(M[0]-A[0])*f,A[1]+(M[1]-A[1])*f-14); c.fillText('🧍',B[0]+(M[0]-B[0])*f,B[1]+(M[1]-B[1])*f-14); }
  else if(id==='road'){ c.fillText('🚌',A[0]+(B[0]-A[0])*ph,A[1]+(B[1]-A[1])*ph-16); }
  else { const n=10; for(let i=0;i<n*ph;i++){ const f=i/n*(p.m/(p.m+p.n)); c.font='14px '+CF; c.fillText('👣',A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f); } }
  c.font='28px '+CF; c.fillText(ex.ic[0],A[0],A[1]-24); c.fillText(ex.ic[1],B[0],B[1]-24); c.textBaseline='alphabetic';
  // points and their labels (always visible)
  const dot=(q,col,rad)=>{ c.fillStyle=col; c.beginPath(); c.arc(q[0],q[1],rad,0,7); c.fill(); };
  dot(A,THEME.vel,7); dot(B,THEME.force,7);
  const ux=(B[0]-A[0])/(Math.hypot(B[0]-A[0],B[1]-A[1])||1), uy=(B[1]-A[1])/(Math.hypot(B[0]-A[0],B[1]-A[1])||1);
  label(c,'A'+pt(p.x1,p.y1),clamp(A[0]-ux*62,gx+50,gx+gw-50),clamp(A[1]-uy*30+18,gy+12,gy+gh-12),THEME.vel,15);
  label(c,'B'+pt(p.x2,p.y2),clamp(B[0]+ux*62,gx+50,gx+gw-50),clamp(B[1]+uy*30+18,gy+12,gy+gh-12),THEME.force,15);
  const pulse=t>=999?0:2*Math.abs(Math.sin(t*3));
  if(!same){ dot(M,THEME.good,6); label(c,'M'+pt(r.mx,r.my),clamp(M[0]-uy*70,gx+50,gx+gw-50),clamp(M[1]+ux*30,gy+12,gy+gh-12),THEME.good,14); }
  if(id==='road'||id==='treasure'){ c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ex.ic[2],P[0],P[1]-22); c.textBaseline='alphabetic'; }
  else if(same){ c.font='24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ex.ic[2],P[0],P[1]+24); c.textBaseline='alphabetic'; }
  dot(P,THEME.gold,8+pulse);
  label(c,(same?'M = P':'P')+pt(r.px,r.py),clamp(P[0]+uy*80,gx+60,gx+gw-60),clamp(P[1]-ux*34,gy+12,gy+gh-12),THEME.gold,16);
  // right column: formulas with the numbers
  const cx=612, cw=W-cx-12;
  readout(c,[exName(this,ex),'AB = '+fmt(r.d)+U(u),'M = '+pt(r.mx,r.my),'P ('+fmt(p.m)+' : '+fmt(p.n)+') = '+pt(r.px,r.py)],cx,20);
  const steps=[`Δx = ${par(p.x2)} − ${par(p.x1)} = ${fmt(r.dx)}`,`Δy = ${par(p.y2)} − ${par(p.y1)} = ${fmt(r.dy)}`,`AB = √(${fmt(r.dx*r.dx)} + ${fmt(r.dy*r.dy)}) = ${fmt(r.d)}`,
    `x = (${fmt(p.m)} × ${par(p.x2)} + ${fmt(p.n)} × ${par(p.x1)}) ÷ ${fmt(p.m+p.n)} = ${fmt(r.px)}`,`y = (${fmt(p.m)} × ${par(p.y2)} + ${fmt(p.n)} × ${par(p.y1)}) ÷ ${fmt(p.m+p.n)} = ${fmt(r.py)}`];
  const hi=t>=999?-1:Math.floor(t/1.4)%steps.length;
  steps.forEach((sx,i)=>{ const y=168+i*30; if(i===hi) label(c,sx,cx+cw/2,y,THEME.gold,13); else { c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(sx,cx+cw/2,y,cw); c.textBaseline='alphabetic'; } });
  const note=id==='delivery'?tx('c.grid',{g:fmt(r.g)+U(u),d:fmt(r.d)+U(u)}):id==='meet'?tx('c.half',{h:fmt(r.d/2)+U(u)}):tx('c.ap',{ap:fmt(r.ap)+U(u),pb:fmt(r.pb)+U(u)});
  label(c,note,cx+cw/2,340,THEME.good,14);
  label(c,tx('c.sec'),cx+cw/2,390,THEME.muted,13);
  c.restore();
},
problems(p,r,ex){ const u=exT(this,ex,'u');
  let cur={from:true,q:tx('q1',{A:pt(p.x1,p.y1),B:pt(p.x2,p.y2),m:fmt(p.m),n:fmt(p.n)}),steps:[
    `AB = √((${par(p.x2)} − ${par(p.x1)})² + (${par(p.y2)} − ${par(p.y1)})²) = √(${fmt(r.dx*r.dx)} + ${fmt(r.dy*r.dy)}) = ${fmt(r.d)}`,
    `x = (${fmt(p.m)} × ${par(p.x2)} + ${fmt(p.n)} × ${par(p.x1)}) ÷ (${fmt(p.m)} + ${fmt(p.n)}) = ${fmt(r.px)}`,
    `y = (${fmt(p.m)} × ${par(p.y2)} + ${fmt(p.n)} × ${par(p.y1)}) ÷ (${fmt(p.m)} + ${fmt(p.n)}) = ${fmt(r.py)}`],ans:`AB = ${fmt(r.d)}${U(u)}, P${pt(r.px,r.py)}`};
  const T=pick([[3,4],[5,12],[6,8],[8,15],[9,12]]), sx=pick([1,-1]), sy=pick([1,-1]), ax=rint(-5,5), ay=rint(-5,5), bx=ax+sx*T[0], by=ay+sy*T[1], d2=Math.hypot(T[0],T[1]);
  const q2={q:tx('q2',{A:pt(ax,ay),B:pt(bx,by)}),steps:[`AB = √((${par(bx)} − ${par(ax)})² + (${par(by)} − ${par(ay)})²)`,`= √(${T[0]*T[0]} + ${T[1]*T[1]}) = √${T[0]*T[0]+T[1]*T[1]} = ${d2}`],ans:`AB = ${d2}`};
  const px=rint(-6,8), py=rint(-6,8), qx=px+2*rint(-5,5), qy=py+2*rint(1,6);
  const q3={q:tx('q3',{P:pt(px,py),Q:pt(qx,qy)}),steps:[`x = (${par(px)} + ${par(qx)}) ÷ 2 = ${fmt((px+qx)/2)}`,`y = (${par(py)} + ${par(qy)}) ÷ 2 = ${fmt((py+qy)/2)}`],ans:'M'+pt((px+qx)/2,(py+qy)/2)};
  const R=pick([[1,2],[2,1],[1,3],[3,2],[2,3]]), k=R[0]+R[1], vx=pick([1,2,-1]), vy=pick([1,2,3]), Ax=rint(-4,4), Ay=rint(-4,4), Bx=Ax+k*vx, By=Ay+k*vy, Px=Ax+R[0]*vx, Py=Ay+R[0]*vy;
  const q4={q:tx('q4',{A:pt(Ax,Ay),B:pt(Bx,By),m:R[0],n:R[1]}),steps:[`x = (${R[0]} × ${par(Bx)} + ${R[1]} × ${par(Ax)}) ÷ ${k} = ${fmt(Px)}`,`y = (${R[0]} × ${par(By)} + ${R[1]} × ${par(Ay)}) ÷ ${k} = ${fmt(Py)}`],ans:'P'+pt(Px,Py)};
  if(ex.id==='plot'){ const T=this.tri(p); cur={from:true,q:tx('q1.plot',{A:pt(p.x1,p.y1),B:pt(p.x2,p.y2),C:pt(p.m,p.n)}),steps:['AB = '+fmt(T.ab)+', BC = '+fmt(T.bc)+', CA = '+fmt(T.ca),'P = '+fmt(T.P),'A = ½|'+fmt(p.x1)+'('+fmt(p.y2)+' − '+fmt(p.n)+') + '+fmt(p.x2)+'('+fmt(p.n)+' − '+fmt(p.y1)+') + '+fmt(p.m)+'('+fmt(p.y1)+' − '+fmt(p.y2)+')|'],ans:'P = '+fmt(T.P)+', A = '+fmt(T.area)}; }
  if(ex.id==='circ') cur={from:true,q:tx('q1.circ',{C:pt(p.x1,p.y1),P:pt(p.x2,p.y2)}),steps:['r² = '+fmt(r.dx*r.dx)+' + '+fmt(r.dy*r.dy)+' = '+fmt(r.d*r.d),'(x − h)² + (y − k)² = r²'],ans:'(x − ('+fmt(p.x1)+'))² + (y − ('+fmt(p.y1)+'))² = '+fmt(r.d*r.d)};
  const w5=pick([4,6,8]), h5=pick([3,5,7]), x5=rint(-3,2), y5=rint(-3,2);
  const q5={q:tx('q5',{A:pt(x5,y5),B:pt(x5+w5,y5),C:pt(x5+w5,y5+h5),D:pt(x5,y5+h5)}),steps:[tx('s5a',{w:w5,h:h5}),tx('s5b',{d:fmt(Math.hypot(w5,h5))})],ans:tx('a5')};
  const T6=pick([[0,0,4,0,0,3],[1,1,7,1,1,9],[-2,0,4,0,1,5]]), A6=0.5*Math.abs(T6[0]*(T6[3]-T6[5])+T6[2]*(T6[5]-T6[1])+T6[4]*(T6[1]-T6[3]));
  const q6={q:tx('q6',{A:pt(T6[0],T6[1]),B:pt(T6[2],T6[3]),C:pt(T6[4],T6[5])}),steps:['A = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|','A = '+fmt(A6)],ans:fmt(A6)};
  const q7x=rint(-5,5), q7y=rint(-5,5), q7r=pick([3,4,5,6]);
  const q7={q:tx('q7',{C:pt(q7x,q7y),r:q7r}),steps:['(x − h)² + (y − k)² = r²','h = '+q7x+', k = '+q7y+', r² = '+q7r*q7r],ans:'(x − ('+q7x+'))² + (y − ('+q7y+'))² = '+q7r*q7r};
  const q8x=pick([-3,4,-6,2]), q8y=pick([5,-2,-7,3]);
  const q8={q:tx('q8',{P:pt(q8x,q8y)}),steps:[tx('s8',{x:q8x,y:q8y}),(q8x>0?'x > 0':'x < 0')+', '+(q8y>0?'y > 0':'y < 0')],ans:tx('a8',{q:this.quad(q8x,q8y)})};
  return [cur,q2,q3,q4,q5,q6,q7,q8]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase().replace(/[−–]/g,'-');
  nums.forEach(n=>{ n.kind='used'; });
  const P=[...low.matchAll(/\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)/g)];
  if(P.length>=2){ setP('x1',+P[0][1],'A('+P[0][1]+', '+P[0][2]+')'); x.p.y1=clamp(+P[0][2],-20,20); setP('x2',+P[1][1],'B('+P[1][1]+', '+P[1][2]+')'); x.p.y2=clamp(+P[1][2],-20,20); }
  if(ex.id==='plot'&&P.length>=3){ setP('m',+P[2][1],'C('+P[2][1]+', '+P[2][2]+')'); x.p.n=clamp(+P[2][2],0.5,10); return; }
  if(ex.id==='circ') return;
  const R=low.match(/(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/);
  if(R){ setP('m',+R[1],'m : n = '+R[1]+' : '+R[2]); x.p.n=clamp(+R[2],0.5,10); }
  else if(x.has(low,K.mid)){ setP('m',1,'m : n = 1 : 1'); x.p.n=1; } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","delivery from the shop at (1, 2) to a house at (7, 10) on a city grid","delivery",{"x1":1,"y1":2,"x2":7,"y2":10}],
  ["en","two friends live at (2, 3) and (10, 9) and want to meet halfway","meet",{"x1":2,"y1":3,"x2":10,"y2":9,"m":1,"n":1}],
  ["en","a bus stop divides the road from (-2, 1) to (10, 7) in the ratio 1:2","road",{"x1":-2,"y1":1,"x2":10,"y2":7,"m":1,"n":2}],
  ["en","treasure map: the treasure divides the line from the palm tree (1, 1) to the rock (7, 4) in the ratio 2:1","treasure",{"x1":1,"y1":1,"x2":7,"y2":4,"m":2,"n":1}],
  ["es","dos amigos en (2, 3) y (10, 9) quieren encontrarse a mitad de camino","meet",{"x1":2,"y1":3,"x2":10,"y2":9,"m":1,"n":1}],
  ["es","mapa del tesoro: el tesoro divide el segmento de (1, 1) a (7, 4) en la razón 2:1","treasure",{"x1":1,"y1":1,"x2":7,"y2":4,"m":2,"n":1}],
  ["hi","दुकान (1, 2) से घर (7, 10) तक डिलीवरी","delivery",{"x1":1,"y1":2,"x2":7,"y2":10}],
  ["hi","बस स्टॉप (-2, 1) से (10, 7) तक की सड़क को 1:2 में बाँटता है","road",{"x1":-2,"y1":1,"x2":10,"y2":7,"m":1,"n":2}],
  ["te","(-2, 1) నుండి (10, 7) వరకు ఉన్న రోడ్డును బస్ స్టాప్ 1:2 నిష్పత్తిలో విభజిస్తుంది","road",{"x1":-2,"y1":1,"x2":10,"y2":7,"m":1,"n":2}],
  ["te","(1, 2) దుకాణం నుండి (7, 10) ఇంటికి డెలివరీ","delivery",{"x1":1,"y1":2,"x2":7,"y2":10}],
  ["ta","(2, 3), (10, 9) இல் உள்ள இரு நண்பர்கள் நடுவில் சந்திக்க","meet",{"x1":2,"y1":3,"x2":10,"y2":9,"m":1,"n":1}],
  ["ta","புதையல் (1, 1), (7, 4) ஐ இணைக்கும் கோட்டை 2:1 விகிதத்தில் பிரிக்கிறது","treasure",{"x1":1,"y1":1,"x2":7,"y2":4,"m":2,"n":1}],
  ["kn","ನಿಧಿ (1, 1) ಮತ್ತು (7, 4) ಅನ್ನು ಸೇರಿಸುವ ರೇಖೆಯನ್ನು 2:1 ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸುತ್ತದೆ","treasure",{"x1":1,"y1":1,"x2":7,"y2":4,"m":2,"n":1}],
  ["kn","(2, 3) ಮತ್ತು (10, 9) ರಲ್ಲಿರುವ ಇಬ್ಬರು ಸ್ನೇಹಿತರು ಮಧ್ಯದಲ್ಲಿ ಭೇಟಿಯಾಗಲು","meet",{"x1":2,"y1":3,"x2":10,"y2":9,"m":1,"n":1}],
  ["en","farm plot with corners (-4, -2), (6, -2) and (2, 6): side lengths, perimeter and area from coordinates","plot",{"x1":-4,"y1":-2,"x2":6,"y2":-2,"m":2,"n":6}],
  ["en","phone tower at (2, 1) reaches a phone at (6, 4): equation of the circle","circ",{"x1":2,"y1":1,"x2":6,"y2":4}],
  ["es","terreno con esquinas (-4, -2), (6, -2) y (2, 6): perímetro y área por coordenadas","plot",{"x1":-4,"x2":6,"m":2,"n":6}],
  ["hi","मोबाइल टावर (2, 1) पर, फ़ोन (6, 4) पर: वृत्त का समीकरण","circ",{"x1":2,"x2":6}],
  ["te","పొలం మూలలు (-4, -2), (6, -2), (2, 6): నిరూపకాలతో చుట్టుకొలత, వైశాల్యం","plot",{"x1":-4,"x2":6,"m":2}],
  ["ta","கைபேசி கோபுரம் (2, 1), கைபேசி (6, 4): வட்டத்தின் சமன்பாடு","circ",{"x1":2,"x2":6}],
  ["kn","ಮೊಬೈಲ್ ಗೋಪುರ (2, 1), ಫೋನ್ (6, 4): ವೃತ್ತದ ಸಮೀಕರಣ","circ",{"x1":2,"x2":6}],
  ["kn","ಹೊಲದ ಮೂಲೆಗಳು (-4, -2), (6, -2), (2, 6): ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ವಿಸ್ತೀರ್ಣ","plot",{"x1":-4,"m":2}]
],
// every string, by language; keys are written without the "coord." prefix
i18n:{
 en:{
  "sw.grid":"A point is written (across, up): first how far right, then how far up. Negative means left or down.","sw.pl0":"A farm plot is a triangle with corners A{A}, B{B} and C{C}, in metres.","sw.pl1":"Each side is a straight distance, found with a right triangle on the grid: AB = {ab}, BC = {bc}, CA = {ca} m. Fence all round (perimeter): <b>{P} m</b>.","sw.pl0a":"The area is <b>0</b>: the three corners lie on one straight line, so there is no real triangle.","sw.pl2":"From the corner numbers the board finds the area (the \"shoelace\" rule): <b>{a} m²</b>.","sw.plR":"The sides fit a² + b² = c² (short side squared plus middle side squared equals long side squared), so it has a square corner.","sw.plTry":"Try it: move corner C (the m and n sliders). Watch the green triangle and its area change.","sw.ci0":"A phone tower stands at C{A}. A phone at P{B} is right at the edge of its signal. Distances are in km.","sw.ci1":"A <b>circle</b> is every point the same distance (the <b>radius</b>) from the centre. So the signal edge is a circle round the tower.","sw.ci2":"Radius = straight distance C to P: across {ax}, up {ay}. {ax}² + {ay}² = {s} (a number squared means times itself). Square root: {ap}<b>{d} km</b>.","sw.ci3z":"P is on the tower itself, so the radius is 0: no circle at all.","sw.ci3":"Any point whose distance from C, squared, is {d2} is on the circle: that is the circle's <b>equation</b>.","sw.ciTry":"Try it: move the phone P further away. The blue circle grows.","sw.delivery":"A rider goes from the shop A{A} to a house B{B} on a city grid, in km.","sw.meet":"Two friends live at A{A} and B{B} (in km) and want to meet halfway.","sw.road":"A road runs from village A{A} to school B{B}, in km. A bus stop P splits it in the ratio {m} : {n} ({m} parts from A for every {n} to B).","sw.road1":"A road runs from village A{A} to school B{B}, in km. A bus stop P splits it in the ratio {m} : {n} ({m} part from A for every {n} to B).","sw.treasure":"The map says: walk from the palm A{A} toward the rock B{B} (in m) and dig at the point that splits the path {m} : {n}.","sw.same":"A and B are the same point, so the distance is 0 and every \"halfway\" point is that same point.","sw.sameTry":"Try it: move B away from A.","sw.left":"left","sw.right":"right","sw.down":"down","sw.up":"up","sw.ab":"From A to B: {ax} {lr} and {ay} {du}. The straight line is the long side of a right triangle: {ax}² + {ay}² = {s} (squared means times itself), square root {ap}<b>{d}</b>.","sw.dl":"But the rider must follow the streets: {ax} + {ay} = <b>{g}</b>.","sw.dlSame":"Here the house is straight along one street, so both ways match.","sw.dlDrone":"A drone flying straight saves {s}.","sw.mt":"Halfway point M: average the across numbers, ({x1} + {x2}) ÷ 2 = {mx}, and the up numbers, ({y1} + {y2}) ÷ 2 = {my}. Meet at <b>M{M}</b>; each walks {h}.","sw.rd0":"With {m} : {n}, P takes 0 steps from A, so P is just A{A}.","sw.rd":"Split the path into {m} + {n} = {t} equal parts and go {m} of them from A: P = <b>{P}</b>. AP {e1} {ap}, PB {e2} {pb}.","sw.dlTry":"Try it: put B on the same street as A (same up number). The street route and the straight line become equal.","sw.mtTry":"Try it: move one home. M always stays exactly in the middle.","sw.rdTry":"Try it: swap m and n. P moves to the other side of the middle.",
  "name":"Coordinate Geometry",
  "fsub":"distance between A(x₁, y₁) and B(x₂, y₂); P divides AB in the ratio m : n (m = n = 1 gives the midpoint)",
  "idea":"Two numbers fix any point on a flat map. From them we get the straight distance, the halfway point and any dividing point.",
  "p.x1":"x₁ (point A)","p.y1":"y₁ (point A)","p.x2":"x₂ (point B)","p.y2":"y₂ (point B)","p.m":"m (ratio m : n)","p.n":"n (ratio m : n)",
  "ex.delivery":"🛵 Delivery on a city grid","ex.meet":"☕ Meeting halfway","ex.road":"🚏 Dividing a road","ex.treasure":"🏴‍☠️ Treasure map",
  "delivery.u":"km","meet.u":"km","road.u":"km","treasure.u":"m",
  "v.d":"distance AB","v.mid":"midpoint M","v.sec":"P dividing AB in {m} : {n}","v.grid":"along the streets",
  "t1":"AB = √(({x2} − {x1})² + ({y2} − {y1})²) = √({a} + {b}) = {d}: Pythagoras on the grid.",
  "t2":"The point dividing AB in the ratio {m} : {n} is P{P}; with 1 : 1 it is the midpoint M{M}.",
  "t3.delivery":"Along the streets the rider covers {dx} + {dy} = {g}; a drone flying straight covers only {d}.",
  "t3.meet":"Each friend walks {h} to reach M: exactly half of {d}. Ask: is M the same distance from both homes?",
  "t3.road":"AP = {ap} and PB = {pb}, so AP : PB = {m} : {n}.",
  "t3.treasure":"Ask: where would the treasure be if the ratio were turned round to {n} : {m}? (at {Q})",
  "t4.delivery":"Map apps show both: the straight-line distance and the real route along the roads.",
  "t4.meet":"The midpoint is the fair meeting place: the average of the x-values and the average of the y-values.",
  "t4.road":"Town planners place bus stops and poles at fixed fractions of a road using the section formula.",
  "t4.treasure":"Navigators and game designers fix positions with coordinates: two numbers say exactly where to dig.",
  "c.grid":"streets {g}, straight {d}","c.half":"each walks {h}","c.ap":"AP = {ap}, PB = {pb}","c.sec":"P: section formula",
  "q1":"On the board: A{A} and B{B}. Find the distance AB and the point P that divides AB in the ratio {m} : {n}.",
  "q2":"Find the distance between A{A} and B{B}.",
  "q3":"Find the midpoint of P{P} and Q{Q}.",
  "q4":"Find the point that divides the line from A{A} to B{B} in the ratio {m} : {n}.",
  "ex.plot":"🌾 Farm plot: perimeter and area from coordinates",
  "ex.circ":"📡 Phone tower: equation of a circle",
  "plot.u":"m",
  "circ.u":"km",
  "t3.plot":"Ask: how could you prove this plot is a right triangle using only its coordinates? (Check a² + b² = c², or that two slopes multiply to −1.)",
  "t4.plot":"Surveyors find land area from corner coordinates.",
  "t3.circ":"Ask: is the point (h + r, k) on the circle?",
  "t4.circ":"GPS and phone networks use circles around towers.",
  "v.sides":"sides AB, BC, CA",
  "v.per":"perimeter",
  "v.area":"area",
  "v.quad":"quadrants of A, B, C",
  "v.centre":"centre (h, k)",
  "v.eq":"equation",
  "t1.plot":"Side lengths come from the distance formula; perimeter = {P}. The area comes from the corner coordinates (the shoelace formula): A = {A}.",
  "t3.right":"Here a² + b² = c² for the sides, so this is a right triangle: a proof using only coordinates.",
  "t1.circ":"Every point (x, y) at distance {r} from the centre ({h}, {k}) satisfies (x − {h})² + (y − {k})² = {r2}: the equation of the circle comes straight from the distance formula.",
  "t2.circ":"Expanded, it reads x² + y² + Dx + Ey + F = 0; completing the square for x and for y finds the centre and radius again.",
  "t5":"Quadrants: the axes split the plane into four parts numbered anticlockwise from top right. A{A} is in quadrant {qa}, B{B} in quadrant {qb} (0 = on an axis).",
  "t6":"Coordinate proofs: compute distances, midpoints and slopes to show a shape is a parallelogram (diagonals share a midpoint), a rectangle (equal diagonals too) or a right triangle.",
  "q1.plot":"On the board: a plot has corners A{A}, B{B} and C{C}. Find its perimeter and area.",
  "q1.circ":"On the board: a tower at C{C} just reaches a phone at P{P}. Write the equation of the circle of coverage.",
  "q5":"Show that A{A}, B{B}, C{C}, D{D} form a rectangle.",
  "s5a":"Opposite sides: AB = CD = {w}, BC = DA = {h}",
  "s5b":"Diagonals: AC = BD = {d}: a parallelogram with equal diagonals",
  "a5":"It is a rectangle",
  "q6":"Find the area of the triangle with vertices A{A}, B{B}, C{C}.",
  "q7":"Write the equation of the circle with centre {C} and radius {r}.",
  "q8":"In which quadrant is the point {P}?",
  "s8":"x = {x}, y = {y}: look at the signs",
  "a8":"quadrant {q}"
 },
 es:{
  "sw.grid":"Un punto se escribe (horizontal, vertical): primero cuánto a la derecha y luego cuánto hacia arriba. Negativo significa a la izquierda o hacia abajo.","sw.pl0":"Un terreno de cultivo es un triángulo con esquinas A{A}, B{B} y C{C}, en metros.","sw.pl1":"Cada lado es una distancia en línea recta, que se halla con un triángulo rectángulo en la cuadrícula: AB = {ab}, BC = {bc}, CA = {ca} m. Cerca alrededor (perímetro): <b>{P} m</b>.","sw.pl0a":"El área es <b>0</b>: las tres esquinas están en una misma recta, así que no hay un triángulo de verdad.","sw.pl2":"Con los números de las esquinas la pizarra halla el área (la regla de la \"lazada\"): <b>{a} m²</b>.","sw.plR":"Los lados cumplen a² + b² = c² (el lado corto al cuadrado más el mediano al cuadrado da el largo al cuadrado), así que tiene una esquina recta.","sw.plTry":"Pruébalo: mueve la esquina C (los controles m y n). Mira cómo cambian el triángulo verde y su área.","sw.ci0":"Una antena de telefonía está en C{A}. Un teléfono en P{B} está justo en el borde de su señal. Las distancias están en km.","sw.ci1":"Una <b>circunferencia</b> son todos los puntos a la misma distancia (el <b>radio</b>) del centro. Así que el borde de la señal es una circunferencia alrededor de la antena.","sw.ci2":"Radio = distancia en línea recta de C a P: horizontal {ax}, vertical {ay}. {ax}² + {ay}² = {s} (un número al cuadrado es ese número por sí mismo). Raíz cuadrada: {ap}<b>{d} km</b>.","sw.ci3z":"P está en la misma antena, así que el radio es 0: no hay circunferencia.","sw.ci3":"Cualquier punto cuya distancia a C, al cuadrado, sea {d2} está en la circunferencia: esa es la <b>ecuación</b> de la circunferencia.","sw.ciTry":"Pruébalo: aleja el teléfono P. La circunferencia azul crece.","sw.delivery":"Un repartidor va de la tienda A{A} a una casa B{B} en una cuadrícula de calles, en km.","sw.meet":"Dos amigos viven en A{A} y B{B} (en km) y quieren encontrarse a mitad de camino.","sw.road":"Una carretera va del pueblo A{A} a la escuela B{B}, en km. Una parada de autobús P la divide en la razón {m} : {n} ({m} partes desde A por cada {n} hasta B).","sw.road1":"Una carretera va del pueblo A{A} a la escuela B{B}, en km. Una parada de autobús P la divide en la razón {m} : {n} ({m} parte desde A por cada {n} hasta B).","sw.treasure":"El mapa dice: camina desde la palmera A{A} hacia la roca B{B} (en m) y cava en el punto que divide el camino {m} : {n}.","sw.same":"A y B son el mismo punto, así que la distancia es 0 y cualquier punto \"a mitad de camino\" es ese mismo punto.","sw.sameTry":"Pruébalo: aleja B de A.","sw.left":"a la izquierda","sw.right":"a la derecha","sw.down":"hacia abajo","sw.up":"hacia arriba","sw.ab":"De A a B: {ax} {lr} y {ay} {du}. La línea recta es el lado largo de un triángulo rectángulo: {ax}² + {ay}² = {s} (al cuadrado es por sí mismo), raíz cuadrada {ap}<b>{d}</b>.","sw.dl":"Pero el repartidor debe ir por las calles: {ax} + {ay} = <b>{g}</b>.","sw.dlSame":"Aquí la casa está en la misma calle, así que los dos caminos coinciden.","sw.dlDrone":"Un dron que vuela en línea recta ahorra {s}.","sw.mt":"Punto medio M: promedia los números horizontales, ({x1} + {x2}) ÷ 2 = {mx}, y los verticales, ({y1} + {y2}) ÷ 2 = {my}. Se encuentran en <b>M{M}</b>; cada uno camina {h}.","sw.rd0":"Con {m} : {n}, P da 0 pasos desde A, así que P es simplemente A{A}.","sw.rd":"Divide el camino en {m} + {n} = {t} partes iguales y avanza {m} de ellas desde A: P = <b>{P}</b>. AP {e1} {ap}, PB {e2} {pb}.","sw.dlTry":"Pruébalo: pon B en la misma calle que A (mismo número vertical). La ruta por las calles y la línea recta se vuelven iguales.","sw.mtTry":"Pruébalo: mueve una casa. M siempre queda justo en el medio.","sw.rdTry":"Pruébalo: intercambia m y n. P pasa al otro lado del punto medio.",
  "name":"Geometría analítica",
  "fsub":"distancia entre A(x₁, y₁) y B(x₂, y₂); P divide AB en la razón m : n (m = n = 1 da el punto medio)",
  "idea":"Dos números fijan cualquier punto de un mapa plano. Con ellos se obtienen la distancia en línea recta, el punto medio y cualquier punto de división.",
  "p.x1":"x₁ (punto A)","p.y1":"y₁ (punto A)","p.x2":"x₂ (punto B)","p.y2":"y₂ (punto B)","p.m":"m (razón m : n)","p.n":"n (razón m : n)",
  "ex.delivery":"🛵 Reparto en una cuadrícula de calles","ex.meet":"☕ Encontrarse a mitad de camino","ex.road":"🚏 Dividir una carretera","ex.treasure":"🏴‍☠️ Mapa del tesoro",
  "delivery.u":"km","meet.u":"km","road.u":"km","treasure.u":"m",
  "v.d":"distancia AB","v.mid":"punto medio M","v.sec":"P divide AB en {m} : {n}","v.grid":"por las calles",
  "t1":"AB = √(({x2} − {x1})² + ({y2} − {y1})²) = √({a} + {b}) = {d}: Pitágoras sobre la cuadrícula.",
  "t2":"El punto que divide AB en la razón {m} : {n} es P{P}; con 1 : 1 es el punto medio M{M}.",
  "t3.delivery":"Por las calles el repartidor recorre {dx} + {dy} = {g}; un dron en línea recta recorre solo {d}.",
  "t3.meet":"Cada amigo camina {h} hasta M: justo la mitad de {d}. Pregunta: ¿M está a la misma distancia de las dos casas?",
  "t3.road":"AP = {ap} y PB = {pb}, así que AP : PB = {m} : {n}.",
  "t3.treasure":"Pregunta: ¿dónde estaría el tesoro si la razón fuera al revés, {n} : {m}? (en {Q})",
  "t4.delivery":"Las apps de mapas muestran las dos: la distancia en línea recta y la ruta real por las calles.",
  "t4.meet":"El punto medio es el lugar de encuentro justo: el promedio de las x y el promedio de las y.",
  "t4.road":"Los urbanistas colocan paradas y postes en fracciones fijas de una carretera con la fórmula de sección.",
  "t4.treasure":"Navegantes y diseñadores de juegos fijan posiciones con coordenadas: dos números dicen exactamente dónde cavar.",
  "c.grid":"calles {g}, recto {d}","c.half":"cada uno camina {h}","c.ap":"AP = {ap}, PB = {pb}","c.sec":"P: fórmula de sección",
  "q1":"En la pizarra: A{A} y B{B}. Halla la distancia AB y el punto P que divide AB en la razón {m} : {n}.",
  "q2":"Halla la distancia entre A{A} y B{B}.",
  "q3":"Halla el punto medio de P{P} y Q{Q}.",
  "q4":"Halla el punto que divide el segmento de A{A} a B{B} en la razón {m} : {n}.",
  "ex.plot":"🌾 Terreno: perímetro y área con coordenadas",
  "ex.circ":"📡 Antena de telefonía: ecuación de la circunferencia",
  "plot.u":"m",
  "circ.u":"km",
  "t3.plot":"Pregunta: ¿cómo probarías que este terreno es un triángulo rectángulo solo con coordenadas? (Comprueba a² + b² = c², o que dos pendientes multiplicadas dan −1.)",
  "t4.plot":"Los topógrafos calculan el área de un terreno con las coordenadas de sus esquinas.",
  "t3.circ":"Pregunta: ¿está el punto (h + r, k) en la circunferencia?",
  "t4.circ":"El GPS y las redes de telefonía usan círculos alrededor de las antenas.",
  "v.sides":"lados AB, BC, CA",
  "v.per":"perímetro",
  "v.area":"área",
  "v.quad":"cuadrantes de A, B, C",
  "v.centre":"centro (h, k)",
  "v.eq":"ecuación",
  "t1.plot":"Los lados salen de la fórmula de la distancia; perímetro = {P}. El área sale de las coordenadas de las esquinas (fórmula del cordón): A = {A}.",
  "t3.right":"Aquí a² + b² = c² en los lados, así que es un triángulo rectángulo: una prueba solo con coordenadas.",
  "t1.circ":"Todo punto (x, y) a distancia {r} del centro ({h}, {k}) cumple (x − {h})² + (y − {k})² = {r2}: la ecuación de la circunferencia sale de la fórmula de la distancia.",
  "t2.circ":"Desarrollada queda x² + y² + Dx + Ey + F = 0; completando cuadrados en x y en y se recuperan el centro y el radio.",
  "t5":"Cuadrantes: los ejes dividen el plano en cuatro partes numeradas en sentido antihorario desde arriba a la derecha. A{A} está en el cuadrante {qa}, B{B} en el {qb} (0 = sobre un eje).",
  "t6":"Pruebas con coordenadas: calcula distancias, puntos medios y pendientes para mostrar que una figura es un paralelogramo (diagonales con el mismo punto medio), un rectángulo (además diagonales iguales) o un triángulo rectángulo.",
  "q1.plot":"En la pizarra: un terreno tiene esquinas A{A}, B{B} y C{C}. Halla su perímetro y su área.",
  "q1.circ":"En la pizarra: una antena en C{C} llega justo a un teléfono en P{P}. Escribe la ecuación de la circunferencia de cobertura.",
  "q5":"Demuestra que A{A}, B{B}, C{C}, D{D} forman un rectángulo.",
  "s5a":"Lados opuestos: AB = CD = {w}, BC = DA = {h}",
  "s5b":"Diagonales: AC = BD = {d}: paralelogramo con diagonales iguales",
  "a5":"Es un rectángulo",
  "q6":"Halla el área del triángulo de vértices A{A}, B{B}, C{C}.",
  "q7":"Escribe la ecuación de la circunferencia de centro {C} y radio {r}.",
  "q8":"¿En qué cuadrante está el punto {P}?",
  "s8":"x = {x}, y = {y}: mira los signos",
  "a8":"cuadrante {q}"
 },
 hi:{
  "sw.grid":"एक बिंदु (आड़ा, खड़ा) लिखा जाता है: पहले कितना दाएँ, फिर कितना ऊपर। ऋणात्मक का अर्थ है बाएँ या नीचे।","sw.pl0":"एक खेत त्रिभुज है जिसके कोने A{A}, B{B} और C{C} हैं, मीटर में।","sw.pl1":"हर भुजा एक सीधी दूरी है, जो ग्रिड पर समकोण त्रिभुज से मिलती है: AB = {ab}, BC = {bc}, CA = {ca} m। चारों ओर बाड़ (परिमाप): <b>{P} m</b>।","sw.pl0a":"क्षेत्रफल <b>0</b> है: तीनों कोने एक ही सीधी रेखा पर हैं, इसलिए कोई असली त्रिभुज नहीं है।","sw.pl2":"कोनों की संख्याओं से बोर्ड क्षेत्रफल निकालता है (\"जूते के फीते\" वाला नियम): <b>{a} m²</b>।","sw.plR":"भुजाएँ a² + b² = c² पर खरी उतरती हैं (छोटी भुजा का वर्ग और बीच वाली भुजा का वर्ग मिलकर लंबी भुजा का वर्ग), इसलिए इसका एक कोना समकोण है।","sw.plTry":"करके देखो: कोना C हिलाओ (m और n स्लाइडर)। हरे त्रिभुज और उसके क्षेत्रफल को बदलते देखो।","sw.ci0":"एक मोबाइल टावर C{A} पर खड़ा है। P{B} पर एक फ़ोन उसके सिग्नल के ठीक किनारे पर है। दूरियाँ km में हैं।","sw.ci1":"<b>वृत्त</b> वे सारे बिंदु हैं जो केंद्र से बराबर दूरी (<b>त्रिज्या</b>) पर हैं। इसलिए सिग्नल का किनारा टावर के चारों ओर एक वृत्त है।","sw.ci2":"त्रिज्या = C से P की सीधी दूरी: आड़ा {ax}, खड़ा {ay}। {ax}² + {ay}² = {s} (किसी संख्या का वर्ग यानी उसे खुद से गुणा)। वर्गमूल: {ap}<b>{d} km</b>।","sw.ci3z":"P टावर पर ही है, इसलिए त्रिज्या 0 है: कोई वृत्त नहीं।","sw.ci3":"जिस भी बिंदु की C से दूरी का वर्ग {d2} हो, वह वृत्त पर है: यही वृत्त का <b>समीकरण</b> है।","sw.ciTry":"करके देखो: फ़ोन P को और दूर ले जाओ। नीला वृत्त बड़ा होता है।","sw.delivery":"एक डिलीवरी वाला शहर के ग्रिड पर दुकान A{A} से घर B{B} तक जाता है, km में।","sw.meet":"दो दोस्त A{A} और B{B} (km में) पर रहते हैं और बीच रास्ते में मिलना चाहते हैं।","sw.road":"एक सड़क गाँव A{A} से स्कूल B{B} तक जाती है, km में। एक बस स्टॉप P इसे {m} : {n} के अनुपात में बाँटता है (A से {m} हिस्से, हर {n} हिस्सों पर B तक)।","sw.road1":"एक सड़क गाँव A{A} से स्कूल B{B} तक जाती है, km में। एक बस स्टॉप P इसे {m} : {n} के अनुपात में बाँटता है (A से {m} हिस्सा, हर {n} हिस्सों पर B तक)।","sw.treasure":"नक्शा कहता है: ताड़ के पेड़ A{A} से चट्टान B{B} (m में) की ओर चलो और उस बिंदु पर खोदो जो रास्ते को {m} : {n} में बाँटता है।","sw.same":"A और B एक ही बिंदु हैं, इसलिए दूरी 0 है और हर \"बीच वाला\" बिंदु वही बिंदु है।","sw.sameTry":"करके देखो: B को A से दूर ले जाओ।","sw.left":"बाएँ","sw.right":"दाएँ","sw.down":"नीचे","sw.up":"ऊपर","sw.ab":"A से B तक: {ax} {lr} और {ay} {du}। सीधी रेखा एक समकोण त्रिभुज की सबसे लंबी भुजा है: {ax}² + {ay}² = {s} (वर्ग यानी खुद से गुणा), वर्गमूल {ap}<b>{d}</b>।","sw.dl":"पर डिलीवरी वाले को गलियों से जाना होता है: {ax} + {ay} = <b>{g}</b>।","sw.dlSame":"यहाँ घर एक ही गली में सीधा है, इसलिए दोनों रास्ते बराबर हैं।","sw.dlDrone":"सीधा उड़ने वाला ड्रोन {s} बचाता है।","sw.mt":"बीच का बिंदु M: आड़ी संख्याओं का औसत, ({x1} + {x2}) ÷ 2 = {mx}, और खड़ी संख्याओं का, ({y1} + {y2}) ÷ 2 = {my}। <b>M{M}</b> पर मिलो; हर एक {h} चलता है।","sw.rd0":"{m} : {n} के साथ P, A से 0 कदम लेता है, इसलिए P बस A{A} है।","sw.rd":"रास्ते को {m} + {n} = {t} बराबर हिस्सों में बाँटो और A से उनमें से {m} हिस्से चलो: P = <b>{P}</b>। AP {e1} {ap}, PB {e2} {pb}।","sw.dlTry":"करके देखो: B को A वाली गली में रखो (वही खड़ी संख्या)। गलियों वाला रास्ता और सीधी रेखा बराबर हो जाते हैं।","sw.mtTry":"करके देखो: एक घर हिलाओ। M हमेशा ठीक बीच में रहता है।","sw.rdTry":"करके देखो: m और n की अदला-बदली करो। P बीच के दूसरी ओर चला जाता है।",
  "name":"निर्देशांक ज्यामिति",
  "fsub":"A(x₁, y₁) और B(x₂, y₂) के बीच की दूरी; P, AB को m : n के अनुपात में विभाजित करता है (m = n = 1 पर मध्य-बिंदु)",
  "idea":"समतल नक्शे पर हर बिंदु दो संख्याओं से तय होता है। उनसे सीधी दूरी, मध्य-बिंदु और विभाजन बिंदु निकलते हैं।",
  "p.x1":"x₁ (बिंदु A)","p.y1":"y₁ (बिंदु A)","p.x2":"x₂ (बिंदु B)","p.y2":"y₂ (बिंदु B)","p.m":"m (अनुपात m : n)","p.n":"n (अनुपात m : n)",
  "ex.delivery":"🛵 शहर की गलियों में डिलीवरी","ex.meet":"☕ बीच रास्ते में मिलना","ex.road":"🚏 सड़क का विभाजन","ex.treasure":"🏴‍☠️ ख़ज़ाने का नक्शा",
  "delivery.u":"km","meet.u":"km","road.u":"km","treasure.u":"m",
  "v.d":"दूरी AB","v.mid":"मध्य-बिंदु M","v.sec":"AB को {m} : {n} में बाँटने वाला P","v.grid":"गलियों के रास्ते",
  "t1":"AB = √(({x2} − {x1})² + ({y2} − {y1})²) = √({a} + {b}) = {d}: ग्रिड पर पाइथागोरस प्रमेय।",
  "t2":"AB को {m} : {n} के अनुपात में विभाजित करने वाला बिंदु P{P} है; 1 : 1 पर यह मध्य-बिंदु M{M} है।",
  "t3.delivery":"गलियों के रास्ते डिलीवरी वाला {dx} + {dy} = {g} चलता है; सीधा उड़ने वाला ड्रोन केवल {d}।",
  "t3.meet":"हर मित्र M तक {h} चलता है: {d} का ठीक आधा। पूछिए: क्या M दोनों घरों से बराबर दूरी पर है?",
  "t3.road":"AP = {ap} और PB = {pb}, इसलिए AP : PB = {m} : {n}।",
  "t3.treasure":"पूछिए: अगर अनुपात उलटकर {n} : {m} हो, तो ख़ज़ाना कहाँ होगा? ({Q} पर)",
  "t4.delivery":"नक्शे वाले ऐप दोनों दिखाते हैं: सीधी दूरी और सड़कों से असली रास्ता।",
  "t4.meet":"मध्य-बिंदु मिलने की न्यायपूर्ण जगह है: x-मानों का औसत और y-मानों का औसत।",
  "t4.road":"नगर नियोजक विभाजन सूत्र से सड़क के तय भाग पर बस स्टॉप और खंभे लगाते हैं।",
  "t4.treasure":"नाविक और गेम बनाने वाले निर्देशांकों से स्थान तय करते हैं: दो संख्याएँ बताती हैं कि ठीक कहाँ खोदना है।",
  "c.grid":"गलियाँ {g}, सीधा {d}","c.half":"हर एक {h} चलता है","c.ap":"AP = {ap}, PB = {pb}","c.sec":"P: विभाजन सूत्र",
  "q1":"बोर्ड पर: A{A} और B{B}। दूरी AB और AB को {m} : {n} के अनुपात में विभाजित करने वाला बिंदु P ज्ञात कीजिए।",
  "q2":"A{A} और B{B} के बीच की दूरी ज्ञात कीजिए।",
  "q3":"P{P} और Q{Q} का मध्य-बिंदु ज्ञात कीजिए।",
  "q4":"A{A} से B{B} तक के रेखाखंड को {m} : {n} के अनुपात में विभाजित करने वाला बिंदु ज्ञात कीजिए।",
  "ex.plot":"🌾 खेत: निर्देशांकों से परिमाप और क्षेत्रफल",
  "ex.circ":"📡 मोबाइल टावर: वृत्त का समीकरण",
  "plot.u":"m",
  "circ.u":"km",
  "t3.plot":"पूछिए: केवल निर्देशांकों से कैसे सिद्ध करेंगे कि यह खेत समकोण त्रिभुज है? (a² + b² = c² जाँचिए, या दो ढालों का गुणनफल −1।)",
  "t4.plot":"सर्वेक्षक कोनों के निर्देशांकों से ज़मीन का क्षेत्रफल निकालते हैं।",
  "t3.circ":"पूछिए: क्या बिंदु (h + r, k) वृत्त पर है?",
  "t4.circ":"जीपीएस और मोबाइल नेटवर्क टावरों के चारों ओर वृत्तों का उपयोग करते हैं।",
  "v.sides":"भुजाएँ AB, BC, CA",
  "v.per":"परिमाप",
  "v.area":"क्षेत्रफल",
  "v.quad":"A, B, C के चतुर्थांश",
  "v.centre":"केंद्र (h, k)",
  "v.eq":"समीकरण",
  "t1.plot":"भुजाएँ दूरी सूत्र से मिलती हैं; परिमाप = {P}। क्षेत्रफल कोनों के निर्देशांकों से: A = {A}।",
  "t3.right":"यहाँ भुजाओं के लिए a² + b² = c², इसलिए यह समकोण त्रिभुज है: केवल निर्देशांकों से उपपत्ति।",
  "t1.circ":"केंद्र ({h}, {k}) से {r} दूरी वाला हर बिंदु (x, y) (x − {h})² + (y − {k})² = {r2} को संतुष्ट करता है: वृत्त का समीकरण सीधे दूरी सूत्र से आता है।",
  "t2.circ":"विस्तार करने पर x² + y² + Dx + Ey + F = 0; x और y के लिए वर्ग पूरा करने से केंद्र और त्रिज्या फिर मिल जाते हैं।",
  "t5":"चतुर्थांश: अक्ष तल को चार भागों में बाँटते हैं, ऊपर-दाएँ से वामावर्त क्रम में। A{A} चतुर्थांश {qa} में, B{B} चतुर्थांश {qb} में (0 = अक्ष पर)।",
  "t6":"निर्देशांक उपपत्ति: दूरी, मध्य-बिंदु और ढाल निकालकर दिखाइए कि आकृति समांतर चतुर्भुज (विकर्णों का एक ही मध्य-बिंदु), आयत (विकर्ण भी बराबर) या समकोण त्रिभुज है।",
  "q1.plot":"बोर्ड पर: खेत के कोने A{A}, B{B} और C{C} हैं। परिमाप और क्षेत्रफल ज्ञात कीजिए।",
  "q1.circ":"बोर्ड पर: C{C} पर टावर ठीक P{P} पर फ़ोन तक पहुँचता है। कवरेज वृत्त का समीकरण लिखिए।",
  "q5":"दिखाइए कि A{A}, B{B}, C{C}, D{D} एक आयत बनाते हैं।",
  "s5a":"सम्मुख भुजाएँ: AB = CD = {w}, BC = DA = {h}",
  "s5b":"विकर्ण: AC = BD = {d}: बराबर विकर्णों वाला समांतर चतुर्भुज",
  "a5":"यह आयत है",
  "q6":"शीर्ष A{A}, B{B}, C{C} वाले त्रिभुज का क्षेत्रफल ज्ञात कीजिए।",
  "q7":"केंद्र {C} और त्रिज्या {r} वाले वृत्त का समीकरण लिखिए।",
  "q8":"बिंदु {P} किस चतुर्थांश में है?",
  "s8":"x = {x}, y = {y}: चिह्न देखिए",
  "a8":"चतुर्थांश {q}"
 },
 te:{
  "sw.grid":"ఒక బిందువును (అడ్డం, నిలువు) గా రాస్తారు: ముందు కుడివైపు ఎంత, తర్వాత పైకి ఎంత. రుణం అంటే ఎడమ లేదా కిందికి.","sw.pl0":"ఒక పొలం త్రిభుజం, దాని మూలలు A{A}, B{B}, C{C}, మీటర్లలో.","sw.pl1":"ప్రతి భుజం ఒక సరళ దూరం, దాన్ని గ్రిడ్‌పై లంబకోణ త్రిభుజంతో కనుగొంటాం: AB = {ab}, BC = {bc}, CA = {ca} m. చుట్టూ కంచె (చుట్టుకొలత): <b>{P} m</b>.","sw.pl0a":"వైశాల్యం <b>0</b>: మూడు మూలలూ ఒకే సరళ రేఖపై ఉన్నాయి, కాబట్టి నిజమైన త్రిభుజం లేదు.","sw.pl2":"మూలల సంఖ్యల నుంచి బోర్డు వైశాల్యాన్ని కనుగొంటుంది (\"షూలేస్\" నియమం): <b>{a} m²</b>.","sw.plR":"భుజాలు a² + b² = c² కి సరిపోతాయి (చిన్న భుజం వర్గం, మధ్య భుజం వర్గం కలిపితే పొడవైన భుజం వర్గం), కాబట్టి దానికి ఒక లంబ మూల ఉంది.","sw.plTry":"ప్రయత్నించండి: మూల C ని కదిలించండి (m, n స్లైడర్లు). ఆకుపచ్చ త్రిభుజం, దాని వైశాల్యం మారడం చూడండి.","sw.ci0":"ఒక సెల్ టవర్ C{A} వద్ద ఉంది. P{B} వద్ద ఉన్న ఫోన్ దాని సిగ్నల్ అంచులోనే ఉంది. దూరాలు km లో.","sw.ci1":"<b>వృత్తం</b> అంటే కేంద్రం నుంచి ఒకే దూరంలో (<b>వ్యాసార్థం</b>) ఉన్న అన్ని బిందువులు. కాబట్టి సిగ్నల్ అంచు టవర్ చుట్టూ ఒక వృత్తం.","sw.ci2":"వ్యాసార్థం = C నుంచి P కి సరళ దూరం: అడ్డంగా {ax}, నిలువుగా {ay}. {ax}² + {ay}² = {s} (ఒక సంఖ్య వర్గం అంటే దాన్ని దానితోనే గుణించడం). వర్గమూలం: {ap}<b>{d} km</b>.","sw.ci3z":"P టవర్ మీదే ఉంది, కాబట్టి వ్యాసార్థం 0: వృత్తమే లేదు.","sw.ci3":"C నుంచి దూరం వర్గం {d2} అయ్యే ఏ బిందువైనా వృత్తంపై ఉంటుంది: అదే వృత్తం <b>సమీకరణం</b>.","sw.ciTry":"ప్రయత్నించండి: ఫోన్ P ని ఇంకా దూరం జరపండి. నీలి వృత్తం పెరుగుతుంది.","sw.delivery":"ఒక డెలివరీ వ్యక్తి నగర గ్రిడ్‌పై దుకాణం A{A} నుంచి ఇల్లు B{B} కి వెళ్తారు, km లో.","sw.meet":"ఇద్దరు స్నేహితులు A{A}, B{B} (km లో) వద్ద ఉంటారు, మధ్యలో కలవాలనుకుంటున్నారు.","sw.road":"ఒక రోడ్డు గ్రామం A{A} నుంచి పాఠశాల B{B} కి వెళ్తుంది, km లో. బస్ స్టాప్ P దాన్ని {m} : {n} నిష్పత్తిలో విభజిస్తుంది (A నుంచి {m} భాగాలు, B వైపు ప్రతి {n} భాగాలకు).","sw.road1":"ఒక రోడ్డు గ్రామం A{A} నుంచి పాఠశాల B{B} కి వెళ్తుంది, km లో. బస్ స్టాప్ P దాన్ని {m} : {n} నిష్పత్తిలో విభజిస్తుంది (A నుంచి {m} భాగం, B వైపు ప్రతి {n} భాగాలకు).","sw.treasure":"పటం చెబుతోంది: తాటి చెట్టు A{A} నుంచి బండ B{B} (m లో) వైపు నడిచి, దారిని {m} : {n} గా విభజించే బిందువు వద్ద తవ్వండి.","sw.same":"A, B ఒకే బిందువు, కాబట్టి దూరం 0, ప్రతి \"మధ్య\" బిందువూ అదే బిందువు.","sw.sameTry":"ప్రయత్నించండి: B ని A నుంచి దూరం జరపండి.","sw.left":"ఎడమకు","sw.right":"కుడికి","sw.down":"కిందికి","sw.up":"పైకి","sw.ab":"A నుంచి B కి: {ax} {lr}, {ay} {du}. సరళ రేఖ ఒక లంబకోణ త్రిభుజంలో పొడవైన భుజం: {ax}² + {ay}² = {s} (వర్గం అంటే దానితోనే గుణించడం), వర్గమూలం {ap}<b>{d}</b>.","sw.dl":"కానీ డెలివరీ వ్యక్తి వీధుల వెంటే వెళ్ళాలి: {ax} + {ay} = <b>{g}</b>.","sw.dlSame":"ఇక్కడ ఇల్లు ఒకే వీధిలో నేరుగా ఉంది, కాబట్టి రెండు దారులూ సమానం.","sw.dlDrone":"నేరుగా ఎగిరే డ్రోన్ ఆదా చేసేది {s}.","sw.mt":"మధ్య బిందువు M: అడ్డం సంఖ్యల సగటు, ({x1} + {x2}) ÷ 2 = {mx}, నిలువు సంఖ్యల సగటు, ({y1} + {y2}) ÷ 2 = {my}. <b>M{M}</b> వద్ద కలవండి; ఒక్కొక్కరు నడిచేది {h}.","sw.rd0":"{m} : {n} తో P, A నుంచి 0 అడుగులు వేస్తుంది, కాబట్టి P అంటే A{A} యే.","sw.rd":"దారిని {m} + {n} = {t} సమాన భాగాలుగా విభజించి, A నుంచి వాటిలో {m} భాగాలు వెళ్ళండి: P = <b>{P}</b>. AP {e1} {ap}, PB {e2} {pb}.","sw.dlTry":"ప్రయత్నించండి: B ని A ఉన్న వీధిలోనే పెట్టండి (అదే నిలువు సంఖ్య). వీధి దారి, సరళ రేఖ సమానమవుతాయి.","sw.mtTry":"ప్రయత్నించండి: ఒక ఇంటిని కదిలించండి. M ఎప్పుడూ సరిగ్గా మధ్యలోనే ఉంటుంది.","sw.rdTry":"ప్రయత్నించండి: m, n లను మార్చండి. P మధ్య బిందువుకు అవతలి వైపు వెళ్తుంది.",
  "name":"నిరూపక జ్యామితి",
  "fsub":"A(x₁, y₁), B(x₂, y₂) ల మధ్య దూరం; P బిందువు AB ని m : n నిష్పత్తిలో విభజిస్తుంది (m = n = 1 అయితే మధ్య బిందువు)",
  "idea":"సమతల పటంపై ప్రతి బిందువును రెండు సంఖ్యలు నిర్ణయిస్తాయి. వాటితో సరళరేఖా దూరం, మధ్య బిందువు, విభజన బిందువు కనుగొంటాం.",
  "p.x1":"x₁ (బిందువు A)","p.y1":"y₁ (బిందువు A)","p.x2":"x₂ (బిందువు B)","p.y2":"y₂ (బిందువు B)","p.m":"m (నిష్పత్తి m : n)","p.n":"n (నిష్పత్తి m : n)",
  "ex.delivery":"🛵 నగర వీధుల్లో డెలివరీ","ex.meet":"☕ మధ్యలో కలవడం","ex.road":"🚏 రోడ్డు విభజన","ex.treasure":"🏴‍☠️ నిధి పటం",
  "delivery.u":"km","meet.u":"km","road.u":"km","treasure.u":"m",
  "v.d":"దూరం AB","v.mid":"మధ్య బిందువు M","v.sec":"AB ని {m} : {n} లో విభజించే P","v.grid":"వీధుల వెంట",
  "t1":"AB = √(({x2} − {x1})² + ({y2} − {y1})²) = √({a} + {b}) = {d}: గ్రిడ్‌పై పైథాగరస్ సిద్ధాంతం.",
  "t2":"AB ని {m} : {n} నిష్పత్తిలో విభజించే బిందువు P{P}; 1 : 1 అయితే అది మధ్య బిందువు M{M}.",
  "t3.delivery":"వీధుల వెంట డెలివరీ వ్యక్తి {dx} + {dy} = {g} ప్రయాణిస్తాడు; నేరుగా ఎగిరే డ్రోన్ {d} మాత్రమే.",
  "t3.meet":"ప్రతి స్నేహితుడు M చేరడానికి {h} నడుస్తాడు: {d} లో సరిగ్గా సగం. అడగండి: M రెండు ఇళ్లకూ సమాన దూరంలో ఉందా?",
  "t3.road":"AP = {ap}, PB = {pb}, కాబట్టి AP : PB = {m} : {n}.",
  "t3.treasure":"అడగండి: నిష్పత్తి తిరగబడి {n} : {m} అయితే నిధి ఎక్కడ ఉంటుంది? ({Q} వద్ద)",
  "t4.delivery":"మ్యాప్ యాప్‌లు రెండూ చూపిస్తాయి: సరళరేఖా దూరం, రోడ్ల వెంట నిజమైన దారి.",
  "t4.meet":"మధ్య బిందువు న్యాయమైన కలిసే చోటు: x విలువల సగటు, y విలువల సగటు.",
  "t4.road":"పట్టణ ప్రణాళికాకారులు విభజన సూత్రంతో రోడ్డుపై నిర్ణీత భాగాల వద్ద బస్ స్టాప్‌లు, స్తంభాలు పెడతారు.",
  "t4.treasure":"నావికులు, ఆటల రూపకర్తలు నిరూపకాలతో స్థానాలు నిర్ణయిస్తారు: ఎక్కడ తవ్వాలో రెండు సంఖ్యలు సరిగ్గా చెబుతాయి.",
  "c.grid":"వీధులు {g}, నేరుగా {d}","c.half":"ఒక్కొక్కరు {h} నడక","c.ap":"AP = {ap}, PB = {pb}","c.sec":"P: విభజన సూత్రం",
  "q1":"బోర్డుపై: A{A}, B{B}. దూరం AB ని, AB ని {m} : {n} నిష్పత్తిలో విభజించే బిందువు P ని కనుగొనండి.",
  "q2":"A{A}, B{B} ల మధ్య దూరం కనుగొనండి.",
  "q3":"P{P}, Q{Q} ల మధ్య బిందువు కనుగొనండి.",
  "q4":"A{A} నుండి B{B} వరకు ఉన్న రేఖాఖండాన్ని {m} : {n} నిష్పత్తిలో విభజించే బిందువు కనుగొనండి.",
  "ex.plot":"🌾 పొలం: నిరూపకాల నుండి చుట్టుకొలత, వైశాల్యం",
  "ex.circ":"📡 మొబైల్ టవర్: వృత్త సమీకరణం",
  "plot.u":"m",
  "circ.u":"km",
  "t3.plot":"అడగండి: నిరూపకాలతో మాత్రమే ఈ పొలం లంబకోణ త్రిభుజమని ఎలా నిరూపిస్తారు? (a² + b² = c² చూడండి, లేదా రెండు వాలుల లబ్ధం −1.)",
  "t4.plot":"సర్వేయర్లు మూలల నిరూపకాలతో భూమి వైశాల్యం కనుగొంటారు.",
  "t3.circ":"అడగండి: బిందువు (h + r, k) వృత్తంపై ఉందా?",
  "t4.circ":"జీపీఎస్, మొబైల్ నెట్‌వర్క్‌లు టవర్ల చుట్టూ వృత్తాలు వాడతాయి.",
  "v.sides":"భుజాలు AB, BC, CA",
  "v.per":"చుట్టుకొలత",
  "v.area":"వైశాల్యం",
  "v.quad":"A, B, C పాదాలు",
  "v.centre":"కేంద్రం (h, k)",
  "v.eq":"సమీకరణం",
  "t1.plot":"భుజాలు దూర సూత్రం నుండి; చుట్టుకొలత = {P}. వైశాల్యం మూలల నిరూపకాల నుండి: A = {A}.",
  "t3.right":"ఇక్కడ భుజాలకు a² + b² = c², కాబట్టి ఇది లంబకోణ త్రిభుజం: నిరూపకాలతో మాత్రమే నిరూపణ.",
  "t1.circ":"కేంద్రం ({h}, {k}) నుండి {r} దూరంలోని ప్రతి బిందువు (x, y), (x − {h})² + (y − {k})² = {r2} ను తృప్తిపరుస్తుంది: వృత్త సమీకరణం నేరుగా దూర సూత్రం నుండి వస్తుంది.",
  "t2.circ":"విస్తరిస్తే x² + y² + Dx + Ey + F = 0; x, y లకు వర్గాన్ని పూర్తి చేస్తే కేంద్రం, వ్యాసార్ధం మళ్లీ వస్తాయి.",
  "t5":"పాదాలు: అక్షాలు తలాన్ని నాలుగు భాగాలుగా విభజిస్తాయి, పై-కుడి నుండి అపసవ్య దిశలో. A{A} పాదం {qa} లో, B{B} పాదం {qb} లో (0 = అక్షంపై).",
  "t6":"నిరూపక నిరూపణలు: దూరాలు, మధ్య బిందువులు, వాలులు లెక్కించి ఆకారం సమాంతర చతుర్భుజం (కర్ణాలకు ఒకే మధ్య బిందువు), దీర్ఘచతురస్రం (కర్ణాలు సమానం కూడా) లేదా లంబకోణ త్రిభుజం అని చూపండి.",
  "q1.plot":"బోర్డుపై: పొలం మూలలు A{A}, B{B}, C{C}. చుట్టుకొలత, వైశాల్యం కనుక్కోండి.",
  "q1.circ":"బోర్డుపై: C{C} వద్ద టవర్ సరిగ్గా P{P} వద్ద ఫోన్‌ను చేరుతుంది. పరిధి వృత్త సమీకరణం రాయండి.",
  "q5":"A{A}, B{B}, C{C}, D{D} దీర్ఘచతురస్రం అని చూపండి.",
  "s5a":"ఎదుటి భుజాలు: AB = CD = {w}, BC = DA = {h}",
  "s5b":"కర్ణాలు: AC = BD = {d}: సమాన కర్ణాలున్న సమాంతర చతుర్భుజం",
  "a5":"ఇది దీర్ఘచతురస్రం",
  "q6":"శీర్షాలు A{A}, B{B}, C{C} గల త్రిభుజ వైశాల్యం కనుక్కోండి.",
  "q7":"కేంద్రం {C}, వ్యాసార్ధం {r} గల వృత్త సమీకరణం రాయండి.",
  "q8":"బిందువు {P} ఏ పాదంలో ఉంది?",
  "s8":"x = {x}, y = {y}: గుర్తులు చూడండి",
  "a8":"పాదం {q}"
 },
 ta:{
  "sw.grid":"ஒரு புள்ளி (கிடை, நிலை) என எழுதப்படுகிறது: முதலில் வலப்புறம் எவ்வளவு, பிறகு மேலே எவ்வளவு. எதிர்மம் என்றால் இடப்புறம் அல்லது கீழே.","sw.pl0":"ஒரு வயல் முக்கோணம், அதன் மூலைகள் A{A}, B{B}, C{C}, மீட்டரில்.","sw.pl1":"ஒவ்வொரு பக்கமும் ஒரு நேர்த் தொலைவு, அதைக் கட்டத்தில் செங்கோண முக்கோணத்தால் காண்கிறோம்: AB = {ab}, BC = {bc}, CA = {ca} m. சுற்றி வேலி (சுற்றளவு): <b>{P} m</b>.","sw.pl0a":"பரப்பளவு <b>0</b>: மூன்று மூலைகளும் ஒரே நேர்கோட்டில் உள்ளன, எனவே உண்மையான முக்கோணம் இல்லை.","sw.pl2":"மூலை எண்களிலிருந்து பலகை பரப்பளவைக் காண்கிறது (\"காலணி நாடா\" விதி): <b>{a} m²</b>.","sw.plR":"பக்கங்கள் a² + b² = c² க்குப் பொருந்துகின்றன (சிறிய பக்கத்தின் வர்க்கமும் நடுப் பக்கத்தின் வர்க்கமும் சேர்ந்து நீண்ட பக்கத்தின் வர்க்கம்), எனவே அதற்கு ஒரு செங்கோண மூலை உண்டு.","sw.plTry":"முயன்று பாருங்கள்: மூலை C ஐ நகர்த்துங்கள் (m, n நகர்த்திகள்). பச்சை முக்கோணமும் அதன் பரப்பளவும் மாறுவதைப் பாருங்கள்.","sw.ci0":"ஒரு கைபேசிக் கோபுரம் C{A} இல் உள்ளது. P{B} இல் உள்ள கைபேசி அதன் சமிக்ஞையின் விளிம்பிலேயே உள்ளது. தொலைவுகள் km இல்.","sw.ci1":"<b>வட்டம்</b> என்பது மையத்திலிருந்து அதே தொலைவில் (<b>ஆரம்</b>) உள்ள எல்லாப் புள்ளிகளும். எனவே சமிக்ஞை விளிம்பு கோபுரத்தைச் சுற்றிய ஒரு வட்டம்.","sw.ci2":"ஆரம் = C இலிருந்து P க்கு நேர்த் தொலைவு: கிடையாக {ax}, நிலையாக {ay}. {ax}² + {ay}² = {s} (ஓர் எண்ணின் வர்க்கம் என்றால் அதை அதனாலேயே பெருக்குவது). வர்க்கமூலம்: {ap}<b>{d} km</b>.","sw.ci3z":"P கோபுரத்தின் மேலேயே உள்ளது, எனவே ஆரம் 0: வட்டமே இல்லை.","sw.ci3":"C இலிருந்து தொலைவின் வர்க்கம் {d2} ஆகும் எந்தப் புள்ளியும் வட்டத்தின் மேல் உள்ளது: அதுவே வட்டத்தின் <b>சமன்பாடு</b>.","sw.ciTry":"முயன்று பாருங்கள்: கைபேசி P ஐ இன்னும் தொலைவுக்கு நகர்த்துங்கள். நீல வட்டம் பெரிதாகிறது.","sw.delivery":"ஒரு டெலிவரி நபர் நகரக் கட்டத்தில் கடை A{A} இலிருந்து வீடு B{B} க்குச் செல்கிறார், km இல்.","sw.meet":"இரண்டு நண்பர்கள் A{A}, B{B} (km இல்) இல் வசிக்கிறார்கள், நடுவில் சந்திக்க விரும்புகிறார்கள்.","sw.road":"ஒரு சாலை கிராமம் A{A} இலிருந்து பள்ளி B{B} க்குச் செல்கிறது, km இல். பேருந்து நிறுத்தம் P அதை {m} : {n} விகிதத்தில் பிரிக்கிறது (A இலிருந்து {m} பகுதிகள், B நோக்கி ஒவ்வொரு {n} பகுதிகளுக்கும்).","sw.road1":"ஒரு சாலை கிராமம் A{A} இலிருந்து பள்ளி B{B} க்குச் செல்கிறது, km இல். பேருந்து நிறுத்தம் P அதை {m} : {n} விகிதத்தில் பிரிக்கிறது (A இலிருந்து {m} பகுதி, B நோக்கி ஒவ்வொரு {n} பகுதிகளுக்கும்).","sw.treasure":"வரைபடம் சொல்கிறது: பனைமரம் A{A} இலிருந்து பாறை B{B} (m இல்) நோக்கி நடந்து, பாதையை {m} : {n} எனப் பிரிக்கும் புள்ளியில் தோண்டுங்கள்.","sw.same":"A, B ஒரே புள்ளி, எனவே தொலைவு 0, ஒவ்வொரு \"நடு\"ப் புள்ளியும் அதே புள்ளிதான்.","sw.sameTry":"முயன்று பாருங்கள்: B ஐ A இலிருந்து விலக்கி நகர்த்துங்கள்.","sw.left":"இடப்புறம்","sw.right":"வலப்புறம்","sw.down":"கீழே","sw.up":"மேலே","sw.ab":"A இலிருந்து B க்கு: {ax} {lr}, {ay} {du}. நேர்கோடு ஒரு செங்கோண முக்கோணத்தின் நீண்ட பக்கம்: {ax}² + {ay}² = {s} (வர்க்கம் என்றால் அதனாலேயே பெருக்குவது), வர்க்கமூலம் {ap}<b>{d}</b>.","sw.dl":"ஆனால் டெலிவரி நபர் தெருக்கள் வழியாகவே செல்ல வேண்டும்: {ax} + {ay} = <b>{g}</b>.","sw.dlSame":"இங்கே வீடு ஒரே தெருவில் நேராக உள்ளது, எனவே இரண்டு வழிகளும் சமம்.","sw.dlDrone":"நேராகப் பறக்கும் ட்ரோன் மிச்சப்படுத்துவது {s}.","sw.mt":"நடுப்புள்ளி M: கிடை எண்களின் சராசரி, ({x1} + {x2}) ÷ 2 = {mx}, நிலை எண்களின் சராசரி, ({y1} + {y2}) ÷ 2 = {my}. <b>M{M}</b> இல் சந்தியுங்கள்; ஒவ்வொருவரும் நடப்பது {h}.","sw.rd0":"{m} : {n} உடன் P, A இலிருந்து 0 அடிகள் எடுக்கிறது, எனவே P என்பது A{A} தான்.","sw.rd":"பாதையை {m} + {n} = {t} சம பகுதிகளாகப் பிரித்து, A இலிருந்து அவற்றில் {m} பகுதிகள் செல்லுங்கள்: P = <b>{P}</b>. AP {e1} {ap}, PB {e2} {pb}.","sw.dlTry":"முயன்று பாருங்கள்: B ஐ A உள்ள அதே தெருவில் வையுங்கள் (அதே நிலை எண்). தெரு வழியும் நேர்கோடும் சமமாகின்றன.","sw.mtTry":"முயன்று பாருங்கள்: ஒரு வீட்டை நகர்த்துங்கள். M எப்போதும் சரியாக நடுவிலேயே இருக்கிறது.","sw.rdTry":"முயன்று பாருங்கள்: m, n ஐ இடமாற்றுங்கள். P நடுப்புள்ளியின் மறுபக்கத்துக்குச் செல்கிறது.",
  "name":"ஆயத்தொலை வடிவியல்",
  "fsub":"A(x₁, y₁), B(x₂, y₂) இடையே உள்ள தொலைவு; P ஆனது AB ஐ m : n என்ற விகிதத்தில் பிரிக்கிறது (m = n = 1 எனில் நடுப்புள்ளி)",
  "idea":"தள வரைபடத்தில் ஒவ்வொரு புள்ளியையும் இரண்டு எண்கள் குறிக்கின்றன. அவற்றிலிருந்து நேர்த் தொலைவு, நடுப்புள்ளி, பிரிக்கும் புள்ளி கிடைக்கின்றன.",
  "p.x1":"x₁ (புள்ளி A)","p.y1":"y₁ (புள்ளி A)","p.x2":"x₂ (புள்ளி B)","p.y2":"y₂ (புள்ளி B)","p.m":"m (விகிதம் m : n)","p.n":"n (விகிதம் m : n)",
  "ex.delivery":"🛵 நகரத் தெருக்களில் டெலிவரி","ex.meet":"☕ நடுவில் சந்தித்தல்","ex.road":"🚏 சாலையைப் பிரித்தல்","ex.treasure":"🏴‍☠️ புதையல் வரைபடம்",
  "delivery.u":"km","meet.u":"km","road.u":"km","treasure.u":"m",
  "v.d":"தொலைவு AB","v.mid":"நடுப்புள்ளி M","v.sec":"AB ஐ {m} : {n} இல் பிரிக்கும் P","v.grid":"தெருக்கள் வழியாக",
  "t1":"AB = √(({x2} − {x1})² + ({y2} − {y1})²) = √({a} + {b}) = {d}: கட்டத்தில் பிதாகரஸ் தேற்றம்.",
  "t2":"AB ஐ {m} : {n} என்ற விகிதத்தில் பிரிக்கும் புள்ளி P{P}; 1 : 1 எனில் அது நடுப்புள்ளி M{M}.",
  "t3.delivery":"தெருக்கள் வழியாக டெலிவரியாளர் {dx} + {dy} = {g} செல்கிறார்; நேராகப் பறக்கும் ட்ரோன் {d} மட்டுமே.",
  "t3.meet":"ஒவ்வொரு நண்பரும் M ஐ அடைய {h} நடக்கிறார்: {d} இன் சரியான பாதி. கேளுங்கள்: M இரண்டு வீடுகளிலிருந்தும் சம தொலைவில் உள்ளதா?",
  "t3.road":"AP = {ap}, PB = {pb}, எனவே AP : PB = {m} : {n}.",
  "t3.treasure":"கேளுங்கள்: விகிதம் மாறி {n} : {m} ஆனால் புதையல் எங்கே இருக்கும்? ({Q} இல்)",
  "t4.delivery":"வரைபடச் செயலிகள் இரண்டையும் காட்டுகின்றன: நேர்த் தொலைவும் சாலைகள் வழியான உண்மையான பாதையும்.",
  "t4.meet":"நடுப்புள்ளி நியாயமான சந்திப்பு இடம்: x மதிப்புகளின் சராசரியும் y மதிப்புகளின் சராசரியும்.",
  "t4.road":"நகரத் திட்டமிடுபவர்கள் பிரிவுச் சூத்திரத்தால் சாலையின் குறிப்பிட்ட பகுதிகளில் பேருந்து நிறுத்தங்களையும் கம்பங்களையும் அமைக்கின்றனர்.",
  "t4.treasure":"மாலுமிகளும் விளையாட்டு வடிவமைப்பாளர்களும் ஆயத்தொலைகளால் இடங்களைக் குறிக்கின்றனர்: எங்கே தோண்ட வேண்டும் என்பதை இரண்டு எண்கள் சரியாகச் சொல்கின்றன.",
  "c.grid":"தெருக்கள் {g}, நேராக {d}","c.half":"ஒவ்வொருவரும் {h} நடை","c.ap":"AP = {ap}, PB = {pb}","c.sec":"P: பிரிவுச் சூத்திரம்",
  "q1":"பலகையில்: A{A}, B{B}. தொலைவு AB ஐயும் AB ஐ {m} : {n} என்ற விகிதத்தில் பிரிக்கும் புள்ளி P ஐயும் காண்க.",
  "q2":"A{A}, B{B} இடையே உள்ள தொலைவைக் காண்க.",
  "q3":"P{P}, Q{Q} இன் நடுப்புள்ளியைக் காண்க.",
  "q4":"A{A} இலிருந்து B{B} வரையிலான கோட்டுத்துண்டை {m} : {n} என்ற விகிதத்தில் பிரிக்கும் புள்ளியைக் காண்க.",
  "ex.plot":"🌾 வயல்: ஆயத்தொலைவுகளிலிருந்து சுற்றளவும் பரப்பும்",
  "ex.circ":"📡 கைபேசி கோபுரம்: வட்டத்தின் சமன்பாடு",
  "plot.u":"m",
  "circ.u":"km",
  "t3.plot":"கேளுங்கள்: ஆயத்தொலைவுகள் மட்டுமே கொண்டு இந்த வயல் செங்கோண முக்கோணம் என எப்படி நிரூபிப்பீர்கள்? (a² + b² = c² சரிபார்க்க, அல்லது இரண்டு சாய்வுகளின் பெருக்கல் −1.)",
  "t4.plot":"நில அளவையாளர்கள் மூலைகளின் ஆயத்தொலைவுகளால் நிலப் பரப்பைக் காண்பர்.",
  "t3.circ":"கேளுங்கள்: புள்ளி (h + r, k) வட்டத்தின் மேல் உள்ளதா?",
  "t4.circ":"ஜிபிஎஸ், கைபேசி வலைகள் கோபுரங்களைச் சுற்றி வட்டங்களைப் பயன்படுத்துகின்றன.",
  "v.sides":"பக்கங்கள் AB, BC, CA",
  "v.per":"சுற்றளவு",
  "v.area":"பரப்பு",
  "v.quad":"A, B, C இன் கால்பகுதிகள்",
  "v.centre":"மையம் (h, k)",
  "v.eq":"சமன்பாடு",
  "t1.plot":"பக்கங்கள் தொலைவுச் சூத்திரத்திலிருந்து; சுற்றளவு = {P}. பரப்பு மூலைகளின் ஆயத்தொலைவுகளிலிருந்து: A = {A}.",
  "t3.right":"இங்கு பக்கங்களுக்கு a² + b² = c², எனவே இது செங்கோண முக்கோணம்: ஆயத்தொலைவுகள் மட்டுமே கொண்ட நிரூபணம்.",
  "t1.circ":"மையம் ({h}, {k}) இலிருந்து {r} தொலைவிலுள்ள ஒவ்வொரு புள்ளியும் (x, y), (x − {h})² + (y − {k})² = {r2} ஐ நிறைவு செய்யும்: வட்டச் சமன்பாடு நேரடியாகத் தொலைவுச் சூத்திரத்திலிருந்து வருகிறது.",
  "t2.circ":"விரித்தால் x² + y² + Dx + Ey + F = 0; x, y க்கு வர்க்கத்தை நிறைவு செய்தால் மையமும் ஆரமும் மீண்டும் கிடைக்கும்.",
  "t5":"கால்பகுதிகள்: அச்சுகள் தளத்தை நான்கு பகுதிகளாகப் பிரிக்கும், மேல்-வலத்திலிருந்து இடஞ்சுழியாக எண்ணிடப்படும். A{A} கால்பகுதி {qa} இல், B{B} கால்பகுதி {qb} இல் (0 = அச்சின் மேல்).",
  "t6":"ஆயத்தொலைவு நிரூபணங்கள்: தொலைவு, நடுப்புள்ளி, சாய்வுகளைக் கணக்கிட்டு வடிவம் இணைகரம் (மூலைவிட்டங்களுக்கு ஒரே நடுப்புள்ளி), செவ்வகம் (மூலைவிட்டங்களும் சமம்) அல்லது செங்கோண முக்கோணம் எனக் காட்டுக.",
  "q1.plot":"பலகையில்: வயலின் மூலைகள் A{A}, B{B}, C{C}. சுற்றளவும் பரப்பும் காண்க.",
  "q1.circ":"பலகையில்: C{C} இல் உள்ள கோபுரம் P{P} இல் உள்ள கைபேசியைச் சரியாக அடைகிறது. பரவல் வட்டத்தின் சமன்பாட்டை எழுதுக.",
  "q5":"A{A}, B{B}, C{C}, D{D} ஒரு செவ்வகம் எனக் காட்டுக.",
  "s5a":"எதிர்ப் பக்கங்கள்: AB = CD = {w}, BC = DA = {h}",
  "s5b":"மூலைவிட்டங்கள்: AC = BD = {d}: சம மூலைவிட்டங்கள் உள்ள இணைகரம்",
  "a5":"இது செவ்வகம்",
  "q6":"உச்சிகள் A{A}, B{B}, C{C} உள்ள முக்கோணத்தின் பரப்பு காண்க.",
  "q7":"மையம் {C}, ஆரம் {r} உள்ள வட்டத்தின் சமன்பாட்டை எழுதுக.",
  "q8":"புள்ளி {P} எந்தக் கால்பகுதியில் உள்ளது?",
  "s8":"x = {x}, y = {y}: குறிகளைப் பாருங்கள்",
  "a8":"கால்பகுதி {q}"
 },
 kn:{
  "sw.grid":"ಒಂದು ಬಿಂದುವನ್ನು (ಅಡ್ಡ, ಲಂಬ) ಎಂದು ಬರೆಯುತ್ತಾರೆ: ಮೊದಲು ಬಲಕ್ಕೆ ಎಷ್ಟು, ನಂತರ ಮೇಲಕ್ಕೆ ಎಷ್ಟು. ಋಣ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ.","sw.pl0":"ಒಂದು ಹೊಲ ತ್ರಿಭುಜ, ಅದರ ಮೂಲೆಗಳು A{A}, B{B} ಮತ್ತು C{C}, ಮೀಟರ್‌ಗಳಲ್ಲಿ.","sw.pl1":"ಪ್ರತಿ ಬಾಹುವೂ ಒಂದು ನೇರ ದೂರ, ಅದನ್ನು ಜಾಲರಿಯಲ್ಲಿ ಲಂಬಕೋನ ತ್ರಿಭುಜದಿಂದ ಕಂಡುಹಿಡಿಯುತ್ತೇವೆ: AB = {ab}, BC = {bc}, CA = {ca} m. ಸುತ್ತ ಬೇಲಿ (ಸುತ್ತಳತೆ): <b>{P} m</b>.","sw.pl0a":"ವಿಸ್ತೀರ್ಣ <b>0</b>: ಮೂರೂ ಮೂಲೆಗಳು ಒಂದೇ ಸರಳ ರೇಖೆಯ ಮೇಲಿವೆ, ಆದ್ದರಿಂದ ನಿಜವಾದ ತ್ರಿಭುಜ ಇಲ್ಲ.","sw.pl2":"ಮೂಲೆಗಳ ಸಂಖ್ಯೆಗಳಿಂದ ಫಲಕ ವಿಸ್ತೀರ್ಣವನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತದೆ (\"ಶೂಲೇಸ್\" ನಿಯಮ): <b>{a} m²</b>.","sw.plR":"ಬಾಹುಗಳು a² + b² = c² ಗೆ ಹೊಂದುತ್ತವೆ (ಚಿಕ್ಕ ಬಾಹುವಿನ ವರ್ಗ ಮತ್ತು ಮಧ್ಯದ ಬಾಹುವಿನ ವರ್ಗ ಸೇರಿ ಉದ್ದದ ಬಾಹುವಿನ ವರ್ಗ), ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಒಂದು ಲಂಬ ಮೂಲೆ ಇದೆ.","sw.plTry":"ಪ್ರಯತ್ನಿಸಿ: ಮೂಲೆ C ಸರಿಸಿ (m ಮತ್ತು n ಸ್ಲೈಡರ್‌ಗಳು). ಹಸಿರು ತ್ರಿಭುಜ ಮತ್ತು ಅದರ ವಿಸ್ತೀರ್ಣ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.ci0":"ಒಂದು ಮೊಬೈಲ್ ಗೋಪುರ C{A} ನಲ್ಲಿದೆ. P{B} ನಲ್ಲಿರುವ ಫೋನ್ ಅದರ ಸಿಗ್ನಲ್‌ನ ಅಂಚಿನಲ್ಲೇ ಇದೆ. ದೂರಗಳು km ನಲ್ಲಿ.","sw.ci1":"<b>ವೃತ್ತ</b> ಎಂದರೆ ಕೇಂದ್ರದಿಂದ ಅದೇ ದೂರದಲ್ಲಿರುವ (<b>ತ್ರಿಜ್ಯ</b>) ಎಲ್ಲ ಬಿಂದುಗಳು. ಆದ್ದರಿಂದ ಸಿಗ್ನಲ್ ಅಂಚು ಗೋಪುರದ ಸುತ್ತಲಿನ ಒಂದು ವೃತ್ತ.","sw.ci2":"ತ್ರಿಜ್ಯ = C ಯಿಂದ P ಗೆ ನೇರ ದೂರ: ಅಡ್ಡ {ax}, ಲಂಬ {ay}. {ax}² + {ay}² = {s} (ಒಂದು ಸಂಖ್ಯೆಯ ವರ್ಗ ಎಂದರೆ ಅದನ್ನು ಅದರಿಂದಲೇ ಗುಣಿಸುವುದು). ವರ್ಗಮೂಲ: {ap}<b>{d} km</b>.","sw.ci3z":"P ಗೋಪುರದ ಮೇಲೆಯೇ ಇದೆ, ಆದ್ದರಿಂದ ತ್ರಿಜ್ಯ 0: ವೃತ್ತವೇ ಇಲ್ಲ.","sw.ci3":"C ಯಿಂದ ದೂರದ ವರ್ಗ {d2} ಆಗುವ ಯಾವುದೇ ಬಿಂದು ವೃತ್ತದ ಮೇಲಿದೆ: ಅದೇ ವೃತ್ತದ <b>ಸಮೀಕರಣ</b>.","sw.ciTry":"ಪ್ರಯತ್ನಿಸಿ: ಫೋನ್ P ಅನ್ನು ಇನ್ನಷ್ಟು ದೂರ ಸರಿಸಿ. ನೀಲಿ ವೃತ್ತ ದೊಡ್ಡದಾಗುತ್ತದೆ.","sw.delivery":"ಒಬ್ಬ ಡೆಲಿವರಿ ಸವಾರ ನಗರದ ಜಾಲರಿಯಲ್ಲಿ ಅಂಗಡಿ A{A} ಯಿಂದ ಮನೆ B{B} ಗೆ ಹೋಗುತ್ತಾರೆ, km ನಲ್ಲಿ.","sw.meet":"ಇಬ್ಬರು ಗೆಳೆಯರು A{A} ಮತ್ತು B{B} (km ನಲ್ಲಿ) ನಲ್ಲಿ ವಾಸಿಸುತ್ತಾರೆ, ಮಧ್ಯದಲ್ಲಿ ಭೇಟಿಯಾಗಲು ಬಯಸುತ್ತಾರೆ.","sw.road":"ಒಂದು ರಸ್ತೆ ಹಳ್ಳಿ A{A} ಯಿಂದ ಶಾಲೆ B{B} ಗೆ ಹೋಗುತ್ತದೆ, km ನಲ್ಲಿ. ಬಸ್ ನಿಲ್ದಾಣ P ಅದನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ (A ಯಿಂದ {m} ಭಾಗಗಳು, B ಕಡೆಗೆ ಪ್ರತಿ {n} ಭಾಗಗಳಿಗೆ).","sw.road1":"ಒಂದು ರಸ್ತೆ ಹಳ್ಳಿ A{A} ಯಿಂದ ಶಾಲೆ B{B} ಗೆ ಹೋಗುತ್ತದೆ, km ನಲ್ಲಿ. ಬಸ್ ನಿಲ್ದಾಣ P ಅದನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ವಿಭಜಿಸುತ್ತದೆ (A ಯಿಂದ {m} ಭಾಗ, B ಕಡೆಗೆ ಪ್ರತಿ {n} ಭಾಗಗಳಿಗೆ).","sw.treasure":"ನಕ್ಷೆ ಹೇಳುತ್ತದೆ: ತಾಳೆ ಮರ A{A} ಯಿಂದ ಬಂಡೆ B{B} (m ನಲ್ಲಿ) ಕಡೆಗೆ ನಡೆದು, ದಾರಿಯನ್ನು {m} : {n} ಆಗಿ ವಿಭಜಿಸುವ ಬಿಂದುವಿನಲ್ಲಿ ಅಗೆಯಿರಿ.","sw.same":"A ಮತ್ತು B ಒಂದೇ ಬಿಂದು, ಆದ್ದರಿಂದ ದೂರ 0, ಪ್ರತಿ \"ಮಧ್ಯ\" ಬಿಂದುವೂ ಅದೇ ಬಿಂದು.","sw.sameTry":"ಪ್ರಯತ್ನಿಸಿ: B ಅನ್ನು A ಯಿಂದ ದೂರ ಸರಿಸಿ.","sw.left":"ಎಡಕ್ಕೆ","sw.right":"ಬಲಕ್ಕೆ","sw.down":"ಕೆಳಕ್ಕೆ","sw.up":"ಮೇಲಕ್ಕೆ","sw.ab":"A ಯಿಂದ B ಗೆ: {ax} {lr}, {ay} {du}. ನೇರ ರೇಖೆ ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು: {ax}² + {ay}² = {s} (ವರ್ಗ ಎಂದರೆ ಅದರಿಂದಲೇ ಗುಣಿಸುವುದು), ವರ್ಗಮೂಲ {ap}<b>{d}</b>.","sw.dl":"ಆದರೆ ಸವಾರ ಬೀದಿಗಳ ಮೂಲಕವೇ ಹೋಗಬೇಕು: {ax} + {ay} = <b>{g}</b>.","sw.dlSame":"ಇಲ್ಲಿ ಮನೆ ಒಂದೇ ಬೀದಿಯಲ್ಲಿ ನೇರವಾಗಿದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ದಾರಿಗಳು ಸಮ.","sw.dlDrone":"ನೇರವಾಗಿ ಹಾರುವ ಡ್ರೋನ್ ಉಳಿಸುವುದು {s}.","sw.mt":"ಮಧ್ಯಬಿಂದು M: ಅಡ್ಡ ಸಂಖ್ಯೆಗಳ ಸರಾಸರಿ, ({x1} + {x2}) ÷ 2 = {mx}, ಲಂಬ ಸಂಖ್ಯೆಗಳ ಸರಾಸರಿ, ({y1} + {y2}) ÷ 2 = {my}. <b>M{M}</b> ನಲ್ಲಿ ಭೇಟಿಯಾಗಿ; ಪ್ರತಿಯೊಬ್ಬರೂ ನಡೆಯುವುದು {h}.","sw.rd0":"{m} : {n} ಜೊತೆ P, A ಯಿಂದ 0 ಹೆಜ್ಜೆ ಇಡುತ್ತದೆ, ಆದ್ದರಿಂದ P ಎಂದರೆ A{A} ಯೇ.","sw.rd":"ದಾರಿಯನ್ನು {m} + {n} = {t} ಸಮ ಭಾಗಗಳಾಗಿ ವಿಭಜಿಸಿ, A ಯಿಂದ ಅವುಗಳಲ್ಲಿ {m} ಭಾಗ ಹೋಗಿ: P = <b>{P}</b>. AP {e1} {ap}, PB {e2} {pb}.","sw.dlTry":"ಪ್ರಯತ್ನಿಸಿ: B ಅನ್ನು A ಇರುವ ಅದೇ ಬೀದಿಯಲ್ಲಿ ಇಡಿ (ಅದೇ ಲಂಬ ಸಂಖ್ಯೆ). ಬೀದಿ ದಾರಿ ಮತ್ತು ನೇರ ರೇಖೆ ಸಮವಾಗುತ್ತವೆ.","sw.mtTry":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಮನೆ ಸರಿಸಿ. M ಯಾವಾಗಲೂ ಸರಿಯಾಗಿ ಮಧ್ಯದಲ್ಲೇ ಇರುತ್ತದೆ.","sw.rdTry":"ಪ್ರಯತ್ನಿಸಿ: m ಮತ್ತು n ಅದಲು ಬದಲು ಮಾಡಿ. P ಮಧ್ಯಬಿಂದುವಿನ ಇನ್ನೊಂದು ಕಡೆಗೆ ಸರಿಯುತ್ತದೆ.",
  "name":"ನಿರ್ದೇಶಾಂಕ ರೇಖಾಗಣಿತ",
  "fsub":"A(x₁, y₁) ಮತ್ತು B(x₂, y₂) ನಡುವಿನ ದೂರ; P ಬಿಂದು AB ಯನ್ನು m : n ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸುತ್ತದೆ (m = n = 1 ಆದರೆ ಮಧ್ಯಬಿಂದು)",
  "idea":"ಸಮತಲ ನಕ್ಷೆಯ ಪ್ರತಿ ಬಿಂದುವನ್ನು ಎರಡು ಸಂಖ್ಯೆಗಳು ನಿರ್ಧರಿಸುತ್ತವೆ. ಅವುಗಳಿಂದ ನೇರ ದೂರ, ಮಧ್ಯಬಿಂದು ಮತ್ತು ವಿಭಾಗಿಸುವ ಬಿಂದು ಸಿಗುತ್ತವೆ.",
  "p.x1":"x₁ (ಬಿಂದು A)","p.y1":"y₁ (ಬಿಂದು A)","p.x2":"x₂ (ಬಿಂದು B)","p.y2":"y₂ (ಬಿಂದು B)","p.m":"m (ಅನುಪಾತ m : n)","p.n":"n (ಅನುಪಾತ m : n)",
  "ex.delivery":"🛵 ನಗರದ ಬೀದಿಗಳಲ್ಲಿ ಡೆಲಿವರಿ","ex.meet":"☕ ಮಧ್ಯದಲ್ಲಿ ಭೇಟಿ","ex.road":"🚏 ರಸ್ತೆಯ ವಿಭಾಗ","ex.treasure":"🏴‍☠️ ನಿಧಿಯ ನಕ್ಷೆ",
  "delivery.u":"km","meet.u":"km","road.u":"km","treasure.u":"m",
  "v.d":"ದೂರ AB","v.mid":"ಮಧ್ಯಬಿಂದು M","v.sec":"AB ಯನ್ನು {m} : {n} ರಲ್ಲಿ ವಿಭಾಗಿಸುವ P","v.grid":"ಬೀದಿಗಳ ಮೂಲಕ",
  "t1":"AB = √(({x2} − {x1})² + ({y2} − {y1})²) = √({a} + {b}) = {d}: ಜಾಲದ ಮೇಲೆ ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯ.",
  "t2":"AB ಯನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸುವ ಬಿಂದು P{P}; 1 : 1 ಆದರೆ ಅದು ಮಧ್ಯಬಿಂದು M{M}.",
  "t3.delivery":"ಬೀದಿಗಳ ಮೂಲಕ ಡೆಲಿವರಿ ಮಾಡುವವರು {dx} + {dy} = {g} ಸಾಗುತ್ತಾರೆ; ನೇರವಾಗಿ ಹಾರುವ ಡ್ರೋನ್ {d} ಮಾತ್ರ.",
  "t3.meet":"ಪ್ರತಿ ಸ್ನೇಹಿತರೂ M ತಲುಪಲು {h} ನಡೆಯುತ್ತಾರೆ: {d} ಯ ಸರಿಯಾದ ಅರ್ಧ. ಕೇಳಿ: M ಎರಡೂ ಮನೆಗಳಿಂದ ಸಮಾನ ದೂರದಲ್ಲಿದೆಯೇ?",
  "t3.road":"AP = {ap} ಮತ್ತು PB = {pb}, ಆದ್ದರಿಂದ AP : PB = {m} : {n}.",
  "t3.treasure":"ಕೇಳಿ: ಅನುಪಾತ ತಿರುಗಿ {n} : {m} ಆದರೆ ನಿಧಿ ಎಲ್ಲಿರುತ್ತದೆ? ({Q} ನಲ್ಲಿ)",
  "t4.delivery":"ನಕ್ಷೆ ಆ್ಯಪ್‌ಗಳು ಎರಡನ್ನೂ ತೋರಿಸುತ್ತವೆ: ನೇರ ದೂರ ಮತ್ತು ರಸ್ತೆಗಳ ಮೂಲಕ ನಿಜವಾದ ದಾರಿ.",
  "t4.meet":"ಮಧ್ಯಬಿಂದು ನ್ಯಾಯಯುತ ಭೇಟಿ ಸ್ಥಳ: x ಬೆಲೆಗಳ ಸರಾಸರಿ ಮತ್ತು y ಬೆಲೆಗಳ ಸರಾಸರಿ.",
  "t4.road":"ನಗರ ಯೋಜಕರು ವಿಭಾಗ ಸೂತ್ರದಿಂದ ರಸ್ತೆಯ ನಿಗದಿತ ಭಾಗಗಳಲ್ಲಿ ಬಸ್ ನಿಲ್ದಾಣ ಮತ್ತು ಕಂಬಗಳನ್ನು ಇಡುತ್ತಾರೆ.",
  "t4.treasure":"ನಾವಿಕರು ಮತ್ತು ಆಟ ವಿನ್ಯಾಸಕರು ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ಸ್ಥಾನ ನಿರ್ಧರಿಸುತ್ತಾರೆ: ಎಲ್ಲಿ ಅಗೆಯಬೇಕು ಎಂದು ಎರಡು ಸಂಖ್ಯೆಗಳು ಸರಿಯಾಗಿ ಹೇಳುತ್ತವೆ.",
  "c.grid":"ಬೀದಿಗಳು {g}, ನೇರ {d}","c.half":"ಪ್ರತಿಯೊಬ್ಬರೂ {h} ನಡಿಗೆ","c.ap":"AP = {ap}, PB = {pb}","c.sec":"P: ವಿಭಾಗ ಸೂತ್ರ",
  "q1":"ಫಲಕದಲ್ಲಿ: A{A} ಮತ್ತು B{B}. ದೂರ AB ಮತ್ತು AB ಯನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸುವ ಬಿಂದು P ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"A{A} ಮತ್ತು B{B} ನಡುವಿನ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"P{P} ಮತ್ತು Q{Q} ಗಳ ಮಧ್ಯಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"A{A} ಇಂದ B{B} ವರೆಗಿನ ರೇಖಾಖಂಡವನ್ನು {m} : {n} ಅನುಪಾತದಲ್ಲಿ ವಿಭಾಗಿಸುವ ಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "ex.plot":"🌾 ಹೊಲ: ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ಸುತ್ತಳತೆ ಮತ್ತು ವಿಸ್ತೀರ್ಣ",
  "ex.circ":"📡 ಮೊಬೈಲ್ ಗೋಪುರ: ವೃತ್ತದ ಸಮೀಕರಣ",
  "plot.u":"m",
  "circ.u":"km",
  "t3.plot":"ಕೇಳಿ: ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ಮಾತ್ರ ಈ ಹೊಲ ಲಂಬಕೋನ ತ್ರಿಭುಜ ಎಂದು ಹೇಗೆ ಸಾಧಿಸುವಿರಿ? (a² + b² = c² ನೋಡಿ, ಅಥವಾ ಎರಡು ಇಳಿಜಾರುಗಳ ಗುಣಲಬ್ಧ −1.)",
  "t4.plot":"ಸರ್ವೇಯರ್‌ಗಳು ಮೂಲೆಗಳ ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ಭೂಮಿಯ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "t3.circ":"ಕೇಳಿ: ಬಿಂದು (h + r, k) ವೃತ್ತದ ಮೇಲಿದೆಯೇ?",
  "t4.circ":"ಜಿಪಿಎಸ್ ಮತ್ತು ಮೊಬೈಲ್ ಜಾಲಗಳು ಗೋಪುರಗಳ ಸುತ್ತ ವೃತ್ತಗಳನ್ನು ಬಳಸುತ್ತವೆ.",
  "v.sides":"ಬಾಹುಗಳು AB, BC, CA",
  "v.per":"ಸುತ್ತಳತೆ",
  "v.area":"ವಿಸ್ತೀರ್ಣ",
  "v.quad":"A, B, C ಯ ಚತುರ್ಥಕಗಳು",
  "v.centre":"ಕೇಂದ್ರ (h, k)",
  "v.eq":"ಸಮೀಕರಣ",
  "t1.plot":"ಬಾಹುಗಳು ದೂರ ಸೂತ್ರದಿಂದ; ಸುತ್ತಳತೆ = {P}. ವಿಸ್ತೀರ್ಣ ಮೂಲೆಗಳ ನಿರ್ದೇಶಾಂಕಗಳಿಂದ: A = {A}.",
  "t3.right":"ಇಲ್ಲಿ ಬಾಹುಗಳಿಗೆ a² + b² = c², ಆದ್ದರಿಂದ ಇದು ಲಂಬಕೋನ ತ್ರಿಭುಜ: ನಿರ್ದೇಶಾಂಕಗಳಿಂದ ಮಾತ್ರ ಸಾಧನೆ.",
  "t1.circ":"ಕೇಂದ್ರ ({h}, {k}) ಇಂದ {r} ದೂರದ ಪ್ರತಿ ಬಿಂದು (x, y), (x − {h})² + (y − {k})² = {r2} ಅನ್ನು ಪೂರೈಸುತ್ತದೆ: ವೃತ್ತದ ಸಮೀಕರಣ ನೇರವಾಗಿ ದೂರ ಸೂತ್ರದಿಂದ ಬರುತ್ತದೆ.",
  "t2.circ":"ವಿಸ್ತರಿಸಿದರೆ x² + y² + Dx + Ey + F = 0; x ಮತ್ತು y ಗೆ ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸಿದರೆ ಕೇಂದ್ರ ಮತ್ತು ತ್ರಿಜ್ಯ ಮತ್ತೆ ಸಿಗುತ್ತವೆ.",
  "t5":"ಚತುರ್ಥಕಗಳು: ಅಕ್ಷಗಳು ಸಮತಲವನ್ನು ನಾಲ್ಕು ಭಾಗ ಮಾಡುತ್ತವೆ, ಮೇಲೆ-ಬಲದಿಂದ ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಸಂಖ್ಯೆ. A{A} ಚತುರ್ಥಕ {qa} ರಲ್ಲಿ, B{B} ಚತುರ್ಥಕ {qb} ರಲ್ಲಿ (0 = ಅಕ್ಷದ ಮೇಲೆ).",
  "t6":"ನಿರ್ದೇಶಾಂಕ ಸಾಧನೆ: ದೂರ, ಮಧ್ಯಬಿಂದು, ಇಳಿಜಾರುಗಳನ್ನು ಲೆಕ್ಕಿಸಿ ಆಕೃತಿ ಸಮಾಂತರ ಚತುರ್ಭುಜ (ಕರ್ಣಗಳಿಗೆ ಒಂದೇ ಮಧ್ಯಬಿಂದು), ಆಯತ (ಕರ್ಣಗಳೂ ಸಮ) ಅಥವಾ ಲಂಬಕೋನ ತ್ರಿಭುಜ ಎಂದು ತೋರಿಸಿ.",
  "q1.plot":"ಫಲಕದಲ್ಲಿ: ಹೊಲದ ಮೂಲೆಗಳು A{A}, B{B}, C{C}. ಸುತ್ತಳತೆ ಮತ್ತು ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.circ":"ಫಲಕದಲ್ಲಿ: C{C} ಯಲ್ಲಿನ ಗೋಪುರ ನಿಖರವಾಗಿ P{P} ಯಲ್ಲಿನ ಫೋನ್ ತಲುಪುತ್ತದೆ. ವ್ಯಾಪ್ತಿ ವೃತ್ತದ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "q5":"A{A}, B{B}, C{C}, D{D} ಆಯತ ಎಂದು ತೋರಿಸಿ.",
  "s5a":"ಎದುರು ಬಾಹುಗಳು: AB = CD = {w}, BC = DA = {h}",
  "s5b":"ಕರ್ಣಗಳು: AC = BD = {d}: ಸಮ ಕರ್ಣಗಳ ಸಮಾಂತರ ಚತುರ್ಭುಜ",
  "a5":"ಇದು ಆಯತ",
  "q6":"ಶೃಂಗಗಳು A{A}, B{B}, C{C} ಇರುವ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"ಕೇಂದ್ರ {C} ಮತ್ತು ತ್ರಿಜ್ಯ {r} ಇರುವ ವೃತ್ತದ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "q8":"ಬಿಂದು {P} ಯಾವ ಚತುರ್ಥಕದಲ್ಲಿದೆ?",
  "s8":"x = {x}, y = {y}: ಚಿಹ್ನೆಗಳನ್ನು ನೋಡಿ",
  "a8":"ಚತುರ್ಥಕ {q}"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words; mid = midpoint words read by parse()
kw:{
  en:{law:["coordinate","distance formula","midpoint","mid-point","section formula","divides the line","divides the segment","cartesian"],
    ex:{plot:["farm plot","corners","polygon","perimeter and area","area from coordinates"],circ:["equation of the circle","equation of a circle","tower","circle equation"],delivery:["delivery","deliver","city grid","courier","rider"],meet:["meet halfway","halfway","meeting point","meet in the middle","midway"],road:["bus stop","divides the road","divide the road","along the road"],treasure:["treasure","treasure map","pirate","buried"]},
    param:{m:["ratio"]},
    mid:["halfway","midpoint","mid-point","middle","midway"]},
  es:{law:["coordenada","fórmula de la distancia","punto medio","fórmula de sección","divide el segmento","plano cartesiano"],
    ex:{plot:["terreno","esquinas","polígono","perímetro"],circ:["ecuación de la circunferencia","antena","torre"],delivery:["reparto","repartidor","entrega","cuadrícula"],meet:["mitad de camino","punto de encuentro","encontrarse"],road:["parada de autobús","parada de bus","carretera"],treasure:["tesoro","pirata","enterrado"]},
    param:{m:["razón"]},
    mid:["mitad","punto medio","en medio"]},
  hi:{law:["निर्देशांक","दूरी सूत्र","मध्य-बिंदु","मध्यबिंदु","विभाजन सूत्र"],
    ex:{plot:["खेत","कोने","बहुभुज","परिमाप"],circ:["वृत्त का समीकरण","टावर"],delivery:["डिलीवरी","कूरियर"],meet:["बीच में मिल","बीच रास्ते","मिलने की जगह","आधे रास्ते"],road:["बस स्टॉप","सड़क","सडक"],treasure:["ख़ज़ाना","खजाना","ख़ज़ाने","खजाने","समुद्री डाकू"]},
    param:{m:["अनुपात"]},
    mid:["बीच","मध्य","आधे रास्ते"]},
  te:{law:["నిరూపక","దూర సూత్రం","మధ్య బిందువు","విభజన సూత్రం","అంతర విభజన"],
    ex:{plot:["పొలం","మూలలు","బహుభుజి","చుట్టుకొలత"],circ:["వృత్త సమీకరణ","టవర్"],delivery:["డెలివరీ","కొరియర్"],meet:["మధ్యలో కలవ","కలిసే చోటు","సగం దారి"],road:["బస్ స్టాప్","రోడ్డు","రహదారి"],treasure:["నిధి","సముద్రపు దొంగ"]},
    param:{m:["నిష్పత్తి"]},
    mid:["మధ్యలో","మధ్య బిందువు","సగం దారి"]},
  ta:{law:["ஆயத்தொலை","தொலைவுச் சூத்திர","நடுப்புள்ளி","பிரிவுச் சூத்திர","உட்புறமாகப் பிரிக்கும்"],
    ex:{plot:["வயல்","மூலைகள்","பலகோண","சுற்றளவு"],circ:["வட்டத்தின் சமன்பாடு","கோபுரம்"],delivery:["டெலிவரி","கூரியர்"],meet:["நடுவில் சந்திக்க","சந்திக்கும் இடம்","பாதி வழி"],road:["பேருந்து நிறுத்தம்","சாலை"],treasure:["புதையல்","கடற்கொள்ளையர்"]},
    param:{m:["விகிதம்"]},
    mid:["நடுவில்","நடுப்புள்ளி","பாதி வழி"]},
  kn:{law:["ನಿರ್ದೇಶಾಂಕ","ದೂರ ಸೂತ್ರ","ಮಧ್ಯಬಿಂದು","ವಿಭಾಗ ಸೂತ್ರ","ಅಂತರ್ವಿಭಾಗ"],
    ex:{plot:["ಹೊಲ","ಮೂಲೆಗಳು","ಬಹುಭುಜ","ಸುತ್ತಳತೆ"],circ:["ವೃತ್ತದ ಸಮೀಕರಣ","ಗೋಪುರ"],delivery:["ಡೆಲಿವರಿ","ಕೊರಿಯರ್"],meet:["ಮಧ್ಯದಲ್ಲಿ ಭೇಟಿ","ಭೇಟಿಯಾಗುವ ಸ್ಥಳ","ಅರ್ಧ ದಾರಿ"],road:["ಬಸ್ ನಿಲ್ದಾಣ","ರಸ್ತೆ"],treasure:["ನಿಧಿ","ಕಡಲ್ಗಳ್ಳ"]},
    param:{m:["ಅನುಪಾತ"]},
    mid:["ಮಧ್ಯದಲ್ಲಿ","ಮಧ್ಯಬಿಂದು","ಅರ್ಧ ದಾರಿ"]}
}
});
})(window.TB);
