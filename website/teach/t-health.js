// Health & Disease: Spread, Prevention & Vaccination — STEM Arcade Teacher Board topic (general health education; see a doctor for illness).
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick,rint}=TB;
const ID='health', tx=TB.tr(ID);
const N=100;                                         // a group of 100 students
const TIPS={flu:['😷','🧼','🪟','🏠'],water:['🫗','🔥','🧼','🚽'],dengue:['🪣','🛏️','👕','🧴'],measles:['💉','📋','🏠','🧼'],diabetes:['🥗','🏃','😴','🚭']};
const ROUTE={flu:'air',water:'water',dengue:'vector',measles:'air',diabetes:'none'};
function model(p,ncd){ const v=p.vac/100, re=p.R*(1-v), S0=N*(1-v), g=Math.round(p.gen); let tot=1, gens=[1];
  if(!ncd){ for(let k=1;k<=g;k++){ const nw=Math.min(Math.pow(re,k),Math.max(0,S0-tot)); gens.push(nw); tot+=nw; } } else for(let k=1;k<=g;k++) gens.push(0);
  return {re,tot:Math.min(tot,N),gens,g,h:p.R>1?(1-1/p.R)*100:0,last:gens[g]}; }
TB.topic({
id:ID, subj:'bio', ord:6, short:'Rₑ = R × (1 − v)',
hint:[],
route:[{kw:'hl',s:16}],
formula:'R<sub>e</sub> = R × (1 − v);  N<sub>g</sub> ≈ R<sub>e</sub>ᵍ',
params:{ R:{l:'p.R',u:'',min:0.5,max:15,step:0.5}, vac:{l:'p.vac',u:'%',min:0,max:95,step:5}, gen:{l:'p.gen',u:'',min:1,max:8,step:1} },
examples:[
  {id:'flu',set:{R:2,vac:0,gen:4}},
  {id:'water',set:{R:2.5,vac:0,gen:3}},
  {id:'dengue',set:{R:1.5,vac:0,gen:5}},
  {id:'measles',set:{R:12,vac:95,gen:4}},
  {id:'diabetes',set:{R:1,vac:0,gen:3}}
],
calc(p){ return model(p,false); },
vals(p,r,ex){ const m=model(p,ex.id==='diabetes'); return [[tx('v.re'),fmt(m.re,2)],[tx('v.new',{g:fmt(m.g)}),fmt(m.last,1)],[tx('v.tot'),fmt(m.tot,0)+' / '+N],[tx('v.herd'),p.R>1?fmt(m.h,0)+' %':'—'],[tx('v.route'),tx('r.'+ROUTE[ex.id])]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=ex.id, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='diabetes'){ out.push(S('d1'),S('d2'),S('d3',{R:fmt(p.R)}),S('d4'),S('d5')); return out; }
  const m=model(p,false), v=p.vac/100;
  const w={R:fmt(p.R),vac:fmt(p.vac),nv:fmt(100-p.vac),f:fmt(1-v,2),re:fmt(m.re,2),g:fmt(m.g),tot:fmt(m.tot,0),h:fmt(m.h,0)};
  out.push(S('i.'+id));
  out.push(S('inf',w));
  out.push(p.vac>0?S('vac',w):S('novac',w));
  const end=m.re<1-1e-9?'dies':Math.abs(m.re-1)<1e-9?'even':'grows';
  out.push(S(m.g===1?'after1':'after',w)+' '+S('end.'+end)+(p.R<=1?' '+S('fade'):m.re<1-1e-9?' '+S('herd',w):' '+S('stop',w)));
  out.push(S('p.'+id)+' '+S('doc'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const ncd=ex.id==='diabetes', m=model(p,ncd);
  const t1=ncd?tx('t1ncd'):tx('t1',{R:fmt(p.R),v:fmt(p.vac),re:fmt(m.re,2),g:fmt(m.g),tot:fmt(m.tot,0)});
  const t2=p.R<=1?tx('t2.low',{R:fmt(p.R)}):tx(p.vac>=m.h?'t2.herd':'t2.no',{h:fmt(m.h,0),v:fmt(p.vac)});
  return [t1,t2,tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, ncd=id==='diabetes', m=model(p,ncd), fin=t>=999;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: setting + how it spreads + prevention
  c.fillStyle=THEME.panel; rr(c,10,10,300,520,14); c.fill();
  c.save(); rr(c,10,10,300,240,14); c.clip();
  if(id==='flu'){ c.fillStyle='#5d4037'; c.fillRect(40,40,240,90); c.fillStyle='#2e7d32'; c.fillRect(46,46,228,78); for(let i=0;i<3;i++) person(c,80+i*80,236,0.8,['#ef5350','#42a5f5','#66bb6a'][i]);
    for(let k=0;k<10;k++){ const f=fin?0.5:((t*0.6+k/10)%1); c.fillStyle='rgba(239,83,80,'+(0.7*(1-f))+')'; c.beginPath(); c.arc(92+f*150,160+Math.sin(k*2)*20,4,0,7); c.fill(); } }
  else if(id==='water'){ c.fillStyle='#8d6e63'; c.fillRect(10,190,300,60); c.fillStyle='#90a4ae'; rr(c,110,110,100,90,8); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(120,140,80,50);
    c.fillStyle='#795548'; for(let k=0;k<12;k++){ const f=fin?0.5:((t*0.3+k/12)%1); c.beginPath(); c.arc(124+(k*29)%72,146+f*40,2.5,0,7); c.fill(); } c.font='30px '+CF; c.textAlign='center'; c.fillText('🏡',260,80); }
  else if(id==='dengue'){ c.fillStyle='#78909c'; rr(c,30,150,90,80,8); c.fill(); c.fillStyle='#4fc3f7'; c.fillRect(38,170,74,52); person(c,220,236,0.9,'#ffb74d');
    c.font='24px '+CF; c.textAlign='center'; for(let k=0;k<3;k++){ const a=fin?k:t*2+k*2; c.fillText('🦟',160+Math.cos(a)*50,120+Math.sin(a*1.3)*40); } }
  else if(id==='measles'){ c.fillStyle='#e3f2fd'; c.globalAlpha=0.3; c.fillRect(10,10,300,240); c.globalAlpha=1; c.font='56px '+CF; c.textAlign='center'; c.fillText('💉',110,140+(fin?0:Math.sin(t*2)*5)); c.fillText('🛡️',220,140); }
  else { c.font='46px '+CF; c.textAlign='center'; c.fillText('🩺',90,120); c.fillText('🍬',210,90); c.fillStyle='#e53935'; const pulse=fin?1:1+0.1*Math.sin(t*5); c.beginPath(); c.arc(210,170,22*pulse,0,7); c.fill(); }
  c.restore();
  label(c,tx('c.route',{r:tx('r.'+ROUTE[id])}),160,272,ncd?THEME.good:THEME.force,15);
  const T=TIPS[id]||TIPS.flu, on=fin?4:Math.floor(t*1.4)%6;
  T.forEach((e,i)=>{ const y=306+i*54; c.fillStyle=i<on?'rgba(61,220,151,0.15)':'rgba(128,128,128,0.08)'; rr(c,22,y,276,46,10); c.fill();
    c.font='24px '+CF; c.textAlign='center'; c.fillText(e,46,y+32); c.font='700 13px '+CF; c.textAlign='left'; c.fillStyle=THEME.ink; c.fillText(tx('tip.'+id+(i+1)),70,y+28,220); });
  // ---- middle: 100 students
  c.fillStyle=THEME.panel; rr(c,320,10,330,520,14); c.fill(); label(c,tx('c.group'),485,34,THEME.ink,14);
  const nv=Math.round(p.vac), shown=fin?m.g:Math.min(m.g,Math.floor((t%(m.g*0.9+3))/0.9)); let sick=0; for(let k=0;k<=shown;k++) sick+=m.gens[k]||0; sick=Math.round(Math.min(sick,N));
  for(let i=0;i<N;i++){ const x=350+(i%10)*29, y=70+Math.floor(i/10)*29, vac=i>=N-nv, ill=!vac&&i<sick;
    c.fillStyle=vac?THEME.vel:ill?'#e53935':'rgba(160,160,160,0.55)'; c.beginPath(); c.arc(x+10,y+10,10,0,7); c.fill();
    if(vac){ c.fillStyle='#fff'; c.font='800 11px '+CF; c.textAlign='center'; c.fillText('✓',x+10,y+14); } }
  [[THEME.vel,'c.vacd'],['#e53935','c.sick'],['rgba(160,160,160,0.8)','c.well']].forEach(([col,k],i)=>{ c.fillStyle=col; c.beginPath(); c.arc(352,384+i*26,8,0,7); c.fill(); c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(tx(k),368,389+i*26,260); });
  if(ncd) label(c,tx('c.nospread'),485,480,THEME.good,14); else label(c,tx('c.gen',{g:fmt(shown),n:fmt(sick)}),485,480,THEME.force,14);
  // ---- right: new cases in each generation
  c.fillStyle=THEME.panel; rr(c,660,10,290,520,14); c.fill(); label(c,tx('c.bars'),805,34,THEME.ink,13);
  const mx=Math.max(1,...m.gens), bw=Math.min(28,220/(m.g+1));
  m.gens.forEach((v,k)=>{ const h=v/mx*250*(k<=shown?1:0.15), x=690+k*(bw+4); c.fillStyle=k<=shown?'#e57373':'rgba(229,115,115,0.25)'; rr(c,x,330-Math.max(2,h),bw,Math.max(2,h),4); c.fill();
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(String(k),x+bw/2,346); });
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(tx('c.genx'),805,364,260);
  readout(c,[`Rₑ = ${fmt(p.R)} × (1 − ${fmt(p.vac/100,2)}) = ${fmt(m.re,2)}`,`Rₑ^${m.g} ≈ ${fmt(m.last,1)}`],672,384);
  label(c,tx(m.re<1?'c.dies':'c.grows'),805,470,m.re<1?THEME.good:THEME.force,14);
  label(c,tx('c.doc'),805,505,THEME.muted,11);
},
problems(p,r,ex){ const m=model(p,false);
  const cur={from:true,q:tx('q1',{R:fmt(p.R),v:fmt(p.vac),g:fmt(m.g)}),steps:[`Rₑ = ${fmt(p.R)} × (1 − ${fmt(p.vac/100,2)}) = ${fmt(m.re,2)}`,tx('s1b',{re:fmt(m.re,2),g:fmt(m.g),n:fmt(Math.pow(m.re,m.g),1)})],ans:tx('a1',{n:fmt(Math.pow(m.re,m.g),1),g:fmt(m.g)})};
  const R2=pick([2,4,5,10]), h2=(1-1/R2)*100;
  const q2={q:tx('q2',{R:R2}),steps:[tx('s2a',{R:R2}),`1 − 1/${R2} = ${fmt(1-1/R2,2)} → ${fmt(h2,0)} %`],ans:tx('a2',{h:fmt(h2,0)})};
  const d3=pick(['tb','chol','mal','conj']);
  const q3={q:tx('q3',{d:tx('d.'+d3)}),steps:[tx('s3a',{r:tx('dr.'+d3)}),tx('s3b')],ans:tx('dp.'+d3)};
  const d4=pick(['dia','heart','bp','typh','cold','tb']), inf=['typh','cold','tb'].includes(d4);
  const q4={q:tx('q4',{d:tx('d.'+d4)}),steps:[tx('s4a'),tx(inf?'s4y':'s4n')],ans:tx(inf?'a4i':'a4n')};
  const n5=pick([2,3,5]), d5=pick([6,9,12]);
  const q5={q:tx('q5',{n:n5,d:d5}),steps:[tx('s5a',{k:d5/3}),`${n5} × 2^${d5/3} = ${n5*Math.pow(2,d5/3)}`],ans:tx('a5',{n:n5*Math.pow(2,d5/3)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().split(/[,;]/)[0].slice(0,22);
    if(/^%/.test(a)){ setP('vac',n.v); n.kind='used'; }
    else if(x.has(a,x.KW.genw)){ setP('gen',n.v); n.kind='used'; }
    else if(x.has(a,x.KW.others)){ setP('R',n.v); n.kind='used'; } }); },
tests:[
  ["en","flu spreading in a classroom: each sick student infects 2 others, 4 generations","flu",{"R":2,"vac":0,"gen":4}],
  ["en","diarrhoea from unsafe drinking water in a village: health and disease","water",{"R":2.5,"vac":0,"gen":3}],
  ["en","dengue at home: mosquitoes, standing water, prevention of disease","dengue",{"R":1.5,"vac":0,"gen":5}],
  ["en","measles vaccination drive at school: 90 % vaccinated, each case infects 12 others","measles",{"R":12,"vac":90,"gen":4}],
  ["en","diabetes: a non-communicable disease, lifestyle and health","diabetes",{"R":1,"vac":0,"gen":3}],
  ["es","la gripe se contagia en el aula: cada enfermo contagia a 3 personas","flu",{"R":3,"vac":0,"gen":4}],
  ["es","vacunación contra el sarampión en la escuela, 80 % vacunados","measles",{"R":12,"vac":80,"gen":4}],
  ["hi","डेंगू: घर में मच्छर, रुका पानी, रोग से बचाव","dengue",{"R":1.5,"vac":0,"gen":5}],
  ["hi","मधुमेह: असंचारी रोग और जीवनशैली","diabetes",{"R":1,"vac":0,"gen":3}],
  ["te","కక్కుళ్ల టీకా కార్యక్రమం, 70 % టీకా వేసుకున్నారు","measles",{"R":12,"vac":70,"gen":4}],
  ["te","కలుషిత నీటి వల్ల అతిసారం: అంటు వ్యాధి","water",{"R":2.5,"vac":0,"gen":3}],
  ["ta","வகுப்பறையில் காய்ச்சல் பரவுதல், தொற்று நோய்","flu",{"R":2,"vac":0,"gen":4}],
  ["ta","நீரிழிவு: தொற்றா நோய், வாழ்க்கை முறை","diabetes",{"R":1,"vac":0,"gen":3}],
  ["kn","ಡೆಂಗಿ: ಮನೆಯಲ್ಲಿ ಸೊಳ್ಳೆ, ನಿಂತ ನೀರು, ರೋಗ ತಡೆ","dengue",{"R":1.5,"vac":0,"gen":5}],
  ["kn","ಶಾಲೆಯಲ್ಲಿ ದಡಾರ ಲಸಿಕೆ ಅಭಿಯಾನ, 60 % ಲಸಿಕೆ","measles",{"R":12,"vac":60,"gen":4}]
],
i18n:{
 en:{
  "sw.d1":"At the clinic, a doctor explains diabetes: the body cannot keep the sugar in the blood at a healthy level.","sw.d2":"Diabetes is a <b>non-infectious</b> disease: no germ causes it, so it cannot pass from person to person. It is linked to lifestyle and family history.","sw.d3":"So even with the R slider at {R}, nobody \"catches\" it: the one person with diabetes infects 0 others, and the other students stay well.","sw.d4":"To lower the risk: a balanced diet with less sugar, exercise every day, enough sleep and no tobacco. A doctor can check your blood sugar.","sw.d5":"Try it: move any slider. The picture still says \"no spread: non-infectious\". Then pick the flu example to compare.","sw.i.flu":"In a class of 100 students, one student has flu. It spreads through the air when people cough and sneeze.","sw.i.water":"In a village, one person gets diarrhoea from an unsafe well. Germs spread through dirty water and food.","sw.i.dengue":"At home, one person has dengue. Mosquitoes carry it from one person to the next.","sw.i.measles":"At a school of 100 students, one child has measles. It spreads through the air very easily.","sw.inf":"An <b>infectious</b> disease is caused by germs that pass between people. <b>R</b> = how many people one sick person infects: here {R}. Vaccinated people are protected, so they do not pass it on.","sw.vac":"{vac} % are vaccinated, so only {nv} % (that is {f}) can still catch it. Each case now infects {R} × {f} = <b>{re}</b> people.","sw.novac":"No one is vaccinated, so each case still infects <b>{re}</b> people.","sw.after1":"After {g} round of passing it on, about <b>{tot} of 100</b> have been sick.","sw.after":"After {g} rounds of passing it on, about <b>{tot} of 100</b> have been sick.","sw.end.dies":"Each case infects fewer than 1, so the outbreak <b>dies out</b>.","sw.end.even":"Each case infects exactly 1 more, so the outbreak neither grows nor dies: it keeps going slowly.","sw.end.grows":"Each case infects more than 1, so the outbreak <b>grows</b>.","sw.fade":"With R of 1 or less, it fades even without vaccines.","sw.herd":"That works because more than {h} % are protected (<b>herd immunity</b>).","sw.stop":"To stop it, more than {h} % must be protected.","sw.p.flu":"Cover coughs, wash hands, open windows, stay home when sick.","sw.p.water":"Boil or filter water, wash hands with soap, use toilets.","sw.p.dengue":"Empty standing water every week and sleep under a mosquito net.","sw.p.measles":"Get every vaccine dose and keep the vaccination card.","sw.doc":"If you feel ill, see a doctor.","sw.try":"Try it: raise the \"share vaccinated\" slider and watch the red bars (new cases each round) shrink.",
  "name":"Health & Disease: Spread, Prevention & Vaccination","fsub":"each case infects R others; vaccination lowers it to Rₑ = R × (1 − v)",
  "idea":"Health is physical, mental and social well-being. Infectious diseases are caused by microbes and spread through air, water, insects or touch; non-infectious diseases do not spread. Hygiene, clean water, mosquito control and vaccines stop the spread.",
  "p.R":"people each sick person infects (R)","p.vac":"share vaccinated","p.gen":"generations of spread",
  "ex.flu":"🤧 Classroom: flu spreads through the air","ex.water":"🚰 Village: diarrhoea from unsafe water","ex.dengue":"🦟 Home: dengue and mosquitoes","ex.measles":"💉 School: a measles vaccination drive","ex.diabetes":"🩺 Clinic: diabetes does not spread",
  "v.re":"each case now infects (Rₑ)","v.new":"new cases in generation {g}","v.tot":"sick so far","v.herd":"protection needed","v.route":"spreads by",
  "r.air":"air (coughs, sneezes)","r.water":"unsafe water and food","r.vector":"mosquito bites","r.none":"does not spread",
  "t1":"Each sick person infects about {R} others; with {v} % vaccinated, each infects about {re}. After {g} generations, about {tot} of 100 students have been sick.",
  "t1ncd":"Diabetes does not spread from person to person: it is a non-infectious disease linked to lifestyle and family history.",
  "t2.herd":"To stop the spread, more than {h} % must be protected. Now {v} % are, so each case infects fewer than one: the outbreak dies out (herd immunity).",
  "t2.no":"To stop the spread, more than {h} % must be protected. Now only {v} % are, so the outbreak can still grow.",
  "t2.low":"With R = {R}, each case infects one person or fewer, so the disease fades even without vaccines.",
  "t3.flu":"Ask: why does covering a cough with your elbow protect your classmates?","t3.water":"Ask: how can a whole village get sick from one dirty well? How can water be made safe?",
  "t3.dengue":"Ask: dengue does not pass from person to person directly. How does it still spread in a street?","t3.measles":"Ask: why are babies and sick children protected when most of the class is vaccinated?",
  "t3.diabetes":"Ask: you cannot 'catch' diabetes. Which habits lower the risk?",
  "t4.flu":"Prevention: cover coughs, wash hands, open windows, and stay home when sick.","t4.water":"Prevention: boil or filter water, wash hands with soap, use toilets, and keep food covered.",
  "t4.dengue":"Prevention: empty standing water weekly, sleep under nets, wear long sleeves, and use repellents.","t4.measles":"India's immunisation programme and US school vaccine schedules protect children from measles, polio and other diseases.",
  "t4.diabetes":"Prevention: a balanced diet with less sugar, daily exercise, enough sleep and no tobacco. A doctor checks blood sugar.",
  "t5":"Health means physical, mental and social well-being, not just the absence of disease. Clean surroundings and good relationships matter too.",
  "t6":"Infectious (communicable) diseases are caused by microbes such as bacteria and viruses and can pass between people; non-infectious diseases such as diabetes and heart disease do not spread.",
  "t7":"Vaccines safely train the body's defence (immune) system, so it fights the real microbe quickly. For any illness, see a doctor; never take antibiotics on your own.",
  "t8":"Lifestyle protects health: a balanced diet, about an hour of exercise a day, 8 to 10 hours of sleep for teenagers, and no tobacco or alcohol.",
  "tip.flu1":"cover coughs, wear a mask","tip.flu2":"wash hands with soap","tip.flu3":"open windows for fresh air","tip.flu4":"stay home when sick",
  "tip.water1":"drink filtered water","tip.water2":"boil water if unsure","tip.water3":"wash hands before eating","tip.water4":"use toilets, keep wells clean",
  "tip.dengue1":"empty standing water weekly","tip.dengue2":"sleep under a mosquito net","tip.dengue3":"wear long sleeves","tip.dengue4":"use mosquito repellent",
  "tip.measles1":"get every vaccine dose","tip.measles2":"keep the vaccination card","tip.measles3":"stay home when sick","tip.measles4":"wash hands often",
  "tip.diabetes1":"balanced diet, less sugar","tip.diabetes2":"exercise every day","tip.diabetes3":"sleep well","tip.diabetes4":"no tobacco",
  "c.route":"spreads by: {r}","c.group":"100 students","c.vacd":"vaccinated (protected)","c.sick":"sick","c.well":"not protected, still well","c.nospread":"no spread: non-infectious",
  "c.gen":"generation {g}: {n} sick so far","c.bars":"new cases per generation","c.genx":"generation","c.dies":"Rₑ < 1: outbreak dies out","c.grows":"Rₑ ≥ 1: outbreak grows","c.doc":"ill? see a doctor",
  "q1":"On the board: each sick person infects {R} others and {v} % are vaccinated. Find Rₑ and the number of new cases in generation {g}.",
  "s1b":"New cases in generation {g} ≈ Rₑ^{g} = {re}^{g} ≈ {n}","a1":"about {n} new cases in generation {g}",
  "q2":"A disease spreads to {R} people from each case. What percentage must be vaccinated so that each case infects fewer than one person?",
  "s2a":"We need R × (1 − v) < 1, so v > 1 − 1/{R}","a2":"more than {h} %",
  "q3":"How does {d} spread, and how can it be prevented?",
  "s3a":"It spreads by {r}","s3b":"Block that route",
  "d.tb":"tuberculosis","d.chol":"cholera","d.mal":"malaria","d.conj":"conjunctivitis (pink eye)","d.dia":"diabetes","d.heart":"heart disease","d.bp":"high blood pressure","d.typh":"typhoid","d.cold":"the common cold",
  "dr.tb":"the air, when a sick person coughs","dr.chol":"unsafe water and food","dr.mal":"bites of infected mosquitoes","dr.conj":"touch: hands, towels, shared items",
  "dp.tb":"cover coughs, open windows, finish the full medicine course, BCG vaccine","dp.chol":"safe drinking water, toilets, hand washing","dp.mal":"no standing water, mosquito nets, repellents","dp.conj":"do not share towels, wash hands, do not rub eyes",
  "q4":"Is {d} an infectious or a non-infectious disease?",
  "s4a":"Ask: is it caused by a microbe that passes from person to person?","s4y":"Yes: a microbe causes it and it can spread","s4n":"No: it does not spread; lifestyle and genes play a part",
  "a4i":"infectious (communicable)","a4n":"non-infectious (non-communicable)",
  "q5":"Flu cases in a town double every 3 days. If there are {n} cases today, how many will there be in {d} days?",
  "s5a":"{k} doublings","a5":"{n} cases"
 },
 es:{
  "sw.d1":"En el consultorio, una médica explica la diabetes: el cuerpo no puede mantener el azúcar de la sangre en un nivel sano.","sw.d2":"La diabetes es una enfermedad <b>no infecciosa</b>: ningún microbio la causa, así que no pasa de una persona a otra. Está ligada al estilo de vida y a los antecedentes familiares.","sw.d3":"Así que, aunque el control R esté en {R}, nadie se \"contagia\": la persona con diabetes contagia a 0 personas y los demás estudiantes siguen sanos.","sw.d4":"Para bajar el riesgo: una dieta equilibrada con menos azúcar, ejercicio cada día, dormir lo suficiente y nada de tabaco. Un médico puede revisar tu azúcar en sangre.","sw.d5":"Pruébalo: mueve cualquier control. El dibujo sigue diciendo \"no se contagia: no infecciosa\". Luego elige el ejemplo de la gripe para comparar.","sw.i.flu":"En una clase de 100 estudiantes, uno tiene gripe. Se contagia por el aire cuando la gente tose y estornuda.","sw.i.water":"En un pueblo, una persona tiene diarrea por beber de un pozo inseguro. Los microbios se transmiten por el agua y la comida sucias.","sw.i.dengue":"En casa, una persona tiene dengue. Los mosquitos lo llevan de una persona a otra.","sw.i.measles":"En una escuela de 100 estudiantes, un niño tiene sarampión. Se contagia por el aire con mucha facilidad.","sw.inf":"Una enfermedad <b>infecciosa</b> la causan microbios que pasan de unas personas a otras. <b>R</b> = a cuántas personas contagia cada enfermo: aquí {R}. Las personas vacunadas están protegidas, así que no la transmiten.","sw.vac":"El {vac} % está vacunado, así que solo el {nv} % (es decir, {f}) puede contagiarse todavía. Ahora cada caso contagia a {R} × {f} = <b>{re}</b> personas.","sw.novac":"Nadie está vacunado, así que cada caso sigue contagiando a <b>{re}</b> personas.","sw.after1":"Después de {g} ronda de contagios, unas <b>{tot} de 100</b> personas han estado enfermas.","sw.after":"Después de {g} rondas de contagios, unas <b>{tot} de 100</b> personas han estado enfermas.","sw.end.dies":"Cada caso contagia a menos de 1, así que el brote <b>se apaga</b>.","sw.end.even":"Cada caso contagia exactamente a 1 más, así que el brote ni crece ni se apaga: sigue despacio.","sw.end.grows":"Cada caso contagia a más de 1, así que el brote <b>crece</b>.","sw.fade":"Con R de 1 o menos, se apaga incluso sin vacunas.","sw.herd":"Funciona porque más del {h} % está protegido (<b>inmunidad de grupo</b>).","sw.stop":"Para frenarlo, más del {h} % debe estar protegido.","sw.p.flu":"Cúbrete al toser, lávate las manos, abre las ventanas y quédate en casa si estás enfermo.","sw.p.water":"Hierve o filtra el agua, lávate las manos con jabón y usa el baño.","sw.p.dengue":"Vacía el agua estancada cada semana y duerme bajo un mosquitero.","sw.p.measles":"Ponte todas las dosis de la vacuna y guarda la cartilla de vacunación.","sw.doc":"Si te sientes mal, ve al médico.","sw.try":"Pruébalo: sube el control \"parte vacunada\" y mira cómo se encogen las barras rojas (casos nuevos en cada ronda).",
  "name":"Salud y enfermedad: contagio, prevención y vacunas","fsub":"cada caso contagia a R personas; la vacunación lo baja a Rₑ = R × (1 − v)",
  "idea":"La salud es bienestar físico, mental y social. Las enfermedades infecciosas las causan microbios y se transmiten por el aire, el agua, insectos o el contacto; las no infecciosas no se contagian. La higiene, el agua limpia, el control de mosquitos y las vacunas frenan el contagio.",
  "p.R":"personas que contagia cada enfermo (R)","p.vac":"parte vacunada","p.gen":"generaciones de contagio",
  "ex.flu":"🤧 Aula: la gripe se contagia por el aire","ex.water":"🚰 Pueblo: diarrea por agua insegura","ex.dengue":"🦟 Casa: dengue y mosquitos","ex.measles":"💉 Escuela: vacunación contra el sarampión","ex.diabetes":"🩺 Consultorio: la diabetes no se contagia",
  "v.re":"cada caso contagia ahora (Rₑ)","v.new":"casos nuevos en la generación {g}","v.tot":"enfermos hasta ahora","v.herd":"protección necesaria","v.route":"se transmite por",
  "r.air":"el aire (tos, estornudos)","r.water":"agua y comida inseguras","r.vector":"picaduras de mosquito","r.none":"no se contagia",
  "t1":"Cada enfermo contagia a unas {R} personas; con {v} % vacunados, contagia a unas {re}. Tras {g} generaciones, unos {tot} de 100 estudiantes han enfermado.",
  "t1ncd":"La diabetes no se contagia de persona a persona: es una enfermedad no infecciosa ligada al estilo de vida y a la herencia familiar.",
  "t2.herd":"Para frenar el contagio, más del {h} % debe estar protegido. Ahora lo está el {v} %, así que cada caso contagia a menos de uno: el brote se apaga (inmunidad de grupo).",
  "t2.no":"Para frenar el contagio, más del {h} % debe estar protegido. Ahora solo el {v} %, así que el brote aún puede crecer.",
  "t2.low":"Con R = {R}, cada caso contagia a una persona o menos, así que la enfermedad se apaga incluso sin vacunas.",
  "t3.flu":"Pregunta: ¿por qué toser en el codo protege a tus compañeros?","t3.water":"Pregunta: ¿cómo puede enfermar todo un pueblo por un pozo sucio? ¿Cómo se hace segura el agua?",
  "t3.dengue":"Pregunta: el dengue no pasa directamente de persona a persona. ¿Cómo se extiende por una calle?","t3.measles":"Pregunta: ¿por qué los bebés y los niños enfermos quedan protegidos si casi toda la clase está vacunada?",
  "t3.diabetes":"Pregunta: la diabetes no se «pega». ¿Qué hábitos bajan el riesgo?",
  "t4.flu":"Prevención: cubrirse al toser, lavarse las manos, abrir ventanas y quedarse en casa si estás enfermo.","t4.water":"Prevención: hervir o filtrar el agua, lavarse las manos con jabón, usar baños y tapar la comida.",
  "t4.dengue":"Prevención: vaciar el agua estancada cada semana, dormir con mosquitero, usar manga larga y repelente.","t4.measles":"El programa de vacunación de la India y los calendarios escolares de EE. UU. protegen a los niños del sarampión, la polio y otras enfermedades.",
  "t4.diabetes":"Prevención: dieta equilibrada con menos azúcar, ejercicio diario, buen sueño y nada de tabaco. Un médico revisa el azúcar en sangre.",
  "t5":"La salud es bienestar físico, mental y social, no solo la ausencia de enfermedad. Un entorno limpio y buenas relaciones también importan.",
  "t6":"Las enfermedades infecciosas (contagiosas) las causan microbios como bacterias y virus y pasan entre personas; las no infecciosas, como la diabetes y las cardiopatías, no se contagian.",
  "t7":"Las vacunas entrenan con seguridad las defensas (sistema inmunitario) del cuerpo para que combata rápido al microbio real. Ante cualquier enfermedad, consulta a un médico; nunca tomes antibióticos por tu cuenta.",
  "t8":"El estilo de vida protege la salud: dieta equilibrada, una hora de ejercicio al día, de 8 a 10 horas de sueño para adolescentes y nada de tabaco ni alcohol.",
  "tip.flu1":"cubrirse al toser, usar mascarilla","tip.flu2":"lavarse las manos con jabón","tip.flu3":"abrir ventanas para ventilar","tip.flu4":"quedarse en casa si estás enfermo",
  "tip.water1":"beber agua filtrada","tip.water2":"hervir el agua si dudas","tip.water3":"lavarse las manos antes de comer","tip.water4":"usar baños, pozos limpios",
  "tip.dengue1":"vaciar el agua estancada cada semana","tip.dengue2":"dormir con mosquitero","tip.dengue3":"usar manga larga","tip.dengue4":"usar repelente",
  "tip.measles1":"recibir todas las dosis","tip.measles2":"guardar la cartilla de vacunas","tip.measles3":"quedarse en casa si estás enfermo","tip.measles4":"lavarse las manos a menudo",
  "tip.diabetes1":"dieta equilibrada, menos azúcar","tip.diabetes2":"ejercicio cada día","tip.diabetes3":"dormir bien","tip.diabetes4":"nada de tabaco",
  "c.route":"se transmite por: {r}","c.group":"100 estudiantes","c.vacd":"vacunados (protegidos)","c.sick":"enfermos","c.well":"sin protección, aún sanos","c.nospread":"no se contagia: no infecciosa",
  "c.gen":"generación {g}: {n} enfermos hasta ahora","c.bars":"casos nuevos por generación","c.genx":"generación","c.dies":"Rₑ < 1: el brote se apaga","c.grows":"Rₑ ≥ 1: el brote crece","c.doc":"¿enfermo? ve al médico",
  "q1":"En la pizarra: cada enfermo contagia a {R} personas y el {v} % está vacunado. Halla Rₑ y los casos nuevos en la generación {g}.",
  "s1b":"Casos nuevos en la generación {g} ≈ Rₑ^{g} = {re}^{g} ≈ {n}","a1":"unos {n} casos nuevos en la generación {g}",
  "q2":"Una enfermedad pasa de cada caso a {R} personas. ¿Qué porcentaje debe vacunarse para que cada caso contagie a menos de una persona?",
  "s2a":"Necesitamos R × (1 − v) < 1, así que v > 1 − 1/{R}","a2":"más del {h} %",
  "q3":"¿Cómo se transmite {d} y cómo se previene?",
  "s3a":"Se transmite por {r}","s3b":"Corta esa vía",
  "d.tb":"la tuberculosis","d.chol":"el cólera","d.mal":"la malaria","d.conj":"la conjuntivitis","d.dia":"la diabetes","d.heart":"la cardiopatía","d.bp":"la presión arterial alta","d.typh":"la fiebre tifoidea","d.cold":"el resfriado común",
  "dr.tb":"el aire, cuando un enfermo tose","dr.chol":"agua y comida inseguras","dr.mal":"picaduras de mosquitos infectados","dr.conj":"el contacto: manos, toallas, objetos compartidos",
  "dp.tb":"cubrirse al toser, ventilar, terminar todo el tratamiento, vacuna BCG","dp.chol":"agua potable segura, baños, lavado de manos","dp.mal":"sin agua estancada, mosquiteros, repelentes","dp.conj":"no compartir toallas, lavarse las manos, no frotarse los ojos",
  "q4":"¿{d} es una enfermedad infecciosa o no infecciosa?",
  "s4a":"Pregunta: ¿la causa un microbio que pasa de persona a persona?","s4y":"Sí: la causa un microbio y puede contagiarse","s4n":"No: no se contagia; influyen el estilo de vida y los genes",
  "a4i":"infecciosa (contagiosa)","a4n":"no infecciosa (no contagiosa)",
  "q5":"Los casos de gripe en una ciudad se duplican cada 3 días. Si hoy hay {n} casos, ¿cuántos habrá en {d} días?",
  "s5a":"{k} duplicaciones","a5":"{n} casos"
 },
 hi:{
  "sw.d1":"क्लिनिक में डॉक्टर मधुमेह समझाते हैं: शरीर रक्त में शर्करा को स्वस्थ स्तर पर नहीं रख पाता।","sw.d2":"मधुमेह एक <b>असंक्रामक</b> रोग है: इसे कोई रोगाणु नहीं फैलाता, इसलिए यह एक व्यक्ति से दूसरे में नहीं जाता। यह जीवनशैली और परिवार के इतिहास से जुड़ा है।","sw.d3":"इसलिए R स्लाइडर {R} पर होने पर भी किसी को यह \"लगता\" नहीं: मधुमेह वाला व्यक्ति 0 लोगों को संक्रमित करता है, और बाकी विद्यार्थी स्वस्थ रहते हैं।","sw.d4":"खतरा कम करने के लिए: कम चीनी वाला संतुलित आहार, रोज़ व्यायाम, पूरी नींद और तंबाकू बिल्कुल नहीं। डॉक्टर आपकी रक्त शर्करा जाँच सकते हैं।","sw.d5":"करके देखिए: कोई भी स्लाइडर खिसकाइए। चित्र फिर भी \"फैलाव नहीं: असंक्रामक\" ही कहता है। फिर तुलना के लिए फ़्लू वाला उदाहरण चुनिए।","sw.i.flu":"100 विद्यार्थियों की कक्षा में एक विद्यार्थी को फ़्लू है। यह खाँसने और छींकने से हवा के ज़रिए फैलता है।","sw.i.water":"एक गाँव में असुरक्षित कुएँ के पानी से एक व्यक्ति को दस्त हो जाते हैं। रोगाणु गंदे पानी और भोजन से फैलते हैं।","sw.i.dengue":"घर में एक व्यक्ति को डेंगू है। मच्छर इसे एक व्यक्ति से दूसरे तक ले जाते हैं।","sw.i.measles":"100 विद्यार्थियों वाले विद्यालय में एक बच्चे को खसरा है। यह हवा से बहुत आसानी से फैलता है।","sw.inf":"<b>संक्रामक</b> रोग उन रोगाणुओं से होता है जो लोगों के बीच फैलते हैं। <b>R</b> = एक बीमार व्यक्ति कितने लोगों को संक्रमित करता है: यहाँ {R}। टीका लगे लोग सुरक्षित हैं, इसलिए वे इसे आगे नहीं फैलाते।","sw.vac":"{vac} % लोगों को टीका लगा है, इसलिए केवल {nv} % (यानी {f}) को ही अब यह लग सकता है। अब हर रोगी {R} × {f} = <b>{re}</b> लोगों को संक्रमित करता है।","sw.novac":"किसी को टीका नहीं लगा है, इसलिए हर रोगी अब भी <b>{re}</b> लोगों को संक्रमित करता है।","sw.after1":"संक्रमण के {g} दौर के बाद, 100 में से लगभग <b>{tot}</b> लोग बीमार हो चुके हैं।","sw.after":"संक्रमण के {g} दौर के बाद, 100 में से लगभग <b>{tot}</b> लोग बीमार हो चुके हैं।","sw.end.dies":"हर रोगी 1 से कम लोगों को संक्रमित करता है, इसलिए प्रकोप <b>खत्म हो जाता है</b>।","sw.end.even":"हर रोगी ठीक 1 और व्यक्ति को संक्रमित करता है, इसलिए प्रकोप न बढ़ता है न खत्म होता है: धीरे-धीरे चलता रहता है।","sw.end.grows":"हर रोगी 1 से ज़्यादा लोगों को संक्रमित करता है, इसलिए प्रकोप <b>बढ़ता है</b>।","sw.fade":"जब R 1 या उससे कम हो, तो यह टीकों के बिना भी धीमा होकर खत्म हो जाता है।","sw.herd":"ऐसा इसलिए होता है क्योंकि {h} % से ज़्यादा लोग सुरक्षित हैं (<b>सामूहिक प्रतिरक्षा</b>)।","sw.stop":"इसे रोकने के लिए {h} % से ज़्यादा लोगों का सुरक्षित होना ज़रूरी है।","sw.p.flu":"खाँसते समय मुँह ढकिए, हाथ धोइए, खिड़कियाँ खोलिए, बीमार हों तो घर पर रहिए।","sw.p.water":"पानी उबालिए या छानिए, साबुन से हाथ धोइए, शौचालय का उपयोग कीजिए।","sw.p.dengue":"हर हफ़्ते जमा हुआ पानी खाली कीजिए और मच्छरदानी में सोइए।","sw.p.measles":"टीके की हर खुराक लगवाइए और टीकाकरण कार्ड संभालकर रखिए।","sw.doc":"अगर तबीयत ठीक न लगे, तो डॉक्टर को दिखाइए।","sw.try":"करके देखिए: \"टीका लगे लोगों का हिस्सा\" स्लाइडर बढ़ाइए और लाल पट्टियों (हर दौर के नए रोगी) को छोटा होते देखिए।",
  "name":"स्वास्थ्य और रोग: फैलाव, बचाव और टीकाकरण","fsub":"हर रोगी R लोगों को संक्रमित करता है; टीकाकरण से यह घटकर Rₑ = R × (1 − v) होता है",
  "idea":"स्वास्थ्य शारीरिक, मानसिक और सामाजिक कुशलता है। संक्रामक रोग सूक्ष्मजीवों से होते हैं और हवा, पानी, कीटों या स्पर्श से फैलते हैं; असंक्रामक रोग नहीं फैलते। स्वच्छता, साफ़ पानी, मच्छर नियंत्रण और टीके फैलाव रोकते हैं।",
  "p.R":"हर रोगी कितनों को संक्रमित करता है (R)","p.vac":"टीका लगे लोगों का हिस्सा","p.gen":"फैलाव की पीढ़ियाँ",
  "ex.flu":"🤧 कक्षा: फ़्लू हवा से फैलता है","ex.water":"🚰 गाँव: दूषित पानी से दस्त","ex.dengue":"🦟 घर: डेंगू और मच्छर","ex.measles":"💉 विद्यालय: खसरा टीकाकरण अभियान","ex.diabetes":"🩺 क्लिनिक: मधुमेह नहीं फैलता",
  "v.re":"अब हर रोगी संक्रमित करता है (Rₑ)","v.new":"पीढ़ी {g} में नए रोगी","v.tot":"अब तक बीमार","v.herd":"आवश्यक सुरक्षा","v.route":"फैलता है",
  "r.air":"हवा से (खाँसी, छींक)","r.water":"दूषित पानी और भोजन से","r.vector":"मच्छर के काटने से","r.none":"नहीं फैलता",
  "t1":"हर रोगी लगभग {R} लोगों को संक्रमित करता है; {v} % को टीका लगा है, तो हर रोगी लगभग {re} को। {g} पीढ़ियों के बाद 100 में से लगभग {tot} विद्यार्थी बीमार हुए।",
  "t1ncd":"मधुमेह एक व्यक्ति से दूसरे में नहीं फैलता: यह जीवनशैली और पारिवारिक इतिहास से जुड़ा असंक्रामक रोग है।",
  "t2.herd":"फैलाव रोकने के लिए {h} % से अधिक लोग सुरक्षित होने चाहिए। अभी {v} % हैं, इसलिए हर रोगी एक से कम को संक्रमित करता है: प्रकोप खत्म हो जाता है (सामूहिक प्रतिरक्षा)।",
  "t2.no":"फैलाव रोकने के लिए {h} % से अधिक लोग सुरक्षित होने चाहिए। अभी केवल {v} % हैं, इसलिए प्रकोप अभी भी बढ़ सकता है।",
  "t2.low":"R = {R} पर हर रोगी एक या उससे कम को संक्रमित करता है, इसलिए रोग टीके के बिना भी घटता है।",
  "t3.flu":"पूछिए: कोहनी में खाँसने से सहपाठी कैसे सुरक्षित रहते हैं?","t3.water":"पूछिए: एक गंदे कुएँ से पूरा गाँव कैसे बीमार हो सकता है? पानी सुरक्षित कैसे बनाएँ?",
  "t3.dengue":"पूछिए: डेंगू सीधे व्यक्ति से व्यक्ति में नहीं फैलता। फिर भी गली में कैसे फैलता है?","t3.measles":"पूछिए: जब अधिकतर कक्षा को टीका लगा हो, तो शिशु और बीमार बच्चे क्यों सुरक्षित रहते हैं?",
  "t3.diabetes":"पूछिए: मधुमेह 'लगता' नहीं है। कौन-सी आदतें जोखिम घटाती हैं?",
  "t4.flu":"बचाव: खाँसते समय मुँह ढको, हाथ धोओ, खिड़कियाँ खोलो, बीमार हो तो घर पर रहो।","t4.water":"बचाव: पानी उबालो या छानो, साबुन से हाथ धोओ, शौचालय इस्तेमाल करो, भोजन ढककर रखो।",
  "t4.dengue":"बचाव: रुका पानी हर सप्ताह खाली करो, मच्छरदानी में सोओ, पूरी बाँह के कपड़े पहनो, मच्छर-रोधी इस्तेमाल करो।","t4.measles":"भारत का टीकाकरण कार्यक्रम और अमेरिका के स्कूल टीका कार्यक्रम बच्चों को खसरा, पोलियो और अन्य रोगों से बचाते हैं।",
  "t4.diabetes":"बचाव: कम चीनी वाला संतुलित आहार, रोज़ व्यायाम, पूरी नींद और तंबाकू से दूरी। डॉक्टर रक्त शर्करा जाँचते हैं।",
  "t5":"स्वास्थ्य का अर्थ शारीरिक, मानसिक और सामाजिक कुशलता है, केवल रोग का न होना नहीं। साफ़ परिवेश और अच्छे संबंध भी ज़रूरी हैं।",
  "t6":"संक्रामक (संचारी) रोग जीवाणु और विषाणु जैसे सूक्ष्मजीवों से होते हैं और लोगों में फैल सकते हैं; मधुमेह और हृदय रोग जैसे असंक्रामक रोग नहीं फैलते।",
  "t7":"टीके शरीर की रक्षा (प्रतिरक्षा) प्रणाली को सुरक्षित रूप से प्रशिक्षित करते हैं, ताकि वह असली सूक्ष्मजीव से तेज़ी से लड़े। किसी भी बीमारी में डॉक्टर को दिखाओ; अपने आप प्रतिजैविक (एंटीबायोटिक) कभी मत लो।",
  "t8":"जीवनशैली स्वास्थ्य की रक्षा करती है: संतुलित आहार, रोज़ लगभग एक घंटा व्यायाम, किशोरों के लिए 8 से 10 घंटे नींद, और तंबाकू या शराब नहीं।",
  "tip.flu1":"खाँसते समय ढको, मास्क पहनो","tip.flu2":"साबुन से हाथ धोओ","tip.flu3":"ताज़ी हवा के लिए खिड़की खोलो","tip.flu4":"बीमार हो तो घर पर रहो",
  "tip.water1":"छना पानी पियो","tip.water2":"संदेह हो तो पानी उबालो","tip.water3":"खाने से पहले हाथ धोओ","tip.water4":"शौचालय, साफ़ कुएँ",
  "tip.dengue1":"रुका पानी हर सप्ताह खाली करो","tip.dengue2":"मच्छरदानी में सोओ","tip.dengue3":"पूरी बाँह के कपड़े","tip.dengue4":"मच्छर-रोधी लगाओ",
  "tip.measles1":"टीके की हर खुराक लो","tip.measles2":"टीकाकरण कार्ड संभालो","tip.measles3":"बीमार हो तो घर पर रहो","tip.measles4":"बार-बार हाथ धोओ",
  "tip.diabetes1":"संतुलित आहार, कम चीनी","tip.diabetes2":"रोज़ व्यायाम","tip.diabetes3":"अच्छी नींद","tip.diabetes4":"तंबाकू नहीं",
  "c.route":"फैलाव: {r}","c.group":"100 विद्यार्थी","c.vacd":"टीका लगा (सुरक्षित)","c.sick":"बीमार","c.well":"असुरक्षित, अभी स्वस्थ","c.nospread":"फैलाव नहीं: असंक्रामक",
  "c.gen":"पीढ़ी {g}: अब तक {n} बीमार","c.bars":"हर पीढ़ी में नए रोगी","c.genx":"पीढ़ी","c.dies":"Rₑ < 1: प्रकोप खत्म","c.grows":"Rₑ ≥ 1: प्रकोप बढ़ता है","c.doc":"बीमार? डॉक्टर को दिखाओ",
  "q1":"बोर्ड पर: हर रोगी {R} लोगों को संक्रमित करता है और {v} % को टीका लगा है। Rₑ और पीढ़ी {g} में नए रोगियों की संख्या ज्ञात करो।",
  "s1b":"पीढ़ी {g} में नए रोगी ≈ Rₑ^{g} = {re}^{g} ≈ {n}","a1":"पीढ़ी {g} में लगभग {n} नए रोगी",
  "q2":"एक रोग हर रोगी से {R} लोगों में फैलता है। कितने प्रतिशत लोगों को टीका लगना चाहिए ताकि हर रोगी एक से कम को संक्रमित करे?",
  "s2a":"हमें R × (1 − v) < 1 चाहिए, यानी v > 1 − 1/{R}","a2":"{h} % से अधिक",
  "q3":"{d} कैसे फैलता है और इससे कैसे बचें?",
  "s3a":"यह फैलता है: {r}","s3b":"उस रास्ते को रोको",
  "d.tb":"क्षय रोग (तपेदिक)","d.chol":"हैज़ा","d.mal":"मलेरिया","d.conj":"आँख आना (नेत्रश्लेष्मलाशोथ)","d.dia":"मधुमेह","d.heart":"हृदय रोग","d.bp":"उच्च रक्तचाप","d.typh":"टाइफ़ाइड","d.cold":"सामान्य सर्दी-ज़ुकाम",
  "dr.tb":"हवा से, जब रोगी खाँसता है","dr.chol":"दूषित पानी और भोजन से","dr.mal":"संक्रमित मच्छरों के काटने से","dr.conj":"स्पर्श से: हाथ, तौलिये, साझा चीज़ें",
  "dp.tb":"खाँसते समय ढको, खिड़कियाँ खोलो, दवा का पूरा कोर्स लो, बीसीजी टीका","dp.chol":"सुरक्षित पेयजल, शौचालय, हाथ धोना","dp.mal":"रुका पानी नहीं, मच्छरदानी, मच्छर-रोधी","dp.conj":"तौलिया साझा मत करो, हाथ धोओ, आँखें मत मलो",
  "q4":"{d} संक्रामक रोग है या असंक्रामक?",
  "s4a":"पूछो: क्या यह किसी सूक्ष्मजीव से होता है जो व्यक्ति से व्यक्ति में जाता है?","s4y":"हाँ: सूक्ष्मजीव से होता है और फैल सकता है","s4n":"नहीं: यह नहीं फैलता; जीवनशैली और जीन की भूमिका है",
  "a4i":"संक्रामक (संचारी)","a4n":"असंक्रामक (असंचारी)",
  "q5":"एक शहर में फ़्लू के रोगी हर 3 दिन में दोगुने होते हैं। आज {n} रोगी हैं, तो {d} दिन बाद कितने होंगे?",
  "s5a":"{k} बार दोगुना","a5":"{n} रोगी"
 },
 te:{
  "sw.d1":"క్లినిక్‌లో వైద్యుడు మధుమేహం గురించి వివరిస్తారు: శరీరం రక్తంలోని చక్కెరను ఆరోగ్యకరమైన స్థాయిలో ఉంచలేదు.","sw.d2":"మధుమేహం ఒక <b>అంటువ్యాధి కాని</b> వ్యాధి: దీనికి ఏ సూక్ష్మజీవీ కారణం కాదు, కాబట్టి ఇది ఒకరి నుంచి మరొకరికి సోకదు. ఇది జీవనశైలికి, కుటుంబ చరిత్రకు సంబంధించినది.","sw.d3":"కాబట్టి R స్లైడర్ {R} వద్ద ఉన్నా ఎవరికీ ఇది \"సోకదు\": మధుమేహం ఉన్న ఆ ఒక్కరు 0 మందికి సోకిస్తారు, మిగతా విద్యార్థులు ఆరోగ్యంగానే ఉంటారు.","sw.d4":"ప్రమాదం తగ్గించడానికి: తక్కువ చక్కెరతో సమతుల ఆహారం, రోజూ వ్యాయామం, తగినంత నిద్ర, పొగాకు అసలు వద్దు. వైద్యుడు మీ రక్తంలో చక్కెరను పరీక్షించగలరు.","sw.d5":"ప్రయత్నించండి: ఏ స్లైడర్‌నైనా కదిలించండి. చిత్రం ఇంకా \"వ్యాప్తి లేదు: అంటువ్యాధి కాదు\" అనే చెబుతుంది. తర్వాత పోల్చడానికి ఫ్లూ ఉదాహరణను ఎంచుకోండి.","sw.i.flu":"100 మంది విద్యార్థులున్న తరగతిలో ఒక విద్యార్థికి ఫ్లూ ఉంది. ప్రజలు దగ్గినప్పుడు, తుమ్మినప్పుడు ఇది గాలి ద్వారా వ్యాపిస్తుంది.","sw.i.water":"ఒక గ్రామంలో సురక్షితం కాని బావి నీటి వల్ల ఒకరికి అతిసారం వస్తుంది. సూక్ష్మజీవులు మురికి నీరు, ఆహారం ద్వారా వ్యాపిస్తాయి.","sw.i.dengue":"ఇంట్లో ఒకరికి డెంగీ ఉంది. దోమలు దాన్ని ఒకరి నుంచి మరొకరికి తీసుకెళ్తాయి.","sw.i.measles":"100 మంది విద్యార్థులున్న బడిలో ఒక పిల్లవాడికి తట్టు ఉంది. ఇది గాలి ద్వారా చాలా సులభంగా వ్యాపిస్తుంది.","sw.inf":"<b>అంటువ్యాధి</b> మనుషుల మధ్య సోకే సూక్ష్మజీవుల వల్ల వస్తుంది. <b>R</b> = ఒక రోగి ఎంతమందికి సోకిస్తాడు: ఇక్కడ {R}. టీకా వేసుకున్నవారికి రక్షణ ఉంటుంది, కాబట్టి వారు దాన్ని ఇతరులకు అంటించరు.","sw.vac":"{vac} % మంది టీకా వేసుకున్నారు, కాబట్టి {nv} % (అంటే {f}) మందికి మాత్రమే ఇంకా సోకగలదు. ఇప్పుడు ప్రతి రోగి {R} × {f} = <b>{re}</b> మందికి సోకిస్తాడు.","sw.novac":"ఎవరూ టీకా వేసుకోలేదు, కాబట్టి ప్రతి రోగి ఇంకా <b>{re}</b> మందికి సోకిస్తాడు.","sw.after1":"వ్యాధి {g} విడత అంటుకున్న తర్వాత, 100 మందిలో దాదాపు <b>{tot}</b> మంది జబ్బుపడ్డారు.","sw.after":"వ్యాధి {g} విడతలు అంటుకున్న తర్వాత, 100 మందిలో దాదాపు <b>{tot}</b> మంది జబ్బుపడ్డారు.","sw.end.dies":"ప్రతి రోగి 1 కంటే తక్కువ మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>ఆగిపోతుంది</b>.","sw.end.even":"ప్రతి రోగి సరిగ్గా ఇంకొక్కరికి సోకిస్తాడు, కాబట్టి వ్యాప్తి పెరగదు, ఆగదు: నెమ్మదిగా కొనసాగుతుంది.","sw.end.grows":"ప్రతి రోగి 1 కంటే ఎక్కువ మందికి సోకిస్తాడు, కాబట్టి వ్యాప్తి <b>పెరుగుతుంది</b>.","sw.fade":"R విలువ 1 లేదా అంతకంటే తక్కువ అయితే, టీకాలు లేకపోయినా ఇది తగ్గిపోతుంది.","sw.herd":"ఎందుకంటే {h} % కంటే ఎక్కువ మందికి రక్షణ ఉంది (<b>సామూహిక రోగనిరోధకత</b>).","sw.stop":"దీన్ని ఆపాలంటే {h} % కంటే ఎక్కువ మందికి రక్షణ ఉండాలి.","sw.p.flu":"దగ్గేటప్పుడు నోరు కప్పుకోండి, చేతులు కడుక్కోండి, కిటికీలు తెరవండి, జబ్బుగా ఉంటే ఇంట్లోనే ఉండండి.","sw.p.water":"నీటిని మరిగించండి లేదా వడపోయండి, సబ్బుతో చేతులు కడుక్కోండి, మరుగుదొడ్లు వాడండి.","sw.p.dengue":"ప్రతి వారం నిల్వ నీటిని ఖాళీ చేయండి, దోమతెర కింద నిద్రపోండి.","sw.p.measles":"టీకా ప్రతి మోతాదూ వేయించుకోండి, టీకా కార్డును జాగ్రత్తగా ఉంచుకోండి.","sw.doc":"ఒంట్లో బాగోలేకపోతే వైద్యుడిని కలవండి.","sw.try":"ప్రయత్నించండి: \"టీకా వేసుకున్నవారి వాటా\" స్లైడర్‌ను పెంచి, ఎరుపు పట్టీలు (ప్రతి విడతలో కొత్త రోగులు) చిన్నవి కావడం చూడండి.",
  "name":"ఆరోగ్యం, వ్యాధి: వ్యాప్తి, నివారణ, టీకాలు","fsub":"ప్రతి రోగి R మందికి సోకిస్తాడు; టీకాలు దాన్ని Rₑ = R × (1 − v) కి తగ్గిస్తాయి",
  "idea":"ఆరోగ్యం అంటే శారీరక, మానసిక, సామాజిక శ్రేయస్సు. అంటు వ్యాధులు సూక్ష్మజీవుల వల్ల వస్తాయి, గాలి, నీరు, కీటకాలు లేదా స్పర్శ ద్వారా వ్యాపిస్తాయి; అంటువ్యాధులు కానివి వ్యాపించవు. పరిశుభ్రత, శుభ్రమైన నీరు, దోమల నియంత్రణ, టీకాలు వ్యాప్తిని ఆపుతాయి.",
  "p.R":"ప్రతి రోగి ఎంతమందికి సోకిస్తాడు (R)","p.vac":"టీకా వేసుకున్నవారి వాటా","p.gen":"వ్యాప్తి తరాలు",
  "ex.flu":"🤧 తరగతి: ఫ్లూ గాలి ద్వారా వ్యాపిస్తుంది","ex.water":"🚰 గ్రామం: కలుషిత నీటి వల్ల అతిసారం","ex.dengue":"🦟 ఇల్లు: డెంగీ, దోమలు","ex.measles":"💉 బడి: కక్కుళ్ల (తట్టు) టీకా కార్యక్రమం","ex.diabetes":"🩺 క్లినిక్: మధుమేహం వ్యాపించదు",
  "v.re":"ఇప్పుడు ప్రతి రోగి సోకించేది (Rₑ)","v.new":"తరం {g} లో కొత్త రోగులు","v.tot":"ఇప్పటి వరకు రోగులు","v.herd":"కావలసిన రక్షణ","v.route":"వ్యాపించే మార్గం",
  "r.air":"గాలి (దగ్గు, తుమ్ము)","r.water":"కలుషిత నీరు, ఆహారం","r.vector":"దోమ కాట్లు","r.none":"వ్యాపించదు",
  "t1":"ప్రతి రోగి సుమారు {R} మందికి సోకిస్తాడు; {v} % టీకా వేసుకుంటే ప్రతి రోగి సుమారు {re} మందికి. {g} తరాల తర్వాత 100 మంది విద్యార్థుల్లో సుమారు {tot} మంది జబ్బుపడ్డారు.",
  "t1ncd":"మధుమేహం ఒకరి నుంచి మరొకరికి వ్యాపించదు: ఇది జీవనశైలి, కుటుంబ చరిత్రకు సంబంధించిన అంటువ్యాధి కాని వ్యాధి.",
  "t2.herd":"వ్యాప్తి ఆపడానికి {h} % కంటే ఎక్కువ మంది రక్షణలో ఉండాలి. ఇప్పుడు {v} % ఉన్నారు, కాబట్టి ప్రతి రోగి ఒకరి కంటే తక్కువ మందికి సోకిస్తాడు: వ్యాప్తి ఆగిపోతుంది (సామూహిక రోగనిరోధకత).",
  "t2.no":"వ్యాప్తి ఆపడానికి {h} % కంటే ఎక్కువ మంది రక్షణలో ఉండాలి. ఇప్పుడు {v} % మాత్రమే, కాబట్టి వ్యాప్తి ఇంకా పెరగవచ్చు.",
  "t2.low":"R = {R} తో ప్రతి రోగి ఒకరు లేదా అంతకంటే తక్కువ మందికి సోకిస్తాడు, కాబట్టి టీకాలు లేకున్నా వ్యాధి తగ్గుతుంది.",
  "t3.flu":"అడగండి: మోచేతిలో దగ్గడం తోటి విద్యార్థులను ఎలా కాపాడుతుంది?","t3.water":"అడగండి: ఒక మురికి బావి వల్ల గ్రామమంతా ఎలా జబ్బుపడవచ్చు? నీటిని సురక్షితంగా ఎలా చేయాలి?",
  "t3.dengue":"అడగండి: డెంగీ నేరుగా మనిషి నుంచి మనిషికి వ్యాపించదు. అయినా వీధిలో ఎలా వ్యాపిస్తుంది?","t3.measles":"అడగండి: తరగతిలో ఎక్కువమంది టీకా వేసుకుంటే పసిపిల్లలు, జబ్బుపడిన పిల్లలు ఎందుకు రక్షణలో ఉంటారు?",
  "t3.diabetes":"అడగండి: మధుమేహం 'అంటుకోదు'. ఏ అలవాట్లు ప్రమాదాన్ని తగ్గిస్తాయి?",
  "t4.flu":"నివారణ: దగ్గేటప్పుడు కప్పుకోండి, చేతులు కడగండి, కిటికీలు తెరవండి, జబ్బుగా ఉంటే ఇంట్లో ఉండండి.","t4.water":"నివారణ: నీటిని మరిగించండి లేదా వడపోయండి, సబ్బుతో చేతులు కడగండి, మరుగుదొడ్లు వాడండి, ఆహారం కప్పి ఉంచండి.",
  "t4.dengue":"నివారణ: నిలిచిన నీటిని వారానికొకసారి ఖాళీ చేయండి, దోమతెర కింద పడుకోండి, పొడవు చేతుల బట్టలు, దోమల నివారిణి వాడండి.","t4.measles":"భారత టీకా కార్యక్రమం, అమెరికా బడుల టీకా షెడ్యూళ్లు పిల్లలను తట్టు, పోలియో, ఇతర వ్యాధుల నుంచి కాపాడుతాయి.",
  "t4.diabetes":"నివారణ: తక్కువ చక్కెరతో సమతుల ఆహారం, రోజూ వ్యాయామం, తగినంత నిద్ర, పొగాకు వద్దు. వైద్యుడు రక్తంలో చక్కెరను పరీక్షిస్తారు.",
  "t5":"ఆరోగ్యం అంటే శారీరక, మానసిక, సామాజిక శ్రేయస్సు, వ్యాధి లేకపోవడం మాత్రమే కాదు. శుభ్రమైన పరిసరాలు, మంచి సంబంధాలు కూడా ముఖ్యం.",
  "t6":"అంటు (సంక్రమణ) వ్యాధులు బ్యాక్టీరియా, వైరస్‌ల వంటి సూక్ష్మజీవుల వల్ల వస్తాయి, మనుషుల మధ్య వ్యాపిస్తాయి; మధుమేహం, గుండె జబ్బు వంటి అంటువ్యాధులు కానివి వ్యాపించవు.",
  "t7":"టీకాలు శరీర రక్షణ (రోగనిరోధక) వ్యవస్థకు సురక్షితంగా శిక్షణ ఇస్తాయి, అది నిజమైన సూక్ష్మజీవితో వేగంగా పోరాడుతుంది. ఏ జబ్బుకైనా వైద్యుడిని సంప్రదించండి; సొంతంగా యాంటీబయాటిక్స్ (సూక్ష్మజీవి నాశకాలు) ఎప్పుడూ వేసుకోకండి.",
  "t8":"జీవనశైలి ఆరోగ్యాన్ని కాపాడుతుంది: సమతుల ఆహారం, రోజుకు సుమారు గంట వ్యాయామం, కౌమారులకు 8 నుంచి 10 గంటల నిద్ర, పొగాకు, మద్యం వద్దు.",
  "tip.flu1":"దగ్గేటప్పుడు కప్పుకోండి, మాస్కు","tip.flu2":"సబ్బుతో చేతులు కడగండి","tip.flu3":"తాజా గాలికి కిటికీలు తెరవండి","tip.flu4":"జబ్బుగా ఉంటే ఇంట్లో ఉండండి",
  "tip.water1":"వడపోసిన నీరు తాగండి","tip.water2":"సందేహం ఉంటే మరిగించండి","tip.water3":"తినే ముందు చేతులు కడగండి","tip.water4":"మరుగుదొడ్లు, శుభ్రమైన బావులు",
  "tip.dengue1":"నిలిచిన నీరు వారానికి ఖాళీ","tip.dengue2":"దోమతెర కింద నిద్ర","tip.dengue3":"పొడవు చేతుల బట్టలు","tip.dengue4":"దోమల నివారిణి",
  "tip.measles1":"ప్రతి టీకా మోతాదు వేసుకోండి","tip.measles2":"టీకా కార్డు భద్రపరచండి","tip.measles3":"జబ్బుగా ఉంటే ఇంట్లో ఉండండి","tip.measles4":"తరచుగా చేతులు కడగండి",
  "tip.diabetes1":"సమతుల ఆహారం, తక్కువ చక్కెర","tip.diabetes2":"రోజూ వ్యాయామం","tip.diabetes3":"బాగా నిద్ర","tip.diabetes4":"పొగాకు వద్దు",
  "c.route":"వ్యాప్తి: {r}","c.group":"100 మంది విద్యార్థులు","c.vacd":"టీకా వేసుకున్నవారు (రక్షణ)","c.sick":"జబ్బుపడినవారు","c.well":"రక్షణ లేదు, ఇంకా ఆరోగ్యం","c.nospread":"వ్యాప్తి లేదు: అంటువ్యాధి కాదు",
  "c.gen":"తరం {g}: ఇప్పటికి {n} మంది జబ్బు","c.bars":"ప్రతి తరంలో కొత్త రోగులు","c.genx":"తరం","c.dies":"Rₑ < 1: వ్యాప్తి ఆగుతుంది","c.grows":"Rₑ ≥ 1: వ్యాప్తి పెరుగుతుంది","c.doc":"జబ్బా? వైద్యుడిని కలవండి",
  "q1":"బోర్డుపై: ప్రతి రోగి {R} మందికి సోకిస్తాడు, {v} % మంది టీకా వేసుకున్నారు. Rₑ, తరం {g} లో కొత్త రోగుల సంఖ్య కనుగొనండి.",
  "s1b":"తరం {g} లో కొత్త రోగులు ≈ Rₑ^{g} = {re}^{g} ≈ {n}","a1":"తరం {g} లో సుమారు {n} కొత్త రోగులు",
  "q2":"ఒక వ్యాధి ప్రతి రోగి నుంచి {R} మందికి వ్యాపిస్తుంది. ప్రతి రోగి ఒకరి కంటే తక్కువ మందికి సోకించాలంటే ఎంత శాతం మంది టీకా వేసుకోవాలి?",
  "s2a":"R × (1 − v) < 1 కావాలి, అంటే v > 1 − 1/{R}","a2":"{h} % కంటే ఎక్కువ",
  "q3":"{d} ఎలా వ్యాపిస్తుంది, దాన్ని ఎలా నివారించాలి?",
  "s3a":"ఇది వ్యాపించే మార్గం: {r}","s3b":"ఆ మార్గాన్ని మూసివేయండి",
  "d.tb":"క్షయ","d.chol":"కలరా","d.mal":"మలేరియా","d.conj":"కళ్ల కలక","d.dia":"మధుమేహం","d.heart":"గుండె జబ్బు","d.bp":"అధిక రక్తపోటు","d.typh":"టైఫాయిడ్","d.cold":"సాధారణ జలుబు",
  "dr.tb":"గాలి, రోగి దగ్గినప్పుడు","dr.chol":"కలుషిత నీరు, ఆహారం","dr.mal":"సోకిన దోమల కాట్లు","dr.conj":"స్పర్శ: చేతులు, తువ్వాళ్లు, పంచుకునే వస్తువులు",
  "dp.tb":"దగ్గేటప్పుడు కప్పుకోవడం, కిటికీలు తెరవడం, పూర్తి మందుల కోర్సు, బీసీజీ టీకా","dp.chol":"సురక్షిత తాగునీరు, మరుగుదొడ్లు, చేతులు కడగడం","dp.mal":"నిలిచిన నీరు లేకుండా, దోమతెరలు, దోమల నివారిణులు","dp.conj":"తువ్వాళ్లు పంచుకోవద్దు, చేతులు కడగండి, కళ్లు రుద్దవద్దు",
  "q4":"{d} అంటు వ్యాధా లేదా అంటువ్యాధి కానిదా?",
  "s4a":"అడగండి: ఇది మనిషి నుంచి మనిషికి వెళ్లే సూక్ష్మజీవి వల్ల వస్తుందా?","s4y":"అవును: సూక్ష్మజీవి వల్ల వస్తుంది, వ్యాపించగలదు","s4n":"కాదు: ఇది వ్యాపించదు; జీవనశైలి, జన్యువుల పాత్ర ఉంది",
  "a4i":"అంటు వ్యాధి (సంక్రమణ)","a4n":"అంటువ్యాధి కానిది (అసంక్రమణ)",
  "q5":"ఒక పట్టణంలో ఫ్లూ రోగులు ప్రతి 3 రోజులకు రెట్టింపవుతారు. ఈరోజు {n} మంది ఉంటే {d} రోజుల తర్వాత ఎంతమంది?",
  "s5a":"{k} సార్లు రెట్టింపు","a5":"{n} మంది రోగులు"
 },
 ta:{
  "sw.d1":"மருத்துவமனையில் ஒரு மருத்துவர் நீரிழிவை விளக்குகிறார்: உடலால் இரத்தத்தில் உள்ள சர்க்கரையை நலமான அளவில் வைத்திருக்க முடியவில்லை.","sw.d2":"நீரிழிவு ஒரு <b>தொற்றா</b> நோய்: எந்தக் கிருமியும் இதை உண்டாக்குவதில்லை, எனவே இது ஒருவரிடமிருந்து மற்றவருக்குப் பரவாது. இது வாழ்க்கை முறையுடனும் குடும்ப வரலாற்றுடனும் தொடர்புடையது.","sw.d3":"எனவே R நகர்த்தி {R} இல் இருந்தாலும் யாருக்கும் இது \"தொற்றாது\": நீரிழிவு உள்ள அந்த ஒருவர் 0 பேருக்குப் பரப்புகிறார், மற்ற மாணவர்கள் நலமாகவே இருக்கிறார்கள்.","sw.d4":"ஆபத்தைக் குறைக்க: குறைந்த சர்க்கரையுடன் சமச்சீர் உணவு, தினமும் உடற்பயிற்சி, போதுமான தூக்கம், புகையிலை வேண்டாம். மருத்துவர் உங்கள் இரத்தச் சர்க்கரையைச் சோதிக்கலாம்.","sw.d5":"முயன்று பாருங்கள்: எந்த நகர்த்தியையும் நகர்த்துங்கள். படம் இன்னும் \"பரவல் இல்லை: தொற்றா நோய்\" என்றே காட்டுகிறது. பிறகு ஒப்பிட, காய்ச்சல் எடுத்துக்காட்டைத் தேர்ந்தெடுங்கள்.","sw.i.flu":"100 மாணவர்கள் உள்ள வகுப்பில் ஒரு மாணவருக்குக் காய்ச்சல் (ஃப்ளூ) உள்ளது. மக்கள் இருமும்போதும் தும்மும்போதும் இது காற்றில் பரவுகிறது.","sw.i.water":"ஒரு கிராமத்தில் பாதுகாப்பற்ற கிணற்று நீரால் ஒருவருக்கு வயிற்றுப்போக்கு வருகிறது. கிருமிகள் அசுத்தமான நீர், உணவு வழியாகப் பரவுகின்றன.","sw.i.dengue":"வீட்டில் ஒருவருக்கு டெங்கு உள்ளது. கொசுக்கள் அதை ஒருவரிடமிருந்து அடுத்தவருக்குக் கொண்டு செல்கின்றன.","sw.i.measles":"100 மாணவர்கள் உள்ள பள்ளியில் ஒரு குழந்தைக்குத் தட்டம்மை உள்ளது. இது காற்றில் மிக எளிதாகப் பரவுகிறது.","sw.inf":"<b>தொற்று</b> நோய் மக்களிடையே பரவும் கிருமிகளால் ஏற்படுகிறது. <b>R</b> = ஒரு நோயாளி எத்தனை பேருக்குப் பரப்புகிறார்: இங்கே {R}. தடுப்பூசி போட்டவர்கள் பாதுகாப்பாக உள்ளனர், எனவே அவர்கள் அதைப் பரப்புவதில்லை.","sw.vac":"{vac} % பேர் தடுப்பூசி போட்டுள்ளனர், எனவே {nv} % (அதாவது {f}) பேருக்கு மட்டுமே இன்னும் தொற்றலாம். இப்போது ஒவ்வொரு நோயாளியும் {R} × {f} = <b>{re}</b> பேருக்குப் பரப்புகிறார்.","sw.novac":"யாரும் தடுப்பூசி போடவில்லை, எனவே ஒவ்வொரு நோயாளியும் இன்னும் <b>{re}</b> பேருக்குப் பரப்புகிறார்.","sw.after1":"நோய் {g} சுற்று பரவிய பிறகு, 100 பேரில் சுமார் <b>{tot}</b> பேர் நோயுற்றுள்ளனர்.","sw.after":"நோய் {g} சுற்றுகள் பரவிய பிறகு, 100 பேரில் சுமார் <b>{tot}</b> பேர் நோயுற்றுள்ளனர்.","sw.end.dies":"ஒவ்வொரு நோயாளியும் 1 க்கும் குறைவானவருக்கே பரப்புகிறார், எனவே பரவல் <b>அணைந்துவிடுகிறது</b>.","sw.end.even":"ஒவ்வொரு நோயாளியும் சரியாக இன்னும் ஒருவருக்குப் பரப்புகிறார், எனவே பரவல் வளரவும் இல்லை, அணையவும் இல்லை: மெதுவாகத் தொடர்கிறது.","sw.end.grows":"ஒவ்வொரு நோயாளியும் 1 க்கும் அதிகமானவருக்குப் பரப்புகிறார், எனவே பரவல் <b>வளர்கிறது</b>.","sw.fade":"R மதிப்பு 1 அல்லது அதற்குக் குறைவாக இருந்தால், தடுப்பூசி இல்லாமலேயே இது மங்கிவிடும்.","sw.herd":"காரணம், {h} % க்கும் அதிகமானோர் பாதுகாப்பாக உள்ளனர் (<b>கூட்டு நோய் எதிர்ப்பு</b>).","sw.stop":"இதை நிறுத்த, {h} % க்கும் அதிகமானோர் பாதுகாப்பாக இருக்க வேண்டும்.","sw.p.flu":"இருமும்போது வாயை மூடுங்கள், கைகளைக் கழுவுங்கள், சன்னல்களைத் திறங்கள், நோயுற்றால் வீட்டிலேயே இருங்கள்.","sw.p.water":"நீரைக் கொதிக்க வையுங்கள் அல்லது வடிகட்டுங்கள், சோப்பால் கைகளைக் கழுவுங்கள், கழிப்பறையைப் பயன்படுத்துங்கள்.","sw.p.dengue":"ஒவ்வொரு வாரமும் தேங்கிய நீரை அகற்றுங்கள், கொசுவலைக்குள் தூங்குங்கள்.","sw.p.measles":"தடுப்பூசியின் ஒவ்வொரு தவணையையும் போட்டுக்கொள்ளுங்கள், தடுப்பூசி அட்டையைப் பாதுகாத்து வையுங்கள்.","sw.doc":"உடல்நலம் சரியில்லை என்றால், மருத்துவரைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: \"தடுப்பூசி போட்டோர் பங்கு\" நகர்த்தியை உயர்த்தி, சிவப்புப் பட்டைகள் (ஒவ்வொரு சுற்றின் புதிய நோயாளிகள்) சுருங்குவதைப் பாருங்கள்.",
  "name":"உடல்நலமும் நோயும்: பரவல், தடுப்பு, தடுப்பூசி","fsub":"ஒவ்வொரு நோயாளியும் R பேருக்குப் பரப்புகிறார்; தடுப்பூசி அதை Rₑ = R × (1 − v) ஆகக் குறைக்கிறது",
  "idea":"உடல்நலம் என்பது உடல், மனம், சமூக நலம். தொற்று நோய்கள் நுண்ணுயிரிகளால் வருகின்றன, காற்று, நீர், பூச்சிகள் அல்லது தொடுதல் வழியாகப் பரவுகின்றன; தொற்றா நோய்கள் பரவுவதில்லை. சுகாதாரம், தூய நீர், கொசுக் கட்டுப்பாடு, தடுப்பூசிகள் பரவலைத் தடுக்கின்றன.",
  "p.R":"ஒவ்வொரு நோயாளியும் பரப்பும் நபர்கள் (R)","p.vac":"தடுப்பூசி போட்டோர் பங்கு","p.gen":"பரவல் தலைமுறைகள்",
  "ex.flu":"🤧 வகுப்பறை: காய்ச்சல் காற்றில் பரவுகிறது","ex.water":"🚰 கிராமம்: பாதுகாப்பற்ற நீரால் வயிற்றுப்போக்கு","ex.dengue":"🦟 வீடு: டெங்குவும் கொசுக்களும்","ex.measles":"💉 பள்ளி: தட்டம்மை தடுப்பூசி முகாம்","ex.diabetes":"🩺 மருத்துவமனை: நீரிழிவு பரவாது",
  "v.re":"இப்போது ஒவ்வொருவரும் பரப்புவது (Rₑ)","v.new":"தலைமுறை {g} இல் புதிய நோயாளிகள்","v.tot":"இதுவரை நோயுற்றோர்","v.herd":"தேவையான பாதுகாப்பு","v.route":"பரவும் வழி",
  "r.air":"காற்று (இருமல், தும்மல்)","r.water":"பாதுகாப்பற்ற நீர், உணவு","r.vector":"கொசுக்கடி","r.none":"பரவாது",
  "t1":"ஒவ்வொரு நோயாளியும் சுமார் {R} பேருக்குப் பரப்புகிறார்; {v} % பேருக்குத் தடுப்பூசி என்றால் ஒவ்வொருவரும் சுமார் {re} பேருக்கு. {g} தலைமுறைகளுக்குப் பின் 100 மாணவர்களில் சுமார் {tot} பேர் நோயுற்றனர்.",
  "t1ncd":"நீரிழிவு ஒருவரிடமிருந்து மற்றவருக்குப் பரவாது: இது வாழ்க்கை முறை, குடும்ப வரலாறுடன் தொடர்புடைய தொற்றா நோய்.",
  "t2.herd":"பரவலைத் தடுக்க {h} % க்கும் மேல் பாதுகாக்கப்பட வேண்டும். இப்போது {v} %, எனவே ஒவ்வொருவரும் ஒருவருக்கும் குறைவாகப் பரப்புகிறார்: பரவல் அணைகிறது (கூட்டு நோய் எதிர்ப்பு).",
  "t2.no":"பரவலைத் தடுக்க {h} % க்கும் மேல் பாதுகாக்கப்பட வேண்டும். இப்போது {v} % மட்டுமே, எனவே பரவல் இன்னும் வளரலாம்.",
  "t2.low":"R = {R} இல் ஒவ்வொருவரும் ஒருவருக்கோ அதற்குக் குறைவாகவோ பரப்புகிறார், எனவே தடுப்பூசி இல்லாமலும் நோய் குறைகிறது.",
  "t3.flu":"கேளுங்கள்: முழங்கையில் இருமுவது வகுப்புத் தோழர்களை எப்படிக் காக்கிறது?","t3.water":"கேளுங்கள்: ஒரு அழுக்குக் கிணற்றால் கிராமம் முழுதும் எப்படி நோயுறலாம்? நீரைப் பாதுகாப்பாக்குவது எப்படி?",
  "t3.dengue":"கேளுங்கள்: டெங்கு நேரடியாக மனிதரிடமிருந்து மனிதருக்குப் பரவாது. ஆனாலும் தெருவில் எப்படிப் பரவுகிறது?","t3.measles":"கேளுங்கள்: வகுப்பில் பெரும்பாலோர் தடுப்பூசி போட்டால் குழந்தைகளும் நோயுற்ற சிறுவர்களும் ஏன் பாதுகாக்கப்படுகிறார்கள்?",
  "t3.diabetes":"கேளுங்கள்: நீரிழிவு 'தொற்றுவதில்லை'. எந்தப் பழக்கங்கள் ஆபத்தைக் குறைக்கின்றன?",
  "t4.flu":"தடுப்பு: இருமும்போது மூடுங்கள், கைகளைக் கழுவுங்கள், சாளரங்களைத் திறங்கள், நோயுற்றால் வீட்டில் இருங்கள்.","t4.water":"தடுப்பு: நீரைக் கொதிக்கவையுங்கள் அல்லது வடிகட்டுங்கள், சோப்பால் கை கழுவுங்கள், கழிப்பறை பயன்படுத்துங்கள், உணவை மூடி வையுங்கள்.",
  "t4.dengue":"தடுப்பு: தேங்கிய நீரை வாரம் ஒருமுறை அகற்றுங்கள், கொசுவலையில் தூங்குங்கள், முழுக்கை ஆடை, கொசு விரட்டி பயன்படுத்துங்கள்.","t4.measles":"இந்தியாவின் தடுப்பூசித் திட்டமும் அமெரிக்கப் பள்ளித் தடுப்பூசி அட்டவணைகளும் குழந்தைகளைத் தட்டம்மை, போலியோ உள்ளிட்ட நோய்களில் இருந்து காக்கின்றன.",
  "t4.diabetes":"தடுப்பு: குறைந்த சர்க்கரையுடன் சரிவிகித உணவு, தினமும் உடற்பயிற்சி, போதுமான தூக்கம், புகையிலை வேண்டாம். மருத்துவர் இரத்தச் சர்க்கரையைச் சோதிப்பார்.",
  "t5":"உடல்நலம் என்பது உடல், மனம், சமூக நலம்; நோய் இல்லாதது மட்டும் அல்ல. தூய்மையான சூழலும் நல்ல உறவுகளும் முக்கியம்.",
  "t6":"தொற்று (பரவும்) நோய்கள் பாக்டீரியா, வைரஸ் போன்ற நுண்ணுயிரிகளால் வருகின்றன, மனிதர்களிடையே பரவுகின்றன; நீரிழிவு, இதய நோய் போன்ற தொற்றா நோய்கள் பரவுவதில்லை.",
  "t7":"தடுப்பூசிகள் உடலின் பாதுகாப்பு (நோய் எதிர்ப்பு) அமைப்பைப் பாதுகாப்பாகப் பயிற்றுவிக்கின்றன, அது உண்மையான நுண்ணுயிரியுடன் விரைவாகப் போராடும். எந்த நோய்க்கும் மருத்துவரைப் பாருங்கள்; நீங்களாக நுண்ணுயிர்க் கொல்லிகளை எடுக்காதீர்கள்.",
  "t8":"வாழ்க்கை முறை உடல்நலத்தைக் காக்கிறது: சரிவிகித உணவு, நாளுக்குச் சுமார் ஒரு மணிநேர உடற்பயிற்சி, வளரிளம் பருவத்தினருக்கு 8 முதல் 10 மணிநேரத் தூக்கம், புகையிலையும் மதுவும் வேண்டாம்.",
  "tip.flu1":"இருமும்போது மூடுங்கள், முகக்கவசம்","tip.flu2":"சோப்பால் கை கழுவுங்கள்","tip.flu3":"புதிய காற்றுக்குச் சாளரம் திறங்கள்","tip.flu4":"நோயுற்றால் வீட்டில் இருங்கள்",
  "tip.water1":"வடிகட்டிய நீர் குடியுங்கள்","tip.water2":"சந்தேகம் இருந்தால் கொதிக்கவையுங்கள்","tip.water3":"உண்ணும் முன் கை கழுவுங்கள்","tip.water4":"கழிப்பறை, சுத்தமான கிணறு",
  "tip.dengue1":"தேங்கிய நீரை வாரம் ஒருமுறை அகற்றுங்கள்","tip.dengue2":"கொசுவலையில் தூங்குங்கள்","tip.dengue3":"முழுக்கை ஆடை அணியுங்கள்","tip.dengue4":"கொசு விரட்டி பயன்படுத்துங்கள்",
  "tip.measles1":"ஒவ்வொரு தடுப்பூசி அளவும் போடுங்கள்","tip.measles2":"தடுப்பூசி அட்டையைப் பாதுகாக்கவும்","tip.measles3":"நோயுற்றால் வீட்டில் இருங்கள்","tip.measles4":"அடிக்கடி கை கழுவுங்கள்",
  "tip.diabetes1":"சரிவிகித உணவு, குறைந்த சர்க்கரை","tip.diabetes2":"தினமும் உடற்பயிற்சி","tip.diabetes3":"நன்றாகத் தூங்குங்கள்","tip.diabetes4":"புகையிலை வேண்டாம்",
  "c.route":"பரவல்: {r}","c.group":"100 மாணவர்கள்","c.vacd":"தடுப்பூசி போட்டோர் (பாதுகாப்பு)","c.sick":"நோயுற்றோர்","c.well":"பாதுகாப்பில்லை, இன்னும் நலம்","c.nospread":"பரவல் இல்லை: தொற்றா நோய்",
  "c.gen":"தலைமுறை {g}: இதுவரை {n} பேர் நோய்","c.bars":"தலைமுறைக்கு புதிய நோயாளிகள்","c.genx":"தலைமுறை","c.dies":"Rₑ < 1: பரவல் அணைகிறது","c.grows":"Rₑ ≥ 1: பரவல் வளர்கிறது","c.doc":"நோயா? மருத்துவரைப் பாருங்கள்",
  "q1":"பலகையில்: ஒவ்வொரு நோயாளியும் {R} பேருக்குப் பரப்புகிறார், {v} % பேருக்குத் தடுப்பூசி. Rₑ ஐயும் தலைமுறை {g} இன் புதிய நோயாளிகளையும் கண்டுபிடியுங்கள்.",
  "s1b":"தலைமுறை {g} இல் புதிய நோயாளிகள் ≈ Rₑ^{g} = {re}^{g} ≈ {n}","a1":"தலைமுறை {g} இல் சுமார் {n} புதிய நோயாளிகள்",
  "q2":"ஒரு நோய் ஒவ்வொரு நோயாளியிடமிருந்தும் {R} பேருக்குப் பரவுகிறது. ஒவ்வொருவரும் ஒருவருக்கும் குறைவாகப் பரப்ப எத்தனை சதவீதம் பேருக்குத் தடுப்பூசி வேண்டும்?",
  "s2a":"R × (1 − v) < 1 வேண்டும், எனவே v > 1 − 1/{R}","a2":"{h} % க்கும் மேல்",
  "q3":"{d} எப்படிப் பரவுகிறது, அதை எப்படித் தடுப்பது?",
  "s3a":"இது பரவும் வழி: {r}","s3b":"அந்த வழியை அடையுங்கள்",
  "d.tb":"காசநோய்","d.chol":"காலரா","d.mal":"மலேரியா","d.conj":"கண் நோய் (மெட்ராஸ் ஐ)","d.dia":"நீரிழிவு","d.heart":"இதய நோய்","d.bp":"உயர் இரத்த அழுத்தம்","d.typh":"டைபாய்டு","d.cold":"சாதாரணச் சளி",
  "dr.tb":"காற்று, நோயாளி இருமும்போது","dr.chol":"பாதுகாப்பற்ற நீர், உணவு","dr.mal":"தொற்றுள்ள கொசுக்கடி","dr.conj":"தொடுதல்: கைகள், துண்டுகள், பகிரும் பொருட்கள்",
  "dp.tb":"இருமும்போது மூடுதல், சாளரம் திறத்தல், முழு மருந்துப் படிப்பு, பிசிஜி தடுப்பூசி","dp.chol":"பாதுகாப்பான குடிநீர், கழிப்பறை, கை கழுவுதல்","dp.mal":"தேங்கிய நீர் இல்லாமை, கொசுவலை, கொசு விரட்டி","dp.conj":"துண்டு பகிர வேண்டாம், கை கழுவுங்கள், கண்ணைத் தேய்க்க வேண்டாம்",
  "q4":"{d} தொற்று நோயா அல்லது தொற்றா நோயா?",
  "s4a":"கேளுங்கள்: மனிதரிடமிருந்து மனிதருக்குச் செல்லும் நுண்ணுயிரியால் வருகிறதா?","s4y":"ஆம்: நுண்ணுயிரியால் வருகிறது, பரவலாம்","s4n":"இல்லை: இது பரவாது; வாழ்க்கை முறையும் மரபணுக்களும் பங்கு வகிக்கின்றன",
  "a4i":"தொற்று நோய் (பரவும்)","a4n":"தொற்றா நோய் (பரவாது)",
  "q5":"ஒரு நகரில் காய்ச்சல் நோயாளிகள் 3 நாளுக்கு ஒருமுறை இருமடங்காகிறார்கள். இன்று {n} பேர் என்றால் {d} நாளில் எத்தனை பேர்?",
  "s5a":"{k} முறை இருமடங்கு","a5":"{n} நோயாளிகள்"
 },
 kn:{
  "sw.d1":"ಚಿಕಿತ್ಸಾಲಯದಲ್ಲಿ ವೈದ್ಯರು ಮಧುಮೇಹವನ್ನು ವಿವರಿಸುತ್ತಾರೆ: ದೇಹಕ್ಕೆ ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆಯನ್ನು ಆರೋಗ್ಯಕರ ಮಟ್ಟದಲ್ಲಿ ಇಡಲು ಆಗುವುದಿಲ್ಲ.","sw.d2":"ಮಧುಮೇಹ ಒಂದು <b>ಅಸಾಂಕ್ರಾಮಿಕ</b> ರೋಗ: ಯಾವ ರೋಗಾಣುವೂ ಇದನ್ನು ಉಂಟುಮಾಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಒಬ್ಬರಿಂದ ಇನ್ನೊಬ್ಬರಿಗೆ ಹರಡುವುದಿಲ್ಲ. ಇದು ಜೀವನಶೈಲಿ ಮತ್ತು ಕುಟುಂಬದ ಇತಿಹಾಸಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ.","sw.d3":"ಆದ್ದರಿಂದ R ಸ್ಲೈಡರ್ {R} ನಲ್ಲಿದ್ದರೂ ಯಾರಿಗೂ ಇದು \"ಅಂಟುವುದಿಲ್ಲ\": ಮಧುಮೇಹವಿರುವ ಆ ಒಬ್ಬರು 0 ಜನರಿಗೆ ಹರಡುತ್ತಾರೆ, ಉಳಿದ ವಿದ್ಯಾರ್ಥಿಗಳು ಆರೋಗ್ಯವಾಗಿರುತ್ತಾರೆ.","sw.d4":"ಅಪಾಯ ಕಡಿಮೆ ಮಾಡಲು: ಕಡಿಮೆ ಸಕ್ಕರೆಯ ಸಮತೋಲಿತ ಆಹಾರ, ಪ್ರತಿದಿನ ವ್ಯಾಯಾಮ, ಸಾಕಷ್ಟು ನಿದ್ರೆ, ತಂಬಾಕು ಬೇಡವೇ ಬೇಡ. ವೈದ್ಯರು ನಿಮ್ಮ ರಕ್ತದ ಸಕ್ಕರೆಯನ್ನು ಪರೀಕ್ಷಿಸಬಹುದು.","sw.d5":"ಪ್ರಯತ್ನಿಸಿ: ಯಾವುದೇ ಸ್ಲೈಡರ್ ಸರಿಸಿ. ಚಿತ್ರ ಇನ್ನೂ \"ಹರಡುವುದಿಲ್ಲ: ಅಸಾಂಕ್ರಾಮಿಕ\" ಎಂದೇ ಹೇಳುತ್ತದೆ. ನಂತರ ಹೋಲಿಸಲು ಜ್ವರದ ಉದಾಹರಣೆಯನ್ನು ಆರಿಸಿ.","sw.i.flu":"100 ವಿದ್ಯಾರ್ಥಿಗಳಿರುವ ತರಗತಿಯಲ್ಲಿ ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೆ ಜ್ವರ (ಫ್ಲೂ) ಇದೆ. ಜನರು ಕೆಮ್ಮಿದಾಗ ಮತ್ತು ಸೀನಿದಾಗ ಇದು ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ.","sw.i.water":"ಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ಅಸುರಕ್ಷಿತ ಬಾವಿಯ ನೀರಿನಿಂದ ಒಬ್ಬರಿಗೆ ಅತಿಸಾರ ಬರುತ್ತದೆ. ರೋಗಾಣುಗಳು ಕೊಳಕು ನೀರು ಮತ್ತು ಆಹಾರದ ಮೂಲಕ ಹರಡುತ್ತವೆ.","sw.i.dengue":"ಮನೆಯಲ್ಲಿ ಒಬ್ಬರಿಗೆ ಡೆಂಗಿ ಇದೆ. ಸೊಳ್ಳೆಗಳು ಅದನ್ನು ಒಬ್ಬರಿಂದ ಇನ್ನೊಬ್ಬರಿಗೆ ಒಯ್ಯುತ್ತವೆ.","sw.i.measles":"100 ವಿದ್ಯಾರ್ಥಿಗಳಿರುವ ಶಾಲೆಯಲ್ಲಿ ಒಂದು ಮಗುವಿಗೆ ದಡಾರ ಇದೆ. ಇದು ಗಾಳಿಯ ಮೂಲಕ ತುಂಬಾ ಸುಲಭವಾಗಿ ಹರಡುತ್ತದೆ.","sw.inf":"<b>ಸಾಂಕ್ರಾಮಿಕ</b> ರೋಗ ಜನರ ನಡುವೆ ಹರಡುವ ರೋಗಾಣುಗಳಿಂದ ಬರುತ್ತದೆ. <b>R</b> = ಒಬ್ಬ ರೋಗಿ ಎಷ್ಟು ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ: ಇಲ್ಲಿ {R}. ಲಸಿಕೆ ಪಡೆದವರು ರಕ್ಷಿತರು, ಆದ್ದರಿಂದ ಅವರು ಅದನ್ನು ಮುಂದೆ ಹರಡುವುದಿಲ್ಲ.","sw.vac":"{vac} % ಜನರು ಲಸಿಕೆ ಪಡೆದಿದ್ದಾರೆ, ಆದ್ದರಿಂದ {nv} % (ಅಂದರೆ {f}) ಜನರಿಗೆ ಮಾತ್ರ ಇನ್ನೂ ಅಂಟಬಹುದು. ಈಗ ಪ್ರತಿ ರೋಗಿ {R} × {f} = <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ.","sw.novac":"ಯಾರೂ ಲಸಿಕೆ ಪಡೆದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರತಿ ರೋಗಿ ಇನ್ನೂ <b>{re}</b> ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ.","sw.after1":"ರೋಗ {g} ಸುತ್ತು ಹರಡಿದ ನಂತರ, 100 ಜನರಲ್ಲಿ ಸುಮಾರು <b>{tot}</b> ಜನರು ಕಾಯಿಲೆ ಬಿದ್ದಿದ್ದಾರೆ.","sw.after":"ರೋಗ {g} ಸುತ್ತುಗಳು ಹರಡಿದ ನಂತರ, 100 ಜನರಲ್ಲಿ ಸುಮಾರು <b>{tot}</b> ಜನರು ಕಾಯಿಲೆ ಬಿದ್ದಿದ್ದಾರೆ.","sw.end.dies":"ಪ್ರತಿ ರೋಗಿ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ನಿಂತುಹೋಗುತ್ತದೆ</b>.","sw.end.even":"ಪ್ರತಿ ರೋಗಿ ಸರಿಯಾಗಿ ಇನ್ನೊಬ್ಬರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ ಬೆಳೆಯುವುದೂ ಇಲ್ಲ, ನಿಲ್ಲುವುದೂ ಇಲ್ಲ: ನಿಧಾನವಾಗಿ ಮುಂದುವರಿಯುತ್ತದೆ.","sw.end.grows":"ಪ್ರತಿ ರೋಗಿ 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ <b>ಬೆಳೆಯುತ್ತದೆ</b>.","sw.fade":"R ಮೌಲ್ಯ 1 ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ, ಲಸಿಕೆ ಇಲ್ಲದೆಯೂ ಇದು ತಗ್ಗುತ್ತದೆ.","sw.herd":"ಕಾರಣ, {h} % ಕ್ಕಿಂತ ಹೆಚ್ಚು ಜನರು ರಕ್ಷಿತರಾಗಿದ್ದಾರೆ (<b>ಸಾಮೂಹಿಕ ರೋಗನಿರೋಧಕತೆ</b>).","sw.stop":"ಇದನ್ನು ನಿಲ್ಲಿಸಲು {h} % ಕ್ಕಿಂತ ಹೆಚ್ಚು ಜನರು ರಕ್ಷಿತರಾಗಿರಬೇಕು.","sw.p.flu":"ಕೆಮ್ಮುವಾಗ ಬಾಯಿ ಮುಚ್ಚಿ, ಕೈ ತೊಳೆಯಿರಿ, ಕಿಟಕಿ ತೆರೆಯಿರಿ, ಕಾಯಿಲೆಯಾದಾಗ ಮನೆಯಲ್ಲೇ ಇರಿ.","sw.p.water":"ನೀರನ್ನು ಕುದಿಸಿ ಅಥವಾ ಸೋಸಿ, ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ, ಶೌಚಾಲಯ ಬಳಸಿ.","sw.p.dengue":"ಪ್ರತಿ ವಾರ ನಿಂತ ನೀರನ್ನು ಖಾಲಿ ಮಾಡಿ, ಸೊಳ್ಳೆ ಪರದೆಯ ಒಳಗೆ ಮಲಗಿ.","sw.p.measles":"ಲಸಿಕೆಯ ಪ್ರತಿ ಡೋಸ್ ಪಡೆಯಿರಿ, ಲಸಿಕೆ ಕಾರ್ಡ್ ಜೋಪಾನವಾಗಿಡಿ.","sw.doc":"ಹುಷಾರಿಲ್ಲ ಎನಿಸಿದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಲಸಿಕೆ ಪಡೆದವರ ಪಾಲು\" ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಕೆಂಪು ಪಟ್ಟಿಗಳು (ಪ್ರತಿ ಸುತ್ತಿನ ಹೊಸ ರೋಗಿಗಳು) ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಆರೋಗ್ಯ ಮತ್ತು ರೋಗ: ಹರಡುವಿಕೆ, ತಡೆ, ಲಸಿಕೆ","fsub":"ಪ್ರತಿ ರೋಗಿ R ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ; ಲಸಿಕೆ ಅದನ್ನು Rₑ = R × (1 − v) ಗೆ ಇಳಿಸುತ್ತದೆ",
  "idea":"ಆರೋಗ್ಯ ಎಂದರೆ ದೈಹಿಕ, ಮಾನಸಿಕ ಮತ್ತು ಸಾಮಾಜಿಕ ಯೋಗಕ್ಷೇಮ. ಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳು ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಂದ ಬರುತ್ತವೆ, ಗಾಳಿ, ನೀರು, ಕೀಟಗಳು ಅಥವಾ ಸ್ಪರ್ಶದಿಂದ ಹರಡುತ್ತವೆ; ಅಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳು ಹರಡುವುದಿಲ್ಲ. ನೈರ್ಮಲ್ಯ, ಶುದ್ಧ ನೀರು, ಸೊಳ್ಳೆ ನಿಯಂತ್ರಣ ಮತ್ತು ಲಸಿಕೆಗಳು ಹರಡುವಿಕೆ ತಡೆಯುತ್ತವೆ.",
  "p.R":"ಪ್ರತಿ ರೋಗಿ ಎಷ್ಟು ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ (R)","p.vac":"ಲಸಿಕೆ ಪಡೆದವರ ಪಾಲು","p.gen":"ಹರಡುವಿಕೆಯ ಪೀಳಿಗೆಗಳು",
  "ex.flu":"🤧 ತರಗತಿ: ಜ್ವರ ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ","ex.water":"🚰 ಹಳ್ಳಿ: ಅಸುರಕ್ಷಿತ ನೀರಿನಿಂದ ಅತಿಸಾರ","ex.dengue":"🦟 ಮನೆ: ಡೆಂಗಿ ಮತ್ತು ಸೊಳ್ಳೆಗಳು","ex.measles":"💉 ಶಾಲೆ: ದಡಾರ ಲಸಿಕೆ ಅಭಿಯಾನ","ex.diabetes":"🩺 ಚಿಕಿತ್ಸಾಲಯ: ಮಧುಮೇಹ ಹರಡುವುದಿಲ್ಲ",
  "v.re":"ಈಗ ಪ್ರತಿ ರೋಗಿ ಹರಡುವುದು (Rₑ)","v.new":"ಪೀಳಿಗೆ {g} ರಲ್ಲಿ ಹೊಸ ರೋಗಿಗಳು","v.tot":"ಇಲ್ಲಿಯವರೆಗೆ ರೋಗಿಗಳು","v.herd":"ಬೇಕಾದ ರಕ್ಷಣೆ","v.route":"ಹರಡುವ ದಾರಿ",
  "r.air":"ಗಾಳಿ (ಕೆಮ್ಮು, ಸೀನು)","r.water":"ಅಸುರಕ್ಷಿತ ನೀರು, ಆಹಾರ","r.vector":"ಸೊಳ್ಳೆ ಕಡಿತ","r.none":"ಹರಡುವುದಿಲ್ಲ",
  "t1":"ಪ್ರತಿ ರೋಗಿ ಸುಮಾರು {R} ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ; {v} % ಲಸಿಕೆ ಪಡೆದರೆ ಪ್ರತಿ ರೋಗಿ ಸುಮಾರು {re} ಜನರಿಗೆ. {g} ಪೀಳಿಗೆಗಳ ನಂತರ 100 ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ ಸುಮಾರು {tot} ಜನ ಕಾಯಿಲೆ ಬಿದ್ದರು.",
  "t1ncd":"ಮಧುಮೇಹ ಒಬ್ಬರಿಂದ ಇನ್ನೊಬ್ಬರಿಗೆ ಹರಡುವುದಿಲ್ಲ: ಇದು ಜೀವನಶೈಲಿ ಮತ್ತು ಕುಟುಂಬ ಇತಿಹಾಸಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಅಸಾಂಕ್ರಾಮಿಕ ರೋಗ.",
  "t2.herd":"ಹರಡುವಿಕೆ ತಡೆಯಲು {h} % ಕ್ಕಿಂತ ಹೆಚ್ಚು ಜನ ರಕ್ಷಿತರಾಗಿರಬೇಕು. ಈಗ {v} %, ಆದ್ದರಿಂದ ಪ್ರತಿ ರೋಗಿ ಒಬ್ಬರಿಗಿಂತ ಕಡಿಮೆ ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ: ಹರಡುವಿಕೆ ನಿಲ್ಲುತ್ತದೆ (ಸಾಮೂಹಿಕ ರೋಗನಿರೋಧಕತೆ).",
  "t2.no":"ಹರಡುವಿಕೆ ತಡೆಯಲು {h} % ಕ್ಕಿಂತ ಹೆಚ್ಚು ಜನ ರಕ್ಷಿತರಾಗಿರಬೇಕು. ಈಗ {v} % ಮಾತ್ರ, ಆದ್ದರಿಂದ ಹರಡುವಿಕೆ ಇನ್ನೂ ಹೆಚ್ಚಬಹುದು.",
  "t2.low":"R = {R} ಆದಾಗ ಪ್ರತಿ ರೋಗಿ ಒಬ್ಬರಿಗೆ ಅಥವಾ ಕಡಿಮೆ ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಲಸಿಕೆ ಇಲ್ಲದೆಯೂ ರೋಗ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t3.flu":"ಕೇಳಿ: ಮೊಣಕೈಯಲ್ಲಿ ಕೆಮ್ಮುವುದು ಸಹಪಾಠಿಗಳನ್ನು ಹೇಗೆ ರಕ್ಷಿಸುತ್ತದೆ?","t3.water":"ಕೇಳಿ: ಒಂದು ಕೊಳಕು ಬಾವಿಯಿಂದ ಇಡೀ ಹಳ್ಳಿ ಹೇಗೆ ಕಾಯಿಲೆ ಬೀಳಬಹುದು? ನೀರನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸುವುದು ಹೇಗೆ?",
  "t3.dengue":"ಕೇಳಿ: ಡೆಂಗಿ ನೇರವಾಗಿ ಮನುಷ್ಯರಿಂದ ಮನುಷ್ಯರಿಗೆ ಹರಡುವುದಿಲ್ಲ. ಆದರೂ ಬೀದಿಯಲ್ಲಿ ಹೇಗೆ ಹರಡುತ್ತದೆ?","t3.measles":"ಕೇಳಿ: ತರಗತಿಯ ಹೆಚ್ಚಿನವರು ಲಸಿಕೆ ಪಡೆದರೆ ಶಿಶುಗಳು ಮತ್ತು ಕಾಯಿಲೆಯ ಮಕ್ಕಳು ಏಕೆ ರಕ್ಷಿತರಾಗುತ್ತಾರೆ?",
  "t3.diabetes":"ಕೇಳಿ: ಮಧುಮೇಹ 'ಅಂಟುವುದಿಲ್ಲ'. ಯಾವ ಅಭ್ಯಾಸಗಳು ಅಪಾಯ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ?",
  "t4.flu":"ತಡೆ: ಕೆಮ್ಮುವಾಗ ಮುಚ್ಚಿಕೊಳ್ಳಿ, ಕೈ ತೊಳೆಯಿರಿ, ಕಿಟಕಿ ತೆರೆಯಿರಿ, ಕಾಯಿಲೆಯಾದರೆ ಮನೆಯಲ್ಲಿರಿ.","t4.water":"ತಡೆ: ನೀರನ್ನು ಕುದಿಸಿ ಅಥವಾ ಸೋಸಿ, ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ, ಶೌಚಾಲಯ ಬಳಸಿ, ಆಹಾರ ಮುಚ್ಚಿಡಿ.",
  "t4.dengue":"ತಡೆ: ನಿಂತ ನೀರನ್ನು ವಾರಕ್ಕೊಮ್ಮೆ ಖಾಲಿ ಮಾಡಿ, ಸೊಳ್ಳೆಪರದೆಯಲ್ಲಿ ಮಲಗಿ, ಪೂರ್ಣ ತೋಳಿನ ಬಟ್ಟೆ, ಸೊಳ್ಳೆ ನಿವಾರಕ ಬಳಸಿ.","t4.measles":"ಭಾರತದ ಲಸಿಕಾ ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ಅಮೆರಿಕದ ಶಾಲಾ ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿಗಳು ಮಕ್ಕಳನ್ನು ದಡಾರ, ಪೋಲಿಯೊ ಮತ್ತು ಇತರ ರೋಗಗಳಿಂದ ರಕ್ಷಿಸುತ್ತವೆ.",
  "t4.diabetes":"ತಡೆ: ಕಡಿಮೆ ಸಕ್ಕರೆಯ ಸಮತೋಲಿತ ಆಹಾರ, ಪ್ರತಿದಿನ ವ್ಯಾಯಾಮ, ಸಾಕಷ್ಟು ನಿದ್ರೆ, ತಂಬಾಕು ಬೇಡ. ವೈದ್ಯರು ರಕ್ತದ ಸಕ್ಕರೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t5":"ಆರೋಗ್ಯ ಎಂದರೆ ದೈಹಿಕ, ಮಾನಸಿಕ, ಸಾಮಾಜಿಕ ಯೋಗಕ್ಷೇಮ; ರೋಗ ಇಲ್ಲದಿರುವುದು ಮಾತ್ರವಲ್ಲ. ಸ್ವಚ್ಛ ಪರಿಸರ ಮತ್ತು ಒಳ್ಳೆಯ ಸಂಬಂಧಗಳೂ ಮುಖ್ಯ.",
  "t6":"ಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾ, ವೈರಸ್‌ನಂತಹ ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿಂದ ಬರುತ್ತವೆ, ಜನರ ನಡುವೆ ಹರಡುತ್ತವೆ; ಮಧುಮೇಹ, ಹೃದ್ರೋಗದಂತಹ ಅಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳು ಹರಡುವುದಿಲ್ಲ.",
  "t7":"ಲಸಿಕೆಗಳು ದೇಹದ ರಕ್ಷಣಾ (ರೋಗನಿರೋಧಕ) ವ್ಯವಸ್ಥೆಗೆ ಸುರಕ್ಷಿತವಾಗಿ ತರಬೇತಿ ನೀಡುತ್ತವೆ, ಅದು ನಿಜವಾದ ಸೂಕ್ಷ್ಮಜೀವಿಯೊಂದಿಗೆ ಬೇಗ ಹೋರಾಡುತ್ತದೆ. ಯಾವುದೇ ಕಾಯಿಲೆಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ; ನೀವಾಗಿ ಪ್ರತಿಜೀವಕಗಳನ್ನು ಎಂದೂ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ.",
  "t8":"ಜೀವನಶೈಲಿ ಆರೋಗ್ಯ ರಕ್ಷಿಸುತ್ತದೆ: ಸಮತೋಲಿತ ಆಹಾರ, ದಿನಕ್ಕೆ ಸುಮಾರು ಒಂದು ಗಂಟೆ ವ್ಯಾಯಾಮ, ಹದಿಹರೆಯದವರಿಗೆ 8 ರಿಂದ 10 ಗಂಟೆ ನಿದ್ರೆ, ತಂಬಾಕು ಅಥವಾ ಮದ್ಯ ಬೇಡ.",
  "tip.flu1":"ಕೆಮ್ಮುವಾಗ ಮುಚ್ಚಿ, ಮುಖಗವಸು","tip.flu2":"ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ","tip.flu3":"ತಾಜಾ ಗಾಳಿಗೆ ಕಿಟಕಿ ತೆರೆಯಿರಿ","tip.flu4":"ಕಾಯಿಲೆಯಾದರೆ ಮನೆಯಲ್ಲಿರಿ",
  "tip.water1":"ಸೋಸಿದ ನೀರು ಕುಡಿಯಿರಿ","tip.water2":"ಸಂದೇಹವಿದ್ದರೆ ಕುದಿಸಿ","tip.water3":"ತಿನ್ನುವ ಮೊದಲು ಕೈ ತೊಳೆಯಿರಿ","tip.water4":"ಶೌಚಾಲಯ, ಸ್ವಚ್ಛ ಬಾವಿ",
  "tip.dengue1":"ನಿಂತ ನೀರು ವಾರಕ್ಕೊಮ್ಮೆ ಖಾಲಿ","tip.dengue2":"ಸೊಳ್ಳೆಪರದೆಯಲ್ಲಿ ನಿದ್ರೆ","tip.dengue3":"ಪೂರ್ಣ ತೋಳಿನ ಬಟ್ಟೆ","tip.dengue4":"ಸೊಳ್ಳೆ ನಿವಾರಕ ಬಳಸಿ",
  "tip.measles1":"ಪ್ರತಿ ಲಸಿಕೆ ಡೋಸ್ ಪಡೆಯಿರಿ","tip.measles2":"ಲಸಿಕಾ ಕಾರ್ಡ್ ಜೋಪಾನ","tip.measles3":"ಕಾಯಿಲೆಯಾದರೆ ಮನೆಯಲ್ಲಿರಿ","tip.measles4":"ಆಗಾಗ ಕೈ ತೊಳೆಯಿರಿ",
  "tip.diabetes1":"ಸಮತೋಲಿತ ಆಹಾರ, ಕಡಿಮೆ ಸಕ್ಕರೆ","tip.diabetes2":"ಪ್ರತಿದಿನ ವ್ಯಾಯಾಮ","tip.diabetes3":"ಒಳ್ಳೆಯ ನಿದ್ರೆ","tip.diabetes4":"ತಂಬಾಕು ಬೇಡ",
  "c.route":"ಹರಡುವಿಕೆ: {r}","c.group":"100 ವಿದ್ಯಾರ್ಥಿಗಳು","c.vacd":"ಲಸಿಕೆ ಪಡೆದವರು (ರಕ್ಷಿತ)","c.sick":"ಕಾಯಿಲೆ","c.well":"ರಕ್ಷಣೆ ಇಲ್ಲ, ಇನ್ನೂ ಆರೋಗ್ಯ","c.nospread":"ಹರಡುವುದಿಲ್ಲ: ಅಸಾಂಕ್ರಾಮಿಕ",
  "c.gen":"ಪೀಳಿಗೆ {g}: ಇದುವರೆಗೆ {n} ಕಾಯಿಲೆ","c.bars":"ಪ್ರತಿ ಪೀಳಿಗೆಯ ಹೊಸ ರೋಗಿಗಳು","c.genx":"ಪೀಳಿಗೆ","c.dies":"Rₑ < 1: ಹರಡುವಿಕೆ ನಿಲ್ಲುತ್ತದೆ","c.grows":"Rₑ ≥ 1: ಹರಡುವಿಕೆ ಹೆಚ್ಚುತ್ತದೆ","c.doc":"ಕಾಯಿಲೆಯೇ? ವೈದ್ಯರನ್ನು ಕಾಣಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿ ರೋಗಿ {R} ಜನರಿಗೆ ಹರಡುತ್ತಾನೆ, {v} % ಜನ ಲಸಿಕೆ ಪಡೆದಿದ್ದಾರೆ. Rₑ ಮತ್ತು ಪೀಳಿಗೆ {g} ರ ಹೊಸ ರೋಗಿಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಪೀಳಿಗೆ {g} ರಲ್ಲಿ ಹೊಸ ರೋಗಿಗಳು ≈ Rₑ^{g} = {re}^{g} ≈ {n}","a1":"ಪೀಳಿಗೆ {g} ರಲ್ಲಿ ಸುಮಾರು {n} ಹೊಸ ರೋಗಿಗಳು",
  "q2":"ಒಂದು ರೋಗ ಪ್ರತಿ ರೋಗಿಯಿಂದ {R} ಜನರಿಗೆ ಹರಡುತ್ತದೆ. ಪ್ರತಿ ರೋಗಿ ಒಬ್ಬರಿಗಿಂತ ಕಡಿಮೆ ಜನರಿಗೆ ಹರಡಲು ಎಷ್ಟು ಶೇಕಡಾ ಜನ ಲಸಿಕೆ ಪಡೆಯಬೇಕು?",
  "s2a":"R × (1 − v) < 1 ಬೇಕು, ಅಂದರೆ v > 1 − 1/{R}","a2":"{h} % ಕ್ಕಿಂತ ಹೆಚ್ಚು",
  "q3":"{d} ಹೇಗೆ ಹರಡುತ್ತದೆ, ಅದನ್ನು ಹೇಗೆ ತಡೆಯಬಹುದು?",
  "s3a":"ಇದು ಹರಡುವ ದಾರಿ: {r}","s3b":"ಆ ದಾರಿಯನ್ನು ಮುಚ್ಚಿ",
  "d.tb":"ಕ್ಷಯ","d.chol":"ಕಾಲರಾ","d.mal":"ಮಲೇರಿಯಾ","d.conj":"ಕಣ್ಣು ಬೇನೆ","d.dia":"ಮಧುಮೇಹ","d.heart":"ಹೃದ್ರೋಗ","d.bp":"ಅಧಿಕ ರಕ್ತದೊತ್ತಡ","d.typh":"ಟೈಫಾಯ್ಡ್","d.cold":"ಸಾಮಾನ್ಯ ನೆಗಡಿ",
  "dr.tb":"ಗಾಳಿ, ರೋಗಿ ಕೆಮ್ಮಿದಾಗ","dr.chol":"ಅಸುರಕ್ಷಿತ ನೀರು, ಆಹಾರ","dr.mal":"ಸೋಂಕಿತ ಸೊಳ್ಳೆ ಕಡಿತ","dr.conj":"ಸ್ಪರ್ಶ: ಕೈಗಳು, ಟವೆಲ್, ಹಂಚಿಕೊಳ್ಳುವ ವಸ್ತುಗಳು",
  "dp.tb":"ಕೆಮ್ಮುವಾಗ ಮುಚ್ಚುವುದು, ಕಿಟಕಿ ತೆರೆಯುವುದು, ಪೂರ್ಣ ಔಷಧಿ ಕೋರ್ಸ್, ಬಿಸಿಜಿ ಲಸಿಕೆ","dp.chol":"ಸುರಕ್ಷಿತ ಕುಡಿಯುವ ನೀರು, ಶೌಚಾಲಯ, ಕೈ ತೊಳೆಯುವುದು","dp.mal":"ನಿಂತ ನೀರು ಇಲ್ಲದಿರುವುದು, ಸೊಳ್ಳೆಪರದೆ, ನಿವಾರಕ","dp.conj":"ಟವೆಲ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ, ಕೈ ತೊಳೆಯಿರಿ, ಕಣ್ಣು ಉಜ್ಜಬೇಡಿ",
  "q4":"{d} ಸಾಂಕ್ರಾಮಿಕ ರೋಗವೇ ಅಥವಾ ಅಸಾಂಕ್ರಾಮಿಕವೇ?",
  "s4a":"ಕೇಳಿ: ಇದು ಮನುಷ್ಯರಿಂದ ಮನುಷ್ಯರಿಗೆ ಹೋಗುವ ಸೂಕ್ಷ್ಮಜೀವಿಯಿಂದ ಬರುತ್ತದೆಯೇ?","s4y":"ಹೌದು: ಸೂಕ್ಷ್ಮಜೀವಿಯಿಂದ ಬರುತ್ತದೆ, ಹರಡಬಹುದು","s4n":"ಇಲ್ಲ: ಇದು ಹರಡುವುದಿಲ್ಲ; ಜೀವನಶೈಲಿ ಮತ್ತು ಜೀನ್‌ಗಳ ಪಾತ್ರವಿದೆ",
  "a4i":"ಸಾಂಕ್ರಾಮಿಕ (ಹರಡುವ)","a4n":"ಅಸಾಂಕ್ರಾಮಿಕ (ಹರಡದ)",
  "q5":"ಒಂದು ಪಟ್ಟಣದಲ್ಲಿ ಜ್ವರದ ರೋಗಿಗಳು ಪ್ರತಿ 3 ದಿನಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತಾರೆ. ಇಂದು {n} ರೋಗಿಗಳಿದ್ದರೆ {d} ದಿನದಲ್ಲಿ ಎಷ್ಟು?",
  "s5a":"{k} ಬಾರಿ ದ್ವಿಗುಣ","a5":"{n} ರೋಗಿಗಳು"
 }
},
kw:{
  en:{law:["health and disease","infectious disease","communicable disease","non-communicable","non-infectious","vaccination","prevention of disease","how diseases spread","pathogen"],
    hl:["health and disease","prevention of disease","non-communicable","non-infectious","vaccination drive","lifestyle disease","diseases spread"],
    ex:{flu:["flu","classroom","cough"],water:["unsafe water","diarrhoea","diarrhea","drinking water","cholera"],dengue:["dengue","standing water","malaria"],measles:["measles","vaccination drive","vaccinated"],diabetes:["diabetes","non-communicable","lifestyle disease"]},
    others:["other","people"],genw:["generation"],param:{R:["infections"],vac:["vaccination"],gen:["generations"]}},
  es:{law:["salud y enfermedad","enfermedad infecciosa","enfermedad contagiosa","no contagiosa","no infecciosa","vacunación","prevención de enfermedades"],
    hl:["salud y enfermedad","contagia","gripe","prevención de enfermedades","no contagiosa","no infecciosa","campaña de vacunación","vacunación contra"],
    ex:{flu:["gripe","aula"," tos"],water:["agua insegura","diarrea","cólera"],dengue:["dengue","agua estancada","malaria"],measles:["sarampión","vacunación"],diabetes:["diabetes","no contagiosa"]},
    others:["persona","otros"],genw:["generaci"],param:{R:["contagios"],vac:["vacunación"],gen:["generaciones"]}},
  hi:{law:["स्वास्थ्य और रोग","संक्रामक रोग","संचारी रोग","असंचारी","असंक्रामक","टीकाकरण","रोग से बचाव"],
    hl:["स्वास्थ्य और रोग","रोग से बचाव","असंचारी","असंक्रामक","टीकाकरण अभियान","मधुमेह"],
    ex:{flu:["फ़्लू","फ्लू","कक्षा","खाँसी"],water:["दूषित पानी","दस्त","हैज़ा"],dengue:["डेंगू","मच्छर","मलेरिया"],measles:["खसरा","टीका"],diabetes:["मधुमेह","जीवनशैली"]},
    others:["लोगों","अन्य"],genw:["पीढ़ी"],param:{R:["संक्रमण"],vac:["टीकाकरण"],gen:["पीढ़ियाँ"]}},
  te:{law:["ఆరోగ్యం, వ్యాధి","అంటు వ్యాధి","అంటువ్యాధి","టీకా","వ్యాధి నివారణ"],
    hl:["ఆరోగ్యం, వ్యాధి","వ్యాధి నివారణ","అంటువ్యాధి కాని","టీకా కార్యక్రమం","కలుషిత నీ","మధుమేహం","కక్కుళ్ల"],
    ex:{flu:["ఫ్లూ","తరగతి","దగ్గు"],water:["కలుషిత నీ","అతిసారం","కలరా"],dengue:["డెంగీ","డెంగ్యూ","దోమ","మలేరియా"],measles:["కక్కుళ్ల","తట్టు","టీకా కార్యక్రమం"],diabetes:["మధుమేహం","చక్కెర వ్యాధి"]},
    others:["మంది"],genw:["తరం","తరాలు"],param:{R:["సోకి"],vac:["టీకా"],gen:["తరాలు"]}},
  ta:{law:["உடல்நலமும் நோயும்","தொற்று நோய்","தொற்றா நோய்","தடுப்பூசி","நோய்த் தடுப்பு"],
    hl:["உடல்நலமும் நோயும்","நோய்த் தடுப்பு","தொற்றா நோய்","தடுப்பூசி முகாம்","காய்ச்சல் பரவ","நீரிழிவு"],
    ex:{flu:["காய்ச்சல்","வகுப்பறை","இருமல்"],water:["பாதுகாப்பற்ற நீர்","வயிற்றுப்போக்கு","காலரா"],dengue:["டெங்கு","கொசு","மலேரியா"],measles:["தட்டம்மை","தடுப்பூசி முகாம்"],diabetes:["நீரிழிவு","சர்க்கரை நோய்"]},
    others:["பேர்"],genw:["தலைமுறை"],param:{R:["பரவல்"],vac:["தடுப்பூசி"],gen:["தலைமுறைகள்"]}},
  kn:{law:["ಆರೋಗ್ಯ ಮತ್ತು ರೋಗ","ಸಾಂಕ್ರಾಮಿಕ ರೋಗ","ಅಸಾಂಕ್ರಾಮಿಕ","ಸಾಮೂಹಿಕ ರೋಗನಿರೋಧಕ","ಲಸಿಕೆ","ರೋಗ ತಡೆ"],
    hl:["ಆರೋಗ್ಯ ಮತ್ತು ರೋಗ","ರೋಗ ತಡೆ","ಅಸಾಂಕ್ರಾಮಿಕ","ಲಸಿಕೆ ಅಭಿಯಾನ","ಮಧುಮೇಹ","ದಡಾರ"],
    ex:{flu:["ಜ್ವರ","ತರಗತಿ","ಕೆಮ್ಮು"],water:["ಅಸುರಕ್ಷಿತ ನೀರು","ಅತಿಸಾರ","ಕಾಲರಾ"],dengue:["ಡೆಂಗಿ","ಸೊಳ್ಳೆ","ಮಲೇರಿಯಾ"],measles:["ದಡಾರ","ಲಸಿಕೆ ಅಭಿಯಾನ"],diabetes:["ಮಧುಮೇಹ","ಸಕ್ಕರೆ ಕಾಯಿಲೆ"]},
    others:["ಜನ"],genw:["ಪೀಳಿಗೆ"],param:{R:["ಹರಡು"],vac:["ಲಸಿಕೆ"],gen:["ಪೀಳಿಗೆಗಳು"]}}
}
});
})(window.TB);
