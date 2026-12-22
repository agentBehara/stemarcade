// Carbon Footprint — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='footprint', tx=TB.tr(ID);
// CO₂ of one activity in a year, per person: F = a × f × D ÷ n (a = amount a day, f = kg CO₂ per unit, D = days, n = people sharing).
// One grown tree takes up about 21 kg of CO₂ a year. Each example compares the board's choice with three other ways (ALT).
const TREE=21;
const ALT={bus:[{f:0.17,n:1},{f:0.17,n:4},{f:0}],home:[{am:0.75},{f:0.05},{f:1}],food:[{f:2.2},{f:0.06},{f:0.01}],trees:[{f:0.08},{f:1,n:40},{f:0}]};
const CO2='rgba(120,120,130,';
const bars=(r,id)=>[r.F,...(ALT[id]||ALT.bus).map(o=>r.a*(o.am||1)*(o.f!=null?o.f:r.f)*r.D/(o.n||r.n))];
TB.topic({
id:ID, subj:'bio', tab:'earth', ord:41, short:'F = a × f × D ÷ n',
hint:[],
route:[{kw:'fp',s:12}],
formula:'F = a × f × D ÷ n',
params:{ a:{l:'p.a',u:'',min:0.5,max:100,step:0.5}, f:{l:'p.f',u:'',min:0.01,max:3,step:0.01}, D:{l:'p.D',u:'',min:1,max:365,step:1}, n:{l:'p.n',u:'',min:1,max:60,step:1} },
examples:[
  {id:'bus',set:{a:20,f:1,D:200,n:40}},
  {id:'home',set:{a:8,f:0.7,D:365,n:4}},
  {id:'food',set:{a:2,f:0.2,D:365,n:4}},
  {id:'trees',set:{a:30,f:0.17,D:365,n:4}}
],
calc(p){ const a=Math.max(0,+p.a||0), f=Math.max(0,+p.f||0), D=Math.max(1,Math.round(+p.D||1)), n=Math.max(1,Math.round(+p.n||1)), E=a*f*D;
  return {a,f,D,n,E,F:E/n,T:E/TREE,day:a*f/n}; },
vals(p,r,ex){ const u=tx('u.'+ex.id);
  return [[tx('p.a'),fmt(r.a)+' '+u],[tx('p.f'),tx('v.fu',{f:fmt(r.f),u})],[tx('p.D'),fmt(r.D)],[tx('p.n'),fmt(r.n)],[tx('v.E'),fmt(r.E,0)+' kg CO₂'],[tx('v.F'),fmt(r.F,1)+' kg CO₂'],[tx('v.day'),fmt(r.day,2)+' kg CO₂'],[tx('v.T'),fmt(Math.ceil(r.T))]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const u=tx('u.'+ex.id), a=fmt(r.a), f=fmt(r.f), D=fmt(r.D), n=fmt(r.n), E=fmt(r.E,r.E<10?1:0), F=fmt(r.F,r.F<0.1?2:1), T=fmt(Math.ceil(r.T)), id=ex.id, out=[], S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ppl=r.n===1?S('p1'):S('pN',{n}), dys=r.D===1?S('d1'):S('dN',{D});
  out.push(S('ex.'+id,{a,dys,ppl})+' '+S('each',{u,f}));
  out.push(S('idea'));
  out.push(S('tot',{a,f,D,E})+(r.n>1?' '+S('share',{n,E,F}):''));
  out.push(r.E<1e-9?S('zero'):S(T==='1'?'tree1':'treeN',{E,T}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const u=tx('u.'+ex.id);
  return [tx('t1',{a:fmt(r.a),u,f:fmt(r.f),D:fmt(r.D),E:fmt(r.E,0),n:fmt(r.n),F:fmt(r.F,1)}),tx('t2',{E:fmt(r.E,0),T:fmt(Math.ceil(r.T))}),tx('t3.'+ex.id),tx('t4'),tx('t5',{F:fmt(r.F,1),T:fmt(r.F*10000/1000,1)}),tx('t6')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999;
  sky(c,W,H0);
  const gy=430;
  c.fillStyle=id==='home'?'#7cb342':id==='food'?'#a5d6a7':'#8bc34a'; c.fillRect(20,gy,580,96);
  // how many CO₂ puffs: grows with the yearly total
  const puffs=clamp(Math.round(Math.log10(r.E+1)*4),0,18);
  const puff=(x,y,i,s)=>{ const k=fin?0.6:((t*0.35+i*0.13)%1), yy=y-k*170, a=fin?0.55:0.75*(1-k); if(a<=0) return; c.fillStyle=CO2+a+')'; c.beginPath(); c.arc(x+Math.sin(i+t)*8,yy,10*s+k*10,0,7); c.fill(); if(i%3===0){ c.fillStyle='rgba(255,255,255,'+a+')'; c.font='800 11px '+CF; c.textAlign='center'; c.fillText('CO₂',x+Math.sin(i+t)*8,yy+4); } };
  if(id==='bus'||id==='trees'){ c.fillStyle='#616161'; c.fillRect(20,gy+20,580,46); c.strokeStyle='#fff'; c.lineWidth=3; c.setLineDash([24,18]); c.beginPath(); c.moveTo(20,gy+43); c.lineTo(600,gy+43); c.stroke(); c.setLineDash([]);
    const vx=fin?280:40+((t*70)%480);
    if(id==='bus'){ c.fillStyle='#fbc02d'; rr(c,vx,gy-34,150,58,8); c.fill(); c.fillStyle='#90caf9'; for(let i=0;i<5;i++) c.fillRect(vx+10+i*27,gy-26,20,16); }
    else { c.fillStyle='#1e88e5'; rr(c,vx,gy-14,96,34,10); c.fill(); c.fillStyle='#90caf9'; rr(c,vx+18,gy-30,56,20,6); c.fill(); }
    c.fillStyle='#212121'; [vx+24,vx+(id==='bus'?124:74)].forEach(x=>{ c.beginPath(); c.arc(x,gy+26,11,0,7); c.fill(); });
    for(let i=0;i<puffs;i++) puff(vx-8,gy+10,i,0.8);
    if(id==='trees'){ const nT=clamp(Math.ceil(r.T/10),1,24), g=fin?1:clamp((t%8)/5,0.15,1); for(let i=0;i<nT;i++){ const x=40+(i%12)*46, y=gy-150-Math.floor(i/12)*80, h=46*g; c.fillStyle='#6d4c41'; c.fillRect(x-3,y,6,30); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(x,y-h*0.3,h*0.45,0,7); c.fill(); }
      label(c,tx('c.treeicon'),300,gy-260,THEME.good,13); } }
  else if(id==='home'){ c.fillStyle='#ef9a9a'; c.fillRect(70,gy-120,170,120); c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(55,gy-120); c.lineTo(155,gy-190); c.lineTo(255,gy-120); c.fill();
    const on=fin?1:0.6+0.4*Math.sin(t*3); c.fillStyle='rgba(255,235,59,'+on+')'; c.fillRect(95,gy-95,40,34); c.fillRect(175,gy-95,40,34);
    c.fillStyle='#9e9e9e'; c.fillRect(440,gy-150,110,150); c.fillRect(470,gy-230,28,80); c.strokeStyle='#424242'; c.lineWidth=2; c.beginPath(); c.moveTo(255,gy-110); c.quadraticCurveTo(350,gy-60,440,gy-110); c.stroke();
    for(let i=0;i<puffs;i++) puff(484,gy-236,i,1);
    c.fillStyle='#263238'; rr(c,110,gy-48,90,30,6); c.fill(); c.fillStyle='#69f0ae'; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(fmt(fin?r.a:(r.a*((t%4)/4)),1),155,gy-27,84); }
  else { c.fillStyle='#795548'; c.fillRect(40,gy-60,90,60); c.fillStyle='#ffb74d'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(55+i*13,gy-66,7,0,7); c.fill(); }
    c.fillStyle='#ffe0b2'; rr(c,460,gy-90,120,90,8); c.fill(); c.fillStyle='#e65100'; c.fillRect(460,gy-104,120,16);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([10,8]); c.beginPath(); c.moveTo(130,gy-30); c.quadraticCurveTo(300,gy-230,460,gy-40); c.stroke(); c.setLineDash([]);
    const k=fin?0.5:(t%5)/5, bx=(1-k)*(1-k)*130+2*(1-k)*k*300+k*k*460, by=(1-k)*(1-k)*(gy-30)+2*(1-k)*k*(gy-230)+k*k*(gy-40);
    c.fillStyle='#455a64'; rr(c,bx-30,by-18,60,26,6); c.fill(); c.fillStyle='#ffb74d'; c.fillRect(bx-26,by-30,22,12); c.fillRect(bx,by-30,22,12);
    for(let i=0;i<puffs;i++) puff(bx-34,by,i,0.7); }
  label(c,tx('c.ex.'+id),310,30,THEME.ink,16);
  label(c,tx('c.year',{E:fmt(r.E,0)}),310,gy+80,THEME.ink,14);
  // right: readout, CO₂ bars (the board's choice and three other ways), trees needed
  readout(c,['F = a × f × D ÷ n',fmt(r.a)+' × '+fmt(r.f)+' × '+fmt(r.D)+' ÷ '+fmt(r.n),'F = '+fmt(r.F,1)+' kg CO₂'],620,12);
  const B=bars(r,id), mx=Math.max(1e-6,...B), bx=615, by=110, bw=335, bh=316, g=fin?1:clamp((t%8)/2.5,0,1);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.title'),bx+bw/2,by+22,bw-20);
  B.forEach((v,i)=>{ const y=by+40+i*68, w=Math.max(3,(bw-120)*v/mx*g);
    c.fillStyle=i===0?THEME.ink:THEME.muted; c.font=(i===0?'800 ':'700 ')+'13px '+CF; c.textAlign='left'; c.fillText(tx(i===0?'c.now':id+'.b'+i),bx+16,y+12,bw-32);
    c.fillStyle=i===0?THEME.force:v<=B[0]?THEME.good:THEME.fric; rr(c,bx+16,y+20,w,22,6); c.fill();
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(fmt(v,v<10?2:0)+' kg',bx+22+w,y+36,96); });
  c.fillStyle=THEME.panel; rr(c,bx,by+bh+10,bw,94,12); c.fill();
  const nt=clamp(Math.ceil(r.T/Math.max(1,Math.ceil(r.T/12))),0,12);
  for(let i=0;i<nt;i++){ const x=bx+24+i*26, y=by+bh+40; c.fillStyle='#6d4c41'; c.fillRect(x-2,y,4,14); c.fillStyle='#43a047'; c.beginPath(); c.arc(x,y-4,10,0,7); c.fill(); }
  c.fillStyle=THEME.good; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.trees',{T:fmt(Math.ceil(r.T))}),bx+bw/2,by+bh+84,bw-20);
},
problems(p,r,ex){
  const u=tx('u.'+ex.id);
  const cur={from:true,q:tx('q1',{a:fmt(r.a),u,f:fmt(r.f),D:fmt(r.D),n:fmt(r.n)}),steps:[`a × f × D = ${fmt(r.a)} × ${fmt(r.f)} × ${fmt(r.D)} = ${fmt(r.E,1)} kg CO₂`,`F = ${fmt(r.E,1)} ÷ ${fmt(r.n)} = ${fmt(r.F,1)} kg CO₂`,`${fmt(r.E,1)} ÷ ${TREE} ≈ ${fmt(r.T,1)} → ${fmt(Math.ceil(r.T))}`],ans:tx('a1',{F:fmt(r.F,1),T:fmt(Math.ceil(r.T))})};
  const a2=pick([10,16,20,24]), b2=a2*1/40, c2=a2*0.17;
  const q2={q:tx('q2',{a:a2}),steps:[tx('s2a',{a:a2,b:fmt(b2,2)}),tx('s2b',{a:a2,c:fmt(c2,2)})],ans:tx('a2',{b:fmt(b2,2),c:fmt(c2,2)})};
  const k3=pick([100,150,200,300]), f3=pick([0.4,0.7]), m3=k3*f3;
  const q3={q:tx('q3',{k:k3,f:fmt(f3)}),steps:[`${k3} × ${fmt(f3)} = ${fmt(m3)} kg CO₂`,`${fmt(m3)} × 12 = ${fmt(m3*12)} kg CO₂`],ans:tx('a3',{m:fmt(m3),y:fmt(m3*12)})};
  const T4=pick([20,30,50,100]), E4=T4*TREE;
  const q4={q:tx('q4',{E:fmt(E4)}),steps:[tx('s4a'),`${fmt(E4)} ÷ ${TREE} = ${T4}`],ans:tx('a4',{T:T4})};
  const P5=pick([1000,5000,20000]), f5=pick([1.5,2,4]), g5=pick([10,20,50]), t5=P5*f5, t5b=P5*(1+g5/100)*f5;
  const q5={q:tx('q5',{P:fmt(P5),f:fmt(f5),g:g5}),steps:[`${fmt(P5)} × ${fmt(f5)} = ${fmt(t5)} t`,`${fmt(P5*(1+g5/100))} × ${fmt(f5)} = ${fmt(t5b)} t`],ans:tx('a5',{a:fmt(t5),b:fmt(t5b)})};
  const E6=pick([30,36,40]), k6=pick([0.45,0.5]), ppm=E6*k6/7.8;
  const q6={q:tx('q6',{E:E6,k:Math.round(k6*100)}),steps:[`${E6} × ${fmt(k6,2)} = ${fmt(E6*k6,1)} Gt`,tx('s6b',{v:fmt(E6*k6,1),p:fmt(ppm,1)})],ans:tx('a6',{p:fmt(ppm,1)})};
  return [cur,q2,q3,q4,q5,q6];
},
// "1 kg CO₂ per km" → f; "200 days" → D; "40 students" / "family of 4" → n; "20 km" / "8 kWh" / "8 units" (or "2 kg of food" for food miles) → a
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, st=(a,l)=>(l||[]).find(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind==='used') return; const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=low.slice(Math.max(0,n.at-14),n.at).trim();
    if((n.kind==='mass'||st(a,K.kgw))&&(K.cow||[]).some(w=>a.slice(0,18).includes(w))){ setP('f',n.v); n.kind='used'; return; }
    if(st(a,K.dayw)){ setP('D',n.v); n.kind='used'; return; }
    if(st(a,K.pplw)||(K.nb||[]).some(w=>b.endsWith(w))){ setP('n',n.v); n.kind='used'; return; }
    if(st(a,K.amw)||(n.kind==='mass'&&x.ex&&x.ex.id==='food')){ setP('a',n.v); n.kind='used'; } }); },
tests:[
  ["en","carbon footprint of a school bus: 20 km a day, 1 kg CO2 per km, 200 school days, 40 students","bus",{"a":20,"f":1,"D":200,"n":40}],
  ["en","carbon footprint of electricity use at home: 8 kWh a day, 0.7 kg CO2 per kWh, 365 days, family of 4","home",{"a":8,"f":0.7,"D":365,"n":4}],
  ["en","food miles: 2 kg of imported food a day, 0.2 kg CO2 per kg, 365 days, 4 people, carbon footprint","food",{"a":2,"f":0.2,"D":365,"n":4}],
  ["en","how many trees to plant for a family car's carbon footprint: 30 km a day, 0.17 kg CO2 per km, 365 days, 4 people","trees",{"a":30,"f":0.17,"D":365,"n":4}],
  ["es","huella de carbono del autobús escolar: 20 km al día, 1 kg de CO2 por km, 200 días de clase, 40 alumnos","bus",{"a":20,"f":1,"D":200,"n":40}],
  ["hi","घर की बिजली का कार्बन फुटप्रिंट: रोज़ 8 यूनिट, 0.7 किलो CO₂ प्रति यूनिट, 365 दिन, 4 लोग","home",{"a":8,"f":0.7,"D":365,"n":4}],
  ["te","ఆహార మైళ్లు, కార్బన్ పాదముద్ర: రోజుకు 2 కిలోల ఆహారం, కిలోకు 0.2 కిలో CO₂, 365 రోజులు, 4 మంది","food",{"a":2,"f":0.2,"D":365,"n":4}],
  ["ta","மரம் நடுதல், குடும்பக் காரின் கார்பன் தடம்: நாளுக்கு 30 கி.மீ, கி.மீ க்கு 0.17 கிலோ CO₂, 365 நாட்கள், 4 பேர்","trees",{"a":30,"f":0.17,"D":365,"n":4}],
  ["kn","ಶಾಲಾ ಬಸ್ಸಿನ ಇಂಗಾಲದ ಹೆಜ್ಜೆಗುರುತು: ದಿನಕ್ಕೆ 20 ಕಿ.ಮೀ, ಕಿ.ಮೀ ಗೆ 1 ಕೆ.ಜಿ CO₂, 200 ಶಾಲಾ ದಿನಗಳು, 40 ವಿದ್ಯಾರ್ಥಿಗಳು","bus",{"a":20,"f":1,"D":200,"n":40}]
],
i18n:{
 en:{
  "name":"Carbon Footprint",
  "fsub":"F = kg of CO₂ per person per year, a = amount a day, f = kg of CO₂ per unit, D = days a year, n = people sharing",
  "idea":"A carbon footprint is the carbon dioxide (CO₂) released by what we do: travel, electricity, food. For one activity, multiply how much we use by its emission factor and by the days, then share it among the people who use it.",
  "p.a":"amount a day a","p.f":"emission factor f (kg CO₂ per unit)","p.D":"days a year D","p.n":"people sharing n",
  "ex.bus":"🚌 School bus or cars","ex.home":"💡 Electricity at home","ex.food":"🥭 Food miles at the market","ex.trees":"🌳 Planting trees for a family car",
  "u.bus":"km","u.home":"kWh","u.food":"kg of food","u.trees":"km",
  "v.fu":"{f} kg CO₂ per {u}","v.E":"CO₂ a year, everyone","v.F":"CO₂ a year, per person F","v.day":"CO₂ a day, per person","v.T":"trees to take it up",
  "bus.b1":"each student by car","bus.b2":"carpool of 4","bus.b3":"walk or cycle",
  "home.b1":"LEDs, switch off (−25 %)","home.b2":"rooftop solar","home.b3":"coal-heavy grid",
  "food.b1":"flown by air","food.b2":"by rail","food.b3":"from a local farm",
  "trees.b1":"electric car","trees.b2":"by bus","trees.b3":"cycle",
  "c.ex.bus":"road to school","c.ex.home":"home and power plant","c.ex.food":"farm to market","c.ex.trees":"family car and new trees",
  "c.year":"all together: {E} kg CO₂ a year","c.title":"CO₂ per person per year","c.now":"on the board now","c.trees":"≈ {T} trees to take this up in a year","c.treeicon":"1 tree icon = 10 trees",
  "t1":"{a} {u} a day × {f} kg CO₂ per unit × {D} days = {E} kg of CO₂ a year. Shared by {n}, that is {F} kg each.",
  "t2":"A grown tree takes up about 21 kg of CO₂ a year, so {E} kg needs about {T} trees growing for a whole year.",
  "t3.bus":"A full school bus burns more fuel than a car, but shared by 40 students its CO₂ per student is far lower. Walking or cycling to school gives almost none.",
  "t3.home":"India's grid gives about 0.7 kg of CO₂ per kWh and the US grid about 0.4 kg, because more of it comes from coal or gas. Solar and wind give very little. LED bulbs and switching off cut the kWh used.",
  "t3.food":"Food miles count how far food travels. Flying food gives about 30 times the CO₂ of trucking it the same distance, and local, seasonal food the least. How food is grown often matters even more than transport.",
  "t3.trees":"Balancing one family car takes dozens of growing trees. Planting trees helps, but cutting the emissions first, by sharing, using less or a cleaner source, matters most.",
  "t4":"Ask: what cuts the footprint per person most: sharing (n), using less (a) or a cleaner source (f)? Move each slider and compare the bars.",
  "t5":"Total impact = population × use per person: if 10 000 people each have a footprint of {F} kg CO₂ a year, the town emits about {T} t. A growing population or growing use per person both raise the total.",
  "t6":"About half of the CO₂ people emit stays in the air; every 7.8 billion tonnes added raises the CO₂ level by about 1 ppm. World emissions near 37 billion tonnes a year push CO₂ up by roughly 2.4 ppm a year.",
  "q5":"A town of {P} people emits {f} t of CO₂ per person each year. What is the town's total? If the population grows by {g} % and use per person stays the same, what is the new total?",
  "a5":"{a} t a year, then {b} t a year",
  "q6":"The world emits about {E} billion tonnes of CO₂ in a year and about {k} % stays in the air. If 7.8 billion tonnes raise the CO₂ level by 1 ppm, how much does the level rise in that year?",
  "a6":"about {p} ppm",
  "s6b":"{v} ÷ 7.8 ≈ {p} ppm",
  "q1":"On the board: {a} {u} a day, {f} kg CO₂ per unit, {D} days a year, shared by {n}. Find the CO₂ per person per year, and the trees needed to take up the total.",
  "a1":"F ≈ {F} kg CO₂ per person a year; about {T} trees",
  "q2":"A student travels {a} km a day to school. A school bus gives 1 kg of CO₂ per km and carries 40 students; a car gives 0.17 kg per km and carries only this student. Find the CO₂ per day for the student each way.",
  "s2a":"bus: {a} × 1 ÷ 40 = {b} kg",
  "s2b":"car: {a} × 0.17 ÷ 1 = {c} kg",
  "a2":"bus {b} kg, car {c} kg a day",
  "q3":"A home uses {k} kWh of electricity a month, and the grid gives {f} kg of CO₂ per kWh. Find the CO₂ per month and per year.",
  "a3":"{m} kg a month, {y} kg a year",
  "q4":"A school's buses give {E} kg of CO₂ a year. A grown tree takes up about 21 kg a year. How many trees would take up this CO₂?",
  "s4a":"trees = CO₂ a year ÷ CO₂ one tree takes up",
  "a4":"{T} trees",
  "sw.p1":"1 person",
  "sw.pN":"{n} people",
  "sw.d1":"1 day",
  "sw.dN":"{D} days",
  "sw.ex.bus":"A school bus drives {a} km a day for {dys} a year, shared by {ppl}.",
  "sw.ex.home":"A home uses {a} kWh of electricity a day (kWh: units on the power bill) for {dys}, shared by {ppl}.",
  "sw.ex.food":"A family buys {a} kg of food a day that has travelled to the market, for {dys}, shared by {ppl}.",
  "sw.ex.trees":"A family car drives {a} km a day for {dys}, shared by {ppl}.",
  "sw.each":"Each {u} gives {f} kg of carbon dioxide (CO₂).",
  "sw.idea":"A <b>carbon footprint</b> is how much CO₂ (a gas that warms the planet) our activities put into the air. Total = amount a day × CO₂ per unit × days, then shared out.",
  "sw.tot":"{a} × {f} × {D} ≈ <b>{E} kg</b> of CO₂ a year for everyone together.",
  "sw.share":"Shared by {n}: {E} ÷ {n} ≈ <b>{F} kg</b> each.",
  "sw.zero":"That is no CO₂ at all, so no trees are needed to take it up.",
  "sw.tree1":"A grown tree takes up about 21 kg of CO₂ a year, so {E} ÷ 21 means about <b>{T} tree</b> growing all year.",
  "sw.treeN":"A grown tree takes up about 21 kg of CO₂ a year, so {E} ÷ 21 means about <b>{T} trees</b> growing all year.",
  "sw.try":"Try it: change the people sharing slider or the CO₂ per unit slider, and compare the bars: which cuts each person's CO₂ most?"
 },
 es:{
  "name":"Huella de carbono",
  "fsub":"F = kg de CO₂ por persona y año, a = cantidad al día, f = kg de CO₂ por unidad, D = días al año, n = personas que lo comparten",
  "idea":"La huella de carbono es el dióxido de carbono (CO₂) que liberan nuestras actividades: viajar, la electricidad, la comida. Para una actividad, multiplica lo que usamos por su factor de emisión y por los días, y repártelo entre quienes la usan.",
  "p.a":"cantidad al día a","p.f":"factor de emisión f (kg CO₂ por unidad)","p.D":"días al año D","p.n":"personas que comparten n",
  "ex.bus":"🚌 Autobús escolar o coches","ex.home":"💡 Electricidad en casa","ex.food":"🥭 Kilómetros de la comida en el mercado","ex.trees":"🌳 Plantar árboles por el coche familiar",
  "u.bus":"km","u.home":"kWh","u.food":"kg de comida","u.trees":"km",
  "v.fu":"{f} kg de CO₂ por {u}","v.E":"CO₂ al año, todos","v.F":"CO₂ al año por persona F","v.day":"CO₂ al día por persona","v.T":"árboles para absorberlo",
  "bus.b1":"cada alumno en coche","bus.b2":"coche compartido por 4","bus.b3":"a pie o en bici",
  "home.b1":"LED y apagar (−25 %)","home.b2":"paneles solares","home.b3":"red con mucho carbón",
  "food.b1":"en avión","food.b2":"en tren","food.b3":"de una granja cercana",
  "trees.b1":"coche eléctrico","trees.b2":"en autobús","trees.b3":"en bici",
  "c.ex.bus":"camino al colegio","c.ex.home":"casa y central eléctrica","c.ex.food":"de la granja al mercado","c.ex.trees":"coche familiar y árboles nuevos",
  "c.year":"en total: {E} kg de CO₂ al año","c.title":"CO₂ por persona y año","c.now":"en la pizarra ahora","c.trees":"≈ {T} árboles para absorberlo en un año","c.treeicon":"1 árbol dibujado = 10 árboles",
  "t1":"{a} {u} al día × {f} kg de CO₂ por unidad × {D} días = {E} kg de CO₂ al año. Entre {n}, son {F} kg cada uno.",
  "t2":"Un árbol adulto absorbe unos 21 kg de CO₂ al año, así que {E} kg necesitan unos {T} árboles creciendo todo un año.",
  "t3.bus":"Un autobús escolar lleno gasta más combustible que un coche, pero entre 40 alumnos su CO₂ por alumno es mucho menor. Ir a pie o en bici casi no produce CO₂.",
  "t3.home":"La red eléctrica de la India da unos 0,7 kg de CO₂ por kWh y la de EE. UU. unos 0,4 kg, porque una parte mayor viene del carbón o del gas. La solar y la eólica dan muy poco. Las bombillas LED y apagar los aparatos reducen los kWh.",
  "t3.food":"Los kilómetros de la comida miden cuánto viaja. Llevarla en avión produce unas 30 veces más CO₂ que en camión la misma distancia, y la comida local y de temporada, la que menos. Cómo se cultiva a menudo importa aún más que el transporte.",
  "t3.trees":"Compensar un coche familiar exige decenas de árboles creciendo. Plantar árboles ayuda, pero lo más importante es reducir primero las emisiones: compartir, usar menos o una fuente más limpia.",
  "t4":"Pregunta: ¿qué reduce más la huella por persona: compartir (n), usar menos (a) o una fuente más limpia (f)? Mueve cada control y compara las barras.",
  "t5":"Impacto total = población × uso por persona: si 10 000 personas tienen cada una una huella de {F} kg de CO₂ al año, el pueblo emite unas {T} t. Una población que crece o un uso por persona que crece suben el total.",
  "t6":"Cerca de la mitad del CO₂ que emitimos se queda en el aire; cada 7,8 mil millones de toneladas añadidas suben el nivel de CO₂ en 1 ppm. Las emisiones mundiales, cerca de 37 mil millones de toneladas al año, suben el CO₂ unas 2,4 ppm al año.",
  "q5":"Un pueblo de {P} personas emite {f} t de CO₂ por persona cada año. ¿Cuál es el total del pueblo? Si la población crece un {g} % y el uso por persona no cambia, ¿cuál es el nuevo total?",
  "a5":"{a} t al año, luego {b} t al año",
  "q6":"El mundo emite unos {E} mil millones de toneladas de CO₂ en un año y cerca del {k} % se queda en el aire. Si 7,8 mil millones de toneladas suben el CO₂ 1 ppm, ¿cuánto sube el nivel ese año?",
  "a6":"unas {p} ppm",
  "s6b":"{v} ÷ 7,8 ≈ {p} ppm (partes por millón)",
  "q1":"En la pizarra: {a} {u} al día, {f} kg de CO₂ por unidad, {D} días al año, entre {n}. Halla el CO₂ por persona y año, y los árboles que absorberían el total.",
  "a1":"F ≈ {F} kg de CO₂ por persona al año; unos {T} árboles",
  "q2":"Un alumno recorre {a} km al día para ir al colegio. Un autobús escolar da 1 kg de CO₂ por km y lleva 40 alumnos; un coche da 0,17 kg por km y lleva solo a este alumno. Halla el CO₂ diario del alumno en cada caso.",
  "s2a":"autobús: {a} × 1 ÷ 40 = {b} kg",
  "s2b":"coche: {a} × 0,17 ÷ 1 = {c} kg",
  "a2":"autobús {b} kg, coche {c} kg al día",
  "q3":"Una casa usa {k} kWh de electricidad al mes y la red da {f} kg de CO₂ por kWh. Halla el CO₂ al mes y al año.",
  "a3":"{m} kg al mes, {y} kg al año",
  "q4":"Los autobuses de un colegio dan {E} kg de CO₂ al año. Un árbol adulto absorbe unos 21 kg al año. ¿Cuántos árboles absorberían ese CO₂?",
  "s4a":"árboles = CO₂ al año ÷ CO₂ que absorbe un árbol",
  "a4":"{T} árboles",
  "sw.p1":"1 persona",
  "sw.pN":"{n} personas",
  "sw.d1":"1 día",
  "sw.dN":"{D} días",
  "sw.ex.bus":"Un autobús escolar recorre {a} km al día durante {dys} al año, compartido por {ppl}.",
  "sw.ex.home":"Una casa usa {a} kWh de electricidad al día (kWh: las unidades de la factura de la luz) durante {dys}, compartida por {ppl}.",
  "sw.ex.food":"Una familia compra cada día {a} kg de comida que ha viajado hasta el mercado, durante {dys}, compartida por {ppl}.",
  "sw.ex.trees":"El coche de una familia recorre {a} km al día durante {dys}, compartido por {ppl}.",
  "sw.each":"Cada {u} produce {f} kg de dióxido de carbono (CO₂).",
  "sw.idea":"La <b>huella de carbono</b> es cuánto CO₂ (un gas que calienta el planeta) echan al aire nuestras actividades. Total = cantidad al día × CO₂ por unidad × días, y luego se reparte.",
  "sw.tot":"{a} × {f} × {D} ≈ <b>{E} kg</b> de CO₂ al año entre todos.",
  "sw.share":"Repartido entre {n}: {E} ÷ {n} ≈ <b>{F} kg</b> cada uno.",
  "sw.zero":"Eso no es nada de CO₂, así que no hacen falta árboles para absorberlo.",
  "sw.tree1":"Un árbol adulto absorbe unos 21 kg de CO₂ al año, así que {E} ÷ 21 significa unos <b>{T} árbol</b> creciendo todo el año.",
  "sw.treeN":"Un árbol adulto absorbe unos 21 kg de CO₂ al año, así que {E} ÷ 21 significa unos <b>{T} árboles</b> creciendo todo el año.",
  "sw.try":"Pruébalo: cambia el control de personas que comparten o el de CO₂ por unidad, y compara las barras: ¿qué reduce más el CO₂ de cada persona?"
 },
 hi:{
  "name":"कार्बन पदचिह्न",
  "fsub":"F = प्रति व्यक्ति प्रति वर्ष CO₂ (kg), a = रोज़ की मात्रा, f = प्रति इकाई CO₂ (kg), D = वर्ष में दिन, n = साझा करने वाले लोग",
  "idea":"कार्बन पदचिह्न हमारे कामों से निकली कार्बन डाइऑक्साइड (CO₂) है: यात्रा, बिजली, भोजन। किसी एक काम के लिए उपयोग की मात्रा को उत्सर्जन गुणांक और दिनों से गुणा करें, फिर उपयोग करने वाले लोगों में बाँटें।",
  "p.a":"रोज़ की मात्रा a","p.f":"उत्सर्जन गुणांक f (प्रति इकाई kg CO₂)","p.D":"वर्ष में दिन D","p.n":"साझा करने वाले लोग n",
  "ex.bus":"🚌 स्कूल बस या कारें","ex.home":"💡 घर की बिजली","ex.food":"🥭 बाज़ार में भोजन की दूरी","ex.trees":"🌳 पारिवारिक कार के लिए पेड़ लगाना",
  "u.bus":"km","u.home":"यूनिट","u.food":"किलो भोजन","u.trees":"km",
  "v.fu":"प्रति {u} {f} kg CO₂","v.E":"सबकी वार्षिक CO₂","v.F":"प्रति व्यक्ति वार्षिक CO₂ F","v.day":"प्रति व्यक्ति रोज़ की CO₂","v.T":"इसे सोखने के लिए पेड़",
  "bus.b1":"हर छात्र कार से","bus.b2":"4 की साझा कार","bus.b3":"पैदल या साइकिल",
  "home.b1":"एलईडी, स्विच बंद (−25 %)","home.b2":"छत पर सौर पैनल","home.b3":"कोयले वाली ग्रिड",
  "food.b1":"हवाई जहाज़ से","food.b2":"रेल से","food.b3":"पास के खेत से",
  "trees.b1":"बिजली वाली कार","trees.b2":"बस से","trees.b3":"साइकिल",
  "c.ex.bus":"स्कूल की सड़क","c.ex.home":"घर और बिजलीघर","c.ex.food":"खेत से बाज़ार","c.ex.trees":"पारिवारिक कार और नए पेड़",
  "c.year":"कुल: {E} kg CO₂ प्रति वर्ष","c.title":"प्रति व्यक्ति प्रति वर्ष CO₂","c.now":"अभी बोर्ड पर","c.trees":"≈ {T} पेड़ एक वर्ष में इसे सोखेंगे","c.treeicon":"1 चित्र = 10 पेड़",
  "t1":"रोज़ {a} {u} × प्रति इकाई {f} kg CO₂ × {D} दिन = वर्ष में {E} kg CO₂। {n} में बाँटने पर हर एक का {F} kg।",
  "t2":"एक बड़ा पेड़ वर्ष में लगभग 21 kg CO₂ सोखता है, इसलिए {E} kg के लिए पूरे वर्ष बढ़ते लगभग {T} पेड़ चाहिए।",
  "t3.bus":"भरी स्कूल बस कार से अधिक ईंधन जलाती है, पर 40 छात्रों में बँटने पर प्रति छात्र CO₂ बहुत कम है। पैदल या साइकिल से स्कूल जाने पर लगभग कोई CO₂ नहीं।",
  "t3.home":"भारत की ग्रिड प्रति यूनिट लगभग 0.7 kg CO₂ और अमेरिका की लगभग 0.4 kg देती है, क्योंकि उसका अधिक भाग कोयले या गैस से आता है। सौर और पवन ऊर्जा बहुत कम देती हैं। एलईडी बल्ब और स्विच बंद करना यूनिट घटाते हैं।",
  "t3.food":"भोजन की दूरी बताती है कि भोजन कितनी दूर से आया। हवाई जहाज़ से लाना उतनी ही दूरी ट्रक से लाने की तुलना में लगभग 30 गुना CO₂ देता है, और स्थानीय मौसमी भोजन सबसे कम। भोजन कैसे उगाया गया, यह अक्सर ढुलाई से भी अधिक मायने रखता है।",
  "t3.trees":"एक पारिवारिक कार की भरपाई के लिए दर्जनों बढ़ते पेड़ चाहिए। पेड़ लगाना मदद करता है, पर पहले उत्सर्जन घटाना, यानी साझा करना, कम उपयोग या स्वच्छ स्रोत, सबसे ज़रूरी है।",
  "t4":"पूछिए: प्रति व्यक्ति पदचिह्न सबसे अधिक किससे घटता है: साझा करने (n), कम उपयोग (a) या स्वच्छ स्रोत (f) से? हर स्लाइडर बदलकर पट्टियों की तुलना कीजिए।",
  "t5":"कुल प्रभाव = जनसंख्या × प्रति व्यक्ति उपयोग: अगर 10 000 लोगों में हर एक का पदचिह्न वर्ष में {F} kg CO₂ है, तो कस्बा लगभग {T} t छोड़ता है। बढ़ती जनसंख्या या बढ़ता प्रति व्यक्ति उपयोग, दोनों कुल को बढ़ाते हैं।",
  "t6":"हम जो CO₂ छोड़ते हैं उसका लगभग आधा हवा में रहता है; हर 7.8 अरब टन जुड़ने से CO₂ स्तर लगभग 1 पीपीएम बढ़ता है। दुनिया का वार्षिक उत्सर्जन लगभग 37 अरब टन है, जिससे CO₂ हर वर्ष लगभग 2.4 पीपीएम बढ़ता है।",
  "q5":"{P} लोगों का कस्बा हर वर्ष प्रति व्यक्ति {f} t CO₂ छोड़ता है। कस्बे का कुल कितना है? जनसंख्या {g} % बढ़े और प्रति व्यक्ति उपयोग वही रहे, तो नया कुल क्या होगा?",
  "a5":"वर्ष में {a} t, फिर वर्ष में {b} t",
  "q6":"दुनिया वर्ष में लगभग {E} अरब टन CO₂ छोड़ती है और लगभग {k} % हवा में रहता है। अगर 7.8 अरब टन से CO₂ स्तर 1 पीपीएम बढ़ता है, तो उस वर्ष स्तर कितना बढ़ेगा?",
  "a6":"लगभग {p} पीपीएम",
  "s6b":"{v} ÷ 7.8 ≈ {p} पीपीएम",
  "q1":"बोर्ड पर: रोज़ {a} {u}, प्रति इकाई {f} kg CO₂, वर्ष में {D} दिन, {n} में साझा। प्रति व्यक्ति वार्षिक CO₂ और कुल CO₂ सोखने के लिए आवश्यक पेड़ ज्ञात कीजिए।",
  "a1":"F ≈ प्रति व्यक्ति वर्ष में {F} kg CO₂; लगभग {T} पेड़",
  "q2":"एक छात्र रोज़ {a} km स्कूल आता-जाता है। स्कूल बस प्रति km 1 kg CO₂ देती है और 40 छात्र ले जाती है; कार प्रति km 0.17 kg देती है और केवल इसी छात्र को ले जाती है। दोनों तरह से छात्र की रोज़ की CO₂ ज्ञात कीजिए।",
  "s2a":"बस: {a} × 1 ÷ 40 = {b} kg",
  "s2b":"कार: {a} × 0.17 ÷ 1 = {c} kg",
  "a2":"बस {b} kg, कार {c} kg प्रति दिन",
  "q3":"एक घर महीने में {k} यूनिट बिजली लेता है, और ग्रिड प्रति यूनिट {f} kg CO₂ देती है। महीने और वर्ष की CO₂ ज्ञात कीजिए।",
  "a3":"महीने में {m} kg, वर्ष में {y} kg",
  "q4":"एक स्कूल की बसें वर्ष में {E} kg CO₂ देती हैं। एक बड़ा पेड़ वर्ष में लगभग 21 kg सोखता है। इस CO₂ को कितने पेड़ सोखेंगे?",
  "s4a":"पेड़ = वार्षिक CO₂ ÷ एक पेड़ द्वारा सोखी CO₂",
  "a4":"{T} पेड़",
  "sw.p1":"1 व्यक्ति",
  "sw.pN":"{n} लोग",
  "sw.d1":"1 दिन",
  "sw.dN":"{D} दिन",
  "sw.ex.bus":"एक स्कूल बस हर दिन {a} km चलती है, साल में {dys}, और इसे {ppl} साझा करते हैं।",
  "sw.ex.home":"एक घर हर दिन {a} kWh बिजली (kWh: बिजली के बिल की यूनिट) इस्तेमाल करता है, {dys} तक, और इसे {ppl} साझा करते हैं।",
  "sw.ex.food":"एक परिवार हर दिन {a} kg ऐसा भोजन खरीदता है जो दूर से बाज़ार तक आया है, {dys} तक, और इसे {ppl} साझा करते हैं।",
  "sw.ex.trees":"एक परिवार की कार हर दिन {a} km चलती है, {dys} तक, और इसे {ppl} साझा करते हैं।",
  "sw.each":"हर एक {u} से {f} kg कार्बन डाइऑक्साइड (CO₂) निकलती है।",
  "sw.idea":"<b>कार्बन पदचिह्न</b> यह है कि हमारे काम हवा में कितनी CO₂ (धरती को गर्म करने वाली गैस) छोड़ते हैं। कुल = रोज़ की मात्रा × प्रति यूनिट CO₂ × दिन, फिर बाँट दीजिए।",
  "sw.tot":"{a} × {f} × {D} ≈ सबके लिए मिलाकर साल में <b>{E} kg</b> CO₂।",
  "sw.share":"{n} में बाँटने पर: {E} ÷ {n} ≈ हर एक के <b>{F} kg</b>।",
  "sw.zero":"यह बिल्कुल भी CO₂ नहीं है, इसलिए उसे सोखने के लिए किसी पेड़ की ज़रूरत नहीं।",
  "sw.tree1":"एक बड़ा पेड़ साल में लगभग 21 kg CO₂ सोखता है, इसलिए {E} ÷ 21 का मतलब है साल भर बढ़ता लगभग <b>{T} पेड़</b>।",
  "sw.treeN":"एक बड़ा पेड़ साल में लगभग 21 kg CO₂ सोखता है, इसलिए {E} ÷ 21 का मतलब है साल भर बढ़ते लगभग <b>{T} पेड़</b>।",
  "sw.try":"करके देखिए: साझा करने वाले लोगों का स्लाइडर या प्रति यूनिट CO₂ वाला स्लाइडर बदलिए, और पट्टियों की तुलना कीजिए: किससे हर व्यक्ति की CO₂ सबसे ज़्यादा घटती है?"
 },
 te:{
  "name":"కార్బన్ పాదముద్ర",
  "fsub":"F = ఒక్కరికి ఏటా CO₂ (kg), a = రోజువారీ పరిమాణం, f = ఒక్కో యూనిట్‌కు CO₂ (kg), D = ఏడాదిలో రోజులు, n = పంచుకునే వ్యక్తులు",
  "idea":"మన పనుల వల్ల విడుదలయ్యే కార్బన్ డయాక్సైడ్ (CO₂) మన కార్బన్ పాదముద్ర: ప్రయాణం, విద్యుత్తు, ఆహారం. ఒక పనికి, వాడిన పరిమాణాన్ని ఉద్గార కారకంతో, రోజులతో గుణించి, వాడే వ్యక్తుల మధ్య పంచండి.",
  "p.a":"రోజువారీ పరిమాణం a","p.f":"ఉద్గార కారకం f (యూనిట్‌కు kg CO₂)","p.D":"ఏడాదిలో రోజులు D","p.n":"పంచుకునేవారు n",
  "ex.bus":"🚌 బడి బస్సు లేదా కార్లు","ex.home":"💡 ఇంట్లో విద్యుత్తు","ex.food":"🥭 మార్కెట్‌లో ఆహార మైళ్లు","ex.trees":"🌳 కుటుంబ కారు కోసం చెట్లు నాటడం",
  "u.bus":"km","u.home":"యూనిట్లు","u.food":"కిలోల ఆహారం","u.trees":"km",
  "v.fu":"{u} కు {f} kg CO₂","v.E":"అందరి వార్షిక CO₂","v.F":"ఒక్కరి వార్షిక CO₂ F","v.day":"ఒక్కరి రోజువారీ CO₂","v.T":"దీనిని పీల్చుకునే చెట్లు",
  "bus.b1":"ప్రతి విద్యార్థి కారులో","bus.b2":"4 మంది పంచుకునే కారు","bus.b3":"నడక లేదా సైకిల్",
  "home.b1":"ఎల్ఈడీ, స్విచ్ ఆపడం (−25 %)","home.b2":"ఇంటిపై సౌర ఫలకాలు","home.b3":"బొగ్గు ఎక్కువ గ్రిడ్",
  "food.b1":"విమానంలో","food.b2":"రైలులో","food.b3":"దగ్గరి పొలం నుండి",
  "trees.b1":"విద్యుత్ కారు","trees.b2":"బస్సులో","trees.b3":"సైకిల్",
  "c.ex.bus":"బడికి దారి","c.ex.home":"ఇల్లు, విద్యుత్ కేంద్రం","c.ex.food":"పొలం నుండి మార్కెట్","c.ex.trees":"కుటుంబ కారు, కొత్త చెట్లు",
  "c.year":"మొత్తం: ఏటా {E} kg CO₂","c.title":"ఒక్కరికి ఏటా CO₂","c.now":"ఇప్పుడు బోర్డుపై","c.trees":"≈ {T} చెట్లు ఏడాదిలో దీనిని పీల్చుకుంటాయి","c.treeicon":"1 బొమ్మ = 10 చెట్లు",
  "t1":"రోజుకు {a} {u} × యూనిట్‌కు {f} kg CO₂ × {D} రోజులు = ఏటా {E} kg CO₂. {n} మంది పంచుకుంటే ఒక్కొక్కరికి {F} kg.",
  "t2":"పెరిగిన ఒక చెట్టు ఏటా దాదాపు 21 kg CO₂ పీల్చుకుంటుంది, కాబట్టి {E} kg కి ఏడాది పాటు పెరిగే దాదాపు {T} చెట్లు కావాలి.",
  "t3.bus":"నిండిన బడి బస్సు కారు కంటే ఎక్కువ ఇంధనం మండిస్తుంది, కానీ 40 మంది విద్యార్థులు పంచుకుంటే ఒక్కొక్కరి CO₂ చాలా తక్కువ. నడిచి లేదా సైకిల్‌పై బడికి వెళ్తే దాదాపు CO₂ ఉండదు.",
  "t3.home":"భారత గ్రిడ్ యూనిట్‌కు దాదాపు 0.7 kg CO₂, అమెరికా గ్రిడ్ దాదాపు 0.4 kg ఇస్తుంది, ఎందుకంటే దానిలో ఎక్కువ భాగం బొగ్గు లేదా గ్యాస్ నుండి వస్తుంది. సౌర, పవన విద్యుత్తు చాలా తక్కువ ఇస్తాయి. ఎల్ఈడీ బల్బులు, స్విచ్ ఆపడం యూనిట్లను తగ్గిస్తాయి.",
  "t3.food":"ఆహార మైళ్లు ఆహారం ఎంత దూరం ప్రయాణించిందో లెక్కిస్తాయి. విమానంలో తేవడం అదే దూరం లారీలో తేవడం కంటే దాదాపు 30 రెట్లు CO₂ ఇస్తుంది; స్థానిక, కాలానుగుణ ఆహారం అతి తక్కువ. ఆహారం ఎలా పండించారన్నది తరచుగా రవాణా కంటే ఎక్కువ ముఖ్యం.",
  "t3.trees":"ఒక కుటుంబ కారును సమతుల్యం చేయడానికి డజన్ల కొద్దీ పెరిగే చెట్లు కావాలి. చెట్లు నాటడం సహాయపడుతుంది, కానీ ముందుగా ఉద్గారాలను తగ్గించడం, అంటే పంచుకోవడం, తక్కువ వాడటం లేదా శుభ్రమైన వనరు, అత్యంత ముఖ్యం.",
  "t4":"అడగండి: ఒక్కరి పాదముద్రను ఎక్కువగా ఏది తగ్గిస్తుంది: పంచుకోవడం (n), తక్కువ వాడటం (a) లేదా శుభ్రమైన వనరు (f)? ప్రతి స్లైడర్ మార్చి పట్టీలను పోల్చండి.",
  "t5":"మొత్తం ప్రభావం = జనాభా × ఒక్కొక్కరి వినియోగం: 10 000 మందిలో ప్రతి ఒక్కరి పాదముద్ర ఏటా {F} kg CO₂ అయితే, ఊరు సుమారు {T} t విడుదల చేస్తుంది. పెరిగే జనాభా లేదా పెరిగే వ్యక్తిగత వినియోగం రెండూ మొత్తాన్ని పెంచుతాయి.",
  "t6":"మనం విడుదల చేసే CO₂ లో సుమారు సగం గాలిలోనే ఉంటుంది; ప్రతి 7.8 వందకోట్ల టన్నులకు CO₂ స్థాయి సుమారు 1 పీపీఎం పెరుగుతుంది. ప్రపంచ ఉద్గారాలు ఏటా సుమారు 37 వందకోట్ల టన్నులు, దీనితో CO₂ ఏటా సుమారు 2.4 పీపీఎం పెరుగుతుంది.",
  "q5":"{P} మంది ఉన్న ఊరు ఏటా ఒక్కొక్కరికి {f} t CO₂ విడుదల చేస్తుంది. ఊరి మొత్తం ఎంత? జనాభా {g} % పెరిగి, ఒక్కొక్కరి వినియోగం అలాగే ఉంటే కొత్త మొత్తం ఎంత?",
  "a5":"ఏటా {a} t, తర్వాత ఏటా {b} t",
  "q6":"ప్రపంచం ఏటా సుమారు {E} వందకోట్ల టన్నుల CO₂ విడుదల చేస్తుంది, సుమారు {k} % గాలిలో ఉంటుంది. 7.8 వందకోట్ల టన్నులు CO₂ స్థాయిని 1 పీపీఎం పెంచితే, ఆ ఏడాది స్థాయి ఎంత పెరుగుతుంది?",
  "a6":"సుమారు {p} పీపీఎం",
  "s6b":"{v} ÷ 7.8 ≈ {p} పీపీఎం",
  "q1":"బోర్డుపై: రోజుకు {a} {u}, యూనిట్‌కు {f} kg CO₂, ఏడాదిలో {D} రోజులు, {n} మంది పంచుకుంటారు. ఒక్కరి వార్షిక CO₂, మొత్తాన్ని పీల్చుకోవడానికి కావలసిన చెట్లు కనుగొనండి.",
  "a1":"F ≈ ఒక్కరికి ఏటా {F} kg CO₂; దాదాపు {T} చెట్లు",
  "q2":"ఒక విద్యార్థి రోజూ బడికి {a} km ప్రయాణిస్తాడు. బడి బస్సు km కు 1 kg CO₂ ఇస్తుంది, 40 మందిని తీసుకెళ్తుంది; కారు km కు 0.17 kg ఇస్తుంది, ఈ విద్యార్థిని మాత్రమే తీసుకెళ్తుంది. రెండు విధాలుగా విద్యార్థి రోజువారీ CO₂ కనుగొనండి.",
  "s2a":"బస్సు: {a} × 1 ÷ 40 = {b} kg",
  "s2b":"కారు: {a} × 0.17 ÷ 1 = {c} kg",
  "a2":"బస్సు {b} kg, కారు {c} kg రోజుకు",
  "q3":"ఒక ఇల్లు నెలకు {k} యూనిట్ల విద్యుత్తు వాడుతుంది, గ్రిడ్ యూనిట్‌కు {f} kg CO₂ ఇస్తుంది. నెలకు, ఏడాదికి CO₂ కనుగొనండి.",
  "a3":"నెలకు {m} kg, ఏడాదికి {y} kg",
  "q4":"ఒక బడి బస్సులు ఏటా {E} kg CO₂ ఇస్తాయి. పెరిగిన చెట్టు ఏటా దాదాపు 21 kg పీల్చుకుంటుంది. ఈ CO₂ ను ఎన్ని చెట్లు పీల్చుకుంటాయి?",
  "s4a":"చెట్లు = ఏటా CO₂ ÷ ఒక చెట్టు పీల్చుకునే CO₂",
  "a4":"{T} చెట్లు",
  "sw.p1":"1 వ్యక్తి",
  "sw.pN":"{n} మంది",
  "sw.d1":"1 రోజు",
  "sw.dN":"{D} రోజులు",
  "sw.ex.bus":"ఒక బడి బస్సు రోజుకు {a} km నడుస్తుంది; సంవత్సరంలో నడిచే రోజులు: {dys}; పంచుకునేవారు: {ppl}.",
  "sw.ex.home":"ఒక ఇల్లు రోజుకు {a} kWh విద్యుత్తు (kWh: కరెంటు బిల్లులోని యూనిట్లు) వాడుతుంది; రోజులు: {dys}; పంచుకునేవారు: {ppl}.",
  "sw.ex.food":"ఒక కుటుంబం రోజుకు {a} kg ఆహారం కొంటుంది, అది దూరం నుంచి మార్కెట్‌కు వచ్చింది; రోజులు: {dys}; పంచుకునేవారు: {ppl}.",
  "sw.ex.trees":"ఒక కుటుంబ కారు రోజుకు {a} km నడుస్తుంది; రోజులు: {dys}; పంచుకునేవారు: {ppl}.",
  "sw.each":"ఒక్కో ప్రమాణానికి ({u}) వచ్చే కార్బన్ డయాక్సైడ్ (CO₂): {f} kg.",
  "sw.idea":"<b>కార్బన్ పాదముద్ర</b> అంటే మన పనులు గాలిలోకి ఎంత CO₂ (భూమిని వేడెక్కించే వాయువు) వదులుతాయో. మొత్తం = రోజువారీ పరిమాణం × ఒక్కో ప్రమాణానికి CO₂ × రోజులు, తర్వాత పంచండి.",
  "sw.tot":"{a} × {f} × {D} ≈ అందరికీ కలిపి సంవత్సరానికి <b>{E} kg</b> CO₂.",
  "sw.share":"పంచుకునేవారు {n}: {E} ÷ {n} ≈ ఒక్కొక్కరికి <b>{F} kg</b>.",
  "sw.zero":"ఇది అసలు CO₂ కాదు, కాబట్టి దాన్ని పీల్చుకోవడానికి చెట్లు అవసరం లేదు.",
  "sw.tree1":"ఒక పెద్ద చెట్టు సంవత్సరానికి సుమారు 21 kg CO₂ పీల్చుకుంటుంది, కాబట్టి {E} ÷ 21 అంటే ఏడాదంతా పెరిగే సుమారు <b>{T} చెట్టు</b>.",
  "sw.treeN":"ఒక పెద్ద చెట్టు సంవత్సరానికి సుమారు 21 kg CO₂ పీల్చుకుంటుంది, కాబట్టి {E} ÷ 21 అంటే ఏడాదంతా పెరిగే సుమారు <b>{T} చెట్లు</b>.",
  "sw.try":"ప్రయత్నించండి: పంచుకునే వ్యక్తుల స్లైడర్ లేదా ఒక్కో ప్రమాణానికి CO₂ స్లైడర్ మార్చి, పట్టీలను పోల్చండి: ఏది ఒక్కొక్కరి CO₂ ను ఎక్కువగా తగ్గిస్తుంది?"
 },
 ta:{
  "name":"கார்பன் தடம்",
  "fsub":"F = ஒருவருக்கு ஆண்டுக்கு CO₂ (kg), a = நாளொன்றுக்கு அளவு, f = ஓர் அலகுக்கு CO₂ (kg), D = ஆண்டில் நாட்கள், n = பகிர்வோர்",
  "idea":"நம் செயல்களால் வெளியாகும் கார்பன் டைஆக்சைடே (CO₂) நம் கார்பன் தடம்: பயணம், மின்சாரம், உணவு. ஒரு செயலுக்கு, பயன்படுத்திய அளவை உமிழ்வுக் காரணியாலும் நாட்களாலும் பெருக்கி, பயன்படுத்துவோரிடையே பகிருங்கள்.",
  "p.a":"நாளொன்றுக்கு அளவு a","p.f":"உமிழ்வுக் காரணி f (அலகுக்கு kg CO₂)","p.D":"ஆண்டில் நாட்கள் D","p.n":"பகிர்வோர் n",
  "ex.bus":"🚌 பள்ளிப் பேருந்தா, கார்களா","ex.home":"💡 வீட்டு மின்சாரம்","ex.food":"🥭 சந்தையில் உணவு மைல்கள்","ex.trees":"🌳 குடும்பக் காருக்காக மரம் நடுதல்",
  "u.bus":"km","u.home":"யூனிட்","u.food":"கிலோ உணவு","u.trees":"km",
  "v.fu":"{u} க்கு {f} kg CO₂","v.E":"அனைவரின் ஆண்டு CO₂","v.F":"ஒருவரின் ஆண்டு CO₂ F","v.day":"ஒருவரின் நாள் CO₂","v.T":"இதை உறிஞ்ச மரங்கள்",
  "bus.b1":"ஒவ்வொரு மாணவரும் காரில்","bus.b2":"4 பேர் பகிரும் கார்","bus.b3":"நடை அல்லது மிதிவண்டி",
  "home.b1":"எல்இடி, அணைத்தல் (−25 %)","home.b2":"கூரைச் சூரியத் தகடு","home.b3":"நிலக்கரி மிகுந்த மின்கட்டமைப்பு",
  "food.b1":"விமானத்தில்","food.b2":"ரயிலில்","food.b3":"அருகிலுள்ள பண்ணையிலிருந்து",
  "trees.b1":"மின்சாரக் கார்","trees.b2":"பேருந்தில்","trees.b3":"மிதிவண்டி",
  "c.ex.bus":"பள்ளிக்குச் சாலை","c.ex.home":"வீடும் மின்நிலையமும்","c.ex.food":"பண்ணையிலிருந்து சந்தை","c.ex.trees":"குடும்பக் காரும் புதிய மரங்களும்",
  "c.year":"மொத்தம்: ஆண்டுக்கு {E} kg CO₂","c.title":"ஒருவருக்கு ஆண்டுக்கு CO₂","c.now":"இப்போது பலகையில்","c.trees":"≈ {T} மரங்கள் ஓராண்டில் இதை உறிஞ்சும்","c.treeicon":"1 படம் = 10 மரங்கள்",
  "t1":"நாளுக்கு {a} {u} × அலகுக்கு {f} kg CO₂ × {D} நாட்கள் = ஆண்டுக்கு {E} kg CO₂. {n} பேர் பகிர்ந்தால் ஒவ்வொருவருக்கும் {F} kg.",
  "t2":"வளர்ந்த ஒரு மரம் ஆண்டுக்கு ஏறக்குறைய 21 kg CO₂ உறிஞ்சுகிறது, எனவே {E} kg க்கு ஆண்டு முழுதும் வளரும் ஏறக்குறைய {T} மரங்கள் தேவை.",
  "t3.bus":"நிரம்பிய பள்ளிப் பேருந்து காரை விட அதிக எரிபொருள் எரிக்கிறது, ஆனால் 40 மாணவர்கள் பகிர்வதால் ஒருவருக்கான CO₂ மிகக் குறைவு. நடந்தோ மிதிவண்டியிலோ பள்ளிக்குச் சென்றால் ஏறக்குறைய CO₂ இல்லை.",
  "t3.home":"இந்திய மின்கட்டமைப்பு யூனிட்டுக்கு ஏறக்குறைய 0.7 kg CO₂, அமெரிக்காவினது ஏறக்குறைய 0.4 kg தருகிறது, ஏனெனில் அதன் பெரும்பகுதி நிலக்கரி அல்லது வாயுவிலிருந்து வருகிறது. சூரிய, காற்று மின்சாரம் மிகக் குறைவு. எல்இடி விளக்குகளும் அணைப்பதும் யூனிட்டுகளைக் குறைக்கின்றன.",
  "t3.food":"உணவு மைல்கள் உணவு எவ்வளவு தொலைவு பயணித்தது என்று கணக்கிடுகின்றன. விமானத்தில் கொண்டு வருவது அதே தொலைவு லாரியில் கொண்டு வருவதை விட ஏறக்குறைய 30 மடங்கு CO₂ தருகிறது; உள்ளூர், பருவகால உணவு மிகக் குறைவு. உணவு எப்படி விளைவிக்கப்பட்டது என்பது பெரும்பாலும் போக்குவரத்தை விட முக்கியம்.",
  "t3.trees":"ஒரு குடும்பக் காரைச் சமன் செய்யப் பல டஜன் வளரும் மரங்கள் தேவை. மரம் நடுவது உதவும், ஆனால் முதலில் உமிழ்வைக் குறைப்பதே, அதாவது பகிர்தல், குறைவாகப் பயன்படுத்துதல், தூய மூலம், மிக முக்கியம்.",
  "t4":"கேளுங்கள்: ஒருவரின் தடத்தை எது அதிகம் குறைக்கும்: பகிர்தல் (n), குறைவான பயன்பாடு (a), தூய மூலம் (f)? ஒவ்வொரு நகர்த்தியையும் மாற்றிப் பட்டைகளை ஒப்பிடுங்கள்.",
  "t5":"மொத்தத் தாக்கம் = மக்கள்தொகை × ஒருவரின் பயன்பாடு: 10 000 பேரில் ஒவ்வொருவரின் தடமும் ஆண்டுக்கு {F} kg CO₂ என்றால், ஊர் சுமார் {T} t வெளியிடுகிறது. வளரும் மக்கள்தொகையும் வளரும் தனிநபர் பயன்பாடும் மொத்தத்தை உயர்த்துகின்றன.",
  "t6":"நாம் வெளியிடும் CO₂ இல் சுமார் பாதி காற்றில் தங்குகிறது; ஒவ்வொரு 7.8 நூறுகோடி டன்னுக்கும் CO₂ அளவு சுமார் 1 பிபிஎம் உயர்கிறது. உலக உமிழ்வு ஆண்டுக்குச் சுமார் 37 நூறுகோடி டன், இதனால் CO₂ ஆண்டுக்குச் சுமார் 2.4 பிபிஎம் உயர்கிறது.",
  "q5":"{P} பேர் உள்ள ஊர் ஆண்டுக்கு ஒருவருக்கு {f} t CO₂ வெளியிடுகிறது. ஊரின் மொத்தம் என்ன? மக்கள்தொகை {g} % வளர்ந்து, தனிநபர் பயன்பாடு மாறாவிட்டால் புதிய மொத்தம் என்ன?",
  "a5":"ஆண்டுக்கு {a} t, பிறகு ஆண்டுக்கு {b} t",
  "q6":"உலகம் ஆண்டுக்குச் சுமார் {E} நூறுகோடி டன் CO₂ வெளியிடுகிறது, சுமார் {k} % காற்றில் தங்குகிறது. 7.8 நூறுகோடி டன் CO₂ அளவை 1 பிபிஎம் உயர்த்தினால், அந்த ஆண்டு அளவு எவ்வளவு உயரும்?",
  "a6":"சுமார் {p} பிபிஎம்",
  "s6b":"{v} ÷ 7.8 ≈ {p} பிபிஎம்",
  "q1":"பலகையில்: நாளுக்கு {a} {u}, அலகுக்கு {f} kg CO₂, ஆண்டில் {D} நாட்கள், {n} பேர் பகிர்வு. ஒருவரின் ஆண்டு CO₂, மொத்தத்தை உறிஞ்சத் தேவையான மரங்களைக் காண்க.",
  "a1":"F ≈ ஒருவருக்கு ஆண்டுக்கு {F} kg CO₂; ஏறக்குறைய {T} மரங்கள்",
  "q2":"ஒரு மாணவர் நாளுக்கு {a} km பள்ளிக்குப் பயணிக்கிறார். பள்ளிப் பேருந்து km க்கு 1 kg CO₂ தருகிறது, 40 மாணவர்களை ஏற்றுகிறது; கார் km க்கு 0.17 kg தருகிறது, இந்த மாணவரை மட்டும் ஏற்றுகிறது. இரு வழிகளிலும் மாணவரின் நாள் CO₂ காண்க.",
  "s2a":"பேருந்து: {a} × 1 ÷ 40 = {b} kg",
  "s2b":"கார்: {a} × 0.17 ÷ 1 = {c} kg",
  "a2":"பேருந்து {b} kg, கார் {c} kg நாளுக்கு",
  "q3":"ஒரு வீடு மாதத்துக்கு {k} யூனிட் மின்சாரம் பயன்படுத்துகிறது, மின்கட்டமைப்பு யூனிட்டுக்கு {f} kg CO₂ தருகிறது. மாதம், ஆண்டுக்கான CO₂ காண்க.",
  "a3":"மாதத்துக்கு {m} kg, ஆண்டுக்கு {y} kg",
  "q4":"ஒரு பள்ளியின் பேருந்துகள் ஆண்டுக்கு {E} kg CO₂ தருகின்றன. வளர்ந்த மரம் ஆண்டுக்கு ஏறக்குறைய 21 kg உறிஞ்சுகிறது. இந்த CO₂ ஐ எத்தனை மரங்கள் உறிஞ்சும்?",
  "s4a":"மரங்கள் = ஆண்டு CO₂ ÷ ஒரு மரம் உறிஞ்சும் CO₂",
  "a4":"{T} மரங்கள்",
  "sw.p1":"1 நபர்",
  "sw.pN":"{n} பேர்",
  "sw.d1":"1 நாள்",
  "sw.dN":"{D} நாட்கள்",
  "sw.ex.bus":"ஒரு பள்ளிப் பேருந்து நாளொன்றுக்கு {a} km ஓடுகிறது; ஆண்டில் ஓடும் நாட்கள்: {dys}; பகிர்பவர்கள்: {ppl}.",
  "sw.ex.home":"ஒரு வீடு நாளொன்றுக்கு {a} kWh மின்சாரம் (kWh: மின் கட்டணச் சீட்டில் உள்ள யூனிட்) பயன்படுத்துகிறது; நாட்கள்: {dys}; பகிர்பவர்கள்: {ppl}.",
  "sw.ex.food":"ஒரு குடும்பம் நாளொன்றுக்கு {a} kg உணவு வாங்குகிறது, அது தொலைவிலிருந்து சந்தைக்கு வந்தது; நாட்கள்: {dys}; பகிர்பவர்கள்: {ppl}.",
  "sw.ex.trees":"ஒரு குடும்பக் கார் நாளொன்றுக்கு {a} km ஓடுகிறது; நாட்கள்: {dys}; பகிர்பவர்கள்: {ppl}.",
  "sw.each":"ஒவ்வோர் அலகுக்கும் ({u}) வெளிவரும் கார்பன் டைஆக்சைடு (CO₂): {f} kg.",
  "sw.idea":"<b>கார்பன் தடம்</b> என்பது நம் செயல்கள் காற்றில் எவ்வளவு CO₂ (பூமியைச் சூடாக்கும் வாயு) விடுகின்றன என்பது. மொத்தம் = நாள் அளவு × ஓர் அலகுக்கு CO₂ × நாட்கள், பிறகு பகிருங்கள்.",
  "sw.tot":"{a} × {f} × {D} ≈ எல்லோருக்கும் சேர்த்து ஆண்டுக்கு <b>{E} kg</b> CO₂.",
  "sw.share":"பகிர்பவர்கள் {n}: {E} ÷ {n} ≈ ஒவ்வொருவருக்கும் <b>{F} kg</b>.",
  "sw.zero":"இது CO₂ இல்லவே இல்லை, எனவே அதை உறிஞ்ச மரங்கள் தேவையில்லை.",
  "sw.tree1":"ஒரு வளர்ந்த மரம் ஆண்டுக்குச் சுமார் 21 kg CO₂ உறிஞ்சுகிறது, எனவே {E} ÷ 21 என்றால் ஆண்டு முழுவதும் வளரும் சுமார் <b>{T} மரம்</b>.",
  "sw.treeN":"ஒரு வளர்ந்த மரம் ஆண்டுக்குச் சுமார் 21 kg CO₂ உறிஞ்சுகிறது, எனவே {E} ÷ 21 என்றால் ஆண்டு முழுவதும் வளரும் சுமார் <b>{T} மரங்கள்</b>.",
  "sw.try":"முயன்று பாருங்கள்: பகிர்பவர்கள் நகர்த்தியையோ ஓர் அலகுக்கு CO₂ நகர்த்தியையோ மாற்றி, பட்டைகளை ஒப்பிடுங்கள்: எது ஒவ்வொருவரின் CO₂ ஐ அதிகம் குறைக்கிறது?"
 },
 kn:{
  "name":"ಇಂಗಾಲದ ಹೆಜ್ಜೆಗುರುತು",
  "fsub":"F = ಒಬ್ಬರಿಗೆ ವರ್ಷಕ್ಕೆ CO₂ (kg), a = ದಿನದ ಪ್ರಮಾಣ, f = ಪ್ರತಿ ಘಟಕಕ್ಕೆ CO₂ (kg), D = ವರ್ಷದ ದಿನಗಳು, n = ಹಂಚಿಕೊಳ್ಳುವವರು",
  "idea":"ನಮ್ಮ ಚಟುವಟಿಕೆಗಳಿಂದ ಬಿಡುಗಡೆಯಾಗುವ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ (CO₂) ನಮ್ಮ ಇಂಗಾಲದ ಹೆಜ್ಜೆಗುರುತು: ಪ್ರಯಾಣ, ವಿದ್ಯುತ್, ಆಹಾರ. ಒಂದು ಚಟುವಟಿಕೆಗೆ, ಬಳಸಿದ ಪ್ರಮಾಣವನ್ನು ಹೊರಸೂಸುವಿಕೆ ಅಂಶ ಮತ್ತು ದಿನಗಳಿಂದ ಗುಣಿಸಿ, ಬಳಸುವವರ ನಡುವೆ ಹಂಚಿ.",
  "p.a":"ದಿನದ ಪ್ರಮಾಣ a","p.f":"ಹೊರಸೂಸುವಿಕೆ ಅಂಶ f (ಘಟಕಕ್ಕೆ kg CO₂)","p.D":"ವರ್ಷದ ದಿನಗಳು D","p.n":"ಹಂಚಿಕೊಳ್ಳುವವರು n",
  "ex.bus":"🚌 ಶಾಲಾ ಬಸ್ಸೋ ಕಾರುಗಳೋ","ex.home":"💡 ಮನೆಯ ವಿದ್ಯುತ್","ex.food":"🥭 ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಆಹಾರದ ಮೈಲಿಗಳು","ex.trees":"🌳 ಕುಟುಂಬದ ಕಾರಿಗಾಗಿ ಮರ ನೆಡುವುದು",
  "u.bus":"km","u.home":"ಯೂನಿಟ್","u.food":"ಕಿಲೋ ಆಹಾರ","u.trees":"km",
  "v.fu":"{u} ಗೆ {f} kg CO₂","v.E":"ಎಲ್ಲರ ವಾರ್ಷಿಕ CO₂","v.F":"ಒಬ್ಬರ ವಾರ್ಷಿಕ CO₂ F","v.day":"ಒಬ್ಬರ ದಿನದ CO₂","v.T":"ಇದನ್ನು ಹೀರಲು ಮರಗಳು",
  "bus.b1":"ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿ ಕಾರಿನಲ್ಲಿ","bus.b2":"4 ಜನ ಹಂಚಿಕೊಳ್ಳುವ ಕಾರು","bus.b3":"ನಡಿಗೆ ಅಥವಾ ಸೈಕಲ್",
  "home.b1":"ಎಲ್ಇಡಿ, ಸ್ವಿಚ್ ಆಫ್ (−25 %)","home.b2":"ಚಾವಣಿಯ ಸೌರ ಫಲಕ","home.b3":"ಕಲ್ಲಿದ್ದಲು ಹೆಚ್ಚಿನ ಗ್ರಿಡ್",
  "food.b1":"ವಿಮಾನದಲ್ಲಿ","food.b2":"ರೈಲಿನಲ್ಲಿ","food.b3":"ಹತ್ತಿರದ ತೋಟದಿಂದ",
  "trees.b1":"ವಿದ್ಯುತ್ ಕಾರು","trees.b2":"ಬಸ್ಸಿನಲ್ಲಿ","trees.b3":"ಸೈಕಲ್",
  "c.ex.bus":"ಶಾಲೆಯ ರಸ್ತೆ","c.ex.home":"ಮನೆ ಮತ್ತು ವಿದ್ಯುತ್ ಸ್ಥಾವರ","c.ex.food":"ತೋಟದಿಂದ ಮಾರುಕಟ್ಟೆ","c.ex.trees":"ಕುಟುಂಬದ ಕಾರು ಮತ್ತು ಹೊಸ ಮರಗಳು",
  "c.year":"ಒಟ್ಟು: ವರ್ಷಕ್ಕೆ {E} kg CO₂","c.title":"ಒಬ್ಬರಿಗೆ ವರ್ಷಕ್ಕೆ CO₂","c.now":"ಈಗ ಫಲಕದಲ್ಲಿ","c.trees":"≈ {T} ಮರಗಳು ಒಂದು ವರ್ಷದಲ್ಲಿ ಇದನ್ನು ಹೀರುತ್ತವೆ","c.treeicon":"1 ಚಿತ್ರ = 10 ಮರಗಳು",
  "t1":"ದಿನಕ್ಕೆ {a} {u} × ಘಟಕಕ್ಕೆ {f} kg CO₂ × {D} ದಿನಗಳು = ವರ್ಷಕ್ಕೆ {E} kg CO₂. {n} ಜನ ಹಂಚಿಕೊಂಡರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {F} kg.",
  "t2":"ಬೆಳೆದ ಒಂದು ಮರ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 21 kg CO₂ ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ {E} kg ಗೆ ವರ್ಷವಿಡೀ ಬೆಳೆಯುವ ಸುಮಾರು {T} ಮರಗಳು ಬೇಕು.",
  "t3.bus":"ತುಂಬಿದ ಶಾಲಾ ಬಸ್ಸು ಕಾರಿಗಿಂತ ಹೆಚ್ಚು ಇಂಧನ ಉರಿಸುತ್ತದೆ, ಆದರೆ 40 ವಿದ್ಯಾರ್ಥಿಗಳು ಹಂಚಿಕೊಂಡರೆ ಒಬ್ಬರ CO₂ ಬಹಳ ಕಡಿಮೆ. ನಡೆದು ಅಥವಾ ಸೈಕಲ್‌ನಲ್ಲಿ ಶಾಲೆಗೆ ಹೋದರೆ ಬಹುತೇಕ CO₂ ಇಲ್ಲ.",
  "t3.home":"ಭಾರತದ ಗ್ರಿಡ್ ಪ್ರತಿ ಯೂನಿಟ್‌ಗೆ ಸುಮಾರು 0.7 kg CO₂, ಅಮೆರಿಕದ್ದು ಸುಮಾರು 0.4 kg ನೀಡುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಹೆಚ್ಚಿನ ಭಾಗ ಕಲ್ಲಿದ್ದಲು ಅಥವಾ ಅನಿಲದಿಂದ ಬರುತ್ತದೆ. ಸೌರ ಮತ್ತು ಪವನ ವಿದ್ಯುತ್ ಬಹಳ ಕಡಿಮೆ ನೀಡುತ್ತವೆ. ಎಲ್ಇಡಿ ಬಲ್ಬ್‌ಗಳು ಮತ್ತು ಸ್ವಿಚ್ ಆರಿಸುವುದು ಯೂನಿಟ್ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.",
  "t3.food":"ಆಹಾರದ ಮೈಲಿಗಳು ಆಹಾರ ಎಷ್ಟು ದೂರ ಪ್ರಯಾಣಿಸಿತು ಎಂದು ಲೆಕ್ಕಿಸುತ್ತವೆ. ವಿಮಾನದಲ್ಲಿ ತರುವುದು ಅಷ್ಟೇ ದೂರ ಲಾರಿಯಲ್ಲಿ ತರುವುದಕ್ಕಿಂತ ಸುಮಾರು 30 ಪಟ್ಟು CO₂ ನೀಡುತ್ತದೆ; ಸ್ಥಳೀಯ, ಋತುಮಾನದ ಆಹಾರ ಅತಿ ಕಡಿಮೆ. ಆಹಾರವನ್ನು ಹೇಗೆ ಬೆಳೆದರು ಎಂಬುದು ಹಲವು ಬಾರಿ ಸಾಗಣೆಗಿಂತ ಮುಖ್ಯ.",
  "t3.trees":"ಒಂದು ಕುಟುಂಬದ ಕಾರನ್ನು ಸಮತೋಲನಗೊಳಿಸಲು ಹತ್ತಾರು ಬೆಳೆಯುವ ಮರಗಳು ಬೇಕು. ಮರ ನೆಡುವುದು ನೆರವಾಗುತ್ತದೆ, ಆದರೆ ಮೊದಲು ಹೊರಸೂಸುವಿಕೆ ಕಡಿಮೆ ಮಾಡುವುದು, ಅಂದರೆ ಹಂಚಿಕೊಳ್ಳುವುದು, ಕಡಿಮೆ ಬಳಕೆ ಅಥವಾ ಶುದ್ಧ ಮೂಲ, ಅತಿ ಮುಖ್ಯ.",
  "t4":"ಕೇಳಿ: ಒಬ್ಬರ ಹೆಜ್ಜೆಗುರುತನ್ನು ಯಾವುದು ಹೆಚ್ಚು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ: ಹಂಚಿಕೊಳ್ಳುವುದು (n), ಕಡಿಮೆ ಬಳಕೆ (a) ಅಥವಾ ಶುದ್ಧ ಮೂಲ (f)? ಪ್ರತಿ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ ಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ.",
  "t5":"ಒಟ್ಟು ಪರಿಣಾಮ = ಜನಸಂಖ್ಯೆ × ಪ್ರತಿ ವ್ಯಕ್ತಿಯ ಬಳಕೆ: 10 000 ಜನರಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರ ಹೆಜ್ಜೆಗುರುತು ವರ್ಷಕ್ಕೆ {F} kg CO₂ ಆದರೆ, ಊರು ಸುಮಾರು {T} t ಹೊರಸೂಸುತ್ತದೆ. ಬೆಳೆಯುವ ಜನಸಂಖ್ಯೆ ಅಥವಾ ಬೆಳೆಯುವ ವೈಯಕ್ತಿಕ ಬಳಕೆ ಎರಡೂ ಒಟ್ಟನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ.",
  "t6":"ನಾವು ಹೊರಸೂಸುವ CO₂ ನ ಸುಮಾರು ಅರ್ಧ ಗಾಳಿಯಲ್ಲೇ ಉಳಿಯುತ್ತದೆ; ಪ್ರತಿ 7.8 ನೂರುಕೋಟಿ ಟನ್ ಸೇರಿದಾಗ CO₂ ಮಟ್ಟ ಸುಮಾರು 1 ಪಿಪಿಎಂ ಏರುತ್ತದೆ. ಜಾಗತಿಕ ಹೊರಸೂಸುವಿಕೆ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 37 ನೂರುಕೋಟಿ ಟನ್, ಇದರಿಂದ CO₂ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 2.4 ಪಿಪಿಎಂ ಏರುತ್ತದೆ.",
  "q5":"{P} ಜನರ ಊರು ವರ್ಷಕ್ಕೆ ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ {f} t CO₂ ಹೊರಸೂಸುತ್ತದೆ. ಊರಿನ ಒಟ್ಟು ಎಷ್ಟು? ಜನಸಂಖ್ಯೆ {g} % ಬೆಳೆದು ವೈಯಕ್ತಿಕ ಬಳಕೆ ಹಾಗೆಯೇ ಇದ್ದರೆ ಹೊಸ ಒಟ್ಟು ಎಷ್ಟು?",
  "a5":"ವರ್ಷಕ್ಕೆ {a} t, ನಂತರ ವರ್ಷಕ್ಕೆ {b} t",
  "q6":"ಜಗತ್ತು ವರ್ಷಕ್ಕೆ ಸುಮಾರು {E} ನೂರುಕೋಟಿ ಟನ್ CO₂ ಹೊರಸೂಸುತ್ತದೆ, ಸುಮಾರು {k} % ಗಾಳಿಯಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. 7.8 ನೂರುಕೋಟಿ ಟನ್ CO₂ ಮಟ್ಟವನ್ನು 1 ಪಿಪಿಎಂ ಏರಿಸಿದರೆ, ಆ ವರ್ಷ ಮಟ್ಟ ಎಷ್ಟು ಏರುತ್ತದೆ?",
  "a6":"ಸುಮಾರು {p} ಪಿಪಿಎಂ",
  "s6b":"{v} ÷ 7.8 ≈ {p} ಪಿಪಿಎಂ",
  "q1":"ಫಲಕದ ಮೇಲೆ: ದಿನಕ್ಕೆ {a} {u}, ಘಟಕಕ್ಕೆ {f} kg CO₂, ವರ್ಷಕ್ಕೆ {D} ದಿನಗಳು, {n} ಜನ ಹಂಚಿಕೆ. ಒಬ್ಬರ ವಾರ್ಷಿಕ CO₂ ಮತ್ತು ಒಟ್ಟನ್ನು ಹೀರಲು ಬೇಕಾದ ಮರಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"F ≈ ಒಬ್ಬರಿಗೆ ವರ್ಷಕ್ಕೆ {F} kg CO₂; ಸುಮಾರು {T} ಮರಗಳು",
  "q2":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ದಿನಕ್ಕೆ {a} km ಶಾಲೆಗೆ ಪ್ರಯಾಣಿಸುತ್ತಾನೆ. ಶಾಲಾ ಬಸ್ಸು km ಗೆ 1 kg CO₂ ನೀಡುತ್ತದೆ, 40 ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಒಯ್ಯುತ್ತದೆ; ಕಾರು km ಗೆ 0.17 kg ನೀಡುತ್ತದೆ, ಈ ವಿದ್ಯಾರ್ಥಿಯನ್ನು ಮಾತ್ರ ಒಯ್ಯುತ್ತದೆ. ಎರಡೂ ರೀತಿಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ ದಿನದ CO₂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"ಬಸ್ಸು: {a} × 1 ÷ 40 = {b} kg",
  "s2b":"ಕಾರು: {a} × 0.17 ÷ 1 = {c} kg",
  "a2":"ಬಸ್ಸು {b} kg, ಕಾರು {c} kg ದಿನಕ್ಕೆ",
  "q3":"ಒಂದು ಮನೆ ತಿಂಗಳಿಗೆ {k} ಯೂನಿಟ್ ವಿದ್ಯುತ್ ಬಳಸುತ್ತದೆ, ಗ್ರಿಡ್ ಯೂನಿಟ್‌ಗೆ {f} kg CO₂ ನೀಡುತ್ತದೆ. ತಿಂಗಳ ಮತ್ತು ವರ್ಷದ CO₂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a3":"ತಿಂಗಳಿಗೆ {m} kg, ವರ್ಷಕ್ಕೆ {y} kg",
  "q4":"ಒಂದು ಶಾಲೆಯ ಬಸ್ಸುಗಳು ವರ್ಷಕ್ಕೆ {E} kg CO₂ ನೀಡುತ್ತವೆ. ಬೆಳೆದ ಮರ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 21 kg ಹೀರುತ್ತದೆ. ಈ CO₂ ಅನ್ನು ಎಷ್ಟು ಮರಗಳು ಹೀರುತ್ತವೆ?",
  "s4a":"ಮರಗಳು = ವಾರ್ಷಿಕ CO₂ ÷ ಒಂದು ಮರ ಹೀರುವ CO₂",
  "a4":"{T} ಮರಗಳು",
  "sw.p1":"1 ವ್ಯಕ್ತಿ",
  "sw.pN":"{n} ಜನ",
  "sw.d1":"1 ದಿನ",
  "sw.dN":"{D} ದಿನಗಳು",
  "sw.ex.bus":"ಒಂದು ಶಾಲಾ ಬಸ್ ದಿನಕ್ಕೆ {a} km ಓಡುತ್ತದೆ; ವರ್ಷದಲ್ಲಿ ಓಡುವ ದಿನಗಳು: {dys}; ಹಂಚಿಕೊಳ್ಳುವವರು: {ppl}.",
  "sw.ex.home":"ಒಂದು ಮನೆ ದಿನಕ್ಕೆ {a} kWh ವಿದ್ಯುತ್ (kWh: ವಿದ್ಯುತ್ ಬಿಲ್‌ನ ಯೂನಿಟ್) ಬಳಸುತ್ತದೆ; ದಿನಗಳು: {dys}; ಹಂಚಿಕೊಳ್ಳುವವರು: {ppl}.",
  "sw.ex.food":"ಒಂದು ಕುಟುಂಬ ದಿನಕ್ಕೆ {a} kg ಆಹಾರ ಕೊಳ್ಳುತ್ತದೆ, ಅದು ದೂರದಿಂದ ಮಾರುಕಟ್ಟೆಗೆ ಬಂದಿದೆ; ದಿನಗಳು: {dys}; ಹಂಚಿಕೊಳ್ಳುವವರು: {ppl}.",
  "sw.ex.trees":"ಒಂದು ಕುಟುಂಬದ ಕಾರು ದಿನಕ್ಕೆ {a} km ಓಡುತ್ತದೆ; ದಿನಗಳು: {dys}; ಹಂಚಿಕೊಳ್ಳುವವರು: {ppl}.",
  "sw.each":"ಪ್ರತಿ ಏಕಮಾನಕ್ಕೆ ({u}) ಬರುವ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ (CO₂): {f} kg.",
  "sw.idea":"<b>ಇಂಗಾಲದ ಹೆಜ್ಜೆಗುರುತು</b> ಎಂದರೆ ನಮ್ಮ ಚಟುವಟಿಕೆಗಳು ಗಾಳಿಗೆ ಎಷ್ಟು CO₂ (ಭೂಮಿಯನ್ನು ಬಿಸಿ ಮಾಡುವ ಅನಿಲ) ಬಿಡುತ್ತವೆ ಎಂಬುದು. ಒಟ್ಟು = ದಿನದ ಪ್ರಮಾಣ × ಪ್ರತಿ ಏಕಮಾನಕ್ಕೆ CO₂ × ದಿನಗಳು, ನಂತರ ಹಂಚಿ.",
  "sw.tot":"{a} × {f} × {D} ≈ ಎಲ್ಲರಿಗೂ ಸೇರಿ ವರ್ಷಕ್ಕೆ <b>{E} kg</b> CO₂.",
  "sw.share":"ಹಂಚಿಕೊಳ್ಳುವವರು {n}: {E} ÷ {n} ≈ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ <b>{F} kg</b>.",
  "sw.zero":"ಇದು CO₂ ಇಲ್ಲವೇ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅದನ್ನು ಹೀರಲು ಮರಗಳು ಬೇಕಿಲ್ಲ.",
  "sw.tree1":"ಒಂದು ಬೆಳೆದ ಮರ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 21 kg CO₂ ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ {E} ÷ 21 ಎಂದರೆ ವರ್ಷವಿಡೀ ಬೆಳೆಯುವ ಸುಮಾರು <b>{T} ಮರ</b>.",
  "sw.treeN":"ಒಂದು ಬೆಳೆದ ಮರ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 21 kg CO₂ ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ {E} ÷ 21 ಎಂದರೆ ವರ್ಷವಿಡೀ ಬೆಳೆಯುವ ಸುಮಾರು <b>{T} ಮರಗಳು</b>.",
  "sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹಂಚಿಕೊಳ್ಳುವವರ ಸ್ಲೈಡರ್ ಅಥವಾ ಪ್ರತಿ ಏಕಮಾನಕ್ಕೆ CO₂ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ: ಯಾವುದು ಪ್ರತಿಯೊಬ್ಬರ CO₂ ಅನ್ನು ಹೆಚ್ಚು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ?"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, fp = route-boost words (beat the power topic's kWh / "a day" words and
// the carbon-cycle topic's emission / trees words); kgw + cow = "kg CO₂" after a number (factor f); dayw = days; pplw / nb = people after / before
// a number; amw = amount units after a number (km, kWh, units)
kw:{
  en:{law:["carbon footprint","footprint","emission factor","food miles","co2 per person","offset"],
    ex:{bus:["school bus","bus or car","by bus","carpool","car pool"],home:["electricity use","electricity at home","rooftop solar","solar panel"],food:["food miles","imported food","local food","flown food","air freight"],trees:["plant trees","trees to plant","planting trees","tree planting","family car"]},
    param:{a:["amount"],f:["factor"],D:["days"],n:["people"]},
    fp:["carbon footprint","footprint","emission factor","food miles","kg co2 per","kg co₂ per","kg of co2","kg of co₂"],
    kgw:["kg","kilo"],cow:["co2","co₂","carbon dioxide"],dayw:["day","school day"],pplw:["student","people","person","passenger","member","rider"],nb:["family of","shared by","shared between"],
    amw:["km","kilomet","kwh","unit","kg of","kilos of"]},
  es:{law:["huella de carbono","huella","factor de emisión","kilómetros de la comida"],
    ex:{bus:["autobús escolar","en autobús","coche compartido"],home:["electricidad en casa","consumo eléctrico","paneles solares"],food:["kilómetros de la comida","comida importada","comida local","en avión"],trees:["plantar árboles","coche familiar"]},
    param:{a:["cantidad"],f:["factor"],D:["días"],n:["personas"]},
    fp:["huella de carbono","factor de emisión","kg de co2","kg de co₂","kilómetros de la comida"],
    kgw:["kg","kilo"],cow:["co2","co₂","dióxido de carbono"],dayw:["día","dias"],pplw:["alumno","estudiante","persona","pasajero","miembro"],nb:["familia de","entre"],
    amw:["km","kilómetro","kwh","unidad","kg de comida","kilos de"]},
  hi:{law:["कार्बन पदचिह्न","कार्बन फुटप्रिंट","उत्सर्जन गुणांक","भोजन की दूरी"],
    ex:{bus:["स्कूल बस","बस से","साझा कार"],home:["घर की बिजली","बिजली की खपत","सौर पैनल"],food:["भोजन की दूरी","आयातित भोजन","स्थानीय भोजन"],trees:["पेड़ लगा","वृक्षारोपण","पारिवारिक कार"]},
    param:{a:["मात्रा"],f:["गुणांक"],D:["दिन"],n:["लोग"]},
    fp:["कार्बन पदचिह्न","कार्बन फुटप्रिंट","उत्सर्जन गुणांक","भोजन की दूरी"],
    kgw:["kg","किलो"],cow:["co2","co₂","कार्बन डाइऑक्साइड"],dayw:["दिन","स्कूल के दिन"],pplw:["लोग","व्यक्ति","छात्र","सदस्य"],nb:["परिवार के"],
    amw:["km","किमी","किलोमीटर","यूनिट","किलो भोजन"]},
  te:{law:["కార్బన్ పాదముద్ర","ఉద్గార కారకం","ఆహార మైళ్లు"],
    ex:{bus:["బడి బస్సు","బస్సులో","పంచుకునే కారు"],home:["ఇంటి విద్యుత్","విద్యుత్ వినియోగం","సౌర ఫలక"],food:["ఆహార మైళ్లు","దిగుమతి ఆహారం","స్థానిక ఆహారం"],trees:["చెట్లు నాట","మొక్కలు నాట","కుటుంబ కారు"]},
    param:{a:["పరిమాణం"],f:["కారకం"],D:["రోజులు"],n:["మంది"]},
    fp:["కార్బన్ పాదముద్ర","ఉద్గార కారకం","ఆహార మైళ్లు"],
    kgw:["kg","కిలో"],cow:["co2","co₂","కార్బన్ డయాక్సైడ్"],dayw:["రోజు"],pplw:["మంది","విద్యార్థులు","సభ్యులు","వ్యక్తులు"],nb:["కుటుంబంలో"],
    amw:["km","కి.మీ","కిలోమీటర్","యూనిట్","కిలోల ఆహార"]},
  ta:{law:["கார்பன் தடம்","கார்பன் அடிச்சுவடு","உமிழ்வுக் காரணி","உணவு மைல்"],
    ex:{bus:["பள்ளிப் பேருந்து","பேருந்தில்","பகிரும் கார்"],home:["வீட்டு மின்சாரம்","மின் பயன்பாடு","சூரியத் தகடு"],food:["உணவு மைல்","இறக்குமதி உணவு","உள்ளூர் உணவு"],trees:["மரம் நடு","மரங்கள் நடு","குடும்பக் கார்"]},
    param:{a:["அளவு"],f:["காரணி"],D:["நாட்கள்"],n:["பேர்"]},
    fp:["கார்பன் தடம்","கார்பன் அடிச்சுவடு","உமிழ்வுக் காரணி","உணவு மைல்"],
    kgw:["kg","கிலோ"],cow:["co2","co₂","கார்பன் டைஆக்சைடு"],dayw:["நாள்","நாட்கள்"],pplw:["பேர்","மாணவர்","உறுப்பினர்","நபர்"],nb:["குடும்பத்தில்"],
    amw:["km","கி.மீ","கிலோமீட்டர்","யூனிட்","கிலோ உணவு"]},
  kn:{law:["ಇಂಗಾಲದ ಹೆಜ್ಜೆಗುರುತು","ಕಾರ್ಬನ್ ಹೆಜ್ಜೆಗುರುತು","ಹೊರಸೂಸುವಿಕೆ ಅಂಶ","ಆಹಾರದ ಮೈಲಿ"],
    ex:{bus:["ಶಾಲಾ ಬಸ್","ಬಸ್ಸಿನಲ್ಲಿ","ಹಂಚಿಕೊಳ್ಳುವ ಕಾರು"],home:["ಮನೆಯ ವಿದ್ಯುತ್","ವಿದ್ಯುತ್ ಬಳಕೆ","ಸೌರ ಫಲಕ"],food:["ಆಹಾರದ ಮೈಲಿ","ಆಮದು ಆಹಾರ","ಸ್ಥಳೀಯ ಆಹಾರ"],trees:["ಮರ ನೆಡು","ಗಿಡ ನೆಡು","ಕುಟುಂಬದ ಕಾರು"]},
    param:{a:["ಪ್ರಮಾಣ"],f:["ಅಂಶ"],D:["ದಿನಗಳು"],n:["ಜನ"]},
    fp:["ಇಂಗಾಲದ ಹೆಜ್ಜೆಗುರುತು","ಕಾರ್ಬನ್ ಹೆಜ್ಜೆಗುರುತು","ಹೊರಸೂಸುವಿಕೆ ಅಂಶ","ಆಹಾರದ ಮೈಲಿ"],
    kgw:["kg","ಕೆ.ಜಿ","ಕಿಲೋ"],cow:["co2","co₂","ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್"],dayw:["ದಿನ","ಶಾಲಾ ದಿನ"],pplw:["ಜನ","ವಿದ್ಯಾರ್ಥಿ","ಸದಸ್ಯ","ವ್ಯಕ್ತಿ"],nb:["ಕುಟುಂಬದಲ್ಲಿ"],
    amw:["km","ಕಿ.ಮೀ","ಕಿಲೋಮೀಟರ್","ಯೂನಿಟ್","ಕಿಲೋ ಆಹಾರ"]}
}
});
})(window.TB);
