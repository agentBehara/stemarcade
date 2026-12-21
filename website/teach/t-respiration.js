// Aerobic & Anaerobic Respiration — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='respiration', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// school-textbook values: with oxygen 38 ATP per glucose, without oxygen 2 ATP. Masses: glucose 180, O₂ 32, CO₂ 44, water 18, lactic acid 90, ethanol 46 g per mole; 1 mole of gas ≈ 24 L
const hexa=(c,x,y,s,col)=>{ c.fillStyle=col; c.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3; i?c.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s):c.moveTo(x+s,y); } c.closePath(); c.fill(); };
TB.topic({
id:ID, subj:'bio', ord:9, short:'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
hint:['mass'],
formula:'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP',
params:{ g:{l:'p.g',u:'g',min:1,max:200,step:1}, f:{l:'p.f',u:'%',min:0,max:100,step:5}, m:{l:'p.m',u:'',min:1,max:600,step:1} },
examples:[
  {id:'runner',set:{g:20,f:40,m:2},an:'lac'},
  {id:'yeast',set:{g:10,f:10,m:60},an:'eth'},
  {id:'curd',set:{g:45,f:0,m:480},an:'lac'},
  {id:'diver',set:{g:50,f:100,m:60},an:'lac'}
],
calc(p){ const n=p.g/180, na=n*p.f/100, nn=n-na, per=38*p.f/100+2*(1-p.f/100);
  return {n,na,nn,per,atp:n*per,o2L:6*na*24,o2g:6*na*32,co2a:6*na*44,h2o:6*na*18,lac:nn*180,eth:nn*92,co2e:nn*88,gpm:p.g/p.m}; },
vals(p,r,ex){ const e=ex.an==='eth', co2=r.co2a+(e?r.co2e:0);
  return [[tx('p.g'),fmt(p.g)+' g'],[tx('v.rate'),fmt(r.gpm,2)+' '+tx('u.gpm')],[tx('v.per'),fmt(r.per,1)],[tx('v.atp'),fmt(r.atp,2)+' '+tx('u.mol')],[tx('c.o2'),fmt(r.o2L,1)+' L'],[tx('c.co2'),fmt(co2,1)+' g'],
    [tx(e?'c.eth':'c.lac'),fmt(e?r.eth:r.lac,1)+' g']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const e=ex.an==='eth', out=[], f=p.f/100, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={g:fmt(p.g),fp:fmt(p.f),mins:S(p.m===1?'min1':'minN',{m:fmt(p.m)}),f:fmt(f,2),nf:fmt(1-f,2),a:fmt(38*f),b:fmt(2*(1-f)),per:fmt(r.per,1),o2:fmt(r.o2L,1),eth:fmt(r.eth,1),co2:fmt(r.co2e,1),lac:fmt(r.lac,1)};
  out.push(S(['runner','yeast','curd','diver'].includes(ex.id)?'i.'+ex.id:'i.any',v));
  out.push(S('idea'));
  out.push(S('atp',v));
  if(p.f>=100) out.push(S('all',v));
  else if(e) out.push(S('eth',v));
  else out.push(S('lac',v)+' '+S(ex.id==='curd'?'curd':'cramp'));
  out.push(S(p.f>=100?'tryDown':'tryUp'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ const e=ex.an==='eth';
  return [tx('t1',{f:fmt(p.f),g:fmt(p.g),a:fmt(r.per,1)}),e?tx('t2e',{x:fmt(r.eth,1),y:fmt(r.co2e,1)}):tx('t2l',{x:fmt(r.lac,1)}),tx('t3.'+ex.id),tx('t4',{o:fmt(r.o2L,1),c:fmt(r.co2a,1),m:fmt(p.m)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, e=ex.an==='eth', fa=p.f/100, fin=t>=999;
  // ---- left: where respiration is happening
  c.fillStyle=THEME.panel; rr(c,10,10,320,520,16); c.fill();
  c.save(); rr(c,10,10,320,520,16); c.clip();
  if(id==='runner'){ c.fillStyle='#b5523b'; c.fillRect(10,330,320,200); c.strokeStyle='#fff'; c.lineWidth=2; for(let y=360;y<530;y+=40){ c.beginPath(); c.moveTo(10,y); c.lineTo(330,y); c.stroke(); }
    const x=40+((t*90)%260); c.save(); c.translate(x,400); c.rotate(0.12); person(c,0,0,1.6,'#4fc3f7','push'); c.restore();
    c.globalAlpha=0.25+0.6*(1-fa); c.fillStyle='#ff5252'; c.beginPath(); c.ellipse(x+4,375,10,22,0.2,0,7); c.fill(); c.globalAlpha=1;
    label(c,tx('c.muscle'),170,200,THEME.ink,14); }
  else if(id==='yeast'){ c.fillStyle='#8d6e63'; c.fillRect(10,420,320,110);
    const rise=clamp((r.co2a+r.co2e)/44*24/4,0,1), hgt=50+60*rise*(fin?1:0.6+0.4*Math.abs(Math.sin(t*0.5)));
    c.fillStyle='#bdbdbd'; c.beginPath(); c.moveTo(60,330); c.lineTo(280,330); c.lineTo(250,420); c.lineTo(90,420); c.closePath(); c.fill();
    c.fillStyle='#ffe0b2'; c.beginPath(); c.ellipse(170,332,110,hgt,0,Math.PI,0); c.fill();
    c.fillStyle='rgba(255,255,255,0.8)'; for(let i=0;i<12;i++){ const bx=90+(i*37)%160, by=330-((t*20+i*17)%Math.max(10,hgt-10)); c.beginPath(); c.arc(bx,by,3+(i%3),0,7); c.fill(); }
    c.fillStyle='#c68642'; [[60,470],[160,480],[260,470]].forEach(([x,y])=>{ c.beginPath(); c.ellipse(x,y,40,20,0,0,7); c.fill(); });
    label(c,tx('c.dough'),170,200,THEME.ink,14); }
  else if(id==='curd'){ c.fillStyle='#a1887f'; c.fillRect(10,440,320,90);
    c.fillStyle='#8d4b2f'; c.beginPath(); c.ellipse(170,330,110,100,0,0,7); c.fill(); c.fillStyle='#fffde7'; c.beginPath(); c.ellipse(170,258,92,22,0,0,7); c.fill();
    c.save(); c.beginPath(); c.ellipse(170,258,90,20,0,0,7); c.clip(); for(let i=0;i<10;i++){ const bx=90+((t*14+i*29)%170), by=250+(i%3)*7; c.fillStyle='#7cb342'; rr(c,bx,by,14,4,2); c.fill(); } c.restore();
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(260,100,18,0,7); c.fill();
    label(c,tx('c.bact'),170,190,THEME.ink,14); }
  else { const g=c.createLinearGradient(0,10,0,530); g.addColorStop(0,'#0277bd'); g.addColorStop(1,'#01294a'); c.fillStyle=g; c.fillRect(10,10,320,520);
    const dx=170+Math.sin(t*0.6)*20, dy=300; c.save(); c.translate(dx,dy); c.rotate(-1.35); person(c,0,40,1.4,'#263238'); c.restore();
    c.fillStyle='#ffb300'; rr(c,dx-6,dy-70,22,64,8); c.fill(); c.fillStyle='#90caf9'; c.beginPath(); c.arc(dx-58,dy-12,9,0,7); c.fill();
    const nb=Math.round(3+r.co2a/20); c.strokeStyle='#e1f5fe'; c.lineWidth=2; for(let i=0;i<Math.min(nb,14);i++){ const f=(t*0.4+i/nb)%1; c.beginPath(); c.arc(dx-62+Math.sin(f*9+i)*8,dy-20-f*260,3+f*4,0,7); c.stroke(); }
    c.fillStyle='#ffca28'; [[60,460],[270,440]].forEach(([x,y],i)=>{ const fx=x+Math.sin(t+i)*10; c.beginPath(); c.ellipse(fx,y,16,8,0,0,7); c.fill(); c.beginPath(); c.moveTo(fx+14,y); c.lineTo(fx+26,y-7); c.lineTo(fx+26,y+7); c.fill(); });
    label(c,tx('c.tank'),170,90,'#fff',14); }
  c.restore();
  label(c,tx('c.gl',{g:fmt(p.g),m:fmt(p.m)}),170,506,THEME.gold,15);
  // ---- top: the two equations
  const U=tx('u.atp'); readout(c,[tx('c.with')+': C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 '+U,tx('c.without')+': '+(e?'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ':'C₆H₁₂O₆ → 2C₃H₆O₃ + 2 ')+U],345,14);
  // ---- middle: one cell; glucose goes into the mitochondrion (with oxygen) or stays in the cytoplasm (without)
  const cx=490, cy=200; c.fillStyle='rgba(255,224,178,0.18)'; c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.ellipse(cx,cy,140,78,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(239,154,154,0.55)'; c.beginPath(); c.ellipse(cx+62,cy-6,56,30,0.25,0,7); c.fill(); c.strokeStyle='#e57373'; c.lineWidth=2; c.stroke();
  c.beginPath(); for(let i=0;i<5;i++){ const x0=cx+30+i*14; c.moveTo(x0,cy-26+i*3); c.quadraticCurveTo(x0+7,cy-6,x0,cy+14+i*2); } c.stroke();
  for(let i=0;i<10;i++){ const ph=(t*0.35+i/10)%1, aer=(i+0.5)/10<fa, x=fin?cx-120:cx-120+ph*(aer?185:105), y=aer?cy-4+Math.sin(i)*12:cy+30+Math.sin(i)*12;
    hexa(c,x,y,8,aer?'#ffca28':'#ffb74d');
    if(ph>0.85&&!fin){ c.globalAlpha=(1-ph)/0.15; c.fillStyle=THEME.gold; for(let k=0;k<(aer?3:1);k++){ c.beginPath(); c.arc(x+12+k*12,y-14,5,0,7); c.fill(); } c.globalAlpha=1; } }
  label(c,tx('c.mito'),cx+62,cy-52,'#ef9a9a',13); label(c,tx('c.cyto'),cx-70,cy+90,THEME.muted,13);
  // ---- right: ATP per glucose
  const bx=660, bw=280; c.font='800 14px '+CF; c.textAlign='left'; c.fillStyle=THEME.gold; c.fillText(tx('v.per'),bx,100,bw); c.font='800 13px '+CF;
  [['c.with',38,THEME.good],['c.without',2,THEME.fric],['c.now',r.per,THEME.gold]].forEach(([k,v,col],i)=>{ const y=126+i*40;
    c.fillStyle=THEME.ink; c.fillText(tx(k),bx,y,bw); c.fillStyle=THEME.grid; c.fillRect(bx,y+6,bw,16); c.fillStyle=col; c.fillRect(bx,y+6,Math.max(2,bw*v/38*(fin?1:clamp(t/1.2,0.3,1))),16);
    c.fillStyle=THEME.ink; c.textAlign='right'; c.fillText(fmt(v,1),bx+bw,y,90); c.textAlign='left'; });
  // ---- bottom: what goes in and comes out (bars show the share of the most possible from this glucose)
  const rows=[['c.o2',r.o2L,'L',fa,'#4fc3f7'],['c.co2',r.co2a+(e?r.co2e:0),'g',(r.co2a+(e?r.co2e:0))/(r.n*264||1),'#b0bec5'],['c.h2o',r.h2o,'g',fa,'#81d4fa'],[e?'c.eth':'c.lac',e?r.eth:r.lac,'g',1-fa,e?'#ce93d8':'#ff8a65']];
  rows.forEach(([k,v,u,sh,col],i)=>{ const y=318+i*44, x0=345; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx(k),x0,y+12,200);
    c.fillStyle=THEME.grid; c.fillRect(x0+210,y,300,20); c.fillStyle=col; c.fillRect(x0+210,y,300*clamp(sh,0,1),20);
    c.fillStyle=THEME.ink; c.fillText(fmt(v,1)+' '+u,x0+520,y+15,80); });
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat([{q:tx('g1q'),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a')}]); },
_probG1(p,r,ex){
  const e=ex.an==='eth', gA=p.g*(1-p.f/100), x=e?r.eth:r.lac;
  const cur={from:true,q:tx('q1',{g:fmt(p.g),f:fmt(p.f),prod:tx(e?'c.eth':'c.lac')}),steps:[tx('s1a',{f:fmt(p.f),nf:fmt(100-p.f),a:fmt(r.per,1)}),tx(e?'s1e':'s1l',{gA:fmt(gA,1),x:fmt(x,1)})],ans:tx('a1',{a:fmt(r.per,1),x:fmt(x,1),prod:tx(e?'c.eth':'c.lac')})};
  const N=pick([5,10,20,50]);
  const q2={q:tx('q2',{n:N}),steps:[tx('s2a',{n:N,a:N*38}),tx('s2b',{n:N,b:N*2})],ans:tx('a2',{a:N*38,b:N*2})};
  const m3=pick([45,90,180,360]);
  const q3={q:tx('q3',{m:m3}),steps:[tx('s3a'),`${m3} × 264 ÷ 180 = ${fmt(m3*264/180)} g`],ans:fmt(m3*264/180)+' g'};
  const m4=pick([9,18,36,90]);
  const q4={q:tx('q4',{m:m4}),steps:[tx('s4a'),`${m4} × 88 ÷ 180 = ${fmt(m4*88/180)} g`],ans:tx('a4',{x:fmt(m4*88/180),v:fmt(m4/180*2*24)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW, aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase().slice(0,14); let pct=false;
  nums.forEach(n=>{ if(n.kind==='mass'){ setP('g',n.v*n.f*1000); n.kind='used'; return; } if(n.kind) return; const a=aft(n);
    if(a[0]==='%'||x.has(a,K.pct)){ setP('f',n.v); pct=true; n.kind='used'; }
    else if(x.has(a,K.gram)){ setP('g',n.v); n.kind='used'; }
    else if(/^(min|mins|minutes?)\b/.test(a)||x.has(a,K.minute)){ setP('m',n.v); n.kind='used'; }
    else if(/^(h|hrs?|hours?)\b/.test(a)||x.has(a,K.hour)){ setP('m',n.v*60,tx('p.m')+' = '+fmt(n.v*60)); n.kind='used'; } });
  if(!pct&&x.has(q,K.noox)) setP('f',0); },
tests:[
  ["en","runner's muscles in a 400 m race burn 20 g of glucose in 2 minutes, 40% aerobic respiration","runner",{"g":20,"f":40,"m":2}],
  ["en","yeast fermentation makes bread dough rise: 10 g of sugar, 10% aerobic, 60 minutes","yeast",{"g":10,"f":10,"m":60}],
  ["en","curd setting overnight: lactobacillus turns 45 g of milk sugar into lactic acid in 8 hours, no oxygen","curd",{"g":45,"f":0,"m":480}],
  ["en","scuba diver breathing from the tank: aerobic respiration of 50 g glucose in 60 minutes","diver",{"g":50,"f":100,"m":60}],
  ["es","un corredor: sus músculos queman 20 g de glucosa en 2 minutos, 40 % respiración aerobia","runner",{"g":20,"f":40,"m":2}],
  ["hi","दही जमाना: लैक्टोबैसिलस 45 ग्राम दूध की शर्करा को 480 मिनट में लैक्टिक अम्ल बनाते हैं","curd",{"g":45,"f":0,"m":480}],
  ["te","ఈస్ట్ కిణ్వ ప్రక్రియతో రొట్టె పిండి పొంగుతుంది: 10 గ్రాముల చక్కెర, 10 % వాయుసహిత, 60 నిమిషాలు","yeast",{"g":10,"f":10,"m":60}],
  ["ta","ஆழ்கடல் நீச்சல் வீரர் சுவாசம்: 60 நிமிடத்தில் 50 கிராம் குளுக்கோஸ், காற்றுள்ள சுவாசம்","diver",{"g":50,"f":100,"m":60}],
  ["kn","ಓಟಗಾರನ ಸ್ನಾಯುಗಳು 2 ನಿಮಿಷದಲ್ಲಿ 20 ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ ಬಳಸುತ್ತವೆ, 40 % ವಾಯುವಿಕ ಉಸಿರಾಟ","runner",{"g":20,"f":40,"m":2}]
],
i18n:{
 en:{
  "sw.min1":"{m} minute","sw.minN":"{m} minutes","sw.i.runner":"A runner's leg muscles use {g} g of glucose (a sugar from food) in {mins}. {fp} % of it gets oxygen.","sw.i.yeast":"Yeast in bread dough uses {g} g of glucose (a sugar from food) in {mins}. {fp} % of it gets oxygen.","sw.i.curd":"Bacteria in warm milk (making curd) use {g} g of glucose (a sugar from food) in {mins}. {fp} % of it gets oxygen.","sw.i.diver":"A diver's body uses {g} g of glucose (a sugar from food) in {mins}. {fp} % of it gets oxygen.","sw.i.any":"Living cells uses {g} g of glucose (a sugar from food) in {mins}. {fp} % of it gets oxygen.","sw.idea":"<b>Respiration</b> is how cells get energy from food. <b>With oxygen</b>, sugar is broken down all the way and gives lots of energy; <b>without oxygen</b> it is only partly broken and gives much less. Cells keep energy in tiny packets called ATP.","sw.atp":"One sugar molecule (the tiniest bit of sugar) gives 38 ATP with oxygen but only 2 without. Average here: {f} × 38 + {nf} × 2 = {a} + {b} = <b>{per} ATP</b> per sugar.","sw.all":"All of it is broken down to carbon dioxide and water, using {o2} L of oxygen. Nothing is left over.","sw.eth":"The part without oxygen becomes {eth} g of alcohol and {co2} g of carbon dioxide gas: those gas <b>bubbles</b> make the dough rise.","sw.lac":"The part without oxygen becomes {lac} g of <b>lactic acid</b>.","sw.curd":"This acid turns milk sour and thick: curd.","sw.cramp":"In muscles it builds up and causes aches and cramps.","sw.tryDown":"Try it: lower the \"share broken down with oxygen\" slider and watch the ATP drop and a waste product appear.","sw.tryUp":"Try it: raise the \"share broken down with oxygen\" slider and watch the ATP number grow.",
  "g1t1":"Plants respire all the time too: roots take oxygen from air spaces in the soil. In waterlogged soil those spaces fill with water, the roots run short of oxygen and switch to anaerobic respiration, so over-watered plants wilt and their roots rot.","g1q":"Why do potted plants often die when they are watered far too much?","g1s1":"Roots need oxygen from air spaces between soil particles","g1s2":"Too much water fills those spaces, so roots cannot respire aerobically","g1a":"the roots run out of oxygen; water only when the soil is dry on top",
  "name":"Aerobic & Anaerobic Respiration",
  "fsub":"with oxygen: 38 ATP per glucose; without oxygen only 2 ATP (lactic acid in muscles, alcohol + CO₂ in yeast)",
  "idea":"Cells release the energy in glucose by respiration. With oxygen (aerobic, in the mitochondria) glucose is broken all the way to carbon dioxide and water. Without oxygen (anaerobic) it is only partly broken down, so far less energy is released.",
  "p.g":"glucose used","p.f":"share broken down with oxygen","p.m":"time (minutes)",
  "ex.runner":"🏃 Runner's muscles","ex.yeast":"🍞 Yeast makes bread rise","ex.curd":"🥣 Setting curd (yogurt)","ex.diver":"🤿 Diver breathing from a tank",
  "u.gpm":"g per minute","u.mol":"moles","u.atp":"ATP",
  "v.rate":"glucose used each minute","v.per":"ATP per glucose (average)","v.atp":"ATP made",
  "c.o2":"oxygen used","c.co2":"carbon dioxide out","c.h2o":"water made","c.lac":"lactic acid","c.eth":"alcohol (ethanol)",
  "c.with":"with oxygen","c.without":"without oxygen","c.now":"on the board","c.mito":"mitochondrion","c.cyto":"cytoplasm",
  "c.muscle":"leg muscles","c.dough":"CO₂ bubbles lift the dough","c.bact":"bacteria in warm milk","c.tank":"air from the tank","c.gl":"{g} g glucose in {m} minutes",
  "t1":"{f} % of the {g} g of glucose is broken down with oxygen: on average {a} ATP per glucose molecule.",
  "t2l":"Without oxygen the rest becomes lactic acid ({x} g) and gives only 2 ATP per glucose.",
  "t2e":"Without oxygen yeast turns the rest into alcohol ({x} g) and carbon dioxide ({y} g), with only 2 ATP per glucose.",
  "t3.runner":"In a sprint the blood cannot bring oxygen fast enough, so the muscles also respire without oxygen; lactic acid builds up and causes cramps.",
  "t3.yeast":"Ask: why does dough rise in a warm place? Yeast respires, and the CO₂ gas makes bubbles in the dough.",
  "t3.curd":"Bacteria in curd respire without oxygen; the lactic acid they make turns milk sour and thick.",
  "t3.diver":"A diver carries air because every cell needs oxygen for aerobic respiration; the bubbles breathed out are mostly CO₂-rich air.",
  "t4":"With oxygen: glucose + oxygen → carbon dioxide + water. Here: {o} L of oxygen used and {c} g of CO₂ made in {m} minutes.",
  "q1":"On the board: {g} g of glucose, {f} % broken down with oxygen. On average how many ATP are made per glucose molecule, and how much {prod} is made?",
  "s1a":"ATP per glucose = {f} % × 38 + {nf} % × 2 = {a}",
  "s1l":"Without oxygen {gA} g of glucose → lactic acid of the same mass: {x} g",
  "s1e":"Without oxygen {gA} g of glucose × 92 ÷ 180 = {x} g of alcohol",
  "a1":"{a} ATP per glucose; {x} g of {prod}",
  "q2":"How many ATP do {n} glucose molecules give with oxygen, and how many without oxygen?",
  "s2a":"With oxygen: {n} × 38 = {a} ATP","s2b":"Without oxygen: {n} × 2 = {b} ATP",
  "a2":"{a} ATP with oxygen, {b} ATP without (19 times more with oxygen)",
  "q3":"How many grams of carbon dioxide are made when {m} g of glucose is broken down fully with oxygen?",
  "s3a":"180 g of glucose → 6 × 44 = 264 g of CO₂",
  "q4":"Yeast ferments {m} g of glucose without oxygen. How much carbon dioxide does it make?",
  "s4a":"180 g of glucose → 2 × 44 = 88 g of CO₂",
  "a4":"{x} g of CO₂ (about {v} L of gas)"
 },
 es:{
  "sw.min1":"{m} minuto","sw.minN":"{m} minutos","sw.i.runner":"Los músculos de las piernas de un corredor usan {g} g de glucosa (un azúcar de los alimentos) en {mins}. El {fp} % recibe oxígeno.","sw.i.yeast":"La levadura de la masa de pan usa {g} g de glucosa (un azúcar de los alimentos) en {mins}. El {fp} % recibe oxígeno.","sw.i.curd":"Las bacterias de la leche tibia (que hacen yogur) usan {g} g de glucosa (un azúcar de los alimentos) en {mins}. El {fp} % recibe oxígeno.","sw.i.diver":"El cuerpo de un buzo usa {g} g de glucosa (un azúcar de los alimentos) en {mins}. El {fp} % recibe oxígeno.","sw.i.any":"Las células vivas usan {g} g de glucosa (un azúcar de los alimentos) en {mins}. El {fp} % recibe oxígeno.","sw.idea":"La <b>respiración</b> es la forma en que las células sacan energía de los alimentos. <b>Con oxígeno</b>, el azúcar se descompone del todo y da mucha energía; <b>sin oxígeno</b> solo se descompone en parte y da mucha menos. Las células guardan la energía en paquetitos llamados ATP.","sw.atp":"Una molécula de azúcar (el trocito más pequeño de azúcar) da 38 ATP con oxígeno, pero solo 2 sin él. Promedio aquí: {f} × 38 + {nf} × 2 = {a} + {b} = <b>{per} ATP</b> por azúcar.","sw.all":"Todo se descompone en dióxido de carbono y agua, usando {o2} L de oxígeno. No sobra nada.","sw.eth":"La parte sin oxígeno se convierte en {eth} g de alcohol y {co2} g de dióxido de carbono: esas <b>burbujas</b> de gas hacen subir la masa.","sw.lac":"La parte sin oxígeno se convierte en {lac} g de <b>ácido láctico</b>.","sw.curd":"Este ácido vuelve la leche agria y espesa: el yogur.","sw.cramp":"En los músculos se acumula y causa dolor y calambres.","sw.tryDown":"Pruébalo: baja el control \"parte descompuesta con oxígeno\" y mira cómo baja el ATP y aparece un producto de desecho.","sw.tryUp":"Pruébalo: sube el control \"parte descompuesta con oxígeno\" y mira cómo crece el número de ATP.",
  "g1t1":"Las plantas también respiran siempre: las raíces toman oxígeno de los huecos de aire del suelo. En suelo encharcado esos huecos se llenan de agua, a las raíces les falta oxígeno y pasan a respiración anaerobia; por eso las plantas regadas en exceso se marchitan y se pudren sus raíces.","g1q":"¿Por qué las plantas en maceta suelen morir cuando se riegan demasiado?","g1s1":"Las raíces necesitan oxígeno de los huecos de aire entre las partículas del suelo","g1s2":"Demasiada agua llena esos huecos y las raíces no pueden respirar de forma aerobia","g1a":"las raíces se quedan sin oxígeno; riega solo cuando la superficie esté seca",
  "name":"Respiración aerobia y anaerobia",
  "fsub":"con oxígeno: 38 ATP por glucosa; sin oxígeno solo 2 ATP (ácido láctico en los músculos, alcohol + CO₂ en la levadura)",
  "idea":"Las células liberan la energía de la glucosa mediante la respiración. Con oxígeno (aerobia, en las mitocondrias) la glucosa se descompone por completo en dióxido de carbono y agua. Sin oxígeno (anaerobia) solo se descompone en parte y se libera mucha menos energía.",
  "p.g":"glucosa usada","p.f":"parte descompuesta con oxígeno","p.m":"tiempo (minutos)",
  "ex.runner":"🏃 Músculos de un corredor","ex.yeast":"🍞 La levadura hace subir el pan","ex.curd":"🥣 Preparar yogur (cuajada)","ex.diver":"🤿 Buzo respirando de un tanque",
  "u.gpm":"g por minuto","u.mol":"mol","u.atp":"ATP",
  "v.rate":"glucosa usada por minuto","v.per":"ATP por glucosa (promedio)","v.atp":"ATP producido",
  "c.o2":"oxígeno usado","c.co2":"dióxido de carbono","c.h2o":"agua producida","c.lac":"ácido láctico","c.eth":"alcohol (etanol)",
  "c.with":"con oxígeno","c.without":"sin oxígeno","c.now":"en la pizarra","c.mito":"mitocondria","c.cyto":"citoplasma",
  "c.muscle":"músculos de la pierna","c.dough":"burbujas de CO₂ inflan la masa","c.bact":"bacterias en leche tibia","c.tank":"aire del tanque","c.gl":"{g} g de glucosa en {m} minutos",
  "t1":"El {f} % de los {g} g de glucosa se descompone con oxígeno: en promedio {a} ATP por molécula de glucosa.",
  "t2l":"Sin oxígeno, el resto se convierte en ácido láctico ({x} g) y da solo 2 ATP por glucosa.",
  "t2e":"Sin oxígeno, la levadura convierte el resto en alcohol ({x} g) y dióxido de carbono ({y} g), con solo 2 ATP por glucosa.",
  "t3.runner":"En un esprint la sangre no lleva oxígeno lo bastante rápido, así que los músculos también respiran sin oxígeno; se acumula ácido láctico y aparecen calambres.",
  "t3.yeast":"Pregunta: ¿por qué sube la masa en un lugar tibio? La levadura respira y el CO₂ forma burbujas en la masa.",
  "t3.curd":"Las bacterias del yogur respiran sin oxígeno; el ácido láctico que producen vuelve la leche ácida y espesa.",
  "t3.diver":"Un buzo lleva aire porque cada célula necesita oxígeno para la respiración aerobia; las burbujas que exhala son aire rico en CO₂.",
  "t4":"Con oxígeno: glucosa + oxígeno → dióxido de carbono + agua. Aquí: {o} L de oxígeno usados y {c} g de CO₂ producidos en {m} minutos.",
  "q1":"En la pizarra: {g} g de glucosa, el {f} % se descompone con oxígeno. ¿Cuántos ATP se producen en promedio por molécula de glucosa y cuánto {prod} se forma?",
  "s1a":"ATP por glucosa = {f} % × 38 + {nf} % × 2 = {a}",
  "s1l":"Sin oxígeno, {gA} g de glucosa → ácido láctico de la misma masa: {x} g",
  "s1e":"Sin oxígeno, {gA} g de glucosa × 92 ÷ 180 = {x} g de alcohol",
  "a1":"{a} ATP por glucosa; {x} g de {prod}",
  "q2":"¿Cuántos ATP dan {n} moléculas de glucosa con oxígeno, y cuántos sin oxígeno?",
  "s2a":"Con oxígeno: {n} × 38 = {a} ATP","s2b":"Sin oxígeno: {n} × 2 = {b} ATP",
  "a2":"{a} ATP con oxígeno, {b} ATP sin oxígeno (19 veces más con oxígeno)",
  "q3":"¿Cuántos gramos de dióxido de carbono se forman cuando {m} g de glucosa se descomponen por completo con oxígeno?",
  "s3a":"180 g de glucosa → 6 × 44 = 264 g de CO₂",
  "q4":"La levadura fermenta {m} g de glucosa sin oxígeno. ¿Cuánto dióxido de carbono produce?",
  "s4a":"180 g de glucosa → 2 × 44 = 88 g de CO₂",
  "a4":"{x} g de CO₂ (unos {v} L de gas)"
 },
 hi:{
  "sw.min1":"{m} मिनट","sw.minN":"{m} मिनट","sw.i.runner":"एक धावक के पैरों की पेशियाँ {mins} में {g} g ग्लूकोज़ (भोजन से मिलने वाली एक शर्करा) का उपयोग करती हैं। उसके {fp} % को ऑक्सीजन मिलती है।","sw.i.yeast":"ब्रेड के आटे में यीस्ट {mins} में {g} g ग्लूकोज़ (भोजन से मिलने वाली एक शर्करा) का उपयोग करता है। उसके {fp} % को ऑक्सीजन मिलती है।","sw.i.curd":"गुनगुने दूध में जीवाणु (दही जमाते हुए) {mins} में {g} g ग्लूकोज़ (भोजन से मिलने वाली एक शर्करा) का उपयोग करते हैं। उसके {fp} % को ऑक्सीजन मिलती है।","sw.i.diver":"एक गोताखोर का शरीर {mins} में {g} g ग्लूकोज़ (भोजन से मिलने वाली एक शर्करा) का उपयोग करता है। उसके {fp} % को ऑक्सीजन मिलती है।","sw.i.any":"जीवित कोशिकाएँ {mins} में {g} g ग्लूकोज़ (भोजन से मिलने वाली एक शर्करा) का उपयोग करती हैं। उसके {fp} % को ऑक्सीजन मिलती है।","sw.idea":"<b>श्वसन</b> वह तरीका है जिससे कोशिकाएँ भोजन से ऊर्जा पाती हैं। <b>ऑक्सीजन के साथ</b> शर्करा पूरी तरह टूटती है और बहुत ऊर्जा देती है; <b>ऑक्सीजन के बिना</b> वह थोड़ी ही टूटती है और बहुत कम ऊर्जा देती है। कोशिकाएँ ऊर्जा को एटीपी नाम के छोटे-छोटे पैकेटों में रखती हैं।","sw.atp":"शर्करा का एक अणु (शर्करा का सबसे छोटा कण) ऑक्सीजन के साथ 38 एटीपी देता है, पर उसके बिना केवल 2। यहाँ औसत: {f} × 38 + {nf} × 2 = {a} + {b} = प्रति शर्करा अणु <b>{per} एटीपी</b>।","sw.all":"सारी शर्करा कार्बन डाइऑक्साइड और पानी में टूट जाती है, और {o2} L ऑक्सीजन लगती है। कुछ भी नहीं बचता।","sw.eth":"ऑक्सीजन के बिना वाला भाग {eth} g एल्कोहॉल और {co2} g कार्बन डाइऑक्साइड गैस बन जाता है: गैस के यही <b>बुलबुले</b> आटे को फुलाते हैं।","sw.lac":"ऑक्सीजन के बिना वाला भाग {lac} g <b>लैक्टिक अम्ल</b> बन जाता है।","sw.curd":"यह अम्ल दूध को खट्टा और गाढ़ा कर देता है: दही।","sw.cramp":"पेशियों में यह जमा होकर दर्द और ऐंठन पैदा करता है।","sw.tryDown":"करके देखिए: \"ऑक्सीजन से टूटा भाग\" स्लाइडर घटाइए और एटीपी को घटते और एक अपशिष्ट पदार्थ को बनते देखिए।","sw.tryUp":"करके देखिए: \"ऑक्सीजन से टूटा भाग\" स्लाइडर बढ़ाइए और एटीपी की संख्या बढ़ते देखिए।",
  "g1t1":"पौधे भी हर समय श्वसन करते हैं: जड़ें मिट्टी के वायु-स्थानों से ऑक्सीजन लेती हैं। जलभराव वाली मिट्टी में ये स्थान पानी से भर जाते हैं, जड़ों को ऑक्सीजन कम मिलती है और वे अवायवीय श्वसन करने लगती हैं, इसलिए अधिक पानी वाले पौधे मुरझाते हैं और जड़ें सड़ जाती हैं।","g1q":"बहुत अधिक पानी देने पर गमले के पौधे अक्सर क्यों मर जाते हैं?","g1s1":"जड़ों को मिट्टी के कणों के बीच के वायु-स्थानों से ऑक्सीजन चाहिए","g1s2":"अधिक पानी इन स्थानों को भर देता है, इसलिए जड़ें वायवीय श्वसन नहीं कर पातीं","g1a":"जड़ों को ऑक्सीजन नहीं मिलती; ऊपर की मिट्टी सूखने पर ही पानी दो",
  "name":"वायवीय और अवायवीय श्वसन",
  "fsub":"ऑक्सीजन के साथ: एक ग्लूकोज़ से 38 एटीपी; ऑक्सीजन के बिना केवल 2 एटीपी (पेशियों में लैक्टिक अम्ल, यीस्ट में एल्कोहॉल + CO₂)",
  "idea":"कोशिकाएँ श्वसन द्वारा ग्लूकोज़ की ऊर्जा मुक्त करती हैं। ऑक्सीजन के साथ (वायवीय, माइटोकॉन्ड्रिया में) ग्लूकोज़ पूरा टूटकर कार्बन डाइऑक्साइड और पानी बनता है। ऑक्सीजन के बिना (अवायवीय) वह आंशिक रूप से टूटता है, इसलिए बहुत कम ऊर्जा मिलती है।",
  "p.g":"उपयोग हुआ ग्लूकोज़","p.f":"ऑक्सीजन से टूटा भाग","p.m":"समय (मिनट)",
  "ex.runner":"🏃 धावक की पेशियाँ","ex.yeast":"🍞 यीस्ट से ब्रेड फूलना","ex.curd":"🥣 दही जमाना","ex.diver":"🤿 टैंक से साँस लेता गोताखोर",
  "u.gpm":"ग्राम प्रति मिनट","u.mol":"मोल","u.atp":"एटीपी",
  "v.rate":"हर मिनट उपयोग हुआ ग्लूकोज़","v.per":"प्रति ग्लूकोज़ एटीपी (औसत)","v.atp":"बने एटीपी",
  "c.o2":"उपयोग हुई ऑक्सीजन","c.co2":"निकली कार्बन डाइऑक्साइड","c.h2o":"बना पानी","c.lac":"लैक्टिक अम्ल","c.eth":"एल्कोहॉल (एथेनॉल)",
  "c.with":"ऑक्सीजन के साथ","c.without":"ऑक्सीजन के बिना","c.now":"बोर्ड पर","c.mito":"माइटोकॉन्ड्रिया","c.cyto":"कोशिकाद्रव्य",
  "c.muscle":"पैर की पेशियाँ","c.dough":"CO₂ के बुलबुले आटा फुलाते हैं","c.bact":"गुनगुने दूध में जीवाणु","c.tank":"टैंक की हवा","c.gl":"{m} मिनट में {g} ग्राम ग्लूकोज़",
  "t1":"{g} ग्राम ग्लूकोज़ का {f} % ऑक्सीजन के साथ टूटता है: औसतन प्रति ग्लूकोज़ अणु {a} एटीपी।",
  "t2l":"ऑक्सीजन के बिना बाकी भाग लैक्टिक अम्ल ({x} ग्राम) बनता है और प्रति ग्लूकोज़ केवल 2 एटीपी देता है।",
  "t2e":"ऑक्सीजन के बिना यीस्ट बाकी भाग को एल्कोहॉल ({x} ग्राम) और कार्बन डाइऑक्साइड ({y} ग्राम) में बदलता है, प्रति ग्लूकोज़ केवल 2 एटीपी।",
  "t3.runner":"तेज़ दौड़ में रक्त पर्याप्त तेज़ी से ऑक्सीजन नहीं पहुँचा पाता, इसलिए पेशियाँ ऑक्सीजन के बिना भी श्वसन करती हैं; लैक्टिक अम्ल जमा होकर ऐंठन करता है।",
  "t3.yeast":"पूछिए: गर्म जगह पर आटा क्यों फूलता है? यीस्ट श्वसन करता है और CO₂ गैस आटे में बुलबुले बनाती है।",
  "t3.curd":"दही के जीवाणु ऑक्सीजन के बिना श्वसन करते हैं; उनका बनाया लैक्टिक अम्ल दूध को खट्टा और गाढ़ा करता है।",
  "t3.diver":"गोताखोर हवा साथ ले जाता है क्योंकि हर कोशिका को वायवीय श्वसन के लिए ऑक्सीजन चाहिए; छोड़े गए बुलबुलों में CO₂ अधिक होती है।",
  "t4":"ऑक्सीजन के साथ: ग्लूकोज़ + ऑक्सीजन → कार्बन डाइऑक्साइड + पानी। यहाँ {m} मिनट में {o} L ऑक्सीजन लगी और {c} ग्राम CO₂ बनी।",
  "q1":"बोर्ड पर: {g} ग्राम ग्लूकोज़, उसका {f} % ऑक्सीजन के साथ टूटता है। औसतन प्रति ग्लूकोज़ अणु कितने एटीपी बनते हैं, और कितना {prod} बनता है?",
  "s1a":"प्रति ग्लूकोज़ एटीपी = {f} % × 38 + {nf} % × 2 = {a}",
  "s1l":"ऑक्सीजन के बिना {gA} ग्राम ग्लूकोज़ → उतने ही द्रव्यमान का लैक्टिक अम्ल: {x} ग्राम",
  "s1e":"ऑक्सीजन के बिना {gA} ग्राम ग्लूकोज़ × 92 ÷ 180 = {x} ग्राम एल्कोहॉल",
  "a1":"प्रति ग्लूकोज़ {a} एटीपी; {x} ग्राम {prod}",
  "q2":"{n} ग्लूकोज़ अणु ऑक्सीजन के साथ कितने एटीपी देते हैं, और ऑक्सीजन के बिना कितने?",
  "s2a":"ऑक्सीजन के साथ: {n} × 38 = {a} एटीपी","s2b":"ऑक्सीजन के बिना: {n} × 2 = {b} एटीपी",
  "a2":"ऑक्सीजन के साथ {a} एटीपी, बिना ऑक्सीजन {b} एटीपी (ऑक्सीजन के साथ 19 गुना)",
  "q3":"{m} ग्राम ग्लूकोज़ के ऑक्सीजन के साथ पूरा टूटने पर कितने ग्राम कार्बन डाइऑक्साइड बनती है?",
  "s3a":"180 ग्राम ग्लूकोज़ → 6 × 44 = 264 ग्राम CO₂",
  "q4":"यीस्ट ऑक्सीजन के बिना {m} ग्राम ग्लूकोज़ का किण्वन करता है। कितनी कार्बन डाइऑक्साइड बनती है?",
  "s4a":"180 ग्राम ग्लूकोज़ → 2 × 44 = 88 ग्राम CO₂",
  "a4":"{x} ग्राम CO₂ (लगभग {v} L गैस)"
 },
 te:{
  "sw.min1":"{m} నిమిషం","sw.minN":"{m} నిమిషాలు","sw.i.runner":"పరుగెత్తేవారి కాలి కండరాలు {mins} సమయంలో {g} g గ్లూకోజ్ (ఆహారం నుంచి వచ్చే ఒక చక్కెర) వాడతాయి. అందులో {fp} % కు ఆక్సిజన్ అందుతుంది.","sw.i.yeast":"రొట్టె పిండిలోని ఈస్ట్ {mins} సమయంలో {g} g గ్లూకోజ్ (ఆహారం నుంచి వచ్చే ఒక చక్కెర) వాడుతుంది. అందులో {fp} % కు ఆక్సిజన్ అందుతుంది.","sw.i.curd":"గోరువెచ్చని పాలలోని బ్యాక్టీరియా (పెరుగు తయారు చేస్తూ) {mins} సమయంలో {g} g గ్లూకోజ్ (ఆహారం నుంచి వచ్చే ఒక చక్కెర) వాడతాయి. అందులో {fp} % కు ఆక్సిజన్ అందుతుంది.","sw.i.diver":"డైవర్ శరీరం {mins} సమయంలో {g} g గ్లూకోజ్ (ఆహారం నుంచి వచ్చే ఒక చక్కెర) వాడుతుంది. అందులో {fp} % కు ఆక్సిజన్ అందుతుంది.","sw.i.any":"జీవకణాలు {mins} సమయంలో {g} g గ్లూకోజ్ (ఆహారం నుంచి వచ్చే ఒక చక్కెర) వాడతాయి. అందులో {fp} % కు ఆక్సిజన్ అందుతుంది.","sw.idea":"<b>శ్వాసక్రియ</b> ద్వారా కణాలు ఆహారం నుంచి శక్తిని పొందుతాయి. <b>ఆక్సిజన్‌తో</b> చక్కెర పూర్తిగా విడిపోయి చాలా శక్తిని ఇస్తుంది; <b>ఆక్సిజన్ లేకుండా</b> అది కొంతే విడిపోయి చాలా తక్కువ శక్తిని ఇస్తుంది. కణాలు శక్తిని ఏటీపీ అనే చిన్న పొట్లాలలో దాచుకుంటాయి.","sw.atp":"ఒక చక్కెర అణువు (చక్కెరలో అతి చిన్న కణం) ఆక్సిజన్‌తో 38 ఏటీపీ ఇస్తుంది, ఆక్సిజన్ లేకుండా 2 మాత్రమే. ఇక్కడ సగటు: {f} × 38 + {nf} × 2 = {a} + {b} = ఒక్కో చక్కెర అణువుకు <b>{per} ఏటీపీ</b>.","sw.all":"అదంతా కార్బన్ డై ఆక్సైడ్, నీరుగా విడిపోతుంది; దీనికి {o2} L ఆక్సిజన్ పడుతుంది. ఏమీ మిగలదు.","sw.eth":"ఆక్సిజన్ లేని భాగం {eth} g ఆల్కహాల్, {co2} g కార్బన్ డై ఆక్సైడ్ వాయువుగా మారుతుంది: ఆ వాయువు <b>బుడగలే</b> పిండిని పొంగిస్తాయి.","sw.lac":"ఆక్సిజన్ లేని భాగం {lac} g <b>లాక్టిక్ ఆమ్లం</b>గా మారుతుంది.","sw.curd":"ఈ ఆమ్లం పాలను పుల్లగా, చిక్కగా చేస్తుంది: పెరుగు.","sw.cramp":"కండరాలలో ఇది పేరుకుపోయి నొప్పి, పట్టేయడం కలిగిస్తుంది.","sw.tryDown":"ప్రయత్నించండి: \"ఆక్సిజన్‌తో విడిపోయిన భాగం\" స్లైడర్‌ను తగ్గించి, ఏటీపీ తగ్గడం, ఒక వ్యర్థ పదార్థం కనిపించడం చూడండి.","sw.tryUp":"ప్రయత్నించండి: \"ఆక్సిజన్‌తో విడిపోయిన భాగం\" స్లైడర్‌ను పెంచి, ఏటీపీ సంఖ్య పెరగడం చూడండి.",
  "g1t1":"మొక్కలూ ఎప్పుడూ శ్వాసిస్తాయి: వేర్లు నేలలోని గాలి ఖాళీల నుంచి ఆక్సిజన్ తీసుకుంటాయి. నీరు నిలిచిన నేలలో ఆ ఖాళీలు నీటితో నిండి, వేర్లకు ఆక్సిజన్ కొరత వచ్చి అవాయు శ్వాసక్రియకు మారుతాయి; అందుకే అతిగా నీరు పోసిన మొక్కలు వాడి, వేర్లు కుళ్లిపోతాయి.","g1q":"కుండీ మొక్కలకు చాలా ఎక్కువ నీరు పోస్తే అవి ఎందుకు చనిపోతాయి?","g1s1":"వేర్లకు నేల కణాల మధ్య గాలి ఖాళీల నుంచి ఆక్సిజన్ కావాలి","g1s2":"ఎక్కువ నీరు ఆ ఖాళీలను నింపుతుంది, కాబట్టి వేర్లు వాయు శ్వాసక్రియ చేయలేవు","g1a":"వేర్లకు ఆక్సిజన్ అందదు; పైమట్టి ఎండినప్పుడే నీరు పోయండి",
  "name":"వాయుసహిత, అవాయు శ్వాసక్రియ",
  "fsub":"ఆక్సిజన్‌తో: ఒక గ్లూకోజ్‌కు 38 ఏటీపీ; ఆక్సిజన్ లేకుండా 2 ఏటీపీ మాత్రమే (కండరాల్లో లాక్టిక్ ఆమ్లం, ఈస్ట్‌లో ఆల్కహాల్ + CO₂)",
  "idea":"కణాలు శ్వాసక్రియ ద్వారా గ్లూకోజ్‌లోని శక్తిని విడుదల చేస్తాయి. ఆక్సిజన్‌తో (వాయుసహిత, మైటోకాండ్రియాలో) గ్లూకోజ్ పూర్తిగా కార్బన్ డై ఆక్సైడ్, నీరుగా విడిపోతుంది. ఆక్సిజన్ లేకుండా (అవాయు) అది పాక్షికంగానే విడిపోతుంది, కాబట్టి చాలా తక్కువ శక్తి విడుదలవుతుంది.",
  "p.g":"వాడిన గ్లూకోజ్","p.f":"ఆక్సిజన్‌తో విడిపోయిన భాగం","p.m":"సమయం (నిమిషాలు)",
  "ex.runner":"🏃 పరుగెత్తేవారి కండరాలు","ex.yeast":"🍞 ఈస్ట్‌తో రొట్టె పొంగడం","ex.curd":"🥣 పెరుగు తోడు వేయడం","ex.diver":"🤿 ట్యాంకు నుండి శ్వాసించే డైవర్",
  "u.gpm":"నిమిషానికి గ్రాములు","u.mol":"మోల్‌లు","u.atp":"ఏటీపీ",
  "v.rate":"నిమిషానికి వాడిన గ్లూకోజ్","v.per":"ఒక గ్లూకోజ్‌కు ఏటీపీ (సగటు)","v.atp":"తయారైన ఏటీపీ",
  "c.o2":"వాడిన ఆక్సిజన్","c.co2":"విడుదలైన కార్బన్ డై ఆక్సైడ్","c.h2o":"తయారైన నీరు","c.lac":"లాక్టిక్ ఆమ్లం","c.eth":"ఆల్కహాల్ (ఇథనాల్)",
  "c.with":"ఆక్సిజన్‌తో","c.without":"ఆక్సిజన్ లేకుండా","c.now":"బోర్డుపై","c.mito":"మైటోకాండ్రియా","c.cyto":"కణద్రవ్యం",
  "c.muscle":"కాలి కండరాలు","c.dough":"CO₂ బుడగలు పిండిని పొంగిస్తాయి","c.bact":"గోరువెచ్చని పాలలో బ్యాక్టీరియా","c.tank":"ట్యాంకు గాలి","c.gl":"{m} నిమిషాల్లో {g} గ్రాముల గ్లూకోజ్",
  "t1":"{g} గ్రాముల గ్లూకోజ్‌లో {f} % ఆక్సిజన్‌తో విడిపోతుంది: సగటున ఒక గ్లూకోజ్ అణువుకు {a} ఏటీపీ.",
  "t2l":"ఆక్సిజన్ లేకుండా మిగిలినది లాక్టిక్ ఆమ్లం ({x} గ్రాములు) అవుతుంది, ఒక గ్లూకోజ్‌కు 2 ఏటీపీ మాత్రమే ఇస్తుంది.",
  "t2e":"ఆక్సిజన్ లేకుండా ఈస్ట్ మిగిలినదాన్ని ఆల్కహాల్ ({x} గ్రాములు), కార్బన్ డై ఆక్సైడ్ ({y} గ్రాములు)గా మారుస్తుంది; ఒక గ్లూకోజ్‌కు 2 ఏటీపీ మాత్రమే.",
  "t3.runner":"వేగంగా పరుగెత్తేటప్పుడు రక్తం తగినంత వేగంగా ఆక్సిజన్ తేలేదు, కాబట్టి కండరాలు ఆక్సిజన్ లేకుండా కూడా శ్వాసిస్తాయి; లాక్టిక్ ఆమ్లం పేరుకుని కండరాలు పట్టేస్తాయి.",
  "t3.yeast":"అడగండి: వెచ్చని చోట పిండి ఎందుకు పొంగుతుంది? ఈస్ట్ శ్వాసిస్తుంది, CO₂ వాయువు పిండిలో బుడగలు చేస్తుంది.",
  "t3.curd":"పెరుగులోని బ్యాక్టీరియా ఆక్సిజన్ లేకుండా శ్వాసిస్తాయి; అవి తయారుచేసే లాక్టిక్ ఆమ్లం పాలను పుల్లగా, చిక్కగా చేస్తుంది.",
  "t3.diver":"ప్రతి కణానికి వాయుసహిత శ్వాసక్రియకు ఆక్సిజన్ కావాలి కాబట్టి డైవర్ గాలిని వెంట తీసుకెళ్తాడు; వదిలే బుడగల్లో CO₂ ఎక్కువ.",
  "t4":"ఆక్సిజన్‌తో: గ్లూకోజ్ + ఆక్సిజన్ → కార్బన్ డై ఆక్సైడ్ + నీరు. ఇక్కడ {m} నిమిషాల్లో {o} L ఆక్సిజన్ వాడబడింది, {c} గ్రాముల CO₂ తయారైంది.",
  "q1":"బోర్డుపై: {g} గ్రాముల గ్లూకోజ్, అందులో {f} % ఆక్సిజన్‌తో విడిపోతుంది. సగటున ఒక గ్లూకోజ్ అణువుకు ఎన్ని ఏటీపీ తయారవుతాయి, ఎంత {prod} తయారవుతుంది?",
  "s1a":"ఒక గ్లూకోజ్‌కు ఏటీపీ = {f} % × 38 + {nf} % × 2 = {a}",
  "s1l":"ఆక్సిజన్ లేకుండా {gA} గ్రాముల గ్లూకోజ్ → అంతే ద్రవ్యరాశి గల లాక్టిక్ ఆమ్లం: {x} గ్రాములు",
  "s1e":"ఆక్సిజన్ లేకుండా {gA} గ్రాముల గ్లూకోజ్ × 92 ÷ 180 = {x} గ్రాముల ఆల్కహాల్",
  "a1":"ఒక గ్లూకోజ్‌కు {a} ఏటీపీ; {x} గ్రాముల {prod}",
  "q2":"{n} గ్లూకోజ్ అణువులు ఆక్సిజన్‌తో ఎన్ని ఏటీపీ ఇస్తాయి, ఆక్సిజన్ లేకుండా ఎన్ని?",
  "s2a":"ఆక్సిజన్‌తో: {n} × 38 = {a} ఏటీపీ","s2b":"ఆక్సిజన్ లేకుండా: {n} × 2 = {b} ఏటీపీ",
  "a2":"ఆక్సిజన్‌తో {a} ఏటీపీ, లేకుండా {b} ఏటీపీ (ఆక్సిజన్‌తో 19 రెట్లు)",
  "q3":"{m} గ్రాముల గ్లూకోజ్ ఆక్సిజన్‌తో పూర్తిగా విడిపోతే ఎన్ని గ్రాముల కార్బన్ డై ఆక్సైడ్ తయారవుతుంది?",
  "s3a":"180 గ్రాముల గ్లూకోజ్ → 6 × 44 = 264 గ్రాముల CO₂",
  "q4":"ఈస్ట్ ఆక్సిజన్ లేకుండా {m} గ్రాముల గ్లూకోజ్‌ను కిణ్వనం చేస్తుంది. ఎంత కార్బన్ డై ఆక్సైడ్ తయారవుతుంది?",
  "s4a":"180 గ్రాముల గ్లూకోజ్ → 2 × 44 = 88 గ్రాముల CO₂",
  "a4":"{x} గ్రాముల CO₂ (సుమారు {v} L వాయువు)"
 },
 ta:{
  "sw.min1":"{m} நிமிடம்","sw.minN":"{m} நிமிடங்கள்","sw.i.runner":"ஓட்டவீரரின் கால் தசைகள் {mins} நேரத்தில் {g} g குளுக்கோஸைப் (உணவிலிருந்து வரும் ஒரு சர்க்கரை) பயன்படுத்துகின்றன. அதில் {fp} % க்கு ஆக்சிஜன் கிடைக்கிறது.","sw.i.yeast":"ரொட்டி மாவில் உள்ள ஈஸ்ட் {mins} நேரத்தில் {g} g குளுக்கோஸைப் (உணவிலிருந்து வரும் ஒரு சர்க்கரை) பயன்படுத்துகிறது. அதில் {fp} % க்கு ஆக்சிஜன் கிடைக்கிறது.","sw.i.curd":"வெதுவெதுப்பான பாலில் உள்ள பாக்டீரியா (தயிர் உண்டாக்கும்போது) {mins} நேரத்தில் {g} g குளுக்கோஸைப் (உணவிலிருந்து வரும் ஒரு சர்க்கரை) பயன்படுத்துகின்றன. அதில் {fp} % க்கு ஆக்சிஜன் கிடைக்கிறது.","sw.i.diver":"நீச்சல் வீரரின் உடல் {mins} நேரத்தில் {g} g குளுக்கோஸைப் (உணவிலிருந்து வரும் ஒரு சர்க்கரை) பயன்படுத்துகிறது. அதில் {fp} % க்கு ஆக்சிஜன் கிடைக்கிறது.","sw.i.any":"உயிருள்ள செல்கள் {mins} நேரத்தில் {g} g குளுக்கோஸைப் (உணவிலிருந்து வரும் ஒரு சர்க்கரை) பயன்படுத்துகின்றன. அதில் {fp} % க்கு ஆக்சிஜன் கிடைக்கிறது.","sw.idea":"<b>சுவாசம்</b> என்பது செல்கள் உணவிலிருந்து ஆற்றல் பெறும் வழி. <b>ஆக்சிஜனுடன்</b> சர்க்கரை முழுமையாக உடைந்து நிறைய ஆற்றல் தருகிறது; <b>ஆக்சிஜன் இன்றி</b> அது ஓரளவே உடைந்து மிகக் குறைவான ஆற்றல் தருகிறது. செல்கள் ஆற்றலை ஏடிபி எனப்படும் சிறு பொதிகளில் சேமிக்கின்றன.","sw.atp":"ஒரு சர்க்கரை மூலக்கூறு (சர்க்கரையின் மிகச் சிறிய துகள்) ஆக்சிஜனுடன் 38 ஏடிபி தருகிறது, ஆக்சிஜன் இன்றி 2 மட்டுமே. இங்கே சராசரி: {f} × 38 + {nf} × 2 = {a} + {b} = ஒரு சர்க்கரை மூலக்கூறுக்கு <b>{per} ஏடிபி</b>.","sw.all":"அனைத்தும் கார்பன் டைஆக்சைடாகவும் நீராகவும் உடைகிறது; இதற்கு {o2} L ஆக்சிஜன் தேவை. எதுவும் மீதமில்லை.","sw.eth":"ஆக்சிஜன் இல்லாத பகுதி {eth} g ஆல்கஹாலாகவும் {co2} g கார்பன் டைஆக்சைடு வாயுவாகவும் மாறுகிறது: அந்த வாயுக் <b>குமிழ்கள்</b> மாவை உப்பச் செய்கின்றன.","sw.lac":"ஆக்சிஜன் இல்லாத பகுதி {lac} g <b>லாக்டிக் அமிலமாக</b> மாறுகிறது.","sw.curd":"இந்த அமிலம் பாலைப் புளிப்பாகவும் கெட்டியாகவும் ஆக்குகிறது: தயிர்.","sw.cramp":"தசைகளில் இது சேர்ந்து வலியையும் தசைப்பிடிப்பையும் உண்டாக்குகிறது.","sw.tryDown":"முயன்று பாருங்கள்: \"ஆக்சிஜனுடன் உடைந்த பங்கு\" நகர்த்தியைக் குறைத்து, ஏடிபி குறைவதையும் ஒரு கழிவுப் பொருள் தோன்றுவதையும் பாருங்கள்.","sw.tryUp":"முயன்று பாருங்கள்: \"ஆக்சிஜனுடன் உடைந்த பங்கு\" நகர்த்தியை உயர்த்தி, ஏடிபி எண்ணிக்கை வளர்வதைப் பாருங்கள்.",
  "g1t1":"தாவரங்களும் எப்போதும் சுவாசிக்கின்றன: வேர்கள் மண்ணின் காற்று இடைவெளிகளிலிருந்து ஆக்சிஜனை எடுக்கின்றன. நீர் தேங்கிய மண்ணில் அந்த இடைவெளிகள் நீரால் நிரம்பி, வேர்களுக்கு ஆக்சிஜன் குறைந்து காற்றில்லா சுவாசத்துக்கு மாறுகின்றன; எனவே அதிக நீர் ஊற்றிய செடிகள் வாடி வேர்கள் அழுகுகின்றன.","g1q":"மிக அதிக நீர் ஊற்றினால் தொட்டிச் செடிகள் ஏன் இறக்கின்றன?","g1s1":"வேர்களுக்கு மண் துகள்களுக்கு இடையிலான காற்று இடைவெளிகளிலிருந்து ஆக்சிஜன் தேவை","g1s2":"அதிக நீர் அந்த இடைவெளிகளை நிரப்புகிறது, எனவே வேர்கள் காற்றுள்ள சுவாசம் செய்ய முடியாது","g1a":"வேர்களுக்கு ஆக்சிஜன் கிடைப்பதில்லை; மேல் மண் உலர்ந்தால் மட்டும் நீர் ஊற்றுங்கள்",
  "name":"காற்றுள்ள மற்றும் காற்றில்லா சுவாசம்",
  "fsub":"ஆக்சிஜனுடன்: ஒரு குளுக்கோஸுக்கு 38 ஏடிபி; ஆக்சிஜன் இன்றி 2 ஏடிபி மட்டுமே (தசைகளில் லாக்டிக் அமிலம், ஈஸ்டில் ஆல்கஹால் + CO₂)",
  "idea":"செல்கள் சுவாசத்தின் மூலம் குளுக்கோஸில் உள்ள ஆற்றலை வெளியிடுகின்றன. ஆக்சிஜனுடன் (காற்றுள்ள, மைட்டோகாண்ட்ரியாவில்) குளுக்கோஸ் முழுமையாக கார்பன் டைஆக்சைடு, நீராக உடைகிறது. ஆக்சிஜன் இன்றி (காற்றில்லா) அது பகுதியாகவே உடைவதால் மிகக் குறைந்த ஆற்றல் கிடைக்கிறது.",
  "p.g":"பயன்பட்ட குளுக்கோஸ்","p.f":"ஆக்சிஜனுடன் உடைந்த பங்கு","p.m":"நேரம் (நிமிடங்கள்)",
  "ex.runner":"🏃 ஓட்டவீரரின் தசைகள்","ex.yeast":"🍞 ஈஸ்ட் ரொட்டியை உப்பச் செய்தல்","ex.curd":"🥣 தயிர் உறைதல்","ex.diver":"🤿 தொட்டியிலிருந்து சுவாசிக்கும் நீச்சல் வீரர்",
  "u.gpm":"நிமிடத்துக்குக் கிராம்","u.mol":"மோல்கள்","u.atp":"ஏடிபி",
  "v.rate":"நிமிடத்துக்குப் பயன்பட்ட குளுக்கோஸ்","v.per":"ஒரு குளுக்கோஸுக்கு ஏடிபி (சராசரி)","v.atp":"உருவான ஏடிபி",
  "c.o2":"பயன்பட்ட ஆக்சிஜன்","c.co2":"வெளியான கார்பன் டைஆக்சைடு","c.h2o":"உருவான நீர்","c.lac":"லாக்டிக் அமிலம்","c.eth":"ஆல்கஹால் (எத்தனால்)",
  "c.with":"ஆக்சிஜனுடன்","c.without":"ஆக்சிஜன் இன்றி","c.now":"பலகையில்","c.mito":"மைட்டோகாண்ட்ரியா","c.cyto":"சைட்டோபிளாசம்",
  "c.muscle":"கால் தசைகள்","c.dough":"CO₂ குமிழ்கள் மாவை உப்பச் செய்கின்றன","c.bact":"வெதுவெதுப்பான பாலில் பாக்டீரியா","c.tank":"தொட்டியின் காற்று","c.gl":"{m} நிமிடத்தில் {g} கிராம் குளுக்கோஸ்",
  "t1":"{g} கிராம் குளுக்கோஸில் {f} % ஆக்சிஜனுடன் உடைகிறது: சராசரியாக ஒரு குளுக்கோஸ் மூலக்கூறுக்கு {a} ஏடிபி.",
  "t2l":"ஆக்சிஜன் இன்றி மீதி லாக்டிக் அமிலமாக ({x} கிராம்) மாறி, ஒரு குளுக்கோஸுக்கு 2 ஏடிபி மட்டுமே தருகிறது.",
  "t2e":"ஆக்சிஜன் இன்றி ஈஸ்ட் மீதியை ஆல்கஹாலாகவும் ({x} கிராம்) கார்பன் டைஆக்சைடாகவும் ({y} கிராம்) மாற்றுகிறது; ஒரு குளுக்கோஸுக்கு 2 ஏடிபி மட்டுமே.",
  "t3.runner":"வேகமாக ஓடும்போது இரத்தம் போதுமான வேகத்தில் ஆக்சிஜனைக் கொண்டு வர முடியாது; எனவே தசைகள் ஆக்சிஜன் இன்றியும் சுவாசிக்கின்றன; லாக்டிக் அமிலம் சேர்ந்து தசைப்பிடிப்பு ஏற்படுகிறது.",
  "t3.yeast":"கேளுங்கள்: வெதுவெதுப்பான இடத்தில் மாவு ஏன் உப்புகிறது? ஈஸ்ட் சுவாசிக்கிறது; CO₂ வாயு மாவில் குமிழ்களை உருவாக்குகிறது.",
  "t3.curd":"தயிரில் உள்ள பாக்டீரியா ஆக்சிஜன் இன்றி சுவாசிக்கின்றன; அவை உருவாக்கும் லாக்டிக் அமிலம் பாலைப் புளிப்பாகவும் கெட்டியாகவும் ஆக்குகிறது.",
  "t3.diver":"ஒவ்வொரு செல்லுக்கும் காற்றுள்ள சுவாசத்துக்கு ஆக்சிஜன் தேவை; அதனால் நீச்சல் வீரர் காற்றைக் கொண்டு செல்கிறார்; வெளிவிடும் குமிழ்களில் CO₂ அதிகம்.",
  "t4":"ஆக்சிஜனுடன்: குளுக்கோஸ் + ஆக்சிஜன் → கார்பன் டைஆக்சைடு + நீர். இங்கே {m} நிமிடத்தில் {o} L ஆக்சிஜன் பயன்பட்டது, {c} கிராம் CO₂ உருவானது.",
  "q1":"பலகையில்: {g} கிராம் குளுக்கோஸ், அதில் {f} % ஆக்சிஜனுடன் உடைகிறது. சராசரியாக ஒரு குளுக்கோஸ் மூலக்கூறுக்கு எத்தனை ஏடிபி உருவாகும், எவ்வளவு {prod} உருவாகும்?",
  "s1a":"ஒரு குளுக்கோஸுக்கு ஏடிபி = {f} % × 38 + {nf} % × 2 = {a}",
  "s1l":"ஆக்சிஜன் இன்றி {gA} கிராம் குளுக்கோஸ் → அதே நிறையுள்ள லாக்டிக் அமிலம்: {x} கிராம்",
  "s1e":"ஆக்சிஜன் இன்றி {gA} கிராம் குளுக்கோஸ் × 92 ÷ 180 = {x} கிராம் ஆல்கஹால்",
  "a1":"ஒரு குளுக்கோஸுக்கு {a} ஏடிபி; {x} கிராம் {prod}",
  "q2":"{n} குளுக்கோஸ் மூலக்கூறுகள் ஆக்சிஜனுடன் எத்தனை ஏடிபி தரும், ஆக்சிஜன் இன்றி எத்தனை?",
  "s2a":"ஆக்சிஜனுடன்: {n} × 38 = {a} ஏடிபி","s2b":"ஆக்சிஜன் இன்றி: {n} × 2 = {b} ஏடிபி",
  "a2":"ஆக்சிஜனுடன் {a} ஏடிபி, இன்றி {b} ஏடிபி (ஆக்சிஜனுடன் 19 மடங்கு)",
  "q3":"{m} கிராம் குளுக்கோஸ் ஆக்சிஜனுடன் முழுமையாக உடைந்தால் எத்தனை கிராம் கார்பன் டைஆக்சைடு உருவாகும்?",
  "s3a":"180 கிராம் குளுக்கோஸ் → 6 × 44 = 264 கிராம் CO₂",
  "q4":"ஈஸ்ட் ஆக்சிஜன் இன்றி {m} கிராம் குளுக்கோஸை நொதிக்கச் செய்கிறது. எவ்வளவு கார்பன் டைஆக்சைடு உருவாகும்?",
  "s4a":"180 கிராம் குளுக்கோஸ் → 2 × 44 = 88 கிராம் CO₂",
  "a4":"{x} கிராம் CO₂ (சுமார் {v} L வாயு)"
 },
 kn:{
  "sw.min1":"{m} ನಿಮಿಷ","sw.minN":"{m} ನಿಮಿಷಗಳು","sw.i.runner":"ಓಟಗಾರನ ಕಾಲಿನ ಸ್ನಾಯುಗಳು {mins} ಅವಧಿಯಲ್ಲಿ {g} g ಗ್ಲೂಕೋಸ್ (ಆಹಾರದಿಂದ ಬರುವ ಒಂದು ಸಕ್ಕರೆ) ಬಳಸುತ್ತವೆ. ಅದರಲ್ಲಿ {fp} % ಭಾಗಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ.","sw.i.yeast":"ಬ್ರೆಡ್ ಹಿಟ್ಟಿನಲ್ಲಿರುವ ಯೀಸ್ಟ್ {mins} ಅವಧಿಯಲ್ಲಿ {g} g ಗ್ಲೂಕೋಸ್ (ಆಹಾರದಿಂದ ಬರುವ ಒಂದು ಸಕ್ಕರೆ) ಬಳಸುತ್ತದೆ. ಅದರಲ್ಲಿ {fp} % ಭಾಗಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ.","sw.i.curd":"ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿನಲ್ಲಿರುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ (ಮೊಸರು ಮಾಡುತ್ತ) {mins} ಅವಧಿಯಲ್ಲಿ {g} g ಗ್ಲೂಕೋಸ್ (ಆಹಾರದಿಂದ ಬರುವ ಒಂದು ಸಕ್ಕರೆ) ಬಳಸುತ್ತವೆ. ಅದರಲ್ಲಿ {fp} % ಭಾಗಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ.","sw.i.diver":"ಮುಳುಗುಗಾರನ ದೇಹ {mins} ಅವಧಿಯಲ್ಲಿ {g} g ಗ್ಲೂಕೋಸ್ (ಆಹಾರದಿಂದ ಬರುವ ಒಂದು ಸಕ್ಕರೆ) ಬಳಸುತ್ತದೆ. ಅದರಲ್ಲಿ {fp} % ಭಾಗಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ.","sw.i.any":"ಜೀವಂತ ಜೀವಕೋಶಗಳು {mins} ಅವಧಿಯಲ್ಲಿ {g} g ಗ್ಲೂಕೋಸ್ (ಆಹಾರದಿಂದ ಬರುವ ಒಂದು ಸಕ್ಕರೆ) ಬಳಸುತ್ತವೆ. ಅದರಲ್ಲಿ {fp} % ಭಾಗಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ.","sw.idea":"<b>ಉಸಿರಾಟ</b> ಎಂದರೆ ಜೀವಕೋಶಗಳು ಆಹಾರದಿಂದ ಶಕ್ತಿ ಪಡೆಯುವ ವಿಧಾನ. <b>ಆಕ್ಸಿಜನ್ ಸಹಿತ</b> ಸಕ್ಕರೆ ಪೂರ್ತಿಯಾಗಿ ಒಡೆದು ತುಂಬಾ ಶಕ್ತಿ ಕೊಡುತ್ತದೆ; <b>ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ</b> ಅದು ಸ್ವಲ್ಪ ಮಾತ್ರ ಒಡೆದು ತುಂಬಾ ಕಡಿಮೆ ಶಕ್ತಿ ಕೊಡುತ್ತದೆ. ಜೀವಕೋಶಗಳು ಶಕ್ತಿಯನ್ನು ಎಟಿಪಿ ಎಂಬ ಪುಟ್ಟ ಪೊಟ್ಟಣಗಳಲ್ಲಿ ಇಡುತ್ತವೆ.","sw.atp":"ಸಕ್ಕರೆಯ ಒಂದು ಅಣು (ಸಕ್ಕರೆಯ ಅತಿ ಚಿಕ್ಕ ಕಣ) ಆಕ್ಸಿಜನ್ ಸಹಿತ 38 ಎಟಿಪಿ ಕೊಡುತ್ತದೆ, ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ 2 ಮಾತ್ರ. ಇಲ್ಲಿ ಸರಾಸರಿ: {f} × 38 + {nf} × 2 = {a} + {b} = ಪ್ರತಿ ಸಕ್ಕರೆ ಅಣುವಿಗೆ <b>{per} ಎಟಿಪಿ</b>.","sw.all":"ಅದೆಲ್ಲವೂ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರಾಗಿ ಒಡೆಯುತ್ತದೆ; ಇದಕ್ಕೆ {o2} L ಆಕ್ಸಿಜನ್ ಬೇಕು. ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ.","sw.eth":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಭಾಗ {eth} g ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು {co2} g ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲವಾಗುತ್ತದೆ: ಆ ಅನಿಲದ <b>ಗುಳ್ಳೆಗಳೇ</b> ಹಿಟ್ಟನ್ನು ಉಬ್ಬಿಸುತ್ತವೆ.","sw.lac":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಭಾಗ {lac} g <b>ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ</b>ವಾಗುತ್ತದೆ.","sw.curd":"ಈ ಆಮ್ಲ ಹಾಲನ್ನು ಹುಳಿ ಮತ್ತು ಗಟ್ಟಿಯಾಗಿಸುತ್ತದೆ: ಮೊಸರು.","sw.cramp":"ಸ್ನಾಯುಗಳಲ್ಲಿ ಇದು ಶೇಖರವಾಗಿ ನೋವು ಮತ್ತು ಸೆಳೆತ ಉಂಟುಮಾಡುತ್ತದೆ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸಿ: \"ಆಕ್ಸಿಜನ್ ಸಹಿತ ಒಡೆದ ಪಾಲು\" ಸ್ಲೈಡರ್ ಕಡಿಮೆ ಮಾಡಿ, ಎಟಿಪಿ ಇಳಿಯುವುದನ್ನು ಮತ್ತು ಒಂದು ತ್ಯಾಜ್ಯ ವಸ್ತು ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.tryUp":"ಪ್ರಯತ್ನಿಸಿ: \"ಆಕ್ಸಿಜನ್ ಸಹಿತ ಒಡೆದ ಪಾಲು\" ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ಎಟಿಪಿ ಸಂಖ್ಯೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಸಸ್ಯಗಳೂ ಸದಾ ಉಸಿರಾಡುತ್ತವೆ: ಬೇರುಗಳು ಮಣ್ಣಿನ ಗಾಳಿ ಸ್ಥಳಗಳಿಂದ ಆಮ್ಲಜನಕ ಪಡೆಯುತ್ತವೆ. ನೀರು ನಿಂತ ಮಣ್ಣಿನಲ್ಲಿ ಆ ಸ್ಥಳಗಳು ನೀರಿನಿಂದ ತುಂಬಿ, ಬೇರುಗಳಿಗೆ ಆಮ್ಲಜನಕ ಕೊರತೆಯಾಗಿ ಅನಾಕ್ಸಿಕ ಉಸಿರಾಟಕ್ಕೆ ಬದಲಾಗುತ್ತವೆ; ಆದ್ದರಿಂದ ಅತಿ ನೀರು ಹಾಕಿದ ಸಸ್ಯಗಳು ಬಾಡಿ ಬೇರು ಕೊಳೆಯುತ್ತದೆ.","g1q":"ತುಂಬಾ ಹೆಚ್ಚು ನೀರು ಹಾಕಿದರೆ ಕುಂಡದ ಸಸ್ಯಗಳು ಏಕೆ ಸಾಯುತ್ತವೆ?","g1s1":"ಬೇರುಗಳಿಗೆ ಮಣ್ಣಿನ ಕಣಗಳ ನಡುವಿನ ಗಾಳಿ ಸ್ಥಳಗಳಿಂದ ಆಮ್ಲಜನಕ ಬೇಕು","g1s2":"ಹೆಚ್ಚು ನೀರು ಆ ಸ್ಥಳಗಳನ್ನು ತುಂಬುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೇರುಗಳು ಆಕ್ಸಿಕ ಉಸಿರಾಟ ಮಾಡಲಾರವು","g1a":"ಬೇರುಗಳಿಗೆ ಆಮ್ಲಜನಕ ಸಿಗುವುದಿಲ್ಲ; ಮೇಲಿನ ಮಣ್ಣು ಒಣಗಿದಾಗ ಮಾತ್ರ ನೀರು ಹಾಕಿ",
  "name":"ವಾಯುವಿಕ ಮತ್ತು ಅವಾಯುವಿಕ ಉಸಿರಾಟ",
  "fsub":"ಆಕ್ಸಿಜನ್ ಸಹಿತ: ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ 38 ಎಟಿಪಿ; ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ 2 ಎಟಿಪಿ ಮಾತ್ರ (ಸ್ನಾಯುಗಳಲ್ಲಿ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ, ಯೀಸ್ಟ್‌ನಲ್ಲಿ ಆಲ್ಕೋಹಾಲ್ + CO₂)",
  "idea":"ಜೀವಕೋಶಗಳು ಉಸಿರಾಟದ ಮೂಲಕ ಗ್ಲೂಕೋಸ್‌ನ ಶಕ್ತಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ. ಆಕ್ಸಿಜನ್ ಸಹಿತ (ವಾಯುವಿಕ, ಮೈಟೋಕಾಂಡ್ರಿಯಾದಲ್ಲಿ) ಗ್ಲೂಕೋಸ್ ಸಂಪೂರ್ಣವಾಗಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರಾಗಿ ಒಡೆಯುತ್ತದೆ. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ (ಅವಾಯುವಿಕ) ಅದು ಭಾಗಶಃ ಒಡೆಯುವುದರಿಂದ ತುಂಬಾ ಕಡಿಮೆ ಶಕ್ತಿ ಸಿಗುತ್ತದೆ.",
  "p.g":"ಬಳಸಿದ ಗ್ಲೂಕೋಸ್","p.f":"ಆಕ್ಸಿಜನ್ ಸಹಿತ ಒಡೆದ ಪಾಲು","p.m":"ಸಮಯ (ನಿಮಿಷಗಳು)",
  "ex.runner":"🏃 ಓಟಗಾರನ ಸ್ನಾಯುಗಳು","ex.yeast":"🍞 ಯೀಸ್ಟ್‌ನಿಂದ ಬ್ರೆಡ್ ಉಬ್ಬುವುದು","ex.curd":"🥣 ಮೊಸರು ಹೆಪ್ಪಾಗುವುದು","ex.diver":"🤿 ಟ್ಯಾಂಕಿನಿಂದ ಉಸಿರಾಡುವ ಮುಳುಗುಗಾರ",
  "u.gpm":"ನಿಮಿಷಕ್ಕೆ ಗ್ರಾಂ","u.mol":"ಮೋಲ್‌ಗಳು","u.atp":"ಎಟಿಪಿ",
  "v.rate":"ನಿಮಿಷಕ್ಕೆ ಬಳಸಿದ ಗ್ಲೂಕೋಸ್","v.per":"ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ ಎಟಿಪಿ (ಸರಾಸರಿ)","v.atp":"ತಯಾರಾದ ಎಟಿಪಿ",
  "c.o2":"ಬಳಸಿದ ಆಕ್ಸಿಜನ್","c.co2":"ಹೊರಬಂದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","c.h2o":"ತಯಾರಾದ ನೀರು","c.lac":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","c.eth":"ಆಲ್ಕೋಹಾಲ್ (ಎಥನಾಲ್)",
  "c.with":"ಆಕ್ಸಿಜನ್ ಸಹಿತ","c.without":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ","c.now":"ಫಲಕದಲ್ಲಿ","c.mito":"ಮೈಟೋಕಾಂಡ್ರಿಯಾ","c.cyto":"ಕೋಶದ್ರವ್ಯ",
  "c.muscle":"ಕಾಲಿನ ಸ್ನಾಯುಗಳು","c.dough":"CO₂ ಗುಳ್ಳೆಗಳು ಹಿಟ್ಟನ್ನು ಉಬ್ಬಿಸುತ್ತವೆ","c.bact":"ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿನಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ","c.tank":"ಟ್ಯಾಂಕಿನ ಗಾಳಿ","c.gl":"{m} ನಿಮಿಷದಲ್ಲಿ {g} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್",
  "t1":"{g} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್‌ನ {f} % ಆಕ್ಸಿಜನ್ ಸಹಿತ ಒಡೆಯುತ್ತದೆ: ಸರಾಸರಿ ಒಂದು ಗ್ಲೂಕೋಸ್ ಅಣುವಿಗೆ {a} ಎಟಿಪಿ.",
  "t2l":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ ಉಳಿದದ್ದು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ({x} ಗ್ರಾಂ) ಆಗಿ, ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ 2 ಎಟಿಪಿ ಮಾತ್ರ ಕೊಡುತ್ತದೆ.",
  "t2e":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ ಯೀಸ್ಟ್ ಉಳಿದದ್ದನ್ನು ಆಲ್ಕೋಹಾಲ್ ({x} ಗ್ರಾಂ) ಮತ್ತು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ({y} ಗ್ರಾಂ) ಆಗಿ ಬದಲಿಸುತ್ತದೆ; ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ 2 ಎಟಿಪಿ ಮಾತ್ರ.",
  "t3.runner":"ವೇಗದ ಓಟದಲ್ಲಿ ರಕ್ತ ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ಆಕ್ಸಿಜನ್ ತರಲಾರದು; ಆದ್ದರಿಂದ ಸ್ನಾಯುಗಳು ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆಯೂ ಉಸಿರಾಡುತ್ತವೆ; ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಸಂಗ್ರಹವಾಗಿ ಸೆಳೆತ ಉಂಟಾಗುತ್ತದೆ.",
  "t3.yeast":"ಕೇಳಿ: ಬೆಚ್ಚಗಿನ ಜಾಗದಲ್ಲಿ ಹಿಟ್ಟು ಏಕೆ ಉಬ್ಬುತ್ತದೆ? ಯೀಸ್ಟ್ ಉಸಿರಾಡುತ್ತದೆ; CO₂ ಅನಿಲ ಹಿಟ್ಟಿನಲ್ಲಿ ಗುಳ್ಳೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.",
  "t3.curd":"ಮೊಸರಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ ಉಸಿರಾಡುತ್ತವೆ; ಅವು ಮಾಡುವ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಹಾಲನ್ನು ಹುಳಿ ಮತ್ತು ಗಟ್ಟಿಯಾಗಿಸುತ್ತದೆ.",
  "t3.diver":"ಪ್ರತಿ ಜೀವಕೋಶಕ್ಕೂ ವಾಯುವಿಕ ಉಸಿರಾಟಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಬೇಕು; ಅದಕ್ಕೇ ಮುಳುಗುಗಾರ ಗಾಳಿಯನ್ನು ಹೊತ್ತೊಯ್ಯುತ್ತಾನೆ; ಹೊರಬಿಡುವ ಗುಳ್ಳೆಗಳಲ್ಲಿ CO₂ ಹೆಚ್ಚು.",
  "t4":"ಆಕ್ಸಿಜನ್ ಸಹಿತ: ಗ್ಲೂಕೋಸ್ + ಆಕ್ಸಿಜನ್ → ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ + ನೀರು. ಇಲ್ಲಿ {m} ನಿಮಿಷದಲ್ಲಿ {o} L ಆಕ್ಸಿಜನ್ ಬಳಕೆಯಾಯಿತು, {c} ಗ್ರಾಂ CO₂ ತಯಾರಾಯಿತು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {g} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್, ಅದರಲ್ಲಿ {f} % ಆಕ್ಸಿಜನ್ ಸಹಿತ ಒಡೆಯುತ್ತದೆ. ಸರಾಸರಿ ಒಂದು ಗ್ಲೂಕೋಸ್ ಅಣುವಿಗೆ ಎಷ್ಟು ಎಟಿಪಿ ತಯಾರಾಗುತ್ತವೆ, ಎಷ್ಟು {prod} ತಯಾರಾಗುತ್ತದೆ?",
  "s1a":"ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ ಎಟಿಪಿ = {f} % × 38 + {nf} % × 2 = {a}",
  "s1l":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ {gA} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ → ಅಷ್ಟೇ ರಾಶಿಯ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ: {x} ಗ್ರಾಂ",
  "s1e":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ {gA} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ × 92 ÷ 180 = {x} ಗ್ರಾಂ ಆಲ್ಕೋಹಾಲ್",
  "a1":"ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ {a} ಎಟಿಪಿ; {x} ಗ್ರಾಂ {prod}",
  "q2":"{n} ಗ್ಲೂಕೋಸ್ ಅಣುಗಳು ಆಕ್ಸಿಜನ್ ಸಹಿತ ಎಷ್ಟು ಎಟಿಪಿ ಕೊಡುತ್ತವೆ, ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ ಎಷ್ಟು?",
  "s2a":"ಆಕ್ಸಿಜನ್ ಸಹಿತ: {n} × 38 = {a} ಎಟಿಪಿ","s2b":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ: {n} × 2 = {b} ಎಟಿಪಿ",
  "a2":"ಆಕ್ಸಿಜನ್ ಸಹಿತ {a} ಎಟಿಪಿ, ಇಲ್ಲದೆ {b} ಎಟಿಪಿ (ಆಕ್ಸಿಜನ್ ಸಹಿತ 19 ಪಟ್ಟು)",
  "q3":"{m} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ ಆಕ್ಸಿಜನ್ ಸಹಿತ ಸಂಪೂರ್ಣ ಒಡೆದರೆ ಎಷ್ಟು ಗ್ರಾಂ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ತಯಾರಾಗುತ್ತದೆ?",
  "s3a":"180 ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ → 6 × 44 = 264 ಗ್ರಾಂ CO₂",
  "q4":"ಯೀಸ್ಟ್ ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ {m} ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ ಅನ್ನು ಹುದುಗಿಸುತ್ತದೆ. ಎಷ್ಟು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ತಯಾರಾಗುತ್ತದೆ?",
  "s4a":"180 ಗ್ರಾಂ ಗ್ಲೂಕೋಸ್ → 2 × 44 = 88 ಗ್ರಾಂ CO₂",
  "a4":"{x} ಗ್ರಾಂ CO₂ (ಸುಮಾರು {v} L ಅನಿಲ)"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["respiration","aerobic","anaerobic","atp","lactic acid","fermentation","ferment","mitochondri","glycolysis"],
    ex:{runner:["runner","muscle","cramp","sprinter"],yeast:["yeast","bread","dough","bakery"],curd:["curd","yogurt","yoghurt","lactobacill","milk sugar"],diver:["diver","scuba","tank","breathing","underwater"]},
    param:{g:["glucose"],m:["time"]},
    pct:["percent","per cent"],gram:["gram"],minute:["minute"],hour:["hour","hrs"],noox:["no oxygen","without oxygen","anaerobic"]},
  es:{law:["respiración","aerobia","anaerobia","aeróbic","anaeróbic","fermentación","ácido láctico","mitocondria","glucólisis"],
    ex:{runner:["corredor","músculo","calambre","atleta"],yeast:["levadura","masa de pan","panadería"],curd:["yogur","cuajada","lactobacilo"],diver:["buzo","tanque","respirando","bajo el agua"]},
    pct:["por ciento"],gram:["gramo"],minute:["minuto"],hour:["hora"],noox:["sin oxígeno","anaerobia","anaeróbic"]},
  hi:{law:["एटीपी","श्वसन","वायवीय","अवायवीय","लैक्टिक अम्ल","किण्वन","माइटोकॉन्ड्रिया","एटीपी"],
    ex:{runner:["धावक","पेशी","पेशियों","ऐंठन"],yeast:["यीस्ट","खमीर","ब्रेड","आटा"],curd:["दही","लैक्टोबैसिलस","जामन"],diver:["गोताखोर","टैंक","साँस","सांस"]},
    pct:["प्रतिशत"],gram:["ग्राम"],minute:["मिनट"],hour:["घंटे","घंटा"],noox:["ऑक्सीजन के बिना","अवायवीय"]},
  te:{law:["ఏటీపీ","శ్వాసక్రియ","వాయుసహిత","అవాయు","లాక్టిక్ ఆమ్ల","కిణ్వ","మైటోకాండ్రియా"],
    ex:{runner:["పరుగెత్త","పరుగు","కండరా","కండర"],yeast:["ఈస్ట్","రొట్టె","పిండి"],curd:["పెరుగు","తోడు","లాక్టోబాసిల్లస్"],diver:["డైవర్","ఈతగాడు","ట్యాంకు","శ్వాసిం"]},
    pct:["శాతం"],gram:["గ్రాము","గ్రాం"],minute:["నిమిష"],hour:["గంట"],noox:["ఆక్సిజన్ లేకుండా","అవాయు"]},
  ta:{law:["ஏடிபி","சுவாசம்","காற்றுள்ள","காற்றில்லா","லாக்டிக் அமில","நொதித்த","மைட்டோகாண்ட்ரியா"],
    ex:{runner:["ஓட்டவீர","ஓட்டப்பந்தய வீர","தசை","தசைப்பிடிப்பு"],yeast:["ஈஸ்ட்","ரொட்டி","மாவு"],curd:["தயிர்","உறை","லேக்டோபேசில்லஸ்"],diver:["நீச்சல் வீர","ஆழ்கடல்","தொட்டி","சுவாசிக்கும்"]},
    pct:["சதவீத","விழுக்காடு"],gram:["கிராம்"],minute:["நிமிட"],hour:["மணி"],noox:["ஆக்சிஜன் இன்றி","காற்றில்லா"]},
  kn:{law:["ಎಟಿಪಿ","ಉಸಿರಾಟ","ವಾಯುವಿಕ","ಅವಾಯುವಿಕ","ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","ಹುದುಗು","ಮೈಟೋಕಾಂಡ್ರಿಯಾ","ಶ್ವಸನ"],
    ex:{runner:["ಓಟಗಾರ","ಸ್ನಾಯು","ಸೆಳೆತ"],yeast:["ಯೀಸ್ಟ್","ಬ್ರೆಡ್","ಹಿಟ್ಟು"],curd:["ಮೊಸರು","ಹೆಪ್ಪು","ಲ್ಯಾಕ್ಟೋಬ್ಯಾಸಿಲಸ್"],diver:["ಮುಳುಗುಗಾರ","ಟ್ಯಾಂಕ್","ಉಸಿರಾಡು"]},
    pct:["ಶೇಕಡ"],gram:["ಗ್ರಾಂ"],minute:["ನಿಮಿಷ"],hour:["ಗಂಟೆ"],noox:["ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ","ಅವಾಯುವಿಕ"]}
}
});
})(window.TB);
