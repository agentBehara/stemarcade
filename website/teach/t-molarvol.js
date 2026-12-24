// Molar Volume of Gases (22.4 L at 0 °C, 24 L at room temperature) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. Then run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='molarvol', tx=TB.tr(ID);
const GAS=['C₄H₁₀','C₃H₈','He','CO₂','O₂','CH₄','N₂','H₂'], MM=[58,44,4,44,32,16,28,2];
const COND=['22.4 L (0 °C)','24 L (20 °C)'], VM=[22.4,24];
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const num=x=>{ if(!isFinite(x)) return fmt(x); const a=Math.abs(x); if(a===0||(a>=0.001&&a<1e7)) return fmt(x,a<1?3:undefined); let e=Math.floor(Math.log10(a)), m=x/10**e; if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:18, short:"V = n × Vₘ",
hint:["volume"],
route:[{re:'molar volume|22\\.4|\\bstp\\b|\\bntp\\b|\\brtp\\b|room temperature|volumen molar|condiciones normales|temperatura ambiente|24 ?(l|dm)\\b', kw:'rb', s:12}],
formula:'V = n × Vₘ,  n = m ÷ M',
params:{ gas:{l:'p.gas',choice:GAS}, cond:{l:'p.cond',choice:COND}, m:{l:'p.m',u:'g',min:0.1,max:20000,step:0.1,kind:'mass'} },
examples:[
  {id:'lpg',set:{gas:'C₄H₁₀',cond:COND[1],m:14200}},
  {id:'balloon',set:{gas:'He',cond:COND[1],m:0.5}},
  {id:'fire',set:{gas:'CO₂',cond:COND[1],m:2000}},
  {id:'oxygen',set:{gas:'O₂',cond:COND[0],m:1000}}
],
calc(p){ const i=Math.max(0,GAS.indexOf(p.gas)), M=MM[i], Vm=VM[Math.max(0,COND.indexOf(p.cond))], n=p.m/M, V=n*Vm, rho=M/Vm, air=29/Vm;
  return {i,M,Vm,n,V,rho,air,N:n*6.022e23}; },
vals(p,r){ const mol=tx('u.mol');
  return [[tx('v.gas'),tx('g.'+r.i)+' ('+p.gas+')'],['M',fmt(r.M)+' g/'+mol],['Vₘ',fmt(r.Vm)+' L/'+mol],['n = m ÷ M',num(r.n)+' '+tx('u.n')],
    ['V = n × Vₘ',num(r.V)+' L'+(r.V>=1000?' = '+num(r.V/1000)+' m³':'')],[tx('v.rho'),fmt(r.rho,2)+' g/L ('+tx('v.air',{a:fmt(r.air,2)})+')']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const g=tx('g.'+r.i), m=fmt(p.m), out=[], S=(k,v)=>tx('sw.'+k,v), T=r.Vm===22.4?S('t0'):S('tRoom');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); gas names come from the topic's g.* keys.
  out.push(S(['lpg','balloon','fire','oxygen'].includes(ex.id)?'in_'+ex.id:'in_def',{m,g}));
  out.push(S('idea',{vm:fmt(r.Vm),t:T}));
  out.push(S('moles',{m,mm:fmt(r.M),g,n:num(r.n)}));
  const nR=parseFloat(num(r.n).replace(/,/g,'')), eq=/×/.test(num(r.n))||Math.abs(nR*r.Vm-r.V)>r.V*0.0005?'≈':'=';
  out.push(S(r.V>=1000?'spaceBig':'space',{n:num(r.n),vm:fmt(r.Vm),eq,v:num(r.V),m3:num(r.V/1000)}));
  out.push(S('dens',{g,rho:fmt(r.rho,2),air:fmt(r.air,2)})+' '+S(r.rho<r.air?'rise':'sink')+(ex.id==='lpg'&&r.rho>=r.air?' '+S('leak'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(p.m),M:fmt(r.M),n:num(r.n),V:num(r.V),Vm:fmt(r.Vm),s:tx('g.'+r.i)}),
    tx(r.rho<r.air?'t2l':'t2h',{r:fmt(r.rho,2),a:fmt(r.air,2),s:tx('g.'+r.i)}),
    tx('t3',{Vm:fmt(r.Vm)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const ph=t>=999?1:(t%6)/6, prog=ease(ph/0.7), mol=tx('u.mol');
  // the object
  const ox=110, oy=300;
  if(ex.id==='lpg'){ c.fillStyle='#d32f2f'; rr(c,ox-50,oy-90,100,200,30); c.fill(); c.fillStyle='#b71c1c'; c.fillRect(ox-50,oy-10,100,12);
    c.fillStyle='#616161'; c.fillRect(ox-12,oy-118,24,30); c.fillRect(ox-28,oy-124,56,8); c.fillStyle='#fff'; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(tx('c.lpg'),ox,oy+50,90); }
  else if(ex.id==='balloon'){ const s=clamp(Math.cbrt(r.V/3),0.4,2.2), bob=Math.sin(t*2)*6; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(ox,oy+40+bob); c.quadraticCurveTo(ox+15,oy+120,ox,oy+180); c.stroke();
    c.fillStyle='#ab47bc'; c.beginPath(); c.ellipse(ox,oy-10+bob-30*(s-1),55*s,68*s,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,0.4)'; c.beginPath(); c.arc(ox-18*s,oy-40*s+bob-30*(s-1),10*s,0,7); c.fill(); }
  else if(ex.id==='fire'){ c.fillStyle='#e53935'; rr(c,ox-40,oy-80,80,210,20); c.fill(); c.fillStyle='#212121'; c.fillRect(ox-10,oy-112,20,34); c.lineWidth=7; c.strokeStyle='#212121'; c.beginPath(); c.moveTo(ox,oy-100); c.quadraticCurveTo(ox+70,oy-120,ox+80,oy-60); c.stroke();
    for(let k=0;k<8;k++){ const f=(t*0.8+k/8)%1; c.fillStyle=`rgba(235,240,250,${0.8*(1-f)})`; c.beginPath(); c.arc(ox+84+f*90,oy-55+Math.sin(k*2+t)*12*f,8+20*f,0,7); c.fill(); } }
  else { c.fillStyle='#263238'; rr(c,ox-35,oy-80,70,230,18); c.fill(); c.fillStyle='#eceff1'; rr(c,ox-35,oy-80,70,40,18); c.fill(); c.fillStyle='#616161'; c.fillRect(ox-8,oy-104,16,26);
    c.strokeStyle='#4caf50'; c.lineWidth=4; c.beginPath(); c.moveTo(ox+8,oy-96); c.bezierCurveTo(ox+80,oy-120,ox+70,oy+40,ox+50,oy+80); c.stroke(); c.fillStyle='#81c784'; c.beginPath(); c.ellipse(ox+50,oy+92,18,13,0,0,7); c.fill(); }
  label(c,tx('g.'+r.i)+' · '+fmt(p.m)+' g',ox,470,THEME.gold,16);
  // gas particles leaving towards the jars
  for(let k=0;k<10;k++){ const f=(t*0.5+k/10)%1, x=200+f*80, y=250+Math.sin(f*6+k)*30; c.fillStyle=THEME.vel; c.globalAlpha=1-f; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } c.globalAlpha=1;
  // jars: each jar is a power of ten of moles, so 1–10 jars
  const u=10**Math.floor(Math.log10(r.n)), jars=r.n/u, jx=300, jy=200, jw=40, jh=110;
  c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText(tx('c.jar',{u:num(u),V:num(u*r.Vm)}),jx,jy-18,640);
  for(let k=0;k<Math.ceil(jars-1e-9);k++){ const x=jx+k*(jw+8), f=clamp(prog*jars-k,0,1)*clamp(jars-k,0,1);
    c.fillStyle=THEME.vel; c.globalAlpha=0.55; c.fillRect(x+3,jy+jh-3-(jh-6)*f,jw-6,(jh-6)*f); c.globalAlpha=1;
    c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,jy); c.lineTo(x,jy+jh); c.lineTo(x+jw,jy+jh); c.lineTo(x+jw,jy); c.stroke(); c.fillStyle=THEME.muted; c.fillRect(x-3,jy-6,jw+6,6); }
  label(c,'V = '+num(r.V*clamp(prog,0,1))+' L',jx+220,jy+jh+24,THEME.vel,17);
  // one mole as a cube
  const side=Math.cbrt(r.Vm)*10; const cx=330, cy=420, s=side*3.2;
  c.fillStyle='rgba(57,208,255,0.25)'; c.strokeStyle=THEME.vel; c.lineWidth=2; c.fillRect(cx,cy,s,s*0.9); c.strokeRect(cx,cy,s,s*0.9);
  c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+s*0.35,cy-s*0.3); c.lineTo(cx+s*1.35,cy-s*0.3); c.lineTo(cx+s,cy); c.moveTo(cx+s*1.35,cy-s*0.3); c.lineTo(cx+s*1.35,cy+s*0.6); c.lineTo(cx+s,cy+s*0.9); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.cube',{Vm:fmt(r.Vm),s:fmt(side,1)}),cx+s*1.5,cy+30,520);
  // density compared with air
  const bx=700, by=330, bw=220, mx=Math.max(r.rho,r.air)*1.1, rise=r.rho<r.air;
  c.fillStyle=THEME.panel; rr(c,bx-12,by-30,bw+24,110,10); c.fill();
  [[r.rho,THEME.gold,tx('g.'+r.i)],[r.air,THEME.muted,tx('c.air')]].forEach(([v,col,nm],k)=>{ const y=by+k*36; c.fillStyle=col; c.fillRect(bx,y,bw*v/mx,22); c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(nm+' '+fmt(v,2)+' g/L',bx+4,y+16,bw-8); });
  const ay=by-10+(rise?-1:1)*((t*20)%20); arrow(c,bx+bw-20,rise?by+60:by-26,bx+bw-20,rise?by-26+((t*12)%10):by+60-((t*12)%10),rise?THEME.good:THEME.force,null,4);
  c.fillStyle=rise?THEME.good:THEME.force; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx(rise?'c.rise':'c.sink'),bx,by+100,bw);
  readout(c,['n = m ÷ M = '+fmt(p.m)+' ÷ '+fmt(r.M)+' = '+num(r.n)+' '+mol,'V = n × Vₘ = '+num(r.n)+' × '+fmt(r.Vm)+' = '+num(r.V)+' L'],560,20);
},
problems(p,r){ const mol=tx('u.n');
  const cur={from:true,q:tx('q1',{m:fmt(p.m),s:tx('g.'+r.i),f:p.gas,Vm:fmt(r.Vm)}),steps:[`n = m ÷ M = ${fmt(p.m)} ÷ ${fmt(r.M)} = ${num(r.n)} ${mol}`,`V = n × Vₘ = ${num(r.n)} × ${fmt(r.Vm)} = ${num(r.V)} L`],ans:`n = ${num(r.n)} ${mol}, V = ${num(r.V)} L`};
  const V2=pick([6,12,48,120]), n2=V2/24;
  const q2={q:tx('q2',{V:V2}),steps:[`n = V ÷ Vₘ = ${V2} ÷ 24 = ${fmt(n2)} ${mol}`,`m = n × M = ${fmt(n2)} × 4 = ${fmt(n2*4)} g`],ans:`n = ${fmt(n2)} ${mol}, m = ${fmt(n2*4)} g`};
  const m3=pick([11,22,44,88,132]), n3=m3/44;
  const q3={q:tx('q3',{m:m3}),steps:[`n = ${m3} ÷ 44 = ${fmt(n3)} ${mol}`,`V = ${fmt(n3)} × 22.4 = ${fmt(n3*22.4)} L`],ans:`V = ${fmt(n3*22.4)} L`};
  const V4=pick([11.2,22.4,44.8,67.2]), n4=V4/22.4;
  const q4={q:tx('q4',{V:V4}),steps:[tx('s4a',{V:V4,n:fmt(n4)}),`m(O₂) = ${fmt(n4)} × 32 = ${fmt(n4*32)} g; m(CH₄) = ${fmt(n4)} × 16 = ${fmt(n4*16)} g`],ans:tx('a4',{d:fmt(n4*16)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const G=[['butane','C₄H₁₀'],['propane','C₃H₈'],['helium','He'],['co2','CO₂'],['oxygen','O₂'],['methane','CH₄'],['nitrogen','N₂'],['hydrogen','H₂']].find(([g])=>x.has(q,KW[g]));
  if(G) setP('gas',G[1],tx('v.gas')+': '+tx('g.'+GAS.indexOf(G[1]))+' ('+G[1]+')');
  const i=Math.max(0,GAS.indexOf(G?G[1]:x.p.gas));
  let ci=null; if(x.has(q,KW.stp)) ci=0; else if(x.has(q,KW.room)) ci=1;
  nums.forEach(n=>{ const a=after(x,n); if(/^(°|℃)/.test(a)||n.kind==='angle'||(KW.deg||[]).some(w=>a.startsWith(w))){ if(ci==null) ci=n.v<10?0:1; n.kind='used'; } });
  if(ci!=null) setP('cond',COND[ci],tx('p.cond')+': '+COND[ci]);
  const Vm=VM[ci!=null?ci:Math.max(0,COND.indexOf(x.p.cond))];
  const ms=x.byKind('mass'), vs=x.byKind('volume');
  const mo=nums.find(n=>!n.kind&&(KW.mol||[]).some(w=>after(x,n).startsWith(w)));
  if(ms[0]) setP('m',ms[0].v*ms[0].f*1000);
  else if(mo){ mo.kind='used'; setP('m',mo.v*MM[i],tx('und.n',{n:fmt(mo.v),m:fmt(mo.v*MM[i])})); }
  else if(vs[0]){ const L=vs[0].v*vs[0].f/1000; setP('m',L/Vm*MM[i],tx('und.V',{V:fmt(L),m:fmt(L/Vm*MM[i],3)})); }
},
tests:[
  ["en","LPG cylinder with 14.2 kg of butane: volume of gas at room temperature","lpg",{"gas":"C₄H₁₀","cond":"24 L (20 °C)","m":14200}],
  ["en","party balloon of helium: 0.5 g at room temperature, what volume?","balloon",{"gas":"He","cond":"24 L (20 °C)","m":0.5}],
  ["en","fire extinguisher with 2 kg of CO2: volume at room temperature","fire",{"gas":"CO₂","cond":"24 L (20 °C)","m":2000}],
  ["en","hospital oxygen cylinder: 1 kg of oxygen at STP, volume in litres","oxygen",{"gas":"O₂","cond":"22.4 L (0 °C)","m":1000}],
  ["en","molar volume: 2 mol of nitrogen at STP","oxygen",{"gas":"N₂","cond":"22.4 L (0 °C)","m":56}],
  ["es","cilindro de gas LP con 14.2 kg de butano a temperatura ambiente","lpg",{"gas":"C₄H₁₀","m":14200}],
  ["es","extintor con 2 kg de dióxido de carbono, volumen molar a temperatura ambiente","fire",{"gas":"CO₂","m":2000}],
  ["hi","एलपीजी सिलेंडर में 14.2 किलो ब्यूटेन, कमरे के ताप पर गैस का आयतन","lpg",{"gas":"C₄H₁₀","m":14200}],
  ["hi","अस्पताल का ऑक्सीजन सिलेंडर: 1 किलो ऑक्सीजन, मानक ताप और दाब पर मोलर आयतन","oxygen",{"gas":"O₂","cond":"22.4 L (0 °C)","m":1000}],
  ["te","హీలియం బెలూన్ 0.5 గ్రాములు, గది ఉష్ణోగ్రత వద్ద ఘనపరిమాణం","balloon",{"gas":"He","m":0.5}],
  ["te","అగ్నిమాపక యంత్రంలో 2 కిలోల కార్బన్ డయాక్సైడ్, మోలార్ ఘనపరిమాణం","fire",{"gas":"CO₂","m":2000}],
  ["ta","மருத்துவமனை ஆக்சிஜன் சிலிண்டர் 1 கிலோ, மோலார் கனஅளவு","oxygen",{"gas":"O₂","m":1000}],
  ["ta","ஹீலியம் பலூன் 0.5 g, அறை வெப்பநிலையில் கனஅளவு","balloon",{"gas":"He","m":0.5}],
  ["kn","ಎಲ್‌ಪಿಜಿ ಸಿಲಿಂಡರ್ 14.2 ಕಿಲೋ ಬ್ಯೂಟೇನ್, ಕೊಠಡಿ ತಾಪದಲ್ಲಿ ಮೋಲಾರ್ ಗಾತ್ರ","lpg",{"gas":"C₄H₁₀","m":14200}],
  ["kn","ಅಗ್ನಿಶಾಮಕದಲ್ಲಿ 2 ಕಿಲೋ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್, ಮೋಲಾರ್ ಗಾತ್ರ","fire",{"gas":"CO₂","m":2000}]
],
i18n:{
 en:{
   "sw.t0":"0 °C","sw.tRoom":"room temperature (20 °C)","sw.in_lpg":"A home cooking-gas cylinder holds {m} g (grams) of {g}. How much space would it fill as a gas, at normal air pressure?","sw.in_balloon":"A party balloon holds {m} g (grams) of {g}. How much space would it fill as a gas, at normal air pressure?","sw.in_fire":"A fire extinguisher holds {m} g (grams) of {g}. How much space would it fill as a gas, at normal air pressure?","sw.in_oxygen":"A hospital oxygen cylinder holds {m} g (grams) of {g}. How much space would it fill as a gas, at normal air pressure?","sw.in_def":"A container holds {m} g (grams) of {g}. How much space would it fill as a gas, at normal air pressure?","sw.idea":"One <b>mole</b> (a chemist's pack of particles) of <b>any</b> gas fills the same space: {vm} L (litres) at {t}, because gas particles are tiny and far apart.","sw.moles":"Moles: {m} g ÷ {mm} g (the mass of one mole of {g}) = <b>{n} mol</b>.","sw.space":"Space: {n} × {vm} L {eq} <b>{v} L</b>.","sw.spaceBig":"Space: {n} × {vm} L {eq} <b>{v} L</b> = {m3} m³ (a box 1 m on each side holds 1,000 L).","sw.dens":"Each litre of {g} weighs {rho} g, and air weighs {air} g.","sw.rise":"It is lighter than air, so it <b>rises</b>.","sw.sink":"It is heavier than air, so it <b>sinks</b> and spreads along the floor.","sw.leak":"A leak collects low down: open the windows and never use a flame.","sw.try":"Try it: pick a different gas and watch the volume change.",
  "name":"Molar Volume of Gases",
  "fsub":"one mole of any gas fills 22.4 L at 0 °C and 24 L at room temperature (20 °C), both at normal air pressure",
  "idea":"Equal volumes of gases at the same temperature and pressure hold equal numbers of particles (Avogadro). So one mole of any gas, light or heavy, takes up the same volume.",
  "p.gas":"gas","p.cond":"conditions (Vₘ)","p.m":"mass of gas m",
  "ex.lpg":"🔥 Cooking gas cylinder","ex.balloon":"🎈 Helium party balloon","ex.fire":"🧯 Fire extinguisher (CO₂)","ex.oxygen":"🏥 Hospital oxygen cylinder",
  "g.0":"butane","g.1":"propane","g.2":"helium","g.3":"carbon dioxide","g.4":"oxygen","g.5":"methane","g.6":"nitrogen","g.7":"hydrogen",
  "u.mol":"mol","u.n":"mol","v.gas":"gas","v.rho":"density","v.air":"air: {a} g/L",
  "und.n":"{n} mol → m = {m} g","und.V":"V = {V} L → m = {m} g",
  "t1":"{m} g ÷ {M} g/mol = {n} mol of {s}; × {Vm} L/mol = {V} L of gas.",
  "t2l":"{s} weighs {r} g per litre, less than air ({a} g/L), so it rises.",
  "t2h":"{s} weighs {r} g per litre, more than air ({a} g/L), so it sinks and spreads along the floor.",
  "t3":"Ask: one mole of hydrogen is 2 g and one mole of carbon dioxide is 44 g. Why do both fill {Vm} L?",
  "t4.lpg":"A 14.2 kg home cylinder holds liquid under pressure; as gas it would fill about 6 m³. LPG is heavier than air: a leak collects low down, so open windows and never use a flame.",
  "t4.balloon":"Half a gram of helium fills a party balloon. Helium is 7 times lighter than air, so the balloon floats.",
  "t4.fire":"CO₂ is heavier than air, so it settles over the fire and pushes oxygen away. 2 kg makes about 1 m³ of gas.",
  "t4.oxygen":"Medical oxygen is stored compressed; the flow meter shows litres per minute of gas at normal pressure. At 2 L/min, 700 L lasts about 6 hours.",
  "c.lpg":"cooking gas","c.jar":"1 jar = {u} mol = {V} L","c.cube":"1 mol = {Vm} L (a cube {s} cm wide)","c.air":"air","c.rise":"lighter than air: rises","c.sink":"heavier than air: sinks",
  "q1":"On the board: {m} g of {s} ({f}) with Vₘ = {Vm} L/mol. How many moles is that, and what volume does the gas take up?",
  "q2":"A party balloon holds {V} L of helium at room temperature (24 L/mol). How many moles of helium, and what mass (He = 4 g/mol)?",
  "q3":"What volume does {m} g of carbon dioxide (44 g/mol) take up at 0 °C and normal pressure?",
  "q4":"Which is heavier at 0 °C: {V} L of oxygen or {V} L of methane? By how much?",
  "s4a":"Equal volumes hold equal moles: n = {V} ÷ 22.4 = {n} mol of each",
  "a4":"Oxygen, by {d} g"
 },
 es:{
   "sw.t0":"0 °C","sw.tRoom":"temperatura ambiente (20 °C)","sw.in_lpg":"Una bombona de gas de cocina contiene {m} g (gramos) de {g}. ¿Cuánto espacio ocuparía como gas, a la presión normal del aire?","sw.in_balloon":"Un globo de fiesta contiene {m} g (gramos) de {g}. ¿Cuánto espacio ocuparía como gas, a la presión normal del aire?","sw.in_fire":"Un extintor contiene {m} g (gramos) de {g}. ¿Cuánto espacio ocuparía como gas, a la presión normal del aire?","sw.in_oxygen":"Una bombona de oxígeno de hospital contiene {m} g (gramos) de {g}. ¿Cuánto espacio ocuparía como gas, a la presión normal del aire?","sw.in_def":"Un recipiente contiene {m} g (gramos) de {g}. ¿Cuánto espacio ocuparía como gas, a la presión normal del aire?","sw.idea":"Un <b>mol</b> (el paquete de partículas de los químicos) de <b>cualquier</b> gas ocupa el mismo espacio: {vm} L (litros) a {t}, porque las partículas de gas son diminutas y están muy separadas.","sw.moles":"Moles: {m} g ÷ {mm} g (la masa de un mol de {g}) = <b>{n} mol</b>.","sw.space":"Espacio: {n} × {vm} L {eq} <b>{v} L</b>.","sw.spaceBig":"Espacio: {n} × {vm} L {eq} <b>{v} L</b> = {m3} m³ (una caja de 1 m de lado cabe 1,000 L).","sw.dens":"Cada litro de {g} pesa {rho} g, y el aire pesa {air} g.","sw.rise":"Es más ligero que el aire, así que <b>sube</b>.","sw.sink":"Es más pesado que el aire, así que <b>baja</b> y se extiende por el suelo.","sw.leak":"Una fuga se acumula abajo: abre las ventanas y nunca uses una llama.","sw.try":"Pruébalo: elige otro gas y mira cómo cambia el volumen.",
  "name":"Volumen molar de los gases",
  "fsub":"un mol de cualquier gas ocupa 22.4 L a 0 °C y 24 L a temperatura ambiente (20 °C), ambos a la presión normal del aire",
  "idea":"Volúmenes iguales de gases a la misma temperatura y presión contienen el mismo número de partículas (Avogadro). Así, un mol de cualquier gas, ligero o pesado, ocupa el mismo volumen.",
  "p.gas":"gas","p.cond":"condiciones (Vₘ)","p.m":"masa del gas m",
  "ex.lpg":"🔥 Cilindro de gas de cocina","ex.balloon":"🎈 Globo de helio","ex.fire":"🧯 Extintor (CO₂)","ex.oxygen":"🏥 Cilindro de oxígeno del hospital",
  "g.0":"butano","g.1":"propano","g.2":"helio","g.3":"dióxido de carbono","g.4":"oxígeno","g.5":"metano","g.6":"nitrógeno","g.7":"hidrógeno",
  "u.mol":"mol","u.n":"moles","v.gas":"gas","v.rho":"densidad","v.air":"aire: {a} g/L",
  "und.n":"{n} moles → m = {m} g","und.V":"V = {V} L → m = {m} g",
  "t1":"{m} g ÷ {M} g/mol = {n} moles de {s}; × {Vm} L/mol = {V} L de gas.",
  "t2l":"El {s} pesa {r} g por litro, menos que el aire ({a} g/L), así que sube.",
  "t2h":"El {s} pesa {r} g por litro, más que el aire ({a} g/L), así que baja y se extiende por el suelo.",
  "t3":"Pregunta: un mol de hidrógeno son 2 g y un mol de dióxido de carbono son 44 g. ¿Por qué ambos ocupan {Vm} L?",
  "t4.lpg":"Un cilindro doméstico de 14.2 kg guarda líquido a presión; como gas ocuparía unos 6 m³. El gas LP pesa más que el aire: una fuga se acumula abajo, así que abre ventanas y nunca uses una llama.",
  "t4.balloon":"Medio gramo de helio llena un globo de fiesta. El helio es 7 veces más ligero que el aire, por eso el globo flota.",
  "t4.fire":"El CO₂ pesa más que el aire, así que cubre el fuego y aparta el oxígeno. 2 kg dan cerca de 1 m³ de gas.",
  "t4.oxygen":"El oxígeno médico se guarda comprimido; el caudalímetro marca litros por minuto de gas a presión normal. A 2 L/min, 700 L duran unas 6 horas.",
  "c.lpg":"gas de cocina","c.jar":"1 frasco = {u} moles = {V} L","c.cube":"1 mol = {Vm} L (un cubo de {s} cm)","c.air":"aire","c.rise":"más ligero que el aire: sube","c.sink":"más pesado que el aire: baja",
  "q1":"En la pizarra: {m} g de {s} ({f}) con Vₘ = {Vm} L/mol. ¿Cuántos moles son y qué volumen ocupa el gas?",
  "q2":"Un globo de fiesta tiene {V} L de helio a temperatura ambiente (24 L/mol). ¿Cuántos moles de helio y qué masa (He = 4 g/mol)?",
  "q3":"¿Qué volumen ocupan {m} g de dióxido de carbono (44 g/mol) a 0 °C y presión normal?",
  "q4":"¿Qué pesa más a 0 °C: {V} L de oxígeno o {V} L de metano? ¿Cuánto más?",
  "s4a":"Volúmenes iguales tienen los mismos moles: n = {V} ÷ 22.4 = {n} moles de cada uno",
  "a4":"El oxígeno, por {d} g"
 },
 hi:{
   "sw.t0":"0 °C","sw.tRoom":"कमरे के ताप (20 °C)","sw.in_lpg":"घर का रसोई गैस सिलेंडर में {m} g (ग्राम) {g} है। सामान्य वायु दाब पर गैस के रूप में यह कितनी जगह घेरेगी?","sw.in_balloon":"पार्टी का गुब्बारा में {m} g (ग्राम) {g} है। सामान्य वायु दाब पर गैस के रूप में यह कितनी जगह घेरेगी?","sw.in_fire":"अग्निशामक में {m} g (ग्राम) {g} है। सामान्य वायु दाब पर गैस के रूप में यह कितनी जगह घेरेगी?","sw.in_oxygen":"अस्पताल का ऑक्सीजन सिलेंडर में {m} g (ग्राम) {g} है। सामान्य वायु दाब पर गैस के रूप में यह कितनी जगह घेरेगी?","sw.in_def":"एक बर्तन में {m} g (ग्राम) {g} है। सामान्य वायु दाब पर गैस के रूप में यह कितनी जगह घेरेगी?","sw.idea":"<b>किसी भी</b> गैस का एक <b>मोल</b> (रसायनज्ञ का कणों का पैकेट) उतनी ही जगह घेरता है: {t} पर {vm} L (लीटर), क्योंकि गैस के कण बहुत छोटे और दूर-दूर होते हैं।","sw.moles":"मोल: {m} g ÷ {mm} g ({g} के एक मोल का द्रव्यमान) = <b>{n} मोल</b>।","sw.space":"जगह: {n} × {vm} L {eq} <b>{v} L</b>।","sw.spaceBig":"जगह: {n} × {vm} L {eq} <b>{v} L</b> = {m3} m³ (हर ओर 1 m वाले डिब्बे में 1,000 L आता है)।","sw.dens":"{g} का हर लीटर {rho} g का है, और हवा का {air} g।","sw.rise":"यह हवा से हल्की है, इसलिए <b>ऊपर उठती</b> है।","sw.sink":"यह हवा से भारी है, इसलिए <b>नीचे बैठती</b> है और फ़र्श पर फैलती है।","sw.leak":"रिसाव नीचे जमा होता है: खिड़कियाँ खोलो और कभी लौ मत जलाओ।","sw.try":"करके देखो: दूसरी गैस चुनो और आयतन बदलते देखो।",
  "name":"गैसों का मोलर आयतन",
  "fsub":"किसी भी गैस का एक मोल 0 °C पर 22.4 L और कमरे के ताप (20 °C) पर 24 L घेरता है, दोनों सामान्य वायुदाब पर",
  "idea":"समान ताप और दाब पर गैसों के समान आयतन में कणों की संख्या समान होती है (आवोगाद्रो)। इसलिए किसी भी गैस का एक मोल, हल्की हो या भारी, उतना ही आयतन घेरता है।",
  "p.gas":"गैस","p.cond":"परिस्थिति (Vₘ)","p.m":"गैस का द्रव्यमान m",
  "ex.lpg":"🔥 रसोई गैस सिलेंडर","ex.balloon":"🎈 हीलियम का गुब्बारा","ex.fire":"🧯 अग्निशामक (CO₂)","ex.oxygen":"🏥 अस्पताल का ऑक्सीजन सिलेंडर",
  "g.0":"ब्यूटेन","g.1":"प्रोपेन","g.2":"हीलियम","g.3":"कार्बन डाइऑक्साइड","g.4":"ऑक्सीजन","g.5":"मीथेन","g.6":"नाइट्रोजन","g.7":"हाइड्रोजन",
  "u.mol":"मोल","u.n":"मोल","v.gas":"गैस","v.rho":"घनत्व","v.air":"वायु: {a} g/L",
  "und.n":"{n} मोल → m = {m} g","und.V":"V = {V} L → m = {m} g",
  "t1":"{m} g ÷ {M} g/मोल = {n} मोल {s}; × {Vm} L/मोल = {V} L गैस।",
  "t2l":"{s} का एक लीटर {r} g का है, वायु ({a} g/L) से कम, इसलिए यह ऊपर उठती है।",
  "t2h":"{s} का एक लीटर {r} g का है, वायु ({a} g/L) से अधिक, इसलिए यह नीचे बैठकर फ़र्श पर फैलती है।",
  "t3":"पूछिए: हाइड्रोजन का एक मोल 2 g और कार्बन डाइऑक्साइड का एक मोल 44 g है। फिर भी दोनों {Vm} L क्यों घेरते हैं?",
  "t4.lpg":"14.2 kg का घरेलू सिलेंडर दाब में द्रव रखता है; गैस बनकर यह लगभग 6 m³ घेरेगा। एलपीजी वायु से भारी है: रिसाव नीचे जमा होता है, इसलिए खिड़कियाँ खोलें और कभी लौ न जलाएँ।",
  "t4.balloon":"आधा ग्राम हीलियम एक गुब्बारा भर देता है। हीलियम वायु से 7 गुना हल्की है, इसलिए गुब्बारा तैरता है।",
  "t4.fire":"CO₂ वायु से भारी है, इसलिए यह आग पर बैठकर ऑक्सीजन को हटाती है। 2 kg से लगभग 1 m³ गैस बनती है।",
  "t4.oxygen":"चिकित्सा ऑक्सीजन दबाकर रखी जाती है; फ़्लो मीटर सामान्य दाब पर प्रति मिनट लीटर दिखाता है। 2 L प्रति मिनट पर 700 L लगभग 6 घंटे चलती है।",
  "c.lpg":"रसोई गैस","c.jar":"1 जार = {u} मोल = {V} L","c.cube":"1 मोल = {Vm} L ({s} cm का घन)","c.air":"वायु","c.rise":"वायु से हल्की: ऊपर उठती","c.sink":"वायु से भारी: नीचे बैठती",
  "q1":"बोर्ड पर: {m} g {s} ({f}), Vₘ = {Vm} L/मोल। यह कितने मोल है, और गैस कितना आयतन घेरती है?",
  "q2":"एक गुब्बारे में कमरे के ताप पर {V} L हीलियम है (24 L/मोल)। हीलियम कितने मोल है और उसका द्रव्यमान कितना है (He = 4 g/मोल)?",
  "q3":"0 °C और सामान्य दाब पर {m} g कार्बन डाइऑक्साइड (44 g/मोल) कितना आयतन घेरेगी?",
  "q4":"0 °C पर कौन भारी है: {V} L ऑक्सीजन या {V} L मीथेन? कितना अधिक?",
  "s4a":"समान आयतन में समान मोल: n = {V} ÷ 22.4 = {n} मोल हर एक के",
  "a4":"ऑक्सीजन, {d} g अधिक"
 },
 te:{
   "sw.t0":"0 °C","sw.tRoom":"గది ఉష్ణోగ్రత (20 °C)","sw.in_lpg":"ఇంటి వంట గ్యాస్ సిలిండర్ లో {m} g (గ్రాములు) {g} ఉంది. సాధారణ గాలి పీడనం వద్ద వాయువుగా అది ఎంత స్థలం ఆక్రమిస్తుంది?","sw.in_balloon":"పార్టీ బెలూన్ లో {m} g (గ్రాములు) {g} ఉంది. సాధారణ గాలి పీడనం వద్ద వాయువుగా అది ఎంత స్థలం ఆక్రమిస్తుంది?","sw.in_fire":"అగ్నిమాపక యంత్రం లో {m} g (గ్రాములు) {g} ఉంది. సాధారణ గాలి పీడనం వద్ద వాయువుగా అది ఎంత స్థలం ఆక్రమిస్తుంది?","sw.in_oxygen":"ఆసుపత్రి ఆక్సిజన్ సిలిండర్ లో {m} g (గ్రాములు) {g} ఉంది. సాధారణ గాలి పీడనం వద్ద వాయువుగా అది ఎంత స్థలం ఆక్రమిస్తుంది?","sw.in_def":"ఒక పాత్ర లో {m} g (గ్రాములు) {g} ఉంది. సాధారణ గాలి పీడనం వద్ద వాయువుగా అది ఎంత స్థలం ఆక్రమిస్తుంది?","sw.idea":"<b>ఏ</b> వాయువు ఒక <b>మోల్</b> (రసాయన శాస్త్రవేత్తల కణాల పొట్లం) అయినా ఒకే స్థలం ఆక్రమిస్తుంది: {t} వద్ద {vm} L (లీటర్లు), ఎందుకంటే వాయు కణాలు చాలా చిన్నవి, దూరదూరంగా ఉంటాయి.","sw.moles":"మోల్‌లు: {m} g ÷ {mm} g ({g} ఒక మోల్ ద్రవ్యరాశి) = <b>{n} మోల్</b>.","sw.space":"స్థలం: {n} × {vm} L {eq} <b>{v} L</b>.","sw.spaceBig":"స్థలం: {n} × {vm} L {eq} <b>{v} L</b> = {m3} m³ (ప్రతి వైపు 1 m ఉన్న పెట్టెలో 1,000 L పడుతుంది).","sw.dens":"ప్రతి లీటరు {g} బరువు {rho} g, గాలి బరువు {air} g.","sw.rise":"ఇది గాలి కంటే తేలిక, కాబట్టి <b>పైకి లేస్తుంది</b>.","sw.sink":"ఇది గాలి కంటే బరువు, కాబట్టి <b>కిందికి దిగి</b> నేల వెంట వ్యాపిస్తుంది.","sw.leak":"లీకైన వాయువు కింద పోగవుతుంది: కిటికీలు తెరువు, ఎప్పుడూ మంట వెలిగించకు.","sw.try":"ప్రయత్నించు: వేరే వాయువు ఎంచుకుని, ఘనపరిమాణం మారడం చూడు.",
  "name":"వాయువుల మోలార్ ఘనపరిమాణం",
  "fsub":"ఏ వాయువు ఒక మోల్ అయినా 0 °C వద్ద 22.4 L, గది ఉష్ణోగ్రత (20 °C) వద్ద 24 L ఆక్రమిస్తుంది, రెండూ సాధారణ వాయు పీడనం వద్ద",
  "idea":"ఒకే ఉష్ణోగ్రత, పీడనం వద్ద వాయువుల సమాన ఘనపరిమాణాల్లో సమాన సంఖ్యలో కణాలు ఉంటాయి (అవగాడ్రో). కాబట్టి తేలికైనా బరువైనా ఏ వాయువు ఒక మోల్ అయినా అదే ఘనపరిమాణం ఆక్రమిస్తుంది.",
  "p.gas":"వాయువు","p.cond":"పరిస్థితులు (Vₘ)","p.m":"వాయువు ద్రవ్యరాశి m",
  "ex.lpg":"🔥 వంట గ్యాస్ సిలిండర్","ex.balloon":"🎈 హీలియం బెలూన్","ex.fire":"🧯 అగ్నిమాపక యంత్రం (CO₂)","ex.oxygen":"🏥 ఆసుపత్రి ఆక్సిజన్ సిలిండర్",
  "g.0":"బ్యూటేన్","g.1":"ప్రొపేన్","g.2":"హీలియం","g.3":"కార్బన్ డయాక్సైడ్","g.4":"ఆక్సిజన్","g.5":"మీథేన్","g.6":"నైట్రోజన్","g.7":"హైడ్రోజన్",
  "u.mol":"మోల్","u.n":"మోల్","v.gas":"వాయువు","v.rho":"సాంద్రత","v.air":"గాలి: {a} g/L",
  "und.n":"{n} మోల్ → m = {m} g","und.V":"V = {V} L → m = {m} g",
  "t1":"{m} g ÷ {M} g/మోల్ = {n} మోల్ {s}; × {Vm} L/మోల్ = {V} L వాయువు.",
  "t2l":"{s} లీటరుకు {r} g, గాలి ({a} g/L) కంటే తక్కువ, కాబట్టి పైకి లేస్తుంది.",
  "t2h":"{s} లీటరుకు {r} g, గాలి ({a} g/L) కంటే ఎక్కువ, కాబట్టి కిందకు దిగి నేలపై వ్యాపిస్తుంది.",
  "t3":"అడగండి: హైడ్రోజన్ ఒక మోల్ 2 g, కార్బన్ డయాక్సైడ్ ఒక మోల్ 44 g. అయినా రెండూ {Vm} L ఎందుకు ఆక్రమిస్తాయి?",
  "t4.lpg":"14.2 kg ఇంటి సిలిండర్ పీడనంలో ద్రవాన్ని ఉంచుతుంది; వాయువుగా అది సుమారు 6 m³ నింపుతుంది. ఎల్‌పీజీ గాలి కంటే బరువైనది: లీకైతే కింద చేరుతుంది, కాబట్టి కిటికీలు తెరవండి, మంట వెలిగించకండి.",
  "t4.balloon":"అర గ్రాము హీలియం ఒక బెలూన్‌ను నింపుతుంది. హీలియం గాలి కంటే 7 రెట్లు తేలిక, కాబట్టి బెలూన్ తేలుతుంది.",
  "t4.fire":"CO₂ గాలి కంటే బరువైనది, కాబట్టి మంటపై పరుచుకుని ఆక్సిజన్‌ను దూరం చేస్తుంది. 2 kg నుండి సుమారు 1 m³ వాయువు వస్తుంది.",
  "t4.oxygen":"వైద్య ఆక్సిజన్‌ను సంపీడనం చేసి ఉంచుతారు; ఫ్లో మీటర్ సాధారణ పీడనం వద్ద నిమిషానికి లీటర్లు చూపుతుంది. నిమిషానికి 2 L చొప్పున 700 L సుమారు 6 గంటలు వస్తుంది.",
  "c.lpg":"వంట గ్యాస్","c.jar":"1 జాడీ = {u} మోల్ = {V} L","c.cube":"1 మోల్ = {Vm} L ({s} cm ఘనం)","c.air":"గాలి","c.rise":"గాలి కంటే తేలిక: పైకి","c.sink":"గాలి కంటే బరువు: కిందకు",
  "q1":"బోర్డుపై: {m} g {s} ({f}), Vₘ = {Vm} L/మోల్. ఇది ఎన్ని మోల్‌లు, వాయువు ఎంత ఘనపరిమాణం ఆక్రమిస్తుంది?",
  "q2":"ఒక బెలూన్‌లో గది ఉష్ణోగ్రత వద్ద {V} L హీలియం ఉంది (24 L/మోల్). హీలియం ఎన్ని మోల్‌లు, ద్రవ్యరాశి ఎంత (He = 4 g/మోల్)?",
  "q3":"0 °C, సాధారణ పీడనం వద్ద {m} g కార్బన్ డయాక్సైడ్ (44 g/మోల్) ఎంత ఘనపరిమాణం ఆక్రమిస్తుంది?",
  "q4":"0 °C వద్ద ఏది బరువు: {V} L ఆక్సిజనా లేక {V} L మీథేనా? ఎంత ఎక్కువ?",
  "s4a":"సమాన ఘనపరిమాణాల్లో సమాన మోల్‌లు: n = {V} ÷ 22.4 = {n} మోల్ ఒక్కోటి",
  "a4":"ఆక్సిజన్, {d} g ఎక్కువ"
 },
 ta:{
   "sw.t0":"0 °C","sw.tRoom":"அறை வெப்பநிலை (20 °C)","sw.in_lpg":"வீட்டுச் சமையல் எரிவாயு உருளை {m} g (கிராம்) {g} கொண்டுள்ளது. சாதாரணக் காற்று அழுத்தத்தில் வாயுவாக அது எவ்வளவு இடத்தை நிரப்பும்?","sw.in_balloon":"விழா பலூன் {m} g (கிராம்) {g} கொண்டுள்ளது. சாதாரணக் காற்று அழுத்தத்தில் வாயுவாக அது எவ்வளவு இடத்தை நிரப்பும்?","sw.in_fire":"தீயணைப்புக் கருவி {m} g (கிராம்) {g} கொண்டுள்ளது. சாதாரணக் காற்று அழுத்தத்தில் வாயுவாக அது எவ்வளவு இடத்தை நிரப்பும்?","sw.in_oxygen":"மருத்துவமனை ஆக்சிஜன் உருளை {m} g (கிராம்) {g} கொண்டுள்ளது. சாதாரணக் காற்று அழுத்தத்தில் வாயுவாக அது எவ்வளவு இடத்தை நிரப்பும்?","sw.in_def":"ஒரு கொள்கலன் {m} g (கிராம்) {g} கொண்டுள்ளது. சாதாரணக் காற்று அழுத்தத்தில் வாயுவாக அது எவ்வளவு இடத்தை நிரப்பும்?","sw.idea":"<b>எந்த</b> வாயுவின் ஒரு <b>மோல்</b> (வேதியியலாளரின் துகள் பொதி) ஆனாலும் ஒரே இடத்தை நிரப்புகிறது: {t} நிலையில் {vm} L (லிட்டர்), ஏனெனில் வாயுத் துகள்கள் மிகச் சிறியவை, தொலைவில் உள்ளவை.","sw.moles":"மோல்கள்: {m} g ÷ {mm} g ({g} ஒரு மோலின் நிறை) = <b>{n} மோல்</b>.","sw.space":"இடம்: {n} × {vm} L {eq} <b>{v} L</b>.","sw.spaceBig":"இடம்: {n} × {vm} L {eq} <b>{v} L</b> = {m3} m³ (ஒவ்வொரு பக்கமும் 1 m உள்ள பெட்டியில் 1,000 L கொள்ளும்).","sw.dens":"ஒவ்வொரு லிட்டர் {g} எடையும் {rho} g, காற்றின் எடை {air} g.","sw.rise":"இது காற்றை விட லேசானது, எனவே <b>மேலே எழுகிறது</b>.","sw.sink":"இது காற்றை விடக் கனமானது, எனவே <b>கீழே இறங்கி</b> தரையில் பரவுகிறது.","sw.leak":"கசிவு கீழே தேங்குகிறது: ஜன்னல்களைத் திற, ஒருபோதும் தீயைப் பயன்படுத்தாதே.","sw.try":"செய்து பார்: வேறு வாயுவைத் தேர்ந்தெடுத்து, கனஅளவு மாறுவதைப் பார்.",
  "name":"வாயுக்களின் மோலார் கனஅளவு",
  "fsub":"எந்த வாயுவின் ஒரு மோலும் 0 °C இல் 22.4 L, அறை வெப்பநிலையில் (20 °C) 24 L இடம் பிடிக்கும், இரண்டும் இயல்பான காற்று அழுத்தத்தில்",
  "idea":"ஒரே வெப்பநிலை, அழுத்தத்தில் சம கனஅளவு வாயுக்களில் சம எண்ணிக்கை துகள்கள் இருக்கும் (அவகாட்ரோ). எனவே இலேசானதோ கனமானதோ, எந்த வாயுவின் ஒரு மோலும் அதே கனஅளவை எடுக்கும்.",
  "p.gas":"வாயு","p.cond":"நிலைமைகள் (Vₘ)","p.m":"வாயுவின் நிறை m",
  "ex.lpg":"🔥 சமையல் எரிவாயு சிலிண்டர்","ex.balloon":"🎈 ஹீலியம் பலூன்","ex.fire":"🧯 தீயணைப்பான் (CO₂)","ex.oxygen":"🏥 மருத்துவமனை ஆக்சிஜன் சிலிண்டர்",
  "g.0":"பியூட்டேன்","g.1":"புரோப்பேன்","g.2":"ஹீலியம்","g.3":"கார்பன் டை ஆக்சைடு","g.4":"ஆக்சிஜன்","g.5":"மீத்தேன்","g.6":"நைட்ரஜன்","g.7":"ஹைட்ரஜன்",
  "u.mol":"மோல்","u.n":"மோல்","v.gas":"வாயு","v.rho":"அடர்த்தி","v.air":"காற்று: {a} g/L",
  "und.n":"{n} மோல் → m = {m} g","und.V":"V = {V} L → m = {m} g",
  "t1":"{m} g ÷ {M} g/மோல் = {n} மோல் {s}; × {Vm} L/மோல் = {V} L வாயு.",
  "t2l":"{s} லிட்டருக்கு {r} g, காற்றை ({a} g/L) விடக் குறைவு, எனவே மேலே எழும்.",
  "t2h":"{s} லிட்டருக்கு {r} g, காற்றை ({a} g/L) விட அதிகம், எனவே கீழே இறங்கித் தரையில் பரவும்.",
  "t3":"கேளுங்கள்: ஹைட்ரஜனின் ஒரு மோல் 2 g, கார்பன் டை ஆக்சைடின் ஒரு மோல் 44 g. இருந்தும் இரண்டும் ஏன் {Vm} L எடுக்கின்றன?",
  "t4.lpg":"14.2 kg வீட்டு சிலிண்டர் அழுத்தத்தில் திரவத்தை வைத்துள்ளது; வாயுவாக அது சுமார் 6 m³ நிரப்பும். எல்பிஜி காற்றை விடக் கனமானது: கசிவு கீழே தேங்கும், எனவே சன்னல்களைத் திறந்து, தீ மூட்டாதீர்கள்.",
  "t4.balloon":"அரை கிராம் ஹீலியம் ஒரு பலூனை நிரப்பும். ஹீலியம் காற்றை விட 7 மடங்கு இலேசானது, எனவே பலூன் மிதக்கிறது.",
  "t4.fire":"CO₂ காற்றை விடக் கனமானது, எனவே தீயின் மேல் படிந்து ஆக்சிஜனை விலக்குகிறது. 2 kg இலிருந்து சுமார் 1 m³ வாயு கிடைக்கும்.",
  "t4.oxygen":"மருத்துவ ஆக்சிஜன் அழுத்தி வைக்கப்படுகிறது; ஓட்டமானி இயல்பான அழுத்தத்தில் நிமிடத்துக்கு லிட்டரைக் காட்டுகிறது. நிமிடத்துக்கு 2 L என்றால் 700 L சுமார் 6 மணி நேரம் வரும்.",
  "c.lpg":"சமையல் எரிவாயு","c.jar":"1 ஜாடி = {u} மோல் = {V} L","c.cube":"1 மோல் = {Vm} L ({s} cm கனசதுரம்)","c.air":"காற்று","c.rise":"காற்றை விட இலேசு: எழும்","c.sink":"காற்றை விடக் கனம்: இறங்கும்",
  "q1":"பலகையில்: {m} g {s} ({f}), Vₘ = {Vm} L/மோல். இது எத்தனை மோல், வாயு எவ்வளவு கனஅளவு எடுக்கும்?",
  "q2":"ஒரு பலூனில் அறை வெப்பநிலையில் {V} L ஹீலியம் உள்ளது (24 L/மோல்). ஹீலியம் எத்தனை மோல், நிறை என்ன (He = 4 g/மோல்)?",
  "q3":"0 °C, இயல்பான அழுத்தத்தில் {m} g கார்பன் டை ஆக்சைடு (44 g/மோல்) எவ்வளவு கனஅளவு எடுக்கும்?",
  "q4":"0 °C இல் எது கனமானது: {V} L ஆக்சிஜனா அல்லது {V} L மீத்தேனா? எவ்வளவு அதிகம்?",
  "s4a":"சம கனஅளவில் சம மோல்: n = {V} ÷ 22.4 = {n} மோல் ஒவ்வொன்றிலும்",
  "a4":"ஆக்சிஜன், {d} g அதிகம்"
 },
 kn:{
   "sw.t0":"0 °C","sw.tRoom":"ಕೋಣೆಯ ತಾಪ (20 °C)","sw.in_lpg":"ಮನೆಯ ಅಡುಗೆ ಅನಿಲ ಸಿಲಿಂಡರ್ {m} g (ಗ್ರಾಂ) {g} ಹೊಂದಿದೆ. ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡದಲ್ಲಿ ಅನಿಲವಾಗಿ ಅದು ಎಷ್ಟು ಜಾಗ ತುಂಬುತ್ತದೆ?","sw.in_balloon":"ಹಬ್ಬದ ಬಲೂನ್ {m} g (ಗ್ರಾಂ) {g} ಹೊಂದಿದೆ. ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡದಲ್ಲಿ ಅನಿಲವಾಗಿ ಅದು ಎಷ್ಟು ಜಾಗ ತುಂಬುತ್ತದೆ?","sw.in_fire":"ಅಗ್ನಿಶಾಮಕ {m} g (ಗ್ರಾಂ) {g} ಹೊಂದಿದೆ. ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡದಲ್ಲಿ ಅನಿಲವಾಗಿ ಅದು ಎಷ್ಟು ಜಾಗ ತುಂಬುತ್ತದೆ?","sw.in_oxygen":"ಆಸ್ಪತ್ರೆಯ ಆಕ್ಸಿಜನ್ ಸಿಲಿಂಡರ್ {m} g (ಗ್ರಾಂ) {g} ಹೊಂದಿದೆ. ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡದಲ್ಲಿ ಅನಿಲವಾಗಿ ಅದು ಎಷ್ಟು ಜಾಗ ತುಂಬುತ್ತದೆ?","sw.in_def":"ಒಂದು ಪಾತ್ರೆ {m} g (ಗ್ರಾಂ) {g} ಹೊಂದಿದೆ. ಸಾಮಾನ್ಯ ಗಾಳಿಯ ಒತ್ತಡದಲ್ಲಿ ಅನಿಲವಾಗಿ ಅದು ಎಷ್ಟು ಜಾಗ ತುಂಬುತ್ತದೆ?","sw.idea":"<b>ಯಾವುದೇ</b> ಅನಿಲದ ಒಂದು <b>ಮೋಲ್</b> (ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರ ಕಣಗಳ ಪೊಟ್ಟಣ) ಒಂದೇ ಜಾಗ ತುಂಬುತ್ತದೆ: {t} ಸ್ಥಿತಿಯಲ್ಲಿ {vm} L (ಲೀಟರ್), ಏಕೆಂದರೆ ಅನಿಲ ಕಣಗಳು ತುಂಬಾ ಚಿಕ್ಕವು, ದೂರ ದೂರ ಇರುತ್ತವೆ.","sw.moles":"ಮೋಲ್‌ಗಳು: {m} g ÷ {mm} g ({g} ಒಂದು ಮೋಲ್‌ನ ರಾಶಿ) = <b>{n} ಮೋಲ್</b>.","sw.space":"ಜಾಗ: {n} × {vm} L {eq} <b>{v} L</b>.","sw.spaceBig":"ಜಾಗ: {n} × {vm} L {eq} <b>{v} L</b> = {m3} m³ (ಪ್ರತಿ ಬದಿ 1 m ಇರುವ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ 1,000 L ಹಿಡಿಸುತ್ತದೆ).","sw.dens":"ಪ್ರತಿ ಲೀಟರ್ {g} ತೂಕ {rho} g, ಗಾಳಿಯ ತೂಕ {air} g.","sw.rise":"ಇದು ಗಾಳಿಗಿಂತ ಹಗುರ, ಆದ್ದರಿಂದ <b>ಮೇಲೇರುತ್ತದೆ</b>.","sw.sink":"ಇದು ಗಾಳಿಗಿಂತ ಭಾರ, ಆದ್ದರಿಂದ <b>ಕೆಳಗಿಳಿದು</b> ನೆಲದ ಮೇಲೆ ಹರಡುತ್ತದೆ.","sw.leak":"ಸೋರಿಕೆ ಕೆಳಗೆ ಶೇಖರವಾಗುತ್ತದೆ: ಕಿಟಕಿಗಳನ್ನು ತೆರೆ, ಎಂದಿಗೂ ಬೆಂಕಿ ಬಳಸಬೇಡ.","sw.try":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ಅನಿಲ ಆರಿಸಿ, ಘನಫಲ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಅನಿಲಗಳ ಮೋಲಾರ್ ಗಾತ್ರ",
  "fsub":"ಯಾವುದೇ ಅನಿಲದ ಒಂದು ಮೋಲ್ 0 °C ನಲ್ಲಿ 22.4 L, ಕೊಠಡಿ ತಾಪದಲ್ಲಿ (20 °C) 24 L ಆಕ್ರಮಿಸುತ್ತದೆ, ಎರಡೂ ಸಾಮಾನ್ಯ ವಾಯು ಒತ್ತಡದಲ್ಲಿ",
  "idea":"ಒಂದೇ ತಾಪ ಮತ್ತು ಒತ್ತಡದಲ್ಲಿ ಸಮ ಗಾತ್ರದ ಅನಿಲಗಳಲ್ಲಿ ಸಮ ಸಂಖ್ಯೆಯ ಕಣಗಳಿರುತ್ತವೆ (ಅವೊಗಾಡ್ರೊ). ಆದ್ದರಿಂದ ಹಗುರವಾಗಲಿ ಭಾರವಾಗಲಿ, ಯಾವುದೇ ಅನಿಲದ ಒಂದು ಮೋಲ್ ಅದೇ ಗಾತ್ರ ಆಕ್ರಮಿಸುತ್ತದೆ.",
  "p.gas":"ಅನಿಲ","p.cond":"ಪರಿಸ್ಥಿತಿ (Vₘ)","p.m":"ಅನಿಲದ ರಾಶಿ m",
  "ex.lpg":"🔥 ಅಡುಗೆ ಅನಿಲ ಸಿಲಿಂಡರ್","ex.balloon":"🎈 ಹೀಲಿಯಂ ಬಲೂನ್","ex.fire":"🧯 ಅಗ್ನಿಶಾಮಕ (CO₂)","ex.oxygen":"🏥 ಆಸ್ಪತ್ರೆಯ ಆಮ್ಲಜನಕ ಸಿಲಿಂಡರ್",
  "g.0":"ಬ್ಯೂಟೇನ್","g.1":"ಪ್ರೊಪೇನ್","g.2":"ಹೀಲಿಯಂ","g.3":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","g.4":"ಆಮ್ಲಜನಕ","g.5":"ಮೀಥೇನ್","g.6":"ಸಾರಜನಕ","g.7":"ಜಲಜನಕ",
  "u.mol":"ಮೋಲ್","u.n":"ಮೋಲ್","v.gas":"ಅನಿಲ","v.rho":"ಸಾಂದ್ರತೆ","v.air":"ಗಾಳಿ: {a} g/L",
  "und.n":"{n} ಮೋಲ್ → m = {m} g","und.V":"V = {V} L → m = {m} g",
  "t1":"{m} g ÷ {M} g/ಮೋಲ್ = {n} ಮೋಲ್ {s}; × {Vm} L/ಮೋಲ್ = {V} L ಅನಿಲ.",
  "t2l":"{s} ಲೀಟರಿಗೆ {r} g, ಗಾಳಿಗಿಂತ ({a} g/L) ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಮೇಲೇರುತ್ತದೆ.",
  "t2h":"{s} ಲೀಟರಿಗೆ {r} g, ಗಾಳಿಗಿಂತ ({a} g/L) ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಕೆಳಗಿಳಿದು ನೆಲದ ಮೇಲೆ ಹರಡುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಜಲಜನಕದ ಒಂದು ಮೋಲ್ 2 g, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್‌ನ ಒಂದು ಮೋಲ್ 44 g. ಆದರೂ ಎರಡೂ {Vm} L ಏಕೆ ಆಕ್ರಮಿಸುತ್ತವೆ?",
  "t4.lpg":"14.2 kg ಮನೆಯ ಸಿಲಿಂಡರ್ ಒತ್ತಡದಲ್ಲಿ ದ್ರವ ಇಡುತ್ತದೆ; ಅನಿಲವಾಗಿ ಅದು ಸುಮಾರು 6 m³ ತುಂಬುತ್ತದೆ. ಎಲ್‌ಪಿಜಿ ಗಾಳಿಗಿಂತ ಭಾರ: ಸೋರಿಕೆ ಕೆಳಗೆ ಸೇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಿಟಕಿ ತೆರೆಯಿರಿ, ಬೆಂಕಿ ಹಚ್ಚಬೇಡಿ.",
  "t4.balloon":"ಅರ್ಧ ಗ್ರಾಂ ಹೀಲಿಯಂ ಒಂದು ಬಲೂನ್ ತುಂಬುತ್ತದೆ. ಹೀಲಿಯಂ ಗಾಳಿಗಿಂತ 7 ಪಟ್ಟು ಹಗುರ, ಆದ್ದರಿಂದ ಬಲೂನ್ ತೇಲುತ್ತದೆ.",
  "t4.fire":"CO₂ ಗಾಳಿಗಿಂತ ಭಾರ, ಆದ್ದರಿಂದ ಬೆಂಕಿಯ ಮೇಲೆ ಕುಳಿತು ಆಮ್ಲಜನಕವನ್ನು ದೂರ ಮಾಡುತ್ತದೆ. 2 kg ನಿಂದ ಸುಮಾರು 1 m³ ಅನಿಲ ಸಿಗುತ್ತದೆ.",
  "t4.oxygen":"ವೈದ್ಯಕೀಯ ಆಮ್ಲಜನಕವನ್ನು ಒತ್ತಿ ಇಡಲಾಗುತ್ತದೆ; ಹರಿವು ಮಾಪಕ ಸಾಮಾನ್ಯ ಒತ್ತಡದಲ್ಲಿ ನಿಮಿಷಕ್ಕೆ ಲೀಟರ್ ತೋರಿಸುತ್ತದೆ. ನಿಮಿಷಕ್ಕೆ 2 L ದರದಲ್ಲಿ 700 L ಸುಮಾರು 6 ಗಂಟೆ ಬರುತ್ತದೆ.",
  "c.lpg":"ಅಡುಗೆ ಅನಿಲ","c.jar":"1 ಜಾಡಿ = {u} ಮೋಲ್ = {V} L","c.cube":"1 ಮೋಲ್ = {Vm} L ({s} cm ಘನ)","c.air":"ಗಾಳಿ","c.rise":"ಗಾಳಿಗಿಂತ ಹಗುರ: ಮೇಲೆ","c.sink":"ಗಾಳಿಗಿಂತ ಭಾರ: ಕೆಳಗೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {s} ({f}), Vₘ = {Vm} L/ಮೋಲ್. ಇದು ಎಷ್ಟು ಮೋಲ್, ಅನಿಲ ಎಷ್ಟು ಗಾತ್ರ ಆಕ್ರಮಿಸುತ್ತದೆ?",
  "q2":"ಒಂದು ಬಲೂನಿನಲ್ಲಿ ಕೊಠಡಿ ತಾಪದಲ್ಲಿ {V} L ಹೀಲಿಯಂ ಇದೆ (24 L/ಮೋಲ್). ಹೀಲಿಯಂ ಎಷ್ಟು ಮೋಲ್, ರಾಶಿ ಎಷ್ಟು (He = 4 g/ಮೋಲ್)?",
  "q3":"0 °C ಮತ್ತು ಸಾಮಾನ್ಯ ಒತ್ತಡದಲ್ಲಿ {m} g ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ (44 g/ಮೋಲ್) ಎಷ್ಟು ಗಾತ್ರ ಆಕ್ರಮಿಸುತ್ತದೆ?",
  "q4":"0 °C ನಲ್ಲಿ ಯಾವುದು ಭಾರ: {V} L ಆಮ್ಲಜನಕವೇ ಅಥವಾ {V} L ಮೀಥೇನೇ? ಎಷ್ಟು ಹೆಚ್ಚು?",
  "s4a":"ಸಮ ಗಾತ್ರದಲ್ಲಿ ಸಮ ಮೋಲ್: n = {V} ÷ 22.4 = {n} ಮೋಲ್ ಪ್ರತಿಯೊಂದರಲ್ಲೂ",
  "a4":"ಆಮ್ಲಜನಕ, {d} g ಹೆಚ್ಚು"
 }
},
kw:{
  en:{law:["molar volume","22.4 l","22.4 litre","24 l per mol","avogadro's law","volume of gas","volume of the gas","stp"],
    ex:{lpg:["lpg","butane","propane","cooking gas"],balloon:["party balloon","helium balloon","balloon of helium"],fire:["fire extinguisher","extinguisher"],oxygen:["oxygen cylinder","hospital"]},
    param:{m:["mass"]},
    butane:["butane","lpg","cooking gas"],propane:["propane"],helium:["helium"],co2:["co2","co₂","carbon dioxide"],oxygen:["oxygen"],methane:["methane","natural gas","cng"],nitrogen:["nitrogen"],hydrogen:["hydrogen"],
    stp:["stp","ntp","0 °c","0°c","standard temperature"],room:["room temperature","rtp","room temp"],deg:["degree"],mol:["mol"],rb:["molar volume"]},
  es:{law:["volumen molar","22.4 l","ley de avogadro","volumen del gas","condiciones normales"],
    ex:{lpg:["gas lp","butano","propano","gas de cocina"],balloon:["globo de helio","globo de fiesta"],fire:["extintor"],oxygen:["cilindro de oxígeno","hospital"]},
    param:{m:["masa"]},
    butane:["butano","gas lp","gas de cocina"],propane:["propano"],helium:["helio"],co2:["dióxido de carbono"],oxygen:["oxígeno"],methane:["metano","gas natural"],nitrogen:["nitrógeno"],hydrogen:["hidrógeno"],
    stp:["condiciones normales"],room:["temperatura ambiente"],deg:["grados"],mol:["mol"],rb:["volumen molar"]},
  hi:{law:["मोलर आयतन","गैस का आयतन","आवोगाद्रो नियम","22.4 लीटर"],
    ex:{lpg:["एलपीजी","ब्यूटेन","रसोई गैस"],balloon:["हीलियम का गुब्बारा","हीलियम"],fire:["अग्निशामक"],oxygen:["ऑक्सीजन सिलेंडर","अस्पताल"]},
    param:{m:["द्रव्यमान"]},
    butane:["ब्यूटेन","एलपीजी","रसोई गैस"],propane:["प्रोपेन"],helium:["हीलियम"],co2:["कार्बन डाइऑक्साइड"],oxygen:["ऑक्सीजन"],methane:["मीथेन"],nitrogen:["नाइट्रोजन"],hydrogen:["हाइड्रोजन"],
    stp:["मानक ताप"],room:["कमरे के ताप"],deg:["डिग्री"],mol:["मोल"],rb:["मोलर आयतन","मानक ताप","कमरे के ताप"]},
  te:{law:["మోలార్ ఘనపరిమాణం","వాయువు ఘనపరిమాణం","అవగాడ్రో నియమం","22.4 లీటర్"],
    ex:{lpg:["ఎల్‌పీజీ","ఎల్పీజీ","బ్యూటేన్","వంట గ్యాస్"],balloon:["హీలియం బెలూన్","హీలియం"],fire:["అగ్నిమాపక"],oxygen:["ఆక్సిజన్ సిలిండర్","ఆసుపత్రి"]},
    param:{m:["ద్రవ్యరాశి"]},
    butane:["బ్యూటేన్","ఎల్‌పీజీ","ఎల్పీజీ","వంట గ్యాస్"],propane:["ప్రొపేన్"],helium:["హీలియం"],co2:["కార్బన్ డయాక్సైడ్"],oxygen:["ఆక్సిజన్"],methane:["మీథేన్"],nitrogen:["నైట్రోజన్"],hydrogen:["హైడ్రోజన్"],
    stp:["ప్రమాణ ఉష్ణోగ్రత"],room:["గది ఉష్ణోగ్రత"],deg:["డిగ్రీ"],mol:["మోల్"],rb:["మోలార్ ఘనపరిమాణం","ప్రమాణ ఉష్ణోగ్రత","గది ఉష్ణోగ్రత"]},
  ta:{law:["மோலார் கனஅளவு","வாயுவின் கனஅளவு","அவகாட்ரோ விதி","22.4 லிட்டர்"],
    ex:{lpg:["எல்பிஜி","பியூட்டேன்","சமையல் எரிவாயு"],balloon:["ஹீலியம் பலூன்","ஹீலியம்"],fire:["தீயணைப்பான்"],oxygen:["ஆக்சிஜன் சிலிண்டர்","மருத்துவமனை"]},
    param:{m:["நிறை"]},
    butane:["பியூட்டேன்","எல்பிஜி","சமையல் எரிவாயு"],propane:["புரோப்பேன்"],helium:["ஹீலியம்"],co2:["கார்பன் டை ஆக்சைடு"],oxygen:["ஆக்சிஜன்"],methane:["மீத்தேன்"],nitrogen:["நைட்ரஜன்"],hydrogen:["ஹைட்ரஜன்"],
    stp:["திட்ட வெப்பநிலை"],room:["அறை வெப்பநிலை"],deg:["டிகிரி"],mol:["மோல்"],rb:["மோலார் கனஅளவு","திட்ட வெப்பநிலை","அறை வெப்பநிலை"]},
  kn:{law:["ಮೋಲಾರ್ ಗಾತ್ರ","ಅನಿಲದ ಗಾತ್ರ","ಅವೊಗಾಡ್ರೊ ನಿಯಮ","22.4 ಲೀಟರ್"],
    ex:{lpg:["ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಬ್ಯೂಟೇನ್","ಅಡುಗೆ ಅನಿಲ"],balloon:["ಹೀಲಿಯಂ ಬಲೂನ್","ಹೀಲಿಯಂ"],fire:["ಅಗ್ನಿಶಾಮಕ"],oxygen:["ಆಮ್ಲಜನಕ ಸಿಲಿಂಡರ್","ಆಸ್ಪತ್ರೆ"]},
    param:{m:["ರಾಶಿ"]},
    butane:["ಬ್ಯೂಟೇನ್","ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಅಡುಗೆ ಅನಿಲ"],propane:["ಪ್ರೊಪೇನ್"],helium:["ಹೀಲಿಯಂ"],co2:["ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"],oxygen:["ಆಮ್ಲಜನಕ","ಆಕ್ಸಿಜನ್"],methane:["ಮೀಥೇನ್"],nitrogen:["ಸಾರಜನಕ","ನೈಟ್ರೋಜನ್"],hydrogen:["ಜಲಜನಕ","ಹೈಡ್ರೋಜನ್"],
    stp:["ಪ್ರಮಾಣಿತ ತಾಪ"],room:["ಕೊಠಡಿ ತಾಪ"],deg:["ಡಿಗ್ರಿ"],mol:["ಮೋಲ್"],rb:["ಮೋಲಾರ್ ಗಾತ್ರ","ಪ್ರಮಾಣಿತ ತಾಪ","ಕೊಠಡಿ ತಾಪ"]}
}
});
})(window.TB);
