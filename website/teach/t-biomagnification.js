// Biomagnification & Pesticides — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='biomagnification', tx=TB.tr(ID);
// A chemical that is not broken down or passed out (DDT, methylmercury, some pesticides) builds up in fat. Each level eats many times its own mass
// of the level below, so the concentration is multiplied by about B at every step: Cₙ = C₀ × Bⁿ (C₀ in the producers, µg per kg of body mass).
const EMO={ddt:['🌿','🦐','🐟','🐟','🐟','🦅'],tuna:['🌿','🦐','🐟','🐟','🦑','🐟'],farm:['🥬','🐛','🐸','🐦','🐍','🦅'],plastic:['🌿','🦐','🐟','🐟','🐟','🦭']};
const mgkg=v=>v>=1000?fmt(v/1000,v>=10000?0:2)+' mg/kg':fmt(v,v>=100?0:v>=10?1:2)+' µg/kg';
TB.topic({
id:ID, subj:'bio', ord:51, short:'Cₙ = C₀ × Bⁿ',
hint:[],
route:[{kw:'bm',s:14}],
formula:'C<sub>n</sub> = C<sub>0</sub> × B<sup>n</sup>',
params:{ C0:{l:'p.C0',u:'µg/kg',min:0.1,max:100,step:0.1}, B:{l:'p.B',u:'×',min:1,max:20,step:0.5}, n:{l:'p.n',u:'',min:1,max:5,step:1} },
examples:[
  {id:'ddt',set:{C0:40,B:8.5,n:3}},
  {id:'tuna',set:{C0:5,B:5,n:3}},
  {id:'farm',set:{C0:50,B:4,n:3}},
  {id:'plastic',set:{C0:1,B:2,n:4}}
],
calc(p){ const C0=Math.max(0.001,+p.C0||0.001), B=Math.max(1,+p.B||1), n=clamp(Math.round(+p.n||1),1,8), L=[];
  for(let i=0;i<=n;i++) L.push(C0*Math.pow(B,i));
  return {C0,B,n,L,top:L[n],F:Math.pow(B,n)}; },
vals(p,r,ex){ return [[tx('v.C0',{x:tx(ex.id+'.bot')}),mgkg(r.C0)],[tx('p.B'),'× '+fmt(r.B)],[tx('p.n'),fmt(r.n)],[tx('v.F'),'× '+fmt(r.F,r.F<10?2:0)],[tx('v.top',{x:tx(ex.id+'.top')}),mgkg(r.top)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), Fs=fmt(r.F,r.F<10?2:0);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  const v={bot:tx(ex.id+'.bot'),top:tx(ex.id+'.top'),C0:mgkg(r.C0),B:fmt(r.B),n:r.n,chain:Array(r.n).fill(fmt(r.B)).join(' × '),F:Fs,T:mgkg(r.top)};
  out.push(S('s.'+ex.id)+' '+S('bot',v));
  out.push(S('idea'));
  out.push(S((r.n===1?'step1':'steps')+(r.B<=1?'None':''),v));
  out.push(S(r.top>=1000?'topMg':'top',v)+' '+S('f.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{b:tx(ex.id+'.bot'),C0:mgkg(r.C0),B:fmt(r.B),n:fmt(r.n),t:tx(ex.id+'.top'),C:mgkg(r.top),F:fmt(r.F,r.F<10?2:0)}),tx('t2'),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, sea=id!=='farm';
  sky(c,W,H,sea?'#0d47a1':THEME.sky2,sea?'#05214d':THEME.sky);
  if(id==='farm'){ c.fillStyle='#7cb342'; c.fillRect(0,440,560,100); c.fillStyle='#8d6e63'; for(let i=0;i<6;i++) c.fillRect(20+i*90,470,60,8); }
  else { c.fillStyle='rgba(255,255,255,0.06)'; for(let i=0;i<5;i++) c.fillRect(0,80+i*95,560,2); c.fillStyle='#4e342e'; c.fillRect(0,505,560,35); }
  if(id==='plastic'){ const cols=['#e53935','#fdd835','#1e88e5','#43a047']; for(let i=0;i<24;i++){ const x=(i*97+t*12*(i%3+1))%560, y=60+((i*53)%420)+Math.sin(t+i)*6; c.fillStyle=cols[i%4]; c.globalAlpha=0.8; c.fillRect(x,y,4+(i%3)*2,3); } c.globalAlpha=1; }
  // the chain, bottom (producers) to top (top predator); each level drawn with dots for the chemical it holds
  const nL=r.n+1, emo=EMO[id]||EMO.ddt, list=[...emo.slice(0,r.n),emo[5]], y0=470, dy=Math.min(84,400/Math.max(1,r.n)), mx=Math.log10(r.top/r.C0+1)||1;
  for(let i=0;i<nL;i++){ const y=y0-i*dy, x=130+(i%2)*120, sz=26+i*6, k=Math.log10(r.L[i]/r.C0+1)/mx, nd=clamp(Math.round(2+k*16),2,18);
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,sz+10,0,7); c.fill();
    c.font=sz+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(list[i],x,y+2);
    for(let d=0;d<nd;d++){ const a=d*2.4+t*(fin?0:0.8), rr2=sz+4; c.fillStyle=id==='plastic'?'#ff7043':'#d500f9'; c.beginPath(); c.arc(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2*0.8,2.8,0,7); c.fill(); }
    label(c,i===0?tx(id+'.bot'):i===r.n?tx(id+'.top'):tx('c.lv',{k:i}),x+(i%2?-130:130),y-10,THEME.ink,13);
    label(c,mgkg(r.L[i]),x+(i%2?-130:130),y+16,i===r.n?THEME.force:THEME.gold,13);
    if(i<r.n){ const x2=130+((i+1)%2)*120, y2=y-dy; c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(x,y-sz-8); c.lineTo(x2,y2+sz+14); c.stroke(); c.setLineDash([]);
      for(let q=0;q<3;q++){ const f=fin?0.5:((t*0.5+q/3+i*0.17)%1); c.fillStyle=id==='plastic'?'#ff7043':'#d500f9'; c.beginPath(); c.arc(x+(x2-x)*f,(y-sz-8)+((y2+sz+14)-(y-sz-8))*f,3.5,0,7); c.fill(); } } }
  label(c,tx('c.ex.'+id),280,22,THEME.ink,15);
  readout(c,['Cₙ = C₀ × Bⁿ',mgkg(r.C0)+' × '+fmt(r.B)+'^'+r.n,'= '+mgkg(r.top)+'  (× '+fmt(r.F,r.F<10?2:0)+')'],590,12);
  // right: bars on a log scale (each grid line = × 10)
  const bx=600, by=140, bw=340, bh=330;
  c.fillStyle=THEME.panel; rr(c,584,124,370,404,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText(tx('c.title'),769,144,350);
  const lo=Math.floor(Math.log10(r.C0))-1, hi=Math.max(lo+1,Math.ceil(Math.log10(r.top)+0.001)), X=v=>bx+20+(Math.log10(Math.max(v,1e-9))-lo)/(hi-lo)*(bw-40);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let e=lo;e<=hi;e++){ const x=X(Math.pow(10,e)); c.beginPath(); c.moveTo(x,by+16); c.lineTo(x,by+bh-24); c.stroke(); }
  c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.fillText(tx('c.log'),769,by+bh-8,340);
  const g=fin?1:clamp((t%7)/3,0,1), rh=Math.min(54,(bh-60)/nL);
  for(let i=0;i<nL;i++){ const y=by+bh-40-(i+1)*rh, w=Math.max(4,(X(r.L[i])-bx-20)*g);
    c.fillStyle=i===r.n?THEME.force:i===0?THEME.good:THEME.vel; rr(c,bx+20,y,w,rh-10,Math.min(5,w/2)); c.fill();
    c.fillStyle=THEME.ink; c.font='800 11px '+CF; c.textAlign='left'; c.fillText(i===0?tx(id+'.bot'):i===r.n?tx(id+'.top'):tx('c.lv',{k:i}),bx+24,y-2,300); }
},
problems(p,r,ex){
  const b=tx(ex.id+'.bot'), tp=tx(ex.id+'.top');
  const cur={from:true,q:tx('q1',{b,C0:mgkg(r.C0),B:fmt(r.B),n:fmt(r.n),t:tp}),steps:[`Bⁿ = ${fmt(r.B)}^${r.n} = ${fmt(r.F,r.F<10?2:0)}`,`C = ${mgkg(r.C0)} × ${fmt(r.F,r.F<10?2:0)} = ${mgkg(r.top)}`],ans:tx('a1',{C:mgkg(r.top),F:fmt(r.F,r.F<10?2:0)})};
  const c2=pick([2,4,5,8]), n2=pick([2,3,4]), v2=c2*Math.pow(10,n2);
  const q2={q:tx('q2',{c:c2,n:n2}),steps:[`10^${n2} = ${fmt(Math.pow(10,n2))}`,`${c2} × ${fmt(Math.pow(10,n2))} = ${fmt(v2)} µg/kg = ${fmt(v2/1000)} mg/kg`],ans:fmt(v2/1000)+' mg/kg'};
  const B3=pick([2,3,4,5]), lo3=pick([0.02,0.05,0.1]), hi3=lo3*B3*B3*B3;
  const q3={q:tx('q3',{a:fmt(lo3),b:fmt(hi3)}),steps:[`${fmt(hi3)} ÷ ${fmt(lo3)} = ${B3*B3*B3}`,`B³ = ${B3*B3*B3} → B = ${B3}`],ans:tx('a3',{F:B3*B3*B3,B:B3})};
  const r4=pick([200,400,800]), p4=pick([50,75]);
  const q4={q:tx('q4',{r:r4,p:p4}),steps:[`100 % − ${p4} % = ${100-p4} %`,`${r4} × ${100-p4} % = ${r4*(100-p4)/100} µg/kg`],ans:r4*(100-p4)/100+' µg/kg'};
  return [cur,q2,q3,q4];
},
// "40 µg/kg" or "0.04 mg/kg" → C₀; "× 8.5" / "8.5 times each step" → B; "3 steps / levels" → n
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase().replace(/×/g,' x '), K=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind==='used') return; const a=aft(n), b=raw.slice(Math.max(0,n.at-3),n.at);
    if(/^(µg|μg|ug|micro)/.test(a)){ setP('C0',n.v); n.kind='used'; return; }
    if(/^(mg|milli)/.test(a)){ setP('C0',n.v*1000,tx('und.mg',{a:fmt(n.v),b:fmt(n.v*1000)})); n.kind='used'; return; }
    if(st(a,K.timw)||/x\s*$/.test(b)){ setP('B',n.v); n.kind='used'; return; }
    if(st(a,K.lvw)){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","biomagnification of ddt: plankton have 40 µg/kg, × 8.5 at each step, 3 steps up to fish-eating birds","ddt",{"C0":40,"B":8.5,"n":3}],
  ["en","mercury in tuna: plankton 5 µg/kg, 5 times at each step, 3 levels, biomagnification","tuna",{"C0":5,"B":5,"n":3}],
  ["en","pesticide on farm vegetables, biomagnification: 50 µg/kg in the crop, 4 times each step, 3 steps up to a hawk","farm",{"C0":50,"B":4,"n":3}],
  ["en","microplastic in the ocean and biomagnification: 1 µg/kg in plankton, 2 times per step, 4 steps","plastic",{"C0":1,"B":2,"n":4}],
  ["es","biomagnificación del mercurio en el atún: plancton 5 µg/kg, 5 veces en cada paso, 3 niveles","tuna",{"C0":5,"B":5,"n":3}],
  ["hi","डीडीटी का जैव आवर्धन: प्लवक में 40 µg/kg, हर स्तर पर 8.5 गुना, 3 स्तर","ddt",{"C0":40,"B":8.5,"n":3}],
  ["te","పొలంలో పురుగుమందు జైవిక ఆవర్ధనం: పంటలో 50 µg/kg, ప్రతి దశకు 4 రెట్లు, 3 దశలు","farm",{"C0":50,"B":4,"n":3}],
  ["ta","கடலில் நுண் நெகிழி உயிரியல் பெருக்கம்: 1 µg/kg, ஒவ்வொரு நிலைக்கும் 2 மடங்கு, 4 நிலைகள்","plastic",{"C0":1,"B":2,"n":4}],
  ["kn","ಟ್ಯೂನಾ ಮೀನಿನಲ್ಲಿ ಪಾದರಸ, ಜೈವಿಕ ವರ್ಧನೆ: 5 µg/kg, ಪ್ರತಿ ಹಂತಕ್ಕೆ 5 ಪಟ್ಟು, 3 ಹಂತಗಳು","tuna",{"C0":5,"B":5,"n":3}]
],
i18n:{
 en:{
  "sw.s.ddt":"A lake was sprayed with DDT (an old insect poison).","sw.s.tuna":"Mercury (a poisonous metal) gets into the ocean.","sw.s.farm":"A farm sprays a pesticide (a bug poison) on its crops.","sw.s.plastic":"Tiny bits of plastic float in the ocean.","sw.bot":"The {bot} at the bottom of the food chain hold {C0} (µg/kg: millionths of a gram in each kilogram of body).","sw.idea":"Some poisons are not broken down or passed out: they stay in body fat. Each animal eats lots of the one below it, so the poison <b>builds up</b> at every step up a food chain (<b>biomagnification</b>).","sw.step1":"Here it grows {B} times at each step, and there is 1 step: <b>{F} times</b>.","sw.step1None":"Here it grows {B} times at each step, and there is 1 step: <b>{F} times</b> (no build-up at all).","sw.steps":"Here it grows {B} times at each step, and there are {n} steps: {chain} = <b>{F} times</b>.","sw.stepsNone":"Here it grows {B} times at each step, and there are {n} steps: {chain} = <b>{F} times</b> (no build-up at all).","sw.top":"So the {top} at the top holds {C0} × {F} = <b>{T}</b>.","sw.topMg":"So the {top} at the top holds {C0} × {F} = <b>{T}</b> (mg: 1 mg = 1000 µg).","sw.f.ddt":"DDT made eagles' eggshells thin, so fewer chicks hatched.","sw.f.tuna":"Big, long-lived fish hold the most, so health advice says to choose smaller fish more often.","sw.f.farm":"Wash vegetables well under running water to remove surface residue.","sw.f.plastic":"Using less throw-away plastic keeps it out of the sea.","sw.try":"Try it: add one more step with the \"steps up the chain\" slider and watch the red number at the top jump.",
  "name":"Biomagnification & Pesticides",
  "fsub":"C₀ = concentration in the producers (µg per kg), B = how many times it grows at each step of the food chain, n = number of steps up",
  "idea":"Some chemicals, such as DDT, mercury and some pesticides, are not broken down or passed out: they stay in the body's fat. Each animal eats many times its own mass of food in its life, so the chemical builds up, and its concentration is multiplied at every step up a food chain.",
  "p.C0":"in producers C₀","p.B":"increase per step B","p.n":"steps up the chain n",
  "ex.ddt":"🦅 DDT in fish-eating birds","ex.tuna":"🐟 Mercury in tuna","ex.farm":"🥬 Pesticide on farm vegetables","ex.plastic":"🧴 Plastic in the ocean",
  "ddt.bot":"plankton","ddt.top":"fish-eating bird","tuna.bot":"plankton","tuna.top":"tuna","farm.bot":"crop plants","farm.top":"hawk","plastic.bot":"plankton","plastic.top":"seal",
  "v.C0":"in {x}","v.F":"magnified by Bⁿ","v.top":"in the {x}",
  "t1":"{b} hold {C0}. Multiplied by {B} at each of {n} steps, the {t} ends up with {C}: {F} times as much.",
  "t2":"Why: the chemical dissolves in fat, not in water, so it is not excreted. A predator eats many prey over its life and keeps almost all their chemical, so it concentrates at each level.",
  "t3.ddt":"DDT was widely sprayed in the mid-1900s. It made the eggshells of fish-eating birds such as eagles, ospreys and pelicans thin, so fewer chicks hatched. After many countries stopped its farm use, many of these birds recovered.",
  "t3.tuna":"Mercury from natural sources and from burning coal becomes methylmercury in water and builds up in big, long-lived fish such as tuna and swordfish. Health advice suggests choosing smaller fish more often, especially for young children and during pregnancy.",
  "t3.farm":"Pesticides protect crops, but residues can stay on vegetables and spread into soil and water, where they move up to birds of prey. Washing vegetables well under running water removes much of the surface residue; farmers should follow the label on dose and waiting time before harvest.",
  "t3.plastic":"Plastic breaks into tiny pieces (microplastics) that plankton and fish swallow. Scientists are still measuring how much builds up, but chemicals stuck to the plastic can pass up the food chain. Using less single-use plastic and disposing of it properly keeps it out of the sea.",
  "t4.ddt":"Ask: why are eagles affected more than the small fish they eat? Add one more step (n): what happens to the top level?",
  "t4.tuna":"Ask: a small sardine and a big tuna live in the same sea. Why does the tuna hold much more mercury?",
  "t4.farm":"Ask: which is safer to wash off, a residue on the surface or a chemical inside an animal's fat? Why?",
  "t4.plastic":"Ask: what plastic do we use once and throw away? How could it reach a seal?",
  "q1":"On the board: {b} hold {C0}; the concentration grows {B} times at each of {n} steps up to the {t}. Find the concentration in the {t}.",
  "a1":"{C} ({F} times the producers)",
  "q2":"Plankton in a lake hold {c} µg/kg of a pesticide. It grows 10 times at each of {n} steps up the food chain. Find the concentration at the top in mg/kg (1 mg = 1000 µg).",
  "q3":"Plankton hold {a} mg/kg of DDT and a fish-eating bird 3 steps above holds {b} mg/kg. Find the total magnification and the increase B at each step.",
  "a3":"× {F} in all; B = {B} per step",
  "q4":"Spinach has {r} µg/kg of a pesticide residue on its surface. Washing well under running water removes {p} % of it. How much is left?",
  "und.mg":"{a} mg/kg = {b} µg/kg",
  "c.ex.ddt":"lake: plankton to fish-eating bird","c.ex.tuna":"ocean: plankton to tuna","c.ex.farm":"farm: crop to hawk","c.ex.plastic":"ocean: microplastics up the chain",
  "c.lv":"level {k}","c.title":"concentration at each level","c.log":"each grid line = 10 times more"
 },
 es:{
  "sw.s.ddt":"Un lago se fumigó con DDT (un antiguo veneno para insectos).","sw.s.tuna":"El mercurio (un metal venenoso) llega al océano.","sw.s.farm":"Una granja fumiga sus cultivos con un plaguicida (un veneno para bichos).","sw.s.plastic":"Trocitos diminutos de plástico flotan en el océano.","sw.bot":"En la base de la cadena alimentaria hay {C0} en {bot} (µg/kg: millonésimas de gramo en cada kilogramo de cuerpo).","sw.idea":"Algunos venenos no se descomponen ni se expulsan: se quedan en la grasa del cuerpo. Cada animal come mucho del que está debajo, así que el veneno <b>se acumula</b> en cada paso hacia arriba de la cadena alimentaria (<b>biomagnificación</b>).","sw.step1":"Aquí se multiplica por {B} en cada paso, y hay 1 paso: <b>{F} veces</b>.","sw.step1None":"Aquí se multiplica por {B} en cada paso, y hay 1 paso: <b>{F} veces</b> (no se acumula nada).","sw.steps":"Aquí se multiplica por {B} en cada paso, y hay {n} pasos: {chain} = <b>{F} veces</b>.","sw.stepsNone":"Aquí se multiplica por {B} en cada paso, y hay {n} pasos: {chain} = <b>{F} veces</b> (no se acumula nada).","sw.top":"Así que arriba del todo ({top}) hay {C0} × {F} = <b>{T}</b>.","sw.topMg":"Así que arriba del todo ({top}) hay {C0} × {F} = <b>{T}</b> (mg: 1 mg = 1000 µg).","sw.f.ddt":"El DDT hizo que los huevos de las águilas tuvieran la cáscara fina, así que nacieron menos polluelos.","sw.f.tuna":"Los peces grandes que viven muchos años son los que más tienen, por eso los consejos de salud dicen que se elijan peces más pequeños más a menudo.","sw.f.farm":"Lava bien las verduras con agua corriente para quitar los restos de la superficie.","sw.f.plastic":"Usar menos plástico de usar y tirar lo mantiene fuera del mar.","sw.try":"Pruébalo: añade un paso más con el control \"pasos en la cadena\" y mira cómo salta el número rojo de arriba.",
  "name":"Biomagnificación y plaguicidas",
  "fsub":"C₀ = concentración en los productores (µg por kg), B = cuántas veces aumenta en cada paso de la cadena alimentaria, n = número de pasos hacia arriba",
  "idea":"Algunas sustancias, como el DDT, el mercurio y ciertos plaguicidas, no se descomponen ni se eliminan: se quedan en la grasa del cuerpo. Cada animal come a lo largo de su vida muchas veces su propia masa, así que la sustancia se acumula y su concentración se multiplica en cada paso de la cadena alimentaria.",
  "p.C0":"en los productores C₀","p.B":"aumento por paso B","p.n":"pasos en la cadena n",
  "ex.ddt":"🦅 DDT en aves que comen peces","ex.tuna":"🐟 Mercurio en el atún","ex.farm":"🥬 Plaguicida en verduras de la granja","ex.plastic":"🧴 Plástico en el océano",
  "ddt.bot":"el plancton","ddt.top":"ave pescadora","tuna.bot":"el plancton","tuna.top":"atún","farm.bot":"los cultivos","farm.top":"halcón","plastic.bot":"el plancton","plastic.top":"foca",
  "v.C0":"en {x}","v.F":"aumento total Bⁿ","v.top":"en: {x}",
  "t1":"{b} tiene {C0}. Multiplicado por {B} en cada uno de los {n} pasos, el {t} acaba con {C}: {F} veces más.",
  "t2":"Por qué: la sustancia se disuelve en grasa, no en agua, así que no se elimina. Un depredador come muchas presas a lo largo de su vida y conserva casi toda su sustancia, así que se concentra en cada nivel.",
  "t3.ddt":"El DDT se fumigó mucho a mediados del siglo XX. Adelgazó la cáscara de los huevos de aves que comen peces, como águilas, águilas pescadoras y pelícanos, y nacieron menos crías. Cuando muchos países dejaron de usarlo en el campo, muchas de esas aves se recuperaron.",
  "t3.tuna":"El mercurio de fuentes naturales y de quemar carbón se convierte en metilmercurio en el agua y se acumula en peces grandes y longevos como el atún y el pez espada. Las recomendaciones de salud aconsejan elegir más a menudo peces pequeños, sobre todo para niños pequeños y durante el embarazo.",
  "t3.farm":"Los plaguicidas protegen los cultivos, pero sus restos pueden quedar en las verduras y pasar al suelo y al agua, desde donde suben hasta las aves rapaces. Lavar bien las verduras con agua corriente elimina gran parte de los restos de la superficie; los agricultores deben seguir la etiqueta en la dosis y el plazo antes de cosechar.",
  "t3.plastic":"El plástico se rompe en trocitos (microplásticos) que tragan el plancton y los peces. Los científicos aún miden cuánto se acumula, pero las sustancias pegadas al plástico pueden subir por la cadena alimentaria. Usar menos plástico de un solo uso y desecharlo bien lo mantiene fuera del mar.",
  "t4.ddt":"Pregunta: ¿por qué afecta más a las águilas que a los peces pequeños que comen? Añade un paso más (n): ¿qué le pasa al nivel superior?",
  "t4.tuna":"Pregunta: una sardina pequeña y un atún grande viven en el mismo mar. ¿Por qué el atún tiene mucho más mercurio?",
  "t4.farm":"Pregunta: ¿qué es más fácil de quitar lavando, un resto en la superficie o una sustancia dentro de la grasa de un animal? ¿Por qué?",
  "t4.plastic":"Pregunta: ¿qué plástico usamos una vez y tiramos? ¿Cómo podría llegar hasta una foca?",
  "q1":"En la pizarra: {b} tiene {C0}; la concentración aumenta {B} veces en cada uno de los {n} pasos hasta el {t}. Halla la concentración en el {t}.",
  "a1":"{C} ({F} veces la de los productores)",
  "q2":"El plancton de un lago tiene {c} µg/kg de un plaguicida. Aumenta 10 veces en cada uno de los {n} pasos de la cadena. Halla la concentración en la cima en mg/kg (1 mg = 1000 µg).",
  "q3":"El plancton tiene {a} mg/kg de DDT y un ave pescadora 3 pasos más arriba tiene {b} mg/kg. Halla el aumento total y el aumento B en cada paso.",
  "a3":"× {F} en total; B = {B} por paso",
  "q4":"Unas espinacas tienen {r} µg/kg de restos de plaguicida en la superficie. Lavarlas bien con agua corriente elimina el {p} %. ¿Cuánto queda?",
  "und.mg":"{a} mg/kg = {b} µg/kg",
  "c.ex.ddt":"lago: del plancton al ave pescadora","c.ex.tuna":"océano: del plancton al atún","c.ex.farm":"granja: del cultivo al halcón","c.ex.plastic":"océano: microplásticos por la cadena",
  "c.lv":"nivel {k}","c.title":"concentración en cada nivel","c.log":"cada línea = 10 veces más"
 },
 hi:{
  "sw.s.ddt":"एक झील पर DDT (कीड़ों का एक पुराना ज़हर) छिड़का गया।","sw.s.tuna":"पारा (एक ज़हरीली धातु) समुद्र में पहुँच जाता है।","sw.s.farm":"एक खेत में फसलों पर कीटनाशक (कीड़े मारने वाला ज़हर) छिड़का जाता है।","sw.s.plastic":"प्लास्टिक के नन्हे टुकड़े समुद्र में तैरते हैं।","sw.bot":"खाद्य शृंखला में सबसे नीचे के जीवों ({bot}) के शरीर में {C0} होता है (µg/kg: शरीर के हर किलोग्राम में ग्राम का दस लाखवाँ भाग)।","sw.idea":"कुछ ज़हर न टूटते हैं, न बाहर निकलते हैं: वे शरीर की चर्बी में रह जाते हैं। हर जानवर अपने से नीचे वाले जीव को बहुत ज़्यादा खाता है, इसलिए खाद्य शृंखला में हर कदम ऊपर ज़हर <b>जमा होता जाता है</b> (<b>जैव आवर्धन</b>)।","sw.step1":"यहाँ हर चरण पर यह {B} गुना बढ़ता है, और 1 चरण है: <b>{F} गुना</b>।","sw.step1None":"यहाँ हर चरण पर यह {B} गुना बढ़ता है, और 1 चरण है: <b>{F} गुना</b> (बिलकुल जमाव नहीं)।","sw.steps":"यहाँ हर चरण पर यह {B} गुना बढ़ता है, और {n} चरण हैं: {chain} = <b>{F} गुना</b>।","sw.stepsNone":"यहाँ हर चरण पर यह {B} गुना बढ़ता है, और {n} चरण हैं: {chain} = <b>{F} गुना</b> (बिलकुल जमाव नहीं)।","sw.top":"तो सबसे ऊपर के जीव ({top}) के शरीर में {C0} × {F} = <b>{T}</b> होता है।","sw.topMg":"तो सबसे ऊपर के जीव ({top}) के शरीर में {C0} × {F} = <b>{T}</b> होता है (mg: 1 mg = 1000 µg)।","sw.f.ddt":"DDT से गरुड़ों के अंडों के छिलके पतले हो गए, इसलिए कम चूज़े निकले।","sw.f.tuna":"लंबे समय तक जीने वाली बड़ी मछलियों में सबसे ज़्यादा होता है, इसलिए स्वास्थ्य सलाह है कि छोटी मछलियाँ ज़्यादा बार चुनें।","sw.f.farm":"सतह पर बचे अंश हटाने के लिए सब्ज़ियों को बहते पानी में अच्छी तरह धोएँ।","sw.f.plastic":"इस्तेमाल करके फेंकने वाला प्लास्टिक कम इस्तेमाल करने से वह समुद्र से दूर रहता है।","sw.try":"करके देखिए: \"शृंखला में चरण\" स्लाइडर से एक चरण और जोड़िए और ऊपर की लाल संख्या को उछलते देखिए।",
  "name":"जैव आवर्धन और कीटनाशक",
  "fsub":"C₀ = उत्पादकों में सांद्रता (µg प्रति kg), B = आहार शृंखला के हर चरण पर कितने गुना बढ़ती है, n = ऊपर के चरणों की संख्या",
  "idea":"डीडीटी, पारा और कुछ कीटनाशक जैसे रसायन न टूटते हैं न शरीर से बाहर निकलते हैं: वे शरीर की वसा में रह जाते हैं। हर जीव जीवन भर अपने द्रव्यमान से कई गुना भोजन खाता है, इसलिए रसायन जमा होता जाता है और आहार शृंखला के हर चरण पर उसकी सांद्रता कई गुना हो जाती है।",
  "p.C0":"उत्पादकों में C₀","p.B":"हर चरण पर वृद्धि B","p.n":"शृंखला में चरण n",
  "ex.ddt":"🦅 मछली खाने वाले पक्षियों में डीडीटी","ex.tuna":"🐟 टूना में पारा","ex.farm":"🥬 खेत की सब्ज़ियों पर कीटनाशक","ex.plastic":"🧴 समुद्र में प्लास्टिक",
  "ddt.bot":"प्लवक","ddt.top":"मछलीखोर पक्षी","tuna.bot":"प्लवक","tuna.top":"टूना","farm.bot":"फसल के पौधे","farm.top":"बाज़","plastic.bot":"प्लवक","plastic.top":"सील",
  "v.C0":"{x} में","v.F":"कुल आवर्धन Bⁿ","v.top":"{x} में",
  "t1":"{b} में {C0} है। {n} चरणों में हर बार {B} गुना होकर {t} में {C} हो जाता है: {F} गुना।",
  "t2":"क्यों: रसायन पानी में नहीं, वसा में घुलता है, इसलिए उत्सर्जित नहीं होता। एक शिकारी जीवन भर अनेक शिकार खाता है और उनका लगभग सारा रसायन रख लेता है, इसलिए हर स्तर पर वह सांद्र होता जाता है।",
  "t3.ddt":"बीसवीं सदी के मध्य में डीडीटी का बहुत छिड़काव हुआ। इससे चील, मछलीमार और हवासील जैसे मछली खाने वाले पक्षियों के अंडों के छिलके पतले हो गए और कम बच्चे निकले। कई देशों में खेती में इसका उपयोग बंद होने के बाद इनमें से कई पक्षी फिर बढ़े।",
  "t3.tuna":"प्राकृतिक स्रोतों और कोयला जलाने से निकला पारा पानी में मिथाइल-पारा बनकर टूना और स्वोर्डफ़िश जैसी बड़ी, लंबी उम्र वाली मछलियों में जमा होता है। स्वास्थ्य सलाह कहती है कि छोटी मछलियाँ अधिक चुनें, ख़ासकर छोटे बच्चों और गर्भावस्था में।",
  "t3.farm":"कीटनाशक फसलों की रक्षा करते हैं, पर उनके अवशेष सब्ज़ियों पर रह सकते हैं और मिट्टी व पानी में फैलकर शिकारी पक्षियों तक पहुँचते हैं। सब्ज़ियाँ बहते पानी में अच्छी तरह धोने से सतह के अधिकांश अवशेष हटते हैं; किसानों को मात्रा और कटाई से पहले की प्रतीक्षा अवधि के लिए लेबल का पालन करना चाहिए।",
  "t3.plastic":"प्लास्टिक टूटकर बहुत छोटे टुकड़े (सूक्ष्म प्लास्टिक) बनता है जिन्हें प्लवक और मछलियाँ निगल लेती हैं। वैज्ञानिक अभी माप रहे हैं कि कितना जमा होता है, पर प्लास्टिक से चिपके रसायन आहार शृंखला में ऊपर जा सकते हैं। एक बार उपयोग वाला प्लास्टिक कम करना और उसे ठीक से फेंकना उसे समुद्र से दूर रखता है।",
  "t4.ddt":"पूछिए: चील पर असर उन छोटी मछलियों से अधिक क्यों होता है जिन्हें वह खाती है? एक चरण (n) और जोड़िए: सबसे ऊपर के स्तर का क्या होता है?",
  "t4.tuna":"पूछिए: एक छोटी सार्डिन और एक बड़ी टूना एक ही समुद्र में रहती हैं। टूना में बहुत अधिक पारा क्यों होता है?",
  "t4.farm":"पूछिए: धोकर क्या हटाना आसान है, सतह का अवशेष या जानवर की वसा के अंदर का रसायन? क्यों?",
  "t4.plastic":"पूछिए: कौन-सा प्लास्टिक हम एक बार उपयोग करके फेंक देते हैं? वह सील तक कैसे पहुँच सकता है?",
  "q1":"बोर्ड पर: {b} में {C0}; {t} तक के {n} चरणों में हर बार सांद्रता {B} गुना होती है। {t} में सांद्रता ज्ञात कीजिए।",
  "a1":"{C} (उत्पादकों का {F} गुना)",
  "q2":"एक झील के प्लवक में किसी कीटनाशक की {c} µg/kg मात्रा है। आहार शृंखला के {n} चरणों में हर बार यह 10 गुना होती है। सबसे ऊपर सांद्रता mg/kg में ज्ञात कीजिए (1 mg = 1000 µg)।",
  "q3":"प्लवक में {a} mg/kg डीडीटी है और 3 चरण ऊपर एक मछलीखोर पक्षी में {b} mg/kg। कुल आवर्धन और हर चरण पर वृद्धि B ज्ञात कीजिए।",
  "a3":"कुल × {F}; हर चरण पर B = {B}",
  "q4":"पालक की सतह पर कीटनाशक का {r} µg/kg अवशेष है। बहते पानी में अच्छी तरह धोने से उसका {p} % हट जाता है। कितना बचता है?",
  "und.mg":"{a} mg/kg = {b} µg/kg",
  "c.ex.ddt":"झील: प्लवक से मछलीखोर पक्षी तक","c.ex.tuna":"समुद्र: प्लवक से टूना तक","c.ex.farm":"खेत: फसल से बाज़ तक","c.ex.plastic":"समुद्र: शृंखला में सूक्ष्म प्लास्टिक",
  "c.lv":"स्तर {k}","c.title":"हर स्तर पर सांद्रता","c.log":"हर रेखा = 10 गुना अधिक"
 },
 te:{
  "sw.s.ddt":"ఒక సరస్సుపై DDT (కీటకాలను చంపే ఒక పాత విషం) చల్లారు.","sw.s.tuna":"పాదరసం (ఒక విషపూరిత లోహం) సముద్రంలోకి చేరుతుంది.","sw.s.farm":"ఒక పొలంలో పంటలపై పురుగుమందు (పురుగులను చంపే విషం) చల్లుతారు.","sw.s.plastic":"ప్లాస్టిక్ చిన్న చిన్న ముక్కలు సముద్రంలో తేలుతున్నాయి.","sw.bot":"ఆహార గొలుసు అడుగున ఉన్న జీవుల ({bot}) శరీరంలో {C0} ఉంటుంది (µg/kg: శరీరంలోని ప్రతి కిలోగ్రాములో గ్రాములో పది లక్షలవ వంతులు).","sw.idea":"కొన్ని విషాలు విచ్ఛిన్నం కావు, బయటికీ పోవు: అవి శరీరంలోని కొవ్వులో ఉండిపోతాయి. ప్రతి జంతువు తనకంటే కింది జీవిని చాలా ఎక్కువగా తింటుంది, కాబట్టి ఆహార గొలుసులో ప్రతి మెట్టు పైకి విషం <b>పేరుకుపోతుంది</b> (<b>జైవిక ఆవర్ధనం</b>).","sw.step1":"ఇక్కడ ప్రతి దశలో అది {B} రెట్లు పెరుగుతుంది, 1 దశ ఉంది: <b>{F} రెట్లు</b>.","sw.step1None":"ఇక్కడ ప్రతి దశలో అది {B} రెట్లు పెరుగుతుంది, 1 దశ ఉంది: <b>{F} రెట్లు</b> (అసలు పేరుకుపోవడం లేదు).","sw.steps":"ఇక్కడ ప్రతి దశలో అది {B} రెట్లు పెరుగుతుంది, {n} దశలు ఉన్నాయి: {chain} = <b>{F} రెట్లు</b>.","sw.stepsNone":"ఇక్కడ ప్రతి దశలో అది {B} రెట్లు పెరుగుతుంది, {n} దశలు ఉన్నాయి: {chain} = <b>{F} రెట్లు</b> (అసలు పేరుకుపోవడం లేదు).","sw.top":"కాబట్టి అన్నిటికంటే పైన ఉన్న జీవి ({top}) శరీరంలో {C0} × {F} = <b>{T}</b> ఉంటుంది.","sw.topMg":"కాబట్టి అన్నిటికంటే పైన ఉన్న జీవి ({top}) శరీరంలో {C0} × {F} = <b>{T}</b> ఉంటుంది (mg: 1 mg = 1000 µg).","sw.f.ddt":"DDT వల్ల గద్దల గుడ్ల పెంకులు పలచబడ్డాయి, కాబట్టి తక్కువ పిల్లలు పొదిగాయి.","sw.f.tuna":"ఎక్కువ కాలం బతికే పెద్ద చేపల్లో అన్నిటికంటే ఎక్కువ ఉంటుంది, అందుకే చిన్న చేపలను ఎక్కువసార్లు ఎంచుకోమని ఆరోగ్య సలహా చెబుతుంది.","sw.f.farm":"పైన మిగిలిన అవశేషాలు పోవడానికి కూరగాయలను పారే నీటిలో బాగా కడగండి.","sw.f.plastic":"వాడి పారేసే ప్లాస్టిక్‌ను తక్కువగా వాడితే అది సముద్రంలోకి చేరదు.","sw.try":"ప్రయత్నించండి: \"గొలుసులో దశలు\" స్లైడర్‌తో ఇంకో దశను కలిపి, పైన ఉన్న ఎరుపు సంఖ్య ఎగరడం చూడండి.",
  "name":"జైవిక ఆవర్ధనం, పురుగుమందులు",
  "fsub":"C₀ = ఉత్పత్తిదారులలో గాఢత (kg కి µg), B = ఆహార గొలుసులో ప్రతి దశకు ఎన్ని రెట్లు పెరుగుతుంది, n = పైకి దశల సంఖ్య",
  "idea":"డీడీటీ, పాదరసం, కొన్ని పురుగుమందుల వంటి రసాయనాలు విచ్ఛిన్నం కావు, శరీరం నుండి బయటికి పోవు: శరీర కొవ్వులో నిలిచిపోతాయి. ప్రతి జంతువు జీవితకాలంలో తన ద్రవ్యరాశికి ఎన్నో రెట్లు ఆహారం తింటుంది, కాబట్టి రసాయనం పేరుకుపోతుంది, ఆహార గొలుసులో ప్రతి దశకు దాని గాఢత రెట్టింపవుతుంది.",
  "p.C0":"ఉత్పత్తిదారులలో C₀","p.B":"ప్రతి దశ పెరుగుదల B","p.n":"గొలుసులో దశలు n",
  "ex.ddt":"🦅 చేపలు తినే పక్షుల్లో డీడీటీ","ex.tuna":"🐟 ట్యూనాలో పాదరసం","ex.farm":"🥬 పొలం కూరగాయలపై పురుగుమందు","ex.plastic":"🧴 సముద్రంలో ప్లాస్టిక్",
  "ddt.bot":"ప్లవకాలు","ddt.top":"చేపలు తినే పక్షి","tuna.bot":"ప్లవకాలు","tuna.top":"ట్యూనా","farm.bot":"పంట మొక్కలు","farm.top":"డేగ","plastic.bot":"ప్లవకాలు","plastic.top":"సీల్",
  "v.C0":"{x} లో","v.F":"మొత్తం ఆవర్ధనం Bⁿ","v.top":"{x} లో",
  "t1":"{b} లో {C0} ఉంది. {n} దశల్లో ప్రతిసారి {B} రెట్లు అయి {t} లో {C} అవుతుంది: {F} రెట్లు.",
  "t2":"ఎందుకు: రసాయనం నీటిలో కాదు, కొవ్వులో కరుగుతుంది, కాబట్టి విసర్జన కాదు. ఒక వేటాడే జీవి జీవితకాలంలో ఎన్నో ఎరలను తిని వాటి రసాయనాన్ని దాదాపు మొత్తం నిలుపుకుంటుంది, కాబట్టి ప్రతి స్థాయిలో అది గాఢమవుతుంది.",
  "t3.ddt":"ఇరవయ్యో శతాబ్దం మధ్యలో డీడీటీని విస్తృతంగా పిచికారీ చేశారు. దీనివల్ల గద్దలు, మత్స్యగద్దలు, గూడబాతుల వంటి చేపలు తినే పక్షుల గుడ్ల పెంకులు పలుచబడి, తక్కువ పిల్లలు పుట్టాయి. చాలా దేశాలు వ్యవసాయంలో దాని వాడకం ఆపిన తర్వాత ఈ పక్షుల్లో చాలా తిరిగి పెరిగాయి.",
  "t3.tuna":"సహజ వనరుల నుండి, బొగ్గు మండించడం నుండి వచ్చే పాదరసం నీటిలో మిథైల్ పాదరసంగా మారి ట్యూనా, కత్తి చేప వంటి పెద్ద, ఎక్కువ కాలం బతికే చేపల్లో పేరుకుపోతుంది. చిన్న చేపలను ఎక్కువగా ఎంచుకోవాలని ఆరోగ్య సూచనలు చెబుతాయి, ముఖ్యంగా చిన్న పిల్లలకు, గర్భధారణ సమయంలో.",
  "t3.farm":"పురుగుమందులు పంటలను కాపాడతాయి, కానీ వాటి అవశేషాలు కూరగాయలపై నిలిచి, మట్టిలోకి, నీటిలోకి వ్యాపించి వేటాడే పక్షుల వరకు చేరవచ్చు. కూరగాయలను పారే నీటిలో బాగా కడిగితే ఉపరితల అవశేషాలు చాలా వరకు పోతాయి; రైతులు మోతాదు, కోతకు ముందు వేచి ఉండే కాలం కోసం లేబుల్‌ను పాటించాలి.",
  "t3.plastic":"ప్లాస్టిక్ చిన్న ముక్కలుగా (సూక్ష్మ ప్లాస్టిక్) విరిగి ప్లవకాలు, చేపలు మింగుతాయి. ఎంత పేరుకుపోతుందో శాస్త్రవేత్తలు ఇంకా కొలుస్తున్నారు, కానీ ప్లాస్టిక్‌కు అంటుకున్న రసాయనాలు ఆహార గొలుసులో పైకి చేరవచ్చు. ఒకసారి వాడే ప్లాస్టిక్ తగ్గించి, సరిగా పారవేయడం దానిని సముద్రానికి దూరంగా ఉంచుతుంది.",
  "t4.ddt":"అడగండి: గద్దలపై అవి తినే చిన్న చేపల కంటే ఎక్కువ ప్రభావం ఎందుకు? ఇంకో దశ (n) కలపండి: పై స్థాయికి ఏమవుతుంది?",
  "t4.tuna":"అడగండి: ఒక చిన్న సార్డిన్, ఒక పెద్ద ట్యూనా ఒకే సముద్రంలో ఉంటాయి. ట్యూనాలో చాలా ఎక్కువ పాదరసం ఎందుకు?",
  "t4.farm":"అడగండి: కడిగి తొలగించడం దేనిని సులభం, ఉపరితల అవశేషాన్నా లేక జంతువు కొవ్వులోని రసాయనాన్నా? ఎందుకు?",
  "t4.plastic":"అడగండి: ఒకసారి వాడి పారేసే ప్లాస్టిక్ ఏది? అది సీల్ వరకు ఎలా చేరవచ్చు?",
  "q1":"బోర్డుపై: {b} లో {C0}; {t} వరకు {n} దశల్లో ప్రతిసారి గాఢత {B} రెట్లు అవుతుంది. {t} లో గాఢత కనుగొనండి.",
  "a1":"{C} (ఉత్పత్తిదారులకు {F} రెట్లు)",
  "q2":"ఒక చెరువులోని ప్లవకాలలో ఒక పురుగుమందు {c} µg/kg ఉంది. ఆహార గొలుసులో {n} దశల్లో ప్రతిసారి 10 రెట్లు అవుతుంది. పైన గాఢతను mg/kg లో కనుగొనండి (1 mg = 1000 µg).",
  "q3":"ప్లవకాలలో {a} mg/kg డీడీటీ, 3 దశలు పైన ఉన్న చేపలు తినే పక్షిలో {b} mg/kg ఉంది. మొత్తం ఆవర్ధనం, ప్రతి దశ పెరుగుదల B కనుగొనండి.",
  "a3":"మొత్తం × {F}; ప్రతి దశకు B = {B}",
  "q4":"పాలకూర ఉపరితలంపై {r} µg/kg పురుగుమందు అవశేషం ఉంది. పారే నీటిలో బాగా కడిగితే అందులో {p} % పోతుంది. ఎంత మిగులుతుంది?",
  "und.mg":"{a} mg/kg = {b} µg/kg",
  "c.ex.ddt":"చెరువు: ప్లవకాల నుండి చేపలు తినే పక్షి వరకు","c.ex.tuna":"సముద్రం: ప్లవకాల నుండి ట్యూనా వరకు","c.ex.farm":"పొలం: పంట నుండి డేగ వరకు","c.ex.plastic":"సముద్రం: గొలుసులో సూక్ష్మ ప్లాస్టిక్",
  "c.lv":"స్థాయి {k}","c.title":"ప్రతి స్థాయిలో గాఢత","c.log":"ప్రతి గీత = 10 రెట్లు ఎక్కువ"
 },
 ta:{
  "sw.s.ddt":"ஓர் ஏரியின் மேல் DDT (பூச்சிகளைக் கொல்லும் ஒரு பழைய நஞ்சு) தெளிக்கப்பட்டது.","sw.s.tuna":"பாதரசம் (ஒரு நச்சு உலோகம்) கடலுக்குள் சேர்கிறது.","sw.s.farm":"ஒரு பண்ணையில் பயிர்களின் மேல் பூச்சிக்கொல்லி (பூச்சிகளைக் கொல்லும் நஞ்சு) தெளிக்கப்படுகிறது.","sw.s.plastic":"பிளாஸ்டிக்கின் சிறு சிறு துண்டுகள் கடலில் மிதக்கின்றன.","sw.bot":"உணவுச் சங்கிலியின் அடியில் உள்ள உயிரிகளின் ({bot}) உடலில் {C0} உள்ளது (µg/kg: உடலின் ஒவ்வொரு கிலோகிராமிலும் ஒரு கிராமின் பத்து லட்சத்தில் ஒரு பங்குகள்).","sw.idea":"சில நஞ்சுகள் சிதைவதும் இல்லை, வெளியேறுவதும் இல்லை: அவை உடல் கொழுப்பில் தங்கிவிடுகின்றன. ஒவ்வொரு விலங்கும் தனக்குக் கீழே உள்ள உயிரியை நிறைய உண்கிறது, எனவே உணவுச் சங்கிலியில் ஒவ்வொரு படி மேலேயும் நஞ்சு <b>சேர்ந்துகொண்டே போகிறது</b> (<b>உயிரியல் பெருக்கம்</b>).","sw.step1":"இங்கே ஒவ்வொரு படியிலும் அது {B} மடங்கு பெருகுகிறது, 1 படி உள்ளது: <b>{F} மடங்கு</b>.","sw.step1None":"இங்கே ஒவ்வொரு படியிலும் அது {B} மடங்கு பெருகுகிறது, 1 படி உள்ளது: <b>{F} மடங்கு</b> (சேர்வதே இல்லை).","sw.steps":"இங்கே ஒவ்வொரு படியிலும் அது {B} மடங்கு பெருகுகிறது, {n} படிகள் உள்ளன: {chain} = <b>{F} மடங்கு</b>.","sw.stepsNone":"இங்கே ஒவ்வொரு படியிலும் அது {B} மடங்கு பெருகுகிறது, {n} படிகள் உள்ளன: {chain} = <b>{F} மடங்கு</b> (சேர்வதே இல்லை).","sw.top":"எனவே உச்சியில் உள்ள உயிரியின் ({top}) உடலில் {C0} × {F} = <b>{T}</b> உள்ளது.","sw.topMg":"எனவே உச்சியில் உள்ள உயிரியின் ({top}) உடலில் {C0} × {F} = <b>{T}</b> உள்ளது (mg: 1 mg = 1000 µg).","sw.f.ddt":"DDT கழுகுகளின் முட்டை ஓடுகளை மெலிதாக்கியது, எனவே குறைவான குஞ்சுகளே பொரித்தன.","sw.f.tuna":"நீண்ட காலம் வாழும் பெரிய மீன்களில் மிக அதிகம் இருக்கிறது, எனவே சிறிய மீன்களை அடிக்கடி தேர்ந்தெடுக்கும்படி சுகாதார அறிவுரை சொல்கிறது.","sw.f.farm":"மேற்பரப்பில் உள்ள எச்சத்தை நீக்க, காய்கறிகளை ஓடும் நீரில் நன்றாகக் கழுவுங்கள்.","sw.f.plastic":"பயன்படுத்தித் தூக்கி எறியும் பிளாஸ்டிக்கைக் குறைவாகப் பயன்படுத்தினால் அது கடலுக்குச் செல்லாது.","sw.try":"முயன்று பாருங்கள்: \"சங்கிலிப் படிகள்\" நகர்த்தியால் இன்னொரு படியைச் சேர்த்து, மேலே உள்ள சிவப்பு எண் தாவுவதைப் பாருங்கள்.",
  "name":"உயிரியல் பெருக்கமும் பூச்சிக்கொல்லிகளும்",
  "fsub":"C₀ = உற்பத்தியாளர்களில் செறிவு (kg க்கு µg), B = உணவுச் சங்கிலியின் ஒவ்வொரு படியிலும் எத்தனை மடங்கு உயர்கிறது, n = மேலே உள்ள படிகளின் எண்ணிக்கை",
  "idea":"டிடிடி, பாதரசம், சில பூச்சிக்கொல்லிகள் போன்ற வேதிப்பொருட்கள் சிதைவதுமில்லை, உடலிலிருந்து வெளியேறுவதுமில்லை: உடல் கொழுப்பில் தங்குகின்றன. ஒவ்வொரு விலங்கும் வாழ்நாளில் தன் நிறையைப் போலப் பல மடங்கு உணவு உண்பதால் வேதிப்பொருள் சேர்ந்து, உணவுச் சங்கிலியின் ஒவ்வொரு படியிலும் அதன் செறிவு பெருகுகிறது.",
  "p.C0":"உற்பத்தியாளர்களில் C₀","p.B":"ஒவ்வொரு படி உயர்வு B","p.n":"சங்கிலிப் படிகள் n",
  "ex.ddt":"🦅 மீன் உண்ணும் பறவைகளில் டிடிடி","ex.tuna":"🐟 சூரை மீனில் பாதரசம்","ex.farm":"🥬 பண்ணைக் காய்கறிகளில் பூச்சிக்கொல்லி","ex.plastic":"🧴 கடலில் நெகிழி",
  "ddt.bot":"மிதவை உயிரிகள்","ddt.top":"மீன் உண்ணும் பறவை","tuna.bot":"மிதவை உயிரிகள்","tuna.top":"சூரை மீன்","farm.bot":"பயிர்ச் செடிகள்","farm.top":"பருந்து","plastic.bot":"மிதவை உயிரிகள்","plastic.top":"கடல்நாய்",
  "v.C0":"{x} இல்","v.F":"மொத்தப் பெருக்கம் Bⁿ","v.top":"{x} இல்",
  "t1":"{b} இல் {C0} உள்ளது. {n} படிகளில் ஒவ்வொரு முறையும் {B} மடங்காகி {t} இல் {C} ஆகிறது: {F} மடங்கு.",
  "t2":"ஏன்: வேதிப்பொருள் நீரில் அல்ல, கொழுப்பில் கரைகிறது, எனவே வெளியேற்றப்படுவதில்லை. ஒரு வேட்டை விலங்கு வாழ்நாளில் பல இரைகளை உண்டு அவற்றின் வேதிப்பொருளை ஏறக்குறைய முழுதும் தக்கவைக்கிறது; எனவே ஒவ்வொரு நிலையிலும் அது செறிவடைகிறது.",
  "t3.ddt":"இருபதாம் நூற்றாண்டின் நடுவில் டிடிடி பரவலாகத் தெளிக்கப்பட்டது. இதனால் கழுகு, மீன்கொத்திக் கழுகு, கூழைக்கடா போன்ற மீன் உண்ணும் பறவைகளின் முட்டை ஓடுகள் மெலிந்து, குறைவான குஞ்சுகள் பொரித்தன. பல நாடுகள் வேளாண்மையில் அதன் பயன்பாட்டை நிறுத்திய பின் இப்பறவைகளில் பல மீண்டன.",
  "t3.tuna":"இயற்கை மூலங்களிலிருந்தும் நிலக்கரி எரிப்பிலிருந்தும் வரும் பாதரசம் நீரில் மெத்தில் பாதரசமாக மாறி சூரை, வாள்மீன் போன்ற பெரிய, நீண்ட ஆயுள் மீன்களில் சேர்கிறது. சிறிய மீன்களை அடிக்கடி தேர்வு செய்யுமாறு சுகாதார அறிவுரை கூறுகிறது, குறிப்பாகச் சிறு குழந்தைகளுக்கும் கர்ப்பகாலத்திலும்.",
  "t3.farm":"பூச்சிக்கொல்லிகள் பயிர்களைக் காக்கின்றன, ஆனால் அவற்றின் எச்சங்கள் காய்கறிகளில் தங்கி, மண்ணிலும் நீரிலும் பரவி, வேட்டைப் பறவைகள் வரை செல்லலாம். ஓடும் நீரில் காய்கறிகளை நன்கு கழுவினால் மேற்பரப்பு எச்சங்களில் பெரும்பகுதி நீங்கும்; விவசாயிகள் அளவுக்கும் அறுவடைக்கு முன் காத்திருக்கும் காலத்துக்கும் லேபிளைப் பின்பற்ற வேண்டும்.",
  "t3.plastic":"நெகிழி சிறு துண்டுகளாக (நுண் நெகிழி) உடைந்து மிதவை உயிரிகளும் மீன்களும் விழுங்குகின்றன. எவ்வளவு சேர்கிறது என்பதை அறிவியலாளர்கள் இன்னும் அளந்து வருகின்றனர், ஆனால் நெகிழியில் ஒட்டிய வேதிப்பொருட்கள் உணவுச் சங்கிலியில் மேலே செல்லலாம். ஒருமுறை பயன்படுத்தும் நெகிழியைக் குறைத்து முறையாக அப்புறப்படுத்துவது அதைக் கடலிலிருந்து விலக்கும்.",
  "t4.ddt":"கேளுங்கள்: கழுகு உண்ணும் சிறு மீன்களை விடக் கழுகுக்கு ஏன் அதிக பாதிப்பு? இன்னொரு படி (n) சேருங்கள்: மேல் நிலைக்கு என்ன ஆகிறது?",
  "t4.tuna":"கேளுங்கள்: ஒரு சிறிய மத்தி மீனும் ஒரு பெரிய சூரை மீனும் ஒரே கடலில் வாழ்கின்றன. சூரையில் ஏன் மிக அதிக பாதரசம்?",
  "t4.farm":"கேளுங்கள்: கழுவி நீக்க எது எளிது, மேற்பரப்பு எச்சமா அல்லது விலங்கின் கொழுப்புக்குள் உள்ள வேதிப்பொருளா? ஏன்?",
  "t4.plastic":"கேளுங்கள்: எந்த நெகிழியை ஒருமுறை பயன்படுத்தி எறிகிறோம்? அது ஒரு கடல்நாயை எப்படி அடையலாம்?",
  "q1":"பலகையில்: {b} இல் {C0}; {t} வரையிலான {n} படிகளில் ஒவ்வொரு முறையும் செறிவு {B} மடங்காகிறது. {t} இல் செறிவைக் கண்டுபிடி.",
  "a1":"{C} (உற்பத்தியாளர்களின் {F} மடங்கு)",
  "q2":"ஓர் ஏரியின் மிதவை உயிரிகளில் ஒரு பூச்சிக்கொல்லி {c} µg/kg உள்ளது. உணவுச் சங்கிலியின் {n} படிகளில் ஒவ்வொரு முறையும் 10 மடங்காகிறது. உச்சியில் செறிவை mg/kg இல் கண்டுபிடி (1 mg = 1000 µg).",
  "q3":"மிதவை உயிரிகளில் {a} mg/kg டிடிடி, 3 படிகள் மேலே உள்ள மீன் உண்ணும் பறவையில் {b} mg/kg. மொத்தப் பெருக்கத்தையும் ஒவ்வொரு படி உயர்வு B ஐயும் கண்டுபிடி.",
  "a3":"மொத்தம் × {F}; ஒவ்வொரு படிக்கும் B = {B}",
  "q4":"பசலைக் கீரையின் மேற்பரப்பில் {r} µg/kg பூச்சிக்கொல்லி எச்சம் உள்ளது. ஓடும் நீரில் நன்கு கழுவினால் அதில் {p} % நீங்குகிறது. எவ்வளவு மீதமிருக்கும்?",
  "und.mg":"{a} mg/kg = {b} µg/kg",
  "c.ex.ddt":"ஏரி: மிதவை உயிரியிலிருந்து மீன் உண்ணும் பறவை வரை","c.ex.tuna":"கடல்: மிதவை உயிரியிலிருந்து சூரை வரை","c.ex.farm":"பண்ணை: பயிரிலிருந்து பருந்து வரை","c.ex.plastic":"கடல்: சங்கிலியில் நுண் நெகிழி",
  "c.lv":"நிலை {k}","c.title":"ஒவ்வொரு நிலையிலும் செறிவு","c.log":"ஒவ்வொரு கோடும் = 10 மடங்கு அதிகம்"
 },
 kn:{
  "sw.s.ddt":"ಒಂದು ಕೆರೆಯ ಮೇಲೆ DDT (ಕೀಟಗಳನ್ನು ಕೊಲ್ಲುವ ಒಂದು ಹಳೆಯ ವಿಷ) ಸಿಂಪಡಿಸಲಾಯಿತು.","sw.s.tuna":"ಪಾದರಸ (ಒಂದು ವಿಷಕಾರಿ ಲೋಹ) ಸಮುದ್ರವನ್ನು ಸೇರುತ್ತದೆ.","sw.s.farm":"ಒಂದು ಹೊಲದಲ್ಲಿ ಬೆಳೆಗಳ ಮೇಲೆ ಕೀಟನಾಶಕ (ಹುಳುಗಳನ್ನು ಕೊಲ್ಲುವ ವಿಷ) ಸಿಂಪಡಿಸಲಾಗುತ್ತದೆ.","sw.s.plastic":"ಪ್ಲಾಸ್ಟಿಕ್‌ನ ಸಣ್ಣ ಸಣ್ಣ ತುಂಡುಗಳು ಸಮುದ್ರದಲ್ಲಿ ತೇಲುತ್ತವೆ.","sw.bot":"ಆಹಾರ ಸರಪಳಿಯ ತಳದಲ್ಲಿರುವ ಜೀವಿಗಳ ({bot}) ದೇಹದಲ್ಲಿ {C0} ಇರುತ್ತದೆ (µg/kg: ದೇಹದ ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂನಲ್ಲಿ ಒಂದು ಗ್ರಾಂನ ಹತ್ತು ಲಕ್ಷದಲ್ಲಿ ಒಂದು ಭಾಗಗಳು).","sw.idea":"ಕೆಲವು ವಿಷಗಳು ವಿಘಟನೆಯಾಗುವುದಿಲ್ಲ, ಹೊರಗೂ ಹೋಗುವುದಿಲ್ಲ: ಅವು ದೇಹದ ಕೊಬ್ಬಿನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ. ಪ್ರತಿ ಪ್ರಾಣಿ ತನಗಿಂತ ಕೆಳಗಿನ ಜೀವಿಯನ್ನು ತುಂಬಾ ತಿನ್ನುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಪ್ರತಿ ಹಂತ ಮೇಲೆ ಹೋದಂತೆ ವಿಷ <b>ಸಂಗ್ರಹವಾಗುತ್ತಾ ಹೋಗುತ್ತದೆ</b> (<b>ಜೈವಿಕ ವರ್ಧನೆ</b>).","sw.step1":"ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದು {B} ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ, 1 ಹಂತ ಇದೆ: <b>{F} ಪಟ್ಟು</b>.","sw.step1None":"ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದು {B} ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ, 1 ಹಂತ ಇದೆ: <b>{F} ಪಟ್ಟು</b> (ಸಂಗ್ರಹವೇ ಇಲ್ಲ).","sw.steps":"ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದು {B} ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ, {n} ಹಂತಗಳಿವೆ: {chain} = <b>{F} ಪಟ್ಟು</b>.","sw.stepsNone":"ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದು {B} ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ, {n} ಹಂತಗಳಿವೆ: {chain} = <b>{F} ಪಟ್ಟು</b> (ಸಂಗ್ರಹವೇ ಇಲ್ಲ).","sw.top":"ಆದ್ದರಿಂದ ಮೇಲ್ತುದಿಯಲ್ಲಿರುವ ಜೀವಿಯ ({top}) ದೇಹದಲ್ಲಿ {C0} × {F} = <b>{T}</b> ಇರುತ್ತದೆ.","sw.topMg":"ಆದ್ದರಿಂದ ಮೇಲ್ತುದಿಯಲ್ಲಿರುವ ಜೀವಿಯ ({top}) ದೇಹದಲ್ಲಿ {C0} × {F} = <b>{T}</b> ಇರುತ್ತದೆ (mg: 1 mg = 1000 µg).","sw.f.ddt":"DDT ಹದ್ದುಗಳ ಮೊಟ್ಟೆಯ ಚಿಪ್ಪುಗಳನ್ನು ತೆಳುವಾಗಿಸಿತು, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಮರಿಗಳು ಹೊರಬಂದವು.","sw.f.tuna":"ದೀರ್ಘಕಾಲ ಬದುಕುವ ದೊಡ್ಡ ಮೀನುಗಳಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಣ್ಣ ಮೀನುಗಳನ್ನು ಹೆಚ್ಚಾಗಿ ಆರಿಸಿ ಎಂದು ಆರೋಗ್ಯ ಸಲಹೆ ಹೇಳುತ್ತದೆ.","sw.f.farm":"ಮೇಲ್ಮೈಯಲ್ಲಿ ಉಳಿದ ಶೇಷ ತೆಗೆಯಲು ತರಕಾರಿಗಳನ್ನು ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ.","sw.f.plastic":"ಬಳಸಿ ಎಸೆಯುವ ಪ್ಲಾಸ್ಟಿಕ್ ಅನ್ನು ಕಡಿಮೆ ಬಳಸಿದರೆ ಅದು ಸಮುದ್ರ ಸೇರುವುದಿಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಸರಪಳಿಯ ಹಂತಗಳು\" ಸ್ಲೈಡರ್ ಮೂಲಕ ಇನ್ನೊಂದು ಹಂತ ಸೇರಿಸಿ, ಮೇಲಿನ ಕೆಂಪು ಸಂಖ್ಯೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಜೈವಿಕ ವರ್ಧನೆ ಮತ್ತು ಕೀಟನಾಶಕಗಳು",
  "fsub":"C₀ = ಉತ್ಪಾದಕಗಳಲ್ಲಿ ಸಾಂದ್ರತೆ (kg ಗೆ µg), B = ಆಹಾರ ಸರಪಳಿಯ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಎಷ್ಟು ಪಟ್ಟು ಏರುತ್ತದೆ, n = ಮೇಲಿನ ಹಂತಗಳ ಸಂಖ್ಯೆ",
  "idea":"ಡಿಡಿಟಿ, ಪಾದರಸ ಮತ್ತು ಕೆಲವು ಕೀಟನಾಶಕಗಳಂತಹ ರಾಸಾಯನಿಕಗಳು ವಿಭಜನೆಯಾಗುವುದಿಲ್ಲ, ದೇಹದಿಂದ ಹೊರಹೋಗುವುದಿಲ್ಲ: ದೇಹದ ಕೊಬ್ಬಿನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ. ಪ್ರತಿ ಪ್ರಾಣಿ ಜೀವಮಾನದಲ್ಲಿ ತನ್ನ ರಾಶಿಯ ಹಲವು ಪಟ್ಟು ಆಹಾರ ತಿನ್ನುವುದರಿಂದ ರಾಸಾಯನಿಕ ಸಂಗ್ರಹವಾಗಿ, ಆಹಾರ ಸರಪಳಿಯ ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಅದರ ಸಾಂದ್ರತೆ ಗುಣಿತವಾಗುತ್ತದೆ.",
  "p.C0":"ಉತ್ಪಾದಕಗಳಲ್ಲಿ C₀","p.B":"ಪ್ರತಿ ಹಂತದ ಏರಿಕೆ B","p.n":"ಸರಪಳಿಯ ಹಂತಗಳು n",
  "ex.ddt":"🦅 ಮೀನು ತಿನ್ನುವ ಹಕ್ಕಿಗಳಲ್ಲಿ ಡಿಡಿಟಿ","ex.tuna":"🐟 ಟ್ಯೂನಾದಲ್ಲಿ ಪಾದರಸ","ex.farm":"🥬 ಹೊಲದ ತರಕಾರಿಗಳ ಮೇಲೆ ಕೀಟನಾಶಕ","ex.plastic":"🧴 ಸಮುದ್ರದಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್",
  "ddt.bot":"ಪ್ಲವಕಗಳು","ddt.top":"ಮೀನು ತಿನ್ನುವ ಹಕ್ಕಿ","tuna.bot":"ಪ್ಲವಕಗಳು","tuna.top":"ಟ್ಯೂನಾ","farm.bot":"ಬೆಳೆ ಸಸ್ಯಗಳು","farm.top":"ಗಿಡುಗ","plastic.bot":"ಪ್ಲವಕಗಳು","plastic.top":"ಸೀಲ್",
  "v.C0":"{x} ಯಲ್ಲಿ","v.F":"ಒಟ್ಟು ವರ್ಧನೆ Bⁿ","v.top":"{x} ಯಲ್ಲಿ",
  "t1":"{b} ಯಲ್ಲಿ {C0} ಇದೆ. {n} ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿ ಬಾರಿ {B} ಪಟ್ಟಾಗಿ {t} ಯಲ್ಲಿ {C} ಆಗುತ್ತದೆ: {F} ಪಟ್ಟು.",
  "t2":"ಏಕೆ: ರಾಸಾಯನಿಕ ನೀರಿನಲ್ಲಿ ಅಲ್ಲ, ಕೊಬ್ಬಿನಲ್ಲಿ ಕರಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಸರ್ಜನೆಯಾಗುವುದಿಲ್ಲ. ಒಂದು ಬೇಟೆ ಪ್ರಾಣಿ ಜೀವಮಾನದಲ್ಲಿ ಹಲವು ಬೇಟೆಗಳನ್ನು ತಿಂದು ಅವುಗಳ ರಾಸಾಯನಿಕವನ್ನು ಬಹುತೇಕ ಪೂರ್ತಿ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ; ಆದ್ದರಿಂದ ಪ್ರತಿ ಮಟ್ಟದಲ್ಲಿ ಅದು ಸಾಂದ್ರವಾಗುತ್ತದೆ.",
  "t3.ddt":"ಇಪ್ಪತ್ತನೇ ಶತಮಾನದ ಮಧ್ಯದಲ್ಲಿ ಡಿಡಿಟಿಯನ್ನು ವ್ಯಾಪಕವಾಗಿ ಸಿಂಪಡಿಸಲಾಯಿತು. ಇದರಿಂದ ಹದ್ದು, ಮೀನುಗಿಡುಗ, ಹೆಜ್ಜಾರ್ಲೆಯಂತಹ ಮೀನು ತಿನ್ನುವ ಹಕ್ಕಿಗಳ ಮೊಟ್ಟೆಯ ಚಿಪ್ಪು ತೆಳುವಾಗಿ ಕಡಿಮೆ ಮರಿಗಳು ಹೊರಬಂದವು. ಹಲವು ದೇಶಗಳು ಕೃಷಿಯಲ್ಲಿ ಅದರ ಬಳಕೆ ನಿಲ್ಲಿಸಿದ ನಂತರ ಈ ಹಕ್ಕಿಗಳಲ್ಲಿ ಹಲವು ಚೇತರಿಸಿಕೊಂಡವು.",
  "t3.tuna":"ನೈಸರ್ಗಿಕ ಮೂಲಗಳಿಂದ ಮತ್ತು ಕಲ್ಲಿದ್ದಲು ಸುಡುವುದರಿಂದ ಬರುವ ಪಾದರಸ ನೀರಿನಲ್ಲಿ ಮೀಥೈಲ್ ಪಾದರಸವಾಗಿ ಬದಲಾಗಿ ಟ್ಯೂನಾ, ಕತ್ತಿಮೀನಿನಂತಹ ದೊಡ್ಡ, ದೀರ್ಘಾಯುಷಿ ಮೀನುಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ. ಸಣ್ಣ ಮೀನುಗಳನ್ನು ಹೆಚ್ಚಾಗಿ ಆರಿಸಲು ಆರೋಗ್ಯ ಸಲಹೆ ಹೇಳುತ್ತದೆ, ವಿಶೇಷವಾಗಿ ಚಿಕ್ಕ ಮಕ್ಕಳಿಗೆ ಮತ್ತು ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ.",
  "t3.farm":"ಕೀಟನಾಶಕಗಳು ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸುತ್ತವೆ, ಆದರೆ ಅವುಗಳ ಶೇಷ ತರಕಾರಿಗಳ ಮೇಲೆ ಉಳಿದು, ಮಣ್ಣು ಮತ್ತು ನೀರಿಗೆ ಹರಡಿ, ಬೇಟೆ ಹಕ್ಕಿಗಳವರೆಗೆ ತಲುಪಬಹುದು. ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತರಕಾರಿಗಳನ್ನು ಚೆನ್ನಾಗಿ ತೊಳೆದರೆ ಮೇಲ್ಮೈ ಶೇಷದ ಹೆಚ್ಚಿನ ಭಾಗ ಹೋಗುತ್ತದೆ; ರೈತರು ಪ್ರಮಾಣ ಮತ್ತು ಕೊಯ್ಲಿಗೆ ಮೊದಲು ಕಾಯುವ ಅವಧಿಗಾಗಿ ಲೇಬಲ್ ಪಾಲಿಸಬೇಕು.",
  "t3.plastic":"ಪ್ಲಾಸ್ಟಿಕ್ ಸಣ್ಣ ತುಂಡುಗಳಾಗಿ (ಸೂಕ್ಷ್ಮ ಪ್ಲಾಸ್ಟಿಕ್) ಒಡೆದು ಪ್ಲವಕಗಳು ಮತ್ತು ಮೀನುಗಳು ನುಂಗುತ್ತವೆ. ಎಷ್ಟು ಸಂಗ್ರಹವಾಗುತ್ತದೆ ಎಂದು ವಿಜ್ಞಾನಿಗಳು ಇನ್ನೂ ಅಳೆಯುತ್ತಿದ್ದಾರೆ, ಆದರೆ ಪ್ಲಾಸ್ಟಿಕ್‌ಗೆ ಅಂಟಿದ ರಾಸಾಯನಿಕಗಳು ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಮೇಲೆ ಸಾಗಬಹುದು. ಒಮ್ಮೆ ಬಳಸುವ ಪ್ಲಾಸ್ಟಿಕ್ ಕಡಿಮೆ ಮಾಡಿ ಸರಿಯಾಗಿ ವಿಲೇವಾರಿ ಮಾಡುವುದು ಅದನ್ನು ಸಮುದ್ರದಿಂದ ದೂರವಿಡುತ್ತದೆ.",
  "t4.ddt":"ಕೇಳಿ: ಹದ್ದು ತಿನ್ನುವ ಸಣ್ಣ ಮೀನುಗಳಿಗಿಂತ ಹದ್ದಿನ ಮೇಲೆ ಹೆಚ್ಚು ಪರಿಣಾಮ ಏಕೆ? ಇನ್ನೊಂದು ಹಂತ (n) ಸೇರಿಸಿ: ಮೇಲಿನ ಮಟ್ಟಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "t4.tuna":"ಕೇಳಿ: ಒಂದು ಸಣ್ಣ ಬೂತಾಯಿ ಮತ್ತು ಒಂದು ದೊಡ್ಡ ಟ್ಯೂನಾ ಒಂದೇ ಸಮುದ್ರದಲ್ಲಿವೆ. ಟ್ಯೂನಾದಲ್ಲಿ ತುಂಬಾ ಹೆಚ್ಚು ಪಾದರಸ ಏಕೆ?",
  "t4.farm":"ಕೇಳಿ: ತೊಳೆದು ತೆಗೆಯಲು ಯಾವುದು ಸುಲಭ, ಮೇಲ್ಮೈ ಶೇಷವೇ ಅಥವಾ ಪ್ರಾಣಿಯ ಕೊಬ್ಬಿನೊಳಗಿನ ರಾಸಾಯನಿಕವೇ? ಏಕೆ?",
  "t4.plastic":"ಕೇಳಿ: ಯಾವ ಪ್ಲಾಸ್ಟಿಕ್ ಅನ್ನು ಒಮ್ಮೆ ಬಳಸಿ ಎಸೆಯುತ್ತೇವೆ? ಅದು ಸೀಲ್ ಅನ್ನು ಹೇಗೆ ತಲುಪಬಹುದು?",
  "q1":"ಫಲಕದಲ್ಲಿ: {b} ಯಲ್ಲಿ {C0}; {t} ವರೆಗಿನ {n} ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿ ಬಾರಿ ಸಾಂದ್ರತೆ {B} ಪಟ್ಟಾಗುತ್ತದೆ. {t} ಯಲ್ಲಿ ಸಾಂದ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"{C} (ಉತ್ಪಾದಕಗಳ {F} ಪಟ್ಟು)",
  "q2":"ಒಂದು ಕೆರೆಯ ಪ್ಲವಕಗಳಲ್ಲಿ ಒಂದು ಕೀಟನಾಶಕ {c} µg/kg ಇದೆ. ಆಹಾರ ಸರಪಳಿಯ {n} ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿ ಬಾರಿ 10 ಪಟ್ಟಾಗುತ್ತದೆ. ತುದಿಯಲ್ಲಿ ಸಾಂದ್ರತೆಯನ್ನು mg/kg ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ (1 mg = 1000 µg).",
  "q3":"ಪ್ಲವಕಗಳಲ್ಲಿ {a} mg/kg ಡಿಡಿಟಿ, 3 ಹಂತ ಮೇಲಿನ ಮೀನು ತಿನ್ನುವ ಹಕ್ಕಿಯಲ್ಲಿ {b} mg/kg ಇದೆ. ಒಟ್ಟು ವರ್ಧನೆ ಮತ್ತು ಪ್ರತಿ ಹಂತದ ಏರಿಕೆ B ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a3":"ಒಟ್ಟು × {F}; ಪ್ರತಿ ಹಂತಕ್ಕೆ B = {B}",
  "q4":"ಪಾಲಕ್ ಸೊಪ್ಪಿನ ಮೇಲ್ಮೈಯಲ್ಲಿ {r} µg/kg ಕೀಟನಾಶಕ ಶೇಷವಿದೆ. ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ತೊಳೆದರೆ ಅದರ {p} % ಹೋಗುತ್ತದೆ. ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?",
  "und.mg":"{a} mg/kg = {b} µg/kg",
  "c.ex.ddt":"ಕೆರೆ: ಪ್ಲವಕದಿಂದ ಮೀನು ತಿನ್ನುವ ಹಕ್ಕಿಯವರೆಗೆ","c.ex.tuna":"ಸಮುದ್ರ: ಪ್ಲವಕದಿಂದ ಟ್ಯೂನಾವರೆಗೆ","c.ex.farm":"ಹೊಲ: ಬೆಳೆಯಿಂದ ಗಿಡುಗದವರೆಗೆ","c.ex.plastic":"ಸಮುದ್ರ: ಸರಪಳಿಯಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಪ್ಲಾಸ್ಟಿಕ್",
  "c.lv":"ಮಟ್ಟ {k}","c.title":"ಪ್ರತಿ ಮಟ್ಟದಲ್ಲಿ ಸಾಂದ್ರತೆ","c.log":"ಪ್ರತಿ ಗೆರೆ = 10 ಪಟ್ಟು ಹೆಚ್ಚು"
 }
},
kw:{
  en:{law:["biomagnification","bio-magnification","biological magnification","bioaccumulation","pesticide","persistent chemical"],
    ex:{ddt:["ddt","fish-eating bird","eagle","osprey","pelican","eggshell"],tuna:["mercury","tuna","swordfish","methylmercury"],farm:["pesticide on","sprayed vegetables","wash vegetables","insecticide","farm vegetables"],plastic:["microplastic","plastic in the ocean","ocean plastic","plastic waste"]},
    param:{C0:["concentration"],B:["factor"],n:["steps"]},
    bm:["biomagnification","bio-magnification","biological magnification","bioaccumulation","ddt","methylmercury","mercury in tuna","mercury in fish","pesticide","microplastic"],
    timw:["times","x ","fold","veces","गुना","రెట్లు","రెట్టు","மடங்கு","ಪಟ್ಟು"],
    lvw:["step","level","trophic","paso","nivel","स्तर","चरण","దశ","స్థాయి","நிலை","படி","ಹಂತ","ಮಟ್ಟ"]},
  es:{law:["biomagnificación","bioacumulación","magnificación biológica","plaguicida","pesticida"],
    ex:{ddt:["ddt","ave pescadora","águila","pelícano","cáscara de huevo"],tuna:["mercurio","atún","pez espada"],farm:["plaguicida en","verduras fumigadas","lavar las verduras","insecticida"],plastic:["microplástico","plástico en el océano","plástico en el mar"]},
    param:{C0:["concentración"],B:["factor"],n:["pasos"]},
    bm:["biomagnificación","bioacumulación","magnificación biológica","plaguicida","pesticida","microplástico","mercurio en el atún"]},
  hi:{law:["जैव आवर्धन","जैविक आवर्धन","जैव संचयन","कीटनाशक"],
    ex:{ddt:["डीडीटी","मछलीखोर पक्षी","मछली खाने वाले पक्षी","चील"],tuna:["पारा","टूना"],farm:["सब्ज़ियों पर कीटनाशक","खेत की सब्ज़ियाँ","सब्ज़ियाँ धो"],plastic:["सूक्ष्म प्लास्टिक","माइक्रोप्लास्टिक","समुद्र में प्लास्टिक"]},
    param:{C0:["सांद्रता"],B:["गुणांक"],n:["चरण"]},
    bm:["जैव आवर्धन","जैविक आवर्धन","जैव संचयन","कीटनाशक","डीडीटी","सूक्ष्म प्लास्टिक"]},
  te:{law:["జైవిక ఆవర్ధనం","జీవ ఆవర్ధనం","జీవ సంచయనం","పురుగుమందు","క్రిమిసంహారక"],
    ex:{ddt:["డీడీటీ","చేపలు తినే పక్షి","గద్ద"],tuna:["పాదరసం","ట్యూనా"],farm:["పొలంలో పురుగుమందు","కూరగాయలపై పురుగుమందు","కూరగాయలు కడ"],plastic:["సూక్ష్మ ప్లాస్టిక్","సముద్రంలో ప్లాస్టిక్"]},
    param:{C0:["గాఢత"],B:["కారకం"],n:["దశలు"]},
    bm:["జైవిక ఆవర్ధనం","జీవ ఆవర్ధనం","జీవ సంచయనం","పురుగుమందు","క్రిమిసంహారక","డీడీటీ","సూక్ష్మ ప్లాస్టిక్"]},
  ta:{law:["உயிரியல் பெருக்கம","உயிர்ப் பெருக்கம","உயிரியல் திரள்வு","பூச்சிக்கொல்லி"],
    ex:{ddt:["டிடிடி","மீன் உண்ணும் பறவை","கழுகு"],tuna:["பாதரசம","சூரை மீன"],farm:["காய்கறிகளில் பூச்சிக்கொல்லி","பண்ணைக் காய்கறி","காய்கறிகளைக் கழுவ"],plastic:["நுண் நெகிழி","கடலில் நெகிழி","நுண்நெகிழி"]},
    param:{C0:["செறிவு"],B:["காரணி"],n:["படிகள்"]},
    bm:["உயிரியல் பெருக்கம","உயிர்ப் பெருக்கம","பூச்சிக்கொல்லி","டிடிடி","நுண் நெகிழி","நுண்நெகிழி"]},
  kn:{law:["ಜೈವಿಕ ವರ್ಧನೆ","ಜೈವಿಕ ಸಂಚಯನ","ಕೀಟನಾಶಕ"],
    ex:{ddt:["ಡಿಡಿಟಿ","ಮೀನು ತಿನ್ನುವ ಹಕ್ಕಿ","ಹದ್ದು"],tuna:["ಪಾದರಸ","ಟ್ಯೂನಾ"],farm:["ತರಕಾರಿಗಳ ಮೇಲೆ ಕೀಟನಾಶಕ","ಹೊಲದ ತರಕಾರಿ","ತರಕಾರಿ ತೊಳೆ"],plastic:["ಸೂಕ್ಷ್ಮ ಪ್ಲಾಸ್ಟಿಕ್","ಸಮುದ್ರದಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್"]},
    param:{C0:["ಸಾಂದ್ರತೆ"],B:["ಅಂಶ"],n:["ಹಂತ"]},
    bm:["ಜೈವಿಕ ವರ್ಧನೆ","ಜೈವಿಕ ಸಂಚಯನ","ಕೀಟನಾಶಕ","ಡಿಡಿಟಿ","ಸೂಕ್ಷ್ಮ ಪ್ಲಾಸ್ಟಿಕ್"]}
}
});
})(window.TB);
