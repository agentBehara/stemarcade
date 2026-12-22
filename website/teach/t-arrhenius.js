// Arrhenius Equation & Activation Energy — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='arrhenius', tx=TB.tr(ID);
// k = A·e^(−Ea/RT); ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂); e^(−Ea/RT) = fraction of collisions with energy ≥ Ea
const J='⁠', jf=s=>String(s).replace(/\bmol\b/g,'m'+J+'ol');   // word joiner: a unit, not an English word
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=jf(L[k]); })); return o; };
const KJ=jf('kJ/mol'), R=8.314, num=(v,d)=>isFinite(+v)?+v:d;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x,a<1?3:a<100?2:0);
  let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(m)>=9.995){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]||'').join(''); };
function calc(p){ const Ea=clamp(num(p.Ea,50),10,200), T1=clamp(num(p.T1,25),-20,600), T2=clamp(num(p.T2,35),-20,600), K1=T1+273.15, K2=T2+273.15;
  const ln=Ea*1000/R*(1/K1-1/K2), f=Math.exp(ln), b1=Math.exp(-Ea*1000/(R*K1)), b2=Math.exp(-Ea*1000/(R*K2));
  return {Ea,T1,T2,K1,K2,ln,f,b1,b2,tf:1/f}; }
TB.topic({
id:ID, subj:'chem', ord:72, short:"k = A e^(−Ea/RT)",
hint:[],
route:[{re:'arrhenius|activation energy|energ[ií]a de activaci|\\bea\\s*=|pre-?exponential|frequency factor|factor (de frecuencia|preexponencial)|energy barrier|barrera de energ|k\\s*=\\s*a\\s*e|\\d\\s*kj\\s*/\\s*mol', kw:'ar', s:30}],   // beats Rate Laws ("rate constant"), Rate of Reaction (fridge, catalytic converter) and Exothermic/Endothermic
formula:'k = A·e^(−Ea/RT) · log(k₂ ÷ k₁) = Ea ÷ (2.303 R) × (1/T₁ − 1/T₂)',
params:{ Ea:{l:'p.Ea',u:KJ,min:10,max:200,step:1}, T1:{l:'p.T1',u:'°C',min:-20,max:600,step:1}, T2:{l:'p.T2',u:'°C',min:-20,max:600,step:1} },
examples:[
  {id:'summer',set:{Ea:50,T1:20,T2:35}},
  {id:'fridge',set:{Ea:60,T1:4,T2:30}},
  {id:'converter',set:{Ea:100,T1:200,T2:400}},
  {id:'altitude',set:{Ea:70,T1:100,T2:86}}
],
calc,
vals(p,r,ex){ return [['Ea',fmt(r.Ea,0)+' '+KJ],['T₁',fmt(r.T1,0)+' °C = '+fmt(r.K1,1)+' K'],['T₂',fmt(r.T2,0)+' °C = '+fmt(r.K2,1)+' K'],
  ['k₂ ÷ k₁',sci(r.f)],[tx('v.time'),sci(r.tf)+' ×'],[tx('v.b1'),sci(r.b1)],[tx('v.b2'),sci(r.b2)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), big=x=>x<1000?fmt(x,x<10?1:0):x<1e6?fmt(Math.round(x/Math.pow(10,Math.floor(Math.log10(x))-1))*Math.pow(10,Math.floor(Math.log10(x))-1)):x<1e9?S('bigM',{x:fmt(x/1e6,1)}):x<1e12?S('bigB',{x:fmt(x/1e9,1)}):x<1e15?S('bigT',{x:fmt(x/1e12,1)}):S('bigZ',{s:sci(x),z:Math.floor(Math.log10(x))}), T=v=>(v<0?'−':'')+fmt(Math.abs(v),0)+' °C';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}. The unit goes in as {u}: the i18n filter would change "mol".
  const v={Ea:fmt(r.Ea,0),u:'kJ/mol',T1:T(r.T1),T2:T(r.T2)};
  out.push((['summer','fridge','converter','altitude'].includes(ex.id)?S(ex.id):'')+' '+S('board',v));
  out.push(S('barrier'));
  const same=Math.abs(r.f-1)<0.005;
  out.push(same?S('same'):r.f>1?S('warm',Object.assign({x:big(r.f)},v)):S('cool',Object.assign({x:big(r.tf)},v)));
  if(!same){ if(ex.id==='fridge') out.push(S('fridge2',{x:big(Math.max(r.f,r.tf))}));
    else if(ex.id==='altitude') out.push(r.f<1?S('alt2',{x:big(r.tf)}):S('alt3'));
    else if(ex.id==='converter') out.push(S('conv2'));
    else if(ex.id==='summer') out.push(S('summer2')); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const d=Math.abs(r.f-1)<0.005?'0':r.f>1?'1':'-1';
  return [tx('t1',{Ea:fmt(r.Ea,0),T1:fmt(r.T1,0),T2:fmt(r.T2,0),f:sci(r.f)}),tx('t2.'+d,{b1:sci(r.b1),b2:sci(r.b2),t:sci(r.tf)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill(); c.textBaseline='middle';
  // 1) the energy barrier: reactants climb a hill of height Ea; more of them get over at the hotter temperature
  label(c,tx('c.'+ex.id),236,36,THEME.ink,15);
  const bx0=50, bx1=430, base=300, hh=clamp(40+r.Ea*1.0,50,230), prod=base+40, peak=base-hh;
  const hill=x=>{ const u=clamp((x-bx0)/(bx1-bx0),0,1), sm=u*u*(3-2*u); return base+(prod-base)*sm-hh*Math.exp(-Math.pow((u-0.5)/0.14,2)); };
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); for(let x=bx0;x<=bx1;x+=4){ const y=hill(x); if(x===bx0) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke();
  const px=bx0+(bx1-bx0)*0.5, py=hill(px); let top=py; for(let x=bx0;x<=bx1;x+=4) top=Math.min(top,hill(x));
  c.setLineDash([4,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(bx0,base); c.lineTo(bx1-60,base); c.moveTo(bx0+20,top); c.lineTo(bx1-60,top); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(bx0+40,base); c.lineTo(bx0+40,top); c.stroke();
  label(c,'Ea = '+fmt(r.Ea,0)+' '+KJ,bx0+44,(base+top)/2,THEME.gold,13,'left');
  label(c,tx('c.re'),bx0+50,base+24,THEME.muted,11); label(c,tx('c.pr'),bx1-60,prod-22,THEME.muted,11);
  const n2=Math.round(clamp(2*Math.pow(r.f,0.35),0,6));
  [[2,THEME.vel,0],[n2,THEME.force,1]].forEach(([succ,col,j])=>{ const sp=0.3+0.12*j;
    for(let k=0;k<6;k++){ const ph=(t*sp+k/6+j*0.08)%1, over=k<succ;
      let x=over?bx0+16+ph*(bx1-bx0-32):bx0+16+Math.sin(ph*Math.PI)*(px-bx0-40)*(0.35+0.09*k);
      x=Math.min(x,bx1-14); const y=hill(x)-8-j*3; c.fillStyle=col; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); } });
  label(c,'● T₁ = '+fmt(r.T1,0)+' °C',120,368,THEME.vel,12); label(c,'● T₂ = '+fmt(r.T2,0)+' °C',340,368,THEME.force,12);
  // 2) Arrhenius plot: ln k against 1/T is a straight line of slope −Ea/R
  label(c,tx('c.plot'),707,36,THEME.ink,15);
  const X0=540, X1=920, Y0=330, Y1=80, xa=1.1, xb=4.0, ymin=-r.Ea*1000/(R*1000/xb), gx=v=>X0+(X1-X0)*(v-xa)/(xb-xa), gy=v=>Y1+(Y0-Y1)*v/ymin;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,Y1-10); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [1.5,2,2.5,3,3.5].forEach(v=>c.fillText(String(v),gx(v),Y0+14));
  label(c,'1000 ÷ T (K⁻¹) →',X1-6,Y0-14,THEME.muted,11,'right'); c.textAlign='left'; c.fillText('ln (k ÷ A)',X0+6,Y1-12);
  c.textAlign='right'; c.fillText('0',X0-4,Y1); c.fillText(fmt(ymin,0),X0-4,Y0);
  const xe=xa+(xb-xa)*g; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(gx(xa),gy(-r.Ea*xa/R)); c.lineTo(gx(xe),gy(-r.Ea*xe/R)); c.stroke();
  [[r.K1,THEME.vel,'T₁'],[r.K2,THEME.force,'T₂']].forEach(([K,col,n],i)=>{ const v=1000/K, x=gx(v), y=gy(-r.Ea*v/R); c.fillStyle=col; c.beginPath(); c.arc(x,y,6+(i?1.5*Math.sin(t*4):0),0,7); c.fill();
    label(c,n,clamp(x+(i?-16:16),X0+12,X1-12),y+(i?-18:18),col,12); });
  label(c,tx('c.slope',{s:fmt(r.Ea*1000/R,0)}),730,360,THEME.muted,12);
  // 3) cards
  const cards=[['Ea',fmt(r.Ea,0)+' '+KJ],['T₁ → T₂',fmt(r.T1,0)+' → '+fmt(r.T2,0)+' °C'],['k₂ ÷ k₁','× '+sci(r.f)],[tx('v.b2'),sci(r.b2)]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{Ea:fmt(r.Ea,0),T1:fmt(r.T1,0),T2:fmt(r.T2,0)}),
    steps:[`T₁ = ${fmt(r.K1,2)} K, T₂ = ${fmt(r.K2,2)} K`,`ln(k₂ ÷ k₁) = (Ea ÷ R)(1/T₁ − 1/T₂) = (${fmt(r.Ea*1000,0)} ÷ 8.314) × (${fmt(1/r.K1,6)} − ${fmt(1/r.K2,6)}) = ${fmt(r.ln,3)}`,`k₂ ÷ k₁ = e^${fmt(r.ln,3)} = ${sci(r.f)}`],
    ans:'k₂ ÷ k₁ ≈ '+sci(r.f)};
  const [a2,b2,f2]=pick([[298,308,2],[300,310,2],[293,303,3],[300,320,4],[310,330,3],[290,300,2]]), E2=R*Math.log(f2)/(1/a2-1/b2)/1000;
  const q2={q:tx('q2',{a:a2,b:b2,f:f2}),steps:[`Ea = R·ln(k₂ ÷ k₁) ÷ (1/T₁ − 1/T₂)`,`Ea = 8.314 × ln ${f2} ÷ (1/${a2} − 1/${b2}) = 8.314 × ${fmt(Math.log(f2),3)} ÷ ${fmt(1/a2-1/b2,7)} = ${fmt(E2,1)} ${KJ}`],ans:'Ea ≈ '+fmt(E2,1)+' '+KJ};
  const dE=pick([10,20,25,30,40]), T3=pick([298,300,310,500]), f3=Math.exp(dE*1000/(R*T3));
  const q3={q:tx('q3',{d:dE,T:T3}),steps:[tx('s3a'),`k′ ÷ k = e^(ΔEa ÷ RT) = e^(${dE*1000} ÷ (8.314 × ${T3})) = e^${fmt(dE*1000/(R*T3),2)} = ${sci(f3)}`],ans:'× '+sci(f3)};
  const k4=pick([0.002,0.01,0.05,0.2]), E4=pick([40,50,60,80]), T4=pick([310,320,330]), f4=Math.exp(E4*1000/R*(1/300-1/T4));
  const q4={q:tx('q4',{k:k4,E:E4,T:T4}),steps:[`ln(k₂ ÷ k₁) = (${E4*1000} ÷ 8.314) × (1/300 − 1/${T4}) = ${fmt(Math.log(f4),3)}`,`k₂ = ${k4} × e^${fmt(Math.log(f4),3)} = ${k4} × ${fmt(f4,2)} = ${sci(k4*f4)} s⁻¹`],ans:'k₂ ≈ '+sci(k4*f4)+' s⁻¹'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=x.raw, used=[];
  const ea=raw.match(/(\d+(?:\.\d+)?)\s*kj/i); if(ea){ setP('Ea',+ea[1],'Ea = '+ea[1]+' '+KJ); used.push(+ea[1]); }
  const temps=[]; const re=/(-?\d+(?:\.\d+)?)\s*(°\s*c|℃|k\b(?!j))/gi; let m;
  while((m=re.exec(raw))){ const v=+m[1], K=/^k/i.test(m[2]); temps.push(K?v-273.15:v); used.push(v); }
  if(temps.length>=2){ setP('T1',Math.round(temps[0]),'T₁ = '+fmt(temps[0],0)+' °C'); setP('T2',Math.round(temps[1]),'T₂ = '+fmt(temps[1],0)+' °C'); }
  else if(temps.length===1){ const k=x.ex&&x.ex.id==='fridge'?'T1':'T2'; setP(k,Math.round(temps[0]),(k==='T1'?'T₁':'T₂')+' = '+fmt(temps[0],0)+' °C'); }
  else if(x.ex&&x.ex.id==='altitude'){ const h=nums.find(n=>n.kind==='length'); if(h){ const hm=h.v*h.f*(/^\s*km/i.test(raw.slice(h.at).replace(/^-?\d+(?:\.\d+)?/,''))?1000:1), bp=clamp(100-hm/300,60,100);
      setP('T2',Math.round(bp),tx('u.alt',{h:fmt(hm,0),T:fmt(Math.round(bp),0)})); h.kind='used'; } }
  nums.forEach(n=>{ if((!n.kind||n.kind==='angle')&&used.includes(n.v)) n.kind='used'; }); },
tests:[
  ["en","food spoils faster in summer: activation energy 50 kJ/mol, 20 °C to 35 °C","summer",{"Ea":50,"T1":20,"T2":35}],
  ["en","Arrhenius: milk kept in a fridge at 4 °C, Ea 60 kJ","fridge",{"Ea":60,"T1":4,"T2":30}],
  ["en","catalytic converter activation energy 90 kJ/mol, warming from 150 °C to 350 °C","converter",{"Ea":90,"T1":150,"T2":350}],
  ["en","cooking dal at high altitude with activation energy 70 kJ/mol, 4500 m up a mountain","altitude",{"Ea":70,"T1":100,"T2":85}],
  ["en","Arrhenius equation: rate constant from 300 K to 310 K","altitude",{"Ea":70,"T1":27,"T2":37}],
  ["es","energía de activación de 40 kJ/mol: la comida se estropea en verano a 38 °C","summer",{"Ea":40,"T1":20,"T2":38}],
  ["es","ecuación de Arrhenius en el convertidor catalítico, 400 °C","converter",{"Ea":100,"T1":200,"T2":400}],
  ["hi","सक्रियण ऊर्जा 60 kJ: फ्रिज में दूध 5 °C","fridge",{"Ea":60,"T1":5,"T2":30}],
  ["hi","आरेनियस समीकरण: गर्मी में खाना जल्दी खराब, 40 °C","summer",{"Ea":50,"T1":20,"T2":40}],
  ["te","ఆరీనియస్: ఎత్తైన కొండపై వంట, నీరు 88 °C వద్ద మరుగుతుంది","altitude",{"Ea":70,"T1":100,"T2":88}],
  ["te","ఉత్తేజన శక్తి 80 kJ: ఉత్ప్రేరక పరివర్తకం","converter",{"Ea":80,"T1":200,"T2":400}],
  ["ta","கிளர்வு ஆற்றல் 55 kJ: கோடையில் உணவு கெடுதல், 20 °C முதல் 40 °C","summer",{"Ea":55,"T1":20,"T2":40}],
  ["ta","அர்ஹீனியஸ்: குளிர்சாதனப் பெட்டியில் பால் 3 °C","fridge",{"Ea":60,"T1":3,"T2":30}],
  ["kn","ಆರ್ಹೀನಿಯಸ್: ಎತ್ತರದ ಬೆಟ್ಟದಲ್ಲಿ ಅಡುಗೆ, 90 °C","altitude",{"Ea":70,"T1":100,"T2":90}],
  ["kn","ಸಕ್ರಿಯಣ ಶಕ್ತಿ 100 kJ: ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ, 250 °C ರಿಂದ 450 °C","converter",{"Ea":100,"T1":250,"T2":450}]
],
i18n:fixJ({
 en:{
  "sw.bigM":"{x} million","sw.bigB":"{x} billion","sw.bigT":"{x} trillion","sw.bigZ":"{s} (a number with {z} zeros)","sw.summer":"Fruit spoils faster on a hot summer day.","sw.fridge":"A fridge keeps milk fresh for longer.","sw.converter":"A car's catalytic converter cleans exhaust gas only once it is hot.","sw.altitude":"High on a mountain, water boils below 100 °C, so food cooks slowly.","sw.board":"Board: an energy barrier of {Ea} {u} (kilojoules per mole: the energy needed to react), comparing {T1} with {T2}.","sw.barrier":"Molecules react only if they crash hard enough to get over the <b>barrier</b> (the activation energy). Warmer molecules move faster, so <b>many more</b> get over: a little warming speeds a reaction up a lot.","sw.same":"Both temperatures are the same, so the speed does not change.","sw.warm":"Warming from {T1} to {T2} makes the reaction about <b>{x} times faster</b>.","sw.cool":"Cooling from {T1} to {T2} makes the reaction about <b>{x} times slower</b>.","sw.fridge2":"So things kept at the colder temperature last about {x} times longer.","sw.alt2":"So cooking takes about {x} times as long; a pressure cooker raises the boiling point again.","sw.alt3":"Here the second temperature is hotter, so cooking would be faster.","sw.conv2":"That is why most car pollution comes out in the first minutes, before the converter is hot.","sw.summer2":"That is why fruit is kept cool and in the shade.","sw.try":"A higher barrier makes a reaction <b>more sensitive</b> to temperature: try raising Ea and watch the speed-up grow.",
  "name":"Arrhenius Equation & Activation Energy",
  "fsub":"the rate constant grows exponentially with temperature: k = A·e^(−Ea/RT); a larger activation energy Ea makes a reaction more sensitive to temperature",
  "idea":"Molecules react only if they collide with at least the activation energy Ea, the height of the energy barrier. The fraction of collisions that have this much energy is e^(−Ea/RT), and it rises steeply with temperature. So k = A·e^(−Ea/RT): a plot of ln k against 1/T is a straight line of slope −Ea/R. For many reactions near room temperature, a 10 °C rise roughly doubles the rate. A catalyst gives a lower barrier.",
  "p.Ea":"activation energy Ea","p.T1":"temperature T₁","p.T2":"temperature T₂",
  "ex.summer":"🍌 Food spoils faster in summer","ex.fridge":"🧊 Fridge slows decay","ex.converter":"🚗 Catalytic converter","ex.altitude":"⛰️ Cooking at high altitude",
  "v.time":"time needed (× at T₁)","v.b1":"share with E ≥ Ea at T₁","v.b2":"share with E ≥ Ea at T₂",
  "t1":"With Ea = {Ea} kJ/mol, going from {T1} °C to {T2} °C multiplies the rate constant by {f}.",
  "t2.1":"Why: the share of collisions with enough energy grows from {b1} to {b2}. Hotter molecules move faster and hit harder, and many more get over the barrier, so the same change needs only {t} × the old time.",
  "t2.0":"Both temperatures are the same, so the share of collisions with enough energy ({b1}) and the rate do not change.",
  "t2.-1":"Why: at the cooler temperature the share of collisions with enough energy drops from {b1} to {b2}. Far fewer molecules get over the barrier, so the same change takes {t} times as long.",
  "t3":"Ask: why does a small temperature change matter so much more for a reaction with a high Ea? (Ea sits in the exponent: the bigger it is, the more the share e^(−Ea/RT) changes with T.)",
  "t4.summer":"Spoiling is chemistry and microbe growth, both with activation barriers. A fruit that keeps for a week in winter may last only two or three days in a hot summer. That is why markets keep fruit in shade.",
  "t4.fridge":"A fridge at about 4 °C slows the reactions of decay several times over, so milk keeps for days instead of hours. A freezer at −18 °C slows them much more, but cooling does not kill microbes.",
  "t4.converter":"A catalytic converter gives the exhaust gases an easier path with a lower Ea. It works only once it is hot, a few hundred °C, which is why most car pollution comes from the first minutes of a cold start.",
  "t4.altitude":"High up a mountain, the air pressure is lower and water boils below 100 °C, about 1 °C less for every 300 m. Cooking reactions slow down, so dal and rice take longer; a pressure cooker raises the boiling point again.",
  "c.summer":"spoiling reactions","c.fridge":"decay in a fridge","c.converter":"exhaust over the catalyst","c.altitude":"cooking in boiling water",
  "c.re":"reactants","c.pr":"products","c.plot":"Arrhenius plot","c.slope":"slope = −Ea ÷ R = −{s} K",
  "u.alt":"altitude {h} m → water boils near {T} °C",
  "q1":"On the board: Ea = {Ea} kJ/mol. By what factor does the rate constant change from {T1} °C to {T2} °C?",
  "q2":"A rate constant becomes {f} times larger when the temperature rises from {a} K to {b} K. Find the activation energy.",
  "q3":"A catalyst lowers the activation energy by {d} kJ/mol at {T} K. By what factor does the rate rise (same A)?",
  "s3a":"A is unchanged, so k′ ÷ k = e^(−(Ea − ΔEa)/RT) ÷ e^(−Ea/RT) = e^(ΔEa ÷ RT)",
  "q4":"A reaction has k = {k} s⁻¹ at 300 K and Ea = {E} kJ/mol. Find k at {T} K."
 },
 es:{
  "sw.bigM":"{x} millones","sw.bigB":"{x} mil millones","sw.bigT":"{x} billones","sw.bigZ":"{s} (un número con {z} ceros)","sw.summer":"La fruta se estropea antes en un día caluroso de verano.","sw.fridge":"El refrigerador mantiene la leche fresca más tiempo.","sw.converter":"El catalizador del coche solo limpia los gases de escape cuando está caliente.","sw.altitude":"En lo alto de una montaña el agua hierve por debajo de 100 °C, así que la comida se cuece despacio.","sw.board":"En la pizarra: una barrera de energía de {Ea} {u} (kilojulios por mol: la energía necesaria para reaccionar), comparando {T1} con {T2}.","sw.barrier":"Las moléculas solo reaccionan si chocan con fuerza suficiente para superar la <b>barrera</b> (la energía de activación). Las moléculas más calientes se mueven más rápido, así que <b>muchas más</b> la superan: un poco de calor acelera mucho una reacción.","sw.same":"Las dos temperaturas son iguales, así que la velocidad no cambia.","sw.warm":"Calentar de {T1} a {T2} hace la reacción unas <b>{x} veces más rápida</b>.","sw.cool":"Enfriar de {T1} a {T2} hace la reacción unas <b>{x} veces más lenta</b>.","sw.fridge2":"Así que lo que se guarda a la temperatura más fría dura unas {x} veces más.","sw.alt2":"Así que cocinar tarda unas {x} veces más; una olla a presión vuelve a subir el punto de ebullición.","sw.alt3":"Aquí la segunda temperatura es más alta, así que se cocinaría más rápido.","sw.conv2":"Por eso la mayor parte de la contaminación del coche sale en los primeros minutos, antes de que el catalizador se caliente.","sw.summer2":"Por eso la fruta se guarda fresca y a la sombra.","sw.try":"Una barrera más alta hace la reacción <b>más sensible</b> a la temperatura: sube Ea y mira cómo crece la aceleración.",
  "name":"Ecuación de Arrhenius y energía de activación",
  "fsub":"la constante de velocidad crece de forma exponencial con la temperatura: k = A·e^(−Ea/RT); cuanto mayor es la energía de activación Ea, más sensible es la reacción a la temperatura",
  "idea":"Las moléculas solo reaccionan si chocan con al menos la energía de activación Ea, la altura de la barrera. La fracción de choques con esa energía es e^(−Ea/RT) y crece mucho con la temperatura. Así, k = A·e^(−Ea/RT): la gráfica de ln k frente a 1/T es una recta de pendiente −Ea/R. En muchas reacciones cerca de la temperatura ambiente, subir 10 °C casi duplica la velocidad. Un catalizador ofrece una barrera más baja.",
  "p.Ea":"energía de activación Ea","p.T1":"temperatura T₁","p.T2":"temperatura T₂",
  "ex.summer":"🍌 La comida se estropea antes en verano","ex.fridge":"🧊 La nevera frena la descomposición","ex.converter":"🚗 Convertidor catalítico","ex.altitude":"⛰️ Cocinar en la montaña",
  "v.time":"tiempo necesario (× el de T₁)","v.b1":"fracción con E ≥ Ea a T₁","v.b2":"fracción con E ≥ Ea a T₂",
  "t1":"Con Ea = {Ea} kJ/mol, pasar de {T1} °C a {T2} °C multiplica la constante de velocidad por {f}.",
  "t2.1":"Por qué: la fracción de choques con energía suficiente sube de {b1} a {b2}. Las moléculas calientes van más rápido y chocan más fuerte, muchas más superan la barrera, y el mismo cambio tarda solo unas {t} veces el tiempo anterior.",
  "t2.0":"Las dos temperaturas son iguales, así que la fracción de choques con energía suficiente ({b1}) y la velocidad no cambian.",
  "t2.-1":"Por qué: a la temperatura más baja la fracción de choques con energía suficiente baja de {b1} a {b2}. Muchas menos moléculas superan la barrera, y el mismo cambio tarda {t} veces más.",
  "t3":"Pregunta: ¿por qué un pequeño cambio de temperatura importa mucho más en una reacción con Ea alta? (Ea está en el exponente: cuanto mayor es, más cambia la fracción e^(−Ea/RT) con T.)",
  "t4.summer":"Estropearse es química y crecimiento de microbios, ambos con barreras de activación. Una fruta que dura una semana en invierno puede durar solo dos o tres días en un verano caluroso. Por eso los mercados guardan la fruta a la sombra.",
  "t4.fridge":"Una nevera a unos 4 °C frena varias veces las reacciones de descomposición, y la leche dura días en lugar de horas. Un congelador a −18 °C las frena mucho más, pero el frío no mata los microbios.",
  "t4.converter":"Un convertidor catalítico da a los gases de escape un camino más fácil, con menor Ea. Solo funciona caliente, a unos cientos de °C; por eso la mayor parte de la contaminación de un coche sale en los primeros minutos tras arrancar en frío.",
  "t4.altitude":"En lo alto de una montaña la presión del aire es menor y el agua hierve por debajo de 100 °C, cerca de 1 °C menos por cada 300 m. Las reacciones de cocción se frenan y las legumbres y el arroz tardan más; una olla a presión vuelve a subir el punto de ebullición.",
  "c.summer":"reacciones que estropean","c.fridge":"descomposición en la nevera","c.converter":"gases sobre el catalizador","c.altitude":"cocción en agua hirviendo",
  "c.re":"reactivos","c.pr":"productos","c.plot":"gráfica de Arrhenius","c.slope":"pendiente = −Ea ÷ R = −{s} K",
  "u.alt":"altitud {h} m → el agua hierve cerca de {T} °C",
  "q1":"En la pizarra: Ea = {Ea} kJ/mol. ¿Por qué factor cambia la constante de velocidad de {T1} °C a {T2} °C?",
  "q2":"Una constante de velocidad se hace {f} veces mayor cuando la temperatura sube de {a} K a {b} K. Halla la energía de activación.",
  "q3":"Un catalizador baja la energía de activación {d} kJ/mol a {T} K. ¿Por qué factor aumenta la velocidad (mismo A)?",
  "s3a":"A no cambia, así que k′ ÷ k = e^(−(Ea − ΔEa)/RT) ÷ e^(−Ea/RT) = e^(ΔEa ÷ RT)",
  "q4":"Una reacción tiene k = {k} s⁻¹ a 300 K y Ea = {E} kJ/mol. Halla k a {T} K."
 },
 hi:{
  "sw.bigM":"{x} मिलियन","sw.bigB":"{x} बिलियन","sw.bigT":"{x} ट्रिलियन","sw.bigZ":"{s} ({z} शून्यों वाली संख्या)","sw.summer":"गर्मी के गर्म दिन में फल जल्दी ख़राब होते हैं।","sw.fridge":"फ़्रिज दूध को ज़्यादा समय तक ताज़ा रखता है।","sw.converter":"कार का उत्प्रेरक परिवर्तक (कैटेलिटिक कन्वर्टर) गर्म होने के बाद ही धुआँ साफ़ करता है।","sw.altitude":"ऊँचे पहाड़ पर पानी 100 °C से नीचे उबलता है, इसलिए खाना धीरे पकता है।","sw.board":"बोर्ड पर: {Ea} {u} का ऊर्जा अवरोध (किलोजूल प्रति मोल: अभिक्रिया के लिए ज़रूरी ऊर्जा), {T1} और {T2} की तुलना।","sw.barrier":"अणु तभी अभिक्रिया करते हैं जब वे इतनी ज़ोर से टकराएँ कि <b>अवरोध</b> (सक्रियण ऊर्जा) पार कर सकें। गर्म अणु तेज़ चलते हैं, इसलिए <b>कहीं ज़्यादा</b> अणु पार करते हैं: थोड़ी गर्मी भी अभिक्रिया को बहुत तेज़ कर देती है।","sw.same":"दोनों ताप एक जैसे हैं, इसलिए वेग नहीं बदलता।","sw.warm":"{T1} से {T2} तक गर्म करने पर अभिक्रिया लगभग <b>{x} गुना तेज़</b> हो जाती है।","sw.cool":"{T1} से {T2} तक ठंडा करने पर अभिक्रिया लगभग <b>{x} गुना धीमी</b> हो जाती है।","sw.fridge2":"इसलिए ठंडे ताप पर रखी चीज़ें लगभग {x} गुना ज़्यादा समय तक टिकती हैं।","sw.alt2":"इसलिए खाना पकने में लगभग {x} गुना समय लगता है; प्रेशर कुकर क्वथनांक फिर से बढ़ा देता है।","sw.alt3":"यहाँ दूसरा ताप ज़्यादा गर्म है, इसलिए खाना जल्दी पकेगा।","sw.conv2":"इसीलिए कार का ज़्यादातर प्रदूषण पहले कुछ मिनटों में निकलता है, परिवर्तक के गर्म होने से पहले।","sw.summer2":"इसीलिए फलों को ठंडी जगह और छाँव में रखा जाता है।","sw.try":"ऊँचा अवरोध अभिक्रिया को ताप के प्रति <b>ज़्यादा संवेदनशील</b> बनाता है: Ea बढ़ाकर देखें कि तेज़ी कैसे बढ़ती है।",
  "name":"आरेनियस समीकरण और सक्रियण ऊर्जा",
  "fsub":"वेग स्थिरांक ताप के साथ चरघातांकी रूप से बढ़ता है: k = A·e^(−Ea/RT); सक्रियण ऊर्जा Ea जितनी बड़ी, अभिक्रिया ताप के प्रति उतनी संवेदनशील",
  "idea":"अणु तभी अभिक्रिया करते हैं जब वे कम से कम सक्रियण ऊर्जा Ea, यानी ऊर्जा अवरोध की ऊँचाई, के साथ टकराएँ। इतनी ऊर्जा वाली टक्करों का अंश e^(−Ea/RT) है, और यह ताप के साथ तेज़ी से बढ़ता है। इसलिए k = A·e^(−Ea/RT): ln k और 1/T का आलेख सीधी रेखा है जिसकी ढाल −Ea/R है। कमरे के ताप के पास कई अभिक्रियाओं में 10 °C बढ़ाने पर वेग लगभग दोगुना होता है। उत्प्रेरक नीचा अवरोध देता है।",
  "p.Ea":"सक्रियण ऊर्जा Ea","p.T1":"ताप T₁","p.T2":"ताप T₂",
  "ex.summer":"🍌 गर्मी में खाना जल्दी खराब","ex.fridge":"🧊 फ्रिज सड़न धीमी करता है","ex.converter":"🚗 उत्प्रेरक परिवर्तक","ex.altitude":"⛰️ ऊँचाई पर खाना पकाना",
  "v.time":"लगने वाला समय (T₁ का ×)","v.b1":"T₁ पर E ≥ Ea वाला अंश","v.b2":"T₂ पर E ≥ Ea वाला अंश",
  "t1":"Ea = {Ea} kJ/mol के साथ {T1} °C से {T2} °C जाने पर वेग स्थिरांक {f} गुना हो जाता है।",
  "t2.1":"क्यों: पर्याप्त ऊर्जा वाली टक्करों का अंश {b1} से बढ़कर {b2} हो जाता है। गर्म अणु तेज़ चलते और ज़ोर से टकराते हैं, बहुत अधिक अणु अवरोध पार करते हैं, इसलिए वही बदलाव पुराने समय के लगभग {t} गुने में हो जाता है।",
  "t2.0":"दोनों ताप बराबर हैं, इसलिए पर्याप्त ऊर्जा वाली टक्करों का अंश ({b1}) और वेग नहीं बदलते।",
  "t2.-1":"क्यों: ठंडे ताप पर पर्याप्त ऊर्जा वाली टक्करों का अंश {b1} से घटकर {b2} हो जाता है। बहुत कम अणु अवरोध पार करते हैं, इसलिए वही बदलाव {t} गुना समय लेता है।",
  "t3":"पूछिए: ऊँची Ea वाली अभिक्रिया के लिए ताप का छोटा बदलाव भी इतना अधिक क्यों मायने रखता है? (Ea घातांक में है: वह जितनी बड़ी, अंश e^(−Ea/RT) ताप के साथ उतना अधिक बदलता है।)",
  "t4.summer":"खाना खराब होना रसायन और सूक्ष्मजीवों की वृद्धि है, दोनों में सक्रियण अवरोध है। जो फल सर्दी में एक सप्ताह टिकता है, वह तेज़ गर्मी में दो-तीन दिन ही टिकता है। इसीलिए बाज़ार में फल छाया में रखे जाते हैं।",
  "t4.fridge":"लगभग 4 °C का फ्रिज सड़न की अभिक्रियाओं को कई गुना धीमा करता है, इसलिए दूध घंटों के बजाय दिनों तक ठीक रहता है। −18 °C का फ्रीज़र उन्हें और धीमा करता है, पर ठंडक सूक्ष्मजीवों को मारती नहीं।",
  "t4.converter":"उत्प्रेरक परिवर्तक निकास गैसों को कम Ea वाला आसान रास्ता देता है। यह गर्म होने पर ही, कुछ सौ °C पर, काम करता है; इसीलिए कार का अधिकांश प्रदूषण ठंडी शुरुआत के पहले कुछ मिनटों में निकलता है।",
  "t4.altitude":"पहाड़ पर ऊँचाई पर वायुदाब कम होता है और पानी 100 °C से नीचे उबलता है, हर 300 m पर लगभग 1 °C कम। पकने की अभिक्रियाएँ धीमी होती हैं, इसलिए दाल-चावल देर से पकते हैं; प्रेशर कुकर क्वथनांक फिर बढ़ा देता है।",
  "c.summer":"खराब होने की अभिक्रियाएँ","c.fridge":"फ्रिज में सड़न","c.converter":"उत्प्रेरक पर निकास गैस","c.altitude":"उबलते पानी में पकना",
  "c.re":"अभिकारक","c.pr":"उत्पाद","c.plot":"आरेनियस आलेख","c.slope":"ढाल = −Ea ÷ R = −{s} K",
  "u.alt":"ऊँचाई {h} m → पानी लगभग {T} °C पर उबलता है",
  "q1":"बोर्ड पर: Ea = {Ea} kJ/mol। {T1} °C से {T2} °C पर वेग स्थिरांक कितने गुना बदलता है?",
  "q2":"ताप {a} K से {b} K होने पर एक वेग स्थिरांक {f} गुना हो जाता है। सक्रियण ऊर्जा ज्ञात कीजिए।",
  "q3":"एक उत्प्रेरक {T} K पर सक्रियण ऊर्जा {d} kJ/mol घटा देता है। वेग कितने गुना बढ़ेगा (A वही)?",
  "s3a":"A नहीं बदलता, इसलिए k′ ÷ k = e^(−(Ea − ΔEa)/RT) ÷ e^(−Ea/RT) = e^(ΔEa ÷ RT)",
  "q4":"एक अभिक्रिया का 300 K पर k = {k} s⁻¹ और Ea = {E} kJ/mol है। {T} K पर k ज्ञात कीजिए।"
 },
 te:{
  "sw.bigM":"{x} మిలియన్","sw.bigB":"{x} బిలియన్","sw.bigT":"{x} ట్రిలియన్","sw.bigZ":"{s} ({z} సున్నాలు ఉన్న సంఖ్య)","sw.summer":"వేసవిలో వేడి రోజున పండ్లు త్వరగా పాడవుతాయి.","sw.fridge":"ఫ్రిజ్ పాలను ఎక్కువ కాలం తాజాగా ఉంచుతుంది.","sw.converter":"కారు క్యాటలిటిక్ కన్వర్టర్ వేడెక్కిన తర్వాతే పొగ వాయువును శుభ్రం చేస్తుంది.","sw.altitude":"ఎత్తైన కొండ మీద నీరు 100 °C కంటే తక్కువ వద్ద మరుగుతుంది, కాబట్టి ఆహారం నెమ్మదిగా ఉడుకుతుంది.","sw.board":"బోర్డు: {Ea} {u} శక్తి అవరోధం (మోల్‌కు కిలోజౌల్‌లు: చర్యకు కావాల్సిన శక్తి), {T1} ని {T2} తో పోలుస్తున్నాం.","sw.barrier":"అణువులు <b>అవరోధాన్ని</b> (ఉత్తేజన శక్తి) దాటేంత గట్టిగా ఢీకొంటేనే చర్య జరుపుతాయి. వేడి అణువులు వేగంగా కదులుతాయి, కాబట్టి <b>చాలా ఎక్కువ</b> అణువులు దాటుతాయి: కొంచెం వేడి కూడా చర్యను బాగా వేగవంతం చేస్తుంది.","sw.same":"రెండు ఉష్ణోగ్రతలూ ఒకటే, కాబట్టి వేగం మారదు.","sw.warm":"{T1} నుంచి {T2} కి వేడి చేస్తే చర్య సుమారు <b>{x} రెట్లు వేగమవుతుంది</b>.","sw.cool":"{T1} నుంచి {T2} కి చల్లబరిస్తే చర్య సుమారు <b>{x} రెట్లు నెమ్మదిస్తుంది</b>.","sw.fridge2":"కాబట్టి చల్లని ఉష్ణోగ్రత వద్ద ఉంచిన వస్తువులు సుమారు {x} రెట్లు ఎక్కువ కాలం నిలుస్తాయి.","sw.alt2":"కాబట్టి వంటకు సుమారు {x} రెట్లు సమయం పడుతుంది; ప్రెషర్ కుక్కర్ మరుగు స్థానాన్ని మళ్ళీ పెంచుతుంది.","sw.alt3":"ఇక్కడ రెండో ఉష్ణోగ్రత ఎక్కువ, కాబట్టి వంట వేగంగా అవుతుంది.","sw.conv2":"అందుకే కారు కాలుష్యంలో ఎక్కువ భాగం కన్వర్టర్ వేడెక్కక ముందే, మొదటి కొన్ని నిమిషాల్లో వస్తుంది.","sw.summer2":"అందుకే పండ్లను చల్లగా, నీడలో ఉంచుతారు.","sw.try":"ఎక్కువ అవరోధం చర్యను ఉష్ణోగ్రతకు <b>ఎక్కువ సున్నితంగా</b> చేస్తుంది: Ea ని పెంచి వేగం పెరుగుదల ఎలా పెరుగుతుందో చూడండి.",
  "name":"ఆరీనియస్ సమీకరణం, ఉత్తేజన శక్తి",
  "fsub":"రేటు స్థిరాంకం ఉష్ణోగ్రతతో ఘాతీయంగా పెరుగుతుంది: k = A·e^(−Ea/RT); ఉత్తేజన శక్తి Ea ఎంత ఎక్కువైతే, చర్య ఉష్ణోగ్రతకు అంత సున్నితం",
  "idea":"అణువులు కనీసం ఉత్తేజన శక్తి Ea (శక్తి అవరోధం ఎత్తు) తో ఢీకొన్నప్పుడే చర్య జరుపుతాయి. అంత శక్తి గల ఢీకొనల భిన్నం e^(−Ea/RT), ఇది ఉష్ణోగ్రతతో వేగంగా పెరుగుతుంది. కాబట్టి k = A·e^(−Ea/RT): ln k మరియు 1/T గ్రాఫ్ −Ea/R వాలు గల సరళరేఖ. గది ఉష్ణోగ్రత దగ్గర చాలా చర్యలకు 10 °C పెంచితే రేటు దాదాపు రెట్టింపు అవుతుంది. ఉత్ప్రేరకం తక్కువ అవరోధం ఇస్తుంది.",
  "p.Ea":"ఉత్తేజన శక్తి Ea","p.T1":"ఉష్ణోగ్రత T₁","p.T2":"ఉష్ణోగ్రత T₂",
  "ex.summer":"🍌 వేసవిలో ఆహారం త్వరగా పాడవుతుంది","ex.fridge":"🧊 ఫ్రిజ్ కుళ్ళడాన్ని నెమ్మదిస్తుంది","ex.converter":"🚗 ఉత్ప్రేరక పరివర్తకం","ex.altitude":"⛰️ ఎత్తైన ప్రదేశంలో వంట",
  "v.time":"పట్టే సమయం (T₁ కి ×)","v.b1":"T₁ వద్ద E ≥ Ea భిన్నం","v.b2":"T₂ వద్ద E ≥ Ea భిన్నం",
  "t1":"Ea = {Ea} kJ/mol తో {T1} °C నుండి {T2} °C కి వెళితే రేటు స్థిరాంకం {f} రెట్లు అవుతుంది.",
  "t2.1":"ఎందుకు: తగినంత శక్తి గల ఢీకొనల భిన్నం {b1} నుండి {b2} కి పెరుగుతుంది. వేడి అణువులు వేగంగా కదిలి బలంగా ఢీకొంటాయి, చాలా ఎక్కువ అణువులు అవరోధం దాటుతాయి, కాబట్టి అదే మార్పు పాత సమయానికి దాదాపు {t} రెట్లలో జరుగుతుంది.",
  "t2.0":"రెండు ఉష్ణోగ్రతలు సమానం, కాబట్టి తగినంత శక్తి గల ఢీకొనల భిన్నం ({b1}), రేటు మారవు.",
  "t2.-1":"ఎందుకు: చల్లని ఉష్ణోగ్రత వద్ద తగినంత శక్తి గల ఢీకొనల భిన్నం {b1} నుండి {b2} కి తగ్గుతుంది. చాలా తక్కువ అణువులు అవరోధం దాటుతాయి, కాబట్టి అదే మార్పుకు {t} రెట్లు సమయం పడుతుంది.",
  "t3":"అడగండి: ఎక్కువ Ea ఉన్న చర్యకు చిన్న ఉష్ణోగ్రత మార్పు కూడా ఎందుకు ఇంత ముఖ్యం? (Ea ఘాతంలో ఉంది: అది ఎంత పెద్దదైతే, భిన్నం e^(−Ea/RT) ఉష్ణోగ్రతతో అంత ఎక్కువ మారుతుంది.)",
  "t4.summer":"ఆహారం పాడవడం రసాయన చర్యలు, సూక్ష్మజీవుల పెరుగుదల; రెంటికీ ఉత్తేజన అవరోధాలు ఉంటాయి. చలికాలంలో వారం నిల్వ ఉండే పండు ఎండాకాలంలో రెండు మూడు రోజులే ఉంటుంది. అందుకే మార్కెట్లో పండ్లను నీడలో ఉంచుతారు.",
  "t4.fridge":"సుమారు 4 °C ఉన్న ఫ్రిజ్ కుళ్ళే చర్యలను చాలా రెట్లు నెమ్మదిస్తుంది, కాబట్టి పాలు గంటలకు బదులు రోజులు నిలుస్తాయి. −18 °C ఫ్రీజర్ ఇంకా నెమ్మదిస్తుంది, కానీ చల్లదనం సూక్ష్మజీవులను చంపదు.",
  "t4.converter":"ఉత్ప్రేరక పరివర్తకం పొగ వాయువులకు తక్కువ Ea గల సులభ మార్గం ఇస్తుంది. అది వేడెక్కినప్పుడే, కొన్ని వందల °C వద్ద, పనిచేస్తుంది; అందుకే కారు కాలుష్యంలో ఎక్కువ భాగం చల్లని ప్రారంభంలోని మొదటి నిమిషాల్లోనే వస్తుంది.",
  "t4.altitude":"ఎత్తైన కొండపై వాయు పీడనం తక్కువ, నీరు 100 °C కంటే తక్కువ వద్ద మరుగుతుంది, ప్రతి 300 m కి సుమారు 1 °C తక్కువ. వంట చర్యలు నెమ్మదిస్తాయి, పప్పు అన్నం ఆలస్యంగా ఉడుకుతాయి; ప్రెషర్ కుక్కర్ మరిగే స్థానాన్ని మళ్ళీ పెంచుతుంది.",
  "c.summer":"పాడయ్యే చర్యలు","c.fridge":"ఫ్రిజ్‌లో కుళ్ళడం","c.converter":"ఉత్ప్రేరకంపై పొగ వాయువులు","c.altitude":"మరిగే నీటిలో వంట",
  "c.re":"క్రియాజనకాలు","c.pr":"ఉత్పన్నాలు","c.plot":"ఆరీనియస్ గ్రాఫ్","c.slope":"వాలు = −Ea ÷ R = −{s} K",
  "u.alt":"ఎత్తు {h} m → నీరు సుమారు {T} °C వద్ద మరుగుతుంది",
  "q1":"బోర్డుపై: Ea = {Ea} kJ/mol. {T1} °C నుండి {T2} °C కి రేటు స్థిరాంకం ఎన్ని రెట్లు మారుతుంది?",
  "q2":"ఉష్ణోగ్రత {a} K నుండి {b} K కి పెరిగితే ఒక రేటు స్థిరాంకం {f} రెట్లు అవుతుంది. ఉత్తేజన శక్తి కనుగొనండి.",
  "q3":"ఒక ఉత్ప్రేరకం {T} K వద్ద ఉత్తేజన శక్తిని {d} kJ/mol తగ్గిస్తుంది. రేటు ఎన్ని రెట్లు పెరుగుతుంది (A అదే)?",
  "s3a":"A మారదు, కాబట్టి k′ ÷ k = e^(−(Ea − ΔEa)/RT) ÷ e^(−Ea/RT) = e^(ΔEa ÷ RT)",
  "q4":"ఒక చర్యకు 300 K వద్ద k = {k} s⁻¹, Ea = {E} kJ/mol. {T} K వద్ద k కనుగొనండి."
 },
 ta:{
  "sw.bigM":"{x} மில்லியன்","sw.bigB":"{x} பில்லியன்","sw.bigT":"{x} டிரில்லியன்","sw.bigZ":"{s} ({z} பூஜ்ஜியங்கள் கொண்ட எண்)","sw.summer":"வெயில் காலச் சூடான நாளில் பழங்கள் விரைவில் கெடுகின்றன.","sw.fridge":"குளிர்சாதனப் பெட்டி பாலை நீண்ட நேரம் புதிதாக வைக்கிறது.","sw.converter":"காரின் வினையூக்கி மாற்றி சூடான பிறகுதான் புகை வாயுவைச் சுத்தம் செய்கிறது.","sw.altitude":"உயர்ந்த மலையில் நீர் 100 °C க்குக் கீழே கொதிக்கிறது, எனவே உணவு மெதுவாக வேகிறது.","sw.board":"பலகை: {Ea} {u} ஆற்றல் தடை (மோலுக்குக் கிலோஜூல்: வினைபுரியத் தேவையான ஆற்றல்); {T1} மற்றும் {T2} ஒப்பீடு.","sw.barrier":"மூலக்கூறுகள் <b>தடையை</b> (கிளர்வு ஆற்றல்) தாண்டும் அளவு வலுவாக மோதினால் மட்டுமே வினைபுரிகின்றன. சூடான மூலக்கூறுகள் வேகமாக நகர்கின்றன, எனவே <b>மிகப் பல</b> தாண்டுகின்றன: சிறிது சூடாக்கினாலே வினை மிகவும் வேகமாகிறது.","sw.same":"இரண்டு வெப்பநிலைகளும் ஒன்றே, எனவே வேகம் மாறவில்லை.","sw.warm":"{T1} இலிருந்து {T2} வரை சூடாக்கினால் வினை ஏறக்குறைய <b>{x} மடங்கு வேகமாகிறது</b>.","sw.cool":"{T1} இலிருந்து {T2} வரை குளிர்வித்தால் வினை ஏறக்குறைய <b>{x} மடங்கு மெதுவாகிறது</b>.","sw.fridge2":"எனவே குளிர்ந்த வெப்பநிலையில் வைத்த பொருள்கள் ஏறக்குறைய {x} மடங்கு நீண்ட காலம் நீடிக்கின்றன.","sw.alt2":"எனவே சமைக்க ஏறக்குறைய {x} மடங்கு நேரம் ஆகிறது; அழுத்தக் குக்கர் கொதிநிலையை மீண்டும் உயர்த்துகிறது.","sw.alt3":"இங்கே இரண்டாம் வெப்பநிலை அதிகம், எனவே சமையல் வேகமாக இருக்கும்.","sw.conv2":"அதனால்தான் கார் மாசின் பெரும்பகுதி மாற்றி சூடாகும் முன், முதல் சில நிமிடங்களில் வெளியேறுகிறது.","sw.summer2":"அதனால்தான் பழங்கள் குளிர்ச்சியாகவும் நிழலிலும் வைக்கப்படுகின்றன.","sw.try":"உயர்ந்த தடை வினையை வெப்பநிலைக்கு <b>அதிக உணர்திறன்</b> உடையதாக்குகிறது: Ea ஐ உயர்த்தி வேக அதிகரிப்பு வளர்வதைப் பாருங்கள்.",
  "name":"அர்ஹீனியஸ் சமன்பாடு, கிளர்வு ஆற்றல்",
  "fsub":"வினைவேக மாறிலி வெப்பநிலையுடன் அடுக்குக்குறி முறையில் கூடுகிறது: k = A·e^(−Ea/RT); கிளர்வு ஆற்றல் Ea பெரிதானால், வினை வெப்பநிலைக்கு அதிக உணர்வுடையது",
  "idea":"மூலக்கூறுகள் குறைந்தது கிளர்வு ஆற்றல் Ea (ஆற்றல் தடையின் உயரம்) உடன் மோதினால் மட்டுமே வினைபுரிகின்றன. அவ்வளவு ஆற்றல் கொண்ட மோதல்களின் பின்னம் e^(−Ea/RT); இது வெப்பநிலையுடன் வேகமாக உயர்கிறது. எனவே k = A·e^(−Ea/RT): ln k எதிர் 1/T வரைபடம் −Ea/R சாய்வுள்ள நேர்கோடு. அறை வெப்பநிலை அருகே பல வினைகளில் 10 °C உயர்வு வினைவேகத்தை ஏறக்குறைய இருமடங்காக்கும். வினைவேக மாற்றி தாழ்வான தடையைத் தருகிறது.",
  "p.Ea":"கிளர்வு ஆற்றல் Ea","p.T1":"வெப்பநிலை T₁","p.T2":"வெப்பநிலை T₂",
  "ex.summer":"🍌 கோடையில் உணவு விரைவில் கெடுகிறது","ex.fridge":"🧊 குளிர்சாதனப் பெட்டி அழுகலைத் தாமதிக்கிறது","ex.converter":"🚗 வினைவேக மாற்றுக் கருவி","ex.altitude":"⛰️ உயரமான இடத்தில் சமையல்",
  "v.time":"ஆகும் நேரம் (T₁ இன் ×)","v.b1":"T₁ இல் E ≥ Ea பின்னம்","v.b2":"T₂ இல் E ≥ Ea பின்னம்",
  "t1":"Ea = {Ea} kJ/mol உடன் {T1} °C இலிருந்து {T2} °C க்குச் சென்றால் வினைவேக மாறிலி {f} மடங்காகிறது.",
  "t2.1":"ஏன்: போதிய ஆற்றல் கொண்ட மோதல்களின் பின்னம் {b1} இலிருந்து {b2} ஆக உயர்கிறது. சூடான மூலக்கூறுகள் வேகமாக நகர்ந்து வலுவாக மோதுகின்றன, மிக அதிகமானவை தடையைக் கடக்கின்றன; எனவே அதே மாற்றம் பழைய நேரத்தின் ஏறக்குறைய {t} மடங்கில் நடக்கிறது.",
  "t2.0":"இரு வெப்பநிலைகளும் சமம், எனவே போதிய ஆற்றல் கொண்ட மோதல்களின் பின்னமும் ({b1}) வினைவேகமும் மாறுவதில்லை.",
  "t2.-1":"ஏன்: குளிர்ந்த வெப்பநிலையில் போதிய ஆற்றல் கொண்ட மோதல்களின் பின்னம் {b1} இலிருந்து {b2} ஆகக் குறைகிறது. மிகக் குறைவானவையே தடையைக் கடக்கின்றன; எனவே அதே மாற்றத்துக்கு {t} மடங்கு நேரம் ஆகிறது.",
  "t3":"கேளுங்கள்: அதிக Ea கொண்ட வினைக்கு சிறிய வெப்பநிலை மாற்றமும் ஏன் இவ்வளவு முக்கியம்? (Ea அடுக்கில் உள்ளது: அது பெரிதானால், பின்னம் e^(−Ea/RT) வெப்பநிலையுடன் அதிகம் மாறுகிறது.)",
  "t4.summer":"உணவு கெடுவது வேதிவினைகளும் நுண்ணுயிர் வளர்ச்சியும்; இரண்டுக்கும் கிளர்வுத் தடைகள் உண்டு. குளிர்காலத்தில் ஒரு வாரம் தாங்கும் பழம் கடும் கோடையில் இரண்டு மூன்று நாட்களே தாங்கும். அதனால் சந்தையில் பழங்களை நிழலில் வைக்கிறார்கள்.",
  "t4.fridge":"சுமார் 4 °C உள்ள குளிர்சாதனப் பெட்டி அழுகல் வினைகளைப் பல மடங்கு தாமதிக்கிறது; எனவே பால் மணிநேரங்களுக்குப் பதில் நாட்கள் நீடிக்கிறது. −18 °C உறைவிப்பான் இன்னும் தாமதிக்கும், ஆனால் குளிர் நுண்ணுயிர்களைக் கொல்வதில்லை.",
  "t4.converter":"வினைவேக மாற்றுக் கருவி புகை வாயுக்களுக்குக் குறைந்த Ea கொண்ட எளிய பாதையைத் தருகிறது. அது சூடானபின், சில நூறு °C இல் மட்டுமே வேலை செய்கிறது; அதனால் காரின் பெரும்பாலான மாசு குளிர்ந்த தொடக்கத்தின் முதல் சில நிமிடங்களில் வருகிறது.",
  "t4.altitude":"உயர்ந்த மலையில் காற்றழுத்தம் குறைவு, நீர் 100 °C க்குக் கீழே கொதிக்கிறது, ஒவ்வொரு 300 m க்கும் சுமார் 1 °C குறைவு. சமையல் வினைகள் மெதுவாகின்றன, பருப்பும் அரிசியும் தாமதமாக வேகின்றன; அழுத்தக் குக்கர் கொதிநிலையை மீண்டும் உயர்த்துகிறது.",
  "c.summer":"கெடும் வினைகள்","c.fridge":"பெட்டியில் அழுகல்","c.converter":"மாற்றியின் மேல் புகை வாயு","c.altitude":"கொதிநீரில் சமையல்",
  "c.re":"வினைபடுபொருள்கள்","c.pr":"விளைபொருள்கள்","c.plot":"அர்ஹீனியஸ் வரைபடம்","c.slope":"சாய்வு = −Ea ÷ R = −{s} K",
  "u.alt":"உயரம் {h} m → நீர் சுமார் {T} °C இல் கொதிக்கும்",
  "q1":"பலகையில்: Ea = {Ea} kJ/mol. {T1} °C இலிருந்து {T2} °C க்கு வினைவேக மாறிலி எத்தனை மடங்கு மாறும்?",
  "q2":"வெப்பநிலை {a} K இலிருந்து {b} K ஆக உயரும்போது ஒரு வினைவேக மாறிலி {f} மடங்காகிறது. கிளர்வு ஆற்றலைக் காண்க.",
  "q3":"ஒரு வினைவேக மாற்றி {T} K இல் கிளர்வு ஆற்றலை {d} kJ/mol குறைக்கிறது. வினைவேகம் எத்தனை மடங்கு உயரும் (A அதே)?",
  "s3a":"A மாறாது, எனவே k′ ÷ k = e^(−(Ea − ΔEa)/RT) ÷ e^(−Ea/RT) = e^(ΔEa ÷ RT)",
  "q4":"ஒரு வினைக்கு 300 K இல் k = {k} s⁻¹, Ea = {E} kJ/mol. {T} K இல் k காண்க."
 },
 kn:{
  "sw.bigM":"{x} ಮಿಲಿಯನ್","sw.bigB":"{x} ಬಿಲಿಯನ್","sw.bigT":"{x} ಟ್ರಿಲಿಯನ್","sw.bigZ":"{s} ({z} ಸೊನ್ನೆಗಳಿರುವ ಸಂಖ್ಯೆ)","sw.summer":"ಬೇಸಿಗೆಯ ಬಿಸಿ ದಿನದಲ್ಲಿ ಹಣ್ಣು ಬೇಗ ಕೆಡುತ್ತದೆ.","sw.fridge":"ಫ್ರಿಜ್ ಹಾಲನ್ನು ಹೆಚ್ಚು ಕಾಲ ತಾಜಾ ಇಡುತ್ತದೆ.","sw.converter":"ಕಾರಿನ ಕ್ಯಾಟಲಿಟಿಕ್ ಪರಿವರ್ತಕ ಬಿಸಿಯಾದ ನಂತರವೇ ಹೊಗೆ ಅನಿಲವನ್ನು ಶುದ್ಧಗೊಳಿಸುತ್ತದೆ.","sw.altitude":"ಎತ್ತರದ ಬೆಟ್ಟದಲ್ಲಿ ನೀರು 100 °C ಗಿಂತ ಕಡಿಮೆಯಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಹಾರ ನಿಧಾನವಾಗಿ ಬೇಯುತ್ತದೆ.","sw.board":"ಫಲಕ: {Ea} {u} ಶಕ್ತಿ ತಡೆ (ಮೋಲ್‌ಗೆ ಕಿಲೋಜೂಲ್: ಪ್ರತಿಕ್ರಿಯೆಗೆ ಬೇಕಾದ ಶಕ್ತಿ); {T1} ಮತ್ತು {T2} ಹೋಲಿಕೆ.","sw.barrier":"ಅಣುಗಳು <b>ತಡೆಯನ್ನು</b> (ಸಕ್ರಿಯಣ ಶಕ್ತಿ) ದಾಟುವಷ್ಟು ಬಲವಾಗಿ ಡಿಕ್ಕಿ ಹೊಡೆದರೆ ಮಾತ್ರ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ. ಬಿಸಿ ಅಣುಗಳು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ <b>ಇನ್ನೂ ಎಷ್ಟೋ ಹೆಚ್ಚು</b> ದಾಟುತ್ತವೆ: ಸ್ವಲ್ಪ ಬಿಸಿ ಮಾಡಿದರೂ ಪ್ರತಿಕ್ರಿಯೆ ತುಂಬಾ ವೇಗವಾಗುತ್ತದೆ.","sw.same":"ಎರಡೂ ತಾಪಗಳು ಒಂದೇ, ಆದ್ದರಿಂದ ವೇಗ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.warm":"{T1} ರಿಂದ {T2} ಗೆ ಬಿಸಿ ಮಾಡಿದರೆ ಪ್ರತಿಕ್ರಿಯೆ ಸುಮಾರು <b>{x} ಪಟ್ಟು ವೇಗವಾಗುತ್ತದೆ</b>.","sw.cool":"{T1} ರಿಂದ {T2} ಗೆ ತಂಪು ಮಾಡಿದರೆ ಪ್ರತಿಕ್ರಿಯೆ ಸುಮಾರು <b>{x} ಪಟ್ಟು ನಿಧಾನವಾಗುತ್ತದೆ</b>.","sw.fridge2":"ಆದ್ದರಿಂದ ತಂಪಾದ ತಾಪದಲ್ಲಿ ಇಟ್ಟ ವಸ್ತುಗಳು ಸುಮಾರು {x} ಪಟ್ಟು ಹೆಚ್ಚು ಕಾಲ ಉಳಿಯುತ್ತವೆ.","sw.alt2":"ಆದ್ದರಿಂದ ಅಡುಗೆಗೆ ಸುಮಾರು {x} ಪಟ್ಟು ಸಮಯ ಬೇಕು; ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ ಕುದಿಬಿಂದುವನ್ನು ಮತ್ತೆ ಏರಿಸುತ್ತದೆ.","sw.alt3":"ಇಲ್ಲಿ ಎರಡನೇ ತಾಪ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅಡುಗೆ ವೇಗವಾಗುತ್ತದೆ.","sw.conv2":"ಅದಕ್ಕೇ ಕಾರಿನ ಹೆಚ್ಚಿನ ಮಾಲಿನ್ಯ ಪರಿವರ್ತಕ ಬಿಸಿಯಾಗುವ ಮೊದಲು, ಮೊದಲ ಕೆಲವು ನಿಮಿಷಗಳಲ್ಲಿ ಹೊರಬರುತ್ತದೆ.","sw.summer2":"ಅದಕ್ಕೇ ಹಣ್ಣುಗಳನ್ನು ತಂಪಾಗಿ, ನೆರಳಿನಲ್ಲಿ ಇಡುತ್ತಾರೆ.","sw.try":"ಎತ್ತರದ ತಡೆ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ತಾಪಕ್ಕೆ <b>ಹೆಚ್ಚು ಸೂಕ್ಷ್ಮ</b>ವಾಗಿಸುತ್ತದೆ: Ea ಏರಿಸಿ ವೇಗದ ಏರಿಕೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಆರ್ಹೀನಿಯಸ್ ಸಮೀಕರಣ ಮತ್ತು ಸಕ್ರಿಯಣ ಶಕ್ತಿ",
  "fsub":"ದರ ಸ್ಥಿರಾಂಕ ತಾಪದೊಂದಿಗೆ ಘಾತೀಯವಾಗಿ ಏರುತ್ತದೆ: k = A·e^(−Ea/RT); ಸಕ್ರಿಯಣ ಶಕ್ತಿ Ea ದೊಡ್ಡದಾದಷ್ಟೂ ಕ್ರಿಯೆ ತಾಪಕ್ಕೆ ಹೆಚ್ಚು ಸೂಕ್ಷ್ಮ",
  "idea":"ಅಣುಗಳು ಕನಿಷ್ಠ ಸಕ್ರಿಯಣ ಶಕ್ತಿ Ea (ಶಕ್ತಿ ತಡೆಯ ಎತ್ತರ) ಯೊಂದಿಗೆ ಡಿಕ್ಕಿ ಹೊಡೆದಾಗ ಮಾತ್ರ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ. ಅಷ್ಟು ಶಕ್ತಿಯ ಡಿಕ್ಕಿಗಳ ಭಾಗ e^(−Ea/RT); ಇದು ತಾಪದೊಂದಿಗೆ ವೇಗವಾಗಿ ಏರುತ್ತದೆ. ಹೀಗಾಗಿ k = A·e^(−Ea/RT): ln k ಮತ್ತು 1/T ನಕ್ಷೆ −Ea/R ಇಳಿಜಾರಿನ ಸರಳರೇಖೆ. ಕೊಠಡಿ ತಾಪದ ಬಳಿ ಅನೇಕ ಕ್ರಿಯೆಗಳಲ್ಲಿ 10 °C ಏರಿಕೆ ದರವನ್ನು ಸುಮಾರು ಇಮ್ಮಡಿಗೊಳಿಸುತ್ತದೆ. ವೇಗವರ್ಧಕ ಕಡಿಮೆ ತಡೆಯನ್ನು ನೀಡುತ್ತದೆ.",
  "p.Ea":"ಸಕ್ರಿಯಣ ಶಕ್ತಿ Ea","p.T1":"ತಾಪ T₁","p.T2":"ತಾಪ T₂",
  "ex.summer":"🍌 ಬೇಸಿಗೆಯಲ್ಲಿ ಆಹಾರ ಬೇಗ ಕೆಡುತ್ತದೆ","ex.fridge":"🧊 ಫ್ರಿಜ್ ಕೊಳೆಯುವಿಕೆ ನಿಧಾನಿಸುತ್ತದೆ","ex.converter":"🚗 ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ","ex.altitude":"⛰️ ಎತ್ತರದ ಸ್ಥಳದಲ್ಲಿ ಅಡುಗೆ",
  "v.time":"ಬೇಕಾದ ಸಮಯ (T₁ ನ ×)","v.b1":"T₁ ನಲ್ಲಿ E ≥ Ea ಭಾಗ","v.b2":"T₂ ನಲ್ಲಿ E ≥ Ea ಭಾಗ",
  "t1":"Ea = {Ea} kJ/mol ಇದ್ದಾಗ {T1} °C ನಿಂದ {T2} °C ಗೆ ಹೋದರೆ ದರ ಸ್ಥಿರಾಂಕ {f} ಪಟ್ಟು ಆಗುತ್ತದೆ.",
  "t2.1":"ಏಕೆ: ಸಾಕಷ್ಟು ಶಕ್ತಿಯ ಡಿಕ್ಕಿಗಳ ಭಾಗ {b1} ರಿಂದ {b2} ಕ್ಕೆ ಏರುತ್ತದೆ. ಬಿಸಿ ಅಣುಗಳು ವೇಗವಾಗಿ ಚಲಿಸಿ ಬಲವಾಗಿ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತವೆ, ಹೆಚ್ಚಿನವು ತಡೆ ದಾಟುತ್ತವೆ; ಹೀಗಾಗಿ ಅದೇ ಬದಲಾವಣೆ ಹಳೆಯ ಸಮಯದ ಸುಮಾರು {t} ಪಟ್ಟಿನಲ್ಲಿ ಆಗುತ್ತದೆ.",
  "t2.0":"ಎರಡೂ ತಾಪಗಳು ಸಮ, ಆದ್ದರಿಂದ ಸಾಕಷ್ಟು ಶಕ್ತಿಯ ಡಿಕ್ಕಿಗಳ ಭಾಗ ({b1}) ಮತ್ತು ದರ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t2.-1":"ಏಕೆ: ತಂಪಾದ ತಾಪದಲ್ಲಿ ಸಾಕಷ್ಟು ಶಕ್ತಿಯ ಡಿಕ್ಕಿಗಳ ಭಾಗ {b1} ರಿಂದ {b2} ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ. ತುಂಬಾ ಕಡಿಮೆ ಅಣುಗಳು ತಡೆ ದಾಟುತ್ತವೆ; ಹೀಗಾಗಿ ಅದೇ ಬದಲಾವಣೆಗೆ {t} ಪಟ್ಟು ಸಮಯ ಬೇಕು.",
  "t3":"ಕೇಳಿ: ಹೆಚ್ಚು Ea ಇರುವ ಕ್ರಿಯೆಗೆ ಸಣ್ಣ ತಾಪ ಬದಲಾವಣೆಯೂ ಏಕೆ ಇಷ್ಟು ಮುಖ್ಯ? (Ea ಘಾತದಲ್ಲಿದೆ: ಅದು ದೊಡ್ಡದಾದಷ್ಟೂ ಭಾಗ e^(−Ea/RT) ತಾಪದೊಂದಿಗೆ ಹೆಚ್ಚು ಬದಲಾಗುತ್ತದೆ.)",
  "t4.summer":"ಆಹಾರ ಕೆಡುವುದು ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ಬೆಳವಣಿಗೆ; ಎರಡಕ್ಕೂ ಸಕ್ರಿಯಣ ತಡೆಗಳಿವೆ. ಚಳಿಗಾಲದಲ್ಲಿ ಒಂದು ವಾರ ಉಳಿಯುವ ಹಣ್ಣು ಬಿರುಬೇಸಿಗೆಯಲ್ಲಿ ಎರಡು ಮೂರು ದಿನ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ. ಆದ್ದರಿಂದ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಹಣ್ಣನ್ನು ನೆರಳಿನಲ್ಲಿ ಇಡುತ್ತಾರೆ.",
  "t4.fridge":"ಸುಮಾರು 4 °C ಇರುವ ಫ್ರಿಜ್ ಕೊಳೆಯುವ ಕ್ರಿಯೆಗಳನ್ನು ಹಲವು ಪಟ್ಟು ನಿಧಾನಿಸುತ್ತದೆ; ಹೀಗಾಗಿ ಹಾಲು ಗಂಟೆಗಳ ಬದಲು ದಿನಗಳ ಕಾಲ ಉಳಿಯುತ್ತದೆ. −18 °C ಫ್ರೀಜರ್ ಇನ್ನೂ ನಿಧಾನಿಸುತ್ತದೆ, ಆದರೆ ತಂಪು ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ಕೊಲ್ಲುವುದಿಲ್ಲ.",
  "t4.converter":"ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ ಹೊಗೆ ಅನಿಲಗಳಿಗೆ ಕಡಿಮೆ Ea ಯ ಸುಲಭ ಮಾರ್ಗ ನೀಡುತ್ತದೆ. ಅದು ಬಿಸಿಯಾದ ಮೇಲೆ, ಕೆಲವು ನೂರು °C ನಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ಹೀಗಾಗಿ ಕಾರಿನ ಹೆಚ್ಚಿನ ಮಾಲಿನ್ಯ ತಣ್ಣನೆಯ ಆರಂಭದ ಮೊದಲ ಕೆಲವು ನಿಮಿಷಗಳಲ್ಲಿ ಬರುತ್ತದೆ.",
  "t4.altitude":"ಎತ್ತರದ ಬೆಟ್ಟದಲ್ಲಿ ವಾಯುಒತ್ತಡ ಕಡಿಮೆ, ನೀರು 100 °C ಗಿಂತ ಕಡಿಮೆಯಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಪ್ರತಿ 300 m ಗೆ ಸುಮಾರು 1 °C ಕಡಿಮೆ. ಅಡುಗೆ ಕ್ರಿಯೆಗಳು ನಿಧಾನವಾಗುತ್ತವೆ, ಬೇಳೆ ಅನ್ನ ತಡವಾಗಿ ಬೇಯುತ್ತವೆ; ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ ಕುದಿಬಿಂದುವನ್ನು ಮತ್ತೆ ಏರಿಸುತ್ತದೆ.",
  "c.summer":"ಕೆಡುವ ಕ್ರಿಯೆಗಳು","c.fridge":"ಫ್ರಿಜ್‌ನಲ್ಲಿ ಕೊಳೆಯುವಿಕೆ","c.converter":"ವೇಗವರ್ಧಕದ ಮೇಲೆ ಹೊಗೆ","c.altitude":"ಕುದಿಯುವ ನೀರಿನಲ್ಲಿ ಅಡುಗೆ",
  "c.re":"ಕ್ರಿಯಾಕಾರಕಗಳು","c.pr":"ಉತ್ಪನ್ನಗಳು","c.plot":"ಆರ್ಹೀನಿಯಸ್ ನಕ್ಷೆ","c.slope":"ಇಳಿಜಾರು = −Ea ÷ R = −{s} K",
  "u.alt":"ಎತ್ತರ {h} m → ನೀರು ಸುಮಾರು {T} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: Ea = {Ea} kJ/mol. {T1} °C ನಿಂದ {T2} °C ಗೆ ದರ ಸ್ಥಿರಾಂಕ ಎಷ್ಟು ಪಟ್ಟು ಬದಲಾಗುತ್ತದೆ?",
  "q2":"ತಾಪ {a} K ನಿಂದ {b} K ಗೆ ಏರಿದಾಗ ಒಂದು ದರ ಸ್ಥಿರಾಂಕ {f} ಪಟ್ಟು ಆಗುತ್ತದೆ. ಸಕ್ರಿಯಣ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ವೇಗವರ್ಧಕ {T} K ನಲ್ಲಿ ಸಕ್ರಿಯಣ ಶಕ್ತಿಯನ್ನು {d} kJ/mol ಇಳಿಸುತ್ತದೆ. ದರ ಎಷ್ಟು ಪಟ್ಟು ಏರುತ್ತದೆ (A ಅದೇ)?",
  "s3a":"A ಬದಲಾಗದು, ಆದ್ದರಿಂದ k′ ÷ k = e^(−(Ea − ΔEa)/RT) ÷ e^(−Ea/RT) = e^(ΔEa ÷ RT)",
  "q4":"ಒಂದು ಕ್ರಿಯೆಗೆ 300 K ನಲ್ಲಿ k = {k} s⁻¹, Ea = {E} kJ/mol. {T} K ನಲ್ಲಿ k ಕಂಡುಹಿಡಿಯಿರಿ."
 }
}),
kw:{
  en:{law:["arrhenius","activation energy","energy barrier","pre-exponential","frequency factor","temperature dependence of rate","effect of temperature on rate"],
    ex:{summer:["summer","spoil","goes bad","rotten","hot day"],fridge:["fridge","refrigerator","freezer","cold storage"],converter:["catalytic converter","converter","exhaust"],altitude:["altitude","mountain","hill station","boils at"]},
    param:{Ea:["energy"],T1:["temperature"]},ar:["arrhenius","activation energy","energy barrier","frequency factor"]},
  es:{law:["arrhenius","energía de activación","barrera de energía","factor de frecuencia","efecto de la temperatura"],
    ex:{summer:["verano","se estropea","podrida","día caluroso"],fridge:["nevera","refrigerador","frigorífico","congelador"],converter:["convertidor catalítico","convertidor","escape"],altitude:["altitud","montaña","hierve a"]},
    param:{Ea:["energía"],T1:["temperatura"]},ar:["arrhenius","energía de activación","barrera de energía","factor de frecuencia"]},
  hi:{law:["आरेनियस","आर्हेनियस","सक्रियण ऊर्जा","ऊर्जा अवरोध"],
    ex:{summer:["गर्मी","खराब","सड़"],fridge:["फ्रिज","रेफ्रिजरेटर","फ्रीज़र"],converter:["उत्प्रेरक परिवर्तक","कैटेलिटिक","निकास"],altitude:["ऊँचाई","पहाड़","पर्वत"]},
    param:{Ea:["सक्रियण ऊर्जा"],T1:["ताप"]},ar:["आरेनियस","आर्हेनियस","सक्रियण ऊर्जा","ऊर्जा अवरोध"]},
  te:{law:["ఆరీనియస్","ఆర్హీనియస్","ఉత్తేజన శక్తి","శక్తి అవరోధ"],
    ex:{summer:["వేసవి","ఎండాకాల","పాడవు"],fridge:["ఫ్రిజ్","రిఫ్రిజిరేటర్","ఫ్రీజర్"],converter:["ఉత్ప్రేరక పరివర్తక","కాటలిటిక్","పొగ"],altitude:["ఎత్తైన","కొండ","పర్వత"]},
    param:{Ea:["ఉత్తేజన శక్తి"],T1:["ఉష్ణోగ్రత"]},ar:["ఆరీనియస్","ఆర్హీనియస్","ఉత్తేజన శక్తి","శక్తి అవరోధ"]},
  ta:{law:["அர்ஹீனியஸ்","ஆர்ஹீனியஸ்","கிளர்வு ஆற்றல்","ஆற்றல் தடை"],
    ex:{summer:["கோடை","கெடு","அழுக"],fridge:["குளிர்சாதனப் பெட்டி","குளிர்சாதன","ஃப்ரிட்ஜ்","உறைவிப்பான்"],converter:["வினைவேக மாற்றுக் கருவி","வினைவேக மாற்றி","புகை வாயு"],altitude:["உயரமான","மலை"]},
    param:{Ea:["கிளர்வு ஆற்றல்"],T1:["வெப்பநிலை"]},ar:["அர்ஹீனியஸ்","ஆர்ஹீனியஸ்","கிளர்வு ஆற்றல்","ஆற்றல் தடை"]},
  kn:{law:["ಆರ್ಹೀನಿಯಸ್","ಅರ್ಹೇನಿಯಸ್","ಸಕ್ರಿಯಣ ಶಕ್ತಿ","ಶಕ್ತಿ ತಡೆ"],
    ex:{summer:["ಬೇಸಿಗೆ","ಕೆಡು","ಕೊಳೆ"],fridge:["ಫ್ರಿಜ್","ರೆಫ್ರಿಜರೇಟರ್","ಫ್ರೀಜರ್"],converter:["ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ","ಪರಿವರ್ತಕ","ಹೊಗೆ"],altitude:["ಎತ್ತರದ","ಬೆಟ್ಟ","ಪರ್ವತ"]},
    param:{Ea:["ಸಕ್ರಿಯಣ ಶಕ್ತಿ"],T1:["ತಾಪ"]},ar:["ಆರ್ಹೀನಿಯಸ್","ಅರ್ಹೇನಿಯಸ್","ಸಕ್ರಿಯಣ ಶಕ್ತಿ","ಶಕ್ತಿ ತಡೆ"]}
}
});
})(window.TB);
