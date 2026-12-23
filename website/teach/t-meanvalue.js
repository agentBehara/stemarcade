// Rolle's Theorem & the Mean Value Theorem — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='meanvalue', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const num=(v,d,lo,hi)=>clamp(isFinite(+v)&&v!==''&&v!=null?+v:d,lo,hi);
const sg=v=>v<0?'−'+fmt(-v):fmt(v), fp=v=>v<0?'('+sg(v)+')':fmt(v);
const poly=(cs,v)=>{ let o=''; cs.forEach(([k,pw])=>{ if(Math.abs(k)<1e-12) return; const m=Math.abs(k), body=pw===0?fmt(m):(Math.abs(m-1)<1e-12?'':fmt(m))+v+(pw===3?'³':pw===2?'²':''); o+=o?(k<0?' − ':' + ')+body:(k<0?'−':'')+body; }); return o||'0'; };
const U={trip:{x:'h',f:'km',r:'km/h',ic:'🚗',col:'#ef5350'},ball:{x:'s',f:'m',r:'m/s',ic:'🏐',col:'#ffa726'},temp:{x:'h',f:'°C',r:'°C/h',ic:'🌡️',col:'#ab47bc'},toll:{x:'h',f:'km',r:'km/h',ic:'🚙',col:'#26a69a'}};
const uOf=ex=>U[ex&&ex.id]||U.trip;
TB.topic({
id:ID, subj:'math', ord:106, short:"f′(c) = (f(b) − f(a)) ÷ (b − a)",
hint:[],
// the theorems' names (any language) beat Continuity's "differentiable", Derivatives' "speedometer" and Maxima's "ball thrown up"
route:[{re:'\\brolle(?!r)|mean[- ]value|lagrange|valor medio|माध्यमान|रोले|रोल प्रमेय|మధ్యమ విలువ|రోల్ సిద్ధాంత|சராசரி மதிப்புத் தேற்ற|ரோலின் தேற்ற|ರೋಲ್‌?ನ ಪ್ರಮೇಯ|ರೋಲ್ ಪ್ರಮೇಯ|ಮಧ್ಯಮ ಮೌಲ್ಯ',s:40},{kw:'mvw',s:16}],
formula:'f′(c) = (f(b) − f(a)) ÷ (b − a) for some c in (a, b) · Rolle: f(a) = f(b) ⇒ f′(c) = 0',
params:{ A:{l:'p.A',u:'',min:-5,max:5,step:0.01}, B:{l:'p.B',u:'',min:-200,max:200,step:0.01}, C:{l:'p.C',u:'',min:-200,max:200,step:0.1}, D:{l:'p.D',u:'',min:-100,max:100,step:0.1},
         a:{l:'p.a',u:'',min:-20,max:20,step:0.05}, b:{l:'p.b',u:'',min:-20,max:20,step:0.05} },
examples:[
  {id:'trip',set:{A:-5,B:30,C:20,D:0,a:0,b:3}},
  {id:'ball',set:{A:0,B:-5,C:20,D:1.5,a:0,b:4}},
  {id:'temp',set:{A:-0.01,B:0.3,C:-1.8,D:20,a:6,b:18}},
  {id:'toll',set:{A:0,B:144,C:84,D:0,a:0,b:0.25}}
],
calc(p){ const A=num(p.A,0,-5,5), B=num(p.B,0,-200,200), C=num(p.C,1,-200,200), D=num(p.D,0,-100,100), pa=num(p.a,0,-20,20), pb=num(p.b,1,-20,20);
  const f=x=>((A*x+B)*x+C)*x+D, d=x=>(3*A*x+2*B)*x+C, lo=Math.min(pa,pb), hi=Math.max(pa,pb), w=hi-lo, deg=w<1e-9;
  const fa=f(lo), fb=f(hi), m=deg?NaN:(fb-fa)/w, rolle=!deg&&Math.abs(fb-fa)<=1e-9*Math.max(1,Math.abs(fa));
  let cs=[], all=false;
  if(!deg){ const qa=3*A, qb=2*B, qc=C-m;
    if(Math.abs(qa)<1e-12){ if(Math.abs(qb)<1e-12) all=true; else cs=[-qc/qb]; }
    else { const dis=qb*qb-4*qa*qc; if(dis>=-1e-12){ const s=Math.sqrt(Math.max(0,dis)); cs=[(-qb-s)/(2*qa),(-qb+s)/(2*qa)]; } }
    const eps=1e-7*w; let inn=cs.filter(c=>c>lo+eps&&c<hi-eps).sort((u,v)=>u-v);
    if(all) inn=[(lo+hi)/2]; else if(!inn.length) inn=[cs.length?cs.reduce((u,v)=>Math.abs(v-(lo+hi)/2)<Math.abs(u-(lo+hi)/2)?v:u):(lo+hi)/2];
    cs=inn.filter((c,i)=>i===0||Math.abs(c-inn[i-1])>1e-9); }
  return {A,B,C,D,f,d,lo,hi,w,deg,fa,fb,m:rolle?0:m,rolle,cs,c:cs.length?cs[0]:NaN,all}; },
vals(p,r,ex){ const u=uOf(ex);
  const rows=[['f(t)',poly([[r.A,3],[r.B,2],[r.C,1],[r.D,0]],'t')],["f′(t)",poly([[3*r.A,2],[2*r.B,1],[r.C,0]],'t')],['[a, b]','['+fmt(r.lo)+', '+fmt(r.hi)+'] '+u.x]];
  if(r.deg) return rows.concat([[tx('v.m'),tx('deg')]]);
  return rows.concat([['f(a), f(b)',fmt(r.fa)+', '+fmt(r.fb)+' '+u.f],[tx('v.m'),fmt(r.m)+' '+u.r],['c',(r.all?tx('v.all'):r.cs.map(c=>fmt(c)).join(', ')+' '+u.x)],[tx('v.thm'),tx(r.rolle?'v.rolle':'v.mvt')]]); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const u=uOf(ex), M=v=>fmt(v).replace(/^-/,'−'), a=M(r.lo), b=M(r.hi), out=[], S=(k,v)=>tx('sw.'+k,v);
  out.push(S('q.'+(ex.id||'trip'))+' '+S('look',{a,b,xu:u.x}));
  if(r.deg){ out.push(S('deg')); return out; }
  out.push(S('idea'));
  out.push(S('avg',{fb:M(r.fb),fa:r.fa<0?'('+M(r.fa)+')':M(r.fa),w:fmt(r.w),m:M(r.m),ru:u.r})+(r.rolle?' '+S('rolle'):''));
  out.push(r.all?S('all',{m:M(r.m),ru:u.r}):S('inst',{c:r.cs.map(v=>fmt(v,3).replace(/^-/,'−')).join(' '+S('and')+' '),xu:u.x})+(ex.id==='toll'?' '+S('toll'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const u=uOf(ex), id=U[ex&&ex.id]?ex.id:'trip';
  const o={a:fmt(r.lo),b:fmt(r.hi),w:fmt(r.w),df:fmt(r.fb-r.fa),m:fmt(r.m),c:r.cs.map(c=>fmt(c)).join(', ')||'—',fp:poly([[3*r.A,2],[2*r.B,1],[r.C,0]],'t'),xu:u.x,fu:u.f,ru:u.r};
  if(r.deg) return [tx('deg'),tx('thy'),tx('t3.gen',o),tx('t4',o)];
  const t3=id==='ball'&&!r.rolle?'t3.gen':'t3.'+id;
  return [tx('t1',o),tx(r.all?'t2l':r.rolle?'t2r':'t2',o),tx(t3,o),tx('t4',o)]; },
draw(c,W,H,p,r,t,ex){
  const u=uOf(ex), fin=t>=999;
  sky(c,W,H); c.save();
  const PL=70, PR=560, PT=64, PB=470;
  const w=r.deg?2:r.w, x0=r.lo-0.15*w, x1=r.hi+0.15*w;
  let y0=Infinity, y1=-Infinity; for(let i=0;i<=80;i++){ const y=r.f(x0+(x1-x0)*i/80); y0=Math.min(y0,y); y1=Math.max(y1,y); }
  if(!(y1-y0>1e-9)){ y0-=1; y1+=1; } const py=(y1-y0)*0.12; y0-=py; y1+=py;
  const X=x=>PL+(x-x0)/(x1-x0)*(PR-PL), Y=y=>PB-(y-y0)/(y1-y0)*(PB-PT);
  // panel and axes
  c.fillStyle=THEME.panel; rr(c,PL-10,PT-10,PR-PL+20,PB-PT+20,12); c.fill();
  c.strokeStyle=THEME.grid.replace('0.06','0.14'); c.lineWidth=1; c.beginPath(); for(let i=1;i<6;i++){ const yy=PT+(PB-PT)*i/6; c.moveTo(PL,yy); c.lineTo(PR,yy); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(PL,PT); c.lineTo(PL,PB); c.lineTo(PR,PB); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(y1),PL-6,PT+6); c.fillText(fmt(y0),PL-6,PB-6);
  c.textAlign='left'; c.fillText('f ('+u.f+')',PL+6,PT+10); c.textAlign='right'; c.fillText('t ('+u.x+')',PR,PB-12);
  // the curve
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let i=0;i<=160;i++){ const x=x0+(x1-x0)*i/160; i?c.lineTo(X(x),Y(r.f(x))):c.moveTo(X(x),Y(r.f(x))); } c.stroke();
  if(!r.deg){
    const Ax=X(r.lo), Ay=Y(r.fa), Bx=X(r.hi), By=Y(r.fb);
    // the secant (chord) A → B, slightly extended
    const ex1=(Bx-Ax)*0.12, ey1=(By-Ay)*0.12; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(Ax-ex1,Ay-ey1); c.lineTo(Bx+ex1,By+ey1); c.stroke();
    // the tangent at c (always shown, dashed) and the vertical line to the axis
    const tan=(x,len,col,wd,dash)=>{ const s=r.d(x)*(PB-PT)/(y1-y0)/((PR-PL)/(x1-x0)); const L=Math.hypot(1,s), dx=len/L, dy=-s*len/L, xx=X(x), yy=Y(r.f(x));
      c.strokeStyle=col; c.lineWidth=wd; c.setLineDash(dash||[]); c.beginPath(); c.moveTo(xx-dx,yy-dy); c.lineTo(xx+dx,yy+dy); c.stroke(); c.setLineDash([]); };
    r.cs.forEach(cc=>{ tan(cc,130,THEME.good,3,[9,6]); c.strokeStyle=THEME.good; c.lineWidth=1.5; c.setLineDash([4,5]); c.beginPath(); c.moveTo(X(cc),Y(r.f(cc))); c.lineTo(X(cc),PB); c.stroke(); c.setLineDash([]); });
    // a tangent sliding along the curve; it turns green when it is parallel to the chord
    const xm=fin?r.c:r.lo+r.w*(0.5-0.5*Math.cos(t*0.7)), match=Math.abs(r.d(xm)-r.m)<=0.04*Math.max(Math.abs(r.m),Math.abs(r.d(r.lo)-r.m),Math.abs(r.d(r.hi)-r.m),1e-9);
    tan(xm,110,match?THEME.good:THEME.force,4);
    c.fillStyle=THEME.ink; [[Ax,Ay],[Bx,By]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,7,0,7); c.fill(); });
    c.fillStyle=match?THEME.good:THEME.force; c.beginPath(); c.arc(X(xm),Y(r.f(xm)),8,0,7); c.fill();
    c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(u.ic,clamp(X(xm),PL+20,PR-20),clamp(Y(r.f(xm))-30,PT+16,PB-16));
    label(c,'A',Ax-16,Ay-18,THEME.ink,14); label(c,'B',Bx+16,By-18,THEME.ink,14);
    label(c,"f′ = "+fmt(r.d(xm))+' '+u.r,clamp(X(xm),PL+80,PR-80),clamp(Y(r.f(xm))+34,PT+16,PB-14),match?THEME.good:THEME.force,13);
    r.cs.forEach((cc,i)=>label(c,'c = '+fmt(cc),X(cc),PB+22+i*0,THEME.good,14));
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(fmt(r.lo),clamp(Ax,PL+12,PR-12),PB+38); c.fillText(fmt(r.hi),clamp(Bx,PL+12,PR-12),PB+38);
    const L1=['f(t) = '+poly([[r.A,3],[r.B,2],[r.C,1],[r.D,0]],'t'),'(f(b) − f(a)) ÷ (b − a)','= ('+fmt(r.fb)+' − '+fp(r.fa)+') ÷ '+fmt(r.w),'= '+fmt(r.m)+' '+u.r,"f′(t) = "+poly([[3*r.A,2],[2*r.B,1],[r.C,0]],'t'),
      r.all?"f′(t) = "+fmt(r.m):"f′(c) = "+fmt(r.m)+'  ⇒  c = '+r.cs.map(cc=>fmt(cc)).join(', ')];
    if(r.rolle) L1.push('f(a) = f(b)  ⇒  f′(c) = 0');
    readout(c,L1,590,64);
  } else { label(c,'a = b',(PL+PR)/2,(PT+PB)/2,THEME.force,18); readout(c,['f(t) = '+poly([[r.A,3],[r.B,2],[r.C,1],[r.D,0]],'t'),'a = b = '+fmt(r.lo)],590,64); }
  label(c,exName(this,ex),300,26,THEME.ink,16);
  c.restore();
},
problems(p,r,ex){ const u=uOf(ex); let cur;
  const fs=poly([[r.A,3],[r.B,2],[r.C,1],[r.D,0]],'t'), ds=poly([[3*r.A,2],[2*r.B,1],[r.C,0]],'t');
  if(r.deg) cur={steps:['a = b',tx('deg')],ans:'—'};
  else cur={steps:[`f(${fmt(r.lo)}) = ${fmt(r.fa)},  f(${fmt(r.hi)}) = ${fmt(r.fb)}`,`(f(b) − f(a)) ÷ (b − a) = ${fmt(r.fb-r.fa)} ÷ ${fmt(r.w)} = ${fmt(r.m)}`,
    r.all?`f′(t) = ${fmt(r.m)}`:`f′(c) = ${ds} = ${fmt(r.m)}  ⇒  c = ${r.cs.map(c=>fmt(c)).join(', ')}`],ans:r.all?tx('v.all'):'c = '+r.cs.map(c=>fmt(c)).join(', ')+' '+u.x};
  cur.from=true; cur.q=tx('q1',{f:fs,a:fmt(r.lo),b:fmt(r.hi)});
  // 2: Rolle on (x − p)(x − q)
  const p2=rint(-4,4), q2=p2+pick([2,4,6,8]), s2=p2+q2, pr2=p2*q2;
  const q2o={q:tx('q2',{f:poly([[1,2],[-s2,1],[pr2,0]],'x'),p:p2,q:q2}),steps:[`f(${p2}) = f(${q2}) = 0`,`f′(x) = 2x ${s2<0?'+ '+(-s2):'− '+s2} = 0  ⇒  x = ${fmt(s2/2)}  ∈ (${p2}, ${q2})`],ans:'c = '+fmt(s2/2)};
  // 3: h = t³ on [a, b]: 3c² = a² + ab + b²
  const [a3,b3]=pick([[0,3],[1,2],[0,6],[1,4],[2,4],[0,9],[1,5]]), m3=a3*a3+a3*b3+b3*b3, c3=Math.sqrt(m3/3);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[`(${b3}³ − ${a3}³) ÷ (${b3} − ${a3}) = ${b3*b3*b3-a3*a3*a3} ÷ ${b3-a3} = ${m3} m/s`,`3c² = ${m3}  ⇒  c = √(${fmt(m3/3)}) = ${fmt(c3)}`],ans:'c = '+fmt(c3)+' s'};
  // 4: two toll booths
  const [d4,t4]=pick([[20,10],[30,15],[40,20],[45,30],[60,30],[30,12],[50,25],[24,12]]), v4=60*d4/t4;
  const q4={q:tx('q4',{d:d4,t:t4,v:v4}),steps:[`${d4} km ÷ (${t4} ÷ 60) h = ${v4} km/h`,tx('s4b',{v:v4})],ans:v4+' km/h'};
  return [cur,q2o,q3,q4]; },
// "s = −5t³ + 30t² + 20t", "h(t) = −5t^2 + 20t + 1.5" → A, B, C, D; "[0, 3]", "t = 0 … t = 3", "from 0 to 3" → a, b
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-').replace(/\*\*/g,'^'), s=raw.replace(/[a-z]{2,}/g,m=>';'.repeat(m.length));
  const OK=/[0-9.tx+\-^²³ *]/, used=[];
  for(let i=0;i<s.length;i++){ if(s[i]!=='=') continue; let e=i; while(e<s.length-1&&OK.test(s[e+1])) e++;
    const rhs=s.slice(i+1,e+1); if(!/\d*\.?\d*\s*\*?\s*[tx]/.test(rhs)) continue;
    const co=[0,0,0,0]; let any=false; const re=/([+\-])?\s*(\d+(?:\.\d+)?|\.\d+)?(?:\s*\*\s*)?([tx])?(?:\s*\^\s*([0-3])|([²³]))?/g; let m, first=true, stop=false;
    while(!stop&&(m=re.exec(rhs))){ if(!m[0]){ re.lastIndex++; continue; } if(m[2]==null&&!m[3]) continue; if(!first&&!m[1]){ stop=true; break; }
      const k=(m[1]==='-'?-1:1)*(m[2]==null?1:+m[2]), pw=m[3]?(m[4]?+m[4]:m[5]==='²'?2:m[5]==='³'?3:1):0; co[3-pw]+=k; any=true; first=false; }
    if(!any||(co[0]===0&&co[1]===0&&co[2]===0)) continue;
    ['A','B','C','D'].forEach((k,j)=>setP(k,co[j],j===3?'f(t) = '+poly([[co[0],3],[co[1],2],[co[2],1],[co[3],0]],'t'):null)); used.push([i,e]); break; }
  nums.forEach(n=>{ if(used.some(([a,b])=>n.at>=a&&n.at<=b)) n.kind='used'; });
  let lo=null, hi=null; const br=raw.match(/\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]/);
  if(br){ lo=+br[1]; hi=+br[2]; nums.forEach(n=>{ if(n.at>=br.index&&n.at<=br.index+br[0].length) n.kind='used'; }); }
  else { const fr=nums.filter(n=>n.kind!=='used'); if(fr.length>=2){ lo=fr[0].v; hi=fr[1].v; fr[0].kind='used'; fr[1].kind='used'; } }
  if(lo!=null){ setP('a',lo,null); setP('b',hi,'[a, b] = ['+fmt(lo)+', '+fmt(hi)+']'); } },
tests:[
  ["en","mean value theorem on a car trip: distance s = −5t³ + 30t² + 20t km from t = 0 to 3 h, average speed vs speedometer","trip",{"A":-5,"B":30,"C":20,"D":0,"a":0,"b":3}],
  ["en","Rolle's theorem: a ball thrown up, h = −5t² + 20t + 1.5, caught at the same height, [0, 4]","ball",{"A":0,"B":-5,"C":20,"D":1.5,"a":0,"b":4}],
  ["en","temperature over a day T = −0.01t³ + 0.3t² − 1.8t + 20 from 6 to 18 h, mean value theorem","temp",{"A":-0.01,"B":0.3,"C":-1.8,"D":20,"a":6,"b":18}],
  ["en","toll booth speed check: s = 144t² + 84t km, from 0 to 0.25 h, mean value theorem","toll",{"A":0,"B":144,"C":84,"D":0,"a":0,"b":0.25}],
  ["es","teorema del valor medio en un viaje en coche: s = −5t³ + 30t² + 20t de 0 a 3 h","trip",{"A":-5,"B":30,"C":20,"D":0,"a":0,"b":3}],
  ["es","teorema de Rolle: pelota lanzada hacia arriba, h = −5t^2 + 20t, [0, 4]","ball",{"A":0,"B":-5,"C":20,"D":0,"a":0,"b":4}],
  ["hi","रोले का प्रमेय: ऊपर फेंकी गेंद h = −5t² + 20t, [0, 4]","ball",{"A":0,"B":-5,"C":20,"D":0,"a":0,"b":4}],
  ["te","మధ్యమ విలువ సిద్ధాంతం: రోజులో ఉష్ణోగ్రత T = 0.1t² + 2t + 15, [6, 18]","temp",{"A":0,"B":0.1,"C":2,"D":15,"a":6,"b":18}],
  ["ta","சராசரி மதிப்புத் தேற்றம்: சுங்கச்சாவடி வேகச் சோதனை s = 120t² + 60t, [0, 0.5]","toll",{"A":0,"B":120,"C":60,"D":0,"a":0,"b":0.5}],
  ["kn","ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ: ಕಾರು ಪ್ರಯಾಣ s = 60t − 5t², [0, 4]","trip",{"A":0,"B":-5,"C":60,"D":0,"a":0,"b":4}]
],
i18n:{
 en:{
   "sw.q.trip":"A car trip: distance f (in km) after t hours.","sw.q.ball":"A ball is thrown up and caught: its height f (in m) after t seconds.","sw.q.temp":"The temperature f (in °C) through a day, t hours after midnight.","sw.q.toll":"A car passes two toll booths: distance f (in km) after t hours.","sw.look":"We look from t = {a} to t = {b} {xu}.","sw.deg":"But the start and end are the same, so there is no stretch of time to look at. Choose a < b.","sw.idea":"<b>Mean value theorem</b>: for a smooth curve, at some moment the instant rate equals the average rate. Like this: if your trip averaged 60 km/h, the speedometer showed exactly 60 at least once.","sw.avg":"Average rate = ({fb} − {fa}) ÷ {w} = <b>{m} {ru}</b>.","sw.rolle":"Start and end are equal, so it is 0: <b>Rolle's theorem</b>, there is a moment with slope 0 (a top or bottom).","sw.all":"The graph is a straight line, so the rate is {m} {ru} at every moment.","sw.inst":"The instant rate equals it at t = <b>{c} {xu}</b>.","sw.and":"and","sw.toll":"So the toll check can prove the car went that fast at some moment.","sw.try":"Try it: move the end b and watch the green \"c\" point slide to where the tangent is parallel to the chord.",
  "name":"Rolle's Theorem & Mean Value Theorem",
  "fsub":"if f is continuous on [a, b] and differentiable on (a, b), then f′(c) = (f(b) − f(a)) ÷ (b − a) for at least one c between a and b; Rolle's theorem is the case f(a) = f(b), where f′(c) = 0",
  "idea":"Somewhere on a smooth curve the tangent is parallel to the chord joining its ends. In motion: if your average speed over a trip was 65 km/h, then at some moment the speedometer showed exactly 65 km/h.",
  "p.A":"coefficient of t³","p.B":"coefficient of t²","p.C":"coefficient of t","p.D":"constant","p.a":"start a","p.b":"end b",
  "ex.trip":"🚗 Average speed vs speedometer on a trip","ex.ball":"🏐 Ball thrown up and caught","ex.temp":"🌡️ Temperature over a day","ex.toll":"🚧 Toll-booth speed check",
  "v.m":"average rate (slope of the chord)","v.thm":"theorem","v.rolle":"Rolle: f(a) = f(b), so f′(c) = 0","v.mvt":"mean value: f′(c) = slope of the chord","v.all":"every c (f is a straight line)",
  "deg":"a and b are equal: there is no interval. Choose a < b.",
  "thy":"The theorem needs f continuous on [a, b] and differentiable on (a, b). Polynomials always are.",
  "t1":"From t = {a} to t = {b} {xu}, f changes by {df} {fu}, so the average rate is {df} ÷ {w} = {m} {ru}.",
  "t2":"Mean value theorem: f is smooth on [{a}, {b}], so at some c inside, f′(c) equals the average rate. Here f′(t) = {fp} = {m} at c = {c} {xu}.",
  "t2r":"Rolle's theorem: f({a}) = f({b}), so somewhere inside the slope is zero. Here f′(t) = {fp} = 0 at c = {c} {xu}.",
  "t2l":"f is a straight line: its slope is {m} {ru} everywhere, so every c between {a} and {b} works.",
  "t3.trip":"Ask: the average speed for the trip was {m} {ru}. Must the speedometer have shown exactly {m} at some moment? (Yes: at t = {c} {xu}.)",
  "t3.ball":"Ask: the ball leaves and comes back at the same height. When is its vertical speed zero? (At t = {c} {xu}, the top of the flight.)",
  "t3.temp":"Ask: the average change was {m} {ru}. When was the temperature changing at exactly that rate? (At t = {c} {xu}.)",
  "t3.toll":"Ask: two toll booths record {df} {fu} in {w} {xu}. Is a speeding fine fair if the limit is below {m} {ru}? (Yes: the car went exactly {m} {ru} at t = {c} {xu}.)",
  "t3.gen":"Ask: where is the tangent parallel to the chord AB? (At t = {c} {xu}, where f′(c) = {m} {ru}.)",
  "t4":"On the graph: the chord from A to B has slope {m}. Slide the tangent along the curve: it turns green, parallel to the chord, at c = {c}.",
  "q1":"On the board: f(t) = {f} on [{a}, {b}]. Find the value of c given by the mean value theorem.",
  "q2":"Verify Rolle's theorem for f(x) = {f} on [{p}, {q}] and find c.",
  "q3":"A drone's height is h(t) = t³ m. Between t = {a} s and t = {b} s, at what time is its vertical speed equal to its average vertical speed?",
  "q4":"A car passes two toll booths {d} km apart in {t} minutes. Show that at some moment its speed was exactly {v} km/h.",
  "s4b":"The distance is a smooth function of time, so by the mean value theorem s′(c) = {v} km/h at some moment c."
 },
 es:{
   "sw.q.trip":"Un viaje en coche: distancia f (en km) después de t horas.","sw.q.ball":"Se lanza una pelota hacia arriba y se atrapa: su altura f (en m) después de t segundos.","sw.q.temp":"La temperatura f (en °C) a lo largo de un día, t horas después de medianoche.","sw.q.toll":"Un coche pasa por dos casetas de peaje: distancia f (en km) después de t horas.","sw.look":"Miramos desde t = {a} hasta t = {b} {xu}.","sw.deg":"Pero el inicio y el final son iguales, así que no hay ningún tramo de tiempo que mirar. Elige a < b.","sw.idea":"<b>Teorema del valor medio</b>: en una curva suave, en algún momento el ritmo instantáneo es igual al ritmo medio. Por ejemplo: si tu viaje tuvo una media de 60 km/h, el velocímetro marcó exactamente 60 al menos una vez.","sw.avg":"Ritmo medio = ({fb} − {fa}) ÷ {w} = <b>{m} {ru}</b>.","sw.rolle":"El inicio y el final son iguales, así que es 0: <b>teorema de Rolle</b>, hay un momento con pendiente 0 (un punto alto o bajo).","sw.all":"La gráfica es una recta, así que el ritmo es {m} {ru} en todo momento.","sw.inst":"El ritmo instantáneo es igual a ese valor en t = <b>{c} {xu}</b>.","sw.and":"y","sw.toll":"Así, el control del peaje puede demostrar que el coche fue así de rápido en algún momento.","sw.try":"Pruébalo: mueve el extremo b y mira cómo el punto verde \"c\" se desliza hasta donde la tangente es paralela a la cuerda.",
  "name":"Teorema de Rolle y teorema del valor medio",
  "fsub":"si f es continua en [a, b] y derivable en (a, b), entonces f′(c) = (f(b) − f(a)) ÷ (b − a) para al menos un c entre a y b; el teorema de Rolle es el caso f(a) = f(b), con f′(c) = 0",
  "idea":"En algún punto de una curva suave la tangente es paralela a la cuerda que une sus extremos. En movimiento: si tu rapidez media en un viaje fue 65 km/h, en algún instante el velocímetro marcó exactamente 65 km/h.",
  "p.A":"coeficiente de t³","p.B":"coeficiente de t²","p.C":"coeficiente de t","p.D":"constante","p.a":"inicio a","p.b":"final b",
  "ex.trip":"🚗 Rapidez media y velocímetro en un viaje","ex.ball":"🏐 Pelota lanzada y atrapada","ex.temp":"🌡️ Temperatura a lo largo del día","ex.toll":"🚧 Control de velocidad entre peajes",
  "v.m":"ritmo medio (pendiente de la cuerda)","v.thm":"teorema","v.rolle":"Rolle: f(a) = f(b), así que f′(c) = 0","v.mvt":"valor medio: f′(c) = pendiente de la cuerda","v.all":"todo c (f es una recta)",
  "deg":"a y b son iguales: no hay intervalo. Elige a < b.",
  "thy":"El teorema necesita f continua en [a, b] y derivable en (a, b). Los polinomios siempre lo son.",
  "t1":"De t = {a} a t = {b} {xu}, f cambia {df} {fu}, así que el ritmo medio es {df} ÷ {w} = {m} {ru}.",
  "t2":"Teorema del valor medio: f es suave en [{a}, {b}], así que en algún c interior f′(c) es igual al ritmo medio. Aquí f′(t) = {fp} = {m} en c = {c} {xu}.",
  "t2r":"Teorema de Rolle: f({a}) = f({b}), así que en algún punto interior la pendiente es cero. Aquí f′(t) = {fp} = 0 en c = {c} {xu}.",
  "t2l":"f es una recta: su pendiente es {m} {ru} en todas partes, así que sirve cualquier c entre {a} y {b}.",
  "t3.trip":"Pregunta: la rapidez media del viaje fue {m} {ru}. ¿Tuvo que marcar el velocímetro exactamente {m} en algún instante? (Sí: en t = {c} {xu}.)",
  "t3.ball":"Pregunta: la pelota sale y vuelve a la misma altura. ¿Cuándo es cero su velocidad vertical? (En t = {c} {xu}, en lo más alto.)",
  "t3.temp":"Pregunta: el cambio medio fue {m} {ru}. ¿Cuándo cambiaba la temperatura exactamente a ese ritmo? (En t = {c} {xu}.)",
  "t3.toll":"Pregunta: dos peajes registran {df} {fu} en {w} {xu}. ¿Es justa una multa si el límite es menor que {m} {ru}? (Sí: el coche fue exactamente a {m} {ru} en t = {c} {xu}.)",
  "t3.gen":"Pregunta: ¿dónde es la tangente paralela a la cuerda AB? (En t = {c} {xu}, donde f′(c) = {m} {ru}.)",
  "t4":"En la gráfica: la cuerda de A a B tiene pendiente {m}. Desliza la tangente por la curva: se vuelve verde, paralela a la cuerda, en c = {c}.",
  "q1":"En la pizarra: f(t) = {f} en [{a}, {b}]. Halla el valor de c que da el teorema del valor medio.",
  "q2":"Comprueba el teorema de Rolle para f(x) = {f} en [{p}, {q}] y halla c.",
  "q3":"La altura de un dron es h(t) = t³ m. Entre t = {a} s y t = {b} s, ¿en qué instante su velocidad vertical es igual a su velocidad vertical media?",
  "q4":"Un coche pasa dos peajes separados {d} km en {t} minutos. Demuestra que en algún instante su rapidez fue exactamente {v} km/h.",
  "s4b":"La distancia es una función suave del tiempo, así que por el teorema del valor medio s′(c) = {v} km/h en algún instante c."
 },
 hi:{
   "sw.q.trip":"एक कार यात्रा: t घंटे बाद दूरी f (km में)।","sw.q.ball":"एक गेंद ऊपर फेंककर पकड़ी जाती है: t सेकंड बाद उसकी ऊँचाई f (m में)।","sw.q.temp":"एक दिन भर का तापमान f (°C में), आधी रात के t घंटे बाद।","sw.q.toll":"एक कार दो टोल बूथ पार करती है: t घंटे बाद दूरी f (km में)।","sw.look":"हम t = {a} से t = {b} {xu} तक देखते हैं।","sw.deg":"पर शुरुआत और अंत एक ही हैं, इसलिए देखने को समय का कोई हिस्सा नहीं है। a < b चुनिए।","sw.idea":"<b>माध्यमान प्रमेय</b>: चिकने वक्र के लिए किसी पल तात्क्षणिक दर औसत दर के बराबर होती है। जैसे: अगर आपकी यात्रा की औसत चाल 60 km/h थी, तो स्पीडोमीटर ने कम से कम एक बार ठीक 60 दिखाया।","sw.avg":"औसत दर = ({fb} − {fa}) ÷ {w} = <b>{m} {ru}</b>।","sw.rolle":"शुरुआत और अंत बराबर हैं, इसलिए यह 0 है: <b>रोले प्रमेय</b>, किसी पल ढाल 0 होती है (एक शिखर या तल)।","sw.all":"ग्राफ़ एक सीधी रेखा है, इसलिए हर पल दर {m} {ru} है।","sw.inst":"तात्क्षणिक दर इसके बराबर होती है जब t = <b>{c} {xu}</b>।","sw.and":"और","sw.toll":"इसलिए टोल जाँच साबित कर सकती है कि कार किसी पल इतनी तेज़ चली।","sw.try":"करके देखिए: अंत b को खिसकाइए और हरे \"c\" बिंदु को वहाँ जाते देखिए जहाँ स्पर्शरेखा जीवा के समांतर है।",
  "name":"रोले का प्रमेय और माध्यमान प्रमेय",
  "fsub":"यदि f, [a, b] पर संतत और (a, b) पर अवकलनीय है, तो a और b के बीच कम से कम एक c के लिए f′(c) = (f(b) − f(a)) ÷ (b − a); रोले का प्रमेय वह स्थिति है जब f(a) = f(b), तब f′(c) = 0",
  "idea":"चिकने वक्र पर कहीं न कहीं स्पर्श रेखा सिरों को जोड़ने वाली जीवा के समांतर होती है। गति में: यदि यात्रा की औसत चाल 65 km/h थी, तो किसी क्षण चालमापी ने ठीक 65 km/h दिखाया।",
  "p.A":"t³ का गुणांक","p.B":"t² का गुणांक","p.C":"t का गुणांक","p.D":"अचर","p.a":"आरंभ a","p.b":"अंत b",
  "ex.trip":"🚗 यात्रा में औसत चाल और चालमापी","ex.ball":"🏐 ऊपर फेंकी और पकड़ी गई गेंद","ex.temp":"🌡️ दिन भर का तापमान","ex.toll":"🚧 टोल नाकों के बीच चाल की जाँच",
  "v.m":"औसत दर (जीवा की ढाल)","v.thm":"प्रमेय","v.rolle":"रोले: f(a) = f(b), इसलिए f′(c) = 0","v.mvt":"माध्यमान: f′(c) = जीवा की ढाल","v.all":"हर c (f एक सरल रेखा है)",
  "deg":"a और b बराबर हैं: कोई अंतराल नहीं है। a < b चुनिए।",
  "thy":"प्रमेय के लिए f का [a, b] पर संतत और (a, b) पर अवकलनीय होना आवश्यक है। बहुपद हमेशा ऐसे होते हैं।",
  "t1":"t = {a} से t = {b} {xu} तक f में {df} {fu} का परिवर्तन है, इसलिए औसत दर {df} ÷ {w} = {m} {ru} है।",
  "t2":"माध्यमान प्रमेय: f, [{a}, {b}] पर चिकना है, इसलिए अंदर किसी c पर f′(c) औसत दर के बराबर है। यहाँ f′(t) = {fp} = {m}, c = {c} {xu} पर।",
  "t2r":"रोले का प्रमेय: f({a}) = f({b}), इसलिए अंदर कहीं ढाल शून्य है। यहाँ f′(t) = {fp} = 0, c = {c} {xu} पर।",
  "t2l":"f एक सरल रेखा है: इसकी ढाल हर जगह {m} {ru} है, इसलिए {a} और {b} के बीच हर c चलता है।",
  "t3.trip":"पूछिए: यात्रा की औसत चाल {m} {ru} थी। क्या चालमापी ने किसी क्षण ठीक {m} दिखाया होगा? (हाँ: t = {c} {xu} पर।)",
  "t3.ball":"पूछिए: गेंद जिस ऊँचाई से निकलती है उसी पर लौटती है। उसका ऊर्ध्वाधर वेग कब शून्य है? (t = {c} {xu} पर, सबसे ऊपर।)",
  "t3.temp":"पूछिए: औसत परिवर्तन {m} {ru} था। तापमान ठीक इसी दर से कब बदल रहा था? (t = {c} {xu} पर।)",
  "t3.toll":"पूछिए: दो टोल नाके {w} {xu} में {df} {fu} दर्ज करते हैं। यदि सीमा {m} {ru} से कम है तो क्या जुर्माना उचित है? (हाँ: t = {c} {xu} पर कार ठीक {m} {ru} पर थी।)",
  "t3.gen":"पूछिए: स्पर्श रेखा जीवा AB के समांतर कहाँ है? (t = {c} {xu} पर, जहाँ f′(c) = {m} {ru}।)",
  "t4":"ग्राफ पर: A से B तक की जीवा की ढाल {m} है। स्पर्श रेखा को वक्र पर खिसकाइए: c = {c} पर वह हरी, यानी जीवा के समांतर, हो जाती है।",
  "q1":"बोर्ड पर: [{a}, {b}] पर f(t) = {f}। माध्यमान प्रमेय से c का मान ज्ञात कीजिए।",
  "q2":"[{p}, {q}] पर f(x) = {f} के लिए रोले के प्रमेय का सत्यापन कीजिए और c ज्ञात कीजिए।",
  "q3":"एक ड्रोन की ऊँचाई h(t) = t³ m है। t = {a} s और t = {b} s के बीच किस समय उसका ऊर्ध्वाधर वेग औसत ऊर्ध्वाधर वेग के बराबर है?",
  "q4":"एक कार {d} km दूर दो टोल नाकों को {t} मिनट में पार करती है। दिखाइए कि किसी क्षण उसकी चाल ठीक {v} km/h थी।",
  "s4b":"दूरी समय का चिकना फलन है, इसलिए माध्यमान प्रमेय से किसी क्षण c पर s′(c) = {v} km/h।"
 },
 te:{
   "sw.q.trip":"ఒక కారు ప్రయాణం: t గంటల తర్వాత దూరం f (km లో).","sw.q.ball":"ఒక బంతిని పైకి విసిరి పట్టుకుంటారు: t సెకన్ల తర్వాత దాని ఎత్తు f (m లో).","sw.q.temp":"ఒక రోజంతా ఉష్ణోగ్రత f (°C లో), అర్ధరాత్రి తర్వాత t గంటలకు.","sw.q.toll":"ఒక కారు రెండు టోల్ గేట్లు దాటుతుంది: t గంటల తర్వాత దూరం f (km లో).","sw.look":"t = {a} నుండి t = {b} {xu} వరకు చూద్దాం.","sw.deg":"కానీ మొదలు, చివర ఒకటే, కాబట్టి చూడటానికి కాల వ్యవధి లేదు. a < b ఎంచుకోండి.","sw.idea":"<b>మధ్యమ విలువ సిద్ధాంతం</b>: నునుపైన వక్రానికి ఏదో ఒక క్షణంలో తక్షణ రేటు సగటు రేటుకు సమానం. ఉదాహరణకు: మీ ప్రయాణ సగటు 60 km/h అయితే, స్పీడోమీటర్ కనీసం ఒకసారి సరిగ్గా 60 చూపింది.","sw.avg":"సగటు రేటు = ({fb} − {fa}) ÷ {w} = <b>{m} {ru}</b>.","sw.rolle":"మొదలు, చివర సమానం, కాబట్టి ఇది 0: <b>రోల్ సిద్ధాంతం</b>, ఏదో ఒక క్షణంలో వాలు 0 (ఒక శిఖరం లేదా అడుగు).","sw.all":"గ్రాఫ్ సరళరేఖ, కాబట్టి ప్రతి క్షణం రేటు {m} {ru}.","sw.inst":"t = <b>{c} {xu}</b> వద్ద తక్షణ రేటు దీనికి సమానం.","sw.and":"మరియు","sw.toll":"కాబట్టి ఏదో ఒక క్షణంలో కారు అంత వేగంగా వెళ్ళిందని టోల్ తనిఖీ నిరూపించగలదు.","sw.try":"ప్రయత్నించండి: చివర b ని జరిపి, ఆకుపచ్చ \"c\" బిందువు స్పర్శరేఖ జ్యాకు సమాంతరంగా ఉండే చోటుకి జారడం చూడండి.",
  "name":"రోల్ సిద్ధాంతం, మధ్యమ విలువ సిద్ధాంతం",
  "fsub":"f, [a, b] పై అవిచ్ఛిన్నం, (a, b) పై అవకలనీయం అయితే, a, b మధ్య కనీసం ఒక c కి f′(c) = (f(b) − f(a)) ÷ (b − a); f(a) = f(b) అయినప్పుడు రోల్ సిద్ధాంతం, అప్పుడు f′(c) = 0",
  "idea":"నునుపైన వక్రంపై ఎక్కడో ఒకచోట స్పర్శరేఖ చివర్లను కలిపే జ్యాకు సమాంతరంగా ఉంటుంది. చలనంలో: ప్రయాణ సగటు వేగం 65 km/h అయితే, ఏదో ఒక క్షణంలో వేగమాపకం సరిగ్గా 65 km/h చూపింది.",
  "p.A":"t³ గుణకం","p.B":"t² గుణకం","p.C":"t గుణకం","p.D":"స్థిరాంకం","p.a":"ప్రారంభం a","p.b":"ముగింపు b",
  "ex.trip":"🚗 ప్రయాణంలో సగటు వేగం, వేగమాపకం","ex.ball":"🏐 పైకి విసిరి పట్టుకున్న బంతి","ex.temp":"🌡️ రోజంతా ఉష్ణోగ్రత","ex.toll":"🚧 టోల్ గేట్ల మధ్య వేగ తనిఖీ",
  "v.m":"సగటు రేటు (జ్యా వాలు)","v.thm":"సిద్ధాంతం","v.rolle":"రోల్: f(a) = f(b), కాబట్టి f′(c) = 0","v.mvt":"మధ్యమ విలువ: f′(c) = జ్యా వాలు","v.all":"ప్రతి c (f సరళ రేఖ)",
  "deg":"a, b సమానం: అంతరం లేదు. a < b ఎంచుకోండి.",
  "thy":"సిద్ధాంతానికి f, [a, b] పై అవిచ్ఛిన్నం, (a, b) పై అవకలనీయం కావాలి. బహుపదులు ఎప్పుడూ అలాగే ఉంటాయి.",
  "t1":"t = {a} నుండి t = {b} {xu} వరకు f లో మార్పు {df} {fu}, కాబట్టి సగటు రేటు {df} ÷ {w} = {m} {ru}.",
  "t2":"మధ్యమ విలువ సిద్ధాంతం: f, [{a}, {b}] పై నునుపైనది, కాబట్టి లోపల ఏదో c వద్ద f′(c) సగటు రేటుకు సమానం. ఇక్కడ f′(t) = {fp} = {m}, c = {c} {xu} వద్ద.",
  "t2r":"రోల్ సిద్ధాంతం: f({a}) = f({b}), కాబట్టి లోపల ఎక్కడో వాలు సున్నా. ఇక్కడ f′(t) = {fp} = 0, c = {c} {xu} వద్ద.",
  "t2l":"f ఒక సరళ రేఖ: దాని వాలు ప్రతిచోటా {m} {ru}, కాబట్టి {a}, {b} మధ్య ప్రతి c సరిపోతుంది.",
  "t3.trip":"అడగండి: ప్రయాణ సగటు వేగం {m} {ru}. వేగమాపకం ఏదో క్షణంలో సరిగ్గా {m} చూపించి ఉండాలా? (అవును: t = {c} {xu} వద్ద.)",
  "t3.ball":"అడగండి: బంతి బయలుదేరిన ఎత్తుకే తిరిగి వస్తుంది. దాని నిలువు వేగం ఎప్పుడు సున్నా? (t = {c} {xu} వద్ద, అత్యున్నత బిందువు.)",
  "t3.temp":"అడగండి: సగటు మార్పు {m} {ru}. ఉష్ణోగ్రత సరిగ్గా అదే రేటుతో ఎప్పుడు మారింది? (t = {c} {xu} వద్ద.)",
  "t3.toll":"అడగండి: రెండు టోల్ గేట్లు {w} {xu} లో {df} {fu} నమోదు చేశాయి. పరిమితి {m} {ru} కంటే తక్కువ అయితే జరిమానా న్యాయమేనా? (అవును: t = {c} {xu} వద్ద కారు సరిగ్గా {m} {ru} తో వెళ్లింది.)",
  "t3.gen":"అడగండి: స్పర్శరేఖ జ్యా AB కి ఎక్కడ సమాంతరం? (t = {c} {xu} వద్ద, అక్కడ f′(c) = {m} {ru}.)",
  "t4":"గ్రాఫ్‌పై: A నుండి B జ్యా వాలు {m}. స్పర్శరేఖను వక్రం వెంట జరపండి: c = {c} వద్ద అది ఆకుపచ్చగా, జ్యాకు సమాంతరంగా మారుతుంది.",
  "q1":"బోర్డుపై: [{a}, {b}] పై f(t) = {f}. మధ్యమ విలువ సిద్ధాంతం ఇచ్చే c విలువ కనుగొనండి.",
  "q2":"[{p}, {q}] పై f(x) = {f} కి రోల్ సిద్ధాంతాన్ని సరిచూసి c కనుగొనండి.",
  "q3":"ఒక డ్రోన్ ఎత్తు h(t) = t³ m. t = {a} s, t = {b} s మధ్య ఏ సమయంలో దాని నిలువు వేగం సగటు నిలువు వేగానికి సమానం?",
  "q4":"ఒక కారు {d} km దూరంలోని రెండు టోల్ గేట్లను {t} నిమిషాల్లో దాటింది. ఏదో క్షణంలో దాని వేగం సరిగ్గా {v} km/h అని చూపండి.",
  "s4b":"దూరం కాలానికి నునుపైన ప్రమేయం, కాబట్టి మధ్యమ విలువ సిద్ధాంతం ప్రకారం ఏదో క్షణం c వద్ద s′(c) = {v} km/h."
 },
 ta:{
   "sw.q.trip":"ஒரு கார் பயணம்: t மணி நேரத்திற்குப் பிறகு தூரம் f (km அலகில்).","sw.q.ball":"ஒரு பந்து மேலே எறியப்பட்டுப் பிடிக்கப்படுகிறது: t வினாடிகளுக்குப் பிறகு அதன் உயரம் f (m அலகில்).","sw.q.temp":"ஒரு நாள் முழுவதும் வெப்பநிலை f (°C அலகில்), நள்ளிரவுக்குப் பின் t மணி நேரத்தில்.","sw.q.toll":"ஒரு கார் இரண்டு சுங்கச் சாவடிகளைக் கடக்கிறது: t மணி நேரத்திற்குப் பிறகு தூரம் f (km அலகில்).","sw.look":"t = {a} முதல் t = {b} {xu} வரை பார்க்கிறோம்.","sw.deg":"ஆனால் தொடக்கமும் முடிவும் ஒன்றே, எனவே பார்க்க நேர இடைவெளி இல்லை. a < b எனத் தேர்ந்தெடுங்கள்.","sw.idea":"<b>சராசரி மதிப்புத் தேற்றம்</b>: மென்மையான வளைவரைக்கு ஏதோ ஒரு கணத்தில் உடனடி வீதம் சராசரி வீதத்திற்குச் சமம். உதாரணமாக: உங்கள் பயணத்தின் சராசரி 60 km/h என்றால், வேகமானி குறைந்தது ஒருமுறை சரியாக 60 காட்டியது.","sw.avg":"சராசரி வீதம் = ({fb} − {fa}) ÷ {w} = <b>{m} {ru}</b>.","sw.rolle":"தொடக்கமும் முடிவும் சமம், எனவே இது 0: <b>ரோல் தேற்றம்</b>, ஏதோ ஒரு கணத்தில் சாய்வு 0 (ஒரு உச்சி அல்லது அடி).","sw.all":"வரைபடம் ஒரு நேர்கோடு, எனவே ஒவ்வொரு கணமும் வீதம் {m} {ru}.","sw.inst":"t = <b>{c} {xu}</b> ஆகும்போது உடனடி வீதம் இதற்குச் சமம்.","sw.and":"மற்றும்","sw.toll":"எனவே கார் ஏதோ ஒரு கணத்தில் அவ்வளவு வேகமாகச் சென்றது என்று சுங்கச் சோதனை நிரூபிக்க முடியும்.","sw.try":"செய்து பாருங்கள்: முனை b-ஐ நகர்த்தி, பச்சை \"c\" புள்ளி தொடுகோடு நாணுக்கு இணையாக இருக்கும் இடத்திற்கு நழுவுவதைப் பாருங்கள்.",
  "name":"ரோலின் தேற்றம், சராசரி மதிப்புத் தேற்றம்",
  "fsub":"f, [a, b]-இல் தொடர்ச்சியானதாகவும் (a, b)-இல் வகையிடத்தக்கதாகவும் இருந்தால், a, b இடையே குறைந்தது ஒரு c-க்கு f′(c) = (f(b) − f(a)) ÷ (b − a); f(a) = f(b) எனும் நிலை ரோலின் தேற்றம், அப்போது f′(c) = 0",
  "idea":"வழுவழுப்பான வளைவரையில் எங்கோ ஓரிடத்தில் தொடுகோடு முனைகளை இணைக்கும் நாணுக்கு இணையாக இருக்கும். இயக்கத்தில்: பயணத்தின் சராசரி வேகம் 65 km/h எனில், ஏதோ ஒரு கணத்தில் வேகமானி சரியாக 65 km/h காட்டியது.",
  "p.A":"t³-இன் கெழு","p.B":"t²-இன் கெழு","p.C":"t-இன் கெழு","p.D":"மாறிலி","p.a":"தொடக்கம் a","p.b":"முடிவு b",
  "ex.trip":"🚗 பயணத்தில் சராசரி வேகமும் வேகமானியும்","ex.ball":"🏐 மேலே எறிந்து பிடித்த பந்து","ex.temp":"🌡️ நாள் முழுவதும் வெப்பநிலை","ex.toll":"🚧 சுங்கச்சாவடி வேகச் சோதனை",
  "v.m":"சராசரி வீதம் (நாணின் சாய்வு)","v.thm":"தேற்றம்","v.rolle":"ரோல்: f(a) = f(b), எனவே f′(c) = 0","v.mvt":"சராசரி மதிப்பு: f′(c) = நாணின் சாய்வு","v.all":"எல்லா c-யும் (f ஒரு நேர்க்கோடு)",
  "deg":"a, b சமம்: இடைவெளி இல்லை. a < b என எடுக்கவும்.",
  "thy":"தேற்றத்திற்கு f, [a, b]-இல் தொடர்ச்சியானதாகவும் (a, b)-இல் வகையிடத்தக்கதாகவும் இருக்க வேண்டும். பல்லுறுப்புக் கோவைகள் எப்போதும் அப்படியே.",
  "t1":"t = {a} முதல் t = {b} {xu} வரை f-இல் மாற்றம் {df} {fu}, எனவே சராசரி வீதம் {df} ÷ {w} = {m} {ru}.",
  "t2":"சராசரி மதிப்புத் தேற்றம்: f, [{a}, {b}]-இல் வழுவழுப்பானது, எனவே உள்ளே ஏதோ c-இல் f′(c) சராசரி வீதத்திற்குச் சமம். இங்கு f′(t) = {fp} = {m}, c = {c} {xu}-இல்.",
  "t2r":"ரோலின் தேற்றம்: f({a}) = f({b}), எனவே உள்ளே எங்கோ சாய்வு பூஜ்ஜியம். இங்கு f′(t) = {fp} = 0, c = {c} {xu}-இல்.",
  "t2l":"f ஒரு நேர்க்கோடு: அதன் சாய்வு எங்கும் {m} {ru}, எனவே {a}, {b} இடையே எந்த c-யும் பொருந்தும்.",
  "t3.trip":"கேளுங்கள்: பயணத்தின் சராசரி வேகம் {m} {ru}. வேகமானி ஏதோ கணத்தில் சரியாக {m} காட்டியிருக்க வேண்டுமா? (ஆம்: t = {c} {xu}-இல்.)",
  "t3.ball":"கேளுங்கள்: பந்து புறப்பட்ட உயரத்திற்கே திரும்புகிறது. அதன் செங்குத்து வேகம் எப்போது பூஜ்ஜியம்? (t = {c} {xu}-இல், உச்சியில்.)",
  "t3.temp":"கேளுங்கள்: சராசரி மாற்றம் {m} {ru}. வெப்பநிலை சரியாக அதே வீதத்தில் எப்போது மாறியது? (t = {c} {xu}-இல்.)",
  "t3.toll":"கேளுங்கள்: இரு சுங்கச்சாவடிகள் {w} {xu}-இல் {df} {fu} பதிவு செய்கின்றன. வரம்பு {m} {ru}-ஐ விடக் குறைவு எனில் அபராதம் நியாயமா? (ஆம்: t = {c} {xu}-இல் கார் சரியாக {m} {ru}-இல் சென்றது.)",
  "t3.gen":"கேளுங்கள்: தொடுகோடு நாண் AB-க்கு எங்கே இணை? (t = {c} {xu}-இல், அங்கு f′(c) = {m} {ru}.)",
  "t4":"வரைபடத்தில்: A முதல் B வரையிலான நாணின் சாய்வு {m}. தொடுகோட்டை வளைவரை வழியே நகர்த்துங்கள்: c = {c}-இல் அது பச்சையாகி நாணுக்கு இணையாகிறது.",
  "q1":"பலகையில்: [{a}, {b}]-இல் f(t) = {f}. சராசரி மதிப்புத் தேற்றம் தரும் c-இன் மதிப்பைக் காண்க.",
  "q2":"[{p}, {q}]-இல் f(x) = {f}-க்கு ரோலின் தேற்றத்தைச் சரிபார்த்து c காண்க.",
  "q3":"ஒரு ட்ரோனின் உயரம் h(t) = t³ m. t = {a} s, t = {b} s இடையே எந்த நேரத்தில் அதன் செங்குத்து வேகம் சராசரி செங்குத்து வேகத்திற்குச் சமம்?",
  "q4":"ஒரு கார் {d} km இடைவெளியுள்ள இரு சுங்கச்சாவடிகளை {t} நிமிடங்களில் கடக்கிறது. ஏதோ கணத்தில் அதன் வேகம் சரியாக {v} km/h எனக் காட்டுக.",
  "s4b":"தூரம் நேரத்தின் வழுவழுப்பான சார்பு, எனவே சராசரி மதிப்புத் தேற்றப்படி ஏதோ கணம் c-இல் s′(c) = {v} km/h."
 },
 kn:{
   "sw.q.trip":"ಒಂದು ಕಾರು ಪ್ರಯಾಣ: t ಗಂಟೆಗಳ ನಂತರ ದೂರ f (km ನಲ್ಲಿ).","sw.q.ball":"ಒಂದು ಚೆಂಡನ್ನು ಮೇಲೆ ಎಸೆದು ಹಿಡಿಯಲಾಗುತ್ತದೆ: t ಸೆಕೆಂಡುಗಳ ನಂತರ ಅದರ ಎತ್ತರ f (m ನಲ್ಲಿ).","sw.q.temp":"ಒಂದು ದಿನದ ಉಷ್ಣಾಂಶ f (°C ನಲ್ಲಿ), ಮಧ್ಯರಾತ್ರಿಯ ನಂತರ t ಗಂಟೆಗಳಲ್ಲಿ.","sw.q.toll":"ಒಂದು ಕಾರು ಎರಡು ಟೋಲ್ ಗೇಟುಗಳನ್ನು ದಾಟುತ್ತದೆ: t ಗಂಟೆಗಳ ನಂತರ ದೂರ f (km ನಲ್ಲಿ).","sw.look":"t = {a} ಯಿಂದ t = {b} {xu} ವರೆಗೆ ನೋಡೋಣ.","sw.deg":"ಆದರೆ ಆರಂಭ ಮತ್ತು ಅಂತ್ಯ ಒಂದೇ, ಆದ್ದರಿಂದ ನೋಡಲು ಸಮಯದ ಅವಧಿಯೇ ಇಲ್ಲ. a < b ಆರಿಸಿ.","sw.idea":"<b>ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ</b>: ನಯವಾದ ವಕ್ರಕ್ಕೆ ಯಾವುದೋ ಒಂದು ಕ್ಷಣದಲ್ಲಿ ತಕ್ಷಣದ ದರ ಸರಾಸರಿ ದರಕ್ಕೆ ಸಮ. ಉದಾಹರಣೆಗೆ: ನಿಮ್ಮ ಪ್ರಯಾಣದ ಸರಾಸರಿ 60 km/h ಆಗಿದ್ದರೆ, ಸ್ಪೀಡೋಮೀಟರ್ ಕನಿಷ್ಠ ಒಮ್ಮೆ ಸರಿಯಾಗಿ 60 ತೋರಿಸಿತು.","sw.avg":"ಸರಾಸರಿ ದರ = ({fb} − {fa}) ÷ {w} = <b>{m} {ru}</b>.","sw.rolle":"ಆರಂಭ ಮತ್ತು ಅಂತ್ಯ ಸಮ, ಆದ್ದರಿಂದ ಇದು 0: <b>ರೋಲ್ ಪ್ರಮೇಯ</b>, ಯಾವುದೋ ಕ್ಷಣದಲ್ಲಿ ಇಳಿಜಾರು 0 (ಒಂದು ಶಿಖರ ಅಥವಾ ತಳ).","sw.all":"ಗ್ರಾಫ್ ಒಂದು ಸರಳರೇಖೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಕ್ಷಣ ದರ {m} {ru}.","sw.inst":"t = <b>{c} {xu}</b> ಆದಾಗ ತಕ್ಷಣದ ದರ ಇದಕ್ಕೆ ಸಮ.","sw.and":"ಮತ್ತು","sw.toll":"ಆದ್ದರಿಂದ ಕಾರು ಯಾವುದೋ ಕ್ಷಣದಲ್ಲಿ ಅಷ್ಟು ವೇಗವಾಗಿ ಹೋಯಿತು ಎಂದು ಟೋಲ್ ತಪಾಸಣೆ ಸಾಬೀತುಪಡಿಸಬಹುದು.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಕೊನೆ b ಅನ್ನು ಸರಿಸಿ, ಹಸಿರು \"c\" ಬಿಂದು ಸ್ಪರ್ಶಕ ಜ್ಯಾಕ್ಕೆ ಸಮಾಂತರವಾಗಿರುವ ಕಡೆಗೆ ಜಾರುವುದನ್ನು ನೋಡಿ.",
  "name":"ರೋಲ್‌ನ ಪ್ರಮೇಯ ಮತ್ತು ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ",
  "fsub":"f, [a, b] ಮೇಲೆ ಅವಿಚ್ಛಿನ್ನ ಮತ್ತು (a, b) ಮೇಲೆ ಅವಕಲನೀಯವಾಗಿದ್ದರೆ, a, b ನಡುವೆ ಕನಿಷ್ಠ ಒಂದು c ಗೆ f′(c) = (f(b) − f(a)) ÷ (b − a); f(a) = f(b) ಆದಾಗ ರೋಲ್‌ನ ಪ್ರಮೇಯ, ಆಗ f′(c) = 0",
  "idea":"ನಯವಾದ ವಕ್ರದಲ್ಲಿ ಎಲ್ಲೋ ಒಂದು ಕಡೆ ಸ್ಪರ್ಶರೇಖೆ ತುದಿಗಳನ್ನು ಸೇರಿಸುವ ಜ್ಯಾಕ್ಕೆ ಸಮಾಂತರವಾಗಿರುತ್ತದೆ. ಚಲನೆಯಲ್ಲಿ: ಪ್ರಯಾಣದ ಸರಾಸರಿ ವೇಗ 65 km/h ಆಗಿದ್ದರೆ, ಯಾವುದೋ ಕ್ಷಣದಲ್ಲಿ ವೇಗಮಾಪಕ ಸರಿಯಾಗಿ 65 km/h ತೋರಿಸಿದೆ.",
  "p.A":"t³ ರ ಸಹಗುಣಕ","p.B":"t² ರ ಸಹಗುಣಕ","p.C":"t ಯ ಸಹಗುಣಕ","p.D":"ಸ್ಥಿರಾಂಕ","p.a":"ಆರಂಭ a","p.b":"ಅಂತ್ಯ b",
  "ex.trip":"🚗 ಪ್ರಯಾಣದಲ್ಲಿ ಸರಾಸರಿ ವೇಗ ಮತ್ತು ವೇಗಮಾಪಕ","ex.ball":"🏐 ಮೇಲೆ ಎಸೆದು ಹಿಡಿದ ಚೆಂಡು","ex.temp":"🌡️ ದಿನವಿಡೀ ತಾಪಮಾನ","ex.toll":"🚧 ಟೋಲ್ ಗೇಟ್‌ಗಳ ನಡುವೆ ವೇಗ ತಪಾಸಣೆ",
  "v.m":"ಸರಾಸರಿ ದರ (ಜ್ಯಾದ ಇಳಿಜಾರು)","v.thm":"ಪ್ರಮೇಯ","v.rolle":"ರೋಲ್: f(a) = f(b), ಆದ್ದರಿಂದ f′(c) = 0","v.mvt":"ಮಧ್ಯಮ ಮೌಲ್ಯ: f′(c) = ಜ್ಯಾದ ಇಳಿಜಾರು","v.all":"ಪ್ರತಿ c (f ಒಂದು ಸರಳ ರೇಖೆ)",
  "deg":"a, b ಸಮ: ಅಂತರವಿಲ್ಲ. a < b ಆರಿಸಿ.",
  "thy":"ಪ್ರಮೇಯಕ್ಕೆ f, [a, b] ಮೇಲೆ ಅವಿಚ್ಛಿನ್ನ ಮತ್ತು (a, b) ಮೇಲೆ ಅವಕಲನೀಯವಾಗಿರಬೇಕು. ಬಹುಪದಿಗಳು ಯಾವಾಗಲೂ ಹಾಗಿರುತ್ತವೆ.",
  "t1":"t = {a} ಇಂದ t = {b} {xu} ವರೆಗೆ f ನಲ್ಲಿ ಬದಲಾವಣೆ {df} {fu}, ಆದ್ದರಿಂದ ಸರಾಸರಿ ದರ {df} ÷ {w} = {m} {ru}.",
  "t2":"ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ: f, [{a}, {b}] ಮೇಲೆ ನಯವಾಗಿದೆ, ಆದ್ದರಿಂದ ಒಳಗೆ ಯಾವುದೋ c ಯಲ್ಲಿ f′(c) ಸರಾಸರಿ ದರಕ್ಕೆ ಸಮ. ಇಲ್ಲಿ f′(t) = {fp} = {m}, c = {c} {xu} ಯಲ್ಲಿ.",
  "t2r":"ರೋಲ್‌ನ ಪ್ರಮೇಯ: f({a}) = f({b}), ಆದ್ದರಿಂದ ಒಳಗೆ ಎಲ್ಲೋ ಇಳಿಜಾರು ಸೊನ್ನೆ. ಇಲ್ಲಿ f′(t) = {fp} = 0, c = {c} {xu} ಯಲ್ಲಿ.",
  "t2l":"f ಒಂದು ಸರಳ ರೇಖೆ: ಅದರ ಇಳಿಜಾರು ಎಲ್ಲೆಡೆ {m} {ru}, ಆದ್ದರಿಂದ {a}, {b} ನಡುವಿನ ಪ್ರತಿ c ಸರಿಹೊಂದುತ್ತದೆ.",
  "t3.trip":"ಕೇಳಿ: ಪ್ರಯಾಣದ ಸರಾಸರಿ ವೇಗ {m} {ru}. ವೇಗಮಾಪಕ ಯಾವುದೋ ಕ್ಷಣದಲ್ಲಿ ಸರಿಯಾಗಿ {m} ತೋರಿಸಿರಲೇಬೇಕೇ? (ಹೌದು: t = {c} {xu} ಯಲ್ಲಿ.)",
  "t3.ball":"ಕೇಳಿ: ಚೆಂಡು ಹೊರಟ ಎತ್ತರಕ್ಕೇ ಮರಳುತ್ತದೆ. ಅದರ ಲಂಬ ವೇಗ ಯಾವಾಗ ಸೊನ್ನೆ? (t = {c} {xu} ಯಲ್ಲಿ, ಅತ್ಯಂತ ಮೇಲೆ.)",
  "t3.temp":"ಕೇಳಿ: ಸರಾಸರಿ ಬದಲಾವಣೆ {m} {ru}. ತಾಪಮಾನ ಸರಿಯಾಗಿ ಅದೇ ದರದಲ್ಲಿ ಯಾವಾಗ ಬದಲಾಗುತ್ತಿತ್ತು? (t = {c} {xu} ಯಲ್ಲಿ.)",
  "t3.toll":"ಕೇಳಿ: ಎರಡು ಟೋಲ್ ಗೇಟ್‌ಗಳು {w} {xu} ಯಲ್ಲಿ {df} {fu} ದಾಖಲಿಸುತ್ತವೆ. ಮಿತಿ {m} {ru} ಗಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ದಂಡ ನ್ಯಾಯವೇ? (ಹೌದು: t = {c} {xu} ಯಲ್ಲಿ ಕಾರು ಸರಿಯಾಗಿ {m} {ru} ನಲ್ಲಿತ್ತು.)",
  "t3.gen":"ಕೇಳಿ: ಸ್ಪರ್ಶರೇಖೆ ಜ್ಯಾ AB ಗೆ ಎಲ್ಲಿ ಸಮಾಂತರ? (t = {c} {xu} ಯಲ್ಲಿ, ಅಲ್ಲಿ f′(c) = {m} {ru}.)",
  "t4":"ನಕ್ಷೆಯಲ್ಲಿ: A ಇಂದ B ವರೆಗಿನ ಜ್ಯಾದ ಇಳಿಜಾರು {m}. ಸ್ಪರ್ಶರೇಖೆಯನ್ನು ವಕ್ರದ ಮೇಲೆ ಸರಿಸಿ: c = {c} ಯಲ್ಲಿ ಅದು ಹಸಿರಾಗಿ ಜ್ಯಾಕ್ಕೆ ಸಮಾಂತರವಾಗುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: [{a}, {b}] ಮೇಲೆ f(t) = {f}. ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ ನೀಡುವ c ಯ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"[{p}, {q}] ಮೇಲೆ f(x) = {f} ಗೆ ರೋಲ್‌ನ ಪ್ರಮೇಯವನ್ನು ಪರಿಶೀಲಿಸಿ c ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಡ್ರೋನ್‌ನ ಎತ್ತರ h(t) = t³ m. t = {a} s ಮತ್ತು t = {b} s ನಡುವೆ ಯಾವ ಸಮಯದಲ್ಲಿ ಅದರ ಲಂಬ ವೇಗ ಸರಾಸರಿ ಲಂಬ ವೇಗಕ್ಕೆ ಸಮ?",
  "q4":"ಒಂದು ಕಾರು {d} km ದೂರದ ಎರಡು ಟೋಲ್ ಗೇಟ್‌ಗಳನ್ನು {t} ನಿಮಿಷಗಳಲ್ಲಿ ದಾಟುತ್ತದೆ. ಯಾವುದೋ ಕ್ಷಣದಲ್ಲಿ ಅದರ ವೇಗ ಸರಿಯಾಗಿ {v} km/h ಎಂದು ತೋರಿಸಿ.",
  "s4b":"ದೂರ ಕಾಲದ ನಯವಾದ ಉತ್ಪನ್ನ, ಆದ್ದರಿಂದ ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯದಂತೆ ಯಾವುದೋ ಕ್ಷಣ c ಯಲ್ಲಿ s′(c) = {v} km/h."
 }
},
kw:{
  en:{law:["mean value theorem","rolle's theorem","rolles theorem","lagrange's mean value","tangent parallel to the chord","parallel to the secant"],
    ex:{trip:["car trip","road trip","average speed"],ball:["ball thrown","thrown up","caught at the same height"],temp:["temperature over a day","over a day","day's temperature"],toll:["toll","speed check"]},
    param:{a:["start"],b:["end"]},
    mvw:["mean value theorem","rolle's theorem","tangent parallel to the chord","parallel to the secant","at some moment the speedometer","toll booth speed","toll-booth speed"]},
  es:{law:["teorema del valor medio","teorema de rolle","valor medio","tangente paralela a la cuerda"],
    ex:{trip:["viaje en coche","rapidez media"],ball:["pelota lanzada","lanzada hacia arriba"],temp:["temperatura a lo largo del día","a lo largo del día"],toll:["peaje","control de velocidad"]},
    param:{a:["inicio"],b:["final"]},
    mvw:["teorema del valor medio","teorema de rolle","tangente paralela a la cuerda"]},
  hi:{law:["माध्यमान प्रमेय","रोले का प्रमेय","रोले प्रमेय","जीवा के समांतर"],
    ex:{trip:["कार यात्रा","चालमापी"],ball:["फेंकी गेंद"],temp:["दिन भर का तापमान","दिन का तापमान"],toll:["टोल नाक"]},
    param:{a:["आरंभ"],b:["अंत"]},
    mvw:["माध्यमान प्रमेय","रोले का प्रमेय","जीवा के समांतर"]},
  te:{law:["మధ్యమ విలువ సిద్ధాంత","రోల్ సిద్ధాంత","జ్యాకు సమాంతర"],
    ex:{trip:["కారు ప్రయాణ","వేగమాపక"],ball:["విసిరిన బంతి"],temp:["రోజులో ఉష్ణోగ్రత","రోజంతా ఉష్ణోగ్రత"],toll:["టోల్ గేట్"]},
    param:{a:["ప్రారంభ"],b:["ముగింపు"]},
    mvw:["మధ్యమ విలువ సిద్ధాంత","రోల్ సిద్ధాంత","జ్యాకు సమాంతర"]},
  ta:{law:["சராசரி மதிப்புத் தேற்ற","ரோலின் தேற்ற","நாணுக்கு இணை"],
    ex:{trip:["கார் பயண","வேகமானி"],ball:["எறிந்த பந்து"],temp:["நாள் முழுவதும் வெப்பநிலை"],toll:["சுங்கச்சாவடி"]},
    param:{a:["தொடக்க"],b:["முடிவு"]},
    mvw:["சராசரி மதிப்புத் தேற்ற","ரோலின் தேற்ற","நாணுக்கு இணை"]},
  kn:{law:["ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ","ರೋಲ್‌ನ ಪ್ರಮೇಯ","ರೋಲ್ ಪ್ರಮೇಯ","ಜ್ಯಾಕ್ಕೆ ಸಮಾಂತರ"],
    ex:{trip:["ಕಾರು ಪ್ರಯಾಣ","ವೇಗಮಾಪಕ"],ball:["ಎಸೆದ ಚೆಂಡು"],temp:["ದಿನವಿಡೀ ತಾಪಮಾನ"],toll:["ಟೋಲ್ ಗೇಟ್"]},
    param:{a:["ಆರಂಭ"],b:["ಅಂತ್ಯ"]},
    mvw:["ಮಧ್ಯಮ ಮೌಲ್ಯ ಪ್ರಮೇಯ","ರೋಲ್‌ನ ಪ್ರಮೇಯ","ಜ್ಯಾಕ್ಕೆ ಸಮಾಂತರ"]}
}
});
})(window.TB);
