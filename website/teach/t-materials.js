// Materials Around Us: Sorting by Properties — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after editing.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='materials', tx=TB.tr(ID);
const MATS=['🪵','🪟','🔩','🧴','📄','🧂','🍬','🏖️','🧶','🪨'], TESTS=['✨','💪','💧','🔦','🌊','📋'];
// key, lustrous, hard, solubility (g in 100 mL water, 0 = insoluble), light (tr / tl / op), floats
const P={'🪵':['wood',0,1,0,'op',1],'🪟':['glass',0,1,0,'tr',0],'🔩':['iron',1,1,0,'op',0],'🧴':['plastic',0,0,0,'tl',1],'📄':['paper',0,0,0,'op',1],
  '🧂':['salt',0,0,36,'tl',0],'🍬':['sugar',0,0,200,'tl',0],'🏖️':['sand',0,1,0,'op',0],'🧶':['cotton',0,0,0,'op',1],'🪨':['stone',0,1,0,'op',0]};
const TK={'✨':'lus','💪':'hard','💧':'sol','🔦':'light','🌊':'float','📋':'table'};
const ODD=[[['🔩','🪟','🪨','🧶'],'🧶','hard'],[['🧂','🍬','🏖️'],'🏖️','sol'],[['🪵','🧴','🧶','🪨'],'🪨','float'],[['🪟','🧴','🪵'],'🪵','light'],[['🔩','🪵','📄','🧶'],'🔩','lus']];
const ease=u=>u*u*(3-2*u);
const row=m=>P[m]||P['🪵'];
TB.topic({
id:ID, subj:'chem', ord:0.3, short:"✨ 💪 💧 🔦 🌊",
hint:["mass"],
route:[{kw:'mtb', s:12}],   // material-property words beat solubility curves, density and metals
formula:'✨ 💪 💧 🔦 🌊',
params:{ mat:{l:'p.mat',choice:MATS}, test:{l:'p.test',choice:TESTS}, g:{l:'p.g',u:'g',min:1,max:60,step:1,kind:'mass'} },
examples:[
  {id:'kitchen',set:{mat:'🍬',test:'💧',g:20}},
  {id:'window',set:{mat:'🪟',test:'🔦',g:10}},
  {id:'toolbox',set:{mat:'🔩',test:'✨',g:10}},
  {id:'playground',set:{mat:'🪨',test:'💪',g:10}},
  {id:'pond',set:{mat:'🪵',test:'🌊',g:10}},
  {id:'sorting',set:{mat:'🧴',test:'📋',g:10}}
],
calc(p){ const R=row(p.mat), g=clamp(+p.g||1,1,60), sol=R[3], dis=Math.min(g,sol); return {k:R[0],lus:R[1],hard:R[2],sol,light:R[4],float:R[5],g,dis,left:g-dis,test:TK[p.test]||'lus'}; },
vals(p,r,ex){ const m=tx('m.'+r.k);
  return [[tx('v.mat'),m],[tx('v.lus'),tx(r.lus?'y.lus':'n.lus')],[tx('v.hard'),tx(r.hard?'y.hard':'n.hard')],[tx('v.sol'),r.sol?tx('y.sol')+' ('+r.sol+' g / 100 mL)':tx('n.sol')],
    [tx('v.light'),tx('l.'+r.light)],[tx('v.float'),tx(r.float?'y.float':'n.float')],[tx('v.dis',{g:fmt(r.g)}),fmt(r.dis)+' g'+(r.left>0?' · '+tx('c.left')+' '+fmt(r.left)+' g':'')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=tx('m.'+r.k), M=m.charAt(0).toUpperCase()+m.slice(1), g=fmt(r.g), S=(k,v)=>tx('sw.'+k,v), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const place=S('pl.'+(['kitchen','window','toolbox','playground','pond','sorting'].includes(ex.id)?ex.id:'here')), o={place,m,M,g,sol:r.sol,dis:fmt(r.dis),left:fmt(r.left),obj:tx('obj.'+r.k)};
  out.push(S('t.'+r.test,o));
  out.push(S('prop'));
  if(r.test==='sol') out.push(S(!r.sol?'insol':r.left>0?'sat':'soluble',o));
  else if(r.test==='lus') out.push(S(r.lus?'lustrous':'dull',o));
  else if(r.test==='hard') out.push(S(r.hard?'hard':'soft',o));
  else if(r.test==='light') out.push(S('light.'+r.light,o));
  else if(r.test==='float') out.push(S(r.float?'floats':'sinks',o));
  else out.push(S('table',o));
  out.push(S('use',o));
  out.push(S(r.test==='sol'?(r.k==='salt'?'trySalt':'trySol'):r.test==='table'?'tryTable':'try'));
  return out; },
talk(p,r,ex){ const o={m:tx('m.'+r.k),g:fmt(r.g),d:fmt(r.dis),l:fmt(r.left),s:r.sol,obj:tx('obj.'+r.k)};
  const first=r.test==='sol'?tx(r.sol?(r.left>0?'t1sat':'t1all'):'t1no',o):r.test==='table'?tx('t1tab',o):tx('t1.'+r.test+'.'+(r[r.test]===1||(r.test==='light'&&r.light!=='op')?'y':'n'),o)+(r.test==='light'?' '+tx('l.'+r.light):'');
  return [first,tx('t2',o),tx('t3'),tx('t4.'+r.test),tx('t5',o)]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, u=done?1:ease(clamp((t%6)/3,0,1)), ink=THEME.ink, em=p.mat, emo=(s,x,y,z)=>{ c.save(); c.font=(z||40)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y); c.restore(); };
  sky(c,W,H);
  if(r.test==='table'){   // the whole sorting table: materials down, properties across; the chosen one lit up
    const x0=110, y0=70, cw=150, rh=44; c.fillStyle=THEME.panel; rr(c,40,30,880,480,12); c.fill();
    ['✨','💪','💧','🔦','🌊'].forEach((e,j)=>emo(e,x0+80+j*cw*0.95,y0-8,26));
    MATS.forEach((m,i)=>{ const R=row(m), y=y0+30+i*rh, on=m===em, show=done||i<=Math.floor(u*10);
      if(on){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(50,y-rh/2,860,rh); }
      emo(m,x0-20,y,28); if(!show) return;
      const cells=[R[1],R[2],R[3]>0?1:0,R[4]==='op'?0:R[4]==='tl'?0.5:1,R[5]];
      cells.forEach((v,j)=>{ const x=x0+80+j*cw*0.95; c.save(); c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=v===1?THEME.good:v===0?THEME.force:THEME.gold; c.fillText(v===1?'✓':v===0?'✗':'½',x,y); c.restore(); }); });
    label(c,tx('m.'+r.k),800,498,THEME.gold,14);
    return;
  }
  // left: the test on the chosen material
  c.fillStyle=THEME.panel; rr(c,30,30,520,480,14); c.fill(); label(c,tx('tt.'+r.test),290,54,THEME.gold,15);
  if(r.test==='lus'){ emo(em,290,270,120); if(r.lus){ for(let k=0;k<6;k++){ const a=k*1.05+(done?0:t*1.5), R=70+10*Math.sin(t*3+k); c.globalAlpha=done?1:0.4+0.6*Math.abs(Math.sin(t*2+k)); emo('✨',290+R*Math.cos(a),270+R*Math.sin(a),24); c.globalAlpha=1; } }
    label(c,tx(r.lus?'y.lus':'n.lus'),290,440,r.lus?THEME.good:THEME.muted,16); }
  else if(r.test==='hard'){ c.fillStyle=r.hard?'#90a4ae':'#ffe0b2'; rr(c,120,220,340,140,10); c.fill(); emo(em,290,290,70);
    const x=140+300*u; emo('🔩',x,200,40); c.strokeStyle=r.hard?'rgba(255,255,255,0.35)':'#5d4037'; c.lineWidth=r.hard?1:4; c.beginPath(); c.moveTo(140,236); c.lineTo(x,236); c.stroke();
    label(c,tx(r.hard?'y.hard':'n.hard'),290,440,r.hard?THEME.good:THEME.fric,16); }
  else if(r.test==='sol'){ c.strokeStyle='#b0bec5'; c.lineWidth=4; c.beginPath(); c.moveTo(180,150); c.lineTo(190,420); c.lineTo(390,420); c.lineTo(400,150); c.stroke();
    c.fillStyle='rgba(100,181,246,0.35)'; c.fillRect(186,200,208,218); const dis=r.dis*u, sp=done?0:t*2;
    for(let k=0;k<26;k++){ const fr=(k/26), inside=fr<r.g/60; if(!inside) continue; const dissolved=fr<dis/60; const x=200+((k*53)%180), y=dissolved?220+((k*37+sp*20)%190):408-((k*7)%12);
      c.fillStyle=dissolved?'rgba(255,255,255,'+(0.25+0.3*(1-u))+')':'#fafafa'; c.beginPath(); c.arc(x,y,dissolved?2.5:5,0,7); c.fill(); }
    c.strokeStyle='#8d6e63'; c.lineWidth=5; c.beginPath(); c.moveTo(290+40*Math.sin(done?0:t*3),130); c.lineTo(290+20*Math.sin(done?0:t*3),380); c.stroke(); emo(em,460,180,46);
    label(c,'100 mL',290,470,ink,13); label(c,fmt(r.dis*u)+' g / '+fmt(r.g)+' g',290,440,r.sol?THEME.good:THEME.fric,15); }
  else if(r.test==='light'){ c.fillStyle='#455a64'; rr(c,60,250,60,30,6); c.fill(); const pass={tr:0.9,tl:0.4,op:0}[r.light];
    c.fillStyle='rgba(255,245,157,0.3)'; c.beginPath(); c.moveTo(120,265); c.lineTo(260,190); c.lineTo(260,340); c.closePath(); c.fill();
    c.fillStyle=r.light==='tr'?'rgba(179,229,252,0.35)':r.light==='tl'?'rgba(236,239,241,0.8)':'#8d6e63'; c.fillRect(260,170,40,190); emo(em,280,140,40);
    if(pass){ c.fillStyle='rgba(255,245,157,'+0.4*pass*u+')'; c.beginPath(); c.moveTo(300,190); c.lineTo(520,150); c.lineTo(520,380); c.lineTo(300,340); c.closePath(); c.fill(); }
    label(c,tx('l.'+r.light),290,440,THEME.vel,15); }
  else { c.fillStyle='rgba(30,136,229,0.45)'; c.fillRect(80,250,420,200); c.strokeStyle='#90caf9'; c.lineWidth=3; c.strokeRect(80,180,420,270);
    const y=r.float?246+4*Math.sin(done?0:t*2):250+180*u; emo(em,290,y,60); label(c,tx(r.float?'y.float':'n.float'),290,150,r.float?THEME.good:THEME.vel,15); }
  // right: one material, many objects + its property card
  c.fillStyle=THEME.panel; rr(c,570,30,360,480,14); c.fill(); label(c,tx('m.'+r.k),750,54,THEME.gold,15);
  const ob=(tx('ico.'+r.k)||'').split(' ').slice(0,5); ob.forEach((e,j)=>emo(e,620+j*65,110,34)); label(c,tx('c.many'),750,150,THEME.muted,12);
  [['✨',r.lus],['💪',r.hard],['💧',r.sol>0?1:0],['🔦',r.light==='op'?0:1],['🌊',r.float]].forEach(([e,v],j)=>{ const y=200+j*58; emo(e,620,y,28);
    c.save(); c.font='800 24px '+CF; c.textBaseline='middle'; c.fillStyle=v?THEME.good:THEME.force; c.fillText(v?'✓':'✗',665,y); c.restore();
    c.save(); c.font='700 14px '+CF; c.textBaseline='middle'; c.fillStyle=ink; c.fillText(tx(['v.lus','v.hard','v.sol','v.light','v.float'][j]),700,y,220); c.restore(); });
},
problems(p,r,ex){
  const m=tx('m.'+r.k); let cur;
  if(r.test==='sol') cur={from:true,q:tx('q1s',{g:fmt(r.g),m}),steps:[r.sol?tx('s1s',{m,s:r.sol}):tx('n.sol'),r.sol?`${fmt(r.g)} g ${r.g<=r.sol?'≤':'>'} ${r.sol} g → ${fmt(r.dis)} g`:'0 g'],ans:fmt(r.dis)+' g'+(r.left>0?' · '+tx('c.left')+' '+fmt(r.left)+' g':'')};
  else if(r.test==='table') cur={from:true,q:tx('q1t',{m}),steps:[tx('s1t'),tx(r.float?'y.float':'n.float')+' · '+tx(r.sol?'y.sol':'n.sol')],ans:tx(r.lus?'y.lus':'n.lus')+' · '+tx(r.hard?'y.hard':'n.hard')+' · '+tx('l.'+r.light)};
  else { const yes=r.test==='light'?r.light!=='op':!!r[r.test]; cur={from:true,q:tx('q1.'+r.test,{m}),steps:[tx('t4.'+r.test),tx(yes?'y.'+r.test:'n.'+r.test)+(r.test==='light'?' · '+tx('l.'+r.light):'')],ans:tx(yes?'w.yes':'w.no')}; }
  const m2=pick(MATS), t2=pick(['lus','hard','float']), R2=row(m2), y2=t2==='lus'?R2[1]:t2==='hard'?R2[2]:R2[5];
  const q2={q:tx('q1.'+t2,{m:tx('m.'+R2[0])}),steps:[tx('t4.'+t2),tx(y2?'y.'+t2:'n.'+t2)],ans:tx(y2?'w.yes':'w.no')};
  const [set,odd,why]=pick(ODD);
  const q3={q:tx('q3',{list:set.map(e=>tx('m.'+row(e)[0])).join(', ')}),steps:[tx('t4.'+why),tx('s3',{o:tx('m.'+row(odd)[0])})],ans:tx('m.'+row(odd)[0])};
  const v4=pick([50,200,250,500]), x4=pick([20,50,80]);
  const q4={q:tx('q4',{v:v4,x:x4}),steps:[`36 × ${v4} ÷ 100 = ${fmt(36*v4/100)} g`,x4>36*v4/100?`${x4} − ${fmt(36*v4/100)} = ${fmt(x4-36*v4/100)} g`:`${x4} ≤ ${fmt(36*v4/100)}`],ans:tx(x4>36*v4/100?'a4s':'a4a',{d:fmt(36*v4/100),l:fmt(x4-36*v4/100)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW||{};
  let mk=null, at=1e9; MATS.forEach(e=>(K['m'+row(e)[0]]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&i<at){ at=i; mk=e; } })); if(mk) setP('mat',mk,tx('m.'+row(mk)[0]));
  const tk=Object.keys(TK).find(e=>x.has(q,K['t'+TK[e]]||[])); if(tk) setP('test',tk,tx('tt.'+TK[tk]));
  const ms=x.byKind('mass'); if(ms[0]) setP('g',ms[0].v*ms[0].f*1000);
},
tests:[
  ["en","does sugar dissolve in water? 20 g of sugar in a glass of water: soluble or insoluble","kitchen",{"mat":"🍬","test":"💧","g":20}],
  ["en","is window glass transparent? properties of materials","window",{"mat":"🪟","test":"🔦"}],
  ["en","is an iron nail lustrous or dull? properties of materials","toolbox",{"mat":"🔩","test":"✨"}],
  ["en","hard or soft material: scratch test on a stone","playground",{"mat":"🪨","test":"💪"}],
  ["en","does wood float or sink? sorting materials","pond",{"mat":"🪵","test":"🌊"}],
  ["en","grouping materials by their properties: sorting table for plastic","sorting",{"mat":"🧴","test":"📋"}],
  ["es","¿el azúcar se disuelve en agua? materiales solubles e insolubles","kitchen",{"mat":"🍬","test":"💧"}],
  ["es","¿la madera flota o se hunde? propiedades de los materiales","pond",{"mat":"🪵","test":"🌊"}],
  ["hi","क्या चीनी पानी में घुलती है? घुलनशील और अघुलनशील पदार्थ","kitchen",{"mat":"🍬","test":"💧"}],
  ["hi","क्या लोहे की कील चमकदार है? पदार्थों के गुण","toolbox",{"mat":"🔩","test":"✨"}],
  ["te","చక్కెర నీటిలో కరుగుతుందా? కరిగే, కరగని పదార్థాలు","kitchen",{"mat":"🍬","test":"💧"}],
  ["te","గాజు పారదర్శకమా? పదార్థాల ధర్మాలు","window",{"mat":"🪟","test":"🔦"}],
  ["ta","சர்க்கரை நீரில் கரையுமா? கரையும், கரையாப் பொருள்கள்","kitchen",{"mat":"🍬","test":"💧"}],
  ["ta","மரம் மிதக்குமா மூழ்குமா? பொருள்களின் பண்புகள்","pond",{"mat":"🪵","test":"🌊"}],
  ["kn","ಸಕ್ಕರೆ ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆಯೇ? ಕರಗುವ, ಕರಗದ ವಸ್ತುಗಳು","kitchen",{"mat":"🍬","test":"💧"}],
  ["kn","ಕಲ್ಲು ಗಟ್ಟಿಯೇ ಮೆತ್ತಗೆಯೇ? ವಸ್ತುಗಳ ಗುಣಗಳು","playground",{"mat":"🪨","test":"💪"}]
],
i18n:{
 en:{
  "sw.pl.kitchen":"In the kitchen","sw.pl.window":"At the window","sw.pl.toolbox":"In the toolbox","sw.pl.playground":"On the playground","sw.pl.pond":"At the pond","sw.pl.sorting":"In class","sw.pl.here":"Here","sw.t.sol":"{place}, you stir {g} g (grams: how much stuff) of {m} into 100 mL of water (about half a glass).","sw.t.lus":"{place}, you look closely at a piece of {m}: does its surface shine?","sw.t.hard":"{place}, you try to scratch {m} with an iron nail.","sw.t.light":"{place}, you shine a torch at {m}: does light come out the other side?","sw.t.float":"{place}, you drop a piece of {m} into a tub of water.","sw.t.table":"{place}, a table lists ten materials and five tests, with {m} lit up.","sw.prop":"A <b>property</b> is something you can test about a material: does it shine, is it hard, does it dissolve, does light pass, does it float? Properties decide what a material is good for.","sw.insol":"{M} is <b>insoluble</b> (it does not dissolve). All {g} g stays at the bottom, however much you stir.","sw.sat":"Water can only hold about {sol} g of {m}. So {dis} g dissolves and {g} − {dis} = <b>{left} g</b> stays at the bottom. The water is full (saturated).","sw.soluble":"{M} is <b>soluble</b>: it breaks into bits too tiny to see and spreads through the water. All {g} g dissolves, because the water can hold up to about {sol} g.","sw.lustrous":"{M} is <b>lustrous</b>: shiny, like a new metal spoon.","sw.dull":"{M} is <b>dull</b>: it does not shine like a metal.","sw.hard":"The nail leaves almost no mark, so {m} is <b>hard</b>.","sw.soft":"The nail scratches it easily, so {m} is <b>soft</b>.","sw.light.tr":"Light goes straight through and you can see clearly: {m} is <b>transparent</b>.","sw.light.tl":"Some light gets through, but the view is blurry: {m} is <b>translucent</b>.","sw.light.op":"No light gets through at all: {m} is <b>opaque</b>.","sw.floats":"{M} stays on top: it <b>floats</b>.","sw.sinks":"{M} goes down to the bottom: it <b>sinks</b>.","sw.table":"A ✓ means \"yes, it has this property\", a ✗ means \"no\", a ½ means \"partly\". Read across the {m} row to see all five answers.","sw.use":"Its properties are why {m} is used for {obj}.","sw.trySalt":"Try it: push the amount slider above 36 g and watch grains pile up at the bottom.","sw.trySol":"Try it: pick salt 🧂 and push the amount slider up: past about 36 g, grains stay at the bottom.","sw.tryTable":"Try it: pick another material and watch its row light up in the table.","sw.try":"Try it: pick another material and see which ✓ and ✗ change on the card at the right.",
  "name":"Materials Around Us: Sorting by Properties",
  "fsub":"✨ lustre · 💪 hardness · 💧 dissolves in water · 🔦 lets light through · 🌊 floats",
  "idea":"Every object is made of one or more materials. We sort materials by their properties: shiny or dull, hard or soft, soluble or insoluble in water, transparent, translucent or opaque, and whether they float. Properties decide what each material is used for.",
  "p.mat":"material","p.test":"test","p.g":"amount put in 100 mL water",
  "ex.kitchen":"🍬 Kitchen: does it dissolve?","ex.window":"🪟 Window: does light pass?","ex.toolbox":"🔩 Toolbox: shiny or dull?","ex.playground":"🪨 Playground: hard or soft?","ex.pond":"🪵 Pond: float or sink?","ex.sorting":"📋 Classroom sorting table",
  "m.wood":"wood","m.glass":"glass","m.iron":"iron","m.plastic":"plastic","m.paper":"paper","m.salt":"salt","m.sugar":"sugar","m.sand":"sand","m.cotton":"cotton","m.stone":"stone",
  "obj.wood":"tables, chairs, doors, pencils and cricket bats","obj.glass":"windows, tumblers, bottles and spectacles","obj.iron":"nails, gates, pans, keys and bridges","obj.plastic":"bottles, buckets, toys, pens and chairs","obj.paper":"books, bags, cartons and money","obj.salt":"food seasoning, pickles and preserving fish","obj.sugar":"tea, sweets, jam and cakes","obj.sand":"glass-making, cement and buildings","obj.cotton":"clothes, towels, wicks and bedsheets","obj.stone":"buildings, statues, roads and grinding stones",
  "ico.wood":"🪑 🚪 ✏️ 🏏 🛶","ico.glass":"🪟 🥛 🍾 👓 💡","ico.iron":"🔩 🔑 🍳 🚲 🌉","ico.plastic":"🧴 🪣 🧸 🖊️ 🪥","ico.paper":"📚 🛍️ 📦 💵 📰","ico.salt":"🧂 🥒 🐟 🍳 🥘","ico.sugar":"🍬 ☕ 🍰 🍯 🍮","ico.sand":"🏖️ 🧱 🏗️ ⏳ 🥛","ico.cotton":"👕 🧦 🛏️ 🧣 🕯️","ico.stone":"🗿 🛣️ 🏛️ 🪨 🏠",
  "v.mat":"material","v.lus":"lustre","v.hard":"hardness","v.sol":"dissolves in water","v.light":"light","v.float":"in water: floats?","v.dis":"of {g} g, dissolves",
  "y.lus":"lustrous (shiny)","n.lus":"dull","y.hard":"hard: not scratched","n.hard":"soft: easily scratched","y.sol":"soluble","n.sol":"insoluble","y.float":"floats","n.float":"sinks","y.light":"lets light through","n.light":"blocks light",
  "l.tr":"transparent: clear view through","l.tl":"translucent: some light, blurred view","l.op":"opaque: no light through",
  "tt.lus":"shiny or dull?","tt.hard":"scratch test","tt.sol":"does it dissolve?","tt.light":"light through it?","tt.float":"float or sink?","tt.table":"sorting table",
  "t1.lus.y":"{m} is lustrous: its surface shines, like most metals when freshly cut or polished.","t1.lus.n":"{m} is dull: its surface does not shine like a metal.",
  "t1.hard.y":"{m} is hard: an iron nail hardly scratches it.","t1.hard.n":"{m} is soft: it is easily scratched or pressed.",
  "t1.light.y":"{m} lets light through.","t1.light.n":"{m} does not let light through.",
  "t1.float.y":"{m} floats on water.","t1.float.n":"{m} sinks in water.",
  "t1all":"All {g} g of {m} dissolves in 100 mL of water ({m} is soluble: up to about {s} g at room temperature).","t1sat":"Only about {d} g of the {g} g of {m} dissolves in 100 mL of water; the other {l} g settles at the bottom. The solution is saturated.","t1no":"{m} is insoluble: none of the {g} g dissolves, it stays at the bottom however much you stir.",
  "t1tab":"The table sorts ten materials by five properties. Look across the row for {m} to see all its properties at once.",
  "t2":"One material, many objects: {m} is used for {obj}. And one object can be made of many materials, e.g. a pencil (wood and graphite).",
  "t3":"We group materials by their properties to choose the right one for a job: windows need transparent glass, cooking pans need hard metal, raincoats need waterproof plastic, boats need materials that float.",
  "t4.lus":"Lustre is the shine of a surface. Metals like iron, copper and gold are lustrous when new; wood, paper and cloth are dull. Old iron loses its shine as it rusts.",
  "t4.hard":"Hardness: hard materials cannot be scratched or pressed easily (stone, iron, glass); soft ones can (cotton, sponge, butter).",
  "t4.sol":"Soluble materials disappear in water and spread through it (salt, sugar); insoluble ones stay as they are (sand, chalk powder, sawdust). Only a limited amount dissolves.",
  "t4.light":"Transparent materials let you see clearly through them, translucent ones let some light through, opaque ones block light completely.",
  "t4.float":"Some materials float (wood, cork, plastic, a dry leaf); others sink (stone, iron nail, coin, sand). It depends on the material, not just the size.",
  "t4.table":"A sorting table helps compare materials: a ✓ means the material has the property, ✗ means it does not.",
  "t5":"Ask: which property makes {m} useful for {obj}? Do these tests only with safe, everyday materials, and never taste anything in the science lab.",
  "q1s":"On the board: {g} g of {m} is stirred into 100 mL of water at room temperature. How much dissolves?","s1s":"About {s} g of {m} dissolves in 100 mL of water",
  "q1t":"On the board: use the table to describe {m} by its properties.","s1t":"Read across the row for the material",
  "q1.lus":"Is {m} lustrous?","q1.hard":"Is {m} hard (hard to scratch)?","q1.float":"Does {m} float on water?","q1.light":"Does {m} let light through?",
  "q3":"Which is the odd one out: {list}?","s3":"{o} is the only one that is different",
  "q4":"About 36 g of salt dissolves in 100 mL of water. How much dissolves in {v} mL? If {x} g is added to {v} mL, does any settle?","a4a":"{d} g dissolves; all of it dissolves","a4s":"{d} g dissolves; {l} g settles",
  "w.yes":"Yes","w.no":"No","c.left":"settles","c.many":"one material, many objects"
 },
 es:{
  "sw.pl.kitchen":"En la cocina","sw.pl.window":"Junto a la ventana","sw.pl.toolbox":"En la caja de herramientas","sw.pl.playground":"En el patio de recreo","sw.pl.pond":"En el estanque","sw.pl.sorting":"En clase","sw.pl.here":"Aquí","sw.t.sol":"{place}, revuelves {g} g (gramos: cuánta cantidad) de {m} en 100 mL de agua (más o menos medio vaso).","sw.t.lus":"{place}, miras de cerca un trozo de {m}: ¿brilla su superficie?","sw.t.hard":"{place}, intentas rayar {m} con un clavo de hierro.","sw.t.light":"{place}, alumbras {m} con una linterna: ¿sale luz por el otro lado?","sw.t.float":"{place}, dejas caer un trozo de {m} en una tina con agua.","sw.t.table":"{place}, una tabla muestra diez materiales y cinco pruebas, con {m} resaltado.","sw.prop":"Una <b>propiedad</b> es algo que puedes comprobar de un material: ¿brilla?, ¿es duro?, ¿se disuelve?, ¿deja pasar la luz?, ¿flota? Las propiedades deciden para qué sirve un material.","sw.insol":"{M}: es <b>insoluble</b> (no se disuelve). Los {g} g se quedan en el fondo, por mucho que revuelvas.","sw.sat":"El agua solo puede contener unos {sol} g de {m}. Así que se disuelven {dis} g y {g} − {dis} = <b>{left} g</b> se quedan en el fondo. El agua está llena (saturada).","sw.soluble":"{M}: es <b>soluble</b>, se rompe en trocitos demasiado pequeños para verlos y se reparte por el agua. Se disuelven los {g} g, porque el agua puede contener hasta unos {sol} g.","sw.lustrous":"{M}: tiene <b>brillo</b>, como una cuchara de metal nueva.","sw.dull":"{M}: es <b>mate</b>, no brilla como un metal.","sw.hard":"El clavo casi no deja marca, así que {m} es un material <b>duro</b>.","sw.soft":"El clavo lo raya con facilidad, así que {m} es un material <b>blando</b>.","sw.light.tr":"La luz pasa directo y se ve con claridad: {m} es un material <b>transparente</b>.","sw.light.tl":"Pasa algo de luz, pero se ve borroso: {m} es un material <b>translúcido</b>.","sw.light.op":"No pasa nada de luz: {m} es un material <b>opaco</b>.","sw.floats":"{M}: se queda arriba, <b>flota</b>.","sw.sinks":"{M}: baja hasta el fondo, <b>se hunde</b>.","sw.table":"Un ✓ significa \"sí, tiene esta propiedad\", un ✗ significa \"no\" y un ½ significa \"en parte\". Lee la fila de {m} para ver las cinco respuestas.","sw.use":"Por sus propiedades, {m} se usa para {obj}.","sw.trySalt":"Pruébalo: sube el control de cantidad por encima de 36 g y mira cómo se amontonan granos en el fondo.","sw.trySol":"Pruébalo: elige sal 🧂 y sube el control de cantidad: a partir de unos 36 g, quedan granos en el fondo.","sw.tryTable":"Pruébalo: elige otro material y mira cómo se resalta su fila en la tabla.","sw.try":"Pruébalo: elige otro material y mira qué ✓ y ✗ cambian en la tarjeta de la derecha.",
  "name":"Materiales a nuestro alrededor: clasificar por propiedades",
  "fsub":"✨ brillo · 💪 dureza · 💧 se disuelve en agua · 🔦 deja pasar la luz · 🌊 flota",
  "idea":"Todo objeto está hecho de uno o varios materiales. Clasificamos los materiales por sus propiedades: brillantes u opacos de superficie, duros o blandos, solubles o insolubles en agua, transparentes, translúcidos u opacos a la luz, y si flotan. Las propiedades deciden para qué sirve cada material.",
  "p.mat":"material","p.test":"prueba","p.g":"cantidad puesta en 100 mL de agua",
  "ex.kitchen":"🍬 Cocina: ¿se disuelve?","ex.window":"🪟 Ventana: ¿pasa la luz?","ex.toolbox":"🔩 Caja de herramientas: ¿brilla?","ex.playground":"🪨 Patio: ¿duro o blando?","ex.pond":"🪵 Estanque: ¿flota o se hunde?","ex.sorting":"📋 Tabla de clasificación en clase",
  "m.wood":"madera","m.glass":"vidrio","m.iron":"hierro","m.plastic":"plástico","m.paper":"papel","m.salt":"sal","m.sugar":"azúcar","m.sand":"arena","m.cotton":"algodón","m.stone":"piedra",
  "obj.wood":"mesas, sillas, puertas, lápices y bates de críquet","obj.glass":"ventanas, vasos, botellas y gafas","obj.iron":"clavos, rejas, sartenes, llaves y puentes","obj.plastic":"botellas, cubos, juguetes, bolígrafos y sillas","obj.paper":"libros, bolsas, cajas y billetes","obj.salt":"sazonar comida, encurtidos y conservar pescado","obj.sugar":"té, dulces, mermelada y pasteles","obj.sand":"hacer vidrio, cemento y edificios","obj.cotton":"ropa, toallas, mechas y sábanas","obj.stone":"edificios, estatuas, caminos y piedras de moler",
  "ico.wood":"🪑 🚪 ✏️ 🏏 🛶","ico.glass":"🪟 🥛 🍾 👓 💡","ico.iron":"🔩 🔑 🍳 🚲 🌉","ico.plastic":"🧴 🪣 🧸 🖊️ 🪥","ico.paper":"📚 🛍️ 📦 💵 📰","ico.salt":"🧂 🥒 🐟 🍳 🥘","ico.sugar":"🍬 ☕ 🍰 🍯 🍮","ico.sand":"🏖️ 🧱 🏗️ ⏳ 🥛","ico.cotton":"👕 🧦 🛏️ 🧣 🕯️","ico.stone":"🗿 🛣️ 🏛️ 🪨 🏠",
  "v.mat":"material","v.lus":"brillo","v.hard":"dureza","v.sol":"se disuelve en agua","v.light":"luz","v.float":"en agua: ¿flota?","v.dis":"de {g} g, se disuelve",
  "y.lus":"brillante (lustroso)","n.lus":"sin brillo","y.hard":"duro: no se raya","n.hard":"blando: se raya fácil","y.sol":"soluble","n.sol":"insoluble","y.float":"flota","n.float":"se hunde","y.light":"deja pasar la luz","n.light":"bloquea la luz",
  "l.tr":"transparente: se ve con claridad","l.tl":"translúcido: algo de luz, vista borrosa","l.op":"opaco: no pasa la luz",
  "tt.lus":"¿brilla o no?","tt.hard":"prueba de rayado","tt.sol":"¿se disuelve?","tt.light":"¿pasa la luz?","tt.float":"¿flota o se hunde?","tt.table":"tabla de clasificación",
  "t1.lus.y":"El/la {m} es brillante: su superficie brilla, como la de casi todos los metales recién cortados o pulidos.","t1.lus.n":"El/la {m} no tiene brillo: su superficie no brilla como un metal.",
  "t1.hard.y":"El/la {m} es duro: un clavo de hierro casi no lo raya.","t1.hard.n":"El/la {m} es blando: se raya o se aplasta con facilidad.",
  "t1.light.y":"El/la {m} deja pasar la luz.","t1.light.n":"El/la {m} no deja pasar la luz.",
  "t1.float.y":"El/la {m} flota en el agua.","t1.float.n":"El/la {m} se hunde en el agua.",
  "t1all":"Los {g} g de {m} se disuelven en 100 mL de agua (el/la {m} es soluble: hasta unos {s} g a temperatura ambiente).","t1sat":"Solo unos {d} g de los {g} g de {m} se disuelven en 100 mL de agua; los otros {l} g quedan en el fondo. La disolución está saturada.","t1no":"El/la {m} es insoluble: no se disuelve nada de los {g} g; se queda en el fondo por mucho que remuevas.",
  "t1tab":"La tabla clasifica diez materiales por cinco propiedades. Mira la fila de {m} para ver todas sus propiedades a la vez.",
  "t2":"Un material, muchos objetos: con {m} se hacen {obj}. Y un objeto puede tener varios materiales, por ejemplo un lápiz (madera y grafito).",
  "t3":"Agrupamos los materiales por sus propiedades para elegir el adecuado: las ventanas necesitan vidrio transparente, las ollas metal duro, los impermeables plástico que no deja pasar el agua, los barcos materiales que flotan.",
  "t4.lus":"El brillo es cómo reluce una superficie. Metales como el hierro, el cobre y el oro brillan cuando son nuevos; la madera, el papel y la tela no. El hierro viejo pierde el brillo al oxidarse.",
  "t4.hard":"Dureza: los materiales duros no se rayan ni se aplastan fácilmente (piedra, hierro, vidrio); los blandos sí (algodón, esponja, mantequilla).",
  "t4.sol":"Los materiales solubles desaparecen en el agua y se reparten por ella (sal, azúcar); los insolubles se quedan igual (arena, tiza en polvo, serrín). Solo se disuelve una cantidad limitada.",
  "t4.light":"Los materiales transparentes dejan ver con claridad a través de ellos, los translúcidos dejan pasar algo de luz y los opacos la bloquean por completo.",
  "t4.float":"Algunos materiales flotan (madera, corcho, plástico, una hoja seca); otros se hunden (piedra, clavo de hierro, moneda, arena). Depende del material, no solo del tamaño.",
  "t4.table":"Una tabla de clasificación ayuda a comparar materiales: ✓ significa que el material tiene la propiedad, ✗ que no la tiene.",
  "t5":"Pregunta: ¿qué propiedad hace útil el/la {m} para {obj}? Haz estas pruebas solo con materiales seguros de casa y nunca pruebes nada en el laboratorio de ciencias.",
  "q1s":"En la pizarra: se remueven {g} g de {m} en 100 mL de agua a temperatura ambiente. ¿Cuánto se disuelve?","s1s":"Unos {s} g de {m} se disuelven en 100 mL de agua",
  "q1t":"En la pizarra: usa la tabla para describir el/la {m} por sus propiedades.","s1t":"Lee la fila del material",
  "q1.lus":"¿El/la {m} es brillante?","q1.hard":"¿El/la {m} es duro (difícil de rayar)?","q1.float":"¿El/la {m} flota en el agua?","q1.light":"¿El/la {m} deja pasar la luz?",
  "q3":"¿Cuál es el intruso: {list}?","s3":"{o} es el único distinto",
  "q4":"En 100 mL de agua se disuelven unos 36 g de sal. ¿Cuánto se disuelve en {v} mL? Si se echan {x} g en {v} mL, ¿queda algo en el fondo?","a4a":"se disuelven {d} g; se disuelve todo","a4s":"se disuelven {d} g; quedan {l} g en el fondo",
  "w.yes":"Sí","w.no":"No es así","c.left":"en el fondo","c.many":"un material, muchos objetos"
 },
 hi:{
  "sw.pl.kitchen":"रसोई में","sw.pl.window":"खिड़की के पास","sw.pl.toolbox":"औज़ारों के डिब्बे में","sw.pl.playground":"खेल के मैदान में","sw.pl.pond":"तालाब के पास","sw.pl.sorting":"कक्षा में","sw.pl.here":"यहाँ","sw.t.sol":"{place}, आप {g} g (ग्राम: कितनी चीज़) {m} को 100 mL पानी (लगभग आधा गिलास) में घोलते हैं।","sw.t.lus":"{place}, आप {m} के एक टुकड़े को ध्यान से देखते हैं: क्या उसकी सतह चमकती है?","sw.t.hard":"{place}, आप लोहे की कील से {m} को खुरचने की कोशिश करते हैं।","sw.t.light":"{place}, आप {m} पर टॉर्च चमकाते हैं: क्या प्रकाश दूसरी ओर निकलता है?","sw.t.float":"{place}, आप {m} का एक टुकड़ा पानी के टब में डालते हैं।","sw.t.table":"{place}, एक तालिका में दस पदार्थ और पाँच परीक्षण हैं, और {m} चमकाया गया है।","sw.prop":"<b>गुण</b> वह बात है जिसे आप किसी पदार्थ में परख सकते हैं: क्या वह चमकता है, कठोर है, घुलता है, प्रकाश जाने देता है, तैरता है? गुण तय करते हैं कि पदार्थ किस काम का है।","sw.insol":"{M} <b>अघुलनशील</b> है (वह नहीं घुलता)। चाहे जितना हिलाइए, सारा {g} g तली में ही रहता है।","sw.sat":"पानी लगभग {sol} g {m} ही रख सकता है। इसलिए {dis} g घुलता है और {g} − {dis} = <b>{left} g</b> तली में रह जाता है। पानी भर गया है (संतृप्त)।","sw.soluble":"{M} <b>घुलनशील</b> है: वह इतने छोटे कणों में टूटता है कि दिखते नहीं, और पानी में फैल जाता है। सारा {g} g घुल जाता है, क्योंकि पानी लगभग {sol} g तक रख सकता है।","sw.lustrous":"{M} <b>चमकदार</b> है: नए धातु के चम्मच जैसा चमकीला।","sw.dull":"{M} <b>मंद</b> है: वह धातु की तरह नहीं चमकता।","sw.hard":"कील लगभग कोई निशान नहीं छोड़ती, इसलिए {m} <b>कठोर</b> है।","sw.soft":"कील उसे आसानी से खुरच देती है, इसलिए {m} <b>नरम</b> है।","sw.light.tr":"प्रकाश सीधा पार जाता है और साफ़ दिखता है: {m} <b>पारदर्शी</b> है।","sw.light.tl":"कुछ प्रकाश पार जाता है, पर दृश्य धुँधला है: {m} <b>पारभासी</b> है।","sw.light.op":"बिल्कुल प्रकाश पार नहीं जाता: {m} <b>अपारदर्शी</b> है।","sw.floats":"{M} ऊपर ही रहता है: वह <b>तैरता</b> है।","sw.sinks":"{M} नीचे तली तक जाता है: वह <b>डूबता</b> है।","sw.table":"✓ का मतलब \"हाँ, इसमें यह गुण है\", ✗ का मतलब \"नहीं\", और ½ का मतलब \"कुछ हद तक\"। पाँचों उत्तर देखने के लिए {m} वाली पंक्ति पढ़िए।","sw.use":"इन्हीं गुणों के कारण {m} का उपयोग {obj} में होता है।","sw.trySalt":"करके देखिए: मात्रा का स्लाइडर 36 g से ऊपर ले जाइए और तली में दाने जमा होते देखिए।","sw.trySol":"करके देखिए: नमक 🧂 चुनिए और मात्रा का स्लाइडर बढ़ाइए: लगभग 36 g के बाद दाने तली में रह जाते हैं।","sw.tryTable":"करके देखिए: कोई दूसरा पदार्थ चुनिए और तालिका में उसकी पंक्ति को चमकते देखिए।","sw.try":"करके देखिए: कोई दूसरा पदार्थ चुनिए और देखिए कि दाईं ओर के कार्ड पर कौन-से ✓ और ✗ बदलते हैं।",
  "name":"हमारे आसपास के पदार्थ: गुणों के आधार पर समूह बनाना",
  "fsub":"✨ चमक · 💪 कठोरता · 💧 पानी में घुलना · 🔦 प्रकाश जाने देना · 🌊 तैरना",
  "idea":"हर वस्तु एक या अधिक पदार्थों से बनी है। हम पदार्थों को उनके गुणों से छाँटते हैं: चमकदार या मंद, कठोर या नरम, पानी में घुलनशील या अघुलनशील, पारदर्शी, पारभासी या अपारदर्शी, और तैरते हैं या नहीं। गुण तय करते हैं कि कौन-सा पदार्थ किस काम आता है।",
  "p.mat":"पदार्थ","p.test":"परीक्षण","p.g":"100 mL पानी में डाली मात्रा",
  "ex.kitchen":"🍬 रसोई: घुलता है क्या?","ex.window":"🪟 खिड़की: प्रकाश जाता है क्या?","ex.toolbox":"🔩 औज़ार पेटी: चमकदार या मंद?","ex.playground":"🪨 खेल का मैदान: कठोर या नरम?","ex.pond":"🪵 तालाब: तैरता या डूबता?","ex.sorting":"📋 कक्षा की छँटाई तालिका",
  "m.wood":"लकड़ी","m.glass":"काँच","m.iron":"लोहा","m.plastic":"प्लास्टिक","m.paper":"कागज़","m.salt":"नमक","m.sugar":"चीनी","m.sand":"रेत","m.cotton":"रुई","m.stone":"पत्थर",
  "obj.wood":"मेज़, कुर्सी, दरवाज़े, पेंसिल और क्रिकेट बल्ले","obj.glass":"खिड़कियाँ, गिलास, बोतलें और चश्मे","obj.iron":"कीलें, फाटक, कड़ाही, चाबियाँ और पुल","obj.plastic":"बोतलें, बाल्टियाँ, खिलौने, पेन और कुर्सियाँ","obj.paper":"किताबें, थैले, डिब्बे और नोट","obj.salt":"खाने का स्वाद, अचार और मछली सुरक्षित रखना","obj.sugar":"चाय, मिठाई, जैम और केक","obj.sand":"काँच बनाना, सीमेंट और भवन","obj.cotton":"कपड़े, तौलिए, बाती और चादरें","obj.stone":"भवन, मूर्तियाँ, सड़कें और चक्की के पाट",
  "ico.wood":"🪑 🚪 ✏️ 🏏 🛶","ico.glass":"🪟 🥛 🍾 👓 💡","ico.iron":"🔩 🔑 🍳 🚲 🌉","ico.plastic":"🧴 🪣 🧸 🖊️ 🪥","ico.paper":"📚 🛍️ 📦 💵 📰","ico.salt":"🧂 🥒 🐟 🍳 🥘","ico.sugar":"🍬 ☕ 🍰 🍯 🍮","ico.sand":"🏖️ 🧱 🏗️ ⏳ 🥛","ico.cotton":"👕 🧦 🛏️ 🧣 🕯️","ico.stone":"🗿 🛣️ 🏛️ 🪨 🏠",
  "v.mat":"पदार्थ","v.lus":"चमक","v.hard":"कठोरता","v.sol":"पानी में घुलता","v.light":"प्रकाश","v.float":"पानी में: तैरता?","v.dis":"{g} g में से घुलता",
  "y.lus":"चमकदार (द्युतिमान)","n.lus":"मंद (चमकहीन)","y.hard":"कठोर: खरोंच नहीं","n.hard":"नरम: आसानी से खरोंच","y.sol":"घुलनशील","n.sol":"अघुलनशील","y.float":"तैरता है","n.float":"डूबता है","y.light":"प्रकाश जाने देता","n.light":"प्रकाश रोकता",
  "l.tr":"पारदर्शी: साफ़ दिखता है","l.tl":"पारभासी: कुछ प्रकाश, धुँधला दिखता","l.op":"अपारदर्शी: प्रकाश पार नहीं",
  "tt.lus":"चमकदार या मंद?","tt.hard":"खरोंच परीक्षण","tt.sol":"घुलता है क्या?","tt.light":"प्रकाश पार जाता है?","tt.float":"तैरता या डूबता?","tt.table":"छँटाई तालिका",
  "t1.lus.y":"{m} चमकदार है: उसकी सतह चमकती है, जैसे ज़्यादातर धातुएँ ताज़ा कटने या घिसने पर।","t1.lus.n":"{m} मंद है: उसकी सतह धातु की तरह नहीं चमकती।",
  "t1.hard.y":"{m} कठोर है: लोहे की कील से उस पर मुश्किल से खरोंच आती है।","t1.hard.n":"{m} नरम है: उस पर आसानी से खरोंच आती है या दब जाता है।",
  "t1.light.y":"{m} प्रकाश को जाने देता है।","t1.light.n":"{m} प्रकाश को जाने नहीं देता।",
  "t1.float.y":"{m} पानी पर तैरता है।","t1.float.n":"{m} पानी में डूब जाता है।",
  "t1all":"{m} के पूरे {g} g 100 mL पानी में घुल जाते हैं ({m} घुलनशील है: कमरे के ताप पर लगभग {s} g तक)।","t1sat":"{m} के {g} g में से लगभग {d} g ही 100 mL पानी में घुलते हैं; बाकी {l} g तली में बैठ जाते हैं। विलयन संतृप्त है।","t1no":"{m} अघुलनशील है: {g} g में से कुछ नहीं घुलता, कितना भी हिलाएँ, तली में ही रहता है।",
  "t1tab":"तालिका दस पदार्थों को पाँच गुणों से छाँटती है। {m} की पंक्ति देखिए, उसके सब गुण एक साथ दिखेंगे।",
  "t2":"एक पदार्थ, कई वस्तुएँ: {m} से {obj} बनते हैं। और एक वस्तु कई पदार्थों से बन सकती है, जैसे पेंसिल (लकड़ी और ग्रेफ़ाइट)।",
  "t3":"सही काम के लिए सही पदार्थ चुनने हेतु हम गुणों से समूह बनाते हैं: खिड़की के लिए पारदर्शी काँच, बर्तनों के लिए कठोर धातु, बरसाती के लिए पानी-रोधी प्लास्टिक, नाव के लिए तैरने वाले पदार्थ।",
  "t4.lus":"चमक (द्युति) सतह की चमक है। लोहा, ताँबा, सोना जैसी धातुएँ नई होने पर चमकती हैं; लकड़ी, कागज़ और कपड़ा मंद हैं। पुराना लोहा जंग लगने पर चमक खो देता है।",
  "t4.hard":"कठोरता: कठोर पदार्थ आसानी से खरोंचे या दबाए नहीं जा सकते (पत्थर, लोहा, काँच); नरम पदार्थ हो सकते हैं (रुई, स्पंज, मक्खन)।",
  "t4.sol":"घुलनशील पदार्थ पानी में गायब होकर फैल जाते हैं (नमक, चीनी); अघुलनशील वैसे ही रहते हैं (रेत, चॉक का चूरा, बुरादा)। एक सीमित मात्रा ही घुलती है।",
  "t4.light":"पारदर्शी पदार्थों के आर-पार साफ़ दिखता है, पारभासी कुछ प्रकाश जाने देते हैं, अपारदर्शी प्रकाश को पूरा रोक देते हैं।",
  "t4.float":"कुछ पदार्थ तैरते हैं (लकड़ी, कॉर्क, प्लास्टिक, सूखा पत्ता); कुछ डूबते हैं (पत्थर, लोहे की कील, सिक्का, रेत)। यह पदार्थ पर निर्भर है, केवल आकार पर नहीं।",
  "t4.table":"छँटाई तालिका पदार्थों की तुलना में मदद करती है: ✓ का अर्थ है गुण है, ✗ का अर्थ है गुण नहीं है।",
  "t5":"पूछिए: {m} का कौन-सा गुण उसे {obj} के लिए उपयोगी बनाता है? ये परीक्षण केवल सुरक्षित, घरेलू चीज़ों से कीजिए, और विज्ञान प्रयोगशाला में कभी कुछ चखिए नहीं।",
  "q1s":"बोर्ड पर: कमरे के ताप पर 100 mL पानी में {m} के {g} g घोले जाते हैं। कितना घुलेगा?","s1s":"100 mL पानी में लगभग {s} g {m} घुलता है",
  "q1t":"बोर्ड पर: तालिका से {m} का उसके गुणों से वर्णन कीजिए।","s1t":"पदार्थ की पंक्ति पढ़िए",
  "q1.lus":"क्या {m} चमकदार है?","q1.hard":"क्या {m} कठोर है (खरोंचना कठिन)?","q1.float":"क्या {m} पानी पर तैरता है?","q1.light":"क्या {m} प्रकाश को जाने देता है?",
  "q3":"इनमें से अलग कौन है: {list}?","s3":"केवल {o} अलग है",
  "q4":"100 mL पानी में लगभग 36 g नमक घुलता है। {v} mL में कितना घुलेगा? यदि {v} mL में {x} g डाला जाए तो क्या कुछ तली में बैठेगा?","a4a":"{d} g घुलेगा; पूरा घुल जाएगा","a4s":"{d} g घुलेगा; {l} g तली में बैठेगा",
  "w.yes":"हाँ","w.no":"नहीं","c.left":"तली में","c.many":"एक पदार्थ, कई वस्तुएँ"
 },
 te:{
  "sw.pl.kitchen":"వంటగదిలో","sw.pl.window":"కిటికీ దగ్గర","sw.pl.toolbox":"పనిముట్ల పెట్టెలో","sw.pl.playground":"ఆట స్థలంలో","sw.pl.pond":"చెరువు దగ్గర","sw.pl.sorting":"తరగతిలో","sw.pl.here":"ఇక్కడ","sw.t.sol":"{place}, మీరు {g} g (గ్రాములు: ఎంత పదార్థం) {m} తీసుకుని 100 mL నీటిలో (సుమారు అర గ్లాసు) కలుపుతారు.","sw.t.lus":"{place}, మీరు ఒక {m} ముక్కను దగ్గరగా చూస్తారు: దాని ఉపరితలం మెరుస్తుందా?","sw.t.hard":"{place}, మీరు ఇనుప మేకుతో {m} పై గీయడానికి ప్రయత్నిస్తారు.","sw.t.light":"{place}, మీరు {m} పై టార్చి వెలుగు వేస్తారు: కాంతి అవతలి వైపు వస్తుందా?","sw.t.float":"{place}, మీరు ఒక {m} ముక్కను నీటి తొట్టిలో వేస్తారు.","sw.t.table":"{place}, ఒక పట్టికలో పది పదార్థాలు, ఐదు పరీక్షలు ఉన్నాయి, {m} వెలిగించి ఉంది.","sw.prop":"<b>ధర్మం</b> అంటే ఒక పదార్థం గురించి మీరు పరీక్షించగలిగేది: అది మెరుస్తుందా, గట్టిగా ఉందా, కరుగుతుందా, కాంతిని దాటనిస్తుందా, తేలుతుందా? ఒక పదార్థం దేనికి పనికొస్తుందో ధర్మాలే నిర్ణయిస్తాయి.","sw.insol":"{M} <b>కరగనిది</b> (అది కరగదు). ఎంత కలిపినా {g} g అంతా అడుగునే ఉంటుంది.","sw.sat":"నీరు సుమారు {sol} g {m} మాత్రమే ఉంచుకోగలదు. కాబట్టి {dis} g కరుగుతుంది, {g} − {dis} = <b>{left} g</b> అడుగున ఉంటుంది. నీరు నిండిపోయింది (సంతృప్తం).","sw.soluble":"{M} <b>కరిగేది</b>: అది కంటికి కనిపించనంత చిన్న ముక్కలుగా విడిపోయి నీటిలో వ్యాపిస్తుంది. నీరు సుమారు {sol} g వరకు ఉంచుకోగలదు కాబట్టి {g} g అంతా కరుగుతుంది.","sw.lustrous":"{M} <b>మెరిసేది</b>: కొత్త లోహపు చెంచాలా తళతళలాడుతుంది.","sw.dull":"{M} <b>మెరవనిది</b>: అది లోహంలా మెరవదు.","sw.hard":"మేకు దాదాపు గుర్తు వేయదు, కాబట్టి {m} <b>గట్టిది</b>.","sw.soft":"మేకు దాన్ని సులభంగా గీస్తుంది, కాబట్టి {m} <b>మెత్తనిది</b>.","sw.light.tr":"కాంతి నేరుగా దాటుతుంది, స్పష్టంగా కనిపిస్తుంది: {m} <b>పారదర్శకం</b>.","sw.light.tl":"కొంత కాంతి దాటుతుంది, కానీ దృశ్యం మసకగా ఉంటుంది: {m} <b>పాక్షిక పారదర్శకం</b>.","sw.light.op":"కాంతి అస్సలు దాటదు: {m} <b>అపారదర్శకం</b>.","sw.floats":"{M} పైనే ఉంటుంది: అది <b>తేలుతుంది</b>.","sw.sinks":"{M} అడుగుకు వెళ్తుంది: అది <b>మునుగుతుంది</b>.","sw.table":"✓ అంటే \"అవును, దీనికి ఈ ధర్మం ఉంది\", ✗ అంటే \"లేదు\", ½ అంటే \"కొంతవరకు\". ఐదు జవాబులూ చూడడానికి {m} వరుసను చదవండి.","sw.use":"ఈ ధర్మాల వల్లే {m} {obj} కోసం వాడబడుతుంది.","sw.trySalt":"ప్రయత్నించండి: పరిమాణం స్లైడర్‌ను 36 g దాటించి అడుగున రేణువులు పేరుకోవడం చూడండి.","sw.trySol":"ప్రయత్నించండి: ఉప్పు 🧂 ఎంచుకుని పరిమాణం స్లైడర్ పెంచండి: సుమారు 36 g దాటాక రేణువులు అడుగున ఉండిపోతాయి.","sw.tryTable":"ప్రయత్నించండి: వేరే పదార్థం ఎంచుకుని పట్టికలో దాని వరుస వెలగడం చూడండి.","sw.try":"ప్రయత్నించండి: వేరే పదార్థం ఎంచుకుని కుడివైపు కార్డుపై ఏ ✓, ✗ మారతాయో చూడండి.",
  "name":"మన చుట్టూ పదార్థాలు: ధర్మాల ఆధారంగా వర్గీకరణ",
  "fsub":"✨ మెరుపు · 💪 కాఠిన్యం · 💧 నీటిలో కరగడం · 🔦 కాంతిని పోనివ్వడం · 🌊 తేలడం",
  "idea":"ప్రతి వస్తువు ఒకటి లేదా ఎక్కువ పదార్థాలతో తయారవుతుంది. పదార్థాలను వాటి ధర్మాల ఆధారంగా వర్గీకరిస్తాం: మెరిసేవా మెరవనివా, గట్టివా మెత్తనివా, నీటిలో కరిగేవా కరగనివా, పారదర్శక, పాక్షిక పారదర్శక లేదా అపారదర్శక, తేలుతాయా లేదా. ధర్మాలే ఏ పదార్థం దేనికి పనికొస్తుందో నిర్ణయిస్తాయి.",
  "p.mat":"పదార్థం","p.test":"పరీక్ష","p.g":"100 mL నీటిలో వేసిన పరిమాణం",
  "ex.kitchen":"🍬 వంటగది: కరుగుతుందా?","ex.window":"🪟 కిటికీ: కాంతి పోతుందా?","ex.toolbox":"🔩 పనిముట్ల పెట్టె: మెరుస్తుందా?","ex.playground":"🪨 ఆటస్థలం: గట్టిదా మెత్తనిదా?","ex.pond":"🪵 చెరువు: తేలుతుందా మునుగుతుందా?","ex.sorting":"📋 తరగతి వర్గీకరణ పట్టిక",
  "m.wood":"చెక్క","m.glass":"గాజు","m.iron":"ఇనుము","m.plastic":"ప్లాస్టిక్","m.paper":"కాగితం","m.salt":"ఉప్పు","m.sugar":"చక్కెర","m.sand":"ఇసుక","m.cotton":"పత్తి","m.stone":"రాయి",
  "obj.wood":"బల్లలు, కుర్చీలు, తలుపులు, పెన్సిళ్ళు, క్రికెట్ బ్యాట్లు","obj.glass":"కిటికీలు, గ్లాసులు, సీసాలు, కళ్ళద్దాలు","obj.iron":"మేకులు, గేట్లు, బాణలులు, తాళం చెవులు, వంతెనలు","obj.plastic":"సీసాలు, బకెట్లు, బొమ్మలు, పెన్నులు, కుర్చీలు","obj.paper":"పుస్తకాలు, సంచులు, అట్టపెట్టెలు, నోట్లు","obj.salt":"ఆహారానికి రుచి, ఊరగాయలు, చేపల నిల్వ","obj.sugar":"టీ, మిఠాయిలు, జామ్, కేకులు","obj.sand":"గాజు తయారీ, సిమెంటు, భవనాలు","obj.cotton":"బట్టలు, తువ్వాళ్ళు, వత్తులు, దుప్పట్లు","obj.stone":"భవనాలు, విగ్రహాలు, రోడ్లు, తిరగలి రాళ్ళు",
  "ico.wood":"🪑 🚪 ✏️ 🏏 🛶","ico.glass":"🪟 🥛 🍾 👓 💡","ico.iron":"🔩 🔑 🍳 🚲 🌉","ico.plastic":"🧴 🪣 🧸 🖊️ 🪥","ico.paper":"📚 🛍️ 📦 💵 📰","ico.salt":"🧂 🥒 🐟 🍳 🥘","ico.sugar":"🍬 ☕ 🍰 🍯 🍮","ico.sand":"🏖️ 🧱 🏗️ ⏳ 🥛","ico.cotton":"👕 🧦 🛏️ 🧣 🕯️","ico.stone":"🗿 🛣️ 🏛️ 🪨 🏠",
  "v.mat":"పదార్థం","v.lus":"మెరుపు","v.hard":"కాఠిన్యం","v.sol":"నీటిలో కరుగుతుందా","v.light":"కాంతి","v.float":"నీటిలో: తేలుతుందా?","v.dis":"{g} g లో కరిగేది",
  "y.lus":"మెరిసేది (ద్యుతి)","n.lus":"మెరవనిది","y.hard":"గట్టిది: గీతలు పడవు","n.hard":"మెత్తనిది: సులువుగా గీతలు","y.sol":"కరిగేది","n.sol":"కరగనిది","y.float":"తేలుతుంది","n.float":"మునుగుతుంది","y.light":"కాంతిని పోనిస్తుంది","n.light":"కాంతిని ఆపుతుంది",
  "l.tr":"పారదర్శక: స్పష్టంగా కనిపిస్తుంది","l.tl":"పాక్షిక పారదర్శక: కొంత కాంతి, మసకగా","l.op":"అపారదర్శక: కాంతి పోదు",
  "tt.lus":"మెరుస్తుందా లేదా?","tt.hard":"గీత పరీక్ష","tt.sol":"కరుగుతుందా?","tt.light":"కాంతి దాటుతుందా?","tt.float":"తేలుతుందా మునుగుతుందా?","tt.table":"వర్గీకరణ పట్టిక",
  "t1.lus.y":"{m} మెరుస్తుంది: కొత్తగా కోసిన లేదా మెరుగు పెట్టిన లోహాల్లాగే దాని ఉపరితలం మెరుస్తుంది.","t1.lus.n":"{m} మెరవదు: దాని ఉపరితలం లోహంలా మెరవదు.",
  "t1.hard.y":"{m} గట్టిది: ఇనుప మేకుతో దానిపై గీత పడదు.","t1.hard.n":"{m} మెత్తనిది: సులువుగా గీతలు పడతాయి లేదా నొక్కుకుపోతుంది.",
  "t1.light.y":"{m} కాంతిని పోనిస్తుంది.","t1.light.n":"{m} కాంతిని పోనివ్వదు.",
  "t1.float.y":"{m} నీటిపై తేలుతుంది.","t1.float.n":"{m} నీటిలో మునుగుతుంది.",
  "t1all":"{m} మొత్తం {g} g 100 mL నీటిలో కరుగుతుంది ({m} కరిగేది: గది ఉష్ణోగ్రత వద్ద సుమారు {s} g వరకు).","t1sat":"{m} {g} g లో సుమారు {d} g మాత్రమే 100 mL నీటిలో కరుగుతుంది; మిగతా {l} g అడుగున చేరుతుంది. ద్రావణం సంతృప్తం.","t1no":"{m} కరగనిది: {g} g లో ఏదీ కరగదు, ఎంత కలిపినా అడుగునే ఉంటుంది.",
  "t1tab":"పట్టిక పది పదార్థాలను ఐదు ధర్మాలతో వర్గీకరిస్తుంది. {m} వరుసను చూడండి, దాని ధర్మాలన్నీ ఒకేసారి కనిపిస్తాయి.",
  "t2":"ఒక పదార్థం, అనేక వస్తువులు: {m} తో {obj} తయారవుతాయి. ఒక వస్తువు అనేక పదార్థాలతో కూడా తయారవుతుంది, ఉదా. పెన్సిల్ (చెక్క, గ్రాఫైట్).",
  "t3":"సరైన పనికి సరైన పదార్థం ఎంచుకోవడానికి ధర్మాల ఆధారంగా సమూహాలు చేస్తాం: కిటికీలకు పారదర్శక గాజు, వంట పాత్రలకు గట్టి లోహం, రెయిన్‌కోట్లకు నీరు చొరని ప్లాస్టిక్, పడవలకు తేలే పదార్థాలు.",
  "t4.lus":"మెరుపు (ద్యుతి) అంటే ఉపరితలం మెరవడం. ఇనుము, రాగి, బంగారం వంటి లోహాలు కొత్తగా ఉన్నప్పుడు మెరుస్తాయి; చెక్క, కాగితం, బట్ట మెరవవు. పాత ఇనుము తుప్పు పడితే మెరుపు కోల్పోతుంది.",
  "t4.hard":"కాఠిన్యం: గట్టి పదార్థాలపై సులువుగా గీతలు పడవు, నొక్కలేం (రాయి, ఇనుము, గాజు); మెత్తనివి అలా కాదు (పత్తి, స్పాంజి, వెన్న).",
  "t4.sol":"కరిగే పదార్థాలు నీటిలో కనిపించకుండా వ్యాపిస్తాయి (ఉప్పు, చక్కెర); కరగనివి అలాగే ఉంటాయి (ఇసుక, సుద్ద పొడి, రంపపు పొట్టు). పరిమిత మోతాదే కరుగుతుంది.",
  "t4.light":"పారదర్శక పదార్థాల గుండా స్పష్టంగా కనిపిస్తుంది, పాక్షిక పారదర్శకాలు కొంత కాంతిని పోనిస్తాయి, అపారదర్శకాలు కాంతిని పూర్తిగా ఆపుతాయి.",
  "t4.float":"కొన్ని పదార్థాలు తేలుతాయి (చెక్క, బెండు, ప్లాస్టిక్, ఎండు ఆకు); మరికొన్ని మునుగుతాయి (రాయి, ఇనుప మేకు, నాణెం, ఇసుక). ఇది పదార్థం మీద ఆధారపడుతుంది, పరిమాణం మీద మాత్రమే కాదు.",
  "t4.table":"వర్గీకరణ పట్టిక పదార్థాలను పోల్చడానికి సహాయపడుతుంది: ✓ అంటే ధర్మం ఉంది, ✗ అంటే లేదు.",
  "t5":"అడగండి: {m} ను {obj} కోసం ఉపయోగపడేలా చేసే ధర్మం ఏది? ఈ పరీక్షలు సురక్షితమైన ఇంటి వస్తువులతోనే చేయండి, సైన్స్ ప్రయోగశాలలో ఏదీ రుచి చూడవద్దు.",
  "q1s":"బోర్డుపై: గది ఉష్ణోగ్రత వద్ద 100 mL నీటిలో {m} {g} g కలిపారు. ఎంత కరుగుతుంది?","s1s":"100 mL నీటిలో సుమారు {s} g {m} కరుగుతుంది",
  "q1t":"బోర్డుపై: పట్టిక సహాయంతో {m} ను దాని ధర్మాలతో వర్ణించండి.","s1t":"పదార్థం వరుసను చదవండి",
  "q1.lus":"{m} మెరుస్తుందా?","q1.hard":"{m} గట్టిదా (గీత పడటం కష్టమా)?","q1.float":"{m} నీటిపై తేలుతుందా?","q1.light":"{m} కాంతిని పోనిస్తుందా?",
  "q3":"వీటిలో భిన్నమైనది ఏది: {list}?","s3":"{o} మాత్రమే భిన్నమైనది",
  "q4":"100 mL నీటిలో సుమారు 36 g ఉప్పు కరుగుతుంది. {v} mL లో ఎంత కరుగుతుంది? {v} mL లో {x} g వేస్తే ఏమైనా అడుగున చేరుతుందా?","a4a":"{d} g కరుగుతుంది; మొత్తం కరుగుతుంది","a4s":"{d} g కరుగుతుంది; {l} g అడుగున చేరుతుంది",
  "w.yes":"అవును","w.no":"కాదు","c.left":"అడుగున","c.many":"ఒక పదార్థం, అనేక వస్తువులు"
 },
 ta:{
  "sw.pl.kitchen":"சமையலறையில்","sw.pl.window":"சன்னல் அருகே","sw.pl.toolbox":"கருவிப் பெட்டியில்","sw.pl.playground":"விளையாட்டுத் திடலில்","sw.pl.pond":"குளத்தருகே","sw.pl.sorting":"வகுப்பில்","sw.pl.here":"இங்கே","sw.t.sol":"{place}, நீங்கள் {g} g (கிராம்: எவ்வளவு பொருள்) {m} எடுத்து 100 mL நீரில் (சுமார் அரை டம்ளர்) கலக்குகிறீர்கள்.","sw.t.lus":"{place}, நீங்கள் {m} துண்டு ஒன்றை உற்றுப் பார்க்கிறீர்கள்: அதன் மேற்பரப்பு பளபளக்கிறதா?","sw.t.hard":"{place}, நீங்கள் இரும்பு ஆணியால் {m} மீது கீற முயல்கிறீர்கள்.","sw.t.light":"{place}, நீங்கள் {m} மீது டார்ச் ஒளியை வீசுகிறீர்கள்: ஒளி மறுபக்கம் வருகிறதா?","sw.t.float":"{place}, நீங்கள் {m} துண்டு ஒன்றை நீர்த் தொட்டியில் போடுகிறீர்கள்.","sw.t.table":"{place}, ஓர் அட்டவணை பத்து மூலப்பொருள்களையும் ஐந்து சோதனைகளையும் காட்டுகிறது; {m} ஒளிர்கிறது.","sw.prop":"<b>பண்பு</b> என்பது ஒரு மூலப்பொருளில் நீங்கள் சோதிக்கக்கூடியது: அது பளபளக்கிறதா, கடினமானதா, கரைகிறதா, ஒளியைக் கடக்கவிடுகிறதா, மிதக்கிறதா? ஒரு மூலப்பொருள் எதற்குப் பயன்படும் என்பதைப் பண்புகளே முடிவு செய்கின்றன.","sw.insol":"{M} <b>கரையாதது</b> (அது கரைவதில்லை). எவ்வளவு கலக்கினாலும் {g} g முழுவதும் அடியிலேயே இருக்கும்.","sw.sat":"நீர் சுமார் {sol} g {m} மட்டுமே தாங்கும். எனவே {dis} g கரைகிறது, {g} − {dis} = <b>{left} g</b> அடியில் தங்குகிறது. நீர் நிரம்பிவிட்டது (தெவிட்டியது).","sw.soluble":"{M} <b>கரையக்கூடியது</b>: அது கண்ணுக்குத் தெரியாத சிறு துகள்களாக உடைந்து நீரில் பரவுகிறது. நீர் சுமார் {sol} g வரை தாங்கும் என்பதால் {g} g முழுவதும் கரைகிறது.","sw.lustrous":"{M} <b>பளபளப்பானது</b>: புதிய உலோகக் கரண்டி போல மின்னுகிறது.","sw.dull":"{M} <b>மங்கலானது</b>: அது உலோகம் போல மின்னுவதில்லை.","sw.hard":"ஆணி ஏறக்குறைய எந்தக் குறியும் விடவில்லை, எனவே {m} <b>கடினமானது</b>.","sw.soft":"ஆணி அதை எளிதாகக் கீறுகிறது, எனவே {m} <b>மென்மையானது</b>.","sw.light.tr":"ஒளி நேராகக் கடக்கிறது, தெளிவாகத் தெரிகிறது: {m} <b>ஒளிபுகும்</b> பொருள்.","sw.light.tl":"சிறிது ஒளி கடக்கிறது, ஆனால் காட்சி மங்கலாக உள்ளது: {m} <b>ஒளிகசியும்</b> பொருள்.","sw.light.op":"ஒளி சிறிதும் கடப்பதில்லை: {m} <b>ஒளிபுகா</b> பொருள்.","sw.floats":"{M} மேலேயே இருக்கிறது: அது <b>மிதக்கிறது</b>.","sw.sinks":"{M} அடிக்குச் செல்கிறது: அது <b>மூழ்குகிறது</b>.","sw.table":"✓ என்றால் \"ஆம், இந்தப் பண்பு உண்டு\", ✗ என்றால் \"இல்லை\", ½ என்றால் \"ஓரளவு\". ஐந்து விடைகளையும் பார்க்க {m} வரிசையைப் படியுங்கள்.","sw.use":"இந்தப் பண்புகளால்தான் {m} {obj} ஆகியவற்றுக்குப் பயன்படுகிறது.","sw.trySalt":"முயன்று பாருங்கள்: அளவு நகர்த்தியை 36 g க்கு மேல் தள்ளி, அடியில் துகள்கள் குவிவதைப் பாருங்கள்.","sw.trySol":"முயன்று பாருங்கள்: உப்பு 🧂 ஐத் தேர்ந்தெடுத்து அளவு நகர்த்தியை உயர்த்துங்கள்: சுமார் 36 g க்குப் பின் துகள்கள் அடியில் தங்கும்.","sw.tryTable":"முயன்று பாருங்கள்: வேறொரு மூலப்பொருளைத் தேர்ந்தெடுத்து, அட்டவணையில் அதன் வரிசை ஒளிர்வதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: வேறொரு மூலப்பொருளைத் தேர்ந்தெடுத்து, வலப்புற அட்டையில் எந்த ✓, ✗ மாறுகின்றன எனப் பாருங்கள்.",
  "name":"நம்மைச் சுற்றியுள்ள பொருள்கள்: பண்புகளின்படி வகைப்படுத்துதல்",
  "fsub":"✨ பளபளப்பு · 💪 கடினத்தன்மை · 💧 நீரில் கரைதல் · 🔦 ஒளியைக் கடத்துதல் · 🌊 மிதத்தல்",
  "idea":"ஒவ்வொரு பொருளும் ஒன்று அல்லது பல மூலப்பொருள்களால் ஆனது. மூலப்பொருள்களை அவற்றின் பண்புகளால் வகைப்படுத்துகிறோம்: பளபளப்பானவை அல்லது மங்கலானவை, கடினமானவை அல்லது மென்மையானவை, நீரில் கரைபவை அல்லது கரையாதவை, ஒளிபுகும், ஒளிகசியும் அல்லது ஒளிபுகாதவை, மிதப்பவையா என்று. பண்புகளே எதை எதற்குப் பயன்படுத்தலாம் என்பதைத் தீர்மானிக்கின்றன.",
  "p.mat":"மூலப்பொருள்","p.test":"சோதனை","p.g":"100 mL நீரில் இட்ட அளவு",
  "ex.kitchen":"🍬 சமையலறை: கரையுமா?","ex.window":"🪟 சன்னல்: ஒளி கடக்குமா?","ex.toolbox":"🔩 கருவிப் பெட்டி: பளபளப்பா?","ex.playground":"🪨 விளையாட்டுத் திடல்: கடினமா மென்மையா?","ex.pond":"🪵 குளம்: மிதக்குமா மூழ்குமா?","ex.sorting":"📋 வகுப்பறை வகைப்படுத்தல் அட்டவணை",
  "m.wood":"மரம்","m.glass":"கண்ணாடி","m.iron":"இரும்பு","m.plastic":"நெகிழி","m.paper":"காகிதம்","m.salt":"உப்பு","m.sugar":"சர்க்கரை","m.sand":"மணல்","m.cotton":"பருத்தி","m.stone":"கல்",
  "obj.wood":"மேசைகள், நாற்காலிகள், கதவுகள், பென்சில்கள், கிரிக்கெட் மட்டைகள்","obj.glass":"சன்னல்கள், டம்ளர்கள், புட்டிகள், மூக்குக்கண்ணாடிகள்","obj.iron":"ஆணிகள், வாயிற்கதவுகள், வாணலிகள், சாவிகள், பாலங்கள்","obj.plastic":"புட்டிகள், வாளிகள், பொம்மைகள், பேனாக்கள், நாற்காலிகள்","obj.paper":"புத்தகங்கள், பைகள், அட்டைப்பெட்டிகள், பணத்தாள்கள்","obj.salt":"உணவுச் சுவை, ஊறுகாய், மீனைப் பதப்படுத்துதல்","obj.sugar":"தேநீர், இனிப்புகள், பழப்பாகு, கேக்குகள்","obj.sand":"கண்ணாடி செய்தல், சிமெண்ட், கட்டடங்கள்","obj.cotton":"ஆடைகள், துண்டுகள், திரிகள், போர்வைகள்","obj.stone":"கட்டடங்கள், சிலைகள், சாலைகள், அம்மிக்கல்",
  "ico.wood":"🪑 🚪 ✏️ 🏏 🛶","ico.glass":"🪟 🥛 🍾 👓 💡","ico.iron":"🔩 🔑 🍳 🚲 🌉","ico.plastic":"🧴 🪣 🧸 🖊️ 🪥","ico.paper":"📚 🛍️ 📦 💵 📰","ico.salt":"🧂 🥒 🐟 🍳 🥘","ico.sugar":"🍬 ☕ 🍰 🍯 🍮","ico.sand":"🏖️ 🧱 🏗️ ⏳ 🥛","ico.cotton":"👕 🧦 🛏️ 🧣 🕯️","ico.stone":"🗿 🛣️ 🏛️ 🪨 🏠",
  "v.mat":"மூலப்பொருள்","v.lus":"பளபளப்பு","v.hard":"கடினத்தன்மை","v.sol":"நீரில் கரையுமா","v.light":"ஒளி","v.float":"நீரில்: மிதக்குமா?","v.dis":"{g} g இல் கரைவது",
  "y.lus":"பளபளப்பானது","n.lus":"மங்கலானது","y.hard":"கடினமானது: கீறல் விழாது","n.hard":"மென்மையானது: எளிதில் கீறல்","y.sol":"கரையும்","n.sol":"கரையாது","y.float":"மிதக்கும்","n.float":"மூழ்கும்","y.light":"ஒளியைக் கடத்தும்","n.light":"ஒளியைத் தடுக்கும்",
  "l.tr":"ஒளிபுகும்: தெளிவாகத் தெரியும்","l.tl":"ஒளிகசியும்: சிறிது ஒளி, மங்கலாக","l.op":"ஒளிபுகா: ஒளி கடக்காது",
  "tt.lus":"பளபளப்பா மங்கலா?","tt.hard":"கீறல் சோதனை","tt.sol":"கரையுமா?","tt.light":"ஒளி கடக்குமா?","tt.float":"மிதக்குமா மூழ்குமா?","tt.table":"வகைப்படுத்தல் அட்டவணை",
  "t1.lus.y":"{m} பளபளப்பானது: புதிதாக வெட்டிய அல்லது தேய்த்த உலோகங்களைப் போல அதன் பரப்பு மின்னுகிறது.","t1.lus.n":"{m} மங்கலானது: அதன் பரப்பு உலோகம் போல மின்னுவதில்லை.",
  "t1.hard.y":"{m} கடினமானது: இரும்பு ஆணியால் அதில் கீறல் விழுவதில்லை.","t1.hard.n":"{m} மென்மையானது: எளிதில் கீறல் விழும் அல்லது அழுந்தும்.",
  "t1.light.y":"{m} ஒளியைக் கடக்க விடுகிறது.","t1.light.n":"{m} ஒளியைக் கடக்க விடுவதில்லை.",
  "t1.float.y":"{m} நீரில் மிதக்கிறது.","t1.float.n":"{m} நீரில் மூழ்குகிறது.",
  "t1all":"{m} முழு {g} g உம் 100 mL நீரில் கரைகிறது ({m} கரையும்: அறை வெப்பநிலையில் சுமார் {s} g வரை).","t1sat":"{m} {g} g இல் சுமார் {d} g மட்டுமே 100 mL நீரில் கரைகிறது; மீதி {l} g அடியில் தங்குகிறது. கரைசல் தெவிட்டியது.","t1no":"{m} கரையாது: {g} g இல் எதுவும் கரைவதில்லை, எவ்வளவு கலக்கினாலும் அடியிலேயே இருக்கும்.",
  "t1tab":"அட்டவணை பத்து மூலப்பொருள்களை ஐந்து பண்புகளால் வகைப்படுத்துகிறது. {m} வரிசையைப் பாருங்கள், அதன் எல்லாப் பண்புகளும் ஒரே நேரத்தில் தெரியும்.",
  "t2":"ஒரு மூலப்பொருள், பல பொருள்கள்: {m} கொண்டு {obj} செய்யப்படுகின்றன. ஒரு பொருளும் பல மூலப்பொருள்களால் ஆகலாம், எ.கா. பென்சில் (மரம், கிராஃபைட்).",
  "t3":"சரியான வேலைக்குச் சரியான மூலப்பொருளைத் தேர்ந்தெடுக்கப் பண்புகளால் குழுக்களாகப் பிரிக்கிறோம்: சன்னலுக்கு ஒளிபுகும் கண்ணாடி, சமையல் பாத்திரத்துக்குக் கடினமான உலோகம், மழைச்சட்டைக்கு நீர் புகா நெகிழி, படகுக்கு மிதக்கும் பொருள்கள்.",
  "t4.lus":"பளபளப்பு என்பது பரப்பின் மினுமினுப்பு. இரும்பு, தாமிரம், தங்கம் போன்ற உலோகங்கள் புதிதாக இருக்கும்போது மின்னும்; மரம், காகிதம், துணி மங்கலானவை. பழைய இரும்பு துருப்பிடிக்கும்போது பளபளப்பை இழக்கிறது.",
  "t4.hard":"கடினத்தன்மை: கடினமான பொருள்களை எளிதில் கீறவோ அழுத்தவோ முடியாது (கல், இரும்பு, கண்ணாடி); மென்மையானவற்றை முடியும் (பருத்தி, கடற்பஞ்சு, வெண்ணெய்).",
  "t4.sol":"கரையும் பொருள்கள் நீரில் மறைந்து பரவுகின்றன (உப்பு, சர்க்கரை); கரையாதவை அப்படியே இருக்கும் (மணல், சுண்ணக்கட்டித் தூள், மரத்தூள்). குறிப்பிட்ட அளவு மட்டுமே கரையும்.",
  "t4.light":"ஒளிபுகும் பொருள்கள் வழியே தெளிவாகத் தெரியும், ஒளிகசியும் பொருள்கள் சிறிது ஒளியை விடும், ஒளிபுகாதவை ஒளியை முழுதும் தடுக்கும்.",
  "t4.float":"சில பொருள்கள் மிதக்கும் (மரம், தக்கை, நெகிழி, காய்ந்த இலை); சில மூழ்கும் (கல், இரும்பு ஆணி, நாணயம், மணல்). இது அளவை மட்டும் அல்ல, மூலப்பொருளைப் பொறுத்தது.",
  "t4.table":"வகைப்படுத்தல் அட்டவணை மூலப்பொருள்களை ஒப்பிட உதவுகிறது: ✓ என்றால் பண்பு உண்டு, ✗ என்றால் இல்லை.",
  "t5":"கேளுங்கள்: {m} ஐ {obj} செய்யப் பயனுள்ளதாக்கும் பண்பு எது? இந்தச் சோதனைகளைப் பாதுகாப்பான வீட்டுப் பொருள்களுடன் மட்டுமே செய்யுங்கள்; அறிவியல் ஆய்வகத்தில் எதையும் சுவைக்காதீர்கள்.",
  "q1s":"பலகையில்: அறை வெப்பநிலையில் 100 mL நீரில் {m} {g} g கலக்கப்படுகிறது. எவ்வளவு கரையும்?","s1s":"100 mL நீரில் சுமார் {s} g {m} கரையும்",
  "q1t":"பலகையில்: அட்டவணையைப் பயன்படுத்தி {m} ஐ அதன் பண்புகளால் விவரிக்கவும்.","s1t":"மூலப்பொருளின் வரிசையைப் படிக்கவும்",
  "q1.lus":"{m} பளபளப்பானதா?","q1.hard":"{m} கடினமானதா (கீறுவது கடினமா)?","q1.float":"{m} நீரில் மிதக்குமா?","q1.light":"{m} ஒளியைக் கடக்க விடுமா?",
  "q3":"இவற்றில் பொருந்தாதது எது: {list}?","s3":"{o} மட்டுமே வேறுபட்டது",
  "q4":"100 mL நீரில் சுமார் 36 g உப்பு கரையும். {v} mL இல் எவ்வளவு கரையும்? {v} mL இல் {x} g இட்டால் ஏதேனும் அடியில் தங்குமா?","a4a":"{d} g கரையும்; முழுவதும் கரையும்","a4s":"{d} g கரையும்; {l} g அடியில் தங்கும்",
  "w.yes":"ஆம்","w.no":"இல்லை","c.left":"அடியில்","c.many":"ஒரு மூலப்பொருள், பல பொருள்கள்"
 },
 kn:{
  "sw.pl.kitchen":"ಅಡುಗೆಮನೆಯಲ್ಲಿ","sw.pl.window":"ಕಿಟಕಿಯ ಬಳಿ","sw.pl.toolbox":"ಉಪಕರಣ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ","sw.pl.playground":"ಆಟದ ಮೈದಾನದಲ್ಲಿ","sw.pl.pond":"ಕೊಳದ ಬಳಿ","sw.pl.sorting":"ತರಗತಿಯಲ್ಲಿ","sw.pl.here":"ಇಲ್ಲಿ","sw.t.sol":"{place}, ನೀವು {g} g (ಗ್ರಾಂ: ಎಷ್ಟು ಪದಾರ್ಥ) {m} ತೆಗೆದುಕೊಂಡು 100 mL ನೀರಿನಲ್ಲಿ (ಸುಮಾರು ಅರ್ಧ ಲೋಟ) ಕಲಕುತ್ತೀರಿ.","sw.t.lus":"{place}, ನೀವು ಒಂದು {m} ತುಂಡನ್ನು ಹತ್ತಿರದಿಂದ ನೋಡುತ್ತೀರಿ: ಅದರ ಮೇಲ್ಮೈ ಹೊಳೆಯುತ್ತದೆಯೇ?","sw.t.hard":"{place}, ನೀವು ಕಬ್ಬಿಣದ ಮೊಳೆಯಿಂದ {m} ಮೇಲೆ ಗೀರಲು ಪ್ರಯತ್ನಿಸುತ್ತೀರಿ.","sw.t.light":"{place}, ನೀವು {m} ಮೇಲೆ ಟಾರ್ಚ್ ಬೆಳಕು ಬೀರುತ್ತೀರಿ: ಬೆಳಕು ಇನ್ನೊಂದು ಬದಿಗೆ ಬರುತ್ತದೆಯೇ?","sw.t.float":"{place}, ನೀವು ಒಂದು {m} ತುಂಡನ್ನು ನೀರಿನ ತೊಟ್ಟಿಗೆ ಹಾಕುತ್ತೀರಿ.","sw.t.table":"{place}, ಒಂದು ಕೋಷ್ಟಕ ಹತ್ತು ಪದಾರ್ಥಗಳು ಮತ್ತು ಐದು ಪರೀಕ್ಷೆಗಳನ್ನು ತೋರಿಸುತ್ತದೆ, {m} ಬೆಳಗಿದೆ.","sw.prop":"<b>ಗುಣ</b> ಎಂದರೆ ಒಂದು ಪದಾರ್ಥದ ಬಗ್ಗೆ ನೀವು ಪರೀಕ್ಷಿಸಬಹುದಾದದ್ದು: ಅದು ಹೊಳೆಯುತ್ತದೆಯೇ, ಗಟ್ಟಿಯೇ, ಕರಗುತ್ತದೆಯೇ, ಬೆಳಕನ್ನು ದಾಟಿಸುತ್ತದೆಯೇ, ತೇಲುತ್ತದೆಯೇ? ಒಂದು ಪದಾರ್ಥ ಯಾವುದಕ್ಕೆ ಉಪಯುಕ್ತ ಎಂಬುದನ್ನು ಗುಣಗಳೇ ನಿರ್ಧರಿಸುತ್ತವೆ.","sw.insol":"{M} <b>ಕರಗದ್ದು</b> (ಅದು ಕರಗುವುದಿಲ್ಲ). ಎಷ್ಟು ಕಲಕಿದರೂ {g} g ಎಲ್ಲವೂ ತಳದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.","sw.sat":"ನೀರು ಸುಮಾರು {sol} g {m} ಮಾತ್ರ ಹಿಡಿದಿಡಬಲ್ಲದು. ಆದ್ದರಿಂದ {dis} g ಕರಗುತ್ತದೆ, {g} − {dis} = <b>{left} g</b> ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ನೀರು ತುಂಬಿದೆ (ಸಂತೃಪ್ತ).","sw.soluble":"{M} <b>ಕರಗುವಂಥದ್ದು</b>: ಅದು ಕಣ್ಣಿಗೆ ಕಾಣದಷ್ಟು ಸಣ್ಣ ಕಣಗಳಾಗಿ ಒಡೆದು ನೀರಿನಲ್ಲಿ ಹರಡುತ್ತದೆ. ನೀರು ಸುಮಾರು {sol} g ವರೆಗೆ ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ {g} g ಎಲ್ಲವೂ ಕರಗುತ್ತದೆ.","sw.lustrous":"{M} <b>ಹೊಳೆಯುವಂಥದ್ದು</b>: ಹೊಸ ಲೋಹದ ಚಮಚದಂತೆ ಮಿನುಗುತ್ತದೆ.","sw.dull":"{M} <b>ಮಂದ</b>: ಅದು ಲೋಹದಂತೆ ಹೊಳೆಯುವುದಿಲ್ಲ.","sw.hard":"ಮೊಳೆ ಬಹುತೇಕ ಗುರುತು ಬಿಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ {m} <b>ಗಟ್ಟಿ</b>.","sw.soft":"ಮೊಳೆ ಅದನ್ನು ಸುಲಭವಾಗಿ ಗೀರುತ್ತದೆ, ಆದ್ದರಿಂದ {m} <b>ಮೆತ್ತಗೆ</b>.","sw.light.tr":"ಬೆಳಕು ನೇರವಾಗಿ ದಾಟುತ್ತದೆ, ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ: {m} <b>ಪಾರದರ್ಶಕ</b>.","sw.light.tl":"ಸ್ವಲ್ಪ ಬೆಳಕು ದಾಟುತ್ತದೆ, ಆದರೆ ನೋಟ ಮಸುಕಾಗಿದೆ: {m} <b>ಅರೆಪಾರದರ್ಶಕ</b>.","sw.light.op":"ಬೆಳಕು ಸ್ವಲ್ಪವೂ ದಾಟುವುದಿಲ್ಲ: {m} <b>ಅಪಾರದರ್ಶಕ</b>.","sw.floats":"{M} ಮೇಲೆಯೇ ಇರುತ್ತದೆ: ಅದು <b>ತೇಲುತ್ತದೆ</b>.","sw.sinks":"{M} ತಳಕ್ಕೆ ಹೋಗುತ್ತದೆ: ಅದು <b>ಮುಳುಗುತ್ತದೆ</b>.","sw.table":"✓ ಎಂದರೆ \"ಹೌದು, ಇದಕ್ಕೆ ಈ ಗುಣ ಇದೆ\", ✗ ಎಂದರೆ \"ಇಲ್ಲ\", ½ ಎಂದರೆ \"ಭಾಗಶಃ\". ಐದೂ ಉತ್ತರಗಳನ್ನು ನೋಡಲು {m} ಸಾಲನ್ನು ಓದಿ.","sw.use":"ಈ ಗುಣಗಳಿಂದಲೇ {m} {obj} ಗಾಗಿ ಬಳಕೆಯಾಗುತ್ತದೆ.","sw.trySalt":"ಪ್ರಯತ್ನಿಸಿ: ಪ್ರಮಾಣದ ಸ್ಲೈಡರ್ ಅನ್ನು 36 g ಮೀರಿ ತಳ್ಳಿ ತಳದಲ್ಲಿ ಕಣಗಳು ರಾಶಿಯಾಗುವುದನ್ನು ನೋಡಿ.","sw.trySol":"ಪ್ರಯತ್ನಿಸಿ: ಉಪ್ಪು 🧂 ಆರಿಸಿ ಪ್ರಮಾಣದ ಸ್ಲೈಡರ್ ಏರಿಸಿ: ಸುಮಾರು 36 g ನಂತರ ಕಣಗಳು ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.","sw.tryTable":"ಪ್ರಯತ್ನಿಸಿ: ಬೇರೆ ಪದಾರ್ಥ ಆರಿಸಿ ಕೋಷ್ಟಕದಲ್ಲಿ ಅದರ ಸಾಲು ಬೆಳಗುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬೇರೆ ಪದಾರ್ಥ ಆರಿಸಿ ಬಲಬದಿಯ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಯಾವ ✓ ಮತ್ತು ✗ ಬದಲಾಗುತ್ತವೆ ಎಂದು ನೋಡಿ.",
  "name":"ನಮ್ಮ ಸುತ್ತಲಿನ ವಸ್ತುಗಳು: ಗುಣಗಳ ಆಧಾರದ ಮೇಲೆ ವರ್ಗೀಕರಣ",
  "fsub":"✨ ಹೊಳಪು · 💪 ಗಡಸುತನ · 💧 ನೀರಿನಲ್ಲಿ ಕರಗುವಿಕೆ · 🔦 ಬೆಳಕು ದಾಟಿಸುವಿಕೆ · 🌊 ತೇಲುವಿಕೆ",
  "idea":"ಪ್ರತಿ ವಸ್ತುವೂ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಪದಾರ್ಥಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ. ಪದಾರ್ಥಗಳನ್ನು ಅವುಗಳ ಗುಣಗಳಿಂದ ವರ್ಗೀಕರಿಸುತ್ತೇವೆ: ಹೊಳೆಯುವವೇ ಮಂದವೇ, ಗಟ್ಟಿಯೇ ಮೆತ್ತಗೆಯೇ, ನೀರಿನಲ್ಲಿ ಕರಗುವವೇ ಕರಗದವೇ, ಪಾರದರ್ಶಕ, ಅರೆಪಾರದರ್ಶಕ ಅಥವಾ ಅಪಾರದರ್ಶಕ, ತೇಲುತ್ತವೆಯೇ. ಯಾವ ಪದಾರ್ಥ ಯಾವುದಕ್ಕೆ ಬಳಕೆಯಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ಗುಣಗಳೇ ನಿರ್ಧರಿಸುತ್ತವೆ.",
  "p.mat":"ಪದಾರ್ಥ","p.test":"ಪರೀಕ್ಷೆ","p.g":"100 mL ನೀರಿಗೆ ಹಾಕಿದ ಪ್ರಮಾಣ",
  "ex.kitchen":"🍬 ಅಡುಗೆಮನೆ: ಕರಗುತ್ತದೆಯೇ?","ex.window":"🪟 ಕಿಟಕಿ: ಬೆಳಕು ದಾಟುತ್ತದೆಯೇ?","ex.toolbox":"🔩 ಉಪಕರಣ ಪೆಟ್ಟಿಗೆ: ಹೊಳೆಯುತ್ತದೆಯೇ?","ex.playground":"🪨 ಆಟದ ಮೈದಾನ: ಗಟ್ಟಿಯೇ ಮೆತ್ತಗೆಯೇ?","ex.pond":"🪵 ಕೊಳ: ತೇಲುತ್ತದೆಯೇ ಮುಳುಗುತ್ತದೆಯೇ?","ex.sorting":"📋 ತರಗತಿಯ ವರ್ಗೀಕರಣ ಕೋಷ್ಟಕ",
  "m.wood":"ಮರ","m.glass":"ಗಾಜು","m.iron":"ಕಬ್ಬಿಣ","m.plastic":"ಪ್ಲಾಸ್ಟಿಕ್","m.paper":"ಕಾಗದ","m.salt":"ಉಪ್ಪು","m.sugar":"ಸಕ್ಕರೆ","m.sand":"ಮರಳು","m.cotton":"ಹತ್ತಿ","m.stone":"ಕಲ್ಲು",
  "obj.wood":"ಮೇಜುಗಳು, ಕುರ್ಚಿಗಳು, ಬಾಗಿಲುಗಳು, ಪೆನ್ಸಿಲ್‌ಗಳು, ಕ್ರಿಕೆಟ್ ಬ್ಯಾಟ್‌ಗಳು","obj.glass":"ಕಿಟಕಿಗಳು, ಲೋಟಗಳು, ಬಾಟಲಿಗಳು, ಕನ್ನಡಕಗಳು","obj.iron":"ಮೊಳೆಗಳು, ಗೇಟುಗಳು, ಬಾಣಲೆಗಳು, ಕೀಲಿಗಳು, ಸೇತುವೆಗಳು","obj.plastic":"ಬಾಟಲಿಗಳು, ಬಕೆಟ್‌ಗಳು, ಆಟಿಕೆಗಳು, ಪೆನ್ನುಗಳು, ಕುರ್ಚಿಗಳು","obj.paper":"ಪುಸ್ತಕಗಳು, ಚೀಲಗಳು, ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆಗಳು, ನೋಟುಗಳು","obj.salt":"ಆಹಾರಕ್ಕೆ ರುಚಿ, ಉಪ್ಪಿನಕಾಯಿ, ಮೀನು ಸಂರಕ್ಷಣೆ","obj.sugar":"ಚಹಾ, ಸಿಹಿತಿಂಡಿ, ಜಾಮ್, ಕೇಕ್","obj.sand":"ಗಾಜು ತಯಾರಿಕೆ, ಸಿಮೆಂಟ್, ಕಟ್ಟಡಗಳು","obj.cotton":"ಬಟ್ಟೆಗಳು, ಟವೆಲ್‌ಗಳು, ಬತ್ತಿಗಳು, ಹೊದಿಕೆಗಳು","obj.stone":"ಕಟ್ಟಡಗಳು, ಪ್ರತಿಮೆಗಳು, ರಸ್ತೆಗಳು, ಬೀಸುವ ಕಲ್ಲು",
  "ico.wood":"🪑 🚪 ✏️ 🏏 🛶","ico.glass":"🪟 🥛 🍾 👓 💡","ico.iron":"🔩 🔑 🍳 🚲 🌉","ico.plastic":"🧴 🪣 🧸 🖊️ 🪥","ico.paper":"📚 🛍️ 📦 💵 📰","ico.salt":"🧂 🥒 🐟 🍳 🥘","ico.sugar":"🍬 ☕ 🍰 🍯 🍮","ico.sand":"🏖️ 🧱 🏗️ ⏳ 🥛","ico.cotton":"👕 🧦 🛏️ 🧣 🕯️","ico.stone":"🗿 🛣️ 🏛️ 🪨 🏠",
  "v.mat":"ಪದಾರ್ಥ","v.lus":"ಹೊಳಪು","v.hard":"ಗಡಸುತನ","v.sol":"ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆಯೇ","v.light":"ಬೆಳಕು","v.float":"ನೀರಿನಲ್ಲಿ: ತೇಲುತ್ತದೆಯೇ?","v.dis":"{g} g ನಲ್ಲಿ ಕರಗುವುದು",
  "y.lus":"ಹೊಳೆಯುವ","n.lus":"ಮಂದ","y.hard":"ಗಟ್ಟಿ: ಗೀರು ಬೀಳದು","n.hard":"ಮೆತ್ತಗೆ: ಸುಲಭವಾಗಿ ಗೀರು","y.sol":"ಕರಗುವ","n.sol":"ಕರಗದ","y.float":"ತೇಲುತ್ತದೆ","n.float":"ಮುಳುಗುತ್ತದೆ","y.light":"ಬೆಳಕು ದಾಟಿಸುತ್ತದೆ","n.light":"ಬೆಳಕು ತಡೆಯುತ್ತದೆ",
  "l.tr":"ಪಾರದರ್ಶಕ: ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ","l.tl":"ಅರೆಪಾರದರ್ಶಕ: ಸ್ವಲ್ಪ ಬೆಳಕು, ಮಸುಕು","l.op":"ಅಪಾರದರ್ಶಕ: ಬೆಳಕು ದಾಟದು",
  "tt.lus":"ಹೊಳೆಯುತ್ತದೆಯೇ?","tt.hard":"ಗೀರು ಪರೀಕ್ಷೆ","tt.sol":"ಕರಗುತ್ತದೆಯೇ?","tt.light":"ಬೆಳಕು ದಾಟುತ್ತದೆಯೇ?","tt.float":"ತೇಲುತ್ತದೆಯೇ ಮುಳುಗುತ್ತದೆಯೇ?","tt.table":"ವರ್ಗೀಕರಣ ಕೋಷ್ಟಕ",
  "t1.lus.y":"{m} ಹೊಳೆಯುತ್ತದೆ: ಹೊಸದಾಗಿ ಕತ್ತರಿಸಿದ ಅಥವಾ ಉಜ್ಜಿದ ಲೋಹಗಳಂತೆ ಅದರ ಮೇಲ್ಮೈ ಮಿನುಗುತ್ತದೆ.","t1.lus.n":"{m} ಮಂದ: ಅದರ ಮೇಲ್ಮೈ ಲೋಹದಂತೆ ಹೊಳೆಯುವುದಿಲ್ಲ.",
  "t1.hard.y":"{m} ಗಟ್ಟಿ: ಕಬ್ಬಿಣದ ಮೊಳೆಯಿಂದ ಅದರ ಮೇಲೆ ಗೀರು ಬೀಳುವುದಿಲ್ಲ.","t1.hard.n":"{m} ಮೆತ್ತಗೆ: ಸುಲಭವಾಗಿ ಗೀರು ಬೀಳುತ್ತದೆ ಅಥವಾ ಒತ್ತಲ್ಪಡುತ್ತದೆ.",
  "t1.light.y":"{m} ಬೆಳಕನ್ನು ದಾಟಿಸುತ್ತದೆ.","t1.light.n":"{m} ಬೆಳಕನ್ನು ದಾಟಿಸುವುದಿಲ್ಲ.",
  "t1.float.y":"{m} ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ.","t1.float.n":"{m} ನೀರಿನಲ್ಲಿ ಮುಳುಗುತ್ತದೆ.",
  "t1all":"{m} ನ ಪೂರ್ತಿ {g} g 100 mL ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ ({m} ಕರಗುವ ಪದಾರ್ಥ: ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಸುಮಾರು {s} g ವರೆಗೆ).","t1sat":"{m} ನ {g} g ನಲ್ಲಿ ಸುಮಾರು {d} g ಮಾತ್ರ 100 mL ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತದೆ; ಉಳಿದ {l} g ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ದ್ರಾವಣ ಸಂತೃಪ್ತ.","t1no":"{m} ಕರಗದ ಪದಾರ್ಥ: {g} g ನಲ್ಲಿ ಏನೂ ಕರಗುವುದಿಲ್ಲ, ಎಷ್ಟು ಕಲಕಿದರೂ ತಳದಲ್ಲೇ ಇರುತ್ತದೆ.",
  "t1tab":"ಕೋಷ್ಟಕ ಹತ್ತು ಪದಾರ್ಥಗಳನ್ನು ಐದು ಗುಣಗಳಿಂದ ವರ್ಗೀಕರಿಸುತ್ತದೆ. {m} ಸಾಲನ್ನು ನೋಡಿ, ಅದರ ಎಲ್ಲ ಗುಣಗಳು ಒಮ್ಮೆಲೇ ಕಾಣುತ್ತವೆ.",
  "t2":"ಒಂದು ಪದಾರ್ಥ, ಅನೇಕ ವಸ್ತುಗಳು: {m} ನಿಂದ {obj} ಮಾಡಲಾಗುತ್ತದೆ. ಒಂದು ವಸ್ತುವೂ ಅನೇಕ ಪದಾರ್ಥಗಳಿಂದ ಮಾಡಲ್ಪಡಬಹುದು, ಉದಾ. ಪೆನ್ಸಿಲ್ (ಮರ, ಗ್ರಾಫೈಟ್).",
  "t3":"ಸರಿಯಾದ ಕೆಲಸಕ್ಕೆ ಸರಿಯಾದ ಪದಾರ್ಥ ಆರಿಸಲು ಗುಣಗಳಿಂದ ಗುಂಪು ಮಾಡುತ್ತೇವೆ: ಕಿಟಕಿಗೆ ಪಾರದರ್ಶಕ ಗಾಜು, ಅಡುಗೆ ಪಾತ್ರೆಗೆ ಗಟ್ಟಿ ಲೋಹ, ಮಳೆ ಅಂಗಿಗೆ ನೀರು ಒಳಬಿಡದ ಪ್ಲಾಸ್ಟಿಕ್, ದೋಣಿಗೆ ತೇಲುವ ಪದಾರ್ಥಗಳು.",
  "t4.lus":"ಹೊಳಪು ಎಂದರೆ ಮೇಲ್ಮೈಯ ಮಿನುಗು. ಕಬ್ಬಿಣ, ತಾಮ್ರ, ಚಿನ್ನದಂತಹ ಲೋಹಗಳು ಹೊಸದಾಗಿದ್ದಾಗ ಹೊಳೆಯುತ್ತವೆ; ಮರ, ಕಾಗದ, ಬಟ್ಟೆ ಮಂದ. ಹಳೆಯ ಕಬ್ಬಿಣ ತುಕ್ಕು ಹಿಡಿದಾಗ ಹೊಳಪು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t4.hard":"ಗಡಸುತನ: ಗಟ್ಟಿ ಪದಾರ್ಥಗಳನ್ನು ಸುಲಭವಾಗಿ ಗೀರಲು ಅಥವಾ ಒತ್ತಲು ಆಗದು (ಕಲ್ಲು, ಕಬ್ಬಿಣ, ಗಾಜು); ಮೆತ್ತಗಿನವನ್ನು ಆಗುತ್ತದೆ (ಹತ್ತಿ, ಸ್ಪಂಜು, ಬೆಣ್ಣೆ).",
  "t4.sol":"ಕರಗುವ ಪದಾರ್ಥಗಳು ನೀರಿನಲ್ಲಿ ಕಾಣದಂತೆ ಹರಡುತ್ತವೆ (ಉಪ್ಪು, ಸಕ್ಕರೆ); ಕರಗದವು ಹಾಗೆಯೇ ಉಳಿಯುತ್ತವೆ (ಮರಳು, ಸೀಮೆಸುಣ್ಣದ ಪುಡಿ, ಮರದ ಹೊಟ್ಟು). ನಿರ್ದಿಷ್ಟ ಪ್ರಮಾಣ ಮಾತ್ರ ಕರಗುತ್ತದೆ.",
  "t4.light":"ಪಾರದರ್ಶಕ ಪದಾರ್ಥಗಳ ಮೂಲಕ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ, ಅರೆಪಾರದರ್ಶಕಗಳು ಸ್ವಲ್ಪ ಬೆಳಕು ದಾಟಿಸುತ್ತವೆ, ಅಪಾರದರ್ಶಕಗಳು ಬೆಳಕನ್ನು ಪೂರ್ತಿ ತಡೆಯುತ್ತವೆ.",
  "t4.float":"ಕೆಲವು ಪದಾರ್ಥಗಳು ತೇಲುತ್ತವೆ (ಮರ, ಬೆಂಡು, ಪ್ಲಾಸ್ಟಿಕ್, ಒಣ ಎಲೆ); ಕೆಲವು ಮುಳುಗುತ್ತವೆ (ಕಲ್ಲು, ಕಬ್ಬಿಣದ ಮೊಳೆ, ನಾಣ್ಯ, ಮರಳು). ಇದು ಗಾತ್ರ ಮಾತ್ರವಲ್ಲ, ಪದಾರ್ಥವನ್ನು ಅವಲಂಬಿಸಿದೆ.",
  "t4.table":"ವರ್ಗೀಕರಣ ಕೋಷ್ಟಕ ಪದಾರ್ಥಗಳನ್ನು ಹೋಲಿಸಲು ನೆರವಾಗುತ್ತದೆ: ✓ ಎಂದರೆ ಗುಣ ಇದೆ, ✗ ಎಂದರೆ ಇಲ್ಲ.",
  "t5":"ಕೇಳಿ: {m} ಅನ್ನು {obj} ಮಾಡಲು ಉಪಯುಕ್ತವಾಗಿಸುವ ಗುಣ ಯಾವುದು? ಈ ಪರೀಕ್ಷೆಗಳನ್ನು ಸುರಕ್ಷಿತ ಮನೆಯ ವಸ್ತುಗಳಿಂದ ಮಾತ್ರ ಮಾಡಿ; ವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಏನನ್ನೂ ರುಚಿ ನೋಡಬೇಡಿ.",
  "q1s":"ಫಲಕದಲ್ಲಿ: ಕೋಣೆಯ ತಾಪದಲ್ಲಿ 100 mL ನೀರಿನಲ್ಲಿ {m} ನ {g} g ಕಲಕಲಾಗಿದೆ. ಎಷ್ಟು ಕರಗುತ್ತದೆ?","s1s":"100 mL ನೀರಿನಲ್ಲಿ ಸುಮಾರು {s} g {m} ಕರಗುತ್ತದೆ",
  "q1t":"ಫಲಕದಲ್ಲಿ: ಕೋಷ್ಟಕ ಬಳಸಿ {m} ಅನ್ನು ಅದರ ಗುಣಗಳಿಂದ ವರ್ಣಿಸಿ.","s1t":"ಪದಾರ್ಥದ ಸಾಲನ್ನು ಓದಿ",
  "q1.lus":"{m} ಹೊಳೆಯುತ್ತದೆಯೇ?","q1.hard":"{m} ಗಟ್ಟಿಯೇ (ಗೀರುವುದು ಕಷ್ಟವೇ)?","q1.float":"{m} ನೀರಿನ ಮೇಲೆ ತೇಲುತ್ತದೆಯೇ?","q1.light":"{m} ಬೆಳಕನ್ನು ದಾಟಿಸುತ್ತದೆಯೇ?",
  "q3":"ಇವುಗಳಲ್ಲಿ ಬೇರೆಯಾದದ್ದು ಯಾವುದು: {list}?","s3":"{o} ಮಾತ್ರ ಬೇರೆಯಾಗಿದೆ",
  "q4":"100 mL ನೀರಿನಲ್ಲಿ ಸುಮಾರು 36 g ಉಪ್ಪು ಕರಗುತ್ತದೆ. {v} mL ನಲ್ಲಿ ಎಷ್ಟು ಕರಗುತ್ತದೆ? {v} mL ಗೆ {x} g ಹಾಕಿದರೆ ಏನಾದರೂ ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆಯೇ?","a4a":"{d} g ಕರಗುತ್ತದೆ; ಪೂರ್ತಿ ಕರಗುತ್ತದೆ","a4s":"{d} g ಕರಗುತ್ತದೆ; {l} g ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ",
  "w.yes":"ಹೌದು","w.no":"ಇಲ್ಲ","c.left":"ತಳದಲ್ಲಿ","c.many":"ಒಂದು ಪದಾರ್ಥ, ಅನೇಕ ವಸ್ತುಗಳು"
 }
},
kw:{
  en:{law:["materials","properties of materials","lustrous","dull","soluble or insoluble","insoluble","float or sink","hard or soft","sorting materials","grouping materials"],
    ex:{kitchen:["kitchen","sugar","dissolve"],window:["window","glass","transparent"],toolbox:["nail","toolbox","lustrous"],playground:["stone","scratch","hard or soft"],pond:["float","sink","pond"],sorting:["sorting table","grouping materials"]},
    param:{g:["amount"]},
    mtb:["properties of materials","lustrous","dull","soluble or insoluble","float or sink","hard or soft","sorting materials","grouping materials","scratch test"],
    mwood:["wood"],mglass:["glass"],miron:["iron","nail"],mplastic:["plastic"],mpaper:["paper"],msalt:["salt"],msugar:["sugar"],msand:["sand"],mcotton:["cotton"],mstone:["stone"],
    tlus:["lustrous","dull","shiny","lustre"],thard:["hard or soft","scratch"],tsol:["dissolve","soluble"],tlight:["transparent","translucent","opaque"],tfloat:["float","sink"],ttable:["sorting table","grouping materials"]},
  es:{law:["materiales","propiedades de los materiales","brillante","soluble o insoluble","insoluble","flota o se hunde","duro o blando","clasificar materiales"],
    ex:{kitchen:["cocina","azúcar","disuelve"],window:["ventana","vidrio"],toolbox:["clavo","herramientas"],playground:["piedra","rayar"],pond:["flota","se hunde","estanque","madera"],sorting:["tabla de clasificación","clasificar materiales"]},
    param:{g:["cantidad"]},
    mtb:["propiedades de los materiales","solubles e insolubles","flota o se hunde","duro o blando","clasificar materiales"],
    mwood:["madera"],mglass:["vidrio"],miron:["hierro","clavo"],mplastic:["plástico"],mpaper:["papel"],msalt:["sal "],msugar:["azúcar"],msand:["arena"],mcotton:["algodón"],mstone:["piedra"],
    tlus:["brillante","brillo"],thard:["duro o blando","rayar"],tsol:["disuelve","soluble"],tlight:["transparente","translúcido","opaco"],tfloat:["flota","se hunde"],ttable:["tabla de clasificación"]},
  hi:{law:["पदार्थों के गुण","चमकदार","घुलनशील","अघुलनशील","घुलती","तैरता या डूबता","कठोर या नरम","पदार्थों का समूह"],
    ex:{kitchen:["रसोई","चीनी","घुल"],window:["खिड़की","काँच","पारदर्शी"],toolbox:["कील","चमकदार"],playground:["पत्थर","खरोंच"],pond:["तैर","डूब","तालाब"],sorting:["छँटाई तालिका"]},
    param:{g:["मात्रा"]},
    mtb:["पदार्थों के गुण","घुलनशील","अघुलनशील","तैरता या डूबता","कठोर या नरम","चमकदार"],
    mwood:["लकड़ी"],mglass:["काँच","कांच"],miron:["लोहे","कील"],mplastic:["प्लास्टिक"],mpaper:["कागज़"],msalt:["नमक"],msugar:["चीनी"],msand:["रेत"],mcotton:["रुई"],mstone:["पत्थर"],
    tlus:["चमकदार","चमक"],thard:["कठोर","खरोंच"],tsol:["घुल"],tlight:["पारदर्शी","पारभासी","अपारदर्शी"],tfloat:["तैर","डूब"],ttable:["छँटाई तालिका"]},
  te:{law:["పదార్థాల ధర్మాలు","మెరిసే","కరిగే","కరగని","తేలుతుందా","గట్టిదా మెత్తనిదా","పదార్థాల వర్గీకరణ"],
    ex:{kitchen:["వంటగది","చక్కెర","కరుగు"],window:["కిటికీ","గాజు","పారదర్శక"],toolbox:["మేకు","మెరుస్తుంది"],playground:["రాయి","గీత"],pond:["తేలు","మునుగు","చెరువు"],sorting:["వర్గీకరణ పట్టిక"]},
    param:{g:["పరిమాణం"]},
    mtb:["పదార్థాల ధర్మాలు","కరిగే, కరగని","తేలుతుందా","గట్టిదా మెత్తనిదా"],
    mwood:["చెక్క"],mglass:["గాజు"],miron:["ఇనుప","ఇనుము"],mplastic:["ప్లాస్టిక్"],mpaper:["కాగితం"],msalt:["ఉప్పు"],msugar:["చక్కెర"],msand:["ఇసుక"],mcotton:["పత్తి"],mstone:["రాయి"],
    tlus:["మెరుస్తుంది","మెరిసే"],thard:["గట్టిదా","గీత"],tsol:["కరుగు"],tlight:["పారదర్శక"],tfloat:["తేలు","మునుగు"],ttable:["వర్గీకరణ పట్టిక"]},
  ta:{law:["பொருள்களின் பண்புகள்","பளபளப்ப","கரையும்","கரையாப்","மிதக்குமா","கடினமா மென்மையா","பொருள்களை வகைப்படுத்து"],
    ex:{kitchen:["சமையலறை","சர்க்கரை","கரையு"],window:["சன்னல்","கண்ணாடி","ஒளிபுகும்"],toolbox:["ஆணி","பளபளப்ப"],playground:["கல்","கீறல்"],pond:["மிதக்கு","மூழ்கு","குளம்"],sorting:["வகைப்படுத்தல் அட்டவணை"]},
    param:{g:["அளவு"]},
    mtb:["பொருள்களின் பண்புகள்","கரையும், கரையாப்","மிதக்குமா மூழ்குமா","கடினமா மென்மையா"],
    mwood:["மரம்"],mglass:["கண்ணாடி"],miron:["இரும்பு","ஆணி"],mplastic:["நெகிழி"],mpaper:["காகித"],msalt:["உப்பு"],msugar:["சர்க்கரை"],msand:["மணல்"],mcotton:["பருத்தி"],mstone:["கல்"],
    tlus:["பளபளப்ப"],thard:["கடினமா","கீறல்"],tsol:["கரையு"],tlight:["ஒளிபுகும்","ஒளிகசியும்","ஒளிபுகா"],tfloat:["மிதக்கு","மூழ்கு"],ttable:["வகைப்படுத்தல் அட்டவணை"]},
  kn:{law:["ವಸ್ತುಗಳ ಗುಣಗಳು","ಪದಾರ್ಥಗಳ ಗುಣ","ಹೊಳೆಯುವ","ಕರಗುವ","ಕರಗದ","ತೇಲುತ್ತದೆಯೇ","ಗಟ್ಟಿಯೇ ಮೆತ್ತಗೆಯೇ","ವಸ್ತುಗಳ ವರ್ಗೀಕರಣ"],
    ex:{kitchen:["ಅಡುಗೆಮನೆ","ಸಕ್ಕರೆ","ಕರಗು"],window:["ಕಿಟಕಿ","ಗಾಜು","ಪಾರದರ್ಶಕ"],toolbox:["ಮೊಳೆ","ಹೊಳೆ"],playground:["ಕಲ್ಲು","ಗೀರು"],pond:["ತೇಲು","ಮುಳುಗು","ಕೊಳ"],sorting:["ವರ್ಗೀಕರಣ ಕೋಷ್ಟಕ"]},
    param:{g:["ಪ್ರಮಾಣ"]},
    mtb:["ವಸ್ತುಗಳ ಗುಣಗಳು","ಕರಗುವ, ಕರಗದ","ತೇಲುತ್ತದೆಯೇ","ಗಟ್ಟಿಯೇ ಮೆತ್ತಗೆಯೇ"],
    mwood:["ಮರ"],mglass:["ಗಾಜು"],miron:["ಕಬ್ಬಿಣ","ಮೊಳೆ"],mplastic:["ಪ್ಲಾಸ್ಟಿಕ್"],mpaper:["ಕಾಗದ"],msalt:["ಉಪ್ಪು"],msugar:["ಸಕ್ಕರೆ"],msand:["ಮರಳು"],mcotton:["ಹತ್ತಿ"],mstone:["ಕಲ್ಲು"],
    tlus:["ಹೊಳೆ"],thard:["ಗಟ್ಟಿಯೇ","ಗೀರು"],tsol:["ಕರಗು"],tlight:["ಪಾರದರ್ಶಕ"],tfloat:["ತೇಲು","ಮುಳುಗು"],ttable:["ವರ್ಗೀಕರಣ ಕೋಷ್ಟಕ"]}
}
});
})(window.TB);
