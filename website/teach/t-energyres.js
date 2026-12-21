// Energy Resources & Power Generation — STEM Arcade Teacher Board topic (Earth & Space, English only). One file = one topic: scene,
// numbers, talk points, problems and prompt parsing. Brief: tools/briefs/EARTH_BRIEF.md. Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='energyres', tx=TB.tr(ID);
// E = C × CF × 8760 h; fuel energy in = E ÷ η. Reference values (rounded, honest orders of magnitude):
//  coal ≈ 24 GJ per tonne, ≈ 0.34 t CO₂ per MWh of heat (IPCC default ≈ 95 kg CO₂/GJ for bituminous coal)
//  U-235 fission ≈ 8.2 × 10¹³ J per kg (≈ 82 TJ/kg); bright sunshine ≈ 1000 W/m²; air density 1.2 kg/m³; 1 GWh = 3600 GJ
//  a typical US home uses ≈ 10 500 kWh of electricity a year (US EIA). Capacity factors (US EIA, recent years): nuclear ≈ 90 %+,
//  coal ≈ 40–50 %, wind ≈ 33–36 %, solar PV ≈ 23–25 % (India's solar ≈ 18–20 %).
const TAU=Math.PI*2, HOME=10500, REAL={coal:[30,47],nuclear:[30,37],solar:[15,23],wind:[35,50]};
TB.topic({
id:ID, subj:'earth', ord:30, enOnly:true, short:'E = C × CF × 8760 h',
hint:[],
route:[{re:'\\d\\s*(mw|gw|megawatts?|gigawatts?)\\b|capacity factor|power generation|generat\\w* electricity|electricity generation|energy mix|solar farm|solar park|wind farm|power plant efficiency|tonnes of coal|energy resources',s:16}],
formula:'E = C × CF × 8760 h,  fuel in = E ÷ η',
params:{ C:{l:'p.C',u:'MW',min:1,max:4000,step:1}, cf:{l:'p.cf',u:'%',min:5,max:95,step:1}, eta:{l:'p.eta',u:'%',min:5,max:70,step:1} },
examples:[
  {id:'coal',set:{C:2000,cf:50,eta:35}},
  {id:'nuclear',set:{C:1000,cf:90,eta:33}},
  {id:'solar',set:{C:100,cf:22,eta:20}},
  {id:'wind',set:{C:300,cf:35,eta:40}}
],
calc(p){ const C=clamp(+p.C||1,0.1,1e5), cf=clamp(+p.cf||1,0.1,100), eta=clamp(+p.eta||1,1,100);
  const E=C*cf/100*8760/1000;             // GWh of electricity a year
  const Ein=E/(eta/100), waste=Ein-E;      // GWh of fuel (or sunlight / wind) energy in, and lost as heat
  const homes=E*1e6/HOME, coalT=Ein*3600/24, co2=Ein*340, uKg=Ein*3.6e12/8.2e13;
  const panel=C*1e6/(1000*eta/100)/1e6;    // km² of panels at 1000 W/m²
  const nT=Math.max(1,Math.ceil(C/3)), rotor=3e6/(0.5*1.2*12**3*eta/100), D=2*Math.sqrt(rotor/Math.PI); // 3 MW turbines, rated at 12 m/s
  return {C,cf,eta,E,Ein,waste,homes,coalT,co2,uKg,panel,land:panel*2.2,nT,D,hours:cf/100*8760}; },
vals(p,r,ex){ const R=REAL[ex.id], rows=[[tx('p.C'),fmt(r.C)+' MW'],[tx('v.E'),fmt(r.E)+' GWh'],[tx('v.hours'),fmt(r.hours,0)+' h'],[tx('v.in'),fmt(r.Ein)+' GWh'],[tx('v.waste'),fmt(r.waste)+' GWh'],[tx('v.homes'),fmt(r.homes,0)]];
  if(ex.id==='coal') rows.push([tx('v.coal'),fmt(r.coalT/1e6,2)+' Mt'],[tx('v.co2'),fmt(r.co2/1e6,2)+' Mt']);
  else if(ex.id==='nuclear') rows.push([tx('v.u'),fmt(r.uKg,0)+' kg'],[tx('v.coaleq'),fmt(r.coalT/1e6,2)+' Mt']);
  else if(ex.id==='solar') rows.push([tx('v.panel'),fmt(r.panel,2)+' km²'],[tx('v.land'),fmt(r.land,2)+' km²']);
  else rows.push([tx('v.nT'),fmt(r.nT,0)],[tx('v.D'),fmt(r.D,0)+' m']);
  rows.push([tx('v.real'),R[0]+'–'+R[1]+' %'+(r.eta>R[1]?' · '+tx('v.high'):r.eta<R[0]?' · '+tx('v.low'):'')]); return rows; },
simple(p,r,ex){ const C=fmt(r.C), cf=fmt(r.cf,0), E=fmt(r.E), h=fmt(r.hours,0), eta=fmt(r.eta,0), id=ex.id, R=REAL[id], out=[];
  out.push({coal:`A coal power station`,nuclear:`A nuclear power station`,solar:`A solar farm`,wind:`A wind farm`}[id]
    +` has a <b>capacity</b> of ${C} MW (megawatts: its full power). It runs on average at ${cf} % of that (its capacity factor) and is ${eta} % efficient.`);
  out.push({coal:`Burning coal boils water into steam, which spins a turbine and a generator.`,nuclear:`Splitting uranium atoms makes heat, which boils water into steam to spin a generator.`,
    solar:`Solar panels turn sunlight straight into electricity, with no moving parts.`,wind:`Wind turns the blades, and the blades turn a generator.`}[id]
    +` No plant turns <b>all</b> its energy into electricity: the rest is lost as ${tx('w.'+id)}.`);
  out.push(`A year has 8760 hours. Electricity = ${C} × ${cf} % × 8760 ÷ 1000 ≈ <b>${E} GWh</b> (gigawatt-hours) a year, enough for about ${fmt(r.homes,0)} homes (about 10,500 kWh each).`);
  out.push(`Energy in = ${E} ÷ ${eta} % ≈ ${fmt(r.Ein)} GWh, so ${fmt(r.waste)} GWh is not turned into electricity. `
    +({coal:`That needs about ${fmt(r.coalT/1e6,2)} million tonnes of coal and releases about ${fmt(r.co2/1e6,2)} million tonnes of carbon dioxide.`,
      nuclear:`That needs only about ${fmt(r.uKg,0)} kg of uranium-235, instead of ${fmt(r.coalT/1e6,2)} million tonnes of coal, and no carbon dioxide while running.`,
      solar:r.panel<0.1?`In bright sun it needs about ${fmt(r.panel*1e6,0)} m² of panels, about ${fmt(r.land*1e6,0)} m² of land.`:`In bright sun it needs about ${fmt(r.panel,2)} km² of panels, about ${fmt(r.land,2)} km² of land.`,
      wind:`It needs about ${fmt(r.nT,0)} turbine${r.nT===1?'':'s'} of 3 MW, each rotor about ${fmt(r.D,0)} m across.`}[id]));
  if(r.eta>R[1]) out.push(`Note: ${eta} % is more efficient than real plants of this kind reach (${R[0]}–${R[1]} %).`);
  out.push(`Try it: move the capacity factor slider and watch the homes supplied change.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{C:fmt(r.C),cf:fmt(r.cf,0),E:fmt(r.E),h:fmt(r.hours,0),homes:fmt(r.homes,0),eta:fmt(r.eta,0),w:fmt(r.waste),wl:tx('w.'+ex.id)}),
  tx('t2.'+ex.id,{eta:fmt(r.eta,0),coal:fmt(r.coalT/1e6,2),co2:fmt(r.co2/1e6,2),u:fmt(r.uKg,0),A:fmt(r.panel,2),L:fmt(r.land,2),n:fmt(r.nT,0),D:fmt(r.D,0)}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t, gy=420, run=r.cf/100;
  sky(c,W,H,id==='coal'?'#8fa3b8':'#7ec3f0',id==='coal'?'#d6dde3':'#dff1fb');
  c.fillStyle=id==='wind'?'#7cb342':id==='solar'?'#d7b46a':'#8d9a6b'; c.fillRect(0,gy,W,H-gy);
  // plant drawing (left 600 px)
  if(id==='coal'||id==='nuclear'){
    const n=id==='coal'?clamp(Math.ceil(r.C/600),1,5):clamp(Math.ceil(r.C/1100),1,4);
    for(let i=0;i<n;i++){ const x=40+i*105; // cooling tower with a steam plume
      c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(x,gy); c.quadraticCurveTo(x+22,gy-80,x+12,gy-150); c.lineTo(x+78,gy-150); c.quadraticCurveTo(x+68,gy-80,x+90,gy); c.closePath(); c.fill();
      for(let k=0;k<6;k++){ const f=fin?k/6:((T*0.25*(0.4+run)+k/6)%1); c.fillStyle='rgba(255,255,255,'+(0.75*(1-f))+')'; c.beginPath(); c.arc(x+45+Math.sin(f*5+i)*12,gy-160-f*150,14+f*30,0,TAU); c.fill(); } }
    const bx=Math.min(40+n*105,470); c.fillStyle='#78909c'; c.fillRect(bx,gy-110,130,110); c.fillStyle='#546e7a'; c.fillRect(bx+10,gy-100,50,40);
    if(id==='coal'){ c.fillStyle='#616161'; c.fillRect(bx+95,gy-230,18,120); for(let k=0;k<5;k++){ const f=fin?k/5:((T*0.3+k/5)%1); c.fillStyle='rgba(90,90,90,'+(0.6*(1-f))+')'; c.beginPath(); c.arc(bx+104+f*60,gy-240-f*80,8+f*20,0,TAU); c.fill(); }
      // coal train: speed grows with the fuel rate
      const sp=0.02+r.coalT/2e8, tx0=fin?0:((T*sp*60)%1); for(let k=0;k<4;k++){ const x=((tx0+k*0.12)%1)*560-40; c.fillStyle='#37474f'; c.fillRect(x,gy+40,50,24); c.fillStyle='#111'; c.beginPath(); c.arc(x+25,gy+38,14,Math.PI,0); c.fill(); }
      label(c,tx('c.coal'),300,gy+92,THEME.ink,13); }
    else { c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(bx+65,gy-110,48,Math.PI,0); c.fill(); c.fillRect(bx+17,gy-110,96,10);
      const gl=0.4+0.4*Math.abs(Math.sin(fin?1:T*2)); c.fillStyle='rgba(0,229,255,'+gl+')'; c.beginPath(); c.arc(bx+65,gy-60,14,0,TAU); c.fill(); label(c,tx('c.core'),bx+65,gy+30,THEME.ink,13); }
    // turbine and generator wheel spinning
    const a=fin?0:T*6*run; c.save(); c.translate(bx+35,gy-80); c.rotate(a); c.strokeStyle='#ffd54f'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(0,0); c.lineTo(18*Math.cos(k*Math.PI/2),18*Math.sin(k*Math.PI/2)); c.stroke(); } c.restore();
    label(c,tx('c.turb'),bx+65,gy-128-(id==='nuclear'?40:0),THEME.ink,12);
  } else if(id==='solar'){
    c.fillStyle='#ffca28'; c.beginPath(); c.arc(90,70,36,0,TAU); c.fill();
    const rows=clamp(Math.ceil(Math.sqrt(r.C)/2),1,6), cols=clamp(Math.ceil(r.C/ (rows*8)),2,7);
    for(let i=0;i<rows;i++) for(let j=0;j<cols;j++){ const x=40+j*78+i*10, y=gy-22-(rows-1-i)*20; c.fillStyle='#1a3e78'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+64,y); c.lineTo(x+56,y-26); c.lineTo(x-8,y-26); c.closePath(); c.fill(); c.strokeStyle='#90caf9'; c.lineWidth=1; c.stroke(); }
    const pw=cols*78; for(let k=0;k<12;k++){ const f=fin?0.8:((T*0.6+k/12)%1), tx1=50+((k*67)%pw), ty1=gy-40-rows*8, x=90+(tx1-90)*f, y=70+(ty1-70)*f; c.fillStyle='rgba(255,202,40,'+(1-f*0.5)+')'; c.beginPath(); c.arc(x,y,5,0,TAU); c.fill(); }
    label(c,'1000 W/m²',200,60,THEME.gold,14); label(c,fmt(r.panel,2)+' km² '+tx('c.panels'),300,gy+40,THEME.ink,14);
  } else {
    const n=clamp(r.nT,1,8), sc=clamp(r.D/120,0.6,1.4);
    for(let i=0;i<n;i++){ const x=60+i*(520/Math.max(n,1))+30, s=sc*(0.75+0.25*((i%2)?0.8:1)), hh=150*s, a=fin?0.3:T*(1.2+2.2*run)+i;
      c.strokeStyle='#eceff1'; c.lineWidth=6*s; c.beginPath(); c.moveTo(x,gy); c.lineTo(x,gy-hh); c.stroke();
      c.save(); c.translate(x,gy-hh); c.rotate(a); c.fillStyle='#fafafa'; for(let k=0;k<3;k++){ c.rotate(TAU/3); c.beginPath(); c.moveTo(-4*s,0); c.lineTo(4*s,0); c.lineTo(2*s,-70*s); c.lineTo(-2*s,-70*s); c.closePath(); c.fill(); } c.restore(); }
    for(let k=0;k<7;k++){ const f=fin?k/7:((T*0.5*(0.5+run)+k/7)%1); c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(f*600,90+k*40); c.lineTo(f*600+50,90+k*40); c.stroke(); }
    label(c,(r.nT>n?'× '+fmt(r.nT,0)+' ':'')+tx('c.turbines')+' · ⌀ '+fmt(r.D,0)+' m',300,gy+40,THEME.ink,14);
  }
  // power line with electricity pulses (more pulses = higher capacity factor)
  const ly=gy+14; c.strokeStyle='#37474f'; c.lineWidth=3; c.beginPath(); c.moveTo(0,ly); c.lineTo(600,ly); c.stroke(); for(let x=20;x<600;x+=145){ c.fillStyle='#5d4037'; c.fillRect(x,ly-14,5,20); }
  const np=Math.max(1,Math.round(run*10)); for(let k=0;k<np;k++){ const f=fin?k/np:((T*0.4+k/np)%1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(f*600,ly,5,0,TAU); c.fill(); }
  // Sankey: energy in → electricity + waste heat (widths ∝ share)
  const sx=622, sy=196, Wd=110, e=r.eta/100, we=Math.max(3,Wd*e), ww=Math.max(3,Wd*(1-e)), g=fin?1:clamp((T%5)/2,0.15,1);
  c.fillStyle=THEME.panel; rr(c,sx-12,sy-38,340,236,12); c.fill();
  c.fillStyle=id==='solar'?'#ffb300':id==='wind'?'#64b5f6':id==='nuclear'?'#26c6da':'#6d4c41'; c.fillRect(sx,sy,56,Wd);
  c.fillStyle=THEME.good; c.fillRect(sx+56,sy,100*g,we);
  c.fillStyle=THEME.force; c.globalAlpha=0.8; c.beginPath(); c.moveTo(sx+56,sy+we); c.lineTo(sx+56+100*g,sy+we+44*g); c.lineTo(sx+56+100*g,sy+Wd+44*g); c.lineTo(sx+56,sy+Wd); c.closePath(); c.fill(); c.globalAlpha=1;
  c.font='800 13px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink;
  c.fillText(tx('c.in')+': 100 %',sx,sy-20,150); c.fillText(tx('c.elec')+' '+fmt(r.eta,0)+' %',sx+166,sy+Math.max(we/2,8),146); c.fillStyle=THEME.force; c.fillText(tx('w.'+id)+' '+fmt(100-r.eta,0)+' %',sx+166,sy+(we+Wd)/2+44,146);
  // year strip: share of the 8760 hours at full power
  const yx=620, yy=470; c.fillStyle=THEME.panel; rr(c,yx-10,yy-28,340,70,10); c.fill(); c.fillStyle=THEME.ink; c.fillText(tx('c.year',{cf:fmt(r.cf,0)}),yx,yy-12,320);
  const fillTo=fin?run:Math.min(run,(T%6)/4); c.fillStyle=THEME.muted; c.fillRect(yx,yy+4,320,18); c.fillStyle=THEME.gold; c.fillRect(yx,yy+4,320*fillTo,18);
  readout(c,[tx('p.C')+': '+fmt(r.C)+' MW','E = '+fmt(r.E)+' GWh / '+tx('c.yr'),'≈ '+fmt(r.homes,0)+' '+tx('c.homes')],620,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{C:fmt(r.C),cf:fmt(r.cf,0),eta:fmt(r.eta,0)}),steps:[`E = C × CF × 8760 h = ${fmt(r.C)} MW × ${fmt(r.cf/100,2)} × 8760 h = ${fmt(r.E*1000,0)} MWh = ${fmt(r.E)} GWh`,
    `${tx('c.in')} = E ÷ η = ${fmt(r.E)} ÷ ${fmt(r.eta/100,2)} = ${fmt(r.Ein)} GWh`,tx('s1c',{E:fmt(r.E*1e6,0),homes:fmt(r.homes,0)})],ans:tx('a1',{E:fmt(r.E),homes:fmt(r.homes,0)})};
  const C2=pick([50,100,200,500]), cf2=pick([20,25,40,50]), E2=C2*cf2/100*8760;
  const q2={q:tx('q2',{C:C2,cf:cf2}),steps:[`E = ${C2} MW × ${cf2/100} × 8760 h`,`E = ${fmt(E2,0)} MWh = ${fmt(E2/1000,1)} GWh`],ans:fmt(E2/1000,1)+' GWh'};
  const e3=pick([25,30,40,50]), out=pick([100,200,300,400]), in3=out/(e3/100);
  const q3={q:tx('q3',{out,e:e3}),steps:[tx('s3a'),`${tx('c.in')} = ${out} ÷ ${e3/100} = ${fmt(in3,0)} MW`,tx('s3c',{w:fmt(in3-out,0)})],ans:tx('a3',{i:fmt(in3,0),w:fmt(in3-out,0)})};
  const v=pick([5,6,8,10]);
  const q4={q:tx('q4',{v,v2:2*v}),steps:['P = ½ ρ A v³ ∝ v³',`(${2*v} ÷ ${v})³ = 2³ = 8`],ans:tx('a4')};
  const Q=pick([10,20,50,100]), h=pick([20,50,100]), et=pick([80,90]), P=et/100*1000*9.8*Q*h/1e6;
  const q5={q:tx('q5',{Q,h,e:et}),steps:['P = η × ρ × g × Q × h',`P = ${et/100} × 1000 × 9.8 × ${Q} × ${h} W = ${fmt(P,1)} MW`],ans:fmt(P,1)+' MW'};
  return [cur,q2,q3,ex.id==='wind'?q4:q5];
},
// "2000 MW" (or GW, kW), "capacity factor 90%", "efficiency 35%" (bare % next to these words), "3 GW"
parse(q,nums,setP,x){
  const P=q.match(/(\d+(?:\.\d+)?)\s*(gw|gigawatts?|mw|megawatts?|kw|kilowatts?)\b/); if(P){ const k=P[2][0]==='g'?1000:P[2][0]==='k'?0.001:1; setP('C',+P[1]*k); }
  const cf=q.match(/capacity factor\D{0,12}(\d+(?:\.\d+)?)\s*%|(\d+(?:\.\d+)?)\s*%\s*(of the time|capacity factor)/); if(cf) setP('cf',+(cf[1]||cf[2]));
  const ef=q.match(/(efficien\w*|η)\D{0,12}(\d+(?:\.\d+)?)\s*%|(\d+(?:\.\d+)?)\s*%\s*efficien/); if(ef) setP('eta',+(ef[2]||ef[3]));
  const used=[P&&+P[1],cf&&+(cf[1]||cf[2]),ef&&+(ef[2]||ef[3])].filter(v=>v!=null); nums.forEach(n=>{ if(!n.kind&&used.includes(n.v)) n.kind='used'; }); },
tests:[
  ["en","coal power plant: 2000 MW, capacity factor 50%, efficiency 35%","coal",{"C":2000,"cf":50,"eta":35}],
  ["en","nuclear power station 1000 MW running 90% of the time, 33% efficient: how much uranium fuel?","nuclear",{"C":1000,"cf":90,"eta":33}],
  ["en","solar farm of 100 MW with capacity factor 20% and panel efficiency 22%","solar",{"C":100,"cf":20,"eta":22}],
  ["en","wind farm 300 MW, capacity factor 35%","wind",{"C":300,"cf":35}],
  ["en","now double the megawatts","wind",{"C":600,"cf":35}],
  ["en","how much electricity does a 1.5 GW coal plant generate in a year?","coal",{"C":1500}]
],
i18n:{
 en:{
  "name":"Energy Resources & Power Generation",
  "fsub":"E = electricity made in a year, C = capacity (the plant's full power), CF = capacity factor (share of the year's 8760 hours it would need at full power), η = efficiency (share of the fuel, sunlight or wind energy turned into electricity)",
  "idea":"Every power plant turns one form of energy into electricity: the chemical energy of coal, oil or gas, nuclear energy in uranium, or the energy of sunlight, wind and falling water. A plant rarely runs at full power all year (its capacity factor), and no plant turns all its input into electricity (its efficiency): thermal plants lose most of their fuel's energy as waste heat.",
  "p.C":"capacity C","p.cf":"capacity factor CF","p.eta":"efficiency η",
  "ex.coal":"🏭 Coal-fired power station","ex.nuclear":"⚛️ Nuclear power station","ex.solar":"☀️ Solar farm","ex.wind":"🌬️ Wind farm",
  "v.E":"electricity per year","v.hours":"full-power hours","v.in":"energy in","v.waste":"not turned into electricity","v.homes":"homes supplied",
  "v.coal":"coal burned per year","v.co2":"CO₂ released per year","v.u":"uranium-235 split per year","v.coaleq":"coal it replaces","v.panel":"panel area needed","v.land":"land (≈ 2.2 × panels)",
  "v.nT":"3 MW turbines needed","v.D":"rotor diameter","v.real":"realistic η","v.high":"above what real plants reach","v.low":"below today's plants",
  "t1":"A {C} MW plant with a capacity factor of {cf} % makes {E} GWh a year, the same as {h} hours at full power: enough for about {homes} homes. At {eta} % efficiency, the other {w} GWh of input energy is not turned into electricity ({wl}).",
  "t2.coal":"Burning coal heats water into high-pressure steam that spins a turbine and a generator. This plant burns about {coal} million tonnes of coal a year and releases about {co2} million tonnes of CO₂. The cooling towers and the river carry away the waste heat.",
  "t3.coal":"Ask: why can't a steam plant reach 100 % efficiency? (Heat engines must dump heat to a colder place; the best coal plants reach about 45 %, and gas combined-cycle plants about 60 %.)",
  "t4.coal":"Fossil fuels formed from plants and plankton buried for millions of years, so they are non-renewable (see Natural Resources). Burning them adds CO₂ (see Greenhouse Effect) and sulfur dioxide that causes acid rain unless scrubbers remove it.",
  "t2.nuclear":"Splitting uranium-235 nuclei releases heat that makes steam, just like coal, but with no CO₂ while running. This plant splits only about {u} kg of U-235 a year, where a coal plant would need about {coal} million tonnes of coal (see Nuclear Energy).",
  "t3.nuclear":"Ask: nuclear plants run about 90 % of the year. Why is that useful for a grid, and what are the trade-offs? (Steady power; but high building costs and long-lived radioactive waste.)",
  "t4.nuclear":"Spent fuel stays radioactive for thousands of years and is stored in cooled pools, then in sealed dry casks. India and the USA both run nuclear plants and research new reactor designs.",
  "t2.solar":"Solar cells turn sunlight straight into electricity, with no moving parts. In bright sunshine (about 1000 W/m²) a {eta}%-efficient farm this size needs about {A} km² of panels, about {L} km² of land with gaps and roads.",
  "t3.solar":"Ask: why is a solar farm's capacity factor only about 20–25 %? (Night, clouds, and a low winter Sun: see Seasons & Solar Angle.)",
  "t4.solar":"Solar is renewable: sunlight will not run out. Its cost fell by about 90 % in the 2010s, and India and the USA are among the world's biggest solar builders. Batteries store daytime power for the evening.",
  "t2.wind":"Wind turns the blades, which turn a generator. This farm needs about {n} turbines of 3 MW; with this η each rotor is about {D} m across. No turbine can catch more than 59.3 % of the wind's energy (the Betz limit).",
  "t3.wind":"Ask: the power in the wind is P = ½ ρ A v³. What happens to the power when the wind speed doubles? (2³ = 8 times as much.)",
  "t4.wind":"Wind farms work best on windy coasts, hills and offshore, like Tamil Nadu and Gujarat in India or Texas and Iowa in the USA. Because wind and sunshine vary, grids mix them with hydro, storage and other plants.",
  "q1":"On the board: a {C} MW plant has a capacity factor of {cf} % and an efficiency of {eta} %. How much electricity does it make in a year, how much energy goes in, and how many homes does it supply?",
  "s1c":"Homes = {E} kWh ÷ 10 500 kWh per home ≈ {homes}","a1":"{E} GWh a year, ≈ {homes} homes",
  "q2":"A {C} MW plant has a capacity factor of {cf} %. How much electricity does it make in a year?",
  "q3":"A power station gives {out} MW of electricity with an efficiency of {e} %. How much fuel power goes in, and how much is lost as heat?",
  "s3a":"η = out ÷ in, so in = out ÷ η","s3c":"Heat lost = in − out = {w} MW","a3":"{i} MW in, {w} MW lost as heat",
  "q4":"The wind speed at a turbine rises from {v} m/s to {v2} m/s. By what factor does the power in the wind grow?",
  "a4":"8 times as much power",
  "q5":"Water flows through a dam's turbines at {Q} m³/s and falls {h} m. With {e} % efficiency, what power does the hydro plant give?",
  "c.coal":"coal train","c.core":"reactor core","c.turb":"steam → turbine","c.panels":"of panels","c.turbines":"turbines",
  "c.in":"energy in","c.elec":"electricity","w.coal":"waste heat","w.nuclear":"waste heat","w.solar":"heat & reflected","w.wind":"left in the wind","c.year":"full power for {cf} % of the year","c.yr":"year","c.homes":"homes"
 }
},
kw:{
  en:{law:["energy resources","power generation","power plant","power station","generate electricity","electricity generation","capacity factor","energy mix","renewable energy","megawatt","gigawatt"],
    ex:{coal:["coal","thermal power","fossil fuel power","coal-fired","gas-fired","combined cycle"],nuclear:["nuclear","uranium","reactor"],
      solar:["solar farm","solar park","solar panel","photovoltaic","solar power"],wind:["wind farm","wind turbine","wind power","turbine blades","offshore wind"]},
    param:{C:["capacity","power","megawatts","mw"],cf:["factor"],eta:["efficiency"]}}
}
});
})(window.TB);
