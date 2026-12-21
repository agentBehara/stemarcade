// Combustion & Calorific Value — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='fuels', tx=TB.tr(ID);
// per kg of fuel: calorific value (MJ/kg), mol of carbon, mol of O₂ needed, mol of O₂ used by the hydrogen
const FU={'H₂':{k:'h2',cv:142,c:0,o2:250,h:250},'CH₄':{k:'ch4',cv:55,c:62.5,o2:125,h:62.5},'C₄H₁₀':{k:'lpg',cv:50,c:68.97,o2:112.07,h:43.1},
  'C₈H₁₈':{k:'petrol',cv:47,c:70.18,o2:109.65,h:39.47},'C₁₂H₂₆':{k:'kero',cv:46,c:70.59,o2:108.82,h:38.24},'🪵':{k:'wood',cv:17,c:37.04,o2:37.04,h:0},
  'C':{k:'coal',cv:33,c:83.33,o2:83.33,h:0},'CH₄ + CO₂':{k:'biogas',cv:20,c:22.06,o2:44.12,h:22.06}};
const FL=Object.keys(FU);
const mf=kg=>kg<1?fmt(kg*1000)+' g':fmt(kg)+' kg';
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:25, short:"E = m × CV",
hint:[],
formula:'heat released = mass × calorific value · C + O₂ → CO₂ · 2C + O₂ → 2CO',
params:{ fuel:{l:'p.fuel',choice:FL}, m:{l:'p.m',u:'kg',min:0.01,max:100,step:0.01,kind:'mass'}, air:{l:'p.air',u:'%',min:50,max:150,step:1} },
examples:[
  {id:'cook',set:{fuel:'C₄H₁₀',m:1,air:110}},
  {id:'car',set:{fuel:'C₈H₁₈',m:30,air:100}},
  {id:'rocket',set:{fuel:'H₂',m:100,air:100}},
  {id:'biogas',set:{fuel:'CH₄ + CO₂',m:10,air:100}}
],
calc(p){ const F=FU[p.fuel]||FU['C₄H₁₀'], av=p.air/100*F.o2; let R=av-F.h, hb=1;
  if(R<0){ hb=F.h>0?av/F.h:1; R=0; }
  let fco=0, fs=0; if(F.c>0&&R<F.c){ if(R>=F.c/2) fco=2*(1-R/F.c); else { fco=2*R/F.c; fs=1-fco; } }
  const Emax=p.m*F.cv, E=Math.max(0,p.m*(F.cv-F.c*(fco*0.283+fs*0.393)-(1-hb)*F.h*2*0.286));
  const co=p.m*F.c*fco*0.028, co2=p.m*F.c*(1-fco-fs)*0.044, soot=p.m*F.c*fs*0.012, air=p.m*F.o2*0.032/0.23;
  return {F,Emax,E,fco,fs,hb,co,co2,soot,air,full:fco===0&&fs===0&&hb===1}; },
vals(p,r){ return [[tx('v.fuel'),tx('f.'+r.F.k)],[tx('v.cv'),r.F.cv+' MJ/kg'],[tx('v.air'),mf(r.air)],[tx('v.E'),fmt(r.E)+' MJ'],[tx('v.type'),tx(r.full?'c.complete':'c.incomplete')],
  [tx('v.co'),mf(r.co)],[tx('v.co2'),mf(r.co2)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), F=r.F, fn=tx('f.'+F.k), m=fmt(p.m), a=fmt(p.air), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m,fn,a,cv:F.cv,Emax:fmt(r.Emax),E:fmt(r.E)};
  out.push(S('i.'+(['cook','car','rocket','biogas'].includes(ex.id)?ex.id:'other'),v)+' '+S('air',v));
  out.push(S('idea',v));
  out.push(S('max',v));
  if(r.full) out.push(S(F.c?'fullC':'fullH',v));
  else if(!F.c) out.push(S('partH',v));
  else out.push(S('part',v)+(r.co>0?' '+S('co',{co:mf(r.co)}):'')+(r.soot>0?' '+S('soot',{s:mf(r.soot)}):'')+' '+S('never'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const F=r.F, a=fmt(p.air);
  const t2=r.full?(F.c?tx('t2.ok',{air:a}):tx('t2.h2')):(F.c?tx('t2.co',{air:a,co:mf(r.co)}):tx('t2.h2lo',{air:a}));
  return [tx('t1',{m:fmt(p.m),fn:tx('f.'+F.k),cv:F.cv,Emax:fmt(r.Emax),E:fmt(r.E)}),t2,tx('t3'),tx('t4.'+ex.id),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const bad=!r.full, fl=1+0.12*Math.sin(t*11)+0.06*Math.sin(t*7);
  const flame=(x,y,s)=>{ const h=s*fl; c.fillStyle=bad?'rgba(255,170,40,0.9)':'rgba(70,140,255,0.9)'; c.beginPath(); c.moveTo(x-s*0.45,y); c.quadraticCurveTo(x-s*0.5,y-h*0.6,x,y-h); c.quadraticCurveTo(x+s*0.5,y-h*0.6,x+s*0.45,y); c.closePath(); c.fill();
    c.fillStyle=bad?'rgba(255,240,120,0.9)':'rgba(180,220,255,0.9)'; c.beginPath(); c.ellipse(x,y-h*0.3,s*0.18,h*0.28,0,0,7); c.fill(); };
  let fx=270, fy=330, fs=60; // where the products come from
  if(ex.id==='cook'){ c.fillStyle='#37474f'; rr(c,110,340,320,40,8); c.fill(); c.fillStyle='#212121'; c.fillRect(130,380,20,60); c.fillRect(390,380,20,60);
    for(let i=0;i<5;i++) flame(200+i*35,340,34); c.fillStyle='#78909c'; rr(c,170,260,200,46,10); c.fill(); c.fillStyle='#546e7a'; c.fillRect(370,272,80,10); fx=270; fy=250; fs=40; }
  else if(ex.id==='car'){ c.fillStyle='#1565c0'; rr(c,40,330,420,90,30); c.fill(); c.fillStyle='rgba(200,230,255,0.85)'; rr(c,130,286,200,56,16); c.fill();
    c.fillStyle='#212121'; c.beginPath(); c.arc(130,425,32,0,7); c.arc(370,425,32,0,7); c.fill();
    const py=170+22*Math.sin(t*6); c.strokeStyle=THEME.ink; c.lineWidth=4; c.strokeRect(220,120,90,150); c.fillStyle='#9e9e9e'; c.fillRect(224,py,82,26);
    if(Math.sin(t*6)<-0.3) flame(265,py,36); fx=40; fy=380; fs=30; }
  else if(ex.id==='rocket'){ const ry=60-10*((t*0.5)%1); c.fillStyle='#eceff1'; rr(c,230,ry+40,80,240,20); c.fill(); c.fillStyle='#d32f2f'; c.beginPath(); c.moveTo(230,ry+60); c.lineTo(270,ry); c.lineTo(310,ry+60); c.fill();
    c.fillStyle='#90a4ae'; c.fillRect(240,ry+110,60,40); c.fillRect(240,ry+170,60,40); c.fillStyle='#263238'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText('H₂',270,ry+136); c.fillText('O₂',270,ry+196);
    const len=clamp(40+r.E/80,60,170); c.save(); c.translate(270,ry+280); c.scale(1,-1); flame(0,0,len); c.restore(); fx=270; fy=ry+280+len*0.7; fs=0; }
  else { c.fillStyle='#795548'; c.fillRect(0,380,540,160); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(170,380,110,Math.PI,2*Math.PI); c.fill(); c.fillStyle='#4e342e'; c.fillRect(60,380,220,80);
    for(let i=0;i<6;i++){ const u=(t*0.4+i/6)%1; c.fillStyle='rgba(180,230,140,0.8)'; c.beginPath(); c.arc(120+i*20,440-u*120,5,0,7); c.fill(); }
    c.strokeStyle='#9e9e9e'; c.lineWidth=6; c.beginPath(); c.moveTo(170,270); c.lineTo(170,230); c.lineTo(400,230); c.lineTo(400,330); c.stroke();
    c.fillStyle='#424242'; c.fillRect(370,330,60,12); flame(400,330,46); fx=400; fy=280; fs=40; }
  // products rising: CO₂ and H₂O when complete, CO and soot when air is short
  const items=[]; if(r.F.c) items.push(['CO₂',THEME.muted,1-r.fco-r.fs]); items.push(['H₂O',THEME.vel,r.hb]); if(r.fco>0) items.push(['CO',THEME.force,r.fco]); if(r.fs>0) items.push(['•',THEME.ink,r.fs]);
  let k=0; items.forEach(([s,col,w])=>{ const n=Math.round(1+5*w); for(let i=0;i<n;i++,k++){ const u=(t*0.35+k*0.137)%1, x=fx-60+((k*53)%120)+8*Math.sin(t*2+k), y=fy-20-u*(fy-60);
    c.globalAlpha=0.9-0.6*u; c.fillStyle=col; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(s,clamp(x,20,520),Math.max(y,40)); } }); c.globalAlpha=1;
  label(c,(r.full?'✓ ':'⚠ ')+tx(r.full?'c.complete':'c.incomplete'),270,24,r.full?THEME.good:THEME.force,16);
  if(r.fco>0) label(c,'⚠ CO: '+tx('c.poison'),270,500,THEME.force,15);
  // energy per kg for every fuel
  const px=580, pw=360, py=16; c.fillStyle=THEME.panel; rr(c,px-10,py,pw+20,262,12); c.fill();
  c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='left'; c.fillText(tx('c.cv'),px,py+22,pw);
  FL.forEach((f,i)=>{ const y=py+34+i*28, on=f===p.fuel, v=FU[f].cv, w=(pw-150)*v/142;
    c.fillStyle=on?THEME.gold:THEME.muted; c.font=(on?'800 ':'700 ')+'14px '+CF; c.textAlign='left'; c.fillText(f,px,y+16,90);
    c.fillStyle=on?THEME.gold:THEME.grid; rr(c,px+96,y+2,Math.max(w,3),20,5); c.fill(); c.fillStyle=THEME.ink; c.fillText(String(v),px+102+w,y+17,40); });
  // air supply gauge and the numbers
  const gy=300; c.fillStyle=THEME.panel; rr(c,px-10,gy,pw+20,224,12); c.fill();
  c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='left'; c.fillText(tx('c.airq'),px,gy+24,pw);
  const gx=px+10, gw=pw-20, X=v=>gx+gw*(v-50)/100; c.fillStyle=THEME.force; c.fillRect(gx,gy+36,X(100)-gx,14); c.fillStyle=THEME.good; c.fillRect(X(100),gy+36,gx+gw-X(100),14);
  const ax=X(p.air)+2*Math.sin(t*4); c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(ax,gy+56); c.lineTo(ax-7,gy+68); c.lineTo(ax+7,gy+68); c.fill();
  c.font='700 12px '+CF; c.textAlign='center'; c.fillText('50%',gx+14,gy+84); c.fillText('100%',X(100),gy+84); c.fillText('150%',gx+gw-16,gy+84);
  readout(c,['E = '+fmt(r.E)+' MJ','CO₂: '+mf(r.co2),'CO: '+mf(r.co)],px,gy+96);
},
problems(p,r){ const F=r.F;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),fn:tx('f.'+F.k),cv:F.cv}),steps:['E = m × CV',`E = ${fmt(p.m)} × ${F.cv} = ${fmt(r.Emax)} MJ`],ans:fmt(r.Emax)+' MJ'};
  const E2=pick([100,150,200,250,340,500]);
  const q2={q:tx('q2',{E:E2}),steps:['m = E ÷ CV',`${E2} ÷ 50 = ${fmt(E2/50)} kg · ${E2} ÷ 17 = ${fmt(E2/17)} kg`],ans:tx('a2',{l:fmt(E2/50),w:fmt(E2/17)})};
  const [g3,cv3]=pick([[2,50],[4,55],[5,17],[2,142],[4,33],[5,46],[3,47]]);
  const q3={q:tx('q3',{g:g3,kJ:g3*cv3}),steps:[tx('s3a'),`${g3*cv3} ÷ ${g3} = ${cv3} kJ/g = ${cv3} MJ/kg`],ans:cv3+' MJ/kg'};
  const m4=pick([1,2,4,8]), p4=pick([10,20,25,50]), c4=m4*12/16, cc=c4*p4/100;
  const q4={q:tx('q4',{m:m4,p:p4}),steps:[tx('s4a',{m:m4,c:fmt(c4)}),tx('s4b',{c:fmt(c4),p:p4,cc:fmt(cc)}),`m(CO) = ${fmt(cc)} × 28 ÷ 12 = ${fmt(cc*28/12)} kg`],ans:fmt(cc*28/12)+' kg CO'};
  const ft=pick([['water','heat'],['co2','oxy'],['sand','oxy'],['blanket','oxy'],['valve','fuel'],['break','fuel']]);
  const q5={q:tx('q5',{x:tx('fx.'+ft[0])}),steps:[tx('s5a'),tx('fy.'+ft[0])],ans:tx('fs.'+ft[1])};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  [['fbio','CH₄ + CO₂'],['fh2','H₂'],['flpg','C₄H₁₀'],['fpet','C₈H₁₈'],['fker','C₁₂H₂₆'],['fwood','🪵'],['fcoal','C'],['fch4','CH₄']].forEach(([g,f])=>{
    (KW[g]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(!best||i<best[1]||(i===best[1]&&w.length>best[2]))) best=[f,i,w.length]; }); });
  if(best) setP('fuel',best[0]);
  nums.forEach(n=>{ const a=after(x,n);
    if(a.startsWith('%')){ setP('air',n.v); n.kind='used'; }
    else if(n.kind==='mass'){ setP('m',n.v*n.f); } }); },
tests:[
  ["en","LPG vs firewood for cooking: calorific value of 1 kg of LPG","cook",{"fuel":"C₄H₁₀","m":1}],
  ["en","petrol car: combustion of 30 kg of petrol in the engine, calorific value","car",{"fuel":"C₈H₁₈","m":30}],
  ["en","rocket fuel: 100 kg of liquid hydrogen, calorific value","rocket",{"fuel":"H₂","m":100}],
  ["en","biogas plant on a farm: 10 kg of biogas burned with only 70% of the air needed","biogas",{"fuel":"CH₄ + CO₂","m":10,"air":70}],
  ["en","a blocked burner gets only 60% air: incomplete combustion makes carbon monoxide","cook",{"air":60}],
  ["es","combustible de cohete: 100 kg de hidrógeno líquido, poder calorífico","rocket",{"fuel":"H₂","m":100}],
  ["hi","गोबर गैस संयंत्र: 10 किलो बायोगैस का दहन","biogas",{"fuel":"CH₄ + CO₂","m":10}],
  ["te","వంటకు ఎల్పీజీ, కట్టెలు: కెలోరిఫిక్ విలువ","cook",{"fuel":"C₄H₁₀"}],
  ["ta","பெட்ரோல் கார்: 30 கிலோ பெட்ரோல் எரிதல், கலோரி மதிப்பு","car",{"fuel":"C₈H₁₈","m":30}],
  ["kn","ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್: ಇಂಧನಕ್ಕೆ ಗಾಳಿ ಕಡಿಮೆ, 60% ಮಾತ್ರ, ಅಪೂರ್ಣ ದಹನ","cook",{"air":60}]
],
i18n:{
 en:{
  "sw.i.cook":"A cook burns {m} kg (kilograms) of {fn} on a stove.","sw.i.car":"A car engine burns {m} kg (kilograms) of {fn}.","sw.i.rocket":"A rocket burns {m} kg (kilograms) of {fn}.","sw.i.biogas":"A farm burns {m} kg (kilograms) of {fn} from its biogas plant for cooking.","sw.i.other":"We burn {m} kg of {fn}.","sw.air":"The air supply is {a}% of what the fuel needs.","sw.idea":"Burning means a fuel joins with <b>oxygen</b> from the air and gives out heat. The <b>calorific value</b> is the heat from burning 1 kg fully: {cv} MJ for {fn} (MJ: a big unit of energy).","sw.max":"Most heat possible: {m} × {cv} = <b>{Emax} MJ</b>.","sw.fullC":"With {a}% air there is enough oxygen, so it burns <b>completely</b> with a clean blue flame: we get all {E} MJ, plus carbon dioxide and water.","sw.fullH":"With {a}% air there is enough oxygen, so all {E} MJ comes out. Hydrogen burns to water only.","sw.partH":"Only {a}% of the air needed: some hydrogen cannot burn, so we get just <b>{E} MJ</b>.","sw.part":"Only {a}% of the air needed: it burns <b>incompletely</b> with a yellow, smoky flame and gives just {E} MJ.","sw.co":"{co} of carbon monoxide forms: a <b>poisonous</b> gas you cannot see or smell.","sw.soot":"{s} of black soot forms.","sw.never":"Never burn fuel in a closed room.","sw.try":"Try it: slide the air supply below 100% and watch the flame turn yellow and the poison warning appear.",
  "name":"Combustion & Calorific Value",
  "fsub":"the calorific value is the heat given by burning 1 kg of a fuel completely; too little air gives poisonous carbon monoxide and soot",
  "idea":"A fuel burns by reacting with oxygen and gives out heat. The calorific value is the heat released when 1 kg of the fuel burns completely, in MJ/kg (the same number as kJ/g). Hydrogen has the highest value, then LPG, methane and petrol; wood and dung cakes are much lower. With plenty of air, a hydrocarbon burns completely to carbon dioxide and water with a clean blue flame. With too little air, combustion is incomplete: carbon monoxide and soot form, less heat is released and the flame turns yellow. A good fuel has a high calorific value, burns cleanly, is easy to store and transport, and is affordable.",
  "p.fuel":"fuel","p.m":"mass of fuel","p.air":"air supplied (% of what is needed)",
  "f.h2":"hydrogen","f.ch4":"methane (CNG)","f.lpg":"LPG (butane)","f.petrol":"petrol (octane)","f.kero":"kerosene","f.wood":"wood","f.coal":"charcoal (carbon)","f.biogas":"biogas (60% methane)",
  "ex.cook":"🍳 Cooking: LPG, wood or kerosene","ex.car":"🚗 Petrol in a car engine","ex.rocket":"🚀 Rocket fuel: liquid hydrogen","ex.biogas":"🐄 Biogas plant on a farm",
  "v.fuel":"fuel","v.cv":"calorific value","v.air":"air needed","v.E":"heat released","v.type":"combustion","v.co":"carbon monoxide formed","v.co2":"carbon dioxide formed",
  "t1":"{m} kg of {fn} (calorific value {cv} MJ/kg) can give up to {Emax} MJ; with this air supply it gives {E} MJ.",
  "t2.ok":"With enough oxygen ({air}% of what is needed) combustion is complete: the flame is blue and the products are carbon dioxide and water.",
  "t2.h2":"Hydrogen burns to water only: no carbon dioxide and no carbon monoxide.",
  "t2.co":"Only {air}% of the oxygen needed: combustion is incomplete, {co} of carbon monoxide forms and the flame turns yellow and sooty. Carbon monoxide has no colour or smell and is poisonous: stoves, heaters, generators and charcoal burners must never be used in a closed room.",
  "t2.h2lo":"Only {air}% of the oxygen needed: some hydrogen stays unburnt, so less heat is released.",
  "t3":"Ask: why does a clean gas burner give a blue flame, but a blocked one a yellow, sooty flame? (Blue: enough air, complete combustion. Yellow: too little air, soot and carbon monoxide.)",
  "t4.cook":"Per kg, LPG (about 50 MJ) gives three times the heat of wood (about 17 MJ) and burns cleanly. Smoke from wood and dung-cake fires indoors harms the lungs, which is why clean cooking gas matters.",
  "t4.car":"A car engine burns petrol vapour with air. The catalytic converter turns leftover carbon monoxide into carbon dioxide. An engine must never be left running in a closed garage.",
  "t4.rocket":"Rocket engines burn liquid hydrogen with liquid oxygen. Hydrogen has the highest calorific value of any fuel, about 142 MJ/kg, and its only product is water.",
  "t4.biogas":"In a biogas plant, cow dung rots without air and gives a gas that is about 60% methane and 40% carbon dioxide. Villages use it for cooking and lighting, and the leftover slurry is good manure.",
  "c.complete":"complete combustion","c.incomplete":"incomplete combustion","c.poison":"poisonous gas","c.cv":"calorific value (MJ/kg)","c.airq":"air supplied",
  "q1":"On the board: {m} kg of {fn} burns completely. Its calorific value is {cv} MJ/kg. How much heat is released?",
  "q2":"A family needs {E} MJ of heat a month for cooking. How many kg of LPG (50 MJ/kg) would that take, and how many kg of wood (17 MJ/kg)?",
  "a2":"LPG: {l} kg · wood: {w} kg",
  "q3":"In a lab calorimeter, burning {g} g of a fuel releases {kJ} kJ of heat. What is its calorific value in MJ/kg?",
  "s3a":"calorific value = heat released ÷ mass burned",
  "q4":"A blocked burner turns {p}% of the carbon in {m} kg of methane, CH₄, into carbon monoxide instead of carbon dioxide. What mass of CO forms? (C = 12, H = 1, O = 16)",
  "s4a":"carbon in the methane = {m} × 12 ÷ 16 = {c} kg",
  "s4b":"carbon turned into CO = {c} × {p} ÷ 100 = {cc} kg",
  "t5":"Fire triangle: burning needs fuel, oxygen (air) and heat to reach the ignition temperature, the lowest temperature at which a substance catches fire. Take away any one side and the fire goes out. Petrol and LPG have low ignition temperatures, so they are inflammable.",
  "t6":"Fighting fires: water cools burning wood below its ignition temperature; a CO₂ extinguisher or a fire blanket cuts off the oxygen; closing the gas valve removes the fuel. Never use water on an electrical or oil fire: switch off the power and use CO₂ or dry powder.",
  "q5":"{x}. Which side of the fire triangle is removed?",
  "s5a":"Fire triangle: fuel + oxygen + heat (ignition temperature). Remove one side and the fire stops.",
  "fx.water":"Firefighters spray water on burning wood","fx.co2":"A CO₂ extinguisher is used on a burning electrical panel","fx.sand":"Sand is thrown on a small oil fire","fx.blanket":"A fire blanket is put over a burning pan","fx.valve":"The gas valve of a burning stove is closed","fx.break":"Foresters clear a strip of land in front of a forest fire",
  "fy.water":"Water takes heat away and cools the wood below its ignition temperature.","fy.co2":"Heavy CO₂ gas covers the fire and keeps oxygen away (and does not conduct electricity).","fy.sand":"Sand covers the oil and keeps air away.","fy.blanket":"The blanket shuts out the air.","fy.valve":"No more gas reaches the flame.","fy.break":"There is nothing left to burn in the cleared strip.",
  "fs.heat":"heat","fs.oxy":"oxygen","fs.fuel":"fuel"
 },
 es:{
  "sw.i.cook":"Un cocinero quema {m} kg (kilogramos) de {fn} en un fogón.","sw.i.car":"El motor de un coche quema {m} kg (kilogramos) de {fn}.","sw.i.rocket":"Un cohete quema {m} kg (kilogramos) de {fn}.","sw.i.biogas":"Una granja quema {m} kg (kilogramos) de {fn} de su planta de biogás para cocinar.","sw.i.other":"Quemamos {m} kg de {fn}.","sw.air":"El aire que llega es el {a}% del que necesita el combustible.","sw.idea":"Quemar significa que un combustible se une con el <b>oxígeno</b> del aire y desprende calor. El <b>poder calorífico</b> es el calor que da 1 kg al quemarse del todo: {cv} MJ para {fn} (MJ: una unidad grande de energía).","sw.max":"El máximo calor posible: {m} × {cv} = <b>{Emax} MJ</b>.","sw.fullC":"Con un {a}% de aire hay oxígeno suficiente, así que arde de forma <b>completa</b> con una llama azul y limpia: obtenemos los {E} MJ, además de dióxido de carbono y agua.","sw.fullH":"Con un {a}% de aire hay oxígeno suficiente, así que salen los {E} MJ. El hidrógeno al arder solo da agua.","sw.partH":"Solo hay un {a}% del aire necesario: parte del hidrógeno no puede arder, así que obtenemos solo <b>{E} MJ</b>.","sw.part":"Solo hay un {a}% del aire necesario: arde de forma <b>incompleta</b> con una llama amarilla y humeante y da solo {E} MJ.","sw.co":"Se forman {co} de monóxido de carbono: un gas <b>venenoso</b> que no se ve ni se huele.","sw.soot":"Se forman {s} de hollín negro.","sw.never":"Nunca quemes combustible en una habitación cerrada.","sw.try":"Pruébalo: baja el aire por debajo del 100% y mira cómo la llama se vuelve amarilla y aparece el aviso de veneno.",
  "name":"Combustión y poder calorífico",
  "fsub":"el poder calorífico es el calor que da 1 kg de combustible al arder por completo; con poco aire se forman hollín y monóxido de carbono, que es venenoso",
  "idea":"Un combustible arde al reaccionar con el oxígeno y desprende calor. El poder calorífico es el calor liberado cuando 1 kg del combustible arde por completo, en MJ/kg (el mismo número que kJ/g). El hidrógeno tiene el valor más alto, luego el GLP, el metano y la gasolina; la leña y las tortas de estiércol dan mucho menos. Con mucho aire, un hidrocarburo arde por completo y da dióxido de carbono y agua con una llama azul y limpia. Con poco aire la combustión es incompleta: se forman monóxido de carbono y hollín, se libera menos calor y la llama se vuelve amarilla. Un buen combustible tiene alto poder calorífico, arde limpio, es fácil de guardar y transportar, y es asequible.",
  "p.fuel":"combustible","p.m":"masa de combustible","p.air":"aire aportado (% del necesario)",
  "f.h2":"hidrógeno","f.ch4":"metano (GNC)","f.lpg":"GLP (butano)","f.petrol":"gasolina (octano)","f.kero":"queroseno","f.wood":"leña","f.coal":"carbón vegetal (carbono)","f.biogas":"biogás (60% metano)",
  "ex.cook":"🍳 Cocinar: GLP, leña o queroseno","ex.car":"🚗 Gasolina en el motor de un coche","ex.rocket":"🚀 Combustible de cohete: hidrógeno líquido","ex.biogas":"🐄 Planta de biogás en una granja",
  "v.fuel":"combustible","v.cv":"poder calorífico","v.air":"aire necesario","v.E":"calor liberado","v.type":"combustión","v.co":"monóxido de carbono formado","v.co2":"dióxido de carbono formado",
  "t1":"{m} kg de {fn} (poder calorífico {cv} MJ/kg) pueden dar hasta {Emax} MJ; con este aporte de aire dan {E} MJ.",
  "t2.ok":"Con oxígeno suficiente ({air}% del necesario) la combustión es completa: la llama es azul y los productos son dióxido de carbono y agua.",
  "t2.h2":"El hidrógeno arde dando solo agua: ni dióxido ni monóxido de carbono.",
  "t2.co":"Solo hay un {air}% del oxígeno necesario: la combustión es incompleta, se forman {co} de monóxido de carbono y la llama se vuelve amarilla y con hollín. El monóxido de carbono no tiene color ni olor y es venenoso: nunca se deben usar cocinas, estufas, generadores ni braseros de carbón en un cuarto cerrado.",
  "t2.h2lo":"Solo hay un {air}% del oxígeno necesario: parte del hidrógeno no arde y se libera menos calor.",
  "t3":"Pregunta: ¿por qué un quemador de gas limpio da una llama azul y uno obstruido una llama amarilla con hollín? (Azul: aire suficiente, combustión completa. Amarilla: poco aire, hollín y monóxido de carbono.)",
  "t4.cook":"Por kg, el GLP (unos 50 MJ) da tres veces el calor de la leña (unos 17 MJ) y arde limpio. El humo de fogones de leña o estiércol dentro de casa daña los pulmones; por eso importa el gas de cocina limpio.",
  "t4.car":"El motor de un coche quema vapor de gasolina con aire. El catalizador convierte el monóxido de carbono que queda en dióxido de carbono. Nunca se debe dejar un motor encendido en un garaje cerrado.",
  "t4.rocket":"Los motores de cohete queman hidrógeno líquido con oxígeno líquido. El hidrógeno tiene el mayor poder calorífico de todos los combustibles, unos 142 MJ/kg, y su único producto es agua.",
  "t4.biogas":"En una planta de biogás, el estiércol de vaca se descompone sin aire y da un gas con un 60% de metano y un 40% de dióxido de carbono. Las aldeas lo usan para cocinar e iluminar, y el lodo que queda es buen abono.",
  "c.complete":"combustión completa","c.incomplete":"combustión incompleta","c.poison":"gas venenoso","c.cv":"poder calorífico (MJ/kg)","c.airq":"aire aportado",
  "q1":"En la pizarra: {m} kg de {fn} arden por completo. Su poder calorífico es {cv} MJ/kg. ¿Cuánto calor se libera?",
  "q2":"Una familia necesita {E} MJ de calor al mes para cocinar. ¿Cuántos kg de GLP (50 MJ/kg) serían, y cuántos kg de leña (17 MJ/kg)?",
  "a2":"GLP: {l} kg · leña: {w} kg",
  "q3":"En un calorímetro de laboratorio, al quemar {g} g de un combustible se liberan {kJ} kJ de calor. ¿Cuál es su poder calorífico en MJ/kg?",
  "s3a":"poder calorífico = calor liberado ÷ masa quemada",
  "q4":"Un quemador obstruido convierte el {p}% del carbono de {m} kg de metano, CH₄, en monóxido de carbono en lugar de dióxido. ¿Qué masa de CO se forma? (C = 12, H = 1, O = 16)",
  "s4a":"carbono del metano = {m} × 12 ÷ 16 = {c} kg",
  "s4b":"carbono que pasa a CO = {c} × {p} ÷ 100 = {cc} kg",
  "t5":"Triángulo del fuego: la combustión necesita combustible, oxígeno (aire) y calor para llegar a la temperatura de ignición, la menor temperatura a la que una sustancia arde. Si se quita un lado, el fuego se apaga. La gasolina y el GLP tienen temperatura de ignición baja: son inflamables.",
  "t6":"Apagar incendios: el agua enfría la madera por debajo de su temperatura de ignición; un extintor de CO₂ o una manta ignífuga cortan el oxígeno; cerrar la llave del gas quita el combustible. Nunca uses agua en un fuego eléctrico o de aceite: corta la corriente y usa CO₂ o polvo seco.",
  "q5":"{x}. ¿Qué lado del triángulo del fuego se quita?",
  "s5a":"Triángulo del fuego: combustible + oxígeno + calor (temperatura de ignición). Si se quita un lado, el fuego se detiene.",
  "fx.water":"Los bomberos echan agua sobre leña que arde","fx.co2":"Se usa un extintor de CO₂ en un tablero eléctrico en llamas","fx.sand":"Se echa arena sobre un pequeño fuego de aceite","fx.blanket":"Se pone una manta ignífuga sobre una sartén en llamas","fx.valve":"Se cierra la llave del gas de una estufa en llamas","fx.break":"Los guardabosques limpian una franja de tierra delante de un incendio forestal",
  "fy.water":"El agua quita calor y enfría la madera por debajo de su temperatura de ignición.","fy.co2":"El CO₂, más pesado, cubre el fuego y aparta el oxígeno (y no conduce la electricidad).","fy.sand":"La arena cubre el aceite y aparta el aire.","fy.blanket":"La manta impide que llegue el aire.","fy.valve":"Ya no llega gas a la llama.","fy.break":"En la franja limpia no queda nada que arda.",
  "fs.heat":"el calor","fs.oxy":"el oxígeno","fs.fuel":"el combustible"
 },
 hi:{
  "sw.i.cook":"एक रसोइया चूल्हे पर {m} kg (किलोग्राम) {fn} जलाता है।","sw.i.car":"एक कार का इंजन {m} kg (किलोग्राम) {fn} जलाता है।","sw.i.rocket":"एक रॉकेट {m} kg (किलोग्राम) {fn} जलाता है।","sw.i.biogas":"एक खेत खाना पकाने के लिए अपने बायोगैस संयंत्र की {m} kg (किलोग्राम) {fn} जलाता है।","sw.i.other":"हम {m} kg {fn} जलाते हैं।","sw.air":"हवा की आपूर्ति ईंधन की ज़रूरत का {a}% है।","sw.idea":"जलने का मतलब है कि ईंधन हवा की <b>ऑक्सीजन</b> से जुड़ता है और ऊष्मा देता है। <b>ऊष्मीय मान</b> 1 kg को पूरा जलाने से मिली ऊष्मा है: {fn} के लिए {cv} MJ (MJ: ऊर्जा की एक बड़ी इकाई)।","sw.max":"सबसे ज़्यादा संभव ऊष्मा: {m} × {cv} = <b>{Emax} MJ</b>।","sw.fullC":"{a}% हवा के साथ ऑक्सीजन काफ़ी है, इसलिए यह साफ़ नीली लौ के साथ <b>पूरी तरह</b> जलता है: हमें पूरे {E} MJ मिलते हैं, साथ में कार्बन डाइऑक्साइड और पानी।","sw.fullH":"{a}% हवा के साथ ऑक्सीजन काफ़ी है, इसलिए पूरे {E} MJ निकलते हैं। हाइड्रोजन जलकर सिर्फ़ पानी बनाती है।","sw.partH":"ज़रूरी हवा का सिर्फ़ {a}%: कुछ हाइड्रोजन जल नहीं पाती, इसलिए हमें बस <b>{E} MJ</b> मिलते हैं।","sw.part":"ज़रूरी हवा का सिर्फ़ {a}%: यह पीली, धुएँ वाली लौ के साथ <b>अधूरा</b> जलता है और बस {E} MJ देता है।","sw.co":"{co} कार्बन मोनोऑक्साइड बनती है: एक <b>ज़हरीली</b> गैस जिसे आप न देख सकते हैं न सूँघ सकते हैं।","sw.soot":"{s} काली कालिख बनती है।","sw.never":"बंद कमरे में कभी ईंधन मत जलाइए।","sw.try":"करके देखिए: हवा की आपूर्ति 100% से नीचे खिसकाइए और लौ को पीला होते और ज़हर की चेतावनी आते देखिए।",
  "name":"दहन और ऊष्मीय मान",
  "fsub":"ऊष्मीय मान वह ऊष्मा है जो 1 kg ईंधन के पूर्ण दहन से मिलती है; कम वायु में विषैली कार्बन मोनोऑक्साइड और कालिख बनती है",
  "idea":"ईंधन ऑक्सीजन से अभिक्रिया करके जलता है और ऊष्मा देता है। ऊष्मीय मान वह ऊष्मा है जो 1 kg ईंधन के पूरी तरह जलने पर निकलती है, MJ/kg में (यही संख्या kJ/g में भी)। हाइड्रोजन का मान सबसे अधिक है, फिर एलपीजी, मेथेन और पेट्रोल; लकड़ी और उपलों का बहुत कम। पर्याप्त वायु में हाइड्रोकार्बन पूरी तरह जलकर कार्बन डाइऑक्साइड और जल देता है, नीली साफ़ लौ के साथ। कम वायु में दहन अपूर्ण होता है: कार्बन मोनोऑक्साइड और कालिख बनती है, कम ऊष्मा मिलती है और लौ पीली हो जाती है। अच्छे ईंधन का ऊष्मीय मान अधिक होता है, वह साफ़ जलता है, रखने और ले जाने में आसान और सस्ता होता है।",
  "p.fuel":"ईंधन","p.m":"ईंधन का द्रव्यमान","p.air":"दी गई वायु (आवश्यक का %)",
  "f.h2":"हाइड्रोजन","f.ch4":"मेथेन (सीएनजी)","f.lpg":"एलपीजी (ब्यूटेन)","f.petrol":"पेट्रोल (ऑक्टेन)","f.kero":"मिट्टी का तेल","f.wood":"लकड़ी","f.coal":"लकड़ी का कोयला (कार्बन)","f.biogas":"बायोगैस (60% मेथेन)",
  "ex.cook":"🍳 खाना पकाना: एलपीजी, लकड़ी या मिट्टी का तेल","ex.car":"🚗 कार के इंजन में पेट्रोल","ex.rocket":"🚀 रॉकेट ईंधन: द्रव हाइड्रोजन","ex.biogas":"🐄 खेत पर गोबर गैस संयंत्र",
  "v.fuel":"ईंधन","v.cv":"ऊष्मीय मान","v.air":"आवश्यक वायु","v.E":"निकली ऊष्मा","v.type":"दहन","v.co":"बनी कार्बन मोनोऑक्साइड","v.co2":"बनी कार्बन डाइऑक्साइड",
  "t1":"{m} kg {fn} (ऊष्मीय मान {cv} MJ/kg) अधिकतम {Emax} MJ दे सकता है; इस वायु आपूर्ति में यह {E} MJ देता है।",
  "t2.ok":"पर्याप्त ऑक्सीजन (आवश्यक का {air}%) में दहन पूर्ण है: लौ नीली है और उत्पाद कार्बन डाइऑक्साइड और जल हैं।",
  "t2.h2":"हाइड्रोजन जलकर केवल जल बनाती है: न कार्बन डाइऑक्साइड, न कार्बन मोनोऑक्साइड।",
  "t2.co":"आवश्यक ऑक्सीजन का केवल {air}%: दहन अपूर्ण है, {co} कार्बन मोनोऑक्साइड बनती है और लौ पीली व कालिख भरी हो जाती है। कार्बन मोनोऑक्साइड रंगहीन, गंधहीन और विषैली है: चूल्हे, हीटर, जनरेटर और अंगीठी कभी भी बंद कमरे में न चलाएँ।",
  "t2.h2lo":"आवश्यक ऑक्सीजन का केवल {air}%: कुछ हाइड्रोजन बिना जले रह जाती है, इसलिए कम ऊष्मा निकलती है।",
  "t3":"पूछिए: साफ़ गैस बर्नर की लौ नीली और बंद बर्नर की लौ पीली, कालिख भरी क्यों होती है? (नीली: पर्याप्त वायु, पूर्ण दहन। पीली: कम वायु, कालिख और कार्बन मोनोऑक्साइड।)",
  "t4.cook":"प्रति kg, एलपीजी (लगभग 50 MJ) लकड़ी (लगभग 17 MJ) से तीन गुना ऊष्मा देती है और साफ़ जलती है। घर के अंदर लकड़ी और उपलों का धुआँ फेफड़ों को हानि पहुँचाता है, इसलिए स्वच्छ रसोई गैस ज़रूरी है।",
  "t4.car":"कार का इंजन पेट्रोल की वाष्प को वायु के साथ जलाता है। उत्प्रेरक परिवर्तक बची कार्बन मोनोऑक्साइड को कार्बन डाइऑक्साइड में बदलता है। बंद गैराज में इंजन कभी चालू न छोड़ें।",
  "t4.rocket":"रॉकेट इंजन द्रव हाइड्रोजन को द्रव ऑक्सीजन के साथ जलाते हैं। हाइड्रोजन का ऊष्मीय मान सभी ईंधनों में सबसे अधिक, लगभग 142 MJ/kg है, और उसका एकमात्र उत्पाद जल है।",
  "t4.biogas":"गोबर गैस संयंत्र में गोबर बिना वायु के सड़ता है और लगभग 60% मेथेन और 40% कार्बन डाइऑक्साइड वाली गैस देता है। गाँव इसे खाना पकाने और रोशनी के लिए उपयोग करते हैं, और बची घोल अच्छी खाद है।",
  "c.complete":"पूर्ण दहन","c.incomplete":"अपूर्ण दहन","c.poison":"विषैली गैस","c.cv":"ऊष्मीय मान (MJ/kg)","c.airq":"दी गई वायु",
  "q1":"बोर्ड पर: {m} kg {fn} पूरी तरह जलता है। उसका ऊष्मीय मान {cv} MJ/kg है। कितनी ऊष्मा निकलेगी?",
  "q2":"एक परिवार को खाना पकाने के लिए हर महीने {E} MJ ऊष्मा चाहिए। इसके लिए कितने kg एलपीजी (50 MJ/kg) और कितने kg लकड़ी (17 MJ/kg) लगेगी?",
  "a2":"एलपीजी: {l} kg · लकड़ी: {w} kg",
  "q3":"प्रयोगशाला के कैलोरीमीटर में {g} g ईंधन जलाने पर {kJ} kJ ऊष्मा निकलती है। उसका ऊष्मीय मान MJ/kg में कितना है?",
  "s3a":"ऊष्मीय मान = निकली ऊष्मा ÷ जला द्रव्यमान",
  "q4":"एक बंद बर्नर {m} kg मेथेन, CH₄, के {p}% कार्बन को कार्बन डाइऑक्साइड के बजाय कार्बन मोनोऑक्साइड में बदलता है। कितनी CO बनेगी? (C = 12, H = 1, O = 16)",
  "s4a":"मेथेन में कार्बन = {m} × 12 ÷ 16 = {c} kg",
  "s4b":"CO में बदला कार्बन = {c} × {p} ÷ 100 = {cc} kg",
  "t5":"अग्नि त्रिभुज: जलने के लिए ईंधन, ऑक्सीजन (वायु) और इतनी ऊष्मा चाहिए कि ज्वलन ताप तक पहुँचे, यानी वह न्यूनतम ताप जिस पर पदार्थ आग पकड़ता है। कोई एक भुजा हटा दें तो आग बुझ जाती है। पेट्रोल और एलपीजी का ज्वलन ताप कम है, इसलिए वे ज्वलनशील हैं।",
  "t6":"आग बुझाना: पानी जलती लकड़ी को ज्वलन ताप से नीचे ठंडा करता है; CO₂ अग्निशामक या अग्नि कंबल ऑक्सीजन रोकते हैं; गैस का वाल्व बंद करने से ईंधन हटता है। बिजली या तेल की आग पर कभी पानी न डालें: बिजली बंद करें और CO₂ या सूखा चूर्ण प्रयोग करें।",
  "q5":"{x}। अग्नि त्रिभुज की कौन सी भुजा हटाई गई?",
  "s5a":"अग्नि त्रिभुज: ईंधन + ऑक्सीजन + ऊष्मा (ज्वलन ताप)। एक भुजा हटाएँ तो आग रुक जाती है।",
  "fx.water":"अग्निशमन कर्मी जलती लकड़ी पर पानी डालते हैं","fx.co2":"जलते बिजली पैनल पर CO₂ अग्निशामक चलाया जाता है","fx.sand":"तेल की छोटी आग पर रेत डाली जाती है","fx.blanket":"जलती कड़ाही पर अग्नि कंबल डाला जाता है","fx.valve":"जलते चूल्हे का गैस वाल्व बंद किया जाता है","fx.break":"वनकर्मी जंगल की आग के आगे ज़मीन की एक पट्टी साफ़ करते हैं",
  "fy.water":"पानी ऊष्मा ले लेता है और लकड़ी को ज्वलन ताप से नीचे ठंडा करता है।","fy.co2":"भारी CO₂ गैस आग को ढककर ऑक्सीजन रोकती है (और बिजली का चालन नहीं करती)।","fy.sand":"रेत तेल को ढककर हवा रोकती है।","fy.blanket":"कंबल हवा को रोक देता है।","fy.valve":"लौ तक अब गैस नहीं पहुँचती।","fy.break":"साफ़ पट्टी में जलने को कुछ नहीं बचता।",
  "fs.heat":"ऊष्मा","fs.oxy":"ऑक्सीजन","fs.fuel":"ईंधन"
 },
 te:{
  "sw.i.cook":"ఒక వంటవాడు పొయ్యి మీద {m} kg (కిలోగ్రాములు) {fn} మండిస్తాడు.","sw.i.car":"ఒక కారు ఇంజిన్ {m} kg (కిలోగ్రాములు) {fn} మండిస్తుంది.","sw.i.rocket":"ఒక రాకెట్ {m} kg (కిలోగ్రాములు) {fn} మండిస్తుంది.","sw.i.biogas":"ఒక పొలం వంట కోసం తన బయోగ్యాస్ ప్లాంట్ నుంచి {m} kg (కిలోగ్రాములు) {fn} మండిస్తుంది.","sw.i.other":"మనం {m} kg {fn} మండిస్తాం.","sw.air":"అందే గాలి ఇంధనానికి కావలసినదానిలో {a}%.","sw.idea":"మండడం అంటే ఇంధనం గాలిలోని <b>ఆక్సిజన్‌తో</b> కలిసి వేడిని ఇవ్వడం. <b>కెలోరిఫిక్ విలువ</b> అంటే 1 kg పూర్తిగా మండితే వచ్చే వేడి: {fn} కి {cv} MJ (MJ: శక్తికి పెద్ద ప్రమాణం).","sw.max":"సాధ్యమైన గరిష్ఠ వేడి: {m} × {cv} = <b>{Emax} MJ</b>.","sw.fullC":"{a}% గాలితో ఆక్సిజన్ సరిపోతుంది, కాబట్టి అది శుభ్రమైన నీలి మంటతో <b>సంపూర్ణంగా</b> మండుతుంది: మనకు మొత్తం {E} MJ వస్తుంది, దానితో పాటు కార్బన్ డయాక్సైడ్, నీరు.","sw.fullH":"{a}% గాలితో ఆక్సిజన్ సరిపోతుంది, కాబట్టి మొత్తం {E} MJ వస్తుంది. హైడ్రోజన్ మండితే నీరు మాత్రమే వస్తుంది.","sw.partH":"కావలసిన గాలిలో కేవలం {a}%: కొంత హైడ్రోజన్ మండలేదు, కాబట్టి మనకు కేవలం <b>{E} MJ</b> వస్తుంది.","sw.part":"కావలసిన గాలిలో కేవలం {a}%: అది పసుపు రంగు, పొగ మంటతో <b>అసంపూర్ణంగా</b> మండి కేవలం {E} MJ ఇస్తుంది.","sw.co":"{co} కార్బన్ మోనాక్సైడ్ ఏర్పడుతుంది: కంటికి కనిపించని, వాసన రాని <b>విషపూరిత</b> వాయువు.","sw.soot":"{s} నల్లని మసి ఏర్పడుతుంది.","sw.never":"మూసిన గదిలో ఎప్పుడూ ఇంధనం మండించకండి.","sw.try":"ప్రయత్నించండి: గాలి సరఫరాను 100% కంటే కిందికి జరిపి మంట పసుపుగా మారడం, విష హెచ్చరిక రావడం చూడండి.",
  "name":"దహనం, కెలోరిఫిక్ విలువ",
  "fsub":"1 kg ఇంధనం పూర్తిగా మండినప్పుడు వచ్చే ఉష్ణమే కెలోరిఫిక్ విలువ; గాలి తక్కువైతే విషపూరిత కార్బన్ మోనాక్సైడ్, మసి ఏర్పడతాయి",
  "idea":"ఇంధనం ఆక్సిజన్‌తో చర్య జరిపి మండుతుంది, ఉష్ణాన్ని ఇస్తుంది. 1 kg ఇంధనం పూర్తిగా మండినప్పుడు విడుదలయ్యే ఉష్ణమే కెలోరిఫిక్ విలువ, MJ/kg లో (kJ/g లో కూడా అదే సంఖ్య). హైడ్రోజన్‌కు అత్యధిక విలువ, తర్వాత ఎల్పీజీ, మీథేన్, పెట్రోల్; కట్టెలు, పిడకలకు చాలా తక్కువ. తగినంత గాలిలో హైడ్రోకార్బన్ పూర్తిగా మండి కార్బన్ డయాక్సైడ్, నీరు ఇస్తుంది, నీలి రంగు శుభ్రమైన మంటతో. గాలి తక్కువైతే దహనం అసంపూర్ణం: కార్బన్ మోనాక్సైడ్, మసి ఏర్పడతాయి, తక్కువ ఉష్ణం వస్తుంది, మంట పసుపు రంగులోకి మారుతుంది. మంచి ఇంధనానికి అధిక కెలోరిఫిక్ విలువ ఉంటుంది, శుభ్రంగా మండుతుంది, నిల్వ చేయడం, రవాణా సులభం, ధర అందుబాటులో ఉంటుంది.",
  "p.fuel":"ఇంధనం","p.m":"ఇంధన ద్రవ్యరాశి","p.air":"ఇచ్చిన గాలి (కావలసినదానిలో %)",
  "f.h2":"హైడ్రోజన్","f.ch4":"మీథేన్ (సీఎన్జీ)","f.lpg":"ఎల్పీజీ (బ్యూటేన్)","f.petrol":"పెట్రోల్ (ఆక్టేన్)","f.kero":"కిరోసిన్","f.wood":"కట్టెలు","f.coal":"బొగ్గు (కార్బన్)","f.biogas":"బయోగ్యాస్ (60% మీథేన్)",
  "ex.cook":"🍳 వంట: ఎల్పీజీ, కట్టెలు లేదా కిరోసిన్","ex.car":"🚗 కారు ఇంజిన్‌లో పెట్రోల్","ex.rocket":"🚀 రాకెట్ ఇంధనం: ద్రవ హైడ్రోజన్","ex.biogas":"🐄 పొలంలో బయోగ్యాస్ ప్లాంట్",
  "v.fuel":"ఇంధనం","v.cv":"కెలోరిఫిక్ విలువ","v.air":"కావలసిన గాలి","v.E":"విడుదలైన ఉష్ణం","v.type":"దహనం","v.co":"ఏర్పడిన కార్బన్ మోనాక్సైడ్","v.co2":"ఏర్పడిన కార్బన్ డయాక్సైడ్",
  "t1":"{m} kg {fn} (కెలోరిఫిక్ విలువ {cv} MJ/kg) గరిష్ఠంగా {Emax} MJ ఇవ్వగలదు; ఈ గాలి సరఫరాతో {E} MJ ఇస్తుంది.",
  "t2.ok":"తగినంత ఆక్సిజన్ (కావలసినదానిలో {air}%) ఉంది, దహనం సంపూర్ణం: మంట నీలంగా ఉంది, ఉత్పన్నాలు కార్బన్ డయాక్సైడ్, నీరు.",
  "t2.h2":"హైడ్రోజన్ మండి నీటిని మాత్రమే ఇస్తుంది: కార్బన్ డయాక్సైడ్ గానీ, కార్బన్ మోనాక్సైడ్ గానీ రావు.",
  "t2.co":"కావలసిన ఆక్సిజన్‌లో {air}% మాత్రమే: దహనం అసంపూర్ణం, {co} కార్బన్ మోనాక్సైడ్ ఏర్పడుతుంది, మంట పసుపుగా మసితో మారుతుంది. కార్బన్ మోనాక్సైడ్‌కు రంగు, వాసన లేవు, అది విషపూరితం: పొయ్యిలు, హీటర్లు, జనరేటర్లు, బొగ్గు కుంపట్లను మూసిన గదిలో ఎప్పుడూ వాడకూడదు.",
  "t2.h2lo":"కావలసిన ఆక్సిజన్‌లో {air}% మాత్రమే: కొంత హైడ్రోజన్ మండకుండా మిగులుతుంది, కాబట్టి తక్కువ ఉష్ణం వస్తుంది.",
  "t3":"అడగండి: శుభ్రమైన గ్యాస్ బర్నర్ మంట నీలంగా, మూసుకుపోయిన బర్నర్ మంట పసుపుగా మసితో ఎందుకు ఉంటుంది? (నీలం: తగినంత గాలి, సంపూర్ణ దహనం. పసుపు: తక్కువ గాలి, మసి, కార్బన్ మోనాక్సైడ్.)",
  "t4.cook":"kg కు ఎల్పీజీ (సుమారు 50 MJ) కట్టెల (సుమారు 17 MJ) కంటే మూడు రెట్లు ఉష్ణం ఇస్తుంది, శుభ్రంగా మండుతుంది. ఇంట్లో కట్టెలు, పిడకల పొగ ఊపిరితిత్తులకు హాని చేస్తుంది, అందుకే శుభ్రమైన వంట గ్యాస్ ముఖ్యం.",
  "t4.car":"కారు ఇంజిన్ పెట్రోల్ ఆవిరిని గాలితో మండిస్తుంది. ఉత్ప్రేరక పరివర్తకం మిగిలిన కార్బన్ మోనాక్సైడ్‌ను కార్బన్ డయాక్సైడ్‌గా మారుస్తుంది. మూసిన గ్యారేజీలో ఇంజిన్‌ను ఎప్పుడూ నడుపుతూ వదలకూడదు.",
  "t4.rocket":"రాకెట్ ఇంజిన్లు ద్రవ హైడ్రోజన్‌ను ద్రవ ఆక్సిజన్‌తో మండిస్తాయి. అన్ని ఇంధనాల్లో హైడ్రోజన్‌కు అత్యధిక కెలోరిఫిక్ విలువ, సుమారు 142 MJ/kg, దాని ఏకైక ఉత్పన్నం నీరు.",
  "t4.biogas":"బయోగ్యాస్ ప్లాంట్‌లో పశువుల పేడ గాలి లేకుండా కుళ్లి సుమారు 60% మీథేన్, 40% కార్బన్ డయాక్సైడ్ ఉన్న వాయువు ఇస్తుంది. గ్రామాలు దీన్ని వంటకు, వెలుతురుకు వాడతాయి, మిగిలిన బురద మంచి ఎరువు.",
  "c.complete":"సంపూర్ణ దహనం","c.incomplete":"అసంపూర్ణ దహనం","c.poison":"విష వాయువు","c.cv":"కెలోరిఫిక్ విలువ (MJ/kg)","c.airq":"ఇచ్చిన గాలి",
  "q1":"బోర్డుపై: {m} kg {fn} పూర్తిగా మండుతుంది. దాని కెలోరిఫిక్ విలువ {cv} MJ/kg. ఎంత ఉష్ణం విడుదలవుతుంది?",
  "q2":"ఒక కుటుంబానికి వంటకు నెలకు {E} MJ ఉష్ణం కావాలి. దానికి ఎన్ని kg ఎల్పీజీ (50 MJ/kg), ఎన్ని kg కట్టెలు (17 MJ/kg) కావాలి?",
  "a2":"ఎల్పీజీ: {l} kg · కట్టెలు: {w} kg",
  "q3":"ప్రయోగశాల కెలోరీమీటర్‌లో {g} g ఇంధనం మండిస్తే {kJ} kJ ఉష్ణం విడుదలవుతుంది. దాని కెలోరిఫిక్ విలువ MJ/kg లో ఎంత?",
  "s3a":"కెలోరిఫిక్ విలువ = విడుదలైన ఉష్ణం ÷ మండిన ద్రవ్యరాశి",
  "q4":"మూసుకుపోయిన బర్నర్ {m} kg మీథేన్, CH₄, లోని కార్బన్‌లో {p}% ను కార్బన్ డయాక్సైడ్‌కు బదులు కార్బన్ మోనాక్సైడ్‌గా మారుస్తుంది. ఎంత CO ఏర్పడుతుంది? (C = 12, H = 1, O = 16)",
  "s4a":"మీథేన్‌లో కార్బన్ = {m} × 12 ÷ 16 = {c} kg",
  "s4b":"CO గా మారిన కార్బన్ = {c} × {p} ÷ 100 = {cc} kg",
  "t5":"అగ్ని త్రిభుజం: మండడానికి ఇంధనం, ఆక్సిజన్ (గాలి), జ్వలన ఉష్ణోగ్రతకు చేరేంత ఉష్ణం కావాలి; జ్వలన ఉష్ణోగ్రత అంటే పదార్థం మంటపట్టే కనిష్ఠ ఉష్ణోగ్రత. ఏదో ఒక భుజాన్ని తీసేస్తే మంట ఆరిపోతుంది. పెట్రోలు, ఎల్పీజీల జ్వలన ఉష్ణోగ్రత తక్కువ, కాబట్టి అవి త్వరగా మండేవి.",
  "t6":"మంటలు ఆర్పడం: నీరు మండే కట్టెను జ్వలన ఉష్ణోగ్రత కంటే కిందకు చల్లబరుస్తుంది; CO₂ అగ్నిమాపక యంత్రం లేదా అగ్ని దుప్పటి ఆక్సిజన్‌ను అడ్డుకుంటాయి; గ్యాస్ వాల్వ్ మూస్తే ఇంధనం ఆగుతుంది. విద్యుత్ లేదా నూనె మంటపై ఎప్పుడూ నీరు పోయవద్దు: విద్యుత్ ఆపి CO₂ లేదా పొడి చూర్ణం వాడండి.",
  "q5":"{x}. అగ్ని త్రిభుజంలో ఏ భుజాన్ని తొలగించారు?",
  "s5a":"అగ్ని త్రిభుజం: ఇంధనం + ఆక్సిజన్ + ఉష్ణం (జ్వలన ఉష్ణోగ్రత). ఒక భుజం తీసేస్తే మంట ఆగుతుంది.",
  "fx.water":"అగ్నిమాపక సిబ్బంది మండే కట్టెలపై నీరు చల్లుతారు","fx.co2":"మండే విద్యుత్ ప్యానెల్‌పై CO₂ అగ్నిమాపక యంత్రం వాడతారు","fx.sand":"చిన్న నూనె మంటపై ఇసుక చల్లుతారు","fx.blanket":"మండే బాణలిపై అగ్ని దుప్పటి కప్పుతారు","fx.valve":"మండే పొయ్యి గ్యాస్ వాల్వ్ మూస్తారు","fx.break":"అటవీ సిబ్బంది అడవి మంట ముందు ఒక భూమి పట్టీని శుభ్రం చేస్తారు",
  "fy.water":"నీరు ఉష్ణాన్ని తీసుకుని కట్టెను జ్వలన ఉష్ణోగ్రత కంటే కిందకు చల్లబరుస్తుంది.","fy.co2":"బరువైన CO₂ వాయువు మంటను కప్పి ఆక్సిజన్‌ను అడ్డుకుంటుంది (విద్యుత్తును ప్రసరించదు).","fy.sand":"ఇసుక నూనెను కప్పి గాలిని అడ్డుకుంటుంది.","fy.blanket":"దుప్పటి గాలిని ఆపుతుంది.","fy.valve":"మంటకు ఇక గ్యాస్ చేరదు.","fy.break":"శుభ్రం చేసిన పట్టీలో మండడానికి ఏమీ మిగలదు.",
  "fs.heat":"ఉష్ణం","fs.oxy":"ఆక్సిజన్","fs.fuel":"ఇంధనం"
 },
 ta:{
  "sw.i.cook":"ஒரு சமையல்காரர் அடுப்பில் {m} kg (கிலோகிராம்) {fn} எரிக்கிறார்.","sw.i.car":"ஒரு கார் இயந்திரம் {m} kg (கிலோகிராம்) {fn} எரிக்கிறது.","sw.i.rocket":"ஒரு ராக்கெட் {m} kg (கிலோகிராம்) {fn} எரிக்கிறது.","sw.i.biogas":"ஒரு பண்ணை சமைக்கத் தன் உயிர்வாயு நிலையத்திலிருந்து {m} kg (கிலோகிராம்) {fn} எரிக்கிறது.","sw.i.other":"நாம் {m} kg {fn} எரிக்கிறோம்.","sw.air":"கிடைக்கும் காற்று எரிபொருளுக்குத் தேவையானதில் {a}%.","sw.idea":"எரிதல் என்றால் எரிபொருள் காற்றிலுள்ள <b>ஆக்ஸிஜனுடன்</b> சேர்ந்து வெப்பம் தருவது. <b>கலோரி மதிப்பு</b> என்பது 1 kg முழுமையாக எரியும்போது கிடைக்கும் வெப்பம்: {fn} க்கு {cv} MJ (MJ: ஆற்றலின் பெரிய அலகு).","sw.max":"கிடைக்கக்கூடிய அதிகபட்ச வெப்பம்: {m} × {cv} = <b>{Emax} MJ</b>.","sw.fullC":"{a}% காற்றுடன் போதுமான ஆக்ஸிஜன் உள்ளது, எனவே அது சுத்தமான நீலச் சுடருடன் <b>முழுமையாக</b> எரிகிறது: நமக்கு முழு {E} MJ கிடைக்கிறது, கூடவே கார்பன் டைஆக்சைடும் நீரும்.","sw.fullH":"{a}% காற்றுடன் போதுமான ஆக்ஸிஜன் உள்ளது, எனவே முழு {E} MJ வெளிவருகிறது. ஹைட்ரஜன் எரிந்து நீர் மட்டுமே ஆகிறது.","sw.partH":"தேவையான காற்றில் {a}% மட்டுமே: சிறிது ஹைட்ரஜன் எரிய முடியாது, எனவே நமக்கு <b>{E} MJ</b> மட்டுமே கிடைக்கிறது.","sw.part":"தேவையான காற்றில் {a}% மட்டுமே: அது மஞ்சள், புகை நிறைந்த சுடருடன் <b>முழுமையற்ற</b> முறையில் எரிந்து {E} MJ மட்டுமே தருகிறது.","sw.co":"{co} கார்பன் மோனாக்சைடு உருவாகிறது: பார்க்கவோ முகரவோ முடியாத <b>நச்சு</b> வாயு.","sw.soot":"{s} கருப்புப் புகைக்கரி உருவாகிறது.","sw.never":"மூடிய அறையில் ஒருபோதும் எரிபொருளை எரிக்காதீர்கள்.","sw.try":"முயன்று பாருங்கள்: காற்று வழங்கலை 100% க்குக் கீழே நகர்த்தி, சுடர் மஞ்சளாவதையும் நச்சு எச்சரிக்கை தோன்றுவதையும் பாருங்கள்.",
  "name":"எரிதல் மற்றும் கலோரி மதிப்பு",
  "fsub":"1 kg எரிபொருள் முழுமையாக எரியும்போது கிடைக்கும் வெப்பமே கலோரி மதிப்பு; காற்று குறைந்தால் நச்சுக் கார்பன் மோனாக்சைடும் புகைக்கரியும் உருவாகும்",
  "idea":"எரிபொருள் ஆக்ஸிஜனுடன் வினைபுரிந்து எரிந்து வெப்பம் தருகிறது. 1 kg எரிபொருள் முழுமையாக எரியும்போது வெளியாகும் வெப்பமே கலோரி மதிப்பு, MJ/kg இல் (kJ/g இலும் அதே எண்). ஹைட்ரஜனுக்கு அதிக மதிப்பு, அடுத்து எல்பிஜி, மீத்தேன், பெட்ரோல்; விறகு, வறட்டிக்கு மிகக் குறைவு. போதுமான காற்றில் ஹைட்ரோகார்பன் முழுமையாக எரிந்து கார்பன் டை ஆக்சைடும் நீரும் தருகிறது, நீலநிறச் சுத்தமான சுடருடன். காற்று குறைந்தால் எரிதல் முழுமையற்றது: கார்பன் மோனாக்சைடும் புகைக்கரியும் உருவாகின்றன, குறைந்த வெப்பம் கிடைக்கிறது, சுடர் மஞ்சளாகிறது. நல்ல எரிபொருளுக்கு அதிக கலோரி மதிப்பு, சுத்தமான எரிதல், எளிதான சேமிப்பு, போக்குவரத்து, குறைந்த விலை இருக்கும்.",
  "p.fuel":"எரிபொருள்","p.m":"எரிபொருள் நிறை","p.air":"கொடுத்த காற்று (தேவையானதில் %)",
  "f.h2":"ஹைட்ரஜன்","f.ch4":"மீத்தேன் (சிஎன்ஜி)","f.lpg":"எல்பிஜி (பியூட்டேன்)","f.petrol":"பெட்ரோல் (ஆக்டேன்)","f.kero":"மண்ணெண்ணெய்","f.wood":"விறகு","f.coal":"கரி (கார்பன்)","f.biogas":"உயிர்வாயு (60% மீத்தேன்)",
  "ex.cook":"🍳 சமையல்: எல்பிஜி, விறகு அல்லது மண்ணெண்ணெய்","ex.car":"🚗 கார் இயந்திரத்தில் பெட்ரோல்","ex.rocket":"🚀 ராக்கெட் எரிபொருள்: திரவ ஹைட்ரஜன்","ex.biogas":"🐄 பண்ணையில் உயிர்வாயு ஆலை",
  "v.fuel":"எரிபொருள்","v.cv":"கலோரி மதிப்பு","v.air":"தேவையான காற்று","v.E":"வெளியான வெப்பம்","v.type":"எரிதல்","v.co":"உருவான கார்பன் மோனாக்சைடு","v.co2":"உருவான கார்பன் டை ஆக்சைடு",
  "t1":"{m} kg {fn} (கலோரி மதிப்பு {cv} MJ/kg) அதிகபட்சம் {Emax} MJ தர முடியும்; இந்தக் காற்று அளவில் {E} MJ தருகிறது.",
  "t2.ok":"போதுமான ஆக்ஸிஜன் (தேவையானதில் {air}%) உள்ளது, எரிதல் முழுமையானது: சுடர் நீலம், விளைபொருள்கள் கார்பன் டை ஆக்சைடும் நீரும்.",
  "t2.h2":"ஹைட்ரஜன் எரிந்து நீரை மட்டுமே தருகிறது: கார்பன் டை ஆக்சைடும் இல்லை, கார்பன் மோனாக்சைடும் இல்லை.",
  "t2.co":"தேவையான ஆக்ஸிஜனில் {air}% மட்டுமே: எரிதல் முழுமையற்றது, {co} கார்பன் மோனாக்சைடு உருவாகிறது, சுடர் மஞ்சளாகப் புகைக்கரியுடன் மாறுகிறது. கார்பன் மோனாக்சைடுக்கு நிறமோ மணமோ இல்லை, அது நச்சு: அடுப்பு, ஹீட்டர், ஜெனரேட்டர், கரி அடுப்பை மூடிய அறையில் ஒருபோதும் பயன்படுத்தக் கூடாது.",
  "t2.h2lo":"தேவையான ஆக்ஸிஜனில் {air}% மட்டுமே: சிறிது ஹைட்ரஜன் எரியாமல் இருக்கிறது, எனவே குறைந்த வெப்பம் வெளியாகிறது.",
  "t3":"கேளுங்கள்: சுத்தமான எரிவாயு பர்னரின் சுடர் நீலமாகவும் அடைபட்ட பர்னரின் சுடர் மஞ்சளாகப் புகைக்கரியுடனும் ஏன் இருக்கிறது? (நீலம்: போதுமான காற்று, முழு எரிதல். மஞ்சள்: குறைந்த காற்று, புகைக்கரி, கார்பன் மோனாக்சைடு.)",
  "t4.cook":"ஒரு kg க்கு எல்பிஜி (சுமார் 50 MJ) விறகை (சுமார் 17 MJ) விட மூன்று மடங்கு வெப்பம் தருகிறது, சுத்தமாக எரிகிறது. வீட்டுக்குள் விறகு, வறட்டிப் புகை நுரையீரலைப் பாதிக்கிறது, எனவே சுத்தமான சமையல் எரிவாயு முக்கியம்.",
  "t4.car":"கார் இயந்திரம் பெட்ரோல் ஆவியைக் காற்றுடன் எரிக்கிறது. வினையூக்க மாற்றி மீதமுள்ள கார்பன் மோனாக்சைடைக் கார்பன் டை ஆக்சைடாக மாற்றுகிறது. மூடிய கேரேஜில் இயந்திரத்தை ஒருபோதும் ஓடவிடக் கூடாது.",
  "t4.rocket":"ராக்கெட் இயந்திரங்கள் திரவ ஹைட்ரஜனைத் திரவ ஆக்ஸிஜனுடன் எரிக்கின்றன. எல்லா எரிபொருள்களிலும் ஹைட்ரஜனுக்கே அதிக கலோரி மதிப்பு, சுமார் 142 MJ/kg, அதன் ஒரே விளைபொருள் நீர்.",
  "t4.biogas":"உயிர்வாயு ஆலையில் மாட்டுச் சாணம் காற்றில்லாமல் அழுகி சுமார் 60% மீத்தேனும் 40% கார்பன் டை ஆக்சைடும் கொண்ட வாயுவைத் தருகிறது. கிராமங்கள் இதைச் சமையலுக்கும் விளக்குக்கும் பயன்படுத்துகின்றன, மீதமுள்ள கூழ் நல்ல உரம்.",
  "c.complete":"முழு எரிதல்","c.incomplete":"முழுமையற்ற எரிதல்","c.poison":"நச்சு வாயு","c.cv":"கலோரி மதிப்பு (MJ/kg)","c.airq":"கொடுத்த காற்று",
  "q1":"பலகையில்: {m} kg {fn} முழுமையாக எரிகிறது. அதன் கலோரி மதிப்பு {cv} MJ/kg. எவ்வளவு வெப்பம் வெளியாகும்?",
  "q2":"ஒரு குடும்பத்துக்குச் சமையலுக்கு மாதம் {E} MJ வெப்பம் தேவை. அதற்கு எத்தனை kg எல்பிஜி (50 MJ/kg), எத்தனை kg விறகு (17 MJ/kg) தேவை?",
  "a2":"எல்பிஜி: {l} kg · விறகு: {w} kg",
  "q3":"ஆய்வக கலோரிமீட்டரில் {g} g எரிபொருளை எரித்தால் {kJ} kJ வெப்பம் வெளியாகிறது. அதன் கலோரி மதிப்பு MJ/kg இல் எவ்வளவு?",
  "s3a":"கலோரி மதிப்பு = வெளியான வெப்பம் ÷ எரிந்த நிறை",
  "q4":"அடைபட்ட பர்னர் {m} kg மீத்தேன், CH₄, இல் உள்ள கார்பனில் {p}% ஐக் கார்பன் டை ஆக்சைடுக்குப் பதிலாகக் கார்பன் மோனாக்சைடாக மாற்றுகிறது. எவ்வளவு CO உருவாகும்? (C = 12, H = 1, O = 16)",
  "s4a":"மீத்தேனில் கார்பன் = {m} × 12 ÷ 16 = {c} kg",
  "s4b":"CO ஆக மாறிய கார்பன் = {c} × {p} ÷ 100 = {cc} kg",
  "t5":"தீ முக்கோணம்: எரிய எரிபொருள், ஆக்சிஜன் (காற்று), எரிவெப்பநிலையை அடையும் அளவு வெப்பம் தேவை; எரிவெப்பநிலை என்பது பொருள் தீப்பற்றும் மிகக் குறைந்த வெப்பநிலை. ஏதேனும் ஒரு பக்கத்தை நீக்கினால் தீ அணைகிறது. பெட்ரோல், எல்பிஜி ஆகியவற்றின் எரிவெப்பநிலை குறைவு; எனவே அவை எளிதில் தீப்பற்றும்.",
  "t6":"தீயணைத்தல்: நீர் எரியும் மரத்தை அதன் எரிவெப்பநிலைக்குக் கீழே குளிர்விக்கிறது; CO₂ தீயணைப்பான் அல்லது தீப் போர்வை ஆக்சிஜனைத் தடுக்கிறது; எரிவாயு வால்வை மூடினால் எரிபொருள் நீங்குகிறது. மின்சார அல்லது எண்ணெய்த் தீயில் ஒருபோதும் நீர் ஊற்றாதீர்கள்: மின்சாரத்தை அணைத்து CO₂ அல்லது உலர் தூளைப் பயன்படுத்துங்கள்.",
  "q5":"{x}. தீ முக்கோணத்தின் எந்தப் பக்கம் நீக்கப்படுகிறது?",
  "s5a":"தீ முக்கோணம்: எரிபொருள் + ஆக்சிஜன் + வெப்பம் (எரிவெப்பநிலை). ஒரு பக்கத்தை நீக்கினால் தீ நிற்கிறது.",
  "fx.water":"தீயணைப்பு வீரர்கள் எரியும் விறகின் மேல் நீர் பீய்ச்சுகிறார்கள்","fx.co2":"எரியும் மின் பலகையில் CO₂ தீயணைப்பான் பயன்படுத்தப்படுகிறது","fx.sand":"சிறிய எண்ணெய்த் தீயின் மேல் மணல் வீசப்படுகிறது","fx.blanket":"எரியும் வாணலியின் மேல் தீப் போர்வை போடப்படுகிறது","fx.valve":"எரியும் அடுப்பின் எரிவாயு வால்வு மூடப்படுகிறது","fx.break":"காட்டுத் தீக்கு முன்னால் வனத்துறையினர் ஒரு நிலப் பட்டையைச் சுத்தம் செய்கிறார்கள்",
  "fy.water":"நீர் வெப்பத்தை எடுத்து மரத்தை எரிவெப்பநிலைக்குக் கீழே குளிர்விக்கிறது.","fy.co2":"கனமான CO₂ வாயு தீயை மூடி ஆக்சிஜனைத் தடுக்கிறது (மின்சாரத்தைக் கடத்தாது).","fy.sand":"மணல் எண்ணெயை மூடிக் காற்றைத் தடுக்கிறது.","fy.blanket":"போர்வை காற்றைத் தடுக்கிறது.","fy.valve":"சுடருக்கு இனி எரிவாயு வருவதில்லை.","fy.break":"சுத்தம் செய்த பட்டையில் எரிய எதுவும் இல்லை.",
  "fs.heat":"வெப்பம்","fs.oxy":"ஆக்சிஜன்","fs.fuel":"எரிபொருள்"
 },
 kn:{
  "sw.i.cook":"ಒಬ್ಬ ಅಡುಗೆಯವರು ಒಲೆಯ ಮೇಲೆ {m} kg (ಕಿಲೋಗ್ರಾಂ) {fn} ಉರಿಸುತ್ತಾರೆ.","sw.i.car":"ಕಾರಿನ ಎಂಜಿನ್ {m} kg (ಕಿಲೋಗ್ರಾಂ) {fn} ಉರಿಸುತ್ತದೆ.","sw.i.rocket":"ಒಂದು ರಾಕೆಟ್ {m} kg (ಕಿಲೋಗ್ರಾಂ) {fn} ಉರಿಸುತ್ತದೆ.","sw.i.biogas":"ಒಂದು ಜಮೀನು ಅಡುಗೆಗಾಗಿ ತನ್ನ ಜೈವಿಕ ಅನಿಲ ಘಟಕದಿಂದ {m} kg (ಕಿಲೋಗ್ರಾಂ) {fn} ಉರಿಸುತ್ತದೆ.","sw.i.other":"ನಾವು {m} kg {fn} ಉರಿಸುತ್ತೇವೆ.","sw.air":"ಸಿಗುವ ಗಾಳಿ ಇಂಧನಕ್ಕೆ ಬೇಕಾದುದರ {a}%.","sw.idea":"ಉರಿಯುವುದು ಎಂದರೆ ಇಂಧನ ಗಾಳಿಯ <b>ಆಕ್ಸಿಜನ್</b> ಜೊತೆ ಸೇರಿ ಶಾಖ ಕೊಡುವುದು. <b>ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ</b> ಎಂದರೆ 1 kg ಪೂರ್ತಿ ಉರಿದಾಗ ಸಿಗುವ ಶಾಖ: {fn} ಗೆ {cv} MJ (MJ: ಶಕ್ತಿಯ ದೊಡ್ಡ ಏಕಮಾನ).","sw.max":"ಸಾಧ್ಯವಿರುವ ಗರಿಷ್ಠ ಶಾಖ: {m} × {cv} = <b>{Emax} MJ</b>.","sw.fullC":"{a}% ಗಾಳಿಯಿಂದ ಸಾಕಷ್ಟು ಆಕ್ಸಿಜನ್ ಇದೆ, ಆದ್ದರಿಂದ ಅದು ಶುದ್ಧ ನೀಲಿ ಜ್ವಾಲೆಯೊಂದಿಗೆ <b>ಪೂರ್ಣವಾಗಿ</b> ಉರಿಯುತ್ತದೆ: ನಮಗೆ ಪೂರ್ತಿ {E} MJ ಸಿಗುತ್ತದೆ, ಜೊತೆಗೆ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು.","sw.fullH":"{a}% ಗಾಳಿಯಿಂದ ಸಾಕಷ್ಟು ಆಕ್ಸಿಜನ್ ಇದೆ, ಆದ್ದರಿಂದ ಪೂರ್ತಿ {E} MJ ಹೊರಬರುತ್ತದೆ. ಹೈಡ್ರೋಜನ್ ಉರಿದು ನೀರು ಮಾತ್ರ ಆಗುತ್ತದೆ.","sw.partH":"ಬೇಕಾದ ಗಾಳಿಯ ಕೇವಲ {a}%: ಸ್ವಲ್ಪ ಹೈಡ್ರೋಜನ್ ಉರಿಯಲಾರದು, ಆದ್ದರಿಂದ ನಮಗೆ ಕೇವಲ <b>{E} MJ</b> ಸಿಗುತ್ತದೆ.","sw.part":"ಬೇಕಾದ ಗಾಳಿಯ ಕೇವಲ {a}%: ಅದು ಹಳದಿ, ಹೊಗೆಯ ಜ್ವಾಲೆಯೊಂದಿಗೆ <b>ಅಪೂರ್ಣವಾಗಿ</b> ಉರಿದು ಕೇವಲ {E} MJ ಕೊಡುತ್ತದೆ.","sw.co":"{co} ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತದೆ: ಕಾಣದ, ವಾಸನೆಯಿಲ್ಲದ <b>ವಿಷಕಾರಿ</b> ಅನಿಲ.","sw.soot":"{s} ಕಪ್ಪು ಮಸಿ ಉಂಟಾಗುತ್ತದೆ.","sw.never":"ಮುಚ್ಚಿದ ಕೋಣೆಯಲ್ಲಿ ಎಂದಿಗೂ ಇಂಧನ ಉರಿಸಬೇಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಗಾಳಿ ಪೂರೈಕೆಯನ್ನು 100% ಕ್ಕಿಂತ ಕೆಳಗೆ ಸರಿಸಿ, ಜ್ವಾಲೆ ಹಳದಿಯಾಗುವುದನ್ನು ಮತ್ತು ವಿಷದ ಎಚ್ಚರಿಕೆ ಬರುವುದನ್ನು ನೋಡಿ.",
  "name":"ದಹನ ಮತ್ತು ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ",
  "fsub":"1 kg ಇಂಧನ ಪೂರ್ತಿ ಉರಿದಾಗ ದೊರೆಯುವ ಉಷ್ಣವೇ ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ; ಗಾಳಿ ಕಡಿಮೆಯಾದರೆ ವಿಷಕಾರಿ ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಮತ್ತು ಮಸಿ ಉಂಟಾಗುತ್ತವೆ",
  "idea":"ಇಂಧನ ಆಕ್ಸಿಜನ್‌ನೊಂದಿಗೆ ವರ್ತಿಸಿ ಉರಿಯುತ್ತದೆ ಮತ್ತು ಉಷ್ಣ ನೀಡುತ್ತದೆ. 1 kg ಇಂಧನ ಪೂರ್ತಿ ಉರಿದಾಗ ಬಿಡುಗಡೆಯಾಗುವ ಉಷ್ಣವೇ ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ, MJ/kg ನಲ್ಲಿ (kJ/g ನಲ್ಲೂ ಅದೇ ಸಂಖ್ಯೆ). ಹೈಡ್ರೋಜನ್‌ಗೆ ಅತಿ ಹೆಚ್ಚು ಮೌಲ್ಯ, ನಂತರ ಎಲ್‌ಪಿಜಿ, ಮೀಥೇನ್, ಪೆಟ್ರೋಲ್; ಸೌದೆ ಮತ್ತು ಬೆರಣಿಗೆ ತುಂಬಾ ಕಡಿಮೆ. ಸಾಕಷ್ಟು ಗಾಳಿಯಲ್ಲಿ ಹೈಡ್ರೋಕಾರ್ಬನ್ ಪೂರ್ತಿ ಉರಿದು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು ನೀಡುತ್ತದೆ, ನೀಲಿ ಶುದ್ಧ ಜ್ವಾಲೆಯೊಂದಿಗೆ. ಗಾಳಿ ಕಡಿಮೆಯಾದರೆ ದಹನ ಅಪೂರ್ಣ: ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಮತ್ತು ಮಸಿ ಉಂಟಾಗುತ್ತವೆ, ಕಡಿಮೆ ಉಷ್ಣ ದೊರೆಯುತ್ತದೆ, ಜ್ವಾಲೆ ಹಳದಿಯಾಗುತ್ತದೆ. ಉತ್ತಮ ಇಂಧನಕ್ಕೆ ಹೆಚ್ಚು ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ, ಶುದ್ಧ ದಹನ, ಸುಲಭ ಸಂಗ್ರಹ ಮತ್ತು ಸಾಗಣೆ, ಕೈಗೆಟುಕುವ ಬೆಲೆ ಇರುತ್ತದೆ.",
  "p.fuel":"ಇಂಧನ","p.m":"ಇಂಧನದ ರಾಶಿ","p.air":"ನೀಡಿದ ಗಾಳಿ (ಬೇಕಾದುದರ %)",
  "f.h2":"ಹೈಡ್ರೋಜನ್","f.ch4":"ಮೀಥೇನ್ (ಸಿಎನ್‌ಜಿ)","f.lpg":"ಎಲ್‌ಪಿಜಿ (ಬ್ಯೂಟೇನ್)","f.petrol":"ಪೆಟ್ರೋಲ್ (ಆಕ್ಟೇನ್)","f.kero":"ಸೀಮೆಎಣ್ಣೆ","f.wood":"ಸೌದೆ","f.coal":"ಇದ್ದಿಲು (ಕಾರ್ಬನ್)","f.biogas":"ಜೈವಿಕ ಅನಿಲ (60% ಮೀಥೇನ್)",
  "ex.cook":"🍳 ಅಡುಗೆ: ಎಲ್‌ಪಿಜಿ, ಸೌದೆ ಅಥವಾ ಸೀಮೆಎಣ್ಣೆ","ex.car":"🚗 ಕಾರಿನ ಎಂಜಿನ್‌ನಲ್ಲಿ ಪೆಟ್ರೋಲ್","ex.rocket":"🚀 ರಾಕೆಟ್ ಇಂಧನ: ದ್ರವ ಹೈಡ್ರೋಜನ್","ex.biogas":"🐄 ಹೊಲದಲ್ಲಿ ಜೈವಿಕ ಅನಿಲ ಘಟಕ",
  "v.fuel":"ಇಂಧನ","v.cv":"ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ","v.air":"ಬೇಕಾದ ಗಾಳಿ","v.E":"ಬಿಡುಗಡೆಯಾದ ಉಷ್ಣ","v.type":"ದಹನ","v.co":"ಉಂಟಾದ ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್","v.co2":"ಉಂಟಾದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್",
  "t1":"{m} kg {fn} (ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ {cv} MJ/kg) ಗರಿಷ್ಠ {Emax} MJ ನೀಡಬಲ್ಲದು; ಈ ಗಾಳಿ ಪೂರೈಕೆಯಲ್ಲಿ {E} MJ ನೀಡುತ್ತದೆ.",
  "t2.ok":"ಸಾಕಷ್ಟು ಆಕ್ಸಿಜನ್ (ಬೇಕಾದುದರ {air}%) ಇದೆ, ದಹನ ಪೂರ್ಣ: ಜ್ವಾಲೆ ನೀಲಿ, ಉತ್ಪನ್ನಗಳು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು.",
  "t2.h2":"ಹೈಡ್ರೋಜನ್ ಉರಿದು ನೀರನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ: ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಇಲ್ಲ, ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಇಲ್ಲ.",
  "t2.co":"ಬೇಕಾದ ಆಕ್ಸಿಜನ್‌ನ {air}% ಮಾತ್ರ: ದಹನ ಅಪೂರ್ಣ, {co} ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತದೆ, ಜ್ವಾಲೆ ಹಳದಿಯಾಗಿ ಮಸಿಯಿಂದ ಕೂಡುತ್ತದೆ. ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್‌ಗೆ ಬಣ್ಣ, ವಾಸನೆ ಇಲ್ಲ, ಅದು ವಿಷಕಾರಿ: ಒಲೆ, ಹೀಟರ್, ಜನರೇಟರ್, ಇದ್ದಿಲು ಒಲೆಯನ್ನು ಮುಚ್ಚಿದ ಕೋಣೆಯಲ್ಲಿ ಎಂದಿಗೂ ಬಳಸಬಾರದು.",
  "t2.h2lo":"ಬೇಕಾದ ಆಕ್ಸಿಜನ್‌ನ {air}% ಮಾತ್ರ: ಸ್ವಲ್ಪ ಹೈಡ್ರೋಜನ್ ಉರಿಯದೆ ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಶುದ್ಧ ಗ್ಯಾಸ್ ಬರ್ನರ್‌ನ ಜ್ವಾಲೆ ನೀಲಿ, ಕಟ್ಟಿಕೊಂಡ ಬರ್ನರ್‌ನ ಜ್ವಾಲೆ ಹಳದಿ ಮತ್ತು ಮಸಿಯಿಂದ ಏಕೆ? (ನೀಲಿ: ಸಾಕಷ್ಟು ಗಾಳಿ, ಪೂರ್ಣ ದಹನ. ಹಳದಿ: ಕಡಿಮೆ ಗಾಳಿ, ಮಸಿ ಮತ್ತು ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್.)",
  "t4.cook":"ಪ್ರತಿ kg ಗೆ ಎಲ್‌ಪಿಜಿ (ಸುಮಾರು 50 MJ) ಸೌದೆಗಿಂತ (ಸುಮಾರು 17 MJ) ಮೂರು ಪಟ್ಟು ಉಷ್ಣ ನೀಡುತ್ತದೆ ಮತ್ತು ಶುದ್ಧವಾಗಿ ಉರಿಯುತ್ತದೆ. ಮನೆಯೊಳಗೆ ಸೌದೆ, ಬೆರಣಿಯ ಹೊಗೆ ಶ್ವಾಸಕೋಶಕ್ಕೆ ಹಾನಿ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಶುದ್ಧ ಅಡುಗೆ ಅನಿಲ ಮುಖ್ಯ.",
  "t4.car":"ಕಾರಿನ ಎಂಜಿನ್ ಪೆಟ್ರೋಲ್ ಆವಿಯನ್ನು ಗಾಳಿಯೊಂದಿಗೆ ಉರಿಸುತ್ತದೆ. ವೇಗವರ್ಧಕ ಪರಿವರ್ತಕ ಉಳಿದ ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಅನ್ನು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಆಗಿ ಬದಲಿಸುತ್ತದೆ. ಮುಚ್ಚಿದ ಗ್ಯಾರೇಜಿನಲ್ಲಿ ಎಂಜಿನ್ ಅನ್ನು ಎಂದಿಗೂ ಚಾಲೂ ಬಿಡಬಾರದು.",
  "t4.rocket":"ರಾಕೆಟ್ ಎಂಜಿನ್‌ಗಳು ದ್ರವ ಹೈಡ್ರೋಜನ್ ಅನ್ನು ದ್ರವ ಆಕ್ಸಿಜನ್‌ನೊಂದಿಗೆ ಉರಿಸುತ್ತವೆ. ಎಲ್ಲ ಇಂಧನಗಳಲ್ಲಿ ಹೈಡ್ರೋಜನ್‌ಗೆ ಅತಿ ಹೆಚ್ಚು ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ, ಸುಮಾರು 142 MJ/kg, ಅದರ ಏಕೈಕ ಉತ್ಪನ್ನ ನೀರು.",
  "t4.biogas":"ಜೈವಿಕ ಅನಿಲ ಘಟಕದಲ್ಲಿ ಸಗಣಿ ಗಾಳಿಯಿಲ್ಲದೆ ಕೊಳೆತು ಸುಮಾರು 60% ಮೀಥೇನ್ ಮತ್ತು 40% ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಇರುವ ಅನಿಲ ನೀಡುತ್ತದೆ. ಹಳ್ಳಿಗಳು ಇದನ್ನು ಅಡುಗೆ ಮತ್ತು ಬೆಳಕಿಗೆ ಬಳಸುತ್ತವೆ, ಉಳಿದ ರಾಡಿ ಒಳ್ಳೆಯ ಗೊಬ್ಬರ.",
  "c.complete":"ಪೂರ್ಣ ದಹನ","c.incomplete":"ಅಪೂರ್ಣ ದಹನ","c.poison":"ವಿಷಕಾರಿ ಅನಿಲ","c.cv":"ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ (MJ/kg)","c.airq":"ನೀಡಿದ ಗಾಳಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg {fn} ಪೂರ್ತಿ ಉರಿಯುತ್ತದೆ. ಅದರ ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ {cv} MJ/kg. ಎಷ್ಟು ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ?",
  "q2":"ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಅಡುಗೆಗೆ ತಿಂಗಳಿಗೆ {E} MJ ಉಷ್ಣ ಬೇಕು. ಅದಕ್ಕೆ ಎಷ್ಟು kg ಎಲ್‌ಪಿಜಿ (50 MJ/kg) ಮತ್ತು ಎಷ್ಟು kg ಸೌದೆ (17 MJ/kg) ಬೇಕು?",
  "a2":"ಎಲ್‌ಪಿಜಿ: {l} kg · ಸೌದೆ: {w} kg",
  "q3":"ಪ್ರಯೋಗಾಲಯದ ಕ್ಯಾಲೊರಿಮೀಟರ್‌ನಲ್ಲಿ {g} g ಇಂಧನ ಉರಿಸಿದಾಗ {kJ} kJ ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ. ಅದರ ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ MJ/kg ನಲ್ಲಿ ಎಷ್ಟು?",
  "s3a":"ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ = ಬಿಡುಗಡೆಯಾದ ಉಷ್ಣ ÷ ಉರಿದ ರಾಶಿ",
  "q4":"ಕಟ್ಟಿಕೊಂಡ ಬರ್ನರ್ {m} kg ಮೀಥೇನ್, CH₄, ನಲ್ಲಿರುವ ಕಾರ್ಬನ್‌ನ {p}% ಅನ್ನು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಬದಲು ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಆಗಿ ಬದಲಿಸುತ್ತದೆ. ಎಷ್ಟು CO ಉಂಟಾಗುತ್ತದೆ? (C = 12, H = 1, O = 16)",
  "s4a":"ಮೀಥೇನ್‌ನಲ್ಲಿ ಕಾರ್ಬನ್ = {m} × 12 ÷ 16 = {c} kg",
  "s4b":"CO ಆಗಿ ಬದಲಾದ ಕಾರ್ಬನ್ = {c} × {p} ÷ 100 = {cc} kg",
  "t5":"ಬೆಂಕಿ ತ್ರಿಕೋನ: ಉರಿಯಲು ಇಂಧನ, ಆಮ್ಲಜನಕ (ಗಾಳಿ) ಮತ್ತು ಜ್ವಲನ ತಾಪ ತಲುಪುವಷ್ಟು ಶಾಖ ಬೇಕು; ಜ್ವಲನ ತಾಪ ಎಂದರೆ ವಸ್ತು ಬೆಂಕಿ ಹಿಡಿಯುವ ಕನಿಷ್ಠ ತಾಪ. ಯಾವುದಾದರೂ ಒಂದು ಬಾಹುವನ್ನು ತೆಗೆದರೆ ಬೆಂಕಿ ಆರುತ್ತದೆ. ಪೆಟ್ರೋಲ್, ಎಲ್‌ಪಿಜಿಗಳ ಜ್ವಲನ ತಾಪ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅವು ಬೇಗ ಉರಿಯುತ್ತವೆ.",
  "t6":"ಬೆಂಕಿ ಆರಿಸುವುದು: ನೀರು ಉರಿಯುವ ಮರವನ್ನು ಜ್ವಲನ ತಾಪಕ್ಕಿಂತ ಕೆಳಗೆ ತಂಪಾಗಿಸುತ್ತದೆ; CO₂ ಅಗ್ನಿಶಾಮಕ ಅಥವಾ ಬೆಂಕಿ ಹೊದಿಕೆ ಆಮ್ಲಜನಕ ತಡೆಯುತ್ತದೆ; ಅನಿಲದ ಕವಾಟ ಮುಚ್ಚಿದರೆ ಇಂಧನ ನಿಲ್ಲುತ್ತದೆ. ವಿದ್ಯುತ್ ಅಥವಾ ಎಣ್ಣೆಯ ಬೆಂಕಿಗೆ ಎಂದಿಗೂ ನೀರು ಹಾಕಬೇಡಿ: ವಿದ್ಯುತ್ ನಿಲ್ಲಿಸಿ CO₂ ಅಥವಾ ಒಣ ಪುಡಿ ಬಳಸಿ.",
  "q5":"{x}. ಬೆಂಕಿ ತ್ರಿಕೋನದ ಯಾವ ಬಾಹುವನ್ನು ತೆಗೆಯಲಾಗಿದೆ?",
  "s5a":"ಬೆಂಕಿ ತ್ರಿಕೋನ: ಇಂಧನ + ಆಮ್ಲಜನಕ + ಶಾಖ (ಜ್ವಲನ ತಾಪ). ಒಂದು ಬಾಹು ತೆಗೆದರೆ ಬೆಂಕಿ ನಿಲ್ಲುತ್ತದೆ.",
  "fx.water":"ಅಗ್ನಿಶಾಮಕರು ಉರಿಯುವ ಸೌದೆಯ ಮೇಲೆ ನೀರು ಹಾಯಿಸುತ್ತಾರೆ","fx.co2":"ಉರಿಯುವ ವಿದ್ಯುತ್ ಫಲಕದ ಮೇಲೆ CO₂ ಅಗ್ನಿಶಾಮಕ ಬಳಸುತ್ತಾರೆ","fx.sand":"ಸಣ್ಣ ಎಣ್ಣೆ ಬೆಂಕಿಯ ಮೇಲೆ ಮರಳು ಎಸೆಯುತ್ತಾರೆ","fx.blanket":"ಉರಿಯುವ ಬಾಣಲೆಯ ಮೇಲೆ ಬೆಂಕಿ ಹೊದಿಕೆ ಹಾಕುತ್ತಾರೆ","fx.valve":"ಉರಿಯುವ ಒಲೆಯ ಅನಿಲ ಕವಾಟ ಮುಚ್ಚುತ್ತಾರೆ","fx.break":"ಕಾಡ್ಗಿಚ್ಚಿನ ಮುಂದೆ ಅರಣ್ಯ ಸಿಬ್ಬಂದಿ ನೆಲದ ಒಂದು ಪಟ್ಟಿಯನ್ನು ತೆರವುಗೊಳಿಸುತ್ತಾರೆ",
  "fy.water":"ನೀರು ಶಾಖ ತೆಗೆದುಕೊಂಡು ಮರವನ್ನು ಜ್ವಲನ ತಾಪಕ್ಕಿಂತ ಕೆಳಗೆ ತಂಪಾಗಿಸುತ್ತದೆ.","fy.co2":"ಭಾರವಾದ CO₂ ಅನಿಲ ಬೆಂಕಿಯನ್ನು ಮುಚ್ಚಿ ಆಮ್ಲಜನಕ ತಡೆಯುತ್ತದೆ (ವಿದ್ಯುತ್ ಹರಿಸುವುದಿಲ್ಲ).","fy.sand":"ಮರಳು ಎಣ್ಣೆಯನ್ನು ಮುಚ್ಚಿ ಗಾಳಿ ತಡೆಯುತ್ತದೆ.","fy.blanket":"ಹೊದಿಕೆ ಗಾಳಿಯನ್ನು ತಡೆಯುತ್ತದೆ.","fy.valve":"ಜ್ವಾಲೆಗೆ ಇನ್ನು ಅನಿಲ ತಲುಪುವುದಿಲ್ಲ.","fy.break":"ತೆರವುಗೊಳಿಸಿದ ಪಟ್ಟಿಯಲ್ಲಿ ಉರಿಯಲು ಏನೂ ಉಳಿದಿಲ್ಲ.",
  "fs.heat":"ಶಾಖ","fs.oxy":"ಆಮ್ಲಜನಕ","fs.fuel":"ಇಂಧನ"
 }
},
kw:{
  en:{law:["calorific value","calorific","incomplete combustion","combustion","carbon monoxide","fuel value","burning fuel","burning"],
    ex:{cook:["firewood","kerosene","cooking fuel","burner","lpg"],car:["petrol car","car engine","fuel tank","petrol engine"],rocket:["rocket fuel","liquid hydrogen","hydrogen fuel","rocket engine"],biogas:["biogas","gobar gas","cow dung","biogas plant"]},
    param:{m:["mass"],air:["air"]},
    fh2:["hydrogen"],fch4:["methane","cng","natural gas"],flpg:["lpg","butane","propane"],fpet:["petrol","gasoline","octane"],fker:["kerosene"],fwood:["firewood","wood"],fcoal:["charcoal","coal"],fbio:["biogas","gobar gas"]},
  es:{law:["poder calorífico","combustión incompleta","combustión","combustible","monóxido de carbono"],
    ex:{cook:["leña","queroseno","cocinar con","quemador"],car:["coche de gasolina","motor del coche","depósito de gasolina","tanque de gasolina"],rocket:["combustible de cohete","hidrógeno líquido","motor de cohete"],biogas:["biogás","estiércol","planta de biogás"]},
    param:{m:["masa"],air:["aire"]},
    fh2:["hidrógeno"],fch4:["metano","gnc","gas natural"],flpg:["glp","butano","propano"],fpet:["gasolina","octano"],fker:["queroseno"],fwood:["leña","madera"],fcoal:["carbón"],fbio:["biogás"]},
  hi:{law:["ऊष्मीय मान","कैलोरी मान","अपूर्ण दहन","दहन","ईंधन","कार्बन मोनोऑक्साइड"],
    ex:{cook:["लकड़ी","मिट्टी का तेल","केरोसिन","बर्नर"],car:["पेट्रोल कार","कार के इंजन","कार का इंजन"],rocket:["रॉकेट ईंधन","द्रव हाइड्रोजन","हाइड्रोजन ईंधन"],biogas:["बायोगैस","गोबर गैस","गोबर"]},
    param:{m:["द्रव्यमान"],air:["वायु","हवा"]},
    fh2:["हाइड्रोजन"],fch4:["मेथेन","मीथेन","सीएनजी"],flpg:["एलपीजी","ब्यूटेन"],fpet:["पेट्रोल"],fker:["मिट्टी का तेल","केरोसिन"],fwood:["लकड़ी"],fcoal:["कोयला","कोयले"],fbio:["बायोगैस","गोबर गैस"]},
  te:{law:["కెలోరిఫిక్","అసంపూర్ణ దహనం","దహనం","ఇంధనం","కార్బన్ మోనాక్సైడ్"],
    ex:{cook:["కట్టెలు","కిరోసిన్","వంటకు","బర్నర్"],car:["పెట్రోల్ కారు","కారు ఇంజిన్"],rocket:["రాకెట్ ఇంధనం","ద్రవ హైడ్రోజన్","హైడ్రోజన్ ఇంధనం"],biogas:["బయోగ్యాస్","గోబర్ గ్యాస్","పేడ"]},
    param:{m:["ద్రవ్యరాశి"],air:["గాలి"]},
    fh2:["హైడ్రోజన్"],fch4:["మీథేన్","సీఎన్జీ"],flpg:["ఎల్పీజీ","ఎల్‌పీజీ","బ్యూటేన్"],fpet:["పెట్రోల్"],fker:["కిరోసిన్"],fwood:["కట్టెలు","కట్టె"],fcoal:["బొగ్గు"],fbio:["బయోగ్యాస్","గోబర్ గ్యాస్"]},
  ta:{law:["கலோரி மதிப்பு","முழுமையற்ற எரிதல்","எரிதல்","எரிபொருள்","கார்பன் மோனாக்சைடு"],
    ex:{cook:["விறகு","மண்ணெண்ணெய்","சமையலுக்கு","பர்னர்"],car:["பெட்ரோல் கார்","கார் இயந்திர"],rocket:["ராக்கெட் எரிபொருள்","திரவ ஹைட்ரஜன்","ஹைட்ரஜன் எரிபொருள்"],biogas:["உயிர்வாயு","சாண எரிவாயு","மாட்டுச் சாணம்"]},
    param:{m:["நிறை"],air:["காற்று"]},
    fh2:["ஹைட்ரஜன்"],fch4:["மீத்தேன்","சிஎன்ஜி"],flpg:["எல்பிஜி","பியூட்டேன்"],fpet:["பெட்ரோல்"],fker:["மண்ணெண்ணெய்"],fwood:["விறகு"],fcoal:["கரி","நிலக்கரி"],fbio:["உயிர்வாயு","சாண எரிவாயு"]},
  kn:{law:["ಕ್ಯಾಲೊರಿ ಮೌಲ್ಯ","ಅಪೂರ್ಣ ದಹನ","ದಹನ","ಇಂಧನ","ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್"],
    ex:{cook:["ಸೌದೆ","ಸೀಮೆಎಣ್ಣೆ","ಅಡುಗೆಗೆ","ಬರ್ನರ್"],car:["ಪೆಟ್ರೋಲ್ ಕಾರು","ಕಾರಿನ ಎಂಜಿನ್"],rocket:["ರಾಕೆಟ್ ಇಂಧನ","ದ್ರವ ಹೈಡ್ರೋಜನ್","ಹೈಡ್ರೋಜನ್ ಇಂಧನ"],biogas:["ಜೈವಿಕ ಅನಿಲ","ಗೋಬರ್ ಗ್ಯಾಸ್","ಸಗಣಿ"]},
    param:{m:["ರಾಶಿ"],air:["ಗಾಳಿ"]},
    fh2:["ಹೈಡ್ರೋಜನ್"],fch4:["ಮೀಥೇನ್","ಸಿಎನ್‌ಜಿ","ಸಿಎನ್ಜಿ"],flpg:["ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಬ್ಯೂಟೇನ್"],fpet:["ಪೆಟ್ರೋಲ್"],fker:["ಸೀಮೆಎಣ್ಣೆ"],fwood:["ಸೌದೆ"],fcoal:["ಇದ್ದಿಲು","ಕಲ್ಲಿದ್ದಲು"],fbio:["ಜೈವಿಕ ಅನಿಲ","ಗೋಬರ್ ಗ್ಯಾಸ್"]}
}
});
})(window.TB);
