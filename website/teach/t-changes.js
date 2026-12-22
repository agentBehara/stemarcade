// Physical & Chemical Changes — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint,exT}=TB;
const ID='changes', tx=TB.tr(ID);
const J='⁠', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas so they never read as English words
// each example: kind (p physical, c chemical, b both), reversible, fast/slow, wanted/unwanted/neither, minutes to finish, signs seen
const SG=['new','gas','col','heat','smell','state'];
const K={ice:{k:'p',rev:'y',sp:'f',gd:'n',dur:40,sg:['state']},candle:{k:'b',rev:'b',sp:'f',gd:'w',dur:400,sg:['new','gas','heat','state']},
  rust:{k:'c',rev:'n',sp:'s',gd:'u',dur:100000,sg:['new','col']},curd:{k:'c',rev:'n',sp:'s',gd:'w',dur:480,sg:['new','smell','state']},
  apple:{k:'c',rev:'n',sp:'s',gd:'u',dur:60,sg:['new','col']},crystal:{k:'p',rev:'y',sp:'s',gd:'w',dur:1440,sg:['state']}};
const CARDS=[['butter','p','y','f','w'],['boil','p','y','f','w'],['sugar','p','y','f','w'],['paper','p','n','f','n'],['band','p','y','f','n'],
  ['wood','c','n','f','w'],['egg','c','n','f','w'],['ripen','c','n','s','w'],['rusting','c','n','s','u'],['spoil','c','n','s','u']];
const fixDef=d=>{ Object.values(d.i18n).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); })); return d; };
const lerp=(a,b,f)=>'rgb('+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*f)).join(',')+')';
TB.topic(fixDef({
id:ID, subj:'chem', ord:77,
hint:["mass"],
route:[{re:'physical (or|and|vs\\.?|versus) chemical|chemical (or|and|vs\\.?) physical|(physical|chemical|reversible|irreversible|desirable|undesirable) changes?|signs? of (a )?chemical|cambios? (físico|químico)|físico o químico', kw:'rb', s:8}],
formula:'changed ≈ m × t ÷ T',
params:{ m:{l:'p.m',u:'g',min:1,max:500,step:1,kind:'mass'}, tm:{l:'p.tm',u:'',min:0,max:600,step:1} },
examples:[
  {id:'ice',set:{m:50,tm:20}},
  {id:'candle',set:{m:40,tm:120}},
  {id:'rust',set:{m:500,tm:600}},
  {id:'curd',set:{m:200,tm:360}},
  {id:'apple',set:{m:100,tm:15}},
  {id:'crystal',set:{m:20,tm:300}}
],
calc(p){ return {}; },
st(p,ex){ const k=K[ex.id], f=clamp(p.tm/k.dur,0,1); return {k,f,x:p.m*f,pc:100*f}; },
vals(p,r,ex){ const s=this.st(p,ex), k=s.k;
  return [[tx('v.ch'),exT(this,ex,'o')],[tx('v.kind'),tx('k.'+k.k)],[tx('v.done',{tm:fmt(p.tm)}),fmt(s.x)+' g / '+fmt(p.m)+' g'],[tx('v.full'),this.dur(k.dur)],
    [tx('v.rev'),tx('r.'+k.rev)],[tx('v.sp'),tx('sp.'+k.sp)+' · '+tx('gd.'+k.gd)]]; },
dur(m){ return m<120?tx('u.min',{x:fmt(m)}):m<2880?tx('u.h',{x:fmt(m/60)}):tx('u.days',{d:fmt(m/1440)}); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), s=this.st(p,ex), dm=K[ex.id].dur, D=dm<120?S('dMin',{x:fmt(dm)}):dm<2880?S('dH',{x:fmt(dm/60)}):tx('u.days',{d:fmt(dm/1440)}), k=s.k, o=exT(this,ex,'o'), m=fmt(p.m), tm=fmt(p.tm), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('i.'+ex.id,{m,tm}));
  out.push(S('idea'));
  out.push(p.tm<=0?S('none0'):s.f>=1?S('full',{D,m}):S('part',{D,tm,m,pc:fmt(s.pc,1),x:fmt(s.x)}));
  out.push(S('k.'+ex.id));
  out.push(S('sp.'+k.gd,{sp:tx('sp.'+k.sp)}));
  out.push(S('try',{o}));
  return out; },
talk(p,r,ex){ const s=this.st(p,ex), k=s.k, sg=k.sg.map(g=>tx('sg.'+g)).join(', ');
  return [tx('t1',{tm:fmt(p.tm),pc:fmt(s.pc,1),o:exT(this,ex,'o'),x:fmt(s.x),m:fmt(p.m)}),tx('t2'+k.k,{sg}),tx('t3',{sp:tx('sp.'+k.sp),gd:tx('gd.'+k.gd)}),tx('t4.'+ex.id),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const s=this.st(p,ex), k=s.k, fin=t>=999, e=fin?1:clamp((t%6)/4,0,1), f=s.f*e;
  const panel=(x,y,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x,y,w,h,14); c.fill(); };
  panel(20,30,450,330); const cx=245, cy=210;
  if(ex.id==='ice'){ c.fillStyle='#90a4ae'; c.fillRect(70,300,350,12);
    const pw=60+180*f; c.fillStyle='rgba(79,195,247,0.6)'; c.beginPath(); c.ellipse(cx,298,pw/2,8+6*f,0,0,7); c.fill();
    const a=90*Math.cbrt(Math.max(0.02,1-f)); c.fillStyle='rgba(225,245,254,0.95)'; rr(c,cx-a/2,298-a,a,a,8); c.fill(); c.strokeStyle='#81d4fa'; c.lineWidth=2; rr(c,cx-a/2,298-a,a,a,8); c.stroke();
    const d=(t*0.8)%1; c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(cx+a/2+4,298-a*0.4+d*a*0.4,4,0,7); c.fill(); }
  else if(ex.id==='candle'){ const h=170*(1-0.85*f); c.fillStyle='#8d6e63'; c.fillRect(150,300,190,14);
    c.fillStyle='rgba(255,248,225,0.9)'; c.beginPath(); c.ellipse(cx,300,30+40*f,7,0,0,7); c.fill();
    c.fillStyle='#fff8e1'; c.fillRect(cx-22,300-h,44,h); c.strokeStyle='#424242'; c.lineWidth=2; c.beginPath(); c.moveTo(cx,300-h); c.lineTo(cx,300-h-12); c.stroke();
    const fl=1+0.15*Math.sin(t*9); c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(cx,300-h-30,10*fl,22*fl,0,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.ellipse(cx,300-h-26,5,11,0,0,7); c.fill();
    for(let i=0;i<4;i++){ const u=(t*0.5+i/4)%1; c.fillStyle='rgba(180,180,180,'+(0.6*(1-u))+')'; const sy=300-h-60-u*90; if(sy<70) continue; c.beginPath(); c.arc(cx+12*Math.sin(t+i*2),sy,5+6*u,0,7); c.fill(); }
    label(c,F('CO₂ + H₂O'),cx+90,clamp(300-h-110,60,250),THEME.muted,13); }
  else if(ex.id==='rust'){ c.fillStyle='#455a64'; for(let i=0;i<6;i++) c.fillRect(70+i*65,80,14,250); c.fillRect(60,90,380,12); c.fillRect(60,300,380,12);
    const n=Math.round(4+80*Math.sqrt(s.f)*e); for(let i=0;i<n;i++){ const x=70+((i*37)%6)*65+((i*13)%10), y=90+((i*53)%220); c.fillStyle='rgba(191,90,30,0.85)'; c.beginPath(); c.arc(x+3,y,3+(i%4),0,7); c.fill(); }
    for(let i=0;i<5;i++){ const y=50+((t*40+i*30)%260); c.fillStyle='rgba(79,195,247,0.7)'; c.beginPath(); c.arc(50+i*90,y,3,0,7); c.fill(); }
    label(c,F('Fe + O₂ + H₂O'),cx,340,THEME.muted,13); }
  else if(ex.id==='curd'){ c.fillStyle='#bcaaa4'; c.beginPath(); c.ellipse(cx,250,140,40,0,0,Math.PI); c.fill(); c.fillRect(cx-140,200,280,50);
    c.fillStyle=lerp([250,250,250],[245,240,220],f); c.beginPath(); c.ellipse(cx,205,130,26,0,0,7); c.fill();
    for(let i=0;i<Math.round(30*f);i++){ c.fillStyle='rgba(230,220,190,0.9)'; c.beginPath(); c.arc(cx-110+((i*47)%220),196+((i*13)%20),4+(i%3),0,7); c.fill(); }
    for(let i=0;i<3;i++){ const u=(t*0.4+i/3)%1; c.fillStyle='rgba(255,255,255,'+(0.5*(1-u))+')'; c.beginPath(); c.arc(cx-40+i*40,180-u*60,4,0,7); c.fill(); } }
  else if(ex.id==='apple'){ [cx-80,cx+80].forEach((x,i)=>{ c.fillStyle='#c62828'; c.beginPath(); c.ellipse(x,210,72,82,0,0,7); c.fill();
      c.fillStyle=i?lerp([255,248,220],[150,95,40],f):'#fff8dc'; c.beginPath(); c.ellipse(x,210,62,72,0,0,7); c.fill(); c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(x,200,5,9,0,0,7); c.ellipse(x,222,5,9,0,0,7); c.fill(); });
    label(c,tx('c.fresh'),cx-80,320,THEME.muted,13); label(c,tx('c.air',{tm:fmt(p.tm*e)}),cx+80,320,THEME.gold,13); }
  else { c.fillStyle='rgba(144,202,249,0.35)'; rr(c,cx-90,130,180,180,10); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,cx-90,130,180,180,10); c.stroke();
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(cx-110,120); c.lineTo(cx+110,120); c.moveTo(cx,120); c.lineTo(cx,250); c.stroke();
    const z=8+40*Math.sqrt(f); c.fillStyle='#e1f5fe'; c.strokeStyle='#4fc3f7'; c.lineWidth=2; c.beginPath(); c.moveTo(cx,250-z); c.lineTo(cx+z*0.8,250); c.lineTo(cx,250+z); c.lineTo(cx-z*0.8,250); c.closePath(); c.fill(); c.stroke();
    for(let i=0;i<Math.round(6*f);i++){ const x=cx-70+i*28, q=4+6*f; c.fillStyle='#e1f5fe'; c.fillRect(x,300-q,q,q); } }
  label(c,exT(this,ex,'o'),cx,52,THEME.ink,15);
  // signs of change: a checklist that fills in step by step
  panel(490,30,450,330); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx('c.signs'),510,55,410);
  SG.forEach((g,i)=>{ const y=88+i*30, yes=k.sg.includes(g), show=fin||e>i/7; c.fillStyle=yes&&show?THEME.good:THEME.muted; c.font='800 15px '+CF; c.fillText(show?(yes?'✔':'–'):'·',514,y);
    c.fillStyle=yes&&show?THEME.ink:THEME.muted; c.font='700 14px '+CF; c.fillText(tx('sg.'+g),540,y,380); });
  // three sorters: physical / chemical, reversible / not, fast / slow
  const rows=[['k.p','k.c',k.k==='p'?0:k.k==='c'?1:2],['r.y','r.n',k.rev==='y'?0:k.rev==='n'?1:2],['sp.f','sp.s',k.sp==='f'?0:1]];
  const sy=[275,305,335]; rows.forEach(([a,b,w],i)=>{ const y=sy[i]; [a,b].forEach((key,j)=>{ const on=w===2||w===j, x=500+j*215; c.fillStyle=on?(j?THEME.force:THEME.good):'rgba(127,127,127,0.2)'; c.globalAlpha=on?0.85:1; rr(c,x,y-12,205,24,8); c.fill(); c.globalAlpha=1;
    c.fillStyle=on?'#10131f':THEME.muted; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx(key),x+102,y+1,195); c.textAlign='left'; }); });
  // timeline: how much has changed after tm minutes
  panel(20,380,920,140); const x0=50, x1=910, y0=455;
  c.fillStyle='rgba(127,127,127,0.3)'; rr(c,x0,y0-12,x1-x0,24,8); c.fill(); c.fillStyle=k.k==='p'?THEME.good:THEME.force; rr(c,x0,y0-12,Math.max(6,(x1-x0)*f),24,8); c.fill();
  label(c,tx('c.done',{x:fmt(s.x*e),m:fmt(p.m),tm:fmt(p.tm*e)}),480,410,THEME.ink,15);
  label(c,tx('c.full',{d:this.dur(k.dur)}),480,495,THEME.muted,13);
},
problems(p,r,ex){ const s=this.st(p,ex), k=s.k, o=exT(this,ex,'o');
  const cur={from:true,q:tx('q1',{m:fmt(p.m),o,tm:fmt(p.tm)}),steps:[tx('s1a',{sg:k.sg.map(g=>tx('sg.'+g)).join(', ')}),tx('t2'+k.k,{sg:k.sg.map(g=>tx('sg.'+g)).join(', ')}),tx('s1c',{m:fmt(p.m),tm:fmt(p.tm),d:fmt(k.dur),x:fmt(s.x)})],
    ans:tx('a1',{k:tx('k.'+k.k),x:fmt(s.x)})};
  const [id,kk,rv]=pick(CARDS);
  const q2={q:tx('q2',{x:tx('c.'+id)}),steps:[tx('y.'+id),tx('s2b',{k:tx('k.'+kk),r:tx('r.'+rv)})],ans:tx('k.'+kk)+' · '+tx('r.'+rv)};
  const c3=pick(CARDS.filter(c=>c[0]!==id));
  const q3={q:tx('q3',{x:tx('c.'+c3[0])}),steps:[tx('s3.'+c3[3]),tx('s3g.'+c3[4])],ans:tx('sp.'+c3[3])+' · '+tx('gd.'+c3[4])};
  const mi=pick([50,80,120,150,200,250]);
  const q4={q:tx('q4',{m:mi}),steps:[tx('s4a'),tx('s4b',{m:mi})],ans:mi+' g · '+tx('k.p')};
  const rt=pick([4,5,6,8,10]), mc=rt*rint(3,12);
  const q5={q:tx('q5',{r:rt,m:mc}),steps:[tx('s5a'),`${mc} ÷ ${rt} = ${fmt(mc/rt)} h`],ans:fmt(mc/rt)+' h'};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw.toLowerCase();
  const m=x.byKind('mass'); if(m[0]) setP('m',m[0].v*m[0].f*1000);
  nums.filter(n=>!n.kind).forEach(n=>{ const w=(raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').split(/[\s,.:;!?]+/)[0])||'';
    if((KW.mw||[]).some(k=>w.startsWith(k))){ setP('tm',n.v,tx('p.tm')+' = '+tx('u.min',{x:fmt(n.v)})); n.kind='used'; }
    else if((KW.hw||[]).some(k=>w.startsWith(k))){ setP('tm',n.v*60,tx('p.tm')+' = '+tx('u.min',{x:fmt(n.v*60)})); n.kind='used'; } }); },
tests:[
  ["en","50 g ice cube melting for 20 min: physical or chemical change?","ice",{"m":50,"tm":20}],
  ["en","a 40 g candle burns for 2 hours: physical and chemical changes","candle",{"m":40,"tm":120}],
  ["en","rusting gate: 500 g of iron bars after 600 min, chemical change","rust",{"m":500,"tm":600}],
  ["en","200 g milk to curd in 6 hours: a slow chemical change","curd",{"m":200,"tm":360}],
  ["en","cut apple turns brown in 15 minutes: physical or chemical change?","apple",{"m":100,"tm":15}],
  ["en","growing alum crystals, 20 g, 300 min: physical change","crystal",{"m":20,"tm":300}],
  ["es","cubito de hielo de 50 g que se derrite en 20 min: ¿cambio físico o químico?","ice",{"m":50,"tm":20}],
  ["es","manzana cortada que se pone marrón en 15 min: cambio químico","apple",{"m":100,"tm":15}],
  ["hi","50 g बर्फ़ 20 मिनट में पिघलती है: भौतिक या रासायनिक परिवर्तन?","ice",{"m":50,"tm":20}],
  ["hi","200 g दूध से दही 6 घंटे में: रासायनिक परिवर्तन","curd",{"m":200,"tm":360}],
  ["te","40 g కొవ్వొత్తి 2 గంటలు మండుతుంది: భౌతిక, రసాయన మార్పులు","candle",{"m":40,"tm":120}],
  ["te","కోసిన ఆపిల్ 15 నిమిషాల్లో గోధుమ రంగు: రసాయన మార్పు","apple",{"m":100,"tm":15}],
  ["ta","50 g பனிக்கட்டி 20 நிமிடத்தில் உருகுகிறது: இயற்பியல் மாற்றமா வேதியியல் மாற்றமா?","ice",{"m":50,"tm":20}],
  ["ta","இரும்புக் கதவு துருப்பிடித்தல், 500 g, 600 நிமிடம்: வேதியியல் மாற்றம்","rust",{"m":500,"tm":600}],
  ["kn","20 g ಪಟಿಕದ ಹರಳುಗಳು 300 ನಿಮಿಷ: ಭೌತಿಕ ಬದಲಾವಣೆ","crystal",{"m":20,"tm":300}],
  ["kn","200 g ಹಾಲು ಮೊಸರಾಗುವುದು 6 ಗಂಟೆ: ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ","curd",{"m":200,"tm":360}]
],
i18n:{
 en:{
  "sw.dMin":"about {x} min","sw.dH":"about {x} hours","sw.i.ice":"A {m} g (grams) ice cube sits on a plate. We watch it for {tm} min (minutes).","sw.i.candle":"A {m} g candle is lit. We watch it burn for {tm} min (minutes).","sw.i.rust":"An iron gate ({m} g of iron) stands out in the rain and air. We watch it for {tm} min (minutes).","sw.i.curd":"A spoon of curd is stirred into {m} g of warm milk. We wait {tm} min (minutes).","sw.i.apple":"A {m} g apple slice is cut and left in the air for {tm} min (minutes).","sw.i.crystal":"A {m} g jar of alum solution is left to dry slowly. We wait {tm} min (minutes).","sw.idea":"In a <b>physical change</b> only the shape or state (solid, liquid, gas) changes: it is still the same stuff. In a <b>chemical change</b> a new substance is made.","sw.none0":"At 0 min nothing has changed yet.","sw.full":"It needs {D} to change completely, so by now all {m} g has changed.","sw.part":"It needs {D} to change completely. After {tm} min about {pc}% is done: <b>{x} g</b> of the {m} g.","sw.k.ice":"The water is still water, only now liquid: a <b>physical change</b>. Put it in the freezer and it freezes again.","sw.k.candle":"Both kinds: wax melting is physical (it sets again), but burning wax makes new gases, carbon dioxide and water vapour: <b>chemical</b>.","sw.k.rust":"Iron, air and water make a new brown, flaky substance called rust: a <b>chemical change</b>. It cannot be turned back into shiny iron.","sw.k.curd":"Tiny living things (bacteria) turn the milk into curd, a new sour substance: a <b>chemical change</b>. Curd cannot become milk again.","sw.k.apple":"Stuff in the apple reacts with oxygen in the air and makes a new brown substance: a <b>chemical change</b>.","sw.k.crystal":"The water dries away and the alum comes back as crystals. It is still alum: a <b>physical change</b>. Warm water dissolves it again.","sw.sp.w":"This change is {sp}, and it is wanted.","sw.sp.u":"This change is {sp}, and it is unwanted.","sw.sp.n":"This change is {sp}, and it is neither wanted nor unwanted.","sw.try":"Try it: drag the time slider and watch how much of the {o} has changed.",
  "name":"Physical & Chemical Changes","short":"physical vs chemical change",
  "fsub":"physical: same substance, new shape or state;  chemical: a new substance forms",
  "idea":"In a physical change only the shape, size or state changes, and it can often be reversed. In a chemical change new substances form; signs are a gas, a colour change, heat or light, or a new smell.",
  "p.m":"mass of the object","p.tm":"time watched (min)","u.min":"{x} min","u.h":"{x} h",
  "ex.ice":"🧊 Ice cube melting","ex.candle":"🕯️ A burning candle","ex.rust":"🚪 An iron gate rusting","ex.curd":"🥛 Milk setting into curd","ex.apple":"🍎 A cut apple turning brown","ex.crystal":"💎 Growing alum crystals",
  "ice.o":"ice cube","candle.o":"candle wax","rust.o":"iron gate","curd.o":"milk","apple.o":"apple slice","crystal.o":"alum solution",
  "k.p":"physical change","k.c":"chemical change","k.b":"both kinds",
  "r.y":"reversible","r.n":"not reversible","r.b":"partly reversible",
  "sp.f":"fast","sp.s":"slow","gd.w":"wanted","gd.u":"unwanted","gd.n":"neither wanted nor unwanted",
  "sg.new":"new substance","sg.gas":"gas given off","sg.col":"colour change","sg.heat":"heat and light","sg.smell":"new smell or taste","sg.state":"change of state or texture",
  "v.ch":"the change","v.kind":"kind","v.done":"changed after {tm} min","v.full":"time to finish","v.rev":"can it be reversed?","v.sp":"speed · wanted?",
  "u.days":"about {d} days",
  "t1":"After {tm} min, about {pc} % of the {o} has changed: {x} g of {m} g.",
  "t2p":"Physical change: only the shape, size or state changes. No new substance forms, so it can often be reversed.",
  "t2c":"Chemical change: a new substance forms. Signs here: {sg}. It usually cannot be reversed.",
  "t2b":"Both kinds at once: melting wax is a physical change (it sets again), while burning wax is a chemical change (new gases, carbon dioxide and water vapour, form). Signs: {sg}.",
  "t3":"Ask: is this change fast or slow? Is it wanted or unwanted? (This one is {sp} and {gd}.)",
  "t4.ice":"Ice melting is a change of state: the water is the same substance, H₂O. Put it back in the freezer and it freezes again.",
  "t4.candle":"A candle shows both kinds: the wax near the flame melts and sets again (physical), and the wax vapour burns in air to make carbon dioxide and water (chemical).",
  "t4.rust":"Rusting is slow and unwanted: iron, oxygen and water form a new brown substance (iron oxide). Paint or oil keeps air and water away and slows it down.",
  "t4.curd":"Setting curd is slow and wanted: bacteria turn milk sugar into lactic acid, which thickens the milk. Curd cannot be turned back into milk.",
  "t4.apple":"A cut apple turns brown because substances in it react with oxygen in the air. Lemon juice on the slice slows this unwanted change.",
  "t4.crystal":"Crystals grow as water slowly evaporates from a saturated alum solution: a physical change. Dissolve the crystals in warm water and you are back where you started.",
  "t5":"Signs of a chemical change: gas bubbles, a colour change, heat or light given out, a new smell, or a solid forming in a liquid. One sign alone is not proof: boiling water also makes bubbles.",
  "t6":"Changes can be sorted in more ways: slow (rusting, ripening) or fast (burning paper); wanted (cooking, curd) or unwanted (rusting, food going bad).",
  "c.signs":"Signs of change","c.fresh":"fresh","c.air":"in air {tm} min","c.done":"{x} g of {m} g changed after {tm} min","c.full":"all of it: {d}",
  "q1":"On the board: {m} g of {o}, watched for {tm} min. Is it a physical or a chemical change? About how much has changed?",
  "s1a":"Look for signs: {sg}",
  "s1c":"If it changes at a steady rate: {m} × {tm} ÷ {d} = {x} g",
  "a1":"{k}; about {x} g changed",
  "q2":"{x}: is it a physical or a chemical change? Can it be reversed?",
  "s2b":"So: {k}, {r}",
  "c.butter":"Butter melting in a pan","c.boil":"Water boiling in a kettle","c.sugar":"Sugar dissolving in tea","c.paper":"Tearing a sheet of paper","c.band":"Stretching a rubber band",
  "c.wood":"Wood burning in a stove","c.egg":"Frying an egg","c.ripen":"A banana ripening","c.rusting":"A bicycle chain rusting","c.spoil":"Food going bad",
  "y.butter":"Solid butter becomes liquid butter: same substance, new state.","y.boil":"Liquid water becomes steam; steam cools back into water.","y.sugar":"The sugar is still there (the tea tastes sweet); evaporate the water and it comes back.",
  "y.paper":"The pieces are still paper: no new substance, even though you cannot join them again.","y.band":"It goes back to its shape when you let go: nothing new forms.",
  "y.wood":"Ash, smoke and gases form, with heat and light: new substances.","y.egg":"The clear egg white turns solid and white for good: the proteins have changed.","y.ripen":"Colour, taste and smell change as new substances form in the fruit.",
  "y.rusting":"A brown flaky substance (rust) forms on the iron.","y.spoil":"Bad smell, new colour and taste: microbes make new substances.",
  "q3":"{x}: is this change fast or slow? Is it wanted or unwanted?",
  "s3.f":"It happens in seconds or minutes: fast.","s3.s":"It takes hours, days or weeks: slow.",
  "s3g.w":"We want this change to happen.","s3g.u":"We try to stop or slow this change.","s3g.n":"It is neither good nor bad for us.",
  "q4":"{m} g of ice melts in a closed jar. What is the mass of the water? Is it a physical or a chemical change?",
  "s4a":"Melting changes only the state; the particles are the same H₂O.",
  "s4b":"Nothing enters or leaves the jar, so the mass stays {m} g.",
  "q5":"A candle burns away {r} g of wax every hour. How long does {m} g of wax last?",
  "s5a":"time = mass ÷ rate"
 },
 es:{
  "sw.dMin":"unos {x} min","sw.dH":"unas {x} horas","sw.i.ice":"Un cubito de hielo de {m} g (gramos) está en un plato. Lo observamos durante {tm} min (minutos).","sw.i.candle":"Se enciende una vela de {m} g. La vemos arder durante {tm} min (minutos).","sw.i.rust":"Un portón de hierro ({m} g de hierro) está a la intemperie, con lluvia y aire. Lo observamos durante {tm} min (minutos).","sw.i.curd":"Se remueve una cucharada de yogur en {m} g de leche tibia. Esperamos {tm} min (minutos).","sw.i.apple":"Se corta una rodaja de manzana de {m} g y se deja al aire durante {tm} min (minutos).","sw.i.crystal":"Se deja secar despacio un frasco de {m} g de disolución de alumbre. Esperamos {tm} min (minutos).","sw.idea":"En un <b>cambio físico</b> solo cambia la forma o el estado (sólido, líquido, gas): sigue siendo lo mismo. En un <b>cambio químico</b> se forma una sustancia nueva.","sw.none0":"A los 0 min todavía no ha cambiado nada.","sw.full":"Necesita {D} para cambiar del todo, así que ya han cambiado los {m} g.","sw.part":"Necesita {D} para cambiar del todo. A los {tm} min está hecho un {pc}%: <b>{x} g</b> de los {m} g.","sw.k.ice":"El agua sigue siendo agua, solo que ahora líquida: un <b>cambio físico</b>. Ponla en el congelador y se vuelve a congelar.","sw.k.candle":"De los dos tipos: la cera que se derrite es un cambio físico (vuelve a endurecerse), pero la cera que arde forma gases nuevos, dióxido de carbono y vapor de agua: <b>químico</b>.","sw.k.rust":"El hierro, el aire y el agua forman una sustancia nueva, marrón y escamosa, llamada óxido: un <b>cambio químico</b>. No se puede volver a convertir en hierro brillante.","sw.k.curd":"Unos seres vivos diminutos (bacterias) convierten la leche en yogur, una sustancia nueva y ácida: un <b>cambio químico</b>. El yogur no puede volver a ser leche.","sw.k.apple":"Algo de la manzana reacciona con el oxígeno del aire y forma una sustancia nueva marrón: un <b>cambio químico</b>.","sw.k.crystal":"El agua se seca y el alumbre vuelve a aparecer en cristales. Sigue siendo alumbre: un <b>cambio físico</b>. El agua tibia lo disuelve otra vez.","sw.sp.w":"Este cambio es {sp}, y es deseado.","sw.sp.u":"Este cambio es {sp}, y es no deseado.","sw.sp.n":"Este cambio es {sp}, y no es ni deseado ni indeseado.","sw.try":"Pruébalo: arrastra el control del tiempo y mira cuánto ha cambiado: {o}.",
  "name":"Cambios físicos y químicos","short":"cambio físico vs químico",
  "fsub":"físico: la misma sustancia, otra forma o estado;  químico: se forma una sustancia nueva",
  "idea":"En un cambio físico solo cambian la forma, el tamaño o el estado, y a menudo se puede revertir. En un cambio químico se forman sustancias nuevas; las señales son un gas, un cambio de color, calor o luz, o un olor nuevo.",
  "p.m":"masa del objeto","p.tm":"tiempo observado (min)","u.min":"{x} min","u.h":"{x} h",
  "ex.ice":"🧊 Cubito de hielo que se derrite","ex.candle":"🕯️ Una vela encendida","ex.rust":"🚪 Una reja de hierro que se oxida","ex.curd":"🥛 Leche que se vuelve cuajada","ex.apple":"🍎 Manzana cortada que se oscurece","ex.crystal":"💎 Cristales de alumbre que crecen",
  "ice.o":"cubito de hielo","candle.o":"cera de la vela","rust.o":"reja de hierro","curd.o":"leche","apple.o":"rodaja de manzana","crystal.o":"disolución de alumbre",
  "k.p":"cambio físico","k.c":"cambio químico","k.b":"de los dos tipos",
  "r.y":"reversible","r.n":"no reversible","r.b":"reversible en parte",
  "sp.f":"rápido","sp.s":"lento","gd.w":"deseado","gd.u":"no deseado","gd.n":"ni deseado ni indeseado",
  "sg.new":"sustancia nueva","sg.gas":"sale un gas","sg.col":"cambio de color","sg.heat":"calor y luz","sg.smell":"olor o sabor nuevo","sg.state":"cambio de estado o textura",
  "v.ch":"el cambio","v.kind":"tipo","v.done":"cambiado tras {tm} min","v.full":"tiempo para terminar","v.rev":"¿se puede revertir?","v.sp":"rapidez · ¿deseado?",
  "u.days":"unos {d} días",
  "t1":"Tras {tm} min, cerca del {pc} % de {o} ha cambiado: {x} g de {m} g.",
  "t2p":"Cambio físico: solo cambian la forma, el tamaño o el estado. No se forma ninguna sustancia nueva, así que a menudo se puede revertir.",
  "t2c":"Cambio químico: se forma una sustancia nueva. Señales aquí: {sg}. Normalmente no se puede revertir.",
  "t2b":"Los dos tipos a la vez: la cera que se derrite es un cambio físico (se vuelve a solidificar) y la cera que arde es un cambio químico (se forman gases nuevos: dióxido de carbono y vapor de agua). Señales: {sg}.",
  "t3":"Pregunta: ¿este cambio es rápido o lento? ¿Es deseado o no deseado? (Este es {sp} y {gd}.)",
  "t4.ice":"Cuando el hielo se derrite cambia de estado: el agua sigue siendo la misma sustancia, H₂O. Vuelve al congelador y se congela otra vez.",
  "t4.candle":"Una vela muestra los dos tipos: la cera junto a la llama se derrite y se vuelve a solidificar (físico), y el vapor de cera arde en el aire y forma dióxido de carbono y agua (químico).",
  "t4.rust":"La oxidación del hierro es lenta y no deseada: hierro, oxígeno y agua forman una sustancia marrón nueva (óxido de hierro). La pintura o el aceite apartan el aire y el agua y la frenan.",
  "t4.curd":"Hacer cuajada es lento y deseado: las bacterias convierten el azúcar de la leche en ácido láctico, que la espesa. La cuajada no vuelve a ser leche.",
  "t4.apple":"La manzana cortada se oscurece porque algunas de sus sustancias reaccionan con el oxígeno del aire. Un poco de jugo de limón frena este cambio no deseado.",
  "t4.crystal":"Los cristales crecen mientras el agua se evapora despacio de una disolución saturada de alumbre: un cambio físico. Disuelve los cristales en agua tibia y vuelves al principio.",
  "t5":"Señales de un cambio químico: burbujas de gas, cambio de color, calor o luz, un olor nuevo o un sólido que aparece en un líquido. Una sola señal no lo demuestra: el agua que hierve también hace burbujas.",
  "t6":"Los cambios se clasifican de más maneras: lentos (oxidación, maduración) o rápidos (papel que arde); deseados (cocinar, cuajada) o no deseados (oxidación, comida que se estropea).",
  "c.signs":"Señales de cambio","c.fresh":"recién cortada","c.air":"al aire {tm} min","c.done":"{x} g de {m} g cambiados tras {tm} min","c.full":"todo: {d}",
  "q1":"En la pizarra: {m} g de {o}, observados durante {tm} min. ¿Es un cambio físico o químico? ¿Cuánto ha cambiado, más o menos?",
  "s1a":"Busca señales: {sg}",
  "s1c":"Si cambia a ritmo constante: {m} × {tm} ÷ {d} = {x} g",
  "a1":"{k}; cerca de {x} g cambiados",
  "q2":"{x}: ¿es un cambio físico o químico? ¿Se puede revertir?",
  "s2b":"Entonces: {k}, {r}",
  "c.butter":"Mantequilla que se derrite en la sartén","c.boil":"Agua que hierve en la tetera","c.sugar":"Azúcar que se disuelve en el té","c.paper":"Romper una hoja de papel","c.band":"Estirar una liga elástica",
  "c.wood":"Leña que arde en una estufa","c.egg":"Freír un huevo","c.ripen":"Un plátano que madura","c.rusting":"Una cadena de bicicleta que se oxida","c.spoil":"Comida que se estropea",
  "y.butter":"La mantequilla sólida se vuelve líquida: la misma sustancia, otro estado.","y.boil":"El agua líquida se vuelve vapor; el vapor se enfría y vuelve a ser agua.","y.sugar":"El azúcar sigue ahí (el té sabe dulce); si se evapora el agua, vuelve a aparecer.",
  "y.paper":"Los trozos siguen siendo papel: no hay sustancia nueva, aunque no se puedan volver a unir.","y.band":"Vuelve a su forma al soltarla: no se forma nada nuevo.",
  "y.wood":"Se forman ceniza, humo y gases, con calor y luz: sustancias nuevas.","y.egg":"La clara transparente se vuelve sólida y blanca para siempre: las proteínas han cambiado.","y.ripen":"Cambian el color, el sabor y el olor porque se forman sustancias nuevas en la fruta.",
  "y.rusting":"Se forma una sustancia marrón y escamosa (herrumbre) sobre el hierro.","y.spoil":"Mal olor, color y sabor nuevos: los microbios forman sustancias nuevas.",
  "q3":"{x}: ¿este cambio es rápido o lento? ¿Es deseado o no deseado?",
  "s3.f":"Ocurre en segundos o minutos: rápido.","s3.s":"Tarda horas, días o semanas: lento.",
  "s3g.w":"Queremos que este cambio ocurra.","s3g.u":"Intentamos impedir o frenar este cambio.","s3g.n":"No es ni bueno ni malo para nosotros.",
  "q4":"{m} g de hielo se derriten en un frasco cerrado. ¿Cuál es la masa del agua? ¿Es un cambio físico o químico?",
  "s4a":"Al derretirse solo cambia el estado; las partículas siguen siendo H₂O.",
  "s4b":"Nada entra ni sale del frasco, así que la masa sigue siendo {m} g.",
  "q5":"Una vela gasta {r} g de cera cada hora. ¿Cuánto dura una vela de {m} g de cera?",
  "s5a":"tiempo = masa ÷ ritmo"
 },
 hi:{
  "sw.dMin":"लगभग {x} मिनट","sw.dH":"लगभग {x} घंटे","sw.i.ice":"{m} g (ग्राम) का बर्फ़ का टुकड़ा एक प्लेट पर रखा है। हम उसे {tm} min (मिनट) तक देखते हैं।","sw.i.candle":"{m} g की एक मोमबत्ती जलाई जाती है। हम उसे {tm} min (मिनट) तक जलते देखते हैं।","sw.i.rust":"लोहे का एक गेट ({m} g लोहा) बारिश और हवा में बाहर खड़ा है। हम उसे {tm} min (मिनट) तक देखते हैं।","sw.i.curd":"{m} g गुनगुने दूध में एक चम्मच दही मिलाया जाता है। हम {tm} min (मिनट) रुकते हैं।","sw.i.apple":"{m} g सेब का एक टुकड़ा काटकर {tm} min (मिनट) तक हवा में छोड़ दिया जाता है।","sw.i.crystal":"फिटकरी के घोल का {m} g का जार धीरे-धीरे सूखने के लिए छोड़ा जाता है। हम {tm} min (मिनट) रुकते हैं।","sw.idea":"<b>भौतिक परिवर्तन</b> में सिर्फ़ आकार या अवस्था (ठोस, द्रव, गैस) बदलती है: पदार्थ वही रहता है। <b>रासायनिक परिवर्तन</b> में एक नया पदार्थ बनता है।","sw.none0":"0 min पर अभी कुछ नहीं बदला है।","sw.full":"पूरा बदलने में {D} लगते हैं, इसलिए अब तक पूरा {m} g बदल चुका है।","sw.part":"पूरा बदलने में {D} लगते हैं। {tm} min बाद लगभग {pc}% हो चुका है: {m} g में से <b>{x} g</b>।","sw.k.ice":"पानी अब भी पानी है, बस अब द्रव है: एक <b>भौतिक परिवर्तन</b>। इसे फ़्रीज़र में रखिए तो यह फिर जम जाता है।","sw.k.candle":"दोनों प्रकार: मोम का पिघलना भौतिक है (वह फिर जम जाता है), पर मोम का जलना नई गैसें, कार्बन डाइऑक्साइड और जल-वाष्प, बनाता है: <b>रासायनिक</b>।","sw.k.rust":"लोहा, हवा और पानी मिलकर एक नया भूरा, परतदार पदार्थ बनाते हैं जिसे जंग कहते हैं: एक <b>रासायनिक परिवर्तन</b>। इसे फिर से चमकदार लोहा नहीं बनाया जा सकता।","sw.k.curd":"नन्हे जीव (जीवाणु) दूध को दही में बदलते हैं, एक नया खट्टा पदार्थ: एक <b>रासायनिक परिवर्तन</b>। दही फिर से दूध नहीं बन सकता।","sw.k.apple":"सेब के अंदर का पदार्थ हवा की ऑक्सीजन से अभिक्रिया करके एक नया भूरा पदार्थ बनाता है: एक <b>रासायनिक परिवर्तन</b>।","sw.k.crystal":"पानी सूख जाता है और फिटकरी क्रिस्टल बनकर लौट आती है। यह अब भी फिटकरी है: एक <b>भौतिक परिवर्तन</b>। गुनगुना पानी इसे फिर घोल देता है।","sw.sp.w":"यह परिवर्तन {sp} है, और वांछित है।","sw.sp.u":"यह परिवर्तन {sp} है, और अवांछित है।","sw.sp.n":"यह परिवर्तन {sp} है, और न वांछित है न अवांछित।","sw.try":"करके देखिए: समय वाला स्लाइडर खिसकाइए और देखिए कि कितना बदला: {o}।",
  "name":"भौतिक और रासायनिक परिवर्तन","short":"भौतिक बनाम रासायनिक परिवर्तन",
  "fsub":"भौतिक: वही पदार्थ, नया आकार या अवस्था;  रासायनिक: नया पदार्थ बनता है",
  "idea":"भौतिक परिवर्तन में केवल आकार, माप या अवस्था बदलती है, और प्रायः उसे उलटा जा सकता है। रासायनिक परिवर्तन में नए पदार्थ बनते हैं; इसके संकेत हैं गैस, रंग में बदलाव, ऊष्मा या प्रकाश, या नई गंध।",
  "p.m":"वस्तु का द्रव्यमान","p.tm":"देखने का समय (मिनट)","u.min":"{x} मिनट","u.h":"{x} घंटे",
  "ex.ice":"🧊 पिघलता बर्फ़ का टुकड़ा","ex.candle":"🕯️ जलती मोमबत्ती","ex.rust":"🚪 लोहे के गेट पर जंग","ex.curd":"🥛 दूध से दही जमना","ex.apple":"🍎 कटा सेब भूरा होना","ex.crystal":"💎 फिटकरी के क्रिस्टल उगाना",
  "ice.o":"बर्फ़ का टुकड़ा","candle.o":"मोमबत्ती का मोम","rust.o":"लोहे का गेट","curd.o":"दूध","apple.o":"सेब का टुकड़ा","crystal.o":"फिटकरी का विलयन",
  "k.p":"भौतिक परिवर्तन","k.c":"रासायनिक परिवर्तन","k.b":"दोनों प्रकार",
  "r.y":"उत्क्रमणीय","r.n":"अनुत्क्रमणीय","r.b":"आंशिक उत्क्रमणीय",
  "sp.f":"तेज़","sp.s":"धीमा","gd.w":"वांछित","gd.u":"अवांछित","gd.n":"न वांछित न अवांछित",
  "sg.new":"नया पदार्थ","sg.gas":"गैस निकलती है","sg.col":"रंग में बदलाव","sg.heat":"ऊष्मा और प्रकाश","sg.smell":"नई गंध या स्वाद","sg.state":"अवस्था या बनावट में बदलाव",
  "v.ch":"परिवर्तन","v.kind":"प्रकार","v.done":"{tm} मिनट में बदला","v.full":"पूरा होने का समय","v.rev":"क्या उलटा जा सकता है?","v.sp":"गति · वांछित?",
  "u.days":"लगभग {d} दिन",
  "t1":"{tm} मिनट बाद {o} का लगभग {pc} % बदल चुका है: {m} g में से {x} g।",
  "t2p":"भौतिक परिवर्तन: केवल आकार, माप या अवस्था बदलती है। कोई नया पदार्थ नहीं बनता, इसलिए प्रायः इसे उलटा जा सकता है।",
  "t2c":"रासायनिक परिवर्तन: नया पदार्थ बनता है। यहाँ संकेत: {sg}। प्रायः इसे उलटा नहीं जा सकता।",
  "t2b":"एक साथ दोनों प्रकार: मोम का पिघलना भौतिक परिवर्तन है (वह फिर जम जाता है), जबकि मोम का जलना रासायनिक परिवर्तन है (नई गैसें, कार्बन डाइऑक्साइड और जलवाष्प, बनती हैं)। संकेत: {sg}।",
  "t3":"पूछिए: यह परिवर्तन तेज़ है या धीमा? वांछित है या अवांछित? (यह {sp} और {gd} है।)",
  "t4.ice":"बर्फ़ का पिघलना अवस्था परिवर्तन है: पानी वही पदार्थ H₂O है। फ्रीज़र में रखें तो वह फिर जम जाता है।",
  "t4.candle":"मोमबत्ती में दोनों प्रकार दिखते हैं: लौ के पास मोम पिघलकर फिर जमता है (भौतिक), और मोम की वाष्प हवा में जलकर कार्बन डाइऑक्साइड और पानी बनाती है (रासायनिक)।",
  "t4.rust":"जंग लगना धीमा और अवांछित है: लोहा, ऑक्सीजन और पानी मिलकर नया भूरा पदार्थ (आयरन ऑक्साइड) बनाते हैं। पेंट या तेल हवा और पानी को दूर रखकर इसे धीमा करते हैं।",
  "t4.curd":"दही जमना धीमा और वांछित है: जीवाणु दूध की शर्करा को लैक्टिक अम्ल में बदलते हैं, जिससे दूध गाढ़ा होता है। दही फिर दूध नहीं बन सकता।",
  "t4.apple":"कटा सेब भूरा होता है क्योंकि उसके कुछ पदार्थ हवा की ऑक्सीजन से अभिक्रिया करते हैं। नींबू का रस लगाने से यह अवांछित परिवर्तन धीमा होता है।",
  "t4.crystal":"फिटकरी के संतृप्त विलयन से पानी धीरे-धीरे वाष्पित होता है और क्रिस्टल बढ़ते हैं: भौतिक परिवर्तन। क्रिस्टल गुनगुने पानी में घोलें तो फिर पहले जैसा।",
  "t5":"रासायनिक परिवर्तन के संकेत: गैस के बुलबुले, रंग में बदलाव, ऊष्मा या प्रकाश निकलना, नई गंध, या द्रव में ठोस बनना। केवल एक संकेत प्रमाण नहीं: उबलते पानी में भी बुलबुले बनते हैं।",
  "t6":"परिवर्तनों को और तरह से भी बाँटते हैं: धीमे (जंग, फल पकना) या तेज़ (कागज़ जलना); वांछित (खाना पकाना, दही) या अवांछित (जंग, खाना खराब होना)।",
  "c.signs":"परिवर्तन के संकेत","c.fresh":"ताज़ा","c.air":"हवा में {tm} मिनट","c.done":"{tm} मिनट में {m} g में से {x} g बदला","c.full":"पूरा: {d}",
  "q1":"बोर्ड पर: {m} g {o}, {tm} मिनट तक देखा गया। यह भौतिक परिवर्तन है या रासायनिक? लगभग कितना बदला?",
  "s1a":"संकेत देखिए: {sg}",
  "s1c":"यदि बदलाव एक समान दर से हो: {m} × {tm} ÷ {d} = {x} g",
  "a1":"{k}; लगभग {x} g बदला",
  "q2":"{x}: यह भौतिक परिवर्तन है या रासायनिक? क्या इसे उलटा जा सकता है?",
  "s2b":"इसलिए: {k}, {r}",
  "c.butter":"कड़ाही में मक्खन पिघलना","c.boil":"केतली में पानी उबलना","c.sugar":"चाय में चीनी घुलना","c.paper":"कागज़ फाड़ना","c.band":"रबर बैंड खींचना",
  "c.wood":"चूल्हे में लकड़ी जलना","c.egg":"अंडा तलना","c.ripen":"केला पकना","c.rusting":"साइकिल की चेन पर जंग","c.spoil":"खाना खराब होना",
  "y.butter":"ठोस मक्खन द्रव बनता है: वही पदार्थ, नई अवस्था।","y.boil":"पानी भाप बनता है; भाप ठंडी होकर फिर पानी बनती है।","y.sugar":"चीनी बनी रहती है (चाय मीठी लगती है); पानी वाष्पित करें तो वह फिर मिलती है।",
  "y.paper":"टुकड़े अब भी कागज़ हैं: कोई नया पदार्थ नहीं, भले ही उन्हें जोड़ न सकें।","y.band":"छोड़ने पर वह अपने आकार में लौट आता है: कुछ नया नहीं बनता।",
  "y.wood":"राख, धुआँ और गैसें बनती हैं, ऊष्मा और प्रकाश के साथ: नए पदार्थ।","y.egg":"पारदर्शी सफ़ेदी हमेशा के लिए ठोस और सफ़ेद हो जाती है: प्रोटीन बदल गए।","y.ripen":"रंग, स्वाद और गंध बदलते हैं क्योंकि फल में नए पदार्थ बनते हैं।",
  "y.rusting":"लोहे पर भूरी परतदार परत (जंग) बनती है।","y.spoil":"बुरी गंध, नया रंग और स्वाद: सूक्ष्मजीव नए पदार्थ बनाते हैं।",
  "q3":"{x}: यह परिवर्तन तेज़ है या धीमा? वांछित है या अवांछित?",
  "s3.f":"यह सेकंडों या मिनटों में होता है: तेज़।","s3.s":"इसमें घंटे, दिन या सप्ताह लगते हैं: धीमा।",
  "s3g.w":"हम चाहते हैं कि यह परिवर्तन हो।","s3g.u":"हम इसे रोकने या धीमा करने की कोशिश करते हैं।","s3g.n":"यह हमारे लिए न अच्छा है न बुरा।",
  "q4":"बंद जार में {m} g बर्फ़ पिघलती है। पानी का द्रव्यमान कितना है? यह भौतिक परिवर्तन है या रासायनिक?",
  "s4a":"पिघलने में केवल अवस्था बदलती है; कण वही H₂O हैं।",
  "s4b":"जार में न कुछ आता है न जाता है, इसलिए द्रव्यमान {m} g ही रहता है।",
  "q5":"एक मोमबत्ती हर घंटे {r} g मोम जलाती है। {m} g मोम कितने समय चलेगा?",
  "s5a":"समय = द्रव्यमान ÷ दर"
 },
 te:{
  "sw.dMin":"సుమారు {x} నిమిషాలు","sw.dH":"సుమారు {x} గంటలు","sw.i.ice":"{m} g (గ్రాములు) మంచు ముక్క ఒక పళ్లెంలో ఉంది. దాన్ని {tm} min (నిమిషాలు) గమనిస్తాం.","sw.i.candle":"{m} g కొవ్వొత్తిని వెలిగిస్తారు. అది {tm} min (నిమిషాలు) మండడం గమనిస్తాం.","sw.i.rust":"ఒక ఇనుప గేటు ({m} g ఇనుము) వర్షంలో, గాలిలో బయట ఉంది. దాన్ని {tm} min (నిమిషాలు) గమనిస్తాం.","sw.i.curd":"{m} g గోరువెచ్చని పాలలో ఒక చెంచా పెరుగు కలుపుతారు. {tm} min (నిమిషాలు) ఆగుతాం.","sw.i.apple":"{m} g ఆపిల్ ముక్కను కోసి {tm} min (నిమిషాలు) గాలిలో వదిలేస్తారు.","sw.i.crystal":"{m} g పటిక ద్రావణం ఉన్న సీసాను నెమ్మదిగా ఆరనిస్తారు. {tm} min (నిమిషాలు) ఆగుతాం.","sw.idea":"<b>భౌతిక మార్పులో</b> ఆకారం లేదా స్థితి (ఘన, ద్రవ, వాయు) మాత్రమే మారుతుంది: పదార్థం అదే. <b>రసాయన మార్పులో</b> కొత్త పదార్థం ఏర్పడుతుంది.","sw.none0":"0 min వద్ద ఇంకా ఏమీ మారలేదు.","sw.full":"పూర్తిగా మారడానికి {D} పడుతుంది, కాబట్టి ఇప్పటికే మొత్తం {m} g మారిపోయింది.","sw.part":"పూర్తిగా మారడానికి {D} పడుతుంది. {tm} min తర్వాత సుమారు {pc}% అయింది: {m} g లో <b>{x} g</b>.","sw.k.ice":"నీరు ఇంకా నీరే, ఇప్పుడు ద్రవంగా ఉంది అంతే: ఇది <b>భౌతిక మార్పు</b>. ఫ్రీజర్‌లో పెడితే మళ్లీ గడ్డకడుతుంది.","sw.k.candle":"రెండు రకాలు: మైనం కరగడం భౌతికం (మళ్లీ గట్టిపడుతుంది), కానీ మైనం మండడం కార్బన్ డయాక్సైడ్, నీటి ఆవిరి అనే కొత్త వాయువులను ఇస్తుంది: <b>రసాయన</b> మార్పు.","sw.k.rust":"ఇనుము, గాలి, నీరు కలిసి తుప్పు అనే కొత్త గోధుమ రంగు, పొరలుగా రాలే పదార్థం అవుతాయి: ఇది <b>రసాయన మార్పు</b>. దాన్ని మళ్లీ మెరిసే ఇనుముగా మార్చలేం.","sw.k.curd":"సూక్ష్మజీవులు (బ్యాక్టీరియా) పాలను పెరుగుగా మారుస్తాయి, అది కొత్త పుల్లని పదార్థం: ఇది <b>రసాయన మార్పు</b>. పెరుగు మళ్లీ పాలు కాలేదు.","sw.k.apple":"ఆపిల్‌లోని పదార్థం గాలిలోని ఆక్సిజన్‌తో చర్య జరిపి కొత్త గోధుమ రంగు పదార్థం ఏర్పరుస్తుంది: ఇది <b>రసాయన మార్పు</b>.","sw.k.crystal":"నీరు ఆరిపోయి పటిక స్ఫటికాలుగా తిరిగి వస్తుంది. అది ఇంకా పటికే: ఇది <b>భౌతిక మార్పు</b>. గోరువెచ్చని నీరు దాన్ని మళ్లీ కరిగిస్తుంది.","sw.sp.w":"ఇది {sp} మార్పు, అలాగే కోరదగిన మార్పు.","sw.sp.u":"ఇది {sp} మార్పు, అలాగే కోరదగని మార్పు.","sw.sp.n":"ఇది {sp} మార్పు; ఇది కోరదగినదీ కాదు, కోరదగనిదీ కాదు.","sw.try":"ప్రయత్నించండి: సమయం స్లైడర్‌ను లాగి ఎంత మారిందో చూడండి: {o}.",
  "name":"భౌతిక, రసాయన మార్పులు","short":"భౌతిక మార్పు, రసాయన మార్పు",
  "fsub":"భౌతికం: అదే పదార్థం, కొత్త ఆకారం లేదా స్థితి;  రసాయనికం: కొత్త పదార్థం ఏర్పడుతుంది",
  "idea":"భౌతిక మార్పులో ఆకారం, పరిమాణం లేదా స్థితి మాత్రమే మారుతుంది, తరచుగా దాన్ని తిరిగి పొందవచ్చు. రసాయన మార్పులో కొత్త పదార్థాలు ఏర్పడతాయి; వాయువు, రంగు మార్పు, ఉష్ణం లేదా కాంతి, కొత్త వాసన దాని సూచనలు.",
  "p.m":"వస్తువు ద్రవ్యరాశి","p.tm":"గమనించిన సమయం (నిమిషాలు)","u.min":"{x} నిమిషాలు","u.h":"{x} గంటలు",
  "ex.ice":"🧊 కరుగుతున్న మంచు ముక్క","ex.candle":"🕯️ మండుతున్న కొవ్వొత్తి","ex.rust":"🚪 ఇనుప గేటుకు తుప్పు","ex.curd":"🥛 పాలు పెరుగుగా మారడం","ex.apple":"🍎 కోసిన ఆపిల్ గోధుమ రంగుకు","ex.crystal":"💎 పటిక స్ఫటికాలు పెంచడం",
  "ice.o":"మంచు ముక్క","candle.o":"కొవ్వొత్తి మైనం","rust.o":"ఇనుప గేటు","curd.o":"పాలు","apple.o":"ఆపిల్ ముక్క","crystal.o":"పటిక ద్రావణం",
  "k.p":"భౌతిక మార్పు","k.c":"రసాయన మార్పు","k.b":"రెండు రకాలు",
  "r.y":"ద్విగత","r.n":"ఏకగత","r.b":"పాక్షికంగా ద్విగత",
  "sp.f":"వేగమైన","sp.s":"నెమ్మదైన","gd.w":"కోరదగిన","gd.u":"కోరదగని","gd.n":"కోరదగినదీ కాదు, కోరదగనిదీ కాదు",
  "sg.new":"కొత్త పదార్థం","sg.gas":"వాయువు విడుదల","sg.col":"రంగు మార్పు","sg.heat":"ఉష్ణం, కాంతి","sg.smell":"కొత్త వాసన లేదా రుచి","sg.state":"స్థితి లేదా ఆకృతి మార్పు",
  "v.ch":"మార్పు","v.kind":"రకం","v.done":"{tm} నిమిషాల్లో మారినది","v.full":"పూర్తి కావడానికి సమయం","v.rev":"తిరిగి పొందవచ్చా?","v.sp":"వేగం · కోరదగినదా?",
  "u.days":"సుమారు {d} రోజులు",
  "t1":"{tm} నిమిషాల తర్వాత {o} లో సుమారు {pc} % మారింది: {m} g లో {x} g.",
  "t2p":"భౌతిక మార్పు: ఆకారం, పరిమాణం లేదా స్థితి మాత్రమే మారుతుంది. కొత్త పదార్థం ఏర్పడదు, కాబట్టి తరచుగా తిరిగి పొందవచ్చు.",
  "t2c":"రసాయన మార్పు: కొత్త పదార్థం ఏర్పడుతుంది. ఇక్కడి సూచనలు: {sg}. సాధారణంగా దీన్ని తిరిగి పొందలేం.",
  "t2b":"ఒకేసారి రెండు రకాలు: మైనం కరగడం భౌతిక మార్పు (మళ్లీ గట్టిపడుతుంది), మైనం మండడం రసాయన మార్పు (కొత్త వాయువులు, కార్బన్ డయాక్సైడ్, నీటి ఆవిరి ఏర్పడతాయి). సూచనలు: {sg}.",
  "t3":"అడగండి: ఈ మార్పు వేగమైనదా నెమ్మదైనదా? కోరదగినదా కోరదగనిదా? (ఇది {sp}, {gd}.)",
  "t4.ice":"మంచు కరగడం స్థితి మార్పు: నీరు అదే పదార్థం H₂O. మళ్లీ ఫ్రీజర్‌లో పెడితే గడ్డకడుతుంది.",
  "t4.candle":"కొవ్వొత్తిలో రెండు రకాలూ కనిపిస్తాయి: మంట దగ్గర మైనం కరిగి మళ్లీ గట్టిపడుతుంది (భౌతికం), మైనం ఆవిరి గాలిలో మండి కార్బన్ డయాక్సైడ్, నీరు ఏర్పరుస్తుంది (రసాయనికం).",
  "t4.rust":"తుప్పు పట్టడం నెమ్మదైనది, కోరదగనిది: ఇనుము, ఆక్సిజన్, నీరు కలిసి కొత్త గోధుమ పదార్థం (ఐరన్ ఆక్సైడ్) ఏర్పడుతుంది. రంగు లేదా నూనె గాలి, నీటిని దూరంగా ఉంచి దాన్ని నెమ్మదిస్తాయి.",
  "t4.curd":"పెరుగు తోడుకోవడం నెమ్మదైనది, కోరదగినది: బ్యాక్టీరియా పాల చక్కెరను లాక్టిక్ ఆమ్లంగా మారుస్తాయి, అది పాలను చిక్కబరుస్తుంది. పెరుగు తిరిగి పాలుగా మారదు.",
  "t4.apple":"కోసిన ఆపిల్ గోధుమ రంగుకు మారుతుంది, ఎందుకంటే దానిలోని పదార్థాలు గాలిలోని ఆక్సిజన్‌తో చర్య జరుపుతాయి. నిమ్మరసం పూస్తే ఈ కోరదగని మార్పు నెమ్మదిస్తుంది.",
  "t4.crystal":"పటిక సంతృప్త ద్రావణం నుండి నీరు నెమ్మదిగా ఆవిరైనప్పుడు స్ఫటికాలు పెరుగుతాయి: భౌతిక మార్పు. స్ఫటికాలను గోరువెచ్చని నీటిలో కరిగిస్తే మళ్లీ మొదటి స్థితి.",
  "t5":"రసాయన మార్పు సూచనలు: వాయువు బుడగలు, రంగు మార్పు, ఉష్ణం లేదా కాంతి విడుదల, కొత్త వాసన, ద్రవంలో ఘనం ఏర్పడడం. ఒక్క సూచన రుజువు కాదు: మరుగుతున్న నీటిలోనూ బుడగలు వస్తాయి.",
  "t6":"మార్పులను ఇంకా విధాలుగా వర్గీకరిస్తాం: నెమ్మదైనవి (తుప్పు, పండడం) లేదా వేగమైనవి (కాగితం మండడం); కోరదగినవి (వంట, పెరుగు) లేదా కోరదగనివి (తుప్పు, ఆహారం పాడవడం).",
  "c.signs":"మార్పు సూచనలు","c.fresh":"తాజా","c.air":"గాలిలో {tm} నిమిషాలు","c.done":"{tm} నిమిషాల్లో {m} g లో {x} g మారింది","c.full":"మొత్తం: {d}",
  "q1":"బోర్డుపై: {m} g {o}, {tm} నిమిషాలు గమనించారు. ఇది భౌతిక మార్పా రసాయన మార్పా? సుమారు ఎంత మారింది?",
  "s1a":"సూచనలు చూడండి: {sg}",
  "s1c":"స్థిర రేటుతో మారితే: {m} × {tm} ÷ {d} = {x} g",
  "a1":"{k}; సుమారు {x} g మారింది",
  "q2":"{x}: ఇది భౌతిక మార్పా రసాయన మార్పా? తిరిగి పొందవచ్చా?",
  "s2b":"కాబట్టి: {k}, {r}",
  "c.butter":"బాణలిలో వెన్న కరగడం","c.boil":"కెటిల్‌లో నీరు మరగడం","c.sugar":"టీలో చక్కెర కరగడం","c.paper":"కాగితం చింపడం","c.band":"రబ్బరు బ్యాండు సాగదీయడం",
  "c.wood":"పొయ్యిలో కట్టెలు మండడం","c.egg":"గుడ్డు వేయించడం","c.ripen":"అరటిపండు పండడం","c.rusting":"సైకిల్ చైనుకు తుప్పు","c.spoil":"ఆహారం పాడవడం",
  "y.butter":"గట్టి వెన్న ద్రవంగా మారుతుంది: అదే పదార్థం, కొత్త స్థితి.","y.boil":"నీరు ఆవిరిగా మారుతుంది; ఆవిరి చల్లబడితే మళ్లీ నీరు.","y.sugar":"చక్కెర అక్కడే ఉంది (టీ తీయగా ఉంటుంది); నీటిని ఆవిరి చేస్తే మళ్లీ వస్తుంది.",
  "y.paper":"ముక్కలు ఇంకా కాగితమే: కొత్త పదార్థం లేదు, వాటిని తిరిగి అతికించలేకపోయినా.","y.band":"వదిలితే తన ఆకారానికి వస్తుంది: కొత్తది ఏమీ ఏర్పడదు.",
  "y.wood":"బూడిద, పొగ, వాయువులు ఏర్పడతాయి, ఉష్ణం, కాంతితో: కొత్త పదార్థాలు.","y.egg":"పారదర్శక తెల్లసొన శాశ్వతంగా గట్టిగా, తెల్లగా అవుతుంది: ప్రొటీన్లు మారాయి.","y.ripen":"పండులో కొత్త పదార్థాలు ఏర్పడి రంగు, రుచి, వాసన మారతాయి.",
  "y.rusting":"ఇనుముపై గోధుమ రంగు పొరలు (తుప్పు) ఏర్పడతాయి.","y.spoil":"చెడు వాసన, కొత్త రంగు, రుచి: సూక్ష్మజీవులు కొత్త పదార్థాలు చేస్తాయి.",
  "q3":"{x}: ఈ మార్పు వేగమైనదా నెమ్మదైనదా? కోరదగినదా కోరదగనిదా?",
  "s3.f":"ఇది సెకన్లు లేదా నిమిషాల్లో జరుగుతుంది: వేగమైనది.","s3.s":"దీనికి గంటలు, రోజులు లేదా వారాలు పడతాయి: నెమ్మదైనది.",
  "s3g.w":"ఈ మార్పు జరగాలని మనం కోరుకుంటాం.","s3g.u":"ఈ మార్పును ఆపడానికి లేదా నెమ్మదించడానికి ప్రయత్నిస్తాం.","s3g.n":"ఇది మనకు మంచీ కాదు, చెడూ కాదు.",
  "q4":"మూసిన జాడీలో {m} g మంచు కరుగుతుంది. నీటి ద్రవ్యరాశి ఎంత? ఇది భౌతిక మార్పా రసాయన మార్పా?",
  "s4a":"కరగడంలో స్థితి మాత్రమే మారుతుంది; కణాలు అవే H₂O.",
  "s4b":"జాడీలోకి ఏమీ రాదు, బయటకు పోదు, కాబట్టి ద్రవ్యరాశి {m} g గానే ఉంటుంది.",
  "q5":"ఒక కొవ్వొత్తి ప్రతి గంటకు {r} g మైనం కాలుస్తుంది. {m} g మైనం ఎంత సేపు వస్తుంది?",
  "s5a":"సమయం = ద్రవ్యరాశి ÷ రేటు"
 },
 ta:{
  "sw.dMin":"சுமார் {x} நிமிடம்","sw.dH":"சுமார் {x} மணி நேரம்","sw.i.ice":"{m} g (கிராம்) பனிக்கட்டி ஒரு தட்டில் உள்ளது. அதை {tm} min (நிமிடம்) கவனிக்கிறோம்.","sw.i.candle":"{m} g மெழுகுவர்த்தி ஏற்றப்படுகிறது. அது {tm} min (நிமிடம்) எரிவதைக் கவனிக்கிறோம்.","sw.i.rust":"ஓர் இரும்புக் கதவு ({m} g இரும்பு) மழையிலும் காற்றிலும் வெளியே நிற்கிறது. அதை {tm} min (நிமிடம்) கவனிக்கிறோம்.","sw.i.curd":"{m} g இளஞ்சூடான பாலில் ஒரு கரண்டி தயிர் கலக்கப்படுகிறது. {tm} min (நிமிடம்) காத்திருக்கிறோம்.","sw.i.apple":"{m} g ஆப்பிள் துண்டு வெட்டப்பட்டு {tm} min (நிமிடம்) காற்றில் விடப்படுகிறது.","sw.i.crystal":"{m} g படிகாரக் கரைசல் உள்ள ஜாடி மெதுவாக உலர விடப்படுகிறது. {tm} min (நிமிடம்) காத்திருக்கிறோம்.","sw.idea":"<b>இயற்பியல் மாற்றத்தில்</b> வடிவம் அல்லது நிலை (திண்மம், திரவம், வாயு) மட்டுமே மாறுகிறது: பொருள் அதேதான். <b>வேதியியல் மாற்றத்தில்</b> புதிய பொருள் உருவாகிறது.","sw.none0":"0 min இல் இன்னும் எதுவும் மாறவில்லை.","sw.full":"முழுமையாக மாற {D} ஆகிறது, எனவே இதுவரை முழு {m} g உம் மாறிவிட்டது.","sw.part":"முழுமையாக மாற {D} ஆகிறது. {tm} min க்குப் பிறகு சுமார் {pc}% முடிந்துள்ளது: {m} g இல் <b>{x} g</b>.","sw.k.ice":"நீர் இன்னும் நீர்தான், இப்போது திரவமாக உள்ளது அவ்வளவே: இது <b>இயற்பியல் மாற்றம்</b>. உறைவிப்பானில் வைத்தால் மீண்டும் உறைகிறது.","sw.k.candle":"இரண்டு வகையும்: மெழுகு உருகுவது இயற்பியல் (அது மீண்டும் கெட்டியாகிறது), ஆனால் மெழுகு எரிவது கார்பன் டைஆக்சைடு, நீராவி என்ற புதிய வாயுக்களைத் தருகிறது: <b>வேதியியல்</b> மாற்றம்.","sw.k.rust":"இரும்பு, காற்று, நீர் சேர்ந்து துரு என்ற புதிய பழுப்பு நிற, செதில் செதிலான பொருள் உருவாகிறது: இது <b>வேதியியல் மாற்றம்</b>. அதை மீண்டும் பளபளக்கும் இரும்பாக மாற்ற முடியாது.","sw.k.curd":"நுண்ணுயிரிகள் (பாக்டீரியா) பாலைத் தயிராக மாற்றுகின்றன, அது புதிய புளிப்புப் பொருள்: இது <b>வேதியியல் மாற்றம்</b>. தயிர் மீண்டும் பாலாக முடியாது.","sw.k.apple":"ஆப்பிளில் உள்ள பொருள் காற்றிலுள்ள ஆக்சிஜனுடன் வினைபுரிந்து புதிய பழுப்புப் பொருளை உருவாக்குகிறது: இது <b>வேதியியல் மாற்றம்</b>.","sw.k.crystal":"நீர் உலர்ந்து போய் படிகாரம் படிகங்களாகத் திரும்பி வருகிறது. அது இன்னும் படிகாரம்தான்: இது <b>இயற்பியல் மாற்றம்</b>. இளஞ்சூடான நீர் அதை மீண்டும் கரைக்கிறது.","sw.sp.w":"இது {sp} மாற்றம், மேலும் விரும்பத்தக்க மாற்றம்.","sw.sp.u":"இது {sp} மாற்றம், மேலும் விரும்பத்தகாத மாற்றம்.","sw.sp.n":"இது {sp} மாற்றம்; இது விரும்பத்தக்கதும் அல்ல, தகாததும் அல்ல.","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை இழுத்து எவ்வளவு மாறியுள்ளது என்று பாருங்கள்: {o}.",
  "name":"இயற்பியல், வேதியியல் மாற்றங்கள்","short":"இயற்பியல் மாற்றம், வேதியியல் மாற்றம்",
  "fsub":"இயற்பியல்: அதே பொருள், புதிய வடிவம் அல்லது நிலை;  வேதியியல்: புதிய பொருள் உருவாகிறது",
  "idea":"இயற்பியல் மாற்றத்தில் வடிவம், அளவு அல்லது நிலை மட்டும் மாறுகிறது; பெரும்பாலும் அதைத் திரும்பப் பெறலாம். வேதியியல் மாற்றத்தில் புதிய பொருள்கள் உருவாகின்றன; வாயு, நிற மாற்றம், வெப்பம் அல்லது ஒளி, புதிய மணம் அதன் அறிகுறிகள்.",
  "p.m":"பொருளின் நிறை","p.tm":"கவனித்த நேரம் (நிமிடம்)","u.min":"{x} நிமிடம்","u.h":"{x} மணி",
  "ex.ice":"🧊 உருகும் பனிக்கட்டி","ex.candle":"🕯️ எரியும் மெழுகுவர்த்தி","ex.rust":"🚪 துருப்பிடிக்கும் இரும்புக் கதவு","ex.curd":"🥛 பால் தயிராதல்","ex.apple":"🍎 வெட்டிய ஆப்பிள் பழுப்பாதல்","ex.crystal":"💎 படிகாரப் படிகங்கள் வளர்த்தல்",
  "ice.o":"பனிக்கட்டி","candle.o":"மெழுகு","rust.o":"இரும்புக் கதவு","curd.o":"பால்","apple.o":"ஆப்பிள் துண்டு","crystal.o":"படிகாரக் கரைசல்",
  "k.p":"இயற்பியல் மாற்றம்","k.c":"வேதியியல் மாற்றம்","k.b":"இரண்டு வகையும்",
  "r.y":"மீள்வினை","r.n":"மீளா வினை","r.b":"பகுதி மீள்வினை",
  "sp.f":"வேகமான","sp.s":"மெதுவான","gd.w":"விரும்பத்தக்க","gd.u":"விரும்பத்தகாத","gd.n":"விரும்பத்தக்கதும் அல்ல, தகாததும் அல்ல",
  "sg.new":"புதிய பொருள்","sg.gas":"வாயு வெளியேறுதல்","sg.col":"நிற மாற்றம்","sg.heat":"வெப்பமும் ஒளியும்","sg.smell":"புதிய மணம் அல்லது சுவை","sg.state":"நிலை அல்லது அமைப்பு மாற்றம்",
  "v.ch":"மாற்றம்","v.kind":"வகை","v.done":"{tm} நிமிடத்தில் மாறியது","v.full":"முடிய ஆகும் நேரம்","v.rev":"திரும்பப் பெறலாமா?","v.sp":"வேகம் · விரும்பத்தக்கதா?",
  "u.days":"சுமார் {d} நாள்கள்",
  "t1":"{tm} நிமிடத்துக்குப் பின் {o} இல் சுமார் {pc} % மாறியுள்ளது: {m} g இல் {x} g.",
  "t2p":"இயற்பியல் மாற்றம்: வடிவம், அளவு அல்லது நிலை மட்டும் மாறுகிறது. புதிய பொருள் உருவாவதில்லை; எனவே பெரும்பாலும் திரும்பப் பெறலாம்.",
  "t2c":"வேதியியல் மாற்றம்: புதிய பொருள் உருவாகிறது. இங்கே அறிகுறிகள்: {sg}. பொதுவாக இதைத் திரும்பப் பெற முடியாது.",
  "t2b":"ஒரே நேரத்தில் இரண்டு வகையும்: மெழுகு உருகுவது இயற்பியல் மாற்றம் (மீண்டும் கெட்டியாகும்), மெழுகு எரிவது வேதியியல் மாற்றம் (புதிய வாயுக்கள், கார்பன் டைஆக்சைடு, நீராவி, உருவாகின்றன). அறிகுறிகள்: {sg}.",
  "t3":"கேளுங்கள்: இந்த மாற்றம் வேகமானதா மெதுவானதா? விரும்பத்தக்கதா தகாததா? (இது {sp}, {gd}.)",
  "t4.ice":"பனிக்கட்டி உருகுவது நிலை மாற்றம்: நீர் அதே பொருள் H₂O. மீண்டும் உறைவிப்பானில் வைத்தால் உறைகிறது.",
  "t4.candle":"மெழுகுவர்த்தியில் இரண்டு வகையும் தெரியும்: சுடர் அருகே மெழுகு உருகி மீண்டும் கெட்டியாகிறது (இயற்பியல்), மெழுகு ஆவி காற்றில் எரிந்து கார்பன் டைஆக்சைடும் நீரும் உருவாக்குகிறது (வேதியியல்).",
  "t4.rust":"துருப்பிடித்தல் மெதுவானது, விரும்பத்தகாதது: இரும்பு, ஆக்சிஜன், நீர் சேர்ந்து புதிய பழுப்புப் பொருள் (இரும்பு ஆக்சைடு) உருவாகிறது. வண்ணம் அல்லது எண்ணெய் காற்றையும் நீரையும் தடுத்து அதை மெதுவாக்குகின்றன.",
  "t4.curd":"தயிர் உறைதல் மெதுவானது, விரும்பத்தக்கது: பாக்டீரியா பாலின் சர்க்கரையை லாக்டிக் அமிலமாக மாற்றுகின்றன; அது பாலைக் கெட்டியாக்குகிறது. தயிர் மீண்டும் பாலாகாது.",
  "t4.apple":"வெட்டிய ஆப்பிள் பழுப்பாகிறது, ஏனெனில் அதிலுள்ள பொருள்கள் காற்றின் ஆக்சிஜனுடன் வினைபுரிகின்றன. எலுமிச்சைச் சாறு தடவினால் இந்த விரும்பத்தகாத மாற்றம் மெதுவாகிறது.",
  "t4.crystal":"படிகாரத்தின் தெவிட்டிய கரைசலிலிருந்து நீர் மெதுவாக ஆவியாகும்போது படிகங்கள் வளர்கின்றன: இயற்பியல் மாற்றம். படிகங்களை வெதுவெதுப்பான நீரில் கரைத்தால் தொடக்க நிலைக்கே வருகிறோம்.",
  "t5":"வேதியியல் மாற்றத்தின் அறிகுறிகள்: வாயுக் குமிழ்கள், நிற மாற்றம், வெப்பம் அல்லது ஒளி வெளியேறுதல், புதிய மணம், திரவத்தில் திண்மம் உருவாதல். ஒரு அறிகுறி மட்டும் சான்றாகாது: கொதிக்கும் நீரிலும் குமிழ்கள் வருகின்றன.",
  "t6":"மாற்றங்களை மேலும் வகைப்படுத்தலாம்: மெதுவானவை (துருப்பிடித்தல், பழுத்தல்) அல்லது வேகமானவை (காகிதம் எரிதல்); விரும்பத்தக்கவை (சமையல், தயிர்) அல்லது தகாதவை (துரு, உணவு கெடுதல்).",
  "c.signs":"மாற்றத்தின் அறிகுறிகள்","c.fresh":"புதியது","c.air":"காற்றில் {tm} நிமிடம்","c.done":"{tm} நிமிடத்தில் {m} g இல் {x} g மாறியது","c.full":"முழுவதும்: {d}",
  "q1":"பலகையில்: {m} g {o}, {tm} நிமிடம் கவனிக்கப்பட்டது. இது இயற்பியல் மாற்றமா வேதியியல் மாற்றமா? சுமார் எவ்வளவு மாறியது?",
  "s1a":"அறிகுறிகளைப் பாருங்கள்: {sg}",
  "s1c":"சீரான வீதத்தில் மாறினால்: {m} × {tm} ÷ {d} = {x} g",
  "a1":"{k}; சுமார் {x} g மாறியது",
  "q2":"{x}: இது இயற்பியல் மாற்றமா வேதியியல் மாற்றமா? திரும்பப் பெறலாமா?",
  "s2b":"எனவே: {k}, {r}",
  "c.butter":"வாணலியில் வெண்ணெய் உருகுதல்","c.boil":"கெட்டிலில் நீர் கொதித்தல்","c.sugar":"தேநீரில் சர்க்கரை கரைதல்","c.paper":"காகிதத்தைக் கிழித்தல்","c.band":"ரப்பர் பட்டையை இழுத்தல்",
  "c.wood":"அடுப்பில் விறகு எரிதல்","c.egg":"முட்டை பொரித்தல்","c.ripen":"வாழைப்பழம் பழுத்தல்","c.rusting":"மிதிவண்டிச் சங்கிலி துருப்பிடித்தல்","c.spoil":"உணவு கெட்டுப்போதல்",
  "y.butter":"திட வெண்ணெய் திரவமாகிறது: அதே பொருள், புதிய நிலை.","y.boil":"நீர் நீராவியாகிறது; நீராவி குளிர்ந்து மீண்டும் நீராகிறது.","y.sugar":"சர்க்கரை அங்கேயே உள்ளது (தேநீர் இனிக்கிறது); நீரை ஆவியாக்கினால் மீண்டும் கிடைக்கும்.",
  "y.paper":"துண்டுகள் இன்னும் காகிதமே: புதிய பொருள் இல்லை, அவற்றை மீண்டும் ஒட்ட முடியாவிட்டாலும்.","y.band":"விட்டவுடன் தன் வடிவத்துக்குத் திரும்புகிறது: புதிதாக எதுவும் உருவாவதில்லை.",
  "y.wood":"சாம்பல், புகை, வாயுக்கள் உருவாகின்றன, வெப்பம், ஒளியுடன்: புதிய பொருள்கள்.","y.egg":"தெளிவான வெள்ளைக்கரு நிரந்தரமாகக் கெட்டியாகி வெண்மையாகிறது: புரதங்கள் மாறிவிட்டன.","y.ripen":"பழத்தில் புதிய பொருள்கள் உருவாவதால் நிறம், சுவை, மணம் மாறுகின்றன.",
  "y.rusting":"இரும்பின் மேல் பழுப்பு நிறச் செதில் பொருள் (துரு) உருவாகிறது.","y.spoil":"கெட்ட மணம், புதிய நிறம், சுவை: நுண்ணுயிரிகள் புதிய பொருள்களை உருவாக்குகின்றன.",
  "q3":"{x}: இந்த மாற்றம் வேகமானதா மெதுவானதா? விரும்பத்தக்கதா தகாததா?",
  "s3.f":"இது நொடிகளில் அல்லது நிமிடங்களில் நடக்கிறது: வேகமானது.","s3.s":"இதற்கு மணிநேரங்கள், நாள்கள் அல்லது வாரங்கள் ஆகும்: மெதுவானது.",
  "s3g.w":"இந்த மாற்றம் நடக்க வேண்டும் என விரும்புகிறோம்.","s3g.u":"இதைத் தடுக்க அல்லது மெதுவாக்க முயல்கிறோம்.","s3g.n":"இது நமக்கு நல்லதும் அல்ல, கெட்டதும் அல்ல.",
  "q4":"மூடிய ஜாடியில் {m} g பனிக்கட்டி உருகுகிறது. நீரின் நிறை என்ன? இது இயற்பியல் மாற்றமா வேதியியல் மாற்றமா?",
  "s4a":"உருகும்போது நிலை மட்டும் மாறுகிறது; துகள்கள் அதே H₂O.",
  "s4b":"ஜாடிக்குள் எதுவும் வருவதுமில்லை, போவதுமில்லை; எனவே நிறை {m} g ஆகவே இருக்கிறது.",
  "q5":"ஒரு மெழுகுவர்த்தி ஒவ்வொரு மணிநேரமும் {r} g மெழுகை எரிக்கிறது. {m} g மெழுகு எவ்வளவு நேரம் நீடிக்கும்?",
  "s5a":"நேரம் = நிறை ÷ வீதம்"
 },
 kn:{
  "sw.dMin":"ಸುಮಾರು {x} ನಿಮಿಷ","sw.dH":"ಸುಮಾರು {x} ಗಂಟೆ","sw.i.ice":"{m} g (ಗ್ರಾಂ) ಮಂಜುಗಡ್ಡೆಯ ತುಂಡು ತಟ್ಟೆಯ ಮೇಲಿದೆ. ಅದನ್ನು {tm} min (ನಿಮಿಷ) ಗಮನಿಸುತ್ತೇವೆ.","sw.i.candle":"{m} g ಮೇಣದಬತ್ತಿಯನ್ನು ಹಚ್ಚಲಾಗಿದೆ. ಅದು {tm} min (ನಿಮಿಷ) ಉರಿಯುವುದನ್ನು ಗಮನಿಸುತ್ತೇವೆ.","sw.i.rust":"ಒಂದು ಕಬ್ಬಿಣದ ಗೇಟ್ ({m} g ಕಬ್ಬಿಣ) ಮಳೆ ಮತ್ತು ಗಾಳಿಯಲ್ಲಿ ಹೊರಗೆ ನಿಂತಿದೆ. ಅದನ್ನು {tm} min (ನಿಮಿಷ) ಗಮನಿಸುತ್ತೇವೆ.","sw.i.curd":"{m} g ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿಗೆ ಒಂದು ಚಮಚ ಮೊಸರು ಬೆರೆಸಲಾಗುತ್ತದೆ. {tm} min (ನಿಮಿಷ) ಕಾಯುತ್ತೇವೆ.","sw.i.apple":"{m} g ಸೇಬಿನ ತುಂಡನ್ನು ಕತ್ತರಿಸಿ {tm} min (ನಿಮಿಷ) ಗಾಳಿಯಲ್ಲಿ ಬಿಡಲಾಗುತ್ತದೆ.","sw.i.crystal":"{m} g ಪಟಿಕದ ದ್ರಾವಣದ ಜಾಡಿಯನ್ನು ನಿಧಾನವಾಗಿ ಒಣಗಲು ಬಿಡಲಾಗುತ್ತದೆ. {tm} min (ನಿಮಿಷ) ಕಾಯುತ್ತೇವೆ.","sw.idea":"<b>ಭೌತಿಕ ಬದಲಾವಣೆಯಲ್ಲಿ</b> ಆಕಾರ ಅಥವಾ ಸ್ಥಿತಿ (ಘನ, ದ್ರವ, ಅನಿಲ) ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ: ವಸ್ತು ಅದೇ. <b>ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯಲ್ಲಿ</b> ಹೊಸ ವಸ್ತು ಉಂಟಾಗುತ್ತದೆ.","sw.none0":"0 min ನಲ್ಲಿ ಇನ್ನೂ ಏನೂ ಬದಲಾಗಿಲ್ಲ.","sw.full":"ಪೂರ್ತಿ ಬದಲಾಗಲು {D} ಬೇಕು, ಆದ್ದರಿಂದ ಈಗಾಗಲೇ ಎಲ್ಲಾ {m} g ಬದಲಾಗಿದೆ.","sw.part":"ಪೂರ್ತಿ ಬದಲಾಗಲು {D} ಬೇಕು. {tm} min ನಂತರ ಸುಮಾರು {pc}% ಆಗಿದೆ: {m} g ಯಲ್ಲಿ <b>{x} g</b>.","sw.k.ice":"ನೀರು ಇನ್ನೂ ನೀರೇ, ಈಗ ದ್ರವವಾಗಿದೆ ಅಷ್ಟೆ: ಇದು <b>ಭೌತಿಕ ಬದಲಾವಣೆ</b>. ಫ್ರೀಜರ್‌ನಲ್ಲಿ ಇಟ್ಟರೆ ಮತ್ತೆ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ.","sw.k.candle":"ಎರಡೂ ಬಗೆ: ಮೇಣ ಕರಗುವುದು ಭೌತಿಕ (ಅದು ಮತ್ತೆ ಗಟ್ಟಿಯಾಗುತ್ತದೆ), ಆದರೆ ಮೇಣ ಉರಿಯುವುದು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರಿನ ಆವಿ ಎಂಬ ಹೊಸ ಅನಿಲಗಳನ್ನು ಕೊಡುತ್ತದೆ: <b>ರಾಸಾಯನಿಕ</b> ಬದಲಾವಣೆ.","sw.k.rust":"ಕಬ್ಬಿಣ, ಗಾಳಿ ಮತ್ತು ನೀರು ಸೇರಿ ತುಕ್ಕು ಎಂಬ ಹೊಸ ಕಂದು, ಪದರ ಪದರವಾದ ವಸ್ತು ಉಂಟಾಗುತ್ತದೆ: ಇದು <b>ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ</b>. ಅದನ್ನು ಮತ್ತೆ ಹೊಳೆಯುವ ಕಬ್ಬಿಣವಾಗಿ ಮಾಡಲಾಗದು.","sw.k.curd":"ಸೂಕ್ಷ್ಮಜೀವಿಗಳು (ಬ್ಯಾಕ್ಟೀರಿಯಾ) ಹಾಲನ್ನು ಮೊಸರಾಗಿಸುತ್ತವೆ, ಅದು ಹೊಸ ಹುಳಿ ವಸ್ತು: ಇದು <b>ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ</b>. ಮೊಸರು ಮತ್ತೆ ಹಾಲಾಗದು.","sw.k.apple":"ಸೇಬಿನೊಳಗಿನ ವಸ್ತು ಗಾಳಿಯ ಆಕ್ಸಿಜನ್ ಜೊತೆ ಪ್ರತಿಕ್ರಿಯಿಸಿ ಹೊಸ ಕಂದು ವಸ್ತುವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ: ಇದು <b>ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ</b>.","sw.k.crystal":"ನೀರು ಒಣಗಿ ಹೋಗಿ ಪಟಿಕ ಹರಳುಗಳಾಗಿ ಮರಳುತ್ತದೆ. ಅದು ಇನ್ನೂ ಪಟಿಕವೇ: ಇದು <b>ಭೌತಿಕ ಬದಲಾವಣೆ</b>. ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರು ಅದನ್ನು ಮತ್ತೆ ಕರಗಿಸುತ್ತದೆ.","sw.sp.w":"ಇದು {sp} ಬದಲಾವಣೆ, ಮತ್ತು ಅಪೇಕ್ಷಣೀಯ ಬದಲಾವಣೆ.","sw.sp.u":"ಇದು {sp} ಬದಲಾವಣೆ, ಮತ್ತು ಅನಪೇಕ್ಷಣೀಯ ಬದಲಾವಣೆ.","sw.sp.n":"ಇದು {sp} ಬದಲಾವಣೆ; ಇದು ಅಪೇಕ್ಷಣೀಯವೂ ಅಲ್ಲ, ಅನಪೇಕ್ಷಣೀಯವೂ ಅಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಎಳೆದು ಎಷ್ಟು ಬದಲಾಗಿದೆ ನೋಡಿ: {o}.",
  "name":"ಭೌತಿಕ ಮತ್ತು ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಗಳು","short":"ಭೌತಿಕ ಬದಲಾವಣೆ, ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ",
  "fsub":"ಭೌತಿಕ: ಅದೇ ವಸ್ತು, ಹೊಸ ಆಕಾರ ಅಥವಾ ಸ್ಥಿತಿ;  ರಾಸಾಯನಿಕ: ಹೊಸ ವಸ್ತು ಉಂಟಾಗುತ್ತದೆ",
  "idea":"ಭೌತಿಕ ಬದಲಾವಣೆಯಲ್ಲಿ ಆಕಾರ, ಗಾತ್ರ ಅಥವಾ ಸ್ಥಿತಿ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ; ಹಲವು ಬಾರಿ ಅದನ್ನು ಹಿಂತಿರುಗಿಸಬಹುದು. ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯಲ್ಲಿ ಹೊಸ ವಸ್ತುಗಳು ಉಂಟಾಗುತ್ತವೆ; ಅನಿಲ, ಬಣ್ಣ ಬದಲಾವಣೆ, ಶಾಖ ಅಥವಾ ಬೆಳಕು, ಹೊಸ ವಾಸನೆ ಅದರ ಸೂಚನೆಗಳು.",
  "p.m":"ವಸ್ತುವಿನ ರಾಶಿ","p.tm":"ಗಮನಿಸಿದ ಸಮಯ (ನಿಮಿಷ)","u.min":"{x} ನಿಮಿಷ","u.h":"{x} ಗಂಟೆ",
  "ex.ice":"🧊 ಕರಗುತ್ತಿರುವ ಮಂಜುಗಡ್ಡೆ","ex.candle":"🕯️ ಉರಿಯುತ್ತಿರುವ ಮೇಣದಬತ್ತಿ","ex.rust":"🚪 ಕಬ್ಬಿಣದ ಗೇಟಿಗೆ ತುಕ್ಕು","ex.curd":"🥛 ಹಾಲು ಮೊಸರಾಗುವುದು","ex.apple":"🍎 ಕತ್ತರಿಸಿದ ಸೇಬು ಕಂದಾಗುವುದು","ex.crystal":"💎 ಪಟಿಕದ ಹರಳುಗಳನ್ನು ಬೆಳೆಸುವುದು",
  "ice.o":"ಮಂಜುಗಡ್ಡೆ","candle.o":"ಮೇಣ","rust.o":"ಕಬ್ಬಿಣದ ಗೇಟು","curd.o":"ಹಾಲು","apple.o":"ಸೇಬಿನ ತುಂಡು","crystal.o":"ಪಟಿಕದ ದ್ರಾವಣ",
  "k.p":"ಭೌತಿಕ ಬದಲಾವಣೆ","k.c":"ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ","k.b":"ಎರಡೂ ಬಗೆ",
  "r.y":"ಹಿಮ್ಮುಖ","r.n":"ಅಹಿಮ್ಮುಖ","r.b":"ಭಾಗಶಃ ಹಿಮ್ಮುಖ",
  "sp.f":"ವೇಗದ","sp.s":"ನಿಧಾನದ","gd.w":"ಅಪೇಕ್ಷಣೀಯ","gd.u":"ಅನಪೇಕ್ಷಣೀಯ","gd.n":"ಅಪೇಕ್ಷಣೀಯವೂ ಅಲ್ಲ, ಅನಪೇಕ್ಷಣೀಯವೂ ಅಲ್ಲ",
  "sg.new":"ಹೊಸ ವಸ್ತು","sg.gas":"ಅನಿಲ ಬಿಡುಗಡೆ","sg.col":"ಬಣ್ಣ ಬದಲಾವಣೆ","sg.heat":"ಶಾಖ ಮತ್ತು ಬೆಳಕು","sg.smell":"ಹೊಸ ವಾಸನೆ ಅಥವಾ ರುಚಿ","sg.state":"ಸ್ಥಿತಿ ಅಥವಾ ರಚನೆಯ ಬದಲಾವಣೆ",
  "v.ch":"ಬದಲಾವಣೆ","v.kind":"ಬಗೆ","v.done":"{tm} ನಿಮಿಷದಲ್ಲಿ ಬದಲಾದದ್ದು","v.full":"ಪೂರ್ಣಗೊಳ್ಳುವ ಸಮಯ","v.rev":"ಹಿಂತಿರುಗಿಸಬಹುದೇ?","v.sp":"ವೇಗ · ಅಪೇಕ್ಷಣೀಯವೇ?",
  "u.days":"ಸುಮಾರು {d} ದಿನಗಳು",
  "t1":"{tm} ನಿಮಿಷದ ನಂತರ {o} ಯಲ್ಲಿ ಸುಮಾರು {pc} % ಬದಲಾಗಿದೆ: {m} g ಯಲ್ಲಿ {x} g.",
  "t2p":"ಭೌತಿಕ ಬದಲಾವಣೆ: ಆಕಾರ, ಗಾತ್ರ ಅಥವಾ ಸ್ಥಿತಿ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ. ಹೊಸ ವಸ್ತು ಉಂಟಾಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಹಲವು ಬಾರಿ ಹಿಂತಿರುಗಿಸಬಹುದು.",
  "t2c":"ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ: ಹೊಸ ವಸ್ತು ಉಂಟಾಗುತ್ತದೆ. ಇಲ್ಲಿನ ಸೂಚನೆಗಳು: {sg}. ಸಾಮಾನ್ಯವಾಗಿ ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗದು.",
  "t2b":"ಒಂದೇ ಸಮಯದಲ್ಲಿ ಎರಡೂ ಬಗೆ: ಮೇಣ ಕರಗುವುದು ಭೌತಿಕ ಬದಲಾವಣೆ (ಮತ್ತೆ ಗಟ್ಟಿಯಾಗುತ್ತದೆ), ಮೇಣ ಉರಿಯುವುದು ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ (ಹೊಸ ಅನಿಲಗಳು, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರಾವಿ, ಉಂಟಾಗುತ್ತವೆ). ಸೂಚನೆಗಳು: {sg}.",
  "t3":"ಕೇಳಿ: ಈ ಬದಲಾವಣೆ ವೇಗದ್ದೇ ನಿಧಾನದ್ದೇ? ಅಪೇಕ್ಷಣೀಯವೇ ಅನಪೇಕ್ಷಣೀಯವೇ? (ಇದು {sp}, {gd}.)",
  "t4.ice":"ಮಂಜುಗಡ್ಡೆ ಕರಗುವುದು ಸ್ಥಿತಿ ಬದಲಾವಣೆ: ನೀರು ಅದೇ ವಸ್ತು H₂O. ಮತ್ತೆ ಫ್ರೀಜರ್‌ನಲ್ಲಿ ಇಟ್ಟರೆ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ.",
  "t4.candle":"ಮೇಣದಬತ್ತಿಯಲ್ಲಿ ಎರಡೂ ಬಗೆ ಕಾಣುತ್ತವೆ: ಜ್ವಾಲೆಯ ಹತ್ತಿರ ಮೇಣ ಕರಗಿ ಮತ್ತೆ ಗಟ್ಟಿಯಾಗುತ್ತದೆ (ಭೌತಿಕ), ಮೇಣದ ಆವಿ ಗಾಳಿಯಲ್ಲಿ ಉರಿದು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು ಉಂಟಾಗುತ್ತವೆ (ರಾಸಾಯನಿಕ).",
  "t4.rust":"ತುಕ್ಕು ಹಿಡಿಯುವುದು ನಿಧಾನ ಮತ್ತು ಅನಪೇಕ್ಷಣೀಯ: ಕಬ್ಬಿಣ, ಆಮ್ಲಜನಕ, ನೀರು ಸೇರಿ ಹೊಸ ಕಂದು ವಸ್ತು (ಐರನ್ ಆಕ್ಸೈಡ್) ಉಂಟಾಗುತ್ತದೆ. ಬಣ್ಣ ಅಥವಾ ಎಣ್ಣೆ ಗಾಳಿ, ನೀರನ್ನು ದೂರವಿಟ್ಟು ಅದನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತವೆ.",
  "t4.curd":"ಮೊಸರು ಹೆಪ್ಪಾಗುವುದು ನಿಧಾನ ಮತ್ತು ಅಪೇಕ್ಷಣೀಯ: ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹಾಲಿನ ಸಕ್ಕರೆಯನ್ನು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲವಾಗಿ ಬದಲಿಸುತ್ತವೆ; ಅದು ಹಾಲನ್ನು ದಪ್ಪಗೊಳಿಸುತ್ತದೆ. ಮೊಸರು ಮತ್ತೆ ಹಾಲಾಗುವುದಿಲ್ಲ.",
  "t4.apple":"ಕತ್ತರಿಸಿದ ಸೇಬು ಕಂದಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಕೆಲವು ವಸ್ತುಗಳು ಗಾಳಿಯ ಆಮ್ಲಜನಕದೊಂದಿಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ. ನಿಂಬೆ ರಸ ಹಚ್ಚಿದರೆ ಈ ಅನಪೇಕ್ಷಣೀಯ ಬದಲಾವಣೆ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "t4.crystal":"ಪಟಿಕದ ಸಂತೃಪ್ತ ದ್ರಾವಣದಿಂದ ನೀರು ನಿಧಾನವಾಗಿ ಆವಿಯಾದಂತೆ ಹರಳುಗಳು ಬೆಳೆಯುತ್ತವೆ: ಭೌತಿಕ ಬದಲಾವಣೆ. ಹರಳುಗಳನ್ನು ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿದರೆ ಮೊದಲಿನ ಸ್ಥಿತಿಗೇ ಬರುತ್ತೇವೆ.",
  "t5":"ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯ ಸೂಚನೆಗಳು: ಅನಿಲದ ಗುಳ್ಳೆಗಳು, ಬಣ್ಣ ಬದಲಾವಣೆ, ಶಾಖ ಅಥವಾ ಬೆಳಕು ಬಿಡುಗಡೆ, ಹೊಸ ವಾಸನೆ, ದ್ರವದಲ್ಲಿ ಘನ ಉಂಟಾಗುವುದು. ಒಂದೇ ಸೂಚನೆ ಪುರಾವೆಯಲ್ಲ: ಕುದಿಯುವ ನೀರಿನಲ್ಲೂ ಗುಳ್ಳೆಗಳು ಬರುತ್ತವೆ.",
  "t6":"ಬದಲಾವಣೆಗಳನ್ನು ಇನ್ನೂ ಬಗೆಗಳಲ್ಲಿ ವಿಂಗಡಿಸಬಹುದು: ನಿಧಾನ (ತುಕ್ಕು, ಹಣ್ಣಾಗುವುದು) ಅಥವಾ ವೇಗ (ಕಾಗದ ಉರಿಯುವುದು); ಅಪೇಕ್ಷಣೀಯ (ಅಡುಗೆ, ಮೊಸರು) ಅಥವಾ ಅನಪೇಕ್ಷಣೀಯ (ತುಕ್ಕು, ಆಹಾರ ಕೆಡುವುದು).",
  "c.signs":"ಬದಲಾವಣೆಯ ಸೂಚನೆಗಳು","c.fresh":"ತಾಜಾ","c.air":"ಗಾಳಿಯಲ್ಲಿ {tm} ನಿಮಿಷ","c.done":"{tm} ನಿಮಿಷದಲ್ಲಿ {m} g ಯಲ್ಲಿ {x} g ಬದಲಾಗಿದೆ","c.full":"ಪೂರ್ತಿ: {d}",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {o}, {tm} ನಿಮಿಷ ಗಮನಿಸಲಾಗಿದೆ. ಇದು ಭೌತಿಕ ಬದಲಾವಣೆಯೇ ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯೇ? ಸುಮಾರು ಎಷ್ಟು ಬದಲಾಗಿದೆ?",
  "s1a":"ಸೂಚನೆಗಳನ್ನು ನೋಡಿ: {sg}",
  "s1c":"ಸ್ಥಿರ ದರದಲ್ಲಿ ಬದಲಾದರೆ: {m} × {tm} ÷ {d} = {x} g",
  "a1":"{k}; ಸುಮಾರು {x} g ಬದಲಾಗಿದೆ",
  "q2":"{x}: ಇದು ಭೌತಿಕ ಬದಲಾವಣೆಯೇ ರಾಸಾಯನಿಕ ಬದಲಾವಣೆಯೇ? ಹಿಂತಿರುಗಿಸಬಹುದೇ?",
  "s2b":"ಆದ್ದರಿಂದ: {k}, {r}",
  "c.butter":"ಬಾಣಲೆಯಲ್ಲಿ ಬೆಣ್ಣೆ ಕರಗುವುದು","c.boil":"ಕೆಟಲ್‌ನಲ್ಲಿ ನೀರು ಕುದಿಯುವುದು","c.sugar":"ಚಹಾದಲ್ಲಿ ಸಕ್ಕರೆ ಕರಗುವುದು","c.paper":"ಕಾಗದ ಹರಿಯುವುದು","c.band":"ರಬ್ಬರ್ ಪಟ್ಟಿ ಎಳೆಯುವುದು",
  "c.wood":"ಒಲೆಯಲ್ಲಿ ಸೌದೆ ಉರಿಯುವುದು","c.egg":"ಮೊಟ್ಟೆ ಹುರಿಯುವುದು","c.ripen":"ಬಾಳೆಹಣ್ಣು ಹಣ್ಣಾಗುವುದು","c.rusting":"ಸೈಕಲ್ ಚೈನಿಗೆ ತುಕ್ಕು","c.spoil":"ಆಹಾರ ಕೆಡುವುದು",
  "y.butter":"ಗಟ್ಟಿ ಬೆಣ್ಣೆ ದ್ರವವಾಗುತ್ತದೆ: ಅದೇ ವಸ್ತು, ಹೊಸ ಸ್ಥಿತಿ.","y.boil":"ನೀರು ಹಬೆಯಾಗುತ್ತದೆ; ಹಬೆ ತಣ್ಣಗಾದರೆ ಮತ್ತೆ ನೀರು.","y.sugar":"ಸಕ್ಕರೆ ಅಲ್ಲೇ ಇದೆ (ಚಹಾ ಸಿಹಿ); ನೀರನ್ನು ಆವಿಯಾಗಿಸಿದರೆ ಮತ್ತೆ ಸಿಗುತ್ತದೆ.",
  "y.paper":"ತುಂಡುಗಳು ಇನ್ನೂ ಕಾಗದವೇ: ಹೊಸ ವಸ್ತು ಇಲ್ಲ, ಅವನ್ನು ಮತ್ತೆ ಜೋಡಿಸಲಾಗದಿದ್ದರೂ.","y.band":"ಬಿಟ್ಟರೆ ತನ್ನ ಆಕಾರಕ್ಕೆ ಮರಳುತ್ತದೆ: ಹೊಸದೇನೂ ಉಂಟಾಗುವುದಿಲ್ಲ.",
  "y.wood":"ಬೂದಿ, ಹೊಗೆ, ಅನಿಲಗಳು ಉಂಟಾಗುತ್ತವೆ, ಶಾಖ ಮತ್ತು ಬೆಳಕಿನೊಂದಿಗೆ: ಹೊಸ ವಸ್ತುಗಳು.","y.egg":"ಪಾರದರ್ಶಕ ಬಿಳಿಭಾಗ ಶಾಶ್ವತವಾಗಿ ಗಟ್ಟಿ, ಬಿಳಿಯಾಗುತ್ತದೆ: ಪ್ರೋಟೀನ್‌ಗಳು ಬದಲಾಗಿವೆ.","y.ripen":"ಹಣ್ಣಿನಲ್ಲಿ ಹೊಸ ವಸ್ತುಗಳು ಉಂಟಾಗಿ ಬಣ್ಣ, ರುಚಿ, ವಾಸನೆ ಬದಲಾಗುತ್ತವೆ.",
  "y.rusting":"ಕಬ್ಬಿಣದ ಮೇಲೆ ಕಂದು ಪದರದ ವಸ್ತು (ತುಕ್ಕು) ಉಂಟಾಗುತ್ತದೆ.","y.spoil":"ಕೆಟ್ಟ ವಾಸನೆ, ಹೊಸ ಬಣ್ಣ, ರುಚಿ: ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಹೊಸ ವಸ್ತುಗಳನ್ನು ಮಾಡುತ್ತವೆ.",
  "q3":"{x}: ಈ ಬದಲಾವಣೆ ವೇಗದ್ದೇ ನಿಧಾನದ್ದೇ? ಅಪೇಕ್ಷಣೀಯವೇ ಅನಪೇಕ್ಷಣೀಯವೇ?",
  "s3.f":"ಇದು ಸೆಕೆಂಡುಗಳು ಅಥವಾ ನಿಮಿಷಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ: ವೇಗದ್ದು.","s3.s":"ಇದಕ್ಕೆ ಗಂಟೆಗಳು, ದಿನಗಳು ಅಥವಾ ವಾರಗಳು ಬೇಕು: ನಿಧಾನದ್ದು.",
  "s3g.w":"ಈ ಬದಲಾವಣೆ ನಡೆಯಬೇಕೆಂದು ನಾವು ಬಯಸುತ್ತೇವೆ.","s3g.u":"ಇದನ್ನು ತಡೆಯಲು ಅಥವಾ ನಿಧಾನಗೊಳಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.","s3g.n":"ಇದು ನಮಗೆ ಒಳ್ಳೆಯದೂ ಅಲ್ಲ, ಕೆಟ್ಟದೂ ಅಲ್ಲ.",
  "q4":"ಮುಚ್ಚಿದ ಜಾಡಿಯಲ್ಲಿ {m} g ಮಂಜುಗಡ್ಡೆ ಕರಗುತ್ತದೆ. ನೀರಿನ ರಾಶಿ ಎಷ್ಟು? ಇದು ಭೌತಿಕ ಬದಲಾವಣೆಯೇ ರಾಸಾಯನಿಕವೇ?",
  "s4a":"ಕರಗುವಾಗ ಸ್ಥಿತಿ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ; ಕಣಗಳು ಅದೇ H₂O.",
  "s4b":"ಜಾಡಿಯೊಳಗೆ ಏನೂ ಬರುವುದಿಲ್ಲ, ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ರಾಶಿ {m} g ಆಗಿಯೇ ಇರುತ್ತದೆ.",
  "q5":"ಒಂದು ಮೇಣದಬತ್ತಿ ಪ್ರತಿ ಗಂಟೆಗೆ {r} g ಮೇಣ ಉರಿಸುತ್ತದೆ. {m} g ಮೇಣ ಎಷ್ಟು ಸಮಯ ಬರುತ್ತದೆ?",
  "s5a":"ಸಮಯ = ರಾಶಿ ÷ ದರ"
 }
},
kw:{
  en:{rb:[],mw:["min"],hw:["h","hour","hr"],law:["physical change","chemical change","physical or chemical","reversible change","irreversible change","desirable change","undesirable change","signs of a chemical"],
    ex:{ice:["ice cube","ice melting","melting ice"],candle:["candle"],rust:["rusting gate","rusty gate","gate rusting","iron gate"],curd:["milk to curd","milk into curd","curd forming"],apple:["apple turns brown","apple turning brown","cut apple","brown apple"],crystal:["alum crystal","alum","fitkari","growing crystals"]},
    param:{m:["mass"],tm:["time"]}},
  es:{rb:["cambio físico","cambio químico"],mw:["min"],hw:["h","hora"],law:["cambio físico","cambio químico","físico o químico","cambio reversible","cambio irreversible"],
    ex:{ice:["cubito de hielo","hielo que se derrite","hielo"],candle:["vela"],rust:["reja","se oxida","oxidación del hierro"],curd:["cuajada","leche cuajada"],apple:["manzana"],crystal:["alumbre","cristales de alumbre"]},
    param:{}},
  hi:{rb:["भौतिक परिवर्तन","रासायनिक परिवर्तन"],mw:["मिनट"],hw:["घंटे","घंटा"],law:["भौतिक परिवर्तन","रासायनिक परिवर्तन","उत्क्रमणीय","अनुत्क्रमणीय"],
    ex:{ice:["बर्फ़","बर्फ"],candle:["मोमबत्ती"],rust:["जंग","लोहे का गेट"],curd:["दही"],apple:["सेब"],crystal:["फिटकरी"]},
    param:{}},
  te:{rb:["భౌతిక మార్పు","రసాయన మార్పు"],mw:["నిమిష"],hw:["గంట"],law:["భౌతిక మార్పు","రసాయన మార్పు","భౌతిక, రసాయన మార్పు","ద్విగత","ఏకగత"],
    ex:{ice:["మంచు"],candle:["కొవ్వొత్తి"],rust:["తుప్పు","ఇనుప గేటు"],curd:["పెరుగు"],apple:["ఆపిల్"],crystal:["పటిక"]},
    param:{}},
  ta:{rb:["இயற்பியல் மாற்றம","வேதியியல் மாற்றம"],mw:["நிமிட"],hw:["மணி"],law:["இயற்பியல் மாற்றம","வேதியியல் மாற்றம","மீள்வினை","மீளா வினை"],
    ex:{ice:["பனிக்கட்டி"],candle:["மெழுகுவர்த்தி"],rust:["துருப்பிடி","இரும்புக் கதவு"],curd:["தயிர்"],apple:["ஆப்பிள்"],crystal:["படிகார"]},
    param:{}},
  kn:{rb:["ಭೌತಿಕ ಬದಲಾವಣೆ","ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ"],mw:["ನಿಮಿಷ"],hw:["ಗಂಟೆ"],law:["ಭೌತಿಕ ಬದಲಾವಣೆ","ರಾಸಾಯನಿಕ ಬದಲಾವಣೆ","ಹಿಮ್ಮುಖ","ಅಹಿಮ್ಮುಖ"],
    ex:{ice:["ಮಂಜುಗಡ್ಡೆ"],candle:["ಮೇಣದಬತ್ತಿ"],rust:["ತುಕ್ಕು","ಕಬ್ಬಿಣದ ಗೇಟ"],curd:["ಮೊಸರ"],apple:["ಸೇಬ"],crystal:["ಪಟಿಕ"]},
    param:{}}
}
}));
})(window.TB);
