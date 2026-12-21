// Bernoulli's Principle & Fluid Flow (A₁v₁ = A₂v₂) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='bernoulli', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, RHO={hose:1000,wing:1.2,atomiser:1.2,river:1000};
const IDS=['hose','wing','atomiser','river'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'hose';
const pf=x=>Math.abs(x)>=1000?fmt(x/1000)+' kPa':fmt(x)+' Pa';
const AREA_RE=/(\d+(?:\.\d+)?)\s*(cm²|cm2|cm\^2|sq\.? ?cm|m²|m2|m\^2|sq\.? ?m|square (?:cm|centimet|met)|cent[ií]metros cuadrados|metros cuadrados|वर्ग (?:सेमी|मीटर)|చదరపు (?:సెం|మీ)|சதுர (?:செ|மீ)|ಚದರ (?:ಸೆಂ|ಮೀ))/g;
TB.topic({
id:ID, subj:'phy', ord:5.7, short:"A₁v₁ = A₂v₂",
hint:[],
route:[{kw:'bb', s:30}],   // Bernoulli words beat Pressure's "cm²" boost and Archimedes' fluid words
formula:'A₁v₁ = A₂v₂ · P₁ − P₂ = ½ρ(v₂² − v₁²)',
params:{ A1:{l:'p.A1',u:'cm²',min:0.05,max:500000,step:0.05}, A2:{l:'p.A2',u:'cm²',min:0.05,max:500000,step:0.05}, v1:{l:'p.v1',u:'m/s',min:0.05,max:100,step:0.05,kind:'speed'} },
examples:[
  {id:'hose',set:{A1:2.8,A2:0.5,v1:1.5}},
  {id:'wing',set:{A1:100,A2:80,v1:70}},
  {id:'atomiser',set:{A1:1,A2:0.1,v1:3}},
  {id:'river',set:{A1:300000,A2:120000,v1:0.8}}
],
calc(p){ const v2=p.A2>0?p.v1*p.A1/p.A2:0; return {v2,Q:p.A1*1e-4*p.v1*1000}; },   // Q in L/s
full(p,ex){ const id=idOf(ex), rho=RHO[id], r=this.calc(p), dp=0.5*rho*(r.v2*r.v2-p.v1*p.v1);
  const x=id==='hose'?r.v2*Math.sqrt(2/G):id==='wing'?dp:id==='atomiser'?dp/(800*G)*100:dp/(1000*G)*100; return Object.assign(r,{id,rho,dp,x}); },
vals(p,r0,ex){ const r=this.full(p,ex), xd=r.id==='wing'?fmt(r.x)+' N':r.id==='hose'?fmt(r.x)+' m':fmt(r.x)+' cm';
  return [[tx('v.v2'),fmt(r.v2)+' m/s'],[tx('v.Q'),fmt(r.Q,r.Q<0.01?5:undefined)+' L/s'],[tx('v.rho'),fmt(r.rho)+' kg/m³'],[tx('v.dp'),pf(r.dp)],[tx('x.'+r.id),xd]]; },
simple(p,r0,ex){ const r=this.full(p,ex), id=r.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const big=id==='river', ar=a=>big?fmt(a/1e4)+' m²':fmt(a)+' cm²', A1=ar(p.A1), A2=ar(p.A2), v1=fmt(p.v1), v2=r.v2>0&&r.v2<0.01?fmt(r.v2,1-Math.floor(Math.log10(r.v2))):fmt(r.v2), wat=r.rho>100, fl=wat?'water':'air';
  out.push({hose:`Water flows at ${v1} m/s (metres every second) along a hose with an opening of ${A1} (square centimetres), then out through a nozzle of ${A2}.`,
    wing:`Air meets a wing at ${v1} m/s (metres every second). Over the curved top its path is squeezed, as if from ${A1} down to ${A2} (square centimetres).`,
    atomiser:`Squeezing a perfume bulb pushes air at ${v1} m/s (metres every second) through a tube of ${A1} (square centimetres), then a narrow neck of ${A2}.`,
    river:`A river flows at ${v1} m/s (metres every second) where its cross-section (the area of water you would cut through) is ${A1}, then a narrow part of only ${A2}.`}[id]);
  out.push(`The ${fl} cannot pile up, so the same amount passes every part each second: where the way is <b>narrower</b>, it must go <b>faster</b>. And faster ${fl} has <b>lower pressure</b> (Bernoulli's principle).`);
  out.push(`Speed in the second part = ${v1} × ${A1.split(' ')[0]} ÷ ${A2.split(' ')[0]} ${eq(p.v1*p.A1/p.A2,v2)} <b>${v2} m/s</b>`+(p.A2>p.A1?`: slower, because this part is wider.`:p.A2===p.A1?`: the same, because both parts are equally wide.`:`.`));
  const lim=wat?50:300;
  if(r.v2>lim) out.push(`${v2} m/s is far faster than ${wat?'any real water flow':'real air flow here (sound travels at about 340 m/s)'}: just a what-if, so the pressure rule no longer works here.`);
  else { const dp=pf(Math.abs(r.dp));
  out.push(`Pressure ${r.dp<0?'rise':'drop'} = half × ${fmt(r.rho)} (density of ${fl}, kg per m³) × (${r.dp<0?v1+'² − '+v2:v2+'² − '+v1}²) ≈ <b>${dp}</b> (Pa, pascals: newtons on each square metre${/kPa/.test(dp)?'; 1 kPa = 1,000 Pa':''}).`);
  if(Math.abs(r.dp)<1e-9) out.push(`No speed change means no pressure change.`);
  else if(r.dp<0) out.push(`Slower ${fl} has higher pressure, so `+{hose:`the water dribbles out of the nozzle.`,wing:`the wing would be pushed down, not up.`,atomiser:`no perfume is sucked up.`,river:`the surface rises a little.`}[id]);
  else out.push({hose:`Held 1 m up and pointed level, the jet lands about <b>${fmt(r.x)} m</b> away. That is why a thumb over a hose makes it spray further.`,
    wing:`Every square metre of wing gets pushed <b>up</b> with about ${fmt(r.x)} N (newtons): that is lift.`,
    atomiser:`The low pressure lets the outside air push perfume up the thin tube, up to about ${fmt(r.x)} cm, where the fast air sprays it.`,
    river:`The surface drops by about ${fmt(r.x)} cm where the river is narrow and fast. Fast, narrow stretches are dangerous for swimmers.`}[id]);
  }
  out.push(`Try it: halve the narrow area A₂ and watch the speed in the narrow part double.`);
  return out; },
talk(p,r0,ex){ const r=this.full(p,ex);
  return [tx('t1',{Q:fmt(r.Q,r.Q<0.01?5:undefined),A1:fmt(p.A1),A2:fmt(p.A2),v1:fmt(p.v1),v2:fmt(r.v2)}), tx(r.dp>=0?'t2a':'t2b',{dp:pf(r.dp)}),
    tx('t3',{v:fmt(2*r.v2)}), tx('t4.'+r.id,{v2:fmt(r.v2),x:fmt(r.x),F:fmt(r.x),h:fmt(r.x)})]; },
draw(c,W,H,p,r0,t,ex){
  const r=this.full(p,ex), id=r.id, done=t>=999, ink=THEME.ink, k=p.A1/Math.max(p.A2,1e-9);
  if(id==='wing') sky(c,W,H,'#4fc3f7','#e1f5fe'); else if(id==='river') sky(c,W,H,'#a5d6a7','#81c784'); else if(id==='hose') sky(c,W,H,'#c8e6c9','#a5d6a7'); else sky(c,W,H);
  // channel: half-height from the area (∝ √A); the narrow part is in the middle (wing, river) or to the end (hose, atomiser)
  const mx=Math.max(p.A1,p.A2), h1=clamp(105*Math.sqrt(p.A1/mx),12,105), h2=clamp(105*Math.sqrt(p.A2/mx),12,105), cy=330, X0=30, X1=id==='hose'?450:570;
  const bump=id==='wing'||id==='river', ss=u=>{ u=clamp(u,0,1); return u*u*(3-2*u); };
  const sh=x=>bump?(x<330?ss((x-200)/90):1-ss((x-400)/90)):ss((x-210)/100);   // 0 = wide part, 1 = narrow part
  const half=x=>h1+(h2-h1)*sh(x), top=x=>id==='wing'?cy-h1:cy-half(x), bot=x=>id==='wing'?cy-h1+2*half(x):cy+half(x);
  // fluid and walls
  c.fillStyle=id==='wing'?'rgba(255,255,255,0.25)':id==='atomiser'?'rgba(200,230,255,0.35)':'rgba(30,136,229,0.55)';
  c.beginPath(); c.moveTo(X0,top(X0)); for(let x=X0;x<=X1;x+=15) c.lineTo(x,top(x)); for(let x=X1;x>=X0;x-=15) c.lineTo(x,bot(x)); c.closePath(); c.fill();
  const wall=id==='hose'?'#2e7d32':id==='river'?'#6d4c41':id==='atomiser'?'#7e57c2':'#90a4ae';
  c.strokeStyle=wall; c.lineWidth=id==='river'?10:6;
  if(id!=='wing'){ c.beginPath(); for(let x=X0;x<=X1;x+=10) c.lineTo(x,top(x)); c.stroke(); }
  c.beginPath(); for(let x=X0;x<=X1;x+=10) c.lineTo(x,bot(x)); c.stroke();
  if(id==='wing'){ c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(X0+150,bot(X0+150)+40); for(let x=X0+150;x<=X1-80;x+=10) c.lineTo(x,bot(x)+2); c.lineTo(X1-80,bot(X1-80)+40); c.closePath(); c.fill(); }
  // streamlines with particles: the "volume coordinate" ∫A dx advances evenly, so particles crowd-free speed up in the narrow part
  const n=60, xs=[], V=[0]; for(let i=0;i<=n;i++) xs.push(X0+(X1-X0)*i/n);
  for(let i=1;i<=n;i++){ const a=half(xs[i-1])**2, b=half(xs[i])**2; V.push(V[i-1]+(a+b)/2*(xs[i]-xs[i-1])); }
  const VT=V[n], xAt=v=>{ let i=1; while(i<n&&V[i]<v) i++; const f=(v-V[i-1])/Math.max(V[i]-V[i-1],1e-9); return xs[i-1]+f*(xs[i]-xs[i-1]); };
  const tt=done?0.35:t, rate=0.22;
  for(let L=1;L<=4;L++){ const fy=L/5;
    c.strokeStyle=id==='wing'?'rgba(255,255,255,0.85)':'rgba(255,255,255,0.45)'; c.lineWidth=1.5; c.beginPath(); for(let x=X0;x<=X1;x+=12) c.lineTo(x,top(x)+(bot(x)-top(x))*fy); c.stroke();
    c.fillStyle=id==='wing'?'#0277bd':'#e1f5fe'; for(let j=0;j<7;j++){ const v=((tt*rate+j/7+L*0.037)%1)*VT, x=xAt(v); c.beginPath(); c.arc(x,top(x)+(bot(x)-top(x))*fy,4,0,7); c.fill(); } }
  // gauges: pressure tubes above the wide and narrow parts
  const frac=clamp(r.dp/(0.5*r.rho*Math.max(r.v2*r.v2,p.v1*p.v1)+1e-12),-1,1), gx1=110, gx2=bump?365:id==='hose'?380:470;
  [[gx1,95],[gx2,95*(1-0.7*frac)]].forEach(([gx,gh],i)=>{ const y0=top(gx); c.fillStyle='rgba(255,255,255,0.5)'; c.fillRect(gx-8,y0-120,16,120); c.fillStyle=id==='wing'||id==='atomiser'?THEME.force:'#1e88e5'; const hh=clamp(gh*(done?1:clamp(t/1.2,0.3,1)),4,118); c.fillRect(gx-6,y0-hh,12,hh); c.strokeStyle=ink; c.lineWidth=1.5; c.strokeRect(gx-8,y0-120,16,120);
    label(c,(i?'P₂':'P₁'),gx,y0-136,ink,13); });
  label(c,'v₁ = '+fmt(p.v1)+' m/s',gx1,Math.min(bot(gx1)+30,520),THEME.vel,15); label(c,'v₂ = '+fmt(r.v2)+' m/s',gx2,Math.min(bot(gx2)+30+(id==='wing'?44:0),520),THEME.vel,15);
  if(id==='wing'){ const L=clamp(30+Math.abs(frac)*80,30,110); arrow(c,330,bot(330)+30,330,bot(330)+30-(r.dp>=0?L:-L),THEME.good); label(c,tx('c.lift'),400,bot(330)+20,THEME.good,14); }
  if(id==='atomiser'){ const bx=gx2, by=488, rise=clamp(Math.abs(r.x)*4,4,bot(bx)-by+150), lvl=by-30; c.fillStyle='#f8bbd0'; rr(c,bx-60,by-50,120,60,10); c.fill(); c.strokeStyle='#ad1457'; c.lineWidth=3; c.beginPath(); c.moveTo(bx,bot(bx)); c.lineTo(bx,lvl+20); c.stroke();
    c.fillStyle='#ec407a'; const yTop=Math.max(bot(bx),lvl-(r.dp>0?clamp(Math.abs(r.x)*6,0,lvl-bot(bx)):0)*(done?1:clamp(t/2,0,1))); c.fillRect(bx-3,yTop,6,lvl-yTop+20);
    if(r.dp>0&&yTop<=bot(bx)+1){ c.fillStyle='rgba(236,64,122,0.6)'; for(let j=0;j<10;j++){ const u=((tt*0.8+j/10)%1); c.beginPath(); c.arc(bx+u*140,top(bx+u*140)+(bot(bx+u*140)-top(bx+u*140))*(0.8-u*0.3),3,0,7); c.fill(); } }
    label(c,tx('c.perfume'),bx-80,by-20,ink,13,'right'); }
  if(id==='hose'){ const vx=clamp(r.v2*12,20,300); c.strokeStyle='rgba(30,136,229,0.8)'; c.lineWidth=Math.max(3,h2/3); c.beginPath(); for(let i=0;i<=20;i++){ const u=i/20*(done?1:clamp((t%4)/1.5,0.05,1)); const x=X1+u*clamp(vx,20,150), y=cy+u*u*150; c.lineTo(Math.min(x,950),y); } c.stroke(); label(c,tx('c.jet'),X1+10,cy-40,ink,13,'left'); }
  label(c,tx(r.dp>=0?'c.low':'c.high'),gx2,Math.max(top(gx2)-168,22),r.dp>=0?THEME.force:THEME.good,14);
  // speed bars
  const bx=650, by=480, bh=210, vm=Math.max(p.v1,r.v2,1e-9);
  c.fillStyle=THEME.panel; rr(c,bx-30,by-bh-60,300,bh+100,12); c.fill();
  [[p.v1,'v₁'],[r.v2,'v₂']].forEach(([v,nm],i)=>{ const h=bh*v/vm, x0=bx+20+i*120; c.fillStyle=THEME.vel; c.globalAlpha=i?1:0.55; c.fillRect(x0,by-h,60,h); c.globalAlpha=1;
    c.save(); c.font='800 15px '+CF; c.fillStyle=ink; c.textAlign='center'; c.textBaseline='top'; c.fillText(nm,x0+30,by+8); c.restore(); label(c,fmt(v)+' m/s',x0+30,by-h-16,THEME.vel,13); });
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText(tx('c.speed'),bx-14,by-bh-50,270); c.restore();
  readout(c,['A₁v₁ = A₂v₂ → v₂ = '+fmt(r.v2)+' m/s','P₁ − P₂ = ½ρ(v₂² − v₁²)','= '+pf(r.dp)],W-340,12);
},
problems(p,r0,ex){
  const r=this.full(p,ex);
  const cur={from:true,q:tx('q1',{A1:fmt(p.A1),A2:fmt(p.A2),v1:fmt(p.v1),rho:fmt(r.rho)}),steps:[`v₂ = v₁ × A₁ ÷ A₂ = ${fmt(p.v1)} × ${fmt(p.A1)} ÷ ${fmt(p.A2)} = ${fmt(r.v2)} m/s`,`P₁ − P₂ = ½ × ${fmt(r.rho)} × (${fmt(r.v2)}² − ${fmt(p.v1)}²)`],ans:'P₁ − P₂ = '+pf(r.dp)};
  const A1=pick([10,12,20,30]), k=pick([2,3,4]), v=pick([1,1.5,2,3]);
  const q2={q:tx('q2',{v,A1,A2:fmt(A1/k)}),steps:['A₁v₁ = A₂v₂ → v₂ = v₁ × A₁ ÷ A₂',`v₂ = ${v} × ${A1} ÷ ${fmt(A1/k)}`],ans:`v₂ = ${fmt(v*k)} m/s`};
  const [a,b]=pick([[60,70],[50,60],[80,90],[100,110]]), S=pick([10,20,50]), dp3=0.6*(b*b-a*a);
  const q3={q:tx('q3',{v1:a,v2:b,S}),steps:[`ΔP = ½ × 1.2 × (${b}² − ${a}²) = ${fmt(dp3)} Pa`,tx('s3',{dp:fmt(dp3),S})],ans:`F = ${fmt(dp3*S)} N`};
  const u1=pick([1,2]), u2=pick([3,4,5]), dp4=500*(u2*u2-u1*u1);
  const q4={q:tx('q4',{v1:u1,v2:u2}),steps:['ΔP = ½ρ(v₂² − v₁²)',`ΔP = ½ × 1000 × (${u2}² − ${u1}²) = ${fmt(dp4)} Pa`],ans:`ΔP = ${fmt(dp4/1000)} kPa`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const sp=x.byKind('speed'); if(sp[0]) setP('v1',sp[0].v*sp[0].f);
  const A=[]; let m; AREA_RE.lastIndex=0; while((m=AREA_RE.exec(q))){ const v=+m[1], cm=/cm|सेमी|సెం|செ|ಸೆಂ|cent/.test(m[2]); A.push(cm?v:v*1e4); nums.filter(n=>(!n.kind||n.kind==='length')&&n.v===v).forEach(n=>n.kind='used'); }
  if(A[0]!=null) setP('A1',A[0]); if(A[1]!=null) setP('A2',A[1]);
},
tests:[
  ["en","garden hose nozzle: water at 1.5 m/s in a 2.8 cm² hose squeezed to 0.5 cm²","hose",{"A1":2.8,"A2":0.5,"v1":1.5}],
  ["en","Bernoulli: aeroplane wing at 70 m/s, stream tube 100 cm² narrowing to 80 cm² over the wing","wing",{"A1":100,"A2":80,"v1":70}],
  ["en","perfume atomiser: air at 3 m/s through a neck from 1 cm² to 0.1 cm²","atomiser",{"A1":1,"A2":0.1,"v1":3}],
  ["en","a river narrows from 30 m² to 12 m², flowing at 0.8 m/s: continuity equation","river",{"A1":300000,"A2":120000,"v1":0.8}],
  ["es","principio de Bernoulli: el ala de un avión a 70 m/s","wing",{"v1":70}],
  ["es","una manguera con boquilla: agua a 1.5 m/s","hose",{"v1":1.5}],
  ["hi","बरनौली सिद्धांत: नदी 30 वर्ग मीटर से 12 वर्ग मीटर तक संकरी होती है","river",{"A1":300000,"A2":120000}],
  ["te","బెర్నౌలీ సూత్రం: సెంటు స్ప్రే అటామైజర్","atomiser",{}],
  ["ta","தோட்டக் குழாய் முனை, பெர்னௌலி தத்துவம், 1.5 m/s","hose",{"v1":1.5}],
  ["kn","ಬರ್ನೌಲಿ ತತ್ವ: ವಿಮಾನದ ರೆಕ್ಕೆ 70 m/s","wing",{"v1":70}]
],
i18n:{
 en:{
  "name":"Bernoulli's Principle & Fluid Flow",
  "fsub":"the same volume flows through every section (A₁v₁ = A₂v₂), so a fluid speeds up where the pipe narrows, and where it is faster its pressure is lower",
  "idea":"A fluid cannot pile up in a pipe, so where the pipe gets narrower the fluid must move faster. Speeding up needs a push from behind, so the pressure in the fast, narrow part is lower than in the slow, wide part.",
  "p.A1":"wide area A₁","p.A2":"narrow area A₂","p.v1":"speed in the wide part v₁",
  "ex.hose":"🚿 Garden hose nozzle","ex.wing":"✈️ Aeroplane wing lift","ex.atomiser":"🌸 Perfume atomiser","ex.river":"🏞️ River narrowing",
  "v.v2":"speed in the narrow part v₂","v.Q":"flow rate Q = A·v","v.rho":"density of the fluid ρ","v.dp":"pressure drop P₁ − P₂",
  "x.hose":"jet reach, held 1 m high","x.wing":"upward push on 1 m² of wing","x.atomiser":"perfume can rise up to","x.river":"water surface drops by about",
  "t1":"A₁v₁ = A₂v₂: the same {Q} L/s passes every section. Squeezed from {A1} cm² to {A2} cm², the speed goes from {v1} to {v2} m/s.",
  "t2a":"Faster fluid has lower pressure: P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}. The pressure in the narrow part is lower.",
  "t2b":"P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}: here the second part is wider, so the fluid slows down and its pressure rises.",
  "t3":"Ask: what if the narrow area is halved? The speed there doubles to {v} m/s. That is why a thumb over a hose makes the water go further.",
  "t4.hose":"Held 1 m above the ground and pointed level, the jet at {v2} m/s lands about {x} m away.",
  "t4.wing":"On each square metre of wing the pressure difference pushes up with about {F} N. Real lift also comes from the wing turning the air downwards.",
  "t4.atomiser":"The low pressure at the narrow neck lets the air outside push perfume up the thin tube (up to about {h} cm), where the fast air breaks it into a fine spray.",
  "t4.river":"Where the river narrows it flows faster ({v2} m/s) and its surface drops by about {h} cm. Fast, narrow stretches are dangerous for swimmers.",
  "q1":"On the board: a fluid of density {rho} kg/m³ flows at {v1} m/s through {A1} cm², then through {A2} cm². Find v₂ and the pressure drop P₁ − P₂.",
  "q2":"Water flows at {v} m/s in a pipe of area {A1} cm². The pipe narrows to {A2} cm². Find the speed in the narrow part.",
  "q3":"Air (ρ = 1.2 kg/m³) flows at {v1} m/s under a wing and {v2} m/s over it. Find the upward force on {S} m² of wing.",
  "s3":"F = ΔP × area = {dp} × {S}",
  "q4":"Water (ρ = 1000 kg/m³) flows at {v1} m/s and speeds up to {v2} m/s in a narrow part. How much lower is the pressure there?",
  "c.lift":"lift","c.perfume":"perfume","c.jet":"faster jet","c.low":"fast: low pressure","c.high":"slow: higher pressure","c.speed":"speed: wide part · narrow part"
 },
 es:{
  "name":"Principio de Bernoulli y flujo de fluidos",
  "fsub":"por cada sección pasa el mismo volumen (A₁v₁ = A₂v₂), así que el fluido se acelera donde el tubo se estrecha, y donde va más rápido su presión es menor",
  "idea":"Un fluido no se puede amontonar en un tubo, así que donde el tubo se estrecha el fluido debe ir más rápido. Para acelerar necesita un empujón desde atrás, por eso la presión en la parte estrecha y rápida es menor que en la ancha y lenta.",
  "p.A1":"área ancha A₁","p.A2":"área estrecha A₂","p.v1":"rapidez en la parte ancha v₁",
  "ex.hose":"🚿 Boquilla de manguera","ex.wing":"✈️ Sustentación del ala de un avión","ex.atomiser":"🌸 Atomizador de perfume","ex.river":"🏞️ Río que se estrecha",
  "v.v2":"rapidez en la parte estrecha v₂","v.Q":"caudal Q = A·v","v.rho":"densidad del fluido ρ","v.dp":"caída de presión P₁ − P₂",
  "x.hose":"alcance del chorro a 1 m de altura","x.wing":"empuje hacia arriba en 1 m² de ala","x.atomiser":"el perfume puede subir hasta","x.river":"la superficie baja unos",
  "t1":"A₁v₁ = A₂v₂: por cada sección pasan los mismos {Q} L/s. Al pasar de {A1} cm² a {A2} cm², la rapidez sube de {v1} a {v2} m/s.",
  "t2a":"El fluido más rápido tiene menos presión: P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}. En la parte estrecha la presión es menor.",
  "t2b":"P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}: aquí la segunda parte es más ancha, así que el fluido frena y su presión sube.",
  "t3":"Pregunta: ¿y si el área estrecha se reduce a la mitad? La rapidez allí se duplica: {v} m/s. Por eso, al tapar la manguera con el pulgar, el agua llega más lejos.",
  "t4.hose":"Con la manguera a 1 m del suelo y en horizontal, el chorro a {v2} m/s cae a unos {x} m.",
  "t4.wing":"En cada metro cuadrado de ala la diferencia de presión empuja hacia arriba con unos {F} N. La sustentación real también se debe a que el ala desvía el aire hacia abajo.",
  "t4.atomiser":"La baja presión en el cuello estrecho deja que el aire de fuera empuje el perfume por el tubito (hasta unos {h} cm), y el aire rápido lo rompe en gotitas.",
  "t4.river":"Donde el río se estrecha corre más rápido ({v2} m/s) y su superficie baja unos {h} cm. Los tramos estrechos y rápidos son peligrosos para nadar.",
  "q1":"En la pizarra: un fluido de densidad {rho} kg/m³ fluye a {v1} m/s por {A1} cm² y luego por {A2} cm². Halla v₂ y la caída de presión P₁ − P₂.",
  "q2":"El agua fluye a {v} m/s por un tubo de {A1} cm². El tubo se estrecha a {A2} cm². Halla la rapidez en la parte estrecha.",
  "q3":"El aire (ρ = 1,2 kg/m³) pasa a {v1} m/s bajo un ala y a {v2} m/s sobre ella. Halla la fuerza hacia arriba sobre {S} m² de ala.",
  "s3":"F = ΔP × área = {dp} × {S}",
  "q4":"El agua (ρ = 1000 kg/m³) fluye a {v1} m/s y se acelera a {v2} m/s en una parte estrecha. ¿Cuánto menor es allí la presión?",
  "c.lift":"sustentación","c.perfume":"perfume","c.jet":"chorro más rápido","c.low":"rápido: presión baja","c.high":"lento: presión mayor","c.speed":"rapidez: parte ancha · parte estrecha"
 },
 hi:{
  "name":"बरनौली सिद्धांत और तरल प्रवाह",
  "fsub":"हर भाग से उतना ही आयतन बहता है (A₁v₁ = A₂v₂), इसलिए नली संकरी होने पर तरल तेज़ हो जाता है, और जहाँ वह तेज़ है वहाँ दाब कम है",
  "idea":"तरल नली में जमा नहीं हो सकता, इसलिए जहाँ नली संकरी होती है वहाँ तरल को तेज़ चलना पड़ता है। तेज़ होने के लिए पीछे से धक्का चाहिए, इसलिए तेज़, संकरे भाग में दाब धीमे, चौड़े भाग से कम होता है।",
  "p.A1":"चौड़ा क्षेत्रफल A₁","p.A2":"संकरा क्षेत्रफल A₂","p.v1":"चौड़े भाग में चाल v₁",
  "ex.hose":"🚿 बगीचे के पाइप की टोंटी","ex.wing":"✈️ हवाई जहाज़ के पंख का उत्थापन","ex.atomiser":"🌸 इत्र का फुहारा","ex.river":"🏞️ संकरी होती नदी",
  "v.v2":"संकरे भाग में चाल v₂","v.Q":"प्रवाह दर Q = A·v","v.rho":"तरल का घनत्व ρ","v.dp":"दाब में कमी P₁ − P₂",
  "x.hose":"1 m ऊँचाई से धार की दूरी","x.wing":"पंख के 1 m² पर ऊपर की ओर धक्का","x.atomiser":"इत्र इतना ऊपर चढ़ सकता है","x.river":"पानी की सतह लगभग इतनी नीचे",
  "t1":"A₁v₁ = A₂v₂: हर भाग से वही {Q} L/s बहता है। {A1} cm² से {A2} cm² में सिकुड़ने पर चाल {v1} से {v2} m/s हो जाती है।",
  "t2a":"तेज़ तरल का दाब कम होता है: P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}। संकरे भाग में दाब कम है।",
  "t2b":"P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}: यहाँ दूसरा भाग चौड़ा है, इसलिए तरल धीमा होता है और उसका दाब बढ़ता है।",
  "t3":"पूछिए: संकरा क्षेत्रफल आधा कर दें तो? वहाँ चाल दोगुनी होकर {v} m/s। इसीलिए पाइप के मुँह पर अँगूठा रखने से पानी दूर जाता है।",
  "t4.hose":"ज़मीन से 1 m ऊपर सीधा पकड़ने पर {v2} m/s की धार लगभग {x} m दूर गिरती है।",
  "t4.wing":"पंख के हर वर्ग मीटर पर दाब का अंतर लगभग {F} N ऊपर धकेलता है। असली उत्थापन में पंख द्वारा हवा को नीचे मोड़ना भी शामिल है।",
  "t4.atomiser":"संकरी गर्दन पर कम दाब के कारण बाहर की हवा इत्र को पतली नली में ऊपर धकेलती है (लगभग {h} cm तक), जहाँ तेज़ हवा उसे बारीक फुहार बना देती है।",
  "t4.river":"जहाँ नदी संकरी होती है वहाँ वह तेज़ बहती है ({v2} m/s) और उसकी सतह लगभग {h} cm नीचे आती है। संकरे, तेज़ हिस्से तैराकों के लिए खतरनाक होते हैं।",
  "q1":"बोर्ड पर: {rho} kg/m³ घनत्व का तरल {A1} cm² से {v1} m/s पर बहता है, फिर {A2} cm² से। v₂ और दाब में कमी P₁ − P₂ ज्ञात करें।",
  "q2":"{A1} cm² क्षेत्रफल की नली में पानी {v} m/s से बहता है। नली {A2} cm² तक संकरी होती है। संकरे भाग में चाल ज्ञात करें।",
  "q3":"हवा (ρ = 1.2 kg/m³) पंख के नीचे {v1} m/s और ऊपर {v2} m/s से बहती है। पंख के {S} m² पर ऊपर की ओर बल ज्ञात करें।",
  "s3":"F = ΔP × क्षेत्रफल = {dp} × {S}",
  "q4":"पानी (ρ = 1000 kg/m³) {v1} m/s से बहता है और संकरे भाग में {v2} m/s हो जाता है। वहाँ दाब कितना कम है?",
  "c.lift":"उत्थापन","c.perfume":"इत्र","c.jet":"तेज़ धार","c.low":"तेज़: कम दाब","c.high":"धीमा: अधिक दाब","c.speed":"चाल: चौड़ा भाग · संकरा भाग"
 },
 te:{
  "name":"బెర్నౌలీ సూత్రం, ద్రవ ప్రవాహం",
  "fsub":"ప్రతి భాగం గుండా అదే ఘనపరిమాణం ప్రవహిస్తుంది (A₁v₁ = A₂v₂), కాబట్టి గొట్టం ఇరుకైన చోట ద్రవం వేగమవుతుంది, వేగమైన చోట పీడనం తక్కువ",
  "idea":"ద్రవం గొట్టంలో పోగుపడదు, కాబట్టి గొట్టం ఇరుకైన చోట ద్రవం వేగంగా కదలాలి. వేగం పెరగాలంటే వెనుక నుండి నెట్టు కావాలి, అందుకే వేగమైన ఇరుకు భాగంలో పీడనం నెమ్మదైన వెడల్పు భాగం కంటే తక్కువ.",
  "p.A1":"వెడల్పు వైశాల్యం A₁","p.A2":"ఇరుకు వైశాల్యం A₂","p.v1":"వెడల్పు భాగంలో వడి v₁",
  "ex.hose":"🚿 తోట పైపు ముక్కు","ex.wing":"✈️ విమాన రెక్క ఉత్థాపనం","ex.atomiser":"🌸 సెంటు స్ప్రే","ex.river":"🏞️ ఇరుకవుతున్న నది",
  "v.v2":"ఇరుకు భాగంలో వడి v₂","v.Q":"ప్రవాహ రేటు Q = A·v","v.rho":"ద్రవ సాంద్రత ρ","v.dp":"పీడన తగ్గుదల P₁ − P₂",
  "x.hose":"1 m ఎత్తు నుండి ధార దూరం","x.wing":"రెక్క 1 m² పై పైకి నెట్టు","x.atomiser":"సెంటు ఇంత పైకి ఎక్కగలదు","x.river":"నీటి ఉపరితలం సుమారు ఇంత తగ్గుతుంది",
  "t1":"A₁v₁ = A₂v₂: ప్రతి భాగం గుండా అదే {Q} L/s ప్రవహిస్తుంది. {A1} cm² నుండి {A2} cm² కు ఇరుకైతే వడి {v1} నుండి {v2} m/s అవుతుంది.",
  "t2a":"వేగమైన ద్రవానికి పీడనం తక్కువ: P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}. ఇరుకు భాగంలో పీడనం తక్కువ.",
  "t2b":"P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}: ఇక్కడ రెండో భాగం వెడల్పుగా ఉంది, కాబట్టి ద్రవం నెమ్మదించి పీడనం పెరుగుతుంది.",
  "t3":"అడగండి: ఇరుకు వైశాల్యాన్ని సగం చేస్తే? అక్కడ వడి రెట్టింపై {v} m/s. అందుకే పైపు మూతిపై బొటనవేలు పెడితే నీరు దూరం వెళ్తుంది.",
  "t4.hose":"నేల నుండి 1 m ఎత్తులో అడ్డంగా పట్టుకుంటే {v2} m/s ధార సుమారు {x} m దూరంలో పడుతుంది.",
  "t4.wing":"రెక్క ప్రతి చదరపు మీటరుపై పీడన భేదం సుమారు {F} N పైకి నెడుతుంది. నిజమైన ఉత్థాపనంలో రెక్క గాలిని కిందికి మళ్ళించడం కూడా ఉంది.",
  "t4.atomiser":"ఇరుకైన మెడ వద్ద తక్కువ పీడనం వల్ల బయటి గాలి సెంటును సన్నని గొట్టంలో పైకి నెడుతుంది (సుమారు {h} cm వరకు), వేగమైన గాలి దాన్ని సన్నని తుంపరగా చేస్తుంది.",
  "t4.river":"నది ఇరుకైన చోట వేగంగా ప్రవహిస్తుంది ({v2} m/s), ఉపరితలం సుమారు {h} cm తగ్గుతుంది. ఇరుకైన వేగమైన భాగాలు ఈతగాళ్ళకు ప్రమాదకరం.",
  "q1":"బోర్డుపై: {rho} kg/m³ సాంద్రత గల ద్రవం {A1} cm² గుండా {v1} m/s తో, తర్వాత {A2} cm² గుండా ప్రవహిస్తుంది. v₂, పీడన తగ్గుదల P₁ − P₂ కనుగొనండి.",
  "q2":"{A1} cm² వైశాల్యం గల గొట్టంలో నీరు {v} m/s తో ప్రవహిస్తుంది. గొట్టం {A2} cm² కు ఇరుకవుతుంది. ఇరుకు భాగంలో వడి కనుగొనండి.",
  "q3":"గాలి (ρ = 1.2 kg/m³) రెక్క కింద {v1} m/s, పైన {v2} m/s తో ప్రవహిస్తుంది. రెక్క {S} m² పై పైకి బలం కనుగొనండి.",
  "s3":"F = ΔP × వైశాల్యం = {dp} × {S}",
  "q4":"నీరు (ρ = 1000 kg/m³) {v1} m/s తో ప్రవహించి ఇరుకు భాగంలో {v2} m/s అవుతుంది. అక్కడ పీడనం ఎంత తక్కువ?",
  "c.lift":"ఉత్థాపనం","c.perfume":"సెంటు","c.jet":"వేగమైన ధార","c.low":"వేగం: తక్కువ పీడనం","c.high":"నెమ్మది: ఎక్కువ పీడనం","c.speed":"వడి: వెడల్పు భాగం · ఇరుకు భాగం"
 },
 ta:{
  "name":"பெர்னௌலி தத்துவமும் பாய்ம ஓட்டமும்",
  "fsub":"ஒவ்வொரு பகுதி வழியாகவும் அதே கனஅளவு பாய்கிறது (A₁v₁ = A₂v₂), எனவே குழாய் குறுகும் இடத்தில் பாய்மம் வேகமெடுக்கிறது, வேகமான இடத்தில் அழுத்தம் குறைவு",
  "idea":"பாய்மம் குழாயில் குவிய முடியாது, எனவே குழாய் குறுகும் இடத்தில் அது வேகமாக நகர வேண்டும். வேகமெடுக்கப் பின்னாலிருந்து தள்ளல் தேவை, அதனால் வேகமான குறுகிய பகுதியில் அழுத்தம் மெதுவான அகலப் பகுதியை விடக் குறைவு.",
  "p.A1":"அகலப் பரப்பு A₁","p.A2":"குறுகிய பரப்பு A₂","p.v1":"அகலப் பகுதியில் வேகம் v₁",
  "ex.hose":"🚿 தோட்டக் குழாய் முனை","ex.wing":"✈️ விமான இறக்கை உயர்த்துவிசை","ex.atomiser":"🌸 வாசனைத் திரவத் தெளிப்பான்","ex.river":"🏞️ குறுகும் ஆறு",
  "v.v2":"குறுகிய பகுதியில் வேகம் v₂","v.Q":"பாய்வு வீதம் Q = A·v","v.rho":"பாய்மத்தின் அடர்த்தி ρ","v.dp":"அழுத்தக் குறைவு P₁ − P₂",
  "x.hose":"1 m உயரத்திலிருந்து பீச்சு தொலைவு","x.wing":"இறக்கையின் 1 m² மீது மேல்நோக்கு தள்ளல்","x.atomiser":"திரவம் இவ்வளவு உயரம் ஏறலாம்","x.river":"நீர்மட்டம் சுமார் இவ்வளவு இறங்கும்",
  "t1":"A₁v₁ = A₂v₂: ஒவ்வொரு பகுதி வழியாகவும் அதே {Q} L/s பாய்கிறது. {A1} cm² இலிருந்து {A2} cm² க்குக் குறுகும்போது வேகம் {v1} இலிருந்து {v2} m/s ஆகிறது.",
  "t2a":"வேகமான பாய்மத்தின் அழுத்தம் குறைவு: P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}. குறுகிய பகுதியில் அழுத்தம் குறைவு.",
  "t2b":"P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}: இங்கே இரண்டாம் பகுதி அகலமானது, எனவே பாய்மம் மெதுவாகி அழுத்தம் கூடுகிறது.",
  "t3":"கேளுங்கள்: குறுகிய பரப்பைப் பாதியாக்கினால்? அங்கே வேகம் இரட்டிப்பாகி {v} m/s. அதனால்தான் குழாய் வாயில் கட்டைவிரல் வைத்தால் நீர் தொலைவு செல்கிறது.",
  "t4.hose":"தரையிலிருந்து 1 m உயரத்தில் கிடைமட்டமாகப் பிடித்தால் {v2} m/s பீச்சு சுமார் {x} m தொலைவில் விழும்.",
  "t4.wing":"இறக்கையின் ஒவ்வொரு சதுர மீட்டரிலும் அழுத்த வேறுபாடு சுமார் {F} N மேலே தள்ளுகிறது. உண்மையான உயர்த்துவிசையில் இறக்கை காற்றைக் கீழ்நோக்கித் திருப்புவதும் அடங்கும்.",
  "t4.atomiser":"குறுகிய கழுத்தில் குறைந்த அழுத்தத்தால் வெளிக்காற்று வாசனைத் திரவத்தை மெல்லிய குழாயில் மேலே தள்ளுகிறது (சுமார் {h} cm வரை), வேகமான காற்று அதை நுண்துளிகளாக்குகிறது.",
  "t4.river":"ஆறு குறுகும் இடத்தில் வேகமாகப் பாய்கிறது ({v2} m/s), நீர்மட்டம் சுமார் {h} cm இறங்குகிறது. குறுகிய வேகமான பகுதிகள் நீச்சலுக்கு ஆபத்தானவை.",
  "q1":"பலகையில்: {rho} kg/m³ அடர்த்தியுள்ள பாய்மம் {A1} cm² வழியாக {v1} m/s இல், பிறகு {A2} cm² வழியாகப் பாய்கிறது. v₂ மற்றும் அழுத்தக் குறைவு P₁ − P₂ ஐக் காண்க.",
  "q2":"{A1} cm² பரப்புள்ள குழாயில் நீர் {v} m/s இல் பாய்கிறது. குழாய் {A2} cm² ஆகக் குறுகுகிறது. குறுகிய பகுதியில் வேகத்தைக் காண்க.",
  "q3":"காற்று (ρ = 1.2 kg/m³) இறக்கைக்குக் கீழே {v1} m/s, மேலே {v2} m/s இல் பாய்கிறது. இறக்கையின் {S} m² மீது மேல்நோக்கு விசையைக் காண்க.",
  "s3":"F = ΔP × பரப்பு = {dp} × {S}",
  "q4":"நீர் (ρ = 1000 kg/m³) {v1} m/s இல் பாய்ந்து குறுகிய பகுதியில் {v2} m/s ஆகிறது. அங்கே அழுத்தம் எவ்வளவு குறைவு?",
  "c.lift":"உயர்த்துவிசை","c.perfume":"வாசனைத் திரவம்","c.jet":"வேகமான பீச்சு","c.low":"வேகம்: குறை அழுத்தம்","c.high":"மெதுவு: அதிக அழுத்தம்","c.speed":"வேகம்: அகலப் பகுதி · குறுகிய பகுதி"
 },
 kn:{
  "name":"ಬರ್ನೌಲಿ ತತ್ವ ಮತ್ತು ದ್ರವ ಹರಿವು",
  "fsub":"ಪ್ರತಿ ಭಾಗದ ಮೂಲಕ ಅದೇ ಗಾತ್ರ ಹರಿಯುತ್ತದೆ (A₁v₁ = A₂v₂), ಆದ್ದರಿಂದ ಕೊಳವೆ ಕಿರಿದಾದಲ್ಲಿ ದ್ರವ ವೇಗವಾಗುತ್ತದೆ, ವೇಗವಿರುವಲ್ಲಿ ಒತ್ತಡ ಕಡಿಮೆ",
  "idea":"ದ್ರವ ಕೊಳವೆಯಲ್ಲಿ ಸಂಗ್ರಹವಾಗಲಾರದು, ಆದ್ದರಿಂದ ಕೊಳವೆ ಕಿರಿದಾದಲ್ಲಿ ದ್ರವ ವೇಗವಾಗಿ ಚಲಿಸಬೇಕು. ವೇಗ ಹೆಚ್ಚಲು ಹಿಂದಿನಿಂದ ತಳ್ಳುವಿಕೆ ಬೇಕು, ಆದ್ದರಿಂದ ವೇಗದ ಕಿರಿದಾದ ಭಾಗದಲ್ಲಿ ಒತ್ತಡ ನಿಧಾನದ ಅಗಲ ಭಾಗಕ್ಕಿಂತ ಕಡಿಮೆ.",
  "p.A1":"ಅಗಲ ವಿಸ್ತೀರ್ಣ A₁","p.A2":"ಕಿರಿದಾದ ವಿಸ್ತೀರ್ಣ A₂","p.v1":"ಅಗಲ ಭಾಗದಲ್ಲಿ ಜವ v₁",
  "ex.hose":"🚿 ತೋಟದ ಪೈಪ್ ನಳಿಕೆ","ex.wing":"✈️ ವಿಮಾನದ ರೆಕ್ಕೆಯ ಎತ್ತುಬಲ","ex.atomiser":"🌸 ಸುಗಂಧ ಸಿಂಪಡಿಕ","ex.river":"🏞️ ಕಿರಿದಾಗುವ ನದಿ",
  "v.v2":"ಕಿರಿದಾದ ಭಾಗದಲ್ಲಿ ಜವ v₂","v.Q":"ಹರಿವಿನ ದರ Q = A·v","v.rho":"ದ್ರವದ ಸಾಂದ್ರತೆ ρ","v.dp":"ಒತ್ತಡದ ಇಳಿಕೆ P₁ − P₂",
  "x.hose":"1 m ಎತ್ತರದಿಂದ ಧಾರೆಯ ದೂರ","x.wing":"ರೆಕ್ಕೆಯ 1 m² ಮೇಲೆ ಮೇಲ್ಮುಖ ತಳ್ಳುವಿಕೆ","x.atomiser":"ಸುಗಂಧ ಇಷ್ಟು ಮೇಲೇರಬಹುದು","x.river":"ನೀರಿನ ಮೇಲ್ಮೈ ಸುಮಾರು ಇಷ್ಟು ಇಳಿಯುತ್ತದೆ",
  "t1":"A₁v₁ = A₂v₂: ಪ್ರತಿ ಭಾಗದ ಮೂಲಕ ಅದೇ {Q} L/s ಹರಿಯುತ್ತದೆ. {A1} cm² ನಿಂದ {A2} cm² ಗೆ ಕಿರಿದಾದಾಗ ಜವ {v1} ರಿಂದ {v2} m/s ಆಗುತ್ತದೆ.",
  "t2a":"ವೇಗದ ದ್ರವಕ್ಕೆ ಒತ್ತಡ ಕಡಿಮೆ: P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}. ಕಿರಿದಾದ ಭಾಗದಲ್ಲಿ ಒತ್ತಡ ಕಡಿಮೆ.",
  "t2b":"P₁ − P₂ = ½ρ(v₂² − v₁²) = {dp}: ಇಲ್ಲಿ ಎರಡನೇ ಭಾಗ ಅಗಲವಾಗಿದೆ, ಆದ್ದರಿಂದ ದ್ರವ ನಿಧಾನವಾಗಿ ಒತ್ತಡ ಹೆಚ್ಚುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಕಿರಿದಾದ ವಿಸ್ತೀರ್ಣವನ್ನು ಅರ್ಧ ಮಾಡಿದರೆ? ಅಲ್ಲಿ ಜವ ಎರಡರಷ್ಟಾಗಿ {v} m/s. ಅದಕ್ಕೇ ಪೈಪಿನ ಬಾಯಿಗೆ ಹೆಬ್ಬೆರಳು ಇಟ್ಟರೆ ನೀರು ದೂರ ಹೋಗುತ್ತದೆ.",
  "t4.hose":"ನೆಲದಿಂದ 1 m ಎತ್ತರದಲ್ಲಿ ಅಡ್ಡವಾಗಿ ಹಿಡಿದರೆ {v2} m/s ಧಾರೆ ಸುಮಾರು {x} m ದೂರದಲ್ಲಿ ಬೀಳುತ್ತದೆ.",
  "t4.wing":"ರೆಕ್ಕೆಯ ಪ್ರತಿ ಚದರ ಮೀಟರ್ ಮೇಲೆ ಒತ್ತಡದ ವ್ಯತ್ಯಾಸ ಸುಮಾರು {F} N ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತದೆ. ನಿಜವಾದ ಎತ್ತುಬಲದಲ್ಲಿ ರೆಕ್ಕೆ ಗಾಳಿಯನ್ನು ಕೆಳಕ್ಕೆ ತಿರುಗಿಸುವುದೂ ಸೇರಿದೆ.",
  "t4.atomiser":"ಕಿರಿದಾದ ಕುತ್ತಿಗೆಯಲ್ಲಿ ಕಡಿಮೆ ಒತ್ತಡದಿಂದ ಹೊರಗಿನ ಗಾಳಿ ಸುಗಂಧವನ್ನು ತೆಳು ಕೊಳವೆಯಲ್ಲಿ ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತದೆ (ಸುಮಾರು {h} cm ವರೆಗೆ), ವೇಗದ ಗಾಳಿ ಅದನ್ನು ಸೂಕ್ಷ್ಮ ಹನಿಗಳಾಗಿಸುತ್ತದೆ.",
  "t4.river":"ನದಿ ಕಿರಿದಾದಲ್ಲಿ ವೇಗವಾಗಿ ಹರಿಯುತ್ತದೆ ({v2} m/s), ಮೇಲ್ಮೈ ಸುಮಾರು {h} cm ಇಳಿಯುತ್ತದೆ. ಕಿರಿದಾದ ವೇಗದ ಭಾಗಗಳು ಈಜುಗಾರರಿಗೆ ಅಪಾಯಕಾರಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {rho} kg/m³ ಸಾಂದ್ರತೆಯ ದ್ರವ {A1} cm² ಮೂಲಕ {v1} m/s ನಲ್ಲಿ, ನಂತರ {A2} cm² ಮೂಲಕ ಹರಿಯುತ್ತದೆ. v₂ ಮತ್ತು ಒತ್ತಡದ ಇಳಿಕೆ P₁ − P₂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{A1} cm² ವಿಸ್ತೀರ್ಣದ ಕೊಳವೆಯಲ್ಲಿ ನೀರು {v} m/s ನಲ್ಲಿ ಹರಿಯುತ್ತದೆ. ಕೊಳವೆ {A2} cm² ಗೆ ಕಿರಿದಾಗುತ್ತದೆ. ಕಿರಿದಾದ ಭಾಗದಲ್ಲಿ ಜವ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಗಾಳಿ (ρ = 1.2 kg/m³) ರೆಕ್ಕೆಯ ಕೆಳಗೆ {v1} m/s, ಮೇಲೆ {v2} m/s ನಲ್ಲಿ ಹರಿಯುತ್ತದೆ. ರೆಕ್ಕೆಯ {S} m² ಮೇಲೆ ಮೇಲ್ಮುಖ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"F = ΔP × ವಿಸ್ತೀರ್ಣ = {dp} × {S}",
  "q4":"ನೀರು (ρ = 1000 kg/m³) {v1} m/s ನಲ್ಲಿ ಹರಿದು ಕಿರಿದಾದ ಭಾಗದಲ್ಲಿ {v2} m/s ಆಗುತ್ತದೆ. ಅಲ್ಲಿ ಒತ್ತಡ ಎಷ್ಟು ಕಡಿಮೆ?",
  "c.lift":"ಎತ್ತುಬಲ","c.perfume":"ಸುಗಂಧ","c.jet":"ವೇಗದ ಧಾರೆ","c.low":"ವೇಗ: ಕಡಿಮೆ ಒತ್ತಡ","c.high":"ನಿಧಾನ: ಹೆಚ್ಚು ಒತ್ತಡ","c.speed":"ಜವ: ಅಗಲ ಭಾಗ · ಕಿರಿದಾದ ಭಾಗ"
 }
},
// bb = words that win this topic over Pressure (cm²) and Archimedes (fluids)
kw:{
  en:{law:["bernoulli","continuity equation","a₁v₁","a1v1","venturi","fluid flow","streamline"],
    ex:{hose:["hose","nozzle"],wing:[" wing","aeroplane","airplane","aircraft","aerofoil","airfoil"],atomiser:["atomiser","atomizer","perfume","spray bottle"],river:["river","canal"]},
    param:{A1:["area"],v1:["speed"]},
    bb:["bernoulli","continuity equation","a₁v₁","a1v1","venturi","nozzle","atomiser","atomizer","aerofoil","airfoil","wing lift","river narrows","stream tube"]},
  es:{law:["bernoulli","ecuación de continuidad","venturi","flujo de fluidos","línea de corriente"],
    ex:{hose:["manguera","boquilla"],wing:["ala de","avión","aeronave"],atomiser:["atomizador","perfume","pulverizador"],river:["río","canal"]},
    param:{A1:["área"],v1:["rapidez"]},
    bb:["bernoulli","continuidad","venturi","boquilla","atomizador","ala de un avión","ala del avión"]},
  hi:{law:["बरनौली","बर्नौली","सांतत्य समीकरण","तरल प्रवाह","धारारेखा"],
    ex:{hose:["पाइप की टोंटी","नली की टोंटी","पाइप"],wing:["पंख","हवाई जहाज़","विमान"],atomiser:["इत्र","फुहारा","स्प्रे"],river:["नदी","नहर"]},
    param:{A1:["क्षेत्रफल"],v1:["चाल"]},
    bb:["बरनौली","बर्नौली","सांतत्य","टोंटी","इत्र का फुहारा","हवाई जहाज़ के पंख"]},
  te:{law:["బెర్నౌలీ","అవిచ్ఛిన్నతా సమీకరణ","ద్రవ ప్రవాహ","ప్రవాహ రేఖ"],
    ex:{hose:["పైపు ముక్కు","తోట పైపు","పైపు"],wing:["రెక్క","విమాన"],atomiser:["సెంటు","స్ప్రే","అటామైజర్"],river:["నది","కాలువ"]},
    param:{A1:["వైశాల్యం"],v1:["వడి"]},
    bb:["బెర్నౌలీ","అవిచ్ఛిన్నతా","పైపు ముక్కు","అటామైజర్","విమాన రెక్క"]},
  ta:{law:["பெர்னௌலி","பெர்னோலி","தொடர்மை சமன்பாடு","பாய்ம ஓட்ட","ஓட்டக் கோடு"],
    ex:{hose:["குழாய் முனை","தோட்டக் குழாய்"],wing:["இறக்கை","விமான"],atomiser:["வாசனைத் திரவ","தெளிப்பான்"],river:["ஆறு","ஆற்றின்","நதி","கால்வாய்"]},
    param:{A1:["பரப்பு"],v1:["வேகம்"]},
    bb:["பெர்னௌலி","பெர்னோலி","தொடர்மை","குழாய் முனை","தெளிப்பான்","விமான இறக்கை"]},
  kn:{law:["ಬರ್ನೌಲಿ","ಬರ್ನೋಲಿ","ನಿರಂತರತೆಯ ಸಮೀಕರಣ","ದ್ರವ ಹರಿವು","ಹರಿವಿನ ರೇಖೆ"],
    ex:{hose:["ಪೈಪ್ ನಳಿಕೆ","ತೋಟದ ಪೈಪ್"],wing:["ರೆಕ್ಕೆ","ವಿಮಾನ"],atomiser:["ಸುಗಂಧ","ಸಿಂಪಡಿಕ","ಸ್ಪ್ರೇ"],river:["ನದಿ","ಕಾಲುವೆ"]},
    param:{A1:["ವಿಸ್ತೀರ್ಣ"],v1:["ಜವ"]},
    bb:["ಬರ್ನೌಲಿ","ಬರ್ನೋಲಿ","ನಿರಂತರತೆಯ","ಪೈಪ್ ನಳಿಕೆ","ಸಿಂಪಡಿಕ","ವಿಮಾನದ ರೆಕ್ಕೆ"]}
}
});
})(window.TB);
