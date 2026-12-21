// Prototype, Test and Improve: iterate with data, simulate before building — STEM Arcade Teacher Board topic. One file = one topic.
// How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='prototype', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const FL=[]; for(let i=0;i<50;i++){ const f=Math.abs(Math.sin((i+1)*12.9898)*43758.5453)%1; FL.push(0.5+2.5*f*f); }   // 50 simulated yearly flood heights (m)
// model of each test rig: performance at design setting x (0-10); lower = true when smaller is better
const M={
  egg:{f:x=>1.176/((0.3+0.8*x)/100),lower:true,top:100,u:'N',sx:x=>fmt(x,1)+' cm'},
  oven:{f:x=>25+120*(1-Math.exp(-x/3)),lower:false,top:160,u:'°C',sx:x=>fmt(0.1*x,2)+' m²'},
  turbine:{f:x=>60*Math.sin(Math.PI*x/10),lower:false,top:70,u:'W',sx:x=>fmt(5*x,0)+'°'},
  cup:{f:x=>3+30*Math.exp(-x/3),lower:true,top:40,u:'°C',sx:x=>fmt(x,1)+' mm'},
  flood:{f:x=>FL.filter(h=>h<=0.3*x).length*2,lower:false,top:100,u:'%',sx:x=>fmt(0.3*x,2)+' m'}};
const ok=(m,v,L)=>m.lower?v<=L:v>=L;
const best=(m,L)=>{ for(let x=0;x<=10.0001;x+=0.05) if(ok(m,m.f(x),L)) return x; return null; };
TB.topic({
id:ID, subj:'phy', ord:30.4, short:'x → y ? L ↺',
hint:[],
route:[{kw:'pt',s:10}],
formula:'y = f(x)  ·  x → test → y ? L → x′ ↺',
params:{ x:{l:'p.x',u:'',min:0,max:10,step:0.5}, L:{l:'p.L',u:'',min:1,max:150,step:1} },
examples:[
  {id:'egg',set:{x:4,L:30}},
  {id:'oven',set:{x:3,L:100}},
  {id:'turbine',set:{x:3,L:50}},
  {id:'cup',set:{x:2,L:10}},
  {id:'flood',set:{x:6,L:80}}
],
calc(p){ const x=clamp(+p.x||0,0,10), L=clamp(+p.L||1,1,150), R={};
  Object.entries(M).forEach(([k,m])=>{ const y=m.f(x), b=best(m,L); R[k]={y,pass:ok(m,y,L),b}; }); return {x,L,R}; },
vals(p,r,ex){ const id=ex.id, m=M[id], q=r.R[id];
  return [[tx(id+'.x'),m.sx(r.x)],[tx(id+'.y'),fmt(q.y,1)+' '+m.u],[tx(id+'.L'),fmt(r.L)+' '+m.u],[tx('v.pass'),tx(q.pass?'pass':'fail')],[tx('v.best'),q.b==null?tx('none'):m.sx(q.b)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, m=M[id], q=r.R[id], x=m.sx(r.x), y=fmt(q.y,1)+' '+m.u, L=fmt(r.L)+' '+m.u, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex.'+id,{x,L}));
  out.push(S('proto')+(id==='flood'?' '+S('sim'):''));
  out.push(S('res.'+(m.lower?'max':'min')+'.'+(q.pass?'pass':'fail'),{y,L}));
  out.push(q.b==null?S('none'):S(id==='turbine'?'bestTurb':'best',{b:m.sx(q.b)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=ex.id, m=M[id], q=r.R[id], o={x:m.sx(r.x),y:fmt(q.y,1)+' '+m.u,L:fmt(r.L)+' '+m.u,r:tx(q.pass?'pass':'fail'),b:q.b==null?tx('none'):m.sx(q.b)};
  return [tx('t1.'+id,o),tx('t1b',o),tx('t2.'+id),tx('t3.'+id),tx('t4'),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, m=M[id], q=r.R[id], done=t>=999, ink=THEME.ink, T=done?0:t;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  // graph: the model (simulation) y = f(x), the target L and the trials
  const gx=70, gy=80, gw=480, gh=300, X=x=>gx+gw*x/10, Y=v=>gy+gh-gh*clamp(v,0,m.top)/m.top;
  c.fillStyle=THEME.panel; rr(c,gx-50,gy-20,gw+80,gh+90,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  for(let k=0;k<=10;k+=2){ txt(c,m.sx(k),X(k),gy+gh+16,THEME.muted,11,'center',70); }
  for(let k=0;k<=4;k++){ txt(c,fmt(m.top*k/4,0),gx-8,Y(m.top*k/4),THEME.muted,11,'right'); }
  txt(c,tx(id+'.x'),gx+gw/2,gy+gh+40,ink,13,'center',460); txt(c,tx(id+'.y')+' ('+m.u+')',gx-40,gy-6,ink,13,'left',300);
  // pass zone
  const yL=Y(r.L); c.fillStyle='rgba(61,220,151,0.12)'; if(m.lower) c.fillRect(gx,yL,gw,gy+gh-yL); else c.fillRect(gx,gy,gw,yL-gy);
  c.strokeStyle=THEME.good; c.setLineDash([8,6]); c.beginPath(); c.moveTo(gx,yL); c.lineTo(gx+gw,yL); c.stroke(); c.setLineDash([]);
  label(c,tx('c.target')+' '+fmt(r.L)+' '+m.u,gx+gw-60,yL-14,THEME.good,12);
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let k=0;k<=100;k++){ const xx=k/10, y=Y(m.f(xx)); k?c.lineTo(X(xx),y):c.moveTo(X(xx),y); } c.stroke();
  txt(c,tx('c.model'),X(9),Y(m.f(9))-14,THEME.vel,12,'center',120);
  // trials: test, look at the data, change x, test again
  const trials=[1,9,5,r.x];
  const k=done?4:Math.floor(T*0.9)%6;
  trials.slice(0,Math.min(k,4)).forEach((tx0,i)=>{ const v=m.f(tx0), pass=ok(m,v,r.L); c.fillStyle=pass?THEME.good:THEME.force; c.beginPath(); c.arc(X(tx0),Y(v),i===3?10:7,0,7); c.fill(); txt(c,String(i+1),X(tx0),Y(v)-18,ink,12); });
  if(q.b!=null){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(q.b),gy); c.lineTo(X(q.b),gy+gh); c.stroke(); txt(c,'★',X(q.b),gy-4,THEME.gold,16); }
  // right: the test rig and the log
  c.fillStyle=THEME.panel; rr(c,600,60,345,460,14); c.fill();
  const cx=772, cy=170;
  if(id==='egg'){ const f=done?1:(T%2)/2, y=80+f*130; c.fillStyle='#8d6e63'; c.fillRect(cx-60,232,120,8); c.fillStyle='#ffcc80'; rr(c,cx-24,y-20+20,48,Math.max(8,r.x*4)+20,6); c.fill(); c.fillStyle='#fff8e1'; c.beginPath(); c.ellipse(cx,y+10,13,17,0,0,7); c.fill(); if(f>0.95) txt(c,q.pass?'🥚 ✔':'💥',cx,y-24,q.pass?THEME.good:THEME.force,18); }
  else if(id==='oven'){ c.fillStyle='#424242'; c.fillRect(cx-40,cy+10,80,50); const a=0.3+0.07*r.x; c.fillStyle='#cfd8dc'; c.beginPath(); c.moveTo(cx-40,cy+10); c.lineTo(cx-40-30*a*3,cy-50*a*2); c.lineTo(cx-40,cy-10); c.fill(); c.beginPath(); c.moveTo(cx+40,cy+10); c.lineTo(cx+40+30*a*3,cy-50*a*2); c.lineTo(cx+40,cy-10); c.fill(); txt(c,'☀️',cx+110,cy-80,ink,30); if(!done){ for(let i=0;i<3;i++){ const f=(T+i/3)%1; c.strokeStyle='rgba(255,213,79,0.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(cx+100-f*100,cy-70+f*80); c.lineTo(cx+90-f*100,cy-60+f*80); c.stroke(); } } txt(c,fmt(q.y,0)+' °C',cx,cy+36,'#ffab91',15); }
  else if(id==='turbine'){ c.fillStyle=THEME.muted; c.fillRect(cx-4,cy,8,90); const ang=done?0:T*3*Math.max(0.2,q.y/60); for(let i=0;i<3;i++){ const a=ang+i*2.094; c.save(); c.translate(cx,cy); c.rotate(a); c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(0,-38,8+r.x*0.6,38,0,0,7); c.fill(); c.restore(); } c.fillStyle=ink; c.beginPath(); c.arc(cx,cy,6,0,7); c.fill(); txt(c,'🌬️',cx-110,cy,ink,26); }
  else if(id==='cup'){ c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(cx-40-r.x*2,cy-40); c.lineTo(cx+40+r.x*2,cy-40); c.lineTo(cx+30+r.x*2,cy+50); c.lineTo(cx-30-r.x*2,cy+50); c.fill(); c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(cx-40,cy-36); c.lineTo(cx+40,cy-36); c.lineTo(cx+30,cy+46); c.lineTo(cx-30,cy+46); c.fill(); if(!done){ c.strokeStyle='rgba(220,220,220,0.6)'; c.lineWidth=2; for(let i=0;i<3;i++){ const f=(T*0.6+i/3)%1; c.beginPath(); c.moveTo(cx-20+i*20,cy-44-f*30); c.quadraticCurveTo(cx-10+i*20,cy-54-f*30,cx-20+i*20,cy-64-f*30); c.stroke(); } } }
  else { const b=0.3*r.x, base=cy+60, sc=30; c.fillStyle='#4fc3f7'; const hw=FL[Math.floor(done?0:T*2)%50]; c.globalAlpha=0.6; c.fillRect(cx-120,base-hw*sc,100,hw*sc); c.globalAlpha=1; c.fillStyle='#8d6e63'; c.fillRect(cx-20,base-b*sc,14,b*sc); c.fillStyle='#ffcc80'; c.fillRect(cx+10,base-30,60,30); txt(c,'🏠',cx+40,base-46,ink,20); c.fillStyle=THEME.muted; c.fillRect(cx-130,base,260,3); txt(c,hw<=b?'✔':'💧',cx-70,base-hw*sc-14,hw<=b?THEME.good:THEME.vel,16); }
  txt(c,tx('c.log'),620,270,THEME.muted,13,'left',300);
  trials.forEach((tx0,i)=>{ const v=m.f(tx0), pass=ok(m,v,r.L), y=300+i*30, sh=done||i<k; if(!sh) return; txt(c,(i+1)+'. x = '+m.sx(tx0)+' → '+fmt(v,1)+' '+m.u+'  '+(pass?'✔':'✘'),620,y,pass?THEME.good:THEME.force,14,'left',310); });
  txt(c,tx('c.best')+': '+(q.b==null?tx('none'):m.sx(q.b)),620,430,THEME.gold,14,'left',310);
  txt(c,tx('c.material'),620,462,THEME.muted,12,'left',300); c.fillStyle=THEME.grid; c.fillRect(620,478,300,16); c.fillStyle=THEME.fric; c.fillRect(620,478,30*r.x,16);
},
problems(p,r,ex){
  const id=ex.id, m=M[id], q=r.R[id];
  const cur={from:true,q:tx('q1.'+id,{x:m.sx(r.x),L:fmt(r.L)}),steps:[tx('s1',{x:m.sx(r.x),y:fmt(q.y,1)+' '+m.u}),(m.lower?'≤ ':'≥ ')+fmt(r.L)+' '+m.u+' ? '+(q.pass?'✔':'✘'),tx('s1b',{b:q.b==null?tx('none'):m.sx(q.b)})],ans:tx('a1',{r:tx(q.pass?'pass':'fail'),b:q.b==null?tx('none'):m.sx(q.b)})};
  const h2=pick([1,2,3]), s2=pick([1,2,4,5]), v2=Math.sqrt(2*9.8*h2), F2=0.06*v2*v2/(2*s2/100);
  const q2={q:tx('q2',{h:h2,s:s2}),steps:[`v² = 2gh = 2 × 9.8 × ${h2} = ${fmt(v2*v2,1)}`,`F = m v² ÷ (2s) = 0.06 × ${fmt(v2*v2,1)} ÷ (2 × ${fmt(s2/100,2)}) ≈ ${fmt(F2,0)} N`],ans:fmt(F2,0)+' N'};
  const a3=pick([2,4]), b3=a3+2, ya=pick([60,70]), yb=ya+pick([20,30]), L3=ya+(yb-ya)/2;
  const q3={q:tx('q3',{a:a3,b:b3,ya,yb,L:L3}),steps:[tx('s3'),`${a3} + (${L3} − ${ya}) ÷ (${yb} − ${ya}) × ${b3-a3} = ${a3+1}`],ans:tx('a3',{x:a3+1})};
  const A4=pick([0.5,1,2]), P4=pick([100,150,200]);
  const q4={q:tx('q4',{A:fmt(A4),P:P4}),steps:[`1000 W/m² × ${fmt(A4)} m² = ${fmt(1000*A4)} W`,`${P4} ÷ ${fmt(1000*A4)} × 100 = ${fmt(P4/(10*A4),1)} %`],ans:fmt(P4/(10*A4),1)+' %'};
  const n5=pick([4,6,9,12]);
  const q5={q:tx('q5',{n:n5}),steps:[`50 − ${n5} = ${50-n5}`,`${50-n5} ÷ 50 × 100 = ${(50-n5)*2} %`],ans:tx('a5',{p:(50-n5)*2})};
  const c6=pick([20,30,40]), B6=pick([150,200,250]), xm=Math.min(10,Math.floor(B6/c6*2)/2);
  const q6={q:tx('q6',{c:c6,B:B6}),steps:[`${B6} ÷ ${c6} = ${fmt(B6/c6,2)}`,tx('s6',{x:fmt(xm,1),y:fmt(M.egg.f(xm),0)})],ans:tx('a6',{x:fmt(xm,1),y:fmt(M.egg.f(xm),0)})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind||n.kind==='length'||n.kind==='angle'||n.kind==='force'); if(!bare.length) return;
  const a=bare[0]; setP('x',x.ex&&x.ex.id==='turbine'&&a.kind==='angle'?a.v/5:a.v); if(bare[1]) setP('L',bare[1].v); bare.slice(0,2).forEach(n=>{ n.kind='used'; }); },
tests:[
  ["en","prototype egg drop: padding 4, test, safe force limit 30, iterate","egg",{"x":4,"L":30}],
  ["en","prototype solar oven: reflector setting 3, target temperature 100, test and improve","oven",{"x":3,"L":100}],
  ["en","prototype wind turbine blades: setting 3, target power 50, iterate","turbine",{"x":3,"L":50}],
  ["en","prototype insulated cup: insulation 2, allowed temperature drop 10, test and improve","cup",{"x":2,"L":10}],
  ["en","computer simulation of a flood barrier: setting 6, protect 80 percent of floods","flood",{"x":6,"L":80}],
  ["es","prototipo de caída del huevo: relleno 4, fuerza segura 30, probar y mejorar","egg",{"x":4,"L":30}],
  ["es","simulación por computadora de una barrera contra inundaciones: ajuste 6, proteger 80","flood",{"x":6,"L":80}],
  ["hi","प्रोटोटाइप सौर कुकर: परावर्तक 3, लक्ष्य तापमान 100, परखो और सुधारो","oven",{"x":3,"L":100}],
  ["hi","प्रोटोटाइप अंडा गिराना: गद्दी 4, सुरक्षित बल 30","egg",{"x":4,"L":30}],
  ["te","ప్రోటోటైప్ పవన టర్బైన్: అమరిక 3, లక్ష్య శక్తి 50","turbine",{"x":3,"L":50}],
  ["te","ప్రోటోటైప్ గుడ్డు పడవేత: మెత్త 4, సురక్షిత బలం 30","egg",{"x":4,"L":30}],
  ["ta","முன்மாதிரி வெப்பக் காப்புக் குவளை: காப்பு 2, அனுமதி வெப்பக் குறைவு 10","cup",{"x":2,"L":10}],
  ["ta","முன்மாதிரி வெள்ளத் தடுப்பு: அமைப்பு 6, இலக்கு 80","flood",{"x":6,"L":80}],
  ["kn","ಪ್ರೋಟೋಟೈಪ್ ಸೌರ ಒಲೆ: ಪ್ರತಿಫಲಕ 3, ಗುರಿ ತಾಪ 100","oven",{"x":3,"L":100}],
  ["kn","ಪ್ರೋಟೋಟೈಪ್ ಮೊಟ್ಟೆ ಬೀಳಿಸುವಿಕೆ: ಮೆತ್ತೆ 4, ಸುರಕ್ಷಿತ ಬಲ 30","egg",{"x":4,"L":30}]
],
i18n:{
 en:{
  "sw.ex.egg":"A team drops an egg in a box with {x} of padding. The egg breaks if it feels more than {L} (newtons: how hard it is hit).","sw.ex.oven":"A team builds a solar oven with a {x} reflector (square metres of shiny surface). They want it to reach {L}.","sw.ex.turbine":"A team tests a small wind turbine with its blades set at {x}. They want {L} (watts: how much power it makes).","sw.ex.cup":"A team wraps a cup of hot drink in {x} of insulation. The drink may cool by at most {L} in 20 minutes.","sw.ex.flood":"A computer model tests a flood wall {x} high against 50 pretend years of floods. The goal is to stop {L} of them.","sw.proto":"A <b>prototype</b> is an early version made to be tested. You test it, write down the result, change <b>one thing</b>, and test again until it meets the goal.","sw.sim":"A computer <b>simulation</b> lets you test before building.","sw.res.max.pass":"Result: <b>{y}</b>. The goal is at most {L}, so this design <b>passes</b>.","sw.res.max.fail":"Result: <b>{y}</b>. The goal is at most {L}, so this design <b>fails</b>.","sw.res.min.pass":"Result: <b>{y}</b>. The goal is at least {L}, so this design <b>passes</b>.","sw.res.min.fail":"Result: <b>{y}</b>. The goal is at least {L}, so this design <b>fails</b>.","sw.none":"No setting on the board meets this goal, so the team needs a new idea or a different goal.","sw.bestTurb":"The smallest angle that passes is {b}. Power rises and then falls, so a very steep angle fails again.","sw.best":"The smallest setting that passes is {b}. More than that only uses extra material.","sw.try":"Try it: move the design setting slider one step at a time and watch the dot on the graph cross the dashed green target line.",
  "name":"Prototype, Test & Improve: Iterating with Data and Simulation",
  "fsub":"x = the design setting you change, y = f(x) = the measured (or simulated) result, L = the target the design must reach; test, compare y with L, change x, test again",
  "idea":"A prototype is an early version made to be tested. Engineers test it, record the data, change one thing, and test again until the design meets the criteria within the constraints. A computer simulation (a model y = f(x)) lets them try many settings cheaply before building, but the model must be checked against real tests.",
  "p.x":"design setting x","p.L":"target L",
  "ex.egg":"🥚 Egg drop: how much padding?","ex.oven":"☀️ Solar oven: how big a reflector?","ex.turbine":"🌬️ Wind turbine: best blade angle","ex.cup":"🧊 Insulated cup: how thick?","ex.flood":"💻 Simulating a flood barrier before building",
  "egg.x":"padding thickness","egg.y":"peak force on the egg","egg.L":"safe force limit",
  "oven.x":"reflector area","oven.y":"oven temperature","oven.L":"target temperature",
  "turbine.x":"blade angle","turbine.y":"power output","turbine.L":"target power",
  "cup.x":"insulation thickness","cup.y":"temperature drop in 20 min","cup.L":"largest drop allowed",
  "flood.x":"barrier height","flood.y":"simulated floods stopped","flood.L":"target protected",
  "v.pass":"meets the target?","v.best":"smallest setting that passes","pass":"pass","fail":"fail","none":"none in range",
  "t1.egg":"With {x} of padding the egg feels about {y} at landing; the limit is {L}: {r}.",
  "t1.oven":"A reflector of {x} heats the oven to about {y}; the target is {L}: {r}.",
  "t1.turbine":"At a blade angle of {x} the turbine gives about {y}; the target is {L}: {r}.",
  "t1.cup":"With {x} of insulation the drink cools by about {y} in 20 minutes; at most {L} is allowed: {r}.",
  "t1.flood":"A barrier {x} high stops about {y} of the simulated floods; the target is {L}: {r}.",
  "t1b":"The smallest setting that meets the target is {b}: more than that only costs extra material.",
  "t2.egg":"Padding makes the egg stop over a longer distance, so the force is smaller (F = m v² ÷ 2s). Too much padding wastes material and weight.",
  "t2.oven":"The oven converts sunlight into heat. Doubling the reflector does not double the temperature: heat also escapes, so the gains get smaller.",
  "t2.turbine":"Power rises and then falls with the angle: too flat and the wind pushes weakly, too steep and the blades block the wind. The best is in the middle — find it by testing.",
  "t2.cup":"Each extra millimetre of insulation saves less heat than the one before; the team must balance warmth against cup size and cost.",
  "t2.flood":"The simulation replays 50 years of possible flood heights against each barrier height. It is far cheaper than building and waiting for floods — but the model is only as good as its data.",
  "t3.egg":"Ask: the class tested 1 cm (broke), 9 cm (safe), 5 cm (safe). What should the next test be? Why change only the padding and keep the drop height the same?",
  "t3.oven":"Ask: besides reflector size, what else could we change in the next prototype? (Black inside, a glass lid, angle to the Sun.) Change one at a time.",
  "t3.turbine":"Ask: trials at 5° and 45° were both weak. Where would you test next, and why?",
  "t3.cup":"Ask: how do we make each test fair? (Same starting temperature, same amount of drink, same room.)",
  "t3.flood":"Ask: why should engineers check the simulation against real records of past floods before trusting it?",
  "t4":"Iterate: build a prototype → test and record data → compare with the criteria → change one variable → test again. Each loop brings the design closer to the target.",
  "t5":"Combine the best features of tested designs into a new one, and keep a test log: what was changed, what was measured, what was learned.",
  "q1.egg":"On the board: padding {x}, safe force limit {L} N. Does the egg survive, and what is the least padding that works?",
  "q1.oven":"On the board: reflector {x}, target {L} °C. Does the oven reach the target, and what is the smallest reflector that does?",
  "q1.turbine":"On the board: blade angle {x}, target {L} W. Does the turbine reach the target, and what is the smallest angle that does?",
  "q1.cup":"On the board: insulation {x}, largest allowed drop {L} °C. Does the cup pass, and what is the thinnest insulation that does?",
  "q1.flood":"On the board: barrier height {x}, target {L} % of floods stopped. Does it pass, and what is the lowest barrier that does?",
  "s1":"read the graph (the model): at x = {x}, y ≈ {y}",
  "s1b":"move along the curve to the first setting that passes: {b}",
  "a1":"{r}; smallest passing setting: {b}",
  "q2":"An egg (60 g) is dropped from {h} m and stops over {s} cm of padding. About what peak force does it feel?",
  "q3":"Tests: setting {a} gave {ya}, setting {b} gave {yb}. The target is {L}. Which setting should the next test try?",
  "s3":"assume the result changes steadily between the two tests (straight line):",
  "a3":"try about {x}, then test to check",
  "q4":"Sunlight brings about 1000 W per m². A solar oven with {A} m² of reflector delivers {P} W of heat to the food. What is its efficiency?",
  "q5":"A computer simulation runs 50 years of floods. The barrier is topped in {n} of them. What percentage of floods does it stop?",
  "a5":"{p} %",
  "q6":"Padding costs {c} a centimetre and the budget is {B}. What is the most padding you can afford, and what force would the egg feel (use the board's model)?",
  "s6":"at {x} cm the model gives about {y} N",
  "a6":"{x} cm; about {y} N",
  "c.target":"target","c.model":"model","c.log":"test log","c.best":"smallest setting that passes","c.material":"material used"
 },
 es:{
  "sw.ex.egg":"Un equipo deja caer un huevo en una caja con {x} de relleno. El huevo se rompe si recibe más de {L} (newtons: lo fuerte que lo golpean).","sw.ex.oven":"Un equipo construye un horno solar con un reflector de {x} (metros cuadrados de superficie brillante). Quieren que llegue a {L}.","sw.ex.turbine":"Un equipo prueba una pequeña turbina eólica con las aspas a {x}. Quieren {L} (vatios: cuánta potencia produce).","sw.ex.cup":"Un equipo envuelve un vaso de bebida caliente con {x} de aislante. La bebida puede enfriarse como mucho {L} en 20 minutos.","sw.ex.flood":"Un modelo de computadora prueba un muro contra inundaciones de {x} de alto frente a 50 años imaginarios de crecidas. El objetivo es detener el {L} de ellas.","sw.proto":"Un <b>prototipo</b> es una primera versión hecha para probarse. Lo pruebas, anotas el resultado, cambias <b>una sola cosa</b> y vuelves a probar hasta que cumpla el objetivo.","sw.sim":"Una <b>simulación</b> por computadora te deja probar antes de construir.","sw.res.max.pass":"Resultado: <b>{y}</b>. El objetivo es como mucho {L}, así que este diseño <b>cumple</b>.","sw.res.max.fail":"Resultado: <b>{y}</b>. El objetivo es como mucho {L}, así que este diseño <b>no cumple</b>.","sw.res.min.pass":"Resultado: <b>{y}</b>. El objetivo es al menos {L}, así que este diseño <b>cumple</b>.","sw.res.min.fail":"Resultado: <b>{y}</b>. El objetivo es al menos {L}, así que este diseño <b>no cumple</b>.","sw.none":"Ningún ajuste del tablero cumple este objetivo, así que el equipo necesita una idea nueva u otro objetivo.","sw.bestTurb":"El ángulo más pequeño que cumple es {b}. La potencia sube y luego baja, así que un ángulo muy inclinado vuelve a fallar.","sw.best":"El ajuste más pequeño que cumple es {b}. Más que eso solo gasta material de sobra.","sw.try":"Pruébalo: mueve el control del ajuste del diseño paso a paso y mira cómo el punto de la gráfica cruza la línea verde discontinua del objetivo.",
  "name":"Prototipar, probar y mejorar: iterar con datos y simulación",
  "fsub":"x = el ajuste de diseño que cambias, y = f(x) = el resultado medido (o simulado), L = la meta que debe alcanzar el diseño; prueba, compara y con L, cambia x y vuelve a probar",
  "idea":"Un prototipo es una versión temprana hecha para probarse. Los ingenieros lo prueban, registran los datos, cambian una cosa y vuelven a probar hasta que el diseño cumple los criterios dentro de las restricciones. Una simulación por computadora (un modelo y = f(x)) permite probar muchos ajustes a bajo costo antes de construir, pero el modelo debe compararse con pruebas reales.",
  "p.x":"ajuste de diseño x","p.L":"meta L",
  "ex.egg":"🥚 Caída del huevo: ¿cuánto relleno?","ex.oven":"☀️ Horno solar: ¿qué tamaño de reflector?","ex.turbine":"🌬️ Turbina eólica: mejor ángulo de aspas","ex.cup":"🧊 Vaso aislante: ¿qué grosor?","ex.flood":"💻 Simular una barrera contra inundaciones antes de construir",
  "egg.x":"grosor del relleno","egg.y":"fuerza máxima sobre el huevo","egg.L":"fuerza segura máxima",
  "oven.x":"área del reflector","oven.y":"temperatura del horno","oven.L":"temperatura meta",
  "turbine.x":"ángulo de las aspas","turbine.y":"potencia producida","turbine.L":"potencia meta",
  "cup.x":"grosor del aislante","cup.y":"bajada de temperatura en 20 min","cup.L":"bajada máxima permitida",
  "flood.x":"altura de la barrera","flood.y":"inundaciones simuladas detenidas","flood.L":"meta de protección",
  "v.pass":"¿cumple la meta?","v.best":"menor ajuste que cumple","pass":"cumple","fail":"no cumple","none":"ninguno en el rango",
  "t1.egg":"Con {x} de relleno, el huevo recibe unos {y} al caer; el límite es {L}: {r}.",
  "t1.oven":"Un reflector de {x} calienta el horno a unos {y}; la meta es {L}: {r}.",
  "t1.turbine":"Con un ángulo de {x}, la turbina da unos {y}; la meta es {L}: {r}.",
  "t1.cup":"Con {x} de aislante, la bebida se enfría unos {y} en 20 minutos; se permite como máximo {L}: {r}.",
  "t1.flood":"Una barrera de {x} de alto detiene cerca del {y} de las inundaciones simuladas; la meta es {L}: {r}.",
  "t1b":"El menor ajuste que cumple la meta es {b}: más que eso solo gasta material extra.",
  "t2.egg":"El relleno hace que el huevo se detenga en más distancia, así que la fuerza es menor (F = m v² ÷ 2s). Demasiado relleno desperdicia material y peso.",
  "t2.oven":"El horno convierte la luz solar en calor. Duplicar el reflector no duplica la temperatura: el calor también se escapa, así que las mejoras son cada vez menores.",
  "t2.turbine":"La potencia sube y luego baja con el ángulo: muy plano y el viento empuja poco, muy inclinado y las aspas frenan el viento. Lo mejor está en medio: encuéntralo probando.",
  "t2.cup":"Cada milímetro extra de aislante ahorra menos calor que el anterior; el equipo debe equilibrar el calor con el tamaño y el costo del vaso.",
  "t2.flood":"La simulación repite 50 años de posibles alturas de inundación frente a cada altura de barrera. Es mucho más barata que construir y esperar inundaciones, pero el modelo solo es tan bueno como sus datos.",
  "t3.egg":"Pregunta: la clase probó 1 cm (se rompió), 9 cm (seguro), 5 cm (seguro). ¿Cuál debe ser la próxima prueba? ¿Por qué cambiar solo el relleno y mantener la misma altura?",
  "t3.oven":"Pregunta: además del tamaño del reflector, ¿qué más podríamos cambiar en el próximo prototipo? (Interior negro, tapa de vidrio, ángulo hacia el Sol.) Cambia una cosa a la vez.",
  "t3.turbine":"Pregunta: las pruebas a 5° y 45° fueron débiles. ¿Dónde probarías después y por qué?",
  "t3.cup":"Pregunta: ¿cómo hacemos que cada prueba sea justa? (Misma temperatura inicial, misma cantidad de bebida, misma sala.)",
  "t3.flood":"Pregunta: ¿por qué los ingenieros deben comparar la simulación con registros reales de inundaciones antes de confiar en ella?",
  "t4":"Itera: construir un prototipo → probar y registrar datos → comparar con los criterios → cambiar una variable → volver a probar. Cada vuelta acerca el diseño a la meta.",
  "t5":"Combina las mejores características de los diseños probados en uno nuevo y lleva un registro de pruebas: qué se cambió, qué se midió, qué se aprendió.",
  "q1.egg":"En la pizarra: relleno {x}, fuerza segura máxima {L} N. ¿Sobrevive el huevo y cuál es el menor relleno que funciona?",
  "q1.oven":"En la pizarra: reflector {x}, meta {L} °C. ¿Alcanza el horno la meta y cuál es el reflector más pequeño que lo logra?",
  "q1.turbine":"En la pizarra: ángulo {x}, meta {L} W. ¿Alcanza la turbina la meta y cuál es el menor ángulo que lo logra?",
  "q1.cup":"En la pizarra: aislante {x}, bajada máxima {L} °C. ¿Cumple el vaso y cuál es el aislante más delgado que cumple?",
  "q1.flood":"En la pizarra: barrera de {x}, meta {L} % de inundaciones detenidas. ¿Cumple y cuál es la barrera más baja que cumple?",
  "s1":"lee la gráfica (el modelo): en x = {x}, y ≈ {y}",
  "s1b":"recorre la curva hasta el primer ajuste que cumple: {b}",
  "a1":"{r}; menor ajuste que cumple: {b}",
  "q2":"Un huevo (60 g) cae desde {h} m y se detiene en {s} cm de relleno. ¿Qué fuerza máxima recibe aproximadamente?",
  "q3":"Pruebas: el ajuste {a} dio {ya}, el ajuste {b} dio {yb}. La meta es {L}. ¿Qué ajuste debe probar la siguiente prueba?",
  "s3":"supón que el resultado cambia de forma constante entre las dos pruebas (línea recta):",
  "a3":"prueba cerca de {x} y comprueba con una prueba",
  "q4":"La luz solar aporta unos 1000 W por m². Un horno solar con {A} m² de reflector entrega {P} W de calor a la comida. ¿Cuál es su eficiencia?",
  "q5":"Una simulación por computadora recorre 50 años de inundaciones. La barrera se desborda en {n} de ellos. ¿Qué porcentaje de inundaciones detiene?",
  "a5":"{p} %",
  "q6":"El relleno cuesta {c} por centímetro y el presupuesto es {B}. ¿Cuánto relleno como máximo puedes pagar y qué fuerza recibiría el huevo (usa el modelo de la pizarra)?",
  "s6":"con {x} cm el modelo da unos {y} N",
  "a6":"{x} cm; unos {y} N",
  "c.target":"meta","c.model":"modelo","c.log":"registro de pruebas","c.best":"menor ajuste que cumple","c.material":"material usado"
 },
 hi:{
  "sw.ex.egg":"एक टीम {x} गद्दी वाले डिब्बे में एक अंडा गिराती है। अगर अंडे पर {L} (न्यूटन: कितनी ज़ोर से चोट लगी) से ज़्यादा बल लगे तो वह टूट जाता है।","sw.ex.oven":"एक टीम {x} (चमकीली सतह के वर्ग मीटर) परावर्तक वाला सौर कुकर बनाती है। वे चाहते हैं कि वह {L} तक पहुँचे।","sw.ex.turbine":"एक टीम एक छोटा पवन टरबाइन परखती है जिसकी पंखुड़ियाँ {x} पर लगी हैं। उन्हें {L} (वाट: वह कितनी शक्ति बनाता है) चाहिए।","sw.ex.cup":"एक टीम गरम पेय के कप को {x} ऊष्मारोधी परत में लपेटती है। 20 मिनट में पेय ज़्यादा से ज़्यादा {L} ठंडा हो सकता है।","sw.ex.flood":"एक कंप्यूटर मॉडल {x} ऊँची बाढ़-दीवार को 50 काल्पनिक वर्षों की बाढ़ों पर परखता है। लक्ष्य उनमें से {L} को रोकना है।","sw.proto":"<b>प्रोटोटाइप</b> परखने के लिए बना शुरुआती रूप है। आप उसे परखते हैं, नतीजा लिखते हैं, <b>एक चीज़</b> बदलते हैं, और लक्ष्य पूरा होने तक फिर परखते हैं।","sw.sim":"कंप्यूटर <b>अनुकरण</b> से बनाने से पहले ही परख सकते हैं।","sw.res.max.pass":"नतीजा: <b>{y}</b>। लक्ष्य ज़्यादा से ज़्यादा {L} है, इसलिए यह डिज़ाइन <b>पास</b> है।","sw.res.max.fail":"नतीजा: <b>{y}</b>। लक्ष्य ज़्यादा से ज़्यादा {L} है, इसलिए यह डिज़ाइन <b>फ़ेल</b> है।","sw.res.min.pass":"नतीजा: <b>{y}</b>। लक्ष्य कम से कम {L} है, इसलिए यह डिज़ाइन <b>पास</b> है।","sw.res.min.fail":"नतीजा: <b>{y}</b>। लक्ष्य कम से कम {L} है, इसलिए यह डिज़ाइन <b>फ़ेल</b> है।","sw.none":"बोर्ड की कोई भी सेटिंग यह लक्ष्य पूरा नहीं करती, इसलिए टीम को नया विचार या अलग लक्ष्य चाहिए।","sw.bestTurb":"पास होने वाला सबसे छोटा कोण {b} है। शक्ति पहले बढ़ती है फिर घटती है, इसलिए बहुत तीखा कोण फिर फ़ेल हो जाता है।","sw.best":"पास होने वाली सबसे छोटी सेटिंग {b} है। उससे ज़्यादा बस अतिरिक्त सामग्री खर्च करता है।","sw.try":"करके देखिए: डिज़ाइन सेटिंग का स्लाइडर एक-एक कदम खिसकाइए और ग्राफ़ पर बिंदु को हरी टूटी लक्ष्य-रेखा पार करते देखिए।",
  "name":"प्रोटोटाइप, परखो और सुधारो: आँकड़ों और अनुकरण से दोहराव",
  "fsub":"x = डिज़ाइन की वह सेटिंग जो तुम बदलते हो, y = f(x) = मापा (या अनुकरण से निकला) परिणाम, L = वह लक्ष्य जो डिज़ाइन को पाना है; परखो, y की L से तुलना करो, x बदलो, फिर परखो",
  "idea":"प्रोटोटाइप परखने के लिए बना शुरुआती रूप है। अभियंता उसे परखते हैं, आँकड़े लिखते हैं, एक चीज़ बदलते हैं और तब तक फिर परखते हैं जब तक डिज़ाइन बाधाओं के भीतर मानदंड पूरे न करे। कंप्यूटर अनुकरण (एक मॉडल y = f(x)) बनाने से पहले कई सेटिंग सस्ते में आज़माने देता है, पर मॉडल को असली परीक्षणों से जाँचना ज़रूरी है।",
  "p.x":"डिज़ाइन सेटिंग x","p.L":"लक्ष्य L",
  "ex.egg":"🥚 अंडा गिराना: कितनी गद्दी?","ex.oven":"☀️ सौर कुकर: कितना बड़ा परावर्तक?","ex.turbine":"🌬️ पवन टरबाइन: पंखुड़ी का सबसे अच्छा कोण","ex.cup":"🧊 ऊष्मारोधी कप: कितना मोटा?","ex.flood":"💻 बनाने से पहले बाढ़-रोधक का अनुकरण",
  "egg.x":"गद्दी की मोटाई","egg.y":"अंडे पर अधिकतम बल","egg.L":"सुरक्षित बल सीमा",
  "oven.x":"परावर्तक का क्षेत्रफल","oven.y":"कुकर का तापमान","oven.L":"लक्ष्य तापमान",
  "turbine.x":"पंखुड़ी का कोण","turbine.y":"निर्गत शक्ति","turbine.L":"लक्ष्य शक्ति",
  "cup.x":"ऊष्मारोधी परत की मोटाई","cup.y":"20 मिनट में तापमान गिरावट","cup.L":"अधिकतम अनुमत गिरावट",
  "flood.x":"रोधक की ऊँचाई","flood.y":"अनुकरण में रुकी बाढ़","flood.L":"सुरक्षा लक्ष्य",
  "v.pass":"लक्ष्य पूरा?","v.best":"पास होने वाली सबसे छोटी सेटिंग","pass":"पास","fail":"फ़ेल","none":"सीमा में कोई नहीं",
  "t1.egg":"{x} गद्दी के साथ उतरते समय अंडे पर लगभग {y} बल लगता है; सीमा {L} है: {r}।",
  "t1.oven":"{x} का परावर्तक कुकर को लगभग {y} तक गर्म करता है; लक्ष्य {L} है: {r}।",
  "t1.turbine":"{x} कोण पर टरबाइन लगभग {y} देती है; लक्ष्य {L} है: {r}।",
  "t1.cup":"{x} परत के साथ पेय 20 मिनट में लगभग {y} ठंडा होता है; अधिकतम {L} की अनुमति है: {r}।",
  "t1.flood":"{x} ऊँचा रोधक अनुकरण की लगभग {y} बाढ़ रोकता है; लक्ष्य {L} है: {r}।",
  "t1b":"लक्ष्य पूरा करने वाली सबसे छोटी सेटिंग {b} है: इससे ज़्यादा केवल अतिरिक्त सामग्री खर्च करता है।",
  "t2.egg":"गद्दी से अंडा ज़्यादा दूरी में रुकता है, इसलिए बल कम होता है (F = m v² ÷ 2s)। बहुत ज़्यादा गद्दी सामग्री और भार बर्बाद करती है।",
  "t2.oven":"कुकर धूप को ऊष्मा में बदलता है। परावर्तक दोगुना करने से तापमान दोगुना नहीं होता: ऊष्मा बाहर भी निकलती है, इसलिए लाभ घटते जाते हैं।",
  "t2.turbine":"कोण के साथ शक्ति पहले बढ़ती, फिर घटती है: बहुत सपाट तो हवा कम धकेलती है, बहुत तिरछा तो पंखुड़ियाँ हवा रोकती हैं। सबसे अच्छा बीच में है — परखकर खोजो।",
  "t2.cup":"हर अतिरिक्त मिलीमीटर परत पिछले से कम ऊष्मा बचाता है; टीम को गर्मी, कप के आकार और लागत में संतुलन बनाना होता है।",
  "t2.flood":"अनुकरण हर रोधक ऊँचाई के सामने 50 वर्षों की संभावित बाढ़-ऊँचाइयाँ दोहराता है। यह बनाकर बाढ़ का इंतज़ार करने से बहुत सस्ता है — पर मॉडल उतना ही अच्छा है जितने उसके आँकड़े।",
  "t3.egg":"पूछो: कक्षा ने 1 cm (टूटा), 9 cm (सुरक्षित), 5 cm (सुरक्षित) परखा। अगला परीक्षण क्या हो? केवल गद्दी क्यों बदलें और ऊँचाई वही क्यों रखें?",
  "t3.oven":"पूछो: परावर्तक के आकार के अलावा अगले प्रोटोटाइप में और क्या बदल सकते हैं? (अंदर काला रंग, काँच का ढक्कन, सूर्य की ओर कोण।) एक बार में एक बदलो।",
  "t3.turbine":"पूछो: 5° और 45° दोनों पर परिणाम कमज़ोर थे। अगला परीक्षण कहाँ करोगे, और क्यों?",
  "t3.cup":"पूछो: हर परीक्षण को निष्पक्ष कैसे बनाएँ? (वही शुरुआती तापमान, उतना ही पेय, वही कमरा।)",
  "t3.flood":"पूछो: अनुकरण पर भरोसा करने से पहले अभियंताओं को उसे पुरानी बाढ़ों के असली रिकॉर्ड से क्यों जाँचना चाहिए?",
  "t4":"दोहराओ: प्रोटोटाइप बनाओ → परखो और आँकड़े लिखो → मानदंडों से तुलना करो → एक चर बदलो → फिर परखो। हर चक्र डिज़ाइन को लक्ष्य के पास लाता है।",
  "t5":"परखे गए डिज़ाइनों की सबसे अच्छी बातें मिलाकर नया डिज़ाइन बनाओ, और परीक्षण-पुस्तिका रखो: क्या बदला, क्या मापा, क्या सीखा।",
  "q1.egg":"बोर्ड पर: गद्दी {x}, सुरक्षित बल सीमा {L} N। क्या अंडा बचता है, और कम से कम कितनी गद्दी काम करती है?",
  "q1.oven":"बोर्ड पर: परावर्तक {x}, लक्ष्य {L} °C। क्या कुकर लक्ष्य तक पहुँचता है, और सबसे छोटा कौन-सा परावर्तक पहुँचाता है?",
  "q1.turbine":"बोर्ड पर: पंखुड़ी कोण {x}, लक्ष्य {L} W। क्या टरबाइन लक्ष्य तक पहुँचती है, और सबसे छोटा कौन-सा कोण पहुँचाता है?",
  "q1.cup":"बोर्ड पर: परत {x}, अधिकतम अनुमत गिरावट {L} °C। क्या कप पास है, और सबसे पतली कौन-सी परत पास होती है?",
  "q1.flood":"बोर्ड पर: रोधक ऊँचाई {x}, लक्ष्य {L} % बाढ़ रोकना। क्या यह पास है, और सबसे नीचा कौन-सा रोधक पास होता है?",
  "s1":"ग्राफ़ (मॉडल) पढ़ो: x = {x} पर y ≈ {y}",
  "s1b":"वक्र पर चलो, पहली पास होने वाली सेटिंग तक: {b}",
  "a1":"{r}; पास होने वाली सबसे छोटी सेटिंग: {b}",
  "q2":"एक अंडा (60 g) {h} m से गिराया जाता है और {s} cm गद्दी में रुकता है। उस पर लगभग कितना अधिकतम बल लगता है?",
  "q3":"परीक्षण: सेटिंग {a} से {ya} मिला, सेटिंग {b} से {yb}। लक्ष्य {L} है। अगला परीक्षण किस सेटिंग पर हो?",
  "s3":"मानो दोनों परीक्षणों के बीच परिणाम एकसमान बदलता है (सीधी रेखा):",
  "a3":"लगभग {x} आज़माओ, फिर परखकर जाँचो",
  "q4":"धूप प्रति m² लगभग 1000 W देती है। {A} m² परावर्तक वाला सौर कुकर खाने को {P} W ऊष्मा देता है। उसकी दक्षता क्या है?",
  "q5":"एक कंप्यूटर अनुकरण 50 वर्षों की बाढ़ चलाता है। उनमें से {n} में पानी रोधक के ऊपर से जाता है। रोधक कितने प्रतिशत बाढ़ रोकता है?",
  "a5":"{p} %",
  "q6":"गद्दी की लागत {c} प्रति सेंटीमीटर है और बजट {B} है। अधिकतम कितनी गद्दी ख़रीद सकते हो, और अंडे पर कितना बल लगेगा (बोर्ड का मॉडल लो)?",
  "s6":"{x} cm पर मॉडल लगभग {y} N देता है",
  "a6":"{x} cm; लगभग {y} N",
  "c.target":"लक्ष्य","c.model":"मॉडल","c.log":"परीक्षण-पुस्तिका","c.best":"पास होने वाली सबसे छोटी सेटिंग","c.material":"लगी सामग्री"
 },
 te:{
  "sw.ex.egg":"ఒక జట్టు {x} మెత్త ఉన్న పెట్టెలో గుడ్డును పడవేస్తుంది. గుడ్డుకు {L} (న్యూటన్లు: ఎంత గట్టిగా తగిలింది) కంటే ఎక్కువ తగిలితే అది పగులుతుంది.","sw.ex.oven":"ఒక జట్టు {x} (మెరిసే ఉపరితలం చదరపు మీటర్లు) పరావర్తకంతో సౌర పొయ్యి తయారు చేస్తుంది. అది {L} చేరాలని వారి కోరిక.","sw.ex.turbine":"ఒక జట్టు రెక్కలు {x} వద్ద అమర్చిన చిన్న పవన టర్బైన్‌ను పరీక్షిస్తుంది. వారికి {L} (వాట్లు: అది ఎంత సామర్థ్యం ఇస్తుంది) కావాలి.","sw.ex.cup":"ఒక జట్టు వేడి పానీయం ఉన్న కప్పును {x} ఉష్ణ నిరోధకంతో చుడుతుంది. 20 నిమిషాల్లో పానీయం గరిష్ఠంగా {L} చల్లబడవచ్చు.","sw.ex.flood":"ఒక కంప్యూటర్ నమూనా {x} ఎత్తు వరద అడ్డుగోడను 50 ఊహా సంవత్సరాల వరదలపై పరీక్షిస్తుంది. వాటిలో {L} ఆపడం లక్ష్యం.","sw.proto":"<b>నమూనా</b> (ప్రోటోటైప్) అంటే పరీక్షించడానికి చేసిన తొలి రూపం. దాన్ని పరీక్షించి, ఫలితం రాసి, <b>ఒక్కటే</b> మార్చి, లక్ష్యం చేరే వరకు మళ్లీ పరీక్షిస్తారు.","sw.sim":"కంప్యూటర్ <b>అనుకరణ</b> నిర్మించే ముందే పరీక్షించనిస్తుంది.","sw.res.max.pass":"ఫలితం: <b>{y}</b>. లక్ష్యం గరిష్ఠంగా {L}, కాబట్టి ఈ డిజైన్ <b>నెగ్గింది</b>.","sw.res.max.fail":"ఫలితం: <b>{y}</b>. లక్ష్యం గరిష్ఠంగా {L}, కాబట్టి ఈ డిజైన్ <b>ఓడింది</b>.","sw.res.min.pass":"ఫలితం: <b>{y}</b>. లక్ష్యం కనీసం {L}, కాబట్టి ఈ డిజైన్ <b>నెగ్గింది</b>.","sw.res.min.fail":"ఫలితం: <b>{y}</b>. లక్ష్యం కనీసం {L}, కాబట్టి ఈ డిజైన్ <b>ఓడింది</b>.","sw.none":"బోర్డుపై ఏ అమరికా ఈ లక్ష్యాన్ని చేరదు, కాబట్టి జట్టుకు కొత్త ఆలోచన లేదా వేరే లక్ష్యం కావాలి.","sw.bestTurb":"నెగ్గే అతి చిన్న కోణం {b}. సామర్థ్యం పెరిగి తర్వాత తగ్గుతుంది, కాబట్టి చాలా నిటారు కోణం మళ్లీ ఓడుతుంది.","sw.best":"నెగ్గే అతి చిన్న అమరిక {b}. అంతకంటే ఎక్కువైతే అదనపు పదార్థం వృథా మాత్రమే.","sw.try":"ప్రయత్నించండి: డిజైన్ అమరిక స్లైడర్‌ను ఒక్కో అడుగు కదిలించి గ్రాఫ్‌పై చుక్క ఆకుపచ్చ గీతల లక్ష్య రేఖను దాటడం చూడండి.",
  "name":"నమూనా, పరీక్ష, మెరుగుదల: డేటా, అనుకరణతో పునరావృతం",
  "fsub":"x = మీరు మార్చే డిజైన్ అమరిక, y = f(x) = కొలిచిన (లేదా అనుకరించిన) ఫలితం, L = డిజైన్ చేరాల్సిన లక్ష్యం; పరీక్షించు, y ని L తో పోల్చు, x మార్చు, మళ్ళీ పరీక్షించు",
  "idea":"నమూనా (ప్రోటోటైప్) అంటే పరీక్షించడానికి చేసిన తొలి రూపం. ఇంజనీర్లు దాన్ని పరీక్షించి, డేటా నమోదు చేసి, ఒక్కటి మార్చి, పరిమితుల్లోనే ప్రమాణాలు నెరవేరే వరకు మళ్ళీ పరీక్షిస్తారు. కంప్యూటర్ అనుకరణ (ఒక నమూనా లెక్క y = f(x)) నిర్మించే ముందు చాలా అమరికలను చౌకగా ప్రయత్నించనిస్తుంది, కానీ దాన్ని నిజమైన పరీక్షలతో సరిచూడాలి.",
  "p.x":"డిజైన్ అమరిక x","p.L":"లక్ష్యం L",
  "ex.egg":"🥚 గుడ్డు పడవేత: ఎంత మెత్త?","ex.oven":"☀️ సౌర పొయ్యి: ఎంత పెద్ద పరావర్తకం?","ex.turbine":"🌬️ పవన టర్బైన్: ఉత్తమ రెక్క కోణం","ex.cup":"🧊 ఉష్ణ నిరోధక కప్పు: ఎంత మందం?","ex.flood":"💻 నిర్మించే ముందు వరద అడ్డుగోడ అనుకరణ",
  "egg.x":"మెత్త మందం","egg.y":"గుడ్డుపై గరిష్ఠ బలం","egg.L":"సురక్షిత బల పరిమితి",
  "oven.x":"పరావర్తక వైశాల్యం","oven.y":"పొయ్యి ఉష్ణోగ్రత","oven.L":"లక్ష్య ఉష్ణోగ్రత",
  "turbine.x":"రెక్క కోణం","turbine.y":"ఉత్పత్తి శక్తి","turbine.L":"లక్ష్య శక్తి",
  "cup.x":"నిరోధక పొర మందం","cup.y":"20 నిమిషాల్లో ఉష్ణోగ్రత తగ్గుదల","cup.L":"అనుమతించిన గరిష్ఠ తగ్గుదల",
  "flood.x":"అడ్డుగోడ ఎత్తు","flood.y":"అనుకరణలో ఆగిన వరదలు","flood.L":"రక్షణ లక్ష్యం",
  "v.pass":"లక్ష్యం నెరవేరిందా?","v.best":"నెగ్గే అతి చిన్న అమరిక","pass":"నెగ్గింది","fail":"ఓడింది","none":"పరిధిలో ఏదీ లేదు",
  "t1.egg":"{x} మెత్తతో దిగేటప్పుడు గుడ్డుపై సుమారు {y} బలం; పరిమితి {L}: {r}.",
  "t1.oven":"{x} పరావర్తకం పొయ్యిని సుమారు {y} కి వేడి చేస్తుంది; లక్ష్యం {L}: {r}.",
  "t1.turbine":"{x} కోణం వద్ద టర్బైన్ సుమారు {y} ఇస్తుంది; లక్ష్యం {L}: {r}.",
  "t1.cup":"{x} పొరతో పానీయం 20 నిమిషాల్లో సుమారు {y} చల్లబడుతుంది; గరిష్ఠంగా {L} అనుమతి: {r}.",
  "t1.flood":"{x} ఎత్తు అడ్డుగోడ అనుకరణ వరదల్లో సుమారు {y} ఆపుతుంది; లక్ష్యం {L}: {r}.",
  "t1b":"లక్ష్యం నెరవేర్చే అతి చిన్న అమరిక {b}: అంతకంటే ఎక్కువ అదనపు పదార్థ ఖర్చు మాత్రమే.",
  "t2.egg":"మెత్త వల్ల గుడ్డు ఎక్కువ దూరంలో ఆగుతుంది, కాబట్టి బలం తక్కువ (F = m v² ÷ 2s). మరీ ఎక్కువ మెత్త పదార్థం, బరువు వృథా.",
  "t2.oven":"పొయ్యి సూర్యకాంతిని వేడిగా మారుస్తుంది. పరావర్తకం రెట్టింపు చేస్తే ఉష్ణోగ్రత రెట్టింపు కాదు: వేడి బయటకూ పోతుంది, కాబట్టి లాభాలు తగ్గుతూ వస్తాయి.",
  "t2.turbine":"కోణంతో శక్తి మొదట పెరిగి తర్వాత తగ్గుతుంది: మరీ చదునుగా ఉంటే గాలి తక్కువగా నెడుతుంది, మరీ వాలుగా ఉంటే రెక్కలు గాలిని అడ్డుకుంటాయి. ఉత్తమమైనది మధ్యలో — పరీక్షించి కనుగొనండి.",
  "t2.cup":"ప్రతి అదనపు మిల్లీమీటరు పొర ముందుదాని కంటే తక్కువ వేడి కాపాడుతుంది; వెచ్చదనం, కప్పు పరిమాణం, ఖర్చుల మధ్య జట్టు సమతుల్యం చేయాలి.",
  "t2.flood":"అనుకరణ ప్రతి అడ్డుగోడ ఎత్తుకు 50 ఏళ్ల సాధ్యమైన వరద ఎత్తులను మళ్ళీ ఆడిస్తుంది. కట్టి వరదల కోసం ఎదురుచూడటం కంటే ఇది చాలా చౌక — కానీ నమూనా దాని డేటా అంత మంచిదే.",
  "t3.egg":"అడగండి: తరగతి 1 cm (పగిలింది), 9 cm (సురక్షితం), 5 cm (సురక్షితం) పరీక్షించింది. తర్వాతి పరీక్ష ఏది? మెత్త మాత్రమే మార్చి ఎత్తు ఎందుకు అలాగే ఉంచాలి?",
  "t3.oven":"అడగండి: పరావర్తక పరిమాణం కాకుండా తర్వాతి నమూనాలో ఇంకేం మార్చవచ్చు? (లోపల నలుపు, గాజు మూత, సూర్యుని వైపు కోణం.) ఒకసారి ఒక్కటే మార్చండి.",
  "t3.turbine":"అడగండి: 5°, 45° రెండింటి వద్దా ఫలితం బలహీనం. తర్వాత ఎక్కడ పరీక్షిస్తారు, ఎందుకు?",
  "t3.cup":"అడగండి: ప్రతి పరీక్షను న్యాయంగా ఎలా చేస్తాం? (అదే ప్రారంభ ఉష్ణోగ్రత, అంతే పానీయం, అదే గది.)",
  "t3.flood":"అడగండి: అనుకరణను నమ్మే ముందు గత వరదల నిజమైన రికార్డులతో ఇంజనీర్లు ఎందుకు సరిచూడాలి?",
  "t4":"పునరావృతం: నమూనా నిర్మించు → పరీక్షించి డేటా నమోదు → ప్రమాణాలతో పోల్చు → ఒక చరాన్ని మార్చు → మళ్ళీ పరీక్షించు. ప్రతి చక్రం డిజైన్‌ను లక్ష్యానికి దగ్గర చేస్తుంది.",
  "t5":"పరీక్షించిన డిజైన్ల ఉత్తమ లక్షణాలను కలిపి కొత్తది చేయండి, పరీక్ష పుస్తకం ఉంచండి: ఏం మార్చారు, ఏం కొలిచారు, ఏం నేర్చుకున్నారు.",
  "q1.egg":"బోర్డుపై: మెత్త {x}, సురక్షిత బల పరిమితి {L} N. గుడ్డు బతుకుతుందా, పనిచేసే అతి తక్కువ మెత్త ఎంత?",
  "q1.oven":"బోర్డుపై: పరావర్తకం {x}, లక్ష్యం {L} °C. పొయ్యి లక్ష్యం చేరుతుందా, చేర్చే అతి చిన్న పరావర్తకం ఏది?",
  "q1.turbine":"బోర్డుపై: రెక్క కోణం {x}, లక్ష్యం {L} W. టర్బైన్ లక్ష్యం చేరుతుందా, చేర్చే అతి చిన్న కోణం ఏది?",
  "q1.cup":"బోర్డుపై: పొర {x}, అనుమతించిన గరిష్ఠ తగ్గుదల {L} °C. కప్పు నెగ్గుతుందా, నెగ్గే అతి పలుచని పొర ఏది?",
  "q1.flood":"బోర్డుపై: అడ్డుగోడ ఎత్తు {x}, లక్ష్యం {L} % వరదలు ఆపడం. నెగ్గుతుందా, నెగ్గే అతి తక్కువ ఎత్తు ఏది?",
  "s1":"గ్రాఫ్ (నమూనా) చదవండి: x = {x} వద్ద y ≈ {y}",
  "s1b":"వక్రం వెంట మొదటి నెగ్గే అమరిక వరకు వెళ్ళండి: {b}",
  "a1":"{r}; నెగ్గే అతి చిన్న అమరిక: {b}",
  "q2":"ఒక గుడ్డు (60 g) {h} m నుంచి పడి {s} cm మెత్తలో ఆగుతుంది. దానిపై సుమారు ఎంత గరిష్ఠ బలం?",
  "q3":"పరీక్షలు: అమరిక {a} తో {ya}, అమరిక {b} తో {yb}. లక్ష్యం {L}. తర్వాతి పరీక్ష ఏ అమరికలో?",
  "s3":"రెండు పరీక్షల మధ్య ఫలితం సమంగా మారుతుందనుకోండి (సరళ రేఖ):",
  "a3":"సుమారు {x} ప్రయత్నించి, పరీక్షతో సరిచూడండి",
  "q4":"సూర్యకాంతి ప్రతి m² కి సుమారు 1000 W ఇస్తుంది. {A} m² పరావర్తకం ఉన్న సౌర పొయ్యి ఆహారానికి {P} W వేడి ఇస్తుంది. దాని సామర్థ్యం ఎంత?",
  "q5":"ఒక కంప్యూటర్ అనుకరణ 50 ఏళ్ల వరదలను నడుపుతుంది. వాటిలో {n} లో నీరు అడ్డుగోడ పైనుంచి పోతుంది. అది ఎంత శాతం వరదలు ఆపుతుంది?",
  "a5":"{p} %",
  "q6":"మెత్త ఖర్చు సెంటీమీటరుకు {c}, బడ్జెట్ {B}. గరిష్ఠంగా ఎంత మెత్త కొనగలరు, గుడ్డుపై బలం ఎంత (బోర్డు నమూనా వాడండి)?",
  "s6":"{x} cm వద్ద నమూనా సుమారు {y} N ఇస్తుంది",
  "a6":"{x} cm; సుమారు {y} N",
  "c.target":"లక్ష్యం","c.model":"నమూనా","c.log":"పరీక్ష పుస్తకం","c.best":"నెగ్గే అతి చిన్న అమరిక","c.material":"వాడిన పదార్థం"
 },
 ta:{
  "sw.ex.egg":"ஒரு குழு {x} மெத்தை கொண்ட பெட்டியில் ஒரு முட்டையைப் போடுகிறது. முட்டைக்கு {L} (நியூட்டன்: எவ்வளவு வலுவாக அடி படுகிறது) க்கு மேல் பட்டால் அது உடையும்.","sw.ex.oven":"ஒரு குழு {x} (பளபளக்கும் பரப்பின் சதுர மீட்டர்) எதிரொளிப்பான் கொண்ட சூரிய அடுப்பைச் செய்கிறது. அது {L} ஐ அடைய வேண்டும் என்பது விருப்பம்.","sw.ex.turbine":"ஒரு குழு இறகுகள் {x} இல் அமைக்கப்பட்ட சிறிய காற்றாலையைச் சோதிக்கிறது. அவர்களுக்கு {L} (வாட்: அது எவ்வளவு திறன் தருகிறது) வேண்டும்.","sw.ex.cup":"ஒரு குழு சூடான பானக் குவளையை {x} வெப்பக் காப்பால் சுற்றுகிறது. 20 நிமிடத்தில் பானம் அதிகபட்சம் {L} குளிரலாம்.","sw.ex.flood":"ஒரு கணினி மாதிரி {x} உயர வெள்ளச் சுவரை 50 கற்பனை ஆண்டு வெள்ளங்களுக்கு எதிராகச் சோதிக்கிறது. அவற்றில் {L} ஐத் தடுப்பதே இலக்கு.","sw.proto":"<b>முன்மாதிரி</b> என்பது சோதிப்பதற்காகச் செய்த தொடக்கப் பதிப்பு. அதைச் சோதித்து, விளைவை எழுதி, <b>ஒன்றை மட்டும்</b> மாற்றி, இலக்கை அடையும் வரை மீண்டும் சோதிக்கிறீர்கள்.","sw.sim":"கணினி <b>உருவகப்படுத்தல்</b> கட்டும் முன்பே சோதிக்க உதவுகிறது.","sw.res.max.pass":"விளைவு: <b>{y}</b>. இலக்கு அதிகபட்சம் {L}, எனவே இந்த வடிவமைப்பு <b>தேர்ச்சி</b>.","sw.res.max.fail":"விளைவு: <b>{y}</b>. இலக்கு அதிகபட்சம் {L}, எனவே இந்த வடிவமைப்பு <b>தோல்வி</b>.","sw.res.min.pass":"விளைவு: <b>{y}</b>. இலக்கு குறைந்தபட்சம் {L}, எனவே இந்த வடிவமைப்பு <b>தேர்ச்சி</b>.","sw.res.min.fail":"விளைவு: <b>{y}</b>. இலக்கு குறைந்தபட்சம் {L}, எனவே இந்த வடிவமைப்பு <b>தோல்வி</b>.","sw.none":"பலகையில் எந்த அமைப்பும் இந்த இலக்கை அடையவில்லை, எனவே குழுவுக்குப் புதிய யோசனை அல்லது வேறு இலக்கு தேவை.","sw.bestTurb":"தேர்ச்சி பெறும் மிகச் சிறிய கோணம் {b}. திறன் உயர்ந்து பின் குறைகிறது, எனவே மிகச் செங்குத்தான கோணம் மீண்டும் தோல்வியடையும்.","sw.best":"தேர்ச்சி பெறும் மிகச் சிறிய அமைப்பு {b}. அதைவிட அதிகம் என்றால் கூடுதல் பொருள் வீண் மட்டுமே.","sw.try":"முயன்று பாருங்கள்: வடிவமைப்பு அமைப்பு நகர்த்தியை ஒவ்வொரு படியாக நகர்த்தி, வரைபடத்தில் புள்ளி பச்சைப் புள்ளிக்கோட்டு இலக்கைக் கடப்பதைப் பாருங்கள்.",
  "name":"முன்மாதிரி, சோதனை, மேம்பாடு: தரவும் உருவகப்படுத்தலும் கொண்டு மீள்செய்தல்",
  "fsub":"x = நீங்கள் மாற்றும் வடிவமைப்பு அமைப்பு, y = f(x) = அளந்த (அல்லது உருவகப்படுத்திய) முடிவு, L = வடிவமைப்பு அடைய வேண்டிய இலக்கு; சோதி, y ஐ L உடன் ஒப்பிடு, x ஐ மாற்று, மீண்டும் சோதி",
  "idea":"முன்மாதிரி என்பது சோதிப்பதற்காகச் செய்த தொடக்கப் பதிப்பு. பொறியாளர்கள் அதைச் சோதித்து, தரவைப் பதிந்து, ஒன்றை மாற்றி, கட்டுப்பாடுகளுக்குள் அளவுகோல்கள் நிறைவேறும் வரை மீண்டும் சோதிக்கிறார்கள். கணினி உருவகப்படுத்தல் (ஒரு மாதிரி y = f(x)) கட்டும் முன் பல அமைப்புகளைக் குறைந்த செலவில் முயல உதவுகிறது, ஆனால் மாதிரியை உண்மைச் சோதனைகளுடன் சரிபார்க்க வேண்டும்.",
  "p.x":"வடிவமைப்பு அமைப்பு x","p.L":"இலக்கு L",
  "ex.egg":"🥚 முட்டை விழுதல்: எவ்வளவு மெத்தை?","ex.oven":"☀️ சூரிய அடுப்பு: எவ்வளவு பெரிய எதிரொளிப்பான்?","ex.turbine":"🌬️ காற்றாலை: சிறந்த இறகுக் கோணம்","ex.cup":"🧊 வெப்பக் காப்புக் குவளை: எவ்வளவு தடிமன்?","ex.flood":"💻 கட்டும் முன் வெள்ளத் தடுப்பை உருவகப்படுத்துதல்",
  "egg.x":"மெத்தைத் தடிமன்","egg.y":"முட்டை மீது உச்ச விசை","egg.L":"பாதுகாப்பான விசை வரம்பு",
  "oven.x":"எதிரொளிப்பான் பரப்பு","oven.y":"அடுப்பு வெப்பநிலை","oven.L":"இலக்கு வெப்பநிலை",
  "turbine.x":"இறகுக் கோணம்","turbine.y":"வெளியீட்டுத் திறன்","turbine.L":"இலக்குத் திறன்",
  "cup.x":"காப்புத் தடிமன்","cup.y":"20 நிமிடத்தில் வெப்பக் குறைவு","cup.L":"அனுமதி அதிகபட்சக் குறைவு",
  "flood.x":"தடுப்புச் சுவர் உயரம்","flood.y":"உருவகப்படுத்தலில் தடுத்த வெள்ளங்கள்","flood.L":"பாதுகாப்பு இலக்கு",
  "v.pass":"இலக்கை அடைந்ததா?","v.best":"தேறும் மிகச் சிறிய அமைப்பு","pass":"தேர்ச்சி","fail":"தோல்வி","none":"வரம்பில் ஏதுமில்லை",
  "t1.egg":"{x} மெத்தையுடன் இறங்கும்போது முட்டை மீது சுமார் {y} விசை; வரம்பு {L}: {r}.",
  "t1.oven":"{x} எதிரொளிப்பான் அடுப்பைச் சுமார் {y} வரை சூடாக்குகிறது; இலக்கு {L}: {r}.",
  "t1.turbine":"{x} கோணத்தில் காற்றாலை சுமார் {y} தருகிறது; இலக்கு {L}: {r}.",
  "t1.cup":"{x} காப்புடன் பானம் 20 நிமிடத்தில் சுமார் {y} குளிர்கிறது; அதிகபட்சம் {L} அனுமதி: {r}.",
  "t1.flood":"{x} உயரத் தடுப்பு உருவகப்படுத்திய வெள்ளங்களில் சுமார் {y} ஐத் தடுக்கிறது; இலக்கு {L}: {r}.",
  "t1b":"இலக்கை அடையும் மிகச் சிறிய அமைப்பு {b}: அதற்கு மேல் கூடுதல் பொருள் செலவு மட்டுமே.",
  "t2.egg":"மெத்தையால் முட்டை அதிகத் தொலைவில் நிற்கிறது, எனவே விசை குறைவு (F = m v² ÷ 2s). அதிக மெத்தை பொருளையும் எடையையும் வீணாக்கும்.",
  "t2.oven":"அடுப்பு சூரிய ஒளியை வெப்பமாக மாற்றுகிறது. எதிரொளிப்பானை இரு மடங்காக்கினால் வெப்பநிலை இரு மடங்காகாது: வெப்பம் வெளியேறவும் செய்கிறது, எனவே பலன் குறைந்துகொண்டே போகிறது.",
  "t2.turbine":"கோணத்துடன் திறன் முதலில் கூடி பிறகு குறைகிறது: மிகத் தட்டையானால் காற்று குறைவாகத் தள்ளும், மிகச் சாய்வானால் இறகுகள் காற்றைத் தடுக்கும். சிறந்தது நடுவில் — சோதித்துக் கண்டுபிடியுங்கள்.",
  "t2.cup":"ஒவ்வொரு கூடுதல் மில்லிமீட்டர் காப்பும் முந்தையதை விடக் குறைவான வெப்பத்தைச் சேமிக்கிறது; அணி வெதுவெதுப்பு, குவளை அளவு, செலவு இடையே சமநிலை காண வேண்டும்.",
  "t2.flood":"உருவகப்படுத்தல் ஒவ்வொரு தடுப்பு உயரத்துக்கும் 50 ஆண்டுகளின் சாத்தியமான வெள்ள உயரங்களை மீண்டும் இயக்குகிறது. கட்டிவிட்டு வெள்ளத்துக்குக் காத்திருப்பதை விட இது மிக மலிவு — ஆனால் மாதிரி அதன் தரவு அளவுக்கே நல்லது.",
  "t3.egg":"கேளுங்கள்: வகுப்பு 1 cm (உடைந்தது), 9 cm (பாதுகாப்பு), 5 cm (பாதுகாப்பு) சோதித்தது. அடுத்த சோதனை எது? மெத்தையை மட்டும் மாற்றி உயரத்தை ஏன் அப்படியே வைக்க வேண்டும்?",
  "t3.oven":"கேளுங்கள்: எதிரொளிப்பான் அளவு தவிர அடுத்த முன்மாதிரியில் வேறு என்ன மாற்றலாம்? (உள்ளே கருப்பு, கண்ணாடி மூடி, சூரியனை நோக்கிய கோணம்.) ஒரு முறைக்கு ஒன்றை மாற்று.",
  "t3.turbine":"கேளுங்கள்: 5°, 45° இரண்டிலும் முடிவு பலவீனம். அடுத்து எங்கே சோதிப்பீர்கள், ஏன்?",
  "t3.cup":"கேளுங்கள்: ஒவ்வொரு சோதனையையும் நியாயமாக எப்படிச் செய்வது? (அதே தொடக்க வெப்பநிலை, அதே அளவு பானம், அதே அறை.)",
  "t3.flood":"கேளுங்கள்: உருவகப்படுத்தலை நம்பும் முன் பழைய வெள்ளங்களின் உண்மைப் பதிவுகளுடன் பொறியாளர்கள் ஏன் சரிபார்க்க வேண்டும்?",
  "t4":"மீள்செய்: முன்மாதிரி கட்டு → சோதித்துத் தரவைப் பதி → அளவுகோல்களுடன் ஒப்பிடு → ஒரு மாறியை மாற்று → மீண்டும் சோதி. ஒவ்வொரு சுற்றும் வடிவமைப்பை இலக்குக்கு அருகே கொண்டுவருகிறது.",
  "t5":"சோதித்த வடிவமைப்புகளின் சிறந்த அம்சங்களைச் சேர்த்துப் புதியதைச் செய், சோதனைப் பதிவேடு வை: என்ன மாற்றப்பட்டது, என்ன அளக்கப்பட்டது, என்ன கற்றோம்.",
  "q1.egg":"பலகையில்: மெத்தை {x}, பாதுகாப்பான விசை வரம்பு {L} N. முட்டை தப்புமா, வேலை செய்யும் மிகக் குறைந்த மெத்தை எவ்வளவு?",
  "q1.oven":"பலகையில்: எதிரொளிப்பான் {x}, இலக்கு {L} °C. அடுப்பு இலக்கை அடையுமா, அடைய வைக்கும் மிகச் சிறிய எதிரொளிப்பான் எது?",
  "q1.turbine":"பலகையில்: இறகுக் கோணம் {x}, இலக்கு {L} W. காற்றாலை இலக்கை அடையுமா, அடைய வைக்கும் மிகச் சிறிய கோணம் எது?",
  "q1.cup":"பலகையில்: காப்பு {x}, அனுமதி அதிகபட்சக் குறைவு {L} °C. குவளை தேறுமா, தேறும் மிக மெல்லிய காப்பு எது?",
  "q1.flood":"பலகையில்: தடுப்பு உயரம் {x}, இலக்கு {L} % வெள்ளங்களைத் தடுத்தல். தேறுமா, தேறும் மிகத் தாழ்ந்த தடுப்பு எது?",
  "s1":"வரைபடத்தை (மாதிரி) படி: x = {x} இல் y ≈ {y}",
  "s1b":"வளைவின் வழியே முதல் தேறும் அமைப்பு வரை செல்: {b}",
  "a1":"{r}; தேறும் மிகச் சிறிய அமைப்பு: {b}",
  "q2":"ஒரு முட்டை (60 g) {h} m இலிருந்து விழுந்து {s} cm மெத்தையில் நிற்கிறது. அதன் மீது சுமார் எவ்வளவு உச்ச விசை?",
  "q3":"சோதனைகள்: அமைப்பு {a} இல் {ya}, அமைப்பு {b} இல் {yb}. இலக்கு {L}. அடுத்த சோதனை எந்த அமைப்பில்?",
  "s3":"இரு சோதனைகளுக்கு இடையே முடிவு சீராக மாறுவதாகக் கொள் (நேர்கோடு):",
  "a3":"சுமார் {x} முயன்று, சோதனையால் சரிபார்",
  "q4":"சூரிய ஒளி ஒரு m² க்குச் சுமார் 1000 W தருகிறது. {A} m² எதிரொளிப்பான் கொண்ட சூரிய அடுப்பு உணவுக்கு {P} W வெப்பம் தருகிறது. அதன் திறன் என்ன?",
  "q5":"ஒரு கணினி உருவகப்படுத்தல் 50 ஆண்டு வெள்ளங்களை இயக்குகிறது. அவற்றில் {n} இல் நீர் தடுப்பைத் தாண்டுகிறது. அது எத்தனை சதவீத வெள்ளங்களைத் தடுக்கிறது?",
  "a5":"{p} %",
  "q6":"மெத்தை விலை சென்டிமீட்டருக்கு {c}, வரவுசெலவு {B}. அதிகபட்சம் எவ்வளவு மெத்தை வாங்கலாம், முட்டை மீது விசை என்ன (பலகை மாதிரியைப் பயன்படுத்து)?",
  "s6":"{x} cm இல் மாதிரி சுமார் {y} N தருகிறது",
  "a6":"{x} cm; சுமார் {y} N",
  "c.target":"இலக்கு","c.model":"மாதிரி","c.log":"சோதனைப் பதிவேடு","c.best":"தேறும் மிகச் சிறிய அமைப்பு","c.material":"பயன்படுத்திய பொருள்"
 },
 kn:{
  "sw.ex.egg":"ಒಂದು ತಂಡ {x} ಮೆತ್ತೆ ಇರುವ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಮೊಟ್ಟೆಯನ್ನು ಬೀಳಿಸುತ್ತದೆ. ಮೊಟ್ಟೆಗೆ {L} (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ ಏಟು ಬಿತ್ತು) ಗಿಂತ ಹೆಚ್ಚು ತಾಗಿದರೆ ಅದು ಒಡೆಯುತ್ತದೆ.","sw.ex.oven":"ಒಂದು ತಂಡ {x} (ಹೊಳೆಯುವ ಮೇಲ್ಮೈಯ ಚದರ ಮೀಟರ್) ಪ್ರತಿಫಲಕದ ಸೌರ ಒಲೆ ಮಾಡುತ್ತದೆ. ಅದು {L} ತಲುಪಬೇಕು ಎಂಬುದು ಅವರ ಆಸೆ.","sw.ex.turbine":"ಒಂದು ತಂಡ ರೆಕ್ಕೆಗಳನ್ನು {x} ನಲ್ಲಿ ಇಟ್ಟ ಚಿಕ್ಕ ಗಾಳಿಯಂತ್ರವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ. ಅವರಿಗೆ {L} (ವ್ಯಾಟ್: ಅದು ಎಷ್ಟು ಸಾಮರ್ಥ್ಯ ನೀಡುತ್ತದೆ) ಬೇಕು.","sw.ex.cup":"ಒಂದು ತಂಡ ಬಿಸಿ ಪಾನೀಯದ ಲೋಟವನ್ನು {x} ಉಷ್ಣನಿರೋಧಕದಿಂದ ಸುತ್ತುತ್ತದೆ. 20 ನಿಮಿಷದಲ್ಲಿ ಪಾನೀಯ ಹೆಚ್ಚೆಂದರೆ {L} ತಣ್ಣಗಾಗಬಹುದು.","sw.ex.flood":"ಒಂದು ಕಂಪ್ಯೂಟರ್ ಮಾದರಿ {x} ಎತ್ತರದ ಪ್ರವಾಹ ತಡೆಗೋಡೆಯನ್ನು 50 ಕಾಲ್ಪನಿಕ ವರ್ಷಗಳ ಪ್ರವಾಹಗಳ ವಿರುದ್ಧ ಪರೀಕ್ಷಿಸುತ್ತದೆ. ಅವುಗಳಲ್ಲಿ {L} ತಡೆಯುವುದು ಗುರಿ.","sw.proto":"<b>ಮಾದರಿ</b> (ಪ್ರೋಟೋಟೈಪ್) ಎಂದರೆ ಪರೀಕ್ಷಿಸಲು ಮಾಡಿದ ಮೊದಲ ಆವೃತ್ತಿ. ಅದನ್ನು ಪರೀಕ್ಷಿಸಿ, ಫಲಿತಾಂಶ ಬರೆದು, <b>ಒಂದೇ ವಿಷಯ</b> ಬದಲಿಸಿ, ಗುರಿ ತಲುಪುವವರೆಗೆ ಮತ್ತೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ.","sw.sim":"ಕಂಪ್ಯೂಟರ್ <b>ಅನುಕರಣೆ</b> ಕಟ್ಟುವ ಮೊದಲೇ ಪರೀಕ್ಷಿಸಲು ಬಿಡುತ್ತದೆ.","sw.res.max.pass":"ಫಲಿತಾಂಶ: <b>{y}</b>. ಗುರಿ ಹೆಚ್ಚೆಂದರೆ {L}, ಆದ್ದರಿಂದ ಈ ವಿನ್ಯಾಸ <b>ಪಾಸ್</b>.","sw.res.max.fail":"ಫಲಿತಾಂಶ: <b>{y}</b>. ಗುರಿ ಹೆಚ್ಚೆಂದರೆ {L}, ಆದ್ದರಿಂದ ಈ ವಿನ್ಯಾಸ <b>ಫೇಲ್</b>.","sw.res.min.pass":"ಫಲಿತಾಂಶ: <b>{y}</b>. ಗುರಿ ಕನಿಷ್ಠ {L}, ಆದ್ದರಿಂದ ಈ ವಿನ್ಯಾಸ <b>ಪಾಸ್</b>.","sw.res.min.fail":"ಫಲಿತಾಂಶ: <b>{y}</b>. ಗುರಿ ಕನಿಷ್ಠ {L}, ಆದ್ದರಿಂದ ಈ ವಿನ್ಯಾಸ <b>ಫೇಲ್</b>.","sw.none":"ಬೋರ್ಡ್‌ನ ಯಾವ ಹೊಂದಿಕೆಯೂ ಈ ಗುರಿ ತಲುಪುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ತಂಡಕ್ಕೆ ಹೊಸ ಆಲೋಚನೆ ಅಥವಾ ಬೇರೆ ಗುರಿ ಬೇಕು.","sw.bestTurb":"ಪಾಸ್ ಆಗುವ ಅತಿ ಚಿಕ್ಕ ಕೋನ {b}. ಸಾಮರ್ಥ್ಯ ಏರಿ ನಂತರ ಇಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ತುಂಬಾ ಕಡಿದಾದ ಕೋನ ಮತ್ತೆ ಫೇಲ್ ಆಗುತ್ತದೆ.","sw.best":"ಪಾಸ್ ಆಗುವ ಅತಿ ಚಿಕ್ಕ ಹೊಂದಿಕೆ {b}. ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಹೆಚ್ಚುವರಿ ವಸ್ತು ವ್ಯರ್ಥ ಅಷ್ಟೇ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವಿನ್ಯಾಸ ಹೊಂದಿಕೆಯ ಸ್ಲೈಡರ್ ಅನ್ನು ಒಂದೊಂದೇ ಹೆಜ್ಜೆ ಸರಿಸಿ ಗ್ರಾಫ್‌ನ ಚುಕ್ಕೆ ಹಸಿರು ಗೆರೆಗಳ ಗುರಿ ರೇಖೆಯನ್ನು ದಾಟುವುದನ್ನು ನೋಡಿ.",
  "name":"ಮಾದರಿ, ಪರೀಕ್ಷೆ, ಸುಧಾರಣೆ: ದತ್ತಾಂಶ ಮತ್ತು ಅನುಕರಣೆಯಿಂದ ಪುನರಾವರ್ತನೆ",
  "fsub":"x = ನೀವು ಬದಲಿಸುವ ವಿನ್ಯಾಸ ಹೊಂದಿಕೆ, y = f(x) = ಅಳೆದ (ಅಥವಾ ಅನುಕರಿಸಿದ) ಫಲಿತಾಂಶ, L = ವಿನ್ಯಾಸ ತಲುಪಬೇಕಾದ ಗುರಿ; ಪರೀಕ್ಷಿಸಿ, y ಅನ್ನು L ಜೊತೆ ಹೋಲಿಸಿ, x ಬದಲಿಸಿ, ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ",
  "idea":"ಮಾದರಿ (ಪ್ರೋಟೋಟೈಪ್) ಎಂದರೆ ಪರೀಕ್ಷಿಸಲು ಮಾಡಿದ ಮೊದಲ ಆವೃತ್ತಿ. ಎಂಜಿನಿಯರ್‌ಗಳು ಅದನ್ನು ಪರೀಕ್ಷಿಸಿ, ದತ್ತಾಂಶ ದಾಖಲಿಸಿ, ಒಂದನ್ನು ಬದಲಿಸಿ, ನಿರ್ಬಂಧಗಳೊಳಗೆ ಮಾನದಂಡ ಪೂರೈಸುವವರೆಗೆ ಮತ್ತೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ. ಕಂಪ್ಯೂಟರ್ ಅನುಕರಣೆ (ಒಂದು ಮಾದರಿ ಲೆಕ್ಕ y = f(x)) ನಿರ್ಮಿಸುವ ಮೊದಲು ಅನೇಕ ಹೊಂದಿಕೆಗಳನ್ನು ಅಗ್ಗವಾಗಿ ಪ್ರಯತ್ನಿಸಲು ಬಿಡುತ್ತದೆ, ಆದರೆ ಅದನ್ನು ನಿಜವಾದ ಪರೀಕ್ಷೆಗಳೊಂದಿಗೆ ತಾಳೆ ನೋಡಬೇಕು.",
  "p.x":"ವಿನ್ಯಾಸ ಹೊಂದಿಕೆ x","p.L":"ಗುರಿ L",
  "ex.egg":"🥚 ಮೊಟ್ಟೆ ಬೀಳಿಸುವಿಕೆ: ಎಷ್ಟು ಮೆತ್ತೆ?","ex.oven":"☀️ ಸೌರ ಒಲೆ: ಎಷ್ಟು ದೊಡ್ಡ ಪ್ರತಿಫಲಕ?","ex.turbine":"🌬️ ಗಾಳಿಯಂತ್ರ: ಉತ್ತಮ ರೆಕ್ಕೆ ಕೋನ","ex.cup":"🧊 ಉಷ್ಣನಿರೋಧಕ ಲೋಟ: ಎಷ್ಟು ದಪ್ಪ?","ex.flood":"💻 ನಿರ್ಮಿಸುವ ಮೊದಲು ಪ್ರವಾಹ ತಡೆಗೋಡೆಯ ಅನುಕರಣೆ",
  "egg.x":"ಮೆತ್ತೆಯ ದಪ್ಪ","egg.y":"ಮೊಟ್ಟೆಯ ಮೇಲೆ ಗರಿಷ್ಠ ಬಲ","egg.L":"ಸುರಕ್ಷಿತ ಬಲದ ಮಿತಿ",
  "oven.x":"ಪ್ರತಿಫಲಕದ ವಿಸ್ತೀರ್ಣ","oven.y":"ಒಲೆಯ ತಾಪ","oven.L":"ಗುರಿ ತಾಪ",
  "turbine.x":"ರೆಕ್ಕೆ ಕೋನ","turbine.y":"ಉತ್ಪಾದಿತ ಶಕ್ತಿ","turbine.L":"ಗುರಿ ಶಕ್ತಿ",
  "cup.x":"ನಿರೋಧಕ ಪದರದ ದಪ್ಪ","cup.y":"20 ನಿಮಿಷದಲ್ಲಿ ತಾಪ ಇಳಿಕೆ","cup.L":"ಅನುಮತಿಸಿದ ಗರಿಷ್ಠ ಇಳಿಕೆ",
  "flood.x":"ತಡೆಗೋಡೆ ಎತ್ತರ","flood.y":"ಅನುಕರಣೆಯಲ್ಲಿ ತಡೆದ ಪ್ರವಾಹಗಳು","flood.L":"ರಕ್ಷಣೆಯ ಗುರಿ",
  "v.pass":"ಗುರಿ ತಲುಪಿತೇ?","v.best":"ಪಾಸಾಗುವ ಅತಿ ಚಿಕ್ಕ ಹೊಂದಿಕೆ","pass":"ಪಾಸ್","fail":"ಫೇಲ್","none":"ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ",
  "t1.egg":"{x} ಮೆತ್ತೆಯೊಂದಿಗೆ ಇಳಿಯುವಾಗ ಮೊಟ್ಟೆಯ ಮೇಲೆ ಸುಮಾರು {y} ಬಲ; ಮಿತಿ {L}: {r}.",
  "t1.oven":"{x} ಪ್ರತಿಫಲಕ ಒಲೆಯನ್ನು ಸುಮಾರು {y} ವರೆಗೆ ಬಿಸಿಮಾಡುತ್ತದೆ; ಗುರಿ {L}: {r}.",
  "t1.turbine":"{x} ಕೋನದಲ್ಲಿ ಗಾಳಿಯಂತ್ರ ಸುಮಾರು {y} ಕೊಡುತ್ತದೆ; ಗುರಿ {L}: {r}.",
  "t1.cup":"{x} ಪದರದೊಂದಿಗೆ ಪಾನೀಯ 20 ನಿಮಿಷದಲ್ಲಿ ಸುಮಾರು {y} ತಣ್ಣಗಾಗುತ್ತದೆ; ಗರಿಷ್ಠ {L} ಅನುಮತಿ: {r}.",
  "t1.flood":"{x} ಎತ್ತರದ ತಡೆಗೋಡೆ ಅನುಕರಣೆಯ ಪ್ರವಾಹಗಳಲ್ಲಿ ಸುಮಾರು {y} ತಡೆಯುತ್ತದೆ; ಗುರಿ {L}: {r}.",
  "t1b":"ಗುರಿ ತಲುಪುವ ಅತಿ ಚಿಕ್ಕ ಹೊಂದಿಕೆ {b}: ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೇವಲ ಹೆಚ್ಚುವರಿ ವಸ್ತುವಿನ ವೆಚ್ಚ.",
  "t2.egg":"ಮೆತ್ತೆಯಿಂದ ಮೊಟ್ಟೆ ಹೆಚ್ಚು ದೂರದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಲ ಕಡಿಮೆ (F = m v² ÷ 2s). ಹೆಚ್ಚು ಮೆತ್ತೆ ವಸ್ತು ಮತ್ತು ತೂಕ ಪೋಲು.",
  "t2.oven":"ಒಲೆ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಉಷ್ಣವಾಗಿ ಬದಲಿಸುತ್ತದೆ. ಪ್ರತಿಫಲಕ ಎರಡರಷ್ಟಾದರೆ ತಾಪ ಎರಡರಷ್ಟಾಗದು: ಉಷ್ಣ ಹೊರಗೂ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಲಾಭ ಕಡಿಮೆಯಾಗುತ್ತಾ ಹೋಗುತ್ತದೆ.",
  "t2.turbine":"ಕೋನದೊಂದಿಗೆ ಶಕ್ತಿ ಮೊದಲು ಏರಿ ನಂತರ ಇಳಿಯುತ್ತದೆ: ತುಂಬಾ ಚಪ್ಪಟೆಯಾದರೆ ಗಾಳಿ ಕಡಿಮೆ ತಳ್ಳುತ್ತದೆ, ತುಂಬಾ ಓರೆಯಾದರೆ ರೆಕ್ಕೆಗಳು ಗಾಳಿ ತಡೆಯುತ್ತವೆ. ಉತ್ತಮವಾದದ್ದು ನಡುವೆ — ಪರೀಕ್ಷಿಸಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "t2.cup":"ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಮಿಲಿಮೀಟರ್ ಪದರ ಹಿಂದಿನದಕ್ಕಿಂತ ಕಡಿಮೆ ಉಷ್ಣ ಉಳಿಸುತ್ತದೆ; ತಂಡ ಬೆಚ್ಚಗಿರುವಿಕೆ, ಲೋಟದ ಗಾತ್ರ, ವೆಚ್ಚದ ನಡುವೆ ಸಮತೋಲನ ಮಾಡಬೇಕು.",
  "t2.flood":"ಅನುಕರಣೆ ಪ್ರತಿ ತಡೆಗೋಡೆ ಎತ್ತರಕ್ಕೆ 50 ವರ್ಷಗಳ ಸಾಧ್ಯ ಪ್ರವಾಹ ಎತ್ತರಗಳನ್ನು ಮತ್ತೆ ನಡೆಸುತ್ತದೆ. ಕಟ್ಟಿ ಪ್ರವಾಹಕ್ಕೆ ಕಾಯುವುದಕ್ಕಿಂತ ಇದು ತುಂಬಾ ಅಗ್ಗ — ಆದರೆ ಮಾದರಿ ಅದರ ದತ್ತಾಂಶದಷ್ಟೇ ಒಳ್ಳೆಯದು.",
  "t3.egg":"ಕೇಳಿ: ತರಗತಿ 1 cm (ಒಡೆಯಿತು), 9 cm (ಸುರಕ್ಷಿತ), 5 cm (ಸುರಕ್ಷಿತ) ಪರೀಕ್ಷಿಸಿತು. ಮುಂದಿನ ಪರೀಕ್ಷೆ ಯಾವುದು? ಮೆತ್ತೆ ಮಾತ್ರ ಬದಲಿಸಿ ಎತ್ತರ ಏಕೆ ಹಾಗೆಯೇ ಇಡಬೇಕು?",
  "t3.oven":"ಕೇಳಿ: ಪ್ರತಿಫಲಕದ ಗಾತ್ರ ಬಿಟ್ಟು ಮುಂದಿನ ಮಾದರಿಯಲ್ಲಿ ಇನ್ನೇನು ಬದಲಿಸಬಹುದು? (ಒಳಗೆ ಕಪ್ಪು, ಗಾಜಿನ ಮುಚ್ಚಳ, ಸೂರ್ಯನ ಕಡೆ ಕೋನ.) ಒಮ್ಮೆ ಒಂದನ್ನೇ ಬದಲಿಸಿ.",
  "t3.turbine":"ಕೇಳಿ: 5° ಮತ್ತು 45° ಎರಡರಲ್ಲೂ ಫಲಿತಾಂಶ ದುರ್ಬಲ. ಮುಂದೆ ಎಲ್ಲಿ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ, ಏಕೆ?",
  "t3.cup":"ಕೇಳಿ: ಪ್ರತಿ ಪರೀಕ್ಷೆಯನ್ನು ನ್ಯಾಯವಾಗಿ ಹೇಗೆ ಮಾಡುವುದು? (ಅದೇ ಆರಂಭ ತಾಪ, ಅಷ್ಟೇ ಪಾನೀಯ, ಅದೇ ಕೋಣೆ.)",
  "t3.flood":"ಕೇಳಿ: ಅನುಕರಣೆಯನ್ನು ನಂಬುವ ಮೊದಲು ಹಿಂದಿನ ಪ್ರವಾಹಗಳ ನಿಜವಾದ ದಾಖಲೆಗಳೊಂದಿಗೆ ಎಂಜಿನಿಯರ್‌ಗಳು ಏಕೆ ತಾಳೆ ನೋಡಬೇಕು?",
  "t4":"ಪುನರಾವರ್ತಿಸಿ: ಮಾದರಿ ನಿರ್ಮಿಸಿ → ಪರೀಕ್ಷಿಸಿ ದತ್ತಾಂಶ ದಾಖಲಿಸಿ → ಮಾನದಂಡಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ → ಒಂದು ಚರ ಬದಲಿಸಿ → ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ. ಪ್ರತಿ ಸುತ್ತು ವಿನ್ಯಾಸವನ್ನು ಗುರಿಗೆ ಹತ್ತಿರ ತರುತ್ತದೆ.",
  "t5":"ಪರೀಕ್ಷಿಸಿದ ವಿನ್ಯಾಸಗಳ ಉತ್ತಮ ಅಂಶ ಸೇರಿಸಿ ಹೊಸದನ್ನು ಮಾಡಿ, ಪರೀಕ್ಷಾ ದಾಖಲೆ ಇಡಿ: ಏನು ಬದಲಿಸಲಾಯಿತು, ಏನು ಅಳೆಯಲಾಯಿತು, ಏನು ಕಲಿತೆವು.",
  "q1.egg":"ಫಲಕದಲ್ಲಿ: ಮೆತ್ತೆ {x}, ಸುರಕ್ಷಿತ ಬಲದ ಮಿತಿ {L} N. ಮೊಟ್ಟೆ ಉಳಿಯುತ್ತದೆಯೇ, ಕೆಲಸ ಮಾಡುವ ಅತಿ ಕಡಿಮೆ ಮೆತ್ತೆ ಎಷ್ಟು?",
  "q1.oven":"ಫಲಕದಲ್ಲಿ: ಪ್ರತಿಫಲಕ {x}, ಗುರಿ {L} °C. ಒಲೆ ಗುರಿ ತಲುಪುತ್ತದೆಯೇ, ತಲುಪಿಸುವ ಅತಿ ಚಿಕ್ಕ ಪ್ರತಿಫಲಕ ಯಾವುದು?",
  "q1.turbine":"ಫಲಕದಲ್ಲಿ: ರೆಕ್ಕೆ ಕೋನ {x}, ಗುರಿ {L} W. ಗಾಳಿಯಂತ್ರ ಗುರಿ ತಲುಪುತ್ತದೆಯೇ, ತಲುಪಿಸುವ ಅತಿ ಚಿಕ್ಕ ಕೋನ ಯಾವುದು?",
  "q1.cup":"ಫಲಕದಲ್ಲಿ: ಪದರ {x}, ಅನುಮತಿಸಿದ ಗರಿಷ್ಠ ಇಳಿಕೆ {L} °C. ಲೋಟ ಪಾಸಾಗುತ್ತದೆಯೇ, ಪಾಸಾಗುವ ಅತಿ ತೆಳು ಪದರ ಯಾವುದು?",
  "q1.flood":"ಫಲಕದಲ್ಲಿ: ತಡೆಗೋಡೆ ಎತ್ತರ {x}, ಗುರಿ {L} % ಪ್ರವಾಹ ತಡೆಯುವುದು. ಪಾಸಾಗುತ್ತದೆಯೇ, ಪಾಸಾಗುವ ಅತಿ ತಗ್ಗಿನ ತಡೆಗೋಡೆ ಯಾವುದು?",
  "s1":"ನಕ್ಷೆ (ಮಾದರಿ) ಓದಿ: x = {x} ನಲ್ಲಿ y ≈ {y}",
  "s1b":"ವಕ್ರರೇಖೆಯ ಉದ್ದಕ್ಕೆ ಮೊದಲ ಪಾಸಾಗುವ ಹೊಂದಿಕೆಯವರೆಗೆ ಹೋಗಿ: {b}",
  "a1":"{r}; ಪಾಸಾಗುವ ಅತಿ ಚಿಕ್ಕ ಹೊಂದಿಕೆ: {b}",
  "q2":"ಒಂದು ಮೊಟ್ಟೆ (60 g) {h} m ನಿಂದ ಬಿದ್ದು {s} cm ಮೆತ್ತೆಯಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ. ಅದರ ಮೇಲೆ ಸುಮಾರು ಎಷ್ಟು ಗರಿಷ್ಠ ಬಲ?",
  "q3":"ಪರೀಕ್ಷೆಗಳು: ಹೊಂದಿಕೆ {a} ಯಲ್ಲಿ {ya}, ಹೊಂದಿಕೆ {b} ಯಲ್ಲಿ {yb}. ಗುರಿ {L}. ಮುಂದಿನ ಪರೀಕ್ಷೆ ಯಾವ ಹೊಂದಿಕೆಯಲ್ಲಿ?",
  "s3":"ಎರಡು ಪರೀಕ್ಷೆಗಳ ನಡುವೆ ಫಲಿತಾಂಶ ಸಮನಾಗಿ ಬದಲಾಗುತ್ತದೆ ಎಂದುಕೊಳ್ಳಿ (ಸರಳ ರೇಖೆ):",
  "a3":"ಸುಮಾರು {x} ಪ್ರಯತ್ನಿಸಿ, ಪರೀಕ್ಷೆಯಿಂದ ತಾಳೆ ನೋಡಿ",
  "q4":"ಸೂರ್ಯನ ಬೆಳಕು ಪ್ರತಿ m² ಗೆ ಸುಮಾರು 1000 W ಕೊಡುತ್ತದೆ. {A} m² ಪ್ರತಿಫಲಕದ ಸೌರ ಒಲೆ ಆಹಾರಕ್ಕೆ {P} W ಉಷ್ಣ ಕೊಡುತ್ತದೆ. ಅದರ ದಕ್ಷತೆ ಎಷ್ಟು?",
  "q5":"ಒಂದು ಕಂಪ್ಯೂಟರ್ ಅನುಕರಣೆ 50 ವರ್ಷಗಳ ಪ್ರವಾಹ ನಡೆಸುತ್ತದೆ. ಅವುಗಳಲ್ಲಿ {n} ರಲ್ಲಿ ನೀರು ತಡೆಗೋಡೆಯ ಮೇಲೆ ಹರಿಯುತ್ತದೆ. ಅದು ಎಷ್ಟು ಶೇಕಡಾ ಪ್ರವಾಹ ತಡೆಯುತ್ತದೆ?",
  "a5":"{p} %",
  "q6":"ಮೆತ್ತೆ ಸೆಂಟಿಮೀಟರಿಗೆ {c} ವೆಚ್ಚ, ಬಜೆಟ್ {B}. ಗರಿಷ್ಠ ಎಷ್ಟು ಮೆತ್ತೆ ಕೊಳ್ಳಬಹುದು, ಮೊಟ್ಟೆಯ ಮೇಲೆ ಬಲ ಎಷ್ಟು (ಫಲಕದ ಮಾದರಿ ಬಳಸಿ)?",
  "s6":"{x} cm ನಲ್ಲಿ ಮಾದರಿ ಸುಮಾರು {y} N ಕೊಡುತ್ತದೆ",
  "a6":"{x} cm; ಸುಮಾರು {y} N",
  "c.target":"ಗುರಿ","c.model":"ಮಾದರಿ","c.log":"ಪರೀಕ್ಷಾ ದಾಖಲೆ","c.best":"ಪಾಸಾಗುವ ಅತಿ ಚಿಕ್ಕ ಹೊಂದಿಕೆ","c.material":"ಬಳಸಿದ ವಸ್ತು"
 }
},
kw:{
  en:{law:["prototype","test and improve","iterate","iteration","computer simulation","test rig","optimise the design","optimize the design"],
    ex:{egg:["egg drop","padding"],oven:["solar oven","solar cooker","reflector"],turbine:["wind turbine","blade angle","turbine blades"],cup:["insulated cup","insulation"],flood:["flood barrier","simulation of a flood","floods"]},
    pt:["prototype","test and improve","iterate","flood barrier"],
    param:{x:["setting"],L:["target"]}},
  es:{law:["prototipo","probar y mejorar","iterar","simulación por computadora"],
    ex:{egg:["caída del huevo","relleno"],oven:["horno solar","reflector"],turbine:["turbina eólica","ángulo de las aspas"],cup:["vaso aislante","aislante"],flood:["barrera contra inundaciones","inundaciones"]},
    pt:["prototipo","probar y mejorar","barrera contra inundaciones"],
    param:{x:["ajuste"],L:["meta"]}},
  hi:{law:["प्रोटोटाइप","परखो और सुधारो","कंप्यूटर अनुकरण"],
    ex:{egg:["अंडा गिरा","गद्दी"],oven:["सौर कुकर","परावर्तक"],turbine:["पवन टरबाइन","पंखुड़ी"],cup:["ऊष्मारोधी कप"],flood:["बाढ़-रोधक","बाढ़ रोधक"]},
    pt:["प्रोटोटाइप","परखो और सुधारो"],
    param:{x:["सेटिंग"],L:["लक्ष्य"]}},
  te:{law:["నమూనా పరీక్ష","ప్రోటోటైప్","కంప్యూటర్ అనుకరణ"],
    ex:{egg:["గుడ్డు పడవేత","మెత్త"],oven:["సౌర పొయ్యి","పరావర్తక"],turbine:["పవన టర్బైన్","రెక్క కోణం"],cup:["ఉష్ణ నిరోధక కప్పు"],flood:["వరద అడ్డుగోడ"]},
    pt:["ప్రోటోటైప్"],
    param:{x:["అమరిక"],L:["లక్ష్యం"]}},
  ta:{law:["முன்மாதிரி","சோதித்து மேம்படுத்து"],
    ex:{egg:["முட்டை விழு","மெத்தை"],oven:["சூரிய அடுப்பு","எதிரொளிப்பான்"],turbine:["காற்றாலை","இறகுக் கோணம்"],cup:["வெப்பக் காப்புக் குவளை"],flood:["வெள்ளத் தடுப்பு"]},
    pt:["முன்மாதிரி","வெள்ளத் தடுப்பு"],
    param:{x:["அமைப்பு"],L:["இலக்கு"]}},
  kn:{law:["ಮಾದರಿ ಪರೀಕ್ಷೆ","ಪ್ರೋಟೋಟೈಪ್","ಕಂಪ್ಯೂಟರ್ ಅನುಕರಣೆ"],
    ex:{egg:["ಮೊಟ್ಟೆ ಬೀಳಿಸು","ಮೆತ್ತೆ"],oven:["ಸೌರ ಒಲೆ","ಪ್ರತಿಫಲಕ"],turbine:["ಗಾಳಿಯಂತ್ರ","ರೆಕ್ಕೆ ಕೋನ"],cup:["ಉಷ್ಣನಿರೋಧಕ ಲೋಟ"],flood:["ಪ್ರವಾಹ ತಡೆಗೋಡೆ"]},
    pt:["ಪ್ರೋಟೋಟೈಪ್"],
    param:{x:["ಹೊಂದಿಕೆ"],L:["ಗುರಿ"]}}
}
});
})(window.TB);
