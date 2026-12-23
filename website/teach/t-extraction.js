// Extraction of Metals — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='extraction', tx=TB.tr(ID);
const WJ='⁠'; // word joiner: CuO, ZnO are formulas, not English words
const MET=['Fe','Al','Cu','Zn','Au'];
const SER=['K','Na','Ca','Mg','Al','C','Zn','Fe','Pb','Cu','Ag','Au'];
const D={Fe:{cmp:'Fe₂O₃',Mc:160,Mm:56,k:2,meth:'c',eq:'2Fe₂O₃ + 3C → 4Fe + 3CO₂',cper:0.75,gas:'CO₂',gM:44,col:'#ff7043'},
  Al:{cmp:'Al₂O₃',Mc:102,Mm:27,k:2,meth:'e',eq:'2Al₂O₃ + 3C → 4Al + 3CO₂',cper:0.75,gas:'CO₂',gM:44,col:'#cfd8dc'},
  Cu:{cmp:'Cu'+WJ+'O',Mc:79.5,Mm:63.5,k:1,meth:'c',eq:'2Cu'+WJ+'O + C → 2Cu + CO₂',cper:0.5,gas:'CO₂',gM:44,col:'#d9844a'},
  Zn:{cmp:'Zn'+WJ+'O',Mc:81.4,Mm:65.4,k:1,meth:'c',eq:'Zn'+WJ+'O + C → Zn + CO',cper:1,gas:'CO',gM:28,col:'#b0bec5'},
  Au:{cmp:'Au',Mc:197,Mm:197,k:1,meth:'n',eq:'Au',cper:0,gas:'',gM:0,col:'#ffca28'}};
const mf=kg=>kg<1?fmt(kg*1000)+' g':fmt(kg)+' kg';
const fr=i=>{ const s=Math.sin(i*91.7+3.1)*43758.5453; return s-Math.floor(s); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:23, short:"MO + C → M + CO₂",
hint:[],
formula:'2Fe₂O₃ + 3C → 4Fe + 3CO₂ · Al₂O₃ → Al (electrolysis)',
params:{ met:{l:'p.met',choice:MET}, ore:{l:'p.ore',u:'kg',min:1,max:5000,step:1,kind:'mass'}, pct:{l:'p.pct',u:'%',min:0.001,max:100,step:0.001} },
examples:[
  {id:'iron',set:{met:'Fe',ore:1000,pct:80},ic:'🏗️'},
  {id:'cans',set:{met:'Al',ore:1000,pct:50},ic:'🥫'},
  {id:'wire',set:{met:'Cu',ore:500,pct:2},ic:'🔌'},
  {id:'gold',set:{met:'Au',ore:20,pct:0.005},ic:'🪙'}
],
calc(p){ const d=D[p.met]||D.Fe, cm=p.ore*p.pct/100, f=d.k*d.Mm/d.Mc, m=cm*f, cK=d.meth==='n'?0:m/d.Mm*d.cper*12, gas=d.meth==='n'?0:cK/12*d.gM, el=d.meth==='e'?m*54:0;
  return {d,cm,f,m,cK,gas,el,w:p.ore-m,rk:SER.indexOf(p.met)+1,rc:SER.indexOf('C')+1}; },
vals(p,r){ const d=r.d; return [[tx('v.meth'),tx('m.'+d.meth)],[tx('v.ore'),tx('o.'+p.met)],[tx('v.cmp'),mf(r.cm)+' '+d.cmp],[tx('v.metal'),mf(r.m)+' '+p.met],
  [tx('v.c'),mf(r.cK)],[tx('v.gas'),d.gas?mf(r.gas)+' '+d.gas:'0'],[tx('v.el'),fmt(r.el)+' MJ'],[tx('v.waste'),mf(r.w)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const d=r.d, out=[], S=(k,v)=>tx('sw.'+k,v), met=D[p.met]?p.met:'Fe', nm=S('n'+met);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const v={ore:fmt(p.ore),pct:fmt(p.pct),o:tx('o.'+p.met),cmp:d.cmp,cm:mf(r.cm),m:mf(r.m),f:fmt(r.f*100),nm,w:mf(r.w),cK:mf(r.cK),gas:mf(r.gas),g:d.gas,el:fmt(r.el)};
  out.push(S(ex.id)+' '+S(d.meth==='n'?'boardN':'board',v));
  out.push(S('idea'));
  out.push(d.meth==='c'?S('below'+met):d.meth==='e'?S('above'):S('bottom'));
  out.push(S(d.meth==='n'?'yieldN':'yield',v));
  out.push(d.meth==='c'?S(d.gas==='CO'?'cCO':'cCO2',v):d.meth==='e'?S('elec',v):S('pan'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const d=r.d;
  return [tx('t1.'+d.meth,{met:p.met,eq:d.eq}),tx('t2',{ore:fmt(p.ore),pct:fmt(p.pct),cmp:d.cmp,cm:mf(r.cm),m:mf(r.m),met:p.met,w:mf(r.w)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const d=r.d, e=t>=999?1:clamp((t%6)/4.5,0,1);
  // reactivity ladder (left): electrolysis above carbon, carbon below, free metals at the bottom
  const lx=16, ly=34, rh=36, lw=74;
  label(c,tx('c.series'),lx+60,16,THEME.muted,12,'left');
  SER.forEach((s,i)=>{ const y=ly+i*rh, on=s===p.met, isC=s==='C', g=i<5?'e':i<10?'c':'n';
    const col=g==='e'?THEME.force:g==='c'?THEME.fric:THEME.gold;
    c.fillStyle=isC?THEME.panel:col; c.globalAlpha=isC?1:on?1:0.45; rr(c,lx,y,lw,rh-6,7); c.fill(); c.globalAlpha=1;
    if(isC){ c.strokeStyle=THEME.ink; c.setLineDash([4,4]); c.lineWidth=1.5; rr(c,lx,y,lw,rh-6,7); c.stroke(); c.setLineDash([]); }
    if(on){ c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,lx-2,y-2,lw+4,rh-2,8); c.stroke(); }
    c.fillStyle=isC?THEME.ink:'#111'; c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,lx+lw/2,y+(rh-6)/2+1); });
  c.textBaseline='alphabetic';
  [[0,4,'e',THEME.force],[6,9,'c',THEME.fric],[10,11,'n',THEME.gold]].forEach(([a,b,k,col])=>{ const y0=ly+a*rh, y1=ly+b*rh+rh-6;
    c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(lx+lw+6,y0); c.lineTo(lx+lw+12,y0); c.lineTo(lx+lw+12,y1); c.lineTo(lx+lw+6,y1); c.stroke(); });
  const yM=ly+(r.rk-1)*rh+15; arrow(c,lx+lw+16,yM,lx+lw+52,yM,THEME.ink,null,3);
  // the method (middle)
  const mx=180, mw=380;
  c.fillStyle=THEME.panel; rr(c,mx-6,10,mw+12,58,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 19px '+CF; c.textAlign='center'; c.fillText(d.meth==='n'?'🪙 '+tx('c.free'):d.eq,mx+mw/2,36,mw-10);
  c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.fillText(tx('m.'+d.meth),mx+mw/2,58,mw-10);
  if(d.meth==='c'){ // blast furnace: charge moving down, hot air blown in, molten metal tapped
    c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(mx+130,90); c.lineTo(mx+250,90); c.lineTo(mx+300,420); c.lineTo(mx+80,420); c.closePath(); c.fill();
    c.fillStyle='#3e2723'; c.beginPath(); c.moveTo(mx+145,100); c.lineTo(mx+235,100); c.lineTo(mx+280,400); c.lineTo(mx+100,400); c.closePath(); c.fill();
    for(let k=0;k<30;k++){ const kind=k%3, y=100+((t*18+k*37)%240), x=mx+150+fr(k)*80+(y-100)*0.12*(fr(k+5)-0.5)*2;
      c.fillStyle=kind===0?'#8e4a2a':kind===1?'#1b1b1b':'#eeeeee'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    const glow=0.55+0.3*Math.sin(t*5); c.fillStyle=`rgba(255,140,0,${glow})`; c.fillRect(mx+110,330,160,30);
    c.fillStyle='#fdd835'; c.fillRect(mx+100,362,180,12); c.fillStyle=d.col; c.fillRect(mx+98,374,184,26);
    for(const s of [-1,1]){ const x0=s<0?mx+40:mx+340, x1=s<0?mx+105:mx+275; arrow(c,x0,345,x1,345,THEME.fric,null,4); }
    label(c,tx('c.air'),mx+60,320,THEME.fric,13); label(c,tx('c.slag'),mx+190,450,'#f9a825',13,'center');
    const flow=e; c.fillStyle=d.col; c.fillRect(mx+280,386,60*flow+4,8); c.beginPath(); c.ellipse(mx+350,440,10+30*flow,8,0,0,7); c.fill();
    label(c,p.met,mx+350,474,THEME.ink,15);
    for(let k=0;k<5;k++){ const u=(t*0.5+k/5)%1; c.fillStyle='rgba(200,200,200,'+(0.6-0.5*u)+')'; c.beginPath(); c.arc(mx+190+12*Math.sin(k+t),88-u*40,7+8*u,0,7); c.fill(); }
    label(c,d.gas+' ↑',mx+290,96,THEME.muted,14); label(c,tx('c.furnace'),mx+190,508,THEME.ink,15); }
  else if(d.meth==='e'){ // electrolysis cell: carbon anodes in molten alumina, aluminium collects at the bottom
    c.fillStyle='#455a64'; rr(c,mx+20,200,340,230,10); c.fill();
    c.fillStyle='#ffb74d'; c.fillRect(mx+34,214,312,150); c.fillStyle='#cfd8dc'; c.fillRect(mx+34,364,312,52*(0.3+0.7*e));
    c.fillStyle='#212121'; c.fillRect(mx+40,120,300,16);
    for(let i=0;i<4;i++){ const x=mx+60+i*72; c.fillRect(x,136,44,140);
      for(let k=0;k<3;k++){ const u=(t*0.8+k/3+i*0.2)%1; c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=2; c.beginPath(); c.arc(x+22+8*Math.sin(t*3+k),276-u*70,4,0,7); c.stroke(); } }
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(mx+190,120); c.lineTo(mx+190,96); c.stroke();
    const ep=(t*0.6)%1; c.fillStyle=THEME.gold; c.beginPath(); c.arc(mx+190,96+24*ep,4,0,7); c.fill();
    label(c,tx('c.anode'),mx+190,100,THEME.force,13); label(c,tx('c.cath'),mx+190,452,THEME.vel,13);
    label(c,p.met+' ↓',mx+300,392,'#263238',14); label(c,tx('c.cell'),mx+190,500,THEME.ink,15); }
  else { // panning: sand washes away, dense gold stays in the pan
    c.fillStyle='rgba(40,130,200,0.6)'; c.fillRect(mx-6,300,mw+12,200);
    for(let i=0;i<8;i++){ const x=mx+((t*60+i*60)%mw); c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=2; c.beginPath(); c.moveTo(x,320+i*20); c.lineTo(x+30,320+i*20); c.stroke(); }
    const a=0.15*Math.sin(t*3), cx=mx+190, cy=230; c.save(); c.translate(cx,cy); c.rotate(a);
    c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(0,0,150,46,0,0,7); c.fill(); c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(0,-6,132,34,0,0,7); c.fill();
    const sand=Math.round(40*(1-0.8*e)); c.fillStyle='#d7ccc8'; for(let i=0;i<sand;i++){ c.fillRect(-110+fr(i)*220,-24+fr(i+40)*30,4,4); }
    c.fillStyle='#ffd54f'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(-20+fr(i+80)*40,-4+fr(i+90)*10,3,0,7); c.fill(); } c.restore();
    for(let i=0;i<8;i++){ const u=(t*0.7+i/8)%1; c.fillStyle='#d7ccc8'; c.fillRect(cx+140+u*60,cy+10+u*90,4,4); }
    label(c,tx('c.sand'),mx+300,300,THEME.ink,13); label(c,'Au',cx,cy-60,THEME.gold,16); label(c,tx('c.pan'),cx,150,THEME.ink,15); }
  // numbers (right): ore → compound → metal, bar lengths on a square-root scale so small amounts still show
  const px=590, pw=350;
  readout(c,[tx('c.ore')+': '+mf(p.ore),d.cmp+': '+mf(r.cm),p.met+': '+mf(r.m)].concat(r.el?['⚡ '+fmt(r.el)+' MJ']:[]).concat(r.gas?[d.gas+': '+mf(r.gas)]:[]),px,14);
  const by=250, bars=[[tx('c.ore'),p.ore,'#8d6e63'],[d.cmp,r.cm,THEME.fric],[p.met,r.m*e,d.col]];
  c.fillStyle=THEME.panel; rr(c,px-6,by-14,pw+12,170,12); c.fill();
  bars.forEach(([lab,v,col],i)=>{ const y=by+i*50, w=Math.max(3,(pw-120)*Math.sqrt(clamp(v/p.ore,0,1)));
    c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='left'; c.fillText(lab,px+4,y+22,100); c.fillStyle=col; rr(c,px+110,y+6,w,26,6); c.fill(); });
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText('√',px+pw-14,by+150,14);
  label(c,ex.ic+' '+tx('c.use.'+ex.id),px+pw/2,450,THEME.gold,15);
},
problems(p,r){ const d=r.d;
  const cur={from:true,q:tx('q1',{ore:fmt(p.ore),pct:fmt(p.pct),cmp:d.cmp,met:p.met}),steps:[tx('s1a',{cmp:d.cmp,ore:fmt(p.ore),pct:fmt(p.pct),cm:mf(r.cm)}),tx('s1b',{met:p.met,cmp:d.cmp,f:fmt(r.f*100,1)}),`m = ${mf(r.cm)} × ${fmt(r.f*100,1)} ÷ 100 = ${mf(r.m)}`],ans:mf(r.m)+' '+p.met};
  const m2=pick(['Na','Mg','Al','Zn','Fe','Pb','Cu','Ca','K']), r2=SER.indexOf(m2)+1, up=r2<r.rc;
  const q2={q:tx('q2',{met:m2}),steps:[tx('s2a',{met:m2,r:r2,rc:r.rc}),tx(up?'s2.e':'s2.c',{met:m2})],ans:tx(up?'m.e':'m.c')};
  const m3=pick([56,112,224,560,1120,2240]);
  const q3={q:tx('q3',{m:m3}),steps:[tx('s3a'),`m(C) = ${m3} × 36 ÷ 224 = ${fmt(m3*36/224)} kg`],ans:fmt(m3*36/224)+' kg'};
  const n4=pick([100,200,400,1000,2000]), kg=n4*0.015;
  const q4={q:tx('q4',{n:n4}),steps:[tx('s4a',{n:n4,kg:fmt(kg)}),`E = ${fmt(kg)} × 54 × 0.95 = ${fmt(kg*54*0.95)} MJ`],ans:fmt(kg*54*0.95)+' MJ'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let first=null;
  MET.forEach(m=>{ (KW['m'+m]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(!first||i<first[1])) first=[m,i]; }); });
  if(first) setP('met',first[0]);
  nums.forEach(n=>{ const a=after(x,n);
    if(a.startsWith('%')){ setP('pct',n.v); n.kind='used'; }
    else if(n.kind==='mass'){ setP('ore',n.v*n.f); } }); },
tests:[
  ["en","blast furnace: 1000 kg of haematite ore, 80% of it iron oxide","iron",{"met":"Fe","ore":1000,"pct":80}],
  ["en","extraction of aluminium for drink cans: 1000 kg of bauxite ore, 50% pure","cans",{"met":"Al","ore":1000,"pct":50}],
  ["en","copper wire from copper ore: 500 kg of ore at 2%","wire",{"met":"Cu","ore":500,"pct":2}],
  ["en","gold panning to extract gold: 20 kg of sand with 0.005% gold","gold",{"met":"Au","ore":20,"pct":0.005}],
  ["es","extracción de hierro en un alto horno con 1000 kg de hematita","iron",{"met":"Fe","ore":1000}],
  ["es","bateo de oro: extraer oro de 20 kg de arena con 0.005%","gold",{"met":"Au","ore":20,"pct":0.005}],
  ["hi","ताँबे के अयस्क से ताँबे का तार, 500 किलो अयस्क","wire",{"met":"Cu","ore":500}],
  ["hi","धमन भट्टी में हेमेटाइट से लोहा बनाना, अयस्क में 80% आयरन ऑक्साइड","iron",{"met":"Fe","pct":80}],
  ["te","బంగారం వెతకడం: 20 కిలోల ఇసుకను కడిగి బంగారు రేణువులు వేరుచేయడం","gold",{"met":"Au","ore":20}],
  ["te","అల్యూమినియం డబ్బాల పునర్వినియోగం, బాక్సైట్ ధాతువు 1000 కిలోలు","cans",{"met":"Al","ore":1000}],
  ["ta","அலுமினிய டப்பா மறுசுழற்சி, 1000 கிலோ பாக்சைட் தாது","cans",{"met":"Al","ore":1000}],
  ["ta","செப்புத் தாதுவிலிருந்து செப்புக் கம்பி, 2% தாமிர ஆக்சைடு","wire",{"met":"Cu","pct":2}],
  ["kn","ಊದು ಕುಲುಮೆಯಲ್ಲಿ ಹೆಮಟೈಟ್‌ನಿಂದ ಕಬ್ಬಿಣ, 1000 ಕಿಲೋ ಅದಿರು","iron",{"met":"Fe","ore":1000}],
  ["kn","ಮರಳಿನಿಂದ ಚಿನ್ನ ಸೋಸುವುದು: 20 ಕಿಲೋ ಮರಳು, ಚಿನ್ನದ ಕಣಗಳು","gold",{"met":"Au","ore":20}]
],
i18n:{
 en:{
  "sw.nFe":"iron","sw.nAl":"aluminium","sw.nCu":"copper","sw.nZn":"zinc","sw.nAu":"gold","sw.iron":"A blast furnace makes iron for steel.","sw.cans":"Drink cans need aluminium.","sw.wire":"Electric wires need copper.","sw.gold":"Someone pans for gold in a river.","sw.board":"On the board: {ore} kg of ore ({o}), and {pct}% of it is the useful compound.","sw.boardN":"On the board: {ore} kg of river sand, and {pct}% of it is gold grains.","sw.idea":"Most metals are locked in rocks called <b>ores</b>, often joined to oxygen. The <b>reactivity series</b> ranks how strongly metals hold on to oxygen. Carbon can steal oxygen from metals below it; metals above carbon need electricity; the least reactive, like gold, are found pure.","sw.belowFe":"Iron is <b>below carbon</b>, so heating the ore with carbon takes the oxygen away and leaves the metal.","sw.belowCu":"Copper is <b>below carbon</b>, so heating the ore with carbon takes the oxygen away and leaves the metal.","sw.belowZn":"Zinc is <b>below carbon</b>, so heating the ore with carbon takes the oxygen away and leaves the metal.","sw.above":"Aluminium is <b>above carbon</b>: carbon cannot take its oxygen, so the melted ore is split with electricity (<b>electrolysis</b>).","sw.bottom":"Gold is at the very <b>bottom</b>: it does not react with air or water, so it is already pure metal and only has to be washed out of the sand.","sw.yield":"{cmp} in the ore: {ore} kg × {pct}% → {cm}. Only {f}% of that is metal, so you get <b>{m} of {nm}</b>. The other {w} is waste (rock and the oxygen taken away).","sw.yieldN":"{cmp} in the ore: {ore} kg × {pct}% → {cm}. That is all gold: <b>{m}</b>. The other {w} is waste (rock and sand).","sw.cCO":"It uses about {cK} of carbon and gives off {gas} of {g} gas (poisonous, so it is burned off).","sw.cCO2":"It uses about {cK} of carbon and gives off {gas} of {g} gas (a greenhouse gas).","sw.elec":"It needs about {el} MJ (megajoules) of electricity, which is why recycling cans saves so much energy.","sw.pan":"Gold is very heavy, so when the pan is swirled the light sand washes away and the gold stays at the bottom.","sw.try":"Try it: pick another metal and see which method the reactivity ladder on the right chooses.",
  "name":"Extraction of Metals",
  "fsub":"a metal's place in the reactivity series decides how it is extracted: electrolysis above carbon, heating with carbon below it, found free at the very bottom",
  "idea":"Most metals are found in ores as oxides, sulphides or carbonates. Metals below carbon in the reactivity series (zinc, iron, lead, copper) are extracted by heating the oxide with carbon, which takes the oxygen away: the oxide is reduced. Metals above carbon (aluminium, magnesium, sodium) hold oxygen too strongly, so their molten compounds are split by electrolysis, which needs a lot of electricity. Gold is so unreactive that it is found as the free metal.",
  "p.met":"metal","p.ore":"mass of ore","p.pct":"compound in the ore",
  "m.e":"electrolysis of the molten compound","m.c":"heating with carbon (reduction)","m.n":"found free: separated by panning",
  "o.Fe":"haematite, Fe₂O₃","o.Al":"bauxite, purified to alumina, Al₂O₃","o.Cu":"copper ore, treated as copper oxide","o.Zn":"zinc blende, roasted to zinc oxide","o.Au":"gold grains in river sand",
  "ex.iron":"🏭 Iron from haematite in a blast furnace","ex.cans":"🥫 Aluminium for drink cans","ex.wire":"🔌 Copper for electric wire","ex.gold":"🪙 Gold panning in a river",
  "v.meth":"method","v.ore":"ore","v.cmp":"compound in the ore","v.metal":"metal obtained","v.c":"carbon used","v.gas":"gas given off","v.el":"electricity used","v.waste":"waste rock or slag",
  "t1.c":"{met} is below carbon in the reactivity series, so carbon can take the oxygen from its oxide: {eq}.",
  "t1.e":"{met} is above carbon in the reactivity series: carbon cannot reduce its oxide, so the molten compound is split by electrolysis: {eq}.",
  "t1.n":"{met} is at the bottom of the series and does not react with air or water, so it is found as the free metal and only has to be separated from sand and rock.",
  "t2":"{ore} kg of ore with {pct}% {cmp} contains {cm} of {cmp}, which gives {m} of {met}. The other {w} is waste.",
  "t3":"Ask: iron is made by heating its oxide with carbon. Why can't aluminium be made the same way? (Aluminium is above carbon in the series, so carbon cannot take its oxygen.)",
  "t4.iron":"In a blast furnace, coke burns in hot air to form carbon monoxide, which reduces the iron oxide. Limestone removes sand as slag, and molten iron is tapped from the bottom. The furnace gas is collected and burned, because carbon monoxide is poisonous.",
  "t4.cans":"Making aluminium by electrolysis needs about 54 MJ of electricity per kg. Recycling a can uses only about 5% of that energy, so collecting cans saves electricity and bauxite.",
  "t4.wire":"Copper ores often contain less than 2% copper, so tonnes of rock are mined for a little metal. The copper is then purified by electrolysis, because wires need very pure copper to conduct well.",
  "t4.gold":"Gold is unreactive and very dense (19.3 g/cm³). When river sand is swirled in a pan, the light sand washes away and the gold grains stay at the bottom.",
  "c.series":"reactivity","c.free":"found free","c.furnace":"blast furnace","c.air":"hot air","c.slag":"slag","c.cell":"electrolysis cell","c.anode":"carbon anodes (+)","c.cath":"cathode (−)",
  "c.pan":"panning","c.sand":"sand washes out","c.ore":"ore",
  "c.use.iron":"steel for buildings","c.use.cans":"drink cans","c.use.wire":"electric wire","c.use.gold":"jewellery",
  "q1":"On the board: {ore} kg of ore contains {pct}% {cmp}. What mass of {met} can be extracted?",
  "s1a":"mass of {cmp} = {ore} × {pct} ÷ 100 = {cm}",
  "s1b":"{met} is {f}% of the mass of {cmp}",
  "q2":"Is {met} extracted by heating its oxide with carbon, or by electrolysis?",
  "s2a":"{met} is #{r} in the series and carbon is #{rc} (#1 = most reactive)",
  "s2.e":"{met} is above carbon, so carbon cannot reduce its oxide",
  "s2.c":"{met} is below carbon, so carbon reduces its oxide",
  "q3":"2Fe₂O₃ + 3C → 4Fe + 3CO₂. What mass of carbon is needed to make {m} kg of iron?",
  "s3a":"4 × 56 = 224 kg of iron needs 3 × 12 = 36 kg of carbon",
  "q4":"Making 1 kg of aluminium by electrolysis uses about 54 MJ; recycling uses only 5% of that. How much energy is saved by recycling {n} cans of 15 g each?",
  "s4a":"mass of aluminium = {n} × 15 g = {kg} kg"
 },
 es:{
  "sw.nFe":"hierro","sw.nAl":"aluminio","sw.nCu":"cobre","sw.nZn":"zinc","sw.nAu":"oro","sw.iron":"Un alto horno produce hierro para hacer acero.","sw.cans":"Las latas de bebida necesitan aluminio.","sw.wire":"Los cables eléctricos necesitan cobre.","sw.gold":"Alguien busca oro con una batea en un río.","sw.board":"En la pizarra: {ore} kg de mena ({o}), y el {pct}% es el compuesto útil.","sw.boardN":"En la pizarra: {ore} kg de arena de río, y el {pct}% son granos de oro.","sw.idea":"La mayoría de los metales están atrapados en rocas llamadas <b>menas</b>, muchas veces unidos al oxígeno. La <b>serie de reactividad</b> ordena los metales según la fuerza con que retienen el oxígeno. El carbono puede robar el oxígeno a los metales que están por debajo de él; los que están por encima necesitan electricidad; los menos reactivos, como el oro, se encuentran puros.","sw.belowFe":"El hierro está <b>por debajo del carbono</b>, así que al calentar la mena con carbono se le quita el oxígeno y queda el metal.","sw.belowCu":"El cobre está <b>por debajo del carbono</b>, así que al calentar la mena con carbono se le quita el oxígeno y queda el metal.","sw.belowZn":"El zinc está <b>por debajo del carbono</b>, así que al calentar la mena con carbono se le quita el oxígeno y queda el metal.","sw.above":"El aluminio está <b>por encima del carbono</b>: el carbono no puede quitarle el oxígeno, así que la mena fundida se separa con electricidad (<b>electrólisis</b>).","sw.bottom":"El oro está al <b>final</b> de la serie: no reacciona con el aire ni con el agua, así que ya es metal puro y solo hay que separarlo de la arena lavándolo.","sw.yield":"{cmp} en la mena: {ore} kg × {pct}% → {cm}. Solo el {f}% de eso es metal, así que obtienes <b>{m} de {nm}</b>. Los otros {w} son desecho (roca y el oxígeno quitado).","sw.yieldN":"{cmp} en la mena: {ore} kg × {pct}% → {cm}. Todo eso es oro: <b>{m}</b>. Los otros {w} son desecho (roca y arena).","sw.cCO":"Gasta unos {cK} de carbono y desprende {gas} de gas {g} (venenoso, así que se quema).","sw.cCO2":"Gasta unos {cK} de carbono y desprende {gas} de gas {g} (un gas de efecto invernadero).","sw.elec":"Necesita unos {el} MJ (megajulios) de electricidad; por eso reciclar latas ahorra tanta energía.","sw.pan":"El oro pesa mucho, así que al girar la batea la arena ligera se va con el agua y el oro se queda en el fondo.","sw.try":"Pruébalo: elige otro metal y mira qué método escoge la escalera de reactividad de la derecha.",
  "name":"Extracción de metales",
  "fsub":"el lugar de un metal en la serie de reactividad decide cómo se extrae: electrólisis por encima del carbono, calentar con carbono por debajo, y libre en la naturaleza al final",
  "idea":"La mayoría de los metales están en menas como óxidos, sulfuros o carbonatos. Los metales por debajo del carbono en la serie de reactividad (zinc, hierro, plomo, cobre) se extraen calentando el óxido con carbono, que le quita el oxígeno: el óxido se reduce. Los metales por encima del carbono (aluminio, magnesio, sodio) retienen el oxígeno con demasiada fuerza, así que sus compuestos fundidos se separan por electrólisis, que gasta mucha electricidad. El oro es tan poco reactivo que se encuentra como metal libre.",
  "p.met":"metal","p.ore":"masa de mena","p.pct":"compuesto en la mena",
  "m.e":"electrólisis del compuesto fundido","m.c":"calentar con carbono (reducción)","m.n":"se halla libre: se separa por bateo",
  "o.Fe":"hematita, Fe₂O₃","o.Al":"bauxita, purificada a alúmina, Al₂O₃","o.Cu":"mena de cobre, tratada como óxido de cobre","o.Zn":"blenda de zinc, tostada a óxido de zinc","o.Au":"granos de oro en arena de río",
  "ex.iron":"🏭 Hierro de hematita en un alto horno","ex.cans":"🥫 Aluminio para latas de bebida","ex.wire":"🔌 Cobre para cables eléctricos","ex.gold":"🪙 Bateo de oro en un río",
  "v.meth":"método","v.ore":"mena","v.cmp":"compuesto en la mena","v.metal":"metal obtenido","v.c":"carbono usado","v.gas":"gas desprendido","v.el":"electricidad usada","v.waste":"roca de desecho o escoria",
  "t1.c":"El {met} está por debajo del carbono en la serie de reactividad, así que el carbono puede quitarle el oxígeno a su óxido: {eq}.",
  "t1.e":"El {met} está por encima del carbono en la serie: el carbono no puede reducir su óxido, así que el compuesto fundido se separa por electrólisis: {eq}.",
  "t1.n":"El {met} está al final de la serie y no reacciona con el aire ni con el agua, así que se encuentra como metal libre y solo hay que separarlo de la arena y la roca.",
  "t2":"{ore} kg de mena con {pct}% de {cmp} contienen {cm} de {cmp}, que dan {m} de {met}. Los otros {w} son desecho.",
  "t3":"Pregunta: el hierro se obtiene calentando su óxido con carbono. ¿Por qué no se puede obtener así el aluminio? (El aluminio está por encima del carbono en la serie, así que el carbono no puede quitarle el oxígeno.)",
  "t4.iron":"En un alto horno, el coque arde en aire caliente y forma monóxido de carbono, que reduce el óxido de hierro. La caliza elimina la arena como escoria y el hierro fundido se saca por abajo. El gas del horno se recoge y se quema, porque el monóxido de carbono es venenoso.",
  "t4.cans":"Obtener aluminio por electrólisis gasta unos 54 MJ de electricidad por kg. Reciclar una lata usa solo un 5% de esa energía, así que juntar latas ahorra electricidad y bauxita.",
  "t4.wire":"Las menas de cobre suelen tener menos de un 2% de cobre, así que se extraen toneladas de roca para un poco de metal. Luego el cobre se purifica por electrólisis, porque los cables necesitan cobre muy puro para conducir bien.",
  "t4.gold":"El oro es poco reactivo y muy denso (19.3 g/cm³). Al girar arena de río en una batea, la arena ligera se va con el agua y los granos de oro quedan en el fondo.",
  "c.series":"reactividad","c.free":"se halla libre","c.furnace":"alto horno","c.air":"aire caliente","c.slag":"escoria","c.cell":"celda de electrólisis","c.anode":"ánodos de carbono (+)","c.cath":"cátodo (−)",
  "c.pan":"bateo","c.sand":"la arena se va","c.ore":"mena",
  "c.use.iron":"acero para edificios","c.use.cans":"latas de bebida","c.use.wire":"cable eléctrico","c.use.gold":"joyas",
  "q1":"En la pizarra: {ore} kg de mena contienen {pct}% de {cmp}. ¿Qué masa de {met} se puede extraer?",
  "s1a":"masa de {cmp} = {ore} × {pct} ÷ 100 = {cm}",
  "s1b":"el {met} es el {f}% de la masa del {cmp}",
  "q2":"¿El {met} se extrae calentando su óxido con carbono o por electrólisis?",
  "s2a":"el {met} es el n.º {r} de la serie y el carbono el n.º {rc} (n.º 1 = el más reactivo)",
  "s2.e":"el {met} está por encima del carbono, así que el carbono no puede reducir su óxido",
  "s2.c":"el {met} está por debajo del carbono, así que el carbono reduce su óxido",
  "q3":"2Fe₂O₃ + 3C → 4Fe + 3CO₂. ¿Qué masa de carbono hace falta para obtener {m} kg de hierro?",
  "s3a":"4 × 56 = 224 kg de hierro necesitan 3 × 12 = 36 kg de carbono",
  "q4":"Obtener 1 kg de aluminio por electrólisis gasta unos 54 MJ; reciclarlo gasta solo un 5% de eso. ¿Cuánta energía se ahorra al reciclar {n} latas de 15 g cada una?",
  "s4a":"masa de aluminio = {n} × 15 g = {kg} kg"
 },
 hi:{
  "sw.nFe":"लोहा","sw.nAl":"ऐलुमिनियम","sw.nCu":"ताँबा","sw.nZn":"ज़िंक","sw.nAu":"सोना","sw.iron":"वात्या भट्टी (ब्लास्ट फर्नेस) स्टील के लिए लोहा बनाती है।","sw.cans":"पेय के डिब्बों के लिए ऐलुमिनियम चाहिए।","sw.wire":"बिजली के तारों के लिए ताँबा चाहिए।","sw.gold":"कोई नदी में तसले से सोना छान रहा है।","sw.board":"बोर्ड पर: {ore} kg अयस्क ({o}), और उसका {pct}% उपयोगी यौगिक है।","sw.boardN":"बोर्ड पर: {ore} kg नदी की रेत, और उसका {pct}% सोने के कण हैं।","sw.idea":"ज़्यादातर धातुएँ <b>अयस्क</b> नाम की चट्टानों में बंद रहती हैं, अक्सर ऑक्सीजन से जुड़ी हुई। <b>अभिक्रियाशीलता श्रेणी</b> बताती है कि धातुएँ ऑक्सीजन को कितनी मज़बूती से पकड़ती हैं। कार्बन अपने से नीचे की धातुओं से ऑक्सीजन छीन सकता है; कार्बन से ऊपर की धातुओं के लिए बिजली चाहिए; सबसे कम अभिक्रियाशील, जैसे सोना, शुद्ध रूप में मिलती हैं।","sw.belowFe":"लोहा <b>कार्बन से नीचे</b> है, इसलिए अयस्क को कार्बन के साथ गरम करने पर ऑक्सीजन निकल जाती है और धातु बच जाती है।","sw.belowCu":"ताँबा <b>कार्बन से नीचे</b> है, इसलिए अयस्क को कार्बन के साथ गरम करने पर ऑक्सीजन निकल जाती है और धातु बच जाती है।","sw.belowZn":"ज़िंक <b>कार्बन से नीचे</b> है, इसलिए अयस्क को कार्बन के साथ गरम करने पर ऑक्सीजन निकल जाती है और धातु बच जाती है।","sw.above":"ऐलुमिनियम <b>कार्बन से ऊपर</b> है: कार्बन उसकी ऑक्सीजन नहीं ले सकता, इसलिए पिघले अयस्क को बिजली से तोड़ा जाता है (<b>विद्युत-अपघटन</b>)।","sw.bottom":"सोना सबसे <b>नीचे</b> है: वह हवा या पानी से अभिक्रिया नहीं करता, इसलिए वह पहले से शुद्ध धातु है और उसे बस रेत से धोकर अलग करना होता है।","sw.yield":"अयस्क में {cmp}: {ore} kg × {pct}% → {cm}। इसका केवल {f}% धातु है, इसलिए आपको मिलता है: <b>{m} {nm}</b>। बाकी {w} कचरा है (चट्टान और हटाई गई ऑक्सीजन)।","sw.yieldN":"अयस्क में {cmp}: {ore} kg × {pct}% → {cm}। यह सब सोना है: <b>{m}</b>। बाकी {w} कचरा है (चट्टान और रेत)।","sw.cCO":"इसमें लगभग {cK} कार्बन लगता है और {gas} {g} गैस निकलती है (ज़हरीली, इसलिए उसे जला दिया जाता है)।","sw.cCO2":"इसमें लगभग {cK} कार्बन लगता है और {gas} {g} गैस निकलती है (एक ग्रीनहाउस गैस)।","sw.elec":"इसमें लगभग {el} MJ (मेगाजूल) बिजली लगती है, इसीलिए डिब्बों का पुनर्चक्रण इतनी ऊर्जा बचाता है।","sw.pan":"सोना बहुत भारी होता है, इसलिए तसला घुमाने पर हल्की रेत बह जाती है और सोना तले में रह जाता है।","sw.try":"करके देखिए: कोई और धातु चुनिए और देखिए कि दाईं ओर की अभिक्रियाशीलता सीढ़ी कौन-सा तरीका चुनती है।",
  "name":"धातुओं का निष्कर्षण",
  "fsub":"अभिक्रियाशीलता श्रेणी में धातु का स्थान तय करता है कि उसे कैसे निकालें: कार्बन से ऊपर विद्युत-अपघटन, नीचे कार्बन के साथ गरम करना, सबसे नीचे मुक्त अवस्था में",
  "idea":"अधिकतर धातुएँ अयस्कों में ऑक्साइड, सल्फ़ाइड या कार्बोनेट के रूप में मिलती हैं। अभिक्रियाशीलता श्रेणी में कार्बन से नीचे की धातुएँ (ज़िंक, लोहा, सीसा, ताँबा) ऑक्साइड को कार्बन के साथ गरम करके निकाली जाती हैं, कार्बन ऑक्सीजन ले लेता है: ऑक्साइड का अपचयन होता है। कार्बन से ऊपर की धातुएँ (एल्युमिनियम, मैग्नीशियम, सोडियम) ऑक्सीजन को बहुत मज़बूती से पकड़ती हैं, इसलिए उनके पिघले यौगिकों को विद्युत-अपघटन से तोड़ा जाता है, जिसमें बहुत बिजली लगती है। सोना इतना कम अभिक्रियाशील है कि मुक्त धातु के रूप में मिलता है।",
  "p.met":"धातु","p.ore":"अयस्क का द्रव्यमान","p.pct":"अयस्क में यौगिक",
  "m.e":"पिघले यौगिक का विद्युत-अपघटन","m.c":"कार्बन के साथ गरम करना (अपचयन)","m.n":"मुक्त अवस्था में: धोकर अलग करना",
  "o.Fe":"हेमेटाइट, Fe₂O₃","o.Al":"बॉक्साइट, शुद्ध करके ऐलुमिना, Al₂O₃","o.Cu":"ताँबे का अयस्क, कॉपर ऑक्साइड के रूप में","o.Zn":"ज़िंक ब्लेंड, भूनकर ज़िंक ऑक्साइड","o.Au":"नदी की रेत में सोने के कण",
  "ex.iron":"🏭 धमन भट्टी में हेमेटाइट से लोहा","ex.cans":"🥫 पेय के डिब्बों के लिए एल्युमिनियम","ex.wire":"🔌 बिजली के तार के लिए ताँबा","ex.gold":"🪙 नदी में सोना छानना",
  "v.meth":"विधि","v.ore":"अयस्क","v.cmp":"अयस्क में यौगिक","v.metal":"प्राप्त धातु","v.c":"लगा कार्बन","v.gas":"निकली गैस","v.el":"लगी बिजली","v.waste":"बेकार चट्टान या धातुमल",
  "t1.c":"{met} अभिक्रियाशीलता श्रेणी में कार्बन से नीचे है, इसलिए कार्बन उसके ऑक्साइड से ऑक्सीजन ले सकता है: {eq}।",
  "t1.e":"{met} श्रेणी में कार्बन से ऊपर है: कार्बन उसके ऑक्साइड का अपचयन नहीं कर सकता, इसलिए पिघले यौगिक को विद्युत-अपघटन से तोड़ते हैं: {eq}।",
  "t1.n":"{met} श्रेणी में सबसे नीचे है और वायु या जल से अभिक्रिया नहीं करता, इसलिए मुक्त धातु के रूप में मिलता है और उसे केवल रेत और चट्टान से अलग करना होता है।",
  "t2":"{pct}% {cmp} वाले {ore} kg अयस्क में {cm} {cmp} है, जिससे {m} {met} मिलता है। बाकी {w} बेकार है।",
  "t3":"पूछिए: लोहा उसके ऑक्साइड को कार्बन के साथ गरम करके बनता है। एल्युमिनियम इस तरह क्यों नहीं बन सकता? (एल्युमिनियम श्रेणी में कार्बन से ऊपर है, इसलिए कार्बन उसकी ऑक्सीजन नहीं ले सकता।)",
  "t4.iron":"धमन भट्टी में कोक गरम हवा में जलकर कार्बन मोनोऑक्साइड बनाता है, जो आयरन ऑक्साइड का अपचयन करती है। चूना-पत्थर रेत को धातुमल के रूप में हटाता है और पिघला लोहा नीचे से निकाला जाता है। भट्टी की गैस इकट्ठा करके जलाई जाती है, क्योंकि कार्बन मोनोऑक्साइड विषैली है।",
  "t4.cans":"विद्युत-अपघटन से एल्युमिनियम बनाने में प्रति kg लगभग 54 MJ बिजली लगती है। एक डिब्बे के पुनर्चक्रण में उसकी केवल 5% ऊर्जा लगती है, इसलिए डिब्बे इकट्ठा करने से बिजली और बॉक्साइट बचते हैं।",
  "t4.wire":"ताँबे के अयस्कों में प्रायः 2% से कम ताँबा होता है, इसलिए थोड़ी धातु के लिए टनों चट्टान खोदी जाती है। फिर ताँबे को विद्युत-अपघटन से शुद्ध किया जाता है, क्योंकि तारों को अच्छे चालन के लिए बहुत शुद्ध ताँबा चाहिए।",
  "t4.gold":"सोना कम अभिक्रियाशील और बहुत घना (19.3 g/cm³) है। नदी की रेत को परात में घुमाने पर हल्की रेत बह जाती है और सोने के कण नीचे रह जाते हैं।",
  "c.series":"अभिक्रियाशीलता","c.free":"मुक्त अवस्था","c.furnace":"धमन भट्टी","c.air":"गरम हवा","c.slag":"धातुमल","c.cell":"विद्युत-अपघटनी सेल","c.anode":"कार्बन ऐनोड (+)","c.cath":"कैथोड (−)",
  "c.pan":"छानना","c.sand":"रेत बह जाती है","c.ore":"अयस्क",
  "c.use.iron":"इमारतों के लिए स्टील","c.use.cans":"पेय के डिब्बे","c.use.wire":"बिजली का तार","c.use.gold":"गहने",
  "q1":"बोर्ड पर: {ore} kg अयस्क में {pct}% {cmp} है। कितना {met} निकाला जा सकता है?",
  "s1a":"{cmp} का द्रव्यमान = {ore} × {pct} ÷ 100 = {cm}",
  "s1b":"{cmp} के द्रव्यमान का {f}% {met} है",
  "q2":"{met} को ऑक्साइड को कार्बन के साथ गरम करके निकाला जाता है या विद्युत-अपघटन से?",
  "s2a":"श्रेणी में {met} #{r} पर है और कार्बन #{rc} पर (#1 = सबसे अधिक अभिक्रियाशील)",
  "s2.e":"{met} कार्बन से ऊपर है, इसलिए कार्बन उसके ऑक्साइड का अपचयन नहीं कर सकता",
  "s2.c":"{met} कार्बन से नीचे है, इसलिए कार्बन उसके ऑक्साइड का अपचयन करता है",
  "q3":"2Fe₂O₃ + 3C → 4Fe + 3CO₂। {m} kg लोहा बनाने के लिए कितना कार्बन चाहिए?",
  "s3a":"4 × 56 = 224 kg लोहे के लिए 3 × 12 = 36 kg कार्बन चाहिए",
  "q4":"विद्युत-अपघटन से 1 kg एल्युमिनियम बनाने में लगभग 54 MJ लगते हैं; पुनर्चक्रण में उसका केवल 5%। 15 g के {n} डिब्बों के पुनर्चक्रण से कितनी ऊर्जा बचेगी?",
  "s4a":"एल्युमिनियम का द्रव्यमान = {n} × 15 g = {kg} kg"
 },
 te:{
  "sw.nFe":"ఇనుము","sw.nAl":"అల్యూమినియం","sw.nCu":"రాగి","sw.nZn":"జింక్","sw.nAu":"బంగారం","sw.iron":"బ్లాస్ట్ ఫర్నేస్ (ఊదు కొలిమి) ఉక్కు కోసం ఇనుమును తయారుచేస్తుంది.","sw.cans":"పానీయాల డబ్బాలకు అల్యూమినియం కావాలి.","sw.wire":"విద్యుత్ తీగలకు రాగి కావాలి.","sw.gold":"ఒకరు నదిలో పళ్లెంతో బంగారం జల్లిస్తున్నారు.","sw.board":"బోర్డుపై: {ore} kg ధాతువు ({o}), అందులో {pct}% ఉపయోగకరమైన సమ్మేళనం.","sw.boardN":"బోర్డుపై: {ore} kg నది ఇసుక, అందులో {pct}% బంగారు రేణువులు.","sw.idea":"చాలా లోహాలు <b>ధాతువులు</b> అనే రాళ్లలో, తరచుగా ఆక్సిజన్‌తో కలిసి బంధించబడి ఉంటాయి. లోహాలు ఆక్సిజన్‌ను ఎంత గట్టిగా పట్టుకుంటాయో <b>చర్యాశీలత శ్రేణి</b> వరుసగా చూపుతుంది. కార్బన్ తనకంటే కింద ఉన్న లోహాల నుంచి ఆక్సిజన్‌ను లాక్కోగలదు; కార్బన్ కంటే పైన ఉన్న లోహాలకు విద్యుత్ కావాలి; బంగారం లాంటి అతి తక్కువ చర్యాశీల లోహాలు శుద్ధంగానే దొరుకుతాయి.","sw.belowFe":"ఇనుము <b>కార్బన్ కంటే కింద</b> ఉంది, కాబట్టి ధాతువును కార్బన్‌తో వేడిచేస్తే ఆక్సిజన్ తొలగిపోయి లోహం మిగులుతుంది.","sw.belowCu":"రాగి <b>కార్బన్ కంటే కింద</b> ఉంది, కాబట్టి ధాతువును కార్బన్‌తో వేడిచేస్తే ఆక్సిజన్ తొలగిపోయి లోహం మిగులుతుంది.","sw.belowZn":"జింక్ <b>కార్బన్ కంటే కింద</b> ఉంది, కాబట్టి ధాతువును కార్బన్‌తో వేడిచేస్తే ఆక్సిజన్ తొలగిపోయి లోహం మిగులుతుంది.","sw.above":"అల్యూమినియం <b>కార్బన్ కంటే పైన</b> ఉంది: కార్బన్ దాని ఆక్సిజన్‌ను తీసుకోలేదు, కాబట్టి కరిగిన ధాతువును విద్యుత్‌తో విడగొడతారు (<b>విద్యుద్విశ్లేషణ</b>).","sw.bottom":"బంగారం అన్నిటికంటే <b>కింద</b> ఉంది: అది గాలితో గానీ నీటితో గానీ చర్య జరపదు, కాబట్టి అది ఇప్పటికే శుద్ధ లోహం, ఇసుక నుంచి కడిగి వేరుచేస్తే చాలు.","sw.yield":"ధాతువులో {cmp}: {ore} kg × {pct}% → {cm}. అందులో {f}% మాత్రమే లోహం, కాబట్టి మీకు లభించేది: <b>{m} {nm}</b>. మిగిలిన {w} వ్యర్థం (రాయి, తొలగించిన ఆక్సిజన్).","sw.yieldN":"ధాతువులో {cmp}: {ore} kg × {pct}% → {cm}. అదంతా బంగారమే: <b>{m}</b>. మిగిలిన {w} వ్యర్థం (రాయి, ఇసుక).","sw.cCO":"ఇందుకు సుమారు {cK} కార్బన్ ఖర్చవుతుంది, {gas} {g} వాయువు విడుదలవుతుంది (విషపూరితం, కాబట్టి దాన్ని మండించేస్తారు).","sw.cCO2":"ఇందుకు సుమారు {cK} కార్బన్ ఖర్చవుతుంది, {gas} {g} వాయువు విడుదలవుతుంది (ఒక హరితగృహ వాయువు).","sw.elec":"ఇందుకు సుమారు {el} MJ (మెగాజౌల్‌లు) విద్యుత్ కావాలి, అందుకే డబ్బాలను పునర్వినియోగం చేస్తే చాలా శక్తి ఆదా అవుతుంది.","sw.pan":"బంగారం చాలా బరువైనది, కాబట్టి పళ్లెం తిప్పినప్పుడు తేలికైన ఇసుక కొట్టుకుపోతుంది, బంగారం అడుగున ఉండిపోతుంది.","sw.try":"ప్రయత్నించండి: మరో లోహాన్ని ఎంచుకుని, కుడివైపు ఉన్న చర్యాశీలత నిచ్చెన ఏ పద్ధతిని ఎంచుకుంటుందో చూడండి.",
  "name":"లోహాల నిష్కర్షణ",
  "fsub":"చర్యాశీలత శ్రేణిలో లోహం స్థానమే దాన్ని ఎలా పొందాలో నిర్ణయిస్తుంది: కార్బన్ పైన ఉంటే విద్యుద్విశ్లేషణ, కింద ఉంటే కార్బన్‌తో వేడిచేయడం, చివరన స్వేచ్ఛా స్థితిలో",
  "idea":"చాలా లోహాలు ధాతువుల్లో ఆక్సైడ్‌లు, సల్ఫైడ్‌లు లేదా కార్బొనేట్‌లుగా దొరుకుతాయి. చర్యాశీలత శ్రేణిలో కార్బన్ కంటే కింద ఉన్న లోహాలను (జింక్, ఇనుము, సీసం, రాగి) ఆక్సైడ్‌ను కార్బన్‌తో వేడిచేసి పొందుతారు, కార్బన్ ఆక్సిజన్‌ను తీసుకుంటుంది: ఆక్సైడ్ క్షయకరణం చెందుతుంది. కార్బన్ కంటే పైన ఉన్న లోహాలు (అల్యూమినియం, మెగ్నీషియం, సోడియం) ఆక్సిజన్‌ను చాలా గట్టిగా పట్టుకుంటాయి, కాబట్టి వాటి కరిగిన సమ్మేళనాలను విద్యుద్విశ్లేషణతో విడదీస్తారు, దీనికి చాలా విద్యుత్ కావాలి. బంగారం చాలా తక్కువ చర్యాశీలత కలది కాబట్టి స్వేచ్ఛా లోహంగా దొరుకుతుంది.",
  "p.met":"లోహం","p.ore":"ధాతువు ద్రవ్యరాశి","p.pct":"ధాతువులో సమ్మేళనం",
  "m.e":"కరిగిన సమ్మేళనం విద్యుద్విశ్లేషణ","m.c":"కార్బన్‌తో వేడిచేయడం (క్షయకరణం)","m.n":"స్వేచ్ఛా స్థితిలో: కడిగి వేరుచేయడం",
  "o.Fe":"హెమటైట్, Fe₂O₃","o.Al":"బాక్సైట్, శుద్ధిచేసి అల్యూమినా, Al₂O₃","o.Cu":"రాగి ధాతువు, కాపర్ ఆక్సైడ్‌గా","o.Zn":"జింక్ బ్లెండ్, భర్జనం చేసి జింక్ ఆక్సైడ్","o.Au":"నది ఇసుకలో బంగారు రేణువులు",
  "ex.iron":"🏭 బ్లాస్ట్ ఫర్నేస్‌లో హెమటైట్ నుండి ఇనుము","ex.cans":"🥫 పానీయాల డబ్బాలకు అల్యూమినియం","ex.wire":"🔌 విద్యుత్ తీగకు రాగి","ex.gold":"🪙 నదిలో బంగారం వెతకడం",
  "v.meth":"పద్ధతి","v.ore":"ధాతువు","v.cmp":"ధాతువులో సమ్మేళనం","v.metal":"పొందిన లోహం","v.c":"వాడిన కార్బన్","v.gas":"వెలువడిన వాయువు","v.el":"వాడిన విద్యుత్","v.waste":"వ్యర్థ శిల లేదా లోహమలం",
  "t1.c":"{met} చర్యాశీలత శ్రేణిలో కార్బన్ కంటే కింద ఉంది, కాబట్టి కార్బన్ దాని ఆక్సైడ్ నుండి ఆక్సిజన్ తీసుకోగలదు: {eq}.",
  "t1.e":"{met} శ్రేణిలో కార్బన్ కంటే పైన ఉంది: కార్బన్ దాని ఆక్సైడ్‌ను క్షయకరించలేదు, కాబట్టి కరిగిన సమ్మేళనాన్ని విద్యుద్విశ్లేషణతో విడదీస్తారు: {eq}.",
  "t1.n":"{met} శ్రేణిలో అట్టడుగున ఉంది, గాలి లేదా నీటితో చర్య జరపదు, కాబట్టి స్వేచ్ఛా లోహంగా దొరుకుతుంది, ఇసుక, రాళ్ల నుండి వేరుచేస్తే చాలు.",
  "t2":"{pct}% {cmp} ఉన్న {ore} kg ధాతువులో {cm} {cmp} ఉంటుంది, దాని నుండి {m} {met} వస్తుంది. మిగిలిన {w} వ్యర్థం.",
  "t3":"అడగండి: ఇనుమును దాని ఆక్సైడ్‌ను కార్బన్‌తో వేడిచేసి తయారుచేస్తారు. అల్యూమినియంను అలా ఎందుకు చేయలేం? (అల్యూమినియం శ్రేణిలో కార్బన్ కంటే పైన ఉంది, కాబట్టి కార్బన్ దాని ఆక్సిజన్‌ను తీసుకోలేదు.)",
  "t4.iron":"బ్లాస్ట్ ఫర్నేస్‌లో కోక్ వేడి గాలిలో మండి కార్బన్ మోనాక్సైడ్ అవుతుంది, అది ఐరన్ ఆక్సైడ్‌ను క్షయకరిస్తుంది. సున్నపురాయి ఇసుకను లోహమలంగా తొలగిస్తుంది, కరిగిన ఇనుమును కింద నుండి తీస్తారు. కార్బన్ మోనాక్సైడ్ విషపూరితం కాబట్టి కొలిమి వాయువును సేకరించి మండిస్తారు.",
  "t4.cans":"విద్యుద్విశ్లేషణతో అల్యూమినియం తయారీకి kg కు సుమారు 54 MJ విద్యుత్ కావాలి. ఒక డబ్బాను పునర్వినియోగం చేయడానికి అందులో 5% శక్తి మాత్రమే చాలు, కాబట్టి డబ్బాలు సేకరిస్తే విద్యుత్, బాక్సైట్ ఆదా అవుతాయి.",
  "t4.wire":"రాగి ధాతువుల్లో తరచుగా 2% కంటే తక్కువ రాగి ఉంటుంది, కాబట్టి కొద్ది లోహం కోసం టన్నుల శిలలు తవ్వుతారు. తర్వాత రాగిని విద్యుద్విశ్లేషణతో శుద్ధిచేస్తారు, ఎందుకంటే తీగలు బాగా విద్యుత్ ప్రవహింపజేయాలంటే చాలా స్వచ్ఛమైన రాగి కావాలి.",
  "t4.gold":"బంగారం తక్కువ చర్యాశీలత కలది, చాలా సాంద్రమైనది (19.3 g/cm³). నది ఇసుకను పళ్లెంలో తిప్పితే తేలికైన ఇసుక కొట్టుకుపోతుంది, బంగారు రేణువులు అడుగున మిగులుతాయి.",
  "c.series":"చర్యాశీలత","c.free":"స్వేచ్ఛా స్థితి","c.furnace":"బ్లాస్ట్ ఫర్నేస్","c.air":"వేడి గాలి","c.slag":"లోహమలం","c.cell":"విద్యుద్విశ్లేషణ ఘటం","c.anode":"కార్బన్ ఆనోడ్‌లు (+)","c.cath":"కాథోడ్ (−)",
  "c.pan":"కడగడం","c.sand":"ఇసుక కొట్టుకుపోతుంది","c.ore":"ధాతువు",
  "c.use.iron":"భవనాలకు ఉక్కు","c.use.cans":"పానీయాల డబ్బాలు","c.use.wire":"విద్యుత్ తీగ","c.use.gold":"ఆభరణాలు",
  "q1":"బోర్డుపై: {ore} kg ధాతువులో {pct}% {cmp} ఉంది. ఎంత {met} పొందవచ్చు?",
  "s1a":"{cmp} ద్రవ్యరాశి = {ore} × {pct} ÷ 100 = {cm}",
  "s1b":"{cmp} ద్రవ్యరాశిలో {met} {f}%",
  "q2":"{met} ను దాని ఆక్సైడ్‌ను కార్బన్‌తో వేడిచేసి పొందుతారా, విద్యుద్విశ్లేషణతోనా?",
  "s2a":"శ్రేణిలో {met} #{r} స్థానంలో, కార్బన్ #{rc} స్థానంలో ఉన్నాయి (#1 = అత్యధిక చర్యాశీలత)",
  "s2.e":"{met} కార్బన్ కంటే పైన ఉంది, కాబట్టి కార్బన్ దాని ఆక్సైడ్‌ను క్షయకరించలేదు",
  "s2.c":"{met} కార్బన్ కంటే కింద ఉంది, కాబట్టి కార్బన్ దాని ఆక్సైడ్‌ను క్షయకరిస్తుంది",
  "q3":"2Fe₂O₃ + 3C → 4Fe + 3CO₂. {m} kg ఇనుము తయారీకి ఎంత కార్బన్ కావాలి?",
  "s3a":"4 × 56 = 224 kg ఇనుముకు 3 × 12 = 36 kg కార్బన్ కావాలి",
  "q4":"విద్యుద్విశ్లేషణతో 1 kg అల్యూమినియం తయారీకి సుమారు 54 MJ కావాలి; పునర్వినియోగానికి అందులో 5% మాత్రమే. ఒక్కొక్కటి 15 g ఉన్న {n} డబ్బాలను పునర్వినియోగం చేస్తే ఎంత శక్తి ఆదా అవుతుంది?",
  "s4a":"అల్యూమినియం ద్రవ్యరాశి = {n} × 15 g = {kg} kg"
 },
 ta:{
  "sw.nFe":"இரும்பு","sw.nAl":"அலுமினியம்","sw.nCu":"தாமிரம்","sw.nZn":"துத்தநாகம்","sw.nAu":"தங்கம்","sw.iron":"ஊதுலை (பிளாஸ்ட் ஃபர்னஸ்) எஃகுக்காக இரும்பைத் தயாரிக்கிறது.","sw.cans":"பானக் கேன்களுக்கு அலுமினியம் தேவை.","sw.wire":"மின் கம்பிகளுக்குத் தாமிரம் தேவை.","sw.gold":"ஒருவர் ஆற்றில் தட்டால் தங்கத்தை அரித்தெடுக்கிறார்.","sw.board":"பலகையில்: {ore} kg தாது ({o}), அதில் {pct}% பயனுள்ள சேர்மம்.","sw.boardN":"பலகையில்: {ore} kg ஆற்று மணல், அதில் {pct}% தங்கத் துகள்கள்.","sw.idea":"பெரும்பாலான உலோகங்கள் <b>தாதுக்கள்</b> எனப்படும் பாறைகளில், பெரும்பாலும் ஆக்சிஜனுடன் இணைந்து, அடைபட்டுள்ளன. உலோகங்கள் ஆக்சிஜனை எவ்வளவு வலுவாகப் பிடித்துக்கொள்கின்றன என்பதை <b>வினைதிறன் வரிசை</b> வரிசைப்படுத்துகிறது. கார்பன் தனக்குக் கீழே உள்ள உலோகங்களிடமிருந்து ஆக்சிஜனைப் பறிக்க முடியும்; கார்பனுக்கு மேலே உள்ளவற்றுக்கு மின்சாரம் தேவை; தங்கம் போன்ற மிகக் குறைந்த வினைதிறன் உள்ளவை தூய நிலையிலேயே கிடைக்கின்றன.","sw.belowFe":"இரும்பு <b>கார்பனுக்குக் கீழே</b> உள்ளது, எனவே தாதுவைக் கார்பனுடன் சூடாக்கினால் ஆக்சிஜன் நீங்கி உலோகம் மிஞ்சுகிறது.","sw.belowCu":"தாமிரம் <b>கார்பனுக்குக் கீழே</b> உள்ளது, எனவே தாதுவைக் கார்பனுடன் சூடாக்கினால் ஆக்சிஜன் நீங்கி உலோகம் மிஞ்சுகிறது.","sw.belowZn":"துத்தநாகம் <b>கார்பனுக்குக் கீழே</b> உள்ளது, எனவே தாதுவைக் கார்பனுடன் சூடாக்கினால் ஆக்சிஜன் நீங்கி உலோகம் மிஞ்சுகிறது.","sw.above":"அலுமினியம் <b>கார்பனுக்கு மேலே</b> உள்ளது: கார்பனால் அதன் ஆக்சிஜனை எடுக்க முடியாது, எனவே உருகிய தாது மின்சாரத்தால் பிரிக்கப்படுகிறது (<b>மின்னாற்பகுப்பு</b>).","sw.bottom":"தங்கம் மிகக் <b>கீழே</b> உள்ளது: அது காற்றுடனோ நீருடனோ வினைபுரிவதில்லை, எனவே அது ஏற்கெனவே தூய உலோகம்; மணலிலிருந்து கழுவிப் பிரித்தால் போதும்.","sw.yield":"தாதுவில் {cmp}: {ore} kg × {pct}% → {cm}. அதில் {f}% மட்டுமே உலோகம், எனவே உங்களுக்குக் கிடைப்பது: <b>{m} {nm}</b>. மீதமுள்ள {w} கழிவு (பாறையும் நீக்கப்பட்ட ஆக்சிஜனும்).","sw.yieldN":"தாதுவில் {cmp}: {ore} kg × {pct}% → {cm}. அது முழுவதும் தங்கம்: <b>{m}</b>. மீதமுள்ள {w} கழிவு (பாறையும் மணலும்).","sw.cCO":"இதற்குச் சுமார் {cK} கார்பன் செலவாகிறது, {gas} {g} வாயு வெளியேறுகிறது (நச்சு, எனவே அது எரிக்கப்படுகிறது).","sw.cCO2":"இதற்குச் சுமார் {cK} கார்பன் செலவாகிறது, {gas} {g} வாயு வெளியேறுகிறது (ஒரு பசுமைக்குடில் வாயு).","sw.elec":"இதற்குச் சுமார் {el} MJ (மெகாஜூல்) மின்சாரம் தேவை, அதனால்தான் கேன்களை மறுசுழற்சி செய்வது இவ்வளவு ஆற்றலைச் சேமிக்கிறது.","sw.pan":"தங்கம் மிகக் கனமானது, எனவே தட்டைச் சுழற்றும்போது லேசான மணல் கழுவப்பட்டுப் போகிறது, தங்கம் அடியில் தங்குகிறது.","sw.try":"முயன்று பாருங்கள்: வேறோர் உலோகத்தைத் தேர்ந்தெடுத்து, வலப்புறம் உள்ள வினைதிறன் ஏணி எந்த முறையைத் தேர்கிறது என்று பாருங்கள்.",
  "name":"உலோகங்களைப் பிரித்தெடுத்தல்",
  "fsub":"வினைதிறன் வரிசையில் உலோகத்தின் இடமே அதை எப்படிப் பிரித்தெடுப்பது என்பதைத் தீர்மானிக்கிறது: கார்பனுக்கு மேல் மின்னாற்பகுப்பு, கீழே கார்பனுடன் சூடாக்குதல், அடியில் தனித்த நிலை",
  "idea":"பெரும்பாலான உலோகங்கள் தாதுக்களில் ஆக்சைடுகள், சல்பைடுகள் அல்லது கார்பனேட்டுகளாகக் கிடைக்கின்றன. வினைதிறன் வரிசையில் கார்பனுக்குக் கீழே உள்ள உலோகங்கள் (துத்தநாகம், இரும்பு, காரீயம், தாமிரம்) ஆக்சைடைக் கார்பனுடன் சூடாக்கிப் பெறப்படுகின்றன, கார்பன் ஆக்ஸிஜனை எடுத்துக்கொள்கிறது: ஆக்சைடு ஒடுக்கப்படுகிறது. கார்பனுக்கு மேல் உள்ள உலோகங்கள் (அலுமினியம், மெக்னீசியம், சோடியம்) ஆக்ஸிஜனை மிக இறுக்கமாகப் பிடிக்கின்றன, எனவே அவற்றின் உருகிய சேர்மங்கள் மின்னாற்பகுப்பால் பிரிக்கப்படுகின்றன, அதற்கு நிறைய மின்சாரம் தேவை. தங்கம் மிகக் குறைந்த வினைதிறன் கொண்டதால் தனித்த உலோகமாகக் கிடைக்கிறது.",
  "p.met":"உலோகம்","p.ore":"தாதுவின் நிறை","p.pct":"தாதுவில் சேர்மம்",
  "m.e":"உருகிய சேர்மத்தின் மின்னாற்பகுப்பு","m.c":"கார்பனுடன் சூடாக்குதல் (ஒடுக்கம்)","m.n":"தனித்த நிலை: அரித்துப் பிரித்தல்",
  "o.Fe":"ஹேமடைட், Fe₂O₃","o.Al":"பாக்சைட், தூய்மையாக்கி அலுமினா, Al₂O₃","o.Cu":"தாமிரத் தாது, காப்பர் ஆக்சைடாக","o.Zn":"துத்தநாக பிளெண்டு, வறுத்து துத்தநாக ஆக்சைடு","o.Au":"ஆற்று மணலில் தங்கத் துகள்கள்",
  "ex.iron":"🏭 ஊதுலையில் ஹேமடைட்டிலிருந்து இரும்பு","ex.cans":"🥫 பான டப்பாக்களுக்கு அலுமினியம்","ex.wire":"🔌 மின் கம்பிக்குத் தாமிரம்","ex.gold":"🪙 ஆற்றில் தங்கம் அரித்தெடுத்தல்",
  "v.meth":"முறை","v.ore":"தாது","v.cmp":"தாதுவில் சேர்மம்","v.metal":"கிடைத்த உலோகம்","v.c":"பயன்பட்ட கார்பன்","v.gas":"வெளியான வாயு","v.el":"பயன்பட்ட மின்சாரம்","v.waste":"கழிவுப் பாறை அல்லது கசடு",
  "t1.c":"{met} வினைதிறன் வரிசையில் கார்பனுக்குக் கீழே உள்ளது, எனவே கார்பன் அதன் ஆக்சைடிலிருந்து ஆக்ஸிஜனை எடுக்க முடியும்: {eq}.",
  "t1.e":"{met} வரிசையில் கார்பனுக்கு மேலே உள்ளது: கார்பனால் அதன் ஆக்சைடை ஒடுக்க முடியாது, எனவே உருகிய சேர்மம் மின்னாற்பகுப்பால் பிரிக்கப்படுகிறது: {eq}.",
  "t1.n":"{met} வரிசையின் அடியில் உள்ளது, காற்றுடனோ நீருடனோ வினைபுரியாது, எனவே தனித்த உலோகமாகக் கிடைக்கிறது, மணல், பாறையிலிருந்து பிரித்தால் போதும்.",
  "t2":"{pct}% {cmp} உள்ள {ore} kg தாதுவில் {cm} {cmp} உள்ளது, அதிலிருந்து {m} {met} கிடைக்கிறது. மீதி {w} கழிவு.",
  "t3":"கேளுங்கள்: இரும்பு அதன் ஆக்சைடைக் கார்பனுடன் சூடாக்கிச் செய்யப்படுகிறது. அலுமினியத்தை ஏன் அப்படிச் செய்ய முடியாது? (அலுமினியம் வரிசையில் கார்பனுக்கு மேலே உள்ளது, எனவே கார்பனால் அதன் ஆக்ஸிஜனை எடுக்க முடியாது.)",
  "t4.iron":"ஊதுலையில் கல்கரி சூடான காற்றில் எரிந்து கார்பன் மோனாக்சைடு ஆகிறது, அது இரும்பு ஆக்சைடை ஒடுக்குகிறது. சுண்ணாம்புக்கல் மணலைக் கசடாக நீக்குகிறது, உருகிய இரும்பு அடியிலிருந்து எடுக்கப்படுகிறது. கார்பன் மோனாக்சைடு நச்சு என்பதால் உலை வாயு சேகரிக்கப்பட்டு எரிக்கப்படுகிறது.",
  "t4.cans":"மின்னாற்பகுப்பால் அலுமினியம் செய்ய ஒரு kg க்கு சுமார் 54 MJ மின்சாரம் தேவை. ஒரு டப்பாவை மறுசுழற்சி செய்ய அதில் 5% ஆற்றலே போதும், எனவே டப்பாக்களைச் சேகரித்தால் மின்சாரமும் பாக்சைட்டும் மிச்சமாகும்.",
  "t4.wire":"தாமிரத் தாதுக்களில் பெரும்பாலும் 2% க்கும் குறைவான தாமிரமே உள்ளது, எனவே சிறிது உலோகத்துக்காக டன் கணக்கில் பாறை தோண்டப்படுகிறது. பிறகு தாமிரம் மின்னாற்பகுப்பால் தூய்மையாக்கப்படுகிறது, ஏனெனில் கம்பிகள் நன்கு மின்சாரம் கடத்த மிகத் தூய தாமிரம் தேவை.",
  "t4.gold":"தங்கம் குறைந்த வினைதிறனும் அதிக அடர்த்தியும் (19.3 g/cm³) கொண்டது. ஆற்று மணலைத் தட்டில் சுழற்றும்போது இலேசான மணல் அடித்துச் செல்லப்படுகிறது, தங்கத் துகள்கள் அடியில் தங்குகின்றன.",
  "c.series":"வினைதிறன்","c.free":"தனித்த நிலை","c.furnace":"ஊதுலை","c.air":"சூடான காற்று","c.slag":"கசடு","c.cell":"மின்னாற்பகுப்புக் கலம்","c.anode":"கார்பன் நேர்மின்வாய் (+)","c.cath":"எதிர்மின்வாய் (−)",
  "c.pan":"அரித்தல்","c.sand":"மணல் வெளியேறுகிறது","c.ore":"தாது",
  "c.use.iron":"கட்டடங்களுக்கு எஃகு","c.use.cans":"பான டப்பாக்கள்","c.use.wire":"மின் கம்பி","c.use.gold":"நகைகள்",
  "q1":"பலகையில்: {ore} kg தாதுவில் {pct}% {cmp} உள்ளது. எவ்வளவு {met} பிரித்தெடுக்கலாம்?",
  "s1a":"{cmp} நிறை = {ore} × {pct} ÷ 100 = {cm}",
  "s1b":"{cmp} நிறையில் {met} {f}%",
  "q2":"{met} அதன் ஆக்சைடைக் கார்பனுடன் சூடாக்கிப் பெறப்படுகிறதா, மின்னாற்பகுப்பாலா?",
  "s2a":"வரிசையில் {met} #{r} இடத்திலும் கார்பன் #{rc} இடத்திலும் உள்ளன (#1 = அதிக வினைதிறன்)",
  "s2.e":"{met} கார்பனுக்கு மேலே உள்ளது, எனவே கார்பனால் அதன் ஆக்சைடை ஒடுக்க முடியாது",
  "s2.c":"{met} கார்பனுக்குக் கீழே உள்ளது, எனவே கார்பன் அதன் ஆக்சைடை ஒடுக்குகிறது",
  "q3":"2Fe₂O₃ + 3C → 4Fe + 3CO₂. {m} kg இரும்பு செய்ய எவ்வளவு கார்பன் தேவை?",
  "s3a":"4 × 56 = 224 kg இரும்புக்கு 3 × 12 = 36 kg கார்பன் தேவை",
  "q4":"மின்னாற்பகுப்பால் 1 kg அலுமினியம் செய்ய சுமார் 54 MJ தேவை; மறுசுழற்சிக்கு அதில் 5% மட்டுமே. தலா 15 g உள்ள {n} டப்பாக்களை மறுசுழற்சி செய்தால் எவ்வளவு ஆற்றல் மிச்சமாகும்?",
  "s4a":"அலுமினிய நிறை = {n} × 15 g = {kg} kg"
 },
 kn:{
  "sw.nFe":"ಕಬ್ಬಿಣ","sw.nAl":"ಅಲ್ಯೂಮಿನಿಯಂ","sw.nCu":"ತಾಮ್ರ","sw.nZn":"ಸತು","sw.nAu":"ಚಿನ್ನ","sw.iron":"ಊದು ಕುಲುಮೆ (ಬ್ಲಾಸ್ಟ್ ಫರ್ನೇಸ್) ಉಕ್ಕಿಗಾಗಿ ಕಬ್ಬಿಣ ತಯಾರಿಸುತ್ತದೆ.","sw.cans":"ಪಾನೀಯದ ಡಬ್ಬಿಗಳಿಗೆ ಅಲ್ಯೂಮಿನಿಯಂ ಬೇಕು.","sw.wire":"ವಿದ್ಯುತ್ ತಂತಿಗಳಿಗೆ ತಾಮ್ರ ಬೇಕು.","sw.gold":"ಯಾರೋ ನದಿಯಲ್ಲಿ ತಟ್ಟೆಯಿಂದ ಚಿನ್ನ ಸೋಸುತ್ತಿದ್ದಾರೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: {ore} kg ಅದಿರು ({o}), ಅದರಲ್ಲಿ {pct}% ಉಪಯುಕ್ತ ಸಂಯುಕ್ತ.","sw.boardN":"ಫಲಕದಲ್ಲಿ: {ore} kg ನದಿ ಮರಳು, ಅದರಲ್ಲಿ {pct}% ಚಿನ್ನದ ಕಣಗಳು.","sw.idea":"ಹೆಚ್ಚಿನ ಲೋಹಗಳು <b>ಅದಿರುಗಳು</b> ಎಂಬ ಬಂಡೆಗಳಲ್ಲಿ, ಹೆಚ್ಚಾಗಿ ಆಮ್ಲಜನಕದೊಂದಿಗೆ ಸೇರಿ, ಬಂಧಿಯಾಗಿವೆ. ಲೋಹಗಳು ಆಮ್ಲಜನಕವನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುತ್ತವೆ ಎಂಬುದನ್ನು <b>ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿ</b> ಕ್ರಮವಾಗಿ ತೋರಿಸುತ್ತದೆ. ಇಂಗಾಲ ತನಗಿಂತ ಕೆಳಗಿನ ಲೋಹಗಳಿಂದ ಆಮ್ಲಜನಕವನ್ನು ಕಸಿಯಬಲ್ಲದು; ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿನವುಗಳಿಗೆ ವಿದ್ಯುತ್ ಬೇಕು; ಚಿನ್ನದಂತಹ ಅತಿ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಲೋಹಗಳು ಶುದ್ಧ ರೂಪದಲ್ಲೇ ಸಿಗುತ್ತವೆ.","sw.belowFe":"ಕಬ್ಬಿಣ <b>ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಅದಿರನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿದರೆ ಆಮ್ಲಜನಕ ತೆಗೆಯಲ್ಪಟ್ಟು ಲೋಹ ಉಳಿಯುತ್ತದೆ.","sw.belowCu":"ತಾಮ್ರ <b>ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಅದಿರನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿದರೆ ಆಮ್ಲಜನಕ ತೆಗೆಯಲ್ಪಟ್ಟು ಲೋಹ ಉಳಿಯುತ್ತದೆ.","sw.belowZn":"ಸತು <b>ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗೆ</b> ಇದೆ, ಆದ್ದರಿಂದ ಅದಿರನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿದರೆ ಆಮ್ಲಜನಕ ತೆಗೆಯಲ್ಪಟ್ಟು ಲೋಹ ಉಳಿಯುತ್ತದೆ.","sw.above":"ಅಲ್ಯೂಮಿನಿಯಂ <b>ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲೆ</b> ಇದೆ: ಇಂಗಾಲ ಅದರ ಆಮ್ಲಜನಕವನ್ನು ತೆಗೆಯಲಾರದು, ಆದ್ದರಿಂದ ಕರಗಿದ ಅದಿರನ್ನು ವಿದ್ಯುತ್‌ನಿಂದ ಒಡೆಯಲಾಗುತ್ತದೆ (<b>ವಿದ್ಯುದ್ವಿಭಜನೆ</b>).","sw.bottom":"ಚಿನ್ನ ಎಲ್ಲಕ್ಕಿಂತ <b>ಕೆಳಗೆ</b> ಇದೆ: ಅದು ಗಾಳಿ ಅಥವಾ ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ಈಗಾಗಲೇ ಶುದ್ಧ ಲೋಹ; ಮರಳಿನಿಂದ ತೊಳೆದು ಬೇರ್ಪಡಿಸಿದರೆ ಸಾಕು.","sw.yield":"ಅದಿರಿನಲ್ಲಿ {cmp}: {ore} kg × {pct}% → {cm}. ಅದರಲ್ಲಿ {f}% ಮಾತ್ರ ಲೋಹ, ಆದ್ದರಿಂದ ನಿಮಗೆ ಸಿಗುವುದು: <b>{m} {nm}</b>. ಉಳಿದ {w} ತ್ಯಾಜ್ಯ (ಬಂಡೆ ಮತ್ತು ತೆಗೆದ ಆಮ್ಲಜನಕ).","sw.yieldN":"ಅದಿರಿನಲ್ಲಿ {cmp}: {ore} kg × {pct}% → {cm}. ಅದೆಲ್ಲವೂ ಚಿನ್ನ: <b>{m}</b>. ಉಳಿದ {w} ತ್ಯಾಜ್ಯ (ಬಂಡೆ ಮತ್ತು ಮರಳು).","sw.cCO":"ಇದಕ್ಕೆ ಸುಮಾರು {cK} ಇಂಗಾಲ ಬೇಕು, {gas} {g} ಅನಿಲ ಹೊರಬರುತ್ತದೆ (ವಿಷಕಾರಿ, ಆದ್ದರಿಂದ ಅದನ್ನು ಸುಡಲಾಗುತ್ತದೆ).","sw.cCO2":"ಇದಕ್ಕೆ ಸುಮಾರು {cK} ಇಂಗಾಲ ಬೇಕು, {gas} {g} ಅನಿಲ ಹೊರಬರುತ್ತದೆ (ಒಂದು ಹಸಿರುಮನೆ ಅನಿಲ).","sw.elec":"ಇದಕ್ಕೆ ಸುಮಾರು {el} MJ (ಮೆಗಾಜೂಲ್) ವಿದ್ಯುತ್ ಬೇಕು, ಅದಕ್ಕೇ ಡಬ್ಬಿಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡುವುದರಿಂದ ಇಷ್ಟು ಶಕ್ತಿ ಉಳಿಯುತ್ತದೆ.","sw.pan":"ಚಿನ್ನ ತುಂಬಾ ಭಾರ, ಆದ್ದರಿಂದ ತಟ್ಟೆಯನ್ನು ಸುತ್ತಿಸಿದಾಗ ಹಗುರವಾದ ಮರಳು ತೊಳೆದು ಹೋಗುತ್ತದೆ, ಚಿನ್ನ ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಇನ್ನೊಂದು ಲೋಹವನ್ನು ಆರಿಸಿ, ಬಲಬದಿಯ ಕ್ರಿಯಾಶೀಲತೆಯ ಏಣಿ ಯಾವ ವಿಧಾನವನ್ನು ಆರಿಸುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  "name":"ಲೋಹಗಳ ಉದ್ಧರಣ",
  "fsub":"ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ ಲೋಹದ ಸ್ಥಾನವೇ ಅದನ್ನು ಹೇಗೆ ಪಡೆಯಬೇಕೆಂದು ನಿರ್ಧರಿಸುತ್ತದೆ: ಇಂಗಾಲದ ಮೇಲೆ ವಿದ್ಯುದ್ವಿಭಜನೆ, ಕೆಳಗೆ ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸುವುದು, ಕೊನೆಯಲ್ಲಿ ಮುಕ್ತ ಸ್ಥಿತಿ",
  "idea":"ಹೆಚ್ಚಿನ ಲೋಹಗಳು ಅದಿರುಗಳಲ್ಲಿ ಆಕ್ಸೈಡ್, ಸಲ್ಫೈಡ್ ಅಥವಾ ಕಾರ್ಬೊನೇಟ್‌ಗಳಾಗಿ ಸಿಗುತ್ತವೆ. ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗಿನ ಲೋಹಗಳನ್ನು (ಸತು, ಕಬ್ಬಿಣ, ಸೀಸ, ತಾಮ್ರ) ಆಕ್ಸೈಡ್ ಅನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿ ಪಡೆಯುತ್ತಾರೆ, ಇಂಗಾಲ ಆಕ್ಸಿಜನ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಆಕ್ಸೈಡ್ ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ. ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿನ ಲೋಹಗಳು (ಅಲ್ಯೂಮಿನಿಯಂ, ಮೆಗ್ನೀಸಿಯಮ್, ಸೋಡಿಯಂ) ಆಕ್ಸಿಜನ್ ಅನ್ನು ತುಂಬಾ ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವುಗಳ ಕರಗಿದ ಸಂಯುಕ್ತಗಳನ್ನು ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ ಬೇರ್ಪಡಿಸುತ್ತಾರೆ, ಇದಕ್ಕೆ ಬಹಳ ವಿದ್ಯುತ್ ಬೇಕು. ಚಿನ್ನ ಅತಿ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲವಾದ್ದರಿಂದ ಮುಕ್ತ ಲೋಹವಾಗಿ ಸಿಗುತ್ತದೆ.",
  "p.met":"ಲೋಹ","p.ore":"ಅದಿರಿನ ರಾಶಿ","p.pct":"ಅದಿರಿನಲ್ಲಿ ಸಂಯುಕ್ತ",
  "m.e":"ಕರಗಿದ ಸಂಯುಕ್ತದ ವಿದ್ಯುದ್ವಿಭಜನೆ","m.c":"ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸುವುದು (ಅಪಕರ್ಷಣ)","m.n":"ಮುಕ್ತ ಸ್ಥಿತಿ: ತೊಳೆದು ಬೇರ್ಪಡಿಸುವುದು",
  "o.Fe":"ಹೆಮಟೈಟ್, Fe₂O₃","o.Al":"ಬಾಕ್ಸೈಟ್, ಶುದ್ಧೀಕರಿಸಿ ಅಲ್ಯೂಮಿನಾ, Al₂O₃","o.Cu":"ತಾಮ್ರದ ಅದಿರು, ಕಾಪರ್ ಆಕ್ಸೈಡ್ ಆಗಿ","o.Zn":"ಸತುವಿನ ಬ್ಲೆಂಡ್, ಹುರಿದು ಸತುವಿನ ಆಕ್ಸೈಡ್","o.Au":"ನದಿ ಮರಳಿನಲ್ಲಿ ಚಿನ್ನದ ಕಣಗಳು",
  "ex.iron":"🏭 ಊದು ಕುಲುಮೆಯಲ್ಲಿ ಹೆಮಟೈಟ್‌ನಿಂದ ಕಬ್ಬಿಣ","ex.cans":"🥫 ಪಾನೀಯದ ಡಬ್ಬಗಳಿಗೆ ಅಲ್ಯೂಮಿನಿಯಂ","ex.wire":"🔌 ವಿದ್ಯುತ್ ತಂತಿಗೆ ತಾಮ್ರ","ex.gold":"🪙 ನದಿಯಲ್ಲಿ ಚಿನ್ನ ಸೋಸುವುದು",
  "v.meth":"ವಿಧಾನ","v.ore":"ಅದಿರು","v.cmp":"ಅದಿರಿನಲ್ಲಿ ಸಂಯುಕ್ತ","v.metal":"ಪಡೆದ ಲೋಹ","v.c":"ಬಳಸಿದ ಇಂಗಾಲ","v.gas":"ಹೊರಬಂದ ಅನಿಲ","v.el":"ಬಳಸಿದ ವಿದ್ಯುತ್","v.waste":"ತ್ಯಾಜ್ಯ ಶಿಲೆ ಅಥವಾ ಕಿಟ್ಟ",
  "t1.c":"{met} ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಇಂಗಾಲ ಅದರ ಆಕ್ಸೈಡ್‌ನಿಂದ ಆಕ್ಸಿಜನ್ ತೆಗೆಯಬಲ್ಲದು: {eq}.",
  "t1.e":"{met} ಶ್ರೇಣಿಯಲ್ಲಿ ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿದೆ: ಇಂಗಾಲ ಅದರ ಆಕ್ಸೈಡ್ ಅನ್ನು ಅಪಕರ್ಷಿಸಲಾರದು, ಆದ್ದರಿಂದ ಕರಗಿದ ಸಂಯುಕ್ತವನ್ನು ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ ಬೇರ್ಪಡಿಸುತ್ತಾರೆ: {eq}.",
  "t1.n":"{met} ಶ್ರೇಣಿಯ ಅತಿ ಕೆಳಗಿದೆ, ಗಾಳಿ ಅಥವಾ ನೀರಿನೊಂದಿಗೆ ವರ್ತಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಮುಕ್ತ ಲೋಹವಾಗಿ ಸಿಗುತ್ತದೆ, ಮರಳು ಮತ್ತು ಶಿಲೆಯಿಂದ ಬೇರ್ಪಡಿಸಿದರೆ ಸಾಕು.",
  "t2":"{pct}% {cmp} ಇರುವ {ore} kg ಅದಿರಿನಲ್ಲಿ {cm} {cmp} ಇದೆ, ಅದರಿಂದ {m} {met} ಸಿಗುತ್ತದೆ. ಉಳಿದ {w} ತ್ಯಾಜ್ಯ.",
  "t3":"ಕೇಳಿ: ಕಬ್ಬಿಣವನ್ನು ಅದರ ಆಕ್ಸೈಡ್ ಅನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿ ಮಾಡುತ್ತಾರೆ. ಅಲ್ಯೂಮಿನಿಯಂ ಅನ್ನು ಹಾಗೆ ಏಕೆ ಮಾಡಲಾಗದು? (ಅಲ್ಯೂಮಿನಿಯಂ ಶ್ರೇಣಿಯಲ್ಲಿ ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಇಂಗಾಲ ಅದರ ಆಕ್ಸಿಜನ್ ತೆಗೆಯಲಾರದು.)",
  "t4.iron":"ಊದು ಕುಲುಮೆಯಲ್ಲಿ ಕೋಕ್ ಬಿಸಿ ಗಾಳಿಯಲ್ಲಿ ಉರಿದು ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಆಗುತ್ತದೆ, ಅದು ಐರನ್ ಆಕ್ಸೈಡ್ ಅನ್ನು ಅಪಕರ್ಷಿಸುತ್ತದೆ. ಸುಣ್ಣದಕಲ್ಲು ಮರಳನ್ನು ಕಿಟ್ಟವಾಗಿ ತೆಗೆಯುತ್ತದೆ, ಕರಗಿದ ಕಬ್ಬಿಣವನ್ನು ಕೆಳಗಿನಿಂದ ಹೊರತೆಗೆಯುತ್ತಾರೆ. ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ವಿಷಕಾರಿಯಾದ್ದರಿಂದ ಕುಲುಮೆಯ ಅನಿಲವನ್ನು ಸಂಗ್ರಹಿಸಿ ಉರಿಸುತ್ತಾರೆ.",
  "t4.cans":"ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ ಅಲ್ಯೂಮಿನಿಯಂ ಮಾಡಲು ಪ್ರತಿ kg ಗೆ ಸುಮಾರು 54 MJ ವಿದ್ಯುತ್ ಬೇಕು. ಒಂದು ಡಬ್ಬದ ಮರುಬಳಕೆಗೆ ಅದರ 5% ಶಕ್ತಿ ಮಾತ್ರ ಸಾಕು, ಆದ್ದರಿಂದ ಡಬ್ಬಗಳನ್ನು ಸಂಗ್ರಹಿಸಿದರೆ ವಿದ್ಯುತ್ ಮತ್ತು ಬಾಕ್ಸೈಟ್ ಉಳಿಯುತ್ತವೆ.",
  "t4.wire":"ತಾಮ್ರದ ಅದಿರುಗಳಲ್ಲಿ ಹೆಚ್ಚಾಗಿ 2% ಕ್ಕಿಂತ ಕಡಿಮೆ ತಾಮ್ರ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ವಲ್ಪ ಲೋಹಕ್ಕಾಗಿ ಟನ್‌ಗಟ್ಟಲೆ ಶಿಲೆ ಅಗೆಯುತ್ತಾರೆ. ನಂತರ ತಾಮ್ರವನ್ನು ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ ಶುದ್ಧೀಕರಿಸುತ್ತಾರೆ, ಏಕೆಂದರೆ ತಂತಿಗಳು ಚೆನ್ನಾಗಿ ವಿದ್ಯುತ್ ಹರಿಸಲು ಅತಿ ಶುದ್ಧ ತಾಮ್ರ ಬೇಕು.",
  "t4.gold":"ಚಿನ್ನ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಮತ್ತು ತುಂಬಾ ಸಾಂದ್ರ (19.3 g/cm³). ನದಿ ಮರಳನ್ನು ತಟ್ಟೆಯಲ್ಲಿ ತಿರುಗಿಸಿದಾಗ ಹಗುರ ಮರಳು ಕೊಚ್ಚಿಹೋಗುತ್ತದೆ, ಚಿನ್ನದ ಕಣಗಳು ತಳದಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.",
  "c.series":"ಕ್ರಿಯಾಶೀಲತೆ","c.free":"ಮುಕ್ತ ಸ್ಥಿತಿ","c.furnace":"ಊದು ಕುಲುಮೆ","c.air":"ಬಿಸಿ ಗಾಳಿ","c.slag":"ಕಿಟ್ಟ","c.cell":"ವಿದ್ಯುದ್ವಿಭಜನಾ ಕೋಶ","c.anode":"ಇಂಗಾಲದ ಆನೋಡ್ (+)","c.cath":"ಕ್ಯಾಥೋಡ್ (−)",
  "c.pan":"ಸೋಸುವುದು","c.sand":"ಮರಳು ಹೊರಹೋಗುತ್ತದೆ","c.ore":"ಅದಿರು",
  "c.use.iron":"ಕಟ್ಟಡಗಳಿಗೆ ಉಕ್ಕು","c.use.cans":"ಪಾನೀಯದ ಡಬ್ಬಗಳು","c.use.wire":"ವಿದ್ಯುತ್ ತಂತಿ","c.use.gold":"ಆಭರಣಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: {ore} kg ಅದಿರಿನಲ್ಲಿ {pct}% {cmp} ಇದೆ. ಎಷ್ಟು {met} ಪಡೆಯಬಹುದು?",
  "s1a":"{cmp} ರಾಶಿ = {ore} × {pct} ÷ 100 = {cm}",
  "s1b":"{cmp} ರಾಶಿಯಲ್ಲಿ {met} {f}%",
  "q2":"{met} ಅನ್ನು ಅದರ ಆಕ್ಸೈಡ್ ಅನ್ನು ಇಂಗಾಲದೊಂದಿಗೆ ಕಾಯಿಸಿ ಪಡೆಯುತ್ತಾರೆಯೇ, ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದಲೇ?",
  "s2a":"ಶ್ರೇಣಿಯಲ್ಲಿ {met} #{r} ಸ್ಥಾನದಲ್ಲಿ, ಇಂಗಾಲ #{rc} ಸ್ಥಾನದಲ್ಲಿ ಇವೆ (#1 = ಅತಿ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ)",
  "s2.e":"{met} ಇಂಗಾಲಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಇಂಗಾಲ ಅದರ ಆಕ್ಸೈಡ್ ಅನ್ನು ಅಪಕರ್ಷಿಸಲಾರದು",
  "s2.c":"{met} ಇಂಗಾಲಕ್ಕಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಇಂಗಾಲ ಅದರ ಆಕ್ಸೈಡ್ ಅನ್ನು ಅಪಕರ್ಷಿಸುತ್ತದೆ",
  "q3":"2Fe₂O₃ + 3C → 4Fe + 3CO₂. {m} kg ಕಬ್ಬಿಣ ಮಾಡಲು ಎಷ್ಟು ಇಂಗಾಲ ಬೇಕು?",
  "s3a":"4 × 56 = 224 kg ಕಬ್ಬಿಣಕ್ಕೆ 3 × 12 = 36 kg ಇಂಗಾಲ ಬೇಕು",
  "q4":"ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ 1 kg ಅಲ್ಯೂಮಿನಿಯಂ ಮಾಡಲು ಸುಮಾರು 54 MJ ಬೇಕು; ಮರುಬಳಕೆಗೆ ಅದರ 5% ಮಾತ್ರ. ತಲಾ 15 g ಇರುವ {n} ಡಬ್ಬಗಳನ್ನು ಮರುಬಳಕೆ ಮಾಡಿದರೆ ಎಷ್ಟು ಶಕ್ತಿ ಉಳಿಯುತ್ತದೆ?",
  "s4a":"ಅಲ್ಯೂಮಿನಿಯಂ ರಾಶಿ = {n} × 15 g = {kg} kg"
 }
},
kw:{
  en:{law:["extraction of metal","extract","metallurgy"," ore"],
    ex:{iron:["haematite","hematite","blast furnace","pig iron","limestone","slag"],cans:["aluminium can","aluminum can","drink can","soda can","recycl","bauxite"],wire:["copper wire","copper ore","copper mine","malachite"],gold:["gold panning","panning","gold mine","gold dust","river sand"]},
    param:{ore:["ore"],pct:["percentage"]},
    mFe:["iron","haematite","hematite"],mAl:["aluminium","aluminum","bauxite","alumina"],mCu:["copper"],mZn:["zinc"],mAu:["gold"]},
  es:{law:["extracción de metales","extracción","extraer","metalurgia","mena"],
    ex:{iron:["hematita","alto horno","arrabio","escoria"],cans:["lata de aluminio","latas de aluminio","reciclaje","reciclar"],wire:["cable de cobre","alambre de cobre","mineral de cobre","mina de cobre"],gold:["bateo de oro","bateo","batea","lavar oro","arena de río","mina de oro"]},
    param:{ore:["mena"],pct:["porcentaje"]},
    mFe:["hierro","hematita"],mAl:["aluminio","bauxita","alúmina"],mCu:["cobre"],mZn:["zinc","cinc"],mAu:["oro "]},
  hi:{law:["धातुकर्म","अयस्क","निष्कर्षण"],
    ex:{iron:["हेमेटाइट","धमन भट्टी","कच्चा लोहा","धातुमल"],cans:["एल्युमिनियम के डिब्बे","एल्युमिनियम कैन","पुनर्चक्रण"],wire:["ताँबे का तार","तांबे का तार","ताँबे के अयस्क","तांबे के अयस्क"],gold:["सोना छान","नदी की रेत","सोने की खदान","सोने के कण"]},
    param:{ore:["अयस्क"],pct:["प्रतिशत"]},
    mFe:["लोहा","लोहे","हेमेटाइट","आयरन"],mAl:["एल्युमिनियम","ऐलुमिनियम","बॉक्साइट"],mCu:["ताँबा","तांबा","ताँबे","तांबे","कॉपर"],mZn:["ज़िंक","जिंक","जस्ता"],mAu:["सोना","सोने"]},
  te:{law:["నిష్కర్షణ","లోహశాస్త్ర","ధాతువు"],
    ex:{iron:["హెమటైట్","బ్లాస్ట్ ఫర్నేస్","ఊదు కొలిమి","లోహమలం"],cans:["అల్యూమినియం డబ్బా","పునర్వినియోగ","బాక్సైట్"],wire:["రాగి తీగ","రాగి ధాతువు"],gold:["నది ఇసుక","ఇసుకను కడిగి","బంగారం వెతక","బంగారు గని","బంగారు రేణువు"]},
    param:{ore:["ధాతువు"],pct:["శాతం"]},
    mFe:["ఇనుము","ఇనుప","హెమటైట్"],mAl:["అల్యూమినియం","బాక్సైట్"],mCu:["రాగి","కాపర్"],mZn:["జింక్"],mAu:["బంగారం","బంగారు"]},
  ta:{law:["உலோகவியல்","தாது","பிரித்தெடு"],
    ex:{iron:["ஹேமடைட்","ஊதுலை","கசடு"],cans:["அலுமினிய டப்பா","அலுமினியக் கேன்","மறுசுழற்சி","பாக்சைட்"],wire:["செப்புக் கம்பி","தாமிரக் கம்பி","செப்புத் தாது"],gold:["தங்கம் அரித்","ஆற்று மணல்","தங்கச் சுரங்கம்","தங்கத் துகள்"]},
    param:{ore:["தாது"],pct:["சதவீத"]},
    mFe:["இரும்பு","ஹேமடைட்"],mAl:["அலுமினிய","பாக்சைட்"],mCu:["செப்பு","தாமிர"],mZn:["துத்தநாக"],mAu:["தங்க"]},
  kn:{law:["ಲೋಹಶಾಸ್ತ್ರ","ಅದಿರು","ಉದ್ಧರಣ"],
    ex:{iron:["ಹೆಮಟೈಟ್","ಊದು ಕುಲುಮೆ","ಕಿಟ್ಟ"],cans:["ಅಲ್ಯೂಮಿನಿಯಂ ಡಬ್ಬ","ಮರುಬಳಕೆ","ಬಾಕ್ಸೈಟ್"],wire:["ತಾಮ್ರದ ತಂತಿ","ತಾಮ್ರದ ಅದಿರ"],gold:["ಚಿನ್ನ ಸೋಸು","ನದಿ ಮರಳ","ಚಿನ್ನದ ಗಣಿ","ಚಿನ್ನದ ಕಣ"]},
    param:{ore:["ಅದಿರು"],pct:["ಶೇಕಡ"]},
    mFe:["ಕಬ್ಬಿಣ","ಹೆಮಟೈಟ್"],mAl:["ಅಲ್ಯೂಮಿನಿಯಂ","ಬಾಕ್ಸೈಟ್"],mCu:["ತಾಮ್ರ","ಕಾಪರ್"],mZn:["ಸತು","ಜಿಂಕ್"],mAu:["ಚಿನ್ನ"]}
}
});
})(window.TB);
