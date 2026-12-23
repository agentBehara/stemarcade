// Resistance of a Wire (resistivity) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='resistivity', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// materials: resistivity in units of 10⁻⁸ Ω·m, and a wire colour
const MATS=[['copper',1.7,'#c77b3a'],['alu',2.8,'#b0bec5'],['tungsten',5.6,'#9e9e9e'],['iron',10,'#78909c'],['const',49,'#c8a165'],['nichrome',110,'#8d8d7a']];
const ALPHA={copper:0.0039,alu:0.0040,tungsten:0.0045,iron:0.005,const:0.00001,nichrome:0.0004};   // temperature coefficient of resistivity, per °C near 20 °C
const TEMP=/(-?\d+(?:\.\d+)?)\s*(°\s*c|℃|degrees? c|deg c|grados|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ)/;
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const ease=u=>u*u*(3-2*u);
const NUM='(\\d+(?:\\.\\d+)?)';
const AREA=new RegExp(NUM+'\\s*(mm²|mm2|mm\\^2|sq\\.?\\s*mm|square mm|मिमी²|వర్గ మి\\.?మీ|சதுர மி\\.?மீ|ಚದರ ಮಿ\\.?ಮೀ)');
const CM=new RegExp(NUM+'\\s*(cm|सेमी|సెం\\.?మీ|செ\\.?மீ|ಸೆಂ\\.?ಮೀ|centímetros?)(?![a-z²23³])');
const SCI=/(\d+(?:\.\d+)?)\s*x\s*10\s*(?:\^\s*)?(?:-|−|⁻)\s*(8|⁸|6|⁶)/;
const RHO=/(?:ρ|rho)\s*=?\s*(\d+(?:\.\d+)?)/;
TB.topic({
id:ID, subj:'phy', ord:3.2, short:"R = ρL/A",
hint:["length","ohm"],
route:[{re:'\\d\\s*(mm²|mm2|mm\\^2|sq\\.? ?mm)|resistivit|resistividad|cross.?section|ω\\s*·?\\s*m\\b', s:7},{kw:'rb', s:6}],
formula:'R = ρ × L ÷ A',
params:{ rho:{l:'p.rho',u:'× 10⁻⁸ Ω·m',min:1,max:150,step:0.1}, L:{l:'p.L',u:'m',min:0.01,max:1000,step:0.01,kind:'length'}, A:{l:'p.A',u:'mm²',min:0.01,max:50,step:0.01},
  T:{l:'p.T',u:'°C',min:-50,max:3000,step:1} },
examples:[
  {id:'cord',set:{rho:1.7,L:20,A:0.75,T:20}},
  {id:'lab',set:{rho:49,L:1,A:0.2,T:20}},
  {id:'heater',set:{rho:110,L:5,A:0.1,T:20}},
  {id:'cable',set:{rho:2.8,L:200,A:16,T:20}},
  {id:'headlamp',set:{rho:5.6,L:0.05,A:0.01,T:2500}}
],
calc(p){ const R=p.rho*p.L/p.A*0.01; let near=MATS[0], best=1e9; MATS.forEach(M=>{ const d=Math.abs(Math.log(p.rho/M[1])); if(d<best){ best=d; near=M; } });
  const T=isFinite(+p.T)?+p.T:20, al=ALPHA[near[0]], k=Math.max(1+al*(T-20),0.05);
  return {R,R2:2*R,Rh:R/2,near:near[0],col:near[2],P:230*230/R,T,al,k,RT:R*k,sig:1e8/p.rho}; },
vals(p,r,ex){ return [[tx('v.mat'),tx('m.'+r.near)],[tx('v.rho'),fmt(p.rho)+' × 10⁻⁸ Ω·m'],[tx('v.L'),fm(p.L)+' m'],[tx('v.A'),fm(p.A)+' mm² = '+fm(p.A)+' × 10⁻⁶ m²'],[tx('v.R'),fm(r.R)+' Ω'],
  [tx('v.R2'),fm(r.R2)+' Ω'],[tx('v.Rh'),fm(r.Rh)+' Ω'],[tx('v.RT',{T:fmt(r.T)}),fm(r.RT)+' Ω'],[tx('v.sig'),fmt(r.sig/1e6)+' × 10⁶ S/m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const rho=fmt(p.rho), L=fm(p.L), A=fm(p.A), R=fm(r.R), m=tx('m.'+r.near), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the material are filled in with {placeholders}.
  const id=['cord','lab','heater','cable','headlamp'].includes(ex.id)?ex.id:'lab';
  out.push(S('ex_'+id,{L,A,rho,m}));
  out.push(S('idea'));
  out.push(S('calc',{rho,L,A,R}));
  out.push(S('twice',{r2:fm(r.R2),rh:fm(r.Rh)})+(Math.abs(r.T-20)>=1?' '+S('hot',{T:fmt(r.T),k:fmt(r.k),rt:fm(r.RT)}):''));
  out.push(S('x_'+id,{P:fmt(r.P)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{rho:fmt(p.rho),L:fm(p.L),A:fm(p.A),R:fm(r.R)}), tx('t2',{R2:fm(r.R2),Rh:fm(r.Rh)}), tx('t3'),
  tx('t4.'+ex.id,{V:fm(10*r.R),W:fmt(100*r.R),P:fmt(r.P),Rc:fm(1.7*p.L/p.A*0.01),Rh:fm(r.Rh),RT:fm(r.RT),k:fmt(r.k)}),
  tx('t5',{m:tx('m.'+r.near),a:fmt(r.al,5),T:fmt(r.T),RT:fm(r.RT),k:fmt(r.k)}), tx('t6',{s:fmt(r.sig/1e6)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, u=done?1:clamp((t%6)/3,0,1), e=ease(u), ink=THEME.ink;
  // the example picture (top left)
  if(ex.id==='cord'){
    c.fillStyle='#8d6e63'; c.fillRect(0,300,580,10);
    c.fillStyle='#ef6c00'; c.beginPath(); c.arc(150,200,80,0,7); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=3; for(let i=0;i<6;i++){ c.beginPath(); c.arc(150,200,28+i*9,0,7); c.stroke(); }
    c.fillStyle='#37474f'; c.beginPath(); c.arc(150,200,22,0,7); c.fill(); c.save(); c.translate(150,200); c.rotate(done?0:t*0.8); c.fillStyle='#eceff1'; c.fillRect(-4,-20,8,40); c.restore();
    c.strokeStyle='#ef6c00'; c.lineWidth=6; c.beginPath(); c.moveTo(230,200); c.quadraticCurveTo(320,290,400,250); c.stroke(); c.fillStyle='#eceff1'; rr(c,400,220,120,60,10); c.fill();
    c.fillStyle='#455a64'; [430,470].forEach(x=>{ c.fillRect(x-4,240,4,14); c.fillRect(x+4,240,4,14); });
  } else if(ex.id==='lab'){
    c.fillStyle='#795548'; rr(c,40,200,500,80,8); c.fill(); c.fillStyle='#fff8e1'; c.fillRect(60,250,460,14); c.fillStyle='#5d4037'; for(let i=0;i<=20;i++) c.fillRect(60+i*23,250,1.5,i%5?6:14);
    c.strokeStyle=r.col; c.lineWidth=clamp(2+Math.sqrt(p.A)*4,2,12); c.beginPath(); c.moveTo(70,232); c.lineTo(510,232); c.stroke();
    c.fillStyle='#e53935'; c.fillRect(64,222,16,20); c.fillStyle='#212121'; c.fillRect(500,222,16,20);
    c.fillStyle='#eceff1'; c.beginPath(); c.arc(290,140,46,0,7); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=3; c.stroke();
    const a=-Math.PI*0.8+Math.PI*0.6*clamp(Math.log10(1+r.R)/2.5,0,1)*e; c.strokeStyle='#c62828'; c.beginPath(); c.moveTo(290,150); c.lineTo(290+38*Math.cos(a),150+38*Math.sin(a)); c.stroke(); label(c,'Ω',290,172,'#37474f',13);
  } else if(ex.id==='heater'){
    c.fillStyle='#bcaaa4'; c.fillRect(0,300,580,10);
    c.fillStyle='#607d8b'; rr(c,120,100,300,190,18); c.fill(); c.fillStyle='#37474f'; rr(c,140,120,260,150,10); c.fill();
    const glow=clamp(Math.log10(1+r.P)/3.3,0.05,1)*(done?1:0.85+0.15*Math.sin(t*5)); c.strokeStyle=`rgba(255,${Math.round(200-120*glow)},60,${0.35+0.65*glow})`; c.lineWidth=5;
    for(let k=0;k<3;k++){ const y=150+k*44; c.beginPath(); for(let x=155;x<=385;x+=5) c.lineTo(x,y+7*Math.sin((x-155)/5*1.2)); c.stroke(); }
    c.fillStyle='#455a64'; c.fillRect(150,290,30,14); c.fillRect(360,290,30,14);
  } else if(ex.id==='headlamp'){
    sky(c,W,H,'#1a237e','#3949ab'); c.fillStyle='#424242'; c.fillRect(0,300,580,10);
    c.fillStyle='#1565c0'; rr(c,30,170,260,110,24); c.fill(); c.fillStyle='#212121'; [90,230].forEach(x=>{ c.beginPath(); c.arc(x,282,24,0,7); c.fill(); });
    const hot=clamp((r.T-20)/2500,0,1)*(done?1:0.9+0.1*Math.sin(t*6)); const g=c.createLinearGradient(290,215,560,215); g.addColorStop(0,`rgba(255,245,157,${0.15+0.7*hot})`); g.addColorStop(1,'rgba(255,245,157,0)');
    c.fillStyle=g; c.beginPath(); c.moveTo(290,205); c.lineTo(570,150); c.lineTo(570,280); c.lineTo(290,228); c.closePath(); c.fill();
    c.fillStyle='#eceff1'; c.beginPath(); c.arc(282,216,16,0,7); c.fill(); c.strokeStyle=`rgb(255,${Math.round(220-120*hot)},${Math.round(120-100*hot)})`; c.lineWidth=3; c.beginPath(); for(let x=272;x<=292;x+=2) c.lineTo(x,216+3*Math.sin(x)); c.stroke();
    label(c,'T = '+fmt(r.T)+' °C',160,140,THEME.fric,15);
  } else {
    sky(c,W,H,'#4fc3f7','#b3e5fc'); c.fillStyle='#7cb342'; c.fillRect(0,300,580,10);
    c.fillStyle='#6d4c41'; [80,480].forEach(x=>{ c.fillRect(x-6,110,12,195); c.fillRect(x-40,118,80,8); });
    c.strokeStyle=r.col; c.lineWidth=clamp(1.5+Math.sqrt(p.A),2,8); [-30,30].forEach(dx=>{ c.beginPath(); c.moveTo(80+dx,118); c.quadraticCurveTo(280,170+(done?0:4*Math.sin(t*1.3)),480+dx,118); c.stroke(); });
    c.fillStyle='#ffcc80'; c.fillRect(250,230,90,70); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(240,230); c.lineTo(295,190); c.lineTo(350,230); c.closePath(); c.fill(); c.fillStyle='#fff59d'; c.fillRect(270,250,20,20);
  }
  // the wire itself: length and thickness scale (log) with L and A; electrons drift through it
  const y=400, x0=40, Lpx=90+430*clamp(Math.log10(p.L/0.01)/5,0,1), th=6+42*clamp(Math.sqrt(p.A/50),0,1), x1=x0+Lpx;
  c.fillStyle=r.col; rr(c,x0,y-th/2,Lpx,th,th/2); c.fill(); c.fillStyle='rgba(255,255,255,0.25)'; c.fillRect(x0+6,y-th/2+2,Lpx-12,Math.max(2,th*0.18));
  c.fillStyle='rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(x1,y,th*0.22+2,th/2,0,0,7); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=2; c.stroke();
  const sp=clamp(60/Math.sqrt(p.rho),4,60), n=Math.max(3,Math.round(Lpx/40));
  for(let i=0;i<n;i++){ const ph=((i/n)+(done?0:t*sp/Lpx))%1, jit=done?0:Math.sin(t*20+i*3)*Math.min(th/3,clamp(p.rho/40,0,1)*5); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(x0+8+ph*(Lpx-16),y+jit,Math.min(4,th/3),0,7); c.fill(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y+th/2+16); c.lineTo(x1,y+th/2+16); c.moveTo(x0,y+th/2+8); c.lineTo(x0,y+th/2+24); c.moveTo(x1,y+th/2+8); c.lineTo(x1,y+th/2+24); c.stroke();
  label(c,'L = '+fm(p.L)+' m',(x0+x1)/2,y+th/2+36,ink,16); label(c,'A = '+fm(p.A)+' mm²',x1+16,y-th/2-16,THEME.gold,15,'left');
  label(c,tx('m.'+r.near),x0+60,y-th/2-16,ink,14);
  // bar chart: this wire, twice as long, twice as thick
  const bx=630, by=470, bh=210, bw=56, Rmax=Math.max(r.R2,r.RT), bars=[[tx('c.now'),r.R,THEME.vel],[tx('c.long'),r.R2,THEME.fric],[tx('c.thick'),r.Rh,THEME.good],[fmt(r.T)+' °C',r.RT,THEME.force]];
  c.fillStyle=THEME.panel; rr(c,bx-24,by-bh-70,320,bh+130,12); c.fill();
  bars.forEach(([lab,v,col],i)=>{ const h=bh*(v/Rmax)*e, x=bx+i*75; c.fillStyle=col; rr(c,x,by-h,bw,Math.max(h,2),6); c.fill();
    label(c,fm(v)+' Ω',x+bw/2,by-h-16,col,14); label(c,lab,x+bw/2,by+22,ink,13); });
  label(c,'R',bx-4,by-bh-48,ink,15,'left');
  readout(c,['ρ = '+fmt(p.rho)+' × 10⁻⁸ Ω·m','L = '+fm(p.L)+' m','A = '+fm(p.A)+' mm²','R = ρL ÷ A = '+fm(r.R)+' Ω','R_T = R[1 + α(T − 20)] = '+fm(r.RT)+' Ω'],W-300,12);
},
problems(p,r,ex){
  const cur=ex&&ex.id==='headlamp'?{from:true,q:tx('q1h',{rho:fmt(p.rho),L:fm(p.L),A:fm(p.A),T:fmt(r.T),a:fmt(r.al,5)}),steps:['R = ρ × L ÷ A',`R = ${fmt(p.rho)} × 10⁻⁸ × ${fm(p.L)} ÷ (${fm(p.A)} × 10⁻⁶) = ${fm(r.R)} Ω`,`R_T = R[1 + α(T − 20)] = ${fm(r.R)} × (1 + ${fmt(r.al,5)} × ${fmt(r.T-20)})`],ans:`R = ${fm(r.R)} Ω → R_T = ${fm(r.RT)} Ω`}:{from:true,q:tx('q1',{rho:fmt(p.rho),L:fm(p.L),A:fm(p.A)}),steps:['R = ρ × L ÷ A',`R = ${fmt(p.rho)} × 10⁻⁸ × ${fm(p.L)} ÷ (${fm(p.A)} × 10⁻⁶)`],ans:`R = ${fm(r.R)} Ω`};
  const L2=pick([10,20,50,100]), A2=pick([0.5,1,2.5]), R2=1.7*L2/A2*0.01;
  const q2={q:tx('q2',{L:L2,A:A2}),steps:['R = ρ × L ÷ A',`R = 1.7 × 10⁻⁸ × ${L2} ÷ (${A2} × 10⁻⁶)`],ans:`R = ${fm(R2)} Ω`};
  const R3=pick([6,12,24]), k3=pick([2,3]), a3=pick([2,3,4]);
  const q3={q:tx('q3',{R:R3,k:k3,a:a3}),steps:[tx('s3a'),`R₂ = ${R3} × ${k3} ÷ ${a3}`],ans:`R₂ = ${fm(R3*k3/a3)} Ω`};
  const R4=pick([11,22,55,110]), A4=pick([0.1,0.2,0.5]);
  const q4={q:tx('q4',{R:R4,A:A4}),steps:['L = R × A ÷ ρ',`L = ${R4} × ${A4} × 10⁻⁶ ÷ (1.1 × 10⁻⁶)`],ans:`L = ${fm(R4*A4/1.1)} m`};
  const R5=pick([10,20,50]), T5=pick([70,120,220]);
  const q5={q:tx('q5',{R:R5,T:T5}),steps:['R_T = R₂₀[1 + α(T − 20)]',`R_T = ${R5} × (1 + 0.0039 × ${T5-20})`],ans:`R_T = ${fm(R5*(1+0.0039*(T5-20)))} Ω`};
  const r6=pick([[1.7,'m.copper'],[2.8,'m.alu'],[110,'m.nichrome']]);
  const q6={q:tx('q6',{m:tx(r6[1]),rho:r6[0]}),steps:['σ = 1 ÷ ρ',`σ = 1 ÷ (${r6[0]} × 10⁻⁸)`],ans:`σ = ${fmt(1e2/r6[0])} × 10⁶ S/m`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let rho=null, L=null, A=null, R=null, m;
  const mat=MATS.find(M=>x.has(q,(x.KW.mat||{})[M[0]]||[])); if(mat) rho=mat[1];
  if((m=SCI.exec(q))){ rho=+m[1]*(/8|⁸/.test(m[2])?1:100); take(+m[1]); nums.forEach(n=>{ if(n.kind!=='used'&&[10,8,-8,6,-6].includes(n.v)) n.kind='used'; }); }
  else if((m=RHO.exec(q))){ rho=+m[1]; take(rho); }
  if((m=AREA.exec(q))){ A=+m[1]; take(A); }
  const ls=x.byKind('length'); if(ls[0]) L=ls[0].v*ls[0].f; else if((m=CM.exec(q))){ L=+m[1]/100; take(+m[1]); }
  const rs=x.byKind('ohm'); if(rs[0]) R=rs[0].v*rs[0].f;
  if(rho!=null) setP('rho',rho,mat&&!SCI.test(q)&&!RHO.test(q)?tx('und.mat',{m:tx('m.'+mat[0]),rho:fmt(rho)}):null);
  if(L!=null) setP('L',L); if(A!=null) setP('A',A);
  if((m=TEMP.exec(q))){ take(+m[1]); setP('T',+m[1],'T = '+m[1]+' °C'); }
  if(R!=null){ const RH=rho!=null?rho:x.p.rho;
    if(L==null){ const Ar=A!=null?A:x.p.A; setP('L',R*Ar/(RH*0.01),tx('und.L',{R:fm(R),L:fm(R*Ar/(RH*0.01))})); }
    else if(A==null) setP('A',RH*L*0.01/R,tx('und.A',{R:fm(R),A:fm(RH*L*0.01/R)})); }
},
tests:[
  ["en","extension cord with 20 m of copper wire of 0.75 mm² cross-section","cord",{"rho":1.7,"L":20,"A":0.75}],
  ["en","thin constantan wire in the school lab: 1 m long, 0.2 mm²","lab",{"rho":49,"L":1,"A":0.2}],
  ["en","heater coil of nichrome, 5 m long, 0.1 mm² cross-section","heater",{"rho":110,"L":5,"A":0.1}],
  ["en","aluminium power line cable 200 m long with 16 mm² area","cable",{"rho":2.8,"L":200,"A":16}],
  ["en","what length of nichrome heater wire of 0.1 mm² gives 55 ohm?","heater",{"rho":110,"A":0.1,"L":5}],
  ["es","alargador de cobre: 20 m de cable de 0.75 mm²","cord",{"rho":1.7,"L":20,"A":0.75}],
  ["hi","हीटर की नाइक्रोम कुंडली 5 मीटर लंबी, अनुप्रस्थ काट 0.1 mm²","heater",{"rho":110,"L":5,"A":0.1}],
  ["hi","ताँबे के 20 मीटर तार वाला एक्सटेंशन कॉर्ड, 0.75 mm²","cord",{"rho":1.7,"L":20,"A":0.75}],
  ["te","అల్యూమినియం విద్యుత్ లైన్ తీగ 200 మీటర్లు, 16 mm²","cable",{"rho":2.8,"L":200,"A":16}],
  ["ta","ஆய்வகத்தில் கான்ஸ்டன்டன் கம்பி 1 மீட்டர், 0.2 mm²","lab",{"rho":49,"L":1,"A":0.2}],
  ["kn","ನೈಕ್ರೋಮ್ ಹೀಟರ್ ಸುರುಳಿ 5 ಮೀಟರ್, 0.1 mm²","heater",{"rho":110,"L":5,"A":0.1}],
  ["en","car headlamp tungsten filament 0.05 m long, 0.01 mm² cross-section, hot at 2500 °C","headlamp",{"rho":5.6,"L":0.05,"A":0.01,"T":2500}],
  ["es","faro del coche: filamento de wolframio a 2500 °C","headlamp",{"rho":5.6,"T":2500}],
  ["hi","कार हेडलैंप का टंगस्टन तंतु 2500 °C पर","headlamp",{"rho":5.6,"T":2500}],
  ["te","కారు హెడ్‌ల్యాంప్ టంగ్‌స్టన్ ఫిలమెంట్ 2500 °C వద్ద","headlamp",{"T":2500}],
  ["ta","கார் முகப்பு விளக்கு டங்ஸ்டன் இழை 2500 °C இல்","headlamp",{"T":2500}],
  ["kn","ಕಾರಿನ ಹೆಡ್‌ಲ್ಯಾಂಪ್ ಟಂಗ್‌ಸ್ಟನ್ ತಂತು 2500 °C ನಲ್ಲಿ","headlamp",{"T":2500}]
],
i18n:{
 en:{
   "sw.ex_cord":"An extension cord has a wire {L} m long and {A} mm² thick (its cut end has an area of {A} square millimetres). Its resistivity number is {rho}, closest to <b>{m}</b>.","sw.ex_lab":"In the lab we test a wire {L} m long and {A} mm² thick (its cut end has an area of {A} square millimetres). Its resistivity number is {rho}, closest to <b>{m}</b>.","sw.ex_heater":"A heater coil is a wire {L} m long and {A} mm² thick (its cut end has an area of {A} square millimetres). Its resistivity number is {rho}, closest to <b>{m}</b>.","sw.ex_cable":"A power line cable is {L} m long and {A} mm² thick (its cut end has an area of {A} square millimetres). Its resistivity number is {rho}, closest to <b>{m}</b>.","sw.ex_headlamp":"A car headlamp's filament is a tiny wire {L} m long and {A} mm² thick (its cut end has an area of {A} square millimetres). Its resistivity number is {rho}, closest to <b>{m}</b>.","sw.idea":"<b>Resistance</b> is how much a wire holds back the electricity (in Ω, ohms). A <b>longer</b> wire resists more; a <b>thicker</b> wire resists less; some materials resist more than others (the <b>resistivity</b>).","sw.calc":"With these units, resistance = resistivity number × length ÷ area ÷ 100 = {rho} × {L} ÷ {A} ÷ 100 = <b>{R} Ω</b>.","sw.twice":"Twice as long: {r2} Ω. Twice the area (a thicker wire): {rh} Ω.","sw.hot":"Hot metal resists more: at {T} °C it becomes about {k} times bigger, <b>{rt} Ω</b>.","sw.x_cord":"Thin, long cords get warm with big loads: wasted heat. Never overload a cord.","sw.x_lab":"Measure it for different lengths: the resistance grows in step with the length.","sw.x_heater":"On 230 V mains this coil gives about {P} W of heat. Mains can kill: heaters are repaired only by a qualified person.","sw.x_cable":"Aluminium resists a bit more than copper, but it is much lighter and cheaper, so power lines use thick aluminium.","sw.x_headlamp":"That is why a bulb takes a big rush of current at the moment it is switched on, when it is still cold.","sw.try":"Try it: double the length slider and watch the resistance double.",
  "p.T":"temperature T","ex.headlamp":"🚗 Car headlamp filament (hot vs cold)","v.RT":"resistance at {T} °C","v.sig":"conductivity σ = 1 ÷ ρ","t4.headlamp":"A tungsten filament glows near 2500 °C, where its resistance is {RT} Ω, about {k} times the cold value. That is why a bulb takes a big surge of current the instant it is switched on, and often fails then.","t5":"Resistivity changes with temperature: ρ_T = ρ₀[1 + α(T − T₀)]. For {m}, α = {a} per °C, so at {T} °C the wire has R = {RT} Ω, {k} times its value at 20 °C. Metals rise; constantan hardly changes, which is why it is used in standard resistors.","t6":"Conductivity is the opposite of resistivity: σ = 1 ÷ ρ = {s} × 10⁶ S/m here. In semiconductors such as silicon, ρ falls as they get hotter, the opposite of metals.","q1h":"On the board: a tungsten filament has ρ = {rho} × 10⁻⁸ Ω·m at 20 °C, length {L} m and cross-section {A} mm². Find its resistance cold and at {T} °C. (α = {a} per °C)","q5":"A copper coil has a resistance of {R} Ω at 20 °C. Find its resistance at {T} °C. (α = 0.0039 per °C)","q6":"The resistivity of {m} is {rho} × 10⁻⁸ Ω·m. Find its conductivity.",
  "name":"Resistance of a Wire",
  "fsub":"ρ = resistivity of the material, L = length, A = cross-section area: longer wire, more R; thicker wire, less R",
  "idea":"A wire's resistance depends on what it is made of (its resistivity ρ), how long it is, and how thick it is.",
  "p.rho":"resistivity ρ","p.L":"length L","p.A":"cross-section A",
  "ex.cord":"🔌 Extension cord","ex.lab":"🔬 Thick vs thin wire (lab)","ex.heater":"🔥 Heater coil","ex.cable":"⚡ Power line cable",
  "v.mat":"material (closest)","v.rho":"resistivity ρ","v.L":"length L","v.A":"cross-section A","v.R":"resistance R","v.R2":"same wire, 2 × as long","v.Rh":"same wire, 2 × the area",
  "t1":"R = ρL ÷ A = {rho} × 10⁻⁸ × {L} ÷ ({A} × 10⁻⁶) = {R} Ω.",
  "t2":"Double the length and R doubles to {R2} Ω; double the cross-section area (a thicker wire) and R halves to {Rh} Ω.",
  "t3":"Ask: why are heater coils made of nichrome but house wiring of copper? (Nichrome's resistivity is about 65 times copper's: it gets hot, while copper wastes little energy.)",
  "t4.cord":"With 10 A through it, this cord loses {V} V and turns {W} W into heat. That is why long, thin extension cords get warm under heavy loads.",
  "t4.lab":"In the lab, measure V and I for different lengths: R grows in step with L. A wire twice as thick in area gives only {Rh} Ω.",
  "t4.heater":"On 230 V this coil takes P = V² ÷ R = {P} W. A shorter coil has less resistance and gives more heat.",
  "t4.cable":"Aluminium has a higher resistivity than copper, but it is about three times lighter and cheaper, so overhead lines use thick aluminium. In copper this cable would be {Rc} Ω.",
  "q1":"On the board: a wire has resistivity {rho} × 10⁻⁸ Ω·m, length {L} m and cross-section {A} mm². What is its resistance?",
  "q2":"A copper wire (ρ = 1.7 × 10⁻⁸ Ω·m) is {L} m long with a cross-section of {A} mm². Find its resistance.",
  "q3":"A wire has a resistance of {R} Ω. A wire of the same material is {k} times as long and has {a} times the cross-section area. What is its resistance?",
  "s3a":"R grows with length and falls with area: R₂ = R × (length factor) ÷ (area factor)",
  "q4":"A heater needs a resistance of {R} Ω. What length of nichrome wire (ρ = 1.1 × 10⁻⁶ Ω·m) with a cross-section of {A} mm² is needed?",
  "und.mat":"{m}: ρ = {rho} × 10⁻⁸ Ω·m","und.L":"R = {R} Ω → L = RA ÷ ρ = {L} m","und.A":"R = {R} Ω → A = ρL ÷ R = {A} mm²",
  "m.copper":"copper","m.alu":"aluminium","m.tungsten":"tungsten","m.iron":"iron","m.const":"constantan","m.nichrome":"nichrome",
  "c.now":"this wire","c.long":"2 × long","c.thick":"2 × thick"
 },
 es:{
   "sw.ex_cord":"Un alargador tiene un cable de {L} m de largo y {A} mm² de grosor (su extremo cortado tiene un área de {A} milímetros cuadrados). Su número de resistividad es {rho}, el más parecido al del <b>{m}</b>.","sw.ex_lab":"En el laboratorio probamos un cable de {L} m de largo y {A} mm² de grosor (su extremo cortado tiene un área de {A} milímetros cuadrados). Su número de resistividad es {rho}, el más parecido al del <b>{m}</b>.","sw.ex_heater":"La resistencia de un calentador es un cable de {L} m de largo y {A} mm² de grosor (su extremo cortado tiene un área de {A} milímetros cuadrados). Su número de resistividad es {rho}, el más parecido al del <b>{m}</b>.","sw.ex_cable":"Un cable de una línea eléctrica mide {L} m de largo y {A} mm² de grosor (su extremo cortado tiene un área de {A} milímetros cuadrados). Su número de resistividad es {rho}, el más parecido al del <b>{m}</b>.","sw.ex_headlamp":"El filamento del faro de un coche es un cable diminuto de {L} m de largo y {A} mm² de grosor (su extremo cortado tiene un área de {A} milímetros cuadrados). Su número de resistividad es {rho}, el más parecido al del <b>{m}</b>.","sw.idea":"La <b>resistencia</b> es cuánto frena un cable a la electricidad (en Ω, ohmios). Un cable <b>más largo</b> se opone más; uno <b>más grueso</b> se opone menos; algunos materiales se oponen más que otros (la <b>resistividad</b>).","sw.calc":"Con estas unidades, resistencia = número de resistividad × longitud ÷ área ÷ 100 = {rho} × {L} ÷ {A} ÷ 100 = <b>{R} Ω</b>.","sw.twice":"El doble de largo: {r2} Ω. El doble de área (un cable más grueso): {rh} Ω.","sw.hot":"El metal caliente se opone más: a {T} °C se hace unas {k} veces mayor, <b>{rt} Ω</b>.","sw.x_cord":"Los alargadores finos y largos se calientan con cargas grandes: calor desperdiciado. Nunca sobrecargues un alargador.","sw.x_lab":"Mídelo con distintas longitudes: la resistencia crece al mismo paso que la longitud.","sw.x_heater":"Con la red de 230 V esta resistencia da unos {P} W de calor. La red eléctrica puede matar: los calentadores solo los repara una persona cualificada.","sw.x_cable":"El aluminio se opone un poco más que el cobre, pero es mucho más ligero y barato, así que las líneas eléctricas usan aluminio grueso.","sw.x_headlamp":"Por eso una bombilla recibe un gran golpe de corriente justo al encenderla, cuando aún está fría.","sw.try":"Pruébalo: duplica el control de longitud y mira cómo se duplica la resistencia.",
  "p.T":"temperatura T","ex.headlamp":"🚗 Filamento del faro del coche (caliente y frío)","v.RT":"resistencia a {T} °C","v.sig":"conductividad σ = 1 ÷ ρ","t4.headlamp":"Un filamento de wolframio brilla cerca de 2500 °C, donde su resistencia es {RT} Ω, unas {k} veces el valor en frío. Por eso una bombilla toma un gran pico de corriente justo al encenderse, y a menudo se funde en ese momento.","t5":"La resistividad cambia con la temperatura: ρ_T = ρ₀[1 + α(T − T₀)]. Para el {m}, α = {a} por °C, así que a {T} °C el cable tiene R = {RT} Ω, {k} veces su valor a 20 °C. En los metales sube; el constantán casi no cambia, por eso se usa en resistencias patrón.","t6":"La conductividad es lo contrario de la resistividad: σ = 1 ÷ ρ = {s} × 10⁶ S/m aquí. En los semiconductores como el silicio, ρ baja al calentarse, al revés que en los metales.","q1h":"En la pizarra: un filamento de wolframio tiene ρ = {rho} × 10⁻⁸ Ω·m a 20 °C, longitud {L} m y sección {A} mm². Halla su resistencia en frío y a {T} °C. (α = {a} por °C)","q5":"Una bobina de cobre tiene {R} Ω a 20 °C. Halla su resistencia a {T} °C. (α = 0,0039 por °C)","q6":"La resistividad del {m} es {rho} × 10⁻⁸ Ω·m. Halla su conductividad.",
  "name":"Resistencia de un cable",
  "fsub":"ρ = resistividad del material, L = longitud, A = área de la sección: cable más largo, más R; cable más grueso, menos R",
  "idea":"La resistencia de un cable depende de su material (su resistividad ρ), de su longitud y de su grosor.",
  "p.rho":"resistividad ρ","p.L":"longitud L","p.A":"sección A",
  "ex.cord":"🔌 Alargador","ex.lab":"🔬 Cable grueso o delgado (laboratorio)","ex.heater":"🔥 Resistencia de un calefactor","ex.cable":"⚡ Cable del tendido eléctrico",
  "v.mat":"material (más parecido)","v.rho":"resistividad ρ","v.L":"longitud L","v.A":"sección A","v.R":"resistencia R","v.R2":"mismo cable, el doble de largo","v.Rh":"mismo cable, el doble de sección",
  "t1":"R = ρL ÷ A = {rho} × 10⁻⁸ × {L} ÷ ({A} × 10⁻⁶) = {R} Ω.",
  "t2":"Si la longitud se duplica, R se duplica a {R2} Ω; si la sección se duplica (cable más grueso), R baja a la mitad: {Rh} Ω.",
  "t3":"Pregunta: ¿por qué las resistencias de los calefactores son de nicrom y los cables de casa de cobre? (La resistividad del nicrom es unas 65 veces la del cobre: se calienta, y el cobre desperdicia poca energía.)",
  "t4.cord":"Con 10 A, este alargador pierde {V} V y convierte {W} W en calor. Por eso los alargadores largos y delgados se calientan con cargas grandes.",
  "t4.lab":"En el laboratorio, mide V e I para distintas longitudes: R crece igual que L. Un cable con el doble de sección da solo {Rh} Ω.",
  "t4.heater":"A 230 V esta resistencia consume P = V² ÷ R = {P} W. Una resistencia más corta tiene menos R y da más calor.",
  "t4.cable":"El aluminio tiene mayor resistividad que el cobre, pero es unas tres veces más ligero y más barato; por eso las líneas aéreas usan aluminio grueso. De cobre, este cable tendría {Rc} Ω.",
  "q1":"En la pizarra: un cable tiene resistividad {rho} × 10⁻⁸ Ω·m, longitud {L} m y sección {A} mm². ¿Cuál es su resistencia?",
  "q2":"Un cable de cobre (ρ = 1.7 × 10⁻⁸ Ω·m) mide {L} m y tiene una sección de {A} mm². Halla su resistencia.",
  "q3":"Un cable tiene una resistencia de {R} Ω. Otro del mismo material es {k} veces más largo y tiene {a} veces la sección. ¿Qué resistencia tiene?",
  "s3a":"R crece con la longitud y baja con la sección: R₂ = R × (factor de longitud) ÷ (factor de sección)",
  "q4":"Un calefactor necesita una resistencia de {R} Ω. ¿Qué longitud de hilo de nicrom (ρ = 1.1 × 10⁻⁶ Ω·m) de {A} mm² de sección hace falta?",
  "und.mat":"{m}: ρ = {rho} × 10⁻⁸ Ω·m","und.L":"R = {R} Ω → L = RA ÷ ρ = {L} m","und.A":"R = {R} Ω → A = ρL ÷ R = {A} mm²",
  "m.copper":"cobre","m.alu":"aluminio","m.tungsten":"wolframio","m.iron":"hierro","m.const":"constantán","m.nichrome":"nicrom",
  "c.now":"este cable","c.long":"2 × largo","c.thick":"2 × grueso"
 },
 hi:{
   "sw.ex_cord":"एक एक्सटेंशन कॉर्ड का तार {L} m लंबा और {A} mm² मोटा है (उसके कटे सिरे का क्षेत्रफल {A} वर्ग मिलीमीटर है)। उसकी प्रतिरोधकता संख्या {rho} है; सबसे पास का पदार्थ: <b>{m}</b>।","sw.ex_lab":"प्रयोगशाला में हम जिस तार को जाँचते हैं वह {L} m लंबा और {A} mm² मोटा है (उसके कटे सिरे का क्षेत्रफल {A} वर्ग मिलीमीटर है)। उसकी प्रतिरोधकता संख्या {rho} है; सबसे पास का पदार्थ: <b>{m}</b>।","sw.ex_heater":"हीटर की कुंडली का तार {L} m लंबा और {A} mm² मोटा है (उसके कटे सिरे का क्षेत्रफल {A} वर्ग मिलीमीटर है)। उसकी प्रतिरोधकता संख्या {rho} है; सबसे पास का पदार्थ: <b>{m}</b>।","sw.ex_cable":"बिजली लाइन का केबल {L} m लंबा और {A} mm² मोटा है (उसके कटे सिरे का क्षेत्रफल {A} वर्ग मिलीमीटर है)। उसकी प्रतिरोधकता संख्या {rho} है; सबसे पास का पदार्थ: <b>{m}</b>।","sw.ex_headlamp":"कार हेडलैंप का तंतु एक नन्हा तार है, {L} m लंबा और {A} mm² मोटा है (उसके कटे सिरे का क्षेत्रफल {A} वर्ग मिलीमीटर है)। उसकी प्रतिरोधकता संख्या {rho} है; सबसे पास का पदार्थ: <b>{m}</b>।","sw.idea":"<b>प्रतिरोध</b> बताता है कि तार बिजली को कितना रोकता है (Ω, ओम में)। <b>लंबा</b> तार ज़्यादा रोकता है; <b>मोटा</b> तार कम रोकता है; कुछ पदार्थ दूसरों से ज़्यादा रोकते हैं (<b>प्रतिरोधकता</b>)।","sw.calc":"इन इकाइयों में, प्रतिरोध = प्रतिरोधकता संख्या × लंबाई ÷ क्षेत्रफल ÷ 100 = {rho} × {L} ÷ {A} ÷ 100 = <b>{R} Ω</b>।","sw.twice":"दोगुना लंबा: {r2} Ω। दोगुना क्षेत्रफल (मोटा तार): {rh} Ω।","sw.hot":"गरम धातु ज़्यादा रोकती है: {T} °C पर यह लगभग {k} गुना बड़ा हो जाता है, <b>{rt} Ω</b>।","sw.x_cord":"पतले, लंबे कॉर्ड बड़े भार पर गरम हो जाते हैं: बेकार गई गर्मी। कॉर्ड पर कभी ज़्यादा भार मत डालो।","sw.x_lab":"अलग-अलग लंबाइयों के लिए नापो: प्रतिरोध लंबाई के साथ-साथ बढ़ता है।","sw.x_heater":"230 V की मुख्य बिजली पर यह कुंडली लगभग {P} W गर्मी देती है। मुख्य बिजली जान ले सकती है: हीटर की मरम्मत केवल योग्य व्यक्ति ही करे।","sw.x_cable":"एल्युमिनियम ताँबे से थोड़ा ज़्यादा रोकता है, पर बहुत हल्का और सस्ता है, इसलिए बिजली लाइनों में मोटा एल्युमिनियम लगता है।","sw.x_headlamp":"इसीलिए बल्ब चालू करते ही, जब वह अभी ठंडा होता है, धारा का बड़ा झोंका लेता है।","sw.try":"करके देखो: लंबाई का स्लाइडर दोगुना करो और प्रतिरोध को दोगुना होते देखो।",
  "p.T":"ताप T","ex.headlamp":"🚗 कार हेडलैंप का तंतु (गरम और ठंडा)","v.RT":"{T} °C पर प्रतिरोध","v.sig":"चालकता σ = 1 ÷ ρ","t4.headlamp":"टंगस्टन तंतु लगभग 2500 °C पर चमकता है, जहाँ उसका प्रतिरोध {RT} Ω है, ठंडे मान का लगभग {k} गुना। इसीलिए स्विच दबाते ही बल्ब बड़ी धारा खींचता है और अक्सर उसी क्षण फ़्यूज़ होता है।","t5":"प्रतिरोधकता ताप के साथ बदलती है: ρ_T = ρ₀[1 + α(T − T₀)]। {m} के लिए α = {a} प्रति °C, इसलिए {T} °C पर तार का R = {RT} Ω, 20 °C वाले मान का {k} गुना। धातुओं में यह बढ़ती है; मैंगनिन-कॉन्स्टेंटन जैसी मिश्रधातु में लगभग नहीं बदलती, इसलिए मानक प्रतिरोधों में इनका उपयोग होता है।","t6":"चालकता प्रतिरोधकता का उलटा है: यहाँ σ = 1 ÷ ρ = {s} × 10⁶ S/m। सिलिकॉन जैसे अर्धचालकों में गरम होने पर ρ घटती है, धातुओं के उलट।","q1h":"बोर्ड पर: एक टंगस्टन तंतु की 20 °C पर ρ = {rho} × 10⁻⁸ Ω·m, लंबाई {L} m और अनुप्रस्थ काट {A} mm² है। ठंडा होने पर और {T} °C पर इसका प्रतिरोध ज्ञात करें। (α = {a} प्रति °C)","q5":"ताँबे की एक कुंडली का 20 °C पर प्रतिरोध {R} Ω है। {T} °C पर इसका प्रतिरोध ज्ञात करें। (α = 0.0039 प्रति °C)","q6":"{m} की प्रतिरोधकता {rho} × 10⁻⁸ Ω·m है। इसकी चालकता ज्ञात करें।",
  "name":"तार का प्रतिरोध",
  "fsub":"ρ = पदार्थ की प्रतिरोधकता, L = लंबाई, A = अनुप्रस्थ काट का क्षेत्रफल: लंबा तार, अधिक R; मोटा तार, कम R",
  "idea":"तार का प्रतिरोध उसके पदार्थ (प्रतिरोधकता ρ), उसकी लंबाई और उसकी मोटाई पर निर्भर करता है।",
  "p.rho":"प्रतिरोधकता ρ","p.L":"लंबाई L","p.A":"अनुप्रस्थ काट A",
  "ex.cord":"🔌 एक्सटेंशन कॉर्ड","ex.lab":"🔬 मोटा या पतला तार (प्रयोगशाला)","ex.heater":"🔥 हीटर की कुंडली","ex.cable":"⚡ बिजली की लाइन का तार",
  "v.mat":"पदार्थ (सबसे निकट)","v.rho":"प्रतिरोधकता ρ","v.L":"लंबाई L","v.A":"अनुप्रस्थ काट A","v.R":"प्रतिरोध R","v.R2":"वही तार, दोगुना लंबा","v.Rh":"वही तार, दोगुना क्षेत्रफल",
  "t1":"R = ρL ÷ A = {rho} × 10⁻⁸ × {L} ÷ ({A} × 10⁻⁶) = {R} Ω।",
  "t2":"लंबाई दोगुनी करें तो R दोगुना होकर {R2} Ω; अनुप्रस्थ काट दोगुना करें (मोटा तार) तो R आधा होकर {Rh} Ω।",
  "t3":"पूछिए: हीटर की कुंडली नाइक्रोम की और घर की वायरिंग ताँबे की क्यों होती है? (नाइक्रोम की प्रतिरोधकता ताँबे से लगभग 65 गुना है: वह गरम होता है, ताँबा कम ऊर्जा गँवाता है।)",
  "t4.cord":"10 A धारा पर यह कॉर्ड {V} V खोता है और {W} W को ऊष्मा में बदलता है। इसीलिए भारी उपकरणों पर लंबे पतले एक्सटेंशन गरम हो जाते हैं।",
  "t4.lab":"प्रयोगशाला में अलग-अलग लंबाइयों के लिए V और I मापें: R लंबाई के अनुपात में बढ़ता है। दोगुने क्षेत्रफल वाला तार केवल {Rh} Ω देता है।",
  "t4.heater":"230 V पर यह कुंडली P = V² ÷ R = {P} W लेती है। छोटी कुंडली का प्रतिरोध कम होता है और वह ज़्यादा ऊष्मा देती है।",
  "t4.cable":"एल्युमिनियम की प्रतिरोधकता ताँबे से अधिक है, पर वह लगभग तीन गुना हल्का और सस्ता है, इसलिए ऊपरी लाइनों में मोटा एल्युमिनियम तार लगता है। ताँबे का यही तार {Rc} Ω का होता।",
  "q1":"बोर्ड पर: एक तार की प्रतिरोधकता {rho} × 10⁻⁸ Ω·m, लंबाई {L} m और अनुप्रस्थ काट {A} mm² है। इसका प्रतिरोध कितना है?",
  "q2":"ताँबे का एक तार (ρ = 1.7 × 10⁻⁸ Ω·m) {L} m लंबा है और उसका अनुप्रस्थ काट {A} mm² है। उसका प्रतिरोध ज्ञात कीजिए।",
  "q3":"एक तार का प्रतिरोध {R} Ω है। उसी पदार्थ का दूसरा तार {k} गुना लंबा है और उसका अनुप्रस्थ काट {a} गुना है। उसका प्रतिरोध कितना है?",
  "s3a":"R लंबाई के साथ बढ़ता है और क्षेत्रफल के साथ घटता है: R₂ = R × (लंबाई का गुणक) ÷ (क्षेत्रफल का गुणक)",
  "q4":"एक हीटर को {R} Ω प्रतिरोध चाहिए। {A} mm² अनुप्रस्थ काट वाले नाइक्रोम तार (ρ = 1.1 × 10⁻⁶ Ω·m) की कितनी लंबाई चाहिए?",
  "und.mat":"{m}: ρ = {rho} × 10⁻⁸ Ω·m","und.L":"R = {R} Ω → L = RA ÷ ρ = {L} m","und.A":"R = {R} Ω → A = ρL ÷ R = {A} mm²",
  "m.copper":"ताँबा","m.alu":"एल्युमिनियम","m.tungsten":"टंगस्टन","m.iron":"लोहा","m.const":"कॉन्स्टेंटन","m.nichrome":"नाइक्रोम",
  "c.now":"यह तार","c.long":"2 × लंबा","c.thick":"2 × मोटा"
 },
 te:{
   "sw.ex_cord":"ఒక ఎక్స్‌టెన్షన్ కార్డ్ తీగ {L} m పొడవు, {A} mm² మందం (దాని కోసిన చివరి వైశాల్యం {A} చదరపు మిల్లీమీటర్లు). దాని విశిష్ట నిరోధ సంఖ్య {rho}; దగ్గరి పదార్థం: <b>{m}</b>.","sw.ex_lab":"ప్రయోగశాలలో మనం పరీక్షించే తీగ {L} m పొడవు, {A} mm² మందం (దాని కోసిన చివరి వైశాల్యం {A} చదరపు మిల్లీమీటర్లు). దాని విశిష్ట నిరోధ సంఖ్య {rho}; దగ్గరి పదార్థం: <b>{m}</b>.","sw.ex_heater":"హీటర్ చుట్ట తీగ {L} m పొడవు, {A} mm² మందం (దాని కోసిన చివరి వైశాల్యం {A} చదరపు మిల్లీమీటర్లు). దాని విశిష్ట నిరోధ సంఖ్య {rho}; దగ్గరి పదార్థం: <b>{m}</b>.","sw.ex_cable":"విద్యుత్ లైన్ కేబుల్ {L} m పొడవు, {A} mm² మందం (దాని కోసిన చివరి వైశాల్యం {A} చదరపు మిల్లీమీటర్లు). దాని విశిష్ట నిరోధ సంఖ్య {rho}; దగ్గరి పదార్థం: <b>{m}</b>.","sw.ex_headlamp":"కారు హెడ్‌ల్యాంప్ ఫిలమెంట్ ఒక చిన్న తీగ, {L} m పొడవు, {A} mm² మందం (దాని కోసిన చివరి వైశాల్యం {A} చదరపు మిల్లీమీటర్లు). దాని విశిష్ట నిరోధ సంఖ్య {rho}; దగ్గరి పదార్థం: <b>{m}</b>.","sw.idea":"<b>నిరోధం</b> అంటే తీగ విద్యుత్తును ఎంత అడ్డుకుంటుందో (Ω, ఓమ్‌లలో). <b>పొడవైన</b> తీగ ఎక్కువ అడ్డుకుంటుంది; <b>మందమైన</b> తీగ తక్కువ అడ్డుకుంటుంది; కొన్ని పదార్థాలు ఇతరాలకంటే ఎక్కువ అడ్డుకుంటాయి (<b>విశిష్ట నిరోధం</b>).","sw.calc":"ఈ ప్రమాణాలతో, నిరోధం = విశిష్ట నిరోధ సంఖ్య × పొడవు ÷ వైశాల్యం ÷ 100 = {rho} × {L} ÷ {A} ÷ 100 = <b>{R} Ω</b>.","sw.twice":"రెట్టింపు పొడవు: {r2} Ω. రెట్టింపు వైశాల్యం (మందమైన తీగ): {rh} Ω.","sw.hot":"వేడి లోహం ఎక్కువ అడ్డుకుంటుంది: {T} °C వద్ద ఇది సుమారు {k} రెట్లు పెరుగుతుంది, <b>{rt} Ω</b>.","sw.x_cord":"సన్నని, పొడవైన కార్డ్‌లు పెద్ద లోడ్‌తో వేడెక్కుతాయి: వృథా అయ్యే వేడి. కార్డ్‌పై ఎప్పుడూ అధిక లోడ్ పెట్టకు.","sw.x_lab":"వేర్వేరు పొడవులకు కొలువు: నిరోధం పొడవుతో పాటు సమానంగా పెరుగుతుంది.","sw.x_heater":"230 V మెయిన్స్ విద్యుత్తుపై ఈ చుట్ట సుమారు {P} W వేడి ఇస్తుంది. మెయిన్స్ విద్యుత్ ప్రాణం తీయగలదు: హీటర్లను అర్హత గల వ్యక్తి మాత్రమే బాగుచేయాలి.","sw.x_cable":"అల్యూమినియం రాగి కంటే కొంచెం ఎక్కువ అడ్డుకుంటుంది, కానీ చాలా తేలికైనది, చౌకైనది, కాబట్టి విద్యుత్ లైన్లు మందమైన అల్యూమినియం వాడతాయి.","sw.x_headlamp":"అందుకే బల్బును ఆన్ చేసిన క్షణంలో, అది ఇంకా చల్లగా ఉన్నప్పుడు, పెద్ద విద్యుత్ ప్రవాహ ఉప్పెన తీసుకుంటుంది.","sw.try":"ప్రయత్నించు: పొడవు స్లైడర్‌ను రెట్టింపు చేసి, నిరోధం రెట్టింపవడం చూడు.",
  "p.T":"ఉష్ణోగ్రత T","ex.headlamp":"🚗 కారు హెడ్‌ల్యాంప్ ఫిలమెంట్ (వేడి, చల్లని)","v.RT":"{T} °C వద్ద నిరోధం","v.sig":"వాహకత్వం σ = 1 ÷ ρ","t4.headlamp":"టంగ్‌స్టన్ ఫిలమెంట్ సుమారు 2500 °C వద్ద వెలుగుతుంది, అక్కడ దాని నిరోధం {RT} Ω, చల్లని విలువకు సుమారు {k} రెట్లు. అందుకే స్విచ్ వేసిన క్షణంలో బల్బు పెద్ద ప్రవాహాన్ని లాగుతుంది, తరచుగా అప్పుడే పోతుంది.","t5":"విశిష్ట నిరోధం ఉష్ణోగ్రతతో మారుతుంది: ρ_T = ρ₀[1 + α(T − T₀)]. {m} కు α = {a} ప్రతి °C, కాబట్టి {T} °C వద్ద తీగ R = {RT} Ω, 20 °C విలువకు {k} రెట్లు. లోహాల్లో పెరుగుతుంది; కాన్‌స్టాంటన్‌లో దాదాపు మారదు, అందుకే ప్రమాణ నిరోధాల్లో వాడతారు.","t6":"వాహకత్వం విశిష్ట నిరోధానికి వ్యతిరేకం: ఇక్కడ σ = 1 ÷ ρ = {s} × 10⁶ S/m. సిలికాన్ వంటి అర్ధవాహకాల్లో వేడెక్కితే ρ తగ్గుతుంది, లోహాలకు వ్యతిరేకంగా.","q1h":"బోర్డుపై: ఒక టంగ్‌స్టన్ ఫిలమెంట్‌కు 20 °C వద్ద ρ = {rho} × 10⁻⁸ Ω·m, పొడవు {L} m, అడ్డుకోత {A} mm². చల్లగా ఉన్నప్పుడు, {T} °C వద్ద దాని నిరోధం కనుగొనండి. (α = {a} ప్రతి °C)","q5":"ఒక రాగి చుట్ట నిరోధం 20 °C వద్ద {R} Ω. {T} °C వద్ద దాని నిరోధం కనుగొనండి. (α = 0.0039 ప్రతి °C)","q6":"{m} విశిష్ట నిరోధం {rho} × 10⁻⁸ Ω·m. దాని వాహకత్వం కనుగొనండి.",
  "name":"తీగ నిరోధం",
  "fsub":"ρ = పదార్థ విశిష్ట నిరోధం, L = పొడవు, A = అడ్డుకోత వైశాల్యం: పొడవైన తీగ, ఎక్కువ R; లావు తీగ, తక్కువ R",
  "idea":"తీగ నిరోధం అది తయారైన పదార్థం (విశిష్ట నిరోధం ρ), దాని పొడవు, దాని మందంపై ఆధారపడుతుంది.",
  "p.rho":"విశిష్ట నిరోధం ρ","p.L":"పొడవు L","p.A":"అడ్డుకోత A",
  "ex.cord":"🔌 ఎక్స్‌టెన్షన్ కార్డ్","ex.lab":"🔬 లావు, సన్నని తీగ (ప్రయోగశాల)","ex.heater":"🔥 హీటర్ కాయిల్","ex.cable":"⚡ విద్యుత్ లైన్ తీగ",
  "v.mat":"పదార్థం (దగ్గరిది)","v.rho":"విశిష్ట నిరోధం ρ","v.L":"పొడవు L","v.A":"అడ్డుకోత A","v.R":"నిరోధం R","v.R2":"అదే తీగ, రెట్టింపు పొడవు","v.Rh":"అదే తీగ, రెట్టింపు వైశాల్యం",
  "t1":"R = ρL ÷ A = {rho} × 10⁻⁸ × {L} ÷ ({A} × 10⁻⁶) = {R} Ω.",
  "t2":"పొడవు రెట్టింపైతే R రెట్టింపై {R2} Ω; అడ్డుకోత రెట్టింపైతే (లావు తీగ) R సగమై {Rh} Ω.",
  "t3":"అడగండి: హీటర్ కాయిల్‌లను నైక్రోమ్‌తో, ఇంటి వైరింగ్‌ను రాగితో ఎందుకు చేస్తారు? (నైక్రోమ్ విశిష్ట నిరోధం రాగి కంటే సుమారు 65 రెట్లు: అది వేడెక్కుతుంది, రాగి తక్కువ శక్తిని వృథా చేస్తుంది.)",
  "t4.cord":"10 A ప్రవాహంతో ఈ కార్డ్ {V} V కోల్పోయి {W} W ను ఉష్ణంగా మారుస్తుంది. అందుకే భారీ ఉపకరణాలకు పొడవైన సన్నని ఎక్స్‌టెన్షన్‌లు వేడెక్కుతాయి.",
  "t4.lab":"ప్రయోగశాలలో వేర్వేరు పొడవులకు V, I కొలవండి: R పొడవుతో పాటు అనులోమంగా పెరుగుతుంది. రెట్టింపు వైశాల్యం గల తీగ {Rh} Ω మాత్రమే ఇస్తుంది.",
  "t4.heater":"230 V వద్ద ఈ కాయిల్ P = V² ÷ R = {P} W తీసుకుంటుంది. పొట్టి కాయిల్‌కు నిరోధం తక్కువ, అది ఎక్కువ ఉష్ణం ఇస్తుంది.",
  "t4.cable":"అల్యూమినియం విశిష్ట నిరోధం రాగి కంటే ఎక్కువ, కానీ అది సుమారు మూడు రెట్లు తేలిక, చౌక; అందుకే పైన వేలాడే లైన్లకు లావు అల్యూమినియం తీగ వాడతారు. రాగితో ఇదే తీగ {Rc} Ω ఉండేది.",
  "q1":"బోర్డుపై: ఒక తీగ విశిష్ట నిరోధం {rho} × 10⁻⁸ Ω·m, పొడవు {L} m, అడ్డుకోత {A} mm². దాని నిరోధం ఎంత?",
  "q2":"ఒక రాగి తీగ (ρ = 1.7 × 10⁻⁸ Ω·m) పొడవు {L} m, అడ్డుకోత {A} mm². దాని నిరోధం కనుగొనండి.",
  "q3":"ఒక తీగ నిరోధం {R} Ω. అదే పదార్థంతో చేసిన మరో తీగ {k} రెట్లు పొడవు, {a} రెట్లు అడ్డుకోత కలిగి ఉంది. దాని నిరోధం ఎంత?",
  "s3a":"R పొడవుతో పెరుగుతుంది, వైశాల్యంతో తగ్గుతుంది: R₂ = R × (పొడవు గుణకం) ÷ (వైశాల్య గుణకం)",
  "q4":"ఒక హీటర్‌కు {R} Ω నిరోధం కావాలి. {A} mm² అడ్డుకోత గల నైక్రోమ్ తీగ (ρ = 1.1 × 10⁻⁶ Ω·m) ఎంత పొడవు కావాలి?",
  "und.mat":"{m}: ρ = {rho} × 10⁻⁸ Ω·m","und.L":"R = {R} Ω → L = RA ÷ ρ = {L} m","und.A":"R = {R} Ω → A = ρL ÷ R = {A} mm²",
  "m.copper":"రాగి","m.alu":"అల్యూమినియం","m.tungsten":"టంగ్‌స్టన్","m.iron":"ఇనుము","m.const":"కాన్‌స్టాంటన్","m.nichrome":"నైక్రోమ్",
  "c.now":"ఈ తీగ","c.long":"2 × పొడవు","c.thick":"2 × లావు"
 },
 ta:{
   "sw.ex_cord":"ஒரு நீட்டிப்புக் கம்பியின் கம்பி {L} m நீளம், {A} mm² தடிமன் (அதன் வெட்டிய முனையின் பரப்பு {A} சதுர மில்லிமீட்டர்). அதன் மின்தடை எண் {rho}; மிக நெருங்கிய பொருள்: <b>{m}</b>.","sw.ex_lab":"ஆய்வகத்தில் நாம் சோதிக்கும் கம்பி {L} m நீளம், {A} mm² தடிமன் (அதன் வெட்டிய முனையின் பரப்பு {A} சதுர மில்லிமீட்டர்). அதன் மின்தடை எண் {rho}; மிக நெருங்கிய பொருள்: <b>{m}</b>.","sw.ex_heater":"வெப்பமூட்டியின் சுருள் கம்பி {L} m நீளம், {A} mm² தடிமன் (அதன் வெட்டிய முனையின் பரப்பு {A} சதுர மில்லிமீட்டர்). அதன் மின்தடை எண் {rho}; மிக நெருங்கிய பொருள்: <b>{m}</b>.","sw.ex_cable":"மின் கம்பிப் பாதையின் கேபிள் {L} m நீளம், {A} mm² தடிமன் (அதன் வெட்டிய முனையின் பரப்பு {A} சதுர மில்லிமீட்டர்). அதன் மின்தடை எண் {rho}; மிக நெருங்கிய பொருள்: <b>{m}</b>.","sw.ex_headlamp":"கார் முகப்பு விளக்கின் இழை ஒரு சிறு கம்பி, {L} m நீளம், {A} mm² தடிமன் (அதன் வெட்டிய முனையின் பரப்பு {A} சதுர மில்லிமீட்டர்). அதன் மின்தடை எண் {rho}; மிக நெருங்கிய பொருள்: <b>{m}</b>.","sw.idea":"<b>மின்தடை</b> என்பது கம்பி மின்சாரத்தை எவ்வளவு தடுக்கிறது என்பது (Ω, ஓம் அலகில்). <b>நீளமான</b> கம்பி அதிகம் தடுக்கிறது; <b>தடிமனான</b> கம்பி குறைவாகத் தடுக்கிறது; சில பொருள்கள் மற்றவற்றை விட அதிகம் தடுக்கின்றன (<b>மின்தடை எண்</b>).","sw.calc":"இந்த அலகுகளில், மின்தடை = மின்தடை எண் × நீளம் ÷ பரப்பு ÷ 100 = {rho} × {L} ÷ {A} ÷ 100 = <b>{R} Ω</b>.","sw.twice":"இரு மடங்கு நீளம்: {r2} Ω. இரு மடங்கு பரப்பு (தடிமனான கம்பி): {rh} Ω.","sw.hot":"சூடான உலோகம் அதிகம் தடுக்கிறது: {T} °C இல் இது சுமார் {k} மடங்கு பெரிதாகிறது, <b>{rt} Ω</b>.","sw.x_cord":"மெல்லிய, நீளமான கம்பிகள் பெரிய சுமையில் சூடாகின்றன: வீணாகும் வெப்பம். நீட்டிப்புக் கம்பியை ஒருபோதும் அதிகச் சுமையேற்றாதே.","sw.x_lab":"வெவ்வேறு நீளங்களுக்கு அளந்து பார்: மின்தடை நீளத்துக்கு ஏற்ப வளர்கிறது.","sw.x_heater":"230 V மின் இணைப்பில் இந்தச் சுருள் சுமார் {P} W வெப்பம் தருகிறது. மின் இணைப்பு உயிரைப் பறிக்கும்: வெப்பமூட்டிகளைத் தகுதியுள்ளவர் மட்டுமே பழுதுபார்க்க வேண்டும்.","sw.x_cable":"அலுமினியம் தாமிரத்தை விடச் சற்று அதிகம் தடுக்கிறது, ஆனால் மிக இலேசானது, மலிவானது, எனவே மின் பாதைகள் தடிமனான அலுமினியத்தைப் பயன்படுத்துகின்றன.","sw.x_headlamp":"அதனால்தான் விளக்கை இயக்கும் நொடியில், அது இன்னும் குளிர்ந்திருக்கும்போது, பெரிய மின்னோட்டப் பாய்ச்சலை எடுக்கிறது.","sw.try":"செய்து பார்: நீள நகர்த்தியை இரு மடங்காக்கி, மின்தடை இரு மடங்காவதைப் பார்.",
  "p.T":"வெப்பநிலை T","ex.headlamp":"🚗 கார் முகப்பு விளக்கு இழை (சூடு, குளிர்)","v.RT":"{T} °C இல் மின்தடை","v.sig":"மின்கடத்து எண் σ = 1 ÷ ρ","t4.headlamp":"டங்ஸ்டன் இழை சுமார் 2500 °C இல் ஒளிர்கிறது; அங்கு அதன் மின்தடை {RT} Ω, குளிர் மதிப்பின் சுமார் {k} மடங்கு. அதனால்தான் சுவிட்சைப் போட்டவுடன் விளக்கு பெரிய மின்னோட்டத்தை இழுக்கிறது, பெரும்பாலும் அப்போதே பழுதாகிறது.","t5":"மின்தடை எண் வெப்பநிலையுடன் மாறுகிறது: ρ_T = ρ₀[1 + α(T − T₀)]. {m} க்கு α = {a} ஒவ்வொரு °C க்கும், எனவே {T} °C இல் கம்பியின் R = {RT} Ω, 20 °C மதிப்பின் {k} மடங்கு. உலோகங்களில் உயரும்; கான்ஸ்டன்டனில் ஏறத்தாழ மாறாது, அதனால் திட்ட மின்தடையங்களில் பயன்படுகிறது.","t6":"மின்கடத்து எண் மின்தடை எண்ணின் தலைகீழ்: இங்கு σ = 1 ÷ ρ = {s} × 10⁶ S/m. சிலிக்கான் போன்ற குறைகடத்திகளில் சூடாகும்போது ρ குறைகிறது, உலோகங்களுக்கு நேர்மாறாக.","q1h":"பலகையில்: ஒரு டங்ஸ்டன் இழைக்கு 20 °C இல் ρ = {rho} × 10⁻⁸ Ω·m, நீளம் {L} m, குறுக்குவெட்டு {A} mm². குளிர் நிலையிலும் {T} °C இலும் அதன் மின்தடையைக் காண்க. (α = {a} ஒவ்வொரு °C க்கும்)","q5":"ஒரு செப்புச் சுருளின் மின்தடை 20 °C இல் {R} Ω. {T} °C இல் அதன் மின்தடையைக் காண்க. (α = 0.0039 ஒவ்வொரு °C க்கும்)","q6":"{m} இன் மின்தடை எண் {rho} × 10⁻⁸ Ω·m. அதன் மின்கடத்து எண்ணைக் காண்க.",
  "name":"கம்பியின் மின்தடை",
  "fsub":"ρ = பொருளின் மின்தடை எண், L = நீளம், A = குறுக்கு வெட்டுப் பரப்பு: நீண்ட கம்பி, அதிக R; தடித்த கம்பி, குறைந்த R",
  "idea":"கம்பியின் மின்தடை அது செய்யப்பட்ட பொருள் (மின்தடை எண் ρ), அதன் நீளம், அதன் தடிமன் ஆகியவற்றைப் பொறுத்தது.",
  "p.rho":"மின்தடை எண் ρ","p.L":"நீளம் L","p.A":"குறுக்கு வெட்டு A",
  "ex.cord":"🔌 நீட்டிப்புக் கம்பி","ex.lab":"🔬 தடித்த, மெல்லிய கம்பி (ஆய்வகம்)","ex.heater":"🔥 வெப்பமூட்டிச் சுருள்","ex.cable":"⚡ மின் கம்பி",
  "v.mat":"பொருள் (நெருங்கியது)","v.rho":"மின்தடை எண் ρ","v.L":"நீளம் L","v.A":"குறுக்கு வெட்டு A","v.R":"மின்தடை R","v.R2":"அதே கம்பி, இருமடங்கு நீளம்","v.Rh":"அதே கம்பி, இருமடங்கு பரப்பு",
  "t1":"R = ρL ÷ A = {rho} × 10⁻⁸ × {L} ÷ ({A} × 10⁻⁶) = {R} Ω.",
  "t2":"நீளத்தை இருமடங்காக்கினால் R இருமடங்காகி {R2} Ω; குறுக்கு வெட்டுப் பரப்பை இருமடங்காக்கினால் (தடித்த கம்பி) R பாதியாகி {Rh} Ω.",
  "t3":"கேளுங்கள்: வெப்பமூட்டிச் சுருள்கள் நைக்ரோமாலும் வீட்டு மின்கம்பிகள் தாமிரத்தாலும் ஏன் செய்யப்படுகின்றன? (நைக்ரோமின் மின்தடை எண் தாமிரத்தைவிடச் சுமார் 65 மடங்கு: அது சூடாகிறது, தாமிரம் குறைந்த ஆற்றலையே வீணாக்குகிறது.)",
  "t4.cord":"10 A மின்னோட்டத்தில் இந்தக் கம்பி {V} V இழந்து {W} W ஐ வெப்பமாக மாற்றுகிறது. அதனால்தான் அதிகச் சுமையில் நீண்ட மெல்லிய நீட்டிப்புக் கம்பிகள் சூடாகின்றன.",
  "t4.lab":"ஆய்வகத்தில் வெவ்வேறு நீளங்களுக்கு V, I அளவிடுக: R நீளத்துக்கு நேர்விகிதத்தில் கூடுகிறது. இருமடங்கு பரப்புள்ள கம்பி {Rh} Ω மட்டுமே தரும்.",
  "t4.heater":"230 V இல் இந்தச் சுருள் P = V² ÷ R = {P} W எடுக்கிறது. குட்டையான சுருளுக்கு மின்தடை குறைவு, அது அதிக வெப்பம் தரும்.",
  "t4.cable":"அலுமினியத்தின் மின்தடை எண் தாமிரத்தைவிட அதிகம், ஆனால் அது சுமார் மூன்று மடங்கு எடை குறைந்தது, மலிவானது; எனவே மேல்நிலை மின்வழிகளில் தடித்த அலுமினியக் கம்பி பயன்படுகிறது. தாமிரத்தில் இதே கம்பி {Rc} Ω இருக்கும்.",
  "q1":"பலகையில்: ஒரு கம்பியின் மின்தடை எண் {rho} × 10⁻⁸ Ω·m, நீளம் {L} m, குறுக்கு வெட்டு {A} mm². அதன் மின்தடை என்ன?",
  "q2":"ஒரு தாமிரக் கம்பி (ρ = 1.7 × 10⁻⁸ Ω·m) {L} m நீளமும் {A} mm² குறுக்கு வெட்டும் கொண்டது. அதன் மின்தடையைக் காண்க.",
  "q3":"ஒரு கம்பியின் மின்தடை {R} Ω. அதே பொருளாலான மற்றொரு கம்பி {k} மடங்கு நீளமும் {a} மடங்கு குறுக்கு வெட்டுப் பரப்பும் கொண்டது. அதன் மின்தடை என்ன?",
  "s3a":"R நீளத்துடன் கூடும், பரப்புடன் குறையும்: R₂ = R × (நீளக் காரணி) ÷ (பரப்புக் காரணி)",
  "q4":"ஒரு வெப்பமூட்டிக்கு {R} Ω மின்தடை தேவை. {A} mm² குறுக்கு வெட்டுள்ள நைக்ரோம் கம்பி (ρ = 1.1 × 10⁻⁶ Ω·m) எவ்வளவு நீளம் தேவை?",
  "und.mat":"{m}: ρ = {rho} × 10⁻⁸ Ω·m","und.L":"R = {R} Ω → L = RA ÷ ρ = {L} m","und.A":"R = {R} Ω → A = ρL ÷ R = {A} mm²",
  "m.copper":"தாமிரம்","m.alu":"அலுமினியம்","m.tungsten":"டங்ஸ்டன்","m.iron":"இரும்பு","m.const":"கான்ஸ்டன்டன்","m.nichrome":"நைக்ரோம்",
  "c.now":"இந்தக் கம்பி","c.long":"2 × நீளம்","c.thick":"2 × தடிமன்"
 },
 kn:{
   "sw.ex_cord":"ಒಂದು ಎಕ್ಸ್‌ಟೆನ್ಷನ್ ಕಾರ್ಡ್‌ನ ತಂತಿ {L} m ಉದ್ದ ಮತ್ತು {A} mm² ದಪ್ಪ (ಅದರ ಕತ್ತರಿಸಿದ ತುದಿಯ ವಿಸ್ತೀರ್ಣ {A} ಚದರ ಮಿಲಿಮೀಟರ್). ಅದರ ರೋಧಶೀಲತೆ ಸಂಖ್ಯೆ {rho}; ಹತ್ತಿರದ ವಸ್ತು: <b>{m}</b>.","sw.ex_lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನಾವು ಪರೀಕ್ಷಿಸುವ ತಂತಿ {L} m ಉದ್ದ ಮತ್ತು {A} mm² ದಪ್ಪ (ಅದರ ಕತ್ತರಿಸಿದ ತುದಿಯ ವಿಸ್ತೀರ್ಣ {A} ಚದರ ಮಿಲಿಮೀಟರ್). ಅದರ ರೋಧಶೀಲತೆ ಸಂಖ್ಯೆ {rho}; ಹತ್ತಿರದ ವಸ್ತು: <b>{m}</b>.","sw.ex_heater":"ಹೀಟರ್ ಸುರುಳಿಯ ತಂತಿ {L} m ಉದ್ದ ಮತ್ತು {A} mm² ದಪ್ಪ (ಅದರ ಕತ್ತರಿಸಿದ ತುದಿಯ ವಿಸ್ತೀರ್ಣ {A} ಚದರ ಮಿಲಿಮೀಟರ್). ಅದರ ರೋಧಶೀಲತೆ ಸಂಖ್ಯೆ {rho}; ಹತ್ತಿರದ ವಸ್ತು: <b>{m}</b>.","sw.ex_cable":"ವಿದ್ಯುತ್ ಮಾರ್ಗದ ಕೇಬಲ್ {L} m ಉದ್ದ ಮತ್ತು {A} mm² ದಪ್ಪ (ಅದರ ಕತ್ತರಿಸಿದ ತುದಿಯ ವಿಸ್ತೀರ್ಣ {A} ಚದರ ಮಿಲಿಮೀಟರ್). ಅದರ ರೋಧಶೀಲತೆ ಸಂಖ್ಯೆ {rho}; ಹತ್ತಿರದ ವಸ್ತು: <b>{m}</b>.","sw.ex_headlamp":"ಕಾರಿನ ಹೆಡ್‌ಲ್ಯಾಂಪ್ ತಂತು ಒಂದು ಪುಟ್ಟ ತಂತಿ, {L} m ಉದ್ದ ಮತ್ತು {A} mm² ದಪ್ಪ (ಅದರ ಕತ್ತರಿಸಿದ ತುದಿಯ ವಿಸ್ತೀರ್ಣ {A} ಚದರ ಮಿಲಿಮೀಟರ್). ಅದರ ರೋಧಶೀಲತೆ ಸಂಖ್ಯೆ {rho}; ಹತ್ತಿರದ ವಸ್ತು: <b>{m}</b>.","sw.idea":"<b>ರೋಧ</b> ಎಂದರೆ ತಂತಿ ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ ಎಂಬುದು (Ω, ಓಮ್‌ಗಳಲ್ಲಿ). <b>ಉದ್ದದ</b> ತಂತಿ ಹೆಚ್ಚು ತಡೆಯುತ್ತದೆ; <b>ದಪ್ಪದ</b> ತಂತಿ ಕಡಿಮೆ ತಡೆಯುತ್ತದೆ; ಕೆಲವು ವಸ್ತುಗಳು ಇತರಕ್ಕಿಂತ ಹೆಚ್ಚು ತಡೆಯುತ್ತವೆ (<b>ರೋಧಶೀಲತೆ</b>).","sw.calc":"ಈ ಏಕಮಾನಗಳಲ್ಲಿ, ರೋಧ = ರೋಧಶೀಲತೆ ಸಂಖ್ಯೆ × ಉದ್ದ ÷ ವಿಸ್ತೀರ್ಣ ÷ 100 = {rho} × {L} ÷ {A} ÷ 100 = <b>{R} Ω</b>.","sw.twice":"ಎರಡು ಪಟ್ಟು ಉದ್ದ: {r2} Ω. ಎರಡು ಪಟ್ಟು ವಿಸ್ತೀರ್ಣ (ದಪ್ಪ ತಂತಿ): {rh} Ω.","sw.hot":"ಬಿಸಿ ಲೋಹ ಹೆಚ್ಚು ತಡೆಯುತ್ತದೆ: {T} °C ಯಲ್ಲಿ ಇದು ಸುಮಾರು {k} ಪಟ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ, <b>{rt} Ω</b>.","sw.x_cord":"ತೆಳು, ಉದ್ದದ ಕಾರ್ಡ್‌ಗಳು ದೊಡ್ಡ ಹೊರೆಯಲ್ಲಿ ಬಿಸಿಯಾಗುತ್ತವೆ: ವ್ಯರ್ಥ ಶಾಖ. ಕಾರ್ಡ್ ಮೇಲೆ ಎಂದಿಗೂ ಅತಿ ಹೊರೆ ಹಾಕಬೇಡ.","sw.x_lab":"ಬೇರೆ ಬೇರೆ ಉದ್ದಗಳಿಗೆ ಅಳೆ: ರೋಧ ಉದ್ದದೊಂದಿಗೆ ಸಮನಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.x_heater":"230 V ಮುಖ್ಯ ವಿದ್ಯುತ್‌ನಲ್ಲಿ ಈ ಸುರುಳಿ ಸುಮಾರು {P} W ಶಾಖ ಕೊಡುತ್ತದೆ. ಮುಖ್ಯ ವಿದ್ಯುತ್ ಪ್ರಾಣ ತೆಗೆಯಬಹುದು: ಹೀಟರ್‌ಗಳನ್ನು ಅರ್ಹ ವ್ಯಕ್ತಿ ಮಾತ್ರ ರಿಪೇರಿ ಮಾಡಬೇಕು.","sw.x_cable":"ಅಲ್ಯೂಮಿನಿಯಂ ತಾಮ್ರಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ತಡೆಯುತ್ತದೆ, ಆದರೆ ತುಂಬಾ ಹಗುರ ಮತ್ತು ಅಗ್ಗ, ಆದ್ದರಿಂದ ವಿದ್ಯುತ್ ಮಾರ್ಗಗಳು ದಪ್ಪ ಅಲ್ಯೂಮಿನಿಯಂ ಬಳಸುತ್ತವೆ.","sw.x_headlamp":"ಅದಕ್ಕೇ ಬಲ್ಬ್ ಆನ್ ಮಾಡಿದ ಕ್ಷಣದಲ್ಲಿ, ಅದು ಇನ್ನೂ ತಣ್ಣಗಿರುವಾಗ, ದೊಡ್ಡ ವಿದ್ಯುತ್ ಪ್ರವಾಹದ ನುಗ್ಗು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಉದ್ದದ ಸ್ಲೈಡರ್ ದುಪ್ಪಟ್ಟು ಮಾಡಿ, ರೋಧ ದುಪ್ಪಟ್ಟಾಗುವುದನ್ನು ನೋಡು.",
  "p.T":"ತಾಪ T","ex.headlamp":"🚗 ಕಾರಿನ ಹೆಡ್‌ಲ್ಯಾಂಪ್ ತಂತು (ಬಿಸಿ ಮತ್ತು ತಣ್ಣಗೆ)","v.RT":"{T} °C ನಲ್ಲಿ ರೋಧ","v.sig":"ವಾಹಕತೆ σ = 1 ÷ ρ","t4.headlamp":"ಟಂಗ್‌ಸ್ಟನ್ ತಂತು ಸುಮಾರು 2500 °C ನಲ್ಲಿ ಹೊಳೆಯುತ್ತದೆ; ಅಲ್ಲಿ ಅದರ ರೋಧ {RT} Ω, ತಣ್ಣನೆಯ ಮೌಲ್ಯದ ಸುಮಾರು {k} ಪಟ್ಟು. ಅದಕ್ಕೇ ಸ್ವಿಚ್ ಹಾಕಿದ ಕ್ಷಣ ಬಲ್ಬ್ ದೊಡ್ಡ ಪ್ರವಾಹ ಎಳೆಯುತ್ತದೆ, ಆಗಲೇ ಹೆಚ್ಚಾಗಿ ಕೆಡುತ್ತದೆ.","t5":"ರೋಧಶೀಲತೆ ತಾಪದೊಂದಿಗೆ ಬದಲಾಗುತ್ತದೆ: ρ_T = ρ₀[1 + α(T − T₀)]. {m} ಗೆ α = {a} ಪ್ರತಿ °C, ಆದ್ದರಿಂದ {T} °C ನಲ್ಲಿ ತಂತಿಯ R = {RT} Ω, 20 °C ಮೌಲ್ಯದ {k} ಪಟ್ಟು. ಲೋಹಗಳಲ್ಲಿ ಏರುತ್ತದೆ; ಕಾನ್‌ಸ್ಟಂಟನ್‌ನಲ್ಲಿ ಬಹುತೇಕ ಬದಲಾಗದು, ಅದಕ್ಕೇ ಪ್ರಮಾಣಿತ ರೋಧಕಗಳಲ್ಲಿ ಬಳಸುತ್ತಾರೆ.","t6":"ವಾಹಕತೆ ರೋಧಶೀಲತೆಯ ವಿಲೋಮ: ಇಲ್ಲಿ σ = 1 ÷ ρ = {s} × 10⁶ S/m. ಸಿಲಿಕಾನ್‌ನಂತಹ ಅರೆವಾಹಕಗಳಲ್ಲಿ ಬಿಸಿಯಾದಾಗ ρ ಇಳಿಯುತ್ತದೆ, ಲೋಹಗಳಿಗೆ ವಿರುದ್ಧವಾಗಿ.","q1h":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಟಂಗ್‌ಸ್ಟನ್ ತಂತುವಿಗೆ 20 °C ನಲ್ಲಿ ρ = {rho} × 10⁻⁸ Ω·m, ಉದ್ದ {L} m, ಅಡ್ಡಛೇದ {A} mm². ತಣ್ಣಗಿರುವಾಗ ಮತ್ತು {T} °C ನಲ್ಲಿ ಅದರ ರೋಧ ಕಂಡುಹಿಡಿಯಿರಿ. (α = {a} ಪ್ರತಿ °C)","q5":"ಒಂದು ತಾಮ್ರದ ಸುರುಳಿಯ ರೋಧ 20 °C ನಲ್ಲಿ {R} Ω. {T} °C ನಲ್ಲಿ ಅದರ ರೋಧ ಕಂಡುಹಿಡಿಯಿರಿ. (α = 0.0039 ಪ್ರತಿ °C)","q6":"{m} ದ ರೋಧಶೀಲತೆ {rho} × 10⁻⁸ Ω·m. ಅದರ ವಾಹಕತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ತಂತಿಯ ರೋಧ",
  "fsub":"ρ = ವಸ್ತುವಿನ ರೋಧಶೀಲತೆ, L = ಉದ್ದ, A = ಅಡ್ಡಛೇದದ ವಿಸ್ತೀರ್ಣ: ಉದ್ದ ತಂತಿ, ಹೆಚ್ಚು R; ದಪ್ಪ ತಂತಿ, ಕಡಿಮೆ R",
  "idea":"ತಂತಿಯ ರೋಧವು ಅದರ ವಸ್ತು (ರೋಧಶೀಲತೆ ρ), ಅದರ ಉದ್ದ ಮತ್ತು ಅದರ ದಪ್ಪವನ್ನು ಅವಲಂಬಿಸಿದೆ.",
  "p.rho":"ರೋಧಶೀಲತೆ ρ","p.L":"ಉದ್ದ L","p.A":"ಅಡ್ಡಛೇದ A",
  "ex.cord":"🔌 ಎಕ್ಸ್‌ಟೆನ್ಷನ್ ಕಾರ್ಡ್","ex.lab":"🔬 ದಪ್ಪ, ತೆಳು ತಂತಿ (ಪ್ರಯೋಗಾಲಯ)","ex.heater":"🔥 ಹೀಟರ್ ಸುರುಳಿ","ex.cable":"⚡ ವಿದ್ಯುತ್ ಲೈನ್ ತಂತಿ",
  "v.mat":"ವಸ್ತು (ಹತ್ತಿರದ್ದು)","v.rho":"ರೋಧಶೀಲತೆ ρ","v.L":"ಉದ್ದ L","v.A":"ಅಡ್ಡಛೇದ A","v.R":"ರೋಧ R","v.R2":"ಅದೇ ತಂತಿ, ಎರಡರಷ್ಟು ಉದ್ದ","v.Rh":"ಅದೇ ತಂತಿ, ಎರಡರಷ್ಟು ವಿಸ್ತೀರ್ಣ",
  "t1":"R = ρL ÷ A = {rho} × 10⁻⁸ × {L} ÷ ({A} × 10⁻⁶) = {R} Ω.",
  "t2":"ಉದ್ದ ಎರಡರಷ್ಟಾದರೆ R ಎರಡರಷ್ಟಾಗಿ {R2} Ω; ಅಡ್ಡಛೇದ ಎರಡರಷ್ಟಾದರೆ (ದಪ್ಪ ತಂತಿ) R ಅರ್ಧವಾಗಿ {Rh} Ω.",
  "t3":"ಕೇಳಿ: ಹೀಟರ್ ಸುರುಳಿಗಳನ್ನು ನೈಕ್ರೋಮ್‌ನಿಂದ, ಮನೆಯ ವೈರಿಂಗ್ ಅನ್ನು ತಾಮ್ರದಿಂದ ಏಕೆ ಮಾಡುತ್ತಾರೆ? (ನೈಕ್ರೋಮ್‌ನ ರೋಧಶೀಲತೆ ತಾಮ್ರಕ್ಕಿಂತ ಸುಮಾರು 65 ಪಟ್ಟು: ಅದು ಬಿಸಿಯಾಗುತ್ತದೆ, ತಾಮ್ರ ಕಡಿಮೆ ಶಕ್ತಿ ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ.)",
  "t4.cord":"10 A ಪ್ರವಾಹದಲ್ಲಿ ಈ ಕಾರ್ಡ್ {V} V ಕಳೆದುಕೊಂಡು {W} W ಅನ್ನು ಉಷ್ಣವಾಗಿಸುತ್ತದೆ. ಅದಕ್ಕೇ ಭಾರಿ ಉಪಕರಣಗಳಿಗೆ ಉದ್ದ ತೆಳು ಎಕ್ಸ್‌ಟೆನ್ಷನ್‌ಗಳು ಬಿಸಿಯಾಗುತ್ತವೆ.",
  "t4.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬೇರೆ ಬೇರೆ ಉದ್ದಗಳಿಗೆ V ಮತ್ತು I ಅಳೆಯಿರಿ: R ಉದ್ದಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ. ಎರಡರಷ್ಟು ವಿಸ್ತೀರ್ಣದ ತಂತಿ ಕೇವಲ {Rh} Ω ಕೊಡುತ್ತದೆ.",
  "t4.heater":"230 V ನಲ್ಲಿ ಈ ಸುರುಳಿ P = V² ÷ R = {P} W ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಚಿಕ್ಕ ಸುರುಳಿಗೆ ರೋಧ ಕಡಿಮೆ, ಅದು ಹೆಚ್ಚು ಉಷ್ಣ ಕೊಡುತ್ತದೆ.",
  "t4.cable":"ಅಲ್ಯೂಮಿನಿಯಂನ ರೋಧಶೀಲತೆ ತಾಮ್ರಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದರೆ ಅದು ಸುಮಾರು ಮೂರು ಪಟ್ಟು ಹಗುರ ಮತ್ತು ಅಗ್ಗ; ಆದ್ದರಿಂದ ಮೇಲ್ಮಾರ್ಗದ ಲೈನ್‌ಗಳಿಗೆ ದಪ್ಪ ಅಲ್ಯೂಮಿನಿಯಂ ತಂತಿ ಬಳಸುತ್ತಾರೆ. ತಾಮ್ರದಲ್ಲಿ ಇದೇ ತಂತಿ {Rc} Ω ಆಗುತ್ತಿತ್ತು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ತಂತಿಯ ರೋಧಶೀಲತೆ {rho} × 10⁻⁸ Ω·m, ಉದ್ದ {L} m, ಅಡ್ಡಛೇದ {A} mm². ಅದರ ರೋಧ ಎಷ್ಟು?",
  "q2":"ಒಂದು ತಾಮ್ರದ ತಂತಿ (ρ = 1.7 × 10⁻⁸ Ω·m) {L} m ಉದ್ದ ಮತ್ತು {A} mm² ಅಡ್ಡಛೇದ ಹೊಂದಿದೆ. ಅದರ ರೋಧ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ತಂತಿಯ ರೋಧ {R} Ω. ಅದೇ ವಸ್ತುವಿನ ಇನ್ನೊಂದು ತಂತಿ {k} ಪಟ್ಟು ಉದ್ದ ಮತ್ತು {a} ಪಟ್ಟು ಅಡ್ಡಛೇದ ಹೊಂದಿದೆ. ಅದರ ರೋಧ ಎಷ್ಟು?",
  "s3a":"R ಉದ್ದದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ, ವಿಸ್ತೀರ್ಣದೊಂದಿಗೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ: R₂ = R × (ಉದ್ದದ ಗುಣಕ) ÷ (ವಿಸ್ತೀರ್ಣದ ಗುಣಕ)",
  "q4":"ಒಂದು ಹೀಟರ್‌ಗೆ {R} Ω ರೋಧ ಬೇಕು. {A} mm² ಅಡ್ಡಛೇದದ ನೈಕ್ರೋಮ್ ತಂತಿ (ρ = 1.1 × 10⁻⁶ Ω·m) ಎಷ್ಟು ಉದ್ದ ಬೇಕು?",
  "und.mat":"{m}: ρ = {rho} × 10⁻⁸ Ω·m","und.L":"R = {R} Ω → L = RA ÷ ρ = {L} m","und.A":"R = {R} Ω → A = ρL ÷ R = {A} mm²",
  "m.copper":"ತಾಮ್ರ","m.alu":"ಅಲ್ಯೂಮಿನಿಯಂ","m.tungsten":"ಟಂಗ್‌ಸ್ಟನ್","m.iron":"ಕಬ್ಬಿಣ","m.const":"ಕಾನ್‌ಸ್ಟಂಟನ್","m.nichrome":"ನೈಕ್ರೋಮ್",
  "c.now":"ಈ ತಂತಿ","c.long":"2 × ಉದ್ದ","c.thick":"2 × ದಪ್ಪ"
 }
},
kw:{
  en:{law:["temperature coefficient of resistance","temperature dependence of resistivity","conductivity of a metal","resistivity","resistance of a wire","cross-section","cross section","thicker","thinner","ω·m","ohm metre","ohm meter","length of wire","wire length"],
    ex:{headlamp:["headlamp","headlight","car bulb","filament","hot and cold"],cord:["extension cord","extension lead","extension","cord"],lab:["school lab","laboratory","lab ","meter bridge","thick and thin","thin wire"],heater:["heater","heating coil","heater coil","nichrome"],cable:["power line","overhead","cable","pole","transmission line"]},
    param:{rho:["resistivity"],L:["length"],A:["area","thickness"]},rb:["temperature coefficient of resistance","temperature dependence of resistivity","filament","resistivity","cross-section","cross section","nichrome","constantan","thicker wire","thinner wire"],
    mat:{copper:["copper"],alu:["aluminium","aluminum"],tungsten:["tungsten"],iron:["iron"],const:["constantan"],nichrome:["nichrome"]}},
  es:{law:["coeficiente de temperatura","resistividad y temperatura","resistividad","sección","grosor","grueso","delgado"],
    ex:{headlamp:["faro del coche","faro","filamento"],cord:["alargador","extensión"],lab:["laboratorio","puente de hilo"],heater:["calefactor","calentador","estufa","nicrom"],cable:["tendido","línea eléctrica","poste","línea aérea"]},
    param:{rho:["resistividad"],L:["longitud"],A:["sección","grosor"]},rb:["coeficiente de temperatura","filamento","resistividad","sección","nicrom","constantán"],
    mat:{copper:["cobre"],alu:["aluminio"],tungsten:["wolframio","tungsteno"],iron:["hierro"],const:["constantán"],nichrome:["nicrom"]}},
  hi:{law:["प्रतिरोध ताप गुणांक","प्रतिरोधकता की ताप पर निर्भरता","प्रतिरोधकता","अनुप्रस्थ काट","मोटाई","मोटा तार","पतला तार","तार की लंबाई"],
    ex:{headlamp:["हेडलैंप","हेडलाइट","तंतु"],cord:["एक्सटेंशन कॉर्ड","एक्सटेंशन"],lab:["प्रयोगशाला","लैब","मीटर सेतु"],heater:["हीटर","कुंडली","नाइक्रोम"],cable:["बिजली की लाइन","खंभे","केबल","विद्युत लाइन"]},
    param:{rho:["प्रतिरोधकता"],L:["लंबाई"],A:["अनुप्रस्थ काट","मोटाई"]},rb:["ताप गुणांक","तंतु","प्रतिरोधकता","अनुप्रस्थ काट","नाइक्रोम","कॉन्स्टेंटन","मोटा तार","पतला तार"],
    mat:{copper:["ताँबा","तांबा","ताँबे","तांबे"],alu:["एल्युमिनियम","एल्यूमीनियम","ऐलुमिनियम"],tungsten:["टंगस्टन"],iron:["लोहा","लोहे"],const:["कॉन्स्टेंटन","कांस्टेंटन"],nichrome:["नाइक्रोम"]}},
  te:{law:["నిరోధ ఉష్ణోగ్రత గుణకం","విశిష్ట నిరోధ","నిరోధకత","అడ్డుకోత","మందం","లావు తీగ","సన్నని తీగ","తీగ పొడవు"],
    ex:{headlamp:["హెడ్‌ల్యాంప","హెడ్‌లైట","ఫిలమెంట"],cord:["ఎక్స్‌టెన్షన్ కార్డ్","ఎక్స్‌టెన్షన్ వైర్"],lab:["ప్రయోగశాల","ల్యాబ్","మీటర్ బ్రిడ్జ్"],heater:["హీటర్","కాయిల్","నైక్రోమ్"],cable:["విద్యుత్ లైన్","విద్యుత్ తీగ","స్తంభ","కేబుల్"]},
    param:{rho:["విశిష్ట నిరోధం"],L:["పొడవు"],A:["అడ్డుకోత","మందం"]},rb:["ఉష్ణోగ్రత గుణకం","ఫిలమెంట","విశిష్ట నిరోధ","నిరోధకత","అడ్డుకోత","నైక్రోమ్","కాన్‌స్టాంటన్","లావు తీగ","సన్నని తీగ"],
    mat:{copper:["రాగి"],alu:["అల్యూమినియం"],tungsten:["టంగ్‌స్టన్"],iron:["ఇనుము","ఇనుప"],const:["కాన్‌స్టాంటన్","కాన్స్టాంటన్"],nichrome:["నైక్రోమ్"]}},
  ta:{law:["மின்தடை வெப்பநிலை எண்","மின்தடை எண்","மின்தடைத்திறன்","குறுக்கு வெட்டு","தடிமன்","தடித்த கம்பி","மெல்லிய கம்பி","கம்பியின் நீளம்"],
    ex:{headlamp:["முகப்பு விளக்கு","இழை"],cord:["நீட்டிப்புக் கம்பி","எக்ஸ்டென்ஷன் கம்பி"],lab:["ஆய்வக","மீட்டர் சமனச்சுற்று"],heater:["ஹீட்டர்","வெப்பமூட்டி","சுருள்","நைக்ரோம்"],cable:["மின் கம்பி","மின்கம்பம்","கேபிள்","மின்வழி"]},
    param:{rho:["மின்தடை எண்"],L:["நீளம்"],A:["குறுக்கு வெட்டு","தடிமன்"]},rb:["வெப்பநிலை எண்","இழை","மின்தடை எண்","மின்தடைத்திறன்","குறுக்கு வெட்டு","நைக்ரோம்","கான்ஸ்டன்டன்","தடித்த கம்பி","மெல்லிய கம்பி"],
    mat:{copper:["தாமிர","செம்பு"],alu:["அலுமினிய"],tungsten:["டங்ஸ்டன்"],iron:["இரும்பு"],const:["கான்ஸ்டன்டன்"],nichrome:["நைக்ரோம்"]}},
  kn:{law:["ರೋಧದ ತಾಪ ಗುಣಾಂಕ","ರೋಧಶೀಲತೆ","ಅಡ್ಡಛೇದ","ದಪ್ಪ ತಂತಿ","ತೆಳು ತಂತಿ","ತಂತಿಯ ಉದ್ದ"],
    ex:{headlamp:["ಹೆಡ್‌ಲ್ಯಾಂಪ","ಹೆಡ್‌ಲೈಟ","ತಂತು"],cord:["ಎಕ್ಸ್‌ಟೆನ್ಷನ್ ಕಾರ್ಡ್","ಎಕ್ಸ್‌ಟೆನ್ಷನ್ ತಂತಿ"],lab:["ಪ್ರಯೋಗಾಲಯ","ಲ್ಯಾಬ್","ಮೀಟರ್ ಸೇತುವೆ"],heater:["ಹೀಟರ್","ಸುರುಳಿ","ನೈಕ್ರೋಮ್"],cable:["ವಿದ್ಯುತ್ ಲೈನ್","ವಿದ್ಯುತ್ ತಂತಿ","ವಿದ್ಯುತ್ ಕಂಬ","ಕೇಬಲ್"]},
    param:{rho:["ರೋಧಶೀಲತೆ"],L:["ಉದ್ದ"],A:["ಅಡ್ಡಛೇದ","ದಪ್ಪ"]},rb:["ತಾಪ ಗುಣಾಂಕ","ತಂತು","ರೋಧಶೀಲತೆ","ಅಡ್ಡಛೇದ","ನೈಕ್ರೋಮ್","ಕಾನ್‌ಸ್ಟಂಟನ್","ದಪ್ಪ ತಂತಿ","ತೆಳು ತಂತಿ"],
    mat:{copper:["ತಾಮ್ರ"],alu:["ಅಲ್ಯೂಮಿನಿಯಂ"],tungsten:["ಟಂಗ್‌ಸ್ಟನ್"],iron:["ಕಬ್ಬಿಣ"],const:["ಕಾನ್‌ಸ್ಟಂಟನ್"],nichrome:["ನೈಕ್ರೋಮ್"]}}
}
});
})(window.TB);
