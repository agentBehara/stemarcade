// Dalton's Law of Partial Pressures — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='dalton', tx=TB.tr(ID);
// per example: gas A (the one the share x is about) and gas B (the rest), with colours
const G={scuba:['O₂','N₂'],alt:['O₂','N₂'],hosp:['O₂','N₂'],lab:['O₂','H₂O']};
const CA='#ef5350', CB={scuba:'#42a5f5',alt:'#42a5f5',hosp:'#42a5f5',lab:'#80deea'};
const pw=T=>0.61094*Math.exp(17.625*T/(T+243.04));                       // water vapour pressure (kPa) at T °C
const Tw=p=>{ const l=Math.log(p/0.61094); return 243.04*l/(17.625-l); };  // and back
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function extra(p,r,ex){ // the example's own number: depth, height, water temperature
  if(ex.id==='scuba') return tx('x.scuba',{d:fmt(Math.max(0,(p.P-100)/10))});
  if(ex.id==='alt') return tx('x.alt',{h:fmt(Math.max(0,-8*Math.log(p.P/101)),1)});
  if(ex.id==='lab') return tx('x.lab',{T:fmt(clamp(Tw(Math.max(r.pB,0.62)),0,100),1)});
  return tx('x.hosp',{k:fmt(r.pA/21,2)}); }
TB.topic({
id:ID, subj:'chem', ord:36,
hint:["pressure"],
route:[{re:'partial pressure|dalton.?s law|ley de dalton|presi[oó]n parcial|mole fraction|fracci[oó]n molar|collected over water|over water|sobre agua|oxygen mask|mascarilla de ox[ií]geno', kw:'rb', s:10}],
formula:'P = p₁ + p₂ + … · p₁ = x₁ × P',
params:{ P:{l:'p.P',u:'kPa',min:20,max:700,step:1,kind:'pressure'}, x:{l:'p.x',u:'%',min:1,max:100,step:0.1} },
examples:[
  {id:'scuba',set:{P:300,x:21}},
  {id:'alt',set:{P:34,x:21}},
  {id:'hosp',set:{P:101,x:40}},
  {id:'lab',set:{P:101,x:96.8}}
],
calc(p){ const pA=p.P*p.x/100; return {pA,pB:p.P-pA}; },
vals(p,r,ex){ const [A,B]=G[ex.id]||G.scuba;
  return [[tx('v.P'),fmt(p.P)+' kPa'],[tx('v.x',{A}),fmt(p.x,1)+' %'],['p('+A+')',fmt(r.pA)+' kPa'],['p('+B+')',fmt(r.pB)+' kPa'],[tx('v.sum'),fmt(r.pA)+' + '+fmt(r.pB)+' = '+fmt(p.P)+' kPa'],[tx('v.ex'),extra(p,r,ex)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const [A,B]=G[ex.id]||G.scuba, S=(k,v)=>tx('sw.'+k,v), K={'O₂':'O2','N₂':'N2','H₂O':'H2O'}, P=fmt(p.P), pA=fmt(r.pA), pB=fmt(r.pB), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['scuba','alt','hosp','lab'].includes(ex.id)?ex.id:'scuba';
  out.push(S(id)+' '+S('board',{P,x:fmt(p.x,1),a:S('n'+K[A])}));
  out.push(S('idea'));
  out.push(S('parts',{A:S('c'+K[A]),B:S('c'+K[B]),x:fmt(p.x,1),P,pA,pB}));
  let x='';
  if(ex.id==='scuba'){ const d=Math.max(0,(p.P-100)/10); x=(d>0?S('deep',{d:fmt(d)}):S('surf'))+' '+(r.pA>160?S('oxHarm'):S('oxOk')); }
  else if(ex.id==='alt'){ x=p.P>101?S('altHigh'):S(r.pA<21?'altLess':'altRich',{h:fmt(Math.max(0,-8*Math.log(p.P/101)),1),pA}); }
  else if(ex.id==='hosp'){ x=r.pA<21?S('hospLow'):S('hospOk',{k:fmt(r.pA/21,2)}); }
  else { const T=Tw(Math.max(r.pB,0.62)); x=T>100?S('labBoil'):r.pB<0.62?S('labCold'):S('labOk',{T:fmt(T,1)}); }
  out.push(x);
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const [A,B]=G[ex.id]||G.scuba, d=Math.max(0,(p.P-100)/10), h=Math.max(0,-8*Math.log(p.P/101)), T=clamp(Tw(Math.max(r.pB,0.62)),0,100);
  return [tx('t1',{A,B,x:fmt(p.x,1),P:fmt(p.P),pA:fmt(r.pA),pB:fmt(r.pB)}),tx('t2',{pA:fmt(r.pA),pB:fmt(r.pB),P:fmt(p.P)}),
    tx('t3.'+ex.id,{d:fmt(d),h:fmt(h,1),T:fmt(T,1),x:fmt(p.x,1),P:fmt(p.P),pA:fmt(r.pA),pB:fmt(r.pB)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const [A,B]=G[ex.id]||G.scuba, cb=CB[ex.id]||CB.scuba;
  label(c,'P = p('+A+') + p('+B+')',240,26,THEME.gold,19);
  // the example scene (left)
  const sx=20, sy=50, sw=440, sh=440; c.save(); rr(c,sx,sy,sw,sh,14); c.clip();
  if(ex.id==='scuba'){ const g=c.createLinearGradient(0,sy,0,sy+sh); g.addColorStop(0,'#4fc3f7'); g.addColorStop(1,'#0d47a1'); c.fillStyle=g; c.fillRect(sx,sy,sw,sh);
    const dy=sy+120+clamp((p.P-100)/600,0,1)*260+6*Math.sin(t*1.2); c.save(); c.translate(sx+200,dy); c.rotate(-Math.PI/2); person(c,0,0,1.1,'#212121'); c.restore();
    c.fillStyle='#ffca28'; rr(c,sx+150,dy-34,70,18,8); c.fill();
    for(let i=0;i<6;i++){ const u=((t*0.4+i/6)%1); c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=2; c.beginPath(); c.arc(sx+120+6*Math.sin(t*3+i),dy-30-u*(dy-sy-20),4+u*4,0,7); c.stroke(); }
    label(c,extra(p,r,ex),sx+330,dy,'#fff',15); }
  else if(ex.id==='alt'){ c.fillStyle='#90caf9'; c.fillRect(sx,sy,sw,sh); const pk=sy+90+clamp(p.P/101,0,1)*200;
    c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(sx,sy+sh); c.lineTo(sx+220,pk); c.lineTo(sx+sw,sy+sh); c.fill(); c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(sx+220,pk); c.lineTo(sx+180,pk+50); c.lineTo(sx+260,pk+50); c.fill();
    person(c,sx+220,pk+2,0.6,'#d84315'); for(let i=0;i<3;i++){ const u=((t*0.15+i/3)%1); c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(sx+u*(sw+120)-60,sy+40+i*30,40,12,0,0,7); c.fill(); }
    label(c,extra(p,r,ex),sx+330,pk-30,THEME.ink,15); }
  else if(ex.id==='hosp'){ c.fillStyle=THEME.panel; c.fillRect(sx,sy,sw,sh); c.fillStyle='#eceff1'; c.fillRect(sx+60,sy+280,300,40); c.fillStyle='#b0bec5'; c.fillRect(sx+60,sy+320,12,80); c.fillRect(sx+348,sy+320,12,80);
    c.fillStyle='#ffe0b2'; c.beginPath(); c.arc(sx+100,sy+262,22,0,7); c.fill(); c.fillStyle='#81d4fa'; rr(c,sx+120,sy+256,220,26,10); c.fill();
    c.fillStyle='#43a047'; rr(c,sx+380,sy+150,40,200,14); c.fill(); c.fillStyle='#fff'; c.fillRect(sx+390,sy+140,20,12);
    c.strokeStyle='#cfd8dc'; c.lineWidth=4; c.beginPath(); c.moveTo(sx+400,sy+140); c.quadraticCurveTo(sx+300,sy+80,sx+112,sy+246); c.stroke();
    c.fillStyle='rgba(224,247,250,0.8)'; c.beginPath(); c.ellipse(sx+112,sy+256,12,9,0,0,7); c.fill();
    for(let i=0;i<5;i++){ const u=((t*0.5+i/5)%1); c.fillStyle=CA; c.beginPath(); const bx=(1-u)*(1-u)*(sx+400)+2*u*(1-u)*(sx+300)+u*u*(sx+112), by=(1-u)*(1-u)*(sy+140)+2*u*(1-u)*(sy+80)+u*u*(sy+246); c.arc(bx,by,4,0,7); c.fill(); }
    label(c,extra(p,r,ex),sx+220,sy+430,THEME.ink,15); }
  else { c.fillStyle=THEME.panel; c.fillRect(sx,sy,sw,sh); c.fillStyle='rgba(79,195,247,0.5)'; c.fillRect(sx+40,sy+260,360,150); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(sx+40,sy+240,360,170);
    const fill=clamp(0.25+0.6*((t%10)/10),0.25,0.85), lv=t>=999?0.85:fill; c.strokeStyle=THEME.ink; c.strokeRect(sx+170,sy+90,100,280);
    c.fillStyle='rgba(79,195,247,0.5)'; c.fillRect(sx+172,sy+92+260*lv,96,276-260*lv); c.fillStyle='rgba(239,83,80,0.18)'; c.fillRect(sx+172,sy+92,96,260*lv);
    c.strokeStyle='#8d6e63'; c.lineWidth=6; c.beginPath(); c.moveTo(sx+20,sy+200); c.lineTo(sx+120,sy+200); c.lineTo(sx+120,sy+390); c.lineTo(sx+220,sy+390); c.lineTo(sx+220,sy+340); c.stroke();
    for(let i=0;i<5;i++){ const u=((t*0.6+i/5)%1); c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(sx+220+4*Math.sin(t*5+i),sy+340-u*(240*(1-lv)+10),5,0,7); c.stroke(); }
    label(c,extra(p,r,ex),sx+330,sy+60,THEME.ink,15); }
  c.restore();
  // a box of molecules: share x of A, the rest B; more molecules at higher pressure
  const bx=480, by=50, bw=250, bh=300, N=clamp(Math.round(p.P/10),6,60), nA=Math.round(N*p.x/100);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,bx,by,bw,bh,12); c.stroke();
  const tri=k=>{ k=((k%2)+2)%2; return k<1?k:2-k; };
  for(let i=0;i<N;i++){ const u=tri(i*1.236+t*(0.05+0.02*(i%5))), v=tri(i*0.764+0.3+t*(0.06+0.015*(i%7)));
    c.fillStyle=i<nA?CA:cb; c.beginPath(); c.arc(bx+14+u*(bw-28),by+14+v*(bh-28),7,0,7); c.fill(); }
  [[A,CA,bx+50],[B,cb,bx+150]].forEach(([g,col,lx])=>{ c.fillStyle=col; c.beginPath(); c.arc(lx,by+bh+18,7,0,7); c.fill(); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(g,lx+12,by+bh+18); });
  // stacked bar: total pressure split into the two partial pressures
  const gx=810, gw=120, base=478, hT=60+320*clamp(p.P/700,0,1), hA=hT*p.x/100, grow=t>=999?1:clamp((t%8)/2,0.2,1);
  c.fillStyle=CA; c.fillRect(gx,base-hA*grow,gw,hA*grow); c.fillStyle=cb; c.fillRect(gx,base-hT*grow,gw,(hT-hA)*grow);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(gx,base-hT,gw,hT);
  const yA=clamp(base-hA/2,base-hT+40,base-12), yB=Math.min(base-hA-(hT-hA)/2,yA-26);
  label(c,'P = '+fmt(p.P)+' kPa',gx+gw/2,Math.min(base-hT-16,yB-26),THEME.gold,15);
  label(c,'p('+A+') '+fmt(r.pA),gx+gw/2,yA,CA,14); label(c,'p('+B+') '+fmt(r.pB),gx+gw/2,yB,cb,14);
  readout(c,['p('+A+') = '+fmt(p.x,1)+' % × '+fmt(p.P)+' = '+fmt(r.pA)+' kPa','p('+B+') = '+fmt(p.P)+' − '+fmt(r.pA)+' = '+fmt(r.pB)+' kPa'],480,384);
},
problems(p,r,ex){
  const [A,B]=G[ex.id]||G.scuba;
  const cur={from:true,q:tx('q1',{P:fmt(p.P),A,B,x:fmt(p.x,1)}),steps:[tx('s1a',{A,x:fmt(p.x,1),P:fmt(p.P),pA:fmt(r.pA)}),tx('s1b',{B,P:fmt(p.P),pA:fmt(r.pA),pB:fmt(r.pB)})],ans:tx('a1',{A,B,pA:fmt(r.pA),pB:fmt(r.pB)})};
  const d=pick([10,20,30,40]), P2=100+10*d;
  const q2={q:tx('q2',{d}),steps:[`P = 100 + 10 × ${d} = ${P2}`,`0.21 × ${P2} = ${fmt(0.21*P2)}`],ans:fmt(0.21*P2)+' kPa'};
  const w=pick([[20,2.3],[25,3.2],[30,4.2]]), P3=pick([100,101,102]);
  const q3={q:tx('q3',{T:w[0],P:P3,w:w[1]}),steps:[tx('s3a'),`${P3} − ${w[1]} = ${fmt(P3-w[1])}`],ans:fmt(P3-w[1])+' kPa'};
  const m=pick([[3,1,200],[4,1,100],[1,1,150],[2,3,250]]), n=m[0]+m[1];
  const q4={q:tx('q4',{a:m[0],b:m[1],P:m[2]}),steps:[tx('s4a',{b:m[1],n}),`${m[2]} × ${m[1]} ÷ ${n} = ${fmt(m[2]*m[1]/n)}`],ans:fmt(m[2]*m[1]/n)+' kPa'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, id=x.ex.id; let T=null;
  nums.forEach(n=>{ const a=after(x,n);
    if(n.kind==='pressure') setP('P',n.v*n.f);
    else if(!n.kind&&(a.startsWith('%')||starts(a,KW.pct))){ setP('x',n.v); n.kind='used'; }
    else if(n.kind==='angle'||(!n.kind&&(/^(°\s*c|℃|celsius)/.test(a)||starts(a,KW.temp)))){ T=n.v; n.kind=n.kind||'used'; }
    else if(n.kind==='length'||n.u==='km'||(!n.kind&&starts(a,KW.km))){ const h=n.kind==='length'?n.v*n.f:n.v*1000;
      if(id==='alt'||h>=1000){ const P=Math.round(101*Math.exp(-h/8000)); setP('P',P,tx('und.alt',{h:fmt(h),P})); }
      else setP('P',100+10*h,tx('und.depth',{d:fmt(h),P:fmt(100+10*h)}));
      n.kind=n.kind||'used'; } });
  if(T!=null&&id==='lab'){ const P=x.p.P, w=pw(clamp(T,0,100)); setP('x',100*(1-w/P),tx('und.water',{T:fmt(T),w:fmt(w,1)})); } },
tests:[
  ["en","scuba diver 20 m deep breathing air with 21 % oxygen: partial pressure","scuba",{"P":300,"x":21}],
  ["en","air at the top of Everest, 34 kPa: Dalton's law of partial pressures","alt",{"P":34}],
  ["en","hospital oxygen mask giving 40 % oxygen at 101 kPa","hosp",{"x":40,"P":101}],
  ["en","oxygen collected over water in the lab, total pressure 101 kPa","lab",{"P":101}],
  ["es","presión parcial del oxígeno de un buzo a 30 m de profundidad","scuba",{"P":400}],
  ["hi","एवरेस्ट की चोटी पर हवा 34 किलोपास्कल, आंशिक दाब","alt",{"P":34}],
  ["te","ఆసుపత్రిలో ఆక్సిజన్ మాస్క్ 40 % ఆక్సిజన్, పాక్షిక పీడనం","hosp",{"x":40}],
  ["ta","நீரின் மேல் சேகரித்த ஆக்சிஜன், 101 கிலோபாஸ்கல், டால்டன் பகுதி அழுத்த விதி","lab",{"P":101}],
  ["kn","ಸ್ಕೂಬಾ ಮುಳುಗುಗಾರ 20 ಮೀಟರ್ ಆಳದಲ್ಲಿ, ಆಂಶಿಕ ಒತ್ತಡ","scuba",{"P":300}]
],
i18n:{
 en:{
  "sw.nO2":"oxygen","sw.nN2":"nitrogen","sw.nH2O":"water vapour","sw.cO2":"Oxygen","sw.cN2":"Nitrogen","sw.cH2O":"Water vapour","sw.scuba":"A scuba diver breathes air from a tank.","sw.alt":"A climber breathes the thin air on a high mountain.","sw.hosp":"A patient breathes through a hospital oxygen mask.","sw.lab":"In the lab, oxygen is collected in a jar over water, so it picks up water vapour.","sw.board":"On the board: a total pressure of {P} kPa (kilopascals; normal air is about 101 kPa), and {x}% of the gas molecules are {a}.","sw.idea":"In a mix of gases, each gas pushes on the walls as if it were alone. That push is its <b>partial pressure</b>, and all the partial pressures add up to the total (<b>Dalton's law</b>).","sw.parts":"{A}: {x}% × {P} = <b>{pA} kPa</b>. {B}: {P} − {pA} = <b>{pB} kPa</b>. Together: {pA} + {pB} = {P} kPa.","sw.deep":"That pressure means about {d} m under water.","sw.surf":"That is about surface pressure.","sw.oxHarm":"Oxygen above about 160 kPa becomes harmful: this would be dangerous to breathe.","sw.oxOk":"Oxygen is below about 160 kPa, the level where it starts to harm divers.","sw.altHigh":"That is above sea-level pressure, so this is not a mountain: more like a pressurised room.","sw.altLess":"That is about {h} km up. Oxygen is {pA} kPa, compared with about 21 kPa at sea level, so each breath carries less.","sw.altRich":"That is about {h} km up. Oxygen is {pA} kPa, compared with about 21 kPa at sea level: enough, because the gas is rich in oxygen.","sw.hospLow":"That is less oxygen than room air (21 kPa): it would not help a patient.","sw.hospOk":"That is {k} × the oxygen of room air (21 kPa), to help lungs that struggle. Oxygen is a medicine: only as a doctor says.","sw.labBoil":"That much water vapour would mean the water is boiling: not a normal lab set-up.","sw.labCold":"That is less water vapour than even ice-cold water gives off.","sw.labOk":"That much water vapour matches water at about {T} °C. Subtract it to get the dry oxygen.","sw.try":"Try it: drag the total pressure and watch both partial pressures grow or shrink together.",
  "name":"Dalton's Law of Partial Pressures","short":"P = p₁ + p₂ + …",
  "fsub":"in a mixture each gas pushes as if it were alone; its partial pressure is its share of the molecules times the total pressure, and the partial pressures add up to the total",
  "idea":"Gas molecules hardly notice each other, so in air the nitrogen and the oxygen each press on the walls on their own. Oxygen is about 21 % of the molecules, so it gives about 21 % of the pressure. What your body, a fire or a reaction feels is the partial pressure of the gas it uses, not the total.",
  "p.P":"total pressure","p.x":"share of gas A",
  "ex.scuba":"🤿 Scuba diver breathing air","ex.alt":"🏔️ Thin air on a high mountain","ex.hosp":"🏥 Hospital oxygen mask","ex.lab":"🧪 Gas collected over water (lab)",
  "v.P":"total pressure","v.x":"share of {A}","v.sum":"sum of partial pressures","v.ex":"here",
  "x.scuba":"depth ≈ {d} m","x.alt":"height ≈ {h} km","x.hosp":"{k}× the oxygen of room air","x.lab":"water ≈ {T} °C",
  "t1":"Each gas pushes as if it were alone: p({A}) = {x} % × {P} = {pA} kPa and p({B}) = {pB} kPa.",
  "t2":"Add them back: {pA} + {pB} = {P} kPa, the total pressure. That is Dalton's law.",
  "t3.scuba":"At about {d} m deep, oxygen in the air is {pA} kPa. Above about 160 kPa oxygen becomes harmful, so deep divers use special gas mixes.",
  "t3.alt":"At {P} kPa (about {h} km up) oxygen is only {pA} kPa instead of 21 kPa at sea level, so every breath carries less oxygen.",
  "t3.hosp":"A {x} % oxygen mask gives {pA} kPa of oxygen, compared with 21 kPa from room air, to help a patient whose lungs struggle.",
  "t3.lab":"The water vapour ({pB} kPa) matches water at about {T} °C; subtract it from the total to get the pressure of the dry gas.",
  "t4.scuba":"Ask: at what depth would the oxygen in air reach 160 kPa? (0.21 × P = 160 gives P ≈ 760 kPa, about 66 m down.)",
  "t4.alt":"Climbers on the highest peaks often carry oxygen; aeroplane cabins are pressurised to about 75–80 kPa so passengers get enough oxygen.",
  "t4.hosp":"Oxygen makes things burn fiercely: no flames or smoking near hospital oxygen. Doctors set the % to keep the patient's blood oxygen in a safe range.",
  "t4.lab":"A gas jar filled over water holds the gas and water vapour together, so p(gas) = P(total) − p(water). Tables give p(water) at each temperature.",
  "q1":"On the board: the total pressure is {P} kPa and {A} is {x} % of the molecules. Find the partial pressures of {A} and {B}.",
  "s1a":"p({A}) = {x} % of {P} = {pA} kPa",
  "s1b":"p({B}) = {P} − {pA} = {pB} kPa",
  "a1":"p({A}) = {pA} kPa and p({B}) = {pB} kPa",
  "q2":"A diver at {d} m breathes air (21 % oxygen). The pressure there is 100 + 10 × depth in kPa. What is the partial pressure of oxygen?",
  "q3":"Oxygen is collected over water at {T} °C. The total pressure is {P} kPa and water vapour at {T} °C is {w} kPa. What is the pressure of the dry oxygen?",
  "s3a":"p(gas) = P(total) − p(water)",
  "q4":"A tank holds {a} mol of nitrogen and {b} mol of oxygen at a total pressure of {P} kPa. What is the partial pressure of oxygen?",
  "s4a":"share of oxygen = {b} ÷ {n}",
  "und.depth":"{d} m deep → P = {P} kPa","und.alt":"{h} m up → P ≈ {P} kPa","und.water":"water at {T} °C → {w} kPa of vapour"
 },
 es:{
  "sw.nO2":"oxígeno","sw.nN2":"nitrógeno","sw.nH2O":"vapor de agua","sw.cO2":"Oxígeno","sw.cN2":"Nitrógeno","sw.cH2O":"Vapor de agua","sw.scuba":"Un buceador respira aire de una botella.","sw.alt":"Una escaladora respira el aire enrarecido de una montaña alta.","sw.hosp":"Un paciente respira por una mascarilla de oxígeno del hospital.","sw.lab":"En el laboratorio se recoge oxígeno en un frasco sobre agua, así que se mezcla con vapor de agua.","sw.board":"En la pizarra: una presión total de {P} kPa (kilopascales; el aire normal tiene unos 101 kPa), y el {x}% de las moléculas de gas son de {a}.","sw.idea":"En una mezcla de gases, cada gas empuja las paredes como si estuviera solo. Ese empuje es su <b>presión parcial</b>, y todas las presiones parciales suman la total (<b>ley de Dalton</b>).","sw.parts":"{A}: {x}% × {P} = <b>{pA} kPa</b>. {B}: {P} − {pA} = <b>{pB} kPa</b>. Juntos: {pA} + {pB} = {P} kPa.","sw.deep":"Esa presión equivale a unos {d} m bajo el agua.","sw.surf":"Eso es más o menos la presión de la superficie.","sw.oxHarm":"El oxígeno por encima de unos 160 kPa se vuelve dañino: sería peligroso respirarlo.","sw.oxOk":"El oxígeno está por debajo de unos 160 kPa, el nivel en que empieza a dañar a los buceadores.","sw.altHigh":"Eso es más que la presión a nivel del mar, así que no es una montaña: es más bien una sala presurizada.","sw.altLess":"Eso corresponde a unos {h} km de altura. El oxígeno está a {pA} kPa, frente a unos 21 kPa a nivel del mar, así que cada respiración lleva menos.","sw.altRich":"Eso corresponde a unos {h} km de altura. El oxígeno está a {pA} kPa, frente a unos 21 kPa a nivel del mar: suficiente, porque el gas es rico en oxígeno.","sw.hospLow":"Eso es menos oxígeno que el del aire de la habitación (21 kPa): no ayudaría a un paciente.","sw.hospOk":"Eso es {k} × el oxígeno del aire de la habitación (21 kPa), para ayudar a unos pulmones con problemas. El oxígeno es un medicamento: solo como diga el médico.","sw.labBoil":"Tanto vapor de agua significaría que el agua está hirviendo: no es un montaje normal de laboratorio.","sw.labCold":"Eso es menos vapor de agua del que suelta incluso el agua helada.","sw.labOk":"Esa cantidad de vapor de agua corresponde a agua a unos {T} °C. Réstala para obtener el oxígeno seco.","sw.try":"Pruébalo: arrastra la presión total y mira cómo las dos presiones parciales suben o bajan juntas.",
  "name":"Ley de Dalton de las presiones parciales","short":"P = p₁ + p₂ + …",
  "fsub":"en una mezcla cada gas empuja como si estuviera solo; su presión parcial es su fracción de moléculas por la presión total, y las presiones parciales suman la total",
  "idea":"Las moléculas de un gas casi no se notan entre sí, así que en el aire el nitrógeno y el oxígeno presionan las paredes cada uno por su cuenta. El oxígeno es cerca del 21 % de las moléculas, así que aporta cerca del 21 % de la presión. Lo que nota tu cuerpo, un fuego o una reacción es la presión parcial del gas que usa, no la total.",
  "p.P":"presión total","p.x":"fracción del gas A",
  "ex.scuba":"🤿 Buzo respirando aire","ex.alt":"🏔️ Aire enrarecido en una montaña alta","ex.hosp":"🏥 Mascarilla de oxígeno en el hospital","ex.lab":"🧪 Gas recogido sobre agua (laboratorio)",
  "v.P":"presión total","v.x":"fracción de {A}","v.sum":"suma de presiones parciales","v.ex":"aquí",
  "x.scuba":"profundidad ≈ {d} m","x.alt":"altura ≈ {h} km","x.hosp":"{k} veces el oxígeno del aire","x.lab":"agua ≈ {T} °C",
  "t1":"Cada gas empuja como si estuviera solo: p({A}) = {x} % × {P} = {pA} kPa y p({B}) = {pB} kPa.",
  "t2":"Súmalas: {pA} + {pB} = {P} kPa, la presión total. Esa es la ley de Dalton.",
  "t3.scuba":"A unos {d} m de profundidad, el oxígeno del aire está a {pA} kPa. Por encima de unos 160 kPa el oxígeno se vuelve dañino, por eso los buzos profundos usan mezclas especiales.",
  "t3.alt":"A {P} kPa (unos {h} km de altura) el oxígeno está solo a {pA} kPa en vez de 21 kPa a nivel del mar: cada respiración lleva menos oxígeno.",
  "t3.hosp":"Una mascarilla con {x} % de oxígeno da {pA} kPa de oxígeno, frente a 21 kPa del aire, para ayudar a un paciente cuyos pulmones no rinden.",
  "t3.lab":"El vapor de agua ({pB} kPa) corresponde a agua a unos {T} °C; réstalo del total para obtener la presión del gas seco.",
  "t4.scuba":"Pregunta: ¿a qué profundidad llegaría el oxígeno del aire a 160 kPa? (0.21 × P = 160 da P ≈ 760 kPa, unos 66 m.)",
  "t4.alt":"Los escaladores de las cumbres más altas suelen llevar oxígeno; las cabinas de los aviones se presurizan a unos 75–80 kPa para que los pasajeros tengan suficiente oxígeno.",
  "t4.hosp":"El oxígeno hace que todo arda con fuerza: nada de llamas ni cigarrillos cerca del oxígeno del hospital. Los médicos ajustan el % para mantener el oxígeno en sangre en un rango seguro.",
  "t4.lab":"Un frasco llenado sobre agua guarda el gas y el vapor de agua juntos, así que p(gas) = P(total) − p(agua). Las tablas dan p(agua) a cada temperatura.",
  "q1":"En la pizarra: la presión total es {P} kPa y el {A} es el {x} % de las moléculas. Halla las presiones parciales del {A} y del {B}.",
  "s1a":"p({A}) = {x} % de {P} = {pA} kPa",
  "s1b":"p({B}) = {P} − {pA} = {pB} kPa",
  "a1":"p({A}) = {pA} kPa y p({B}) = {pB} kPa",
  "q2":"Un buzo a {d} m respira aire (21 % de oxígeno). Allí la presión es 100 + 10 × profundidad, en kPa. ¿Cuál es la presión parcial del oxígeno?",
  "q3":"Se recoge oxígeno sobre agua a {T} °C. La presión total es {P} kPa y el vapor de agua a {T} °C es {w} kPa. ¿Cuál es la presión del oxígeno seco?",
  "s3a":"p(gas) = P(total) − p(agua)",
  "q4":"Un tanque tiene {a} mol de nitrógeno y {b} mol de oxígeno a una presión total de {P} kPa. ¿Cuál es la presión parcial del oxígeno?",
  "s4a":"fracción de oxígeno = {b} ÷ {n}",
  "und.depth":"{d} m de profundidad → P = {P} kPa","und.alt":"{h} m de altura → P ≈ {P} kPa","und.water":"agua a {T} °C → {w} kPa de vapor"
 },
 hi:{
  "sw.nO2":"ऑक्सीजन","sw.nN2":"नाइट्रोजन","sw.nH2O":"जलवाष्प","sw.cO2":"ऑक्सीजन","sw.cN2":"नाइट्रोजन","sw.cH2O":"जलवाष्प","sw.scuba":"एक स्कूबा गोताखोर टंकी से हवा लेता है।","sw.alt":"एक पर्वतारोही ऊँचे पहाड़ की पतली हवा में साँस लेता है।","sw.hosp":"एक मरीज़ अस्पताल के ऑक्सीजन मास्क से साँस लेता है।","sw.lab":"प्रयोगशाला में ऑक्सीजन पानी के ऊपर एक जार में इकट्ठी की जाती है, इसलिए उसमें जलवाष्प मिल जाती है।","sw.board":"बोर्ड पर: कुल दाब {P} kPa (किलोपास्कल; सामान्य हवा लगभग 101 kPa है), और गैस के {x}% अणु इस गैस के हैं: {a}।","sw.idea":"गैसों के मिश्रण में हर गैस दीवारों पर ऐसे दबाव डालती है मानो वह अकेली हो। यह दबाव उसका <b>आंशिक दाब</b> है, और सारे आंशिक दाब मिलकर कुल दाब बनाते हैं (<b>डाल्टन का नियम</b>)।","sw.parts":"{A}: {x}% × {P} = <b>{pA} kPa</b>। {B}: {P} − {pA} = <b>{pB} kPa</b>। दोनों मिलाकर: {pA} + {pB} = {P} kPa।","sw.deep":"इस दाब का अर्थ है पानी के नीचे लगभग {d} m।","sw.surf":"यह लगभग सतह का दाब है।","sw.oxHarm":"लगभग 160 kPa से ऊपर ऑक्सीजन हानिकारक हो जाती है: इसमें साँस लेना ख़तरनाक होगा।","sw.oxOk":"ऑक्सीजन लगभग 160 kPa से नीचे है, जिस स्तर पर वह गोताखोरों को नुकसान पहुँचाने लगती है।","sw.altHigh":"यह समुद्र तल के दाब से ज़्यादा है, इसलिए यह पहाड़ नहीं: यह दाब वाले कमरे जैसा है।","sw.altLess":"यह लगभग {h} km की ऊँचाई है। ऑक्सीजन {pA} kPa है, जबकि समुद्र तल पर लगभग 21 kPa होती है, इसलिए हर साँस में कम ऑक्सीजन आती है।","sw.altRich":"यह लगभग {h} km की ऊँचाई है। ऑक्सीजन {pA} kPa है, जबकि समुद्र तल पर लगभग 21 kPa होती है: इतनी काफ़ी है, क्योंकि गैस में ऑक्सीजन भरपूर है।","sw.hospLow":"यह कमरे की हवा (21 kPa) से भी कम ऑक्सीजन है: इससे मरीज़ को मदद नहीं मिलेगी।","sw.hospOk":"यह कमरे की हवा (21 kPa) की ऑक्सीजन का {k} गुना है, ताकि कमज़ोर फेफड़ों को मदद मिले। ऑक्सीजन एक दवा है: केवल डॉक्टर के कहे अनुसार।","sw.labBoil":"इतनी जलवाष्प का मतलब होगा कि पानी उबल रहा है: यह प्रयोगशाला की सामान्य व्यवस्था नहीं।","sw.labCold":"यह उतनी जलवाष्प से भी कम है जितनी बर्फ़ जैसा ठंडा पानी देता है।","sw.labOk":"इतनी जलवाष्प लगभग {T} °C के पानी से मेल खाती है। सूखी ऑक्सीजन पाने के लिए इसे घटाइए।","sw.try":"करके देखिए: कुल दाब खिसकाइए और दोनों आंशिक दाबों को साथ-साथ बढ़ते या घटते देखिए।",
  "name":"डाल्टन का आंशिक दाब का नियम","short":"P = p₁ + p₂ + …",
  "fsub":"मिश्रण में हर गैस ऐसे दबाती है मानो वह अकेली हो; उसका आंशिक दाब = अणुओं में उसका हिस्सा × कुल दाब, और सभी आंशिक दाब जुड़कर कुल दाब बनाते हैं",
  "idea":"गैस के अणु एक-दूसरे पर लगभग ध्यान नहीं देते, इसलिए हवा में नाइट्रोजन और ऑक्सीजन दीवारों पर अलग-अलग दाब डालती हैं। ऑक्सीजन अणुओं का लगभग 21 % है, इसलिए दाब का भी लगभग 21 % देती है। शरीर, आग या अभिक्रिया उसी गैस का आंशिक दाब महसूस करते हैं जिसे वे उपयोग करते हैं, कुल दाब नहीं।",
  "p.P":"कुल दाब","p.x":"गैस A का हिस्सा",
  "ex.scuba":"🤿 हवा में साँस लेता स्कूबा गोताखोर","ex.alt":"🏔️ ऊँचे पहाड़ पर विरल हवा","ex.hosp":"🏥 अस्पताल का ऑक्सीजन मास्क","ex.lab":"🧪 पानी के ऊपर एकत्र गैस (प्रयोगशाला)",
  "v.P":"कुल दाब","v.x":"{A} का हिस्सा","v.sum":"आंशिक दाबों का योग","v.ex":"यहाँ",
  "x.scuba":"गहराई ≈ {d} मी","x.alt":"ऊँचाई ≈ {h} किमी","x.hosp":"कमरे की हवा से {k} गुना ऑक्सीजन","x.lab":"पानी ≈ {T} °C",
  "t1":"हर गैस अकेली होने की तरह दबाती है: p({A}) = {x} % × {P} = {pA} kPa और p({B}) = {pB} kPa।",
  "t2":"इन्हें जोड़ें: {pA} + {pB} = {P} kPa, यही कुल दाब है। यही डाल्टन का नियम है।",
  "t3.scuba":"लगभग {d} मी गहराई पर हवा की ऑक्सीजन {pA} kPa है। लगभग 160 kPa से ऊपर ऑक्सीजन हानिकारक हो जाती है, इसलिए गहरे गोताखोर विशेष गैस मिश्रण लेते हैं।",
  "t3.alt":"{P} kPa पर (लगभग {h} किमी ऊँचाई) ऑक्सीजन समुद्र तल के 21 kPa की जगह केवल {pA} kPa है, इसलिए हर साँस में कम ऑक्सीजन जाती है।",
  "t3.hosp":"{x} % ऑक्सीजन वाला मास्क {pA} kPa ऑक्सीजन देता है, जबकि कमरे की हवा 21 kPa देती है; इससे कमज़ोर फेफड़ों वाले रोगी को मदद मिलती है।",
  "t3.lab":"जलवाष्प ({pB} kPa) लगभग {T} °C के पानी से मेल खाती है; शुष्क गैस का दाब पाने के लिए इसे कुल से घटाएँ।",
  "t4.scuba":"पूछें: किस गहराई पर हवा की ऑक्सीजन 160 kPa तक पहुँचेगी? (0.21 × P = 160 से P ≈ 760 kPa, लगभग 66 मी नीचे।)",
  "t4.alt":"सबसे ऊँची चोटियों पर पर्वतारोही अक्सर ऑक्सीजन साथ ले जाते हैं; हवाई जहाज़ के केबिन में लगभग 75–80 kPa दाब रखा जाता है ताकि यात्रियों को पर्याप्त ऑक्सीजन मिले।",
  "t4.hosp":"ऑक्सीजन में चीज़ें तेज़ी से जलती हैं: अस्पताल की ऑक्सीजन के पास आग या धूम्रपान नहीं। डॉक्टर % ऐसा रखते हैं कि रोगी के रक्त की ऑक्सीजन सुरक्षित सीमा में रहे।",
  "t4.lab":"पानी के ऊपर भरे गैस-जार में गैस और जलवाष्प साथ होते हैं, इसलिए p(गैस) = P(कुल) − p(पानी)। सारणियाँ हर ताप पर p(पानी) देती हैं।",
  "q1":"बोर्ड पर: कुल दाब {P} kPa है और अणुओं में {A} का हिस्सा {x} % है। {A} और {B} के आंशिक दाब ज्ञात करें।",
  "s1a":"p({A}) = {P} का {x} % = {pA} kPa",
  "s1b":"p({B}) = {P} − {pA} = {pB} kPa",
  "a1":"p({A}) = {pA} kPa और p({B}) = {pB} kPa",
  "q2":"{d} मी गहराई पर एक गोताखोर हवा (21 % ऑक्सीजन) में साँस लेता है। वहाँ दाब = 100 + 10 × गहराई (kPa)। ऑक्सीजन का आंशिक दाब कितना है?",
  "q3":"{T} °C पर पानी के ऊपर ऑक्सीजन एकत्र की गई। कुल दाब {P} kPa है और {T} °C पर जलवाष्प {w} kPa है। शुष्क ऑक्सीजन का दाब कितना है?",
  "s3a":"p(गैस) = P(कुल) − p(पानी)",
  "q4":"एक टंकी में {a} मोल नाइट्रोजन और {b} मोल ऑक्सीजन है, कुल दाब {P} kPa। ऑक्सीजन का आंशिक दाब कितना है?",
  "s4a":"ऑक्सीजन का हिस्सा = {b} ÷ {n}",
  "und.depth":"{d} मी गहराई → P = {P} kPa","und.alt":"{h} मी ऊँचाई → P ≈ {P} kPa","und.water":"{T} °C का पानी → {w} kPa वाष्प"
 },
 te:{
  "sw.nO2":"ఆక్సిజన్","sw.nN2":"నైట్రోజన్","sw.nH2O":"నీటి ఆవిరి","sw.cO2":"ఆక్సిజన్","sw.cN2":"నైట్రోజన్","sw.cH2O":"నీటి ఆవిరి","sw.scuba":"ఒక స్కూబా డైవర్ ట్యాంక్ నుంచి గాలి పీలుస్తాడు.","sw.alt":"ఒక పర్వతారోహకుడు ఎత్తైన పర్వతంపై పలుచని గాలి పీలుస్తాడు.","sw.hosp":"ఒక రోగి ఆసుపత్రి ఆక్సిజన్ మాస్క్ ద్వారా శ్వాస తీసుకుంటాడు.","sw.lab":"ప్రయోగశాలలో ఆక్సిజన్‌ను నీటి పైన ఒక జాడీలో సేకరిస్తారు, కాబట్టి అందులో నీటి ఆవిరి కలుస్తుంది.","sw.board":"బోర్డుపై: మొత్తం పీడనం {P} kPa (కిలోపాస్కల్; సాధారణ గాలి సుమారు 101 kPa), వాయు అణువుల్లో {x}% ఈ వాయువువి: {a}.","sw.idea":"వాయువుల మిశ్రమంలో ప్రతి వాయువు తాను ఒక్కటే ఉన్నట్లు గోడలపై నెడుతుంది. ఆ నెట్టుడే దాని <b>పాక్షిక పీడనం</b>, అన్ని పాక్షిక పీడనాలు కలిస్తే మొత్తం పీడనం (<b>డాల్టన్ నియమం</b>).","sw.parts":"{A}: {x}% × {P} = <b>{pA} kPa</b>. {B}: {P} − {pA} = <b>{pB} kPa</b>. కలిపి: {pA} + {pB} = {P} kPa.","sw.deep":"ఆ పీడనం అంటే నీటి కింద సుమారు {d} m.","sw.surf":"అది సుమారు ఉపరితల పీడనం.","sw.oxHarm":"సుమారు 160 kPa కంటే ఎక్కువైతే ఆక్సిజన్ హానికరం: దీన్ని పీల్చడం ప్రమాదకరం.","sw.oxOk":"ఆక్సిజన్ సుమారు 160 kPa కంటే తక్కువ ఉంది; ఆ స్థాయి దాటితే అది డైవర్లకు హాని చేయడం మొదలుపెడుతుంది.","sw.altHigh":"ఇది సముద్ర మట్ట పీడనం కంటే ఎక్కువ, కాబట్టి ఇది పర్వతం కాదు: పీడనం పెంచిన గది లాంటిది.","sw.altLess":"అది సుమారు {h} km ఎత్తు. ఆక్సిజన్ {pA} kPa, సముద్ర మట్టం వద్ద సుమారు 21 kPa తో పోలిస్తే, కాబట్టి ప్రతి శ్వాసలో తక్కువ ఆక్సిజన్ వస్తుంది.","sw.altRich":"అది సుమారు {h} km ఎత్తు. ఆక్సిజన్ {pA} kPa, సముద్ర మట్టం వద్ద సుమారు 21 kPa తో పోలిస్తే: ఇది సరిపోతుంది, ఎందుకంటే వాయువులో ఆక్సిజన్ ఎక్కువ.","sw.hospLow":"ఇది గది గాలి (21 kPa) కంటే తక్కువ ఆక్సిజన్: రోగికి సహాయపడదు.","sw.hospOk":"ఇది గది గాలి (21 kPa) ఆక్సిజన్‌కు {k} రెట్లు, ఇబ్బంది పడే ఊపిరితిత్తులకు సహాయంగా. ఆక్సిజన్ ఒక మందు: వైద్యులు చెప్పినట్లు మాత్రమే.","sw.labBoil":"అంత నీటి ఆవిరి అంటే నీరు మరుగుతోందని అర్థం: ఇది సాధారణ ప్రయోగశాల ఏర్పాటు కాదు.","sw.labCold":"మంచులా చల్లని నీరు విడుదల చేసే నీటి ఆవిరి కంటే కూడా ఇది తక్కువ.","sw.labOk":"అంత నీటి ఆవిరి సుమారు {T} °C వద్ద ఉన్న నీటికి సరిపోతుంది. పొడి ఆక్సిజన్ కోసం దీన్ని తీసివేయండి.","sw.try":"ప్రయత్నించండి: మొత్తం పీడనాన్ని లాగి, రెండు పాక్షిక పీడనాలు కలిసి పెరగడం లేదా తగ్గడం చూడండి.",
  "name":"డాల్టన్ పాక్షిక పీడనాల నియమం","short":"P = p₁ + p₂ + …",
  "fsub":"మిశ్రమంలో ప్రతి వాయువు ఒంటరిగా ఉన్నట్లే నొక్కుతుంది; దాని పాక్షిక పీడనం = అణువుల్లో దాని వాటా × మొత్తం పీడనం, అన్ని పాక్షిక పీడనాలు కలిపితే మొత్తం పీడనం",
  "idea":"వాయు అణువులు ఒకదాన్నొకటి దాదాపు పట్టించుకోవు; కాబట్టి గాలిలో నైట్రోజన్, ఆక్సిజన్ గోడలపై వేర్వేరుగా పీడనం కలిగిస్తాయి. ఆక్సిజన్ అణువుల్లో సుమారు 21 %, కాబట్టి పీడనంలోనూ సుమారు 21 %. శరీరం, మంట లేదా చర్య తాను వాడే వాయువు పాక్షిక పీడనాన్నే గ్రహిస్తాయి, మొత్తాన్ని కాదు.",
  "p.P":"మొత్తం పీడనం","p.x":"వాయువు A వాటా",
  "ex.scuba":"🤿 గాలి పీల్చే స్కూబా డైవర్","ex.alt":"🏔️ ఎత్తైన పర్వతంపై పలుచని గాలి","ex.hosp":"🏥 ఆసుపత్రి ఆక్సిజన్ మాస్క్","ex.lab":"🧪 నీటిపై సేకరించిన వాయువు (ప్రయోగశాల)",
  "v.P":"మొత్తం పీడనం","v.x":"{A} వాటా","v.sum":"పాక్షిక పీడనాల మొత్తం","v.ex":"ఇక్కడ",
  "x.scuba":"లోతు ≈ {d} మీ","x.alt":"ఎత్తు ≈ {h} కి.మీ","x.hosp":"గది గాలి కంటే {k} రెట్లు ఆక్సిజన్","x.lab":"నీరు ≈ {T} °C",
  "t1":"ప్రతి వాయువు ఒంటరిగా ఉన్నట్లే నొక్కుతుంది: p({A}) = {x} % × {P} = {pA} kPa, p({B}) = {pB} kPa.",
  "t2":"వాటిని కలపండి: {pA} + {pB} = {P} kPa, ఇదే మొత్తం పీడనం. ఇదే డాల్టన్ నియమం.",
  "t3.scuba":"సుమారు {d} మీ లోతులో గాలిలోని ఆక్సిజన్ {pA} kPa. సుమారు 160 kPa దాటితే ఆక్సిజన్ హానికరం, అందుకే లోతుకు వెళ్లే డైవర్లు ప్రత్యేక వాయు మిశ్రమాలు వాడతారు.",
  "t3.alt":"{P} kPa వద్ద (సుమారు {h} కి.మీ ఎత్తు) ఆక్సిజన్ సముద్ర మట్టం వద్ది 21 kPa బదులు {pA} kPa మాత్రమే; ప్రతి శ్వాసలో తక్కువ ఆక్సిజన్.",
  "t3.hosp":"{x} % ఆక్సిజన్ మాస్క్ {pA} kPa ఆక్సిజన్ ఇస్తుంది; గది గాలి 21 kPa మాత్రమే. ఊపిరితిత్తులు బలహీనంగా ఉన్న రోగికి ఇది సహాయం.",
  "t3.lab":"నీటి ఆవిరి ({pB} kPa) సుమారు {T} °C నీటికి సరిపోతుంది; పొడి వాయువు పీడనం కోసం దీన్ని మొత్తం నుంచి తీసివేయండి.",
  "t4.scuba":"అడగండి: ఏ లోతులో గాలిలోని ఆక్సిజన్ 160 kPa అవుతుంది? (0.21 × P = 160 నుంచి P ≈ 760 kPa, సుమారు 66 మీ లోతు.)",
  "t4.alt":"ఎత్తైన శిఖరాలు ఎక్కేవారు తరచూ ఆక్సిజన్ తీసుకెళ్తారు; విమాన క్యాబిన్‌లో సుమారు 75–80 kPa పీడనం ఉంచుతారు, ప్రయాణికులకు సరిపడా ఆక్సిజన్ కోసం.",
  "t4.hosp":"ఆక్సిజన్‌లో వస్తువులు తీవ్రంగా మండుతాయి: ఆసుపత్రి ఆక్సిజన్ దగ్గర మంటలు, ధూమపానం వద్దు. రోగి రక్తంలో ఆక్సిజన్ సురక్షిత పరిధిలో ఉండేలా వైద్యులు % ను నియంత్రిస్తారు.",
  "t4.lab":"నీటిపై నింపిన వాయు జాడీలో వాయువు, నీటి ఆవిరి కలిసి ఉంటాయి; కాబట్టి p(వాయువు) = P(మొత్తం) − p(నీరు). పట్టికలు ప్రతి ఉష్ణోగ్రతకు p(నీరు) ఇస్తాయి.",
  "q1":"బోర్డుపై: మొత్తం పీడనం {P} kPa, అణువుల్లో {A} వాటా {x} %. {A}, {B} ల పాక్షిక పీడనాలు కనుగొనండి.",
  "s1a":"p({A}) = {P} లో {x} % = {pA} kPa",
  "s1b":"p({B}) = {P} − {pA} = {pB} kPa",
  "a1":"p({A}) = {pA} kPa, p({B}) = {pB} kPa",
  "q2":"{d} మీ లోతులో ఒక డైవర్ గాలి (21 % ఆక్సిజన్) పీలుస్తాడు. అక్కడ పీడనం = 100 + 10 × లోతు (kPa). ఆక్సిజన్ పాక్షిక పీడనం ఎంత?",
  "q3":"{T} °C వద్ద నీటిపై ఆక్సిజన్ సేకరించారు. మొత్తం పీడనం {P} kPa, {T} °C వద్ద నీటి ఆవిరి {w} kPa. పొడి ఆక్సిజన్ పీడనం ఎంత?",
  "s3a":"p(వాయువు) = P(మొత్తం) − p(నీరు)",
  "q4":"ఒక ట్యాంకులో {a} మోల్ నైట్రోజన్, {b} మోల్ ఆక్సిజన్ ఉన్నాయి; మొత్తం పీడనం {P} kPa. ఆక్సిజన్ పాక్షిక పీడనం ఎంత?",
  "s4a":"ఆక్సిజన్ వాటా = {b} ÷ {n}",
  "und.depth":"{d} మీ లోతు → P = {P} kPa","und.alt":"{h} మీ ఎత్తు → P ≈ {P} kPa","und.water":"{T} °C నీరు → {w} kPa ఆవిరి"
 },
 ta:{
  "sw.nO2":"ஆக்சிஜன்","sw.nN2":"நைட்ரஜன்","sw.nH2O":"நீராவி","sw.cO2":"ஆக்சிஜன்","sw.cN2":"நைட்ரஜன்","sw.cH2O":"நீராவி","sw.scuba":"ஒரு ஸ்கூபா நீச்சல் வீரர் தொட்டியிலிருந்து காற்றைச் சுவாசிக்கிறார்.","sw.alt":"ஒரு மலையேறி உயரமான மலையில் மெல்லிய காற்றைச் சுவாசிக்கிறார்.","sw.hosp":"ஒரு நோயாளி மருத்துவமனை ஆக்சிஜன் முகமூடி வழியாகச் சுவாசிக்கிறார்.","sw.lab":"ஆய்வகத்தில் ஆக்சிஜன் நீரின் மேல் ஒரு ஜாடியில் சேகரிக்கப்படுகிறது, எனவே அதில் நீராவி கலக்கிறது.","sw.board":"பலகையில்: மொத்த அழுத்தம் {P} kPa (கிலோபாஸ்கல்; சாதாரண காற்று சுமார் 101 kPa), வாயு மூலக்கூறுகளில் {x}% இந்த வாயு: {a}.","sw.idea":"வாயுக் கலவையில் ஒவ்வொரு வாயுவும் தான் மட்டும் இருப்பது போலச் சுவர்களில் தள்ளுகிறது. அந்தத் தள்ளுதலே அதன் <b>பகுதி அழுத்தம்</b>; எல்லாப் பகுதி அழுத்தங்களும் சேர்ந்து மொத்தம் ஆகின்றன (<b>டால்டன் விதி</b>).","sw.parts":"{A}: {x}% × {P} = <b>{pA} kPa</b>. {B}: {P} − {pA} = <b>{pB} kPa</b>. சேர்த்து: {pA} + {pB} = {P} kPa.","sw.deep":"அந்த அழுத்தம் என்றால் நீருக்கடியில் சுமார் {d} m.","sw.surf":"அது சுமார் மேற்பரப்பு அழுத்தம்.","sw.oxHarm":"சுமார் 160 kPa க்கு மேல் ஆக்சிஜன் தீங்கானது: இதைச் சுவாசிப்பது ஆபத்தானது.","sw.oxOk":"ஆக்சிஜன் சுமார் 160 kPa க்குக் கீழே உள்ளது; அந்த நிலையைத் தாண்டினால் அது நீச்சல் வீரர்களுக்குத் தீங்கு செய்யத் தொடங்கும்.","sw.altHigh":"இது கடல் மட்ட அழுத்தத்தை விட அதிகம், எனவே இது மலை அல்ல: அழுத்தம் ஏற்றிய அறை போன்றது.","sw.altLess":"அது சுமார் {h} km உயரம். ஆக்சிஜன் {pA} kPa, கடல் மட்டத்தில் சுமார் 21 kPa உடன் ஒப்பிட, எனவே ஒவ்வொரு மூச்சிலும் குறைவான ஆக்சிஜன்.","sw.altRich":"அது சுமார் {h} km உயரம். ஆக்சிஜன் {pA} kPa, கடல் மட்டத்தில் சுமார் 21 kPa உடன் ஒப்பிட: இது போதும், ஏனெனில் வாயுவில் ஆக்சிஜன் நிறைந்துள்ளது.","sw.hospLow":"இது அறைக் காற்றை (21 kPa) விடக் குறைவான ஆக்சிஜன்: நோயாளிக்கு உதவாது.","sw.hospOk":"இது அறைக் காற்றின் (21 kPa) ஆக்சிஜனின் {k} மடங்கு, சிரமப்படும் நுரையீரலுக்கு உதவ. ஆக்சிஜன் ஒரு மருந்து: மருத்துவர் சொல்லும்படி மட்டுமே.","sw.labBoil":"அவ்வளவு நீராவி என்றால் நீர் கொதிக்கிறது என்று பொருள்: இது சாதாரண ஆய்வக அமைப்பு அல்ல.","sw.labCold":"பனிக்கட்டி போலக் குளிர்ந்த நீர் வெளியிடும் நீராவியை விடவும் இது குறைவு.","sw.labOk":"அவ்வளவு நீராவி சுமார் {T} °C நீருக்குப் பொருந்துகிறது. உலர்ந்த ஆக்சிஜனைப் பெற இதைக் கழியுங்கள்.","sw.try":"முயன்று பாருங்கள்: மொத்த அழுத்தத்தை இழுத்து, இரண்டு பகுதி அழுத்தங்களும் சேர்ந்து கூடுவதையோ குறைவதையோ பாருங்கள்.",
  "name":"டால்டனின் பகுதி அழுத்த விதி","short":"P = p₁ + p₂ + …",
  "fsub":"கலவையில் ஒவ்வொரு வாயுவும் தனியாக இருப்பதுபோல் அழுத்துகிறது; அதன் பகுதி அழுத்தம் = மூலக்கூறுகளில் அதன் பங்கு × மொத்த அழுத்தம்; பகுதி அழுத்தங்களின் கூடுதல் மொத்த அழுத்தம்",
  "idea":"வாயு மூலக்கூறுகள் ஒன்றையொன்று அரிதாகவே கவனிக்கின்றன; எனவே காற்றில் நைட்ரஜனும் ஆக்சிஜனும் சுவர்களில் தனித்தனியாக அழுத்தம் தருகின்றன. ஆக்சிஜன் மூலக்கூறுகளில் சுமார் 21 %, எனவே அழுத்தத்திலும் சுமார் 21 %. உடல், தீ அல்லது வினை தான் பயன்படுத்தும் வாயுவின் பகுதி அழுத்தத்தையே உணர்கின்றன, மொத்தத்தை அல்ல.",
  "p.P":"மொத்த அழுத்தம்","p.x":"வாயு A இன் பங்கு",
  "ex.scuba":"🤿 காற்றைச் சுவாசிக்கும் ஸ்கூபா நீச்சல் வீரர்","ex.alt":"🏔️ உயர்ந்த மலையில் மெல்லிய காற்று","ex.hosp":"🏥 மருத்துவமனை ஆக்சிஜன் முகமூடி","ex.lab":"🧪 நீரின் மேல் சேகரித்த வாயு (ஆய்வகம்)",
  "v.P":"மொத்த அழுத்தம்","v.x":"{A} இன் பங்கு","v.sum":"பகுதி அழுத்தங்களின் கூடுதல்","v.ex":"இங்கே",
  "x.scuba":"ஆழம் ≈ {d} மீ","x.alt":"உயரம் ≈ {h} கி.மீ","x.hosp":"அறைக் காற்றைவிட {k} மடங்கு ஆக்சிஜன்","x.lab":"நீர் ≈ {T} °C",
  "t1":"ஒவ்வொரு வாயுவும் தனியாக இருப்பதுபோல் அழுத்துகிறது: p({A}) = {x} % × {P} = {pA} kPa, p({B}) = {pB} kPa.",
  "t2":"இவற்றைக் கூட்டுங்கள்: {pA} + {pB} = {P} kPa, இதுவே மொத்த அழுத்தம். இதுவே டால்டன் விதி.",
  "t3.scuba":"சுமார் {d} மீ ஆழத்தில் காற்றின் ஆக்சிஜன் {pA} kPa. சுமார் 160 kPa ஐத் தாண்டினால் ஆக்சிஜன் தீங்கானது; எனவே ஆழமாகச் செல்பவர்கள் சிறப்பு வாயுக் கலவைகளைப் பயன்படுத்துகிறார்கள்.",
  "t3.alt":"{P} kPa இல் (சுமார் {h} கி.மீ உயரம்) ஆக்சிஜன் கடல் மட்டத்தின் 21 kPa க்குப் பதில் {pA} kPa மட்டுமே; ஒவ்வொரு மூச்சிலும் குறைந்த ஆக்சிஜன்.",
  "t3.hosp":"{x} % ஆக்சிஜன் முகமூடி {pA} kPa ஆக்சிஜன் தருகிறது; அறைக் காற்று 21 kPa மட்டுமே. நுரையீரல் சிரமப்படும் நோயாளிக்கு இது உதவுகிறது.",
  "t3.lab":"நீராவி ({pB} kPa) சுமார் {T} °C நீருக்குப் பொருந்துகிறது; உலர்ந்த வாயுவின் அழுத்தம் பெற இதை மொத்தத்திலிருந்து கழியுங்கள்.",
  "t4.scuba":"கேளுங்கள்: எந்த ஆழத்தில் காற்றின் ஆக்சிஜன் 160 kPa ஆகும்? (0.21 × P = 160 இலிருந்து P ≈ 760 kPa, சுமார் 66 மீ ஆழம்.)",
  "t4.alt":"மிக உயர்ந்த சிகரங்களில் ஏறுபவர்கள் அடிக்கடி ஆக்சிஜன் எடுத்துச் செல்கிறார்கள்; விமான அறைகளில் சுமார் 75–80 kPa அழுத்தம் வைக்கப்படுகிறது, பயணிகளுக்குப் போதுமான ஆக்சிஜனுக்காக.",
  "t4.hosp":"ஆக்சிஜனில் பொருட்கள் கடுமையாக எரியும்: மருத்துவமனை ஆக்சிஜன் அருகே தீ, புகைபிடித்தல் கூடாது. நோயாளியின் இரத்த ஆக்சிஜன் பாதுகாப்பான அளவில் இருக்க மருத்துவர்கள் % ஐ அமைக்கிறார்கள்.",
  "t4.lab":"நீரின் மேல் நிரப்பிய வாயுச் சாடியில் வாயுவும் நீராவியும் சேர்ந்து உள்ளன; எனவே p(வாயு) = P(மொத்தம்) − p(நீர்). அட்டவணைகள் ஒவ்வொரு வெப்பநிலைக்கும் p(நீர்) தருகின்றன.",
  "q1":"பலகையில்: மொத்த அழுத்தம் {P} kPa, மூலக்கூறுகளில் {A} இன் பங்கு {x} %. {A}, {B} இன் பகுதி அழுத்தங்களைக் காண்க.",
  "s1a":"p({A}) = {P} இல் {x} % = {pA} kPa",
  "s1b":"p({B}) = {P} − {pA} = {pB} kPa",
  "a1":"p({A}) = {pA} kPa, p({B}) = {pB} kPa",
  "q2":"{d} மீ ஆழத்தில் ஒரு நீச்சல் வீரர் காற்றை (21 % ஆக்சிஜன்) சுவாசிக்கிறார். அங்கே அழுத்தம் = 100 + 10 × ஆழம் (kPa). ஆக்சிஜனின் பகுதி அழுத்தம் என்ன?",
  "q3":"{T} °C இல் நீரின் மேல் ஆக்சிஜன் சேகரிக்கப்பட்டது. மொத்த அழுத்தம் {P} kPa, {T} °C இல் நீராவி {w} kPa. உலர்ந்த ஆக்சிஜனின் அழுத்தம் என்ன?",
  "s3a":"p(வாயு) = P(மொத்தம்) − p(நீர்)",
  "q4":"ஒரு தொட்டியில் {a} மோல் நைட்ரஜனும் {b} மோல் ஆக்சிஜனும் உள்ளன; மொத்த அழுத்தம் {P} kPa. ஆக்சிஜனின் பகுதி அழுத்தம் என்ன?",
  "s4a":"ஆக்சிஜன் பங்கு = {b} ÷ {n}",
  "und.depth":"{d} மீ ஆழம் → P = {P} kPa","und.alt":"{h} மீ உயரம் → P ≈ {P} kPa","und.water":"{T} °C நீர் → {w} kPa நீராவி"
 },
 kn:{
  "sw.nO2":"ಆಕ್ಸಿಜನ್","sw.nN2":"ನೈಟ್ರೋಜನ್","sw.nH2O":"ನೀರಿನ ಆವಿ","sw.cO2":"ಆಕ್ಸಿಜನ್","sw.cN2":"ನೈಟ್ರೋಜನ್","sw.cH2O":"ನೀರಿನ ಆವಿ","sw.scuba":"ಒಬ್ಬ ಸ್ಕೂಬಾ ಮುಳುಗುಗಾರ ಟ್ಯಾಂಕ್‌ನಿಂದ ಗಾಳಿ ಉಸಿರಾಡುತ್ತಾನೆ.","sw.alt":"ಒಬ್ಬ ಪರ್ವತಾರೋಹಿ ಎತ್ತರದ ಪರ್ವತದ ತೆಳು ಗಾಳಿಯನ್ನು ಉಸಿರಾಡುತ್ತಾನೆ.","sw.hosp":"ಒಬ್ಬ ರೋಗಿ ಆಸ್ಪತ್ರೆಯ ಆಕ್ಸಿಜನ್ ಮುಖವಾಡದ ಮೂಲಕ ಉಸಿರಾಡುತ್ತಾನೆ.","sw.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಅನ್ನು ನೀರಿನ ಮೇಲೆ ಒಂದು ಜಾಡಿಯಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ ನೀರಿನ ಆವಿ ಸೇರುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: ಒಟ್ಟು ಒತ್ತಡ {P} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್; ಸಾಮಾನ್ಯ ಗಾಳಿ ಸುಮಾರು 101 kPa), ಅನಿಲ ಅಣುಗಳಲ್ಲಿ {x}% ಈ ಅನಿಲದವು: {a}.","sw.idea":"ಅನಿಲಗಳ ಮಿಶ್ರಣದಲ್ಲಿ ಪ್ರತಿ ಅನಿಲವೂ ತಾನೊಂದೇ ಇರುವಂತೆ ಗೋಡೆಗಳ ಮೇಲೆ ತಳ್ಳುತ್ತದೆ. ಆ ತಳ್ಳುವಿಕೆಯೇ ಅದರ <b>ಆಂಶಿಕ ಒತ್ತಡ</b>; ಎಲ್ಲಾ ಆಂಶಿಕ ಒತ್ತಡಗಳು ಸೇರಿ ಒಟ್ಟು ಒತ್ತಡವಾಗುತ್ತದೆ (<b>ಡಾಲ್ಟನ್ ನಿಯಮ</b>).","sw.parts":"{A}: {x}% × {P} = <b>{pA} kPa</b>. {B}: {P} − {pA} = <b>{pB} kPa</b>. ಒಟ್ಟಾಗಿ: {pA} + {pB} = {P} kPa.","sw.deep":"ಆ ಒತ್ತಡ ಎಂದರೆ ನೀರಿನೊಳಗೆ ಸುಮಾರು {d} m.","sw.surf":"ಅದು ಸುಮಾರು ಮೇಲ್ಮೈ ಒತ್ತಡ.","sw.oxHarm":"ಸುಮಾರು 160 kPa ಮೇಲೆ ಆಕ್ಸಿಜನ್ ಹಾನಿಕಾರಕ: ಇದನ್ನು ಉಸಿರಾಡುವುದು ಅಪಾಯಕಾರಿ.","sw.oxOk":"ಆಕ್ಸಿಜನ್ ಸುಮಾರು 160 kPa ಗಿಂತ ಕಡಿಮೆ ಇದೆ; ಆ ಮಟ್ಟ ದಾಟಿದರೆ ಅದು ಮುಳುಗುಗಾರರಿಗೆ ಹಾನಿ ಮಾಡಲು ಆರಂಭಿಸುತ್ತದೆ.","sw.altHigh":"ಇದು ಸಮುದ್ರ ಮಟ್ಟದ ಒತ್ತಡಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು ಪರ್ವತವಲ್ಲ: ಒತ್ತಡ ಹೆಚ್ಚಿಸಿದ ಕೋಣೆಯಂತಿದೆ.","sw.altLess":"ಅದು ಸುಮಾರು {h} km ಎತ್ತರ. ಆಕ್ಸಿಜನ್ {pA} kPa, ಸಮುದ್ರ ಮಟ್ಟದ ಸುಮಾರು 21 kPa ಗೆ ಹೋಲಿಸಿದರೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಉಸಿರಿನಲ್ಲೂ ಕಡಿಮೆ ಆಕ್ಸಿಜನ್.","sw.altRich":"ಅದು ಸುಮಾರು {h} km ಎತ್ತರ. ಆಕ್ಸಿಜನ್ {pA} kPa, ಸಮುದ್ರ ಮಟ್ಟದ ಸುಮಾರು 21 kPa ಗೆ ಹೋಲಿಸಿದರೆ: ಇದು ಸಾಕು, ಏಕೆಂದರೆ ಅನಿಲದಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಹೇರಳವಾಗಿದೆ.","sw.hospLow":"ಇದು ಕೋಣೆಯ ಗಾಳಿಗಿಂತ (21 kPa) ಕಡಿಮೆ ಆಕ್ಸಿಜನ್: ರೋಗಿಗೆ ಸಹಾಯವಾಗದು.","sw.hospOk":"ಇದು ಕೋಣೆಯ ಗಾಳಿಯ (21 kPa) ಆಕ್ಸಿಜನ್‌ನ {k} ಪಟ್ಟು, ಕಷ್ಟಪಡುವ ಶ್ವಾಸಕೋಶಗಳಿಗೆ ಸಹಾಯಕ್ಕಾಗಿ. ಆಕ್ಸಿಜನ್ ಒಂದು ಔಷಧಿ: ವೈದ್ಯರು ಹೇಳಿದಂತೆ ಮಾತ್ರ.","sw.labBoil":"ಅಷ್ಟು ನೀರಿನ ಆವಿ ಎಂದರೆ ನೀರು ಕುದಿಯುತ್ತಿದೆ ಎಂದರ್ಥ: ಇದು ಸಾಮಾನ್ಯ ಪ್ರಯೋಗಾಲಯ ವ್ಯವಸ್ಥೆಯಲ್ಲ.","sw.labCold":"ಮಂಜಿನಷ್ಟು ತಣ್ಣಗಿನ ನೀರು ಬಿಡುವ ನೀರಿನ ಆವಿಗಿಂತಲೂ ಇದು ಕಡಿಮೆ.","sw.labOk":"ಅಷ್ಟು ನೀರಿನ ಆವಿ ಸುಮಾರು {T} °C ನೀರಿಗೆ ಹೊಂದುತ್ತದೆ. ಒಣ ಆಕ್ಸಿಜನ್ ಪಡೆಯಲು ಇದನ್ನು ಕಳೆಯಿರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಟ್ಟು ಒತ್ತಡವನ್ನು ಎಳೆಯಿರಿ, ಎರಡೂ ಆಂಶಿಕ ಒತ್ತಡಗಳು ಒಟ್ಟಿಗೆ ಹೆಚ್ಚುವುದನ್ನು ಅಥವಾ ಕಡಿಮೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಡಾಲ್ಟನ್‌ನ ಆಂಶಿಕ ಒತ್ತಡಗಳ ನಿಯಮ","short":"P = p₁ + p₂ + …",
  "fsub":"ಮಿಶ್ರಣದಲ್ಲಿ ಪ್ರತಿ ಅನಿಲವೂ ಒಂಟಿಯಾಗಿರುವಂತೆ ಒತ್ತುತ್ತದೆ; ಅದರ ಆಂಶಿಕ ಒತ್ತಡ = ಅಣುಗಳಲ್ಲಿ ಅದರ ಪಾಲು × ಒಟ್ಟು ಒತ್ತಡ; ಆಂಶಿಕ ಒತ್ತಡಗಳ ಮೊತ್ತ ಒಟ್ಟು ಒತ್ತಡ",
  "idea":"ಅನಿಲ ಅಣುಗಳು ಒಂದನ್ನೊಂದು ಬಹುತೇಕ ಗಮನಿಸುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಗಾಳಿಯಲ್ಲಿ ನೈಟ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಗೋಡೆಗಳ ಮೇಲೆ ಬೇರೆಬೇರೆಯಾಗಿ ಒತ್ತಡ ಹಾಕುತ್ತವೆ. ಆಕ್ಸಿಜನ್ ಅಣುಗಳಲ್ಲಿ ಸುಮಾರು 21 %, ಆದ್ದರಿಂದ ಒತ್ತಡದಲ್ಲೂ ಸುಮಾರು 21 %. ದೇಹ, ಬೆಂಕಿ ಅಥವಾ ಕ್ರಿಯೆ ತಾನು ಬಳಸುವ ಅನಿಲದ ಆಂಶಿಕ ಒತ್ತಡವನ್ನೇ ಅನುಭವಿಸುತ್ತವೆ, ಒಟ್ಟನ್ನಲ್ಲ.",
  "p.P":"ಒಟ್ಟು ಒತ್ತಡ","p.x":"ಅನಿಲ A ಯ ಪಾಲು",
  "ex.scuba":"🤿 ಗಾಳಿ ಉಸಿರಾಡುವ ಸ್ಕೂಬಾ ಮುಳುಗುಗಾರ","ex.alt":"🏔️ ಎತ್ತರದ ಪರ್ವತದಲ್ಲಿ ತೆಳು ಗಾಳಿ","ex.hosp":"🏥 ಆಸ್ಪತ್ರೆಯ ಆಕ್ಸಿಜನ್ ಮುಖವಾಡ","ex.lab":"🧪 ನೀರಿನ ಮೇಲೆ ಸಂಗ್ರಹಿಸಿದ ಅನಿಲ (ಪ್ರಯೋಗಾಲಯ)",
  "v.P":"ಒಟ್ಟು ಒತ್ತಡ","v.x":"{A} ಯ ಪಾಲು","v.sum":"ಆಂಶಿಕ ಒತ್ತಡಗಳ ಮೊತ್ತ","v.ex":"ಇಲ್ಲಿ",
  "x.scuba":"ಆಳ ≈ {d} ಮೀ","x.alt":"ಎತ್ತರ ≈ {h} ಕಿ.ಮೀ","x.hosp":"ಕೋಣೆಯ ಗಾಳಿಗಿಂತ {k} ಪಟ್ಟು ಆಕ್ಸಿಜನ್","x.lab":"ನೀರು ≈ {T} °C",
  "t1":"ಪ್ರತಿ ಅನಿಲವೂ ಒಂಟಿಯಾಗಿರುವಂತೆ ಒತ್ತುತ್ತದೆ: p({A}) = {x} % × {P} = {pA} kPa, p({B}) = {pB} kPa.",
  "t2":"ಅವುಗಳನ್ನು ಕೂಡಿಸಿ: {pA} + {pB} = {P} kPa, ಇದೇ ಒಟ್ಟು ಒತ್ತಡ. ಇದೇ ಡಾಲ್ಟನ್ ನಿಯಮ.",
  "t3.scuba":"ಸುಮಾರು {d} ಮೀ ಆಳದಲ್ಲಿ ಗಾಳಿಯ ಆಕ್ಸಿಜನ್ {pA} kPa. ಸುಮಾರು 160 kPa ಮೀರಿದರೆ ಆಕ್ಸಿಜನ್ ಹಾನಿಕರ; ಆದ್ದರಿಂದ ಆಳಕ್ಕೆ ಹೋಗುವವರು ವಿಶೇಷ ಅನಿಲ ಮಿಶ್ರಣ ಬಳಸುತ್ತಾರೆ.",
  "t3.alt":"{P} kPa ನಲ್ಲಿ (ಸುಮಾರು {h} ಕಿ.ಮೀ ಎತ್ತರ) ಆಕ್ಸಿಜನ್ ಸಮುದ್ರ ಮಟ್ಟದ 21 kPa ಬದಲು {pA} kPa ಮಾತ್ರ; ಪ್ರತಿ ಉಸಿರಿನಲ್ಲಿ ಕಡಿಮೆ ಆಕ್ಸಿಜನ್.",
  "t3.hosp":"{x} % ಆಕ್ಸಿಜನ್ ಮುಖವಾಡ {pA} kPa ಆಕ್ಸಿಜನ್ ಕೊಡುತ್ತದೆ; ಕೋಣೆಯ ಗಾಳಿ 21 kPa ಮಾತ್ರ. ಶ್ವಾಸಕೋಶ ಕಷ್ಟಪಡುವ ರೋಗಿಗೆ ಇದು ಸಹಾಯ.",
  "t3.lab":"ನೀರಿನ ಆವಿ ({pB} kPa) ಸುಮಾರು {T} °C ನೀರಿಗೆ ಹೊಂದುತ್ತದೆ; ಒಣ ಅನಿಲದ ಒತ್ತಡ ಪಡೆಯಲು ಇದನ್ನು ಒಟ್ಟಿನಿಂದ ಕಳೆಯಿರಿ.",
  "t4.scuba":"ಕೇಳಿ: ಯಾವ ಆಳದಲ್ಲಿ ಗಾಳಿಯ ಆಕ್ಸಿಜನ್ 160 kPa ಆಗುತ್ತದೆ? (0.21 × P = 160 ರಿಂದ P ≈ 760 kPa, ಸುಮಾರು 66 ಮೀ ಆಳ.)",
  "t4.alt":"ಅತಿ ಎತ್ತರದ ಶಿಖರ ಏರುವವರು ಹೆಚ್ಚಾಗಿ ಆಕ್ಸಿಜನ್ ಒಯ್ಯುತ್ತಾರೆ; ವಿಮಾನದ ಕ್ಯಾಬಿನ್‌ನಲ್ಲಿ ಸುಮಾರು 75–80 kPa ಒತ್ತಡ ಇಡುತ್ತಾರೆ, ಪ್ರಯಾಣಿಕರಿಗೆ ಸಾಕಷ್ಟು ಆಕ್ಸಿಜನ್‌ಗಾಗಿ.",
  "t4.hosp":"ಆಕ್ಸಿಜನ್‌ನಲ್ಲಿ ವಸ್ತುಗಳು ತೀವ್ರವಾಗಿ ಉರಿಯುತ್ತವೆ: ಆಸ್ಪತ್ರೆಯ ಆಕ್ಸಿಜನ್ ಬಳಿ ಬೆಂಕಿ, ಧೂಮಪಾನ ಬೇಡ. ರೋಗಿಯ ರಕ್ತದ ಆಕ್ಸಿಜನ್ ಸುರಕ್ಷಿತ ಮಿತಿಯಲ್ಲಿರುವಂತೆ ವೈದ್ಯರು % ಹೊಂದಿಸುತ್ತಾರೆ.",
  "t4.lab":"ನೀರಿನ ಮೇಲೆ ತುಂಬಿದ ಅನಿಲ ಜಾಡಿಯಲ್ಲಿ ಅನಿಲ ಮತ್ತು ನೀರಿನ ಆವಿ ಒಟ್ಟಿಗೆ ಇರುತ್ತವೆ; ಆದ್ದರಿಂದ p(ಅನಿಲ) = P(ಒಟ್ಟು) − p(ನೀರು). ಕೋಷ್ಟಕಗಳು ಪ್ರತಿ ತಾಪಕ್ಕೆ p(ನೀರು) ಕೊಡುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಟ್ಟು ಒತ್ತಡ {P} kPa, ಅಣುಗಳಲ್ಲಿ {A} ಯ ಪಾಲು {x} %. {A} ಮತ್ತು {B} ಯ ಆಂಶಿಕ ಒತ್ತಡಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"p({A}) = {P} ರ {x} % = {pA} kPa",
  "s1b":"p({B}) = {P} − {pA} = {pB} kPa",
  "a1":"p({A}) = {pA} kPa, p({B}) = {pB} kPa",
  "q2":"{d} ಮೀ ಆಳದಲ್ಲಿ ಒಬ್ಬ ಮುಳುಗುಗಾರ ಗಾಳಿ (21 % ಆಕ್ಸಿಜನ್) ಉಸಿರಾಡುತ್ತಾನೆ. ಅಲ್ಲಿ ಒತ್ತಡ = 100 + 10 × ಆಳ (kPa). ಆಕ್ಸಿಜನ್‌ನ ಆಂಶಿಕ ಒತ್ತಡ ಎಷ್ಟು?",
  "q3":"{T} °C ನಲ್ಲಿ ನೀರಿನ ಮೇಲೆ ಆಕ್ಸಿಜನ್ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಒಟ್ಟು ಒತ್ತಡ {P} kPa, {T} °C ನಲ್ಲಿ ನೀರಿನ ಆವಿ {w} kPa. ಒಣ ಆಕ್ಸಿಜನ್‌ನ ಒತ್ತಡ ಎಷ್ಟು?",
  "s3a":"p(ಅನಿಲ) = P(ಒಟ್ಟು) − p(ನೀರು)",
  "q4":"ಒಂದು ತೊಟ್ಟಿಯಲ್ಲಿ {a} ಮೋಲ್ ನೈಟ್ರೋಜನ್ ಮತ್ತು {b} ಮೋಲ್ ಆಕ್ಸಿಜನ್ ಇದೆ; ಒಟ್ಟು ಒತ್ತಡ {P} kPa. ಆಕ್ಸಿಜನ್‌ನ ಆಂಶಿಕ ಒತ್ತಡ ಎಷ್ಟು?",
  "s4a":"ಆಕ್ಸಿಜನ್ ಪಾಲು = {b} ÷ {n}",
  "und.depth":"{d} ಮೀ ಆಳ → P = {P} kPa","und.alt":"{h} ಮೀ ಎತ್ತರ → P ≈ {P} kPa","und.water":"{T} °C ನೀರು → {w} kPa ಆವಿ"
 }
},
kw:{
  en:{law:["dalton's law","dalton","partial pressure","partial pressures","mole fraction","gas mixture","mixture of gases"],
    ex:{scuba:["scuba","diver","diving"],alt:["everest","mountain","altitude","thin air","summit"],hosp:["oxygen mask","hospital","oxygen therapy","ventilator"],lab:["over water","gas jar","water vapour","water vapor","collected"]},
    param:{P:["pressure"],x:["share"]},
    pct:["percent","per cent"],temp:["celsius","degrees"],km:["km"],rb:[]},
  es:{law:["ley de dalton","presión parcial","presiones parciales","fracción molar","mezcla de gases"],
    ex:{scuba:["buzo","buceo","bucear"],alt:["everest","montaña","altitud","aire enrarecido","cumbre"],hosp:["mascarilla de oxígeno","hospital","oxigenoterapia"],lab:["sobre agua","frasco de gas","vapor de agua","recogido"]},
    param:{P:["presión"],x:["fracción"]},
    pct:["por ciento"],temp:["grados"],km:["km"],rb:[]},
  hi:{law:["डाल्टन","आंशिक दाब","मोल अंश","गैसों का मिश्रण"],
    ex:{scuba:["स्कूबा","गोताखोर"],alt:["एवरेस्ट","पहाड़","ऊँचाई","विरल हवा","चोटी"],hosp:["ऑक्सीजन मास्क","अस्पताल"],lab:["पानी के ऊपर","गैस-जार","गैस जार","जलवाष्प"]},
    param:{P:["दाब"],x:["हिस्सा"]},
    pct:["प्रतिशत"],temp:["डिग्री","सेल्सियस"],km:["किलोमीटर","किमी"],rb:["आंशिक दाब","मोल अंश","ऑक्सीजन मास्क"]},
  te:{law:["డాల్టన్","పాక్షిక పీడన","మోల్ భాగం","వాయువుల మిశ్రమం"],
    ex:{scuba:["స్కూబా","డైవర్"],alt:["ఎవరెస్ట్","పర్వత","ఎత్తు","పలుచని గాలి","శిఖరం"],hosp:["ఆక్సిజన్ మాస్క్","ఆసుపత్రి"],lab:["నీటిపై","వాయు జాడీ","నీటి ఆవిరి"]},
    param:{P:["పీడన"],x:["వాటా"]},
    pct:["శాతం"],temp:["డిగ్రీ","సెల్సియస్"],km:["కిలోమీటర","కి.మీ"],rb:["పాక్షిక పీడన","మోల్ భాగం","ఆక్సిజన్ మాస్క్"]},
  ta:{law:["டால்டன்","பகுதி அழுத்த","மோல் பின்னம்","வாயுக் கலவை"],
    ex:{scuba:["ஸ்கூபா","நீச்சல் வீரர்","மூழ்கு"],alt:["எவரெஸ்ட்","மலை","உயரம்","மெல்லிய காற்று","சிகரம்"],hosp:["ஆக்சிஜன் முகமூடி","மருத்துவமனை"],lab:["நீரின் மேல்","வாயுச் சாடி","நீராவி"]},
    param:{P:["அழுத்த"],x:["பங்கு"]},
    pct:["சதவீத"],temp:["டிகிரி","செல்சியஸ்"],km:["கிலோமீட்டர்","கி.மீ"],rb:["பகுதி அழுத்த","மோல் பின்னம்","ஆக்சிஜன் முகமூடி"]},
  kn:{law:["ಡಾಲ್ಟನ್","ಆಂಶಿಕ ಒತ್ತಡ","ಮೋಲ್ ಭಿನ್ನರಾಶಿ","ಅನಿಲ ಮಿಶ್ರಣ"],
    ex:{scuba:["ಸ್ಕೂಬಾ","ಮುಳುಗುಗಾರ"],alt:["ಎವರೆಸ್ಟ್","ಪರ್ವತ","ಎತ್ತರ","ತೆಳು ಗಾಳಿ","ಶಿಖರ"],hosp:["ಆಕ್ಸಿಜನ್ ಮುಖವಾಡ","ಆಸ್ಪತ್ರೆ"],lab:["ನೀರಿನ ಮೇಲೆ","ಅನಿಲ ಜಾಡಿ","ನೀರಿನ ಆವಿ"]},
    param:{P:["ಒತ್ತಡ"],x:["ಪಾಲು"]},
    pct:["ಶೇಕಡ"],temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],km:["ಕಿಲೋಮೀಟರ್","ಕಿ.ಮೀ"],rb:["ಆಂಶಿಕ ಒತ್ತಡ","ಮೋಲ್ ಭಿನ್ನರಾಶಿ","ಆಕ್ಸಿಜನ್ ಮುಖವಾಡ"]}
}
});
})(window.TB);
