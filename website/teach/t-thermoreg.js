// Body Temperature Control (homeostasis) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. General education only: no medicine; "see a doctor" for fever. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,person,pick}=TB;
const ID='thermoreg', tx=TB.tr(ID);
const SWMAX=1200, SHMAX=400;   // most sweat the body can make (mL/h) and most extra heat from shivering (W)
// a simple heat budget: the air takes (34 − T_out) × 12 W from the skin; sweating or shivering makes up the rest
function model(p){ const loss=(34-p.T)*12, net=p.act-loss; let sw=0, sh=0, over=0, under=0;
  if(net>20){ sw=net/0.67; if(sw>SWMAX){ over=net-SWMAX*0.67; } }
  else if(net<-20){ sh=-net; if(sh>SHMAX){ under=sh-SHMAX; sh=SHMAX; } }
  const core=clamp(p.set+over/200-under/250,30,43);
  return {loss,net,sw,swDone:Math.min(sw,SWMAX),sh,core,st:net>20?'hot':net<-20?'cold':'ok',warn:core>=39.5?'heat':core<=35.5?'hypo':''}; }
TB.topic({
id:ID, subj:'bio', ord:40,
hint:[],
// homeostasis words beat kidney (sweat, hot day) and enzyme (fever, body temperature)
route:[{re:'thermoreg|homeosta|body temperature control|control of body temp|shiver|sweat gland|set point|thermostat|panting|temperatura corporal|escalofr|tirita|jadea|homeostasis', kw:'tr', s:7}],
formula:'heat made = heat lost  →  core ≈ set point',
params:{ T:{l:'p.T',u:'°C',min:-10,max:48,step:1}, act:{l:'p.act',u:'W',min:80,max:1000,step:10}, set:{l:'p.set',u:'°C',min:36.5,max:40,step:0.1} },
examples:[
  {id:'cricket',set:{T:38,act:600,set:37},base:37},
  {id:'winter',set:{T:2,act:120,set:37},base:37},
  {id:'fever',set:{T:25,act:100,set:39},base:37},
  {id:'dog',set:{T:35,act:200,set:38.5},base:38.5}
],
calc(p){ return model(p); },
resp(r,ex){ return r.st==='hot'?tx('c.rhot',{how:tx(ex.id==='dog'?'how.dog':'how.man'),sw:fmt(r.swDone,0)}):r.st==='cold'?tx('c.rcold',{sh:fmt(r.sh,0)}):tx('c.rok'); },
vals(p,r,ex){ return [[tx('p.T'),fmt(p.T)+' °C'],[tx('p.act'),fmt(p.act)+' W'],[tx('p.set'),fmt(p.set,1)+' °C'],[tx('v.loss'),fmt(r.loss,0)+' W'],[tx('v.net'),fmt(r.net,0)+' W'],[tx('v.resp'),this.resp(r,ex)],[tx('v.core'),fmt(r.core,1)+' °C']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), how=ex.id==='dog'?'pant':'sweat';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={T:fmt(p.T),act:fmt(p.act),set:fmt(p.set,1),ex:p.T<0?'34 + '+fmt(-p.T):'34 − '+fmt(p.T),loss:fmt(r.loss,0),gain:fmt(-r.loss,0),n:fmt(Math.abs(r.net),0),net:fmt(r.net,0),ml:fmt(r.swDone,0),sh:fmt(r.sh,0),core:fmt(r.core,1)};
  out.push(S('s.'+ex.id)+' '+S('out',v));
  out.push(S('brain.'+how,v));
  out.push(r.loss>=0?S(r.net<0?'lossShort':'lossExtra',v):S('gain',v));
  out.push((r.st==='hot'?S('hot.'+how,v):r.st==='cold'?S('cold',v):S('ok'))+' '+S('core',v)
    +(r.warn==='heat'&&p.set>=39.5?' '+S('w.fever'):r.warn==='heat'?' '+S('w.heat'):r.warn==='hypo'?' '+S('w.hypo'):''));
  out.push(ex.id==='fever'?S('e.fever',v):S('e.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const how=tx(ex.id==='dog'?'how.dog':'how.man');
  const t1=r.loss>=0?tx('t1.lose',{act:fmt(p.act),T:fmt(p.T),loss:fmt(r.loss,0)}):tx('t1.gain',{act:fmt(p.act),T:fmt(p.T),g:fmt(-r.loss,0)});
  const t2=r.st==='hot'?tx('t2.hot',{net:fmt(r.net,0),how,sw:fmt(r.swDone,0)}):r.st==='cold'?tx('t2.cold',{net:fmt(-r.net,0),sh:fmt(r.sh,0)}):tx('t2.ok');
  const fev=p.set>=ex.base+0.8;
  const t3=r.warn?tx('t3.'+r.warn,{core:fmt(r.core,1)}):fev?tx('t3.fever',{set:fmt(p.set,1),d:fmt(p.set-ex.base,1)}):tx('t3.ok',{set:fmt(p.set,1)});
  return [t1,t2,t3,tx('t4.'+ex.id),tx('t5',{T:fmt(p.T)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999;
  sky(c,W,H,id==='winter'?'#b3c7e6':THEME.sky2,THEME.sky);
  // ---- left: the scene
  c.save(); c.beginPath(); c.rect(0,0,452,540); c.clip();
  if(id==='winter'){ c.fillStyle='#eef3fb'; c.fillRect(0,450,452,90); c.fillStyle='#fff'; for(let k=0;k<26;k++){ const x=(k*53+Math.sin(t+k)*12)%440+6, y=(k*41+t*40)%440; c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); } }
  else if(id==='fever'){ c.fillStyle='rgba(255,224,178,0.25)'; c.fillRect(0,0,452,450); c.fillStyle='#8d6e63'; c.fillRect(0,450,452,90); c.fillStyle='#90a4ae'; rr(c,300,380,140,70,8); c.fill(); c.fillStyle='#eceff1'; rr(c,306,370,50,22,8); c.fill(); }
  else { c.fillStyle=id==='dog'?'#7cb342':'#43a047'; c.fillRect(0,450,452,90); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(380,70,28,0,7); c.fill(); c.strokeStyle='#ffd54f'; c.lineWidth=3; for(let k=0;k<8;k++){ const a=k*0.785+t*0.4; c.beginPath(); c.moveTo(380+Math.cos(a)*36,70+Math.sin(a)*36); c.lineTo(380+Math.cos(a)*48,70+Math.sin(a)*48); c.stroke(); }
    if(id==='cricket'){ c.fillStyle='#f5e6c8'; for(let k=0;k<3;k++) c.fillRect(372+k*12,380,5,70); c.fillRect(368,376,44,4); } }
  // outside thermometer
  const f=clamp((p.T+10)/58,0,1); c.fillStyle=THEME.panel; rr(c,28,96,30,330,15); c.fill(); c.fillStyle=THEME.force; c.fillRect(37,402-290*f,12,290*f+8); c.beginPath(); c.arc(43,420,15,0,7); c.fill();
  label(c,tx('c.out',{T:fmt(p.T)}),70,80,THEME.ink,15,'left');
  // the body
  const x=200, jit=r.st==='cold'&&!done?Math.sin(t*45)*3:0, col=r.st==='hot'?'#ff8a65':r.st==='cold'?'#90caf9':'#ffcc80';
  if(id==='dog'){ const tw=Math.sin(t*8)*10, pant=r.st==='hot'?6+Math.abs(Math.sin(t*9))*10:3; c.fillStyle='#a1887f'; c.beginPath(); c.ellipse(x+jit,390,70,34,0,0,7); c.fill();
    c.strokeStyle='#a1887f'; c.lineWidth=12; c.lineCap='round'; [[-45,0],[-20,0],[25,0],[48,0]].forEach(([dx])=>{ c.beginPath(); c.moveTo(x+dx+jit,405); c.lineTo(x+dx+jit,448); c.stroke(); });
    c.lineWidth=8; c.beginPath(); c.moveTo(x-68,380); c.lineTo(x-98,352+tw); c.stroke(); c.lineCap='butt';
    c.fillStyle='#8d6e63'; c.beginPath(); c.arc(x+82+jit,350,30,0,7); c.fill(); c.beginPath(); c.ellipse(x+108+jit,360,20,13,0,0,7); c.fill();
    c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(x+66,330,9,20,0.4,0,7); c.fill(); c.fillStyle='#222'; c.beginPath(); c.arc(x+90,342,3.5,0,7); c.fill(); c.beginPath(); c.arc(x+124,356,4,0,7); c.fill();
    c.fillStyle='#f06292'; rr(c,x+104,368,12,pant+6,5); c.fill(); }
  else { person(c,x+jit,450,2.5,col); if(id==='winter'||id==='fever'){ c.globalAlpha=0.35; c.fillStyle='#5c6bc0'; rr(c,x-34+jit,300,68,80,10); c.fill(); c.globalAlpha=1; } }
  const hy=id==='dog'?330:228, hx=id==='dog'?x+88:x;
  if(r.st==='hot'){ const n=clamp(Math.round(r.swDone/150),1,9); c.fillStyle='#4fc3f7';
    for(let k=0;k<n;k++){ const dx=((k*37)%70)-35, dy=done?k*14:((t*70+k*47)%150); c.beginPath(); c.moveTo(hx+dx,hy+20+dy-7); c.quadraticCurveTo(hx+dx+5,hy+20+dy+4,hx+dx,hy+20+dy+6); c.quadraticCurveTo(hx+dx-5,hy+20+dy+4,hx+dx,hy+20+dy-7); c.fill(); }
    c.strokeStyle=THEME.muted; c.lineWidth=2; for(let k=0;k<3;k++){ c.beginPath(); for(let j=0;j<=10;j++) c.lineTo(hx-20+k*20+Math.sin(j*0.9+t*4)*4,hy-30-j*5); c.stroke(); } }
  if(r.st==='cold'){ c.strokeStyle='#64b5f6'; c.lineWidth=3; [[-1],[1]].forEach(([s])=>{ for(let k=0;k<3;k++){ c.beginPath(); c.arc(x,330,60+k*12,s>0?-0.5:Math.PI-0.5,s>0?0.5:Math.PI+0.5); c.stroke(); } }); }
  if(id==='fever'){ c.font='34px '+CF; c.textAlign='center'; c.fillText('🌡️',x+70,236); label(c,tx('c.doc'),226,520,THEME.fric,15); }
  label(c,tx('c.core',{c:fmt(r.core,1)}),226,id==='fever'?486:504,r.warn?THEME.force:THEME.good,16);
  c.restore();
  // ---- right: the feedback loop
  c.fillStyle=THEME.panel; rr(c,462,14,486,512,14); c.fill();
  const P=[[560,270],[705,100],[850,270],[705,440]];
  const box=(i,ti,va,col)=>{ const [bx,by]=P[i]; c.fillStyle=THEME.panel; rr(c,bx-86,by-34,172,68,10); c.fill(); c.strokeStyle=col; c.lineWidth=3; c.stroke();
    c.textAlign='center'; c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.fillText(ti,bx,by-10,160); c.fillStyle=THEME.ink; c.font='800 17px '+CF; c.fillText(va,bx,by+18,160); };
  const ed=[[0,1],[1,2],[2,3],[3,0]], cur=done?-1:Math.floor((t*0.6)%4);
  ed.forEach(([a,b],k)=>{ const [x1,y1]=P[a], [x2,y2]=P[b], dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L, o=58;
    arrow(c,x1+ux*o,y1+uy*o,x2-ux*o,y2-uy*o,k===cur?THEME.gold:THEME.muted,null,k===cur?5:3); });
  if(!done){ const s=(t*0.6)%4, k=Math.floor(s), u=s-k, [x1,y1]=P[k], [x2,y2]=P[(k+1)%4]; c.fillStyle=THEME.gold; c.beginPath(); c.arc(x1+(x2-x1)*u,y1+(y2-y1)*u,7,0,7); c.fill(); }
  const rc=r.st==='hot'?THEME.vel:r.st==='cold'?THEME.fric:THEME.good;
  box(0,tx('c.sens'),fmt(p.T)+' °C',THEME.muted); box(1,tx('c.brain'),tx('c.setv',{s:fmt(p.set,1)}),THEME.gold); box(2,tx('c.resp'),this.resp(r,ex),rc); box(3,tx('c.coreT'),fmt(r.core,1)+' °C',r.warn?THEME.force:THEME.good);
  label(c,tx('c.neg'),705,505,THEME.ink,15);
  if(r.warn) label(c,tx('c.w'+r.warn),705,196,THEME.force,14);
},
problems(p,r,ex){
  const k=r.st, s1=tx('s1a',{act:fmt(p.act),loss:fmt(r.loss,0),net:fmt(r.net,0)});
  const cur=k==='hot'?{from:true,q:tx('q1.hot',{T:fmt(p.T),act:fmt(p.act),loss:fmt(r.loss,0)}),steps:[s1,tx('s1b',{net:fmt(r.net,0),sw:fmt(r.sw,0)})],ans:tx('a1.hot',{sw:fmt(r.sw,0)})}
    :k==='cold'?{from:true,q:tx('q1.cold',{T:fmt(p.T),act:fmt(p.act),loss:fmt(r.loss,0)}),steps:[s1,tx('s1c',{net:fmt(-r.net,0)})],ans:tx('a1.cold',{sh:fmt(-r.net,0)})}
    :{from:true,q:tx('q1.ok',{T:fmt(p.T),act:fmt(p.act),loss:fmt(r.loss,0)}),steps:[s1,tx('s1d')],ans:tx('a1.ok')};
  const F=pick([98.6,100.4,102.2,104]), C=(F-32)/1.8;
  const q2={q:tx('q2',{F:fmt(F,1)}),steps:['°C = (°F − 32) ÷ 1.8',`(${fmt(F,1)} − 32) ÷ 1.8 = ${fmt(C,1)}`],ans:tx(C>=38?'a2.yes':'a2.no',{c:fmt(C,1)})};
  const L=pick([0.5,1,1.5]), kj=L*2400, w=kj*1000/3600;
  const q3={q:tx('q3',{L:fmt(L,1)}),steps:[`${fmt(L,1)} × 2400 = ${fmt(kj)} kJ`,tx('s3b',{kj:fmt(kj),w:fmt(w,0)})],ans:tx('a3',{w:fmt(w,0)})};
  const sh=pick([300,400,500]), ls=pick([250,350,450,600]);
  const q4={q:tx('q4',{s:sh,l:ls}),steps:[tx('s4a',{s:sh,l:ls}),tx(sh>=ls?'s4y':'s4n')],ans:tx(sh>=ls?'a4y':'a4n')};
  const a5=pick([2,3,4,5]), b5=a5*pick([10,15,20,25]);
  const q5={q:tx('q5',{a:a5,b:b5}),steps:[tx('s5a'),`6 ÷ ${a5} = ${fmt(6/a5,2)} · 6 ÷ ${b5} = ${fmt(6/b5,3)}`,`${fmt(6/a5,2)} ÷ ${fmt(6/b5,3)} = ${b5/a5}`],ans:tx('a5',{k:b5/a5})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=x.raw||'', aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase();
  const fever=x.ex&&x.ex.id==='fever'||x.has(q,x.KW.fev);
  nums.forEach(n=>{ const a=aft(n); let v=null;
    if(/^w\b|^watt|^वाट|^వాట్|^வாட்|^ವ್ಯಾಟ್/.test(a)&&!n.kind){ setP('act',n.v); n.kind='used'; return; }
    if(!n.kind&&(/^°?\s*f\b|^fahrenheit/.test(a))) v=(n.v-32)/1.8;
    else if(n.kind==='angle'||(!n.kind&&/^(°|℃|c\b|celsius|degree|grad)/.test(a))) v=n.v;
    if(v==null) return; n.kind='used';
    if(fever&&v>=36.5&&v<=43) setP('set',v,tx('p.set')+' = '+fmt(v,1)+' °C'); else setP('T',v); });
  if(!nums.some(n=>n.kind==='used'&&/^w\b|^watt/.test(aft(n)))){ const A=x.KW.act||{};
    if(x.has(q,A.run)) setP('act',600,tx('und.act',{w:600})); else if(x.has(q,A.walk)) setP('act',250,tx('und.act',{w:250})); else if(x.has(q,A.rest)) setP('act',100,tx('und.act',{w:100})); } },
tests:[
  ["en","cricket match at 38 °C, batting for hours, sweating","cricket",{"T":38,"act":600}],
  ["en","winter morning at 2 °C, shivering without a jacket","winter",{"T":2}],
  ["en","fever 39 °C: why do we shiver? body temperature control","fever",{"set":39}],
  ["en","dog panting on a 35 °C day after running","dog",{"T":35,"act":600}],
  ["en","fever of 104 °F, homeostasis","fever",{"set":40}],
  ["es","partido de críquet a 38 grados, sudando, temperatura corporal","cricket",{"T":38}],
  ["es","fiebre de 39 grados, escalofríos","fever",{"set":39}],
  ["hi","क्रिकेट मैच 38 डिग्री पर, पसीना, ताप नियमन","cricket",{"T":38}],
  ["hi","ठंड की सुबह 2 डिग्री, कंपकंपी","winter",{"T":2}],
  ["te","జ్వరం 39 డిగ్రీలు, వణుకు, శరీర ఉష్ణోగ్రత నియంత్రణ","fever",{"set":39}],
  ["te","కుక్క 35 డిగ్రీల ఎండలో ఆయాసపడుతోంది","dog",{"T":35}],
  ["ta","கிரிக்கெட் போட்டி 38 டிகிரி, வியர்வை, உடல் வெப்பநிலை கட்டுப்பாடு","cricket",{"T":38}],
  ["ta","குளிர்காலக் காலை 2 டிகிரி, நடுக்கம்","winter",{"T":2}],
  ["kn","ಜ್ವರ 39 ಡಿಗ್ರಿ, ನಡುಕ, ದೇಹದ ತಾಪ ನಿಯಂತ್ರಣ","fever",{"set":39}],
  ["kn","ನಾಯಿ 35 ಡಿಗ್ರಿ ಬಿಸಿಲಿನಲ್ಲಿ ಏದುಸಿರು","dog",{"T":35}]
],
i18n:{
 en:{
  "sw.s.cricket":"A cricketer plays hard on a hot day.","sw.s.winter":"You wait for the bus on a cold winter morning.","sw.s.fever":"A child with a fever lies in bed.","sw.s.dog":"A dog rests on a hot afternoon.","sw.out":"Outside it is {T} °C, and the body makes {act} W of heat (W, watts: how much heat each second).","sw.brain.sweat":"The brain works like a <b>thermostat</b> set to {set} °C. Too hot: it turns on sweating. Too cold: it makes muscles shiver. Acting against a change like this is called <b>negative feedback</b>.","sw.brain.pant":"The brain works like a <b>thermostat</b> set to {set} °C. Too hot: it turns on panting. Too cold: it makes muscles shiver. Acting against a change like this is called <b>negative feedback</b>.","sw.lossShort":"The air takes heat from the skin: ({ex}) × 12 = {loss} W. Heat made minus heat lost: {act} − {loss} = <b>−{n} W</b> ({n} W short).","sw.lossExtra":"The air takes heat from the skin: ({ex}) × 12 = {loss} W. Heat made minus heat lost: {act} − {loss} = <b>{net} W</b> extra.","sw.gain":"The air is hotter than the skin, so it adds heat: ({T} − 34) × 12 = {gain} W. Total extra: {act} + {gain} = <b>{net} W</b>.","sw.hot.sweat":"Too much heat, so the body starts sweating: about <b>{ml} mL</b> (millilitres) of water an hour evaporates and carries heat away.","sw.hot.pant":"Too much heat, so the body starts panting: about <b>{ml} mL</b> (millilitres) of water an hour evaporates and carries heat away.","sw.cold":"Heat is being lost, so the muscles <b>shiver</b> and make about {sh} W more heat.","sw.ok":"Heat made is about equal to heat lost, so small changes in skin blood flow are enough.","sw.core":"Core: <b>{core} °C</b>.","sw.w.fever":"A core this high is a fever: see a doctor.","sw.w.heat":"Too hot: rest in the shade and drink water; heat illness needs a doctor.","sw.w.hypo":"Too cold: warm clothes and shelter are needed; get help if it gets worse.","sw.e.fever":"In a fever, germs make the brain raise its set point to {set} °C, so the body feels chilly and warms itself up. Rest, drink fluids and see a doctor.","sw.e.cricket":"That is why drinks breaks matter on a hot match day.","sw.e.winter":"A jacket traps warm air, so less heat leaves and less shivering is needed.","sw.e.dog":"Dogs sweat only through their paw pads, so they pant to lose water from the tongue.","sw.try":"Try it: move the outside temperature slider and watch the \"response\" box switch between sweating and shivering.",
  "t5":"Four ways to face a changing environment: regulate (birds and mammals keep a steady core temperature, like you at {T} °C outside); conform (most animals and nearly all plants let body temperature follow the surroundings); migrate (Siberian cranes fly to Keoladeo National Park, Bharatpur, each winter); suspend (bears hibernate, snails and fish aestivate, zooplankton enter diapause, seeds stay dormant).",
  "t6":"The key abiotic factors are temperature, water, light and soil. Organisms that tolerate a wide range are eurythermal or euryhaline (wide salt range); those that need a narrow range are stenothermal or stenohaline. Very small animals such as shrews and hummingbirds are rare in polar regions: their large surface area per volume loses heat too fast.",
  "t7":"Adaptations: the kangaroo rat of the American desert never needs to drink — it gets water by oxidising its stored fat and makes very concentrated urine; desert plants have a thick cuticle, sunken stomata, CAM photosynthesis (stomata open at night) and leaves reduced to spines (Opuntia); cold-climate mammals have short ears and limbs (Allen's rule), and seals keep warm with thick blubber.",
  "q5":"Treat a shrew as a cube of side {a} cm and a deer as a cube of side {b} cm. Compare their surface area to volume ratios: which loses heat faster for its size, and how many times faster?",
  "s5a":"For a cube: area ÷ volume = 6a² ÷ a³ = 6 ÷ a",
  "a5":"the shrew: {k} times more surface per unit volume",
  "name":"Body Temperature Control (homeostasis)","short":"set point ≈ 37 °C",
  "fsub":"negative feedback: sensors → brain → sweat or shiver → core temperature back to the set point",
  "idea":"The brain works like a thermostat. When the body is too warm it sweats and widens skin blood vessels; when too cold it shivers and narrows them.",
  "p.T":"outside temperature","p.act":"heat made by the body","p.set":"brain set point",
  "ex.cricket":"🏏 Sweating in a cricket match","ex.winter":"🥶 Shivering in winter","ex.fever":"🌡️ Fever","ex.dog":"🐕 Dog panting",
  "v.loss":"heat lost to the air","v.net":"extra heat to remove","v.resp":"response","v.core":"core temperature",
  "how.man":"sweating","how.dog":"panting",
  "t1.lose":"The body makes {act} W of heat; at {T} °C the air takes away about {loss} W without sweating.",
  "t1.gain":"The body makes {act} W of heat, and at {T} °C the hot air adds about {g} W more.",
  "t2.hot":"Too much heat ({net} W extra): the brain switches on {how}, about {sw} mL of water evaporates per hour, and skin blood vessels widen.",
  "t2.cold":"Heat is being lost ({net} W short): the brain makes the muscles shiver (about {sh} W) and narrows skin blood vessels.",
  "t2.ok":"Heat made ≈ heat lost: small changes in skin blood flow are enough.",
  "t3.ok":"This is negative feedback: sensors notice a change and the body acts against it, keeping the core near {set} °C.",
  "t3.fever":"The set point is {set} °C, {d} °C above normal: the body feels chilly and shivers until it warms up. A fever needs care: see a doctor.",
  "t3.heat":"Core rises to {core} °C: sweating cannot keep up. Rest in the shade and drink water; heat illness needs a doctor.",
  "t3.hypo":"Core falls to {core} °C: shivering cannot keep up. Warm clothes and shelter are needed; get help if it gets worse.",
  "t4.cricket":"Cricketers can lose more than a litre of sweat an hour on a hot day, so drinks breaks matter.",
  "t4.winter":"A jacket traps a layer of warm air, so less heat leaves the body and less shivering is needed.",
  "t4.fever":"In a fever, germs make the brain raise its set point. Rest, drink fluids and see a doctor, especially if the fever is high or lasts.",
  "t4.dog":"Dogs sweat only through their paw pads, so they pant: fast breathing evaporates water from the tongue and mouth.",
  "c.out":"outside {T} °C","c.core":"core {c} °C","c.doc":"fever: see a doctor",
  "c.sens":"skin sensors","c.brain":"brain (thermostat)","c.setv":"set {s} °C","c.resp":"response","c.coreT":"core temperature",
  "c.rhot":"{how} {sw} mL/h","c.rcold":"shivering {sh} W","c.rok":"skin blood flow",
  "c.neg":"negative feedback","c.wheat":"too hot: rest, shade, water","c.whypo":"too cold: warm clothes",
  "q1.hot":"On the board: {T} °C outside, the body makes {act} W and the air removes {loss} W. How much sweat must evaporate per hour? (1 mL per hour removes about 0.67 W)",
  "q1.cold":"On the board: {T} °C outside, the body makes {act} W and the air removes {loss} W. How much extra heat must shivering make?",
  "q1.ok":"On the board: {T} °C outside, the body makes {act} W and the air removes {loss} W. Is sweating or shivering needed?",
  "s1a":"Extra heat = {act} − {loss} = {net} W",
  "s1b":"Sweat = {net} ÷ 0.67 = {sw} mL per hour",
  "s1c":"The body is {net} W short, so shivering must add it",
  "s1d":"Extra heat is close to 0 W",
  "a1.hot":"About {sw} mL of sweat per hour",
  "a1.cold":"About {sh} W from shivering",
  "a1.ok":"Neither: skin blood flow is enough",
  "q2":"A thermometer shows {F} °F. What is it in °C? Is it a fever (38 °C or more)?",
  "a2.yes":"{c} °C: a fever. Rest, drink fluids and see a doctor if it is high or lasts.",
  "a2.no":"{c} °C: normal body temperature",
  "q3":"A cricketer sweats {L} L in an hour and it all evaporates. Each litre takes 2400 kJ of heat. How much heat power is removed?",
  "s3b":"{kj} kJ in 3600 s = {kj} × 1000 ÷ 3600 = {w} W",
  "a3":"About {w} W",
  "q4":"Shivering can raise heat production to about {s} W. In the cold the body loses {l} W. Can shivering keep the core temperature steady?",
  "s4a":"Compare heat made {s} W with heat lost {l} W",
  "s4y":"Heat made is enough",
  "s4n":"Heat lost is larger, so the core cools",
  "a4y":"Yes, the core stays steady",
  "a4n":"No: warm clothes or shelter are needed",
  "und.act":"heat made ≈ {w} W"
 },
 es:{
  "sw.s.cricket":"Un jugador de críquet se esfuerza mucho en un día caluroso.","sw.s.winter":"Esperas el autobús una fría mañana de invierno.","sw.s.fever":"Un niño con fiebre está en la cama.","sw.s.dog":"Un perro descansa una tarde calurosa.","sw.out":"Fuera hace {T} °C y el cuerpo produce {act} W de calor (W, vatios: cuánto calor cada segundo).","sw.brain.sweat":"El cerebro funciona como un <b>termostato</b> ajustado a {set} °C. Si hace demasiado calor, activa el sudor. Si hace demasiado frío, hace tiritar a los músculos. Actuar en contra de un cambio así se llama <b>retroalimentación negativa</b>.","sw.brain.pant":"El cerebro funciona como un <b>termostato</b> ajustado a {set} °C. Si hace demasiado calor, activa el jadeo. Si hace demasiado frío, hace tiritar a los músculos. Actuar en contra de un cambio así se llama <b>retroalimentación negativa</b>.","sw.lossShort":"El aire le quita calor a la piel: ({ex}) × 12 = {loss} W. Calor producido menos calor perdido: {act} − {loss} = <b>−{n} W</b> (faltan {n} W).","sw.lossExtra":"El aire le quita calor a la piel: ({ex}) × 12 = {loss} W. Calor producido menos calor perdido: {act} − {loss} = <b>{net} W</b> de sobra.","sw.gain":"El aire está más caliente que la piel, así que le añade calor: ({T} − 34) × 12 = {gain} W. Total de sobra: {act} + {gain} = <b>{net} W</b>.","sw.hot.sweat":"Sobra calor, así que el cuerpo empieza a sudar: unos <b>{ml} mL</b> (mililitros) de agua por hora se evaporan y se llevan el calor.","sw.hot.pant":"Sobra calor, así que el cuerpo empieza a jadear: unos <b>{ml} mL</b> (mililitros) de agua por hora se evaporan y se llevan el calor.","sw.cold":"Se está perdiendo calor, así que los músculos <b>tiritan</b> y producen unos {sh} W más de calor.","sw.ok":"El calor producido es casi igual al calor perdido, así que bastan pequeños cambios en el flujo de sangre de la piel.","sw.core":"Interior del cuerpo: <b>{core} °C</b>.","sw.w.fever":"Una temperatura interior tan alta es fiebre: consulta a un médico.","sw.w.heat":"Demasiado calor: descansa a la sombra y bebe agua; un golpe de calor necesita un médico.","sw.w.hypo":"Demasiado frío: hacen falta ropa de abrigo y un refugio; pide ayuda si empeora.","sw.e.fever":"En la fiebre, los gérmenes hacen que el cerebro suba su valor de referencia a {set} °C, así que el cuerpo siente frío y se calienta. Descansa, bebe líquidos y consulta a un médico.","sw.e.cricket":"Por eso son importantes las pausas para beber en un partido con calor.","sw.e.winter":"Una chaqueta atrapa aire caliente, así que sale menos calor y hay que tiritar menos.","sw.e.dog":"Los perros solo sudan por las almohadillas de las patas, así que jadean para perder agua por la lengua.","sw.try":"Pruébalo: mueve el control de la temperatura exterior y mira cómo el cuadro \"respuesta\" cambia entre sudar y tiritar.",
  "t5":"Cuatro formas de afrontar un ambiente que cambia: regular (aves y mamíferos mantienen estable la temperatura interna, como tú con {T} °C fuera); conformarse (casi todos los animales y casi todas las plantas dejan que su temperatura siga a la del entorno); migrar (las grullas siberianas vuelan cada invierno al Parque Nacional Keoladeo, en Bharatpur); suspender (los osos hibernan, caracoles y peces estivan, el zooplancton entra en diapausa, las semillas quedan latentes).",
  "t6":"Los factores abióticos clave son temperatura, agua, luz y suelo. Los organismos que toleran un rango amplio son euritermos o eurihalinos (amplio rango de salinidad); los que necesitan un rango estrecho son estenotermos o estenohalinos. Los animales muy pequeños, como musarañas y colibríes, escasean en las zonas polares: su gran superficie por volumen pierde calor demasiado rápido.",
  "t7":"Adaptaciones: la rata canguro del desierto americano nunca necesita beber: obtiene agua oxidando su grasa almacenada y produce orina muy concentrada; las plantas del desierto tienen cutícula gruesa, estomas hundidos, fotosíntesis CAM (estomas abiertos de noche) y hojas convertidas en espinas (Opuntia); los mamíferos de clima frío tienen orejas y patas cortas (regla de Allen), y las focas se abrigan con una gruesa capa de grasa.",
  "q5":"Imagina una musaraña como un cubo de {a} cm de lado y un ciervo como un cubo de {b} cm de lado. Compara su relación superficie/volumen: ¿cuál pierde calor más deprisa para su tamaño y cuántas veces más?",
  "s5a":"Para un cubo: superficie ÷ volumen = 6a² ÷ a³ = 6 ÷ a",
  "a5":"la musaraña: {k} veces más superficie por unidad de volumen",
  "name":"Control de la temperatura corporal (homeostasis)","short":"referencia ≈ 37 °C",
  "fsub":"retroalimentación negativa: sensores → cerebro → sudor o escalofríos → la temperatura interna vuelve al valor de referencia",
  "idea":"El cerebro funciona como un termostato. Si el cuerpo está demasiado caliente, suda y dilata los vasos de la piel; si tiene frío, tirita y los estrecha.",
  "p.T":"temperatura exterior","p.act":"calor que produce el cuerpo","p.set":"valor de referencia del cerebro",
  "ex.cricket":"🏏 Sudar en un partido de críquet","ex.winter":"🥶 Tiritar en invierno","ex.fever":"🌡️ Fiebre","ex.dog":"🐕 Perro jadeando",
  "v.loss":"calor perdido al aire","v.net":"calor extra que eliminar","v.resp":"respuesta","v.core":"temperatura interna",
  "how.man":"sudor","how.dog":"jadeo",
  "t1.lose":"El cuerpo produce {act} W de calor; a {T} °C el aire se lleva unos {loss} W sin sudar.",
  "t1.gain":"El cuerpo produce {act} W de calor y, a {T} °C, el aire caliente añade unos {g} W más.",
  "t2.hot":"Sobra calor ({net} W de más): el cerebro activa el {how}, se evaporan unos {sw} mL de agua por hora y se dilatan los vasos de la piel.",
  "t2.cold":"Se pierde calor (faltan {net} W): el cerebro hace tiritar los músculos (unos {sh} W) y estrecha los vasos de la piel.",
  "t2.ok":"Calor producido ≈ calor perdido: bastan pequeños cambios en el flujo de sangre de la piel.",
  "t3.ok":"Es retroalimentación negativa: los sensores notan un cambio y el cuerpo actúa en contra, manteniendo el interior cerca de {set} °C.",
  "t3.fever":"El valor de referencia es {set} °C, {d} °C más de lo normal: el cuerpo siente frío y tirita hasta calentarse. La fiebre requiere atención: consulta a un médico.",
  "t3.heat":"El interior sube a {core} °C: el sudor no da abasto. Descansa a la sombra y bebe agua; un golpe de calor necesita un médico.",
  "t3.hypo":"El interior baja a {core} °C: tiritar no basta. Hacen falta ropa de abrigo y refugio; pide ayuda si empeora.",
  "t4.cricket":"En un día caluroso un jugador de críquet puede perder más de un litro de sudor por hora; por eso importan las pausas para beber.",
  "t4.winter":"Un abrigo atrapa una capa de aire caliente, así que sale menos calor del cuerpo y hace falta tiritar menos.",
  "t4.fever":"En la fiebre, los gérmenes hacen que el cerebro suba su valor de referencia. Descansa, bebe líquidos y consulta a un médico, sobre todo si es alta o dura.",
  "t4.dog":"Los perros solo sudan por las almohadillas de las patas, así que jadean: la respiración rápida evapora agua de la lengua y la boca.",
  "c.out":"fuera {T} °C","c.core":"interior {c} °C","c.doc":"fiebre: consulta a un médico",
  "c.sens":"sensores de la piel","c.brain":"cerebro (termostato)","c.setv":"referencia {s} °C","c.resp":"respuesta","c.coreT":"temperatura interna",
  "c.rhot":"{how} {sw} mL/h","c.rcold":"tiritar {sh} W","c.rok":"flujo de sangre en la piel",
  "c.neg":"retroalimentación negativa","c.wheat":"demasiado calor: sombra y agua","c.whypo":"demasiado frío: abrigo",
  "q1.hot":"En la pizarra: fuera hay {T} °C, el cuerpo produce {act} W y el aire se lleva {loss} W. ¿Cuánto sudor debe evaporarse por hora? (1 mL por hora elimina unos 0.67 W)",
  "q1.cold":"En la pizarra: fuera hay {T} °C, el cuerpo produce {act} W y el aire se lleva {loss} W. ¿Cuánto calor extra deben dar los escalofríos?",
  "q1.ok":"En la pizarra: fuera hay {T} °C, el cuerpo produce {act} W y el aire se lleva {loss} W. ¿Hace falta sudar o tiritar?",
  "s1a":"Calor extra = {act} − {loss} = {net} W",
  "s1b":"Sudor = {net} ÷ 0.67 = {sw} mL por hora",
  "s1c":"Al cuerpo le faltan {net} W, que deben venir de tiritar",
  "s1d":"El calor extra es casi 0 W",
  "a1.hot":"Unos {sw} mL de sudor por hora",
  "a1.cold":"Unos {sh} W de los escalofríos",
  "a1.ok":"Ninguno: basta el flujo de sangre en la piel",
  "q2":"Un termómetro marca {F} °F. ¿Cuánto es en °C? ¿Es fiebre (38 °C o más)?",
  "a2.yes":"{c} °C: es fiebre. Descansa, bebe líquidos y consulta a un médico si es alta o dura.",
  "a2.no":"{c} °C: temperatura corporal normal",
  "q3":"Un jugador de críquet suda {L} L en una hora y todo se evapora. Cada litro se lleva 2400 kJ de calor. ¿Qué potencia de calor se elimina?",
  "s3b":"{kj} kJ en 3600 s = {kj} × 1000 ÷ 3600 = {w} W",
  "a3":"Unos {w} W",
  "q4":"Tiritando, el cuerpo puede producir unos {s} W de calor. En el frío pierde {l} W. ¿Puede tiritar mantener estable la temperatura interna?",
  "s4a":"Compara el calor producido {s} W con el perdido {l} W",
  "s4y":"El calor producido basta",
  "s4n":"Se pierde más calor, así que el interior se enfría",
  "a4y":"Sí, la temperatura interna se mantiene",
  "a4n":"No: hacen falta abrigo o refugio",
  "und.act":"calor producido ≈ {w} W"
 },
 hi:{
  "sw.s.cricket":"एक क्रिकेट खिलाड़ी गरम दिन में खूब मेहनत से खेलता है।","sw.s.winter":"आप सर्दियों की ठंडी सुबह बस का इंतज़ार कर रहे हैं।","sw.s.fever":"बुखार से पीड़ित एक बच्चा बिस्तर पर लेटा है।","sw.s.dog":"एक कुत्ता गरम दोपहर में आराम कर रहा है।","sw.out":"बाहर का ताप {T} °C है, और शरीर {act} W ऊष्मा बनाता है (W, वॉट: हर सेकंड कितनी ऊष्मा)।","sw.brain.sweat":"मस्तिष्क {set} °C पर सेट किए गए <b>थर्मोस्टेट</b> की तरह काम करता है। बहुत गरमी हो तो वह पसीना शुरू कर देता है। बहुत ठंड हो तो वह मांसपेशियों को कँपाता है। किसी बदलाव के उलट काम करने को <b>ऋणात्मक पुनर्भरण</b> कहते हैं।","sw.brain.pant":"मस्तिष्क {set} °C पर सेट किए गए <b>थर्मोस्टेट</b> की तरह काम करता है। बहुत गरमी हो तो वह हाँफना शुरू करवा देता है। बहुत ठंड हो तो वह मांसपेशियों को कँपाता है। किसी बदलाव के उलट काम करने को <b>ऋणात्मक पुनर्भरण</b> कहते हैं।","sw.lossShort":"हवा त्वचा से ऊष्मा ले लेती है: ({ex}) × 12 = {loss} W। बनी ऊष्मा में से खोई ऊष्मा घटाइए: {act} − {loss} = <b>−{n} W</b> ({n} W कम)।","sw.lossExtra":"हवा त्वचा से ऊष्मा ले लेती है: ({ex}) × 12 = {loss} W। बनी ऊष्मा में से खोई ऊष्मा घटाइए: {act} − {loss} = <b>{net} W</b> अतिरिक्त।","sw.gain":"हवा त्वचा से ज़्यादा गरम है, इसलिए वह ऊष्मा जोड़ती है: ({T} − 34) × 12 = {gain} W। कुल अतिरिक्त: {act} + {gain} = <b>{net} W</b>।","sw.hot.sweat":"ऊष्मा बहुत ज़्यादा है, इसलिए शरीर को पसीना आने लगता है: हर घंटे लगभग <b>{ml} mL</b> (मिलीलीटर) पानी भाप बनकर ऊष्मा ले जाता है।","sw.hot.pant":"ऊष्मा बहुत ज़्यादा है, इसलिए शरीर हाँफने लगता है: हर घंटे लगभग <b>{ml} mL</b> (मिलीलीटर) पानी भाप बनकर ऊष्मा ले जाता है।","sw.cold":"ऊष्मा खो रही है, इसलिए मांसपेशियाँ <b>काँपती</b> हैं और लगभग {sh} W अधिक ऊष्मा बनाती हैं।","sw.ok":"बनी ऊष्मा लगभग खोई ऊष्मा के बराबर है, इसलिए त्वचा में रक्त-प्रवाह के छोटे बदलाव काफ़ी हैं।","sw.core":"आंतरिक ताप: <b>{core} °C</b>।","sw.w.fever":"इतना ऊँचा आंतरिक ताप बुखार है: डॉक्टर को दिखाएँ।","sw.w.heat":"बहुत गरमी: छाया में आराम करें और पानी पिएँ; लू लगने पर डॉक्टर की ज़रूरत होती है।","sw.w.hypo":"बहुत ठंड: गरम कपड़े और आश्रय चाहिए; हालत बिगड़े तो मदद लें।","sw.e.fever":"बुखार में रोगाणु मस्तिष्क का निर्धारित बिंदु बढ़ाकर {set} °C कर देते हैं, इसलिए शरीर को ठंड लगती है और वह खुद को गरम करता है। आराम करें, तरल पिएँ और डॉक्टर को दिखाएँ।","sw.e.cricket":"इसीलिए गरम दिन के मैच में पानी पीने के लिए रुकना ज़रूरी है।","sw.e.winter":"जैकेट गरम हवा को रोके रखती है, इसलिए कम ऊष्मा बाहर जाती है और कम काँपना पड़ता है।","sw.e.dog":"कुत्तों को केवल पंजों की गद्दियों से पसीना आता है, इसलिए वे जीभ से पानी उड़ाने के लिए हाँफते हैं।","sw.try":"करके देखिए: बाहर के ताप वाला स्लाइडर खिसकाइए और \"प्रतिक्रिया\" वाले डिब्बे को पसीने और कंपकंपी के बीच बदलते देखिए।",
  "t5":"बदलते पर्यावरण का सामना करने के चार तरीके: नियमन (पक्षी और स्तनधारी आंतरिक ताप स्थिर रखते हैं, जैसे आप बाहर {T} °C पर); अनुरूपण (अधिकांश जंतु और लगभग सभी पौधे शरीर का ताप परिवेश जैसा होने देते हैं); प्रवास (साइबेरियाई सारस हर सर्दी भरतपुर के केवलादेव राष्ट्रीय उद्यान आते हैं); निलंबन (भालू शीतनिद्रा, घोंघे और मछलियाँ ग्रीष्मनिद्रा, प्राणिप्लवक उपरति में जाते हैं, बीज प्रसुप्त रहते हैं)।",
  "t6":"मुख्य अजैव कारक हैं ताप, जल, प्रकाश और मृदा। विस्तृत परास सहने वाले जीव पृथुतापी या पृथुलवणी (लवणता की विस्तृत परास) होते हैं; संकरी परास वाले तनुतापी या तनुलवणी। छछूँदर और गुंजन पक्षी जैसे बहुत छोटे जंतु ध्रुवीय क्षेत्रों में कम मिलते हैं: आयतन की तुलना में उनका बड़ा सतही क्षेत्रफल बहुत तेज़ी से ऊष्मा खोता है।",
  "t7":"अनुकूलन: अमेरिकी मरुस्थल का कंगारू चूहा कभी पानी नहीं पीता — वह संचित वसा के ऑक्सीकरण से जल पाता है और बहुत सांद्र मूत्र बनाता है; मरुस्थलीय पौधों में मोटी उपत्वचा, गर्तीय रंध्र, कैम प्रकाश-संश्लेषण (रंध्र रात में खुलते हैं) और काँटों में बदली पत्तियाँ (नागफनी) होती हैं; ठंडे क्षेत्रों के स्तनधारियों के कान और पैर छोटे होते हैं (ऐलन का नियम), और सील मोटी वसा परत से गर्म रहती हैं।",
  "q5":"छछूँदर को {a} cm भुजा का घन और हिरण को {b} cm भुजा का घन मानिए। उनके सतह क्षेत्रफल और आयतन के अनुपात की तुलना कीजिए: अपने आकार के हिसाब से कौन तेज़ी से ऊष्मा खोता है, और कितने गुना?",
  "s5a":"घन के लिए: क्षेत्रफल ÷ आयतन = 6a² ÷ a³ = 6 ÷ a",
  "a5":"छछूँदर: प्रति इकाई आयतन {k} गुना अधिक सतह",
  "name":"शरीर के ताप का नियंत्रण (समस्थापन)","short":"निर्धारित बिंदु ≈ 37 °C",
  "fsub":"ऋणात्मक पुनर्भरण: संवेदक → मस्तिष्क → पसीना या कंपकंपी → आंतरिक ताप वापस निर्धारित बिंदु पर",
  "idea":"मस्तिष्क थर्मोस्टेट की तरह काम करता है। शरीर अधिक गरम हो तो पसीना आता है और त्वचा की रक्त वाहिकाएँ फैलती हैं; ठंड हो तो कंपकंपी होती है और वे सिकुड़ती हैं।",
  "p.T":"बाहर का ताप","p.act":"शरीर में बनी ऊष्मा","p.set":"मस्तिष्क का निर्धारित बिंदु",
  "ex.cricket":"🏏 क्रिकेट मैच में पसीना","ex.winter":"🥶 सर्दियों में कंपकंपी","ex.fever":"🌡️ बुखार","ex.dog":"🐕 हाँफता कुत्ता",
  "v.loss":"हवा में गई ऊष्मा","v.net":"हटानी है अतिरिक्त ऊष्मा","v.resp":"प्रतिक्रिया","v.core":"आंतरिक ताप",
  "how.man":"पसीना","how.dog":"हाँफना",
  "t1.lose":"शरीर {act} W ऊष्मा बनाता है; {T} °C पर हवा बिना पसीने के लगभग {loss} W ले जाती है।",
  "t1.gain":"शरीर {act} W ऊष्मा बनाता है, और {T} °C की गरम हवा लगभग {g} W और जोड़ देती है।",
  "t2.hot":"ऊष्मा अधिक है ({net} W अतिरिक्त): मस्तिष्क {how} शुरू करता है, हर घंटे लगभग {sw} mL पानी वाष्पित होता है, और त्वचा की रक्त वाहिकाएँ फैलती हैं।",
  "t2.cold":"ऊष्मा घट रही है ({net} W कम): मस्तिष्क मांसपेशियों में कंपकंपी कराता है (लगभग {sh} W) और त्वचा की रक्त वाहिकाएँ सिकोड़ता है।",
  "t2.ok":"बनी ऊष्मा ≈ खोई ऊष्मा: त्वचा में रक्त प्रवाह के छोटे बदलाव काफ़ी हैं।",
  "t3.ok":"यह ऋणात्मक पुनर्भरण है: संवेदक बदलाव पहचानते हैं और शरीर उसके उलट काम करता है, जिससे आंतरिक ताप {set} °C के पास रहता है।",
  "t3.fever":"निर्धारित बिंदु {set} °C है, सामान्य से {d} °C अधिक: शरीर को ठंड लगती है और गरम होने तक कंपकंपी होती है। बुखार में देखभाल ज़रूरी है: डॉक्टर को दिखाएँ।",
  "t3.heat":"आंतरिक ताप {core} °C तक बढ़ता है: पसीना काफ़ी नहीं। छाया में आराम करें, पानी पिएँ; लू लगने पर डॉक्टर ज़रूरी है।",
  "t3.hypo":"आंतरिक ताप {core} °C तक गिरता है: कंपकंपी काफ़ी नहीं। गरम कपड़े और आश्रय चाहिए; हालत बिगड़े तो मदद लें।",
  "t4.cricket":"गरम दिन में क्रिकेट खिलाड़ी एक घंटे में एक लीटर से अधिक पसीना खो सकते हैं, इसलिए पानी के विराम ज़रूरी हैं।",
  "t4.winter":"जैकेट गरम हवा की एक परत रोक लेती है, इसलिए शरीर से कम ऊष्मा निकलती है और कम कंपकंपी चाहिए।",
  "t4.fever":"बुखार में रोगाणु मस्तिष्क का निर्धारित बिंदु बढ़ा देते हैं। आराम करें, तरल पिएँ और डॉक्टर को दिखाएँ, ख़ासकर अगर बुखार तेज़ हो या लंबा चले।",
  "t4.dog":"कुत्तों को केवल पंजों की गद्दियों से पसीना आता है, इसलिए वे हाँफते हैं: तेज़ साँसों से जीभ और मुँह का पानी वाष्पित होता है।",
  "c.out":"बाहर {T} °C","c.core":"आंतरिक {c} °C","c.doc":"बुखार: डॉक्टर को दिखाएँ",
  "c.sens":"त्वचा के संवेदक","c.brain":"मस्तिष्क (थर्मोस्टेट)","c.setv":"निर्धारित {s} °C","c.resp":"प्रतिक्रिया","c.coreT":"आंतरिक ताप",
  "c.rhot":"{how} {sw} mL/घंटा","c.rcold":"कंपकंपी {sh} W","c.rok":"त्वचा में रक्त प्रवाह",
  "c.neg":"ऋणात्मक पुनर्भरण","c.wheat":"बहुत गरम: छाया, पानी","c.whypo":"बहुत ठंड: गरम कपड़े",
  "q1.hot":"बोर्ड पर: बाहर {T} °C, शरीर {act} W बनाता है और हवा {loss} W ले जाती है। हर घंटे कितना पसीना वाष्पित होना चाहिए? (हर घंटे 1 mL लगभग 0.67 W हटाता है)",
  "q1.cold":"बोर्ड पर: बाहर {T} °C, शरीर {act} W बनाता है और हवा {loss} W ले जाती है। कंपकंपी को कितनी अतिरिक्त ऊष्मा बनानी होगी?",
  "q1.ok":"बोर्ड पर: बाहर {T} °C, शरीर {act} W बनाता है और हवा {loss} W ले जाती है। क्या पसीना या कंपकंपी चाहिए?",
  "s1a":"अतिरिक्त ऊष्मा = {act} − {loss} = {net} W",
  "s1b":"पसीना = {net} ÷ 0.67 = {sw} mL प्रति घंटा",
  "s1c":"शरीर में {net} W की कमी है, जो कंपकंपी से पूरी होगी",
  "s1d":"अतिरिक्त ऊष्मा लगभग 0 W है",
  "a1.hot":"लगभग {sw} mL पसीना प्रति घंटा",
  "a1.cold":"कंपकंपी से लगभग {sh} W",
  "a1.ok":"दोनों नहीं: त्वचा का रक्त प्रवाह काफ़ी है",
  "q2":"थर्मामीटर {F} °F दिखाता है। °C में यह कितना है? क्या यह बुखार है (38 °C या अधिक)?",
  "a2.yes":"{c} °C: बुखार है। आराम करें, तरल पिएँ और तेज़ या लंबा हो तो डॉक्टर को दिखाएँ।",
  "a2.no":"{c} °C: सामान्य शरीर ताप",
  "q3":"एक क्रिकेट खिलाड़ी को एक घंटे में {L} L पसीना आता है और सब वाष्पित हो जाता है। हर लीटर 2400 kJ ऊष्मा ले जाता है। कितनी ऊष्मा शक्ति हटती है?",
  "s3b":"3600 s में {kj} kJ = {kj} × 1000 ÷ 3600 = {w} W",
  "a3":"लगभग {w} W",
  "q4":"कंपकंपी से ऊष्मा उत्पादन लगभग {s} W तक बढ़ सकता है। ठंड में शरीर {l} W खोता है। क्या कंपकंपी आंतरिक ताप स्थिर रख सकती है?",
  "s4a":"बनी ऊष्मा {s} W की तुलना खोई ऊष्मा {l} W से करें",
  "s4y":"बनी ऊष्मा पर्याप्त है",
  "s4n":"खोई ऊष्मा अधिक है, इसलिए आंतरिक ताप गिरता है",
  "a4y":"हाँ, आंतरिक ताप स्थिर रहता है",
  "a4n":"नहीं: गरम कपड़े या आश्रय चाहिए",
  "und.act":"बनी ऊष्मा ≈ {w} W"
 },
 te:{
  "sw.s.cricket":"ఒక క్రికెటర్ వేడి రోజున కష్టపడి ఆడుతున్నాడు.","sw.s.winter":"చలికాలం చల్లని ఉదయం మీరు బస్సు కోసం ఎదురుచూస్తున్నారు.","sw.s.fever":"జ్వరంతో ఉన్న ఒక పిల్లవాడు మంచం మీద పడుకుని ఉన్నాడు.","sw.s.dog":"ఒక కుక్క వేడి మధ్యాహ్నం విశ్రాంతి తీసుకుంటోంది.","sw.out":"బయటి ఉష్ణోగ్రత {T} °C, శరీరం {act} W ఉష్ణాన్ని తయారుచేస్తుంది (W, వాట్లు: ప్రతి సెకనుకు ఎంత ఉష్ణం).","sw.brain.sweat":"మెదడు {set} °C కు అమర్చిన <b>థర్మోస్టాట్</b>‌లా పనిచేస్తుంది. బాగా వేడిగా ఉంటే చెమట పట్టిస్తుంది. బాగా చల్లగా ఉంటే కండరాలను వణికిస్తుంది. ఇలా మార్పుకు వ్యతిరేకంగా పనిచేయడాన్ని <b>రుణాత్మక పునఃప్రదానం</b> అంటారు.","sw.brain.pant":"మెదడు {set} °C కు అమర్చిన <b>థర్మోస్టాట్</b>‌లా పనిచేస్తుంది. బాగా వేడిగా ఉంటే ఆయాసంతో వేగంగా శ్వాస తీయిస్తుంది. బాగా చల్లగా ఉంటే కండరాలను వణికిస్తుంది. ఇలా మార్పుకు వ్యతిరేకంగా పనిచేయడాన్ని <b>రుణాత్మక పునఃప్రదానం</b> అంటారు.","sw.lossShort":"గాలి చర్మం నుంచి ఉష్ణాన్ని తీసుకుంటుంది: ({ex}) × 12 = {loss} W. తయారైన ఉష్ణం నుంచి కోల్పోయిన ఉష్ణం తీసివేస్తే: {act} − {loss} = <b>−{n} W</b> ({n} W తక్కువ).","sw.lossExtra":"గాలి చర్మం నుంచి ఉష్ణాన్ని తీసుకుంటుంది: ({ex}) × 12 = {loss} W. తయారైన ఉష్ణం నుంచి కోల్పోయిన ఉష్ణం తీసివేస్తే: {act} − {loss} = <b>{net} W</b> అదనం.","sw.gain":"గాలి చర్మం కంటే వేడిగా ఉంది, కాబట్టి అది ఉష్ణాన్ని కలుపుతుంది: ({T} − 34) × 12 = {gain} W. మొత్తం అదనం: {act} + {gain} = <b>{net} W</b>.","sw.hot.sweat":"ఉష్ణం చాలా ఎక్కువ, కాబట్టి శరీరానికి చెమట పట్టడం మొదలవుతుంది: గంటకు సుమారు <b>{ml} mL</b> (మిల్లీలీటర్లు) నీరు ఆవిరై ఉష్ణాన్ని తీసుకుపోతుంది.","sw.hot.pant":"ఉష్ణం చాలా ఎక్కువ, కాబట్టి శరీరం ఆయాసపడటం మొదలుపెడుతుంది: గంటకు సుమారు <b>{ml} mL</b> (మిల్లీలీటర్లు) నీరు ఆవిరై ఉష్ణాన్ని తీసుకుపోతుంది.","sw.cold":"ఉష్ణం పోతోంది, కాబట్టి కండరాలు <b>వణుకుతాయి</b>, సుమారు {sh} W ఎక్కువ ఉష్ణాన్ని తయారుచేస్తాయి.","sw.ok":"తయారైన ఉష్ణం, కోల్పోయిన ఉష్ణం దాదాపు సమానం, కాబట్టి చర్మంలో రక్త ప్రవాహంలో చిన్న మార్పులు సరిపోతాయి.","sw.core":"అంతర ఉష్ణోగ్రత: <b>{core} °C</b>.","sw.w.fever":"అంతర ఉష్ణోగ్రత ఇంత ఎక్కువగా ఉంటే అది జ్వరం: వైద్యుడిని సంప్రదించండి.","sw.w.heat":"చాలా వేడి: నీడలో విశ్రాంతి తీసుకుని నీళ్లు తాగండి; వడదెబ్బకు వైద్యుడు అవసరం.","sw.w.hypo":"చాలా చలి: వెచ్చని బట్టలు, ఆశ్రయం అవసరం; పరిస్థితి దిగజారితే సహాయం తీసుకోండి.","sw.e.fever":"జ్వరంలో సూక్ష్మజీవులు మెదడు నిర్ధారిత స్థాయిని {set} °C కు పెంచుతాయి, కాబట్టి శరీరానికి చలిగా అనిపించి అది తనను తాను వేడి చేసుకుంటుంది. విశ్రాంతి తీసుకోండి, ద్రవాలు తాగండి, వైద్యుడిని సంప్రదించండి.","sw.e.cricket":"అందుకే వేడి రోజున మ్యాచ్‌లో నీళ్లు తాగే విరామాలు ముఖ్యం.","sw.e.winter":"జాకెట్ వెచ్చని గాలిని పట్టి ఉంచుతుంది, కాబట్టి తక్కువ ఉష్ణం బయటికి పోతుంది, తక్కువ వణుకు సరిపోతుంది.","sw.e.dog":"కుక్కలకు పాదాల మెత్తల ద్వారా మాత్రమే చెమట పడుతుంది, కాబట్టి నాలుక నుంచి నీటిని పోగొట్టడానికి అవి ఆయాసపడతాయి.","sw.try":"ప్రయత్నించండి: బయటి ఉష్ణోగ్రత స్లైడర్‌ను కదిలించి, \"ప్రతిస్పందన\" పెట్టె చెమట, వణుకు మధ్య మారడం చూడండి.",
  "t5":"మారే పర్యావరణాన్ని ఎదుర్కొనే నాలుగు మార్గాలు: నియంత్రణ (పక్షులు, క్షీరదాలు అంతర ఉష్ణోగ్రతను స్థిరంగా ఉంచుతాయి, బయట {T} °C ఉన్నా మీలాగే); అనుసరణ (చాలా జంతువులు, దాదాపు అన్ని మొక్కలు శరీర ఉష్ణోగ్రతను పరిసరాలను అనుసరించనిస్తాయి); వలస (సైబీరియన్ కొంగలు ప్రతి శీతాకాలం భరత్‌పూర్ కేవలాదేవ్ జాతీయ ఉద్యానవనానికి వస్తాయి); నిలుపుదల (ఎలుగుబంట్లు శీతనిద్ర, నత్తలు, చేపలు గ్రీష్మనిద్ర, జంతుప్లవకాలు డయాపాజ్‌లోకి, విత్తనాలు సుప్తావస్థలో).",
  "t6":"ముఖ్య నిర్జీవ కారకాలు ఉష్ణోగ్రత, నీరు, కాంతి, నేల. విస్తృత పరిధిని తట్టుకునేవి యూరీథర్మల్ లేదా యూరీహాలైన్ (విస్తృత లవణ పరిధి); ఇరుకు పరిధి కావాల్సినవి స్టెనోథర్మల్ లేదా స్టెనోహాలైన్. చుంచులు, హమ్మింగ్ పక్షుల వంటి చాలా చిన్న జంతువులు ధ్రువ ప్రాంతాల్లో అరుదు: ఘనపరిమాణంతో పోలిస్తే వాటి పెద్ద ఉపరితల వైశాల్యం వేడిని చాలా వేగంగా కోల్పోతుంది.",
  "t7":"అనుకూలనాలు: అమెరికా ఎడారి కంగారూ ఎలుక ఎప్పుడూ నీరు తాగదు — నిల్వ కొవ్వును ఆక్సీకరణం చేసి నీరు పొందుతుంది, చాలా గాఢమైన మూత్రం విసర్జిస్తుంది; ఎడారి మొక్కల్లో మందమైన అవభాసిని, లోతైన పత్రరంధ్రాలు, కామ్ కిరణజన్యసంయోగక్రియ (రాత్రి పత్రరంధ్రాలు తెరుచుకుంటాయి), ముళ్ళుగా మారిన ఆకులు (నాగజెముడు) ఉంటాయి; చల్లని ప్రాంత క్షీరదాలకు చిన్న చెవులు, కాళ్ళు (అలెన్ నియమం), సీళ్ళు మందమైన కొవ్వు పొరతో వెచ్చగా ఉంటాయి.",
  "q5":"చుంచును {a} cm భుజం గల ఘనంగా, జింకను {b} cm భుజం గల ఘనంగా భావించండి. వాటి ఉపరితల వైశాల్యం, ఘనపరిమాణ నిష్పత్తులను పోల్చండి: తన పరిమాణానికి ఏది వేగంగా వేడి కోల్పోతుంది, ఎన్ని రెట్లు?",
  "s5a":"ఘనానికి: వైశాల్యం ÷ ఘనపరిమాణం = 6a² ÷ a³ = 6 ÷ a",
  "a5":"చుంచు: ప్రమాణ ఘనపరిమాణానికి {k} రెట్లు ఎక్కువ ఉపరితలం",
  "name":"శరీర ఉష్ణోగ్రత నియంత్రణ (సమస్థితి)","short":"నిర్ధారిత స్థాయి ≈ 37 °C",
  "fsub":"రుణాత్మక పునఃప్రదానం: గ్రాహకాలు → మెదడు → చెమట లేదా వణుకు → అంతర ఉష్ణోగ్రత తిరిగి నిర్ధారిత స్థాయికి",
  "idea":"మెదడు థర్మోస్టాట్‌లా పనిచేస్తుంది. శరీరం ఎక్కువ వేడెక్కితే చెమట పడుతుంది, చర్మ రక్తనాళాలు వెడల్పవుతాయి; చల్లబడితే వణుకు వస్తుంది, అవి ముడుచుకుంటాయి.",
  "p.T":"బయటి ఉష్ణోగ్రత","p.act":"శరీరం ఉత్పత్తి చేసే ఉష్ణం","p.set":"మెదడు నిర్ధారిత స్థాయి",
  "ex.cricket":"🏏 క్రికెట్ మ్యాచ్‌లో చెమట","ex.winter":"🥶 చలికాలంలో వణుకు","ex.fever":"🌡️ జ్వరం","ex.dog":"🐕 ఆయాసపడే కుక్క",
  "v.loss":"గాలికి పోయే ఉష్ణం","v.net":"తొలగించాల్సిన అదనపు ఉష్ణం","v.resp":"ప్రతిస్పందన","v.core":"అంతర ఉష్ణోగ్రత",
  "how.man":"చెమట","how.dog":"ఆయాసం",
  "t1.lose":"శరీరం {act} W ఉష్ణం తయారుచేస్తుంది; {T} °C వద్ద చెమట లేకుండానే గాలి సుమారు {loss} W తీసుకుపోతుంది.",
  "t1.gain":"శరీరం {act} W ఉష్ణం తయారుచేస్తుంది, {T} °C వేడి గాలి మరో {g} W కలుపుతుంది.",
  "t2.hot":"ఉష్ణం ఎక్కువ ({net} W అదనం): మెదడు {how} ప్రారంభిస్తుంది, గంటకు సుమారు {sw} mL నీరు ఆవిరవుతుంది, చర్మ రక్తనాళాలు వెడల్పవుతాయి.",
  "t2.cold":"ఉష్ణం పోతోంది ({net} W తక్కువ): మెదడు కండరాలను వణికిస్తుంది (సుమారు {sh} W), చర్మ రక్తనాళాలను సంకోచింపజేస్తుంది.",
  "t2.ok":"తయారైన ఉష్ణం ≈ పోయిన ఉష్ణం: చర్మంలో రక్త ప్రవాహంలో చిన్న మార్పులు చాలు.",
  "t3.ok":"ఇది రుణాత్మక పునఃప్రదానం: గ్రాహకాలు మార్పును గుర్తిస్తాయి, శరీరం దానికి వ్యతిరేకంగా పనిచేసి అంతర ఉష్ణోగ్రతను {set} °C దగ్గర ఉంచుతుంది.",
  "t3.fever":"నిర్ధారిత స్థాయి {set} °C, సాధారణం కంటే {d} °C ఎక్కువ: శరీరానికి చలిగా అనిపించి వేడెక్కే వరకు వణుకుతుంది. జ్వరానికి జాగ్రత్త అవసరం: వైద్యుడిని సంప్రదించండి.",
  "t3.heat":"అంతర ఉష్ణోగ్రత {core} °C కి పెరుగుతుంది: చెమట సరిపోదు. నీడలో విశ్రాంతి తీసుకుని నీరు తాగండి; వడదెబ్బకు వైద్యుడు అవసరం.",
  "t3.hypo":"అంతర ఉష్ణోగ్రత {core} °C కి పడిపోతుంది: వణుకు సరిపోదు. వెచ్చని దుస్తులు, ఆశ్రయం కావాలి; పరిస్థితి దిగజారితే సహాయం తీసుకోండి.",
  "t4.cricket":"వేడి రోజున క్రికెటర్లు గంటకు లీటరు కంటే ఎక్కువ చెమట కోల్పోవచ్చు, అందుకే నీటి విరామాలు ముఖ్యం.",
  "t4.winter":"జాకెట్ వెచ్చని గాలి పొరను బంధిస్తుంది, కాబట్టి శరీరం నుండి తక్కువ ఉష్ణం పోతుంది, తక్కువ వణుకు సరిపోతుంది.",
  "t4.fever":"జ్వరంలో సూక్ష్మజీవులు మెదడు నిర్ధారిత స్థాయిని పెంచుతాయి. విశ్రాంతి తీసుకోండి, ద్రవాలు తాగండి, జ్వరం ఎక్కువైనా లేదా తగ్గకపోయినా వైద్యుడిని సంప్రదించండి.",
  "t4.dog":"కుక్కలకు పాదాల మెత్తల ద్వారా మాత్రమే చెమట పడుతుంది, అందుకే అవి ఆయాసపడతాయి: వేగమైన శ్వాస నాలుక, నోటి నుండి నీటిని ఆవిరి చేస్తుంది.",
  "c.out":"బయట {T} °C","c.core":"అంతర {c} °C","c.doc":"జ్వరం: వైద్యుడిని సంప్రదించండి",
  "c.sens":"చర్మ గ్రాహకాలు","c.brain":"మెదడు (థర్మోస్టాట్)","c.setv":"నిర్ధారిత {s} °C","c.resp":"ప్రతిస్పందన","c.coreT":"అంతర ఉష్ణోగ్రత",
  "c.rhot":"{how} {sw} mL/గం","c.rcold":"వణుకు {sh} W","c.rok":"చర్మ రక్త ప్రవాహం",
  "c.neg":"రుణాత్మక పునఃప్రదానం","c.wheat":"చాలా వేడి: నీడ, నీరు","c.whypo":"చాలా చలి: వెచ్చని దుస్తులు",
  "q1.hot":"బోర్డుపై: బయట {T} °C, శరీరం {act} W తయారుచేస్తుంది, గాలి {loss} W తీసుకుపోతుంది. గంటకు ఎంత చెమట ఆవిరవ్వాలి? (గంటకు 1 mL సుమారు 0.67 W తొలగిస్తుంది)",
  "q1.cold":"బోర్డుపై: బయట {T} °C, శరీరం {act} W తయారుచేస్తుంది, గాలి {loss} W తీసుకుపోతుంది. వణుకు ఎంత అదనపు ఉష్ణం ఇవ్వాలి?",
  "q1.ok":"బోర్డుపై: బయట {T} °C, శరీరం {act} W తయారుచేస్తుంది, గాలి {loss} W తీసుకుపోతుంది. చెమట లేదా వణుకు అవసరమా?",
  "s1a":"అదనపు ఉష్ణం = {act} − {loss} = {net} W",
  "s1b":"చెమట = {net} ÷ 0.67 = గంటకు {sw} mL",
  "s1c":"శరీరానికి {net} W తక్కువ, అది వణుకు నుండి రావాలి",
  "s1d":"అదనపు ఉష్ణం దాదాపు 0 W",
  "a1.hot":"గంటకు సుమారు {sw} mL చెమట",
  "a1.cold":"వణుకు నుండి సుమారు {sh} W",
  "a1.ok":"రెండూ అక్కర్లేదు: చర్మ రక్త ప్రవాహం చాలు",
  "q2":"థర్మామీటరు {F} °F చూపిస్తోంది. ఇది °C లో ఎంత? ఇది జ్వరమా (38 °C లేదా ఎక్కువ)?",
  "a2.yes":"{c} °C: జ్వరం. విశ్రాంతి తీసుకోండి, ద్రవాలు తాగండి, ఎక్కువైనా తగ్గకపోయినా వైద్యుడిని సంప్రదించండి.",
  "a2.no":"{c} °C: సాధారణ శరీర ఉష్ణోగ్రత",
  "q3":"ఒక క్రికెటర్‌కు గంటలో {L} L చెమట పట్టి మొత్తం ఆవిరవుతుంది. ఒక్కో లీటరు 2400 kJ ఉష్ణం తీసుకుపోతుంది. ఎంత ఉష్ణ సామర్థ్యం తొలగిపోతుంది?",
  "s3b":"3600 s లో {kj} kJ = {kj} × 1000 ÷ 3600 = {w} W",
  "a3":"సుమారు {w} W",
  "q4":"వణుకుతో ఉష్ణ ఉత్పత్తి సుమారు {s} W వరకు పెరగవచ్చు. చలిలో శరీరం {l} W కోల్పోతుంది. వణుకు అంతర ఉష్ణోగ్రతను స్థిరంగా ఉంచగలదా?",
  "s4a":"తయారైన ఉష్ణం {s} W ను పోయిన ఉష్ణం {l} W తో పోల్చండి",
  "s4y":"తయారైన ఉష్ణం సరిపోతుంది",
  "s4n":"పోయే ఉష్ణం ఎక్కువ, కాబట్టి అంతర ఉష్ణోగ్రత తగ్గుతుంది",
  "a4y":"అవును, అంతర ఉష్ణోగ్రత స్థిరంగా ఉంటుంది",
  "a4n":"లేదు: వెచ్చని దుస్తులు లేదా ఆశ్రయం కావాలి",
  "und.act":"తయారైన ఉష్ణం ≈ {w} W"
 },
 ta:{
  "sw.s.cricket":"ஒரு கிரிக்கெட் வீரர் வெப்பமான நாளில் கடுமையாக விளையாடுகிறார்.","sw.s.winter":"குளிர்காலக் காலையில் நீங்கள் பேருந்துக்காகக் காத்திருக்கிறீர்கள்.","sw.s.fever":"காய்ச்சல் உள்ள ஒரு குழந்தை படுக்கையில் படுத்திருக்கிறது.","sw.s.dog":"வெப்பமான மதியம் ஒரு நாய் ஓய்வெடுக்கிறது.","sw.out":"வெளி வெப்பநிலை {T} °C, உடல் {act} W வெப்பத்தை உருவாக்குகிறது (W, வாட்: ஒவ்வொரு விநாடியும் எவ்வளவு வெப்பம்).","sw.brain.sweat":"மூளை {set} °C இல் அமைக்கப்பட்ட ஒரு <b>வெப்பநிலைச் சீராக்கி</b> போலச் செயல்படுகிறது. மிகவும் சூடானால் வியர்வையைத் தொடங்குகிறது. மிகவும் குளிர்ந்தால் தசைகளை நடுங்கச் செய்கிறது. இப்படி ஒரு மாற்றத்துக்கு எதிராகச் செயல்படுவது <b>எதிர்மறைப் பின்னூட்டம்</b> எனப்படும்.","sw.brain.pant":"மூளை {set} °C இல் அமைக்கப்பட்ட ஒரு <b>வெப்பநிலைச் சீராக்கி</b> போலச் செயல்படுகிறது. மிகவும் சூடானால் மூச்சிரைப்பைத் தொடங்குகிறது. மிகவும் குளிர்ந்தால் தசைகளை நடுங்கச் செய்கிறது. இப்படி ஒரு மாற்றத்துக்கு எதிராகச் செயல்படுவது <b>எதிர்மறைப் பின்னூட்டம்</b> எனப்படும்.","sw.lossShort":"காற்று தோலிலிருந்து வெப்பத்தை எடுக்கிறது: ({ex}) × 12 = {loss} W. உருவான வெப்பத்திலிருந்து இழந்த வெப்பத்தைக் கழித்தால்: {act} − {loss} = <b>−{n} W</b> ({n} W குறைவு).","sw.lossExtra":"காற்று தோலிலிருந்து வெப்பத்தை எடுக்கிறது: ({ex}) × 12 = {loss} W. உருவான வெப்பத்திலிருந்து இழந்த வெப்பத்தைக் கழித்தால்: {act} − {loss} = <b>{net} W</b> கூடுதல்.","sw.gain":"காற்று தோலை விடச் சூடாக உள்ளது, எனவே அது வெப்பத்தைச் சேர்க்கிறது: ({T} − 34) × 12 = {gain} W. மொத்தக் கூடுதல்: {act} + {gain} = <b>{net} W</b>.","sw.hot.sweat":"வெப்பம் அதிகம், எனவே உடல் வியர்க்கத் தொடங்குகிறது: மணிக்கு ஏறக்குறைய <b>{ml} mL</b> (மில்லிலிட்டர்) நீர் ஆவியாகி வெப்பத்தை எடுத்துச் செல்கிறது.","sw.hot.pant":"வெப்பம் அதிகம், எனவே உடல் மூச்சிரைக்கத் தொடங்குகிறது: மணிக்கு ஏறக்குறைய <b>{ml} mL</b> (மில்லிலிட்டர்) நீர் ஆவியாகி வெப்பத்தை எடுத்துச் செல்கிறது.","sw.cold":"வெப்பம் இழக்கப்படுகிறது, எனவே தசைகள் <b>நடுங்கி</b> ஏறக்குறைய {sh} W கூடுதல் வெப்பத்தை உருவாக்குகின்றன.","sw.ok":"உருவாகும் வெப்பமும் இழக்கும் வெப்பமும் ஏறக்குறைய சமம், எனவே தோலில் இரத்த ஓட்டத்தின் சிறிய மாற்றங்களே போதும்.","sw.core":"உள் வெப்பநிலை: <b>{core} °C</b>.","sw.w.fever":"உள் வெப்பநிலை இவ்வளவு அதிகமாக இருந்தால் அது காய்ச்சல்: மருத்துவரை அணுகுங்கள்.","sw.w.heat":"மிகவும் சூடு: நிழலில் ஓய்வெடுத்து நீர் குடியுங்கள்; வெப்பத் தாக்கத்துக்கு மருத்துவர் தேவை.","sw.w.hypo":"மிகவும் குளிர்: கதகதப்பான உடைகளும் தங்குமிடமும் தேவை; நிலை மோசமானால் உதவி பெறுங்கள்.","sw.e.fever":"காய்ச்சலில் கிருமிகள் மூளையின் நிர்ணய அளவை {set} °C ஆக உயர்த்துகின்றன, எனவே உடலுக்குக் குளிர்வது போலத் தோன்றி அது தன்னைச் சூடாக்கிக்கொள்கிறது. ஓய்வெடுங்கள், நீராகாரம் அருந்துங்கள், மருத்துவரை அணுகுங்கள்.","sw.e.cricket":"அதனால்தான் வெப்பமான நாளில் போட்டியின் நடுவே நீர் அருந்தும் இடைவேளைகள் முக்கியம்.","sw.e.winter":"ஜாக்கெட் சூடான காற்றைப் பிடித்து வைக்கிறது, எனவே குறைவான வெப்பமே வெளியேறுகிறது, குறைவான நடுக்கமே போதும்.","sw.e.dog":"நாய்களுக்குக் கால் மெத்தைகள் வழியாக மட்டுமே வியர்க்கும், எனவே நாக்கிலிருந்து நீரை இழக்க அவை மூச்சிரைக்கின்றன.","sw.try":"முயன்று பாருங்கள்: வெளி வெப்பநிலை நகர்த்தியை நகர்த்தி, \"எதிர்வினை\" பெட்டி வியர்வைக்கும் நடுக்கத்துக்கும் இடையே மாறுவதைப் பாருங்கள்.",
  "t5":"மாறும் சூழலை எதிர்கொள்ள நான்கு வழிகள்: ஒழுங்குபடுத்துதல் (பறவைகளும் பாலூட்டிகளும் உள் வெப்பநிலையை நிலையாக வைக்கின்றன, வெளியே {T} °C இருந்தாலும் நீங்கள் போல); ஒத்துப்போதல் (பெரும்பாலான விலங்குகளும் ஏறக்குறைய எல்லாத் தாவரங்களும் உடல் வெப்பநிலையைச் சூழலைப் பின்பற்ற விடுகின்றன); வலசை போதல் (சைபீரியக் கொக்குகள் ஒவ்வொரு குளிர்காலமும் பரத்பூர் கேவலாதேவ் தேசியப் பூங்காவுக்கு வருகின்றன); நிறுத்திவைத்தல் (கரடிகள் குளிர்கால உறக்கம், நத்தைகளும் மீன்களும் கோடை உறக்கம், விலங்கு மிதவைவாழிகள் வளர்ச்சி நிறுத்தம், விதைகள் உறக்கநிலை).",
  "t6":"முக்கிய உயிரற்ற காரணிகள் வெப்பநிலை, நீர், ஒளி, மண். பரந்த வரம்பைத் தாங்குபவை அகல்வெப்பநிலை அல்லது அகல்உப்புநிலை உயிரிகள்; குறுகிய வரம்பு தேவைப்படுபவை குறுவெப்பநிலை அல்லது குறுஉப்புநிலை உயிரிகள். மூஞ்சூறு, ரீங்காரப் பறவை போன்ற மிகச் சிறிய விலங்குகள் துருவப் பகுதிகளில் அரிது: பருமனுக்கு ஏற்ப அவற்றின் பெரிய பரப்பு வெப்பத்தை மிக விரைவாக இழக்கிறது.",
  "t7":"தகவமைப்புகள்: அமெரிக்கப் பாலைவனக் கங்காரு எலி ஒருபோதும் நீர் குடிப்பதில்லை — சேமித்த கொழுப்பை ஆக்சிஜனேற்றம் செய்து நீர் பெறுகிறது, மிகச் செறிவான சிறுநீரை வெளியேற்றுகிறது; பாலைவனத் தாவரங்களில் தடித்த கியூட்டிக்கிள், உள்ளமிழ்ந்த இலைத்துளைகள், கேம் ஒளிச்சேர்க்கை (இரவில் இலைத்துளைகள் திறக்கும்), முட்களாக மாறிய இலைகள் (சப்பாத்திக்கள்ளி) உள்ளன; குளிர்ப் பகுதிப் பாலூட்டிகளுக்குச் சிறிய காதுகளும் கால்களும் (ஆலன் விதி), சீல்கள் தடித்த கொழுப்பு அடுக்கால் வெப்பமாக இருக்கின்றன.",
  "q5":"மூஞ்சூறை {a} cm பக்கமுள்ள கனசதுரமாகவும் மானை {b} cm பக்கமுள்ள கனசதுரமாகவும் கொள்க. அவற்றின் பரப்பு-பருமன் விகிதங்களை ஒப்பிடுக: தன் அளவுக்கு எது வேகமாக வெப்பம் இழக்கிறது, எத்தனை மடங்கு?",
  "s5a":"கனசதுரத்துக்கு: பரப்பு ÷ பருமன் = 6a² ÷ a³ = 6 ÷ a",
  "a5":"மூஞ்சூறு: ஓரலகு பருமனுக்கு {k} மடங்கு அதிகப் பரப்பு",
  "name":"உடல் வெப்பநிலை கட்டுப்பாடு (சமநிலை பேணல்)","short":"நிர்ணய அளவு ≈ 37 °C",
  "fsub":"எதிர்மறைப் பின்னூட்டம்: உணரிகள் → மூளை → வியர்வை அல்லது நடுக்கம் → உள் வெப்பநிலை மீண்டும் நிர்ணய அளவுக்கு",
  "idea":"மூளை ஒரு வெப்பநிலைச் சீராக்கி போலச் செயல்படுகிறது. உடல் அதிகம் சூடானால் வியர்க்கிறது, தோல் இரத்தக் குழாய்கள் விரிகின்றன; குளிரானால் நடுங்குகிறது, அவை சுருங்குகின்றன.",
  "p.T":"வெளி வெப்பநிலை","p.act":"உடல் உருவாக்கும் வெப்பம்","p.set":"மூளையின் நிர்ணய அளவு",
  "ex.cricket":"🏏 கிரிக்கெட் போட்டியில் வியர்வை","ex.winter":"🥶 குளிர்காலத்தில் நடுக்கம்","ex.fever":"🌡️ காய்ச்சல்","ex.dog":"🐕 மூச்சிரைக்கும் நாய்",
  "v.loss":"காற்றுக்குச் செல்லும் வெப்பம்","v.net":"நீக்க வேண்டிய கூடுதல் வெப்பம்","v.resp":"எதிர்வினை","v.core":"உள் வெப்பநிலை",
  "how.man":"வியர்வை","how.dog":"மூச்சிரைப்பு",
  "t1.lose":"உடல் {act} W வெப்பம் உருவாக்குகிறது; {T} °C இல் வியர்வை இல்லாமலே காற்று சுமார் {loss} W எடுத்துச் செல்கிறது.",
  "t1.gain":"உடல் {act} W வெப்பம் உருவாக்குகிறது; {T} °C சூடான காற்று மேலும் சுமார் {g} W சேர்க்கிறது.",
  "t2.hot":"வெப்பம் அதிகம் ({net} W கூடுதல்): மூளை {how} தொடங்குகிறது, மணிக்கு சுமார் {sw} mL நீர் ஆவியாகிறது, தோல் இரத்தக் குழாய்கள் விரிகின்றன.",
  "t2.cold":"வெப்பம் இழக்கப்படுகிறது ({net} W குறைவு): மூளை தசைகளை நடுங்கச் செய்கிறது (சுமார் {sh} W), தோல் இரத்தக் குழாய்களைச் சுருக்குகிறது.",
  "t2.ok":"உருவான வெப்பம் ≈ இழந்த வெப்பம்: தோலில் இரத்த ஓட்டத்தில் சிறு மாற்றங்கள் போதும்.",
  "t3.ok":"இது எதிர்மறைப் பின்னூட்டம்: உணரிகள் மாற்றத்தைக் கண்டறிகின்றன, உடல் அதற்கு எதிராகச் செயல்பட்டு உள் வெப்பநிலையை {set} °C அருகே வைக்கிறது.",
  "t3.fever":"நிர்ணய அளவு {set} °C, இயல்பை விட {d} °C அதிகம்: உடல் குளிர்வதாக உணர்ந்து சூடாகும் வரை நடுங்குகிறது. காய்ச்சலுக்குக் கவனம் தேவை: மருத்துவரை அணுகுங்கள்.",
  "t3.heat":"உள் வெப்பநிலை {core} °C வரை உயர்கிறது: வியர்வை போதவில்லை. நிழலில் ஓய்வெடுத்து நீர் அருந்துங்கள்; வெப்பத் தாக்குக்கு மருத்துவர் தேவை.",
  "t3.hypo":"உள் வெப்பநிலை {core} °C வரை குறைகிறது: நடுக்கம் போதவில்லை. கதகதப்பான உடைகளும் தங்குமிடமும் தேவை; மோசமானால் உதவி பெறுங்கள்.",
  "t4.cricket":"வெப்பமான நாளில் கிரிக்கெட் வீரர்கள் மணிக்கு ஒரு லிட்டருக்கு மேல் வியர்வை இழக்கலாம்; அதனால் நீர் இடைவேளைகள் முக்கியம்.",
  "t4.winter":"மேலங்கி கதகதப்பான காற்றின் ஓர் அடுக்கைத் தேக்குகிறது; எனவே உடலிலிருந்து குறைந்த வெப்பம் வெளியேறுகிறது, குறைந்த நடுக்கமே தேவை.",
  "t4.fever":"காய்ச்சலில் கிருமிகள் மூளையின் நிர்ணய அளவை உயர்த்துகின்றன. ஓய்வெடுங்கள், நீராகாரம் அருந்துங்கள், காய்ச்சல் அதிகமானால் அல்லது நீடித்தால் மருத்துவரை அணுகுங்கள்.",
  "t4.dog":"நாய்களுக்குக் கால் மெத்தைகள் வழியாக மட்டுமே வியர்க்கும்; அதனால் அவை மூச்சிரைக்கின்றன: வேகமான மூச்சு நாக்கு, வாயிலிருந்து நீரை ஆவியாக்குகிறது.",
  "c.out":"வெளியே {T} °C","c.core":"உள் {c} °C","c.doc":"காய்ச்சல்: மருத்துவரை அணுகுங்கள்",
  "c.sens":"தோல் உணரிகள்","c.brain":"மூளை (சீராக்கி)","c.setv":"நிர்ணயம் {s} °C","c.resp":"எதிர்வினை","c.coreT":"உள் வெப்பநிலை",
  "c.rhot":"{how} {sw} mL/மணி","c.rcold":"நடுக்கம் {sh} W","c.rok":"தோல் இரத்த ஓட்டம்",
  "c.neg":"எதிர்மறைப் பின்னூட்டம்","c.wheat":"அதிக வெப்பம்: நிழல், நீர்","c.whypo":"அதிக குளிர்: கதகதப்பான உடை",
  "q1.hot":"பலகையில்: வெளியே {T} °C, உடல் {act} W உருவாக்குகிறது, காற்று {loss} W எடுக்கிறது. மணிக்கு எவ்வளவு வியர்வை ஆவியாக வேண்டும்? (மணிக்கு 1 mL சுமார் 0.67 W நீக்கும்)",
  "q1.cold":"பலகையில்: வெளியே {T} °C, உடல் {act} W உருவாக்குகிறது, காற்று {loss} W எடுக்கிறது. நடுக்கம் எவ்வளவு கூடுதல் வெப்பம் தர வேண்டும்?",
  "q1.ok":"பலகையில்: வெளியே {T} °C, உடல் {act} W உருவாக்குகிறது, காற்று {loss} W எடுக்கிறது. வியர்வை அல்லது நடுக்கம் தேவையா?",
  "s1a":"கூடுதல் வெப்பம் = {act} − {loss} = {net} W",
  "s1b":"வியர்வை = {net} ÷ 0.67 = மணிக்கு {sw} mL",
  "s1c":"உடலுக்கு {net} W குறைவு; அது நடுக்கத்தால் வர வேண்டும்",
  "s1d":"கூடுதல் வெப்பம் ஏறக்குறைய 0 W",
  "a1.hot":"மணிக்கு சுமார் {sw} mL வியர்வை",
  "a1.cold":"நடுக்கத்திலிருந்து சுமார் {sh} W",
  "a1.ok":"இரண்டும் தேவையில்லை: தோல் இரத்த ஓட்டம் போதும்",
  "q2":"வெப்பமானி {F} °F காட்டுகிறது. இது °C இல் எவ்வளவு? இது காய்ச்சலா (38 °C அல்லது அதிகம்)?",
  "a2.yes":"{c} °C: காய்ச்சல். ஓய்வெடுங்கள், நீராகாரம் அருந்துங்கள், அதிகமானால் அல்லது நீடித்தால் மருத்துவரை அணுகுங்கள்.",
  "a2.no":"{c} °C: இயல்பான உடல் வெப்பநிலை",
  "q3":"ஒரு கிரிக்கெட் வீரருக்கு ஒரு மணி நேரத்தில் {L} L வியர்வை வந்து முழுவதும் ஆவியாகிறது. ஒவ்வொரு லிட்டரும் 2400 kJ வெப்பம் எடுக்கிறது. எவ்வளவு வெப்பத் திறன் நீக்கப்படுகிறது?",
  "s3b":"3600 s இல் {kj} kJ = {kj} × 1000 ÷ 3600 = {w} W",
  "a3":"சுமார் {w} W",
  "q4":"நடுக்கத்தால் வெப்ப உற்பத்தி சுமார் {s} W வரை உயரலாம். குளிரில் உடல் {l} W இழக்கிறது. நடுக்கம் உள் வெப்பநிலையை நிலையாக வைக்குமா?",
  "s4a":"உருவான வெப்பம் {s} W ஐ இழந்த வெப்பம் {l} W உடன் ஒப்பிடுக",
  "s4y":"உருவான வெப்பம் போதுமானது",
  "s4n":"இழக்கும் வெப்பம் அதிகம்; எனவே உள் வெப்பநிலை குறைகிறது",
  "a4y":"ஆம், உள் வெப்பநிலை நிலையாக இருக்கும்",
  "a4n":"இல்லை: கதகதப்பான உடை அல்லது தங்குமிடம் தேவை",
  "und.act":"உருவான வெப்பம் ≈ {w} W"
 },
 kn:{
  "sw.s.cricket":"ಒಬ್ಬ ಕ್ರಿಕೆಟಿಗ ಬಿಸಿ ದಿನದಲ್ಲಿ ಕಷ್ಟಪಟ್ಟು ಆಡುತ್ತಿದ್ದಾನೆ.","sw.s.winter":"ಚಳಿಗಾಲದ ತಣ್ಣನೆಯ ಬೆಳಿಗ್ಗೆ ನೀವು ಬಸ್ಸಿಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೀರಿ.","sw.s.fever":"ಜ್ವರವಿರುವ ಒಂದು ಮಗು ಹಾಸಿಗೆಯಲ್ಲಿ ಮಲಗಿದೆ.","sw.s.dog":"ಬಿಸಿ ಮಧ್ಯಾಹ್ನ ಒಂದು ನಾಯಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯುತ್ತಿದೆ.","sw.out":"ಹೊರಗಿನ ತಾಪ {T} °C, ದೇಹ {act} W ಶಾಖವನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ (W, ವ್ಯಾಟ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಶಾಖ).","sw.brain.sweat":"ಮಿದುಳು {set} °C ಗೆ ಹೊಂದಿಸಿದ <b>ಉಷ್ಣನಿಯಂತ್ರಕದಂತೆ</b> ಕೆಲಸ ಮಾಡುತ್ತದೆ. ತುಂಬಾ ಬಿಸಿಯಾದರೆ ಬೆವರು ಬರಿಸುತ್ತದೆ. ತುಂಬಾ ತಣ್ಣಗಾದರೆ ಸ್ನಾಯುಗಳನ್ನು ನಡುಗಿಸುತ್ತದೆ. ಹೀಗೆ ಬದಲಾವಣೆಯ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುವುದನ್ನು <b>ಋಣಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿ</b> ಎನ್ನುತ್ತಾರೆ.","sw.brain.pant":"ಮಿದುಳು {set} °C ಗೆ ಹೊಂದಿಸಿದ <b>ಉಷ್ಣನಿಯಂತ್ರಕದಂತೆ</b> ಕೆಲಸ ಮಾಡುತ್ತದೆ. ತುಂಬಾ ಬಿಸಿಯಾದರೆ ಏದುಸಿರು ಬಿಡಿಸುತ್ತದೆ. ತುಂಬಾ ತಣ್ಣಗಾದರೆ ಸ್ನಾಯುಗಳನ್ನು ನಡುಗಿಸುತ್ತದೆ. ಹೀಗೆ ಬದಲಾವಣೆಯ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುವುದನ್ನು <b>ಋಣಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿ</b> ಎನ್ನುತ್ತಾರೆ.","sw.lossShort":"ಗಾಳಿ ಚರ್ಮದಿಂದ ಶಾಖವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ({ex}) × 12 = {loss} W. ಉತ್ಪಾದಿಸಿದ ಶಾಖದಿಂದ ಕಳೆದುಕೊಂಡ ಶಾಖವನ್ನು ಕಳೆದರೆ: {act} − {loss} = <b>−{n} W</b> ({n} W ಕಡಿಮೆ).","sw.lossExtra":"ಗಾಳಿ ಚರ್ಮದಿಂದ ಶಾಖವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ({ex}) × 12 = {loss} W. ಉತ್ಪಾದಿಸಿದ ಶಾಖದಿಂದ ಕಳೆದುಕೊಂಡ ಶಾಖವನ್ನು ಕಳೆದರೆ: {act} − {loss} = <b>{net} W</b> ಹೆಚ್ಚುವರಿ.","sw.gain":"ಗಾಳಿ ಚರ್ಮಕ್ಕಿಂತ ಬಿಸಿಯಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದು ಶಾಖವನ್ನು ಸೇರಿಸುತ್ತದೆ: ({T} − 34) × 12 = {gain} W. ಒಟ್ಟು ಹೆಚ್ಚುವರಿ: {act} + {gain} = <b>{net} W</b>.","sw.hot.sweat":"ಶಾಖ ತುಂಬಾ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ದೇಹ ಬೆವರಲು ಶುರುಮಾಡುತ್ತದೆ: ಗಂಟೆಗೆ ಸುಮಾರು <b>{ml} mL</b> (ಮಿಲಿಲೀಟರ್) ನೀರು ಆವಿಯಾಗಿ ಶಾಖವನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತದೆ.","sw.hot.pant":"ಶಾಖ ತುಂಬಾ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ದೇಹ ಏದುಸಿರು ಬಿಡಲು ಶುರುಮಾಡುತ್ತದೆ: ಗಂಟೆಗೆ ಸುಮಾರು <b>{ml} mL</b> (ಮಿಲಿಲೀಟರ್) ನೀರು ಆವಿಯಾಗಿ ಶಾಖವನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತದೆ.","sw.cold":"ಶಾಖ ಕಳೆದುಹೋಗುತ್ತಿದೆ, ಆದ್ದರಿಂದ ಸ್ನಾಯುಗಳು <b>ನಡುಗಿ</b> ಸುಮಾರು {sh} W ಹೆಚ್ಚು ಶಾಖವನ್ನು ಉತ್ಪಾದಿಸುತ್ತವೆ.","sw.ok":"ಉತ್ಪಾದಿಸಿದ ಶಾಖ ಮತ್ತು ಕಳೆದುಕೊಂಡ ಶಾಖ ಸುಮಾರು ಸಮ, ಆದ್ದರಿಂದ ಚರ್ಮದ ರಕ್ತ ಹರಿವಿನಲ್ಲಿ ಸಣ್ಣ ಬದಲಾವಣೆಗಳೇ ಸಾಕು.","sw.core":"ಒಳಗಿನ ತಾಪ: <b>{core} °C</b>.","sw.w.fever":"ಒಳಗಿನ ತಾಪ ಇಷ್ಟು ಹೆಚ್ಚಿದ್ದರೆ ಅದು ಜ್ವರ: ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.w.heat":"ತುಂಬಾ ಬಿಸಿ: ನೆರಳಿನಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆದು ನೀರು ಕುಡಿಯಿರಿ; ಬಿಸಿಲಿನ ಆಘಾತಕ್ಕೆ ವೈದ್ಯರು ಬೇಕು.","sw.w.hypo":"ತುಂಬಾ ಚಳಿ: ಬೆಚ್ಚಗಿನ ಬಟ್ಟೆ ಮತ್ತು ಆಶ್ರಯ ಬೇಕು; ಸ್ಥಿತಿ ಹದಗೆಟ್ಟರೆ ಸಹಾಯ ಪಡೆಯಿರಿ.","sw.e.fever":"ಜ್ವರದಲ್ಲಿ ರೋಗಾಣುಗಳು ಮಿದುಳಿನ ನಿಗದಿತ ಮಟ್ಟವನ್ನು {set} °C ಗೆ ಏರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ದೇಹಕ್ಕೆ ಚಳಿಯಾದಂತೆ ಅನಿಸಿ ಅದು ತನ್ನನ್ನು ಬಿಸಿ ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ದ್ರವ ಕುಡಿಯಿರಿ ಮತ್ತು ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.e.cricket":"ಅದಕ್ಕಾಗಿಯೇ ಬಿಸಿ ದಿನದ ಪಂದ್ಯದಲ್ಲಿ ನೀರು ಕುಡಿಯುವ ವಿರಾಮಗಳು ಮುಖ್ಯ.","sw.e.winter":"ಜಾಕೆಟ್ ಬೆಚ್ಚಗಿನ ಗಾಳಿಯನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಶಾಖ ಹೊರಹೋಗುತ್ತದೆ ಮತ್ತು ಕಡಿಮೆ ನಡುಕ ಸಾಕು.","sw.e.dog":"ನಾಯಿಗಳಿಗೆ ಪಾದದ ಮೆತ್ತೆಗಳಲ್ಲಿ ಮಾತ್ರ ಬೆವರು ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ನಾಲಿಗೆಯಿಂದ ನೀರನ್ನು ಕಳೆದುಕೊಳ್ಳಲು ಅವು ಏದುಸಿರು ಬಿಡುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹೊರಗಿನ ತಾಪದ ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ, \"ಪ್ರತಿಕ್ರಿಯೆ\" ಪೆಟ್ಟಿಗೆ ಬೆವರು ಮತ್ತು ನಡುಕದ ನಡುವೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಬದಲಾಗುವ ಪರಿಸರ ಎದುರಿಸಲು ನಾಲ್ಕು ದಾರಿಗಳು: ನಿಯಂತ್ರಣ (ಪಕ್ಷಿಗಳು, ಸಸ್ತನಿಗಳು ಒಳ ತಾಪವನ್ನು ಸ್ಥಿರವಾಗಿಡುತ್ತವೆ, ಹೊರಗೆ {T} °C ಇದ್ದರೂ ನಿಮ್ಮಂತೆ); ಹೊಂದಿಕೊಳ್ಳುವಿಕೆ (ಹೆಚ್ಚಿನ ಪ್ರಾಣಿಗಳು, ಬಹುತೇಕ ಎಲ್ಲಾ ಸಸ್ಯಗಳು ದೇಹತಾಪವನ್ನು ಸುತ್ತಲಿನದನ್ನು ಅನುಸರಿಸಲು ಬಿಡುತ್ತವೆ); ವಲಸೆ (ಸೈಬೀರಿಯನ್ ಕೊಕ್ಕರೆಗಳು ಪ್ರತಿ ಚಳಿಗಾಲ ಭರತ್‌ಪುರದ ಕೇವಲಾದೇವ್ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನಕ್ಕೆ ಬರುತ್ತವೆ); ಸ್ಥಗಿತ (ಕರಡಿಗಳು ಶೀತನಿದ್ರೆ, ಬಸವನಹುಳು ಮತ್ತು ಮೀನುಗಳು ಗ್ರೀಷ್ಮನಿದ್ರೆ, ಪ್ರಾಣಿಪ್ಲವಕಗಳು ಡಯಾಪಾಸ್, ಬೀಜಗಳು ಸುಪ್ತಾವಸ್ಥೆ).",
  "t6":"ಮುಖ್ಯ ಅಜೈವಿಕ ಅಂಶಗಳು ತಾಪ, ನೀರು, ಬೆಳಕು, ಮಣ್ಣು. ವಿಶಾಲ ವ್ಯಾಪ್ತಿ ಸಹಿಸುವವು ವಿಸ್ತೃತತಾಪಿ ಅಥವಾ ವಿಸ್ತೃತಲವಣಿ; ಕಿರಿದಾದ ವ್ಯಾಪ್ತಿ ಬೇಕಾದವು ಸೀಮಿತತಾಪಿ ಅಥವಾ ಸೀಮಿತಲವಣಿ. ಮೂಗಿಲಿ, ಹಮ್ಮಿಂಗ್ ಹಕ್ಕಿಯಂತಹ ಅತಿ ಸಣ್ಣ ಪ್ರಾಣಿಗಳು ಧ್ರುವ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಪರೂಪ: ಗಾತ್ರಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಅವುಗಳ ದೊಡ್ಡ ಮೇಲ್ಮೈ ಶಾಖವನ್ನು ಬೇಗ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t7":"ಹೊಂದಾಣಿಕೆಗಳು: ಅಮೆರಿಕದ ಮರುಭೂಮಿಯ ಕಾಂಗರೂ ಇಲಿ ಎಂದೂ ನೀರು ಕುಡಿಯುವುದಿಲ್ಲ — ಸಂಗ್ರಹಿತ ಕೊಬ್ಬನ್ನು ಉತ್ಕರ್ಷಿಸಿ ನೀರು ಪಡೆಯುತ್ತದೆ, ತುಂಬಾ ಸಾಂದ್ರ ಮೂತ್ರ ಮಾಡುತ್ತದೆ; ಮರುಭೂಮಿ ಸಸ್ಯಗಳಲ್ಲಿ ದಪ್ಪ ಹೊರಪೊರೆ, ಹುದುಗಿದ ಪತ್ರರಂಧ್ರಗಳು, ಕ್ಯಾಮ್ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ (ರಾತ್ರಿ ಪತ್ರರಂಧ್ರ ತೆರೆಯುತ್ತವೆ), ಮುಳ್ಳುಗಳಾಗಿ ಬದಲಾದ ಎಲೆಗಳು (ಪಾಪಾಸುಕಳ್ಳಿ) ಇರುತ್ತವೆ; ಶೀತ ಪ್ರದೇಶದ ಸಸ್ತನಿಗಳಿಗೆ ಚಿಕ್ಕ ಕಿವಿ, ಕಾಲುಗಳು (ಅಲೆನ್ ನಿಯಮ), ಸೀಲ್‌ಗಳು ದಪ್ಪ ಕೊಬ್ಬಿನ ಪದರದಿಂದ ಬೆಚ್ಚಗಿರುತ್ತವೆ.",
  "q5":"ಮೂಗಿಲಿಯನ್ನು {a} cm ಬದಿಯ ಘನವಾಗಿ, ಜಿಂಕೆಯನ್ನು {b} cm ಬದಿಯ ಘನವಾಗಿ ಭಾವಿಸಿ. ಅವುಗಳ ಮೇಲ್ಮೈ-ಗಾತ್ರ ಅನುಪಾತ ಹೋಲಿಸಿ: ತನ್ನ ಗಾತ್ರಕ್ಕೆ ಯಾವುದು ಬೇಗ ಶಾಖ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಎಷ್ಟು ಪಟ್ಟು?",
  "s5a":"ಘನಕ್ಕೆ: ಮೇಲ್ಮೈ ÷ ಗಾತ್ರ = 6a² ÷ a³ = 6 ÷ a",
  "a5":"ಮೂಗಿಲಿ: ಏಕಮಾನ ಗಾತ್ರಕ್ಕೆ {k} ಪಟ್ಟು ಹೆಚ್ಚು ಮೇಲ್ಮೈ",
  "name":"ದೇಹದ ತಾಪ ನಿಯಂತ್ರಣ (ಸಮಸ್ಥಿತಿ)","short":"ನಿಗದಿತ ಮಟ್ಟ ≈ 37 °C",
  "fsub":"ಋಣಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿ: ಸಂವೇದಕಗಳು → ಮಿದುಳು → ಬೆವರು ಅಥವಾ ನಡುಕ → ಒಳಗಿನ ತಾಪ ಮತ್ತೆ ನಿಗದಿತ ಮಟ್ಟಕ್ಕೆ",
  "idea":"ಮಿದುಳು ಉಷ್ಣನಿಯಂತ್ರಕದಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ದೇಹ ಹೆಚ್ಚು ಬಿಸಿಯಾದರೆ ಬೆವರುತ್ತದೆ, ಚರ್ಮದ ರಕ್ತನಾಳಗಳು ಹಿಗ್ಗುತ್ತವೆ; ತಣ್ಣಗಾದರೆ ನಡುಗುತ್ತದೆ, ಅವು ಕುಗ್ಗುತ್ತವೆ.",
  "p.T":"ಹೊರಗಿನ ತಾಪ","p.act":"ದೇಹ ಉತ್ಪಾದಿಸುವ ಶಾಖ","p.set":"ಮಿದುಳಿನ ನಿಗದಿತ ಮಟ್ಟ",
  "ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ಪಂದ್ಯದಲ್ಲಿ ಬೆವರು","ex.winter":"🥶 ಚಳಿಗಾಲದಲ್ಲಿ ನಡುಕ","ex.fever":"🌡️ ಜ್ವರ","ex.dog":"🐕 ಏದುಸಿರು ಬಿಡುವ ನಾಯಿ",
  "v.loss":"ಗಾಳಿಗೆ ಹೋಗುವ ಶಾಖ","v.net":"ತೆಗೆಯಬೇಕಾದ ಹೆಚ್ಚುವರಿ ಶಾಖ","v.resp":"ಪ್ರತಿಕ್ರಿಯೆ","v.core":"ಒಳಗಿನ ತಾಪ",
  "how.man":"ಬೆವರು","how.dog":"ಏದುಸಿರು",
  "t1.lose":"ದೇಹ {act} W ಶಾಖ ಉತ್ಪಾದಿಸುತ್ತದೆ; {T} °C ನಲ್ಲಿ ಬೆವರಿಲ್ಲದೆಯೇ ಗಾಳಿ ಸುಮಾರು {loss} W ಕೊಂಡೊಯ್ಯುತ್ತದೆ.",
  "t1.gain":"ದೇಹ {act} W ಶಾಖ ಉತ್ಪಾದಿಸುತ್ತದೆ; {T} °C ಬಿಸಿ ಗಾಳಿ ಇನ್ನೂ ಸುಮಾರು {g} W ಸೇರಿಸುತ್ತದೆ.",
  "t2.hot":"ಶಾಖ ಹೆಚ್ಚು ({net} W ಹೆಚ್ಚುವರಿ): ಮಿದುಳು {how} ಆರಂಭಿಸುತ್ತದೆ, ಗಂಟೆಗೆ ಸುಮಾರು {sw} mL ನೀರು ಆವಿಯಾಗುತ್ತದೆ, ಚರ್ಮದ ರಕ್ತನಾಳಗಳು ಹಿಗ್ಗುತ್ತವೆ.",
  "t2.cold":"ಶಾಖ ನಷ್ಟವಾಗುತ್ತಿದೆ ({net} W ಕಡಿಮೆ): ಮಿದುಳು ಸ್ನಾಯುಗಳನ್ನು ನಡುಗಿಸುತ್ತದೆ (ಸುಮಾರು {sh} W), ಚರ್ಮದ ರಕ್ತನಾಳಗಳನ್ನು ಕುಗ್ಗಿಸುತ್ತದೆ.",
  "t2.ok":"ಉತ್ಪಾದಿತ ಶಾಖ ≈ ನಷ್ಟವಾದ ಶಾಖ: ಚರ್ಮದ ರಕ್ತ ಹರಿವಿನ ಸಣ್ಣ ಬದಲಾವಣೆಗಳು ಸಾಕು.",
  "t3.ok":"ಇದು ಋಣಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿ: ಸಂವೇದಕಗಳು ಬದಲಾವಣೆ ಗುರುತಿಸುತ್ತವೆ, ದೇಹ ಅದರ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡಿ ಒಳಗಿನ ತಾಪವನ್ನು {set} °C ಹತ್ತಿರ ಇಡುತ್ತದೆ.",
  "t3.fever":"ನಿಗದಿತ ಮಟ್ಟ {set} °C, ಸಾಮಾನ್ಯಕ್ಕಿಂತ {d} °C ಹೆಚ್ಚು: ದೇಹಕ್ಕೆ ಚಳಿಯಾದಂತೆ ಅನಿಸಿ ಬಿಸಿಯಾಗುವವರೆಗೆ ನಡುಗುತ್ತದೆ. ಜ್ವರಕ್ಕೆ ಆರೈಕೆ ಬೇಕು: ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t3.heat":"ಒಳಗಿನ ತಾಪ {core} °C ಗೆ ಏರುತ್ತದೆ: ಬೆವರು ಸಾಲುವುದಿಲ್ಲ. ನೆರಳಿನಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆದು ನೀರು ಕುಡಿಯಿರಿ; ಬಿಸಿಲಾಘಾತಕ್ಕೆ ವೈದ್ಯರು ಬೇಕು.",
  "t3.hypo":"ಒಳಗಿನ ತಾಪ {core} °C ಗೆ ಇಳಿಯುತ್ತದೆ: ನಡುಕ ಸಾಲುವುದಿಲ್ಲ. ಬೆಚ್ಚನೆಯ ಬಟ್ಟೆ, ಆಶ್ರಯ ಬೇಕು; ಸ್ಥಿತಿ ಹದಗೆಟ್ಟರೆ ಸಹಾಯ ಪಡೆಯಿರಿ.",
  "t4.cricket":"ಬಿಸಿ ದಿನದಲ್ಲಿ ಕ್ರಿಕೆಟ್ ಆಟಗಾರರು ಗಂಟೆಗೆ ಒಂದು ಲೀಟರ್‌ಗಿಂತ ಹೆಚ್ಚು ಬೆವರು ಕಳೆದುಕೊಳ್ಳಬಹುದು; ಅದಕ್ಕೇ ನೀರಿನ ವಿರಾಮಗಳು ಮುಖ್ಯ.",
  "t4.winter":"ಜಾಕೆಟ್ ಬೆಚ್ಚನೆಯ ಗಾಳಿಯ ಒಂದು ಪದರವನ್ನು ಹಿಡಿದಿಡುತ್ತದೆ; ಆದ್ದರಿಂದ ದೇಹದಿಂದ ಕಡಿಮೆ ಶಾಖ ಹೋಗುತ್ತದೆ, ಕಡಿಮೆ ನಡುಕ ಸಾಕು.",
  "t4.fever":"ಜ್ವರದಲ್ಲಿ ರೋಗಾಣುಗಳು ಮಿದುಳಿನ ನಿಗದಿತ ಮಟ್ಟವನ್ನು ಏರಿಸುತ್ತವೆ. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ದ್ರವ ಕುಡಿಯಿರಿ, ಜ್ವರ ಹೆಚ್ಚಾದರೆ ಅಥವಾ ಮುಂದುವರಿದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4.dog":"ನಾಯಿಗಳಿಗೆ ಪಾದದ ಮೆತ್ತೆಗಳಲ್ಲಿ ಮಾತ್ರ ಬೆವರು ಬರುತ್ತದೆ; ಅದಕ್ಕೇ ಅವು ಏದುಸಿರು ಬಿಡುತ್ತವೆ: ವೇಗದ ಉಸಿರು ನಾಲಿಗೆ, ಬಾಯಿಯಿಂದ ನೀರನ್ನು ಆವಿಯಾಗಿಸುತ್ತದೆ.",
  "c.out":"ಹೊರಗೆ {T} °C","c.core":"ಒಳಗೆ {c} °C","c.doc":"ಜ್ವರ: ವೈದ್ಯರನ್ನು ಕಾಣಿ",
  "c.sens":"ಚರ್ಮದ ಸಂವೇದಕಗಳು","c.brain":"ಮಿದುಳು (ಉಷ್ಣನಿಯಂತ್ರಕ)","c.setv":"ನಿಗದಿ {s} °C","c.resp":"ಪ್ರತಿಕ್ರಿಯೆ","c.coreT":"ಒಳಗಿನ ತಾಪ",
  "c.rhot":"{how} {sw} mL/ಗಂ","c.rcold":"ನಡುಕ {sh} W","c.rok":"ಚರ್ಮದ ರಕ್ತ ಹರಿವು",
  "c.neg":"ಋಣಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿ","c.wheat":"ಅತಿ ಬಿಸಿ: ನೆರಳು, ನೀರು","c.whypo":"ಅತಿ ಚಳಿ: ಬೆಚ್ಚನೆಯ ಬಟ್ಟೆ",
  "q1.hot":"ಫಲಕದಲ್ಲಿ: ಹೊರಗೆ {T} °C, ದೇಹ {act} W ಉತ್ಪಾದಿಸುತ್ತದೆ, ಗಾಳಿ {loss} W ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಗಂಟೆಗೆ ಎಷ್ಟು ಬೆವರು ಆವಿಯಾಗಬೇಕು? (ಗಂಟೆಗೆ 1 mL ಸುಮಾರು 0.67 W ತೆಗೆಯುತ್ತದೆ)",
  "q1.cold":"ಫಲಕದಲ್ಲಿ: ಹೊರಗೆ {T} °C, ದೇಹ {act} W ಉತ್ಪಾದಿಸುತ್ತದೆ, ಗಾಳಿ {loss} W ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ನಡುಕ ಎಷ್ಟು ಹೆಚ್ಚುವರಿ ಶಾಖ ನೀಡಬೇಕು?",
  "q1.ok":"ಫಲಕದಲ್ಲಿ: ಹೊರಗೆ {T} °C, ದೇಹ {act} W ಉತ್ಪಾದಿಸುತ್ತದೆ, ಗಾಳಿ {loss} W ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಬೆವರು ಅಥವಾ ನಡುಕ ಬೇಕೇ?",
  "s1a":"ಹೆಚ್ಚುವರಿ ಶಾಖ = {act} − {loss} = {net} W",
  "s1b":"ಬೆವರು = {net} ÷ 0.67 = ಗಂಟೆಗೆ {sw} mL",
  "s1c":"ದೇಹಕ್ಕೆ {net} W ಕೊರತೆ; ಅದು ನಡುಕದಿಂದ ಬರಬೇಕು",
  "s1d":"ಹೆಚ್ಚುವರಿ ಶಾಖ ಸುಮಾರು 0 W",
  "a1.hot":"ಗಂಟೆಗೆ ಸುಮಾರು {sw} mL ಬೆವರು",
  "a1.cold":"ನಡುಕದಿಂದ ಸುಮಾರು {sh} W",
  "a1.ok":"ಎರಡೂ ಬೇಡ: ಚರ್ಮದ ರಕ್ತ ಹರಿವು ಸಾಕು",
  "q2":"ತಾಪಮಾಪಕ {F} °F ತೋರಿಸುತ್ತದೆ. ಇದು °C ನಲ್ಲಿ ಎಷ್ಟು? ಇದು ಜ್ವರವೇ (38 °C ಅಥವಾ ಹೆಚ್ಚು)?",
  "a2.yes":"{c} °C: ಜ್ವರ. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ದ್ರವ ಕುಡಿಯಿರಿ, ಹೆಚ್ಚಾದರೆ ಅಥವಾ ಮುಂದುವರಿದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "a2.no":"{c} °C: ಸಾಮಾನ್ಯ ದೇಹದ ತಾಪ",
  "q3":"ಒಬ್ಬ ಕ್ರಿಕೆಟ್ ಆಟಗಾರನಿಗೆ ಒಂದು ಗಂಟೆಯಲ್ಲಿ {L} L ಬೆವರು ಬಂದು ಎಲ್ಲವೂ ಆವಿಯಾಗುತ್ತದೆ. ಪ್ರತಿ ಲೀಟರ್ 2400 kJ ಶಾಖ ಕೊಂಡೊಯ್ಯುತ್ತದೆ. ಎಷ್ಟು ಶಾಖ ಸಾಮರ್ಥ್ಯ ತೆಗೆಯಲ್ಪಡುತ್ತದೆ?",
  "s3b":"3600 s ನಲ್ಲಿ {kj} kJ = {kj} × 1000 ÷ 3600 = {w} W",
  "a3":"ಸುಮಾರು {w} W",
  "q4":"ನಡುಕದಿಂದ ಶಾಖ ಉತ್ಪಾದನೆ ಸುಮಾರು {s} W ವರೆಗೆ ಏರಬಹುದು. ಚಳಿಯಲ್ಲಿ ದೇಹ {l} W ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ನಡುಕ ಒಳಗಿನ ತಾಪವನ್ನು ಸ್ಥಿರವಾಗಿಡಬಲ್ಲದೇ?",
  "s4a":"ಉತ್ಪಾದಿತ ಶಾಖ {s} W ಅನ್ನು ನಷ್ಟ {l} W ಜೊತೆ ಹೋಲಿಸಿ",
  "s4y":"ಉತ್ಪಾದಿತ ಶಾಖ ಸಾಕು",
  "s4n":"ನಷ್ಟ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಒಳಗಿನ ತಾಪ ಇಳಿಯುತ್ತದೆ",
  "a4y":"ಹೌದು, ಒಳಗಿನ ತಾಪ ಸ್ಥಿರವಾಗಿರುತ್ತದೆ",
  "a4n":"ಇಲ್ಲ: ಬೆಚ್ಚನೆಯ ಬಟ್ಟೆ ಅಥವಾ ಆಶ್ರಯ ಬೇಕು",
  "und.act":"ಉತ್ಪಾದಿತ ಶಾಖ ≈ {w} W"
 }
},
kw:{
  en:{law:["thermoregulation","homeostasis","body temperature control","body temperature","shiver","sweat gland","set point","thermostat"],
    ex:{cricket:["cricket","batting","bowling","sweating"],winter:["winter","cold morning","jacket","snow"],fever:["fever","chills"],dog:["dog","panting"]},
    param:{T:["outside"],act:["activity"]},
    tr:["thermoreg","homeosta","shiver","set point","panting"],fev:["fever","set point","chills"],
    act:{run:["running","sprint","batting","playing","match"],walk:["walking","walk"],rest:["resting","sitting","sleeping","at rest"]}},
  es:{law:["termorregulación","homeostasis","temperatura corporal","escalofrío","tiritar","glándulas sudoríparas","termostato"],
    ex:{cricket:["críquet","partido"],winter:["invierno","mañana fría","abrigo","nieve"],fever:["fiebre"],dog:["perro","jadea"]},
    param:{T:["exterior"]},
    tr:["termorregula","homeostasis","escalofr","tirita","jadea"],fev:["fiebre","escalofr"],
    act:{run:["corriendo","jugando","partido"],walk:["caminando"],rest:["en reposo","sentado","durmiendo"]}},
  hi:{law:["ताप नियमन","समस्थापन","शरीर का ताप","शरीर के ताप","कंपकंपी","कँपकँपी","स्वेद ग्रंथि","थर्मोस्टेट"],
    ex:{cricket:["क्रिकेट"],winter:["ठंड","सर्दियों","जाड़"],fever:["बुखार","ज्वर"],dog:["कुत्त","हाँफ"]},
    param:{T:["बाहर का ताप"]},
    tr:["ताप नियमन","समस्थापन","कंपकंपी","कँपकँपी","हाँफ"],fev:["बुखार","ज्वर"],
    act:{run:["दौड़","खेल","मैच"],walk:["चलना","टहल"],rest:["आराम","बैठे","सोते"]}},
  te:{law:["ఉష్ణోగ్రత నియంత్రణ","ఉష్ణ నియంత్రణ","సమస్థితి","వణుకు","స్వేద గ్రంథి","థర్మోస్టాట్"],
    ex:{cricket:["క్రికెట్"],winter:["చలికాల","చలి"],fever:["జ్వరం"],dog:["కుక్క","ఆయాస"]},
    param:{T:["బయటి ఉష్ణోగ్రత"]},
    tr:["ఉష్ణోగ్రత నియంత్రణ","ఉష్ణ నియంత్రణ","సమస్థితి","వణుకు","ఆయాస"],fev:["జ్వర"],
    act:{run:["పరుగు","ఆట","మ్యాచ్"],walk:["నడక","నడుస్త"],rest:["విశ్రాంతి","కూర్చుని","నిద్ర"]}},
  ta:{law:["வெப்பநிலை கட்டுப்பாடு","சமநிலை பேணல்","உடல் வெப்பநிலை","நடுக்கம்","வியர்வைச் சுரப்பி"],
    ex:{cricket:["கிரிக்கெட்"],winter:["குளிர்கால","குளிர்"],fever:["காய்ச்சல்"],dog:["நாய்","மூச்சிரை"]},
    param:{T:["வெளி வெப்பநிலை"]},
    tr:["வெப்பநிலை கட்டுப்பாடு","சமநிலை பேணல்","நடுக்கம்","மூச்சிரை"],fev:["காய்ச்சல்"],
    act:{run:["ஓட்ட","விளையாட","போட்டி"],walk:["நடை","நடக்"],rest:["ஓய்வு","உட்கார்","தூங்"]}},
  kn:{law:["ತಾಪ ನಿಯಂತ್ರಣ","ಸಮಸ್ಥಿತಿ","ದೇಹದ ತಾಪ","ನಡುಕ","ಬೆವರು ಗ್ರಂಥಿ"],
    ex:{cricket:["ಕ್ರಿಕೆಟ್"],winter:["ಚಳಿಗಾಲ","ಚಳಿ"],fever:["ಜ್ವರ"],dog:["ನಾಯಿ","ಏದುಸಿರು"]},
    param:{T:["ಹೊರಗಿನ ತಾಪ"]},
    tr:["ತಾಪ ನಿಯಂತ್ರಣ","ಸಮಸ್ಥಿತಿ","ನಡುಕ","ಏದುಸಿರು"],fev:["ಜ್ವರ"],
    act:{run:["ಓಟ","ಆಟ","ಪಂದ್ಯ"],walk:["ನಡಿಗೆ","ನಡೆಯ"],rest:["ವಿಶ್ರಾಂತಿ","ಕುಳಿತು","ನಿದ್ದೆ"]}}
}
});
})(window.TB);
