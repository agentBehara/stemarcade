// Hormones & Blood Glucose (insulin, glucagon) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. General education only: no treatment or dosing. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='glucose', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// classroom model over 3 hours (m = minutes): G = G0 + R·(m/τ)·e^(1−m/τ) − 0.08·m − 0.3·a·m/180, R = 0.8 × carbs × 100 ÷ insulin %,
// τ = 45·√(100 ÷ insulin %); below min(G0, 80) glucagon makes the liver release glucose, so only 30 % of any further fall remains
const curve=(p,m)=>{ const R=0.8*p.c*100/p.ins, tau=45*Math.sqrt(100/p.ins), F=Math.min(p.G0,80);
  let g=p.G0+R*(m/tau)*Math.exp(1-m/tau)-0.08*m-0.3*p.a*m/180; if(g<F) g=F-(F-g)*0.3; return g; };
TB.topic({
id:ID, subj:'bio', ord:18,
hint:[],
route:[{kw:'gb',s:5}],   // blood glucose / insulin / glucagon / diabetes words
formula:'rise ≈ 0.8 × carbs × 100 ÷ insulin %',
params:{ G0:{l:'p.G0',u:'mg/dL',min:60,max:130,step:1}, c:{l:'p.c',u:'g',min:0,max:150,step:5,kind:'mass'},
         ins:{l:'p.ins',u:'%',min:40,max:100,step:5}, a:{l:'p.a',u:'',min:0,max:180,step:5} },
examples:[
  {id:'meal',set:{G0:90,c:75,ins:100,a:0}},
  {id:'cricket',set:{G0:90,c:30,ins:100,a:90}},
  {id:'breakfast',set:{G0:85,c:0,ins:100,a:45}},
  {id:'fasting',set:{G0:92,c:0,ins:100,a:0}}
],
calc(p){ const pts=[]; let pk=-1e9,tp=0,lo=1e9; for(let m=0;m<=180;m+=5){ const g=curve(p,m); pts.push(g); if(g>pk){pk=g;tp=m;} if(g<lo) lo=g; }
  const R=0.8*p.c*100/p.ins, est=p.G0+R; return {pts,pk,tp,lo,end:pts[pts.length-1],R,est,st:pk>180?'high':lo<70?'low':'ok',food:R>=2}; },
vals(p,r){ return [[tx('p.G0'),fmt(p.G0)+' mg/dL'],[tx('p.a'),tx('u.min',{m:fmt(p.a)})],[tx('v.pk'),fmt(r.pk,0)+' mg/dL · '+tx('u.min',{m:fmt(r.tp)})],[tx('v.end'),fmt(r.end,0)+' mg/dL'],[tx('v.lo'),fmt(r.lo,0)+' mg/dL'],[tx('v.st'),tx('st.'+r.st)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), G0=fmt(p.G0), id=['meal','cricket','breakfast','fasting'].includes(ex.id)?ex.id:'meal';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages).
  out.push(S('ex_'+id,{c:fmt(p.c),a:fmt(p.a)})+' '+S('start',{g:G0}));
  out.push(S('idea'));
  out.push(r.food?S('rise',{pk:fmt(r.pk,0),tp:fmt(r.tp)}):S(p.a>0?'driftA':'drift'));
  out.push(r.lo<p.G0-3?S(fmt(r.end,0)!==fmt(r.lo,0)?'levelE':'level',{lo:fmt(r.lo,0),end:fmt(r.end,0)})
    :S('back',{end:fmt(r.end,0)}));
  out.push(r.st==='high'?(p.ins<100?S('highIns',{ins:fmt(p.ins)}):S('highC',{c:fmt(p.c)}))+' '+S('doc')
    :r.st==='low'?S('low'):S('ok'));
  out.push(S(r.food?'tryIns':'tryC'));
  return out; },
talk(p,r,ex){ return [r.food?tx('t1.food',{G0:fmt(p.G0),c:fmt(p.c),pk:fmt(r.pk,0),tp:fmt(r.tp)}):tx('t1.none',{G0:fmt(p.G0),end:fmt(r.end,0)}),
  r.lo<p.G0-3?tx('t2.glu',{lo:fmt(r.lo,0)}):tx('t2.ins',{end:fmt(r.end,0)}),tx('t3.'+ex.id),r.st==='high'?tx('t4.high',{ins:fmt(p.ins)}):tx('t4.'+r.st),tx('dt1')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, f=fin?1:clamp((t%9)/7,0,1), mNow=f*180, gNow=curve(p,mNow), gPrev=curve(p,Math.max(0,mNow-5));
  const hormone=gNow>p.G0+4&&gNow>=gPrev-0.5?'ins':gNow<Math.min(p.G0,80)+0.5||(gNow<gPrev&&gNow<p.G0-3)?'glu':gNow>p.G0+4?'ins':'none';
  // ---- left: the setting (small) and the body
  c.save(); c.translate(70,70);
  if(id==='meal'){ c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(0,10,46,18,0,0,7); c.fill(); c.fillStyle='#fff8e1'; c.beginPath(); c.ellipse(-8,2,24,12,0,0,7); c.fill(); c.fillStyle='#ef6c00'; c.beginPath(); c.ellipse(18,4,14,8,0,0,7); c.fill(); }
  else if(id==='cricket'){ c.rotate(-0.6+Math.sin(t*3)*0.25); c.fillStyle='#d7b377'; c.fillRect(-6,-40,12,60); c.fillStyle='#8d6e63'; c.fillRect(-3,20,6,22); c.setTransform(1,0,0,1,0,0); c.translate(70,70); c.fillStyle='#c62828'; c.beginPath(); c.arc(40+((t*80)%60),-10,7,0,7); c.fill(); }
  else if(id==='breakfast'){ c.fillStyle='#1e88e5'; rr(c,-30,-30,60,64,10); c.fill(); c.fillStyle='#1565c0'; c.fillRect(-20,-10,40,18); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(52,0,18,0,7); c.stroke(); c.beginPath(); c.moveTo(52,0); c.lineTo(52,-12); c.moveTo(52,0); c.lineTo(52+Math.cos(t)*10,Math.sin(t)*10); c.stroke(); }
  else { c.fillStyle='#fff59d'; c.beginPath(); c.arc(0,0,26,0,7); c.fill(); c.fillStyle=THEME.sky2; c.beginPath(); c.arc(12,-8,24,0,7); c.fill(); c.fillStyle=THEME.ink; c.font='800 18px '+CF; c.textAlign='left'; c.fillText('z',40,-10-Math.sin(t*2)*4); c.fillText('z',54,-26-Math.sin(t*2+1)*4); }
  c.restore();
  // blood vessel with glucose
  const vy=300; c.fillStyle='rgba(198,40,40,0.55)'; rr(c,20,vy-36,350,72,30); c.fill(); c.strokeStyle='#b71c1c'; c.lineWidth=3; c.stroke();
  const nG=clamp(Math.round(gNow/12),3,30); c.fillStyle='#ffd54f';
  for(let i=0;i<nG;i++){ const x=30+((i*41+t*40)%330), y=vy-22+(i*17)%44; c.beginPath(); for(let k=0;k<6;k++){ const a=k*1.047; c.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5); } c.closePath(); c.fill(); }
  label(c,tx('c.blood')+' '+fmt(gNow,0)+' mg/dL',195,vy+56,THEME.ink,15);
  // pancreas (top) and liver (bottom)
  c.fillStyle='#f48fb1'; c.beginPath(); c.ellipse(200,170,80,26,-0.1,0,7); c.fill(); label(c,tx('c.pan'),200,128,THEME.ink,14);
  c.fillStyle='#8d4b3a'; c.beginPath(); c.ellipse(170,440,110,40,0.1,0,7); c.fill(); label(c,tx('c.liver'),170,498,THEME.ink,14);
  if(hormone!=='none'){ const col=hormone==='ins'?'#29b6f6':'#ffa726';
    for(let i=0;i<6;i++){ const q=(t*0.8+i/6)%1, x=150+i*22, y=196+q*(vy-36-196); c.fillStyle=col; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
    label(c,tx(hormone==='ins'?'c.ins':'c.glu'),300,226,col,15);
    // liver: stores glucose (insulin) or releases it (glucagon)
    const up=hormone==='glu'; for(let i=0;i<4;i++){ const q=(t*0.7+i/4)%1, y=up?400-q*(400-vy-36):vy+36+q*(400-vy-36); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(236+i*14,y,5,0,7); c.fill(); }
    label(c,tx(up?'c.out':'c.in'),130,392,THEME.ink,13); }
  // ---- right: the 3-hour graph
  const gx=440, gw=480, gyb=470, gh=330, top=Math.max(200,Math.ceil((r.pk+20)/50)*50), lo=40;
  const X=m=>gx+m/180*gw, Y=g=>gyb-(clamp(g,lo,top)-lo)/(top-lo)*gh;
  c.fillStyle=THEME.panel; rr(c,gx-50,gyb-gh-46,gw+70,gh+92,12); c.fill();
  c.fillStyle='rgba(61,220,151,0.18)'; c.fillRect(gx,Y(140),gw,Y(70)-Y(140));
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='right';
  for(let g=50;g<=top;g+=50){ c.beginPath(); c.moveTo(gx,Y(g)); c.lineTo(gx+gw,Y(g)); c.stroke(); c.fillText(String(g),gx-6,Y(g)+4); }
  c.textAlign='center'; for(let m=0;m<=180;m+=30){ c.fillText(String(m),X(m),gyb+16); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gyb-gh); c.lineTo(gx,gyb); c.lineTo(gx+gw,gyb); c.stroke();
  c.fillStyle=THEME.muted; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.min'),gx+gw/2,gyb+34,gw); c.textAlign='left'; c.fillText('mg/dL',gx-40,gyb-gh-12);
  label(c,tx('c.band'),gx+gw-60,Y(105),THEME.good,12);
  c.strokeStyle=THEME.fric; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(gx,Y(180)); c.lineTo(gx+gw,Y(180)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); const n=Math.max(1,Math.round(mNow/5));
  for(let i=0;i<=n&&i<r.pts.length;i++){ const m=i*5; i?c.lineTo(X(m),Y(r.pts[i])):c.moveTo(X(m),Y(r.pts[i])); } c.lineTo(X(mNow),Y(gNow)); c.stroke();
  c.fillStyle=hormone==='glu'?'#ffa726':hormone==='ins'?'#29b6f6':THEME.ink; c.beginPath(); c.arc(X(mNow),Y(gNow),8,0,7); c.fill();
  readout(c,[`${tx('v.pk')}: ${fmt(r.pk,0)} mg/dL`,`${tx('v.end')}: ${fmt(r.end,0)} mg/dL`],gx+10,gyb-gh-40);
},
problems(p,r){
  const P=Math.round(r.est), R=Math.round(r.R), k=P>180?'high':P>140?'mid':'ok';
  const cur={from:true,q:tx('q1',{G0:fmt(p.G0),c:fmt(p.c),ins:fmt(p.ins)}),steps:[`0.8 × ${fmt(p.c)} × 100 ÷ ${fmt(p.ins)} = ${R} mg/dL`,`${fmt(p.G0)} + ${R} = ${P} mg/dL`,tx('s1.'+k,{P})],ans:tx('a1',{P})};
  const m=pick([4.5,5,5.5,6,6.5,7.5]), v=Math.round(m*18), kv=v<=100?'ok':v<=125?'mid':'high';
  const q2={q:tx('q2',{m}),steps:[`${m} × 18 = ${v} mg/dL`,tx('s2.'+kv,{v})],ans:tx('a2',{v})};
  const a=pick([150,160,170]), b=pick([90,100]), h=pick([2,3,4]), d=a-b;
  const q3={q:tx('q3',{a,b,h}),steps:[`${a} − ${b} = ${d} mg/dL`,`${d} ÷ ${h} = ${fmt(d/h,1)}`],ans:tx('a3',{r:fmt(d/h,1)})};
  const g=pick([80,90,100,120]), u=pick([8,10]);
  const q4={q:tx('q4',{g,u}),steps:[`${g} ÷ ${u} = ${fmt(g/u,1)}`,tx('s4b')],ans:tx('a4',{h:fmt(g/u,1)})};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,4)];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase().slice(0,16);
  nums.forEach(n=>{ if(n.kind==='mass'){ setP('c',n.v*n.f*1000); n.kind='used'; return; } if(n.kind) return; const a=aft(n);
    if(/^mmol/.test(a)||x.has(a,x.KW.mmol)){ setP('G0',n.v*18,tx('p.G0')+' = '+fmt(n.v*18,0)+' mg/dL'); n.kind='used'; }
    else if(/^mg/.test(a)){ setP('G0',n.v); n.kind='used'; }
    else if(/^%/.test(a)){ setP('ins',n.v); n.kind='used'; }
    else if(x.has(a,x.KW.gram)){ setP('c',n.v); n.kind='used'; }
    else if(x.has(a,x.KW.hr)){ setP('a',n.v*60); n.kind='used'; }
    else if(x.has(a,x.KW.min)){ setP('a',n.v); n.kind='used'; } }); },
tests:[
  ["en","blood glucose after a meal of 75 g of carbohydrate, fasting level 90 mg/dL","meal",{"G0":90,"c":75,"ins":100,"a":0}],
  ["en","blood sugar during a cricket match, playing 90 minutes after a 30 g snack","cricket",{"G0":90,"c":30,"ins":100,"a":90}],
  ["en","skipping breakfast: blood glucose 85 mg/dL, 45 minutes of PE, glucagon","breakfast",{"G0":85,"c":0,"ins":100,"a":45}],
  ["en","fasting overnight: glucagon keeps blood glucose steady at 92 mg/dL","fasting",{"G0":92,"c":0,"ins":100,"a":0}],
  ["en","insulin response 50 %, 60 g of carbohydrate, blood sugar","fasting",{"G0":92,"c":60,"ins":50,"a":0}],
  ["es","glucosa en sangre después de una comida con 75 g de carbohidratos","meal",{"G0":90,"c":75,"ins":100,"a":0}],
  ["hi","क्रिकेट मैच में रक्त शर्करा, 90 मिनट खेल","cricket",{"G0":90,"c":30,"ins":100,"a":90}],
  ["te","అల్పాహారం మానేస్తే రక్తంలో చక్కెర, గ్లూకగాన్","breakfast",{"G0":85,"c":0,"ins":100,"a":45}],
  ["ta","இரவு முழுவதும் உண்ணாமல் இருக்கும்போது இரத்தச் சர்க்கரை, குளுகோகான்","fasting",{"G0":92,"c":0,"ins":100,"a":0}],
  ["kn","ಊಟದ ನಂತರ ರಕ್ತದ ಸಕ್ಕರೆ, ಇನ್ಸುಲಿನ್, 75 ಗ್ರಾಂ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","meal",{"G0":90,"c":75,"ins":100,"a":0}]
],
i18n:{
 en:{
   "sw.ex_meal":"You eat a big lunch with {c} g (grams) of carbohydrate (starch and sugar).","sw.ex_cricket":"You play cricket for {a} minutes after a snack with {c} g (grams) of carbohydrate.","sw.ex_breakfast":"You skip breakfast and walk to school for {a} minutes.","sw.ex_fasting":"You sleep through the night without eating.","sw.start":"Blood sugar (glucose) starts at {g} mg/dL (milligrams in each tenth of a litre of blood).","sw.idea":"The <b>pancreas</b> works like a see-saw. Sugar too high: it sends <b>insulin</b> (a chemical messenger), so cells take sugar in and the liver stores it. Sugar too low: it sends <b>glucagon</b>, so the liver lets sugar out.","sw.rise":"The carbohydrate turns into sugar in the blood: it rises to about <b>{pk} mg/dL</b> after {tp} minutes.","sw.drift":"No food comes in, and the brain and muscles keep using sugar, so the level drifts down.","sw.driftA":"No food comes in, and the brain and muscles (and the activity) keep using sugar, so the level drifts down.","sw.back":"Insulin brings it back down: after 3 hours it is <b>{end} mg/dL</b>. This acting against a change is called negative feedback.","sw.highIns":"Above 180 is high. With a weak insulin response ({ins} %), sugar stays high for longer, as in diabetes.","sw.highC":"Above 180 is high: {c} g is a very big load of carbohydrate at once.","sw.doc":"Only a doctor can test for diabetes.","sw.low":"Below about 70 is low: a person may feel shaky. Eat something, tell an adult, and see a doctor if it happens often.","sw.ok":"That stays in the usual range. This is a simple model; anyone worried about blood sugar should see a doctor.","sw.tryIns":"Try it: lower the \"insulin response\" slider and watch the curve climb above the green \"usual range\" band.","sw.tryC":"Try it: raise the \"carbohydrate eaten\" slider and watch the curve rise, then fall back as insulin works.","sw.level":"As it falls, glucagon makes the liver release stored sugar, so it does not keep falling: it levels off near <b>{lo} mg/dL</b>.","sw.levelE":"As it falls, glucagon makes the liver release stored sugar, so it does not keep falling: it levels off near <b>{lo} mg/dL</b> ({end} after 3 hours).",
  "dt1":"The pancreas is both exocrine (digestive juice) and endocrine: its islets of Langerhans hold β-cells, which make insulin (cells take up glucose, liver stores glycogen), and α-cells, which make glucagon (liver breaks glycogen and makes new glucose). The two act like a see-saw to keep blood glucose steady.","qz1":"Insulin or glucagon? {x}","sz1":"Insulin lowers blood glucose; glucagon raises it.","qz1.k0":"Blood glucose is high one hour after lunch.","qz1.a0":"insulin from the β-cells","qz1.k1":"A student has not eaten since last night.","qz1.a1":"glucagon from the α-cells","qz1.k2":"The liver breaks glycogen into glucose.","qz1.a2":"glucagon","qz1.k3":"Muscle and fat cells take up more glucose.","qz1.a3":"insulin",
  "name":"Hormones & Blood Glucose",
  "short":"insulin ↓ · glucagon ↑",
  "fsub":"insulin brings a high level down, glucagon brings a low level up (negative feedback); classroom model of the rise after a meal",
  "idea":"After a meal glucose enters the blood. The pancreas senses the rise and releases insulin, so cells take glucose in and the liver stores it. When the level falls, the pancreas releases glucagon and the liver releases glucose. This feedback keeps blood glucose in a narrow range.",
  "p.G0":"starting blood glucose","p.c":"carbohydrate eaten","p.ins":"insulin response","p.a":"physical activity (minutes)","u.min":"{m} min",
  "ex.meal":"🍛 After a meal","ex.cricket":"🏏 During a cricket match","ex.breakfast":"🎒 Skipping breakfast","ex.fasting":"🌙 Fasting overnight",
  "v.pk":"highest level","v.end":"after 3 hours","v.lo":"lowest level","v.st":"range",
  "st.ok":"usual range","st.high":"high (see a doctor if this happens often)","st.low":"low",
  "t1.food":"Starting at {G0} mg/dL, {c} g of carbohydrate takes blood glucose up to about {pk} mg/dL after {tp} minutes.",
  "t1.none":"No food: starting at {G0} mg/dL, the level drifts to {end} mg/dL over 3 hours as the brain and muscles use glucose.",
  "t2.ins":"The rise makes the pancreas release insulin: cells take in glucose and the liver stores it as glycogen, so after 3 hours the level is {end} mg/dL.",
  "t2.glu":"When the level falls (lowest {lo} mg/dL), the pancreas releases glucagon: the liver turns glycogen back into glucose. This is negative feedback.",
  "t3.meal":"Ask: why does the level rise 30–60 minutes after lunch and then fall back by itself?",
  "t3.cricket":"In a long match muscles use glucose fast; a banana or a drink at the break tops it up, and glucagon keeps the level from falling too far.",
  "t3.breakfast":"Without breakfast the level drifts down during the morning; glucagon holds it up, but many students feel tired and find it hard to focus.",
  "t3.fasting":"Overnight there is no food: glucagon makes the liver release stored glycogen as glucose, so the level stays steady while we sleep.",
  "t4.ok":"Health note: this is a simple teaching model and real values differ between people. Anyone worried about their blood sugar should see a doctor.",
  "t4.high":"With a weak insulin response ({ins} %) the level stays high for longer, as in diabetes. Only a doctor can test for and treat diabetes.",
  "t4.low":"Below about 70 mg/dL is low: a person may feel shaky or dizzy. They should eat something and tell an adult; if it happens often, see a doctor.",
  "c.min":"minutes after the start","c.pan":"pancreas","c.liver":"liver","c.blood":"blood","c.ins":"insulin","c.glu":"glucagon","c.band":"usual range",
  "c.in":"liver stores glucose","c.out":"liver releases glucose",
  "q1":"On the board: starting level {G0} mg/dL, {c} g of carbohydrate, insulin response {ins} %. Using rise ≈ 0.8 × carbs × 100 ÷ insulin response, estimate the peak.",
  "s1.ok":"{P} mg/dL is in the usual range after a meal (below about 140)",
  "s1.mid":"{P} mg/dL is a little above 140 but below 180",
  "s1.high":"{P} mg/dL is above 180: high, insulin is not keeping up",
  "a1":"about {P} mg/dL",
  "q2":"A fasting reading on a glucose meter is {m} mmol/L. What is it in mg/dL? (1 mmol/L ≈ 18 mg/dL)",
  "s2.ok":"{v} mg/dL is in the usual fasting range (about 70–100)",
  "s2.mid":"{v} mg/dL is above the usual fasting range (70–100); a doctor can check it",
  "s2.high":"{v} mg/dL is well above the usual fasting range: this needs a doctor",
  "a2":"{v} mg/dL",
  "q3":"After lunch a student's level is {a} mg/dL; {h} hours later it is {b} mg/dL. What is the average fall per hour, and which hormone causes it?",
  "a3":"{r} mg/dL per hour; insulin (cells and the liver take glucose in)",
  "q4":"The liver stores about {g} g of glycogen. Overnight the body uses about {u} g of glucose per hour. If the liver supplied all of it, how many hours would the store last?",
  "s4b":"Glucagon tells the liver to break glycogen into glucose; the liver can also make new glucose from other substances.",
  "a4":"about {h} hours"
 },
 es:{
   "sw.ex_meal":"Comes un almuerzo grande con {c} g (gramos) de carbohidratos (almidón y azúcar).","sw.ex_cricket":"Juegas al críquet durante {a} minutos después de un tentempié con {c} g (gramos) de carbohidratos.","sw.ex_breakfast":"Te saltas el desayuno y caminas {a} minutos hasta el colegio.","sw.ex_fasting":"Duermes toda la noche sin comer.","sw.start":"El azúcar en sangre (glucosa) empieza en {g} mg/dL (miligramos en cada décima de litro de sangre).","sw.idea":"El <b>páncreas</b> funciona como un balancín. Azúcar demasiado alto: envía <b>insulina</b> (un mensajero químico), así que las células absorben azúcar y el hígado lo guarda. Azúcar demasiado bajo: envía <b>glucagón</b>, así que el hígado libera azúcar.","sw.rise":"Los carbohidratos se convierten en azúcar en la sangre: sube hasta unos <b>{pk} mg/dL</b> a los {tp} minutos.","sw.drift":"No entra comida, y el cerebro y los músculos siguen usando azúcar, así que el nivel va bajando.","sw.driftA":"No entra comida, y el cerebro y los músculos (y la actividad) siguen usando azúcar, así que el nivel va bajando.","sw.back":"La insulina lo hace bajar de nuevo: a las 3 horas está en <b>{end} mg/dL</b>. Esta acción en contra de un cambio se llama retroalimentación negativa.","sw.highIns":"Por encima de 180 es alto. Con una respuesta a la insulina débil ({ins} %), el azúcar se queda alto más tiempo, como en la diabetes.","sw.highC":"Por encima de 180 es alto: {c} g es una carga muy grande de carbohidratos de una vez.","sw.doc":"Solo un médico puede hacer la prueba de la diabetes.","sw.low":"Por debajo de 70 más o menos es bajo: una persona puede sentirse temblorosa. Come algo, avisa a un adulto y ve al médico si pasa a menudo.","sw.ok":"Eso se queda en el rango habitual. Es un modelo sencillo; quien esté preocupado por su azúcar en sangre debe ir al médico.","sw.tryIns":"Pruébalo: baja el control \"respuesta a la insulina\" y mira cómo la curva sube por encima de la franja verde \"rango habitual\".","sw.tryC":"Pruébalo: sube el control \"carbohidratos ingeridos\" y mira cómo la curva sube y luego vuelve a bajar cuando actúa la insulina.","sw.level":"Al bajar, el glucagón hace que el hígado libere azúcar guardado, así que no sigue bajando: se estabiliza cerca de <b>{lo} mg/dL</b>.","sw.levelE":"Al bajar, el glucagón hace que el hígado libere azúcar guardado, así que no sigue bajando: se estabiliza cerca de <b>{lo} mg/dL</b> ({end} a las 3 horas).",
  "dt1":"El páncreas es exocrino (jugo digestivo) y endocrino: sus islotes de Langerhans tienen células β, que fabrican insulina (las células captan glucosa, el hígado guarda glucógeno), y células α, que fabrican glucagón (el hígado rompe el glucógeno y forma glucosa nueva). Las dos actúan como un balancín para mantener estable la glucosa.","qz1":"¿Insulina o glucagón? {x}","sz1":"La insulina baja la glucosa en sangre; el glucagón la sube.","qz1.k0":"La glucosa está alta una hora después del almuerzo.","qz1.a0":"insulina de las células β","qz1.k1":"Un estudiante no ha comido desde anoche.","qz1.a1":"glucagón de las células α","qz1.k2":"El hígado rompe el glucógeno en glucosa.","qz1.a2":"glucagón","qz1.k3":"Las células musculares y grasas captan más glucosa.","qz1.a3":"insulina",
  "name":"Hormonas y glucosa en sangre",
  "short":"insulina ↓ · glucagón ↑",
  "fsub":"la insulina baja un nivel alto, el glucagón sube un nivel bajo (retroalimentación negativa); modelo escolar de la subida tras comer",
  "idea":"Tras una comida la glucosa pasa a la sangre. El páncreas detecta la subida y libera insulina: las células absorben glucosa y el hígado la almacena. Cuando el nivel baja, el páncreas libera glucagón y el hígado suelta glucosa. Esta retroalimentación mantiene la glucosa en un rango estrecho.",
  "p.G0":"glucosa inicial en sangre","p.c":"carbohidratos ingeridos","p.ins":"respuesta a la insulina","p.a":"actividad física (minutos)","u.min":"{m} min",
  "ex.meal":"🍛 Después de comer","ex.cricket":"🏏 Durante un partido de críquet","ex.breakfast":"🎒 Sin desayunar","ex.fasting":"🌙 Ayuno nocturno",
  "v.pk":"nivel máximo","v.end":"a las 3 horas","v.lo":"nivel mínimo","v.st":"rango",
  "st.ok":"rango habitual","st.high":"alto (consulta a un médico si pasa a menudo)","st.low":"bajo",
  "t1.food":"Partiendo de {G0} mg/dL, {c} g de carbohidratos suben la glucosa hasta unos {pk} mg/dL a los {tp} minutos.",
  "t1.none":"Sin comida: desde {G0} mg/dL, el nivel baja a {end} mg/dL en 3 horas porque el cerebro y los músculos usan glucosa.",
  "t2.ins":"La subida hace que el páncreas libere insulina: las células toman glucosa y el hígado la guarda como glucógeno, así que a las 3 horas el nivel es {end} mg/dL.",
  "t2.glu":"Cuando el nivel baja (mínimo {lo} mg/dL), el páncreas libera glucagón: el hígado convierte el glucógeno en glucosa. Es retroalimentación negativa.",
  "t3.meal":"Pregunta: ¿por qué el nivel sube entre 30 y 60 minutos después del almuerzo y luego vuelve a bajar solo?",
  "t3.cricket":"En un partido largo los músculos gastan glucosa rápido; un plátano o una bebida en el descanso la reponen, y el glucagón evita que el nivel baje demasiado.",
  "t3.breakfast":"Sin desayuno el nivel va bajando durante la mañana; el glucagón lo sostiene, pero muchos alumnos se sienten cansados y les cuesta concentrarse.",
  "t3.fasting":"Por la noche no hay comida: el glucagón hace que el hígado libere el glucógeno guardado como glucosa, y el nivel se mantiene estable mientras dormimos.",
  "t4.ok":"Nota de salud: es un modelo escolar sencillo y los valores reales varían entre personas. Quien esté preocupado por su azúcar en sangre debe consultar a un médico.",
  "t4.high":"Con una respuesta débil a la insulina ({ins} %) el nivel sigue alto más tiempo, como en la diabetes. Solo un médico puede diagnosticar y tratar la diabetes.",
  "t4.low":"Por debajo de unos 70 mg/dL es bajo: la persona puede sentir temblores o mareo. Debe comer algo y avisar a un adulto; si pasa a menudo, consultar a un médico.",
  "c.min":"minutos desde el inicio","c.pan":"páncreas","c.liver":"hígado","c.blood":"sangre","c.ins":"insulina","c.glu":"glucagón","c.band":"rango habitual",
  "c.in":"el hígado guarda glucosa","c.out":"el hígado suelta glucosa",
  "q1":"En la pizarra: nivel inicial {G0} mg/dL, {c} g de carbohidratos, respuesta a la insulina {ins} %. Con subida ≈ 0.8 × carbohidratos × 100 ÷ respuesta a la insulina, estima el máximo.",
  "s1.ok":"{P} mg/dL está en el rango habitual tras comer (por debajo de unos 140)",
  "s1.mid":"{P} mg/dL está algo por encima de 140 pero por debajo de 180",
  "s1.high":"{P} mg/dL supera 180: es alto, la insulina no da abasto",
  "a1":"unos {P} mg/dL",
  "q2":"Un glucómetro marca en ayunas {m} mmol/L. ¿Cuánto es en mg/dL? (1 mmol/L ≈ 18 mg/dL)",
  "s2.ok":"{v} mg/dL está en el rango habitual en ayunas (unos 70–100)",
  "s2.mid":"{v} mg/dL está por encima del rango habitual en ayunas (70–100); un médico puede revisarlo",
  "s2.high":"{v} mg/dL está muy por encima del rango habitual en ayunas: hay que ir al médico",
  "a2":"{v} mg/dL",
  "q3":"Después del almuerzo el nivel de un alumno es {a} mg/dL; {h} horas más tarde es {b} mg/dL. ¿Cuánto baja de media por hora y qué hormona lo causa?",
  "a3":"{r} mg/dL por hora; la insulina (las células y el hígado toman glucosa)",
  "q4":"El hígado guarda unos {g} g de glucógeno. Por la noche el cuerpo usa unos {u} g de glucosa por hora. Si el hígado lo aportara todo, ¿cuántas horas duraría la reserva?",
  "s4b":"El glucagón ordena al hígado romper el glucógeno en glucosa; el hígado también puede fabricar glucosa nueva a partir de otras sustancias.",
  "a4":"unas {h} horas"
 },
 hi:{
   "sw.ex_meal":"तुम {c} g (ग्राम) कार्बोहाइड्रेट (स्टार्च और शक्कर) वाला भारी दोपहर का खाना खाते हो।","sw.ex_cricket":"{c} g (ग्राम) कार्बोहाइड्रेट वाला नाश्ता करने के बाद तुम {a} मिनट क्रिकेट खेलते हो।","sw.ex_breakfast":"तुम नाश्ता छोड़ देते हो और {a} मिनट पैदल स्कूल जाते हो।","sw.ex_fasting":"तुम रात भर बिना खाए सोते हो।","sw.start":"रक्त शर्करा (ग्लूकोज़) {g} mg/dL (रक्त के हर दसवें लीटर में मिलीग्राम) से शुरू होती है।","sw.idea":"<b>अग्न्याशय</b> सी-सॉ (ढेंकुली) की तरह काम करता है। शक्कर बहुत ज़्यादा: यह <b>इंसुलिन</b> (एक रासायनिक संदेशवाहक) भेजता है, जिससे कोशिकाएँ शक्कर लेती हैं और यकृत उसे जमा करता है। शक्कर बहुत कम: यह <b>ग्लूकागॉन</b> भेजता है, जिससे यकृत शक्कर छोड़ता है।","sw.rise":"कार्बोहाइड्रेट रक्त में शक्कर बन जाता है: {tp} मिनट बाद यह लगभग <b>{pk} mg/dL</b> तक पहुँचती है।","sw.drift":"कोई खाना नहीं आता, और दिमाग और मांसपेशियाँ शक्कर इस्तेमाल करती रहती हैं, इसलिए स्तर धीरे-धीरे गिरता है।","sw.driftA":"कोई खाना नहीं आता, और दिमाग और मांसपेशियाँ (और गतिविधि) शक्कर इस्तेमाल करती रहती हैं, इसलिए स्तर धीरे-धीरे गिरता है।","sw.back":"इंसुलिन इसे वापस नीचे लाता है: 3 घंटे बाद यह <b>{end} mg/dL</b> है। किसी बदलाव के उलट काम करने को ऋणात्मक पुनर्भरण कहते हैं।","sw.highIns":"180 से ऊपर ज़्यादा है। कमज़ोर इंसुलिन प्रतिक्रिया ({ins} %) में शक्कर देर तक ऊँची रहती है, जैसे मधुमेह में।","sw.highC":"180 से ऊपर ज़्यादा है: एक बार में {c} g कार्बोहाइड्रेट बहुत बड़ा बोझ है।","sw.doc":"मधुमेह की जाँच सिर्फ़ डॉक्टर कर सकते हैं।","sw.low":"लगभग 70 से नीचे कम है: व्यक्ति काँपता हुआ महसूस कर सकता है। कुछ खाओ, किसी बड़े को बताओ, और बार-बार हो तो डॉक्टर को दिखाओ।","sw.ok":"यह सामान्य सीमा में रहता है। यह एक सरल मॉडल है; रक्त शर्करा को लेकर चिंतित कोई भी व्यक्ति डॉक्टर को दिखाए।","sw.tryIns":"करके देखो: \"इंसुलिन की प्रतिक्रिया\" स्लाइडर घटाओ और देखो कि वक्र हरी \"सामान्य सीमा\" पट्टी से ऊपर चढ़ता है।","sw.tryC":"करके देखो: \"खाया गया कार्बोहाइड्रेट\" स्लाइडर बढ़ाओ और देखो कि वक्र ऊपर जाता है, फिर इंसुलिन के काम करने पर वापस गिरता है।","sw.level":"गिरते समय ग्लूकागॉन यकृत से जमा शक्कर छुड़वाता है, इसलिए यह गिरती नहीं रहती: यह लगभग <b>{lo} mg/dL</b> पर टिक जाती है।","sw.levelE":"गिरते समय ग्लूकागॉन यकृत से जमा शक्कर छुड़वाता है, इसलिए यह गिरती नहीं रहती: यह लगभग <b>{lo} mg/dL</b> पर टिक जाती है (3 घंटे बाद {end})।",
  "dt1":"अग्न्याशय बहिःस्रावी (पाचक रस) और अंतःस्रावी दोनों है: इसकी लैंगरहैंस द्वीपिकाओं में β-कोशिकाएँ इंसुलिन बनाती हैं (कोशिकाएँ ग्लूकोस लेती हैं, यकृत ग्लाइकोजन जमा करता है) और α-कोशिकाएँ ग्लूकागॉन बनाती हैं (यकृत ग्लाइकोजन तोड़कर नया ग्लूकोस बनाता है)। दोनों झूले की तरह रक्त ग्लूकोस को स्थिर रखते हैं।","qz1":"इंसुलिन या ग्लूकागॉन? {x}","sz1":"इंसुलिन रक्त ग्लूकोस घटाता है; ग्लूकागॉन बढ़ाता है।","qz1.k0":"दोपहर के भोजन के एक घंटे बाद रक्त ग्लूकोस अधिक है।","qz1.a0":"β-कोशिकाओं का इंसुलिन","qz1.k1":"एक विद्यार्थी ने कल रात से कुछ नहीं खाया।","qz1.a1":"α-कोशिकाओं का ग्लूकागॉन","qz1.k2":"यकृत ग्लाइकोजन को ग्लूकोस में तोड़ता है।","qz1.a2":"ग्लूकागॉन","qz1.k3":"पेशी और वसा कोशिकाएँ अधिक ग्लूकोस लेती हैं।","qz1.a3":"इंसुलिन",
  "name":"हार्मोन और रक्त ग्लूकोज़",
  "short":"इंसुलिन ↓ · ग्लूकागॉन ↑",
  "fsub":"इंसुलिन अधिक स्तर को घटाता है, ग्लूकागॉन कम स्तर को बढ़ाता है (ऋणात्मक पुनर्भरण); भोजन के बाद वृद्धि का कक्षा मॉडल",
  "idea":"भोजन के बाद ग्लूकोज़ रक्त में आता है। अग्न्याशय यह वृद्धि पहचानकर इंसुलिन छोड़ता है, जिससे कोशिकाएँ ग्लूकोज़ लेती हैं और यकृत उसे जमा करता है। स्तर गिरने पर अग्न्याशय ग्लूकागॉन छोड़ता है और यकृत ग्लूकोज़ छोड़ता है। यह पुनर्भरण रक्त ग्लूकोज़ को एक छोटी सीमा में रखता है।",
  "p.G0":"शुरुआती रक्त ग्लूकोज़","p.c":"खाया गया कार्बोहाइड्रेट","p.ins":"इंसुलिन की प्रतिक्रिया","p.a":"शारीरिक गतिविधि (मिनट)","u.min":"{m} मिनट",
  "ex.meal":"🍛 भोजन के बाद","ex.cricket":"🏏 क्रिकेट मैच के दौरान","ex.breakfast":"🎒 नाश्ता छोड़ना","ex.fasting":"🌙 रात भर उपवास",
  "v.pk":"सबसे ऊँचा स्तर","v.end":"3 घंटे बाद","v.lo":"सबसे निचला स्तर","v.st":"सीमा",
  "st.ok":"सामान्य सीमा","st.high":"अधिक (ऐसा बार-बार हो तो डॉक्टर को दिखाएँ)","st.low":"कम",
  "t1.food":"{G0} mg/dL से शुरू होकर {c} g कार्बोहाइड्रेट रक्त ग्लूकोज़ को {tp} मिनट बाद लगभग {pk} mg/dL तक ले जाता है।",
  "t1.none":"भोजन नहीं: {G0} mg/dL से शुरू होकर 3 घंटों में स्तर {end} mg/dL तक आ जाता है, क्योंकि मस्तिष्क और पेशियाँ ग्लूकोज़ खर्च करते हैं।",
  "t2.ins":"वृद्धि से अग्न्याशय इंसुलिन छोड़ता है: कोशिकाएँ ग्लूकोज़ लेती हैं और यकृत उसे ग्लाइकोजन के रूप में जमा करता है, इसलिए 3 घंटे बाद स्तर {end} mg/dL है।",
  "t2.glu":"स्तर गिरने पर (सबसे निचला {lo} mg/dL) अग्न्याशय ग्लूकागॉन छोड़ता है: यकृत ग्लाइकोजन को फिर ग्लूकोज़ में बदलता है। यह ऋणात्मक पुनर्भरण है।",
  "t3.meal":"पूछिए: दोपहर के खाने के 30–60 मिनट बाद स्तर क्यों बढ़ता है और फिर अपने-आप क्यों घट जाता है?",
  "t3.cricket":"लंबे मैच में पेशियाँ ग्लूकोज़ तेज़ी से खर्च करती हैं; विश्राम में केला या पेय उसकी पूर्ति करता है, और ग्लूकागॉन स्तर को बहुत गिरने नहीं देता।",
  "t3.breakfast":"नाश्ते के बिना सुबह भर स्तर धीरे-धीरे घटता है; ग्लूकागॉन उसे थामे रखता है, फिर भी कई विद्यार्थी थकान महसूस करते हैं और ध्यान नहीं लगा पाते।",
  "t3.fasting":"रात में भोजन नहीं होता: ग्लूकागॉन यकृत से जमा ग्लाइकोजन को ग्लूकोज़ के रूप में छुड़वाता है, इसलिए सोते समय स्तर स्थिर रहता है।",
  "t4.ok":"स्वास्थ्य टिप्पणी: यह पढ़ाने का एक सरल मॉडल है और असली मान हर व्यक्ति में अलग होते हैं। रक्त शर्करा को लेकर चिंता हो तो डॉक्टर को दिखाएँ।",
  "t4.high":"इंसुलिन की कमज़ोर प्रतिक्रिया ({ins} %) में स्तर देर तक ऊँचा रहता है, जैसा मधुमेह में होता है। मधुमेह की जाँच और इलाज केवल डॉक्टर कर सकते हैं।",
  "t4.low":"लगभग 70 mg/dL से नीचे स्तर कम है: व्यक्ति को कंपकंपी या चक्कर आ सकते हैं। उसे कुछ खाना चाहिए और किसी बड़े को बताना चाहिए; बार-बार हो तो डॉक्टर को दिखाएँ।",
  "c.min":"शुरुआत से मिनट","c.pan":"अग्न्याशय","c.liver":"यकृत","c.blood":"रक्त","c.ins":"इंसुलिन","c.glu":"ग्लूकागॉन","c.band":"सामान्य सीमा",
  "c.in":"यकृत ग्लूकोज़ जमा करता है","c.out":"यकृत ग्लूकोज़ छोड़ता है",
  "q1":"बोर्ड पर: शुरुआती स्तर {G0} mg/dL, {c} g कार्बोहाइड्रेट, इंसुलिन की प्रतिक्रिया {ins} %। वृद्धि ≈ 0.8 × कार्बोहाइड्रेट × 100 ÷ इंसुलिन प्रतिक्रिया से अधिकतम स्तर का अनुमान लगाइए।",
  "s1.ok":"{P} mg/dL भोजन के बाद की सामान्य सीमा में है (लगभग 140 से कम)",
  "s1.mid":"{P} mg/dL 140 से थोड़ा ऊपर पर 180 से कम है",
  "s1.high":"{P} mg/dL 180 से ऊपर है: अधिक, इंसुलिन साथ नहीं दे पा रहा",
  "a1":"लगभग {P} mg/dL",
  "q2":"ग्लूकोज़ मीटर पर खाली पेट की रीडिंग {m} मिलीमोल प्रति लीटर है। यह mg/dL में कितनी है? (1 मिलीमोल प्रति लीटर ≈ 18 mg/dL)",
  "s2.ok":"{v} mg/dL खाली पेट की सामान्य सीमा (लगभग 70–100) में है",
  "s2.mid":"{v} mg/dL खाली पेट की सामान्य सीमा (70–100) से ऊपर है; डॉक्टर इसकी जाँच कर सकते हैं",
  "s2.high":"{v} mg/dL खाली पेट की सामान्य सीमा से काफ़ी ऊपर है: डॉक्टर को दिखाना ज़रूरी है",
  "a2":"{v} mg/dL",
  "q3":"दोपहर के खाने के बाद एक विद्यार्थी का स्तर {a} mg/dL है; {h} घंटे बाद {b} mg/dL है। प्रति घंटे औसत गिरावट कितनी है और यह कौन-सा हार्मोन करता है?",
  "a3":"{r} mg/dL प्रति घंटा; इंसुलिन (कोशिकाएँ और यकृत ग्लूकोज़ लेते हैं)",
  "q4":"यकृत लगभग {g} g ग्लाइकोजन जमा रखता है। रात में शरीर प्रति घंटे लगभग {u} g ग्लूकोज़ खर्च करता है। यदि सारा यकृत से आए, तो भंडार कितने घंटे चलेगा?",
  "s4b":"ग्लूकागॉन यकृत को ग्लाइकोजन तोड़कर ग्लूकोज़ बनाने को कहता है; यकृत दूसरे पदार्थों से नया ग्लूकोज़ भी बना सकता है।",
  "a4":"लगभग {h} घंटे"
 },
 te:{
   "sw.ex_meal":"నువ్వు {c} g (గ్రాములు) పిండిపదార్థం (గంజిపదార్థం, చక్కెర) ఉన్న పెద్ద మధ్యాహ్న భోజనం తింటావు.","sw.ex_cricket":"{c} g (గ్రాములు) పిండిపదార్థం ఉన్న చిరుతిండి తిన్నాక నువ్వు {a} నిమిషాలు క్రికెట్ ఆడతావు.","sw.ex_breakfast":"నువ్వు అల్పాహారం మానేసి {a} నిమిషాలు బడికి నడుస్తావు.","sw.ex_fasting":"నువ్వు ఏమీ తినకుండా రాత్రంతా నిద్రపోతావు.","sw.start":"రక్తంలో చక్కెర (గ్లూకోజ్) మొదట {g} mg/dL (ప్రతి పదో వంతు లీటరు రక్తంలో మిల్లీగ్రాములు).","sw.idea":"<b>క్లోమం</b> ఉయ్యాల బల్ల (సీసా) లాగా పనిచేస్తుంది. చక్కెర మరీ ఎక్కువైతే: అది <b>ఇన్సులిన్</b> (రసాయన దూత) పంపుతుంది, దాంతో కణాలు చక్కెరను లోపలికి తీసుకుంటాయి, కాలేయం దాన్ని నిల్వ చేస్తుంది. చక్కెర మరీ తక్కువైతే: అది <b>గ్లూకగాన్</b> పంపుతుంది, దాంతో కాలేయం చక్కెరను విడుదల చేస్తుంది.","sw.rise":"పిండిపదార్థం రక్తంలో చక్కెరగా మారుతుంది: {tp} నిమిషాల తర్వాత అది సుమారు <b>{pk} mg/dL</b> వరకు పెరుగుతుంది.","sw.drift":"ఆహారం రాదు, మెదడు, కండరాలు చక్కెరను వాడుతూనే ఉంటాయి, కాబట్టి స్థాయి మెల్లగా తగ్గుతుంది.","sw.driftA":"ఆహారం రాదు, మెదడు, కండరాలు (శ్రమ కూడా) చక్కెరను వాడుతూనే ఉంటాయి, కాబట్టి స్థాయి మెల్లగా తగ్గుతుంది.","sw.back":"ఇన్సులిన్ దాన్ని మళ్లీ కిందికి తెస్తుంది: 3 గంటల తర్వాత అది <b>{end} mg/dL</b>. మార్పుకు వ్యతిరేకంగా పనిచేసే దీన్ని రుణాత్మక పునఃపోషణ అంటారు.","sw.highIns":"180 కంటే పైన ఎక్కువ. బలహీన ఇన్సులిన్ ప్రతిస్పందన ({ins} %) ఉంటే, మధుమేహంలో లాగా చక్కెర ఎక్కువసేపు ఎక్కువగానే ఉంటుంది.","sw.highC":"180 కంటే పైన ఎక్కువ: ఒకేసారి {c} g పిండిపదార్థం చాలా పెద్ద భారం.","sw.doc":"మధుమేహాన్ని డాక్టర్ మాత్రమే పరీక్షించగలరు.","sw.low":"సుమారు 70 కంటే తక్కువ అంటే తక్కువ: వ్యక్తికి వణుకు అనిపించవచ్చు. ఏదైనా తిను, పెద్దవారికి చెప్పు, తరచుగా జరిగితే డాక్టర్‌ను కలువు.","sw.ok":"అది సాధారణ పరిధిలోనే ఉంటుంది. ఇది ఒక సాధారణ నమూనా; రక్తంలో చక్కెర గురించి ఆందోళన ఉన్నవారు డాక్టర్‌ను కలవాలి.","sw.tryIns":"ప్రయత్నించు: \"ఇన్సులిన్ ప్రతిస్పందన\" స్లైడర్‌ను తగ్గించి, వక్రం ఆకుపచ్చ \"సాధారణ పరిధి\" పట్టీ పైకి ఎక్కడం చూడు.","sw.tryC":"ప్రయత్నించు: \"తిన్న పిండిపదార్థం\" స్లైడర్‌ను పెంచి, వక్రం పెరిగి, ఇన్సులిన్ పనిచేయగానే మళ్లీ తగ్గడం చూడు.","sw.level":"తగ్గుతున్నప్పుడు గ్లూకగాన్ కాలేయం నిల్వ చక్కెరను విడుదల చేసేలా చేస్తుంది, కాబట్టి అది తగ్గుతూనే ఉండదు: సుమారు <b>{lo} mg/dL</b> దగ్గర నిలకడగా ఉంటుంది.","sw.levelE":"తగ్గుతున్నప్పుడు గ్లూకగాన్ కాలేయం నిల్వ చక్కెరను విడుదల చేసేలా చేస్తుంది, కాబట్టి అది తగ్గుతూనే ఉండదు: సుమారు <b>{lo} mg/dL</b> దగ్గర నిలకడగా ఉంటుంది (3 గంటల తర్వాత {end}).",
  "dt1":"క్లోమం బహిఃస్రావి (జీర్ణరసం), అంతఃస్రావి రెండూ: దానిలోని లాంగర్‌హాన్స్ ద్వీపాల్లో β-కణాలు ఇన్సులిన్ (కణాలు గ్లూకోజ్ తీసుకుంటాయి, కాలేయం గ్లైకోజెన్ నిల్వ చేస్తుంది), α-కణాలు గ్లూకగాన్ (కాలేయం గ్లైకోజెన్ విడగొట్టి కొత్త గ్లూకోజ్ చేస్తుంది) తయారుచేస్తాయి. రెండూ ఉయ్యాలలా రక్త గ్లూకోజ్‌ను స్థిరంగా ఉంచుతాయి.","qz1":"ఇన్సులినా, గ్లూకగానా? {x}","sz1":"ఇన్సులిన్ రక్త గ్లూకోజ్‌ను తగ్గిస్తుంది; గ్లూకగాన్ పెంచుతుంది.","qz1.k0":"మధ్యాహ్న భోజనం తర్వాత గంటకు రక్త గ్లూకోజ్ ఎక్కువగా ఉంది.","qz1.a0":"β-కణాల ఇన్సులిన్","qz1.k1":"ఒక విద్యార్థి నిన్న రాత్రి నుండి ఏమీ తినలేదు.","qz1.a1":"α-కణాల గ్లూకగాన్","qz1.k2":"కాలేయం గ్లైకోజెన్‌ను గ్లూకోజ్‌గా విడగొడుతుంది.","qz1.a2":"గ్లూకగాన్","qz1.k3":"కండర, కొవ్వు కణాలు ఎక్కువ గ్లూకోజ్ తీసుకుంటాయి.","qz1.a3":"ఇన్సులిన్",
  "name":"హార్మోన్లు, రక్తంలో గ్లూకోజ్",
  "short":"ఇన్సులిన్ ↓ · గ్లూకగాన్ ↑",
  "fsub":"ఇన్సులిన్ ఎక్కువ స్థాయిని తగ్గిస్తుంది, గ్లూకగాన్ తక్కువ స్థాయిని పెంచుతుంది (రుణాత్మక పునఃపోషణ); భోజనం తర్వాత పెరుగుదలకు తరగతి నమూనా",
  "idea":"భోజనం తర్వాత గ్లూకోజ్ రక్తంలోకి చేరుతుంది. క్లోమం ఈ పెరుగుదలను గుర్తించి ఇన్సులిన్ విడుదల చేస్తుంది, కణాలు గ్లూకోజ్ తీసుకుంటాయి, కాలేయం దాన్ని నిల్వ చేస్తుంది. స్థాయి పడిపోతే క్లోమం గ్లూకగాన్ విడుదల చేస్తుంది, కాలేయం గ్లూకోజ్ విడుదల చేస్తుంది. ఈ పునఃపోషణ రక్తంలో గ్లూకోజ్‌ను చిన్న పరిధిలో ఉంచుతుంది.",
  "p.G0":"మొదటి రక్త గ్లూకోజ్","p.c":"తిన్న పిండిపదార్థం","p.ins":"ఇన్సులిన్ ప్రతిస్పందన","p.a":"శారీరక శ్రమ (నిమిషాలు)","u.min":"{m} నిమిషాలు",
  "ex.meal":"🍛 భోజనం తర్వాత","ex.cricket":"🏏 క్రికెట్ మ్యాచ్ సమయంలో","ex.breakfast":"🎒 అల్పాహారం మానేయడం","ex.fasting":"🌙 రాత్రంతా ఉపవాసం",
  "v.pk":"అత్యధిక స్థాయి","v.end":"3 గంటల తర్వాత","v.lo":"అత్యల్ప స్థాయి","v.st":"పరిధి",
  "st.ok":"సాధారణ పరిధి","st.high":"ఎక్కువ (తరచుగా ఇలా అయితే డాక్టర్‌ను కలవండి)","st.low":"తక్కువ",
  "t1.food":"{G0} mg/dL నుండి మొదలై, {c} g పిండిపదార్థం రక్తంలో గ్లూకోజ్‌ను {tp} నిమిషాల తర్వాత సుమారు {pk} mg/dL కి పెంచుతుంది.",
  "t1.none":"ఆహారం లేదు: {G0} mg/dL నుండి మొదలై, మెదడు, కండరాలు గ్లూకోజ్ వాడటంతో 3 గంటల్లో స్థాయి {end} mg/dL కి దిగుతుంది.",
  "t2.ins":"పెరుగుదల వల్ల క్లోమం ఇన్సులిన్ విడుదల చేస్తుంది: కణాలు గ్లూకోజ్ తీసుకుంటాయి, కాలేయం దాన్ని గ్లైకోజెన్‌గా నిల్వ చేస్తుంది, కాబట్టి 3 గంటల తర్వాత స్థాయి {end} mg/dL.",
  "t2.glu":"స్థాయి పడిపోతే (అత్యల్పం {lo} mg/dL) క్లోమం గ్లూకగాన్ విడుదల చేస్తుంది: కాలేయం గ్లైకోజెన్‌ను మళ్లీ గ్లూకోజ్‌గా మారుస్తుంది. ఇదే రుణాత్మక పునఃపోషణ.",
  "t3.meal":"అడగండి: మధ్యాహ్న భోజనం తర్వాత 30–60 నిమిషాల్లో స్థాయి ఎందుకు పెరిగి, తర్వాత దానంతట అదే ఎందుకు తగ్గుతుంది?",
  "t3.cricket":"పొడవైన మ్యాచ్‌లో కండరాలు గ్లూకోజ్‌ను వేగంగా వాడతాయి; విరామంలో అరటిపండు లేదా పానీయం దాన్ని భర్తీ చేస్తుంది, గ్లూకగాన్ స్థాయి మరీ పడిపోకుండా చూస్తుంది.",
  "t3.breakfast":"అల్పాహారం లేకపోతే ఉదయమంతా స్థాయి మెల్లగా తగ్గుతుంది; గ్లూకగాన్ దాన్ని నిలబెడుతుంది, అయినా చాలా మంది విద్యార్థులకు అలసటగా ఉండి ఏకాగ్రత కుదరదు.",
  "t3.fasting":"రాత్రి ఆహారం ఉండదు: గ్లూకగాన్ వల్ల కాలేయం నిల్వ ఉన్న గ్లైకోజెన్‌ను గ్లూకోజ్‌గా విడుదల చేస్తుంది, కాబట్టి నిద్రలో స్థాయి స్థిరంగా ఉంటుంది.",
  "t4.ok":"ఆరోగ్య గమనిక: ఇది బోధన కోసం ఒక సరళమైన నమూనా, నిజమైన విలువలు వ్యక్తిని బట్టి మారుతాయి. రక్తంలో చక్కెర గురించి ఆందోళన ఉంటే డాక్టర్‌ను కలవండి.",
  "t4.high":"ఇన్సులిన్ ప్రతిస్పందన బలహీనంగా ({ins} %) ఉంటే స్థాయి ఎక్కువసేపు ఎక్కువగానే ఉంటుంది, మధుమేహంలో లాగా. మధుమేహాన్ని పరీక్షించి చికిత్స చేయగలిగేది డాక్టర్ మాత్రమే.",
  "t4.low":"సుమారు 70 mg/dL కంటే తక్కువ అంటే తక్కువ స్థాయి: వణుకు లేదా తల తిరగడం రావచ్చు. ఏదైనా తిని పెద్దవారికి చెప్పాలి; తరచుగా జరిగితే డాక్టర్‌ను కలవాలి.",
  "c.min":"మొదలైనప్పటి నుండి నిమిషాలు","c.pan":"క్లోమం","c.liver":"కాలేయం","c.blood":"రక్తం","c.ins":"ఇన్సులిన్","c.glu":"గ్లూకగాన్","c.band":"సాధారణ పరిధి",
  "c.in":"కాలేయం గ్లూకోజ్ నిల్వ చేస్తుంది","c.out":"కాలేయం గ్లూకోజ్ విడుదల చేస్తుంది",
  "q1":"బోర్డుపై: మొదటి స్థాయి {G0} mg/dL, {c} g పిండిపదార్థం, ఇన్సులిన్ ప్రతిస్పందన {ins} %. పెరుగుదల ≈ 0.8 × పిండిపదార్థం × 100 ÷ ఇన్సులిన్ ప్రతిస్పందన వాడి అత్యధిక స్థాయిని అంచనా వేయండి.",
  "s1.ok":"{P} mg/dL భోజనం తర్వాతి సాధారణ పరిధిలో ఉంది (సుమారు 140 లోపు)",
  "s1.mid":"{P} mg/dL 140 కంటే కొంచెం ఎక్కువ, కానీ 180 కంటే తక్కువ",
  "s1.high":"{P} mg/dL 180 దాటింది: ఎక్కువ, ఇన్సులిన్ సరిపోవడం లేదు",
  "a1":"సుమారు {P} mg/dL",
  "q2":"గ్లూకోజ్ మీటర్‌పై పరగడుపు రీడింగ్ {m} మిల్లీమోల్/లీటర్. ఇది mg/dL లో ఎంత? (1 మిల్లీమోల్/లీటర్ ≈ 18 mg/dL)",
  "s2.ok":"{v} mg/dL పరగడుపు సాధారణ పరిధిలో (సుమారు 70–100) ఉంది",
  "s2.mid":"{v} mg/dL పరగడుపు సాధారణ పరిధి (70–100) కంటే ఎక్కువ; డాక్టర్ దీన్ని పరీక్షించగలరు",
  "s2.high":"{v} mg/dL పరగడుపు సాధారణ పరిధి కంటే చాలా ఎక్కువ: డాక్టర్‌ను కలవాలి",
  "a2":"{v} mg/dL",
  "q3":"మధ్యాహ్న భోజనం తర్వాత ఒక విద్యార్థి స్థాయి {a} mg/dL; {h} గంటల తర్వాత {b} mg/dL. గంటకు సగటు తగ్గుదల ఎంత, దీనికి కారణమైన హార్మోన్ ఏది?",
  "a3":"గంటకు {r} mg/dL; ఇన్సులిన్ (కణాలు, కాలేయం గ్లూకోజ్ తీసుకుంటాయి)",
  "q4":"కాలేయం సుమారు {g} g గ్లైకోజెన్ నిల్వ చేస్తుంది. రాత్రి శరీరం గంటకు సుమారు {u} g గ్లూకోజ్ వాడుతుంది. అంతా కాలేయమే ఇస్తే నిల్వ ఎన్ని గంటలు సరిపోతుంది?",
  "s4b":"గ్లూకగాన్ కాలేయానికి గ్లైకోజెన్‌ను గ్లూకోజ్‌గా విడగొట్టమని చెబుతుంది; కాలేయం ఇతర పదార్థాల నుండి కొత్త గ్లూకోజ్‌ను కూడా తయారు చేయగలదు.",
  "a4":"సుమారు {h} గంటలు"
 },
 ta:{
   "sw.ex_meal":"நீ {c} g (கிராம்) மாவுச்சத்து (ஸ்டார்ச், சர்க்கரை) உள்ள பெரிய மதிய உணவைச் சாப்பிடுகிறாய்.","sw.ex_cricket":"{c} g (கிராம்) மாவுச்சத்து உள்ள சிற்றுண்டிக்குப் பிறகு நீ {a} நிமிடங்கள் கிரிக்கெட் விளையாடுகிறாய்.","sw.ex_breakfast":"நீ காலை உணவைத் தவிர்த்து {a} நிமிடங்கள் பள்ளிக்கு நடக்கிறாய்.","sw.ex_fasting":"நீ எதுவும் சாப்பிடாமல் இரவு முழுவதும் தூங்குகிறாய்.","sw.start":"இரத்தச் சர்க்கரை (குளுக்கோஸ்) தொடக்கத்தில் {g} mg/dL (ஒவ்வொரு பத்தில் ஒரு லிட்டர் இரத்தத்திலும் மில்லிகிராம்).","sw.idea":"<b>கணையம்</b> ஏற்ற இறக்கப் பலகை (சீ-சா) போலச் செயல்படுகிறது. சர்க்கரை மிக அதிகம் என்றால்: அது <b>இன்சுலின்</b> (ஒரு வேதித் தூதர்) அனுப்புகிறது, அதனால் செல்கள் சர்க்கரையை உள்ளே எடுக்கின்றன, கல்லீரல் அதைச் சேமிக்கிறது. சர்க்கரை மிகக் குறைவு என்றால்: அது <b>குளுகோகான்</b> அனுப்புகிறது, அதனால் கல்லீரல் சர்க்கரையை வெளியிடுகிறது.","sw.rise":"மாவுச்சத்து இரத்தத்தில் சர்க்கரையாக மாறுகிறது: {tp} நிமிடங்களுக்குப் பிறகு அது சுமார் <b>{pk} mg/dL</b> வரை உயர்கிறது.","sw.drift":"உணவு வருவதில்லை, மூளையும் தசைகளும் சர்க்கரையைப் பயன்படுத்திக்கொண்டே இருக்கின்றன, எனவே அளவு மெல்லக் குறைகிறது.","sw.driftA":"உணவு வருவதில்லை, மூளையும் தசைகளும் (உழைப்பும்) சர்க்கரையைப் பயன்படுத்திக்கொண்டே இருக்கின்றன, எனவே அளவு மெல்லக் குறைகிறது.","sw.back":"இன்சுலின் அதை மீண்டும் கீழே கொண்டுவருகிறது: 3 மணி நேரத்துக்குப் பிறகு அது <b>{end} mg/dL</b>. மாற்றத்துக்கு எதிராகச் செயல்படும் இதற்கு எதிர்மறை பின்னூட்டம் என்று பெயர்.","sw.highIns":"180 அளவுக்கு மேல் அதிகம். இன்சுலின் எதிர்வினை பலவீனமாக இருந்தால் ({ins} %), நீரிழிவில் போலச் சர்க்கரை நீண்ட நேரம் அதிகமாகவே இருக்கும்.","sw.highC":"180 அளவுக்கு மேல் அதிகம்: ஒரே நேரத்தில் {c} g மாவுச்சத்து மிகப் பெரிய சுமை.","sw.doc":"நீரிழிவைச் சோதிக்க மருத்துவரால் மட்டுமே முடியும்.","sw.low":"சுமார் 70 அளவுக்குக் கீழே குறைவு: ஒருவருக்கு நடுக்கம் வரலாம். ஏதாவது சாப்பிடு, பெரியவரிடம் சொல், அடிக்கடி நடந்தால் மருத்துவரைப் பார்.","sw.ok":"அது வழக்கமான வரம்பிலேயே இருக்கிறது. இது ஒரு எளிய மாதிரி; இரத்தச் சர்க்கரை பற்றிக் கவலைப்படும் எவரும் மருத்துவரைப் பார்க்க வேண்டும்.","sw.tryIns":"செய்து பார்: \"இன்சுலின் எதிர்வினை\" நழுவியைக் குறைத்து, வளைவு பச்சை \"வழக்கமான வரம்பு\" பட்டைக்கு மேலே ஏறுவதைப் பார்.","sw.tryC":"செய்து பார்: \"உண்ட மாவுச்சத்து\" நழுவியை உயர்த்தி, வளைவு ஏறி, இன்சுலின் செயல்படும்போது மீண்டும் இறங்குவதைப் பார்.","sw.level":"குறையும்போது குளுகோகான் கல்லீரலைச் சேமித்த சர்க்கரையை வெளியிடச் செய்கிறது, எனவே அது தொடர்ந்து குறைவதில்லை: சுமார் <b>{lo} mg/dL</b> அளவில் நிலைபெறுகிறது.","sw.levelE":"குறையும்போது குளுகோகான் கல்லீரலைச் சேமித்த சர்க்கரையை வெளியிடச் செய்கிறது, எனவே அது தொடர்ந்து குறைவதில்லை: சுமார் <b>{lo} mg/dL</b> அளவில் நிலைபெறுகிறது (3 மணி நேரத்துக்குப் பிறகு {end}).",
  "dt1":"கணையம் புறச்சுரப்பியும் (செரிமானச் சாறு) அகச்சுரப்பியும் ஆகும்: அதன் லாங்கர்ஹான்ஸ் திட்டுகளில் β-செல்கள் இன்சுலினைச் (செல்கள் குளுக்கோஸை எடுக்கும், கல்லீரல் கிளைக்கோஜனைச் சேமிக்கும்), α-செல்கள் குளுக்ககானைச் (கல்லீரல் கிளைக்கோஜனை உடைத்துப் புதிய குளுக்கோஸ் உருவாக்கும்) சுரக்கின்றன. இரண்டும் ஊஞ்சல் போல இரத்த குளுக்கோஸை நிலையாக வைக்கின்றன.","qz1":"இன்சுலினா, குளுக்ககானா? {x}","sz1":"இன்சுலின் இரத்த குளுக்கோஸைக் குறைக்கும்; குளுக்ககான் உயர்த்தும்.","qz1.k0":"மதிய உணவுக்கு ஒரு மணி நேரம் கழித்து இரத்த குளுக்கோஸ் அதிகம்.","qz1.a0":"β-செல்களின் இன்சுலின்","qz1.k1":"ஒரு மாணவர் நேற்று இரவு முதல் எதுவும் சாப்பிடவில்லை.","qz1.a1":"α-செல்களின் குளுக்ககான்","qz1.k2":"கல்லீரல் கிளைக்கோஜனை குளுக்கோஸாக உடைக்கிறது.","qz1.a2":"குளுக்ககான்","qz1.k3":"தசை, கொழுப்புச் செல்கள் அதிக குளுக்கோஸை எடுக்கின்றன.","qz1.a3":"இன்சுலின்",
  "name":"ஹார்மோன்களும் இரத்த குளுக்கோஸும்",
  "short":"இன்சுலின் ↓ · குளுகோகான் ↑",
  "fsub":"இன்சுலின் அதிக அளவைக் குறைக்கிறது, குளுகோகான் குறைந்த அளவை உயர்த்துகிறது (எதிர்மறை பின்னூட்டம்); உணவுக்குப் பின் உயர்வுக்கான வகுப்பறை மாதிரி",
  "idea":"உணவுக்குப் பின் குளுக்கோஸ் இரத்தத்தில் சேர்கிறது. கணையம் இந்த உயர்வை உணர்ந்து இன்சுலினை வெளியிடுகிறது; செல்கள் குளுக்கோஸை எடுத்துக்கொள்கின்றன, கல்லீரல் அதைச் சேமிக்கிறது. அளவு குறைந்தால் கணையம் குளுகோகானை வெளியிடுகிறது, கல்லீரல் குளுக்கோஸை விடுவிக்கிறது. இந்தப் பின்னூட்டம் இரத்த குளுக்கோஸைக் குறுகிய வரம்பில் வைக்கிறது.",
  "p.G0":"தொடக்க இரத்த குளுக்கோஸ்","p.c":"உண்ட மாவுச்சத்து","p.ins":"இன்சுலின் எதிர்வினை","p.a":"உடல் உழைப்பு (நிமிடங்கள்)","u.min":"{m} நிமிடம்",
  "ex.meal":"🍛 உணவுக்குப் பின்","ex.cricket":"🏏 கிரிக்கெட் போட்டியின்போது","ex.breakfast":"🎒 காலை உணவைத் தவிர்த்தல்","ex.fasting":"🌙 இரவு முழுவதும் உண்ணாமை",
  "v.pk":"அதிகபட்ச அளவு","v.end":"3 மணி நேரத்துக்குப் பின்","v.lo":"குறைந்தபட்ச அளவு","v.st":"வரம்பு",
  "st.ok":"வழக்கமான வரம்பு","st.high":"அதிகம் (அடிக்கடி இப்படி இருந்தால் மருத்துவரைப் பாருங்கள்)","st.low":"குறைவு",
  "t1.food":"{G0} mg/dL இலிருந்து தொடங்கி, {c} g மாவுச்சத்து இரத்த குளுக்கோஸை {tp} நிமிடத்தில் சுமார் {pk} mg/dL வரை உயர்த்துகிறது.",
  "t1.none":"உணவு இல்லை: {G0} mg/dL இலிருந்து தொடங்கி, மூளையும் தசைகளும் குளுக்கோஸைப் பயன்படுத்துவதால் 3 மணி நேரத்தில் அளவு {end} mg/dL ஆகிறது.",
  "t2.ins":"உயர்வால் கணையம் இன்சுலினை வெளியிடுகிறது: செல்கள் குளுக்கோஸை எடுக்கின்றன, கல்லீரல் அதை கிளைக்கோஜனாகச் சேமிக்கிறது; எனவே 3 மணி நேரத்தில் அளவு {end} mg/dL.",
  "t2.glu":"அளவு குறையும்போது (குறைந்தபட்சம் {lo} mg/dL) கணையம் குளுகோகானை வெளியிடுகிறது: கல்லீரல் கிளைக்கோஜனை மீண்டும் குளுக்கோஸாக மாற்றுகிறது. இதுவே எதிர்மறை பின்னூட்டம்.",
  "t3.meal":"கேளுங்கள்: மதிய உணவுக்கு 30–60 நிமிடத்தில் அளவு ஏன் உயர்ந்து, பின் தானாகவே ஏன் குறைகிறது?",
  "t3.cricket":"நீண்ட போட்டியில் தசைகள் குளுக்கோஸை வேகமாகச் செலவிடுகின்றன; இடைவேளையில் வாழைப்பழமோ பானமோ அதை நிரப்புகிறது, குளுகோகான் அளவு மிகவும் குறையாமல் காக்கிறது.",
  "t3.breakfast":"காலை உணவு இல்லாவிட்டால் காலை முழுவதும் அளவு மெல்லக் குறைகிறது; குளுகோகான் அதைத் தாங்குகிறது, ஆனாலும் பல மாணவர்கள் சோர்வாக உணர்ந்து கவனம் செலுத்தச் சிரமப்படுகிறார்கள்.",
  "t3.fasting":"இரவில் உணவு இல்லை: குளுகோகான் கல்லீரலில் சேமித்த கிளைக்கோஜனைக் குளுக்கோஸாக விடுவிக்கச் செய்கிறது, எனவே தூங்கும்போது அளவு நிலையாக இருக்கிறது.",
  "t4.ok":"உடல்நலக் குறிப்பு: இது கற்பிப்பதற்கான எளிய மாதிரி; உண்மையான மதிப்புகள் ஆளுக்கு ஆள் மாறும். இரத்தச் சர்க்கரை பற்றிக் கவலை இருந்தால் மருத்துவரைப் பாருங்கள்.",
  "t4.high":"இன்சுலின் எதிர்வினை பலவீனமாக ({ins} %) இருந்தால் அளவு நீண்ட நேரம் அதிகமாகவே இருக்கும், நீரிழிவில் போல. நீரிழிவைச் சோதித்து சிகிச்சை அளிப்பது மருத்துவர் மட்டுமே.",
  "t4.low":"சுமார் 70 mg/dL க்குக் கீழே என்பது குறைவு: நடுக்கம் அல்லது தலைச்சுற்றல் வரலாம். ஏதாவது சாப்பிட்டு, பெரியவரிடம் சொல்ல வேண்டும்; அடிக்கடி நடந்தால் மருத்துவரைப் பார்க்க வேண்டும்.",
  "c.min":"தொடக்கத்திலிருந்து நிமிடங்கள்","c.pan":"கணையம்","c.liver":"கல்லீரல்","c.blood":"இரத்தம்","c.ins":"இன்சுலின்","c.glu":"குளுகோகான்","c.band":"வழக்கமான வரம்பு",
  "c.in":"கல்லீரல் குளுக்கோஸைச் சேமிக்கிறது","c.out":"கல்லீரல் குளுக்கோஸை விடுவிக்கிறது",
  "q1":"பலகையில்: தொடக்க அளவு {G0} mg/dL, {c} g மாவுச்சத்து, இன்சுலின் எதிர்வினை {ins} %. உயர்வு ≈ 0.8 × மாவுச்சத்து × 100 ÷ இன்சுலின் எதிர்வினை எனக் கொண்டு அதிகபட்ச அளவை மதிப்பிடுக.",
  "s1.ok":"{P} mg/dL உணவுக்குப் பிந்தைய வழக்கமான வரம்பில் உள்ளது (சுமார் 140 க்குக் கீழ்)",
  "s1.mid":"{P} mg/dL 140 ஐ விடச் சற்று அதிகம், ஆனால் 180 க்குக் கீழ்",
  "s1.high":"{P} mg/dL 180 ஐத் தாண்டுகிறது: அதிகம், இன்சுலின் ஈடுகொடுக்கவில்லை",
  "a1":"சுமார் {P} mg/dL",
  "q2":"குளுக்கோஸ் மீட்டரில் வெறும் வயிற்று அளவு {m} மில்லிமோல்/லிட்டர். இது mg/dL இல் எவ்வளவு? (1 மில்லிமோல்/லிட்டர் ≈ 18 mg/dL)",
  "s2.ok":"{v} mg/dL வெறும் வயிற்று வழக்கமான வரம்பில் (சுமார் 70–100) உள்ளது",
  "s2.mid":"{v} mg/dL வெறும் வயிற்று வழக்கமான வரம்பை (70–100) விட அதிகம்; மருத்துவர் இதைச் சோதிக்கலாம்",
  "s2.high":"{v} mg/dL வெறும் வயிற்று வழக்கமான வரம்பை விட மிக அதிகம்: மருத்துவரைப் பார்க்க வேண்டும்",
  "a2":"{v} mg/dL",
  "q3":"மதிய உணவுக்குப் பின் ஒரு மாணவரின் அளவு {a} mg/dL; {h} மணி நேரம் கழித்து {b} mg/dL. மணிக்குச் சராசரிக் குறைவு எவ்வளவு, அதற்குக் காரணமான ஹார்மோன் எது?",
  "a3":"மணிக்கு {r} mg/dL; இன்சுலின் (செல்களும் கல்லீரலும் குளுக்கோஸை எடுக்கின்றன)",
  "q4":"கல்லீரல் சுமார் {g} g கிளைக்கோஜனைச் சேமிக்கிறது. இரவில் உடல் மணிக்குச் சுமார் {u} g குளுக்கோஸைப் பயன்படுத்துகிறது. முழுவதையும் கல்லீரலே தந்தால் சேமிப்பு எத்தனை மணி நேரம் நீடிக்கும்?",
  "s4b":"குளுகோகான் கல்லீரலிடம் கிளைக்கோஜனைக் குளுக்கோஸாக உடைக்கச் சொல்கிறது; கல்லீரல் பிற பொருட்களிலிருந்து புதிய குளுக்கோஸையும் உருவாக்க முடியும்.",
  "a4":"சுமார் {h} மணி நேரம்"
 },
 kn:{
   "sw.ex_meal":"ನೀನು {c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ (ಪಿಷ್ಟ ಮತ್ತು ಸಕ್ಕರೆ) ಇರುವ ದೊಡ್ಡ ಮಧ್ಯಾಹ್ನದ ಊಟ ಮಾಡುತ್ತೀಯ.","sw.ex_cricket":"{c} g (ಗ್ರಾಂ) ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಇರುವ ತಿಂಡಿಯ ನಂತರ ನೀನು {a} ನಿಮಿಷ ಕ್ರಿಕೆಟ್ ಆಡುತ್ತೀಯ.","sw.ex_breakfast":"ನೀನು ಬೆಳಗಿನ ತಿಂಡಿ ಬಿಟ್ಟು {a} ನಿಮಿಷ ಶಾಲೆಗೆ ನಡೆಯುತ್ತೀಯ.","sw.ex_fasting":"ನೀನು ಏನೂ ತಿನ್ನದೆ ರಾತ್ರಿಯಿಡೀ ನಿದ್ರಿಸುತ್ತೀಯ.","sw.start":"ರಕ್ತದ ಸಕ್ಕರೆ (ಗ್ಲೂಕೋಸ್) ಆರಂಭದಲ್ಲಿ {g} mg/dL (ಪ್ರತಿ ಹತ್ತನೇ ಒಂದು ಲೀಟರ್ ರಕ್ತದಲ್ಲಿ ಮಿಲಿಗ್ರಾಂ).","sw.idea":"<b>ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ</b> ಸೀಸಾ ಆಟದ ಹಲಗೆಯಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಸಕ್ಕರೆ ತುಂಬಾ ಹೆಚ್ಚಾದರೆ: ಅದು <b>ಇನ್ಸುಲಿನ್</b> (ಒಂದು ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕ) ಕಳುಹಿಸುತ್ತದೆ, ಆಗ ಜೀವಕೋಶಗಳು ಸಕ್ಕರೆಯನ್ನು ಒಳಗೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ ಮತ್ತು ಯಕೃತ್ತು ಅದನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಸಕ್ಕರೆ ತುಂಬಾ ಕಡಿಮೆಯಾದರೆ: ಅದು <b>ಗ್ಲುಕಗಾನ್</b> ಕಳುಹಿಸುತ್ತದೆ, ಆಗ ಯಕೃತ್ತು ಸಕ್ಕರೆಯನ್ನು ಹೊರಬಿಡುತ್ತದೆ.","sw.rise":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ರಕ್ತದಲ್ಲಿ ಸಕ್ಕರೆಯಾಗುತ್ತದೆ: {tp} ನಿಮಿಷಗಳ ನಂತರ ಅದು ಸುಮಾರು <b>{pk} mg/dL</b> ಮಟ್ಟಕ್ಕೆ ಏರುತ್ತದೆ.","sw.drift":"ಆಹಾರ ಬರುವುದಿಲ್ಲ, ಮಿದುಳು ಮತ್ತು ಸ್ನಾಯುಗಳು ಸಕ್ಕರೆ ಬಳಸುತ್ತಲೇ ಇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಮಟ್ಟ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ.","sw.driftA":"ಆಹಾರ ಬರುವುದಿಲ್ಲ, ಮಿದುಳು ಮತ್ತು ಸ್ನಾಯುಗಳು (ಮತ್ತು ಚಟುವಟಿಕೆ) ಸಕ್ಕರೆ ಬಳಸುತ್ತಲೇ ಇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಮಟ್ಟ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ.","sw.back":"ಇನ್ಸುಲಿನ್ ಅದನ್ನು ಮತ್ತೆ ಕೆಳಗೆ ತರುತ್ತದೆ: 3 ಗಂಟೆಗಳ ನಂತರ ಅದು <b>{end} mg/dL</b>. ಬದಲಾವಣೆಯ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುವ ಇದನ್ನು ಋಣಾತ್ಮಕ ಹಿನ್ನುಣಿಕೆ ಎನ್ನುತ್ತಾರೆ.","sw.highIns":"180 ಮಟ್ಟಕ್ಕಿಂತ ಮೇಲೆ ಹೆಚ್ಚು. ಇನ್ಸುಲಿನ್ ಪ್ರತಿಕ್ರಿಯೆ ದುರ್ಬಲವಾಗಿದ್ದರೆ ({ins} %), ಮಧುಮೇಹದಲ್ಲಿರುವಂತೆ ಸಕ್ಕರೆ ಹೆಚ್ಚು ಹೊತ್ತು ಏರಿಯೇ ಇರುತ್ತದೆ.","sw.highC":"180 ಮಟ್ಟಕ್ಕಿಂತ ಮೇಲೆ ಹೆಚ್ಚು: ಒಮ್ಮೆಗೇ {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ತುಂಬಾ ದೊಡ್ಡ ಹೊರೆ.","sw.doc":"ಮಧುಮೇಹವನ್ನು ವೈದ್ಯರು ಮಾತ್ರ ಪರೀಕ್ಷಿಸಬಲ್ಲರು.","sw.low":"ಸುಮಾರು 70 ಮಟ್ಟಕ್ಕಿಂತ ಕೆಳಗೆ ಕಡಿಮೆ: ವ್ಯಕ್ತಿಗೆ ನಡುಕ ಅನಿಸಬಹುದು. ಏನಾದರೂ ತಿನ್ನು, ದೊಡ್ಡವರಿಗೆ ಹೇಳು, ಆಗಾಗ ಆದರೆ ವೈದ್ಯರನ್ನು ಕಾಣು.","sw.ok":"ಅದು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲೇ ಇರುತ್ತದೆ. ಇದು ಸರಳ ಮಾದರಿ; ರಕ್ತದ ಸಕ್ಕರೆ ಬಗ್ಗೆ ಚಿಂತೆ ಇರುವವರು ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.","sw.tryIns":"ಮಾಡಿ ನೋಡು: \"ಇನ್ಸುಲಿನ್ ಪ್ರತಿಕ್ರಿಯೆ\" ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ವಕ್ರ ಹಸಿರು \"ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ\" ಪಟ್ಟಿಯ ಮೇಲೆ ಏರುವುದನ್ನು ನೋಡು.","sw.tryC":"ಮಾಡಿ ನೋಡು: \"ತಿಂದ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್\" ಸ್ಲೈಡರ್ ಏರಿಸಿ, ವಕ್ರ ಏರಿ, ಇನ್ಸುಲಿನ್ ಕೆಲಸ ಮಾಡಿದಾಗ ಮತ್ತೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.","sw.level":"ಇಳಿಯುವಾಗ ಗ್ಲುಕಗಾನ್ ಯಕೃತ್ತು ಸಂಗ್ರಹಿಸಿದ ಸಕ್ಕರೆ ಬಿಡುವಂತೆ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಇಳಿಯುತ್ತಲೇ ಇರುವುದಿಲ್ಲ: ಸುಮಾರು <b>{lo} mg/dL</b> ಮಟ್ಟದಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತದೆ.","sw.levelE":"ಇಳಿಯುವಾಗ ಗ್ಲುಕಗಾನ್ ಯಕೃತ್ತು ಸಂಗ್ರಹಿಸಿದ ಸಕ್ಕರೆ ಬಿಡುವಂತೆ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಇಳಿಯುತ್ತಲೇ ಇರುವುದಿಲ್ಲ: ಸುಮಾರು <b>{lo} mg/dL</b> ಮಟ್ಟದಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತದೆ (3 ಗಂಟೆಗಳ ನಂತರ {end}).",
  "dt1":"ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಬಹಿಃಸ್ರಾವಿ (ಜೀರ್ಣರಸ) ಮತ್ತು ಅಂತಃಸ್ರಾವಿ ಎರಡೂ: ಅದರ ಲ್ಯಾಂಗರ್‌ಹಾನ್ಸ್ ದ್ವೀಪಗಳಲ್ಲಿ β-ಕೋಶಗಳು ಇನ್ಸುಲಿನ್ (ಕೋಶಗಳು ಗ್ಲೂಕೋಸ್ ಹೀರುತ್ತವೆ, ಯಕೃತ್ತು ಗ್ಲೈಕೋಜೆನ್ ಸಂಗ್ರಹಿಸುತ್ತದೆ), α-ಕೋಶಗಳು ಗ್ಲುಕಗಾನ್ (ಯಕೃತ್ತು ಗ್ಲೈಕೋಜೆನ್ ಒಡೆದು ಹೊಸ ಗ್ಲೂಕೋಸ್ ಮಾಡುತ್ತದೆ) ಮಾಡುತ್ತವೆ. ಎರಡೂ ಉಯ್ಯಾಲೆಯಂತೆ ರಕ್ತ ಗ್ಲೂಕೋಸ್ ಸ್ಥಿರವಾಗಿಡುತ್ತವೆ.","qz1":"ಇನ್ಸುಲಿನ್ ಅಥವಾ ಗ್ಲುಕಗಾನ್? {x}","sz1":"ಇನ್ಸುಲಿನ್ ರಕ್ತ ಗ್ಲೂಕೋಸ್ ಇಳಿಸುತ್ತದೆ; ಗ್ಲುಕಗಾನ್ ಏರಿಸುತ್ತದೆ.","qz1.k0":"ಮಧ್ಯಾಹ್ನದ ಊಟದ ಒಂದು ಗಂಟೆ ನಂತರ ರಕ್ತ ಗ್ಲೂಕೋಸ್ ಹೆಚ್ಚಿದೆ.","qz1.a0":"β-ಕೋಶಗಳ ಇನ್ಸುಲಿನ್","qz1.k1":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ನಿನ್ನೆ ರಾತ್ರಿಯಿಂದ ಏನೂ ತಿಂದಿಲ್ಲ.","qz1.a1":"α-ಕೋಶಗಳ ಗ್ಲುಕಗಾನ್","qz1.k2":"ಯಕೃತ್ತು ಗ್ಲೈಕೋಜೆನ್ ಅನ್ನು ಗ್ಲೂಕೋಸ್ ಆಗಿ ಒಡೆಯುತ್ತದೆ.","qz1.a2":"ಗ್ಲುಕಗಾನ್","qz1.k3":"ಸ್ನಾಯು, ಕೊಬ್ಬಿನ ಕೋಶಗಳು ಹೆಚ್ಚು ಗ್ಲೂಕೋಸ್ ಹೀರುತ್ತವೆ.","qz1.a3":"ಇನ್ಸುಲಿನ್",
  "name":"ಹಾರ್ಮೋನುಗಳು ಮತ್ತು ರಕ್ತದ ಗ್ಲೂಕೋಸ್",
  "short":"ಇನ್ಸುಲಿನ್ ↓ · ಗ್ಲುಕಗಾನ್ ↑",
  "fsub":"ಇನ್ಸುಲಿನ್ ಹೆಚ್ಚಿನ ಮಟ್ಟವನ್ನು ಇಳಿಸುತ್ತದೆ, ಗ್ಲುಕಗಾನ್ ಕಡಿಮೆ ಮಟ್ಟವನ್ನು ಏರಿಸುತ್ತದೆ (ಋಣಾತ್ಮಕ ಹಿನ್ನುಣಿಕೆ); ಊಟದ ನಂತರದ ಏರಿಕೆಗೆ ತರಗತಿ ಮಾದರಿ",
  "idea":"ಊಟದ ನಂತರ ಗ್ಲೂಕೋಸ್ ರಕ್ತಕ್ಕೆ ಸೇರುತ್ತದೆ. ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಈ ಏರಿಕೆಯನ್ನು ಗುರುತಿಸಿ ಇನ್ಸುಲಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಕೋಶಗಳು ಗ್ಲೂಕೋಸ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಯಕೃತ್ತು ಅದನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಮಟ್ಟ ಇಳಿದಾಗ ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಗ್ಲುಕಗಾನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ, ಯಕೃತ್ತು ಗ್ಲೂಕೋಸ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಈ ಹಿನ್ನುಣಿಕೆ ರಕ್ತದ ಗ್ಲೂಕೋಸನ್ನು ಸಣ್ಣ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಇಡುತ್ತದೆ.",
  "p.G0":"ಆರಂಭದ ರಕ್ತದ ಗ್ಲೂಕೋಸ್","p.c":"ತಿಂದ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","p.ins":"ಇನ್ಸುಲಿನ್ ಪ್ರತಿಕ್ರಿಯೆ","p.a":"ದೈಹಿಕ ಚಟುವಟಿಕೆ (ನಿಮಿಷಗಳು)","u.min":"{m} ನಿಮಿಷ",
  "ex.meal":"🍛 ಊಟದ ನಂತರ","ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ಪಂದ್ಯದ ವೇಳೆ","ex.breakfast":"🎒 ಉಪಾಹಾರ ಬಿಡುವುದು","ex.fasting":"🌙 ರಾತ್ರಿಯಿಡೀ ಉಪವಾಸ",
  "v.pk":"ಗರಿಷ್ಠ ಮಟ್ಟ","v.end":"3 ಗಂಟೆಗಳ ನಂತರ","v.lo":"ಕನಿಷ್ಠ ಮಟ್ಟ","v.st":"ವ್ಯಾಪ್ತಿ",
  "st.ok":"ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ","st.high":"ಹೆಚ್ಚು (ಆಗಾಗ ಹೀಗಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ)","st.low":"ಕಡಿಮೆ",
  "t1.food":"{G0} mg/dL ನಿಂದ ಆರಂಭಿಸಿ, {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ರಕ್ತದ ಗ್ಲೂಕೋಸನ್ನು {tp} ನಿಮಿಷಗಳ ನಂತರ ಸುಮಾರು {pk} mg/dL ಗೆ ಏರಿಸುತ್ತದೆ.",
  "t1.none":"ಆಹಾರವಿಲ್ಲ: {G0} mg/dL ನಿಂದ ಆರಂಭಿಸಿ, ಮಿದುಳು ಮತ್ತು ಸ್ನಾಯುಗಳು ಗ್ಲೂಕೋಸ್ ಬಳಸುವುದರಿಂದ 3 ಗಂಟೆಗಳಲ್ಲಿ ಮಟ್ಟ {end} mg/dL ಗೆ ಇಳಿಯುತ್ತದೆ.",
  "t2.ins":"ಏರಿಕೆಯಿಂದ ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಇನ್ಸುಲಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ: ಕೋಶಗಳು ಗ್ಲೂಕೋಸ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಯಕೃತ್ತು ಅದನ್ನು ಗ್ಲೈಕೋಜನ್ ಆಗಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ 3 ಗಂಟೆಗಳ ನಂತರ ಮಟ್ಟ {end} mg/dL.",
  "t2.glu":"ಮಟ್ಟ ಇಳಿದಾಗ (ಕನಿಷ್ಠ {lo} mg/dL) ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ ಗ್ಲುಕಗಾನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ: ಯಕೃತ್ತು ಗ್ಲೈಕೋಜನ್ ಅನ್ನು ಮತ್ತೆ ಗ್ಲೂಕೋಸ್ ಆಗಿ ಬದಲಾಯಿಸುತ್ತದೆ. ಇದೇ ಋಣಾತ್ಮಕ ಹಿನ್ನುಣಿಕೆ.",
  "t3.meal":"ಕೇಳಿ: ಮಧ್ಯಾಹ್ನದ ಊಟದ 30–60 ನಿಮಿಷಗಳಲ್ಲಿ ಮಟ್ಟ ಏಕೆ ಏರುತ್ತದೆ ಮತ್ತು ನಂತರ ತಾನಾಗಿಯೇ ಏಕೆ ಇಳಿಯುತ್ತದೆ?",
  "t3.cricket":"ದೀರ್ಘ ಪಂದ್ಯದಲ್ಲಿ ಸ್ನಾಯುಗಳು ಗ್ಲೂಕೋಸನ್ನು ವೇಗವಾಗಿ ಬಳಸುತ್ತವೆ; ವಿರಾಮದಲ್ಲಿ ಬಾಳೆಹಣ್ಣು ಅಥವಾ ಪಾನೀಯ ಅದನ್ನು ತುಂಬುತ್ತದೆ, ಗ್ಲುಕಗಾನ್ ಮಟ್ಟ ತುಂಬಾ ಇಳಿಯದಂತೆ ತಡೆಯುತ್ತದೆ.",
  "t3.breakfast":"ಉಪಾಹಾರವಿಲ್ಲದೆ ಬೆಳಿಗ್ಗೆಯಿಡೀ ಮಟ್ಟ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ; ಗ್ಲುಕಗಾನ್ ಅದನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ, ಆದರೂ ಅನೇಕ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆಯಾಸವಾಗಿ ಏಕಾಗ್ರತೆ ಕಷ್ಟವಾಗುತ್ತದೆ.",
  "t3.fasting":"ರಾತ್ರಿ ಆಹಾರವಿಲ್ಲ: ಗ್ಲುಕಗಾನ್ ಯಕೃತ್ತಿನಲ್ಲಿ ಸಂಗ್ರಹಿಸಿದ ಗ್ಲೈಕೋಜನ್ ಅನ್ನು ಗ್ಲೂಕೋಸ್ ಆಗಿ ಬಿಡುಗಡೆ ಮಾಡಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿದ್ರೆಯಲ್ಲಿ ಮಟ್ಟ ಸ್ಥಿರವಾಗಿರುತ್ತದೆ.",
  "t4.ok":"ಆರೋಗ್ಯ ಸೂಚನೆ: ಇದು ಕಲಿಸಲು ಬಳಸುವ ಸರಳ ಮಾದರಿ; ನಿಜವಾದ ಮೌಲ್ಯಗಳು ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುತ್ತವೆ. ರಕ್ತದ ಸಕ್ಕರೆಯ ಬಗ್ಗೆ ಚಿಂತೆ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4.high":"ಇನ್ಸುಲಿನ್ ಪ್ರತಿಕ್ರಿಯೆ ದುರ್ಬಲವಾಗಿದ್ದರೆ ({ins} %) ಮಟ್ಟ ಹೆಚ್ಚು ಹೊತ್ತು ಏರಿಯೇ ಇರುತ್ತದೆ, ಮಧುಮೇಹದಲ್ಲಿ ಹಾಗೆ. ಮಧುಮೇಹವನ್ನು ಪರೀಕ್ಷಿಸಿ ಚಿಕಿತ್ಸೆ ನೀಡುವವರು ವೈದ್ಯರು ಮಾತ್ರ.",
  "t4.low":"ಸುಮಾರು 70 mg/dL ಗಿಂತ ಕಡಿಮೆ ಎಂದರೆ ಕಡಿಮೆ ಮಟ್ಟ: ನಡುಕ ಅಥವಾ ತಲೆತಿರುಗುವಿಕೆ ಬರಬಹುದು. ಏನಾದರೂ ತಿಂದು ಹಿರಿಯರಿಗೆ ತಿಳಿಸಬೇಕು; ಆಗಾಗ ಆದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು.",
  "c.min":"ಆರಂಭದಿಂದ ನಿಮಿಷಗಳು","c.pan":"ಮೇದೋಜೀರಕ ಗ್ರಂಥಿ","c.liver":"ಯಕೃತ್ತು","c.blood":"ರಕ್ತ","c.ins":"ಇನ್ಸುಲಿನ್","c.glu":"ಗ್ಲುಕಗಾನ್","c.band":"ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ",
  "c.in":"ಯಕೃತ್ತು ಗ್ಲೂಕೋಸ್ ಸಂಗ್ರಹಿಸುತ್ತದೆ","c.out":"ಯಕೃತ್ತು ಗ್ಲೂಕೋಸ್ ಬಿಡುತ್ತದೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಆರಂಭದ ಮಟ್ಟ {G0} mg/dL, {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಇನ್ಸುಲಿನ್ ಪ್ರತಿಕ್ರಿಯೆ {ins} %. ಏರಿಕೆ ≈ 0.8 × ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ × 100 ÷ ಇನ್ಸುಲಿನ್ ಪ್ರತಿಕ್ರಿಯೆ ಬಳಸಿ ಗರಿಷ್ಠ ಮಟ್ಟವನ್ನು ಅಂದಾಜು ಮಾಡಿ.",
  "s1.ok":"{P} mg/dL ಊಟದ ನಂತರದ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ (ಸುಮಾರು 140 ಕ್ಕಿಂತ ಕಡಿಮೆ)",
  "s1.mid":"{P} mg/dL 140 ಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು, ಆದರೆ 180 ಕ್ಕಿಂತ ಕಡಿಮೆ",
  "s1.high":"{P} mg/dL 180 ಮೀರಿದೆ: ಹೆಚ್ಚು, ಇನ್ಸುಲಿನ್ ಸಾಕಾಗುತ್ತಿಲ್ಲ",
  "a1":"ಸುಮಾರು {P} mg/dL",
  "q2":"ಗ್ಲೂಕೋಸ್ ಮೀಟರ್‌ನಲ್ಲಿ ಖಾಲಿ ಹೊಟ್ಟೆಯ ಓದು {m} ಮಿಲಿಮೋಲ್/ಲೀಟರ್. ಇದು mg/dL ನಲ್ಲಿ ಎಷ್ಟು? (1 ಮಿಲಿಮೋಲ್/ಲೀಟರ್ ≈ 18 mg/dL)",
  "s2.ok":"{v} mg/dL ಖಾಲಿ ಹೊಟ್ಟೆಯ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ (ಸುಮಾರು 70–100)",
  "s2.mid":"{v} mg/dL ಖಾಲಿ ಹೊಟ್ಟೆಯ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ (70–100) ಹೆಚ್ಚು; ವೈದ್ಯರು ಇದನ್ನು ಪರೀಕ್ಷಿಸಬಹುದು",
  "s2.high":"{v} mg/dL ಖಾಲಿ ಹೊಟ್ಟೆಯ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ ಬಹಳ ಹೆಚ್ಚು: ವೈದ್ಯರನ್ನು ಕಾಣಬೇಕು",
  "a2":"{v} mg/dL",
  "q3":"ಮಧ್ಯಾಹ್ನದ ಊಟದ ನಂತರ ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಯ ಮಟ್ಟ {a} mg/dL; {h} ಗಂಟೆಗಳ ನಂತರ {b} mg/dL. ಗಂಟೆಗೆ ಸರಾಸರಿ ಇಳಿಕೆ ಎಷ್ಟು, ಅದಕ್ಕೆ ಕಾರಣವಾದ ಹಾರ್ಮೋನ್ ಯಾವುದು?",
  "a3":"ಗಂಟೆಗೆ {r} mg/dL; ಇನ್ಸುಲಿನ್ (ಕೋಶಗಳು ಮತ್ತು ಯಕೃತ್ತು ಗ್ಲೂಕೋಸ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ)",
  "q4":"ಯಕೃತ್ತು ಸುಮಾರು {g} g ಗ್ಲೈಕೋಜನ್ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ರಾತ್ರಿ ದೇಹ ಗಂಟೆಗೆ ಸುಮಾರು {u} g ಗ್ಲೂಕೋಸ್ ಬಳಸುತ್ತದೆ. ಎಲ್ಲವನ್ನೂ ಯಕೃತ್ತೇ ಕೊಟ್ಟರೆ ಸಂಗ್ರಹ ಎಷ್ಟು ಗಂಟೆ ಸಾಕಾಗುತ್ತದೆ?",
  "s4b":"ಗ್ಲುಕಗಾನ್ ಯಕೃತ್ತಿಗೆ ಗ್ಲೈಕೋಜನ್ ಅನ್ನು ಗ್ಲೂಕೋಸ್ ಆಗಿ ಒಡೆಯಲು ಹೇಳುತ್ತದೆ; ಯಕೃತ್ತು ಇತರ ವಸ್ತುಗಳಿಂದ ಹೊಸ ಗ್ಲೂಕೋಸನ್ನೂ ತಯಾರಿಸಬಲ್ಲದು.",
  "a4":"ಸುಮಾರು {h} ಗಂಟೆಗಳು"
 }
},
kw:{
  en:{law:["blood glucose","blood sugar","glucose level","insulin","glucagon","diabetes","diabetic","pancreas","glycogen"],
    ex:{meal:["after a meal","after lunch","after eating","meal","lunch"],cricket:["cricket","match"],breakfast:["skipping breakfast","skipped breakfast","no breakfast","breakfast"],fasting:["overnight","all night","asleep","sleeping"]},
    param:{G0:["glucose"],c:["carbs"],ins:["insulin"],a:["exercise"]},
    gb:["blood glucose","blood sugar","glucose level","insulin","glucagon","diabet"],mmol:["mmol"],gram:["gram"],min:["min"],hr:["hour"]},
  es:{law:["glucosa en sangre","glucemia","azúcar en sangre","insulina","glucagón","diabetes","páncreas","glucógeno"],
    ex:{meal:["después de comer","después de una comida","comida","almuerzo"],cricket:["críquet","partido"],breakfast:["sin desayunar","saltarse el desayuno","desayuno"],fasting:["toda la noche","ayuno nocturno","durmiendo"]},
    param:{G0:["glucosa"],c:["carbohidratos"],ins:["insulina"],a:["ejercicio"]},
    gb:["glucosa en sangre","glucemia","azúcar en sangre","insulina","glucagón","diabet"],mmol:["milimol"],gram:["gramo"],min:["minuto"],hr:["hora"]},
  hi:{law:["रक्त शर्करा","रक्त ग्लूकोज","रक्त में ग्लूकोज","ब्लड शुगर","इंसुलिन","इन्सुलिन","ग्लूकागॉन","ग्लूकागन","मधुमेह","अग्न्याशय"],
    ex:{meal:["भोजन के बाद","खाने के बाद","दोपहर का खाना"],cricket:["क्रिकेट","मैच"],breakfast:["नाश्ता","नाश्ते"],fasting:["रात भर","पूरी रात","उपवास"]},
    param:{G0:["ग्लूकोज़"],c:["कार्बोहाइड्रेट"],ins:["इंसुलिन"],a:["व्यायाम"]},
    gb:["रक्त शर्करा","रक्त ग्लूकोज","ब्लड शुगर","इंसुलिन","इन्सुलिन","ग्लूकागॉन","ग्लूकागन","मधुमेह"],mmol:["मिलीमोल"],gram:["ग्राम"],min:["मिनट"],hr:["घंटे","घंटा"]},
  te:{law:["రక్తంలో చక్కెర","రక్తంలో గ్లూకోజ్","రక్త గ్లూకోజ్","ఇన్సులిన్","గ్లూకగాన్","మధుమేహ","క్లోమ"],
    ex:{meal:["భోజనం తర్వాత","తిన్న తర్వాత"],cricket:["క్రికెట్","మ్యాచ్"],breakfast:["అల్పాహార","టిఫిన్"],fasting:["రాత్రంతా","రాత్రి మొత్తం","ఉపవాస"]},
    param:{G0:["గ్లూకోజ్"],c:["పిండిపదార్థ"],ins:["ఇన్సులిన్"],a:["వ్యాయామ"]},
    gb:["రక్తంలో చక్కెర","రక్తంలో గ్లూకోజ్","రక్త గ్లూకోజ్","ఇన్సులిన్","గ్లూకగాన్","మధుమేహ"],mmol:["మిల్లీమోల్"],gram:["గ్రాము","గ్రాం"],min:["నిమిష"],hr:["గంట"]},
  ta:{law:["இரத்தச் சர்க்கரை","இரத்த சர்க்கரை","இரத்த குளுக்கோஸ்","இன்சுலின்","குளுகோகான்","நீரிழிவு","கணைய"],
    ex:{meal:["உணவுக்குப் பின்","சாப்பிட்ட பிறகு","மதிய உணவு"],cricket:["கிரிக்கெட்","போட்டி"],breakfast:["காலை உணவு"],fasting:["இரவு முழுவதும்","உண்ணாமல்","உண்ணா நோன்பு"]},
    param:{G0:["குளுக்கோஸ்"],c:["மாவுச்சத்து"],ins:["இன்சுலின்"],a:["உடற்பயிற்சி"]},
    gb:["இரத்தச் சர்க்கரை","இரத்த சர்க்கரை","இரத்த குளுக்கோஸ்","இன்சுலின்","குளுகோகான்","நீரிழிவு"],mmol:["மில்லிமோல்"],gram:["கிராம்"],min:["நிமிட"],hr:["மணி நேர"]},
  kn:{law:["ರಕ್ತದ ಸಕ್ಕರೆ","ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ","ರಕ್ತದ ಗ್ಲೂಕೋಸ್","ಇನ್ಸುಲಿನ್","ಗ್ಲುಕಗಾನ್","ಗ್ಲೂಕಗಾನ್","ಮಧುಮೇಹ","ಮೇದೋಜೀರಕ"],
    ex:{meal:["ಊಟದ ನಂತರ","ತಿಂದ ನಂತರ"],cricket:["ಕ್ರಿಕೆಟ್","ಪಂದ್ಯ"],breakfast:["ಉಪಾಹಾರ","ತಿಂಡಿ"],fasting:["ರಾತ್ರಿಯಿಡೀ","ಉಪವಾಸ"]},
    param:{G0:["ಗ್ಲೂಕೋಸ್"],c:["ಕಾರ್ಬೋಹೈಡ್ರೇಟ್"],ins:["ಇನ್ಸುಲಿನ್"],a:["ವ್ಯಾಯಾಮ"]},
    gb:["ರಕ್ತದ ಸಕ್ಕರೆ","ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ","ರಕ್ತದ ಗ್ಲೂಕೋಸ್","ಇನ್ಸುಲಿನ್","ಗ್ಲುಕಗಾನ್","ಗ್ಲೂಕಗಾನ್","ಮಧುಮೇಹ"],mmol:["ಮಿಲಿಮೋಲ್"],gram:["ಗ್ರಾಂ"],min:["ನಿಮಿಷ"],hr:["ಗಂಟೆ"]}
}
});
})(window.TB);
