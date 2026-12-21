// Adsorption & Activated Charcoal — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='adsorption', tx=TB.tr(ID);
// Freundlich isotherm: x/m = k · C^(1/n)  (x/m in mg of adsorbate per g of adsorbent, C in mg/L at equilibrium)
const num=(v,d)=>isFinite(+v)?+v:d;
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:55, short:"x/m = k·C¹ᐟⁿ",
hint:["mass"],
route:[{re:'adsor|charcoal|activated carbon|silica gel|freundlich|isotherm|deodori|gas mask|desiccant|adsorc|carbón activado|gel de sílice|isoterma|desodorante|máscara de gas|desecante', kw:'ad', s:10}],   // beats water purification (filters) and air pollution (masks)
formula:'x/m = k · C^(1/n)',
params:{ m:{l:'p.m',u:'g',min:1,max:500,step:1}, C:{l:'p.C',u:'mg/L',min:0,max:100,step:0.01}, k:{l:'p.k',min:1,max:100,step:0.5}, i:{l:'p.i',min:0.1,max:1,step:0.05} },
examples:[
  {id:'filter',set:{m:200,C:2,k:20,i:0.5},A:1000},
  {id:'mask',set:{m:100,C:0.5,k:50,i:0.3},A:1000},
  {id:'silica',set:{m:5,C:14,k:67,i:0.5},A:700},
  {id:'fridge',set:{m:50,C:0.05,k:30,i:0.4},A:1000}
],
calc(p){ const m=Math.max(0,num(p.m,1)), C=Math.max(0,num(p.C,0)), k=Math.max(0,num(p.k,1)), i=clamp(num(p.i,0.5),0.05,1), q=k*Math.pow(C,i);
  return {m,C,k,i,q,x:q*m/1000,r2:Math.pow(2,i),n:1/i}; },
vals(p,r,ex){ return [[tx('v.q'),fmt(r.q)+' mg/g'],[tx('v.x'),fmt(r.x)+' g'],[tx('v.n'),fmt(r.n,2)],[tx('v.r2'),'× '+fmt(r.r2,2)],[tx('v.A'),fmt(r.m*(ex.A||1000))+' m²']]; },
simple(p,r,ex){ const out=[], N=t=>+String(t).replace(/,/g,''), med=ex.id==='filter'?'water':'air';
  const st={filter:`A school water filter has ${fmt(r.m)} g of black charcoal grains.`,mask:`A factory gas mask has ${fmt(r.m)} g of charcoal in its filter.`,
    silica:`A shoe box has a ${fmt(r.m)} g packet of silica gel to keep it dry.`,fridge:`A fridge has a box with ${fmt(r.m)} g of charcoal to catch smells.`}[ex.id]||`We have ${fmt(r.m)} g of adsorbent.`;
  out.push(`${st} The ${med} around it still has ${fmt(r.C)} mg/L of ${ex.id==='silica'?'water vapour':'the unwanted stuff'} (milligrams per litre: how much is left).`);
  out.push('<b>Adsorption</b>: molecules stick onto the <b>surface</b> of a solid, like dust on a wall (not soaking in, as in a sponge). Tiny holes give one gram a huge surface.');
  if(r.C<=0){ out.push('With nothing left in the '+med+', there is nothing to stick: the solid holds 0.'); out.push('Try it: raise the concentration slider and watch the dot climb the curve.'); return out; }
  out.push(`Each gram holds ${fmt(r.k)} × (${fmt(r.C)} to the power ${fmt(r.i,2)}) ${Math.abs(r.k*Math.pow(N(fmt(r.C)),r.i)-N(fmt(r.q)))<1e-9?'=':'≈'} <b>${fmt(r.q)} mg</b>. (${fmt(r.k)} and the power ${fmt(r.i,2)} depend on the substances.)`);
  out.push(`So all ${fmt(r.m)} g hold ${fmt(r.m)} × ${fmt(r.q)} ÷ 1000 ${Math.abs(r.m*N(fmt(r.q))/1000-N(fmt(r.x)))<1e-9?'=':'≈'} <b>${fmt(r.x)} g</b> in total.`);
  out.push(r.i>=0.999?'With the power at 1, doubling what is left doubles what sticks: a straight line.':`Doubling what is left does <b>not</b> double what sticks: it grows only ${fmt(r.r2,2)} times, because the free spots fill up.`);
  if(ex.id==='silica') out.push('Silica gel packets say "do not eat": they are not food.');
  if(ex.id==='mask') out.push('Safety: trained staff choose and replace gas mask filters.');
  out.push('Try it: raise the concentration slider and watch the dot climb the bending curve.');
  return out; },
talk(p,r,ex){ return [tx('t1',{k:fmt(r.k),c:fmt(r.C),i:fmt(r.i,2),q:fmt(r.q),m:fmt(r.m),x:fmt(r.x)}),tx('t2',{r:fmt(r.r2,2)}),tx('t3'),tx('t4.'+ex.id,{a:fmt(r.m*(ex.A||1000))})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,330,370,14); c.fill(); rr(c,644,16,300,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const grains=(x,y,w,h,col)=>{ c.fillStyle=col; for(let k=0;k<40;k++){ c.beginPath(); c.arc(x+((k*37)%w),y+((k*23)%h),5+(k%3),0,7); c.fill(); } };
  // the everyday setting
  if(ex.id==='filter'){ c.fillStyle='rgba(129,212,250,0.5)'; rr(c,80,60,140,90,10); c.fill(); c.fillStyle='#455a64'; rr(c,90,160,120,90,8); c.fill(); grains(96,166,108,78,'#212121');
    c.fillStyle='rgba(129,212,250,0.7)'; rr(c,80,262,140,60,10); c.fill(); for(let k=0;k<4;k++){ const y=150+((t*50+k*28)%110); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(130+k*14,y,4,0,7); c.fill(); }
    label(c,tx('c.filter'),151,350,THEME.ink,15); }
  else if(ex.id==='mask'){ c.fillStyle='#ffcc80'; c.beginPath(); c.arc(151,150,70,0,7); c.fill(); c.fillStyle='#546e7a'; rr(c,96,160,110,70,24); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.arc(110,230,26,0,7); c.fill(); c.beginPath(); c.arc(192,230,26,0,7); c.fill();
    grains(96,218,30,22,'#000'); grains(178,218,30,22,'#000'); for(let k=0;k<5;k++){ const s=(t*0.5+k/5)%1; c.fillStyle='rgba(156,204,101,'+(1-s)+')'; c.beginPath(); c.arc(60+s*40,290-s*50,5,0,7); c.fill(); }
    label(c,tx('c.mask'),151,350,THEME.ink,15); }
  else if(ex.id==='silica'){ c.fillStyle='#8d6e63'; rr(c,40,150,220,150,8); c.fill(); c.fillStyle='#6d4c41'; c.fillRect(40,150,220,24); c.fillStyle='#fafafa'; rr(c,110,200,80,60,6); c.fill();
    for(let k=0;k<12;k++){ c.fillStyle='rgba(144,202,249,'+(0.5+0.5*g)+')'; c.beginPath(); c.arc(124+(k%4)*17,214+Math.floor(k/4)*16,6,0,7); c.fill(); }
    for(let k=0;k<5;k++){ const s=(t*0.4+k/5)%1; c.fillStyle='rgba(79,195,247,'+(1-s)+')'; c.beginPath(); c.arc(60+k*40,120+s*70,4,0,7); c.fill(); } label(c,tx('c.silica'),151,350,THEME.ink,15); }
  else { c.fillStyle='#eceff1'; rr(c,70,50,160,280,14); c.fill(); c.strokeStyle='#b0bec5'; c.lineWidth=3; c.strokeRect(84,64,132,250); c.beginPath(); c.moveTo(84,170); c.lineTo(216,170); c.stroke();
    c.fillStyle='#37474f'; rr(c,120,120,60,36,8); c.fill(); grains(126,126,48,24,'#000'); c.fillStyle='#ef9a9a'; c.beginPath(); c.arc(120,240,22,0,7); c.fill(); c.fillStyle='#fff59d'; c.fillRect(160,228,44,26);
    for(let k=0;k<4;k++){ const s=(t*0.5+k/4)%1; c.fillStyle='rgba(174,213,129,'+(1-s)+')'; c.beginPath(); c.arc(120+s*30,220-s*70,4,0,7); c.fill(); } label(c,tx('c.fridge'),151,350,THEME.ink,15); }
  // the surface up close: molecules stick to sites on the pore walls
  label(c,tx('c.close'),465,36,THEME.ink,15);
  c.fillStyle='#37474f'; c.beginPath(); c.moveTo(316,300); for(let k=0;k<=12;k++) c.lineTo(316+k*25,270+(k%2?-14:10)); c.lineTo(616,380); c.lineTo(316,380); c.closePath(); c.fill();
  const stuck=Math.round(clamp(r.q/3,r.q>0?3:0,26)*g), free=Math.round(clamp(3*Math.log10(r.C*100+1),0,14)), mol=r.C>0||stuck?'#9ccc65':THEME.muted;
  for(let k=0;k<stuck;k++){ const s=k%13, row=Math.floor(k/13), x=316+s*25, y=270+(s%2?-14:10)-12-row*14; c.fillStyle=mol; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
  for(let k=0;k<free;k++){ const x=330+((k*67+t*30*(k%2?1:-1))%270+270)%270, y=80+((k*41+t*20)%150); c.fillStyle=mol; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
  label(c,tx('c.surface'),465,350,THEME.muted,13); label(c,tx('c.free'),465,64,THEME.ink,13);
  // the isotherm: x/m against C
  label(c,tx('c.iso'),794,36,THEME.ink,15);
  const X0=690, Y0=330, PW=230, PH=240, Cmax=Math.max(1,r.C*1.6), qmax=Math.max(1,r.k*Math.pow(Cmax,r.i))*1.1, X=v=>X0+PW*v/Cmax, Y=v=>Y0-PH*v/qmax;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y0-PH-6); c.lineTo(X0,Y0); c.lineTo(X0+PW+6,Y0); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let s=0;s<=40*g;s++){ const v=Cmax*s/40; c.lineTo(X(v),Y(r.k*Math.pow(v,r.i))); } c.stroke();
  const px=X(r.C), py=Y(r.q); c.strokeStyle=THEME.gold; c.setLineDash([5,5]); c.beginPath(); c.moveTo(px,Y0); c.lineTo(px,py); c.lineTo(X0,py); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,7+2*Math.sin(t*4),0,7); c.fill();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='left'; c.fillText('x/m (mg/g)',X0+6,Y0-PH-6,120); c.textAlign='right'; c.fillText('C (mg/L)',X0+PW,Y0+18,120); c.textAlign='center';
  label(c,fmt(r.q)+' mg/g',X0+60,Math.max(70,py-22),THEME.gold,14);
  // cards
  const cards=[[tx('v.q'),fmt(r.q)+' mg/g'],[tx('v.x'),fmt(r.x)+' g'],[tx('v.A'),fmt(r.m*(ex.A||1000))+' m²'],['1/n',fmt(r.i,2)]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(r.m),c:fmt(r.C),k:fmt(r.k),i:fmt(r.i,2)}),
    steps:[`x/m = ${fmt(r.k)} × ${fmt(r.C)}^${fmt(r.i,2)} = ${fmt(r.q)} mg/g`,`x = ${fmt(r.q)} × ${fmt(r.m)} = ${fmt(r.q*r.m)} mg = ${fmt(r.x)} g`],ans:`x/m = ${fmt(r.q)} mg/g · x = ${fmt(r.x)} g`};
  const C2=pick([4,9,16,25,36]), k2=pick([10,20,30]), q2v=k2*Math.sqrt(C2);
  const q2={q:tx('q2',{k:k2,c:C2}),steps:[`x/m = ${k2} × ${C2}^0.5 = ${k2} × √${C2}`,`= ${k2} × ${Math.sqrt(C2)} = ${q2v} mg/g`],ans:q2v+' mg/g'};
  const P=pick([[0.5,4,2],[0.5,9,3],[0.5,16,4],[0.5,25,5]]);
  const q3={q:tx('q3',{i:P[0],f:P[1]}),steps:[tx('s3a'),`${P[1]}^${P[0]} = ${P[2]}`],ans:'× '+P[2]};
  const m4=pick([2,5,10,50]), a4=m4*1000;
  const q4={q:tx('q4',{m:m4}),steps:[`${m4} g × 1000 m²/g = ${fmt(a4)} m²`,tx('s4b',{a:fmt(a4),n:fmt(a4/100)})],ans:fmt(a4)+' m²'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=x.raw, used=[];
  const grab=(re,f)=>{ const m=raw.match(re); if(m){ f(+m[1]); used.push([m.index,m.index+m[0].length]); } };
  grab(/1\s*\/\s*n\s*=\s*(\d*\.?\d+)/i,v=>setP('i',v));
  if(!used.length) grab(/(?:^|[^/\w])n\s*=\s*(\d*\.?\d+)/,v=>{ if(v>0) setP('i',1/v,'1/n = '+fmt(1/v,2)); });
  grab(/\bk\s*=\s*(\d*\.?\d+)/i,v=>setP('k',v));
  nums.forEach(n=>{ if(used.some(([a,b])=>n.at>=a&&n.at<b)){ n.kind='used'; return; } const a=after(x,n);
    if(n.kind==='mass') setP('m',n.v*n.f*1000);
    else if(!n.kind&&/^mg/.test(a)){ setP('C',n.v); n.kind='used'; }
    else if(!n.kind&&(x.KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","charcoal water filter: 200 g of activated charcoal, 2 mg/L left in the water, k = 20, 1/n = 0.5","filter",{"m":200,"C":2,"k":20,"i":0.5}],
  ["en","gas mask with 100 g of activated carbon, 0.5 mg/L of gas, k = 50, 1/n = 0.3","mask",{"m":100,"C":0.5,"k":50,"i":0.3}],
  ["en","silica gel packet 5 g in a shoe box, water vapour 14 mg/L, k = 67, n = 2","silica",{"m":5,"C":14,"k":67,"i":0.5}],
  ["en","fridge deodoriser: 50 g charcoal, smell 0.05 mg/L","fridge",{"m":50,"C":0.05,"k":30,"i":0.4}],
  ["es","filtro de agua con 200 g de carbón activado, 2 mg/L, k = 20, 1/n = 0.5","filter",{"m":200,"C":2,"k":20,"i":0.5}],
  ["es","sobre de gel de sílice de 5 g en una caja de zapatos, vapor de agua 14 mg/L","silica",{"m":5,"C":14,"k":67,"i":0.5}],
  ["hi","सक्रियित चारकोल जल फ़िल्टर: 200 ग्राम चारकोल, 2 mg/L, k = 20, 1/n = 0.5","filter",{"m":200,"C":2,"k":20,"i":0.5}],
  ["hi","जूते के डिब्बे में सिलिका जेल का पैकेट 5 ग्राम, जलवाष्प 14 mg/L","silica",{"m":5,"C":14,"k":67,"i":0.5}],
  ["te","గ్యాస్ మాస్క్‌లో 100 గ్రాముల ఉత్తేజిత బొగ్గు, వాయువు 0.5 mg/L","mask",{"m":100,"C":0.5,"k":50,"i":0.3}],
  ["te","ఫ్రిజ్ దుర్వాసన తొలగింపు: 50 గ్రాముల బొగ్గు, వాసన 0.05 mg/L","fridge",{"m":50,"C":0.05,"k":30,"i":0.4}],
  ["ta","கிளர்வுற்ற கரி நீர் வடிகட்டி: 200 கிராம் கரி, 2 mg/L","filter",{"m":200,"C":2,"k":20,"i":0.5}],
  ["ta","குளிர்சாதனப் பெட்டி நாற்றம் நீக்கி: 50 கிராம் கரி, நாற்றம் 0.05 mg/L","fridge",{"m":50,"C":0.05,"k":30,"i":0.4}],
  ["kn","ಗ್ಯಾಸ್ ಮಾಸ್ಕ್‌ನಲ್ಲಿ 100 ಗ್ರಾಂ ಸಕ್ರಿಯ ಇದ್ದಿಲು, ಅನಿಲ 0.5 mg/L","mask",{"m":100,"C":0.5,"k":50,"i":0.3}],
  ["kn","ಶೂ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಸಿಲಿಕಾ ಜೆಲ್ ಪೊಟ್ಟಣ 5 ಗ್ರಾಂ, ನೀರಿನ ಆವಿ 14 mg/L","silica",{"m":5,"C":14,"k":67,"i":0.5}]
],
i18n:{
 en:{
  "name":"Adsorption & Activated Charcoal",
  "fsub":"Freundlich isotherm: x/m = mass held per gram of adsorbent, C = concentration left at equilibrium; k and 1/n depend on the pair of substances",
  "idea":"In adsorption, molecules of a gas or a dissolved substance stick to the surface of a solid; they do not soak through it as in absorption. Activated charcoal and silica gel are full of tiny pores, so one gram has hundreds of square metres of surface. More molecules stick when the concentration is higher, but the rise slows as the surface fills up.",
  "p.m":"mass of adsorbent","p.C":"concentration left C","p.k":"constant k","p.i":"exponent 1/n",
  "ex.filter":"🚰 Charcoal water filter at school","ex.mask":"😷 Gas mask filter at a factory","ex.silica":"📦 Silica gel packet in a shoe box","ex.fridge":"🧊 Fridge deodoriser at home",
  "v.q":"held per gram x/m","v.x":"total held x","v.n":"n","v.r2":"if C doubles, x/m","v.A":"surface area (about)",
  "t1":"x/m = {k} × {c}^{i} = {q} mg/g: each gram holds {q} mg, so {m} g of adsorbent holds {x} g.",
  "t2":"The curve bends over: when C doubles, x/m grows only {r} times, because fewer free sites are left on the surface.",
  "t3":"Ask: adsorption or absorption? (Adsorption: molecules stick only on the surface, like dust on a wall. Absorption: they spread through the whole material, like water in a sponge.)",
  "t4.filter":"The black granules in a water filter are activated charcoal. They hold chlorine, smells and some dissolved chemicals on their pores, but do not kill germs: the filter needs changing when the surface is full.",
  "t4.mask":"A gas mask cartridge holds activated carbon that traps harmful gas molecules on its surface. The right cartridge is chosen by trained safety staff, and it must be replaced once it is used up.",
  "t4.silica":"Silica gel adsorbs water vapour on its surface and keeps shoes and medicines dry. The beads stay dry to touch; the packets say do not eat because they are not food.",
  "t4.fridge":"A charcoal deodoriser in a fridge adsorbs smelly molecules from food. {a} m² of surface (about the size of several football fields) fits in a small box.",
  "c.filter":"charcoal filter","c.mask":"gas mask","c.silica":"silica gel packet","c.fridge":"fridge deodoriser",
  "c.close":"the surface up close","c.surface":"pore wall","c.free":"free molecules","c.iso":"isotherm",
  "q1":"On the board: {m} g of adsorbent, C = {c} mg/L, k = {k}, 1/n = {i}. Find x/m and the total mass adsorbed.",
  "q2":"For a dye on charcoal, k = {k} and 1/n = 0.5. Find x/m when C = {c} mg/L.",
  "q3":"For an isotherm with 1/n = {i}, the concentration is multiplied by {f}. By what factor does x/m change?",
  "s3a":"x/m ∝ C^(1/n), so the factor is (new C ÷ old C)^(1/n)",
  "q4":"Activated charcoal has about 1000 m² of surface per gram. What surface does {m} g have, and how many 100 m² classrooms is that?",
  "s4b":"{a} m² ÷ 100 m² = {n} classrooms"
 },
 es:{
  "name":"Adsorción y carbón activado",
  "fsub":"isoterma de Freundlich: x/m = masa retenida por gramo de adsorbente, C = concentración que queda en equilibrio; k y 1/n dependen de las sustancias",
  "idea":"En la adsorción, las moléculas de un gas o de una sustancia disuelta se pegan a la superficie de un sólido; no lo atraviesan como en la absorción. El carbón activado y el gel de sílice están llenos de poros diminutos: un gramo tiene cientos de metros cuadrados de superficie. Se pegan más moléculas cuando la concentración es mayor, pero la subida se frena al llenarse la superficie.",
  "p.m":"masa de adsorbente","p.C":"concentración que queda C","p.k":"constante k","p.i":"exponente 1/n",
  "ex.filter":"🚰 Filtro de carbón en el agua de la escuela","ex.mask":"😷 Filtro de máscara de gas en una fábrica","ex.silica":"📦 Sobre de gel de sílice en una caja de zapatos","ex.fridge":"🧊 Desodorante de nevera en casa",
  "v.q":"retenido por gramo x/m","v.x":"total retenido x","v.n":"n","v.r2":"si C se duplica, x/m","v.A":"superficie (aprox.)",
  "t1":"x/m = {k} × {c}^{i} = {q} mg/g: cada gramo retiene {q} mg, así que {m} g de adsorbente retienen {x} g.",
  "t2":"La curva se dobla: si C se duplica, x/m crece solo {r} veces, porque quedan menos sitios libres en la superficie.",
  "t3":"Pregunta: ¿adsorción o absorción? (Adsorción: las moléculas se pegan solo a la superficie, como el polvo en una pared. Absorción: se reparten por todo el material, como el agua en una esponja.)",
  "t4.filter":"Los gránulos negros de un filtro de agua son carbón activado. Retienen cloro, olores y algunas sustancias disueltas en sus poros, pero no matan microbios: el filtro se cambia cuando la superficie se llena.",
  "t4.mask":"El cartucho de una máscara de gas lleva carbón activado que atrapa moléculas de gases dañinos en su superficie. El cartucho adecuado lo elige personal de seguridad formado y se cambia cuando se agota.",
  "t4.silica":"El gel de sílice adsorbe vapor de agua en su superficie y mantiene secos zapatos y medicinas. Las bolitas parecen secas; los sobres dicen no comer porque no son alimento.",
  "t4.fridge":"Un desodorante de carbón en la nevera adsorbe moléculas olorosas de la comida. {a} m² de superficie (como varios campos de fútbol) caben en una cajita.",
  "c.filter":"filtro de carbón","c.mask":"máscara de gas","c.silica":"sobre de gel de sílice","c.fridge":"desodorante de nevera",
  "c.close":"la superficie de cerca","c.surface":"pared del poro","c.free":"moléculas libres","c.iso":"isoterma",
  "q1":"En la pizarra: {m} g de adsorbente, C = {c} mg/L, k = {k}, 1/n = {i}. Halla x/m y la masa total adsorbida.",
  "q2":"Para un colorante sobre carbón, k = {k} y 1/n = 0.5. Halla x/m cuando C = {c} mg/L.",
  "q3":"En una isoterma con 1/n = {i}, la concentración se multiplica por {f}. ¿Por qué factor cambia x/m?",
  "s3a":"x/m ∝ C^(1/n): el factor es (C nueva ÷ C antigua)^(1/n)",
  "q4":"El carbón activado tiene unos 1000 m² de superficie por gramo. ¿Qué superficie tienen {m} g y cuántas aulas de 100 m² son?",
  "s4b":"{a} m² ÷ 100 m² = {n} aulas"
 },
 hi:{
  "name":"अधिशोषण और सक्रियित चारकोल",
  "fsub":"फ्रॉयण्डलिक समतापी: x/m = अधिशोषक के प्रति ग्राम पर रुका द्रव्यमान, C = साम्य पर बची सांद्रता; k और 1/n पदार्थों पर निर्भर हैं",
  "idea":"अधिशोषण में गैस या घुले पदार्थ के अणु किसी ठोस की सतह पर चिपक जाते हैं; वे अवशोषण की तरह उसके अंदर नहीं समाते। सक्रियित चारकोल और सिलिका जेल में बहुत छोटे-छोटे छिद्र होते हैं, इसलिए एक ग्राम में सैकड़ों वर्ग मीटर सतह होती है। सांद्रता बढ़ने पर अधिक अणु चिपकते हैं, पर सतह भरने के साथ बढ़त धीमी हो जाती है।",
  "p.m":"अधिशोषक का द्रव्यमान","p.C":"बची सांद्रता C","p.k":"स्थिरांक k","p.i":"घातांक 1/n",
  "ex.filter":"🚰 विद्यालय का चारकोल जल फ़िल्टर","ex.mask":"😷 कारखाने में गैस मास्क फ़िल्टर","ex.silica":"📦 जूते के डिब्बे में सिलिका जेल","ex.fridge":"🧊 घर के फ्रिज में दुर्गंध-नाशक",
  "v.q":"प्रति ग्राम रुका x/m","v.x":"कुल रुका x","v.n":"n","v.r2":"C दोगुना हो तो x/m","v.A":"सतह का क्षेत्रफल (लगभग)",
  "t1":"x/m = {k} × {c}^{i} = {q} mg/g: हर ग्राम {q} mg रोकता है, इसलिए {m} g अधिशोषक {x} g रोकता है।",
  "t2":"वक्र झुक जाता है: C दोगुना होने पर x/m केवल {r} गुना बढ़ता है, क्योंकि सतह पर खाली स्थान कम बचते हैं।",
  "t3":"पूछिए: अधिशोषण या अवशोषण? (अधिशोषण: अणु केवल सतह पर चिपकते हैं, जैसे दीवार पर धूल। अवशोषण: वे पूरे पदार्थ में फैल जाते हैं, जैसे स्पंज में पानी।)",
  "t4.filter":"जल फ़िल्टर के काले दाने सक्रियित चारकोल हैं। ये क्लोरीन, गंध और कुछ घुले रसायन अपने छिद्रों पर रोकते हैं, पर कीटाणु नहीं मारते: सतह भर जाने पर फ़िल्टर बदलना पड़ता है।",
  "t4.mask":"गैस मास्क के कारतूस में सक्रियित कार्बन होता है जो हानिकारक गैस के अणुओं को अपनी सतह पर पकड़ता है। सही कारतूस प्रशिक्षित सुरक्षा कर्मी चुनते हैं, और भर जाने पर उसे बदलना होता है।",
  "t4.silica":"सिलिका जेल अपनी सतह पर जलवाष्प अधिशोषित करता है और जूते व दवाइयाँ सूखी रखता है। दाने छूने में सूखे लगते हैं; पैकेट पर लिखा होता है कि खाएँ नहीं, क्योंकि यह भोजन नहीं है।",
  "t4.fridge":"फ्रिज का चारकोल दुर्गंध-नाशक भोजन की गंध वाले अणु अधिशोषित करता है। {a} m² सतह (कई फ़ुटबॉल मैदानों जितनी) एक छोटे डिब्बे में समा जाती है।",
  "c.filter":"चारकोल फ़िल्टर","c.mask":"गैस मास्क","c.silica":"सिलिका जेल पैकेट","c.fridge":"फ्रिज दुर्गंध-नाशक",
  "c.close":"सतह पास से","c.surface":"छिद्र की दीवार","c.free":"मुक्त अणु","c.iso":"समतापी वक्र",
  "q1":"बोर्ड पर: {m} g अधिशोषक, C = {c} mg/L, k = {k}, 1/n = {i}। x/m और कुल अधिशोषित द्रव्यमान ज्ञात कीजिए।",
  "q2":"चारकोल पर एक रंजक के लिए k = {k} और 1/n = 0.5 है। C = {c} mg/L पर x/m ज्ञात कीजिए।",
  "q3":"1/n = {i} वाले समतापी में सांद्रता {f} गुना की जाती है। x/m कितने गुना बदलेगा?",
  "s3a":"x/m ∝ C^(1/n), इसलिए गुणक = (नई C ÷ पुरानी C)^(1/n)",
  "q4":"सक्रियित चारकोल में प्रति ग्राम लगभग 1000 m² सतह होती है। {m} g में कितनी सतह है, और यह 100 m² की कितनी कक्षाओं के बराबर है?",
  "s4b":"{a} m² ÷ 100 m² = {n} कक्षाएँ"
 },
 te:{
  "name":"అధిశోషణం, ఉత్తేజిత బొగ్గు",
  "fsub":"ఫ్రాయిండ్లిచ్ సమోష్ణ వక్రం: x/m = అధిశోషకం ప్రతి గ్రాముకు పట్టుకున్న ద్రవ్యరాశి, C = సమతాస్థితిలో మిగిలిన గాఢత; k, 1/n పదార్థాలపై ఆధారపడతాయి",
  "idea":"అధిశోషణంలో వాయువు లేదా కరిగిన పదార్థపు అణువులు ఘన పదార్థ ఉపరితలానికి అంటుకుంటాయి; శోషణంలో లాగా లోపలికి ఇంకవు. ఉత్తేజిత బొగ్గు, సిలికా జెల్‌లో అతి చిన్న రంధ్రాలు ఎన్నో ఉంటాయి, కాబట్టి ఒక గ్రాములో వందల చదరపు మీటర్ల ఉపరితలం ఉంటుంది. గాఢత పెరిగితే ఎక్కువ అణువులు అంటుకుంటాయి, కానీ ఉపరితలం నిండేకొద్దీ పెరుగుదల మందగిస్తుంది.",
  "p.m":"అధిశోషకం ద్రవ్యరాశి","p.C":"మిగిలిన గాఢత C","p.k":"స్థిరాంకం k","p.i":"ఘాతం 1/n",
  "ex.filter":"🚰 పాఠశాలలో బొగ్గు నీటి ఫిల్టర్","ex.mask":"😷 కర్మాగారంలో గ్యాస్ మాస్క్ ఫిల్టర్","ex.silica":"📦 చెప్పుల పెట్టెలో సిలికా జెల్ పొట్లం","ex.fridge":"🧊 ఇంటి ఫ్రిజ్‌లో దుర్వాసన తొలగింపు",
  "v.q":"గ్రాముకు పట్టుకున్నది x/m","v.x":"మొత్తం పట్టుకున్నది x","v.n":"n","v.r2":"C రెట్టింపైతే x/m","v.A":"ఉపరితల వైశాల్యం (సుమారు)",
  "t1":"x/m = {k} × {c}^{i} = {q} mg/g: ప్రతి గ్రాము {q} mg పట్టుకుంటుంది, కాబట్టి {m} g అధిశోషకం {x} g పట్టుకుంటుంది.",
  "t2":"వక్రం వంగుతుంది: C రెట్టింపైతే x/m కేవలం {r} రెట్లు పెరుగుతుంది, ఎందుకంటే ఉపరితలంపై ఖాళీ స్థానాలు తగ్గుతాయి.",
  "t3":"అడగండి: అధిశోషణమా, శోషణమా? (అధిశోషణం: అణువులు ఉపరితలానికి మాత్రమే అంటుకుంటాయి, గోడపై దుమ్ములా. శోషణం: పదార్థమంతా వ్యాపిస్తాయి, స్పాంజిలో నీటిలా.)",
  "t4.filter":"నీటి ఫిల్టర్‌లోని నల్లని రేణువులు ఉత్తేజిత బొగ్గు. అవి క్లోరిన్, వాసనలు, కొన్ని కరిగిన రసాయనాలను రంధ్రాలపై పట్టుకుంటాయి, కానీ సూక్ష్మజీవులను చంపవు: ఉపరితలం నిండితే ఫిల్టర్ మార్చాలి.",
  "t4.mask":"గ్యాస్ మాస్క్ కార్ట్రిడ్జ్‌లో ఉత్తేజిత కార్బన్ ఉంటుంది, అది హానికర వాయు అణువులను ఉపరితలంపై పట్టుకుంటుంది. సరైన కార్ట్రిడ్జ్‌ను శిక్షణ పొందిన భద్రతా సిబ్బంది ఎంచుకుంటారు, నిండాక మార్చాలి.",
  "t4.silica":"సిలికా జెల్ ఉపరితలంపై నీటి ఆవిరిని అధిశోషిస్తుంది, చెప్పులు, మందులను పొడిగా ఉంచుతుంది. పూసలు పొడిగా అనిపిస్తాయి; ఇది ఆహారం కాదు కాబట్టి పొట్లాలపై తినవద్దు అని ఉంటుంది.",
  "t4.fridge":"ఫ్రిజ్‌లోని బొగ్గు దుర్వాసన తొలగింపు ఆహారపు వాసన అణువులను అధిశోషిస్తుంది. {a} m² ఉపరితలం (ఎన్నో ఫుట్‌బాల్ మైదానాలంత) ఒక చిన్న పెట్టెలో పడుతుంది.",
  "c.filter":"బొగ్గు ఫిల్టర్","c.mask":"గ్యాస్ మాస్క్","c.silica":"సిలికా జెల్ పొట్లం","c.fridge":"ఫ్రిజ్ వాసన తొలగింపు",
  "c.close":"ఉపరితలం దగ్గరగా","c.surface":"రంధ్రపు గోడ","c.free":"స్వేచ్ఛా అణువులు","c.iso":"సమోష్ణ వక్రం",
  "q1":"బోర్డుపై: {m} g అధిశోషకం, C = {c} mg/L, k = {k}, 1/n = {i}. x/m, మొత్తం అధిశోషిత ద్రవ్యరాశి కనుగొనండి.",
  "q2":"బొగ్గుపై ఒక రంజకానికి k = {k}, 1/n = 0.5. C = {c} mg/L వద్ద x/m కనుగొనండి.",
  "q3":"1/n = {i} ఉన్న సమోష్ణ వక్రంలో గాఢతను {f} రెట్లు చేశారు. x/m ఎన్ని రెట్లు మారుతుంది?",
  "s3a":"x/m ∝ C^(1/n), కాబట్టి గుణకం = (కొత్త C ÷ పాత C)^(1/n)",
  "q4":"ఉత్తేజిత బొగ్గులో గ్రాముకు సుమారు 1000 m² ఉపరితలం ఉంటుంది. {m} g లో ఎంత ఉపరితలం, అది 100 m² తరగతి గదులు ఎన్ని?",
  "s4b":"{a} m² ÷ 100 m² = {n} తరగతి గదులు"
 },
 ta:{
  "name":"பரப்புக் கவர்ச்சியும் கிளர்வுற்ற கரியும்",
  "fsub":"ஃபிராய்ண்ட்லிச் சமவெப்ப வரைபடம்: x/m = பரப்புக் கவர்பொருளின் ஒரு கிராம் பிடித்த நிறை, C = சமநிலையில் மீதமுள்ள செறிவு; k, 1/n பொருள்களைப் பொறுத்தவை",
  "idea":"பரப்புக் கவர்ச்சியில் வாயு அல்லது கரைந்த பொருளின் மூலக்கூறுகள் திடப்பொருளின் பரப்பில் ஒட்டிக்கொள்கின்றன; உட்கவர்தலைப் போல உள்ளே ஊடுருவுவதில்லை. கிளர்வுற்ற கரியிலும் சிலிகா ஜெல்லிலும் மிகச் சிறிய துளைகள் நிறைய உள்ளன, எனவே ஒரு கிராமில் நூற்றுக்கணக்கான சதுர மீட்டர் பரப்பு உள்ளது. செறிவு அதிகரித்தால் அதிக மூலக்கூறுகள் ஒட்டும், ஆனால் பரப்பு நிரம்ப நிரம்ப உயர்வு குறைகிறது.",
  "p.m":"கவர்பொருளின் நிறை","p.C":"மீதமுள்ள செறிவு C","p.k":"மாறிலி k","p.i":"அடுக்கு 1/n",
  "ex.filter":"🚰 பள்ளியில் கரி நீர் வடிகட்டி","ex.mask":"😷 தொழிற்சாலையில் வாயு முகமூடி வடிகட்டி","ex.silica":"📦 காலணிப் பெட்டியில் சிலிகா ஜெல் பொட்டலம்","ex.fridge":"🧊 வீட்டுக் குளிர்பெட்டியில் நாற்றம் நீக்கி",
  "v.q":"கிராமுக்குப் பிடித்தது x/m","v.x":"மொத்தம் பிடித்தது x","v.n":"n","v.r2":"C இரு மடங்கானால் x/m","v.A":"பரப்பளவு (சுமார்)",
  "t1":"x/m = {k} × {c}^{i} = {q} mg/g: ஒவ்வொரு கிராமும் {q} mg பிடிக்கிறது, எனவே {m} g கவர்பொருள் {x} g பிடிக்கிறது.",
  "t2":"வரைபடம் வளைகிறது: C இரு மடங்கானால் x/m {r} மடங்கு மட்டுமே உயர்கிறது, ஏனெனில் பரப்பில் காலி இடங்கள் குறைகின்றன.",
  "t3":"கேளுங்கள்: பரப்புக் கவர்ச்சியா, உட்கவர்தலா? (பரப்புக் கவர்ச்சி: மூலக்கூறுகள் பரப்பில் மட்டும் ஒட்டும், சுவரில் தூசி போல. உட்கவர்தல்: பொருள் முழுவதும் பரவும், கடற்பஞ்சில் நீர் போல.)",
  "t4.filter":"நீர் வடிகட்டியில் உள்ள கருப்புத் துகள்கள் கிளர்வுற்ற கரி. அவை குளோரின், நாற்றம், சில கரைந்த வேதிப்பொருள்களைத் துளைகளில் பிடிக்கின்றன, ஆனால் கிருமிகளைக் கொல்வதில்லை: பரப்பு நிரம்பியதும் வடிகட்டியை மாற்ற வேண்டும்.",
  "t4.mask":"வாயு முகமூடிக் குப்பியில் உள்ள கிளர்வுற்ற கார்பன் தீங்கான வாயு மூலக்கூறுகளைப் பரப்பில் பிடிக்கிறது. சரியான குப்பியைப் பயிற்சி பெற்ற பாதுகாப்புப் பணியாளர்கள் தேர்ந்தெடுப்பர்; தீர்ந்ததும் மாற்ற வேண்டும்.",
  "t4.silica":"சிலிகா ஜெல் பரப்பில் நீராவியைக் கவர்ந்து காலணிகளையும் மருந்துகளையும் உலர்வாக வைக்கிறது. மணிகள் தொட்டால் உலர்ந்திருக்கும்; இது உணவல்ல, எனவே பொட்டலத்தில் உண்ணக்கூடாது என்று இருக்கும்.",
  "t4.fridge":"குளிர்பெட்டியில் உள்ள கரி நாற்றம் நீக்கி உணவின் நாற்ற மூலக்கூறுகளைக் கவர்கிறது. {a} m² பரப்பு (பல கால்பந்து மைதான அளவு) ஒரு சிறிய பெட்டியில் அடங்குகிறது.",
  "c.filter":"கரி வடிகட்டி","c.mask":"வாயு முகமூடி","c.silica":"சிலிகா ஜெல் பொட்டலம்","c.fridge":"நாற்றம் நீக்கி",
  "c.close":"பரப்பு அருகில்","c.surface":"துளைச் சுவர்","c.free":"கட்டற்ற மூலக்கூறுகள்","c.iso":"சமவெப்ப வரைபடம்",
  "q1":"பலகையில்: {m} g கவர்பொருள், C = {c} mg/L, k = {k}, 1/n = {i}. x/m மற்றும் மொத்தக் கவரப்பட்ட நிறையைக் காண்க.",
  "q2":"கரியின் மீது ஒரு சாயத்திற்கு k = {k}, 1/n = 0.5. C = {c} mg/L இல் x/m காண்க.",
  "q3":"1/n = {i} உள்ள சமவெப்ப வரைபடத்தில் செறிவு {f} மடங்காக்கப்படுகிறது. x/m எத்தனை மடங்கு மாறும்?",
  "s3a":"x/m ∝ C^(1/n), எனவே மடங்கு = (புதிய C ÷ பழைய C)^(1/n)",
  "q4":"கிளர்வுற்ற கரியில் ஒரு கிராமுக்குச் சுமார் 1000 m² பரப்பு உள்ளது. {m} g இல் எவ்வளவு பரப்பு, அது 100 m² வகுப்பறைகள் எத்தனை?",
  "s4b":"{a} m² ÷ 100 m² = {n} வகுப்பறைகள்"
 },
 kn:{
  "name":"ಅಧಿಶೋಷಣೆ ಮತ್ತು ಸಕ್ರಿಯ ಇದ್ದಿಲು",
  "fsub":"ಫ್ರಾಯ್ಂಡ್ಲಿಕ್ ಸಮತಾಪ ರೇಖೆ: x/m = ಅಧಿಶೋಷಕದ ಪ್ರತಿ ಗ್ರಾಂ ಹಿಡಿದ ರಾಶಿ, C = ಸಮತೋಲನದಲ್ಲಿ ಉಳಿದ ಸಾರತೆ; k ಮತ್ತು 1/n ವಸ್ತುಗಳನ್ನು ಅವಲಂಬಿಸಿವೆ",
  "idea":"ಅಧಿಶೋಷಣೆಯಲ್ಲಿ ಅನಿಲ ಅಥವಾ ಕರಗಿದ ವಸ್ತುವಿನ ಅಣುಗಳು ಘನದ ಮೇಲ್ಮೈಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ; ಹೀರಿಕೆಯಂತೆ ಒಳಗೆ ಇಳಿಯುವುದಿಲ್ಲ. ಸಕ್ರಿಯ ಇದ್ದಿಲು ಮತ್ತು ಸಿಲಿಕಾ ಜೆಲ್‌ನಲ್ಲಿ ಅತಿ ಸಣ್ಣ ರಂಧ್ರಗಳು ತುಂಬಿವೆ, ಆದ್ದರಿಂದ ಒಂದು ಗ್ರಾಂನಲ್ಲಿ ನೂರಾರು ಚದರ ಮೀಟರ್ ಮೇಲ್ಮೈ ಇದೆ. ಸಾರತೆ ಹೆಚ್ಚಾದಾಗ ಹೆಚ್ಚು ಅಣುಗಳು ಅಂಟುತ್ತವೆ, ಆದರೆ ಮೇಲ್ಮೈ ತುಂಬಿದಂತೆ ಏರಿಕೆ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "p.m":"ಅಧಿಶೋಷಕದ ರಾಶಿ","p.C":"ಉಳಿದ ಸಾರತೆ C","p.k":"ಸ್ಥಿರಾಂಕ k","p.i":"ಘಾತ 1/n",
  "ex.filter":"🚰 ಶಾಲೆಯ ಇದ್ದಿಲು ನೀರಿನ ಫಿಲ್ಟರ್","ex.mask":"😷 ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಗ್ಯಾಸ್ ಮಾಸ್ಕ್ ಫಿಲ್ಟರ್","ex.silica":"📦 ಶೂ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಸಿಲಿಕಾ ಜೆಲ್ ಪೊಟ್ಟಣ","ex.fridge":"🧊 ಮನೆಯ ಫ್ರಿಜ್‌ನಲ್ಲಿ ದುರ್ವಾಸನೆ ನಿವಾರಕ",
  "v.q":"ಪ್ರತಿ ಗ್ರಾಂ ಹಿಡಿದದ್ದು x/m","v.x":"ಒಟ್ಟು ಹಿಡಿದದ್ದು x","v.n":"n","v.r2":"C ಎರಡು ಪಟ್ಟಾದರೆ x/m","v.A":"ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ (ಸುಮಾರು)",
  "t1":"x/m = {k} × {c}^{i} = {q} mg/g: ಪ್ರತಿ ಗ್ರಾಂ {q} mg ಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ {m} g ಅಧಿಶೋಷಕ {x} g ಹಿಡಿಯುತ್ತದೆ.",
  "t2":"ರೇಖೆ ಬಾಗುತ್ತದೆ: C ಎರಡು ಪಟ್ಟಾದರೆ x/m ಕೇವಲ {r} ಪಟ್ಟು ಏರುತ್ತದೆ, ಏಕೆಂದರೆ ಮೇಲ್ಮೈಯಲ್ಲಿ ಖಾಲಿ ಸ್ಥಾನಗಳು ಕಡಿಮೆಯಾಗುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಅಧಿಶೋಷಣೆಯೇ ಹೀರಿಕೆಯೇ? (ಅಧಿಶೋಷಣೆ: ಅಣುಗಳು ಮೇಲ್ಮೈಗೆ ಮಾತ್ರ ಅಂಟುತ್ತವೆ, ಗೋಡೆಯ ಮೇಲಿನ ಧೂಳಿನಂತೆ. ಹೀರಿಕೆ: ಇಡೀ ವಸ್ತುವಿನಲ್ಲಿ ಹರಡುತ್ತವೆ, ಸ್ಪಂಜಿನಲ್ಲಿ ನೀರಿನಂತೆ.)",
  "t4.filter":"ನೀರಿನ ಫಿಲ್ಟರ್‌ನ ಕಪ್ಪು ಕಣಗಳು ಸಕ್ರಿಯ ಇದ್ದಿಲು. ಅವು ಕ್ಲೋರಿನ್, ವಾಸನೆ ಮತ್ತು ಕೆಲವು ಕರಗಿದ ರಾಸಾಯನಿಕಗಳನ್ನು ರಂಧ್ರಗಳ ಮೇಲೆ ಹಿಡಿಯುತ್ತವೆ, ಆದರೆ ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲುವುದಿಲ್ಲ: ಮೇಲ್ಮೈ ತುಂಬಿದಾಗ ಫಿಲ್ಟರ್ ಬದಲಿಸಬೇಕು.",
  "t4.mask":"ಗ್ಯಾಸ್ ಮಾಸ್ಕ್ ಕಾರ್ಟ್ರಿಡ್ಜ್‌ನ ಸಕ್ರಿಯ ಕಾರ್ಬನ್ ಹಾನಿಕಾರಕ ಅನಿಲ ಅಣುಗಳನ್ನು ಮೇಲ್ಮೈಯಲ್ಲಿ ಹಿಡಿಯುತ್ತದೆ. ಸರಿಯಾದ ಕಾರ್ಟ್ರಿಡ್ಜ್ ಅನ್ನು ತರಬೇತಿ ಪಡೆದ ಸುರಕ್ಷತಾ ಸಿಬ್ಬಂದಿ ಆರಿಸುತ್ತಾರೆ; ಮುಗಿದ ನಂತರ ಬದಲಿಸಬೇಕು.",
  "t4.silica":"ಸಿಲಿಕಾ ಜೆಲ್ ಮೇಲ್ಮೈಯಲ್ಲಿ ನೀರಿನ ಆವಿಯನ್ನು ಅಧಿಶೋಷಿಸಿ ಶೂ ಮತ್ತು ಔಷಧಿಗಳನ್ನು ಒಣಗಿರಿಸುತ್ತದೆ. ಮಣಿಗಳು ಮುಟ್ಟಿದರೆ ಒಣಗಿರುತ್ತವೆ; ಇದು ಆಹಾರವಲ್ಲ, ಆದ್ದರಿಂದ ಪೊಟ್ಟಣದ ಮೇಲೆ ತಿನ್ನಬೇಡಿ ಎಂದು ಇರುತ್ತದೆ.",
  "t4.fridge":"ಫ್ರಿಜ್‌ನ ಇದ್ದಿಲು ದುರ್ವಾಸನೆ ನಿವಾರಕ ಆಹಾರದ ವಾಸನೆಯ ಅಣುಗಳನ್ನು ಅಧಿಶೋಷಿಸುತ್ತದೆ. {a} m² ಮೇಲ್ಮೈ (ಹಲವು ಫುಟ್‌ಬಾಲ್ ಮೈದಾನಗಳಷ್ಟು) ಒಂದು ಸಣ್ಣ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಹಿಡಿಸುತ್ತದೆ.",
  "c.filter":"ಇದ್ದಿಲು ಫಿಲ್ಟರ್","c.mask":"ಗ್ಯಾಸ್ ಮಾಸ್ಕ್","c.silica":"ಸಿಲಿಕಾ ಜೆಲ್ ಪೊಟ್ಟಣ","c.fridge":"ದುರ್ವಾಸನೆ ನಿವಾರಕ",
  "c.close":"ಮೇಲ್ಮೈ ಹತ್ತಿರದಿಂದ","c.surface":"ರಂಧ್ರದ ಗೋಡೆ","c.free":"ಮುಕ್ತ ಅಣುಗಳು","c.iso":"ಸಮತಾಪ ರೇಖೆ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g ಅಧಿಶೋಷಕ, C = {c} mg/L, k = {k}, 1/n = {i}. x/m ಮತ್ತು ಒಟ್ಟು ಅಧಿಶೋಷಿತ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಇದ್ದಿಲಿನ ಮೇಲೆ ಒಂದು ಬಣ್ಣಕ್ಕೆ k = {k}, 1/n = 0.5. C = {c} mg/L ನಲ್ಲಿ x/m ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"1/n = {i} ಇರುವ ಸಮತಾಪ ರೇಖೆಯಲ್ಲಿ ಸಾರತೆಯನ್ನು {f} ಪಟ್ಟು ಮಾಡಲಾಗಿದೆ. x/m ಎಷ್ಟು ಪಟ್ಟು ಬದಲಾಗುತ್ತದೆ?",
  "s3a":"x/m ∝ C^(1/n), ಆದ್ದರಿಂದ ಗುಣಕ = (ಹೊಸ C ÷ ಹಳೆಯ C)^(1/n)",
  "q4":"ಸಕ್ರಿಯ ಇದ್ದಿಲಿನಲ್ಲಿ ಪ್ರತಿ ಗ್ರಾಂಗೆ ಸುಮಾರು 1000 m² ಮೇಲ್ಮೈ ಇದೆ. {m} g ನಲ್ಲಿ ಎಷ್ಟು ಮೇಲ್ಮೈ, ಅದು 100 m² ತರಗತಿ ಕೋಣೆಗಳು ಎಷ್ಟು?",
  "s4b":"{a} m² ÷ 100 m² = {n} ತರಗತಿ ಕೋಣೆಗಳು"
 }
},
kw:{
  en:{law:["adsorption","adsorbent","adsorb","activated charcoal","activated carbon","freundlich","isotherm"],
    ex:{filter:["water filter","charcoal filter","filter jug","purifier cartridge"],mask:["gas mask","respirator","mask"],silica:["silica gel","silica","desiccant","shoe box","moisture"],fridge:["fridge","refrigerator","deodoriser","deodorizer","smell","odour","odor"]},
    param:{m:["charcoal"],C:["concentration"],k:["constant"]},ad:["adsorption","adsorbent","activated charcoal","activated carbon","silica gel","freundlich","isotherm"],gram:["gram"]},
  es:{law:["adsorción","adsorbente","adsorbe","carbón activado","freundlich","isoterma"],
    ex:{filter:["filtro de agua","filtro de carbón","jarra filtrante"],mask:["máscara de gas","mascarilla","respirador"],silica:["gel de sílice","sílice","desecante","caja de zapatos","humedad"],fridge:["nevera","refrigerador","desodorante","olor"]},
    param:{m:["carbón"],C:["concentración"],k:["constante"]},ad:["adsorción","adsorbente","carbón activado","gel de sílice","isoterma"],gram:["gramo"]},
  hi:{law:["अधिशोषण","अधिशोषक","अधिशोषित","सक्रियित चारकोल","सक्रिय चारकोल","सक्रियित कार्बन","फ्रॉयण्डलिक","समतापी"],
    ex:{filter:["जल फ़िल्टर","पानी का फ़िल्टर","चारकोल फ़िल्टर","फ़िल्टर"],mask:["गैस मास्क","मास्क"],silica:["सिलिका जेल","सिलिका","नमी","जूते के डिब्बे"],fridge:["फ्रिज","दुर्गंध","बदबू"]},
    param:{m:["चारकोल"],C:["सांद्रता"],k:["स्थिरांक"]},ad:["अधिशोषण","अधिशोषक","सक्रियित चारकोल","सक्रिय चारकोल","सिलिका जेल","समतापी"],gram:["ग्राम"]},
  te:{law:["అధిశోషణ","అధిశోషక","ఉత్తేజిత బొగ్గు","ఉత్తేజిత కార్బన్","ఫ్రాయిండ్లిచ్","సమోష్ణ వక్ర"],
    ex:{filter:["నీటి ఫిల్టర్","బొగ్గు ఫిల్టర్","ఫిల్టర్"],mask:["గ్యాస్ మాస్క్","మాస్క్"],silica:["సిలికా జెల్","సిలికా","తేమ","చెప్పుల పెట్టె"],fridge:["ఫ్రిజ్","దుర్వాసన","వాసన"]},
    param:{m:["బొగ్గు"],C:["గాఢత"],k:["స్థిరాంకం"]},ad:["అధిశోషణ","అధిశోషక","ఉత్తేజిత బొగ్గు","సిలికా జెల్","సమోష్ణ వక్ర"],gram:["గ్రా"]},
  ta:{law:["பரப்புக் கவர்ச்சி","கவர்பொருள்","கிளர்வுற்ற கரி","கிளர்வுற்ற கார்பன்","ஃபிராய்ண்ட்லிச்","சமவெப்ப வரைபட"],
    ex:{filter:["நீர் வடிகட்டி","கரி வடிகட்டி","வடிகட்டி"],mask:["வாயு முகமூடி","முகமூடி"],silica:["சிலிகா ஜெல்","சிலிகா","ஈரப்பதம்","காலணிப் பெட்டி"],fridge:["குளிர்சாதனப் பெட்டி","குளிர்பெட்டி","நாற்றம்"]},
    param:{m:["கரி"],C:["செறிவு"],k:["மாறிலி"]},ad:["பரப்புக் கவர்ச்சி","கவர்பொருள்","கிளர்வுற்ற கரி","சிலிகா ஜெல்","சமவெப்ப வரைபட","நாற்றம் நீக்கி"],gram:["கிராம்"]},
  kn:{law:["ಅಧಿಶೋಷಣೆ","ಅಧಿಶೋಷಕ","ಸಕ್ರಿಯ ಇದ್ದಿಲು","ಸಕ್ರಿಯ ಕಾರ್ಬನ್","ಫ್ರಾಯ್ಂಡ್ಲಿಕ್","ಸಮತಾಪ ರೇಖೆ"],
    ex:{filter:["ನೀರಿನ ಫಿಲ್ಟರ್","ಇದ್ದಿಲು ಫಿಲ್ಟರ್","ಫಿಲ್ಟರ್"],mask:["ಗ್ಯಾಸ್ ಮಾಸ್ಕ್","ಮಾಸ್ಕ್"],silica:["ಸಿಲಿಕಾ ಜೆಲ್","ಸಿಲಿಕಾ","ತೇವ","ಶೂ ಪೆಟ್ಟಿಗೆ"],fridge:["ಫ್ರಿಜ್","ದುರ್ವಾಸನೆ","ವಾಸನೆ"]},
    param:{m:["ಇದ್ದಿಲು"],C:["ಸಾರತೆ"],k:["ಸ್ಥಿರಾಂಕ"]},ad:["ಅಧಿಶೋಷಣೆ","ಅಧಿಶೋಷಕ","ಸಕ್ರಿಯ ಇದ್ದಿಲು","ಸಿಲಿಕಾ ಜೆಲ್","ಸಮತಾಪ ರೇಖೆ","ಗ್ಯಾಸ್ ಮಾಸ್ಕ್"],gram:["ಗ್ರಾಂ"]}
}
});
})(window.TB);
