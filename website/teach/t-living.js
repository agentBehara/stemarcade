// Living Things: Signs of Life, Life Cycles & Habitats — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='living', tx=TB.tr(ID);
const TH={'🐸':'frog','🦋':'bfly','🦟':'mosq','🌱':'bean','🌿':'mimosa','💎':'crystal','🚗':'car','🕯️':'candle'}, EMO=Object.keys(TH);
const SIGN=['food','grow','breathe','respond','waste','repro','cycle'];
// 1 = yes, 2 = only looks like it, 0 = no
const CH={frog:[1,1,1,1,1,1,1],bfly:[1,1,1,1,1,1,1],mosq:[1,1,1,1,1,1,1],bean:[1,1,1,1,1,1,1],mimosa:[1,1,1,1,1,1,1],crystal:[0,2,0,0,0,0,0],car:[2,0,2,0,2,0,0],candle:[2,2,2,0,2,0,0]};
// life cycle: [first day of the stage, stage key]
const STG={frog:[[0,'egg'],[7,'tad'],[50,'legs'],[75,'froglet'],[100,'frog']],bfly:[[0,'egg'],[5,'cat'],[19,'pupa'],[29,'bfly']],mosq:[[0,'egg'],[3,'larva'],[9,'mpupa'],[11,'mosq']],
  bean:[[0,'seed'],[5,'sprout'],[21,'young'],[46,'flower'],[61,'pod']],mimosa:[[0,'seed'],[10,'sprout'],[31,'young'],[81,'flower'],[101,'pod']]};
const kid=p=>TH[p.th]||'frog';
function stage(k,d){ const S=STG[k]; if(!S) return null; let i=0; while(i+1<S.length&&d>=S[i+1][0]) i++; return {i,key:S[i][1],next:S[i+1]?S[i+1][1]:null,left:S[i+1]?S[i+1][0]-d:0,S}; }
function icon(c,k,x,y,s,t){ c.save(); c.translate(x,y); c.scale(s,s); c.textAlign='center'; c.textBaseline='middle'; c.font='34px '+CF; const w=Math.sin(t*6)*0.35;
  if(k==='egg'){ c.fillStyle='rgba(200,230,201,0.8)'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(Math.cos(i)*10,Math.sin(i*1.7)*8,7,0,7); c.fill(); } c.fillStyle='#263238'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(Math.cos(i)*10,Math.sin(i*1.7)*8,2.5,0,7); c.fill(); } }
  else if(k==='tad'||k==='legs'){ c.fillStyle='#78909c'; c.beginPath(); c.ellipse(-4,0,11,8,0,0,7); c.fill(); c.strokeStyle='#78909c'; c.lineWidth=4; c.beginPath(); c.moveTo(6,0); c.quadraticCurveTo(14,8*w,22,-6*w); c.stroke();
    if(k==='legs'){ c.lineWidth=2.5; c.beginPath(); c.moveTo(4,5); c.lineTo(10,12); c.moveTo(2,-5); c.lineTo(8,-12); c.stroke(); } }
  else if(k==='froglet'){ c.fillText('🐸',0,0); c.strokeStyle='#558b2f'; c.lineWidth=4; c.beginPath(); c.moveTo(14,8); c.lineTo(22,12); c.stroke(); }
  else if(k==='frog') c.fillText('🐸',0,0); else if(k==='cat') c.fillText('🐛',0,0); else if(k==='bfly') c.fillText('🦋',0,0); else if(k==='mosq') c.fillText('🦟',0,0);
  else if(k==='pupa'){ c.strokeStyle='#6d4c41'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-20); c.lineTo(0,-12); c.stroke(); c.fillStyle='#8bc34a'; c.beginPath(); c.ellipse(0,2,8,15,w*0.2,0,7); c.fill(); }
  else if(k==='larva'){ c.strokeStyle='#5d4037'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=10;i++){ const yy=-14+i*2.8; c.lineTo(Math.sin(i+t*8)*3,yy); } c.stroke(); }
  else if(k==='mpupa'){ c.fillStyle='#5d4037'; c.beginPath(); c.arc(0,-3,9,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=3; c.beginPath(); c.moveTo(4,4); c.quadraticCurveTo(8,14,0,18); c.stroke(); }
  else if(k==='seed'){ c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(0,0,14,9,0.3,0,7); c.fill(); c.fillStyle='#d7ccc8'; c.beginPath(); c.ellipse(-3,-2,3,2,0.3,0,7); c.fill(); }
  else if(k==='sprout') c.fillText('🌱',0,0); else if(k==='young') c.fillText('🌿',0,0); else if(k==='flower') c.fillText('🌼',0,0);
  else if(k==='pod'){ c.fillStyle='#689f38'; c.beginPath(); c.ellipse(0,0,20,7,-0.4,0,7); c.fill(); c.fillStyle='#aed581'; for(let i=-1;i<=1;i++){ c.beginPath(); c.arc(i*9*Math.cos(-0.4),i*9*Math.sin(-0.4),4,0,7); c.fill(); } }
  c.restore(); }
TB.topic({
id:ID, subj:'bio', ord:3, short:'🍽️ 📈 🌬️ 👆 🚽 🐣',
hint:[],
route:[{kw:'lv',s:6}],
formula:'living = food + growth + breathing + response + waste removal + reproduction',
params:{ th:{l:'p.th',choice:EMO}, day:{l:'p.day',u:'',min:0,max:120,step:1} },
examples:[
  {id:'pond',set:{th:'🐸',day:30}},
  {id:'garden',set:{th:'🦋',day:12}},
  {id:'home',set:{th:'🦟',day:5}},
  {id:'lab',set:{th:'🌱',day:3}},
  {id:'park',set:{th:'🌿',day:60}},
  {id:'kitchen',set:{th:'💎',day:10}},
  {id:'street',set:{th:'🚗',day:10}}
],
calc(p){ const k=kid(p); return {k,st:stage(k,p.day),yes:CH[k].filter(v=>v===1).length}; },
vals(p,r){ const o=tx('o.'+r.k); return [[tx('p.th'),p.th+' '+o],[tx('p.day'),fmt(p.day)],[tx('v.signs'),fmt(r.yes)+' / 7'],[tx('v.st'),r.st?tx('st.'+r.st.key):tx('c.nolife')],[tx('v.kind'),tx(r.yes===7?'c.living':'c.non')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), o=tx('o.'+r.k), out=[], d=fmt(p.day), st=r.st, days=n=>S(n===1?'day1':'dayN',{n});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(st) out.push(S('dayAt',{d,o,stg:tx('st.'+st.key)})+(r.k==='bean'&&st.key==='seed'?' '+S('rest'):''));
  else out.push(S('dayQ',{d,o}));
  out.push(S('idea'));
  if(r.yes===7) out.push(S('alive',{o}));
  else { const fake=SIGN.filter((s,i)=>CH[r.k][i]===2).map(s=>tx('sg.'+s));
    out.push(S('notAlive',{o,y:r.yes})+(fake.length?' '+S('fake',{list:fake.length>1?fake.slice(0,-1).join(', ')+' '+S('and')+' '+fake[fake.length-1]:fake[0]}):'')); }
  if(st){ const path=st.S.map(s=>tx('st.'+s[1])).join(' → ');
    out.push(S('cycle',{path})+' '+(st.next?S('next',{nx:tx('st.'+st.next),t:days(st.left)}):S('last')));
    out.push(S('tryCycle')); }
  else out.push(S('tryFrog'));
  return out; },
talk(p,r){ const o=tx('o.'+r.k);
  const t1=r.st?(r.st.next?tx('t1',{o,st:tx('st.'+r.st.key),d:fmt(p.day),nx:tx('st.'+r.st.next),k:fmt(r.st.left)}):tx('t1end',{o,st:tx('st.'+r.st.key),d:fmt(p.day)})):tx('t1non',{o,d:fmt(p.day)});
  return [t1,tx('t2.'+(['crystal','car','candle','bean'].includes(r.k)?r.k:'live'),{o}),tx('t3.'+r.k),tx('t4.'+r.k),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const k=r.k, fin=t>=999, o=tx('o.'+k);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- checklist (left)
  c.fillStyle=THEME.panel; rr(c,10,10,320,520,14); c.fill();
  c.font='56px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(p.th,170,70+(fin?0:Math.sin(t*2)*4)); c.textBaseline='alphabetic';
  label(c,o,170,124,THEME.ink,17);
  const reveal=fin?7:clamp(Math.floor(t*2.2)%11,0,7);
  SIGN.forEach((s,i)=>{ const y=168+i*44, v=CH[k][i], show=i<reveal;
    c.fillStyle='rgba(128,128,128,0.10)'; rr(c,22,y-16,296,36,8); c.fill();
    c.fillStyle=THEME.ink; c.font='700 15px '+CF; c.textAlign='left'; c.fillText(tx('sg.'+s),34,y+7,220);
    if(show){ c.font='800 20px '+CF; c.textAlign='center'; c.fillStyle=v===1?THEME.good:v===2?THEME.fric:THEME.force; c.fillText(v===1?'✔':v===2?'~':'✘',292,y+8); } });
  label(c,tx(r.yes===7?'c.living':'c.non'),170,492,r.yes===7?THEME.good:THEME.force,17);
  if(k==='crystal'||k==='car'||k==='candle') label(c,tx('c.looks'),170,462,THEME.fric,12);
  // ---- right: the setting, then the life cycle wheel (or the non-living object)
  c.fillStyle=THEME.panel; rr(c,340,10,610,520,14); c.fill();
  c.save(); rr(c,340,10,610,520,14); c.clip(); const id=ex.id;
  if(id==='pond'){ c.fillStyle='rgba(41,121,255,0.25)'; c.fillRect(340,430,610,100); c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(860,440,40,10,0,0,7); c.fill(); }
  else if(id==='garden'||id==='park'){ c.fillStyle='rgba(76,175,80,0.3)'; c.fillRect(340,470,610,60); c.font='22px '+CF; c.textAlign='center'; for(let i=0;i<6;i++) c.fillText(i%2?'🌼':'🌸',380+i*110,500); }
  else if(id==='home'){ c.fillStyle='rgba(120,144,156,0.4)'; rr(c,860,400,70,110,8); c.fill(); c.fillStyle='rgba(41,182,246,0.45)'; c.fillRect(866,430,58,74); }
  else if(id==='lab'){ c.fillStyle='rgba(255,255,255,0.25)'; c.beginPath(); c.ellipse(880,480,56,16,0,0,7); c.fill(); }
  else if(id==='kitchen'){ c.strokeStyle='rgba(200,200,200,0.6)'; c.lineWidth=3; rr(c,860,380,70,120,10); c.stroke(); }
  else if(id==='street'){ c.fillStyle='rgba(66,66,66,0.5)'; c.fillRect(340,470,610,60); c.fillStyle='#fdd835'; for(let x=350;x<950;x+=80) c.fillRect(x,498,40,5); }
  c.restore();
  if(r.st){ const S=r.st.S, n=S.length, cx=645, cy=262, R=165;
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.setLineDash([6,8]); c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]);
    S.forEach(([d0,key],i)=>{ const a=-Math.PI/2+i*2*Math.PI/n, x=cx+R*Math.cos(a), y=cy+R*Math.sin(a), on=i===r.st.i;
      c.fillStyle=on?'rgba(255,201,77,0.35)':'rgba(128,128,128,0.15)'; c.beginPath(); c.arc(x,y,32,0,7); c.fill(); if(on){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(x,y,32,0,7); c.stroke(); }
      icon(c,key,x,y,0.9,t); label(c,tx('st.'+key),x,y+46,on?THEME.gold:THEME.muted,12);
      const a2=a+Math.PI/n, ax=cx+R*Math.cos(a2), ay=cy+R*Math.sin(a2); c.fillStyle=THEME.muted; c.save(); c.translate(ax,ay); c.rotate(a2+Math.PI/2); c.beginPath(); c.moveTo(7,0); c.lineTo(-5,-6); c.lineTo(-5,6); c.fill(); c.restore(); });
    const pulse=fin?1:1+0.06*Math.sin(t*3); icon(c,r.st.key,cx,cy-16,2.1*pulse,t);
    label(c,tx('c.day',{d:fmt(p.day)}),cx,cy+48,THEME.ink,16);
    if(r.st.next) label(c,tx('c.next',{nx:tx('st.'+r.st.next),k:fmt(r.st.left)}),cx,cy+76,THEME.vel,13);
    if(k==='mimosa'){ const fold=fin?1:clamp(Math.sin(t*1.2)*1.5,0,1); c.strokeStyle='#2e7d32'; c.lineWidth=3; for(let i=0;i<6;i++){ const x=870, y=60+i*12, L=26*(1-fold*0.8); c.beginPath(); c.moveTo(x,y); c.lineTo(x-L,y-6+fold*10); c.moveTo(x,y); c.lineTo(x+L,y-6+fold*10); c.stroke(); } label(c,tx('c.touch'),870,150,THEME.good,12); }
    if(k==='bean'&&p.day<5) label(c,tx('c.dormant'),cx,cy+104,THEME.fric,13); }
  else { const cx=645, cy=240, g=clamp(p.day/120,0,1);
    if(k==='crystal'){ const s=30+70*g*(fin?1:0.8+0.2*Math.sin(t)); c.fillStyle='rgba(129,212,250,0.75)'; c.strokeStyle='#e1f5fe'; c.lineWidth=2;
      for(let L=0;L<4;L++){ const q=s*(1-L*0.22); c.beginPath(); c.moveTo(cx,cy-q); c.lineTo(cx+q*0.8,cy); c.lineTo(cx,cy+q); c.lineTo(cx-q*0.8,cy); c.closePath(); c.fill(); c.stroke(); } }
    else if(k==='car'){ const x=fin?cx:420+((t*90)%440); c.font='80px '+CF; c.textAlign='center'; c.fillText('🚗',x,cy+20); c.fillStyle='rgba(158,158,158,0.5)'; for(let i=0;i<4;i++){ c.beginPath(); c.arc(x+60+i*16,cy+26-i*4,6+i*2,0,7); c.fill(); } }
    else { c.fillStyle='#fff8e1'; rr(c,cx-22,cy-10,44,130,6); c.fill(); const f=fin?1:1+0.15*Math.sin(t*9); c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(cx,cy-34,12,26*f,0,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.ellipse(cx,cy-30,5,13*f,0,0,7); c.fill(); }
    label(c,tx('c.nolife'),cx,cy+150,THEME.force,18); label(c,tx('c.day',{d:fmt(p.day)}),cx,cy+186,THEME.ink,14); }
},
problems(p,r){ const o=tx('o.'+r.k);
  let cur; if(r.st){ const st=tx('st.'+r.st.key);
    cur={from:true,q:tx('q1',{o,d:fmt(p.day)}),steps:[tx('s1a',{o,list:r.st.S.map(([d0,k])=>tx('st.'+k)+' ('+fmt(d0)+')').join(' → ')}),tx('s1b',{d:fmt(p.day),st})],ans:r.st.next?tx('a1',{st,nx:tx('st.'+r.st.next),k:fmt(r.st.left)}):tx('a1end',{st})}; }
  else { const yes=SIGN.filter((s,i)=>CH[r.k][i]===2).map(s=>tx('sg.'+s)).join(', ');
    cur={from:true,q:tx('q1n',{o}),steps:[tx('s1n',{list:yes}),tx('s1m')],ans:tx('a1n',{o})}; }
  const n2=rint(8,12);
  const q2={q:tx('q2',{n:n2}),steps:[tx('s2a',{n:n2}),tx('s2b')],ans:tx('a2')};
  const k3=pick(['bean','crystal','car','candle','mimosa']), o3=tx('o.'+k3), ok=SIGN.filter((s,i)=>CH[k3][i]===1).map(s=>tx('sg.'+s)), no=SIGN.filter((s,i)=>CH[k3][i]!==1).map(s=>tx('sg.'+s));
  const q3={q:tx('q3',{o:o3}),steps:[tx('s3a',{list:ok.length?ok.join(', '):'—'}),tx('s3b',{list:no.length?no.join(', '):'—'})],ans:tx(ok.length===7?'c.living':'c.non')};
  const a=rint(3,5), b=rint(12,16), cc=rint(8,12);
  const q4={q:tx('q4',{a,b,c:cc}),steps:[tx('s4a'),`${a} + ${b} + ${cc} = ${a+b+cc}`],ans:tx('a4',{n:a+b+cc})};
  const ord=['egg','tad','legs','froglet','frog'], sh=pick([[3,0,4,1,2],[4,2,0,3,1],[1,3,2,4,0],[2,4,1,0,3]]);
  const q5={q:tx('q5',{list:sh.map(i=>tx('st.'+ord[i])).join(', ')}),steps:[tx('s5a'),tx('s5b')],ans:ord.map(k=>tx('st.'+k)).join(' → ')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const O=x.KW.o||{}; let best=null, at=1e9;
  Object.entries(O).forEach(([k,list])=>list.forEach(w=>{ const i=q.indexOf(w); if(i>=0&&i<at){ at=i; best=k; } }));
  const e=EMO.find(m=>TH[m]===best); if(e) setP('th',e,tx('p.th')+' = '+e+' '+tx('o.'+best));
  const raw=x.raw.toLowerCase(); let done=false;
  nums.forEach(n=>{ if(done||n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,12), b=raw.slice(Math.max(0,n.at-10),n.at);
    if(x.has(a,x.KW.dayw)||x.has(b,x.KW.dayw)||nums.length===1){ setP('day',n.v,tx('p.day')+' = '+fmt(clamp(n.v,0,120))); n.kind='used'; done=true; } }); },
tests:[
  ["en","frog life cycle in a pond: tadpole on day 30","pond",{"th":"🐸","day":30}],
  ["en","butterfly life cycle in the school garden: caterpillar, pupa, 20 days","garden",{"th":"🦋","day":20}],
  ["en","mosquito life cycle in a water cooler at home, day 9","home",{"th":"🦟","day":9}],
  ["en","is a dormant seed living? germination of a bean seed, day 6","lab",{"th":"🌱","day":6}],
  ["en","touch-me-not plant responds to touch: characteristics of living things","park",{"th":"🌿","day":60}],
  ["en","is a sugar crystal living? it grows, characteristics of living things","kitchen",{"th":"💎","day":10}],
  ["en","is a moving car living or non-living?","street",{"th":"🚗","day":10}],
  ["en","is a candle flame living or non-living?","street",{"th":"🕯️","day":10}],
  ["es","ciclo de vida de la mariposa en el jardín escolar, día 25","garden",{"th":"🦋","day":25}],
  ["es","¿un coche en movimiento es un ser vivo o no vivo?","street",{"th":"🚗","day":10}],
  ["hi","तालाब में मेंढक का जीवन चक्र, 60 दिन","pond",{"th":"🐸","day":60}],
  ["hi","क्या बीज सजीव है? सेम के बीज का अंकुरण","lab",{"th":"🌱","day":3}],
  ["te","ఇంట్లో దోమ జీవిత చక్రం, 4 రోజులు","home",{"th":"🦟","day":4}],
  ["te","అత్తిపత్తి మొక్క స్పర్శకు ప్రతిస్పందన: జీవుల లక్షణాలు","park",{"th":"🌿","day":60}],
  ["ta","தவளையின் வாழ்க்கைச் சுழற்சி, குளம், 80 நாட்கள்","pond",{"th":"🐸","day":80}],
  ["ta","சர்க்கரைப் படிகம் உயிருள்ளதா? உயிரினங்களின் பண்புகள்","kitchen",{"th":"💎","day":10}],
  ["kn","ಚಿಟ್ಟೆಯ ಜೀವನ ಚಕ್ರ, ಶಾಲಾ ತೋಟ, 10 ದಿನ","garden",{"th":"🦋","day":10}],
  ["kn","ಚಲಿಸುವ ಕಾರು ಸಜೀವವೇ ನಿರ್ಜೀವವೇ?","street",{"th":"🚗","day":10}]
],
i18n:{
 en:{
  "sw.day1":"{n} day","sw.dayN":"{n} days","sw.and":"and","sw.dayAt":"Day {d}: we watch a {o}. Right now it is at the <b>{stg}</b> stage.","sw.rest":"It looks dead, but it is only resting until it gets water.","sw.dayQ":"Day {d}: we watch a {o}. It may move, get bigger or use air, but is it alive?","sw.idea":"A <b>living thing</b> shows all 7 signs of life: it needs food, grows, breathes, responds (reacts to touch, light or danger), removes waste, reproduces (makes young) and has a life cycle.","sw.alive":"The {o} shows all <b>7 of 7</b> signs, so it is <b>living</b>.","sw.notAlive":"The {o} shows <b>{y} of 7</b> signs, so it is <b>non-living</b>.","sw.fake":"It only looks like it {list}; it never makes young.","sw.cycle":"Its <b>life cycle</b> (the stages it goes through) is: {path}.","sw.next":"Next comes the {nx}, in about {t}.","sw.last":"This is the last stage: it will reproduce and the cycle starts again.","sw.tryCycle":"Try it: drag the day slider and watch the gold stage light up as it moves around the life-cycle circle.","sw.tryFrog":"Try it: change the thing to 🐸 and see it show all 7 signs and a life cycle.",
  "name":"Living Things: Signs of Life, Life Cycles & Habitats","fsub":"living things need food, grow, breathe, respond, remove waste and reproduce",
  "idea":"A living thing shows all the signs of life: it needs food, grows, breathes, responds to its surroundings, removes waste, reproduces and goes through a life cycle. Some non-living things show one or two of these signs, but never all.",
  "p.th":"thing","p.day":"day of the life cycle",
  "ex.pond":"🐸 Pond: a frog's life cycle","ex.garden":"🦋 School garden: a butterfly's life cycle","ex.home":"🦟 Home: mosquitoes in still water","ex.lab":"🌱 Class lab: is a seed living?","ex.park":"🌿 Park: the touch-me-not plant","ex.kitchen":"💎 Kitchen: a growing sugar crystal","ex.street":"🚗 Street: is a moving car living?",
  "o.frog":"frog","o.bfly":"butterfly","o.mosq":"mosquito","o.bean":"bean seed","o.mimosa":"touch-me-not plant","o.crystal":"sugar crystal","o.car":"car","o.candle":"candle flame",
  "sg.food":"needs food","sg.grow":"grows","sg.breathe":"breathes","sg.respond":"responds","sg.waste":"removes waste","sg.repro":"reproduces","sg.cycle":"has a life cycle",
  "st.egg":"eggs","st.tad":"tadpole","st.legs":"tadpole with legs","st.froglet":"froglet","st.frog":"adult frog","st.cat":"caterpillar","st.pupa":"pupa","st.bfly":"adult butterfly","st.larva":"larva","st.mpupa":"pupa","st.mosq":"adult mosquito","st.seed":"seed","st.sprout":"seedling","st.young":"young plant","st.flower":"flowering plant","st.pod":"pods with seeds",
  "v.signs":"signs of life","v.st":"stage","v.kind":"living?",
  "c.living":"living","c.non":"non-living","c.looks":"~ only looks like it","c.nolife":"no life cycle","c.day":"day {d}","c.next":"next: {nx} in {k} days","c.touch":"leaves fold when touched","c.dormant":"resting (dormant) until watered",
  "t1":"Day {d}: the {o} is at the {st} stage. Next comes the {nx}, in about {k} days.",
  "t1end":"Day {d}: the {o} is at the {st} stage; it will reproduce and the cycle starts again.",
  "t1non":"After {d} days the {o} has not fed, breathed in the living way or made young: it has no life cycle.",
  "t2.live":"The {o} shows every sign of life: it needs food, grows, breathes, responds, removes waste and reproduces.",
  "t2.bean":"A dry seed looks dead, but it is living: it is resting (dormant) and breathes very slowly. Give it water, air and warmth and it germinates.",
  "t2.crystal":"A crystal grows only by adding layers on its outside. It does not eat, breathe or reproduce, so it is non-living.",
  "t2.car":"A car takes in fuel and air and gives out smoke, but it cannot grow, respond on its own or reproduce, so it is non-living.",
  "t2.candle":"A candle flame needs air and gives out gases and heat, but it does not grow from inside or reproduce, so it is non-living.",
  "t3.frog":"Ask: why do frogs lay their eggs in water, and how does a tadpole breathe?","t3.bfly":"Ask: the caterpillar and the butterfly look so different. Are they the same animal?",
  "t3.mosq":"Ask: where around your home could mosquitoes lay eggs? How can you stop them?","t3.bean":"Ask: how could you show that a dry seed is living? (soak some seeds, keep some dry, compare)",
  "t3.mimosa":"Ask: what does the touch-me-not do when touched, and why might this help it?","t3.crystal":"Ask: the crystal gets bigger. Why is that not the same as growing like a plant?",
  "t3.car":"Ask: a car moves and needs fuel. Which signs of life does it not have?","t3.candle":"Ask: a flame 'breathes' air and 'grows'. Why is it still non-living?",
  "t4.frog":"A pond is a habitat: water, plants and insects give frogs food and shelter. Change in shape from tadpole to frog is called metamorphosis.",
  "t4.bfly":"Butterflies also go through metamorphosis: egg → caterpillar → pupa → adult. The caterpillar eats leaves; the adult drinks nectar and pollinates flowers.",
  "t4.mosq":"Mosquito eggs, larvae and pupae live in still water. Emptying coolers, pots and tyres once a week breaks the cycle and helps prevent dengue and malaria.",
  "t4.bean":"Seeds need water, air and the right warmth to germinate; most do not need light until the leaves open.",
  "t4.mimosa":"Plants respond too: the touch-me-not folds its leaves when touched, and sunflowers turn towards the Sun.",
  "t4.crystal":"Salt and sugar crystals grow when water evaporates from a solution: a nice kitchen activity to compare with a growing seed.",
  "t4.car":"Moving is not enough for life: many living things (most plants) do not move from place to place, but they are living.",
  "t4.candle":"Fire and living things both use oxygen and give out carbon dioxide, but only living things are made of cells and reproduce.",
  "t5":"Plants are living too: they make their own food, grow, breathe through tiny pores in their leaves, respond to light and touch, and make seeds, but most do not move from place to place.",
  "t6":"A habitat is the home of a living thing. It gives food, water, air, shelter and a place to raise young. Ponds, deserts, mountains, forests and oceans are habitats; the living and non-living parts together make it work.",
  "q1":"On the board: a {o} on day {d}. Which stage is it at, and how many days until the next stage?",
  "s1a":"Stages of the {o} (start day): {list}","s1b":"Day {d} falls in the stage: {st}",
  "a1":"{st}; {nx} in {k} days","a1end":"{st}: the last stage before the cycle starts again",
  "q1n":"On the board: a {o}. Is it living? Which signs of life does it only seem to show?",
  "s1n":"Signs it only seems to show: {list}","s1m":"It does not grow from inside, respond on its own or reproduce","a1n":"the {o} is non-living",
  "q2":"In still water, mosquito eggs become adults in about {n} days. How often should a water cooler be emptied to stop mosquitoes breeding?",
  "s2a":"Egg → larva → pupa → adult takes about {n} days","s2b":"Emptying before that removes the larvae and pupae before they become adults","a2":"at least once a week",
  "q3":"Is a {o} living or non-living? Check the signs of life.",
  "s3a":"Signs it shows: {list}","s3b":"Signs it does not really show: {list}",
  "q4":"A butterfly egg hatches after {a} days, the caterpillar feeds for {b} days and the pupa lasts {c} days. How many days from egg to adult?",
  "s4a":"Add the time of each stage","a4":"{n} days",
  "q5":"Put the frog's life cycle in order: {list}.",
  "s5a":"Frogs lay eggs in water; tadpoles hatch and breathe with gills","s5b":"Legs grow, the tail shrinks (froglet), then it becomes an adult frog"
 },
 es:{
  "sw.day1":"{n} día","sw.dayN":"{n} días","sw.and":"y","sw.dayAt":"Día {d}: observamos un ser: {o}. Ahora mismo está en la fase de <b>{stg}</b>.","sw.rest":"Parece muerta, pero solo está descansando hasta que reciba agua.","sw.dayQ":"Día {d}: observamos esto: {o}. Puede moverse, hacerse más grande o usar aire, pero ¿está vivo?","sw.idea":"Un <b>ser vivo</b> muestra las 7 señales de vida: necesita alimento, crece, respira, responde (reacciona al tacto, la luz o el peligro), elimina desechos, se reproduce (tiene crías) y tiene un ciclo de vida.","sw.alive":"Esto ({o}) muestra las <b>7 de 7</b> señales, así que es un <b>ser vivo</b>.","sw.notAlive":"Esto ({o}) muestra <b>{y} de 7</b> señales, así que <b>no es un ser vivo</b>.","sw.fake":"Solo parece que {list}; nunca tiene crías.","sw.cycle":"Su <b>ciclo de vida</b> (las fases por las que pasa) es: {path}.","sw.next":"Lo siguiente es la fase de {nx}, dentro de unos {t}.","sw.last":"Es la última fase: se reproducirá y el ciclo empezará de nuevo.","sw.tryCycle":"Pruébalo: arrastra el control del día y mira cómo se ilumina en dorado la fase mientras avanza por el círculo del ciclo de vida.","sw.tryFrog":"Pruébalo: cambia a 🐸 y mira cómo muestra las 7 señales y un ciclo de vida.",
  "name":"Seres vivos: señales de vida, ciclos de vida y hábitats","fsub":"los seres vivos se alimentan, crecen, respiran, responden, eliminan desechos y se reproducen",
  "idea":"Un ser vivo muestra todas las señales de vida: necesita alimento, crece, respira, responde a su entorno, elimina desechos, se reproduce y pasa por un ciclo de vida. Algunas cosas no vivas muestran una o dos de estas señales, pero nunca todas.",
  "p.th":"cosa","p.day":"día del ciclo de vida",
  "ex.pond":"🐸 Estanque: ciclo de vida de la rana","ex.garden":"🦋 Jardín escolar: ciclo de vida de la mariposa","ex.home":"🦟 Casa: mosquitos en agua estancada","ex.lab":"🌱 Laboratorio: ¿una semilla está viva?","ex.park":"🌿 Parque: la planta sensitiva (dormilona)","ex.kitchen":"💎 Cocina: un cristal de azúcar que crece","ex.street":"🚗 Calle: ¿un coche en movimiento está vivo?",
  "o.frog":"rana","o.bfly":"mariposa","o.mosq":"zancudo (mosquito)","o.bean":"semilla de frijol","o.mimosa":"planta sensitiva","o.crystal":"cristal de azúcar","o.car":"coche","o.candle":"llama de vela",
  "sg.food":"necesita alimento","sg.grow":"crece","sg.breathe":"respira","sg.respond":"responde","sg.waste":"elimina desechos","sg.repro":"se reproduce","sg.cycle":"tiene ciclo de vida",
  "st.egg":"huevos","st.tad":"renacuajo","st.legs":"renacuajo con patas","st.froglet":"ranita","st.frog":"rana adulta","st.cat":"oruga","st.pupa":"pupa","st.bfly":"mariposa adulta","st.larva":"larva","st.mpupa":"pupa","st.mosq":"mosquito adulto","st.seed":"semilla","st.sprout":"plántula","st.young":"planta joven","st.flower":"planta con flores","st.pod":"vainas con semillas",
  "v.signs":"señales de vida","v.st":"etapa","v.kind":"¿vivo?",
  "c.living":"ser vivo","c.non":"no vivo","c.looks":"~ solo lo parece","c.nolife":"sin ciclo de vida","c.day":"día {d}","c.next":"luego: {nx} en {k} días","c.touch":"las hojas se cierran al tocarlas","c.dormant":"en reposo (latente) hasta regarla",
  "t1":"Día {d}: {o}, en la etapa {st}. Luego viene {nx}, en unos {k} días.",
  "t1end":"Día {d}: {o}, en la etapa {st}; se reproducirá y el ciclo empezará de nuevo.",
  "t1non":"Tras {d} días, {o}: no se ha alimentado, no ha respirado como un ser vivo ni ha tenido crías. No tiene ciclo de vida.",
  "t2.live":"{o}: muestra todas las señales de vida: necesita alimento, crece, respira, responde, elimina desechos y se reproduce.",
  "t2.bean":"Una semilla seca parece muerta, pero está viva: está en reposo (latente) y respira muy despacio. Con agua, aire y calor germina.",
  "t2.crystal":"Un cristal solo crece añadiendo capas por fuera. No come, no respira ni se reproduce, así que no es un ser vivo.",
  "t2.car":"Un coche toma combustible y aire y expulsa humo, pero no puede crecer, responder por sí mismo ni reproducirse: no es un ser vivo.",
  "t2.candle":"La llama de una vela necesita aire y desprende gases y calor, pero no crece desde dentro ni se reproduce: no es un ser vivo.",
  "t3.frog":"Pregunta: ¿por qué las ranas ponen sus huevos en el agua y cómo respira un renacuajo?","t3.bfly":"Pregunta: la oruga y la mariposa se ven muy distintas. ¿Son el mismo animal?",
  "t3.mosq":"Pregunta: ¿dónde podrían poner huevos los mosquitos cerca de tu casa? ¿Cómo lo evitas?","t3.bean":"Pregunta: ¿cómo demostrarías que una semilla seca está viva? (remoja unas, deja otras secas y compara)",
  "t3.mimosa":"Pregunta: ¿qué hace la planta sensitiva al tocarla y por qué podría ayudarle?","t3.crystal":"Pregunta: el cristal se hace más grande. ¿Por qué no es lo mismo que crecer como una planta?",
  "t3.car":"Pregunta: un coche se mueve y necesita combustible. ¿Qué señales de vida no tiene?","t3.candle":"Pregunta: una llama «respira» aire y «crece». ¿Por qué sigue sin ser un ser vivo?",
  "t4.frog":"Un estanque es un hábitat: agua, plantas e insectos dan a las ranas alimento y refugio. El cambio de forma de renacuajo a rana se llama metamorfosis.",
  "t4.bfly":"Las mariposas también tienen metamorfosis: huevo → oruga → pupa → adulto. La oruga come hojas; el adulto bebe néctar y poliniza flores.",
  "t4.mosq":"Los huevos, larvas y pupas del mosquito viven en agua estancada. Vaciar enfriadores, macetas y llantas una vez por semana rompe el ciclo y ayuda a prevenir el dengue y la malaria.",
  "t4.bean":"Las semillas necesitan agua, aire y el calor adecuado para germinar; la mayoría no necesita luz hasta que se abren las hojas.",
  "t4.mimosa":"Las plantas también responden: la sensitiva cierra sus hojas al tocarla y los girasoles se giran hacia el Sol.",
  "t4.crystal":"Los cristales de sal y azúcar crecen cuando el agua se evapora de una disolución: una buena actividad de cocina para comparar con una semilla que crece.",
  "t4.car":"Moverse no basta para estar vivo: muchos seres vivos (casi todas las plantas) no se desplazan, pero están vivos.",
  "t4.candle":"El fuego y los seres vivos usan oxígeno y desprenden dióxido de carbono, pero solo los seres vivos están hechos de células y se reproducen.",
  "t5":"Las plantas también son seres vivos: fabrican su alimento, crecen, respiran por poros diminutos de las hojas, responden a la luz y al tacto y producen semillas, aunque casi todas no se desplazan.",
  "t6":"Un hábitat es el hogar de un ser vivo: le da alimento, agua, aire, refugio y un lugar para criar. Estanques, desiertos, montañas, bosques y océanos son hábitats; sus partes vivas y no vivas funcionan juntas.",
  "q1":"En la pizarra: {o}, día {d}. ¿En qué etapa está y cuántos días faltan para la siguiente?",
  "s1a":"Etapas ({o}; día de inicio): {list}","s1b":"El día {d} cae en la etapa: {st}",
  "a1":"{st}; {nx} en {k} días","a1end":"{st}: la última etapa antes de que el ciclo empiece de nuevo",
  "q1n":"En la pizarra: {o}. ¿Es un ser vivo? ¿Qué señales de vida solo parece mostrar?",
  "s1n":"Señales que solo parece mostrar: {list}","s1m":"No crece desde dentro, no responde por sí mismo ni se reproduce","a1n":"{o}: no es un ser vivo",
  "q2":"En agua estancada, los huevos de mosquito llegan a adultos en unos {n} días. ¿Cada cuánto hay que vaciar un enfriador de agua para que no se críen?",
  "s2a":"Huevo → larva → pupa → adulto tarda unos {n} días","s2b":"Vaciarlo antes elimina las larvas y pupas antes de que sean adultos","a2":"al menos una vez por semana",
  "q3":"{o}: ¿ser vivo o no vivo? Revisa las señales de vida.",
  "s3a":"Señales que muestra: {list}","s3b":"Señales que en realidad no muestra: {list}",
  "q4":"Un huevo de mariposa eclosiona a los {a} días, la oruga come durante {b} días y la pupa dura {c} días. ¿Cuántos días pasan de huevo a adulto?",
  "s4a":"Suma el tiempo de cada etapa","a4":"{n} días",
  "q5":"Ordena el ciclo de vida de la rana: {list}.",
  "s5a":"Las ranas ponen huevos en el agua; nacen renacuajos que respiran con branquias","s5b":"Crecen las patas, la cola se encoge (ranita) y luego es una rana adulta"
 },
 hi:{
  "sw.day1":"{n} दिन","sw.dayN":"{n} दिन","sw.and":"और","sw.dayAt":"दिन {d}: हम एक {o} को देखते हैं। अभी यह <b>{stg}</b> अवस्था में है।","sw.rest":"यह मरा हुआ लगता है, पर यह बस पानी मिलने तक आराम कर रहा है।","sw.dayQ":"दिन {d}: हम एक {o} को देखते हैं। यह हिल सकता है, बड़ा हो सकता है या हवा ले सकता है, पर क्या यह सजीव है?","sw.idea":"<b>सजीव</b> में जीवन के सभी 7 लक्षण होते हैं: उसे भोजन चाहिए, वह वृद्धि करता है, श्वसन करता है, अनुक्रिया करता है (छूने, रोशनी या खतरे पर प्रतिक्रिया), अपशिष्ट निकालता है, जनन करता है (संतान पैदा करता है) और उसका जीवन चक्र होता है।","sw.alive":"{o} में <b>7 में से 7</b> लक्षण हैं, इसलिए यह <b>सजीव</b> है।","sw.notAlive":"{o} में <b>7 में से {y}</b> लक्षण हैं, इसलिए यह <b>निर्जीव</b> है।","sw.fake":"बस ऐसा लगता है कि: {list}; यह कभी संतान नहीं बनाता।","sw.cycle":"इसका <b>जीवन चक्र</b> (जिन अवस्थाओं से यह गुज़रता है): {path}।","sw.next":"अगली अवस्था {nx} है, लगभग {t} में।","sw.last":"यह आख़िरी अवस्था है: यह जनन करेगा और चक्र फिर से शुरू होगा।","sw.tryCycle":"करके देखिए: दिन वाला स्लाइडर खिसकाइए और सुनहरी अवस्था को जीवन चक्र के घेरे में आगे बढ़ते चमकते देखिए।","sw.tryFrog":"करके देखिए: चीज़ को 🐸 में बदलिए और उसे सभी 7 लक्षण और जीवन चक्र दिखाते देखिए।",
  "name":"सजीव: जीवन के लक्षण, जीवन चक्र और आवास","fsub":"सजीव भोजन लेते हैं, वृद्धि करते हैं, श्वसन करते हैं, अनुक्रिया करते हैं, अपशिष्ट निकालते हैं और जनन करते हैं",
  "idea":"सजीव में जीवन के सभी लक्षण होते हैं: उसे भोजन चाहिए, वह बढ़ता है, श्वसन करता है, परिवेश के प्रति अनुक्रिया करता है, अपशिष्ट निकालता है, जनन करता है और एक जीवन चक्र से गुज़रता है। कुछ निर्जीव वस्तुएँ इनमें से एक-दो लक्षण दिखाती हैं, पर सभी कभी नहीं।",
  "p.th":"वस्तु","p.day":"जीवन चक्र का दिन",
  "ex.pond":"🐸 तालाब: मेंढक का जीवन चक्र","ex.garden":"🦋 विद्यालय का बगीचा: तितली का जीवन चक्र","ex.home":"🦟 घर: रुके पानी में मच्छर","ex.lab":"🌱 कक्षा प्रयोगशाला: क्या बीज सजीव है?","ex.park":"🌿 उद्यान: छुईमुई का पौधा","ex.kitchen":"💎 रसोई: बढ़ता चीनी का क्रिस्टल","ex.street":"🚗 सड़क: क्या चलती कार सजीव है?",
  "o.frog":"मेंढक","o.bfly":"तितली","o.mosq":"मच्छर","o.bean":"सेम का बीज","o.mimosa":"छुईमुई का पौधा","o.crystal":"चीनी का क्रिस्टल","o.car":"कार","o.candle":"मोमबत्ती की लौ",
  "sg.food":"भोजन चाहिए","sg.grow":"वृद्धि करता है","sg.breathe":"श्वसन करता है","sg.respond":"अनुक्रिया करता है","sg.waste":"अपशिष्ट निकालता है","sg.repro":"जनन करता है","sg.cycle":"जीवन चक्र है",
  "st.egg":"अंडे","st.tad":"टैडपोल","st.legs":"टाँगों वाला टैडपोल","st.froglet":"छोटा मेंढक","st.frog":"वयस्क मेंढक","st.cat":"इल्ली","st.pupa":"प्यूपा","st.bfly":"वयस्क तितली","st.larva":"लार्वा","st.mpupa":"प्यूपा","st.mosq":"वयस्क मच्छर","st.seed":"बीज","st.sprout":"नवोद्भिद","st.young":"नया पौधा","st.flower":"फूल वाला पौधा","st.pod":"बीज वाली फलियाँ",
  "v.signs":"जीवन के लक्षण","v.st":"अवस्था","v.kind":"सजीव?",
  "c.living":"सजीव","c.non":"निर्जीव","c.looks":"~ केवल ऐसा लगता है","c.nolife":"कोई जीवन चक्र नहीं","c.day":"दिन {d}","c.next":"अगला: {nx}, {k} दिन में","c.touch":"छूने पर पत्तियाँ सिकुड़ती हैं","c.dormant":"पानी मिलने तक विश्राम (सुप्त)",
  "t1":"दिन {d}: {o} {st} अवस्था में है। लगभग {k} दिन में अगली अवस्था {nx} आएगी।",
  "t1end":"दिन {d}: {o} {st} अवस्था में है; यह जनन करेगा और चक्र फिर शुरू होगा।",
  "t1non":"{d} दिन बाद भी {o} ने न भोजन लिया, न सजीवों की तरह श्वसन किया, न संतान बनाई: इसका कोई जीवन चक्र नहीं।",
  "t2.live":"{o} में जीवन के सभी लक्षण हैं: इसे भोजन चाहिए, यह बढ़ता है, श्वसन करता है, अनुक्रिया करता है, अपशिष्ट निकालता है और जनन करता है।",
  "t2.bean":"सूखा बीज मृत लगता है, पर वह सजीव है: वह विश्राम (सुप्त) अवस्था में है और बहुत धीरे श्वसन करता है। पानी, हवा और गर्मी मिलने पर वह अंकुरित होता है।",
  "t2.crystal":"क्रिस्टल केवल बाहर परतें जुड़ने से बढ़ता है। वह न खाता है, न श्वसन करता है, न जनन करता है, इसलिए निर्जीव है।",
  "t2.car":"कार ईंधन और हवा लेती है और धुआँ छोड़ती है, पर वह बढ़ नहीं सकती, स्वयं अनुक्रिया नहीं करती, जनन नहीं करती, इसलिए निर्जीव है।",
  "t2.candle":"मोमबत्ती की लौ को हवा चाहिए और वह गैसें व ऊष्मा छोड़ती है, पर वह भीतर से नहीं बढ़ती और जनन नहीं करती, इसलिए निर्जीव है।",
  "t3.frog":"पूछिए: मेंढक पानी में अंडे क्यों देते हैं, और टैडपोल साँस कैसे लेता है?","t3.bfly":"पूछिए: इल्ली और तितली बहुत अलग दिखती हैं। क्या वे एक ही जंतु हैं?",
  "t3.mosq":"पूछिए: तुम्हारे घर के आसपास मच्छर कहाँ अंडे दे सकते हैं? उन्हें कैसे रोकोगे?","t3.bean":"पूछिए: कैसे दिखाओगे कि सूखा बीज सजीव है? (कुछ बीज भिगोओ, कुछ सूखे रखो, तुलना करो)",
  "t3.mimosa":"पूछिए: छूने पर छुईमुई क्या करती है, और इससे उसे क्या लाभ हो सकता है?","t3.crystal":"पूछिए: क्रिस्टल बड़ा होता है। यह पौधे की वृद्धि जैसा क्यों नहीं है?",
  "t3.car":"पूछिए: कार चलती है और उसे ईंधन चाहिए। उसमें जीवन के कौन-से लक्षण नहीं हैं?","t3.candle":"पूछिए: लौ हवा 'लेती' है और 'बढ़ती' है। फिर भी वह निर्जीव क्यों है?",
  "t4.frog":"तालाब एक आवास है: पानी, पौधे और कीट मेंढक को भोजन और आश्रय देते हैं। टैडपोल से मेंढक बनने तक रूप बदलने को कायांतरण कहते हैं।",
  "t4.bfly":"तितली में भी कायांतरण होता है: अंडा → इल्ली → प्यूपा → वयस्क। इल्ली पत्तियाँ खाती है; वयस्क मकरंद पीती है और परागण करती है।",
  "t4.mosq":"मच्छर के अंडे, लार्वा और प्यूपा रुके पानी में रहते हैं। कूलर, गमले और टायर सप्ताह में एक बार खाली करने से चक्र टूटता है और डेंगू व मलेरिया से बचाव होता है।",
  "t4.bean":"बीज को अंकुरण के लिए पानी, हवा और उचित गर्मी चाहिए; अधिकतर को पत्तियाँ खुलने तक प्रकाश की ज़रूरत नहीं होती।",
  "t4.mimosa":"पौधे भी अनुक्रिया करते हैं: छुईमुई छूने पर पत्तियाँ सिकोड़ लेती है और सूरजमुखी सूर्य की ओर मुड़ता है।",
  "t4.crystal":"विलयन से पानी वाष्पित होने पर नमक और चीनी के क्रिस्टल बढ़ते हैं: बढ़ते बीज से तुलना के लिए रसोई की अच्छी गतिविधि।",
  "t4.car":"चलना ही जीवन नहीं है: कई सजीव (अधिकतर पौधे) एक जगह से दूसरी जगह नहीं जाते, फिर भी सजीव हैं।",
  "t4.candle":"आग और सजीव दोनों ऑक्सीजन लेते और कार्बन डाइऑक्साइड छोड़ते हैं, पर केवल सजीव कोशिकाओं से बने होते हैं और जनन करते हैं।",
  "t5":"पौधे भी सजीव हैं: वे अपना भोजन बनाते हैं, बढ़ते हैं, पत्तियों के छोटे छिद्रों से श्वसन करते हैं, प्रकाश और स्पर्श के प्रति अनुक्रिया करते हैं और बीज बनाते हैं, पर अधिकतर एक जगह से दूसरी जगह नहीं जाते।",
  "t6":"आवास किसी सजीव का घर है। वह भोजन, पानी, हवा, आश्रय और बच्चे पालने की जगह देता है। तालाब, रेगिस्तान, पहाड़, जंगल और समुद्र आवास हैं; इनके सजीव और निर्जीव घटक मिलकर काम करते हैं।",
  "q1":"बोर्ड पर: दिन {d} पर एक {o}। यह किस अवस्था में है, और अगली अवस्था में कितने दिन बाकी हैं?",
  "s1a":"{o} की अवस्थाएँ (शुरुआती दिन): {list}","s1b":"दिन {d} इस अवस्था में आता है: {st}",
  "a1":"{st}; {nx} {k} दिन में","a1end":"{st}: चक्र फिर शुरू होने से पहले की अंतिम अवस्था",
  "q1n":"बोर्ड पर: एक {o}। क्या यह सजीव है? यह जीवन के कौन-से लक्षण केवल दिखाता-सा है?",
  "s1n":"केवल दिखने वाले लक्षण: {list}","s1m":"यह भीतर से नहीं बढ़ता, स्वयं अनुक्रिया नहीं करता, जनन नहीं करता","a1n":"{o} निर्जीव है",
  "q2":"रुके पानी में मच्छर के अंडे लगभग {n} दिन में वयस्क बन जाते हैं। मच्छरों का जनन रोकने के लिए कूलर कितनी बार खाली करना चाहिए?",
  "s2a":"अंडा → लार्वा → प्यूपा → वयस्क में लगभग {n} दिन लगते हैं","s2b":"उससे पहले खाली करने पर लार्वा और प्यूपा वयस्क बनने से पहले हट जाते हैं","a2":"कम से कम सप्ताह में एक बार",
  "q3":"क्या {o} सजीव है या निर्जीव? जीवन के लक्षण जाँचो।",
  "s3a":"दिखने वाले लक्षण: {list}","s3b":"जो लक्षण वास्तव में नहीं हैं: {list}",
  "q4":"तितली का अंडा {a} दिन में फूटता है, इल्ली {b} दिन खाती है और प्यूपा {c} दिन रहता है। अंडे से वयस्क तक कितने दिन?",
  "s4a":"हर अवस्था का समय जोड़ो","a4":"{n} दिन",
  "q5":"मेंढक के जीवन चक्र को क्रम में लगाओ: {list}।",
  "s5a":"मेंढक पानी में अंडे देते हैं; टैडपोल निकलते हैं जो क्लोम से साँस लेते हैं","s5b":"टाँगें निकलती हैं, पूँछ छोटी होती है (छोटा मेंढक), फिर वयस्क मेंढक बनता है"
 },
 te:{
  "sw.day1":"{n} రోజు","sw.dayN":"{n} రోజులు","sw.and":"మరియు","sw.dayAt":"రోజు {d}: మనం ఒక {o} ను గమనిస్తాం. ఇప్పుడు అది <b>{stg}</b> దశలో ఉంది.","sw.rest":"అది చనిపోయినట్లు కనిపిస్తుంది, కానీ నీరు దొరికే వరకు విశ్రాంతి తీసుకుంటోంది అంతే.","sw.dayQ":"రోజు {d}: మనం ఒక {o} ను గమనిస్తాం. అది కదలవచ్చు, పెద్దది కావచ్చు, గాలిని వాడవచ్చు, కానీ అది సజీవమా?","sw.idea":"<b>సజీవి</b> జీవానికి సంబంధించిన 7 లక్షణాలనూ చూపిస్తుంది: దానికి ఆహారం కావాలి, పెరుగుతుంది, శ్వాసిస్తుంది, ప్రతిస్పందిస్తుంది (స్పర్శ, కాంతి లేదా ప్రమాదానికి), వ్యర్థాలు విసర్జిస్తుంది, ప్రత్యుత్పత్తి చేస్తుంది (పిల్లలను కంటుంది), దానికి జీవిత చక్రం ఉంటుంది.","sw.alive":"{o} <b>7 లో 7</b> లక్షణాలనూ చూపిస్తుంది, కాబట్టి అది <b>సజీవి</b>.","sw.notAlive":"{o} <b>7 లో {y}</b> లక్షణాలు మాత్రమే చూపిస్తుంది, కాబట్టి అది <b>నిర్జీవి</b>.","sw.fake":"అది ఇలా చేస్తున్నట్లు కనిపిస్తుంది అంతే: {list}; అది ఎప్పుడూ పిల్లలను కనదు.","sw.cycle":"దాని <b>జీవిత చక్రం</b> (అది దాటే దశలు): {path}.","sw.next":"తర్వాత {nx} దశ వస్తుంది, సుమారు {t} లో.","sw.last":"ఇది చివరి దశ: అది ప్రత్యుత్పత్తి చేస్తుంది, చక్రం మళ్లీ మొదలవుతుంది.","sw.tryCycle":"ప్రయత్నించండి: రోజు స్లైడర్‌ను లాగి జీవిత చక్ర వలయం చుట్టూ కదులుతూ బంగారు దశ వెలగడం చూడండి.","sw.tryFrog":"ప్రయత్నించండి: వస్తువును 🐸 కి మార్చి అది 7 లక్షణాలనూ, జీవిత చక్రాన్నీ చూపించడం చూడండి.",
  "name":"సజీవులు: జీవ లక్షణాలు, జీవిత చక్రాలు, ఆవాసాలు","fsub":"సజీవులు ఆహారం తీసుకుంటాయి, పెరుగుతాయి, శ్వాసిస్తాయి, ప్రతిస్పందిస్తాయి, వ్యర్థాలు విసర్జిస్తాయి, ప్రత్యుత్పత్తి చేస్తాయి",
  "idea":"సజీవిలో అన్ని జీవ లక్షణాలు ఉంటాయి: దానికి ఆహారం కావాలి, అది పెరుగుతుంది, శ్వాసిస్తుంది, పరిసరాలకు ప్రతిస్పందిస్తుంది, వ్యర్థాలు విసర్జిస్తుంది, ప్రత్యుత్పత్తి చేస్తుంది, జీవిత చక్రం గుండా వెళుతుంది. కొన్ని నిర్జీవాలు ఒకటి రెండు లక్షణాలు చూపుతాయి, కానీ అన్నీ ఎప్పుడూ కాదు.",
  "p.th":"వస్తువు","p.day":"జీవిత చక్రంలో రోజు",
  "ex.pond":"🐸 చెరువు: కప్ప జీవిత చక్రం","ex.garden":"🦋 పాఠశాల తోట: సీతాకోకచిలుక జీవిత చక్రం","ex.home":"🦟 ఇల్లు: నిలిచిన నీటిలో దోమలు","ex.lab":"🌱 తరగతి ప్రయోగశాల: విత్తనం సజీవమా?","ex.park":"🌿 పార్కు: అత్తిపత్తి మొక్క","ex.kitchen":"💎 వంటగది: పెరిగే చక్కెర స్ఫటికం","ex.street":"🚗 వీధి: కదిలే కారు సజీవమా?",
  "o.frog":"కప్ప","o.bfly":"సీతాకోకచిలుక","o.mosq":"దోమ","o.bean":"చిక్కుడు విత్తనం","o.mimosa":"అత్తిపత్తి మొక్క","o.crystal":"చక్కెర స్ఫటికం","o.car":"కారు","o.candle":"కొవ్వొత్తి జ్వాల",
  "sg.food":"ఆహారం కావాలి","sg.grow":"పెరుగుతుంది","sg.breathe":"శ్వాసిస్తుంది","sg.respond":"ప్రతిస్పందిస్తుంది","sg.waste":"వ్యర్థాలు విసర్జిస్తుంది","sg.repro":"ప్రత్యుత్పత్తి చేస్తుంది","sg.cycle":"జీవిత చక్రం ఉంది",
  "st.egg":"గుడ్లు","st.tad":"టాడ్‌పోల్","st.legs":"కాళ్లున్న టాడ్‌పోల్","st.froglet":"చిన్న కప్ప","st.frog":"పెద్ద కప్ప","st.cat":"గొంగళి పురుగు","st.pupa":"ప్యూపా","st.bfly":"సీతాకోకచిలుక","st.larva":"లార్వా","st.mpupa":"ప్యూపా","st.mosq":"పెద్ద దోమ","st.seed":"విత్తనం","st.sprout":"మొలక","st.young":"చిన్న మొక్క","st.flower":"పూసిన మొక్క","st.pod":"విత్తనాల కాయలు",
  "v.signs":"జీవ లక్షణాలు","v.st":"దశ","v.kind":"సజీవమా?",
  "c.living":"సజీవం","c.non":"నిర్జీవం","c.looks":"~ అలా కనిపిస్తుంది మాత్రమే","c.nolife":"జీవిత చక్రం లేదు","c.day":"రోజు {d}","c.next":"తర్వాత: {nx}, {k} రోజుల్లో","c.touch":"తాకితే ఆకులు ముడుచుకుంటాయి","c.dormant":"నీరు అందే వరకు విశ్రాంతి (సుప్తావస్థ)",
  "t1":"రోజు {d}: {o} {st} దశలో ఉంది. సుమారు {k} రోజుల్లో తర్వాతి దశ {nx} వస్తుంది.",
  "t1end":"రోజు {d}: {o} {st} దశలో ఉంది; అది ప్రత్యుత్పత్తి చేస్తుంది, చక్రం మళ్లీ మొదలవుతుంది.",
  "t1non":"{d} రోజుల తర్వాత కూడా {o} ఆహారం తీసుకోలేదు, సజీవిలా శ్వాసించలేదు, సంతానం ఇవ్వలేదు: దానికి జీవిత చక్రం లేదు.",
  "t2.live":"{o}లో అన్ని జీవ లక్షణాలు ఉన్నాయి: దానికి ఆహారం కావాలి, పెరుగుతుంది, శ్వాసిస్తుంది, ప్రతిస్పందిస్తుంది, వ్యర్థాలు విసర్జిస్తుంది, ప్రత్యుత్పత్తి చేస్తుంది.",
  "t2.bean":"ఎండిన విత్తనం చనిపోయినట్లు కనిపిస్తుంది, కానీ అది సజీవం: సుప్తావస్థలో ఉండి చాలా నెమ్మదిగా శ్వాసిస్తుంది. నీరు, గాలి, వెచ్చదనం అందితే మొలకెత్తుతుంది.",
  "t2.crystal":"స్ఫటికం బయట పొరలు చేరడం వల్ల మాత్రమే పెరుగుతుంది. అది తినదు, శ్వాసించదు, ప్రత్యుత్పత్తి చేయదు, కాబట్టి నిర్జీవం.",
  "t2.car":"కారు ఇంధనం, గాలి తీసుకుని పొగ విడుస్తుంది, కానీ పెరగదు, తనంతట తాను ప్రతిస్పందించదు, ప్రత్యుత్పత్తి చేయదు, కాబట్టి నిర్జీవం.",
  "t2.candle":"కొవ్వొత్తి జ్వాలకు గాలి కావాలి, అది వాయువులు, వేడి విడుస్తుంది, కానీ లోపలి నుంచి పెరగదు, ప్రత్యుత్పత్తి చేయదు, కాబట్టి నిర్జీవం.",
  "t3.frog":"అడగండి: కప్పలు నీటిలో గుడ్లు ఎందుకు పెడతాయి? టాడ్‌పోల్ ఎలా శ్వాసిస్తుంది?","t3.bfly":"అడగండి: గొంగళి పురుగు, సీతాకోకచిలుక చాలా వేరుగా కనిపిస్తాయి. అవి ఒకే జంతువా?",
  "t3.mosq":"అడగండి: మీ ఇంటి చుట్టూ దోమలు ఎక్కడ గుడ్లు పెట్టవచ్చు? వాటిని ఎలా ఆపుతారు?","t3.bean":"అడగండి: ఎండిన విత్తనం సజీవమని ఎలా చూపిస్తారు? (కొన్ని నానబెట్టి, కొన్ని ఎండుగా ఉంచి పోల్చండి)",
  "t3.mimosa":"అడగండి: తాకినప్పుడు అత్తిపత్తి ఏం చేస్తుంది, అది దానికి ఎలా సహాయపడవచ్చు?","t3.crystal":"అడగండి: స్ఫటికం పెద్దదవుతుంది. అది మొక్క పెరుగుదల లాంటిది ఎందుకు కాదు?",
  "t3.car":"అడగండి: కారు కదులుతుంది, దానికి ఇంధనం కావాలి. దానికి ఏ జీవ లక్షణాలు లేవు?","t3.candle":"అడగండి: జ్వాల గాలిని 'పీలుస్తుంది', 'పెరుగుతుంది'. అయినా అది నిర్జీవం ఎందుకు?",
  "t4.frog":"చెరువు ఒక ఆవాసం: నీరు, మొక్కలు, కీటకాలు కప్పలకు ఆహారం, ఆశ్రయం ఇస్తాయి. టాడ్‌పోల్ నుంచి కప్పగా రూపం మారడాన్ని రూపవిక్రియ అంటారు.",
  "t4.bfly":"సీతాకోకచిలుకలోనూ రూపవిక్రియ ఉంది: గుడ్డు → గొంగళి పురుగు → ప్యూపా → పెద్దది. గొంగళి ఆకులు తింటుంది; పెద్దది మకరందం తాగి పరాగసంపర్కం చేస్తుంది.",
  "t4.mosq":"దోమ గుడ్లు, లార్వాలు, ప్యూపాలు నిలిచిన నీటిలో ఉంటాయి. కూలర్లు, కుండీలు, టైర్లను వారానికి ఒకసారి ఖాళీ చేస్తే చక్రం తెగి డెంగీ, మలేరియా నివారణకు సహాయపడుతుంది.",
  "t4.bean":"విత్తనాలు మొలకెత్తడానికి నీరు, గాలి, సరైన వెచ్చదనం కావాలి; చాలా వాటికి ఆకులు విచ్చుకునే వరకు వెలుతురు అవసరం లేదు.",
  "t4.mimosa":"మొక్కలు కూడా ప్రతిస్పందిస్తాయి: అత్తిపత్తి తాకితే ఆకులు ముడుచుకుంటుంది, పొద్దుతిరుగుడు సూర్యుని వైపు తిరుగుతుంది.",
  "t4.crystal":"ద్రావణం నుంచి నీరు ఆవిరైనప్పుడు ఉప్పు, చక్కెర స్ఫటికాలు పెరుగుతాయి: పెరిగే విత్తనంతో పోల్చడానికి మంచి వంటగది కృత్యం.",
  "t4.car":"కదలడం మాత్రమే జీవం కాదు: చాలా సజీవులు (ఎక్కువ మొక్కలు) ఒక చోటి నుంచి మరో చోటికి వెళ్లవు, అయినా సజీవాలే.",
  "t4.candle":"అగ్ని, సజీవులు రెండూ ఆక్సిజన్ వాడి కార్బన్ డయాక్సైడ్ విడుస్తాయి, కానీ సజీవులు మాత్రమే కణాలతో తయారై ప్రత్యుత్పత్తి చేస్తాయి.",
  "t5":"మొక్కలు కూడా సజీవాలే: అవి తమ ఆహారం తామే తయారుచేసుకుంటాయి, పెరుగుతాయి, ఆకుల్లోని చిన్న రంధ్రాల ద్వారా శ్వాసిస్తాయి, వెలుతురుకు, స్పర్శకు ప్రతిస్పందిస్తాయి, విత్తనాలు ఇస్తాయి; కానీ చాలావరకు ఒక చోటి నుంచి మరో చోటికి కదలవు.",
  "t6":"ఆవాసం ఒక సజీవి ఇల్లు. అది ఆహారం, నీరు, గాలి, ఆశ్రయం, పిల్లలను పెంచే చోటు ఇస్తుంది. చెరువులు, ఎడారులు, పర్వతాలు, అడవులు, సముద్రాలు ఆవాసాలు; వాటి సజీవ, నిర్జీవ భాగాలు కలిసి పనిచేస్తాయి.",
  "q1":"బోర్డుపై: రోజు {d} న ఒక {o}. అది ఏ దశలో ఉంది, తర్వాతి దశకు ఇంకా ఎన్ని రోజులు?",
  "s1a":"{o} దశలు (మొదలయ్యే రోజు): {list}","s1b":"రోజు {d} ఈ దశలో ఉంటుంది: {st}",
  "a1":"{st}; {k} రోజుల్లో {nx}","a1end":"{st}: చక్రం మళ్లీ మొదలయ్యే ముందు చివరి దశ",
  "q1n":"బోర్డుపై: ఒక {o}. ఇది సజీవమా? ఇది ఏ జీవ లక్షణాలను చూపుతున్నట్లు మాత్రమే కనిపిస్తుంది?",
  "s1n":"కనిపించే లక్షణాలు మాత్రమే: {list}","s1m":"ఇది లోపలి నుంచి పెరగదు, తనంతట తాను ప్రతిస్పందించదు, ప్రత్యుత్పత్తి చేయదు","a1n":"{o} నిర్జీవం",
  "q2":"నిలిచిన నీటిలో దోమ గుడ్లు సుమారు {n} రోజుల్లో పెద్ద దోమలవుతాయి. దోమల పెంపకం ఆపడానికి కూలర్‌ను ఎంత తరచుగా ఖాళీ చేయాలి?",
  "s2a":"గుడ్డు → లార్వా → ప్యూపా → పెద్దది కావడానికి సుమారు {n} రోజులు","s2b":"అంతకు ముందే ఖాళీ చేస్తే లార్వాలు, ప్యూపాలు పెద్దవి కాకముందే తొలగిపోతాయి","a2":"కనీసం వారానికి ఒకసారి",
  "q3":"{o} సజీవమా నిర్జీవమా? జీవ లక్షణాలు పరిశీలించండి.",
  "s3a":"చూపే లక్షణాలు: {list}","s3b":"నిజంగా చూపని లక్షణాలు: {list}",
  "q4":"సీతాకోకచిలుక గుడ్డు {a} రోజుల్లో పగులుతుంది, గొంగళి పురుగు {b} రోజులు తింటుంది, ప్యూపా {c} రోజులు ఉంటుంది. గుడ్డు నుంచి పెద్దదయ్యేందుకు ఎన్ని రోజులు?",
  "s4a":"ప్రతి దశ సమయాన్ని కలపండి","a4":"{n} రోజులు",
  "q5":"కప్ప జీవిత చక్రాన్ని క్రమంలో అమర్చండి: {list}.",
  "s5a":"కప్పలు నీటిలో గుడ్లు పెడతాయి; మొప్పలతో శ్వాసించే టాడ్‌పోల్‌లు బయటకు వస్తాయి","s5b":"కాళ్లు వస్తాయి, తోక చిన్నదవుతుంది (చిన్న కప్ప), తర్వాత పెద్ద కప్ప అవుతుంది"
 },
 ta:{
  "sw.day1":"{n} நாள்","sw.dayN":"{n} நாள்கள்","sw.and":"மற்றும்","sw.dayAt":"நாள் {d}: நாம் ஒரு {o} ஐக் கவனிக்கிறோம். இப்போது அது <b>{stg}</b> நிலையில் உள்ளது.","sw.rest":"அது இறந்ததுபோல் தெரிகிறது, ஆனால் நீர் கிடைக்கும் வரை ஓய்வில் உள்ளது அவ்வளவே.","sw.dayQ":"நாள் {d}: நாம் ஒரு {o} ஐக் கவனிக்கிறோம். அது நகரலாம், பெரிதாகலாம், காற்றைப் பயன்படுத்தலாம், ஆனால் அது உயிருள்ளதா?","sw.idea":"<b>உயிரினம்</b> உயிரின் 7 அறிகுறிகளையும் காட்டுகிறது: அதற்கு உணவு தேவை, வளர்கிறது, சுவாசிக்கிறது, துலங்குகிறது (தொடுதல், ஒளி அல்லது ஆபத்துக்கு), கழிவை நீக்குகிறது, இனப்பெருக்கம் செய்கிறது (குட்டிகளை உருவாக்குகிறது), அதற்கு வாழ்க்கைச் சுழற்சி உண்டு.","sw.alive":"{o} <b>7 இல் 7</b> அறிகுறிகளையும் காட்டுகிறது, எனவே அது <b>உயிருள்ளது</b>.","sw.notAlive":"{o} <b>7 இல் {y}</b> அறிகுறிகளை மட்டும் காட்டுகிறது, எனவே அது <b>உயிரற்றது</b>.","sw.fake":"அது இப்படிச் செய்வது போலத் தோன்றுகிறது அவ்வளவே: {list}; அது ஒருபோதும் குட்டிகளை உருவாக்காது.","sw.cycle":"அதன் <b>வாழ்க்கைச் சுழற்சி</b> (அது கடக்கும் நிலைகள்): {path}.","sw.next":"அடுத்து {nx} நிலை, சுமார் {t} இல்.","sw.last":"இதுவே கடைசி நிலை: அது இனப்பெருக்கம் செய்யும், சுழற்சி மீண்டும் தொடங்கும்.","sw.tryCycle":"முயன்று பாருங்கள்: நாள் நகர்த்தியை இழுத்து, வாழ்க்கைச் சுழற்சி வட்டத்தில் நகரும்போது தங்க நிலை ஒளிர்வதைப் பாருங்கள்.","sw.tryFrog":"முயன்று பாருங்கள்: பொருளை 🐸 ஆக மாற்றி, அது 7 அறிகுறிகளையும் வாழ்க்கைச் சுழற்சியையும் காட்டுவதைப் பாருங்கள்.",
  "name":"உயிரினங்கள்: உயிரின் அறிகுறிகள், வாழ்க்கைச் சுழற்சி, வாழிடங்கள்","fsub":"உயிரினங்கள் உணவு உண்கின்றன, வளர்கின்றன, சுவாசிக்கின்றன, தூண்டலுக்குத் துலங்குகின்றன, கழிவை நீக்குகின்றன, இனப்பெருக்கம் செய்கின்றன",
  "idea":"உயிருள்ளவை உயிரின் அனைத்து அறிகுறிகளையும் காட்டும்: உணவு தேவை, வளர்ச்சி, சுவாசம், சூழலுக்குத் துலங்கல், கழிவு நீக்கம், இனப்பெருக்கம், வாழ்க்கைச் சுழற்சி. சில உயிரற்றவை ஒன்றிரண்டு அறிகுறிகளைக் காட்டலாம், ஆனால் அனைத்தையும் ஒருபோதும் அல்ல.",
  "p.th":"பொருள்","p.day":"வாழ்க்கைச் சுழற்சியின் நாள்",
  "ex.pond":"🐸 குளம்: தவளையின் வாழ்க்கைச் சுழற்சி","ex.garden":"🦋 பள்ளித் தோட்டம்: வண்ணத்துப்பூச்சியின் வாழ்க்கைச் சுழற்சி","ex.home":"🦟 வீடு: தேங்கிய நீரில் கொசுக்கள்","ex.lab":"🌱 வகுப்பு ஆய்வகம்: விதை உயிருள்ளதா?","ex.park":"🌿 பூங்கா: தொட்டாற்சிணுங்கி","ex.kitchen":"💎 சமையலறை: வளரும் சர்க்கரைப் படிகம்","ex.street":"🚗 தெரு: நகரும் கார் உயிருள்ளதா?",
  "o.frog":"தவளை","o.bfly":"வண்ணத்துப்பூச்சி","o.mosq":"கொசு","o.bean":"அவரை விதை","o.mimosa":"தொட்டாற்சிணுங்கி","o.crystal":"சர்க்கரைப் படிகம்","o.car":"கார்","o.candle":"மெழுகுவர்த்திச் சுடர்",
  "sg.food":"உணவு தேவை","sg.grow":"வளர்கிறது","sg.breathe":"சுவாசிக்கிறது","sg.respond":"துலங்குகிறது","sg.waste":"கழிவை நீக்குகிறது","sg.repro":"இனப்பெருக்கம் செய்கிறது","sg.cycle":"வாழ்க்கைச் சுழற்சி உண்டு",
  "st.egg":"முட்டைகள்","st.tad":"தலைப்பிரட்டை","st.legs":"கால்கள் உள்ள தலைப்பிரட்டை","st.froglet":"இளம் தவளை","st.frog":"முதிர்ந்த தவளை","st.cat":"கம்பளிப்புழு","st.pupa":"கூட்டுப்புழு","st.bfly":"முதிர்ந்த வண்ணத்துப்பூச்சி","st.larva":"இளம்புழு","st.mpupa":"கூட்டுப்புழு","st.mosq":"முதிர்ந்த கொசு","st.seed":"விதை","st.sprout":"நாற்று","st.young":"இளம் செடி","st.flower":"பூக்கும் செடி","st.pod":"விதையுள்ள காய்கள்",
  "v.signs":"உயிரின் அறிகுறிகள்","v.st":"நிலை","v.kind":"உயிருள்ளதா?",
  "c.living":"உயிருள்ளது","c.non":"உயிரற்றது","c.looks":"~ அப்படித் தோன்றுகிறது மட்டும்","c.nolife":"வாழ்க்கைச் சுழற்சி இல்லை","c.day":"நாள் {d}","c.next":"அடுத்து: {nx}, {k} நாளில்","c.touch":"தொட்டால் இலைகள் மடங்கும்","c.dormant":"நீர் கிடைக்கும் வரை ஓய்வு (உறக்கநிலை)",
  "t1":"நாள் {d}: {o} {st} நிலையில் உள்ளது. சுமார் {k} நாளில் அடுத்த நிலை {nx} வரும்.",
  "t1end":"நாள் {d}: {o} {st} நிலையில் உள்ளது; அது இனப்பெருக்கம் செய்யும், சுழற்சி மீண்டும் தொடங்கும்.",
  "t1non":"{d} நாட்களுக்குப் பிறகும் {o} உணவு உண்ணவில்லை, உயிரினம் போலச் சுவாசிக்கவில்லை, சந்ததி தரவில்லை: அதற்கு வாழ்க்கைச் சுழற்சி இல்லை.",
  "t2.live":"{o} உயிரின் அனைத்து அறிகுறிகளையும் காட்டுகிறது: உணவு தேவை, வளர்கிறது, சுவாசிக்கிறது, துலங்குகிறது, கழிவை நீக்குகிறது, இனப்பெருக்கம் செய்கிறது.",
  "t2.bean":"உலர்ந்த விதை இறந்தது போலத் தோன்றும், ஆனால் அது உயிருள்ளது: உறக்கநிலையில் மிக மெதுவாகச் சுவாசிக்கிறது. நீர், காற்று, வெப்பம் கிடைத்தால் முளைக்கும்.",
  "t2.crystal":"படிகம் வெளிப்புறத்தில் அடுக்குகள் சேர்வதால் மட்டுமே பெரிதாகிறது. அது உண்பதில்லை, சுவாசிப்பதில்லை, இனப்பெருக்கம் செய்வதில்லை, எனவே உயிரற்றது.",
  "t2.car":"கார் எரிபொருளும் காற்றும் எடுத்துப் புகையை வெளியிடுகிறது, ஆனால் வளர்வதில்லை, தானாகத் துலங்குவதில்லை, இனப்பெருக்கம் செய்வதில்லை, எனவே உயிரற்றது.",
  "t2.candle":"மெழுகுவர்த்திச் சுடருக்குக் காற்று தேவை, அது வாயுக்களையும் வெப்பத்தையும் வெளியிடுகிறது, ஆனால் உள்ளிருந்து வளர்வதில்லை, இனப்பெருக்கம் செய்வதில்லை, எனவே உயிரற்றது.",
  "t3.frog":"கேளுங்கள்: தவளைகள் நீரில் ஏன் முட்டையிடுகின்றன? தலைப்பிரட்டை எப்படிச் சுவாசிக்கிறது?","t3.bfly":"கேளுங்கள்: கம்பளிப்புழுவும் வண்ணத்துப்பூச்சியும் மிக வேறாகத் தோன்றுகின்றன. இரண்டும் ஒரே விலங்கா?",
  "t3.mosq":"கேளுங்கள்: உங்கள் வீட்டைச் சுற்றி கொசுக்கள் எங்கே முட்டையிடலாம்? அவற்றை எப்படித் தடுப்பீர்கள்?","t3.bean":"கேளுங்கள்: உலர்ந்த விதை உயிருள்ளது என்று எப்படிக் காட்டுவீர்கள்? (சில விதைகளை ஊறவைத்து, சிலவற்றை உலர வைத்து ஒப்பிடுங்கள்)",
  "t3.mimosa":"கேளுங்கள்: தொட்டால் தொட்டாற்சிணுங்கி என்ன செய்கிறது, அது அதற்கு எப்படி உதவலாம்?","t3.crystal":"கேளுங்கள்: படிகம் பெரிதாகிறது. அது செடி வளர்வது போல ஏன் இல்லை?",
  "t3.car":"கேளுங்கள்: கார் நகர்கிறது, எரிபொருள் தேவை. அதற்கு எந்த உயிர் அறிகுறிகள் இல்லை?","t3.candle":"கேளுங்கள்: சுடர் காற்றை 'சுவாசிக்கிறது', 'வளர்கிறது'. இருந்தும் அது ஏன் உயிரற்றது?",
  "t4.frog":"குளம் ஒரு வாழிடம்: நீர், தாவரங்கள், பூச்சிகள் தவளைக்கு உணவும் புகலிடமும் தருகின்றன. தலைப்பிரட்டையிலிருந்து தவளையாக உருமாறுவது உருமாற்றம் எனப்படும்.",
  "t4.bfly":"வண்ணத்துப்பூச்சிக்கும் உருமாற்றம் உண்டு: முட்டை → கம்பளிப்புழு → கூட்டுப்புழு → முதிர்ந்தது. கம்பளிப்புழு இலைகளை உண்ணும்; முதிர்ந்தது தேன் குடித்து மகரந்தச் சேர்க்கை செய்யும்.",
  "t4.mosq":"கொசு முட்டைகள், இளம்புழுக்கள், கூட்டுப்புழுக்கள் தேங்கிய நீரில் வாழ்கின்றன. குளிர்விப்பான், தொட்டிகள், டயர்களை வாரம் ஒருமுறை காலி செய்தால் சுழற்சி உடைந்து டெங்கு, மலேரியா தடுக்க உதவும்.",
  "t4.bean":"விதைகள் முளைக்க நீர், காற்று, சரியான வெப்பம் தேவை; பெரும்பாலானவற்றுக்கு இலைகள் விரியும் வரை ஒளி தேவையில்லை.",
  "t4.mimosa":"தாவரங்களும் துலங்குகின்றன: தொட்டாற்சிணுங்கி தொட்டால் இலைகளை மடக்கும், சூரியகாந்தி சூரியனை நோக்கித் திரும்பும்.",
  "t4.crystal":"கரைசலில் இருந்து நீர் ஆவியாகும்போது உப்பு, சர்க்கரைப் படிகங்கள் வளர்கின்றன: வளரும் விதையுடன் ஒப்பிட நல்ல சமையலறைச் செயல்பாடு.",
  "t4.car":"நகர்வது மட்டும் உயிர் அல்ல: பல உயிரினங்கள் (பெரும்பாலான தாவரங்கள்) இடம் விட்டு இடம் நகர்வதில்லை, ஆனாலும் உயிருள்ளவை.",
  "t4.candle":"நெருப்பும் உயிரினங்களும் ஆக்சிஜனைப் பயன்படுத்திக் கார்பன் டைஆக்சைடை வெளியிடுகின்றன, ஆனால் உயிரினங்கள் மட்டுமே செல்களால் ஆனவை, இனப்பெருக்கம் செய்பவை.",
  "t5":"தாவரங்களும் உயிருள்ளவை: அவை தம் உணவைத் தாமே தயாரிக்கின்றன, வளர்கின்றன, இலைகளின் சிறு துளைகள் வழியாகச் சுவாசிக்கின்றன, ஒளிக்கும் தொடுதலுக்கும் துலங்குகின்றன, விதைகளைத் தருகின்றன; ஆனால் பெரும்பாலானவை இடம் விட்டு இடம் நகர்வதில்லை.",
  "t6":"வாழிடம் என்பது ஒரு உயிரினத்தின் வீடு. அது உணவு, நீர், காற்று, புகலிடம், குட்டிகளை வளர்க்கும் இடம் தருகிறது. குளங்கள், பாலைவனங்கள், மலைகள், காடுகள், கடல்கள் வாழிடங்கள்; அவற்றின் உயிருள்ள, உயிரற்ற பகுதிகள் சேர்ந்து இயங்குகின்றன.",
  "q1":"பலகையில்: நாள் {d} இல் ஒரு {o}. அது எந்த நிலையில் உள்ளது, அடுத்த நிலைக்கு இன்னும் எத்தனை நாட்கள்?",
  "s1a":"{o} இன் நிலைகள் (தொடங்கும் நாள்): {list}","s1b":"நாள் {d} இந்த நிலையில் வருகிறது: {st}",
  "a1":"{st}; {k} நாளில் {nx}","a1end":"{st}: சுழற்சி மீண்டும் தொடங்கும் முன் கடைசி நிலை",
  "q1n":"பலகையில்: ஒரு {o}. இது உயிருள்ளதா? இது எந்த உயிர் அறிகுறிகளைக் காட்டுவது போல மட்டும் தோன்றுகிறது?",
  "s1n":"தோற்றத்தில் மட்டும் உள்ள அறிகுறிகள்: {list}","s1m":"இது உள்ளிருந்து வளர்வதில்லை, தானாகத் துலங்குவதில்லை, இனப்பெருக்கம் செய்வதில்லை","a1n":"{o} உயிரற்றது",
  "q2":"தேங்கிய நீரில் கொசு முட்டைகள் சுமார் {n} நாளில் முதிர்ந்த கொசுக்களாகின்றன. கொசு இனப்பெருக்கத்தைத் தடுக்க குளிர்விப்பானை எத்தனை முறை காலி செய்ய வேண்டும்?",
  "s2a":"முட்டை → இளம்புழு → கூட்டுப்புழு → முதிர்ந்தது ஆக சுமார் {n} நாட்கள்","s2b":"அதற்கு முன் காலி செய்தால் இளம்புழுக்களும் கூட்டுப்புழுக்களும் முதிர்வதற்கு முன் நீங்கும்","a2":"குறைந்தது வாரம் ஒருமுறை",
  "q3":"{o} உயிருள்ளதா உயிரற்றதா? உயிரின் அறிகுறிகளைச் சரிபாருங்கள்.",
  "s3a":"காட்டும் அறிகுறிகள்: {list}","s3b":"உண்மையில் காட்டாத அறிகுறிகள்: {list}",
  "q4":"வண்ணத்துப்பூச்சி முட்டை {a} நாளில் பொரிகிறது, கம்பளிப்புழு {b} நாட்கள் உண்கிறது, கூட்டுப்புழு {c} நாட்கள் இருக்கிறது. முட்டையிலிருந்து முதிர்ந்ததாக எத்தனை நாட்கள்?",
  "s4a":"ஒவ்வொரு நிலையின் நேரத்தையும் கூட்டுங்கள்","a4":"{n} நாட்கள்",
  "q5":"தவளையின் வாழ்க்கைச் சுழற்சியை வரிசைப்படுத்துங்கள்: {list}.",
  "s5a":"தவளைகள் நீரில் முட்டையிடும்; செவுள்களால் சுவாசிக்கும் தலைப்பிரட்டைகள் வெளிவரும்","s5b":"கால்கள் வளரும், வால் சுருங்கும் (இளம் தவளை), பின்னர் முதிர்ந்த தவளை ஆகும்"
 },
 kn:{
  "sw.day1":"{n} ದಿನ","sw.dayN":"{n} ದಿನಗಳು","sw.and":"ಮತ್ತು","sw.dayAt":"ದಿನ {d}: ನಾವು ಒಂದು {o} ಅನ್ನು ಗಮನಿಸುತ್ತೇವೆ. ಈಗ ಅದು <b>{stg}</b> ಹಂತದಲ್ಲಿದೆ.","sw.rest":"ಅದು ಸತ್ತಂತೆ ಕಾಣುತ್ತದೆ, ಆದರೆ ನೀರು ಸಿಗುವವರೆಗೆ ವಿಶ್ರಮಿಸುತ್ತಿದೆ ಅಷ್ಟೆ.","sw.dayQ":"ದಿನ {d}: ನಾವು ಒಂದು {o} ಅನ್ನು ಗಮನಿಸುತ್ತೇವೆ. ಅದು ಚಲಿಸಬಹುದು, ದೊಡ್ಡದಾಗಬಹುದು, ಗಾಳಿ ಬಳಸಬಹುದು, ಆದರೆ ಅದು ಸಜೀವವೇ?","sw.idea":"<b>ಸಜೀವಿ</b> ಜೀವದ ಎಲ್ಲಾ 7 ಲಕ್ಷಣಗಳನ್ನು ತೋರಿಸುತ್ತದೆ: ಅದಕ್ಕೆ ಆಹಾರ ಬೇಕು, ಬೆಳೆಯುತ್ತದೆ, ಉಸಿರಾಡುತ್ತದೆ, ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ (ಸ್ಪರ್ಶ, ಬೆಳಕು ಅಥವಾ ಅಪಾಯಕ್ಕೆ), ತ್ಯಾಜ್ಯ ಹೊರಹಾಕುತ್ತದೆ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ (ಮರಿಗಳನ್ನು ಹುಟ್ಟಿಸುತ್ತದೆ) ಮತ್ತು ಅದಕ್ಕೆ ಜೀವನ ಚಕ್ರವಿದೆ.","sw.alive":"{o} <b>7 ರಲ್ಲಿ 7</b> ಲಕ್ಷಣಗಳನ್ನೂ ತೋರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು <b>ಸಜೀವಿ</b>.","sw.notAlive":"{o} <b>7 ರಲ್ಲಿ {y}</b> ಲಕ್ಷಣಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು <b>ನಿರ್ಜೀವಿ</b>.","sw.fake":"ಅದು ಹೀಗೆ ಮಾಡುತ್ತಿರುವಂತೆ ಕಾಣುತ್ತದೆ ಅಷ್ಟೆ: {list}; ಅದು ಎಂದಿಗೂ ಮರಿಗಳನ್ನು ಹುಟ್ಟಿಸುವುದಿಲ್ಲ.","sw.cycle":"ಅದರ <b>ಜೀವನ ಚಕ್ರ</b> (ಅದು ದಾಟುವ ಹಂತಗಳು): {path}.","sw.next":"ಮುಂದೆ {nx} ಹಂತ, ಸುಮಾರು {t} ನಲ್ಲಿ.","sw.last":"ಇದು ಕೊನೆಯ ಹಂತ: ಅದು ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ ಮತ್ತು ಚಕ್ರ ಮತ್ತೆ ಆರಂಭವಾಗುತ್ತದೆ.","sw.tryCycle":"ಪ್ರಯತ್ನಿಸಿ: ದಿನದ ಸ್ಲೈಡರ್ ಎಳೆದು, ಜೀವನ ಚಕ್ರದ ವೃತ್ತದಲ್ಲಿ ಸಾಗುತ್ತಾ ಚಿನ್ನದ ಹಂತ ಬೆಳಗುವುದನ್ನು ನೋಡಿ.","sw.tryFrog":"ಪ್ರಯತ್ನಿಸಿ: ವಸ್ತುವನ್ನು 🐸 ಗೆ ಬದಲಿಸಿ, ಅದು ಎಲ್ಲಾ 7 ಲಕ್ಷಣಗಳನ್ನು ಮತ್ತು ಜೀವನ ಚಕ್ರವನ್ನು ತೋರಿಸುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಜೀವಿಗಳು: ಜೀವದ ಲಕ್ಷಣಗಳು, ಜೀವನ ಚಕ್ರ ಮತ್ತು ಆವಾಸಗಳು","fsub":"ಸಜೀವಿಗಳು ಆಹಾರ ಸೇವಿಸುತ್ತವೆ, ಬೆಳೆಯುತ್ತವೆ, ಉಸಿರಾಡುತ್ತವೆ, ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ, ತ್ಯಾಜ್ಯ ಹೊರಹಾಕುತ್ತವೆ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ",
  "idea":"ಸಜೀವಿಯಲ್ಲಿ ಜೀವದ ಎಲ್ಲ ಲಕ್ಷಣಗಳಿರುತ್ತವೆ: ಅದಕ್ಕೆ ಆಹಾರ ಬೇಕು, ಅದು ಬೆಳೆಯುತ್ತದೆ, ಉಸಿರಾಡುತ್ತದೆ, ಪರಿಸರಕ್ಕೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ, ತ್ಯಾಜ್ಯ ಹೊರಹಾಕುತ್ತದೆ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ ಮತ್ತು ಜೀವನ ಚಕ್ರದ ಮೂಲಕ ಸಾಗುತ್ತದೆ. ಕೆಲವು ನಿರ್ಜೀವ ವಸ್ತುಗಳು ಒಂದೆರಡು ಲಕ್ಷಣ ತೋರಿಸಬಹುದು, ಆದರೆ ಎಲ್ಲವನ್ನೂ ಎಂದೂ ಅಲ್ಲ.",
  "p.th":"ವಸ್ತು","p.day":"ಜೀವನ ಚಕ್ರದ ದಿನ",
  "ex.pond":"🐸 ಕೊಳ: ಕಪ್ಪೆಯ ಜೀವನ ಚಕ್ರ","ex.garden":"🦋 ಶಾಲಾ ತೋಟ: ಚಿಟ್ಟೆಯ ಜೀವನ ಚಕ್ರ","ex.home":"🦟 ಮನೆ: ನಿಂತ ನೀರಿನಲ್ಲಿ ಸೊಳ್ಳೆಗಳು","ex.lab":"🌱 ತರಗತಿ ಪ್ರಯೋಗಾಲಯ: ಬೀಜ ಸಜೀವವೇ?","ex.park":"🌿 ಉದ್ಯಾನ: ಮುಟ್ಟಿದರೆ ಮುನಿ ಸಸ್ಯ","ex.kitchen":"💎 ಅಡುಗೆಮನೆ: ಬೆಳೆಯುವ ಸಕ್ಕರೆ ಹರಳು","ex.street":"🚗 ರಸ್ತೆ: ಚಲಿಸುವ ಕಾರು ಸಜೀವವೇ?",
  "o.frog":"ಕಪ್ಪೆ","o.bfly":"ಚಿಟ್ಟೆ","o.mosq":"ಸೊಳ್ಳೆ","o.bean":"ಅವರೆ ಬೀಜ","o.mimosa":"ಮುಟ್ಟಿದರೆ ಮುನಿ ಸಸ್ಯ","o.crystal":"ಸಕ್ಕರೆ ಹರಳು","o.car":"ಕಾರು","o.candle":"ಮೇಣದಬತ್ತಿಯ ಜ್ವಾಲೆ",
  "sg.food":"ಆಹಾರ ಬೇಕು","sg.grow":"ಬೆಳೆಯುತ್ತದೆ","sg.breathe":"ಉಸಿರಾಡುತ್ತದೆ","sg.respond":"ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ","sg.waste":"ತ್ಯಾಜ್ಯ ಹೊರಹಾಕುತ್ತದೆ","sg.repro":"ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ","sg.cycle":"ಜೀವನ ಚಕ್ರ ಇದೆ",
  "st.egg":"ಮೊಟ್ಟೆಗಳು","st.tad":"ಗೊದಮೊಟ್ಟೆ","st.legs":"ಕಾಲುಗಳಿರುವ ಗೊದಮೊಟ್ಟೆ","st.froglet":"ಮರಿ ಕಪ್ಪೆ","st.frog":"ಪ್ರೌಢ ಕಪ್ಪೆ","st.cat":"ಕಂಬಳಿಹುಳು","st.pupa":"ಕೋಶಾವಸ್ಥೆ","st.bfly":"ಪ್ರೌಢ ಚಿಟ್ಟೆ","st.larva":"ಲಾರ್ವಾ","st.mpupa":"ಕೋಶಾವಸ್ಥೆ","st.mosq":"ಪ್ರೌಢ ಸೊಳ್ಳೆ","st.seed":"ಬೀಜ","st.sprout":"ಸಸಿ","st.young":"ಎಳೆಯ ಸಸ್ಯ","st.flower":"ಹೂಬಿಟ್ಟ ಸಸ್ಯ","st.pod":"ಬೀಜವಿರುವ ಕಾಯಿಗಳು",
  "v.signs":"ಜೀವದ ಲಕ್ಷಣಗಳು","v.st":"ಹಂತ","v.kind":"ಸಜೀವವೇ?",
  "c.living":"ಸಜೀವ","c.non":"ನಿರ್ಜೀವ","c.looks":"~ ಹಾಗೆ ಕಾಣುತ್ತದೆ ಅಷ್ಟೇ","c.nolife":"ಜೀವನ ಚಕ್ರ ಇಲ್ಲ","c.day":"ದಿನ {d}","c.next":"ಮುಂದೆ: {nx}, {k} ದಿನದಲ್ಲಿ","c.touch":"ಮುಟ್ಟಿದರೆ ಎಲೆಗಳು ಮುದುಡುತ್ತವೆ","c.dormant":"ನೀರು ಸಿಗುವವರೆಗೆ ವಿಶ್ರಾಂತಿ (ಸುಪ್ತಾವಸ್ಥೆ)",
  "t1":"ದಿನ {d}: {o} {st} ಹಂತದಲ್ಲಿದೆ. ಸುಮಾರು {k} ದಿನದಲ್ಲಿ ಮುಂದಿನ ಹಂತ {nx} ಬರುತ್ತದೆ.",
  "t1end":"ದಿನ {d}: {o} {st} ಹಂತದಲ್ಲಿದೆ; ಅದು ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ, ಚಕ್ರ ಮತ್ತೆ ಆರಂಭವಾಗುತ್ತದೆ.",
  "t1non":"{d} ದಿನಗಳ ನಂತರವೂ {o} ಆಹಾರ ಸೇವಿಸಿಲ್ಲ, ಸಜೀವಿಯಂತೆ ಉಸಿರಾಡಿಲ್ಲ, ಸಂತಾನ ಕೊಟ್ಟಿಲ್ಲ: ಅದಕ್ಕೆ ಜೀವನ ಚಕ್ರ ಇಲ್ಲ.",
  "t2.live":"{o} ಜೀವದ ಎಲ್ಲ ಲಕ್ಷಣಗಳನ್ನೂ ತೋರಿಸುತ್ತದೆ: ಅದಕ್ಕೆ ಆಹಾರ ಬೇಕು, ಬೆಳೆಯುತ್ತದೆ, ಉಸಿರಾಡುತ್ತದೆ, ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ, ತ್ಯಾಜ್ಯ ಹೊರಹಾಕುತ್ತದೆ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ.",
  "t2.bean":"ಒಣ ಬೀಜ ಸತ್ತಂತೆ ಕಾಣುತ್ತದೆ, ಆದರೆ ಅದು ಸಜೀವ: ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಉಸಿರಾಡುತ್ತದೆ. ನೀರು, ಗಾಳಿ, ಬೆಚ್ಚಗೆ ಸಿಕ್ಕರೆ ಮೊಳಕೆಯೊಡೆಯುತ್ತದೆ.",
  "t2.crystal":"ಹರಳು ಹೊರಗೆ ಪದರಗಳು ಸೇರುವುದರಿಂದ ಮಾತ್ರ ದೊಡ್ಡದಾಗುತ್ತದೆ. ಅದು ತಿನ್ನುವುದಿಲ್ಲ, ಉಸಿರಾಡುವುದಿಲ್ಲ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿರ್ಜೀವ.",
  "t2.car":"ಕಾರು ಇಂಧನ ಮತ್ತು ಗಾಳಿ ತೆಗೆದುಕೊಂಡು ಹೊಗೆ ಬಿಡುತ್ತದೆ, ಆದರೆ ಬೆಳೆಯುವುದಿಲ್ಲ, ತಾನಾಗಿ ಪ್ರತಿಕ್ರಿಯಿಸುವುದಿಲ್ಲ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿರ್ಜೀವ.",
  "t2.candle":"ಮೇಣದಬತ್ತಿಯ ಜ್ವಾಲೆಗೆ ಗಾಳಿ ಬೇಕು, ಅದು ಅನಿಲಗಳು ಮತ್ತು ಶಾಖ ಬಿಡುತ್ತದೆ, ಆದರೆ ಒಳಗಿನಿಂದ ಬೆಳೆಯುವುದಿಲ್ಲ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿರ್ಜೀವ.",
  "t3.frog":"ಕೇಳಿ: ಕಪ್ಪೆಗಳು ನೀರಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಏಕೆ ಇಡುತ್ತವೆ? ಗೊದಮೊಟ್ಟೆ ಹೇಗೆ ಉಸಿರಾಡುತ್ತದೆ?","t3.bfly":"ಕೇಳಿ: ಕಂಬಳಿಹುಳು ಮತ್ತು ಚಿಟ್ಟೆ ತುಂಬಾ ಬೇರೆಯಾಗಿ ಕಾಣುತ್ತವೆ. ಅವು ಒಂದೇ ಪ್ರಾಣಿಯೇ?",
  "t3.mosq":"ಕೇಳಿ: ನಿಮ್ಮ ಮನೆಯ ಸುತ್ತ ಸೊಳ್ಳೆಗಳು ಎಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡಬಹುದು? ಅವನ್ನು ಹೇಗೆ ತಡೆಯುತ್ತೀರಿ?","t3.bean":"ಕೇಳಿ: ಒಣ ಬೀಜ ಸಜೀವ ಎಂದು ಹೇಗೆ ತೋರಿಸುತ್ತೀರಿ? (ಕೆಲವು ಬೀಜ ನೆನೆಸಿ, ಕೆಲವು ಒಣಗಿರಲಿ, ಹೋಲಿಸಿ)",
  "t3.mimosa":"ಕೇಳಿ: ಮುಟ್ಟಿದಾಗ ಮುಟ್ಟಿದರೆ ಮುನಿ ಏನು ಮಾಡುತ್ತದೆ, ಅದು ಅದಕ್ಕೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?","t3.crystal":"ಕೇಳಿ: ಹರಳು ದೊಡ್ಡದಾಗುತ್ತದೆ. ಅದು ಸಸ್ಯದ ಬೆಳವಣಿಗೆಯಂತೆ ಏಕೆ ಅಲ್ಲ?",
  "t3.car":"ಕೇಳಿ: ಕಾರು ಚಲಿಸುತ್ತದೆ, ಅದಕ್ಕೆ ಇಂಧನ ಬೇಕು. ಅದಕ್ಕೆ ಯಾವ ಜೀವ ಲಕ್ಷಣಗಳಿಲ್ಲ?","t3.candle":"ಕೇಳಿ: ಜ್ವಾಲೆ ಗಾಳಿಯನ್ನು 'ಉಸಿರಾಡುತ್ತದೆ', 'ಬೆಳೆಯುತ್ತದೆ'. ಆದರೂ ಅದು ನಿರ್ಜೀವ ಏಕೆ?",
  "t4.frog":"ಕೊಳ ಒಂದು ಆವಾಸ: ನೀರು, ಸಸ್ಯಗಳು, ಕೀಟಗಳು ಕಪ್ಪೆಗಳಿಗೆ ಆಹಾರ ಮತ್ತು ಆಶ್ರಯ ಕೊಡುತ್ತವೆ. ಗೊದಮೊಟ್ಟೆಯಿಂದ ಕಪ್ಪೆಯಾಗಿ ರೂಪ ಬದಲಾಗುವುದನ್ನು ರೂಪಾಂತರ ಎನ್ನುತ್ತಾರೆ.",
  "t4.bfly":"ಚಿಟ್ಟೆಯಲ್ಲೂ ರೂಪಾಂತರವಿದೆ: ಮೊಟ್ಟೆ → ಕಂಬಳಿಹುಳು → ಕೋಶಾವಸ್ಥೆ → ಪ್ರೌಢ. ಕಂಬಳಿಹುಳು ಎಲೆ ತಿನ್ನುತ್ತದೆ; ಪ್ರೌಢ ಚಿಟ್ಟೆ ಮಕರಂದ ಹೀರಿ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುತ್ತದೆ.",
  "t4.mosq":"ಸೊಳ್ಳೆಯ ಮೊಟ್ಟೆ, ಲಾರ್ವಾ, ಕೋಶಾವಸ್ಥೆ ನಿಂತ ನೀರಿನಲ್ಲಿರುತ್ತವೆ. ಕೂಲರ್, ಕುಂಡ, ಟೈರ್‌ಗಳನ್ನು ವಾರಕ್ಕೊಮ್ಮೆ ಖಾಲಿ ಮಾಡಿದರೆ ಚಕ್ರ ಮುರಿದು ಡೆಂಗಿ, ಮಲೇರಿಯಾ ತಡೆಯಲು ನೆರವಾಗುತ್ತದೆ.",
  "t4.bean":"ಬೀಜ ಮೊಳಕೆಯೊಡೆಯಲು ನೀರು, ಗಾಳಿ, ಸರಿಯಾದ ಬೆಚ್ಚಗೆ ಬೇಕು; ಹೆಚ್ಚಿನವುಗಳಿಗೆ ಎಲೆ ತೆರೆಯುವವರೆಗೆ ಬೆಳಕು ಬೇಡ.",
  "t4.mimosa":"ಸಸ್ಯಗಳೂ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ: ಮುಟ್ಟಿದರೆ ಮುನಿ ಮುಟ್ಟಿದಾಗ ಎಲೆ ಮುದುಡುತ್ತದೆ, ಸೂರ್ಯಕಾಂತಿ ಸೂರ್ಯನತ್ತ ತಿರುಗುತ್ತದೆ.",
  "t4.crystal":"ದ್ರಾವಣದಿಂದ ನೀರು ಆವಿಯಾದಾಗ ಉಪ್ಪು, ಸಕ್ಕರೆ ಹರಳುಗಳು ಬೆಳೆಯುತ್ತವೆ: ಬೆಳೆಯುವ ಬೀಜದೊಂದಿಗೆ ಹೋಲಿಸಲು ಒಳ್ಳೆಯ ಅಡುಗೆಮನೆ ಚಟುವಟಿಕೆ.",
  "t4.car":"ಚಲಿಸುವುದೊಂದೇ ಜೀವವಲ್ಲ: ಅನೇಕ ಸಜೀವಿಗಳು (ಹೆಚ್ಚಿನ ಸಸ್ಯಗಳು) ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಚಲಿಸುವುದಿಲ್ಲ, ಆದರೂ ಸಜೀವಿಗಳು.",
  "t4.candle":"ಬೆಂಕಿ ಮತ್ತು ಸಜೀವಿಗಳು ಎರಡೂ ಆಮ್ಲಜನಕ ಬಳಸಿ ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಿಡುತ್ತವೆ, ಆದರೆ ಸಜೀವಿಗಳು ಮಾತ್ರ ಜೀವಕೋಶಗಳಿಂದಾಗಿವೆ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ.",
  "t5":"ಸಸ್ಯಗಳೂ ಸಜೀವಿಗಳು: ತಮ್ಮ ಆಹಾರ ತಾವೇ ತಯಾರಿಸುತ್ತವೆ, ಬೆಳೆಯುತ್ತವೆ, ಎಲೆಗಳ ಸಣ್ಣ ರಂಧ್ರಗಳ ಮೂಲಕ ಉಸಿರಾಡುತ್ತವೆ, ಬೆಳಕು ಮತ್ತು ಸ್ಪರ್ಶಕ್ಕೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ, ಬೀಜ ಕೊಡುತ್ತವೆ; ಆದರೆ ಹೆಚ್ಚಿನವು ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಚಲಿಸುವುದಿಲ್ಲ.",
  "t6":"ಆವಾಸ ಎಂದರೆ ಸಜೀವಿಯ ಮನೆ. ಅದು ಆಹಾರ, ನೀರು, ಗಾಳಿ, ಆಶ್ರಯ ಮತ್ತು ಮರಿಗಳನ್ನು ಬೆಳೆಸುವ ಸ್ಥಳ ಕೊಡುತ್ತದೆ. ಕೊಳ, ಮರುಭೂಮಿ, ಪರ್ವತ, ಕಾಡು, ಸಮುದ್ರಗಳು ಆವಾಸಗಳು; ಅವುಗಳ ಸಜೀವ ಮತ್ತು ನಿರ್ಜೀವ ಭಾಗಗಳು ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ದಿನ {d} ರಂದು ಒಂದು {o}. ಅದು ಯಾವ ಹಂತದಲ್ಲಿದೆ, ಮುಂದಿನ ಹಂತಕ್ಕೆ ಇನ್ನೂ ಎಷ್ಟು ದಿನ?",
  "s1a":"{o} ಹಂತಗಳು (ಆರಂಭದ ದಿನ): {list}","s1b":"ದಿನ {d} ಈ ಹಂತದಲ್ಲಿ ಬರುತ್ತದೆ: {st}",
  "a1":"{st}; {k} ದಿನದಲ್ಲಿ {nx}","a1end":"{st}: ಚಕ್ರ ಮತ್ತೆ ಆರಂಭವಾಗುವ ಮೊದಲಿನ ಕೊನೆಯ ಹಂತ",
  "q1n":"ಫಲಕದಲ್ಲಿ: ಒಂದು {o}. ಇದು ಸಜೀವವೇ? ಇದು ಯಾವ ಜೀವ ಲಕ್ಷಣಗಳನ್ನು ತೋರಿಸುವಂತೆ ಮಾತ್ರ ಕಾಣುತ್ತದೆ?",
  "s1n":"ಕಾಣುವ ಲಕ್ಷಣಗಳು ಮಾತ್ರ: {list}","s1m":"ಇದು ಒಳಗಿನಿಂದ ಬೆಳೆಯುವುದಿಲ್ಲ, ತಾನಾಗಿ ಪ್ರತಿಕ್ರಿಯಿಸುವುದಿಲ್ಲ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುವುದಿಲ್ಲ","a1n":"{o} ನಿರ್ಜೀವ",
  "q2":"ನಿಂತ ನೀರಿನಲ್ಲಿ ಸೊಳ್ಳೆಯ ಮೊಟ್ಟೆಗಳು ಸುಮಾರು {n} ದಿನದಲ್ಲಿ ಪ್ರೌಢ ಸೊಳ್ಳೆಗಳಾಗುತ್ತವೆ. ಸೊಳ್ಳೆ ಸಂತಾನ ತಡೆಯಲು ಕೂಲರ್ ಅನ್ನು ಎಷ್ಟು ಬಾರಿ ಖಾಲಿ ಮಾಡಬೇಕು?",
  "s2a":"ಮೊಟ್ಟೆ → ಲಾರ್ವಾ → ಕೋಶಾವಸ್ಥೆ → ಪ್ರೌಢ ಆಗಲು ಸುಮಾರು {n} ದಿನ","s2b":"ಅದಕ್ಕೂ ಮೊದಲು ಖಾಲಿ ಮಾಡಿದರೆ ಲಾರ್ವಾ, ಕೋಶಗಳು ಪ್ರೌಢವಾಗುವ ಮೊದಲೇ ತೆಗೆಯಲ್ಪಡುತ್ತವೆ","a2":"ಕನಿಷ್ಠ ವಾರಕ್ಕೊಮ್ಮೆ",
  "q3":"{o} ಸಜೀವವೇ ನಿರ್ಜೀವವೇ? ಜೀವದ ಲಕ್ಷಣಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.",
  "s3a":"ತೋರಿಸುವ ಲಕ್ಷಣಗಳು: {list}","s3b":"ನಿಜವಾಗಿ ತೋರಿಸದ ಲಕ್ಷಣಗಳು: {list}",
  "q4":"ಚಿಟ್ಟೆಯ ಮೊಟ್ಟೆ {a} ದಿನದಲ್ಲಿ ಒಡೆಯುತ್ತದೆ, ಕಂಬಳಿಹುಳು {b} ದಿನ ತಿನ್ನುತ್ತದೆ, ಕೋಶಾವಸ್ಥೆ {c} ದಿನ ಇರುತ್ತದೆ. ಮೊಟ್ಟೆಯಿಂದ ಪ್ರೌಢವಾಗಲು ಎಷ್ಟು ದಿನ?",
  "s4a":"ಪ್ರತಿ ಹಂತದ ಸಮಯ ಕೂಡಿಸಿ","a4":"{n} ದಿನ",
  "q5":"ಕಪ್ಪೆಯ ಜೀವನ ಚಕ್ರವನ್ನು ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: {list}.",
  "s5a":"ಕಪ್ಪೆಗಳು ನೀರಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತವೆ; ಕಿವಿರುಗಳಿಂದ ಉಸಿರಾಡುವ ಗೊದಮೊಟ್ಟೆಗಳು ಹೊರಬರುತ್ತವೆ","s5b":"ಕಾಲುಗಳು ಬೆಳೆಯುತ್ತವೆ, ಬಾಲ ಕುಗ್ಗುತ್ತದೆ (ಮರಿ ಕಪ್ಪೆ), ನಂತರ ಪ್ರೌಢ ಕಪ್ಪೆ ಆಗುತ್ತದೆ"
 }
},
kw:{
  en:{law:["living thing","non-living","nonliving","characteristics of living","signs of life","life cycle","is it living","metamorphosis","habitat"],
    lv:["living or non","non-living","nonliving","characteristics of living","life cycle","signs of life","metamorphosis"],
    ex:{pond:["frog","tadpole"," pond"],garden:["butterfly","caterpillar","pupa"],home:["mosquito","water cooler","larva"],lab:["dormant seed","seed living","bean seed","germination of"],park:["touch-me-not","touch me not","mimosa","responds to touch"],kitchen:["crystal"],street:["moving car","candle"]},
    o:{frog:["frog","tadpole"],bfly:["butterfly","caterpillar"],mosq:["mosquito"],bean:["seed"],mimosa:["touch-me-not","touch me not","mimosa"],crystal:["crystal"],car:[" car"],candle:["candle"]},
    dayw:["day"],param:{day:["day"]}},
  es:{law:["ser vivo","no vivo","seres vivos","señales de vida","ciclo de vida","metamorfosis","hábitat"],
    lv:["ser vivo","no vivo","ciclo de vida","señales de vida","metamorfosis"],
    ex:{pond:["rana","renacuajo","estanque"],garden:["mariposa","oruga"],home:["mosquito","agua estancada"],lab:["semilla"],park:["sensitiva","dormilona"],kitchen:["cristal"],street:["coche","vela"]},
    o:{frog:["rana","renacuajo"],bfly:["mariposa","oruga"],mosq:["mosquito"],bean:["semilla"],mimosa:["sensitiva","dormilona"],crystal:["cristal"],car:["coche"],candle:["vela"]},
    dayw:["día"],param:{day:["día"]}},
  hi:{law:["सजीव","निर्जीव","जीवन के लक्षण","जीवन चक्र","कायांतरण","आवास"],
    lv:["सजीव","निर्जीव","जीवन चक्र","जीवन के लक्षण","कायांतरण"],
    ex:{pond:["मेंढक","टैडपोल","तालाब"],garden:["तितली","इल्ली"],home:["मच्छर","कूलर"],lab:["बीज"],park:["छुईमुई","लाजवंती"],kitchen:["क्रिस्टल"],street:["कार","मोमबत्ती"]},
    o:{frog:["मेंढक","टैडपोल"],bfly:["तितली","इल्ली"],mosq:["मच्छर"],bean:["बीज"],mimosa:["छुईमुई","लाजवंती"],crystal:["क्रिस्टल"],car:["कार"],candle:["मोमबत्ती"]},
    dayw:["दिन"],param:{day:["दिन"]}},
  te:{law:["సజీవ","నిర్జీవ","జీవుల లక్షణాలు","జీవ లక్షణాలు","జీవిత చక్రం","రూపవిక్రియ","ఆవాసం"],
    lv:["సజీవ","నిర్జీవ","జీవిత చక్రం","జీవుల లక్షణాలు","రూపవిక్రియ"],
    ex:{pond:["కప్ప","టాడ్‌పోల్","చెరువు"],garden:["సీతాకోకచిలుక","గొంగళి"],home:["దోమ","కూలర్"],lab:["విత్తనం"],park:["అత్తిపత్తి"],kitchen:["స్ఫటికం"],street:["కారు","కొవ్వొత్తి"]},
    o:{frog:["కప్ప","టాడ్‌పోల్"],bfly:["సీతాకోకచిలుక","గొంగళి"],mosq:["దోమ"],bean:["విత్తనం"],mimosa:["అత్తిపత్తి"],crystal:["స్ఫటికం"],car:["కారు"],candle:["కొవ్వొత్తి"]},
    dayw:["రోజు"],param:{day:["రోజు"]}},
  ta:{law:["உயிருள்ள","உயிரற்ற","உயிரினங்களின் பண்புகள்","வாழ்க்கைச் சுழற்சி","உருமாற்றம்","வாழிடம்"],
    lv:["உயிருள்ள","உயிரற்ற","வாழ்க்கைச் சுழற்சி","உயிரினங்களின் பண்புகள்","உருமாற்றம்"],
    ex:{pond:["தவளை","தலைப்பிரட்டை","குளம்"],garden:["வண்ணத்துப்பூச்சி","கம்பளிப்புழு"],home:["கொசு","குளிர்விப்பான்"],lab:["விதை"],park:["தொட்டாற்சிணுங்கி"],kitchen:["படிகம்"],street:["கார்","மெழுகுவர்த்தி"]},
    o:{frog:["தவளை","தலைப்பிரட்டை"],bfly:["வண்ணத்துப்பூச்சி","கம்பளிப்புழு"],mosq:["கொசு"],bean:["விதை"],mimosa:["தொட்டாற்சிணுங்கி"],crystal:["படிகம்"],car:["கார்"],candle:["மெழுகுவர்த்தி"]},
    dayw:["நாள்","நாட்கள்"],param:{day:["நாள்"]}},
  kn:{law:["ಸಜೀವ","ನಿರ್ಜೀವ","ಜೀವದ ಲಕ್ಷಣ","ಜೀವನ ಚಕ್ರ","ರೂಪಾಂತರ","ಆವಾಸ"],
    lv:["ಸಜೀವ","ನಿರ್ಜೀವ","ಜೀವನ ಚಕ್ರ","ಜೀವದ ಲಕ್ಷಣ","ರೂಪಾಂತರ"],
    ex:{pond:["ಕಪ್ಪೆ","ಗೊದಮೊಟ್ಟೆ","ಕೊಳ"],garden:["ಚಿಟ್ಟೆ","ಕಂಬಳಿಹುಳು"],home:["ಸೊಳ್ಳೆ","ಕೂಲರ್"],lab:["ಬೀಜ"],park:["ಮುಟ್ಟಿದರೆ ಮುನಿ"],kitchen:["ಹರಳು"],street:["ಕಾರು","ಮೇಣದಬತ್ತಿ"]},
    o:{frog:["ಕಪ್ಪೆ","ಗೊದಮೊಟ್ಟೆ"],bfly:["ಚಿಟ್ಟೆ","ಕಂಬಳಿಹುಳು"],mosq:["ಸೊಳ್ಳೆ"],bean:["ಬೀಜ"],mimosa:["ಮುಟ್ಟಿದರೆ ಮುನಿ"],crystal:["ಹರಳು"],car:["ಕಾರು"],candle:["ಮೇಣದಬತ್ತಿ"]},
    dayw:["ದಿನ"],param:{day:["ದಿನ"]}}
}
});
})(window.TB);
