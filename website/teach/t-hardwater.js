// Hard & Soft Water — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='hardwater', tx=TB.tr(ID);
const J='⁠', CC='Ca'+J+'CO₃'; // word joiner: CaCO₃ is a formula, not an English word
// school values: hardness as CaCO₃ = 2.5 × Ca²⁺ + 4.1 × Mg²⁺ (mg/L); Ca = 40, Mg = 24, soap (sodium stearate) = 306 g/mol
const hard=(ca,mg)=>2.5*ca+4.1*mg;
const cls=H=>H<60?'k.soft':H<120?'k.mod':H<180?'k.hard':'k.very';
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:28, short:"H = 2.5·Ca²⁺ + 4.1·Mg²⁺",
hint:["volume"],
route:[{re:'hard water|soft water|hardness|lather|limescale|\\bscum|water softener|mg\\s*/\\s*l\\b|agua dura|agua blanda|dureza|sarro|descalcificador', kw:'hw', s:8}],   // beats pH's "soap" and Ohm's "kettle"
formula:'H = 2.5·[Ca²⁺] + 4.1·[Mg²⁺]',
params:{ ca:{l:'p.ca',u:'mg/L',min:0,max:300,step:1}, mg:{l:'p.mg',u:'mg/L',min:0,max:150,step:1}, V:{l:'p.V',u:'L',min:0.5,max:200,step:0.5} },
examples:[
  {id:'soap',set:{ca:80,mg:24,V:10}},
  {id:'kettle',set:{ca:100,mg:10,V:1.5}},
  {id:'softener',set:{ca:120,mg:30,V:100}},
  {id:'laundry',set:{ca:60,mg:15,V:30}}
],
calc(p){ const H=hard(p.ca,p.mg), n=p.ca/40+p.mg/24, soapL=2*n*306, scaleL=p.ca*100/40;
  return {H,n,soapL,soap:soapL*p.V/1000,scale:scaleL*p.V/1000,scaleL,na:2*n*23,k:cls(H)}; },
vals(p,r,ex){ return [[tx('v.h'),fmt(r.H)+' mg/L'],[tx('v.k'),tx(r.k)],[tx('v.n'),fmt(r.n,2)+' '+tx('u.mmol')+'/L'],[tx('v.soap',{v:fmt(p.V)}),fmt(r.soap)+' g'],
  [tx('v.scale',{v:fmt(p.V)}),fmt(r.scale)+' g'],[tx('v.na'),fmt(r.na)+' mg/L']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const ca=fmt(p.ca), mg=fmt(p.mg), V=fmt(p.V), H=fmt(r.H), k=tx(r.k), out=[], S=(k,v)=>tx('sw.'+k,v), id=['soap','kettle','softener','laundry'].includes(ex.id)?ex.id:'soap';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); the hardness word comes from the topic's k.* keys.
  out.push(S('ex_'+id,{v:V})+' '+S('board',{ca,mg}));
  out.push(S('idea'));
  out.push(r.H<1?S('none'):S('score',{ca,mg,h:H,k}));
  if(r.H>=1) out.push(ex.id==='kettle'?(p.ca<1?S('noScale'):S('scale',{s:fmt(r.scale),v:V}))
    :ex.id==='softener'?S('soft',{na:fmt(r.na)}):S('scum',{s:fmt(r.soap),v:V}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{ca:fmt(p.ca),mg:fmt(p.mg),h:fmt(r.H),k:tx(r.k),cc:CC}),r.H<1?tx('t2z'):tx('t2',{s:fmt(r.soap),v:fmt(p.V)}),tx('t3'),tx('t4.'+ex.id,{cc:CC,na:fmt(r.na)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%7)/2,0,1), foam=clamp(1-r.H/300,0.04,1);
  c.fillStyle=THEME.panel; rr(c,16,16,320,370,14); c.fill(); rr(c,352,16,290,370,14); c.fill(); rr(c,656,16,288,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const bubbles=(x,y,w,f,k0)=>{ c.fillStyle='rgba(255,255,255,0.9)'; const n=Math.round(3+22*f); for(let k=0;k<n;k++){ const bx=x+((k*37+k0)%w), by=y-((k*13)%Math.max(4,40*f))-3*Math.sin(t*3+k); c.beginPath(); c.arc(bx,by,4+(k%3)*2,0,7); c.fill(); } };
  const scum=(x,y,w,n)=>{ c.fillStyle='#9e9e9e'; for(let k=0;k<n;k++){ c.beginPath(); c.ellipse(x+((k*53)%w),y+((k*7)%10)+2*Math.sin(t+k),7,3,0,0,7); c.fill(); } };
  const nScum=Math.round(clamp(r.H/15,0,22));
  // the everyday setting
  if(ex.id==='soap'){ c.fillStyle='#4fc3f7'; c.beginPath(); c.moveTo(50,200); c.lineTo(300,200); c.lineTo(270,320); c.lineTo(80,320); c.closePath(); c.fill();
    bubbles(70,200,220,foam*g,5); scum(80,212,200,Math.round(nScum*g));
    const x=150+50*Math.sin(t*2); c.fillStyle='#f8bbd0'; rr(c,x,120,70,40,10); c.fill(); label(c,tx('c.soap'),176,90,THEME.ink,15); }
  else if(ex.id==='kettle'){ c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(90,320); c.lineTo(110,150); c.lineTo(240,150); c.lineTo(260,320); c.closePath(); c.fill();
    c.strokeStyle='#78909c'; c.lineWidth=10; c.beginPath(); c.arc(175,150,50,Math.PI,0); c.stroke(); c.beginPath(); c.moveTo(250,200); c.lineTo(300,160); c.stroke();
    const th=clamp(r.scaleL/30,2,22)*g; c.fillStyle='#fafafa'; c.fillRect(100,320-th,150,th); c.strokeStyle='#ef6c00'; c.lineWidth=4; c.beginPath(); for(let x=110;x<240;x+=8) c.lineTo(x,316-th-4*Math.sin(x)); c.stroke();
    c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=3; for(let k=0;k<3;k++){ const y=120-((t*30+k*20)%60); c.beginPath(); c.moveTo(300+k*6,y+10); c.quadraticCurveTo(310+k*6,y,300+k*6,y-10); c.stroke(); }
    label(c,tx('c.scale'),176,350,THEME.ink,15); }
  else if(ex.id==='softener'){ c.fillStyle='#90a4ae'; rr(c,130,80,100,250,18); c.fill(); c.fillStyle='#ffe082'; for(let k=0;k<60;k++){ c.beginPath(); c.arc(142+(k%7)*13,96+Math.floor(k/7)*26,5,0,7); c.fill(); }
    for(let k=0;k<6;k++){ const s=((t*0.4+k/6)%1); c.fillStyle='#43a047'; c.beginPath(); c.arc(40+s*90,110,6,0,7); c.fill(); c.fillStyle='#fdd835'; c.beginPath(); c.arc(232+s*90,300,5,0,7); c.fill(); c.beginPath(); c.arc(240+s*90,310,5,0,7); c.fill(); }
    label(c,'Ca²⁺ Mg²⁺ →',76,80,THEME.good,14); label(c,'→ Na⁺',280,272,THEME.gold,14); label(c,tx('c.resin'),180,355,THEME.ink,15); }
  else { [[100,tx('c.tap'),foam,nScum],[250,tx('c.rain'),1,0]].forEach(([x,lab,f,sc])=>{ c.fillStyle='#4fc3f7'; c.beginPath(); c.moveTo(x-60,190); c.lineTo(x+60,190); c.lineTo(x+48,320); c.lineTo(x-48,320); c.closePath(); c.fill();
      c.fillStyle='#ce93d8'; c.fillRect(x-30,240+8*Math.sin(t*2+x),60,24); bubbles(x-55,190,110,f*g,x); scum(x-48,200,96,Math.round(sc*g/2)); label(c,lab,x,350,THEME.ink,14); });
    c.strokeStyle='#90caf9'; c.lineWidth=2; for(let k=0;k<8;k++){ const y=((t*80+k*30)%120)+40; c.beginPath(); c.moveTo(220+k*8,y); c.lineTo(216+k*8,y+10); c.stroke(); } }
  // the water up close: Ca²⁺ and Mg²⁺ ions, soap on top
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(380,60); c.lineTo(380,360); c.lineTo(612,360); c.lineTo(612,60); c.stroke();
  c.fillStyle='rgba(79,195,247,0.25)'; c.fillRect(382,120,228,238);
  const nCa=Math.round(clamp(p.ca/10,0,30)), nMg=Math.round(clamp(p.mg/6,0,25));
  const spot=(k,sp)=>[392+((k*0.618+t*0.03*sp)%1)*204, 140+((k*0.414+t*0.02*sp*(k%2?1:-1)%1+1)%1)*200];
  c.font='800 11px '+CF;
  for(let k=0;k<nCa;k++){ const [x,y]=spot(k,1); c.fillStyle='#43a047'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.fillStyle='#fff'; c.fillText('2+',x,y+1); }
  for(let k=0;k<nMg;k++){ const [x,y]=spot(k+40,1.3); c.fillStyle='#8e24aa'; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); c.fillStyle='#fff'; c.fillText('2+',x,y+1); }
  bubbles(386,120,220,foam*g,11); scum(392,128,200,Math.round(nScum*g));
  label(c,tx('c.close'),497,36,THEME.ink,15); label(c,'● Ca²⁺',440,374,'#43a047',14); label(c,'● Mg²⁺',556,374,'#ab47bc',14);
  label(c,tx(r.H<60?'c.lather':'c.scum'),497,88,r.H<60?THEME.good:THEME.fric,14);
  // hardness scale 0 … 400 mg/L (as CaCO₃)
  const y0=350, y1=70, Y=v=>y0-(y0-y1)*clamp(v,0,400)/400;
  [[0,60,'#4fc3f7','k.soft'],[60,120,'#81c784','k.mod'],[120,180,'#ffb74d','k.hard'],[180,400,'#e57373','k.very']].forEach(([a,b,col,k])=>{ c.fillStyle=col; c.fillRect(680,Y(b),36,Y(a)-Y(b));
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx(k),726,(Y(a)+Y(b))/2,140); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(String(a),884,Y(a)-7,50); });
  const hy=Y(r.H*g); c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(676,hy); c.lineTo(664,hy-8); c.lineTo(664,hy+8); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(676,hy); c.lineTo(720,hy); c.stroke();
  label(c,tx('c.hard'),800,36,THEME.ink,15); label(c,fmt(r.H)+' mg/L',800,372,THEME.gold,15);
  // cards
  const cards=[[tx('v.h'),fmt(r.H)+' mg/L'],[tx('v.soap',{v:fmt(p.V)}),fmt(r.soap)+' g'],[tx('v.scale',{v:fmt(p.V)}),fmt(r.scale)+' g'],[tx('v.na'),fmt(r.na)+' mg/L']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{ca:fmt(p.ca),mg:fmt(p.mg),v:fmt(p.V),cc:CC}),
    steps:[`H = 2.5 × ${fmt(p.ca)} + 4.1 × ${fmt(p.mg)} = ${fmt(r.H)} mg/L`,tx('s1b',{n:fmt(r.n,2),s:fmt(r.soapL)}),`${fmt(r.soapL)} mg/L × ${fmt(p.V)} L = ${fmt(r.soap)} g`],
    ans:tx('a1',{h:fmt(r.H),k:tx(r.k),s:fmt(r.soap)})};
  const ca=pick([20,40,60,80,100]), h=2.5*ca;
  const q2={q:tx('q2',{ca,cc:CC}),steps:[`H = 2.5 × ${ca} = ${h} mg/L`,tx('s2b')],ans:`${h} mg/L · ${tx(cls(h))}`};
  const v=pick([1,1.5,2]), c2=pick([40,80,120]), d=pick([10,30]), sc=2.5*c2*v*d/1000;
  const q3={q:tx('q3',{v,ca:c2,d,cc:CC}),steps:[tx('s3a',{ca:c2,s:2.5*c2,cc:CC}),`${2.5*c2} × ${v} × ${d} = ${fmt(2.5*c2*v*d)} mg`],ans:`${fmt(sc)} g ${CC}`};
  const c4=pick([40,80,120,200]), na=c4/40*2*23;
  const q4={q:tx('q4',{ca:c4}),steps:[tx('s4a',{ca:c4,n:fmt(c4/40)}),tx('s4b',{n:fmt(c4/40),m:fmt(2*c4/40)}),`${fmt(2*c4/40)} × 23 = ${fmt(na)} mg`],ans:`${fmt(na)} mg/L Na⁺`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, low=x.raw.toLowerCase(), pos=[];
  [['ca',KW.caw],['mg',KW.mgw]].forEach(([k,l])=>(l||[]).forEach(w=>{ let i=low.indexOf(w); while(i>=0){ pos.push([i,k,w.length]); i=low.indexOf(w,i+1); } }));
  const conc=nums.filter(n=>!n.kind&&/^mg/.test(after(x,n)));
  const before=conc.length&&pos.some(([i])=>i<conc[0].at); let k0=0;
  conc.forEach(n=>{ let best=null, bd=1e9;
    pos.forEach(([i,k,L])=>{ const d=before?n.at-(i+L):i-n.at; if(d>=0&&d<bd){ bd=d; best=k; } });
    const k=best||(k0++?'mg':'ca'); setP(k,n.v); n.kind='used'; });
  nums.forEach(n=>{ if(n.kind==='volume') setP('V',n.v*n.f/1000); else if(!n.kind&&(KW.litre||[]).some(w=>after(x,n).startsWith(w))){ setP('V',n.v); n.kind='used'; } }); },
tests:[
  ["en","soap won't lather in 10 L of hard water: 80 mg/L calcium and 24 mg/L magnesium","soap",{"ca":80,"mg":24,"V":10}],
  ["en","kettle limescale: 1.5 L of water with 100 mg/L calcium and 10 mg/L magnesium","kettle",{"ca":100,"mg":10,"V":1.5}],
  ["en","water softener for 100 L with 120 mg/L calcium, 30 mg/L magnesium","softener",{"ca":120,"mg":30,"V":100}],
  ["en","washing clothes in tap water vs rain water: 60 mg/L calcium, 15 mg/L magnesium, 30 L","laundry",{"ca":60,"mg":15,"V":30}],
  ["es","el jabón no hace espuma en agua dura: 80 mg/L de calcio y 24 mg/L de magnesio, 10 L","soap",{"ca":80,"mg":24,"V":10}],
  ["es","sarro en el hervidor: 100 mg/L de calcio, 10 mg/L de magnesio, 1.5 L","kettle",{"ca":100,"mg":10,"V":1.5}],
  ["hi","कठोर जल में साबुन: कैल्शियम 80 mg/L, मैग्नीशियम 24 mg/L, 10 लीटर","soap",{"ca":80,"mg":24,"V":10}],
  ["hi","कपड़े धोना, नल का पानी और बारिश का पानी: कैल्शियम 60 mg/L, मैग्नीशियम 15 mg/L, 30 लीटर","laundry",{"ca":60,"mg":15,"V":30}],
  ["te","కెటిల్‌లో పొర: కాల్షియం 100 mg/L, మెగ్నీషియం 10 mg/L, 1.5 లీటర్లు","kettle",{"ca":100,"mg":10,"V":1.5}],
  ["te","నీటి మృదుకారి: కాల్షియం 120 mg/L, మెగ్నీషియం 30 mg/L, 100 లీటర్లు","softener",{"ca":120,"mg":30,"V":100}],
  ["ta","மழை நீரும் குழாய் நீரும்: கால்சியம் 60 mg/L, மெக்னீசியம் 15 mg/L, 30 லிட்டர்","laundry",{"ca":60,"mg":15,"V":30}],
  ["ta","கடின நீரில் சோப்பு: கால்சியம் 80 mg/L, மெக்னீசியம் 24 mg/L, 10 லிட்டர்","soap",{"ca":80,"mg":24,"V":10}],
  ["kn","ನೀರಿನ ಮೃದುಕಾರಕ: ಕ್ಯಾಲ್ಸಿಯಂ 120 mg/L, ಮೆಗ್ನೀಸಿಯಮ್ 30 mg/L, 100 ಲೀಟರ್","softener",{"ca":120,"mg":30,"V":100}],
  ["kn","ಕೆಟಲ್‌ನಲ್ಲಿ ಪದರ: ಕ್ಯಾಲ್ಸಿಯಂ 100 mg/L, ಮೆಗ್ನೀಸಿಯಮ್ 10 mg/L, 1.5 ಲೀಟರ್","kettle",{"ca":100,"mg":10,"V":1.5}]
],
i18n:{
 en:{
   "sw.ex_soap":"Someone washes in {v} L (litres) of tap water, but the soap will not make foam.","sw.ex_kettle":"A kettle boils {v} L of tap water.","sw.ex_softener":"A water softener at home treats {v} L of tap water.","sw.ex_laundry":"A washing load uses {v} L of tap water.","sw.board":"Each litre holds {ca} mg (milligrams) of calcium and {mg} mg of magnesium, picked up from rocks.","sw.idea":"Calcium and magnesium grab soap and turn it into grey <b>scum</b> instead of foam. Water with a lot of them is called <b>hard water</b>. Rain water has almost none, so it is soft.","sw.none":"There is no calcium or magnesium: the water is <b>soft</b>, so soap foams at once and nothing is wasted.","sw.score":"Hardness score: 2.5 × {ca} + 4.1 × {mg} = <b>{h} mg/L</b>, so the water is <b>{k}</b> (below 60 is soft, 180 or more is very hard).","sw.noScale":"With no calcium, boiling leaves no chalky scale.","sw.scale":"Boiling turns the calcium into white, chalky <b>scale</b> (limescale): about {s} g from {v} L. Scale on the heater wastes energy.","sw.soft":"The softener swaps each calcium or magnesium for sodium, so soap foams again. The water gains about <b>{na} mg/L</b> of sodium.","sw.scum":"Before any foam appears, about <b>{s} g of soap</b> is wasted as scum in {v} L. Hard water is still safe to drink.","sw.try":"Try it: drag calcium and magnesium down to 0 and watch the scum vanish, the foam come back and the black pointer drop to \"soft\".",
  "name":"Hard & Soft Water",
  "fsub":"dissolved Ca²⁺ and Mg²⁺ make water hard: they turn soap into scum instead of lather (hardness in mg/L as CaCO₃)",
  "idea":"Rainwater is soft. As water runs through rocks it picks up calcium and magnesium ions. These ions grab soap and make a grey scum, so hard water lathers poorly, and on heating they leave scale in kettles and pipes.",
  "p.ca":"calcium Ca²⁺","p.mg":"magnesium Mg²⁺","p.V":"water used",
  "ex.soap":"🧼 Soap that will not lather","ex.kettle":"🫖 Scale inside a kettle","ex.softener":"🚰 A water softener","ex.laundry":"👕 Washing in tap vs rain water",
  "k.soft":"soft","k.mod":"moderately hard","k.hard":"hard","k.very":"very hard",
  "u.mmol":"mmol",
  "v.h":"hardness (as CaCO₃)","v.k":"type","v.n":"Ca²⁺ + Mg²⁺","v.soap":"soap wasted in {v} L","v.scale":"scale from {v} L","v.na":"Na⁺ after a softener",
  "t1":"Ca²⁺ {ca} mg/L and Mg²⁺ {mg} mg/L give a hardness of {h} mg/L as {cc}: the water is {k}.",
  "t2":"Each Ca²⁺ or Mg²⁺ ion grabs 2 soap ions and makes scum, so about {s} g of soap is wasted in {v} L before any lather forms.",
  "t2z":"There is almost no Ca²⁺ or Mg²⁺: soap lathers at once and nothing is wasted.",
  "t3":"Ask: why does rainwater lather easily but well water often does not? (Rain has almost no dissolved Ca²⁺ and Mg²⁺; groundwater picks them up from rocks such as limestone.)",
  "t4.soap":"Hard water is not unsafe to drink, but it wastes soap and leaves a ring of scum in buckets and on skin. Detergents and shampoos still lather because they do not form scum.",
  "t4.kettle":"Boiling turns dissolved calcium hydrogencarbonate into {cc}: the white, chalky scale. Scale on the heating coil wastes energy, so the kettle takes longer to boil.",
  "t4.softener":"A softener holds resin beads loaded with Na⁺. Each Ca²⁺ is swapped for 2 Na⁺, so the water gains about {na} mg/L of sodium and soap lathers again.",
  "t4.laundry":"Clothes washed in hard tap water need more soap and can feel stiff; rainwater or softened water washes with less soap.",
  "c.soap":"soap in hard water","c.scale":"scale on the coil","c.resin":"resin swaps ions","c.tap":"tap water","c.rain":"rain water",
  "c.close":"the water up close","c.lather":"soap lathers","c.scum":"soap → scum","c.hard":"hardness (mg/L)",
  "q1":"On the board: water with {ca} mg/L Ca²⁺ and {mg} mg/L Mg²⁺. Find its hardness as {cc}. How much soap is wasted in {v} L?",
  "s1b":"Ca²⁺ + Mg²⁺ = {n} mmol/L; each takes 2 soap ions: 2 × {n} × 306 = {s} mg/L",
  "a1":"H = {h} mg/L ({k}); about {s} g of soap wasted",
  "q2":"Well water has {ca} mg/L of Ca²⁺ and no Mg²⁺. What is its hardness as {cc}? Is it soft or hard?",
  "s2b":"Soft below 60 · moderately hard 60–120 · hard 120–180 · very hard above 180",
  "q3":"A kettle boils {v} L of water a day with {ca} mg/L of Ca²⁺ (all temporary hardness). How much scale ({cc}) can form in {d} days?",
  "s3a":"{ca} mg/L Ca²⁺ × 100 ÷ 40 = {s} mg/L of {cc}",
  "q4":"An ion-exchange softener removes {ca} mg/L of Ca²⁺. Each Ca²⁺ is swapped for 2 Na⁺. How much Na⁺ goes into each litre?",
  "s4a":"{ca} ÷ 40 = {n} mmol of Ca²⁺ per litre","s4b":"Na⁺ = 2 × {n} = {m} mmol"
 },
 es:{
   "sw.ex_soap":"Alguien se lava con {v} L (litros) de agua del grifo, pero el jabón no hace espuma.","sw.ex_kettle":"Un hervidor calienta {v} L de agua del grifo hasta hervir.","sw.ex_softener":"Un descalcificador en casa trata {v} L de agua del grifo.","sw.ex_laundry":"Una colada usa {v} L de agua del grifo.","sw.board":"Cada litro lleva {ca} mg (miligramos) de calcio y {mg} mg de magnesio, recogidos de las rocas.","sw.idea":"El calcio y el magnesio atrapan el jabón y lo convierten en <b>grumos</b> grises en vez de espuma. El agua con mucho de ellos se llama <b>agua dura</b>. El agua de lluvia casi no tiene, así que es blanda.","sw.none":"No hay calcio ni magnesio: el agua es <b>blanda</b>, así que el jabón hace espuma enseguida y no se desperdicia nada.","sw.score":"Puntuación de dureza: 2.5 × {ca} + 4.1 × {mg} = <b>{h} mg/L</b>, así que el agua es <b>{k}</b> (menos de 60 es blanda, 180 o más es muy dura).","sw.noScale":"Sin calcio, al hervir no queda sarro calcáreo.","sw.scale":"Al hervir, el calcio se convierte en <b>sarro</b> blanco y calcáreo: unos {s} g de {v} L. El sarro en la resistencia desperdicia energía.","sw.soft":"El descalcificador cambia cada calcio o magnesio por sodio, así que el jabón vuelve a hacer espuma. El agua gana unos <b>{na} mg/L</b> de sodio.","sw.scum":"Antes de que aparezca espuma, se desperdician unos <b>{s} g de jabón</b> como grumos en {v} L. El agua dura sigue siendo segura para beber.","sw.try":"Pruébalo: baja el calcio y el magnesio hasta 0 y mira cómo desaparecen los grumos, vuelve la espuma y la aguja negra baja hasta \"blanda\".",
  "name":"Agua dura y agua blanda",
  "fsub":"el Ca²⁺ y el Mg²⁺ disueltos endurecen el agua: convierten el jabón en grumos en vez de espuma (dureza en mg/L como CaCO₃)",
  "idea":"El agua de lluvia es blanda. Al pasar por las rocas, el agua recoge iones de calcio y magnesio. Estos iones atrapan el jabón y forman grumos grises: el agua dura hace poca espuma y, al calentarse, deja sarro en hervidores y tuberías.",
  "p.ca":"calcio Ca²⁺","p.mg":"magnesio Mg²⁺","p.V":"agua usada",
  "ex.soap":"🧼 Jabón que no hace espuma","ex.kettle":"🫖 Sarro en un hervidor","ex.softener":"🚰 Un descalcificador","ex.laundry":"👕 Lavar con agua del grifo o de lluvia",
  "k.soft":"blanda","k.mod":"algo dura","k.hard":"dura","k.very":"muy dura",
  "u.mmol":"mmol",
  "v.h":"dureza (como CaCO₃)","v.k":"tipo","v.n":"Ca²⁺ + Mg²⁺","v.soap":"jabón perdido en {v} L","v.scale":"sarro de {v} L","v.na":"Na⁺ tras el descalcificador",
  "t1":"Ca²⁺ {ca} mg/L y Mg²⁺ {mg} mg/L dan una dureza de {h} mg/L como {cc}: el agua es {k}.",
  "t2":"Cada ion Ca²⁺ o Mg²⁺ atrapa 2 iones de jabón y forma grumos: se pierden unos {s} g de jabón en {v} L antes de que salga espuma.",
  "t2z":"Casi no hay Ca²⁺ ni Mg²⁺: el jabón hace espuma enseguida y no se pierde nada.",
  "t3":"Pregunta: ¿por qué el agua de lluvia hace espuma fácil y la de pozo muchas veces no? (La lluvia casi no tiene Ca²⁺ ni Mg²⁺ disueltos; el agua subterránea los recoge de rocas como la caliza.)",
  "t4.soap":"El agua dura no es peligrosa para beber, pero gasta jabón y deja un anillo de grumos en cubetas y en la piel. Los detergentes y champús sí hacen espuma porque no forman grumos.",
  "t4.kettle":"Al hervir, el hidrogenocarbonato de calcio disuelto se vuelve {cc}: el sarro blanco y calizo. El sarro sobre la resistencia desperdicia energía y el agua tarda más en hervir.",
  "t4.softener":"Un descalcificador tiene bolitas de resina cargadas con Na⁺. Cada Ca²⁺ se cambia por 2 Na⁺: el agua gana unos {na} mg/L de sodio y el jabón vuelve a hacer espuma.",
  "t4.laundry":"La ropa lavada con agua dura del grifo necesita más jabón y puede quedar rígida; con agua de lluvia o descalcificada se usa menos jabón.",
  "c.soap":"jabón en agua dura","c.scale":"sarro en la resistencia","c.resin":"la resina cambia iones","c.tap":"agua del grifo","c.rain":"agua de lluvia",
  "c.close":"el agua de cerca","c.lather":"el jabón hace espuma","c.scum":"jabón → grumos","c.hard":"dureza (mg/L)",
  "q1":"En la pizarra: agua con {ca} mg/L de Ca²⁺ y {mg} mg/L de Mg²⁺. Halla su dureza como {cc}. ¿Cuánto jabón se pierde en {v} L?",
  "s1b":"Ca²⁺ + Mg²⁺ = {n} mmol/L; cada uno atrapa 2 iones de jabón: 2 × {n} × 306 = {s} mg/L",
  "a1":"H = {h} mg/L ({k}); se pierden unos {s} g de jabón",
  "q2":"El agua de un pozo tiene {ca} mg/L de Ca²⁺ y nada de Mg²⁺. ¿Cuál es su dureza como {cc}? ¿Es blanda o dura?",
  "s2b":"Blanda bajo 60 · algo dura 60–120 · dura 120–180 · muy dura sobre 180",
  "q3":"Un hervidor calienta {v} L de agua al día con {ca} mg/L de Ca²⁺ (toda dureza temporal). ¿Cuánto sarro ({cc}) puede formarse en {d} días?",
  "s3a":"{ca} mg/L de Ca²⁺ × 100 ÷ 40 = {s} mg/L de {cc}",
  "q4":"Un descalcificador de intercambio iónico quita {ca} mg/L de Ca²⁺. Cada Ca²⁺ se cambia por 2 Na⁺. ¿Cuánto Na⁺ entra en cada litro?",
  "s4a":"{ca} ÷ 40 = {n} mmol de Ca²⁺ por litro","s4b":"Na⁺: 2 × {n} = {m} mmol por litro"
 },
 hi:{
   "sw.ex_soap":"कोई {v} L (लीटर) नल के पानी में नहाता है, पर साबुन झाग नहीं बनाता।","sw.ex_kettle":"एक केतली {v} L नल का पानी उबालती है।","sw.ex_softener":"घर का जल मृदुकारी {v} L नल के पानी को उपचारित करता है।","sw.ex_laundry":"कपड़ों की एक धुलाई में {v} L नल का पानी लगता है।","sw.board":"हर लीटर में चट्टानों से आया {ca} mg (मिलीग्राम) कैल्शियम और {mg} mg मैग्नीशियम है।","sw.idea":"कैल्शियम और मैग्नीशियम साबुन को पकड़कर झाग की जगह धूसर <b>मैल</b> बना देते हैं। जिस पानी में ये बहुत हों उसे <b>कठोर जल</b> कहते हैं। वर्षा जल में ये लगभग नहीं होते, इसलिए वह मृदु है।","sw.none":"कोई कैल्शियम या मैग्नीशियम नहीं है: पानी <b>मृदु</b> है, इसलिए साबुन तुरंत झाग देता है और कुछ बर्बाद नहीं होता।","sw.score":"कठोरता अंक: 2.5 × {ca} + 4.1 × {mg} = <b>{h} mg/L</b>, इसलिए पानी <b>{k}</b> है (60 से कम मृदु, 180 या ज़्यादा बहुत कठोर)।","sw.noScale":"कैल्शियम न होने से उबालने पर कोई खड़िया जैसी पपड़ी नहीं बनती।","sw.scale":"उबालने से कैल्शियम सफ़ेद, खड़िया जैसी <b>पपड़ी</b> बन जाता है: {v} L से लगभग {s} g। हीटर पर जमी पपड़ी ऊर्जा बर्बाद करती है।","sw.soft":"मृदुकारी हर कैल्शियम या मैग्नीशियम को सोडियम से बदल देता है, इसलिए साबुन फिर झाग देता है। पानी में लगभग <b>{na} mg/L</b> सोडियम बढ़ जाता है।","sw.scum":"झाग आने से पहले {v} L में लगभग <b>{s} g साबुन</b> मैल बनकर बर्बाद हो जाता है। कठोर जल फिर भी पीने के लिए सुरक्षित है।","sw.try":"करके देखो: कैल्शियम और मैग्नीशियम को 0 तक घटाओ और देखो कि मैल गायब होता है, झाग लौटता है और काली सुई \"मृदु\" पर आ जाती है।",
  "name":"कठोर और मृदु जल",
  "fsub":"घुले Ca²⁺ और Mg²⁺ जल को कठोर बनाते हैं: ये साबुन को झाग के बजाय मैल में बदल देते हैं (कठोरता mg/L में, Ca⁠CO₃ के रूप में)",
  "idea":"वर्षा जल मृदु होता है। चट्टानों से बहते हुए जल कैल्शियम और मैग्नीशियम आयन घोल लेता है। ये आयन साबुन से जुड़कर धूसर मैल बनाते हैं, इसलिए कठोर जल में झाग कम बनता है, और गरम करने पर केतली व पाइपों में परत जमती है।",
  "p.ca":"कैल्शियम Ca²⁺","p.mg":"मैग्नीशियम Mg²⁺","p.V":"प्रयुक्त जल",
  "ex.soap":"🧼 साबुन जिसमें झाग नहीं बनता","ex.kettle":"🫖 केतली के अंदर परत","ex.softener":"🚰 जल मृदुकारी","ex.laundry":"👕 नल और वर्षा जल में धुलाई",
  "k.soft":"मृदु","k.mod":"मध्यम कठोर","k.hard":"कठोर","k.very":"बहुत कठोर",
  "u.mmol":"मिलीमोल",
  "v.h":"कठोरता (Ca⁠CO₃ के रूप में)","v.k":"प्रकार","v.n":"Ca²⁺ + Mg²⁺","v.soap":"{v} L में व्यर्थ साबुन","v.scale":"{v} L से परत","v.na":"मृदुकारी के बाद Na⁺",
  "t1":"Ca²⁺ {ca} mg/L और Mg²⁺ {mg} mg/L से कठोरता {h} mg/L ({cc} के रूप में) है: जल {k} है।",
  "t2":"हर Ca²⁺ या Mg²⁺ आयन साबुन के 2 आयन पकड़कर मैल बनाता है, इसलिए झाग बनने से पहले {v} L में लगभग {s} g साबुन व्यर्थ जाता है।",
  "t2z":"Ca²⁺ या Mg²⁺ लगभग नहीं है: साबुन तुरंत झाग देता है और कुछ व्यर्थ नहीं जाता।",
  "t3":"पूछिए: वर्षा जल में झाग आसानी से क्यों बनता है पर कुएँ के जल में अक्सर नहीं? (वर्षा जल में घुले Ca²⁺ और Mg²⁺ लगभग नहीं होते; भूजल इन्हें चूना-पत्थर जैसी चट्टानों से लेता है।)",
  "t4.soap":"कठोर जल पीने में असुरक्षित नहीं है, पर यह साबुन बर्बाद करता है और बाल्टी व त्वचा पर मैल छोड़ता है। अपमार्जक और शैम्पू फिर भी झाग देते हैं क्योंकि वे मैल नहीं बनाते।",
  "t4.kettle":"उबालने पर घुला कैल्शियम हाइड्रोजनकार्बोनेट {cc} बन जाता है: यही सफ़ेद, चूने जैसी परत है। तापक कुंडली पर परत ऊर्जा बर्बाद करती है, इसलिए केतली देर से उबालती है।",
  "t4.softener":"मृदुकारी में Na⁺ से भरे रेज़िन के दाने होते हैं। हर Ca²⁺ के बदले 2 Na⁺ आते हैं, इसलिए जल में लगभग {na} mg/L सोडियम बढ़ता है और साबुन फिर झाग देता है।",
  "t4.laundry":"कठोर नल के जल में धुले कपड़ों में अधिक साबुन लगता है और वे कड़े लग सकते हैं; वर्षा जल या मृदु किए जल में कम साबुन लगता है।",
  "c.soap":"कठोर जल में साबुन","c.scale":"कुंडली पर परत","c.resin":"रेज़िन आयन बदलता है","c.tap":"नल का जल","c.rain":"वर्षा जल",
  "c.close":"जल को पास से देखें","c.lather":"साबुन झाग देता है","c.scum":"साबुन → मैल","c.hard":"कठोरता (mg/L)",
  "q1":"बोर्ड पर: जल में {ca} mg/L Ca²⁺ और {mg} mg/L Mg²⁺ है। {cc} के रूप में इसकी कठोरता ज्ञात कीजिए। {v} L में कितना साबुन व्यर्थ जाता है?",
  "s1b":"Ca²⁺ + Mg²⁺ = {n} मिलीमोल/L; हर एक साबुन के 2 आयन लेता है: 2 × {n} × 306 = {s} mg/L",
  "a1":"H = {h} mg/L ({k}); लगभग {s} g साबुन व्यर्थ",
  "q2":"कुएँ के जल में {ca} mg/L Ca²⁺ है और Mg²⁺ नहीं है। {cc} के रूप में इसकी कठोरता क्या है? यह मृदु है या कठोर?",
  "s2b":"60 से कम मृदु · 60–120 मध्यम कठोर · 120–180 कठोर · 180 से अधिक बहुत कठोर",
  "q3":"एक केतली रोज़ {v} L जल उबालती है जिसमें {ca} mg/L Ca²⁺ है (सारी अस्थायी कठोरता)। {d} दिनों में कितनी परत ({cc}) बन सकती है?",
  "s3a":"{ca} mg/L Ca²⁺ × 100 ÷ 40 = {s} mg/L {cc}",
  "q4":"एक आयन-विनिमय मृदुकारी {ca} mg/L Ca²⁺ हटाता है। हर Ca²⁺ के बदले 2 Na⁺ आते हैं। हर लीटर में कितना Na⁺ जाता है?",
  "s4a":"{ca} ÷ 40 = प्रति लीटर {n} मिलीमोल Ca²⁺","s4b":"Na⁺ = 2 × {n} = {m} मिलीमोल"
 },
 te:{
   "sw.ex_soap":"ఎవరో {v} L (లీటర్లు) కుళాయి నీటితో స్నానం చేస్తారు, కానీ సబ్బు నురగ రాదు.","sw.ex_kettle":"ఒక కెటిల్ {v} L కుళాయి నీటిని మరిగిస్తుంది.","sw.ex_softener":"ఇంట్లోని నీటి మృదుకారి {v} L కుళాయి నీటిని శుద్ధి చేస్తుంది.","sw.ex_laundry":"ఒక బట్టల ఉతుకుకు {v} L కుళాయి నీరు వాడతారు.","sw.board":"ప్రతి లీటరులో రాళ్ల నుంచి చేరిన {ca} mg (మిల్లీగ్రాములు) కాల్షియం, {mg} mg మెగ్నీషియం ఉన్నాయి.","sw.idea":"కాల్షియం, మెగ్నీషియం సబ్బును పట్టుకుని నురగకు బదులు బూడిద రంగు <b>మడ్డి</b>గా మారుస్తాయి. ఇవి ఎక్కువగా ఉన్న నీటిని <b>కఠిన జలం</b> అంటారు. వర్షపు నీటిలో ఇవి దాదాపు ఉండవు, కాబట్టి అది మృదువు.","sw.none":"కాల్షియం గానీ మెగ్నీషియం గానీ లేవు: నీరు <b>మృదువు</b>, కాబట్టి సబ్బు వెంటనే నురగ వస్తుంది, ఏదీ వృథా కాదు.","sw.score":"కాఠిన్య స్కోరు: 2.5 × {ca} + 4.1 × {mg} = <b>{h} mg/L</b>, కాబట్టి నీరు <b>{k}</b> (60 కంటే తక్కువ మృదువు, 180 లేదా ఎక్కువ చాలా కఠినం).","sw.noScale":"కాల్షియం లేనందువల్ల మరిగించినా సుద్ద లాంటి పొలుసు ఏర్పడదు.","sw.scale":"మరిగించడం వల్ల కాల్షియం తెల్లని, సుద్ద లాంటి <b>పొలుసు</b>గా మారుతుంది: {v} L నుంచి సుమారు {s} g. హీటర్‌పై పొలుసు శక్తిని వృథా చేస్తుంది.","sw.soft":"మృదుకారి ప్రతి కాల్షియం లేదా మెగ్నీషియంను సోడియంతో మార్చేస్తుంది, కాబట్టి సబ్బు మళ్లీ నురగ వస్తుంది. నీటిలో సుమారు <b>{na} mg/L</b> సోడియం చేరుతుంది.","sw.scum":"నురగ రాకముందే {v} L నీటిలో సుమారు <b>{s} g సబ్బు</b> మడ్డిగా వృథా అవుతుంది. కఠిన జలం తాగడానికి సురక్షితమే.","sw.try":"ప్రయత్నించు: కాల్షియం, మెగ్నీషియంలను 0 కి తగ్గించి, మడ్డి మాయమై, నురగ తిరిగి వచ్చి, నల్ల ముల్లు \"మృదువు\" వద్దకు దిగడం చూడు.",
  "name":"కఠిన జలం, మృదు జలం",
  "fsub":"కరిగిన Ca²⁺, Mg²⁺ నీటిని కఠినం చేస్తాయి: అవి సబ్బును నురుగుకు బదులు మడ్డిగా మారుస్తాయి (కాఠిన్యత mg/L లో, Ca⁠CO₃ గా)",
  "idea":"వర్షపు నీరు మృదువైనది. రాళ్ల గుండా ప్రవహిస్తూ నీరు కాల్షియం, మెగ్నీషియం అయాన్లను కరిగించుకుంటుంది. ఈ అయాన్లు సబ్బును పట్టుకుని బూడిద రంగు మడ్డి చేస్తాయి: కఠిన జలంలో నురుగు తక్కువ, వేడి చేస్తే కెటిల్‌లో, పైపుల్లో పొర పేరుకుంటుంది.",
  "p.ca":"కాల్షియం Ca²⁺","p.mg":"మెగ్నీషియం Mg²⁺","p.V":"వాడిన నీరు",
  "ex.soap":"🧼 నురుగు రాని సబ్బు","ex.kettle":"🫖 కెటిల్ లోపల పొర","ex.softener":"🚰 నీటి మృదుకారి","ex.laundry":"👕 కుళాయి నీరు, వర్షపు నీటితో ఉతకడం",
  "k.soft":"మృదువు","k.mod":"కొంత కఠినం","k.hard":"కఠినం","k.very":"చాలా కఠినం",
  "u.mmol":"మిల్లీమోల్",
  "v.h":"కాఠిన్యత (Ca⁠CO₃ గా)","v.k":"రకం","v.n":"Ca²⁺ + Mg²⁺","v.soap":"{v} L లో వృథా సబ్బు","v.scale":"{v} L నుండి పొర","v.na":"మృదుకారి తర్వాత Na⁺",
  "t1":"Ca²⁺ {ca} mg/L, Mg²⁺ {mg} mg/L వల్ల కాఠిన్యత {h} mg/L ({cc} గా): నీరు {k}.",
  "t2":"ప్రతి Ca²⁺ లేదా Mg²⁺ అయాన్ 2 సబ్బు అయాన్లను పట్టుకుని మడ్డి చేస్తుంది: నురుగు రాకముందే {v} L లో సుమారు {s} g సబ్బు వృథా అవుతుంది.",
  "t2z":"Ca²⁺, Mg²⁺ దాదాపు లేవు: సబ్బు వెంటనే నురుగు ఇస్తుంది, ఏమీ వృథా కాదు.",
  "t3":"అడగండి: వర్షపు నీటిలో నురుగు సులభంగా వస్తుంది, బావి నీటిలో తరచుగా రాదు ఎందుకు? (వర్షపు నీటిలో కరిగిన Ca²⁺, Mg²⁺ దాదాపు లేవు; భూగర్భ జలం సున్నపురాయి వంటి రాళ్ల నుండి వాటిని తీసుకుంటుంది.)",
  "t4.soap":"కఠిన జలం తాగడానికి ప్రమాదకరం కాదు, కానీ సబ్బును వృథా చేస్తుంది, బకెట్లపై, చర్మంపై మడ్డి వదులుతుంది. డిటర్జెంట్లు, షాంపూలు మడ్డి చేయవు కాబట్టి నురుగు ఇస్తాయి.",
  "t4.kettle":"మరిగించినప్పుడు కరిగిన కాల్షియం హైడ్రోజన్ కార్బొనేట్ {cc} గా మారుతుంది: అదే తెల్లని సుద్ద లాంటి పొర. హీటర్ కాయిల్‌పై పొర శక్తిని వృథా చేస్తుంది, కెటిల్ ఆలస్యంగా మరిగిస్తుంది.",
  "t4.softener":"మృదుకారిలో Na⁺ నింపిన రెసిన్ పూసలు ఉంటాయి. ప్రతి Ca²⁺ కు బదులు 2 Na⁺ వస్తాయి: నీటిలో సుమారు {na} mg/L సోడియం చేరుతుంది, సబ్బు మళ్లీ నురుగు ఇస్తుంది.",
  "t4.laundry":"కఠిన కుళాయి నీటితో ఉతికిన బట్టలకు ఎక్కువ సబ్బు కావాలి, అవి గట్టిగా అనిపించవచ్చు; వర్షపు నీరు లేదా మృదువు చేసిన నీటితో తక్కువ సబ్బు చాలు.",
  "c.soap":"కఠిన జలంలో సబ్బు","c.scale":"కాయిల్‌పై పొర","c.resin":"రెసిన్ అయాన్లను మారుస్తుంది","c.tap":"కుళాయి నీరు","c.rain":"వర్షపు నీరు",
  "c.close":"నీటిని దగ్గరగా చూస్తే","c.lather":"సబ్బు నురుగు ఇస్తుంది","c.scum":"సబ్బు → మడ్డి","c.hard":"కాఠిన్యత (mg/L)",
  "q1":"బోర్డుపై: నీటిలో {ca} mg/L Ca²⁺, {mg} mg/L Mg²⁺ ఉన్నాయి. {cc} గా దాని కాఠిన్యత కనుగొనండి. {v} L లో ఎంత సబ్బు వృథా అవుతుంది?",
  "s1b":"Ca²⁺ + Mg²⁺ = {n} మిల్లీమోల్/L; ఒక్కొక్కటి 2 సబ్బు అయాన్లు తీసుకుంటుంది: 2 × {n} × 306 = {s} mg/L",
  "a1":"H = {h} mg/L ({k}); సుమారు {s} g సబ్బు వృథా",
  "q2":"బావి నీటిలో {ca} mg/L Ca²⁺ ఉంది, Mg²⁺ లేదు. {cc} గా దాని కాఠిన్యత ఎంత? అది మృదువా, కఠినమా?",
  "s2b":"60 కంటే తక్కువ మృదువు · 60–120 కొంత కఠినం · 120–180 కఠినం · 180 పైన చాలా కఠినం",
  "q3":"ఒక కెటిల్ రోజూ {ca} mg/L Ca²⁺ ఉన్న {v} L నీటిని మరిగిస్తుంది (అంతా తాత్కాలిక కాఠిన్యత). {d} రోజుల్లో ఎంత పొర ({cc}) ఏర్పడవచ్చు?",
  "s3a":"{ca} mg/L Ca²⁺ × 100 ÷ 40 = {s} mg/L {cc}",
  "q4":"అయాన్ మార్పిడి మృదుకారి {ca} mg/L Ca²⁺ ను తొలగిస్తుంది. ప్రతి Ca²⁺ కు బదులు 2 Na⁺ వస్తాయి. ప్రతి లీటరులోకి ఎంత Na⁺ చేరుతుంది?",
  "s4a":"{ca} ÷ 40 = లీటరుకు {n} మిల్లీమోల్ Ca²⁺","s4b":"Na⁺ = 2 × {n} = {m} మిల్లీమోల్"
 },
 ta:{
   "sw.ex_soap":"ஒருவர் {v} L (லிட்டர்) குழாய் நீரில் குளிக்கிறார், ஆனால் சோப்பு நுரைப்பதில்லை.","sw.ex_kettle":"ஒரு கெட்டில் {v} L குழாய் நீரைக் கொதிக்க வைக்கிறது.","sw.ex_softener":"வீட்டில் உள்ள நீர் மென்மையாக்கி {v} L குழாய் நீரைச் சுத்திகரிக்கிறது.","sw.ex_laundry":"ஒரு முறை துணி துவைக்க {v} L குழாய் நீர் பயன்படுகிறது.","sw.board":"ஒவ்வொரு லிட்டரிலும் பாறைகளிலிருந்து சேர்ந்த {ca} mg (மில்லிகிராம்) கால்சியமும் {mg} mg மெக்னீசியமும் உள்ளன.","sw.idea":"கால்சியமும் மெக்னீசியமும் சோப்பைப் பற்றி நுரைக்குப் பதிலாகச் சாம்பல் நிறக் <b>கசடாக</b> மாற்றுகின்றன. இவை அதிகம் உள்ள நீர் <b>கடின நீர்</b> எனப்படும். மழை நீரில் இவை கிட்டத்தட்ட இல்லை, எனவே அது மென்மையானது.","sw.none":"கால்சியமோ மெக்னீசியமோ இல்லை: நீர் <b>மென்மை</b>யானது, எனவே சோப்பு உடனே நுரைக்கிறது, எதுவும் வீணாவதில்லை.","sw.score":"கடினத்தன்மை மதிப்பெண்: 2.5 × {ca} + 4.1 × {mg} = <b>{h} mg/L</b>, எனவே நீர் <b>{k}</b> (60 அளவுக்குக் கீழே மென்மை, 180 அல்லது அதற்கு மேல் மிகக் கடினம்).","sw.noScale":"கால்சியம் இல்லாததால் கொதிக்க வைத்தாலும் சுண்ணாம்புப் படிவு உருவாவதில்லை.","sw.scale":"கொதிக்க வைப்பதால் கால்சியம் வெண்மையான, சுண்ணாம்பு போன்ற <b>படிவாக</b> மாறுகிறது: {v} L நீரிலிருந்து சுமார் {s} g. சூடாக்கியின் மேல் படிவு ஆற்றலை வீணாக்குகிறது.","sw.soft":"மென்மையாக்கி ஒவ்வொரு கால்சியம் அல்லது மெக்னீசியத்தையும் சோடியமாக மாற்றுகிறது, எனவே சோப்பு மீண்டும் நுரைக்கிறது. நீரில் சுமார் <b>{na} mg/L</b> சோடியம் கூடுகிறது.","sw.scum":"நுரை வருவதற்கு முன்பே {v} L நீரில் சுமார் <b>{s} g சோப்பு</b> கசடாக வீணாகிறது. கடின நீர் குடிக்கப் பாதுகாப்பானதே.","sw.try":"செய்து பார்: கால்சியம், மெக்னீசியம் இரண்டையும் 0 வரை குறைத்து, கசடு மறைந்து, நுரை திரும்பி, கருப்பு முள் \"மென்மை\" நிலைக்கு இறங்குவதைப் பார்.",
  "name":"கடின நீரும் மென் நீரும்",
  "fsub":"கரைந்த Ca²⁺, Mg²⁺ நீரைக் கடினமாக்குகின்றன: அவை சோப்பை நுரைக்குப் பதிலாகக் கசடாக்குகின்றன (கடினத்தன்மை mg/L இல், Ca⁠CO₃ ஆக)",
  "idea":"மழை நீர் மென்மையானது. பாறைகள் வழியே ஓடும்போது நீர் கால்சியம், மெக்னீசியம் அயனிகளைக் கரைத்துக்கொள்கிறது. இந்த அயனிகள் சோப்பைப் பிடித்துச் சாம்பல் நிறக் கசடு ஆக்குகின்றன: கடின நீரில் நுரை குறைவு, சூடாக்கினால் கெட்டிலிலும் குழாய்களிலும் படிவு சேரும்.",
  "p.ca":"கால்சியம் Ca²⁺","p.mg":"மெக்னீசியம் Mg²⁺","p.V":"பயன்படுத்திய நீர்",
  "ex.soap":"🧼 நுரைக்காத சோப்பு","ex.kettle":"🫖 கெட்டிலுக்குள் படிவு","ex.softener":"🚰 நீர் மென்மையாக்கி","ex.laundry":"👕 குழாய் நீரிலும் மழை நீரிலும் துவைத்தல்",
  "k.soft":"மென்மை","k.mod":"ஓரளவு கடினம்","k.hard":"கடினம்","k.very":"மிகக் கடினம்",
  "u.mmol":"மில்லிமோல்",
  "v.h":"கடினத்தன்மை (Ca⁠CO₃ ஆக)","v.k":"வகை","v.n":"Ca²⁺ + Mg²⁺","v.soap":"{v} L இல் வீணான சோப்பு","v.scale":"{v} L இலிருந்து படிவு","v.na":"மென்மையாக்கிக்குப் பின் Na⁺",
  "t1":"Ca²⁺ {ca} mg/L, Mg²⁺ {mg} mg/L ஆல் கடினத்தன்மை {h} mg/L ({cc} ஆக): நீர் {k}.",
  "t2":"ஒவ்வொரு Ca²⁺ அல்லது Mg²⁺ அயனியும் 2 சோப்பு அயனிகளைப் பிடித்துக் கசடு ஆக்குகிறது: நுரை வரும் முன் {v} L இல் சுமார் {s} g சோப்பு வீணாகிறது.",
  "t2z":"Ca²⁺, Mg²⁺ கிட்டத்தட்ட இல்லை: சோப்பு உடனே நுரைக்கிறது, எதுவும் வீணாகாது.",
  "t3":"கேளுங்கள்: மழை நீரில் எளிதாக நுரை வருகிறது, கிணற்று நீரில் பெரும்பாலும் வருவதில்லை ஏன்? (மழை நீரில் கரைந்த Ca²⁺, Mg²⁺ கிட்டத்தட்ட இல்லை; நிலத்தடி நீர் சுண்ணாம்புக்கல் போன்ற பாறைகளிலிருந்து அவற்றைப் பெறுகிறது.)",
  "t4.soap":"கடின நீர் குடிக்க ஆபத்தானது அல்ல, ஆனால் சோப்பை வீணாக்குகிறது, வாளியிலும் தோலிலும் கசடு விடுகிறது. சலவைத்தூள்களும் ஷாம்பூக்களும் கசடு ஆக்காததால் நுரைக்கின்றன.",
  "t4.kettle":"கொதிக்கும்போது கரைந்த கால்சியம் ஹைட்ரஜன் கார்பனேட் {cc} ஆக மாறுகிறது: அதுவே வெள்ளை சுண்ணாம்புப் படிவு. சூடாக்கும் சுருளில் படிவு ஆற்றலை வீணாக்குகிறது, கெட்டில் தாமதமாகக் கொதிக்கிறது.",
  "t4.softener":"மென்மையாக்கியில் Na⁺ நிரம்பிய ரெசின் மணிகள் உள்ளன. ஒவ்வொரு Ca²⁺ க்கும் பதிலாக 2 Na⁺ வருகின்றன: நீரில் சுமார் {na} mg/L சோடியம் சேர்கிறது, சோப்பு மீண்டும் நுரைக்கிறது.",
  "t4.laundry":"கடினக் குழாய் நீரில் துவைத்த துணிகளுக்கு அதிக சோப்பு தேவை, அவை விறைப்பாகத் தோன்றலாம்; மழை நீர் அல்லது மென்மையாக்கிய நீருக்குக் குறைந்த சோப்பு போதும்.",
  "c.soap":"கடின நீரில் சோப்பு","c.scale":"சுருளில் படிவு","c.resin":"ரெசின் அயனிகளை மாற்றுகிறது","c.tap":"குழாய் நீர்","c.rain":"மழை நீர்",
  "c.close":"நீரை அருகில் பார்த்தால்","c.lather":"சோப்பு நுரைக்கிறது","c.scum":"சோப்பு → கசடு","c.hard":"கடினத்தன்மை (mg/L)",
  "q1":"பலகையில்: நீரில் {ca} mg/L Ca²⁺, {mg} mg/L Mg²⁺ உள்ளன. {cc} ஆக அதன் கடினத்தன்மையைக் காண்க. {v} L இல் எவ்வளவு சோப்பு வீணாகும்?",
  "s1b":"Ca²⁺ + Mg²⁺ = {n} மில்லிமோல்/L; ஒவ்வொன்றும் 2 சோப்பு அயனிகளை எடுக்கிறது: 2 × {n} × 306 = {s} mg/L",
  "a1":"H = {h} mg/L ({k}); சுமார் {s} g சோப்பு வீண்",
  "q2":"கிணற்று நீரில் {ca} mg/L Ca²⁺ உள்ளது, Mg²⁺ இல்லை. {cc} ஆக அதன் கடினத்தன்மை என்ன? அது மென்மையா, கடினமா?",
  "s2b":"60 க்குக் கீழ் மென்மை · 60–120 ஓரளவு கடினம் · 120–180 கடினம் · 180 க்கு மேல் மிகக் கடினம்",
  "q3":"ஒரு கெட்டில் தினமும் {ca} mg/L Ca²⁺ உள்ள {v} L நீரைக் கொதிக்க வைக்கிறது (முழுதும் தற்காலிகக் கடினத்தன்மை). {d} நாள்களில் எவ்வளவு படிவு ({cc}) உருவாகலாம்?",
  "s3a":"{ca} mg/L Ca²⁺ × 100 ÷ 40 = {s} mg/L {cc}",
  "q4":"அயனிப் பரிமாற்ற மென்மையாக்கி {ca} mg/L Ca²⁺ ஐ நீக்குகிறது. ஒவ்வொரு Ca²⁺ க்கும் பதிலாக 2 Na⁺ வருகின்றன. ஒவ்வொரு லிட்டரிலும் எவ்வளவு Na⁺ சேரும்?",
  "s4a":"{ca} ÷ 40 = லிட்டருக்கு {n} மில்லிமோல் Ca²⁺","s4b":"Na⁺ = 2 × {n} = {m} மில்லிமோல்"
 },
 kn:{
   "sw.ex_soap":"ಯಾರೋ {v} L (ಲೀಟರ್) ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ತೊಳೆಯುತ್ತಾರೆ, ಆದರೆ ಸೋಪು ನೊರೆ ಬರುವುದಿಲ್ಲ.","sw.ex_kettle":"ಒಂದು ಕೆಟಲ್ {v} L ನಲ್ಲಿ ನೀರನ್ನು ಕುದಿಸುತ್ತದೆ.","sw.ex_softener":"ಮನೆಯ ನೀರಿನ ಮೃದುಕಾರಿ {v} L ನಲ್ಲಿ ನೀರನ್ನು ಸಂಸ್ಕರಿಸುತ್ತದೆ.","sw.ex_laundry":"ಒಂದು ಬಾರಿ ಬಟ್ಟೆ ಒಗೆಯಲು {v} L ನಲ್ಲಿ ನೀರು ಬಳಸುತ್ತಾರೆ.","sw.board":"ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ ಬಂಡೆಗಳಿಂದ ಸೇರಿದ {ca} mg (ಮಿಲಿಗ್ರಾಂ) ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು {mg} mg ಮೆಗ್ನೀಸಿಯಂ ಇದೆ.","sw.idea":"ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ಮೆಗ್ನೀಸಿಯಂ ಸೋಪನ್ನು ಹಿಡಿದು ನೊರೆಯ ಬದಲು ಬೂದು <b>ಕಸ</b>ವಾಗಿ ಮಾಡುತ್ತವೆ. ಇವು ಹೆಚ್ಚಿರುವ ನೀರನ್ನು <b>ಗಡಸು ನೀರು</b> ಎನ್ನುತ್ತಾರೆ. ಮಳೆ ನೀರಿನಲ್ಲಿ ಇವು ಬಹುತೇಕ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅದು ಮೃದು.","sw.none":"ಕ್ಯಾಲ್ಸಿಯಂ ಆಗಲಿ ಮೆಗ್ನೀಸಿಯಂ ಆಗಲಿ ಇಲ್ಲ: ನೀರು <b>ಮೃದು</b>, ಆದ್ದರಿಂದ ಸೋಪು ತಕ್ಷಣ ನೊರೆ ಬರುತ್ತದೆ, ಏನೂ ವ್ಯರ್ಥವಾಗುವುದಿಲ್ಲ.","sw.score":"ಗಡಸುತನದ ಅಂಕ: 2.5 × {ca} + 4.1 × {mg} = <b>{h} mg/L</b>, ಆದ್ದರಿಂದ ನೀರು <b>{k}</b> (60 ಮಟ್ಟಕ್ಕಿಂತ ಕಡಿಮೆ ಮೃದು, 180 ಅಥವಾ ಹೆಚ್ಚು ತುಂಬಾ ಗಡಸು).","sw.noScale":"ಕ್ಯಾಲ್ಸಿಯಂ ಇಲ್ಲದ್ದರಿಂದ ಕುದಿಸಿದರೂ ಸೀಮೆಸುಣ್ಣದಂತಹ ಪದರ ಉಳಿಯುವುದಿಲ್ಲ.","sw.scale":"ಕುದಿಸಿದಾಗ ಕ್ಯಾಲ್ಸಿಯಂ ಬಿಳಿ, ಸೀಮೆಸುಣ್ಣದಂತಹ <b>ಪದರ</b>ವಾಗುತ್ತದೆ: {v} L ನೀರಿನಿಂದ ಸುಮಾರು {s} g. ಹೀಟರ್ ಮೇಲಿನ ಪದರ ಶಕ್ತಿ ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ.","sw.soft":"ಮೃದುಕಾರಿ ಪ್ರತಿ ಕ್ಯಾಲ್ಸಿಯಂ ಅಥವಾ ಮೆಗ್ನೀಸಿಯಂ ಅನ್ನು ಸೋಡಿಯಂನೊಂದಿಗೆ ಬದಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೋಪು ಮತ್ತೆ ನೊರೆ ಬರುತ್ತದೆ. ನೀರಿಗೆ ಸುಮಾರು <b>{na} mg/L</b> ಸೋಡಿಯಂ ಸೇರುತ್ತದೆ.","sw.scum":"ನೊರೆ ಬರುವ ಮೊದಲೇ {v} L ನೀರಿನಲ್ಲಿ ಸುಮಾರು <b>{s} g ಸೋಪು</b> ಕಸವಾಗಿ ವ್ಯರ್ಥವಾಗುತ್ತದೆ. ಗಡಸು ನೀರು ಕುಡಿಯಲು ಸುರಕ್ಷಿತವೇ.","sw.try":"ಮಾಡಿ ನೋಡು: ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ಮೆಗ್ನೀಸಿಯಂ ಅನ್ನು 0 ಮಟ್ಟಕ್ಕೆ ಇಳಿಸಿ, ಕಸ ಮಾಯವಾಗಿ, ನೊರೆ ಮರಳಿ, ಕಪ್ಪು ಮುಳ್ಳು \"ಮೃದು\" ಕಡೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಗಡಸು ನೀರು ಮತ್ತು ಮೃದು ನೀರು",
  "fsub":"ಕರಗಿದ Ca²⁺, Mg²⁺ ನೀರನ್ನು ಗಡಸಾಗಿಸುತ್ತವೆ: ಅವು ಸೋಪನ್ನು ನೊರೆಯ ಬದಲು ಕಸವಾಗಿಸುತ್ತವೆ (ಗಡಸುತನ mg/L ನಲ್ಲಿ, Ca⁠CO₃ ಆಗಿ)",
  "idea":"ಮಳೆ ನೀರು ಮೃದು. ಬಂಡೆಗಳ ಮೂಲಕ ಹರಿಯುವಾಗ ನೀರು ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ಮೆಗ್ನೀಸಿಯಮ್ ಅಯಾನುಗಳನ್ನು ಕರಗಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಈ ಅಯಾನುಗಳು ಸೋಪನ್ನು ಹಿಡಿದು ಬೂದು ಕಸ ಮಾಡುತ್ತವೆ: ಗಡಸು ನೀರಿನಲ್ಲಿ ನೊರೆ ಕಡಿಮೆ, ಬಿಸಿ ಮಾಡಿದರೆ ಕೆಟಲ್ ಮತ್ತು ಕೊಳವೆಗಳಲ್ಲಿ ಪದರ ಕಟ್ಟುತ್ತದೆ.",
  "p.ca":"ಕ್ಯಾಲ್ಸಿಯಂ Ca²⁺","p.mg":"ಮೆಗ್ನೀಸಿಯಮ್ Mg²⁺","p.V":"ಬಳಸಿದ ನೀರು",
  "ex.soap":"🧼 ನೊರೆ ಬಾರದ ಸೋಪು","ex.kettle":"🫖 ಕೆಟಲ್ ಒಳಗೆ ಪದರ","ex.softener":"🚰 ನೀರಿನ ಮೃದುಕಾರಕ","ex.laundry":"👕 ನಲ್ಲಿ ನೀರು ಮತ್ತು ಮಳೆ ನೀರಿನಲ್ಲಿ ಒಗೆತ",
  "k.soft":"ಮೃದು","k.mod":"ಮಧ್ಯಮ ಗಡಸು","k.hard":"ಗಡಸು","k.very":"ತುಂಬಾ ಗಡಸು",
  "u.mmol":"ಮಿಲಿಮೋಲ್",
  "v.h":"ಗಡಸುತನ (Ca⁠CO₃ ಆಗಿ)","v.k":"ಬಗೆ","v.n":"Ca²⁺ + Mg²⁺","v.soap":"{v} L ನಲ್ಲಿ ವ್ಯರ್ಥ ಸೋಪು","v.scale":"{v} L ನಿಂದ ಪದರ","v.na":"ಮೃದುಕಾರಕದ ನಂತರ Na⁺",
  "t1":"Ca²⁺ {ca} mg/L ಮತ್ತು Mg²⁺ {mg} mg/L ನಿಂದ ಗಡಸುತನ {h} mg/L ({cc} ಆಗಿ): ನೀರು {k}.",
  "t2":"ಪ್ರತಿ Ca²⁺ ಅಥವಾ Mg²⁺ ಅಯಾನು 2 ಸೋಪು ಅಯಾನುಗಳನ್ನು ಹಿಡಿದು ಕಸ ಮಾಡುತ್ತದೆ: ನೊರೆ ಬರುವ ಮೊದಲೇ {v} L ನಲ್ಲಿ ಸುಮಾರು {s} g ಸೋಪು ವ್ಯರ್ಥವಾಗುತ್ತದೆ.",
  "t2z":"Ca²⁺, Mg²⁺ ಬಹುತೇಕ ಇಲ್ಲ: ಸೋಪು ತಕ್ಷಣ ನೊರೆ ನೀಡುತ್ತದೆ, ಏನೂ ವ್ಯರ್ಥವಾಗದು.",
  "t3":"ಕೇಳಿ: ಮಳೆ ನೀರಿನಲ್ಲಿ ನೊರೆ ಸುಲಭವಾಗಿ ಬರುತ್ತದೆ, ಬಾವಿ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಬರುವುದಿಲ್ಲ ಏಕೆ? (ಮಳೆ ನೀರಿನಲ್ಲಿ ಕರಗಿದ Ca²⁺, Mg²⁺ ಬಹುತೇಕ ಇಲ್ಲ; ಅಂತರ್ಜಲ ಸುಣ್ಣದಕಲ್ಲಿನಂತಹ ಬಂಡೆಗಳಿಂದ ಅವನ್ನು ಪಡೆಯುತ್ತದೆ.)",
  "t4.soap":"ಗಡಸು ನೀರು ಕುಡಿಯಲು ಅಪಾಯಕಾರಿಯಲ್ಲ, ಆದರೆ ಸೋಪನ್ನು ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ, ಬಕೆಟ್ ಮತ್ತು ಚರ್ಮದ ಮೇಲೆ ಕಸ ಬಿಡುತ್ತದೆ. ಮಾರ್ಜಕಗಳು ಮತ್ತು ಶಾಂಪೂಗಳು ಕಸ ಮಾಡದ ಕಾರಣ ನೊರೆ ನೀಡುತ್ತವೆ.",
  "t4.kettle":"ಕುದಿಸಿದಾಗ ಕರಗಿದ ಕ್ಯಾಲ್ಸಿಯಂ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೋನೇಟ್ {cc} ಆಗುತ್ತದೆ: ಅದೇ ಬಿಳಿ ಸೀಮೆಸುಣ್ಣದಂತಹ ಪದರ. ತಾಪಕ ಸುರುಳಿಯ ಮೇಲಿನ ಪದರ ಶಕ್ತಿಯನ್ನು ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ, ಕೆಟಲ್ ತಡವಾಗಿ ಕುದಿಸುತ್ತದೆ.",
  "t4.softener":"ಮೃದುಕಾರಕದಲ್ಲಿ Na⁺ ತುಂಬಿದ ರೆಸಿನ್ ಮಣಿಗಳಿವೆ. ಪ್ರತಿ Ca²⁺ ಗೆ ಬದಲಾಗಿ 2 Na⁺ ಬರುತ್ತವೆ: ನೀರಿಗೆ ಸುಮಾರು {na} mg/L ಸೋಡಿಯಂ ಸೇರುತ್ತದೆ, ಸೋಪು ಮತ್ತೆ ನೊರೆ ನೀಡುತ್ತದೆ.",
  "t4.laundry":"ಗಡಸು ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಒಗೆದ ಬಟ್ಟೆಗೆ ಹೆಚ್ಚು ಸೋಪು ಬೇಕು, ಅವು ಬಿರುಸಾಗಿ ಅನಿಸಬಹುದು; ಮಳೆ ನೀರು ಅಥವಾ ಮೃದುಗೊಳಿಸಿದ ನೀರಿಗೆ ಕಡಿಮೆ ಸೋಪು ಸಾಕು.",
  "c.soap":"ಗಡಸು ನೀರಿನಲ್ಲಿ ಸೋಪು","c.scale":"ಸುರುಳಿಯ ಮೇಲೆ ಪದರ","c.resin":"ರೆಸಿನ್ ಅಯಾನು ಬದಲಿಸುತ್ತದೆ","c.tap":"ನಲ್ಲಿ ನೀರು","c.rain":"ಮಳೆ ನೀರು",
  "c.close":"ನೀರನ್ನು ಹತ್ತಿರದಿಂದ","c.lather":"ಸೋಪು ನೊರೆ ನೀಡುತ್ತದೆ","c.scum":"ಸೋಪು → ಕಸ","c.hard":"ಗಡಸುತನ (mg/L)",
  "q1":"ಫಲಕದಲ್ಲಿ: ನೀರಿನಲ್ಲಿ {ca} mg/L Ca²⁺ ಮತ್ತು {mg} mg/L Mg²⁺ ಇದೆ. {cc} ಆಗಿ ಅದರ ಗಡಸುತನ ಕಂಡುಹಿಡಿಯಿರಿ. {v} L ನಲ್ಲಿ ಎಷ್ಟು ಸೋಪು ವ್ಯರ್ಥ?",
  "s1b":"Ca²⁺ + Mg²⁺ = {n} ಮಿಲಿಮೋಲ್/L; ಪ್ರತಿಯೊಂದೂ 2 ಸೋಪು ಅಯಾನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: 2 × {n} × 306 = {s} mg/L",
  "a1":"H = {h} mg/L ({k}); ಸುಮಾರು {s} g ಸೋಪು ವ್ಯರ್ಥ",
  "q2":"ಬಾವಿ ನೀರಿನಲ್ಲಿ {ca} mg/L Ca²⁺ ಇದೆ, Mg²⁺ ಇಲ್ಲ. {cc} ಆಗಿ ಅದರ ಗಡಸುತನ ಎಷ್ಟು? ಅದು ಮೃದುವೇ ಗಡಸೇ?",
  "s2b":"60 ಕ್ಕಿಂತ ಕಡಿಮೆ ಮೃದು · 60–120 ಮಧ್ಯಮ ಗಡಸು · 120–180 ಗಡಸು · 180 ಕ್ಕಿಂತ ಹೆಚ್ಚು ತುಂಬಾ ಗಡಸು",
  "q3":"ಒಂದು ಕೆಟಲ್ ದಿನವೂ {ca} mg/L Ca²⁺ ಇರುವ {v} L ನೀರನ್ನು ಕುದಿಸುತ್ತದೆ (ಎಲ್ಲವೂ ತಾತ್ಕಾಲಿಕ ಗಡಸುತನ). {d} ದಿನಗಳಲ್ಲಿ ಎಷ್ಟು ಪದರ ({cc}) ಆಗಬಹುದು?",
  "s3a":"{ca} mg/L Ca²⁺ × 100 ÷ 40 = {s} mg/L {cc}",
  "q4":"ಅಯಾನು ವಿನಿಮಯ ಮೃದುಕಾರಕ {ca} mg/L Ca²⁺ ತೆಗೆಯುತ್ತದೆ. ಪ್ರತಿ Ca²⁺ ಗೆ ಬದಲಾಗಿ 2 Na⁺ ಬರುತ್ತವೆ. ಪ್ರತಿ ಲೀಟರ್‌ಗೆ ಎಷ್ಟು Na⁺ ಸೇರುತ್ತದೆ?",
  "s4a":"{ca} ÷ 40 = ಲೀಟರ್‌ಗೆ {n} ಮಿಲಿಮೋಲ್ Ca²⁺","s4b":"Na⁺ = 2 × {n} = {m} ಮಿಲಿಮೋಲ್"
 }
},
kw:{
  en:{law:["hard water","soft water","water hardness","hardness","lather","scum","limescale","temporary hardness","permanent hardness"],
    ex:{soap:["soap","shampoo"],kettle:["kettle","limescale","geyser"],softener:["softener","ion exchange","ion-exchange","resin"],laundry:["washing clothes","laundry","rain water","rainwater","tap water"]},
    param:{ca:["calcium"],mg:["magnesium"],V:["water"]},hw:["hard water","soft water","hardness","lather","limescale","softener"],
    caw:["calcium","ca²⁺","ca2+"],mgw:["magnesium","mg²⁺","mg2+"],litre:["litre","liter"]},
  es:{law:["agua dura","agua blanda","dureza del agua","dureza","sarro","dureza temporal","dureza permanente"],
    ex:{soap:["jabón","champú","baño"],kettle:["hervidor","tetera","sarro"],softener:["descalcificador","suavizador de agua","intercambio iónico","resina"],laundry:["lavar ropa","lavado de ropa","agua de lluvia","agua del grifo"]},
    param:{ca:["calcio"],mg:["magnesio"],V:["agua"]},hw:["agua dura","agua blanda","dureza","sarro","descalcificador"],
    caw:["calcio"],mgw:["magnesio"],litre:["litro"]},
  hi:{law:["कठोर जल","मृदु जल","जल की कठोरता","कठोरता","झाग","अस्थायी कठोरता","स्थायी कठोरता"],
    ex:{soap:["साबुन","नहाने"],kettle:["केतली","परत"],softener:["मृदुकारी","सॉफ्टनर","आयन विनिमय","आयन-विनिमय","रेज़िन"],laundry:["कपड़े धो","वर्षा जल","बारिश का पानी","नल का पानी"]},
    param:{ca:["कैल्शियम"],mg:["मैग्नीशियम"],V:["जल","पानी"]},hw:["कठोर जल","मृदु जल","कठोरता","झाग","मृदुकारी"],
    caw:["कैल्शियम"],mgw:["मैग्नीशियम"],litre:["लीटर"]},
  te:{law:["కఠిన జల","మృదు జల","నీటి కాఠిన్యత","కాఠిన్యత","నురుగ","తాత్కాలిక కాఠిన్యత","శాశ్వత కాఠిన్యత"],
    ex:{soap:["సబ్బు","స్నానం"],kettle:["కెటిల్","పొర"],softener:["మృదుకారి","సాఫ్ట్‌నర్","అయాన్ మార్పిడి","రెసిన్"],laundry:["బట్టలు ఉత","వర్షపు నీ","వాన నీ","కుళాయి నీ"]},
    param:{ca:["కాల్షియం"],mg:["మెగ్నీషియం"],V:["నీరు","నీటి"]},hw:["కఠిన జల","మృదు జల","కాఠిన్యత","నురుగ","మృదుకారి"],
    caw:["కాల్షియం"],mgw:["మెగ్నీషియం"],litre:["లీటర్","లీటరు"]},
  ta:{law:["கடின நீர்","மென் நீர்","நீரின் கடினத்தன்மை","நுரைக்","தற்காலிகக் கடினத்தன்மை","நிலையான கடினத்தன்மை"],
    ex:{soap:["சோப்பு","குளியல்"],kettle:["கெட்டில்","படிவு"],softener:["மென்மையாக்கி","அயனிப் பரிமாற்ற","ரெசின்"],laundry:["துணி துவை","மழை நீர","குழாய் நீர"]},
    param:{ca:["கால்சியம்"],mg:["மெக்னீசியம்"],V:["நீர்"]},hw:["கடின நீர","மென் நீர","கடினத்தன்மை","நுரைக்","மென்மையாக்கி"],
    caw:["கால்சியம்"],mgw:["மெக்னீசியம்"],litre:["லிட்டர்"]},
  kn:{law:["ಗಡಸು ನೀರು","ಮೃದು ನೀರು","ನೀರಿನ ಗಡಸುತನ","ಗಡಸುತನ","ನೊರೆ","ತಾತ್ಕಾಲಿಕ ಗಡಸುತನ","ಶಾಶ್ವತ ಗಡಸುತನ"],
    ex:{soap:["ಸೋಪು","ಸಾಬೂನು","ಸ್ನಾನ"],kettle:["ಕೆಟಲ್","ಪದರ"],softener:["ಮೃದುಕಾರಕ","ಸಾಫ್ಟ್ನರ್","ಅಯಾನು ವಿನಿಮಯ","ರೆಸಿನ್"],laundry:["ಬಟ್ಟೆ ಒಗೆ","ಮಳೆ ನೀರು","ನಲ್ಲಿ ನೀರು"]},
    param:{ca:["ಕ್ಯಾಲ್ಸಿಯಂ"],mg:["ಮೆಗ್ನೀಸಿಯಮ್"],V:["ನೀರು"]},hw:["ಗಡಸು ನೀರು","ಮೃದು ನೀರು","ಗಡಸುತನ","ನೊರೆ","ಮೃದುಕಾರಕ"],
    caw:["ಕ್ಯಾಲ್ಸಿಯಂ"],mgw:["ಮೆಗ್ನೀಸಿಯಮ್"],litre:["ಲೀಟರ್"]}
}
});
})(window.TB);
