// Mineral Nutrition in Plants (N, P, K) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,arrow,pick}=TB;
const ID='plantnutrition', tx=TB.tr(ID);
// law of the minimum: growth is set by the scarcest nutrient (each as % of what the crop needs); water and light kept at 100 %
function grow(p){ const N=+p.N||0, P=+p.P||0, K=+p.K||0, g=Math.max(0,Math.min(N,P,K,100));
  const lim=g>=100?'none':N<=P&&N<=K?'N':P<=K?'P':'K', over=Math.max(N,P,K); return {N,P,K,g,lim,over}; }
const LEAF=[[0.18,-1],[0.3,1],[0.45,-1],[0.58,1],[0.72,-1],[0.84,1]];
const NUT=['N','P','K'], NCOL={N:'#43a047',P:'#8e24aa',K:'#fb8c00'};
TB.topic({
id:ID, subj:'bio', ord:44, 
hint:[],
// NPK / deficiency / hydroponic words: beat the carbon & nitrogen cycle topic (pulses, nodules) and crop-yield words
route:[{kw:'pn',s:8}],
formula:'G = min(N, P, K)',
params:{ N:{l:'p.N',u:'%',min:0,max:150,step:5}, P:{l:'p.P',u:'%',min:0,max:150,step:5}, K:{l:'p.K',u:'%',min:0,max:150,step:5} },
examples:[
  {id:'yellow',set:{N:30,P:90,K:90}},
  {id:'bag',set:{N:60,P:100,K:100}},
  {id:'hydro',set:{N:100,P:100,K:100}},
  {id:'pulses',set:{N:100,P:60,K:90}}
],
calc(p){ return grow(p); },
vals(p,r){ return [[tx('p.N'),fmt(r.N)+' %'],[tx('p.P'),fmt(r.P)+' %'],[tx('p.K'),fmt(r.K)+' %'],[tx('v.g'),fmt(r.g)+' %'],[tx('v.lim'),tx('n.'+r.lim)],[tx('v.sym'),tx('sym.'+r.lim)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), none=r.lim==='none';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={N:fmt(r.N),P:fmt(r.P),K:fmt(r.K),g:fmt(r.g),nut:tx('n.'+r.lim),sym:tx('sym.'+r.lim),over:fmt(r.over)};
  out.push(S('s.'+ex.id)+' '+S(ex.id==='hydro'?'giveW':'giveS',v));
  out.push(S('idea'));
  out.push(none?S('allOk',v):S(r.g<=0?'noGrow':'grows',v));
  out.push((none?S('noneSee'):S('see',v))+(r.over>130?' '+S('over',v):'')+(ex.id==='pulses'?' '+S('pulses'):''));
  out.push(none?S('tryNone'):S('tryLim',v));
  return out; },
talk(p,r,ex){ return [tx('t1',{n:fmt(r.N),p:fmt(r.P),k:fmt(r.K),g:fmt(r.g)}),tx('t2.'+r.lim),tx('t3.'+ex.id),r.over>130?tx('t4.over',{x:fmt(r.over)}):tx('t4'),tx('t5',{n:fmt(r.N)})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, gr=fin?1:clamp(0.35+0.65*((t%7)/5),0,1);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='yellow'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,320,466); c.fillStyle='#bcaaa4'; c.fillRect(10,420,320,110); c.fillStyle='#8d6e63'; c.fillRect(10,410,320,12);
    c.fillStyle='#d84315'; c.beginPath(); c.moveTo(110,410); c.lineTo(230,410); c.lineTo(215,320); c.lineTo(125,320); c.fill();
    c.strokeStyle='#7cb342'; c.lineWidth=4; c.beginPath(); c.moveTo(170,320); c.lineTo(170,200); c.stroke();
    [[140,290,'#cddc39'],[200,270,'#fdd835'],[145,240,'#9ccc65'],[195,220,'#7cb342']].forEach(([x,y,col])=>{ c.fillStyle=col; c.beginPath(); c.ellipse(x,y,26,10,x<170?0.4:-0.4,0,7); c.fill(); });
    c.fillStyle='#4fc3f7'; for(let k=0;k<4;k++){ const y=150+((tt*70+k*30)%120); c.beginPath(); c.arc(262-k*4,y,3,0,7); c.fill(); }
    c.fillStyle='#78909c'; rr(c,240,110,60,36,8); c.fill(); c.fillRect(220,118,24,8); }
  else if(id==='bag'){ c.fillStyle='#e8f5e9'; c.fillRect(10,64,320,466); c.fillStyle='#795548'; c.fillRect(10,440,320,90);
    c.fillStyle='#f5f5f5'; rr(c,60,150,170,250,18); c.fill(); c.strokeStyle='#2e7d32'; c.lineWidth=4; c.stroke();
    c.fillStyle='#2e7d32'; c.font='900 34px '+CF; c.textAlign='center'; c.fillText('10-26-26',145,250,160); c.font='800 22px '+CF; c.fillText('N - P - K',145,290,160); c.fillText('50 kg',145,360,160);
    c.fillStyle='#eceff1'; for(let k=0;k<10;k++){ const f=((tt*0.7+k/10)%1); c.beginPath(); c.arc(250+30*f+(k%3)*8,170+250*f,3.5,0,7); c.fill(); } }
  else if(id==='hydro'){ c.fillStyle='#e3f2fd'; c.fillRect(10,64,320,466);
    for(let row=0;row<3;row++){ const y=170+row*110; c.fillStyle='#eceff1'; rr(c,30,y,280,26,12); c.fill(); c.fillStyle='rgba(41,182,246,0.6)'; c.fillRect(36,y+14,268,8);
      for(let k=0;k<5;k++){ const x=60+k*55; c.fillStyle='#66bb6a'; c.beginPath(); c.arc(x,y-10,18,0,7); c.fill(); c.fillStyle='#a5d6a7'; c.beginPath(); c.arc(x-6,y-14,8,0,7); c.fill();
        c.strokeStyle='#fffde7'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y+12); c.lineTo(x-4,y+40); c.moveTo(x,y+12); c.lineTo(x+5,y+38); c.stroke(); }
      c.fillStyle='rgba(255,255,255,0.9)'; for(let k=0;k<4;k++){ const x=36+((tt*60+k*70+row*30)%268); c.beginPath(); c.arc(x,y+18,2.5,0,7); c.fill(); } } }
  else { c.fillStyle='#e1f5fe'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,260,320,270);
    for(let k=0;k<4;k++){ const x=60+k*72; c.strokeStyle='#558b2f'; c.lineWidth=3; c.beginPath(); c.moveTo(x,260); c.lineTo(x,190); c.stroke(); c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(x-10,205,12,5,0.5,0,7); c.ellipse(x+10,215,12,5,-0.5,0,7); c.fill();
      c.strokeStyle='#d7ccc8'; c.lineWidth=2; c.beginPath(); c.moveTo(x,260); c.lineTo(x,360); c.moveTo(x,300); c.lineTo(x-20,340); c.moveTo(x,320); c.lineTo(x+18,350); c.stroke();
      c.fillStyle='#f48fb1'; [[x-8,318],[x+9,336],[x,350],[x-16,336]].forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,4.5,0,7); c.fill(); }); }
    const f=fin?1:(tt%3)/3; arrow(c,170,110,170,110+120*f+10,'#1565c0','',4); label(c,'N₂',200,120,'#1565c0',14); }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- middle: one plant; its size follows the scarcest nutrient, its leaves show the symptoms
  const gx=490, soil=380, hyd=id==='hydro';
  c.fillStyle=THEME.panel; rr(c,340,64,300,466,14); c.fill();
  c.fillStyle=hyd?'rgba(41,182,246,0.45)':'#6d4c41'; c.fillRect(350,soil,280,140);
  const rootL=(30+90*clamp(r.P/100,0,1))*gr; c.strokeStyle=hyd?'#fffde7':'#d7ccc8'; c.lineWidth=3;
  for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(gx,soil); c.quadraticCurveTo(gx+k*18,soil+rootL*0.5,gx+k*30,soil+rootL*(1-Math.abs(k)*0.12)); c.stroke(); }
  if(id==='pulses'){ c.fillStyle='#f48fb1'; for(let k=-2;k<=2;k++){ c.beginPath(); c.arc(gx+k*20,soil+rootL*0.6,5,0,7); c.fill(); } }
  const hS=(50+210*r.g/100)*gr; c.strokeStyle=r.K<70?'#9e9d24':'#2e7d32'; c.lineWidth=5; c.beginPath(); c.moveTo(gx,soil); c.lineTo(gx,soil-hS); c.stroke();
  LEAF.forEach(([f,s],i)=>{ const y=soil-hS*f, x=gx+s*30, old=i<3, sz=(18+22*r.g/100)*(0.7+0.3*gr);
    let col='#43a047'; if(r.N<70&&(old||r.N<35)) col=r.N<35?'#fdd835':'#c0ca33'; else if(r.P<70&&old) col=r.P<35?'#6a1b9a':'#7b5e8c';
    c.fillStyle=col; c.beginPath(); c.ellipse(x,y,sz,sz*0.38,s*-0.35,0,7); c.fill();
    if(r.K<70&&old){ c.strokeStyle='#6d4c41'; c.lineWidth=r.K<35?5:3; c.stroke(); } });
  if(r.g>=60){ c.fillStyle=id==='hydro'?'#81c784':'#fdd835'; c.beginPath(); c.arc(gx,soil-hS-10,10+6*gr,0,7); c.fill(); }
  label(c,tx('sym.'+r.lim),gx,100,r.lim==='none'?THEME.good:THEME.force,13);
  label(c,tx('c.size',{g:fmt(r.g)}),gx,506,THEME.ink,14);
  // ---- right: the barrel holds water only up to its shortest stave
  readout(c,[tx('c.g'),`${tx('c.min')}(${fmt(r.N)}, ${fmt(r.P)}, ${fmt(r.K)}, 100) = ${fmt(r.g)} %`],652,10);
  const bx=690, bw=230, by=470, bh=300, Hs=v=>bh*clamp(v,0,150)/150, st=[['N',r.N],['P',r.P],['K',r.K],['o',100]], sw=bw/st.length;
  c.fillStyle=THEME.panel; rr(c,652,108,300,420,12); c.fill();
  const lvl=Hs(r.g)*(fin?1:clamp((t%6)/3,0,1)); c.fillStyle='rgba(41,182,246,0.55)'; c.fillRect(bx,by-lvl,bw,lvl);
  st.forEach(([k,v],i)=>{ const x=bx+i*sw, h=Hs(v); c.fillStyle=k==='o'?'#a1887f':NCOL[k]; c.globalAlpha=0.85; c.fillRect(x+3,by-h,sw-6,h); c.globalAlpha=1;
    c.fillStyle='#fff'; c.font='900 20px '+CF; c.textAlign='center'; if(k!=='o') c.fillText(k,x+sw/2,by-12);
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(k==='o'?tx('c.other'):fmt(v)+' %',x+sw/2,by-h-8,sw); });
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(bx-6,by); c.lineTo(bx+bw+6,by); c.stroke();
  c.setLineDash([5,4]); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(bx-6,by-Hs(100)); c.lineTo(bx+bw+6,by-Hs(100)); c.stroke(); c.setLineDash([]);
  label(c,tx('c.need'),bx+bw/2,by-Hs(100)-14,THEME.gold,12);
  label(c,tx('c.lim',{x:tx('n.'+r.lim)}),801,500,r.lim==='none'?THEME.good:THEME.force,14);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{n:fmt(r.N),p:fmt(r.P),k:fmt(r.K)}),steps:[tx('s1a',{n:fmt(r.N),p:fmt(r.P),k:fmt(r.K)}),`= ${fmt(r.g)} %`],ans:tx('a1',{g:fmt(r.g),x:tx('n.'+r.lim)})};
  const L=pick([[10,26,26],[12,32,16],[19,19,19],[20,20,0]]), b=pick([25,50]), kgN=L[0]*b/100;
  const q2={q:tx('q2',{b,l:L.join('-')}),steps:[tx('s2a',{n:L[0]}),`${L[0]} % × ${b} kg = ${fmt(kgN)} kg`],ans:tx('a2',{x:fmt(kgN)})};
  const need=pick([23,46,69,92]), u=need/0.46;
  const q3={q:tx('q3',{n:need}),steps:[tx('s3a'),`${need} ÷ 0.46 = ${fmt(u)} kg`],ans:tx('a3',{u:fmt(u)})};
  const s=pick(['N','P','K']);
  const q4={q:tx('q4.'+s),steps:[tx('s4.'+s),tx('s4b')],ans:tx('a4',{x:tx('n.'+s)})};
  const N5=pick([60,80,100,120,150]), f5=pick([20,25,40,50]), x5=N5*f5/100, u5=x5/0.46;
  const q5={q:tx('q5',{N:N5,f:f5}),steps:[tx('s5a',{N:N5,f:f5,x:fmt(x5)}),`${fmt(x5)} ÷ 0.46 = ${fmt(u5,0)} kg`],ans:tx('a5',{u:fmt(u5,0)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{}; let prev=0;
  const last=(s,l)=>Math.max(-1,...(l||[]).map(w=>s.lastIndexOf(w)));
  const first=(s,l)=>{ let b=-1; (l||[]).forEach(w=>{ const i=s.indexOf(w); if(i>=0&&(b<0||i<b)) b=i; }); return b; };
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=raw.slice(prev,n.at); prev=n.at+String(n.v).length;
    if(a[0]!=='%'||n.kind) return;
    let best=null, bi=-1; const m=b.match(/(^|[^a-z])([npk])\s*[=:]?\s*$/); if(m) best=m[2].toUpperCase();
    else { [['N',K.nw],['P',K.pw],['K',K.kk]].forEach(([k,l])=>{ const i=last(b,l); if(i>bi){ bi=i; best=k; } }); if(bi<0) best=null; }
    if(!best){ const A=a.slice(1,30); let ai=1e9; [['N',K.nw],['P',K.pw],['K',K.kk]].forEach(([k,l])=>{ const i=first(A,l); if(i>=0&&i<ai){ ai=i; best=k; } }); }
    if(best){ setP(best,n.v); n.kind='used'; } }); },
tests:[
  ["en","yellow leaves on a balcony plant: nitrogen 30 %, phosphorus 90 %, potassium 90 %","yellow",{"N":30,"P":90,"K":90}],
  ["en","NPK fertiliser bag label for a farm: N 60 %, P 100 %, K 100 %","bag",{"N":60,"P":100,"K":100}],
  ["en","hydroponic lettuce with every nutrient at 100 %","hydro",{"N":100}],
  ["en","pulses with root nodules need no nitrogen fertiliser; phosphorus only 60 %","pulses",{"P":60}],
  ["es","hojas amarillas en una maceta: nitrógeno 30 %, fósforo 90 %, potasio 90 %","yellow",{"N":30,"P":90,"K":90}],
  ["es","lechuga hidropónica, potasio 80 %","hydro",{"K":80}],
  ["hi","गमले के पौधे की पत्तियाँ पीली: नाइट्रोजन 30 %, फॉस्फोरस 90 %","yellow",{"N":30,"P":90}],
  ["hi","दलहन की जड़ों में ग्रंथिकाएँ, नाइट्रोजन उर्वरक कम, फॉस्फोरस 60 %","pulses",{"P":60}],
  ["te","ఆకులు పసుపు రంగులోకి: నత్రజని 30 %, భాస్వరం 90 %, పొటాషియం 90 %","yellow",{"N":30,"P":90,"K":90}],
  ["te","ఎరువుల సంచి: నత్రజని 60 %","bag",{"N":60}],
  ["ta","மண்ணில்லா வேளாண்மையில் லெட்யூஸ், சாம்பல்சத்து 80 %","hydro",{"K":80}],
  ["ta","பயறு வகைகளின் வேர் முடிச்சுகள், பாஸ்பரஸ் 60 %","pulses",{"P":60}],
  ["kn","ರಸಗೊಬ್ಬರ ಚೀಲ: ಸಾರಜನಕ 60 %, ರಂಜಕ 100 %","bag",{"N":60,"P":100}],
  ["kn","ಹಳದಿ ಎಲೆಗಳು: ಸಾರಜನಕ 30 %","yellow",{"N":30}]
],
i18n:{
 en:{
  "sw.s.yellow":"A plant on the balcony has yellow leaves.","sw.s.bag":"A farmer reads a fertiliser bag before feeding the field.","sw.s.hydro":"Lettuce grows with its roots in water that carries minerals (hydroponics).","sw.s.pulses":"Pulses (gram, lentils, beans) grow in a field.","sw.giveS":"The soil gives {N} % of the nitrogen (N), {P} % of the phosphorus (P) and {K} % of the potassium (K) the plant needs.","sw.giveW":"The water gives {N} % of the nitrogen (N), {P} % of the phosphorus (P) and {K} % of the potassium (K) the plant needs.","sw.idea":"Plants make their own food, but they also need <b>minerals</b> from the soil. The one that is <b>shortest</b> sets how well the plant grows, like a barrel that holds water only up to its shortest plank.","sw.allOk":"The smallest of {N}, {P} and {K} is at least 100 %, so nothing is short: <b>100 %</b> growth.","sw.noGrow":"The smallest of {N}, {P} and {K} is {g}, so the plant <b>cannot grow</b> at all. It is short of <b>{nut}</b>.","sw.grows":"The smallest of {N}, {P} and {K} is {g}, so the plant grows only <b>{g} %</b> as well as it could. It is short of <b>{nut}</b>.","sw.noneSee":"Leaves stay healthy and green. More fertiliser will not help now; water or light sets the limit.","sw.see":"What you see: {sym}. Adding more of the other minerals will not help.","sw.over":"And {over} % is too much: extra fertiliser can burn roots and wash into rivers.","sw.pulses":"Pulses have bacteria in root bumps (nodules) that take nitrogen from the air.","sw.tryNone":"Try it: lower one mineral slider below 100 % and watch the plant shrink and the \"limited by\" label change.","sw.tryLim":"Try it: raise the {nut} slider and watch the plant grow and the \"limited by\" label change.",
  "t5":"Biofertilisers are living microbes that add nutrients: Rhizobium in the root nodules of pulses fixes nitrogen; free-living Azotobacter and Azospirillum fix it in the soil; cyanobacteria such as Anabaena, Nostoc and Oscillatoria (and Azolla with Anabaena) feed paddy fields; mycorrhiza fungi (Glomus) help roots take up phosphorus. Here the soil has {n} % of the nitrogen the crop needs.",
  "q5":"A farmer needs {N} kg of nitrogen per hectare. A Rhizobium or Azolla biofertiliser supplies {f} % of it. Urea is 46 % nitrogen. How much urea is saved per hectare?",
  "s5a":"Nitrogen from the biofertiliser: {N} × {f} % = {x} kg",
  "a5":"about {u} kg of urea per hectare",
  "name":"Mineral Nutrition in Plants (N, P, K)","short":"G = min(N, P, K)","c.min":"min",
  "fsub":"each nutrient as a percentage of what the plant needs; the scarcest one sets the growth (Liebig's law of the minimum)",
  "idea":"Plants make their own food, but they need minerals from the soil: nitrogen (N), phosphorus (P) and potassium (K) in the largest amounts. A shortage of any one shows as a typical symptom and slows growth, however much of the others there is.",
  "p.N":"nitrogen (N)","p.P":"phosphorus (P)","p.K":"potassium (K)",
  "ex.yellow":"🍂 Yellow leaves on a balcony plant","ex.bag":"🛍️ A fertiliser bag on the farm","ex.hydro":"💧 Hydroponic lettuce","ex.pulses":"🫘 Pulses fixing nitrogen",
  "v.g":"growth (of full)","v.lim":"limiting nutrient","v.sym":"what you see",
  "n.N":"nitrogen","n.P":"phosphorus","n.K":"potassium","n.none":"none",
  "sym.N":"older leaves turn yellow","sym.P":"dark purplish leaves, weak roots","sym.K":"brown leaf edges","sym.none":"healthy green leaves",
  "t1":"N {n} %, P {p} %, K {k} %: the plant can grow only as well as its scarcest nutrient allows: {g} % of full growth.",
  "t2.N":"Short of nitrogen: the older leaves turn yellow first (chlorosis) and the plant stays small. Nitrogen builds proteins and chlorophyll.",
  "t2.P":"Short of phosphorus: dark, purplish leaves and weak roots. Phosphorus helps roots, flowers and energy transfer in cells.",
  "t2.K":"Short of potassium: brown, scorched leaf edges and weak stems. Potassium controls water and the opening of stomata.",
  "t2.none":"No shortage: more fertiliser will not help now; something else, such as water or light, sets the limit.",
  "t3.yellow":"Yellow lower leaves in a pot often mean the soil has run out of nitrogen. Compost or a little nitrogen fertiliser brings the green back in new leaves.",
  "t3.bag":"The three numbers on a bag are the percentages of N, P (as P₂O₅) and K (as K₂O). A soil test tells the farmer which one is really needed.",
  "t3.hydro":"Hydroponic lettuce grows with its roots in water that carries every mineral it needs, so nothing is short and no soil is used.",
  "t3.pulses":"Pulses such as gram, lentils and beans have root nodules with bacteria that fix nitrogen from the air, so they need little nitrogen fertiliser and enrich the soil.",
  "t4":"Ask: why does extra potassium not help a plant that is short of nitrogen? (Like a barrel, it holds water only up to its shortest stave.)",
  "t4.over":"{x} % is too much: extra fertiliser can burn roots and wash into rivers and lakes, where it feeds algae.",
  "c.set.yellow":"Balcony pot","c.set.bag":"Farm: fertiliser bag","c.set.hydro":"Hydroponic lettuce","c.set.pulses":"Pulses: root nodules",
  "c.size":"plant size: {g} %","c.g":"growth = the shortest stave","c.other":"water, light","c.need":"full need (100 %)","c.lim":"limited by: {x}",
  "q1":"On the board: N {n} %, P {p} %, K {k} % of what the plant needs. How well can it grow, and which nutrient limits it?",
  "s1a":"Growth is set by the scarcest nutrient: min({n}, {p}, {k}, 100)",
  "a1":"{g} % of full growth; limiting nutrient: {x}",
  "q2":"A {b} kg fertiliser bag is labelled {l} (N-P-K). How many kg of nitrogen does it hold?",
  "s2a":"The first number is the percentage of nitrogen: {n} %",
  "a2":"{x} kg of nitrogen",
  "q3":"A field needs {n} kg of nitrogen. Urea is 46 % nitrogen. How much urea is needed?",
  "s3a":"Urea mass × 0.46 = nitrogen needed, so urea = nitrogen ÷ 0.46",
  "a3":"{u} kg of urea",
  "q4.N":"A plant's older leaves turn yellow while the new ones stay green. Which nutrient is it short of?",
  "q4.P":"A plant has dark purplish leaves and poor roots. Which nutrient is it short of?",
  "q4.K":"A plant's older leaves have brown, scorched edges. Which nutrient is it short of?",
  "s4.N":"Yellowing of older leaves (chlorosis): the plant moves nitrogen to its new leaves",
  "s4.P":"Purple colour and weak roots: phosphorus is needed for roots and energy transfer",
  "s4.K":"Scorched edges: potassium controls water in the leaf",
  "s4b":"A soil test confirms it before adding fertiliser",
  "a4":"{x}"
 },
 es:{
  "sw.s.yellow":"Una planta del balcón tiene las hojas amarillas.","sw.s.bag":"Un agricultor lee un saco de fertilizante antes de abonar el campo.","sw.s.hydro":"Una lechuga crece con las raíces en agua que lleva minerales (hidroponía).","sw.s.pulses":"Unas legumbres (garbanzos, lentejas, frijoles) crecen en un campo.","sw.giveS":"El suelo da el {N} % del nitrógeno (N), el {P} % del fósforo (P) y el {K} % del potasio (K) que la planta necesita.","sw.giveW":"El agua da el {N} % del nitrógeno (N), el {P} % del fósforo (P) y el {K} % del potasio (K) que la planta necesita.","sw.idea":"Las plantas fabrican su propio alimento, pero también necesitan <b>minerales</b> del suelo. El que <b>más falta</b> decide cuánto crece la planta, como un barril que solo guarda agua hasta su tabla más corta.","sw.allOk":"El menor de {N}, {P} y {K} es al menos 100 %, así que no falta nada: crecimiento del <b>100 %</b>.","sw.noGrow":"El menor de {N}, {P} y {K} es {g}, así que la planta <b>no puede crecer</b> nada. Le falta <b>{nut}</b>.","sw.grows":"El menor de {N}, {P} y {K} es {g}, así que la planta crece solo al <b>{g} %</b> de lo que podría. Le falta <b>{nut}</b>.","sw.noneSee":"Las hojas siguen sanas y verdes. Más fertilizante no ayudará ahora; el límite lo pone el agua o la luz.","sw.see":"Lo que se ve: {sym}. Añadir más de los otros minerales no ayudará.","sw.over":"Y un {over} % es demasiado: el fertilizante de más puede quemar las raíces y acabar en los ríos.","sw.pulses":"Las legumbres tienen bacterias en bultitos de la raíz (nódulos) que toman nitrógeno del aire.","sw.tryNone":"Pruébalo: baja un control de mineral por debajo del 100 % y mira cómo la planta se encoge y cambia la etiqueta \"limita\".","sw.tryLim":"Pruébalo: sube el control de {nut} y mira cómo la planta crece y cambia la etiqueta \"limita\".",
  "t5":"Los biofertilizantes son microbios vivos que aportan nutrientes: Rhizobium, en los nódulos de las raíces de las legumbres, fija nitrógeno; Azotobacter y Azospirillum, libres en el suelo, también lo fijan; cianobacterias como Anabaena, Nostoc y Oscillatoria (y Azolla con Anabaena) abonan los arrozales; los hongos micorrícicos (Glomus) ayudan a las raíces a tomar fósforo. Aquí el suelo tiene el {n} % del nitrógeno que necesita el cultivo.",
  "q5":"Un agricultor necesita {N} kg de nitrógeno por hectárea. Un biofertilizante de Rhizobium o Azolla aporta el {f} %. La urea tiene un 46 % de nitrógeno. ¿Cuánta urea se ahorra por hectárea?",
  "s5a":"Nitrógeno del biofertilizante: {N} × {f} % = {x} kg",
  "a5":"unos {u} kg de urea por hectárea",
  "name":"Nutrición mineral de las plantas (N, P, K)","short":"G = mín(N, P, K)","c.min":"mín",
  "fsub":"cada nutriente como porcentaje de lo que la planta necesita; el más escaso fija el crecimiento (ley del mínimo de Liebig)",
  "idea":"Las plantas fabrican su alimento, pero necesitan minerales del suelo: nitrógeno (N), fósforo (P) y potasio (K) en las mayores cantidades. La falta de cualquiera da un síntoma típico y frena el crecimiento, por mucho que haya de los otros.",
  "p.N":"nitrógeno (N)","p.P":"fósforo (P)","p.K":"potasio (K)",
  "ex.yellow":"🍂 Hojas amarillas en una maceta","ex.bag":"🛍️ Un saco de fertilizante en la granja","ex.hydro":"💧 Lechuga hidropónica","ex.pulses":"🫘 Legumbres que fijan nitrógeno",
  "v.g":"crecimiento (del total)","v.lim":"nutriente limitante","v.sym":"lo que se ve",
  "n.N":"nitrógeno","n.P":"fósforo","n.K":"potasio","n.none":"ninguno",
  "sym.N":"las hojas viejas amarillean","sym.P":"hojas oscuras moradas, raíces débiles","sym.K":"bordes de hoja marrones","sym.none":"hojas verdes y sanas",
  "t1":"N {n} %, P {p} %, K {k} %: la planta solo crece tanto como le permite su nutriente más escaso: el {g} % del crecimiento total.",
  "t2.N":"Falta nitrógeno: las hojas viejas amarillean primero (clorosis) y la planta queda pequeña. El nitrógeno forma proteínas y clorofila.",
  "t2.P":"Falta fósforo: hojas oscuras y moradas y raíces débiles. El fósforo ayuda a las raíces, las flores y la transferencia de energía en las células.",
  "t2.K":"Falta potasio: bordes de hoja marrones y quemados y tallos débiles. El potasio controla el agua y la apertura de los estomas.",
  "t2.none":"No falta nada: más fertilizante no ayuda ahora; otra cosa, como el agua o la luz, pone el límite.",
  "t3.yellow":"Hojas bajas amarillas en una maceta suelen indicar que el suelo se quedó sin nitrógeno. El compost o un poco de fertilizante nitrogenado devuelve el verde en las hojas nuevas.",
  "t3.bag":"Los tres números de un saco son los porcentajes de N, P (como P₂O₅) y K (como K₂O). Un análisis de suelo dice al agricultor cuál necesita de verdad.",
  "t3.hydro":"La lechuga hidropónica crece con las raíces en agua que lleva todos los minerales que necesita, así que no le falta nada y no usa suelo.",
  "t3.pulses":"Legumbres como garbanzos, lentejas y frijoles tienen nódulos en las raíces con bacterias que fijan el nitrógeno del aire; necesitan poco fertilizante nitrogenado y enriquecen el suelo.",
  "t4":"Pregunta: ¿por qué el potasio extra no ayuda a una planta a la que le falta nitrógeno? (Como un barril, solo retiene agua hasta su duela más corta).",
  "t4.over":"{x} % es demasiado: el fertilizante de más puede quemar las raíces y llegar a ríos y lagos, donde alimenta a las algas.",
  "c.set.yellow":"Maceta del balcón","c.set.bag":"Granja: saco de fertilizante","c.set.hydro":"Lechuga hidropónica","c.set.pulses":"Legumbres: nódulos",
  "c.size":"tamaño de la planta: {g} %","c.g":"crecimiento = la duela más corta","c.other":"agua, luz","c.need":"necesidad total (100 %)","c.lim":"limita: {x}",
  "q1":"En la pizarra: N {n} %, P {p} %, K {k} % de lo que necesita la planta. ¿Cuánto puede crecer y qué nutriente la limita?",
  "s1a":"El crecimiento lo fija el nutriente más escaso: mín({n}, {p}, {k}, 100)",
  "a1":"{g} % del crecimiento total; nutriente limitante: {x}",
  "q2":"Un saco de fertilizante de {b} kg dice {l} (N-P-K). ¿Cuántos kg de nitrógeno contiene?",
  "s2a":"El primer número es el porcentaje de nitrógeno: {n} %",
  "a2":"{x} kg de nitrógeno",
  "q3":"Un campo necesita {n} kg de nitrógeno. La urea tiene un 46 % de nitrógeno. ¿Cuánta urea hace falta?",
  "s3a":"Masa de urea × 0.46 = nitrógeno necesario, así que urea = nitrógeno ÷ 0.46",
  "a3":"{u} kg de urea",
  "q4.N":"Las hojas viejas de una planta amarillean y las nuevas siguen verdes. ¿Qué nutriente le falta?",
  "q4.P":"Una planta tiene hojas oscuras y moradas y raíces pobres. ¿Qué nutriente le falta?",
  "q4.K":"Las hojas viejas de una planta tienen los bordes marrones y quemados. ¿Qué nutriente le falta?",
  "s4.N":"Amarilleo de hojas viejas (clorosis): la planta lleva el nitrógeno a sus hojas nuevas",
  "s4.P":"Color morado y raíces débiles: el fósforo hace falta para las raíces y la energía",
  "s4.K":"Bordes quemados: el potasio controla el agua en la hoja",
  "s4b":"Un análisis de suelo lo confirma antes de echar fertilizante",
  "a4":"{x}"
 },
 hi:{
  "sw.s.yellow":"बालकनी में रखे एक पौधे की पत्तियाँ पीली हैं।","sw.s.bag":"एक किसान खेत में खाद डालने से पहले उर्वरक की बोरी पर लिखी जानकारी पढ़ता है।","sw.s.hydro":"सलाद पत्ता ऐसे पानी में जड़ें डालकर उगता है जिसमें खनिज घुले हैं (जलीय खेती)।","sw.s.pulses":"खेत में दालें (चना, मसूर, सेम) उग रही हैं।","sw.giveS":"मिट्टी पौधे की ज़रूरत का {N} % नाइट्रोजन (N), {P} % फॉस्फोरस (P) और {K} % पोटैशियम (K) देती है।","sw.giveW":"पानी पौधे की ज़रूरत का {N} % नाइट्रोजन (N), {P} % फॉस्फोरस (P) और {K} % पोटैशियम (K) देता है।","sw.idea":"पौधे अपना भोजन खुद बनाते हैं, पर उन्हें मिट्टी से <b>खनिज</b> भी चाहिए। जो खनिज <b>सबसे कम</b> है, वही तय करता है कि पौधा कितना बढ़ेगा, जैसे एक पीपा अपने सबसे छोटे तख़्ते तक ही पानी भर पाता है।","sw.allOk":"{N}, {P} और {K} में सबसे छोटा भी कम से कम 100 % है, इसलिए कुछ कम नहीं है: <b>100 %</b> बढ़त।","sw.noGrow":"{N}, {P} और {K} में सबसे छोटा {g} है, इसलिए पौधा बिलकुल <b>नहीं बढ़ सकता</b>। इसमें <b>{nut}</b> की कमी है।","sw.grows":"{N}, {P} और {K} में सबसे छोटा {g} है, इसलिए पौधा जितना बढ़ सकता था उसका केवल <b>{g} %</b> बढ़ता है। इसमें <b>{nut}</b> की कमी है।","sw.noneSee":"पत्तियाँ स्वस्थ और हरी रहती हैं। अब और उर्वरक से फ़ायदा नहीं होगा; अब सीमा पानी या रोशनी तय करते हैं।","sw.see":"क्या दिखता है: {sym}। दूसरे खनिज और डालने से फ़ायदा नहीं होगा।","sw.over":"और {over} % बहुत ज़्यादा है: ज़्यादा उर्वरक जड़ों को जला सकता है और बहकर नदियों में जा सकता है।","sw.pulses":"दालों की जड़ों की गाँठों (ग्रंथिकाओं) में जीवाणु रहते हैं जो हवा से नाइट्रोजन लेते हैं।","sw.tryNone":"करके देखिए: किसी एक खनिज का स्लाइडर 100 % से नीचे लाइए और देखिए कि पौधा छोटा होता है और \"सीमा\" वाला लेबल बदलता है।","sw.tryLim":"करके देखिए: {nut} वाला स्लाइडर बढ़ाइए और देखिए कि पौधा बढ़ता है और \"सीमा\" वाला लेबल बदलता है।",
  "t5":"जैव उर्वरक जीवित सूक्ष्मजीव हैं जो पोषक जोड़ते हैं: दलहनों की जड़-ग्रंथिकाओं में राइज़ोबियम नाइट्रोजन स्थिर करता है; मुक्तजीवी ऐज़ोटोबैक्टर और ऐज़ोस्पिरिलम मिट्टी में स्थिर करते हैं; ऐनाबीना, नॉस्टॉक, ऑसिलेटोरिया जैसे सायनोबैक्टीरिया (और ऐनाबीना सहित ऐज़ोला) धान के खेतों को पोषण देते हैं; कवकमूल (ग्लोमस) जड़ों को फ़ॉस्फ़ोरस लेने में मदद करता है। यहाँ मिट्टी में फ़सल की ज़रूरत का {n} % नाइट्रोजन है।",
  "q5":"एक किसान को प्रति हेक्टेयर {N} kg नाइट्रोजन चाहिए। राइज़ोबियम या ऐज़ोला जैव उर्वरक उसका {f} % देता है। यूरिया में 46 % नाइट्रोजन है। प्रति हेक्टेयर कितना यूरिया बचता है?",
  "s5a":"जैव उर्वरक से नाइट्रोजन: {N} × {f} % = {x} kg",
  "a5":"प्रति हेक्टेयर लगभग {u} kg यूरिया",
  "name":"पौधों में खनिज पोषण (N, P, K)","short":"G = न्यूनतम(N, P, K)","c.min":"न्यूनतम",
  "fsub":"हर पोषक तत्व, पौधे की ज़रूरत के प्रतिशत के रूप में; सबसे कम वाला तत्व वृद्धि तय करता है (लीबिग का न्यूनतम का नियम)",
  "idea":"पौधे अपना भोजन ख़ुद बनाते हैं, पर उन्हें मिट्टी से खनिज चाहिए: नाइट्रोजन (N), फॉस्फोरस (P) और पोटैशियम (K) सबसे अधिक मात्रा में। इनमें से किसी एक की कमी एक ख़ास लक्षण दिखाती है और वृद्धि रोक देती है, चाहे बाकी कितने भी हों।",
  "p.N":"नाइट्रोजन (N)","p.P":"फॉस्फोरस (P)","p.K":"पोटैशियम (K)",
  "ex.yellow":"🍂 गमले के पौधे की पीली पत्तियाँ","ex.bag":"🛍️ खेत पर उर्वरक की बोरी","ex.hydro":"💧 जलीय खेती में सलाद पत्ता","ex.pulses":"🫘 नाइट्रोजन स्थिर करने वाली दालें",
  "v.g":"वृद्धि (पूरी का)","v.lim":"सीमित करने वाला तत्व","v.sym":"क्या दिखता है",
  "n.N":"नाइट्रोजन","n.P":"फॉस्फोरस","n.K":"पोटैशियम","n.none":"कोई नहीं",
  "sym.N":"पुरानी पत्तियाँ पीली","sym.P":"गहरी बैंगनी पत्तियाँ, कमज़ोर जड़ें","sym.K":"पत्तियों के भूरे किनारे","sym.none":"स्वस्थ हरी पत्तियाँ",
  "t1":"N {n} %, P {p} %, K {k} %: पौधा उतना ही बढ़ सकता है जितना उसका सबसे कम पोषक तत्व अनुमति दे: पूरी वृद्धि का {g} %।",
  "t2.N":"नाइट्रोजन की कमी: पहले पुरानी पत्तियाँ पीली होती हैं (हरिमाहीनता) और पौधा छोटा रह जाता है। नाइट्रोजन से प्रोटीन और पर्णहरित बनते हैं।",
  "t2.P":"फॉस्फोरस की कमी: गहरी, बैंगनी पत्तियाँ और कमज़ोर जड़ें। फॉस्फोरस जड़ों, फूलों और कोशिकाओं में ऊर्जा के स्थानांतरण में मदद करता है।",
  "t2.K":"पोटैशियम की कमी: पत्तियों के किनारे भूरे और झुलसे, तने कमज़ोर। पोटैशियम पानी और रंध्रों के खुलने को नियंत्रित करता है।",
  "t2.none":"कोई कमी नहीं: अभी और उर्वरक से फ़ायदा नहीं; कोई और चीज़, जैसे पानी या प्रकाश, सीमा तय कर रही है।",
  "t3.yellow":"गमले में नीचे की पत्तियाँ पीली होना अक्सर बताता है कि मिट्टी में नाइट्रोजन ख़त्म हो गई है। कंपोस्ट या थोड़ा नाइट्रोजन उर्वरक नई पत्तियों में हरापन लौटा देता है।",
  "t3.bag":"बोरी पर लिखी तीन संख्याएँ N, P (P₂O₅ के रूप में) और K (K₂O के रूप में) के प्रतिशत हैं। मिट्टी की जाँच से किसान जानता है कि असल में किसकी ज़रूरत है।",
  "t3.hydro":"जलीय खेती में सलाद पत्ता की जड़ें ऐसे पानी में रहती हैं जिसमें हर ज़रूरी खनिज घुला होता है, इसलिए किसी चीज़ की कमी नहीं होती और मिट्टी नहीं लगती।",
  "t3.pulses":"चना, मसूर और सेम जैसी दालों की जड़ों में ग्रंथिकाएँ होती हैं जिनमें जीवाणु हवा की नाइट्रोजन स्थिर करते हैं; इन्हें कम नाइट्रोजन उर्वरक चाहिए और ये मिट्टी को उपजाऊ बनाती हैं।",
  "t4":"पूछिए: नाइट्रोजन की कमी वाले पौधे को अतिरिक्त पोटैशियम से फ़ायदा क्यों नहीं होता? (पीपे की तरह, पानी सबसे छोटी पट्टी तक ही रुकता है।)",
  "t4.over":"{x} % बहुत अधिक है: अतिरिक्त उर्वरक जड़ों को जला सकता है और बहकर नदियों-झीलों में जाकर शैवाल को बढ़ाता है।",
  "c.set.yellow":"बालकनी का गमला","c.set.bag":"खेत: उर्वरक की बोरी","c.set.hydro":"जलीय खेती में सलाद पत्ता","c.set.pulses":"दालें: जड़ ग्रंथिकाएँ",
  "c.size":"पौधे का आकार: {g} %","c.g":"वृद्धि = सबसे छोटी पट्टी","c.other":"पानी, प्रकाश","c.need":"पूरी ज़रूरत (100 %)","c.lim":"सीमा: {x}",
  "q1":"बोर्ड पर: पौधे की ज़रूरत का N {n} %, P {p} %, K {k} %। पौधा कितना बढ़ सकता है, और कौन सा तत्व उसे सीमित करता है?",
  "s1a":"वृद्धि सबसे कम पोषक तत्व से तय होती है: न्यूनतम({n}, {p}, {k}, 100)",
  "a1":"पूरी वृद्धि का {g} %; सीमित करने वाला तत्व: {x}",
  "q2":"{b} kg की उर्वरक बोरी पर {l} (N-P-K) लिखा है। इसमें कितने kg नाइट्रोजन है?",
  "s2a":"पहली संख्या नाइट्रोजन का प्रतिशत है: {n} %",
  "a2":"{x} kg नाइट्रोजन",
  "q3":"एक खेत को {n} kg नाइट्रोजन चाहिए। यूरिया में 46 % नाइट्रोजन होती है। कितना यूरिया चाहिए?",
  "s3a":"यूरिया का द्रव्यमान × 0.46 = ज़रूरी नाइट्रोजन, इसलिए यूरिया = नाइट्रोजन ÷ 0.46",
  "a3":"{u} kg यूरिया",
  "q4.N":"एक पौधे की पुरानी पत्तियाँ पीली हो रही हैं पर नई हरी हैं। किस पोषक तत्व की कमी है?",
  "q4.P":"एक पौधे की पत्तियाँ गहरी बैंगनी हैं और जड़ें कमज़ोर। किस पोषक तत्व की कमी है?",
  "q4.K":"एक पौधे की पुरानी पत्तियों के किनारे भूरे और झुलसे हैं। किस पोषक तत्व की कमी है?",
  "s4.N":"पुरानी पत्तियों का पीलापन (हरिमाहीनता): पौधा नाइट्रोजन को नई पत्तियों में भेज देता है",
  "s4.P":"बैंगनी रंग और कमज़ोर जड़ें: जड़ों और ऊर्जा के लिए फॉस्फोरस चाहिए",
  "s4.K":"झुलसे किनारे: पत्ती में पानी पोटैशियम नियंत्रित करता है",
  "s4b":"उर्वरक डालने से पहले मिट्टी की जाँच इसकी पुष्टि करती है",
  "a4":"{x}"
 },
 te:{
  "sw.s.yellow":"బాల్కనీలోని ఒక మొక్కకు పసుపు ఆకులు ఉన్నాయి.","sw.s.bag":"ఒక రైతు పొలానికి ఎరువు వేసే ముందు ఎరువుల సంచి మీది సమాచారం చదువుతాడు.","sw.s.hydro":"లెట్యూస్ ఖనిజాలు కలిసిన నీటిలో వేర్లు ఉంచి పెరుగుతుంది (మట్టి లేని సాగు).","sw.s.pulses":"పొలంలో పప్పుధాన్యాలు (శనగలు, కందులు, చిక్కుళ్లు) పెరుగుతున్నాయి.","sw.giveS":"మొక్కకు కావలసిన నత్రజనిలో (N) {N} %, భాస్వరంలో (P) {P} %, పొటాషియంలో (K) {K} % మట్టి ఇస్తుంది.","sw.giveW":"మొక్కకు కావలసిన నత్రజనిలో (N) {N} %, భాస్వరంలో (P) {P} %, పొటాషియంలో (K) {K} % నీరు ఇస్తుంది.","sw.idea":"మొక్కలు తమ ఆహారాన్ని తామే తయారుచేసుకుంటాయి, కానీ వాటికి మట్టి నుంచి <b>ఖనిజాలు</b> కూడా కావాలి. <b>అన్నిటికంటే తక్కువగా</b> ఉన్న ఖనిజమే మొక్క ఎంత బాగా పెరుగుతుందో నిర్ణయిస్తుంది, పీపా తన అతి చిన్న చెక్క వరకే నీటిని పట్టుకున్నట్లు.","sw.allOk":"{N}, {P}, {K}: ఈ మూడింటిలో అతి చిన్నది కూడా కనీసం 100 %, కాబట్టి ఏదీ తక్కువ కాదు: <b>100 %</b> పెరుగుదల.","sw.noGrow":"{N}, {P}, {K}: ఈ మూడింటిలో అతి చిన్నది {g}, కాబట్టి మొక్క అసలు <b>పెరగలేదు</b>. దానికి <b>{nut}</b> తక్కువగా ఉంది.","sw.grows":"{N}, {P}, {K}: ఈ మూడింటిలో అతి చిన్నది {g}, కాబట్టి మొక్క తను పెరగగలిగినదానిలో <b>{g} %</b> మాత్రమే పెరుగుతుంది. దానికి <b>{nut}</b> తక్కువగా ఉంది.","sw.noneSee":"ఆకులు ఆరోగ్యంగా, పచ్చగా ఉంటాయి. ఇప్పుడు ఇంకా ఎరువు వేసినా లాభం లేదు; నీరు లేదా వెలుతురు పరిమితిని నిర్ణయిస్తాయి.","sw.see":"కనిపించేది: {sym}. మిగతా ఖనిజాలను ఇంకా కలిపినా లాభం లేదు.","sw.over":"ఇంకా {over} % చాలా ఎక్కువ: అదనపు ఎరువు వేర్లను కాల్చగలదు, కొట్టుకుపోయి నదుల్లో కలవగలదు.","sw.pulses":"పప్పుధాన్యాల వేర్ల బుడిపెల్లో (మూలగ్రంథుల్లో) గాలి నుంచి నత్రజనిని తీసుకునే బ్యాక్టీరియా ఉంటాయి.","sw.tryNone":"ప్రయత్నించండి: ఒక ఖనిజ స్లైడర్‌ను 100 % కంటే కిందికి తగ్గించి, మొక్క చిన్నదవడం, \"పరిమితి\" గుర్తు మారడం చూడండి.","sw.tryLim":"ప్రయత్నించండి: {nut} స్లైడర్‌ను పెంచి, మొక్క పెరగడం, \"పరిమితి\" గుర్తు మారడం చూడండి.",
  "t5":"జీవ ఎరువులు పోషకాలను చేర్చే సజీవ సూక్ష్మజీవులు: పప్పుధాన్యాల వేరుబొడిపెల్లో రైజోబియం నత్రజనిని స్థాపిస్తుంది; స్వేచ్ఛగా జీవించే అజటోబాక్టర్, అజోస్పైరిల్లం నేలలో స్థాపిస్తాయి; అనబీనా, నోస్టాక్, ఆసిల్లటోరియా వంటి సయనోబాక్టీరియా (అనబీనాతో అజోల్లా) వరి పొలాలకు పోషణ ఇస్తాయి; మైకోరైజా శిలీంధ్రాలు (గ్లోమస్) వేర్లు భాస్వరం గ్రహించడానికి సాయపడతాయి. ఇక్కడ నేలలో పంటకు కావాల్సిన నత్రజనిలో {n} % ఉంది.",
  "q5":"ఒక రైతుకు హెక్టారుకు {N} kg నత్రజని కావాలి. రైజోబియం లేదా అజోల్లా జీవ ఎరువు దానిలో {f} % ఇస్తుంది. యూరియాలో 46 % నత్రజని ఉంది. హెక్టారుకు ఎంత యూరియా ఆదా అవుతుంది?",
  "s5a":"జీవ ఎరువు నుండి నత్రజని: {N} × {f} % = {x} kg",
  "a5":"హెక్టారుకు సుమారు {u} kg యూరియా",
  "name":"మొక్కలలో ఖనిజ పోషణ (N, P, K)","short":"G = కనిష్ఠం(N, P, K)","c.min":"కనిష్ఠం",
  "fsub":"ప్రతి పోషకం మొక్క అవసరంలో శాతంగా; అన్నిటికంటే తక్కువగా ఉన్నది పెరుగుదలను నిర్ణయిస్తుంది (లీబిగ్ కనిష్ఠ నియమం)",
  "idea":"మొక్కలు తమ ఆహారాన్ని తామే తయారు చేసుకుంటాయి, కానీ వాటికి నేల నుండి ఖనిజాలు కావాలి: నత్రజని (N), భాస్వరం (P), పొటాషియం (K) అత్యధిక మోతాదులో. వీటిలో ఏ ఒక్కటి తగ్గినా ఒక ప్రత్యేక లక్షణం కనిపిస్తుంది, మిగతావి ఎంత ఉన్నా పెరుగుదల తగ్గుతుంది.",
  "p.N":"నత్రజని (N)","p.P":"భాస్వరం (P)","p.K":"పొటాషియం (K)",
  "ex.yellow":"🍂 కుండీ మొక్కకు పసుపు ఆకులు","ex.bag":"🛍️ పొలంలో ఎరువుల సంచి","ex.hydro":"💧 మట్టి లేని సాగులో లెట్యూస్","ex.pulses":"🫘 నత్రజనిని స్థాపించే పప్పుధాన్యాలు",
  "v.g":"పెరుగుదల (పూర్తిలో)","v.lim":"పరిమితం చేసే పోషకం","v.sym":"కనిపించేది",
  "n.N":"నత్రజని","n.P":"భాస్వరం","n.K":"పొటాషియం","n.none":"ఏదీ లేదు",
  "sym.N":"పాత ఆకులు పసుపు","sym.P":"ముదురు ఊదా ఆకులు, బలహీన వేర్లు","sym.K":"ఆకు అంచులు గోధుమ రంగు","sym.none":"ఆరోగ్యకరమైన పచ్చని ఆకులు",
  "t1":"N {n} %, P {p} %, K {k} %: అన్నిటికంటే తక్కువ ఉన్న పోషకం అనుమతించినంత వరకే మొక్క పెరుగుతుంది: పూర్తి పెరుగుదలలో {g} %.",
  "t2.N":"నత్రజని లోపం: ముందుగా పాత ఆకులు పసుపుగా మారతాయి (హరితహీనత), మొక్క చిన్నగా ఉంటుంది. నత్రజనితో ప్రోటీన్లు, పత్రహరితం తయారవుతాయి.",
  "t2.P":"భాస్వరం లోపం: ముదురు, ఊదా రంగు ఆకులు, బలహీనమైన వేర్లు. భాస్వరం వేర్లు, పువ్వులు, కణాలలో శక్తి బదిలీకి సహాయపడుతుంది.",
  "t2.K":"పొటాషియం లోపం: ఆకు అంచులు గోధుమ రంగులో కాలినట్లు, కాండాలు బలహీనం. పొటాషియం నీటిని, పత్రరంధ్రాలు తెరుచుకోవడాన్ని నియంత్రిస్తుంది.",
  "t2.none":"ఏ లోపమూ లేదు: ఇప్పుడు ఇంకా ఎరువు వేస్తే ఉపయోగం లేదు; నీరు లేదా కాంతి వంటి వేరే అంశం పరిమితి విధిస్తోంది.",
  "t3.yellow":"కుండీలో కింది ఆకులు పసుపుగా మారడం తరచుగా నేలలో నత్రజని అయిపోయిందని చెబుతుంది. కంపోస్టు లేదా కొద్దిగా నత్రజని ఎరువు కొత్త ఆకుల్లో పచ్చదనాన్ని తిరిగి తెస్తుంది.",
  "t3.bag":"సంచిపై ఉన్న మూడు సంఖ్యలు N, P (P₂O₅ గా), K (K₂O గా) శాతాలు. నిజంగా ఏది కావాలో భూసార పరీక్ష రైతుకు చెబుతుంది.",
  "t3.hydro":"మట్టి లేని సాగులో లెట్యూస్ వేర్లు అవసరమైన అన్ని ఖనిజాలు కలిసిన నీటిలో ఉంటాయి, కాబట్టి దేనికీ లోటు ఉండదు, మట్టి అవసరం లేదు.",
  "t3.pulses":"శనగలు, కందులు, చిక్కుళ్ళు వంటి పప్పుధాన్యాల వేర్లపై బొడిపెలు ఉంటాయి; వాటిలోని బ్యాక్టీరియా గాలిలోని నత్రజనిని స్థాపిస్తుంది. అందుకే వీటికి నత్రజని ఎరువు తక్కువ చాలు, నేల సారవంతమవుతుంది.",
  "t4":"అడగండి: నత్రజని లోపం ఉన్న మొక్కకు అదనపు పొటాషియం ఎందుకు ఉపయోగపడదు? (పీపాలాగే, నీరు అతి చిన్న పలక వరకే నిలుస్తుంది.)",
  "t4.over":"{x} % చాలా ఎక్కువ: అదనపు ఎరువు వేర్లను కాల్చవచ్చు, నదులు, చెరువుల్లోకి కొట్టుకుపోయి నాచును పెంచుతుంది.",
  "c.set.yellow":"బాల్కనీ కుండీ","c.set.bag":"పొలం: ఎరువుల సంచి","c.set.hydro":"మట్టి లేని సాగు","c.set.pulses":"పప్పుధాన్యాలు: వేరు బొడిపెలు",
  "c.size":"మొక్క పరిమాణం: {g} %","c.g":"పెరుగుదల = అతి చిన్న పలక","c.other":"నీరు, కాంతి","c.need":"పూర్తి అవసరం (100 %)","c.lim":"పరిమితి: {x}",
  "q1":"బోర్డుపై: మొక్క అవసరంలో N {n} %, P {p} %, K {k} %. మొక్క ఎంత పెరగగలదు, ఏ పోషకం దాన్ని పరిమితం చేస్తుంది?",
  "s1a":"అన్నిటికంటే తక్కువ ఉన్న పోషకమే పెరుగుదలను నిర్ణయిస్తుంది: కనిష్ఠం({n}, {p}, {k}, 100)",
  "a1":"పూర్తి పెరుగుదలలో {g} %; పరిమితం చేసే పోషకం: {x}",
  "q2":"{b} kg ఎరువుల సంచిపై {l} (N-P-K) అని ఉంది. అందులో ఎన్ని kg నత్రజని ఉంది?",
  "s2a":"మొదటి సంఖ్య నత్రజని శాతం: {n} %",
  "a2":"{x} kg నత్రజని",
  "q3":"ఒక పొలానికి {n} kg నత్రజని కావాలి. యూరియాలో 46 % నత్రజని ఉంటుంది. ఎంత యూరియా కావాలి?",
  "s3a":"యూరియా ద్రవ్యరాశి × 0.46 = కావలసిన నత్రజని, కాబట్టి యూరియా = నత్రజని ÷ 0.46",
  "a3":"{u} kg యూరియా",
  "q4.N":"ఒక మొక్క పాత ఆకులు పసుపుగా మారుతున్నాయి, కొత్తవి పచ్చగానే ఉన్నాయి. ఏ పోషకం లోపం?",
  "q4.P":"ఒక మొక్క ఆకులు ముదురు ఊదా రంగులో, వేర్లు బలహీనంగా ఉన్నాయి. ఏ పోషకం లోపం?",
  "q4.K":"ఒక మొక్క పాత ఆకుల అంచులు గోధుమ రంగులో కాలినట్లు ఉన్నాయి. ఏ పోషకం లోపం?",
  "s4.N":"పాత ఆకులు పసుపు (హరితహీనత): మొక్క నత్రజనిని కొత్త ఆకులకు పంపుతుంది",
  "s4.P":"ఊదా రంగు, బలహీన వేర్లు: వేర్లకు, శక్తికి భాస్వరం కావాలి",
  "s4.K":"కాలిన అంచులు: ఆకులో నీటిని పొటాషియం నియంత్రిస్తుంది",
  "s4b":"ఎరువు వేసే ముందు భూసార పరీక్ష దీన్ని నిర్ధారిస్తుంది",
  "a4":"{x}"
 },
 ta:{
  "sw.s.yellow":"பால்கனியில் உள்ள ஒரு செடிக்கு மஞ்சள் இலைகள் உள்ளன.","sw.s.bag":"ஒரு விவசாயி வயலுக்கு உரமிடும் முன் உர மூட்டையில் உள்ள விவரத்தைப் படிக்கிறார்.","sw.s.hydro":"லெட்யூஸ் கனிமங்கள் கலந்த நீரில் வேர்களை வைத்து வளர்கிறது (மண்ணில்லா வேளாண்மை).","sw.s.pulses":"வயலில் பயறு வகைகள் (கடலை, பருப்பு, அவரை) வளர்கின்றன.","sw.giveS":"செடிக்குத் தேவையான நைட்ரஜனில் (N) {N} %, பாஸ்பரஸில் (P) {P} %, பொட்டாசியத்தில் (K) {K} % மண் தருகிறது.","sw.giveW":"செடிக்குத் தேவையான நைட்ரஜனில் (N) {N} %, பாஸ்பரஸில் (P) {P} %, பொட்டாசியத்தில் (K) {K} % நீர் தருகிறது.","sw.idea":"தாவரங்கள் தங்கள் உணவைத் தாமே தயாரிக்கின்றன, ஆனால் அவற்றுக்கு மண்ணிலிருந்து <b>கனிமங்களும்</b> தேவை. <b>மிகக் குறைவாக</b> உள்ள கனிமமே செடி எவ்வளவு நன்றாக வளரும் என்பதைத் தீர்மானிக்கிறது, ஒரு பீப்பாய் அதன் மிகக் குட்டையான பலகை வரை மட்டுமே நீரைத் தாங்குவது போல.","sw.allOk":"{N}, {P}, {K} இவற்றில் மிகச் சிறியதும் குறைந்தது 100 %, எனவே எதுவும் குறைவில்லை: <b>100 %</b> வளர்ச்சி.","sw.noGrow":"{N}, {P}, {K} இவற்றில் மிகச் சிறியது {g}, எனவே செடி சிறிதும் <b>வளர முடியாது</b>. குறைவாக உள்ளது: <b>{nut}</b>.","sw.grows":"{N}, {P}, {K} இவற்றில் மிகச் சிறியது {g}, எனவே செடி தன்னால் முடிந்ததில் <b>{g} %</b> மட்டுமே வளர்கிறது. குறைவாக உள்ளது: <b>{nut}</b>.","sw.noneSee":"இலைகள் ஆரோக்கியமாகவும் பச்சையாகவும் இருக்கின்றன. இப்போது கூடுதல் உரம் உதவாது; நீர் அல்லது ஒளியே வரம்பைத் தீர்மானிக்கிறது.","sw.see":"நீங்கள் பார்ப்பது: {sym}. மற்ற கனிமங்களை அதிகம் சேர்ப்பது உதவாது.","sw.over":"மேலும் {over} % மிக அதிகம்: கூடுதல் உரம் வேர்களைக் கருக்கலாம், அடித்துச் செல்லப்பட்டு ஆறுகளில் கலக்கலாம்.","sw.pulses":"பயறு வகைகளின் வேர் முடிச்சுகளில் காற்றிலிருந்து நைட்ரஜனை எடுக்கும் பாக்டீரியா உள்ளன.","sw.tryNone":"முயன்று பாருங்கள்: ஒரு கனிம நகர்த்தியை 100 % க்குக் கீழே குறைத்து, செடி சுருங்குவதையும் \"வரம்பு\" குறிப்பு மாறுவதையும் பாருங்கள்.","sw.tryLim":"முயன்று பாருங்கள்: {nut} நகர்த்தியை உயர்த்தி, செடி வளர்வதையும் \"வரம்பு\" குறிப்பு மாறுவதையும் பாருங்கள்.",
  "t5":"உயிர் உரங்கள் ஊட்டச்சத்துகளைச் சேர்க்கும் உயிருள்ள நுண்ணுயிரிகள்: பயறு வகைகளின் வேர் முடிச்சுகளில் ரைசோபியம் நைட்ரஜனை நிலைநிறுத்துகிறது; தனித்து வாழும் அசட்டோபாக்டர், அசோஸ்பைரில்லம் மண்ணில் நிலைநிறுத்துகின்றன; அனபீனா, நாஸ்டாக், ஆசிலட்டோரியா போன்ற சயனோபாக்டீரியா (அனபீனாவுடன் அசோலா) நெல் வயல்களுக்கு உணவளிக்கின்றன; வேர்ப்பூஞ்சைகள் (குளோமஸ்) வேர்கள் பாஸ்பரஸை எடுக்க உதவுகின்றன. இங்கே மண்ணில் பயிருக்குத் தேவையான நைட்ரஜனில் {n} % உள்ளது.",
  "q5":"ஒரு விவசாயிக்கு ஹெக்டேருக்கு {N} kg நைட்ரஜன் தேவை. ரைசோபியம் அல்லது அசோலா உயிர் உரம் அதில் {f} % தருகிறது. யூரியாவில் 46 % நைட்ரஜன் உள்ளது. ஹெக்டேருக்கு எவ்வளவு யூரியா மிச்சமாகிறது?",
  "s5a":"உயிர் உரத்திலிருந்து நைட்ரஜன்: {N} × {f} % = {x} kg",
  "a5":"ஹெக்டேருக்குச் சுமார் {u} kg யூரியா",
  "name":"தாவரங்களின் கனிம ஊட்டம் (N, P, K)","short":"G = சிறுமம்(N, P, K)","c.min":"சிறுமம்",
  "fsub":"ஒவ்வொரு ஊட்டச்சத்தும் தாவரத்தின் தேவையின் சதவீதமாக; மிகக் குறைவாக உள்ளதே வளர்ச்சியைத் தீர்மானிக்கிறது (லீபிக்கின் சிறும விதி)",
  "idea":"தாவரங்கள் தம் உணவைத் தாமே தயாரிக்கின்றன, ஆனால் அவற்றுக்கு மண்ணிலிருந்து கனிமங்கள் தேவை: நைட்ரஜன் (N), பாஸ்பரஸ் (P), பொட்டாசியம் (K) மிக அதிக அளவில். இவற்றில் ஏதேனும் ஒன்று குறைந்தால் ஒரு தனி அறிகுறி தெரியும், மற்றவை எவ்வளவு இருந்தாலும் வளர்ச்சி குறையும்.",
  "p.N":"நைட்ரஜன் (N)","p.P":"பாஸ்பரஸ் (P)","p.K":"பொட்டாசியம் (K)",
  "ex.yellow":"🍂 தொட்டிச் செடியில் மஞ்சள் இலைகள்","ex.bag":"🛍️ வயலில் உர மூட்டை","ex.hydro":"💧 மண்ணில்லா வேளாண்மையில் லெட்யூஸ்","ex.pulses":"🫘 நைட்ரஜனை நிலைநிறுத்தும் பயறு வகைகள்",
  "v.g":"வளர்ச்சி (முழுமையில்)","v.lim":"கட்டுப்படுத்தும் ஊட்டச்சத்து","v.sym":"தெரிவது",
  "n.N":"நைட்ரஜன்","n.P":"பாஸ்பரஸ்","n.K":"பொட்டாசியம்","n.none":"எதுவும் இல்லை",
  "sym.N":"பழைய இலைகள் மஞ்சள்","sym.P":"அடர் ஊதா இலைகள், பலவீன வேர்கள்","sym.K":"இலை ஓரங்கள் பழுப்பு","sym.none":"ஆரோக்கியமான பச்சை இலைகள்",
  "t1":"N {n} %, P {p} %, K {k} %: மிகக் குறைவான ஊட்டச்சத்து அனுமதிக்கும் அளவுக்கே தாவரம் வளரும்: முழு வளர்ச்சியில் {g} %.",
  "t2.N":"நைட்ரஜன் பற்றாக்குறை: முதலில் பழைய இலைகள் மஞ்சளாகின்றன (பச்சையம் இழப்பு), தாவரம் சிறியதாகவே இருக்கும். நைட்ரஜனால் புரதங்களும் பச்சையமும் உருவாகின்றன.",
  "t2.P":"பாஸ்பரஸ் பற்றாக்குறை: அடர், ஊதா நிற இலைகள், பலவீனமான வேர்கள். பாஸ்பரஸ் வேர்கள், பூக்கள், செல்களில் ஆற்றல் பரிமாற்றத்துக்கு உதவுகிறது.",
  "t2.K":"பொட்டாசியம் பற்றாக்குறை: இலை ஓரங்கள் பழுப்பாகக் கருகும், தண்டுகள் பலவீனம். பொட்டாசியம் நீரையும் இலைத்துளைகள் திறப்பதையும் கட்டுப்படுத்துகிறது.",
  "t2.none":"பற்றாக்குறை இல்லை: இப்போது மேலும் உரம் இட்டால் பயனில்லை; நீர் அல்லது ஒளி போன்ற வேறொன்று வரம்பை நிர்ணயிக்கிறது.",
  "t3.yellow":"தொட்டியில் கீழ் இலைகள் மஞ்சளாவது பெரும்பாலும் மண்ணில் நைட்ரஜன் தீர்ந்துவிட்டதைக் காட்டும். மட்கு உரம் அல்லது சிறிது நைட்ரஜன் உரம் புதிய இலைகளில் பச்சையைத் திரும்பக் கொண்டுவரும்.",
  "t3.bag":"மூட்டையில் உள்ள மூன்று எண்கள் N, P (P₂O₅ ஆக), K (K₂O ஆக) சதவீதங்கள். உண்மையில் எது தேவை என்பதை மண் பரிசோதனை விவசாயிக்குச் சொல்லும்.",
  "t3.hydro":"மண்ணில்லா வேளாண்மையில் லெட்யூஸின் வேர்கள் தேவையான எல்லாக் கனிமங்களும் கலந்த நீரில் இருக்கின்றன, அதனால் எதுவும் குறைவதில்லை, மண்ணும் தேவையில்லை.",
  "t3.pulses":"கடலை, பருப்பு, அவரை போன்ற பயறு வகைகளின் வேர்களில் முடிச்சுகள் உள்ளன; அவற்றிலுள்ள பாக்டீரியா காற்றின் நைட்ரஜனை நிலைநிறுத்துகின்றன. அதனால் இவற்றுக்குக் குறைந்த நைட்ரஜன் உரமே போதும், மண்ணும் வளமாகிறது.",
  "t4":"கேளுங்கள்: நைட்ரஜன் குறைவான தாவரத்துக்குக் கூடுதல் பொட்டாசியம் ஏன் உதவாது? (பீப்பாய் போல, நீர் மிகக் குட்டையான பலகை வரையே நிற்கும்.)",
  "t4.over":"{x} % மிக அதிகம்: கூடுதல் உரம் வேர்களைக் கருக்கலாம், ஆறுகளிலும் ஏரிகளிலும் அடித்துச் செல்லப்பட்டு பாசியை வளர்க்கும்.",
  "c.set.yellow":"பால்கனித் தொட்டி","c.set.bag":"வயல்: உர மூட்டை","c.set.hydro":"மண்ணில்லா வேளாண்மை","c.set.pulses":"பயறு: வேர் முடிச்சுகள்",
  "c.size":"தாவர அளவு: {g} %","c.g":"வளர்ச்சி = குட்டையான பலகை","c.other":"நீர், ஒளி","c.need":"முழுத் தேவை (100 %)","c.lim":"வரம்பு: {x}",
  "q1":"பலகையில்: தாவரத் தேவையின் N {n} %, P {p} %, K {k} %. தாவரம் எவ்வளவு வளர முடியும், எந்த ஊட்டச்சத்து அதைக் கட்டுப்படுத்துகிறது?",
  "s1a":"மிகக் குறைவான ஊட்டச்சத்தே வளர்ச்சியைத் தீர்மானிக்கிறது: சிறுமம்({n}, {p}, {k}, 100)",
  "a1":"முழு வளர்ச்சியில் {g} %; கட்டுப்படுத்துவது: {x}",
  "q2":"{b} kg உர மூட்டையில் {l} (N-P-K) என்று உள்ளது. அதில் எத்தனை kg நைட்ரஜன் உள்ளது?",
  "s2a":"முதல் எண் நைட்ரஜன் சதவீதம்: {n} %",
  "a2":"{x} kg நைட்ரஜன்",
  "q3":"ஒரு வயலுக்கு {n} kg நைட்ரஜன் தேவை. யூரியாவில் 46 % நைட்ரஜன் உள்ளது. எவ்வளவு யூரியா தேவை?",
  "s3a":"யூரியா நிறை × 0.46 = தேவையான நைட்ரஜன், எனவே யூரியா = நைட்ரஜன் ÷ 0.46",
  "a3":"{u} kg யூரியா",
  "q4.N":"ஒரு தாவரத்தின் பழைய இலைகள் மஞ்சளாகின்றன, புதியவை பச்சையாகவே உள்ளன. எந்த ஊட்டச்சத்து குறைவு?",
  "q4.P":"ஒரு தாவரத்தின் இலைகள் அடர் ஊதா நிறம், வேர்கள் பலவீனம். எந்த ஊட்டச்சத்து குறைவு?",
  "q4.K":"ஒரு தாவரத்தின் பழைய இலைகளின் ஓரங்கள் பழுப்பாகக் கருகியுள்ளன. எந்த ஊட்டச்சத்து குறைவு?",
  "s4.N":"பழைய இலைகள் மஞ்சள் (பச்சையம் இழப்பு): தாவரம் நைட்ரஜனைப் புதிய இலைகளுக்கு அனுப்புகிறது",
  "s4.P":"ஊதா நிறம், பலவீன வேர்கள்: வேர்களுக்கும் ஆற்றலுக்கும் பாஸ்பரஸ் தேவை",
  "s4.K":"கருகிய ஓரங்கள்: இலையில் நீரைப் பொட்டாசியம் கட்டுப்படுத்துகிறது",
  "s4b":"உரம் இடும் முன் மண் பரிசோதனை இதை உறுதிசெய்யும்",
  "a4":"{x}"
 },
 kn:{
  "sw.s.yellow":"ಬಾಲ್ಕನಿಯಲ್ಲಿರುವ ಒಂದು ಗಿಡಕ್ಕೆ ಹಳದಿ ಎಲೆಗಳಿವೆ.","sw.s.bag":"ಒಬ್ಬ ರೈತ ಹೊಲಕ್ಕೆ ಗೊಬ್ಬರ ಹಾಕುವ ಮೊದಲು ರಸಗೊಬ್ಬರ ಚೀಲದ ಮೇಲಿನ ಮಾಹಿತಿ ಓದುತ್ತಾನೆ.","sw.s.hydro":"ಲೆಟಿಸ್ ಖನಿಜಗಳು ಬೆರೆತ ನೀರಿನಲ್ಲಿ ಬೇರುಗಳನ್ನು ಇಟ್ಟು ಬೆಳೆಯುತ್ತದೆ (ಜಲಕೃಷಿ).","sw.s.pulses":"ಹೊಲದಲ್ಲಿ ದ್ವಿದಳ ಧಾನ್ಯಗಳು (ಕಡಲೆ, ಬೇಳೆ, ಅವರೆ) ಬೆಳೆಯುತ್ತಿವೆ.","sw.giveS":"ಗಿಡಕ್ಕೆ ಬೇಕಾದ ಸಾರಜನಕದಲ್ಲಿ (N) {N} %, ರಂಜಕದಲ್ಲಿ (P) {P} %, ಪೊಟ್ಯಾಸಿಯಮ್‌ನಲ್ಲಿ (K) {K} % ಅನ್ನು ಮಣ್ಣು ಕೊಡುತ್ತದೆ.","sw.giveW":"ಗಿಡಕ್ಕೆ ಬೇಕಾದ ಸಾರಜನಕದಲ್ಲಿ (N) {N} %, ರಂಜಕದಲ್ಲಿ (P) {P} %, ಪೊಟ್ಯಾಸಿಯಮ್‌ನಲ್ಲಿ (K) {K} % ಅನ್ನು ನೀರು ಕೊಡುತ್ತದೆ.","sw.idea":"ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುತ್ತವೆ, ಆದರೆ ಅವಕ್ಕೆ ಮಣ್ಣಿನಿಂದ <b>ಖನಿಜಗಳೂ</b> ಬೇಕು. <b>ಅತಿ ಕಡಿಮೆ</b> ಇರುವ ಖನಿಜವೇ ಗಿಡ ಎಷ್ಟು ಚೆನ್ನಾಗಿ ಬೆಳೆಯುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ, ಪೀಪಾಯಿ ತನ್ನ ಅತಿ ಚಿಕ್ಕ ಹಲಗೆಯವರೆಗೆ ಮಾತ್ರ ನೀರು ಹಿಡಿಯುವಂತೆ.","sw.allOk":"{N}, {P}, {K}: ಈ ಮೂರರಲ್ಲಿ ಅತಿ ಚಿಕ್ಕದೂ ಕನಿಷ್ಠ 100 %, ಆದ್ದರಿಂದ ಯಾವುದೂ ಕಡಿಮೆ ಇಲ್ಲ: <b>100 %</b> ಬೆಳವಣಿಗೆ.","sw.noGrow":"{N}, {P}, {K}: ಈ ಮೂರರಲ್ಲಿ ಅತಿ ಚಿಕ್ಕದು {g}, ಆದ್ದರಿಂದ ಗಿಡ ಸ್ವಲ್ಪವೂ <b>ಬೆಳೆಯಲಾರದು</b>. ಕಡಿಮೆ ಇರುವುದು: <b>{nut}</b>.","sw.grows":"{N}, {P}, {K}: ಈ ಮೂರರಲ್ಲಿ ಅತಿ ಚಿಕ್ಕದು {g}, ಆದ್ದರಿಂದ ಗಿಡ ತಾನು ಬೆಳೆಯಬಹುದಾದುದರಲ್ಲಿ <b>{g} %</b> ಮಾತ್ರ ಬೆಳೆಯುತ್ತದೆ. ಕಡಿಮೆ ಇರುವುದು: <b>{nut}</b>.","sw.noneSee":"ಎಲೆಗಳು ಆರೋಗ್ಯಕರವಾಗಿ, ಹಸಿರಾಗಿ ಇರುತ್ತವೆ. ಈಗ ಇನ್ನಷ್ಟು ರಸಗೊಬ್ಬರ ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ; ನೀರು ಅಥವಾ ಬೆಳಕು ಮಿತಿಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.see":"ಕಾಣುವುದು: {sym}. ಇತರ ಖನಿಜಗಳನ್ನು ಇನ್ನಷ್ಟು ಸೇರಿಸಿದರೆ ಸಹಾಯವಾಗುವುದಿಲ್ಲ.","sw.over":"ಮತ್ತು {over} % ತುಂಬಾ ಹೆಚ್ಚು: ಹೆಚ್ಚುವರಿ ರಸಗೊಬ್ಬರ ಬೇರುಗಳನ್ನು ಸುಡಬಹುದು ಮತ್ತು ಕೊಚ್ಚಿಕೊಂಡು ನದಿಗಳಿಗೆ ಸೇರಬಹುದು.","sw.pulses":"ದ್ವಿದಳ ಧಾನ್ಯಗಳ ಬೇರಿನ ಗಂಟುಗಳಲ್ಲಿ ಗಾಳಿಯಿಂದ ಸಾರಜನಕ ತೆಗೆದುಕೊಳ್ಳುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇವೆ.","sw.tryNone":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಖನಿಜದ ಸ್ಲೈಡರ್ ಅನ್ನು 100 % ಕ್ಕಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ, ಗಿಡ ಕುಗ್ಗುವುದನ್ನು ಮತ್ತು \"ಮಿತಿ\" ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryLim":"ಪ್ರಯತ್ನಿಸಿ: {nut} ಸ್ಲೈಡರ್ ಅನ್ನು ಏರಿಸಿ, ಗಿಡ ಬೆಳೆಯುವುದನ್ನು ಮತ್ತು \"ಮಿತಿ\" ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಜೈವಿಕ ಗೊಬ್ಬರಗಳು ಪೋಷಕಾಂಶ ಸೇರಿಸುವ ಜೀವಂತ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು: ದ್ವಿದಳ ಧಾನ್ಯಗಳ ಬೇರುಗಂಟುಗಳಲ್ಲಿ ರೈಜೋಬಿಯಂ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುತ್ತದೆ; ಸ್ವತಂತ್ರವಾಗಿ ಬದುಕುವ ಅಜಟೋಬ್ಯಾಕ್ಟರ್, ಅಜೋಸ್ಪೈರಿಲಮ್ ಮಣ್ಣಿನಲ್ಲಿ ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ; ಅನಬೀನಾ, ನಾಸ್ಟಾಕ್, ಆಸಿಲಟೋರಿಯಾದಂತಹ ಸಯನೋಬ್ಯಾಕ್ಟೀರಿಯಾ (ಅನಬೀನಾ ಜೊತೆ ಅಜೋಲಾ) ಭತ್ತದ ಗದ್ದೆಗಳಿಗೆ ಪೋಷಣೆ ನೀಡುತ್ತವೆ; ಮೈಕೊರೈಜಾ ಶಿಲೀಂಧ್ರಗಳು (ಗ್ಲೋಮಸ್) ಬೇರುಗಳು ರಂಜಕ ಹೀರಲು ನೆರವಾಗುತ್ತವೆ. ಇಲ್ಲಿ ಮಣ್ಣಿನಲ್ಲಿ ಬೆಳೆಗೆ ಬೇಕಾದ ಸಾರಜನಕದ {n} % ಇದೆ.",
  "q5":"ಒಬ್ಬ ರೈತನಿಗೆ ಹೆಕ್ಟೇರ್‌ಗೆ {N} kg ಸಾರಜನಕ ಬೇಕು. ರೈಜೋಬಿಯಂ ಅಥವಾ ಅಜೋಲಾ ಜೈವಿಕ ಗೊಬ್ಬರ ಅದರ {f} % ಕೊಡುತ್ತದೆ. ಯೂರಿಯಾದಲ್ಲಿ 46 % ಸಾರಜನಕವಿದೆ. ಹೆಕ್ಟೇರ್‌ಗೆ ಎಷ್ಟು ಯೂರಿಯಾ ಉಳಿತಾಯವಾಗುತ್ತದೆ?",
  "s5a":"ಜೈವಿಕ ಗೊಬ್ಬರದಿಂದ ಸಾರಜನಕ: {N} × {f} % = {x} kg",
  "a5":"ಹೆಕ್ಟೇರ್‌ಗೆ ಸುಮಾರು {u} kg ಯೂರಿಯಾ",
  "name":"ಸಸ್ಯಗಳಲ್ಲಿ ಖನಿಜ ಪೋಷಣೆ (N, P, K)","short":"G = ಕನಿಷ್ಠ(N, P, K)","c.min":"ಕನಿಷ್ಠ",
  "fsub":"ಪ್ರತಿ ಪೋಷಕಾಂಶವನ್ನು ಸಸ್ಯದ ಅಗತ್ಯದ ಶೇಕಡಾವಾಗಿ; ಅತಿ ಕಡಿಮೆ ಇರುವುದೇ ಬೆಳವಣಿಗೆಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ (ಲೀಬಿಗ್‌ನ ಕನಿಷ್ಠ ನಿಯಮ)",
  "idea":"ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸುತ್ತವೆ, ಆದರೆ ಅವಕ್ಕೆ ಮಣ್ಣಿನಿಂದ ಖನಿಜಗಳು ಬೇಕು: ಸಾರಜನಕ (N), ರಂಜಕ (P), ಪೊಟ್ಯಾಸಿಯಮ್ (K) ಅತಿ ಹೆಚ್ಚು ಪ್ರಮಾಣದಲ್ಲಿ. ಇವುಗಳಲ್ಲಿ ಯಾವುದೇ ಒಂದರ ಕೊರತೆ ಒಂದು ವಿಶಿಷ್ಟ ಲಕ್ಷಣ ತೋರಿಸುತ್ತದೆ ಮತ್ತು ಉಳಿದವು ಎಷ್ಟೇ ಇದ್ದರೂ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ.",
  "p.N":"ಸಾರಜನಕ (N)","p.P":"ರಂಜಕ (P)","p.K":"ಪೊಟ್ಯಾಸಿಯಮ್ (K)",
  "ex.yellow":"🍂 ಕುಂಡದ ಗಿಡದಲ್ಲಿ ಹಳದಿ ಎಲೆಗಳು","ex.bag":"🛍️ ಹೊಲದಲ್ಲಿ ರಸಗೊಬ್ಬರ ಚೀಲ","ex.hydro":"💧 ಜಲಕೃಷಿಯಲ್ಲಿ ಲೆಟಿಸ್","ex.pulses":"🫘 ಸಾರಜನಕ ಸ್ಥಿರೀಕರಿಸುವ ದ್ವಿದಳ ಧಾನ್ಯಗಳು",
  "v.g":"ಬೆಳವಣಿಗೆ (ಪೂರ್ಣದಲ್ಲಿ)","v.lim":"ಮಿತಿಗೊಳಿಸುವ ಪೋಷಕಾಂಶ","v.sym":"ಕಾಣುವುದು",
  "n.N":"ಸಾರಜನಕ","n.P":"ರಂಜಕ","n.K":"ಪೊಟ್ಯಾಸಿಯಮ್","n.none":"ಯಾವುದೂ ಇಲ್ಲ",
  "sym.N":"ಹಳೆಯ ಎಲೆಗಳು ಹಳದಿ","sym.P":"ಗಾಢ ನೇರಳೆ ಎಲೆಗಳು, ದುರ್ಬಲ ಬೇರುಗಳು","sym.K":"ಎಲೆ ಅಂಚುಗಳು ಕಂದು","sym.none":"ಆರೋಗ್ಯಕರ ಹಸಿರು ಎಲೆಗಳು",
  "t1":"N {n} %, P {p} %, K {k} %: ಅತಿ ಕಡಿಮೆ ಇರುವ ಪೋಷಕಾಂಶ ಅನುಮತಿಸುವಷ್ಟು ಮಾತ್ರ ಸಸ್ಯ ಬೆಳೆಯುತ್ತದೆ: ಪೂರ್ಣ ಬೆಳವಣಿಗೆಯ {g} %.",
  "t2.N":"ಸಾರಜನಕದ ಕೊರತೆ: ಮೊದಲು ಹಳೆಯ ಎಲೆಗಳು ಹಳದಿಯಾಗುತ್ತವೆ (ಹರಿತ್ತುಹೀನತೆ), ಸಸ್ಯ ಚಿಕ್ಕದಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ. ಸಾರಜನಕದಿಂದ ಪ್ರೋಟೀನ್ ಮತ್ತು ಪತ್ರಹರಿತ್ತು ತಯಾರಾಗುತ್ತವೆ.",
  "t2.P":"ರಂಜಕದ ಕೊರತೆ: ಗಾಢ, ನೇರಳೆ ಬಣ್ಣದ ಎಲೆಗಳು ಮತ್ತು ದುರ್ಬಲ ಬೇರುಗಳು. ರಂಜಕ ಬೇರುಗಳು, ಹೂವುಗಳು ಮತ್ತು ಕೋಶಗಳಲ್ಲಿ ಶಕ್ತಿ ವರ್ಗಾವಣೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "t2.K":"ಪೊಟ್ಯಾಸಿಯಮ್ ಕೊರತೆ: ಎಲೆ ಅಂಚುಗಳು ಕಂದಾಗಿ ಸುಟ್ಟಂತೆ, ಕಾಂಡಗಳು ದುರ್ಬಲ. ಪೊಟ್ಯಾಸಿಯಮ್ ನೀರನ್ನು ಮತ್ತು ಪತ್ರರಂಧ್ರಗಳು ತೆರೆಯುವುದನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.",
  "t2.none":"ಯಾವ ಕೊರತೆಯೂ ಇಲ್ಲ: ಈಗ ಇನ್ನಷ್ಟು ರಸಗೊಬ್ಬರ ಹಾಕಿದರೆ ಪ್ರಯೋಜನವಿಲ್ಲ; ನೀರು ಅಥವಾ ಬೆಳಕಿನಂತಹ ಬೇರೊಂದು ಮಿತಿ ಹಾಕುತ್ತಿದೆ.",
  "t3.yellow":"ಕುಂಡದಲ್ಲಿ ಕೆಳಗಿನ ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು ಹೆಚ್ಚಾಗಿ ಮಣ್ಣಿನಲ್ಲಿ ಸಾರಜನಕ ಮುಗಿದಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. ಕಾಂಪೋಸ್ಟ್ ಅಥವಾ ಸ್ವಲ್ಪ ಸಾರಜನಕ ಗೊಬ್ಬರ ಹೊಸ ಎಲೆಗಳಲ್ಲಿ ಹಸಿರನ್ನು ಮರಳಿ ತರುತ್ತದೆ.",
  "t3.bag":"ಚೀಲದ ಮೇಲಿನ ಮೂರು ಸಂಖ್ಯೆಗಳು N, P (P₂O₅ ಆಗಿ), K (K₂O ಆಗಿ) ಶೇಕಡಾಗಳು. ನಿಜವಾಗಿ ಯಾವುದು ಬೇಕು ಎಂದು ಮಣ್ಣು ಪರೀಕ್ಷೆ ರೈತರಿಗೆ ತಿಳಿಸುತ್ತದೆ.",
  "t3.hydro":"ಜಲಕೃಷಿಯಲ್ಲಿ ಲೆಟಿಸ್‌ನ ಬೇರುಗಳು ಬೇಕಾದ ಎಲ್ಲ ಖನಿಜಗಳು ಬೆರೆತ ನೀರಿನಲ್ಲಿರುತ್ತವೆ, ಹಾಗಾಗಿ ಯಾವುದರ ಕೊರತೆಯೂ ಇಲ್ಲ, ಮಣ್ಣೂ ಬೇಕಿಲ್ಲ.",
  "t3.pulses":"ಕಡಲೆ, ತೊಗರಿ, ಅವರೆಯಂತಹ ದ್ವಿದಳ ಧಾನ್ಯಗಳ ಬೇರುಗಳಲ್ಲಿ ಗಂಟುಗಳಿವೆ; ಅವುಗಳಲ್ಲಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಗಾಳಿಯ ಸಾರಜನಕವನ್ನು ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ. ಹಾಗಾಗಿ ಇವಕ್ಕೆ ಕಡಿಮೆ ಸಾರಜನಕ ಗೊಬ್ಬರ ಸಾಕು, ಮಣ್ಣೂ ಫಲವತ್ತಾಗುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಸಾರಜನಕದ ಕೊರತೆಯಿರುವ ಸಸ್ಯಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಪೊಟ್ಯಾಸಿಯಮ್ ಏಕೆ ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ? (ಪೀಪಾಯಿಯಂತೆ, ನೀರು ಅತಿ ಚಿಕ್ಕ ಹಲಗೆಯವರೆಗೆ ಮಾತ್ರ ನಿಲ್ಲುತ್ತದೆ.)",
  "t4.over":"{x} % ತುಂಬಾ ಹೆಚ್ಚು: ಹೆಚ್ಚುವರಿ ರಸಗೊಬ್ಬರ ಬೇರುಗಳನ್ನು ಸುಡಬಹುದು ಮತ್ತು ನದಿ, ಕೆರೆಗಳಿಗೆ ಹರಿದು ಪಾಚಿಯನ್ನು ಬೆಳೆಸುತ್ತದೆ.",
  "c.set.yellow":"ಬಾಲ್ಕನಿ ಕುಂಡ","c.set.bag":"ಹೊಲ: ರಸಗೊಬ್ಬರ ಚೀಲ","c.set.hydro":"ಜಲಕೃಷಿ ಲೆಟಿಸ್","c.set.pulses":"ದ್ವಿದಳ: ಬೇರು ಗಂಟುಗಳು",
  "c.size":"ಸಸ್ಯದ ಗಾತ್ರ: {g} %","c.g":"ಬೆಳವಣಿಗೆ = ಅತಿ ಚಿಕ್ಕ ಹಲಗೆ","c.other":"ನೀರು, ಬೆಳಕು","c.need":"ಪೂರ್ಣ ಅಗತ್ಯ (100 %)","c.lim":"ಮಿತಿ: {x}",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸಸ್ಯದ ಅಗತ್ಯದ N {n} %, P {p} %, K {k} %. ಸಸ್ಯ ಎಷ್ಟು ಬೆಳೆಯಬಹುದು, ಯಾವ ಪೋಷಕಾಂಶ ಅದನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ?",
  "s1a":"ಅತಿ ಕಡಿಮೆ ಇರುವ ಪೋಷಕಾಂಶವೇ ಬೆಳವಣಿಗೆಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: ಕನಿಷ್ಠ({n}, {p}, {k}, 100)",
  "a1":"ಪೂರ್ಣ ಬೆಳವಣಿಗೆಯ {g} %; ಮಿತಿಗೊಳಿಸುವ ಪೋಷಕಾಂಶ: {x}",
  "q2":"{b} kg ರಸಗೊಬ್ಬರ ಚೀಲದ ಮೇಲೆ {l} (N-P-K) ಎಂದಿದೆ. ಅದರಲ್ಲಿ ಎಷ್ಟು kg ಸಾರಜನಕವಿದೆ?",
  "s2a":"ಮೊದಲ ಸಂಖ್ಯೆ ಸಾರಜನಕದ ಶೇಕಡಾ: {n} %",
  "a2":"{x} kg ಸಾರಜನಕ",
  "q3":"ಒಂದು ಹೊಲಕ್ಕೆ {n} kg ಸಾರಜನಕ ಬೇಕು. ಯೂರಿಯಾದಲ್ಲಿ 46 % ಸಾರಜನಕವಿದೆ. ಎಷ್ಟು ಯೂರಿಯಾ ಬೇಕು?",
  "s3a":"ಯೂರಿಯಾ ದ್ರವ್ಯರಾಶಿ × 0.46 = ಬೇಕಾದ ಸಾರಜನಕ, ಆದ್ದರಿಂದ ಯೂರಿಯಾ = ಸಾರಜನಕ ÷ 0.46",
  "a3":"{u} kg ಯೂರಿಯಾ",
  "q4.N":"ಒಂದು ಸಸ್ಯದ ಹಳೆಯ ಎಲೆಗಳು ಹಳದಿಯಾಗುತ್ತಿವೆ, ಹೊಸವು ಹಸಿರಾಗಿಯೇ ಇವೆ. ಯಾವ ಪೋಷಕಾಂಶದ ಕೊರತೆ?",
  "q4.P":"ಒಂದು ಸಸ್ಯದ ಎಲೆಗಳು ಗಾಢ ನೇರಳೆ, ಬೇರುಗಳು ದುರ್ಬಲ. ಯಾವ ಪೋಷಕಾಂಶದ ಕೊರತೆ?",
  "q4.K":"ಒಂದು ಸಸ್ಯದ ಹಳೆಯ ಎಲೆಗಳ ಅಂಚುಗಳು ಕಂದಾಗಿ ಸುಟ್ಟಂತಿವೆ. ಯಾವ ಪೋಷಕಾಂಶದ ಕೊರತೆ?",
  "s4.N":"ಹಳೆಯ ಎಲೆಗಳು ಹಳದಿ (ಹರಿತ್ತುಹೀನತೆ): ಸಸ್ಯ ಸಾರಜನಕವನ್ನು ಹೊಸ ಎಲೆಗಳಿಗೆ ಕಳುಹಿಸುತ್ತದೆ",
  "s4.P":"ನೇರಳೆ ಬಣ್ಣ, ದುರ್ಬಲ ಬೇರುಗಳು: ಬೇರುಗಳಿಗೆ ಮತ್ತು ಶಕ್ತಿಗೆ ರಂಜಕ ಬೇಕು",
  "s4.K":"ಸುಟ್ಟ ಅಂಚುಗಳು: ಎಲೆಯಲ್ಲಿ ನೀರನ್ನು ಪೊಟ್ಯಾಸಿಯಮ್ ನಿಯಂತ್ರಿಸುತ್ತದೆ",
  "s4b":"ರಸಗೊಬ್ಬರ ಹಾಕುವ ಮೊದಲು ಮಣ್ಣು ಪರೀಕ್ಷೆ ಇದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ",
  "a4":"{x}"
 }
},
kw:{
  en:{law:["mineral nutrition","plant nutrient","npk","n-p-k","deficien","fertiliser","fertilizer","chlorosis","yellow leaves","potassium","phosphorus","nitrogen","law of the minimum"],
    ex:{yellow:["yellow leaves","yellowing","balcony","pot plant","garden"],bag:["fertiliser bag","fertilizer bag","bag label","npk bag","10-26-26"],hydro:["hydropon","lettuce","nutrient solution","soilless"],pulses:["pulses","legume","root nodule","nodules","lentil"]},
    param:{N:["nitrogen"],P:["phosphorus"],K:["potassium"]},
    pn:["npk","n-p-k","mineral nutrition","plant nutrient","deficien","chlorosis","yellow leaves","yellowing","hydropon","law of the minimum"],
    nw:["nitrogen"],pw:["phosphorus","phosphate"],kk:["potassium","potash"]},
  es:{law:["nutrición mineral","nutriente","npk","deficiencia","fertilizante","abono","clorosis","hojas amarillas","potasio","fósforo","nitrógeno","ley del mínimo"],
    ex:{yellow:["hojas amarillas","amarillea","maceta","balcón","jardín"],bag:["saco de fertilizante","saco de abono","etiqueta","granja"],hydro:["hidropónic","lechuga","solución nutritiva","sin suelo"],pulses:["legumbre","nódulo","lenteja","garbanzo"]},
    param:{N:["nitrógeno"],P:["fósforo"],K:["potasio"]},
    pn:["npk","nutrición mineral","deficiencia","clorosis","hojas amarillas","hidropónic","ley del mínimo"],
    nw:["nitrógeno","nitrogeno"],pw:["fósforo","fosforo","fosfato"],kk:["potasio"]},
  hi:{law:["खनिज पोषण","उर्वरक","खाद","हरिमाहीनता","पत्तियाँ पीली","पीली पत्ति","पोटैशियम","फॉस्फोरस","फास्फोरस","नाइट्रोजन","न्यूनतम का नियम"],
    ex:{yellow:["पीली पत्ति","पत्तियाँ पीली","गमले","बालकनी"],bag:["उर्वरक की बोरी","खाद की बोरी","बोरी"],hydro:["जलीय खेती","हाइड्रोपोनिक","सलाद पत्ता","बिना मिट्टी"],pulses:["दलहन","दालें","ग्रंथिकाएँ","जड़ ग्रंथि","चना","मसूर"]},
    param:{N:["नाइट्रोजन"],P:["फॉस्फोरस"],K:["पोटैशियम"]},
    pn:["खनिज पोषण","हरिमाहीनता","पत्तियाँ पीली","पीली पत्ति","जलीय खेती","हाइड्रोपोनिक","न्यूनतम का नियम"],
    nw:["नाइट्रोजन","नत्रजन"],pw:["फॉस्फोरस","फास्फोरस","फ़ॉस्फ़ोरस"],kk:["पोटैशियम","पोटाश"]},
  te:{law:["ఖనిజ పోషణ","పోషక","ఎరువు","హరితహీనత","పసుపు ఆకు","ఆకులు పసుపు","పొటాషియం","భాస్వరం","నత్రజని","కనిష్ఠ నియమం"],
    ex:{yellow:["పసుపు ఆకు","ఆకులు పసుపు","కుండీ","బాల్కనీ"],bag:["ఎరువుల సంచి","సంచి"],hydro:["మట్టి లేని సాగు","హైడ్రోపోనిక్","లెట్యూస్"],pulses:["పప్పుధాన్య","బొడిపె","శనగ","కంది"]},
    param:{N:["నత్రజని"],P:["భాస్వరం"],K:["పొటాషియం"]},
    pn:["ఖనిజ పోషణ","పోషక లోప","హరితహీనత","పసుపు ఆకు","ఆకులు పసుపు","మట్టి లేని సాగు","హైడ్రోపోనిక్","ఎరువుల సంచి","కనిష్ఠ నియమం"],
    nw:["నత్రజని","నైట్రోజన్"],pw:["భాస్వరం","ఫాస్ఫరస్"],kk:["పొటాషియం","పొటాష్"]},
  ta:{law:["கனிம ஊட்ட","உரம்","உர மூட்டை","பச்சையம் இழப்பு","மஞ்சள் இலை","பொட்டாசியம்","பாஸ்பரஸ்","நைட்ரஜன்","தழைச்சத்து","மணிச்சத்து","சாம்பல்சத்து","சிறும விதி"],
    ex:{yellow:["மஞ்சள் இலை","தொட்டி","பால்கனி"],bag:["உர மூட்டை","மூட்டை"],hydro:["மண்ணில்லா","லெட்யூஸ்","ஹைட்ரோபோனிக்"],pulses:["பயறு","வேர் முடிச்சு","முடிச்சுகள்","பருப்பு"]},
    param:{N:["நைட்ரஜன்"],P:["பாஸ்பரஸ்"],K:["பொட்டாசியம்"]},
    pn:["கனிம ஊட்ட","ஊட்டச்சத்து குறை","பச்சையம் இழப்பு","மஞ்சள் இலை","தழைச்சத்து","மணிச்சத்து","சாம்பல்சத்து","மண்ணில்லா","ஹைட்ரோபோனிக்","சிறும விதி"],
    nw:["நைட்ரஜன்","தழைச்சத்து"],pw:["பாஸ்பரஸ்","மணிச்சத்து"],kk:["பொட்டாசியம்","சாம்பல்சத்து"]},
  kn:{law:["ಖನಿಜ ಪೋಷಣೆ","ರಸಗೊಬ್ಬರ","ಗೊಬ್ಬರ","ಹರಿತ್ತುಹೀನತೆ","ಹಳದಿ ಎಲೆ","ಪೊಟ್ಯಾಸಿಯಮ್","ರಂಜಕ","ಸಾರಜನಕ","ಕನಿಷ್ಠ ನಿಯಮ"],
    ex:{yellow:["ಹಳದಿ ಎಲೆ","ಕುಂಡ","ಬಾಲ್ಕನಿ"],bag:["ರಸಗೊಬ್ಬರ ಚೀಲ","ಗೊಬ್ಬರದ ಚೀಲ","ಚೀಲ"],hydro:["ಜಲಕೃಷಿ","ಲೆಟಿಸ್","ಹೈಡ್ರೋಪೋನಿಕ್"],pulses:["ದ್ವಿದಳ","ಬೇರು ಗಂಟು","ಬೇಳೆಕಾಳು","ತೊಗರಿ"]},
    param:{N:["ಸಾರಜನಕ"],P:["ರಂಜಕ"],K:["ಪೊಟ್ಯಾಸಿಯಮ್"]},
    pn:["ಖನಿಜ ಪೋಷಣೆ","ಹರಿತ್ತುಹೀನತೆ","ಹಳದಿ ಎಲೆ","ಜಲಕೃಷಿ","ಹೈಡ್ರೋಪೋನಿಕ್","ರಸಗೊಬ್ಬರ ಚೀಲ","ಕನಿಷ್ಠ ನಿಯಮ"],
    nw:["ಸಾರಜನಕ","ನೈಟ್ರೋಜನ್"],pw:["ರಂಜಕ","ಫಾಸ್ಫರಸ್"],kk:["ಪೊಟ್ಯಾಸಿಯಮ್","ಪೊಟ್ಯಾಷ್"]}
}
});
})(window.TB);
