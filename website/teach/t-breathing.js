// Breathing & the Lungs — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,arrow,pick}=TB;
const ID='breathing', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const DEAD=150;   // mL of each breath that stays in the nose, windpipe and bronchi (dead space): it never reaches the air sacs
// lung fill 0…1 during one breath: breathe in for 40 % of the cycle, breathe out for 60 %
const fill=ph=>ph<0.4?0.5-0.5*Math.cos(Math.PI*ph/0.4):0.5+0.5*Math.cos(Math.PI*(ph-0.4)/0.6);
const MD=['🫁','📊','📈'], mi=p=>Math.max(0,MD.indexOf(p.md));
const RV=1200, ERV=1100, SAT=(po,P50)=>{ const a=Math.pow(Math.max(po,0),2.7); return 100*a/(a+Math.pow(P50,2.7)); };   // O₂–haemoglobin dissociation (sigmoid)
TB.topic({
id:ID, subj:'bio', ord:12, short:'MV = TV × f',
hint:[],
route:[{kw:'lung',s:6},{kw:'volw',s:10},{kw:'dcw',s:20}],   // lungs, tidal volume, breaths per minute, diaphragm: beats "breathing" words of cell respiration (diver)
formula:'MV = TV × f',
params:{ md:{l:'p.md',choice:MD}, tv:{l:'p.tv',u:'mL',min:300,max:3000,step:10}, f:{l:'p.f',u:'',min:4,max:60,step:1}, alt:{l:'p.alt',u:'m',min:0,max:6000,step:50} },
examples:[
  {id:'class',set:{md:'🫁',tv:500,f:12,alt:0}},
  {id:'stairs',set:{md:'🫁',tv:1500,f:30,alt:0}},
  {id:'yoga',set:{md:'🫁',tv:1500,f:5,alt:0}},
  {id:'trek',set:{md:'🫁',tv:800,f:20,alt:3500}}
],
calc(p){ const mv=p.tv*p.f/1000, av=Math.max(0,p.tv-DEAD)*p.f/1000, pr=Math.exp(-p.alt/8400), o2=mv*0.21*pr;
  const irv=Math.max(0,3500-p.tv), vc=p.tv+irv+ERV, pa=Math.max(20,(760*pr-47)*0.2095-50);
  return {mv,av,pr,o2,per:60/p.f,share:Math.max(0,p.tv-DEAD)/p.tv*100,m:mi(p),irv,vc,tlc:vc+RV,pa,sa:SAT(pa,26.8),st:SAT(40,26.8)}; },
vals(p,r){ return [[tx('p.tv'),fmt(p.tv)+' mL'],[tx('p.f'),fmt(p.f)+' '+tx('u.bpm')],[tx('v.mv'),fmt(r.mv,2)+' '+tx('u.lpm')],[tx('v.av'),fmt(r.av,2)+' '+tx('u.lpm')],
  [tx('p.alt'),fmt(p.alt)+' m'],[tx('v.o2'),fmt(r.o2,2)+' '+tx('u.lpm')],[tx('v.per'),fmt(r.per,1)+' s'],[tx('v.vc'),fmt(r.vc)+' mL'],[tx('v.pa'),fmt(r.pa,0)+' '+tx('u.mm')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], tv=fmt(p.tv), f=fmt(p.f), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={tv,f,ml:fmt(p.tv*p.f),mv:fmt(r.mv,2),uml:fmt(Math.max(0,p.tv-DEAD)*p.f),av:fmt(r.av,2),alt:fmt(p.alt),pc:fmt(r.pr*100,0),o2:fmt(r.o2,2)};
  out.push(S(['class','stairs','yoga','trek'].includes(ex.id)?'i.'+ex.id:'i.now',v));
  out.push(S('idea'));
  out.push(S('mv',v));
  out.push(S(ex.id==='yoga'?'useYoga':'use',v));
  out.push(p.alt>0?S('alt',v)+(ex.id==='trek'?' '+S('doc'):''):S('sea',v));
  out.push(S(r.m?'tryV':'try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{tv:fmt(p.tv),f:fmt(p.f),mv:fmt(r.mv,2)}),tx('t2',{tv:fmt(p.tv),a:fmt(p.tv-DEAD),s:fmt(r.share,0),av:fmt(r.av,2)}),
  tx('t3.'+ex.id),tx('t4',{h:fmt(p.alt),k:fmt(r.pr*100,0),o:fmt(r.o2,2)}),
  tx('t5.'+r.m,{tv:fmt(p.tv),irv:fmt(r.irv),vc:fmt(r.vc),tlc:fmt(r.tlc),pa:fmt(r.pa,0),sa:fmt(r.sa,0),st:fmt(r.st,0)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, per=r.per, ph=fin?0.4:(t%per)/per, k=fill(ph), inh=ph<0.4, s=clamp(p.tv/3000,0.1,1);
  // ---- left: where the breathing happens
  c.save(); rr(c,8,60,300,450,14); c.clip();
  if(id==='trek'){ c.fillStyle='#90caf9'; c.fillRect(8,60,300,450); c.fillStyle='#78909c'; c.beginPath(); c.moveTo(8,420); c.lineTo(110,170); c.lineTo(170,260); c.lineTo(230,140); c.lineTo(308,330); c.lineTo(308,510); c.lineTo(8,510); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(110,170); c.lineTo(132,222); c.lineTo(95,206); c.fill(); c.beginPath(); c.moveTo(230,140); c.lineTo(256,200); c.lineTo(212,186); c.fill();
    c.fillStyle='#eceff1'; c.fillRect(8,460,300,50); person(c,150,462,1,'#ff7043'); c.fillStyle='#5d4037'; rr(c,128,385,16,30,4); c.fill();
    c.strokeStyle='#5d4037'; c.lineWidth=3; c.beginPath(); c.moveTo(250,460); c.lineTo(250,380); c.stroke(); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(250,380); c.lineTo(250+24+4*Math.sin(t*5),390); c.lineTo(250,400); c.fill(); }
  else if(id==='stairs'){ c.fillStyle='#d7ccc8'; c.fillRect(8,60,300,450); c.fillStyle='#8d6e63'; for(let i=0;i<7;i++) c.fillRect(8+i*44,470-i*50,320-i*44,50);
    const st=fin?3:Math.floor(t*1.5)%6; person(c,40+st*44,420-st*50,0.9,'#42a5f5'); }
  else if(id==='yoga'){ c.fillStyle='#fff3e0'; c.fillRect(8,60,300,450); c.fillStyle='#ffca28'; c.beginPath(); c.arc(250,120,30,0,7); c.fill();
    c.fillStyle='#26a69a'; rr(c,40,440,240,18,6); c.fill(); c.strokeStyle='#8d6e63'; c.fillStyle='#8d6e63'; c.lineWidth=7; c.lineCap='round';
    const ch=6*k; c.beginPath(); c.arc(160,320-ch,17,0,7); c.fill(); c.beginPath(); c.moveTo(160,340-ch); c.lineTo(160,410); c.moveTo(110,438); c.lineTo(160,410); c.lineTo(210,438); c.moveTo(160,360-ch); c.lineTo(120,410); c.moveTo(160,360-ch); c.lineTo(200,410); c.stroke(); }
  else { c.fillStyle='#e8eaf6'; c.fillRect(8,60,300,450); c.fillStyle='#2e5d3a'; c.fillRect(40,100,240,110); c.strokeStyle='#e8f5e9'; c.lineWidth=2; c.beginPath(); c.moveTo(60,140); c.lineTo(170,140); c.moveTo(60,170); c.lineTo(220,170); c.stroke();
    c.fillStyle='#a1887f'; c.fillRect(70,380,180,14); c.fillRect(85,394,10,90); c.fillRect(225,394,10,90); person(c,160,480,1.05,'#5c6bc0'); }
  c.restore();
  label(c,tx('c.alt',{a:fmt(p.alt)}),158,36,id==='trek'?THEME.gold:THEME.ink,15);
  // ---- middle: windpipe, lungs and diaphragm (bigger breath = bigger swing)
  const cx=470, sw=10+34*s;   // sw = how far the lungs grow on a full breath
  c.fillStyle=THEME.panel; rr(c,330,60,280,450,40); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
  c.fillStyle='#ffcdd2'; c.strokeStyle='#c62828'; c.lineWidth=2;
  for(const sd of [-1,1]){ c.beginPath(); c.ellipse(cx+sd*(62+sw*k*0.35),300,48+sw*k*0.45,95+sw*k*0.5,0,0,7); c.fill(); c.stroke(); }
  c.strokeStyle='#b0bec5'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(cx,80); c.lineTo(cx,205); c.moveTo(cx,205); c.lineTo(cx-45,240); c.moveTo(cx,205); c.lineTo(cx+45,240); c.stroke();
  c.strokeStyle='#ec407a'; c.lineWidth=3; for(let i=0;i<10;i++){ const a=i*0.63, sd=i%2?1:-1; c.beginPath(); c.arc(cx+sd*(60+(i*13)%40),260+(i*23)%100,5+3*k,0,7); c.stroke(); }
  const dy=8+18*s*k; c.strokeStyle='#ef6c00'; c.lineWidth=7; c.beginPath(); c.moveTo(345,440); c.quadraticCurveTo(cx,360+dy*2,595,440); c.stroke();
  arrow(c,cx+115,392,cx+115,392+(inh?1:-1)*(10+dy),'#ef6c00','',4);
  if(!fin){ c.fillStyle=THEME.vel; for(let i=0;i<7;i++){ const y=84+(((i/7)+(inh?1:-1)*t*0.9)%1+1)%1*115; c.beginPath(); c.arc(cx+(i%2?3:-3),y,4,0,7); c.fill(); } }
  label(c,inh?tx('c.in'):tx('c.out'),cx,36,inh?THEME.good:THEME.fric,16);
  label(c,tx('c.lungs'),cx,425-120,THEME.ink,14); label(c,tx('c.dia'),cx,480,'#ef6c00',14); label(c,tx('c.trachea'),cx,140,THEME.muted,13);
  // ---- right: the numbers and a volume–time trace (spirometer)
  readout(c,['MV = TV × f',`${fmt(p.tv)} mL × ${fmt(p.f)}`,`= ${fmt(r.mv,2)} ${tx('u.lpm')}`,tx('c.o2',{o:fmt(r.o2,2)})],640,20);
  const gx=670, gw=270, gt=250, gh=200, gb=gt+gh, span=12, vmax=3000;
  c.fillStyle=THEME.panel; rr(c,630,gt-30,320,gh+70,12); c.fill();
  if(r.m===1){ // lung volumes and capacities: one stacked bar, live tidal volume
    const top=6000, Y=v=>gb-gh*v/top, bx=700, bw=70, segs=[[RV,'#78909c','c.rv'],[ERV,'#4fc3f7','c.erv'],[p.tv,THEME.gold,'c.tvb'],[r.irv,'#81c784','c.irv']]; let v0=0;
    segs.forEach(([v,col,k])=>{ c.fillStyle=col; c.fillRect(bx,Y(v0+v),bw,Y(v0)-Y(v0+v)); if(v>0) label(c,tx(k,{v:fmt(v)}),bx+bw+70,(Y(v0)+Y(v0+v))/2,THEME.ink,11); v0+=v; });
    const wv=fin?0:Math.sin(t*2)*0.5+0.5; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(bx-6,Y(RV+ERV+p.tv*wv)); c.lineTo(bx+bw+6,Y(RV+ERV+p.tv*wv)); c.stroke();
    const brk=(a,b,x,k,lx)=>{ c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(x+6,Y(a)); c.lineTo(x,Y(a)); c.lineTo(x,Y(b)); c.lineTo(x+6,Y(b)); c.stroke(); label(c,tx(k,{v:fmt(b-a)}),lx,gt-14,THEME.force,11); };
    brk(RV,r.tlc,688,'c.vc',720); brk(0,r.tlc,650,'c.tlc',860);
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(tx('c.vol'),790,gb+22,300); return; }
  if(r.m===2){ // O₂–haemoglobin dissociation curve (normal and shifted right), alveoli and tissue points
    const X=po=>gx+gw*po/110, Y=sa=>gb-gh*sa/100, sh=fin?1:0.5+0.5*Math.sin(t*0.9);
    c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=25;v<=100;v+=25){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); }
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
    c.strokeStyle='rgba(239,83,80,0.85)'; c.setLineDash([6,4]); c.lineWidth=2.5; c.beginPath(); for(let po=0;po<=110;po+=2){ const y=Y(SAT(po,26.8+6*sh)); po?c.lineTo(X(po),y):c.moveTo(X(po),y); } c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let po=0;po<=110;po+=2){ const y=Y(SAT(po,26.8)); po?c.lineTo(X(po),y):c.moveTo(X(po),y); } c.stroke();
    c.fillStyle=THEME.good; c.beginPath(); c.arc(X(Math.min(r.pa,110)),Y(r.sa),6,0,7); c.fill(); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(40),Y(r.st),6,0,7); c.fill();
    label(c,tx('c.alv',{p:fmt(r.pa,0),s:fmt(r.sa,0)}),Math.min(X(r.pa),900),Y(r.sa)-16,THEME.good,11); label(c,tx('c.tis',{s:fmt(r.st,0)}),X(40)+40,Y(r.st)+22,THEME.force,11);
    label(c,tx('c.bohr'),gx+gw-60,gb-28,'#ef5350',11);
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; [0,50,100].forEach(v=>c.fillText(v+'%',gx-4,Y(v)+4));
    c.textAlign='center'; c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.po2'),gx+gw/2,gb+18,gw); c.fillText(tx('c.sat'),gx+gw/2,gt-14,gw); return; }
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=500;v<=vmax;v+=500){ const y=gb-gh*v/vmax; c.beginPath(); c.moveTo(gx,y); c.lineTo(gx+gw,y); c.stroke(); }
  const t0=fin?0:t-span; c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath();
  for(let i=0;i<=gw;i+=2){ const tau=t0+span*i/gw; if(!fin&&tau>t) break; const y=gb-gh*p.tv*fill(((tau%per)+per)%per/per)/vmax; i?c.lineTo(gx+i,y):c.moveTo(gx,y); } c.stroke();
  const yt=gb-gh*p.tv/vmax; c.setLineDash([5,4]); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(gx,yt); c.lineTo(gx+gw,yt); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; [0,1000,2000,3000].forEach(v=>c.fillText(fmt(v),gx-4,gb-gh*v/vmax+4));
  c.textAlign='center'; c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.time',{s:span}),gx+gw/2,gb+18,gw);
  label(c,tx('c.tv',{v:fmt(p.tv)}),gx+gw/2,Math.max(gt-12,yt-14),THEME.gold,13);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{tv:fmt(p.tv),f:fmt(p.f)}),steps:[tx('s1a',{tv:fmt(p.tv),f:fmt(p.f),mv:fmt(r.mv,2)}),tx('s1b',{tv:fmt(p.tv),a:fmt(p.tv-DEAD),f:fmt(p.f),av:fmt(r.av,2)})],ans:tx('a1',{mv:fmt(r.mv,2),av:fmt(r.av,2)})};
  const n=pick([6,7,8,9,10]), tv=pick([400,450,500,600]), f=n*2, mv=fmt(tv*f/1000,2);
  const q2={q:tx('q2',{n,tv}),steps:[tx('s2a',{n,f}),tx('s2b',{tv,f,mv})],ans:tx('a2',{mv})};
  const [m3,f3]=pick([[30,20],[36,24],[48,30],[60,24],[45,30]]), tv3=fmt(m3/f3*1000);
  const q3={q:tx('q3',{m:m3,f:f3}),steps:[tx('s3a'),`${m3} L ÷ ${f3} = ${fmt(m3/f3,2)} L = ${tv3} mL`],ans:tx('a3',{tv:tv3})};
  const tv4=pick([350,450,550,650]), f4=pick([10,12,15,20]), a4=tv4-DEAD, av4=fmt(a4*f4/1000,2);
  const q4={q:tx('q4',{tv:tv4,f:f4}),steps:[tx('s4a',{tv:tv4,a:a4}),`${a4} mL × ${f4} = ${fmt(a4*f4)} mL = ${av4} L`],ans:tx('a4',{av:av4})};
  const t5=pick([400,500,600]), i5=pick([2500,2800,3000]), e5=pick([1000,1100,1200]), r5=pick([1100,1200]);
  const q5={q:tx('q5',{tv:t5,irv:i5,erv:e5,rv:r5}),steps:[tx('s5a',{e:e5,t:t5,i:i5,vc:e5+t5+i5}),tx('s5b',{vc:e5+t5+i5,r:r5,tlc:e5+t5+i5+r5})],ans:tx('a5',{vc:e5+t5+i5,tlc:e5+t5+i5+r5})};
  const P6=pick([760,700,600,500,380]);
  const q6={q:tx('q6',{P:P6}),steps:[tx('s6a'),`pO₂ = 0.21 × ${P6} = ${fmt(0.21*P6,0)}`],ans:tx('a6',{x:fmt(0.21*P6,0)})};
  const co=pick([5,6,8,10,15]);
  const q7={q:tx('q7',{co}),steps:[tx('s7a'),`${co} L × 50 mL = ${co*50} mL`],ans:tx('a7',{x:co*50})};
  const d8=pick([0,1,2]);
  const q8={q:tx('q8',{s:tx('ds.'+d8)}),steps:[tx('s8a'),tx('da.'+d8)],ans:tx('da.'+d8)};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase();
  if(x.has(q,x.KW.volw||[])) setP('md',MD[1],tx('m.1')); else if(x.has(q,x.KW.dcw||[])) setP('md',MD[2],tx('m.2'));
  let fSet=false; const bare=[];
  nums.forEach(n=>{
    if(n.kind==='volume'){ const ml=n.v*n.f; if(ml>=100&&ml<=4000){ setP('tv',ml); n.kind='used'; } return; }
    if(n.kind==='length'&&n.f===1&&n.v>=0&&n.v<=9000){ setP('alt',n.v); n.kind='used'; return; }
    if(n.kind) return;
    const a=aft(n).slice(0,24);
    if(x.has(a,x.KW.brw)){ setP('f',n.v); fSet=true; n.kind='used'; }
    else bare.push(n); });
  if(!fSet){ const b=bare.filter(n=>n.v>=4&&n.v<=60); if(b.length===1){ setP('f',b[0].v); b[0].kind='used'; } } },
tests:[
  ["en","lung volumes in class: tidal volume 500 mL, vital capacity and residual volume","class",{"md":"📊","tv":500}],
  ["en","oxygen dissociation curve on a trek at 3500 m","trek",{"md":"📈","alt":3500}],
  ["es","volúmenes pulmonares en clase: volumen corriente 500 mL y capacidad vital","class",{"md":"📊","tv":500}],
  ["hi","ट्रेक पर 3500 मीटर ऊँचाई: ऑक्सीजन वियोजन वक्र","trek",{"md":"📈","alt":3500}],
  ["te","తరగతిలో ఊపిరితిత్తుల ఘనపరిమాణాలు: జీవ సామర్థ్యం, 500 మి.లీ","class",{"md":"📊","tv":500}],
  ["ta","மலையேற்றத்தில் 3500 மீட்டர்: ஆக்சிஜன் பிரிகை வளைவு","trek",{"md":"📈","alt":3500}],
  ["kn","ತರಗತಿಯಲ್ಲಿ ಶ್ವಾಸಕೋಶದ ಗಾತ್ರಗಳು: ಜೀವ ಧಾರಣಶಕ್ತಿ, 500 ಮಿ.ಲೀ","class",{"md":"📊","tv":500}],
  ["en","resting in class: tidal volume 500 mL, 12 breaths per minute","class",{"tv":500,"f":12,"alt":0}],
  ["en","lungs after climbing stairs: 30 breaths a minute, 1.5 L per breath","stairs",{"tv":1500,"f":30,"alt":0}],
  ["en","yoga pranayama: slow deep breaths, 5 breaths per minute, 1500 mL each","yoga",{"tv":1500,"f":5,"alt":0}],
  ["en","high altitude trek at 3500 m: 20 breaths per minute, tidal volume 800 mL","trek",{"tv":800,"f":20,"alt":3500}],
  ["es","en clase, sentado: volumen corriente 500 mL, 12 respiraciones por minuto","class",{"tv":500,"f":12,"alt":0}],
  ["es","pulmones al subir escaleras: 30 respiraciones por minuto, 1500 mL","stairs",{"tv":1500,"f":30,"alt":0}],
  ["hi","कक्षा में बैठे हुए: ज्वारीय आयतन 500 मिलीलीटर, 12 साँसें प्रति मिनट","class",{"tv":500,"f":12,"alt":0}],
  ["hi","प्राणायाम योग: फेफड़े 1500 मिलीलीटर, 5 साँसें प्रति मिनट","yoga",{"tv":1500,"f":5,"alt":0}],
  ["te","ఎత్తైన పర్వతారోహణ 3500 మీటర్ల ఎత్తులో: నిమిషానికి 20 శ్వాసలు, 800 మి.లీ","trek",{"tv":800,"f":20,"alt":3500}],
  ["te","మెట్లు ఎక్కిన తర్వాత ఊపిరితిత్తులు: నిమిషానికి 30 శ్వాసలు, 1500 మి.లీ","stairs",{"tv":1500,"f":30,"alt":0}],
  ["ta","யோகா பிராணாயாமம்: நிமிடத்துக்கு 5 மூச்சு, 1500 மி.லி","yoga",{"tv":1500,"f":5,"alt":0}],
  ["ta","வகுப்பறையில் ஓய்வாக நுரையீரல்: 500 மி.லி, நிமிடத்துக்கு 12 மூச்சு","class",{"tv":500,"f":12,"alt":0}],
  ["kn","ಮೆಟ್ಟಿಲು ಹತ್ತಿದ ನಂತರ ಶ್ವಾಸಕೋಶ: ನಿಮಿಷಕ್ಕೆ 30 ಉಸಿರು, 1500 ಮಿ.ಲೀ","stairs",{"tv":1500,"f":30,"alt":0}],
  ["kn","ಎತ್ತರದ ಚಾರಣ 3500 ಮೀಟರ್ ಎತ್ತರದಲ್ಲಿ: ನಿಮಿಷಕ್ಕೆ 20 ಉಸಿರು, 800 ಮಿ.ಲೀ","trek",{"tv":800,"f":20,"alt":3500}]
],
i18n:{
 en:{
  "sw.i.class":"Sitting still in class, you take {f} breaths a minute, each one {tv} mL (millilitres).","sw.i.stairs":"Just after running up the stairs, you take {f} breaths a minute, each one {tv} mL (millilitres).","sw.i.yoga":"Doing slow yoga breathing, you take {f} breaths a minute, each one {tv} mL (millilitres).","sw.i.trek":"Walking on a mountain trek, you take {f} breaths a minute, each one {tv} mL (millilitres).","sw.i.now":"Right now, you take {f} breaths a minute, each one {tv} mL (millilitres).","sw.idea":"When you <b>breathe in</b>, the diaphragm (a muscle under the lungs) moves down and air rushes in. Only air that reaches the tiny <b>air sacs</b> deep in the lungs passes oxygen to the blood.","sw.mv":"Air per minute: {tv} × {f} = {ml} mL = <b>{mv} L</b> (1 L = 1000 mL).","sw.use":"About 150 mL of each breath stays in the windpipe. So ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> a minute is useful.","sw.useYoga":"About 150 mL of each breath stays in the windpipe. So ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> a minute is useful: slow, deep breaths waste less.","sw.alt":"At {alt} m up the air is thinner: each breath has {pc} % of the oxygen it has at sea level, so you get about {o2} L of oxygen a minute.","sw.doc":"If a headache or breathlessness gets worse, go down and see a doctor.","sw.sea":"Air is about one fifth oxygen, so you breathe in about {o2} L of oxygen a minute.","sw.tryV":"Try it: switch the view to 🫁 to watch the lungs fill and empty.","sw.try":"Try it: raise the height slider and watch the oxygen per minute fall.",
  "s5a":"VC = ERV + TV + IRV = {e} + {t} + {i} = {vc} mL","s5b":"TLC = VC + RV = {vc} + {r} = {tlc} mL",
  "p.md":"view","m.0":"breathing and lungs","m.1":"lung volumes and capacities","m.2":"oxygen transport: dissociation curve","v.vc":"vital capacity","v.pa":"pO₂ in the air sacs","u.mm":"mmHg","c.rv":"RV {v} mL","c.erv":"ERV {v} mL","c.tvb":"TV {v} mL","c.irv":"IRV {v} mL","c.vc":"VC {v} mL","c.tlc":"TLC {v} mL","c.vol":"volumes in mL (adult)","c.alv":"air sacs: {p} mmHg, {s}%","c.tis":"tissues: 40 mmHg, {s}%","c.bohr":"Bohr shift: more CO₂, H⁺, heat","c.po2":"pO₂ (mmHg)","c.sat":"% saturation of haemoglobin","t5.0":"Respiratory organs differ: body surface (sponges, flatworms, earthworm skin), tracheae (insects), gills (fish, tadpoles), lungs (frogs, reptiles, birds, mammals). Human path: nostrils → pharynx → larynx → trachea → bronchi → bronchioles → alveoli. Breathing in: the diaphragm and external intercostal muscles contract, the chest gets bigger, and air flows in.","t5.1":"Tidal volume TV = {tv} mL, inspiratory reserve IRV = {irv} mL, expiratory reserve ERV = 1100 mL, residual volume RV = 1200 mL. Vital capacity VC = ERV + TV + IRV = {vc} mL; total lung capacity TLC = VC + RV = {tlc} mL. A deeper tidal breath uses up the inspiratory reserve.","t5.2":"In the air sacs pO₂ is about {pa} mmHg here, so haemoglobin is {sa}% saturated; in the tissues (40 mmHg) it is about {st}% — the difference is given to the cells. More CO₂, H⁺ and heat in working muscles shift the curve to the right (Bohr effect), so even more O₂ is released.","t6":"Gases diffuse from high to low partial pressure: O₂ 104 → 40 mmHg (alveoli → tissues), CO₂ 45 → 40 mmHg (tissues → alveoli). CO₂ is 20–25 times more soluble, so it diffuses quickly. Transport: about 97% of O₂ as oxyhaemoglobin; CO₂ 20–25% as carbamino-haemoglobin, about 70% as bicarbonate (carbonic anhydrase), 7% dissolved in plasma.","t7":"The respiratory rhythm centre in the medulla sets breathing, the pneumotaxic centre in the pons adjusts it, and a chemosensitive area reacts to more CO₂ and H⁺. Disorders (see a doctor): asthma (bronchi narrow, wheezing), emphysema (alveolar walls damaged, often by smoking), occupational lung diseases (stone or mine dust — masks protect workers).","q5":"A spirometer shows TV = {tv} mL, IRV = {irv} mL, ERV = {erv} mL and RV = {rv} mL. Find the vital capacity and the total lung capacity.","a5":"VC = {vc} mL, TLC = {tlc} mL","q6":"The air pressure is {P} mmHg and air is 21% oxygen. What is the partial pressure of oxygen?","s6a":"Partial pressure = fraction of the gas × total pressure","a6":"about {x} mmHg","q7":"Each litre of blood unloads about 50 mL of O₂ in the tissues. The heart pumps {co} L of blood per minute. How much O₂ reaches the cells each minute?","s7a":"O₂ given per minute = litres pumped × 50 mL","a7":"{x} mL of O₂ per minute","q8":"Which lung disorder fits: {s}?","s8a":"Ask: is the problem in the air tubes, in the alveoli, or caused by dust at work?","ds.0":"bronchi narrow and the person wheezes, often set off by dust or pollen","ds.1":"alveolar walls are damaged, mainly by long-term smoking, so the gas-exchange area falls","ds.2":"years of breathing stone dust at work cause lung fibrosis","da.0":"asthma","da.1":"emphysema","da.2":"an occupational lung disease (e.g. silicosis)",
  "name":"Breathing & the Lungs",
  "fsub":"air breathed each minute (minute volume) = tidal volume (air per breath) × breathing rate",
  "idea":"The diaphragm moves down and the ribs move out: the chest gets bigger and air rushes into the lungs. Only the air that reaches the tiny air sacs (alveoli) can swap oxygen for carbon dioxide.",
  "p.tv":"tidal volume (air per breath)","p.f":"breathing rate (breaths/min)","p.alt":"height above sea level",
  "ex.class":"🪑 Resting in class","ex.stairs":"🏃 After climbing stairs","ex.yoga":"🧘 Yoga breathing","ex.trek":"🏔️ High-altitude trek",
  "v.mv":"minute volume","v.av":"reaches the air sacs","v.o2":"oxygen breathed in","v.per":"time for one breath",
  "u.lpm":"L/min","u.bpm":"breaths/min",
  "c.alt":"{a} m above sea level","c.in":"breathing in","c.out":"breathing out","c.lungs":"lungs","c.dia":"diaphragm","c.trachea":"windpipe","c.o2":"O₂ in: {o} L/min","c.time":"last {s} s","c.tv":"tidal volume {v} mL",
  "t1":"Each breath moves {tv} mL; {f} breaths a minute → {mv} L of air per minute.",
  "t2":"About 150 mL of each breath stays in the windpipe. So {a} of {tv} mL ({s} %) reaches the air sacs: {av} L/min.",
  "t3.class":"Ask: count your breaths for 30 s while sitting still and double it. Is it close to 12?",
  "t3.stairs":"Working muscles need more oxygen: we breathe faster AND deeper. Both numbers go up.",
  "t3.yoga":"Slow, deep breaths waste less air in the windpipe: more of each breath reaches the air sacs.",
  "t3.trek":"High up, the air is thinner. Trekkers climb slowly so the body can get used to it; if a headache or breathlessness gets worse, go down and see a doctor.",
  "t4":"At {h} m each breath holds about {k} % of the oxygen it holds at sea level → about {o} L of oxygen breathed in per minute.",
  "q1":"On the board: tidal volume {tv} mL, {f} breaths per minute. Find the minute volume and the air that reaches the air sacs (150 mL stays in the windpipe).",
  "s1a":"Minute volume = {tv} mL × {f} = {mv} L per minute",
  "s1b":"Air to the air sacs = ({tv} − 150) mL × {f} = {a} mL × {f} = {av} L per minute",
  "a1":"{mv} L per minute; {av} L per minute reaches the air sacs",
  "q2":"A student counts {n} breaths in 30 seconds. Each breath is {tv} mL. What is the minute volume?",
  "s2a":"Breathing rate = {n} × 2 = {f} breaths per minute",
  "s2b":"Minute volume = {tv} mL × {f} = {mv} L per minute",
  "a2":"{mv} L per minute",
  "q3":"After a run, a girl breathes {m} L of air per minute at {f} breaths per minute. What is her tidal volume?",
  "s3a":"Tidal volume = minute volume ÷ breathing rate",
  "a3":"{tv} mL per breath",
  "q4":"Each breath is {tv} mL and the rate is {f} breaths per minute. 150 mL of each breath stays in the windpipe. How much air reaches the air sacs each minute?",
  "s4a":"Air reaching the air sacs per breath = {tv} − 150 = {a} mL",
  "a4":"{av} L per minute"
 },
 es:{
  "sw.i.class":"Sentado sin moverte en clase, haces {f} respiraciones por minuto, cada una de {tv} mL (mililitros).","sw.i.stairs":"Justo después de subir corriendo las escaleras, haces {f} respiraciones por minuto, cada una de {tv} mL (mililitros).","sw.i.yoga":"Haciendo respiración lenta de yoga, haces {f} respiraciones por minuto, cada una de {tv} mL (mililitros).","sw.i.trek":"Caminando por la montaña, haces {f} respiraciones por minuto, cada una de {tv} mL (mililitros).","sw.i.now":"Ahora mismo haces {f} respiraciones por minuto, cada una de {tv} mL (mililitros).","sw.idea":"Cuando <b>inspiras</b>, el diafragma (un músculo debajo de los pulmones) baja y el aire entra con fuerza. Solo el aire que llega a los diminutos <b>alvéolos</b>, en lo profundo de los pulmones, pasa oxígeno a la sangre.","sw.mv":"Aire por minuto: {tv} × {f} = {ml} mL = <b>{mv} L</b> (1 L = 1000 mL).","sw.use":"Unos 150 mL de cada respiración se quedan en la tráquea. Así que ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> por minuto son útiles.","sw.useYoga":"Unos 150 mL de cada respiración se quedan en la tráquea. Así que ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> por minuto son útiles: las respiraciones lentas y profundas desperdician menos.","sw.alt":"A {alt} m de altura el aire es más fino: cada respiración tiene el {pc} % del oxígeno que tiene al nivel del mar, así que recibes unos {o2} L de oxígeno por minuto.","sw.doc":"Si el dolor de cabeza o la falta de aire empeoran, baja y ve al médico.","sw.sea":"El aire es más o menos una quinta parte oxígeno, así que inspiras unos {o2} L de oxígeno por minuto.","sw.tryV":"Pruébalo: cambia la vista a 🫁 para ver cómo se llenan y se vacían los pulmones.","sw.try":"Pruébalo: sube el control de altura y mira cómo baja el oxígeno por minuto.",
  "s5a":"CV = VRE + VC + VRI = {e} + {t} + {i} = {vc} mL","s5b":"CPT = CV + VR = {vc} + {r} = {tlc} mL",
  "p.md":"vista","m.0":"respiración y pulmones","m.1":"volúmenes y capacidades pulmonares","m.2":"transporte de oxígeno: curva de disociación","v.vc":"capacidad vital","v.pa":"pO₂ en los alvéolos","u.mm":"mmHg","c.rv":"VR {v} mL","c.erv":"VRE {v} mL","c.tvb":"VC {v} mL","c.irv":"VRI {v} mL","c.vc":"CV {v} mL","c.tlc":"CPT {v} mL","c.vol":"volúmenes en mL (adulto)","c.alv":"alvéolos: {p} mmHg, {s}%","c.tis":"tejidos: 40 mmHg, {s}%","c.bohr":"efecto Bohr: más CO₂, H⁺, calor","c.po2":"pO₂ (mmHg)","c.sat":"% de saturación de la hemoglobina","t5.0":"Los órganos respiratorios varían: superficie del cuerpo (esponjas, gusanos planos, piel de la lombriz), tráqueas (insectos), branquias (peces, renacuajos), pulmones (ranas, reptiles, aves, mamíferos). Vía humana: fosas nasales → faringe → laringe → tráquea → bronquios → bronquiolos → alvéolos. Al inspirar, el diafragma y los intercostales externos se contraen, el tórax crece y entra el aire.","t5.1":"Volumen corriente VC = {tv} mL, volumen de reserva inspiratoria VRI = {irv} mL, de reserva espiratoria VRE = 1100 mL, residual VR = 1200 mL. Capacidad vital CV = VRE + VC + VRI = {vc} mL; capacidad pulmonar total CPT = CV + VR = {tlc} mL. Una respiración más profunda gasta la reserva inspiratoria.","t5.2":"En los alvéolos la pO₂ es de unos {pa} mmHg aquí, así que la hemoglobina está saturada al {sa}%; en los tejidos (40 mmHg), al {st}%: la diferencia se entrega a las células. Más CO₂, H⁺ y calor en los músculos activos desplazan la curva a la derecha (efecto Bohr) y se libera aún más O₂.","t6":"Los gases difunden de mayor a menor presión parcial: O₂ 104 → 40 mmHg (alvéolos → tejidos), CO₂ 45 → 40 mmHg (tejidos → alvéolos). El CO₂ es 20–25 veces más soluble y difunde rápido. Transporte: cerca del 97% del O₂ como oxihemoglobina; CO₂ 20–25% como carbaminohemoglobina, alrededor del 70% como bicarbonato (anhidrasa carbónica), 7% disuelto en el plasma.","t7":"El centro del ritmo respiratorio del bulbo marca la respiración, el centro neumotáxico del puente la ajusta y una zona quimiosensible reacciona al aumento de CO₂ y H⁺. Trastornos (consultar a un médico): asma (bronquios estrechos, silbidos), enfisema (paredes alveolares dañadas, a menudo por fumar), enfermedades pulmonares laborales (polvo de piedra o de minas: las mascarillas protegen).","q5":"Un espirómetro da VC = {tv} mL, VRI = {irv} mL, VRE = {erv} mL y VR = {rv} mL. Halla la capacidad vital y la capacidad pulmonar total.","a5":"CV = {vc} mL, CPT = {tlc} mL","q6":"La presión del aire es {P} mmHg y el aire tiene 21% de oxígeno. ¿Cuál es la presión parcial del oxígeno?","s6a":"Presión parcial = fracción del gas × presión total","a6":"unos {x} mmHg","q7":"Cada litro de sangre entrega unos 50 mL de O₂ en los tejidos. El corazón bombea {co} L de sangre por minuto. ¿Cuánto O₂ llega a las células cada minuto?","s7a":"O₂ entregado por minuto = litros bombeados × 50 mL","a7":"{x} mL de O₂ por minuto","q8":"¿Qué trastorno pulmonar corresponde: {s}?","s8a":"Pregunta: ¿el problema está en los bronquios, en los alvéolos o lo causa el polvo del trabajo?","ds.0":"los bronquios se estrechan y la persona silba al respirar, a menudo por polvo o polen","ds.1":"las paredes alveolares se dañan, sobre todo por fumar muchos años, y baja la superficie de intercambio","ds.2":"años respirando polvo de piedra en el trabajo causan fibrosis pulmonar","da.0":"asma","da.1":"enfisema","da.2":"una enfermedad pulmonar laboral (p. ej. silicosis)",
  "name":"La respiración y los pulmones",
  "fsub":"aire respirado cada minuto (volumen minuto) = volumen corriente (aire por respiración) × frecuencia respiratoria",
  "idea":"El diafragma baja y las costillas se abren: el pecho se agranda y el aire entra en los pulmones. Solo el aire que llega a los diminutos sacos de aire (alvéolos) cambia oxígeno por dióxido de carbono.",
  "p.tv":"volumen corriente (aire por respiración)","p.f":"frecuencia respiratoria (resp./min)","p.alt":"altura sobre el nivel del mar",
  "ex.class":"🪑 En reposo en clase","ex.stairs":"🏃 Tras subir escaleras","ex.yoga":"🧘 Respiración de yoga","ex.trek":"🏔️ Caminata en alta montaña",
  "v.mv":"volumen minuto","v.av":"llega a los alvéolos","v.o2":"oxígeno inspirado","v.per":"tiempo de una respiración",
  "u.lpm":"L/minuto","u.bpm":"resp./min",
  "c.alt":"{a} m sobre el nivel del mar","c.in":"inspiración","c.out":"espiración","c.lungs":"pulmones","c.dia":"diafragma","c.trachea":"tráquea","c.o2":"O₂ que entra: {o} L/minuto","c.time":"últimos {s} s","c.tv":"volumen corriente {v} mL",
  "t1":"Cada respiración mueve {tv} mL; {f} respiraciones por minuto → {mv} L de aire por minuto.",
  "t2":"Unos 150 mL de cada respiración se quedan en la tráquea. Así que {a} de {tv} mL ({s} %) llegan a los alvéolos: {av} L/min.",
  "t3.class":"Pregunta: cuenta tus respiraciones durante 30 s sentado y quieto, y multiplica por 2. ¿Se acerca a 12?",
  "t3.stairs":"Los músculos que trabajan necesitan más oxígeno: respiramos más rápido Y más hondo. Suben los dos números.",
  "t3.yoga":"Las respiraciones lentas y profundas desperdician menos aire en la tráquea: más aire de cada una llega a los alvéolos.",
  "t3.trek":"En lo alto el aire está enrarecido. Los montañeros suben despacio para que el cuerpo se acostumbre; si el dolor de cabeza o la falta de aire empeoran, hay que bajar y ver a un médico.",
  "t4":"A {h} m cada respiración lleva un {k} % del oxígeno que lleva al nivel del mar → unos {o} L de oxígeno inspirado por minuto.",
  "q1":"En la pizarra: volumen corriente {tv} mL, {f} respiraciones por minuto. Halla el volumen minuto y el aire que llega a los alvéolos (150 mL se quedan en la tráquea).",
  "s1a":"Volumen minuto = {tv} mL × {f} = {mv} L por minuto",
  "s1b":"Aire a los alvéolos = ({tv} − 150) mL × {f} = {a} mL × {f} = {av} L por minuto",
  "a1":"{mv} L por minuto; {av} L por minuto llegan a los alvéolos",
  "q2":"Un alumno cuenta {n} respiraciones en 30 segundos. Cada una es de {tv} mL. ¿Cuál es el volumen minuto?",
  "s2a":"Frecuencia respiratoria = {n} × 2 = {f} respiraciones por minuto",
  "s2b":"Volumen minuto = {tv} mL × {f} = {mv} L por minuto",
  "a2":"{mv} L por minuto",
  "q3":"Después de correr, una chica respira {m} L de aire por minuto con {f} respiraciones por minuto. ¿Cuál es su volumen corriente?",
  "s3a":"Volumen corriente = volumen minuto ÷ frecuencia respiratoria",
  "a3":"{tv} mL por respiración",
  "q4":"Cada respiración es de {tv} mL y la frecuencia es de {f} por minuto. 150 mL de cada una se quedan en la tráquea. ¿Cuánto aire llega a los alvéolos cada minuto?",
  "s4a":"Aire que llega a los alvéolos en cada respiración = {tv} − 150 = {a} mL",
  "a4":"{av} L por minuto"
 },
 hi:{
  "sw.i.class":"कक्षा में शांत बैठे हुए आप एक मिनट में {f} साँसें लेते हैं, हर साँस {tv} mL (मिलीलीटर) की।","sw.i.stairs":"सीढ़ियाँ दौड़कर चढ़ने के ठीक बाद आप एक मिनट में {f} साँसें लेते हैं, हर साँस {tv} mL (मिलीलीटर) की।","sw.i.yoga":"धीमा योग प्राणायाम करते हुए आप एक मिनट में {f} साँसें लेते हैं, हर साँस {tv} mL (मिलीलीटर) की।","sw.i.trek":"पहाड़ पर ट्रेकिंग करते हुए आप एक मिनट में {f} साँसें लेते हैं, हर साँस {tv} mL (मिलीलीटर) की।","sw.i.now":"अभी आप एक मिनट में {f} साँसें लेते हैं, हर साँस {tv} mL (मिलीलीटर) की।","sw.idea":"जब आप <b>साँस अंदर लेते हैं</b>, तो डायाफ्राम (फेफड़ों के नीचे की एक पेशी) नीचे जाता है और हवा तेज़ी से अंदर आती है। केवल वही हवा रक्त को ऑक्सीजन देती है जो फेफड़ों में गहराई तक नन्ही <b>वायु कूपिकाओं</b> तक पहुँचती है।","sw.mv":"हर मिनट की हवा: {tv} × {f} = {ml} mL = <b>{mv} L</b> (1 L = 1000 mL)।","sw.use":"हर साँस की लगभग 150 mL हवा श्वासनली में ही रह जाती है। इसलिए ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> हवा हर मिनट काम आती है।","sw.useYoga":"हर साँस की लगभग 150 mL हवा श्वासनली में ही रह जाती है। इसलिए ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> हवा हर मिनट काम आती है: धीमी, गहरी साँसों में कम हवा बेकार जाती है।","sw.alt":"{alt} m की ऊँचाई पर हवा पतली होती है: हर साँस में समुद्र तल की तुलना में {pc} % ऑक्सीजन होती है, इसलिए आपको हर मिनट लगभग {o2} L ऑक्सीजन मिलती है।","sw.doc":"अगर सिरदर्द या साँस फूलना बढ़े, तो नीचे उतरिए और डॉक्टर को दिखाइए।","sw.sea":"हवा में लगभग पाँचवाँ भाग ऑक्सीजन है, इसलिए आप हर मिनट लगभग {o2} L ऑक्सीजन अंदर लेते हैं।","sw.tryV":"करके देखिए: दृश्य को 🫁 पर बदलिए और फेफड़ों को भरते और खाली होते देखिए।","sw.try":"करके देखिए: ऊँचाई का स्लाइडर बढ़ाइए और हर मिनट की ऑक्सीजन घटते देखिए।",
  "s5a":"जैव क्षमता = निःश्वसन आरक्षित + ज्वारीय + अंतःश्वसन आरक्षित = {e} + {t} + {i} = {vc} mL","s5b":"कुल क्षमता = जैव क्षमता + अवशिष्ट = {vc} + {r} = {tlc} mL",
  "p.md":"दृश्य","m.0":"साँस और फेफड़े","m.1":"फेफड़ों के आयतन और क्षमताएँ","m.2":"ऑक्सीजन परिवहन: वियोजन वक्र","v.vc":"जैव क्षमता","v.pa":"वायु कूपिकाओं में pO₂","u.mm":"मिमी Hg","c.rv":"अवशिष्ट {v} mL","c.erv":"निःश्वसन आरक्षित {v} mL","c.tvb":"ज्वारीय {v} mL","c.irv":"अंतःश्वसन आरक्षित {v} mL","c.vc":"जैव क्षमता {v} mL","c.tlc":"कुल क्षमता {v} mL","c.vol":"आयतन mL में (वयस्क)","c.alv":"कूपिकाएँ: {p} मिमी Hg, {s}%","c.tis":"ऊतक: 40 मिमी Hg, {s}%","c.bohr":"बोर प्रभाव: अधिक CO₂, H⁺, ताप","c.po2":"pO₂ (मिमी Hg)","c.sat":"हीमोग्लोबिन की % संतृप्ति","t5.0":"श्वसन अंग अलग-अलग हैं: शरीर की सतह (स्पंज, चपटे कृमि, केंचुए की त्वचा), श्वासनलिकाएँ (कीट), क्लोम (मछली, टैडपोल), फेफड़े (मेंढक, सरीसृप, पक्षी, स्तनधारी)। मनुष्य में मार्ग: नासाद्वार → ग्रसनी → कंठ → श्वासनली → श्वसनी → श्वसनिकाएँ → कूपिकाएँ। अंतःश्वसन में डायाफ्राम और बाह्य अंतरापर्शुक पेशियाँ सिकुड़ती हैं, वक्ष फैलता है और हवा भीतर आती है।","t5.1":"ज्वारीय आयतन = {tv} mL, अंतःश्वसन आरक्षित आयतन = {irv} mL, निःश्वसन आरक्षित आयतन = 1100 mL, अवशिष्ट आयतन = 1200 mL। जैव क्षमता = निःश्वसन आरक्षित + ज्वारीय + अंतःश्वसन आरक्षित = {vc} mL; फेफड़ों की कुल क्षमता = जैव क्षमता + अवशिष्ट = {tlc} mL। गहरी साँस अंतःश्वसन आरक्षित आयतन को खर्च करती है।","t5.2":"यहाँ कूपिकाओं में pO₂ लगभग {pa} मिमी Hg है, इसलिए हीमोग्लोबिन {sa}% संतृप्त है; ऊतकों में (40 मिमी Hg) लगभग {st}% — यह अंतर कोशिकाओं को मिलता है। काम करती पेशियों में अधिक CO₂, H⁺ और ताप वक्र को दाईं ओर खिसकाते हैं (बोर प्रभाव), जिससे और अधिक O₂ मुक्त होती है।","t6":"गैसें अधिक से कम आंशिक दाब की ओर विसरित होती हैं: O₂ 104 → 40 मिमी Hg (कूपिकाएँ → ऊतक), CO₂ 45 → 40 मिमी Hg (ऊतक → कूपिकाएँ)। CO₂ 20–25 गुना अधिक घुलनशील है, इसलिए तेज़ी से विसरित होती है। परिवहन: लगभग 97% O₂ ऑक्सीहीमोग्लोबिन के रूप में; CO₂ का 20–25% कार्बामिनो-हीमोग्लोबिन, लगभग 70% बाइकार्बोनेट (कार्बोनिक एनहाइड्रेज़) और 7% प्लाज़्मा में घुला।","t7":"मेडुला का श्वसन लय केंद्र साँस तय करता है, पोंस का न्यूमोटैक्सिक केंद्र उसे बदलता है, और रसो-संवेदी क्षेत्र अधिक CO₂ और H⁺ पर प्रतिक्रिया करता है। विकार (डॉक्टर को दिखाइए): दमा (श्वसनी सिकुड़ती है, घरघराहट), वातस्फीति (कूपिकाओं की दीवारें क्षतिग्रस्त, प्रायः धूम्रपान से), व्यावसायिक फेफड़ा रोग (पत्थर या खान की धूल — मास्क बचाते हैं)।","q5":"स्पाइरोमीटर में ज्वारीय आयतन = {tv} mL, अंतःश्वसन आरक्षित = {irv} mL, निःश्वसन आरक्षित = {erv} mL और अवशिष्ट = {rv} mL है। जैव क्षमता और कुल फुफ्फुस क्षमता ज्ञात कीजिए।","a5":"जैव क्षमता = {vc} mL, कुल क्षमता = {tlc} mL","q6":"वायु दाब {P} मिमी Hg है और वायु में 21% ऑक्सीजन है। ऑक्सीजन का आंशिक दाब कितना है?","s6a":"आंशिक दाब = गैस का भाग × कुल दाब","a6":"लगभग {x} मिमी Hg","q7":"हर लीटर रक्त ऊतकों में लगभग 50 mL O₂ देता है। हृदय हर मिनट {co} L रक्त पंप करता है। हर मिनट कोशिकाओं तक कितनी O₂ पहुँचती है?","s7a":"प्रति मिनट दी गई O₂ = पंप किए लीटर × 50 mL","a7":"हर मिनट {x} mL O₂","q8":"कौन-सा फेफड़ा विकार मेल खाता है: {s}?","s8a":"पूछिए: समस्या श्वसनी में है, कूपिकाओं में, या काम की धूल से?","ds.0":"श्वसनी सिकुड़ती है और व्यक्ति घरघराता है, प्रायः धूल या परागकणों से","ds.1":"कूपिकाओं की दीवारें, मुख्यतः लंबे धूम्रपान से, नष्ट होती हैं और गैस विनिमय का क्षेत्र घटता है","ds.2":"काम पर वर्षों पत्थर की धूल में साँस लेने से फेफड़ों में तंतुमयता","da.0":"दमा","da.1":"वातस्फीति","da.2":"व्यावसायिक फेफड़ा रोग (जैसे सिलिकोसिस)",
  "name":"श्वासोच्छ्वास और फेफड़े",
  "fsub":"हर मिनट ली गई वायु (मिनट आयतन) = ज्वारीय आयतन (एक साँस की वायु) × श्वास दर",
  "idea":"डायाफ्राम नीचे जाता है और पसलियाँ बाहर की ओर फैलती हैं: वक्ष गुहा बड़ी होती है और वायु फेफड़ों में भर जाती है। केवल वही वायु जो सूक्ष्म वायु कोषों (कूपिकाओं) तक पहुँचती है, ऑक्सीजन लेकर कार्बन डाइऑक्साइड छोड़ती है।",
  "p.tv":"ज्वारीय आयतन (एक साँस की वायु)","p.f":"श्वास दर (साँसें प्रति मिनट)","p.alt":"समुद्र तल से ऊँचाई",
  "ex.class":"🪑 कक्षा में आराम","ex.stairs":"🏃 सीढ़ियाँ चढ़ने के बाद","ex.yoga":"🧘 योग में प्राणायाम","ex.trek":"🏔️ ऊँचे पहाड़ पर ट्रेकिंग",
  "v.mv":"मिनट आयतन","v.av":"कूपिकाओं तक पहुँचती वायु","v.o2":"अंदर ली गई ऑक्सीजन","v.per":"एक साँस का समय",
  "u.lpm":"L/मिनट","u.bpm":"साँसें/मिनट",
  "c.alt":"समुद्र तल से {a} m ऊपर","c.in":"साँस अंदर","c.out":"साँस बाहर","c.lungs":"फेफड़े","c.dia":"डायाफ्राम","c.trachea":"श्वास नली","c.o2":"O₂ अंदर: {o} L/मिनट","c.time":"पिछले {s} s","c.tv":"ज्वारीय आयतन {v} mL",
  "t1":"हर साँस {tv} mL वायु ले जाती है; एक मिनट में {f} साँसें → हर मिनट {mv} L वायु।",
  "t2":"हर साँस की लगभग 150 mL वायु श्वास नली में ही रह जाती है। इसलिए {tv} mL में से {a} mL ({s} %) कूपिकाओं तक पहुँचती है: {av} L/मिनट।",
  "t3.class":"पूछिए: चुपचाप बैठकर 30 s तक अपनी साँसें गिनिए और 2 से गुणा कीजिए। क्या यह 12 के पास है?",
  "t3.stairs":"काम करती मांसपेशियों को अधिक ऑक्सीजन चाहिए: हम तेज़ और गहरी साँस लेते हैं। दोनों संख्याएँ बढ़ती हैं।",
  "t3.yoga":"धीमी, गहरी साँसों में श्वास नली में कम वायु व्यर्थ जाती है: हर साँस का अधिक भाग कूपिकाओं तक पहुँचता है।",
  "t3.trek":"ऊँचाई पर वायु विरल होती है। ट्रेकिंग करने वाले धीरे-धीरे चढ़ते हैं ताकि शरीर अभ्यस्त हो जाए; सिरदर्द या साँस फूलना बढ़े तो नीचे उतरें और डॉक्टर को दिखाएँ।",
  "t4":"{h} m पर हर साँस में समुद्र तल की तुलना में लगभग {k} % ऑक्सीजन होती है → हर मिनट लगभग {o} L ऑक्सीजन अंदर जाती है।",
  "q1":"बोर्ड पर: ज्वारीय आयतन {tv} mL, हर मिनट {f} साँसें। मिनट आयतन और कूपिकाओं तक पहुँचने वाली वायु ज्ञात कीजिए (150 mL श्वास नली में रह जाती है)।",
  "s1a":"मिनट आयतन = {tv} mL × {f} = हर मिनट {mv} L",
  "s1b":"कूपिकाओं तक वायु = ({tv} − 150) mL × {f} = {a} mL × {f} = हर मिनट {av} L",
  "a1":"हर मिनट {mv} L; उसमें से हर मिनट {av} L कूपिकाओं तक पहुँचती है",
  "q2":"एक विद्यार्थी 30 सेकंड में {n} साँसें गिनता है। हर साँस {tv} mL की है। मिनट आयतन क्या है?",
  "s2a":"श्वास दर = {n} × 2 = हर मिनट {f} साँसें",
  "s2b":"मिनट आयतन = {tv} mL × {f} = हर मिनट {mv} L",
  "a2":"हर मिनट {mv} L",
  "q3":"दौड़ के बाद एक लड़की हर मिनट {m} L वायु लेती है और उसकी श्वास दर हर मिनट {f} है। उसका ज्वारीय आयतन क्या है?",
  "s3a":"ज्वारीय आयतन = मिनट आयतन ÷ श्वास दर",
  "a3":"हर साँस में {tv} mL",
  "q4":"हर साँस {tv} mL की है और दर हर मिनट {f} साँसें है। हर साँस की 150 mL वायु श्वास नली में रह जाती है। हर मिनट कितनी वायु कूपिकाओं तक पहुँचती है?",
  "s4a":"हर साँस में कूपिकाओं तक वायु = {tv} − 150 = {a} mL",
  "a4":"हर मिनट {av} L"
 },
 te:{
  "sw.i.class":"తరగతిలో కదలకుండా కూర్చున్నప్పుడు మీరు నిమిషానికి {f} సార్లు శ్వాస తీసుకుంటారు, ఒక్కో శ్వాస {tv} mL (మిల్లీలీటర్లు).","sw.i.stairs":"మెట్లు పరిగెత్తుతూ ఎక్కిన వెంటనే మీరు నిమిషానికి {f} సార్లు శ్వాస తీసుకుంటారు, ఒక్కో శ్వాస {tv} mL (మిల్లీలీటర్లు).","sw.i.yoga":"నెమ్మదిగా యోగా ప్రాణాయామం చేస్తూ మీరు నిమిషానికి {f} సార్లు శ్వాస తీసుకుంటారు, ఒక్కో శ్వాస {tv} mL (మిల్లీలీటర్లు).","sw.i.trek":"పర్వతారోహణలో నడుస్తూ మీరు నిమిషానికి {f} సార్లు శ్వాస తీసుకుంటారు, ఒక్కో శ్వాస {tv} mL (మిల్లీలీటర్లు).","sw.i.now":"ఇప్పుడు మీరు నిమిషానికి {f} సార్లు శ్వాస తీసుకుంటారు, ఒక్కో శ్వాస {tv} mL (మిల్లీలీటర్లు).","sw.idea":"మీరు <b>శ్వాస లోపలికి తీసుకున్నప్పుడు</b>, ఉదరవితానం (ఊపిరితిత్తుల కింద ఉండే కండరం) కిందికి కదిలి గాలి వేగంగా లోపలికి వస్తుంది. ఊపిరితిత్తుల లోతుల్లో ఉండే చిన్న <b>వాయుగోణులను</b> చేరిన గాలి మాత్రమే రక్తానికి ఆక్సిజన్ అందిస్తుంది.","sw.mv":"నిమిషానికి గాలి: {tv} × {f} = {ml} mL = <b>{mv} L</b> (1 L = 1000 mL).","sw.use":"ప్రతి శ్వాసలో దాదాపు 150 mL గాలి శ్వాసనాళంలోనే ఉండిపోతుంది. కాబట్టి ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> గాలి నిమిషానికి ఉపయోగపడుతుంది.","sw.useYoga":"ప్రతి శ్వాసలో దాదాపు 150 mL గాలి శ్వాసనాళంలోనే ఉండిపోతుంది. కాబట్టి ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> గాలి నిమిషానికి ఉపయోగపడుతుంది: నెమ్మదిగా, లోతుగా తీసే శ్వాసల్లో వృథా తక్కువ.","sw.alt":"{alt} m ఎత్తులో గాలి పలుచగా ఉంటుంది: సముద్ర మట్టంతో పోలిస్తే ప్రతి శ్వాసలో {pc} % ఆక్సిజన్ మాత్రమే ఉంటుంది, కాబట్టి మీకు నిమిషానికి దాదాపు {o2} L ఆక్సిజన్ అందుతుంది.","sw.doc":"తలనొప్పి లేదా ఆయాసం ఎక్కువైతే కిందికి దిగి వైద్యుడిని కలవండి.","sw.sea":"గాలిలో దాదాపు ఐదో వంతు ఆక్సిజన్, కాబట్టి మీరు నిమిషానికి దాదాపు {o2} L ఆక్సిజన్ పీలుస్తారు.","sw.tryV":"ప్రయత్నించండి: దృశ్యాన్ని 🫁 కి మార్చి ఊపిరితిత్తులు నిండడం, ఖాళీ కావడం చూడండి.","sw.try":"ప్రయత్నించండి: ఎత్తు స్లైడర్‌ను పెంచి, నిమిషానికి అందే ఆక్సిజన్ తగ్గడం చూడండి.",
  "s5a":"జీవ సామర్థ్యం = నిశ్వాస నిల్వ + టైడల్ + ఉచ్ఛ్వాస నిల్వ = {e} + {t} + {i} = {vc} mL","s5b":"మొత్తం సామర్థ్యం = జీవ సామర్థ్యం + అవశేషం = {vc} + {r} = {tlc} mL",
  "p.md":"దృశ్యం","m.0":"శ్వాస, ఊపిరితిత్తులు","m.1":"ఊపిరితిత్తుల ఘనపరిమాణాలు, సామర్థ్యాలు","m.2":"ఆక్సిజన్ రవాణా: వియోజన వక్రం","v.vc":"జీవ సామర్థ్యం","v.pa":"వాయుగోణుల్లో pO₂","u.mm":"మి.మీ Hg","c.rv":"అవశేష {v} mL","c.erv":"నిశ్వాస నిల్వ {v} mL","c.tvb":"టైడల్ {v} mL","c.irv":"ఉచ్ఛ్వాస నిల్వ {v} mL","c.vc":"జీవ సామర్థ్యం {v} mL","c.tlc":"మొత్తం సామర్థ్యం {v} mL","c.vol":"ఘనపరిమాణాలు mL లో (ప్రౌఢులు)","c.alv":"వాయుగోణులు: {p} మి.మీ Hg, {s}%","c.tis":"కణజాలాలు: 40 మి.మీ Hg, {s}%","c.bohr":"బోర్ ప్రభావం: ఎక్కువ CO₂, H⁺, వేడి","c.po2":"pO₂ (మి.మీ Hg)","c.sat":"హీమోగ్లోబిన్ % సంతృప్తత","t5.0":"శ్వాస అవయవాలు వేర్వేరు: శరీర ఉపరితలం (స్పంజికలు, బల్లపరుపు పురుగులు, వానపాము చర్మం), వాయు నాళాలు (కీటకాలు), మొప్పలు (చేపలు, టాడ్‌పోల్‌లు), ఊపిరితిత్తులు (కప్పలు, సరీసృపాలు, పక్షులు, క్షీరదాలు). మనిషిలో మార్గం: నాసికా రంధ్రాలు → గ్రసని → స్వరపేటిక → వాయునాళం → శ్వాసనాళాలు → శ్వాసనాళికలు → వాయుగోణులు. ఉచ్ఛ్వాసంలో విభాజక పటలం, బాహ్య అంతర పర్శుక కండరాలు సంకోచించి ఛాతీ పెద్దదవుతుంది, గాలి లోపలికి వస్తుంది.","t5.1":"టైడల్ ఘనపరిమాణం = {tv} mL, ఉచ్ఛ్వాస నిల్వ = {irv} mL, నిశ్వాస నిల్వ = 1100 mL, అవశేష ఘనపరిమాణం = 1200 mL. జీవ సామర్థ్యం = నిశ్వాస నిల్వ + టైడల్ + ఉచ్ఛ్వాస నిల్వ = {vc} mL; మొత్తం ఊపిరితిత్తుల సామర్థ్యం = జీవ సామర్థ్యం + అవశేషం = {tlc} mL. లోతైన శ్వాస ఉచ్ఛ్వాస నిల్వను వాడుకుంటుంది.","t5.2":"ఇక్కడ వాయుగోణుల్లో pO₂ సుమారు {pa} మి.మీ Hg, కాబట్టి హీమోగ్లోబిన్ {sa}% సంతృప్తం; కణజాలాల్లో (40 మి.మీ Hg) సుమారు {st}% — ఆ తేడా కణాలకు అందుతుంది. పనిచేసే కండరాల్లో ఎక్కువ CO₂, H⁺, వేడి వక్రాన్ని కుడికి జరుపుతాయి (బోర్ ప్రభావం), ఇంకా ఎక్కువ O₂ విడుదలవుతుంది.","t6":"వాయువులు ఎక్కువ నుండి తక్కువ పాక్షిక పీడనం వైపు విసరణ చెందుతాయి: O₂ 104 → 40 మి.మీ Hg (వాయుగోణులు → కణజాలాలు), CO₂ 45 → 40 మి.మీ Hg (కణజాలాలు → వాయుగోణులు). CO₂ 20–25 రెట్లు ఎక్కువ కరుగుతుంది, అందుకే వేగంగా విసరణ చెందుతుంది. రవాణా: సుమారు 97% O₂ ఆక్సిహీమోగ్లోబిన్‌గా; CO₂ 20–25% కార్బమినోహీమోగ్లోబిన్‌గా, సుమారు 70% బైకార్బొనేట్‌గా (కార్బోనిక్ అన్‌హైడ్రేజ్), 7% ప్లాస్మాలో కరిగి.","t7":"మజ్జాముఖంలోని శ్వాస లయ కేంద్రం శ్వాసను నిర్ణయిస్తుంది, పాన్స్‌లోని న్యూమోటాక్సిక్ కేంద్రం సర్దుబాటు చేస్తుంది, రసాయన గ్రాహక ప్రాంతం ఎక్కువ CO₂, H⁺ కు స్పందిస్తుంది. రుగ్మతలు (వైద్యుడిని కలవండి): ఉబ్బసం (శ్వాసనాళాలు సన్నబడి ఊపిరి ఈల), ఎంఫిసెమా (వాయుగోణుల గోడలు దెబ్బతినడం, తరచూ ధూమపానంతో), వృత్తి సంబంధ ఊపిరితిత్తుల వ్యాధులు (రాయి లేదా గని ధూళి — మాస్కులు కాపాడతాయి).","q5":"స్పైరోమీటర్‌లో టైడల్ = {tv} mL, ఉచ్ఛ్వాస నిల్వ = {irv} mL, నిశ్వాస నిల్వ = {erv} mL, అవశేషం = {rv} mL. జీవ సామర్థ్యం, మొత్తం ఊపిరితిత్తుల సామర్థ్యం కనుగొనండి.","a5":"జీవ సామర్థ్యం = {vc} mL, మొత్తం = {tlc} mL","q6":"గాలి పీడనం {P} మి.మీ Hg, గాలిలో 21% ఆక్సిజన్. ఆక్సిజన్ పాక్షిక పీడనం ఎంత?","s6a":"పాక్షిక పీడనం = వాయువు భాగం × మొత్తం పీడనం","a6":"సుమారు {x} మి.మీ Hg","q7":"ప్రతి లీటరు రక్తం కణజాలాల్లో సుమారు 50 mL O₂ ఇస్తుంది. గుండె నిమిషానికి {co} L రక్తం పంపుతుంది. ప్రతి నిమిషం కణాలకు ఎంత O₂ చేరుతుంది?","s7a":"నిమిషానికి ఇచ్చే O₂ = పంపిన లీటర్లు × 50 mL","a7":"నిమిషానికి {x} mL O₂","q8":"ఏ ఊపిరితిత్తుల రుగ్మత సరిపోతుంది: {s}?","s8a":"అడగండి: సమస్య శ్వాసనాళాల్లోనా, వాయుగోణుల్లోనా, లేక పని ప్రదేశ ధూళి వల్లా?","ds.0":"శ్వాసనాళాలు సన్నబడి ఊపిరి ఈల వేస్తుంది, తరచూ ధూళి లేదా పుప్పొడి వల్ల","ds.1":"ఎక్కువ కాలం ధూమపానంతో వాయుగోణుల గోడలు దెబ్బతిని వాయు మార్పిడి ప్రాంతం తగ్గుతుంది","ds.2":"పనిలో ఏళ్ల తరబడి రాతి ధూళి పీల్చడంతో ఊపిరితిత్తులు గట్టిపడతాయి","da.0":"ఉబ్బసం","da.1":"ఎంఫిసెమా","da.2":"వృత్తి సంబంధ ఊపిరితిత్తుల వ్యాధి (ఉదా. సిలికోసిస్)",
  "name":"శ్వాసించడం, ఊపిరితిత్తులు",
  "fsub":"నిమిషానికి పీల్చే గాలి (నిమిష ఘనపరిమాణం) = ఒక్కో శ్వాసకు గాలి (టైడల్ ఘనపరిమాణం) × శ్వాస రేటు",
  "idea":"ఉదరవితానం కిందికి కదులుతుంది, పక్కటెముకలు బయటకు కదులుతాయి: ఛాతీ కుహరం పెద్దదై గాలి ఊపిరితిత్తుల్లోకి వెళ్తుంది. చిన్న గాలి గదులకు (వాయుగోణులకు) చేరిన గాలి మాత్రమే ఆక్సిజన్‌ను ఇచ్చి కార్బన్ డయాక్సైడ్‌ను తీసుకుంటుంది.",
  "p.tv":"ఒక్కో శ్వాసకు గాలి (టైడల్ ఘనపరిమాణం)","p.f":"శ్వాస రేటు (నిమిషానికి శ్వాసలు)","p.alt":"సముద్ర మట్టం నుంచి ఎత్తు",
  "ex.class":"🪑 తరగతిలో విశ్రాంతి","ex.stairs":"🏃 మెట్లు ఎక్కిన తర్వాత","ex.yoga":"🧘 యోగా ప్రాణాయామం","ex.trek":"🏔️ ఎత్తైన పర్వతారోహణ",
  "v.mv":"నిమిష ఘనపరిమాణం","v.av":"వాయుగోణులకు చేరే గాలి","v.o2":"పీల్చిన ఆక్సిజన్","v.per":"ఒక శ్వాసకు సమయం",
  "u.lpm":"L/నిమి","u.bpm":"శ్వాసలు/నిమి",
  "c.alt":"సముద్ర మట్టం పైన {a} m","c.in":"గాలి పీల్చడం","c.out":"గాలి వదలడం","c.lungs":"ఊపిరితిత్తులు","c.dia":"ఉదరవితానం","c.trachea":"వాయునాళం","c.o2":"O₂ లోపలికి: {o} L/నిమి","c.time":"గత {s} s","c.tv":"టైడల్ ఘనపరిమాణం {v} mL",
  "t1":"ప్రతి శ్వాస {tv} mL గాలిని కదిలిస్తుంది; నిమిషానికి {f} శ్వాసలు → నిమిషానికి {mv} L గాలి.",
  "t2":"ప్రతి శ్వాసలో సుమారు 150 mL వాయునాళంలోనే ఉండిపోతుంది. కాబట్టి {tv} mL లో {a} mL ({s} %) వాయుగోణులకు చేరుతుంది: {av} L/నిమి.",
  "t3.class":"అడగండి: కదలకుండా కూర్చుని 30 s పాటు మీ శ్వాసలు లెక్కించి 2 తో గుణించండి. అది 12 కు దగ్గరగా ఉందా?",
  "t3.stairs":"పనిచేసే కండరాలకు ఎక్కువ ఆక్సిజన్ కావాలి: మనం వేగంగానూ, లోతుగానూ శ్వాసిస్తాం. రెండు సంఖ్యలూ పెరుగుతాయి.",
  "t3.yoga":"నెమ్మదైన, లోతైన శ్వాసల్లో వాయునాళంలో తక్కువ గాలి వృథా అవుతుంది: ప్రతి శ్వాసలో ఎక్కువ భాగం వాయుగోణులకు చేరుతుంది.",
  "t3.trek":"ఎత్తులో గాలి పలుచగా ఉంటుంది. శరీరం అలవాటు పడేలా పర్వతారోహకులు నెమ్మదిగా ఎక్కుతారు; తలనొప్పి లేదా ఆయాసం ఎక్కువైతే కిందికి దిగి వైద్యుడిని కలవాలి.",
  "t4":"{h} m ఎత్తులో ప్రతి శ్వాసలో సముద్ర మట్టంతో పోలిస్తే సుమారు {k} % ఆక్సిజన్ ఉంటుంది → నిమిషానికి సుమారు {o} L ఆక్సిజన్ పీల్చుతాం.",
  "q1":"బోర్డుపై: టైడల్ ఘనపరిమాణం {tv} mL, నిమిషానికి {f} శ్వాసలు. నిమిష ఘనపరిమాణం, వాయుగోణులకు చేరే గాలి కనుగొనండి (150 mL వాయునాళంలో ఉండిపోతుంది).",
  "s1a":"నిమిష ఘనపరిమాణం = {tv} mL × {f} = నిమిషానికి {mv} L",
  "s1b":"వాయుగోణులకు గాలి = ({tv} − 150) mL × {f} = {a} mL × {f} = నిమిషానికి {av} L",
  "a1":"నిమిషానికి {mv} L; అందులో నిమిషానికి {av} L వాయుగోణులకు చేరుతుంది",
  "q2":"ఒక విద్యార్థి 30 సెకన్లలో {n} శ్వాసలు లెక్కించాడు. ఒక్కో శ్వాస {tv} mL. నిమిష ఘనపరిమాణం ఎంత?",
  "s2a":"శ్వాస రేటు = {n} × 2 = నిమిషానికి {f} శ్వాసలు",
  "s2b":"నిమిష ఘనపరిమాణం = {tv} mL × {f} = నిమిషానికి {mv} L",
  "a2":"నిమిషానికి {mv} L",
  "q3":"పరుగు తర్వాత ఒక అమ్మాయి నిమిషానికి {m} L గాలి పీలుస్తుంది, నిమిషానికి {f} శ్వాసలు. ఆమె టైడల్ ఘనపరిమాణం ఎంత?",
  "s3a":"టైడల్ ఘనపరిమాణం = నిమిష ఘనపరిమాణం ÷ శ్వాస రేటు",
  "a3":"ఒక్కో శ్వాసకు {tv} mL",
  "q4":"ఒక్కో శ్వాస {tv} mL, రేటు నిమిషానికి {f} శ్వాసలు. ప్రతి శ్వాసలో 150 mL వాయునాళంలో ఉండిపోతుంది. నిమిషానికి ఎంత గాలి వాయుగోణులకు చేరుతుంది?",
  "s4a":"ఒక్కో శ్వాసలో వాయుగోణులకు చేరే గాలి = {tv} − 150 = {a} mL",
  "a4":"నిమిషానికి {av} L"
 },
 ta:{
  "sw.i.class":"வகுப்பில் அசையாமல் உட்கார்ந்திருக்கும்போது நீங்கள் நிமிடத்துக்கு {f} முறை மூச்சு விடுகிறீர்கள்; ஒவ்வொரு மூச்சும் {tv} mL (மில்லிலிட்டர்).","sw.i.stairs":"படிக்கட்டில் ஓடி ஏறிய உடனே நீங்கள் நிமிடத்துக்கு {f} முறை மூச்சு விடுகிறீர்கள்; ஒவ்வொரு மூச்சும் {tv} mL (மில்லிலிட்டர்).","sw.i.yoga":"மெதுவான யோகா மூச்சுப் பயிற்சி செய்யும்போது நீங்கள் நிமிடத்துக்கு {f} முறை மூச்சு விடுகிறீர்கள்; ஒவ்வொரு மூச்சும் {tv} mL (மில்லிலிட்டர்).","sw.i.trek":"மலையேற்றத்தில் நடக்கும்போது நீங்கள் நிமிடத்துக்கு {f} முறை மூச்சு விடுகிறீர்கள்; ஒவ்வொரு மூச்சும் {tv} mL (மில்லிலிட்டர்).","sw.i.now":"இப்போது நீங்கள் நிமிடத்துக்கு {f} முறை மூச்சு விடுகிறீர்கள்; ஒவ்வொரு மூச்சும் {tv} mL (மில்லிலிட்டர்).","sw.idea":"நீங்கள் <b>மூச்சை உள்ளிழுக்கும்போது</b>, உதரவிதானம் (நுரையீரலுக்குக் கீழே உள்ள ஒரு தசை) கீழே இறங்குகிறது, காற்று வேகமாக உள்ளே வருகிறது. நுரையீரலின் ஆழத்தில் உள்ள சிறிய <b>காற்று நுண்ணறைகளை</b> அடையும் காற்று மட்டுமே இரத்தத்துக்கு ஆக்சிஜனைத் தருகிறது.","sw.mv":"நிமிடத்துக்குக் காற்று: {tv} × {f} = {ml} mL = <b>{mv} L</b> (1 L = 1000 mL).","sw.use":"ஒவ்வொரு மூச்சிலும் சுமார் 150 mL காற்று மூச்சுக்குழலிலேயே தங்கிவிடுகிறது. எனவே ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> காற்றுதான் நிமிடத்துக்குப் பயன்படுகிறது.","sw.useYoga":"ஒவ்வொரு மூச்சிலும் சுமார் 150 mL காற்று மூச்சுக்குழலிலேயே தங்கிவிடுகிறது. எனவே ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> காற்றுதான் நிமிடத்துக்குப் பயன்படுகிறது: மெதுவான, ஆழமான மூச்சுகளில் வீணாவது குறைவு.","sw.alt":"{alt} m உயரத்தில் காற்று மெலிதாக இருக்கிறது: கடல் மட்டத்தோடு ஒப்பிடும்போது ஒவ்வொரு மூச்சிலும் {pc} % ஆக்சிஜன் மட்டுமே உள்ளது, எனவே நிமிடத்துக்குச் சுமார் {o2} L ஆக்சிஜன் கிடைக்கிறது.","sw.doc":"தலைவலி அல்லது மூச்சுத் திணறல் அதிகமானால், கீழே இறங்கி மருத்துவரைப் பாருங்கள்.","sw.sea":"காற்றில் சுமார் ஐந்தில் ஒரு பங்கு ஆக்சிஜன், எனவே நீங்கள் நிமிடத்துக்குச் சுமார் {o2} L ஆக்சிஜனை உள்ளிழுக்கிறீர்கள்.","sw.tryV":"முயன்று பாருங்கள்: காட்சியை 🫁 என மாற்றி, நுரையீரல்கள் நிரம்புவதையும் காலியாவதையும் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: உயர நகர்த்தியை உயர்த்தி, நிமிடத்துக்குக் கிடைக்கும் ஆக்சிஜன் குறைவதைப் பாருங்கள்.",
  "s5a":"உயிர்த் திறன் = வெளிமூச்சு இருப்பு + அலை + உள்மூச்சு இருப்பு = {e} + {t} + {i} = {vc} mL","s5b":"மொத்தத் திறன் = உயிர்த் திறன் + எஞ்சியது = {vc} + {r} = {tlc} mL",
  "p.md":"காட்சி","m.0":"சுவாசமும் நுரையீரலும்","m.1":"நுரையீரல் கொள்ளளவுகள்","m.2":"ஆக்சிஜன் கடத்தல்: பிரிகை வளைவு","v.vc":"உயிர்த் திறன்","v.pa":"காற்று நுண்ணறைகளில் pO₂","u.mm":"மி.மீ Hg","c.rv":"எஞ்சிய {v} mL","c.erv":"வெளிமூச்சு இருப்பு {v} mL","c.tvb":"அலை {v} mL","c.irv":"உள்மூச்சு இருப்பு {v} mL","c.vc":"உயிர்த் திறன் {v} mL","c.tlc":"மொத்தத் திறன் {v} mL","c.vol":"கொள்ளளவு mL இல் (முதிர்ந்தவர்)","c.alv":"நுண்ணறைகள்: {p} மி.மீ Hg, {s}%","c.tis":"திசுக்கள்: 40 மி.மீ Hg, {s}%","c.bohr":"போர் விளைவு: அதிக CO₂, H⁺, வெப்பம்","c.po2":"pO₂ (மி.மீ Hg)","c.sat":"ஹீமோகுளோபின் % செறிவு","t5.0":"சுவாச உறுப்புகள் வேறுபடுகின்றன: உடல் மேற்பரப்பு (கடற்பஞ்சு, தட்டைப்புழு, மண்புழுவின் தோல்), மூச்சுக்குழல்கள் (பூச்சிகள்), செவுள்கள் (மீன், தலைப்பிரட்டை), நுரையீரல்கள் (தவளை, ஊர்வன, பறவை, பாலூட்டி). மனிதப் பாதை: நாசித் துளைகள் → தொண்டை → குரல்வளை → மூச்சுக்குழல் → மூச்சுக்கிளைகள் → நுண்மூச்சுக்கிளைகள் → காற்று நுண்ணறைகள். உள்மூச்சில் உதரவிதானமும் வெளி விலாயிடைத் தசைகளும் சுருங்க, மார்பு பெரிதாகி காற்று உள்ளே வருகிறது.","t5.1":"அலை அளவு = {tv} mL, உள்மூச்சு இருப்பு = {irv} mL, வெளிமூச்சு இருப்பு = 1100 mL, எஞ்சிய அளவு = 1200 mL. உயிர்த் திறன் = வெளிமூச்சு இருப்பு + அலை + உள்மூச்சு இருப்பு = {vc} mL; மொத்த நுரையீரல் திறன் = உயிர்த் திறன் + எஞ்சியது = {tlc} mL. ஆழ்ந்த மூச்சு உள்மூச்சு இருப்பைப் பயன்படுத்துகிறது.","t5.2":"இங்கு நுண்ணறைகளில் pO₂ சுமார் {pa} மி.மீ Hg, எனவே ஹீமோகுளோபின் {sa}% செறிவுற்றுள்ளது; திசுக்களில் (40 மி.மீ Hg) சுமார் {st}% — அந்த வேறுபாடு செல்களுக்குக் கிடைக்கிறது. வேலை செய்யும் தசைகளில் அதிக CO₂, H⁺, வெப்பம் வளைவை வலப்பக்கம் தள்ளுகின்றன (போர் விளைவு); மேலும் அதிக O₂ வெளியாகிறது.","t6":"வாயுக்கள் அதிகப் பகுதி அழுத்தத்திலிருந்து குறைந்ததை நோக்கிப் பரவுகின்றன: O₂ 104 → 40 மி.மீ Hg (நுண்ணறைகள் → திசுக்கள்), CO₂ 45 → 40 மி.மீ Hg (திசுக்கள் → நுண்ணறைகள்). CO₂ 20–25 மடங்கு அதிகம் கரைவதால் விரைவாகப் பரவுகிறது. கடத்தல்: சுமார் 97% O₂ ஆக்சிஹீமோகுளோபினாக; CO₂ 20–25% கார்பமினோ-ஹீமோகுளோபினாக, சுமார் 70% பைகார்பனேட்டாக (கார்பானிக் அன்ஹைட்ரேஸ்), 7% பிளாஸ்மாவில் கரைந்து.","t7":"முகுளத்தின் சுவாச தாள மையம் சுவாசத்தை அமைக்கிறது, பான்ஸின் நியூமோடாக்சிக் மையம் அதைச் சீர்செய்கிறது, வேதி உணர் பகுதி அதிக CO₂, H⁺ க்கு எதிர்வினையாற்றுகிறது. கோளாறுகள் (மருத்துவரை அணுகவும்): ஆஸ்துமா (மூச்சுக்கிளைகள் சுருங்கி மூச்சிரைப்பு), எம்ஃபைசீமா (நுண்ணறைச் சுவர்கள் சேதம், பெரும்பாலும் புகைப்பிடித்தலால்), தொழில்சார் நுரையீரல் நோய்கள் (கல் அல்லது சுரங்கத் தூசு — முகக்கவசம் காக்கும்).","q5":"ஸ்பைரோமீட்டர் காட்டுவது: அலை = {tv} mL, உள்மூச்சு இருப்பு = {irv} mL, வெளிமூச்சு இருப்பு = {erv} mL, எஞ்சியது = {rv} mL. உயிர்த் திறனையும் மொத்த நுரையீரல் திறனையும் காண்க.","a5":"உயிர்த் திறன் = {vc} mL, மொத்தம் = {tlc} mL","q6":"காற்றழுத்தம் {P} மி.மீ Hg, காற்றில் 21% ஆக்சிஜன். ஆக்சிஜனின் பகுதி அழுத்தம் என்ன?","s6a":"பகுதி அழுத்தம் = வாயுவின் பங்கு × மொத்த அழுத்தம்","a6":"சுமார் {x} மி.மீ Hg","q7":"ஒவ்வொரு லிட்டர் இரத்தமும் திசுக்களில் சுமார் 50 mL O₂ தருகிறது. இதயம் நிமிடத்துக்கு {co} L இரத்தத்தை உந்துகிறது. ஒவ்வொரு நிமிடமும் செல்களுக்கு எவ்வளவு O₂ செல்கிறது?","s7a":"நிமிடத்துக்குத் தரப்படும் O₂ = உந்திய லிட்டர் × 50 mL","a7":"நிமிடத்துக்கு {x} mL O₂","q8":"எந்த நுரையீரல் கோளாறு பொருந்தும்: {s}?","s8a":"கேளுங்கள்: பிரச்சினை மூச்சுக்கிளைகளிலா, நுண்ணறைகளிலா, அல்லது வேலைத் தூசாலா?","ds.0":"மூச்சுக்கிளைகள் சுருங்கி மூச்சிரைப்பு, பெரும்பாலும் தூசு அல்லது மகரந்தத்தால்","ds.1":"நீண்ட காலப் புகைப்பிடித்தலால் நுண்ணறைச் சுவர்கள் சேதமடைந்து வாயு பரிமாற்றப் பரப்பு குறைகிறது","ds.2":"வேலையில் பல ஆண்டுகள் கல் தூசை சுவாசித்ததால் நுரையீரல் இறுகுதல்","da.0":"ஆஸ்துமா","da.1":"எம்ஃபைசீமா","da.2":"தொழில்சார் நுரையீரல் நோய் (எ.கா. சிலிக்கோசிஸ்)",
  "name":"சுவாசித்தல் மற்றும் நுரையீரல்கள்",
  "fsub":"ஒவ்வொரு நிமிடமும் சுவாசிக்கும் காற்று (நிமிடக் கொள்ளளவு) = ஒரு மூச்சின் காற்று (ஓத அளவு) × சுவாச வீதம்",
  "idea":"உதரவிதானம் கீழே இறங்குகிறது, விலா எலும்புகள் வெளிப்புறம் நகர்கின்றன: மார்பறை பெரிதாகி காற்று நுரையீரலுக்குள் செல்கிறது. சிறிய காற்று நுண்ணறைகளை (ஆல்வியோலைகளை) அடையும் காற்று மட்டுமே ஆக்சிஜனைத் தந்து கார்பன் டைஆக்சைடைப் பெறுகிறது.",
  "p.tv":"ஓத அளவு (ஒரு மூச்சின் காற்று)","p.f":"சுவாச வீதம் (நிமிடத்துக்கு மூச்சுகள்)","p.alt":"கடல் மட்டத்திலிருந்து உயரம்",
  "ex.class":"🪑 வகுப்பில் ஓய்வாக","ex.stairs":"🏃 படிக்கட்டு ஏறிய பின்","ex.yoga":"🧘 யோகா மூச்சுப் பயிற்சி","ex.trek":"🏔️ உயரமான மலையேற்றம்",
  "v.mv":"நிமிடக் கொள்ளளவு","v.av":"நுண்ணறைகளை அடையும் காற்று","v.o2":"உள்ளிழுத்த ஆக்சிஜன்","v.per":"ஒரு மூச்சுக்கான நேரம்",
  "u.lpm":"L/நிமி","u.bpm":"மூச்சு/நிமி",
  "c.alt":"கடல் மட்டத்துக்கு மேல் {a} m","c.in":"உள்ளிழுத்தல்","c.out":"வெளிவிடுதல்","c.lungs":"நுரையீரல்கள்","c.dia":"உதரவிதானம்","c.trachea":"மூச்சுக்குழல்","c.o2":"O₂ உள்ளே: {o} L/நிமி","c.time":"கடைசி {s} s","c.tv":"ஓத அளவு {v} mL",
  "t1":"ஒவ்வொரு மூச்சும் {tv} mL காற்றை நகர்த்துகிறது; நிமிடத்துக்கு {f} மூச்சுகள் → நிமிடத்துக்கு {mv} L காற்று.",
  "t2":"ஒவ்வொரு மூச்சிலும் சுமார் 150 mL மூச்சுக்குழலிலேயே தங்குகிறது. எனவே {tv} mL இல் {a} mL ({s} %) நுண்ணறைகளை அடைகிறது: {av} L/நிமி.",
  "t3.class":"கேளுங்கள்: அசையாமல் அமர்ந்து 30 s உங்கள் மூச்சுகளை எண்ணி 2 ஆல் பெருக்குங்கள். அது 12 க்கு அருகில் உள்ளதா?",
  "t3.stairs":"வேலை செய்யும் தசைகளுக்கு அதிக ஆக்சிஜன் தேவை: நாம் வேகமாகவும் ஆழமாகவும் சுவாசிக்கிறோம். இரண்டு எண்களும் உயர்கின்றன.",
  "t3.yoga":"மெதுவான, ஆழமான மூச்சுகளில் மூச்சுக்குழலில் குறைந்த காற்றே வீணாகிறது: ஒவ்வொரு மூச்சின் பெரும்பகுதி நுண்ணறைகளை அடைகிறது.",
  "t3.trek":"உயரத்தில் காற்று அடர்த்தி குறைவு. உடல் பழகும்படி மலையேறுபவர்கள் மெதுவாக ஏறுகிறார்கள்; தலைவலி அல்லது மூச்சுத்திணறல் அதிகமானால் கீழே இறங்கி மருத்துவரைப் பாருங்கள்.",
  "t4":"{h} m உயரத்தில் ஒவ்வொரு மூச்சிலும் கடல் மட்டத்தை விட சுமார் {k} % ஆக்சிஜனே உள்ளது → நிமிடத்துக்கு சுமார் {o} L ஆக்சிஜன் உள்ளிழுக்கப்படுகிறது.",
  "q1":"பலகையில்: ஓத அளவு {tv} mL, நிமிடத்துக்கு {f} மூச்சுகள். நிமிடக் கொள்ளளவையும் நுண்ணறைகளை அடையும் காற்றையும் காண்க (150 mL மூச்சுக்குழலில் தங்கும்).",
  "s1a":"நிமிடக் கொள்ளளவு = {tv} mL × {f} = நிமிடத்துக்கு {mv} L",
  "s1b":"நுண்ணறைகளுக்குக் காற்று = ({tv} − 150) mL × {f} = {a} mL × {f} = நிமிடத்துக்கு {av} L",
  "a1":"நிமிடத்துக்கு {mv} L; அதில் நிமிடத்துக்கு {av} L நுண்ணறைகளை அடைகிறது",
  "q2":"ஒரு மாணவர் 30 வினாடிகளில் {n} மூச்சுகளை எண்ணுகிறார். ஒவ்வொரு மூச்சும் {tv} mL. நிமிடக் கொள்ளளவு என்ன?",
  "s2a":"சுவாச வீதம் = {n} × 2 = நிமிடத்துக்கு {f} மூச்சுகள்",
  "s2b":"நிமிடக் கொள்ளளவு = {tv} mL × {f} = நிமிடத்துக்கு {mv} L",
  "a2":"நிமிடத்துக்கு {mv} L",
  "q3":"ஓடிய பின் ஒரு சிறுமி நிமிடத்துக்கு {m} L காற்றை சுவாசிக்கிறாள், நிமிடத்துக்கு {f} மூச்சுகள். அவளது ஓத அளவு என்ன?",
  "s3a":"ஓத அளவு = நிமிடக் கொள்ளளவு ÷ சுவாச வீதம்",
  "a3":"ஒரு மூச்சுக்கு {tv} mL",
  "q4":"ஒவ்வொரு மூச்சும் {tv} mL, வீதம் நிமிடத்துக்கு {f} மூச்சுகள். ஒவ்வொரு மூச்சிலும் 150 mL மூச்சுக்குழலில் தங்குகிறது. நிமிடத்துக்கு எவ்வளவு காற்று நுண்ணறைகளை அடைகிறது?",
  "s4a":"ஒரு மூச்சில் நுண்ணறைகளை அடையும் காற்று = {tv} − 150 = {a} mL",
  "a4":"நிமிடத்துக்கு {av} L"
 },
 kn:{
  "sw.i.class":"ತರಗತಿಯಲ್ಲಿ ಅಲುಗಾಡದೆ ಕುಳಿತಿರುವಾಗ ನೀವು ನಿಮಿಷಕ್ಕೆ {f} ಬಾರಿ ಉಸಿರಾಡುತ್ತೀರಿ; ಪ್ರತಿ ಉಸಿರು {tv} mL (ಮಿಲಿಲೀಟರ್).","sw.i.stairs":"ಮೆಟ್ಟಿಲುಗಳನ್ನು ಓಡುತ್ತ ಹತ್ತಿದ ತಕ್ಷಣ ನೀವು ನಿಮಿಷಕ್ಕೆ {f} ಬಾರಿ ಉಸಿರಾಡುತ್ತೀರಿ; ಪ್ರತಿ ಉಸಿರು {tv} mL (ಮಿಲಿಲೀಟರ್).","sw.i.yoga":"ನಿಧಾನ ಯೋಗ ಪ್ರಾಣಾಯಾಮ ಮಾಡುವಾಗ ನೀವು ನಿಮಿಷಕ್ಕೆ {f} ಬಾರಿ ಉಸಿರಾಡುತ್ತೀರಿ; ಪ್ರತಿ ಉಸಿರು {tv} mL (ಮಿಲಿಲೀಟರ್).","sw.i.trek":"ಪರ್ವತ ಚಾರಣದಲ್ಲಿ ನಡೆಯುವಾಗ ನೀವು ನಿಮಿಷಕ್ಕೆ {f} ಬಾರಿ ಉಸಿರಾಡುತ್ತೀರಿ; ಪ್ರತಿ ಉಸಿರು {tv} mL (ಮಿಲಿಲೀಟರ್).","sw.i.now":"ಈಗ ನೀವು ನಿಮಿಷಕ್ಕೆ {f} ಬಾರಿ ಉಸಿರಾಡುತ್ತೀರಿ; ಪ್ರತಿ ಉಸಿರು {tv} mL (ಮಿಲಿಲೀಟರ್).","sw.idea":"ನೀವು <b>ಉಸಿರನ್ನು ಒಳಗೆಳೆದಾಗ</b>, ವಪೆ (ಶ್ವಾಸಕೋಶಗಳ ಕೆಳಗಿನ ಒಂದು ಸ್ನಾಯು) ಕೆಳಗೆ ಸರಿಯುತ್ತದೆ ಮತ್ತು ಗಾಳಿ ರಭಸದಿಂದ ಒಳಬರುತ್ತದೆ. ಶ್ವಾಸಕೋಶಗಳ ಆಳದಲ್ಲಿರುವ ಪುಟ್ಟ <b>ವಾಯುಕೋಶಗಳನ್ನು</b> ತಲುಪುವ ಗಾಳಿ ಮಾತ್ರ ರಕ್ತಕ್ಕೆ ಆಮ್ಲಜನಕ ಕೊಡುತ್ತದೆ.","sw.mv":"ನಿಮಿಷಕ್ಕೆ ಗಾಳಿ: {tv} × {f} = {ml} mL = <b>{mv} L</b> (1 L = 1000 mL).","sw.use":"ಪ್ರತಿ ಉಸಿರಿನ ಸುಮಾರು 150 mL ಗಾಳಿ ಶ್ವಾಸನಾಳದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಆದ್ದರಿಂದ ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> ಗಾಳಿ ಮಾತ್ರ ನಿಮಿಷಕ್ಕೆ ಉಪಯೋಗವಾಗುತ್ತದೆ.","sw.useYoga":"ಪ್ರತಿ ಉಸಿರಿನ ಸುಮಾರು 150 mL ಗಾಳಿ ಶ್ವಾಸನಾಳದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಆದ್ದರಿಂದ ({tv} − 150) × {f} = {uml} mL = <b>{av} L</b> ಗಾಳಿ ಮಾತ್ರ ನಿಮಿಷಕ್ಕೆ ಉಪಯೋಗವಾಗುತ್ತದೆ: ನಿಧಾನ, ಆಳವಾದ ಉಸಿರುಗಳಲ್ಲಿ ವ್ಯರ್ಥ ಕಡಿಮೆ.","sw.alt":"{alt} m ಎತ್ತರದಲ್ಲಿ ಗಾಳಿ ತೆಳುವಾಗಿರುತ್ತದೆ: ಸಮುದ್ರ ಮಟ್ಟಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಪ್ರತಿ ಉಸಿರಿನಲ್ಲಿ {pc} % ಆಮ್ಲಜನಕ ಮಾತ್ರ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿಮಗೆ ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು {o2} L ಆಮ್ಲಜನಕ ಸಿಗುತ್ತದೆ.","sw.doc":"ತಲೆನೋವು ಅಥವಾ ಉಸಿರುಗಟ್ಟುವಿಕೆ ಹೆಚ್ಚಾದರೆ, ಕೆಳಗೆ ಇಳಿದು ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.","sw.sea":"ಗಾಳಿಯಲ್ಲಿ ಸುಮಾರು ಐದನೇ ಒಂದು ಭಾಗ ಆಮ್ಲಜನಕ, ಆದ್ದರಿಂದ ನೀವು ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು {o2} L ಆಮ್ಲಜನಕವನ್ನು ಒಳಗೆಳೆಯುತ್ತೀರಿ.","sw.tryV":"ಪ್ರಯತ್ನಿಸಿ: ನೋಟವನ್ನು 🫁 ಗೆ ಬದಲಿಸಿ, ಶ್ವಾಸಕೋಶಗಳು ತುಂಬುವುದನ್ನು ಮತ್ತು ಖಾಲಿಯಾಗುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರದ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ನಿಮಿಷಕ್ಕೆ ಸಿಗುವ ಆಮ್ಲಜನಕ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "s5a":"ಜೀವ ಧಾರಣಶಕ್ತಿ = ನಿಶ್ವಾಸ ಮೀಸಲು + ಅಲೆ + ಉಚ್ಛ್ವಾಸ ಮೀಸಲು = {e} + {t} + {i} = {vc} mL","s5b":"ಒಟ್ಟು ಧಾರಣಶಕ್ತಿ = ಜೀವ ಧಾರಣಶಕ್ತಿ + ಉಳಿಕೆ = {vc} + {r} = {tlc} mL",
  "p.md":"ನೋಟ","m.0":"ಉಸಿರಾಟ ಮತ್ತು ಶ್ವಾಸಕೋಶ","m.1":"ಶ್ವಾಸಕೋಶದ ಗಾತ್ರಗಳು, ಧಾರಣಶಕ್ತಿಗಳು","m.2":"ಆಮ್ಲಜನಕ ಸಾಗಣೆ: ವಿಯೋಜನ ವಕ್ರ","v.vc":"ಜೀವ ಧಾರಣಶಕ್ತಿ","v.pa":"ವಾಯುಕೋಶಗಳಲ್ಲಿ pO₂","u.mm":"ಮಿ.ಮೀ Hg","c.rv":"ಉಳಿಕೆ {v} mL","c.erv":"ನಿಶ್ವಾಸ ಮೀಸಲು {v} mL","c.tvb":"ಅಲೆ {v} mL","c.irv":"ಉಚ್ಛ್ವಾಸ ಮೀಸಲು {v} mL","c.vc":"ಜೀವ ಧಾರಣಶಕ್ತಿ {v} mL","c.tlc":"ಒಟ್ಟು ಧಾರಣಶಕ್ತಿ {v} mL","c.vol":"ಗಾತ್ರಗಳು mL ನಲ್ಲಿ (ವಯಸ್ಕ)","c.alv":"ವಾಯುಕೋಶಗಳು: {p} ಮಿ.ಮೀ Hg, {s}%","c.tis":"ಅಂಗಾಂಶಗಳು: 40 ಮಿ.ಮೀ Hg, {s}%","c.bohr":"ಬೋರ್ ಪರಿಣಾಮ: ಹೆಚ್ಚು CO₂, H⁺, ಶಾಖ","c.po2":"pO₂ (ಮಿ.ಮೀ Hg)","c.sat":"ಹಿಮೋಗ್ಲೋಬಿನ್ % ಸಂತೃಪ್ತಿ","t5.0":"ಉಸಿರಾಟದ ಅಂಗಗಳು ಬೇರೆ ಬೇರೆ: ದೇಹದ ಮೇಲ್ಮೈ (ಸ್ಪಂಜು, ಚಪ್ಪಟೆ ಹುಳು, ಎರೆಹುಳುವಿನ ಚರ್ಮ), ಶ್ವಾಸನಾಳಗಳು (ಕೀಟಗಳು), ಕಿವಿರುಗಳು (ಮೀನು, ಗೊದಮೊಟ್ಟೆ), ಶ್ವಾಸಕೋಶಗಳು (ಕಪ್ಪೆ, ಸರೀಸೃಪ, ಪಕ್ಷಿ, ಸಸ್ತನಿ). ಮಾನವನಲ್ಲಿ ದಾರಿ: ಮೂಗಿನ ಹೊಳ್ಳೆಗಳು → ಗಂಟಲು → ಧ್ವನಿಪೆಟ್ಟಿಗೆ → ಶ್ವಾಸನಾಳ → ಶ್ವಾಸನಾಳಿಕೆಗಳು → ಕಿರುನಾಳಿಕೆಗಳು → ವಾಯುಕೋಶಗಳು. ಒಳಉಸಿರಿನಲ್ಲಿ ವಪೆ ಮತ್ತು ಹೊರ ಪಕ್ಕೆಲುಬು ನಡುವಿನ ಸ್ನಾಯುಗಳು ಸಂಕುಚಿಸಿ ಎದೆ ಹಿಗ್ಗಿ ಗಾಳಿ ಒಳಬರುತ್ತದೆ.","t5.1":"ಅಲೆ ಗಾತ್ರ = {tv} mL, ಉಚ್ಛ್ವಾಸ ಮೀಸಲು = {irv} mL, ನಿಶ್ವಾಸ ಮೀಸಲು = 1100 mL, ಉಳಿಕೆ ಗಾತ್ರ = 1200 mL. ಜೀವ ಧಾರಣಶಕ್ತಿ = ನಿಶ್ವಾಸ ಮೀಸಲು + ಅಲೆ + ಉಚ್ಛ್ವಾಸ ಮೀಸಲು = {vc} mL; ಒಟ್ಟು ಶ್ವಾಸಕೋಶ ಧಾರಣಶಕ್ತಿ = ಜೀವ ಧಾರಣಶಕ್ತಿ + ಉಳಿಕೆ = {tlc} mL. ಆಳವಾದ ಉಸಿರು ಉಚ್ಛ್ವಾಸ ಮೀಸಲನ್ನು ಬಳಸುತ್ತದೆ.","t5.2":"ಇಲ್ಲಿ ವಾಯುಕೋಶಗಳಲ್ಲಿ pO₂ ಸುಮಾರು {pa} ಮಿ.ಮೀ Hg, ಆದ್ದರಿಂದ ಹಿಮೋಗ್ಲೋಬಿನ್ {sa}% ಸಂತೃಪ್ತ; ಅಂಗಾಂಶಗಳಲ್ಲಿ (40 ಮಿ.ಮೀ Hg) ಸುಮಾರು {st}% — ಆ ವ್ಯತ್ಯಾಸ ಕೋಶಗಳಿಗೆ ಸಿಗುತ್ತದೆ. ಕೆಲಸ ಮಾಡುವ ಸ್ನಾಯುಗಳಲ್ಲಿ ಹೆಚ್ಚು CO₂, H⁺, ಶಾಖ ವಕ್ರವನ್ನು ಬಲಕ್ಕೆ ಸರಿಸುತ್ತವೆ (ಬೋರ್ ಪರಿಣಾಮ); ಇನ್ನೂ ಹೆಚ್ಚು O₂ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ.","t6":"ಅನಿಲಗಳು ಹೆಚ್ಚು ಆಂಶಿಕ ಒತ್ತಡದಿಂದ ಕಡಿಮೆಯ ಕಡೆಗೆ ಪಸರಿಸುತ್ತವೆ: O₂ 104 → 40 ಮಿ.ಮೀ Hg (ವಾಯುಕೋಶ → ಅಂಗಾಂಶ), CO₂ 45 → 40 ಮಿ.ಮೀ Hg (ಅಂಗಾಂಶ → ವಾಯುಕೋಶ). CO₂ 20–25 ಪಟ್ಟು ಹೆಚ್ಚು ಕರಗುವುದರಿಂದ ಬೇಗ ಪಸರಿಸುತ್ತದೆ. ಸಾಗಣೆ: ಸುಮಾರು 97% O₂ ಆಕ್ಸಿಹಿಮೋಗ್ಲೋಬಿನ್ ಆಗಿ; CO₂ 20–25% ಕಾರ್ಬಮಿನೊ-ಹಿಮೋಗ್ಲೋಬಿನ್, ಸುಮಾರು 70% ಬೈಕಾರ್ಬೊನೇಟ್ (ಕಾರ್ಬಾನಿಕ್ ಅನ್‌ಹೈಡ್ರೇಸ್), 7% ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ಕರಗಿ.","t7":"ಮೆಡುಲ್ಲಾದ ಉಸಿರಾಟ ಲಯ ಕೇಂದ್ರ ಉಸಿರನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ, ಪಾನ್ಸ್‌ನ ನ್ಯೂಮೊಟ್ಯಾಕ್ಸಿಕ್ ಕೇಂದ್ರ ಅದನ್ನು ಹೊಂದಿಸುತ್ತದೆ, ರಾಸಾಯನಿಕ ಸಂವೇದಿ ಪ್ರದೇಶ ಹೆಚ್ಚಿನ CO₂, H⁺ ಗೆ ಸ್ಪಂದಿಸುತ್ತದೆ. ಅಸ್ವಸ್ಥತೆಗಳು (ವೈದ್ಯರನ್ನು ಕಾಣಿ): ಅಸ್ತಮಾ (ಶ್ವಾಸನಾಳಿಕೆ ಕಿರಿದಾಗಿ ಉಬ್ಬಸ), ಎಂಫಿಸೀಮಾ (ವಾಯುಕೋಶ ಗೋಡೆಗಳಿಗೆ ಹಾನಿ, ಹೆಚ್ಚಾಗಿ ಧೂಮಪಾನದಿಂದ), ವೃತ್ತಿ ಸಂಬಂಧಿ ಶ್ವಾಸಕೋಶ ರೋಗಗಳು (ಕಲ್ಲು ಅಥವಾ ಗಣಿ ಧೂಳು — ಮುಖಗವಸು ರಕ್ಷಿಸುತ್ತದೆ).","q5":"ಸ್ಪೈರೋಮೀಟರ್ ತೋರಿಸುತ್ತದೆ: ಅಲೆ = {tv} mL, ಉಚ್ಛ್ವಾಸ ಮೀಸಲು = {irv} mL, ನಿಶ್ವಾಸ ಮೀಸಲು = {erv} mL, ಉಳಿಕೆ = {rv} mL. ಜೀವ ಧಾರಣಶಕ್ತಿ ಮತ್ತು ಒಟ್ಟು ಶ್ವಾಸಕೋಶ ಧಾರಣಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","a5":"ಜೀವ ಧಾರಣಶಕ್ತಿ = {vc} mL, ಒಟ್ಟು = {tlc} mL","q6":"ವಾಯು ಒತ್ತಡ {P} ಮಿ.ಮೀ Hg, ಗಾಳಿಯಲ್ಲಿ 21% ಆಮ್ಲಜನಕ. ಆಮ್ಲಜನಕದ ಆಂಶಿಕ ಒತ್ತಡ ಎಷ್ಟು?","s6a":"ಆಂಶಿಕ ಒತ್ತಡ = ಅನಿಲದ ಭಾಗ × ಒಟ್ಟು ಒತ್ತಡ","a6":"ಸುಮಾರು {x} ಮಿ.ಮೀ Hg","q7":"ಪ್ರತಿ ಲೀಟರ್ ರಕ್ತ ಅಂಗಾಂಶಗಳಲ್ಲಿ ಸುಮಾರು 50 mL O₂ ಕೊಡುತ್ತದೆ. ಹೃದಯ ನಿಮಿಷಕ್ಕೆ {co} L ರಕ್ತ ಪಂಪ್ ಮಾಡುತ್ತದೆ. ಪ್ರತಿ ನಿಮಿಷ ಕೋಶಗಳಿಗೆ ಎಷ್ಟು O₂ ತಲುಪುತ್ತದೆ?","s7a":"ನಿಮಿಷಕ್ಕೆ ಕೊಡುವ O₂ = ಪಂಪ್ ಮಾಡಿದ ಲೀಟರ್ × 50 mL","a7":"ನಿಮಿಷಕ್ಕೆ {x} mL O₂","q8":"ಯಾವ ಶ್ವಾಸಕೋಶ ಅಸ್ವಸ್ಥತೆ ಹೊಂದುತ್ತದೆ: {s}?","s8a":"ಕೇಳಿ: ಸಮಸ್ಯೆ ಶ್ವಾಸನಾಳಿಕೆಗಳಲ್ಲೇ, ವಾಯುಕೋಶಗಳಲ್ಲೇ, ಅಥವಾ ಕೆಲಸದ ಧೂಳಿನಿಂದಲೇ?","ds.0":"ಶ್ವಾಸನಾಳಿಕೆ ಕಿರಿದಾಗಿ ಉಬ್ಬಸ, ಹೆಚ್ಚಾಗಿ ಧೂಳು ಅಥವಾ ಪರಾಗದಿಂದ","ds.1":"ದೀರ್ಘ ಧೂಮಪಾನದಿಂದ ವಾಯುಕೋಶ ಗೋಡೆಗಳು ಹಾಳಾಗಿ ಅನಿಲ ವಿನಿಮಯದ ಪ್ರದೇಶ ಕುಗ್ಗುತ್ತದೆ","ds.2":"ಕೆಲಸದಲ್ಲಿ ವರ್ಷಗಟ್ಟಲೆ ಕಲ್ಲಿನ ಧೂಳು ಉಸಿರಾಡಿ ಶ್ವಾಸಕೋಶ ಗಟ್ಟಿಯಾಗುವುದು","da.0":"ಅಸ್ತಮಾ","da.1":"ಎಂಫಿಸೀಮಾ","da.2":"ವೃತ್ತಿ ಸಂಬಂಧಿ ಶ್ವಾಸಕೋಶ ರೋಗ (ಉದಾ. ಸಿಲಿಕೋಸಿಸ್)",
  "name":"ಉಸಿರಾಡುವಿಕೆ ಮತ್ತು ಶ್ವಾಸಕೋಶಗಳು",
  "fsub":"ಪ್ರತಿ ನಿಮಿಷ ಉಸಿರಾಡುವ ಗಾಳಿ (ನಿಮಿಷದ ಗಾತ್ರ) = ಒಂದು ಉಸಿರಿನ ಗಾಳಿ (ಟೈಡಲ್ ಗಾತ್ರ) × ಉಸಿರಾಟದ ದರ",
  "idea":"ವಪೆ ಕೆಳಗೆ ಸರಿಯುತ್ತದೆ, ಪಕ್ಕೆಲುಬುಗಳು ಹೊರಕ್ಕೆ ಸರಿಯುತ್ತವೆ: ಎದೆಗೂಡು ದೊಡ್ಡದಾಗಿ ಗಾಳಿ ಶ್ವಾಸಕೋಶಗಳೊಳಗೆ ನುಗ್ಗುತ್ತದೆ. ಸಣ್ಣ ಗಾಳಿ ಚೀಲಗಳನ್ನು (ವಾಯುಕೋಶಗಳನ್ನು) ತಲುಪುವ ಗಾಳಿ ಮಾತ್ರ ಆಮ್ಲಜನಕ ಕೊಟ್ಟು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಪಡೆಯುತ್ತದೆ.",
  "p.tv":"ಟೈಡಲ್ ಗಾತ್ರ (ಒಂದು ಉಸಿರಿನ ಗಾಳಿ)","p.f":"ಉಸಿರಾಟದ ದರ (ನಿಮಿಷಕ್ಕೆ ಉಸಿರು)","p.alt":"ಸಮುದ್ರ ಮಟ್ಟದಿಂದ ಎತ್ತರ",
  "ex.class":"🪑 ತರಗತಿಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ","ex.stairs":"🏃 ಮೆಟ್ಟಿಲು ಹತ್ತಿದ ನಂತರ","ex.yoga":"🧘 ಯೋಗ ಪ್ರಾಣಾಯಾಮ","ex.trek":"🏔️ ಎತ್ತರದ ಚಾರಣ",
  "v.mv":"ನಿಮಿಷದ ಗಾತ್ರ","v.av":"ವಾಯುಕೋಶ ತಲುಪುವ ಗಾಳಿ","v.o2":"ಒಳಗೆಳೆದ ಆಮ್ಲಜನಕ","v.per":"ಒಂದು ಉಸಿರಿನ ಸಮಯ",
  "u.lpm":"L/ನಿಮಿಷ","u.bpm":"ಉಸಿರು/ನಿಮಿಷ",
  "c.alt":"ಸಮುದ್ರ ಮಟ್ಟದಿಂದ {a} m ಮೇಲೆ","c.in":"ಉಸಿರು ಒಳಗೆ","c.out":"ಉಸಿರು ಹೊರಗೆ","c.lungs":"ಶ್ವಾಸಕೋಶಗಳು","c.dia":"ವಪೆ","c.trachea":"ಶ್ವಾಸನಾಳ","c.o2":"O₂ ಒಳಗೆ: {o} L/ನಿಮಿಷ","c.time":"ಕೊನೆಯ {s} s","c.tv":"ಟೈಡಲ್ ಗಾತ್ರ {v} mL",
  "t1":"ಪ್ರತಿ ಉಸಿರು {tv} mL ಗಾಳಿಯನ್ನು ಚಲಿಸುತ್ತದೆ; ನಿಮಿಷಕ್ಕೆ {f} ಉಸಿರು → ನಿಮಿಷಕ್ಕೆ {mv} L ಗಾಳಿ.",
  "t2":"ಪ್ರತಿ ಉಸಿರಿನ ಸುಮಾರು 150 mL ಶ್ವಾಸನಾಳದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಆದ್ದರಿಂದ {tv} mL ನಲ್ಲಿ {a} mL ({s} %) ವಾಯುಕೋಶಗಳನ್ನು ತಲುಪುತ್ತದೆ: {av} L/ನಿಮಿಷ.",
  "t3.class":"ಕೇಳಿ: ಸುಮ್ಮನೆ ಕುಳಿತು 30 s ನಿಮ್ಮ ಉಸಿರು ಎಣಿಸಿ 2 ರಿಂದ ಗುಣಿಸಿ. ಅದು 12 ರ ಹತ್ತಿರ ಇದೆಯೇ?",
  "t3.stairs":"ಕೆಲಸ ಮಾಡುವ ಸ್ನಾಯುಗಳಿಗೆ ಹೆಚ್ಚು ಆಮ್ಲಜನಕ ಬೇಕು: ನಾವು ವೇಗವಾಗಿ ಮತ್ತು ಆಳವಾಗಿ ಉಸಿರಾಡುತ್ತೇವೆ. ಎರಡೂ ಸಂಖ್ಯೆಗಳು ಹೆಚ್ಚುತ್ತವೆ.",
  "t3.yoga":"ನಿಧಾನವಾದ, ಆಳವಾದ ಉಸಿರಿನಲ್ಲಿ ಶ್ವಾಸನಾಳದಲ್ಲಿ ಕಡಿಮೆ ಗಾಳಿ ವ್ಯರ್ಥವಾಗುತ್ತದೆ: ಪ್ರತಿ ಉಸಿರಿನ ಹೆಚ್ಚು ಭಾಗ ವಾಯುಕೋಶಗಳನ್ನು ತಲುಪುತ್ತದೆ.",
  "t3.trek":"ಎತ್ತರದಲ್ಲಿ ಗಾಳಿ ತೆಳುವಾಗಿರುತ್ತದೆ. ದೇಹ ಹೊಂದಿಕೊಳ್ಳಲು ಚಾರಣಿಗರು ನಿಧಾನವಾಗಿ ಹತ್ತುತ್ತಾರೆ; ತಲೆನೋವು ಅಥವಾ ಉಸಿರುಗಟ್ಟುವಿಕೆ ಹೆಚ್ಚಾದರೆ ಕೆಳಗೆ ಇಳಿದು ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4":"{h} m ಎತ್ತರದಲ್ಲಿ ಪ್ರತಿ ಉಸಿರಿನಲ್ಲಿ ಸಮುದ್ರ ಮಟ್ಟಕ್ಕಿಂತ ಸುಮಾರು {k} % ಆಮ್ಲಜನಕ ಇರುತ್ತದೆ → ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು {o} L ಆಮ್ಲಜನಕ ಒಳಗೆ ಹೋಗುತ್ತದೆ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: ಟೈಡಲ್ ಗಾತ್ರ {tv} mL, ನಿಮಿಷಕ್ಕೆ {f} ಉಸಿರು. ನಿಮಿಷದ ಗಾತ್ರ ಮತ್ತು ವಾಯುಕೋಶ ತಲುಪುವ ಗಾಳಿಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ (150 mL ಶ್ವಾಸನಾಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ).",
  "s1a":"ನಿಮಿಷದ ಗಾತ್ರ = {tv} mL × {f} = ನಿಮಿಷಕ್ಕೆ {mv} L",
  "s1b":"ವಾಯುಕೋಶಗಳಿಗೆ ಗಾಳಿ = ({tv} − 150) mL × {f} = {a} mL × {f} = ನಿಮಿಷಕ್ಕೆ {av} L",
  "a1":"ನಿಮಿಷಕ್ಕೆ {mv} L; ಅದರಲ್ಲಿ ನಿಮಿಷಕ್ಕೆ {av} L ವಾಯುಕೋಶಗಳನ್ನು ತಲುಪುತ್ತದೆ",
  "q2":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ 30 ಸೆಕೆಂಡುಗಳಲ್ಲಿ {n} ಉಸಿರು ಎಣಿಸುತ್ತಾನೆ. ಪ್ರತಿ ಉಸಿರು {tv} mL. ನಿಮಿಷದ ಗಾತ್ರ ಎಷ್ಟು?",
  "s2a":"ಉಸಿರಾಟದ ದರ = {n} × 2 = ನಿಮಿಷಕ್ಕೆ {f} ಉಸಿರು",
  "s2b":"ನಿಮಿಷದ ಗಾತ್ರ = {tv} mL × {f} = ನಿಮಿಷಕ್ಕೆ {mv} L",
  "a2":"ನಿಮಿಷಕ್ಕೆ {mv} L",
  "q3":"ಓಟದ ನಂತರ ಒಬ್ಬ ಹುಡುಗಿ ನಿಮಿಷಕ್ಕೆ {m} L ಗಾಳಿ ಉಸಿರಾಡುತ್ತಾಳೆ, ನಿಮಿಷಕ್ಕೆ {f} ಉಸಿರು. ಅವಳ ಟೈಡಲ್ ಗಾತ್ರ ಎಷ್ಟು?",
  "s3a":"ಟೈಡಲ್ ಗಾತ್ರ = ನಿಮಿಷದ ಗಾತ್ರ ÷ ಉಸಿರಾಟದ ದರ",
  "a3":"ಪ್ರತಿ ಉಸಿರಿಗೆ {tv} mL",
  "q4":"ಪ್ರತಿ ಉಸಿರು {tv} mL, ದರ ನಿಮಿಷಕ್ಕೆ {f} ಉಸಿರು. ಪ್ರತಿ ಉಸಿರಿನ 150 mL ಶ್ವಾಸನಾಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ಪ್ರತಿ ನಿಮಿಷ ಎಷ್ಟು ಗಾಳಿ ವಾಯುಕೋಶಗಳನ್ನು ತಲುಪುತ್ತದೆ?",
  "s4a":"ಒಂದು ಉಸಿರಿನಲ್ಲಿ ವಾಯುಕೋಶ ತಲುಪುವ ಗಾಳಿ = {tv} − 150 = {a} mL",
  "a4":"ನಿಮಿಷಕ್ಕೆ {av} L"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words,
// lung = route-boost words, brw = words after a number that mean "breaths per minute"
kw:{
  en:{volw:["lung volume","vital capacity","residual volume","reserve volume","total lung capacity","spirometer"],dcw:["dissociation curve","oxygen dissociation","oxyhaemoglobin","oxyhemoglobin","bohr effect","carbamino"],
    law:["vital capacity","lung volume","dissociation curve","emphysema","asthma","lung","tidal volume","breaths per minute","breaths a minute","breathing rate","minute volume","diaphragm","inhale","exhale","alveoli","windpipe","spirometer"],
    ex:{class:["in class","resting","sitting","classroom"],stairs:["stairs","staircase","climbing"],yoga:["yoga","pranayama","deep breath","meditat"],trek:["trek","altitude","mountain","himalaya","ladakh","hiking"]},
    param:{tv:["tidal"],f:["rate"],alt:["altitude"]},
    lung:["lung","tidal volume","breaths per minute","breaths a minute","breathing rate","diaphragm","minute volume"],
    brw:["breath","/min","per minute","a minute","times"]},
  es:{volw:["volúmenes pulmonares","capacidad vital","volumen residual","volumen de reserva","espirómetro"],dcw:["curva de disociación","oxihemoglobina","efecto bohr"],
    law:["capacidad vital","curva de disociación","enfisema","asma","pulmón","pulmones","volumen corriente","respiraciones por minuto","frecuencia respiratoria","volumen minuto","diafragma","inhalar","exhalar","alvéolo"],
    ex:{class:["en clase","sentado","aula"],stairs:["escalera","subir","peldaño"],yoga:["yoga","pranayama","respiración profunda"],trek:["montaña","altitud","caminata","alta montaña"]},
    param:{tv:["volumen corriente"],f:["frecuencia"],alt:["altitud"]},
    lung:["pulmón","pulmones","volumen corriente","respiraciones por minuto","frecuencia respiratoria","diafragma"],
    brw:["respiraciones","por minuto","veces"]},
  hi:{volw:["फेफड़ों के आयतन","जैव क्षमता","अवशिष्ट आयतन","आरक्षित आयतन"],dcw:["वियोजन वक्र","ऑक्सीहीमोग्लोबिन","बोर प्रभाव"],
    law:["जैव क्षमता","वियोजन वक्र","दमा","फेफड़","फुफ्फुस","ज्वारीय आयतन","श्वास दर","साँसें प्रति मिनट","डायाफ्राम","मध्यपट","कूपिका","श्वास नली","श्वासोच्छ्वास"],
    ex:{class:["कक्षा","बैठे","बैठ"],stairs:["सीढ़ि","सीढ़ी","चढ़"],yoga:["योग","प्राणायाम","गहरी साँस"],trek:["पहाड़","ऊँचाई","पर्वत","ट्रेकिंग","हिमालय"]},
    param:{tv:["ज्वारीय आयतन"],f:["श्वास दर"],alt:["ऊँचाई"]},
    lung:["फेफड़","फुफ्फुस","ज्वारीय आयतन","श्वास दर","साँसें प्रति मिनट","डायाफ्राम","मध्यपट"],
    brw:["साँसें","साँस","श्वास","बार"]},
  te:{volw:["ఊపిరితిత్తుల ఘనపరిమాణ","జీవ సామర్థ్యం","అవశేష ఘనపరిమాణ","నిల్వ ఘనపరిమాణ"],dcw:["వియోజన వక్రం","ఆక్సిహీమోగ్లోబిన్","బోర్ ప్రభావం"],
    law:["జీవ సామర్థ్యం","వియోజన వక్రం","ఉబ్బసం","ఊపిరితిత్తు","శ్వాస రేటు","టైడల్","ఉదరవితానం","వాయుగోణు","వాయునాళం","నిమిషానికి శ్వాస","శ్వాసించడం","ఉచ్ఛ్వాస","నిశ్వాస"],
    ex:{class:["తరగతి","కూర్చ"],stairs:["మెట్లు","మెట్ల","ఎక్కి"],yoga:["యోగా","ప్రాణాయామ","లోతైన శ్వాస"],trek:["పర్వత","ఎత్తైన","ఎత్తులో","హిమాలయ","ట్రెక్"]},
    param:{tv:["టైడల్"],f:["శ్వాస రేటు"],alt:["ఎత్తు"]},
    lung:["ఊపిరితిత్తు","శ్వాస రేటు","టైడల్","ఉదరవితానం","శ్వాసలు"],
    brw:["శ్వాస","సార్లు"]},
  ta:{volw:["நுரையீரல் கொள்ளளவு","உயிர்த் திறன்","எஞ்சிய அளவு","இருப்பு அளவு"],dcw:["பிரிகை வளைவு","ஆக்சிஹீமோகுளோபின்","போர் விளைவு"],
    law:["உயிர்த் திறன்","பிரிகை வளைவு","ஆஸ்துமா","நுரையீரல்","ஓத அளவு","சுவாச வீதம்","உதரவிதானம்","நிமிடக் கொள்ளளவு","மூச்சுக்குழல்","உள்ளிழு","வெளிவிடு","நுண்ணறை","சுவாசித்தல்"],
    ex:{class:["வகுப்ப","அமர்ந்"],stairs:["படிக்கட்டு","படி ஏறி","ஏறிய"],yoga:["யோகா","பிராணாயாம","மூச்சுப் பயிற்சி"],trek:["மலையேற்ற","உயரத்தில்","மலை","இமய"]},
    param:{tv:["ஓத அளவு"],f:["சுவாச வீத"],alt:["உயரம்"]},
    lung:["நுரையீரல்","ஓத அளவு","சுவாச வீதம்","உதரவிதானம்","மூச்சு"],
    brw:["மூச்சு","முறை"]},
  kn:{volw:["ಶ್ವಾಸಕೋಶದ ಗಾತ್ರ","ಜೀವ ಧಾರಣಶಕ್ತಿ","ಉಳಿಕೆ ಗಾತ್ರ","ಮೀಸಲು ಗಾತ್ರ"],dcw:["ವಿಯೋಜನ ವಕ್ರ","ಆಕ್ಸಿಹಿಮೋಗ್ಲೋಬಿನ್","ಬೋರ್ ಪರಿಣಾಮ"],
    law:["ಜೀವ ಧಾರಣಶಕ್ತಿ","ವಿಯೋಜನ ವಕ್ರ","ಅಸ್ತಮಾ","ಶ್ವಾಸಕೋಶ","ಟೈಡಲ್","ಉಸಿರಾಟದ ದರ","ವಪೆ","ವಾಯುಕೋಶ","ಶ್ವಾಸನಾಳ","ನಿಮಿಷಕ್ಕೆ ಉಸಿರು","ಉಸಿರಾಡುವಿಕೆ","ಉಚ್ಛ್ವಾಸ","ನಿಶ್ವಾಸ"],
    ex:{class:["ತರಗತಿ","ಕುಳಿತ"],stairs:["ಮೆಟ್ಟಿಲು","ಹತ್ತಿದ"],yoga:["ಯೋಗ","ಪ್ರಾಣಾಯಾಮ","ಆಳವಾದ ಉಸಿರು"],trek:["ಚಾರಣ","ಎತ್ತರದ","ಬೆಟ್ಟ","ಪರ್ವತ","ಹಿಮಾಲಯ"]},
    param:{tv:["ಟೈಡಲ್"],f:["ಉಸಿರಾಟದ ದರ"],alt:["ಎತ್ತರ"]},
    lung:["ಶ್ವಾಸಕೋಶ","ಟೈಡಲ್","ಉಸಿರಾಟದ ದರ","ವಪೆ","ನಿಮಿಷಕ್ಕೆ ಉಸಿರು","ಉಸಿರು"],
    brw:["ಉಸಿರು","ಬಾರಿ"]}
}
});
})(window.TB);
