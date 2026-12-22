// Pollination & Plant Reproduction — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,exT}=TB;
const ID='pollination', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const PC=/(\d+(?:\.\d+)?)\s*(%|per ?cent|por ciento|प्रतिशत|శాతం|சதவீத|விழுக்காடு)|(?:ಶೇಕಡಾ|ಶೇ\.?)\s*(\d+(?:\.\d+)?)/i;
TB.topic({
id:ID, subj:'bio', ord:28,
hint:[],
route:[{re:'pollinat|polinizaci|poliniza|pollen tube|tubo polínico', kw:'pb', s:8},{re:'seed dispersal|dispersal of seeds|dispersi[oó]n de semillas|बीज प्रकीर्णन|बीजों का प्रकीर्णन|విత్తన(ాల)? వ్యాప్తి|விதைப்? பரவல்|ಬೀಜ(ಗಳ)? ಪ್ರಸರಣ', s:12}],   // pollination words beat Microscope's pollen grain and Plant Responses' sunflower
formula:'🌱 = 🌸 × % ÷ 100',
params:{ n:{l:'p.n',min:1,max:2000,step:1}, pc:{l:'p.pc',u:'%',min:0,max:100,step:1} },
examples:[
  {id:'sunflower',set:{n:1000,pc:80},pet:'#fbc02d',fr:'#4e342e'},
  {id:'maize',set:{n:600,pc:90},fr:'#fdd835'},
  {id:'mango',set:{n:400,pc:25},pet:'#fff3e0',fr:'#ffa000'},
  {id:'vanilla',set:{n:40,pc:95},pet:'#e6ee9c',fr:'#6d4c41'},
  {id:'disperse',set:{n:200,pc:15},fr:'#66bb6a'}
],
calc(p){ const k=Math.round(p.n*p.pc/100); return {k,u:p.n-k}; },
vals(p,r,ex){ return [[tx('p.n'),fmt(p.n,0)],[tx('p.pc'),fmt(p.pc,0)+' %'],[exT(this,ex,'unit'),fmt(r.k,0)],[tx('v.u'),fmt(r.u,0)],[tx('v.ag'),exT(this,ex,'agent')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const n=fmt(p.n,0), pc=fmt(p.pc,0), unit=exT(this,ex,'unit'), out=[], dis=ex.id==='disperse', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the board's words are filled in with {placeholders}.
  const v={n,pc,unit,k:fmt(r.k,0),u:fmt(r.u,0)}, D=dis?'D':'';
  out.push(S('i.'+(['sunflower','maize','mango','vanilla','disperse'].includes(ex.id)?ex.id:'any'),v));
  out.push(S('idea'+D));
  out.push(S('pct'+D,v));
  out.push(S((r.u>0?'rest':'all')+D,v));
  out.push(S('try'+D,v));
  return out; },
talk(p,r,ex){ return [tx('t1',{agent:exT(this,ex,'agent')}),tx('t2',{pc:fmt(p.pc,0),n:fmt(p.n,0),flw:exT(this,ex,'flw'),k:fmt(r.k,0),unit:exT(this,ex,'unit'),u:fmt(r.u,0)}),tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, done=t>=999, T=done?6:t%6, carry=clamp(T/2,0,1), grow=clamp((T-2)/2,0,1), fert=T>=4;
  c.fillStyle=THEME.panel; rr(c,20,30,550,490,18); c.fill();
  const tag=(k,x,y,lx,ly,col)=>{ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.lineTo(lx,ly); c.stroke(); label(c,tx(k),lx,ly,col||THEME.ink,14); };
  const grain=(x,y)=>{ c.fillStyle='#ffca28'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); c.strokeStyle='#e65100'; c.lineWidth=1.5; c.stroke(); };
  let S, O; // stigma point, ovule point
  if(id==='maize'){ // tassel on top sheds pollen; the wind carries it to the silks of the cob; one silk → one kernel
    c.strokeStyle='#558b2f'; c.lineWidth=9; c.beginPath(); c.moveTo(160,510); c.lineTo(160,110); c.stroke();
    c.strokeStyle='#c0a060'; c.lineWidth=4; for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(160,110); c.quadraticCurveTo(160+i*14,70,160+i*26,90+Math.abs(i)*8); c.stroke(); }
    c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(205,400,34,80,0.35,0,7); c.fill(); c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(212,395,20,62,0.35,0,7); c.fill();
    c.strokeStyle='#d7a86e'; c.lineWidth=2.5; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(232,335); c.quadraticCurveTo(270+i*12,300-i*6,330+i*22,260+i*14); c.stroke(); }
    S=[330,260]; O=[214,370];
    for(let i=0;i<5;i++){ const w=((done?2:t)*80+i*90)%420; c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let x=0;x<70;x+=5){ const y=60+i*28+Math.sin((x+w)*0.08)*6; x?c.lineTo(250+w*0.5+x,y):c.moveTo(250+w*0.5,y); } c.stroke(); }
    for(let i=0;i<6;i++){ const f=((done?0:t)*0.35+i/6)%1; grain(175+f*230,110+f*150+Math.sin(f*9+i)*12); }
    tag('c.tassel',200,80,400,50,'#c0a060'); tag('c.silk',300,290,430,330,'#d7a86e'); tag('c.kernel',214,370,330,440,'#fdd835');
  } else if(id==='disperse'){ // four ways seeds travel away from the parent plant
    const sp=done?0:t; S=[0,0]; O=[0,0];
    c.strokeStyle='#558b2f'; c.lineWidth=5; c.beginPath(); c.moveTo(110,300); c.lineTo(110,170); c.stroke(); c.fillStyle='rgba(236,239,241,0.9)'; c.beginPath(); c.arc(110,160,26,0,7); c.fill();
    for(let i=0;i<6;i++){ const f=done?0.5+i*0.08:((sp*0.25+i/6)%1), x=130+f*200, y=150-f*90+Math.sin(f*10+i)*14; c.strokeStyle='#90a4ae'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y+12); c.lineTo(x,y); c.stroke(); for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+k*5,y-8); c.stroke(); } c.fillStyle='#6d4c41'; c.fillRect(x-1.5,y+10,3,6); }
    tag('c.wind',110,190,110,330,THEME.vel);
    c.save(); c.translate(430,140+(done?40:(sp*30)%90)); c.rotate(done?0.6:sp*6); c.fillStyle='#a1887f'; c.beginPath(); c.ellipse(16,0,22,7,0,0,7); c.fill(); c.fillStyle='#5d4037'; c.beginPath(); c.arc(0,0,6,0,7); c.fill(); c.restore();
    label(c,tx('c.wing'),470,280,THEME.ink,14);
    c.fillStyle='#4fc3f7'; c.fillRect(30,430,250,80); c.fillStyle='rgba(255,255,255,0.5)'; for(let i=0;i<4;i++) c.fillRect(40+((i*60+sp*20)%220),450+i*12,30,3);
    const cxw=80+((sp*15)%160); c.fillStyle='#795548'; c.beginPath(); c.ellipse(cxw,432+3*Math.sin(sp*2),26,20,0,0,7); c.fill(); label(c,tx('c.water'),155,400,THEME.vel,14);
    c.fillStyle='#e53935'; c.beginPath(); c.arc(420,410,22,0,7); c.fill(); c.fillStyle='#424242'; c.beginPath(); c.arc(414,404,3,0,7); c.arc(428,414,3,0,7); c.fill();
    const by=done?360:360-20*Math.abs(Math.sin(sp*2)); c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🐦',480,by); label(c,tx('c.animal'),440,470,THEME.ink,14);
  } else { // one flower cut open: petals, stamens, carpel with ovules
    const cx=320;
    c.strokeStyle='#558b2f'; c.lineWidth=8; c.beginPath(); c.moveTo(cx,520); c.lineTo(cx,420); c.stroke();
    c.fillStyle=ex.pet; [[-1],[1]].forEach(([s])=>{ c.save(); c.translate(cx+s*70,330); c.rotate(s*0.55); c.beginPath(); c.ellipse(0,0,id==='vanilla'?46:38,id==='vanilla'?120:105,0,0,7); c.fill(); c.restore(); });
    c.fillStyle='#689f38'; c.beginPath(); c.ellipse(cx-40,418,30,10,0.4,0,7); c.ellipse(cx+40,418,30,10,-0.4,0,7); c.fill();
    c.fillStyle='#aed581'; c.beginPath(); c.ellipse(cx,378,42,36,0,0,7); c.fill(); c.strokeStyle='#33691e'; c.lineWidth=2.5; c.stroke();
    c.strokeStyle='#7cb342'; c.lineWidth=7; c.beginPath(); c.moveTo(cx,344); c.lineTo(cx,215); c.stroke();
    c.fillStyle='#8bc34a'; c.beginPath(); c.ellipse(cx,208,22,12,0,0,7); c.fill();
    [[-1,250],[1,250]].forEach(([s,y])=>{ c.strokeStyle='#ffe082'; c.lineWidth=3; c.beginPath(); c.moveTo(cx+s*30,400); c.quadraticCurveTo(cx+s*62,330,cx+s*58,y); c.stroke(); c.fillStyle='#ff8f00'; c.beginPath(); c.ellipse(cx+s*58,y-10,9,16,0,0,7); c.fill(); });
    for(let i=0;i<3;i++){ const ox=cx-18+i*18; c.fillStyle=(i===1&&fert)?THEME.gold:'#f1f8e9'; c.beginPath(); c.ellipse(ox,382,7,10,0,0,7); c.fill(); c.strokeStyle='#33691e'; c.lineWidth=1.5; c.stroke(); }
    S=[cx,204]; O=[cx,382];
    // the pollen carrier
    const sx=70, sy=90, ax=sx+(S[0]-sx)*carry, ay=sy+(S[1]-20-sy)*carry+(carry<1?Math.sin(carry*12)*18:0);
    if(id==='vanilla'){ c.strokeStyle='#8d6e63'; c.lineWidth=5; c.beginPath(); c.moveTo(ax-90,ay-60); c.lineTo(ax+2,ay+10); c.stroke(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(ax-96,ay-66,18,0,7); c.fill(); }
    else { const big=id==='sunflower'?1:0.7, fl=Math.sin((done?0:t)*40)*0.5; c.save(); c.translate(ax,ay); c.scale(big,big);
      c.fillStyle='rgba(225,245,254,0.8)'; c.beginPath(); c.ellipse(-6,-14,12,7,-0.6+fl,0,7); c.ellipse(8,-14,12,7,0.6-fl,0,7); c.fill();
      c.fillStyle=id==='sunflower'?'#fdd835':'#455a64'; c.beginPath(); c.ellipse(0,0,20,12,0,0,7); c.fill(); if(id==='sunflower'){ c.fillStyle='#212121'; c.fillRect(-6,-11,5,22); c.fillRect(5,-11,5,22); } c.restore(); }
    if(carry<1) grain(ax+4,ay+14);
    tag('c.anther',cx-58,240,110,250,'#ff8f00'); tag('c.stigma',cx+16,206,470,150,'#8bc34a'); tag('c.style',cx+3,280,470,250); tag('c.ovary',cx+40,378,470,330); tag('c.ovule',cx+18,384,450,460,THEME.gold);
  }
  // pollen grain on the stigma, then the tube grows down to the ovule
  if(carry>=1&&id!=='disperse'){ grain(S[0],S[1]); c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,4]); c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(S[0]+(O[0]-S[0])*grow,S[1]+(O[1]-S[1])*grow); c.stroke(); c.setLineDash([]);
    if(grow>0&&id!=='maize') tag('c.tube',S[0]-3,S[1]+60,130,330,THEME.gold); if(id==='maize'&&grow>0) tag('c.tube',S[0]+(O[0]-S[0])*0.5,S[1]+(O[1]-S[1])*0.5,110,250,THEME.gold); }
  if(fert&&id!=='disperse'){ c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.arc(O[0],O[1],16+(done?0:Math.sin(t*5)*3),0,7); c.stroke(); label(c,'✓ '+tx('c.fert'),O[0],O[1]+48,THEME.good,14); }
  // ---- right: every flower becomes a seed or fruit — or not
  const gx=610, gy=110, cs=32, per=p.n>=100?p.n/100:1, tot=Math.min(100,p.n), ok=Math.round(r.k/per), show=done?ok:Math.floor(ok*clamp(T/5,0,1));
  label(c,tx('c.grid',{n:fmt(p.n,0),flw:exT(this,ex,'flw')}),gx+160,70,THEME.ink,15);
  for(let i=0;i<tot;i++){ const x=gx+(i%10)*cs+cs/2, y=gy+Math.floor(i/10)*cs+cs/2;
    if(i<show){ c.fillStyle=ex.fr; c.beginPath(); if(id==='vanilla') c.rect(x-3,y-12,6,24); else if(id==='maize') c.rect(x-9,y-9,18,18); else c.ellipse(x,y,id==='mango'?12:7,id==='mango'?9:11,0,0,7); c.fill(); }
    else { c.fillStyle=i<ok?THEME.muted:THEME.grid; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } }
  if(per>1) label(c,tx('c.per',{v:fmt(per,per<10?1:0)}),gx+160,gy+10*cs+16,THEME.muted,13);
  readout(c,[tx('r.k',{k:fmt(r.k,0),unit:exT(this,ex,'unit')}),tx('r.u',{u:fmt(r.u,0)})],gx-6,gy+10*cs+36);
},
problems(p,r,ex){
  const unit=exT(this,ex,'unit'), f=p.pc/100;
  const cur={from:true,q:tx('q1',{n:fmt(p.n,0),flw:exT(this,ex,'flw'),pc:fmt(p.pc,0),unit}),steps:[`${fmt(p.pc,0)} % = ${fmt(f,2)}`,`${fmt(p.n,0)} × ${fmt(f,2)} ≈ ${fmt(r.k,0)}`],ans:tx('a1',{k:fmt(r.k,0),unit})};
  const n2=pick([400,500,600,800]), c2=pick([75,80,90,95]), k2=n2*c2/100;
  const q2={q:tx('q2',{n:n2,k:k2}),steps:[`${k2} ÷ ${n2} = ${fmt(c2/100,2)}`,`${fmt(c2/100,2)} × 100 = ${c2} %`],ans:`${c2} %`};
  const f3=pick([20,30,40,50]), d3=pick([5,10,12]), c3=pick([80,90,100]), k3=f3*d3*c3/100;
  const q3={q:tx('q3',{f:f3,d:d3,pc:c3}),steps:[`${f3} × ${d3} = ${f3*d3}`,`${f3*d3} × ${fmt(c3/100,2)} = ${k3}`],ans:tx('a3',{k:k3})};
  const n4=pick([500,800,1000,1200]), u4=pick([50,100,200,250]), k4=n4-u4;
  const q4={q:tx('q4',{n:n4,u:u4}),steps:[`${n4} − ${u4} = ${k4}`,`${k4} ÷ ${n4} × 100 = ${fmt(k4/n4*100,1)} %`],ans:tx('a4',{k:k4,p:fmt(k4/n4*100,1)})};
  const n5=pick([40,60,80,100,120]), f5=pick([80,85,90,95]), k5=n5*f5/100;
  const q5={q:tx('q5',{n:n5,f:f5}),steps:[tx('s5a'),`${n5} × ${fmt(f5/100,2)} = ${fmt(k5)}`,tx('s5b')],ans:tx('a5',{k:fmt(k5)})};
  const f6=pick([200,400,500,800]), g6=f6*pick([10,20,25,40])/100, x6=f6-g6;
  const q6={q:tx('q6',{f:f6,g:g6}),steps:[`${f6} − ${g6} = ${x6}`,`${x6} ÷ ${f6} × 100 = ${fmt(x6/f6*100,1)} %`],ans:tx('a6',{x:x6,p:fmt(x6/f6*100,1)})};
  const n7=pick([100,150,200,300]), a7=pick([10,20,25,40]), b7=pick([2,5,10]), s7=n7*a7/100, k7=s7*b7/100;
  const q7={q:tx('q7',{n:n7,a:a7,b:b7}),steps:[`${n7} × ${fmt(a7/100,2)} = ${fmt(s7)}`,`${fmt(s7)} × ${fmt(b7/100,2)} = ${fmt(k7)}`],ans:tx('a7',{k:fmt(k7)})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const m=PC.exec(x.raw); let pv=null;
  if(m){ pv=+(m[1]||m[3]); setP('pc',pv); const n=nums.find(n=>n.v===pv&&!n.kind); if(n) n.kind='used'; }
  const n=nums.filter(n=>!n.kind&&n.v>=1&&Number.isInteger(n.v)&&n.v!==pv).sort((a,b)=>b.v-a.v)[0]; if(n){ setP('n',n.v); n.kind='used'; } },
tests:[
  ["en","bees on sunflowers: 1000 florets, 80 % pollinated","sunflower",{"n":1000,"pc":80}],
  ["en","wind-pollinated maize: a cob with 600 silks, 90 % get pollen","maize",{"n":600,"pc":90}],
  ["en","mango orchard pollination: 400 flowers on a panicle, 25 % pollinated","mango",{"n":400,"pc":25}],
  ["en","hand-pollinating vanilla: 40 flowers, 95 % pollinated by hand","vanilla",{"n":40,"pc":95}],
  ["es","polinización del maíz por el viento: mazorca con 600 sedas, 90 %","maize",{"n":600,"pc":90}],
  ["hi","सूरजमुखी पर मधुमक्खियाँ: परागण, 1000 पुष्पक, 80 %","sunflower",{"n":1000,"pc":80}],
  ["te","మామిడి తోటలో పరాగసంపర్కం: 400 పువ్వులు, 25 %","mango",{"n":400,"pc":25}],
  ["ta","வெனிலா கையால் மகரந்தச் சேர்க்கை: 40 மலர்கள், 95 %","vanilla",{"n":40,"pc":95}],
  ["kn","ಗಾಳಿಯಿಂದ ಮೆಕ್ಕೆಜೋಳದ ಪರಾಗಸ್ಪರ್ಶ: 600 ರೇಷ್ಮೆ ಎಳೆಗಳು, 90 %","maize",{"n":600,"pc":90}],
  ["en","seed dispersal by wind, water and animals: 200 seeds, 15 % sprout","disperse",{"n":200,"pc":15}],
  ["es","dispersión de semillas por agua y animales: 200 semillas, 15 % germinan","disperse",{"n":200,"pc":15}],
  ["hi","बीज प्रकीर्णन: 200 बीज, 15 प्रतिशत अंकुरित","disperse",{"n":200,"pc":15}],
  ["te","విత్తనాల వ్యాప్తి: 200 విత్తనాలు, 15 శాతం మొలకెత్తుతాయి","disperse",{"n":200,"pc":15}],
  ["ta","விதை பரவல்: 200 விதைகள், 15 சதவீதம் முளைக்கின்றன","disperse",{"n":200,"pc":15}],
  ["kn","ಬೀಜ ಪ್ರಸರಣ: 200 ಬೀಜಗಳು, ಶೇಕಡಾ 15 ಮೊಳಕೆ","disperse",{"n":200,"pc":15}]
],
i18n:{
 en:{
  "sw.i.sunflower":"A sunflower head has {n} tiny florets (mini-flowers), and bees visit them.","sw.i.maize":"A maize cob has {n} silks (each silk leads to one future kernel), and the wind blows pollen onto them.","sw.i.mango":"A mango tree has {n} flowers, and insects such as flies and bees visit them.","sw.i.vanilla":"A farmer has {n} vanilla flowers and pollinates each one by hand with a small stick.","sw.i.disperse":"A plant lets go of {n} seeds, and wind, water and animals carry them away.","sw.i.any":"A plant has {n} flowers.","sw.idea":"<b>Pollination</b> means moving pollen (yellow dust from the male part, the anther) onto the sticky top of the female part (the stigma). Then a tiny <b>ovule</b> inside becomes a seed, and the flower base grows into the fruit.","sw.ideaD":"<b>Seed dispersal</b> means seeds are carried away from the parent plant, so the young plants do not fight it for light, water and space.","sw.pct":"{pc} % get pollinated: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> can form.","sw.pctD":"{pc} % land in a good spot: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> grow.","sw.rest":"The other {n} − {k} = {u} get no pollen, so they make no seed.","sw.restD":"The other {n} − {k} = {u} never grow.","sw.all":"Every one is pollinated, so nothing is wasted.","sw.allD":"Every one grows, so nothing is wasted.","sw.try":"Try it: lower the \"pollinated\" % slider and watch the \"{unit} can form\" number drop.","sw.tryD":"Try it: lower the % slider and watch the \"{unit} can form\" number drop.",
  "t5":"Three types: autogamy (pollen to the stigma of the same flower; closed cleistogamous flowers of Viola and Commelina always self-pollinate), geitonogamy (another flower of the same plant, genetically still selfing) and xenogamy (a different plant: new gene mixes).",
  "t6":"Outbreeding devices stop self-pollination: pollen is shed before or after the stigma is ready, anther and stigma sit at different places, self-incompatibility blocks the plant's own pollen tube, and unisexual flowers — castor and maize (monoecious) stop autogamy; papaya (dioecious) stops both autogamy and geitonogamy.",
  "t7":"Adaptations: wind flowers have light, dry pollen, exposed stamens and big feathery stigmas (maize silk); water pollination (Vallisneria, Zostera) uses floating pollen with a mucilage coat; insect flowers are large, colourful, scented and give nectar or pollen as a reward.",
  "q5":"A papaya orchard has {n} plants and {f} % of them are female. Papaya is dioecious. How many plants can bear fruit, and why are some male plants still planted?",
  "s5a":"Dioecious: male and female flowers grow on different plants, so only female plants form fruit.",
  "s5b":"Male plants are the pollen source: no male plants, no pollination.",
  "a5":"{k} plants bear fruit; male plants supply the pollen",
  "q6":"A mango tree has {f} flowers that were pollinated. {g} got pollen from the same tree (geitonogamy) and the rest from other trees (xenogamy). What percentage was xenogamy?",
  "a6":"{x} flowers = {p} % xenogamy",
  "short":"pollen → stigma → ovule","name":"Pollination & Plant Reproduction",
  "fsub":"pollen must reach the stigma; a pollen tube then carries the male cell to the ovule, which becomes a seed inside the fruit",
  "idea":"Flowers are a plant's reproductive organs. Anthers make pollen; the stigma on top of the carpel receives it. Insects, birds, wind or people carry the pollen. After pollination a pollen tube grows down to an ovule and fertilises the egg: the ovule becomes a seed and the ovary becomes the fruit. No pollination, no seed.",
  "p.n":"flowers","p.pc":"pollinated",
  "ex.sunflower":"🌻 Bees on sunflowers","ex.maize":"🌽 Wind-pollinated maize","ex.mango":"🥭 Mango orchard","ex.vanilla":"🌼 Hand-pollinating vanilla",
  "sunflower.flw":"florets","sunflower.unit":"seeds","sunflower.agent":"bees",
  "maize.flw":"silks (one per ovule)","maize.unit":"kernels","maize.agent":"the wind",
  "mango.flw":"flowers","mango.unit":"young mangoes","mango.agent":"insects such as flies and bees",
  "vanilla.flw":"flowers","vanilla.unit":"vanilla pods","vanilla.agent":"a farmer's hand",
  "v.u":"not pollinated","v.ag":"pollen carried by",
  "t1":"Pollination moves pollen from an anther to a stigma. Here the pollen is carried by {agent}.",
  "t2":"{pc} % of {n} {flw} are pollinated, so about {k} {unit} can form; the other {u} cannot.",
  "t3.sunflower":"A sunflower head is hundreds of tiny florets, and each pollinated floret gives one seed. Bees moving from head to head carry pollen between plants (cross-pollination).",
  "t3.maize":"Maize is wind-pollinated: the tassel at the top sheds light, dry pollen, and each silk on the cob leads to one kernel. A gap on the cob means that silk got no pollen.",
  "t3.mango":"Ask: a mango panicle has hundreds of flowers, so why do only a few mangoes ripen? (Many flowers are not pollinated, and many young fruits drop.)",
  "t3.vanilla":"A vanilla flower opens for only one day, and its natural bee pollinator lives in Mexico. Farmers elsewhere pollinate each flower by hand with a small stick.",
  "ex.disperse":"🌬️ Seed dispersal: wind, water, animals","disperse.flw":"seeds released","disperse.unit":"new seedlings","disperse.agent":"wind, water and animals","t3.disperse":"Ask: why do plants spend energy on fruits, wings and hairs instead of dropping seeds under the parent? (Seeds far away face less competition for light, water and soil, and can colonise new places.)","t8":"After fertilisation the ovary becomes a fruit and the ovules become seeds, and fruits help seeds travel: wind (dandelion hairs, maple wings), water (light, fibrous coconut), animals (sweet fruits eaten and seeds dropped, hooked burrs on fur) and bursting pods (pea, balsam). Bright petals, scent and nectar attract pollinators; fruits and their seeds are built to spread.","c.wind":"wind: hairy seeds","c.wing":"winged seed spins","c.water":"water: coconut floats","c.animal":"animals eat fruit","q7":"A dandelion releases {n} seeds. Only {a} % land on open soil, and {b} % of those grow into plants. How many new plants grow?","a7":"about {k} new plants",
  "t4":"Next a pollen tube grows down the style and a male cell joins the egg in the ovule: fertilisation. The ovule becomes a seed and the ovary becomes the fruit.",
  "c.anther":"anther","c.stigma":"stigma","c.style":"style","c.ovary":"ovary","c.ovule":"ovule","c.tube":"pollen tube","c.tassel":"tassel (male)","c.silk":"silk (stigma)","c.kernel":"kernel (ovule)","c.fert":"fertilised",
  "c.grid":"{n} {flw}","c.per":"one mark = {v} flowers",
  "r.k":"{k} {unit} can form","r.u":"{u} not pollinated",
  "q1":"On the board: {n} {flw}, and {pc} % of them are pollinated. About how many {unit} can form?","a1":"about {k} {unit}",
  "q2":"A maize cob has {n} silks and {k} kernels form. What percentage of the silks were pollinated?",
  "q3":"A farmer hand-pollinates {f} vanilla flowers a day for {d} days, and {pc} % of them set pods. How many pods form?","a3":"{k} pods",
  "q4":"A sunflower head has {n} florets and {u} of them are not pollinated. How many seeds form, and what percentage is that?","a4":"{k} seeds ({p} %)"
 },
 es:{
  "sw.i.sunflower":"Una cabeza de girasol tiene {n} flósculos (florecillas), y las abejas los visitan.","sw.i.maize":"Una mazorca de maíz tiene {n} sedas (cada seda lleva a un futuro grano), y el viento sopla polen sobre ellas.","sw.i.mango":"Un mango (el árbol) tiene {n} flores, y las visitan insectos como moscas y abejas.","sw.i.vanilla":"Un agricultor tiene {n} flores de vainilla y poliniza cada una a mano con un palito.","sw.i.disperse":"Una planta suelta {n} semillas, y el viento, el agua y los animales se las llevan.","sw.i.any":"Una planta tiene {n} flores.","sw.idea":"<b>Polinización</b> es llevar el polen (el polvo amarillo de la parte masculina, la antera) a la punta pegajosa de la parte femenina (el estigma). Después, un diminuto <b>óvulo</b> de dentro se convierte en semilla, y la base de la flor crece hasta ser el fruto.","sw.ideaD":"La <b>dispersión de semillas</b> es que las semillas se alejan de la planta madre, para que las plantas jóvenes no compitan con ella por la luz, el agua y el espacio.","sw.pct":"El {pc} % se poliniza: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> pueden formarse.","sw.pctD":"El {pc} % cae en un buen sitio: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> crecen.","sw.rest":"El resto, {n} − {k} = {u}, no recibe polen, así que no forma semilla.","sw.restD":"El resto, {n} − {k} = {u}, nunca crece.","sw.all":"Todo se poliniza, así que no se desperdicia nada.","sw.allD":"Todo crece, así que no se desperdicia nada.","sw.try":"Pruébalo: baja el control de % \"polinizadas\" y mira cómo baja el número de \"{unit}\" que pueden formarse.","sw.tryD":"Pruébalo: baja el control de % y mira cómo baja el número de \"{unit}\".",
  "t5":"Tres tipos: autogamia (polen al estigma de la misma flor; las flores cerradas cleistógamas de Viola y Commelina siempre se autopolinizan), geitonogamia (otra flor de la misma planta, genéticamente sigue siendo autofecundación) y xenogamia (otra planta: nuevas mezclas de genes).",
  "t6":"Los mecanismos que favorecen la polinización cruzada evitan la autopolinización: el polen se libera antes o después de que el estigma esté listo, antera y estigma están en lugares distintos, la autoincompatibilidad bloquea el tubo polínico de la propia planta, y las flores unisexuales: el ricino y el maíz (monoicos) evitan la autogamia; la papaya (dioica) evita autogamia y geitonogamia.",
  "t7":"Adaptaciones: las flores polinizadas por el viento tienen polen ligero y seco, estambres expuestos y estigmas grandes y plumosos (los pelos del maíz); en la polinización por agua (Vallisneria, Zostera) el polen flota cubierto de mucílago; las flores polinizadas por insectos son grandes, coloridas, perfumadas y dan néctar o polen como recompensa.",
  "q5":"Una huerta de papayas tiene {n} plantas y el {f} % son femeninas. La papaya es dioica. ¿Cuántas plantas pueden dar fruto y por qué se siguen plantando algunas masculinas?",
  "s5a":"Dioica: las flores masculinas y femeninas están en plantas distintas, así que solo las plantas femeninas dan fruto.",
  "s5b":"Las plantas masculinas aportan el polen: sin ellas no hay polinización.",
  "a5":"{k} plantas dan fruto; las masculinas aportan el polen",
  "q6":"Un mango tiene {f} flores polinizadas. {g} recibieron polen del mismo árbol (geitonogamia) y el resto de otros árboles (xenogamia). ¿Qué porcentaje fue xenogamia?",
  "a6":"{x} flores = {p} % xenogamia",
  "short":"polen → estigma → óvulo","name":"Polinización y reproducción de las plantas",
  "fsub":"el polen debe llegar al estigma; luego un tubo polínico lleva la célula masculina al óvulo, que se convierte en semilla dentro del fruto",
  "idea":"Las flores son los órganos reproductores de la planta. Las anteras producen polen; el estigma, en lo alto del carpelo, lo recibe. Insectos, aves, el viento o las personas transportan el polen. Tras la polinización, un tubo polínico crece hasta un óvulo y fecunda la célula huevo: el óvulo se convierte en semilla y el ovario en fruto. Sin polinización no hay semilla.",
  "p.n":"flores","p.pc":"polinizadas",
  "ex.sunflower":"🌻 Abejas en girasoles","ex.maize":"🌽 Maíz polinizado por el viento","ex.mango":"🥭 Huerto de mangos","ex.vanilla":"🌼 Polinización manual de la vainilla",
  "sunflower.flw":"flósculos","sunflower.unit":"pipas (semillas)","sunflower.agent":"las abejas",
  "maize.flw":"sedas (una por óvulo)","maize.unit":"granos","maize.agent":"el viento",
  "mango.flw":"flores","mango.unit":"mangos jóvenes","mango.agent":"insectos como moscas y abejas",
  "vanilla.flw":"flores","vanilla.unit":"vainas de vainilla","vanilla.agent":"la mano de un agricultor",
  "v.u":"sin polinizar","v.ag":"el polen lo lleva",
  "t1":"La polinización lleva el polen de una antera a un estigma. Aquí el polen lo transportan {agent}.",
  "t2":"El {pc} % de {n} {flw} se polinizan, así que pueden formarse unos {k} {unit}; los otros {u} no.",
  "t3.sunflower":"Una cabeza de girasol son cientos de flósculos diminutos, y cada flósculo polinizado da una semilla. Las abejas van de cabeza en cabeza y llevan polen entre plantas (polinización cruzada).",
  "t3.maize":"El maíz se poliniza por el viento: la espiga de arriba suelta un polen ligero y seco, y cada seda de la mazorca lleva a un grano. Un hueco en la mazorca indica que esa seda no recibió polen.",
  "t3.mango":"Pregunta: una panícula de mango tiene cientos de flores, ¿por qué maduran solo unos pocos mangos? (Muchas flores no se polinizan y muchos frutos jóvenes se caen.)",
  "t3.vanilla":"La flor de vainilla se abre un solo día y su abeja polinizadora natural vive en México. En otros lugares los agricultores polinizan cada flor a mano con un palito.",
  "ex.disperse":"🌬️ Dispersión de semillas: viento, agua, animales","disperse.flw":"semillas liberadas","disperse.unit":"plántulas nuevas","disperse.agent":"el viento, el agua y los animales","t3.disperse":"Pregunta: ¿por qué las plantas gastan energía en frutos, alas y pelos en vez de dejar caer las semillas bajo la planta madre? (Lejos compiten menos por luz, agua y suelo, y pueden colonizar lugares nuevos.)","t8":"Tras la fecundación el ovario se convierte en fruto y los óvulos en semillas, y los frutos ayudan a las semillas a viajar: viento (pelos del diente de león, alas del arce), agua (coco ligero y fibroso), animales (frutos dulces comidos y semillas dejadas lejos, cadillos que se pegan al pelo) y vainas que estallan (guisante, balsamina). Pétalos vistosos, aroma y néctar atraen a los polinizadores; los frutos y sus semillas están hechos para dispersarse.","c.wind":"viento: semillas con pelos","c.wing":"semilla alada que gira","c.water":"agua: el coco flota","c.animal":"animales comen el fruto","q7":"Un diente de león suelta {n} semillas. Solo el {a} % cae en suelo libre, y el {b} % de esas llega a ser planta. ¿Cuántas plantas nuevas crecen?","a7":"unas {k} plantas nuevas",
  "t4":"Después, un tubo polínico baja por el estilo y una célula masculina se une a la célula huevo del óvulo: la fecundación. El óvulo se convierte en semilla y el ovario en fruto.",
  "c.anther":"antera","c.stigma":"estigma","c.style":"estilo","c.ovary":"ovario","c.ovule":"óvulo","c.tube":"tubo polínico","c.tassel":"espiga (masculina)","c.silk":"seda (estigma)","c.kernel":"grano (óvulo)","c.fert":"fecundado",
  "c.grid":"{n} {flw}","c.per":"una marca = {v} flores",
  "r.k":"pueden formarse {k} {unit}","r.u":"{u} sin polinizar",
  "q1":"En la pizarra: {n} {flw}, y el {pc} % se poliniza. ¿Cuántos {unit} pueden formarse, más o menos?","a1":"unos {k} {unit}",
  "q2":"Una mazorca tiene {n} sedas y se forman {k} granos. ¿Qué porcentaje de las sedas fue polinizado?",
  "q3":"Una agricultora poliniza a mano {f} flores de vainilla al día durante {d} días, y el {pc} % da vainas. ¿Cuántas vainas se forman?","a3":"{k} vainas",
  "q4":"Una cabeza de girasol tiene {n} flósculos y {u} no se polinizan. ¿Cuántas semillas se forman y qué porcentaje es?","a4":"{k} semillas ({p} %)"
 },
 hi:{
  "sw.i.sunflower":"सूरजमुखी के एक मुंडक में {n} नन्हे पुष्पक (छोटे फूल) हैं, और मधुमक्खियाँ उन पर आती हैं।","sw.i.maize":"मक्का के एक भुट्टे में {n} रेशे हैं (हर रेशा एक भावी दाने तक जाता है), और हवा उन पर परागकण उड़ाकर लाती है।","sw.i.mango":"आम के एक पेड़ पर {n} फूल हैं, और मक्खियाँ और मधुमक्खियाँ जैसे कीट उन पर आते हैं।","sw.i.vanilla":"एक किसान के पास वनीला के {n} फूल हैं और वह हर फूल को एक छोटी डंडी से हाथ से परागित करता है।","sw.i.disperse":"एक पौधा {n} बीज छोड़ता है, और हवा, पानी और जंतु उन्हें दूर ले जाते हैं।","sw.i.any":"एक पौधे पर {n} फूल हैं।","sw.idea":"<b>परागण</b> का अर्थ है परागकणों (नर भाग, परागकोश, की पीली धूल) को मादा भाग के चिपचिपे सिरे (वर्तिकाग्र) तक पहुँचाना। फिर अंदर का नन्हा <b>बीजांड</b> बीज बनता है, और फूल का निचला भाग बढ़कर फल बनता है।","sw.ideaD":"<b>बीज प्रकीर्णन</b> का अर्थ है बीजों का जनक पौधे से दूर ले जाया जाना, ताकि नए पौधों को रोशनी, पानी और जगह के लिए उससे होड़ न करनी पड़े।","sw.pct":"{pc} % परागित होते हैं: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> बन सकते हैं।","sw.pctD":"{pc} % अच्छी जगह गिरते हैं: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> उगते हैं।","sw.rest":"बाकी {n} − {k} = {u} को परागकण नहीं मिलते, इसलिए उनसे बीज नहीं बनता।","sw.restD":"बाकी {n} − {k} = {u} कभी नहीं उगते।","sw.all":"हर एक परागित होता है, इसलिए कुछ भी बेकार नहीं जाता।","sw.allD":"हर एक उगता है, इसलिए कुछ भी बेकार नहीं जाता।","sw.try":"करके देखिए: \"परागित\" % स्लाइडर घटाइए और देखिए कि बनने वाले \"{unit}\" की संख्या घटती है।","sw.tryD":"करके देखिए: % स्लाइडर घटाइए और \"{unit}\" की संख्या घटते देखिए।",
  "t5":"तीन प्रकार: स्वयुग्मन (उसी पुष्प के वर्तिकाग्र पर परागकण; वायोला और कोमेलिना के बंद अनुन्मील्य पुष्प सदा स्वपरागित होते हैं), सजातपुष्पी परागण (उसी पौधे का दूसरा पुष्प, आनुवंशिक रूप से फिर भी स्व) और परनिषेचन (दूसरा पौधा: जीनों का नया मेल)।",
  "t6":"बहिःप्रजनन युक्तियाँ स्वपरागण रोकती हैं: परागकण वर्तिकाग्र के तैयार होने से पहले या बाद में झड़ते हैं, परागकोश और वर्तिकाग्र अलग स्थानों पर होते हैं, स्व-असामंजस्य अपने ही पराग की नलिका रोकता है, और एकलिंगी पुष्प — अरंड और मक्का (उभयलिंगाश्रयी) स्वयुग्मन रोकते हैं; पपीता (एकलिंगाश्रयी) स्वयुग्मन और सजातपुष्पी परागण दोनों रोकता है।",
  "t7":"अनुकूलन: वायु-परागित पुष्पों के परागकण हल्के और सूखे, पुंकेसर बाहर निकले और वर्तिकाग्र बड़े पंखदार होते हैं (मक्के के रेशे); जल-परागण (वैलिसनेरिया, ज़ोस्टेरा) में परागकण श्लेष्मा की परत के साथ तैरते हैं; कीट-परागित पुष्प बड़े, रंगीन, सुगंधित होते हैं और पुरस्कार में मकरंद या पराग देते हैं।",
  "q5":"पपीते के बाग में {n} पौधे हैं और उनमें {f} % मादा हैं। पपीता एकलिंगाश्रयी है। कितने पौधों पर फल लग सकते हैं, और कुछ नर पौधे फिर भी क्यों लगाए जाते हैं?",
  "s5a":"एकलिंगाश्रयी: नर और मादा पुष्प अलग-अलग पौधों पर होते हैं, इसलिए केवल मादा पौधों पर फल बनते हैं।",
  "s5b":"नर पौधे पराग का स्रोत हैं: नर पौधे नहीं, तो परागण नहीं।",
  "a5":"{k} पौधों पर फल; नर पौधे पराग देते हैं",
  "q6":"आम के पेड़ के {f} पुष्प परागित हुए। {g} को उसी पेड़ से पराग मिला (सजातपुष्पी परागण) और बाकी को दूसरे पेड़ों से (परनिषेचन)। कितने प्रतिशत परनिषेचन था?",
  "a6":"{x} पुष्प = {p} % परनिषेचन",
  "short":"परागकण → वर्तिकाग्र → बीजांड","name":"परागण और पादप जनन",
  "fsub":"परागकण को वर्तिकाग्र तक पहुँचना होता है; फिर पराग नलिका नर कोशिका को बीजांड तक ले जाती है, जो फल के अंदर बीज बनता है",
  "idea":"फूल पौधे के जनन अंग हैं। परागकोश परागकण बनाते हैं; अंडप के ऊपर स्थित वर्तिकाग्र उन्हें ग्रहण करता है। कीट, पक्षी, हवा या मनुष्य परागकण ले जाते हैं। परागण के बाद पराग नलिका बीजांड तक बढ़ती है और अंड कोशिका का निषेचन करती है: बीजांड बीज बनता है और अंडाशय फल बनता है। परागण नहीं, तो बीज नहीं।",
  "p.n":"फूल","p.pc":"परागित",
  "ex.sunflower":"🌻 सूरजमुखी पर मधुमक्खियाँ","ex.maize":"🌽 हवा से परागित मक्का","ex.mango":"🥭 आम का बाग","ex.vanilla":"🌼 वनीला का हाथ से परागण",
  "sunflower.flw":"पुष्पक","sunflower.unit":"बीज","sunflower.agent":"मधुमक्खियाँ",
  "maize.flw":"रेशे (हर बीजांड का एक)","maize.unit":"दाने","maize.agent":"हवा",
  "mango.flw":"फूल","mango.unit":"छोटे आम","mango.agent":"मक्खियाँ और मधुमक्खियाँ जैसे कीट",
  "vanilla.flw":"फूल","vanilla.unit":"वनीला की फलियाँ","vanilla.agent":"किसान का हाथ",
  "v.u":"परागित नहीं","v.ag":"परागकण ले जाने वाला",
  "t1":"परागण में परागकण परागकोश से वर्तिकाग्र तक पहुँचते हैं। यहाँ परागकण {agent} ले जाते हैं।",
  "t2":"{n} {flw} में से {pc} % परागित होते हैं, इसलिए लगभग {k} {unit} बन सकते हैं; बाकी {u} नहीं।",
  "t3.sunflower":"सूरजमुखी का मुंडक सैकड़ों छोटे पुष्पकों से बना है, और हर परागित पुष्पक एक बीज देता है। एक मुंडक से दूसरे पर जाती मधुमक्खियाँ पौधों के बीच परागकण ले जाती हैं (पर-परागण)।",
  "t3.maize":"मक्का में परागण हवा से होता है: ऊपर का नर पुष्पगुच्छ हल्के, सूखे परागकण छोड़ता है, और भुट्टे का हर रेशा एक दाने तक जाता है। भुट्टे में खाली जगह का अर्थ है कि उस रेशे को परागकण नहीं मिला।",
  "t3.mango":"पूछिए: आम के बौर में सैकड़ों फूल होते हैं, फिर भी कुछ ही आम क्यों पकते हैं? (कई फूल परागित नहीं होते, और कई छोटे फल झड़ जाते हैं।)",
  "t3.vanilla":"वनीला का फूल केवल एक दिन खिलता है, और उसकी प्राकृतिक परागण करने वाली मधुमक्खी मेक्सिको में रहती है। दूसरी जगहों पर किसान हर फूल का परागण एक छोटी तीली से हाथ से करते हैं।",
  "ex.disperse":"🌬️ बीज प्रकीर्णन: हवा, पानी, जंतु","disperse.flw":"बीज बिखरे","disperse.unit":"नए पौधे","disperse.agent":"हवा, पानी और जंतु","t3.disperse":"पूछिए: पौधे बीज अपने नीचे गिराने के बजाय फलों, पंखों और रोमों पर ऊर्जा क्यों लगाते हैं? (दूर गिरे बीजों को प्रकाश, पानी और मिट्टी के लिए कम होड़ करनी पड़ती है, और वे नई जगहों पर उग सकते हैं।)","t8":"निषेचन के बाद अंडाशय फल और बीजांड बीज बन जाते हैं, और फल बीजों को दूर पहुँचाने में मदद करते हैं: हवा (आक के रोम, मेपल के पंख), पानी (हल्का, रेशेदार नारियल), जंतु (मीठे फल खाकर बीज दूर गिराना, जानवरों के बालों में चिपकने वाले काँटेदार फल) और फटने वाली फलियाँ (मटर, गुलमेहंदी)। चमकीली पंखुड़ियाँ, गंध और मकरंद परागणकर्ताओं को खींचते हैं; फल और बीज फैलने के लिए बने हैं।","c.wind":"हवा: रोमिल बीज","c.wing":"पंखदार बीज घूमता","c.water":"पानी: नारियल तैरता","c.animal":"जंतु फल खाते","q7":"एक पौधा {n} बीज बिखेरता है। केवल {a} % खुली मिट्टी पर गिरते हैं, और उनमें से {b} % पौधे बनते हैं। कितने नए पौधे उगते हैं?","a7":"लगभग {k} नए पौधे",
  "t4":"इसके बाद पराग नलिका वर्तिका से नीचे बढ़ती है और एक नर युग्मक बीजांड की अंड कोशिका से मिलता है: निषेचन। बीजांड बीज बनता है और अंडाशय फल।",
  "c.anther":"परागकोश","c.stigma":"वर्तिकाग्र","c.style":"वर्तिका","c.ovary":"अंडाशय","c.ovule":"बीजांड","c.tube":"पराग नलिका","c.tassel":"नर पुष्पगुच्छ","c.silk":"रेशा (वर्तिकाग्र)","c.kernel":"दाना (बीजांड)","c.fert":"निषेचित",
  "c.grid":"{n} {flw}","c.per":"एक निशान = {v} फूल",
  "r.k":"{k} {unit} बन सकते हैं","r.u":"{u} परागित नहीं",
  "q1":"बोर्ड पर: {n} {flw}, और उनमें से {pc} % परागित होते हैं। लगभग कितने {unit} बन सकते हैं?","a1":"लगभग {k} {unit}",
  "q2":"एक भुट्टे में {n} रेशे हैं और {k} दाने बनते हैं। कितने प्रतिशत रेशे परागित हुए?",
  "q3":"एक किसान रोज़ {f} वनीला फूलों का हाथ से परागण करती है, {d} दिन तक, और उनमें से {pc} % पर फलियाँ लगती हैं। कितनी फलियाँ बनती हैं?","a3":"{k} फलियाँ",
  "q4":"सूरजमुखी के मुंडक में {n} पुष्पक हैं और उनमें से {u} परागित नहीं होते। कितने बीज बनते हैं, और यह कितने प्रतिशत है?","a4":"{k} बीज ({p} %)"
 },
 te:{
  "sw.i.sunflower":"ఒక పొద్దుతిరుగుడు పువ్వులో {n} చిరుపుష్పాలు (చిన్న పువ్వులు) ఉన్నాయి, తేనెటీగలు వాటి దగ్గరికి వస్తాయి.","sw.i.maize":"ఒక మొక్కజొన్న కంకికి {n} పీచు దారాలు ఉన్నాయి (ప్రతి దారం ఒక భవిష్యత్ గింజకు దారి తీస్తుంది), గాలి వాటిపైకి పుప్పొడిని ఊదుతుంది.","sw.i.mango":"ఒక మామిడి చెట్టుకు {n} పువ్వులు ఉన్నాయి, ఈగలు, తేనెటీగల వంటి కీటకాలు వాటి దగ్గరికి వస్తాయి.","sw.i.vanilla":"ఒక రైతు దగ్గర {n} వెనీలా పువ్వులు ఉన్నాయి; అతను ప్రతి పువ్వుకు చిన్న పుల్లతో చేతితో పరాగసంపర్కం చేస్తాడు.","sw.i.disperse":"ఒక మొక్క {n} విత్తనాలను వదులుతుంది, గాలి, నీరు, జంతువులు వాటిని దూరంగా తీసుకెళ్తాయి.","sw.i.any":"ఒక మొక్కకు {n} పువ్వులు ఉన్నాయి.","sw.idea":"<b>పరాగసంపర్కం</b> అంటే పుప్పొడిని (పురుష భాగమైన పరాగకోశం నుంచి వచ్చే పసుపు ధూళి) స్త్రీ భాగపు జిగట కొనపైకి (కీలాగ్రం) చేర్చడం. తర్వాత లోపలి చిన్న <b>అండం</b> విత్తనంగా మారుతుంది, పువ్వు అడుగు భాగం పండుగా పెరుగుతుంది.","sw.ideaD":"<b>విత్తనాల వ్యాప్తి</b> అంటే విత్తనాలు తల్లి మొక్క నుంచి దూరంగా తీసుకెళ్లబడటం; అప్పుడు చిన్న మొక్కలు వెలుతురు, నీరు, స్థలం కోసం తల్లి మొక్కతో పోటీ పడవు.","sw.pct":"{pc} % కి పరాగసంపర్కం జరుగుతుంది: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> ఏర్పడగలవు.","sw.pctD":"{pc} % మంచి చోట పడతాయి: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> పెరుగుతాయి.","sw.rest":"మిగతా వాటికి ({n} − {k} = {u}) పుప్పొడి అందదు, కాబట్టి వాటి నుంచి విత్తనం ఏర్పడదు.","sw.restD":"మిగతా {n} − {k} = {u} ఎప్పటికీ పెరగవు.","sw.all":"ప్రతి దానికీ పరాగసంపర్కం జరుగుతుంది, కాబట్టి ఏదీ వృథా కాదు.","sw.allD":"ప్రతిదీ పెరుగుతుంది, కాబట్టి ఏదీ వృథా కాదు.","sw.try":"ప్రయత్నించండి: \"పరాగసంపర్కం జరిగినవి\" % స్లైడర్‌ను తగ్గించి, ఏర్పడగల \"{unit}\" సంఖ్య తగ్గడం చూడండి.","sw.tryD":"ప్రయత్నించండి: % స్లైడర్‌ను తగ్గించి, \"{unit}\" సంఖ్య తగ్గడం చూడండి.",
  "t5":"మూడు రకాలు: స్వపరాగసంపర్కం (అదే పుష్పపు కీలాగ్రంపై పరాగరేణువులు; వయోలా, కొమెలీనా మూసిన అవివృత పుష్పాలు ఎప్పుడూ స్వపరాగసంపర్కం జరుపుతాయి), ఏకవృక్ష పరపరాగసంపర్కం (అదే మొక్కలో మరో పుష్పం, జన్యుపరంగా ఇదీ స్వపరాగమే) మరియు పరపరాగసంపర్కం (వేరే మొక్క: కొత్త జన్యు కలయికలు).",
  "t6":"బహిఃప్రజనన సాధనాలు స్వపరాగసంపర్కాన్ని ఆపుతాయి: కీలాగ్రం సిద్ధమయ్యే ముందు లేదా తర్వాత పరాగం విడుదల, పరాగకోశం, కీలాగ్రం వేర్వేరు స్థానాల్లో ఉండటం, ఆత్మ-అననుకూలత సొంత పరాగనాళాన్ని ఆపడం, ఏకలింగ పుష్పాలు — ఆముదం, మొక్కజొన్న (ఏకస్థానిక) స్వపరాగసంపర్కాన్ని ఆపుతాయి; బొప్పాయి (ద్విస్థానిక) రెండింటినీ ఆపుతుంది.",
  "t7":"అనుకూలనాలు: గాలి ద్వారా పరాగసంపర్కం జరిగే పుష్పాల్లో తేలికైన పొడి పరాగం, బయటకు ఉన్న కేసరాలు, ఈకల్లాంటి పెద్ద కీలాగ్రాలు (మొక్కజొన్న పీచు); నీటి ద్వారా (వాలిస్నేరియా, జోస్టెరా) పరాగం శ్లేష్మ పొరతో తేలుతుంది; కీటకాల పుష్పాలు పెద్దవి, రంగురంగులవి, సువాసనగలవి, మకరందం లేదా పరాగం బహుమతిగా ఇస్తాయి.",
  "q5":"బొప్పాయి తోటలో {n} మొక్కలు ఉన్నాయి, వాటిలో {f} % స్త్రీ మొక్కలు. బొప్పాయి ద్విస్థానిక మొక్క. ఎన్ని మొక్కలు పండ్లు ఇవ్వగలవు, కొన్ని పురుష మొక్కలను ఎందుకు నాటుతారు?",
  "s5a":"ద్విస్థానిక: పురుష, స్త్రీ పుష్పాలు వేర్వేరు మొక్కలపై ఉంటాయి, కాబట్టి స్త్రీ మొక్కలు మాత్రమే పండ్లు ఇస్తాయి.",
  "s5b":"పురుష మొక్కలే పరాగానికి మూలం: అవి లేకపోతే పరాగసంపర్కం లేదు.",
  "a5":"{k} మొక్కలు పండ్లు ఇస్తాయి; పురుష మొక్కలు పరాగం అందిస్తాయి",
  "q6":"ఒక మామిడి చెట్టుపై {f} పుష్పాలకు పరాగసంపర్కం జరిగింది. {g} పుష్పాలకు అదే చెట్టు పరాగం (ఏకవృక్ష పరపరాగసంపర్కం), మిగిలిన వాటికి వేరే చెట్ల పరాగం (పరపరాగసంపర్కం) అందింది. పరపరాగసంపర్కం ఎంత శాతం?",
  "a6":"{x} పుష్పాలు = {p} % పరపరాగసంపర్కం",
  "short":"పుప్పొడి → కీలాగ్రం → అండం","name":"పరాగసంపర్కం, మొక్కలలో ప్రత్యుత్పత్తి",
  "fsub":"పుప్పొడి కీలాగ్రాన్ని చేరాలి; తర్వాత పరాగ నాళం పురుష కణాన్ని అండానికి తీసుకెళ్తుంది, అది ఫలం లోపల విత్తనంగా మారుతుంది",
  "idea":"పువ్వులు మొక్క ప్రత్యుత్పత్తి అవయవాలు. పరాగకోశాలు పుప్పొడిని తయారుచేస్తాయి; ఫలదళం పైనున్న కీలాగ్రం దాన్ని స్వీకరిస్తుంది. కీటకాలు, పక్షులు, గాలి లేదా మనుషులు పుప్పొడిని మోస్తారు. పరాగసంపర్కం తర్వాత పరాగ నాళం అండం వరకు పెరిగి అండకణాన్ని ఫలదీకరిస్తుంది: అండం విత్తనంగా, అండాశయం ఫలంగా మారతాయి. పరాగసంపర్కం లేకపోతే విత్తనం లేదు.",
  "p.n":"పువ్వులు","p.pc":"పరాగసంపర్కం జరిగినవి",
  "ex.sunflower":"🌻 పొద్దుతిరుగుడుపై తేనెటీగలు","ex.maize":"🌽 గాలి ద్వారా మొక్కజొన్న పరాగసంపర్కం","ex.mango":"🥭 మామిడి తోట","ex.vanilla":"🌼 వెనీలాకు చేతితో పరాగసంపర్కం",
  "sunflower.flw":"చిరుపుష్పాలు","sunflower.unit":"విత్తనాలు","sunflower.agent":"తేనెటీగలు",
  "maize.flw":"పీచు దారాలు (అండానికి ఒకటి)","maize.unit":"గింజలు","maize.agent":"గాలి",
  "mango.flw":"పువ్వులు","mango.unit":"పిందెలు","mango.agent":"ఈగలు, తేనెటీగల వంటి కీటకాలు",
  "vanilla.flw":"పువ్వులు","vanilla.unit":"వెనీలా కాయలు","vanilla.agent":"రైతు చేయి",
  "v.u":"పరాగసంపర్కం జరగనివి","v.ag":"పుప్పొడిని మోసేది",
  "t1":"పరాగసంపర్కంలో పుప్పొడి పరాగకోశం నుంచి కీలాగ్రానికి చేరుతుంది. ఇక్కడ పుప్పొడిని మోసేది {agent}.",
  "t2":"{n} {flw}లో {pc} % కి పరాగసంపర్కం జరుగుతుంది, కాబట్టి దాదాపు {k} {unit} ఏర్పడవచ్చు; మిగిలిన {u} ఏర్పడవు.",
  "t3.sunflower":"పొద్దుతిరుగుడు పువ్వు తల వందలాది చిన్న చిరుపుష్పాల సమూహం; పరాగసంపర్కం జరిగిన ప్రతి చిరుపుష్పం ఒక విత్తనం ఇస్తుంది. ఒక పువ్వు నుంచి మరో పువ్వుకు వెళ్లే తేనెటీగలు మొక్కల మధ్య పుప్పొడిని మోస్తాయి (పర పరాగసంపర్కం).",
  "t3.maize":"మొక్కజొన్నలో పరాగసంపర్కం గాలి ద్వారా: పైనున్న పురుష పుష్పగుచ్ఛం తేలికైన, పొడి పుప్పొడిని వదులుతుంది, కంకిపై ప్రతి పీచు దారం ఒక గింజకు దారితీస్తుంది. కంకిపై ఖాళీ అంటే ఆ దారానికి పుప్పొడి అందలేదు.",
  "t3.mango":"అడగండి: మామిడి పూతలో వందల పువ్వులు ఉంటాయి, అయినా కొన్ని కాయలే ఎందుకు పండుతాయి? (చాలా పువ్వులకు పరాగసంపర్కం జరగదు, చాలా పిందెలు రాలిపోతాయి.)",
  "t3.vanilla":"వెనీలా పువ్వు ఒక్క రోజే వికసిస్తుంది, దాని సహజ పరాగసంపర్క తేనెటీగ మెక్సికోలో ఉంటుంది. మిగతా చోట్ల రైతులు చిన్న పుల్లతో ప్రతి పువ్వుకు చేతితో పరాగసంపర్కం చేస్తారు.",
  "ex.disperse":"🌬️ విత్తనాల వ్యాప్తి: గాలి, నీరు, జంతువులు","disperse.flw":"విడుదలైన విత్తనాలు","disperse.unit":"కొత్త మొలకలు","disperse.agent":"గాలి, నీరు, జంతువులు","t3.disperse":"అడగండి: మొక్కలు విత్తనాలను తమ కిందే రాల్చకుండా పండ్లు, రెక్కలు, నూగుపై శక్తి ఎందుకు ఖర్చు చేస్తాయి? (దూరంగా పడిన విత్తనాలకు వెలుతురు, నీరు, నేల కోసం పోటీ తక్కువ, కొత్త ప్రదేశాల్లో పెరగగలవు.)","t8":"ఫలదీకరణం తర్వాత అండాశయం పండుగా, అండాలు విత్తనాలుగా మారతాయి, పండ్లు విత్తనాలు దూరం వెళ్లడానికి సాయపడతాయి: గాలి (జిల్లేడు నూగు, మేపుల్ రెక్కలు), నీరు (తేలికైన, పీచు ఉన్న కొబ్బరి), జంతువులు (తీపి పండ్లు తిని విత్తనాలను దూరంగా వదలడం, బొచ్చుకు అతుక్కునే ముళ్ల కాయలు), పగిలే కాయలు (బఠానీ, గోరింట). రంగుల రేకలు, వాసన, మకరందం పరాగ సంపర్కకారులను ఆకర్షిస్తాయి; పండ్లు, విత్తనాలు వ్యాపించేలా నిర్మితమయ్యాయి.","c.wind":"గాలి: నూగు విత్తనాలు","c.wing":"రెక్క విత్తనం తిరుగుతుంది","c.water":"నీరు: కొబ్బరి తేలుతుంది","c.animal":"జంతువులు పండు తింటాయి","q7":"ఒక మొక్క {n} విత్తనాలను విడుదల చేస్తుంది. {a} % మాత్రమే ఖాళీ నేలపై పడతాయి, వాటిలో {b} % మొక్కలుగా పెరుగుతాయి. ఎన్ని కొత్త మొక్కలు పెరుగుతాయి?","a7":"సుమారు {k} కొత్త మొక్కలు",
  "t4":"తర్వాత పరాగ నాళం కీలం ద్వారా కిందికి పెరిగి, ఒక పురుష కణం అండంలోని అండకణంతో కలుస్తుంది: ఫలదీకరణం. అండం విత్తనంగా, అండాశయం ఫలంగా మారతాయి.",
  "c.anther":"పరాగకోశం","c.stigma":"కీలాగ్రం","c.style":"కీలం","c.ovary":"అండాశయం","c.ovule":"అండం","c.tube":"పరాగ నాళం","c.tassel":"పురుష పుష్పగుచ్ఛం","c.silk":"పీచు (కీలాగ్రం)","c.kernel":"గింజ (అండం)","c.fert":"ఫలదీకరణం జరిగింది",
  "c.grid":"{n} {flw}","c.per":"ఒక గుర్తు = {v} పువ్వులు",
  "r.k":"{k} {unit} ఏర్పడవచ్చు","r.u":"{u} కి పరాగసంపర్కం లేదు",
  "q1":"బోర్డుపై: {n} {flw}, వాటిలో {pc} % కి పరాగసంపర్కం జరుగుతుంది. దాదాపు ఎన్ని {unit} ఏర్పడవచ్చు?","a1":"దాదాపు {k} {unit}",
  "q2":"ఒక మొక్కజొన్న కంకికి {n} పీచు దారాలు, {k} గింజలు ఏర్పడ్డాయి. ఎంత శాతం దారాలకు పరాగసంపర్కం జరిగింది?",
  "q3":"ఒక రైతు రోజుకు {f} వెనీలా పువ్వులకు చేతితో పరాగసంపర్కం చేస్తుంది, {d} రోజులు; వాటిలో {pc} % కి కాయలు వస్తాయి. ఎన్ని కాయలు ఏర్పడతాయి?","a3":"{k} కాయలు",
  "q4":"ఒక పొద్దుతిరుగుడు తలలో {n} చిరుపుష్పాలు, వాటిలో {u} కి పరాగసంపర్కం జరగలేదు. ఎన్ని విత్తనాలు ఏర్పడతాయి, అది ఎంత శాతం?","a4":"{k} విత్తనాలు ({p} %)"
 },
 ta:{
  "sw.i.sunflower":"ஒரு சூரியகாந்தித் தலையில் {n} சிறுமலர்கள் (குட்டிப் பூக்கள்) உள்ளன; தேனீக்கள் அவற்றைத் தேடி வருகின்றன.","sw.i.maize":"ஒரு மக்காச்சோளக் கதிரில் {n} பட்டு இழைகள் உள்ளன (ஒவ்வோர் இழையும் ஒரு வருங்கால மணிக்குச் செல்கிறது); காற்று அவற்றின் மேல் மகரந்தத்தை வீசுகிறது.","sw.i.mango":"ஒரு மாமரத்தில் {n} மலர்கள் உள்ளன; ஈக்கள், தேனீக்கள் போன்ற பூச்சிகள் அவற்றைத் தேடி வருகின்றன.","sw.i.vanilla":"ஒரு விவசாயியிடம் {n} வெனிலா மலர்கள் உள்ளன; அவர் ஒவ்வொன்றுக்கும் ஒரு சிறு குச்சியால் கையால் மகரந்தச் சேர்க்கை செய்கிறார்.","sw.i.disperse":"ஒரு தாவரம் {n} விதைகளை விடுவிக்கிறது; காற்று, நீர், விலங்குகள் அவற்றை எடுத்துச் செல்கின்றன.","sw.i.any":"ஒரு தாவரத்தில் {n} மலர்கள் உள்ளன.","sw.idea":"<b>மகரந்தச் சேர்க்கை</b> என்பது மகரந்தத்தை (ஆண் பகுதியான மகரந்தப்பையிலிருந்து வரும் மஞ்சள் தூள்) பெண் பகுதியின் ஒட்டும் நுனிக்கு (சூலகமுடி) கொண்டு செல்வது. பிறகு உள்ளே உள்ள சிறிய <b>சூல்</b> விதையாகிறது, மலரின் அடிப்பகுதி கனியாக வளர்கிறது.","sw.ideaD":"<b>விதை பரவல்</b> என்பது விதைகள் தாய்த் தாவரத்திலிருந்து தொலைவுக்குக் கொண்டு செல்லப்படுவது; அதனால் இளம் தாவரங்கள் ஒளி, நீர், இடத்துக்காகத் தாய்த் தாவரத்துடன் போட்டியிடுவதில்லை.","sw.pct":"{pc} % மகரந்தச் சேர்க்கை பெறுகின்றன: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> உருவாகலாம்.","sw.pctD":"{pc} % நல்ல இடத்தில் விழுகின்றன: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> வளர்கின்றன.","sw.rest":"மீதமுள்ள {n} − {k} = {u} மகரந்தம் பெறுவதில்லை, எனவே அவை விதை உருவாக்குவதில்லை.","sw.restD":"மீதமுள்ள {n} − {k} = {u} ஒருபோதும் வளர்வதில்லை.","sw.all":"ஒவ்வொன்றும் மகரந்தச் சேர்க்கை பெறுகிறது, எனவே எதுவும் வீணாவதில்லை.","sw.allD":"ஒவ்வொன்றும் வளர்கிறது, எனவே எதுவும் வீணாவதில்லை.","sw.try":"முயன்று பாருங்கள்: \"மகரந்தச் சேர்க்கை பெற்றவை\" % நகர்த்தியைக் குறைத்து, உருவாகக்கூடிய \"{unit}\" எண்ணிக்கை குறைவதைப் பாருங்கள்.","sw.tryD":"முயன்று பாருங்கள்: % நகர்த்தியைக் குறைத்து, \"{unit}\" எண்ணிக்கை குறைவதைப் பாருங்கள்.",
  "t5":"மூன்று வகைகள்: தன் மகரந்தச் சேர்க்கை (அதே மலரின் சூலகமுடிக்கு மகரந்தம்; வயோலா, கொமலினா ஆகியவற்றின் மூடிய மலர்கள் எப்போதும் தன் மகரந்தச் சேர்க்கை செய்கின்றன), அண்டை மலர் மகரந்தச் சேர்க்கை (அதே தாவரத்தின் வேறு மலர், மரபியல்படி இன்னும் தன் சேர்க்கையே) மற்றும் அயல் மகரந்தச் சேர்க்கை (வேறு தாவரம்: புதிய மரபணுக் கலவைகள்).",
  "t6":"புறக்கலப்பு உத்திகள் தன் மகரந்தச் சேர்க்கையைத் தடுக்கின்றன: சூலகமுடி தயாராவதற்கு முன்போ பின்போ மகரந்தம் வெளியாகிறது, மகரந்தப்பையும் சூலகமுடியும் வெவ்வேறு இடங்களில் உள்ளன, தன்-ஒவ்வாமை சொந்த மகரந்தக் குழலைத் தடுக்கிறது, ஒருபால் மலர்கள் — ஆமணக்கு, மக்காச்சோளம் (ஒருமனையுள்ளவை) தன் சேர்க்கையைத் தடுக்கின்றன; பப்பாளி (இருமனையுள்ளது) இரண்டையும் தடுக்கிறது.",
  "t7":"தகவமைப்புகள்: காற்று மூலம் மகரந்தச் சேர்க்கை நடக்கும் மலர்களில் லேசான உலர்ந்த மகரந்தம், வெளியே தெரியும் மகரந்தத்தாள்கள், இறகு போன்ற பெரிய சூலகமுடிகள் (மக்காச்சோள இழைகள்); நீர் மூலம் (வாலிஸ்நேரியா, சோஸ்டெரா) சளிப்படலம் கொண்ட மகரந்தம் மிதக்கிறது; பூச்சி மலர்கள் பெரியவை, வண்ணமானவை, மணமுள்ளவை, தேன் அல்லது மகரந்தத்தைப் பரிசாகத் தருகின்றன.",
  "q5":"ஒரு பப்பாளித் தோட்டத்தில் {n} தாவரங்கள் உள்ளன, அவற்றில் {f} % பெண் தாவரங்கள். பப்பாளி இருமனையுள்ளது. எத்தனை தாவரங்கள் கனி தரும், சில ஆண் தாவரங்களை ஏன் நடுகிறார்கள்?",
  "s5a":"இருமனையுள்ளது: ஆண், பெண் மலர்கள் வெவ்வேறு தாவரங்களில் உள்ளன, எனவே பெண் தாவரங்கள் மட்டுமே கனி தரும்.",
  "s5b":"ஆண் தாவரங்களே மகரந்தத்தின் மூலம்: அவை இல்லையெனில் மகரந்தச் சேர்க்கை இல்லை.",
  "a5":"{k} தாவரங்கள் கனி தரும்; ஆண் தாவரங்கள் மகரந்தம் தருகின்றன",
  "q6":"ஒரு மாமரத்தில் {f} மலர்களில் மகரந்தச் சேர்க்கை நடந்தது. {g} மலர்கள் அதே மரத்தின் மகரந்தத்தைப் பெற்றன (அண்டை மலர் சேர்க்கை), மீதி வேறு மரங்களிடமிருந்து (அயல் சேர்க்கை). அயல் மகரந்தச் சேர்க்கை எத்தனை சதவீதம்?",
  "a6":"{x} மலர்கள் = {p} % அயல் மகரந்தச் சேர்க்கை",
  "short":"மகரந்தம் → சூலகமுடி → சூல்","name":"மகரந்தச் சேர்க்கையும் தாவர இனப்பெருக்கமும்",
  "fsub":"மகரந்தம் சூலகமுடியை அடைய வேண்டும்; பிறகு மகரந்தக் குழாய் ஆண் செல்லைச் சூலுக்குக் கொண்டு செல்கிறது, அது கனிக்குள் விதையாகிறது",
  "idea":"மலர்கள் தாவரத்தின் இனப்பெருக்க உறுப்புகள். மகரந்தப்பைகள் மகரந்தத்தை உருவாக்குகின்றன; சூலகத்தின் மேலுள்ள சூலகமுடி அதைப் பெறுகிறது. பூச்சிகள், பறவைகள், காற்று அல்லது மனிதர்கள் மகரந்தத்தைக் கொண்டு செல்கின்றனர். மகரந்தச் சேர்க்கைக்குப் பின் மகரந்தக் குழாய் சூல் வரை வளர்ந்து அண்ட செல்லைக் கருவுறச் செய்கிறது: சூல் விதையாகவும் சூற்பை கனியாகவும் மாறுகின்றன. மகரந்தச் சேர்க்கை இல்லையேல் விதை இல்லை.",
  "p.n":"மலர்கள்","p.pc":"மகரந்தச் சேர்க்கை பெற்றவை",
  "ex.sunflower":"🌻 சூரியகாந்தியில் தேனீக்கள்","ex.maize":"🌽 காற்றால் மக்காச்சோள மகரந்தச் சேர்க்கை","ex.mango":"🥭 மாந்தோப்பு","ex.vanilla":"🌼 வெனிலாவுக்குக் கையால் மகரந்தச் சேர்க்கை",
  "sunflower.flw":"சிறுமலர்கள்","sunflower.unit":"விதைகள்","sunflower.agent":"தேனீக்கள்",
  "maize.flw":"பட்டு இழைகள் (சூலுக்கு ஒன்று)","maize.unit":"மணிகள்","maize.agent":"காற்று",
  "mango.flw":"மலர்கள்","mango.unit":"பிஞ்சுகள்","mango.agent":"ஈக்கள், தேனீக்கள் போன்ற பூச்சிகள்",
  "vanilla.flw":"மலர்கள்","vanilla.unit":"வெனிலா காய்கள்","vanilla.agent":"விவசாயியின் கை",
  "v.u":"மகரந்தச் சேர்க்கை பெறாதவை","v.ag":"மகரந்தத்தைக் கொண்டு செல்வது",
  "t1":"மகரந்தச் சேர்க்கையில் மகரந்தம் மகரந்தப்பையிலிருந்து சூலகமுடிக்குச் செல்கிறது. இங்கே அதைக் கொண்டு செல்வது {agent}.",
  "t2":"{n} {flw} இல் {pc} % மகரந்தச் சேர்க்கை பெறுகின்றன, எனவே ஏறக்குறைய {k} {unit} உருவாகலாம்; மீதி {u} உருவாகாது.",
  "t3.sunflower":"சூரியகாந்தித் தலை நூற்றுக்கணக்கான சிறுமலர்களால் ஆனது; மகரந்தச் சேர்க்கை பெற்ற ஒவ்வொரு சிறுமலரும் ஒரு விதை தரும். தலைக்குத் தலை பறக்கும் தேனீக்கள் தாவரங்களுக்கு இடையே மகரந்தத்தைக் கொண்டு செல்கின்றன (அயல் மகரந்தச் சேர்க்கை).",
  "t3.maize":"மக்காச்சோளத்தில் காற்றால் மகரந்தச் சேர்க்கை: மேலுள்ள ஆண் மஞ்சரி லேசான, உலர்ந்த மகரந்தத்தை உதிர்க்கிறது, கதிரின் ஒவ்வொரு பட்டு இழையும் ஒரு மணிக்கு வழிவகுக்கிறது. கதிரில் இடைவெளி என்றால் அந்த இழைக்கு மகரந்தம் கிடைக்கவில்லை.",
  "t3.mango":"கேளுங்கள்: மாம்பூங்கொத்தில் நூற்றுக்கணக்கான மலர்கள் இருந்தும் சில மாம்பழங்களே ஏன் பழுக்கின்றன? (பல மலர்களுக்கு மகரந்தச் சேர்க்கை இல்லை, பல பிஞ்சுகள் உதிர்கின்றன.)",
  "t3.vanilla":"வெனிலா மலர் ஒரே நாள் மட்டும் மலர்கிறது, அதன் இயற்கையான தேனீ மெக்சிகோவில் வாழ்கிறது. மற்ற இடங்களில் விவசாயிகள் ஒரு சிறு குச்சியால் ஒவ்வொரு மலருக்கும் கையால் மகரந்தச் சேர்க்கை செய்கின்றனர்.",
  "ex.disperse":"🌬️ விதை பரவல்: காற்று, நீர், விலங்குகள்","disperse.flw":"வெளியிடப்பட்ட விதைகள்","disperse.unit":"புதிய நாற்றுகள்","disperse.agent":"காற்று, நீர், விலங்குகள்","t3.disperse":"கேளுங்கள்: தாவரங்கள் விதைகளைத் தம் கீழேயே விழவிடாமல் கனிகள், இறக்கைகள், மயிர்களுக்கு ஏன் ஆற்றல் செலவிடுகின்றன? (தொலைவில் விழும் விதைகளுக்கு ஒளி, நீர், மண்ணுக்கான போட்டி குறைவு, புதிய இடங்களில் வளரலாம்.)","t8":"கருவுறுதலுக்குப் பின் சூலகம் கனியாகவும் சூல்கள் விதைகளாகவும் மாறுகின்றன; கனிகள் விதைகள் பயணிக்க உதவுகின்றன: காற்று (எருக்கு மயிர், மேப்பிள் இறக்கை), நீர் (இலேசான, நார் நிறைந்த தேங்காய்), விலங்குகள் (இனிப்புக் கனிகளை உண்டு விதைகளைத் தொலைவில் இடுதல், உரோமத்தில் ஒட்டும் முள் கனிகள்), வெடிக்கும் காய்கள் (பட்டாணி, காசித்தும்பை). வண்ண இதழ்கள், மணம், தேன் மகரந்தச் சேர்க்கையாளர்களை ஈர்க்கின்றன; கனிகளும் விதைகளும் பரவுவதற்காகவே அமைந்துள்ளன.","c.wind":"காற்று: மயிருள்ள விதை","c.wing":"இறக்கை விதை சுழலும்","c.water":"நீர்: தேங்காய் மிதக்கும்","c.animal":"விலங்குகள் கனி உண்ணும்","q7":"ஒரு தாவரம் {n} விதைகளை வெளியிடுகிறது. {a} % மட்டுமே திறந்த மண்ணில் விழுகின்றன, அவற்றில் {b} % தாவரங்களாக வளர்கின்றன. எத்தனை புதிய தாவரங்கள் வளரும்?","a7":"சுமார் {k} புதிய தாவரங்கள்",
  "t4":"பின்னர் மகரந்தக் குழாய் சூலகத்தண்டு வழியே கீழே வளர்ந்து, ஒரு ஆண் செல் சூலிலுள்ள அண்ட செல்லுடன் இணைகிறது: கருவுறுதல். சூல் விதையாகவும் சூற்பை கனியாகவும் மாறுகின்றன.",
  "c.anther":"மகரந்தப்பை","c.stigma":"சூலகமுடி","c.style":"சூலகத்தண்டு","c.ovary":"சூற்பை","c.ovule":"சூல்","c.tube":"மகரந்தக் குழாய்","c.tassel":"ஆண் மஞ்சரி","c.silk":"பட்டு இழை (சூலகமுடி)","c.kernel":"மணி (சூல்)","c.fert":"கருவுற்றது",
  "c.grid":"{n} {flw}","c.per":"ஒரு குறி = {v} மலர்கள்",
  "r.k":"{k} {unit} உருவாகலாம்","r.u":"{u} மகரந்தச் சேர்க்கை இல்லை",
  "q1":"பலகையில்: {n} {flw}, அவற்றில் {pc} % மகரந்தச் சேர்க்கை பெறுகின்றன. ஏறக்குறைய எத்தனை {unit} உருவாகலாம்?","a1":"ஏறக்குறைய {k} {unit}",
  "q2":"ஒரு மக்காச்சோளக் கதிரில் {n} பட்டு இழைகள், {k} மணிகள் உருவாகின்றன. எத்தனை சதவீத இழைகள் மகரந்தச் சேர்க்கை பெற்றன?",
  "q3":"ஒரு விவசாயி நாளொன்றுக்கு {f} வெனிலா மலர்களுக்கு {d} நாட்கள் கையால் மகரந்தச் சேர்க்கை செய்கிறார்; அவற்றில் {pc} % காய் பிடிக்கின்றன. எத்தனை காய்கள் உருவாகும்?","a3":"{k} காய்கள்",
  "q4":"ஒரு சூரியகாந்தித் தலையில் {n} சிறுமலர்கள், அவற்றில் {u} மகரந்தச் சேர்க்கை பெறவில்லை. எத்தனை விதைகள் உருவாகும், அது எத்தனை சதவீதம்?","a4":"{k} விதைகள் ({p} %)"
 },
 kn:{
  "sw.i.sunflower":"ಒಂದು ಸೂರ್ಯಕಾಂತಿ ಹೂವಿನ ತಲೆಯಲ್ಲಿ {n} ಪುಷ್ಪಕಗಳು (ಪುಟ್ಟ ಹೂವುಗಳು) ಇವೆ; ಜೇನುನೊಣಗಳು ಅವುಗಳ ಬಳಿ ಬರುತ್ತವೆ.","sw.i.maize":"ಒಂದು ಮೆಕ್ಕೆಜೋಳದ ತೆನೆಗೆ {n} ರೇಷ್ಮೆ ಎಳೆಗಳಿವೆ (ಪ್ರತಿ ಎಳೆ ಒಂದು ಮುಂದಿನ ಕಾಳಿಗೆ ಹೋಗುತ್ತದೆ); ಗಾಳಿ ಅವುಗಳ ಮೇಲೆ ಪರಾಗವನ್ನು ಬೀಸುತ್ತದೆ.","sw.i.mango":"ಒಂದು ಮಾವಿನ ಮರದಲ್ಲಿ {n} ಹೂವುಗಳಿವೆ; ನೊಣ, ಜೇನುನೊಣಗಳಂತಹ ಕೀಟಗಳು ಅವುಗಳ ಬಳಿ ಬರುತ್ತವೆ.","sw.i.vanilla":"ಒಬ್ಬ ರೈತನ ಬಳಿ {n} ವೆನಿಲಾ ಹೂವುಗಳಿವೆ; ಅವನು ಪ್ರತಿ ಹೂವಿಗೂ ಸಣ್ಣ ಕಡ್ಡಿಯಿಂದ ಕೈಯಾರೆ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುತ್ತಾನೆ.","sw.i.disperse":"ಒಂದು ಸಸ್ಯ {n} ಬೀಜಗಳನ್ನು ಬಿಡುತ್ತದೆ; ಗಾಳಿ, ನೀರು ಮತ್ತು ಪ್ರಾಣಿಗಳು ಅವನ್ನು ದೂರ ಒಯ್ಯುತ್ತವೆ.","sw.i.any":"ಒಂದು ಸಸ್ಯದಲ್ಲಿ {n} ಹೂವುಗಳಿವೆ.","sw.idea":"<b>ಪರಾಗಸ್ಪರ್ಶ</b> ಎಂದರೆ ಪರಾಗವನ್ನು (ಗಂಡು ಭಾಗವಾದ ಪರಾಗಕೋಶದ ಹಳದಿ ಪುಡಿ) ಹೆಣ್ಣು ಭಾಗದ ಅಂಟಾದ ತುದಿಗೆ (ಶಲಾಕಾಗ್ರ) ತಲುಪಿಸುವುದು. ನಂತರ ಒಳಗಿನ ಪುಟ್ಟ <b>ಅಂಡಕ</b> ಬೀಜವಾಗುತ್ತದೆ, ಹೂವಿನ ತಳಭಾಗ ಹಣ್ಣಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.ideaD":"<b>ಬೀಜ ಪ್ರಸರಣ</b> ಎಂದರೆ ಬೀಜಗಳು ತಾಯಿ ಸಸ್ಯದಿಂದ ದೂರಕ್ಕೆ ಒಯ್ಯಲ್ಪಡುವುದು; ಆಗ ಎಳೆಯ ಸಸ್ಯಗಳು ಬೆಳಕು, ನೀರು ಮತ್ತು ಜಾಗಕ್ಕಾಗಿ ತಾಯಿ ಸಸ್ಯದೊಂದಿಗೆ ಸ್ಪರ್ಧಿಸುವುದಿಲ್ಲ.","sw.pct":"{pc} % ಪರಾಗಸ್ಪರ್ಶವಾಗುತ್ತವೆ: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> ರೂಪುಗೊಳ್ಳಬಹುದು.","sw.pctD":"{pc} % ಒಳ್ಳೆಯ ಜಾಗದಲ್ಲಿ ಬೀಳುತ್ತವೆ: {n} × {pc} ÷ 100 ≈ <b>{k} {unit}</b> ಬೆಳೆಯುತ್ತವೆ.","sw.rest":"ಉಳಿದವುಗಳಿಗೆ ({n} − {k} = {u}) ಪರಾಗ ಸಿಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅವು ಬೀಜ ಮಾಡುವುದಿಲ್ಲ.","sw.restD":"ಉಳಿದವು ({n} − {k} = {u}) ಎಂದೂ ಬೆಳೆಯುವುದಿಲ್ಲ.","sw.all":"ಪ್ರತಿಯೊಂದಕ್ಕೂ ಪರಾಗಸ್ಪರ್ಶವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಏನೂ ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ.","sw.allD":"ಪ್ರತಿಯೊಂದೂ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಏನೂ ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಪರಾಗಸ್ಪರ್ಶವಾದವು\" % ಸ್ಲೈಡರ್ ಕಡಿಮೆ ಮಾಡಿ, ರೂಪುಗೊಳ್ಳಬಲ್ಲ \"{unit}\" ಸಂಖ್ಯೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryD":"ಪ್ರಯತ್ನಿಸಿ: % ಸ್ಲೈಡರ್ ಕಡಿಮೆ ಮಾಡಿ, \"{unit}\" ಸಂಖ್ಯೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಮೂರು ವಿಧಗಳು: ಸ್ವಕೀಯ ಪರಾಗಸ್ಪರ್ಶ (ಅದೇ ಹೂವಿನ ಶಲಾಕಾಗ್ರಕ್ಕೆ ಪರಾಗ; ವಯೋಲಾ, ಕಮೆಲಿನಾದ ಮುಚ್ಚಿದ ಹೂಗಳು ಯಾವಾಗಲೂ ಸ್ವಪರಾಗಸ್ಪರ್ಶ ಮಾಡುತ್ತವೆ), ಸಹಸಸ್ಯ ಪರಾಗಸ್ಪರ್ಶ (ಅದೇ ಸಸ್ಯದ ಬೇರೆ ಹೂವು, ಆನುವಂಶಿಕವಾಗಿ ಇನ್ನೂ ಸ್ವಕೀಯವೇ) ಮತ್ತು ಪರಕೀಯ ಪರಾಗಸ್ಪರ್ಶ (ಬೇರೆ ಸಸ್ಯ: ಹೊಸ ಜೀನ್ ಮಿಶ್ರಣ).",
  "t6":"ಹೊರಸಂಕರಣ ಉಪಾಯಗಳು ಸ್ವಪರಾಗಸ್ಪರ್ಶವನ್ನು ತಡೆಯುತ್ತವೆ: ಶಲಾಕಾಗ್ರ ಸಿದ್ಧವಾಗುವ ಮೊದಲು ಅಥವಾ ನಂತರ ಪರಾಗ ಬಿಡುಗಡೆ, ಪರಾಗಕೋಶ ಮತ್ತು ಶಲಾಕಾಗ್ರ ಬೇರೆ ಬೇರೆ ಸ್ಥಳಗಳಲ್ಲಿ, ಸ್ವ-ಅಸಾಮರಸ್ಯವು ಸ್ವಂತ ಪರಾಗನಾಳವನ್ನು ತಡೆಯುತ್ತದೆ, ಏಕಲಿಂಗಿ ಹೂಗಳು — ಹರಳು, ಮೆಕ್ಕೆಜೋಳ (ಏಕಸಸ್ಯಲಿಂಗಿ) ಸ್ವಕೀಯವನ್ನು ತಡೆಯುತ್ತವೆ; ಪಪ್ಪಾಯಿ (ದ್ವಿಸಸ್ಯಲಿಂಗಿ) ಎರಡನ್ನೂ ತಡೆಯುತ್ತದೆ.",
  "t7":"ಹೊಂದಾಣಿಕೆಗಳು: ಗಾಳಿಯಿಂದ ಪರಾಗಸ್ಪರ್ಶವಾಗುವ ಹೂಗಳಲ್ಲಿ ಹಗುರ ಒಣ ಪರಾಗ, ಹೊರಚಾಚಿದ ಕೇಸರಗಳು, ಗರಿಯಂತಹ ದೊಡ್ಡ ಶಲಾಕಾಗ್ರಗಳು (ಮೆಕ್ಕೆಜೋಳದ ಕೂದಲು); ನೀರಿನಿಂದ (ವ್ಯಾಲಿಸ್ನೇರಿಯಾ, ಜೋಸ್ಟೆರಾ) ಲೋಳೆ ಪದರದ ಪರಾಗ ತೇಲುತ್ತದೆ; ಕೀಟ ಹೂಗಳು ದೊಡ್ಡ, ಬಣ್ಣದ, ಸುವಾಸನೆಯವು, ಮಕರಂದ ಅಥವಾ ಪರಾಗವನ್ನು ಬಹುಮಾನವಾಗಿ ಕೊಡುತ್ತವೆ.",
  "q5":"ಪಪ್ಪಾಯಿ ತೋಟದಲ್ಲಿ {n} ಸಸ್ಯಗಳಿವೆ, ಅವುಗಳಲ್ಲಿ {f} % ಹೆಣ್ಣು ಸಸ್ಯಗಳು. ಪಪ್ಪಾಯಿ ದ್ವಿಸಸ್ಯಲಿಂಗಿ. ಎಷ್ಟು ಸಸ್ಯಗಳು ಹಣ್ಣು ಕೊಡಬಹುದು, ಕೆಲವು ಗಂಡು ಸಸ್ಯಗಳನ್ನು ಏಕೆ ನೆಡುತ್ತಾರೆ?",
  "s5a":"ದ್ವಿಸಸ್ಯಲಿಂಗಿ: ಗಂಡು ಮತ್ತು ಹೆಣ್ಣು ಹೂಗಳು ಬೇರೆ ಬೇರೆ ಸಸ್ಯಗಳಲ್ಲಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ಹೆಣ್ಣು ಸಸ್ಯಗಳು ಮಾತ್ರ ಹಣ್ಣು ಕೊಡುತ್ತವೆ.",
  "s5b":"ಗಂಡು ಸಸ್ಯಗಳೇ ಪರಾಗದ ಮೂಲ: ಅವು ಇಲ್ಲದಿದ್ದರೆ ಪರಾಗಸ್ಪರ್ಶ ಇಲ್ಲ.",
  "a5":"{k} ಸಸ್ಯಗಳು ಹಣ್ಣು ಕೊಡುತ್ತವೆ; ಗಂಡು ಸಸ್ಯಗಳು ಪರಾಗ ಒದಗಿಸುತ್ತವೆ",
  "q6":"ಒಂದು ಮಾವಿನ ಮರದಲ್ಲಿ {f} ಹೂಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶವಾಯಿತು. {g} ಹೂಗಳಿಗೆ ಅದೇ ಮರದ ಪರಾಗ (ಸಹಸಸ್ಯ ಪರಾಗಸ್ಪರ್ಶ), ಉಳಿದವುಗಳಿಗೆ ಬೇರೆ ಮರಗಳ ಪರಾಗ (ಪರಕೀಯ) ಸಿಕ್ಕಿತು. ಪರಕೀಯ ಪರಾಗಸ್ಪರ್ಶ ಶೇಕಡಾ ಎಷ್ಟು?",
  "a6":"{x} ಹೂಗಳು = {p} % ಪರಕೀಯ ಪರಾಗಸ್ಪರ್ಶ",
  "short":"ಪರಾಗ → ಶಲಾಕಾಗ್ರ → ಅಂಡಕ","name":"ಪರಾಗಸ್ಪರ್ಶ ಮತ್ತು ಸಸ್ಯಗಳ ಸಂತಾನೋತ್ಪತ್ತಿ",
  "fsub":"ಪರಾಗರೇಣು ಶಲಾಕಾಗ್ರವನ್ನು ತಲುಪಬೇಕು; ನಂತರ ಪರಾಗನಳಿಕೆ ಗಂಡು ಕೋಶವನ್ನು ಅಂಡಕಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ, ಅದು ಫಲದೊಳಗೆ ಬೀಜವಾಗುತ್ತದೆ",
  "idea":"ಹೂವುಗಳು ಸಸ್ಯದ ಸಂತಾನೋತ್ಪತ್ತಿ ಅಂಗಗಳು. ಪರಾಗಕೋಶಗಳು ಪರಾಗರೇಣುಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ; ಅಂಡಕೋಶದ ಮೇಲಿನ ಶಲಾಕಾಗ್ರ ಅವನ್ನು ಸ್ವೀಕರಿಸುತ್ತದೆ. ಕೀಟಗಳು, ಹಕ್ಕಿಗಳು, ಗಾಳಿ ಅಥವಾ ಮನುಷ್ಯರು ಪರಾಗವನ್ನು ಒಯ್ಯುತ್ತಾರೆ. ಪರಾಗಸ್ಪರ್ಶದ ನಂತರ ಪರಾಗನಳಿಕೆ ಅಂಡಕದವರೆಗೆ ಬೆಳೆದು ಅಂಡಾಣುವನ್ನು ನಿಷೇಚಿಸುತ್ತದೆ: ಅಂಡಕ ಬೀಜವಾಗುತ್ತದೆ, ಅಂಡಾಶಯ ಫಲವಾಗುತ್ತದೆ. ಪರಾಗಸ್ಪರ್ಶವಿಲ್ಲದೆ ಬೀಜವಿಲ್ಲ.",
  "p.n":"ಹೂವುಗಳು","p.pc":"ಪರಾಗಸ್ಪರ್ಶವಾದವು",
  "ex.sunflower":"🌻 ಸೂರ್ಯಕಾಂತಿಯ ಮೇಲೆ ಜೇನುನೊಣಗಳು","ex.maize":"🌽 ಗಾಳಿಯಿಂದ ಮೆಕ್ಕೆಜೋಳದ ಪರಾಗಸ್ಪರ್ಶ","ex.mango":"🥭 ಮಾವಿನ ತೋಟ","ex.vanilla":"🌼 ವೆನಿಲಾಗೆ ಕೈಯಿಂದ ಪರಾಗಸ್ಪರ್ಶ",
  "sunflower.flw":"ಪುಷ್ಪಕಗಳು","sunflower.unit":"ಬೀಜಗಳು","sunflower.agent":"ಜೇನುನೊಣಗಳು",
  "maize.flw":"ರೇಷ್ಮೆ ಎಳೆಗಳು (ಅಂಡಕಕ್ಕೆ ಒಂದು)","maize.unit":"ಕಾಳುಗಳು","maize.agent":"ಗಾಳಿ",
  "mango.flw":"ಹೂವುಗಳು","mango.unit":"ಮಿಡಿಗಳು","mango.agent":"ನೊಣ, ಜೇನುನೊಣಗಳಂತಹ ಕೀಟಗಳು",
  "vanilla.flw":"ಹೂವುಗಳು","vanilla.unit":"ವೆನಿಲಾ ಕಾಯಿಗಳು","vanilla.agent":"ರೈತನ ಕೈ",
  "v.u":"ಪರಾಗಸ್ಪರ್ಶವಾಗದವು","v.ag":"ಪರಾಗ ಒಯ್ಯುವುದು",
  "t1":"ಪರಾಗಸ್ಪರ್ಶದಲ್ಲಿ ಪರಾಗ ಪರಾಗಕೋಶದಿಂದ ಶಲಾಕಾಗ್ರಕ್ಕೆ ಸಾಗುತ್ತದೆ. ಇಲ್ಲಿ ಪರಾಗವನ್ನು ಒಯ್ಯುವುದು {agent}.",
  "t2":"{n} {flw} ಗಳಲ್ಲಿ {pc} % ಪರಾಗಸ್ಪರ್ಶ ಪಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಸುಮಾರು {k} {unit} ಉಂಟಾಗಬಹುದು; ಉಳಿದ {u} ಉಂಟಾಗುವುದಿಲ್ಲ.",
  "t3.sunflower":"ಸೂರ್ಯಕಾಂತಿಯ ತಲೆ ನೂರಾರು ಸಣ್ಣ ಪುಷ್ಪಕಗಳ ಗುಂಪು; ಪರಾಗಸ್ಪರ್ಶವಾದ ಪ್ರತಿ ಪುಷ್ಪಕ ಒಂದು ಬೀಜ ಕೊಡುತ್ತದೆ. ಹೂವಿನಿಂದ ಹೂವಿಗೆ ಹಾರುವ ಜೇನುನೊಣಗಳು ಸಸ್ಯಗಳ ನಡುವೆ ಪರಾಗ ಒಯ್ಯುತ್ತವೆ (ಪರಕೀಯ ಪರಾಗಸ್ಪರ್ಶ).",
  "t3.maize":"ಮೆಕ್ಕೆಜೋಳದಲ್ಲಿ ಪರಾಗಸ್ಪರ್ಶ ಗಾಳಿಯಿಂದ: ಮೇಲಿನ ಗಂಡು ಹೂಗೊಂಚಲು ಹಗುರವಾದ, ಒಣ ಪರಾಗ ಉದುರಿಸುತ್ತದೆ, ತೆನೆಯ ಪ್ರತಿ ರೇಷ್ಮೆ ಎಳೆ ಒಂದು ಕಾಳಿಗೆ ಕರೆದೊಯ್ಯುತ್ತದೆ. ತೆನೆಯಲ್ಲಿ ಖಾಲಿ ಜಾಗ ಎಂದರೆ ಆ ಎಳೆಗೆ ಪರಾಗ ಸಿಗಲಿಲ್ಲ.",
  "t3.mango":"ಕೇಳಿ: ಮಾವಿನ ಹೂಗೊಂಚಲಿನಲ್ಲಿ ನೂರಾರು ಹೂವುಗಳಿದ್ದರೂ ಕೆಲವೇ ಮಾವಿನಹಣ್ಣುಗಳು ಏಕೆ ಹಣ್ಣಾಗುತ್ತವೆ? (ಹಲವು ಹೂವುಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶವಾಗುವುದಿಲ್ಲ, ಹಲವು ಮಿಡಿಗಳು ಉದುರುತ್ತವೆ.)",
  "t3.vanilla":"ವೆನಿಲಾ ಹೂವು ಒಂದೇ ದಿನ ಅರಳುತ್ತದೆ, ಅದರ ಸಹಜ ಜೇನುನೊಣ ಮೆಕ್ಸಿಕೋದಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ. ಬೇರೆಡೆ ರೈತರು ಸಣ್ಣ ಕಡ್ಡಿಯಿಂದ ಪ್ರತಿ ಹೂವಿಗೆ ಕೈಯಿಂದ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುತ್ತಾರೆ.",
  "ex.disperse":"🌬️ ಬೀಜ ಪ್ರಸರಣ: ಗಾಳಿ, ನೀರು, ಪ್ರಾಣಿಗಳು","disperse.flw":"ಬಿಡುಗಡೆಯಾದ ಬೀಜಗಳು","disperse.unit":"ಹೊಸ ಸಸಿಗಳು","disperse.agent":"ಗಾಳಿ, ನೀರು ಮತ್ತು ಪ್ರಾಣಿಗಳು","t3.disperse":"ಕೇಳಿ: ಸಸ್ಯಗಳು ಬೀಜಗಳನ್ನು ತಮ್ಮ ಕೆಳಗೇ ಬೀಳಿಸದೆ ಹಣ್ಣು, ರೆಕ್ಕೆ, ರೋಮಗಳಿಗೆ ಏಕೆ ಶಕ್ತಿ ಖರ್ಚು ಮಾಡುತ್ತವೆ? (ದೂರ ಬಿದ್ದ ಬೀಜಗಳಿಗೆ ಬೆಳಕು, ನೀರು, ಮಣ್ಣಿಗಾಗಿ ಸ್ಪರ್ಧೆ ಕಡಿಮೆ, ಹೊಸ ಸ್ಥಳಗಳಲ್ಲಿ ಬೆಳೆಯಬಹುದು.)","t8":"ನಿಷೇಚನದ ನಂತರ ಅಂಡಾಶಯ ಹಣ್ಣಾಗಿ, ಅಂಡಕಗಳು ಬೀಜಗಳಾಗುತ್ತವೆ; ಹಣ್ಣುಗಳು ಬೀಜಗಳು ದೂರ ಸಾಗಲು ನೆರವಾಗುತ್ತವೆ: ಗಾಳಿ (ಎಕ್ಕದ ರೋಮ, ಮೇಪಲ್ ರೆಕ್ಕೆ), ನೀರು (ಹಗುರ, ನಾರಿನ ತೆಂಗು), ಪ್ರಾಣಿಗಳು (ಸಿಹಿ ಹಣ್ಣು ತಿಂದು ಬೀಜ ದೂರ ಬಿಡುವುದು, ತುಪ್ಪಳಕ್ಕೆ ಅಂಟುವ ಮುಳ್ಳು ಕಾಯಿ), ಸಿಡಿಯುವ ಕಾಯಿಗಳು (ಬಟಾಣಿ, ಗೌರಿ ಹೂ). ಬಣ್ಣದ ದಳ, ಸುವಾಸನೆ, ಮಕರಂದ ಪರಾಗಸ್ಪರ್ಶಕಗಳನ್ನು ಸೆಳೆಯುತ್ತವೆ; ಹಣ್ಣು ಮತ್ತು ಬೀಜಗಳು ಹರಡಲೆಂದೇ ರಚಿತವಾಗಿವೆ.","c.wind":"ಗಾಳಿ: ರೋಮದ ಬೀಜ","c.wing":"ರೆಕ್ಕೆ ಬೀಜ ತಿರುಗುತ್ತದೆ","c.water":"ನೀರು: ತೆಂಗು ತೇಲುತ್ತದೆ","c.animal":"ಪ್ರಾಣಿಗಳು ಹಣ್ಣು ತಿನ್ನುತ್ತವೆ","q7":"ಒಂದು ಸಸ್ಯ {n} ಬೀಜಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಕೇವಲ {a} % ತೆರೆದ ಮಣ್ಣಿಗೆ ಬೀಳುತ್ತವೆ, ಅವುಗಳಲ್ಲಿ {b} % ಸಸ್ಯಗಳಾಗಿ ಬೆಳೆಯುತ್ತವೆ. ಎಷ್ಟು ಹೊಸ ಸಸ್ಯಗಳು ಬೆಳೆಯುತ್ತವೆ?","a7":"ಸುಮಾರು {k} ಹೊಸ ಸಸ್ಯಗಳು",
  "t4":"ನಂತರ ಪರಾಗನಳಿಕೆ ಶಲಾಕೆಯ ಮೂಲಕ ಕೆಳಗೆ ಬೆಳೆದು, ಒಂದು ಗಂಡು ಕೋಶ ಅಂಡಕದಲ್ಲಿನ ಅಂಡಾಣುವಿನೊಂದಿಗೆ ಸೇರುತ್ತದೆ: ನಿಷೇಚನ. ಅಂಡಕ ಬೀಜವಾಗುತ್ತದೆ, ಅಂಡಾಶಯ ಫಲವಾಗುತ್ತದೆ.",
  "c.anther":"ಪರಾಗಕೋಶ","c.stigma":"ಶಲಾಕಾಗ್ರ","c.style":"ಶಲಾಕೆ","c.ovary":"ಅಂಡಾಶಯ","c.ovule":"ಅಂಡಕ","c.tube":"ಪರಾಗನಳಿಕೆ","c.tassel":"ಗಂಡು ಹೂಗೊಂಚಲು","c.silk":"ರೇಷ್ಮೆ ಎಳೆ (ಶಲಾಕಾಗ್ರ)","c.kernel":"ಕಾಳು (ಅಂಡಕ)","c.fert":"ನಿಷೇಚಿತ",
  "c.grid":"{n} {flw}","c.per":"ಒಂದು ಗುರುತು = {v} ಹೂವುಗಳು",
  "r.k":"{k} {unit} ಉಂಟಾಗಬಹುದು","r.u":"{u} ಪರಾಗಸ್ಪರ್ಶವಾಗಿಲ್ಲ",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} {flw}, ಅವುಗಳಲ್ಲಿ {pc} % ಪರಾಗಸ್ಪರ್ಶ ಪಡೆಯುತ್ತವೆ. ಸುಮಾರು ಎಷ್ಟು {unit} ಉಂಟಾಗಬಹುದು?","a1":"ಸುಮಾರು {k} {unit}",
  "q2":"ಒಂದು ಮೆಕ್ಕೆಜೋಳದ ತೆನೆಯಲ್ಲಿ {n} ರೇಷ್ಮೆ ಎಳೆಗಳಿವೆ, {k} ಕಾಳುಗಳು ಉಂಟಾಗುತ್ತವೆ. ಎಷ್ಟು ಶೇಕಡಾ ಎಳೆಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶವಾಯಿತು?",
  "q3":"ಒಬ್ಬ ರೈತ ದಿನಕ್ಕೆ {f} ವೆನಿಲಾ ಹೂವುಗಳಿಗೆ {d} ದಿನ ಕೈಯಿಂದ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುತ್ತಾಳೆ; ಅವುಗಳಲ್ಲಿ {pc} % ಕಾಯಿ ಬಿಡುತ್ತವೆ. ಎಷ್ಟು ಕಾಯಿಗಳು ಉಂಟಾಗುತ್ತವೆ?","a3":"{k} ಕಾಯಿಗಳು",
  "q4":"ಸೂರ್ಯಕಾಂತಿಯ ತಲೆಯಲ್ಲಿ {n} ಪುಷ್ಪಕಗಳಿವೆ, ಅವುಗಳಲ್ಲಿ {u} ಪರಾಗಸ್ಪರ್ಶ ಪಡೆಯಲಿಲ್ಲ. ಎಷ್ಟು ಬೀಜಗಳು ಉಂಟಾಗುತ್ತವೆ, ಅದು ಎಷ್ಟು ಶೇಕಡಾ?","a4":"{k} ಬೀಜಗಳು ({p} %)"
 }
},
kw:{
  en:{law:["pollination","pollinate","pollinated","pollen","stigma","anther","ovule","pollen tube","fertilisation","fertilization","self-pollination","cross-pollination"],
    ex:{sunflower:["sunflower","bees","honeybee"],maize:["maize","corn cob","sweetcorn","tassel","silks","wind-pollinat","wind pollinat"],mango:["mango","orchard","panicle"],vanilla:["vanilla","hand-pollinat","hand pollinat","by hand","orchid"],disperse:["seed dispersal","dispersal of seeds","seeds spread","seeds travel","dandelion","maple seed"]},
    pb:["seed dispersal","dispersal of seeds","pollinat","pollen tube","stigma","anther","ovule"]},
  es:{law:["polinización","polinizar","polinizad","polen","estigma","antera","óvulo","tubo polínico","fecundación"],
    ex:{sunflower:["girasol","abejas"],maize:["maíz","mazorca","sedas","por el viento"],mango:["mango","huerto"],vanilla:["vainilla","a mano","orquídea"],disperse:["dispersión de semillas","semillas se dispersan","diente de león"]},
    pb:["dispersión de semillas","semillas se dispersan","polinizaci","poliniza","tubo polínico","estigma","antera"]},
  hi:{law:["परागण","परागित","परागकण","वर्तिकाग्र","परागकोश","बीजांड","पराग नलिका","निषेचन"],
    ex:{sunflower:["सूरजमुखी","मधुमक्खी"],maize:["मक्का","भुट्टा","भुट्टे","हवा से"],mango:["आम का बाग","आम के बाग","आम के पेड़","आम के फूल","आम के बौर","बौर"],vanilla:["वनीला","हाथ से"],disperse:["बीज प्रकीर्णन","बीजों का प्रकीर्णन","बीजों का फैलाव"]},
    pb:["बीज प्रकीर्णन","बीजों का प्रकीर्णन","परागण","परागित","वर्तिकाग्र","परागकोश","पराग नलिका"]},
  te:{law:["పరాగసంపర్క","పరాగ సంపర్క","పుప్పొడి","కీలాగ్ర","పరాగకోశ","పరాగ నాళ","ఫలదీకరణ"],
    ex:{sunflower:["పొద్దుతిరుగుడు","తేనెటీగ"],maize:["మొక్కజొన్న","కంకి","గాలి ద్వారా"],mango:["మామిడి"],vanilla:["వెనీలా","చేతితో"],disperse:["విత్తన వ్యాప్తి","విత్తనాల వ్యాప్తి","విత్తనాల వికీర్ణ"]},
    pb:["విత్తన వ్యాప్తి","విత్తనాల వ్యాప్తి","పరాగసంపర్క","పరాగ సంపర్క","కీలాగ్ర","పరాగకోశ","పరాగ నాళ"]},
  ta:{law:["மகரந்தச் சேர்க்கை","மகரந்த சேர்க்கை","மகரந்தம்","சூலகமுடி","மகரந்தப்பை","மகரந்தக் குழாய்","கருவுறுதல்"],
    ex:{sunflower:["சூரியகாந்தி","தேனீ"],maize:["மக்காச்சோள","காற்றால்"],mango:["மாந்தோப்பு","மாம்பூ","மாமர","மாம்பழ"],vanilla:["வெனிலா","கையால்"],disperse:["விதை பரவல்","விதைப் பரவல்","விதைகள் பரவு"]},
    pb:["விதை பரவல்","விதைப் பரவல்","மகரந்தச் சேர்க்கை","மகரந்த சேர்க்கை","சூலகமுடி","மகரந்தப்பை","மகரந்தக் குழாய்"]},
  kn:{law:["ಪರಾಗಸ್ಪರ್ಶ","ಪರಾಗ ಸ್ಪರ್ಶ","ಪರಾಗರೇಣು","ಶಲಾಕಾಗ್ರ","ಪರಾಗಕೋಶ","ಪರಾಗನಳಿಕೆ","ನಿಷೇಚನ"],
    ex:{sunflower:["ಸೂರ್ಯಕಾಂತಿ","ಜೇನುನೊಣ"],maize:["ಮೆಕ್ಕೆಜೋಳ","ತೆನೆ","ಗಾಳಿಯಿಂದ"],mango:["ಮಾವಿನ"],vanilla:["ವೆನಿಲಾ","ಕೈಯಿಂದ"],disperse:["ಬೀಜ ಪ್ರಸರಣ","ಬೀಜಗಳ ಪ್ರಸರಣ"]},
    pb:["ಬೀಜ ಪ್ರಸರಣ","ಬೀಜಗಳ ಪ್ರಸರಣ","ಪರಾಗಸ್ಪರ್ಶ","ಪರಾಗ ಸ್ಪರ್ಶ","ಶಲಾಕಾಗ್ರ","ಪರಾಗಕೋಶ","ಪರಾಗನಳಿಕೆ"]}
}
});
})(window.TB);
