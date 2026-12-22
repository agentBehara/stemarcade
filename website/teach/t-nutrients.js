// Nutrients, Food Tests & the Balanced Plate — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint,exT}=TB;
const ID='nutrients', tx=TB.tr(ID);
const VIEW=['🍽️','🧪','🩺'];                    // balanced plate / food tests (teacher demo) / deficiency diseases
const FOOD={thali:['🍚','🍛','🥗','🫓','🥛'],millet:['🫓','🥘','🥬','🥛'],lunchbox:['🥪','🍎','🥛','🥕'],snack:['🍟','🥤','🍫'],lab:['🥔','🥚','🥜'],clinic:['🍊','🥛','🧂','🥬']};
const DEF=['vc','vd','io','fe','va'];
const kc=()=>tx('u.kcal');
function en(p){ const e=4*p.cb+4*p.pr+9*p.ft; return {e,kj:e*4.2,pc:400*p.cb/e,pp:400*p.pr/e,pf:900*p.ft/e}; }
function verdict(r){ return r.pf>35?'fat':r.pp<10?'pro':r.pc>65?'carb':'ok'; }
TB.topic({
id:ID, subj:'bio', ord:2, short:'E = 4C + 4P + 9F',
hint:[],
route:[{kw:'nu',s:6}],
formula:'E = 4C + 4P + 9F  (kcal; 1 kcal ≈ 4.2 kJ)',
params:{ cb:{l:'p.cb',u:'g',min:5,max:150,step:1}, pr:{l:'p.pr',u:'g',min:1,max:60,step:1}, ft:{l:'p.ft',u:'g',min:1,max:50,step:1}, view:{l:'p.view',choice:VIEW} },
examples:[
  {id:'thali',set:{cb:85,pr:18,ft:12,view:VIEW[0]}},
  {id:'millet',set:{cb:75,pr:14,ft:10,view:VIEW[0]}},
  {id:'lunchbox',set:{cb:70,pr:22,ft:15,view:VIEW[0]}},
  {id:'snack',set:{cb:95,pr:4,ft:20,view:VIEW[0]}},
  {id:'lab',set:{cb:40,pr:10,ft:8,view:VIEW[1]}},
  {id:'clinic',set:{cb:60,pr:8,ft:5,view:VIEW[2]}}
],
calc(p){ const r=en(p); r.v=verdict(r); return r; },
vals(p,r){ return [[tx('v.e'),fmt(r.e)+' '+kc()+' ≈ '+fmt(r.kj)+' kJ'],[tx('p.cb'),fmt(r.pc,0)+' %'],[tx('p.pr'),fmt(r.pp,0)+' %'],[tx('p.ft'),fmt(r.pf,0)+' %'],[tx('v.ver'),tx('ver.'+r.v)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], meal=exT(this,ex,'meal');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('m.'+(['thali','millet','lunchbox','snack','lab','clinic'].includes(ex.id)?ex.id:'other'),{meal,cb:fmt(p.cb),pr:fmt(p.pr),ft:fmt(p.ft)}));
  out.push(S('idea'));
  out.push(S('calc',{cb:fmt(p.cb),c4:fmt(4*p.cb),pr:fmt(p.pr),p4:fmt(4*p.pr),ft:fmt(p.ft),f9:fmt(9*p.ft),e:fmt(r.e),kc:kc()}));
  const lim=(v,L,more)=>S((fmt(v,0)===String(L)?'just':'')+(more?'More':'Less'),{L});
  const why=r.v==='ok'?S('why.ok'):S('why.'+r.v,{lim:r.v==='fat'?lim(r.pf,35,1):r.v==='pro'?lim(r.pp,10,0):lim(r.pc,65,1)});
  out.push(S('share',{pc:fmt(r.pc,0),pp:fmt(r.pp,0),pf:fmt(r.pf,0)})+' '+why);
  out.push(r.v==='fat'?S('tryFat'):r.v==='ok'?S('tryOk'):S('tryPro'));
  return out; },
talk(p,r,ex){ return [tx('t1',{c:fmt(p.cb),p:fmt(p.pr),f:fmt(p.ft),e:fmt(r.e)+' '+kc(),kj:fmt(r.kj)}),tx('t2.'+r.v,{pc:fmt(r.pc,0),pp:fmt(r.pp,0),pf:fmt(r.pf,0)}),
  tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, vw=VIEW.indexOf(p.view)<0?0:VIEW.indexOf(p.view);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- the meal on a plate (left)
  c.fillStyle=THEME.panel; rr(c,10,60,320,470,14); c.fill();
  if(id==='lab'){ c.fillStyle='#cfd8dc'; c.fillRect(10,470,320,60); } else if(id==='clinic'){ c.fillStyle='#e3f2fd'; c.globalAlpha=0.35; c.fillRect(10,60,320,470); c.globalAlpha=1; }
  c.fillStyle='#eceff1'; c.beginPath(); c.arc(170,290,132,0,7); c.fill(); c.strokeStyle='#b0bec5'; c.lineWidth=6; c.beginPath(); c.arc(170,290,116,0,7); c.stroke();
  const items=FOOD[id]||FOOD.thali, n=items.length;
  c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle';
  items.forEach((e,i)=>{ const a=-Math.PI/2+i*2*Math.PI/n, rad=n>3?66:56, b=fin?0:Math.sin(t*2+i)*3; c.fillText(e,170+rad*Math.cos(a),290+rad*Math.sin(a)+b); });
  c.textBaseline='alphabetic';
  if(!fin&&id!=='lab'){ c.strokeStyle='rgba(200,200,200,0.5)'; c.lineWidth=3; for(let k=0;k<3;k++){ const x=140+k*30, y=150-((t*30+k*20)%40); c.beginPath(); c.moveTo(x,y+30); c.quadraticCurveTo(x+8,y+15,x,y); c.stroke(); } }
  label(c,exT(this,ex,'meal'),170,86,THEME.ink,15);
  label(c,fmt(r.e)+' '+kc()+' ≈ '+fmt(r.kj)+' kJ',170,500,THEME.gold,16);
  // ---- nutrient bars and energy shares (middle)
  c.fillStyle=THEME.panel; rr(c,340,60,290,470,14); c.fill();
  const B=[['cb',p.cb,150,'#ffb300'],['pr',p.pr,60,'#ec407a'],['ft',p.ft,50,'#8d6e63']], grow=fin?1:clamp((t%6)/2,0,1);
  B.forEach(([k,v,mx,col],i)=>{ const x=370+i*90, h=Math.max(4,v/mx*170*grow); c.fillStyle=col; rr(c,x,260-h,56,h,6); c.fill();
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(fmt(v)+' g',x+28,252-h,80);
    c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.fillText(tx('c.'+k),x+28,280,86); });
  // donut of energy shares
  const cx=485, cy=392, R=78; let a=-Math.PI/2; const sh=[r.pc,r.pp,r.pf], cols=['#ffb300','#ec407a','#8d6e63'], sw=fin?1:clamp((t%6)/2.5,0.05,1);
  sh.forEach((s,i)=>{ const da=s/100*2*Math.PI*sw; c.fillStyle=cols[i]; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a,a+da); c.closePath(); c.fill(); a+=da; });
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(cx,cy,42,0,7); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.share'),cx,cy+5,76);
  c.font='800 13px '+CF; c.textAlign='left'; sh.forEach((s,i)=>{ c.fillStyle=cols[i]; c.fillRect(352,312+i*22,12,12); c.fillStyle=THEME.ink; c.fillText(fmt(s,0)+' %',368,323+i*22,40); });
  label(c,tx('ver.'+r.v),485,505,r.v==='ok'?THEME.good:THEME.force,14);
  // ---- right panel: plate guide / food tests / deficiency diseases
  c.fillStyle=THEME.panel; rr(c,640,60,310,470,14); c.fill();
  label(c,tx('c.v'+vw),795,86,THEME.gold,15);
  if(vw===0){ const px=795, py=290, pr=118, s0=fin?1:clamp((t%8)/3,0.2,1);
    [[0,Math.PI,'#66bb6a','veg'],[Math.PI,1.5*Math.PI,'#ffca28','grain'],[1.5*Math.PI,2*Math.PI,'#f06292','prot']].forEach(([a0,a1,col,k])=>{ c.fillStyle=col; c.beginPath(); c.moveTo(px,py); c.arc(px,py,pr*s0,a0,a1); c.closePath(); c.fill(); });
    c.fillStyle='#64b5f6'; c.beginPath(); c.arc(px+118,py-110,26,0,7); c.fill(); c.font='22px '+CF; c.textAlign='center'; c.fillText('🥛',px+118,py-102);
    label(c,tx('c.veg'),px,py+60,THEME.ink,13); label(c,tx('c.grain'),px-58,py-48,THEME.ink,13); label(c,tx('c.prot'),px+58,py-48,THEME.ink,13);
    label(c,tx('c.dairy'),px+100,py-150,THEME.ink,12); c.font='26px '+CF; c.fillText('💧',680,480); label(c,tx('c.water'),800,480,THEME.vel,13); }
  else if(vw===1){ const T=[['st',p.cb>=20,'#1a237e','#fff59d'],['pt',p.pr>=8,'#7b1fa2','#90caf9'],['fa',p.ft>=8,'#fff3e0','#fff3e0']], k=fin?1:clamp(((t%6)-0.5)/2.5,0,1);
    T.forEach(([key,pos,colY,col0],i)=>{ const x=690+i*104;
      if(key==='fa'){ c.fillStyle='#fffde7'; rr(c,x-34,170,68,90,4); c.fill(); if(pos){ c.globalAlpha=0.6*k; c.fillStyle='#ffe082'; c.beginPath(); c.ellipse(x,214,22,16,0,0,7); c.fill(); c.globalAlpha=1; } }
      else { c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(x-16,140); c.lineTo(x-16,270); c.arc(x,270,16,Math.PI,0,true); c.lineTo(x+16,140); c.stroke();
        c.fillStyle=pos?mix(col0,colY,k):col0; c.beginPath(); c.moveTo(x-14,200); c.lineTo(x-14,270); c.arc(x,270,14,Math.PI,0,true); c.lineTo(x+14,200); c.closePath(); c.fill();
        c.fillStyle='#795548'; const dy=fin?0:((t*40)%60); if(!fin&&k<0.2){ c.beginPath(); c.arc(x,120+dy,4,0,7); c.fill(); } }
      label(c,tx('c.'+key),x,310,THEME.ink,12); label(c,tx('c.r'+key),x,338,THEME.muted,11); label(c,pos?'✔':'✘',x,370,pos?THEME.good:THEME.force,16); });
    label(c,tx('c.demo'),795,430,THEME.fric,13); label(c,tx('c.goggles'),795,462,THEME.fric,12); }
  else { const hi=fin?-1:Math.floor(t/1.4)%5;
    DEF.forEach((k,i)=>{ const y=108+i*82, on=hi===i; c.fillStyle=on?'rgba(255,201,77,0.18)':'rgba(128,128,128,0.08)'; rr(c,652,y,286,74,10); c.fill(); if(on){ c.strokeStyle=THEME.gold; c.lineWidth=2; rr(c,652,y,286,74,10); c.stroke(); }
      c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.fillText(tx('d.'+k)+' → '+tx('dz.'+k),662,y+22,266);
      c.font='600 12px '+CF; c.fillStyle=THEME.muted; c.fillText(tx('sy.'+k),662,y+44,266); c.fillStyle=THEME.good; c.fillText('✔ '+tx('fd.'+k),662,y+64,266); }); }
},
problems(p,r){ const K=kc();
  const cur={from:true,q:tx('q1',{c:fmt(p.cb),p:fmt(p.pr),f:fmt(p.ft)}),steps:[`4 × ${fmt(p.cb)} + 4 × ${fmt(p.pr)} + 9 × ${fmt(p.ft)} = ${fmt(r.e)} ${K}`,tx('s1b',{e:fmt(r.e),kj:fmt(r.kj)})],ans:tx('a1',{e:fmt(r.e)+' '+K,kj:fmt(r.kj)})};
  const c2=pick([50,55,60,65]), p2=pick([5,6,8]), f2=pick([20,25,30]), m2=pick([30,40,50,80]), e2=4*c2+4*p2+9*f2;
  const q2={q:tx('q2',{c:c2,p:p2,f:f2,m:m2}),steps:[tx('s2a',{c:c2,p:p2,f:f2,e:fmt(e2)+' '+K}),tx('s2b',{e:fmt(e2),m:m2,t:fmt(e2*m2/100)+' '+K})],ans:fmt(e2*m2/100)+' '+K};
  const c3=rint(20,60,5), p3=rint(2,10), f3=rint(4,24,2), e3=4*c3+4*p3+9*f3, pf=900*f3/e3;
  const q3={q:tx('q3',{c:c3,p:p3,f:f3}),steps:[tx('s3a',{c:c3,p:p3,f:f3,e:fmt(e3)+' '+K}),tx('s3b',{f:f3,ef:fmt(9*f3)+' '+K,e:fmt(e3),pf:fmt(pf,1)})],ans:tx(pf>35?'a3n':pf<20?'a3lo':'a3y',{pf:fmt(pf,1)})};
  const k4=pick(DEF);
  const q4={q:tx('q4',{sy:tx('sy.'+k4)}),steps:[tx('s4a',{n:tx('d.'+k4)}),tx('s4b',{d:tx('dz.'+k4)})],ans:tx('a4',{f:tx('fd.'+k4)})};
  const k5=pick([1,2,3]);
  const q5={q:tx('fq.'+k5),steps:[tx('fs.'+k5+'a'),tx('fs.'+k5+'b')],ans:tx('fa.'+k5)};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase();
  if(x.has(q,x.KW.tests)) setP('view',VIEW[1],tx('p.view')+' = 🧪'); else if(x.has(q,x.KW.defic)) setP('view',VIEW[2],tx('p.view')+' = 🩺'); else if(x.has(q,x.KW.plate)) setP('view',VIEW[0],tx('p.view')+' = 🍽️');
  nums.forEach(n=>{ if(n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().split(/[,;]/)[0].slice(0,26), b=raw.slice(Math.max(0,n.at-22),n.at);
    const k=x.has(a,x.KW.carb)?'cb':x.has(a,x.KW.prot)?'pr':x.has(a,x.KW.fat)?'ft':x.has(b,x.KW.carb)?'cb':x.has(b,x.KW.prot)?'pr':x.has(b,x.KW.fat)?'ft':null;
    if(k){ setP(k,n.v); n.kind='used'; } }); },
tests:[
  ["en","school thali: rice, dal and sabzi with 85 g carbohydrate, 18 g protein, 12 g fat","thali",{"cb":85,"pr":18,"ft":12,"view":"🍽️"}],
  ["en","ragi millet meal: balanced diet, 80 g carbohydrate","millet",{"cb":80,"pr":14,"ft":10,"view":"🍽️"}],
  ["en","US school lunch: sandwich, milk and an apple, 30 g protein, balanced diet","lunchbox",{"cb":70,"pr":30,"ft":15,"view":"🍽️"}],
  ["en","junk food label: chips and soda with 25 g fat, nutrients","snack",{"cb":95,"pr":4,"ft":25,"view":"🍽️"}],
  ["en","food test demo: iodine test for starch, nutrients","lab",{"cb":40,"pr":10,"ft":8,"view":"🧪"}],
  ["en","deficiency diseases: scurvy, rickets, goitre, anaemia","clinic",{"cb":60,"pr":8,"ft":5,"view":"🩺"}],
  ["es","dieta equilibrada: almuerzo escolar con sándwich, leche y manzana","lunchbox",{"cb":70,"pr":22,"ft":15,"view":"🍽️"}],
  ["es","enfermedades por carencia: escorbuto, raquitismo, bocio","clinic",{"cb":60,"pr":8,"ft":5,"view":"🩺"}],
  ["hi","संतुलित आहार: थाली में दाल, चावल, 90 g कार्बोहाइड्रेट","thali",{"cb":90,"pr":18,"ft":12,"view":"🍽️"}],
  ["hi","भोजन के पोषक तत्वों का परीक्षण: आयोडीन से मंड की जाँच","lab",{"cb":40,"pr":10,"ft":8,"view":"🧪"}],
  ["te","సమతుల ఆహారం: రాగి సంగటి, చిరుధాన్యాలు","millet",{"cb":75,"pr":14,"ft":10,"view":"🍽️"}],
  ["te","జంక్ ఫుడ్ లేబుల్: చిప్స్, కూల్ డ్రింక్, 30 g కొవ్వు","snack",{"cb":95,"pr":4,"ft":30,"view":"🍽️"}],
  ["ta","சரிவிகித உணவு: கேழ்வரகு களி, சிறுதானியம்","millet",{"cb":75,"pr":14,"ft":10,"view":"🍽️"}],
  ["ta","குறைபாட்டு நோய்கள்: ஸ்கர்வி, கண்டக்கழலை, இரத்தசோகை","clinic",{"cb":60,"pr":8,"ft":5,"view":"🩺"}],
  ["kn","ಸಮತೋಲಿತ ಆಹಾರ: ರಾಗಿ ಮುದ್ದೆ, ಸಿರಿಧಾನ್ಯ","millet",{"cb":75,"pr":14,"ft":10,"view":"🍽️"}],
  ["kn","ಆಹಾರ ಪರೀಕ್ಷೆ: ಅಯೋಡಿನ್‌ನಿಂದ ಪಿಷ್ಟದ ಪರೀಕ್ಷೆ","lab",{"cb":40,"pr":10,"ft":8,"view":"🧪"}]
],
i18n:{
 en:{
  "sw.m.thali":"A home or school thali ({meal}) has {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.m.millet":"A millet meal ({meal}) has {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.m.lunchbox":"A school lunch ({meal}) has {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.m.snack":"A junk-food snack ({meal}) has {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.m.lab":"In the lab the teacher tests three foods. Together ({meal}) they have {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.m.clinic":"A school health meal ({meal}) has {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.m.other":"This meal ({meal}) has {cb} g (grams) of <b>carbohydrate</b>, {pr} g of <b>protein</b> and {ft} g of fat.","sw.idea":"Food <b>energy</b> is counted in kcal (kilocalories). Each gram of carbohydrate or protein gives about 4 kcal; each gram of fat gives about 9.","sw.calc":"Carbohydrate: 4 × {cb} = {c4}. Protein: 4 × {pr} = {p4}. Fat: 9 × {ft} = {f9}. Total: <b>{e} {kc}</b>.","sw.More":"more than {L} %","sw.Less":"less than {L} %","sw.justMore":"just more than {L} %","sw.justLess":"just less than {L} %","sw.share":"Share of the energy: carbohydrate {pc} %, protein {pp} %, fat {pf} %.","sw.why.ok":"Fat is at most 35 %, protein at least 10 % and carbohydrate at most 65 %: a <b>balanced</b> mix.","sw.why.fat":"Fat gives {lim} of the energy: <b>too much</b> fried or oily food.","sw.why.pro":"Protein gives {lim}: <b>too little</b> for growing. Add dal, eggs, milk, fish or beans.","sw.why.carb":"Carbohydrate gives {lim}: add protein foods and vegetables.","sw.tryFat":"Try it: lower the fat slider and watch the brown part of the energy ring shrink until the red verdict turns green.","sw.tryOk":"Try it: raise the fat slider and watch the brown part of the energy ring grow; the green verdict turns red past 35 %.","sw.tryPro":"Try it: raise the protein slider and watch the pink part of the energy ring grow until the red verdict turns green.",
  "name":"Nutrients, Food Tests & the Balanced Plate","fsub":"carbohydrates and proteins give about 4 kcal per gram, fats about 9 kcal per gram",
  "idea":"Food gives us carbohydrates and fats for energy, proteins for growth and repair, vitamins and minerals for protection, roughage for digestion, and water. A balanced diet has all of them in the right amounts.",
  "p.cb":"carbohydrate","p.pr":"protein","p.ft":"fat","p.view":"view","u.kcal":"kcal",
  "ex.thali":"🍛 Home or school thali: rice, dal, sabzi","ex.millet":"🌾 Millet meal: ragi, jowar or bajra","ex.lunchbox":"🥪 School lunch: sandwich, milk, apple","ex.snack":"🍟 Junk food: read the label","ex.lab":"🧪 Lab: food tests (teacher demo)","ex.clinic":"🩺 School health check: deficiency diseases",
  "thali.meal":"rice, dal, sabzi, roti, curd","millet.meal":"ragi roti, sambar, greens, buttermilk","lunchbox.meal":"sandwich, apple, milk, carrots","snack.meal":"chips, soft drink, chocolate","lab.meal":"potato, egg, groundnut","clinic.meal":"orange, milk, iodised salt, greens",
  "v.e":"energy","v.ver":"balance",
  "ver.ok":"balanced energy shares","ver.fat":"too much fat","ver.pro":"too little protein","ver.carb":"mostly carbohydrate",
  "t1":"This meal has {c} g carbohydrate, {p} g protein and {f} g fat: about {e} ({kj} kJ).",
  "t2.ok":"Energy shares: carbohydrate {pc} %, protein {pp} %, fat {pf} %. All are in the healthy ranges (carbohydrate 45–65 %, protein 10–35 %, fat 20–35 %).",
  "t2.fat":"Energy shares: carbohydrate {pc} %, protein {pp} %, fat {pf} %. Fat is above 35 %: too much fried or oily food.",
  "t2.pro":"Energy shares: carbohydrate {pc} %, protein {pp} %, fat {pf} %. Protein is below 10 %: add dal, eggs, milk, fish or beans.",
  "t2.carb":"Energy shares: carbohydrate {pc} %, protein {pp} %, fat {pf} %. Carbohydrate is above 65 %: add protein foods and vegetables.",
  "t3.thali":"Ask: which food on the thali gives mostly carbohydrate, which gives protein, and which gives vitamins?",
  "t3.millet":"Ask: why are millets called 'nutri-cereals'? Which millet is grown in your region?",
  "t3.lunchbox":"Ask: which food group is missing from this lunch, if any? How could you make it a balanced plate?",
  "t3.snack":"Ask: the label says 'per 100 g' but the packet is bigger or smaller. How do you find the energy of the whole packet?",
  "t3.lab":"Ask: what colour shows starch, what colour shows protein, and how does a paper spot show fat?",
  "t3.clinic":"Ask: which food in the school meal helps prevent anaemia, and which helps prevent goitre?",
  "t4.thali":"Food changes with region and season: rice and fish on the coasts, wheat rotis in the north, ragi in Karnataka; mangoes in summer, oranges in winter.",
  "t4.millet":"Millets grow with little water. Ragi is rich in calcium and bajra in iron; 2023 was the International Year of Millets.",
  "t4.lunchbox":"US school lunches follow a plate guide too: fruit, vegetables, grains, protein and milk at every meal.",
  "t4.snack":"Mindful eating: junk food is high in fat, sugar and salt but low in nutrients. Read labels, eat slowly and stop when you feel full.",
  "t4.lab":"Food tests are done by the teacher with goggles on: copper sulphate and sodium hydroxide must not touch skin or eyes.",
  "t4.clinic":"Iodised salt prevents goitre, and iron and folic acid tablets given in schools help prevent anaemia. For any illness, see a doctor.",
  "t5":"We also need vitamins and minerals in small amounts, roughage (fibre) to help food move through the gut, and plenty of water every day.",
  "t6":"A balanced plate: half vegetables and fruit, a quarter grains or millets, a quarter dal, eggs, fish or meat, plus milk or curd.",
  "t7":"Food tests (teacher demo): iodine turns blue-black with starch; copper sulphate and sodium hydroxide turn violet with protein; fat leaves an oily, see-through spot on paper.",
  "t8":"Deficiency diseases: too little vitamin C causes scurvy, vitamin D or calcium rickets, iodine goitre, iron anaemia, vitamin A night blindness.",
  "c.cb":"carbohydrate","c.pr":"protein","c.ft":"fat","c.share":"energy","c.v0":"🍽️ balanced plate","c.v1":"🧪 food tests","c.v2":"🩺 deficiency diseases",
  "c.veg":"vegetables & fruit","c.grain":"grains, millets","c.prot":"dal, eggs, meat","c.dairy":"milk, curd","c.water":"water every day",
  "c.st":"starch","c.pt":"protein","c.fa":"fat","c.rst":"iodine","c.rpt":"copper sulphate","c.rfa":"paper spot","c.demo":"teacher demo only","c.goggles":"wear safety goggles",
  "d.vc":"vitamin C","d.vd":"vitamin D, calcium","d.io":"iodine","d.fe":"iron","d.va":"vitamin A",
  "dz.vc":"scurvy","dz.vd":"rickets","dz.io":"goitre","dz.fe":"anaemia","dz.va":"night blindness",
  "sy.vc":"bleeding gums, slow healing","sy.vd":"soft, bent bones","sy.io":"swollen gland in the neck","sy.fe":"tiredness, pale skin","sy.va":"poor sight in dim light",
  "fd.vc":"amla, oranges, lemons, guava","fd.vd":"sunlight, milk, ragi","fd.io":"iodised salt, seafood","fd.fe":"green leaves, jaggery, bajra, dal","fd.va":"carrots, papaya, green leaves",
  "q1":"On the board: a meal with {c} g carbohydrate, {p} g protein and {f} g fat. How much energy does it give? (carbohydrate and protein 4 kcal per gram, fat 9 kcal per gram)",
  "s1b":"In kilojoules: {e} × 4.2 = {kj} kJ","a1":"{e} (about {kj} kJ)",
  "q2":"A food label says, per 100 g: {c} g carbohydrate, {p} g protein, {f} g fat. The packet holds {m} g. How much energy is in the whole packet?",
  "s2a":"Per 100 g: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s2b":"Whole packet: {e} × {m} ÷ 100 = {t}",
  "q3":"A snack has {c} g carbohydrate, {p} g protein and {f} g fat. What share of its energy comes from fat? Is it within 20–35 %?",
  "s3a":"Total energy: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s3b":"From fat: 9 × {f} = {ef}; {ef} ÷ {e} × 100 = {pf} %",
  "a3y":"{pf} %, within the healthy range","a3n":"{pf} %, above 35 %: too much fat","a3lo":"{pf} %, below 20 %: a low-fat snack",
  "q4":"A child has {sy}. Which nutrient may be lacking, what is the disease called, and which foods help? (A doctor must confirm it.)",
  "s4a":"Nutrient that may be lacking: {n}","s4b":"Deficiency disease: {d}","a4":"Eat foods such as {f}, and see a doctor",
  "fq.1":"In a teacher's demo, a drop of iodine solution on a slice of potato turns blue-black. Which nutrient is present?",
  "fs.1a":"Iodine stays brown-yellow with most foods","fs.1b":"Blue-black appears only when starch is present","fa.1":"starch (a carbohydrate)",
  "fq.2":"In a teacher's demo, copper sulphate and sodium hydroxide are added to egg white in water. It turns violet. Which nutrient is present?",
  "fs.2a":"The blue copper sulphate mixture stays blue without protein","fs.2b":"Violet shows that protein is present","fa.2":"protein",
  "fq.3":"Crushed groundnut is rubbed on a piece of paper. The paper shows an oily, see-through patch that does not dry. Which nutrient is present?",
  "fs.3a":"A water spot dries and disappears","fs.3b":"An oily spot that stays see-through shows fat","fa.3":"fat"
 },
 es:{
  "sw.m.thali":"Un thali de casa o del colegio ({meal}) tiene {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.m.millet":"Una comida de mijo ({meal}) tiene {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.m.lunchbox":"Un almuerzo escolar ({meal}) tiene {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.m.snack":"Un tentempié de comida basura ({meal}) tiene {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.m.lab":"En el laboratorio el docente analiza tres alimentos. Juntos ({meal}) tienen {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.m.clinic":"Una comida saludable del colegio ({meal}) tiene {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.m.other":"Esta comida ({meal}) tiene {cb} g (gramos) de <b>carbohidratos</b>, {pr} g de <b>proteínas</b> y {ft} g de grasas.","sw.idea":"La <b>energía</b> de los alimentos se cuenta en kcal (kilocalorías). Cada gramo de carbohidratos o de proteínas da unas 4 kcal; cada gramo de grasa da unas 9.","sw.calc":"Carbohidratos: 4 × {cb} = {c4}. Proteínas: 4 × {pr} = {p4}. Grasas: 9 × {ft} = {f9}. Total: <b>{e} {kc}</b>.","sw.More":"más del {L} %","sw.Less":"menos del {L} %","sw.justMore":"justo más del {L} %","sw.justLess":"justo menos del {L} %","sw.share":"Reparto de la energía: carbohidratos {pc} %, proteínas {pp} %, grasas {pf} %.","sw.why.ok":"Las grasas son como mucho el 35 %, las proteínas al menos el 10 % y los carbohidratos como mucho el 65 %: una mezcla <b>equilibrada</b>.","sw.why.fat":"Las grasas dan {lim} de la energía: <b>demasiada</b> comida frita o grasienta.","sw.why.pro":"Las proteínas dan {lim}: <b>demasiado poco</b> para crecer. Añade dal, huevos, leche, pescado o legumbres.","sw.why.carb":"Los carbohidratos dan {lim}: añade alimentos con proteínas y verduras.","sw.tryFat":"Pruébalo: baja el control de grasas y mira cómo se encoge la parte marrón del anillo de energía hasta que el veredicto rojo se vuelve verde.","sw.tryOk":"Pruébalo: sube el control de grasas y mira cómo crece la parte marrón del anillo de energía; el veredicto verde se vuelve rojo al pasar del 35 %.","sw.tryPro":"Pruébalo: sube el control de proteínas y mira cómo crece la parte rosa del anillo de energía hasta que el veredicto rojo se vuelve verde.",
  "name":"Nutrientes, pruebas de alimentos y el plato equilibrado","fsub":"los carbohidratos y las proteínas dan unas 4 kcal por gramo; las grasas, unas 9 kcal por gramo",
  "idea":"Los alimentos nos dan carbohidratos y grasas para la energía, proteínas para crecer y reparar, vitaminas y minerales para protegernos, fibra para la digestión, y agua. Una dieta equilibrada los tiene todos en la cantidad adecuada.",
  "p.cb":"carbohidrato","p.pr":"proteína","p.ft":"grasa","p.view":"vista","u.kcal":"k\u2060cal",
  "ex.thali":"🍛 Thali en casa o la escuela: arroz, dal, verduras","ex.millet":"🌾 Comida de mijo: ragi, sorgo o mijo perla","ex.lunchbox":"🥪 Almuerzo escolar: sándwich, leche, manzana","ex.snack":"🍟 Comida chatarra: lee la etiqueta","ex.lab":"🧪 Laboratorio: pruebas de alimentos (demostración)","ex.clinic":"🩺 Revisión médica escolar: enfermedades por carencia",
  "thali.meal":"arroz, dal, verduras, roti, yogur","millet.meal":"roti de ragi, sambar, verduras, suero","lunchbox.meal":"sándwich, manzana, leche, zanahorias","snack.meal":"papas fritas, refresco, chocolate","lab.meal":"papa, huevo, cacahuate","clinic.meal":"naranja, leche, sal yodada, verduras",
  "v.e":"energía","v.ver":"equilibrio",
  "ver.ok":"reparto de energía equilibrado","ver.fat":"demasiada grasa","ver.pro":"muy poca proteína","ver.carb":"casi todo carbohidrato",
  "t1":"Esta comida tiene {c} g de carbohidrato, {p} g de proteína y {f} g de grasa: unas {e} ({kj} kJ).",
  "t2.ok":"Reparto de energía: carbohidrato {pc} %, proteína {pp} %, grasa {pf} %. Todos están en rangos sanos (carbohidrato 45–65 %, proteína 10–35 %, grasa 20–35 %).",
  "t2.fat":"Reparto de energía: carbohidrato {pc} %, proteína {pp} %, grasa {pf} %. La grasa pasa del 35 %: demasiada fritura o aceite.",
  "t2.pro":"Reparto de energía: carbohidrato {pc} %, proteína {pp} %, grasa {pf} %. La proteína está por debajo del 10 %: añade legumbres, huevos, leche, pescado o frijoles.",
  "t2.carb":"Reparto de energía: carbohidrato {pc} %, proteína {pp} %, grasa {pf} %. El carbohidrato pasa del 65 %: añade proteínas y verduras.",
  "t3.thali":"Pregunta: ¿qué alimento del thali da sobre todo carbohidrato, cuál da proteína y cuál da vitaminas?",
  "t3.millet":"Pregunta: ¿por qué se llama a los mijos «nutricereales»? ¿Qué mijo se cultiva en tu región?",
  "t3.lunchbox":"Pregunta: ¿falta algún grupo de alimentos en este almuerzo? ¿Cómo lo harías un plato equilibrado?",
  "t3.snack":"Pregunta: la etiqueta dice «por 100 g», pero el paquete es más grande o más pequeño. ¿Cómo calculas la energía del paquete entero?",
  "t3.lab":"Pregunta: ¿qué color indica almidón, qué color indica proteína y cómo indica grasa una mancha en el papel?",
  "t3.clinic":"Pregunta: ¿qué alimento de la comida escolar ayuda a prevenir la anemia y cuál ayuda a prevenir el bocio?",
  "t4.thali":"La comida cambia con la región y la estación: arroz y pescado en las costas, roti de trigo en el norte, ragi en Karnataka; mangos en verano, naranjas en invierno.",
  "t4.millet":"Los mijos crecen con poca agua. El ragi es rico en calcio y el mijo perla en hierro; 2023 fue el Año Internacional del Mijo.",
  "t4.lunchbox":"Los almuerzos escolares de EE. UU. también siguen una guía de plato: fruta, verduras, cereales, proteína y leche en cada comida.",
  "t4.snack":"Comer con atención: la comida chatarra tiene mucha grasa, azúcar y sal pero pocos nutrientes. Lee las etiquetas, come despacio y para cuando estés lleno.",
  "t4.lab":"Las pruebas las hace el docente con gafas de seguridad: el sulfato de cobre y el hidróxido de sodio no deben tocar la piel ni los ojos.",
  "t4.clinic":"La sal yodada previene el bocio, y las tabletas de hierro y ácido fólico de las escuelas ayudan a prevenir la anemia. Ante cualquier enfermedad, consulta a un médico.",
  "t5":"También necesitamos vitaminas y minerales en pequeñas cantidades, fibra para que la comida avance por el intestino y mucha agua cada día.",
  "t6":"Un plato equilibrado: la mitad verduras y fruta, un cuarto cereales o mijos, un cuarto legumbres, huevos, pescado o carne, y además leche o yogur.",
  "t7":"Pruebas de alimentos (demostración del docente): el yodo se vuelve azul oscuro con el almidón; el sulfato de cobre y el hidróxido de sodio se vuelven violeta con la proteína; la grasa deja una mancha aceitosa y translúcida en el papel.",
  "t8":"Enfermedades por carencia: poca vitamina C causa escorbuto; poca vitamina D o calcio, raquitismo; poco yodo, bocio; poco hierro, anemia; poca vitamina A, ceguera nocturna.",
  "c.cb":"carbohidrato","c.pr":"proteína","c.ft":"grasa","c.share":"energía","c.v0":"🍽️ plato equilibrado","c.v1":"🧪 pruebas de alimentos","c.v2":"🩺 enfermedades por carencia",
  "c.veg":"verduras y fruta","c.grain":"cereales, mijos","c.prot":"legumbres, huevo, carne","c.dairy":"leche, yogur","c.water":"agua cada día",
  "c.st":"almidón","c.pt":"proteína","c.fa":"grasa","c.rst":"yodo","c.rpt":"sulfato de cobre","c.rfa":"mancha en papel","c.demo":"solo demostración docente","c.goggles":"usa gafas de seguridad",
  "d.vc":"vitamina C","d.vd":"vitamina D, calcio","d.io":"yodo","d.fe":"hierro","d.va":"vitamina A",
  "dz.vc":"escorbuto","dz.vd":"raquitismo","dz.io":"bocio","dz.fe":"anemia","dz.va":"ceguera nocturna",
  "sy.vc":"encías que sangran, heridas que tardan en curar","sy.vd":"huesos blandos y torcidos","sy.io":"glándula del cuello hinchada","sy.fe":"cansancio, piel pálida","sy.va":"mala vista con poca luz",
  "fd.vc":"amla, naranjas, limones, guayaba","fd.vd":"luz solar, leche, ragi","fd.io":"sal yodada, mariscos","fd.fe":"hojas verdes, panela, mijo perla, legumbres","fd.va":"zanahorias, papaya, hojas verdes",
  "q1":"En la pizarra: una comida con {c} g de carbohidrato, {p} g de proteína y {f} g de grasa. ¿Cuánta energía da? (carbohidrato y proteína 4 kcal por gramo, grasa 9 kcal por gramo)",
  "s1b":"En kilojulios: {e} × 4,2 = {kj} kJ","a1":"{e} (unos {kj} kJ)",
  "q2":"Una etiqueta dice, por 100 g: {c} g de carbohidrato, {p} g de proteína, {f} g de grasa. El paquete tiene {m} g. ¿Cuánta energía hay en el paquete entero?",
  "s2a":"Por 100 g: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s2b":"Paquete entero: {e} × {m} ÷ 100 = {t}",
  "q3":"Un tentempié tiene {c} g de carbohidrato, {p} g de proteína y {f} g de grasa. ¿Qué parte de su energía viene de la grasa? ¿Está entre 20 y 35 %?",
  "s3a":"Energía total: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s3b":"De la grasa: 9 × {f} = {ef}; {ef} ÷ {e} × 100 = {pf} %",
  "a3y":"{pf} %, dentro del rango sano","a3n":"{pf} %, más del 35 %: demasiada grasa","a3lo":"{pf} %, menos del 20 %: un tentempié bajo en grasa",
  "q4":"Un niño tiene {sy}. ¿Qué nutriente puede faltar, cómo se llama la enfermedad y qué alimentos ayudan? (Un médico debe confirmarlo).",
  "s4a":"Nutriente que puede faltar: {n}","s4b":"Enfermedad por carencia: {d}","a4":"Comer alimentos como {f}, y consultar a un médico",
  "fq.1":"En una demostración, una gota de yodo sobre una rodaja de papa se vuelve azul oscuro. ¿Qué nutriente hay?",
  "fs.1a":"El yodo sigue pardo amarillento con la mayoría de los alimentos","fs.1b":"El azul oscuro aparece solo si hay almidón","fa.1":"almidón (un carbohidrato)",
  "fq.2":"En una demostración, se añaden sulfato de cobre e hidróxido de sodio a clara de huevo en agua. Se vuelve violeta. ¿Qué nutriente hay?",
  "fs.2a":"La mezcla azul de sulfato de cobre sigue azul si no hay proteína","fs.2b":"El violeta indica que hay proteína","fa.2":"proteína",
  "fq.3":"Se frota cacahuate machacado sobre un papel. Queda una mancha aceitosa y translúcida que no se seca. ¿Qué nutriente hay?",
  "fs.3a":"Una mancha de agua se seca y desaparece","fs.3b":"Una mancha aceitosa que sigue translúcida indica grasa","fa.3":"grasa"
 },
 hi:{
  "sw.m.thali":"घर या स्कूल की एक थाली ({meal}) में {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.m.millet":"मोटे अनाज के एक भोजन ({meal}) में {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.m.lunchbox":"स्कूल के एक दोपहर के भोजन ({meal}) में {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.m.snack":"एक जंक-फ़ूड नाश्ते ({meal}) में {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.m.lab":"प्रयोगशाला में शिक्षक तीन खाद्य पदार्थों की जाँच करते हैं। तीनों में मिलाकर ({meal}) {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.m.clinic":"स्कूल के एक स्वास्थ्य भोजन ({meal}) में {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.m.other":"इस भोजन ({meal}) में {cb} g (ग्राम) <b>कार्बोहाइड्रेट</b>, {pr} g <b>प्रोटीन</b> और {ft} g वसा है।","sw.idea":"भोजन की <b>ऊर्जा</b> किलो कैलोरी में गिनी जाती है। कार्बोहाइड्रेट या प्रोटीन का हर ग्राम लगभग 4 किलो कैलोरी देता है; वसा का हर ग्राम लगभग 9।","sw.calc":"कार्बोहाइड्रेट: 4 × {cb} = {c4}। प्रोटीन: 4 × {pr} = {p4}। वसा: 9 × {ft} = {f9}। कुल: <b>{e} {kc}</b>।","sw.More":"{L} % से ज़्यादा","sw.Less":"{L} % से कम","sw.justMore":"{L} % से थोड़ा ज़्यादा","sw.justLess":"{L} % से थोड़ा कम","sw.share":"ऊर्जा में हिस्सा: कार्बोहाइड्रेट {pc} %, प्रोटीन {pp} %, वसा {pf} %।","sw.why.ok":"वसा अधिकतम 35 %, प्रोटीन कम से कम 10 % और कार्बोहाइड्रेट अधिकतम 65 % है: एक <b>संतुलित</b> मिश्रण।","sw.why.fat":"वसा ऊर्जा का {lim} देती है: तला या तैलीय भोजन <b>बहुत ज़्यादा</b> है।","sw.why.pro":"प्रोटीन {lim} देता है: बढ़ने के लिए <b>बहुत कम</b>। दाल, अंडे, दूध, मछली या राजमा-चना जोड़िए।","sw.why.carb":"कार्बोहाइड्रेट {lim} देता है: प्रोटीन वाले भोजन और सब्ज़ियाँ जोड़िए।","sw.tryFat":"करके देखिए: वसा का स्लाइडर घटाइए और ऊर्जा-वलय के भूरे भाग को सिकुड़ते देखिए, जब तक लाल निर्णय हरा न हो जाए।","sw.tryOk":"करके देखिए: वसा का स्लाइडर बढ़ाइए और ऊर्जा-वलय के भूरे भाग को बढ़ते देखिए; 35 % पार होने पर हरा निर्णय लाल हो जाता है।","sw.tryPro":"करके देखिए: प्रोटीन का स्लाइडर बढ़ाइए और ऊर्जा-वलय के गुलाबी भाग को बढ़ते देखिए, जब तक लाल निर्णय हरा न हो जाए।",
  "name":"पोषक तत्व, भोजन परीक्षण और संतुलित थाली","fsub":"कार्बोहाइड्रेट और प्रोटीन प्रति ग्राम लगभग 4 किलो कैलोरी, वसा लगभग 9 किलो कैलोरी देते हैं",
  "idea":"भोजन से हमें ऊर्जा के लिए कार्बोहाइड्रेट और वसा, वृद्धि और मरम्मत के लिए प्रोटीन, सुरक्षा के लिए विटामिन और खनिज, पाचन के लिए रेशे (रूक्षांश) और पानी मिलता है। संतुलित आहार में ये सब सही मात्रा में होते हैं।",
  "p.cb":"कार्बोहाइड्रेट","p.pr":"प्रोटीन","p.ft":"वसा","p.view":"दृश्य","u.kcal":"किलो कैलोरी",
  "ex.thali":"🍛 घर या विद्यालय की थाली: चावल, दाल, सब्ज़ी","ex.millet":"🌾 मोटे अनाज का भोजन: रागी, ज्वार या बाजरा","ex.lunchbox":"🥪 स्कूल का लंच: सैंडविच, दूध, सेब","ex.snack":"🍟 जंक फ़ूड: लेबल पढ़ो","ex.lab":"🧪 प्रयोगशाला: भोजन परीक्षण (शिक्षक प्रदर्शन)","ex.clinic":"🩺 विद्यालय स्वास्थ्य जाँच: अभावजन्य रोग",
  "thali.meal":"चावल, दाल, सब्ज़ी, रोटी, दही","millet.meal":"रागी रोटी, सांभर, साग, छाछ","lunchbox.meal":"सैंडविच, सेब, दूध, गाजर","snack.meal":"चिप्स, ठंडा पेय, चॉकलेट","lab.meal":"आलू, अंडा, मूँगफली","clinic.meal":"संतरा, दूध, आयोडीन युक्त नमक, साग",
  "v.e":"ऊर्जा","v.ver":"संतुलन",
  "ver.ok":"ऊर्जा का संतुलित बँटवारा","ver.fat":"वसा बहुत अधिक","ver.pro":"प्रोटीन बहुत कम","ver.carb":"अधिकतर कार्बोहाइड्रेट",
  "t1":"इस भोजन में {c} g कार्बोहाइड्रेट, {p} g प्रोटीन और {f} g वसा है: लगभग {e} ({kj} kJ)।",
  "t2.ok":"ऊर्जा का बँटवारा: कार्बोहाइड्रेट {pc} %, प्रोटीन {pp} %, वसा {pf} %। सभी स्वस्थ सीमा में हैं (कार्बोहाइड्रेट 45–65 %, प्रोटीन 10–35 %, वसा 20–35 %)।",
  "t2.fat":"ऊर्जा का बँटवारा: कार्बोहाइड्रेट {pc} %, प्रोटीन {pp} %, वसा {pf} %। वसा 35 % से अधिक है: बहुत तला या तैलीय भोजन।",
  "t2.pro":"ऊर्जा का बँटवारा: कार्बोहाइड्रेट {pc} %, प्रोटीन {pp} %, वसा {pf} %। प्रोटीन 10 % से कम है: दाल, अंडा, दूध, मछली या राजमा जोड़ो।",
  "t2.carb":"ऊर्जा का बँटवारा: कार्बोहाइड्रेट {pc} %, प्रोटीन {pp} %, वसा {pf} %। कार्बोहाइड्रेट 65 % से अधिक है: प्रोटीन वाले भोजन और सब्ज़ियाँ जोड़ो।",
  "t3.thali":"पूछिए: थाली का कौन-सा भोजन मुख्यतः कार्बोहाइड्रेट देता है, कौन प्रोटीन और कौन विटामिन?",
  "t3.millet":"पूछिए: मोटे अनाजों को 'पोषक अनाज' क्यों कहते हैं? तुम्हारे क्षेत्र में कौन-सा मोटा अनाज उगता है?",
  "t3.lunchbox":"पूछिए: इस लंच में कौन-सा खाद्य समूह छूट गया है? इसे संतुलित थाली कैसे बनाओगे?",
  "t3.snack":"पूछिए: लेबल पर 'प्रति 100 g' लिखा है पर पैकेट छोटा या बड़ा है। पूरे पैकेट की ऊर्जा कैसे निकालोगे?",
  "t3.lab":"पूछिए: कौन-सा रंग मंड दिखाता है, कौन-सा प्रोटीन, और कागज़ पर धब्बा वसा कैसे दिखाता है?",
  "t3.clinic":"पूछिए: विद्यालय के भोजन में कौन-सी चीज़ रक्ताल्पता से बचाती है और कौन-सी घेंघा से?",
  "t4.thali":"भोजन क्षेत्र और ऋतु के साथ बदलता है: तटों पर चावल और मछली, उत्तर में गेहूँ की रोटी, कर्नाटक में रागी; गर्मियों में आम, सर्दियों में संतरे।",
  "t4.millet":"मोटे अनाज कम पानी में उगते हैं। रागी में कैल्शियम और बाजरे में लोहा भरपूर है; 2023 अंतरराष्ट्रीय मोटा अनाज वर्ष था।",
  "t4.lunchbox":"अमेरिका के स्कूल लंच भी थाली मार्गदर्शिका मानते हैं: हर भोजन में फल, सब्ज़ी, अनाज, प्रोटीन और दूध।",
  "t4.snack":"सजग भोजन: जंक फ़ूड में वसा, चीनी और नमक अधिक पर पोषक तत्व कम होते हैं। लेबल पढ़ो, धीरे खाओ और पेट भरने पर रुक जाओ।",
  "t4.lab":"भोजन परीक्षण शिक्षक चश्मा पहनकर करते हैं: कॉपर सल्फ़ेट और सोडियम हाइड्रॉक्साइड त्वचा या आँखों को न छुएँ।",
  "t4.clinic":"आयोडीन युक्त नमक घेंघा रोकता है, और विद्यालयों में दी जाने वाली लोहा-फ़ोलिक अम्ल की गोलियाँ रक्ताल्पता से बचाती हैं। किसी भी बीमारी में डॉक्टर को दिखाओ।",
  "t5":"हमें थोड़ी मात्रा में विटामिन और खनिज, आँत में भोजन आगे बढ़ाने के लिए रेशे (रूक्षांश) और रोज़ भरपूर पानी भी चाहिए।",
  "t6":"संतुलित थाली: आधी सब्ज़ियाँ और फल, चौथाई अनाज या मोटे अनाज, चौथाई दाल, अंडा, मछली या मांस, साथ में दूध या दही।",
  "t7":"भोजन परीक्षण (शिक्षक प्रदर्शन): मंड के साथ आयोडीन नीला-काला हो जाता है; प्रोटीन के साथ कॉपर सल्फ़ेट और सोडियम हाइड्रॉक्साइड बैंगनी हो जाते हैं; वसा कागज़ पर तैलीय, पारभासी धब्बा छोड़ती है।",
  "t8":"अभावजन्य रोग: विटामिन C की कमी से स्कर्वी, विटामिन D या कैल्शियम की कमी से रिकेट्स, आयोडीन की कमी से घेंघा, लोहे की कमी से रक्ताल्पता, विटामिन A की कमी से रतौंधी।",
  "c.cb":"कार्बोहाइड्रेट","c.pr":"प्रोटीन","c.ft":"वसा","c.share":"ऊर्जा","c.v0":"🍽️ संतुलित थाली","c.v1":"🧪 भोजन परीक्षण","c.v2":"🩺 अभावजन्य रोग",
  "c.veg":"सब्ज़ियाँ और फल","c.grain":"अनाज, मोटे अनाज","c.prot":"दाल, अंडा, मांस","c.dairy":"दूध, दही","c.water":"रोज़ पानी",
  "c.st":"मंड","c.pt":"प्रोटीन","c.fa":"वसा","c.rst":"आयोडीन","c.rpt":"कॉपर सल्फ़ेट","c.rfa":"कागज़ पर धब्बा","c.demo":"केवल शिक्षक प्रदर्शन","c.goggles":"सुरक्षा चश्मा पहनें",
  "d.vc":"विटामिन C","d.vd":"विटामिन D, कैल्शियम","d.io":"आयोडीन","d.fe":"लोहा","d.va":"विटामिन A",
  "dz.vc":"स्कर्वी","dz.vd":"रिकेट्स","dz.io":"घेंघा","dz.fe":"रक्ताल्पता","dz.va":"रतौंधी",
  "sy.vc":"मसूड़ों से खून, घाव देर से भरना","sy.vd":"नरम, मुड़ी हड्डियाँ","sy.io":"गर्दन की ग्रंथि में सूजन","sy.fe":"थकान, पीली त्वचा","sy.va":"कम रोशनी में कम दिखना",
  "fd.vc":"आँवला, संतरा, नींबू, अमरूद","fd.vd":"धूप, दूध, रागी","fd.io":"आयोडीन युक्त नमक, समुद्री भोजन","fd.fe":"हरी पत्तियाँ, गुड़, बाजरा, दाल","fd.va":"गाजर, पपीता, हरी पत्तियाँ",
  "q1":"बोर्ड पर: {c} g कार्बोहाइड्रेट, {p} g प्रोटीन और {f} g वसा वाला भोजन। यह कितनी ऊर्जा देता है? (कार्बोहाइड्रेट और प्रोटीन 4 किलो कैलोरी प्रति ग्राम, वसा 9 किलो कैलोरी प्रति ग्राम)",
  "s1b":"किलोजूल में: {e} × 4.2 = {kj} kJ","a1":"{e} (लगभग {kj} kJ)",
  "q2":"भोजन के लेबल पर प्रति 100 g लिखा है: {c} g कार्बोहाइड्रेट, {p} g प्रोटीन, {f} g वसा। पैकेट में {m} g है। पूरे पैकेट में कितनी ऊर्जा है?",
  "s2a":"प्रति 100 g: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s2b":"पूरा पैकेट: {e} × {m} ÷ 100 = {t}",
  "q3":"एक नाश्ते में {c} g कार्बोहाइड्रेट, {p} g प्रोटीन और {f} g वसा है। उसकी ऊर्जा का कितना भाग वसा से आता है? क्या यह 20–35 % के भीतर है?",
  "s3a":"कुल ऊर्जा: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s3b":"वसा से: 9 × {f} = {ef}; {ef} ÷ {e} × 100 = {pf} %",
  "a3y":"{pf} %, स्वस्थ सीमा में","a3n":"{pf} %, 35 % से अधिक: वसा बहुत अधिक","a3lo":"{pf} %, 20 % से कम: कम वसा वाला नाश्ता",
  "q4":"एक बच्चे को {sy} है। किस पोषक तत्व की कमी हो सकती है, रोग का नाम क्या है, और कौन-से भोजन मदद करते हैं? (डॉक्टर को पुष्टि करनी चाहिए।)",
  "s4a":"संभावित कमी: {n}","s4b":"अभावजन्य रोग: {d}","a4":"{f} जैसे भोजन खाओ, और डॉक्टर को दिखाओ",
  "fq.1":"शिक्षक के प्रदर्शन में आलू के टुकड़े पर आयोडीन घोल की एक बूँद नीली-काली हो जाती है। कौन-सा पोषक तत्व है?",
  "fs.1a":"अधिकतर भोजन के साथ आयोडीन भूरा-पीला ही रहता है","fs.1b":"नीला-काला रंग केवल मंड होने पर आता है","fa.1":"मंड (एक कार्बोहाइड्रेट)",
  "fq.2":"शिक्षक के प्रदर्शन में पानी में घुले अंडे की सफ़ेदी में कॉपर सल्फ़ेट और सोडियम हाइड्रॉक्साइड डाले जाते हैं। रंग बैंगनी हो जाता है। कौन-सा पोषक तत्व है?",
  "fs.2a":"प्रोटीन न हो तो कॉपर सल्फ़ेट का मिश्रण नीला ही रहता है","fs.2b":"बैंगनी रंग प्रोटीन होने का संकेत है","fa.2":"प्रोटीन",
  "fq.3":"कुचली मूँगफली को कागज़ पर रगड़ा जाता है। कागज़ पर तैलीय, पारभासी धब्बा बनता है जो सूखता नहीं। कौन-सा पोषक तत्व है?",
  "fs.3a":"पानी का धब्बा सूखकर मिट जाता है","fs.3b":"पारभासी बना रहने वाला तैलीय धब्बा वसा दिखाता है","fa.3":"वसा"
 },
 te:{
  "sw.m.thali":"ఇంటి లేదా బడి థాలీ ({meal}) లో {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.m.millet":"చిరుధాన్యాల భోజనం ({meal}) లో {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.m.lunchbox":"బడి మధ్యాహ్న భోజనం ({meal}) లో {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.m.snack":"జంక్ ఫుడ్ చిరుతిండి ({meal}) లో {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.m.lab":"ప్రయోగశాలలో ఉపాధ్యాయులు మూడు ఆహారాలను పరీక్షిస్తారు. అన్నీ కలిపి ({meal}) {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.m.clinic":"బడి ఆరోగ్య భోజనం ({meal}) లో {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.m.other":"ఈ భోజనం ({meal}) లో {cb} g (గ్రాములు) <b>పిండిపదార్థాలు</b>, {pr} g <b>మాంసకృత్తులు</b>, {ft} g కొవ్వులు ఉన్నాయి.","sw.idea":"ఆహార <b>శక్తిని</b> కిలో కేలరీలలో లెక్కిస్తారు. ప్రతి గ్రాము పిండిపదార్థం లేదా మాంసకృత్తు సుమారు 4 కిలో కేలరీలు ఇస్తుంది; ప్రతి గ్రాము కొవ్వు సుమారు 9 ఇస్తుంది.","sw.calc":"పిండిపదార్థాలు: 4 × {cb} = {c4}. మాంసకృత్తులు: 4 × {pr} = {p4}. కొవ్వులు: 9 × {ft} = {f9}. మొత్తం: <b>{e} {kc}</b>.","sw.More":"{L} % కంటే ఎక్కువ","sw.Less":"{L} % కంటే తక్కువ","sw.justMore":"{L} % కంటే కొంచెం ఎక్కువ","sw.justLess":"{L} % కంటే కొంచెం తక్కువ","sw.share":"శక్తిలో వాటా: పిండిపదార్థాలు {pc} %, మాంసకృత్తులు {pp} %, కొవ్వులు {pf} %.","sw.why.ok":"కొవ్వులు గరిష్ఠంగా 35 %, మాంసకృత్తులు కనీసం 10 %, పిండిపదార్థాలు గరిష్ఠంగా 65 %: ఇది <b>సమతుల</b> మిశ్రమం.","sw.why.fat":"కొవ్వులు శక్తిలో {lim} ఇస్తాయి: వేయించిన లేదా నూనె ఆహారం <b>చాలా ఎక్కువ</b>.","sw.why.pro":"మాంసకృత్తులు {lim} ఇస్తాయి: ఎదగడానికి <b>చాలా తక్కువ</b>. పప్పు, గుడ్లు, పాలు, చేపలు లేదా గింజలు చేర్చండి.","sw.why.carb":"పిండిపదార్థాలు {lim} ఇస్తాయి: మాంసకృత్తుల ఆహారాలు, కూరగాయలు చేర్చండి.","sw.tryFat":"ప్రయత్నించండి: కొవ్వు స్లైడర్‌ను తగ్గించి శక్తి వలయంలోని గోధుమ భాగం కుంచించుకుపోవడం చూడండి, ఎర్రని తీర్పు ఆకుపచ్చ అయ్యేవరకు.","sw.tryOk":"ప్రయత్నించండి: కొవ్వు స్లైడర్‌ను పెంచి శక్తి వలయంలోని గోధుమ భాగం పెరగడం చూడండి; 35 % దాటగానే ఆకుపచ్చ తీర్పు ఎర్రగా మారుతుంది.","sw.tryPro":"ప్రయత్నించండి: మాంసకృత్తుల స్లైడర్‌ను పెంచి శక్తి వలయంలోని గులాబీ భాగం పెరగడం చూడండి, ఎర్రని తీర్పు ఆకుపచ్చ అయ్యేవరకు.",
  "name":"పోషకాలు, ఆహార పరీక్షలు, సమతుల పళ్లెం","fsub":"పిండిపదార్థాలు, మాంసకృత్తులు గ్రాముకు సుమారు 4 కిలో కేలరీలు, కొవ్వులు సుమారు 9 కిలో కేలరీలు ఇస్తాయి",
  "idea":"ఆహారం మనకు శక్తి కోసం పిండిపదార్థాలు, కొవ్వులు; పెరుగుదల, మరమ్మతుకు మాంసకృత్తులు; రక్షణకు విటమిన్లు, ఖనిజ లవణాలు; జీర్ణక్రియకు పీచుపదార్థం; నీరు ఇస్తుంది. సమతుల ఆహారంలో ఇవన్నీ సరైన మోతాదులో ఉంటాయి.",
  "p.cb":"పిండిపదార్థం","p.pr":"మాంసకృత్తులు","p.ft":"కొవ్వు","p.view":"దృశ్యం","u.kcal":"కిలో కేలరీలు",
  "ex.thali":"🍛 ఇంటి లేదా బడి భోజనం: అన్నం, పప్పు, కూర","ex.millet":"🌾 చిరుధాన్యాల భోజనం: రాగి, జొన్న, సజ్జ","ex.lunchbox":"🥪 బడి లంచ్: శాండ్‌విచ్, పాలు, ఆపిల్","ex.snack":"🍟 జంక్ ఫుడ్: లేబుల్ చదవండి","ex.lab":"🧪 ప్రయోగశాల: ఆహార పరీక్షలు (ఉపాధ్యాయుల ప్రదర్శన)","ex.clinic":"🩺 బడి ఆరోగ్య పరీక్ష: లోపం వ్యాధులు",
  "thali.meal":"అన్నం, పప్పు, కూర, రొట్టె, పెరుగు","millet.meal":"రాగి రొట్టె, సాంబారు, ఆకుకూర, మజ్జిగ","lunchbox.meal":"శాండ్‌విచ్, ఆపిల్, పాలు, క్యారెట్లు","snack.meal":"చిప్స్, కూల్ డ్రింక్, చాక్లెట్","lab.meal":"బంగాళాదుంప, గుడ్డు, వేరుశనగ","clinic.meal":"నారింజ, పాలు, అయోడిన్ ఉప్పు, ఆకుకూరలు",
  "v.e":"శక్తి","v.ver":"సమతుల్యత",
  "ver.ok":"శక్తి పంపకం సమతులం","ver.fat":"కొవ్వు చాలా ఎక్కువ","ver.pro":"మాంసకృత్తులు చాలా తక్కువ","ver.carb":"ఎక్కువగా పిండిపదార్థం",
  "t1":"ఈ భోజనంలో {c} g పిండిపదార్థం, {p} g మాంసకృత్తులు, {f} g కొవ్వు ఉన్నాయి: సుమారు {e} ({kj} kJ).",
  "t2.ok":"శక్తి పంపకం: పిండిపదార్థం {pc} %, మాంసకృత్తులు {pp} %, కొవ్వు {pf} %. అన్నీ ఆరోగ్యకర పరిధిలో ఉన్నాయి (పిండిపదార్థం 45–65 %, మాంసకృత్తులు 10–35 %, కొవ్వు 20–35 %).",
  "t2.fat":"శక్తి పంపకం: పిండిపదార్థం {pc} %, మాంసకృత్తులు {pp} %, కొవ్వు {pf} %. కొవ్వు 35 % కంటే ఎక్కువ: వేపుళ్లు, నూనె ఎక్కువ.",
  "t2.pro":"శక్తి పంపకం: పిండిపదార్థం {pc} %, మాంసకృత్తులు {pp} %, కొవ్వు {pf} %. మాంసకృత్తులు 10 % కంటే తక్కువ: పప్పు, గుడ్లు, పాలు, చేపలు, చిక్కుళ్లు చేర్చండి.",
  "t2.carb":"శక్తి పంపకం: పిండిపదార్థం {pc} %, మాంసకృత్తులు {pp} %, కొవ్వు {pf} %. పిండిపదార్థం 65 % కంటే ఎక్కువ: మాంసకృత్తుల ఆహారం, కూరగాయలు చేర్చండి.",
  "t3.thali":"అడగండి: పళ్లెంలో ఏ ఆహారం ఎక్కువగా పిండిపదార్థం ఇస్తుంది, ఏది మాంసకృత్తులు, ఏది విటమిన్లు?",
  "t3.millet":"అడగండి: చిరుధాన్యాలను 'పోషక ధాన్యాలు' అని ఎందుకు అంటారు? మీ ప్రాంతంలో ఏ చిరుధాన్యం పండుతుంది?",
  "t3.lunchbox":"అడగండి: ఈ లంచ్‌లో ఏ ఆహార వర్గం లేదు? దీన్ని సమతుల పళ్లెంగా ఎలా మారుస్తారు?",
  "t3.snack":"అడగండి: లేబుల్‌పై 'ప్రతి 100 g' అని ఉంది, కానీ ప్యాకెట్ పెద్దది లేదా చిన్నది. మొత్తం ప్యాకెట్ శక్తి ఎలా కనుగొంటారు?",
  "t3.lab":"అడగండి: ఏ రంగు పిండిపదార్థాన్ని, ఏ రంగు మాంసకృత్తులను చూపుతుంది? కాగితంపై మరక కొవ్వును ఎలా చూపుతుంది?",
  "t3.clinic":"అడగండి: బడి భోజనంలో ఏది రక్తహీనతను, ఏది గాయిటర్‌ను నివారిస్తుంది?",
  "t4.thali":"ఆహారం ప్రాంతం, ఋతువుతో మారుతుంది: తీరంలో అన్నం, చేపలు; ఉత్తరాన గోధుమ రొట్టెలు; కర్ణాటకలో రాగి; వేసవిలో మామిడి, శీతాకాలంలో నారింజ.",
  "t4.millet":"చిరుధాన్యాలు తక్కువ నీటితో పండుతాయి. రాగిలో కాల్షియం, సజ్జలో ఇనుము ఎక్కువ; 2023 అంతర్జాతీయ చిరుధాన్యాల సంవత్సరం.",
  "t4.lunchbox":"అమెరికా బడి భోజనాలు కూడా పళ్లెం మార్గదర్శిని పాటిస్తాయి: ప్రతి భోజనంలో పండ్లు, కూరగాయలు, ధాన్యాలు, మాంసకృత్తులు, పాలు.",
  "t4.snack":"జాగ్రత్తగా తినడం: జంక్ ఫుడ్‌లో కొవ్వు, చక్కెర, ఉప్పు ఎక్కువ, పోషకాలు తక్కువ. లేబుళ్లు చదవండి, నెమ్మదిగా తినండి, కడుపు నిండగానే ఆపండి.",
  "t4.lab":"ఆహార పరీక్షలు ఉపాధ్యాయులు కళ్లద్దాలు పెట్టుకుని చేస్తారు: కాపర్ సల్ఫేట్, సోడియం హైడ్రాక్సైడ్ చర్మానికి, కళ్లకు తగలకూడదు.",
  "t4.clinic":"అయోడిన్ ఉప్పు గాయిటర్‌ను నివారిస్తుంది; బడుల్లో ఇచ్చే ఇనుము-ఫోలిక్ ఆమ్ల మాత్రలు రక్తహీనతను నివారిస్తాయి. ఏ అనారోగ్యమైనా వైద్యుడిని సంప్రదించండి.",
  "t5":"మనకు కొద్ది మోతాదులో విటమిన్లు, ఖనిజ లవణాలు, ఆహారం ప్రేగులో కదలడానికి పీచుపదార్థం, ప్రతిరోజూ తగినంత నీరు కూడా కావాలి.",
  "t6":"సమతుల పళ్లెం: సగం కూరగాయలు, పండ్లు; పావు భాగం ధాన్యాలు లేదా చిరుధాన్యాలు; పావు భాగం పప్పు, గుడ్లు, చేపలు లేదా మాంసం; దానితో పాలు లేదా పెరుగు.",
  "t7":"ఆహార పరీక్షలు (ఉపాధ్యాయుల ప్రదర్శన): పిండిపదార్థంతో అయోడిన్ నీలి-నలుపు అవుతుంది; మాంసకృత్తులతో కాపర్ సల్ఫేట్, సోడియం హైడ్రాక్సైడ్ ఊదా రంగు అవుతాయి; కొవ్వు కాగితంపై నూనె, పారదర్శక మరక వదులుతుంది.",
  "t8":"లోపం వ్యాధులు: విటమిన్ C లోపం వల్ల స్కర్వీ, విటమిన్ D లేదా కాల్షియం లోపం వల్ల రికెట్స్, అయోడిన్ లోపం వల్ల గాయిటర్, ఇనుము లోపం వల్ల రక్తహీనత, విటమిన్ A లోపం వల్ల రేచీకటి.",
  "c.cb":"పిండిపదార్థం","c.pr":"మాంసకృత్తులు","c.ft":"కొవ్వు","c.share":"శక్తి","c.v0":"🍽️ సమతుల పళ్లెం","c.v1":"🧪 ఆహార పరీక్షలు","c.v2":"🩺 లోపం వ్యాధులు",
  "c.veg":"కూరగాయలు, పండ్లు","c.grain":"ధాన్యాలు, చిరుధాన్యాలు","c.prot":"పప్పు, గుడ్డు, మాంసం","c.dairy":"పాలు, పెరుగు","c.water":"రోజూ నీరు",
  "c.st":"పిండిపదార్థం","c.pt":"మాంసకృత్తులు","c.fa":"కొవ్వు","c.rst":"అయోడిన్","c.rpt":"కాపర్ సల్ఫేట్","c.rfa":"కాగితం మరక","c.demo":"ఉపాధ్యాయుల ప్రదర్శన మాత్రమే","c.goggles":"రక్షణ కళ్లద్దాలు ధరించండి",
  "d.vc":"విటమిన్ C","d.vd":"విటమిన్ D, కాల్షియం","d.io":"అయోడిన్","d.fe":"ఇనుము","d.va":"విటమిన్ A",
  "dz.vc":"స్కర్వీ","dz.vd":"రికెట్స్","dz.io":"గాయిటర్","dz.fe":"రక్తహీనత","dz.va":"రేచీకటి",
  "sy.vc":"చిగుళ్ల నుంచి రక్తం, గాయాలు ఆలస్యంగా మానడం","sy.vd":"మెత్తని, వంకర ఎముకలు","sy.io":"మెడలో గ్రంథి వాపు","sy.fe":"అలసట, పాలిపోయిన చర్మం","sy.va":"మసక వెలుతురులో సరిగా కనిపించకపోవడం",
  "fd.vc":"ఉసిరి, నారింజ, నిమ్మ, జామ","fd.vd":"సూర్యరశ్మి, పాలు, రాగి","fd.io":"అయోడిన్ ఉప్పు, సముద్ర ఆహారం","fd.fe":"ఆకుకూరలు, బెల్లం, సజ్జలు, పప్పు","fd.va":"క్యారెట్, బొప్పాయి, ఆకుకూరలు",
  "q1":"బోర్డుపై: {c} g పిండిపదార్థం, {p} g మాంసకృత్తులు, {f} g కొవ్వు ఉన్న భోజనం. ఇది ఎంత శక్తి ఇస్తుంది? (పిండిపదార్థం, మాంసకృత్తులు గ్రాముకు 4 కిలో కేలరీలు, కొవ్వు గ్రాముకు 9 కిలో కేలరీలు)",
  "s1b":"కిలోజౌల్స్‌లో: {e} × 4.2 = {kj} kJ","a1":"{e} (సుమారు {kj} kJ)",
  "q2":"ఆహార లేబుల్‌పై ప్రతి 100 g కి: {c} g పిండిపదార్థం, {p} g మాంసకృత్తులు, {f} g కొవ్వు. ప్యాకెట్‌లో {m} g ఉంది. మొత్తం ప్యాకెట్‌లో ఎంత శక్తి ఉంది?",
  "s2a":"ప్రతి 100 g: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s2b":"మొత్తం ప్యాకెట్: {e} × {m} ÷ 100 = {t}",
  "q3":"ఒక చిరుతిండిలో {c} g పిండిపదార్థం, {p} g మాంసకృత్తులు, {f} g కొవ్వు ఉన్నాయి. దాని శక్తిలో ఎంత భాగం కొవ్వు నుంచి వస్తుంది? అది 20–35 % లోపల ఉందా?",
  "s3a":"మొత్తం శక్తి: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s3b":"కొవ్వు నుంచి: 9 × {f} = {ef}; {ef} ÷ {e} × 100 = {pf} %",
  "a3y":"{pf} %, ఆరోగ్యకర పరిధిలో","a3n":"{pf} %, 35 % కంటే ఎక్కువ: కొవ్వు చాలా ఎక్కువ","a3lo":"{pf} %, 20 % కంటే తక్కువ: తక్కువ కొవ్వు చిరుతిండి",
  "q4":"ఒక పిల్లవాడికి {sy} ఉంది. ఏ పోషకం లోపించి ఉండవచ్చు, వ్యాధి పేరేమిటి, ఏ ఆహారాలు సహాయపడతాయి? (వైద్యుడు నిర్ధారించాలి.)",
  "s4a":"లోపించి ఉండగల పోషకం: {n}","s4b":"లోపం వ్యాధి: {d}","a4":"{f} లాంటి ఆహారాలు తినండి, వైద్యుడిని సంప్రదించండి",
  "fq.1":"ఉపాధ్యాయుల ప్రదర్శనలో బంగాళాదుంప ముక్కపై అయోడిన్ ద్రావణం చుక్క నీలి-నలుపు అవుతుంది. ఏ పోషకం ఉంది?",
  "fs.1a":"చాలా ఆహారాలతో అయోడిన్ గోధుమ-పసుపుగానే ఉంటుంది","fs.1b":"పిండిపదార్థం ఉంటేనే నీలి-నలుపు వస్తుంది","fa.1":"పిండిపదార్థం (స్టార్చ్)",
  "fq.2":"ఉపాధ్యాయుల ప్రదర్శనలో నీటిలో కలిపిన గుడ్డు తెల్లసొనకు కాపర్ సల్ఫేట్, సోడియం హైడ్రాక్సైడ్ కలుపుతారు. ఊదా రంగు వస్తుంది. ఏ పోషకం ఉంది?",
  "fs.2a":"మాంసకృత్తులు లేకపోతే కాపర్ సల్ఫేట్ మిశ్రమం నీలంగానే ఉంటుంది","fs.2b":"ఊదా రంగు మాంసకృత్తులు ఉన్నాయని చూపుతుంది","fa.2":"మాంసకృత్తులు",
  "fq.3":"నలిపిన వేరుశనగను కాగితంపై రుద్దుతారు. కాగితంపై ఆరని నూనె, పారదర్శక మరక ఏర్పడుతుంది. ఏ పోషకం ఉంది?",
  "fs.3a":"నీటి మరక ఆరి మాయమవుతుంది","fs.3b":"పారదర్శకంగా ఉండిపోయే నూనె మరక కొవ్వును చూపుతుంది","fa.3":"కొవ్వు"
 },
 ta:{
  "sw.m.thali":"வீட்டு அல்லது பள்ளித் தாலி ({meal}) இல் {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.m.millet":"சிறுதானிய உணவு ({meal}) இல் {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.m.lunchbox":"பள்ளி மதிய உணவு ({meal}) இல் {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.m.snack":"நொறுக்குத் தீனி ({meal}) இல் {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.m.lab":"ஆய்வகத்தில் ஆசிரியர் மூன்று உணவுகளைச் சோதிக்கிறார். மூன்றிலும் சேர்த்து ({meal}) {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.m.clinic":"பள்ளி ஆரோக்கிய உணவு ({meal}) இல் {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.m.other":"இந்த உணவு ({meal}) இல் {cb} g (கிராம்) <b>கார்போஹைட்ரேட்</b>, {pr} g <b>புரதம்</b>, {ft} g கொழுப்பு உள்ளன.","sw.idea":"உணவின் <b>ஆற்றல்</b> கிலோ கலோரியில் எண்ணப்படுகிறது. ஒவ்வொரு கிராம் கார்போஹைட்ரேட் அல்லது புரதமும் சுமார் 4 கிலோ கலோரி தருகிறது; ஒவ்வொரு கிராம் கொழுப்பும் சுமார் 9 தருகிறது.","sw.calc":"கார்போஹைட்ரேட்: 4 × {cb} = {c4}. புரதம்: 4 × {pr} = {p4}. கொழுப்பு: 9 × {ft} = {f9}. மொத்தம்: <b>{e} {kc}</b>.","sw.More":"{L} % க்கு மேல்","sw.Less":"{L} % க்குக் குறைவு","sw.justMore":"{L} % க்குச் சற்று மேல்","sw.justLess":"{L} % க்குச் சற்றுக் குறைவு","sw.share":"ஆற்றலில் பங்கு: கார்போஹைட்ரேட் {pc} %, புரதம் {pp} %, கொழுப்பு {pf} %.","sw.why.ok":"கொழுப்பு அதிகபட்சம் 35 %, புரதம் குறைந்தது 10 %, கார்போஹைட்ரேட் அதிகபட்சம் 65 %: இது <b>சரிவிகிதக்</b> கலவை.","sw.why.fat":"கொழுப்பு ஆற்றலில் {lim} தருகிறது: பொரித்த அல்லது எண்ணெய் உணவு <b>மிக அதிகம்</b>.","sw.why.pro":"புரதம் {lim} தருகிறது: வளர்வதற்கு <b>மிகக் குறைவு</b>. பருப்பு, முட்டை, பால், மீன் அல்லது பயறு சேருங்கள்.","sw.why.carb":"கார்போஹைட்ரேட் {lim} தருகிறது: புரத உணவுகளையும் காய்கறிகளையும் சேருங்கள்.","sw.tryFat":"முயன்று பாருங்கள்: கொழுப்பு நகர்த்தியைக் குறைத்து, ஆற்றல் வளையத்தின் பழுப்புப் பகுதி சுருங்குவதைப் பாருங்கள், சிவப்புத் தீர்ப்பு பச்சையாகும் வரை.","sw.tryOk":"முயன்று பாருங்கள்: கொழுப்பு நகர்த்தியை உயர்த்தி, ஆற்றல் வளையத்தின் பழுப்புப் பகுதி வளர்வதைப் பாருங்கள்; 35 % தாண்டியதும் பச்சைத் தீர்ப்பு சிவப்பாகும்.","sw.tryPro":"முயன்று பாருங்கள்: புரத நகர்த்தியை உயர்த்தி, ஆற்றல் வளையத்தின் இளஞ்சிவப்புப் பகுதி வளர்வதைப் பாருங்கள், சிவப்புத் தீர்ப்பு பச்சையாகும் வரை.",
  "name":"ஊட்டச்சத்துகள், உணவுச் சோதனைகள், சரிவிகிதத் தட்டு","fsub":"கார்போஹைட்ரேட்டும் புரதமும் கிராமுக்கு சுமார் 4 கிலோ கலோரி, கொழுப்பு சுமார் 9 கிலோ கலோரி தரும்",
  "idea":"உணவு நமக்கு ஆற்றலுக்குக் கார்போஹைட்ரேட், கொழுப்பு; வளர்ச்சிக்கும் சீரமைப்புக்கும் புரதம்; பாதுகாப்புக்கு வைட்டமின், தாது உப்புகள்; செரிமானத்துக்கு நார்ச்சத்து; நீர் ஆகியவற்றைத் தருகிறது. சரிவிகித உணவில் இவை அனைத்தும் சரியான அளவில் இருக்கும்.",
  "p.cb":"கார்போஹைட்ரேட்","p.pr":"புரதம்","p.ft":"கொழுப்பு","p.view":"காட்சி","u.kcal":"கிலோ கலோரி",
  "ex.thali":"🍛 வீட்டு அல்லது பள்ளி உணவு: சோறு, பருப்பு, காய்கறி","ex.millet":"🌾 சிறுதானிய உணவு: கேழ்வரகு, சோளம், கம்பு","ex.lunchbox":"🥪 பள்ளி மதிய உணவு: சாண்ட்விச், பால், ஆப்பிள்","ex.snack":"🍟 நொறுக்குத் தீனி: லேபிளைப் படியுங்கள்","ex.lab":"🧪 ஆய்வகம்: உணவுச் சோதனைகள் (ஆசிரியர் செய்துகாட்டல்)","ex.clinic":"🩺 பள்ளி உடல்நலச் சோதனை: குறைபாட்டு நோய்கள்",
  "thali.meal":"சோறு, பருப்பு, காய்கறி, சப்பாத்தி, தயிர்","millet.meal":"கேழ்வரகு ரொட்டி, சாம்பார், கீரை, மோர்","lunchbox.meal":"சாண்ட்விச், ஆப்பிள், பால், கேரட்","snack.meal":"சிப்ஸ், குளிர்பானம், சாக்லேட்","lab.meal":"உருளைக்கிழங்கு, முட்டை, நிலக்கடலை","clinic.meal":"ஆரஞ்சு, பால், அயோடின் உப்பு, கீரை",
  "v.e":"ஆற்றல்","v.ver":"சமநிலை",
  "ver.ok":"ஆற்றல் பங்கீடு சமநிலையில்","ver.fat":"கொழுப்பு மிக அதிகம்","ver.pro":"புரதம் மிகக் குறைவு","ver.carb":"பெரும்பாலும் கார்போஹைட்ரேட்",
  "t1":"இந்த உணவில் {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு உள்ளன: சுமார் {e} ({kj} kJ).",
  "t2.ok":"ஆற்றல் பங்கு: கார்போஹைட்ரேட் {pc} %, புரதம் {pp} %, கொழுப்பு {pf} %. அனைத்தும் நலமான வரம்பில் (கார்போஹைட்ரேட் 45–65 %, புரதம் 10–35 %, கொழுப்பு 20–35 %).",
  "t2.fat":"ஆற்றல் பங்கு: கார்போஹைட்ரேட் {pc} %, புரதம் {pp} %, கொழுப்பு {pf} %. கொழுப்பு 35 % ஐ விட அதிகம்: பொரித்த, எண்ணெய் உணவு அதிகம்.",
  "t2.pro":"ஆற்றல் பங்கு: கார்போஹைட்ரேட் {pc} %, புரதம் {pp} %, கொழுப்பு {pf} %. புரதம் 10 % ஐ விடக் குறைவு: பருப்பு, முட்டை, பால், மீன், பயறு சேருங்கள்.",
  "t2.carb":"ஆற்றல் பங்கு: கார்போஹைட்ரேட் {pc} %, புரதம் {pp} %, கொழுப்பு {pf} %. கார்போஹைட்ரேட் 65 % ஐ விட அதிகம்: புரத உணவும் காய்கறியும் சேருங்கள்.",
  "t3.thali":"கேளுங்கள்: தட்டில் எந்த உணவு பெரும்பாலும் கார்போஹைட்ரேட் தருகிறது, எது புரதம், எது வைட்டமின்?",
  "t3.millet":"கேளுங்கள்: சிறுதானியங்களை 'ஊட்டத் தானியங்கள்' என்று ஏன் அழைக்கிறோம்? உங்கள் பகுதியில் எந்தச் சிறுதானியம் விளைகிறது?",
  "t3.lunchbox":"கேளுங்கள்: இந்த உணவில் எந்த உணவுப் பிரிவு இல்லை? இதைச் சரிவிகிதத் தட்டாக எப்படி மாற்றுவீர்கள்?",
  "t3.snack":"கேளுங்கள்: லேபிளில் '100 g க்கு' என்று உள்ளது, ஆனால் பொட்டலம் பெரியது அல்லது சிறியது. முழுப் பொட்டலத்தின் ஆற்றலை எப்படிக் கண்டுபிடிப்பீர்கள்?",
  "t3.lab":"கேளுங்கள்: எந்த நிறம் ஸ்டார்ச்சைக் காட்டும், எந்த நிறம் புரதத்தைக் காட்டும், காகிதக் கறை கொழுப்பை எப்படிக் காட்டும்?",
  "t3.clinic":"கேளுங்கள்: பள்ளி உணவில் எது இரத்தசோகையைத் தடுக்கும், எது கண்டக்கழலையைத் தடுக்கும்?",
  "t4.thali":"உணவு பகுதிக்கும் பருவத்துக்கும் ஏற்ப மாறுகிறது: கடற்கரையில் சோறும் மீனும், வடக்கில் கோதுமை ரொட்டி, கர்நாடகத்தில் கேழ்வரகு; கோடையில் மாம்பழம், குளிர்காலத்தில் ஆரஞ்சு.",
  "t4.millet":"சிறுதானியங்கள் குறைந்த நீரில் விளைகின்றன. கேழ்வரகில் கால்சியமும் கம்பில் இரும்பும் அதிகம்; 2023 சர்வதேசச் சிறுதானிய ஆண்டு.",
  "t4.lunchbox":"அமெரிக்கப் பள்ளி உணவுகளும் தட்டு வழிகாட்டியைப் பின்பற்றுகின்றன: ஒவ்வொரு வேளையும் பழம், காய்கறி, தானியம், புரதம், பால்.",
  "t4.snack":"கவனமாக உண்ணுதல்: நொறுக்குத் தீனியில் கொழுப்பு, சர்க்கரை, உப்பு அதிகம், ஊட்டச்சத்து குறைவு. லேபிளைப் படியுங்கள், மெதுவாக உண்ணுங்கள், வயிறு நிறைந்ததும் நிறுத்துங்கள்.",
  "t4.lab":"உணவுச் சோதனைகளை ஆசிரியர் பாதுகாப்புக் கண்ணாடி அணிந்து செய்வார்: காப்பர் சல்பேட், சோடியம் ஹைட்ராக்சைடு தோலிலோ கண்ணிலோ படக்கூடாது.",
  "t4.clinic":"அயோடின் உப்பு கண்டக்கழலையைத் தடுக்கிறது; பள்ளிகளில் தரப்படும் இரும்பு-ஃபோலிக் அமில மாத்திரைகள் இரத்தசோகையைத் தடுக்க உதவுகின்றன. எந்த நோய்க்கும் மருத்துவரைப் பாருங்கள்.",
  "t5":"நமக்குச் சிறிதளவு வைட்டமின்களும் தாது உப்புகளும், உணவு குடலில் நகர நார்ச்சத்தும், தினமும் போதுமான நீரும் தேவை.",
  "t6":"சரிவிகிதத் தட்டு: பாதி காய்கறி, பழம்; கால் பங்கு தானியம் அல்லது சிறுதானியம்; கால் பங்கு பருப்பு, முட்டை, மீன் அல்லது இறைச்சி; கூடவே பால் அல்லது தயிர்.",
  "t7":"உணவுச் சோதனைகள் (ஆசிரியர் செய்துகாட்டல்): ஸ்டார்ச்சுடன் அயோடின் நீல-கருப்பு ஆகும்; புரதத்துடன் காப்பர் சல்பேட்டும் சோடியம் ஹைட்ராக்சைடும் ஊதா ஆகும்; கொழுப்பு காகிதத்தில் எண்ணெய்ப் பசையுள்ள ஒளி ஊடுருவும் கறையை விடும்.",
  "t8":"குறைபாட்டு நோய்கள்: வைட்டமின் C குறைவால் ஸ்கர்வி, வைட்டமின் D அல்லது கால்சியம் குறைவால் ரிக்கெட்ஸ், அயோடின் குறைவால் கண்டக்கழலை, இரும்புக் குறைவால் இரத்தசோகை, வைட்டமின் A குறைவால் மாலைக்கண் நோய்.",
  "c.cb":"கார்போஹைட்ரேட்","c.pr":"புரதம்","c.ft":"கொழுப்பு","c.share":"ஆற்றல்","c.v0":"🍽️ சரிவிகிதத் தட்டு","c.v1":"🧪 உணவுச் சோதனைகள்","c.v2":"🩺 குறைபாட்டு நோய்கள்",
  "c.veg":"காய்கறி, பழம்","c.grain":"தானியம், சிறுதானியம்","c.prot":"பருப்பு, முட்டை, இறைச்சி","c.dairy":"பால், தயிர்","c.water":"தினமும் நீர்",
  "c.st":"ஸ்டார்ச்","c.pt":"புரதம்","c.fa":"கொழுப்பு","c.rst":"அயோடின்","c.rpt":"காப்பர் சல்பேட்","c.rfa":"காகிதக் கறை","c.demo":"ஆசிரியர் செய்துகாட்டல் மட்டும்","c.goggles":"பாதுகாப்புக் கண்ணாடி அணியுங்கள்",
  "d.vc":"வைட்டமின் C","d.vd":"வைட்டமின் D, கால்சியம்","d.io":"அயோடின்","d.fe":"இரும்பு","d.va":"வைட்டமின் A",
  "dz.vc":"ஸ்கர்வி","dz.vd":"ரிக்கெட்ஸ்","dz.io":"கண்டக்கழலை","dz.fe":"இரத்தசோகை","dz.va":"மாலைக்கண் நோய்",
  "sy.vc":"ஈறுகளில் இரத்தம், காயம் மெதுவாக ஆறுதல்","sy.vd":"மென்மையான, வளைந்த எலும்புகள்","sy.io":"கழுத்துச் சுரப்பி வீக்கம்","sy.fe":"சோர்வு, வெளிறிய தோல்","sy.va":"மங்கிய ஒளியில் பார்வைக் குறைவு",
  "fd.vc":"நெல்லிக்காய், ஆரஞ்சு, எலுமிச்சை, கொய்யா","fd.vd":"சூரிய ஒளி, பால், கேழ்வரகு","fd.io":"அயோடின் உப்பு, கடல் உணவு","fd.fe":"கீரைகள், வெல்லம், கம்பு, பருப்பு","fd.va":"கேரட், பப்பாளி, கீரைகள்",
  "q1":"பலகையில்: {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு உள்ள உணவு. இது எவ்வளவு ஆற்றல் தரும்? (கார்போஹைட்ரேட், புரதம் கிராமுக்கு 4 கிலோ கலோரி, கொழுப்பு கிராமுக்கு 9 கிலோ கலோரி)",
  "s1b":"கிலோஜூலில்: {e} × 4.2 = {kj} kJ","a1":"{e} (சுமார் {kj} kJ)",
  "q2":"உணவு லேபிளில் 100 g க்கு: {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு. பொட்டலத்தில் {m} g உள்ளது. முழுப் பொட்டலத்தில் எவ்வளவு ஆற்றல்?",
  "s2a":"100 g க்கு: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s2b":"முழுப் பொட்டலம்: {e} × {m} ÷ 100 = {t}",
  "q3":"ஒரு சிற்றுண்டியில் {c} g கார்போஹைட்ரேட், {p} g புரதம், {f} g கொழுப்பு உள்ளன. அதன் ஆற்றலில் எவ்வளவு பங்கு கொழுப்பிலிருந்து வருகிறது? அது 20–35 % க்குள் உள்ளதா?",
  "s3a":"மொத்த ஆற்றல்: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s3b":"கொழுப்பிலிருந்து: 9 × {f} = {ef}; {ef} ÷ {e} × 100 = {pf} %",
  "a3y":"{pf} %, நலமான வரம்பில்","a3n":"{pf} %, 35 % ஐ விட அதிகம்: கொழுப்பு மிக அதிகம்","a3lo":"{pf} %, 20 % ஐ விடக் குறைவு: குறைந்த கொழுப்புச் சிற்றுண்டி",
  "q4":"ஒரு குழந்தைக்கு {sy} உள்ளது. எந்த ஊட்டச்சத்து குறைவாக இருக்கலாம், நோயின் பெயர் என்ன, எந்த உணவுகள் உதவும்? (மருத்துவர் உறுதிசெய்ய வேண்டும்.)",
  "s4a":"குறைவாக இருக்கக்கூடிய ஊட்டச்சத்து: {n}","s4b":"குறைபாட்டு நோய்: {d}","a4":"{f} போன்ற உணவுகளை உண்ணுங்கள், மருத்துவரைப் பாருங்கள்",
  "fq.1":"ஆசிரியர் செய்துகாட்டலில் உருளைக்கிழங்குத் துண்டின் மீது ஒரு துளி அயோடின் கரைசல் நீல-கருப்பாக மாறுகிறது. எந்த ஊட்டச்சத்து உள்ளது?",
  "fs.1a":"பெரும்பாலான உணவுகளுடன் அயோடின் பழுப்பு-மஞ்சளாகவே இருக்கும்","fs.1b":"ஸ்டார்ச் இருந்தால் மட்டுமே நீல-கருப்பு தோன்றும்","fa.1":"ஸ்டார்ச் (ஒரு கார்போஹைட்ரேட்)",
  "fq.2":"ஆசிரியர் செய்துகாட்டலில் நீரில் கலந்த முட்டை வெள்ளைக்கருவில் காப்பர் சல்பேட்டும் சோடியம் ஹைட்ராக்சைடும் சேர்க்கப்படுகின்றன. ஊதா நிறம் வருகிறது. எந்த ஊட்டச்சத்து உள்ளது?",
  "fs.2a":"புரதம் இல்லையெனில் காப்பர் சல்பேட் கலவை நீலமாகவே இருக்கும்","fs.2b":"ஊதா நிறம் புரதம் உள்ளதைக் காட்டுகிறது","fa.2":"புரதம்",
  "fq.3":"நசுக்கிய நிலக்கடலையைக் காகிதத்தில் தேய்க்கிறார்கள். காகிதத்தில் உலராத, ஒளி ஊடுருவும் எண்ணெய்க் கறை தோன்றுகிறது. எந்த ஊட்டச்சத்து உள்ளது?",
  "fs.3a":"நீர்க் கறை உலர்ந்து மறைந்துவிடும்","fs.3b":"ஒளி ஊடுருவும்படியே இருக்கும் எண்ணெய்க் கறை கொழுப்பைக் காட்டுகிறது","fa.3":"கொழுப்பு"
 },
 kn:{
  "sw.m.thali":"ಮನೆ ಅಥವಾ ಶಾಲೆಯ ಥಾಲಿ ({meal}) ಯಲ್ಲಿ {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.m.millet":"ಸಿರಿಧಾನ್ಯದ ಊಟ ({meal}) ದಲ್ಲಿ {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.m.lunchbox":"ಶಾಲೆಯ ಮಧ್ಯಾಹ್ನದ ಊಟ ({meal}) ದಲ್ಲಿ {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.m.snack":"ಜಂಕ್ ಫುಡ್ ತಿಂಡಿ ({meal}) ಯಲ್ಲಿ {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.m.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಶಿಕ್ಷಕರು ಮೂರು ಆಹಾರಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ. ಮೂರೂ ಸೇರಿ ({meal}) {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.m.clinic":"ಶಾಲೆಯ ಆರೋಗ್ಯ ಊಟ ({meal}) ದಲ್ಲಿ {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.m.other":"ಈ ಊಟ ({meal}) ದಲ್ಲಿ {cb} g (ಗ್ರಾಂ) <b>ಕಾರ್ಬೋಹೈಡ್ರೇಟ್</b>, {pr} g <b>ಪ್ರೋಟೀನ್</b> ಮತ್ತು {ft} g ಕೊಬ್ಬು ಇದೆ.","sw.idea":"ಆಹಾರದ <b>ಶಕ್ತಿಯನ್ನು</b> ಕಿಲೋ ಕ್ಯಾಲರಿಯಲ್ಲಿ ಎಣಿಸಲಾಗುತ್ತದೆ. ಪ್ರತಿ ಗ್ರಾಂ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಅಥವಾ ಪ್ರೋಟೀನ್ ಸುಮಾರು 4 ಕಿಲೋ ಕ್ಯಾಲರಿ ಕೊಡುತ್ತದೆ; ಪ್ರತಿ ಗ್ರಾಂ ಕೊಬ್ಬು ಸುಮಾರು 9 ಕೊಡುತ್ತದೆ.","sw.calc":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್: 4 × {cb} = {c4}. ಪ್ರೋಟೀನ್: 4 × {pr} = {p4}. ಕೊಬ್ಬು: 9 × {ft} = {f9}. ಒಟ್ಟು: <b>{e} {kc}</b>.","sw.More":"{L} % ಕ್ಕಿಂತ ಹೆಚ್ಚು","sw.Less":"{L} % ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.justMore":"{L} % ಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು","sw.justLess":"{L} % ಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ","sw.share":"ಶಕ್ತಿಯಲ್ಲಿ ಪಾಲು: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ {pc} %, ಪ್ರೋಟೀನ್ {pp} %, ಕೊಬ್ಬು {pf} %.","sw.why.ok":"ಕೊಬ್ಬು ಗರಿಷ್ಠ 35 %, ಪ್ರೋಟೀನ್ ಕನಿಷ್ಠ 10 % ಮತ್ತು ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಗರಿಷ್ಠ 65 %: ಇದು <b>ಸಮತೋಲಿತ</b> ಮಿಶ್ರಣ.","sw.why.fat":"ಕೊಬ್ಬು ಶಕ್ತಿಯ {lim} ಕೊಡುತ್ತದೆ: ಕರಿದ ಅಥವಾ ಎಣ್ಣೆಯ ಆಹಾರ <b>ತುಂಬಾ ಹೆಚ್ಚು</b>.","sw.why.pro":"ಪ್ರೋಟೀನ್ {lim} ಕೊಡುತ್ತದೆ: ಬೆಳೆಯಲು <b>ತುಂಬಾ ಕಡಿಮೆ</b>. ಬೇಳೆ, ಮೊಟ್ಟೆ, ಹಾಲು, ಮೀನು ಅಥವಾ ಕಾಳುಗಳನ್ನು ಸೇರಿಸಿ.","sw.why.carb":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ {lim} ಕೊಡುತ್ತದೆ: ಪ್ರೋಟೀನ್ ಆಹಾರಗಳು ಮತ್ತು ತರಕಾರಿಗಳನ್ನು ಸೇರಿಸಿ.","sw.tryFat":"ಪ್ರಯತ್ನಿಸಿ: ಕೊಬ್ಬಿನ ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ಶಕ್ತಿ ಉಂಗುರದ ಕಂದು ಭಾಗ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ, ಕೆಂಪು ತೀರ್ಪು ಹಸಿರಾಗುವವರೆಗೆ.","sw.tryOk":"ಪ್ರಯತ್ನಿಸಿ: ಕೊಬ್ಬಿನ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಶಕ್ತಿ ಉಂಗುರದ ಕಂದು ಭಾಗ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ; 35 % ದಾಟಿದಾಗ ಹಸಿರು ತೀರ್ಪು ಕೆಂಪಾಗುತ್ತದೆ.","sw.tryPro":"ಪ್ರಯತ್ನಿಸಿ: ಪ್ರೋಟೀನ್ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಶಕ್ತಿ ಉಂಗುರದ ಗುಲಾಬಿ ಭಾಗ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ, ಕೆಂಪು ತೀರ್ಪು ಹಸಿರಾಗುವವರೆಗೆ.",
  "name":"ಪೋಷಕಾಂಶಗಳು, ಆಹಾರ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಸಮತೋಲಿತ ತಟ್ಟೆ","fsub":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಮತ್ತು ಪ್ರೋಟೀನ್ ಪ್ರತಿ ಗ್ರಾಂಗೆ ಸುಮಾರು 4 ಕಿಲೋ ಕ್ಯಾಲರಿ, ಕೊಬ್ಬು ಸುಮಾರು 9 ಕಿಲೋ ಕ್ಯಾಲರಿ ಕೊಡುತ್ತವೆ",
  "idea":"ಆಹಾರ ನಮಗೆ ಶಕ್ತಿಗಾಗಿ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಮತ್ತು ಕೊಬ್ಬು, ಬೆಳವಣಿಗೆ ಮತ್ತು ದುರಸ್ತಿಗೆ ಪ್ರೋಟೀನ್, ರಕ್ಷಣೆಗೆ ಜೀವಸತ್ವ ಮತ್ತು ಖನಿಜಗಳು, ಜೀರ್ಣಕ್ರಿಯೆಗೆ ನಾರು ಮತ್ತು ನೀರು ಕೊಡುತ್ತದೆ. ಸಮತೋಲಿತ ಆಹಾರದಲ್ಲಿ ಇವೆಲ್ಲವೂ ಸರಿಯಾದ ಪ್ರಮಾಣದಲ್ಲಿರುತ್ತವೆ.",
  "p.cb":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","p.pr":"ಪ್ರೋಟೀನ್","p.ft":"ಕೊಬ್ಬು","p.view":"ನೋಟ","u.kcal":"ಕಿಲೋ ಕ್ಯಾಲರಿ",
  "ex.thali":"🍛 ಮನೆ ಅಥವಾ ಶಾಲೆಯ ಊಟ: ಅನ್ನ, ಬೇಳೆ, ಪಲ್ಯ","ex.millet":"🌾 ಸಿರಿಧಾನ್ಯ ಊಟ: ರಾಗಿ, ಜೋಳ, ಸಜ್ಜೆ","ex.lunchbox":"🥪 ಶಾಲಾ ಊಟ: ಸ್ಯಾಂಡ್‌ವಿಚ್, ಹಾಲು, ಸೇಬು","ex.snack":"🍟 ಜಂಕ್ ಫುಡ್: ಲೇಬಲ್ ಓದಿ","ex.lab":"🧪 ಪ್ರಯೋಗಾಲಯ: ಆಹಾರ ಪರೀಕ್ಷೆಗಳು (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ)","ex.clinic":"🩺 ಶಾಲಾ ಆರೋಗ್ಯ ತಪಾಸಣೆ: ಕೊರತೆ ರೋಗಗಳು",
  "thali.meal":"ಅನ್ನ, ಬೇಳೆ, ಪಲ್ಯ, ರೊಟ್ಟಿ, ಮೊಸರು","millet.meal":"ರಾಗಿ ರೊಟ್ಟಿ, ಸಾಂಬಾರ್, ಸೊಪ್ಪು, ಮಜ್ಜಿಗೆ","lunchbox.meal":"ಸ್ಯಾಂಡ್‌ವಿಚ್, ಸೇಬು, ಹಾಲು, ಗಜ್ಜರಿ","snack.meal":"ಚಿಪ್ಸ್, ತಂಪು ಪಾನೀಯ, ಚಾಕೊಲೇಟ್","lab.meal":"ಆಲೂಗಡ್ಡೆ, ಮೊಟ್ಟೆ, ಕಡಲೆಕಾಯಿ","clinic.meal":"ಕಿತ್ತಳೆ, ಹಾಲು, ಅಯೋಡಿನ್ ಉಪ್ಪು, ಸೊಪ್ಪು",
  "v.e":"ಶಕ್ತಿ","v.ver":"ಸಮತೋಲನ",
  "ver.ok":"ಶಕ್ತಿಯ ಹಂಚಿಕೆ ಸಮತೋಲಿತ","ver.fat":"ಕೊಬ್ಬು ತುಂಬಾ ಹೆಚ್ಚು","ver.pro":"ಪ್ರೋಟೀನ್ ತುಂಬಾ ಕಡಿಮೆ","ver.carb":"ಹೆಚ್ಚಾಗಿ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್",
  "t1":"ಈ ಊಟದಲ್ಲಿ {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇವೆ: ಸುಮಾರು {e} ({kj} kJ).",
  "t2.ok":"ಶಕ್ತಿಯ ಪಾಲು: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ {pc} %, ಪ್ರೋಟೀನ್ {pp} %, ಕೊಬ್ಬು {pf} %. ಎಲ್ಲವೂ ಆರೋಗ್ಯಕರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ (ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 45–65 %, ಪ್ರೋಟೀನ್ 10–35 %, ಕೊಬ್ಬು 20–35 %).",
  "t2.fat":"ಶಕ್ತಿಯ ಪಾಲು: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ {pc} %, ಪ್ರೋಟೀನ್ {pp} %, ಕೊಬ್ಬು {pf} %. ಕೊಬ್ಬು 35 % ಗಿಂತ ಹೆಚ್ಚು: ಕರಿದ, ಎಣ್ಣೆಯ ಆಹಾರ ಹೆಚ್ಚು.",
  "t2.pro":"ಶಕ್ತಿಯ ಪಾಲು: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ {pc} %, ಪ್ರೋಟೀನ್ {pp} %, ಕೊಬ್ಬು {pf} %. ಪ್ರೋಟೀನ್ 10 % ಗಿಂತ ಕಡಿಮೆ: ಬೇಳೆ, ಮೊಟ್ಟೆ, ಹಾಲು, ಮೀನು, ಕಾಳು ಸೇರಿಸಿ.",
  "t2.carb":"ಶಕ್ತಿಯ ಪಾಲು: ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ {pc} %, ಪ್ರೋಟೀನ್ {pp} %, ಕೊಬ್ಬು {pf} %. ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ 65 % ಗಿಂತ ಹೆಚ್ಚು: ಪ್ರೋಟೀನ್ ಆಹಾರ ಮತ್ತು ತರಕಾರಿ ಸೇರಿಸಿ.",
  "t3.thali":"ಕೇಳಿ: ತಟ್ಟೆಯ ಯಾವ ಆಹಾರ ಹೆಚ್ಚಾಗಿ ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ ಕೊಡುತ್ತದೆ, ಯಾವುದು ಪ್ರೋಟೀನ್, ಯಾವುದು ಜೀವಸತ್ವ?",
  "t3.millet":"ಕೇಳಿ: ಸಿರಿಧಾನ್ಯಗಳನ್ನು 'ಪೋಷಕ ಧಾನ್ಯಗಳು' ಎಂದು ಏಕೆ ಕರೆಯುತ್ತಾರೆ? ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಯಾವ ಸಿರಿಧಾನ್ಯ ಬೆಳೆಯುತ್ತದೆ?",
  "t3.lunchbox":"ಕೇಳಿ: ಈ ಊಟದಲ್ಲಿ ಯಾವ ಆಹಾರ ಗುಂಪು ಇಲ್ಲ? ಇದನ್ನು ಸಮತೋಲಿತ ತಟ್ಟೆಯಾಗಿ ಹೇಗೆ ಮಾಡುತ್ತೀರಿ?",
  "t3.snack":"ಕೇಳಿ: ಲೇಬಲ್‌ನಲ್ಲಿ 'ಪ್ರತಿ 100 g' ಎಂದಿದೆ, ಆದರೆ ಪೊಟ್ಟಣ ದೊಡ್ಡದು ಅಥವಾ ಚಿಕ್ಕದು. ಇಡೀ ಪೊಟ್ಟಣದ ಶಕ್ತಿ ಹೇಗೆ ಕಂಡುಹಿಡಿಯುತ್ತೀರಿ?",
  "t3.lab":"ಕೇಳಿ: ಯಾವ ಬಣ್ಣ ಪಿಷ್ಟವನ್ನು, ಯಾವ ಬಣ್ಣ ಪ್ರೋಟೀನ್ ಅನ್ನು ತೋರಿಸುತ್ತದೆ, ಕಾಗದದ ಕಲೆ ಕೊಬ್ಬನ್ನು ಹೇಗೆ ತೋರಿಸುತ್ತದೆ?",
  "t3.clinic":"ಕೇಳಿ: ಶಾಲಾ ಊಟದಲ್ಲಿ ಯಾವುದು ರಕ್ತಹೀನತೆಯನ್ನು, ಯಾವುದು ಗಳಗಂಡವನ್ನು ತಡೆಯುತ್ತದೆ?",
  "t4.thali":"ಆಹಾರ ಪ್ರದೇಶ ಮತ್ತು ಋತುವಿನೊಂದಿಗೆ ಬದಲಾಗುತ್ತದೆ: ಕರಾವಳಿಯಲ್ಲಿ ಅನ್ನ ಮತ್ತು ಮೀನು, ಉತ್ತರದಲ್ಲಿ ಗೋಧಿ ರೊಟ್ಟಿ, ಕರ್ನಾಟಕದಲ್ಲಿ ರಾಗಿ; ಬೇಸಿಗೆಯಲ್ಲಿ ಮಾವು, ಚಳಿಗಾಲದಲ್ಲಿ ಕಿತ್ತಳೆ.",
  "t4.millet":"ಸಿರಿಧಾನ್ಯಗಳು ಕಡಿಮೆ ನೀರಿನಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ. ರಾಗಿಯಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ, ಸಜ್ಜೆಯಲ್ಲಿ ಕಬ್ಬಿಣ ಹೆಚ್ಚು; 2023 ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಿರಿಧಾನ್ಯ ವರ್ಷ.",
  "t4.lunchbox":"ಅಮೆರಿಕದ ಶಾಲಾ ಊಟಗಳೂ ತಟ್ಟೆ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಪಾಲಿಸುತ್ತವೆ: ಪ್ರತಿ ಊಟದಲ್ಲಿ ಹಣ್ಣು, ತರಕಾರಿ, ಧಾನ್ಯ, ಪ್ರೋಟೀನ್, ಹಾಲು.",
  "t4.snack":"ಎಚ್ಚರದ ಊಟ: ಜಂಕ್ ಫುಡ್‌ನಲ್ಲಿ ಕೊಬ್ಬು, ಸಕ್ಕರೆ, ಉಪ್ಪು ಹೆಚ್ಚು, ಪೋಷಕಾಂಶ ಕಡಿಮೆ. ಲೇಬಲ್ ಓದಿ, ನಿಧಾನವಾಗಿ ತಿನ್ನಿ, ಹೊಟ್ಟೆ ತುಂಬಿದಾಗ ನಿಲ್ಲಿಸಿ.",
  "t4.lab":"ಆಹಾರ ಪರೀಕ್ಷೆಗಳನ್ನು ಶಿಕ್ಷಕರು ಸುರಕ್ಷತಾ ಕನ್ನಡಕ ಧರಿಸಿ ಮಾಡುತ್ತಾರೆ: ತಾಮ್ರದ ಸಲ್ಫೇಟ್, ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ಚರ್ಮ ಅಥವಾ ಕಣ್ಣಿಗೆ ತಾಗಬಾರದು.",
  "t4.clinic":"ಅಯೋಡಿನ್ ಉಪ್ಪು ಗಳಗಂಡವನ್ನು ತಡೆಯುತ್ತದೆ; ಶಾಲೆಗಳಲ್ಲಿ ಕೊಡುವ ಕಬ್ಬಿಣ-ಫೋಲಿಕ್ ಆಮ್ಲ ಮಾತ್ರೆಗಳು ರಕ್ತಹೀನತೆ ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಯಾವುದೇ ಕಾಯಿಲೆಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t5":"ನಮಗೆ ಸ್ವಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ಜೀವಸತ್ವ ಮತ್ತು ಖನಿಜಗಳು, ಆಹಾರ ಕರುಳಿನಲ್ಲಿ ಮುಂದೆ ಸಾಗಲು ನಾರು, ಪ್ರತಿದಿನ ಸಾಕಷ್ಟು ನೀರು ಕೂಡ ಬೇಕು.",
  "t6":"ಸಮತೋಲಿತ ತಟ್ಟೆ: ಅರ್ಧ ತರಕಾರಿ ಮತ್ತು ಹಣ್ಣು, ಕಾಲು ಭಾಗ ಧಾನ್ಯ ಅಥವಾ ಸಿರಿಧಾನ್ಯ, ಕಾಲು ಭಾಗ ಬೇಳೆ, ಮೊಟ್ಟೆ, ಮೀನು ಅಥವಾ ಮಾಂಸ, ಜೊತೆಗೆ ಹಾಲು ಅಥವಾ ಮೊಸರು.",
  "t7":"ಆಹಾರ ಪರೀಕ್ಷೆಗಳು (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ): ಪಿಷ್ಟದೊಂದಿಗೆ ಅಯೋಡಿನ್ ನೀಲಿ-ಕಪ್ಪು ಆಗುತ್ತದೆ; ಪ್ರೋಟೀನ್‌ನೊಂದಿಗೆ ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಮತ್ತು ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ನೇರಳೆ ಆಗುತ್ತವೆ; ಕೊಬ್ಬು ಕಾಗದದ ಮೇಲೆ ಎಣ್ಣೆಯ, ಅರೆಪಾರದರ್ಶಕ ಕಲೆ ಬಿಡುತ್ತದೆ.",
  "t8":"ಕೊರತೆ ರೋಗಗಳು: ಜೀವಸತ್ವ C ಕೊರತೆಯಿಂದ ಸ್ಕರ್ವಿ, ಜೀವಸತ್ವ D ಅಥವಾ ಕ್ಯಾಲ್ಸಿಯಂ ಕೊರತೆಯಿಂದ ರಿಕೆಟ್ಸ್, ಅಯೋಡಿನ್ ಕೊರತೆಯಿಂದ ಗಳಗಂಡ, ಕಬ್ಬಿಣ ಕೊರತೆಯಿಂದ ರಕ್ತಹೀನತೆ, ಜೀವಸತ್ವ A ಕೊರತೆಯಿಂದ ಇರುಳುಗುರುಡು.",
  "c.cb":"ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","c.pr":"ಪ್ರೋಟೀನ್","c.ft":"ಕೊಬ್ಬು","c.share":"ಶಕ್ತಿ","c.v0":"🍽️ ಸಮತೋಲಿತ ತಟ್ಟೆ","c.v1":"🧪 ಆಹಾರ ಪರೀಕ್ಷೆಗಳು","c.v2":"🩺 ಕೊರತೆ ರೋಗಗಳು",
  "c.veg":"ತರಕಾರಿ, ಹಣ್ಣು","c.grain":"ಧಾನ್ಯ, ಸಿರಿಧಾನ್ಯ","c.prot":"ಬೇಳೆ, ಮೊಟ್ಟೆ, ಮಾಂಸ","c.dairy":"ಹಾಲು, ಮೊಸರು","c.water":"ಪ್ರತಿದಿನ ನೀರು",
  "c.st":"ಪಿಷ್ಟ","c.pt":"ಪ್ರೋಟೀನ್","c.fa":"ಕೊಬ್ಬು","c.rst":"ಅಯೋಡಿನ್","c.rpt":"ತಾಮ್ರದ ಸಲ್ಫೇಟ್","c.rfa":"ಕಾಗದದ ಕಲೆ","c.demo":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾತ್ರ","c.goggles":"ಸುರಕ್ಷತಾ ಕನ್ನಡಕ ಧರಿಸಿ",
  "d.vc":"ಜೀವಸತ್ವ C","d.vd":"ಜೀವಸತ್ವ D, ಕ್ಯಾಲ್ಸಿಯಂ","d.io":"ಅಯೋಡಿನ್","d.fe":"ಕಬ್ಬಿಣ","d.va":"ಜೀವಸತ್ವ A",
  "dz.vc":"ಸ್ಕರ್ವಿ","dz.vd":"ರಿಕೆಟ್ಸ್","dz.io":"ಗಳಗಂಡ","dz.fe":"ರಕ್ತಹೀನತೆ","dz.va":"ಇರುಳುಗುರುಡು",
  "sy.vc":"ಒಸಡಿನಲ್ಲಿ ರಕ್ತ, ಗಾಯ ನಿಧಾನವಾಗಿ ಮಾಯುವುದು","sy.vd":"ಮೃದು, ಬಾಗಿದ ಮೂಳೆಗಳು","sy.io":"ಕುತ್ತಿಗೆಯ ಗ್ರಂಥಿ ಊತ","sy.fe":"ಆಯಾಸ, ಬಿಳಿಚಿದ ಚರ್ಮ","sy.va":"ಮಂದ ಬೆಳಕಿನಲ್ಲಿ ಕಡಿಮೆ ದೃಷ್ಟಿ",
  "fd.vc":"ನೆಲ್ಲಿಕಾಯಿ, ಕಿತ್ತಳೆ, ನಿಂಬೆ, ಸೀಬೆ","fd.vd":"ಬಿಸಿಲು, ಹಾಲು, ರಾಗಿ","fd.io":"ಅಯೋಡಿನ್ ಉಪ್ಪು, ಸಮುದ್ರ ಆಹಾರ","fd.fe":"ಸೊಪ್ಪು, ಬೆಲ್ಲ, ಸಜ್ಜೆ, ಬೇಳೆ","fd.va":"ಗಜ್ಜರಿ, ಪಪ್ಪಾಯಿ, ಸೊಪ್ಪು",
  "q1":"ಫಲಕದಲ್ಲಿ: {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇರುವ ಊಟ. ಇದು ಎಷ್ಟು ಶಕ್ತಿ ಕೊಡುತ್ತದೆ? (ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ಪ್ರೋಟೀನ್ ಗ್ರಾಂಗೆ 4 ಕಿಲೋ ಕ್ಯಾಲರಿ, ಕೊಬ್ಬು ಗ್ರಾಂಗೆ 9 ಕಿಲೋ ಕ್ಯಾಲರಿ)",
  "s1b":"ಕಿಲೋಜೂಲ್‌ಗಳಲ್ಲಿ: {e} × 4.2 = {kj} kJ","a1":"{e} (ಸುಮಾರು {kj} kJ)",
  "q2":"ಆಹಾರ ಲೇಬಲ್‌ನಲ್ಲಿ ಪ್ರತಿ 100 g ಗೆ: {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು. ಪೊಟ್ಟಣದಲ್ಲಿ {m} g ಇದೆ. ಇಡೀ ಪೊಟ್ಟಣದಲ್ಲಿ ಎಷ್ಟು ಶಕ್ತಿ ಇದೆ?",
  "s2a":"ಪ್ರತಿ 100 g: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s2b":"ಇಡೀ ಪೊಟ್ಟಣ: {e} × {m} ÷ 100 = {t}",
  "q3":"ಒಂದು ತಿಂಡಿಯಲ್ಲಿ {c} g ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, {p} g ಪ್ರೋಟೀನ್, {f} g ಕೊಬ್ಬು ಇದೆ. ಅದರ ಶಕ್ತಿಯ ಎಷ್ಟು ಪಾಲು ಕೊಬ್ಬಿನಿಂದ ಬರುತ್ತದೆ? ಅದು 20–35 % ಒಳಗಿದೆಯೇ?",
  "s3a":"ಒಟ್ಟು ಶಕ್ತಿ: 4 × {c} + 4 × {p} + 9 × {f} = {e}","s3b":"ಕೊಬ್ಬಿನಿಂದ: 9 × {f} = {ef}; {ef} ÷ {e} × 100 = {pf} %",
  "a3y":"{pf} %, ಆರೋಗ್ಯಕರ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ","a3n":"{pf} %, 35 % ಗಿಂತ ಹೆಚ್ಚು: ಕೊಬ್ಬು ತುಂಬಾ ಹೆಚ್ಚು","a3lo":"{pf} %, 20 % ಗಿಂತ ಕಡಿಮೆ: ಕಡಿಮೆ ಕೊಬ್ಬಿನ ತಿಂಡಿ",
  "q4":"ಒಂದು ಮಗುವಿಗೆ {sy} ಇದೆ. ಯಾವ ಪೋಷಕಾಂಶದ ಕೊರತೆ ಇರಬಹುದು, ರೋಗದ ಹೆಸರೇನು, ಯಾವ ಆಹಾರಗಳು ಸಹಾಯ ಮಾಡುತ್ತವೆ? (ವೈದ್ಯರು ದೃಢಪಡಿಸಬೇಕು.)",
  "s4a":"ಕೊರತೆ ಇರಬಹುದಾದ ಪೋಷಕಾಂಶ: {n}","s4b":"ಕೊರತೆ ರೋಗ: {d}","a4":"{f} ನಂತಹ ಆಹಾರ ತಿನ್ನಿ, ವೈದ್ಯರನ್ನು ಕಾಣಿ",
  "fq.1":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯಲ್ಲಿ ಆಲೂಗಡ್ಡೆ ತುಂಡಿನ ಮೇಲೆ ಅಯೋಡಿನ್ ದ್ರಾವಣದ ಒಂದು ಹನಿ ನೀಲಿ-ಕಪ್ಪು ಆಗುತ್ತದೆ. ಯಾವ ಪೋಷಕಾಂಶ ಇದೆ?",
  "fs.1a":"ಹೆಚ್ಚಿನ ಆಹಾರಗಳೊಂದಿಗೆ ಅಯೋಡಿನ್ ಕಂದು-ಹಳದಿಯಾಗಿಯೇ ಇರುತ್ತದೆ","fs.1b":"ಪಿಷ್ಟ ಇದ್ದಾಗ ಮಾತ್ರ ನೀಲಿ-ಕಪ್ಪು ಬರುತ್ತದೆ","fa.1":"ಪಿಷ್ಟ (ಒಂದು ಕಾರ್ಬೋಹೈಡ್ರೇಟ್)",
  "fq.2":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿದ ಮೊಟ್ಟೆಯ ಬಿಳಿಭಾಗಕ್ಕೆ ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಮತ್ತು ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ಸೇರಿಸುತ್ತಾರೆ. ನೇರಳೆ ಬಣ್ಣ ಬರುತ್ತದೆ. ಯಾವ ಪೋಷಕಾಂಶ ಇದೆ?",
  "fs.2a":"ಪ್ರೋಟೀನ್ ಇಲ್ಲದಿದ್ದರೆ ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ಮಿಶ್ರಣ ನೀಲಿಯಾಗಿಯೇ ಇರುತ್ತದೆ","fs.2b":"ನೇರಳೆ ಬಣ್ಣ ಪ್ರೋಟೀನ್ ಇರುವುದನ್ನು ತೋರಿಸುತ್ತದೆ","fa.2":"ಪ್ರೋಟೀನ್",
  "fq.3":"ಜಜ್ಜಿದ ಕಡಲೆಕಾಯಿಯನ್ನು ಕಾಗದದ ಮೇಲೆ ಉಜ್ಜುತ್ತಾರೆ. ಕಾಗದದ ಮೇಲೆ ಒಣಗದ, ಅರೆಪಾರದರ್ಶಕ ಎಣ್ಣೆಯ ಕಲೆ ಕಾಣುತ್ತದೆ. ಯಾವ ಪೋಷಕಾಂಶ ಇದೆ?",
  "fs.3a":"ನೀರಿನ ಕಲೆ ಒಣಗಿ ಮಾಯವಾಗುತ್ತದೆ","fs.3b":"ಅರೆಪಾರದರ್ಶಕವಾಗಿಯೇ ಉಳಿಯುವ ಎಣ್ಣೆಯ ಕಲೆ ಕೊಬ್ಬನ್ನು ತೋರಿಸುತ್ತದೆ","fa.3":"ಕೊಬ್ಬು"
 }
},
kw:{
  en:{law:["nutrient","balanced diet","balanced plate","components of food","carbohydrate","roughage","deficiency disease","food test","healthy eating","mindful eating"],
    nu:["nutrient","balanced diet","balanced plate","deficiency","food test","roughage","components of food","millet"],
    ex:{thali:["thali","dal","midday meal","sabzi"],millet:["ragi","millet","jowar","bajra"],lunchbox:["school lunch","lunchbox","sandwich"],snack:["junk food","chips","soda","food label"],lab:["food test","iodine test","test for starch","test for protein"],clinic:["deficiency","scurvy","rickets","goitre","goiter","anaemia","anemia"]},
    tests:["food test","iodine","test for starch","test for protein","copper sulphate","copper sulfate"],defic:["deficiency","scurvy","rickets","goitre","goiter","anaemia","anemia","night blindness"],plate:["balanced plate","balanced diet"],
    carb:["carb"],prot:["protein"],fat:["fat"],param:{cb:["carbohydrate"],pr:["protein"],ft:["fat"]}},
  es:{law:["nutriente","dieta equilibrada","plato equilibrado","carbohidrato","fibra alimentaria","enfermedad por carencia","prueba de alimentos","comida saludable"],
    nu:["nutriente","dieta equilibrada","plato equilibrado","carencia","prueba de alimentos","mijo"],
    ex:{thali:["thali","dal","comida escolar india"],millet:["ragi","mijo","sorgo"],lunchbox:["almuerzo escolar","sándwich","lonchera"],snack:["comida chatarra","papas fritas","refresco","etiqueta"],lab:["prueba de alimentos","prueba del yodo","almidón"],clinic:["carencia","escorbuto","raquitismo","bocio","anemia"]},
    tests:["prueba de alimentos","yodo","almidón","sulfato de cobre"],defic:["carencia","escorbuto","raquitismo","bocio","anemia","ceguera nocturna"],plate:["plato equilibrado","dieta equilibrada"],
    carb:["carbohidrato"],prot:["proteína"],fat:["grasa"],param:{cb:["carbohidrato"],pr:["proteína"],ft:["grasa"]}},
  hi:{law:["पोषक तत्व","संतुलित आहार","संतुलित थाली","कार्बोहाइड्रेट","रूक्षांश","अभावजन्य रोग","भोजन परीक्षण","भोजन के घटक"],
    nu:["पोषक तत्व","संतुलित आहार","अभावजन्य","भोजन परीक्षण","भोजन के पोषक","मोटे अनाज"],
    ex:{thali:["थाली","दाल","मध्याह्न भोजन"],millet:["रागी","बाजरा","ज्वार","मोटे अनाज"],lunchbox:["स्कूल का लंच","सैंडविच"],snack:["जंक फ़ूड","जंक फूड","चिप्स"],lab:["आयोडीन","मंड की जाँच","परीक्षण"],clinic:["स्कर्वी","रिकेट्स","घेंघा","रक्ताल्पता","अभावजन्य"]},
    tests:["आयोडीन","मंड की जाँच","कॉपर सल्फ़ेट"],defic:["स्कर्वी","रिकेट्स","घेंघा","रक्ताल्पता","अभावजन्य","रतौंधी"],plate:["संतुलित थाली"],
    carb:["कार्बोहाइड्रेट"],prot:["प्रोटीन"],fat:["वसा"],param:{cb:["कार्बोहाइड्रेट"],pr:["प्रोटीन"],ft:["वसा"]}},
  te:{law:["పోషకాలు","సమతుల ఆహారం","సమతుల పళ్లెం","పిండిపదార్థ","మాంసకృత్తు","లోపం వ్యాధు","ఆహార పరీక్ష","పీచుపదార్థ"],
    nu:["పోషకాలు","సమతుల ఆహారం","లోపం వ్యాధు","ఆహార పరీక్ష","చిరుధాన్య"],
    ex:{thali:["అన్నం","పప్పు","మధ్యాహ్న భోజనం"],millet:["రాగి","జొన్న","సజ్జ","చిరుధాన్య"],lunchbox:["బడి లంచ్","శాండ్‌విచ్"],snack:["జంక్ ఫుడ్","చిప్స్","కూల్ డ్రింక్"],lab:["అయోడిన్","ఆహార పరీక్ష"],clinic:["స్కర్వీ","రికెట్స్","గాయిటర్","రక్తహీనత","లోపం వ్యాధు"]},
    tests:["అయోడిన్","ఆహార పరీక్ష","కాపర్ సల్ఫేట్"],defic:["స్కర్వీ","రికెట్స్","గాయిటర్","రక్తహీనత","లోపం వ్యాధు","రేచీకటి"],plate:["సమతుల పళ్లెం"],
    carb:["పిండిపదార్థ"],prot:["మాంసకృత్తు"],fat:["కొవ్వు"],param:{cb:["పిండిపదార్థం"],pr:["మాంసకృత్తులు"],ft:["కొవ్వు"]}},
  ta:{law:["ஊட்டச்சத்து","சரிவிகித உணவு","சரிவிகிதத் தட்டு","கார்போஹைட்ரேட்","நார்ச்சத்து","குறைபாட்டு நோய்","உணவுச் சோதனை"],
    nu:["ஊட்டச்சத்து","சரிவிகித","குறைபாட்டு நோய்","உணவுச் சோதனை","சிறுதானிய"],
    ex:{thali:["சோறு","பருப்பு","மதிய உணவுத் திட்ட"],millet:["கேழ்வரகு","சோளம்","கம்பு","சிறுதானிய"],lunchbox:["பள்ளி மதிய உணவு","சாண்ட்விச்"],snack:["நொறுக்குத் தீனி","சிப்ஸ்","குளிர்பான"],lab:["அயோடின்","உணவுச் சோதனை"],clinic:["ஸ்கர்வி","ரிக்கெட்ஸ்","கண்டக்கழலை","இரத்தசோகை","குறைபாட்டு நோய்"]},
    tests:["அயோடின்","உணவுச் சோதனை","காப்பர் சல்பேட்"],defic:["ஸ்கர்வி","ரிக்கெட்ஸ்","கண்டக்கழலை","இரத்தசோகை","குறைபாட்டு நோய்","மாலைக்கண்"],plate:["சரிவிகிதத் தட்டு"],
    carb:["கார்போஹைட்ரேட்"],prot:["புரத"],fat:["கொழுப்பு"],param:{cb:["கார்போஹைட்ரேட்"],pr:["புரதம்"],ft:["கொழுப்பு"]}},
  kn:{law:["ಪೋಷಕಾಂಶ","ಸಮತೋಲಿತ ಆಹಾರ","ಸಮತೋಲಿತ ತಟ್ಟೆ","ಕಾರ್ಬೋಹೈಡ್ರೇಟ್","ಕೊರತೆ ರೋಗ","ಆಹಾರ ಪರೀಕ್ಷೆ","ನಾರಿನಂಶ"],
    nu:["ಪೋಷಕಾಂಶ","ಸಮತೋಲಿತ","ಕೊರತೆ ರೋಗ","ಆಹಾರ ಪರೀಕ್ಷೆ","ಸಿರಿಧಾನ್ಯ"],
    ex:{thali:["ಅನ್ನ","ಬೇಳೆ","ಬಿಸಿಯೂಟ"],millet:["ರಾಗಿ","ಜೋಳ","ಸಜ್ಜೆ","ಸಿರಿಧಾನ್ಯ"],lunchbox:["ಶಾಲಾ ಊಟ","ಸ್ಯಾಂಡ್‌ವಿಚ್"],snack:["ಜಂಕ್ ಫುಡ್","ಚಿಪ್ಸ್","ತಂಪು ಪಾನೀಯ"],lab:["ಅಯೋಡಿನ್","ಆಹಾರ ಪರೀಕ್ಷೆ","ಪಿಷ್ಟದ ಪರೀಕ್ಷೆ"],clinic:["ಸ್ಕರ್ವಿ","ರಿಕೆಟ್ಸ್","ಗಳಗಂಡ","ರಕ್ತಹೀನತೆ","ಕೊರತೆ ರೋಗ"]},
    tests:["ಅಯೋಡಿನ್","ಆಹಾರ ಪರೀಕ್ಷೆ","ತಾಮ್ರದ ಸಲ್ಫೇಟ್","ಪಿಷ್ಟದ ಪರೀಕ್ಷೆ"],defic:["ಸ್ಕರ್ವಿ","ರಿಕೆಟ್ಸ್","ಗಳಗಂಡ","ರಕ್ತಹೀನತೆ","ಕೊರತೆ ರೋಗ","ಇರುಳುಗುರುಡು"],plate:["ಸಮತೋಲಿತ ತಟ್ಟೆ"],
    carb:["ಕಾರ್ಬೋಹೈಡ್ರೇಟ್"],prot:["ಪ್ರೋಟೀನ್"],fat:["ಕೊಬ್ಬು"],param:{cb:["ಕಾರ್ಬೋಹೈಡ್ರೇಟ್"],pr:["ಪ್ರೋಟೀನ್"],ft:["ಕೊಬ್ಬು"]}}
}
});
function mix(a,b,k){ const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)); const A=h(a), B=h(b); return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'; }
})(window.TB);
