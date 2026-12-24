// Radian Measure & Trigonometric Equations (general solutions) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='trigeq', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GAT=function(p,r,ex){ return [tx('g1')]; }, GAP=function(p,r,ex){ const k=pick([1,2,3,4]);
  return [{q:tx('qt',{k}),steps:[tx('st1',{k}),`kx = π/2 + nπ → x = π/${2*k} + nπ/${k}`],ans:tx('at',{p:k===1?'π':'π/'+k,a:k===1?'π/2':'π/'+(2*k)})}]; };
const FN=['sin','cos','tan'], PI=Math.PI, TAU=2*Math.PI;
const fOf=p=>{ const i=FN.indexOf(p.fn); return i<0?0:i; };   // any unknown function → sin
const EV=[Math.sin,Math.cos,Math.tan];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
// an angle in radians as a multiple of π when it is a multiple of π/12 (5π/6, −π/4, 2π), else a decimal
const piS=x=>{ if(!isFinite(x)) return '—'; const k=Math.round(x/PI*12); if(Math.abs(x/PI*12-k)>1e-6) return fmt(x,3);
  if(k===0) return '0'; const g=gcd(Math.abs(k),12), nu=k/g, de=12/g, s=nu<0?'−':'', a=Math.abs(nu);
  return s+(a===1?'':a)+'π'+(de===1?'':'/'+de); };
const norm=x=>{ let y=x%TAU; if(y<0) y+=TAU; return Math.abs(y-TAU)<1e-9?0:y; };
const VAL=s=>{ s=String(s).replace(/½/g,'1/2').replace(/[−–]/g,'-').replace(/\s+/g,''); const neg=s[0]==='-'; if(neg||s[0]==='+') s=s.slice(1);
  const term=t=>{ const m=t.match(/^(\d*\.?\d+)?√(\d*\.?\d+)$/); if(m) return (m[1]?+m[1]:1)*Math.sqrt(+m[2]); return +t; };
  const [a,b]=s.split('/'); const v=term(a)/(b!=null?term(b):1); return neg?-v:v; };
const EXS=['clock','ferris','board','wave'];
const GEN=r=>{ const A=piS(r.a); return r.i===0?'x = nπ + (−1)ⁿ('+A+')':r.i===1?'x = 2nπ ± '+A:'x = nπ + ('+A+')'; };
const EXR=(r,ex)=>{ // example readings for each solution in one turn
  const id=EXS.includes(ex&&ex.id)?ex.id:'board';
  if(id==='clock') return r.sols.map(x=>fmt(x/TAU*60,3)).join(', ');
  if(id==='wave') return r.sols.map(x=>fmt(x/TAU*10,3)).join(', ');
  return r.sols.map(piS).join(', '); };
TB.topic({
id:ID, subj:'math', ord:99, short:"sin x = sin α ⇒ x = nπ + (−1)ⁿα",
hint:[],
// "sin x = ½", "general solution", "trigonometric equation" beat Heights & Distances (sin, cos, tan), Trig Identities (Ferris wheel) and Circles (clock)
route:[{re:'(sin|cos|tan)\\s*\\(?\\s*[xθ]\\s*\\)?\\s*=\\s*[-−+]?\\s*[\\d√½]|general solution|trigonometric equation|principal solution|radian measure|convert [^.]{0,20}to radians|soluci[oó]n general|ecuaci[oó]n trigonom|a radianes', kw:'teb', s:24}],
formula:'sin x = sin α ⇒ x = nπ + (−1)ⁿα · cos x = cos α ⇒ x = 2nπ ± α · tan x = tan α ⇒ x = nπ + α · π rad = 180°',
params:{ fn:{l:'p.fn',choice:FN}, v:{l:'p.v',u:'',min:-3,max:3,step:0.01}, n:{l:'p.n',u:'',min:-3,max:3,step:1} },
examples:[   // clock: angle measured clockwise from 12, tip height = r cos x; ferris: R = 10 m, height above the axle = R sin x; wave: level = 2 sin x m, one wave = 10 s
  {id:'clock',set:{fn:'cos',v:0.5,n:0}},
  {id:'ferris',set:{fn:'sin',v:0.6,n:0}},
  {id:'board',set:{fn:'sin',v:0.5,n:1}},
  {id:'wave',set:{fn:'sin',v:-0.5,n:0}}
],
calc(p){ const i=fOf(p), v0=+p.v, v=isFinite(v0)?clamp(v0,-3,3):0, n0=Math.round(+p.n), n=isFinite(n0)?clamp(n0,-3,3):0;
  const ok=i===2||Math.abs(v)<=1+1e-12, vv=clamp(v,-1,1);
  const a=!ok?NaN:i===0?Math.asin(vv):i===1?Math.acos(vv):Math.atan(v);
  let sols=[]; if(ok){ const c=i===0?[a,PI-a]:i===1?[a,TAU-a]:[a,a+PI]; c.map(norm).forEach(x=>{ if(!sols.some(y=>Math.abs(y-x)<1e-9)) sols.push(x); }); sols.sort((x,y)=>x-y); }
  const xn=!ok?NaN:i===0?n*PI+(n%2?-a:a):i===1?2*n*PI+a:n*PI+a, xn2=i===1&&ok?2*n*PI-a:NaN;
  return {i,f:FN[i],v,n,ok,a,sols,xn,xn2}; },
vals(p,r,ex){ const ad=r.ok?fmt(r.a/RAD)+'°':'—';
  return [[tx('v.eq'),r.f+' x = '+fmt(r.v,3)],[tx('v.pv'),r.ok?'α = '+piS(r.a)+' = '+ad:tx('none')],[tx('v.sols'),r.ok?r.sols.map(piS).join(', '):'—'],
    [tx('v.gen'),r.ok?GEN(r):'—'],['n = '+r.n,r.ok?'x = '+piS(r.xn)+(r.i===1&&isFinite(r.xn2)&&Math.abs(r.xn2-r.xn)>1e-9?', '+piS(r.xn2):''):'—'],[tx('v.deg'),r.ok?r.sols.map(x=>fmt(x/RAD)+'°').join(', '):'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=EXS.includes(ex&&ex.id)?ex.id:'board', v=fmt(r.v,3).replace('-','−'), f=r.f, eq=`${f} x = ${v}`, S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); equations and numbers are filled in with {placeholders}.
  const nat={clock:'cos',ferris:'sin',wave:'sin'}[id], fit=nat===f;
  out.push(id==='board'?S('board',{eq}):fit?S('fit_'+id,{eq}):S('gen_'+id)+' '+S('solve',{eq}));
  out.push(S('idea'));
  if(!r.ok){ out.push(S('none',{f,eq}));
    out.push(S('noneTry')); return out; }
  out.push(S('one',{q:piS(r.a).includes('π')||r.a===0?'=':'≈',a:piS(r.a),ad:fmt(r.a/RAD),s:r.sols.map(piS).join(', '),sd:r.sols.map(x=>fmt(x/RAD)+'°').join(', ')})+' '+S(r.i===2?'tTan':r.sols.length===1?'tOne':r.i===0?'tH':'tA'));
  const xn=r.i===1&&isFinite(r.xn2)&&Math.abs(r.xn2-r.xn)>1e-9?S('and',{a:piS(r.xn),b:piS(r.xn2)}):piS(r.xn);
  out.push(S(r.i===2?'turnHalf':'turnFull',{n:r.n,x:xn})
    +(id==='clock'&&fit?' '+S('clockM',{m:EXR(r,ex)}):id==='wave'&&fit?' '+S('waveS',{s:EXR(r,ex)}):id==='ferris'&&fit?' '+S('ferrisM',{d:fmt(10*r.v,3).replace('-','−')}):''));
  out.push(S(r.i===2?'tryTan':'tryOne'));
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const id=EXS.includes(ex&&ex.id)?ex.id:'board';
  const o={f:r.f,v:fmt(r.v,3),a:r.ok?piS(r.a):'—',ad:r.ok?fmt(r.a/RAD):'—',sols:r.ok?r.sols.map(piS).join(', '):'—',gen:r.ok?GEN(r):'—',n:r.n,xn:r.ok?piS(r.xn):'—',
    h:fmt(10*r.v,3),w:fmt(2*r.v,3),ex:r.ok?EXR(r,ex):'—',ar:r.ok?fmt(r.a,3):'—'};
  return [tx(r.ok?'t1':'t1n',o),tx(r.ok?'t2':'t2n',o),tx('t3.'+id,o),tx('t4',o)]; },
draw(c,W,H,p,r,t,ex){
  const id=EXS.includes(ex&&ex.id)?ex.id:'board', fin=t>=999, clock=id==='clock';
  if(id==='board') sky(c,W,H,'#1f3b2d','#173022'); else if(id==='wave') sky(c,W,H,THEME.sky2,THEME.sky); else sky(c,W,H);
  const ink=id==='board'?'#e8f5e9':THEME.ink, mut=id==='board'?'#a5d6a7':THEME.muted;
  // ---- left: the unit circle (clock: angle clockwise from 12; otherwise anticlockwise from the +x axis)
  const cx=210, cy=300, R=150, U=x=>clock?[Math.sin(x),Math.cos(x)]:[Math.cos(x),Math.sin(x)], P=x=>{ const u=U(x); return [cx+R*u[0],cy-R*u[1]]; };
  if(id==='ferris'){ c.strokeStyle='#8d6e63'; c.lineWidth=6; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx-70,cy+R+40); c.moveTo(cx,cy); c.lineTo(cx+70,cy+R+40); c.stroke();
    const sp=fin?0:t*0.25; c.strokeStyle='rgba(141,110,99,0.7)'; c.lineWidth=2; for(let k=0;k<8;k++){ const q=P(sp+k*PI/4); c.beginPath(); c.moveTo(cx,cy); c.lineTo(...q); c.stroke(); }
    for(let k=0;k<8;k++){ const q=P(sp+k*PI/4); c.fillStyle=['#ef5350','#42a5f5','#66bb6a','#ffca28'][k%4]; rr(c,q[0]-10,q[1]-4,20,16,4); c.fill(); } }
  if(clock){ c.fillStyle='rgba(255,255,255,0.10)'; c.beginPath(); c.arc(cx,cy,R+22,0,7); c.fill();
    c.fillStyle=mut; c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle';
    [[0,'12'],[PI/2,'3'],[PI,'6'],[3*PI/2,'9']].forEach(([x,s])=>{ const u=U(x); c.fillText(s,cx+(R+12)*u[0],cy-(R+12)*u[1]); }); }
  c.strokeStyle=mut; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
  c.lineWidth=1; c.beginPath(); c.moveTo(cx-R-20,cy); c.lineTo(cx+R+20,cy); c.moveTo(cx,cy-R-20); c.lineTo(cx,cy+R+20); c.stroke();
  // the line of the value: sin ↔ height (clock: cos ↔ height), cos ↔ across; tan: the touching line at (1, v)
  const across=(r.i===1)!==clock;
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.setLineDash([8,6]); c.beginPath();
  if(r.i===2){ const ty=cy-R*clamp(r.v,-1.6,1.6); c.moveTo(cx+R,cy-R*1.6); c.lineTo(cx+R,cy+R*1.6); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx+R,ty,6,0,7); c.fill(); c.setLineDash([5,5]); c.beginPath(); c.moveTo(cx-R,cy+(ty-cy)*-1); c.lineTo(cx+R,ty); }
  else if(across){ const lx=cx+R*clamp(r.v,-1.15,1.15); c.moveTo(lx,cy-R-24); c.lineTo(lx,cy+R+24); }
  else { const ly=cy-R*clamp(r.v,-1.15,1.15); c.moveTo(cx-R-24,ly); c.lineTo(cx+R+24,ly); }
  c.stroke(); c.setLineDash([]);
  // a radius sweeping round; at t = 999 it rests on the principal value
  const sw=fin?(r.ok?r.a:0):(t*0.7)%TAU, q=P(sw);
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(...q); c.stroke();
  c.strokeStyle=mut; c.lineWidth=2; c.beginPath(); const b0=clock?-PI/2:0; if(clock) c.arc(cx,cy,28,b0,b0+norm(sw)); else c.arc(cx,cy,28,0,-norm(sw),true); c.stroke();
  // the solutions in one turn
  r.sols.forEach((x,k)=>{ const s=P(x); const near=Math.abs(Math.atan2(Math.sin(sw-x),Math.cos(sw-x)))<0.25;
    c.fillStyle=k===0?THEME.good:THEME.force; c.beginPath(); c.arc(s[0],s[1],near?11:8,0,7); c.fill();
    const u=U(x); label(c,'x = '+piS(x),clamp(cx+(R+42)*u[0],50,400),clamp(cy-(R+30)*u[1],40,520),k===0?THEME.good:THEME.force,14);
    if(clock){ c.strokeStyle=k===0?THEME.good:THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+(R-14)*u[0],cy-(R-14)*u[1]); c.stroke(); } });
  if(!r.ok) label(c,tx('c.none'),cx,cy+R+44,THEME.force,15);
  else label(c,r.f+' x = '+fmt(r.v,3),cx,48,THEME.gold,16);
  // ---- right: the graph of y = f(x) for −4π ≤ x ≤ 4π with every solution marked
  const gx0=455, gx1=940, gy0=225, gy1=505, mid=(gy0+gy1)/2, xs=x=>gx0+(x+4*PI)/(8*PI)*(gx1-gx0), ys=y=>mid-clamp(y,-2.2,2.2)/2.2*(gy1-gy0)/2;
  if(id==='wave'){ c.fillStyle='rgba(66,165,245,0.18)'; c.fillRect(gx0,mid,gx1-gx0,gy1-mid); }
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); for(let k=-8;k<=8;k++){ c.moveTo(xs(k*PI/2),gy0); c.lineTo(xs(k*PI/2),gy1); } c.stroke();
  c.strokeStyle=mut; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx0,mid); c.lineTo(gx1,mid); c.moveTo(xs(0),gy0); c.lineTo(xs(0),gy1); c.stroke();
  c.fillStyle=mut; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top';
  [-4,-2,2,4].forEach(k=>c.fillText(piS(k*PI),xs(k*PI),gy1+4)); c.fillText('0',xs(0)+8,gy1+4);
  const kk=fin?1:clamp((t%8)/5,0,1);
  c.save(); c.beginPath(); c.rect(gx0,gy0,gx1-gx0,gy1-gy0); c.clip();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); let pen=false;
  for(let j=0;j<=480*kk;j++){ const x=-4*PI+8*PI*j/480, y=EV[r.i](x); if(!isFinite(y)||Math.abs(y)>6){ pen=false; continue; } pen?c.lineTo(xs(x),ys(y)):c.moveTo(xs(x),ys(y)); pen=true; } c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([7,5]); c.beginPath(); c.moveTo(gx0,ys(r.v)); c.lineTo(gx1,ys(r.v)); c.stroke(); c.setLineDash([]);
  if(r.ok){ const per=r.i===2?PI:TAU, base=r.i===2?[r.sols[0]]:r.sols;
    for(let k=-6;k<=6;k++) base.forEach(x0=>{ const x=x0+k*per; if(x<-4*PI-1e-9||x>4*PI+1e-9) return; c.fillStyle=THEME.force; c.beginPath(); c.arc(xs(x),ys(r.v),5,0,7); c.fill(); });
    [r.xn,r.xn2].forEach(x=>{ if(isFinite(x)&&Math.abs(x)<=4*PI+1e-9){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(xs(x),ys(r.v),9,0,7); c.fill(); } }); }
  if(r.i===2){ c.strokeStyle=THEME.fric; c.lineWidth=1.5; c.setLineDash([4,5]); c.beginPath(); for(let k=-4;k<4;k++){ const x=PI/2+k*PI; c.moveTo(xs(x),gy0); c.lineTo(xs(x),gy1); } c.stroke(); c.setLineDash([]); }
  c.restore();
  label(c,'y = '+r.f+' x',gx0+50,gy0+14,THEME.vel,14); if(r.i===2) label(c,'x = π/2 + nπ',(gx0+gx1)/2,gy1+26,THEME.fric,13);
  if(r.ok) label(c,'n = '+r.n+': x = '+piS(r.xn),gx1-90,gy0+14,THEME.gold,14);
  // ---- top right: the numbers
  readout(c,[r.ok?'α = '+piS(r.a)+' = '+fmt(r.a/RAD)+'°':'|'+fmt(r.v,3)+'| > 1',tx('c.turn')+': '+(r.ok?r.sols.map(piS).join(', '):'—'),r.ok?GEN(r):tx('c.none'),
    tx('c.rad')],455,20);
  const ic={clock:'🕐',ferris:'🎡',board:'🏫',wave:'🌊'}[id];
  c.save(); c.font='46px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,900,60+(fin?0:4*Math.sin(t*2))); c.restore();
  if(r.ok&&id!=='board') label(c,exT(this,ex,'c')+': '+EXR(r,ex),700,182,THEME.good,15);
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){
  const cur={from:true,q:tx('q1',{f:r.f,v:fmt(r.v,3)}),
    steps:r.ok?[tx('s1a',{a:piS(r.a),d:fmt(r.a/RAD)}),tx('s1b',{s:r.sols.map(piS).join(', ')}),GEN(r)+(r.n?` ⇒ n = ${r.n}: x = ${piS(r.xn)}`:'')]:[`|${fmt(r.v,3)}| > 1`,tx('s.none')],
    ans:r.ok?r.sols.map(piS).join(', ')+' · '+GEN(r):tx('none')};
  // 2: degrees → radians
  const d2=pick([30,45,60,72,90,120,135,150,210,225,240,270,300,315,330]);
  const q2={q:tx('q2',{d:d2}),steps:[tx('s2'),`${d2} × π ÷ 180 = ${piS(d2*RAD)}`],ans:piS(d2*RAD)+' '+tx('u.rad')};
  // 3: general solution of a standard equation
  const [f3,v3,a3]=pick([[0,'√3/2',PI/3],[1,'−1/2',2*PI/3],[2,'−1',-PI/4],[0,'−1/2',-PI/6],[1,'1/√2',PI/4],[2,'√3',PI/3],[1,'√3/2',PI/6],[0,'1/√2',PI/4],[2,'1/√3',PI/6]]);
  const g3=f3===0?`x = nπ + (−1)ⁿ(${piS(a3)})`:f3===1?`x = 2nπ ± ${piS(a3)}`:`x = nπ + (${piS(a3)})`;
  const q3={q:tx('q3',{e:`${FN[f3]} x = ${v3}`}),steps:[`${FN[f3]} (${piS(a3)}) = ${v3} ⇒ α = ${piS(a3)}`,g3],ans:g3+', n ∈ ℤ'};
  // 4: a clock's minute hand: angle in radians and the arc its tip moves
  const L4=pick([6,8,10,12,15]), m4=pick([5,10,15,20,25,40,45]), th=m4/60*TAU;
  const q4={q:tx('q4',{L:L4,m:m4}),steps:[`θ = ${m4} ÷ 60 × 2π = ${piS(th)}`,`l = rθ = ${L4} × ${piS(th)} = ${fmt(L4*th,3)}`],ans:`θ = ${piS(th)}, l = ${fmt(L4*th,3)} cm`};
  return [cur,q2,q3,q4]; },
// "sin x = 1/2", "cos θ = −√3/2", "tan x = 1" → fn and v; "n = 2" → n; a Ferris prompt "radius 10 m, 6 m above" → v = 6 ÷ 10
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-').replace(/½/g,'1/2'), K=x.KW||{}; let m;
  const used=(a,b)=>nums.forEach(n=>{ if(n.kind!=='used'&&n.at>=a&&n.at<b) n.kind='used'; });
  const E=/(sin|cos|tan)\s*\(?\s*[xθ]\s*\)?\s*=\s*([-+]?\s*(?:\d*\.?\d+)?\s*√?\s*\d*\.?\d+(?:\s*\/\s*(?:\d*\.?\d+)?\s*√?\s*\d*\.?\d+)?)/;
  if((m=raw.match(E))){ const v=VAL(m[2]); setP('fn',m[1]); if(isFinite(v)) setP('v',v,m[1]+' x = '+fmt(v,3)); used(m.index,m.index+m[0].length); }
  else { const f=raw.match(/\b(sin|cos|tan)\b/); if(f) setP('fn',f[1]);
    const L=nums.filter(n=>n.kind==='length'); if(L.length>=2){ const a=L[0].v*L[0].f, b=L[1].v*L[1].f, big=Math.max(a,b), sm=Math.min(a,b);
      if(big>0){ const v=sm/big*(x.has(q,K.dn||[])?-1:1); setP('fn',f?f[1]:'sin'); setP('v',v,'v = '+fmt(sm)+' ÷ '+fmt(big)+' = '+fmt(v,3)); L[0].kind='used'; L[1].kind='used'; } } }
  if((m=raw.match(/\bn\s*=\s*(-?\d+)/))){ setP('n',+m[1]); used(m.index,m.index+m[0].length); } },
tests:[
  ["en","solve sin x = 1/2 on the board: general solution","board",{"fn":"sin","v":0.5}],
  ["en","clock: minute hand tip height cos x = 0.5, angle in radians","clock",{"fn":"cos","v":0.5}],
  ["en","ferris wheel radius 10 m: when is a seat 6 m above the axle? solve sin x = 0.6","ferris",{"fn":"sin","v":0.6}],
  ["en","sea wave timing: the water level gives sin x = -0.5, find all solutions","wave",{"fn":"sin","v":-0.5}],
  ["en","general solution of tan x = -1 on the board, n = 2","board",{"fn":"tan","v":-1,"n":2}],
  ["es","resolver en la pizarra cos x = -1/2, solución general","board",{"fn":"cos","v":-0.5}],
  ["hi","त्रिकोणमितीय समीकरण sin x = √3/2 का व्यापक हल","board",{"fn":"sin","v":0.866}],
  ["te","జెయింట్ వీల్ ఊయల: sin x = 0.8 సాధారణ సాధన","ferris",{"fn":"sin","v":0.8}],
  ["ta","கடிகார முள்: cos x = 0, ரேடியன் அளவில்","clock",{"fn":"cos","v":0}],
  ["kn","ಸಮುದ್ರ ಅಲೆ ಸಮಯ: sin x = -0.8 ಸಾಮಾನ್ಯ ಪರಿಹಾರ","wave",{"fn":"sin","v":-0.8}]
],
i18n:{
 en:{
   "sw.and":"{a} and {b}","sw.board":"On the board: find every angle x with {eq}.","sw.fit_clock":"A clock's minute hand: its tip is r × cos x above the centre, where x is its angle from 12. When is {eq}?","sw.fit_ferris":"A Ferris wheel seat is 10 × sin x metres above the axle, where x is the seat's angle. When is {eq}?","sw.fit_wave":"The sea level is 2 × sin x metres, where x tracks how far through a wave we are. When is {eq}?","sw.gen_clock":"A clock's minute hand turns all hour, through every angle x.","sw.gen_ferris":"A Ferris wheel seat turns through every angle x.","sw.gen_wave":"A sea wave goes through every angle x, again and again.","sw.solve":"We solve {eq}.","sw.idea":"Angles here are in <b>radians</b>: a full turn is 2π (π ≈ 3.14), so π is half a turn, 180°. The circle repeats every turn, so the equation has <b>many</b> answers.","sw.none":"{f} x is always between −1 and 1, so {eq} has <b>no answer</b> at all.","sw.noneTry":"Try it: move v back between −1 and 1. The answers appear on the circle.","sw.one":"One answer comes from the calculator: x {q} {a} ({ad}°). In one turn the answers are <b>{s}</b> ({sd}).","sw.tTan":"tan repeats every half turn.","sw.tOne":"Here the two points meet in one.","sw.tH":"Two points on the circle sit at the same height.","sw.tA":"Two points on the circle sit the same distance across.","sw.turnHalf":"Adding whole half turns (π) gives more answers forever. The board's choice n = {n} gives x = {x}.","sw.turnFull":"Adding whole turns (2π) gives more answers forever. The board's choice n = {n} gives x = {x}.","sw.clockM":"On the clock that is {m} minutes past the hour.","sw.waveS":"If one wave takes 10 s, that is {s} s into each wave.","sw.ferrisM":"The seat is then {d} m from the axle.","sw.tryTan":"Try it: tan can take any value: slide v far up. There is still one answer each half turn.","sw.tryOne":"Try it: set v to 1. The two answers in a turn merge into one.",
  "g1":"Graph of tan x: its period is π (not 2π), and it has vertical asymptotes at x = π/2 + nπ, where cos x = 0 (dashed lines when tan is chosen). Between two asymptotes it rises through every real number, so tan x = v always has exactly one solution per period.","qt":"Find the period of y = tan({k}x) and where its vertical asymptotes are.","st1":"tan has period π, so tan({k}x) has period π ÷ {k}; asymptotes where cos({k}x) = 0","at":"period {p}; asymptotes at x = {a} + n × {p}",
  "name":"Radian Measure & Trigonometric Equations","fsub":"π rad = 180°; every trigonometric equation has infinitely many solutions, one family per turn of the circle",
  "idea":"Measure angles in radians: arc length ÷ radius, so a full turn is 2π. To solve sin x = v, find one angle α that works (the principal value), then every angle with the same height on the unit circle: x = nπ + (−1)ⁿα. For cos x = v it is 2nπ ± α, for tan x = v it is nπ + α.",
  "p.fn":"equation","p.v":"value v (right side)","p.n":"which solution n",
  "ex.clock":"🕐 Clock hand angles in radians","ex.ferris":"🎡 Ferris wheel seat heights","ex.board":"🏫 Solving sin x = ½ on the board","ex.wave":"🌊 Timing a sea wave",
  "clock.c":"minutes past the hour","ferris.c":"seat angles x","board.c":"solutions","wave.c":"seconds into each wave",
  "v.eq":"equation","v.pv":"principal value","v.sols":"solutions, 0 ≤ x < 2π","v.gen":"general solution","v.deg":"same in degrees","none":"no solution","u.rad":"rad",
  "t1":"{f} x = {v}: the principal value is α = {a} ({ad}°). In one turn, 0 ≤ x < 2π, the solutions are {sols}.",
  "t1n":"{f} x = {v} has no solution: sin x and cos x always stay between −1 and 1.",
  "t2":"Going round again gives more solutions. General solution: {gen}. With n = {n}: x = {xn}.",
  "t2n":"No angle works, so there is no general solution either. Try a value v between −1 and 1.",
  "t3.clock":"Ask: the tip of the minute hand is at height r cos x above the centre (x from 12 o'clock). It is at {v}·r at {ex} minutes past the hour. Why twice an hour?",
  "t3.ferris":"Ask: on a wheel of radius 10 m a seat is {h} m above the axle when sin x = {v}, at x = {ex}. Why does each height (except top and bottom) come twice per turn?",
  "t3.board":"Ask: why does {f} x = {v} have infinitely many solutions? Where do they show on the graph?",
  "t3.wave":"Ask: the water level is 2 sin x m, so here it is {w} m. If one wave takes 10 s, it is at that level {ex} s into each wave. When next?",
  "t4":"Radians: angle = arc ÷ radius, so 2π rad = 360° and 1 rad ≈ 57.3°. Here α = {a} = {ar} rad.",
  "q1":"Solve {f} x = {v}: find the principal value, all solutions with 0 ≤ x < 2π, and the general solution.",
  "s1a":"principal value α = {a} = {d}°","s1b":"solutions in 0 ≤ x < 2π: {s}","s.none":"the value is outside −1 … 1, so there is no solution",
  "q2":"Convert {d}° to radians.","s2":"radians = degrees × π ÷ 180",
  "q3":"Find the general solution of {e}.",
  "q4":"The minute hand of a clock is {L} cm long. Through what angle in radians does it turn in {m} minutes, and how far does its tip move?",
  "c.none":"no solution: |v| > 1","c.turn":"one turn","c.rad":"π rad = 180°, 1 rad ≈ 57.3°"
 },
 es:{
   "sw.and":"{a} y {b}","sw.board":"En la pizarra: encuentra todos los ángulos x con {eq}.","sw.fit_clock":"El minutero de un reloj: su punta está r × cos x por encima del centro, donde x es su ángulo desde las 12. ¿Cuándo es {eq}?","sw.fit_ferris":"El asiento de una noria está 10 × sin x metros por encima del eje, donde x es el ángulo del asiento. ¿Cuándo es {eq}?","sw.fit_wave":"El nivel del mar es 2 × sin x metros, donde x indica por qué parte de la ola vamos. ¿Cuándo es {eq}?","sw.gen_clock":"El minutero de un reloj gira toda la hora, pasando por todos los ángulos x.","sw.gen_ferris":"El asiento de una noria pasa por todos los ángulos x.","sw.gen_wave":"Una ola del mar pasa por todos los ángulos x, una y otra vez.","sw.solve":"Resolvemos {eq}.","sw.idea":"Aquí los ángulos van en <b>radianes</b>: una vuelta completa es 2π (π ≈ 3.14), así que π es media vuelta, 180°. El círculo se repite en cada vuelta, así que la ecuación tiene <b>muchas</b> respuestas.","sw.none":"{f} x siempre está entre −1 y 1, así que {eq} <b>no tiene solución</b>.","sw.noneTry":"Pruébalo: vuelve a poner v entre −1 y 1. Las respuestas aparecen en el círculo.","sw.one":"Una respuesta sale de la calculadora: x {q} {a} ({ad}°). En una vuelta las respuestas son <b>{s}</b> ({sd}).","sw.tTan":"tan se repite cada media vuelta.","sw.tOne":"Aquí los dos puntos se juntan en uno.","sw.tH":"Dos puntos del círculo están a la misma altura.","sw.tA":"Dos puntos del círculo están a la misma distancia en horizontal.","sw.turnHalf":"Sumar medias vueltas enteras (π) da más respuestas sin fin. La elección de la pizarra, n = {n}, da x = {x}.","sw.turnFull":"Sumar vueltas enteras (2π) da más respuestas sin fin. La elección de la pizarra, n = {n}, da x = {x}.","sw.clockM":"En el reloj eso son {m} minutos después de la hora en punto.","sw.waveS":"Si una ola tarda 10 s, eso es {s} s dentro de cada ola.","sw.ferrisM":"El asiento está entonces a {d} m del eje.","sw.tryTan":"Pruébalo: tan puede tomar cualquier valor: sube mucho v. Sigue habiendo una respuesta por cada media vuelta.","sw.tryOne":"Pruébalo: pon v en 1. Las dos respuestas de una vuelta se juntan en una.",
  "g1":"Gráfica de tan x: su periodo es π (no 2π) y tiene asíntotas verticales en x = π/2 + nπ, donde cos x = 0 (líneas discontinuas al elegir tan). Entre dos asíntotas sube por todos los números reales, así que tan x = v siempre tiene exactamente una solución por periodo.","qt":"Halla el periodo de y = tan({k}x) y dónde están sus asíntotas verticales.","st1":"tan tiene periodo π, así que tan({k}x) tiene periodo π ÷ {k}; asíntotas donde cos({k}x) = 0","at":"periodo {p}; asíntotas en x = {a} + n × {p}",
  "name":"Medida en radianes y ecuaciones trigonométricas","fsub":"π rad = 180°; toda ecuación trigonométrica tiene infinitas soluciones, una familia por cada vuelta del círculo",
  "idea":"Mide los ángulos en radianes: longitud del arco ÷ radio, así que una vuelta completa es 2π. Para resolver sen x = v, halla un ángulo α que cumpla (el valor principal) y luego todos los ángulos con la misma altura en el círculo unidad: x = nπ + (−1)ⁿα. Para cos x = v es 2nπ ± α, y para tan x = v es nπ + α.",
  "p.fn":"ecuación","p.v":"valor v (lado derecho)","p.n":"qué solución n",
  "ex.clock":"🕐 Ángulos de las agujas del reloj en radianes","ex.ferris":"🎡 Alturas de una noria","ex.board":"🏫 Resolver sen x = ½ en la pizarra","ex.wave":"🌊 Cronometrar una ola",
  "clock.c":"minutos después de la hora","ferris.c":"ángulos de la cabina x","board.c":"soluciones","wave.c":"segundos de cada ola",
  "v.eq":"ecuación","v.pv":"valor principal","v.sols":"soluciones, 0 ≤ x < 2π","v.gen":"solución general","v.deg":"en grados","none":"sin solución","u.rad":"radianes",
  "t1":"{f} x = {v}: el valor principal es α = {a} ({ad}°). En una vuelta, 0 ≤ x < 2π, las soluciones son {sols}.",
  "t1n":"{f} x = {v} no tiene solución: sen x y cos x siempre están entre −1 y 1.",
  "t2":"Al dar otra vuelta salen más soluciones. Solución general: {gen}. Con n = {n}: x = {xn}.",
  "t2n":"Ningún ángulo sirve, así que tampoco hay solución general. Prueba un valor v entre −1 y 1.",
  "t3.clock":"Pregunta: la punta del minutero está a una altura r cos x sobre el centro (x desde las 12). Está a {v}·r a los {ex} minutos de la hora. ¿Por qué dos veces por hora?",
  "t3.ferris":"Pregunta: en una noria de radio 10 m una cabina está {h} m sobre el eje cuando sen x = {v}, en x = {ex}. ¿Por qué cada altura (salvo arriba y abajo) se repite dos veces por vuelta?",
  "t3.board":"Pregunta: ¿por qué {f} x = {v} tiene infinitas soluciones? ¿Dónde se ven en la gráfica?",
  "t3.wave":"Pregunta: el nivel del agua es 2 sen x m, así que aquí es {w} m. Si una ola dura 10 s, está a ese nivel a los {ex} s de cada ola. ¿Cuándo la próxima vez?",
  "t4":"Radianes: ángulo = arco ÷ radio, así que 2π rad = 360° y 1 rad ≈ 57,3°. Aquí α = {a} = {ar} rad.",
  "q1":"Resuelve {f} x = {v}: halla el valor principal, todas las soluciones con 0 ≤ x < 2π y la solución general.",
  "s1a":"valor principal α = {a} = {d}°","s1b":"soluciones en 0 ≤ x < 2π: {s}","s.none":"el valor está fuera de −1 … 1, así que no hay solución",
  "q2":"Convierte {d}° a radianes.","s2":"radianes = grados × π ÷ 180",
  "q3":"Halla la solución general de {e}.",
  "q4":"El minutero de un reloj mide {L} cm. ¿Qué ángulo en radianes gira en {m} minutos y cuánto recorre su punta?",
  "c.none":"sin solución: |v| > 1","c.turn":"una vuelta","c.rad":"π rad = 180°, 1 rad ≈ 57,3°"
 },
 hi:{
   "sw.and":"{a} और {b}","sw.board":"बोर्ड पर: वे सभी कोण x ढूँढो जिनके लिए {eq}।","sw.fit_clock":"घड़ी की मिनट की सुई: उसका सिरा केंद्र से r × cos x ऊपर है, जहाँ x उसका 12 से कोण है। {eq} कब है?","sw.fit_ferris":"विशाल झूले की सीट धुरी से 10 × sin x मीटर ऊपर है, जहाँ x सीट का कोण है। {eq} कब है?","sw.fit_wave":"समुद्र का स्तर 2 × sin x मीटर है, जहाँ x बताता है कि हम लहर में कितना आगे हैं। {eq} कब है?","sw.gen_clock":"घड़ी की मिनट की सुई पूरे घंटे घूमती है, हर कोण x से गुज़रते हुए।","sw.gen_ferris":"विशाल झूले की सीट हर कोण x से घूमती है।","sw.gen_wave":"समुद्र की लहर बार-बार हर कोण x से गुज़रती है।","sw.solve":"हम {eq} हल करते हैं।","sw.idea":"यहाँ कोण <b>रेडियन</b> में हैं: पूरा चक्कर 2π है (π ≈ 3.14), इसलिए π आधा चक्कर है, 180°। वृत्त हर चक्कर में दोहराता है, इसलिए समीकरण के <b>कई</b> उत्तर हैं।","sw.none":"{f} x हमेशा −1 और 1 के बीच रहता है, इसलिए {eq} का <b>कोई उत्तर नहीं</b>।","sw.noneTry":"करके देखो: v को फिर −1 और 1 के बीच लाओ। उत्तर वृत्त पर दिखते हैं।","sw.one":"एक उत्तर कैलकुलेटर से मिलता है: x {q} {a} ({ad}°)। एक चक्कर में उत्तर हैं <b>{s}</b> ({sd})।","sw.tTan":"tan हर आधे चक्कर में दोहराता है।","sw.tOne":"यहाँ दोनों बिंदु मिलकर एक हो जाते हैं।","sw.tH":"वृत्त पर दो बिंदु एक ही ऊँचाई पर हैं।","sw.tA":"वृत्त पर दो बिंदु आड़ी दिशा में एक ही दूरी पर हैं।","sw.turnHalf":"पूरे आधे चक्कर (π) जोड़ते जाने से हमेशा और उत्तर मिलते हैं। बोर्ड का चुनाव n = {n} देता है x = {x}।","sw.turnFull":"पूरे चक्कर (2π) जोड़ते जाने से हमेशा और उत्तर मिलते हैं। बोर्ड का चुनाव n = {n} देता है x = {x}।","sw.clockM":"घड़ी पर यह घंटे के {m} मिनट बाद है।","sw.waveS":"अगर एक लहर 10 s लेती है, तो यह हर लहर के {s} s पर है।","sw.ferrisM":"तब सीट धुरी से {d} m पर है।","sw.tryTan":"करके देखो: tan कोई भी मान ले सकता है: v को बहुत ऊपर खिसकाओ। हर आधे चक्कर में फिर भी एक उत्तर है।","sw.tryOne":"करके देखो: v को 1 करो। एक चक्कर के दो उत्तर मिलकर एक हो जाते हैं।",
  "g1":"tan x का ग्राफ़: इसका आवर्तकाल π है (2π नहीं), और x = π/2 + nπ पर ऊर्ध्वाधर अनंतस्पर्शी हैं, जहाँ cos x = 0 (tan चुनने पर टूटी रेखाएँ)। दो अनंतस्पर्शियों के बीच यह हर वास्तविक संख्या से गुजरता है, इसलिए tan x = v का हर आवर्तकाल में ठीक एक हल होता है।","qt":"y = tan({k}x) का आवर्तकाल और उसके ऊर्ध्वाधर अनंतस्पर्शी कहाँ हैं, ज्ञात कीजिए।","st1":"tan का आवर्तकाल π है, अतः tan({k}x) का आवर्तकाल π ÷ {k}; अनंतस्पर्शी जहाँ cos({k}x) = 0","at":"आवर्तकाल {p}; अनंतस्पर्शी x = {a} + n × {p} पर",
  "name":"रेडियन माप और त्रिकोणमितीय समीकरण","fsub":"π रेडियन = 180°; हर त्रिकोणमितीय समीकरण के अनंत हल होते हैं, वृत्त के हर चक्कर में एक परिवार",
  "idea":"कोणों को रेडियन में मापिए: चाप की लंबाई ÷ त्रिज्या, इसलिए पूरा चक्कर 2π है। sin x = v हल करने के लिए पहले एक कोण α निकालिए (मुख्य मान), फिर इकाई वृत्त पर उसी ऊँचाई वाले सभी कोण: x = nπ + (−1)ⁿα। cos x = v के लिए 2nπ ± α, और tan x = v के लिए nπ + α।",
  "p.fn":"समीकरण","p.v":"मान v (दायाँ पक्ष)","p.n":"कौन-सा हल n",
  "ex.clock":"🕐 घड़ी की सुइयों के कोण रेडियन में","ex.ferris":"🎡 बड़े झूले की सीट की ऊँचाई","ex.board":"🏫 बोर्ड पर sin x = ½ हल करना","ex.wave":"🌊 समुद्री लहर का समय",
  "clock.c":"घंटे के बाद मिनट","ferris.c":"सीट के कोण x","board.c":"हल","wave.c":"हर लहर में सेकंड",
  "v.eq":"समीकरण","v.pv":"मुख्य मान","v.sols":"हल, 0 ≤ x < 2π","v.gen":"व्यापक हल","v.deg":"अंशों में","none":"कोई हल नहीं","u.rad":"रेडियन",
  "t1":"{f} x = {v}: मुख्य मान α = {a} ({ad}°) है। एक चक्कर 0 ≤ x < 2π में हल {sols} हैं।",
  "t1n":"{f} x = {v} का कोई हल नहीं: sin x और cos x सदा −1 और 1 के बीच रहते हैं।",
  "t2":"फिर से घूमने पर और हल मिलते हैं। व्यापक हल: {gen}। n = {n} के लिए: x = {xn}।",
  "t2n":"कोई कोण काम नहीं करता, इसलिए व्यापक हल भी नहीं। −1 और 1 के बीच का मान v लीजिए।",
  "t3.clock":"पूछिए: मिनट की सुई की नोक केंद्र से r cos x ऊँचाई पर है (x बारह बजे से)। यह {v}·r पर घंटे के {ex} मिनट बाद होती है। घंटे में दो बार क्यों?",
  "t3.ferris":"पूछिए: 10 m त्रिज्या वाले झूले में sin x = {v} होने पर सीट धुरी से {h} m ऊपर है, x = {ex} पर। हर ऊँचाई (ऊपर और नीचे छोड़कर) एक चक्कर में दो बार क्यों आती है?",
  "t3.board":"पूछिए: {f} x = {v} के अनंत हल क्यों हैं? आलेख पर वे कहाँ दिखते हैं?",
  "t3.wave":"पूछिए: पानी का स्तर 2 sin x m है, इसलिए यहाँ {w} m है। एक लहर 10 सेकंड की हो तो हर लहर के {ex} सेकंड पर यही स्तर होता है। अगली बार कब?",
  "t4":"रेडियन: कोण = चाप ÷ त्रिज्या, इसलिए 2π रेडियन = 360° और 1 रेडियन ≈ 57.3°। यहाँ α = {a} = {ar} रेडियन।",
  "q1":"{f} x = {v} हल कीजिए: मुख्य मान, 0 ≤ x < 2π वाले सभी हल, और व्यापक हल ज्ञात कीजिए।",
  "s1a":"मुख्य मान α = {a} = {d}°","s1b":"0 ≤ x < 2π में हल: {s}","s.none":"मान −1 … 1 के बाहर है, इसलिए कोई हल नहीं",
  "q2":"{d}° को रेडियन में बदलिए।","s2":"रेडियन = अंश × π ÷ 180",
  "q3":"{e} का व्यापक हल ज्ञात कीजिए।",
  "q4":"घड़ी की मिनट की सुई {L} cm लंबी है। {m} मिनट में वह कितने रेडियन घूमती है, और उसकी नोक कितनी दूरी तय करती है?",
  "c.none":"कोई हल नहीं: |v| > 1","c.turn":"एक चक्कर","c.rad":"π रेडियन = 180°, 1 रेडियन ≈ 57.3°"
 },
 te:{
   "sw.and":"{a}, {b}","sw.board":"బోర్డుపై: {eq} అయ్యే ప్రతి కోణం x ను కనుగొను.","sw.fit_clock":"గడియారం నిమిషాల ముల్లు: దాని కొన కేంద్రం కంటే r × cos x పైన ఉంటుంది, ఇక్కడ x అనేది 12 నుంచి దాని కోణం. {eq} ఎప్పుడు?","sw.fit_ferris":"పెద్ద రాట్నం సీటు ఇరుసు కంటే 10 × sin x మీటర్లు పైన ఉంటుంది, ఇక్కడ x సీటు కోణం. {eq} ఎప్పుడు?","sw.fit_wave":"సముద్ర మట్టం 2 × sin x మీటర్లు, ఇక్కడ x మనం అలలో ఎంత దూరం ఉన్నామో చెబుతుంది. {eq} ఎప్పుడు?","sw.gen_clock":"గడియారం నిమిషాల ముల్లు గంటంతా తిరుగుతూ ప్రతి కోణం x గుండా వెళ్తుంది.","sw.gen_ferris":"పెద్ద రాట్నం సీటు ప్రతి కోణం x గుండా తిరుగుతుంది.","sw.gen_wave":"సముద్రపు అల మళ్లీ మళ్లీ ప్రతి కోణం x గుండా వెళ్తుంది.","sw.solve":"మనం {eq} ను సాధిస్తాం.","sw.idea":"ఇక్కడ కోణాలు <b>రేడియన్లలో</b> ఉన్నాయి: పూర్తి భ్రమణం 2π (π ≈ 3.14), కాబట్టి π సగం భ్రమణం, 180°. వృత్తం ప్రతి భ్రమణానికి పునరావృతమవుతుంది, కాబట్టి సమీకరణానికి <b>చాలా</b> సాధనలు ఉంటాయి.","sw.none":"{f} x ఎప్పుడూ −1, 1 మధ్యే ఉంటుంది, కాబట్టి {eq} కి <b>సాధన లేదు</b>.","sw.noneTry":"ప్రయత్నించు: v ని మళ్లీ −1, 1 మధ్యకు జరుపు. సాధనలు వృత్తంపై కనిపిస్తాయి.","sw.one":"ఒక సాధన కాలిక్యులేటర్ నుంచి వస్తుంది: x {q} {a} ({ad}°). ఒక భ్రమణంలో సాధనలు <b>{s}</b> ({sd}).","sw.tTan":"tan ప్రతి సగం భ్రమణానికి పునరావృతమవుతుంది.","sw.tOne":"ఇక్కడ రెండు బిందువులు ఒకటిగా కలుస్తాయి.","sw.tH":"వృత్తంపై రెండు బిందువులు ఒకే ఎత్తులో ఉంటాయి.","sw.tA":"వృత్తంపై రెండు బిందువులు అడ్డంగా ఒకే దూరంలో ఉంటాయి.","sw.turnHalf":"పూర్తి సగం భ్రమణాలు (π) కలుపుతూ పోతే ఎప్పటికీ మరిన్ని సాధనలు వస్తాయి. బోర్డు ఎంపిక n = {n} ఇచ్చేది x = {x}.","sw.turnFull":"పూర్తి భ్రమణాలు (2π) కలుపుతూ పోతే ఎప్పటికీ మరిన్ని సాధనలు వస్తాయి. బోర్డు ఎంపిక n = {n} ఇచ్చేది x = {x}.","sw.clockM":"గడియారంపై అది గంట దాటి {m} నిమిషాలు.","sw.waveS":"ఒక అలకు 10 s పడితే, అది ప్రతి అలలో {s} s వద్ద.","sw.ferrisM":"అప్పుడు సీటు ఇరుసు నుంచి {d} m వద్ద ఉంటుంది.","sw.tryTan":"ప్రయత్నించు: tan ఏ విలువనైనా తీసుకోగలదు: v ని చాలా పైకి జరుపు. ప్రతి సగం భ్రమణానికి ఇంకా ఒక సాధన ఉంటుంది.","sw.tryOne":"ప్రయత్నించు: v ని 1 కి పెట్టు. ఒక భ్రమణంలోని రెండు సాధనలు ఒకటిగా కలుస్తాయి.",
  "g1":"tan x గ్రాఫ్: దాని ఆవర్తనం π (2π కాదు), cos x = 0 అయ్యే x = π/2 + nπ వద్ద నిలువు అనంత స్పర్శరేఖలు ఉంటాయి (tan ఎంచుకుంటే చుక్కల రేఖలు). రెండు అనంత స్పర్శరేఖల మధ్య అది ప్రతి వాస్తవ సంఖ్యను దాటుతుంది, కాబట్టి tan x = v కి ప్రతి ఆవర్తనంలో సరిగ్గా ఒక సాధన ఉంటుంది.","qt":"y = tan({k}x) ఆవర్తనం, దాని నిలువు అనంత స్పర్శరేఖలు ఎక్కడ ఉన్నాయో కనుగొనండి.","st1":"tan ఆవర్తనం π, కాబట్టి tan({k}x) ఆవర్తనం π ÷ {k}; cos({k}x) = 0 అయ్యే చోట అనంత స్పర్శరేఖలు","at":"ఆవర్తనం {p}; అనంత స్పర్శరేఖలు x = {a} + n × {p} వద్ద",
  "name":"రేడియన్ కొలత, త్రికోణమితీయ సమీకరణాలు","fsub":"π రేడియన్ = 180°; ప్రతి త్రికోణమితీయ సమీకరణానికి అనంత సాధనలు, వృత్తం ప్రతి చుట్టుకు ఒక కుటుంబం",
  "idea":"కోణాలను రేడియన్లలో కొలవండి: చాపం పొడవు ÷ వ్యాసార్ధం, కాబట్టి పూర్తి చుట్టు 2π. sin x = v సాధించడానికి ముందుగా ఒక కోణం α (ప్రధాన విలువ) కనుగొని, తర్వాత ఏకక వృత్తంపై అదే ఎత్తు ఉన్న అన్ని కోణాలు: x = nπ + (−1)ⁿα. cos x = v కు 2nπ ± α, tan x = v కు nπ + α.",
  "p.fn":"సమీకరణం","p.v":"విలువ v (కుడి వైపు)","p.n":"ఏ సాధన n",
  "ex.clock":"🕐 గడియారపు ముళ్ల కోణాలు రేడియన్లలో","ex.ferris":"🎡 జెయింట్ వీల్ ఊయల ఎత్తులు","ex.board":"🏫 బోర్డుపై sin x = ½ సాధించడం","ex.wave":"🌊 సముద్ర అల సమయం",
  "clock.c":"గంట తర్వాత నిమిషాలు","ferris.c":"ఊయల కోణాలు x","board.c":"సాధనలు","wave.c":"ప్రతి అలలో సెకన్లు",
  "v.eq":"సమీకరణం","v.pv":"ప్రధాన విలువ","v.sols":"సాధనలు, 0 ≤ x < 2π","v.gen":"సాధారణ సాధన","v.deg":"డిగ్రీలలో","none":"సాధన లేదు","u.rad":"రేడియన్",
  "t1":"{f} x = {v}: ప్రధాన విలువ α = {a} ({ad}°). ఒక చుట్టు 0 ≤ x < 2π లో సాధనలు {sols}.",
  "t1n":"{f} x = {v} కు సాధన లేదు: sin x, cos x ఎప్పుడూ −1, 1 మధ్యే ఉంటాయి.",
  "t2":"మళ్లీ తిరిగితే మరిన్ని సాధనలు వస్తాయి. సాధారణ సాధన: {gen}. n = {n} కు: x = {xn}.",
  "t2n":"ఏ కోణమూ సరిపోదు, కాబట్టి సాధారణ సాధన కూడా లేదు. −1, 1 మధ్య విలువ v తీసుకోండి.",
  "t3.clock":"అడగండి: నిమిషాల ముల్లు కొన కేంద్రం నుండి r cos x ఎత్తులో ఉంటుంది (x పన్నెండు నుండి). అది {v}·r వద్ద గంట తర్వాత {ex} నిమిషాలకు ఉంటుంది. గంటకు రెండుసార్లు ఎందుకు?",
  "t3.ferris":"అడగండి: 10 m వ్యాసార్ధం గల చక్రంలో sin x = {v} అయినప్పుడు ఊయల ఇరుసు నుండి {h} m పైన ఉంటుంది, x = {ex} వద్ద. ప్రతి ఎత్తు (పైన, కింద తప్ప) ఒక చుట్టులో రెండుసార్లు ఎందుకు వస్తుంది?",
  "t3.board":"అడగండి: {f} x = {v} కు అనంత సాధనలు ఎందుకు? అవి గ్రాఫ్‌లో ఎక్కడ కనిపిస్తాయి?",
  "t3.wave":"అడగండి: నీటి మట్టం 2 sin x m, కాబట్టి ఇక్కడ {w} m. ఒక అల 10 సెకన్లు అయితే ప్రతి అలలో {ex} సెకన్ల వద్ద ఆ మట్టం ఉంటుంది. మళ్లీ ఎప్పుడు?",
  "t4":"రేడియన్లు: కోణం = చాపం ÷ వ్యాసార్ధం, కాబట్టి 2π రేడియన్ = 360°, 1 రేడియన్ ≈ 57.3°. ఇక్కడ α = {a} = {ar} రేడియన్.",
  "q1":"{f} x = {v} సాధించండి: ప్రధాన విలువ, 0 ≤ x < 2π లోని అన్ని సాధనలు, సాధారణ సాధన కనుగొనండి.",
  "s1a":"ప్రధాన విలువ α = {a} = {d}°","s1b":"0 ≤ x < 2π లో సాధనలు: {s}","s.none":"విలువ −1 … 1 బయట ఉంది, కాబట్టి సాధన లేదు",
  "q2":"{d}° ను రేడియన్లలోకి మార్చండి.","s2":"రేడియన్లు = డిగ్రీలు × π ÷ 180",
  "q3":"{e} సాధారణ సాధన కనుగొనండి.",
  "q4":"గడియారపు నిమిషాల ముల్లు పొడవు {L} cm. {m} నిమిషాల్లో అది ఎన్ని రేడియన్లు తిరుగుతుంది, దాని కొన ఎంత దూరం కదులుతుంది?",
  "c.none":"సాధన లేదు: |v| > 1","c.turn":"ఒక చుట్టు","c.rad":"π రేడియన్ = 180°, 1 రేడియన్ ≈ 57.3°"
 },
 ta:{
   "sw.and":"{a}, {b}","sw.board":"பலகையில்: {eq} ஆகும் எல்லாக் கோணம் x ஐயும் காண்.","sw.fit_clock":"கடிகாரத்தின் நிமிட முள்: அதன் முனை மையத்துக்கு மேலே r × cos x இல் உள்ளது, இங்கே x என்பது 12 இலிருந்து அதன் கோணம். {eq} எப்போது?","sw.fit_ferris":"ராட்டின இருக்கை அச்சுக்கு மேலே 10 × sin x மீட்டரில் உள்ளது, இங்கே x இருக்கையின் கோணம். {eq} எப்போது?","sw.fit_wave":"கடல் மட்டம் 2 × sin x மீட்டர், இங்கே x நாம் அலையில் எவ்வளவு தூரம் உள்ளோம் என்பதைக் காட்டுகிறது. {eq} எப்போது?","sw.gen_clock":"கடிகாரத்தின் நிமிட முள் மணி முழுவதும் சுழன்று ஒவ்வொரு கோணம் x வழியாகவும் செல்கிறது.","sw.gen_ferris":"ராட்டின இருக்கை ஒவ்வொரு கோணம் x வழியாகவும் சுழல்கிறது.","sw.gen_wave":"கடல் அலை மீண்டும் மீண்டும் ஒவ்வொரு கோணம் x வழியாகவும் செல்கிறது.","sw.solve":"நாம் {eq} ஐத் தீர்க்கிறோம்.","sw.idea":"இங்கே கோணங்கள் <b>ரேடியனில்</b> உள்ளன: ஒரு முழுச் சுற்று 2π (π ≈ 3.14), எனவே π அரைச் சுற்று, 180°. வட்டம் ஒவ்வொரு சுற்றிலும் திரும்ப வருகிறது, எனவே சமன்பாட்டுக்குப் <b>பல</b> விடைகள் உண்டு.","sw.none":"{f} x எப்போதும் −1 க்கும் 1 க்கும் இடையே இருக்கும், எனவே {eq} க்கு <b>விடையே இல்லை</b>.","sw.noneTry":"செய்து பார்: v ஐ மீண்டும் −1 க்கும் 1 க்கும் இடையே நகர்த்து. விடைகள் வட்டத்தில் தோன்றும்.","sw.one":"ஒரு விடை கணிப்பானிலிருந்து வருகிறது: x {q} {a} ({ad}°). ஒரு சுற்றில் விடைகள் <b>{s}</b> ({sd}).","sw.tTan":"tan ஒவ்வொரு அரைச் சுற்றிலும் திரும்ப வருகிறது.","sw.tOne":"இங்கே இரண்டு புள்ளிகளும் ஒன்றாக இணைகின்றன.","sw.tH":"வட்டத்தில் இரண்டு புள்ளிகள் ஒரே உயரத்தில் உள்ளன.","sw.tA":"வட்டத்தில் இரண்டு புள்ளிகள் கிடைமட்டமாக ஒரே தொலைவில் உள்ளன.","sw.turnHalf":"முழு அரைச் சுற்றுகளை (π) சேர்க்கச் சேர்க்க என்றென்றும் மேலும் விடைகள் கிடைக்கின்றன. பலகையின் தேர்வு n = {n} தருவது x = {x}.","sw.turnFull":"முழுச் சுற்றுகளை (2π) சேர்க்கச் சேர்க்க என்றென்றும் மேலும் விடைகள் கிடைக்கின்றன. பலகையின் தேர்வு n = {n} தருவது x = {x}.","sw.clockM":"கடிகாரத்தில் அது மணி தாண்டி {m} நிமிடங்கள்.","sw.waveS":"ஒரு அலைக்கு 10 s ஆனால், அது ஒவ்வொரு அலையிலும் {s} s இல்.","sw.ferrisM":"அப்போது இருக்கை அச்சிலிருந்து {d} m இல் இருக்கிறது.","sw.tryTan":"செய்து பார்: tan எந்த மதிப்பையும் எடுக்கலாம்: v ஐ மிக மேலே நகர்த்து. ஒவ்வொரு அரைச் சுற்றிலும் இன்னும் ஒரு விடை உண்டு.","sw.tryOne":"செய்து பார்: v ஐ 1 ஆக வை. ஒரு சுற்றின் இரண்டு விடைகளும் ஒன்றாக இணைகின்றன.",
  "g1":"tan x வரைபடம்: அதன் காலம் π (2π அல்ல), cos x = 0 ஆகும் x = π/2 + nπ இல் செங்குத்து அணுகுகோடுகள் உள்ளன (tan தேர்ந்தெடுத்தால் கோட்டுக் கோடுகள்). இரு அணுகுகோடுகளுக்கு இடையே அது ஒவ்வொரு மெய்யெண்ணையும் கடக்கிறது; எனவே tan x = v க்கு ஒவ்வொரு காலத்திலும் சரியாக ஒரு தீர்வு உண்டு.","qt":"y = tan({k}x) இன் காலத்தையும் அதன் செங்குத்து அணுகுகோடுகள் எங்கே உள்ளன என்பதையும் காண்க.","st1":"tan இன் காலம் π; எனவே tan({k}x) இன் காலம் π ÷ {k}; cos({k}x) = 0 ஆகும் இடங்களில் அணுகுகோடுகள்","at":"காலம் {p}; அணுகுகோடுகள் x = {a} + n × {p} இல்",
  "name":"ரேடியன் அளவும் முக்கோணவியல் சமன்பாடுகளும்","fsub":"π ரேடியன் = 180°; ஒவ்வொரு முக்கோணவியல் சமன்பாட்டுக்கும் முடிவற்ற தீர்வுகள், வட்டத்தின் ஒவ்வொரு சுற்றுக்கும் ஒரு குடும்பம்",
  "idea":"கோணங்களை ரேடியனில் அளவிடுங்கள்: வில்லின் நீளம் ÷ ஆரம், எனவே முழுச் சுற்று 2π. sin x = v-ஐத் தீர்க்க முதலில் ஒரு கோணம் α (முதன்மை மதிப்பு) கண்டு, பிறகு அலகு வட்டத்தில் அதே உயரமுள்ள எல்லாக் கோணங்களும்: x = nπ + (−1)ⁿα. cos x = v-க்கு 2nπ ± α, tan x = v-க்கு nπ + α.",
  "p.fn":"சமன்பாடு","p.v":"மதிப்பு v (வலப்பக்கம்)","p.n":"எந்தத் தீர்வு n",
  "ex.clock":"🕐 கடிகார முள் கோணங்கள் ரேடியனில்","ex.ferris":"🎡 ராட்டினத் தொட்டிலின் உயரங்கள்","ex.board":"🏫 பலகையில் sin x = ½ தீர்த்தல்","ex.wave":"🌊 கடல் அலையின் நேரம்",
  "clock.c":"மணிக்குப் பிறகு நிமிடங்கள்","ferris.c":"தொட்டில் கோணங்கள் x","board.c":"தீர்வுகள்","wave.c":"ஒவ்வொரு அலையிலும் விநாடிகள்",
  "v.eq":"சமன்பாடு","v.pv":"முதன்மை மதிப்பு","v.sols":"தீர்வுகள், 0 ≤ x < 2π","v.gen":"பொதுத் தீர்வு","v.deg":"பாகைகளில்","none":"தீர்வு இல்லை","u.rad":"ரேடியன்",
  "t1":"{f} x = {v}: முதன்மை மதிப்பு α = {a} ({ad}°). ஒரு சுற்றில் 0 ≤ x < 2π தீர்வுகள் {sols}.",
  "t1n":"{f} x = {v}-க்குத் தீர்வு இல்லை: sin x, cos x எப்போதும் −1, 1 இடையே இருக்கும்.",
  "t2":"மீண்டும் சுற்றினால் மேலும் தீர்வுகள் கிடைக்கும். பொதுத் தீர்வு: {gen}. n = {n}-க்கு: x = {xn}.",
  "t2n":"எந்தக் கோணமும் பொருந்தாது, எனவே பொதுத் தீர்வும் இல்லை. −1, 1 இடையே மதிப்பு v எடுங்கள்.",
  "t3.clock":"கேளுங்கள்: நிமிட முள்ளின் நுனி மையத்திலிருந்து r cos x உயரத்தில் உள்ளது (x பன்னிரண்டிலிருந்து). அது {v}·r-இல் மணிக்குப் பிறகு {ex} நிமிடங்களில் இருக்கும். மணிக்கு இருமுறை ஏன்?",
  "t3.ferris":"கேளுங்கள்: 10 m ஆரமுள்ள ராட்டினத்தில் sin x = {v} எனும்போது தொட்டில் அச்சிலிருந்து {h} m மேலே, x = {ex}-இல். ஒவ்வொரு உயரமும் (உச்சி, அடி தவிர) ஒரு சுற்றில் இருமுறை ஏன் வருகிறது?",
  "t3.board":"கேளுங்கள்: {f} x = {v}-க்கு ஏன் முடிவற்ற தீர்வுகள்? வரைபடத்தில் அவை எங்கே தெரிகின்றன?",
  "t3.wave":"கேளுங்கள்: நீர் மட்டம் 2 sin x m, எனவே இங்கு {w} m. ஒரு அலை 10 விநாடி எனில் ஒவ்வொரு அலையிலும் {ex} விநாடியில் அந்த மட்டம். அடுத்து எப்போது?",
  "t4":"ரேடியன்: கோணம் = வில் ÷ ஆரம், எனவே 2π ரேடியன் = 360°, 1 ரேடியன் ≈ 57.3°. இங்கு α = {a} = {ar} ரேடியன்.",
  "q1":"{f} x = {v}-ஐத் தீர்க்க: முதன்மை மதிப்பு, 0 ≤ x < 2π-இல் எல்லாத் தீர்வுகள், பொதுத் தீர்வு காண்க.",
  "s1a":"முதன்மை மதிப்பு α = {a} = {d}°","s1b":"0 ≤ x < 2π-இல் தீர்வுகள்: {s}","s.none":"மதிப்பு −1 … 1-க்கு வெளியே உள்ளது, எனவே தீர்வு இல்லை",
  "q2":"{d}°-ஐ ரேடியனாக மாற்றுக.","s2":"ரேடியன் = பாகை × π ÷ 180",
  "q3":"{e}-இன் பொதுத் தீர்வைக் காண்க.",
  "q4":"கடிகாரத்தின் நிமிட முள் {L} cm நீளம். {m} நிமிடங்களில் அது எத்தனை ரேடியன் சுழல்கிறது, அதன் நுனி எவ்வளவு தூரம் நகர்கிறது?",
  "c.none":"தீர்வு இல்லை: |v| > 1","c.turn":"ஒரு சுற்று","c.rad":"π ரேடியன் = 180°, 1 ரேடியன் ≈ 57.3°"
 },
 kn:{
   "sw.and":"{a} ಮತ್ತು {b}","sw.board":"ಫಲಕದಲ್ಲಿ: {eq} ಆಗುವ ಪ್ರತಿ ಕೋನ x ಹುಡುಕು.","sw.fit_clock":"ಗಡಿಯಾರದ ನಿಮಿಷದ ಮುಳ್ಳು: ಅದರ ತುದಿ ಕೇಂದ್ರದಿಂದ r × cos x ಮೇಲಿದೆ, ಇಲ್ಲಿ x ಎಂದರೆ 12 ರಿಂದ ಅದರ ಕೋನ. {eq} ಯಾವಾಗ?","sw.fit_ferris":"ದೊಡ್ಡ ತೊಟ್ಟಿಲಿನ ಆಸನ ಅಚ್ಚಿನಿಂದ 10 × sin x ಮೀಟರ್ ಮೇಲಿದೆ, ಇಲ್ಲಿ x ಆಸನದ ಕೋನ. {eq} ಯಾವಾಗ?","sw.fit_wave":"ಸಮುದ್ರ ಮಟ್ಟ 2 × sin x ಮೀಟರ್, ಇಲ್ಲಿ x ನಾವು ಅಲೆಯಲ್ಲಿ ಎಷ್ಟು ಮುಂದಿದ್ದೇವೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. {eq} ಯಾವಾಗ?","sw.gen_clock":"ಗಡಿಯಾರದ ನಿಮಿಷದ ಮುಳ್ಳು ಗಂಟೆಯಿಡೀ ತಿರುಗುತ್ತಾ ಪ್ರತಿ ಕೋನ x ಮೂಲಕ ಹೋಗುತ್ತದೆ.","sw.gen_ferris":"ದೊಡ್ಡ ತೊಟ್ಟಿಲಿನ ಆಸನ ಪ್ರತಿ ಕೋನ x ಮೂಲಕ ತಿರುಗುತ್ತದೆ.","sw.gen_wave":"ಸಮುದ್ರದ ಅಲೆ ಮತ್ತೆ ಮತ್ತೆ ಪ್ರತಿ ಕೋನ x ಮೂಲಕ ಹೋಗುತ್ತದೆ.","sw.solve":"ನಾವು {eq} ಬಿಡಿಸುತ್ತೇವೆ.","sw.idea":"ಇಲ್ಲಿ ಕೋನಗಳು <b>ರೇಡಿಯನ್‌</b>ಗಳಲ್ಲಿವೆ: ಪೂರ್ಣ ಸುತ್ತು 2π (π ≈ 3.14), ಆದ್ದರಿಂದ π ಅರ್ಧ ಸುತ್ತು, 180°. ವೃತ್ತ ಪ್ರತಿ ಸುತ್ತಿಗೆ ಮರುಕಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಮೀಕರಣಕ್ಕೆ <b>ಅನೇಕ</b> ಉತ್ತರಗಳಿವೆ.","sw.none":"{f} x ಯಾವಾಗಲೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ {eq} ಗೆ <b>ಉತ್ತರವೇ ಇಲ್ಲ</b>.","sw.noneTry":"ಮಾಡಿ ನೋಡು: v ಅನ್ನು ಮತ್ತೆ −1 ಮತ್ತು 1 ರ ನಡುವೆ ತಾ. ಉತ್ತರಗಳು ವೃತ್ತದ ಮೇಲೆ ಕಾಣುತ್ತವೆ.","sw.one":"ಒಂದು ಉತ್ತರ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಿಂದ ಬರುತ್ತದೆ: x {q} {a} ({ad}°). ಒಂದು ಸುತ್ತಿನಲ್ಲಿ ಉತ್ತರಗಳು <b>{s}</b> ({sd}).","sw.tTan":"tan ಪ್ರತಿ ಅರ್ಧ ಸುತ್ತಿಗೆ ಮರುಕಳಿಸುತ್ತದೆ.","sw.tOne":"ಇಲ್ಲಿ ಎರಡು ಬಿಂದುಗಳು ಒಂದಾಗಿ ಸೇರುತ್ತವೆ.","sw.tH":"ವೃತ್ತದ ಮೇಲೆ ಎರಡು ಬಿಂದುಗಳು ಒಂದೇ ಎತ್ತರದಲ್ಲಿವೆ.","sw.tA":"ವೃತ್ತದ ಮೇಲೆ ಎರಡು ಬಿಂದುಗಳು ಅಡ್ಡಲಾಗಿ ಒಂದೇ ದೂರದಲ್ಲಿವೆ.","sw.turnHalf":"ಪೂರ್ಣ ಅರ್ಧ ಸುತ್ತುಗಳನ್ನು (π) ಸೇರಿಸುತ್ತಾ ಹೋದರೆ ಸದಾ ಇನ್ನಷ್ಟು ಉತ್ತರಗಳು ಸಿಗುತ್ತವೆ. ಫಲಕದ ಆಯ್ಕೆ n = {n} ಕೊಡುವುದು x = {x}.","sw.turnFull":"ಪೂರ್ಣ ಸುತ್ತುಗಳನ್ನು (2π) ಸೇರಿಸುತ್ತಾ ಹೋದರೆ ಸದಾ ಇನ್ನಷ್ಟು ಉತ್ತರಗಳು ಸಿಗುತ್ತವೆ. ಫಲಕದ ಆಯ್ಕೆ n = {n} ಕೊಡುವುದು x = {x}.","sw.clockM":"ಗಡಿಯಾರದಲ್ಲಿ ಅದು ಗಂಟೆ ದಾಟಿ {m} ನಿಮಿಷಗಳು.","sw.waveS":"ಒಂದು ಅಲೆಗೆ 10 s ಹಿಡಿದರೆ, ಅದು ಪ್ರತಿ ಅಲೆಯ {s} s ನಲ್ಲಿ.","sw.ferrisM":"ಆಗ ಆಸನ ಅಚ್ಚಿನಿಂದ {d} m ನಲ್ಲಿರುತ್ತದೆ.","sw.tryTan":"ಮಾಡಿ ನೋಡು: tan ಯಾವ ಮೌಲ್ಯವನ್ನಾದರೂ ತೆಗೆದುಕೊಳ್ಳಬಹುದು: v ಅನ್ನು ತುಂಬಾ ಮೇಲೆ ಸರಿಸು. ಪ್ರತಿ ಅರ್ಧ ಸುತ್ತಿಗೆ ಇನ್ನೂ ಒಂದು ಉತ್ತರ ಇದೆ.","sw.tryOne":"ಮಾಡಿ ನೋಡು: v ಅನ್ನು 1 ಮಾಡು. ಒಂದು ಸುತ್ತಿನ ಎರಡು ಉತ್ತರಗಳು ಒಂದಾಗಿ ಸೇರುತ್ತವೆ.",
  "g1":"tan x ನಕ್ಷೆ: ಅದರ ಆವರ್ತ π (2π ಅಲ್ಲ), cos x = 0 ಆಗುವ x = π/2 + nπ ನಲ್ಲಿ ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳಿವೆ (tan ಆರಿಸಿದಾಗ ಚುಕ್ಕೆ ರೇಖೆಗಳು). ಎರಡು ಅನಂತಸ್ಪರ್ಶಿಗಳ ನಡುವೆ ಅದು ಪ್ರತಿ ವಾಸ್ತವ ಸಂಖ್ಯೆಯನ್ನೂ ದಾಟುತ್ತದೆ, ಆದ್ದರಿಂದ tan x = v ಗೆ ಪ್ರತಿ ಆವರ್ತದಲ್ಲಿ ಸರಿಯಾಗಿ ಒಂದು ಪರಿಹಾರ.","qt":"y = tan({k}x) ನ ಆವರ್ತ ಮತ್ತು ಅದರ ಲಂಬ ಅನಂತಸ್ಪರ್ಶಿಗಳು ಎಲ್ಲಿವೆ ಎಂದು ಕಂಡುಹಿಡಿಯಿರಿ.","st1":"tan ಆವರ್ತ π, ಆದ್ದರಿಂದ tan({k}x) ಆವರ್ತ π ÷ {k}; cos({k}x) = 0 ಆಗುವಲ್ಲಿ ಅನಂತಸ್ಪರ್ಶಿಗಳು","at":"ಆವರ್ತ {p}; ಅನಂತಸ್ಪರ್ಶಿಗಳು x = {a} + n × {p} ನಲ್ಲಿ",
  "name":"ರೇಡಿಯನ್ ಅಳತೆ ಮತ್ತು ತ್ರಿಕೋನಮಿತೀಯ ಸಮೀಕರಣಗಳು","fsub":"π ರೇಡಿಯನ್ = 180°; ಪ್ರತಿ ತ್ರಿಕೋನಮಿತೀಯ ಸಮೀಕರಣಕ್ಕೆ ಅನಂತ ಪರಿಹಾರಗಳು, ವೃತ್ತದ ಪ್ರತಿ ಸುತ್ತಿಗೆ ಒಂದು ಕುಟುಂಬ",
  "idea":"ಕೋನಗಳನ್ನು ರೇಡಿಯನ್‌ನಲ್ಲಿ ಅಳೆಯಿರಿ: ಕಂಸದ ಉದ್ದ ÷ ತ್ರಿಜ್ಯ, ಆದ್ದರಿಂದ ಪೂರ್ಣ ಸುತ್ತು 2π. sin x = v ಬಿಡಿಸಲು ಮೊದಲು ಒಂದು ಕೋನ α (ಪ್ರಧಾನ ಮೌಲ್ಯ) ಕಂಡು, ನಂತರ ಏಕಮಾನ ವೃತ್ತದಲ್ಲಿ ಅದೇ ಎತ್ತರದ ಎಲ್ಲ ಕೋನಗಳು: x = nπ + (−1)ⁿα. cos x = v ಗೆ 2nπ ± α, tan x = v ಗೆ nπ + α.",
  "p.fn":"ಸಮೀಕರಣ","p.v":"ಮೌಲ್ಯ v (ಬಲಭಾಗ)","p.n":"ಯಾವ ಪರಿಹಾರ n",
  "ex.clock":"🕐 ಗಡಿಯಾರದ ಮುಳ್ಳಿನ ಕೋನಗಳು ರೇಡಿಯನ್‌ನಲ್ಲಿ","ex.ferris":"🎡 ದೈತ್ಯ ಚಕ್ರದ ತೊಟ್ಟಿಲಿನ ಎತ್ತರ","ex.board":"🏫 ಬೋರ್ಡ್‌ನಲ್ಲಿ sin x = ½ ಬಿಡಿಸುವುದು","ex.wave":"🌊 ಸಮುದ್ರ ಅಲೆಯ ಸಮಯ",
  "clock.c":"ಗಂಟೆಯ ನಂತರ ನಿಮಿಷಗಳು","ferris.c":"ತೊಟ್ಟಿಲಿನ ಕೋನಗಳು x","board.c":"ಪರಿಹಾರಗಳು","wave.c":"ಪ್ರತಿ ಅಲೆಯಲ್ಲಿ ಸೆಕೆಂಡುಗಳು",
  "v.eq":"ಸಮೀಕರಣ","v.pv":"ಪ್ರಧಾನ ಮೌಲ್ಯ","v.sols":"ಪರಿಹಾರಗಳು, 0 ≤ x < 2π","v.gen":"ಸಾಮಾನ್ಯ ಪರಿಹಾರ","v.deg":"ಡಿಗ್ರಿಗಳಲ್ಲಿ","none":"ಪರಿಹಾರವಿಲ್ಲ","u.rad":"ರೇಡಿಯನ್",
  "t1":"{f} x = {v}: ಪ್ರಧಾನ ಮೌಲ್ಯ α = {a} ({ad}°). ಒಂದು ಸುತ್ತಿನಲ್ಲಿ 0 ≤ x < 2π ಪರಿಹಾರಗಳು {sols}.",
  "t1n":"{f} x = {v} ಗೆ ಪರಿಹಾರವಿಲ್ಲ: sin x ಮತ್ತು cos x ಯಾವಾಗಲೂ −1 ಮತ್ತು 1 ರ ನಡುವೆ ಇರುತ್ತವೆ.",
  "t2":"ಮತ್ತೆ ಸುತ್ತಿದರೆ ಇನ್ನಷ್ಟು ಪರಿಹಾರಗಳು. ಸಾಮಾನ್ಯ ಪರಿಹಾರ: {gen}. n = {n} ಗೆ: x = {xn}.",
  "t2n":"ಯಾವ ಕೋನವೂ ಹೊಂದುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಸಾಮಾನ್ಯ ಪರಿಹಾರವೂ ಇಲ್ಲ. −1 ಮತ್ತು 1 ರ ನಡುವಿನ ಮೌಲ್ಯ v ತೆಗೆದುಕೊಳ್ಳಿ.",
  "t3.clock":"ಕೇಳಿ: ನಿಮಿಷದ ಮುಳ್ಳಿನ ತುದಿ ಕೇಂದ್ರದಿಂದ r cos x ಎತ್ತರದಲ್ಲಿದೆ (x ಹನ್ನೆರಡರಿಂದ). ಅದು {v}·r ನಲ್ಲಿ ಗಂಟೆಯ ನಂತರ {ex} ನಿಮಿಷಗಳಲ್ಲಿ ಇರುತ್ತದೆ. ಗಂಟೆಗೆ ಎರಡು ಬಾರಿ ಏಕೆ?",
  "t3.ferris":"ಕೇಳಿ: 10 m ತ್ರಿಜ್ಯದ ಚಕ್ರದಲ್ಲಿ sin x = {v} ಆದಾಗ ತೊಟ್ಟಿಲು ಅಚ್ಚಿನಿಂದ {h} m ಮೇಲಿದೆ, x = {ex} ನಲ್ಲಿ. ಪ್ರತಿ ಎತ್ತರ (ಮೇಲೆ, ಕೆಳಗೆ ಬಿಟ್ಟು) ಒಂದು ಸುತ್ತಿನಲ್ಲಿ ಎರಡು ಬಾರಿ ಏಕೆ ಬರುತ್ತದೆ?",
  "t3.board":"ಕೇಳಿ: {f} x = {v} ಗೆ ಅನಂತ ಪರಿಹಾರಗಳು ಏಕೆ? ಅವು ನಕ್ಷೆಯಲ್ಲಿ ಎಲ್ಲಿ ಕಾಣುತ್ತವೆ?",
  "t3.wave":"ಕೇಳಿ: ನೀರಿನ ಮಟ್ಟ 2 sin x m, ಆದ್ದರಿಂದ ಇಲ್ಲಿ {w} m. ಒಂದು ಅಲೆ 10 ಸೆಕೆಂಡು ಆದರೆ ಪ್ರತಿ ಅಲೆಯ {ex} ಸೆಕೆಂಡಿನಲ್ಲಿ ಆ ಮಟ್ಟ. ಮುಂದೆ ಯಾವಾಗ?",
  "t4":"ರೇಡಿಯನ್: ಕೋನ = ಕಂಸ ÷ ತ್ರಿಜ್ಯ, ಆದ್ದರಿಂದ 2π ರೇಡಿಯನ್ = 360°, 1 ರೇಡಿಯನ್ ≈ 57.3°. ಇಲ್ಲಿ α = {a} = {ar} ರೇಡಿಯನ್.",
  "q1":"{f} x = {v} ಬಿಡಿಸಿ: ಪ್ರಧಾನ ಮೌಲ್ಯ, 0 ≤ x < 2π ಯಲ್ಲಿನ ಎಲ್ಲ ಪರಿಹಾರಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ಪರಿಹಾರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಪ್ರಧಾನ ಮೌಲ್ಯ α = {a} = {d}°","s1b":"0 ≤ x < 2π ಯಲ್ಲಿ ಪರಿಹಾರಗಳು: {s}","s.none":"ಮೌಲ್ಯ −1 … 1 ರ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಪರಿಹಾರವಿಲ್ಲ",
  "q2":"{d}° ಅನ್ನು ರೇಡಿಯನ್‌ಗೆ ಪರಿವರ್ತಿಸಿ.","s2":"ರೇಡಿಯನ್ = ಡಿಗ್ರಿ × π ÷ 180",
  "q3":"{e} ರ ಸಾಮಾನ್ಯ ಪರಿಹಾರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಗಡಿಯಾರದ ನಿಮಿಷದ ಮುಳ್ಳು {L} cm ಉದ್ದ. {m} ನಿಮಿಷಗಳಲ್ಲಿ ಅದು ಎಷ್ಟು ರೇಡಿಯನ್ ತಿರುಗುತ್ತದೆ, ಅದರ ತುದಿ ಎಷ್ಟು ದೂರ ಚಲಿಸುತ್ತದೆ?",
  "c.none":"ಪರಿಹಾರವಿಲ್ಲ: |v| > 1","c.turn":"ಒಂದು ಸುತ್ತು","c.rad":"π ರೇಡಿಯನ್ = 180°, 1 ರೇಡಿಯನ್ ≈ 57.3°"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; teb = route boost; dn = "below" (a level under the axle / sea level)
kw:{
  en:{law:["trigonometric equation","general solution","principal solution","radian measure","in radians","radians"],
    ex:{clock:["clock","minute hand","hour hand"],ferris:["ferris wheel","giant wheel","seat"],board:["on the board","classroom","solve sin","solve cos","solve tan","general solution"],wave:["sea wave","wave timing","tide","water level"]},
    param:{v:["value"]},
    teb:["trigonometric equation","general solution","principal solution","radian measure"],dn:["below","under"]},
  es:{law:["ecuación trigonométrica","ecuaciones trigonométricas","solución general","radianes"],
    ex:{clock:["reloj","minutero"],ferris:["noria","rueda de la fortuna"],board:["pizarra","resolver sen","resolver cos","solución general"],wave:["ola","marea","nivel del agua"]},
    param:{v:["valor"]},
    teb:["ecuación trigonométrica","ecuaciones trigonométricas","solución general"],dn:["debajo","bajo"]},
  hi:{law:["त्रिकोणमितीय समीकरण","व्यापक हल","मुख्य हल","रेडियन"],
    ex:{clock:["घड़ी","मिनट की सुई"],ferris:["बड़ा झूला","बड़े झूले"],board:["बोर्ड पर","व्यापक हल"],wave:["समुद्री लहर","ज्वार"]},
    param:{v:["मान"]},
    teb:["त्रिकोणमितीय समीकरण","व्यापक हल","मुख्य हल"],dn:["नीचे"]},
  te:{law:["త్రికోణమితీయ సమీకరణ","సాధారణ సాధన","ప్రధాన సాధన","రేడియన్"],
    ex:{clock:["గడియార","నిమిషాల ముల్లు"],ferris:["జెయింట్ వీల్"],board:["బోర్డుపై","సాధారణ సాధన"],wave:["సముద్ర అల","అల సమయం"]},
    param:{v:["విలువ"]},
    teb:["త్రికోణమితీయ సమీకరణ","సాధారణ సాధన","ప్రధాన సాధన"],dn:["కింద","క్రింద"]},
  ta:{law:["முக்கோணவியல் சமன்பாடு","பொதுத் தீர்வு","முதன்மைத் தீர்வு","ரேடியன்"],
    ex:{clock:["கடிகார","நிமிட முள்"],ferris:["ராட்டின","தொட்டில்"],board:["பலகையில்","பொதுத் தீர்வு"],wave:["கடல் அலை","அலை நேரம்"]},
    param:{v:["மதிப்பு"]},
    teb:["முக்கோணவியல் சமன்பாடு","பொதுத் தீர்வு","முதன்மைத் தீர்வு"],dn:["கீழே"]},
  kn:{law:["ತ್ರಿಕೋನಮಿತೀಯ ಸಮೀಕರಣ","ಸಾಮಾನ್ಯ ಪರಿಹಾರ","ಪ್ರಧಾನ ಪರಿಹಾರ","ರೇಡಿಯನ್"],
    ex:{clock:["ಗಡಿಯಾರ","ನಿಮಿಷದ ಮುಳ್ಳು"],ferris:["ದೈತ್ಯ ಚಕ್ರ","ತೊಟ್ಟಿಲು"],board:["ಬೋರ್ಡ್‌ನಲ್ಲಿ","ಸಾಮಾನ್ಯ ಪರಿಹಾರ"],wave:["ಸಮುದ್ರ ಅಲೆ","ಅಲೆ ಸಮಯ"]},
    param:{v:["ಮೌಲ್ಯ"]},
    teb:["ತ್ರಿಕೋನಮಿತೀಯ ಸಮೀಕರಣ","ಸಾಮಾನ್ಯ ಪರಿಹಾರ","ಪ್ರಧಾನ ಪರಿಹಾರ"],dn:["ಕೆಳಗೆ"]}
}
});
})(window.TB);
