// Huygens' Principle & Wavefronts — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='huygens', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const MATS=[['air',1],['water',1.33],['glass',1.5],['diamond',2.42]];
const matOf=n=>{ const m=MATS.find(([,v])=>Math.abs(v-n)<0.015); return m?m[0]:null; };
const isRefl=p=>p.m==='↩';   // '↩' = wavefront meets a mirror; any other value = wavefront enters a new medium
const tint=n=>'rgba(90,170,255,'+(0.05+0.32*clamp((n-1)/1.5,0,1)).toFixed(3)+')';
TB.topic({
id:ID, subj:'phy', ord:11.25, short:"sin i ÷ sin r = v₁ ÷ v₂",
hint:["angle"],
route:[{re:"huygens|huyghens|wave ?fronts?|wavelets?|frentes? de onda|ond[ií]culas?|onditas", kw:'hb', s:30}],
formula:'sin i ÷ sin r = v₁ ÷ v₂ = n₂ ÷ n₁',
params:{ m:{l:'p.m',choice:['↘','↩']}, i:{l:'p.i',u:'°',min:0,max:80,step:1,kind:'angle'},
  n1:{l:'p.n1',u:'',min:1,max:2.5,step:0.01}, n2:{l:'p.n2',u:'',min:1,max:2.5,step:0.01}, lam:{l:'p.lam',u:'nm',min:380,max:750,step:1} },
examples:[
  {id:'pool',set:{m:'↘',i:40,n1:1,n2:1.33,lam:550}},
  {id:'mirror',set:{m:'↩',i:30,n1:1,n2:1,lam:550}},
  {id:'lab',set:{m:'↘',i:50,n1:1,n2:1.5,lam:532}},
  {id:'fibre',set:{m:'↘',i:60,n1:1.5,n2:1,lam:650}}
],
calc(p){ const refl=isRefl(p), si=Math.sin(p.i*RAD), s=p.n1*si/p.n2, tir=!refl&&s>1+1e-9, r=refl?p.i:tir?NaN:Math.asin(Math.min(1,s))/RAD;
  return {refl,si,s,tir,r,v1:3/p.n1,v2:3/p.n2,l2:refl?p.lam:p.lam*p.n1/p.n2,f:3000/p.lam,q:p.n2/p.n1,crit:p.n1>p.n2?Math.asin(p.n2/p.n1)/RAD:NaN}; },
vals(p,r,ex){ const v=[[tx('v.m'),tx(r.refl?'m.refl':'m.refr')],[tx('v.i'),fmt(p.i)+'°'],[tx(r.refl?'v.rl':'v.r'),r.tir?tx('v.tir'):fmt(r.r,1)+'°'],['v₁ = c ÷ n₁',fmt(r.v1,3)+' × 10⁸ m/s']];
  if(!r.refl) v.push(['v₂ = c ÷ n₂',fmt(r.v2,3)+' × 10⁸ m/s']);
  v.push(['λ₁',fmt(p.lam)+' nm']); if(!r.refl&&!r.tir) v.push(['λ₂',fmt(r.l2,1)+' nm']); v.push(['f',fmt(r.f,2)+' × 10¹⁴ Hz']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  const nm=n=>{ const m=matOf(n); return m?S('matN',{m:tx('mat.'+m),n:fmt(n)}):S('matX',{n:fmt(n)}); }, i=fmt(p.i), lam=fmt(p.lam);
  const w=S(ex.id==='pool'?'w_pool':ex.id==='lab'?'w_lab':'w_light');
  out.push(r.refl?S(ex.id==='mirror'?'refBath':'ref',{w,m1:nm(p.n1),i}):S('refr',{w,m1:nm(p.n1),m2:nm(p.n2),i}));
  out.push(S('wave'));
  if(r.refl){ out.push(S('rSame',{i}));
    out.push(S('rKeep',{lam}));
    out.push(S('rTry')); return out; }
  out.push(S('speed',{n1:fmt(p.n1),q1:eq(3/p.n1,fmt(r.v1,3)),v1:fmt(r.v1,3),n2:fmt(p.n2),q2:eq(3/p.n2,fmt(r.v2,3)),v2:fmt(r.v2,3)}));
  const v={n1:fmt(p.n1),i,n2:fmt(p.n2),s:fmt(r.s,3),r:fmt(r.r,1),c:fmt(r.crit,1)};
  if(r.tir) out.push(S('tir',v));
  else { out.push(S(p.i<0.5?'snell0':p.n2>p.n1?'snellT':p.n2<p.n1?'snellA':'snellS',v));
    out.push(S('wl',{lam,l2:fmt(r.l2,1)})); }
  if(ex.id==='lab') out.push(S('laser'));
  out.push(r.tir?S('tryTir',v):S('tryR'));
  return out; },
talk(p,r,ex){ const o={i:fmt(p.i),r:fmt(r.r,1),v1:fmt(r.v1,3),v2:fmt(r.v2,3),s:fmt(r.s,3),q:fmt(r.q,3),l1:fmt(p.lam),l2:fmt(r.l2,1),f:fmt(r.f,2),c:fmt(r.crit,1)};
  return [tx(r.refl?'t1l':r.tir?'t1t':'t1r',o), tx(r.refl?'t2l':r.tir?'t2t':'t2r',o), tx(r.refl||r.tir?'t3l':'t3',o), tx('t4.'+ex.id), tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, T=done?0:t, ink=THEME.ink, y0=290, x0=480, a=p.i*RAD, b=r.tir||r.refl?a:r.r*RAD;
  sky(c,W,H);
  // the two sides of the boundary
  c.fillStyle=tint(p.n1); c.fillRect(0,0,W,y0);
  if(r.refl){ const g=c.createLinearGradient(0,y0,0,H); g.addColorStop(0,'#cfd8dc'); g.addColorStop(1,'#78909c'); c.fillStyle=g; c.fillRect(0,y0,W,H-y0); }
  else { c.fillStyle=ex.id==='pool'?'rgba(30,136,229,0.35)':tint(p.n2); c.fillRect(0,y0,W,H-y0); }
  if(ex.id==='pool'&&!r.refl){ c.strokeStyle='rgba(255,255,255,0.25)'; c.lineWidth=2; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(0,y0+40+k*40); c.lineTo(W,y0+40+k*40); c.stroke(); } }
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(0,y0); c.lineTo(W,y0); c.stroke();
  c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,40); c.lineTo(x0,H-20); c.stroke(); c.restore();
  // travelling wavefronts: incident (gold), refracted (blue) or reflected (green); they join on the boundary
  const L1=46, L2=L1*(r.refl||r.tir?1:p.n1/p.n2), hw=150, ph=(T*36)%L1, ca=Math.cos(a), sa=Math.sin(a), cb=Math.cos(b), sb=Math.sin(b);
  const fronts=(dx,dy,wx,wy,hl,k,col,below)=>{ c.save(); c.beginPath(); if(below) c.rect(0,y0,W,H-y0); else c.rect(0,0,W,y0); c.clip(); c.strokeStyle=col; c.lineWidth=3; c.globalAlpha=0.85;
    for(let n=-14;n<=14;n++){ const s=(n*L1+ph)*k, cx=x0+dx*s, cy=y0+dy*s; c.beginPath(); c.moveTo(cx-wx*hl,cy-wy*hl); c.lineTo(cx+wx*hl,cy+wy*hl); c.stroke(); } c.restore(); };
  // incident: direction (sin i, cos i), fronts drawn only where they have not reached the boundary yet
  c.save(); c.beginPath(); c.rect(0,0,W,y0); c.clip(); c.strokeStyle=THEME.gold; c.lineWidth=3; c.globalAlpha=0.85;
  for(let n=-14;n<=14;n++){ const s=n*L1+ph, cx=x0+sa*s, cy=y0+ca*s; const P1=[cx-ca*hw,cy+sa*hw], P2=[cx+ca*hw,cy-sa*hw];
    c.beginPath(); c.moveTo(...P1); c.lineTo(...P2); c.stroke(); } c.restore();
  if(r.refl||r.tir) fronts(sb,-cb,cb,sb,hw,1,THEME.good,false);
  else fronts(sb,cb,cb,-sb,hw*cb/Math.max(ca,0.17),L2/L1,THEME.vel,true);
  // rays through the centre and the angles
  arrow(c,x0-sa*230,y0-ca*230,x0,y0,THEME.gold,null,3);
  if(r.refl||r.tir) arrow(c,x0,y0,x0+sb*210,y0-cb*210,THEME.good,null,3); else arrow(c,x0,y0,x0+sb*210,y0+cb*210,THEME.vel,null,3);
  c.strokeStyle=ink; c.lineWidth=2; if(p.i>0.5){ c.beginPath(); c.arc(x0,y0,58,-Math.PI/2-a,-Math.PI/2); c.stroke(); }
  label(c,'i = '+fmt(p.i)+'°',x0-62-60*sa,y0-92,THEME.gold,15);
  if(r.refl||r.tir) label(c,'r = '+fmt(p.i)+'°',x0+62+60*sb,y0-92,THEME.good,15); else label(c,'r = '+fmt(r.r,1)+'°',x0+50+60*sb,y0+96,THEME.vel,15);
  // Huygens' construction: wavefront AB, wavelets from points on AC, new wavefront CE (grows with time)
  const Lc=260, A=[x0-Lc/2,y0], C=[x0+Lc/2,y0], BC=Lc*sa, k=r.refl||r.tir?1:p.n1/p.n2, pr=done?1:clamp((T%7)/4.5,0,1);
  if(BC>10){
    const B=[C[0]-sa*BC*(1-pr),C[1]-ca*BC*(1-pr)], B0=[C[0]-sa*BC,C[1]-ca*BC];
    c.save(); c.setLineDash([7,5]); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(...A); c.lineTo(...B0); c.stroke(); c.restore();
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(B[0],B[1],6,0,7); c.fill();
    c.strokeStyle=r.refl||r.tir?THEME.good:THEME.vel; c.lineWidth=2;
    for(let j=0;j<4;j++){ const P=[A[0]+(C[0]-A[0])*j/4,y0], rad=k*BC*(pr-j/4); if(rad<=1) continue; c.globalAlpha=j?0.55:1; c.beginPath();
      if(r.refl||r.tir) c.arc(P[0],P[1],rad,Math.PI,2*Math.PI); else c.arc(P[0],P[1],rad,0,Math.PI); c.stroke(); }
    c.globalAlpha=1;
    const up=r.refl||r.tir?-1:1, ok=k*sa<=1+1e-9;
    if(pr>=0.999&&ok){ const rho=k*BC, E=[A[0]+sb*rho,y0+up*cb*rho]; c.strokeStyle=r.refl||r.tir?THEME.good:THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(...C); c.lineTo(...E); c.stroke();
      c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(...A); c.lineTo(...E); c.stroke(); c.setLineDash([]);
      label(c,'E',E[0]-14,E[1]+up*14,ink,14); label(c,tx('c.new'),E[0]-30,E[1]+up*40,r.refl||r.tir?THEME.good:THEME.vel,14); }
    label(c,'A',A[0]-12,y0+16*(r.refl||r.tir?1:-1),ink,14); label(c,'C',C[0]+12,y0+16*(r.refl||r.tir?1:-1),ink,14); label(c,'B',B0[0]-14,B0[1]-12,ink,14);
    label(c,tx('c.wl'),A[0]-70,y0+(r.refl||r.tir?-34:34),THEME.muted,13);
  } else label(c,tx('c.normal'),x0,y0+120,THEME.muted,15);
  if(r.tir) label(c,tx('c.tir'),x0,y0+70,THEME.fric,16);
  // media names
  const m1=matOf(p.n1), m2=matOf(p.n2);
  label(c,'n₁ = '+fmt(p.n1)+(m1?' · '+tx('mat.'+m1):''),14,y0-22,ink,15,'left');
  label(c,r.refl?tx('c.mirror'):'n₂ = '+fmt(p.n2)+(m2?' · '+tx('mat.'+m2):''),14,y0+24,ink,15,'left');
  if(ex.id==='lab') label(c,'⚠ '+tx('c.eye'),14,H-24,THEME.fric,14,'left');
  readout(c,r.refl?['r = i = '+fmt(p.i)+'°','AE = BC = v₁τ','λ = '+fmt(p.lam)+' nm']:
    ['n₁ sin i = n₂ sin r','sin r = '+fmt(r.s,3)+(r.tir?' > 1':''),r.tir?'r: —':'r = '+fmt(r.r,1)+'°','AE ÷ BC = v₂ ÷ v₁ = '+fmt(1/r.q,3)],W,10);
},
problems(p,r,ex){
  const n1=fmt(p.n1), n2=fmt(p.n2), I=fmt(p.i);
  const cur=r.refl?{from:true,q:tx('q1l',{i:I}),steps:[tx('s1l'),`r = i = ${I}°`],ans:`r = ${I}°`}
    :{from:true,q:tx('q1',{n1,n2,i:I}),steps:['n₁ sin i = n₂ sin r',`sin r = ${n1} × sin ${I}° ÷ ${n2} = ${fmt(r.s,3)}`].concat(r.tir?[tx('s1t')]:[`v₂ = c ÷ n₂ = 3 × 10⁸ ÷ ${n2} = ${fmt(r.v2,3)} × 10⁸ m/s`]),
      ans:r.tir?tx('a1t'):`r = ${fmt(r.r,1)}°, v₂ = ${fmt(r.v2,3)} × 10⁸ m/s`};
  const n2b=pick([1.33,1.5,1.6,2.42]), l2=pick([480,589,600,650]);
  const q2={q:tx('q2',{n:n2b,l:l2}),steps:['v = c ÷ n',`v = 3 × 10⁸ ÷ ${n2b} = ${fmt(3/n2b,3)} × 10⁸ m/s`,`λ = ${l2} ÷ ${n2b} = ${fmt(l2/n2b,1)} nm`],ans:`v = ${fmt(3/n2b,3)} × 10⁸ m/s, λ = ${fmt(l2/n2b,1)} nm`};
  const [v1,v2,i3]=pick([[3,2,30],[3,2.25,45],[2,3,20],[3,1.5,30],[3,2.25,30]]), s3=v2/v1*Math.sin(i3*RAD);
  const q3={q:tx('q3',{a:v1,b:v2,i:i3}),steps:['sin i ÷ sin r = v₁ ÷ v₂',`sin r = ${v2} ÷ ${v1} × sin ${i3}° = ${fmt(s3,3)}`],ans:`r = ${fmt(Math.asin(s3)/RAD,1)}°`};
  const i4=rint(20,70,5);
  const q4={q:tx('q4',{i:i4}),steps:[tx('s4a'),tx('s4b')],ans:`${i4}°`};
  const l5=pick([500,600,660]), n5=pick([1.33,1.5]);
  const q5={q:tx('q5',{l:l5,n:n5}),steps:[tx('s5'),`f = c ÷ λ = 3 × 10⁸ ÷ (${l5} × 10⁻⁹) = ${fmt(3000/l5,2)} × 10¹⁴ Hz`,`λ₂ = ${l5} ÷ ${n5} = ${fmt(l5/n5,1)} nm`],ans:`f = ${fmt(3000/l5,2)} × 10¹⁴ Hz, λ₂ = ${fmt(l5/n5,1)} nm`};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const K=x.KW||{};
  if(x.has(q,K.tir||[])||x.has(q,K.refr||[])) setP('m','↘',tx('m.refr')); else if(x.has(q,K.refl||[])) setP('m','↩',tx('m.refl'));
  const as=x.byKind('angle'); if(as[0]) setP('i',as[0].v);
  const lm=q.match(/(\d+(?:\.\d+)?)\s*(nm|nanom|नैनोमीटर|నానోమీటర్|நானோமீட்டர்|ನ್ಯಾನೋಮೀಟರ್)/); if(lm){ setP('lam',+lm[1]); const n=nums.find(n=>!n.kind&&n.v===+lm[1]); if(n) n.kind='used'; }
  // materials in the order they are named: the first is where the wave comes from
  const found=MATS.map(([m,n])=>{ let at=-1; ((K.mat||{})[m]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(at<0||i<at)) at=i; }); return {m,n,at}; }).filter(o=>o.at>=0).sort((a,b)=>a.at-b.at);
  const und=o=>tx('und.mat',{m:tx('mat.'+o.m),n:fmt(o.n)});
  if(found.length>=2){ setP('n1',found[0].n,'n₁: '+und(found[0])); setP('n2',found[1].n,'n₂: '+und(found[1])); }
  else if(found.length===1&&found[0].m!=='air'){ setP('n1',1,'n₁: '+tx('und.mat',{m:tx('mat.air'),n:'1'})); setP('n2',found[0].n,'n₂: '+und(found[0])); }
  const bare=nums.filter(n=>!n.kind&&n.v>=1&&n.v<=2.5); if(bare[0]&&found.length<2){ setP('n1',bare[0].v); bare[0].kind='used'; if(bare[1]){ setP('n2',bare[1].v); bare[1].kind='used'; } }
},
tests:[
  ["en","Huygens principle: sunlight goes from air into the water of a swimming pool at 40°","pool",{"m":"↘","i":40,"n1":1,"n2":1.33}],
  ["en","Huygens wavefront reflected by a bathroom mirror at 30 degrees","mirror",{"m":"↩","i":30}],
  ["en","secondary wavelets: a 532 nm laser goes from air into a glass block at 50° in the school lab","lab",{"m":"↘","i":50,"n1":1,"n2":1.5,"lam":532}],
  ["en","wavefront inside an optical fibre going from glass to air at 60°","fibre",{"m":"↘","i":60,"n1":1.5,"n2":1}],
  ["es","principio de Huygens: la luz del sol pasa del aire al agua de una piscina a 40°","pool",{"m":"↘","i":40,"n1":1,"n2":1.33}],
  ["es","frente de onda reflejado en el espejo del baño a 25°","mirror",{"m":"↩","i":25}],
  ["hi","हाइगेंस सिद्धांत: बाथरूम के दर्पण से तरंगाग्र का परावर्तन, कोण 30°","mirror",{"m":"↩","i":30}],
  ["hi","तरंगाग्र: स्कूल प्रयोगशाला में लेज़र हवा से काँच में 45° पर","lab",{"m":"↘","i":45,"n1":1,"n2":1.5}],
  ["te","హైగెన్స్ సూత్రం: సూర్యకాంతి గాలి నుంచి ఈత కొలను నీటిలోకి 40° వద్ద","pool",{"m":"↘","i":40,"n1":1,"n2":1.33}],
  ["te","తరంగాగ్రం: ఆప్టికల్ ఫైబర్‌లో గాజు నుంచి గాలికి 65°","fibre",{"m":"↘","i":65,"n1":1.5,"n2":1}],
  ["ta","ஹைஜென்ஸ் தத்துவம்: பள்ளி ஆய்வகத்தில் லேசர் காற்றிலிருந்து கண்ணாடிக்கு 50°","lab",{"m":"↘","i":50,"n1":1,"n2":1.5}],
  ["ta","அலைமுகப்பு: குளியலறை ஆடியில் எதிரொளிப்பு 35°","mirror",{"m":"↩","i":35}],
  ["kn","ಹೈಗನ್ಸ್ ತತ್ವ: ಆಪ್ಟಿಕಲ್ ಫೈಬರ್‌ನಲ್ಲಿ ಗಾಜಿನಿಂದ ಗಾಳಿಗೆ 60°","fibre",{"m":"↘","i":60,"n1":1.5,"n2":1}],
  ["kn","ತರಂಗಾಗ್ರ: ಗಾಳಿಯಿಂದ ಈಜುಕೊಳದ ನೀರಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು 40°","pool",{"m":"↘","i":40,"n1":1,"n2":1.33}]
],
i18n:{
 en:{
   "sw.matN":"{m} (index {n})","sw.matX":"a material of index {n}","sw.w_pool":"Sunlight","sw.w_lab":"A laser beam","sw.w_light":"Light","sw.refBath":"{w} travelling in {m1} hits a bathroom mirror at {i}° (measured from the normal, the line at right angles to the surface).","sw.ref":"{w} travelling in {m1} hits a mirror at {i}° (measured from the normal, the line at right angles to the surface).","sw.refr":"{w} travelling in {m1} reaches {m2} at {i}° (measured from the normal, the line at right angles to the surface). The index says how much a material slows light.","sw.wave":"A <b>wavefront</b> joins the parts of a wave that are in step. Huygens: every point on it sends out tiny ripples (<b>wavelets</b>), and the new wavefront is the line touching them all. Where the wave slows, the ripples are smaller, so the wavefront turns.","sw.rSame":"The wavelets spread back into the same material at the same speed, so the reflected wavefront leaves at <b>{i}°</b> too: angle in = angle out.","sw.rKeep":"Speed, wavelength ({lam} nm, nanometres) and colour all stay the same.","sw.rTry":"Try it: change the angle i and watch both angles stay equal.","sw.speed":"Light's speed is 3 ÷ {n1} {q1} {v1} in the first and 3 ÷ {n2} {q2} {v2} in the second (in hundreds of millions of m/s).","sw.tir":"Snell's rule gives sin r = {n1} × sin {i}° ÷ {n2} = {s}, but sin can never be more than 1 (\"sin\" is a calculator button that turns an angle into a number up to 1). So no light gets through: it all bounces back, <b>total internal reflection</b>. This happens above {c}°.","sw.snell0":"Snell's rule: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" is a calculator button that turns an angle into a number up to 1), so r = <b>{r}°</b>, straight on: light hitting square-on does not bend.","sw.snellT":"Snell's rule: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" is a calculator button that turns an angle into a number up to 1), so r = <b>{r}°</b>, bent towards the normal (slower light).","sw.snellA":"Snell's rule: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" is a calculator button that turns an angle into a number up to 1), so r = <b>{r}°</b>, bent away from the normal (faster light).","sw.snellS":"Snell's rule: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" is a calculator button that turns an angle into a number up to 1), so r = <b>{r}°</b>, not bent at all (same speed).","sw.wl":"The colour stays the same, but the wavelength changes: {lam} nm → {l2} nm (nanometres).","sw.laser":"Never look into a laser or point it at anyone.","sw.tryTir":"Try it: lower the angle i below {c}° and watch light escape into the second material.","sw.tryR":"Try it: raise the angle i and watch the angle of refraction r grow.",
  "name":"Huygens' Principle & Wavefronts",
  "fsub":"every point on a wavefront is a source of secondary wavelets; the new wavefront is the surface touching all of them. This gives the law of reflection (r = i) and Snell's law of refraction",
  "idea":"A wavefront joins all the points of a wave that are in step. Huygens said each point on it sends out small secondary wavelets at the wave's speed; a moment later the new wavefront is the line touching them all. Where the wave slows down, the wavelets are smaller, so the wavefront turns: that is refraction.",
  "p.m":"wavefront meets (↘ new medium · ↩ mirror)","p.i":"angle of incidence i","p.n1":"refractive index n₁","p.n2":"refractive index n₂","p.lam":"wavelength λ₁",
  "ex.pool":"🏊 Sunlight entering a swimming pool","ex.mirror":"🪞 Light reflected by a bathroom mirror","ex.lab":"🔬 Laser into a glass block in the school lab","ex.fibre":"🌐 Light inside an optical fibre",
  "v.m":"wavefront meets","m.refl":"a mirror (reflection)","m.refr":"a new medium (refraction)","v.i":"angle of incidence","v.r":"angle of refraction","v.rl":"angle of reflection","v.tir":"none: total internal reflection",
  "mat.air":"air","mat.water":"water","mat.glass":"glass","mat.diamond":"diamond",
  "t1r":"The wavefront meets the boundary at i = {i}°. Each point it touches sends wavelets into medium 2 at v₂ = {v2} × 10⁸ m/s instead of v₁ = {v1} × 10⁸ m/s, so the new wavefront leaves at r = {r}°.",
  "t1l":"The wavefront meets the mirror at i = {i}°. The wavelets spread back into the same medium at the same speed v₁ = {v1} × 10⁸ m/s, so the reflected wavefront leaves at r = i = {i}°.",
  "t1t":"Here sin r would be {s}, more than 1: the wavelets in medium 2 are too fast for any wavefront to touch them all. No refracted wave exists, and all the light is reflected (total internal reflection, beyond the critical angle {c}°).",
  "t2r":"Why Snell's law: while point B travels BC = v₁τ to the boundary, the wavelet from A grows to AE = v₂τ. Since sin i = BC ÷ AC and sin r = AE ÷ AC, sin i ÷ sin r = v₁ ÷ v₂ = n₂ ÷ n₁ = {q}.",
  "t2l":"Why r = i: in the same time τ, B travels BC = vτ and the wavelet from A grows to AE = vτ. The right-angled triangles ABC and AEC share AC and have BC = AE, so they are congruent and the angles are equal.",
  "t2t":"Total internal reflection happens only when the wave goes into a faster medium (n₁ > n₂) and i is bigger than the critical angle, where sin i_c = n₂ ÷ n₁.",
  "t3":"Ask: the frequency f = {f} × 10¹⁴ Hz does not change at the boundary, so what happens to the wavelength? (λ shrinks in the slower medium: {l1} nm → {l2} nm.)",
  "t3l":"Ask: does the wave's speed, wavelength or frequency change on reflection? (No: it stays in the same medium, λ = {l1} nm, f = {f} × 10¹⁴ Hz.)",
  "t4.pool":"Sunlight slows down in water (n = 1.33), so its wavefronts turn towards the normal. That is why a pool looks shallower than it is.",
  "t4.mirror":"A flat mirror turns every incoming wavefront through the same angle, so the reflected wavefronts stay flat and you see a sharp image.",
  "t4.lab":"Eye safety: never look into a laser beam or point it at anyone. Aim it only at the glass block and a screen, and watch the beam bend towards the normal inside the glass.",
  "t4.fibre":"Inside an optical fibre the light hits the glass wall at a large angle, beyond the critical angle, so it is totally reflected again and again and carries internet data for kilometres.",
  "t5":"Kinds of wavefront: a point source (a small bulb) gives spherical wavefronts; far away, as with sunlight, they become plane wavefronts; a line source gives cylindrical ones. Rays are always at right angles to the wavefronts.",
  "q1":"On the board: a plane wavefront goes from a medium with n₁ = {n1} into one with n₂ = {n2} at i = {i}°. Find the angle of refraction and the speed in the second medium.",
  "q1l":"On the board: a plane wavefront meets a flat mirror at i = {i}°. Using Huygens' construction, find the angle of reflection.",
  "s1l":"in time τ, BC = AE = vτ (same medium), so triangles ABC and AEC are congruent",
  "s1t":"sin r cannot be more than 1: no refracted wavefront",
  "a1t":"total internal reflection (no refraction)",
  "q2":"Light of wavelength {l} nm in air enters a material with n = {n}. Find its speed and its wavelength inside.",
  "q3":"A wave travels at {a} × 10⁸ m/s in medium 1 and {b} × 10⁸ m/s in medium 2. Its wavefront meets the boundary at i = {i}°. Find the angle of refraction.",
  "q4":"A plane wavefront meets a mirror at an angle of {i}° (angle of incidence). At what angle does the reflected wavefront leave the mirror?",
  "s4a":"in time τ the far end B moves BC = vτ while the wavelet from A grows to AE = vτ",
  "s4b":"triangles ABC and AEC are right-angled, share AC and have BC = AE, so the angles are equal",
  "q5":"Light of wavelength {l} nm in air enters water-like glass with n = {n}. Find its frequency and its wavelength inside.",
  "s5":"the frequency is set by the source, so it is the same in both media",
  "und.mat":"{m} (n = {n})",
  "c.new":"new wavefront","c.wl":"wavelets","c.normal":"i = 0: goes straight on","c.tir":"total internal reflection","c.mirror":"mirror","c.eye":"never look into the laser"
 },
 es:{
   "sw.matN":"{m} (índice {n})","sw.matX":"un material de índice {n}","sw.w_pool":"La luz del sol","sw.w_lab":"Un rayo láser","sw.w_light":"La luz","sw.refBath":"{w}, que viaja por {m1}, llega a un espejo de baño a {i}° (medido desde la normal, la línea perpendicular a la superficie).","sw.ref":"{w}, que viaja por {m1}, llega a un espejo a {i}° (medido desde la normal, la línea perpendicular a la superficie).","sw.refr":"{w}, que viaja por {m1}, llega a {m2} a {i}° (medido desde la normal, la línea perpendicular a la superficie). El índice dice cuánto frena un material a la luz.","sw.wave":"Un <b>frente de onda</b> une las partes de una onda que van al paso. Huygens: cada punto del frente lanza ondas diminutas (<b>ondículas</b>), y el nuevo frente es la línea que las toca a todas. Donde la onda se frena, las ondículas son más pequeñas, así que el frente gira.","sw.rSame":"Las ondículas vuelven al mismo material a la misma velocidad, así que el frente reflejado sale también a <b>{i}°</b>: ángulo de entrada = ángulo de salida.","sw.rKeep":"La velocidad, la longitud de onda ({lam} nm, nanómetros) y el color no cambian.","sw.rTry":"Pruébalo: cambia el ángulo i y mira cómo los dos ángulos siguen iguales.","sw.speed":"La velocidad de la luz es 3 ÷ {n1} {q1} {v1} en el primero y 3 ÷ {n2} {q2} {v2} en el segundo (en cientos de millones de m/s).","sw.tir":"La regla de Snell da sin r = {n1} × sin {i}° ÷ {n2} = {s}, pero sin nunca puede pasar de 1 (\"sin\" es un botón de la calculadora que convierte un ángulo en un número de hasta 1). Así que no pasa luz: toda rebota, <b>reflexión total interna</b>. Esto pasa por encima de {c}°.","sw.snell0":"Regla de Snell: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" es un botón de la calculadora que convierte un ángulo en un número de hasta 1), así que r = <b>{r}°</b>, sigue recta: la luz que llega de frente no se desvía.","sw.snellT":"Regla de Snell: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" es un botón de la calculadora que convierte un ángulo en un número de hasta 1), así que r = <b>{r}°</b>, se acerca a la normal (luz más lenta).","sw.snellA":"Regla de Snell: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" es un botón de la calculadora que convierte un ángulo en un número de hasta 1), así que r = <b>{r}°</b>, se aleja de la normal (luz más rápida).","sw.snellS":"Regla de Snell: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" es un botón de la calculadora que convierte un ángulo en un número de hasta 1), así que r = <b>{r}°</b>, no se desvía nada (misma velocidad).","sw.wl":"El color no cambia, pero la longitud de onda sí: {lam} nm → {l2} nm (nanómetros).","sw.laser":"Nunca mires a un láser ni lo apuntes a nadie.","sw.tryTir":"Pruébalo: baja el ángulo i por debajo de {c}° y mira cómo la luz escapa al segundo material.","sw.tryR":"Pruébalo: sube el ángulo i y mira cómo crece el ángulo de refracción r.",
  "name":"Principio de Huygens y frentes de onda",
  "fsub":"cada punto de un frente de onda es fuente de ondículas secundarias; el nuevo frente es la superficie que las toca a todas. De ahí salen la ley de la reflexión (r = i) y la ley de Snell de la refracción",
  "idea":"Un frente de onda une todos los puntos de una onda que van en fase. Huygens dijo que cada punto emite pequeñas ondículas secundarias a la velocidad de la onda; un instante después el nuevo frente es la línea que las toca a todas. Donde la onda va más lenta, las ondículas son más pequeñas y el frente gira: eso es la refracción.",
  "p.m":"el frente llega a (↘ otro medio · ↩ espejo)","p.i":"ángulo de incidencia i","p.n1":"índice de refracción n₁","p.n2":"índice de refracción n₂","p.lam":"longitud de onda λ₁",
  "ex.pool":"🏊 Luz del sol entrando en una piscina","ex.mirror":"🪞 Luz reflejada en el espejo del baño","ex.lab":"🔬 Láser en un bloque de vidrio en el laboratorio escolar","ex.fibre":"🌐 Luz dentro de una fibra óptica",
  "v.m":"el frente llega a","m.refl":"un espejo (reflexión)","m.refr":"otro medio (refracción)","v.i":"ángulo de incidencia","v.r":"ángulo de refracción","v.rl":"ángulo de reflexión","v.tir":"ninguno: reflexión total interna",
  "mat.air":"aire","mat.water":"agua","mat.glass":"vidrio","mat.diamond":"diamante",
  "t1r":"El frente de onda llega a la frontera con i = {i}°. Cada punto que toca envía ondículas al medio 2 a v₂ = {v2} × 10⁸ m/s en vez de v₁ = {v1} × 10⁸ m/s, así que el nuevo frente sale con r = {r}°.",
  "t1l":"El frente de onda llega al espejo con i = {i}°. Las ondículas vuelven al mismo medio a la misma velocidad v₁ = {v1} × 10⁸ m/s, así que el frente reflejado sale con r = i = {i}°.",
  "t1t":"Aquí sen r valdría {s}, más que 1: las ondículas del medio 2 son demasiado rápidas para que un frente las toque a todas. No hay onda refractada y toda la luz se refleja (reflexión total interna, por encima del ángulo crítico {c}°).",
  "t2r":"Por qué la ley de Snell: mientras el punto B recorre BC = v₁τ hasta la frontera, la ondícula de A crece hasta AE = v₂τ. Como sen i = BC ÷ AC y sen r = AE ÷ AC, sen i ÷ sen r = v₁ ÷ v₂ = n₂ ÷ n₁ = {q}.",
  "t2l":"Por qué r = i: en el mismo tiempo τ, B recorre BC = vτ y la ondícula de A crece hasta AE = vτ. Los triángulos rectángulos ABC y AEC comparten AC y tienen BC = AE, así que son iguales y los ángulos también.",
  "t2t":"La reflexión total interna solo ocurre cuando la onda pasa a un medio más rápido (n₁ > n₂) e i supera el ángulo crítico, con sen i_c = n₂ ÷ n₁.",
  "t3":"Pregunta: la frecuencia f = {f} × 10¹⁴ Hz no cambia en la frontera; ¿qué le pasa a la longitud de onda? (Se acorta en el medio más lento: {l1} nm → {l2} nm.)",
  "t3l":"Pregunta: ¿cambian la velocidad, la longitud de onda o la frecuencia al reflejarse? (No: sigue en el mismo medio, λ = {l1} nm, f = {f} × 10¹⁴ Hz.)",
  "t4.pool":"La luz del sol va más lenta en el agua (n = 1.33), así que sus frentes giran hacia la normal. Por eso una piscina parece menos honda de lo que es.",
  "t4.mirror":"Un espejo plano gira todos los frentes que llegan el mismo ángulo, así que los frentes reflejados siguen planos y ves una imagen nítida.",
  "t4.lab":"Seguridad para los ojos: nunca mires a un rayo láser ni apuntes a nadie. Apúntalo solo al bloque de vidrio y a una pantalla, y mira cómo el rayo se acerca a la normal dentro del vidrio.",
  "t4.fibre":"Dentro de una fibra óptica la luz choca con la pared de vidrio con un ángulo grande, por encima del crítico, así que se refleja totalmente una y otra vez y lleva datos de internet durante kilómetros.",
  "t5":"Tipos de frente: una fuente puntual (una bombilla pequeña) da frentes esféricos; muy lejos, como con la luz del sol, se vuelven planos; una fuente lineal da frentes cilíndricos. Los rayos son siempre perpendiculares a los frentes.",
  "q1":"En la pizarra: un frente de onda plano pasa de un medio con n₁ = {n1} a otro con n₂ = {n2} con i = {i}°. Halla el ángulo de refracción y la velocidad en el segundo medio.",
  "q1l":"En la pizarra: un frente de onda plano llega a un espejo plano con i = {i}°. Con la construcción de Huygens, halla el ángulo de reflexión.",
  "s1l":"en un tiempo τ, BC = AE = vτ (mismo medio), así que los triángulos ABC y AEC son iguales",
  "s1t":"sen r no puede ser mayor que 1: no hay frente refractado",
  "a1t":"reflexión total interna (no hay refracción)",
  "q2":"Luz de {l} nm en el aire entra en un material con n = {n}. Halla su velocidad y su longitud de onda dentro.",
  "q3":"Una onda va a {a} × 10⁸ m/s en el medio 1 y a {b} × 10⁸ m/s en el medio 2. Su frente llega a la frontera con i = {i}°. Halla el ángulo de refracción.",
  "q4":"Un frente de onda plano llega a un espejo con un ángulo de {i}° (ángulo de incidencia). ¿Con qué ángulo sale el frente reflejado?",
  "s4a":"en un tiempo τ el extremo B avanza BC = vτ mientras la ondícula de A crece hasta AE = vτ",
  "s4b":"los triángulos ABC y AEC son rectángulos, comparten AC y tienen BC = AE, así que los ángulos son iguales",
  "q5":"Luz de {l} nm en el aire entra en un vidrio con n = {n}. Halla su frecuencia y su longitud de onda dentro.",
  "s5":"la frecuencia la fija la fuente, así que es la misma en los dos medios",
  "und.mat":"{m} (n = {n})",
  "c.new":"nuevo frente","c.wl":"ondículas","c.normal":"i = 0: sigue recto","c.tir":"reflexión total interna","c.mirror":"espejo","c.eye":"no mires al láser"
 },
 hi:{
   "sw.matN":"{m} (अपवर्तनांक {n})","sw.matX":"अपवर्तनांक {n} वाला पदार्थ","sw.w_pool":"धूप","sw.w_lab":"एक लेज़र किरण","sw.w_light":"प्रकाश","sw.refBath":"{w} {m1} में चलते हुए बाथरूम के दर्पण पर {i}° पर पड़ता है (अभिलंब से मापा गया, सतह पर समकोण बनाने वाली रेखा)।","sw.ref":"{w} {m1} में चलते हुए एक दर्पण पर {i}° पर पड़ता है (अभिलंब से मापा गया, सतह पर समकोण बनाने वाली रेखा)।","sw.refr":"{w} {m1} में चलते हुए {m2} तक {i}° पर पहुँचता है (अभिलंब से मापा गया, सतह पर समकोण बनाने वाली रेखा)। अपवर्तनांक बताता है कि कोई पदार्थ प्रकाश को कितना धीमा करता है।","sw.wave":"<b>तरंगाग्र</b> तरंग के उन भागों को जोड़ता है जो एक ही क़दम पर हों। हाइगेंस: उस पर हर बिंदु छोटी लहरें (<b>तरंगिकाएँ</b>) भेजता है, और नया तरंगाग्र वह रेखा है जो उन सबको छूती है। जहाँ तरंग धीमी होती है, लहरें छोटी होती हैं, इसलिए तरंगाग्र मुड़ता है।","sw.rSame":"तरंगिकाएँ उसी चाल से उसी पदार्थ में वापस फैलती हैं, इसलिए परावर्तित तरंगाग्र भी <b>{i}°</b> पर निकलता है: आपतन कोण = परावर्तन कोण।","sw.rKeep":"चाल, तरंगदैर्घ्य ({lam} nm, नैनोमीटर) और रंग सब वही रहते हैं।","sw.rTry":"करके देखो: कोण i बदलो और दोनों कोणों को बराबर रहते देखो।","sw.speed":"प्रकाश की चाल पहले में 3 ÷ {n1} {q1} {v1} और दूसरे में 3 ÷ {n2} {q2} {v2} है (सौ मिलियन m/s की इकाई में)।","sw.tir":"स्नेल का नियम sin r = {n1} × sin {i}° ÷ {n2} = {s} देता है, पर sin कभी 1 से ज़्यादा नहीं हो सकता (\"sin\" कैलकुलेटर का एक बटन है जो कोण को 1 तक की संख्या में बदलता है)। इसलिए कोई प्रकाश पार नहीं जाता: सब वापस उछलता है, <b>पूर्ण आंतरिक परावर्तन</b>। यह {c}° से ऊपर होता है।","sw.snell0":"स्नेल का नियम: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" कैलकुलेटर का एक बटन है जो कोण को 1 तक की संख्या में बदलता है), इसलिए r = <b>{r}°</b>, सीधा: सामने से पड़ता प्रकाश नहीं मुड़ता।","sw.snellT":"स्नेल का नियम: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" कैलकुलेटर का एक बटन है जो कोण को 1 तक की संख्या में बदलता है), इसलिए r = <b>{r}°</b>, अभिलंब की ओर मुड़ा (धीमा प्रकाश)।","sw.snellA":"स्नेल का नियम: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" कैलकुलेटर का एक बटन है जो कोण को 1 तक की संख्या में बदलता है), इसलिए r = <b>{r}°</b>, अभिलंब से दूर मुड़ा (तेज़ प्रकाश)।","sw.snellS":"स्नेल का नियम: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" कैलकुलेटर का एक बटन है जो कोण को 1 तक की संख्या में बदलता है), इसलिए r = <b>{r}°</b>, बिल्कुल नहीं मुड़ा (वही चाल)।","sw.wl":"रंग वही रहता है, पर तरंगदैर्घ्य बदलता है: {lam} nm → {l2} nm (नैनोमीटर)।","sw.laser":"लेज़र में कभी मत देखो और न किसी पर उसे तानो।","sw.tryTir":"करके देखो: कोण i को {c}° से नीचे लाओ और प्रकाश को दूसरे पदार्थ में निकलते देखो।","sw.tryR":"करके देखो: कोण i बढ़ाओ और अपवर्तन कोण r बढ़ते देखो।",
  "name":"हाइगेंस का सिद्धांत और तरंगाग्र",
  "fsub":"तरंगाग्र का हर बिंदु द्वितीयक तरंगिकाओं का स्रोत है; नया तरंगाग्र वह पृष्ठ है जो उन सबको छूता है। इसी से परावर्तन का नियम (r = i) और अपवर्तन का स्नेल नियम निकलते हैं",
  "idea":"तरंगाग्र तरंग के उन सभी बिंदुओं को जोड़ता है जो एक ही कला में हैं। हाइगेंस के अनुसार उसका हर बिंदु तरंग की चाल से छोटी द्वितीयक तरंगिकाएँ भेजता है; क्षण भर बाद नया तरंगाग्र वह रेखा है जो उन सबको छूती है। जहाँ तरंग धीमी होती है, तरंगिकाएँ छोटी होती हैं और तरंगाग्र मुड़ जाता है: यही अपवर्तन है।",
  "p.m":"तरंगाग्र मिलता है (↘ नया माध्यम · ↩ दर्पण)","p.i":"आपतन कोण i","p.n1":"अपवर्तनांक n₁","p.n2":"अपवर्तनांक n₂","p.lam":"तरंगदैर्ध्य λ₁",
  "ex.pool":"🏊 तरणताल में प्रवेश करती धूप","ex.mirror":"🪞 बाथरूम के दर्पण से परावर्तित प्रकाश","ex.lab":"🔬 स्कूल प्रयोगशाला में काँच के गुटके में लेज़र","ex.fibre":"🌐 प्रकाशीय तंतु के भीतर प्रकाश",
  "v.m":"तरंगाग्र मिलता है","m.refl":"दर्पण से (परावर्तन)","m.refr":"नए माध्यम से (अपवर्तन)","v.i":"आपतन कोण","v.r":"अपवर्तन कोण","v.rl":"परावर्तन कोण","v.tir":"कोई नहीं: पूर्ण आंतरिक परावर्तन",
  "mat.air":"हवा","mat.water":"पानी","mat.glass":"काँच","mat.diamond":"हीरा",
  "t1r":"तरंगाग्र सीमा से i = {i}° पर मिलता है। वह जिस बिंदु को छूता है, वह माध्यम 2 में v₁ = {v1} × 10⁸ m/s के स्थान पर v₂ = {v2} × 10⁸ m/s से तरंगिकाएँ भेजता है, इसलिए नया तरंगाग्र r = {r}° पर निकलता है।",
  "t1l":"तरंगाग्र दर्पण से i = {i}° पर मिलता है। तरंगिकाएँ उसी माध्यम में उसी चाल v₁ = {v1} × 10⁸ m/s से लौटती हैं, इसलिए परावर्तित तरंगाग्र r = i = {i}° पर निकलता है।",
  "t1t":"यहाँ sin r = {s} होता, जो 1 से अधिक है: माध्यम 2 की तरंगिकाएँ इतनी तेज़ हैं कि कोई तरंगाग्र सबको नहीं छू सकता। कोई अपवर्तित तरंग नहीं बनती और पूरा प्रकाश परावर्तित होता है (पूर्ण आंतरिक परावर्तन, क्रांतिक कोण {c}° से आगे)।",
  "t2r":"स्नेल नियम क्यों: जब तक बिंदु B सीमा तक BC = v₁τ चलता है, A की तरंगिका AE = v₂τ तक बढ़ती है। चूँकि sin i = BC ÷ AC और sin r = AE ÷ AC, इसलिए sin i ÷ sin r = v₁ ÷ v₂ = n₂ ÷ n₁ = {q}।",
  "t2l":"r = i क्यों: उसी समय τ में B, BC = vτ चलता है और A की तरंगिका AE = vτ तक बढ़ती है। समकोण त्रिभुज A-B-C और A-E-C की भुजा AC साझा है और BC = AE, इसलिए वे सर्वांगसम हैं और कोण बराबर हैं।",
  "t2t":"पूर्ण आंतरिक परावर्तन तभी होता है जब तरंग तेज़ माध्यम में जाए (n₁ > n₂) और i क्रांतिक कोण से बड़ा हो, जहाँ sin i_c = n₂ ÷ n₁।",
  "t3":"पूछिए: सीमा पर आवृत्ति f = {f} × 10¹⁴ Hz नहीं बदलती, तो तरंगदैर्ध्य का क्या होगा? (धीमे माध्यम में घटता है: {l1} nm → {l2} nm।)",
  "t3l":"पूछिए: परावर्तन पर तरंग की चाल, तरंगदैर्ध्य या आवृत्ति बदलती है? (नहीं: वह उसी माध्यम में रहती है, λ = {l1} nm, f = {f} × 10¹⁴ Hz।)",
  "t4.pool":"पानी (n = 1.33) में धूप धीमी हो जाती है, इसलिए उसके तरंगाग्र अभिलंब की ओर मुड़ते हैं। इसी कारण तरणताल असल से कम गहरा दिखता है।",
  "t4.mirror":"समतल दर्पण हर आने वाले तरंगाग्र को एक ही कोण से मोड़ता है, इसलिए परावर्तित तरंगाग्र समतल रहते हैं और प्रतिबिंब स्पष्ट दिखता है।",
  "t4.lab":"आँखों की सुरक्षा: लेज़र किरण में कभी न देखें और किसी की ओर न करें। उसे केवल काँच के गुटके और पर्दे पर डालें, और देखें कि काँच के भीतर किरण अभिलंब की ओर मुड़ती है।",
  "t4.fibre":"प्रकाशीय तंतु के भीतर प्रकाश काँच की दीवार से बड़े कोण पर, क्रांतिक कोण से आगे टकराता है, इसलिए बार-बार पूर्ण परावर्तित होकर इंटरनेट के आँकड़े किलोमीटरों तक ले जाता है।",
  "t5":"तरंगाग्र के प्रकार: बिंदु स्रोत (छोटा बल्ब) गोलीय तरंगाग्र देता है; बहुत दूर, जैसे धूप में, वे समतल तरंगाग्र बन जाते हैं; रेखीय स्रोत बेलनाकार तरंगाग्र देता है। किरणें सदा तरंगाग्र के लंबवत होती हैं।",
  "q1":"बोर्ड पर: एक समतल तरंगाग्र n₁ = {n1} वाले माध्यम से n₂ = {n2} वाले माध्यम में i = {i}° पर जाता है। अपवर्तन कोण और दूसरे माध्यम में चाल ज्ञात कीजिए।",
  "q1l":"बोर्ड पर: एक समतल तरंगाग्र समतल दर्पण से i = {i}° पर मिलता है। हाइगेंस की रचना से परावर्तन कोण ज्ञात कीजिए।",
  "s1l":"समय τ में BC = AE = vτ (एक ही माध्यम), इसलिए त्रिभुज A-B-C और A-E-C सर्वांगसम हैं",
  "s1t":"sin r का मान 1 से अधिक नहीं हो सकता: कोई अपवर्तित तरंगाग्र नहीं",
  "a1t":"पूर्ण आंतरिक परावर्तन (अपवर्तन नहीं)",
  "q2":"हवा में {l} nm तरंगदैर्ध्य का प्रकाश n = {n} वाले पदार्थ में प्रवेश करता है। भीतर उसकी चाल और तरंगदैर्ध्य ज्ञात कीजिए।",
  "q3":"एक तरंग माध्यम 1 में {a} × 10⁸ m/s और माध्यम 2 में {b} × 10⁸ m/s से चलती है। उसका तरंगाग्र सीमा से i = {i}° पर मिलता है। अपवर्तन कोण ज्ञात कीजिए।",
  "q4":"एक समतल तरंगाग्र दर्पण से {i}° (आपतन कोण) पर मिलता है। परावर्तित तरंगाग्र किस कोण पर निकलता है?",
  "s4a":"समय τ में दूर का सिरा B, BC = vτ चलता है और A की तरंगिका AE = vτ तक बढ़ती है",
  "s4b":"त्रिभुज A-B-C और A-E-C समकोण हैं, AC साझा है और BC = AE, इसलिए कोण बराबर हैं",
  "q5":"हवा में {l} nm तरंगदैर्ध्य का प्रकाश n = {n} वाले काँच में प्रवेश करता है। भीतर उसकी आवृत्ति और तरंगदैर्ध्य ज्ञात कीजिए।",
  "s5":"आवृत्ति स्रोत तय करता है, इसलिए दोनों माध्यमों में वही रहती है",
  "und.mat":"{m} (n = {n})",
  "c.new":"नया तरंगाग्र","c.wl":"तरंगिकाएँ","c.normal":"i = 0: सीधा जाता है","c.tir":"पूर्ण आंतरिक परावर्तन","c.mirror":"दर्पण","c.eye":"लेज़र में कभी न देखें"
 },
 te:{
   "sw.matN":"{m} (వక్రీభవన గుణకం {n})","sw.matX":"వక్రీభవన గుణకం {n} గల పదార్థం","sw.w_pool":"సూర్యకాంతి","sw.w_lab":"ఒక లేజర్ కిరణం","sw.w_light":"కాంతి","sw.refBath":"{w}: ఇది ప్రయాణిస్తున్న పదార్థం {m1}; బాత్రూమ్ అద్దాన్ని {i}° వద్ద తాకుతుంది (లంబం నుంచి కొలిచినది: ఉపరితలానికి లంబకోణంలో ఉండే గీత).","sw.ref":"{w}: ఇది ప్రయాణిస్తున్న పదార్థం {m1}; ఒక అద్దాన్ని {i}° వద్ద తాకుతుంది (లంబం నుంచి కొలిచినది: ఉపరితలానికి లంబకోణంలో ఉండే గీత).","sw.refr":"{w}: ఇది ప్రయాణిస్తున్న పదార్థం {m1}; చేరే పదార్థం {m2}; కోణం {i}° (లంబం నుంచి కొలిచినది: ఉపరితలానికి లంబకోణంలో ఉండే గీత). పదార్థం కాంతిని ఎంత నెమ్మదింపజేస్తుందో గుణకం చెబుతుంది.","sw.wave":"<b>తరంగాగ్రం</b> తరంగంలో ఒకే అడుగులో ఉన్న భాగాలను కలుపుతుంది. హైగెన్స్: దాని మీద ప్రతి బిందువు చిన్న అలలను (<b>తరంగికలు</b>) పంపుతుంది, కొత్త తరంగాగ్రం వాటన్నిటినీ తాకే గీత. తరంగం నెమ్మదించిన చోట అలలు చిన్నవి, కాబట్టి తరంగాగ్రం తిరుగుతుంది.","sw.rSame":"తరంగికలు అదే వేగంతో అదే పదార్థంలోకి వెనక్కి వ్యాపిస్తాయి, కాబట్టి పరావర్తిత తరంగాగ్రం కూడా <b>{i}°</b> వద్ద బయలుదేరుతుంది: లోపలి కోణం = బయటి కోణం.","sw.rKeep":"వేగం, తరంగదైర్ఘ్యం ({lam} nm, నానోమీటర్లు), రంగు అన్నీ అలాగే ఉంటాయి.","sw.rTry":"ప్రయత్నించు: కోణం i మార్చి, రెండు కోణాలూ సమానంగా ఉండటం చూడు.","sw.speed":"కాంతి వేగం మొదటిదానిలో 3 ÷ {n1} {q1} {v1}, రెండోదానిలో 3 ÷ {n2} {q2} {v2} (వందల మిలియన్ల m/s లో).","sw.tir":"స్నెల్ నియమం sin r = {n1} × sin {i}° ÷ {n2} = {s} ఇస్తుంది, కానీ sin ఎప్పుడూ 1 కంటే ఎక్కువ కాదు (\"sin\" అనేది కోణాన్ని 1 వరకు ఉండే సంఖ్యగా మార్చే కాలిక్యులేటర్ బటన్). కాబట్టి కాంతి ఏదీ దాటదు: అంతా వెనక్కి ఎగురుతుంది, <b>సంపూర్ణ అంతర పరావర్తనం</b>. ఇది {c}° పైన జరుగుతుంది.","sw.snell0":"స్నెల్ నియమం: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" అనేది కోణాన్ని 1 వరకు ఉండే సంఖ్యగా మార్చే కాలిక్యులేటర్ బటన్), కాబట్టి r = <b>{r}°</b>, నేరుగా: ఎదురుగా తాకే కాంతి వంగదు.","sw.snellT":"స్నెల్ నియమం: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" అనేది కోణాన్ని 1 వరకు ఉండే సంఖ్యగా మార్చే కాలిక్యులేటర్ బటన్), కాబట్టి r = <b>{r}°</b>, లంబం వైపు వంగింది (నెమ్మదైన కాంతి).","sw.snellA":"స్నెల్ నియమం: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" అనేది కోణాన్ని 1 వరకు ఉండే సంఖ్యగా మార్చే కాలిక్యులేటర్ బటన్), కాబట్టి r = <b>{r}°</b>, లంబం నుంచి దూరంగా వంగింది (వేగమైన కాంతి).","sw.snellS":"స్నెల్ నియమం: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" అనేది కోణాన్ని 1 వరకు ఉండే సంఖ్యగా మార్చే కాలిక్యులేటర్ బటన్), కాబట్టి r = <b>{r}°</b>, అసలు వంగలేదు (అదే వేగం).","sw.wl":"రంగు అలాగే ఉంటుంది, కానీ తరంగదైర్ఘ్యం మారుతుంది: {lam} nm → {l2} nm (నానోమీటర్లు).","sw.laser":"లేజర్‌లోకి ఎప్పుడూ చూడవద్దు, దాన్ని ఎవరి వైపూ చూపవద్దు.","sw.tryTir":"ప్రయత్నించు: కోణం i ని {c}° కంటే తగ్గించి, కాంతి రెండో పదార్థంలోకి బయటపడటం చూడు.","sw.tryR":"ప్రయత్నించు: కోణం i పెంచి, వక్రీభవన కోణం r పెరగడం చూడు.",
  "name":"హైగెన్స్ సూత్రం, తరంగాగ్రాలు",
  "fsub":"తరంగాగ్రంపై ప్రతి బిందువు ద్వితీయ తరంగికలకు జనకం; వాటన్నింటినీ తాకే తలమే కొత్త తరంగాగ్రం. దీని నుంచే పరావర్తన నియమం (r = i), వక్రీభవన స్నెల్ నియమం వస్తాయి",
  "idea":"తరంగాగ్రం ఒకే దశలో ఉన్న తరంగ బిందువులన్నింటినీ కలుపుతుంది. హైగెన్స్ ప్రకారం దానిపై ప్రతి బిందువు తరంగ వడితో చిన్న ద్వితీయ తరంగికలను పంపుతుంది; క్షణం తర్వాత వాటన్నింటినీ తాకే రేఖే కొత్త తరంగాగ్రం. తరంగం నెమ్మదించిన చోట తరంగికలు చిన్నవి, కాబట్టి తరంగాగ్రం తిరుగుతుంది: అదే వక్రీభవనం.",
  "p.m":"తరంగాగ్రం చేరేది (↘ కొత్త యానకం · ↩ దర్పణం)","p.i":"పతన కోణం i","p.n1":"వక్రీభవన గుణకం n₁","p.n2":"వక్రీభవన గుణకం n₂","p.lam":"తరంగదైర్ఘ్యం λ₁",
  "ex.pool":"🏊 ఈత కొలనులోకి సూర్యకాంతి","ex.mirror":"🪞 స్నానాల గది దర్పణం నుంచి పరావర్తన కాంతి","ex.lab":"🔬 పాఠశాల ప్రయోగశాలలో గాజు దిమ్మెలోకి లేజర్","ex.fibre":"🌐 దృశా తంతువు లోపల కాంతి",
  "v.m":"తరంగాగ్రం చేరేది","m.refl":"దర్పణం (పరావర్తనం)","m.refr":"కొత్త యానకం (వక్రీభవనం)","v.i":"పతన కోణం","v.r":"వక్రీభవన కోణం","v.rl":"పరావర్తన కోణం","v.tir":"లేదు: సంపూర్ణాంతర పరావర్తనం",
  "mat.air":"గాలి","mat.water":"నీరు","mat.glass":"గాజు","mat.diamond":"వజ్రం",
  "t1r":"తరంగాగ్రం సరిహద్దును i = {i}° వద్ద చేరుతుంది. అది తాకే ప్రతి బిందువు యానకం 2 లోకి v₁ = {v1} × 10⁸ m/s బదులు v₂ = {v2} × 10⁸ m/s వడితో తరంగికలను పంపుతుంది, కాబట్టి కొత్త తరంగాగ్రం r = {r}° వద్ద వెళ్తుంది.",
  "t1l":"తరంగాగ్రం దర్పణాన్ని i = {i}° వద్ద చేరుతుంది. తరంగికలు అదే యానకంలోకి అదే వడి v₁ = {v1} × 10⁸ m/s తో తిరిగి వ్యాపిస్తాయి, కాబట్టి పరావర్తన తరంగాగ్రం r = i = {i}° వద్ద వెళ్తుంది.",
  "t1t":"ఇక్కడ sin r = {s} అవుతుంది, 1 కన్నా ఎక్కువ: యానకం 2 లోని తరంగికలు ఎంత వేగమంటే ఏ తరంగాగ్రమూ అన్నింటినీ తాకలేదు. వక్రీభవన తరంగం ఉండదు, కాంతి అంతా పరావర్తనం చెందుతుంది (సంపూర్ణాంతర పరావర్తనం, సందిగ్ధ కోణం {c}° దాటి).",
  "t2r":"స్నెల్ నియమం ఎందుకు: బిందువు B సరిహద్దు వరకు BC = v₁τ ప్రయాణించే లోపు A నుంచి తరంగిక AE = v₂τ వరకు పెరుగుతుంది. sin i = BC ÷ AC, sin r = AE ÷ AC కాబట్టి sin i ÷ sin r = v₁ ÷ v₂ = n₂ ÷ n₁ = {q}.",
  "t2l":"r = i ఎందుకు: అదే కాలం τ లో B, BC = vτ ప్రయాణిస్తుంది, A నుంచి తరంగిక AE = vτ వరకు పెరుగుతుంది. లంబకోణ త్రిభుజాలు A-B-C, A-E-C కు AC ఉమ్మడి, BC = AE, కాబట్టి అవి సర్వసమానాలు, కోణాలు సమానం.",
  "t2t":"తరంగం వేగవంతమైన యానకంలోకి (n₁ > n₂) వెళ్తూ i సందిగ్ధ కోణం కన్నా ఎక్కువైనప్పుడే సంపూర్ణాంతర పరావర్తనం జరుగుతుంది, ఇక్కడ sin i_c = n₂ ÷ n₁.",
  "t3":"అడగండి: సరిహద్దు వద్ద పౌనఃపున్యం f = {f} × 10¹⁴ Hz మారదు, మరి తరంగదైర్ఘ్యం ఏమవుతుంది? (నెమ్మది యానకంలో తగ్గుతుంది: {l1} nm → {l2} nm.)",
  "t3l":"అడగండి: పరావర్తనంలో తరంగ వడి, తరంగదైర్ఘ్యం లేదా పౌనఃపున్యం మారతాయా? (లేదు: అదే యానకంలో ఉంటుంది, λ = {l1} nm, f = {f} × 10¹⁴ Hz.)",
  "t4.pool":"నీటిలో (n = 1.33) సూర్యకాంతి నెమ్మదిస్తుంది, కాబట్టి తరంగాగ్రాలు లంబం వైపు తిరుగుతాయి. అందుకే కొలను ఉన్నదానికన్నా తక్కువ లోతుగా కనిపిస్తుంది.",
  "t4.mirror":"సమతల దర్పణం వచ్చే ప్రతి తరంగాగ్రాన్నీ ఒకే కోణంలో తిప్పుతుంది, కాబట్టి పరావర్తన తరంగాగ్రాలు సమతలంగానే ఉండి స్పష్టమైన ప్రతిబింబం కనిపిస్తుంది.",
  "t4.lab":"కంటి భద్రత: లేజర్ కిరణంలోకి ఎప్పుడూ చూడవద్దు, ఎవరి వైపూ చూపవద్దు. దాన్ని గాజు దిమ్మె, తెర మీదకే మళ్లించి, గాజు లోపల కిరణం లంబం వైపు వంగడం గమనించండి.",
  "t4.fibre":"దృశా తంతువు లోపల కాంతి గాజు గోడను పెద్ద కోణంలో, సందిగ్ధ కోణం దాటి తాకుతుంది, కాబట్టి పదే పదే సంపూర్ణంగా పరావర్తనం చెంది ఇంటర్నెట్ సమాచారాన్ని కిలోమీటర్ల దూరం తీసుకెళ్తుంది.",
  "t5":"తరంగాగ్రాల రకాలు: బిందు జనకం (చిన్న బల్బు) గోళాకార తరంగాగ్రాలు ఇస్తుంది; సూర్యకాంతిలా చాలా దూరంలో అవి సమతల తరంగాగ్రాలవుతాయి; రేఖా జనకం స్థూపాకార తరంగాగ్రాలు ఇస్తుంది. కిరణాలు ఎప్పుడూ తరంగాగ్రాలకు లంబంగా ఉంటాయి.",
  "q1":"బోర్డుపై: ఒక సమతల తరంగాగ్రం n₁ = {n1} యానకం నుంచి n₂ = {n2} యానకంలోకి i = {i}° వద్ద వెళ్తుంది. వక్రీభవన కోణం, రెండో యానకంలో వడి కనుక్కోండి.",
  "q1l":"బోర్డుపై: ఒక సమతల తరంగాగ్రం సమతల దర్పణాన్ని i = {i}° వద్ద చేరుతుంది. హైగెన్స్ నిర్మాణంతో పరావర్తన కోణం కనుక్కోండి.",
  "s1l":"కాలం τ లో BC = AE = vτ (అదే యానకం), కాబట్టి త్రిభుజాలు A-B-C, A-E-C సర్వసమానాలు",
  "s1t":"sin r విలువ 1 కన్నా ఎక్కువ కాదు: వక్రీభవన తరంగాగ్రం లేదు",
  "a1t":"సంపూర్ణాంతర పరావర్తనం (వక్రీభవనం లేదు)",
  "q2":"గాలిలో {l} nm తరంగదైర్ఘ్యం గల కాంతి n = {n} గల పదార్థంలోకి ప్రవేశిస్తుంది. లోపల దాని వడి, తరంగదైర్ఘ్యం కనుక్కోండి.",
  "q3":"ఒక తరంగం యానకం 1 లో {a} × 10⁸ m/s, యానకం 2 లో {b} × 10⁸ m/s వడితో ప్రయాణిస్తుంది. దాని తరంగాగ్రం సరిహద్దును i = {i}° వద్ద చేరుతుంది. వక్రీభవన కోణం కనుక్కోండి.",
  "q4":"ఒక సమతల తరంగాగ్రం దర్పణాన్ని {i}° (పతన కోణం) వద్ద చేరుతుంది. పరావర్తన తరంగాగ్రం ఏ కోణంలో వెళ్తుంది?",
  "s4a":"కాలం τ లో దూరపు కొన B, BC = vτ కదులుతుంది, A నుంచి తరంగిక AE = vτ వరకు పెరుగుతుంది",
  "s4b":"త్రిభుజాలు A-B-C, A-E-C లంబకోణ త్రిభుజాలు, AC ఉమ్మడి, BC = AE, కాబట్టి కోణాలు సమానం",
  "q5":"గాలిలో {l} nm తరంగదైర్ఘ్యం గల కాంతి n = {n} గల గాజులోకి ప్రవేశిస్తుంది. లోపల దాని పౌనఃపున్యం, తరంగదైర్ఘ్యం కనుక్కోండి.",
  "s5":"పౌనఃపున్యాన్ని జనకమే నిర్ణయిస్తుంది, కాబట్టి రెండు యానకాల్లోనూ అదే",
  "und.mat":"{m} (n = {n})",
  "c.new":"కొత్త తరంగాగ్రం","c.wl":"తరంగికలు","c.normal":"i = 0: నేరుగా వెళ్తుంది","c.tir":"సంపూర్ణాంతర పరావర్తనం","c.mirror":"దర్పణం","c.eye":"లేజర్‌లోకి చూడవద్దు"
 },
 ta:{
   "sw.matN":"{m} (ஒளிவிலகல் எண் {n})","sw.matX":"ஒளிவிலகல் எண் {n} உள்ள பொருள்","sw.w_pool":"சூரிய ஒளி","sw.w_lab":"ஒரு லேசர் கற்றை","sw.w_light":"ஒளி","sw.refBath":"{w}: அது பயணிக்கும் பொருள் {m1}; குளியலறைக் கண்ணாடியை {i}° கோணத்தில் தாக்குகிறது (செங்குத்துக்கோட்டிலிருந்து அளந்தது: பரப்புக்குச் செங்கோணத்தில் உள்ள கோடு).","sw.ref":"{w}: அது பயணிக்கும் பொருள் {m1}; ஒரு கண்ணாடியை {i}° கோணத்தில் தாக்குகிறது (செங்குத்துக்கோட்டிலிருந்து அளந்தது: பரப்புக்குச் செங்கோணத்தில் உள்ள கோடு).","sw.refr":"{w}: அது பயணிக்கும் பொருள் {m1}; சேரும் பொருள் {m2}; கோணம் {i}° (செங்குத்துக்கோட்டிலிருந்து அளந்தது: பரப்புக்குச் செங்கோணத்தில் உள்ள கோடு). ஒரு பொருள் ஒளியை எவ்வளவு மெதுவாக்குகிறது என்பதை எண் சொல்கிறது.","sw.wave":"<b>அலைமுகப்பு</b> ஒரு அலையில் ஒரே அடியில் உள்ள பகுதிகளை இணைக்கிறது. ஹைஜென்ஸ்: அதன் மேல் ஒவ்வொரு புள்ளியும் சிறு அலைகளை (<b>சிற்றலைகள்</b>) அனுப்புகிறது, புதிய அலைமுகப்பு அவை எல்லாவற்றையும் தொடும் கோடு. அலை மெதுவாகும் இடத்தில் சிற்றலைகள் சிறியவை, எனவே அலைமுகப்பு திரும்புகிறது.","sw.rSame":"சிற்றலைகள் அதே வேகத்தில் அதே பொருளுக்குள் திரும்பப் பரவுகின்றன, எனவே எதிரொளித்த அலைமுகப்பும் <b>{i}°</b> கோணத்தில் வெளியேறுகிறது: உள் கோணம் = வெளிக் கோணம்.","sw.rKeep":"வேகம், அலைநீளம் ({lam} nm, நானோமீட்டர்), நிறம் எல்லாம் மாறாமல் இருக்கின்றன.","sw.rTry":"முயன்று பார்: கோணம் i-ஐ மாற்றி, இரண்டு கோணங்களும் சமமாக இருப்பதைப் பார்.","sw.speed":"ஒளியின் வேகம் முதல் பொருளில் 3 ÷ {n1} {q1} {v1}, இரண்டாவதில் 3 ÷ {n2} {q2} {v2} (நூறு மில்லியன் m/s அலகில்).","sw.tir":"ஸ்நெல் விதி sin r = {n1} × sin {i}° ÷ {n2} = {s} தருகிறது, ஆனால் sin ஒருபோதும் 1-ஐவிட அதிகமாக முடியாது (\"sin\" என்பது கோணத்தை 1 வரையிலான எண்ணாக மாற்றும் கணிப்பான் பொத்தான்). எனவே எந்த ஒளியும் கடப்பதில்லை: எல்லாம் திரும்பித் தெறிக்கிறது, <b>முழு அக எதிரொளிப்பு</b>. இது {c}°-க்கு மேல் நடக்கிறது.","sw.snell0":"ஸ்நெல் விதி: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" என்பது கோணத்தை 1 வரையிலான எண்ணாக மாற்றும் கணிப்பான் பொத்தான்), எனவே r = <b>{r}°</b>, நேராக: நேருக்கு நேர் தாக்கும் ஒளி வளைவதில்லை.","sw.snellT":"ஸ்நெல் விதி: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" என்பது கோணத்தை 1 வரையிலான எண்ணாக மாற்றும் கணிப்பான் பொத்தான்), எனவே r = <b>{r}°</b>, செங்குத்துக்கோட்டை நோக்கி வளைந்தது (மெதுவான ஒளி).","sw.snellA":"ஸ்நெல் விதி: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" என்பது கோணத்தை 1 வரையிலான எண்ணாக மாற்றும் கணிப்பான் பொத்தான்), எனவே r = <b>{r}°</b>, செங்குத்துக்கோட்டிலிருந்து விலகி வளைந்தது (வேகமான ஒளி).","sw.snellS":"ஸ்நெல் விதி: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" என்பது கோணத்தை 1 வரையிலான எண்ணாக மாற்றும் கணிப்பான் பொத்தான்), எனவே r = <b>{r}°</b>, வளையவே இல்லை (அதே வேகம்).","sw.wl":"நிறம் மாறாது, ஆனால் அலைநீளம் மாறுகிறது: {lam} nm → {l2} nm (நானோமீட்டர்).","sw.laser":"லேசரை ஒருபோதும் உற்றுப் பார்க்காதே, யார் மீதும் அதைக் காட்டாதே.","sw.tryTir":"முயன்று பார்: கோணம் i-ஐ {c}°-க்குக் கீழே குறைத்து, ஒளி இரண்டாவது பொருளுக்குள் வெளியேறுவதைப் பார்.","sw.tryR":"முயன்று பார்: கோணம் i-ஐ உயர்த்தி, ஒளிவிலகல் கோணம் r வளர்வதைப் பார்.",
  "name":"ஹைஜென்ஸ் தத்துவம் மற்றும் அலைமுகப்புகள்",
  "fsub":"அலைமுகப்பின் ஒவ்வொரு புள்ளியும் இரண்டாம் நிலை சிற்றலைகளின் மூலம்; அவை அனைத்தையும் தொடும் பரப்பே புதிய அலைமுகப்பு. இதிலிருந்தே எதிரொளிப்பு விதி (r = i), ஒளிவிலகலின் ஸ்நெல் விதி கிடைக்கின்றன",
  "idea":"அலைமுகப்பு ஒரே கட்டத்திலுள்ள அலையின் எல்லாப் புள்ளிகளையும் இணைக்கிறது. ஹைஜென்ஸின்படி அதன் ஒவ்வொரு புள்ளியும் அலையின் வேகத்தில் சிறிய இரண்டாம் நிலை சிற்றலைகளை அனுப்புகிறது; சற்று நேரத்தில் அவை அனைத்தையும் தொடும் கோடே புதிய அலைமுகப்பு. அலை மெதுவாகும் இடத்தில் சிற்றலைகள் சிறியவை, எனவே அலைமுகப்பு திரும்புகிறது: அதுவே ஒளிவிலகல்.",
  "p.m":"அலைமுகப்பு சந்திப்பது (↘ புதிய ஊடகம் · ↩ ஆடி)","p.i":"படுகோணம் i","p.n1":"ஒளிவிலகல் எண் n₁","p.n2":"ஒளிவிலகல் எண் n₂","p.lam":"அலைநீளம் λ₁",
  "ex.pool":"🏊 நீச்சல் குளத்தில் நுழையும் சூரிய ஒளி","ex.mirror":"🪞 குளியலறை ஆடியில் எதிரொளிக்கும் ஒளி","ex.lab":"🔬 பள்ளி ஆய்வகத்தில் கண்ணாடிப் பட்டையில் லேசர்","ex.fibre":"🌐 ஒளி இழைக்குள் ஒளி",
  "v.m":"அலைமுகப்பு சந்திப்பது","m.refl":"ஆடி (எதிரொளிப்பு)","m.refr":"புதிய ஊடகம் (ஒளிவிலகல்)","v.i":"படுகோணம்","v.r":"விலகு கோணம்","v.rl":"எதிரொளிப்புக் கோணம்","v.tir":"இல்லை: முழு அக எதிரொளிப்பு",
  "mat.air":"காற்று","mat.water":"நீர்","mat.glass":"கண்ணாடி","mat.diamond":"வைரம்",
  "t1r":"அலைமுகப்பு எல்லையை i = {i}° இல் சந்திக்கிறது. அது தொடும் ஒவ்வொரு புள்ளியும் ஊடகம் 2 இல் v₁ = {v1} × 10⁸ m/s க்குப் பதிலாக v₂ = {v2} × 10⁸ m/s வேகத்தில் சிற்றலைகளை அனுப்புகிறது; எனவே புதிய அலைமுகப்பு r = {r}° இல் செல்கிறது.",
  "t1l":"அலைமுகப்பு ஆடியை i = {i}° இல் சந்திக்கிறது. சிற்றலைகள் அதே ஊடகத்தில் அதே வேகம் v₁ = {v1} × 10⁸ m/s இல் திரும்பப் பரவுவதால் எதிரொளித்த அலைமுகப்பு r = i = {i}° இல் செல்கிறது.",
  "t1t":"இங்கு sin r = {s} ஆகும், இது 1 ஐவிடப் பெரியது: ஊடகம் 2 இன் சிற்றலைகள் மிக வேகமானவை, எந்த அலைமுகப்பும் அனைத்தையும் தொட முடியாது. விலகிய அலை இல்லை, ஒளி முழுவதும் எதிரொளிக்கிறது (முழு அக எதிரொளிப்பு, மாறுநிலைக் கோணம் {c}° ஐத் தாண்டி).",
  "t2r":"ஸ்நெல் விதி ஏன்: புள்ளி B எல்லை வரை BC = v₁τ செல்லும் நேரத்தில், A இலிருந்து சிற்றலை AE = v₂τ வரை வளர்கிறது. sin i = BC ÷ AC, sin r = AE ÷ AC என்பதால் sin i ÷ sin r = v₁ ÷ v₂ = n₂ ÷ n₁ = {q}.",
  "t2l":"r = i ஏன்: அதே நேரம் τ இல் B, BC = vτ செல்கிறது; A இலிருந்து சிற்றலை AE = vτ வரை வளர்கிறது. செங்கோண முக்கோணங்கள் A-B-C, A-E-C க்கு AC பொது, BC = AE; எனவே அவை சர்வசமம், கோணங்கள் சமம்.",
  "t2t":"அலை வேகமான ஊடகத்துக்குச் (n₁ > n₂) சென்று i மாறுநிலைக் கோணத்தைவிடப் பெரிதாக இருக்கும்போது மட்டுமே முழு அக எதிரொளிப்பு நிகழ்கிறது; இங்கு sin i_c = n₂ ÷ n₁.",
  "t3":"கேளுங்கள்: எல்லையில் அதிர்வெண் f = {f} × 10¹⁴ Hz மாறுவதில்லை; அப்படியானால் அலைநீளத்துக்கு என்ன ஆகும்? (மெதுவான ஊடகத்தில் குறைகிறது: {l1} nm → {l2} nm.)",
  "t3l":"கேளுங்கள்: எதிரொளிப்பில் அலையின் வேகம், அலைநீளம் அல்லது அதிர்வெண் மாறுமா? (இல்லை: அதே ஊடகத்தில் உள்ளது, λ = {l1} nm, f = {f} × 10¹⁴ Hz.)",
  "t4.pool":"நீரில் (n = 1.33) சூரிய ஒளி மெதுவாவதால் அதன் அலைமுகப்புகள் செங்குத்துக்கோட்டை நோக்கித் திரும்புகின்றன. அதனால்தான் குளம் உண்மையைவிட ஆழம் குறைவாகத் தெரிகிறது.",
  "t4.mirror":"சமதள ஆடி வரும் ஒவ்வொரு அலைமுகப்பையும் ஒரே கோணத்தில் திருப்புகிறது; எனவே எதிரொளித்த அலைமுகப்புகள் தட்டையாகவே இருந்து தெளிவான பிம்பம் தெரிகிறது.",
  "t4.lab":"கண் பாதுகாப்பு: லேசர் கதிருக்குள் ஒருபோதும் பார்க்காதீர்கள், யார் மீதும் திருப்பாதீர்கள். அதைக் கண்ணாடிப் பட்டை, திரை மீது மட்டும் செலுத்தி, கண்ணாடிக்குள் கதிர் செங்குத்துக்கோட்டை நோக்கி வளைவதைக் கவனியுங்கள்.",
  "t4.fibre":"ஒளி இழைக்குள் ஒளி கண்ணாடிச் சுவரைப் பெரிய கோணத்தில், மாறுநிலைக் கோணத்தைத் தாண்டித் தாக்குவதால் மீண்டும் மீண்டும் முழுமையாக எதிரொளித்து இணையத் தரவைக் கிலோமீட்டர் கணக்கில் கொண்டு செல்கிறது.",
  "t5":"அலைமுகப்பு வகைகள்: புள்ளி மூலம் (சிறு விளக்கு) கோள அலைமுகப்புகளைத் தருகிறது; சூரிய ஒளி போல மிகத் தொலைவில் அவை சமதள அலைமுகப்புகள் ஆகின்றன; கோட்டு மூலம் உருளை அலைமுகப்புகளைத் தருகிறது. கதிர்கள் எப்போதும் அலைமுகப்புகளுக்குச் செங்குத்தானவை.",
  "q1":"பலகையில்: ஒரு சமதள அலைமுகப்பு n₁ = {n1} ஊடகத்திலிருந்து n₂ = {n2} ஊடகத்துக்கு i = {i}° இல் செல்கிறது. விலகு கோணத்தையும் இரண்டாம் ஊடகத்தில் வேகத்தையும் காண்க.",
  "q1l":"பலகையில்: ஒரு சமதள அலைமுகப்பு சமதள ஆடியை i = {i}° இல் சந்திக்கிறது. ஹைஜென்ஸ் வரைமுறையால் எதிரொளிப்புக் கோணம் காண்க.",
  "s1l":"நேரம் τ இல் BC = AE = vτ (அதே ஊடகம்), எனவே முக்கோணங்கள் A-B-C, A-E-C சர்வசமம்",
  "s1t":"sin r இன் மதிப்பு 1 ஐவிட அதிகமாக இருக்க முடியாது: விலகிய அலைமுகப்பு இல்லை",
  "a1t":"முழு அக எதிரொளிப்பு (விலகல் இல்லை)",
  "q2":"காற்றில் {l} nm அலைநீள ஒளி n = {n} உள்ள பொருளுக்குள் நுழைகிறது. உள்ளே அதன் வேகத்தையும் அலைநீளத்தையும் காண்க.",
  "q3":"ஒரு அலை ஊடகம் 1 இல் {a} × 10⁸ m/s, ஊடகம் 2 இல் {b} × 10⁸ m/s வேகத்தில் செல்கிறது. அதன் அலைமுகப்பு எல்லையை i = {i}° இல் சந்திக்கிறது. விலகு கோணம் காண்க.",
  "q4":"ஒரு சமதள அலைமுகப்பு ஆடியை {i}° (படுகோணம்) இல் சந்திக்கிறது. எதிரொளித்த அலைமுகப்பு எந்தக் கோணத்தில் செல்கிறது?",
  "s4a":"நேரம் τ இல் தொலை முனை B, BC = vτ நகர்கிறது; A இலிருந்து சிற்றலை AE = vτ வரை வளர்கிறது",
  "s4b":"முக்கோணங்கள் A-B-C, A-E-C செங்கோணமானவை, AC பொது, BC = AE; எனவே கோணங்கள் சமம்",
  "q5":"காற்றில் {l} nm அலைநீள ஒளி n = {n} உள்ள கண்ணாடிக்குள் நுழைகிறது. உள்ளே அதன் அதிர்வெண்ணையும் அலைநீளத்தையும் காண்க.",
  "s5":"அதிர்வெண்ணை மூலமே தீர்மானிக்கிறது, எனவே இரு ஊடகங்களிலும் அதுவே",
  "und.mat":"{m} (n = {n})",
  "c.new":"புதிய அலைமுகப்பு","c.wl":"சிற்றலைகள்","c.normal":"i = 0: நேராகச் செல்கிறது","c.tir":"முழு அக எதிரொளிப்பு","c.mirror":"ஆடி","c.eye":"லேசருக்குள் பார்க்காதீர்"
 },
 kn:{
   "sw.matN":"{m} (ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ {n})","sw.matX":"ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ {n} ಇರುವ ವಸ್ತು","sw.w_pool":"ಸೂರ್ಯನ ಬೆಳಕು","sw.w_lab":"ಒಂದು ಲೇಸರ್ ಕಿರಣ","sw.w_light":"ಬೆಳಕು","sw.refBath":"{w}: ಅದು ಸಾಗುತ್ತಿರುವ ವಸ್ತು {m1}; ಸ್ನಾನಗೃಹದ ಕನ್ನಡಿಯನ್ನು {i}° ನಲ್ಲಿ ತಾಕುತ್ತದೆ (ಲಂಬದಿಂದ ಅಳೆದದ್ದು: ಮೇಲ್ಮೈಗೆ ಲಂಬಕೋನದಲ್ಲಿರುವ ರೇಖೆ).","sw.ref":"{w}: ಅದು ಸಾಗುತ್ತಿರುವ ವಸ್ತು {m1}; ಒಂದು ಕನ್ನಡಿಯನ್ನು {i}° ನಲ್ಲಿ ತಾಕುತ್ತದೆ (ಲಂಬದಿಂದ ಅಳೆದದ್ದು: ಮೇಲ್ಮೈಗೆ ಲಂಬಕೋನದಲ್ಲಿರುವ ರೇಖೆ).","sw.refr":"{w}: ಅದು ಸಾಗುತ್ತಿರುವ ವಸ್ತು {m1}; ತಲುಪುವ ವಸ್ತು {m2}; ಕೋನ {i}° (ಲಂಬದಿಂದ ಅಳೆದದ್ದು: ಮೇಲ್ಮೈಗೆ ಲಂಬಕೋನದಲ್ಲಿರುವ ರೇಖೆ). ಒಂದು ವಸ್ತು ಬೆಳಕನ್ನು ಎಷ್ಟು ನಿಧಾನಿಸುತ್ತದೆ ಎಂದು ಸೂಚ್ಯಂಕ ಹೇಳುತ್ತದೆ.","sw.wave":"<b>ತರಂಗಾಗ್ರ</b> ತರಂಗದಲ್ಲಿ ಒಂದೇ ಹೆಜ್ಜೆಯಲ್ಲಿರುವ ಭಾಗಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ. ಹೈಗನ್ಸ್: ಅದರ ಮೇಲಿನ ಪ್ರತಿ ಬಿಂದು ಸಣ್ಣ ಅಲೆಗಳನ್ನು (<b>ತರಂಗಿಕೆಗಳು</b>) ಕಳುಹಿಸುತ್ತದೆ, ಹೊಸ ತರಂಗಾಗ್ರ ಅವೆಲ್ಲವನ್ನೂ ಮುಟ್ಟುವ ರೇಖೆ. ತರಂಗ ನಿಧಾನವಾಗುವಲ್ಲಿ ಅಲೆಗಳು ಚಿಕ್ಕವು, ಆದ್ದರಿಂದ ತರಂಗಾಗ್ರ ತಿರುಗುತ್ತದೆ.","sw.rSame":"ತರಂಗಿಕೆಗಳು ಅದೇ ವೇಗದಲ್ಲಿ ಅದೇ ವಸ್ತುವಿನೊಳಗೆ ಹಿಂದಕ್ಕೆ ಹರಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಫಲಿತ ತರಂಗಾಗ್ರವೂ <b>{i}°</b> ನಲ್ಲಿ ಹೊರಡುತ್ತದೆ: ಒಳಕೋನ = ಹೊರಕೋನ.","sw.rKeep":"ವೇಗ, ತರಂಗಾಂತರ ({lam} nm, ನ್ಯಾನೋಮೀಟರ್) ಮತ್ತು ಬಣ್ಣ ಎಲ್ಲವೂ ಹಾಗೆಯೇ ಇರುತ್ತವೆ.","sw.rTry":"ಪ್ರಯತ್ನಿಸು: ಕೋನ i ಬದಲಿಸಿ, ಎರಡೂ ಕೋನಗಳು ಸಮವಾಗಿರುವುದನ್ನು ನೋಡು.","sw.speed":"ಬೆಳಕಿನ ವೇಗ ಮೊದಲನೆಯದರಲ್ಲಿ 3 ÷ {n1} {q1} {v1}, ಎರಡನೆಯದರಲ್ಲಿ 3 ÷ {n2} {q2} {v2} (ನೂರು ಮಿಲಿಯನ್ m/s ಘಟಕದಲ್ಲಿ).","sw.tir":"ಸ್ನೆಲ್ ನಿಯಮ sin r = {n1} × sin {i}° ÷ {n2} = {s} ಕೊಡುತ್ತದೆ, ಆದರೆ sin ಎಂದೂ 1 ಕ್ಕಿಂತ ಹೆಚ್ಚಾಗದು (\"sin\" ಎಂಬುದು ಕೋನವನ್ನು 1 ರವರೆಗಿನ ಸಂಖ್ಯೆಯಾಗಿ ಬದಲಿಸುವ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ). ಆದ್ದರಿಂದ ಯಾವ ಬೆಳಕೂ ದಾಟುವುದಿಲ್ಲ: ಎಲ್ಲವೂ ಹಿಂದಕ್ಕೆ ಪುಟಿಯುತ್ತದೆ, <b>ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ</b>. ಇದು {c}° ಗಿಂತ ಮೇಲೆ ನಡೆಯುತ್ತದೆ.","sw.snell0":"ಸ್ನೆಲ್ ನಿಯಮ: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" ಎಂಬುದು ಕೋನವನ್ನು 1 ರವರೆಗಿನ ಸಂಖ್ಯೆಯಾಗಿ ಬದಲಿಸುವ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ), ಆದ್ದರಿಂದ r = <b>{r}°</b>, ನೇರವಾಗಿ: ಎದುರಿನಿಂದ ತಾಕುವ ಬೆಳಕು ಬಾಗುವುದಿಲ್ಲ.","sw.snellT":"ಸ್ನೆಲ್ ನಿಯಮ: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" ಎಂಬುದು ಕೋನವನ್ನು 1 ರವರೆಗಿನ ಸಂಖ್ಯೆಯಾಗಿ ಬದಲಿಸುವ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ), ಆದ್ದರಿಂದ r = <b>{r}°</b>, ಲಂಬದ ಕಡೆಗೆ ಬಾಗಿದೆ (ನಿಧಾನ ಬೆಳಕು).","sw.snellA":"ಸ್ನೆಲ್ ನಿಯಮ: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" ಎಂಬುದು ಕೋನವನ್ನು 1 ರವರೆಗಿನ ಸಂಖ್ಯೆಯಾಗಿ ಬದಲಿಸುವ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ), ಆದ್ದರಿಂದ r = <b>{r}°</b>, ಲಂಬದಿಂದ ದೂರಕ್ಕೆ ಬಾಗಿದೆ (ವೇಗದ ಬೆಳಕು).","sw.snellS":"ಸ್ನೆಲ್ ನಿಯಮ: sin r = {n1} × sin {i}° ÷ {n2} = {s} (\"sin\" ಎಂಬುದು ಕೋನವನ್ನು 1 ರವರೆಗಿನ ಸಂಖ್ಯೆಯಾಗಿ ಬದಲಿಸುವ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ), ಆದ್ದರಿಂದ r = <b>{r}°</b>, ಬಾಗಿಯೇ ಇಲ್ಲ (ಅದೇ ವೇಗ).","sw.wl":"ಬಣ್ಣ ಹಾಗೆಯೇ ಇರುತ್ತದೆ, ಆದರೆ ತರಂಗಾಂತರ ಬದಲಾಗುತ್ತದೆ: {lam} nm → {l2} nm (ನ್ಯಾನೋಮೀಟರ್).","sw.laser":"ಲೇಸರ್‌ನೊಳಗೆ ಎಂದೂ ನೋಡಬೇಡ, ಅದನ್ನು ಯಾರತ್ತಲೂ ತೋರಿಸಬೇಡ.","sw.tryTir":"ಪ್ರಯತ್ನಿಸು: ಕೋನ i ಅನ್ನು {c}° ಗಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ, ಬೆಳಕು ಎರಡನೇ ವಸ್ತುವಿನೊಳಗೆ ತಪ್ಪಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡು.","sw.tryR":"ಪ್ರಯತ್ನಿಸು: ಕೋನ i ಹೆಚ್ಚಿಸಿ, ವಕ್ರೀಭವನ ಕೋನ r ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "name":"ಹೈಗನ್ಸ್ ತತ್ವ ಮತ್ತು ತರಂಗಾಗ್ರಗಳು",
  "fsub":"ತರಂಗಾಗ್ರದ ಪ್ರತಿ ಬಿಂದುವೂ ದ್ವಿತೀಯಕ ತರಂಗಿಕೆಗಳ ಆಕರ; ಅವೆಲ್ಲವನ್ನೂ ಸ್ಪರ್ಶಿಸುವ ಮೇಲ್ಮೈಯೇ ಹೊಸ ತರಂಗಾಗ್ರ. ಇದರಿಂದಲೇ ಪ್ರತಿಫಲನ ನಿಯಮ (r = i) ಮತ್ತು ವಕ್ರೀಭವನದ ಸ್ನೆಲ್ ನಿಯಮ ದೊರೆಯುತ್ತವೆ",
  "idea":"ತರಂಗಾಗ್ರ ಒಂದೇ ಹಂತದಲ್ಲಿರುವ ತರಂಗದ ಎಲ್ಲ ಬಿಂದುಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ. ಹೈಗನ್ಸ್ ಪ್ರಕಾರ ಅದರ ಪ್ರತಿ ಬಿಂದುವೂ ತರಂಗದ ವೇಗದಲ್ಲಿ ಸಣ್ಣ ದ್ವಿತೀಯಕ ತರಂಗಿಕೆಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ; ಕ್ಷಣದ ನಂತರ ಅವೆಲ್ಲವನ್ನೂ ಸ್ಪರ್ಶಿಸುವ ರೇಖೆಯೇ ಹೊಸ ತರಂಗಾಗ್ರ. ತರಂಗ ನಿಧಾನವಾದಲ್ಲಿ ತರಂಗಿಕೆಗಳು ಚಿಕ್ಕವು, ಆದ್ದರಿಂದ ತರಂಗಾಗ್ರ ತಿರುಗುತ್ತದೆ: ಅದೇ ವಕ್ರೀಭವನ.",
  "p.m":"ತರಂಗಾಗ್ರ ತಲುಪುವುದು (↘ ಹೊಸ ಮಾಧ್ಯಮ · ↩ ಕನ್ನಡಿ)","p.i":"ಪತನ ಕೋನ i","p.n1":"ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n₁","p.n2":"ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n₂","p.lam":"ತರಂಗದೂರ λ₁",
  "ex.pool":"🏊 ಈಜುಕೊಳದೊಳಗೆ ಸೂರ್ಯನ ಬೆಳಕು","ex.mirror":"🪞 ಸ್ನಾನಗೃಹದ ಕನ್ನಡಿಯಿಂದ ಪ್ರತಿಫಲಿತ ಬೆಳಕು","ex.lab":"🔬 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಗಾಜಿನ ಬಿಲ್ಲೆಯೊಳಗೆ ಲೇಸರ್","ex.fibre":"🌐 ದೃಶ್ಯ ತಂತುವಿನೊಳಗೆ ಬೆಳಕು",
  "v.m":"ತರಂಗಾಗ್ರ ತಲುಪುವುದು","m.refl":"ಕನ್ನಡಿ (ಪ್ರತಿಫಲನ)","m.refr":"ಹೊಸ ಮಾಧ್ಯಮ (ವಕ್ರೀಭವನ)","v.i":"ಪತನ ಕೋನ","v.r":"ವಕ್ರೀಭವನ ಕೋನ","v.rl":"ಪ್ರತಿಫಲನ ಕೋನ","v.tir":"ಇಲ್ಲ: ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ",
  "mat.air":"ಗಾಳಿ","mat.water":"ನೀರು","mat.glass":"ಗಾಜು","mat.diamond":"ವಜ್ರ",
  "t1r":"ತರಂಗಾಗ್ರ ಗಡಿಯನ್ನು i = {i}° ನಲ್ಲಿ ತಲುಪುತ್ತದೆ. ಅದು ಸ್ಪರ್ಶಿಸುವ ಪ್ರತಿ ಬಿಂದುವೂ ಮಾಧ್ಯಮ 2 ಕ್ಕೆ v₁ = {v1} × 10⁸ m/s ಬದಲು v₂ = {v2} × 10⁸ m/s ವೇಗದಲ್ಲಿ ತರಂಗಿಕೆಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಹೊಸ ತರಂಗಾಗ್ರ r = {r}° ನಲ್ಲಿ ಹೊರಡುತ್ತದೆ.",
  "t1l":"ತರಂಗಾಗ್ರ ಕನ್ನಡಿಯನ್ನು i = {i}° ನಲ್ಲಿ ತಲುಪುತ್ತದೆ. ತರಂಗಿಕೆಗಳು ಅದೇ ಮಾಧ್ಯಮಕ್ಕೆ ಅದೇ ವೇಗ v₁ = {v1} × 10⁸ m/s ನಲ್ಲಿ ಹಿಂದಿರುಗಿ ಹರಡುವುದರಿಂದ ಪ್ರತಿಫಲಿತ ತರಂಗಾಗ್ರ r = i = {i}° ನಲ್ಲಿ ಹೊರಡುತ್ತದೆ.",
  "t1t":"ಇಲ್ಲಿ sin r = {s} ಆಗುತ್ತಿತ್ತು, ಇದು 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಮಾಧ್ಯಮ 2 ರ ತರಂಗಿಕೆಗಳು ಎಷ್ಟು ವೇಗವೆಂದರೆ ಯಾವ ತರಂಗಾಗ್ರವೂ ಎಲ್ಲವನ್ನೂ ಸ್ಪರ್ಶಿಸಲಾರದು. ವಕ್ರೀಭವಿತ ತರಂಗ ಇಲ್ಲ, ಬೆಳಕೆಲ್ಲ ಪ್ರತಿಫಲಿಸುತ್ತದೆ (ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ, ಕ್ರಾಂತಿ ಕೋನ {c}° ದಾಟಿ).",
  "t2r":"ಸ್ನೆಲ್ ನಿಯಮ ಏಕೆ: ಬಿಂದು B ಗಡಿಯವರೆಗೆ BC = v₁τ ಸಾಗುವಷ್ಟರಲ್ಲಿ A ಯಿಂದ ತರಂಗಿಕೆ AE = v₂τ ವರೆಗೆ ಬೆಳೆಯುತ್ತದೆ. sin i = BC ÷ AC ಮತ್ತು sin r = AE ÷ AC ಆದ್ದರಿಂದ sin i ÷ sin r = v₁ ÷ v₂ = n₂ ÷ n₁ = {q}.",
  "t2l":"r = i ಏಕೆ: ಅದೇ ಕಾಲ τ ದಲ್ಲಿ B, BC = vτ ಸಾಗುತ್ತದೆ; A ಯಿಂದ ತರಂಗಿಕೆ AE = vτ ವರೆಗೆ ಬೆಳೆಯುತ್ತದೆ. ಲಂಬಕೋನ ತ್ರಿಭುಜಗಳು A-B-C, A-E-C ಗೆ AC ಸಾಮಾನ್ಯ, BC = AE; ಆದ್ದರಿಂದ ಅವು ಸರ್ವಸಮ, ಕೋನಗಳು ಸಮ.",
  "t2t":"ತರಂಗ ವೇಗದ ಮಾಧ್ಯಮಕ್ಕೆ (n₁ > n₂) ಹೋಗುತ್ತಾ i ಕ್ರಾಂತಿ ಕೋನಕ್ಕಿಂತ ಹೆಚ್ಚಾದಾಗ ಮಾತ್ರ ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ ನಡೆಯುತ್ತದೆ; ಇಲ್ಲಿ sin i_c = n₂ ÷ n₁.",
  "t3":"ಕೇಳಿ: ಗಡಿಯಲ್ಲಿ ಆವೃತ್ತಿ f = {f} × 10¹⁴ Hz ಬದಲಾಗುವುದಿಲ್ಲ; ಹಾಗಾದರೆ ತರಂಗದೂರಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ನಿಧಾನ ಮಾಧ್ಯಮದಲ್ಲಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ: {l1} nm → {l2} nm.)",
  "t3l":"ಕೇಳಿ: ಪ್ರತಿಫಲನದಲ್ಲಿ ತರಂಗದ ವೇಗ, ತರಂಗದೂರ ಅಥವಾ ಆವೃತ್ತಿ ಬದಲಾಗುತ್ತದೆಯೇ? (ಇಲ್ಲ: ಅದೇ ಮಾಧ್ಯಮದಲ್ಲಿದೆ, λ = {l1} nm, f = {f} × 10¹⁴ Hz.)",
  "t4.pool":"ನೀರಿನಲ್ಲಿ (n = 1.33) ಸೂರ್ಯನ ಬೆಳಕು ನಿಧಾನವಾಗುವುದರಿಂದ ಅದರ ತರಂಗಾಗ್ರಗಳು ಲಂಬದ ಕಡೆಗೆ ತಿರುಗುತ್ತವೆ. ಅದಕ್ಕೇ ಈಜುಕೊಳ ನಿಜಕ್ಕಿಂತ ಕಡಿಮೆ ಆಳವಾಗಿ ಕಾಣುತ್ತದೆ.",
  "t4.mirror":"ಸಮತಲ ಕನ್ನಡಿ ಬರುವ ಪ್ರತಿ ತರಂಗಾಗ್ರವನ್ನೂ ಒಂದೇ ಕೋನದಲ್ಲಿ ತಿರುಗಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಪ್ರತಿಫಲಿತ ತರಂಗಾಗ್ರಗಳು ಸಮತಲವಾಗಿಯೇ ಉಳಿದು ಸ್ಪಷ್ಟ ಪ್ರತಿಬಿಂಬ ಕಾಣುತ್ತದೆ.",
  "t4.lab":"ಕಣ್ಣಿನ ಸುರಕ್ಷತೆ: ಲೇಸರ್ ಕಿರಣದೊಳಗೆ ಎಂದಿಗೂ ನೋಡಬೇಡಿ, ಯಾರ ಕಡೆಗೂ ತಿರುಗಿಸಬೇಡಿ. ಅದನ್ನು ಗಾಜಿನ ಬಿಲ್ಲೆ ಮತ್ತು ಪರದೆಯ ಮೇಲೆ ಮಾತ್ರ ಹಾಯಿಸಿ, ಗಾಜಿನೊಳಗೆ ಕಿರಣ ಲಂಬದ ಕಡೆಗೆ ಬಾಗುವುದನ್ನು ಗಮನಿಸಿ.",
  "t4.fibre":"ದೃಶ್ಯ ತಂತುವಿನೊಳಗೆ ಬೆಳಕು ಗಾಜಿನ ಗೋಡೆಗೆ ದೊಡ್ಡ ಕೋನದಲ್ಲಿ, ಕ್ರಾಂತಿ ಕೋನ ದಾಟಿ ಬಡಿಯುವುದರಿಂದ ಮತ್ತೆ ಮತ್ತೆ ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸಿ ಅಂತರ್ಜಾಲದ ದತ್ತಾಂಶವನ್ನು ಕಿಲೋಮೀಟರ್‌ಗಳಷ್ಟು ಒಯ್ಯುತ್ತದೆ.",
  "t5":"ತರಂಗಾಗ್ರದ ಬಗೆಗಳು: ಬಿಂದು ಆಕರ (ಸಣ್ಣ ಬಲ್ಬು) ಗೋಳೀಯ ತರಂಗಾಗ್ರ ನೀಡುತ್ತದೆ; ಸೂರ್ಯನ ಬೆಳಕಿನಂತೆ ಬಹಳ ದೂರದಲ್ಲಿ ಅವು ಸಮತಲ ತರಂಗಾಗ್ರಗಳಾಗುತ್ತವೆ; ರೇಖಾ ಆಕರ ಸಿಲಿಂಡರಾಕಾರದ ತರಂಗಾಗ್ರ ನೀಡುತ್ತದೆ. ಕಿರಣಗಳು ಯಾವಾಗಲೂ ತರಂಗಾಗ್ರಗಳಿಗೆ ಲಂಬ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಸಮತಲ ತರಂಗಾಗ್ರ n₁ = {n1} ಮಾಧ್ಯಮದಿಂದ n₂ = {n2} ಮಾಧ್ಯಮಕ್ಕೆ i = {i}° ನಲ್ಲಿ ಹೋಗುತ್ತದೆ. ವಕ್ರೀಭವನ ಕೋನ ಮತ್ತು ಎರಡನೇ ಮಾಧ್ಯಮದಲ್ಲಿ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1l":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಸಮತಲ ತರಂಗಾಗ್ರ ಸಮತಲ ಕನ್ನಡಿಯನ್ನು i = {i}° ನಲ್ಲಿ ತಲುಪುತ್ತದೆ. ಹೈಗನ್ಸ್ ರಚನೆಯಿಂದ ಪ್ರತಿಫಲನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1l":"ಕಾಲ τ ದಲ್ಲಿ BC = AE = vτ (ಅದೇ ಮಾಧ್ಯಮ), ಆದ್ದರಿಂದ ತ್ರಿಭುಜಗಳು A-B-C, A-E-C ಸರ್ವಸಮ",
  "s1t":"sin r ಮೌಲ್ಯ 1 ಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಲಾರದು: ವಕ್ರೀಭವಿತ ತರಂಗಾಗ್ರ ಇಲ್ಲ",
  "a1t":"ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ (ವಕ್ರೀಭವನ ಇಲ್ಲ)",
  "q2":"ಗಾಳಿಯಲ್ಲಿ {l} nm ತರಂಗದೂರದ ಬೆಳಕು n = {n} ಇರುವ ವಸ್ತುವಿನೊಳಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ. ಒಳಗೆ ಅದರ ವೇಗ ಮತ್ತು ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ತರಂಗ ಮಾಧ್ಯಮ 1 ರಲ್ಲಿ {a} × 10⁸ m/s, ಮಾಧ್ಯಮ 2 ರಲ್ಲಿ {b} × 10⁸ m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ಅದರ ತರಂಗಾಗ್ರ ಗಡಿಯನ್ನು i = {i}° ನಲ್ಲಿ ತಲುಪುತ್ತದೆ. ವಕ್ರೀಭವನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಸಮತಲ ತರಂಗಾಗ್ರ ಕನ್ನಡಿಯನ್ನು {i}° (ಪತನ ಕೋನ) ನಲ್ಲಿ ತಲುಪುತ್ತದೆ. ಪ್ರತಿಫಲಿತ ತರಂಗಾಗ್ರ ಯಾವ ಕೋನದಲ್ಲಿ ಹೊರಡುತ್ತದೆ?",
  "s4a":"ಕಾಲ τ ದಲ್ಲಿ ದೂರದ ತುದಿ B, BC = vτ ಸಾಗುತ್ತದೆ; A ಯಿಂದ ತರಂಗಿಕೆ AE = vτ ವರೆಗೆ ಬೆಳೆಯುತ್ತದೆ",
  "s4b":"ತ್ರಿಭುಜಗಳು A-B-C, A-E-C ಲಂಬಕೋನ ತ್ರಿಭುಜಗಳು, AC ಸಾಮಾನ್ಯ, BC = AE; ಆದ್ದರಿಂದ ಕೋನಗಳು ಸಮ",
  "q5":"ಗಾಳಿಯಲ್ಲಿ {l} nm ತರಂಗದೂರದ ಬೆಳಕು n = {n} ಇರುವ ಗಾಜಿನೊಳಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ. ಒಳಗೆ ಅದರ ಆವೃತ್ತಿ ಮತ್ತು ತರಂಗದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ಆವೃತ್ತಿಯನ್ನು ಆಕರವೇ ನಿರ್ಧರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಮಾಧ್ಯಮಗಳಲ್ಲಿ ಅದೇ",
  "und.mat":"{m} (n = {n})",
  "c.new":"ಹೊಸ ತರಂಗಾಗ್ರ","c.wl":"ತರಂಗಿಕೆಗಳು","c.normal":"i = 0: ನೇರವಾಗಿ ಸಾಗುತ್ತದೆ","c.tir":"ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ","c.mirror":"ಕನ್ನಡಿ","c.eye":"ಲೇಸರ್ ಒಳಗೆ ನೋಡಬೇಡಿ"
 }
},
kw:{
  en:{law:["huygens","wavefront","wave front","secondary wavelet","wavelets","plane wavefront","spherical wavefront"],
    ex:{pool:["swimming pool","pool"],mirror:["bathroom mirror","bathroom","plane mirror","flat mirror"],lab:["glass block","school lab"],fibre:["optical fibre","optical fiber","fibre","fiber"]},
    param:{i:["angle"],lam:["wavelength"]},hb:["huygens","wavefront","wave front","wavelet"],
    mat:{air:[" air"],water:["water"],glass:["glass"],diamond:["diamond"]},
    tir:["total internal"],refr:["refract","enters","goes from","into the","into a"],refl:["reflect","mirror"]},
  es:{law:["huygens","frente de onda","frentes de onda","ondícula","ondículas"],
    ex:{pool:["piscina","alberca"],mirror:["espejo del baño","baño","espejo plano"],lab:["bloque de vidrio","laboratorio"],fibre:["fibra óptica","fibra"]},
    param:{i:["ángulo"],lam:["longitud de onda"]},hb:["huygens","frente de onda","frentes de onda","ondícula"],
    mat:{air:["aire"],water:["agua"],glass:["vidrio","cristal"],diamond:["diamante"]},
    tir:["reflexión total"],refr:["refrac","entra en","pasa del","pasa de"],refl:["reflej","reflexión","espejo"]},
  hi:{law:["हाइगेंस","हाइगेन्स","तरंगाग्र","द्वितीयक तरंगिका","तरंगिका"],
    ex:{pool:["तरणताल","तरण-ताल","स्विमिंग पूल"],mirror:["बाथरूम","समतल दर्पण"],lab:["प्रयोगशाला","काँच का गुटका"],fibre:["प्रकाशीय तंतु","फाइबर","ऑप्टिकल"]},
    param:{i:["कोण"],lam:["तरंगदैर्ध्य"]},hb:["हाइगेंस","हाइगेन्स","तरंगाग्र","तरंगिका"],
    mat:{air:["हवा","वायु"],water:["पानी","जल"],glass:["काँच","कांच"],diamond:["हीरा","हीरे"]},
    tir:["पूर्ण आंतरिक"],refr:["अपवर्तन","प्रवेश"],refl:["परावर्तन","परावर्तित","दर्पण"]},
  te:{law:["హైగెన్స్","తరంగాగ్ర","ద్వితీయ తరంగిక","తరంగిక"],
    ex:{pool:["ఈత కొలను","స్విమ్మింగ్ పూల్"],mirror:["స్నానాల గది","సమతల దర్పణ"],lab:["ప్రయోగశాల","గాజు దిమ్మె"],fibre:["దృశా తంతు","ఫైబర్","ఆప్టికల్"]},
    param:{i:["కోణం"],lam:["తరంగదైర్ఘ్య"]},hb:["హైగెన్స్","తరంగాగ్ర","తరంగిక"],
    mat:{air:["గాలి"],water:["నీరు","నీటి","నీళ్ళ"],glass:["గాజు"],diamond:["వజ్ర"]},
    tir:["సంపూర్ణాంతర"],refr:["వక్రీభవన","లోకి"],refl:["పరావర్తన","దర్పణ","అద్దం"]},
  ta:{law:["ஹைஜென்ஸ்","ஹைகென்ஸ்","அலைமுகப்பு","அலை முகப்பு","சிற்றலை"],
    ex:{pool:["நீச்சல் குளம்"],mirror:["குளியலறை","சமதள ஆடி"],lab:["ஆய்வக","கண்ணாடிப் பட்டை"],fibre:["ஒளி இழை","ஃபைபர்","ஆப்டிகல்"]},
    param:{i:["கோணம்"],lam:["அலைநீளம்"]},hb:["ஹைஜென்ஸ்","ஹைகென்ஸ்","அலைமுகப்பு","அலை முகப்பு","சிற்றலை"],
    mat:{air:["காற்ற"],water:["நீர்","தண்ணீர்"],glass:["கண்ணாடி"],diamond:["வைர"]},
    tir:["முழு அக"],refr:["விலகல்","நுழை"],refl:["எதிரொளி","ஆடி"]},
  kn:{law:["ಹೈಗನ್ಸ್","ಹೈಗೆನ್ಸ್","ತರಂಗಾಗ್ರ","ದ್ವಿತೀಯಕ ತರಂಗಿಕೆ","ತರಂಗಿಕೆ"],
    ex:{pool:["ಈಜುಕೊಳ"],mirror:["ಸ್ನಾನಗೃಹ","ಸಮತಲ ಕನ್ನಡಿ"],lab:["ಪ್ರಯೋಗಾಲಯ","ಗಾಜಿನ ಬಿಲ್ಲೆ"],fibre:["ದೃಶ್ಯ ತಂತು","ಫೈಬರ್","ಆಪ್ಟಿಕಲ್"]},
    param:{i:["ಕೋನ"],lam:["ತರಂಗದೂರ"]},hb:["ಹೈಗನ್ಸ್","ಹೈಗೆನ್ಸ್","ತರಂಗಾಗ್ರ","ತರಂಗಿಕೆ"],
    mat:{air:["ಗಾಳಿ"],water:["ನೀರು","ನೀರಿನ","ನೀರಿಗೆ"],glass:["ಗಾಜು","ಗಾಜಿನ"],diamond:["ವಜ್ರ"]},
    tir:["ಪೂರ್ಣ ಆಂತರಿಕ"],refr:["ವಕ್ರೀಭವನ","ಪ್ರವೇಶ"],refl:["ಪ್ರತಿಫಲನ","ಪ್ರತಿಫಲಿತ","ಕನ್ನಡಿ"]}
}
});
})(window.TB);
