// Nuclear Energy (E = mc²) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='nuclear', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const C2=9e16, COAL=2.4e7;   // c² (J/kg); coal gives about 24 MJ per kg
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const pow=e=>'10'+String(e).split('').map(ch=>SUP[ch]).join('');
function sci(x){ if(!(x>0)) return fmt(x); const e=Math.floor(Math.log10(x)); if(e>=-2&&e<5) return fmt(x); let m=+(x/Math.pow(10,e)).toFixed(2), E=e; if(m>=10){ m/=10; E++; } return fmt(m,2)+' × '+pow(E); }
const fP=x=>fmt(x,x<0.01?4:x<0.1?3:2);                      // a percentage
const fM=g=>g>=1?fmt(g)+' g':g>=0.001?fmt(g*1000)+' mg':sci(g*1e6)+' µg';   // a mass given in grams
const N='(\\d+(?:\\.\\d+)?)';
const MG=new RegExp(N+'\\s*(mg|milligrams?|miligramos?|मिलीग्राम|మిల్లీగ్రామ\\S*|மில்லிகிராம்|ಮಿಲಿಗ್ರಾಂ)(?![a-z])');
const GR=new RegExp(N+'\\s*(gramos?|ग्राम|గ్రాము\\S*|గ్రాం\\S*|கிராம்|ಗ್ರಾಂ)');
const PCT=new RegExp(N+'\\s*(%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)');
const FUEL=[['fus',0.7],['co',0.005],['pu',0.0025],['fis',0.09]];
// a nucleus of n nucleons (protons red, neutrons blue-grey) packed inside radius R
function nucleus(c,x,y,n,R){ const r=clamp(R/Math.sqrt(n)*1.05,4,11); for(let i=0;i<n;i++){ const a=i*2.39996, d=(R-r)*Math.sqrt((i+0.5)/n);
  c.fillStyle=i%2?'#90a4ae':'#e53935'; c.beginPath(); c.arc(x+d*Math.cos(a),y+d*Math.sin(a),r,0,7); c.fill(); } }
function flash(c,x,y,f){ if(f<=0||f>=1) return; c.save(); c.globalAlpha=(1-f)*0.75; c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(x,y,20+130*f,0,7); c.fill(); c.restore(); }
TB.topic({
id:ID, subj:'phy', ord:17.8, short:"E = Δm·c²",
hint:["mass"],
route:[{re:'e\\s*=\\s*m\\s*c|mc²|mc2|δm\\s*c|mass defect|mass-energy|fission|nuclear (fusion|power|energy|reactor|plant|battery|fuel)|chain reaction|fisi[oó]n|fusi[oó]n nuclear|central nuclear|energ[ií]a nuclear|defecto de masa|reactor nuclear', kw:'nb', s:12}],
formula:'E = Δm × c²',
params:{ m:{l:'p.m',u:'g',min:0.01,max:5000,step:0.01,kind:'mass'}, frac:{l:'p.frac',u:'%',min:0.0001,max:1,step:0.0001} },
examples:[
  {id:'plant',set:{m:1000,frac:0.09}},
  {id:'sun',set:{m:1,frac:0.7}},
  {id:'medical',set:{m:10,frac:0.005}},
  {id:'space',set:{m:4800,frac:0.0025}}
],
calc(p){ const dm=p.m*p.frac/100, E=dm/1000*C2; return {dm,E,coal:E/COAL}; },
vals(p,r,ex){ return [[tx('v.m'),fmt(p.m)+' g'],[tx('v.frac'),fP(p.frac)+' %'],[tx('v.dm'),fM(r.dm)],[tx('v.E'),sci(r.E)+' J'],[tx('v.coal'),sci(r.coal)+' kg']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const W=x=>{ const a=Math.abs(x); return a>=1e15?S('bigQ',{x:fmt(x/1e15)}):a>=1e12?S('bigT',{x:fmt(x/1e12)}):a>=1e9?S('bigB',{x:fmt(x/1e9)}):a>=1e6?S('bigM',{x:fmt(x/1e6)}):fmt(x); };
  const m=fmt(p.m), f=fP(p.frac);
  out.push(S('ex_'+(['plant','sun','medical','space'].includes(ex.id)?ex.id:'plant'),{m})+' '+S('only',{f}));
  out.push(S('idea'));
  const dm=r.dm>=1?fmt(r.dm):String(+r.dm.toPrecision(3));
  out.push(S(r.dm<0.001?'lostMu':r.dm<1?'lostMg':'lost',{m,f,dm,fm:fM(r.dm)}));
  out.push(S('energy',{e:W(r.E),c:W(r.coal)}));
  if(ex.id==='plant'||ex.id==='medical') out.push(S('safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{dm:fM(r.dm),m:fmt(p.m),E:sci(r.E)}), tx('t2',{coal:sci(r.coal)}), tx('t3'), tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, P=4, u=done?1:(t%P)/P, ink=THEME.ink, id=ex.id;
  // background and the example's own objects (bottom strip)
  if(id==='sun'||id==='space'){ sky(c,W,H,'#03040f','#0b1030'); c.fillStyle='#fff'; for(let i=0;i<50;i++){ c.globalAlpha=0.3+0.6*((i*29)%10)/10; c.fillRect((i*89)%W,(i*47)%H,2,2); } c.globalAlpha=1; }
  else sky(c,W,H);
  if(id==='plant'){ c.fillStyle='#689f38'; c.fillRect(0,470,W,70); c.fillStyle='#b0bec5';
    [40,150].forEach(x=>{ c.beginPath(); c.moveTo(x,540); c.quadraticCurveTo(x+25,490,x+8,450); c.lineTo(x+82,450); c.quadraticCurveTo(x+65,490,x+90,540); c.closePath(); c.fill();
      c.fillStyle='rgba(236,239,241,0.8)'; for(let k=0;k<3;k++){ const s=((done?0.5:t*0.3)+k/3)%1; c.beginPath(); c.arc(x+45+10*s,445-40*s,12+14*s,0,7); c.fill(); } c.fillStyle='#b0bec5'; }); }
  else if(id==='sun'){ const g=c.createRadialGradient(130,640,40,130,640,300); g.addColorStop(0,'#fff59d'); g.addColorStop(0.6,'#ff9800'); g.addColorStop(1,'rgba(255,87,34,0)'); c.fillStyle=g; c.beginPath(); c.arc(130,640,300,0,7); c.fill(); }
  else if(id==='medical'){ c.fillStyle='#cfd8dc'; c.fillRect(0,470,W,70); c.fillStyle='#78909c'; c.beginPath(); c.arc(140,520,70,Math.PI,0); c.lineTo(190,520); c.arc(140,520,50,0,Math.PI,true); c.closePath(); c.fill(); c.fillStyle='#eceff1'; rr(c,40,500,240,18,6); c.fill(); }
  else { c.fillStyle='#b0bec5'; rr(c,60,470,70,50,6); c.fill(); c.fillStyle='#ffd54f'; c.fillRect(130,490,60,8); c.fillStyle='#e0e0e0'; c.beginPath(); c.ellipse(95,462,44,12,0,0,7); c.fill(); c.fillStyle='#8d6e63'; rr(c,190,480,26,30,5); c.fill(); }
  // zoomed-in reaction
  c.fillStyle=THEME.panel; rr(c,40,110,480,315,16); c.fill(); label(c,'⚛ E = Δm × c²',280,134,THEME.gold,16);
  const cx=280, cy=275;
  if(id==='plant'){ if(u<0.35){ nucleus(c,cx,cy,30,42); nucleus(c,70+(cx-118)*(u/0.35),cy,1,6); }
    else { const f=(u-0.35)/0.65; flash(c,cx,cy,f); nucleus(c,cx-30-150*f,cy-60*f,14,28); nucleus(c,cx+30+150*f,cy+60*f,14,28); [-1.2,0.4,2.3].forEach(a=>nucleus(c,cx+(30+170*f)*Math.cos(a),cy+(30+120*f)*Math.sin(a),1,6)); } }
  else if(id==='sun'){ if(u<0.4){ const d=150*(1-u/0.4)+12; nucleus(c,cx-d,cy,2,11); nucleus(c,cx+d,cy,2,11); }
    else { const f=(u-0.4)/0.6; flash(c,cx,cy,f); nucleus(c,cx,cy,4,15); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(cx+40+180*f,cy-40-90*f,5,0,7); c.fill(); } }
  else { nucleus(c,cx,cy,24,38); if(u>=0.4){ const f=(u-0.4)/0.6; flash(c,cx,cy,f);
      if(id==='space') nucleus(c,cx+40+180*f,cy-30-100*f,4,12);
      else { c.strokeStyle='#ce93d8'; c.lineWidth=3; for(let k=0;k<2;k++){ const a=-0.6+k*1.6, L=40+190*f; c.beginPath(); for(let i=0;i<=30;i++){ const s=40+i/30*(L-40), w=6*Math.sin(i*1.2); const X=cx+s*Math.cos(a)-w*Math.sin(a), Y=cy+s*Math.sin(a)+w*Math.cos(a); if(i) c.lineTo(X,Y); else c.moveTo(X,Y); } c.stroke(); } } } }
  // mass before / after (the loss is far too small to see, so it is drawn enlarged)
  const top=195, bot=430, gap=clamp(8+4*Math.log10(p.frac/0.0001),8,26);
  c.fillStyle='#8d6e63'; rr(c,560,top,56,bot-top,6); c.fill(); c.fillStyle='#8d6e63'; rr(c,640,top+gap,56,bot-top-gap,6); c.fill();
  c.setLineDash([5,4]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(640,top,56,gap); c.setLineDash([]);
  label(c,tx('c.before'),588,bot+20,ink,14); label(c,tx('c.after'),668,bot+20,ink,14); label(c,tx('c.dm'),668,top-18,THEME.gold,14);
  // energy meter, log scale 10³ … 10¹⁶ J
  const mx=800, mt=190, mb=440, lev=clamp((Math.log10(Math.max(r.E,1))-3)/13,0,1), fillTo=done?lev:lev*clamp(u*1.6,0,1);
  arrow(c,700,top+gap/2,mx-8,mb-(mb-mt)*lev,THEME.gold);
  c.fillStyle=THEME.grid; rr(c,mx,mt,34,mb-mt,8); c.fill(); c.fillStyle=THEME.force; rr(c,mx,mb-(mb-mt)*fillTo,34,(mb-mt)*fillTo,8); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(mx,mt,34,mb-mt);
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='middle';
  [3,6,9,12,15].forEach(e=>{ const y=mb-(mb-mt)*(e-3)/13; c.fillRect(mx+34,y,6,1.5); c.fillText(pow(e),mx+44,y); });
  label(c,tx('c.scale'),mx+17,mb+20,THEME.muted,13);
  label(c,'E = '+sci(r.E)+' J',mx+30,mt-22,THEME.force,17);
  label(c,'🪨 '+tx('c.coal')+' ≈ '+sci(r.coal)+' kg',730,500,ink,15);
  readout(c,['m = '+fmt(p.m)+' g',(fP(p.frac))+' % → Δm = '+fM(r.dm),'E = Δm × c²','E = '+sci(r.E)+' J'],W-320,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),frac:fP(p.frac)}),steps:[`Δm = ${fP(p.frac)}% × ${fmt(p.m)} g = ${fM(r.dm)} = ${sci(r.dm/1000)} kg`,'E = Δm × c²',`E = ${sci(r.dm/1000)} × 9 × ${pow(16)}`],ans:`E = ${sci(r.E)} J`};
  const d2=pick([1,2,5,10,20]);
  const q2={q:tx('q2',{dm:d2}),steps:[`Δm = ${d2} mg = ${d2} × ${pow(-6)} kg`,`E = ${d2} × ${pow(-6)} × 9 × ${pow(16)}`],ans:`E = ${sci(d2*9e10)} J`};
  const g3=pick([0.5,1,2,3,4]), E3=g3*9e13;
  const q3={q:tx('q3',{E:sci(E3)}),steps:['Δm = E ÷ c²',`Δm = ${sci(E3)} ÷ (9 × ${pow(16)})`],ans:`Δm = ${sci(g3/1000)} kg = ${fmt(g3)} g`};
  const m4=pick([1,2,5,10]), E4=8.1e13*m4;
  const q4={q:tx('q4',{m:m4}),steps:[`E = ${fmt(0.9*m4)} × ${pow(-3)} kg × 9 × ${pow(16)} = ${sci(E4)} J`,`${sci(E4)} ÷ (24 × ${pow(6)} J/kg) = ${sci(E4/COAL)} kg`],ans:`≈ ${fmt(E4/COAL/1000)} t`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let m; const ms=x.byKind('mass');
  if(ms[0]) setP('m',ms[0].v*ms[0].f*1000); else if((m=MG.exec(q))){ setP('m',+m[1]/1000); take(+m[1]); } else if((m=GR.exec(q))){ setP('m',+m[1]); take(+m[1]); }
  if((m=PCT.exec(q))){ setP('frac',+m[1]); take(+m[1]); }
  else { const K=x.KW, f=FUEL.find(([g])=>K[g]&&x.has(q,K[g])); if(f&&Math.abs(x.p.frac-f[1])>1e-9) setP('frac',f[1]); }
},
tests:[
  ["en","nuclear power plant: 1 kg of uranium-235 undergoes fission, E = mc², how much energy?","plant",{"m":1000,"frac":0.09}],
  ["en","nuclear fusion in the Sun: 1 g of hydrogen, 0.7% of the mass turns into energy","sun",{"m":1,"frac":0.7}],
  ["en","cobalt-60 radiotherapy source in a hospital, 10 g, mass defect 0.005%, E = mc²","medical",{"m":10,"frac":0.005}],
  ["en","space probe nuclear battery with 4.8 kg of plutonium-238, E=mc2","space",{"m":4800,"frac":0.0025}],
  ["es","central nuclear: fisión de 2 kg de uranio, E = mc²","plant",{"m":2000,"frac":0.09}],
  ["es","fusión nuclear en el Sol: 5 g de hidrógeno","sun",{"m":5,"frac":0.7}],
  ["hi","नाभिकीय बिजलीघर: 1 किलो यूरेनियम का विखंडन, E = mc²","plant",{"m":1000,"frac":0.09}],
  ["hi","सूर्य में नाभिकीय संलयन: 1 g हाइड्रोजन","sun",{"m":1,"frac":0.7}],
  ["te","అణు విద్యుత్ కేంద్రం: 1 కిలో యురేనియం కేంద్రక విచ్ఛిత్తి, E = mc²","plant",{"m":1000,"frac":0.09}],
  ["te","సూర్యునిలో కేంద్రక సంలీనం: 2 g హైడ్రోజన్","sun",{"m":2,"frac":0.7}],
  ["ta","அணு மின் நிலையம்: 1 கிலோ யுரேனியம் அணுக்கரு பிளவு, E = mc²","plant",{"m":1000,"frac":0.09}],
  ["ta","மருத்துவமனை கோபால்ட்-60 மூலம் 10 g, 0.005% நிறை ஆற்றலாக, E = mc²","medical",{"m":10,"frac":0.005}],
  ["kn","ಬಾಹ್ಯಾಕಾಶ ನೌಕೆಯ ಪರಮಾಣು ಬ್ಯಾಟರಿ: 4.8 kg ಪ್ಲುಟೋನಿಯಂ, E = mc²","space",{"m":4800,"frac":0.0025}],
  ["kn","ಸೂರ್ಯನಲ್ಲಿ ನ್ಯೂಕ್ಲಿಯರ್ ಸಂಲಯನ: 1 g ಹೈಡ್ರೋಜನ್","sun",{"m":1,"frac":0.7}]
],
i18n:{
 en:{
   "sw.bigQ":"{x} thousand trillion","sw.bigT":"{x} trillion","sw.bigB":"{x} billion","sw.bigM":"{x} million","sw.ex_plant":"A nuclear power plant uses {m} g (grams) of uranium fuel.","sw.ex_sun":"Inside the Sun, {m} g (grams) of hydrogen fuses (joins) into helium.","sw.ex_medical":"A hospital's sealed cobalt-60 source ({m} g) slowly gives out energy as gamma rays to treat cancer.","sw.ex_space":"A space probe carries a {m} g (grams) plutonium \"nuclear battery\".","sw.only":"Only {f} % of its mass turns into energy.","sw.idea":"In a nuclear reaction the pieces at the end weigh a tiny bit <b>less</b> than at the start. That missing mass becomes <b>energy</b>: every kilogram lost gives 90,000,000,000,000,000 J (joules), because light is so fast.","sw.lost":"Mass lost = {m} × {f} ÷ 100 = <b>{dm} g</b>: far too little to see on a scale.","sw.lostMu":"Mass lost = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (µg: millionths of a gram): far too little to see on a scale.","sw.lostMg":"Mass lost = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (mg: thousandths of a gram): far too little to see on a scale.","sw.energy":"Energy = mass lost in kg × 90,000,000,000,000,000 = about <b>{e} J</b>. Burning coal, you would need about <b>{c} kg</b> for the same energy.","sw.safe":"Nuclear sources are handled only by trained staff behind thick shielding.","sw.try":"Try it: double the fuel mass slider and watch the energy bar double.",
  "name":"Nuclear Energy (E = mc²)",
  "fsub":"energy released = mass lost × (speed of light)²; c = 3 × 10⁸ m/s, so c² = 9 × 10¹⁶ J for every kg",
  "idea":"In fission (splitting heavy nuclei) and fusion (joining light ones), the products weigh slightly less than what you started with. That missing mass Δm becomes energy: E = Δm c².",
  "p.m":"fuel mass","p.frac":"share of mass turned into energy",
  "ex.plant":"🏭 Uranium in a nuclear power plant","ex.sun":"☀️ Hydrogen fusion in the Sun","ex.medical":"🏥 Cobalt-60 source for cancer treatment","ex.space":"🛰️ Plutonium battery on a space probe",
  "v.m":"fuel","v.frac":"share of mass converted","v.dm":"mass turned into energy Δm","v.E":"energy released E","v.coal":"coal giving the same energy",
  "t1":"{dm} of the {m} g of fuel disappears as mass and becomes energy: E = Δm × c² = {E} J.",
  "t2":"Why so much? c² is huge: 9 × 10¹⁶ joules for every kilogram. Here that equals burning about {coal} kg of coal.",
  "t3":"Ask: if mass disappears, is anything really lost? (No: the missing mass leaves as the energy of fast particles and radiation, so mass and energy together are conserved.)",
  "t4.plant":"In a reactor a neutron splits a uranium-235 nucleus into two smaller nuclei and 2–3 more neutrons, which split more nuclei: a controlled chain reaction. The heat boils water to turn turbines.",
  "t4.sun":"The Sun fuses hydrogen into helium, turning about 0.7% of the mass into energy. It loses about 4 million tonnes every second and will still shine for billions of years.",
  "t4.medical":"Hospitals use sealed cobalt-60 sources and other medical isotopes to treat cancer. The energy comes out slowly as gamma rays; thick shielding and trained staff keep everyone safe.",
  "t4.space":"Probes far from the Sun carry a sealed plutonium-238 'nuclear battery': the heat it gives out slowly is turned into electricity for decades.",
  "q1":"On the board: {m} g of fuel, and {frac}% of its mass turns into energy. How much energy is released? (c = 3 × 10⁸ m/s)",
  "q2":"In a nuclear reaction, {dm} mg of mass disappears. How much energy is released? (c = 3 × 10⁸ m/s)",
  "q3":"A power station releases {E} J of energy from its fuel. How much mass was turned into energy?",
  "q4":"Fission of 1 kg of uranium-235 turns 0.9 g of mass into energy. How many tonnes of coal (24 MJ per kg) give the same energy as {m} kg of uranium-235?",
  "c.before":"before","c.after":"after","c.dm":"Δm (enlarged)","c.coal":"coal","c.scale":"energy (J)"
 },
 es:{
   "sw.bigQ":"{x} mil billones","sw.bigT":"{x} billones","sw.bigB":"{x} mil millones","sw.bigM":"{x} millones","sw.ex_plant":"Una central nuclear usa {m} g (gramos) de combustible de uranio.","sw.ex_sun":"Dentro del Sol, {m} g (gramos) de hidrógeno se fusionan (se unen) en helio.","sw.ex_medical":"La fuente sellada de cobalto-60 de un hospital ({m} g) libera energía despacio como rayos gamma para tratar el cáncer.","sw.ex_space":"Una sonda espacial lleva una \"batería nuclear\" de plutonio de {m} g (gramos).","sw.only":"Solo el {f} % de su masa se convierte en energía.","sw.idea":"En una reacción nuclear, los trozos del final pesan un poquito <b>menos</b> que al principio. Esa masa que falta se convierte en <b>energía</b>: cada kilogramo perdido da 90,000,000,000,000,000 J (julios), porque la luz es muy rápida.","sw.lost":"Masa perdida = {m} × {f} ÷ 100 = <b>{dm} g</b>: demasiado poco para verlo en una báscula.","sw.lostMu":"Masa perdida = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (µg: millonésimas de gramo): demasiado poco para verlo en una báscula.","sw.lostMg":"Masa perdida = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (mg: milésimas de gramo): demasiado poco para verlo en una báscula.","sw.energy":"Energía = masa perdida en kg × 90,000,000,000,000,000 = unos <b>{e} J</b>. Quemando carbón, necesitarías unos <b>{c} kg</b> para la misma energía.","sw.safe":"Las fuentes nucleares solo las manejan personas entrenadas, detrás de un blindaje grueso.","sw.try":"Pruébalo: duplica el control de masa de combustible y mira cómo se duplica la barra de energía.",
  "name":"Energía nuclear (E = mc²)",
  "fsub":"energía liberada = masa perdida × (velocidad de la luz)²; c = 3 × 10⁸ m/s, así que c² = 9 × 10¹⁶ J por cada kg",
  "idea":"En la fisión (romper núcleos pesados) y en la fusión (unir núcleos ligeros), los productos pesan un poco menos que lo inicial. Esa masa que falta, Δm, se convierte en energía: E = Δm c².",
  "p.m":"masa de combustible","p.frac":"parte de la masa que se vuelve energía",
  "ex.plant":"🏭 Uranio en una central nuclear","ex.sun":"☀️ Fusión del hidrógeno en el Sol","ex.medical":"🏥 Fuente de cobalto-60 contra el cáncer","ex.space":"🛰️ Batería de plutonio de una sonda espacial",
  "v.m":"combustible","v.frac":"parte de la masa convertida","v.dm":"masa convertida en energía Δm","v.E":"energía liberada E","v.coal":"carbón que da la misma energía",
  "t1":"{dm} de los {m} g de combustible desaparecen como masa y se vuelven energía: E = Δm × c² = {E} J.",
  "t2":"¿Por qué tanto? c² es enorme: 9 × 10¹⁶ julios por cada kilogramo. Aquí equivale a quemar unos {coal} kg de carbón.",
  "t3":"Pregunta: si desaparece masa, ¿se pierde algo de verdad? (No: la masa que falta sale como energía de partículas rápidas y radiación; masa y energía juntas se conservan.)",
  "t4.plant":"En un reactor, un neutrón rompe un núcleo de uranio-235 en dos núcleos más pequeños y 2–3 neutrones nuevos, que rompen más núcleos: una reacción en cadena controlada. El calor hierve agua para mover turbinas.",
  "t4.sun":"El Sol fusiona hidrógeno en helio y convierte en energía cerca del 0.7% de la masa. Pierde unos 4 millones de toneladas cada segundo y aún brillará miles de millones de años.",
  "t4.medical":"Los hospitales usan fuentes selladas de cobalto-60 y otros isótopos médicos para tratar el cáncer. La energía sale despacio como rayos gamma; un blindaje grueso y personal formado protegen a todos.",
  "t4.space":"Las sondas lejanas del Sol llevan una «batería nuclear» sellada de plutonio-238: el calor que desprende poco a poco se convierte en electricidad durante décadas.",
  "q1":"En la pizarra: {m} g de combustible, y el {frac}% de su masa se convierte en energía. ¿Cuánta energía se libera? (c = 3 × 10⁸ m/s)",
  "q2":"En una reacción nuclear desaparecen {dm} mg de masa. ¿Cuánta energía se libera? (c = 3 × 10⁸ m/s)",
  "q3":"Una central libera {E} J de energía de su combustible. ¿Cuánta masa se convirtió en energía?",
  "q4":"La fisión de 1 kg de uranio-235 convierte 0.9 g de masa en energía. ¿Cuántas toneladas de carbón (24 MJ por kg) dan la misma energía que {m} kg de uranio-235?",
  "c.before":"antes","c.after":"después","c.dm":"Δm (ampliada)","c.coal":"carbón","c.scale":"energía (J)"
 },
 hi:{
   "sw.bigQ":"{x} × 10¹⁵","sw.bigT":"{x} × 10¹²","sw.bigB":"{x} × 10⁹","sw.bigM":"{x} × 10⁶","sw.ex_plant":"एक नाभिकीय बिजलीघर {m} g (ग्राम) यूरेनियम ईंधन उपयोग करता है।","sw.ex_sun":"सूर्य के अंदर {m} g (ग्राम) हाइड्रोजन संलयित होकर (जुड़कर) हीलियम बनती है।","sw.ex_medical":"अस्पताल का बंद कोबाल्ट-60 स्रोत ({m} g) कैंसर के उपचार के लिए धीरे-धीरे गामा किरणों के रूप में ऊर्जा देता है।","sw.ex_space":"एक अंतरिक्ष यान {m} g (ग्राम) प्लूटोनियम की \"नाभिकीय बैटरी\" ले जाता है।","sw.only":"उसके द्रव्यमान का केवल {f} % ऊर्जा बनता है।","sw.idea":"नाभिकीय अभिक्रिया में अंत के टुकड़ों का भार शुरुआत से थोड़ा-सा <b>कम</b> होता है। वह गायब द्रव्यमान <b>ऊर्जा</b> बन जाता है: हर खोया किलोग्राम 90,000,000,000,000,000 J (जूल) देता है, क्योंकि प्रकाश बहुत तेज़ है।","sw.lost":"खोया द्रव्यमान = {m} × {f} ÷ 100 = <b>{dm} g</b>: तराज़ू पर दिखने के लिए बहुत ही कम।","sw.lostMu":"खोया द्रव्यमान = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (µg: ग्राम का दस-लाखवाँ भाग): तराज़ू पर दिखने के लिए बहुत ही कम।","sw.lostMg":"खोया द्रव्यमान = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (mg: ग्राम का हज़ारवाँ भाग): तराज़ू पर दिखने के लिए बहुत ही कम।","sw.energy":"ऊर्जा = kg में खोया द्रव्यमान × 90,000,000,000,000,000 = लगभग <b>{e} J</b>। कोयला जलाकर इतनी ही ऊर्जा के लिए लगभग <b>{c} kg</b> चाहिए।","sw.safe":"नाभिकीय स्रोतों को केवल प्रशिक्षित कर्मचारी मोटे परिरक्षण के पीछे से संभालते हैं।","sw.try":"करके देखो: ईंधन के द्रव्यमान का स्लाइडर दुगना करो और ऊर्जा की पट्टी दुगनी होते देखो।",
  "name":"नाभिकीय ऊर्जा (E = mc²)",
  "fsub":"मुक्त ऊर्जा = घटा द्रव्यमान × (प्रकाश की चाल)²; c = 3 × 10⁸ m/s, इसलिए हर kg के लिए c² = 9 × 10¹⁶ J",
  "idea":"विखंडन (भारी नाभिक टूटना) और संलयन (हल्के नाभिक जुड़ना) में बने उत्पादों का द्रव्यमान शुरुआत से थोड़ा कम होता है। यह घटा हुआ द्रव्यमान Δm ऊर्जा बन जाता है: E = Δm c²।",
  "p.m":"ईंधन का द्रव्यमान","p.frac":"ऊर्जा में बदला द्रव्यमान का भाग",
  "ex.plant":"🏭 नाभिकीय बिजलीघर में यूरेनियम","ex.sun":"☀️ सूर्य में हाइड्रोजन का संलयन","ex.medical":"🏥 कैंसर उपचार का कोबाल्ट-60 स्रोत","ex.space":"🛰️ अंतरिक्ष यान की प्लूटोनियम बैटरी",
  "v.m":"ईंधन","v.frac":"बदला गया भाग","v.dm":"ऊर्जा में बदला द्रव्यमान Δm","v.E":"मुक्त ऊर्जा E","v.coal":"इतनी ऊर्जा देने वाला कोयला",
  "t1":"{m} g ईंधन में से {dm} द्रव्यमान गायब होकर ऊर्जा बन जाता है: E = Δm × c² = {E} J।",
  "t2":"इतनी ज़्यादा क्यों? c² बहुत बड़ा है: हर किलोग्राम के लिए 9 × 10¹⁶ जूल। यहाँ यह लगभग {coal} kg कोयला जलाने के बराबर है।",
  "t3":"पूछिए: यदि द्रव्यमान गायब होता है, तो क्या सचमुच कुछ खोता है? (नहीं: गायब द्रव्यमान तेज़ कणों और विकिरण की ऊर्जा बनकर निकलता है; द्रव्यमान और ऊर्जा मिलकर संरक्षित रहते हैं।)",
  "t4.plant":"रिएक्टर में एक न्यूट्रॉन यूरेनियम-235 के नाभिक को दो छोटे नाभिकों और 2–3 नए न्यूट्रॉनों में तोड़ देता है, जो और नाभिक तोड़ते हैं: नियंत्रित शृंखला अभिक्रिया। ऊष्मा से पानी उबलकर टरबाइन घुमाता है।",
  "t4.sun":"सूर्य हाइड्रोजन को हीलियम में संलयित करता है और लगभग 0.7% द्रव्यमान ऊर्जा बन जाता है। वह हर सेकंड लगभग 40 लाख टन द्रव्यमान खोता है, फिर भी अरबों वर्ष चमकता रहेगा।",
  "t4.medical":"अस्पताल कैंसर के उपचार में बंद कोबाल्ट-60 स्रोत और दूसरे चिकित्सा समस्थानिक उपयोग करते हैं। ऊर्जा धीरे-धीरे गामा किरणों के रूप में निकलती है; मोटा परिरक्षण और प्रशिक्षित कर्मचारी सबको सुरक्षित रखते हैं।",
  "t4.space":"सूर्य से दूर जाने वाले यानों में प्लूटोनियम-238 की बंद 'नाभिकीय बैटरी' होती है: उससे धीरे-धीरे निकलने वाली ऊष्मा दशकों तक बिजली बनाती है।",
  "q1":"बोर्ड पर: {m} g ईंधन है और उसके द्रव्यमान का {frac}% ऊर्जा में बदलता है। कितनी ऊर्जा मुक्त होगी? (c = 3 × 10⁸ m/s)",
  "q2":"एक नाभिकीय अभिक्रिया में {dm} mg द्रव्यमान गायब होता है। कितनी ऊर्जा मुक्त होती है? (c = 3 × 10⁸ m/s)",
  "q3":"एक बिजलीघर अपने ईंधन से {E} J ऊर्जा मुक्त करता है। कितना द्रव्यमान ऊर्जा में बदला?",
  "q4":"1 kg यूरेनियम-235 के विखंडन में 0.9 g द्रव्यमान ऊर्जा बनता है। {m} kg यूरेनियम-235 जितनी ऊर्जा के लिए कितने टन कोयला (24 MJ प्रति kg) चाहिए?",
  "c.before":"पहले","c.after":"बाद में","c.dm":"Δm (बड़ा करके)","c.coal":"कोयला","c.scale":"ऊर्जा (J)"
 },
 te:{
   "sw.bigQ":"{x} × 10¹⁵","sw.bigT":"{x} × 10¹²","sw.bigB":"{x} × 10⁹","sw.bigM":"{x} × 10⁶","sw.ex_plant":"ఒక అణు విద్యుత్ కేంద్రం {m} g (గ్రాములు) యురేనియం ఇంధనాన్ని వాడుతుంది.","sw.ex_sun":"సూర్యుని లోపల {m} g (గ్రాములు) హైడ్రోజన్ సంలీనమై (కలిసిపోయి) హీలియంగా మారుతుంది.","sw.ex_medical":"ఆసుపత్రిలోని మూసివేసిన కోబాల్ట్-60 మూలం ({m} g) క్యాన్సర్ చికిత్సకు నెమ్మదిగా గామా కిరణాలుగా శక్తిని ఇస్తుంది.","sw.ex_space":"ఒక అంతరిక్ష నౌక {m} g (గ్రాములు) ప్లూటోనియం \"అణు బ్యాటరీ\"ని మోసుకెళ్తుంది.","sw.only":"దాని ద్రవ్యరాశిలో {f} % మాత్రమే శక్తిగా మారుతుంది.","sw.idea":"అణు చర్యలో చివరి ముక్కల బరువు మొదటి కంటే కొంచెం <b>తక్కువ</b>. ఆ తప్పిపోయిన ద్రవ్యరాశి <b>శక్తి</b>గా మారుతుంది: కోల్పోయిన ప్రతి కిలోగ్రాము 90,000,000,000,000,000 J (జౌల్‌లు) ఇస్తుంది, ఎందుకంటే కాంతి చాలా వేగమైనది.","sw.lost":"కోల్పోయిన ద్రవ్యరాశి = {m} × {f} ÷ 100 = <b>{dm} g</b>: త్రాసుపై కనిపించనంత చాలా తక్కువ.","sw.lostMu":"కోల్పోయిన ద్రవ్యరాశి = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (µg: గ్రాములో పది లక్షల వంతు): త్రాసుపై కనిపించనంత చాలా తక్కువ.","sw.lostMg":"కోల్పోయిన ద్రవ్యరాశి = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (mg: గ్రాములో వెయ్యో వంతు): త్రాసుపై కనిపించనంత చాలా తక్కువ.","sw.energy":"శక్తి = kg లో కోల్పోయిన ద్రవ్యరాశి × 90,000,000,000,000,000 = సుమారు <b>{e} J</b>. బొగ్గు మండించి ఇంతే శక్తి పొందాలంటే సుమారు <b>{c} kg</b> కావాలి.","sw.safe":"అణు మూలాలను శిక్షణ పొందిన సిబ్బంది మాత్రమే మందపాటి కవచం వెనుక నుంచి నిర్వహిస్తారు.","sw.try":"ప్రయత్నించు: ఇంధన ద్రవ్యరాశి స్లైడర్‌ను రెట్టింపు చేసి, శక్తి పట్టీ రెట్టింపు అవడం చూడు.",
  "name":"కేంద్రక శక్తి (E = mc²)",
  "fsub":"విడుదలైన శక్తి = కోల్పోయిన ద్రవ్యరాశి × (కాంతి వేగం)²; c = 3 × 10⁸ m/s, కాబట్టి ప్రతి kg కు c² = 9 × 10¹⁶ J",
  "idea":"కేంద్రక విచ్ఛిత్తి (బరువైన కేంద్రకాలు విడిపోవడం), కేంద్రక సంలీనం (తేలికైనవి కలవడం)లో ఏర్పడిన వాటి ద్రవ్యరాశి మొదటిదానికంటే కొద్దిగా తక్కువ. ఆ తగ్గిన ద్రవ్యరాశి Δm శక్తిగా మారుతుంది: E = Δm c².",
  "p.m":"ఇంధన ద్రవ్యరాశి","p.frac":"శక్తిగా మారే ద్రవ్యరాశి భాగం",
  "ex.plant":"🏭 అణు విద్యుత్ కేంద్రంలో యురేనియం","ex.sun":"☀️ సూర్యునిలో హైడ్రోజన్ సంలీనం","ex.medical":"🏥 క్యాన్సర్ చికిత్సకు కోబాల్ట్-60 మూలం","ex.space":"🛰️ అంతరిక్ష నౌకలో ప్లుటోనియం బ్యాటరీ",
  "v.m":"ఇంధనం","v.frac":"మారిన భాగం","v.dm":"శక్తిగా మారిన ద్రవ్యరాశి Δm","v.E":"విడుదలైన శక్తి E","v.coal":"ఇంతే శక్తినిచ్చే బొగ్గు",
  "t1":"{m} g ఇంధనంలో {dm} ద్రవ్యరాశి మాయమై శక్తిగా మారుతుంది: E = Δm × c² = {E} J.",
  "t2":"ఇంత ఎక్కువ ఎందుకు? c² చాలా పెద్దది: ప్రతి కిలోగ్రాముకు 9 × 10¹⁶ జౌల్. ఇక్కడ అది సుమారు {coal} kg బొగ్గు మండించినంత.",
  "t3":"అడగండి: ద్రవ్యరాశి మాయమైతే నిజంగా ఏమైనా పోతుందా? (లేదు: తగ్గిన ద్రవ్యరాశి వేగవంతమైన కణాలు, వికిరణాల శక్తిగా బయటకు వెళ్తుంది; ద్రవ్యరాశి, శక్తి కలిపి నిత్యత్వం పాటిస్తాయి.)",
  "t4.plant":"రియాక్టర్‌లో ఒక న్యూట్రాన్ యురేనియం-235 కేంద్రకాన్ని రెండు చిన్న కేంద్రకాలుగా, 2–3 కొత్త న్యూట్రాన్లుగా విడగొడుతుంది; అవి మరిన్ని కేంద్రకాలను విడగొడతాయి: నియంత్రిత గొలుసు చర్య. ఆ ఉష్ణంతో నీరు మరిగి టర్బైన్‌లు తిరుగుతాయి.",
  "t4.sun":"సూర్యుడు హైడ్రోజన్‌ను హీలియంగా సంలీనం చేసి సుమారు 0.7% ద్రవ్యరాశిని శక్తిగా మారుస్తాడు. సెకనుకు సుమారు 40 లక్షల టన్నులు కోల్పోయినా ఇంకా వందల కోట్ల సంవత్సరాలు ప్రకాశిస్తాడు.",
  "t4.medical":"ఆసుపత్రులు క్యాన్సర్ చికిత్సకు మూసివేసిన కోబాల్ట్-60 మూలాలు, ఇతర వైద్య ఐసోటోపులు వాడతాయి. శక్తి నెమ్మదిగా గామా కిరణాలుగా వెలువడుతుంది; మందపాటి కవచం, శిక్షణ పొందిన సిబ్బంది అందరినీ సురక్షితంగా ఉంచుతారు.",
  "t4.space":"సూర్యుడికి దూరంగా వెళ్లే నౌకల్లో మూసివేసిన ప్లుటోనియం-238 'అణు బ్యాటరీ' ఉంటుంది: దాని నుంచి నెమ్మదిగా వచ్చే ఉష్ణం దశాబ్దాల పాటు విద్యుత్తుగా మారుతుంది.",
  "q1":"బోర్డుపై: {m} g ఇంధనం, దాని ద్రవ్యరాశిలో {frac}% శక్తిగా మారుతుంది. ఎంత శక్తి విడుదలవుతుంది? (c = 3 × 10⁸ m/s)",
  "q2":"ఒక కేంద్రక చర్యలో {dm} mg ద్రవ్యరాశి మాయమవుతుంది. ఎంత శక్తి విడుదలవుతుంది? (c = 3 × 10⁸ m/s)",
  "q3":"ఒక విద్యుత్ కేంద్రం ఇంధనం నుంచి {E} J శక్తిని విడుదల చేస్తుంది. ఎంత ద్రవ్యరాశి శక్తిగా మారింది?",
  "q4":"1 kg యురేనియం-235 విచ్ఛిత్తిలో 0.9 g ద్రవ్యరాశి శక్తిగా మారుతుంది. {m} kg యురేనియం-235 ఇచ్చే శక్తికి ఎన్ని టన్నుల బొగ్గు (kg కు 24 MJ) కావాలి?",
  "c.before":"ముందు","c.after":"తర్వాత","c.dm":"Δm (పెద్దదిగా)","c.coal":"బొగ్గు","c.scale":"శక్తి (J)"
 },
 ta:{
   "sw.bigQ":"{x} × 10¹⁵","sw.bigT":"{x} × 10¹²","sw.bigB":"{x} × 10⁹","sw.bigM":"{x} × 10⁶","sw.ex_plant":"ஓர் அணு மின் நிலையம் {m} g (கிராம்) யுரேனிய எரிபொருளைப் பயன்படுத்துகிறது.","sw.ex_sun":"சூரியனுக்குள் {m} g (கிராம்) ஹைட்ரஜன் இணைந்து ஹீலியமாக மாறுகிறது.","sw.ex_medical":"மருத்துவமனையின் மூடிய கோபால்ட்-60 மூலம் ({m} g) புற்றுநோய் சிகிச்சைக்கு மெதுவாகக் காமா கதிர்களாக ஆற்றலைத் தருகிறது.","sw.ex_space":"ஒரு விண்வெளி ஆய்வுக்கலம் {m} g (கிராம்) புளூட்டோனிய \"அணு மின்கலம்\" ஒன்றைச் சுமந்து செல்கிறது.","sw.only":"அதன் நிறையில் {f} % மட்டுமே ஆற்றலாக மாறுகிறது.","sw.idea":"அணுக்கரு வினையில் முடிவில் உள்ள துண்டுகளின் எடை தொடக்கத்தை விடச் சற்றுக் <b>குறைவு</b>. காணாமல் போன அந்த நிறை <b>ஆற்றலாக</b> மாறுகிறது: இழந்த ஒவ்வொரு கிலோகிராமும் 90,000,000,000,000,000 J (ஜூல்) தருகிறது, ஏனெனில் ஒளி மிக வேகமானது.","sw.lost":"இழந்த நிறை = {m} × {f} ÷ 100 = <b>{dm} g</b>: தராசில் தெரிய முடியாத அளவு மிகக் குறைவு.","sw.lostMu":"இழந்த நிறை = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (µg: கிராமின் பத்து லட்சத்தில் ஒரு பங்கு): தராசில் தெரிய முடியாத அளவு மிகக் குறைவு.","sw.lostMg":"இழந்த நிறை = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (mg: கிராமின் ஆயிரத்தில் ஒரு பங்கு): தராசில் தெரிய முடியாத அளவு மிகக் குறைவு.","sw.energy":"ஆற்றல் = kg இல் இழந்த நிறை × 90,000,000,000,000,000 = சுமார் <b>{e} J</b>. நிலக்கரியை எரித்து இதே ஆற்றல் பெற சுமார் <b>{c} kg</b> தேவை.","sw.safe":"அணு மூலங்களைப் பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே தடிமனான காப்புக்குப் பின்னால் இருந்து கையாளுகின்றனர்.","sw.try":"செய்து பார்: எரிபொருள் நிறை நகர்த்தியை இரு மடங்காக்கி, ஆற்றல் பட்டை இரு மடங்காவதைப் பார்.",
  "name":"அணுக்கரு ஆற்றல் (E = mc²)",
  "fsub":"வெளிப்படும் ஆற்றல் = இழந்த நிறை × (ஒளியின் வேகம்)²; c = 3 × 10⁸ m/s, எனவே ஒவ்வொரு kg க்கும் c² = 9 × 10¹⁶ J",
  "idea":"அணுக்கரு பிளவு (கனமான உட்கருக்கள் உடைதல்), அணுக்கரு இணைவு (இலேசானவை இணைதல்) ஆகியவற்றில் கிடைக்கும் விளைபொருள்களின் நிறை தொடக்கத்தை விடச் சற்றுக் குறைவு. அந்தக் குறைந்த நிறை Δm ஆற்றலாக மாறுகிறது: E = Δm c².",
  "p.m":"எரிபொருள் நிறை","p.frac":"ஆற்றலாக மாறும் நிறையின் பங்கு",
  "ex.plant":"🏭 அணு மின் நிலையத்தில் யுரேனியம்","ex.sun":"☀️ சூரியனில் ஹைட்ரஜன் இணைவு","ex.medical":"🏥 புற்றுநோய் சிகிச்சைக்கான கோபால்ட்-60 மூலம்","ex.space":"🛰️ விண்கலத்தின் புளூட்டோனியம் மின்கலம்",
  "v.m":"எரிபொருள்","v.frac":"மாறிய பங்கு","v.dm":"ஆற்றலாக மாறிய நிறை Δm","v.E":"வெளிப்படும் ஆற்றல் E","v.coal":"அதே ஆற்றல் தரும் நிலக்கரி",
  "t1":"{m} g எரிபொருளில் {dm} நிறை மறைந்து ஆற்றலாக மாறுகிறது: E = Δm × c² = {E} J.",
  "t2":"ஏன் இவ்வளவு? c² மிகப் பெரியது: ஒவ்வொரு கிலோகிராமுக்கும் 9 × 10¹⁶ ஜூல். இங்கே அது சுமார் {coal} kg நிலக்கரி எரிப்பதற்குச் சமம்.",
  "t3":"கேளுங்கள்: நிறை மறைந்தால் உண்மையில் ஏதாவது இழக்கப்படுகிறதா? (இல்லை: மறைந்த நிறை வேகமான துகள்கள், கதிர்வீச்சின் ஆற்றலாக வெளியேறுகிறது; நிறையும் ஆற்றலும் சேர்ந்து மாறாமல் இருக்கின்றன.)",
  "t4.plant":"உலையில் ஒரு நியூட்ரான் யுரேனியம்-235 உட்கருவை இரண்டு சிறிய உட்கருக்களாகவும் 2–3 புதிய நியூட்ரான்களாகவும் உடைக்கிறது; அவை மேலும் உட்கருக்களை உடைக்கின்றன: கட்டுப்படுத்தப்பட்ட தொடர்வினை. அந்த வெப்பம் நீரைக் கொதிக்க வைத்து விசையாழிகளைச் சுழற்றுகிறது.",
  "t4.sun":"சூரியன் ஹைட்ரஜனை ஹீலியமாக இணைத்து சுமார் 0.7% நிறையை ஆற்றலாக மாற்றுகிறது. ஒவ்வொரு வினாடியும் சுமார் 40 லட்சம் டன் நிறையை இழந்தாலும் இன்னும் பல நூறு கோடி ஆண்டுகள் ஒளிரும்.",
  "t4.medical":"மருத்துவமனைகள் புற்றுநோய் சிகிச்சைக்கு மூடிய கோபால்ட்-60 மூலங்களையும் பிற மருத்துவ ஐசோடோப்புகளையும் பயன்படுத்துகின்றன. ஆற்றல் மெதுவாகக் காமா கதிர்களாக வெளிவருகிறது; தடிமனான கவசமும் பயிற்சி பெற்ற பணியாளர்களும் அனைவரையும் பாதுகாக்கின்றனர்.",
  "t4.space":"சூரியனிலிருந்து தொலைவில் செல்லும் விண்கலங்களில் மூடிய புளூட்டோனியம்-238 'அணு மின்கலம்' உள்ளது: அதிலிருந்து மெதுவாக வெளிப்படும் வெப்பம் பல பத்தாண்டுகள் மின்சாரமாக மாற்றப்படுகிறது.",
  "q1":"பலகையில்: {m} g எரிபொருள், அதன் நிறையில் {frac}% ஆற்றலாக மாறுகிறது. எவ்வளவு ஆற்றல் வெளிப்படும்? (c = 3 × 10⁸ m/s)",
  "q2":"ஒரு அணுக்கரு வினையில் {dm} mg நிறை மறைகிறது. எவ்வளவு ஆற்றல் வெளிப்படும்? (c = 3 × 10⁸ m/s)",
  "q3":"ஒரு மின் நிலையம் தன் எரிபொருளிலிருந்து {E} J ஆற்றலை வெளியிடுகிறது. எவ்வளவு நிறை ஆற்றலாக மாறியது?",
  "q4":"1 kg யுரேனியம்-235 பிளவில் 0.9 g நிறை ஆற்றலாக மாறுகிறது. {m} kg யுரேனியம்-235 தரும் ஆற்றலுக்கு எத்தனை டன் நிலக்கரி (kg க்கு 24 MJ) தேவை?",
  "c.before":"முன்","c.after":"பின்","c.dm":"Δm (பெரிதாக்கியது)","c.coal":"நிலக்கரி","c.scale":"ஆற்றல் (J)"
 },
 kn:{
   "sw.bigQ":"{x} × 10¹⁵","sw.bigT":"{x} × 10¹²","sw.bigB":"{x} × 10⁹","sw.bigM":"{x} × 10⁶","sw.ex_plant":"ಒಂದು ಪರಮಾಣು ವಿದ್ಯುತ್ ಸ್ಥಾವರ {m} g (ಗ್ರಾಂ) ಯುರೇನಿಯಂ ಇಂಧನವನ್ನು ಬಳಸುತ್ತದೆ.","sw.ex_sun":"ಸೂರ್ಯನ ಒಳಗೆ {m} g (ಗ್ರಾಂ) ಹೈಡ್ರೋಜನ್ ಸಂಲಯಿಸಿ (ಸೇರಿ) ಹೀಲಿಯಂ ಆಗುತ್ತದೆ.","sw.ex_medical":"ಆಸ್ಪತ್ರೆಯ ಮುಚ್ಚಿದ ಕೋಬಾಲ್ಟ್-60 ಮೂಲ ({m} g) ಕ್ಯಾನ್ಸರ್ ಚಿಕಿತ್ಸೆಗೆ ನಿಧಾನವಾಗಿ ಗಾಮಾ ಕಿರಣಗಳಾಗಿ ಶಕ್ತಿಯನ್ನು ಕೊಡುತ್ತದೆ.","sw.ex_space":"ಒಂದು ಬಾಹ್ಯಾಕಾಶ ನೌಕೆ {m} g (ಗ್ರಾಂ) ಪ್ಲುಟೋನಿಯಂ \"ಪರಮಾಣು ಬ್ಯಾಟರಿ\"ಯನ್ನು ಹೊತ್ತೊಯ್ಯುತ್ತದೆ.","sw.only":"ಅದರ ದ್ರವ್ಯರಾಶಿಯ {f} % ಮಾತ್ರ ಶಕ್ತಿಯಾಗುತ್ತದೆ.","sw.idea":"ಪರಮಾಣು ಕ್ರಿಯೆಯಲ್ಲಿ ಕೊನೆಯ ತುಣುಕುಗಳ ತೂಕ ಆರಂಭಕ್ಕಿಂತ ಸ್ವಲ್ಪ <b>ಕಡಿಮೆ</b>. ಕಾಣೆಯಾದ ಆ ದ್ರವ್ಯರಾಶಿ <b>ಶಕ್ತಿ</b>ಯಾಗುತ್ತದೆ: ಕಳೆದುಹೋದ ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂ 90,000,000,000,000,000 J (ಜೂಲ್) ಕೊಡುತ್ತದೆ, ಏಕೆಂದರೆ ಬೆಳಕು ಅತಿ ವೇಗವಾಗಿದೆ.","sw.lost":"ಕಳೆದುಹೋದ ದ್ರವ್ಯರಾಶಿ = {m} × {f} ÷ 100 = <b>{dm} g</b>: ತಕ್ಕಡಿಯಲ್ಲಿ ಕಾಣದಷ್ಟು ತೀರಾ ಕಡಿಮೆ.","sw.lostMu":"ಕಳೆದುಹೋದ ದ್ರವ್ಯರಾಶಿ = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (µg: ಗ್ರಾಂನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ): ತಕ್ಕಡಿಯಲ್ಲಿ ಕಾಣದಷ್ಟು ತೀರಾ ಕಡಿಮೆ.","sw.lostMg":"ಕಳೆದುಹೋದ ದ್ರವ್ಯರಾಶಿ = {m} × {f} ÷ 100 = <b>{dm} g</b> = {fm} (mg: ಗ್ರಾಂನ ಸಾವಿರದ ಒಂದು ಭಾಗ): ತಕ್ಕಡಿಯಲ್ಲಿ ಕಾಣದಷ್ಟು ತೀರಾ ಕಡಿಮೆ.","sw.energy":"ಶಕ್ತಿ = kg ಯಲ್ಲಿ ಕಳೆದುಹೋದ ದ್ರವ್ಯರಾಶಿ × 90,000,000,000,000,000 = ಸುಮಾರು <b>{e} J</b>. ಕಲ್ಲಿದ್ದಲು ಸುಟ್ಟು ಇಷ್ಟೇ ಶಕ್ತಿ ಪಡೆಯಲು ಸುಮಾರು <b>{c} kg</b> ಬೇಕು.","sw.safe":"ಪರಮಾಣು ಮೂಲಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ದಪ್ಪ ರಕ್ಷಾಕವಚದ ಹಿಂದಿನಿಂದ ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಇಂಧನದ ದ್ರವ್ಯರಾಶಿ ಸ್ಲೈಡರ್ ಅನ್ನು ದುಪ್ಪಟ್ಟು ಮಾಡಿ, ಶಕ್ತಿಯ ಪಟ್ಟಿ ದುಪ್ಪಟ್ಟಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಪರಮಾಣು ಶಕ್ತಿ (E = mc²)",
  "fsub":"ಬಿಡುಗಡೆಯಾದ ಶಕ್ತಿ = ಕಳೆದುಹೋದ ದ್ರವ್ಯರಾಶಿ × (ಬೆಳಕಿನ ವೇಗ)²; c = 3 × 10⁸ m/s, ಆದ್ದರಿಂದ ಪ್ರತಿ kg ಗೆ c² = 9 × 10¹⁶ J",
  "idea":"ನ್ಯೂಕ್ಲಿಯರ್ ವಿದಳನ (ಭಾರವಾದ ನ್ಯೂಕ್ಲಿಯಸ್ ಒಡೆಯುವುದು) ಮತ್ತು ಸಂಲಯನ (ಹಗುರವಾದವು ಸೇರುವುದು) ಕ್ರಿಯೆಗಳಲ್ಲಿ ಉತ್ಪನ್ನಗಳ ದ್ರವ್ಯರಾಶಿ ಆರಂಭಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ. ಆ ಕೊರತೆಯ ದ್ರವ್ಯರಾಶಿ Δm ಶಕ್ತಿಯಾಗುತ್ತದೆ: E = Δm c².",
  "p.m":"ಇಂಧನದ ದ್ರವ್ಯರಾಶಿ","p.frac":"ಶಕ್ತಿಯಾಗುವ ದ್ರವ್ಯರಾಶಿಯ ಪಾಲು",
  "ex.plant":"🏭 ಪರಮಾಣು ವಿದ್ಯುತ್ ಸ್ಥಾವರದಲ್ಲಿ ಯುರೇನಿಯಂ","ex.sun":"☀️ ಸೂರ್ಯನಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಸಂಲಯನ","ex.medical":"🏥 ಕ್ಯಾನ್ಸರ್ ಚಿಕಿತ್ಸೆಯ ಕೋಬಾಲ್ಟ್-60 ಮೂಲ","ex.space":"🛰️ ಬಾಹ್ಯಾಕಾಶ ನೌಕೆಯ ಪ್ಲುಟೋನಿಯಂ ಬ್ಯಾಟರಿ",
  "v.m":"ಇಂಧನ","v.frac":"ಬದಲಾದ ಪಾಲು","v.dm":"ಶಕ್ತಿಯಾದ ದ್ರವ್ಯರಾಶಿ Δm","v.E":"ಬಿಡುಗಡೆಯಾದ ಶಕ್ತಿ E","v.coal":"ಅಷ್ಟೇ ಶಕ್ತಿ ನೀಡುವ ಕಲ್ಲಿದ್ದಲು",
  "t1":"{m} g ಇಂಧನದಲ್ಲಿ {dm} ದ್ರವ್ಯರಾಶಿ ಮಾಯವಾಗಿ ಶಕ್ತಿಯಾಗುತ್ತದೆ: E = Δm × c² = {E} J.",
  "t2":"ಇಷ್ಟು ಹೆಚ್ಚು ಏಕೆ? c² ತುಂಬಾ ದೊಡ್ಡದು: ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂಗೆ 9 × 10¹⁶ ಜೂಲ್. ಇಲ್ಲಿ ಅದು ಸುಮಾರು {coal} kg ಕಲ್ಲಿದ್ದಲು ಸುಡುವುದಕ್ಕೆ ಸಮ.",
  "t3":"ಕೇಳಿ: ದ್ರವ್ಯರಾಶಿ ಮಾಯವಾದರೆ ನಿಜವಾಗಿ ಏನಾದರೂ ನಷ್ಟವಾಗುತ್ತದೆಯೇ? (ಇಲ್ಲ: ಕಳೆದ ದ್ರವ್ಯರಾಶಿ ವೇಗದ ಕಣಗಳು ಮತ್ತು ವಿಕಿರಣದ ಶಕ್ತಿಯಾಗಿ ಹೊರಹೋಗುತ್ತದೆ; ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ಶಕ್ತಿ ಒಟ್ಟಾಗಿ ಸಂರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.)",
  "t4.plant":"ರಿಯಾಕ್ಟರ್‌ನಲ್ಲಿ ಒಂದು ನ್ಯೂಟ್ರಾನ್ ಯುರೇನಿಯಂ-235 ನ್ಯೂಕ್ಲಿಯಸ್ ಅನ್ನು ಎರಡು ಸಣ್ಣ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು ಮತ್ತು 2–3 ಹೊಸ ನ್ಯೂಟ್ರಾನ್‌ಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ; ಅವು ಇನ್ನಷ್ಟು ನ್ಯೂಕ್ಲಿಯಸ್ ಒಡೆಯುತ್ತವೆ: ನಿಯಂತ್ರಿತ ಸರಪಳಿ ಕ್ರಿಯೆ. ಆ ಉಷ್ಣದಿಂದ ನೀರು ಕುದಿದು ಟರ್ಬೈನ್ ತಿರುಗುತ್ತದೆ.",
  "t4.sun":"ಸೂರ್ಯ ಹೈಡ್ರೋಜನ್ ಅನ್ನು ಹೀಲಿಯಂ ಆಗಿ ಸಂಲಯಿಸಿ ಸುಮಾರು 0.7% ದ್ರವ್ಯರಾಶಿಯನ್ನು ಶಕ್ತಿಯಾಗಿಸುತ್ತಾನೆ. ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 40 ಲಕ್ಷ ಟನ್ ಕಳೆದುಕೊಂಡರೂ ಇನ್ನೂ ನೂರಾರು ಕೋಟಿ ವರ್ಷ ಬೆಳಗುತ್ತಾನೆ.",
  "t4.medical":"ಆಸ್ಪತ್ರೆಗಳು ಕ್ಯಾನ್ಸರ್ ಚಿಕಿತ್ಸೆಗೆ ಮುಚ್ಚಿದ ಕೋಬಾಲ್ಟ್-60 ಮೂಲಗಳು ಮತ್ತು ಇತರ ವೈದ್ಯಕೀಯ ಐಸೊಟೋಪ್‌ಗಳನ್ನು ಬಳಸುತ್ತವೆ. ಶಕ್ತಿ ನಿಧಾನವಾಗಿ ಗಾಮಾ ಕಿರಣಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ; ದಪ್ಪ ರಕ್ಷಾಕವಚ ಮತ್ತು ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಎಲ್ಲರನ್ನೂ ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತಾರೆ.",
  "t4.space":"ಸೂರ್ಯನಿಂದ ದೂರ ಹೋಗುವ ನೌಕೆಗಳಲ್ಲಿ ಮುಚ್ಚಿದ ಪ್ಲುಟೋನಿಯಂ-238 'ಪರಮಾಣು ಬ್ಯಾಟರಿ' ಇರುತ್ತದೆ: ಅದರಿಂದ ನಿಧಾನವಾಗಿ ಬರುವ ಉಷ್ಣ ದಶಕಗಳ ಕಾಲ ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಾಗುತ್ತದೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g ಇಂಧನ, ಅದರ ದ್ರವ್ಯರಾಶಿಯ {frac}% ಶಕ್ತಿಯಾಗುತ್ತದೆ. ಎಷ್ಟು ಶಕ್ತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ? (c = 3 × 10⁸ m/s)",
  "q2":"ಒಂದು ನ್ಯೂಕ್ಲಿಯರ್ ಕ್ರಿಯೆಯಲ್ಲಿ {dm} mg ದ್ರವ್ಯರಾಶಿ ಮಾಯವಾಗುತ್ತದೆ. ಎಷ್ಟು ಶಕ್ತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ? (c = 3 × 10⁸ m/s)",
  "q3":"ಒಂದು ವಿದ್ಯುತ್ ಸ್ಥಾವರ ತನ್ನ ಇಂಧನದಿಂದ {E} J ಶಕ್ತಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಎಷ್ಟು ದ್ರವ್ಯರಾಶಿ ಶಕ್ತಿಯಾಯಿತು?",
  "q4":"1 kg ಯುರೇನಿಯಂ-235 ವಿದಳನದಲ್ಲಿ 0.9 g ದ್ರವ್ಯರಾಶಿ ಶಕ್ತಿಯಾಗುತ್ತದೆ. {m} kg ಯುರೇನಿಯಂ-235 ನೀಡುವಷ್ಟು ಶಕ್ತಿಗೆ ಎಷ್ಟು ಟನ್ ಕಲ್ಲಿದ್ದಲು (ಪ್ರತಿ kg ಗೆ 24 MJ) ಬೇಕು?",
  "c.before":"ಮೊದಲು","c.after":"ನಂತರ","c.dm":"Δm (ದೊಡ್ಡದಾಗಿ)","c.coal":"ಕಲ್ಲಿದ್ದಲು","c.scale":"ಶಕ್ತಿ (J)"
 }
},
kw:{
  en:{law:["e = mc","e=mc","mc²","mass defect","nuclear energy","nuclear power","fission","nuclear fusion","chain reaction","nuclear reactor"],
    ex:{plant:["power plant","power station","reactor","uranium","nuclear plant"],sun:["the sun","sun's","in the sun","hydrogen","helium"],medical:["cobalt","radiotherapy","cancer","medical isotope"],space:["space probe","spacecraft","plutonium","rover","nuclear battery","satellite"]},
    param:{m:["fuel"],frac:["share"]},nb:["e = mc","e=mc","mass defect","fission","nuclear fusion","nuclear energy","nuclear power","chain reaction"],
    fis:["uranium","fission"],fus:["hydrogen","fusion"],co:["cobalt"],pu:["plutonium"]},
  es:{law:["e = mc","energía nuclear","defecto de masa","fisión","fusión nuclear","reacción en cadena","reactor nuclear","central nuclear"],
    ex:{plant:["central nuclear","central eléctrica","reactor","uranio"],sun:["el sol","del sol","hidrógeno","helio","estrella"],medical:["cobalto","radioterapia","cáncer","hospital","isótopo médico"],space:["sonda espacial","nave espacial","plutonio","róver","batería nuclear","satélite"]},
    param:{m:["combustible"],frac:["parte"]},nb:["energía nuclear","defecto de masa","fisión","fusión nuclear","central nuclear","reacción en cadena"],
    fis:["uranio","fisión"],fus:["hidrógeno","fusión nuclear"],co:["cobalto"],pu:["plutonio"]},
  hi:{law:["नाभिकीय","नाभिकीय ऊर्जा","द्रव्यमान क्षति","विखंडन","संलयन","शृंखला अभिक्रिया","परमाणु ऊर्जा","परमाणु बिजलीघर"],
    ex:{plant:["बिजलीघर","रिएक्टर","यूरेनियम","विद्युत संयंत्र"],sun:["सूर्य","सूरज","हाइड्रोजन","हीलियम","तारे"],medical:["कोबाल्ट","कैंसर","अस्पताल","विकिरण चिकित्सा"],space:["अंतरिक्ष यान","प्लूटोनियम","उपग्रह","नाभिकीय बैटरी"]},
    param:{m:["ईंधन"],frac:["भाग"]},nb:["नाभिकीय","द्रव्यमान क्षति","विखंडन","संलयन","परमाणु ऊर्जा","परमाणु बिजलीघर"],
    fis:["यूरेनियम","विखंडन"],fus:["हाइड्रोजन","संलयन"],co:["कोबाल्ट"],pu:["प्लूटोनियम"]},
  te:{law:["కేంద్రక శక్తి","కేంద్రక విచ్ఛిత్తి","కేంద్రక సంలీన","ద్రవ్యరాశి లోపం","అణు శక్తి","అణు విద్యుత్","గొలుసు చర్య"],
    ex:{plant:["విద్యుత్ కేంద్ర","రియాక్టర్","యురేనియం"],sun:["సూర్యు","హైడ్రోజన్","హీలియం","నక్షత్ర"],medical:["కోబాల్ట్","క్యాన్సర్","ఆసుపత్రి"],space:["అంతరిక్ష నౌక","ప్లుటోనియం","ఉపగ్రహ","అణు బ్యాటరీ"]},
    param:{m:["ఇంధన"],frac:["భాగం"]},nb:["కేంద్రక శక్తి","విచ్ఛిత్తి","సంలీన","ద్రవ్యరాశి లోపం","అణు శక్తి","అణు విద్యుత్","అణు బ్యాటరీ"],
    fis:["యురేనియం","విచ్ఛిత్తి"],fus:["హైడ్రోజన్","సంలీన"],co:["కోబాల్ట్"],pu:["ప్లుటోనియం"]},
  ta:{law:["அணுக்கரு ஆற்றல்","அணுக்கரு பிளவு","அணுக்கரு இணைவு","நிறை குறைபாடு","அணு ஆற்றல்","அணு மின்","தொடர்வினை"],
    ex:{plant:["மின் நிலைய","அணு உலை","யுரேனியம்"],sun:["சூரிய","ஹைட்ரஜன்","ஹீலியம்","விண்மீன்"],medical:["கோபால்ட்","புற்றுநோய்","மருத்துவமனை"],space:["விண்கல","புளூட்டோனியம்","செயற்கைக்கோள்","அணு மின்கலம்"]},
    param:{m:["எரிபொருள்"],frac:["பங்கு"]},nb:["அணுக்கரு ஆற்றல்","அணுக்கரு பிளவு","அணுக்கரு இணைவு","நிறை குறைபாடு","அணு மின்","அணு ஆற்றல்"],
    fis:["யுரேனியம்","பிளவு"],fus:["ஹைட்ரஜன்","இணைவு"],co:["கோபால்ட்"],pu:["புளூட்டோனியம்"]},
  kn:{law:["ಪರಮಾಣು ಶಕ್ತಿ","ನ್ಯೂಕ್ಲಿಯರ್ ಶಕ್ತಿ","ವಿದಳನ","ಸಂಲಯನ","ದ್ರವ್ಯರಾಶಿ ಕೊರತೆ","ಸರಪಳಿ ಕ್ರಿಯೆ","ಪರಮಾಣು ವಿದ್ಯುತ್"],
    ex:{plant:["ವಿದ್ಯುತ್ ಸ್ಥಾವರ","ರಿಯಾಕ್ಟರ್","ಯುರೇನಿಯಂ"],sun:["ಸೂರ್ಯ","ಹೈಡ್ರೋಜನ್","ಹೀಲಿಯಂ","ನಕ್ಷತ್ರ"],medical:["ಕೋಬಾಲ್ಟ್","ಕ್ಯಾನ್ಸರ್","ಆಸ್ಪತ್ರೆ"],space:["ಬಾಹ್ಯಾಕಾಶ ನೌಕೆ","ಪ್ಲುಟೋನಿಯಂ","ಉಪಗ್ರಹ","ಪರಮಾಣು ಬ್ಯಾಟರಿ"]},
    param:{m:["ಇಂಧನ"],frac:["ಪಾಲು"]},nb:["ಪರಮಾಣು ಶಕ್ತಿ","ನ್ಯೂಕ್ಲಿಯರ್","ವಿದಳನ","ಸಂಲಯನ","ದ್ರವ್ಯರಾಶಿ ಕೊರತೆ","ಪರಮಾಣು ಬ್ಯಾಟರಿ","ಪರಮಾಣು ವಿದ್ಯುತ್"],
    fis:["ಯುರೇನಿಯಂ","ವಿದಳನ"],fus:["ಹೈಡ್ರೋಜನ್","ಸಂಲಯನ"],co:["ಕೋಬಾಲ್ಟ್"],pu:["ಪ್ಲುಟೋನಿಯಂ"]}
}
});
})(window.TB);
