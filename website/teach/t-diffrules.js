// Differentiation Rules (product, quotient, chain, implicit, inverse-trig, logarithmic, parametric, second derivative) — STEM Arcade Teacher Board
// topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='diffrules', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// the eight rules (choice values stay language-neutral) and their keys
const RULES=['(uv)′','(u/v)′','f(g(x))′','x² + y² = L²','(tan⁻¹)′','ln y','x(t), y(t)','f″','(f⁻¹)′'];
const RK=['prod','quot','chain','impl','itrig','logd','param','second','inv'];
const G=9.8, C45=Math.SQRT1_2;
// each rule: the function on the board (k and the point x), its pieces, f′ by the rule, and the domain x is kept in
const RULE={
  prod:{dom:k=>[0,10], f:(k,x)=>(10+k*x)*(60-4*x), d:(k,x)=>k*(60-4*x)+(10+k*x)*(-4),
    parts:(k,x)=>({u:10+k*x,v:60-4*x,du:k,dv:-4})},
  quot:{dom:k=>[0.5,10], f:(k,x)=>(100+k*x*x)/x, d:(k,x)=>(k*x*x-100)/(x*x),
    parts:(k,x)=>({u:100+k*x*x,v:x,du:2*k*x,dv:1})},
  chain:{dom:k=>[0,10], f:(k,x)=>Math.PI*(k*x)*(k*x), d:(k,x)=>2*Math.PI*(k*x)*k,
    parts:(k,x)=>({g:k*x,fg:2*Math.PI*k*x,dg:k})},
  impl:{dom:k=>[0,0.95*k], f:(k,x)=>Math.sqrt(Math.max(k*k-x*x,0)), d:(k,x)=>-x/Math.max(Math.sqrt(Math.max(k*k-x*x,0)),1e-9), parts:(k,x)=>({})},
  itrig:{dom:k=>[0.1,10], f:(k,x)=>Math.atan(k/x), d:(k,x)=>-k/(x*x+k*k), parts:(k,x)=>({})},
  logd:{dom:k=>[0.2,4], f:(k,x)=>Math.pow(x,x), d:(k,x)=>Math.pow(x,x)*(1+Math.log(x)), parts:(k,x)=>({})},
  param:{dom:k=>[0.05,2*3*k*C45/G], f:(k,t)=>3*k*C45*t-G*t*t/2, d:(k,t)=>(3*k*C45-G*t)/(3*k*C45), parts:(k,t)=>({X:3*k*C45*t,dx:3*k*C45,dy:3*k*C45-G*t})},
  second:{dom:k=>[0,Math.min(10,2*k)], f:(k,t)=>k*t*t-t*t*t/3, d:(k,t)=>2*k*t-t*t, parts:(k,t)=>({a:2*k-2*t})},
  // G4: inverse functions. Skid length d = f(v) = v² ÷ k; the inverse v = f⁻¹(d) = √(kd). Slopes at matching points: m and 1 ÷ m
  inv:{dom:k=>[0.1,k], f:(k,x)=>x*x/k, d:(k,x)=>2*x/k, parts:(k,x)=>({b:x*x/k,m:2*x/k})}
};
const ruleOf=p=>{ const i=RULES.indexOf(p.rule); return i<0?0:i; };   // any unknown choice → the product rule
const LOOK={prod:'🏪',quot:'🏭',chain:'💧',impl:'🪜',itrig:'🏢',logd:'📈',param:'⚽',second:'🚗',inv:'🚓'};
const sgn=v=>v<0?'− '+fmt(-v):'+ '+fmt(v);
TB.topic({
id:ID, subj:'math', ord:93, short:"(uv)′ = u′v + uv′",
hint:[],
// rule names (product rule, chain rule, implicit, parametric, logarithmic differentiation, second derivative …) beat Derivatives' "derivative" boost
route:[{kw:'rinvw',s:40},{re:'product rule|quotient rule|chain rule|implicit|parametric|logarithmic differentiation|second (order )?derivative|d²y|d\\s*\\^?2\\s*y|derivative of (sin|cos|tan)\\s*(⁻¹|\\^?-1)|derivative of x\\s*\\^\\s*x|\\bx\\s*\\^\\s*x\\b|xˣ|regla del (producto|cociente)|regla de la cadena|deriva(da|ci[oó]n) (impl[ií]cita|param[eé]trica|logar[ií]tmica)|segunda derivada|derivative of (a |the )?(product|quotient)|(product|quotient) of two functions',kw:'drw',s:30}],
formula:'(uv)′ = u′v + uv′ · (u/v)′ = (u′v − uv′) ÷ v² · dy/dx = dy/du · du/dx',
params:{ rule:{l:'p.rule',choice:RULES}, k:{l:'p.k',u:'',min:1,max:10,step:0.5}, x:{l:'p.x',u:'',min:0.1,max:10,step:0.05} },
examples:[
  {id:'shop',set:{rule:RULES[0],k:2,x:5}},
  {id:'ripple',set:{rule:RULES[2],k:3,x:2}},
  {id:'ladder',set:{rule:RULES[3],k:5,x:3}},
  {id:'ball',set:{rule:RULES[6],k:5,x:0.5}},
  {id:'factory',set:{rule:RULES[1],k:3,x:4}}
],
calc(p){ const i=ruleOf(p), key=RK[i], R=RULE[key];
  const k=clamp(isFinite(+p.k)?+p.k:2,1,10), x0=clamp(isFinite(+p.x)?+p.x:1,0.1,10), [lo,hi]=R.dom(k), x=clamp(x0,lo,hi);
  const y=R.f(k,x), d=R.d(k,x), h=1e-4*Math.max(1,hi-lo), num=(R.f(k,Math.min(x+h,hi))-R.f(k,Math.max(x-h,lo)))/(Math.min(x+h,hi)-Math.max(x-h,lo));
  const P=R.parts(k,x), d2=key==='second'?2*k-2*x:NaN;
  return {i,key,k,x,x0,clamped:Math.abs(x-x0)>1e-9,lo,hi,y,d,num,P,d2}; },
vals(p,r,ex){ const o=[[tx('p.rule'),tx('r.'+r.key)]];
  if(r.key!=='logd') o.push([tx('k.'+r.key),fmt(r.key==='param'?3*r.k:r.k)]);
  o.push([tx('x.'+r.key),fmt(r.x,3)+(r.clamped?' ('+tx('v.clamp')+')':'')],[tx('f.'+r.key),fmt(r.key==='itrig'?r.y/RAD:r.y,3)+(r.key==='itrig'?'°':'')],
    [tx('d.'+r.key),fmt(r.d,4)],[tx('v.num'),fmt(r.num,4)]);
  if(r.key==='second') o.push(['s″ = a',fmt(r.d2,3)]);
  if(r.key==='inv') o.push(['(f⁻¹)′(b) = 1 ÷ f′(a)',fmt(1/r.d,4)]);
  return o; },
// the rule written out with the board's numbers (readout lines and problem steps)
_steps(r){ const P=r.P, k=fmt(r.k), x=fmt(r.x,3), D=fmt(r.d,4);
  switch(r.key){
    case 'prod': return ['R = u · v',`u = 10 + ${k}t = ${fmt(P.u)}, v = 60 − 4t = ${fmt(P.v)}`,`u′ = ${k}, v′ = −4`,`R′ = u′v + uv′ = ${k} × ${fmt(P.v)} + ${fmt(P.u)} × (−4) = ${D}`];
    case 'quot': return ['C = u ÷ v',`u = 100 + ${k}x² = ${fmt(P.u)}, v = x = ${x}`,`u′ = ${fmt(2*r.k)}x = ${fmt(P.du)}, v′ = 1`,`C′ = (u′v − uv′) ÷ v² = (${fmt(P.du)} × ${x} − ${fmt(P.u)}) ÷ ${fmt(r.x*r.x,3)} = ${D}`];
    case 'chain': return ['A = πr², r = '+k+'t',`r = ${fmt(P.g)} cm`,`dA/dr = 2πr = ${fmt(P.fg)}, dr/dt = ${k}`,`dA/dt = dA/dr · dr/dt = ${fmt(P.fg)} × ${k} = ${D}`];
    case 'impl': return [`x² + y² = ${fmt(r.k*r.k)}`,`2x + 2y · dy/dx = 0`,`dy/dx = −x ÷ y`,`= −${x} ÷ ${fmt(r.y,3)} = ${D}`];
    case 'itrig': return [`θ = tan⁻¹(${k} ÷ x)`,'d/dx tan⁻¹u = u′ ÷ (1 + u²)',`dθ/dx = −${k} ÷ (x² + ${fmt(r.k*r.k)})`,`= −${k} ÷ ${fmt(r.x*r.x+r.k*r.k,3)} = ${D}`];
    case 'logd': return ['y = xˣ ⇒ ln y = x ln x','y′ ÷ y = ln x + 1',`y′ = xˣ(1 + ln x)`,`= ${fmt(r.y,4)} × (1 + ${fmt(Math.log(r.x),3)}) = ${D}`];
    case 'param': return [`x = ${fmt(3*r.k)} cos45° · t, y = ${fmt(3*r.k)} sin45° · t − 4.9t²`,`dx/dt = ${fmt(P.dx,3)}, dy/dt = ${fmt(P.dy,3)}`,'dy/dx = (dy/dt) ÷ (dx/dt)',`= ${fmt(P.dy,3)} ÷ ${fmt(P.dx,3)} = ${D}`];
    case 'inv': return [`d = f(v) = v² ÷ ${k},  v = f⁻¹(d) = √(${k}d)`,`a = ${x}:  b = f(a) = ${fmt(P.b,4)}`,`f′(a) = 2a ÷ ${k} = ${D}`,`(f⁻¹)′(b) = 1 ÷ f′(a) = 1 ÷ ${D} = ${fmt(1/r.d,4)}`];
    default: return [`s = ${k}t² − t³/3`,`v = ds/dt = ${fmt(2*r.k)}t − t² = ${fmt(r.d,3)}`,`a = d²s/dt² = ${fmt(2*r.k)} − 2t = ${fmt(r.d2,3)}`]; } },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const P=r.P, k=fmt(r.k), x=fmt(r.x,3), g=(v,d)=>fmt(v,d).replace(/^-/,'−'), D=g(r.d,Math.abs(r.d)>=10?2:3), f=v=>fmt(v).replace(/^-/,'−'), out=[], key=r.key, S=(q,v)=>tx('sw.'+q,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={k,x,u:f(P.u),vv:f(P.v),y:fmt(r.y,3),gg:f(P.g),deg:fmt(r.y/RAD,3),s3:fmt(3*r.k),b:fmt(P.b,4),k2:fmt(r.k*r.k),D,du:f(P.du),xx:fmt(r.x*r.x,3),y4:fmt(r.y,4),ln:fmt(Math.log(r.x),3),dy:g(P.dy,3),dx:fmt(P.dx,3),k22:fmt(2*r.k),d1:g(r.d,3),d2:g(r.d2,3),inv:g(1/r.d,3)};
  const sgn=r.d>0?'Up':r.d<0?'Down':'Flat';
  out.push(S('st_'+key,v)+(r.clamped?' '+S('clamp'):''));
  out.push(S('idea_'+key,v));
  out.push(key==='prod'||key==='param'?S(key+sgn,v):key==='quot'?S('quot'+(r.d<0?'Down':r.d>0?'Up':'Flat'),v):S('c_'+key,v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this.talk0(p,r,ex).concat([tx('tinv')]); },
talk0(p,r,ex){ const o={k:fmt(r.key==='param'?3*r.k:r.k),x:fmt(r.x,3),y:fmt(r.key==='itrig'?r.y/RAD:r.y,3),d:fmt(r.d,4),n:fmt(r.num,4),a:fmt(r.d2,3),
    u:fmt(r.P.u),v:fmt(r.P.v),g:fmt(r.P.g),i:fmt(1/r.d,4),b:fmt(r.P.b,4),sg:r.d>=0?tx('c.up'):tx('c.down')};
  return [tx('t1.'+r.key,o),tx('t2.'+r.key,o),tx('t3.'+r.key,o),tx('t4',o)]; },
draw(c,W,H,p,r,t,ex){
  const key=r.key, R=RULE[key], fin=t>=999, ph=fin?1:(t%6)/6, k=r.k;
  sky(c,W,H);
  // ---- graph (right): the curve, the point and its tangent ----
  const gx0=420, gx1=key==='inv'?740:920, gy0=150, gy1=470, N=90, pts=[];
  const XY=v=>key==='param'?[3*k*C45*v,R.f(k,v)]:[v,R.f(k,v)];
  for(let i=0;i<=N;i++){ const v=r.lo+(r.hi-r.lo)*i/N; pts.push(XY(v)); }
  if(key==='impl') pts.push([k,0]);
  let xa=Math.min(...pts.map(q=>q[0])), xb=Math.max(...pts.map(q=>q[0])), ya=Math.min(0,...pts.map(q=>q[1])), yb=Math.max(...pts.map(q=>q[1]));
  if(key==='logd') yb=Math.min(yb,Math.max(r.y*1.6,4)); if(key==='quot') yb=Math.min(yb,Math.max(r.y*1.8,60));
  if(key==='inv'){ xa=0; xb=k; ya=0; yb=k; }   // equal scales, so the reflection in y = x looks like a mirror
  if(!(xb>xa)) xb=xa+1; if(!(yb>ya)) yb=ya+1;
  const X=v=>gx0+(v-xa)/(xb-xa)*(gx1-gx0), Y=v=>gy1-(clamp(v,ya-0.2*(yb-ya),yb+0.2*(yb-ya))-ya)/(yb-ya)*(gy1-gy0);
  c.fillStyle=THEME.panel; rr(c,gx0-40,gy0-26,gx1-gx0+60,gy1-gy0+62,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
  if(ya<0){ c.setLineDash([4,4]); c.beginPath(); c.moveTo(gx0,Y(0)); c.lineTo(gx1,Y(0)); c.stroke(); c.setLineDash([]); }
  c.save(); c.beginPath(); c.rect(gx0-2,gy0-20,gx1-gx0+4,gy1-gy0+22); c.clip();
  const shown=fin?N:Math.max(2,Math.round(N*clamp(ph*1.6,0,1)));
  c.strokeStyle=THEME.gold; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=shown;i++){ const q=pts[i]; i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])); } c.stroke();
  // second derivative: the velocity curve too (dashed), so the class sees f′ and the bend
  if(key==='second'){ c.strokeStyle=THEME.vel; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); for(let i=0;i<=N;i++){ const v=r.lo+(r.hi-r.lo)*i/N; const yy=R.d(k,v); i?c.lineTo(X(v),Y(yy)):c.moveTo(X(v),Y(yy)); } c.stroke(); c.setLineDash([]); }
  const [px,py]=XY(r.x), sx=(xb-xa)/(gx1-gx0), sy=(yb-ya)/(gy1-gy0), ang=Math.atan2(-r.d*sx/sy,1), L=fin?70:20+50*clamp(ph*2,0,1);
  if(isFinite(r.d)){ c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(X(px)-L*Math.cos(ang),Y(py)-L*Math.sin(ang)); c.lineTo(X(px)+L*Math.cos(ang),Y(py)+L*Math.sin(ang)); c.stroke(); }
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(px),Y(py),7+(fin?0:1.5*Math.sin(t*5)),0,7); c.fill();
  if(key==='inv'){ // y = x, the mirror curve f⁻¹ (drawn as the reflection grows in), the matching point (b, a) and its tangent of slope 1 ÷ m
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([5,5]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(k),Y(k)); c.stroke(); c.setLineDash([]);
    const sh=fin?N:Math.max(0,Math.round(N*clamp((ph-0.35)*2,0,1)));
    c.strokeStyle=THEME.good; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=sh;i++){ const q=pts[i]; i?c.lineTo(X(q[1]),Y(q[0])):c.moveTo(X(q[1]),Y(q[0])); } c.stroke();
    if(fin||ph>0.6){ c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.setLineDash([3,4]); c.beginPath(); c.moveTo(X(px),Y(py)); c.lineTo(X(py),Y(px)); c.stroke(); c.setLineDash([]);
      const a2=Math.atan2(-(1/r.d),1); c.strokeStyle=THEME.fric; c.lineWidth=3; c.beginPath(); c.moveTo(X(py)-L*Math.cos(a2),Y(px)-L*Math.sin(a2)); c.lineTo(X(py)+L*Math.cos(a2),Y(px)+L*Math.sin(a2)); c.stroke();
      c.fillStyle=THEME.good; c.beginPath(); c.arc(X(py),Y(px),7,0,7); c.fill(); } }
  c.restore();
  if(key==='inv'){ label(c,'f',760+40,gy0+10,THEME.gold,16); label(c,'f⁻¹',760+90,gy0+10,THEME.good,16); label(c,'y = x',760+40,gy0+40,THEME.muted,14);
    label(c,'(a, b) = ('+fmt(r.x,3)+', '+fmt(r.P.b,3)+')',830,gy0+90,THEME.force,13); label(c,'m = '+fmt(r.d,4),830,gy0+120,THEME.vel,15);
    label(c,'(b, a) = ('+fmt(r.P.b,3)+', '+fmt(r.x,3)+')',830,gy0+170,THEME.good,13); label(c,'1/m = '+fmt(1/r.d,4),830,gy0+200,THEME.fric,15);
    label(c,'m × 1/m = 1',830,gy0+250,THEME.ink,14); }
  c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(fmt(xa,3),gx0,gy1+6); c.fillText(fmt(xb,3),gx1-10,gy1+6);
  label(c,(key==='inv'?'f′(a)':key==='second'?'ds/dt':key==='param'?'dy/dx':key==='itrig'?'dθ/dx':key==='chain'?'dA/dt':key==='prod'?'R′':key==='quot'?'C′':'dy/dx')+' = '+fmt(r.d,4),gx0+110,gy1+34,THEME.vel,15);
  if(key==='second') label(c,'s″ = a = '+fmt(r.d2,3)+(r.d2>0?' ∪':r.d2<0?' ∩':''),gx1-110,gy1+34,THEME.force,15);
  else if(r.clamped) label(c,tx('v.clamp'),gx1-120,gy1+34,THEME.force,14);
  // ---- the rule with live numbers (top) ----
  readout(c,[tx('r.'+key),...this._steps(r)],16,12);
  // ---- picture (bottom left): the story of this rule ----
  const bx=30, by=300, bw=340, bh=220;
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  c.save(); c.beginPath(); c.rect(bx,by,bw,bh); c.clip();
  const Pp=r.P;
  if(key==='prod'){ // revenue = price × sales as a rectangle; the two strips are u′v and uv′
    const w=clamp(Pp.u/110*230,20,230), hv=clamp(Pp.v/60*140,4,140), x0=bx+30, y0=by+180;
    c.fillStyle='rgba(255,201,77,0.35)'; c.fillRect(x0,y0-hv,w,hv); c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(x0,y0-hv,w,hv);
    const gr=fin?1:0.5+0.5*Math.sin(t*2); c.globalAlpha=0.7; c.fillStyle=THEME.good; c.fillRect(x0+w,y0-hv,10*gr,hv); c.fillStyle=THEME.force; c.fillRect(x0,y0-hv-8*gr,w,8*gr); c.globalAlpha=1;
    label(c,'u = '+fmt(Pp.u),x0+w/2,y0+18,THEME.gold,13); label(c,'v = '+fmt(Pp.v),x0+w+50,y0-hv/2+14,THEME.ink,13);
    label(c,"u′v →",x0+w+50,y0-hv/2-14,THEME.good,13); label(c,"uv′ ↑",x0+w/2,Math.max(by+16,y0-hv-24),THEME.force,13); }
  else if(key==='quot'){ const n=clamp(Math.round(r.x*2),1,20); for(let i=0;i<n;i++){ c.fillStyle=i%2?'#a1887f':'#bcaaa4'; c.fillRect(bx+30+(i%10)*28,by+160-Math.floor(i/10)*30,24,24); }
    const cv=fin?1:clamp(ph*2,0,1); c.fillStyle=THEME.force; c.fillRect(bx+40,by+60,Math.min(260,r.y)*cv,16); label(c,'C = '+fmt(r.y,3),bx+170,by+34,THEME.force,14); label(c,'x = '+fmt(r.x,3),bx+170,by+206,THEME.ink,13); }
  else if(key==='chain'){ const cx=bx+bw/2, cy=by+bh/2, rr0=Math.min(Pp.g,30)/30*95; c.fillStyle='#4fc3f7'; c.globalAlpha=0.35; c.fillRect(bx,by,bw,bh); c.globalAlpha=1;
    c.strokeStyle=THEME.vel; c.lineWidth=2; for(let i=0;i<3;i++){ const rad=fin?rr0*(i+1)/3:((t*30+i*35)%(rr0+1)); c.beginPath(); c.arc(cx,cy,Math.max(rad,1),0,7); c.stroke(); }
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,Math.max(rr0,2),0,7); c.stroke(); label(c,'r = '+fmt(Pp.g)+' cm',cx,by+bh-18,THEME.gold,13); }
  else if(key==='impl'){ const s=170/k, fx=bx+60+r.x*s, wy=by+bh-20, ty=wy-r.y*s, wx=bx+60;
    c.fillStyle='#a1887f'; c.fillRect(wx-18,by+10,18,bh-30); c.strokeStyle='#ffb300'; c.lineWidth=6; c.beginPath(); c.moveTo(fx,wy); c.lineTo(wx,ty); c.stroke();
    if(!fin) arrow(c,fx+6,wy-8,fx+30+8*Math.sin(t*3),wy-8,THEME.force,'',3); label(c,'x = '+fmt(r.x,3),(wx+fx)/2,wy+2,THEME.ink,12); label(c,'y = '+fmt(r.y,3),wx+46,(ty+wy)/2,THEME.vel,12); }
  else if(key==='itrig'){ const s=Math.min(250/Math.max(r.x,0.1),170/k), gx=bx+40, gyy=by+bh-20, hx=gx, hy=gyy-k*s, ppx=gx+r.x*s;
    c.fillStyle='#78909c'; c.fillRect(gx-24,hy,24,k*s); person(c,Math.min(ppx,bx+bw-12),gyy,0.45,THEME.ink);
    c.strokeStyle=THEME.gold; c.setLineDash([5,4]); c.beginPath(); c.moveTo(Math.min(ppx,bx+bw-12),gyy-30); c.lineTo(hx,hy); c.stroke(); c.setLineDash([]);
    label(c,'θ = '+fmt(r.y/RAD,3)+'°',bx+bw-80,by+30,THEME.gold,13); label(c,'h = '+fmt(k),gx+30,(hy+gyy)/2,THEME.ink,12); }
  else if(key==='logd'){ const n=fin?6:1+Math.floor(ph*6); for(let i=0;i<n;i++){ const hh=12+i*i*4.5; c.fillStyle=i%2?'#43a047':'#66bb6a'; c.fillRect(bx+30+i*48,by+bh-20-hh,36,hh); }
    label(c,'y = xˣ = '+fmt(r.y,3),bx+bw/2,by+26,THEME.good,14); label(c,'ln y = x ln x',bx+bw/2,by+56,THEME.muted,13); }
  else if(key==='param'){ const T=r.hi, Xm=3*k*C45*T, Hm=Math.pow(3*k*C45,2)/(2*G), s=Math.min(290/Math.max(Xm,0.1),150/Math.max(Hm,0.1)), ox=bx+25, oy=by+bh-24;
    c.fillStyle='#66bb6a'; c.fillRect(bx,oy,bw,30); c.strokeStyle=THEME.path; c.setLineDash([5,5]); c.lineWidth=2; c.beginPath();
    for(let i=0;i<=40;i++){ const tt=T*i/40; i?c.lineTo(ox+3*k*C45*tt*s,oy-R.f(k,tt)*s):c.moveTo(ox,oy); } c.stroke(); c.setLineDash([]);
    const tb=fin?r.x:Math.min(r.x,T*ph*1.3); c.font='22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⚽',ox+3*k*C45*tb*s,oy-R.f(k,tb)*s-8);
    label(c,'t = '+fmt(r.x,3)+' s',bx+bw-70,by+24,THEME.ink,13); }
  else if(key==='inv'){ // a car brakes and leaves skid marks of length d = v² ÷ k; police read v back from d
    const s=260/Math.max(k,0.5), dl=(fin?1:clamp(ph*1.5,0,1))*Pp.b*s, x0=bx+40, ry=by+bh-70;
    c.fillStyle='#546e7a'; c.fillRect(bx,ry+14,bw,40); c.strokeStyle='#fff'; c.lineWidth=2; c.setLineDash([14,10]); c.beginPath(); c.moveTo(bx,ry+34); c.lineTo(bx+bw,ry+34); c.stroke(); c.setLineDash([]);
    c.strokeStyle='#212121'; c.lineWidth=4; c.beginPath(); c.moveTo(x0,ry+22); c.lineTo(x0+dl,ry+22); c.moveTo(x0,ry+46); c.lineTo(x0+dl,ry+46); c.stroke();
    c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.save(); c.translate(x0+dl+18,ry+30); c.scale(-1,1); c.fillText('🚗',0,0); c.restore();
    label(c,'d = '+fmt(Pp.b,3)+' m',bx+bw/2,by+60,THEME.gold,14); label(c,'v = √('+fmt(k)+'d) = '+fmt(r.x,3)+' m/s',bx+bw/2,by+30,THEME.good,13); }
  else { const s=280/Math.max(R.f(k,r.hi),1), cx=bx+20+R.f(k,fin?r.x:Math.min(r.x,r.hi*ph))*s, cy=by+bh-60;
    c.fillStyle='#546e7a'; c.fillRect(bx,cy+18,bw,26); c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🚗',cx,cy);
    arrow(c,cx,cy-30,cx+clamp(r.d,-40,40)*2,cy-30,THEME.vel,'',3); arrow(c,cx,cy-52,cx+clamp(r.d2,-40,40)*3,cy-52,THEME.force,'',3);
    label(c,'v = '+fmt(r.d,3),bx+70,by+24,THEME.vel,13); label(c,'a = '+fmt(r.d2,3),bx+bw-70,by+24,THEME.force,13); }
  c.restore();
  c.save(); c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LOOK[key],bx+bw-26,by+bh-26+(fin?0:3*Math.sin(t*2))); c.restore();
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex); const a7=pick([1,2,3]), fa=a7**3+a7, d7=3*a7*a7+1; const X=[{q:tx('qinv',{b:fa}),steps:[tx('sinv1',{a:a7,b:fa}),`f′(x) = 3x² + 1 ⇒ f′(${a7}) = ${d7}`,`(f⁻¹)′(${fa}) = 1 ÷ f′(${a7}) = 1/${d7}`],ans:`1/${d7} ≈ ${fmt(1/d7,4)}`}]; return P0.concat(X); },
problems0(p,r,ex){ const key=r.key, st=this._steps(r);
  const cur={from:true,q:tx('q1.'+key,{k:fmt(key==='param'?3*r.k:r.k),x:fmt(r.x,3)}),steps:st.slice(1),ans:(key==='second'?'a = '+fmt(r.d2,3)+', v = ':key==='itrig'?'dθ/dx = ':'f′ = ')+fmt(r.d,4)+(key==='inv'?';  (f⁻¹)′ = '+fmt(1/r.d,4):'')};
  // one random problem for every rule; three of the other rules are picked
  const GEN={
    prod:()=>{ const a=rint(1,5), b=rint(1,6), c=rint(1,4), d=rint(1,9), x=rint(1,3), u=a*x+b, v=c*x*x+d, D=a*v+u*2*c*x;
      return {q:tx('q.prod',{f:`(${a}x + ${b})(${c}x² + ${d})`,x}),steps:[`u = ${a}x + ${b}, v = ${c}x² + ${d}; u′ = ${a}, v′ = ${2*c}x`,`y′ = u′v + uv′ = ${a} × ${v} + ${u} × ${2*c*x} = ${D}`],ans:`y′(${x}) = ${D}`}; },
    quot:()=>{ const a=rint(1,5), b=rint(1,6), c=rint(1,4), d=rint(1,5), x=rint(0,3), den=c*x+d, D=(a*d-b*c)/(den*den);
      return {q:tx('q.quot',{f:`(${a}x + ${b}) ÷ (${c}x + ${d})`,x}),steps:[`y′ = (u′v − uv′) ÷ v² = (${a}(${c}x + ${d}) − ${c}(${a}x + ${b})) ÷ (${c}x + ${d})²`,`= ${a*d-b*c} ÷ (${c}x + ${d})² → ${a*d-b*c} ÷ ${den*den} = ${fmt(D,4)}`],ans:`y′(${x}) = ${fmt(D,4)}`}; },
    chain:()=>{ const a=rint(1,4), b=rint(1,5), n=pick([2,3,4]), x=rint(0,2), in_=a*x+b, D=n*a*Math.pow(in_,n-1);
      return {q:tx('q.chain',{f:`(${a}x + ${b})${'⁰¹²³⁴⁵'[n]}`,x}),steps:[`u = ${a}x + ${b}, y = u${'⁰¹²³⁴⁵'[n]} ⇒ dy/du = ${n}u${n>2?'⁰¹²³⁴⁵'[n-1]:''}, du/dx = ${a}`,`dy/dx = ${n} × ${in_}${n>2?'⁰¹²³⁴⁵'[n-1]:''} × ${a} = ${D}`],ans:`dy/dx = ${D}`}; },
    impl:()=>{ const [a,b,c]=pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]), D=-a/b;
      return {q:tx('q.impl',{r:c*c,a,b}),steps:['2x + 2y · dy/dx = 0 ⇒ dy/dx = −x ÷ y',`dy/dx = −${a} ÷ ${b} = ${fmt(D,4)}`],ans:`dy/dx = −${a}/${b}`}; },
    itrig:()=>{ const [f,x,D,s]=pick([['sin⁻¹x','0.6',1.25,'1 ÷ √(1 − x²) = 1 ÷ 0.8'],['sin⁻¹x','0.8',1/0.6,'1 ÷ √(1 − x²) = 1 ÷ 0.6'],['cos⁻¹x','0.6',-1.25,'−1 ÷ √(1 − x²) = −1 ÷ 0.8'],
        ['tan⁻¹x','1',0.5,'1 ÷ (1 + x²) = 1 ÷ 2'],['tan⁻¹(2x)','1',0.4,'2 ÷ (1 + 4x²) = 2 ÷ 5'],['tan⁻¹(3x)','1',0.3,'3 ÷ (1 + 9x²) = 3 ÷ 10']]);
      return {q:tx('q.itrig',{f:'y = '+f,x}),steps:['d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²)',s],ans:`dy/dx = ${fmt(D,4)}`}; },
    logd:()=>{ const n=pick([1,2]), x=pick([1,2,3]), y=Math.pow(x,n*x), D=y*n*(Math.log(x)+1), f=n===1?'xˣ':'x²ˣ';
      return {q:tx('q.logd',{f:'y = '+f,x}),steps:[`ln y = ${n===1?'':n}x ln x`,`y′ ÷ y = ${n===1?'':n}(ln x + 1) ⇒ y′ = ${f} · ${n===1?'':n}(1 + ln x)`,`y′(${x}) = ${fmt(y)} × ${n===1?'':n+' × '}${fmt(1+Math.log(x),4)} = ${fmt(D,4)}`],ans:`y′(${x}) = ${fmt(D,4)}`}; },
    param:()=>{ const a=rint(1,4), b=rint(1,4), t=rint(1,3), D=3*b*t/(2*a);
      return {q:tx('q.param',{x:`${a}t²`,y:`${b}t³`,t}),steps:[`dx/dt = ${2*a}t, dy/dt = ${3*b}t²`,`dy/dx = ${3*b}t² ÷ ${2*a}t = ${fmt(3*b/(2*a),4)}t = ${fmt(D,4)}`],ans:`dy/dx = ${fmt(D,4)}`}; },
    inv:()=>{ const c=rint(1,4), a=rint(1,3), b=a*a*a+c*a, m=3*a*a+c;
      return {q:tx('q.inv',{f:`x³ + ${c}x`,b}),steps:[`f(${a}) = ${a*a*a} + ${c*a} = ${b} ⇒ f⁻¹(${b}) = ${a}`,`f′(x) = 3x² + ${c} ⇒ f′(${a}) = ${m}`,`(f⁻¹)′(${b}) = 1 ÷ ${m}`],ans:`1/${m} ≈ ${fmt(1/m,4)}`}; },
    second:()=>{ const a=rint(1,3), b=rint(-4,4), c=rint(1,9), x=rint(-2,3), D=6*a*x+2*b;
      return {q:tx('q.second',{f:`${a}x³ ${sgn(b)}x² + ${c}x`,x}),steps:[`y′ = ${3*a}x² ${sgn(2*b)}x + ${c}`,`y″ = ${6*a}x ${sgn(2*b)} ⇒ y″(${x}) = ${D}`],ans:`y″(${x}) = ${D}`}; } };
  const rest=RK.filter(q=>q!==key), out=[cur];
  for(let i=0;i<3;i++){ const q=pick(rest); rest.splice(rest.indexOf(q),1); out.push(GEN[q]()); }
  return out; },
pickEx(x){ const K=this.KW||{}, has=l=>(l||[]).some(w=>x.q.includes(w)), M={rinv:'ladder',rprod:'shop',rquot:'factory',rchain:'ripple',rimpl:'ladder',ritrig:'ladder',rlogd:'ripple',rparam:'ball',rsecond:'ball'};
  const g=Object.keys(M).find(k=>has(K[k])); return g?this.examples.find(e=>e.id===M[g]):null; },
// "product rule: price rises 2 a day, day 5" → rule, k = 2, x = 5; "ball kicked at 15 m/s" → k = 5 (the speed is 3k)
parse(q,nums,setP,x){ const K=x.KW||{}, raw=x.raw.toLowerCase();
  const rk=[['rinv',8],['rprod',0],['rquot',1],['rchain',2],['rimpl',3],['ritrig',4],['rlogd',5],['rparam',6],['rsecond',7]].find(([g])=>x.has(q,K[g]));
  const rule=rk?rk[1]:ruleOf(x.p||{});
  if(rk) setP('rule',RULES[rule],tx('r.'+RK[rule]));
  const free=nums.filter(n=>n.kind!=='used'&&n.kind!=='angle'&&n.v>0);
  let xn=null; for(const n of free){ const bef=raw.slice(Math.max(0,n.at-14),n.at); if(x.has(bef,K.xw)){ xn=n; break; } }
  const rest=free.filter(n=>n!==xn), kn=rest[0]||null;
  if(kn){ setP('k',kn.kind==='speed'&&rule===6?kn.v*kn.f/3:kn.v); kn.kind='used'; }
  if(!xn&&rest[1]) xn=rest[1];
  if(xn){ setP('x',xn.v); xn.kind='used'; } },
tests:[
  ["en","derivative of a product of two functions: shop price rising 2 a day, revenue on day 5","shop",{"rule":"(uv)′","k":2,"x":5}],
  ["en","derivative of a quotient: factory average cost per unit with k = 3, at x = 4","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["es","regla del cociente: costo medio por unidad en una fábrica, k = 3, en x = 4","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["hi","भागफल नियम: कारखाने में प्रति इकाई औसत लागत, k = 3, x = 4 पर","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["ta","வகுத்தல் விதி: தொழிற்சாலையில் ஓர் அலகின் சராசரி செலவு, k = 3, x = 4 இல்","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["en","product rule: shop price rising 2 rupees a day while sales fall, revenue rate on day 5","shop",{"rule":"(uv)′","k":2,"x":5}],
  ["en","quotient rule: average cost of a factory batch with k = 3, at x = 4","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["en","chain rule: ripple in a pond spreads at 3 cm/s, rate of change of area after 2 s","ripple",{"rule":"f(g(x))′","k":3,"x":2}],
  ["en","implicit differentiation: a 5 m ladder slides, foot 3 m from the wall","ladder",{"rule":"x² + y² = L²","k":5,"x":3}],
  ["en","derivative of tan inverse: angle of a 6 m hoarding seen from a distance of 8 m","ladder",{"rule":"(tan⁻¹)′","k":6,"x":8}],
  ["en","logarithmic differentiation of x^x at x = 2","ripple",{"rule":"ln y","x":2}],
  ["en","parametric differentiation: football kicked at 15 m/s at 45°, slope of the path after 0.5 s","ball",{"rule":"x(t), y(t)","k":5,"x":0.5}],
  ["en","second derivative: car with k = 4, acceleration at t = 3","ball",{"rule":"f″","k":4,"x":3}],
  ["es","regla del producto: el precio sube 2 rupias al día, ingresos el día 5","shop",{"rule":"(uv)′","k":2,"x":5}],
  ["es","regla de la cadena: una onda en el estanque crece a 3 cm/s, área después de 2 s","ripple",{"rule":"f(g(x))′","k":3,"x":2}],
  ["es","derivada implícita: escalera de 5 m que resbala, pie a 3 m de la pared","ladder",{"rule":"x² + y² = L²","k":5,"x":3}],
  ["es","derivada paramétrica: balón pateado a 15 m/s a 45°, pendiente después de 0.5 s","ball",{"rule":"x(t), y(t)","k":5,"x":0.5}],
  ["es","segunda derivada: coche con k = 4, aceleración en t = 3","ball",{"rule":"f″","k":4,"x":3}],
  ["hi","गुणनफल नियम: दुकान में दाम प्रतिदिन 2 बढ़ता है, दिन 5 को आय की दर","shop",{"rule":"(uv)′","k":2,"x":5}],
  ["hi","श्रृंखला नियम: तालाब की लहर 3 cm/s से फैलती है, 2 s बाद क्षेत्रफल की दर","ripple",{"rule":"f(g(x))′","k":3,"x":2}],
  ["hi","अस्पष्ट फलन का अवकलन: 5 m सीढ़ी, दीवार से पाद 3 m","ladder",{"rule":"x² + y² = L²","k":5,"x":3}],
  ["hi","द्वितीय कोटि का अवकलज: कार k = 4, त्वरण t = 3 पर","ball",{"rule":"f″","k":4,"x":3}],
  ["te","లబ్ధ నియమం: దుకాణంలో ధర రోజుకు 2 పెరుగుతుంది, 5వ రోజు ఆదాయ రేటు","shop",{"rule":"(uv)′","k":2,"x":5}],
  ["te","భాగఫల నియమం: సగటు ఖర్చు k = 3, x = 4 వద్ద","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["te","పరామితీయ అవకలనం: బంతిని 15 m/s తో 45° వద్ద తన్నారు, 0.5 s తర్వాత వాలు","ball",{"rule":"x(t), y(t)","k":5,"x":0.5}],
  ["te","సంవర్గమాన అవకలనం: xˣ, x = 2 వద్ద","ripple",{"rule":"ln y","x":2}],
  ["ta","சங்கிலி விதி: குளத்தில் அலை 3 cm/s வேகத்தில் பரவுகிறது, 2 s பிறகு பரப்பு மாறு வீதம்","ripple",{"rule":"f(g(x))′","k":3,"x":2}],
  ["ta","உட்படு வகையிடல்: 5 m ஏணி, சுவரிலிருந்து அடி 3 m","ladder",{"rule":"x² + y² = L²","k":5,"x":3}],
  ["ta","tan⁻¹ இன் வகைக்கெழு: 6 m விளம்பரப் பலகை, தூரம் 8 m","ladder",{"rule":"(tan⁻¹)′","k":6,"x":8}],
  ["ta","இரண்டாம் வரிசை வகைக்கெழு: கார் k = 4, முடுக்கம் t = 3 இல்","ball",{"rule":"f″","k":4,"x":3}],
  ["kn","ಗುಣಲಬ್ಧ ನಿಯಮ: ಅಂಗಡಿಯಲ್ಲಿ ಬೆಲೆ ದಿನಕ್ಕೆ 2 ಏರುತ್ತದೆ, 5ನೇ ದಿನ ಆದಾಯದ ದರ","shop",{"rule":"(uv)′","k":2,"x":5}],
  ["kn","ಭಾಗಲಬ್ಧ ನಿಯಮ: ಸರಾಸರಿ ವೆಚ್ಚ k = 3, x = 4 ನಲ್ಲಿ","factory",{"rule":"(u/v)′","k":3,"x":4}],
  ["kn","ಪ್ರಾಚಲ ಅವಕಲನ: ಚೆಂಡನ್ನು 15 m/s ನಲ್ಲಿ 45° ಕೋನದಲ್ಲಿ ಒದೆಯಲಾಯಿತು, 0.5 s ನಂತರ ಇಳಿಜಾರು","ball",{"rule":"x(t), y(t)","k":5,"x":0.5}],
  ["kn","ಲಘುಗಣಕೀಯ ಅವಕಲನ: xˣ, x = 2 ನಲ್ಲಿ","ripple",{"rule":"ln y","x":2}],
  ["en","derivative of the inverse function: skid length d = v²/k with k = 4, at x = 3","ladder",{"rule":"(f⁻¹)′","k":4,"x":3}],
  ["es","derivada de la función inversa con k = 6, en x = 2","ladder",{"rule":"(f⁻¹)′","k":6,"x":2}],
  ["hi","प्रतिलोम फलन का अवकलज, k = 5, x = 2 पर","ladder",{"rule":"(f⁻¹)′","k":5,"x":2}],
  ["te","విలోమ ప్రమేయ అవకలజం, k = 8, x = 4 వద్ద","ladder",{"rule":"(f⁻¹)′","k":8,"x":4}],
  ["ta","நேர்மாறுச் சார்பின் வகைக்கெழு, k = 4, x = 1 இல்","ladder",{"rule":"(f⁻¹)′","k":4,"x":1}],
  ["kn","ವಿಲೋಮ ಫಲನದ ಅವಕಲಜ, k = 6, x = 3 ರಲ್ಲಿ","ladder",{"rule":"(f⁻¹)′","k":6,"x":3}]
],
i18n:{
 en:{
  "sw.st_prod":"A shop's takings = price × number sold. On day {x}, the price is {u} and {vv} items sell. The price rises by {k} a day while sales drop by 4 a day.","sw.st_quot":"A factory's average cost per item = total cost ÷ items made. Making {x} items, the average is {y}.","sw.st_chain":"A ripple spreads in a pond: its radius grows {k} cm each second. After {x} s the radius is {gg} cm.","sw.st_impl":"A {k} m ladder leans on a wall. Its foot is {x} m from the wall and its top is {y} m high.","sw.st_itrig":"You look at a {k} m tall sign from {x} m away. The angle up to its top is {deg}°.","sw.st_logd":"The rule y = x to the power x has x in two places. At x = {x}, y = {y}.","sw.st_param":"A football is kicked at {s3} m/s at 45°. After {x} s its height is {y} m.","sw.st_second":"A car's distance is s = {k}t² − t³ ÷ 3. We look at t = {x} s.","sw.st_inv":"A car going {x} m/s brakes and skids {b} m. Police work backwards from the skid to the speed.","sw.clamp":"(The slider was kept inside the allowed range.)","sw.idea_prod":"When two changing things are <b>multiplied</b>, use the <b>product rule</b>: (change of first) × second + first × (change of second).","sw.idea_quot":"For one changing thing <b>divided</b> by another, use the <b>quotient rule</b>: (top′ × bottom − top × bottom′) ÷ bottom².","sw.idea_chain":"One change drives another (time → radius → area). The <b>chain rule</b> multiplies the rates: area per cm × cm per second.","sw.idea_impl":"The ladder's length never changes: x² + y² = {k2}. Changing both sides of that gives the slope −x ÷ y.","sw.idea_itrig":"The angle is tan⁻¹(height ÷ distance). Its rate of change uses the inverse-tangent rule.","sw.idea_logd":"Take logs first: ln y = x × ln x. Then the slope is y × (1 + ln x).","sw.idea_param":"Both across (x) and up (y) depend on time. Slope of the path = (up speed) ÷ (across speed).","sw.idea_second":"The first derivative gives speed; doing it again (the <b>second derivative</b>) gives acceleration.","sw.idea_inv":"Skid = speed² ÷ {k}. The backwards rule (inverse) has the slope 1 ÷ (slope of the forwards rule).","sw.prodUp":"{k} × {vv} + {u} × (−4) = <b>{D}</b> per day. Takings are going up.","sw.prodDown":"{k} × {vv} + {u} × (−4) = <b>{D}</b> per day. Takings are going down.","sw.prodFlat":"{k} × {vv} + {u} × (−4) = <b>{D}</b> per day. Takings are steady right now.","sw.quotDown":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. Making more lowers the average cost.","sw.quotUp":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. Making more now raises the average cost.","sw.quotFlat":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. This is the cheapest point.","sw.c_chain":"2 × π × {gg} × {k} = <b>{D} cm² per second</b>: the area grows faster and faster.","sw.c_impl":"−{x} ÷ {y} = <b>{D}</b>: as the foot slides out, the top slides down.","sw.c_itrig":"−{k} ÷ ({x}² + {k}²) = <b>{D}</b> radians per metre: stepping back makes the angle smaller.","sw.c_logd":"{y4} × (1 + {ln}) = <b>{D}</b>.","sw.paramUp":"{dy} ÷ {dx} = <b>{D}</b>. The ball is still rising.","sw.paramDown":"{dy} ÷ {dx} = <b>{D}</b>. The ball is coming down.","sw.paramFlat":"{dy} ÷ {dx} = <b>{D}</b>. The ball is at its highest point.","sw.c_second":"Speed = {k22} × {x} − {x}² = <b>{d1} m/s</b>; acceleration = {k22} − 2 × {x} = <b>{d2} m/s²</b>.","sw.c_inv":"Forwards slope = 2 × {x} ÷ {k} = {D}; backwards slope = 1 ÷ {D} = <b>{inv}</b>.","sw.try":"Try it: move the x slider and watch the slope number on the graph change.",
  "r.inv":"derivative of an inverse function","k.inv":"road grip k","x.inv":"speed a = v (m/s)","f.inv":"skid length b = v² ÷ k (m)","d.inv":"f′(a) = 2a ÷ k","t1.inv":"A car at v = {x} m/s brakes and skids d = v² ÷ {k} = {b} m. Police use the inverse, v = √({k}d), to read the speed back from the skid length.","t2.inv":"f and f⁻¹ are mirror images in y = x: the point (a, b) on f matches (b, a) on f⁻¹. The mirror swaps rise and run, so the slopes flip: f′(a) = {d} and (f⁻¹)′(b) = 1 ÷ {d} = {i}.","t3.inv":"Ask: what happens to (f⁻¹)′ where f′ = 0? (The tangent to f is flat, so the mirror tangent is vertical: no derivative there, like √x at 0.)","q1.inv":"On the board: skid length d = v² ÷ {k}. At v = {x} m/s find d and dd/dv, then the slope of the inverse v = √({k}d) at that d.","q.inv":"f(x) = {f}. Find the derivative of f⁻¹ at x = {b}.",
  "tinv":"Inverse functions: the graph of f⁻¹ is the reflection of f in y = x, so slopes flip: (f⁻¹)′(b) = 1 ÷ f′(a) where b = f(a). For example, (sin⁻¹ x)′ = 1 ÷ √(1 − x²) and (ln x)′ = 1 ÷ x come from this rule.","qinv":"f(x) = x³ + x. Find the derivative of f⁻¹ at x = {b}.","sinv1":"f({a}) = {b}, so f⁻¹({b}) = {a}.",
  "ex.factory":"🏭 Factory: average cost per unit",
  "name":"Differentiation Rules: Product, Quotient, Chain, Implicit, Parametric & Second Derivative",
  "fsub":"product: (uv)′ = u′v + uv′ · quotient: (u/v)′ = (u′v − uv′) ÷ v² · chain: dy/dx = dy/du · du/dx",
  "idea":"Big functions are built from small ones by multiplying, dividing and nesting. Each way of building has its own rule, so we can differentiate anything step by step and check it against the slope of the tangent.",
  "p.rule":"rule","p.k":"k: the number in the formula","p.x":"x (or t): the point",
  "ex.shop":"🏪 Shop revenue: price × sales","ex.ripple":"💧 Ripple spreading in a pond","ex.ladder":"🪜 Ladder sliding down a wall","ex.ball":"⚽ Path of a kicked football",
  "r.prod":"product rule","r.quot":"quotient rule","r.chain":"chain rule","r.impl":"implicit differentiation","r.itrig":"inverse-trig derivative","r.logd":"logarithmic differentiation","r.param":"parametric form","r.second":"second derivative",
  "k.prod":"price rise per day k","k.quot":"cost factor k","k.chain":"ripple speed k (cm/s)","k.impl":"ladder length L (m)","k.itrig":"hoarding height h (m)","k.logd":"k","k.param":"kick speed u = 3k (m/s)","k.second":"k in s = kt² − t³/3",
  "x.prod":"day t","x.quot":"items x (hundreds)","x.chain":"time t (s)","x.impl":"foot distance x (m)","x.itrig":"distance x (m)","x.logd":"x","x.param":"time t (s)","x.second":"time t (s)",
  "f.prod":"revenue R = u · v","f.quot":"average cost C","f.chain":"area A (cm²)","f.impl":"top height y (m)","f.itrig":"angle θ","f.logd":"y = xˣ","f.param":"ball height y (m)","f.second":"distance s (m)",
  "d.prod":"R′ = u′v + uv′","d.quot":"C′ = (u′v − uv′) ÷ v²","d.chain":"dA/dt = dA/dr · dr/dt","d.impl":"dy/dx = −x ÷ y","d.itrig":"dθ/dx (rad per m)","d.logd":"y′ = xˣ(1 + ln x)","d.param":"dy/dx = (dy/dt) ÷ (dx/dt)","d.second":"v = ds/dt",
  "v.num":"slope check (f(x + h) − f(x − h)) ÷ 2h","v.clamp":"kept inside the domain",
  "t1.prod":"Revenue = price × sales. On day {x} the price is {u} and {v} items sell. Both change, so R′ = u′v + uv′ = {d} rupees per day.",
  "t2.prod":"Why two terms? Picture the rectangle u × v: when u grows it adds a strip u′v, and when v changes it adds a strip uv′. The tiny corner u′v′ is too small to count.",
  "t3.prod":"Ask: the price goes up but sales go down. On which day does the revenue stop rising? (Where R′ = 0.)",
  "t1.quot":"Average cost C = (100 + {k}x²) ÷ x. At x = {x}, C = {y} and C′ = {d}: the quotient rule (u′v − uv′) ÷ v².",
  "t2.quot":"Mind the order and the minus sign: u′v comes first, then − uv′, and divide by v². Swapping them changes the sign of the answer.",
  "t3.quot":"Ask: where is C′ = 0? There the average cost is the lowest: the best batch size for the factory.",
  "t1.chain":"The radius grows at {k} cm/s, so after {x} s r = {g} cm. Area A = πr² changes at dA/dt = 2πr × {k} = {d} cm² per second.",
  "t2.chain":"Chain rule: a function inside a function. Differentiate the outside (dA/dr = 2πr), keep the inside, then multiply by the inside's rate (dr/dt = {k}).",
  "t3.chain":"Ask: the ripple spreads at a steady speed. Why does its area grow faster and faster?",
  "t1.impl":"x² + y² = L² holds all the time, with L = {k} m. With the foot at {x} m the top is at y = {y} m, and dy/dx = −x ÷ y = {d}.",
  "t2.impl":"Implicit differentiation: differentiate both sides with respect to x, treating y as a function of x: 2x + 2y · dy/dx = 0. No need to solve for y first.",
  "t3.impl":"Ask: as the foot slides out, why does the top fall faster and faster? What happens to −x ÷ y when y is small?",
  "t1.itrig":"A {k} m hoarding seen from {x} m: θ = tan⁻¹({k} ÷ x) = {y}°. Walking back changes θ at dθ/dx = {d} radians per metre.",
  "t2.itrig":"Inverse-trig derivatives: d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²). With u = {k} ÷ x the chain rule gives −{k} ÷ (x² + {k}²).",
  "t3.itrig":"Ask: why does the angle change fastest when you stand close? Where would a photographer stand to see the most?",
  "t1.logd":"y = xˣ has x in the base and in the power, so neither the power rule nor the eˣ rule fits. At x = {x}: y = {y} and y′ = {d}.",
  "t2.logd":"Logarithmic differentiation: take ln of both sides, ln y = x ln x, then differentiate: y′ ÷ y = ln x + 1, so y′ = xˣ(1 + ln x). It also tames long products and quotients.",
  "t3.logd":"Ask: where is the slope of xˣ zero? (1 + ln x = 0 gives x = 1 ÷ e ≈ 0.368: the lowest point.)",
  "t1.param":"The ball's x and y both depend on time t: kicked at {k} m/s at 45°. At t = {x} s the height is {y} m and the path has slope dy/dx = {d}.",
  "t2.param":"Parametric form: dy/dx = (dy/dt) ÷ (dx/dt). We never need y as a formula in x: divide the two speeds.",
  "t3.param":"Ask: where is dy/dx = 0 on the path? (At the top: dy/dt = 0.) Is the slope positive or negative on the way down?",
  "t1.second":"s = {k}t² − t³/3. At t = {x} s the speed is v = ds/dt = {d} m/s and the acceleration is a = d²s/dt² = {a} m/s².",
  "t2.second":"The second derivative is the derivative of the derivative: how fast the slope itself changes. f″ > 0 means the graph bends up (∪), f″ < 0 down (∩).",
  "t3.second":"Ask: the car still moves forward when a < 0. What is happening to its speed? Where does it stop?",
  "t4":"Check on the graph: the tangent at the red point has slope {d}, and the slope from two nearby points is {n}. The curve is going {sg} here.",
  "c.up":"up","c.down":"down",
  "q1.prod":"On the board: R(t) = (10 + {k}t)(60 − 4t). Use the product rule to find R′ on day t = {x}.",
  "q1.quot":"On the board: C(x) = (100 + {k}x²) ÷ x. Use the quotient rule to find C′ at x = {x}.",
  "q1.chain":"On the board: a ripple's radius is r = {k}t cm. Find dA/dt at t = {x} s, where A = πr².",
  "q1.impl":"On the board: a ladder of length {k} m with x² + y² = {k}². Find dy/dx when the foot is {x} m from the wall.",
  "q1.itrig":"On the board: θ = tan⁻¹({k} ÷ x). Find dθ/dx at x = {x} m.",
  "q1.logd":"On the board: find dy/dx for y = xˣ at x = {x} by logarithmic differentiation.",
  "q1.param":"On the board: a ball kicked at {k} m/s at 45° (g = 9.8 m/s²). Find dy/dx of its path at t = {x} s.",
  "q1.second":"On the board: s = {k}t² − t³/3. Find the speed and the acceleration at t = {x} s.",
  "q.prod":"Use the product rule: find dy/dx for y = {f} at x = {x}.",
  "q.quot":"Use the quotient rule: find dy/dx for y = {f} at x = {x}.",
  "q.chain":"Use the chain rule: find dy/dx for y = {f} at x = {x}.",
  "q.impl":"x² + y² = {r}. Find dy/dx at the point ({a}, {b}) by implicit differentiation.",
  "q.itrig":"Find dy/dx for {f} at x = {x}.",
  "q.logd":"Use logarithmic differentiation: find dy/dx for {f} at x = {x}.",
  "q.param":"x = {x}, y = {y}. Find dy/dx at t = {t}.",
  "q.second":"y = {f}. Find d²y/dx² at x = {x}."
 },
 es:{
  "sw.st_prod":"Los ingresos de una tienda = precio × número de ventas. El día {x}, el precio es {u} y se venden {vv} artículos. El precio sube {k} al día mientras las ventas bajan 4 al día.","sw.st_quot":"El costo medio por artículo de una fábrica = costo total ÷ artículos fabricados. Fabricando {x} artículos, la media es {y}.","sw.st_chain":"Una onda se extiende en un estanque: su radio crece {k} cm cada segundo. Tras {x} s el radio es {gg} cm.","sw.st_impl":"Una escalera de {k} m se apoya en una pared. Su pie está a {x} m de la pared y su extremo superior a {y} m de altura.","sw.st_itrig":"Miras un cartel de {k} m de alto desde {x} m de distancia. El ángulo hasta su parte de arriba es {deg}°.","sw.st_logd":"La regla y = x elevado a x tiene x en dos sitios. En x = {x}, y = {y}.","sw.st_param":"Se patea un balón a {s3} m/s con 45°. Tras {x} s su altura es {y} m.","sw.st_second":"La distancia de un coche es s = {k}t² − t³ ÷ 3. Miramos t = {x} s.","sw.st_inv":"Un coche que va a {x} m/s frena y derrapa {b} m. La policía calcula hacia atrás la rapidez a partir del derrape.","sw.clamp":"(El control se ha mantenido dentro del rango permitido.)","sw.idea_prod":"Cuando se <b>multiplican</b> dos cosas que cambian, usa la <b>regla del producto</b>: (cambio de la primera) × segunda + primera × (cambio de la segunda).","sw.idea_quot":"Para una cosa que cambia <b>dividida</b> entre otra, usa la <b>regla del cociente</b>: (arriba′ × abajo − arriba × abajo′) ÷ abajo².","sw.idea_chain":"Un cambio provoca otro (tiempo → radio → área). La <b>regla de la cadena</b> multiplica los ritmos: área por cm × cm por segundo.","sw.idea_impl":"La longitud de la escalera nunca cambia: x² + y² = {k2}. Derivar los dos lados da la pendiente −x ÷ y.","sw.idea_itrig":"El ángulo es tan⁻¹(altura ÷ distancia). Su ritmo de cambio usa la regla de la tangente inversa.","sw.idea_logd":"Primero toma logaritmos: ln y = x × ln x. Entonces la pendiente es y × (1 + ln x).","sw.idea_param":"Tanto el avance (x) como la altura (y) dependen del tiempo. Pendiente del camino = (rapidez hacia arriba) ÷ (rapidez hacia delante).","sw.idea_second":"La primera derivada da la rapidez; derivar otra vez (la <b>segunda derivada</b>) da la aceleración.","sw.idea_inv":"Derrape = rapidez² ÷ {k}. La regla hacia atrás (inversa) tiene pendiente 1 ÷ (pendiente de la regla hacia delante).","sw.prodUp":"{k} × {vv} + {u} × (−4) = <b>{D}</b> al día. Los ingresos están subiendo.","sw.prodDown":"{k} × {vv} + {u} × (−4) = <b>{D}</b> al día. Los ingresos están bajando.","sw.prodFlat":"{k} × {vv} + {u} × (−4) = <b>{D}</b> al día. Ahora mismo los ingresos se mantienen.","sw.quotDown":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. Fabricar más baja el costo medio.","sw.quotUp":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. Fabricar más ahora sube el costo medio.","sw.quotFlat":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. Este es el punto más barato.","sw.c_chain":"2 × π × {gg} × {k} = <b>{D} cm² por segundo</b>: el área crece cada vez más rápido.","sw.c_impl":"−{x} ÷ {y} = <b>{D}</b>: cuando el pie se desliza hacia fuera, el extremo de arriba baja.","sw.c_itrig":"−{k} ÷ ({x}² + {k}²) = <b>{D}</b> radianes por metro: al alejarte, el ángulo se hace más pequeño.","sw.c_logd":"{y4} × (1 + {ln}) = <b>{D}</b>.","sw.paramUp":"{dy} ÷ {dx} = <b>{D}</b>. El balón todavía sube.","sw.paramDown":"{dy} ÷ {dx} = <b>{D}</b>. El balón está bajando.","sw.paramFlat":"{dy} ÷ {dx} = <b>{D}</b>. El balón está en su punto más alto.","sw.c_second":"Rapidez = {k22} × {x} − {x}² = <b>{d1} m/s</b>; aceleración = {k22} − 2 × {x} = <b>{d2} m/s²</b>.","sw.c_inv":"Pendiente hacia delante = 2 × {x} ÷ {k} = {D}; pendiente hacia atrás = 1 ÷ {D} = <b>{inv}</b>.","sw.try":"Pruébalo: mueve el control de x y mira cómo cambia el número de la pendiente en la gráfica.",
  "r.inv":"derivada de una función inversa","k.inv":"agarre de la carretera k","x.inv":"rapidez a = v (m/s)","f.inv":"huella de frenado b = v² ÷ k (m)","d.inv":"f′(a) = 2a ÷ k","t1.inv":"Un coche a v = {x} m/s frena y derrapa d = v² ÷ {k} = {b} m. La policía usa la inversa, v = √({k}d), para leer la rapidez a partir de la huella de frenado.","t2.inv":"f y f⁻¹ son imágenes en espejo respecto de y = x: el punto (a, b) de f corresponde a (b, a) de f⁻¹. El espejo intercambia subida y avance, así que las pendientes se invierten: f′(a) = {d} y (f⁻¹)′(b) = 1 ÷ {d} = {i}.","t3.inv":"Pregunta: ¿qué le pasa a (f⁻¹)′ donde f′ = 0? (La tangente a f es horizontal, así que la tangente reflejada es vertical: no hay derivada, como √x en 0.)","q1.inv":"En la pizarra: huella de frenado d = v² ÷ {k}. Con v = {x} m/s halla d y dd/dv, y luego la pendiente de la inversa v = √({k}d) en ese d.","q.inv":"f(x) = {f}. Halla la derivada de f⁻¹ en x = {b}.",
  "tinv":"Funciones inversas: la gráfica de f⁻¹ es el reflejo de f en y = x, así que las pendientes se invierten: (f⁻¹)′(b) = 1 ÷ f′(a) con b = f(a). Por ejemplo, (sin⁻¹ x)′ = 1 ÷ √(1 − x²) y (ln x)′ = 1 ÷ x salen de esta regla.","qinv":"f(x) = x³ + x. Halla la derivada de f⁻¹ en x = {b}.","sinv1":"f({a}) = {b}, así que f⁻¹({b}) = {a}.",
  "ex.factory":"🏭 Fábrica: costo medio por unidad",
  "name":"Reglas de derivación: producto, cociente, cadena, implícita, paramétrica y segunda derivada",
  "fsub":"producto: (uv)′ = u′v + uv′ · cociente: (u/v)′ = (u′v − uv′) ÷ v² · cadena: dy/dx = dy/du · du/dx",
  "idea":"Las funciones grandes se forman con otras pequeñas multiplicando, dividiendo y anidando. Cada forma tiene su regla, así que podemos derivar cualquier cosa paso a paso y comprobarlo con la pendiente de la tangente.",
  "p.rule":"regla",
  "p.k":"k: el número de la fórmula",
  "p.x":"x (o t): el punto",
  "ex.shop":"🏪 Ingresos de una tienda: precio × ventas",
  "ex.ripple":"💧 Onda que se extiende en un estanque",
  "ex.ladder":"🪜 Escalera que resbala por la pared",
  "ex.ball":"⚽ Trayectoria de un balón pateado",
  "r.prod":"regla del producto",
  "r.quot":"regla del cociente",
  "r.chain":"regla de la cadena",
  "r.impl":"derivación implícita",
  "r.itrig":"derivada de trigonométricas inversas",
  "r.logd":"derivación logarítmica",
  "r.param":"forma paramétrica",
  "r.second":"segunda derivada",
  "k.prod":"subida del precio por día k",
  "k.quot":"factor de coste k",
  "k.chain":"rapidez de la onda k (cm/s)",
  "k.impl":"longitud de la escalera L (m)",
  "k.itrig":"altura del cartel h (m)",
  "k.logd":"k",
  "k.param":"rapidez del tiro u = 3k (m/s)",
  "k.second":"k en s = kt² − t³/3",
  "x.prod":"día t",
  "x.quot":"artículos x (cientos)",
  "x.chain":"tiempo t (s)",
  "x.impl":"distancia del pie x (m)",
  "x.itrig":"distancia x (m)",
  "x.logd":"x",
  "x.param":"tiempo t (s)",
  "x.second":"tiempo t (s)",
  "f.prod":"ingresos R = u · v",
  "f.quot":"coste medio C",
  "f.chain":"área A (cm²)",
  "f.impl":"altura de la punta y (m)",
  "f.itrig":"ángulo θ",
  "f.logd":"y = xˣ",
  "f.param":"altura del balón y (m)",
  "f.second":"distancia s (m)",
  "d.prod":"R′ = u′v + uv′",
  "d.quot":"C′ = (u′v − uv′) ÷ v²",
  "d.chain":"dA/dt = dA/dr · dr/dt",
  "d.impl":"dy/dx = −x ÷ y",
  "d.itrig":"dθ/dx (rad por m)",
  "d.logd":"y′ = xˣ(1 + ln x)",
  "d.param":"dy/dx = (dy/dt) ÷ (dx/dt)",
  "d.second":"v = ds/dt",
  "v.num":"comprobación (f(x + h) − f(x − h)) ÷ 2h",
  "v.clamp":"dentro del dominio",
  "t1.prod":"Ingresos = precio × ventas. El día {x} el precio es {u} y se venden {v} artículos. Ambos cambian, así que R′ = u′v + uv′ = {d} rupias por día.",
  "t2.prod":"¿Por qué dos términos? Piensa en el rectángulo u × v: si u crece añade una franja u′v, y si v cambia añade una franja uv′. La esquinita u′v′ es demasiado pequeña.",
  "t3.prod":"Pregunta: el precio sube pero las ventas bajan. ¿Qué día dejan de crecer los ingresos? (Donde R′ = 0.)",
  "t1.quot":"Coste medio C = (100 + {k}x²) ÷ x. En x = {x}, C = {y} y C′ = {d}: la regla del cociente (u′v − uv′) ÷ v².",
  "t2.quot":"Cuida el orden y el signo menos: primero u′v, luego − uv′, y divide entre v². Si los intercambias, cambia el signo.",
  "t3.quot":"Pregunta: ¿dónde C′ = 0? Ahí el coste medio es mínimo: el mejor tamaño de lote para la fábrica.",
  "t1.chain":"El radio crece {k} cm/s, así que tras {x} s r = {g} cm. El área A = πr² cambia a dA/dt = 2πr × {k} = {d} cm² por segundo.",
  "t2.chain":"Regla de la cadena: una función dentro de otra. Deriva la de fuera (dA/dr = 2πr), deja la de dentro y multiplica por su ritmo (dr/dt = {k}).",
  "t3.chain":"Pregunta: la onda avanza con rapidez constante. ¿Por qué su área crece cada vez más rápido?",
  "t1.impl":"x² + y² = L² se cumple siempre, con L = {k} m. Con el pie a {x} m la punta está a y = {y} m, y dy/dx = −x ÷ y = {d}.",
  "t2.impl":"Derivación implícita: deriva ambos lados respecto de x, tratando y como función de x: 2x + 2y · dy/dx = 0. No hace falta despejar y.",
  "t3.impl":"Pregunta: al alejarse el pie, ¿por qué la punta cae cada vez más rápido? ¿Qué le pasa a −x ÷ y cuando y es pequeño?",
  "t1.itrig":"Un cartel de {k} m visto desde {x} m: θ = tan⁻¹({k} ÷ x) = {y}°. Al retroceder, θ cambia a dθ/dx = {d} radianes por metro.",
  "t2.itrig":"Derivadas inversas: d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²). Con u = {k} ÷ x la regla de la cadena da −{k} ÷ (x² + {k}²).",
  "t3.itrig":"Pregunta: ¿por qué el ángulo cambia más rápido cuando estás cerca? ¿Dónde se pondría un fotógrafo?",
  "t1.logd":"y = xˣ tiene x en la base y en el exponente, así que no sirve la regla de la potencia ni la de eˣ. En x = {x}: y = {y} e y′ = {d}.",
  "t2.logd":"Derivación logarítmica: toma ln en ambos lados, ln y = x ln x, y deriva: y′ ÷ y = ln x + 1, así que y′ = xˣ(1 + ln x). También simplifica productos y cocientes largos.",
  "t3.logd":"Pregunta: ¿dónde es cero la pendiente de xˣ? (1 + ln x = 0 da x = 1 ÷ e ≈ 0.368: el punto más bajo.)",
  "t1.param":"La x y la y del balón dependen del tiempo t: pateado a {k} m/s a 45°. En t = {x} s la altura es {y} m y la trayectoria tiene pendiente dy/dx = {d}.",
  "t2.param":"Forma paramétrica: dy/dx = (dy/dt) ÷ (dx/dt). No necesitamos y como fórmula de x: divide las dos rapideces.",
  "t3.param":"Pregunta: ¿dónde es dy/dx = 0 en la trayectoria? (Arriba: dy/dt = 0.) ¿La pendiente es positiva o negativa al bajar?",
  "t1.second":"s = {k}t² − t³/3. En t = {x} s la rapidez es v = ds/dt = {d} m/s y la aceleración a = d²s/dt² = {a} m/s².",
  "t2.second":"La segunda derivada es la derivada de la derivada: lo rápido que cambia la propia pendiente. f″ > 0: la gráfica se dobla hacia arriba (∪); f″ < 0: hacia abajo (∩).",
  "t3.second":"Pregunta: el coche sigue avanzando cuando a < 0. ¿Qué le pasa a su rapidez? ¿Dónde se detiene?",
  "t4":"Compruébalo en la gráfica: la tangente en el punto rojo tiene pendiente {d}, y la pendiente con dos puntos cercanos es {n}. Aquí la curva va hacia {sg}.",
  "c.up":"arriba",
  "c.down":"abajo",
  "q1.prod":"En la pizarra: R(t) = (10 + {k}t)(60 − 4t). Usa la regla del producto para hallar R′ el día t = {x}.",
  "q1.quot":"En la pizarra: C(x) = (100 + {k}x²) ÷ x. Usa la regla del cociente para hallar C′ en x = {x}.",
  "q1.chain":"En la pizarra: el radio de una onda es r = {k}t cm. Halla dA/dt en t = {x} s, con A = πr².",
  "q1.impl":"En la pizarra: una escalera de {k} m con x² + y² = {k}². Halla dy/dx cuando el pie está a {x} m de la pared.",
  "q1.itrig":"En la pizarra: θ = tan⁻¹({k} ÷ x). Halla dθ/dx en x = {x} m.",
  "q1.logd":"En la pizarra: halla dy/dx para y = xˣ en x = {x} por derivación logarítmica.",
  "q1.param":"En la pizarra: un balón pateado a {k} m/s a 45° (g = 9.8 m/s²). Halla dy/dx de su trayectoria en t = {x} s.",
  "q1.second":"En la pizarra: s = {k}t² − t³/3. Halla la rapidez y la aceleración en t = {x} s.",
  "q.prod":"Usa la regla del producto: halla dy/dx para y = {f} en x = {x}.",
  "q.quot":"Usa la regla del cociente: halla dy/dx para y = {f} en x = {x}.",
  "q.chain":"Usa la regla de la cadena: halla dy/dx para y = {f} en x = {x}.",
  "q.impl":"x² + y² = {r}. Halla dy/dx en el punto ({a}, {b}) por derivación implícita.",
  "q.itrig":"Halla dy/dx para {f} en x = {x}.",
  "q.logd":"Usa derivación logarítmica: halla dy/dx para {f} en x = {x}.",
  "q.param":"x = {x}, y = {y}. Halla dy/dx en t = {t}.",
  "q.second":"y = {f}. Halla d²y/dx² en x = {x}."
 },
 hi:{
  "sw.st_prod":"दुकान की कमाई = दाम × बिकी चीज़ों की संख्या। दिन {x} पर दाम {u} है और {vv} चीज़ें बिकती हैं। दाम हर दिन {k} बढ़ता है जबकि बिक्री हर दिन 4 घटती है।","sw.st_quot":"कारखाने की प्रति वस्तु औसत लागत = कुल लागत ÷ बनी वस्तुएँ। {x} वस्तुएँ बनाने पर औसत {y} है।","sw.st_chain":"तालाब में एक लहर फैलती है: उसकी त्रिज्या हर सेकंड {k} cm बढ़ती है। {x} s बाद त्रिज्या {gg} cm है।","sw.st_impl":"{k} m की एक सीढ़ी दीवार से टिकी है। उसका निचला सिरा दीवार से {x} m दूर है और ऊपरी सिरा {y} m ऊँचा है।","sw.st_itrig":"आप {k} m ऊँचे बोर्ड को {x} m दूर से देखते हैं। उसके ऊपरी सिरे तक का कोण {deg}° है।","sw.st_logd":"नियम y = x की घात x में x दो जगह है। x = {x} पर y = {y}।","sw.st_param":"एक फ़ुटबॉल {s3} m/s से 45° पर किक की जाती है। {x} s बाद उसकी ऊँचाई {y} m है।","sw.st_second":"एक कार की दूरी s = {k}t² − t³ ÷ 3 है। हम t = {x} s देखते हैं।","sw.st_inv":"{x} m/s से चलती एक कार ब्रेक लगाती है और {b} m फिसलती है। पुलिस फिसलन से उलटा हिसाब लगाकर चाल निकालती है।","sw.clamp":"(स्लाइडर को अनुमत सीमा के अंदर रखा गया।)","sw.idea_prod":"जब दो बदलती चीज़ें <b>गुणा</b> होती हैं, तो <b>गुणनफल नियम</b> लगाइए: (पहली का बदलाव) × दूसरी + पहली × (दूसरी का बदलाव)।","sw.idea_quot":"जब एक बदलती चीज़ को दूसरी से <b>भाग</b> दिया जाए, तो <b>भागफल नियम</b> लगाइए: (ऊपर′ × नीचे − ऊपर × नीचे′) ÷ नीचे²।","sw.idea_chain":"एक बदलाव दूसरे को चलाता है (समय → त्रिज्या → क्षेत्रफल)। <b>श्रृंखला नियम</b> दरों को गुणा करता है: प्रति cm क्षेत्रफल × प्रति सेकंड cm।","sw.idea_impl":"सीढ़ी की लंबाई कभी नहीं बदलती: x² + y² = {k2}। इसके दोनों पक्षों का अवकलन करने पर ढाल −x ÷ y मिलता है।","sw.idea_itrig":"कोण tan⁻¹(ऊँचाई ÷ दूरी) है। उसकी बदलाव की दर व्युत्क्रम-स्पर्शज्या नियम से निकलती है।","sw.idea_logd":"पहले लघुगणक लीजिए: ln y = x × ln x। फिर ढाल y × (1 + ln x) है।","sw.idea_param":"आगे (x) और ऊपर (y) दोनों समय पर निर्भर हैं। रास्ते का ढाल = (ऊपर की चाल) ÷ (आगे की चाल)।","sw.idea_second":"पहला अवकलज चाल देता है; फिर से करने पर (<b>द्वितीय अवकलज</b>) त्वरण मिलता है।","sw.idea_inv":"फिसलन = चाल² ÷ {k}। उलटे नियम (व्युत्क्रम) का ढाल 1 ÷ (सीधे नियम का ढाल) है।","sw.prodUp":"{k} × {vv} + {u} × (−4) = <b>{D}</b> प्रति दिन। कमाई बढ़ रही है।","sw.prodDown":"{k} × {vv} + {u} × (−4) = <b>{D}</b> प्रति दिन। कमाई घट रही है।","sw.prodFlat":"{k} × {vv} + {u} × (−4) = <b>{D}</b> प्रति दिन। अभी कमाई स्थिर है।","sw.quotDown":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>। ज़्यादा बनाने से औसत लागत घटती है।","sw.quotUp":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>। अब ज़्यादा बनाने से औसत लागत बढ़ती है।","sw.quotFlat":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>। यह सबसे सस्ता बिंदु है।","sw.c_chain":"2 × π × {gg} × {k} = <b>{D} cm² प्रति सेकंड</b>: क्षेत्रफल और तेज़ी से बढ़ता जाता है।","sw.c_impl":"−{x} ÷ {y} = <b>{D}</b>: जैसे-जैसे निचला सिरा बाहर खिसकता है, ऊपरी सिरा नीचे खिसकता है।","sw.c_itrig":"−{k} ÷ ({x}² + {k}²) = <b>{D}</b> रेडियन प्रति मीटर: पीछे हटने से कोण छोटा होता है।","sw.c_logd":"{y4} × (1 + {ln}) = <b>{D}</b>।","sw.paramUp":"{dy} ÷ {dx} = <b>{D}</b>। गेंद अभी भी ऊपर जा रही है।","sw.paramDown":"{dy} ÷ {dx} = <b>{D}</b>। गेंद नीचे आ रही है।","sw.paramFlat":"{dy} ÷ {dx} = <b>{D}</b>। गेंद अपने सबसे ऊँचे बिंदु पर है।","sw.c_second":"चाल = {k22} × {x} − {x}² = <b>{d1} m/s</b>; त्वरण = {k22} − 2 × {x} = <b>{d2} m/s²</b>।","sw.c_inv":"सीधा ढाल = 2 × {x} ÷ {k} = {D}; उलटा ढाल = 1 ÷ {D} = <b>{inv}</b>।","sw.try":"करके देखिए: x स्लाइडर खिसकाइए और आलेख पर ढाल की संख्या बदलते देखिए।",
  "r.inv":"प्रतिलोम फलन का अवकलज","k.inv":"सड़क की पकड़ k","x.inv":"चाल a = v (m/s)","f.inv":"फिसलन के निशान की लंबाई b = v² ÷ k (m)","d.inv":"f′(a) = 2a ÷ k","t1.inv":"v = {x} m/s पर चलती कार ब्रेक लगाकर d = v² ÷ {k} = {b} m फिसलती है। पुलिस प्रतिलोम v = √({k}d) से निशान की लंबाई देखकर चाल बताती है।","t2.inv":"f और f⁻¹, y = x में एक-दूसरे के दर्पण प्रतिबिंब हैं: f पर बिंदु (a, b), f⁻¹ पर (b, a) से मिलता है। दर्पण ऊँचाई और आधार बदल देता है, इसलिए ढाल उलट जाती है: f′(a) = {d} और (f⁻¹)′(b) = 1 ÷ {d} = {i}।","t3.inv":"पूछें: जहाँ f′ = 0 है वहाँ (f⁻¹)′ का क्या होता है? (f की स्पर्शरेखा क्षैतिज है, तो प्रतिबिंबित स्पर्शरेखा ऊर्ध्वाधर: वहाँ अवकलज नहीं, जैसे 0 पर √x।)","q1.inv":"बोर्ड पर: फिसलन की लंबाई d = v² ÷ {k}। v = {x} m/s पर d और dd/dv ज्ञात करें, फिर उस d पर प्रतिलोम v = √({k}d) की ढाल ज्ञात करें।","q.inv":"f(x) = {f}। x = {b} पर f⁻¹ का अवकलज ज्ञात करें।",
  "tinv":"प्रतिलोम फलन: f⁻¹ का आलेख y = x में f का प्रतिबिंब है, इसलिए प्रवणता उलट जाती है: (f⁻¹)′(b) = 1 ÷ f′(a), जहाँ b = f(a)। उदाहरण: (sin⁻¹ x)′ = 1 ÷ √(1 − x²) और (ln x)′ = 1 ÷ x इसी नियम से आते हैं।","qinv":"f(x) = x³ + x। x = {b} पर f⁻¹ का अवकलज ज्ञात करें।","sinv1":"f({a}) = {b}, इसलिए f⁻¹({b}) = {a}।",
  "ex.factory":"🏭 कारखाना: प्रति इकाई औसत लागत",
  "name":"अवकलन के नियम: गुणनफल, भागफल, श्रृंखला, अस्पष्ट, प्राचलिक और द्वितीय कोटि अवकलज",
  "fsub":"गुणनफल: (uv)′ = u′v + uv′ · भागफल: (u/v)′ = (u′v − uv′) ÷ v² · श्रृंखला: dy/dx = dy/du · du/dx",
  "idea":"बड़े फलन छोटे फलनों को गुणा करके, भाग देकर और एक के अंदर दूसरा रखकर बनते हैं। हर तरीके का अपना नियम है, इसलिए हम किसी भी फलन का चरण-दर-चरण अवकलन कर सकते हैं और स्पर्श रेखा की ढाल से जाँच सकते हैं।",
  "p.rule":"नियम",
  "p.k":"k: सूत्र की संख्या",
  "p.x":"x (या t): बिंदु",
  "ex.shop":"🏪 दुकान की आय: दाम × बिक्री",
  "ex.ripple":"💧 तालाब में फैलती लहर",
  "ex.ladder":"🪜 दीवार से फिसलती सीढ़ी",
  "ex.ball":"⚽ उछाली गई फ़ुटबॉल का पथ",
  "r.prod":"गुणनफल नियम",
  "r.quot":"भागफल नियम",
  "r.chain":"श्रृंखला नियम",
  "r.impl":"अस्पष्ट फलन का अवकलन",
  "r.itrig":"प्रतिलोम त्रिकोणमितीय अवकलज",
  "r.logd":"लघुगणकीय अवकलन",
  "r.param":"प्राचलिक रूप",
  "r.second":"द्वितीय कोटि का अवकलज",
  "k.prod":"प्रतिदिन दाम वृद्धि k",
  "k.quot":"लागत गुणांक k",
  "k.chain":"लहर की चाल k (cm/s)",
  "k.impl":"सीढ़ी की लंबाई L (m)",
  "k.itrig":"होर्डिंग की ऊँचाई h (m)",
  "k.logd":"k",
  "k.param":"किक की चाल u = 3k (m/s)",
  "k.second":"s = kt² − t³/3 में k",
  "x.prod":"दिन t",
  "x.quot":"वस्तुएँ x (सैकड़ों में)",
  "x.chain":"समय t (s)",
  "x.impl":"पाद की दूरी x (m)",
  "x.itrig":"दूरी x (m)",
  "x.logd":"x",
  "x.param":"समय t (s)",
  "x.second":"समय t (s)",
  "f.prod":"आय R = u · v",
  "f.quot":"औसत लागत C",
  "f.chain":"क्षेत्रफल A (cm²)",
  "f.impl":"ऊपरी सिरे की ऊँचाई y (m)",
  "f.itrig":"कोण θ",
  "f.logd":"y = xˣ",
  "f.param":"गेंद की ऊँचाई y (m)",
  "f.second":"दूरी s (m)",
  "d.prod":"R′ = u′v + uv′",
  "d.quot":"C′ = (u′v − uv′) ÷ v²",
  "d.chain":"dA/dt = dA/dr · dr/dt",
  "d.impl":"dy/dx = −x ÷ y",
  "d.itrig":"dθ/dx (रेडियन प्रति m)",
  "d.logd":"y′ = xˣ(1 + ln x)",
  "d.param":"dy/dx = (dy/dt) ÷ (dx/dt)",
  "d.second":"v = ds/dt",
  "v.num":"ढाल की जाँच (f(x + h) − f(x − h)) ÷ 2h",
  "v.clamp":"प्रांत के भीतर रखा गया",
  "t1.prod":"आय = दाम × बिक्री। दिन {x} पर दाम {u} है और {v} वस्तुएँ बिकती हैं। दोनों बदलते हैं, इसलिए R′ = u′v + uv′ = {d} रुपये प्रतिदिन।",
  "t2.prod":"दो पद क्यों? आयत u × v सोचिए: u बढ़ने पर एक पट्टी u′v जुड़ती है, और v बदलने पर एक पट्टी uv′। कोने का छोटा भाग u′v′ नगण्य है।",
  "t3.prod":"पूछिए: दाम बढ़ता है पर बिक्री घटती है। किस दिन आय बढ़ना रुक जाती है? (जहाँ R′ = 0।)",
  "t1.quot":"औसत लागत C = (100 + {k}x²) ÷ x। x = {x} पर C = {y} और C′ = {d}: भागफल नियम (u′v − uv′) ÷ v²।",
  "t2.quot":"क्रम और ऋण चिह्न का ध्यान रखें: पहले u′v, फिर − uv′, और v² से भाग। अदला-बदली से उत्तर का चिह्न बदल जाता है।",
  "t3.quot":"पूछिए: C′ = 0 कहाँ है? वहाँ औसत लागत सबसे कम है: कारखाने के लिए सबसे अच्छा खेप आकार।",
  "t1.chain":"त्रिज्या {k} cm/s से बढ़ती है, इसलिए {x} s बाद r = {g} cm। क्षेत्रफल A = πr² की दर dA/dt = 2πr × {k} = {d} cm² प्रति सेकंड।",
  "t2.chain":"श्रृंखला नियम: फलन के अंदर फलन। बाहरी का अवकलन करें (dA/dr = 2πr), अंदर वाला वैसा ही रखें, फिर अंदर वाले की दर से गुणा करें (dr/dt = {k})।",
  "t3.chain":"पूछिए: लहर एक समान चाल से फैलती है। फिर उसका क्षेत्रफल और तेज़ी से क्यों बढ़ता है?",
  "t1.impl":"x² + y² = L² हर समय सत्य है, L = {k} m। पाद {x} m पर हो तो ऊपरी सिरा y = {y} m पर है, और dy/dx = −x ÷ y = {d}।",
  "t2.impl":"अस्पष्ट फलन का अवकलन: दोनों पक्षों का x के सापेक्ष अवकलन करें, y को x का फलन मानकर: 2x + 2y · dy/dx = 0। पहले y निकालने की आवश्यकता नहीं।",
  "t3.impl":"पूछिए: पाद बाहर खिसकता है तो ऊपरी सिरा और तेज़ी से क्यों गिरता है? y छोटा होने पर −x ÷ y का क्या होता है?",
  "t1.itrig":"{k} m का होर्डिंग {x} m दूर से: θ = tan⁻¹({k} ÷ x) = {y}°। पीछे हटने पर θ की दर dθ/dx = {d} रेडियन प्रति मीटर।",
  "t2.itrig":"प्रतिलोम त्रिकोणमितीय अवकलज: d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²)। u = {k} ÷ x लेकर श्रृंखला नियम से −{k} ÷ (x² + {k}²)।",
  "t3.itrig":"पूछिए: पास खड़े होने पर कोण सबसे तेज़ी से क्यों बदलता है? फ़ोटोग्राफ़र कहाँ खड़ा हो?",
  "t1.logd":"y = xˣ में x आधार और घात दोनों में है, इसलिए न घात नियम चलता है न eˣ का नियम। x = {x} पर: y = {y} और y′ = {d}।",
  "t2.logd":"लघुगणकीय अवकलन: दोनों ओर ln लें, ln y = x ln x, फिर अवकलन करें: y′ ÷ y = ln x + 1, अतः y′ = xˣ(1 + ln x)। लंबे गुणनफल और भागफल भी आसान हो जाते हैं।",
  "t3.logd":"पूछिए: xˣ की ढाल शून्य कहाँ है? (1 + ln x = 0 से x = 1 ÷ e ≈ 0.368: सबसे निचला बिंदु।)",
  "t1.param":"गेंद के x और y दोनों समय t पर निर्भर हैं: {k} m/s से 45° पर किक। t = {x} s पर ऊँचाई {y} m है और पथ की ढाल dy/dx = {d}।",
  "t2.param":"प्राचलिक रूप: dy/dx = (dy/dt) ÷ (dx/dt)। y को x के सूत्र में लिखने की ज़रूरत नहीं: दोनों चालों का भाग दें।",
  "t3.param":"पूछिए: पथ पर dy/dx = 0 कहाँ है? (सबसे ऊपर: dy/dt = 0।) नीचे आते समय ढाल धनात्मक है या ऋणात्मक?",
  "t1.second":"s = {k}t² − t³/3। t = {x} s पर चाल v = ds/dt = {d} m/s और त्वरण a = d²s/dt² = {a} m/s²।",
  "t2.second":"द्वितीय कोटि का अवकलज अवकलज का अवकलज है: ढाल स्वयं कितनी तेज़ी से बदलती है। f″ > 0 पर ग्राफ़ ऊपर मुड़ता है (∪), f″ < 0 पर नीचे (∩)।",
  "t3.second":"पूछिए: a < 0 होने पर भी कार आगे बढ़ती है। उसकी चाल का क्या हो रहा है? वह कहाँ रुकती है?",
  "t4":"ग्राफ़ पर जाँचिए: लाल बिंदु पर स्पर्श रेखा की ढाल {d} है, और पास के दो बिंदुओं से ढाल {n}। यहाँ वक्र {sg} जा रहा है।",
  "c.up":"ऊपर",
  "c.down":"नीचे",
  "q1.prod":"बोर्ड पर: R(t) = (10 + {k}t)(60 − 4t)। गुणनफल नियम से दिन t = {x} पर R′ ज्ञात कीजिए।",
  "q1.quot":"बोर्ड पर: C(x) = (100 + {k}x²) ÷ x। भागफल नियम से x = {x} पर C′ ज्ञात कीजिए।",
  "q1.chain":"बोर्ड पर: लहर की त्रिज्या r = {k}t cm है। A = πr² लेकर t = {x} s पर dA/dt ज्ञात कीजिए।",
  "q1.impl":"बोर्ड पर: {k} m लंबी सीढ़ी, x² + y² = {k}²। पाद दीवार से {x} m हो तो dy/dx ज्ञात कीजिए।",
  "q1.itrig":"बोर्ड पर: θ = tan⁻¹({k} ÷ x)। x = {x} m पर dθ/dx ज्ञात कीजिए।",
  "q1.logd":"बोर्ड पर: लघुगणकीय अवकलन से x = {x} पर y = xˣ का dy/dx ज्ञात कीजिए।",
  "q1.param":"बोर्ड पर: {k} m/s से 45° पर किक की गई गेंद (g = 9.8 m/s²)। t = {x} s पर उसके पथ का dy/dx ज्ञात कीजिए।",
  "q1.second":"बोर्ड पर: s = {k}t² − t³/3। t = {x} s पर चाल और त्वरण ज्ञात कीजिए।",
  "q.prod":"गुणनफल नियम से: y = {f} का x = {x} पर dy/dx ज्ञात कीजिए।",
  "q.quot":"भागफल नियम से: y = {f} का x = {x} पर dy/dx ज्ञात कीजिए।",
  "q.chain":"श्रृंखला नियम से: y = {f} का x = {x} पर dy/dx ज्ञात कीजिए।",
  "q.impl":"x² + y² = {r}। अस्पष्ट अवकलन से बिंदु ({a}, {b}) पर dy/dx ज्ञात कीजिए।",
  "q.itrig":"x = {x} पर {f} का dy/dx ज्ञात कीजिए।",
  "q.logd":"लघुगणकीय अवकलन से: x = {x} पर {f} का dy/dx ज्ञात कीजिए।",
  "q.param":"x = {x}, y = {y}। t = {t} पर dy/dx ज्ञात कीजिए।",
  "q.second":"y = {f}। x = {x} पर d²y/dx² ज्ञात कीजिए।"
 },
 te:{
  "sw.st_prod":"ఒక దుకాణం ఆదాయం = ధర × అమ్మిన వస్తువుల సంఖ్య. రోజు సంఖ్య {x}: ధర {u}, అమ్ముడయ్యే వస్తువులు {vv}. ధర రోజుకు {k} పెరుగుతుంది, అమ్మకాలు రోజుకు 4 తగ్గుతాయి.","sw.st_quot":"ఒక కర్మాగారంలో ఒక్కో వస్తువు సగటు ఖర్చు = మొత్తం ఖర్చు ÷ తయారైన వస్తువులు. {x} వస్తువులు తయారుచేస్తే సగటు {y}.","sw.st_chain":"చెరువులో ఒక అల వ్యాపిస్తుంది: దాని వ్యాసార్ధం ప్రతి సెకనుకు {k} cm పెరుగుతుంది. {x} s తర్వాత వ్యాసార్ధం {gg} cm.","sw.st_impl":"{k} m నిచ్చెన గోడకు ఆనుకుని ఉంది. దాని అడుగు గోడ నుంచి {x} m దూరంలో, పైకొన {y} m ఎత్తులో ఉన్నాయి.","sw.st_itrig":"{k} m ఎత్తైన బోర్డును {x} m దూరం నుంచి చూస్తారు. దాని పైకొన వరకు కోణం {deg}°.","sw.st_logd":"y = x యొక్క x ఘాతం అనే నియమంలో x రెండు చోట్ల ఉంది. x = {x} వద్ద y = {y}.","sw.st_param":"ఒక ఫుట్‌బాల్‌ను {s3} m/s వేగంతో 45° వద్ద తన్నుతారు. {x} s తర్వాత దాని ఎత్తు {y} m.","sw.st_second":"ఒక కారు దూరం s = {k}t² − t³ ÷ 3. t = {x} s చూద్దాం.","sw.st_inv":"{x} m/s వేగంతో వెళ్తున్న కారు బ్రేకు వేసి {b} m జారుతుంది. పోలీసులు జారిన దూరం నుంచి వెనక్కి లెక్కించి వేగం కనుగొంటారు.","sw.clamp":"(స్లైడర్‌ను అనుమతించిన పరిధిలోనే ఉంచారు.)","sw.idea_prod":"మారే రెండు రాశులను <b>గుణించినప్పుడు</b> <b>లబ్ధ నియమం</b> వాడండి: (మొదటి దాని మార్పు) × రెండోది + మొదటిది × (రెండో దాని మార్పు).","sw.idea_quot":"మారే ఒక రాశిని మరో దానితో <b>భాగించినప్పుడు</b> <b>భాగఫల నియమం</b> వాడండి: (పైది′ × కిందిది − పైది × కిందిది′) ÷ కిందిది².","sw.idea_chain":"ఒక మార్పు మరో మార్పును నడిపిస్తుంది (సమయం → వ్యాసార్ధం → వైశాల్యం). <b>గొలుసు నియమం</b> రేట్లను గుణిస్తుంది: cm కి వైశాల్యం × సెకనుకు cm.","sw.idea_impl":"నిచ్చెన పొడవు ఎప్పుడూ మారదు: x² + y² = {k2}. దాని రెండు వైపులా అవకలనం చేస్తే వాలు −x ÷ y వస్తుంది.","sw.idea_itrig":"కోణం tan⁻¹(ఎత్తు ÷ దూరం). దాని మార్పు రేటు విలోమ టాంజెంట్ నియమాన్ని వాడుతుంది.","sw.idea_logd":"ముందుగా సంవర్గమానాలు తీసుకోండి: ln y = x × ln x. అప్పుడు వాలు y × (1 + ln x).","sw.idea_param":"అడ్డం (x), నిలువు (y) రెండూ సమయంపై ఆధారపడతాయి. దారి వాలు = (పైకి వేగం) ÷ (అడ్డంగా వేగం).","sw.idea_second":"మొదటి అవకలజం వేగాన్ని ఇస్తుంది; మళ్లీ చేస్తే (<b>రెండో అవకలజం</b>) త్వరణం వస్తుంది.","sw.idea_inv":"జారుడు = వేగం² ÷ {k}. వెనక్కి నియమం (విలోమం) వాలు 1 ÷ (ముందుకు నియమం వాలు).","sw.prodUp":"{k} × {vv} + {u} × (−4) = రోజుకు <b>{D}</b>. ఆదాయం పెరుగుతోంది.","sw.prodDown":"{k} × {vv} + {u} × (−4) = రోజుకు <b>{D}</b>. ఆదాయం తగ్గుతోంది.","sw.prodFlat":"{k} × {vv} + {u} × (−4) = రోజుకు <b>{D}</b>. ప్రస్తుతం ఆదాయం స్థిరంగా ఉంది.","sw.quotDown":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. ఎక్కువ తయారుచేస్తే సగటు ఖర్చు తగ్గుతుంది.","sw.quotUp":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. ఇప్పుడు ఎక్కువ తయారుచేస్తే సగటు ఖర్చు పెరుగుతుంది.","sw.quotFlat":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. ఇదే అతి చౌకైన బిందువు.","sw.c_chain":"2 × π × {gg} × {k} = <b>సెకనుకు {D} cm²</b>: వైశాల్యం ఇంకా ఇంకా వేగంగా పెరుగుతుంది.","sw.c_impl":"−{x} ÷ {y} = <b>{D}</b>: అడుగు బయటకు జారే కొద్దీ, పైకొన కిందికి జారుతుంది.","sw.c_itrig":"−{k} ÷ ({x}² + {k}²) = మీటరుకు <b>{D}</b> రేడియన్లు: వెనక్కి జరిగితే కోణం చిన్నదవుతుంది.","sw.c_logd":"{y4} × (1 + {ln}) = <b>{D}</b>.","sw.paramUp":"{dy} ÷ {dx} = <b>{D}</b>. బంతి ఇంకా పైకి వెళ్తోంది.","sw.paramDown":"{dy} ÷ {dx} = <b>{D}</b>. బంతి కిందికి వస్తోంది.","sw.paramFlat":"{dy} ÷ {dx} = <b>{D}</b>. బంతి తన అత్యున్నత బిందువు వద్ద ఉంది.","sw.c_second":"వేగం = {k22} × {x} − {x}² = <b>{d1} m/s</b>; త్వరణం = {k22} − 2 × {x} = <b>{d2} m/s²</b>.","sw.c_inv":"ముందుకు వాలు = 2 × {x} ÷ {k} = {D}; వెనక్కి వాలు = 1 ÷ {D} = <b>{inv}</b>.","sw.try":"ప్రయత్నించండి: x స్లైడర్‌ను కదిలించి, రేఖాచిత్రంపై వాలు సంఖ్య మారడం చూడండి.",
  "r.inv":"విలోమ ప్రమేయ అవకలజం","k.inv":"రోడ్డు పట్టు k","x.inv":"వేగం a = v (m/s)","f.inv":"జారుడు గుర్తుల పొడవు b = v² ÷ k (m)","d.inv":"f′(a) = 2a ÷ k","t1.inv":"v = {x} m/s వేగంతో వెళ్తున్న కారు బ్రేక్ వేసి d = v² ÷ {k} = {b} m జారుతుంది. పోలీసులు విలోమం v = √({k}d) తో గుర్తుల పొడవు నుంచి వేగాన్ని చెబుతారు.","t2.inv":"f, f⁻¹ లు y = x లో ఒకదానికొకటి అద్దం ప్రతిబింబాలు: f పై బిందువు (a, b), f⁻¹ పై (b, a) కి సరిపోతుంది. అద్దం ఎత్తు, ఆధారాలను మారుస్తుంది, కాబట్టి వాలులు తిరగబడతాయి: f′(a) = {d}, (f⁻¹)′(b) = 1 ÷ {d} = {i}.","t3.inv":"అడగండి: f′ = 0 అయిన చోట (f⁻¹)′ కి ఏమవుతుంది? (f స్పర్శరేఖ సమాంతరం, కాబట్టి ప్రతిబింబ స్పర్శరేఖ నిలువు: అక్కడ అవకలజం లేదు, 0 వద్ద √x లాగా.)","q1.inv":"బోర్డుపై: జారుడు పొడవు d = v² ÷ {k}. v = {x} m/s వద్ద d, dd/dv కనుగొని, ఆ d వద్ద విలోమం v = √({k}d) వాలు కనుగొనండి.","q.inv":"f(x) = {f}. x = {b} వద్ద f⁻¹ అవకలజం కనుగొనండి.",
  "tinv":"విలోమ ప్రమేయాలు: f⁻¹ గ్రాఫ్ y = x లో f ప్రతిబింబం, కాబట్టి వాలులు తిరగబడతాయి: b = f(a) అయితే (f⁻¹)′(b) = 1 ÷ f′(a). ఉదా: (sin⁻¹ x)′ = 1 ÷ √(1 − x²), (ln x)′ = 1 ÷ x ఈ నియమం నుంచే వస్తాయి.","qinv":"f(x) = x³ + x. x = {b} వద్ద f⁻¹ అవకలజం కనుగొనండి.","sinv1":"f({a}) = {b}, కాబట్టి f⁻¹({b}) = {a}.",
  "ex.factory":"🏭 కర్మాగారం: ఒక్కో యూనిట్ సగటు ఖర్చు",
  "name":"అవకలన నియమాలు: లబ్ధం, భాగఫలం, గొలుసు, అవ్యక్త, పరామితీయ, రెండో అవకలజం",
  "fsub":"లబ్ధం: (uv)′ = u′v + uv′ · భాగఫలం: (u/v)′ = (u′v − uv′) ÷ v² · గొలుసు: dy/dx = dy/du · du/dx",
  "idea":"పెద్ద ప్రమేయాలు చిన్న వాటిని గుణించడం, భాగించడం, ఒకదానిలో మరొకటి పెట్టడం ద్వారా తయారవుతాయి. ప్రతి విధానానికి సొంత నియమం ఉంది, కాబట్టి దేనినైనా అంచెలంచెలుగా అవకలనం చేసి స్పర్శరేఖ వాలుతో సరిచూడవచ్చు.",
  "p.rule":"నియమం",
  "p.k":"k: సూత్రంలోని సంఖ్య",
  "p.x":"x (లేదా t): బిందువు",
  "ex.shop":"🏪 దుకాణం ఆదాయం: ధర × అమ్మకాలు",
  "ex.ripple":"💧 చెరువులో వ్యాపించే అల",
  "ex.ladder":"🪜 గోడ మీద జారే నిచ్చెన",
  "ex.ball":"⚽ తన్నిన ఫుట్‌బాల్ మార్గం",
  "r.prod":"లబ్ధ నియమం",
  "r.quot":"భాగఫల నియమం",
  "r.chain":"గొలుసు నియమం",
  "r.impl":"అవ్యక్త అవకలనం",
  "r.itrig":"విలోమ త్రికోణమితీయ అవకలజం",
  "r.logd":"సంవర్గమాన అవకలనం",
  "r.param":"పరామితీయ రూపం",
  "r.second":"రెండో అవకలజం",
  "k.prod":"రోజుకు ధర పెరుగుదల k",
  "k.quot":"ఖర్చు గుణకం k",
  "k.chain":"అల వేగం k (cm/s)",
  "k.impl":"నిచ్చెన పొడవు L (m)",
  "k.itrig":"హోర్డింగ్ ఎత్తు h (m)",
  "k.logd":"k",
  "k.param":"తన్నిన వేగం u = 3k (m/s)",
  "k.second":"s = kt² − t³/3 లో k",
  "x.prod":"రోజు t",
  "x.quot":"వస్తువులు x (వందల్లో)",
  "x.chain":"కాలం t (s)",
  "x.impl":"అడుగు దూరం x (m)",
  "x.itrig":"దూరం x (m)",
  "x.logd":"x",
  "x.param":"కాలం t (s)",
  "x.second":"కాలం t (s)",
  "f.prod":"ఆదాయం R = u · v",
  "f.quot":"సగటు ఖర్చు C",
  "f.chain":"వైశాల్యం A (cm²)",
  "f.impl":"పై కొన ఎత్తు y (m)",
  "f.itrig":"కోణం θ",
  "f.logd":"y = xˣ",
  "f.param":"బంతి ఎత్తు y (m)",
  "f.second":"దూరం s (m)",
  "d.prod":"R′ = u′v + uv′",
  "d.quot":"C′ = (u′v − uv′) ÷ v²",
  "d.chain":"dA/dt = dA/dr · dr/dt",
  "d.impl":"dy/dx = −x ÷ y",
  "d.itrig":"dθ/dx (మీటరుకు రేడియన్లు)",
  "d.logd":"y′ = xˣ(1 + ln x)",
  "d.param":"dy/dx = (dy/dt) ÷ (dx/dt)",
  "d.second":"v = ds/dt",
  "v.num":"వాలు సరిచూపు (f(x + h) − f(x − h)) ÷ 2h",
  "v.clamp":"ప్రదేశం లోపలే ఉంచాం",
  "t1.prod":"ఆదాయం = ధర × అమ్మకాలు. {x}వ రోజు ధర {u}, అమ్మకాలు {v}. రెండూ మారుతాయి, కాబట్టి R′ = u′v + uv′ = రోజుకు {d} రూపాయలు.",
  "t2.prod":"రెండు పదాలు ఎందుకు? u × v దీర్ఘచతురస్రం ఊహించండి: u పెరిగితే u′v పట్టీ, v మారితే uv′ పట్టీ చేరుతుంది. మూలలోని చిన్న భాగం u′v′ లెక్కలోకి రాదు.",
  "t3.prod":"అడగండి: ధర పెరుగుతుంది కానీ అమ్మకాలు తగ్గుతాయి. ఏ రోజు ఆదాయం పెరగడం ఆగుతుంది? (R′ = 0 అయిన చోట.)",
  "t1.quot":"సగటు ఖర్చు C = (100 + {k}x²) ÷ x. x = {x} వద్ద C = {y}, C′ = {d}: భాగఫల నియమం (u′v − uv′) ÷ v².",
  "t2.quot":"క్రమం, ఋణ గుర్తు జాగ్రత్త: మొదట u′v, తర్వాత − uv′, v² తో భాగించండి. తారుమారు చేస్తే జవాబు గుర్తు మారుతుంది.",
  "t3.quot":"అడగండి: C′ = 0 ఎక్కడ? అక్కడ సగటు ఖర్చు కనిష్ఠం: కర్మాగారానికి ఉత్తమ బ్యాచ్ పరిమాణం.",
  "t1.chain":"వ్యాసార్ధం {k} cm/s తో పెరుగుతుంది, కాబట్టి {x} s తర్వాత r = {g} cm. వైశాల్యం A = πr² మార్పు రేటు dA/dt = 2πr × {k} = సెకనుకు {d} cm².",
  "t2.chain":"గొలుసు నియమం: ప్రమేయం లోపల ప్రమేయం. బయటిదాన్ని అవకలనం చేయండి (dA/dr = 2πr), లోపలిది అలాగే ఉంచి, లోపలి రేటుతో గుణించండి (dr/dt = {k}).",
  "t3.chain":"అడగండి: అల స్థిర వేగంతో వ్యాపిస్తుంది. మరి వైశాల్యం ఇంకా ఇంకా వేగంగా ఎందుకు పెరుగుతుంది?",
  "t1.impl":"x² + y² = L² ఎప్పుడూ నిజం, L = {k} m. అడుగు {x} m వద్ద ఉంటే పై కొన y = {y} m, dy/dx = −x ÷ y = {d}.",
  "t2.impl":"అవ్యక్త అవకలనం: y ని x ప్రమేయంగా భావించి రెండు వైపులా x దృష్ట్యా అవకలనం చేయండి: 2x + 2y · dy/dx = 0. ముందుగా y కనుక్కోవాల్సిన పని లేదు.",
  "t3.impl":"అడగండి: అడుగు బయటికి జారుతుంటే పై కొన ఇంకా వేగంగా ఎందుకు పడుతుంది? y చిన్నదైతే −x ÷ y ఏమవుతుంది?",
  "t1.itrig":"{k} m హోర్డింగ్‌ను {x} m దూరం నుండి: θ = tan⁻¹({k} ÷ x) = {y}°. వెనక్కి నడిస్తే θ మార్పు dθ/dx = మీటరుకు {d} రేడియన్లు.",
  "t2.itrig":"విలోమ త్రికోణమితీయ అవకలజాలు: d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²). u = {k} ÷ x తో గొలుసు నియమం −{k} ÷ (x² + {k}²) ఇస్తుంది.",
  "t3.itrig":"అడగండి: దగ్గరగా నిలబడితే కోణం ఎందుకు వేగంగా మారుతుంది? ఫోటోగ్రాఫర్ ఎక్కడ నిలబడాలి?",
  "t1.logd":"y = xˣ లో x భూమిలోనూ ఘాతంలోనూ ఉంది, కాబట్టి ఘాత నియమం గానీ eˣ నియమం గానీ పనిచేయవు. x = {x} వద్ద: y = {y}, y′ = {d}.",
  "t2.logd":"సంవర్గమాన అవకలనం: రెండు వైపులా ln తీసుకోండి, ln y = x ln x, తర్వాత అవకలనం: y′ ÷ y = ln x + 1, కాబట్టి y′ = xˣ(1 + ln x). పొడవైన లబ్ధాలు, భాగఫలాలు కూడా సులువు.",
  "t3.logd":"అడగండి: xˣ వాలు సున్నా ఎక్కడ? (1 + ln x = 0 నుండి x = 1 ÷ e ≈ 0.368: అత్యల్ప బిందువు.)",
  "t1.param":"బంతి x, y రెండూ కాలం t పై ఆధారపడతాయి: {k} m/s తో 45° వద్ద తన్నారు. t = {x} s వద్ద ఎత్తు {y} m, మార్గం వాలు dy/dx = {d}.",
  "t2.param":"పరామితీయ రూపం: dy/dx = (dy/dt) ÷ (dx/dt). y ని x సూత్రంగా రాయాల్సిన పని లేదు: రెండు వేగాలను భాగించండి.",
  "t3.param":"అడగండి: మార్గంపై dy/dx = 0 ఎక్కడ? (పైభాగంలో: dy/dt = 0.) కిందికి వచ్చేటప్పుడు వాలు ధనమా ఋణమా?",
  "t1.second":"s = {k}t² − t³/3. t = {x} s వద్ద వేగం v = ds/dt = {d} m/s, త్వరణం a = d²s/dt² = {a} m/s².",
  "t2.second":"రెండో అవకలజం అంటే అవకలజానికి అవకలజం: వాలు ఎంత వేగంగా మారుతుందో. f″ > 0 అయితే గ్రాఫ్ పైకి వంగుతుంది (∪), f″ < 0 అయితే కిందికి (∩).",
  "t3.second":"అడగండి: a < 0 అయినా కారు ముందుకే వెళ్తుంది. దాని వేగానికి ఏమవుతోంది? అది ఎక్కడ ఆగుతుంది?",
  "t4":"గ్రాఫ్‌పై సరిచూడండి: ఎరుపు బిందువు వద్ద స్పర్శరేఖ వాలు {d}, దగ్గరి రెండు బిందువుల నుండి వాలు {n}. ఇక్కడ వక్రం {sg} వెళ్తోంది.",
  "c.up":"పైకి",
  "c.down":"కిందికి",
  "q1.prod":"బోర్డుపై: R(t) = (10 + {k}t)(60 − 4t). లబ్ధ నియమంతో t = {x}వ రోజు R′ కనుగొనండి.",
  "q1.quot":"బోర్డుపై: C(x) = (100 + {k}x²) ÷ x. భాగఫల నియమంతో x = {x} వద్ద C′ కనుగొనండి.",
  "q1.chain":"బోర్డుపై: అల వ్యాసార్ధం r = {k}t cm. A = πr² అయితే t = {x} s వద్ద dA/dt కనుగొనండి.",
  "q1.impl":"బోర్డుపై: {k} m పొడవు నిచ్చెన, x² + y² = {k}². అడుగు గోడ నుండి {x} m ఉన్నప్పుడు dy/dx కనుగొనండి.",
  "q1.itrig":"బోర్డుపై: θ = tan⁻¹({k} ÷ x). x = {x} m వద్ద dθ/dx కనుగొనండి.",
  "q1.logd":"బోర్డుపై: సంవర్గమాన అవకలనంతో x = {x} వద్ద y = xˣ కి dy/dx కనుగొనండి.",
  "q1.param":"బోర్డుపై: {k} m/s తో 45° వద్ద తన్నిన బంతి (g = 9.8 m/s²). t = {x} s వద్ద దాని మార్గం dy/dx కనుగొనండి.",
  "q1.second":"బోర్డుపై: s = {k}t² − t³/3. t = {x} s వద్ద వేగం, త్వరణం కనుగొనండి.",
  "q.prod":"లబ్ధ నియమంతో: y = {f} కి x = {x} వద్ద dy/dx కనుగొనండి.",
  "q.quot":"భాగఫల నియమంతో: y = {f} కి x = {x} వద్ద dy/dx కనుగొనండి.",
  "q.chain":"గొలుసు నియమంతో: y = {f} కి x = {x} వద్ద dy/dx కనుగొనండి.",
  "q.impl":"x² + y² = {r}. అవ్యక్త అవకలనంతో ({a}, {b}) బిందువు వద్ద dy/dx కనుగొనండి.",
  "q.itrig":"x = {x} వద్ద {f} కి dy/dx కనుగొనండి.",
  "q.logd":"సంవర్గమాన అవకలనంతో: x = {x} వద్ద {f} కి dy/dx కనుగొనండి.",
  "q.param":"x = {x}, y = {y}. t = {t} వద్ద dy/dx కనుగొనండి.",
  "q.second":"y = {f}. x = {x} వద్ద d²y/dx² కనుగొనండి."
 },
 ta:{
  "sw.st_prod":"ஒரு கடையின் வருவாய் = விலை × விற்ற எண்ணிக்கை. நாள் எண் {x}: விலை {u}, விற்கும் பொருள்கள் {vv}. விலை நாளுக்கு {k} உயர்கிறது, விற்பனை நாளுக்கு 4 குறைகிறது.","sw.st_quot":"ஒரு தொழிற்சாலையில் ஒரு பொருளுக்கான சராசரிச் செலவு = மொத்தச் செலவு ÷ செய்த பொருள்கள். {x} பொருள்கள் செய்தால் சராசரி {y}.","sw.st_chain":"ஒரு குளத்தில் ஓர் அலை பரவுகிறது: அதன் ஆரம் ஒவ்வொரு விநாடியும் {k} cm வளர்கிறது. {x} s கழித்து ஆரம் {gg} cm.","sw.st_impl":"{k} m ஏணி ஒரு சுவரில் சாய்ந்துள்ளது. அதன் அடி சுவரிலிருந்து {x} m தொலைவிலும், மேல் முனை {y} m உயரத்திலும் உள்ளன.","sw.st_itrig":"{k} m உயரப் பலகையை {x} m தொலைவிலிருந்து பார்க்கிறீர்கள். அதன் மேல் முனை வரையிலான கோணம் {deg}°.","sw.st_logd":"y = x இன் x அடுக்கு என்ற விதியில் x இரண்டு இடங்களில் உள்ளது. x = {x} இல் y = {y}.","sw.st_param":"ஒரு கால்பந்து {s3} m/s வேகத்தில் 45° இல் உதைக்கப்படுகிறது. {x} s கழித்து அதன் உயரம் {y} m.","sw.st_second":"ஒரு காரின் தூரம் s = {k}t² − t³ ÷ 3. t = {x} s ஐப் பார்க்கிறோம்.","sw.st_inv":"{x} m/s வேகத்தில் செல்லும் கார் பிரேக் போட்டு {b} m சறுக்குகிறது. காவல்துறை சறுக்கலிலிருந்து பின்னோக்கிக் கணக்கிட்டு வேகத்தைக் கண்டுபிடிக்கிறது.","sw.clamp":"(நகர்த்தி அனுமதிக்கப்பட்ட வரம்புக்குள் வைக்கப்பட்டது.)","sw.idea_prod":"மாறும் இரண்டு அளவுகள் <b>பெருக்கப்படும்போது</b> <b>பெருக்கல் விதியைப்</b> பயன்படுத்துங்கள்: (முதலாவதன் மாற்றம்) × இரண்டாவது + முதலாவது × (இரண்டாவதன் மாற்றம்).","sw.idea_quot":"மாறும் ஓர் அளவு இன்னொன்றால் <b>வகுக்கப்படும்போது</b> <b>வகுத்தல் விதியைப்</b> பயன்படுத்துங்கள்: (மேல்′ × கீழ் − மேல் × கீழ்′) ÷ கீழ்².","sw.idea_chain":"ஒரு மாற்றம் இன்னொன்றை இயக்குகிறது (நேரம் → ஆரம் → பரப்பு). <b>சங்கிலி விதி</b> வீதங்களைப் பெருக்குகிறது: ஒரு cm க்குப் பரப்பு × ஒரு விநாடிக்கு cm.","sw.idea_impl":"ஏணியின் நீளம் ஒருபோதும் மாறாது: x² + y² = {k2}. அதன் இரு பக்கங்களையும் வகையிட்டால் சாய்வு −x ÷ y கிடைக்கிறது.","sw.idea_itrig":"கோணம் tan⁻¹(உயரம் ÷ தூரம்). அதன் மாறு வீதம் நேர்மாறு டேஞ்சென்ட் விதியைப் பயன்படுத்துகிறது.","sw.idea_logd":"முதலில் மடக்கை எடுங்கள்: ln y = x × ln x. பிறகு சாய்வு y × (1 + ln x).","sw.idea_param":"குறுக்கு (x), மேல் (y) இரண்டும் நேரத்தைப் பொறுத்தவை. பாதையின் சாய்வு = (மேல்நோக்கு வேகம்) ÷ (குறுக்கு வேகம்).","sw.idea_second":"முதல் வகைக்கெழு வேகத்தைத் தருகிறது; மீண்டும் செய்தால் (<b>இரண்டாம் வரிசை வகைக்கெழு</b>) முடுக்கம் கிடைக்கிறது.","sw.idea_inv":"சறுக்கல் = வேகம்² ÷ {k}. பின்னோக்கு விதியின் (நேர்மாறு) சாய்வு 1 ÷ (முன்னோக்கு விதியின் சாய்வு).","sw.prodUp":"{k} × {vv} + {u} × (−4) = நாளுக்கு <b>{D}</b>. வருவாய் கூடுகிறது.","sw.prodDown":"{k} × {vv} + {u} × (−4) = நாளுக்கு <b>{D}</b>. வருவாய் குறைகிறது.","sw.prodFlat":"{k} × {vv} + {u} × (−4) = நாளுக்கு <b>{D}</b>. இப்போது வருவாய் நிலையாக உள்ளது.","sw.quotDown":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. அதிகம் செய்தால் சராசரிச் செலவு குறைகிறது.","sw.quotUp":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. இப்போது அதிகம் செய்தால் சராசரிச் செலவு கூடுகிறது.","sw.quotFlat":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. இதுவே மிக மலிவான புள்ளி.","sw.c_chain":"2 × π × {gg} × {k} = <b>விநாடிக்கு {D} cm²</b>: பரப்பு மேலும் மேலும் வேகமாக வளர்கிறது.","sw.c_impl":"−{x} ÷ {y} = <b>{D}</b>: அடி வெளியே நழுவ நழுவ, மேல் முனை கீழே நழுவுகிறது.","sw.c_itrig":"−{k} ÷ ({x}² + {k}²) = மீட்டருக்கு <b>{D}</b> ரேடியன்: பின்னால் நகர்ந்தால் கோணம் சிறிதாகிறது.","sw.c_logd":"{y4} × (1 + {ln}) = <b>{D}</b>.","sw.paramUp":"{dy} ÷ {dx} = <b>{D}</b>. பந்து இன்னும் மேலே போகிறது.","sw.paramDown":"{dy} ÷ {dx} = <b>{D}</b>. பந்து கீழே வருகிறது.","sw.paramFlat":"{dy} ÷ {dx} = <b>{D}</b>. பந்து அதன் மிக உயர்ந்த புள்ளியில் உள்ளது.","sw.c_second":"வேகம் = {k22} × {x} − {x}² = <b>{d1} m/s</b>; முடுக்கம் = {k22} − 2 × {x} = <b>{d2} m/s²</b>.","sw.c_inv":"முன்னோக்குச் சாய்வு = 2 × {x} ÷ {k} = {D}; பின்னோக்குச் சாய்வு = 1 ÷ {D} = <b>{inv}</b>.","sw.try":"முயன்று பாருங்கள்: x நகர்த்தியை நகர்த்தி, வரைபடத்தில் சாய்வு எண் மாறுவதைப் பாருங்கள்.",
  "r.inv":"நேர்மாறுச் சார்பின் வகைக்கெழு","k.inv":"சாலைப் பிடிப்பு k","x.inv":"வேகம் a = v (m/s)","f.inv":"சறுக்குத் தடம் நீளம் b = v² ÷ k (m)","d.inv":"f′(a) = 2a ÷ k","t1.inv":"v = {x} m/s வேகத்தில் செல்லும் கார் பிரேக் அழுத்தி d = v² ÷ {k} = {b} m சறுக்குகிறது. காவல்துறை நேர்மாறு v = √({k}d) மூலம் தடத்தின் நீளத்திலிருந்து வேகத்தைக் கண்டறிகிறது.","t2.inv":"f, f⁻¹ இரண்டும் y = x இல் ஆடிப் பிம்பங்கள்: f இல் உள்ள புள்ளி (a, b), f⁻¹ இல் (b, a) உடன் பொருந்தும். ஆடி ஏற்றத்தையும் ஓட்டத்தையும் மாற்றுவதால் சாய்வுகள் தலைகீழாகும்: f′(a) = {d}, (f⁻¹)′(b) = 1 ÷ {d} = {i}.","t3.inv":"கேளுங்கள்: f′ = 0 ஆகும் இடத்தில் (f⁻¹)′ க்கு என்ன ஆகும்? (f இன் தொடுகோடு கிடைமட்டம், எனவே பிம்பத் தொடுகோடு செங்குத்து: அங்கு வகைக்கெழு இல்லை, 0 இல் √x போல.)","q1.inv":"பலகையில்: சறுக்கு நீளம் d = v² ÷ {k}. v = {x} m/s இல் d, dd/dv காண்க, பின் அந்த d இல் நேர்மாறு v = √({k}d) இன் சாய்வைக் காண்க.","q.inv":"f(x) = {f}. x = {b} இல் f⁻¹ இன் வகைக்கெழுவைக் காண்க.",
  "tinv":"நேர்மாறுச் சார்புகள்: f⁻¹ இன் வரைபடம் y = x இல் f இன் பிரதிபிம்பம், எனவே சாய்வுகள் தலைகீழாகின்றன: b = f(a) எனில் (f⁻¹)′(b) = 1 ÷ f′(a). எ.கா: (sin⁻¹ x)′ = 1 ÷ √(1 − x²), (ln x)′ = 1 ÷ x இந்த விதியிலிருந்து வருகின்றன.","qinv":"f(x) = x³ + x. x = {b} இல் f⁻¹ இன் வகைக்கெழு காண்க.","sinv1":"f({a}) = {b}, எனவே f⁻¹({b}) = {a}.",
  "ex.factory":"🏭 தொழிற்சாலை: ஓர் அலகின் சராசரி செலவு",
  "name":"வகையிடல் விதிகள்: பெருக்கல், வகுத்தல், சங்கிலி, உட்படு, துணையலகு, இரண்டாம் வரிசை வகைக்கெழு",
  "fsub":"பெருக்கல்: (uv)′ = u′v + uv′ · வகுத்தல்: (u/v)′ = (u′v − uv′) ÷ v² · சங்கிலி: dy/dx = dy/du · du/dx",
  "idea":"பெரிய சார்புகள் சிறியவற்றைப் பெருக்கி, வகுத்து, ஒன்றுக்குள் ஒன்றாக வைத்து உருவாகின்றன. ஒவ்வொரு வழிக்கும் தனி விதி உண்டு; எனவே எதையும் படிப்படியாக வகையிட்டு தொடுகோட்டின் சாய்வுடன் சரிபார்க்கலாம்.",
  "p.rule":"விதி",
  "p.k":"k: சூத்திரத்தில் உள்ள எண்",
  "p.x":"x (அல்லது t): புள்ளி",
  "ex.shop":"🏪 கடை வருமானம்: விலை × விற்பனை",
  "ex.ripple":"💧 குளத்தில் பரவும் அலை",
  "ex.ladder":"🪜 சுவரில் சறுக்கும் ஏணி",
  "ex.ball":"⚽ உதைத்த கால்பந்தின் பாதை",
  "r.prod":"பெருக்கல் விதி",
  "r.quot":"வகுத்தல் விதி",
  "r.chain":"சங்கிலி விதி",
  "r.impl":"உட்படு வகையிடல்",
  "r.itrig":"நேர்மாறு முக்கோணவியல் வகைக்கெழு",
  "r.logd":"மடக்கை வகையிடல்",
  "r.param":"துணையலகு வடிவம்",
  "r.second":"இரண்டாம் வரிசை வகைக்கெழு",
  "k.prod":"நாளுக்கு விலை உயர்வு k",
  "k.quot":"செலவுக் காரணி k",
  "k.chain":"அலை வேகம் k (cm/s)",
  "k.impl":"ஏணி நீளம் L (m)",
  "k.itrig":"விளம்பரப் பலகை உயரம் h (m)",
  "k.logd":"k",
  "k.param":"உதை வேகம் u = 3k (m/s)",
  "k.second":"s = kt² − t³/3 இல் k",
  "x.prod":"நாள் t",
  "x.quot":"பொருட்கள் x (நூறுகளில்)",
  "x.chain":"நேரம் t (s)",
  "x.impl":"அடித் தூரம் x (m)",
  "x.itrig":"தூரம் x (m)",
  "x.logd":"x",
  "x.param":"நேரம் t (s)",
  "x.second":"நேரம் t (s)",
  "f.prod":"வருமானம் R = u · v",
  "f.quot":"சராசரிச் செலவு C",
  "f.chain":"பரப்பு A (cm²)",
  "f.impl":"மேல் முனை உயரம் y (m)",
  "f.itrig":"கோணம் θ",
  "f.logd":"y = xˣ",
  "f.param":"பந்தின் உயரம் y (m)",
  "f.second":"தூரம் s (m)",
  "d.prod":"R′ = u′v + uv′",
  "d.quot":"C′ = (u′v − uv′) ÷ v²",
  "d.chain":"dA/dt = dA/dr · dr/dt",
  "d.impl":"dy/dx = −x ÷ y",
  "d.itrig":"dθ/dx (மீட்டருக்கு ரேடியன்)",
  "d.logd":"y′ = xˣ(1 + ln x)",
  "d.param":"dy/dx = (dy/dt) ÷ (dx/dt)",
  "d.second":"v = ds/dt",
  "v.num":"சாய்வுச் சரிபார்ப்பு (f(x + h) − f(x − h)) ÷ 2h",
  "v.clamp":"சார்பகத்துக்குள் வைக்கப்பட்டது",
  "t1.prod":"வருமானம் = விலை × விற்பனை. நாள் {x} இல் விலை {u}, விற்பனை {v}. இரண்டும் மாறுகின்றன, எனவே R′ = u′v + uv′ = நாளுக்கு {d} ரூபாய்.",
  "t2.prod":"ஏன் இரண்டு உறுப்புகள்? u × v செவ்வகத்தை நினையுங்கள்: u கூடினால் u′v பட்டை, v மாறினால் uv′ பட்டை சேரும். மூலையின் சிறு பகுதி u′v′ கணக்கில் வராது.",
  "t3.prod":"கேளுங்கள்: விலை கூடுகிறது, விற்பனை குறைகிறது. எந்த நாளில் வருமானம் கூடுவது நிற்கும்? (R′ = 0 உள்ள இடம்.)",
  "t1.quot":"சராசரிச் செலவு C = (100 + {k}x²) ÷ x. x = {x} இல் C = {y}, C′ = {d}: வகுத்தல் விதி (u′v − uv′) ÷ v².",
  "t2.quot":"வரிசையும் கழித்தல் குறியும் கவனம்: முதலில் u′v, பின் − uv′, v² ஆல் வகு. மாற்றினால் விடையின் குறி மாறும்.",
  "t3.quot":"கேளுங்கள்: C′ = 0 எங்கே? அங்கே சராசரிச் செலவு குறைவு: தொழிற்சாலைக்குச் சிறந்த தொகுதி அளவு.",
  "t1.chain":"ஆரம் {k} cm/s வேகத்தில் கூடுகிறது, எனவே {x} s பிறகு r = {g} cm. பரப்பு A = πr² மாறு வீதம் dA/dt = 2πr × {k} = வினாடிக்கு {d} cm².",
  "t2.chain":"சங்கிலி விதி: சார்புக்குள் சார்பு. வெளிச் சார்பை வகையிடு (dA/dr = 2πr), உள்ளதை அப்படியே வை, பின் உள் வீதத்தால் பெருக்கு (dr/dt = {k}).",
  "t3.chain":"கேளுங்கள்: அலை சீரான வேகத்தில் பரவுகிறது. அப்படியிருக்க அதன் பரப்பு ஏன் மேலும் மேலும் வேகமாகக் கூடுகிறது?",
  "t1.impl":"x² + y² = L² எப்போதும் உண்மை, L = {k} m. அடி {x} m இல் இருந்தால் மேல் முனை y = {y} m, dy/dx = −x ÷ y = {d}.",
  "t2.impl":"உட்படு வகையிடல்: y ஐ x இன் சார்பாகக் கொண்டு இருபுறமும் x ஐப் பொறுத்து வகையிடு: 2x + 2y · dy/dx = 0. முதலில் y ஐக் காண வேண்டியதில்லை.",
  "t3.impl":"கேளுங்கள்: அடி வெளியே சறுக்கும்போது மேல் முனை ஏன் மேலும் வேகமாக விழுகிறது? y சிறிதானால் −x ÷ y என்ன ஆகும்?",
  "t1.itrig":"{k} m விளம்பரப் பலகையை {x} m தூரத்திலிருந்து: θ = tan⁻¹({k} ÷ x) = {y}°. பின்னே நடந்தால் θ மாறு வீதம் dθ/dx = மீட்டருக்கு {d} ரேடியன்.",
  "t2.itrig":"நேர்மாறு முக்கோணவியல் வகைக்கெழுக்கள்: d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²). u = {k} ÷ x எனக் கொண்டு சங்கிலி விதி −{k} ÷ (x² + {k}²) தருகிறது.",
  "t3.itrig":"கேளுங்கள்: அருகில் நின்றால் கோணம் ஏன் வேகமாக மாறுகிறது? புகைப்படக்காரர் எங்கே நிற்க வேண்டும்?",
  "t1.logd":"y = xˣ இல் x அடியிலும் அடுக்கிலும் உள்ளது, எனவே அடுக்கு விதியோ eˣ விதியோ பொருந்தாது. x = {x} இல்: y = {y}, y′ = {d}.",
  "t2.logd":"மடக்கை வகையிடல்: இருபுறமும் ln எடு, ln y = x ln x, பின் வகையிடு: y′ ÷ y = ln x + 1, எனவே y′ = xˣ(1 + ln x). நீண்ட பெருக்கல், வகுத்தல்களும் எளிதாகும்.",
  "t3.logd":"கேளுங்கள்: xˣ இன் சாய்வு எங்கே பூஜ்ஜியம்? (1 + ln x = 0 இலிருந்து x = 1 ÷ e ≈ 0.368: மிகத் தாழ்ந்த புள்ளி.)",
  "t1.param":"பந்தின் x, y இரண்டும் நேரம் t ஐச் சார்ந்தவை: {k} m/s வேகத்தில் 45° இல் உதைத்தது. t = {x} s இல் உயரம் {y} m, பாதையின் சாய்வு dy/dx = {d}.",
  "t2.param":"துணையலகு வடிவம்: dy/dx = (dy/dt) ÷ (dx/dt). y ஐ x இன் சூத்திரமாக எழுதத் தேவையில்லை: இரு வேகங்களை வகு.",
  "t3.param":"கேளுங்கள்: பாதையில் dy/dx = 0 எங்கே? (உச்சியில்: dy/dt = 0.) இறங்கும்போது சாய்வு மிகையா குறையா?",
  "t1.second":"s = {k}t² − t³/3. t = {x} s இல் வேகம் v = ds/dt = {d} m/s, முடுக்கம் a = d²s/dt² = {a} m/s².",
  "t2.second":"இரண்டாம் வரிசை வகைக்கெழு என்பது வகைக்கெழுவின் வகைக்கெழு: சாய்வே எவ்வளவு வேகமாக மாறுகிறது. f″ > 0 எனில் வரைபடம் மேலே வளையும் (∪), f″ < 0 எனில் கீழே (∩).",
  "t3.second":"கேளுங்கள்: a < 0 ஆனாலும் கார் முன்னே செல்கிறது. அதன் வேகத்துக்கு என்ன ஆகிறது? அது எங்கே நிற்கும்?",
  "t4":"வரைபடத்தில் சரிபார்: சிவப்புப் புள்ளியில் தொடுகோட்டின் சாய்வு {d}, அருகிலுள்ள இரு புள்ளிகளிலிருந்து சாய்வு {n}. இங்கே வளைவு {sg} செல்கிறது.",
  "c.up":"மேலே",
  "c.down":"கீழே",
  "q1.prod":"பலகையில்: R(t) = (10 + {k}t)(60 − 4t). பெருக்கல் விதியால் நாள் t = {x} இல் R′ காண்க.",
  "q1.quot":"பலகையில்: C(x) = (100 + {k}x²) ÷ x. வகுத்தல் விதியால் x = {x} இல் C′ காண்க.",
  "q1.chain":"பலகையில்: அலையின் ஆரம் r = {k}t cm. A = πr² எனில் t = {x} s இல் dA/dt காண்க.",
  "q1.impl":"பலகையில்: {k} m நீள ஏணி, x² + y² = {k}². அடி சுவரிலிருந்து {x} m இல் இருக்கும்போது dy/dx காண்க.",
  "q1.itrig":"பலகையில்: θ = tan⁻¹({k} ÷ x). x = {x} m இல் dθ/dx காண்க.",
  "q1.logd":"பலகையில்: மடக்கை வகையிடலால் x = {x} இல் y = xˣ இன் dy/dx காண்க.",
  "q1.param":"பலகையில்: {k} m/s வேகத்தில் 45° இல் உதைத்த பந்து (g = 9.8 m/s²). t = {x} s இல் அதன் பாதையின் dy/dx காண்க.",
  "q1.second":"பலகையில்: s = {k}t² − t³/3. t = {x} s இல் வேகம், முடுக்கம் காண்க.",
  "q.prod":"பெருக்கல் விதியால்: y = {f} க்கு x = {x} இல் dy/dx காண்க.",
  "q.quot":"வகுத்தல் விதியால்: y = {f} க்கு x = {x} இல் dy/dx காண்க.",
  "q.chain":"சங்கிலி விதியால்: y = {f} க்கு x = {x} இல் dy/dx காண்க.",
  "q.impl":"x² + y² = {r}. உட்படு வகையிடலால் ({a}, {b}) புள்ளியில் dy/dx காண்க.",
  "q.itrig":"x = {x} இல் {f} க்கு dy/dx காண்க.",
  "q.logd":"மடக்கை வகையிடலால்: x = {x} இல் {f} க்கு dy/dx காண்க.",
  "q.param":"x = {x}, y = {y}. t = {t} இல் dy/dx காண்க.",
  "q.second":"y = {f}. x = {x} இல் d²y/dx² காண்க."
 },
 kn:{
  "sw.st_prod":"ಒಂದು ಅಂಗಡಿಯ ಆದಾಯ = ಬೆಲೆ × ಮಾರಾಟದ ಸಂಖ್ಯೆ. ದಿನದ ಸಂಖ್ಯೆ {x}: ಬೆಲೆ {u}, ಮಾರಾಟವಾಗುವ ವಸ್ತುಗಳು {vv}. ಬೆಲೆ ದಿನಕ್ಕೆ {k} ಏರುತ್ತದೆ, ಮಾರಾಟ ದಿನಕ್ಕೆ 4 ಇಳಿಯುತ್ತದೆ.","sw.st_quot":"ಒಂದು ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಪ್ರತಿ ವಸ್ತುವಿನ ಸರಾಸರಿ ವೆಚ್ಚ = ಒಟ್ಟು ವೆಚ್ಚ ÷ ತಯಾರಾದ ವಸ್ತುಗಳು. {x} ವಸ್ತುಗಳನ್ನು ತಯಾರಿಸಿದರೆ ಸರಾಸರಿ {y}.","sw.st_chain":"ಕೊಳದಲ್ಲಿ ಒಂದು ಅಲೆ ಹರಡುತ್ತದೆ: ಅದರ ತ್ರಿಜ್ಯ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {k} cm ಬೆಳೆಯುತ್ತದೆ. {x} s ನಂತರ ತ್ರಿಜ್ಯ {gg} cm.","sw.st_impl":"{k} m ಏಣಿ ಗೋಡೆಗೆ ಒರಗಿದೆ. ಅದರ ಬುಡ ಗೋಡೆಯಿಂದ {x} m ದೂರದಲ್ಲಿ, ಮೇಲ್ತುದಿ {y} m ಎತ್ತರದಲ್ಲಿ ಇವೆ.","sw.st_itrig":"{k} m ಎತ್ತರದ ಫಲಕವನ್ನು {x} m ದೂರದಿಂದ ನೋಡುತ್ತೀರಿ. ಅದರ ಮೇಲ್ತುದಿಯವರೆಗಿನ ಕೋನ {deg}°.","sw.st_logd":"y = x ನ x ಘಾತ ಎಂಬ ನಿಯಮದಲ್ಲಿ x ಎರಡು ಕಡೆ ಇದೆ. x = {x} ನಲ್ಲಿ y = {y}.","sw.st_param":"ಒಂದು ಫುಟ್‌ಬಾಲನ್ನು {s3} m/s ವೇಗದಲ್ಲಿ 45° ನಲ್ಲಿ ಒದೆಯಲಾಗುತ್ತದೆ. {x} s ನಂತರ ಅದರ ಎತ್ತರ {y} m.","sw.st_second":"ಒಂದು ಕಾರಿನ ದೂರ s = {k}t² − t³ ÷ 3. t = {x} s ನೋಡೋಣ.","sw.st_inv":"{x} m/s ವೇಗದಲ್ಲಿ ಹೋಗುತ್ತಿರುವ ಕಾರು ಬ್ರೇಕ್ ಹಾಕಿ {b} m ಜಾರುತ್ತದೆ. ಪೊಲೀಸರು ಜಾರಿದ ದೂರದಿಂದ ಹಿಂದಕ್ಕೆ ಲೆಕ್ಕಹಾಕಿ ವೇಗ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.","sw.clamp":"(ಸ್ಲೈಡರ್ ಅನ್ನು ಅನುಮತಿಸಿದ ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಇಡಲಾಗಿದೆ.)","sw.idea_prod":"ಬದಲಾಗುವ ಎರಡು ಪರಿಮಾಣಗಳನ್ನು <b>ಗುಣಿಸಿದಾಗ</b> <b>ಗುಣಲಬ್ಧ ನಿಯಮ</b> ಬಳಸಿ: (ಮೊದಲನೆಯದರ ಬದಲಾವಣೆ) × ಎರಡನೆಯದು + ಮೊದಲನೆಯದು × (ಎರಡನೆಯದರ ಬದಲಾವಣೆ).","sw.idea_quot":"ಬದಲಾಗುವ ಒಂದು ಪರಿಮಾಣವನ್ನು ಇನ್ನೊಂದರಿಂದ <b>ಭಾಗಿಸಿದಾಗ</b> <b>ಭಾಗಲಬ್ಧ ನಿಯಮ</b> ಬಳಸಿ: (ಮೇಲಿನದು′ × ಕೆಳಗಿನದು − ಮೇಲಿನದು × ಕೆಳಗಿನದು′) ÷ ಕೆಳಗಿನದು².","sw.idea_chain":"ಒಂದು ಬದಲಾವಣೆ ಇನ್ನೊಂದನ್ನು ನಡೆಸುತ್ತದೆ (ಸಮಯ → ತ್ರಿಜ್ಯ → ವಿಸ್ತೀರ್ಣ). <b>ಸರಪಳಿ ನಿಯಮ</b> ದರಗಳನ್ನು ಗುಣಿಸುತ್ತದೆ: ಪ್ರತಿ cm ಗೆ ವಿಸ್ತೀರ್ಣ × ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ cm.","sw.idea_impl":"ಏಣಿಯ ಉದ್ದ ಎಂದಿಗೂ ಬದಲಾಗುವುದಿಲ್ಲ: x² + y² = {k2}. ಅದರ ಎರಡೂ ಬದಿಗಳನ್ನು ಅವಕಲಿಸಿದರೆ ಇಳಿಜಾರು −x ÷ y ಸಿಗುತ್ತದೆ.","sw.idea_itrig":"ಕೋನ tan⁻¹(ಎತ್ತರ ÷ ದೂರ). ಅದರ ಬದಲಾವಣೆಯ ದರ ವಿಲೋಮ ಟ್ಯಾಂಜೆಂಟ್ ನಿಯಮವನ್ನು ಬಳಸುತ್ತದೆ.","sw.idea_logd":"ಮೊದಲು ಲಘುಗಣಕ ತೆಗೆದುಕೊಳ್ಳಿ: ln y = x × ln x. ನಂತರ ಇಳಿಜಾರು y × (1 + ln x).","sw.idea_param":"ಅಡ್ಡ (x) ಮತ್ತು ಮೇಲೆ (y) ಎರಡೂ ಸಮಯವನ್ನು ಅವಲಂಬಿಸಿವೆ. ದಾರಿಯ ಇಳಿಜಾರು = (ಮೇಲ್ಮುಖ ವೇಗ) ÷ (ಅಡ್ಡ ವೇಗ).","sw.idea_second":"ಮೊದಲ ಅವಕಲಜ ವೇಗವನ್ನು ಕೊಡುತ್ತದೆ; ಮತ್ತೆ ಮಾಡಿದರೆ (<b>ಎರಡನೇ ಅವಕಲಜ</b>) ವೇಗೋತ್ಕರ್ಷ ಸಿಗುತ್ತದೆ.","sw.idea_inv":"ಜಾರುವಿಕೆ = ವೇಗ² ÷ {k}. ಹಿಂದಿನ ನಿಯಮದ (ವಿಲೋಮ) ಇಳಿಜಾರು 1 ÷ (ಮುಂದಿನ ನಿಯಮದ ಇಳಿಜಾರು).","sw.prodUp":"{k} × {vv} + {u} × (−4) = ದಿನಕ್ಕೆ <b>{D}</b>. ಆದಾಯ ಹೆಚ್ಚುತ್ತಿದೆ.","sw.prodDown":"{k} × {vv} + {u} × (−4) = ದಿನಕ್ಕೆ <b>{D}</b>. ಆದಾಯ ಕಡಿಮೆಯಾಗುತ್ತಿದೆ.","sw.prodFlat":"{k} × {vv} + {u} × (−4) = ದಿನಕ್ಕೆ <b>{D}</b>. ಈಗ ಆದಾಯ ಸ್ಥಿರವಾಗಿದೆ.","sw.quotDown":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. ಹೆಚ್ಚು ತಯಾರಿಸಿದರೆ ಸರಾಸರಿ ವೆಚ್ಚ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.quotUp":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. ಈಗ ಹೆಚ್ಚು ತಯಾರಿಸಿದರೆ ಸರಾಸರಿ ವೆಚ್ಚ ಹೆಚ್ಚುತ್ತದೆ.","sw.quotFlat":"({du} × {x} − {u}) ÷ {xx} = <b>{D}</b>. ಇದೇ ಅತಿ ಅಗ್ಗದ ಬಿಂದು.","sw.c_chain":"2 × π × {gg} × {k} = <b>ಸೆಕೆಂಡಿಗೆ {D} cm²</b>: ವಿಸ್ತೀರ್ಣ ಇನ್ನಷ್ಟು ಇನ್ನಷ್ಟು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.c_impl":"−{x} ÷ {y} = <b>{D}</b>: ಬುಡ ಹೊರಗೆ ಜಾರಿದಂತೆ, ಮೇಲ್ತುದಿ ಕೆಳಗೆ ಜಾರುತ್ತದೆ.","sw.c_itrig":"−{k} ÷ ({x}² + {k}²) = ಮೀಟರಿಗೆ <b>{D}</b> ರೇಡಿಯನ್: ಹಿಂದೆ ಸರಿದರೆ ಕೋನ ಚಿಕ್ಕದಾಗುತ್ತದೆ.","sw.c_logd":"{y4} × (1 + {ln}) = <b>{D}</b>.","sw.paramUp":"{dy} ÷ {dx} = <b>{D}</b>. ಚೆಂಡು ಇನ್ನೂ ಮೇಲೆ ಹೋಗುತ್ತಿದೆ.","sw.paramDown":"{dy} ÷ {dx} = <b>{D}</b>. ಚೆಂಡು ಕೆಳಗೆ ಬರುತ್ತಿದೆ.","sw.paramFlat":"{dy} ÷ {dx} = <b>{D}</b>. ಚೆಂಡು ತನ್ನ ಅತಿ ಎತ್ತರದ ಬಿಂದುವಿನಲ್ಲಿದೆ.","sw.c_second":"ವೇಗ = {k22} × {x} − {x}² = <b>{d1} m/s</b>; ವೇಗೋತ್ಕರ್ಷ = {k22} − 2 × {x} = <b>{d2} m/s²</b>.","sw.c_inv":"ಮುಂದಿನ ಇಳಿಜಾರು = 2 × {x} ÷ {k} = {D}; ಹಿಂದಿನ ಇಳಿಜಾರು = 1 ÷ {D} = <b>{inv}</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: x ಸ್ಲೈಡರ್ ಸರಿಸಿ, ನಕ್ಷೆಯಲ್ಲಿ ಇಳಿಜಾರಿನ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "r.inv":"ವಿಲೋಮ ಫಲನದ ಅವಕಲಜ","k.inv":"ರಸ್ತೆಯ ಹಿಡಿತ k","x.inv":"ವೇಗ a = v (m/s)","f.inv":"ಜಾರು ಗುರುತಿನ ಉದ್ದ b = v² ÷ k (m)","d.inv":"f′(a) = 2a ÷ k","t1.inv":"v = {x} m/s ವೇಗದ ಕಾರು ಬ್ರೇಕ್ ಹಾಕಿ d = v² ÷ {k} = {b} m ಜಾರುತ್ತದೆ. ಪೊಲೀಸರು ವಿಲೋಮ v = √({k}d) ಬಳಸಿ ಗುರುತಿನ ಉದ್ದದಿಂದ ವೇಗ ಹೇಳುತ್ತಾರೆ.","t2.inv":"f ಮತ್ತು f⁻¹, y = x ನಲ್ಲಿ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬಗಳು: f ಮೇಲಿನ ಬಿಂದು (a, b), f⁻¹ ಮೇಲಿನ (b, a) ಗೆ ಹೊಂದುತ್ತದೆ. ಕನ್ನಡಿ ಏರಿಕೆ ಮತ್ತು ಓಟವನ್ನು ಅದಲುಬದಲು ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಳಿಜಾರುಗಳು ತಿರುಗುತ್ತವೆ: f′(a) = {d}, (f⁻¹)′(b) = 1 ÷ {d} = {i}.","t3.inv":"ಕೇಳಿ: f′ = 0 ಆಗುವಲ್ಲಿ (f⁻¹)′ ಗೆ ಏನಾಗುತ್ತದೆ? (f ನ ಸ್ಪರ್ಶಕ ಸಮತಲ, ಆದ್ದರಿಂದ ಪ್ರತಿಬಿಂಬ ಸ್ಪರ್ಶಕ ಲಂಬ: ಅಲ್ಲಿ ಅವಕಲಜ ಇಲ್ಲ, 0 ನಲ್ಲಿ √x ಹಾಗೆ.)","q1.inv":"ಫಲಕದಲ್ಲಿ: ಜಾರು ಉದ್ದ d = v² ÷ {k}. v = {x} m/s ನಲ್ಲಿ d ಮತ್ತು dd/dv ಕಂಡುಹಿಡಿದು, ಆ d ನಲ್ಲಿ ವಿಲೋಮ v = √({k}d) ನ ಇಳಿಜಾರು ಕಂಡುಹಿಡಿಯಿರಿ.","q.inv":"f(x) = {f}. x = {b} ನಲ್ಲಿ f⁻¹ ನ ಅವಕಲಜ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "tinv":"ವಿಲೋಮ ಫಲನಗಳು: f⁻¹ ನಕ್ಷೆ y = x ನಲ್ಲಿ f ನ ಪ್ರತಿಬಿಂಬ, ಆದ್ದರಿಂದ ಇಳಿಜಾರುಗಳು ತಿರುಗುತ್ತವೆ: b = f(a) ಆದರೆ (f⁻¹)′(b) = 1 ÷ f′(a). ಉದಾ: (sin⁻¹ x)′ = 1 ÷ √(1 − x²), (ln x)′ = 1 ÷ x ಈ ನಿಯಮದಿಂದಲೇ ಬರುತ್ತವೆ.","qinv":"f(x) = x³ + x. x = {b} ನಲ್ಲಿ f⁻¹ ನ ಅವಕಲಜ ಕಂಡುಹಿಡಿಯಿರಿ.","sinv1":"f({a}) = {b}, ಆದ್ದರಿಂದ f⁻¹({b}) = {a}.",
  "ex.factory":"🏭 ಕಾರ್ಖಾನೆ: ಪ್ರತಿ ಘಟಕದ ಸರಾಸರಿ ವೆಚ್ಚ",
  "name":"ಅವಕಲನ ನಿಯಮಗಳು: ಗುಣಲಬ್ಧ, ಭಾಗಲಬ್ಧ, ಸರಪಳಿ, ಅವ್ಯಕ್ತ, ಪ್ರಾಚಲ ಮತ್ತು ಎರಡನೇ ಅವಕಲಜ",
  "fsub":"ಗುಣಲಬ್ಧ: (uv)′ = u′v + uv′ · ಭಾಗಲಬ್ಧ: (u/v)′ = (u′v − uv′) ÷ v² · ಸರಪಳಿ: dy/dx = dy/du · du/dx",
  "idea":"ದೊಡ್ಡ ಫಲನಗಳು ಚಿಕ್ಕವನ್ನು ಗುಣಿಸಿ, ಭಾಗಿಸಿ, ಒಂದರೊಳಗೆ ಇನ್ನೊಂದನ್ನು ಇಟ್ಟು ಆಗುತ್ತವೆ. ಪ್ರತಿ ವಿಧಾನಕ್ಕೂ ತನ್ನದೇ ನಿಯಮ ಇದೆ; ಆದ್ದರಿಂದ ಯಾವುದನ್ನಾದರೂ ಹಂತ ಹಂತವಾಗಿ ಅವಕಲಿಸಿ ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರಿನಿಂದ ಪರೀಕ್ಷಿಸಬಹುದು.",
  "p.rule":"ನಿಯಮ",
  "p.k":"k: ಸೂತ್ರದ ಸಂಖ್ಯೆ",
  "p.x":"x (ಅಥವಾ t): ಬಿಂದು",
  "ex.shop":"🏪 ಅಂಗಡಿಯ ಆದಾಯ: ಬೆಲೆ × ಮಾರಾಟ",
  "ex.ripple":"💧 ಕೊಳದಲ್ಲಿ ಹರಡುವ ಅಲೆ",
  "ex.ladder":"🪜 ಗೋಡೆಯಿಂದ ಜಾರುವ ಏಣಿ",
  "ex.ball":"⚽ ಒದ್ದ ಫುಟ್‌ಬಾಲ್‌ನ ಪಥ",
  "r.prod":"ಗುಣಲಬ್ಧ ನಿಯಮ",
  "r.quot":"ಭಾಗಲಬ್ಧ ನಿಯಮ",
  "r.chain":"ಸರಪಳಿ ನಿಯಮ",
  "r.impl":"ಅವ್ಯಕ್ತ ಅವಕಲನ",
  "r.itrig":"ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ ಅವಕಲಜ",
  "r.logd":"ಲಘುಗಣಕೀಯ ಅವಕಲನ",
  "r.param":"ಪ್ರಾಚಲ ರೂಪ",
  "r.second":"ಎರಡನೇ ಕ್ರಮದ ಅವಕಲಜ",
  "k.prod":"ದಿನಕ್ಕೆ ಬೆಲೆ ಏರಿಕೆ k",
  "k.quot":"ವೆಚ್ಚದ ಗುಣಕ k",
  "k.chain":"ಅಲೆಯ ವೇಗ k (cm/s)",
  "k.impl":"ಏಣಿಯ ಉದ್ದ L (m)",
  "k.itrig":"ಜಾಹೀರಾತು ಫಲಕದ ಎತ್ತರ h (m)",
  "k.logd":"k",
  "k.param":"ಒದೆತದ ವೇಗ u = 3k (m/s)",
  "k.second":"s = kt² − t³/3 ರಲ್ಲಿ k",
  "x.prod":"ದಿನ t",
  "x.quot":"ವಸ್ತುಗಳು x (ನೂರುಗಳಲ್ಲಿ)",
  "x.chain":"ಸಮಯ t (s)",
  "x.impl":"ಪಾದದ ದೂರ x (m)",
  "x.itrig":"ದೂರ x (m)",
  "x.logd":"x",
  "x.param":"ಸಮಯ t (s)",
  "x.second":"ಸಮಯ t (s)",
  "f.prod":"ಆದಾಯ R = u · v",
  "f.quot":"ಸರಾಸರಿ ವೆಚ್ಚ C",
  "f.chain":"ವಿಸ್ತೀರ್ಣ A (cm²)",
  "f.impl":"ಮೇಲ್ತುದಿಯ ಎತ್ತರ y (m)",
  "f.itrig":"ಕೋನ θ",
  "f.logd":"y = xˣ",
  "f.param":"ಚೆಂಡಿನ ಎತ್ತರ y (m)",
  "f.second":"ದೂರ s (m)",
  "d.prod":"R′ = u′v + uv′",
  "d.quot":"C′ = (u′v − uv′) ÷ v²",
  "d.chain":"dA/dt = dA/dr · dr/dt",
  "d.impl":"dy/dx = −x ÷ y",
  "d.itrig":"dθ/dx (ಮೀಟರ್‌ಗೆ ರೇಡಿಯನ್)",
  "d.logd":"y′ = xˣ(1 + ln x)",
  "d.param":"dy/dx = (dy/dt) ÷ (dx/dt)",
  "d.second":"v = ds/dt",
  "v.num":"ಇಳಿಜಾರು ಪರೀಕ್ಷೆ (f(x + h) − f(x − h)) ÷ 2h",
  "v.clamp":"ಪ್ರದೇಶದೊಳಗೆ ಇಡಲಾಗಿದೆ",
  "t1.prod":"ಆದಾಯ = ಬೆಲೆ × ಮಾರಾಟ. {x}ನೇ ದಿನ ಬೆಲೆ {u}, ಮಾರಾಟ {v}. ಎರಡೂ ಬದಲಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ R′ = u′v + uv′ = ದಿನಕ್ಕೆ {d} ರೂಪಾಯಿ.",
  "t2.prod":"ಎರಡು ಪದಗಳು ಏಕೆ? u × v ಆಯತವನ್ನು ಊಹಿಸಿ: u ಹೆಚ್ಚಿದರೆ u′v ಪಟ್ಟಿ, v ಬದಲಾದರೆ uv′ ಪಟ್ಟಿ ಸೇರುತ್ತದೆ. ಮೂಲೆಯ ಚಿಕ್ಕ ಭಾಗ u′v′ ಲೆಕ್ಕಕ್ಕೆ ಬರುವುದಿಲ್ಲ.",
  "t3.prod":"ಕೇಳಿ: ಬೆಲೆ ಏರುತ್ತದೆ, ಮಾರಾಟ ಇಳಿಯುತ್ತದೆ. ಯಾವ ದಿನ ಆದಾಯ ಏರುವುದು ನಿಲ್ಲುತ್ತದೆ? (R′ = 0 ಇರುವಲ್ಲಿ.)",
  "t1.quot":"ಸರಾಸರಿ ವೆಚ್ಚ C = (100 + {k}x²) ÷ x. x = {x} ನಲ್ಲಿ C = {y}, C′ = {d}: ಭಾಗಲಬ್ಧ ನಿಯಮ (u′v − uv′) ÷ v².",
  "t2.quot":"ಕ್ರಮ ಮತ್ತು ಋಣ ಚಿಹ್ನೆ ಗಮನಿಸಿ: ಮೊದಲು u′v, ನಂತರ − uv′, v² ಇಂದ ಭಾಗಿಸಿ. ಅದಲುಬದಲು ಮಾಡಿದರೆ ಉತ್ತರದ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ.",
  "t3.quot":"ಕೇಳಿ: C′ = 0 ಎಲ್ಲಿ? ಅಲ್ಲಿ ಸರಾಸರಿ ವೆಚ್ಚ ಕನಿಷ್ಠ: ಕಾರ್ಖಾನೆಗೆ ಉತ್ತಮ ತಂಡದ ಗಾತ್ರ.",
  "t1.chain":"ತ್ರಿಜ್ಯ {k} cm/s ಇಂದ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ {x} s ನಂತರ r = {g} cm. ವಿಸ್ತೀರ್ಣ A = πr² ನ ದರ dA/dt = 2πr × {k} = ಸೆಕೆಂಡಿಗೆ {d} cm².",
  "t2.chain":"ಸರಪಳಿ ನಿಯಮ: ಫಲನದೊಳಗೆ ಫಲನ. ಹೊರಗಿನದನ್ನು ಅವಕಲಿಸಿ (dA/dr = 2πr), ಒಳಗಿನದನ್ನು ಹಾಗೆಯೇ ಇಟ್ಟು, ಒಳಗಿನ ದರದಿಂದ ಗುಣಿಸಿ (dr/dt = {k}).",
  "t3.chain":"ಕೇಳಿ: ಅಲೆ ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಹರಡುತ್ತದೆ. ಆದರೂ ಅದರ ವಿಸ್ತೀರ್ಣ ಇನ್ನೂ ಇನ್ನೂ ವೇಗವಾಗಿ ಏಕೆ ಬೆಳೆಯುತ್ತದೆ?",
  "t1.impl":"x² + y² = L² ಯಾವಾಗಲೂ ಸತ್ಯ, L = {k} m. ಪಾದ {x} m ನಲ್ಲಿದ್ದರೆ ಮೇಲ್ತುದಿ y = {y} m, dy/dx = −x ÷ y = {d}.",
  "t2.impl":"ಅವ್ಯಕ್ತ ಅವಕಲನ: y ಅನ್ನು x ನ ಫಲನವೆಂದು ಭಾವಿಸಿ ಎರಡೂ ಬದಿಗಳನ್ನು x ಗೆ ಸಂಬಂಧಿಸಿ ಅವಕಲಿಸಿ: 2x + 2y · dy/dx = 0. ಮೊದಲು y ಕಂಡುಹಿಡಿಯಬೇಕಿಲ್ಲ.",
  "t3.impl":"ಕೇಳಿ: ಪಾದ ಹೊರಗೆ ಜಾರಿದಂತೆ ಮೇಲ್ತುದಿ ಇನ್ನೂ ವೇಗವಾಗಿ ಏಕೆ ಬೀಳುತ್ತದೆ? y ಚಿಕ್ಕದಾದಾಗ −x ÷ y ಏನಾಗುತ್ತದೆ?",
  "t1.itrig":"{k} m ಜಾಹೀರಾತು ಫಲಕವನ್ನು {x} m ದೂರದಿಂದ: θ = tan⁻¹({k} ÷ x) = {y}°. ಹಿಂದೆ ನಡೆದರೆ θ ನ ದರ dθ/dx = ಮೀಟರ್‌ಗೆ {d} ರೇಡಿಯನ್.",
  "t2.itrig":"ವಿಲೋಮ ತ್ರಿಕೋನಮಿತೀಯ ಅವಕಲಜಗಳು: d/dx sin⁻¹x = 1 ÷ √(1 − x²), d/dx cos⁻¹x = −1 ÷ √(1 − x²), d/dx tan⁻¹x = 1 ÷ (1 + x²). u = {k} ÷ x ಇಟ್ಟು ಸರಪಳಿ ನಿಯಮ −{k} ÷ (x² + {k}²) ನೀಡುತ್ತದೆ.",
  "t3.itrig":"ಕೇಳಿ: ಹತ್ತಿರ ನಿಂತಾಗ ಕೋನ ಏಕೆ ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ? ಛಾಯಾಗ್ರಾಹಕ ಎಲ್ಲಿ ನಿಲ್ಲಬೇಕು?",
  "t1.logd":"y = xˣ ನಲ್ಲಿ x ಆಧಾರದಲ್ಲೂ ಘಾತದಲ್ಲೂ ಇದೆ, ಆದ್ದರಿಂದ ಘಾತ ನಿಯಮವಾಗಲಿ eˣ ನಿಯಮವಾಗಲಿ ಹೊಂದುವುದಿಲ್ಲ. x = {x} ನಲ್ಲಿ: y = {y}, y′ = {d}.",
  "t2.logd":"ಲಘುಗಣಕೀಯ ಅವಕಲನ: ಎರಡೂ ಬದಿ ln ತೆಗೆದುಕೊಳ್ಳಿ, ln y = x ln x, ನಂತರ ಅವಕಲಿಸಿ: y′ ÷ y = ln x + 1, ಆದ್ದರಿಂದ y′ = xˣ(1 + ln x). ಉದ್ದದ ಗುಣಲಬ್ಧ, ಭಾಗಲಬ್ಧಗಳೂ ಸುಲಭ.",
  "t3.logd":"ಕೇಳಿ: xˣ ನ ಇಳಿಜಾರು ಸೊನ್ನೆ ಎಲ್ಲಿ? (1 + ln x = 0 ಇಂದ x = 1 ÷ e ≈ 0.368: ಅತ್ಯಂತ ಕೆಳಗಿನ ಬಿಂದು.)",
  "t1.param":"ಚೆಂಡಿನ x ಮತ್ತು y ಎರಡೂ ಸಮಯ t ಮೇಲೆ ಅವಲಂಬಿತ: {k} m/s ನಲ್ಲಿ 45° ಕೋನದಲ್ಲಿ ಒದೆಯಲಾಗಿದೆ. t = {x} s ನಲ್ಲಿ ಎತ್ತರ {y} m, ಪಥದ ಇಳಿಜಾರು dy/dx = {d}.",
  "t2.param":"ಪ್ರಾಚಲ ರೂಪ: dy/dx = (dy/dt) ÷ (dx/dt). y ಅನ್ನು x ನ ಸೂತ್ರವಾಗಿ ಬರೆಯಬೇಕಿಲ್ಲ: ಎರಡು ವೇಗಗಳನ್ನು ಭಾಗಿಸಿ.",
  "t3.param":"ಕೇಳಿ: ಪಥದಲ್ಲಿ dy/dx = 0 ಎಲ್ಲಿ? (ತುದಿಯಲ್ಲಿ: dy/dt = 0.) ಕೆಳಗೆ ಬರುವಾಗ ಇಳಿಜಾರು ಧನವೇ ಋಣವೇ?",
  "t1.second":"s = {k}t² − t³/3. t = {x} s ನಲ್ಲಿ ವೇಗ v = ds/dt = {d} m/s, ವೇಗೋತ್ಕರ್ಷ a = d²s/dt² = {a} m/s².",
  "t2.second":"ಎರಡನೇ ಅವಕಲಜ ಎಂದರೆ ಅವಕಲಜದ ಅವಕಲಜ: ಇಳಿಜಾರು ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ. f″ > 0 ಆದರೆ ನಕ್ಷೆ ಮೇಲೆ ಬಾಗುತ್ತದೆ (∪), f″ < 0 ಆದರೆ ಕೆಳಗೆ (∩).",
  "t3.second":"ಕೇಳಿ: a < 0 ಆದರೂ ಕಾರು ಮುಂದೆ ಸಾಗುತ್ತದೆ. ಅದರ ವೇಗಕ್ಕೆ ಏನಾಗುತ್ತಿದೆ? ಅದು ಎಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ?",
  "t4":"ನಕ್ಷೆಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ: ಕೆಂಪು ಬಿಂದುವಿನಲ್ಲಿ ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು {d}, ಹತ್ತಿರದ ಎರಡು ಬಿಂದುಗಳಿಂದ ಇಳಿಜಾರು {n}. ಇಲ್ಲಿ ವಕ್ರ {sg} ಸಾಗುತ್ತಿದೆ.",
  "c.up":"ಮೇಲೆ",
  "c.down":"ಕೆಳಗೆ",
  "q1.prod":"ಫಲಕದಲ್ಲಿ: R(t) = (10 + {k}t)(60 − 4t). ಗುಣಲಬ್ಧ ನಿಯಮದಿಂದ ದಿನ t = {x} ರಂದು R′ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.quot":"ಫಲಕದಲ್ಲಿ: C(x) = (100 + {k}x²) ÷ x. ಭಾಗಲಬ್ಧ ನಿಯಮದಿಂದ x = {x} ನಲ್ಲಿ C′ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.chain":"ಫಲಕದಲ್ಲಿ: ಅಲೆಯ ತ್ರಿಜ್ಯ r = {k}t cm. A = πr² ಆದರೆ t = {x} s ನಲ್ಲಿ dA/dt ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.impl":"ಫಲಕದಲ್ಲಿ: {k} m ಉದ್ದದ ಏಣಿ, x² + y² = {k}². ಪಾದ ಗೋಡೆಯಿಂದ {x} m ಇದ್ದಾಗ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.itrig":"ಫಲಕದಲ್ಲಿ: θ = tan⁻¹({k} ÷ x). x = {x} m ನಲ್ಲಿ dθ/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.logd":"ಫಲಕದಲ್ಲಿ: ಲಘುಗಣಕೀಯ ಅವಕಲನದಿಂದ x = {x} ನಲ್ಲಿ y = xˣ ನ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.param":"ಫಲಕದಲ್ಲಿ: {k} m/s ನಲ್ಲಿ 45° ಕೋನದಲ್ಲಿ ಒದ್ದ ಚೆಂಡು (g = 9.8 m/s²). t = {x} s ನಲ್ಲಿ ಅದರ ಪಥದ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.second":"ಫಲಕದಲ್ಲಿ: s = {k}t² − t³/3. t = {x} s ನಲ್ಲಿ ವೇಗ ಮತ್ತು ವೇಗೋತ್ಕರ್ಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.prod":"ಗುಣಲಬ್ಧ ನಿಯಮದಿಂದ: y = {f} ಗೆ x = {x} ನಲ್ಲಿ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.quot":"ಭಾಗಲಬ್ಧ ನಿಯಮದಿಂದ: y = {f} ಗೆ x = {x} ನಲ್ಲಿ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.chain":"ಸರಪಳಿ ನಿಯಮದಿಂದ: y = {f} ಗೆ x = {x} ನಲ್ಲಿ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.impl":"x² + y² = {r}. ಅವ್ಯಕ್ತ ಅವಕಲನದಿಂದ ({a}, {b}) ಬಿಂದುವಿನಲ್ಲಿ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.itrig":"x = {x} ನಲ್ಲಿ {f} ಗೆ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.logd":"ಲಘುಗಣಕೀಯ ಅವಕಲನದಿಂದ: x = {x} ನಲ್ಲಿ {f} ಗೆ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.param":"x = {x}, y = {y}. t = {t} ನಲ್ಲಿ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q.second":"y = {f}. x = {x} ನಲ್ಲಿ d²y/dx² ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{rinvw:["derivative of the inverse","derivative of an inverse","derivative of inverse function","inverse function rule","(f⁻¹)′"],rinv:["derivative of the inverse","derivative of an inverse","derivative of inverse function","inverse function rule","(f⁻¹)′","f⁻¹","reflection in y = x"],law:["product rule","quotient rule","chain rule","implicit differentiation","parametric differentiation","logarithmic differentiation","second derivative","second order derivative","derivative of composite","derivative of inverse trig","derivative of tan inverse","derivative of sin inverse"],
    ex:{shop:["shop price","revenue","price rising"],ripple:["ripple","pond"],ladder:["ladder","sliding"],ball:["football","kicked","ball kicked"],factory:["factory","average cost","per unit"]},
    param:{k:["k"],x:["point"]},
    drw:["product rule","quotient rule","chain rule","implicit","parametric","logarithmic differentiation","second derivative","d²y/dx²","tan inverse","sin inverse","x^x"],
    rprod:["product rule","derivative of a product","derivative of the product","product of two functions"],rquot:["quotient rule","derivative of a quotient","derivative of the quotient","quotient of two functions"],rchain:["chain rule","composite"],rimpl:["implicit"],ritrig:["inverse","tan⁻¹","sin⁻¹","cos⁻¹"],rlogd:["logarithmic differentiation","x^x","xˣ"],rparam:["parametric"],rsecond:["second derivative","second order","d²"],
    xw:["day ","at x =","x =","t =","after ","foot ","distance of ","at t ="]},
  es:{rinvw:["derivada de la inversa","derivada de la función inversa","derivada de una función inversa"],rinv:["derivada de la inversa","derivada de la función inversa","derivada de una función inversa","f⁻¹"],law:["regla del producto","regla del cociente","regla de la cadena","derivada implícita","derivada paramétrica","derivación logarítmica","segunda derivada","derivada de la tangente inversa"],
    ex:{shop:["precio sube","ingresos","tienda"],ripple:["onda","estanque"],ladder:["escalera","resbala"],ball:["balón","pateado"],factory:["fábrica","costo medio","coste medio"]},
    param:{x:["punto"]},
    drw:["regla del producto","regla del cociente","regla de la cadena","implícita","paramétrica","derivación logarítmica","segunda derivada"],
    rprod:["regla del producto"],rquot:["regla del cociente"],rchain:["regla de la cadena"],rimpl:["implícita"],ritrig:["inversa"],rlogd:["logarítmica"],rparam:["paramétrica"],rsecond:["segunda derivada"],
    xw:["el día ","después de "]},
  hi:{rinvw:["प्रतिलोम फलन का अवकलज","प्रतिलोम फलन के अवकलज"],rinv:["प्रतिलोम फलन का अवकलज","प्रतिलोम फलन के अवकलज","f⁻¹"],law:["गुणनफल नियम","भागफल नियम","श्रृंखला नियम","अस्पष्ट फलन का अवकलन","प्राचलिक अवकलन","प्राचलिक रूप","लघुगणकीय अवकलन","द्वितीय कोटि का अवकलज"],
    ex:{shop:["दुकान","दाम"],ripple:["लहर","तालाब"],ladder:["सीढ़ी","फिसल"],ball:["फ़ुटबॉल","किक"],factory:["कारखान","औसत लागत"]},
    param:{x:["बिंदु"]},
    drw:["गुणनफल नियम","भागफल नियम","श्रृंखला नियम","अस्पष्ट फलन","प्राचलिक","लघुगणकीय अवकलन","द्वितीय कोटि का अवकलज"],
    rprod:["गुणनफल नियम"],rquot:["भागफल नियम"],rchain:["श्रृंखला नियम"],rimpl:["अस्पष्ट"],ritrig:["प्रतिलोम"],rlogd:["लघुगणकीय अवकलन"],rparam:["प्राचलिक"],rsecond:["द्वितीय कोटि"],
    xw:[", दिन "]},
  te:{rinvw:["విలోమ ప్రమేయ అవకలజ","విలోమ ప్రమేయం అవకలజ"],rinv:["విలోమ ప్రమేయ అవకలజ","విలోమ ప్రమేయం అవకలజ","f⁻¹"],law:["లబ్ధ నియమం","భాగఫల నియమం","గొలుసు నియమం","అవ్యక్త అవకలనం","పరామితీయ అవకలనం","సంవర్గమాన అవకలనం","రెండో అవకలజం"],
    ex:{shop:["దుకాణం","ధర"],ripple:["అల","చెరువు"],ladder:["నిచ్చెన","జారే"],ball:["బంతిని","తన్నారు"],factory:["కర్మాగార","సగటు ఖర్చు"]},
    param:{x:["బిందువు"]},
    drw:["లబ్ధ నియమం","భాగఫల నియమం","గొలుసు నియమం","అవ్యక్త అవకలన","పరామితీయ అవకలన","సంవర్గమాన అవకలన","రెండో అవకలజ"],
    rprod:["లబ్ధ నియమం"],rquot:["భాగఫల నియమం"],rchain:["గొలుసు నియమం"],rimpl:["అవ్యక్త"],ritrig:["విలోమ"],rlogd:["సంవర్గమాన అవకలన"],rparam:["పరామితీయ"],rsecond:["రెండో అవకలజ"],
    xw:["రోజు "]},
  ta:{rinvw:["நேர்மாறுச் சார்பின் வகைக்கெழு","நேர்மாறு சார்பின் வகைக்கெழு"],rinv:["நேர்மாறுச் சார்பின் வகைக்கெழு","நேர்மாறு சார்பின் வகைக்கெழு","f⁻¹"],law:["பெருக்கல் விதி","வகுத்தல் விதி","சங்கிலி விதி","உட்படு வகையிடல்","துணையலகு வகையிடல்","மடக்கை வகையிடல்","இரண்டாம் வரிசை வகைக்கெழு"],
    ex:{shop:["கடை","விலை"],ripple:["அலை","குளம்","குளத்தில்"],ladder:["ஏணி","சறுக்கு"],ball:["கால்பந்து","உதை"],factory:["தொழிற்சாலை","சராசரி செலவு"]},
    param:{x:["புள்ளி"]},
    drw:["பெருக்கல் விதி","வகுத்தல் விதி","சங்கிலி விதி","உட்படு வகையிடல்","துணையலகு","மடக்கை வகையிடல்","இரண்டாம் வரிசை வகைக்கெழு","tan⁻¹ இன் வகைக்கெழு"],
    rprod:["பெருக்கல் விதி"],rquot:["வகுத்தல் விதி"],rchain:["சங்கிலி விதி"],rimpl:["உட்படு"],ritrig:["நேர்மாறு"],rlogd:["மடக்கை வகையிடல்"],rparam:["துணையலகு"],rsecond:["இரண்டாம் வரிசை"],
    xw:["தூரம் ","நாள் "]},
  kn:{rinvw:["ವಿಲೋಮ ಫಲನದ ಅವಕಲಜ","ವಿಲೋಮ ಉತ್ಪನ್ನದ ಅವಕಲಜ"],rinv:["ವಿಲೋಮ ಫಲನದ ಅವಕಲಜ","ವಿಲೋಮ ಉತ್ಪನ್ನದ ಅವಕಲಜ","f⁻¹"],law:["ಗುಣಲಬ್ಧ ನಿಯಮ","ಭಾಗಲಬ್ಧ ನಿಯಮ","ಸರಪಳಿ ನಿಯಮ","ಅವ್ಯಕ್ತ ಅವಕಲನ","ಪ್ರಾಚಲ ಅವಕಲನ","ಲಘುಗಣಕೀಯ ಅವಕಲನ","ಎರಡನೇ ಕ್ರಮದ ಅವಕಲಜ"],
    ex:{shop:["ಅಂಗಡಿ","ಬೆಲೆ"],ripple:["ಅಲೆ","ಕೊಳ"],ladder:["ಏಣಿ","ಜಾರು"],ball:["ಚೆಂಡನ್ನು","ಒದೆ"],factory:["ಕಾರ್ಖಾನೆ","ಸರಾಸರಿ ವೆಚ್ಚ"]},
    param:{x:["ಬಿಂದು"]},
    drw:["ಗುಣಲಬ್ಧ ನಿಯಮ","ಭಾಗಲಬ್ಧ ನಿಯಮ","ಸರಪಳಿ ನಿಯಮ","ಅವ್ಯಕ್ತ ಅವಕಲನ","ಪ್ರಾಚಲ ಅವಕಲನ","ಲಘುಗಣಕೀಯ ಅವಕಲನ","ಎರಡನೇ ಕ್ರಮದ ಅವಕಲಜ"],
    rprod:["ಗುಣಲಬ್ಧ ನಿಯಮ"],rquot:["ಭಾಗಲಬ್ಧ ನಿಯಮ"],rchain:["ಸರಪಳಿ ನಿಯಮ"],rimpl:["ಅವ್ಯಕ್ತ"],ritrig:["ವಿಲೋಮ"],rlogd:["ಲಘುಗಣಕೀಯ ಅವಕಲನ"],rparam:["ಪ್ರಾಚಲ"],rsecond:["ಎರಡನೇ ಕ್ರಮದ"],
    xw:["ದಿನ "]}
}
});
})(window.TB);
