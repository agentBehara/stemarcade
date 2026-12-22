// Conservation of Angular Momentum (I₁ω₁ = I₂ω₂) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='angmom', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const TAU=2*Math.PI;
const dig=x=>x<0.01?5:x<1?3:undefined;
// spin rate in a prompt: "1 turn per second", "2 rev/s", "30 rpm", "1.5 Hz" (and native words after the number)
const F_RE=/(\d+(?:\.\d+)?)\s*(rpm|r\.p\.m|revolutions? per minute|turns? per minute|vueltas por minuto|hz|rps|rev\s*\/\s*s|revs? per second|revolutions? per second|turns? (?:per|a|each) second|rotations? per second|vueltas? por segundo|चक्कर प्रति सेकंड|चक्कर प्रति मिनट|चक्कर|చుట్ల|చుట్టు|சுற்று|ಸುತ್ತು)/;
const PERMIN=/rpm|r\.p\.m|minute|minuto|मिनट|నిమిష|நிமிட|ನಿಮಿಷ/;
TB.topic({
id:ID, subj:'phy', ord:12.65, short:"I₁ω₁ = I₂ω₂",
hint:[],
route:[{kw:'ab', s:30}],   // angular-momentum words beat Momentum's "momentum" and Circular Motion's "rpm"
formula:'I₁ω₁ = I₂ω₂',
params:{ m:{l:'p.m',u:'kg',min:0.05,max:200,step:0.05,kind:'mass'}, r1:{l:'p.r1',u:'m',min:0.02,max:3,step:0.01,kind:'length'},
         r2:{l:'p.r2',u:'m',min:0.02,max:3,step:0.01,kind:'length'}, f1:{l:'p.f1',u:'Hz',min:0.05,max:10,step:0.05} },
examples:[
  {id:'skater',set:{m:50,r1:0.6,r2:0.35,f1:1}},
  {id:'diver',set:{m:60,r1:0.55,r2:0.3,f1:0.6}},
  {id:'chair',set:{m:70,r1:0.5,r2:0.3,f1:0.5}},
  {id:'drain',set:{m:0.1,r1:0.15,r2:0.02,f1:0.1}}
],
calc(p){ const I1=p.m*p.r1*p.r1, I2=p.m*p.r2*p.r2, k=I2>0?I1/I2:1, f2=p.f1*k, w1=TAU*p.f1, w2=TAU*f2, L=I1*w1;
  return {I1,I2,k,f2,w1,w2,L,E1:0.5*I1*w1*w1,E2:0.5*I2*w2*w2}; },
vals(p,r,ex){ return [[tx('v.I1'),fmt(r.I1,dig(r.I1))+' kg·m²'],[tx('v.I2'),fmt(r.I2,dig(r.I2))+' kg·m²'],[tx('v.f1'),fmt(p.f1)+' Hz ('+fmt(r.w1)+' '+tx('u.w')+')'],
  [tx('v.f2'),fmt(r.f2)+' Hz ('+fmt(r.w2)+' '+tx('u.w')+')'],[tx('v.L'),fmt(r.L,dig(r.L))+' kg·m²/s'],[tx('v.E'),'× '+fmt(r.k)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=['skater','diver','chair','drain'].includes(ex.id)?ex.id:'skater', out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const m=p.m<1?fmt(p.m*1000)+' g':fmt(p.m)+' kg', r1=fmt(p.r1), r2=fmt(p.r2), f1=fmt(p.f1), f2=fmt(r.f2), k=fmt(r.k), I1=fmt(r.I1,dig(r.I1)), I2=fmt(r.I2,dig(r.I2));
  const inn=p.r2<=p.r1, turns=v=>S(v==='1'?'tps1':'tps',{v});
  const v={m,r1,r2,f1,f2,k,I1,I2,M:fmt(p.m),t1:turns(f1),t2:turns(f2),e1:eq(p.m*p.r1*p.r1,I1),e2:eq(p.m*p.r2*p.r2,I2),e3:eq(pr(I1)/pr(I2),k),e4:eq(p.f1*pr(k),f2)};
  out.push(S(id+(inn?'In':'Out'),v));
  out.push(S('amt'));
  out.push(S('spread',v));
  out.push(S(r.k>1+1e-9?'faster':r.k<1-1e-9?'slower':'same',v));
  if(id!=='drain'&&(p.m<20||p.m>150||p.r1>1.2||p.r2>1.2)) out.push(S('whatif'));
  else if(r.f2>5&&id!=='drain') out.push(S('tooFast',v));
  out.push(S('end'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=['skater','diver','chair','drain'].includes(ex.id)?ex.id:'skater';
  return [tx('t1',{I1:fmt(r.I1,dig(r.I1)),I2:fmt(r.I2,dig(r.I2)),f1:fmt(p.f1),f2:fmt(r.f2),k:fmt(r.k)}), tx('t2',{L:fmt(r.L,dig(r.L)),k:fmt(r.k)}),
    tx('t3',{f:fmt(p.f1*4)}), tx('t4.'+id,{f2:fmt(r.f2)}), tx('t5',{L:fmt(r.L,dig(r.L)),t2:fmt(r.L/2,dig(r.L/2))})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, T=done?6:t%6, ink=THEME.ink, id=['skater','diver','chair','drain'].includes(ex.id)?ex.id:'skater';
  // radius over the loop: r1 for 1.5 s, pulled in over 1.5 s, then r2
  const rAt=u=>u<1.5?p.r1:u<3?p.r1+(p.r2-p.r1)*(u-1.5)/1.5:p.r2, rmax=Math.max(p.r1,p.r2,1e-3);
  const fv=u=>clamp(0.3*Math.pow(p.r1/Math.max(rAt(u),1e-3),2),0.02,2.2);   // drawn spin rate (turns per second), capped so it does not strobe
  let th=0; const N=24; for(let i=0;i<N;i++){ const u=(i+0.5)*T/N; th+=TAU*fv(u)*T/N; }
  const rn=rAt(T), rv=28+172*rn/rmax, fNow=p.f1*Math.pow(p.r1/Math.max(rn,1e-3),2);
  if(id==='skater'){ sky(c,W,H,'#e3f2fd','#bbdefb'); c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.ellipse(280,300,250,200,0,0,7); c.fill(); }
  else if(id==='diver'){ sky(c,W,H,'#b3e5fc','#0288d1'); }
  else if(id==='drain'){ sky(c,W,H,'#cfd8dc','#90a4ae'); c.fillStyle='#e0f7fa'; c.beginPath(); c.arc(280,300,235,0,7); c.fill(); }
  else sky(c,W,H);
  const cx=280, cy=300, darkInk=id==='skater'||id==='drain'||id==='diver'?'#263238':ink;
  c.save(); c.translate(cx,cy); c.rotate(th);
  if(id==='drain'){ c.strokeStyle='rgba(2,136,209,0.55)'; c.lineWidth=3; for(let k=0;k<3;k++){ c.beginPath(); for(let j=0;j<=40;j++){ const a=k*2.09+j*0.16, rr2=210*Math.exp(-j*0.06); c.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2); } c.stroke(); }
    c.fillStyle='#37474f'; c.beginPath(); c.arc(0,0,16,0,7); c.fill(); c.fillStyle='#0277bd'; for(let k=0;k<4;k++){ const a=k*1.5708; c.beginPath(); c.arc(Math.cos(a)*rv,Math.sin(a)*rv,9,0,7); c.fill(); } }
  else if(id==='diver'){ const tuck=1-(rn-Math.min(p.r1,p.r2))/Math.max(Math.abs(p.r1-p.r2),1e-3)*(p.r1>=p.r2?1:0);
    c.strokeStyle='#ffb74d'; c.lineCap='round'; c.lineWidth=12; c.beginPath(); c.moveTo(-rv,0); c.lineTo(rv,0); c.stroke(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(rv+12,0,14,0,7); c.fill();
    c.fillStyle='#1565c0'; c.fillRect(-rv*0.2,-9,rv*0.45,18); if(tuck>0.5){ c.strokeStyle='#ffb74d'; c.lineWidth=10; c.beginPath(); c.moveTo(-rv,0); c.lineTo(-rv*0.3,rv*0.6); c.stroke(); } }
  else { const body=id==='chair'?'#5c6bc0':'#d81b60';
    c.strokeStyle=id==='chair'?'#ffcc80':'#f8bbd0'; c.lineCap='round'; c.lineWidth=10; c.beginPath(); c.moveTo(-rv,0); c.lineTo(rv,0); c.stroke();
    if(id==='chair'){ c.fillStyle='#424242'; [-1,1].forEach(sg=>{ c.fillRect(sg*rv-8,-16,16,32); }); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(0,0,40,0,7); c.fill(); }
    c.fillStyle=body; c.beginPath(); c.ellipse(0,0,30,20,0,0,7); c.fill(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(0,0,13,0,7); c.fill(); }
  c.restore();
  c.fillStyle=darkInk; c.beginPath(); c.arc(cx,cy,3,0,7); c.fill();
  // radius marker and spin arrow (not rotating)
  c.save(); c.setLineDash([5,4]); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.arc(cx,cy,rv,0,7); c.stroke(); c.restore();
  label(c,'r = '+fmt(rn)+' m',cx,cy+rv+24>520?520:cy+rv+24,THEME.gold,15);
  c.save(); c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,rv+30,-2.4,-1.4); c.stroke(); c.restore();
  arrow(c,cx+Math.cos(-1.55)*(rv+30),cy+Math.sin(-1.55)*(rv+30),cx+Math.cos(-1.35)*(rv+30),cy+Math.sin(-1.35)*(rv+30),THEME.vel);
  label(c,'f = '+fmt(fNow)+' Hz',cx,Math.max(cy-rv-62,22),THEME.vel,16);
  label(c,tx(T<1.5?'c.out':T<3?'c.pull':'c.in'),20,30,ink,15,'left');
  // before / after bars: I falls, ω rises, L stays the same
  const bx=600, by=470, bh=230, bw=30;
  c.fillStyle=THEME.panel; rr(c,bx-20,by-bh-70,350,bh+112,12); c.fill();
  const pairs=[['I',r.I1,r.I2,THEME.fric],['ω',r.w1,r.w2,THEME.vel],['L',r.L,r.L,THEME.good]];
  pairs.forEach(([nm,a,b,col],i)=>{ const x0=bx+12+i*108, mx=Math.max(a,b,1e-12), ha=bh*a/mx, hb=bh*b/mx*(done?1:clamp((T-1.5)/1.5,0,1)), hb2=bh*b/mx;
    c.fillStyle=col; c.globalAlpha=0.45; c.fillRect(x0,by-ha,bw,ha); c.globalAlpha=1; c.fillRect(x0+bw+6,by-(T<1.5&&!done?ha:hb2),bw,T<1.5&&!done?ha:hb2);
    c.save(); c.font='800 15px '+CF; c.fillStyle=ink; c.textAlign='center'; c.textBaseline='top'; c.fillText(nm,x0+bw+3,by+8); c.restore(); });
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText(tx('c.ba'),bx-6,by+28,330); c.restore();
  label(c,'ω × '+fmt(r.k),bx+12+108+bw,by-bh-26,THEME.vel,14); label(c,'I ÷ '+fmt(r.k),bx+12+bw,by-bh-50,THEME.fric,14); label(c,tx('c.same'),bx+12+216+bw,by-bh-2,THEME.good,13);
  readout(c,['I = m·r²','I₁ω₁ = I₂ω₂','f₂ = f₁ × (r₁ ÷ r₂)² = '+fmt(r.f2)+' Hz'],W-360,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),r1:fmt(p.r1),r2:fmt(p.r2),f1:fmt(p.f1)}),steps:[`I₁ = ${fmt(p.m)} × ${fmt(p.r1)}² = ${fmt(r.I1,dig(r.I1))} kg·m²; I₂ = ${fmt(p.m)} × ${fmt(p.r2)}² = ${fmt(r.I2,dig(r.I2))} kg·m²`,`f₂ = f₁ × I₁ ÷ I₂ = ${fmt(p.f1)} × ${fmt(r.k)}`],ans:`f₂ = ${fmt(r.f2)} Hz`};
  const [I1,I2,f1]=pick([[4,1,2],[3,1.5,1],[6,2,1],[5,2,2],[8,2,0.5]]);
  const q2={q:tx('q2',{I1,I2,f:f1}),steps:['I₁f₁ = I₂f₂ → f₂ = f₁ × I₁ ÷ I₂',`f₂ = ${f1} × ${I1} ÷ ${I2}`],ans:`f₂ = ${fmt(f1*I1/I2)} Hz`};
  const k3=pick([2,3,4]);
  const q3={q:tx('q3',{k:k3}),steps:[tx('s3',{k:k3,k2:k3*k3}),tx('s3b',{k2:k3*k3})],ans:tx('a3',{k2:k3*k3})};
  const I4=pick([0.2,0.5,2,4]), w4=pick([5,10,20,30]);
  const q4={q:tx('q4',{I:I4,w:w4}),steps:['L = I × ω',`L = ${I4} × ${w4}`],ans:`L = ${fmt(I4*w4)} kg·m²/s`};
  const [tau5,t5,I5]=pick([[2,3,1.5],[5,2,2],[0.5,4,0.25],[10,1.5,5],[4,5,2.5]]);
  const q5={q:tx('q5',{tau:tau5,t:t5,I:I5}),steps:[tx('s5a'),`ΔL = τ × Δt = ${tau5} × ${t5} = ${fmt(tau5*t5)} kg·m²/s`,`ω = ΔL ÷ I = ${fmt(tau5*t5)} ÷ ${I5}`],ans:`ΔL = ${fmt(tau5*t5)} kg·m²/s · ω = ${fmt(tau5*t5/I5)} ${tx('u.w')}`};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f);
  const fm=F_RE.exec(q); if(fm){ const v=+fm[1]; nums.filter(n=>!n.kind&&n.v===v).forEach(n=>n.kind='used'); setP('f1',PERMIN.test(fm[2])?v/60:v); }
  const raw=x.raw.toLowerCase(), L=[];
  nums.slice().sort((a,b)=>a.at-b.at).forEach(n=>{ const after=raw.slice(n.at+String(n.v).length).replace(/^\s+/,'');
    if(n.kind==='length') L.push(n.v*n.f); else if(!n.kind&&/^(cm|सेमी|సెం|செ\.?மீ|ಸೆಂ|cent)/.test(after)){ L.push(n.v/100); n.kind='used'; } });
  if(L[0]!=null) setP('r1',L[0]); if(L[1]!=null) setP('r2',L[1]);
},
tests:[
  ["en","ice skater spinning at 1 turn per second pulls her arms in from 0.6 m to 0.35 m, mass 50 kg","skater",{"m":50,"r1":0.6,"r2":0.35,"f1":1}],
  ["en","a diver tucks: radius from 0.55 m to 0.3 m, 0.6 rev/s at the start","diver",{"r1":0.55,"r2":0.3,"f1":0.6}],
  ["en","angular momentum: student on a spinning chair with dumbbells, 30 rpm, arms 0.5 m then 0.3 m","chair",{"f1":0.5,"r1":0.5,"r2":0.3}],
  ["en","water swirling down a sink drain: 0.1 turns per second at 15 cm, then 2 cm","drain",{"f1":0.1,"r1":0.15,"r2":0.02}],
  ["es","una patinadora que gira a 1 vuelta por segundo recoge los brazos de 0.6 m a 0.35 m","skater",{"f1":1,"r1":0.6,"r2":0.35}],
  ["es","conservación del momento angular: un clavadista se encoge en el aire","diver",{}],
  ["hi","स्केटर 1 चक्कर प्रति सेकंड से घूमती है, बाँहें 0.6 मीटर से 0.35 मीटर पर लाती है, कोणीय संवेग","skater",{"f1":1,"r1":0.6,"r2":0.35}],
  ["te","డైవర్ ముడుచుకుంటే కోణీయ ద్రవ్యవేగం నిత్యత్వం, 0.55 మీటర్ నుండి 0.3 మీటర్","diver",{"r1":0.55,"r2":0.3}],
  ["ta","சுழலும் நாற்காலியில் மாணவர், கைகளில் எடைகள், கோண உந்த மாறா விதி","chair",{}],
  ["kn","ಸಿಂಕ್ ಚರಂಡಿಯಲ್ಲಿ ನೀರಿನ ಸುಳಿ, ಕೋನೀಯ ಸಂವೇಗ ಸಂರಕ್ಷಣೆ","drain",{}]
],
i18n:{
 en:{
  "sw.tps1":"{v} turn per second","sw.tps":"{v} turns per second","sw.skaterIn":"An ice skater spins at {t1}. About {m} of her mass moves in a circle {r1} m from the middle, then she pulls her arms in to {r2} m.","sw.skaterOut":"An ice skater spins at {t1}. About {m} of her mass moves in a circle {r1} m from the middle, then she stretches her arms out to {r2} m.","sw.diverIn":"A diver leaves the board turning at {t1}, with {m} of body spread {r1} m from the middle; then he tucks it in to {r2} m.","sw.diverOut":"A diver leaves the board turning at {t1}, with {m} of body spread {r1} m from the middle; then he opens out to {r2} m.","sw.chairIn":"You sit on a spinning chair turning at {t1}, holding dumbbells. Your {m} acts {r1} m out, then you pull the weights in to {r2} m.","sw.chairOut":"You sit on a spinning chair turning at {t1}, holding dumbbells. Your {m} acts {r1} m out, then you push the weights out to {r2} m.","sw.drainIn":"{m} of water swirls at {t1}, {r1} m from a sink's drain, then drifts in to {r2} m.","sw.drainOut":"{m} of water swirls at {t1}, {r1} m from a sink's drain, then drifts out to {r2} m.","sw.amt":"A spinning thing keeps its <b>angular momentum</b> (\"amount of spin\" = how spread out its mass is × how fast it turns) unless something twists it. So if the mass moves <b>in</b>, the spin goes <b>faster</b>.","sw.spread":"\"Spread\" (moment of inertia) = mass × radius × radius: {M} × {r1} × {r1} {e1} {I1} at the start, and {M} × {r2} × {r2} {e2} {I2} after (kg·m²).","sw.faster":"The spread shrinks {I1} ÷ {I2} {e3} {k} times, so the spin grows {k} times: {f1} × {k} {e4} <b>{t2}</b>.","sw.slower":"The mass moves <b>out</b>, so the spread grows and the spin slows: {f1} × {k} {e4} <b>{t2}</b>.","sw.same":"The radius does not change, so the spin stays <b>{t2}</b>.","sw.whatif":"A person with that mass or reach is just a what-if.","sw.tooFast":"{f2} turns a second is far faster than any person can spin: just a what-if.","sw.endskater":"To slow down, skaters stretch their arms out again.","sw.enddiver":"Before entering the water the diver opens out to slow down.","sw.endchair":"Keep a partner holding the chair steady when you try this.","sw.enddrain":"That is why a gentle swirl becomes a fast whirlpool at the plughole.","sw.try":"Try it: make the radius after pulling in (r₂) half of r₁ and watch the spin become 4 times faster.",
  "t5":"Angular impulse: a torque acting for a time changes the angular momentum, τ × Δt = ΔL (the turning version of F Δt = Δp). To reach L = {L} kg·m²/s in 2 s needs an average torque of {t2} N·m. With no outside torque, ΔL = 0: that is conservation.","q5":"A torque of {tau} N·m acts for {t} s on a wheel at rest with I = {I} kg·m². Find the angular impulse and the final angular speed.","s5a":"Angular impulse = change in angular momentum: τ Δt = ΔL = Iω − 0",
  "name":"Conservation of Angular Momentum",
  "fsub":"with no outside torque, L = I·ω stays the same: pull the mass in (smaller I = m·r²) and the spin ω speeds up",
  "idea":"A spinning body keeps its angular momentum unless something outside twists it. Bringing mass closer to the axis makes the moment of inertia smaller, so the spin must get faster to keep I × ω the same.",
  "p.m":"mass m","p.r1":"radius at the start r₁","p.r2":"radius after pulling in r₂","p.f1":"spin at the start f₁ (turns per second)",
  "ex.skater":"⛸️ Ice skater pulls arms in","ex.diver":"🤿 Diver tucks in the air","ex.chair":"🪑 Spinning chair with dumbbells","ex.drain":"🌀 Water swirling down a sink",
  "v.I1":"I₁ = m·r₁² (start)","v.I2":"I₂ = m·r₂² (pulled in)","v.f1":"spin at the start","v.f2":"spin after pulling in","v.L":"angular momentum L = I·ω (stays the same)","v.E":"spin energy grows by",
  "u.w":"rad/s",
  "t1":"I falls from {I1} to {I2} kg·m², that is ÷ {k}. So the spin rises × {k}: from {f1} to {f2} turns per second.",
  "t2":"No outside torque acts, so L = I·ω = {L} kg·m²/s before and after. The spin energy grows × {k}: the work done pulling the mass in becomes spin energy.",
  "t3":"Ask: what happens if the radius halves? I = m·r² falls to a quarter, so the spin becomes 4 times faster: {f} turns per second.",
  "t4.skater":"Skaters start a spin with arms wide, then pull them in to spin up; to stop, they stretch the arms out again.",
  "t4.diver":"Divers leave the board slowly turning, tuck to spin up to {f2} turns per second for the somersaults, then open out to slow down before entering the water.",
  "t4.chair":"Try it safely in class: sit on a spinning stool holding two books at arm's length, then bring them to your chest. A partner keeps the stool steady.",
  "t4.drain":"Water drifting slowly towards a drain speeds up as its radius shrinks: that is why a gentle swirl becomes a fast whirlpool at the plughole. Tornadoes speed up in the same way.",
  "q1":"On the board: mass {m} kg goes from radius {r1} m to {r2} m. It starts at {f1} turns per second. How fast does it spin after pulling in? (I = m·r²)",
  "q2":"A skater with arms out has I = {I1} kg·m² and spins at {f} turns per second. Arms in, I = {I2} kg·m². How many turns per second now?",
  "q3":"A diver pulls the body in so that every part is {k} times closer to the axis. By how much does the spin rate change?",
  "s3":"I = m·r²: r ÷ {k} makes I ÷ {k2}","s3b":"L = I·ω stays the same, so ω × {k2}",
  "a3":"spin × {k2}",
  "q4":"A wheel has I = {I} kg·m² and spins at ω = {w} rad/s. Find its angular momentum.",
  "c.out":"arms out","c.pull":"pulling in…","c.in":"pulled in: faster spin","c.ba":"pale = before · solid = after","c.same":"the same"
 },
 es:{
  "sw.tps1":"{v} vuelta por segundo","sw.tps":"{v} vueltas por segundo","sw.skaterIn":"Una patinadora gira a {t1}. Unos {m} de su masa se mueven en un círculo a {r1} m del centro; luego recoge los brazos hasta {r2} m.","sw.skaterOut":"Una patinadora gira a {t1}. Unos {m} de su masa se mueven en un círculo a {r1} m del centro; luego estira los brazos hasta {r2} m.","sw.diverIn":"Un clavadista deja el trampolín girando a {t1}, con {m} de cuerpo a {r1} m del centro; luego se encoge hasta {r2} m.","sw.diverOut":"Un clavadista deja el trampolín girando a {t1}, con {m} de cuerpo a {r1} m del centro; luego se abre hasta {r2} m.","sw.chairIn":"Te sientas en una silla giratoria que da {t1}, con mancuernas en las manos. Tus {m} actúan a {r1} m; luego acercas las pesas hasta {r2} m.","sw.chairOut":"Te sientas en una silla giratoria que da {t1}, con mancuernas en las manos. Tus {m} actúan a {r1} m; luego alejas las pesas hasta {r2} m.","sw.drainIn":"{m} de agua giran a {t1}, a {r1} m del desagüe de un lavabo, y luego se acercan hasta {r2} m.","sw.drainOut":"{m} de agua giran a {t1}, a {r1} m del desagüe de un lavabo, y luego se alejan hasta {r2} m.","sw.amt":"Algo que gira conserva su <b>momento angular</b> (\"cantidad de giro\" = qué tan repartida está su masa × qué tan rápido gira) a menos que algo lo tuerza. Así que si la masa se acerca, el giro se hace <b>más rápido</b>.","sw.spread":"\"Reparto\" (momento de inercia) = masa × radio × radio: {M} × {r1} × {r1} {e1} {I1} al principio, y {M} × {r2} × {r2} {e2} {I2} después (kg·m²).","sw.faster":"El reparto se reduce {I1} ÷ {I2} {e3} {k} veces, así que el giro crece {k} veces: {f1} × {k} {e4} <b>{t2}</b>.","sw.slower":"La masa se <b>aleja</b>, así que el reparto crece y el giro se frena: {f1} × {k} {e4} <b>{t2}</b>.","sw.same":"El radio no cambia, así que el giro se queda en <b>{t2}</b>.","sw.whatif":"Una persona con esa masa o ese alcance es solo un caso imaginario.","sw.tooFast":"{f2} vueltas por segundo es mucho más rápido de lo que cualquier persona puede girar: solo un caso imaginario.","sw.endskater":"Para frenar, las patinadoras vuelven a estirar los brazos.","sw.enddiver":"Antes de entrar al agua, el clavadista se abre para frenar.","sw.endchair":"Pide a un compañero que sujete la silla cuando lo pruebes.","sw.enddrain":"Por eso un remolino suave se vuelve rápido junto al desagüe.","sw.try":"Pruébalo: pon el radio final (r₂) en la mitad de r₁ y mira cómo el giro se hace 4 veces más rápido.",
  "t5":"Impulso angular: un momento de fuerza que actúa durante un tiempo cambia el momento angular, τ × Δt = ΔL (la versión de giro de F Δt = Δp). Para llegar a L = {L} kg·m²/s en 2 s hace falta un momento medio de {t2} N·m. Sin momento externo, ΔL = 0: eso es la conservación.","q5":"Un momento de {tau} N·m actúa durante {t} s sobre una rueda en reposo con I = {I} kg·m². Halla el impulso angular y la rapidez angular final.","s5a":"Impulso angular = cambio de momento angular: τ Δt = ΔL = Iω − 0",
  "name":"Conservación del momento angular",
  "fsub":"sin torque externo, L = I·ω no cambia: acerca la masa al eje (I = m·r² menor) y el giro ω se acelera",
  "idea":"Un cuerpo que gira conserva su momento angular si nada externo lo tuerce. Al acercar la masa al eje, el momento de inercia baja, así que el giro debe ser más rápido para que I × ω siga igual.",
  "p.m":"masa m","p.r1":"radio inicial r₁","p.r2":"radio al recoger r₂","p.f1":"giro inicial f₁ (vueltas por segundo)",
  "ex.skater":"⛸️ Patinadora recoge los brazos","ex.diver":"🤿 Clavadista se encoge en el aire","ex.chair":"🪑 Silla giratoria con mancuernas","ex.drain":"🌀 Agua que gira en el desagüe",
  "v.I1":"I₁ = m·r₁² (inicio)","v.I2":"I₂ = m·r₂² (recogido)","v.f1":"giro al inicio","v.f2":"giro al recoger","v.L":"momento angular L = I·ω (no cambia)","v.E":"la energía de giro crece",
  "u.w":"radianes/s",
  "t1":"I baja de {I1} a {I2} kg·m², es decir ÷ {k}. Así que el giro sube × {k}: de {f1} a {f2} vueltas por segundo.",
  "t2":"No actúa ningún torque externo: L = I·ω = {L} kg·m²/s antes y después. La energía de giro crece × {k}: el trabajo de recoger la masa se vuelve energía de giro.",
  "t3":"Pregunta: ¿qué pasa si el radio se reduce a la mitad? I = m·r² baja a la cuarta parte, así que el giro es 4 veces más rápido: {f} vueltas por segundo.",
  "t4.skater":"Las patinadoras empiezan el giro con los brazos abiertos y los recogen para acelerar; para frenar, los vuelven a abrir.",
  "t4.diver":"Los clavadistas salen girando despacio, se encogen para llegar a {f2} vueltas por segundo en los saltos mortales y se estiran para frenar antes de entrar al agua.",
  "t4.chair":"Pruébalo con cuidado en clase: sentado en un taburete giratorio, sostén dos libros con los brazos estirados y luego llévalos al pecho. Un compañero sujeta el taburete.",
  "t4.drain":"El agua que se acerca despacio al desagüe acelera al reducirse su radio: por eso un giro suave se vuelve un remolino rápido. Los tornados aceleran igual.",
  "q1":"En la pizarra: una masa de {m} kg pasa de un radio de {r1} m a {r2} m. Empieza a {f1} vueltas por segundo. ¿A qué ritmo gira después? (I = m·r²)",
  "q2":"Una patinadora con los brazos abiertos tiene I = {I1} kg·m² y gira a {f} vueltas por segundo. Con los brazos recogidos, I = {I2} kg·m². ¿Cuántas vueltas por segundo da ahora?",
  "q3":"Un clavadista se encoge de modo que cada parte queda {k} veces más cerca del eje. ¿Cuánto cambia su ritmo de giro?",
  "s3":"I = m·r²: r ÷ {k} hace I ÷ {k2}","s3b":"L = I·ω no cambia, así que ω × {k2}",
  "a3":"giro × {k2}",
  "q4":"Una rueda tiene I = {I} kg·m² y gira a ω = {w} rad/s. Halla su momento angular.",
  "c.out":"brazos abiertos","c.pull":"recogiendo…","c.in":"recogido: giro más rápido","c.ba":"claro = antes · intenso = después","c.same":"igual"
 },
 hi:{
  "sw.tps1":"{v} चक्कर प्रति सेकंड","sw.tps":"{v} चक्कर प्रति सेकंड","sw.skaterIn":"एक आइस स्केटर {t1} की दर से घूमती है। उसके द्रव्यमान का लगभग {m} बीच से {r1} m दूर घेरे में घूमता है, फिर वह बाँहें अंदर खींचकर {r2} m कर लेती है।","sw.skaterOut":"एक आइस स्केटर {t1} की दर से घूमती है। उसके द्रव्यमान का लगभग {m} बीच से {r1} m दूर घेरे में घूमता है, फिर वह बाँहें फैलाकर {r2} m कर लेती है।","sw.diverIn":"एक गोताखोर {t1} की दर से घूमते हुए तख़्ते से निकलता है, शरीर का {m} बीच से {r1} m दूर फैला है; फिर वह सिमटकर {r2} m कर लेता है।","sw.diverOut":"एक गोताखोर {t1} की दर से घूमते हुए तख़्ते से निकलता है, शरीर का {m} बीच से {r1} m दूर फैला है; फिर वह खुलकर {r2} m कर लेता है।","sw.chairIn":"आप डंबल पकड़कर घूमने वाली कुर्सी पर बैठे हैं, जो {t1} की दर से घूम रही है। आपका {m} बीच से {r1} m दूर है, फिर आप वज़न अंदर खींचकर {r2} m कर लेते हैं।","sw.chairOut":"आप डंबल पकड़कर घूमने वाली कुर्सी पर बैठे हैं, जो {t1} की दर से घूम रही है। आपका {m} बीच से {r1} m दूर है, फिर आप वज़न बाहर ले जाकर {r2} m कर लेते हैं।","sw.drainIn":"{m} पानी सिंक की नाली से {r1} m दूर {t1} की दर से भँवर में घूमता है, फिर अंदर खिसककर नाली से {r2} m की दूरी पर आ जाता है।","sw.drainOut":"{m} पानी सिंक की नाली से {r1} m दूर {t1} की दर से भँवर में घूमता है, फिर बाहर खिसककर नाली से {r2} m की दूरी पर चला जाता है।","sw.amt":"घूमती चीज़ अपना <b>कोणीय संवेग</b> (\"घूमने की मात्रा\" = उसका द्रव्यमान कितना फैला है × वह कितनी तेज़ घूमती है) बनाए रखती है, जब तक कोई उसे मरोड़े नहीं। इसलिए द्रव्यमान <b>अंदर</b> आए तो घूमना <b>तेज़</b> हो जाता है।","sw.spread":"\"फैलाव\" (जड़त्व आघूर्ण) = द्रव्यमान × त्रिज्या × त्रिज्या: शुरू में {M} × {r1} × {r1} {e1} {I1}, और बाद में {M} × {r2} × {r2} {e2} {I2} (kg·m²)।","sw.faster":"फैलाव {I1} ÷ {I2} {e3} {k} गुना घटता है, इसलिए घूमना {k} गुना बढ़ता है: {f1} × {k} {e4} <b>{t2}</b>।","sw.slower":"द्रव्यमान <b>बाहर</b> जाता है, इसलिए फैलाव बढ़ता है और घूमना धीमा होता है: {f1} × {k} {e4} <b>{t2}</b>।","sw.same":"त्रिज्या नहीं बदलती, इसलिए घूमना <b>{t2}</b> ही रहता है।","sw.whatif":"इतने द्रव्यमान या पहुँच वाला व्यक्ति बस एक काल्पनिक स्थिति है।","sw.tooFast":"एक सेकंड में {f2} चक्कर किसी भी व्यक्ति के घूमने से बहुत ज़्यादा है: बस एक काल्पनिक स्थिति।","sw.endskater":"धीमा होने के लिए स्केटर फिर से बाँहें फैलाती हैं।","sw.enddiver":"पानी में घुसने से पहले गोताखोर धीमा होने के लिए खुल जाता है।","sw.endchair":"यह करते समय किसी साथी से कुर्सी स्थिर पकड़वाएँ।","sw.enddrain":"इसीलिए नाली के छेद पर हल्का भँवर तेज़ भँवर बन जाता है।","sw.try":"करके देखें: अंदर खींचने के बाद की त्रिज्या (r₂) को r₁ का आधा करें और घूमने को 4 गुना तेज़ होते देखें।",
  "t5":"कोणीय आवेग: कुछ समय तक लगा बल आघूर्ण कोणीय संवेग बदलता है, τ × Δt = ΔL (F Δt = Δp का घूर्णी रूप)। 2 s में L = {L} kg·m²/s तक पहुँचने के लिए औसत बल आघूर्ण {t2} N·m चाहिए। बाहरी बल आघूर्ण न हो तो ΔL = 0: यही संरक्षण है।","q5":"I = {I} kg·m² वाले विरामावस्था के पहिये पर {tau} N·m बल आघूर्ण {t} s तक लगता है। कोणीय आवेग और अंतिम कोणीय चाल ज्ञात कीजिए।","s5a":"कोणीय आवेग = कोणीय संवेग में परिवर्तन: τ Δt = ΔL = Iω − 0",
  "name":"कोणीय संवेग का संरक्षण",
  "fsub":"बाहरी बल आघूर्ण न हो तो L = I·ω नहीं बदलता: द्रव्यमान को अक्ष के पास लाएँ (I = m·r² घटे) तो घूर्णन ω तेज़ हो जाता है",
  "idea":"घूमती वस्तु अपना कोणीय संवेग बनाए रखती है जब तक कोई बाहरी चीज़ उसे न मरोड़े। द्रव्यमान अक्ष के पास लाने से जड़त्व आघूर्ण घटता है, इसलिए I × ω समान रखने के लिए घूर्णन तेज़ होना ही पड़ता है।",
  "p.m":"द्रव्यमान m","p.r1":"शुरू की त्रिज्या r₁","p.r2":"अंदर खींचने के बाद त्रिज्या r₂","p.f1":"शुरू में घूर्णन f₁ (प्रति सेकंड चक्कर)",
  "ex.skater":"⛸️ स्केटर बाँहें अंदर खींचती है","ex.diver":"🤿 गोताखोर हवा में सिमटता है","ex.chair":"🪑 डंबल के साथ घूमती कुर्सी","ex.drain":"🌀 सिंक की नाली में घूमता पानी",
  "v.I1":"I₁ = m·r₁² (शुरू में)","v.I2":"I₂ = m·r₂² (अंदर खींचने पर)","v.f1":"शुरू में घूर्णन","v.f2":"अंदर खींचने के बाद घूर्णन","v.L":"कोणीय संवेग L = I·ω (समान रहता है)","v.E":"घूर्णन ऊर्जा बढ़ती है",
  "u.w":"रेडियन/s",
  "t1":"I {I1} से घटकर {I2} kg·m² हो जाता है, यानी ÷ {k}। इसलिए घूर्णन × {k} बढ़ता है: {f1} से {f2} चक्कर प्रति सेकंड।",
  "t2":"कोई बाहरी बल आघूर्ण नहीं है, इसलिए पहले और बाद में L = I·ω = {L} kg·m²/s। घूर्णन ऊर्जा × {k} बढ़ती है: द्रव्यमान को अंदर खींचने में किया गया कार्य घूर्णन ऊर्जा बनता है।",
  "t3":"पूछिए: त्रिज्या आधी हो जाए तो? I = m·r² एक-चौथाई रह जाता है, इसलिए घूर्णन 4 गुना तेज़: {f} चक्कर प्रति सेकंड।",
  "t4.skater":"स्केटर बाँहें फैलाकर घूमना शुरू करते हैं, फिर तेज़ होने के लिए उन्हें अंदर खींचते हैं; रुकने के लिए फिर बाँहें फैला देते हैं।",
  "t4.diver":"गोताखोर धीरे घूमते हुए तख्ते से छलाँग लगाते हैं, कलाबाज़ियों के लिए सिमटकर {f2} चक्कर प्रति सेकंड तक घूमते हैं, फिर पानी में घुसने से पहले फैलकर धीमे होते हैं।",
  "t4.chair":"कक्षा में सावधानी से करके देखें: घूमने वाले स्टूल पर बैठकर दो किताबें हाथ फैलाकर पकड़ें, फिर छाती के पास लाएँ। एक साथी स्टूल को सँभाले रखे।",
  "t4.drain":"नाली की ओर धीरे बढ़ता पानी त्रिज्या घटने पर तेज़ घूमने लगता है: इसीलिए हल्का घुमाव छेद के पास तेज़ भँवर बन जाता है। बवंडर भी इसी तरह तेज़ होते हैं।",
  "q1":"बोर्ड पर: {m} kg द्रव्यमान {r1} m त्रिज्या से {r2} m पर आता है। शुरू में घूर्णन {f1} चक्कर प्रति सेकंड है। अंदर खींचने के बाद कितना? (I = m·r²)",
  "q2":"बाँहें फैलाए स्केटर का I = {I1} kg·m² है और वह {f} चक्कर प्रति सेकंड से घूमती है। बाँहें अंदर करने पर I = {I2} kg·m²। अब प्रति सेकंड कितने चक्कर?",
  "q3":"गोताखोर शरीर इतना सिकोड़ता है कि हर भाग अक्ष के {k} गुना पास आ जाता है। घूर्णन दर कितनी बदलती है?",
  "s3":"I = m·r²: r ÷ {k} से I ÷ {k2}","s3b":"L = I·ω समान रहता है, इसलिए ω × {k2}",
  "a3":"घूर्णन × {k2}",
  "q4":"एक पहिये का I = {I} kg·m² है और वह ω = {w} रेडियन/s से घूमता है। उसका कोणीय संवेग ज्ञात करें।",
  "c.out":"बाँहें फैली","c.pull":"अंदर खींचना…","c.in":"अंदर: तेज़ घूर्णन","c.ba":"हल्का = पहले · गहरा = बाद में","c.same":"समान"
 },
 te:{
  "sw.tps1":"సెకనుకు {v} భ్రమణం","sw.tps":"సెకనుకు {v} భ్రమణాలు","sw.skaterIn":"ఒక ఐస్ స్కేటర్ {t1} వేగంతో తిరుగుతుంది. ఆమె ద్రవ్యరాశిలో సుమారు {m} మధ్య నుంచి {r1} m దూరంలో వృత్తంలో కదులుతుంది, తర్వాత ఆమె చేతులు లోపలికి లాగి {r2} m కి తెస్తుంది.","sw.skaterOut":"ఒక ఐస్ స్కేటర్ {t1} వేగంతో తిరుగుతుంది. ఆమె ద్రవ్యరాశిలో సుమారు {m} మధ్య నుంచి {r1} m దూరంలో వృత్తంలో కదులుతుంది, తర్వాత ఆమె చేతులు చాపి {r2} m కి తెస్తుంది.","sw.diverIn":"ఒక డైవర్ {t1} వేగంతో తిరుగుతూ బోర్డు వదులుతాడు, శరీరంలో {m} మధ్య నుంచి {r1} m దూరంలో పరుచుకుని ఉంది; తర్వాత అతను ముడుచుకుని {r2} m కి తెస్తాడు.","sw.diverOut":"ఒక డైవర్ {t1} వేగంతో తిరుగుతూ బోర్డు వదులుతాడు, శరీరంలో {m} మధ్య నుంచి {r1} m దూరంలో పరుచుకుని ఉంది; తర్వాత అతను విచ్చుకుని {r2} m కి తెస్తాడు.","sw.chairIn":"మీరు డంబెల్స్ పట్టుకుని {t1} వేగంతో తిరిగే కుర్చీ మీద కూర్చున్నారు. మీ {m} మధ్య నుంచి {r1} m దూరంలో పనిచేస్తుంది, తర్వాత మీరు బరువులను లోపలికి లాగి {r2} m కి తెస్తారు.","sw.chairOut":"మీరు డంబెల్స్ పట్టుకుని {t1} వేగంతో తిరిగే కుర్చీ మీద కూర్చున్నారు. మీ {m} మధ్య నుంచి {r1} m దూరంలో పనిచేస్తుంది, తర్వాత మీరు బరువులను బయటికి చాపి {r2} m కి తెస్తారు.","sw.drainIn":"{m} నీరు సింక్ డ్రెయిన్ నుంచి {r1} m దూరంలో {t1} వేగంతో సుడి తిరుగుతుంది, తర్వాత లోపలికి జరిగి {r2} m కి వస్తుంది.","sw.drainOut":"{m} నీరు సింక్ డ్రెయిన్ నుంచి {r1} m దూరంలో {t1} వేగంతో సుడి తిరుగుతుంది, తర్వాత బయటికి జరిగి {r2} m కి వెళ్తుంది.","sw.amt":"తిరిగే వస్తువు ఏదీ మెలితిప్పనంత వరకు తన <b>కోణీయ ద్రవ్యవేగాన్ని</b> (\"తిరుగుడు మొత్తం\" = దాని ద్రవ్యరాశి ఎంత పరుచుకుంది × అది ఎంత వేగంగా తిరుగుతుంది) నిలుపుకుంటుంది. కాబట్టి ద్రవ్యరాశి <b>లోపలికి</b> వస్తే, తిరుగుడు <b>వేగం</b> పెరుగుతుంది.","sw.spread":"\"పరుపు\" (జడత్వ భ్రామకం) = ద్రవ్యరాశి × వ్యాసార్ధం × వ్యాసార్ధం: మొదట {M} × {r1} × {r1} {e1} {I1}, తర్వాత {M} × {r2} × {r2} {e2} {I2} (kg·m²).","sw.faster":"పరుపు {I1} ÷ {I2} {e3} {k} రెట్లు తగ్గుతుంది, కాబట్టి తిరుగుడు {k} రెట్లు పెరుగుతుంది: {f1} × {k} {e4} <b>{t2}</b>.","sw.slower":"ద్రవ్యరాశి <b>బయటికి</b> వెళ్తుంది, కాబట్టి పరుపు పెరిగి తిరుగుడు నెమ్మదిస్తుంది: {f1} × {k} {e4} <b>{t2}</b>.","sw.same":"వ్యాసార్ధం మారదు, కాబట్టి తిరుగుడు <b>{t2}</b> గానే ఉంటుంది.","sw.whatif":"అంత ద్రవ్యరాశి లేదా అంత చేతి పొడవు ఉన్న మనిషి కేవలం ఊహ మాత్రమే.","sw.tooFast":"సెకనుకు {f2} భ్రమణాలు ఏ మనిషీ తిరగలేనంత వేగం: కేవలం ఊహ మాత్రమే.","sw.endskater":"నెమ్మదించడానికి స్కేటర్లు మళ్ళీ చేతులు చాపుతారు.","sw.enddiver":"నీటిలోకి దిగే ముందు నెమ్మదించడానికి డైవర్ విచ్చుకుంటాడు.","sw.endchair":"ఇది ప్రయత్నించేటప్పుడు ఒక స్నేహితుడు కుర్చీని గట్టిగా పట్టుకోవాలి.","sw.enddrain":"అందుకే మెల్లని సుడి డ్రెయిన్ రంధ్రం దగ్గర వేగమైన సుడిగుండం అవుతుంది.","sw.try":"ప్రయత్నించండి: లోపలికి లాగిన తర్వాతి వ్యాసార్ధం (r₂) ను r₁ లో సగం చేసి, తిరుగుడు 4 రెట్లు వేగం కావడం చూడండి.",
  "t5":"కోణీయ ప్రచోదనం: కొంత కాలం పనిచేసే బల భ్రామకం కోణీయ ద్రవ్యవేగాన్ని మారుస్తుంది, τ × Δt = ΔL (F Δt = Δp కి భ్రమణ రూపం). 2 s లో L = {L} kg·m²/s చేరడానికి సగటు బల భ్రామకం {t2} N·m కావాలి. బాహ్య బల భ్రామకం లేకపోతే ΔL = 0: అదే నిత్యత్వం.","q5":"I = {I} kg·m² గల నిశ్చల చక్రంపై {tau} N·m బల భ్రామకం {t} s పనిచేస్తుంది. కోణీయ ప్రచోదనం, చివరి కోణీయ వేగం కనుగొనండి.","s5a":"కోణీయ ప్రచోదనం = కోణీయ ద్రవ్యవేగంలో మార్పు: τ Δt = ΔL = Iω − 0",
  "name":"కోణీయ ద్రవ్యవేగ నిత్యత్వం",
  "fsub":"బాహ్య బల భ్రామకం లేకపోతే L = I·ω మారదు: ద్రవ్యరాశిని అక్షానికి దగ్గరగా తెస్తే (I = m·r² తగ్గితే) భ్రమణం ω వేగమవుతుంది",
  "idea":"తిరిగే వస్తువు బయటి నుండి ఏదీ మెలితిప్పనంత వరకు తన కోణీయ ద్రవ్యవేగాన్ని నిలుపుకుంటుంది. ద్రవ్యరాశిని అక్షానికి దగ్గరగా తెస్తే జడత్వ భ్రామకం తగ్గుతుంది, కాబట్టి I × ω సమానంగా ఉండాలంటే భ్రమణం వేగం కావాలి.",
  "p.m":"ద్రవ్యరాశి m","p.r1":"మొదటి వ్యాసార్థం r₁","p.r2":"లోపలికి లాగిన తర్వాత వ్యాసార్థం r₂","p.f1":"మొదట భ్రమణం f₁ (సెకనుకు చుట్లు)",
  "ex.skater":"⛸️ స్కేటర్ చేతులు లోపలికి లాగుతుంది","ex.diver":"🤿 డైవర్ గాలిలో ముడుచుకుంటాడు","ex.chair":"🪑 డంబెల్స్‌తో తిరిగే కుర్చీ","ex.drain":"🌀 సింక్ కాలువలో తిరిగే నీరు",
  "v.I1":"I₁ = m·r₁² (మొదట)","v.I2":"I₂ = m·r₂² (లోపలికి)","v.f1":"మొదట భ్రమణం","v.f2":"లోపలికి లాగిన తర్వాత భ్రమణం","v.L":"కోణీయ ద్రవ్యవేగం L = I·ω (మారదు)","v.E":"భ్రమణ శక్తి పెరుగుదల",
  "u.w":"రేడియన్/s",
  "t1":"I {I1} నుండి {I2} kg·m² కు తగ్గుతుంది, అంటే ÷ {k}. కాబట్టి భ్రమణం × {k} పెరుగుతుంది: సెకనుకు {f1} నుండి {f2} చుట్లు.",
  "t2":"బాహ్య బల భ్రామకం లేదు, కాబట్టి ముందు, తర్వాత L = I·ω = {L} kg·m²/s. భ్రమణ శక్తి × {k} పెరుగుతుంది: ద్రవ్యరాశిని లోపలికి లాగడంలో చేసిన పని భ్రమణ శక్తిగా మారుతుంది.",
  "t3":"అడగండి: వ్యాసార్థం సగమైతే? I = m·r² నాలుగో వంతు అవుతుంది, కాబట్టి భ్రమణం 4 రెట్లు వేగం: సెకనుకు {f} చుట్లు.",
  "t4.skater":"స్కేటర్లు చేతులు చాచి తిరగడం మొదలుపెట్టి, వేగం పెంచడానికి వాటిని లోపలికి లాగుతారు; ఆగడానికి మళ్ళీ చేతులు చాస్తారు.",
  "t4.diver":"డైవర్లు నెమ్మదిగా తిరుగుతూ బల్లను వదులుతారు, పల్టీల కోసం ముడుచుకుని సెకనుకు {f2} చుట్లు తిరుగుతారు, నీటిలోకి దిగే ముందు చాచుకుని నెమ్మదిస్తారు.",
  "t4.chair":"తరగతిలో జాగ్రత్తగా ప్రయత్నించండి: తిరిగే స్టూల్‌పై కూర్చుని రెండు పుస్తకాలను చేతులు చాచి పట్టుకుని, తర్వాత ఛాతీ దగ్గరికి తేవండి. ఒక మిత్రుడు స్టూల్‌ను పట్టుకోవాలి.",
  "t4.drain":"కాలువ వైపు నెమ్మదిగా కదిలే నీరు వ్యాసార్థం తగ్గే కొద్దీ వేగంగా తిరుగుతుంది: అందుకే మెల్లని తిరుగుడు రంధ్రం దగ్గర వేగమైన సుడిగుండం అవుతుంది. సుడిగాలులు కూడా ఇలాగే వేగమవుతాయి.",
  "q1":"బోర్డుపై: {m} kg ద్రవ్యరాశి {r1} m వ్యాసార్థం నుండి {r2} m కు వస్తుంది. మొదట సెకనుకు {f1} చుట్లు. లోపలికి లాగిన తర్వాత ఎంత వేగంగా తిరుగుతుంది? (I = m·r²)",
  "q2":"చేతులు చాచిన స్కేటర్ I = {I1} kg·m², సెకనుకు {f} చుట్లు తిరుగుతుంది. చేతులు లోపలికి తెస్తే I = {I2} kg·m². ఇప్పుడు సెకనుకు ఎన్ని చుట్లు?",
  "q3":"డైవర్ శరీరంలోని ప్రతి భాగం అక్షానికి {k} రెట్లు దగ్గరగా వచ్చేలా ముడుచుకుంటాడు. భ్రమణ రేటు ఎంత మారుతుంది?",
  "s3":"I = m·r²: r ÷ {k} అయితే I ÷ {k2}","s3b":"L = I·ω మారదు, కాబట్టి ω × {k2}",
  "a3":"భ్రమణం × {k2}",
  "q4":"ఒక చక్రం I = {I} kg·m², ω = {w} రేడియన్/s తో తిరుగుతుంది. దాని కోణీయ ద్రవ్యవేగం కనుగొనండి.",
  "c.out":"చేతులు చాచి","c.pull":"లోపలికి లాగుతూ…","c.in":"లోపలికి: వేగమైన భ్రమణం","c.ba":"లేత = ముందు · ముదురు = తర్వాత","c.same":"సమానం"
 },
 ta:{
  "sw.tps1":"வினாடிக்கு {v} சுற்று","sw.tps":"வினாடிக்கு {v} சுற்றுகள்","sw.skaterIn":"ஒரு பனிச்சறுக்கு வீராங்கனை {t1} வேகத்தில் சுழல்கிறார். அவர் நிறையில் ஏறக்குறைய {m} நடுவிலிருந்து {r1} m தொலைவில் வட்டத்தில் நகர்கிறது; பிறகு அவர் கைகளை உள்ளிழுத்து {r2} m ஆக்குகிறார்.","sw.skaterOut":"ஒரு பனிச்சறுக்கு வீராங்கனை {t1} வேகத்தில் சுழல்கிறார். அவர் நிறையில் ஏறக்குறைய {m} நடுவிலிருந்து {r1} m தொலைவில் வட்டத்தில் நகர்கிறது; பிறகு அவர் கைகளை விரித்து {r2} m ஆக்குகிறார்.","sw.diverIn":"ஒரு நீர்மூழ்கு வீரர் {t1} வேகத்தில் சுழன்றபடி பலகையை விட்டு எழுகிறார்; உடலின் {m} நடுவிலிருந்து {r1} m தொலைவில் பரவியுள்ளது; பிறகு அவர் சுருண்டு {r2} m ஆக்குகிறார்.","sw.diverOut":"ஒரு நீர்மூழ்கு வீரர் {t1} வேகத்தில் சுழன்றபடி பலகையை விட்டு எழுகிறார்; உடலின் {m} நடுவிலிருந்து {r1} m தொலைவில் பரவியுள்ளது; பிறகு அவர் விரிந்து {r2} m ஆக்குகிறார்.","sw.chairIn":"நீங்கள் கைகளில் எடைக்கட்டிகளுடன் {t1} வேகத்தில் சுழலும் நாற்காலியில் அமர்ந்திருக்கிறீர்கள். உங்கள் {m} நடுவிலிருந்து {r1} m தொலைவில் செயல்படுகிறது; பிறகு நீங்கள் எடைகளை உள்ளிழுத்து {r2} m ஆக்குகிறீர்கள்.","sw.chairOut":"நீங்கள் கைகளில் எடைக்கட்டிகளுடன் {t1} வேகத்தில் சுழலும் நாற்காலியில் அமர்ந்திருக்கிறீர்கள். உங்கள் {m} நடுவிலிருந்து {r1} m தொலைவில் செயல்படுகிறது; பிறகு நீங்கள் எடைகளை வெளியே தள்ளி {r2} m ஆக்குகிறீர்கள்.","sw.drainIn":"{m} நீர் தொட்டியின் வடிகாலிலிருந்து {r1} m தொலைவில் {t1} வேகத்தில் சுழல்கிறது; பிறகு உள்ளே நகர்ந்து {r2} m தொலைவுக்கு வருகிறது.","sw.drainOut":"{m} நீர் தொட்டியின் வடிகாலிலிருந்து {r1} m தொலைவில் {t1} வேகத்தில் சுழல்கிறது; பிறகு வெளியே நகர்ந்து {r2} m தொலைவுக்குப் போகிறது.","sw.amt":"சுழலும் பொருளை எதுவும் முறுக்காதவரை அது தன் <b>கோண உந்தத்தைக்</b> (\"சுழற்சி அளவு\" = அதன் நிறை எவ்வளவு பரவியுள்ளது × அது எவ்வளவு வேகமாகச் சுழல்கிறது) காக்கிறது. எனவே நிறை <b>உள்ளே</b> வந்தால் சுழற்சி <b>வேகமாகும்</b>.","sw.spread":"\"பரவல்\" (நிலைமத் திருப்புத்திறன்) = நிறை × ஆரம் × ஆரம்: தொடக்கத்தில் {M} × {r1} × {r1} {e1} {I1}, பிறகு {M} × {r2} × {r2} {e2} {I2} (kg·m²).","sw.faster":"பரவல் {I1} ÷ {I2} {e3} {k} மடங்கு சுருங்குகிறது, எனவே சுழற்சி {k} மடங்கு கூடுகிறது: {f1} × {k} {e4} <b>{t2}</b>.","sw.slower":"நிறை <b>வெளியே</b> போகிறது, எனவே பரவல் கூடி சுழற்சி குறைகிறது: {f1} × {k} {e4} <b>{t2}</b>.","sw.same":"ஆரம் மாறவில்லை, எனவே சுழற்சி <b>{t2}</b> ஆகவே இருக்கிறது.","sw.whatif":"அந்த நிறை அல்லது கை நீளம் கொண்ட மனிதர் ஒரு கற்பனை மட்டுமே.","sw.tooFast":"வினாடிக்கு {f2} சுற்றுகள் எந்த மனிதரும் சுழல முடியாத வேகம்: ஒரு கற்பனை மட்டுமே.","sw.endskater":"வேகம் குறைக்கச் சறுக்கு வீரர்கள் மீண்டும் கைகளை விரிக்கிறார்கள்.","sw.enddiver":"நீரில் நுழையும் முன் வேகம் குறைக்க நீர்மூழ்கு வீரர் விரிகிறார்.","sw.endchair":"இதை முயலும்போது ஒரு நண்பர் நாற்காலியை உறுதியாகப் பிடித்திருக்கட்டும்.","sw.enddrain":"அதனால்தான் மெதுவான சுழல் வடிகால் துளையில் வேகமான நீர்ச்சுழியாகிறது.","sw.try":"முயன்று பாருங்கள்: உள்ளிழுத்த பின் ஆரம் (r₂) ஐ r₁ இல் பாதியாக்கி, சுழற்சி 4 மடங்கு வேகமாவதைப் பாருங்கள்.",
  "t5":"கோண கணத்தாக்கு: சிறிது நேரம் செயல்படும் திருப்புவிசை கோண உந்தத்தை மாற்றுகிறது, τ × Δt = ΔL (F Δt = Δp இன் சுழற்சி வடிவம்). 2 s இல் L = {L} kg·m²/s அடைய சராசரித் திருப்புவிசை {t2} N·m தேவை. வெளித் திருப்புவிசை இல்லையெனில் ΔL = 0: அதுவே மாறாமை.","q5":"I = {I} kg·m² உள்ள ஓய்வில் இருக்கும் சக்கரத்தின் மீது {tau} N·m திருப்புவிசை {t} s செயல்படுகிறது. கோண கணத்தாக்கையும் இறுதிக் கோண வேகத்தையும் காண்க.","s5a":"கோண கணத்தாக்கு = கோண உந்த மாற்றம்: τ Δt = ΔL = Iω − 0",
  "name":"கோண உந்த மாறா விதி",
  "fsub":"வெளித் திருப்புவிசை இல்லையெனில் L = I·ω மாறாது: நிறையை அச்சுக்கு அருகில் கொண்டுவந்தால் (I = m·r² குறைந்தால்) சுழற்சி ω வேகமாகிறது",
  "idea":"சுழலும் பொருளை வெளியிலிருந்து எதுவும் முறுக்காதவரை அது தன் கோண உந்தத்தைக் காக்கிறது. நிறையை அச்சுக்கு அருகில் கொண்டுவந்தால் நிலைமத் திருப்புத்திறன் குறைகிறது, எனவே I × ω மாறாமலிருக்கச் சுழற்சி வேகமாக வேண்டும்.",
  "p.m":"நிறை m","p.r1":"தொடக்க ஆரம் r₁","p.r2":"உள்ளிழுத்த பின் ஆரம் r₂","p.f1":"தொடக்கச் சுழற்சி f₁ (வினாடிக்குச் சுற்றுகள்)",
  "ex.skater":"⛸️ பனிச்சறுக்கு வீரர் கைகளை உள்ளிழுக்கிறார்","ex.diver":"🤿 நீர்மூழ்கு வீரர் காற்றில் சுருள்கிறார்","ex.chair":"🪑 எடைகளுடன் சுழலும் நாற்காலி","ex.drain":"🌀 தொட்டி வடிகாலில் சுழலும் நீர்",
  "v.I1":"I₁ = m·r₁² (தொடக்கம்)","v.I2":"I₂ = m·r₂² (உள்ளிழுத்தது)","v.f1":"தொடக்கச் சுழற்சி","v.f2":"உள்ளிழுத்த பின் சுழற்சி","v.L":"கோண உந்தம் L = I·ω (மாறாது)","v.E":"சுழற்சி ஆற்றல் பெருக்கம்",
  "u.w":"ரேடியன்/s",
  "t1":"I {I1} இலிருந்து {I2} kg·m² ஆகக் குறைகிறது, அதாவது ÷ {k}. எனவே சுழற்சி × {k} கூடுகிறது: வினாடிக்கு {f1} இலிருந்து {f2} சுற்றுகள்.",
  "t2":"வெளித் திருப்புவிசை இல்லை, எனவே முன்னும் பின்னும் L = I·ω = {L} kg·m²/s. சுழற்சி ஆற்றல் × {k} கூடுகிறது: நிறையை உள்ளிழுக்கச் செய்த வேலை சுழற்சி ஆற்றலாகிறது.",
  "t3":"கேளுங்கள்: ஆரம் பாதியானால்? I = m·r² கால் பங்காகிறது, எனவே சுழற்சி 4 மடங்கு வேகம்: வினாடிக்கு {f} சுற்றுகள்.",
  "t4.skater":"பனிச்சறுக்கு வீரர்கள் கைகளை விரித்துச் சுழலத் தொடங்கி, வேகமெடுக்க உள்ளிழுக்கிறார்கள்; நிற்க மீண்டும் கைகளை விரிக்கிறார்கள்.",
  "t4.diver":"நீர்மூழ்கு வீரர்கள் மெதுவாகச் சுழன்றபடி பலகையை விட்டு, குட்டிக்கரணங்களுக்குச் சுருண்டு வினாடிக்கு {f2} சுற்றுகள் சுழன்று, நீரில் நுழையும் முன் நீண்டு மெதுவாகிறார்கள்.",
  "t4.chair":"வகுப்பில் கவனமாக முயலுங்கள்: சுழலும் முக்காலியில் அமர்ந்து இரண்டு புத்தகங்களைக் கைகளை நீட்டிப் பிடித்து, பிறகு மார்புக்கு அருகே கொண்டுவாருங்கள். ஒரு நண்பர் முக்காலியைப் பிடித்துக்கொள்ளட்டும்.",
  "t4.drain":"வடிகாலை நோக்கி மெதுவாக நகரும் நீர் ஆரம் குறையக் குறைய வேகமாகச் சுழல்கிறது: அதனால்தான் மென்மையான சுழல் துளையருகே வேகமான நீர்ச்சுழியாகிறது. சூறாவளிகளும் இப்படியே வேகமெடுக்கின்றன.",
  "q1":"பலகையில்: {m} kg நிறை {r1} m ஆரத்திலிருந்து {r2} m க்கு வருகிறது. தொடக்கத்தில் வினாடிக்கு {f1} சுற்றுகள். உள்ளிழுத்த பின் எவ்வளவு வேகம்? (I = m·r²)",
  "q2":"கைகளை விரித்த வீரரின் I = {I1} kg·m², வினாடிக்கு {f} சுற்றுகள் சுழல்கிறார். கைகளை உள்ளிழுத்தால் I = {I2} kg·m². இப்போது வினாடிக்கு எத்தனை சுற்றுகள்?",
  "q3":"நீர்மூழ்கு வீரர் உடலின் ஒவ்வொரு பகுதியும் அச்சுக்கு {k} மடங்கு அருகில் வரும்படி சுருள்கிறார். சுழற்சி வீதம் எவ்வளவு மாறும்?",
  "s3":"I = m·r²: r ÷ {k} எனில் I ÷ {k2}","s3b":"L = I·ω மாறாது, எனவே ω × {k2}",
  "a3":"சுழற்சி × {k2}",
  "q4":"ஒரு சக்கரத்தின் I = {I} kg·m², ω = {w} ரேடியன்/s இல் சுழல்கிறது. அதன் கோண உந்தத்தைக் காண்க.",
  "c.out":"கைகள் விரிந்து","c.pull":"உள்ளிழுக்கிறது…","c.in":"உள்ளே: வேகச் சுழற்சி","c.ba":"வெளிர் = முன் · அடர் = பின்","c.same":"சமம்"
 },
 kn:{
  "sw.tps1":"ಸೆಕೆಂಡಿಗೆ {v} ಸುತ್ತು","sw.tps":"ಸೆಕೆಂಡಿಗೆ {v} ಸುತ್ತುಗಳು","sw.skaterIn":"ಒಬ್ಬ ಐಸ್ ಸ್ಕೇಟರ್ {t1} ವೇಗದಲ್ಲಿ ತಿರುಗುತ್ತಾಳೆ. ಅವಳ ದ್ರವ್ಯರಾಶಿಯ ಸುಮಾರು {m} ಮಧ್ಯದಿಂದ {r1} m ದೂರದಲ್ಲಿ ವೃತ್ತದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ನಂತರ ಅವಳು ಕೈಗಳನ್ನು ಒಳಗೆಳೆದು {r2} m ಮಾಡುತ್ತಾಳೆ.","sw.skaterOut":"ಒಬ್ಬ ಐಸ್ ಸ್ಕೇಟರ್ {t1} ವೇಗದಲ್ಲಿ ತಿರುಗುತ್ತಾಳೆ. ಅವಳ ದ್ರವ್ಯರಾಶಿಯ ಸುಮಾರು {m} ಮಧ್ಯದಿಂದ {r1} m ದೂರದಲ್ಲಿ ವೃತ್ತದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ನಂತರ ಅವಳು ಕೈಗಳನ್ನು ಚಾಚಿ {r2} m ಮಾಡುತ್ತಾಳೆ.","sw.diverIn":"ಒಬ್ಬ ಮುಳುಗುಗಾರ {t1} ವೇಗದಲ್ಲಿ ತಿರುಗುತ್ತಾ ಹಲಗೆಯನ್ನು ಬಿಡುತ್ತಾನೆ, ದೇಹದ {m} ಮಧ್ಯದಿಂದ {r1} m ದೂರದಲ್ಲಿ ಹರಡಿದೆ; ನಂತರ ಅವನು ಮುದುರಿ {r2} m ಮಾಡುತ್ತಾನೆ.","sw.diverOut":"ಒಬ್ಬ ಮುಳುಗುಗಾರ {t1} ವೇಗದಲ್ಲಿ ತಿರುಗುತ್ತಾ ಹಲಗೆಯನ್ನು ಬಿಡುತ್ತಾನೆ, ದೇಹದ {m} ಮಧ್ಯದಿಂದ {r1} m ದೂರದಲ್ಲಿ ಹರಡಿದೆ; ನಂತರ ಅವನು ಬಿಚ್ಚಿಕೊಂಡು {r2} m ಮಾಡುತ್ತಾನೆ.","sw.chairIn":"ನೀವು ಡಂಬೆಲ್ ಹಿಡಿದು {t1} ವೇಗದಲ್ಲಿ ತಿರುಗುವ ಕುರ್ಚಿಯ ಮೇಲೆ ಕುಳಿತಿದ್ದೀರಿ. ನಿಮ್ಮ {m} ಮಧ್ಯದಿಂದ {r1} m ದೂರದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ನಂತರ ನೀವು ತೂಕಗಳನ್ನು ಒಳಗೆಳೆದು {r2} m ಮಾಡುತ್ತೀರಿ.","sw.chairOut":"ನೀವು ಡಂಬೆಲ್ ಹಿಡಿದು {t1} ವೇಗದಲ್ಲಿ ತಿರುಗುವ ಕುರ್ಚಿಯ ಮೇಲೆ ಕುಳಿತಿದ್ದೀರಿ. ನಿಮ್ಮ {m} ಮಧ್ಯದಿಂದ {r1} m ದೂರದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ನಂತರ ನೀವು ತೂಕಗಳನ್ನು ಹೊರಗೆ ಚಾಚಿ {r2} m ಮಾಡುತ್ತೀರಿ.","sw.drainIn":"{m} ನೀರು ಸಿಂಕ್‌ನ ಚರಂಡಿಯಿಂದ {r1} m ದೂರದಲ್ಲಿ {t1} ವೇಗದಲ್ಲಿ ಸುಳಿಯುತ್ತದೆ, ನಂತರ ಒಳಗೆ ಸರಿದು {r2} m ದೂರಕ್ಕೆ ಬರುತ್ತದೆ.","sw.drainOut":"{m} ನೀರು ಸಿಂಕ್‌ನ ಚರಂಡಿಯಿಂದ {r1} m ದೂರದಲ್ಲಿ {t1} ವೇಗದಲ್ಲಿ ಸುಳಿಯುತ್ತದೆ, ನಂತರ ಹೊರಗೆ ಸರಿದು {r2} m ದೂರಕ್ಕೆ ಹೋಗುತ್ತದೆ.","sw.amt":"ತಿರುಗುವ ವಸ್ತುವನ್ನು ಏನೂ ತಿರುಚದಿರುವವರೆಗೆ ಅದು ತನ್ನ <b>ಕೋನೀಯ ಸಂವೇಗವನ್ನು</b> (\"ತಿರುಗುವಿಕೆಯ ಪ್ರಮಾಣ\" = ಅದರ ದ್ರವ್ಯರಾಶಿ ಎಷ್ಟು ಹರಡಿದೆ × ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ತಿರುಗುತ್ತದೆ) ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಆದ್ದರಿಂದ ದ್ರವ್ಯರಾಶಿ <b>ಒಳಗೆ</b> ಬಂದರೆ ತಿರುಗುವಿಕೆ <b>ವೇಗವಾಗುತ್ತದೆ</b>.","sw.spread":"\"ಹರಡಿಕೆ\" (ಜಡತ್ವದ ಭ್ರಾಮಕ) = ದ್ರವ್ಯರಾಶಿ × ತ್ರಿಜ್ಯ × ತ್ರಿಜ್ಯ: ಆರಂಭದಲ್ಲಿ {M} × {r1} × {r1} {e1} {I1}, ನಂತರ {M} × {r2} × {r2} {e2} {I2} (kg·m²).","sw.faster":"ಹರಡಿಕೆ {I1} ÷ {I2} {e3} {k} ಪಟ್ಟು ಕುಗ್ಗುತ್ತದೆ, ಆದ್ದರಿಂದ ತಿರುಗುವಿಕೆ {k} ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ: {f1} × {k} {e4} <b>{t2}</b>.","sw.slower":"ದ್ರವ್ಯರಾಶಿ <b>ಹೊರಗೆ</b> ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹರಡಿಕೆ ಹೆಚ್ಚಿ ತಿರುಗುವಿಕೆ ನಿಧಾನವಾಗುತ್ತದೆ: {f1} × {k} {e4} <b>{t2}</b>.","sw.same":"ತ್ರಿಜ್ಯ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ತಿರುಗುವಿಕೆ <b>{t2}</b> ಆಗಿಯೇ ಉಳಿಯುತ್ತದೆ.","sw.whatif":"ಅಷ್ಟು ದ್ರವ್ಯರಾಶಿ ಅಥವಾ ಕೈ ಉದ್ದ ಇರುವ ವ್ಯಕ್ತಿ ಕೇವಲ ಕಲ್ಪನೆ.","sw.tooFast":"ಸೆಕೆಂಡಿಗೆ {f2} ಸುತ್ತುಗಳು ಯಾವ ವ್ಯಕ್ತಿಯೂ ತಿರುಗಲಾಗದಷ್ಟು ವೇಗ: ಕೇವಲ ಕಲ್ಪನೆ.","sw.endskater":"ನಿಧಾನವಾಗಲು ಸ್ಕೇಟರ್‌ಗಳು ಮತ್ತೆ ಕೈಗಳನ್ನು ಚಾಚುತ್ತಾರೆ.","sw.enddiver":"ನೀರಿಗೆ ಇಳಿಯುವ ಮೊದಲು ನಿಧಾನವಾಗಲು ಮುಳುಗುಗಾರ ಬಿಚ್ಚಿಕೊಳ್ಳುತ್ತಾನೆ.","sw.endchair":"ಇದನ್ನು ಪ್ರಯತ್ನಿಸುವಾಗ ಒಬ್ಬ ಸಂಗಾತಿ ಕುರ್ಚಿಯನ್ನು ಗಟ್ಟಿಯಾಗಿ ಹಿಡಿದಿರಲಿ.","sw.enddrain":"ಅದಕ್ಕೇ ನಿಧಾನದ ಸುಳಿ ಚರಂಡಿಯ ರಂಧ್ರದ ಬಳಿ ವೇಗದ ಸುಳಿಯಾಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಳಗೆಳೆದ ನಂತರದ ತ್ರಿಜ್ಯ (r₂) ಅನ್ನು r₁ ನ ಅರ್ಧ ಮಾಡಿ, ತಿರುಗುವಿಕೆ 4 ಪಟ್ಟು ವೇಗವಾಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಕೋನೀಯ ಆವೇಗ: ಸ್ವಲ್ಪ ಸಮಯ ವರ್ತಿಸುವ ಬಲಭ್ರಾಮಕ ಕೋನೀಯ ಸಂವೇಗವನ್ನು ಬದಲಿಸುತ್ತದೆ, τ × Δt = ΔL (F Δt = Δp ನ ಭ್ರಮಣ ರೂಪ). 2 s ನಲ್ಲಿ L = {L} kg·m²/s ತಲುಪಲು ಸರಾಸರಿ ಬಲಭ್ರಾಮಕ {t2} N·m ಬೇಕು. ಬಾಹ್ಯ ಬಲಭ್ರಾಮಕ ಇಲ್ಲದಿದ್ದರೆ ΔL = 0: ಅದೇ ಸಂರಕ್ಷಣೆ.","q5":"I = {I} kg·m² ಇರುವ ವಿರಾಮದಲ್ಲಿರುವ ಚಕ್ರದ ಮೇಲೆ {tau} N·m ಬಲಭ್ರಾಮಕ {t} s ವರ್ತಿಸುತ್ತದೆ. ಕೋನೀಯ ಆವೇಗ ಮತ್ತು ಅಂತಿಮ ಕೋನೀಯ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.","s5a":"ಕೋನೀಯ ಆವೇಗ = ಕೋನೀಯ ಸಂವೇಗದ ಬದಲಾವಣೆ: τ Δt = ΔL = Iω − 0",
  "name":"ಕೋನೀಯ ಸಂವೇಗದ ಸಂರಕ್ಷಣೆ",
  "fsub":"ಹೊರಗಿನ ಬಲಭ್ರಾಮಕ ಇಲ್ಲದಿದ್ದರೆ L = I·ω ಬದಲಾಗುವುದಿಲ್ಲ: ದ್ರವ್ಯರಾಶಿಯನ್ನು ಅಕ್ಷದ ಹತ್ತಿರ ತಂದರೆ (I = m·r² ಕಡಿಮೆಯಾದರೆ) ತಿರುಗುವಿಕೆ ω ವೇಗವಾಗುತ್ತದೆ",
  "idea":"ತಿರುಗುವ ವಸ್ತುವನ್ನು ಹೊರಗಿನಿಂದ ಏನೂ ತಿರುಚದಿರುವವರೆಗೆ ಅದು ತನ್ನ ಕೋನೀಯ ಸಂವೇಗವನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. ದ್ರವ್ಯರಾಶಿಯನ್ನು ಅಕ್ಷದ ಹತ್ತಿರ ತಂದರೆ ಜಡತ್ವದ ಭ್ರಾಮಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ I × ω ಸಮವಾಗಿರಲು ತಿರುಗುವಿಕೆ ವೇಗವಾಗಬೇಕು.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.r1":"ಆರಂಭದ ತ್ರಿಜ್ಯ r₁","p.r2":"ಒಳಗೆ ಎಳೆದ ನಂತರ ತ್ರಿಜ್ಯ r₂","p.f1":"ಆರಂಭದ ತಿರುಗುವಿಕೆ f₁ (ಸೆಕೆಂಡಿಗೆ ಸುತ್ತುಗಳು)",
  "ex.skater":"⛸️ ಸ್ಕೇಟರ್ ಕೈಗಳನ್ನು ಒಳಗೆಳೆಯುತ್ತಾಳೆ","ex.diver":"🤿 ಮುಳುಗುಗಾರ ಗಾಳಿಯಲ್ಲಿ ಮುದುರುತ್ತಾನೆ","ex.chair":"🪑 ಡಂಬೆಲ್‌ಗಳೊಂದಿಗೆ ತಿರುಗುವ ಕುರ್ಚಿ","ex.drain":"🌀 ಸಿಂಕ್ ಚರಂಡಿಯಲ್ಲಿ ತಿರುಗುವ ನೀರು",
  "v.I1":"I₁ = m·r₁² (ಆರಂಭ)","v.I2":"I₂ = m·r₂² (ಒಳಗೆ)","v.f1":"ಆರಂಭದ ತಿರುಗುವಿಕೆ","v.f2":"ಒಳಗೆಳೆದ ನಂತರ ತಿರುಗುವಿಕೆ","v.L":"ಕೋನೀಯ ಸಂವೇಗ L = I·ω (ಬದಲಾಗದು)","v.E":"ತಿರುಗುವ ಶಕ್ತಿಯ ಏರಿಕೆ",
  "u.w":"ರೇಡಿಯನ್/s",
  "t1":"I {I1} ರಿಂದ {I2} kg·m² ಗೆ ಇಳಿಯುತ್ತದೆ, ಅಂದರೆ ÷ {k}. ಆದ್ದರಿಂದ ತಿರುಗುವಿಕೆ × {k} ಏರುತ್ತದೆ: ಸೆಕೆಂಡಿಗೆ {f1} ರಿಂದ {f2} ಸುತ್ತುಗಳು.",
  "t2":"ಹೊರಗಿನ ಬಲಭ್ರಾಮಕ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಮೊದಲು ಮತ್ತು ನಂತರ L = I·ω = {L} kg·m²/s. ತಿರುಗುವ ಶಕ್ತಿ × {k} ಏರುತ್ತದೆ: ದ್ರವ್ಯರಾಶಿಯನ್ನು ಒಳಗೆಳೆಯಲು ಮಾಡಿದ ಕೆಲಸ ತಿರುಗುವ ಶಕ್ತಿಯಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ತ್ರಿಜ್ಯ ಅರ್ಧವಾದರೆ? I = m·r² ಕಾಲು ಭಾಗವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ತಿರುಗುವಿಕೆ 4 ಪಟ್ಟು ವೇಗ: ಸೆಕೆಂಡಿಗೆ {f} ಸುತ್ತುಗಳು.",
  "t4.skater":"ಸ್ಕೇಟರ್‌ಗಳು ಕೈ ಚಾಚಿ ತಿರುಗಲು ಆರಂಭಿಸಿ, ವೇಗ ಹೆಚ್ಚಿಸಲು ಕೈಗಳನ್ನು ಒಳಗೆಳೆಯುತ್ತಾರೆ; ನಿಲ್ಲಲು ಮತ್ತೆ ಕೈ ಚಾಚುತ್ತಾರೆ.",
  "t4.diver":"ಮುಳುಗುಗಾರರು ನಿಧಾನವಾಗಿ ತಿರುಗುತ್ತಾ ಹಲಗೆ ಬಿಡುತ್ತಾರೆ, ಪಲ್ಟಿಗಳಿಗಾಗಿ ಮುದುರಿಕೊಂಡು ಸೆಕೆಂಡಿಗೆ {f2} ಸುತ್ತು ತಿರುಗುತ್ತಾರೆ, ನೀರಿಗಿಳಿಯುವ ಮೊದಲು ಚಾಚಿಕೊಂಡು ನಿಧಾನವಾಗುತ್ತಾರೆ.",
  "t4.chair":"ತರಗತಿಯಲ್ಲಿ ಎಚ್ಚರಿಕೆಯಿಂದ ಪ್ರಯತ್ನಿಸಿ: ತಿರುಗುವ ಸ್ಟೂಲ್ ಮೇಲೆ ಕುಳಿತು ಎರಡು ಪುಸ್ತಕಗಳನ್ನು ಕೈ ಚಾಚಿ ಹಿಡಿದು, ನಂತರ ಎದೆಗೆ ಹತ್ತಿರ ತನ್ನಿ. ಒಬ್ಬ ಗೆಳೆಯ ಸ್ಟೂಲ್ ಹಿಡಿದಿರಲಿ.",
  "t4.drain":"ಚರಂಡಿಯ ಕಡೆಗೆ ನಿಧಾನವಾಗಿ ಸಾಗುವ ನೀರು ತ್ರಿಜ್ಯ ಕಡಿಮೆಯಾದಂತೆ ವೇಗವಾಗಿ ತಿರುಗುತ್ತದೆ: ಅದಕ್ಕೇ ಮೆಲುವಾದ ತಿರುಗು ರಂಧ್ರದ ಬಳಿ ವೇಗದ ಸುಳಿಯಾಗುತ್ತದೆ. ಸುಂಟರಗಾಳಿಗಳೂ ಹೀಗೆಯೇ ವೇಗ ಪಡೆಯುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ದ್ರವ್ಯರಾಶಿ {r1} m ತ್ರಿಜ್ಯದಿಂದ {r2} m ಗೆ ಬರುತ್ತದೆ. ಆರಂಭದಲ್ಲಿ ಸೆಕೆಂಡಿಗೆ {f1} ಸುತ್ತುಗಳು. ಒಳಗೆಳೆದ ನಂತರ ಎಷ್ಟು ವೇಗ? (I = m·r²)",
  "q2":"ಕೈ ಚಾಚಿದ ಸ್ಕೇಟರ್‌ನ I = {I1} kg·m², ಸೆಕೆಂಡಿಗೆ {f} ಸುತ್ತು ತಿರುಗುತ್ತಾಳೆ. ಕೈ ಒಳಗೆ ತಂದಾಗ I = {I2} kg·m². ಈಗ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಸುತ್ತುಗಳು?",
  "q3":"ಮುಳುಗುಗಾರ ದೇಹದ ಪ್ರತಿ ಭಾಗವೂ ಅಕ್ಷಕ್ಕೆ {k} ಪಟ್ಟು ಹತ್ತಿರ ಬರುವಂತೆ ಮುದುರುತ್ತಾನೆ. ತಿರುಗುವ ದರ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ?",
  "s3":"I = m·r²: r ÷ {k} ಆದರೆ I ÷ {k2}","s3b":"L = I·ω ಬದಲಾಗದು, ಆದ್ದರಿಂದ ω × {k2}",
  "a3":"ತಿರುಗುವಿಕೆ × {k2}",
  "q4":"ಒಂದು ಚಕ್ರದ I = {I} kg·m², ω = {w} ರೇಡಿಯನ್/s ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ. ಅದರ ಕೋನೀಯ ಸಂವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.out":"ಕೈ ಚಾಚಿ","c.pull":"ಒಳಗೆಳೆಯುತ್ತಾ…","c.in":"ಒಳಗೆ: ವೇಗದ ತಿರುಗುವಿಕೆ","c.ba":"ತಿಳಿ = ಮೊದಲು · ಗಾಢ = ನಂತರ","c.same":"ಸಮ"
 }
},
// ab = words that win this topic over Momentum ("momentum") and Circular Motion ("rpm")
kw:{
  en:{law:["angular momentum","conservation of angular","i₁ω₁","i1ω1","iω = constant","spin faster","spins faster"],
    ex:{skater:["skater","skating","ballerina","arms in"],diver:["diver","diving","tuck","somersault"],chair:["spinning chair","swivel chair","dumbbell","spinning stool","rotating stool"],drain:["drain","plughole","whirlpool","sink"]},
    param:{m:["mass"],r1:["radius"],f1:["spin"]},
    ab:["angular momentum","conservation of angular","i₁ω₁","i1ω1","pulls her arms","pulls his arms","pulls in her arms","pulls in his arms","arms in","tucks","somersault","swivel chair","spinning stool","whirlpool","plughole","swirling","swirls","sink drain"]},
  es:{law:["momento angular","cantidad de movimiento angular","conservación del momento angular","gira más rápido"],
    ex:{skater:["patinador","patinadora","bailarina"],diver:["clavadista","saltador","se encoge","salto mortal"],chair:["silla giratoria","taburete giratorio","mancuerna"],drain:["desagüe","remolino","fregadero","lavabo"]},
    param:{m:["masa"],r1:["radio"],f1:["giro"]},
    ab:["momento angular","recoge los brazos","se encoge","salto mortal","silla giratoria","taburete giratorio","remolino","desagüe"]},
  hi:{law:["कोणीय संवेग","कोणीय संवेग संरक्षण","तेज़ घूम"],
    ex:{skater:["स्केटर","स्केटिंग","बैले"],diver:["गोताखोर","डाइवर","कलाबाज़ी","सिमट"],chair:["घूमने वाली कुर्सी","घूमती कुर्सी","डंबल","घूमने वाला स्टूल"],drain:["नाली","भँवर","भंवर","सिंक"]},
    param:{m:["द्रव्यमान"],r1:["त्रिज्या"],f1:["घूर्णन"]},
    ab:["कोणीय संवेग","बाँहें अंदर","गोताखोर","घूमने वाली कुर्सी","घूमती कुर्सी","भँवर","भंवर"]},
  te:{law:["కోణీయ ద్రవ్యవేగ","కోణీయ ద్రవ్యవేగ నిత్యత్వ","వేగంగా తిరుగు"],
    ex:{skater:["స్కేటర్","స్కేటింగ్"],diver:["డైవర్","ముడుచుకు","పల్టీ"],chair:["తిరిగే కుర్చీ","డంబెల్","తిరిగే స్టూల్"],drain:["సుడిగుండ","కాలువ","సింక్"]},
    param:{m:["ద్రవ్యరాశి"],r1:["వ్యాసార్థం"],f1:["భ్రమణం"]},
    ab:["కోణీయ ద్రవ్యవేగ","చేతులు లోపలికి","ముడుచుకు","తిరిగే కుర్చీ","సుడిగుండ"]},
  ta:{law:["கோண உந்த","கோண உந்தம்","கோண உந்த மாறா"],
    ex:{skater:["பனிச்சறுக்கு","ஸ்கேட்டர்"],diver:["நீர்மூழ்கு","டைவர்","சுருள்","குட்டிக்கரண"],chair:["சுழலும் நாற்காலி","சுழல் நாற்காலி","எடைகள்","சுழலும் முக்காலி"],drain:["வடிகால்","நீர்ச்சுழி","தொட்டி"]},
    param:{m:["நிறை"],r1:["ஆரம்"],f1:["சுழற்சி"]},
    ab:["கோண உந்த","கைகளை உள்ளிழு","குட்டிக்கரண","சுழலும் நாற்காலி","நீர்ச்சுழி"]},
  kn:{law:["ಕೋನೀಯ ಸಂವೇಗ","ಕೋನೀಯ ಸಂವೇಗದ ಸಂರಕ್ಷಣೆ"],
    ex:{skater:["ಸ್ಕೇಟರ್","ಸ್ಕೇಟಿಂಗ್"],diver:["ಮುಳುಗುಗಾರ","ಡೈವರ್","ಮುದುರು","ಪಲ್ಟಿ"],chair:["ತಿರುಗುವ ಕುರ್ಚಿ","ಡಂಬೆಲ್","ತಿರುಗುವ ಸ್ಟೂಲ್"],drain:["ಚರಂಡಿ","ಸುಳಿ","ಸಿಂಕ್"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],r1:["ತ್ರಿಜ್ಯ"],f1:["ತಿರುಗುವಿಕೆ"]},
    ab:["ಕೋನೀಯ ಸಂವೇಗ","ಕೈಗಳನ್ನು ಒಳಗೆ","ಮುದುರು","ತಿರುಗುವ ಕುರ್ಚಿ","ಸುಳಿ"]}
}
});
})(window.TB);
