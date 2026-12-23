// Cellular Respiration: Glycolysis & Krebs Cycle (ATP yield) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk
// points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,arrow,person,pick,exT}=TB;
const ID='krebs', tx=TB.tr(ID);
const Y=['3 · 2','2.5 · 1.5'], YV={'3 · 2':[3,2],'2.5 · 1.5':[2.5,1.5]};   // ATP per NADH · per FADH₂ (textbook 38, measured ≈ 32)
const fix=p=>{ if(!Y.includes(p.y)) p.y=Y[0]; let g=+p.g; if(!isFinite(g)) g=10; p.g=clamp(Math.round(g),1,20); let o=+p.ox; if(!isFinite(o)) o=100; p.ox=clamp(o,0,100); return p; };
TB.topic({
id:ID, subj:'bio', ord:62, short:'2 + 2 + 34 = 38 ATP',
hint:[],
// Krebs / glycolysis / pyruvate / NADH / ATP-yield words: beat aerobic & anaerobic respiration and fermentation (runner, yeast, bread)
route:[{kw:'kr',s:12}],
formula:'ATP = 4 + 10 × NADH + 2 × FADH₂',
params:{ g:{l:'p.g',min:1,max:20,step:1}, ox:{l:'p.ox',u:'%',min:0,max:100,step:5}, y:{l:'p.y',choice:Y} },
examples:[
  {id:'sprint',set:{g:10,ox:40,y:'3 · 2'}},
  {id:'bread',set:{g:5,ox:10,y:'3 · 2'}},
  {id:'heart',set:{g:10,ox:100,y:'3 · 2'}},
  {id:'brain',set:{g:20,ox:100,y:'2.5 · 1.5'}}
],
calc(p){ fix(p); const [a,b]=YV[p.y], A=4+10*a+2*b, f=p.ox/100, ga=p.g*f, gn=p.g-ga, atp=ga*A+gn*2;
  return {a,b,A,f,ga,gn,atp,co2:6*ga,o2:6*ga,turns:2*ga,nadh:10*ga,fer:2*gn,eff:atp*30.5/(p.g*2870)*100,g:p.g,ox:p.ox}; },
vals(p,r,ex){ return [[tx('p.g'),fmt(r.g)],[tx('p.ox'),fmt(r.ox)+' %'],[tx('v.A'),fmt(r.A)+' ATP'],[tx('v.atp'),fmt(r.atp)+' ATP'],
  [tx('v.turns'),fmt(r.turns)],[tx('v.co2'),fmt(r.co2)+' CO₂ · '+fmt(r.o2)+' O₂'],[exT(this,ex,'fer'),fmt(r.fer)],[tx('v.eff'),fmt(r.eff,0)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], g=fmt(r.g), ox=fmt(r.ox), A=fmt(r.A), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const oxs=r.ox===0?S('ox0'):r.ox===100?S('ox100'):S(ex.id==='heart'||ex.id==='brain'?'oxPct':'oxOnly',{ox});
  out.push(['sprint','bread','heart','brain'].includes(ex.id)?S('ex.'+ex.id+(r.g===1?'1':'N'),{g,oxs}):undefined);
  out.push(S(r.A===38?'atp38':'atpReal',{A}));
  out.push(r.gn<1e-9?S('all',{g,A,atp:fmt(r.atp)}):r.ga<1e-9?S('none',{g,atp:fmt(r.atp)})
    :S(Math.abs(r.ga%1)>1e-9?'mixAvg':'mix',{ga:fmt(r.ga),A,gaA:fmt(r.ga*r.A),gn:fmt(r.gn),gn2:fmt(r.gn*2),atp:fmt(r.atp)}));
  out.push(r.gn<1e-9?S('noLeft'):S(ex.id==='bread'?'lfBread':ex.id==='sprint'?'lfSprint':'lfOther',{f:fmt(r.fer)}));
  out.push(S(r.ox>=100?'tryDown':'tryUp'));
  return out; },
talk(p,r,ex){ return [tx('t1',{g:fmt(r.g),ox:fmt(r.ox),atp:fmt(r.atp),fer:exT(this,ex,'fer'),n:fmt(r.fer)}),tx('t2',{a:fmt(r.a),b:fmt(r.b),A:fmt(r.A)}),tx('t3.'+ex.id),tx('t4',{e:fmt(r.eff,0),A:fmt(r.A)}),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, tt=fin?0:t, ph=fin?1:clamp((t%8)/6,0,1);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='sprint'){ c.fillStyle='#e3f2fd'; c.fillRect(10,64,320,466); c.fillStyle='#d84315'; c.fillRect(10,380,320,150);
    c.strokeStyle='#ffffff'; c.lineWidth=3; [410,450,490].forEach(y=>{ c.beginPath(); c.moveTo(10,y); c.lineTo(330,y); c.stroke(); });
    const x=40+((tt*60)%240); person(c,x,440,1.5,'#1565c0','push'); c.fillStyle='rgba(255,255,255,0.7)'; for(let i=1;i<4;i++) c.fillRect(x-20-i*16,360+i*6,10,3);
    c.fillStyle='#ef9a9a'; rr(c,60,120,200,90,40); c.fill(); c.strokeStyle='#c62828'; c.lineWidth=2; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(80+i*30,125); c.lineTo(80+i*30,205); c.stroke(); } }
  else if(id==='bread'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,400,320,130);
    c.fillStyle='#bdbdbd'; c.beginPath(); c.ellipse(170,390,120,30,0,0,7); c.fill(); c.fillRect(50,300,240,90);
    const rise=fin?1:(t%8)/8; c.fillStyle='#ffe0b2'; c.beginPath(); c.ellipse(170,300-40*rise,105,30+40*rise,0,Math.PI,0); c.fill(); c.fillRect(65,300,210,20);
    c.fillStyle='rgba(255,255,255,0.8)'; for(let i=0;i<9;i++){ const y=300-((tt*20+i*13)%(30+60*rise)); c.beginPath(); c.arc(90+i*20,y,3+(i%3),0,7); c.stroke(); c.strokeStyle='#a1887f'; c.lineWidth=1.5; }
    c.fillStyle='#fff8e1'; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(70+i*45,160,12,9,0,0,7); c.fill(); c.strokeStyle='#bcaaa4'; c.stroke(); c.beginPath(); c.arc(80+i*45,150,4,0,7); c.fill(); } }
  else if(id==='heart'){ c.fillStyle='#fce4ec'; c.fillRect(10,64,320,466); c.fillStyle='#eceff1'; c.fillRect(10,420,320,110);
    const beat=fin?1:1+0.08*Math.max(0,Math.sin(tt*7)); c.save(); c.translate(170,220); c.scale(beat,beat); c.fillStyle='#e53935';
    c.beginPath(); c.moveTo(0,60); c.bezierCurveTo(-110,-10,-60,-90,0,-40); c.bezierCurveTo(60,-90,110,-10,0,60); c.fill(); c.restore();
    c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); for(let x=20;x<320;x+=4){ const u=((x+tt*120)%160)/160, y=u>0.45&&u<0.55?370-60*Math.sin((u-0.45)*31.4):370; x===20?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
    for(let i=0;i<6;i++){ c.fillStyle='#ffab91'; c.beginPath(); c.ellipse(50+i*48,470,18,9,0.3,0,7); c.fill(); c.strokeStyle='#bf360c'; c.lineWidth=1.5; c.stroke(); } }
  else { c.fillStyle='#ede7f6'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(40,400,260,14); c.fillRect(60,414,10,80); c.fillRect(270,414,10,80);
    person(c,170,470,1.3,'#5e35b1'); c.fillStyle='#ffffff'; c.fillRect(130,380,90,20);
    c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(170,180,95,70,0,0,7); c.fill(); c.strokeStyle='#ad1457'; c.lineWidth=2.5;
    for(let i=0;i<5;i++){ c.beginPath(); c.arc(120+i*25,170+(i%2)*20,18,0.5,2.8); c.stroke(); }
    for(let i=0;i<8;i++){ const a=i/8*Math.PI*2+tt; c.fillStyle=THEME.gold; c.beginPath(); c.arc(170+110*Math.cos(a),180+80*Math.sin(a),4,0,7); c.fill(); } }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- right: the pathway
  c.fillStyle=THEME.panel; rr(c,340,76,610,454,14); c.fill();
  label(c,tx('c.cyto'),420,100,THEME.muted,12);
  label(c,'C₆H₁₂O₆ × '+fmt(r.g),420,140,THEME.ink,15);
  arrow(c,420,160,420,245,THEME.ink,'',4); label(c,tx('c.gly'),420,195,THEME.gold,12); label(c,'+2 ATP',490,222,THEME.good,12,'left');
  label(c,tx('c.pyr'),420,262,THEME.ink,14);
  // fermentation branch (thickness ∝ share without oxygen)
  const wf=2+10*(1-r.f), wa=2+10*r.f;
  if(r.f<1){ arrow(c,420,285,420,400,THEME.force,'',wf); label(c,exT(this,ex,'fer')+' ('+fmt(r.fer)+')',420,425,THEME.force,12); label(c,tx('c.noo2'),420,455,THEME.muted,11); }
  // mitochondrion
  c.fillStyle='rgba(255,183,77,0.14)'; c.strokeStyle='#ffb74d'; c.lineWidth=4; c.beginPath(); c.ellipse(720,320,205,150,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,183,77,0.6)'; c.lineWidth=2; c.beginPath(); for(let x=540;x<=900;x+=30){ c.moveTo(x,430); c.quadraticCurveTo(x+15,395,x+30,430); } c.stroke();
  label(c,tx('c.mito'),720,182,'#ffb74d',12);
  if(r.f>0){ arrow(c,445,286,545,276,THEME.vel,'',wa); }
  label(c,tx('c.link'),590,232,THEME.gold,11); label(c,tx('c.acetyl'),600,265,THEME.ink,12);
  // Krebs cycle
  const kx=720, ky=300, kr=48; c.strokeStyle=THEME.good; c.lineWidth=5; c.beginPath(); c.arc(kx,ky,kr,0.2,Math.PI*2-0.2); c.stroke();
  const spin=fin?0:tt*(0.4+2*r.f); for(let i=0;i<3;i++){ const a=spin+i*2.09; c.fillStyle=THEME.good; c.beginPath(); c.arc(kx+kr*Math.cos(a),ky+kr*Math.sin(a),6,0,7); c.fill(); }
  label(c,tx('c.krebs'),kx,ky,THEME.good,12);
  label(c,'CO₂ '+fmt(r.co2),kx,ky-72,THEME.muted,12); label(c,'+2 ATP',kx+92,ky-30,THEME.good,12);
  label(c,tx('c.nadh')+' '+fmt(r.nadh)+' · '+tx('c.fadh')+' '+fmt(2*r.ga),kx,ky+72,THEME.vel,12);
  // electron transport chain + ATP synthase
  label(c,tx('c.etc'),640,452,THEME.ink,11); c.fillStyle='#ffca28'; c.beginPath(); c.arc(845,420,14,0,7); c.fill();
  label(c,'O₂ → H₂O',845,385,THEME.vel,11);
  // ATP counter fills with time
  const shown=r.atp*ph; readout(c,[tx('c.atp',{x:fmt(Math.round(shown))}),tx('c.per',{A:fmt(r.A),y:p.y})],560,8);
  const bars=Math.min(40,Math.round(r.atp/r.g)); for(let i=0;i<bars;i++){ const lit=i<bars*ph; c.fillStyle=lit?THEME.gold:THEME.grid; c.fillRect(360+i*14,500,10,18); }
},
problems(p,r){ fix(p);
  const cur={from:true,q:tx('q1',{g:fmt(r.g),ox:fmt(r.ox),A:fmt(r.A)}),steps:[tx('s1a',{g:fmt(r.g),f:fmt(r.f,2),ga:fmt(r.ga),gn:fmt(r.gn)}),`${fmt(r.ga)} × ${fmt(r.A)} + ${fmt(r.gn)} × 2 = ${fmt(r.atp)}`],ans:tx('a1',{x:fmt(r.atp)})};
  const [a,b]=pick([[3,2],[2.5,1.5],[3,2]]), A=4+10*a+2*b;
  const q2={q:tx('q2',{a:fmt(a),b:fmt(b)}),steps:[tx('s2a'),`4 + 10 × ${fmt(a)} + 2 × ${fmt(b)} = ${fmt(A)}`],ans:tx('a2',{A:fmt(A)})};
  const n=pick([2,3,5,10,50]);
  const q3={q:tx('q3',{n}),steps:[tx('s3a',{n,t:2*n}),tx('s3b',{l:2*n,k:4*n,c:6*n})],ans:tx('a3',{t:2*n,c:6*n})};
  const X=pick([76,114,190,380,760]);
  const q4={q:tx('q4',{x:X}),steps:[tx('s4a',{x:X,a:X/38}),tx('s4b',{x:X,b:X/2})],ans:tx('a4',{a:X/38,b:X/2})};
  const f5=pick([['carb',1],['fat',0.7],['prot',0.9]]), o5=pick([20,30,40,50,60]), c5=Math.round(o5*f5[1]*10)/10;
  const q5={q:tx('q5',{c:fmt(c5),o:o5}),steps:[tx('s5a'),`${fmt(c5)} ÷ ${o5} = ${fmt(c5/o5,2)}`],ans:tx('a5',{r:fmt(c5/o5,2),f:tx('f.'+f5[0])})};
  const n6=pick([1,2,3,5,10]);
  const q6={q:tx('q6',{n:n6}),steps:[tx('s6a'),`${4*n6} − ${2*n6} = ${2*n6}`],ans:tx('a6',{u:2*n6,m:4*n6,a:2*n6,h:2*n6})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  if(/2\.5|1\.5/.test(raw)&&x.has(q,K.nadh||[])) setP('y',Y[1]); else if(/\b(36|38)\s*atp/.test(raw)) setP('y',Y[0]); else if(/\b(30|32)\s*atp/.test(raw)) setP('y',Y[1]);
  if(x.has(q,K.anox||[])) setP('ox',0);
  nums.forEach(n=>{ if(n.kind) return; const s=String(n.v), after=raw.slice(n.at+s.length,n.at+s.length+24), next=after.replace(/^\s+/,'');
    if(next[0]==='%'){ setP('ox',n.v); n.kind='used'; return; }
    if(/^(atp)/.test(next)||(/^\.?5/.test(next))){ n.kind='used'; return; }
    if(n.v>=1&&n.v<=20&&Number.isInteger(n.v)&&x.has(after,K.glu||[])){ setP('g',n.v); n.kind='used'; } }); },
tests:[
  ["en","sprinter's muscle cells: 10 glucose, only 40 % aerobic, how much ATP from glycolysis and the Krebs cycle?","sprint",{"g":10,"ox":40}],
  ["en","yeast in bread dough: 5 glucose molecules, 10 % oxygen, ATP yield of glycolysis","bread",{"g":5,"ox":10}],
  ["en","heart muscle packed with mitochondria: 10 glucose fully aerobic 100 %, Krebs cycle ATP yield","heart",{"g":10,"ox":100}],
  ["en","brain energy use during an exam: 20 glucose, 100 % aerobic, 2.5 ATP per NADH, Krebs cycle","brain",{"g":20,"ox":100,"y":"2.5 · 1.5"}],
  ["es","células musculares de un velocista: 10 glucosas, 40 % aerobia, ciclo de Krebs y glucólisis","sprint",{"g":10,"ox":40}],
  ["es","cerebro durante un examen: 20 glucosas, 100 % aerobia, ciclo de Krebs","brain",{"g":20,"ox":100}],
  ["hi","हृदय की पेशी में बहुत माइटोकॉन्ड्रिया: 10 ग्लूकोज़, 100 % वायवीय, क्रेब्स चक्र","heart",{"g":10,"ox":100}],
  ["hi","धावक की पेशी कोशिकाएँ: 10 ग्लूकोज़, 40 %, ग्लाइकोलिसिस और क्रेब्स चक्र","sprint",{"g":10,"ox":40}],
  ["te","రొట్టె పిండిలో ఈస్ట్: 5 గ్లూకోజ్, 10 % ఆక్సిజన్, గ్లైకాలిసిస్","bread",{"g":5,"ox":10}],
  ["te","పరీక్ష సమయంలో మెదడు: 20 గ్లూకోజ్, 100 %, క్రెబ్స్ వలయం","brain",{"g":20,"ox":100}],
  ["ta","இதயத் தசையில் மைட்டோகாண்ட்ரியா: 10 குளுக்கோஸ், 100 %, கிரெப்ஸ் சுழற்சி","heart",{"g":10,"ox":100}],
  ["ta","ரொட்டி மாவில் ஈஸ்ட்: 5 குளுக்கோஸ், 10 % ஆக்சிஜன், கிளைக்காலிசிஸ்","bread",{"g":5,"ox":10}],
  ["kn","ಓಟಗಾರನ ಸ್ನಾಯು ಕೋಶಗಳು: 10 ಗ್ಲೂಕೋಸ್, 40 %, ಕ್ರೆಬ್ಸ್ ಚಕ್ರ","sprint",{"g":10,"ox":40}],
  ["kn","ಪರೀಕ್ಷೆಯಲ್ಲಿ ಮಿದುಳು: 20 ಗ್ಲೂಕೋಸ್, 100 %, ಕ್ರೆಬ್ಸ್ ಚಕ್ರ","brain",{"g":20,"ox":100}]
],
i18n:{
 en:{
   "sw.ox0":"none of them get oxygen","sw.ox100":"all of them get oxygen","sw.oxOnly":"only {ox} % of them get oxygen","sw.oxPct":"{ox} % of them get oxygen","sw.ex.sprint1":"A sprinter's leg muscle cells break down {g} glucose (sugar) molecule, and {oxs} in time.","sw.ex.sprintN":"A sprinter's leg muscle cells break down {g} glucose (sugar) molecules, and {oxs} in time.","sw.ex.bread1":"Yeast in bread dough breaks down {g} glucose (sugar) molecule; {oxs}.","sw.ex.breadN":"Yeast in bread dough breaks down {g} glucose (sugar) molecules; {oxs}.","sw.ex.heart1":"Heart muscle cells break down {g} glucose (sugar) molecule; {oxs}.","sw.ex.heartN":"Heart muscle cells break down {g} glucose (sugar) molecules; {oxs}.","sw.ex.brain1":"During an exam, brain cells break down {g} glucose (sugar) molecule; {oxs}.","sw.ex.brainN":"During an exam, brain cells break down {g} glucose (sugar) molecules; {oxs}.","sw.atp38":"Cells turn sugar into <b>ATP</b> (small energy packets the cell can spend). Without oxygen one glucose gives only 2 ATP. With oxygen it goes on through the <b>Krebs cycle</b> in the mitochondria (the cell's power stations) and gives {A} ATP (textbook count).","sw.atpReal":"Cells turn sugar into <b>ATP</b> (small energy packets the cell can spend). Without oxygen one glucose gives only 2 ATP. With oxygen it goes on through the <b>Krebs cycle</b> in the mitochondria (the cell's power stations) and gives {A} ATP (closer to real measurements).","sw.all":"All {g} glucose get oxygen: {g} × {A} = <b>{atp} ATP</b>.","sw.none":"No oxygen at all: {g} × 2 = <b>{atp} ATP</b> only.","sw.mixAvg":"On average, with oxygen: {ga} glucose × {A} = {gaA} ATP. Without oxygen: {gn} glucose × 2 = {gn2} ATP. Total: <b>{atp} ATP</b>.","sw.mix":"With oxygen: {ga} glucose × {A} = {gaA} ATP. Without oxygen: {gn} glucose × 2 = {gn2} ATP. Total: <b>{atp} ATP</b>.","sw.noLeft":"No glucose is left over for fermentation, so nothing like lactic acid builds up.","sw.lfBread":"The no-oxygen part leaves {f} molecules of ethanol (alcohol) and {f} of CO₂. The CO₂ bubbles make the dough rise.","sw.lfSprint":"The no-oxygen part leaves {f} molecules of lactic acid. Lactic acid is one reason muscles feel tired.","sw.lfOther":"The no-oxygen part leaves {f} molecules of lactic acid. Oxygen gives far more energy from the same sugar.","sw.tryDown":"Try it: slide \"share broken down with oxygen\" down to 0 % and watch the ATP count drop while the red no-oxygen side fills.","sw.tryUp":"Try it: slide \"share broken down with oxygen\" up to 100 % and watch the ATP count jump while the red no-oxygen side empties.",
  "t5":"Glycolysis (EMP pathway, in the cytoplasm, 10 steps): glucose → glucose-6-phosphate (uses ATP) → fructose-6-phosphate → fructose-1,6-bisphosphate (uses ATP) → 2 triose phosphates (G3P) → 2 × 1,3-bisphosphoglycerate (makes NADH) → 3-phosphoglycerate (makes ATP) → PEP → pyruvate (makes ATP). Per glucose: 2 ATP used, 4 made: net 2 ATP + 2 NADH.",
  "t6":"Respiration is an amphibolic pathway: it breaks food down (catabolism), but its intermediates are also used to build (anabolism): acetyl CoA → fatty acids, α-ketoglutarate and pyruvate → amino acids. Respiratory quotient RQ = volume of CO₂ released ÷ volume of O₂ used: carbohydrates 1, fats about 0.7, proteins about 0.9; in anaerobic respiration no O₂ is used.",
  "q5":"A germinating seed gives out {c} mL of CO₂ while taking in {o} mL of O₂. Find the RQ and say which food it is respiring.",
  "s5a":"RQ = CO₂ released ÷ O₂ used",
  "a5":"RQ = {r}: {f}",
  "f.carb":"carbohydrate (RQ = 1)",
  "f.fat":"fat (RQ about 0.7)",
  "f.prot":"protein (RQ about 0.9)",
  "q6":"{n} glucose molecules go through glycolysis. How many ATP are used, how many are made, and what is the net gain of ATP and NADH?",
  "s6a":"Each glucose uses 2 ATP and makes 4 ATP and 2 NADH",
  "a6":"{u} used, {m} made: net {a} ATP + {h} NADH",
  "name":"Cellular Respiration: Glycolysis & Krebs Cycle (ATP yield)",
  "fsub":"per glucose: glycolysis 2 ATP + 2 NADH; link reaction 2 NADH; Krebs cycle 2 ATP + 6 NADH + 2 FADH₂; the electron transport chain turns NADH and FADH₂ into ATP",
  "idea":"Glycolysis splits glucose into two pyruvate in the cytoplasm and makes a little ATP. With oxygen, pyruvate enters the mitochondrion: the link reaction and the Krebs (citric acid) cycle release CO₂ and load NADH and FADH₂, and the electron transport chain uses them, with oxygen, to make most of the ATP. Without oxygen, cells stop after glycolysis (2 ATP).",
  "p.g":"glucose molecules","p.ox":"share broken down with oxygen","p.y":"ATP per NADH · FADH₂",
  "ex.sprint":"🏃 A sprinter's muscle cells","ex.bread":"🍞 Yeast in bread dough","ex.heart":"❤️ Heart muscle, full of mitochondria","ex.brain":"🧠 The brain during an exam",
  "sprint.fer":"lactic acid","bread.fer":"ethanol + CO₂","heart.fer":"lactic acid","brain.fer":"lactic acid",
  "v.A":"ATP per glucose with oxygen","v.atp":"ATP made","v.turns":"turns of the Krebs cycle","v.co2":"CO₂ made · O₂ used","v.eff":"energy captured as ATP",
  "t1":"{g} glucose, {ox} % broken down with oxygen: the cell makes about {atp} ATP; the rest ends as {fer} ({n} molecules) after glycolysis.",
  "t2":"With oxygen, each glucose gives 2 ATP (glycolysis) + 2 ATP (Krebs) + 10 NADH × {a} + 2 FADH₂ × {b} = {A} ATP. Without oxygen it gives only 2.",
  "t3.sprint":"In a 100 m sprint, muscles need ATP faster than oxygen arrives, so part of the glucose stops at glycolysis and lactic acid builds up; heavy breathing after the race supplies oxygen to clear it.",
  "t3.bread":"Yeast in dough soon uses up the oxygen and ferments: glycolysis gives 2 ATP and the CO₂ from fermentation makes the bread rise; the ethanol evaporates in the oven.",
  "t3.heart":"Heart muscle never rests, so it relies almost entirely on aerobic respiration: mitochondria fill about a third of each heart muscle cell.",
  "t3.brain":"The brain is only about 2 % of body mass but uses about 20 % of the body's energy, mostly from about 120 g of glucose a day, burned with oxygen.",
  "t4":"Only about {e} % of glucose energy is captured as ATP here; the rest warms the body. Ask: why do we breathe hard after exercise if each glucose can give {A} ATP with oxygen?",
  "c.set.sprint":"Sports track: sprinter","c.set.bread":"Kitchen: bread dough","c.set.heart":"Hospital: heart monitor","c.set.brain":"School: exam",
  "c.cyto":"cytoplasm","c.gly":"glycolysis","c.pyr":"2 pyruvate","c.noo2":"no oxygen","c.mito":"mitochondrion","c.link":"link reaction","c.acetyl":"acetyl group",
  "c.krebs":"Krebs cycle","c.nadh":"NADH","c.fadh":"FADH₂","c.etc":"electron transport chain","c.atp":"ATP made: {x}","c.per":"{A} ATP per glucose ({y})",
  "q1":"On the board: {g} glucose molecules, {ox} % broken down with oxygen ({A} ATP each), the rest by fermentation (2 ATP each). How much ATP is made?",
  "s1a":"aerobic: {g} × {f} = {ga} glucose; without oxygen: {gn}",
  "a1":"{x} ATP",
  "q2":"Count the ATP from one glucose broken down with oxygen if each NADH gives {a} ATP and each FADH₂ gives {b} ATP.",
  "s2a":"Glycolysis and Krebs give 4 ATP directly; there are 10 NADH and 2 FADH₂",
  "a2":"{A} ATP per glucose",
  "q3":"{n} glucose molecules are fully broken down with oxygen. How many turns of the Krebs cycle are there, and how many CO₂ are released?",
  "s3a":"each glucose gives 2 pyruvate, so 2 turns: {n} × 2 = {t}",
  "s3b":"CO₂: link reaction {l} + Krebs cycle {k} = {c}",
  "a3":"{t} turns; {c} CO₂",
  "q4":"A muscle needs {x} ATP. How many glucose molecules does it use with oxygen (38 ATP each), and without oxygen (2 ATP each)?",
  "s4a":"with oxygen: {x} ÷ 38 = {a}",
  "s4b":"without oxygen: {x} ÷ 2 = {b}",
  "a4":"{a} glucose with oxygen; {b} glucose without"
 },
 es:{
   "sw.ox0":"ninguna recibe oxígeno","sw.ox100":"todas reciben oxígeno","sw.oxOnly":"solo el {ox} % recibe oxígeno","sw.oxPct":"el {ox} % recibe oxígeno","sw.ex.sprint1":"Las células musculares de la pierna de una velocista degradan {g} molécula de glucosa (azúcar), y {oxs} a tiempo.","sw.ex.sprintN":"Las células musculares de la pierna de una velocista degradan {g} moléculas de glucosa (azúcar), y {oxs} a tiempo.","sw.ex.bread1":"La levadura de la masa de pan degrada {g} molécula de glucosa (azúcar); {oxs}.","sw.ex.breadN":"La levadura de la masa de pan degrada {g} moléculas de glucosa (azúcar); {oxs}.","sw.ex.heart1":"Las células del músculo del corazón degradan {g} molécula de glucosa (azúcar); {oxs}.","sw.ex.heartN":"Las células del músculo del corazón degradan {g} moléculas de glucosa (azúcar); {oxs}.","sw.ex.brain1":"Durante un examen, las células del cerebro degradan {g} molécula de glucosa (azúcar); {oxs}.","sw.ex.brainN":"Durante un examen, las células del cerebro degradan {g} moléculas de glucosa (azúcar); {oxs}.","sw.atp38":"Las células convierten el azúcar en <b>ATP</b> (pequeños paquetes de energía que la célula puede gastar). Sin oxígeno, una glucosa da solo 2 ATP. Con oxígeno sigue por el <b>ciclo de Krebs</b> en las mitocondrias (las centrales de energía de la célula) y da {A} ATP (cuenta de libro de texto).","sw.atpReal":"Las células convierten el azúcar en <b>ATP</b> (pequeños paquetes de energía que la célula puede gastar). Sin oxígeno, una glucosa da solo 2 ATP. Con oxígeno sigue por el <b>ciclo de Krebs</b> en las mitocondrias (las centrales de energía de la célula) y da {A} ATP (más cerca de las medidas reales).","sw.all":"Las {g} glucosas reciben oxígeno: {g} × {A} = <b>{atp} ATP</b>.","sw.none":"Sin nada de oxígeno: {g} × 2 = <b>{atp} ATP</b> solamente.","sw.mixAvg":"De media, con oxígeno: {ga} glucosas × {A} = {gaA} ATP. Sin oxígeno: {gn} glucosas × 2 = {gn2} ATP. Total: <b>{atp} ATP</b>.","sw.mix":"Con oxígeno: {ga} glucosas × {A} = {gaA} ATP. Sin oxígeno: {gn} glucosas × 2 = {gn2} ATP. Total: <b>{atp} ATP</b>.","sw.noLeft":"No sobra glucosa para la fermentación, así que no se acumula nada como el ácido láctico.","sw.lfBread":"La parte sin oxígeno deja {f} moléculas de etanol (alcohol) y {f} de CO₂. Las burbujas de CO₂ hacen subir la masa.","sw.lfSprint":"La parte sin oxígeno deja {f} moléculas de ácido láctico. El ácido láctico es una de las razones por las que los músculos se cansan.","sw.lfOther":"La parte sin oxígeno deja {f} moléculas de ácido láctico. El oxígeno saca mucha más energía del mismo azúcar.","sw.tryDown":"Pruébalo: baja \"parte degradada con oxígeno\" hasta 0 % y mira cómo baja la cuenta de ATP mientras se llena el lado rojo sin oxígeno.","sw.tryUp":"Pruébalo: sube \"parte degradada con oxígeno\" hasta 100 % y mira cómo salta la cuenta de ATP mientras se vacía el lado rojo sin oxígeno.",
  "t5":"Glucólisis (vía EMP, en el citoplasma, 10 pasos): glucosa → glucosa-6-fosfato (gasta ATP) → fructosa-6-fosfato → fructosa-1,6-bisfosfato (gasta ATP) → 2 triosas fosfato (G3P) → 2 × 1,3-bisfosfoglicerato (forma NADH) → 3-fosfoglicerato (forma ATP) → PEP → piruvato (forma ATP). Por glucosa: se gastan 2 ATP y se forman 4: neto 2 ATP + 2 NADH.",
  "t6":"La respiración es una vía anfibólica: descompone el alimento (catabolismo), pero sus intermediarios también se usan para construir (anabolismo): acetil CoA → ácidos grasos, α-cetoglutarato y piruvato → aminoácidos. Cociente respiratorio CR = volumen de CO₂ liberado ÷ volumen de O₂ usado: carbohidratos 1, grasas unos 0.7, proteínas unos 0.9; en la respiración anaerobia no se usa O₂.",
  "q5":"Una semilla en germinación desprende {c} mL de CO₂ y toma {o} mL de O₂. Halla el CR y di qué alimento respira.",
  "s5a":"CR = CO₂ liberado ÷ O₂ usado",
  "a5":"CR = {r}: {f}",
  "f.carb":"carbohidrato (CR = 1)",
  "f.fat":"grasa (CR unos 0.7)",
  "f.prot":"proteína (CR unos 0.9)",
  "q6":"{n} moléculas de glucosa pasan por la glucólisis. ¿Cuántos ATP se gastan, cuántos se forman y cuál es la ganancia neta de ATP y NADH?",
  "s6a":"Cada glucosa gasta 2 ATP y forma 4 ATP y 2 NADH",
  "a6":"{u} gastados, {m} formados: neto {a} ATP + {h} NADH",
  "name":"Respiración celular: glucólisis y ciclo de Krebs (rendimiento de ATP)",
  "fsub":"por glucosa: glucólisis 2 ATP + 2 NADH; reacción de enlace 2 NADH; ciclo de Krebs 2 ATP + 6 NADH + 2 FADH₂; la cadena de transporte de electrones convierte el NADH y el FADH₂ en ATP",
  "idea":"La glucólisis rompe la glucosa en dos piruvatos en el citoplasma y forma un poco de ATP. Con oxígeno, el piruvato entra en la mitocondria: la reacción de enlace y el ciclo de Krebs (del ácido cítrico) liberan CO₂ y cargan NADH y FADH₂, y la cadena de transporte de electrones los usa, con oxígeno, para formar la mayor parte del ATP. Sin oxígeno, las células se quedan en la glucólisis (2 ATP).",
  "p.g":"moléculas de glucosa","p.ox":"parte degradada con oxígeno","p.y":"ATP por NADH · FADH₂",
  "ex.sprint":"🏃 Células musculares de un velocista","ex.bread":"🍞 Levadura en la masa de pan","ex.heart":"❤️ Músculo del corazón, lleno de mitocondrias","ex.brain":"🧠 El cerebro durante un examen",
  "sprint.fer":"ácido láctico","bread.fer":"etanol + CO₂","heart.fer":"ácido láctico","brain.fer":"ácido láctico",
  "v.A":"ATP por glucosa con oxígeno","v.atp":"ATP formado","v.turns":"vueltas del ciclo de Krebs","v.co2":"CO₂ formado · O₂ usado","v.eff":"energía guardada como ATP",
  "t1":"{g} glucosas, {ox} % degradadas con oxígeno: la célula forma unos {atp} ATP; el resto acaba como {fer} ({n} moléculas) tras la glucólisis.",
  "t2":"Con oxígeno, cada glucosa da 2 ATP (glucólisis) + 2 ATP (Krebs) + 10 NADH × {a} + 2 FADH₂ × {b} = {A} ATP. Sin oxígeno solo da 2.",
  "t3.sprint":"En una carrera de 100 m, los músculos necesitan ATP más rápido de lo que llega el oxígeno; parte de la glucosa se queda en la glucólisis y se acumula ácido láctico. Después se respira fuerte para eliminarlo.",
  "t3.bread":"La levadura de la masa agota pronto el oxígeno y fermenta: la glucólisis da 2 ATP y el CO₂ de la fermentación hace subir el pan; el etanol se evapora en el horno.",
  "t3.heart":"El músculo cardiaco nunca descansa, así que depende casi por completo de la respiración aerobia: las mitocondrias ocupan cerca de un tercio de cada célula del corazón.",
  "t3.brain":"El cerebro es solo un 2 % de la masa corporal, pero usa cerca del 20 % de la energía del cuerpo, sobre todo de unos 120 g de glucosa al día, quemados con oxígeno.",
  "t4":"Aquí solo un {e} % de la energía de la glucosa queda en ATP; el resto calienta el cuerpo. Pregunta: ¿por qué respiramos fuerte tras el ejercicio si cada glucosa puede dar {A} ATP con oxígeno?",
  "c.set.sprint":"Pista: velocista","c.set.bread":"Cocina: masa de pan","c.set.heart":"Hospital: monitor cardiaco","c.set.brain":"Escuela: examen",
  "c.cyto":"citoplasma","c.gly":"glucólisis","c.pyr":"2 piruvatos","c.noo2":"sin oxígeno","c.mito":"mitocondria","c.link":"reacción de enlace","c.acetyl":"grupo acetilo",
  "c.krebs":"ciclo de Krebs","c.nadh":"NADH","c.fadh":"FADH₂","c.etc":"cadena de transporte de electrones","c.atp":"ATP formado: {x}","c.per":"{A} ATP por glucosa ({y})",
  "q1":"En la pizarra: {g} moléculas de glucosa, {ox} % degradadas con oxígeno ({A} ATP cada una) y el resto por fermentación (2 ATP cada una). ¿Cuánto ATP se forma?",
  "s1a":"aerobia: {g} × {f} = {ga} glucosas; sin oxígeno: {gn}",
  "a1":"{x} ATP",
  "q2":"Cuenta el ATP de una glucosa degradada con oxígeno si cada NADH da {a} ATP y cada FADH₂ da {b} ATP.",
  "s2a":"La glucólisis y el ciclo de Krebs dan 4 ATP directamente; hay 10 NADH y 2 FADH₂",
  "a2":"{A} ATP por glucosa",
  "q3":"Se degradan por completo {n} moléculas de glucosa con oxígeno. ¿Cuántas vueltas da el ciclo de Krebs y cuántos CO₂ se liberan?",
  "s3a":"cada glucosa da 2 piruvatos, así que 2 vueltas: {n} × 2 = {t}",
  "s3b":"CO₂: reacción de enlace {l} + ciclo de Krebs {k} = {c}",
  "a3":"{t} vueltas; {c} CO₂",
  "q4":"Un músculo necesita {x} ATP. ¿Cuántas glucosas usa con oxígeno (38 ATP cada una) y sin oxígeno (2 ATP cada una)?",
  "s4a":"con oxígeno: {x} ÷ 38 = {a}",
  "s4b":"sin oxígeno: {x} ÷ 2 = {b}",
  "a4":"{a} glucosas con oxígeno; {b} sin oxígeno"
 },
 hi:{
   "sw.ox0":"किसी को भी ऑक्सीजन नहीं मिलती","sw.ox100":"सभी को ऑक्सीजन मिलती है","sw.oxOnly":"केवल {ox} % को ऑक्सीजन मिलती है","sw.oxPct":"{ox} % को ऑक्सीजन मिलती है","sw.ex.sprint1":"एक धावक की टाँग की पेशी कोशिकाएँ {g} ग्लूकोज़ (शर्करा) अणु तोड़ती हैं, और समय पर {oxs}।","sw.ex.sprintN":"एक धावक की टाँग की पेशी कोशिकाएँ {g} ग्लूकोज़ (शर्करा) अणु तोड़ती हैं, और समय पर {oxs}।","sw.ex.bread1":"ब्रेड के आटे में खमीर {g} ग्लूकोज़ (शर्करा) अणु तोड़ता है; {oxs}।","sw.ex.breadN":"ब्रेड के आटे में खमीर {g} ग्लूकोज़ (शर्करा) अणु तोड़ता है; {oxs}।","sw.ex.heart1":"हृदय की पेशी कोशिकाएँ {g} ग्लूकोज़ (शर्करा) अणु तोड़ती हैं; {oxs}।","sw.ex.heartN":"हृदय की पेशी कोशिकाएँ {g} ग्लूकोज़ (शर्करा) अणु तोड़ती हैं; {oxs}।","sw.ex.brain1":"परीक्षा के दौरान मस्तिष्क की कोशिकाएँ {g} ग्लूकोज़ (शर्करा) अणु तोड़ती हैं; {oxs}।","sw.ex.brainN":"परीक्षा के दौरान मस्तिष्क की कोशिकाएँ {g} ग्लूकोज़ (शर्करा) अणु तोड़ती हैं; {oxs}।","sw.atp38":"कोशिकाएँ शर्करा को <b>ATP</b> (ऊर्जा के छोटे पैकेट जिन्हें कोशिका खर्च कर सकती है) में बदलती हैं। ऑक्सीजन के बिना एक ग्लूकोज़ से केवल 2 ATP मिलते हैं। ऑक्सीजन के साथ यह माइटोकॉन्ड्रिया (कोशिका के बिजलीघर) में <b>क्रेब्स चक्र</b> से गुज़रता है और {A} ATP देता है (पाठ्यपुस्तक की गिनती)।","sw.atpReal":"कोशिकाएँ शर्करा को <b>ATP</b> (ऊर्जा के छोटे पैकेट जिन्हें कोशिका खर्च कर सकती है) में बदलती हैं। ऑक्सीजन के बिना एक ग्लूकोज़ से केवल 2 ATP मिलते हैं। ऑक्सीजन के साथ यह माइटोकॉन्ड्रिया (कोशिका के बिजलीघर) में <b>क्रेब्स चक्र</b> से गुज़रता है और {A} ATP देता है (असली मापों के ज़्यादा पास)।","sw.all":"सभी {g} ग्लूकोज़ को ऑक्सीजन मिलती है: {g} × {A} = <b>{atp} ATP</b>।","sw.none":"बिल्कुल ऑक्सीजन नहीं: {g} × 2 = केवल <b>{atp} ATP</b>।","sw.mixAvg":"औसतन, ऑक्सीजन के साथ: {ga} ग्लूकोज़ × {A} = {gaA} ATP। ऑक्सीजन के बिना: {gn} ग्लूकोज़ × 2 = {gn2} ATP। कुल: <b>{atp} ATP</b>।","sw.mix":"ऑक्सीजन के साथ: {ga} ग्लूकोज़ × {A} = {gaA} ATP। ऑक्सीजन के बिना: {gn} ग्लूकोज़ × 2 = {gn2} ATP। कुल: <b>{atp} ATP</b>।","sw.noLeft":"किण्वन के लिए कोई ग्लूकोज़ नहीं बचता, इसलिए लैक्टिक अम्ल जैसा कुछ जमा नहीं होता।","sw.lfBread":"बिना ऑक्सीजन वाला भाग {f} अणु एथेनॉल (अल्कोहल) और {f} अणु CO₂ छोड़ता है। CO₂ के बुलबुले आटे को फुलाते हैं।","sw.lfSprint":"बिना ऑक्सीजन वाला भाग {f} अणु लैक्टिक अम्ल छोड़ता है। लैक्टिक अम्ल पेशियों के थकने का एक कारण है।","sw.lfOther":"बिना ऑक्सीजन वाला भाग {f} अणु लैक्टिक अम्ल छोड़ता है। ऑक्सीजन उसी शर्करा से कहीं ज़्यादा ऊर्जा देती है।","sw.tryDown":"करके देखो: \"ऑक्सीजन से टूटने वाला भाग\" 0 % तक घटाओ और देखो ATP की गिनती गिरती है जबकि लाल बिना-ऑक्सीजन वाला भाग भरता है।","sw.tryUp":"करके देखो: \"ऑक्सीजन से टूटने वाला भाग\" 100 % तक बढ़ाओ और देखो ATP की गिनती उछलती है जबकि लाल बिना-ऑक्सीजन वाला भाग खाली होता है।",
  "t5":"ग्लाइकोलाइसिस (ई.एम.पी. पथ, कोशिकाद्रव्य में, 10 चरण): ग्लूकोज़ → ग्लूकोज़-6-फ़ॉस्फ़ेट (ए.टी.पी. खर्च) → फ़्रक्टोज़-6-फ़ॉस्फ़ेट → फ़्रक्टोज़-1,6-बिसफ़ॉस्फ़ेट (ए.टी.पी. खर्च) → 2 ट्रायोज़ फ़ॉस्फ़ेट → 2 × 1,3-बिसफ़ॉस्फ़ोग्लिसरेट (N⁠A⁠D⁠H बनता है) → 3-फ़ॉस्फ़ोग्लिसरेट (ए.टी.पी. बनता है) → फ़ॉस्फ़ोइनॉल पाइरुवेट → पाइरुवेट (ए.टी.पी. बनता है)। प्रति ग्लूकोज़: 2 ए.टी.पी. खर्च, 4 बने: शुद्ध 2 ए.टी.पी. + 2 N⁠A⁠D⁠H।",
  "t6":"श्वसन उभयधर्मी पथ है: यह भोजन तोड़ता है (अपचय), पर इसके मध्यवर्ती बनाने (उपचय) में भी काम आते हैं: ऐसीटिल Co⁠A → वसा अम्ल, α-कीटोग्लूटेरेट और पाइरुवेट → ऐमीनो अम्ल। श्वसन गुणांक RQ = निकली CO₂ का आयतन ÷ ली गई O₂ का आयतन: कार्बोहाइड्रेट 1, वसा लगभग 0.7, प्रोटीन लगभग 0.9; अवायवीय श्वसन में O₂ नहीं ली जाती।",
  "q5":"अंकुरित बीज {c} mL CO₂ छोड़ता है और {o} mL O₂ लेता है। RQ ज्ञात कीजिए और बताइए कि वह किस भोजन का श्वसन कर रहा है।",
  "s5a":"RQ = निकली CO₂ ÷ ली गई O₂",
  "a5":"RQ = {r}: {f}",
  "f.carb":"कार्बोहाइड्रेट (RQ = 1)",
  "f.fat":"वसा (RQ लगभग 0.7)",
  "f.prot":"प्रोटीन (RQ लगभग 0.9)",
  "q6":"{n} ग्लूकोज़ अणु ग्लाइकोलाइसिस से गुज़रते हैं। कितने ए.टी.पी. खर्च होते हैं, कितने बनते हैं, और ए.टी.पी. व N⁠A⁠D⁠H का शुद्ध लाभ कितना है?",
  "s6a":"हर ग्लूकोज़ 2 ए.टी.पी. खर्च करता है और 4 ए.टी.पी. व 2 N⁠A⁠D⁠H बनाता है",
  "a6":"{u} खर्च, {m} बने: शुद्ध {a} ए.टी.पी. + {h} N⁠A⁠D⁠H",
  "name":"कोशिकीय श्वसन: ग्लाइकोलिसिस और क्रेब्स चक्र (एटीपी लब्धि)",
  "fsub":"प्रति ग्लूकोज़: ग्लाइकोलिसिस 2 ATP + 2 एनएडीएच; संयोजी अभिक्रिया 2 एनएडीएच; क्रेब्स चक्र 2 ATP + 6 एनएडीएच + 2 एफएडीएच₂; इलेक्ट्रॉन परिवहन तंत्र इन्हें ATP में बदलता है",
  "idea":"ग्लाइकोलिसिस कोशिकाद्रव्य में ग्लूकोज़ को दो पाइरुवेट में तोड़ता है और थोड़ा ATP बनाता है। ऑक्सीजन होने पर पाइरुवेट माइटोकॉन्ड्रिया में जाता है: संयोजी अभिक्रिया और क्रेब्स (साइट्रिक अम्ल) चक्र CO₂ छोड़ते हैं और एनएडीएच व एफएडीएच₂ भरते हैं; इलेक्ट्रॉन परिवहन तंत्र ऑक्सीजन के साथ इनसे अधिकांश ATP बनाता है। ऑक्सीजन के बिना कोशिकाएँ ग्लाइकोलिसिस पर ही रुक जाती हैं (2 ATP)।",
  "p.g":"ग्लूकोज़ अणु","p.ox":"ऑक्सीजन से टूटने वाला भाग","p.y":"प्रति एनएडीएच · एफएडीएच₂ ATP",
  "ex.sprint":"🏃 धावक की पेशी कोशिकाएँ","ex.bread":"🍞 ब्रेड के आटे में यीस्ट","ex.heart":"❤️ माइटोकॉन्ड्रिया से भरी हृदय पेशी","ex.brain":"🧠 परीक्षा के समय मस्तिष्क",
  "sprint.fer":"लैक्टिक अम्ल","bread.fer":"एथेनॉल + CO₂","heart.fer":"लैक्टिक अम्ल","brain.fer":"लैक्टिक अम्ल",
  "v.A":"ऑक्सीजन से प्रति ग्लूकोज़ ATP","v.atp":"बना ATP","v.turns":"क्रेब्स चक्र के चक्कर","v.co2":"बनी CO₂ · लगी O₂","v.eff":"ATP में संचित ऊर्जा",
  "t1":"{g} ग्लूकोज़, {ox} % ऑक्सीजन से टूटे: कोशिका लगभग {atp} ATP बनाती है; बाकी ग्लाइकोलिसिस के बाद {fer} ({n} अणु) बन जाता है।",
  "t2":"ऑक्सीजन होने पर हर ग्लूकोज़ देता है 2 ATP (ग्लाइकोलिसिस) + 2 ATP (क्रेब्स) + 10 एनएडीएच × {a} + 2 एफएडीएच₂ × {b} = {A} ATP। ऑक्सीजन के बिना केवल 2।",
  "t3.sprint":"100 m दौड़ में पेशियों को ATP ऑक्सीजन पहुँचने से तेज़ चाहिए, इसलिए कुछ ग्लूकोज़ ग्लाइकोलिसिस पर रुकता है और लैक्टिक अम्ल जमा होता है; दौड़ के बाद तेज़ साँसें उसे हटाने के लिए ऑक्सीजन देती हैं।",
  "t3.bread":"आटे में यीस्ट जल्दी ऑक्सीजन ख़त्म कर किण्वन करता है: ग्लाइकोलिसिस से 2 ATP मिलते हैं और किण्वन की CO₂ ब्रेड को फुलाती है; एथेनॉल ओवन में उड़ जाता है।",
  "t3.heart":"हृदय पेशी कभी आराम नहीं करती, इसलिए वह लगभग पूरी तरह वायवीय श्वसन पर निर्भर है: हर हृदय पेशी कोशिका का लगभग एक-तिहाई भाग माइटोकॉन्ड्रिया होते हैं।",
  "t3.brain":"मस्तिष्क शरीर के द्रव्यमान का केवल लगभग 2 % है, पर शरीर की लगभग 20 % ऊर्जा लेता है, मुख्यतः रोज़ लगभग 120 g ग्लूकोज़ से, जो ऑक्सीजन के साथ जलता है।",
  "t4":"यहाँ ग्लूकोज़ की ऊर्जा का केवल लगभग {e} % ATP में संचित होता है; बाकी शरीर को गर्म रखता है। पूछिए: जब हर ग्लूकोज़ ऑक्सीजन से {A} ATP दे सकता है, तो व्यायाम के बाद हम तेज़ साँस क्यों लेते हैं?",
  "c.set.sprint":"खेल मैदान: धावक","c.set.bread":"रसोई: ब्रेड का आटा","c.set.heart":"अस्पताल: हृदय मॉनिटर","c.set.brain":"विद्यालय: परीक्षा",
  "c.cyto":"कोशिकाद्रव्य","c.gly":"ग्लाइकोलिसिस","c.pyr":"2 पाइरुवेट","c.noo2":"ऑक्सीजन नहीं","c.mito":"माइटोकॉन्ड्रिया","c.link":"संयोजी अभिक्रिया","c.acetyl":"एसीटिल समूह",
  "c.krebs":"क्रेब्स चक्र","c.nadh":"एनएडीएच","c.fadh":"एफएडीएच₂","c.etc":"इलेक्ट्रॉन परिवहन तंत्र","c.atp":"बना ATP: {x}","c.per":"प्रति ग्लूकोज़ {A} ATP ({y})",
  "q1":"बोर्ड पर: {g} ग्लूकोज़ अणु, {ox} % ऑक्सीजन से टूटते हैं (हर एक {A} ATP), बाकी किण्वन से (हर एक 2 ATP)। कितना ATP बनता है?",
  "s1a":"वायवीय: {g} × {f} = {ga} ग्लूकोज़; ऑक्सीजन के बिना: {gn}",
  "a1":"{x} ATP",
  "q2":"ऑक्सीजन से टूटे एक ग्लूकोज़ का ATP गिनिए, यदि हर एनएडीएच {a} ATP और हर एफएडीएच₂ {b} ATP देता है।",
  "s2a":"ग्लाइकोलिसिस और क्रेब्स सीधे 4 ATP देते हैं; 10 एनएडीएच और 2 एफएडीएच₂ बनते हैं",
  "a2":"प्रति ग्लूकोज़ {A} ATP",
  "q3":"{n} ग्लूकोज़ अणु ऑक्सीजन से पूरी तरह टूटते हैं। क्रेब्स चक्र कितने चक्कर लगाता है, और कितनी CO₂ निकलती है?",
  "s3a":"हर ग्लूकोज़ से 2 पाइरुवेट, इसलिए 2 चक्कर: {n} × 2 = {t}",
  "s3b":"CO₂: संयोजी अभिक्रिया {l} + क्रेब्स चक्र {k} = {c}",
  "a3":"{t} चक्कर; {c} CO₂",
  "q4":"एक पेशी को {x} ATP चाहिए। ऑक्सीजन के साथ (हर एक 38 ATP) और बिना ऑक्सीजन (हर एक 2 ATP) वह कितने ग्लूकोज़ अणु लेगी?",
  "s4a":"ऑक्सीजन के साथ: {x} ÷ 38 = {a}",
  "s4b":"ऑक्सीजन के बिना: {x} ÷ 2 = {b}",
  "a4":"ऑक्सीजन के साथ {a} ग्लूकोज़; बिना ऑक्सीजन {b}"
 },
 te:{
   "sw.ox0":"వేటికీ ఆక్సిజన్ అందదు","sw.ox100":"అన్నింటికీ ఆక్సిజన్ అందుతుంది","sw.oxOnly":"{ox} % కు మాత్రమే ఆక్సిజన్ అందుతుంది","sw.oxPct":"{ox} % కు ఆక్సిజన్ అందుతుంది","sw.ex.sprint1":"ఒక స్ప్రింటర్ కాలి కండర కణాలు {g} గ్లూకోజ్ (చక్కెర) అణువును విడగొడతాయి; సమయానికి {oxs}.","sw.ex.sprintN":"ఒక స్ప్రింటర్ కాలి కండర కణాలు {g} గ్లూకోజ్ (చక్కెర) అణువులను విడగొడతాయి; సమయానికి {oxs}.","sw.ex.bread1":"బ్రెడ్ పిండిలోని ఈస్ట్ {g} గ్లూకోజ్ (చక్కెర) అణువును విడగొడుతుంది; {oxs}.","sw.ex.breadN":"బ్రెడ్ పిండిలోని ఈస్ట్ {g} గ్లూకోజ్ (చక్కెర) అణువులను విడగొడుతుంది; {oxs}.","sw.ex.heart1":"గుండె కండర కణాలు {g} గ్లూకోజ్ (చక్కెర) అణువును విడగొడతాయి; {oxs}.","sw.ex.heartN":"గుండె కండర కణాలు {g} గ్లూకోజ్ (చక్కెర) అణువులను విడగొడతాయి; {oxs}.","sw.ex.brain1":"పరీక్ష సమయంలో మెదడు కణాలు {g} గ్లూకోజ్ (చక్కెర) అణువును విడగొడతాయి; {oxs}.","sw.ex.brainN":"పరీక్ష సమయంలో మెదడు కణాలు {g} గ్లూకోజ్ (చక్కెర) అణువులను విడగొడతాయి; {oxs}.","sw.atp38":"కణాలు చక్కెరను <b>ATP</b> (కణం ఖర్చు చేయగల చిన్న శక్తి పొట్లాలు) గా మారుస్తాయి. ఆక్సిజన్ లేకుండా ఒక గ్లూకోజ్ 2 ATP మాత్రమే ఇస్తుంది. ఆక్సిజన్‌తో అది మైటోకాండ్రియాలో (కణపు విద్యుత్ కేంద్రాలు) <b>క్రెబ్స్ వలయం</b> గుండా వెళ్లి {A} ATP ఇస్తుంది (పాఠ్యపుస్తక లెక్క).","sw.atpReal":"కణాలు చక్కెరను <b>ATP</b> (కణం ఖర్చు చేయగల చిన్న శక్తి పొట్లాలు) గా మారుస్తాయి. ఆక్సిజన్ లేకుండా ఒక గ్లూకోజ్ 2 ATP మాత్రమే ఇస్తుంది. ఆక్సిజన్‌తో అది మైటోకాండ్రియాలో (కణపు విద్యుత్ కేంద్రాలు) <b>క్రెబ్స్ వలయం</b> గుండా వెళ్లి {A} ATP ఇస్తుంది (నిజమైన కొలతలకు దగ్గరగా).","sw.all":"మొత్తం {g} గ్లూకోజ్‌లకూ ఆక్సిజన్ అందుతుంది: {g} × {A} = <b>{atp} ATP</b>.","sw.none":"అసలు ఆక్సిజన్ లేదు: {g} × 2 = <b>{atp} ATP</b> మాత్రమే.","sw.mixAvg":"సగటున, ఆక్సిజన్‌తో: {ga} గ్లూకోజ్ × {A} = {gaA} ATP. ఆక్సిజన్ లేకుండా: {gn} గ్లూకోజ్ × 2 = {gn2} ATP. మొత్తం: <b>{atp} ATP</b>.","sw.mix":"ఆక్సిజన్‌తో: {ga} గ్లూకోజ్ × {A} = {gaA} ATP. ఆక్సిజన్ లేకుండా: {gn} గ్లూకోజ్ × 2 = {gn2} ATP. మొత్తం: <b>{atp} ATP</b>.","sw.noLeft":"కిణ్వనానికి గ్లూకోజ్ ఏమీ మిగలదు, కాబట్టి లాక్టిక్ ఆమ్లం లాంటిది ఏమీ పేరుకోదు.","sw.lfBread":"ఆక్సిజన్ లేని భాగం {f} ఇథనాల్ (ఆల్కహాల్) అణువులు, {f} CO₂ అణువులు వదులుతుంది. CO₂ బుడగలు పిండిని పొంగిస్తాయి.","sw.lfSprint":"ఆక్సిజన్ లేని భాగం {f} లాక్టిక్ ఆమ్ల అణువులు వదులుతుంది. కండరాలు అలసినట్లు అనిపించడానికి లాక్టిక్ ఆమ్లం ఒక కారణం.","sw.lfOther":"ఆక్సిజన్ లేని భాగం {f} లాక్టిక్ ఆమ్ల అణువులు వదులుతుంది. అదే చక్కెర నుంచి ఆక్సిజన్ చాలా ఎక్కువ శక్తిని ఇస్తుంది.","sw.tryDown":"ప్రయత్నించు: \"ఆక్సిజన్‌తో విడిపోయే భాగం\" ను 0 % కి తగ్గించి, ఎరుపు ఆక్సిజన్ లేని వైపు నిండుతుంటే ATP లెక్క పడిపోవడం చూడు.","sw.tryUp":"ప్రయత్నించు: \"ఆక్సిజన్‌తో విడిపోయే భాగం\" ను 100 % కి పెంచి, ఎరుపు ఆక్సిజన్ లేని వైపు ఖాళీ అవుతుంటే ATP లెక్క ఎగరడం చూడు.",
  "t5":"గ్లైకాలిసిస్ (ఈ.ఎం.పి. పథం, కణద్రవ్యంలో, 10 చర్యలు): గ్లూకోజ్ → గ్లూకోజ్-6-ఫాస్ఫేట్ (ఏ.టి.పి. వ్యయం) → ఫ్రక్టోజ్-6-ఫాస్ఫేట్ → ఫ్రక్టోజ్-1,6-బిస్‌ఫాస్ఫేట్ (ఏ.టి.పి. వ్యయం) → 2 ట్రయోజ్ ఫాస్ఫేట్‌లు → 2 × 1,3-బిస్‌ఫాస్ఫోగ్లిసరేట్ (N⁠A⁠D⁠H ఏర్పడుతుంది) → 3-ఫాస్ఫోగ్లిసరేట్ (ఏ.టి.పి. ఏర్పడుతుంది) → ఫాస్ఫోఈనాల్ పైరువేట్ → పైరువేట్ (ఏ.టి.పి. ఏర్పడుతుంది). ప్రతి గ్లూకోజ్‌కు: 2 ఏ.టి.పి. వ్యయం, 4 ఏర్పడతాయి: నికరం 2 ఏ.టి.పి. + 2 N⁠A⁠D⁠H.",
  "t6":"శ్వాసక్రియ ఉభయ ధర్మ పథం: ఇది ఆహారాన్ని విచ్ఛిన్నం చేస్తుంది (విచ్ఛిన్న క్రియ), కానీ దాని మధ్యస్థాలు నిర్మాణానికి (నిర్మాణ క్రియ) కూడా వాడబడతాయి: ఎసిటైల్ Co⁠A → కొవ్వు ఆమ్లాలు, α-కీటోగ్లుటరేట్, పైరువేట్ → అమైనో ఆమ్లాలు. శ్వాసక్రియా గుణకం RQ = విడుదలైన CO₂ ఘనపరిమాణం ÷ వాడిన O₂ ఘనపరిమాణం: పిండిపదార్థాలు 1, కొవ్వులు సుమారు 0.7, ప్రోటీన్లు సుమారు 0.9; అవాయు శ్వాసక్రియలో O₂ వాడబడదు.",
  "q5":"మొలకెత్తే విత్తనం {c} mL CO₂ విడుదల చేసి {o} mL O₂ తీసుకుంటుంది. RQ కనుక్కొని అది ఏ ఆహారాన్ని శ్వాసిస్తోందో చెప్పండి.",
  "s5a":"RQ = విడుదలైన CO₂ ÷ వాడిన O₂",
  "a5":"RQ = {r}: {f}",
  "f.carb":"పిండిపదార్థం (RQ = 1)",
  "f.fat":"కొవ్వు (RQ సుమారు 0.7)",
  "f.prot":"ప్రోటీన్ (RQ సుమారు 0.9)",
  "q6":"{n} గ్లూకోజ్ అణువులు గ్లైకాలిసిస్ గుండా వెళ్తాయి. ఎన్ని ఏ.టి.పి. వ్యయమవుతాయి, ఎన్ని ఏర్పడతాయి, ఏ.టి.పి., N⁠A⁠D⁠H నికర లాభం ఎంత?",
  "s6a":"ప్రతి గ్లూకోజ్ 2 ఏ.టి.పి. వ్యయం చేసి 4 ఏ.టి.పి., 2 N⁠A⁠D⁠H ఏర్పరుస్తుంది",
  "a6":"{u} వ్యయం, {m} ఏర్పడ్డాయి: నికరం {a} ఏ.టి.పి. + {h} N⁠A⁠D⁠H",
  "name":"కణ శ్వాసక్రియ: గ్లైకాలిసిస్, క్రెబ్స్ వలయం (ఏటీపీ దిగుబడి)",
  "fsub":"ప్రతి గ్లూకోజ్‌కు: గ్లైకాలిసిస్ 2 ATP + 2 ఎన్ఏడీహెచ్; అనుసంధాన చర్య 2 ఎన్ఏడీహెచ్; క్రెబ్స్ వలయం 2 ATP + 6 ఎన్ఏడీహెచ్ + 2 ఎఫ్ఏడీహెచ్₂; ఎలక్ట్రాన్ రవాణా వ్యవస్థ వీటిని ATP గా మారుస్తుంది",
  "idea":"గ్లైకాలిసిస్ కణద్రవ్యంలో గ్లూకోజ్‌ను రెండు పైరువేట్‌లుగా విడగొట్టి కొద్దిగా ATP తయారుచేస్తుంది. ఆక్సిజన్ ఉంటే పైరువేట్ మైటోకాండ్రియాలోకి వెళ్తుంది: అనుసంధాన చర్య, క్రెబ్స్ (సిట్రిక్ ఆమ్ల) వలయం CO₂ ను విడుదల చేసి ఎన్ఏడీహెచ్, ఎఫ్ఏడీహెచ్₂ ను నింపుతాయి; ఎలక్ట్రాన్ రవాణా వ్యవస్థ ఆక్సిజన్‌తో వీటి నుండి ఎక్కువ ATP తయారుచేస్తుంది. ఆక్సిజన్ లేకపోతే కణాలు గ్లైకాలిసిస్ వద్దే ఆగుతాయి (2 ATP).",
  "p.g":"గ్లూకోజ్ అణువులు","p.ox":"ఆక్సిజన్‌తో విడిపోయే భాగం","p.y":"ప్రతి ఎన్ఏడీహెచ్ · ఎఫ్ఏడీహెచ్₂ కు ATP",
  "ex.sprint":"🏃 పరుగు వీరుడి కండర కణాలు","ex.bread":"🍞 రొట్టె పిండిలో ఈస్ట్","ex.heart":"❤️ మైటోకాండ్రియాతో నిండిన గుండె కండరం","ex.brain":"🧠 పరీక్ష సమయంలో మెదడు",
  "sprint.fer":"లాక్టిక్ ఆమ్లం","bread.fer":"ఇథనాల్ + CO₂","heart.fer":"లాక్టిక్ ఆమ్లం","brain.fer":"లాక్టిక్ ఆమ్లం",
  "v.A":"ఆక్సిజన్‌తో ప్రతి గ్లూకోజ్‌కు ATP","v.atp":"తయారైన ATP","v.turns":"క్రెబ్స్ వలయ ఆవృత్తాలు","v.co2":"ఏర్పడిన CO₂ · వాడిన O₂","v.eff":"ATP గా నిల్వైన శక్తి",
  "t1":"{g} గ్లూకోజ్, {ox} % ఆక్సిజన్‌తో విడిపోతాయి: కణం సుమారు {atp} ATP తయారుచేస్తుంది; మిగతాది గ్లైకాలిసిస్ తర్వాత {fer} ({n} అణువులు) గా మారుతుంది.",
  "t2":"ఆక్సిజన్ ఉంటే ప్రతి గ్లూకోజ్ 2 ATP (గ్లైకాలిసిస్) + 2 ATP (క్రెబ్స్) + 10 ఎన్ఏడీహెచ్ × {a} + 2 ఎఫ్ఏడీహెచ్₂ × {b} = {A} ATP ఇస్తుంది. ఆక్సిజన్ లేకుంటే 2 మాత్రమే.",
  "t3.sprint":"100 m పరుగులో కండరాలకు ఆక్సిజన్ అందే దానికంటే వేగంగా ATP కావాలి; కొంత గ్లూకోజ్ గ్లైకాలిసిస్ వద్దే ఆగి లాక్టిక్ ఆమ్లం పేరుకుంటుంది. పరుగు తర్వాత వేగంగా శ్వాసించడం దాన్ని తొలగించడానికి ఆక్సిజన్ ఇస్తుంది.",
  "t3.bread":"పిండిలోని ఈస్ట్ త్వరగా ఆక్సిజన్‌ను వాడేసి కిణ్వనం చేస్తుంది: గ్లైకాలిసిస్ 2 ATP ఇస్తుంది, కిణ్వనంలో వచ్చిన CO₂ రొట్టెను పొంగిస్తుంది; ఇథనాల్ పొయ్యిలో ఆవిరైపోతుంది.",
  "t3.heart":"గుండె కండరం ఎప్పుడూ విశ్రాంతి తీసుకోదు, కాబట్టి దాదాపు పూర్తిగా వాయుసహిత శ్వాసక్రియపై ఆధారపడుతుంది: ప్రతి గుండె కండర కణంలో సుమారు మూడో వంతు మైటోకాండ్రియాయే.",
  "t3.brain":"మెదడు శరీర ద్రవ్యరాశిలో సుమారు 2 % మాత్రమే, కానీ శరీర శక్తిలో సుమారు 20 % వాడుతుంది; ఎక్కువగా రోజుకు సుమారు 120 g గ్లూకోజ్ నుండి, ఆక్సిజన్‌తో మండించి.",
  "t4":"ఇక్కడ గ్లూకోజ్ శక్తిలో సుమారు {e} % మాత్రమే ATP గా నిల్వ అవుతుంది; మిగతాది శరీరాన్ని వెచ్చగా ఉంచుతుంది. అడగండి: ప్రతి గ్లూకోజ్ ఆక్సిజన్‌తో {A} ATP ఇవ్వగలిగితే, వ్యాయామం తర్వాత మనం ఎందుకు గట్టిగా శ్వాసిస్తాం?",
  "c.set.sprint":"క్రీడా మైదానం: పరుగు","c.set.bread":"వంటగది: రొట్టె పిండి","c.set.heart":"ఆసుపత్రి: గుండె మానిటర్","c.set.brain":"పాఠశాల: పరీక్ష",
  "c.cyto":"కణద్రవ్యం","c.gly":"గ్లైకాలిసిస్","c.pyr":"2 పైరువేట్","c.noo2":"ఆక్సిజన్ లేదు","c.mito":"మైటోకాండ్రియా","c.link":"అనుసంధాన చర్య","c.acetyl":"ఎసిటైల్ సమూహం",
  "c.krebs":"క్రెబ్స్ వలయం","c.nadh":"ఎన్ఏడీహెచ్","c.fadh":"ఎఫ్ఏడీహెచ్₂","c.etc":"ఎలక్ట్రాన్ రవాణా వ్యవస్థ","c.atp":"తయారైన ATP: {x}","c.per":"ప్రతి గ్లూకోజ్‌కు {A} ATP ({y})",
  "q1":"బోర్డుపై: {g} గ్లూకోజ్ అణువులు, {ox} % ఆక్సిజన్‌తో (ఒక్కోటి {A} ATP), మిగతావి కిణ్వనంతో (ఒక్కోటి 2 ATP) విడిపోతాయి. ఎంత ATP తయారవుతుంది?",
  "s1a":"వాయుసహితం: {g} × {f} = {ga} గ్లూకోజ్; ఆక్సిజన్ లేకుండా: {gn}",
  "a1":"{x} ATP",
  "q2":"ప్రతి ఎన్ఏడీహెచ్ {a} ATP, ప్రతి ఎఫ్ఏడీహెచ్₂ {b} ATP ఇస్తే, ఆక్సిజన్‌తో విడిపోయిన ఒక గ్లూకోజ్ ATP ను లెక్కించండి.",
  "s2a":"గ్లైకాలిసిస్, క్రెబ్స్ నేరుగా 4 ATP ఇస్తాయి; 10 ఎన్ఏడీహెచ్, 2 ఎఫ్ఏడీహెచ్₂ ఏర్పడతాయి",
  "a2":"ప్రతి గ్లూకోజ్‌కు {A} ATP",
  "q3":"{n} గ్లూకోజ్ అణువులు ఆక్సిజన్‌తో పూర్తిగా విడిపోతాయి. క్రెబ్స్ వలయం ఎన్ని ఆవృత్తాలు, ఎన్ని CO₂ విడుదలవుతాయి?",
  "s3a":"ప్రతి గ్లూకోజ్ 2 పైరువేట్ ఇస్తుంది, కాబట్టి 2 ఆవృత్తాలు: {n} × 2 = {t}",
  "s3b":"CO₂: అనుసంధాన చర్య {l} + క్రెబ్స్ వలయం {k} = {c}",
  "a3":"{t} ఆవృత్తాలు; {c} CO₂",
  "q4":"ఒక కండరానికి {x} ATP కావాలి. ఆక్సిజన్‌తో (ఒక్కోటి 38 ATP), ఆక్సిజన్ లేకుండా (ఒక్కోటి 2 ATP) అది ఎన్ని గ్లూకోజ్ అణువులు వాడుతుంది?",
  "s4a":"ఆక్సిజన్‌తో: {x} ÷ 38 = {a}",
  "s4b":"ఆక్సిజన్ లేకుండా: {x} ÷ 2 = {b}",
  "a4":"ఆక్సిజన్‌తో {a} గ్లూకోజ్; లేకుండా {b}"
 },
 ta:{
   "sw.ox0":"எதற்கும் ஆக்சிஜன் கிடைப்பதில்லை","sw.ox100":"அனைத்துக்கும் ஆக்சிஜன் கிடைக்கிறது","sw.oxOnly":"{ox} % க்கு மட்டுமே ஆக்சிஜன் கிடைக்கிறது","sw.oxPct":"{ox} % க்கு ஆக்சிஜன் கிடைக்கிறது","sw.ex.sprint1":"ஒரு ஓட்டப்பந்தய வீராங்கனையின் கால் தசைச் செல்கள் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறை உடைக்கின்றன; உரிய நேரத்தில் {oxs}.","sw.ex.sprintN":"ஒரு ஓட்டப்பந்தய வீராங்கனையின் கால் தசைச் செல்கள் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறுகளை உடைக்கின்றன; உரிய நேரத்தில் {oxs}.","sw.ex.bread1":"ரொட்டி மாவிலுள்ள ஈஸ்ட் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறை உடைக்கிறது; {oxs}.","sw.ex.breadN":"ரொட்டி மாவிலுள்ள ஈஸ்ட் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறுகளை உடைக்கிறது; {oxs}.","sw.ex.heart1":"இதயத் தசைச் செல்கள் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறை உடைக்கின்றன; {oxs}.","sw.ex.heartN":"இதயத் தசைச் செல்கள் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறுகளை உடைக்கின்றன; {oxs}.","sw.ex.brain1":"தேர்வின்போது மூளைச் செல்கள் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறை உடைக்கின்றன; {oxs}.","sw.ex.brainN":"தேர்வின்போது மூளைச் செல்கள் {g} குளுக்கோஸ் (சர்க்கரை) மூலக்கூறுகளை உடைக்கின்றன; {oxs}.","sw.atp38":"செல்கள் சர்க்கரையை <b>ATP</b> (செல் செலவிடக்கூடிய சிறு ஆற்றல் பொட்டலங்கள்) ஆக மாற்றுகின்றன. ஆக்சிஜன் இல்லாமல் ஒரு குளுக்கோஸ் 2 ATP மட்டுமே தருகிறது. ஆக்சிஜனுடன் அது மைட்டோகாண்ட்ரியாவில் (செல்லின் மின் நிலையங்கள்) <b>கிரெப்ஸ் சுழற்சி</b> வழியே சென்று {A} ATP தருகிறது (பாடநூல் கணக்கு).","sw.atpReal":"செல்கள் சர்க்கரையை <b>ATP</b> (செல் செலவிடக்கூடிய சிறு ஆற்றல் பொட்டலங்கள்) ஆக மாற்றுகின்றன. ஆக்சிஜன் இல்லாமல் ஒரு குளுக்கோஸ் 2 ATP மட்டுமே தருகிறது. ஆக்சிஜனுடன் அது மைட்டோகாண்ட்ரியாவில் (செல்லின் மின் நிலையங்கள்) <b>கிரெப்ஸ் சுழற்சி</b> வழியே சென்று {A} ATP தருகிறது (உண்மையான அளவீடுகளுக்கு நெருக்கமானது).","sw.all":"அனைத்து {g} குளுக்கோஸுக்கும் ஆக்சிஜன் கிடைக்கிறது: {g} × {A} = <b>{atp} ATP</b>.","sw.none":"ஆக்சிஜனே இல்லை: {g} × 2 = <b>{atp} ATP</b> மட்டுமே.","sw.mixAvg":"சராசரியாக, ஆக்சிஜனுடன்: {ga} குளுக்கோஸ் × {A} = {gaA} ATP. ஆக்சிஜன் இல்லாமல்: {gn} குளுக்கோஸ் × 2 = {gn2} ATP. மொத்தம்: <b>{atp} ATP</b>.","sw.mix":"ஆக்சிஜனுடன்: {ga} குளுக்கோஸ் × {A} = {gaA} ATP. ஆக்சிஜன் இல்லாமல்: {gn} குளுக்கோஸ் × 2 = {gn2} ATP. மொத்தம்: <b>{atp} ATP</b>.","sw.noLeft":"நொதித்தலுக்குக் குளுக்கோஸ் எதுவும் மீதமில்லை, எனவே லாக்டிக் அமிலம் போன்றது எதுவும் சேர்வதில்லை.","sw.lfBread":"ஆக்சிஜன் இல்லாத பகுதி {f} எத்தனால் (ஆல்கஹால்) மூலக்கூறுகளையும் {f} CO₂ மூலக்கூறுகளையும் விடுகிறது. CO₂ குமிழிகள் மாவைப் பொங்கச் செய்கின்றன.","sw.lfSprint":"ஆக்சிஜன் இல்லாத பகுதி {f} லாக்டிக் அமில மூலக்கூறுகளை விடுகிறது. தசைகள் களைப்பாக உணர லாக்டிக் அமிலம் ஒரு காரணம்.","sw.lfOther":"ஆக்சிஜன் இல்லாத பகுதி {f} லாக்டிக் அமில மூலக்கூறுகளை விடுகிறது. அதே சர்க்கரையிலிருந்து ஆக்சிஜன் மிக அதிக ஆற்றலைத் தருகிறது.","sw.tryDown":"முயன்று பார்: \"ஆக்சிஜனுடன் உடையும் பங்கு\" ஐ 0 % வரை குறைத்து, சிவப்பு ஆக்சிஜன் இல்லாத பக்கம் நிரம்பும்போது ATP எண்ணிக்கை குறைவதைப் பார்.","sw.tryUp":"முயன்று பார்: \"ஆக்சிஜனுடன் உடையும் பங்கு\" ஐ 100 % வரை கூட்டி, சிவப்பு ஆக்சிஜன் இல்லாத பக்கம் காலியாகும்போது ATP எண்ணிக்கை தாவுவதைப் பார்.",
  "t5":"கிளைக்காலிசிஸ் (ஈ.எம்.பி. வழி, சைட்டோபிளாசத்தில், 10 படிகள்): குளுக்கோஸ் → குளுக்கோஸ்-6-பாஸ்பேட் (ஏ.டி.பி. செலவு) → ஃப்ரக்டோஸ்-6-பாஸ்பேட் → ஃப்ரக்டோஸ்-1,6-பிஸ்பாஸ்பேட் (ஏ.டி.பி. செலவு) → 2 டிரையோஸ் பாஸ்பேட்டுகள் → 2 × 1,3-பிஸ்பாஸ்போகிளிசரேட் (N⁠A⁠D⁠H உருவாகிறது) → 3-பாஸ்போகிளிசரேட் (ஏ.டி.பி. உருவாகிறது) → பாஸ்போஈனால் பைருவேட் → பைருவேட் (ஏ.டி.பி. உருவாகிறது). ஒரு குளுக்கோஸுக்கு: 2 ஏ.டி.பி. செலவு, 4 உருவாகும்: நிகரம் 2 ஏ.டி.பி. + 2 N⁠A⁠D⁠H.",
  "t6":"சுவாசம் இருவழிச் செயல்பாட்டுப் பாதை: உணவைச் சிதைக்கிறது (சிதைமாற்றம்), ஆனால் அதன் இடைநிலைப் பொருள்கள் கட்டமைக்கவும் (வளர்மாற்றம்) பயன்படுகின்றன: அசிட்டைல் Co⁠A → கொழுப்பு அமிலங்கள், α-கீட்டோகுளுட்டரேட், பைருவேட் → அமினோ அமிலங்கள். சுவாச ஈவு RQ = வெளியான CO₂ கனஅளவு ÷ பயன்படுத்திய O₂ கனஅளவு: கார்போஹைட்ரேட் 1, கொழுப்பு சுமார் 0.7, புரதம் சுமார் 0.9; காற்றில்லா சுவாசத்தில் O₂ பயன்படுவதில்லை.",
  "q5":"முளைக்கும் விதை {c} mL CO₂ வெளியிட்டு {o} mL O₂ எடுத்துக்கொள்கிறது. RQ ஐக் கண்டு அது எந்த உணவைச் சுவாசிக்கிறது எனக் கூறுக.",
  "s5a":"RQ = வெளியான CO₂ ÷ பயன்பட்ட O₂",
  "a5":"RQ = {r}: {f}",
  "f.carb":"கார்போஹைட்ரேட் (RQ = 1)",
  "f.fat":"கொழுப்பு (RQ சுமார் 0.7)",
  "f.prot":"புரதம் (RQ சுமார் 0.9)",
  "q6":"{n} குளுக்கோஸ் மூலக்கூறுகள் கிளைக்காலிசிஸ் வழியே செல்கின்றன. எத்தனை ஏ.டி.பி. செலவாகின்றன, எத்தனை உருவாகின்றன, ஏ.டி.பி., N⁠A⁠D⁠H நிகர ஆதாயம் என்ன?",
  "s6a":"ஒவ்வொரு குளுக்கோஸும் 2 ஏ.டி.பி. செலவழித்து 4 ஏ.டி.பி., 2 N⁠A⁠D⁠H உருவாக்குகிறது",
  "a6":"{u} செலவு, {m} உருவானவை: நிகரம் {a} ஏ.டி.பி. + {h} N⁠A⁠D⁠H",
  "name":"செல் சுவாசம்: கிளைக்காலிசிஸ், கிரெப்ஸ் சுழற்சி (ஏடிபி விளைச்சல்)",
  "fsub":"ஒரு குளுக்கோஸுக்கு: கிளைக்காலிசிஸ் 2 ATP + 2 என்ஏடிஹெச்; இணைப்பு வினை 2 என்ஏடிஹெச்; கிரெப்ஸ் சுழற்சி 2 ATP + 6 என்ஏடிஹெச் + 2 எஃப்ஏடிஹெச்₂; எலக்ட்ரான் கடத்து சங்கிலி இவற்றை ATP ஆக மாற்றுகிறது",
  "idea":"கிளைக்காலிசிஸ் சைட்டோபிளாசத்தில் குளுக்கோஸை இரண்டு பைருவேட்டுகளாக உடைத்துச் சிறிது ATP உருவாக்குகிறது. ஆக்சிஜன் இருந்தால் பைருவேட் மைட்டோகாண்ட்ரியாவுக்குள் செல்கிறது: இணைப்பு வினையும் கிரெப்ஸ் (சிட்ரிக் அமில) சுழற்சியும் CO₂ ஐ வெளியிட்டு என்ஏடிஹெச், எஃப்ஏடிஹெச்₂ ஐ நிரப்புகின்றன; எலக்ட்ரான் கடத்து சங்கிலி ஆக்சிஜனுடன் இவற்றிலிருந்து பெரும்பாலான ATP ஐ உருவாக்குகிறது. ஆக்சிஜன் இல்லையெனில் செல்கள் கிளைக்காலிசிஸுடன் நின்றுவிடும் (2 ATP).",
  "p.g":"குளுக்கோஸ் மூலக்கூறுகள்","p.ox":"ஆக்சிஜனுடன் உடையும் பங்கு","p.y":"ஒரு என்ஏடிஹெச் · எஃப்ஏடிஹெச்₂ க்கு ATP",
  "ex.sprint":"🏃 ஓட்டவீரரின் தசைச் செல்கள்","ex.bread":"🍞 ரொட்டி மாவில் ஈஸ்ட்","ex.heart":"❤️ மைட்டோகாண்ட்ரியா நிறைந்த இதயத் தசை","ex.brain":"🧠 தேர்வின்போது மூளை",
  "sprint.fer":"லாக்டிக் அமிலம்","bread.fer":"எத்தனால் + CO₂","heart.fer":"லாக்டிக் அமிலம்","brain.fer":"லாக்டிக் அமிலம்",
  "v.A":"ஆக்சிஜனுடன் ஒரு குளுக்கோஸுக்கு ATP","v.atp":"உருவான ATP","v.turns":"கிரெப்ஸ் சுழற்சிச் சுற்றுகள்","v.co2":"உருவான CO₂ · பயன்பட்ட O₂","v.eff":"ATP ஆகச் சேமித்த ஆற்றல்",
  "t1":"{g} குளுக்கோஸ், {ox} % ஆக்சிஜனுடன் உடைகின்றன: செல் சுமார் {atp} ATP உருவாக்குகிறது; மீதி கிளைக்காலிசிஸுக்குப் பின் {fer} ({n} மூலக்கூறுகள்) ஆகிறது.",
  "t2":"ஆக்சிஜன் இருந்தால் ஒவ்வொரு குளுக்கோஸும் 2 ATP (கிளைக்காலிசிஸ்) + 2 ATP (கிரெப்ஸ்) + 10 என்ஏடிஹெச் × {a} + 2 எஃப்ஏடிஹெச்₂ × {b} = {A} ATP தருகிறது. ஆக்சிஜன் இல்லையெனில் 2 மட்டுமே.",
  "t3.sprint":"100 m ஓட்டத்தில் ஆக்சிஜன் வருவதைவிட வேகமாகத் தசைகளுக்கு ATP தேவை; சிறிது குளுக்கோஸ் கிளைக்காலிசிஸுடன் நின்று லாக்டிக் அமிலம் சேர்கிறது. ஓட்டத்துக்குப் பின் வேகமான மூச்சு அதை நீக்க ஆக்சிஜன் தருகிறது.",
  "t3.bread":"மாவிலுள்ள ஈஸ்ட் விரைவில் ஆக்சிஜனைத் தீர்த்து நொதிக்கிறது: கிளைக்காலிசிஸ் 2 ATP தருகிறது, நொதித்தலின் CO₂ ரொட்டியை உப்பச் செய்கிறது; எத்தனால் அடுப்பில் ஆவியாகிறது.",
  "t3.heart":"இதயத் தசை ஒருபோதும் ஓய்வெடுப்பதில்லை; அதனால் ஏறக்குறைய முழுதும் காற்றுள்ள சுவாசத்தையே சார்ந்துள்ளது: ஒவ்வொரு இதயத் தசைச் செல்லிலும் சுமார் மூன்றில் ஒரு பங்கு மைட்டோகாண்ட்ரியா.",
  "t3.brain":"மூளை உடல் நிறையில் சுமார் 2 % மட்டுமே, ஆனால் உடல் ஆற்றலில் சுமார் 20 % பயன்படுத்துகிறது; பெரும்பாலும் நாளொன்றுக்குச் சுமார் 120 g குளுக்கோஸை ஆக்சிஜனுடன் எரித்து.",
  "t4":"இங்கு குளுக்கோஸ் ஆற்றலில் சுமார் {e} % மட்டுமே ATP ஆகச் சேமிக்கப்படுகிறது; மீதி உடலைச் சூடாக்குகிறது. கேளுங்கள்: ஒவ்வொரு குளுக்கோஸும் ஆக்சிஜனுடன் {A} ATP தர முடியும் என்றால், உடற்பயிற்சிக்குப் பின் ஏன் வேகமாக மூச்சு விடுகிறோம்?",
  "c.set.sprint":"விளையாட்டுத் தடம்: ஓட்டவீரர்","c.set.bread":"சமையலறை: ரொட்டி மாவு","c.set.heart":"மருத்துவமனை: இதயக் கண்காணிப்பு","c.set.brain":"பள்ளி: தேர்வு",
  "c.cyto":"சைட்டோபிளாசம்","c.gly":"கிளைக்காலிசிஸ்","c.pyr":"2 பைருவேட்","c.noo2":"ஆக்சிஜன் இல்லை","c.mito":"மைட்டோகாண்ட்ரியா","c.link":"இணைப்பு வினை","c.acetyl":"அசிட்டைல் தொகுதி",
  "c.krebs":"கிரெப்ஸ் சுழற்சி","c.nadh":"என்ஏடிஹெச்","c.fadh":"எஃப்ஏடிஹெச்₂","c.etc":"எலக்ட்ரான் கடத்து சங்கிலி","c.atp":"உருவான ATP: {x}","c.per":"ஒரு குளுக்கோஸுக்கு {A} ATP ({y})",
  "q1":"பலகையில்: {g} குளுக்கோஸ் மூலக்கூறுகள், {ox} % ஆக்சிஜனுடன் (ஒவ்வொன்றும் {A} ATP), மீதி நொதித்தலால் (ஒவ்வொன்றும் 2 ATP) உடைகின்றன. எவ்வளவு ATP உருவாகும்?",
  "s1a":"காற்றுள்ள: {g} × {f} = {ga} குளுக்கோஸ்; ஆக்சிஜன் இன்றி: {gn}",
  "a1":"{x} ATP",
  "q2":"ஒவ்வொரு என்ஏடிஹெச்சும் {a} ATP, ஒவ்வொரு எஃப்ஏடிஹெச்₂ வும் {b} ATP தந்தால், ஆக்சிஜனுடன் உடையும் ஒரு குளுக்கோஸின் ATP ஐக் கணக்கிடுக.",
  "s2a":"கிளைக்காலிசிஸும் கிரெப்ஸும் நேரடியாக 4 ATP தரும்; 10 என்ஏடிஹெச், 2 எஃப்ஏடிஹெச்₂ உருவாகும்",
  "a2":"ஒரு குளுக்கோஸுக்கு {A} ATP",
  "q3":"{n} குளுக்கோஸ் மூலக்கூறுகள் ஆக்சிஜனுடன் முழுமையாக உடைகின்றன. கிரெப்ஸ் சுழற்சி எத்தனை சுற்றுகள், எத்தனை CO₂ வெளியேறும்?",
  "s3a":"ஒவ்வொரு குளுக்கோஸும் 2 பைருவேட் தரும், எனவே 2 சுற்றுகள்: {n} × 2 = {t}",
  "s3b":"CO₂: இணைப்பு வினை {l} + கிரெப்ஸ் சுழற்சி {k} = {c}",
  "a3":"{t} சுற்றுகள்; {c} CO₂",
  "q4":"ஒரு தசைக்கு {x} ATP தேவை. ஆக்சிஜனுடன் (ஒவ்வொன்றும் 38 ATP), ஆக்சிஜன் இன்றி (ஒவ்வொன்றும் 2 ATP) அது எத்தனை குளுக்கோஸ் மூலக்கூறுகளைப் பயன்படுத்தும்?",
  "s4a":"ஆக்சிஜனுடன்: {x} ÷ 38 = {a}",
  "s4b":"ஆக்சிஜன் இன்றி: {x} ÷ 2 = {b}",
  "a4":"ஆக்சிஜனுடன் {a} குளுக்கோஸ்; இன்றி {b}"
 },
 kn:{
   "sw.ox0":"ಯಾವುದಕ್ಕೂ ಆಕ್ಸಿಜನ್ ಸಿಗುವುದಿಲ್ಲ","sw.ox100":"ಎಲ್ಲಕ್ಕೂ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ","sw.oxOnly":"{ox} % ಕ್ಕೆ ಮಾತ್ರ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ","sw.oxPct":"{ox} % ಕ್ಕೆ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ","sw.ex.sprint1":"ಓಟಗಾರ್ತಿಯ ಕಾಲಿನ ಸ್ನಾಯು ಜೀವಕೋಶಗಳು {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುವನ್ನು ಒಡೆಯುತ್ತವೆ; ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ {oxs}.","sw.ex.sprintN":"ಓಟಗಾರ್ತಿಯ ಕಾಲಿನ ಸ್ನಾಯು ಜೀವಕೋಶಗಳು {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುಗಳನ್ನು ಒಡೆಯುತ್ತವೆ; ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ {oxs}.","sw.ex.bread1":"ಬ್ರೆಡ್ ಹಿಟ್ಟಿನ ಯೀಸ್ಟ್ {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುವನ್ನು ಒಡೆಯುತ್ತದೆ; {oxs}.","sw.ex.breadN":"ಬ್ರೆಡ್ ಹಿಟ್ಟಿನ ಯೀಸ್ಟ್ {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುಗಳನ್ನು ಒಡೆಯುತ್ತದೆ; {oxs}.","sw.ex.heart1":"ಹೃದಯದ ಸ್ನಾಯು ಜೀವಕೋಶಗಳು {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುವನ್ನು ಒಡೆಯುತ್ತವೆ; {oxs}.","sw.ex.heartN":"ಹೃದಯದ ಸ್ನಾಯು ಜೀವಕೋಶಗಳು {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುಗಳನ್ನು ಒಡೆಯುತ್ತವೆ; {oxs}.","sw.ex.brain1":"ಪರೀಕ್ಷೆಯ ಸಮಯದಲ್ಲಿ ಮೆದುಳಿನ ಜೀವಕೋಶಗಳು {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುವನ್ನು ಒಡೆಯುತ್ತವೆ; {oxs}.","sw.ex.brainN":"ಪರೀಕ್ಷೆಯ ಸಮಯದಲ್ಲಿ ಮೆದುಳಿನ ಜೀವಕೋಶಗಳು {g} ಗ್ಲೂಕೋಸ್ (ಸಕ್ಕರೆ) ಅಣುಗಳನ್ನು ಒಡೆಯುತ್ತವೆ; {oxs}.","sw.atp38":"ಜೀವಕೋಶಗಳು ಸಕ್ಕರೆಯನ್ನು <b>ATP</b> (ಜೀವಕೋಶ ಖರ್ಚು ಮಾಡಬಲ್ಲ ಸಣ್ಣ ಶಕ್ತಿ ಪೊಟ್ಟಣಗಳು) ಆಗಿ ಬದಲಿಸುತ್ತವೆ. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ ಒಂದು ಗ್ಲೂಕೋಸ್ 2 ATP ಮಾತ್ರ ಕೊಡುತ್ತದೆ. ಆಕ್ಸಿಜನ್ ಜೊತೆ ಅದು ಮೈಟೋಕಾಂಡ್ರಿಯದಲ್ಲಿ (ಜೀವಕೋಶದ ವಿದ್ಯುತ್ ಕೇಂದ್ರಗಳು) <b>ಕ್ರೆಬ್ಸ್ ಚಕ್ರ</b>ದ ಮೂಲಕ ಹೋಗಿ {A} ATP ಕೊಡುತ್ತದೆ (ಪಠ್ಯಪುಸ್ತಕದ ಎಣಿಕೆ).","sw.atpReal":"ಜೀವಕೋಶಗಳು ಸಕ್ಕರೆಯನ್ನು <b>ATP</b> (ಜೀವಕೋಶ ಖರ್ಚು ಮಾಡಬಲ್ಲ ಸಣ್ಣ ಶಕ್ತಿ ಪೊಟ್ಟಣಗಳು) ಆಗಿ ಬದಲಿಸುತ್ತವೆ. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ ಒಂದು ಗ್ಲೂಕೋಸ್ 2 ATP ಮಾತ್ರ ಕೊಡುತ್ತದೆ. ಆಕ್ಸಿಜನ್ ಜೊತೆ ಅದು ಮೈಟೋಕಾಂಡ್ರಿಯದಲ್ಲಿ (ಜೀವಕೋಶದ ವಿದ್ಯುತ್ ಕೇಂದ್ರಗಳು) <b>ಕ್ರೆಬ್ಸ್ ಚಕ್ರ</b>ದ ಮೂಲಕ ಹೋಗಿ {A} ATP ಕೊಡುತ್ತದೆ (ನಿಜವಾದ ಅಳತೆಗಳಿಗೆ ಹತ್ತಿರ).","sw.all":"ಎಲ್ಲ {g} ಗ್ಲೂಕೋಸ್‌ಗಳಿಗೂ ಆಕ್ಸಿಜನ್ ಸಿಗುತ್ತದೆ: {g} × {A} = <b>{atp} ATP</b>.","sw.none":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲವೇ ಇಲ್ಲ: {g} × 2 = <b>{atp} ATP</b> ಮಾತ್ರ.","sw.mixAvg":"ಸರಾಸರಿಯಾಗಿ, ಆಕ್ಸಿಜನ್ ಜೊತೆ: {ga} ಗ್ಲೂಕೋಸ್ × {A} = {gaA} ATP. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ: {gn} ಗ್ಲೂಕೋಸ್ × 2 = {gn2} ATP. ಒಟ್ಟು: <b>{atp} ATP</b>.","sw.mix":"ಆಕ್ಸಿಜನ್ ಜೊತೆ: {ga} ಗ್ಲೂಕೋಸ್ × {A} = {gaA} ATP. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ: {gn} ಗ್ಲೂಕೋಸ್ × 2 = {gn2} ATP. ಒಟ್ಟು: <b>{atp} ATP</b>.","sw.noLeft":"ಹುದುಗುವಿಕೆಗೆ ಯಾವ ಗ್ಲೂಕೋಸ್ ಕೂಡ ಉಳಿಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲದಂತಹದ್ದು ಏನೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ.","sw.lfBread":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಭಾಗ {f} ಎಥನಾಲ್ (ಆಲ್ಕೋಹಾಲ್) ಅಣುಗಳನ್ನು ಮತ್ತು {f} CO₂ ಅಣುಗಳನ್ನು ಬಿಡುತ್ತದೆ. CO₂ ಗುಳ್ಳೆಗಳು ಹಿಟ್ಟನ್ನು ಉಬ್ಬಿಸುತ್ತವೆ.","sw.lfSprint":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಭಾಗ {f} ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲದ ಅಣುಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಸ್ನಾಯುಗಳು ದಣಿದಂತೆ ಅನಿಸಲು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಒಂದು ಕಾರಣ.","sw.lfOther":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಭಾಗ {f} ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲದ ಅಣುಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಅದೇ ಸಕ್ಕರೆಯಿಂದ ಆಕ್ಸಿಜನ್ ಬಹಳ ಹೆಚ್ಚು ಶಕ್ತಿ ಕೊಡುತ್ತದೆ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸಿ: \"ಆಕ್ಸಿಜನ್‌ನಿಂದ ಒಡೆಯುವ ಪಾಲು\" ಅನ್ನು 0 % ಗೆ ಇಳಿಸಿ, ಕೆಂಪು ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಬದಿ ತುಂಬುವಾಗ ATP ಎಣಿಕೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryUp":"ಪ್ರಯತ್ನಿಸಿ: \"ಆಕ್ಸಿಜನ್‌ನಿಂದ ಒಡೆಯುವ ಪಾಲು\" ಅನ್ನು 100 % ಗೆ ಏರಿಸಿ, ಕೆಂಪು ಆಕ್ಸಿಜನ್ ಇಲ್ಲದ ಬದಿ ಖಾಲಿಯಾಗುವಾಗ ATP ಎಣಿಕೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಗ್ಲೈಕಾಲಿಸಿಸ್ (ಇ.ಎಂ.ಪಿ. ಪಥ, ಕೋಶದ್ರವ್ಯದಲ್ಲಿ, 10 ಹಂತಗಳು): ಗ್ಲೂಕೋಸ್ → ಗ್ಲೂಕೋಸ್-6-ಫಾಸ್ಫೇಟ್ (ಎ.ಟಿ.ಪಿ. ವೆಚ್ಚ) → ಫ್ರಕ್ಟೋಸ್-6-ಫಾಸ್ಫೇಟ್ → ಫ್ರಕ್ಟೋಸ್-1,6-ಬಿಸ್‌ಫಾಸ್ಫೇಟ್ (ಎ.ಟಿ.ಪಿ. ವೆಚ್ಚ) → 2 ಟ್ರಯೋಸ್ ಫಾಸ್ಫೇಟ್‌ಗಳು → 2 × 1,3-ಬಿಸ್‌ಫಾಸ್ಫೋಗ್ಲಿಸರೇಟ್ (N⁠A⁠D⁠H ಉಂಟಾಗುತ್ತದೆ) → 3-ಫಾಸ್ಫೋಗ್ಲಿಸರೇಟ್ (ಎ.ಟಿ.ಪಿ. ಉಂಟಾಗುತ್ತದೆ) → ಫಾಸ್ಫೋಈನಾಲ್ ಪೈರುವೇಟ್ → ಪೈರುವೇಟ್ (ಎ.ಟಿ.ಪಿ. ಉಂಟಾಗುತ್ತದೆ). ಪ್ರತಿ ಗ್ಲೂಕೋಸ್‌ಗೆ: 2 ಎ.ಟಿ.ಪಿ. ವೆಚ್ಚ, 4 ಉಂಟು: ನಿವ್ವಳ 2 ಎ.ಟಿ.ಪಿ. + 2 N⁠A⁠D⁠H.",
  "t6":"ಉಸಿರಾಟ ಉಭಯಮುಖಿ ಪಥ: ಇದು ಆಹಾರವನ್ನು ವಿಭಜಿಸುತ್ತದೆ (ಅಪಚಯ), ಆದರೆ ಅದರ ಮಧ್ಯವರ್ತಿಗಳು ನಿರ್ಮಾಣಕ್ಕೂ (ಉಪಚಯ) ಬಳಕೆಯಾಗುತ್ತವೆ: ಅಸಿಟೈಲ್ Co⁠A → ಕೊಬ್ಬಿನ ಆಮ್ಲಗಳು, α-ಕೀಟೋಗ್ಲುಟರೇಟ್ ಮತ್ತು ಪೈರುವೇಟ್ → ಅಮೈನೋ ಆಮ್ಲಗಳು. ಉಸಿರಾಟ ಅನುಪಾತ RQ = ಬಿಡುಗಡೆಯಾದ CO₂ ಗಾತ್ರ ÷ ಬಳಸಿದ O₂ ಗಾತ್ರ: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 1, ಕೊಬ್ಬು ಸುಮಾರು 0.7, ಪ್ರೋಟೀನ್ ಸುಮಾರು 0.9; ಆಮ್ಲಜನಕರಹಿತ ಉಸಿರಾಟದಲ್ಲಿ O₂ ಬಳಕೆಯಾಗುವುದಿಲ್ಲ.",
  "q5":"ಮೊಳಕೆಯೊಡೆಯುವ ಬೀಜ {c} mL CO₂ ಬಿಡುಗಡೆ ಮಾಡಿ {o} mL O₂ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. RQ ಕಂಡುಹಿಡಿದು ಅದು ಯಾವ ಆಹಾರವನ್ನು ಉಸಿರಾಡುತ್ತಿದೆ ಹೇಳಿ.",
  "s5a":"RQ = ಬಿಡುಗಡೆಯಾದ CO₂ ÷ ಬಳಸಿದ O₂",
  "a5":"RQ = {r}: {f}",
  "f.carb":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ (RQ = 1)",
  "f.fat":"ಕೊಬ್ಬು (RQ ಸುಮಾರು 0.7)",
  "f.prot":"ಪ್ರೋಟೀನ್ (RQ ಸುಮಾರು 0.9)",
  "q6":"{n} ಗ್ಲೂಕೋಸ್ ಅಣುಗಳು ಗ್ಲೈಕಾಲಿಸಿಸ್ ಮೂಲಕ ಸಾಗುತ್ತವೆ. ಎಷ್ಟು ಎ.ಟಿ.ಪಿ. ವೆಚ್ಚ, ಎಷ್ಟು ಉಂಟು, ಎ.ಟಿ.ಪಿ. ಮತ್ತು N⁠A⁠D⁠H ನಿವ್ವಳ ಲಾಭ ಎಷ್ಟು?",
  "s6a":"ಪ್ರತಿ ಗ್ಲೂಕೋಸ್ 2 ಎ.ಟಿ.ಪಿ. ವೆಚ್ಚ ಮಾಡಿ 4 ಎ.ಟಿ.ಪಿ. ಮತ್ತು 2 N⁠A⁠D⁠H ಉಂಟುಮಾಡುತ್ತದೆ",
  "a6":"{u} ವೆಚ್ಚ, {m} ಉಂಟು: ನಿವ್ವಳ {a} ಎ.ಟಿ.ಪಿ. + {h} N⁠A⁠D⁠H",
  "name":"ಜೀವಕೋಶ ಉಸಿರಾಟ: ಗ್ಲೈಕೋಲಿಸಿಸ್, ಕ್ರೆಬ್ಸ್ ಚಕ್ರ (ಎಟಿಪಿ ಇಳುವರಿ)",
  "fsub":"ಪ್ರತಿ ಗ್ಲೂಕೋಸ್‌ಗೆ: ಗ್ಲೈಕೋಲಿಸಿಸ್ 2 ATP + 2 ಎನ್ಎಡಿಎಚ್; ಸಂಪರ್ಕ ಕ್ರಿಯೆ 2 ಎನ್ಎಡಿಎಚ್; ಕ್ರೆಬ್ಸ್ ಚಕ್ರ 2 ATP + 6 ಎನ್ಎಡಿಎಚ್ + 2 ಎಫ್ಎಡಿಎಚ್₂; ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗಣೆ ಸರಪಳಿ ಇವನ್ನು ATP ಆಗಿ ಮಾಡುತ್ತದೆ",
  "idea":"ಗ್ಲೈಕೋಲಿಸಿಸ್ ಕೋಶದ್ರವ್ಯದಲ್ಲಿ ಗ್ಲೂಕೋಸ್ ಅನ್ನು ಎರಡು ಪೈರುವೇಟ್ ಆಗಿ ಒಡೆದು ಸ್ವಲ್ಪ ATP ಮಾಡುತ್ತದೆ. ಆಕ್ಸಿಜನ್ ಇದ್ದರೆ ಪೈರುವೇಟ್ ಮೈಟೋಕಾಂಡ್ರಿಯಾಕ್ಕೆ ಹೋಗುತ್ತದೆ: ಸಂಪರ್ಕ ಕ್ರಿಯೆ ಮತ್ತು ಕ್ರೆಬ್ಸ್ (ಸಿಟ್ರಿಕ್ ಆಮ್ಲ) ಚಕ್ರ CO₂ ಬಿಡುಗಡೆ ಮಾಡಿ ಎನ್ಎಡಿಎಚ್, ಎಫ್ಎಡಿಎಚ್₂ ತುಂಬುತ್ತವೆ; ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗಣೆ ಸರಪಳಿ ಆಕ್ಸಿಜನ್ ಜೊತೆ ಇವುಗಳಿಂದ ಹೆಚ್ಚಿನ ATP ಮಾಡುತ್ತದೆ. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದಿದ್ದರೆ ಜೀವಕೋಶಗಳು ಗ್ಲೈಕೋಲಿಸಿಸ್‌ನಲ್ಲೇ ನಿಲ್ಲುತ್ತವೆ (2 ATP).",
  "p.g":"ಗ್ಲೂಕೋಸ್ ಅಣುಗಳು","p.ox":"ಆಕ್ಸಿಜನ್‌ನಿಂದ ಒಡೆಯುವ ಪಾಲು","p.y":"ಪ್ರತಿ ಎನ್ಎಡಿಎಚ್ · ಎಫ್ಎಡಿಎಚ್₂ ಗೆ ATP",
  "ex.sprint":"🏃 ಓಟಗಾರನ ಸ್ನಾಯು ಕೋಶಗಳು","ex.bread":"🍞 ಬ್ರೆಡ್ ಹಿಟ್ಟಿನಲ್ಲಿ ಯೀಸ್ಟ್","ex.heart":"❤️ ಮೈಟೋಕಾಂಡ್ರಿಯಾ ತುಂಬಿದ ಹೃದಯ ಸ್ನಾಯು","ex.brain":"🧠 ಪರೀಕ್ಷೆಯ ವೇಳೆ ಮಿದುಳು",
  "sprint.fer":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","bread.fer":"ಎಥೆನಾಲ್ + CO₂","heart.fer":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","brain.fer":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ",
  "v.A":"ಆಕ್ಸಿಜನ್ ಜೊತೆ ಪ್ರತಿ ಗ್ಲೂಕೋಸ್‌ಗೆ ATP","v.atp":"ಆದ ATP","v.turns":"ಕ್ರೆಬ್ಸ್ ಚಕ್ರದ ಸುತ್ತುಗಳು","v.co2":"ಆದ CO₂ · ಬಳಸಿದ O₂","v.eff":"ATP ಆಗಿ ಹಿಡಿದ ಶಕ್ತಿ",
  "t1":"{g} ಗ್ಲೂಕೋಸ್, {ox} % ಆಕ್ಸಿಜನ್ ಜೊತೆ ಒಡೆಯುತ್ತವೆ: ಜೀವಕೋಶ ಸುಮಾರು {atp} ATP ಮಾಡುತ್ತದೆ; ಉಳಿದದ್ದು ಗ್ಲೈಕೋಲಿಸಿಸ್ ನಂತರ {fer} ({n} ಅಣುಗಳು) ಆಗುತ್ತದೆ.",
  "t2":"ಆಕ್ಸಿಜನ್ ಇದ್ದರೆ ಪ್ರತಿ ಗ್ಲೂಕೋಸ್ 2 ATP (ಗ್ಲೈಕೋಲಿಸಿಸ್) + 2 ATP (ಕ್ರೆಬ್ಸ್) + 10 ಎನ್ಎಡಿಎಚ್ × {a} + 2 ಎಫ್ಎಡಿಎಚ್₂ × {b} = {A} ATP ಕೊಡುತ್ತದೆ. ಆಕ್ಸಿಜನ್ ಇಲ್ಲದಿದ್ದರೆ ಕೇವಲ 2.",
  "t3.sprint":"100 m ಓಟದಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಬರುವುದಕ್ಕಿಂತ ವೇಗವಾಗಿ ಸ್ನಾಯುಗಳಿಗೆ ATP ಬೇಕು; ಸ್ವಲ್ಪ ಗ್ಲೂಕೋಸ್ ಗ್ಲೈಕೋಲಿಸಿಸ್‌ನಲ್ಲೇ ನಿಂತು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಸೇರುತ್ತದೆ. ಓಟದ ನಂತರದ ವೇಗದ ಉಸಿರು ಅದನ್ನು ತೆಗೆಯಲು ಆಕ್ಸಿಜನ್ ಕೊಡುತ್ತದೆ.",
  "t3.bread":"ಹಿಟ್ಟಿನಲ್ಲಿನ ಯೀಸ್ಟ್ ಬೇಗ ಆಕ್ಸಿಜನ್ ಮುಗಿಸಿ ಹುದುಗುತ್ತದೆ: ಗ್ಲೈಕೋಲಿಸಿಸ್ 2 ATP ಕೊಡುತ್ತದೆ, ಹುದುಗುವಿಕೆಯ CO₂ ಬ್ರೆಡ್ ಉಬ್ಬಿಸುತ್ತದೆ; ಎಥೆನಾಲ್ ಒಲೆಯಲ್ಲಿ ಆವಿಯಾಗುತ್ತದೆ.",
  "t3.heart":"ಹೃದಯ ಸ್ನಾಯು ಎಂದಿಗೂ ವಿಶ್ರಮಿಸುವುದಿಲ್ಲ; ಹಾಗಾಗಿ ಬಹುತೇಕ ಸಂಪೂರ್ಣವಾಗಿ ವಾಯುವಿಕ ಉಸಿರಾಟವನ್ನೇ ಅವಲಂಬಿಸಿದೆ: ಪ್ರತಿ ಹೃದಯ ಸ್ನಾಯು ಕೋಶದ ಸುಮಾರು ಮೂರನೇ ಒಂದು ಭಾಗ ಮೈಟೋಕಾಂಡ್ರಿಯಾ.",
  "t3.brain":"ಮಿದುಳು ದೇಹದ ದ್ರವ್ಯರಾಶಿಯ ಸುಮಾರು 2 % ಮಾತ್ರ, ಆದರೆ ದೇಹದ ಶಕ್ತಿಯ ಸುಮಾರು 20 % ಬಳಸುತ್ತದೆ; ಮುಖ್ಯವಾಗಿ ದಿನಕ್ಕೆ ಸುಮಾರು 120 g ಗ್ಲೂಕೋಸ್ ಅನ್ನು ಆಕ್ಸಿಜನ್ ಜೊತೆ ಉರಿಸಿ.",
  "t4":"ಇಲ್ಲಿ ಗ್ಲೂಕೋಸ್ ಶಕ್ತಿಯ ಸುಮಾರು {e} % ಮಾತ್ರ ATP ಆಗಿ ಹಿಡಿಯಲಾಗುತ್ತದೆ; ಉಳಿದದ್ದು ದೇಹವನ್ನು ಬೆಚ್ಚಗಿಡುತ್ತದೆ. ಕೇಳಿ: ಪ್ರತಿ ಗ್ಲೂಕೋಸ್ ಆಕ್ಸಿಜನ್ ಜೊತೆ {A} ATP ಕೊಡಬಲ್ಲದಾದರೆ, ವ್ಯಾಯಾಮದ ನಂತರ ನಾವೇಕೆ ಜೋರಾಗಿ ಉಸಿರಾಡುತ್ತೇವೆ?",
  "c.set.sprint":"ಕ್ರೀಡಾ ಟ್ರ್ಯಾಕ್: ಓಟಗಾರ","c.set.bread":"ಅಡುಗೆಮನೆ: ಬ್ರೆಡ್ ಹಿಟ್ಟು","c.set.heart":"ಆಸ್ಪತ್ರೆ: ಹೃದಯ ಮಾನಿಟರ್","c.set.brain":"ಶಾಲೆ: ಪರೀಕ್ಷೆ",
  "c.cyto":"ಕೋಶದ್ರವ್ಯ","c.gly":"ಗ್ಲೈಕೋಲಿಸಿಸ್","c.pyr":"2 ಪೈರುವೇಟ್","c.noo2":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲ","c.mito":"ಮೈಟೋಕಾಂಡ್ರಿಯಾ","c.link":"ಸಂಪರ್ಕ ಕ್ರಿಯೆ","c.acetyl":"ಅಸಿಟೈಲ್ ಗುಂಪು",
  "c.krebs":"ಕ್ರೆಬ್ಸ್ ಚಕ್ರ","c.nadh":"ಎನ್ಎಡಿಎಚ್","c.fadh":"ಎಫ್ಎಡಿಎಚ್₂","c.etc":"ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗಣೆ ಸರಪಳಿ","c.atp":"ಆದ ATP: {x}","c.per":"ಪ್ರತಿ ಗ್ಲೂಕೋಸ್‌ಗೆ {A} ATP ({y})",
  "q1":"ಫಲಕದಲ್ಲಿ: {g} ಗ್ಲೂಕೋಸ್ ಅಣುಗಳು, {ox} % ಆಕ್ಸಿಜನ್ ಜೊತೆ (ಪ್ರತಿಯೊಂದು {A} ATP), ಉಳಿದವು ಹುದುಗುವಿಕೆಯಿಂದ (ಪ್ರತಿಯೊಂದು 2 ATP) ಒಡೆಯುತ್ತವೆ. ಎಷ್ಟು ATP ಆಗುತ್ತದೆ?",
  "s1a":"ವಾಯುವಿಕ: {g} × {f} = {ga} ಗ್ಲೂಕೋಸ್; ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ: {gn}",
  "a1":"{x} ATP",
  "q2":"ಪ್ರತಿ ಎನ್ಎಡಿಎಚ್ {a} ATP, ಪ್ರತಿ ಎಫ್ಎಡಿಎಚ್₂ {b} ATP ಕೊಟ್ಟರೆ, ಆಕ್ಸಿಜನ್ ಜೊತೆ ಒಡೆದ ಒಂದು ಗ್ಲೂಕೋಸ್‌ನ ATP ಎಣಿಸಿ.",
  "s2a":"ಗ್ಲೈಕೋಲಿಸಿಸ್ ಮತ್ತು ಕ್ರೆಬ್ಸ್ ನೇರವಾಗಿ 4 ATP ಕೊಡುತ್ತವೆ; 10 ಎನ್ಎಡಿಎಚ್, 2 ಎಫ್ಎಡಿಎಚ್₂ ಆಗುತ್ತವೆ",
  "a2":"ಪ್ರತಿ ಗ್ಲೂಕೋಸ್‌ಗೆ {A} ATP",
  "q3":"{n} ಗ್ಲೂಕೋಸ್ ಅಣುಗಳು ಆಕ್ಸಿಜನ್ ಜೊತೆ ಪೂರ್ತಿ ಒಡೆಯುತ್ತವೆ. ಕ್ರೆಬ್ಸ್ ಚಕ್ರ ಎಷ್ಟು ಸುತ್ತು, ಎಷ್ಟು CO₂ ಬಿಡುಗಡೆ?",
  "s3a":"ಪ್ರತಿ ಗ್ಲೂಕೋಸ್ 2 ಪೈರುವೇಟ್ ಕೊಡುತ್ತದೆ, ಹಾಗಾಗಿ 2 ಸುತ್ತು: {n} × 2 = {t}",
  "s3b":"CO₂: ಸಂಪರ್ಕ ಕ್ರಿಯೆ {l} + ಕ್ರೆಬ್ಸ್ ಚಕ್ರ {k} = {c}",
  "a3":"{t} ಸುತ್ತುಗಳು; {c} CO₂",
  "q4":"ಒಂದು ಸ್ನಾಯುವಿಗೆ {x} ATP ಬೇಕು. ಆಕ್ಸಿಜನ್ ಜೊತೆ (ಪ್ರತಿಯೊಂದು 38 ATP) ಮತ್ತು ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ (ಪ್ರತಿಯೊಂದು 2 ATP) ಅದು ಎಷ್ಟು ಗ್ಲೂಕೋಸ್ ಅಣುಗಳನ್ನು ಬಳಸುತ್ತದೆ?",
  "s4a":"ಆಕ್ಸಿಜನ್ ಜೊತೆ: {x} ÷ 38 = {a}",
  "s4b":"ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ: {x} ÷ 2 = {b}",
  "a4":"ಆಕ್ಸಿಜನ್ ಜೊತೆ {a} ಗ್ಲೂಕೋಸ್; ಇಲ್ಲದೆ {b}"
 }
},
kw:{
  en:{law:["krebs","citric acid cycle","glycolysis","pyruvate","nadh","fadh","electron transport","atp yield","atp per glucose","link reaction","oxidative phosphorylation","cellular respiration"],
    ex:{sprint:["sprinter","sprint","muscle cell","athlete"],bread:["bread dough","yeast","dough"],heart:["heart muscle","heart","cardiac"],brain:["brain","exam","studying"]},
    param:{g:["glucose"],ox:["oxygen"]},
    kr:["krebs","citric acid cycle","glycolysis","pyruvate","nadh","fadh","electron transport","atp yield","atp per glucose","link reaction","oxidative phosphorylation","38 atp","36 atp","32 atp"],
    glu:["glucose"],nadh:["nadh"],anox:["no oxygen","without oxygen"]},
  es:{law:["ciclo de krebs","ácido cítrico","glucólisis","glucolisis","piruvato","nadh","cadena de transporte","rendimiento de atp","respiración celular"],
    ex:{sprint:["velocista","músculo","atleta"],bread:["masa de pan","levadura"],heart:["corazón","cardiac"],brain:["cerebro","examen"]},
    param:{g:["glucosa"],ox:["oxígeno"]},
    kr:["krebs","ácido cítrico","glucólisis","glucolisis","piruvato","nadh","fadh","cadena de transporte","rendimiento de atp","reacción de enlace"],
    glu:["glucosa"],nadh:["nadh"],anox:["sin oxígeno"]},
  hi:{law:["क्रेब्स","साइट्रिक अम्ल चक्र","ग्लाइकोलिसिस","ग्लाइकोलाइसिस","पाइरुवेट","एनएडीएच","इलेक्ट्रॉन परिवहन","कोशिकीय श्वसन"],
    ex:{sprint:["धावक","पेशी कोशिका","खिलाड़ी"],bread:["ब्रेड","आटे","यीस्ट","खमीर"],heart:["हृदय","दिल"],brain:["मस्तिष्क","दिमाग","परीक्षा"]},
    param:{g:["ग्लूकोज़","ग्लूकोज"],ox:["ऑक्सीजन"]},
    kr:["क्रेब्स","साइट्रिक अम्ल","ग्लाइकोलिसिस","ग्लाइकोलाइसिस","पाइरुवेट","एनएडीएच","इलेक्ट्रॉन परिवहन","संयोजी अभिक्रिया"],
    glu:["ग्लूकोज़","ग्लूकोज"],nadh:["एनएडीएच"],anox:["ऑक्सीजन के बिना"]},
  te:{law:["క్రెబ్స్","సిట్రిక్ ఆమ్ల వలయ","గ్లైకాలిసిస్","పైరువేట్","ఎన్ఏడీహెచ్","ఎలక్ట్రాన్ రవాణా","కణ శ్వాసక్రియ"],
    ex:{sprint:["పరుగు వీరు","కండర కణ","క్రీడాకారు"],bread:["రొట్టె పిండి","ఈస్ట్"],heart:["గుండె"],brain:["మెదడు","పరీక్ష"]},
    param:{g:["గ్లూకోజ్"],ox:["ఆక్సిజన్"]},
    kr:["క్రెబ్స్","సిట్రిక్ ఆమ్ల","గ్లైకాలిసిస్","పైరువేట్","ఎన్ఏడీహెచ్","ఎలక్ట్రాన్ రవాణా","అనుసంధాన చర్య"],
    glu:["గ్లూకోజ్"],nadh:["ఎన్ఏడీహెచ్"],anox:["ఆక్సిజన్ లేకుండా"]},
  ta:{law:["கிரெப்ஸ்","சிட்ரிக் அமிலச் சுழற்சி","கிளைக்காலிசிஸ்","பைருவேட்","என்ஏடிஹெச்","எலக்ட்ரான் கடத்து","செல் சுவாசம்"],
    ex:{sprint:["ஓட்டவீர","தசைச் செல்","விளையாட்டு வீர"],bread:["ரொட்டி மாவ","ஈஸ்ட்"],heart:["இதய"],brain:["மூளை","தேர்வு"]},
    param:{g:["குளுக்கோஸ்"],ox:["ஆக்சிஜன்"]},
    kr:["கிரெப்ஸ்","சிட்ரிக் அமில","கிளைக்காலிசிஸ்","பைருவேட்","என்ஏடிஹெச்","எலக்ட்ரான் கடத்து","இணைப்பு வினை"],
    glu:["குளுக்கோஸ்"],nadh:["என்ஏடிஹெச்"],anox:["ஆக்சிஜன் இன்றி"]},
  kn:{law:["ಕ್ರೆಬ್ಸ್","ಸಿಟ್ರಿಕ್ ಆಮ್ಲ ಚಕ್ರ","ಗ್ಲೈಕೋಲಿಸಿಸ್","ಪೈರುವೇಟ್","ಎನ್ಎಡಿಎಚ್","ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗಣೆ","ಜೀವಕೋಶ ಉಸಿರಾಟ"],
    ex:{sprint:["ಓಟಗಾರ","ಸ್ನಾಯು ಕೋಶ","ಕ್ರೀಡಾಪಟು"],bread:["ಬ್ರೆಡ್ ಹಿಟ್ಟು","ಯೀಸ್ಟ್"],heart:["ಹೃದಯ"],brain:["ಮಿದುಳು","ಪರೀಕ್ಷೆ"]},
    param:{g:["ಗ್ಲೂಕೋಸ್"],ox:["ಆಕ್ಸಿಜನ್"]},
    kr:["ಕ್ರೆಬ್ಸ್","ಸಿಟ್ರಿಕ್ ಆಮ್ಲ","ಗ್ಲೈಕೋಲಿಸಿಸ್","ಪೈರುವೇಟ್","ಎನ್ಎಡಿಎಚ್","ಇಲೆಕ್ಟ್ರಾನ್ ಸಾಗಣೆ","ಸಂಪರ್ಕ ಕ್ರಿಯೆ"],
    glu:["ಗ್ಲೂಕೋಸ್"],nadh:["ಎನ್ಎಡಿಎಚ್"],anox:["ಆಕ್ಸಿಜನ್ ಇಲ್ಲದೆ"]}
}
});
})(window.TB);
