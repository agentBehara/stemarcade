// Salts: from Common Salt to Plaster of Paris — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='salts', tx=TB.tr(ID);
const J='⁠', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas so they never read as English words
// processes: id, equation, main reactant [formula, M, coefficient], main product [formula, M, coefficient], water of crystallisation in the product or reactant
const PR=[
  {id:'naoh',e:'2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂',r:['NaCl',58.5,2],p:['NaOH',40,2],col:'#eceff1'},
  {id:'bleach',e:'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O',r:['Ca(OH)₂',74,1],p:['CaOCl₂',127,1],col:'#f5f5f5'},
  {id:'soda',e:'2NaHCO₃ → Na₂CO₃ + H₂O + CO₂',r:['NaHCO₃',84,2],p:['CO₂',44,1],col:'#ffffff'},
  {id:'wash',e:'Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O',r:['Na₂CO₃',106,1],p:['Na₂CO₃·10H₂O',286,1],w:[10,286],col:'#e0f7fa'},
  {id:'blue',e:'CuSO₄·5H₂O → CuSO₄ + 5H₂O',r:['CuSO₄·5H₂O',249.5,1],p:['H₂O',18,5],w:[5,249.5],col:'#1e88e5'},
  {id:'pop',e:'CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O',r:['CaSO₄·2H₂O',172,1],p:['CaSO₄·½H₂O',145,1],w:[2,172],col:'#fafafa'}
].map(x=>Object.assign(x,{e:F(x.e),r:[F(x.r[0]),x.r[1],x.r[2]],p:[F(x.p[0]),x.p[1],x.p[2]]}));
const EQ=PR.map(x=>x.r[0]+' → '+x.p[0]);
const HYD=[['CuSO₄·5H₂O',249.5,5],['Na₂CO₃·10H₂O',286,10],['CaSO₄·2H₂O',172,2],['FeSO₄·7H₂O',278,7]];
const USES=['bleach','soda','wash','pop','naoh'];
const fixDef=d=>{ Object.values(d.i18n).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); })); return d; };
const prOf=p=>PR[Math.max(0,EQ.indexOf(p.salt))];
TB.topic(fixDef({
id:ID, subj:'chem', ord:79,
hint:["mass"],
route:[{re:'baking soda in (a |the )?cake|cakes? rise|chlor-?alkali|bleaching powder|plaster of paris|water of crystalli[sz]ation|washing soda|blue vitriol|gypsum|common salt|polvo blanqueador|yeso|agua de cristalizaci|sal común', kw:'rb', s:10}],
formula:'mass of product = (m ÷ M) × ratio × M′',
params:{ salt:{l:'p.salt',choice:EQ}, m:{l:'p.m',u:'g',min:1,max:1000,step:0.1,kind:'mass'} },
examples:[
  {id:'plant',set:{salt:EQ[0],m:585}},
  {id:'tank',set:{salt:EQ[1],m:74}},
  {id:'cake',set:{salt:EQ[2],m:8.4}},
  {id:'laundry',set:{salt:EQ[3],m:106}},
  {id:'lab',set:{salt:EQ[4],m:25}},
  {id:'cast',set:{salt:EQ[5],m:172}}
],
calc(p){ const R=prOf(p), n=p.m/R.r[1], np=n*R.p[2]/R.r[2]; return {R,n,np,mp:np*R.p[1],wp:R.w?100*R.w[0]*18/R.w[1]:0}; },
vals(p,r){ const R=r.R, v=[[tx('v.pr'),tx('nm.'+R.id)],[tx('v.in',{r:R.r[0]}),fmt(p.m)+' g'],[tx('v.out',{p:R.p[0]}),fmt(r.mp)+' g'],[tx('v.use'),tx('use.'+R.id)]];
  if(R.w) v.push([tx('v.w'),fmt(r.wp,1)+' %']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const R=r.R, m=fmt(p.m), mine={plant:'naoh',tank:'bleach',cake:'soda',laundry:'wash',lab:'blue',cast:'pop'}[ex.id]===R.id, out=[], S=(k,v)=>tx('sw.'+k,v), amt=x=>x<0.0995?S('amtMm',{x:fmt(x*1000)}):S('amtMol',{x:fmt(x)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  out.push((mine?S('open_'+ex.id)+' ':'')
    +S(R.id==='blue'?'boardBlue':R.id==='soda'?'boardSoda':'board',{m,r:R.r[0],n:tx('nm.'+R.id)}));
  out.push(S('idea'));
  out.push(S(R.r[2]===1?'count1':'countN',{m,M:R.r[1],n:amt(r.n),r:R.r[0],e:R.e,k:R.r[2],pk:R.p[2]===1.5?'1½':R.p[2],p:R.p[0]}));
  out.push(r.np<0.0995?S('getMm',{n:fmt(r.np*1000),M:R.p[1],mg:fmt(r.mp*1000),g:fmt(r.mp),p:R.p[0]}):S('getMol',{n:fmt(r.np),M:R.p[1],g:fmt(r.mp),p:R.p[0]}));
  if(R.w) out.push(S('water',{w:fmt(r.wp,1),a:R.w[0],b:R.w[1]}));
  out.push(S('x_'+R.id)+' '+S('try'));
  return out; },
talk(p,r,ex){ const R=r.R;
  return [tx('t1',{m:fmt(p.m),r:R.r[0],x:fmt(r.mp),p:R.p[0],e:R.e}),tx('t2.'+R.id),tx('t3'),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const R=r.R, fin=t>=999, e=fin?1:clamp(((t%6)-0.5)/3.5,0,1), s=e*e*(3-2*e);
  const panel=(x,y,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x,y,w,h,14); c.fill(); };
  const bub=(x,y,n,col,h)=>{ for(let i=0;i<n;i++){ const u=(t*0.6+i/n)%1; c.fillStyle=col; c.beginPath(); c.arc(x+6*Math.sin(t*2+i),y-u*h,3+(i%3),0,7); c.fill(); } };
  // ---- left: where the salt is made or used ----
  panel(20,30,440,280); const cx=240;
  if(R.id==='naoh'){ c.fillStyle='rgba(144,202,249,0.35)'; c.fillRect(70,120,340,160); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(70,120,340,160);
    c.strokeStyle=THEME.muted; c.setLineDash([6,5]); c.beginPath(); c.moveTo(240,120); c.lineTo(240,280); c.stroke(); c.setLineDash([]);
    [[150,'+','Cl₂','#c0ca33'],[330,'−','H₂','#ffffff']].forEach(([x,sg,g,col])=>{ c.fillStyle='#455a64'; c.fillRect(x-8,90,16,170); label(c,sg,x,78,THEME.ink,16); bub(x,250,6,col,120); label(c,F(g)+' ↑',x+(x<240?-50:50),100,THEME.ink,14); });
    label(c,F('NaOH'),330,268,THEME.good,13); label(c,tx('c.brine'),150,268,THEME.muted,13); }
  else if(R.id==='bleach'){ c.fillStyle='#90a4ae'; rr(c,110,110,260,180,16); c.fill(); c.fillStyle='rgba(79,195,247,0.7)'; c.fillRect(124,150,232,126);
    for(let i=0;i<10;i++){ const u=((t*0.5+i/10)%1)*s; c.fillStyle='#fafafa'; c.beginPath(); c.arc(170+i*14,120+u*120,3,0,7); c.fill(); }
    for(let i=0;i<6;i++){ const x=140+((i*53+t*20)%200); c.fillStyle='rgba(76,175,80,'+(0.8*(1-s))+')'; c.beginPath(); c.arc(x,200+((i*29)%60),5,0,7); c.fill(); }
    label(c,tx('c.germs',{k:fmt(100*s,0)}),240,74,THEME.good,14); }
  else if(R.id==='soda'){ c.fillStyle='#5d4037'; rr(c,90,90,300,200,12); c.fill(); c.fillStyle='#ffcc80'; rr(c,110,110,260,160,8); c.fill();
    const h=30+60*s; c.fillStyle='#d7a86e'; c.beginPath(); c.moveTo(160,250); c.lineTo(160,250-h); c.quadraticCurveTo(240,250-h-30,320,250-h); c.lineTo(320,250); c.closePath(); c.fill();
    for(let i=0;i<8;i++){ c.fillStyle='rgba(255,255,255,0.55)'; c.beginPath(); c.arc(175+((i*37)%130),245-((i*23+t*15)%Math.max(10,h)),4,0,7); c.fill(); } label(c,F('CO₂'),240,74,THEME.muted,14); }
  else if(R.id==='wash'){ c.fillStyle='#78909c'; c.beginPath(); c.moveTo(120,140); c.lineTo(360,140); c.lineTo(340,290); c.lineTo(140,290); c.closePath(); c.fill(); c.fillStyle='rgba(79,195,247,0.6)'; c.fillRect(132,160,216,120);
    ['#ef5350','#ffee58','#66bb6a'].forEach((col,i)=>{ c.fillStyle=col; rr(c,150+i*60+6*Math.sin(t*2+i),180+8*Math.cos(t*2+i),48,36,8); c.fill(); });
    for(let i=0;i<Math.round(10*s);i++){ c.fillStyle='#e0f7fa'; c.fillRect(150+i*18,110,10,10); } label(c,tx('c.hard'),240,74,THEME.muted,14); }
  else if(R.id==='blue'){ c.save(); c.translate(200,200); c.rotate(-0.35); c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,-30,-110,60,200,26); c.stroke();
    const k=s; c.fillStyle='rgb('+Math.round(30+215*k)+','+Math.round(136+109*k)+','+Math.round(229+16*k)+')'; for(let i=0;i<10;i++) c.fillRect(-22+((i*13)%40),40+((i*7)%40),12,10);
    for(let i=0;i<3;i++){ c.fillStyle='rgba(129,212,250,'+(0.8*k)+')'; c.beginPath(); c.arc(-14+i*14,-90,4,0,7); c.fill(); } c.restore();
    c.fillStyle='#ff7043'; for(let i=0;i<3;i++){ const fl=16+6*Math.sin(t*9+i); c.beginPath(); c.ellipse(220+i*12,290,6,fl,0,0,7); c.fill(); }
    label(c,tx(k<0.5?'c.blue':'c.white'),340,120,k<0.5?THEME.vel:THEME.ink,14); }
  else { c.fillStyle='#ffcc80'; rr(c,60,170,320,56,28); c.fill(); c.fillStyle='#fafafa'; rr(c,150,160,150*s+20,76,12); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=2;
    for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(160+i*30*s,160); c.lineTo(170+i*30*s,236); c.stroke(); } label(c,tx(s<0.9?'c.wet':'c.set'),240,90,THEME.ink,14); }
  // ---- right: the salts made from common salt, and two hydrates ----
  panel(480,30,460,280);
  const cards=[['naoh',600,80],['bleach',820,80],['soda',600,150],['wash',820,150],['blue',600,250],['pop',820,250]];
  label(c,F('NaCl'),710,62,THEME.gold,15);
  c.strokeStyle=THEME.gold; c.lineWidth=2; [[600,96],[820,96],[600,166],[820,166]].forEach(([x,y])=>{ c.beginPath(); c.moveTo(710,74); c.lineTo(x+(x<710?60:-60),y-14); c.stroke(); });
  cards.forEach(([id,x,y])=>{ const on=id===R.id, P=PR.find(q=>q.id===id); c.fillStyle=on?THEME.good:'rgba(127,127,127,0.22)'; c.globalAlpha=on?0.6+0.4*Math.abs(Math.sin(t*2)):1; rr(c,x-100,y,200,50,10); c.fill(); c.globalAlpha=1;
    c.fillStyle=on?'#10131f':THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(id==='blue'||id==='pop'?P.r[0]:id==='soda'?F('NaHCO₃'):P.p[0],x,y+16,190);
    c.font='700 12px '+CF; c.fillStyle=on?'#10131f':THEME.muted; c.fillText(tx('nm.'+id),x,y+36,190); });
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(tx('c.hyd'),710,236,420);
  // ---- bottom: equation, masses and water of crystallisation ----
  panel(20,330,920,190);
  c.fillStyle=THEME.ink; c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(R.e,480,362,880);
  label(c,tx('c.mass',{m:fmt(p.m),r:R.r[0],x:fmt(r.mp*s),p:R.p[0]}),480,405,THEME.gold,16);
  if(R.w){ const bx=120, bw=720, f=r.wp/100; c.fillStyle='#bdbdbd'; c.fillRect(bx,440,bw*(1-f),26); c.fillStyle='#4fc3f7'; c.fillRect(bx+bw*(1-f),440,bw*f*(R.id==='blue'?1-s*0:1),26); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,440,bw,26);
    label(c,tx('c.wc',{w:fmt(r.wp,1)}),480,492,THEME.vel,14); }
  else label(c,tx('use.'+R.id),480,462,THEME.muted,14);
},
problems(p,r){ const R=r.R;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),r:R.r[0],e:R.e,p:R.p[0]}),steps:[tx('s1b',{r:R.r[0],m:fmt(p.m),M:R.r[1],n:fmt(r.n,4)}),`${R.p[0]}: ${fmt(r.n,4)} × ${R.p[2]}/${R.r[2]} × ${R.p[1]} = ${fmt(r.mp)} g`],ans:fmt(r.mp)+' g '+R.p[0]};
  const [hf,hM,hn]=pick(HYD), wpc=100*hn*18/hM;
  const q2={q:tx('q2',{f:F(hf)}),steps:[tx('s2a',{n:hn,w:hn*18,M:hM}),`${hn*18} ÷ ${hM} × 100 = ${fmt(wpc,1)} %`],ans:fmt(wpc,1)+' %'};
  const m3=pick([8.4,16.8,42,84,168]);
  const q3={q:tx('q3',{m:m3}),steps:[F('2NaHCO₃ → Na₂CO₃ + H₂O + CO₂  (168 g → 44 g CO₂)'),`${m3} × 44 ÷ 168 = ${fmt(m3*44/168)} g`],ans:fmt(m3*44/168)+' g'};
  const u=pick(USES);
  const q4={q:tx('q4',{u:tx('uq.'+u)}),steps:[tx('why.'+u),tx('s4b',{n:tx('nm.'+u)})],ans:tx('nm.'+u)};
  const m5=pick([117,234,585,1170]);
  const q5={q:tx('q5',{m:m5}),steps:[F('2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂  (117 kg NaCl → 71 kg Cl₂)'),`${m5} × 71 ÷ 117 = ${fmt(m5*71/117)} kg`],ans:fmt(m5*71/117)+' kg'};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const m=x.byKind('mass'); if(m[0]) setP('m',m[0].v*m[0].f*1000); },
tests:[
  ["en","chlor-alkali plant: 585 g of common salt as brine","plant",{"salt":EQ[0],"m":585}],
  ["en","bleaching powder for a water tank from 74 g of slaked lime","tank",{"salt":EQ[1],"m":74}],
  ["en","8.4 g baking soda in a cake: how much CO2 when heated?","cake",{"salt":EQ[2],"m":8.4}],
  ["en","washing soda crystals for laundry from 106 g of sodium carbonate","laundry",{"salt":EQ[3],"m":106}],
  ["en","heating 25 g of blue copper sulphate crystals: water of crystallisation","lab",{"salt":EQ[4],"m":25}],
  ["en","plaster of Paris for a broken arm from 172 g of gypsum","cast",{"salt":EQ[5],"m":172}],
  ["es","yeso de París para una fractura a partir de 172 g de yeso","cast",{"salt":EQ[5],"m":172}],
  ["es","polvo blanqueador para un tanque de agua con 74 g de cal apagada","tank",{"salt":EQ[1],"m":74}],
  ["hi","क्लोर-क्षार प्रक्रम: 585 g साधारण नमक का लवण जल","plant",{"salt":EQ[0],"m":585}],
  ["hi","25 g नीला थोथा गरम करना: क्रिस्टलन का जल","lab",{"salt":EQ[4],"m":25}],
  ["te","8.4 g వంట సోడా కేక్‌లో: వేడి చేస్తే ఎంత కార్బన్ డయాక్సైడ్?","cake",{"salt":EQ[2],"m":8.4}],
  ["te","విరిగిన చేతికి ప్లాస్టర్ ఆఫ్ పారిస్, 172 g జిప్సం నుండి","cast",{"salt":EQ[5],"m":172}],
  ["ta","சலவை சோடா படிகங்கள்: 106 g சோடியம் கார்பனேட்","laundry",{"salt":EQ[3],"m":106}],
  ["ta","நீர்த் தொட்டிக்குச் சலவைத்தூள், 74 g நீற்றிய சுண்ணாம்பு","tank",{"salt":EQ[1],"m":74}],
  ["kn","ಕ್ಲೋರ್-ಆಲ್ಕಲಿ ಘಟಕ: 585 g ಅಡುಗೆ ಉಪ್ಪು","plant",{"salt":EQ[0],"m":585}],
  ["kn","25 g ಮೈಲುತುತ್ತ ಕಾಯಿಸುವುದು: ಸ್ಫಟಿಕೀಕರಣ ಜಲ","lab",{"salt":EQ[4],"m":25}]
],
i18n:{
 en:{
   "sw.amtMm":"{x} millimoles","sw.amtMol":"{x} mol","sw.open_plant":"A chlor-alkali factory passes electricity through salty water (brine).","sw.open_tank":"Water works add bleaching powder to kill germs in drinking water.","sw.open_cake":"Baking soda makes a cake rise in the oven.","sw.open_laundry":"Washing soda helps soap work in hard water.","sw.open_lab":"Blue copper sulfate crystals are heated (teacher demo only).","sw.open_cast":"Plaster of Paris sets into a cast for a broken bone.","sw.board":"On the board: {m} g of {r} goes in, to make {n}.","sw.boardBlue":"On the board: {m} g of {r} goes in, to drive off its water.","sw.boardSoda":"On the board: {m} g of {r} goes in, and is heated, giving off carbon dioxide.","sw.idea":"A <b>salt</b> forms when an acid meets a base. Common salt (sodium chloride) is the starting point for many useful salts. Some crystals also hold water locked inside them: <b>water of crystallisation</b>.","sw.count1":"Count it in moles (a mole is a big, fixed pack): {m} g ÷ {M} g per mole = {n} of {r}. The equation {e} says {k} of these gives {pk} {p}.","sw.countN":"Count it in moles (a mole is a big, fixed pack): {m} g ÷ {M} g per mole = {n} of {r}. The equation {e} says {k} of these give {pk} {p}.","sw.getMm":"So we get {n} millimoles × {M} mg each = {mg} mg = <b>{g} g of {p}</b>.","sw.getMol":"So we get {n} mol × {M} g per mole = <b>{g} g of {p}</b>.","sw.water":"Water makes up <b>{w}%</b> of the crystal's mass: {a} water molecules × 18 out of {b}.","sw.x_naoh":"Chlorine and hydrogen gas form too: factory only.","sw.x_bleach":"Only small, measured amounts go into drinking water.","sw.x_soda":"That carbon dioxide gas makes the bubbles that lift the cake.","sw.x_wash":"Washing soda solution is strongly basic: keep it off skin and eyes.","sw.x_blue":"The blue crystals turn to white powder; add water and the blue comes back.","sw.x_pop":"Add water and it sets back into hard gypsum.","sw.try":"Try it: pick another process and compare how much product you get.",
  "name":"Salts: from Common Salt to Plaster of Paris","short":"NaCl → NaOH · CaOCl₂ · NaHCO₃",
  "fsub":"common salt is the raw material for NaOH, bleaching powder, baking soda and washing soda",
  "idea":"Salts are made when an acid meets a base. Common salt (NaCl) is the starting point for sodium hydroxide, chlorine, bleaching powder, baking soda and washing soda. Some salts hold water in their crystals: water of crystallisation.",
  "p.salt":"process","p.m":"mass of the starting substance",
  "ex.plant":"🏭 Chlor-alkali plant: electrolysis of brine","ex.tank":"🚰 Bleaching powder for drinking water","ex.cake":"🧁 Baking soda makes a cake rise","ex.laundry":"👕 Washing soda for laundry","ex.lab":"🔬 Blue crystals lose their water","ex.cast":"🩹 Plaster of Paris for a broken bone",
  "nm.naoh":"sodium hydroxide","nm.bleach":"bleaching powder","nm.soda":"baking soda","nm.wash":"washing soda","nm.blue":"copper sulphate (blue vitriol)","nm.pop":"plaster of Paris",
  "use.naoh":"soap, paper, textiles; Cl₂ for PVC and disinfectants; H₂ for fuel","use.bleach":"disinfecting drinking water; bleaching cotton and paper","use.soda":"baking, antacids, fire extinguishers","use.wash":"removing hardness of water; glass, soap, cleaning","use.blue":"fungicide in farms; school lab crystals","use.pop":"plaster casts, statues, smooth walls",
  "v.pr":"product","v.in":"{r} used","v.out":"{p} formed","v.use":"uses","v.w":"water of crystallisation",
  "t1":"{m} g of {r} gives {x} g of {p}: {e}",
  "t2.naoh":"Chlor-alkali process: electricity is passed through brine (salty water). Chlorine gas forms at the anode, hydrogen gas at the cathode, and sodium hydroxide solution near the cathode: chlor (chlorine) + alkali (NaOH).",
  "t2.bleach":"Bleaching powder is made by passing chlorine over dry slaked lime. Municipal water works add small, measured amounts to kill germs in drinking water.",
  "t2.soda":"Baking soda (sodium hydrogen carbonate) is made from salt, water, CO₂ and ammonia. When heated in the oven it gives off CO₂, and the gas bubbles make the cake rise. Baking powder = baking soda + a mild edible acid.",
  "t2.wash":"Washing soda is made by heating baking soda to get sodium carbonate, then recrystallising it from water: Na₂CO₃·10H₂O. It softens hard water by removing calcium and magnesium as carbonates.",
  "t2.blue":"Copper sulphate crystals are blue because of 5 water molecules in each formula unit. Heated (teacher demo), they lose this water and turn white; add a few drops of water and the blue colour returns.",
  "t2.pop":"Gypsum (CaSO₄·2H₂O) heated to 373 K loses part of its water and becomes plaster of Paris (CaSO₄·½H₂O). Mixed with water it sets back into hard gypsum: doctors use it for casts.",
  "t3":"Ask: which of these salts come from common salt, and how? (NaOH, Cl₂ and H₂ by electrolysis of brine; bleaching powder from Cl₂; baking soda from NaCl, NH₃ and CO₂; washing soda by heating baking soda.)",
  "t4":"Water of crystallisation is a fixed number of water molecules in each formula unit of a crystal: CuSO₄·5H₂O, Na₂CO₃·10H₂O, CaSO₄·2H₂O. The crystals look dry, but heating drives the water out.",
  "t5":"Families of salts: salts with the same positive or negative part belong together (NaCl, Na₂SO₄ are sodium salts; NaCl, KCl are chlorides). A salt of a strong acid and a strong base is neutral (pH 7); washing soda solution is basic (pH about 11).",
  "t6":"Common salt comes from sea water by evaporation in salt pans and from rock salt mines: in India from the Gujarat coast and Sambhar Lake, in the US from mines under Lake Erie and salt domes in Louisiana.",
  "c.brine":"brine (NaCl + H₂O)","c.germs":"germs killed: {k} %","c.hard":"hard water → soft water","c.blue":"blue crystals","c.white":"white powder + steam","c.wet":"wet plaster","c.set":"set hard",
  "c.hyd":"crystals with water of crystallisation","c.mass":"{m} g {r} → {x} g {p}","c.wc":"water of crystallisation: {w} % of the crystal's mass",
  "s1b":"moles of {r}: n = {m} ÷ {M} = {n} mol",
  "q1":"On the board: {m} g of {r} is used: {e}. What mass of {p} forms?",
  "q2":"What percentage of the mass of {f} is water of crystallisation?",
  "s2a":"Water: {n} × 18 = {w} u in a formula mass of {M} u",
  "q3":"{m} g of baking soda is heated in a cake. What mass of carbon dioxide is given off?",
  "q4":"Which salt is used {u}?",
  "uq.bleach":"to disinfect drinking water","uq.soda":"to make cakes soft and spongy","uq.wash":"to remove permanent hardness of water","uq.pop":"to hold a broken bone in place","uq.naoh":"to make soap and paper",
  "why.bleach":"It releases chlorine, which kills germs.","why.soda":"Heat makes it give off CO₂ bubbles.","why.wash":"Its carbonate ions remove calcium and magnesium ions.","why.pop":"Mixed with water it sets into hard gypsum.","why.naoh":"It is a strong alkali that turns fats into soap.",
  "s4b":"Answer: {n}",
  "q5":"{m} kg of salt is electrolysed as brine in a chlor-alkali plant. What mass of chlorine forms?"
 },
 es:{
   "sw.amtMm":"{x} milimoles","sw.amtMol":"{x} mol","sw.open_plant":"Una fábrica de cloro-álcali hace pasar electricidad por agua salada (salmuera).","sw.open_tank":"Las plantas de agua añaden polvo blanqueador para matar los gérmenes del agua potable.","sw.open_cake":"El bicarbonato de sodio hace que un pastel suba en el horno.","sw.open_laundry":"La sosa de lavar ayuda al jabón a funcionar en agua dura.","sw.open_lab":"Se calientan cristales azules de sulfato de cobre (solo demostración del profesor).","sw.open_cast":"El yeso de París fragua y forma una escayola para un hueso roto.","sw.board":"En la pizarra: entran {m} g de {r} para fabricar {n}.","sw.boardBlue":"En la pizarra: entran {m} g de {r} para expulsar su agua.","sw.boardSoda":"En la pizarra: entran {m} g de {r} y se calientan, desprendiendo dióxido de carbono.","sw.idea":"Una <b>sal</b> se forma cuando un ácido se encuentra con una base. La sal común (cloruro de sodio) es el punto de partida de muchas sales útiles. Algunos cristales también guardan agua encerrada dentro: el <b>agua de cristalización</b>.","sw.count1":"Cuéntalo en moles (un mol es un paquete grande y fijo): {m} g ÷ {M} g por mol = {n} de {r}. La ecuación {e} dice que {k} de estos dan {pk} {p}.","sw.countN":"Cuéntalo en moles (un mol es un paquete grande y fijo): {m} g ÷ {M} g por mol = {n} de {r}. La ecuación {e} dice que {k} de estos dan {pk} {p}.","sw.getMm":"Así obtenemos {n} milimoles × {M} mg cada uno = {mg} mg = <b>{g} g de {p}</b>.","sw.getMol":"Así obtenemos {n} mol × {M} g por mol = <b>{g} g de {p}</b>.","sw.water":"El agua forma el <b>{w}%</b> de la masa del cristal: {a} moléculas de agua × 18 de {b}.","sw.x_naoh":"También se forman cloro e hidrógeno gaseosos: solo en la fábrica.","sw.x_bleach":"En el agua potable solo se ponen cantidades pequeñas y medidas.","sw.x_soda":"Ese dióxido de carbono forma las burbujas que hacen subir el pastel.","sw.x_wash":"La disolución de sosa de lavar es muy básica: mantenla lejos de la piel y los ojos.","sw.x_blue":"Los cristales azules se vuelven polvo blanco; añade agua y vuelve el azul.","sw.x_pop":"Añade agua y vuelve a fraguar como yeso duro.","sw.try":"Pruébalo: elige otro proceso y compara cuánto producto obtienes.",
  "name":"Sales: de la sal común al yeso de París","short":"NaCl → NaOH, CaOCl₂, NaHCO₃",
  "fsub":"la sal común es la materia prima del NaOH, el polvo blanqueador, el bicarbonato y la sosa de lavar",
  "idea":"Las sales se forman cuando un ácido reacciona con una base. La sal común (NaCl) es el punto de partida del hidróxido de sodio, el cloro, el polvo blanqueador, el bicarbonato de sodio y la sosa de lavar. Algunas sales guardan agua en sus cristales: agua de cristalización.",
  "p.salt":"proceso","p.m":"masa de la sustancia inicial",
  "ex.plant":"🏭 Planta de cloro-álcali: electrólisis de salmuera","ex.tank":"🚰 Polvo blanqueador para el agua potable","ex.cake":"🧁 El bicarbonato hace subir un pastel","ex.laundry":"👕 Sosa de lavar para la ropa","ex.lab":"🔬 Cristales azules que pierden su agua","ex.cast":"🩹 Yeso de París para un hueso roto",
  "nm.naoh":"hidróxido de sodio","nm.bleach":"polvo blanqueador","nm.soda":"bicarbonato de sodio","nm.wash":"sosa de lavar","nm.blue":"sulfato de cobre (vitriolo azul)","nm.pop":"yeso de París",
  "use.naoh":"jabón, papel, textiles; Cl₂ para PVC y desinfectantes; H₂ como combustible","use.bleach":"desinfectar el agua potable; blanquear algodón y papel","use.soda":"repostería, antiácidos, extintores","use.wash":"quitar la dureza del agua; vidrio, jabón, limpieza","use.blue":"fungicida agrícola; cristales del laboratorio escolar","use.pop":"escayolas, estatuas, paredes lisas",
  "v.pr":"producto","v.in":"{r} usado","v.out":"{p} formado","v.use":"usos","v.w":"agua de cristalización",
  "t1":"{m} g de {r} dan {x} g de {p}: {e}",
  "t2.naoh":"Proceso cloro-álcali: se pasa electricidad por salmuera (agua salada). En el ánodo se forma cloro gaseoso, en el cátodo hidrógeno, y cerca del cátodo queda disolución de hidróxido de sodio: cloro + álcali (NaOH).",
  "t2.bleach":"El polvo blanqueador se obtiene pasando cloro sobre cal apagada seca. Las potabilizadoras añaden pequeñas cantidades medidas para matar los gérmenes del agua potable.",
  "t2.soda":"El bicarbonato de sodio (hidrogenocarbonato de sodio) se fabrica con sal, agua, CO₂ y amoníaco. Al calentarse en el horno desprende CO₂, y las burbujas hacen subir el pastel. Polvo de hornear = bicarbonato + un ácido comestible suave.",
  "t2.wash":"La sosa de lavar se obtiene calentando bicarbonato para tener carbonato de sodio y recristalizándolo en agua: Na₂CO₃·10H₂O. Ablanda el agua dura porque retira el calcio y el magnesio como carbonatos.",
  "t2.blue":"Los cristales de sulfato de cobre son azules por las 5 moléculas de agua de cada unidad fórmula. Al calentarlos (demostración del profesor) pierden esa agua y se vuelven blancos; con unas gotas de agua vuelve el azul.",
  "t2.pop":"El yeso natural (CaSO₄·2H₂O) calentado a 373 K pierde parte de su agua y se vuelve yeso de París (CaSO₄·½H₂O). Mezclado con agua fragua y vuelve a ser yeso duro: los médicos lo usan para escayolas.",
  "t3":"Pregunta: ¿cuáles de estas sales vienen de la sal común, y cómo? (NaOH, Cl₂ y H₂ por electrólisis de salmuera; polvo blanqueador a partir del Cl₂; bicarbonato con NaCl, NH₃ y CO₂; sosa de lavar calentando bicarbonato.)",
  "t4":"El agua de cristalización es un número fijo de moléculas de agua en cada unidad fórmula de un cristal: CuSO₄·5H₂O, Na₂CO₃·10H₂O, CaSO₄·2H₂O. Los cristales parecen secos, pero al calentarlos sale el agua.",
  "t5":"Familias de sales: las sales con la misma parte positiva o negativa van juntas (NaCl y Na₂SO₄ son sales de sodio; NaCl y KCl son cloruros). Una sal de ácido fuerte y base fuerte es neutra (pH 7); la disolución de sosa de lavar es básica (pH cerca de 11).",
  "t6":"La sal común se obtiene del agua de mar por evaporación en salinas y de minas de sal gema: en la India en la costa de Guyarat y el lago Sambhar, en EE. UU. en minas bajo el lago Erie y domos salinos de Luisiana.",
  "c.brine":"salmuera (NaCl + H₂O)","c.germs":"gérmenes eliminados: {k} %","c.hard":"agua dura → agua blanda","c.blue":"cristales azules","c.white":"polvo blanco + vapor","c.wet":"yeso húmedo","c.set":"ya fraguado",
  "c.hyd":"cristales con agua de cristalización","c.mass":"{m} g {r} → {x} g {p}","c.wc":"agua de cristalización: {w} % de la masa del cristal",
  "s1b":"moles de {r}: n = {m} ÷ {M} = {n} mol",
  "q1":"En la pizarra: se usan {m} g de {r}: {e}. ¿Qué masa de {p} se forma?",
  "q2":"¿Qué porcentaje de la masa del {f} es agua de cristalización?",
  "s2a":"Agua: {n} × 18 = {w} u en una masa fórmula de {M} u",
  "q3":"Se calientan {m} g de bicarbonato en un pastel. ¿Qué masa de dióxido de carbono se desprende?",
  "q4":"¿Qué sal se usa {u}?",
  "uq.bleach":"para desinfectar el agua potable","uq.soda":"para que los pasteles queden esponjosos","uq.wash":"para quitar la dureza permanente del agua","uq.pop":"para sujetar un hueso roto","uq.naoh":"para fabricar jabón y papel",
  "why.bleach":"Libera cloro, que mata los gérmenes.","why.soda":"El calor hace que desprenda burbujas de CO₂.","why.wash":"Sus iones carbonato retiran los iones de calcio y magnesio.","why.pop":"Con agua fragua y se vuelve yeso duro.","why.naoh":"Es un álcali fuerte que convierte las grasas en jabón.",
  "s4b":"Respuesta: {n}",
  "q5":"En una planta de cloro-álcali se electrolizan {m} kg de sal como salmuera. ¿Qué masa de cloro se forma?"
 },
 hi:{
   "sw.amtMm":"{x} मिलीमोल","sw.amtMol":"{x} मोल","sw.open_plant":"क्लोर-क्षार कारख़ाना नमकीन पानी (लवण जल) से बिजली गुज़ारता है।","sw.open_tank":"जल संयंत्र पीने के पानी के कीटाणु मारने के लिए विरंजक चूर्ण मिलाते हैं।","sw.open_cake":"खाने का सोडा ओवन में केक को फुलाता है।","sw.open_laundry":"धोने का सोडा कठोर जल में साबुन को काम करने में मदद करता है।","sw.open_lab":"नीले कॉपर सल्फेट के क्रिस्टल गरम किए जाते हैं (केवल शिक्षक का प्रदर्शन)।","sw.open_cast":"प्लास्टर ऑफ़ पेरिस जमकर टूटी हड्डी का प्लास्टर बनता है।","sw.board":"बोर्ड पर: {m} g {r} डाला जाता है, {n} बनाने के लिए।","sw.boardBlue":"बोर्ड पर: {m} g {r} डाला जाता है, उसका पानी निकालने के लिए।","sw.boardSoda":"बोर्ड पर: {m} g {r} डालकर गरम किया जाता है, जिससे कार्बन डाइऑक्साइड निकलती है।","sw.idea":"<b>लवण</b> तब बनता है जब अम्ल क्षारक से मिलता है। साधारण नमक (सोडियम क्लोराइड) कई उपयोगी लवणों का आरंभ बिंदु है। कुछ क्रिस्टल अपने अंदर पानी बंद रखते हैं: <b>क्रिस्टलन का जल</b>।","sw.count1":"इसे मोल में गिनो (मोल एक बड़ा, तय पैकेट है): {m} g ÷ {M} g प्रति मोल = {r} के {n}। समीकरण {e} बताता है कि इनमें से {k} से {pk} {p} बनता है।","sw.countN":"इसे मोल में गिनो (मोल एक बड़ा, तय पैकेट है): {m} g ÷ {M} g प्रति मोल = {r} के {n}। समीकरण {e} बताता है कि इनमें से {k} से {pk} {p} बनता है।","sw.getMm":"तो हमें {n} मिलीमोल × हर एक {M} mg = {mg} mg = <b>{g} g {p}</b> मिलता है।","sw.getMol":"तो हमें {n} मोल × {M} g प्रति मोल = <b>{g} g {p}</b> मिलता है।","sw.water":"क्रिस्टल के द्रव्यमान का <b>{w}%</b> पानी है: {b} में से {a} पानी के अणु × 18।","sw.x_naoh":"क्लोरीन और हाइड्रोजन गैस भी बनती हैं: केवल कारख़ाने में।","sw.x_bleach":"पीने के पानी में केवल थोड़ी, नपी-तुली मात्रा डाली जाती है।","sw.x_soda":"वही कार्बन डाइऑक्साइड गैस बुलबुले बनाती है जो केक को फुलाते हैं।","sw.x_wash":"धोने के सोडे का विलयन प्रबल क्षारीय है: इसे त्वचा और आँखों से दूर रखो।","sw.x_blue":"नीले क्रिस्टल सफ़ेद चूर्ण बन जाते हैं; पानी डालो तो नीला रंग लौट आता है।","sw.x_pop":"पानी डालो तो यह फिर से कठोर जिप्सम बन जाता है।","sw.try":"करके देखो: कोई दूसरी प्रक्रिया चुनो और तुलना करो कि कितना उत्पाद मिलता है।",
  "name":"लवण: साधारण नमक से प्लास्टर ऑफ़ पेरिस तक","short":"Na⁠Cl → Na⁠OH · CaOCl₂ · NaHCO₃",
  "fsub":"साधारण नमक सोडियम हाइड्रॉक्साइड, विरंजक चूर्ण, खाने के सोडा और धोने के सोडा का कच्चा माल है",
  "idea":"अम्ल और क्षारक की अभिक्रिया से लवण बनते हैं। साधारण नमक (Na⁠Cl) से सोडियम हाइड्रॉक्साइड, क्लोरीन, विरंजक चूर्ण, खाने का सोडा और धोने का सोडा बनते हैं। कुछ लवण अपने क्रिस्टलों में जल रखते हैं: क्रिस्टलन का जल।",
  "p.salt":"प्रक्रम","p.m":"आरंभिक पदार्थ का द्रव्यमान",
  "ex.plant":"🏭 क्लोर-क्षार संयंत्र: लवण जल का विद्युत अपघटन","ex.tank":"🚰 पीने के पानी के लिए विरंजक चूर्ण","ex.cake":"🧁 खाने का सोडा केक फुलाता है","ex.laundry":"👕 कपड़ों के लिए धोने का सोडा","ex.lab":"🔬 नीले क्रिस्टल अपना जल खोते हैं","ex.cast":"🩹 टूटी हड्डी के लिए प्लास्टर ऑफ़ पेरिस",
  "nm.naoh":"सोडियम हाइड्रॉक्साइड","nm.bleach":"विरंजक चूर्ण","nm.soda":"खाने का सोडा","nm.wash":"धोने का सोडा","nm.blue":"कॉपर सल्फेट (नीला थोथा)","nm.pop":"प्लास्टर ऑफ़ पेरिस",
  "use.naoh":"साबुन, कागज़, वस्त्र; Cl₂ से पीवीसी और रोगाणुनाशक; H₂ ईंधन","use.bleach":"पीने के पानी को रोगाणुमुक्त करना; सूती कपड़े और कागज़ का विरंजन","use.soda":"बेकिंग, प्रतिअम्ल, अग्निशामक","use.wash":"पानी की कठोरता हटाना; काँच, साबुन, सफ़ाई","use.blue":"खेतों में कवकनाशी; स्कूल प्रयोगशाला के क्रिस्टल","use.pop":"प्लास्टर पट्टी, मूर्तियाँ, चिकनी दीवारें",
  "v.pr":"उत्पाद","v.in":"प्रयुक्त {r}","v.out":"बना {p}","v.use":"उपयोग","v.w":"क्रिस्टलन का जल",
  "t1":"{m} g {r} से {x} g {p} बनता है: {e}",
  "t2.naoh":"क्लोर-क्षार प्रक्रम: लवण जल (नमकीन पानी) में विद्युत प्रवाहित की जाती है। एनोड पर क्लोरीन गैस, कैथोड पर हाइड्रोजन गैस, और कैथोड के पास सोडियम हाइड्रॉक्साइड विलयन बनता है: क्लोर (क्लोरीन) + क्षार (Na⁠OH)।",
  "t2.bleach":"सूखे बुझे चूने पर क्लोरीन प्रवाहित करके विरंजक चूर्ण बनाया जाता है। जलकल विभाग पीने के पानी के रोगाणु मारने के लिए इसकी थोड़ी, मापी हुई मात्रा मिलाता है।",
  "t2.soda":"खाने का सोडा (सोडियम हाइड्रोजन कार्बोनेट) नमक, पानी, CO₂ और अमोनिया से बनता है। ओवन में गरम होने पर यह CO₂ छोड़ता है, और गैस के बुलबुले केक को फुलाते हैं। बेकिंग पाउडर = खाने का सोडा + एक हल्का खाद्य अम्ल।",
  "t2.wash":"खाने के सोडे को गरम करके सोडियम कार्बोनेट बनाते हैं, फिर पानी से पुनः क्रिस्टलीकृत करके धोने का सोडा मिलता है: Na₂CO₃·10H₂O। यह कैल्शियम और मैग्नीशियम को कार्बोनेट के रूप में हटाकर कठोर जल को मृदु करता है।",
  "t2.blue":"कॉपर सल्फेट के क्रिस्टल हर सूत्र इकाई में 5 जल अणुओं के कारण नीले होते हैं। गरम करने पर (शिक्षक प्रदर्शन) वे यह जल खोकर सफ़ेद हो जाते हैं; कुछ बूँद पानी डालें तो नीला रंग लौट आता है।",
  "t2.pop":"जिप्सम (CaSO₄·2H₂O) को 373 K तक गरम करने पर वह कुछ जल खोकर प्लास्टर ऑफ़ पेरिस (CaSO₄·½H₂O) बनता है। पानी मिलाने पर यह फिर कठोर जिप्सम बन जाता है: डॉक्टर इसे प्लास्टर पट्टी में प्रयोग करते हैं।",
  "t3":"पूछिए: इनमें से कौन से लवण साधारण नमक से बनते हैं, और कैसे? (Na⁠OH, Cl₂ और H₂ लवण जल के विद्युत अपघटन से; विरंजक चूर्ण Cl₂ से; खाने का सोडा Na⁠Cl, NH₃ और CO₂ से; धोने का सोडा खाने के सोडे को गरम करके।)",
  "t4":"क्रिस्टलन का जल क्रिस्टल की हर सूत्र इकाई में जल अणुओं की निश्चित संख्या है: CuSO₄·5H₂O, Na₂CO₃·10H₂O, CaSO₄·2H₂O। क्रिस्टल सूखे दिखते हैं, पर गरम करने पर जल निकल जाता है।",
  "t5":"लवणों के परिवार: एक जैसे धनात्मक या ऋणात्मक भाग वाले लवण एक परिवार में आते हैं (Na⁠Cl, Na₂SO₄ सोडियम लवण; Na⁠Cl, K⁠Cl क्लोराइड)। प्रबल अम्ल और प्रबल क्षारक का लवण उदासीन है (pH 7); धोने के सोडे का विलयन क्षारीय है (pH लगभग 11)।",
  "t6":"साधारण नमक समुद्री जल को लवण क्षेत्रों में वाष्पित करके और सेंधा नमक की खानों से मिलता है: भारत में गुजरात तट और साँभर झील से, अमेरिका में ईरी झील के नीचे की खानों और लुइज़ियाना के लवण गुंबदों से।",
  "c.brine":"लवण जल (Na⁠Cl + H₂O)","c.germs":"नष्ट रोगाणु: {k} %","c.hard":"कठोर जल → मृदु जल","c.blue":"नीले क्रिस्टल","c.white":"सफ़ेद चूर्ण + भाप","c.wet":"गीला प्लास्टर","c.set":"सख़्त जमा",
  "c.hyd":"क्रिस्टलन के जल वाले क्रिस्टल","c.mass":"{m} g {r} → {x} g {p}","c.wc":"क्रिस्टलन का जल: क्रिस्टल के द्रव्यमान का {w} %",
  "s1b":"{r} के मोल: n = {m} ÷ {M} = {n} मोल",
  "q1":"बोर्ड पर: {m} g {r} प्रयोग होता है: {e}। कितना {p} बनता है?",
  "q2":"{f} के द्रव्यमान का कितना प्रतिशत क्रिस्टलन का जल है?",
  "s2a":"जल: {n} × 18 = {w} u, सूत्र द्रव्यमान {M} u में",
  "q3":"केक में {m} g खाने का सोडा गरम होता है। कितनी कार्बन डाइऑक्साइड निकलती है?",
  "q4":"कौन सा लवण {u} प्रयोग होता है?",
  "uq.bleach":"पीने के पानी को रोगाणुमुक्त करने के लिए","uq.soda":"केक को मुलायम और स्पंजी बनाने के लिए","uq.wash":"पानी की स्थायी कठोरता हटाने के लिए","uq.pop":"टूटी हड्डी को जगह पर रखने के लिए","uq.naoh":"साबुन और कागज़ बनाने के लिए",
  "why.bleach":"यह क्लोरीन छोड़ता है, जो रोगाणु मारती है।","why.soda":"ऊष्मा से यह CO₂ के बुलबुले छोड़ता है।","why.wash":"इसके कार्बोनेट आयन कैल्शियम और मैग्नीशियम आयनों को हटाते हैं।","why.pop":"पानी के साथ यह कठोर जिप्सम बन जाता है।","why.naoh":"यह प्रबल क्षार है जो वसा को साबुन में बदलता है।",
  "s4b":"उत्तर: {n}",
  "q5":"क्लोर-क्षार संयंत्र में {m} kg नमक का लवण जल के रूप में विद्युत अपघटन होता है। कितनी क्लोरीन बनती है?"
 },
 te:{
   "sw.amtMm":"{x} మిల్లీమోల్‌లు","sw.amtMol":"{x} మోల్","sw.open_plant":"క్లోర్-ఆల్కలీ కర్మాగారం ఉప్పు నీటి గుండా విద్యుత్తును పంపుతుంది.","sw.open_tank":"తాగునీటిలోని సూక్ష్మక్రిములను చంపడానికి నీటి శుద్ధి కేంద్రాలు బ్లీచింగ్ పౌడర్ కలుపుతాయి.","sw.open_cake":"వంట సోడా ఓవెన్‌లో కేకును పొంగేలా చేస్తుంది.","sw.open_laundry":"కఠిన జలంలో సబ్బు పనిచేయడానికి చాకలి సోడా సహాయపడుతుంది.","sw.open_lab":"నీలి కాపర్ సల్ఫేట్ స్ఫటికాలను వేడిచేస్తారు (ఉపాధ్యాయుడి ప్రదర్శన మాత్రమే).","sw.open_cast":"ప్లాస్టర్ ఆఫ్ పారిస్ గట్టిపడి విరిగిన ఎముకకు కట్టు అవుతుంది.","sw.board":"బోర్డుపై: {n} తయారీకి {m} g {r} వేస్తారు.","sw.boardBlue":"బోర్డుపై: దాని నీటిని వెళ్లగొట్టడానికి {m} g {r} వేస్తారు.","sw.boardSoda":"బోర్డుపై: {m} g {r} వేసి వేడిచేస్తారు, కార్బన్ డయాక్సైడ్ వెలువడుతుంది.","sw.idea":"ఆమ్లం క్షారాన్ని కలిసినప్పుడు <b>లవణం</b> ఏర్పడుతుంది. సాధారణ ఉప్పు (సోడియం క్లోరైడ్) ఎన్నో ఉపయోగకరమైన లవణాలకు ప్రారంభ స్థానం. కొన్ని స్ఫటికాలు లోపల నీటిని బంధించి ఉంచుకుంటాయి: <b>స్ఫటిక జలం</b>.","sw.count1":"దీన్ని మోల్‌లలో లెక్కించు (మోల్ అంటే పెద్ద, స్థిర పొట్లం): {m} g ÷ మోల్‌కు {M} g = {n} {r}. సమీకరణం {e} ప్రకారం వీటిలో {k} నుంచి {pk} {p} వస్తుంది.","sw.countN":"దీన్ని మోల్‌లలో లెక్కించు (మోల్ అంటే పెద్ద, స్థిర పొట్లం): {m} g ÷ మోల్‌కు {M} g = {n} {r}. సమీకరణం {e} ప్రకారం వీటిలో {k} నుంచి {pk} {p} వస్తుంది.","sw.getMm":"కాబట్టి మనకు {n} మిల్లీమోల్‌లు × ఒక్కొక్కటి {M} mg = {mg} mg = <b>{g} g {p}</b> వస్తుంది.","sw.getMol":"కాబట్టి మనకు {n} మోల్ × మోల్‌కు {M} g = <b>{g} g {p}</b> వస్తుంది.","sw.water":"స్ఫటిక ద్రవ్యరాశిలో <b>{w}%</b> నీరు: {b} లో {a} నీటి అణువులు × 18.","sw.x_naoh":"క్లోరిన్, హైడ్రోజన్ వాయువులు కూడా ఏర్పడతాయి: కర్మాగారంలో మాత్రమే.","sw.x_bleach":"తాగునీటిలో కొలిచిన కొద్ది మొత్తాలు మాత్రమే కలుపుతారు.","sw.x_soda":"ఆ కార్బన్ డయాక్సైడ్ వాయువే కేకును పొంగించే బుడగలను చేస్తుంది.","sw.x_wash":"చాకలి సోడా ద్రావణం బలమైన క్షారం: దాన్ని చర్మానికి, కళ్లకు దూరంగా ఉంచు.","sw.x_blue":"నీలి స్ఫటికాలు తెల్లని పొడిగా మారతాయి; నీరు కలిపితే నీలి రంగు తిరిగి వస్తుంది.","sw.x_pop":"నీరు కలిపితే ఇది మళ్లీ గట్టి జిప్సంగా గట్టిపడుతుంది.","sw.try":"ప్రయత్నించు: వేరే ప్రక్రియను ఎంచుకుని, ఎంత ఉత్పన్నం వస్తుందో పోల్చు.",
  "name":"లవణాలు: సాధారణ ఉప్పు నుండి ప్లాస్టర్ ఆఫ్ పారిస్ వరకు","short":"Na⁠Cl → Na⁠OH · CaOCl₂ · NaHCO₃",
  "fsub":"సోడియం హైడ్రాక్సైడ్, బ్లీచింగ్ పౌడర్, వంట సోడా, చాకలి సోడాలకు సాధారణ ఉప్పే ముడి పదార్థం",
  "idea":"ఆమ్లం, క్షారం చర్య జరిపినప్పుడు లవణాలు ఏర్పడతాయి. సాధారణ ఉప్పు (Na⁠Cl) నుండి సోడియం హైడ్రాక్సైడ్, క్లోరిన్, బ్లీచింగ్ పౌడర్, వంట సోడా, చాకలి సోడా తయారవుతాయి. కొన్ని లవణాల స్ఫటికాల్లో నీరు ఉంటుంది: స్ఫటిక జలం.",
  "p.salt":"ప్రక్రియ","p.m":"ప్రారంభ పదార్థం ద్రవ్యరాశి",
  "ex.plant":"🏭 క్లోర్-ఆల్కలీ కర్మాగారం: ఉప్పు నీటి విద్యుద్విశ్లేషణ","ex.tank":"🚰 తాగునీటికి బ్లీచింగ్ పౌడర్","ex.cake":"🧁 వంట సోడా కేక్‌ను పొంగిస్తుంది","ex.laundry":"👕 బట్టలకు చాకలి సోడా","ex.lab":"🔬 నీలి స్ఫటికాలు తమ నీటిని కోల్పోతాయి","ex.cast":"🩹 విరిగిన ఎముకకు ప్లాస్టర్ ఆఫ్ పారిస్",
  "nm.naoh":"సోడియం హైడ్రాక్సైడ్","nm.bleach":"బ్లీచింగ్ పౌడర్","nm.soda":"వంట సోడా","nm.wash":"చాకలి సోడా","nm.blue":"కాపర్ సల్ఫేట్ (మైలుతుత్తం)","nm.pop":"ప్లాస్టర్ ఆఫ్ పారిస్",
  "use.naoh":"సబ్బు, కాగితం, వస్త్రాలు; Cl₂ తో పీవీసీ, క్రిమిసంహారకాలు; H₂ ఇంధనం","use.bleach":"తాగునీటి క్రిమిసంహారం; నూలు, కాగితం విరంజనం","use.soda":"బేకింగ్, యాంటాసిడ్లు, అగ్నిమాపక యంత్రాలు","use.wash":"నీటి కాఠిన్యం తొలగింపు; గాజు, సబ్బు, శుభ్రత","use.blue":"పొలాల్లో శిలీంధ్రనాశిని; పాఠశాల ప్రయోగశాల స్ఫటికాలు","use.pop":"ప్లాస్టర్ కట్లు, విగ్రహాలు, నున్నని గోడలు",
  "v.pr":"ఉత్పన్నం","v.in":"వాడిన {r}","v.out":"ఏర్పడిన {p}","v.use":"ఉపయోగాలు","v.w":"స్ఫటిక జలం",
  "t1":"{m} g {r} నుండి {x} g {p} వస్తుంది: {e}",
  "t2.naoh":"క్లోర్-ఆల్కలీ ప్రక్రియ: ఉప్పు నీటి గుండా విద్యుత్ పంపుతారు. ఆనోడ్ వద్ద క్లోరిన్ వాయువు, కాథోడ్ వద్ద హైడ్రోజన్ వాయువు, కాథోడ్ దగ్గర సోడియం హైడ్రాక్సైడ్ ద్రావణం ఏర్పడతాయి: క్లోర్ (క్లోరిన్) + ఆల్కలీ (Na⁠OH).",
  "t2.bleach":"పొడి తడి సున్నంపై క్లోరిన్ పంపి బ్లీచింగ్ పౌడర్ తయారు చేస్తారు. నీటి సరఫరా విభాగాలు తాగునీటిలోని క్రిములను చంపడానికి కొలిచిన కొద్ది మొత్తం కలుపుతాయి.",
  "t2.soda":"వంట సోడా (సోడియం హైడ్రోజన్ కార్బొనేట్) ను ఉప్పు, నీరు, CO₂, అమ్మోనియాల నుండి తయారు చేస్తారు. ఓవెన్‌లో వేడెక్కితే అది CO₂ విడుదల చేస్తుంది, ఆ వాయువు బుడగలు కేక్‌ను పొంగిస్తాయి. బేకింగ్ పౌడర్ = వంట సోడా + తేలికపాటి తినదగిన ఆమ్లం.",
  "t2.wash":"వంట సోడాను వేడి చేసి సోడియం కార్బొనేట్ పొంది, నీటి నుండి మళ్లీ స్ఫటికీకరిస్తే చాకలి సోడా వస్తుంది: Na₂CO₃·10H₂O. ఇది కాల్షియం, మెగ్నీషియంలను కార్బొనేట్లుగా తొలగించి కఠిన జలాన్ని మృదువుగా చేస్తుంది.",
  "t2.blue":"కాపర్ సల్ఫేట్ స్ఫటికాలు ప్రతి ఫార్ములా యూనిట్‌లోని 5 నీటి అణువుల వల్ల నీలంగా ఉంటాయి. వేడి చేస్తే (ఉపాధ్యాయ ప్రదర్శన) ఆ నీటిని కోల్పోయి తెల్లగా మారతాయి; కొన్ని చుక్కల నీరు వేస్తే నీలి రంగు తిరిగి వస్తుంది.",
  "t2.pop":"జిప్సం (CaSO₄·2H₂O) ను 373 K కు వేడి చేస్తే కొంత నీటిని కోల్పోయి ప్లాస్టర్ ఆఫ్ పారిస్ (CaSO₄·½H₂O) అవుతుంది. నీటితో కలిపితే మళ్లీ గట్టి జిప్సంగా గట్టిపడుతుంది: వైద్యులు కట్లకు దీన్ని వాడతారు.",
  "t3":"అడగండి: వీటిలో ఏ లవణాలు సాధారణ ఉప్పు నుండి వస్తాయి, ఎలా? (Na⁠OH, Cl₂, H₂ ఉప్పు నీటి విద్యుద్విశ్లేషణ ద్వారా; బ్లీచింగ్ పౌడర్ Cl₂ నుండి; వంట సోడా Na⁠Cl, NH₃, CO₂ నుండి; చాకలి సోడా వంట సోడాను వేడి చేసి.)",
  "t4":"స్ఫటిక జలం అంటే స్ఫటికంలోని ప్రతి ఫార్ములా యూనిట్‌లో ఉండే నిర్దిష్ట సంఖ్య నీటి అణువులు: CuSO₄·5H₂O, Na₂CO₃·10H₂O, CaSO₄·2H₂O. స్ఫటికాలు పొడిగా కనిపిస్తాయి, కానీ వేడి చేస్తే నీరు బయటకు వస్తుంది.",
  "t5":"లవణ కుటుంబాలు: ఒకే ధన లేదా ఋణ భాగం ఉన్న లవణాలు ఒకే కుటుంబం (Na⁠Cl, Na₂SO₄ సోడియం లవణాలు; Na⁠Cl, K⁠Cl క్లోరైడ్‌లు). బలమైన ఆమ్లం, బలమైన క్షారం లవణం తటస్థం (pH 7); చాకలి సోడా ద్రావణం క్షార స్వభావం (pH సుమారు 11).",
  "t6":"సాధారణ ఉప్పు సముద్రపు నీటిని ఉప్పు మడుల్లో ఆవిరి చేసి, రాతి ఉప్పు గనుల నుండి వస్తుంది: భారతదేశంలో గుజరాత్ తీరం, సాంభర్ సరస్సు నుండి; అమెరికాలో ఈరీ సరస్సు కింది గనులు, లూసియానా ఉప్పు గుమ్మటాల నుండి.",
  "c.brine":"ఉప్పు నీరు (Na⁠Cl + H₂O)","c.germs":"చనిపోయిన క్రిములు: {k} %","c.hard":"కఠిన జలం → మృదు జలం","c.blue":"నీలి స్ఫటికాలు","c.white":"తెల్లని పొడి + ఆవిరి","c.wet":"తడి ప్లాస్టర్","c.set":"గట్టిపడింది",
  "c.hyd":"స్ఫటిక జలం ఉన్న స్ఫటికాలు","c.mass":"{m} g {r} → {x} g {p}","c.wc":"స్ఫటిక జలం: స్ఫటిక ద్రవ్యరాశిలో {w} %",
  "s1b":"{r} మోల్‌లు: n = {m} ÷ {M} = {n} మోల్",
  "q1":"బోర్డుపై: {m} g {r} వాడతారు: {e}. ఎంత {p} ఏర్పడుతుంది?",
  "q2":"{f} ద్రవ్యరాశిలో ఎంత శాతం స్ఫటిక జలం?",
  "s2a":"నీరు: {n} × 18 = {w} u, ఫార్ములా ద్రవ్యరాశి {M} u లో",
  "q3":"కేక్‌లో {m} g వంట సోడా వేడెక్కుతుంది. ఎంత కార్బన్ డయాక్సైడ్ విడుదలవుతుంది?",
  "q4":"ఏ లవణాన్ని {u} వాడతారు?",
  "uq.bleach":"తాగునీటిని క్రిమిరహితం చేయడానికి","uq.soda":"కేకులు మెత్తగా, స్పాంజిలా కావడానికి","uq.wash":"నీటి శాశ్వత కాఠిన్యం తొలగించడానికి","uq.pop":"విరిగిన ఎముకను స్థానంలో ఉంచడానికి","uq.naoh":"సబ్బు, కాగితం తయారీకి",
  "why.bleach":"ఇది క్లోరిన్ విడుదల చేస్తుంది, అది క్రిములను చంపుతుంది.","why.soda":"వేడికి ఇది CO₂ బుడగలు విడుదల చేస్తుంది.","why.wash":"దీని కార్బొనేట్ అయాన్లు కాల్షియం, మెగ్నీషియం అయాన్లను తొలగిస్తాయి.","why.pop":"నీటితో కలిపితే గట్టి జిప్సంగా గట్టిపడుతుంది.","why.naoh":"ఇది కొవ్వులను సబ్బుగా మార్చే బలమైన క్షారం.",
  "s4b":"సమాధానం: {n}",
  "q5":"క్లోర్-ఆల్కలీ కర్మాగారంలో {m} kg ఉప్పును ఉప్పు నీటిగా విద్యుద్విశ్లేషణ చేస్తారు. ఎంత క్లోరిన్ ఏర్పడుతుంది?"
 },
 ta:{
   "sw.amtMm":"{x} மில்லிமோல்","sw.amtMol":"{x} மோல்","sw.open_plant":"குளோர்-ஆல்கலி ஆலை உப்பு நீரின் வழியே மின்சாரத்தைச் செலுத்துகிறது.","sw.open_tank":"குடிநீரில் உள்ள கிருமிகளைக் கொல்ல நீரேற்று நிலையங்கள் சலவைத்தூளைச் சேர்க்கின்றன.","sw.open_cake":"சமையல் சோடா அடுப்பில் கேக்கை உப்பச் செய்கிறது.","sw.open_laundry":"கடின நீரில் சோப்பு வேலை செய்ய சலவை சோடா உதவுகிறது.","sw.open_lab":"நீல தாமிர சல்பேட் படிகங்கள் சூடாக்கப்படுகின்றன (ஆசிரியர் செய்துகாட்டல் மட்டுமே).","sw.open_cast":"பாரிஸ் சாந்து இறுகி உடைந்த எலும்புக்குக் கட்டாக மாறுகிறது.","sw.board":"பலகையில்: {n} தயாரிக்க {m} g {r} சேர்க்கப்படுகிறது.","sw.boardBlue":"பலகையில்: அதன் நீரை வெளியேற்ற {m} g {r} சேர்க்கப்படுகிறது.","sw.boardSoda":"பலகையில்: {m} g {r} சேர்த்துச் சூடாக்கப்படுகிறது, கார்பன் டைஆக்சைடு வெளிவருகிறது.","sw.idea":"அமிலம் காரத்தைச் சந்திக்கும்போது <b>உப்பு</b> உருவாகிறது. சாதாரண உப்பு (சோடியம் குளோரைடு) பல பயனுள்ள உப்புகளுக்குத் தொடக்கப் புள்ளி. சில படிகங்கள் உள்ளே நீரைப் பூட்டி வைத்திருக்கின்றன: <b>படிக நீர்</b>.","sw.count1":"இதை மோலில் எண்ணு (மோல் என்பது பெரிய, நிலையான பொதி): {m} g ÷ மோலுக்கு {M} g = {n} {r}. சமன்பாடு {e} படி இவற்றில் {k} இலிருந்து {pk} {p} கிடைக்கிறது.","sw.countN":"இதை மோலில் எண்ணு (மோல் என்பது பெரிய, நிலையான பொதி): {m} g ÷ மோலுக்கு {M} g = {n} {r}. சமன்பாடு {e} படி இவற்றில் {k} இலிருந்து {pk} {p} கிடைக்கிறது.","sw.getMm":"எனவே நமக்கு {n} மில்லிமோல் × ஒவ்வொன்றும் {M} mg = {mg} mg = <b>{g} g {p}</b> கிடைக்கிறது.","sw.getMol":"எனவே நமக்கு {n} மோல் × மோலுக்கு {M} g = <b>{g} g {p}</b> கிடைக்கிறது.","sw.water":"படிகத்தின் நிறையில் <b>{w}%</b> நீர்: {b} இல் {a} நீர் மூலக்கூறுகள் × 18.","sw.x_naoh":"குளோரின், ஹைட்ரஜன் வாயுக்களும் உருவாகின்றன: ஆலையில் மட்டுமே.","sw.x_bleach":"குடிநீரில் அளந்த சிறிய அளவுகள் மட்டுமே சேர்க்கப்படுகின்றன.","sw.x_soda":"அந்தக் கார்பன் டைஆக்சைடு வாயுதான் கேக்கை உயர்த்தும் குமிழ்களை உருவாக்குகிறது.","sw.x_wash":"சலவை சோடா கரைசல் வலுவான காரத்தன்மை உடையது: அதைத் தோலிலும் கண்களிலும் படாமல் வை.","sw.x_blue":"நீலப் படிகங்கள் வெள்ளைத் தூளாக மாறுகின்றன; நீர் சேர்த்தால் நீல நிறம் திரும்புகிறது.","sw.x_pop":"நீர் சேர்த்தால் இது மீண்டும் கடினமான ஜிப்சமாக இறுகுகிறது.","sw.try":"செய்து பார்: வேறு செயல்முறையைத் தேர்ந்தெடுத்து, எவ்வளவு விளைபொருள் கிடைக்கிறது என்று ஒப்பிடு.",
  "name":"உப்புகள்: சாதாரண உப்பு முதல் பாரிஸ் சாந்து வரை","short":"Na⁠Cl → Na⁠OH · CaOCl₂ · NaHCO₃",
  "fsub":"சோடியம் ஹைட்ராக்சைடு, சலவைத்தூள், சமையல் சோடா, சலவை சோடா ஆகியவற்றுக்குச் சாதாரண உப்பே மூலப்பொருள்",
  "idea":"அமிலமும் காரமும் வினைபுரியும்போது உப்புகள் உருவாகின்றன. சாதாரண உப்பிலிருந்து (Na⁠Cl) சோடியம் ஹைட்ராக்சைடு, குளோரின், சலவைத்தூள், சமையல் சோடா, சலவை சோடா கிடைக்கின்றன. சில உப்புகளின் படிகங்களில் நீர் உள்ளது: படிக நீர்.",
  "p.salt":"செயல்முறை","p.m":"தொடக்கப் பொருளின் நிறை",
  "ex.plant":"🏭 குளோர்-ஆல்கலி ஆலை: உப்புக் கரைசலின் மின்னாற்பகுப்பு","ex.tank":"🚰 குடிநீருக்குச் சலவைத்தூள்","ex.cake":"🧁 சமையல் சோடா கேக்கை உப்பச் செய்கிறது","ex.laundry":"👕 துணிகளுக்குச் சலவை சோடா","ex.lab":"🔬 நீலப் படிகங்கள் தம் நீரை இழக்கின்றன","ex.cast":"🩹 உடைந்த எலும்புக்குப் பாரிஸ் சாந்து",
  "nm.naoh":"சோடியம் ஹைட்ராக்சைடு","nm.bleach":"சலவைத்தூள்","nm.soda":"சமையல் சோடா","nm.wash":"சலவை சோடா","nm.blue":"காப்பர் சல்பேட் (மயில்துத்தம்)","nm.pop":"பாரிஸ் சாந்து",
  "use.naoh":"சோப்பு, காகிதம், துணி; Cl₂ இலிருந்து பிவிசி, கிருமிநாசினி; H₂ எரிபொருள்","use.bleach":"குடிநீரைக் கிருமிநீக்கம் செய்தல்; பருத்தி, காகிதம் வெளுத்தல்","use.soda":"அடுமனை, அமில நீக்கி, தீயணைப்பான்","use.wash":"நீரின் கடினத்தன்மை நீக்கல்; கண்ணாடி, சோப்பு, சுத்தம்","use.blue":"வயல்களில் பூஞ்சைக்கொல்லி; பள்ளி ஆய்வகப் படிகங்கள்","use.pop":"எலும்புக் கட்டு, சிலைகள், வழுவழுப்பான சுவர்",
  "v.pr":"விளைபொருள்","v.in":"பயன்பட்ட {r}","v.out":"உருவான {p}","v.use":"பயன்கள்","v.w":"படிக நீர்",
  "t1":"{m} g {r} இலிருந்து {x} g {p} கிடைக்கிறது: {e}",
  "t2.naoh":"குளோர்-ஆல்கலி செயல்முறை: உப்புக் கரைசல் வழியாக மின்சாரம் செலுத்தப்படுகிறது. நேர்மின்முனையில் குளோரின் வாயு, எதிர்மின்முனையில் ஹைட்ரஜன் வாயு, எதிர்மின்முனை அருகே சோடியம் ஹைட்ராக்சைடு கரைசல் உருவாகின்றன: குளோர் (குளோரின்) + ஆல்கலி (Na⁠OH).",
  "t2.bleach":"உலர்ந்த நீற்றிய சுண்ணாம்பின் மேல் குளோரினைச் செலுத்திச் சலவைத்தூள் தயாரிக்கப்படுகிறது. குடிநீர் வாரியங்கள் கிருமிகளைக் கொல்ல அளந்த சிறிய அளவைச் சேர்க்கின்றன.",
  "t2.soda":"சமையல் சோடா (சோடியம் ஹைட்ரஜன் கார்பனேட்) உப்பு, நீர், CO₂, அம்மோனியா ஆகியவற்றிலிருந்து தயாரிக்கப்படுகிறது. அடுப்பில் சூடானால் CO₂ வெளியிடுகிறது; வாயுக் குமிழ்கள் கேக்கை உப்பச் செய்கின்றன. பேக்கிங் பவுடர் = சமையல் சோடா + மிதமான உண்ணத்தக்க அமிலம்.",
  "t2.wash":"சமையல் சோடாவைச் சூடாக்கிச் சோடியம் கார்பனேட் பெற்று, நீரில் மீண்டும் படிகமாக்கினால் சலவை சோடா: Na₂CO₃·10H₂O. இது கால்சியம், மெக்னீசியத்தைக் கார்பனேட்டுகளாக நீக்கிக் கடின நீரை மென்மையாக்குகிறது.",
  "t2.blue":"காப்பர் சல்பேட் படிகங்கள் ஒவ்வொரு வாய்ப்பாட்டு அலகிலும் உள்ள 5 நீர் மூலக்கூறுகளால் நீலமாக உள்ளன. சூடாக்கினால் (ஆசிரியர் செய்முறை) அந்த நீரை இழந்து வெண்மையாகின்றன; சில துளி நீர் சேர்த்தால் நீலம் திரும்புகிறது.",
  "t2.pop":"ஜிப்சம் (CaSO₄·2H₂O) 373 K க்குச் சூடாக்கப்பட்டால் சிறிது நீரை இழந்து பாரிஸ் சாந்து (CaSO₄·½H₂O) ஆகிறது. நீருடன் கலந்தால் மீண்டும் கடினமான ஜிப்சமாக இறுகுகிறது: மருத்துவர்கள் கட்டுகளுக்குப் பயன்படுத்துகிறார்கள்.",
  "t3":"கேளுங்கள்: இவற்றில் எந்த உப்புகள் சாதாரண உப்பிலிருந்து வருகின்றன, எப்படி? (Na⁠OH, Cl₂, H₂ உப்புக் கரைசலின் மின்னாற்பகுப்பால்; சலவைத்தூள் Cl₂ இலிருந்து; சமையல் சோடா Na⁠Cl, NH₃, CO₂ இலிருந்து; சலவை சோடா சமையல் சோடாவைச் சூடாக்கி.)",
  "t4":"படிக நீர் என்பது படிகத்தின் ஒவ்வொரு வாய்ப்பாட்டு அலகிலும் உள்ள நிலையான எண்ணிக்கை நீர் மூலக்கூறுகள்: CuSO₄·5H₂O, Na₂CO₃·10H₂O, CaSO₄·2H₂O. படிகங்கள் உலர்ந்தவை போலத் தெரிந்தாலும் சூடாக்கினால் நீர் வெளியேறுகிறது.",
  "t5":"உப்புக் குடும்பங்கள்: ஒரே நேர் அல்லது எதிர்ப் பகுதி உள்ள உப்புகள் ஒரே குடும்பம் (Na⁠Cl, Na₂SO₄ சோடியம் உப்புகள்; Na⁠Cl, K⁠Cl குளோரைடுகள்). வலிமையான அமிலம், வலிமையான காரத்தின் உப்பு நடுநிலை (pH 7); சலவை சோடா கரைசல் காரத்தன்மை (pH சுமார் 11).",
  "t6":"சாதாரண உப்பு கடல்நீரை உப்பளங்களில் ஆவியாக்கியும் பாறை உப்புச் சுரங்கங்களிலிருந்தும் கிடைக்கிறது: இந்தியாவில் குஜராத் கடற்கரை, சாம்பார் ஏரி; அமெரிக்காவில் ஈரி ஏரியின் கீழுள்ள சுரங்கங்கள், லூசியானா உப்புக் குவிமாடங்கள்.",
  "c.brine":"உப்புக் கரைசல் (Na⁠Cl + H₂O)","c.germs":"அழிந்த கிருமிகள்: {k} %","c.hard":"கடின நீர் → மென்னீர்","c.blue":"நீலப் படிகங்கள்","c.white":"வெள்ளைத் தூள் + நீராவி","c.wet":"ஈரச் சாந்து","c.set":"இறுகிவிட்டது",
  "c.hyd":"படிக நீருள்ள படிகங்கள்","c.mass":"{m} g {r} → {x} g {p}","c.wc":"படிக நீர்: படிக நிறையில் {w} %",
  "s1b":"{r} மோல்கள்: n = {m} ÷ {M} = {n} மோல்",
  "q1":"பலகையில்: {m} g {r} பயன்படுகிறது: {e}. எவ்வளவு {p} உருவாகிறது?",
  "q2":"{f} இன் நிறையில் எத்தனை சதவீதம் படிக நீர்?",
  "s2a":"நீர்: {n} × 18 = {w} u, வாய்ப்பாட்டு நிறை {M} u இல்",
  "q3":"கேக்கில் {m} g சமையல் சோடா சூடாகிறது. எவ்வளவு கார்பன் டைஆக்சைடு வெளியேறும்?",
  "q4":"எந்த உப்பு {u} பயன்படுகிறது?",
  "uq.bleach":"குடிநீரைக் கிருமிநீக்கம் செய்ய","uq.soda":"கேக்கை மென்மையாக, பஞ்சு போலாக்க","uq.wash":"நீரின் நிலையான கடினத்தன்மையை நீக்க","uq.pop":"உடைந்த எலும்பை இடத்தில் வைக்க","uq.naoh":"சோப்பு, காகிதம் தயாரிக்க",
  "why.bleach":"இது குளோரினை வெளியிடுகிறது; குளோரின் கிருமிகளைக் கொல்கிறது.","why.soda":"வெப்பத்தால் இது CO₂ குமிழ்களை வெளியிடுகிறது.","why.wash":"இதன் கார்பனேட் அயனிகள் கால்சியம், மெக்னீசியம் அயனிகளை நீக்குகின்றன.","why.pop":"நீருடன் கலந்தால் கடினமான ஜிப்சமாக இறுகுகிறது.","why.naoh":"கொழுப்பைச் சோப்பாக மாற்றும் வலிமையான காரம் இது.",
  "s4b":"விடை: {n}",
  "q5":"குளோர்-ஆல்கலி ஆலையில் {m} kg உப்பு கரைசலாக மின்னாற்பகுக்கப்படுகிறது. எவ்வளவு குளோரின் உருவாகிறது?"
 },
 kn:{
   "sw.amtMm":"{x} ಮಿಲಿಮೋಲ್","sw.amtMol":"{x} ಮೋಲ್","sw.open_plant":"ಕ್ಲೋರ್-ಆಲ್ಕಲಿ ಕಾರ್ಖಾನೆ ಉಪ್ಪು ನೀರಿನ ಮೂಲಕ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ.","sw.open_tank":"ಕುಡಿಯುವ ನೀರಿನ ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲಲು ಜಲ ಘಟಕಗಳು ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ ಸೇರಿಸುತ್ತವೆ.","sw.open_cake":"ಅಡುಗೆ ಸೋಡಾ ಒಲೆಯಲ್ಲಿ ಕೇಕ್ ಉಬ್ಬುವಂತೆ ಮಾಡುತ್ತದೆ.","sw.open_laundry":"ಗಡಸು ನೀರಿನಲ್ಲಿ ಸಾಬೂನು ಕೆಲಸ ಮಾಡಲು ಬಟ್ಟೆ ಸೋಡಾ ನೆರವಾಗುತ್ತದೆ.","sw.open_lab":"ನೀಲಿ ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಹರಳುಗಳನ್ನು ಕಾಯಿಸಲಾಗುತ್ತದೆ (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ).","sw.open_cast":"ಪ್ಲಾಸ್ಟರ್ ಆಫ್ ಪ್ಯಾರಿಸ್ ಗಟ್ಟಿಯಾಗಿ ಮುರಿದ ಮೂಳೆಗೆ ಪಟ್ಟಿಯಾಗುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: {n} ತಯಾರಿಸಲು {m} g {r} ಹಾಕಲಾಗುತ್ತದೆ.","sw.boardBlue":"ಫಲಕದಲ್ಲಿ: ಅದರ ನೀರನ್ನು ಹೊರಹಾಕಲು {m} g {r} ಹಾಕಲಾಗುತ್ತದೆ.","sw.boardSoda":"ಫಲಕದಲ್ಲಿ: {m} g {r} ಹಾಕಿ ಕಾಯಿಸಲಾಗುತ್ತದೆ, ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಹೊರಬರುತ್ತದೆ.","sw.idea":"ಆಮ್ಲ ಪ್ರತ್ಯಾಮ್ಲವನ್ನು ಸೇರಿದಾಗ <b>ಲವಣ</b> ಉಂಟಾಗುತ್ತದೆ. ಸಾಮಾನ್ಯ ಉಪ್ಪು (ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್) ಅನೇಕ ಉಪಯುಕ್ತ ಲವಣಗಳಿಗೆ ಆರಂಭ ಬಿಂದು. ಕೆಲವು ಹರಳುಗಳು ಒಳಗೆ ನೀರನ್ನು ಬಂಧಿಸಿಟ್ಟುಕೊಳ್ಳುತ್ತವೆ: <b>ಸ್ಫಟಿಕೀಕರಣ ಜಲ</b>.","sw.count1":"ಇದನ್ನು ಮೋಲ್‌ಗಳಲ್ಲಿ ಎಣಿಸು (ಮೋಲ್ ಎಂದರೆ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ): {m} g ÷ ಮೋಲ್‌ಗೆ {M} g = {n} {r}. ಸಮೀಕರಣ {e} ಪ್ರಕಾರ ಇವುಗಳಲ್ಲಿ {k} ರಿಂದ {pk} {p} ಸಿಗುತ್ತದೆ.","sw.countN":"ಇದನ್ನು ಮೋಲ್‌ಗಳಲ್ಲಿ ಎಣಿಸು (ಮೋಲ್ ಎಂದರೆ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ): {m} g ÷ ಮೋಲ್‌ಗೆ {M} g = {n} {r}. ಸಮೀಕರಣ {e} ಪ್ರಕಾರ ಇವುಗಳಲ್ಲಿ {k} ರಿಂದ {pk} {p} ಸಿಗುತ್ತದೆ.","sw.getMm":"ಆದ್ದರಿಂದ ನಮಗೆ {n} ಮಿಲಿಮೋಲ್ × ಪ್ರತಿಯೊಂದೂ {M} mg = {mg} mg = <b>{g} g {p}</b> ಸಿಗುತ್ತದೆ.","sw.getMol":"ಆದ್ದರಿಂದ ನಮಗೆ {n} ಮೋಲ್ × ಮೋಲ್‌ಗೆ {M} g = <b>{g} g {p}</b> ಸಿಗುತ್ತದೆ.","sw.water":"ಹರಳಿನ ದ್ರವ್ಯರಾಶಿಯ <b>{w}%</b> ನೀರು: {b} ರಲ್ಲಿ {a} ನೀರಿನ ಅಣುಗಳು × 18.","sw.x_naoh":"ಕ್ಲೋರಿನ್ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಅನಿಲಗಳೂ ಉಂಟಾಗುತ್ತವೆ: ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಮಾತ್ರ.","sw.x_bleach":"ಕುಡಿಯುವ ನೀರಿಗೆ ಅಳೆದ ಸಣ್ಣ ಪ್ರಮಾಣ ಮಾತ್ರ ಸೇರಿಸಲಾಗುತ್ತದೆ.","sw.x_soda":"ಆ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲವೇ ಕೇಕ್ ಅನ್ನು ಉಬ್ಬಿಸುವ ಗುಳ್ಳೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.","sw.x_wash":"ಬಟ್ಟೆ ಸೋಡಾ ದ್ರಾವಣ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲೀಯ: ಅದನ್ನು ಚರ್ಮ ಮತ್ತು ಕಣ್ಣುಗಳಿಂದ ದೂರವಿಡು.","sw.x_blue":"ನೀಲಿ ಹರಳುಗಳು ಬಿಳಿ ಪುಡಿಯಾಗುತ್ತವೆ; ನೀರು ಸೇರಿಸಿದರೆ ನೀಲಿ ಬಣ್ಣ ಮರಳುತ್ತದೆ.","sw.x_pop":"ನೀರು ಸೇರಿಸಿದರೆ ಇದು ಮತ್ತೆ ಗಟ್ಟಿ ಜಿಪ್ಸಮ್ ಆಗುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ಪ್ರಕ್ರಿಯೆ ಆರಿಸಿ, ಎಷ್ಟು ಉತ್ಪನ್ನ ಸಿಗುತ್ತದೆ ಎಂದು ಹೋಲಿಸು.",
  "name":"ಲವಣಗಳು: ಅಡುಗೆ ಉಪ್ಪಿನಿಂದ ಪ್ಯಾರಿಸ್ ಪ್ಲಾಸ್ಟರ್ ವರೆಗೆ","short":"Na⁠Cl → Na⁠OH · CaOCl₂ · NaHCO₃",
  "fsub":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್, ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ, ಅಡುಗೆ ಸೋಡಾ, ಬಟ್ಟೆ ಸೋಡಾಗಳಿಗೆ ಅಡುಗೆ ಉಪ್ಪೇ ಕಚ್ಚಾ ವಸ್ತು",
  "idea":"ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಕ್ರಿಯೆ ನಡೆಸಿದಾಗ ಲವಣಗಳು ಉಂಟಾಗುತ್ತವೆ. ಅಡುಗೆ ಉಪ್ಪಿನಿಂದ (Na⁠Cl) ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್, ಕ್ಲೋರಿನ್, ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ, ಅಡುಗೆ ಸೋಡಾ ಮತ್ತು ಬಟ್ಟೆ ಸೋಡಾ ತಯಾರಾಗುತ್ತವೆ. ಕೆಲವು ಲವಣಗಳ ಹರಳುಗಳಲ್ಲಿ ನೀರಿರುತ್ತದೆ: ಸ್ಫಟಿಕೀಕರಣ ಜಲ.",
  "p.salt":"ಪ್ರಕ್ರಿಯೆ","p.m":"ಆರಂಭಿಕ ವಸ್ತುವಿನ ರಾಶಿ",
  "ex.plant":"🏭 ಕ್ಲೋರ್-ಆಲ್ಕಲಿ ಘಟಕ: ಉಪ್ಪು ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ","ex.tank":"🚰 ಕುಡಿಯುವ ನೀರಿಗೆ ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ","ex.cake":"🧁 ಅಡುಗೆ ಸೋಡಾ ಕೇಕ್ ಉಬ್ಬಿಸುತ್ತದೆ","ex.laundry":"👕 ಬಟ್ಟೆಗಳಿಗೆ ಬಟ್ಟೆ ಸೋಡಾ","ex.lab":"🔬 ನೀಲಿ ಹರಳುಗಳು ತಮ್ಮ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ","ex.cast":"🩹 ಮುರಿದ ಮೂಳೆಗೆ ಪ್ಯಾರಿಸ್ ಪ್ಲಾಸ್ಟರ್",
  "nm.naoh":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","nm.bleach":"ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ","nm.soda":"ಅಡುಗೆ ಸೋಡಾ","nm.wash":"ಬಟ್ಟೆ ಸೋಡಾ","nm.blue":"ಕಾಪರ್ ಸಲ್ಫೇಟ್ (ಮೈಲುತುತ್ತ)","nm.pop":"ಪ್ಯಾರಿಸ್ ಪ್ಲಾಸ್ಟರ್",
  "use.naoh":"ಸಾಬೂನು, ಕಾಗದ, ಬಟ್ಟೆ; Cl₂ ನಿಂದ ಪಿವಿಸಿ, ಸೋಂಕುನಾಶಕ; H₂ ಇಂಧನ","use.bleach":"ಕುಡಿಯುವ ನೀರಿನ ಸೋಂಕು ನಿವಾರಣೆ; ಹತ್ತಿ, ಕಾಗದ ಬಿಳುಪು","use.soda":"ಬೇಕಿಂಗ್, ಆಂಟಾಸಿಡ್, ಅಗ್ನಿಶಾಮಕ","use.wash":"ನೀರಿನ ಗಡಸುತನ ನಿವಾರಣೆ; ಗಾಜು, ಸಾಬೂನು, ಸ್ವಚ್ಛತೆ","use.blue":"ಹೊಲಗಳಲ್ಲಿ ಶಿಲೀಂಧ್ರನಾಶಕ; ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಹರಳುಗಳು","use.pop":"ಪ್ಲಾಸ್ಟರ್ ಪಟ್ಟಿ, ಮೂರ್ತಿಗಳು, ನಯವಾದ ಗೋಡೆ",
  "v.pr":"ಉತ್ಪನ್ನ","v.in":"ಬಳಸಿದ {r}","v.out":"ಉಂಟಾದ {p}","v.use":"ಉಪಯೋಗಗಳು","v.w":"ಸ್ಫಟಿಕೀಕರಣ ಜಲ",
  "t1":"{m} g {r} ಯಿಂದ {x} g {p} ಸಿಗುತ್ತದೆ: {e}",
  "t2.naoh":"ಕ್ಲೋರ್-ಆಲ್ಕಲಿ ಪ್ರಕ್ರಿಯೆ: ಉಪ್ಪು ನೀರಿನ ಮೂಲಕ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತಾರೆ. ಆನೋಡ್‌ನಲ್ಲಿ ಕ್ಲೋರಿನ್ ಅನಿಲ, ಕ್ಯಾಥೋಡ್‌ನಲ್ಲಿ ಜಲಜನಕ ಅನಿಲ, ಕ್ಯಾಥೋಡ್ ಬಳಿ ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ದ್ರಾವಣ ಉಂಟಾಗುತ್ತವೆ: ಕ್ಲೋರ್ (ಕ್ಲೋರಿನ್) + ಆಲ್ಕಲಿ (Na⁠OH).",
  "t2.bleach":"ಒಣ ಅರಳಿದ ಸುಣ್ಣದ ಮೇಲೆ ಕ್ಲೋರಿನ್ ಹಾಯಿಸಿ ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ ತಯಾರಿಸುತ್ತಾರೆ. ನೀರು ಸರಬರಾಜು ಮಂಡಳಿಗಳು ಕುಡಿಯುವ ನೀರಿನ ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲಲು ಅಳತೆ ಮಾಡಿದ ಸ್ವಲ್ಪ ಪ್ರಮಾಣ ಸೇರಿಸುತ್ತವೆ.",
  "t2.soda":"ಅಡುಗೆ ಸೋಡಾ (ಸೋಡಿಯಂ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್) ಉಪ್ಪು, ನೀರು, CO₂ ಮತ್ತು ಅಮೋನಿಯಾದಿಂದ ತಯಾರಾಗುತ್ತದೆ. ಒಲೆಯಲ್ಲಿ ಬಿಸಿಯಾದಾಗ CO₂ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಅನಿಲದ ಗುಳ್ಳೆಗಳು ಕೇಕ್ ಉಬ್ಬಿಸುತ್ತವೆ. ಬೇಕಿಂಗ್ ಪೌಡರ್ = ಅಡುಗೆ ಸೋಡಾ + ಸೌಮ್ಯ ತಿನ್ನಬಹುದಾದ ಆಮ್ಲ.",
  "t2.wash":"ಅಡುಗೆ ಸೋಡಾ ಕಾಯಿಸಿ ಸೋಡಿಯಂ ಕಾರ್ಬೊನೇಟ್ ಪಡೆದು, ನೀರಿನಿಂದ ಮರುಸ್ಫಟಿಕೀಕರಿಸಿದರೆ ಬಟ್ಟೆ ಸೋಡಾ: Na₂CO₃·10H₂O. ಇದು ಕ್ಯಾಲ್ಸಿಯಂ, ಮೆಗ್ನೀಸಿಯಂಗಳನ್ನು ಕಾರ್ಬೊನೇಟ್‌ಗಳಾಗಿ ತೆಗೆದು ಗಡಸು ನೀರನ್ನು ಮೃದುಗೊಳಿಸುತ್ತದೆ.",
  "t2.blue":"ಕಾಪರ್ ಸಲ್ಫೇಟ್ ಹರಳುಗಳು ಪ್ರತಿ ಸೂತ್ರ ಘಟಕದಲ್ಲಿನ 5 ನೀರಿನ ಅಣುಗಳಿಂದ ನೀಲಿಯಾಗಿವೆ. ಕಾಯಿಸಿದಾಗ (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ) ಆ ನೀರು ಕಳೆದುಕೊಂಡು ಬಿಳಿಯಾಗುತ್ತವೆ; ಕೆಲವು ಹನಿ ನೀರು ಹಾಕಿದರೆ ನೀಲಿ ಮರಳುತ್ತದೆ.",
  "t2.pop":"ಜಿಪ್ಸಮ್ (CaSO₄·2H₂O) ಅನ್ನು 373 K ಗೆ ಕಾಯಿಸಿದರೆ ಸ್ವಲ್ಪ ನೀರು ಕಳೆದುಕೊಂಡು ಪ್ಯಾರಿಸ್ ಪ್ಲಾಸ್ಟರ್ (CaSO₄·½H₂O) ಆಗುತ್ತದೆ. ನೀರಿನೊಂದಿಗೆ ಬೆರೆಸಿದರೆ ಮತ್ತೆ ಗಟ್ಟಿ ಜಿಪ್ಸಮ್ ಆಗುತ್ತದೆ: ವೈದ್ಯರು ಪಟ್ಟಿಗಳಿಗೆ ಬಳಸುತ್ತಾರೆ.",
  "t3":"ಕೇಳಿ: ಇವುಗಳಲ್ಲಿ ಯಾವ ಲವಣಗಳು ಅಡುಗೆ ಉಪ್ಪಿನಿಂದ ಬರುತ್ತವೆ, ಹೇಗೆ? (Na⁠OH, Cl₂, H₂ ಉಪ್ಪು ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ; ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ Cl₂ ನಿಂದ; ಅಡುಗೆ ಸೋಡಾ Na⁠Cl, NH₃, CO₂ ನಿಂದ; ಬಟ್ಟೆ ಸೋಡಾ ಅಡುಗೆ ಸೋಡಾ ಕಾಯಿಸಿ.)",
  "t4":"ಸ್ಫಟಿಕೀಕರಣ ಜಲ ಎಂದರೆ ಹರಳಿನ ಪ್ರತಿ ಸೂತ್ರ ಘಟಕದಲ್ಲಿರುವ ನಿಶ್ಚಿತ ಸಂಖ್ಯೆಯ ನೀರಿನ ಅಣುಗಳು: CuSO₄·5H₂O, Na₂CO₃·10H₂O, CaSO₄·2H₂O. ಹರಳುಗಳು ಒಣಗಿದಂತೆ ಕಂಡರೂ ಕಾಯಿಸಿದರೆ ನೀರು ಹೊರಬರುತ್ತದೆ.",
  "t5":"ಲವಣಗಳ ಕುಟುಂಬಗಳು: ಒಂದೇ ಧನ ಅಥವಾ ಋಣ ಭಾಗದ ಲವಣಗಳು ಒಂದೇ ಕುಟುಂಬ (Na⁠Cl, Na₂SO₄ ಸೋಡಿಯಂ ಲವಣಗಳು; Na⁠Cl, K⁠Cl ಕ್ಲೋರೈಡ್‌ಗಳು). ಪ್ರಬಲ ಆಮ್ಲ ಮತ್ತು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲದ ಲವಣ ತಟಸ್ಥ (pH 7); ಬಟ್ಟೆ ಸೋಡಾ ದ್ರಾವಣ ಪ್ರತ್ಯಾಮ್ಲೀಯ (pH ಸುಮಾರು 11).",
  "t6":"ಅಡುಗೆ ಉಪ್ಪು ಸಮುದ್ರ ನೀರನ್ನು ಉಪ್ಪಿನ ಮಡಿಗಳಲ್ಲಿ ಆವಿಯಾಗಿಸಿ ಮತ್ತು ಕಲ್ಲುಪ್ಪಿನ ಗಣಿಗಳಿಂದ ಸಿಗುತ್ತದೆ: ಭಾರತದಲ್ಲಿ ಗುಜರಾತ್ ಕರಾವಳಿ, ಸಾಂಭರ್ ಸರೋವರ; ಅಮೆರಿಕದಲ್ಲಿ ಈರಿ ಸರೋವರದ ಕೆಳಗಿನ ಗಣಿಗಳು, ಲೂಯಿಸಿಯಾನದ ಉಪ್ಪಿನ ಗುಮ್ಮಟಗಳು.",
  "c.brine":"ಉಪ್ಪು ನೀರು (Na⁠Cl + H₂O)","c.germs":"ನಾಶವಾದ ರೋಗಾಣುಗಳು: {k} %","c.hard":"ಗಡಸು ನೀರು → ಮೃದು ನೀರು","c.blue":"ನೀಲಿ ಹರಳುಗಳು","c.white":"ಬಿಳಿ ಪುಡಿ + ಹಬೆ","c.wet":"ಹಸಿ ಪ್ಲಾಸ್ಟರ್","c.set":"ಗಟ್ಟಿಯಾಗಿದೆ",
  "c.hyd":"ಸ್ಫಟಿಕೀಕರಣ ಜಲವಿರುವ ಹರಳುಗಳು","c.mass":"{m} g {r} → {x} g {p}","c.wc":"ಸ್ಫಟಿಕೀಕರಣ ಜಲ: ಹರಳಿನ ರಾಶಿಯ {w} %",
  "s1b":"{r} ಮೋಲ್‌ಗಳು: n = {m} ÷ {M} = {n} ಮೋಲ್",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {r} ಬಳಸಲಾಗುತ್ತದೆ: {e}. ಎಷ್ಟು {p} ಉಂಟಾಗುತ್ತದೆ?",
  "q2":"{f} ರಾಶಿಯ ಎಷ್ಟು ಶೇಕಡಾ ಸ್ಫಟಿಕೀಕರಣ ಜಲ?",
  "s2a":"ನೀರು: {n} × 18 = {w} u, ಸೂತ್ರ ರಾಶಿ {M} u ನಲ್ಲಿ",
  "q3":"ಕೇಕ್‌ನಲ್ಲಿ {m} g ಅಡುಗೆ ಸೋಡಾ ಬಿಸಿಯಾಗುತ್ತದೆ. ಎಷ್ಟು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಹೊರಬರುತ್ತದೆ?",
  "q4":"ಯಾವ ಲವಣವನ್ನು {u} ಬಳಸುತ್ತಾರೆ?",
  "uq.bleach":"ಕುಡಿಯುವ ನೀರಿನ ಸೋಂಕು ನಿವಾರಿಸಲು","uq.soda":"ಕೇಕ್ ಮೃದು, ಸ್ಪಂಜಿನಂತಾಗಲು","uq.wash":"ನೀರಿನ ಶಾಶ್ವತ ಗಡಸುತನ ತೆಗೆಯಲು","uq.pop":"ಮುರಿದ ಮೂಳೆಯನ್ನು ಸ್ಥಳದಲ್ಲಿ ಹಿಡಿಯಲು","uq.naoh":"ಸಾಬೂನು ಮತ್ತು ಕಾಗದ ತಯಾರಿಸಲು",
  "why.bleach":"ಇದು ಕ್ಲೋರಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಅದು ರೋಗಾಣುಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ.","why.soda":"ಶಾಖದಿಂದ ಇದು CO₂ ಗುಳ್ಳೆಗಳನ್ನು ಬಿಡುತ್ತದೆ.","why.wash":"ಇದರ ಕಾರ್ಬೊನೇಟ್ ಅಯಾನುಗಳು ಕ್ಯಾಲ್ಸಿಯಂ, ಮೆಗ್ನೀಸಿಯಂ ಅಯಾನುಗಳನ್ನು ತೆಗೆಯುತ್ತವೆ.","why.pop":"ನೀರಿನೊಂದಿಗೆ ಬೆರೆಸಿದರೆ ಗಟ್ಟಿ ಜಿಪ್ಸಮ್ ಆಗುತ್ತದೆ.","why.naoh":"ಕೊಬ್ಬನ್ನು ಸಾಬೂನಾಗಿಸುವ ಪ್ರಬಲ ಕ್ಷಾರ ಇದು.",
  "s4b":"ಉತ್ತರ: {n}",
  "q5":"ಕ್ಲೋರ್-ಆಲ್ಕಲಿ ಘಟಕದಲ್ಲಿ {m} kg ಉಪ್ಪನ್ನು ಉಪ್ಪು ನೀರಾಗಿ ವಿದ್ಯುದ್ವಿಭಜಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ಕ್ಲೋರಿನ್ ಉಂಟಾಗುತ್ತದೆ?"
 }
},
kw:{
  en:{rb:[],law:["common salt","chlor-alkali","chlor alkali","bleaching powder","washing soda","plaster of paris","water of crystallisation","water of crystallization","gypsum","blue vitriol"],
    ex:{plant:["chlor-alkali","chlor alkali"],tank:["water tank","bleaching powder"],cake:["cake","baking soda"],laundry:["laundry","washing soda"],lab:["blue copper sulphate","copper sulphate crystals","blue vitriol","copper sulfate crystals"],cast:["broken arm","broken bone","plaster of paris"]},
    param:{m:["mass"]}},
  es:{rb:["sal común","polvo blanqueador","yeso de parís","agua de cristalización"],law:["sal común","cloro-álcali","sosa de lavar","bicarbonato"],
    ex:{plant:["cloro-álcali","salmuera"],tank:["tanque de agua","polvo blanqueador"],cake:["pastel","bizcocho"],laundry:["sosa de lavar"],lab:["vitriolo azul","sulfato de cobre"],cast:["yeso de parís","fractura","hueso roto"]},
    param:{}},
  hi:{rb:["क्लोर-क्षार","विरंजक चूर्ण","प्लास्टर ऑफ़ पेरिस","प्लास्टर ऑफ पेरिस","क्रिस्टलन का जल","धोने का सोडा"],law:["साधारण नमक","खाने का सोडा","जिप्सम"],
    ex:{plant:["क्लोर-क्षार","लवण जल"],tank:["पानी की टंकी","विरंजक चूर्ण"],cake:["केक","खाने का सोडा"],laundry:["धोने का सोडा"],lab:["नीला थोथा","कॉपर सल्फेट क्रिस्टल"],cast:["प्लास्टर ऑफ़ पेरिस","प्लास्टर ऑफ पेरिस","टूटी हड्डी"]},
    param:{}},
  te:{rb:["క్లోర్-ఆల్కలీ","బ్లీచింగ్ పౌడర్","ప్లాస్టర్ ఆఫ్ పారిస్","స్ఫటిక జలం","చాకలి సోడా"],law:["సాధారణ ఉప్పు","వంట సోడా","జిప్సం"],
    ex:{plant:["క్లోర్-ఆల్కలీ","ఉప్పు నీటి"],tank:["నీటి ట్యాంక్","బ్లీచింగ్ పౌడర్"],cake:["కేక్","వంట సోడా"],laundry:["చాకలి సోడా"],lab:["మైలుతుత్త","కాపర్ సల్ఫేట్ స్ఫటిక"],cast:["ప్లాస్టర్ ఆఫ్ పారిస్","విరిగిన ఎముక","విరిగిన చేతి"]},
    param:{}},
  ta:{rb:["குளோர்-ஆல்கலி","சலவைத்தூள்","பாரிஸ் சாந்து","படிக நீர்","சலவை சோடா"],law:["சாதாரண உப்பு","சமையல் சோடா","ஜிப்சம்"],
    ex:{plant:["குளோர்-ஆல்கலி","உப்புக் கரைசல்"],tank:["நீர்த் தொட்டி","சலவைத்தூள்"],cake:["கேக்","சமையல் சோடா"],laundry:["சலவை சோடா"],lab:["மயில்துத்த","காப்பர் சல்பேட் படிக"],cast:["பாரிஸ் சாந்து","உடைந்த எலும்பு"]},
    param:{}},
  kn:{rb:["ಕ್ಲೋರ್-ಆಲ್ಕಲಿ","ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ","ಪ್ಯಾರಿಸ್ ಪ್ಲಾಸ್ಟರ್","ಸ್ಫಟಿಕೀಕರಣ ಜಲ","ಬಟ್ಟೆ ಸೋಡಾ"],law:["ಅಡುಗೆ ಉಪ್ಪು","ಅಡುಗೆ ಸೋಡಾ","ಜಿಪ್ಸಮ್"],
    ex:{plant:["ಕ್ಲೋರ್-ಆಲ್ಕಲಿ","ಉಪ್ಪು ನೀರ"],tank:["ನೀರಿನ ಟ್ಯಾಂಕ್","ಬ್ಲೀಚಿಂಗ್ ಪುಡಿ"],cake:["ಕೇಕ್","ಅಡುಗೆ ಸೋಡಾ"],laundry:["ಬಟ್ಟೆ ಸೋಡಾ"],lab:["ಮೈಲುತುತ್ತ","ಕಾಪರ್ ಸಲ್ಫೇಟ್ ಹರಳ"],cast:["ಪ್ಯಾರಿಸ್ ಪ್ಲಾಸ್ಟರ್","ಮುರಿದ ಮೂಳೆ"]},
    param:{}}
}
}));
})(window.TB);
