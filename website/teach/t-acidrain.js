// Acid Rain & Air Chemistry — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='acidrain', tx=TB.tr(ID), J='⁠';   // word joiner: Ca⁠CO₃ is a formula, not a word
const lg=Math.log10, CACO3='Ca'+J+'CO₃';
// universal-indicator colour for a pH
const UI=[[0,[211,47,47]],[3,[255,152,0]],[5,[253,216,53]],[7,[67,160,71]],[9,[30,136,229]],[14,[123,31,162]]];
const uic=ph=>{ ph=clamp(ph,0,14); for(let i=1;i<UI.length;i++) if(ph<=UI[i][0]){ const [a,ca]=UI[i-1], [b,cb]=UI[i], f=(ph-a)/(b-a); return 'rgb('+ca.map((v,k)=>Math.round(v+(cb[k]-v)*f)).join(',')+')'; } return 'rgb(123,31,162)'; };
// rain water: [H⁺] (µM) = 2.5 from CO₂ + 2 × sulphuric acid left after the scrubber + nitric acid
function calc(p){ const n=(v,d)=>isFinite(+v)?+v:d, s=clamp(n(p.s,0),0,1000), no=clamp(n(p.n,0),0,1000), f=clamp(n(p.f,0),0,100), se=s*(1-f/100), h=2.5+2*se+no, ph=6-lg(h);
  return {s,no,f,se,h,ph,x:h/2.5,mg:(2*se+no)*0.05,acid:ph<5.55}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:51, short:'SO₂ + NOₓ → pH < 5.6',
hint:[],
route:[{re:'acid(ic)? rain|lluvia [aá]cida|scrubber|desulph?uri[sz]|desulfuri|flue.?gas|lavador de gases|desulfuraci', kw:'ar', s:12},
  {re:'\\bso2\\b|so₂|\\bnox\\b|noₓ|sulph?ur dioxide|nitrogen oxides|di[oó]xido de azufre|[oó]xidos de nitr', kw:'ar2', s:4}],   // beats Air Pollution's factory / chimney words when the prompt is about acid rain
formula:'[H⁺] = 2.5 + 2 × s × (1 − f) + n (µM) · pH = −log[H⁺]',
params:{ s:{l:'p.s',u:'µM',min:0,max:100,step:0.1}, n:{l:'p.n',u:'µM',min:0,max:100,step:0.1}, f:{l:'p.f',u:'%',min:0,max:99,step:1} },
examples:[
  {id:'taj',set:{s:20,n:10,f:0}},
  {id:'forest',set:{s:30,n:20,f:0}},
  {id:'plant',set:{s:40,n:15,f:90}},
  {id:'lake',set:{s:10,n:5,f:0}}
],
calc,
vals(p,r,ex){ return [[tx('v.s'),fmt(r.s)+' µM'],[tx('v.f'),fmt(r.f)+' %'],[tx('v.se'),fmt(r.se)+' µM'],[tx('v.n'),fmt(r.no)+' µM'],['[H⁺]',fmt(r.h)+' µM'],['pH',fmt(r.ph,2)],
  [tx('v.x'),'× '+fmt(r.x)],[tx('v.mg'),fmt(r.mg)+' mg'],[tx('v.k'),tx(r.acid?'w.acid':'w.clean')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], ph=fmt(r.ph,2);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['taj','forest','plant','lake'].includes(ex.id)?S('i.'+ex.id):'')+' '+S('smoke',{s:fmt(r.s),no:fmt(r.no)}));
  out.push(S('idea'));
  if(r.f>0) out.push(S('scrub',{s:fmt(r.s),f:fmt(r.f),se:fmt(r.se)}));
  out.push(S('acid',{se:fmt(r.se),no:fmt(r.no),h:fmt(r.h),x:fmt(r.x)}));
  out.push(r.acid?S('acidY',{ph,mg:fmt(r.mg)}):S('acidN',{ph}));
  if(ex.id==='lake'&&r.ph<5) out.push(S('fish'));
  out.push(S('try',{f:tx('p.f')}));
  return out; },
talk(p,r,ex){
  const t2=(r.acid?tx('t2a',{ph:fmt(r.ph,2),x:fmt(r.x),mg:fmt(r.mg)}):tx('t2c',{ph:fmt(r.ph,2)}))+(r.f>0?' '+tx('t2f',{f:fmt(r.f),s:fmt(r.s),se:fmt(r.se)}):'');
  return [tx('t1',{se:fmt(r.se),n:fmt(r.no),h:fmt(r.h),ph:fmt(r.ph,2)}),t2,tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const fin=t>=999;
  c.fillStyle=THEME.panel; rr(c,16,16,664,384,14); c.fill(); rr(c,692,16,252,384,14); c.fill();
  // ground
  c.fillStyle='#6d8b4a'; c.fillRect(24,330,648,62);
  // sources: a chimney (SO₂) with or without a scrubber, and a car (NOₓ)
  c.fillStyle='#78909c'; c.fillRect(70,170,40,160); c.fillStyle='#b71c1c'; c.fillRect(70,170,40,10); c.fillStyle='#90a4ae'; c.fillRect(40,260,100,70);
  if(r.f>0||ex.id==='plant'){ c.fillStyle='#4db6ac'; rr(c,150,220,50,110,8); c.fill(); label(c,CACO3,175,206,THEME.ink,11); c.strokeStyle='#4db6ac'; c.lineWidth=6; c.beginPath(); c.moveTo(110,240); c.lineTo(150,240); c.stroke(); }
  c.fillStyle='#e53935'; rr(c,230,300,70,24,8); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.arc(246,326,7,0,7); c.arc(284,326,7,0,7); c.fill();
  const nS=Math.round(clamp(r.se/4,0,12)), nN=Math.round(clamp(r.no/4,0,12)), cl=[300,40,620,130];
  const puff=(x0,y0,k,N,col,lab)=>{ for(let i=0;i<N;i++){ const u=fin?(i+0.5)/N:((t*0.25+i/N)%1), x=x0+(380+((i*37)%180)-x0)*u, y=y0+(100-y0)*u-30*Math.sin(u*3);
    c.globalAlpha=0.85; c.fillStyle=col; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.globalAlpha=1; } if(N) label(c,lab,x0+10,y0+24,col,12); };
  puff(90,160,0,nS,'#fdd835','SO₂'); puff(306,306,1,nN,'#a1887f','NOₓ');
  // the cloud where the acids form
  c.fillStyle='rgba(176,190,197,0.95)'; [[400,80,50],[460,64,58],[530,80,52],[580,92,40],[350,96,36]].forEach(([x,y,R])=>{ c.beginPath(); c.arc(x,y,R,0,7); c.fill(); });
  c.fillStyle='#263238'; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('SO₂ + ½O₂ + H₂O → H₂SO₄',470,76,240); c.fillText('2NO₂ + ½O₂ + H₂O → 2H'+J+'NO₃',470,100,240);
  // rain coloured by pH
  const rc=uic(r.ph); c.strokeStyle=rc; c.lineWidth=3; for(let i=0;i<22;i++){ const x=360+((i*53)%300), u=fin?((i*0.37)%1):((t*0.9+i*0.137)%1), y=140+u*186; c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+12); c.stroke(); }
  // what the rain falls on
  const dmg=clamp((5.6-r.ph)/1.6,0,1);
  if(ex.id==='taj'){ c.fillStyle='#f5f5f5'; c.fillRect(430,250,180,80); c.beginPath(); c.arc(520,250,48,Math.PI,0); c.fill(); c.fillRect(516,186,8,20); [420,612].forEach(x=>{ c.fillRect(x,220,14,110); });
    c.fillStyle='#8d6e63'; for(let k=0;k<Math.round(dmg*14);k++){ c.beginPath(); c.arc(440+((k*41)%160),262+((k*23)%60),3+(k%3),0,7); c.fill(); } }
  else if(ex.id==='forest'){ for(let k=0;k<6;k++){ const x=410+k*42, bad=k/6<dmg; c.fillStyle='#5d4037'; c.fillRect(x-4,290,8,40); c.fillStyle=bad?'#a1887f':'#2e7d32'; c.beginPath(); c.moveTo(x,220+(k%2)*10); c.lineTo(x-20,300); c.lineTo(x+20,300); c.closePath(); c.fill(); } }
  else if(ex.id==='plant'){ c.fillStyle='#546e7a'; c.fillRect(440,240,190,90); c.fillStyle='#ffd54f'; for(let k=0;k<4;k++) c.fillRect(456+k*44,262,24,18); c.fillStyle='#cfd8dc'; c.beginPath(); c.ellipse(600,240,30,52,0,Math.PI,0); c.fill();
    label(c,tx('c.gyp'),535,316,THEME.ink,11); }
  else { c.fillStyle=uic(r.ph+0.6); c.globalAlpha=0.75; c.beginPath(); c.ellipse(530,345,140,34,0,0,7); c.fill(); c.globalAlpha=1; const nf=r.ph>=5?4:r.ph>=4.5?2:0;
    for(let k=0;k<nf;k++){ const fx=430+((t*30+k*55)%200); c.fillStyle='#ff7043'; c.beginPath(); c.ellipse(fx,342+(k%2)*10,12,6,0,0,7); c.fill(); c.beginPath(); c.moveTo(fx-10,342+(k%2)*10); c.lineTo(fx-20,336+(k%2)*10); c.lineTo(fx-20,348+(k%2)*10); c.fill(); } }
  label(c,tx('c.'+ex.id),530,372,THEME.ink,12);
  // the pH scale with clean rain and this rain
  const Y=ph=>60+(clamp(ph,3,8)-3)/5*300; for(let i=0;i<50;i++){ const ph=3+i/10; c.fillStyle=uic(ph); c.fillRect(760,Y(ph),40,7); }
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; for(let v=3;v<=8;v++) c.fillText(String(v),752,Y(v));
  label(c,'pH',780,40,THEME.ink,14);
  const mk=(ph,col,txt)=>{ const y=Y(ph); c.fillStyle=col; c.beginPath(); c.moveTo(804,y); c.lineTo(818,y-8); c.lineTo(818,y+8); c.closePath(); c.fill(); label(c,txt,826,y,col,12,'left'); };
  mk(5.6,THEME.good,tx('c.clean')); const pr=fin?r.ph:5.6+(r.ph-5.6)*clamp((t%6)/2.5,0,1); mk(pr,THEME.force,tx('c.this',{ph:fmt(r.ph,2)}));
  if(r.ph<3) label(c,'pH < 3',818,48,THEME.force,12);
  // cards
  const cards=[['[H⁺]',fmt(r.h)+' µM',THEME.vel],['pH',fmt(r.ph,2),r.acid?THEME.force:THEME.good],[tx('c.x'),'× '+fmt(r.x),THEME.gold],[tx('c.mg'),fmt(r.mg)+' mg',THEME.fric]];
  cards.forEach(([A1,B1,col],i)=>{ const x=16+i*234, w=222; c.fillStyle=THEME.panel; rr(c,x,412,w,112,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A1,x+w/2,438,w-16); c.fillStyle=col; c.font='900 26px '+CF; c.fillText(B1,x+w/2,480,w-16); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{s:fmt(r.s),f:fmt(r.f),n:fmt(r.no)}),steps:[`H₂SO₄: ${fmt(r.s)} × (1 − ${fmt(r.f)} ÷ 100) = ${fmt(r.se)} µM`,`[H⁺] = 2.5 + 2 × ${fmt(r.se)} + ${fmt(r.no)} = ${fmt(r.h)} µM`,`pH = −log(${fmt(r.h)} × 10⁻⁶) = ${fmt(r.ph,2)}`],
    ans:'pH = '+fmt(r.ph,2)};
  const h2=pick([10,20,40,50,100,200]), p2=6-lg(h2);
  const q2={q:tx('q2',{h:h2}),steps:[`[H⁺] = ${h2} × 10⁻⁶ M`,`pH = −log(${h2} × 10⁻⁶) = 6 − log(${h2}) = ${fmt(p2,2)}`],ans:'pH = '+fmt(p2,2)};
  const x3=pick([20,40,60,80,100]), f3=pick([80,90,95]), out3=x3*(1-f3/100), rem3=x3-out3, lime=rem3*100/64;
  const q3={q:tx('q3',{x:x3,f:f3}),steps:[`${x3} × (1 − ${f3} ÷ 100) = ${fmt(out3)} t`,`${fmt(rem3)} × 100 ÷ 64 = ${fmt(lime)} t`],ans:tx('a3',{o:fmt(out3),l:fmt(lime)})};
  const a4=pick([4,4.2,4.3,4.5,4.6,4.8]), d4=+(5.6-a4).toFixed(1), k4=Math.pow(10,d4);
  const q4={q:tx('q4',{a:a4}),steps:[`10^(5.6 − ${a4}) = 10^${d4}`,`10^${d4} = ${fmt(k4)}`],ans:tx('a4',{k:fmt(k4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w)), got={};
  nums.forEach(n=>{ const a=after(x,n);
    if(/^%/.test(a)||has(a.slice(0,10),KW.pct)){ n.kind='used'; setP('f',n.v); got.f=1; return; }
    if(/^([µμu]\s?m\b|micromol|[µμ]mol)/.test(a)||has(a.slice(0,12),KW.um)){ n.kind='used'; const w=a.replace(/^([µμu]\s?m\b|micromol|[µμ]mol)/,'').slice(0,40).split(/[,;:.\d]| and | y | और | మరియు | மற்றும் | ಮತ್ತು /)[0];
      const k=has(w,KW.kn)?'n':has(w,KW.ks)?'s':!got.s?'s':'n'; if(!got[k]){ got[k]=1; setP(k,n.v); } } });
  const m=q.match(/\bph\s*(?:of|de|=|:|is|es)?\s*(\d+(?:\.\d+)?)/);
  if(m){ const t=+m[1]; nums.forEach(n=>{ if(!n.kind&&n.v===t) n.kind='used'; });
    if(t>2&&t<5.6&&!(got.s&&got.n)){ const P=x.p, f=clamp(+P.f||0,0,99), s=(Math.pow(10,6-t)-2.5-(+P.n||0))/(2*(1-f/100)); setP('s',clamp(s,0,100),tx('und.ph',{ph:fmt(t,2)})); } } },
tests:[
  ["en","acid rain eating away the marble of the Taj Mahal: 20 µM sulphuric acid and 10 µM nitric acid","taj",{"s":20,"n":10}],
  ["en","acid rain damage to a forest: dying trees, rain pH 4.1","forest",{"n":20}],
  ["en","coal power plant scrubber removes 90% of the SO2: is the rain still acid?","plant",{"f":90}],
  ["en","lake pH after acid rain: 10 µM sulphuric acid, 5 µM nitric acid, fish dying","lake",{"s":10,"n":5}],
  ["es","lluvia ácida sobre el mármol del Taj Mahal","taj",{"s":20}],
  ["es","lavador de gases de una central de carbón que elimina el 95% del SO2","plant",{"f":95}],
  ["hi","अम्ल वर्षा: झील का pH और मछलियाँ","lake",{"s":10}],
  ["te","ఆమ్ల వర్షం: తాజ్ మహల్ పాలరాయి","taj",{"n":10}],
  ["ta","அமில மழை: காடுகளில் மரங்கள் பாதிப்பு","forest",{"s":30}],
  ["kn","ಆಮ್ಲ ಮಳೆ: ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ಸ್ಕ್ರಬ್ಬರ್ 90%","plant",{"f":90}]
],
i18n:{
 en:{
  "sw.i.taj":"Rain falls on a white marble monument.","sw.i.forest":"Rain falls on a forest high in the hills.","sw.i.plant":"A coal power plant cleans its smoke with a scrubber.","sw.i.lake":"Rain falls into a lake full of fish.","sw.smoke":"Smoke has put {s} µM of sulphuric acid and {no} µM of nitric acid into the rain (µM: a tiny amount per litre).","sw.idea":"Smoke from coal and fuel turns into <b>acids</b> in clouds. Clean rain has <b>pH</b> 5.6; a lower pH is more acidic.","sw.scrub":"The scrubber removes {f}% of the sulphur gas, so {s} × (100 − {f}) ÷ 100 = {se} µM of sulphuric acid is left.","sw.acid":"Acid in the rain: 2.5 from clean air + 2 × {se} (sulphuric acid counts double) + {no} = <b>{h} µM</b>. That is {x} times clean rain (every 10 times more acid lowers the pH by 1).","sw.acidY":"So the pH is <b>{ph}</b>, below 5.6: this is <b>acid rain</b>. Each litre can eat away about {mg} mg of marble (mg: a thousandth of a gram).","sw.acidN":"So the pH is {ph}, about the same as clean rain: no acid rain.","sw.fish":"Below pH 5 many fish and their eggs cannot survive.","sw.try":"Try it: raise \"{f}\" and watch the pH climb back toward 5.6.",
  "name":"Acid Rain & Air Chemistry",
  "fsub":"s = sulphuric acid in rain from SO₂, n = nitric acid from NOₓ, f = share of SO₂ removed by a scrubber; 2.5 µM of H⁺ comes from CO₂ (clean rain, pH 5.6); 1 µM = 10⁻⁶ mol/L",
  "idea":"Burning coal and fuels releases sulphur dioxide (SO₂) and nitrogen oxides (NOₓ). In clouds they react with oxygen and water to make sulphuric and nitric acid, so the rain becomes more acidic than clean rain (pH 5.6). Acid rain eats marble, harms forests and lakes. Scrubbers and cleaner engines cut the gases at the source.",
  "p.s":"sulphuric acid from SO₂","p.n":"nitric acid from NOₓ","p.f":"scrubber removes",
  "ex.taj":"🕌 Marble monument (Taj Mahal, general)","ex.forest":"🌲 Forest damage","ex.plant":"🏭 Coal power plant scrubber","ex.lake":"🐟 Lake pH",
  "v.s":"sulphuric acid made","v.f":"removed by scrubber","v.se":"sulphuric acid left","v.n":"nitric acid","v.x":"more H⁺ than clean rain","v.mg":"marble dissolved per litre","v.k":"rain",
  "w.acid":"acid rain","w.clean":"like clean rain",
  "t1":"Rain water here: [H⁺] = 2.5 + 2 × {se} + {n} = {h} µM, so pH = −log[H⁺] = {ph}.",
  "t2a":"pH {ph} is below 5.6, so this is acid rain, with {x} times the H⁺ of clean rain. Each litre can dissolve about {mg} mg of marble (Ca⁠CO₃).",
  "t2c":"pH {ph} is about the same as clean rain (5.6): only dissolved CO₂ makes it slightly acidic.",
  "t2f":"The scrubber removes {f}% of the SO₂, so sulphuric acid falls from {s} to {se} µM.",
  "t3":"Ask: why is even clean rain slightly acidic (pH 5.6)? (CO₂ dissolves to make weak carbonic acid.) Which gas comes mostly from coal, and which from hot car engines?",
  "t4.taj":"Marble is Ca⁠CO₃: Ca⁠CO₃ + H₂SO₄ → Ca⁠SO₄ + H₂O + CO₂. White marble monuments such as the Taj Mahal are protected by limiting smoke from industries and traffic nearby and by careful cleaning.",
  "t4.forest":"Acid rain washes nutrients such as Ca²⁺ and Mg²⁺ out of the soil and frees harmful aluminium ions. Leaves and needles turn yellow and trees weaken, mostly in high forests often covered by cloud.",
  "t4.plant":"Coal contains a little sulphur. A scrubber sprays wet limestone through the smoke: Ca⁠CO₃ + SO₂ → Ca⁠SO₃ + CO₂, which then becomes gypsum (Ca⁠SO₄), used for plaster boards.",
  "t4.lake":"Many fish struggle below about pH 5, and their eggs suffer first. Lakes on limestone resist the change, because hydrogencarbonate neutralises the acid; some lakes are treated by adding lime.",
  "c.taj":"marble wears away","c.forest":"trees weaken","c.plant":"scrubber: SO₂ → gypsum","c.lake":"fish need pH above 5",
  "c.gyp":"power plant","c.clean":"clean rain 5.6","c.this":"this rain {ph}","c.x":"× clean rain","c.mg":"marble per litre",
  "q1":"On the board: rain gets {s} µM of sulphuric acid from SO₂ (the scrubber removes {f}%) and {n} µM of nitric acid from NOₓ. Find the pH of the rain (clean rain adds 2.5 µM of H⁺).",
  "q2":"A rain sample has [H⁺] = {h} µM. What is its pH?",
  "q3":"A coal power plant makes {x} tonnes of SO₂ a day, and its scrubber removes {f}%. How much SO₂ still escapes, and how much limestone does the scrubber use? (100 t of Ca⁠CO₃ for 64 t of SO₂)",
  "a3":"{o} t of SO₂ escapes; about {l} t of limestone is used",
  "q4":"Rain has pH {a}; clean rain has pH 5.6. How many times more H⁺ does this rain have?",
  "a4":"about {k} times",
  "und.ph":"rain pH {ph} → sulphuric acid"
 },
 es:{
  "sw.i.taj":"La lluvia cae sobre un monumento de mármol blanco.","sw.i.forest":"La lluvia cae sobre un bosque en lo alto de las colinas.","sw.i.plant":"Una central eléctrica de carbón limpia su humo con un lavador de gases.","sw.i.lake":"La lluvia cae en un lago lleno de peces.","sw.smoke":"El humo ha puesto en la lluvia {s} µM de ácido sulfúrico y {no} µM de ácido nítrico (µM: una cantidad diminuta por litro).","sw.idea":"El humo del carbón y de los combustibles se convierte en <b>ácidos</b> en las nubes. La lluvia limpia tiene <b>pH</b> 5.6; un pH más bajo es más ácido.","sw.scrub":"El lavador elimina el {f}% del gas de azufre, así que quedan {s} × (100 − {f}) ÷ 100 = {se} µM de ácido sulfúrico.","sw.acid":"Ácido en la lluvia: 2.5 del aire limpio + 2 × {se} (el ácido sulfúrico cuenta doble) + {no} = <b>{h} µM</b>. Es {x} veces la lluvia limpia (cada vez que hay 10 veces más ácido, el pH baja 1).","sw.acidY":"Así que el pH es <b>{ph}</b>, menor que 5.6: es <b>lluvia ácida</b>. Cada litro puede desgastar unos {mg} mg de mármol (mg: una milésima de gramo).","sw.acidN":"Así que el pH es {ph}, más o menos como la lluvia limpia: no hay lluvia ácida.","sw.fish":"Por debajo de pH 5 muchos peces y sus huevos no pueden sobrevivir.","sw.try":"Pruébalo: sube \"{f}\" y mira cómo el pH vuelve a subir hacia 5.6.",
  "name":"Lluvia ácida y química del aire",
  "fsub":"s = ácido sulfúrico en la lluvia procedente del SO₂, n = ácido nítrico procedente de los NOₓ, f = parte del SO₂ que elimina un lavador de gases; 2.5 µM de H⁺ vienen del CO₂ (lluvia limpia, pH 5.6); 1 µM = 10⁻⁶ mol/L",
  "idea":"Quemar carbón y combustibles libera dióxido de azufre (SO₂) y óxidos de nitrógeno (NOₓ). En las nubes reaccionan con oxígeno y agua y forman ácido sulfúrico y nítrico, así que la lluvia se vuelve más ácida que la lluvia limpia (pH 5.6). La lluvia ácida desgasta el mármol y daña bosques y lagos. Los lavadores de gases y los motores más limpios reducen los gases en su origen.",
  "p.s":"ácido sulfúrico del SO₂","p.n":"ácido nítrico de los NOₓ","p.f":"el lavador elimina",
  "ex.taj":"🕌 Monumento de mármol (Taj Mahal, general)","ex.forest":"🌲 Daños en el bosque","ex.plant":"🏭 Lavador de gases de una central de carbón","ex.lake":"🐟 pH de un lago",
  "v.s":"ácido sulfúrico formado","v.f":"eliminado por el lavador","v.se":"ácido sulfúrico restante","v.n":"ácido nítrico","v.x":"más H⁺ que la lluvia limpia","v.mg":"mármol disuelto por litro","v.k":"lluvia",
  "w.acid":"lluvia ácida","w.clean":"como lluvia limpia",
  "t1":"Agua de lluvia aquí: [H⁺] = 2.5 + 2 × {se} + {n} = {h} µM, así que pH = −log[H⁺] = {ph}.",
  "t2a":"pH {ph} está por debajo de 5.6: es lluvia ácida, con {x} veces el H⁺ de la lluvia limpia. Cada litro puede disolver unos {mg} mg de mármol (Ca⁠CO₃).",
  "t2c":"pH {ph} es casi igual al de la lluvia limpia (5.6): solo el CO₂ disuelto la hace un poco ácida.",
  "t2f":"El lavador elimina el {f}% del SO₂, así que el ácido sulfúrico baja de {s} a {se} µM.",
  "t3":"Pregunta: ¿por qué incluso la lluvia limpia es un poco ácida (pH 5.6)? (El CO₂ se disuelve y forma ácido carbónico débil.) ¿Qué gas viene sobre todo del carbón y cuál de los motores calientes de los coches?",
  "t4.taj":"El mármol es Ca⁠CO₃: Ca⁠CO₃ + H₂SO₄ → Ca⁠SO₄ + H₂O + CO₂. Los monumentos de mármol blanco como el Taj Mahal se protegen limitando el humo de industrias y tráfico cercanos y con una limpieza cuidadosa.",
  "t4.forest":"La lluvia ácida arrastra nutrientes del suelo como Ca²⁺ y Mg²⁺ y libera iones de aluminio dañinos. Hojas y agujas amarillean y los árboles se debilitan, sobre todo en bosques altos cubiertos a menudo por nubes.",
  "t4.plant":"El carbón contiene algo de azufre. Un lavador de gases rocía caliza húmeda a través del humo: Ca⁠CO₃ + SO₂ → Ca⁠SO₃ + CO₂, que luego se convierte en yeso (Ca⁠SO₄), usado en placas de yeso.",
  "t4.lake":"Muchos peces lo pasan mal por debajo de pH 5, y sus huevos sufren primero. Los lagos sobre caliza resisten el cambio porque el hidrogenocarbonato neutraliza el ácido; algunos lagos se tratan añadiendo cal.",
  "c.taj":"el mármol se desgasta","c.forest":"los árboles se debilitan","c.plant":"lavador: SO₂ → yeso","c.lake":"los peces necesitan pH > 5",
  "c.gyp":"central eléctrica","c.clean":"lluvia limpia 5.6","c.this":"esta lluvia {ph}","c.x":"× lluvia limpia","c.mg":"mármol por litro",
  "q1":"En la pizarra: la lluvia recibe {s} µM de ácido sulfúrico del SO₂ (el lavador elimina el {f}%) y {n} µM de ácido nítrico de los NOₓ. Halla el pH de la lluvia (la lluvia limpia aporta 2.5 µM de H⁺).",
  "q2":"Una muestra de lluvia tiene [H⁺] = {h} µM. ¿Cuál es su pH?",
  "q3":"Una central de carbón produce {x} toneladas de SO₂ al día y su lavador elimina el {f}%. ¿Cuánto SO₂ escapa y cuánta caliza usa el lavador? (100 t de Ca⁠CO₃ por cada 64 t de SO₂)",
  "a3":"escapan {o} t de SO₂; se usan unas {l} t de caliza",
  "q4":"Una lluvia tiene pH {a}; la lluvia limpia tiene pH 5.6. ¿Cuántas veces más H⁺ tiene esta lluvia?",
  "a4":"unas {k} veces",
  "und.ph":"pH de la lluvia {ph} → ácido sulfúrico"
 },
 hi:{
  "sw.i.taj":"सफ़ेद संगमरमर के एक स्मारक पर बारिश होती है।","sw.i.forest":"पहाड़ों पर ऊँचाई वाले एक जंगल में बारिश होती है।","sw.i.plant":"कोयले का एक बिजलीघर अपने धुएँ को स्क्रबर से साफ़ करता है।","sw.i.lake":"मछलियों से भरी एक झील में बारिश होती है।","sw.smoke":"धुएँ ने बारिश में {s} µM सल्फ्यूरिक अम्ल और {no} µM नाइट्रिक अम्ल मिला दिया है (µM: हर लीटर में बहुत थोड़ी मात्रा)।","sw.idea":"कोयले और ईंधन का धुआँ बादलों में <b>अम्ल</b> बन जाता है। साफ़ बारिश का <b>pH</b> 5.6 होता है; कम pH का मतलब ज़्यादा अम्लीय।","sw.scrub":"स्क्रबर सल्फर गैस का {f}% हटा देता है, इसलिए {s} × (100 − {f}) ÷ 100 = {se} µM सल्फ्यूरिक अम्ल बचता है।","sw.acid":"बारिश में अम्ल: साफ़ हवा से 2.5 + 2 × {se} (सल्फ्यूरिक अम्ल दो बार गिना जाता है) + {no} = <b>{h} µM</b>। यह साफ़ बारिश का {x} गुना है (अम्ल 10 गुना बढ़े तो pH 1 घटता है)।","sw.acidY":"इसलिए pH <b>{ph}</b> है, 5.6 से कम: यह <b>अम्ल वर्षा</b> है। हर लीटर लगभग {mg} mg संगमरमर घोल सकता है (mg: ग्राम का हज़ारवाँ भाग)।","sw.acidN":"इसलिए pH {ph} है, लगभग साफ़ बारिश जितना: अम्ल वर्षा नहीं।","sw.fish":"pH 5 से नीचे बहुत-सी मछलियाँ और उनके अंडे ज़िंदा नहीं रह पाते।","sw.try":"करके देखिए: \"{f}\" बढ़ाइए और pH को फिर से 5.6 की ओर चढ़ते देखिए।",
  "name":"अम्ल वर्षा और वायु रसायन",
  "fsub":"s = SO₂ से वर्षा में बना सल्फ्यूरिक अम्ल, n = NOₓ से बना नाइट्रिक अम्ल, f = स्क्रबर द्वारा हटाया गया SO₂ का भाग; 2.5 µM H⁺ CO₂ से आता है (साफ़ वर्षा, pH 5.6); 1 µM = 10⁻⁶ मोल/L",
  "idea":"कोयला और ईंधन जलाने से सल्फर डाइऑक्साइड (SO₂) और नाइट्रोजन के ऑक्साइड (NOₓ) निकलते हैं। बादलों में ये ऑक्सीजन और पानी से मिलकर सल्फ्यूरिक और नाइट्रिक अम्ल बनाते हैं, इसलिए वर्षा साफ़ वर्षा (pH 5.6) से अधिक अम्लीय हो जाती है। अम्ल वर्षा संगमरमर को घिसती है और जंगलों व झीलों को नुकसान पहुँचाती है। स्क्रबर और साफ़ इंजन इन गैसों को स्रोत पर ही घटाते हैं।",
  "p.s":"SO₂ से सल्फ्यूरिक अम्ल","p.n":"NOₓ से नाइट्रिक अम्ल","p.f":"स्क्रबर हटाता है",
  "ex.taj":"🕌 संगमरमर का स्मारक (ताजमहल, सामान्य)","ex.forest":"🌲 जंगल को नुकसान","ex.plant":"🏭 कोयला बिजलीघर का स्क्रबर","ex.lake":"🐟 झील का pH",
  "v.s":"बना सल्फ्यूरिक अम्ल","v.f":"स्क्रबर ने हटाया","v.se":"बचा सल्फ्यूरिक अम्ल","v.n":"नाइट्रिक अम्ल","v.x":"साफ़ वर्षा से अधिक H⁺","v.mg":"प्रति लीटर घुला संगमरमर","v.k":"वर्षा",
  "w.acid":"अम्ल वर्षा","w.clean":"साफ़ वर्षा जैसी",
  "t1":"यहाँ वर्षा का पानी: [H⁺] = 2.5 + 2 × {se} + {n} = {h} µM, इसलिए pH = −log[H⁺] = {ph}।",
  "t2a":"pH {ph} 5.6 से कम है, इसलिए यह अम्ल वर्षा है, जिसमें साफ़ वर्षा से {x} गुना H⁺ है। हर लीटर लगभग {mg} mg संगमरमर (Ca⁠CO₃) घोल सकता है।",
  "t2c":"pH {ph} लगभग साफ़ वर्षा (5.6) जैसा है: केवल घुली CO₂ इसे हल्का अम्लीय बनाती है।",
  "t2f":"स्क्रबर {f}% SO₂ हटाता है, इसलिए सल्फ्यूरिक अम्ल {s} से घटकर {se} µM रह जाता है।",
  "t3":"पूछिए: साफ़ वर्षा भी थोड़ी अम्लीय (pH 5.6) क्यों होती है? (CO₂ घुलकर दुर्बल कार्बोनिक अम्ल बनाती है।) कौन-सी गैस मुख्यतः कोयले से आती है और कौन-सी कारों के गरम इंजन से?",
  "t4.taj":"संगमरमर Ca⁠CO₃ है: Ca⁠CO₃ + H₂SO₄ → Ca⁠SO₄ + H₂O + CO₂। ताजमहल जैसे सफ़ेद संगमरमर के स्मारकों को आसपास के उद्योगों और यातायात का धुआँ सीमित करके और सावधानी से सफ़ाई करके बचाया जाता है।",
  "t4.forest":"अम्ल वर्षा मिट्टी से Ca²⁺ और Mg²⁺ जैसे पोषक तत्व बहा ले जाती है और हानिकारक एल्युमिनियम आयन छोड़ती है। पत्तियाँ और सुइयाँ पीली पड़ती हैं और पेड़ कमज़ोर होते हैं, ख़ासकर बादलों से घिरे ऊँचे जंगलों में।",
  "t4.plant":"कोयले में थोड़ा सल्फर होता है। स्क्रबर धुएँ में गीला चूना पत्थर छिड़कता है: Ca⁠CO₃ + SO₂ → Ca⁠SO₃ + CO₂, जो फिर जिप्सम (Ca⁠SO₄) बनता है, जिससे प्लास्टर बोर्ड बनते हैं।",
  "t4.lake":"लगभग pH 5 से नीचे कई मछलियाँ मुश्किल में पड़ती हैं, और पहले उनके अंडे प्रभावित होते हैं। चूना पत्थर पर बनी झीलें बदलाव का विरोध करती हैं, क्योंकि हाइड्रोजनकार्बोनेट अम्ल को उदासीन करता है; कुछ झीलों में चूना डालकर उपचार करते हैं।",
  "c.taj":"संगमरमर घिसता है","c.forest":"पेड़ कमज़ोर होते हैं","c.plant":"स्क्रबर: SO₂ → जिप्सम","c.lake":"मछलियों को pH 5 से ऊपर चाहिए",
  "c.gyp":"बिजलीघर","c.clean":"साफ़ वर्षा 5.6","c.this":"यह वर्षा {ph}","c.x":"× साफ़ वर्षा","c.mg":"प्रति लीटर संगमरमर",
  "q1":"बोर्ड पर: वर्षा को SO₂ से {s} µM सल्फ्यूरिक अम्ल (स्क्रबर {f}% हटाता है) और NOₓ से {n} µM नाइट्रिक अम्ल मिलता है। वर्षा का pH ज्ञात कीजिए (साफ़ वर्षा 2.5 µM H⁺ जोड़ती है)।",
  "q2":"वर्षा के एक नमूने में [H⁺] = {h} µM है। उसका pH क्या है?",
  "q3":"एक कोयला बिजलीघर रोज़ {x} टन SO₂ बनाता है, और उसका स्क्रबर {f}% हटाता है। कितनी SO₂ फिर भी निकलती है, और स्क्रबर कितना चूना पत्थर लेता है? (64 t SO₂ के लिए 100 t Ca⁠CO₃)",
  "a3":"{o} t SO₂ निकलती है; लगभग {l} t चूना पत्थर लगता है",
  "q4":"एक वर्षा का pH {a} है; साफ़ वर्षा का pH 5.6। इस वर्षा में कितने गुना अधिक H⁺ है?",
  "a4":"लगभग {k} गुना",
  "und.ph":"वर्षा pH {ph} → सल्फ्यूरिक अम्ल"
 },
 te:{
  "sw.i.taj":"తెల్లని పాలరాతి స్మారకంపై వర్షం పడుతుంది.","sw.i.forest":"కొండల పైభాగంలోని అడవిపై వర్షం పడుతుంది.","sw.i.plant":"బొగ్గు విద్యుత్ కేంద్రం తన పొగను స్క్రబ్బర్‌తో శుభ్రం చేస్తుంది.","sw.i.lake":"చేపలతో నిండిన చెరువులో వర్షం పడుతుంది.","sw.smoke":"పొగ వర్షంలో {s} µM సల్ఫ్యూరిక్ ఆమ్లం, {no} µM నైట్రిక్ ఆమ్లం కలిపింది (µM: లీటరుకు చాలా చిన్న పరిమాణం).","sw.idea":"బొగ్గు, ఇంధనాల పొగ మేఘాలలో <b>ఆమ్లాలుగా</b> మారుతుంది. శుభ్రమైన వర్షం <b>pH</b> 5.6; తక్కువ pH అంటే ఎక్కువ ఆమ్లత్వం.","sw.scrub":"స్క్రబ్బర్ సల్ఫర్ వాయువులో {f}% తొలగిస్తుంది, కాబట్టి {s} × (100 − {f}) ÷ 100 = {se} µM సల్ఫ్యూరిక్ ఆమ్లం మిగులుతుంది.","sw.acid":"వర్షంలో ఆమ్లం: శుభ్రమైన గాలి నుంచి 2.5 + 2 × {se} (సల్ఫ్యూరిక్ ఆమ్లం రెండుసార్లు లెక్కిస్తారు) + {no} = <b>{h} µM</b>. ఇది శుభ్రమైన వర్షానికి {x} రెట్లు (ఆమ్లం 10 రెట్లు పెరిగిన ప్రతిసారి pH 1 తగ్గుతుంది).","sw.acidY":"కాబట్టి pH <b>{ph}</b>, 5.6 కంటే తక్కువ: ఇది <b>ఆమ్ల వర్షం</b>. ప్రతి లీటరు సుమారు {mg} mg పాలరాతిని కరిగించగలదు (mg: గ్రాములో వెయ్యో వంతు).","sw.acidN":"కాబట్టి pH {ph}, దాదాపు శుభ్రమైన వర్షంలాగే: ఆమ్ల వర్షం కాదు.","sw.fish":"pH 5 కంటే తక్కువైతే చాలా చేపలు, వాటి గుడ్లు బతకలేవు.","sw.try":"ప్రయత్నించండి: \"{f}\" పెంచి pH మళ్లీ 5.6 వైపు ఎక్కడం చూడండి.",
  "name":"ఆమ్ల వర్షం, వాయు రసాయనశాస్త్రం",
  "fsub":"s = SO₂ నుండి వర్షంలో ఏర్పడిన సల్ఫ్యూరిక్ ఆమ్లం, n = NOₓ నుండి నైట్రిక్ ఆమ్లం, f = స్క్రబ్బర్ తొలగించే SO₂ భాగం; 2.5 µM H⁺ CO₂ నుండి వస్తుంది (శుభ్రమైన వర్షం, pH 5.6); 1 µM = 10⁻⁶ మోల్/L",
  "idea":"బొగ్గు, ఇంధనాలను మండిస్తే సల్ఫర్ డయాక్సైడ్ (SO₂), నైట్రోజన్ ఆక్సైడ్లు (NOₓ) విడుదలవుతాయి. మేఘాలలో ఇవి ఆక్సిజన్, నీటితో చర్య జరిపి సల్ఫ్యూరిక్, నైట్రిక్ ఆమ్లాలను ఏర్పరుస్తాయి; అందువల్ల వర్షం శుభ్రమైన వర్షం (pH 5.6) కంటే ఎక్కువ ఆమ్లంగా మారుతుంది. ఆమ్ల వర్షం పాలరాయిని అరగదీస్తుంది, అడవులకు, సరస్సులకు హాని చేస్తుంది. స్క్రబ్బర్లు, శుభ్రమైన ఇంజిన్లు ఈ వాయువులను మూలంలోనే తగ్గిస్తాయి.",
  "p.s":"SO₂ నుండి సల్ఫ్యూరిక్ ఆమ్లం","p.n":"NOₓ నుండి నైట్రిక్ ఆమ్లం","p.f":"స్క్రబ్బర్ తొలగించేది",
  "ex.taj":"🕌 పాలరాతి కట్టడం (తాజ్ మహల్, సాధారణ)","ex.forest":"🌲 అడవికి హాని","ex.plant":"🏭 బొగ్గు విద్యుత్ కేంద్రం స్క్రబ్బర్","ex.lake":"🐟 సరస్సు pH",
  "v.s":"ఏర్పడిన సల్ఫ్యూరిక్ ఆమ్లం","v.f":"స్క్రబ్బర్ తొలగించింది","v.se":"మిగిలిన సల్ఫ్యూరిక్ ఆమ్లం","v.n":"నైట్రిక్ ఆమ్లం","v.x":"శుభ్ర వర్షం కంటే ఎక్కువ H⁺","v.mg":"లీటరుకు కరిగిన పాలరాయి","v.k":"వర్షం",
  "w.acid":"ఆమ్ల వర్షం","w.clean":"శుభ్రమైన వర్షంలా",
  "t1":"ఇక్కడ వర్షపు నీరు: [H⁺] = 2.5 + 2 × {se} + {n} = {h} µM, కాబట్టి pH = −log[H⁺] = {ph}.",
  "t2a":"pH {ph} అనేది 5.6 కంటే తక్కువ, కాబట్టి ఇది ఆమ్ల వర్షం; శుభ్రమైన వర్షం కంటే {x} రెట్లు H⁺. ప్రతి లీటరు సుమారు {mg} mg పాలరాయిని (Ca⁠CO₃) కరిగించగలదు.",
  "t2c":"pH {ph} దాదాపు శుభ్రమైన వర్షం (5.6) లాగే ఉంది: కరిగిన CO₂ మాత్రమే దాన్ని కొంచెం ఆమ్లంగా చేస్తుంది.",
  "t2f":"స్క్రబ్బర్ {f}% SO₂ ను తొలగిస్తుంది, కాబట్టి సల్ఫ్యూరిక్ ఆమ్లం {s} నుండి {se} µM కి తగ్గుతుంది.",
  "t3":"అడగండి: శుభ్రమైన వర్షం కూడా కొంచెం ఆమ్లంగా (pH 5.6) ఎందుకు ఉంటుంది? (CO₂ కరిగి బలహీన కార్బోనిక్ ఆమ్లం ఏర్పడుతుంది.) ఏ వాయువు ఎక్కువగా బొగ్గు నుండి, ఏది కార్ల వేడి ఇంజిన్ల నుండి వస్తుంది?",
  "t4.taj":"పాలరాయి అంటే Ca⁠CO₃: Ca⁠CO₃ + H₂SO₄ → Ca⁠SO₄ + H₂O + CO₂. తాజ్ మహల్ వంటి తెల్లని పాలరాతి కట్టడాలను చుట్టుపక్కల పరిశ్రమలు, వాహనాల పొగను పరిమితం చేసి, జాగ్రత్తగా శుభ్రం చేసి రక్షిస్తారు.",
  "t4.forest":"ఆమ్ల వర్షం నేల నుండి Ca²⁺, Mg²⁺ వంటి పోషకాలను కడిగివేసి హానికరమైన అల్యూమినియం అయాన్లను విడుదల చేస్తుంది. ఆకులు, సూదిఆకులు పసుపు రంగుకు మారి చెట్లు బలహీనపడతాయి, ముఖ్యంగా తరచూ మేఘాలు కమ్మే ఎత్తైన అడవులలో.",
  "t4.plant":"బొగ్గులో కొంచెం సల్ఫర్ ఉంటుంది. స్క్రబ్బర్ పొగ గుండా తడి సున్నపురాయిని చల్లుతుంది: Ca⁠CO₃ + SO₂ → Ca⁠SO₃ + CO₂, అది తర్వాత జిప్సం (Ca⁠SO₄) గా మారుతుంది; దాంతో ప్లాస్టర్ బోర్డులు చేస్తారు.",
  "t4.lake":"సుమారు pH 5 కంటే తక్కువ వద్ద చాలా చేపలు ఇబ్బంది పడతాయి, ముందుగా వాటి గుడ్లు దెబ్బతింటాయి. సున్నపురాయి మీద ఉన్న సరస్సులు మార్పును అడ్డుకుంటాయి, ఎందుకంటే హైడ్రోజన్ కార్బొనేట్ ఆమ్లాన్ని తటస్థీకరిస్తుంది; కొన్ని సరస్సులకు సున్నం కలిపి చికిత్స చేస్తారు.",
  "c.taj":"పాలరాయి అరిగిపోతుంది","c.forest":"చెట్లు బలహీనపడతాయి","c.plant":"స్క్రబ్బర్: SO₂ → జిప్సం","c.lake":"చేపలకు pH 5 పైన కావాలి",
  "c.gyp":"విద్యుత్ కేంద్రం","c.clean":"శుభ్ర వర్షం 5.6","c.this":"ఈ వర్షం {ph}","c.x":"× శుభ్ర వర్షం","c.mg":"లీటరుకు పాలరాయి",
  "q1":"బోర్డుపై: వర్షానికి SO₂ నుండి {s} µM సల్ఫ్యూరిక్ ఆమ్లం (స్క్రబ్బర్ {f}% తొలగిస్తుంది), NOₓ నుండి {n} µM నైట్రిక్ ఆమ్లం చేరుతాయి. వర్షం pH కనుగొనండి (శుభ్రమైన వర్షం 2.5 µM H⁺ కలుపుతుంది).",
  "q2":"ఒక వర్షపు నమూనాలో [H⁺] = {h} µM. దాని pH ఎంత?",
  "q3":"ఒక బొగ్గు విద్యుత్ కేంద్రం రోజుకు {x} టన్నుల SO₂ చేస్తుంది, దాని స్క్రబ్బర్ {f}% తొలగిస్తుంది. ఇంకా ఎంత SO₂ బయటకు పోతుంది, స్క్రబ్బర్ ఎంత సున్నపురాయి వాడుతుంది? (64 t SO₂ కు 100 t Ca⁠CO₃)",
  "a3":"{o} t SO₂ బయటకు పోతుంది; సుమారు {l} t సున్నపురాయి వాడతారు",
  "q4":"ఒక వర్షం pH {a}; శుభ్రమైన వర్షం pH 5.6. ఈ వర్షంలో ఎన్ని రెట్లు ఎక్కువ H⁺ ఉంది?",
  "a4":"సుమారు {k} రెట్లు",
  "und.ph":"వర్షం pH {ph} → సల్ఫ్యూరిక్ ఆమ్లం"
 },
 ta:{
  "sw.i.taj":"வெள்ளைப் பளிங்கு நினைவுச்சின்னத்தின் மீது மழை பெய்கிறது.","sw.i.forest":"மலைகளில் உயரே உள்ள காட்டில் மழை பெய்கிறது.","sw.i.plant":"ஒரு நிலக்கரி மின் நிலையம் தன் புகையை ஸ்க்ரப்பரால் சுத்தம் செய்கிறது.","sw.i.lake":"மீன்கள் நிறைந்த ஏரியில் மழை பெய்கிறது.","sw.smoke":"புகை மழையில் {s} µM கந்தக அமிலத்தையும் {no} µM நைட்ரிக் அமிலத்தையும் சேர்த்துள்ளது (µM: லிட்டருக்கு மிகச் சிறிய அளவு).","sw.idea":"நிலக்கரி, எரிபொருள் புகை மேகங்களில் <b>அமிலங்களாக</b> மாறுகிறது. சுத்தமான மழையின் <b>pH</b> 5.6; குறைந்த pH என்றால் அதிக அமிலத்தன்மை.","sw.scrub":"ஸ்க்ரப்பர் கந்தக வாயுவில் {f}% ஐ அகற்றுகிறது, எனவே {s} × (100 − {f}) ÷ 100 = {se} µM கந்தக அமிலம் மீதமுள்ளது.","sw.acid":"மழையில் அமிலம்: சுத்தமான காற்றிலிருந்து 2.5 + 2 × {se} (கந்தக அமிலம் இருமுறை எண்ணப்படுகிறது) + {no} = <b>{h} µM</b>. இது சுத்தமான மழையின் {x} மடங்கு (அமிலம் 10 மடங்கு கூடும்போதெல்லாம் pH 1 குறைகிறது).","sw.acidY":"எனவே pH <b>{ph}</b>, 5.6 க்குக் கீழ்: இது <b>அமில மழை</b>. ஒவ்வொரு லிட்டரும் சுமார் {mg} mg பளிங்கை அரிக்கக்கூடும் (mg: ஒரு கிராமில் ஆயிரத்தில் ஒரு பங்கு).","sw.acidN":"எனவே pH {ph}, ஏறக்குறைய சுத்தமான மழை போலவே: அமில மழை இல்லை.","sw.fish":"pH 5 க்குக் கீழ் பல மீன்களும் அவற்றின் முட்டைகளும் உயிர்வாழ முடியாது.","sw.try":"முயன்று பாருங்கள்: \"{f}\" ஐ உயர்த்தி, pH மீண்டும் 5.6 நோக்கி ஏறுவதைப் பாருங்கள்.",
  "name":"அமில மழையும் காற்று வேதியியலும்",
  "fsub":"s = SO₂ இலிருந்து மழையில் உருவாகும் கந்தக அமிலம், n = NOₓ இலிருந்து நைட்ரிக் அமிலம், f = ஸ்க்ரப்பர் அகற்றும் SO₂ பங்கு; 2.5 µM H⁺ CO₂ இலிருந்து வருகிறது (தூய மழை, pH 5.6); 1 µM = 10⁻⁶ மோல்/L",
  "idea":"நிலக்கரியும் எரிபொருள்களும் எரியும்போது சல்பர் டைஆக்சைடு (SO₂), நைட்ரஜன் ஆக்சைடுகள் (NOₓ) வெளியாகின்றன. மேகங்களில் இவை ஆக்சிஜன், நீருடன் வினைபுரிந்து கந்தக அமிலம், நைட்ரிக் அமிலம் ஆகியவற்றை உருவாக்குகின்றன; எனவே மழை தூய மழையை (pH 5.6) விட அதிக அமிலமாகிறது. அமில மழை சலவைக்கல்லை அரிக்கிறது, காடுகளுக்கும் ஏரிகளுக்கும் தீங்கு செய்கிறது. ஸ்க்ரப்பர்களும் தூய இயந்திரங்களும் இந்த வாயுக்களை மூலத்திலேயே குறைக்கின்றன.",
  "p.s":"SO₂ இலிருந்து கந்தக அமிலம்","p.n":"NOₓ இலிருந்து நைட்ரிக் அமிலம்","p.f":"ஸ்க்ரப்பர் அகற்றுவது",
  "ex.taj":"🕌 சலவைக்கல் நினைவுச்சின்னம் (தாஜ்மஹால், பொது)","ex.forest":"🌲 காட்டுக்குப் பாதிப்பு","ex.plant":"🏭 நிலக்கரி மின்நிலைய ஸ்க்ரப்பர்","ex.lake":"🐟 ஏரியின் pH",
  "v.s":"உருவான கந்தக அமிலம்","v.f":"ஸ்க்ரப்பர் அகற்றியது","v.se":"மீதமுள்ள கந்தக அமிலம்","v.n":"நைட்ரிக் அமிலம்","v.x":"தூய மழையைவிட அதிக H⁺","v.mg":"லிட்டருக்குக் கரைந்த சலவைக்கல்","v.k":"மழை",
  "w.acid":"அமில மழை","w.clean":"தூய மழை போல",
  "t1":"இங்கே மழைநீர்: [H⁺] = 2.5 + 2 × {se} + {n} = {h} µM, எனவே pH = −log[H⁺] = {ph}.",
  "t2a":"pH {ph} என்பது 5.6 ஐவிடக் குறைவு, எனவே இது அமில மழை; தூய மழையைவிட {x} மடங்கு H⁺. ஒவ்வொரு லிட்டரும் சுமார் {mg} mg சலவைக்கல்லை (Ca⁠CO₃) கரைக்கும்.",
  "t2c":"pH {ph} ஏறக்குறைய தூய மழை (5.6) போன்றது: கரைந்த CO₂ மட்டுமே அதைச் சற்று அமிலமாக்குகிறது.",
  "t2f":"ஸ்க்ரப்பர் {f}% SO₂ ஐ அகற்றுகிறது, எனவே கந்தக அமிலம் {s} இலிருந்து {se} µM ஆகக் குறைகிறது.",
  "t3":"கேளுங்கள்: தூய மழையும் ஏன் சற்று அமிலமாக (pH 5.6) உள்ளது? (CO₂ கரைந்து வலிமை குறைந்த கார்பானிக் அமிலம் உருவாகிறது.) எந்த வாயு பெரும்பாலும் நிலக்கரியிலிருந்து, எது கார்களின் சூடான இயந்திரங்களிலிருந்து வருகிறது?",
  "t4.taj":"சலவைக்கல் என்பது Ca⁠CO₃: Ca⁠CO₃ + H₂SO₄ → Ca⁠SO₄ + H₂O + CO₂. தாஜ்மஹால் போன்ற வெண்ணிற சலவைக்கல் நினைவுச்சின்னங்கள் அருகிலுள்ள தொழிற்சாலை, போக்குவரத்துப் புகையைக் கட்டுப்படுத்தியும் கவனமாகச் சுத்தம் செய்தும் பாதுகாக்கப்படுகின்றன.",
  "t4.forest":"அமில மழை மண்ணிலிருந்து Ca²⁺, Mg²⁺ போன்ற ஊட்டச்சத்துகளை அடித்துச் சென்று தீங்கான அலுமினிய அயனிகளை விடுவிக்கிறது. இலைகளும் ஊசியிலைகளும் மஞ்சளாகி மரங்கள் பலவீனமடைகின்றன, குறிப்பாக அடிக்கடி மேகம் சூழும் உயரமான காடுகளில்.",
  "t4.plant":"நிலக்கரியில் சிறிது கந்தகம் உள்ளது. ஸ்க்ரப்பர் புகையினூடே ஈரமான சுண்ணாம்புக்கல்லைத் தெளிக்கிறது: Ca⁠CO₃ + SO₂ → Ca⁠SO₃ + CO₂, அது பின்னர் ஜிப்சம் (Ca⁠SO₄) ஆகிறது; அதிலிருந்து பூச்சுப் பலகைகள் செய்யப்படுகின்றன.",
  "t4.lake":"சுமார் pH 5 க்குக் கீழே பல மீன்கள் சிரமப்படுகின்றன, முதலில் அவற்றின் முட்டைகள் பாதிக்கப்படுகின்றன. சுண்ணாம்புக்கல் மீதுள்ள ஏரிகள் மாற்றத்தைத் தாங்குகின்றன, ஏனெனில் ஹைட்ரஜன் கார்பனேட் அமிலத்தை நடுநிலையாக்குகிறது; சில ஏரிகளில் சுண்ணாம்பு சேர்த்துச் சரிசெய்கிறார்கள்.",
  "c.taj":"சலவைக்கல் அரிக்கப்படுகிறது","c.forest":"மரங்கள் பலவீனமடைகின்றன","c.plant":"ஸ்க்ரப்பர்: SO₂ → ஜிப்சம்","c.lake":"மீன்களுக்கு pH 5 க்கு மேல் தேவை",
  "c.gyp":"மின்நிலையம்","c.clean":"தூய மழை 5.6","c.this":"இந்த மழை {ph}","c.x":"× தூய மழை","c.mg":"லிட்டருக்குச் சலவைக்கல்",
  "q1":"பலகையில்: மழைக்கு SO₂ இலிருந்து {s} µM கந்தக அமிலம் (ஸ்க்ரப்பர் {f}% அகற்றுகிறது), NOₓ இலிருந்து {n} µM நைட்ரிக் அமிலம் சேர்கின்றன. மழையின் pH ஐக் காண்க (தூய மழை 2.5 µM H⁺ சேர்க்கிறது).",
  "q2":"ஒரு மழை மாதிரியில் [H⁺] = {h} µM. அதன் pH என்ன?",
  "q3":"ஒரு நிலக்கரி மின்நிலையம் நாளுக்கு {x} டன் SO₂ உருவாக்குகிறது, அதன் ஸ்க்ரப்பர் {f}% அகற்றுகிறது. இன்னும் எவ்வளவு SO₂ வெளியேறுகிறது, ஸ்க்ரப்பர் எவ்வளவு சுண்ணாம்புக்கல் பயன்படுத்துகிறது? (64 t SO₂ க்கு 100 t Ca⁠CO₃)",
  "a3":"{o} t SO₂ வெளியேறுகிறது; சுமார் {l} t சுண்ணாம்புக்கல் பயன்படுகிறது",
  "q4":"ஒரு மழையின் pH {a}; தூய மழையின் pH 5.6. இந்த மழையில் எத்தனை மடங்கு அதிக H⁺ உள்ளது?",
  "a4":"சுமார் {k} மடங்கு",
  "und.ph":"மழை pH {ph} → கந்தக அமிலம்"
 },
 kn:{
  "sw.i.taj":"ಬಿಳಿ ಅಮೃತಶಿಲೆಯ ಸ್ಮಾರಕದ ಮೇಲೆ ಮಳೆ ಬೀಳುತ್ತದೆ.","sw.i.forest":"ಬೆಟ್ಟಗಳ ಮೇಲಿನ ಕಾಡಿನ ಮೇಲೆ ಮಳೆ ಬೀಳುತ್ತದೆ.","sw.i.plant":"ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಸ್ಥಾವರ ತನ್ನ ಹೊಗೆಯನ್ನು ಸ್ಕ್ರಬ್ಬರ್‌ನಿಂದ ಶುದ್ಧ ಮಾಡುತ್ತದೆ.","sw.i.lake":"ಮೀನುಗಳಿಂದ ತುಂಬಿದ ಸರೋವರಕ್ಕೆ ಮಳೆ ಬೀಳುತ್ತದೆ.","sw.smoke":"ಹೊಗೆ ಮಳೆಯಲ್ಲಿ {s} µM ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ ಮತ್ತು {no} µM ನೈಟ್ರಿಕ್ ಆಮ್ಲವನ್ನು ಸೇರಿಸಿದೆ (µM: ಲೀಟರ್‌ಗೆ ತುಂಬಾ ಸಣ್ಣ ಪ್ರಮಾಣ).","sw.idea":"ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಇಂಧನದ ಹೊಗೆ ಮೋಡಗಳಲ್ಲಿ <b>ಆಮ್ಲಗಳಾಗಿ</b> ಬದಲಾಗುತ್ತದೆ. ಶುದ್ಧ ಮಳೆಯ <b>pH</b> 5.6; ಕಡಿಮೆ pH ಎಂದರೆ ಹೆಚ್ಚು ಆಮ್ಲೀಯ.","sw.scrub":"ಸ್ಕ್ರಬ್ಬರ್ ಸಲ್ಫರ್ ಅನಿಲದ {f}% ತೆಗೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ {s} × (100 − {f}) ÷ 100 = {se} µM ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ ಉಳಿಯುತ್ತದೆ.","sw.acid":"ಮಳೆಯಲ್ಲಿ ಆಮ್ಲ: ಶುದ್ಧ ಗಾಳಿಯಿಂದ 2.5 + 2 × {se} (ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲವನ್ನು ಎರಡು ಬಾರಿ ಎಣಿಸಲಾಗುತ್ತದೆ) + {no} = <b>{h} µM</b>. ಇದು ಶುದ್ಧ ಮಳೆಯ {x} ಪಟ್ಟು (ಆಮ್ಲ 10 ಪಟ್ಟು ಹೆಚ್ಚಿದಾಗಲೆಲ್ಲ pH 1 ಇಳಿಯುತ್ತದೆ).","sw.acidY":"ಆದ್ದರಿಂದ pH <b>{ph}</b>, 5.6 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಇದು <b>ಆಮ್ಲ ಮಳೆ</b>. ಪ್ರತಿ ಲೀಟರ್ ಸುಮಾರು {mg} mg ಅಮೃತಶಿಲೆಯನ್ನು ಸವೆಸಬಹುದು (mg: ಗ್ರಾಂನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.acidN":"ಆದ್ದರಿಂದ pH {ph}, ಸುಮಾರು ಶುದ್ಧ ಮಳೆಯಷ್ಟೇ: ಆಮ್ಲ ಮಳೆ ಇಲ್ಲ.","sw.fish":"pH 5 ಕ್ಕಿಂತ ಕೆಳಗೆ ಅನೇಕ ಮೀನುಗಳು ಮತ್ತು ಅವುಗಳ ಮೊಟ್ಟೆಗಳು ಬದುಕಲಾರವು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"{f}\" ಹೆಚ್ಚಿಸಿ, pH ಮತ್ತೆ 5.6 ರ ಕಡೆಗೆ ಏರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಆಮ್ಲ ಮಳೆ ಮತ್ತು ವಾಯು ರಸಾಯನಶಾಸ್ತ್ರ",
  "fsub":"s = SO₂ ನಿಂದ ಮಳೆಯಲ್ಲಿ ಉಂಟಾದ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ, n = NOₓ ನಿಂದ ನೈಟ್ರಿಕ್ ಆಮ್ಲ, f = ಸ್ಕ್ರಬ್ಬರ್ ತೆಗೆಯುವ SO₂ ಭಾಗ; 2.5 µM H⁺ CO₂ ನಿಂದ ಬರುತ್ತದೆ (ಶುದ್ಧ ಮಳೆ, pH 5.6); 1 µM = 10⁻⁶ ಮೋಲ್/L",
  "idea":"ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಇಂಧನಗಳನ್ನು ಸುಟ್ಟಾಗ ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್ (SO₂) ಮತ್ತು ನೈಟ್ರೋಜನ್ ಆಕ್ಸೈಡ್‌ಗಳು (NOₓ) ಬಿಡುಗಡೆಯಾಗುತ್ತವೆ. ಮೋಡಗಳಲ್ಲಿ ಇವು ಆಮ್ಲಜನಕ ಮತ್ತು ನೀರಿನೊಂದಿಗೆ ವರ್ತಿಸಿ ಸಲ್ಫ್ಯೂರಿಕ್ ಮತ್ತು ನೈಟ್ರಿಕ್ ಆಮ್ಲ ಮಾಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಮಳೆ ಶುದ್ಧ ಮಳೆಗಿಂತ (pH 5.6) ಹೆಚ್ಚು ಆಮ್ಲೀಯವಾಗುತ್ತದೆ. ಆಮ್ಲ ಮಳೆ ಅಮೃತಶಿಲೆಯನ್ನು ಸವೆಸುತ್ತದೆ, ಕಾಡು ಮತ್ತು ಸರೋವರಗಳಿಗೆ ಹಾನಿ ಮಾಡುತ್ತದೆ. ಸ್ಕ್ರಬ್ಬರ್‌ಗಳು ಮತ್ತು ಶುದ್ಧ ಎಂಜಿನ್‌ಗಳು ಈ ಅನಿಲಗಳನ್ನು ಮೂಲದಲ್ಲೇ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.",
  "p.s":"SO₂ ನಿಂದ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ","p.n":"NOₓ ನಿಂದ ನೈಟ್ರಿಕ್ ಆಮ್ಲ","p.f":"ಸ್ಕ್ರಬ್ಬರ್ ತೆಗೆಯುವುದು",
  "ex.taj":"🕌 ಅಮೃತಶಿಲೆಯ ಸ್ಮಾರಕ (ತಾಜ್ ಮಹಲ್, ಸಾಮಾನ್ಯ)","ex.forest":"🌲 ಕಾಡಿಗೆ ಹಾನಿ","ex.plant":"🏭 ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ಸ್ಕ್ರಬ್ಬರ್","ex.lake":"🐟 ಸರೋವರದ pH",
  "v.s":"ಉಂಟಾದ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ","v.f":"ಸ್ಕ್ರಬ್ಬರ್ ತೆಗೆದದ್ದು","v.se":"ಉಳಿದ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ","v.n":"ನೈಟ್ರಿಕ್ ಆಮ್ಲ","v.x":"ಶುದ್ಧ ಮಳೆಗಿಂತ ಹೆಚ್ಚು H⁺","v.mg":"ಲೀಟರ್‌ಗೆ ಕರಗಿದ ಅಮೃತಶಿಲೆ","v.k":"ಮಳೆ",
  "w.acid":"ಆಮ್ಲ ಮಳೆ","w.clean":"ಶುದ್ಧ ಮಳೆಯಂತೆ",
  "t1":"ಇಲ್ಲಿ ಮಳೆನೀರು: [H⁺] = 2.5 + 2 × {se} + {n} = {h} µM, ಆದ್ದರಿಂದ pH = −log[H⁺] = {ph}.",
  "t2a":"pH {ph} 5.6 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು ಆಮ್ಲ ಮಳೆ; ಶುದ್ಧ ಮಳೆಗಿಂತ {x} ಪಟ್ಟು H⁺. ಪ್ರತಿ ಲೀಟರ್ ಸುಮಾರು {mg} mg ಅಮೃತಶಿಲೆಯನ್ನು (Ca⁠CO₃) ಕರಗಿಸಬಲ್ಲದು.",
  "t2c":"pH {ph} ಬಹುತೇಕ ಶುದ್ಧ ಮಳೆಯಂತೆ (5.6): ಕರಗಿದ CO₂ ಮಾತ್ರ ಅದನ್ನು ಸ್ವಲ್ಪ ಆಮ್ಲೀಯವಾಗಿಸುತ್ತದೆ.",
  "t2f":"ಸ್ಕ್ರಬ್ಬರ್ {f}% SO₂ ತೆಗೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ {s} ನಿಂದ {se} µM ಗೆ ಇಳಿಯುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಶುದ್ಧ ಮಳೆಯೂ ಸ್ವಲ್ಪ ಆಮ್ಲೀಯ (pH 5.6) ಏಕೆ? (CO₂ ಕರಗಿ ದುರ್ಬಲ ಕಾರ್ಬೋನಿಕ್ ಆಮ್ಲ ಉಂಟಾಗುತ್ತದೆ.) ಯಾವ ಅನಿಲ ಮುಖ್ಯವಾಗಿ ಕಲ್ಲಿದ್ದಲಿನಿಂದ, ಯಾವುದು ಕಾರುಗಳ ಬಿಸಿ ಎಂಜಿನ್‌ನಿಂದ ಬರುತ್ತದೆ?",
  "t4.taj":"ಅಮೃತಶಿಲೆ ಎಂದರೆ Ca⁠CO₃: Ca⁠CO₃ + H₂SO₄ → Ca⁠SO₄ + H₂O + CO₂. ತಾಜ್ ಮಹಲ್‌ನಂತಹ ಬಿಳಿ ಅಮೃತಶಿಲೆಯ ಸ್ಮಾರಕಗಳನ್ನು ಸುತ್ತಲಿನ ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಹನಗಳ ಹೊಗೆಯನ್ನು ಮಿತಿಗೊಳಿಸಿ ಹಾಗೂ ಎಚ್ಚರಿಕೆಯಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ ರಕ್ಷಿಸುತ್ತಾರೆ.",
  "t4.forest":"ಆಮ್ಲ ಮಳೆ ಮಣ್ಣಿನಿಂದ Ca²⁺ ಮತ್ತು Mg²⁺ ನಂತಹ ಪೋಷಕಾಂಶಗಳನ್ನು ತೊಳೆದು ಹಾನಿಕಾರಕ ಅಲ್ಯೂಮಿನಿಯಂ ಅಯಾನುಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಎಲೆಗಳು ಮತ್ತು ಸೂಜಿಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಮರಗಳು ದುರ್ಬಲವಾಗುತ್ತವೆ, ವಿಶೇಷವಾಗಿ ಆಗಾಗ ಮೋಡ ಕವಿಯುವ ಎತ್ತರದ ಕಾಡುಗಳಲ್ಲಿ.",
  "t4.plant":"ಕಲ್ಲಿದ್ದಲಿನಲ್ಲಿ ಸ್ವಲ್ಪ ಗಂಧಕ ಇರುತ್ತದೆ. ಸ್ಕ್ರಬ್ಬರ್ ಹೊಗೆಯೊಳಗೆ ಒದ್ದೆ ಸುಣ್ಣದಕಲ್ಲನ್ನು ಸಿಂಪಡಿಸುತ್ತದೆ: Ca⁠CO₃ + SO₂ → Ca⁠SO₃ + CO₂, ಅದು ನಂತರ ಜಿಪ್ಸಮ್ (Ca⁠SO₄) ಆಗುತ್ತದೆ; ಅದರಿಂದ ಪ್ಲಾಸ್ಟರ್ ಹಲಗೆಗಳನ್ನು ಮಾಡುತ್ತಾರೆ.",
  "t4.lake":"ಸುಮಾರು pH 5 ಕ್ಕಿಂತ ಕೆಳಗೆ ಅನೇಕ ಮೀನುಗಳು ಕಷ್ಟಪಡುತ್ತವೆ, ಮೊದಲು ಅವುಗಳ ಮೊಟ್ಟೆಗಳು ಹಾನಿಗೊಳಗಾಗುತ್ತವೆ. ಸುಣ್ಣದಕಲ್ಲಿನ ಮೇಲಿರುವ ಸರೋವರಗಳು ಬದಲಾವಣೆಯನ್ನು ತಡೆಯುತ್ತವೆ, ಏಕೆಂದರೆ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್ ಆಮ್ಲವನ್ನು ತಟಸ್ಥಗೊಳಿಸುತ್ತದೆ; ಕೆಲವು ಸರೋವರಗಳಿಗೆ ಸುಣ್ಣ ಸೇರಿಸಿ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ.",
  "c.taj":"ಅಮೃತಶಿಲೆ ಸವೆಯುತ್ತದೆ","c.forest":"ಮರಗಳು ದುರ್ಬಲವಾಗುತ್ತವೆ","c.plant":"ಸ್ಕ್ರಬ್ಬರ್: SO₂ → ಜಿಪ್ಸಮ್","c.lake":"ಮೀನುಗಳಿಗೆ pH 5 ಕ್ಕಿಂತ ಮೇಲೆ ಬೇಕು",
  "c.gyp":"ವಿದ್ಯುತ್ ಸ್ಥಾವರ","c.clean":"ಶುದ್ಧ ಮಳೆ 5.6","c.this":"ಈ ಮಳೆ {ph}","c.x":"× ಶುದ್ಧ ಮಳೆ","c.mg":"ಲೀಟರ್‌ಗೆ ಅಮೃತಶಿಲೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಮಳೆಗೆ SO₂ ನಿಂದ {s} µM ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ (ಸ್ಕ್ರಬ್ಬರ್ {f}% ತೆಗೆಯುತ್ತದೆ) ಮತ್ತು NOₓ ನಿಂದ {n} µM ನೈಟ್ರಿಕ್ ಆಮ್ಲ ಸೇರುತ್ತದೆ. ಮಳೆಯ pH ಕಂಡುಹಿಡಿಯಿರಿ (ಶುದ್ಧ ಮಳೆ 2.5 µM H⁺ ಸೇರಿಸುತ್ತದೆ).",
  "q2":"ಮಳೆಯ ಒಂದು ಮಾದರಿಯಲ್ಲಿ [H⁺] = {h} µM. ಅದರ pH ಎಷ್ಟು?",
  "q3":"ಒಂದು ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಸ್ಥಾವರ ದಿನಕ್ಕೆ {x} ಟನ್ SO₂ ಉಂಟುಮಾಡುತ್ತದೆ, ಅದರ ಸ್ಕ್ರಬ್ಬರ್ {f}% ತೆಗೆಯುತ್ತದೆ. ಇನ್ನೂ ಎಷ್ಟು SO₂ ಹೊರಹೋಗುತ್ತದೆ, ಸ್ಕ್ರಬ್ಬರ್ ಎಷ್ಟು ಸುಣ್ಣದಕಲ್ಲು ಬಳಸುತ್ತದೆ? (64 t SO₂ ಗೆ 100 t Ca⁠CO₃)",
  "a3":"{o} t SO₂ ಹೊರಹೋಗುತ್ತದೆ; ಸುಮಾರು {l} t ಸುಣ್ಣದಕಲ್ಲು ಬಳಕೆಯಾಗುತ್ತದೆ",
  "q4":"ಒಂದು ಮಳೆಯ pH {a}; ಶುದ್ಧ ಮಳೆಯ pH 5.6. ಈ ಮಳೆಯಲ್ಲಿ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು H⁺ ಇದೆ?",
  "a4":"ಸುಮಾರು {k} ಪಟ್ಟು",
  "und.ph":"ಮಳೆಯ pH {ph} → ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲ"
 }
},
kw:{
  en:{law:["acid rain","acidic rain","sulphur dioxide","sulfur dioxide","nitrogen oxides","scrubber","flue gas","desulphurisation","desulfurization"],
    ex:{taj:["taj mahal","marble monument","marble statue","marble building","monument"],forest:["forest damage","dying trees","forest dieback","pine needles","trees dying"],plant:["coal power","power plant","power station","coal plant","flue gas"],lake:["lake ph","acidic lake","lake water","fish in the lake","fish dying"]},
    param:{f:["scrubber"],s:["sulphuric","sulfuric"],n:["nitric"]},ar:[],ar2:[],
    pct:[],um:["micromol"],ks:["sulph","sulf","so2","so₂","h2so4","h₂so₄"],kn:["nitr","nox","noₓ","no2","hno3"]},
  es:{law:["lluvia ácida","dióxido de azufre","óxidos de nitrógeno","lavador de gases","desulfuración"],
    ex:{taj:["taj mahal","mármol","monumento","estatua"],forest:["daños en el bosque","árboles muertos","bosque dañado","agujas de pino"],plant:["central de carbón","central térmica","central eléctrica","lavador de gases"],lake:["ph del lago","lago ácido","agua del lago","peces muertos"]},
    param:{f:["lavador"],s:["sulfúrico"],n:["nítrico"]},ar:[],ar2:[],
    pct:["por ciento"],um:["micromol"],ks:["sulf","azufre","so2"],kn:["nítr","nox","no2"]},
  hi:{law:["अम्ल वर्षा","अम्लीय वर्षा","तेज़ाबी बारिश","सल्फर डाइऑक्साइड","नाइट्रोजन के ऑक्साइड","स्क्रबर"],
    ex:{taj:["ताजमहल","ताज महल","संगमरमर","स्मारक"],forest:["जंगल को नुकसान","जंगल","पेड़ सूख"],plant:["बिजलीघर","कोयला बिजली","ताप बिजली","स्क्रबर"],lake:["झील का","झील"]},
    param:{f:["स्क्रबर"],s:["सल्फ्यूरिक"],n:["नाइट्रिक"]},ar:["अम्ल वर्षा","अम्लीय वर्षा","तेज़ाबी बारिश"],ar2:["सल्फर डाइऑक्साइड","नाइट्रोजन के ऑक्साइड"],
    pct:["प्रतिशत"],um:["माइक्रोमोल"],ks:["सल्फ","गंधक"],kn:["नाइट्र"]},
  te:{law:["ఆమ్ల వర్ష","ఆమ్ల వాన","సల్ఫర్ డయాక్సైడ్","నైట్రోజన్ ఆక్సైడ్","స్క్రబ్బర్"],
    ex:{taj:["తాజ్ మహల్","పాలరాయి","పాలరాతి","కట్టడం"],forest:["అడవికి హాని","అడవుల","చెట్లు ఎండ"],plant:["విద్యుత్ కేంద్ర","బొగ్గు విద్యుత్","థర్మల్","స్క్రబ్బర్"],lake:["సరస్సు","చెరువు నీటి"]},
    param:{f:["స్క్రబ్బర్"],s:["సల్ఫ్యూరిక్"],n:["నైట్రిక్"]},ar:["ఆమ్ల వర్ష","ఆమ్ల వాన"],ar2:["సల్ఫర్ డయాక్సైడ్","నైట్రోజన్ ఆక్సైడ్"],
    pct:["శాతం"],um:["మైక్రోమోల్"],ks:["సల్ఫ","గంధక"],kn:["నైట్ర"]},
  ta:{law:["அமில மழை","சல்பர் டைஆக்சைடு","நைட்ரஜன் ஆக்சைடு","ஸ்க்ரப்பர்"],
    ex:{taj:["தாஜ்மஹால்","தாஜ் மஹால்","சலவைக்கல்","நினைவுச்சின்ன"],forest:["காட்டுக்குப் பாதி","காடுகளில்","மரங்கள் பாதி"],plant:["மின்நிலைய","அனல் மின்","நிலக்கரி மின்","ஸ்க்ரப்பர்"],lake:["ஏரியின்","ஏரி நீர்"]},
    param:{f:["ஸ்க்ரப்பர்"],s:["கந்தக அமில"],n:["நைட்ரிக்"]},ar:["அமில மழை"],ar2:["சல்பர் டைஆக்சைடு","நைட்ரஜன் ஆக்சைடு"],
    pct:["சதவீத"],um:["மைக்ரோமோல்"],ks:["கந்தக","சல்ப"],kn:["நைட்ர"]},
  kn:{law:["ಆಮ್ಲ ಮಳೆ","ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್","ನೈಟ್ರೋಜನ್ ಆಕ್ಸೈಡ್","ಸ್ಕ್ರಬ್ಬರ್"],
    ex:{taj:["ತಾಜ್ ಮಹಲ್","ಅಮೃತಶಿಲೆ","ಸ್ಮಾರಕ"],forest:["ಕಾಡಿಗೆ ಹಾನಿ","ಅರಣ್ಯ ನಾಶ","ಮರಗಳು ಒಣ"],plant:["ವಿದ್ಯುತ್ ಸ್ಥಾವರ","ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್","ಉಷ್ಣ ವಿದ್ಯುತ್","ಸ್ಕ್ರಬ್ಬರ್"],lake:["ಸರೋವರ","ಕೆರೆಯ ನೀರು"]},
    param:{f:["ಸ್ಕ್ರಬ್ಬರ್"],s:["ಸಲ್ಫ್ಯೂರಿಕ್"],n:["ನೈಟ್ರಿಕ್"]},ar:["ಆಮ್ಲ ಮಳೆ"],ar2:["ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್","ನೈಟ್ರೋಜನ್ ಆಕ್ಸೈಡ್"],
    pct:["ಶೇಕಡ"],um:["ಮೈಕ್ರೋಮೋಲ್"],ks:["ಸಲ್ಫ","ಗಂಧಕ"],kn:["ನೈಟ್ರ"]}
}
});
})(window.TB);
