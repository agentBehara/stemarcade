// Simple Harmonic Motion: Mass on a Spring (T = 2π√(m/k)) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='shm', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const PI2=2*Math.PI;
// view: displacement · x, v and a together · damped and forced (ζ = damping ratio, the resonance curve)
const VW=['x(t)','x, v, a','ζ: x e^(−ζωt)'], vwi=v=>Math.max(0,VW.indexOf(v));
const amp=(u,z)=>1/Math.sqrt(Math.pow(1-u*u,2)+Math.pow(2*z*u,2));   // forced amplitude ÷ static stretch at drive ratio u = f/f₀
// a zig-zag spring from (x,y1) down to (x,y2)
function coil(c,x,y1,y2,w,n,col,lw){ if(y2<y1+4) y2=y1+4; const e=Math.min(8,(y2-y1)*0.1), L=y2-y1-2*e; c.save(); c.strokeStyle=col; c.lineWidth=lw||3; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y1+e);
  for(let i=0;i<n*2;i++) c.lineTo(x+(i%2?w:-w),y1+e+(i+0.5)*L/(n*2)); c.lineTo(x,y2-e); c.lineTo(x,y2); c.stroke(); c.restore(); }
const KN_RE=/(\d+(?:\.\d+)?)\s*(k?)n\s*\/\s*(c?)m(?![a-z])/i;
const CM_RE=/(\d+(?:\.\d+)?)\s*(cm|mm|सेमी|सें\.?मी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ|centímetros?|milímetros?)(?![a-z])/;
const HZ_RE=/(\d+(?:\.\d+)?)\s*(hz|hertz|हर्ट्ज़|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)/;
const T_RE=/(\d+(?:\.\d+)?)\s*(s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|வினாடி|நொடி|ಸೆಕೆಂಡ್)(?![a-z])/;
TB.topic({
id:ID, subj:'phy', ord:8.25, short:"T = 2π√(m/k)",
hint:["mass"],
route:[{re:'^(?=[\\s\\S]*(spring|suspension|bouncer|resorte|muelle|suspensi|स्प्रिंग|कमानी|బౌన్సర్|స్ప్రింగ్|சுருள்வில்|பவுன்சர்|ಸ್ಪ್ರಿಂಗ್|ಬೌನ್ಸರ್))(?=[\\s\\S]*(period|oscillat|bob|bounc|frequen|\\dhz|\\d\\s*hz|vibrat|how often|periodo|período|oscila|rebota|frecuencia|vibra|आवर्त|दोलन|आवृत्ति|कंपन|ఆవర్తన|డోలన|పౌనఃపున్య|కంపన|அலைவு|அதிர்வெண்|அதிர்வு|ಆವರ್ತ|ಆಂದೋಲನ|ಆವೃತ್ತಿ|ಕಂಪನ|acceleration|aceleraci|त्वरण|త్వరణ|முடுக்க|ವೇಗೋತ್ಕರ್ಷ|damp|amortigua|अवमंद|అవరుద్ధ|தடையுறு|ಅವಮಂದ))', s:10},{kw:'sb', s:10}],   // spring + period words beat Hooke's "spring", Pendulum's "time period" and Waves' "guitar"
formula:'T = 2π√(m ÷ k) · f = 1 ÷ T',
params:{ m:{l:'p.m',u:'kg',min:0.001,max:1000,step:0.001,kind:'mass'}, k:{l:'p.k',u:'N/m',min:1,max:200000,step:1}, A:{l:'p.A',u:'m',min:0.001,max:0.5,step:0.001,kind:'length'},
  vw:{l:'p.vw',choice:VW}, z:{l:'p.z',u:'',min:0.01,max:1,step:0.01} },
examples:[   // sc = pixels per metre of amplitude in the scene
  {id:'car',set:{m:250,k:25000,A:0.05,vw:VW[0],z:0.1},sc:800},
  {id:'bouncer',set:{m:9,k:360,A:0.1,vw:VW[0],z:0.1},sc:600},
  {id:'guitar',set:{m:0.001,k:480,A:0.002,vw:VW[0],z:0.1},sc:15000},
  {id:'scale',set:{m:1,k:1000,A:0.01,vw:VW[0],z:0.1},sc:3000},
  {id:'bike',set:{m:100,k:20000,A:0.05,vw:VW[2],z:0.3},sc:800}
],
calc(p){ const w=Math.sqrt(p.k/p.m), T=PI2/w, z=clamp(+p.z||0.1,0.01,1); let Q=1; for(let i=1;i<=400;i++) Q=Math.max(Q,amp(i/200,z));
  return {w,T,f:1/T,vmax:p.A*w,amax:p.A*w*w,E:0.5*p.k*p.A*p.A,sag:p.m*9.8/p.k,vw:vwi(p.vw),z,Q,F:p.k*p.A,dec:Math.exp(-z*PI2/Math.sqrt(Math.max(1-z*z,1e-6)))}; },
vals(p,r,ex){
  if(r.vw===1) return [['ω = √(k ÷ m)',fmt(r.w)+' s⁻¹'],[tx('v.x'),fmt(p.A)+' m'],[tx('v.v'),fmt(r.vmax)+' m/s'],[tx('v.a'),fmt(r.amax)+' m/s²'],[tx('v.F'),fmt(r.F)+' N'],[tx('v.E'),fmt(r.E)+' J']];
  if(r.vw===2) return [[tx('v.f'),fmt(r.f)+' Hz'],['ζ',fmt(r.z)],[tx('v.dec'),fmt(100*r.dec,3)+' %'],[tx('v.Q'),'× '+fmt(r.Q,3)]];
  return [[tx('v.T'),fmt(r.T)+' s'],[tx('v.f'),fmt(r.f)+' Hz'],[tx('v.v'),fmt(r.vmax)+' m/s'],[tx('v.a'),fmt(r.amax)+' m/s²'],[tx('v.E'),fmt(r.E)+' J'],[tx('v.sag'),fmt(r.sag)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const m=p.m<1?fmt(p.m*1000)+' g':fmt(p.m)+' kg', k=fmt(p.k), A=p.A<0.01?fmt(p.A*1000)+' mm':fmt(p.A*100)+' cm', T=fmt(r.T), f=fmt(r.f);
  const w={m,k,A,T,f,mm:fmt(p.m),Am:fmt(p.A)};
  out.push(S({car:'car',bouncer:'bouncer',guitar:'guitar',scale:'scale',bike:'bike'}[id]||'gen',w));
  out.push(S('idea'));
  if(r.vw===1){ Object.assign(w,{w:fmt(r.w),vmax:fmt(r.vmax),amax:fmt(r.amax),F:fmt(r.F)}); w.eq=eq(p.A*pr(w.w),fmt(r.vmax));
    out.push(S('v1',w));
    out.push(S('v2',w));
    out.push(S('tryV')); }
  else if(r.vw===2){ Object.assign(w,{z:fmt(r.z),dec:fmt(100*r.dec,3),Q:fmt(r.Q,3)});
    out.push(S('d1',w));
    out.push(S('d2',w)+' '+S(r.Q>1.001?'res':'noRes',w));
    out.push(S('tryD')); }
  else { out.push(S('p1',w));
    const e={car:'eCar',bouncer:'eBouncer',guitar:'eGuitar',scale:'eScale'}[id];
    out.push(S('p2',w)+(e?' '+S(e,{sag:fmt(r.sag)}):''));
    out.push(S('tryP')); }
  return out; },
talk(p,r,ex){
  if(r.vw===1) return [tx('k1',{w:fmt(r.w)}),tx('k2',{a:fmt(r.amax),v:fmt(r.vmax)}),tx('k3'),tx('t5',{F:fmt(r.F),A:fmt(p.A)})];
  if(r.vw===2) return [tx('d1',{z:fmt(r.z),p:fmt(100*r.dec,3)}),tx('d2',{f:fmt(r.f),Q:fmt(r.Q,3)}),tx('d3'),tx(ex.id==='bike'?'t4.bike':'d4')];
  return [tx('t1',{m:fmt(p.m),k:fmt(p.k),T:fmt(r.T),f:fmt(r.f)}), tx('t2',{T4:fmt(2*r.T),Th:fmt(r.T/2),A:fmt(p.A)}),
  tx('t3',{v:fmt(r.vmax),a:fmt(r.amax)}), tx('t4.'+(ex.id==='bike'?'car':ex.id),{f:fmt(r.f),sag:fmt(r.sag)}), tx('t5',{F:fmt(r.F),A:fmt(p.A)}), tx('t6',{E:fmt(r.E),K:fmt(0.75*r.E)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, Td=clamp(r.T,0.8,2.5), slow=Td/r.T, tau=done?3*Td:t%(3*Td), y=done?0:Math.sin(PI2*tau/Td)*(r.vw===2?Math.exp(-r.z*PI2*tau/Td):1);
  const Apx=clamp(p.A*(ex.sc||1000),4,70), d=-Apx*y, ink=THEME.ink; let mx=250, eq=300;
  if(ex.id==='bouncer'){
    c.fillStyle='#bcaaa4'; c.fillRect(0,470,560,70); c.fillStyle='#8d6e63'; c.fillRect(110,30,280,20); c.fillRect(110,30,18,440); c.fillRect(372,30,18,440);
    eq=240; const yb=eq+d; coil(c,250,50,yb-40,12,10,'#78909c',3);
    c.strokeStyle='#5c6bc0'; c.lineWidth=3; c.beginPath(); c.moveTo(250,yb-40); c.lineTo(215,yb); c.moveTo(250,yb-40); c.lineTo(285,yb); c.stroke();
    c.fillStyle='#5c6bc0'; rr(c,212,yb,76,52,14); c.fill(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(250,yb-6,18,0,7); c.fill();
    c.strokeStyle='#ffcc80'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(238,yb+50); c.lineTo(232,yb+92); c.moveTo(262,yb+50); c.lineTo(268,yb+92); c.stroke();
  } else if(ex.id==='guitar'){
    c.fillStyle='#795548'; c.beginPath(); c.ellipse(450,200,95,110,0,0,7); c.fill(); c.fillStyle='#3e2723'; c.beginPath(); c.arc(430,200,30,0,7); c.fill();
    c.fillStyle='#5d4037'; c.fillRect(30,186,340,28); c.fillStyle='#3e2723'; c.fillRect(10,180,40,40);
    c.strokeStyle='#cfd8dc'; c.lineWidth=1; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(80+i*30,186); c.lineTo(80+i*30,214); c.stroke(); }
    c.strokeStyle='#ffd54f'; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=40;i++){ const x=50+i*(480-50)/40; c.lineTo(x,200+d*0.6*Math.sin(Math.PI*i/40)); } c.stroke();
    // the model under it: one mass on one spring
    c.fillStyle='#8d6e63'; c.fillRect(170,300,160,10); eq=410; mx=250; coil(c,250,310,eq+d-22,10,8,THEME.muted,2.5);
    c.fillStyle='#ffb300'; rr(c,226,eq+d-22,48,44,8); c.fill(); label(c,tx('c.model'),250,282,THEME.muted,13);
  } else if(ex.id==='scale'){
    c.fillStyle='#a1887f'; c.fillRect(0,470,560,70); eq=290; const yp=eq+d;
    c.fillStyle='#eceff1'; rr(c,120,390,260,80,14); c.fill(); c.fillStyle='#263238'; rr(c,150,410,200,44,8); c.fill();
    coil(c,250,yp+16,392,16,6,'#90a4ae',3); c.fillStyle='#b0bec5'; c.fillRect(244,yp,12,16);
    c.fillStyle='#cfd8dc'; c.beginPath(); c.ellipse(250,yp,120,16,0,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke();
    [[-50,'#e53935'],[-10,'#43a047'],[32,'#fb8c00'],[10,'#e53935']].forEach(([dx,col],i)=>{ c.fillStyle=col; c.beginPath(); c.arc(250+dx,yp-18-(i===3?22:0),17,0,7); c.fill(); });
    c.fillStyle='#ffca28'; c.save(); c.font='700 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(p.m)+' kg',250,432,190); c.restore();
  } else if(ex.id==='bike'){ // a motorbike: the rear shock absorber (spring around a damper) under the seat
    c.fillStyle='#3b3f48'; c.fillRect(0,470,560,70); c.fillStyle='#212121'; [[130,430],[400,430]].forEach(([x,y2])=>{ c.beginPath(); c.arc(x,y2,40,0,7); c.fill(); }); c.fillStyle='#9e9e9e'; [130,400].forEach(x=>{ c.beginPath(); c.arc(x,430,12,0,7); c.fill(); });
    const yb=eq+d; c.fillStyle='#546e7a'; c.fillRect(240,yb+20,20,400-yb-20); coil(c,250,yb+10,400,20,7,'#e53935',5); c.strokeStyle='#37474f'; c.lineWidth=8; c.beginPath(); c.moveTo(130,430); c.lineTo(250,400); c.stroke();
    c.fillStyle='#c62828'; rr(c,110,yb-60,330,60,22); c.fill(); c.fillStyle='#212121'; rr(c,170,yb-82,170,26,12); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=6; c.beginPath(); c.moveTo(400,430); c.lineTo(420,yb-40); c.lineTo(460,yb-90); c.stroke();
  } else {
    c.fillStyle='#3b3f48'; c.fillRect(0,470,560,70); c.fillStyle='#f5f5f5'; for(let i=0;i<560;i+=80) c.fillRect(i,500,40,5);
    const yb=eq+d; coil(c,250,yb,410,18,6,'#ffca28',5); c.fillStyle='#455a64'; c.fillRect(220,404,60,8);
    c.fillStyle='#212121'; [[250,430],[100,430]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,38,0,7); c.fill(); }); c.fillStyle='#9e9e9e'; [250,100].forEach(x=>{ c.beginPath(); c.arc(x,430,14,0,7); c.fill(); });
    c.fillStyle='#1e88e5'; rr(c,40,yb-120,370,112,20); c.fill(); c.fillStyle='#bbdefb'; rr(c,76,yb-108,120,44,8); c.fill(); rr(c,216,yb-108,120,44,8); c.fill();
  }
  // rest position and amplitude marks
  const ax=ex.id==='bike'?470:ex.id==='car'?460:ex.id==='guitar'?350:ex.id==='bouncer'?440:420;
  c.save(); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([5,5]); [eq-Apx,eq,eq+Apx].forEach(yy=>{ c.beginPath(); c.moveTo(ax-40,yy); c.lineTo(ax+20,yy); c.stroke(); }); c.restore();
  arrow(c,ax-10,eq,ax-10,eq-Apx,THEME.gold,null,2.5); label(c,'A = '+fmt(p.A)+' m',ax+26,eq-Apx-12,THEME.gold,13,'left'); label(c,tx('c.eq'),ax+26,eq+12,THEME.muted,12,'left');
  if(r.vw){ // x, v, a traces (each scaled to the panel) or the damped trace with its resonance curve
    const gx=620, gw=300, g0=r.vw===1?330:250, ga=r.vw===1?80:55, X=s=>gx+gw*s/(3*Td);
    c.fillStyle=THEME.panel; rr(c,gx-36,180,gw+60,300,12); c.fill();
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,g0-ga-14); c.lineTo(gx,g0+ga+10); c.moveTo(gx,g0); c.lineTo(gx+gw,g0); c.stroke();
    const tr=(fn,col,lw)=>{ c.strokeStyle=col; c.lineWidth=lw; c.beginPath(); const n=Math.max(2,Math.ceil(90*tau/(3*Td))); for(let i=0;i<=n;i++){ const s2=tau*i/n; c.lineTo(X(s2),g0-ga*fn(s2)); } c.stroke(); };
    if(r.vw===1){ tr(s2=>Math.sin(PI2*s2/Td),THEME.vel,3.5); tr(s2=>Math.cos(PI2*s2/Td),THEME.gold,2.5); tr(s2=>-Math.sin(PI2*s2/Td),THEME.force,2.5);
      [['x',THEME.vel],['v',THEME.gold],['a',THEME.force]].forEach(([n,col],i)=>label(c,n,gx+40+i*50,196,col,15));
      readout(c,['x = A sin ωt','v = Aω cos ωt','a = −ω²x · F = −kx'],W-340,12); return; }
    const e=s2=>Math.exp(-r.z*PI2*s2/Td); c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.lineWidth=1.5; c.beginPath(); for(let i=0;i<=60;i++){ const s2=3*Td*i/60; c.lineTo(X(s2),g0-ga*e(s2)); } c.stroke(); c.setLineDash([]);
    tr(s2=>e(s2)*Math.sin(PI2*s2/Td),THEME.vel,3);
    const ry=465, rh=110, RX=u=>gx+gw*u/2, RY=v=>ry-rh*clamp(v/Math.max(r.Q,1),0,1); c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,ry-rh-6); c.lineTo(gx,ry); c.lineTo(gx+gw,ry); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=80;i++){ const u=2*i/80; c.lineTo(RX(u),RY(amp(u,r.z))); } c.stroke();
    c.strokeStyle=THEME.gold; c.setLineDash([4,4]); c.beginPath(); c.moveTo(RX(1),ry); c.lineTo(RX(1),ry-rh); c.stroke(); c.setLineDash([]);
    label(c,'f₀ = '+fmt(r.f)+' Hz',RX(1),ry+14,THEME.gold,12); label(c,'× '+fmt(r.Q,3),RX(1)+40,ry-rh+8,THEME.force,13);
    readout(c,['x = A e^(−ζωt) sin ωt','ζ = '+fmt(r.z),'f₀ = '+fmt(r.f)+' Hz'],W-340,12); return; }
  // displacement–time trace: three periods, drawn by a pen
  const gx=620, gw=300, g0=330, ga=80, X=s=>gx+gw*s/(3*Td), Y=s=>g0-ga*Math.sin(PI2*s/Td);
  c.fillStyle=THEME.panel; rr(c,gx-36,g0-ga-70,gw+60,2*ga+130,12); c.fill();
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,g0-ga-20); c.lineTo(gx,g0+ga+16); c.moveTo(gx,g0); c.lineTo(gx+gw,g0); c.stroke();
  c.strokeStyle=THEME.path; c.lineWidth=1.5; c.setLineDash([3,4]); c.beginPath(); for(let i=0;i<=90;i++){ const s=3*Td*i/90; c.lineTo(X(s),Y(s)); } c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); const n=Math.max(2,Math.ceil(90*tau/(3*Td))); for(let i=0;i<=n;i++){ const s=tau*i/n; c.lineTo(X(s),Y(s)); } c.stroke();
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(tau),Y(tau),6,0,7); c.fill();
  c.save(); c.strokeStyle=THEME.gold; c.fillStyle=THEME.gold; c.lineWidth=2; const t1=X(Td/4), t2=X(5*Td/4), ty=g0-ga-12; c.beginPath(); c.moveTo(t1,ty); c.lineTo(t2,ty); c.stroke();
  [[t1,1],[t2,-1]].forEach(([x,sg])=>{ c.beginPath(); c.moveTo(x,ty); c.lineTo(x+7*sg,ty-5); c.lineTo(x+7*sg,ty+5); c.closePath(); c.fill(); }); c.restore();
  label(c,'T = '+fmt(r.T)+' s',(t1+t2)/2,ty-18,THEME.gold,14);
  label(c,tx('c.disp'),gx-26,g0-ga-50,THEME.muted,12,'left');
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; c.textBaseline='top'; c.fillText(tx('c.time'),gx+gw,g0+ga+20,gw); c.restore();
  if(slow>1.05) label(c,tx('c.slow',{x:fmt(slow)}),gx+gw/2,g0+ga+44,THEME.muted,12);
  readout(c,['T = 2π√(m ÷ k) = '+fmt(r.T)+' s','f = 1 ÷ T = '+fmt(r.f)+' Hz','m = '+fmt(p.m)+' kg · k = '+fmt(p.k)+' N/m'],W-340,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),k:fmt(p.k)}),steps:[`T = 2π√(m ÷ k) = 2π × √(${fmt(p.m)} ÷ ${fmt(p.k)}) = ${fmt(r.T)} s`,`f = 1 ÷ T = 1 ÷ ${fmt(r.T)} = ${fmt(r.f)} Hz`],ans:`T = ${fmt(r.T)} s · f = ${fmt(r.f)} Hz`};
  const m2=pick([0.5,1,2,4]), k2=pick([50,200,800]), T2=PI2*Math.sqrt(m2/k2);
  const q2={q:tx('q2',{m:m2,k:k2}),steps:['T = 2π√(m ÷ k)',`T = 2 × 3.14 × √(${m2} ÷ ${k2}) = 6.28 × ${fmt(Math.sqrt(m2/k2),3)}`],ans:`T = ${fmt(T2)} s`};
  const T3=pick([0.5,0.8,1.2,2]), f3=pick([4,9,16]);
  const q3={q:tx('q3',{T:T3,f:f3}),steps:[tx('s3'),`T₂ = ${T3} × √${f3} = ${T3} × ${Math.sqrt(f3)}`],ans:`T₂ = ${fmt(T3*Math.sqrt(f3))} s`};
  const m4=pick([0.2,0.5,1]), n4=pick([10,20]), t4=pick([5,10,20]), P4=t4/n4, k4=4*Math.PI*Math.PI*m4/(P4*P4);
  const q4={q:tx('q4',{m:m4,n:n4,t:t4}),steps:[`T = ${t4} ÷ ${n4} = ${fmt(P4)} s`,`k = 4π²m ÷ T² = 39.5 × ${m4} ÷ ${fmt(P4*P4,4)}`],ans:`k = ${fmt(k4)} N/m`};
  const m5=pick([0.5,1,2]), k5=pick([50,200,800]), A5=pick([2,5,10]), w5=Math.sqrt(k5/m5);
  const q5={q:tx('q5',{m:m5,k:k5,A:A5}),steps:[`F = −kx = −${k5} × ${A5/100} = −${fmt(k5*A5/100)} N`,`a = F ÷ m = −${fmt(k5*A5/100/m5)} m/s²`,`ω = √(k ÷ m) = ${fmt(w5)} s⁻¹ → vₘₐₓ = Aω = ${A5/100} × ${fmt(w5)}`],ans:`F = ${fmt(k5*A5/100)} N, a = ${fmt(k5*A5/100/m5)} m/s², vₘₐₓ = ${fmt(A5/100*w5)} m/s`};
  const k6=pick([100,200,400]), A6=pick([0.1,0.2]), E6=0.5*k6*A6*A6;
  const q6={q:tx('q6',{k:k6,A:A6}),steps:['E = ½kA²',`E = ½ × ${k6} × ${A6}² = ${fmt(E6)} J`,`x = A/2: U = ½k(A/2)² = E ÷ 4 = ${fmt(E6/4)} J`],ans:`E = ${fmt(E6)} J, KE = ${fmt(0.75*E6)} J`};
  const p7=pick([10,20,30]), A7=pick([8,10,12]);
  const q7={q:tx('q7',{p:p7,A:A7}),steps:[tx('s7',{f:fmt(1-p7/100)}),`A₃ = ${A7} × ${fmt(1-p7/100)}³`],ans:`A₃ = ${fmt(A7*Math.pow(1-p7/100,3),3)} cm`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  if(x.has(q,x.KW.vdamp||[])) setP('vw',VW[2],tx('und.d')); else if(x.has(q,x.KW.vxva||[])) setP('vw',VW[1],tx('und.xva'));
  const take=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  const ms=x.byKind('mass'); let m=x.p.m; if(ms[0]){ m=ms[0].v*ms[0].f; setP('m',m); }
  const km=KN_RE.exec(x.raw); let kset=false;
  if(km){ setP('k',+km[1]*(km[2]?1000:1)/(km[3]?0.01:1)); kset=true; nums.filter(n=>n.at===km.index).forEach(n=>n.kind='used'); }
  const cm=CM_RE.exec(q); if(cm){ const v=+cm[1]; take(v); setP('A',/^(mm|mil)/.test(cm[2])?v/1000:v/100); }
  else { const ls=x.byKind('length'); if(ls[0]) setP('A',ls[0].v*ls[0].f); }
  if(!kset){ const hz=HZ_RE.exec(q); if(hz){ const f=+hz[1]; take(f); const k=m*Math.pow(PI2*f,2); setP('k',k,tx('und.f',{f:fmt(f),k:fmt(k)})); return; }
    const tm=T_RE.exec(q); if(tm){ const T=+tm[1]; take(T); if(T>0){ const k=m*Math.pow(PI2/T,2); setP('k',k,tx('und.T',{T:fmt(T),k:fmt(k)})); } } }
},
tests:[
  ["en","car suspension: 250 kg on a spring of 25000 N/m, how often does it bounce?","car",{"m":250,"k":25000}],
  ["en","baby bouncer spring 360 N/m with a 9 kg baby: period of the bobbing","bouncer",{"m":9,"k":360}],
  ["en","now quadruple the stiffness","bouncer",{"k":1440}],
  ["en","guitar string modelled as a 1 g mass on a spring, k = 480 N/m: frequency?","guitar",{"m":0.001,"k":480}],
  ["en","kitchen weighing scale: 1 kg of fruit on a 1000 N/m spring bobs up and down, amplitude 1 cm","scale",{"m":1,"k":1000,"A":0.01}],
  ["en","simple harmonic motion of a 2 kg mass on a spring with period 1 s","scale",{"m":2,"k":78.9568}],
  ["es","suspensión del coche: 250 kg sobre un resorte de 25000 N/m, ¿con qué periodo rebota?","car",{"m":250,"k":25000}],
  ["hi","बच्चे का बाउंसर: 9 kg बच्चा, स्प्रिंग 360 N/m, दोलन का आवर्तकाल","bouncer",{"m":9,"k":360}],
  ["te","కారు సస్పెన్షన్ స్ప్రింగ్ 25000 N/m పై 250 కిలోలు, ఆవర్తన కాలం ఎంత","car",{"m":250,"k":25000}],
  ["ta","சமையலறை எடைத் தராசில் 1 கிலோ பழம், சுருள்வில் 1000 N/m, அலைவு நேரம்","scale",{"m":1,"k":1000}],
  ["kn","ಗಿಟಾರ್ ತಂತಿ: 1 g ದ್ರವ್ಯರಾಶಿ ಸ್ಪ್ರಿಂಗ್ k = 480 N/m, ಆವೃತ್ತಿ ಎಷ್ಟು","guitar",{"m":0.001,"k":480}],
  ["en","damped oscillation of a motorbike shock absorber: 100 kg on a 20000 N/m spring","bike",{"m":100,"k":20000,"vw":"ζ: x e^(−ζωt)"}],
  ["es","oscilación amortiguada de una moto: 100 kg sobre un resorte de 20000 N/m","bike",{"m":100,"k":20000,"vw":"ζ: x e^(−ζωt)"}],
  ["hi","अवमंदित दोलन: मोटरसाइकिल, 100 kg, स्प्रिंग 20000 N/m","bike",{"m":100,"k":20000,"vw":"ζ: x e^(−ζωt)"}],
  ["te","అవరుద్ధ డోలనం: మోటార్‌సైకిల్, 100 కిలోలు, స్ప్రింగ్ 20000 N/m","bike",{"m":100,"k":20000,"vw":"ζ: x e^(−ζωt)"}],
  ["ta","தடையுறு அலைவு: மோட்டார் சைக்கிள், 100 கிலோ, சுருள்வில் 20000 N/m","bike",{"m":100,"k":20000,"vw":"ζ: x e^(−ζωt)"}],
  ["kn","ಅವಮಂದಿತ ಆಂದೋಲನ: ಮೋಟಾರ್‌ಸೈಕಲ್, 100 ಕಿಲೋ, ಸ್ಪ್ರಿಂಗ್ 20000 N/m","bike",{"m":100,"k":20000,"vw":"ζ: x e^(−ζωt)"}],
  ["en","velocity and acceleration of a 250 kg car on its suspension spring, 25000 N/m","car",{"m":250,"k":25000,"vw":"x, v, a"}],
  ["es","velocidad y aceleración de un coche de 250 kg en su suspensión, resorte de 25000 N/m","car",{"m":250,"k":25000,"vw":"x, v, a"}],
  ["hi","सस्पेंशन स्प्रिंग 25000 N/m पर 250 kg कार का वेग और त्वरण","car",{"m":250,"k":25000,"vw":"x, v, a"}],
  ["te","సస్పెన్షన్ స్ప్రింగ్ 25000 N/m పై 250 కిలోల కారు వేగం, త్వరణం","car",{"m":250,"k":25000,"vw":"x, v, a"}],
  ["ta","சஸ்பென்ஷன் சுருள்வில் 25000 N/m மீது 250 கிலோ காரின் திசைவேகம், முடுக்கம்","car",{"m":250,"k":25000,"vw":"x, v, a"}],
  ["kn","ಸಸ್ಪೆನ್ಷನ್ ಸ್ಪ್ರಿಂಗ್ 25000 N/m ಮೇಲೆ 250 ಕಿಲೋ ಕಾರಿನ ವೇಗ ಮತ್ತು ವೇಗೋತ್ಕರ್ಷ","car",{"m":250,"k":25000,"vw":"x, v, a"}]
],
i18n:{
 en:{
   "sw.car":"One corner of a car, {m}, rests on a spring of stiffness {k} N/m (newtons per metre: how hard it pushes back for each metre squeezed). It swings {A} each way.","sw.bouncer":"A {m} baby sits in a bouncer hanging from a spring of stiffness {k} N/m (newtons per metre: how hard it pushes back for each metre squeezed). It swings {A} each way.","sw.guitar":"A guitar string acts like a {m} mass on a spring of stiffness {k} N/m (newtons per metre: how hard it pushes back for each metre squeezed). It swings {A} each way.","sw.scale":"A {m} load sits on a weighing-scale spring of stiffness {k} N/m (newtons per metre: how hard it pushes back for each metre squeezed). It swings {A} each way.","sw.bike":"One end of a motorbike, {m}, rests on a shock-absorber spring of stiffness {k} N/m (newtons per metre: how hard it pushes back for each metre squeezed). It swings {A} each way.","sw.gen":"A {m} mass hangs on a spring of stiffness {k} N/m (newtons per metre: how hard it pushes back for each metre squeezed). It swings {A} each way.","sw.idea":"A spring pulls back harder the further it is stretched, so the mass swings to and fro around its rest position: <b>simple harmonic motion</b>. A heavier mass swings more slowly; a stiffer spring swings faster.","sw.v1":"Its swing rate ω = √({k} ÷ {mm}) = {w} (radians per second; √ means square root). It is fastest through the middle: {Am} m × {w} {eq} <b>{vmax} m/s</b>.","sw.v2":"It speeds up and slows down hardest at the ends: <b>{amax} m/s²</b>, where the spring pulls with {k} × {Am} = {F} N (newtons).","sw.tryV":"Try it: double the amplitude and watch the top speed and the top acceleration both double.","sw.d1":"It bobs {f} times a second ({f} Hz, hertz). Its damping is {z}: 0 = it keeps bouncing, 1 = it settles without a single bounce.","sw.d2":"After one swing only <b>{dec}%</b> of the swing is left.","sw.res":"If bumps shake it at exactly {f} Hz (<b>resonance</b>), the swing grows {Q} times bigger.","sw.noRes":"Even shaking it at its own {f} Hz does not make the swing grow: the damping is too strong.","sw.tryD":"Try it: lower the damping ratio ζ and watch the pink \"×\" number on the resonance curve grow.","sw.p1":"Time for one full swing = 2π × √({mm} ÷ {k}) = <b>{T} s</b> (2π = 6.28; √ means square root).","sw.p2":"So it bobs <b>{f} times a second</b> ({f} Hz, hertz). How far it swings does not change this time.","sw.eCar":"Shock absorbers stop the bobbing after a bounce or two.","sw.eBouncer":"Always follow the bouncer's weight limit.","sw.eGuitar":"A real string is not one mass, but a tighter or lighter string gives a higher note in the same way.","sw.eScale":"At rest the pan sinks {sag} m.","sw.tryP":"Try it: make the mass 4 times bigger and watch the period double.",
  "name":"Simple Harmonic Motion: Mass on a Spring",
  "fsub":"a mass on a spring bobs with period T = 2π√(m/k), whatever the amplitude",
  "idea":"Pull a mass on a spring and let go: it bobs up and down in a steady rhythm. More mass makes it slower; a stiffer spring makes it faster.",
  "p.m":"mass m","p.k":"spring constant k","p.A":"amplitude A",
  "ex.car":"🚗 Car suspension bounce","ex.bouncer":"👶 Baby bouncer","ex.guitar":"🎸 Guitar string (model)","ex.scale":"⚖️ Weighing-scale spring",
  "v.T":"period T","v.f":"frequency f","v.v":"top speed (middle)","v.a":"top acceleration (ends)","v.E":"energy ½kA²","v.sag":"sag at rest mg ÷ k",
  "t1":"T = 2π√(m ÷ k) = 2π√({m} ÷ {k}) = {T} s, so it bobs {f} times a second ({f} Hz).",
  "t2":"Four times the mass doubles the period to {T4} s; a spring four times stiffer halves it to {Th} s. The amplitude ({A} m) does not change T.",
  "t3":"Ask: where is the mass fastest, and where is its acceleration largest? (Fastest in the middle, {v} m/s; largest acceleration at the ends, {a} m/s².)",
  "t4.car":"Car springs bounce about 1–2 times a second ({f} Hz here), which feels comfortable. Shock absorbers stop the bobbing after a cycle or two.",
  "t4.bouncer":"A baby bouncer bobs about once a second ({f} Hz here). A heavier child bobs more slowly. Always follow the bouncer's weight limit.",
  "t4.guitar":"A real string is not one mass on a spring, but it vibrates the same way: a tighter (stiffer) or lighter string gives a higher note. Here f = {f} Hz.",
  "t4.scale":"The pan sinks {sag} m and wobbles {f} times a second before it settles. Friction (damping) stops the wobble so you can read the scale.",
  "q1":"On the board: a {m} kg mass bobs on a spring with k = {k} N/m. Find the period and the frequency.",
  "q2":"A {m} kg mass hangs on a spring with k = {k} N/m and is set bobbing. What is its period?",
  "q3":"A mass on a spring has a period of {T} s. What is the period if the mass is made {f} times larger?",
  "s3":"T ∝ √m, so the period grows by √(mass factor)",
  "q4":"A {m} kg mass on a spring makes {n} full oscillations in {t} s. Find the spring constant.",
  "und.f":"frequency {f} Hz → k = m(2πf)² = {k} N/m","und.T":"period {T} s → k = 4π²m ÷ T² = {k} N/m",
  "c.eq":"rest position","c.disp":"displacement","c.time":"time →","c.slow":"slowed down ×{x}","c.model":"model: mass on a spring",
  "p.vw":"view","p.z":"damping ratio ζ","ex.bike":"🏍️ Motorbike shock absorber","v.x":"largest displacement A","v.F":"largest force kA","v.dec":"amplitude left after one swing","v.Q":"forced amplitude at resonance","k1":"x = A sin ωt, v = Aω cos ωt and a = −ω²x, with ω = √(k ÷ m) = {w} s⁻¹.","k2":"At the ends (x = ±A) the mass stops (v = 0) and a is largest, {a} m/s², pointing back to the middle; at the middle x = 0 and a = 0, while v is largest, {v} m/s.","k3":"Ask: where on its path does the mass feel the biggest force? (At the ends, where F = −kx is largest; in the middle there is no force at all.)","t5":"Force law: F = −kx. At x = A = {A} m the spring pulls back with {F} N. A restoring force that grows in step with the displacement is exactly what makes simple harmonic motion.","t6":"Energy: the total E = ½kA² = {E} J stays the same. At x = A/2 the spring holds ¼E and the mass moves with KE = ¾E = {K} J; in the middle it is all kinetic.","d1":"Damped: friction (here ζ = {z}) takes energy away each swing, so only {p} % of the amplitude is left after one swing, and the motion dies away.","d2":"Free oscillation happens at the natural frequency f₀ = {f} Hz. A forced oscillation follows the driving push; when the drive matches f₀ the amplitude peaks (resonance), here {Q} times the static stretch.","d3":"Ask: why do soldiers break step when they march across a bridge? (Their steps could drive the bridge at its natural frequency and make it swing dangerously.)","d4":"In real life free oscillations fade: a plucked string goes quiet, a swing stops. A regular push (forced oscillation) keeps them going.","t4.bike":"A shock absorber is a spring with an oil damper: the spring takes the bump, and the damper stops the bike bouncing on and on.","q5":"A {m} kg mass on a spring of k = {k} N/m oscillates with amplitude {A} cm. Find the force and acceleration at x = A and the speed at the middle.","q6":"A spring of k = {k} N/m oscillates with amplitude {A} m. Find its total energy, and the kinetic energy when x = A/2.","q7":"A damped pendulum keeps losing {p} % of its amplitude each swing. It starts at {A} cm. What is its amplitude after 3 swings?","s7":"Each swing the amplitude is multiplied by {f}.","und.d":"view: damped and forced","und.xva":"view: x, v and a"
 },
 es:{
   "sw.car":"Una esquina de un coche, {m}, se apoya en un resorte. El resorte tiene una rigidez de {k} N/m (newtons por metro: con qué fuerza empuja de vuelta por cada metro que se aprieta). Oscila {A} hacia cada lado.","sw.bouncer":"Un bebé de {m} se sienta en una hamaca colgada de un resorte. El resorte tiene una rigidez de {k} N/m (newtons por metro: con qué fuerza empuja de vuelta por cada metro que se aprieta). Oscila {A} hacia cada lado.","sw.guitar":"Una cuerda de guitarra se comporta como una masa de {m} en un resorte. El resorte tiene una rigidez de {k} N/m (newtons por metro: con qué fuerza empuja de vuelta por cada metro que se aprieta). Oscila {A} hacia cada lado.","sw.scale":"Una carga de {m} está sobre el resorte de una báscula. El resorte tiene una rigidez de {k} N/m (newtons por metro: con qué fuerza empuja de vuelta por cada metro que se aprieta). Oscila {A} hacia cada lado.","sw.bike":"Un extremo de una moto, {m}, se apoya en el resorte de un amortiguador. El resorte tiene una rigidez de {k} N/m (newtons por metro: con qué fuerza empuja de vuelta por cada metro que se aprieta). Oscila {A} hacia cada lado.","sw.gen":"Una masa de {m} cuelga de un resorte. El resorte tiene una rigidez de {k} N/m (newtons por metro: con qué fuerza empuja de vuelta por cada metro que se aprieta). Oscila {A} hacia cada lado.","sw.idea":"Un resorte tira con más fuerza cuanto más se estira, así que la masa oscila de un lado a otro alrededor de su posición de reposo: <b>movimiento armónico simple</b>. Una masa más pesada oscila más despacio; un resorte más rígido, más rápido.","sw.v1":"Su ritmo de oscilación ω = √({k} ÷ {mm}) = {w} (radianes por segundo; √ significa raíz cuadrada). Va más rápido al pasar por el centro: {Am} m × {w} {eq} <b>{vmax} m/s</b>.","sw.v2":"Acelera y frena con más fuerza en los extremos: <b>{amax} m/s²</b>, donde el resorte tira con {k} × {Am} = {F} N (newtons).","sw.tryV":"Pruébalo: duplica la amplitud y mira cómo la velocidad máxima y la aceleración máxima se duplican.","sw.d1":"Sube y baja {f} veces por segundo ({f} Hz, hercios). Su amortiguamiento es {z}: 0 = sigue rebotando, 1 = se calma sin un solo rebote.","sw.d2":"Tras una oscilación solo queda el <b>{dec}%</b> de la oscilación.","sw.res":"Si los baches lo sacuden a exactamente {f} Hz (<b>resonancia</b>), la oscilación se hace {Q} veces más grande.","sw.noRes":"Ni siquiera sacudirlo a sus propios {f} Hz hace crecer la oscilación: el amortiguamiento es demasiado fuerte.","sw.tryD":"Pruébalo: baja la razón de amortiguamiento ζ y mira cómo crece el número rosa \"×\" en la curva de resonancia.","sw.p1":"Tiempo de una oscilación completa = 2π × √({mm} ÷ {k}) = <b>{T} s</b> (2π = 6.28; √ significa raíz cuadrada).","sw.p2":"Así que sube y baja <b>{f} veces por segundo</b> ({f} Hz, hercios). Lo lejos que oscile no cambia este tiempo.","sw.eCar":"Los amortiguadores detienen el balanceo tras uno o dos rebotes.","sw.eBouncer":"Respeta siempre el peso máximo de la hamaca.","sw.eGuitar":"Una cuerda real no es una sola masa, pero una cuerda más tensa o más ligera da una nota más aguda de la misma manera.","sw.eScale":"En reposo el plato baja {sag} m.","sw.tryP":"Pruébalo: haz la masa 4 veces mayor y mira cómo el periodo se duplica.",
  "name":"Movimiento armónico simple: masa en un resorte",
  "fsub":"una masa en un resorte oscila con periodo T = 2π√(m/k), sea cual sea la amplitud",
  "idea":"Tira de una masa colgada de un resorte y suéltala: sube y baja con un ritmo fijo. Más masa la hace más lenta; un resorte más rígido, más rápida.",
  "p.m":"masa m","p.k":"constante elástica k","p.A":"amplitud A",
  "ex.car":"🚗 Rebote de la suspensión del coche","ex.bouncer":"👶 Saltador de bebé","ex.guitar":"🎸 Cuerda de guitarra (modelo)","ex.scale":"⚖️ Resorte de una báscula",
  "v.T":"periodo T","v.f":"frecuencia f","v.v":"rapidez máxima (centro)","v.a":"aceleración máxima (extremos)","v.E":"energía ½kA²","v.sag":"hundimiento en reposo mg ÷ k",
  "t1":"T = 2π√(m ÷ k) = 2π√({m} ÷ {k}) = {T} s, así que oscila {f} veces por segundo ({f} Hz).",
  "t2":"Con cuatro veces la masa el periodo se duplica a {T4} s; con un resorte cuatro veces más rígido se reduce a la mitad, {Th} s. La amplitud ({A} m) no cambia T.",
  "t3":"Pregunta: ¿dónde va más rápida la masa y dónde es mayor su aceleración? (Más rápida en el centro, {v} m/s; mayor aceleración en los extremos, {a} m/s².)",
  "t4.car":"Los resortes del coche rebotan 1 o 2 veces por segundo ({f} Hz aquí), algo cómodo. Los amortiguadores frenan el rebote tras uno o dos ciclos.",
  "t4.bouncer":"Un saltador de bebé sube y baja una vez por segundo más o menos ({f} Hz aquí). Un niño más pesado oscila más despacio. Respeta siempre el peso máximo.",
  "t4.guitar":"Una cuerda real no es una sola masa en un resorte, pero vibra igual: una cuerda más tensa (rígida) o más ligera da una nota más aguda. Aquí f = {f} Hz.",
  "t4.scale":"El platillo baja {sag} m y oscila {f} veces por segundo antes de quedarse quieto. El rozamiento (amortiguamiento) frena la oscilación para poder leer la báscula.",
  "q1":"En la pizarra: una masa de {m} kg oscila en un resorte con k = {k} N/m. Halla el periodo y la frecuencia.",
  "q2":"Una masa de {m} kg cuelga de un resorte con k = {k} N/m y se pone a oscilar. ¿Cuál es su periodo?",
  "q3":"Una masa en un resorte tiene un periodo de {T} s. ¿Cuál será el periodo si la masa se hace {f} veces mayor?",
  "s3":"T ∝ √m, así que el periodo crece en √(factor de la masa)",
  "q4":"Una masa de {m} kg en un resorte hace {n} oscilaciones completas en {t} s. Halla la constante elástica.",
  "und.f":"frecuencia {f} Hz → k = m(2πf)² = {k} N/m","und.T":"periodo {T} s → k = 4π²m ÷ T² = {k} N/m",
  "c.eq":"posición de reposo","c.disp":"desplazamiento","c.time":"tiempo →","c.slow":"a cámara lenta ×{x}","c.model":"modelo: masa en un resorte",
  "p.vw":"vista","p.z":"razón de amortiguamiento ζ","ex.bike":"🏍️ Amortiguador de moto","v.x":"desplazamiento máximo A","v.F":"fuerza máxima kA","v.dec":"amplitud que queda tras una oscilación","v.Q":"amplitud forzada en resonancia","k1":"x = A sen ωt, v = Aω cos ωt y a = −ω²x, con ω = √(k ÷ m) = {w} s⁻¹.","k2":"En los extremos (x = ±A) la masa se detiene (v = 0) y a es máxima, {a} m/s², apuntando al centro; en el centro x = 0 y a = 0, mientras v es máxima, {v} m/s.","k3":"Pregunta: ¿en qué punto de su recorrido siente la masa la mayor fuerza? (En los extremos, donde F = −kx es mayor; en el centro no hay fuerza.)","t5":"Ley de fuerza: F = −kx. En x = A = {A} m el resorte tira hacia atrás con {F} N. Una fuerza recuperadora que crece al mismo ritmo que el desplazamiento es justo lo que produce el movimiento armónico simple.","t6":"Energía: el total E = ½kA² = {E} J no cambia. En x = A/2 el resorte guarda ¼E y la masa se mueve con EC = ¾E = {K} J; en el centro es toda cinética.","d1":"Amortiguado: el rozamiento (aquí ζ = {z}) quita energía en cada oscilación, así que solo queda el {p} % de la amplitud tras una oscilación, y el movimiento se apaga.","d2":"La oscilación libre ocurre a la frecuencia natural f₀ = {f} Hz. Una oscilación forzada sigue al empuje; cuando el empuje coincide con f₀ la amplitud es máxima (resonancia), aquí {Q} veces el estiramiento estático.","d3":"Pregunta: ¿por qué los soldados rompen el paso al cruzar un puente? (Sus pasos podrían impulsar el puente a su frecuencia natural y hacerlo oscilar peligrosamente.)","d4":"En la vida real las oscilaciones libres se apagan: una cuerda pulsada se calla, un columpio se para. Un empujón regular (oscilación forzada) las mantiene.","t4.bike":"Un amortiguador es un resorte con un amortiguador de aceite: el resorte absorbe el bache y el aceite evita que la moto rebote una y otra vez.","q5":"Una masa de {m} kg en un resorte de k = {k} N/m oscila con amplitud {A} cm. Halla la fuerza y la aceleración en x = A y la rapidez en el centro.","q6":"Un resorte de k = {k} N/m oscila con amplitud {A} m. Halla su energía total y la energía cinética cuando x = A/2.","q7":"Un péndulo amortiguado pierde el {p} % de su amplitud en cada oscilación. Empieza con {A} cm. ¿Cuál es su amplitud tras 3 oscilaciones?","s7":"En cada oscilación la amplitud se multiplica por {f}.","und.d":"vista: amortiguado y forzado","und.xva":"vista: x, v y a"
 },
 hi:{
   "sw.car":"कार का एक कोना, {m}, एक स्प्रिंग पर टिका है। स्प्रिंग की कठोरता {k} N/m है (न्यूटन प्रति मीटर: हर मीटर दबाने पर वह कितनी ज़ोर से वापस धकेलती है)। यह हर ओर {A} झूलता है।","sw.bouncer":"{m} का एक शिशु स्प्रिंग से लटके झूले में बैठा है। स्प्रिंग की कठोरता {k} N/m है (न्यूटन प्रति मीटर: हर मीटर दबाने पर वह कितनी ज़ोर से वापस धकेलती है)। यह हर ओर {A} झूलता है।","sw.guitar":"गिटार का तार स्प्रिंग पर {m} द्रव्यमान जैसा व्यवहार करता है। स्प्रिंग की कठोरता {k} N/m है (न्यूटन प्रति मीटर: हर मीटर दबाने पर वह कितनी ज़ोर से वापस धकेलती है)। यह हर ओर {A} झूलता है।","sw.scale":"{m} का भार तराज़ू की स्प्रिंग पर रखा है। स्प्रिंग की कठोरता {k} N/m है (न्यूटन प्रति मीटर: हर मीटर दबाने पर वह कितनी ज़ोर से वापस धकेलती है)। यह हर ओर {A} झूलता है।","sw.bike":"मोटरसाइकिल का एक सिरा, {m}, शॉक-एब्ज़ॉर्बर स्प्रिंग पर टिका है। स्प्रिंग की कठोरता {k} N/m है (न्यूटन प्रति मीटर: हर मीटर दबाने पर वह कितनी ज़ोर से वापस धकेलती है)। यह हर ओर {A} झूलता है।","sw.gen":"{m} का द्रव्यमान एक स्प्रिंग से लटका है। स्प्रिंग की कठोरता {k} N/m है (न्यूटन प्रति मीटर: हर मीटर दबाने पर वह कितनी ज़ोर से वापस धकेलती है)। यह हर ओर {A} झूलता है।","sw.idea":"स्प्रिंग जितनी ज़्यादा खिंचती है उतनी ज़ोर से वापस खींचती है, इसलिए द्रव्यमान अपनी विराम स्थिति के आसपास आगे-पीछे झूलता है: <b>सरल आवर्त गति</b>। भारी द्रव्यमान धीरे झूलता है; कठोर स्प्रिंग तेज़ झूलती है।","sw.v1":"इसकी झूलने की दर ω = √({k} ÷ {mm}) = {w} (रेडियन प्रति सेकंड; √ का मतलब वर्गमूल)। बीच से गुज़रते समय यह सबसे तेज़ है: {Am} m × {w} {eq} <b>{vmax} m/s</b>।","sw.v2":"सिरों पर यह सबसे ज़ोर से तेज़ और धीमा होता है: <b>{amax} m/s²</b>, जहाँ स्प्रिंग {k} × {Am} = {F} N (न्यूटन) से खींचती है।","sw.tryV":"करके देखो: आयाम दोगुना करो और सबसे बड़ी चाल और सबसे बड़ा त्वरण दोनों दोगुने होते देखो।","sw.d1":"यह एक सेकंड में {f} बार ऊपर-नीचे होता है ({f} Hz, हर्ट्ज़)। इसका अवमंदन {z} है: 0 = उछलता रहता है, 1 = बिना एक भी उछाल के थम जाता है।","sw.d2":"एक झूले के बाद झूले का केवल <b>{dec}%</b> बचता है।","sw.res":"अगर झटके इसे ठीक {f} Hz पर हिलाएँ (<b>अनुनाद</b>), तो झूला {Q} गुना बड़ा हो जाता है।","sw.noRes":"इसे अपनी ही {f} Hz पर हिलाने पर भी झूला नहीं बढ़ता: अवमंदन बहुत तेज़ है।","sw.tryD":"करके देखो: अवमंदन अनुपात ζ घटाओ और अनुनाद वक्र पर गुलाबी \"×\" संख्या बढ़ती देखो।","sw.p1":"एक पूरे झूले का समय = 2π × √({mm} ÷ {k}) = <b>{T} s</b> (2π = 6.28; √ का मतलब वर्गमूल)।","sw.p2":"तो यह <b>एक सेकंड में {f} बार</b> ऊपर-नीचे होता है ({f} Hz, हर्ट्ज़)। कितनी दूर झूलता है, इससे यह समय नहीं बदलता।","sw.eCar":"शॉक एब्ज़ॉर्बर एक-दो उछाल के बाद ऊपर-नीचे होना रोक देते हैं।","sw.eBouncer":"झूले की वज़न सीमा का हमेशा पालन करो।","sw.eGuitar":"असली तार एक द्रव्यमान नहीं है, पर ज़्यादा कसा या हल्का तार इसी तरह ऊँचा सुर देता है।","sw.eScale":"विराम में पलड़ा {sag} m नीचे धँसता है।","sw.tryP":"करके देखो: द्रव्यमान 4 गुना करो और आवर्तकाल दोगुना होता देखो।",
  "name":"सरल आवर्त गति: स्प्रिंग पर द्रव्यमान",
  "fsub":"स्प्रिंग पर लटका द्रव्यमान आवर्तकाल T = 2π√(m/k) से दोलन करता है, आयाम चाहे जो हो",
  "idea":"स्प्रिंग पर लटके द्रव्यमान को खींचकर छोड़ें: वह एक समान लय में ऊपर-नीचे होता है। अधिक द्रव्यमान से धीमा, कड़े स्प्रिंग से तेज़।",
  "p.m":"द्रव्यमान m","p.k":"स्प्रिंग नियतांक k","p.A":"आयाम A",
  "ex.car":"🚗 कार के सस्पेंशन का उछलना","ex.bouncer":"👶 बच्चे का बाउंसर","ex.guitar":"🎸 गिटार का तार (मॉडल)","ex.scale":"⚖️ तराज़ू का स्प्रिंग",
  "v.T":"आवर्तकाल T","v.f":"आवृत्ति f","v.v":"अधिकतम चाल (बीच में)","v.a":"अधिकतम त्वरण (सिरों पर)","v.E":"ऊर्जा ½kA²","v.sag":"विराम में झुकाव mg ÷ k",
  "t1":"T = 2π√(m ÷ k) = 2π√({m} ÷ {k}) = {T} s, यानी यह एक सेकंड में {f} बार दोलन करता है ({f} Hz)।",
  "t2":"चार गुना द्रव्यमान से आवर्तकाल दोगुना होकर {T4} s हो जाता है; चार गुना कड़े स्प्रिंग से आधा होकर {Th} s. आयाम ({A} m) से T नहीं बदलता।",
  "t3":"पूछिए: द्रव्यमान सबसे तेज़ कहाँ चलता है और त्वरण सबसे अधिक कहाँ होता है? (बीच में सबसे तेज़, {v} m/s; सिरों पर सबसे अधिक त्वरण, {a} m/s²।)",
  "t4.car":"कार के स्प्रिंग एक सेकंड में लगभग 1–2 बार उछलते हैं (यहाँ {f} Hz), जो आरामदायक लगता है। शॉक एब्ज़ॉर्बर एक-दो चक्र में उछलना रोक देते हैं।",
  "t4.bouncer":"बच्चे का बाउंसर लगभग एक सेकंड में एक बार ऊपर-नीचे होता है (यहाँ {f} Hz)। भारी बच्चा धीरे दोलन करता है। बाउंसर की भार-सीमा का हमेशा ध्यान रखें।",
  "t4.guitar":"असली तार एक स्प्रिंग पर एक द्रव्यमान नहीं है, पर वैसे ही कंपन करता है: ज़्यादा तना (कड़ा) या हल्का तार ऊँचा सुर देता है। यहाँ f = {f} Hz.",
  "t4.scale":"पलड़ा {sag} m नीचे जाता है और रुकने से पहले एक सेकंड में {f} बार डोलता है। घर्षण (अवमंदन) डोलना रोकता है ताकि तराज़ू पढ़ा जा सके।",
  "q1":"बोर्ड पर: k = {k} N/m वाले स्प्रिंग पर {m} kg का द्रव्यमान दोलन करता है। आवर्तकाल और आवृत्ति ज्ञात करें।",
  "q2":"{m} kg का द्रव्यमान k = {k} N/m वाले स्प्रिंग से लटकाकर दोलन कराया गया। उसका आवर्तकाल क्या है?",
  "q3":"स्प्रिंग पर लटके द्रव्यमान का आवर्तकाल {T} s है। द्रव्यमान {f} गुना करने पर आवर्तकाल क्या होगा?",
  "s3":"T ∝ √m, इसलिए आवर्तकाल √(द्रव्यमान का गुणक) गुना बढ़ता है",
  "q4":"स्प्रिंग पर {m} kg का द्रव्यमान {t} s में {n} पूरे दोलन करता है। स्प्रिंग नियतांक ज्ञात करें।",
  "und.f":"आवृत्ति {f} Hz → k = m(2πf)² = {k} N/m","und.T":"आवर्तकाल {T} s → k = 4π²m ÷ T² = {k} N/m",
  "c.eq":"विराम स्थिति","c.disp":"विस्थापन","c.time":"समय →","c.slow":"धीमा किया ×{x}","c.model":"मॉडल: स्प्रिंग पर द्रव्यमान",
  "p.vw":"दृश्य","p.z":"अवमंदन अनुपात ζ","ex.bike":"🏍️ मोटरसाइकिल का शॉक एब्ज़ॉर्बर","v.x":"अधिकतम विस्थापन A","v.F":"अधिकतम बल kA","v.dec":"एक दोलन के बाद बचा आयाम","v.Q":"अनुनाद पर प्रणोदित आयाम","k1":"x = A sin ωt, v = Aω cos ωt और a = −ω²x, जहाँ ω = √(k ÷ m) = {w} s⁻¹।","k2":"सिरों पर (x = ±A) द्रव्यमान रुक जाता है (v = 0) और a अधिकतम, {a} m/s², बीच की ओर होता है; बीच में x = 0 और a = 0, जबकि v अधिकतम, {v} m/s।","k3":"पूछिए: पथ के किस बिंदु पर द्रव्यमान पर सबसे बड़ा बल लगता है? (सिरों पर, जहाँ F = −kx अधिकतम है; बीच में कोई बल नहीं।)","t5":"बल नियम: F = −kx। x = A = {A} m पर स्प्रिंग {F} N से पीछे खींचती है। विस्थापन के अनुपात में बढ़ने वाला प्रत्यानयन बल ही सरल आवर्त गति बनाता है।","t6":"ऊर्जा: कुल E = ½kA² = {E} J नहीं बदलती। x = A/2 पर स्प्रिंग में ¼E रहती है और द्रव्यमान की गतिज ऊर्जा = ¾E = {K} J; बीच में सारी ऊर्जा गतिज होती है।","d1":"अवमंदित: घर्षण (यहाँ ζ = {z}) हर दोलन में ऊर्जा ले जाता है, इसलिए एक दोलन के बाद आयाम का केवल {p} % बचता है, और गति थम जाती है।","d2":"मुक्त दोलन प्राकृतिक आवृत्ति f₀ = {f} Hz पर होते हैं। प्रणोदित दोलन चालक बल के साथ चलते हैं; जब चालक की आवृत्ति f₀ के बराबर हो तो आयाम शिखर पर होता है (अनुनाद), यहाँ स्थैतिक खिंचाव का {Q} गुना।","d3":"पूछिए: पुल पार करते समय सैनिक कदम-ताल क्यों तोड़ देते हैं? (उनके कदम पुल को उसकी प्राकृतिक आवृत्ति पर हिला सकते हैं और खतरनाक दोलन पैदा कर सकते हैं।)","d4":"वास्तविक जीवन में मुक्त दोलन थम जाते हैं: छेड़ा गया तार शांत हो जाता है, झूला रुक जाता है। नियमित धक्का (प्रणोदित दोलन) उन्हें चलता रखता है।","t4.bike":"शॉक एब्ज़ॉर्बर तेल वाले अवमंदक के साथ एक स्प्रिंग है: स्प्रिंग झटका लेती है, और अवमंदक बाइक को बार-बार उछलने से रोकता है।","q5":"k = {k} N/m वाली स्प्रिंग पर {m} kg का द्रव्यमान {A} cm आयाम से दोलन करता है। x = A पर बल और त्वरण, तथा बीच में चाल ज्ञात कीजिए।","q6":"k = {k} N/m की स्प्रिंग {A} m आयाम से दोलन करती है। कुल ऊर्जा, और x = A/2 पर गतिज ऊर्जा ज्ञात कीजिए।","q7":"एक अवमंदित लोलक हर दोलन में अपने आयाम का {p} % खोता है। वह {A} cm से शुरू होता है। 3 दोलनों के बाद आयाम क्या होगा?","s7":"हर दोलन में आयाम {f} से गुणा होता है।","und.d":"दृश्य: अवमंदित और प्रणोदित","und.xva":"दृश्य: x, v और a"
 },
 te:{
   "sw.car":"కారు ఒక మూల, {m}, ఒక స్ప్రింగ్‌పై ఆని ఉంది. స్ప్రింగ్ దృఢత్వం {k} N/m (మీటరుకు న్యూటన్లు: ప్రతి మీటరు నొక్కితే అది ఎంత గట్టిగా వెనక్కి నెడుతుందో). అది ప్రతి వైపు {A} ఊగుతుంది.","sw.bouncer":"{m} బరువున్న పసిపాప స్ప్రింగ్‌కు వేలాడే ఊయలలో కూర్చుంది. స్ప్రింగ్ దృఢత్వం {k} N/m (మీటరుకు న్యూటన్లు: ప్రతి మీటరు నొక్కితే అది ఎంత గట్టిగా వెనక్కి నెడుతుందో). అది ప్రతి వైపు {A} ఊగుతుంది.","sw.guitar":"గిటార్ తీగ స్ప్రింగ్‌కు ఉన్న {m} ద్రవ్యరాశి లాగా ప్రవర్తిస్తుంది. స్ప్రింగ్ దృఢత్వం {k} N/m (మీటరుకు న్యూటన్లు: ప్రతి మీటరు నొక్కితే అది ఎంత గట్టిగా వెనక్కి నెడుతుందో). అది ప్రతి వైపు {A} ఊగుతుంది.","sw.scale":"{m} బరువు త్రాసు స్ప్రింగ్‌పై ఉంది. స్ప్రింగ్ దృఢత్వం {k} N/m (మీటరుకు న్యూటన్లు: ప్రతి మీటరు నొక్కితే అది ఎంత గట్టిగా వెనక్కి నెడుతుందో). అది ప్రతి వైపు {A} ఊగుతుంది.","sw.bike":"మోటార్‌బైక్ ఒక చివర, {m}, షాక్ అబ్జార్బర్ స్ప్రింగ్‌పై ఆని ఉంది. స్ప్రింగ్ దృఢత్వం {k} N/m (మీటరుకు న్యూటన్లు: ప్రతి మీటరు నొక్కితే అది ఎంత గట్టిగా వెనక్కి నెడుతుందో). అది ప్రతి వైపు {A} ఊగుతుంది.","sw.gen":"{m} ద్రవ్యరాశి ఒక స్ప్రింగ్‌కు వేలాడుతుంది. స్ప్రింగ్ దృఢత్వం {k} N/m (మీటరుకు న్యూటన్లు: ప్రతి మీటరు నొక్కితే అది ఎంత గట్టిగా వెనక్కి నెడుతుందో). అది ప్రతి వైపు {A} ఊగుతుంది.","sw.idea":"స్ప్రింగ్ ఎంత సాగితే అంత గట్టిగా వెనక్కి లాగుతుంది, కాబట్టి ద్రవ్యరాశి తన విరామ స్థానం చుట్టూ అటూ ఇటూ ఊగుతుంది: <b>సరళ హరాత్మక చలనం</b>. బరువైన ద్రవ్యరాశి నెమ్మదిగా ఊగుతుంది; గట్టి స్ప్రింగ్ వేగంగా ఊగుతుంది.","sw.v1":"దాని ఊగే రేటు ω = √({k} ÷ {mm}) = {w} (సెకనుకు రేడియన్లు; √ అంటే వర్గమూలం). మధ్య గుండా వెళ్లేటప్పుడు అది అత్యంత వేగం: {Am} m × {w} {eq} <b>{vmax} m/s</b>.","sw.v2":"చివరల వద్ద అది అత్యంత గట్టిగా వేగం పెంచుకుంటుంది, తగ్గించుకుంటుంది: <b>{amax} m/s²</b>, అక్కడ స్ప్రింగ్ {k} × {Am} = {F} N (న్యూటన్లు) తో లాగుతుంది.","sw.tryV":"ప్రయత్నించు: కంపన పరిమితిని రెట్టింపు చేయి, గరిష్ఠ వేగం, గరిష్ఠ త్వరణం రెండూ రెట్టింపు కావడం చూడు.","sw.d1":"అది సెకనుకు {f} సార్లు పైకీ కిందికీ ఊగుతుంది ({f} Hz, హెర్ట్జ్). దాని అవరుద్ధం {z}: 0 = ఎగురుతూనే ఉంటుంది, 1 = ఒక్క ఎగురు లేకుండా స్థిరపడుతుంది.","sw.d2":"ఒక ఊపు తర్వాత ఊపులో <b>{dec}%</b> మాత్రమే మిగులుతుంది.","sw.res":"గుంతలు దాన్ని సరిగ్గా {f} Hz వద్ద కదిలిస్తే (<b>అనునాదం</b>), ఊపు {Q} రెట్లు పెద్దదవుతుంది.","sw.noRes":"దాని సొంత {f} Hz వద్ద కదిలించినా ఊపు పెరగదు: అవరుద్ధం చాలా బలంగా ఉంది.","sw.tryD":"ప్రయత్నించు: అవరుద్ధ నిష్పత్తి ζ తగ్గించు, అనునాద వక్రంపై గులాబీ \"×\" సంఖ్య పెరగడం చూడు.","sw.p1":"ఒక పూర్తి ఊపుకు సమయం = 2π × √({mm} ÷ {k}) = <b>{T} s</b> (2π = 6.28; √ అంటే వర్గమూలం).","sw.p2":"కాబట్టి అది <b>సెకనుకు {f} సార్లు</b> ఊగుతుంది ({f} Hz, హెర్ట్జ్). ఎంత దూరం ఊగుతుందనేది ఈ సమయాన్ని మార్చదు.","sw.eCar":"షాక్ అబ్జార్బర్లు ఒకటి రెండు ఎగురుల తర్వాత ఊగడాన్ని ఆపుతాయి.","sw.eBouncer":"ఊయల బరువు పరిమితిని ఎప్పుడూ పాటించు.","sw.eGuitar":"నిజమైన తీగ ఒకే ద్రవ్యరాశి కాదు, కానీ బిగువైన లేదా తేలికైన తీగ ఇదే విధంగా ఎక్కువ స్వరం ఇస్తుంది.","sw.eScale":"విరామంలో పళ్లెం {sag} m కిందికి దిగుతుంది.","sw.tryP":"ప్రయత్నించు: ద్రవ్యరాశిని 4 రెట్లు చేయి, ఆవర్తన కాలం రెట్టింపు కావడం చూడు.",
  "name":"సరళ హరాత్మక చలనం: స్ప్రింగ్‌కు ద్రవ్యరాశి",
  "fsub":"స్ప్రింగ్‌కు వేలాడే ద్రవ్యరాశి ఆవర్తన కాలం T = 2π√(m/k) తో డోలనం చేస్తుంది, కంపన పరిమితి ఎంతైనా",
  "idea":"స్ప్రింగ్‌కు వేలాడే ద్రవ్యరాశిని లాగి వదిలితే అది ఒకే లయలో పైకీ కిందకీ ఊగుతుంది. ద్రవ్యరాశి ఎక్కువైతే నెమ్మదిగా, గట్టి స్ప్రింగ్ అయితే వేగంగా.",
  "p.m":"ద్రవ్యరాశి m","p.k":"స్ప్రింగ్ స్థిరాంకం k","p.A":"కంపన పరిమితి A",
  "ex.car":"🚗 కారు సస్పెన్షన్ ఎగరడం","ex.bouncer":"👶 పసిపాప బౌన్సర్","ex.guitar":"🎸 గిటార్ తీగ (నమూనా)","ex.scale":"⚖️ తూనిక యంత్రం స్ప్రింగ్",
  "v.T":"ఆవర్తన కాలం T","v.f":"పౌనఃపున్యం f","v.v":"గరిష్ఠ వడి (మధ్యలో)","v.a":"గరిష్ఠ త్వరణం (చివర్లలో)","v.E":"శక్తి ½kA²","v.sag":"నిశ్చల స్థితిలో కుంగడం mg ÷ k",
  "t1":"T = 2π√(m ÷ k) = 2π√({m} ÷ {k}) = {T} s, అంటే సెకనుకు {f} సార్లు ఊగుతుంది ({f} Hz).",
  "t2":"ద్రవ్యరాశి నాలుగు రెట్లైతే ఆవర్తన కాలం రెట్టింపై {T4} s; స్ప్రింగ్ నాలుగు రెట్లు గట్టిదైతే సగమై {Th} s. కంపన పరిమితి ({A} m) T ని మార్చదు.",
  "t3":"అడగండి: ద్రవ్యరాశి ఎక్కడ అత్యంత వేగంగా కదులుతుంది, త్వరణం ఎక్కడ గరిష్ఠం? (మధ్యలో అత్యంత వేగం, {v} m/s; చివర్లలో గరిష్ఠ త్వరణం, {a} m/s².)",
  "t4.car":"కారు స్ప్రింగులు సెకనుకు సుమారు 1–2 సార్లు ఎగురుతాయి (ఇక్కడ {f} Hz), ఇది సౌకర్యంగా ఉంటుంది. షాక్ అబ్జార్బర్లు ఒకటి రెండు చక్రాల్లో ఊగడం ఆపుతాయి.",
  "t4.bouncer":"పసిపాప బౌన్సర్ సుమారు సెకనుకు ఒకసారి ఊగుతుంది (ఇక్కడ {f} Hz). బరువైన పిల్లలు నెమ్మదిగా ఊగుతారు. బౌన్సర్ బరువు పరిమితిని ఎప్పుడూ పాటించండి.",
  "t4.guitar":"నిజమైన తీగ ఒక స్ప్రింగ్‌కు ఒక ద్రవ్యరాశి కాదు, కానీ అలాగే కంపిస్తుంది: బిగువైన (గట్టి) లేదా తేలికైన తీగ ఎక్కువ స్వరం ఇస్తుంది. ఇక్కడ f = {f} Hz.",
  "t4.scale":"పళ్ళెం {sag} m కిందకు దిగి, స్థిరపడే ముందు సెకనుకు {f} సార్లు ఊగుతుంది. ఘర్షణ (అవమందనం) ఊగడాన్ని ఆపి తూకం చదవనిస్తుంది.",
  "q1":"బోర్డుపై: k = {k} N/m ఉన్న స్ప్రింగ్‌పై {m} kg ద్రవ్యరాశి ఊగుతుంది. ఆవర్తన కాలం, పౌనఃపున్యం కనుగొనండి.",
  "q2":"{m} kg ద్రవ్యరాశిని k = {k} N/m స్ప్రింగ్‌కు వేలాడదీసి ఊపారు. దాని ఆవర్తన కాలం ఎంత?",
  "q3":"స్ప్రింగ్‌కు వేలాడే ద్రవ్యరాశి ఆవర్తన కాలం {T} s. ద్రవ్యరాశిని {f} రెట్లు చేస్తే ఆవర్తన కాలం ఎంత?",
  "s3":"T ∝ √m, కాబట్టి ఆవర్తన కాలం √(ద్రవ్యరాశి గుణకం) రెట్లు పెరుగుతుంది",
  "q4":"స్ప్రింగ్‌పై {m} kg ద్రవ్యరాశి {t} s లో {n} పూర్తి డోలనాలు చేస్తుంది. స్ప్రింగ్ స్థిరాంకం కనుగొనండి.",
  "und.f":"పౌనఃపున్యం {f} Hz → k = m(2πf)² = {k} N/m","und.T":"ఆవర్తన కాలం {T} s → k = 4π²m ÷ T² = {k} N/m",
  "c.eq":"నిశ్చల స్థానం","c.disp":"స్థానభ్రంశం","c.time":"కాలం →","c.slow":"నెమ్మదిగా ×{x}","c.model":"నమూనా: స్ప్రింగ్‌కు ద్రవ్యరాశి",
  "p.vw":"దృశ్యం","p.z":"అవరుద్ధ నిష్పత్తి ζ","ex.bike":"🏍️ మోటార్‌సైకిల్ షాక్ అబ్జార్బర్","v.x":"గరిష్ఠ స్థానభ్రంశం A","v.F":"గరిష్ఠ బలం kA","v.dec":"ఒక డోలనం తర్వాత మిగిలిన కంపన పరిమితి","v.Q":"అనునాదంలో బలాత్కృత కంపన పరిమితి","k1":"x = A sin ωt, v = Aω cos ωt, a = −ω²x, ఇక్కడ ω = √(k ÷ m) = {w} s⁻¹.","k2":"చివర్లలో (x = ±A) ద్రవ్యరాశి ఆగుతుంది (v = 0), a గరిష్ఠం, {a} m/s², మధ్యకు; మధ్యలో x = 0, a = 0, v గరిష్ఠం, {v} m/s.","k3":"అడగండి: మార్గంలో ఎక్కడ ద్రవ్యరాశిపై అతిపెద్ద బలం? (చివర్లలో, అక్కడ F = −kx గరిష్ఠం; మధ్యలో బలమే లేదు.)","t5":"బల నియమం: F = −kx. x = A = {A} m వద్ద స్ప్రింగ్ {F} N తో వెనక్కి లాగుతుంది. స్థానభ్రంశానికి అనులోమంగా పెరిగే పునఃస్థాపక బలమే సరళ హరాత్మక చలనాన్ని ఇస్తుంది.","t6":"శక్తి: మొత్తం E = ½kA² = {E} J మారదు. x = A/2 వద్ద స్ప్రింగ్‌లో ¼E, ద్రవ్యరాశి గతిజ శక్తి = ¾E = {K} J; మధ్యలో అంతా గతిజమే.","d1":"అవరుద్ధ: ఘర్షణ (ఇక్కడ ζ = {z}) ప్రతి డోలనంలో శక్తిని తీసేస్తుంది, కాబట్టి ఒక డోలనం తర్వాత కంపన పరిమితిలో {p} % మాత్రమే మిగులుతుంది, చలనం ఆగిపోతుంది.","d2":"స్వేచ్ఛా డోలనాలు సహజ పౌనఃపున్యం f₀ = {f} Hz వద్ద జరుగుతాయి. బలాత్కృత డోలనాలు నడిపే బలాన్ని అనుసరిస్తాయి; నడిపే పౌనఃపున్యం f₀ కి సమానమైతే కంపన పరిమితి శిఖరానికి చేరుతుంది (అనునాదం), ఇక్కడ స్థిర సాగుదలకు {Q} రెట్లు.","d3":"అడగండి: వంతెన దాటేటప్పుడు సైనికులు అడుగులు కలిపి నడవడం ఎందుకు ఆపుతారు? (వారి అడుగులు వంతెనను దాని సహజ పౌనఃపున్యంతో ఊపి ప్రమాదకరంగా డోలనం చేయించగలవు.)","d4":"నిజ జీవితంలో స్వేచ్ఛా డోలనాలు ఆగిపోతాయి: మీటిన తీగ నిశ్శబ్దమవుతుంది, ఉయ్యాల ఆగుతుంది. క్రమమైన తోపు (బలాత్కృత డోలనం) వాటిని కొనసాగిస్తుంది.","t4.bike":"షాక్ అబ్జార్బర్ నూనె అవరోధకంతో ఉన్న స్ప్రింగ్: స్ప్రింగ్ కుదుపును తీసుకుంటుంది, అవరోధకం బైకు మళ్ళీ మళ్ళీ ఎగరకుండా ఆపుతుంది.","q5":"k = {k} N/m స్ప్రింగ్‌పై {m} kg ద్రవ్యరాశి {A} cm కంపన పరిమితితో డోలనం చేస్తుంది. x = A వద్ద బలం, త్వరణం, మధ్యలో వడి కనుగొనండి.","q6":"k = {k} N/m స్ప్రింగ్ {A} m కంపన పరిమితితో డోలనం చేస్తుంది. మొత్తం శక్తి, x = A/2 వద్ద గతిజ శక్తి కనుగొనండి.","q7":"ఒక అవరుద్ధ లోలకం ప్రతి డోలనంలో తన కంపన పరిమితిలో {p} % కోల్పోతుంది. అది {A} cm తో మొదలవుతుంది. 3 డోలనాల తర్వాత కంపన పరిమితి ఎంత?","s7":"ప్రతి డోలనంలో కంపన పరిమితి {f} తో గుణించబడుతుంది.","und.d":"దృశ్యం: అవరుద్ధ, బలాత్కృత","und.xva":"దృశ్యం: x, v, a"
 },
 ta:{
   "sw.car":"ஒரு காரின் ஒரு மூலை, {m}, ஒரு சுருள்வில் மீது தங்கியுள்ளது. சுருள்வில்லின் விறைப்பு {k} N/m (மீட்டருக்கு நியூட்டன்: ஒவ்வொரு மீட்டர் அழுத்தத்துக்கும் அது எவ்வளவு வலுவாகத் திருப்பித் தள்ளுகிறது). அது ஒவ்வொரு பக்கமும் {A} ஆடுகிறது.","sw.bouncer":"{m} எடையுள்ள குழந்தை சுருள்வில்லில் தொங்கும் ஊஞ்சலில் அமர்ந்துள்ளது. சுருள்வில்லின் விறைப்பு {k} N/m (மீட்டருக்கு நியூட்டன்: ஒவ்வொரு மீட்டர் அழுத்தத்துக்கும் அது எவ்வளவு வலுவாகத் திருப்பித் தள்ளுகிறது). அது ஒவ்வொரு பக்கமும் {A} ஆடுகிறது.","sw.guitar":"கிட்டார் கம்பி சுருள்வில்லில் உள்ள {m} நிறை போல நடந்துகொள்கிறது. சுருள்வில்லின் விறைப்பு {k} N/m (மீட்டருக்கு நியூட்டன்: ஒவ்வொரு மீட்டர் அழுத்தத்துக்கும் அது எவ்வளவு வலுவாகத் திருப்பித் தள்ளுகிறது). அது ஒவ்வொரு பக்கமும் {A} ஆடுகிறது.","sw.scale":"{m} சுமை ஒரு எடைத்தராசுச் சுருள்வில் மீது உள்ளது. சுருள்வில்லின் விறைப்பு {k} N/m (மீட்டருக்கு நியூட்டன்: ஒவ்வொரு மீட்டர் அழுத்தத்துக்கும் அது எவ்வளவு வலுவாகத் திருப்பித் தள்ளுகிறது). அது ஒவ்வொரு பக்கமும் {A} ஆடுகிறது.","sw.bike":"ஒரு மோட்டார்பைக்கின் ஒரு முனை, {m}, அதிர்வுதாங்கிச் சுருள்வில் மீது தங்கியுள்ளது. சுருள்வில்லின் விறைப்பு {k} N/m (மீட்டருக்கு நியூட்டன்: ஒவ்வொரு மீட்டர் அழுத்தத்துக்கும் அது எவ்வளவு வலுவாகத் திருப்பித் தள்ளுகிறது). அது ஒவ்வொரு பக்கமும் {A} ஆடுகிறது.","sw.gen":"{m} நிறை ஒரு சுருள்வில்லில் தொங்குகிறது. சுருள்வில்லின் விறைப்பு {k} N/m (மீட்டருக்கு நியூட்டன்: ஒவ்வொரு மீட்டர் அழுத்தத்துக்கும் அது எவ்வளவு வலுவாகத் திருப்பித் தள்ளுகிறது). அது ஒவ்வொரு பக்கமும் {A} ஆடுகிறது.","sw.idea":"சுருள்வில் எவ்வளவு நீட்டப்படுகிறதோ அவ்வளவு வலுவாகத் திருப்பி இழுக்கிறது, எனவே நிறை தன் ஓய்வு நிலையைச் சுற்றி முன்னும் பின்னும் ஆடுகிறது: <b>தனிச்சீரிசை இயக்கம்</b>. கனமான நிறை மெதுவாக ஆடுகிறது; விறைப்பான சுருள்வில் வேகமாக ஆடுகிறது.","sw.v1":"அதன் ஆட்ட வீதம் ω = √({k} ÷ {mm}) = {w} (வினாடிக்கு ரேடியன்; √ என்றால் வர்க்கமூலம்). நடுவைக் கடக்கும்போது அது மிக வேகம்: {Am} m × {w} {eq} <b>{vmax} m/s</b>.","sw.v2":"முனைகளில் அது மிக வலுவாக வேகம் கூடி, குறைகிறது: <b>{amax} m/s²</b>, அங்கே சுருள்வில் {k} × {Am} = {F} N (நியூட்டன்) விசையால் இழுக்கிறது.","sw.tryV":"செய்து பார்: வீச்சை இரு மடங்காக்கி, உச்ச வேகமும் உச்ச முடுக்கமும் இரு மடங்காவதைப் பார்.","sw.d1":"அது வினாடிக்கு {f} முறை மேலும் கீழும் ஆடுகிறது ({f} Hz, ஹெர்ட்ஸ்). அதன் தடை {z}: 0 = துள்ளிக்கொண்டே இருக்கும், 1 = ஒரு துள்ளலும் இல்லாமல் அமைதியாகும்.","sw.d2":"ஒரு ஆட்டத்துக்குப் பிறகு ஆட்டத்தில் <b>{dec}%</b> மட்டுமே மிஞ்சுகிறது.","sw.res":"குழிகள் அதைச் சரியாக {f} Hz இல் குலுக்கினால் (<b>ஒத்ததிர்வு</b>), ஆட்டம் {Q} மடங்கு பெரிதாகிறது.","sw.noRes":"அதன் சொந்த {f} Hz இல் குலுக்கினாலும் ஆட்டம் வளராது: தடை மிக வலுவானது.","sw.tryD":"செய்து பார்: தடைவிகிதம் ζ ஐக் குறைத்து, ஒத்ததிர்வு வளைவில் இளஞ்சிவப்பு \"×\" எண் வளர்வதைப் பார்.","sw.p1":"ஒரு முழு ஆட்டத்துக்கான நேரம் = 2π × √({mm} ÷ {k}) = <b>{T} s</b> (2π = 6.28; √ என்றால் வர்க்கமூலம்).","sw.p2":"எனவே அது <b>வினாடிக்கு {f} முறை</b> ஆடுகிறது ({f} Hz, ஹெர்ட்ஸ்). எவ்வளவு தூரம் ஆடுகிறது என்பது இந்த நேரத்தை மாற்றாது.","sw.eCar":"அதிர்வுதாங்கிகள் ஓரிரு துள்ளலுக்குப் பிறகு ஆட்டத்தை நிறுத்துகின்றன.","sw.eBouncer":"ஊஞ்சலின் எடை வரம்பை எப்போதும் பின்பற்று.","sw.eGuitar":"உண்மையான கம்பி ஒரே நிறை அல்ல, ஆனால் இறுக்கமான அல்லது இலேசான கம்பி இதே வழியில் உயர்ந்த சுரம் தருகிறது.","sw.eScale":"ஓய்வில் தட்டு {sag} m கீழே இறங்குகிறது.","sw.tryP":"செய்து பார்: நிறையை 4 மடங்காக்கி, அலைவுநேரம் இரு மடங்காவதைப் பார்.",
  "name":"தனிச்சீரிசை இயக்கம்: சுருள்வில்லில் நிறை",
  "fsub":"சுருள்வில்லில் தொங்கும் நிறை அலைவு நேரம் T = 2π√(m/k) உடன் அலைவுறுகிறது, வீச்சு எதுவானாலும்",
  "idea":"சுருள்வில்லில் தொங்கும் நிறையை இழுத்து விட்டால் அது ஒரே சீரான தாளத்தில் மேலும் கீழும் ஆடுகிறது. நிறை கூடினால் மெதுவாக, விறைப்பான சுருள்வில் என்றால் வேகமாக.",
  "p.m":"நிறை m","p.k":"சுருள்வில் மாறிலி k","p.A":"வீச்சு A",
  "ex.car":"🚗 கார் சஸ்பென்ஷன் துள்ளல்","ex.bouncer":"👶 குழந்தை பவுன்சர்","ex.guitar":"🎸 கிட்டார் கம்பி (மாதிரி)","ex.scale":"⚖️ எடைத் தராசின் சுருள்வில்",
  "v.T":"அலைவு நேரம் T","v.f":"அதிர்வெண் f","v.v":"பெரும வேகம் (நடுவில்)","v.a":"பெரும முடுக்கம் (முனைகளில்)","v.E":"ஆற்றல் ½kA²","v.sag":"ஓய்வில் இறக்கம் mg ÷ k",
  "t1":"T = 2π√(m ÷ k) = 2π√({m} ÷ {k}) = {T} s, அதாவது ஒரு வினாடியில் {f} முறை அலைவுறுகிறது ({f} Hz).",
  "t2":"நிறை நான்கு மடங்கானால் அலைவு நேரம் இருமடங்காகி {T4} s; நான்கு மடங்கு விறைப்பான சுருள்வில் என்றால் பாதியாகி {Th} s. வீச்சு ({A} m) T ஐ மாற்றாது.",
  "t3":"கேளுங்கள்: நிறை எங்கே மிக வேகமாகச் செல்கிறது, முடுக்கம் எங்கே பெருமம்? (நடுவில் மிக வேகம், {v} m/s; முனைகளில் பெரும முடுக்கம், {a} m/s².)",
  "t4.car":"கார் சுருள்வில்கள் வினாடிக்கு சுமார் 1–2 முறை துள்ளுகின்றன (இங்கே {f} Hz), இது வசதியாக இருக்கும். அதிர்வு தாங்கிகள் ஒன்றிரண்டு சுற்றுகளில் துள்ளலை நிறுத்துகின்றன.",
  "t4.bouncer":"குழந்தை பவுன்சர் சுமார் வினாடிக்கு ஒருமுறை ஆடுகிறது (இங்கே {f} Hz). கனமான குழந்தை மெதுவாக ஆடும். பவுன்சரின் எடை வரம்பை எப்போதும் பின்பற்றுங்கள்.",
  "t4.guitar":"உண்மையான கம்பி ஒரு சுருள்வில்லில் ஒரு நிறை அல்ல, ஆனால் அதே போல் அதிர்கிறது: இறுக்கமான (விறைப்பான) அல்லது இலேசான கம்பி உயர்ந்த சுரம் தரும். இங்கே f = {f} Hz.",
  "t4.scale":"தட்டு {sag} m இறங்கி, நிலைபெறும் முன் வினாடிக்கு {f} முறை ஆடுகிறது. உராய்வு (தணிப்பு) ஆட்டத்தை நிறுத்தி எடையைப் படிக்க உதவுகிறது.",
  "q1":"பலகையில்: k = {k} N/m சுருள்வில்லில் {m} kg நிறை அலைவுறுகிறது. அலைவு நேரத்தையும் அதிர்வெண்ணையும் காண்க.",
  "q2":"{m} kg நிறை k = {k} N/m சுருள்வில்லில் தொங்கவிடப்பட்டு அலைவுறச் செய்யப்படுகிறது. அதன் அலைவு நேரம் என்ன?",
  "q3":"சுருள்வில்லில் உள்ள நிறையின் அலைவு நேரம் {T} s. நிறையை {f} மடங்காக்கினால் அலைவு நேரம் என்ன?",
  "s3":"T ∝ √m, எனவே அலைவு நேரம் √(நிறைக் காரணி) மடங்கு கூடும்",
  "q4":"சுருள்வில்லில் {m} kg நிறை {t} s இல் {n} முழு அலைவுகள் செய்கிறது. சுருள்வில் மாறிலியைக் காண்க.",
  "und.f":"அதிர்வெண் {f} Hz → k = m(2πf)² = {k} N/m","und.T":"அலைவு நேரம் {T} s → k = 4π²m ÷ T² = {k} N/m",
  "c.eq":"ஓய்வு நிலை","c.disp":"இடப்பெயர்ச்சி","c.time":"நேரம் →","c.slow":"மெதுவாக்கப்பட்டது ×{x}","c.model":"மாதிரி: சுருள்வில்லில் நிறை",
  "p.vw":"காட்சி","p.z":"தடைவிகிதம் ζ","ex.bike":"🏍️ மோட்டார் சைக்கிள் அதிர்வுதாங்கி","v.x":"பெரும இடப்பெயர்ச்சி A","v.F":"பெரும விசை kA","v.dec":"ஓர் அலைவுக்குப் பின் மீதி வீச்சு","v.Q":"ஒத்ததிர்வில் திணிப்பு வீச்சு","k1":"x = A sin ωt, v = Aω cos ωt, a = −ω²x, இங்கே ω = √(k ÷ m) = {w} s⁻¹.","k2":"முனைகளில் (x = ±A) நிறை நிற்கிறது (v = 0), a பெருமம், {a} m/s², நடுவை நோக்கி; நடுவில் x = 0, a = 0, v பெருமம், {v} m/s.","k3":"கேளுங்கள்: பாதையில் எங்கே நிறை மிகப் பெரிய விசையை உணர்கிறது? (முனைகளில், அங்கே F = −kx பெருமம்; நடுவில் விசையே இல்லை.)","t5":"விசை விதி: F = −kx. x = A = {A} m இல் சுருள்வில் {F} N விசையுடன் பின்னிழுக்கிறது. இடப்பெயர்ச்சிக்கு நேர்விகிதத்தில் வளரும் மீட்சி விசையே தனிச்சீரிசை இயக்கத்தைத் தருகிறது.","t6":"ஆற்றல்: மொத்த E = ½kA² = {E} J மாறாது. x = A/2 இல் சுருள்வில்லில் ¼E, நிறையின் இயக்க ஆற்றல் = ¾E = {K} J; நடுவில் அனைத்தும் இயக்க ஆற்றல்.","d1":"தடையுறு: உராய்வு (இங்கே ζ = {z}) ஒவ்வொரு அலைவிலும் ஆற்றலை எடுக்கிறது, எனவே ஓர் அலைவுக்குப் பின் வீச்சில் {p} % மட்டுமே மிஞ்சுகிறது, இயக்கம் அடங்குகிறது.","d2":"தன்னியல்பு அலைவுகள் இயல்பு அதிர்வெண் f₀ = {f} Hz இல் நடக்கின்றன. திணிப்பு அலைவுகள் இயக்கும் விசையைப் பின்பற்றுகின்றன; இயக்கும் அதிர்வெண் f₀ க்குச் சமமானால் வீச்சு உச்சம் (ஒத்ததிர்வு), இங்கே நிலை நீட்சியின் {Q} மடங்கு.","d3":"கேளுங்கள்: பாலத்தைக் கடக்கும்போது படைவீரர்கள் ஏன் சீரான நடையை நிறுத்துகிறார்கள்? (அவர்களின் அடிகள் பாலத்தை அதன் இயல்பு அதிர்வெண்ணில் அசைத்து ஆபத்தாக அலையச் செய்யலாம்.)","d4":"உண்மை வாழ்வில் தன்னியல்பு அலைவுகள் அடங்குகின்றன: மீட்டிய கம்பி அமைதியாகிறது, ஊஞ்சல் நிற்கிறது. சீரான தள்ளல் (திணிப்பு அலைவு) அவற்றைத் தொடரச் செய்கிறது.","t4.bike":"அதிர்வுதாங்கி என்பது எண்ணெய்த் தடுப்புடன் கூடிய சுருள்வில்: சுருள்வில் குலுக்கலை ஏற்கிறது, தடுப்பு வண்டி மீண்டும் மீண்டும் துள்ளாமல் தடுக்கிறது.","q5":"k = {k} N/m சுருள்வில்லில் {m} kg நிறை {A} cm வீச்சுடன் அலைகிறது. x = A இல் விசை, முடுக்கம், நடுவில் வேகம் ஆகியவற்றைக் காண்க.","q6":"k = {k} N/m சுருள்வில் {A} m வீச்சுடன் அலைகிறது. மொத்த ஆற்றலையும் x = A/2 இல் இயக்க ஆற்றலையும் காண்க.","q7":"தடையுறு ஊசல் ஒவ்வொரு அலைவிலும் தன் வீச்சில் {p} % இழக்கிறது. அது {A} cm இல் தொடங்குகிறது. 3 அலைவுகளுக்குப் பின் வீச்சு என்ன?","s7":"ஒவ்வொரு அலைவிலும் வீச்சு {f} ஆல் பெருக்கப்படுகிறது.","und.d":"காட்சி: தடையுறு, திணிப்பு","und.xva":"காட்சி: x, v, a"
 },
 kn:{
   "sw.car":"ಕಾರಿನ ಒಂದು ಮೂಲೆ, {m}, ಒಂದು ಸ್ಪ್ರಿಂಗ್ ಮೇಲೆ ನಿಂತಿದೆ. ಸ್ಪ್ರಿಂಗ್‌ನ ಬಿಗಿತ {k} N/m (ಮೀಟರ್‌ಗೆ ನ್ಯೂಟನ್: ಪ್ರತಿ ಮೀಟರ್ ಒತ್ತಿದಾಗ ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ). ಅದು ಪ್ರತಿ ಕಡೆ {A} ತೂಗುತ್ತದೆ.","sw.bouncer":"{m} ತೂಕದ ಮಗು ಸ್ಪ್ರಿಂಗ್‌ನಿಂದ ತೂಗುವ ತೊಟ್ಟಿಲಿನಲ್ಲಿ ಕುಳಿತಿದೆ. ಸ್ಪ್ರಿಂಗ್‌ನ ಬಿಗಿತ {k} N/m (ಮೀಟರ್‌ಗೆ ನ್ಯೂಟನ್: ಪ್ರತಿ ಮೀಟರ್ ಒತ್ತಿದಾಗ ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ). ಅದು ಪ್ರತಿ ಕಡೆ {A} ತೂಗುತ್ತದೆ.","sw.guitar":"ಗಿಟಾರ್ ತಂತಿ ಸ್ಪ್ರಿಂಗ್‌ಗೆ ಇರುವ {m} ದ್ರವ್ಯರಾಶಿಯಂತೆ ವರ್ತಿಸುತ್ತದೆ. ಸ್ಪ್ರಿಂಗ್‌ನ ಬಿಗಿತ {k} N/m (ಮೀಟರ್‌ಗೆ ನ್ಯೂಟನ್: ಪ್ರತಿ ಮೀಟರ್ ಒತ್ತಿದಾಗ ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ). ಅದು ಪ್ರತಿ ಕಡೆ {A} ತೂಗುತ್ತದೆ.","sw.scale":"{m} ಭಾರ ತೂಕದ ತಕ್ಕಡಿಯ ಸ್ಪ್ರಿಂಗ್ ಮೇಲೆ ಇದೆ. ಸ್ಪ್ರಿಂಗ್‌ನ ಬಿಗಿತ {k} N/m (ಮೀಟರ್‌ಗೆ ನ್ಯೂಟನ್: ಪ್ರತಿ ಮೀಟರ್ ಒತ್ತಿದಾಗ ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ). ಅದು ಪ್ರತಿ ಕಡೆ {A} ತೂಗುತ್ತದೆ.","sw.bike":"ಮೋಟಾರ್‌ಬೈಕ್‌ನ ಒಂದು ತುದಿ, {m}, ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್ ಸ್ಪ್ರಿಂಗ್ ಮೇಲೆ ನಿಂತಿದೆ. ಸ್ಪ್ರಿಂಗ್‌ನ ಬಿಗಿತ {k} N/m (ಮೀಟರ್‌ಗೆ ನ್ಯೂಟನ್: ಪ್ರತಿ ಮೀಟರ್ ಒತ್ತಿದಾಗ ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ). ಅದು ಪ್ರತಿ ಕಡೆ {A} ತೂಗುತ್ತದೆ.","sw.gen":"{m} ದ್ರವ್ಯರಾಶಿ ಒಂದು ಸ್ಪ್ರಿಂಗ್‌ನಿಂದ ತೂಗುತ್ತದೆ. ಸ್ಪ್ರಿಂಗ್‌ನ ಬಿಗಿತ {k} N/m (ಮೀಟರ್‌ಗೆ ನ್ಯೂಟನ್: ಪ್ರತಿ ಮೀಟರ್ ಒತ್ತಿದಾಗ ಅದು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ). ಅದು ಪ್ರತಿ ಕಡೆ {A} ತೂಗುತ್ತದೆ.","sw.idea":"ಸ್ಪ್ರಿಂಗ್ ಎಷ್ಟು ಹಿಗ್ಗುತ್ತದೋ ಅಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ದ್ರವ್ಯರಾಶಿ ತನ್ನ ವಿಶ್ರಾಂತಿ ಸ್ಥಾನದ ಸುತ್ತ ಆಚೀಚೆ ತೂಗುತ್ತದೆ: <b>ಸರಳ ಆವರ್ತ ಚಲನೆ</b>. ಭಾರವಾದ ದ್ರವ್ಯರಾಶಿ ನಿಧಾನವಾಗಿ ತೂಗುತ್ತದೆ; ಬಿಗಿಯಾದ ಸ್ಪ್ರಿಂಗ್ ವೇಗವಾಗಿ ತೂಗುತ್ತದೆ.","sw.v1":"ಅದರ ತೂಗುವ ದರ ω = √({k} ÷ {mm}) = {w} (ಸೆಕೆಂಡಿಗೆ ರೇಡಿಯನ್; √ ಎಂದರೆ ವರ್ಗಮೂಲ). ಮಧ್ಯದ ಮೂಲಕ ಹಾದುಹೋಗುವಾಗ ಅತಿ ವೇಗ: {Am} m × {w} {eq} <b>{vmax} m/s</b>.","sw.v2":"ತುದಿಗಳಲ್ಲಿ ಅದು ಅತಿ ಬಲವಾಗಿ ವೇಗ ಹೆಚ್ಚಿಸಿ, ಕಡಿಮೆ ಮಾಡುತ್ತದೆ: <b>{amax} m/s²</b>, ಅಲ್ಲಿ ಸ್ಪ್ರಿಂಗ್ {k} × {Am} = {F} N (ನ್ಯೂಟನ್) ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ.","sw.tryV":"ಮಾಡಿ ನೋಡು: ಕಂಪನ ವಿಸ್ತಾರವನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡು, ಗರಿಷ್ಠ ವೇಗ ಮತ್ತು ಗರಿಷ್ಠ ವೇಗೋತ್ಕರ್ಷ ಎರಡೂ ಎರಡು ಪಟ್ಟಾಗುವುದನ್ನು ನೋಡು.","sw.d1":"ಅದು ಸೆಕೆಂಡಿಗೆ {f} ಸಲ ಮೇಲೆ ಕೆಳಗೆ ತೂಗುತ್ತದೆ ({f} Hz, ಹರ್ಟ್ಜ್). ಅದರ ಅವಮಂದನ {z}: 0 = ಪುಟಿಯುತ್ತಲೇ ಇರುತ್ತದೆ, 1 = ಒಂದೂ ಪುಟಿತವಿಲ್ಲದೆ ನಿಲ್ಲುತ್ತದೆ.","sw.d2":"ಒಂದು ತೂಗಾಟದ ನಂತರ ತೂಗಾಟದ <b>{dec}%</b> ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.","sw.res":"ಗುಂಡಿಗಳು ಅದನ್ನು ನಿಖರವಾಗಿ {f} Hz ನಲ್ಲಿ ಅಲುಗಾಡಿಸಿದರೆ (<b>ಅನುರಣನ</b>), ತೂಗಾಟ {Q} ಪಟ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ.","sw.noRes":"ಅದರದೇ {f} Hz ನಲ್ಲಿ ಅಲುಗಾಡಿಸಿದರೂ ತೂಗಾಟ ಬೆಳೆಯುವುದಿಲ್ಲ: ಅವಮಂದನ ತುಂಬಾ ಬಲವಾಗಿದೆ.","sw.tryD":"ಮಾಡಿ ನೋಡು: ಅವಮಂದನ ಅನುಪಾತ ζ ಕಡಿಮೆ ಮಾಡು, ಅನುರಣನ ವಕ್ರರೇಖೆಯ ಮೇಲೆ ಗುಲಾಬಿ \"×\" ಸಂಖ್ಯೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.","sw.p1":"ಒಂದು ಪೂರ್ಣ ತೂಗಾಟದ ಸಮಯ = 2π × √({mm} ÷ {k}) = <b>{T} s</b> (2π = 6.28; √ ಎಂದರೆ ವರ್ಗಮೂಲ).","sw.p2":"ಆದ್ದರಿಂದ ಅದು <b>ಸೆಕೆಂಡಿಗೆ {f} ಸಲ</b> ತೂಗುತ್ತದೆ ({f} Hz, ಹರ್ಟ್ಜ್). ಎಷ್ಟು ದೂರ ತೂಗುತ್ತದೆ ಎಂಬುದು ಈ ಸಮಯವನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.","sw.eCar":"ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್‌ಗಳು ಒಂದೆರಡು ಪುಟಿತಗಳ ನಂತರ ತೂಗಾಟ ನಿಲ್ಲಿಸುತ್ತವೆ.","sw.eBouncer":"ತೊಟ್ಟಿಲಿನ ತೂಕದ ಮಿತಿಯನ್ನು ಯಾವಾಗಲೂ ಪಾಲಿಸು.","sw.eGuitar":"ನಿಜವಾದ ತಂತಿ ಒಂದೇ ದ್ರವ್ಯರಾಶಿ ಅಲ್ಲ, ಆದರೆ ಬಿಗಿಯಾದ ಅಥವಾ ಹಗುರವಾದ ತಂತಿ ಇದೇ ರೀತಿ ಎತ್ತರದ ಸ್ವರ ಕೊಡುತ್ತದೆ.","sw.eScale":"ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ತಟ್ಟೆ {sag} m ಕೆಳಗೆ ಇಳಿಯುತ್ತದೆ.","sw.tryP":"ಮಾಡಿ ನೋಡು: ದ್ರವ್ಯರಾಶಿಯನ್ನು 4 ಪಟ್ಟು ಮಾಡು, ಆವರ್ತಕಾಲ ಎರಡು ಪಟ್ಟಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಸರಳ ಆವರ್ತ ಚಲನೆ: ಸ್ಪ್ರಿಂಗ್‌ಗೆ ದ್ರವ್ಯರಾಶಿ",
  "fsub":"ಸ್ಪ್ರಿಂಗ್‌ಗೆ ತೂಗಿದ ದ್ರವ್ಯರಾಶಿ ಆವರ್ತ ಕಾಲ T = 2π√(m/k) ಯೊಂದಿಗೆ ಆಂದೋಲನಗೊಳ್ಳುತ್ತದೆ, ಕಂಪನ ವಿಸ್ತಾರ ಎಷ್ಟೇ ಇರಲಿ",
  "idea":"ಸ್ಪ್ರಿಂಗ್‌ಗೆ ತೂಗಿದ ದ್ರವ್ಯರಾಶಿಯನ್ನು ಎಳೆದು ಬಿಟ್ಟರೆ ಅದು ಒಂದೇ ಲಯದಲ್ಲಿ ಮೇಲೆ ಕೆಳಗೆ ತೂಗಾಡುತ್ತದೆ. ಹೆಚ್ಚು ದ್ರವ್ಯರಾಶಿ ನಿಧಾನ, ಗಟ್ಟಿ ಸ್ಪ್ರಿಂಗ್ ವೇಗ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.k":"ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ k","p.A":"ಕಂಪನ ವಿಸ್ತಾರ A",
  "ex.car":"🚗 ಕಾರಿನ ಸಸ್ಪೆನ್ಷನ್ ಪುಟಿತ","ex.bouncer":"👶 ಮಗುವಿನ ಬೌನ್ಸರ್","ex.guitar":"🎸 ಗಿಟಾರ್ ತಂತಿ (ಮಾದರಿ)","ex.scale":"⚖️ ತಕ್ಕಡಿಯ ಸ್ಪ್ರಿಂಗ್",
  "v.T":"ಆವರ್ತ ಕಾಲ T","v.f":"ಆವೃತ್ತಿ f","v.v":"ಗರಿಷ್ಠ ಜವ (ಮಧ್ಯದಲ್ಲಿ)","v.a":"ಗರಿಷ್ಠ ವೇಗೋತ್ಕರ್ಷ (ತುದಿಗಳಲ್ಲಿ)","v.E":"ಶಕ್ತಿ ½kA²","v.sag":"ವಿರಾಮದಲ್ಲಿ ಇಳಿತ mg ÷ k",
  "t1":"T = 2π√(m ÷ k) = 2π√({m} ÷ {k}) = {T} s, ಅಂದರೆ ಸೆಕೆಂಡಿಗೆ {f} ಬಾರಿ ತೂಗಾಡುತ್ತದೆ ({f} Hz).",
  "t2":"ದ್ರವ್ಯರಾಶಿ ನಾಲ್ಕು ಪಟ್ಟಾದರೆ ಆವರ್ತ ಕಾಲ ಎರಡರಷ್ಟಾಗಿ {T4} s; ಸ್ಪ್ರಿಂಗ್ ನಾಲ್ಕು ಪಟ್ಟು ಗಟ್ಟಿಯಾದರೆ ಅರ್ಧವಾಗಿ {Th} s. ಕಂಪನ ವಿಸ್ತಾರ ({A} m) T ಯನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ದ್ರವ್ಯರಾಶಿ ಎಲ್ಲಿ ಅತಿ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ, ವೇಗೋತ್ಕರ್ಷ ಎಲ್ಲಿ ಗರಿಷ್ಠ? (ಮಧ್ಯದಲ್ಲಿ ಅತಿ ವೇಗ, {v} m/s; ತುದಿಗಳಲ್ಲಿ ಗರಿಷ್ಠ ವೇಗೋತ್ಕರ್ಷ, {a} m/s².)",
  "t4.car":"ಕಾರಿನ ಸ್ಪ್ರಿಂಗ್‌ಗಳು ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 1–2 ಬಾರಿ ಪುಟಿಯುತ್ತವೆ (ಇಲ್ಲಿ {f} Hz), ಇದು ಆರಾಮದಾಯಕ. ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್‌ಗಳು ಒಂದೆರಡು ಚಕ್ರಗಳಲ್ಲಿ ತೂಗಾಟ ನಿಲ್ಲಿಸುತ್ತವೆ.",
  "t4.bouncer":"ಮಗುವಿನ ಬೌನ್ಸರ್ ಸುಮಾರು ಸೆಕೆಂಡಿಗೆ ಒಮ್ಮೆ ತೂಗಾಡುತ್ತದೆ (ಇಲ್ಲಿ {f} Hz). ಭಾರದ ಮಗು ನಿಧಾನವಾಗಿ ತೂಗಾಡುತ್ತದೆ. ಬೌನ್ಸರ್‌ನ ತೂಕದ ಮಿತಿಯನ್ನು ಯಾವಾಗಲೂ ಪಾಲಿಸಿ.",
  "t4.guitar":"ನಿಜವಾದ ತಂತಿ ಒಂದು ಸ್ಪ್ರಿಂಗ್‌ಗೆ ಒಂದು ದ್ರವ್ಯರಾಶಿ ಅಲ್ಲ, ಆದರೆ ಹಾಗೆಯೇ ಕಂಪಿಸುತ್ತದೆ: ಬಿಗಿಯಾದ (ಗಟ್ಟಿ) ಅಥವಾ ಹಗುರ ತಂತಿ ಎತ್ತರದ ಸ್ವರ ಕೊಡುತ್ತದೆ. ಇಲ್ಲಿ f = {f} Hz.",
  "t4.scale":"ತಟ್ಟೆ {sag} m ಇಳಿದು, ನಿಲ್ಲುವ ಮೊದಲು ಸೆಕೆಂಡಿಗೆ {f} ಬಾರಿ ಅಲುಗಾಡುತ್ತದೆ. ಘರ್ಷಣೆ (ಮಂದನ) ಅಲುಗಾಟ ನಿಲ್ಲಿಸಿ ತೂಕ ಓದಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: k = {k} N/m ಸ್ಪ್ರಿಂಗ್‌ನಲ್ಲಿ {m} kg ದ್ರವ್ಯರಾಶಿ ತೂಗಾಡುತ್ತದೆ. ಆವರ್ತ ಕಾಲ ಮತ್ತು ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{m} kg ದ್ರವ್ಯರಾಶಿಯನ್ನು k = {k} N/m ಸ್ಪ್ರಿಂಗ್‌ಗೆ ತೂಗಿ ಆಂದೋಲನಗೊಳಿಸಲಾಗಿದೆ. ಅದರ ಆವರ್ತ ಕಾಲ ಎಷ್ಟು?",
  "q3":"ಸ್ಪ್ರಿಂಗ್‌ಗೆ ತೂಗಿದ ದ್ರವ್ಯರಾಶಿಯ ಆವರ್ತ ಕಾಲ {T} s. ದ್ರವ್ಯರಾಶಿಯನ್ನು {f} ಪಟ್ಟು ಮಾಡಿದರೆ ಆವರ್ತ ಕಾಲ ಎಷ್ಟು?",
  "s3":"T ∝ √m, ಆದ್ದರಿಂದ ಆವರ್ತ ಕಾಲ √(ದ್ರವ್ಯರಾಶಿಯ ಗುಣಕ) ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ",
  "q4":"ಸ್ಪ್ರಿಂಗ್‌ನಲ್ಲಿ {m} kg ದ್ರವ್ಯರಾಶಿ {t} s ನಲ್ಲಿ {n} ಪೂರ್ಣ ಆಂದೋಲನಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "und.f":"ಆವೃತ್ತಿ {f} Hz → k = m(2πf)² = {k} N/m","und.T":"ಆವರ್ತ ಕಾಲ {T} s → k = 4π²m ÷ T² = {k} N/m",
  "c.eq":"ವಿರಾಮ ಸ್ಥಾನ","c.disp":"ಸ್ಥಾನಪಲ್ಲಟ","c.time":"ಸಮಯ →","c.slow":"ನಿಧಾನಗೊಳಿಸಿದೆ ×{x}","c.model":"ಮಾದರಿ: ಸ್ಪ್ರಿಂಗ್‌ಗೆ ದ್ರವ್ಯರಾಶಿ",
  "p.vw":"ನೋಟ","p.z":"ಅವಮಂದನ ಅನುಪಾತ ζ","ex.bike":"🏍️ ಮೋಟಾರ್‌ಸೈಕಲ್ ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್","v.x":"ಗರಿಷ್ಠ ಸ್ಥಾನಪಲ್ಲಟ A","v.F":"ಗರಿಷ್ಠ ಬಲ kA","v.dec":"ಒಂದು ಆಂದೋಲನದ ನಂತರ ಉಳಿದ ಕಂಪನ ವಿಸ್ತಾರ","v.Q":"ಅನುರಣನದಲ್ಲಿ ಪ್ರೇರಿತ ಕಂಪನ ವಿಸ್ತಾರ","k1":"x = A sin ωt, v = Aω cos ωt, a = −ω²x, ಇಲ್ಲಿ ω = √(k ÷ m) = {w} s⁻¹.","k2":"ತುದಿಗಳಲ್ಲಿ (x = ±A) ರಾಶಿ ನಿಲ್ಲುತ್ತದೆ (v = 0), a ಗರಿಷ್ಠ, {a} m/s², ಮಧ್ಯದ ಕಡೆಗೆ; ಮಧ್ಯದಲ್ಲಿ x = 0, a = 0, v ಗರಿಷ್ಠ, {v} m/s.","k3":"ಕೇಳಿ: ಪಥದ ಯಾವ ಬಿಂದುವಿನಲ್ಲಿ ರಾಶಿಯ ಮೇಲೆ ಅತಿ ದೊಡ್ಡ ಬಲ? (ತುದಿಗಳಲ್ಲಿ, ಅಲ್ಲಿ F = −kx ಗರಿಷ್ಠ; ಮಧ್ಯದಲ್ಲಿ ಬಲವೇ ಇಲ್ಲ.)","t5":"ಬಲ ನಿಯಮ: F = −kx. x = A = {A} m ನಲ್ಲಿ ಸ್ಪ್ರಿಂಗ್ {F} N ನಿಂದ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ. ಸ್ಥಾನಪಲ್ಲಟಕ್ಕೆ ಅನುಪಾತವಾಗಿ ಬೆಳೆಯುವ ಪುನಃಸ್ಥಾಪಕ ಬಲವೇ ಸರಳ ಆವರ್ತ ಚಲನೆಯನ್ನು ನೀಡುತ್ತದೆ.","t6":"ಶಕ್ತಿ: ಒಟ್ಟು E = ½kA² = {E} J ಬದಲಾಗದು. x = A/2 ನಲ್ಲಿ ಸ್ಪ್ರಿಂಗ್‌ನಲ್ಲಿ ¼E, ರಾಶಿಯ ಚಲನ ಶಕ್ತಿ = ¾E = {K} J; ಮಧ್ಯದಲ್ಲಿ ಎಲ್ಲವೂ ಚಲನ ಶಕ್ತಿ.","d1":"ಅವಮಂದಿತ: ಘರ್ಷಣೆ (ಇಲ್ಲಿ ζ = {z}) ಪ್ರತಿ ಆಂದೋಲನದಲ್ಲಿ ಶಕ್ತಿಯನ್ನು ತೆಗೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದು ಆಂದೋಲನದ ನಂತರ ಕಂಪನ ವಿಸ್ತಾರದ {p} % ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ, ಚಲನೆ ನಿಲ್ಲುತ್ತದೆ.","d2":"ಮುಕ್ತ ಆಂದೋಲನಗಳು ಸಹಜ ಆವೃತ್ತಿ f₀ = {f} Hz ನಲ್ಲಿ ನಡೆಯುತ್ತವೆ. ಪ್ರೇರಿತ ಆಂದೋಲನಗಳು ನೂಕುವ ಬಲವನ್ನು ಅನುಸರಿಸುತ್ತವೆ; ನೂಕುವ ಆವೃತ್ತಿ f₀ ಗೆ ಸಮವಾದಾಗ ಕಂಪನ ವಿಸ್ತಾರ ಶಿಖರಕ್ಕೆ (ಅನುರಣನ), ಇಲ್ಲಿ ಸ್ಥಿರ ಹಿಗ್ಗುವಿಕೆಯ {Q} ಪಟ್ಟು.","d3":"ಕೇಳಿ: ಸೇತುವೆ ದಾಟುವಾಗ ಸೈನಿಕರು ಹೆಜ್ಜೆ ಮೇಳವನ್ನು ಏಕೆ ಮುರಿಯುತ್ತಾರೆ? (ಅವರ ಹೆಜ್ಜೆಗಳು ಸೇತುವೆಯನ್ನು ಅದರ ಸಹಜ ಆವೃತ್ತಿಯಲ್ಲಿ ಅಲುಗಾಡಿಸಿ ಅಪಾಯಕಾರಿಯಾಗಿ ತೂಗಾಡಿಸಬಹುದು.)","d4":"ನಿಜ ಜೀವನದಲ್ಲಿ ಮುಕ್ತ ಆಂದೋಲನಗಳು ನಿಲ್ಲುತ್ತವೆ: ಮೀಟಿದ ತಂತಿ ಮೌನವಾಗುತ್ತದೆ, ಉಯ್ಯಾಲೆ ನಿಲ್ಲುತ್ತದೆ. ನಿಯಮಿತ ತಳ್ಳುವಿಕೆ (ಪ್ರೇರಿತ ಆಂದೋಲನ) ಅವನ್ನು ಮುಂದುವರಿಸುತ್ತದೆ.","t4.bike":"ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್ ಎಣ್ಣೆಯ ಅವಮಂದಕವಿರುವ ಸ್ಪ್ರಿಂಗ್: ಸ್ಪ್ರಿಂಗ್ ಕುಲುಕನ್ನು ಹೀರುತ್ತದೆ, ಅವಮಂದಕ ಬೈಕ್ ಮತ್ತೆ ಮತ್ತೆ ಪುಟಿಯದಂತೆ ತಡೆಯುತ್ತದೆ.","q5":"k = {k} N/m ಸ್ಪ್ರಿಂಗ್‌ನ ಮೇಲೆ {m} kg ರಾಶಿ {A} cm ಕಂಪನ ವಿಸ್ತಾರದಲ್ಲಿ ಆಂದೋಲಿಸುತ್ತದೆ. x = A ನಲ್ಲಿ ಬಲ, ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ಮಧ್ಯದಲ್ಲಿ ಜವ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"k = {k} N/m ಸ್ಪ್ರಿಂಗ್ {A} m ಕಂಪನ ವಿಸ್ತಾರದಲ್ಲಿ ಆಂದೋಲಿಸುತ್ತದೆ. ಒಟ್ಟು ಶಕ್ತಿ ಮತ್ತು x = A/2 ನಲ್ಲಿ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"ಒಂದು ಅವಮಂದಿತ ಲೋಲಕ ಪ್ರತಿ ಆಂದೋಲನದಲ್ಲಿ ತನ್ನ ಕಂಪನ ವಿಸ್ತಾರದ {p} % ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದು {A} cm ನಿಂದ ಆರಂಭಿಸುತ್ತದೆ. 3 ಆಂದೋಲನಗಳ ನಂತರ ಕಂಪನ ವಿಸ್ತಾರ ಎಷ್ಟು?","s7":"ಪ್ರತಿ ಆಂದೋಲನದಲ್ಲಿ ಕಂಪನ ವಿಸ್ತಾರ {f} ರಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ.","und.d":"ನೋಟ: ಅವಮಂದಿತ ಮತ್ತು ಪ್ರೇರಿತ","und.xva":"ನೋಟ: x, v ಮತ್ತು a"
 }
},
kw:{
  en:{law:["simple harmonic","shm","s.h.m","mass on a spring","mass-spring","spring-mass","2π√(m/k)","period of oscillation","oscillates on a spring","damped oscillation","forced oscillation"],
    ex:{car:["car suspension","suspension","car spring","car bounce"],bouncer:["baby bouncer","bouncer"],guitar:["guitar"],scale:["weighing scale","weighing-scale","kitchen scale","scale pan","bathroom scale"],bike:["motorbike","motorcycle","shock absorber"]},
    param:{m:["mass"],k:["stiffness"],A:["amplitude"]},sb:["simple harmonic","shm","s.h.m","mass on a spring","mass-spring","spring-mass","baby bouncer","damped oscillation","forced oscillation"],vdamp:["damped","damping","forced oscillation"],vxva:["velocity and acceleration","displacement, velocity","force law"]},
  es:{law:["armónico simple","masa en un resorte","masa-resorte","oscilación amortiguada","oscilación forzada"],
    ex:{car:["suspensión","amortiguador"],bouncer:["saltador de bebé","saltador"],guitar:["guitarra"],scale:["báscula","balanza de cocina"],bike:["moto"]},
    param:{m:["masa"],k:["rigidez","constante"],A:["amplitud"]},sb:["armónico simple","masa en un resorte","masa-resorte","saltador de bebé"],vdamp:["amortiguada","amortiguamiento","forzada"],vxva:["velocidad y aceleración"]},
  hi:{law:["सरल आवर्त","स्प्रिंग पर द्रव्यमान","दोलन का आवर्तकाल","अवमंदित दोलन","प्रणोदित दोलन"],
    ex:{car:["सस्पेंशन","शॉक एब्ज़ॉर्बर"],bouncer:["बाउंसर"],guitar:["गिटार"],scale:["तराज़ू","तराजू","रसोई का"],bike:["मोटरसाइकिल","बाइक"]},
    param:{m:["द्रव्यमान"],k:["कड़ापन","नियतांक"],A:["आयाम"]},sb:["सरल आवर्त","स्प्रिंग पर द्रव्यमान"],vdamp:["अवमंदित","अवमंदन","प्रणोदित"],vxva:["वेग और त्वरण"]},
  te:{law:["సరళ హరాత్మక","స్ప్రింగ్‌కు ద్రవ్యరాశి","డోలన కాలం","అవరుద్ధ డోలన","బలాత్కృత డోలన"],
    ex:{car:["సస్పెన్షన్","షాక్ అబ్జార్బర్"],bouncer:["బౌన్సర్","పసిపాప"],guitar:["గిటార్"],scale:["తూనిక","త్రాసు"],bike:["మోటార్‌సైకిల్","బైక్"]},
    param:{m:["ద్రవ్యరాశి"],k:["స్థిరాంకం"],A:["కంపన పరిమితి"]},sb:["సరళ హరాత్మక","స్ప్రింగ్‌కు ద్రవ్యరాశి"],vdamp:["అవరుద్ధ","బలాత్కృత"],vxva:["వేగం, త్వరణం","వేగం మరియు త్వరణం"]},
  ta:{law:["தனிச்சீரிசை","சுருள்வில்லில் நிறை","தடையுறு அலைவு","திணிப்பு அலைவு"],
    ex:{car:["சஸ்பென்ஷன்","அதிர்வு தாங்கி"],bouncer:["பவுன்சர்"],guitar:["கிட்டார்"],scale:["எடைத் தராசு","எடைத் தராசி","சமையலறை"],bike:["மோட்டார் சைக்கிள்","பைக்"]},
    param:{m:["நிறை"],k:["மாறிலி"],A:["வீச்சு"]},sb:["தனிச்சீரிசை","சுருள்வில்லில் நிறை"],vdamp:["தடையுறு","திணிப்பு"],vxva:["திசைவேகம், முடுக்கம்"]},
  kn:{law:["ಸರಳ ಆವರ್ತ","ಸ್ಪ್ರಿಂಗ್‌ಗೆ ದ್ರವ್ಯರಾಶಿ","ಸರಳ ಸಮನ್ವಯ","ಅವಮಂದಿತ ಆಂದೋಲನ","ಪ್ರೇರಿತ ಆಂದೋಲನ"],
    ex:{car:["ಸಸ್ಪೆನ್ಷನ್","ಶಾಕ್ ಅಬ್ಸಾರ್ಬರ್"],bouncer:["ಬೌನ್ಸರ್"],guitar:["ಗಿಟಾರ್"],scale:["ತಕ್ಕಡಿ","ತೂಕದ ಯಂತ್ರ"],bike:["ಮೋಟಾರ್‌ಸೈಕಲ್","ಬೈಕ್"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],k:["ಸ್ಥಿರಾಂಕ"],A:["ಕಂಪನ ವಿಸ್ತಾರ"]},sb:["ಸರಳ ಆವರ್ತ","ಸ್ಪ್ರಿಂಗ್‌ಗೆ ದ್ರವ್ಯರಾಶಿ"],vdamp:["ಅವಮಂದ","ಪ್ರೇರಿತ"],vxva:["ವೇಗ ಮತ್ತು ವೇಗೋತ್ಕರ್ಷ"]}
}
});
})(window.TB);
