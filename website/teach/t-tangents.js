// Tangents, Normals & Approximations (differentials) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='tangents', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const FN=['x²','x³','√x','sin x','πx²'], DL=['2x','3x²','1 ÷ (2√x)','cos x','2πx'];
const F=[x=>x*x,x=>x*x*x,x=>x>=0?Math.sqrt(x):NaN,x=>Math.sin(x),x=>Math.PI*x*x];
const D=[x=>2*x,x=>3*x*x,x=>0.5/Math.sqrt(x),x=>Math.cos(x),x=>2*Math.PI*x];
const fOf=p=>{ const i=FN.indexOf(p.fn); return i<0?0:i; };   // any unknown curve → x²
const UN={hill:'km',headlight:'m',sqrt:'',area:'cm'};
const sg=(v,d)=>(v<0?'− ':'+ ')+fmt(Math.abs(v),d);
const neg=v=>(v<0?'−':'')+fmt(Math.abs(v),3);
const line=(m,c)=>Math.abs(m)<1e-12?'y = '+neg(c):'y = '+neg(m)+'x '+sg(c,3);
TB.topic({
id:ID, subj:'math', ord:98, short:"y − y₀ = f′(x₀)(x − x₀)",
hint:[],
// tangent-and-normal, "equation of the normal", √26 by differentials, "error in the area" beat Derivatives (tangent line), Trig (tangent) and Squares (√)
route:[{re:'tangents? (and|&) normals?|normals? (to|at) (the |a )?curve|equation of the (tangent|normal)|\\bnormal line|along the tangent|tangent (to|at) [^.]{0,30}\\by\\s*=|approximat\\w*\\s+(the value of\\s+)?(√|sqrt|square root)|(√|sqrt)\\s*\\(?\\d+(\\.\\d+)?\\)?\\s*(using|by|with) differential|differentials\\b|error in (the )?(area|volume|measur)|percentage error|aproxima\\w*\\s+(√|ra[ií]z)|diferenciales|error en el [aá]rea|recta normal', kw:'tnb', s:26}],
formula:'tangent: y − y₀ = f′(x₀)(x − x₀) · normal: y − y₀ = −(1 ÷ f′(x₀))(x − x₀) · dy = f′(x₀)·dx, f(x₀ + dx) ≈ f(x₀) + dy',
params:{ fn:{l:'p.fn',choice:FN}, x0:{l:'p.x0',u:'',min:0.1,max:100,step:0.1}, dx:{l:'p.dx',u:'',min:-2,max:2,step:0.01} },
examples:[
  {id:'hill',set:{fn:'sin x',x0:1,dx:0.2}},
  {id:'headlight',set:{fn:'x²',x0:1.5,dx:0.5}},
  {id:'sqrt',set:{fn:'√x',x0:25,dx:1}},
  {id:'area',set:{fn:'πx²',x0:10,dx:0.1}}
],
calc(p){ const i=fOf(p), n=(k,d,a,b)=>{ const v=+p[k]; return isFinite(v)?clamp(v,a,b):d; };
  const x0=n('x0',1,0.1,100), dx=n('dx',0,-2,2), y0=F[i](x0), m=D[i](x0), c=y0-m*x0, flat=Math.abs(m)<1e-9;
  const mn=flat?NaN:-1/m, cn=flat?NaN:y0+x0/m, dy=m*dx, ap=y0+dy, x1=x0+dx, ex=F[i](x1), err=ex-ap;
  return {i,f:FN[i],x0,dx,y0,m,c,flat,mn,cn,dy,ap,x1,ex,err,ang:Math.atan(m)/RAD,tan:line(m,c),nor:flat?'x = '+fmt(x0):line(mn,cn)}; },
vals(p,r,ex){ const u=UN[ex&&ex.id]!=null?UN[ex.id]:'';
  return [['y',r.f],['x₀, y₀',fmt(r.x0)+(u?' '+u:'')+', '+fmt(r.y0,3)],['f′(x₀)',DL[r.i]+' = '+fmt(r.m,3)],[tx('v.ang'),fmt(r.ang)+'°'],[tx('v.tan'),r.tan],[tx('v.nor'),r.nor],
    ['dy = f′(x₀)·dx',fmt(r.m,3)+' × '+fmt(r.dx)+' = '+fmt(r.dy,4)],[tx('v.ap'),'f('+fmt(r.x1)+') ≈ '+fmt(r.ap,4)],[tx('v.ex'),isFinite(r.ex)?fmt(r.ex,4):'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const M=(v,d)=>fmt(v,d).replace(/^-/,'−'), x0=fmt(r.x0), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(['hill','headlight','sqrt','area'].includes(ex.id)?S('ex_'+ex.id,{f:r.f,x0,x1:fmt(r.x1),dx:M(r.dx)}):undefined);
  out.push(S('idea'));
  out.push(S('at',{x0,y0:M(r.y0,3),dl:DL[r.i],m:M(r.m,3),ang:M(r.ang)})+' '+(r.flat?S('flat'):S('norm',{m:M(r.m,3),mn:M(r.mn,3)})));
  const v={dx:M(r.dx),m:M(r.m,3),dy:M(r.dy,3),x1:fmt(r.x1),ap:M(r.ap,3),ex:isFinite(r.ex)?M(r.ex,3):''};
  out.push(S(isFinite(r.ex)?'stepEx':'step',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={f:r.f,x0:fmt(r.x0),y0:fmt(r.y0,3),m:fmt(r.m,3),ang:fmt(r.ang),tan:r.tan,nor:r.nor,mn:r.flat?'—':fmt(r.mn,3),dx:fmt(r.dx),dy:fmt(r.dy,4),
    x1:fmt(r.x1),ap:fmt(r.ap,4),ex:isFinite(r.ex)?fmt(r.ex,4):'—',err:isFinite(r.err)?fmt(Math.abs(r.err),4):'—',pc:r.x0>0?fmt(200*Math.abs(r.dx)/r.x0,3):'—'};
  const id=UN[ex&&ex.id]!=null?ex.id:'headlight';
  return [tx('t1',o),tx(r.flat?'t2f':'t2',o),tx('t3.'+id,o),tx('t4',o)]; },
draw(c,W,H,p,r,t,ex){
  const id=UN[ex&&ex.id]!=null?ex.id:'headlight', fin=t>=999, u=fin?1:clamp((t%6)/3.5,0,1);
  if(id==='sqrt') sky(c,W,H,'#1f3b2d','#173022'); else sky(c,W,H);
  const PL=40, PR=600, PT=50, PB=510, PW=PR-PL, PH=PB-PT;
  // a window around x₀: same scale on both axes unless the slope is steep (then y is squeezed and no right-angle mark is drawn)
  const w=clamp(Math.max(2.4*Math.abs(r.dx),r.i===3?2.6:1.6),0.5,8), hy=Math.max(w*PH/PW,Math.abs(r.m)*w*0.25), equal=hy<=w*PH/PW+1e-9;
  let xa=r.x0-w, xb=r.x0+w; const ya=r.y0-hy, yb=r.y0+hy;
  const X=x=>PL+(x-xa)/(xb-xa)*PW, Y=y=>PB-(y-ya)/(yb-ya)*PH;
  const ink=id==='sqrt'?'#e8f5e9':THEME.ink, mut=id==='sqrt'?'#a5d6a7':THEME.muted;
  c.save(); c.beginPath(); c.rect(PL,PT,PW,PH); c.clip();
  c.fillStyle=id==='sqrt'?'rgba(0,0,0,0.15)':THEME.panel; c.globalAlpha=0.5; c.fillRect(PL,PT,PW,PH); c.globalAlpha=1;
  const xmin=(r.i===2||r.i===4)?Math.max(xa,0):xa;
  // the curve (hill filled, road thick)
  const pts=[]; for(let k=0;k<=160;k++){ const x=xmin+(xb-xmin)*k/160, y=F[r.i](x); if(isFinite(y)) pts.push([X(x),Y(y)]); }
  if(id==='hill'&&pts.length){ c.fillStyle='rgba(102,187,106,0.45)'; c.beginPath(); c.moveTo(pts[0][0],PB); pts.forEach(q=>c.lineTo(q[0],q[1])); c.lineTo(pts[pts.length-1][0],PB); c.closePath(); c.fill(); }
  const stroke=(col,wd,dash)=>{ c.strokeStyle=col; c.lineWidth=wd; c.setLineDash(dash||[]); c.beginPath(); pts.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke(); c.setLineDash([]); };
  if(id==='headlight'){ stroke('#546e7a',30); stroke('#fff59d',2,[14,12]); } else stroke(id==='hill'?'#2e7d32':id==='area'?'#ab47bc':ink,4);
  // moving point (the car, the walker) travels along the curve; its own tangent shows how the slope changes
  const amp=Math.min(w*0.55,0.7*hy/Math.max(Math.abs(r.m),0.01)), xm=fin?r.x0:Math.max(r.x0+Math.sin(t*0.9)*amp,(r.i===2||r.i===4)?0.02:-1e9), ym=F[r.i](xm), mm=D[r.i](xm);
  if(isFinite(ym)&&isFinite(mm)){ const kx=PW/(xb-xa), ky=PH/(yb-ya), dxs=kx, dys=-mm*ky, nn=Math.hypot(dxs,dys)||1;
    if(id==='headlight'){ c.fillStyle='rgba(255,241,118,0.5)'; c.beginPath(); c.moveTo(X(xm),Y(ym)); const a=Math.atan2(dys,dxs);
      c.lineTo(X(xm)+Math.cos(a-0.2)*300,Y(ym)+Math.sin(a-0.2)*300); c.lineTo(X(xm)+Math.cos(a+0.2)*300,Y(ym)+Math.sin(a+0.2)*300); c.closePath(); c.fill(); }
    if(!fin&&id!=='headlight'){ c.strokeStyle=mut; c.lineWidth=2; c.beginPath(); c.moveTo(X(xm)-dxs/nn*60,Y(ym)-dys/nn*60); c.lineTo(X(xm)+dxs/nn*60,Y(ym)+dys/nn*60); c.stroke(); } }
  // tangent and normal at x₀
  const T=x=>r.m*(x-r.x0)+r.y0;
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(X(xa),Y(T(xa))); c.lineTo(X(xb),Y(T(xb))); c.stroke();
  c.strokeStyle=THEME.force; c.lineWidth=2.5; c.setLineDash([9,6]); c.beginPath();
  if(r.flat){ c.moveTo(X(r.x0),PT); c.lineTo(X(r.x0),PB); } else { const N=x=>r.mn*(x-r.x0)+r.y0; c.moveTo(X(xa),Y(N(xa))); c.lineTo(X(xb),Y(N(xb))); }
  c.stroke(); c.setLineDash([]);
  // dx → dy on the tangent, and the true value on the curve
  const P0=[X(r.x0),Y(r.y0)], x1=r.x0+r.dx*u, P1=[X(x1),Y(r.y0)], P2=[X(x1),Y(r.y0+r.m*r.dx*u)];
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,4]); c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.moveTo(...P1); c.lineTo(...P2); c.stroke();
  if(u>=1&&isFinite(r.ex)){ c.fillStyle=THEME.good; c.beginPath(); c.arc(X(r.x1),Y(r.ex),6,0,7); c.fill();
    c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.x1),Y(r.ap)); c.lineTo(X(r.x1),Y(r.ex)); c.stroke(); }
  if(equal&&!r.flat){ const a=Math.atan2(-r.m,1), s=14, e1=[Math.cos(a),Math.sin(a)], e2=[-Math.sin(a),Math.cos(a)];
    c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.moveTo(P0[0]+e1[0]*s,P0[1]+e1[1]*s); c.lineTo(P0[0]+(e1[0]+e2[0])*s,P0[1]+(e1[1]+e2[1])*s); c.lineTo(P0[0]+e2[0]*s,P0[1]+e2[1]*s); c.stroke(); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(...P0,8,0,7); c.fill();
  if(isFinite(ym)){ if(id==='headlight'){ c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🚗',X(xm),Y(ym)-6); }
    else if(id==='hill') person(c,X(xm),Y(ym),0.45,'#4e342e'); }
  c.restore();
  // frame and labels
  c.strokeStyle=mut; c.lineWidth=2; c.strokeRect(PL,PT,PW,PH);
  c.fillStyle=mut; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(fmt(xa),PL+14,PB+6); c.fillText(fmt(xb),PR-14,PB+6); c.fillText('x₀ = '+fmt(r.x0),P0[0],PB+6);
  label(c,'y = '+r.f,PL+60,PT-22,ink,15);
  label(c,tx('c.tan'),clamp(X(xa+w*0.25),90,550),clamp(Y(T(xa+w*0.25))-20,PT+14,PB-14),THEME.vel,14);
  label(c,tx('c.nor'),clamp(r.flat?P0[0]+40:X(r.x0+w*0.35*(r.mn>0?1:-1))+(r.mn>0?0:0),90,550),clamp(r.flat?PT+30:Y(r.mn*(w*0.35*(r.mn>0?1:-1))+r.y0)+18,PT+14,PB-14),THEME.force,14);
  label(c,'dx = '+fmt(r.dx),clamp((P0[0]+X(r.x1))/2,90,550),clamp(P0[1]+(r.dy>=0?20:-20),PT+14,PB-14),THEME.gold,13);
  label(c,'dy = '+fmt(r.dy,3),clamp(X(r.x1)+(r.dx>=0?52:-52),90,550),clamp(Y(r.y0+r.dy/2),PT+14,PB-14),THEME.good,13);
  // right panel
  readout(c,['f′(x) = '+DL[r.i],'f′('+fmt(r.x0)+') = '+fmt(r.m,3),tx('c.tan')+': '+r.tan,tx('c.nor')+': '+r.nor,'dy = '+fmt(r.dy,4),
    'f('+fmt(r.x1)+') ≈ '+fmt(r.ap,4),tx('c.ex')+' = '+(isFinite(r.ex)?fmt(r.ex,4):'—')],615,30);
  label(c,'θ = '+fmt(r.ang)+'°',785,250,THEME.gold,17);
  if(id==='sqrt'&&isFinite(r.ex)) label(c,'√'+fmt(r.x1)+' ≈ '+fmt(r.ap,4),785,290,THEME.good,19);
  if(id==='area'){ const R=clamp(46,30,60), th=clamp(Math.abs(r.dx)/Math.max(r.x0,0.1)*R*20,2,18);
    c.fillStyle='rgba(171,71,188,0.35)'; c.beginPath(); c.arc(785,410,R,0,7); c.fill();
    c.strokeStyle=THEME.gold; c.lineWidth=th*u+1; c.beginPath(); c.arc(785,410,R+th/2,0,7); c.stroke();
    label(c,'dA = 2πr·dr = '+fmt(r.dy,3)+' cm²',785,300,THEME.good,15); label(c,'r = '+fmt(r.x0)+' cm',785,410,THEME.ink,13); }
  else { const ic={hill:'⛰️',headlight:'🔦',sqrt:'🧮'}[id]; c.save(); c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,785,420+(fin?0:5*Math.sin(t*2))); c.restore(); }
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f:r.f,x0:fmt(r.x0),dx:fmt(r.dx),x1:fmt(r.x1)}),
    steps:[`f′(x) = ${DL[r.i]} ⇒ f′(${fmt(r.x0)}) = ${fmt(r.m,3)}`,`${tx('c.tan')}: y − ${fmt(r.y0,3)} = ${fmt(r.m,3)}(x − ${fmt(r.x0)}) ⇒ ${r.tan}`,
      `${tx('c.nor')}: ${r.nor}`,`dy = ${fmt(r.m,3)} × ${fmt(r.dx)} = ${fmt(r.dy,4)} ⇒ f(${fmt(r.x1)}) ≈ ${fmt(r.y0,4)} ${sg(r.dy,4)} = ${fmt(r.ap,4)}`],
    ans:`f′(${fmt(r.x0)}) = ${fmt(r.m,3)}; ${r.tan}; f(${fmt(r.x1)}) ≈ ${fmt(r.ap,4)}`};
  // 2: tangent and normal to y = x² + bx at x = a
  const b2=rint(-4,4), a2=rint(1,4), y2=a2*a2+b2*a2, m2=2*a2+b2, c2=y2-m2*a2;
  const q2={q:tx('q2',{f:`x² ${b2<0?'− '+(-b2):'+ '+b2}x`,a:a2}),steps:[`y′ = 2x ${b2<0?'− '+(-b2):'+ '+b2} ⇒ m = ${m2}, y(${a2}) = ${y2}`,`y − ${y2} = ${m2}(x − ${a2}) ⇒ ${line(m2,c2)}`,
    m2?`m_N = −1 ÷ ${m2} ⇒ ${line(-1/m2,y2+a2/m2)}`:`x = ${a2}`],ans:line(m2,c2)};
  // 3: √(n² + k) by differentials
  const n3=rint(3,10), k3=pick([1,2,3,-1,-2]), v3=n3+k3/(2*n3);
  const q3={q:tx('q3',{v:n3*n3+k3}),steps:[`x = ${n3*n3}, dx = ${k3}, f(x) = √x, f′(x) = 1 ÷ (2√x)`,`dy = ${k3} ÷ (2 × ${n3}) = ${fmt(k3/(2*n3),4)}`,`√${n3*n3+k3} ≈ ${n3} ${sg(k3/(2*n3),4)} = ${fmt(v3,4)}`],ans:fmt(v3,4)};
  // 4: error in the area of a circle
  const r4=rint(4,20), d4=pick([0.05,0.1,0.2]), A4=2*Math.PI*r4*d4;
  const q4={q:tx('q4',{r:r4,d:d4}),steps:['A = πr² ⇒ dA = 2πr·dr',`dA = 2π × ${r4} × ${d4} = ${fmt(A4,3)}`,tx('s4',{p:fmt(200*d4/r4,3)})],ans:fmt(A4,3)+' cm²'};
  return [cur,q2,q3,q4]; },
// "√26" → x₀ = 25, dx = 1; "at x = 2" → x₀; "dx = 0.1", "error of 0.2" → dx; curve words (sin, x³, circle/radius, √) → fn
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-'), K=x.KW||{}, used=v=>nums.forEach(n=>{ if(n.kind!=='used'&&Math.abs(n.v-v)<1e-12) n.kind='used'; });
  let fi=-1, m;
  if(/√|sqrt|square root/.test(raw)||x.has(q,K.fsq)) fi=2; else if(/sin\b/.test(raw)) fi=3; else if(/x\s*(³|\^\s*3)|cube/.test(raw)) fi=1;
  else if(/πr|circle|radius|círculo|radio/.test(raw)||x.has(q,K.fci)) fi=4; else if(/x\s*(²|\^\s*2)/.test(raw)) fi=0;
  if(fi>=0) setP('fn',FN[fi]);
  if((m=raw.match(/(?:√|sqrt|square root of|ra[ií]z de)\s*\(?\s*(\d*\.?\d+)/))){ const X=+m[1], n=Math.max(1,Math.round(Math.sqrt(X))); used(X);
    if(fi<0) setP('fn','√x'); setP('x0',n*n); setP('dx',X-n*n,'√'+fmt(X)+' = √('+n*n+' '+sg(X-n*n)+')'); return; }
  let gx=false, gd=false;
  if((m=raw.match(/(?:^|[^a-z])x\s*[₀0]?\s*=\s*(-?\d*\.?\d+)/))){ setP('x0',+m[1]); used(+m[1]); gx=true; }
  if((m=raw.match(/(?:dx|δx|Δx|dr|δr)\s*=\s*(-?\d*\.?\d+)/))){ setP('dx',+m[1]); used(+m[1]); gd=true; }
  const free=()=>nums.filter(n=>n.kind!=='used');
  // dx = the number closest after an "error / change of" word (within 12 characters)
  if(!gd){ let best=null, bd=13; free().forEach(n=>{ (K.er||[]).forEach(w=>{ const i=raw.lastIndexOf(w,n.at); if(i>=0){ const d=n.at-(i+w.length); if(d>=0&&d<bd){ bd=d; best=n; } } }); });
    if(best){ setP('dx',best.v); best.kind='used'; gd=true; } }
  if(!gx){ const n=free().find(n=>n.v>0); if(n){ setP('x0',n.v); n.kind='used'; gx=true; } }
  if(!gd){ const n=free()[0]; if(n&&Math.abs(n.v)<=2){ setP('dx',n.v); n.kind='used'; } } },
tests:[
  ["en","slope of a hill path y = sin x at x = 1: tangent and normal","hill",{"fn":"sin x","x0":1}],
  ["en","car headlight beam along the tangent to the road y = x² at x = 2","headlight",{"fn":"x²","x0":2}],
  ["en","approximate √26 using differentials","sqrt",{"fn":"√x","x0":25,"dx":1}],
  ["en","error in the area of a circle: radius 10 cm measured with an error of 0.2 cm","area",{"fn":"πx²","x0":10,"dx":0.2}],
  ["es","aproximar √37 con diferenciales","sqrt",{"fn":"√x","x0":36,"dx":1}],
  ["hi","अवकलों से √50 का सन्निकट मान","sqrt",{"fn":"√x","x0":49,"dx":1}],
  ["te","కొండ దారి వాలు y = sin x, x = 0.5 వద్ద స్పర్శరేఖ, అభిలంబం","hill",{"fn":"sin x","x0":0.5}],
  ["ta","சாலை வளைவு y = x² இல் x = 1 இல் தொடுகோடு, செங்கோடு, கார் முகப்பு விளக்கு","headlight",{"fn":"x²","x0":1}],
  ["kn","ವೃತ್ತದ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ದೋಷ: ತ್ರಿಜ್ಯ 5 cm, ದೋಷ 0.1 cm","area",{"fn":"πx²","x0":5,"dx":0.1}]
],
i18n:{
 en:{
   "sw.ex_hill":"A hill path follows the curve y = {f}. We stand at x = {x0}.","sw.ex_headlight":"A road bends along y = {f}. A car is at x = {x0}; its headlights shine along the tangent.","sw.ex_sqrt":"We want √{x1} without a calculator, using the curve y = √x near x = {x0}.","sw.ex_area":"A circle's radius is measured as {x0} cm, but the ruler can be off by {dx} cm. How much does the area (π × r²) change?","sw.idea":"Zoom in on a smooth curve and it looks straight. That straight line is the <b>tangent</b>; its steepness is the slope f′. The <b>normal</b> is the line at right angles to it.","sw.at":"At x = {x0}, y = {y0} and the slope is {dl} = <b>{m}</b> (the tangent rises at {ang}°).","sw.flat":"The tangent is flat, so the normal stands straight up.","sw.norm":"The normal's slope is −1 ÷ {m} = {mn}.","sw.step":"Because the curve hugs the tangent, a small step of {dx} changes y by about slope × step = {m} × {dx} = <b>{dy}</b>. So f({x1}) ≈ {ap}.","sw.stepEx":"Because the curve hugs the tangent, a small step of {dx} changes y by about slope × step = {m} × {dx} = <b>{dy}</b>. So f({x1}) ≈ {ap} (exact: {ex}).","sw.try":"Try it: make the small change dx bigger and watch the estimate drift away from the exact value.",
  "name":"Tangents, Normals & Approximations","fsub":"the tangent has slope f′(x₀); the normal is at right angles to it; near x₀ the curve is almost its tangent, so dy ≈ f′(x₀)·dx",
  "idea":"Zoom in on a smooth curve and it looks like a straight line: the tangent, with slope f′(x₀). The normal is the line at right angles to it. Because the curve hugs its tangent, a small step dx changes y by about dy = f′(x₀)·dx: that is how √26 or the error in an area is estimated.",
  "p.fn":"curve y = f(x)","p.x0":"point x₀","p.dx":"small change dx",
  "ex.hill":"⛰️ Slope of a hill path","ex.headlight":"🚗 Car headlight beam on a bend","ex.sqrt":"🧮 Approximating √26","ex.area":"⭕ Error in a measured area",
  "v.ang":"angle of the tangent","v.tan":"tangent","v.nor":"normal","v.ap":"approximate value","v.ex":"exact value",
  "t1":"At x₀ = {x0} the curve y = {f} has y₀ = {y0} and slope f′(x₀) = {m}: the tangent rises at {ang}°. Tangent: {tan}.",
  "t2":"The normal is at right angles to the tangent, so its slope is −1 ÷ f′(x₀) = {mn}. Normal: {nor}.",
  "t2f":"The tangent is flat here (f′(x₀) = 0), so the normal is the vertical line {nor}.",
  "t3.hill":"Ask: where on the hill is the path steepest, and where is it flat? What is the slope at the top of the hill?",
  "t3.headlight":"Ask: a car's headlights point along the tangent to the road. On a bend, why do they light up the roadside and not the road ahead?",
  "t3.sqrt":"Ask: why start from a perfect square near the number? Is the estimate too big or too small, and why?",
  "t3.area":"Ask: if the radius has a {pc}% error, why is the error in the area about twice as large in percent?",
  "t4":"Differentials: dy = f′(x₀)·dx = {m} × {dx} = {dy}, so f({x1}) ≈ {y0} + dy = {ap}. The exact value is {ex}: the error is only {err}.",
  "q1":"For y = {f} at x₀ = {x0}: find the slope of the tangent, the equations of the tangent and the normal, and use dx = {dx} to estimate f({x1}).",
  "q2":"Find the equations of the tangent and the normal to y = {f} at x = {a}.",
  "q3":"Use differentials to find the approximate value of √{v}.",
  "q4":"The radius of a circle is measured as {r} cm with an error of {d} cm. Find the approximate error in its area.",
  "s4":"percentage error in the area ≈ 2 × percentage error in the radius = {p}%",
  "c.tan":"tangent","c.nor":"normal","c.ex":"exact"
 },
 es:{
   "sw.ex_hill":"Un sendero de colina sigue la curva y = {f}. Estamos en x = {x0}.","sw.ex_headlight":"Una carretera se curva según y = {f}. Un coche está en x = {x0}; sus faros alumbran a lo largo de la tangente.","sw.ex_sqrt":"Queremos √{x1} sin calculadora, usando la curva y = √x cerca de x = {x0}.","sw.ex_area":"El radio de un círculo se mide como {x0} cm, pero la regla puede fallar en {dx} cm. ¿Cuánto cambia el área (π × r²)?","sw.idea":"Si haces zoom en una curva suave, parece recta. Esa recta es la <b>tangente</b>; su inclinación es la pendiente f′. La <b>normal</b> es la recta que forma ángulo recto con ella.","sw.at":"En x = {x0}, y = {y0} y la pendiente es {dl} = <b>{m}</b> (la tangente sube a {ang}°).","sw.flat":"La tangente es horizontal, así que la normal queda vertical.","sw.norm":"La pendiente de la normal es −1 ÷ {m} = {mn}.","sw.step":"Como la curva se pega a la tangente, un paso pequeño de {dx} cambia y en aproximadamente pendiente × paso = {m} × {dx} = <b>{dy}</b>. Así que f({x1}) ≈ {ap}.","sw.stepEx":"Como la curva se pega a la tangente, un paso pequeño de {dx} cambia y en aproximadamente pendiente × paso = {m} × {dx} = <b>{dy}</b>. Así que f({x1}) ≈ {ap} (exacto: {ex}).","sw.try":"Pruébalo: haz más grande el cambio pequeño dx y mira cómo la estimación se aleja del valor exacto.",
  "name":"Tangentes, normales y aproximaciones","fsub":"la tangente tiene pendiente f′(x₀); la normal es perpendicular a ella; cerca de x₀ la curva casi es su tangente, así que dy ≈ f′(x₀)·dx",
  "idea":"Si haces zoom en una curva suave, parece una recta: la tangente, con pendiente f′(x₀). La normal es la recta perpendicular a ella. Como la curva se pega a su tangente, un paso pequeño dx cambia y en aproximadamente dy = f′(x₀)·dx: así se estima √26 o el error en un área.",
  "p.fn":"curva y = f(x)","p.x0":"punto x₀","p.dx":"cambio pequeño dx",
  "ex.hill":"⛰️ Pendiente de un sendero en la colina","ex.headlight":"🚗 Faro de un coche en una curva","ex.sqrt":"🧮 Aproximar √26","ex.area":"⭕ Error en un área medida",
  "v.ang":"ángulo de la tangente","v.tan":"recta tangente","v.nor":"recta normal","v.ap":"valor aproximado","v.ex":"valor exacto",
  "t1":"En x₀ = {x0} la curva y = {f} tiene y₀ = {y0} y pendiente f′(x₀) = {m}: la tangente sube a {ang}°. Tangente: {tan}.",
  "t2":"La normal es perpendicular a la tangente, así que su pendiente es −1 ÷ f′(x₀) = {mn}. Normal: {nor}.",
  "t2f":"Aquí la tangente es horizontal (f′(x₀) = 0), así que la normal es la recta vertical {nor}.",
  "t3.hill":"Pregunta: ¿dónde es más empinado el sendero y dónde es plano? ¿Qué pendiente tiene en la cima?",
  "t3.headlight":"Pregunta: los faros de un coche apuntan según la tangente a la carretera. En una curva, ¿por qué iluminan el borde y no la carretera de delante?",
  "t3.sqrt":"Pregunta: ¿por qué partir de un cuadrado perfecto cercano? ¿La estimación queda por exceso o por defecto, y por qué?",
  "t3.area":"Pregunta: si el radio tiene un error del {pc}%, ¿por qué el error del área es, en porcentaje, casi el doble?",
  "t4":"Diferenciales: dy = f′(x₀)·dx = {m} × {dx} = {dy}, así que f({x1}) ≈ {y0} + dy = {ap}. El valor exacto es {ex}: el error es solo {err}.",
  "q1":"Para y = {f} en x₀ = {x0}: halla la pendiente de la tangente, las ecuaciones de la tangente y de la normal, y usa dx = {dx} para estimar f({x1}).",
  "q2":"Halla las ecuaciones de la tangente y de la normal a y = {f} en x = {a}.",
  "q3":"Usa diferenciales para hallar el valor aproximado de √{v}.",
  "q4":"El radio de un círculo se mide como {r} cm con un error de {d} cm. Halla el error aproximado de su área.",
  "s4":"error porcentual del área ≈ 2 × error porcentual del radio = {p}%",
  "c.tan":"tangente","c.nor":"recta normal","c.ex":"exacto"
 },
 hi:{
   "sw.ex_hill":"एक पहाड़ी रास्ता वक्र y = {f} पर चलता है। हम x = {x0} पर खड़े हैं।","sw.ex_headlight":"एक सड़क y = {f} के अनुसार मुड़ती है। एक कार x = {x0} पर है; उसकी हेडलाइट स्पर्श रेखा की दिशा में चमकती है।","sw.ex_sqrt":"हमें बिना कैलकुलेटर के √{x1} चाहिए, x = {x0} के पास वक्र y = √x की मदद से।","sw.ex_area":"एक वृत्त की त्रिज्या {x0} cm मापी गई, पर पैमाना {dx} cm तक गलत हो सकता है। क्षेत्रफल (π × r²) कितना बदलेगा?","sw.idea":"किसी चिकने वक्र को बहुत पास से देखो तो वह सीधा लगता है। वह सीधी रेखा <b>स्पर्श रेखा</b> है; उसकी ढलान f′ है। <b>अभिलंब</b> वह रेखा है जो उस पर समकोण बनाती है।","sw.at":"x = {x0} पर, y = {y0} और ढलान {dl} = <b>{m}</b> है (स्पर्श रेखा {ang}° पर उठती है)।","sw.flat":"स्पर्श रेखा सपाट है, इसलिए अभिलंब सीधा खड़ा है।","sw.norm":"अभिलंब की ढलान −1 ÷ {m} = {mn} है।","sw.step":"क्योंकि वक्र स्पर्श रेखा से सटा रहता है, {dx} का छोटा कदम y को लगभग ढलान × कदम = {m} × {dx} = <b>{dy}</b> बदलता है। इसलिए f({x1}) ≈ {ap}।","sw.stepEx":"क्योंकि वक्र स्पर्श रेखा से सटा रहता है, {dx} का छोटा कदम y को लगभग ढलान × कदम = {m} × {dx} = <b>{dy}</b> बदलता है। इसलिए f({x1}) ≈ {ap} (यथार्थ: {ex})।","sw.try":"करके देखो: छोटा परिवर्तन dx बड़ा करो और अनुमान को यथार्थ मान से दूर होते देखो।",
  "name":"स्पर्श रेखाएँ, अभिलंब और सन्निकटन","fsub":"स्पर्श रेखा की प्रवणता f′(x₀) है; अभिलंब उसके लंबवत है; x₀ के पास वक्र लगभग अपनी स्पर्श रेखा है, इसलिए dy ≈ f′(x₀)·dx",
  "idea":"किसी चिकने वक्र को बहुत पास से देखिए, वह सीधी रेखा जैसा लगता है: यही स्पर्श रेखा है, जिसकी प्रवणता f′(x₀) है। अभिलंब उसके लंबवत रेखा है। वक्र अपनी स्पर्श रेखा से सटा रहता है, इसलिए छोटे परिवर्तन dx से y लगभग dy = f′(x₀)·dx बदलता है: इसी से √26 या क्षेत्रफल की त्रुटि का अनुमान लगाते हैं।",
  "p.fn":"वक्र y = f(x)","p.x0":"बिंदु x₀","p.dx":"छोटा परिवर्तन dx",
  "ex.hill":"⛰️ पहाड़ी रास्ते की ढलान","ex.headlight":"🚗 मोड़ पर कार की हेडलाइट की किरण","ex.sqrt":"🧮 √26 का सन्निकट मान","ex.area":"⭕ मापे गए क्षेत्रफल में त्रुटि",
  "v.ang":"स्पर्श रेखा का कोण","v.tan":"स्पर्श रेखा","v.nor":"अभिलंब","v.ap":"सन्निकट मान","v.ex":"यथार्थ मान",
  "t1":"x₀ = {x0} पर वक्र y = {f} में y₀ = {y0} और प्रवणता f′(x₀) = {m} है: स्पर्श रेखा {ang}° पर उठती है। स्पर्श रेखा: {tan}।",
  "t2":"अभिलंब स्पर्श रेखा के लंबवत है, इसलिए उसकी प्रवणता −1 ÷ f′(x₀) = {mn} है। अभिलंब: {nor}।",
  "t2f":"यहाँ स्पर्श रेखा क्षैतिज है (f′(x₀) = 0), इसलिए अभिलंब ऊर्ध्वाधर रेखा {nor} है।",
  "t3.hill":"पूछिए: पहाड़ी पर रास्ता कहाँ सबसे खड़ा है और कहाँ समतल? चोटी पर ढलान कितनी है?",
  "t3.headlight":"पूछिए: कार की हेडलाइट सड़क की स्पर्श रेखा की दिशा में होती है। मोड़ पर वह आगे की सड़क की जगह किनारे को क्यों रोशन करती है?",
  "t3.sqrt":"पूछिए: संख्या के पास वाले पूर्ण वर्ग से क्यों शुरू करते हैं? अनुमान अधिक है या कम, और क्यों?",
  "t3.area":"पूछिए: यदि त्रिज्या में {pc}% त्रुटि हो, तो क्षेत्रफल की प्रतिशत त्रुटि लगभग दोगुनी क्यों होती है?",
  "t4":"अवकल: dy = f′(x₀)·dx = {m} × {dx} = {dy}, इसलिए f({x1}) ≈ {y0} + dy = {ap}। यथार्थ मान {ex} है: त्रुटि केवल {err} है।",
  "q1":"y = {f} के लिए x₀ = {x0} पर: स्पर्श रेखा की प्रवणता, स्पर्श रेखा और अभिलंब के समीकरण ज्ञात कीजिए, और dx = {dx} लेकर f({x1}) का अनुमान लगाइए।",
  "q2":"y = {f} की x = {a} पर स्पर्श रेखा और अभिलंब के समीकरण ज्ञात कीजिए।",
  "q3":"अवकलों का प्रयोग करके √{v} का सन्निकट मान ज्ञात कीजिए।",
  "q4":"एक वृत्त की त्रिज्या {r} cm मापी गई, जिसमें {d} cm की त्रुटि है। उसके क्षेत्रफल में सन्निकट त्रुटि ज्ञात कीजिए।",
  "s4":"क्षेत्रफल में प्रतिशत त्रुटि ≈ 2 × त्रिज्या में प्रतिशत त्रुटि = {p}%",
  "c.tan":"स्पर्श रेखा","c.nor":"अभिलंब","c.ex":"यथार्थ"
 },
 te:{
   "sw.ex_hill":"ఒక కొండ దారి y = {f} వక్రం వెంట వెళ్తుంది. మనం x = {x0} వద్ద నిలబడ్డాం.","sw.ex_headlight":"ఒక రోడ్డు y = {f} వెంట మలుపు తిరుగుతుంది. ఒక కారు x = {x0} వద్ద ఉంది; దాని హెడ్‌లైట్లు స్పర్శరేఖ దిశలో వెలుగుతాయి.","sw.ex_sqrt":"కాలిక్యులేటర్ లేకుండా √{x1} కావాలి; x = {x0} దగ్గర y = √x వక్రాన్ని ఉపయోగిద్దాం.","sw.ex_area":"ఒక వృత్తం వ్యాసార్ధం {x0} cm అని కొలిచారు, కానీ స్కేలు {dx} cm వరకు తప్పు కావచ్చు. వైశాల్యం (π × r²) ఎంత మారుతుంది?","sw.idea":"నునుపైన వక్రాన్ని దగ్గరగా జూమ్ చేస్తే అది సరళరేఖలా కనిపిస్తుంది. ఆ సరళరేఖే <b>స్పర్శరేఖ</b>; దాని ఏటవాలు వాలు f′. దానికి లంబకోణంలో ఉండే రేఖ <b>అభిలంబం</b>.","sw.at":"x = {x0} వద్ద, y = {y0}, వాలు {dl} = <b>{m}</b> (స్పర్శరేఖ {ang}° కోణంలో పైకి లేస్తుంది).","sw.flat":"స్పర్శరేఖ సమతలంగా ఉంది, కాబట్టి అభిలంబం నిటారుగా నిలుస్తుంది.","sw.norm":"అభిలంబం వాలు −1 ÷ {m} = {mn}.","sw.step":"వక్రం స్పర్శరేఖకు అతుక్కుని ఉంటుంది కాబట్టి, {dx} చిన్న అడుగు y ని సుమారు వాలు × అడుగు = {m} × {dx} = <b>{dy}</b> మారుస్తుంది. కాబట్టి f({x1}) ≈ {ap}.","sw.stepEx":"వక్రం స్పర్శరేఖకు అతుక్కుని ఉంటుంది కాబట్టి, {dx} చిన్న అడుగు y ని సుమారు వాలు × అడుగు = {m} × {dx} = <b>{dy}</b> మారుస్తుంది. కాబట్టి f({x1}) ≈ {ap} (నిజ విలువ: {ex}).","sw.try":"ప్రయత్నించండి: చిన్న మార్పు dx ని పెంచి, అంచనా నిజమైన విలువ నుండి దూరమవడం చూడండి.",
  "name":"స్పర్శరేఖలు, అభిలంబాలు, ఉజ్జాయింపులు","fsub":"స్పర్శరేఖ వాలు f′(x₀); అభిలంబం దానికి లంబం; x₀ దగ్గర వక్రం దాదాపు దాని స్పర్శరేఖే, కాబట్టి dy ≈ f′(x₀)·dx",
  "idea":"నునుపైన వక్రాన్ని చాలా దగ్గరగా చూస్తే అది సరళరేఖలా కనిపిస్తుంది: అదే స్పర్శరేఖ, దాని వాలు f′(x₀). అభిలంబం దానికి లంబంగా ఉండే రేఖ. వక్రం తన స్పర్శరేఖకు అంటుకుని ఉంటుంది కాబట్టి చిన్న మార్పు dx వల్ల y దాదాపు dy = f′(x₀)·dx మారుతుంది: ఇలాగే √26 లేదా వైశాల్యంలో దోషం అంచనా వేస్తాం.",
  "p.fn":"వక్రం y = f(x)","p.x0":"బిందువు x₀","p.dx":"చిన్న మార్పు dx",
  "ex.hill":"⛰️ కొండ దారి వాలు","ex.headlight":"🚗 మలుపులో కారు హెడ్‌లైట్ కాంతి","ex.sqrt":"🧮 √26 ఉజ్జాయింపు","ex.area":"⭕ కొలిచిన వైశాల్యంలో దోషం",
  "v.ang":"స్పర్శరేఖ కోణం","v.tan":"స్పర్శరేఖ","v.nor":"అభిలంబం","v.ap":"ఉజ్జాయింపు విలువ","v.ex":"నిజమైన విలువ",
  "t1":"x₀ = {x0} వద్ద వక్రం y = {f} కు y₀ = {y0}, వాలు f′(x₀) = {m}: స్పర్శరేఖ {ang}° వద్ద పెరుగుతుంది. స్పర్శరేఖ: {tan}.",
  "t2":"అభిలంబం స్పర్శరేఖకు లంబం, కాబట్టి దాని వాలు −1 ÷ f′(x₀) = {mn}. అభిలంబం: {nor}.",
  "t2f":"ఇక్కడ స్పర్శరేఖ క్షితిజ సమాంతరం (f′(x₀) = 0), కాబట్టి అభిలంబం నిలువు రేఖ {nor}.",
  "t3.hill":"అడగండి: కొండపై దారి ఎక్కడ ఎక్కువ నిటారుగా ఉంది, ఎక్కడ సమతలంగా ఉంది? శిఖరం వద్ద వాలు ఎంత?",
  "t3.headlight":"అడగండి: కారు హెడ్‌లైట్లు రోడ్డుకు స్పర్శరేఖ దిశలో ఉంటాయి. మలుపులో అవి ముందున్న రోడ్డుకు బదులు పక్కను ఎందుకు వెలిగిస్తాయి?",
  "t3.sqrt":"అడగండి: సంఖ్యకు దగ్గరి పూర్ణ వర్గం నుండి ఎందుకు మొదలుపెడతాం? అంచనా ఎక్కువా, తక్కువా, ఎందుకు?",
  "t3.area":"అడగండి: వ్యాసార్ధంలో {pc}% దోషం ఉంటే, వైశాల్యంలో శాతం దోషం దాదాపు రెట్టింపు ఎందుకు?",
  "t4":"అవకలనాలు: dy = f′(x₀)·dx = {m} × {dx} = {dy}, కాబట్టి f({x1}) ≈ {y0} + dy = {ap}. నిజమైన విలువ {ex}: దోషం {err} మాత్రమే.",
  "q1":"y = {f} కు x₀ = {x0} వద్ద: స్పర్శరేఖ వాలు, స్పర్శరేఖ, అభిలంబ సమీకరణాలు కనుగొని, dx = {dx} తో f({x1}) అంచనా వేయండి.",
  "q2":"y = {f} కు x = {a} వద్ద స్పర్శరేఖ, అభిలంబ సమీకరణాలు కనుగొనండి.",
  "q3":"అవకలనాలతో √{v} ఉజ్జాయింపు విలువ కనుగొనండి.",
  "q4":"ఒక వృత్త వ్యాసార్ధం {r} cm గా కొలిచారు, దోషం {d} cm. దాని వైశాల్యంలో ఉజ్జాయింపు దోషం కనుగొనండి.",
  "s4":"వైశాల్యంలో శాతం దోషం ≈ 2 × వ్యాసార్ధంలో శాతం దోషం = {p}%",
  "c.tan":"స్పర్శరేఖ","c.nor":"అభిలంబం","c.ex":"నిజ విలువ"
 },
 ta:{
   "sw.ex_hill":"ஒரு மலைப்பாதை y = {f} என்ற வளைவரையைப் பின்பற்றுகிறது. நாம் x = {x0} இல் நிற்கிறோம்.","sw.ex_headlight":"ஒரு சாலை y = {f} வழியே வளைகிறது. ஒரு கார் x = {x0} இல் உள்ளது; அதன் முகப்பு விளக்குகள் தொடுகோட்டின் திசையில் ஒளிர்கின்றன.","sw.ex_sqrt":"கணிப்பான் இல்லாமல் √{x1} வேண்டும்; x = {x0} அருகே y = √x என்ற வளைவரையைப் பயன்படுத்துவோம்.","sw.ex_area":"ஒரு வட்டத்தின் ஆரம் {x0} cm என அளக்கப்பட்டது, ஆனால் அளவுகோல் {dx} cm வரை தவறலாம். பரப்பு (π × r²) எவ்வளவு மாறும்?","sw.idea":"ஒரு மென்மையான வளைவரையை நெருக்கமாகப் பெரிதாக்கினால் அது நேராகத் தெரிகிறது. அந்த நேர்கோடே <b>தொடுகோடு</b>; அதன் சரிவு f′. அதற்குச் செங்கோணத்தில் உள்ள கோடு <b>செங்கோடு</b>.","sw.at":"x = {x0} இல், y = {y0}, சாய்வு {dl} = <b>{m}</b> (தொடுகோடு {ang}° கோணத்தில் உயர்கிறது).","sw.flat":"தொடுகோடு கிடைமட்டமாக உள்ளது, எனவே செங்கோடு நேராக நிமிர்ந்து நிற்கிறது.","sw.norm":"செங்கோட்டின் சாய்வு −1 ÷ {m} = {mn}.","sw.step":"வளைவரை தொடுகோட்டை ஒட்டியே செல்வதால், {dx} என்ற சிறிய அடி y ஐ சுமார் சாய்வு × அடி = {m} × {dx} = <b>{dy}</b> மாற்றுகிறது. எனவே f({x1}) ≈ {ap}.","sw.stepEx":"வளைவரை தொடுகோட்டை ஒட்டியே செல்வதால், {dx} என்ற சிறிய அடி y ஐ சுமார் சாய்வு × அடி = {m} × {dx} = <b>{dy}</b> மாற்றுகிறது. எனவே f({x1}) ≈ {ap} (சரியான மதிப்பு: {ex}).","sw.try":"முயன்று பாருங்கள்: சிறிய மாற்றம் dx ஐப் பெரிதாக்கி, மதிப்பீடு சரியான மதிப்பிலிருந்து விலகுவதைப் பாருங்கள்.",
  "name":"தொடுகோடுகள், செங்கோடுகள், தோராய மதிப்புகள்","fsub":"தொடுகோட்டின் சாய்வு f′(x₀); செங்கோடு அதற்குச் செங்குத்து; x₀ அருகே வளைவரை ஏறக்குறைய அதன் தொடுகோடே, எனவே dy ≈ f′(x₀)·dx",
  "idea":"மென்மையான வளைவரையை மிக அருகில் பார்த்தால் அது நேர்கோடு போலத் தெரியும்: அதுவே தொடுகோடு, சாய்வு f′(x₀). செங்கோடு அதற்குச் செங்குத்தான கோடு. வளைவரை தன் தொடுகோட்டை ஒட்டியிருப்பதால் சிறிய மாற்றம் dx, y-ஐ ஏறக்குறைய dy = f′(x₀)·dx மாற்றுகிறது: இப்படித்தான் √26 அல்லது பரப்பின் பிழை மதிப்பிடப்படுகிறது.",
  "p.fn":"வளைவரை y = f(x)","p.x0":"புள்ளி x₀","p.dx":"சிறிய மாற்றம் dx",
  "ex.hill":"⛰️ மலைப்பாதையின் சாய்வு","ex.headlight":"🚗 வளைவில் கார் முகப்பு விளக்கு ஒளி","ex.sqrt":"🧮 √26-இன் தோராய மதிப்பு","ex.area":"⭕ அளந்த பரப்பில் பிழை",
  "v.ang":"தொடுகோட்டின் கோணம்","v.tan":"தொடுகோடு","v.nor":"செங்கோடு","v.ap":"தோராய மதிப்பு","v.ex":"சரியான மதிப்பு",
  "t1":"x₀ = {x0}-இல் வளைவரை y = {f}-க்கு y₀ = {y0}, சாய்வு f′(x₀) = {m}: தொடுகோடு {ang}°-இல் உயர்கிறது. தொடுகோடு: {tan}.",
  "t2":"செங்கோடு தொடுகோட்டுக்குச் செங்குத்து, எனவே அதன் சாய்வு −1 ÷ f′(x₀) = {mn}. செங்கோடு: {nor}.",
  "t2f":"இங்கு தொடுகோடு கிடைமட்டம் (f′(x₀) = 0), எனவே செங்கோடு செங்குத்துக் கோடு {nor}.",
  "t3.hill":"கேளுங்கள்: மலையில் பாதை எங்கே மிகச் செங்குத்தாக, எங்கே சமமாக உள்ளது? உச்சியில் சாய்வு என்ன?",
  "t3.headlight":"கேளுங்கள்: காரின் முகப்பு விளக்குகள் சாலையின் தொடுகோட்டுத் திசையில் இருக்கும். வளைவில் அவை முன்னுள்ள சாலைக்குப் பதில் ஓரத்தை ஏன் ஒளிரச் செய்கின்றன?",
  "t3.sqrt":"கேளுங்கள்: எண்ணுக்கு அருகிலுள்ள முழு வர்க்கத்திலிருந்து ஏன் தொடங்குகிறோம்? மதிப்பீடு கூடுதலா, குறைவா, ஏன்?",
  "t3.area":"கேளுங்கள்: ஆரத்தில் {pc}% பிழை இருந்தால், பரப்பின் சதவீதப் பிழை ஏன் ஏறக்குறைய இருமடங்கு?",
  "t4":"வகையீடுகள்: dy = f′(x₀)·dx = {m} × {dx} = {dy}, எனவே f({x1}) ≈ {y0} + dy = {ap}. சரியான மதிப்பு {ex}: பிழை {err} மட்டுமே.",
  "q1":"y = {f}-க்கு x₀ = {x0}-இல்: தொடுகோட்டின் சாய்வு, தொடுகோடு மற்றும் செங்கோட்டின் சமன்பாடுகளைக் கண்டு, dx = {dx} கொண்டு f({x1})-ஐ மதிப்பிடுக.",
  "q2":"y = {f}-க்கு x = {a}-இல் தொடுகோடு, செங்கோட்டின் சமன்பாடுகளைக் காண்க.",
  "q3":"வகையீடுகளைப் பயன்படுத்தி √{v}-இன் தோராய மதிப்பைக் காண்க.",
  "q4":"ஒரு வட்டத்தின் ஆரம் {r} cm என அளக்கப்பட்டது, பிழை {d} cm. அதன் பரப்பில் தோராயப் பிழையைக் காண்க.",
  "s4":"பரப்பில் சதவீதப் பிழை ≈ 2 × ஆரத்தில் சதவீதப் பிழை = {p}%",
  "c.tan":"தொடுகோடு","c.nor":"செங்கோடு","c.ex":"சரியானது"
 },
 kn:{
   "sw.ex_hill":"ಒಂದು ಬೆಟ್ಟದ ದಾರಿ y = {f} ವಕ್ರರೇಖೆಯನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ನಾವು x = {x0} ನಲ್ಲಿ ನಿಂತಿದ್ದೇವೆ.","sw.ex_headlight":"ಒಂದು ರಸ್ತೆ y = {f} ಉದ್ದಕ್ಕೂ ಬಾಗುತ್ತದೆ. ಒಂದು ಕಾರು x = {x0} ನಲ್ಲಿದೆ; ಅದರ ಹೆಡ್‌ಲೈಟ್‌ಗಳು ಸ್ಪರ್ಶಕದ ದಿಕ್ಕಿನಲ್ಲಿ ಬೆಳಗುತ್ತವೆ.","sw.ex_sqrt":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ √{x1} ಬೇಕು; x = {x0} ಹತ್ತಿರ y = √x ವಕ್ರರೇಖೆಯನ್ನು ಬಳಸೋಣ.","sw.ex_area":"ಒಂದು ವೃತ್ತದ ತ್ರಿಜ್ಯವನ್ನು {x0} cm ಎಂದು ಅಳೆಯಲಾಗಿದೆ, ಆದರೆ ಅಳತೆಪಟ್ಟಿ {dx} cm ವರೆಗೆ ತಪ್ಪಾಗಬಹುದು. ವಿಸ್ತೀರ್ಣ (π × r²) ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ?","sw.idea":"ನಯವಾದ ವಕ್ರರೇಖೆಯನ್ನು ಹತ್ತಿರದಿಂದ ಹಿಗ್ಗಿಸಿ ನೋಡಿದರೆ ಅದು ನೇರವಾಗಿ ಕಾಣುತ್ತದೆ. ಆ ನೇರ ರೇಖೆಯೇ <b>ಸ್ಪರ್ಶಕ</b>; ಅದರ ಕಡಿದಾದತನವೇ ಇಳಿಜಾರು f′. ಅದಕ್ಕೆ ಲಂಬಕೋನದಲ್ಲಿರುವ ರೇಖೆ <b>ಲಂಬಕ</b>.","sw.at":"x = {x0} ನಲ್ಲಿ, y = {y0}, ಇಳಿಜಾರು {dl} = <b>{m}</b> (ಸ್ಪರ್ಶಕ {ang}° ಕೋನದಲ್ಲಿ ಏರುತ್ತದೆ).","sw.flat":"ಸ್ಪರ್ಶಕ ಸಮತಟ್ಟಾಗಿದೆ, ಆದ್ದರಿಂದ ಲಂಬಕ ನೇರವಾಗಿ ನಿಂತಿದೆ.","sw.norm":"ಲಂಬಕದ ಇಳಿಜಾರು −1 ÷ {m} = {mn}.","sw.step":"ವಕ್ರರೇಖೆ ಸ್ಪರ್ಶಕಕ್ಕೆ ಅಂಟಿಕೊಂಡೇ ಇರುವುದರಿಂದ, {dx} ಸಣ್ಣ ಹೆಜ್ಜೆ y ಯನ್ನು ಸುಮಾರು ಇಳಿಜಾರು × ಹೆಜ್ಜೆ = {m} × {dx} = <b>{dy}</b> ಬದಲಿಸುತ್ತದೆ. ಆದ್ದರಿಂದ f({x1}) ≈ {ap}.","sw.stepEx":"ವಕ್ರರೇಖೆ ಸ್ಪರ್ಶಕಕ್ಕೆ ಅಂಟಿಕೊಂಡೇ ಇರುವುದರಿಂದ, {dx} ಸಣ್ಣ ಹೆಜ್ಜೆ y ಯನ್ನು ಸುಮಾರು ಇಳಿಜಾರು × ಹೆಜ್ಜೆ = {m} × {dx} = <b>{dy}</b> ಬದಲಿಸುತ್ತದೆ. ಆದ್ದರಿಂದ f({x1}) ≈ {ap} (ನಿಖರ ಬೆಲೆ: {ex}).","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಣ್ಣ ಬದಲಾವಣೆ dx ಅನ್ನು ದೊಡ್ಡದಾಗಿಸಿ, ಅಂದಾಜು ನಿಖರ ಬೆಲೆಯಿಂದ ದೂರ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸ್ಪರ್ಶಕಗಳು, ಲಂಬಕಗಳು ಮತ್ತು ಅಂದಾಜುಗಳು","fsub":"ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು f′(x₀); ಲಂಬಕ ಅದಕ್ಕೆ ಲಂಬ; x₀ ಬಳಿ ವಕ್ರರೇಖೆ ಬಹುತೇಕ ಅದರ ಸ್ಪರ್ಶಕವೇ, ಆದ್ದರಿಂದ dy ≈ f′(x₀)·dx",
  "idea":"ನಯವಾದ ವಕ್ರರೇಖೆಯನ್ನು ತುಂಬ ಹತ್ತಿರದಿಂದ ನೋಡಿದರೆ ಅದು ಸರಳರೇಖೆಯಂತೆ ಕಾಣುತ್ತದೆ: ಅದೇ ಸ್ಪರ್ಶಕ, ಇಳಿಜಾರು f′(x₀). ಲಂಬಕ ಅದಕ್ಕೆ ಲಂಬವಾದ ರೇಖೆ. ವಕ್ರರೇಖೆ ತನ್ನ ಸ್ಪರ್ಶಕಕ್ಕೆ ಅಂಟಿಕೊಂಡಿರುವುದರಿಂದ ಸಣ್ಣ ಬದಲಾವಣೆ dx ನಿಂದ y ಸುಮಾರು dy = f′(x₀)·dx ಬದಲಾಗುತ್ತದೆ: ಹೀಗೆ √26 ಅಥವಾ ವಿಸ್ತೀರ್ಣದ ದೋಷವನ್ನು ಅಂದಾಜಿಸುತ್ತೇವೆ.",
  "p.fn":"ವಕ್ರರೇಖೆ y = f(x)","p.x0":"ಬಿಂದು x₀","p.dx":"ಸಣ್ಣ ಬದಲಾವಣೆ dx",
  "ex.hill":"⛰️ ಬೆಟ್ಟದ ದಾರಿಯ ಇಳಿಜಾರು","ex.headlight":"🚗 ತಿರುವಿನಲ್ಲಿ ಕಾರಿನ ಹೆಡ್‌ಲೈಟ್ ಬೆಳಕು","ex.sqrt":"🧮 √26 ಅಂದಾಜು","ex.area":"⭕ ಅಳೆದ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ದೋಷ",
  "v.ang":"ಸ್ಪರ್ಶಕದ ಕೋನ","v.tan":"ಸ್ಪರ್ಶಕ","v.nor":"ಲಂಬಕ","v.ap":"ಅಂದಾಜು ಬೆಲೆ","v.ex":"ನಿಖರ ಬೆಲೆ",
  "t1":"x₀ = {x0} ನಲ್ಲಿ ವಕ್ರರೇಖೆ y = {f} ಗೆ y₀ = {y0}, ಇಳಿಜಾರು f′(x₀) = {m}: ಸ್ಪರ್ಶಕ {ang}° ಯಲ್ಲಿ ಏರುತ್ತದೆ. ಸ್ಪರ್ಶಕ: {tan}.",
  "t2":"ಲಂಬಕ ಸ್ಪರ್ಶಕಕ್ಕೆ ಲಂಬ, ಆದ್ದರಿಂದ ಅದರ ಇಳಿಜಾರು −1 ÷ f′(x₀) = {mn}. ಲಂಬಕ: {nor}.",
  "t2f":"ಇಲ್ಲಿ ಸ್ಪರ್ಶಕ ಅಡ್ಡವಾಗಿದೆ (f′(x₀) = 0), ಆದ್ದರಿಂದ ಲಂಬಕ ನೇರ ಲಂಬ ರೇಖೆ {nor}.",
  "t3.hill":"ಕೇಳಿ: ಬೆಟ್ಟದ ಮೇಲೆ ದಾರಿ ಎಲ್ಲಿ ಹೆಚ್ಚು ಕಡಿದಾಗಿದೆ, ಎಲ್ಲಿ ಸಮತಟ್ಟಾಗಿದೆ? ತುದಿಯಲ್ಲಿ ಇಳಿಜಾರು ಎಷ್ಟು?",
  "t3.headlight":"ಕೇಳಿ: ಕಾರಿನ ಹೆಡ್‌ಲೈಟ್‌ಗಳು ರಸ್ತೆಯ ಸ್ಪರ್ಶಕದ ದಿಕ್ಕಿನಲ್ಲಿರುತ್ತವೆ. ತಿರುವಿನಲ್ಲಿ ಅವು ಮುಂದಿನ ರಸ್ತೆಯ ಬದಲು ಬದಿಯನ್ನು ಏಕೆ ಬೆಳಗುತ್ತವೆ?",
  "t3.sqrt":"ಕೇಳಿ: ಸಂಖ್ಯೆಯ ಹತ್ತಿರದ ಪೂರ್ಣ ವರ್ಗದಿಂದ ಏಕೆ ಆರಂಭಿಸುತ್ತೇವೆ? ಅಂದಾಜು ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ, ಏಕೆ?",
  "t3.area":"ಕೇಳಿ: ತ್ರಿಜ್ಯದಲ್ಲಿ {pc}% ದೋಷವಿದ್ದರೆ, ವಿಸ್ತೀರ್ಣದ ಶೇಕಡಾ ದೋಷ ಸುಮಾರು ಎರಡರಷ್ಟು ಏಕೆ?",
  "t4":"ಅವಕಲಗಳು: dy = f′(x₀)·dx = {m} × {dx} = {dy}, ಆದ್ದರಿಂದ f({x1}) ≈ {y0} + dy = {ap}. ನಿಖರ ಬೆಲೆ {ex}: ದೋಷ ಕೇವಲ {err}.",
  "q1":"y = {f} ಗೆ x₀ = {x0} ನಲ್ಲಿ: ಸ್ಪರ್ಶಕದ ಇಳಿಜಾರು, ಸ್ಪರ್ಶಕ ಮತ್ತು ಲಂಬಕದ ಸಮೀಕರಣಗಳನ್ನು ಕಂಡುಹಿಡಿದು, dx = {dx} ಬಳಸಿ f({x1}) ಅಂದಾಜಿಸಿ.",
  "q2":"y = {f} ಗೆ x = {a} ನಲ್ಲಿ ಸ್ಪರ್ಶಕ ಮತ್ತು ಲಂಬಕದ ಸಮೀಕರಣಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಅವಕಲಗಳನ್ನು ಬಳಸಿ √{v} ನ ಅಂದಾಜು ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ವೃತ್ತದ ತ್ರಿಜ್ಯವನ್ನು {r} cm ಎಂದು ಅಳೆಯಲಾಗಿದೆ, ದೋಷ {d} cm. ಅದರ ವಿಸ್ತೀರ್ಣದಲ್ಲಿನ ಅಂದಾಜು ದೋಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಶೇಕಡಾ ದೋಷ ≈ 2 × ತ್ರಿಜ್ಯದಲ್ಲಿ ಶೇಕಡಾ ದೋಷ = {p}%",
  "c.tan":"ಸ್ಪರ್ಶಕ","c.nor":"ಲಂಬಕ","c.ex":"ನಿಖರ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; tnb = route boost; parse(): fsq = square root, fci = circle / radius, er = "error / change of"
kw:{
  en:{law:["tangent and normal","tangents and normals","equation of the normal","equation of the tangent","normal to the curve","approximate value","approximation","differentials","error in the area","percentage error"],
    ex:{hill:["hill path","hill","mountain path"],headlight:["headlight","car on a bend","bend in the road"],sqrt:["√","square root","sqrt"],area:["error in the area","measured area","radius measured","measured with an error"]},
    param:{x0:["point"],dx:["change"]},
    tnb:["tangent and normal","equation of the normal","normal to the curve","differentials","error in the area","percentage error"],
    fsq:["square root"],fci:["circle","radius"],er:["error of","error","change of","increases by","dx"]},
  es:{law:["tangente y normal","recta normal","ecuación de la normal","valor aproximado","aproximación","diferenciales","error en el área","error porcentual"],
    ex:{hill:["sendero","colina","cerro"],headlight:["faro del coche","faros","coche en una curva"],sqrt:["√","raíz cuadrada"],area:["error en el área","área medida","radio medido"]},
    param:{x0:["punto"],dx:["cambio"]},
    tnb:["tangente y normal","recta normal","ecuación de la normal","diferenciales","error en el área","error porcentual"],
    fsq:["raíz cuadrada"],fci:["círculo","radio"],er:["error de","error","cambio de"]},
  hi:{law:["स्पर्श रेखा","अभिलंब","अवकलों","प्रतिशत त्रुटि"],
    ex:{hill:["पहाड़ी रास्त","पहाड़ी"],headlight:["हेडलाइट"],sqrt:["√","वर्गमूल"],area:["क्षेत्रफल में त्रुटि","त्रिज्या मापी"]},
    param:{x0:["बिंदु"],dx:["परिवर्तन"]},
    tnb:["स्पर्श रेखा और अभिलंब","अभिलंब","अवकलों","क्षेत्रफल में त्रुटि"],
    fsq:["वर्गमूल"],fci:["वृत्त","त्रिज्या"],er:["त्रुटि","परिवर्तन"]},
  te:{law:["స్పర్శరేఖ","అభిలంబ","ఉజ్జాయింపు","అవకలనాలు","శాతం దోషం"],
    ex:{hill:["కొండ దారి","కొండ"],headlight:["హెడ్‌లైట్","రోడ్డు మలుపు"],sqrt:["√","వర్గమూలం"],area:["వైశాల్యంలో దోషం","వ్యాసార్ధం కొలి"]},
    param:{x0:["బిందువు"],dx:["మార్పు"]},
    tnb:["అభిలంబ","ఉజ్జాయింపు","అవకలనాలు","వైశాల్యంలో దోషం"],
    fsq:["వర్గమూల"],fci:["వృత్త","వ్యాసార్ధ"],er:["దోషం","మార్పు"]},
  ta:{law:["தொடுகோடு","செங்கோடு","தோராய மதிப்பு","வகையீடுகள்","சதவீதப் பிழை"],
    ex:{hill:["மலைப்பாதை"],headlight:["முகப்பு விளக்கு","சாலை வளைவு"],sqrt:["√","வர்க்கமூலம்"],area:["பரப்பில் பிழை","ஆரம் அளந்த"]},
    param:{x0:["புள்ளி"],dx:["மாற்றம்"]},
    tnb:["செங்கோடு","தோராய மதிப்பு","வகையீடுகள்","பரப்பில் பிழை"],
    fsq:["வர்க்கமூல"],fci:["வட்ட","ஆரம்"],er:["பிழை","மாற்றம்"]},
  kn:{law:["ಸ್ಪರ್ಶಕ","ಲಂಬಕ","ಅಂದಾಜು ಬೆಲೆ","ಅವಕಲಗಳು","ಶೇಕಡಾ ದೋಷ"],
    ex:{hill:["ಬೆಟ್ಟದ ದಾರಿ","ಬೆಟ್ಟ"],headlight:["ಹೆಡ್‌ಲೈಟ್","ರಸ್ತೆ ತಿರುವು"],sqrt:["√","ವರ್ಗಮೂಲ"],area:["ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ದೋಷ","ತ್ರಿಜ್ಯ ಅಳೆ"]},
    param:{x0:["ಬಿಂದು"],dx:["ಬದಲಾವಣೆ"]},
    tnb:["ಲಂಬಕ","ಅಂದಾಜು ಬೆಲೆ","ಅವಕಲಗಳು","ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ದೋಷ"],
    fsq:["ವರ್ಗಮೂಲ"],fci:["ವೃತ್ತ","ತ್ರಿಜ್ಯ"],er:["ದೋಷ","ಬದಲಾವಣೆ"]}
}
});
})(window.TB);
