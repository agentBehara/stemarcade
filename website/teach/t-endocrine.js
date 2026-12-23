// Hormones & the Endocrine System — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,arrow,pick}=TB;
const ID='endocrine', tx=TB.tr(ID);
// glands on the body map (x, y) and the organ each example's hormone acts on
const GL={pineal:[470,104],pit:[470,128],thy:[470,176],adr:[452,282],pan:[490,300]};
const GOF={exam:'adr',teen:'pit',thyroid:'thy',sleep:'pineal'};
const TGT={exam:[[456,222]],teen:[[452,452],[488,452]],thyroid:[[440,240],[500,240],[470,330],[452,452]],sleep:[[488,112]]};
TB.topic({
id:ID, subj:'bio', ord:43, short:'C = C₀ · (½)^(t/t½)',
hint:[],
// gland and hormone names: beat the glucose topic only when no insulin words are used (insulin stays there)
route:[{kw:'endo',s:8}],
formula:'C = C₀ × (½)^(t ÷ t½)',
params:{ C0:{l:'p.C0',u:'%',min:10,max:100,step:1}, h:{l:'p.h',u:'',min:1,max:1440,step:1}, t:{l:'p.t',u:'',min:0,max:2880,step:1} },
examples:[
  {id:'exam',set:{C0:100,h:2,t:6}},
  {id:'teen',set:{C0:80,h:20,t:40}},
  {id:'thyroid',set:{C0:60,h:1440,t:1440}},
  {id:'sleep',set:{C0:90,h:45,t:90}}
],
calc(p){ const n=p.t/p.h, C=p.C0*Math.pow(0.5,n), t10=p.C0>10?p.h*Math.log2(p.C0/10):0; return {n,C,t10}; },
vals(p,r,ex){ const m=tx('u.min'), hr=v=>v>=120?' ('+fmt(v/60,1)+' '+tx('u.h')+')':'';
  return [[tx('v.hor'),tx('h.'+ex.id)],[tx('p.C0'),fmt(p.C0)+' %'],[tx('v.h'),fmt(p.h)+' '+m+hr(p.h)],[tx('v.t'),fmt(p.t)+' '+m+hr(p.t)],
    [tx('v.n'),fmt(r.n,2)],[tx('v.C'),fmt(r.C,2)+' %'],[tx('v.t10'),fmt(r.t10,0)+' '+m]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), hr=v=>v>=120?` (${fmt(v/60,1)} ${tx('u.h')})`:'', h=fmt(p.h), t=fmt(p.t), c0=fmt(p.C0), n=fmt(r.n,2), C=fmt(r.C,2);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(ex.id,{c0}));
  out.push(S('idea'));
  if(p.t===0) out.push(S('zero',{c0}));
  else { out.push(S(n==='1'?'count1':'countN',{h,hh:hr(p.h),t,th:hr(p.t),n}));
    const k=Math.round(r.n), chain=Math.abs(r.n-k)<1e-9&&k>=1&&k<=4?[...Array(k+1)].map((_,i)=>fmt(p.C0/Math.pow(2,i),2)).join(' → ')+' %':null;
    out.push(chain?S('chain',{chain,C}):S('halve',{n,c0,C})+(r.C<1?' '+S('gone'):'')); }
  out.push(S('t10',{d:fmt(r.t10,0),dh:hr(r.t10)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{hor:tx('h.'+ex.id),gl:tx('g.'+ex.id),tg:tx('tg.'+ex.id)}),tx('t2',{t:fmt(p.t),n:fmt(r.n,2),c0:fmt(p.C0),c:fmt(r.C,2)}),tx('t3.'+ex.id),tx('t4',{h:fmt(p.h),d:fmt(r.t10,0)}),tx('dt1'),tx('dt2'),tx('dt3'),tx('dt4'),tx('dt5'),tx('dt6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, night=id==='sleep';
  sky(c,W,H,night?'#141a3c':THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='exam'){ c.fillStyle='#fff8e1'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(40,360,250,16); c.fillRect(56,376,10,120); c.fillRect(264,376,10,120);
    c.fillStyle='#fff'; c.save(); c.translate(150,348); c.rotate(-0.08); c.fillRect(-50,-10,100,14); c.restore(); person(c,190,470,1.05,'#3949ab');
    c.fillStyle='#fff'; c.beginPath(); c.arc(260,130,34,0,7); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=3; c.beginPath(); c.arc(260,130,34,0,7); c.stroke();
    const a=tt*0.9; c.beginPath(); c.moveTo(260,130); c.lineTo(260+26*Math.sin(a),130-26*Math.cos(a)); c.moveTo(260,130); c.lineTo(276,130); c.stroke();
    const beat=1+0.15*Math.abs(Math.sin(tt*6)); c.font=Math.round(30*beat)+'px '+CF; c.textAlign='center'; c.fillText('❤️',110,150); }
  else if(id==='teen'){ c.fillStyle='#e8f5e9'; c.fillRect(10,64,320,466); c.fillStyle='#a1887f'; c.fillRect(10,470,320,60);
    c.fillStyle='#fff'; c.fillRect(60,130,14,340); for(let k=0;k<12;k++){ c.fillRect(74,150+k*26,k%2?8:14,2); }
    const grow=fin?1:0.5+0.5*Math.sin(tt*0.8); person(c,150,470,1.05+0.25*grow,'#00897b');
    c.strokeStyle='#e65100'; c.lineWidth=4; c.beginPath(); c.moveTo(290,110); c.lineTo(290,330); c.stroke(); c.strokeStyle='#ff7043'; c.beginPath(); c.ellipse(268,140,22,6,0,0,7); c.stroke();
    c.fillStyle='#ef6c00'; c.beginPath(); c.arc(240,200+60*Math.abs(Math.sin(tt*2)),12,0,7); c.fill(); }
  else if(id==='thyroid'){ c.fillStyle='#fffde7'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,430,320,100);
    c.fillStyle='#1e88e5'; rr(c,60,250,90,140,10); c.fill(); c.fillStyle='#fff'; rr(c,70,290,70,46,6); c.fill(); c.fillStyle='#1565c0'; c.font='800 22px '+CF; c.textAlign='center'; c.fillText('I',105,322);
    c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(200,390); c.lineTo(290,390); c.lineTo(270,330); c.lineTo(220,330); c.fill(); c.fillStyle='#fafafa';
    for(let k=0;k<10;k++){ const y=150+((tt*40+k*30)%170); c.beginPath(); c.arc(245+((k*17)%30)-15,y,3,0,7); c.fill(); }
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(245,110,26,0,7); c.fill(); }
  else { c.fillStyle='#1a237e'; c.fillRect(10,64,320,466); c.fillStyle='#fff9c4'; c.beginPath(); c.arc(260,130,30,0,7); c.fill(); c.fillStyle='#1a237e'; c.beginPath(); c.arc(274,120,26,0,7); c.fill();
    c.fillStyle='#fff'; for(let k=0;k<8;k++){ const a=0.5+0.5*Math.sin(tt*2+k); c.globalAlpha=a; c.beginPath(); c.arc(40+k*34,90+(k*37)%80,2,0,7); c.fill(); } c.globalAlpha=1;
    c.fillStyle='#5d4037'; c.fillRect(30,380,270,20); c.fillStyle='#90caf9'; rr(c,40,350,250,34,10); c.fill(); c.fillStyle='#fff'; rr(c,44,334,70,26,10); c.fill(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(80,328,15,0,7); c.fill();
    c.font='800 18px '+CF; c.textAlign='center'; c.fillStyle='#e8eaf6'; for(let k=0;k<3;k++){ const z=((tt*0.5+k/3)%1); c.globalAlpha=1-z; c.fillText('z',110+z*60,300-z*80); } c.globalAlpha=1; }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- middle: the body map with the glands; messages travel in the blood
  const bc=night?'rgba(200,210,255,0.25)':'rgba(120,144,156,0.28)';
  c.fillStyle=bc; c.beginPath(); c.arc(470,118,40,0,7); c.fill(); c.fillRect(456,156,28,24); rr(c,414,178,112,190,30); c.fill(); rr(c,428,360,34,120,14); c.fill(); rr(c,478,360,34,120,14); c.fill();
  rr(c,384,186,30,140,14); c.fill(); rr(c,526,186,30,140,14); c.fill();
  c.strokeStyle='rgba(229,57,53,0.55)'; c.lineWidth=3; c.beginPath(); c.moveTo(470,160); c.lineTo(470,350); c.moveTo(470,350); c.lineTo(445,470); c.moveTo(470,350); c.lineTo(495,470); c.moveTo(470,200); c.lineTo(400,300); c.moveTo(470,200); c.lineTo(540,300); c.stroke();
  const act=GOF[id]; Object.entries(GL).forEach(([k,[x,y]])=>{ const on=k===act, pulse=on&&!fin?3*Math.sin(tt*5):0;
    c.fillStyle=on?'#ff7043':'#ffb74d'; c.beginPath(); c.arc(x,y,(on?9:6)+pulse,0,7); c.fill(); if(k==='adr'){ c.beginPath(); c.arc(488,282,on?9:6,0,7); c.fill(); } });
  const sideL=[['pineal',372,92],['pit',372,138],['thy',372,184],['adr',372,268],['pan',568,318]];
  sideL.forEach(([k,lx,ly])=>{ const [x,y]=GL[k]; c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(x,y); c.lineTo(lx+(lx<470?40:-40),ly); c.stroke();
    label(c,tx('c.gl.'+k),lx,ly,k===act?'#ff7043':THEME.muted,12); });
  const g=GL[act], lv=clamp(r.C/100,0,1), nm=clamp(Math.round(2+10*(p.C0/100)),2,12);
  TGT[id].forEach(([x1,y1],j)=>{ for(let i=0;i<nm;i++){ const f=fin?(i+0.5)/nm:((tt*0.35+i/nm+j*0.13)%1); const x=g[0]+(x1-g[0])*f, y=g[1]+(y1-g[1])*f;
      c.globalAlpha=0.35+0.65*lv; c.fillStyle='#ffca28'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } c.globalAlpha=1;
    c.strokeStyle=THEME.good; c.lineWidth=2.5; c.beginPath(); c.arc(x1,y1,11,0,7); c.stroke(); });
  label(c,tx('c.tg')+': '+tx('tg.'+id),470,510,THEME.good,13);
  // ---- right: level against time, falling by half every half-life
  readout(c,[`C = ${fmt(p.C0)} % × (½)^(${fmt(p.t)} ÷ ${fmt(p.h)})`,`= ${fmt(p.C0)} % × (½)^${fmt(r.n,2)} = ${fmt(r.C,2)} %`],612,10);
  const X0=650, X1=935, Y0=130, Y1=430, span=Math.max(4*p.h,p.t*1.15,10), X=v=>X0+(X1-X0)*clamp(v/span,0,1), Y=v=>Y1-(Y1-Y0)*clamp(v/100,0,1);
  c.fillStyle=THEME.panel; rr(c,612,104,340,380,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let k=1;k<=4;k++){ c.beginPath(); c.moveTo(X0,Y(25*k)); c.lineTo(X1,Y(25*k)); c.stroke(); }
  c.strokeStyle='rgba(255,201,77,0.35)'; c.setLineDash([4,4]); for(let k=1;k*p.h<=span&&k<=12;k++){ c.beginPath(); c.moveTo(X(k*p.h),Y0); c.lineTo(X(k*p.h),Y1); c.stroke(); } c.setLineDash([]);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y0); c.lineTo(X0,Y1); c.lineTo(X1,Y1); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=80;i++){ const v=span*i/80, y=Y(p.C0*Math.pow(0.5,v/p.h)); i?c.lineTo(X(v),y):c.moveTo(X(v),y); } c.stroke();
  const tm=fin?p.t:p.t*clamp((t%6)/4,0,1), cm=p.C0*Math.pow(0.5,tm/p.h);
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(tm),Y(cm),7,0,7); c.fill();
  c.strokeStyle=THEME.force; c.setLineDash([3,3]); c.beginPath(); c.moveTo(X(p.t),Y1); c.lineTo(X(p.t),Y(r.C)); c.lineTo(X0,Y(r.C)); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='600 12px '+CF; c.textAlign='right'; [0,50,100].forEach(v=>c.fillText(v+' %',X0-4,Y(v)+4));
  c.textAlign='center'; c.fillText('0',X0,Y1+16); c.fillText(fmt(span,0),X1-10,Y1+16,60);
  label(c,tx('c.level',{c:fmt(r.C,1)}),782,150,THEME.force,14); label(c,tx('c.time'),782,462,THEME.muted,13);
  label(c,tx('c.half',{h:fmt(p.h)}),782,180,THEME.gold,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{hor:tx('h.'+ex.id),c0:fmt(p.C0),h:fmt(p.h),t:fmt(p.t)}),steps:[tx('s1a',{t:fmt(p.t),h:fmt(p.h),n:fmt(r.n,2)}),`${fmt(p.C0)} % × (½)^${fmt(r.n,2)} = ${fmt(r.C,2)} %`],ans:tx('a1',{c:fmt(r.C,2)})};
  const c2=pick([64,80,96]), h2=pick([5,10,20]), k2=pick([2,3,4]), chain=[c2]; for(let i=0;i<k2;i++) chain.push(chain[i]/2);
  const q2={q:tx('q2',{c:c2,h:h2,t:k2*h2}),steps:[tx('s2a',{t:k2*h2,h:h2,k:k2}),chain.map(v=>fmt(v)).join(' → ')+' %'],ans:tx('a2',{c:fmt(chain[k2])})};
  const h3=pick([2,3]), f3=pick([4,8,16]), k3=Math.round(Math.log2(f3));
  const q3={q:tx('q3',{h:h3,f:f3}),steps:[tx('s3a',{f:f3,k:k3}),`${k3} × ${h3} = ${k3*h3}`],ans:tx('a3',{t:k3*h3})};
  const v4=pick([50,100]), s4=pick([10,20,30]), tn=1/v4;
  const q4={q:tx('q4',{v:v4,s:s4}),steps:[tx('s4a',{v:v4,tn:fmt(tn,3)}),`${s4} ÷ ${fmt(tn,3)} = ${fmt(s4*v4)}`],ans:tx('a4',{k:fmt(s4*v4)})};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,7),QZ(2,6),QZ(3,5),QZ(4,5)];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{}; let prev=0;
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=raw.slice(prev,n.at), st=l=>(l||[]).some(w=>a.startsWith(w));
    prev=n.at+String(n.v).length;
    if(a[0]==='%'){ setP('C0',n.v); n.kind='used'; return; }
    if(n.kind&&n.kind!=='length'&&n.kind!=='mass') return;
    let v=null; if(st(K.minw)) v=n.v; else if(st(K.hourw)) v=n.v*60; else if(st(K.dayw)) v=n.v*1440; if(v==null) return;
    if(x.has(b,K.halfw)) setP('h',v,tx('und.h',{v:fmt(v)})); else setP('t',v,tx('und.t',{v:fmt(v)})); n.kind='used'; }); },
tests:[
  ["en","adrenaline before an exam: half-life 2 min, level after 6 minutes","exam",{"h":2,"t":6}],
  ["en","growth hormone in teenagers playing basketball: half-life 20 min, 80 % peak, after 40 min","teen",{"h":20,"C0":80,"t":40}],
  ["en","thyroid hormone and iodised salt: half-life 1 day, after 2 days","thyroid",{"h":1440,"t":2880}],
  ["en","melatonin sleep hormone at bedtime: half-life 45 min, after 90 minutes","sleep",{"h":45,"t":90}],
  ["es","adrenalina antes de un examen: semivida 2 min, después de 6 minutos","exam",{"h":2,"t":6}],
  ["es","melatonina, la hormona del sueño: vida media 45 minutos, después de 90 minutos","sleep",{"h":45,"t":90}],
  ["hi","परीक्षा से पहले एड्रिनलिन: अर्धायु 2 मिनट, 6 मिनट बाद","exam",{"h":2,"t":6}],
  ["hi","थायरॉक्सिन और आयोडीन युक्त नमक: अर्धायु 1 दिन, 2 दिन बाद","thyroid",{"h":1440,"t":2880}],
  ["te","పరీక్షకు ముందు అడ్రినలిన్: అర్ధాయువు 2 నిమిషాలు, 6 నిమిషాల తర్వాత","exam",{"h":2,"t":6}],
  ["te","పెరుగుదల హార్మోన్ యుక్తవయస్సులో: అర్ధాయువు 20 నిమిషాలు, 40 నిమిషాల తర్వాత","teen",{"h":20,"t":40}],
  ["ta","தூக்க ஹார்மோன் மெலடோனின்: அரை ஆயுள் 45 நிமிடம், 90 நிமிடம் கழித்து","sleep",{"h":45,"t":90}],
  ["ta","தைராய்டு ஹார்மோன், அயோடின் கலந்த உப்பு: அரை ஆயுள் 1 நாள்","thyroid",{"h":1440}],
  ["kn","ಪರೀಕ್ಷೆಗೆ ಮೊದಲು ಅಡ್ರಿನಲಿನ್: ಅರ್ಧಾಯುಷ್ಯ 2 ನಿಮಿಷ, 6 ನಿಮಿಷದ ನಂತರ","exam",{"h":2,"t":6}],
  ["kn","ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್ ಹದಿಹರೆಯದಲ್ಲಿ: ಅರ್ಧಾಯುಷ್ಯ 20 ನಿಮಿಷ","teen",{"h":20}]
],
i18n:{
 en:{
  "sw.exam":"Just before an exam, the <b>adrenal glands</b> (on top of the kidneys) pour out adrenaline: the heart beats faster. Its level peaks at {c0} %.","sw.teen":"In a teenager, the <b>pituitary gland</b> (under the brain) sends out growth hormone, which tells bones and muscles to grow. Its level peaks at {c0} %.","sw.thyroid":"The <b>thyroid gland</b> in the neck uses iodine (from iodised salt) to make thyroid hormone, which sets how fast every cell works. Its level peaks at {c0} %.","sw.sleep":"At bedtime the <b>pineal gland</b> in the brain releases melatonin, the sleep hormone. Its level peaks at {c0} %.","sw.idea":"A <b>hormone</b> is a chemical messenger: a gland releases it into the blood, which carries it to its target. The body then breaks it down; the <b>half-life</b> is the time for the level to halve.","sw.zero":"No time has passed yet (0 min), so the level is still the peak: <b>{c0} %</b>.","sw.count1":"Half-life = {h} min{hh}. Time since release = {t} min{th}. {t} ÷ {h} = <b>{n}</b> half-life.","sw.countN":"Half-life = {h} min{hh}. Time since release = {t} min{th}. {t} ÷ {h} = <b>{n}</b> half-lives.","sw.chain":"Each half-life cuts the level in half: {chain}. Level now: <b>{C} %</b>.","sw.halve":"Halving {n} times: {c0} % × ½ × ½ … ≈ <b>{C} %</b> left now.","sw.gone":"Almost all of it is gone.","sw.t10":"It falls below 10 % after about {d} min{dh}. Doctors check real hormone levels with blood tests.","sw.try":"Try it: drag the \"time since release\" slider: the red \"level now\" falls, halving at each gold dash.",
  "dt1":"The hypothalamus (base of the forebrain) makes releasing and inhibiting hormones that control the pituitary. Anterior pituitary: growth hormone, prolactin, TSH, ACTH, LH, FSH; posterior pituitary releases oxytocin and vasopressin (ADH) made in the hypothalamus. The pineal gland makes melatonin, which keeps the sleep–wake rhythm.","dt2":"Thyroid: thyroxine (T₄) and T₃ set the metabolic rate and need iodine; also thyrocalcitonin. Parathyroid: parathormone raises blood Ca²⁺. Thymus: thymosins help T-lymphocytes mature (it shrinks with age). Adrenal medulla: adrenaline and noradrenaline (fight or flight); adrenal cortex: cortisol (glucocorticoid) and aldosterone (mineralocorticoid).","dt3":"Pancreas islets: β-cells make insulin (lowers blood glucose), α-cells make glucagon (raises it). Testis: androgens such as testosterone — male secondary sexual characters and sperm production. Ovary: oestrogen (female characters, menstrual cycle) and progesterone (supports pregnancy).","dt4":"Hormones also come from organs that are not glands: heart atria — atrial natriuretic factor (lowers blood pressure); kidney — erythropoietin (red cell production); gut — gastrin (gastric juice), secretin (bicarbonate from the pancreas), CCK (bile and pancreatic enzymes), GIP (slows the stomach).","dt5":"How hormones act: peptide and amine hormones (insulin, adrenaline, glucagon) cannot enter the cell; they bind receptors on the membrane and act through second messengers such as cAMP and Ca²⁺. Steroid hormones (cortisol, oestrogen) and thyroxine enter the cell, bind receptors inside and switch genes on or off.","dt6":"Disorders (see a doctor): too much growth hormone in childhood → gigantism, too little → pituitary dwarfism; low thyroxine from birth → cretinism; lack of iodine → goitre; diabetes mellitus (insulin problem); Addison's disease (adrenal cortex makes too little cortisol).","qz1":"Which gland makes {x}?","sz1":"Recall the gland–hormone table: hypothalamus, pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas, gonads.","qz1.k0":"melatonin","qz1.a0":"the pineal gland","qz1.k1":"thyroxine","qz1.a1":"the thyroid gland","qz1.k2":"parathormone","qz1.a2":"the parathyroid glands","qz1.k3":"thymosins","qz1.a3":"the thymus","qz1.k4":"cortisol and aldosterone","qz1.a4":"the adrenal cortex","qz1.k5":"growth hormone","qz1.a5":"the anterior pituitary","qz1.k6":"testosterone","qz1.a6":"the testis (Leydig cells)","qz2":"Where is {x} made, and what does it do?","sz2":"Some hormones come from the heart, kidney and gut, not from separate glands.","qz2.k0":"atrial natriuretic factor","qz2.a0":"heart atria: widens vessels, lowers blood pressure","qz2.k1":"erythropoietin","qz2.a1":"kidney: makes the bone marrow produce red cells","qz2.k2":"gastrin","qz2.a2":"stomach: makes the gastric glands secrete","qz2.k3":"secretin","qz2.a3":"small intestine: makes the pancreas release water and bicarbonate","qz2.k4":"cholecystokinin (CCK)","qz2.a4":"small intestine: releases bile and pancreatic enzymes","qz2.k5":"GIP","qz2.a5":"small intestine: slows the stomach's secretion and movement","qz3":"Does {x} act on the cell surface (second messenger) or inside the cell?","sz3":"Water-soluble peptide and amine hormones stay outside; fat-soluble steroids pass through the membrane.","qz3.k0":"insulin","qz3.a0":"surface receptor → second messengers","qz3.k1":"adrenaline","qz3.a1":"surface receptor → cAMP","qz3.k2":"cortisol","qz3.a2":"inside the cell → acts on genes","qz3.k3":"oestrogen","qz3.a3":"inside the cell → acts on genes","qz3.k4":"glucagon","qz3.a4":"surface receptor → cAMP","qz4":"Which disorder is this: {x}?","sz4":"Find the gland and whether it makes too much or too little hormone.","qz4.k0":"too much growth hormone in childhood","qz4.a0":"gigantism","qz4.k1":"too little growth hormone in childhood","qz4.a1":"pituitary dwarfism","qz4.k2":"too little thyroxine from birth, slow growth and learning","qz4.a2":"cretinism","qz4.k3":"the adrenal cortex makes too little cortisol","qz4.a3":"Addison's disease","qz4.k4":"lack of iodine makes the thyroid swell","qz4.a4":"simple goitre",
  "name":"Hormones & the Endocrine System",
  "fsub":"a gland releases a hormone into the blood; its level then halves every half-life (t½) as the body breaks it down",
  "idea":"Endocrine glands have no ducts: they release chemical messengers, hormones, straight into the blood. The blood carries them to the whole body, but only target organs with the right receptors respond.",
  "p.C0":"peak level","p.h":"half-life (minutes)","p.t":"time since release (minutes)","u.min":"min","u.h":"h",
  "ex.exam":"📝 Adrenaline before an exam","ex.teen":"🏀 Growth in teenagers","ex.thyroid":"🧂 Thyroid and iodised salt","ex.sleep":"🌙 The sleep hormone",
  "h.exam":"adrenaline","h.teen":"growth hormone","h.thyroid":"thyroid hormone (T₃)","h.sleep":"melatonin",
  "g.exam":"adrenal glands","g.teen":"pituitary gland","g.thyroid":"thyroid gland","g.sleep":"pineal gland",
  "tg.exam":"heart, lungs and muscles","tg.teen":"bones and muscles","tg.thyroid":"almost every cell","tg.sleep":"the brain's body clock",
  "v.hor":"hormone","v.h":"half-life","v.t":"time since release","v.n":"half-lives passed","v.C":"level now","v.t10":"time to fall below 10 %",
  "t1":"The {gl} release {hor} into the blood; it travels everywhere but acts on its target: {tg}.",
  "t2":"After {t} minutes, {n} half-lives have passed: level = {c0} % × (½)^{n} = {c} %.",
  "t3.exam":"Before an exam adrenaline makes the heart beat faster and breathing quicker: the 'fight or flight' feeling. It is gone within minutes, so slow breathing helps you calm down.",
  "t3.teen":"The pituitary, the 'master gland', releases growth hormone in pulses, most of all in deep sleep. Sleep, food and exercise all help teenagers grow.",
  "t3.thyroid":"The thyroid needs iodine to make its hormones, which set how fast the body uses energy. Too little iodine can swell the thyroid (goitre); iodised salt prevents this. Thyroxine (T₄) lasts about a week.",
  "t3.sleep":"Darkness tells the pineal gland to release melatonin, which makes us sleepy. Bright screens late at night delay it.",
  "t4":"Ask: why do hormones act more slowly but last longer than nerve signals? (They travel in the blood and stay until broken down: here about {d} minutes to fall below 10 %.)",
  "c.set.exam":"Exam hall","c.set.teen":"Playground","c.set.thyroid":"Kitchen: iodised salt","c.set.sleep":"Bedtime",
  "c.gl.pineal":"pineal","c.gl.pit":"pituitary","c.gl.thy":"thyroid","c.gl.adr":"adrenals","c.gl.pan":"pancreas","c.tg":"target",
  "c.level":"level now {c} %","c.time":"time (minutes)","c.half":"dashes: every {h} min",
  "und.h":"half-life {v} min","und.t":"time {v} min",
  "q1":"On the board: {hor} peaks at {c0} %, with a half-life of {h} min. What is the level {t} min later?",
  "s1a":"Half-lives passed = {t} ÷ {h} = {n}",
  "a1":"{c} % of the highest level",
  "q2":"A hormone level is {c} %. Its half-life is {h} min. What is the level after {t} min?",
  "s2a":"{t} ÷ {h} = {k} half-lives: halve {k} times",
  "a2":"{c} %",
  "q3":"Adrenaline has a half-life of about {h} min. How many minutes until its level falls to 1/{f} of the peak?",
  "s3a":"1/{f} = (½)^{k}, so {k} half-lives",
  "a3":"{t} minutes",
  "q4":"A nerve signal travels at {v} m/s along a 1 m path. A hormone takes about {s} s to reach the same place in the blood. How many times faster is the nerve signal?",
  "s4a":"Nerve time = 1 m ÷ {v} m/s = {tn} s",
  "a4":"about {k} times faster"
 },
 es:{
  "sw.exam":"Justo antes de un examen, las <b>glándulas suprarrenales</b> (encima de los riñones) liberan adrenalina: el corazón late más rápido. Su nivel llega a un máximo de {c0} %.","sw.teen":"En un adolescente, la <b>hipófisis</b> (debajo del cerebro) envía hormona del crecimiento, que ordena a los huesos y músculos que crezcan. Su nivel llega a un máximo de {c0} %.","sw.thyroid":"La <b>glándula tiroides</b>, en el cuello, usa yodo (de la sal yodada) para fabricar hormona tiroidea, que marca lo rápido que trabaja cada célula. Su nivel llega a un máximo de {c0} %.","sw.sleep":"A la hora de dormir, la <b>glándula pineal</b> del cerebro libera melatonina, la hormona del sueño. Su nivel llega a un máximo de {c0} %.","sw.idea":"Una <b>hormona</b> es un mensajero químico: una glándula la libera en la sangre, que la lleva hasta su órgano diana. Luego el cuerpo la descompone; la <b>semivida</b> es el tiempo que tarda el nivel en bajar a la mitad.","sw.zero":"Todavía no ha pasado tiempo (0 min), así que el nivel sigue en el máximo: <b>{c0} %</b>.","sw.count1":"Semivida = {h} min{hh}. Tiempo desde la liberación = {t} min{th}. {t} ÷ {h} = <b>{n}</b> semivida.","sw.countN":"Semivida = {h} min{hh}. Tiempo desde la liberación = {t} min{th}. {t} ÷ {h} = <b>{n}</b> semividas.","sw.chain":"Cada semivida reduce el nivel a la mitad: {chain}. Nivel ahora: <b>{C} %</b>.","sw.halve":"Reducir a la mitad {n} veces: {c0} % × ½ × ½ … ≈ <b>{C} %</b> que queda ahora.","sw.gone":"Ya casi no queda nada.","sw.t10":"Baja del 10 % después de unos {d} min{dh}. Los médicos miden los niveles reales de hormonas con análisis de sangre.","sw.try":"Pruébalo: arrastra el control \"tiempo desde la liberación\": el \"nivel ahora\" rojo baja y se reduce a la mitad en cada raya dorada.",
  "dt1":"El hipotálamo (base del prosencéfalo) produce hormonas liberadoras e inhibidoras que controlan la hipófisis. Hipófisis anterior: hormona del crecimiento, prolactina, TSH, ACTH, LH, FSH; la posterior libera oxitocina y vasopresina (ADH), fabricadas en el hipotálamo. La glándula pineal produce melatonina, que mantiene el ritmo sueño–vigilia.","dt2":"Tiroides: tiroxina (T₄) y T₃ fijan el ritmo metabólico y necesitan yodo; también tirocalcitonina. Paratiroides: la parathormona eleva el Ca²⁺ en sangre. Timo: las timosinas ayudan a madurar a los linfocitos T (se reduce con la edad). Médula suprarrenal: adrenalina y noradrenalina (lucha o huida); corteza suprarrenal: cortisol (glucocorticoide) y aldosterona (mineralocorticoide).","dt3":"Islotes del páncreas: las células β producen insulina (baja la glucosa), las α producen glucagón (la sube). Testículo: andrógenos como la testosterona — caracteres sexuales secundarios masculinos y producción de espermatozoides. Ovario: estrógeno (caracteres femeninos, ciclo menstrual) y progesterona (mantiene el embarazo).","dt4":"También hay hormonas de órganos que no son glándulas: aurículas del corazón — factor natriurético auricular (baja la presión); riñón — eritropoyetina (producción de glóbulos rojos); intestino — gastrina (jugo gástrico), secretina (bicarbonato del páncreas), CCK (bilis y enzimas pancreáticas), GIP (frena el estómago).","dt5":"Cómo actúan: las hormonas peptídicas y aminas (insulina, adrenalina, glucagón) no entran en la célula; se unen a receptores de la membrana y actúan mediante segundos mensajeros como el AMPc y el Ca²⁺. Las esteroideas (cortisol, estrógeno) y la tiroxina entran en la célula, se unen a receptores internos y activan o apagan genes.","dt6":"Trastornos (consultar a un médico): exceso de hormona del crecimiento en la infancia → gigantismo, déficit → enanismo hipofisario; poca tiroxina desde el nacimiento → cretinismo; falta de yodo → bocio; diabetes mellitus (problema de insulina); enfermedad de Addison (la corteza suprarrenal produce poco cortisol).","qz1":"¿Qué glándula produce {x}?","sz1":"Recuerda la tabla glándula–hormona: hipotálamo, hipófisis, pineal, tiroides, paratiroides, timo, suprarrenal, páncreas, gónadas.","qz1.k0":"la melatonina","qz1.a0":"la glándula pineal","qz1.k1":"la tiroxina","qz1.a1":"la tiroides","qz1.k2":"la parathormona","qz1.a2":"las paratiroides","qz1.k3":"las timosinas","qz1.a3":"el timo","qz1.k4":"el cortisol y la aldosterona","qz1.a4":"la corteza suprarrenal","qz1.k5":"la hormona del crecimiento","qz1.a5":"la hipófisis anterior","qz1.k6":"la testosterona","qz1.a6":"el testículo (células de Leydig)","qz2":"¿Dónde se produce {x} y qué hace?","sz2":"Algunas hormonas vienen del corazón, el riñón y el intestino, no de glándulas separadas.","qz2.k0":"el factor natriurético auricular","qz2.a0":"aurículas del corazón: dilata los vasos, baja la presión","qz2.k1":"la eritropoyetina","qz2.a1":"riñón: hace que la médula ósea produzca glóbulos rojos","qz2.k2":"la gastrina","qz2.a2":"estómago: estimula las glándulas gástricas","qz2.k3":"la secretina","qz2.a3":"intestino delgado: el páncreas libera agua y bicarbonato","qz2.k4":"la colecistocinina (CCK)","qz2.a4":"intestino delgado: libera bilis y enzimas pancreáticas","qz2.k5":"el GIP","qz2.a5":"intestino delgado: frena la secreción y el movimiento del estómago","qz3":"¿{x} actúa en la superficie celular (segundo mensajero) o dentro de la célula?","sz3":"Las hormonas peptídicas y aminas, solubles en agua, se quedan fuera; los esteroides, liposolubles, atraviesan la membrana.","qz3.k0":"La insulina","qz3.a0":"receptor de superficie → segundos mensajeros","qz3.k1":"La adrenalina","qz3.a1":"receptor de superficie → AMPc","qz3.k2":"El cortisol","qz3.a2":"dentro de la célula → actúa sobre genes","qz3.k3":"El estrógeno","qz3.a3":"dentro de la célula → actúa sobre genes","qz3.k4":"El glucagón","qz3.a4":"receptor de superficie → AMPc","qz4":"¿Qué trastorno es: {x}?","sz4":"Busca la glándula y si produce demasiada o muy poca hormona.","qz4.k0":"exceso de hormona del crecimiento en la infancia","qz4.a0":"gigantismo","qz4.k1":"poca hormona del crecimiento en la infancia","qz4.a1":"enanismo hipofisario","qz4.k2":"poca tiroxina desde el nacimiento, crecimiento y aprendizaje lentos","qz4.a2":"cretinismo","qz4.k3":"la corteza suprarrenal produce poco cortisol","qz4.a3":"enfermedad de Addison","qz4.k4":"la falta de yodo hace crecer la tiroides","qz4.a4":"bocio simple",
  "name":"Las hormonas y el sistema endocrino",
  "fsub":"una glándula libera una hormona en la sangre; luego su nivel se reduce a la mitad en cada semivida (t½) mientras el cuerpo la degrada",
  "idea":"Las glándulas endocrinas no tienen conductos: liberan mensajeros químicos, las hormonas, directamente en la sangre. La sangre las lleva a todo el cuerpo, pero solo responden los órganos diana con los receptores adecuados.",
  "p.C0":"nivel máximo","p.h":"semivida (minutos)","p.t":"tiempo desde la liberación (minutos)","u.min":"min","u.h":"h",
  "ex.exam":"📝 Adrenalina antes de un examen","ex.teen":"🏀 El crecimiento en la adolescencia","ex.thyroid":"🧂 La tiroides y la sal yodada","ex.sleep":"🌙 La hormona del sueño",
  "h.exam":"adrenalina","h.teen":"hormona del crecimiento","h.thyroid":"hormona tiroidea (T₃)","h.sleep":"melatonina",
  "g.exam":"glándulas suprarrenales","g.teen":"hipófisis","g.thyroid":"glándula tiroides","g.sleep":"glándula pineal",
  "tg.exam":"corazón, pulmones y músculos","tg.teen":"huesos y músculos","tg.thyroid":"casi todas las células","tg.sleep":"el reloj del cerebro",
  "v.hor":"hormona","v.h":"semivida","v.t":"tiempo desde la liberación","v.n":"semividas pasadas","v.C":"nivel ahora","v.t10":"tiempo hasta bajar del 10 %",
  "t1":"Las {gl} liberan {hor} en la sangre; viaja por todo el cuerpo pero actúa sobre su diana: {tg}.",
  "t2":"Tras {t} minutos han pasado {n} semividas: nivel = {c0} % × (½)^{n} = {c} %.",
  "t3.exam":"Antes de un examen la adrenalina acelera el corazón y la respiración: la sensación de 'lucha o huida'. Desaparece en minutos, así que respirar despacio ayuda a calmarse.",
  "t3.teen":"La hipófisis, la 'glándula maestra', libera hormona del crecimiento a pulsos, sobre todo en el sueño profundo. Dormir, comer bien y hacer ejercicio ayudan a crecer.",
  "t3.thyroid":"La tiroides necesita yodo para fabricar sus hormonas, que fijan la rapidez con que el cuerpo usa la energía. Con poco yodo la tiroides puede hincharse (bocio); la sal yodada lo evita. La tiroxina (T₄) dura alrededor de una semana.",
  "t3.sleep":"La oscuridad indica a la glándula pineal que libere melatonina, que da sueño. Las pantallas brillantes por la noche la retrasan.",
  "t4":"Pregunta: ¿por qué las hormonas actúan más despacio pero duran más que las señales nerviosas? (Viajan en la sangre y duran hasta que se degradan: aquí unos {d} minutos para bajar del 10 %).",
  "c.set.exam":"Sala de examen","c.set.teen":"Patio de juegos","c.set.thyroid":"Cocina: sal yodada","c.set.sleep":"Hora de dormir",
  "c.gl.pineal":"pineal","c.gl.pit":"hipófisis","c.gl.thy":"tiroides","c.gl.adr":"suprarrenales","c.gl.pan":"páncreas","c.tg":"diana",
  "c.level":"nivel ahora {c} %","c.time":"tiempo (minutos)","c.half":"líneas: cada {h} min",
  "und.h":"semivida {v} min","und.t":"tiempo {v} min",
  "q1":"En la pizarra: la {hor} llega al {c0} %, con una semivida de {h} min. ¿Cuál es el nivel {t} min después?",
  "s1a":"Semividas pasadas = {t} ÷ {h} = {n}",
  "a1":"{c} % del nivel máximo",
  "q2":"El nivel de una hormona es {c} %. Su semivida es {h} min. ¿Cuál es el nivel tras {t} min?",
  "s2a":"{t} ÷ {h} = {k} semividas: divide entre 2, {k} veces",
  "a2":"{c} %",
  "q3":"La adrenalina tiene una semivida de unos {h} min. ¿Cuántos minutos tarda su nivel en bajar a 1/{f} del máximo?",
  "s3a":"1/{f} = (½)^{k}, así que {k} semividas",
  "a3":"{t} minutos",
  "q4":"Una señal nerviosa viaja a {v} m/s por un camino de 1 m. Una hormona tarda unos {s} s en llegar al mismo sitio por la sangre. ¿Cuántas veces más rápida es la señal nerviosa?",
  "s4a":"Tiempo del nervio = 1 m ÷ {v} m/s = {tn} s",
  "a4":"unas {k} veces más rápida"
 },
 hi:{
  "sw.exam":"परीक्षा से ठीक पहले <b>अधिवृक्क ग्रंथियाँ</b> (गुर्दों के ऊपर) एड्रिनलिन छोड़ती हैं: दिल तेज़ धड़कने लगता है। इसका स्तर सबसे ऊपर {c0} % तक पहुँचता है।","sw.teen":"किशोर में <b>पीयूष ग्रंथि</b> (दिमाग के नीचे) वृद्धि हार्मोन भेजती है, जो हड्डियों और मांसपेशियों को बढ़ने के लिए कहता है। इसका स्तर सबसे ऊपर {c0} % तक पहुँचता है।","sw.thyroid":"गर्दन में <b>थायरॉइड ग्रंथि</b> आयोडीन (आयोडीन वाले नमक से) से थायरॉइड हार्मोन बनाती है, जो तय करता है कि हर कोशिका कितनी तेज़ी से काम करे। इसका स्तर सबसे ऊपर {c0} % तक पहुँचता है।","sw.sleep":"सोने के समय दिमाग की <b>पीनियल ग्रंथि</b> मेलाटोनिन छोड़ती है, जो नींद का हार्मोन है। इसका स्तर सबसे ऊपर {c0} % तक पहुँचता है।","sw.idea":"<b>हार्मोन</b> एक रासायनिक संदेशवाहक है: ग्रंथि उसे रक्त में छोड़ती है, और रक्त उसे उसके लक्ष्य तक ले जाता है। फिर शरीर उसे तोड़ देता है; स्तर को आधा होने में लगने वाला समय <b>अर्धायु</b> कहलाता है।","sw.zero":"अभी कोई समय नहीं बीता (0 मिनट), इसलिए स्तर अब भी सबसे ऊपर है: <b>{c0} %</b>।","sw.count1":"अर्धायु = {h} मिनट{hh}। छोड़ने के बाद का समय = {t} मिनट{th}। {t} ÷ {h} = <b>{n}</b> अर्धायु।","sw.countN":"अर्धायु = {h} मिनट{hh}। छोड़ने के बाद का समय = {t} मिनट{th}। {t} ÷ {h} = <b>{n}</b> अर्धायु।","sw.chain":"हर अर्धायु स्तर को आधा कर देती है: {chain}। अभी का स्तर: <b>{C} %</b>।","sw.halve":"इतनी बार आधा करना: {n}। {c0} % × ½ × ½ … ≈ <b>{C} %</b> अभी बचा है।","sw.gone":"लगभग सारा खत्म हो चुका है।","sw.t10":"लगभग {d} मिनट{dh} बाद यह 10 % से नीचे आ जाता है। डॉक्टर असली हार्मोन स्तर खून की जाँच से देखते हैं।","sw.try":"करके देखिए: \"छोड़ने के बाद का समय\" स्लाइडर खिसकाइए: लाल \"अभी का स्तर\" गिरता है और हर सुनहरी रेखा पर आधा हो जाता है।",
  "dt1":"हाइपोथैलेमस (अग्रमस्तिष्क का आधार) मोचक और निरोधी हॉर्मोन बनाता है जो पीयूष ग्रंथि को नियंत्रित करते हैं। अग्र पीयूष: वृद्धि हॉर्मोन, प्रोलैक्टिन, थायरॉयड-प्रेरक, एड्रिनो-कॉर्टिकोट्रॉपिक, ल्यूटिनाइज़िंग और पुटिका-प्रेरक हॉर्मोन; पश्च पीयूष हाइपोथैलेमस में बने ऑक्सीटोसिन और वैसोप्रेसिन (एडीएच) छोड़ता है। पीनियल ग्रंथि मेलाटोनिन बनाती है, जो सोने-जागने की लय बनाए रखता है।","dt2":"थायरॉयड: थायरॉक्सिन (T₄) और T₃ उपापचय दर तय करते हैं और इनके लिए आयोडीन चाहिए; थायरोकैल्सिटोनिन भी। पैराथायरॉयड: पैराथॉर्मोन रक्त में Ca²⁺ बढ़ाता है। थाइमस: थाइमोसिन T-लसीकाणुओं को परिपक्व करते हैं (आयु के साथ थाइमस सिकुड़ता है)। अधिवृक्क मध्यांश: एड्रिनेलिन और नॉरएड्रिनेलिन (लड़ो या भागो); अधिवृक्क वल्कुट: कॉर्टिसोल (ग्लूकोकॉर्टिकॉइड) और एल्डोस्टेरोन (मिनरलोकॉर्टिकॉइड)।","dt3":"अग्न्याशय की द्वीपिकाएँ: β-कोशिकाएँ इंसुलिन (रक्त ग्लूकोस घटाता है), α-कोशिकाएँ ग्लूकागॉन (बढ़ाता है) बनाती हैं। वृषण: टेस्टोस्टेरोन जैसे एंड्रोजन — नर द्वितीयक लैंगिक लक्षण और शुक्राणु निर्माण। अंडाशय: एस्ट्रोजन (मादा लक्षण, आर्तव चक्र) और प्रोजेस्टेरोन (गर्भ को बनाए रखता है)।","dt4":"हॉर्मोन ऐसे अंगों से भी आते हैं जो ग्रंथियाँ नहीं: हृदय के अलिंद — एट्रियल नेट्रियूरेटिक कारक (रक्तदाब घटाता है); वृक्क — एरिथ्रोपोइटिन (लाल रुधिर कणिका निर्माण); आहार नाल — गैस्ट्रिन (जठर रस), सिक्रेटिन (अग्न्याशय से बाइकार्बोनेट), कोलेसिस्टोकाइनिन (पित्त और अग्न्याशयी एंज़ाइम), गैस्ट्रिक इनहिबिटरी पेप्टाइड (आमाशय की गति धीमी)।","dt5":"हॉर्मोन कैसे काम करते हैं: पेप्टाइड और एमीन हॉर्मोन (इंसुलिन, एड्रिनेलिन, ग्लूकागॉन) कोशिका में नहीं जाते; वे झिल्ली के ग्राहियों से जुड़कर द्वितीयक संदेशवाहकों (जैसे चक्रीय एएमपी और Ca²⁺) से काम करते हैं। स्टेरॉयड हॉर्मोन (कॉर्टिसोल, एस्ट्रोजन) और थायरॉक्सिन कोशिका में घुसकर भीतरी ग्राहियों से जुड़ते हैं और जीनों को चालू या बंद करते हैं।","dt6":"विकार (डॉक्टर को दिखाइए): बचपन में अधिक वृद्धि हॉर्मोन → महाकायता, कम → पीयूष बौनापन; जन्म से कम थायरॉक्सिन → जड़वामनता; आयोडीन की कमी → घेघा; मधुमेह (इंसुलिन की समस्या); एडिसन रोग (अधिवृक्क वल्कुट कम कॉर्टिसोल बनाता है)।","qz1":"{x} कौन-सी ग्रंथि बनाती है?","sz1":"ग्रंथि–हॉर्मोन तालिका याद कीजिए: हाइपोथैलेमस, पीयूष, पीनियल, थायरॉयड, पैराथायरॉयड, थाइमस, अधिवृक्क, अग्न्याशय, जनद।","qz1.k0":"मेलाटोनिन","qz1.a0":"पीनियल ग्रंथि","qz1.k1":"थायरॉक्सिन","qz1.a1":"थायरॉयड ग्रंथि","qz1.k2":"पैराथॉर्मोन","qz1.a2":"पैराथायरॉयड ग्रंथियाँ","qz1.k3":"थाइमोसिन","qz1.a3":"थाइमस","qz1.k4":"कॉर्टिसोल और एल्डोस्टेरोन","qz1.a4":"अधिवृक्क वल्कुट","qz1.k5":"वृद्धि हॉर्मोन","qz1.a5":"अग्र पीयूष","qz1.k6":"टेस्टोस्टेरोन","qz1.a6":"वृषण (लीडिग कोशिकाएँ)","qz2":"{x} कहाँ बनता है और क्या करता है?","sz2":"कुछ हॉर्मोन अलग ग्रंथियों से नहीं, हृदय, वृक्क और आहार नाल से आते हैं।","qz2.k0":"एट्रियल नेट्रियूरेटिक कारक","qz2.a0":"हृदय के अलिंद: वाहिकाएँ फैलाकर रक्तदाब घटाता है","qz2.k1":"एरिथ्रोपोइटिन","qz2.a1":"वृक्क: अस्थि मज्जा से लाल कणिकाएँ बनवाता है","qz2.k2":"गैस्ट्रिन","qz2.a2":"आमाशय: जठर ग्रंथियों से स्राव करवाता है","qz2.k3":"सिक्रेटिन","qz2.a3":"छोटी आंत: अग्न्याशय से पानी और बाइकार्बोनेट छुड़वाता है","qz2.k4":"कोलेसिस्टोकाइनिन","qz2.a4":"छोटी आंत: पित्त और अग्न्याशयी एंज़ाइम छुड़वाता है","qz2.k5":"गैस्ट्रिक इनहिबिटरी पेप्टाइड","qz2.a5":"छोटी आंत: आमाशय का स्राव और गति धीमी करता है","qz3":"{x} कोशिका की सतह पर (द्वितीयक संदेशवाहक से) काम करता है या कोशिका के भीतर?","sz3":"जल-घुलनशील पेप्टाइड और एमीन हॉर्मोन बाहर रहते हैं; वसा-घुलनशील स्टेरॉयड झिल्ली पार करते हैं।","qz3.k0":"इंसुलिन","qz3.a0":"सतह ग्राही → द्वितीयक संदेशवाहक","qz3.k1":"एड्रिनेलिन","qz3.a1":"सतह ग्राही → चक्रीय एएमपी","qz3.k2":"कॉर्टिसोल","qz3.a2":"कोशिका के भीतर → जीनों पर प्रभाव","qz3.k3":"एस्ट्रोजन","qz3.a3":"कोशिका के भीतर → जीनों पर प्रभाव","qz3.k4":"ग्लूकागॉन","qz3.a4":"सतह ग्राही → चक्रीय एएमपी","qz4":"यह कौन-सा विकार है: {x}?","sz4":"ग्रंथि पहचानिए और देखिए कि वह हॉर्मोन अधिक बना रही है या कम।","qz4.k0":"बचपन में अधिक वृद्धि हॉर्मोन","qz4.a0":"महाकायता","qz4.k1":"बचपन में कम वृद्धि हॉर्मोन","qz4.a1":"पीयूष बौनापन","qz4.k2":"जन्म से कम थायरॉक्सिन, धीमी वृद्धि और सीखना","qz4.a2":"जड़वामनता","qz4.k3":"अधिवृक्क वल्कुट कम कॉर्टिसोल बनाता है","qz4.a3":"एडिसन रोग","qz4.k4":"आयोडीन की कमी से थायरॉयड फूल जाता है","qz4.a4":"साधारण घेघा",
  "name":"हार्मोन और अंतःस्रावी तंत्र",
  "fsub":"ग्रंथि हार्मोन को रक्त में छोड़ती है; फिर शरीर उसे तोड़ता है और हर अर्धायु (t½) में उसका स्तर आधा हो जाता है",
  "idea":"अंतःस्रावी ग्रंथियों में नलिकाएँ नहीं होतीं: वे रासायनिक संदेशवाहक, यानी हार्मोन, सीधे रक्त में छोड़ती हैं। रक्त उन्हें पूरे शरीर में ले जाता है, पर केवल सही ग्राही वाले लक्ष्य अंग ही प्रतिक्रिया करते हैं।",
  "p.C0":"सबसे ऊँचा स्तर","p.h":"अर्धायु (मिनट)","p.t":"छोड़ने के बाद का समय (मिनट)","u.min":"मिनट","u.h":"घंटे",
  "ex.exam":"📝 परीक्षा से पहले एड्रिनलिन","ex.teen":"🏀 किशोरों में वृद्धि","ex.thyroid":"🧂 थायरॉइड और आयोडीन युक्त नमक","ex.sleep":"🌙 नींद का हार्मोन",
  "h.exam":"एड्रिनलिन","h.teen":"वृद्धि हार्मोन","h.thyroid":"थायरॉइड हार्मोन (T₃)","h.sleep":"मेलाटोनिन",
  "g.exam":"अधिवृक्क ग्रंथियाँ","g.teen":"पीयूष ग्रंथि","g.thyroid":"थायरॉइड (अवटु) ग्रंथि","g.sleep":"पीनियल ग्रंथि",
  "tg.exam":"हृदय, फेफड़े और पेशियाँ","tg.teen":"हड्डियाँ और पेशियाँ","tg.thyroid":"लगभग हर कोशिका","tg.sleep":"मस्तिष्क की जैविक घड़ी",
  "v.hor":"हार्मोन","v.h":"अर्धायु","v.t":"छोड़ने के बाद का समय","v.n":"बीती अर्धायु","v.C":"अभी का स्तर","v.t10":"10 % से नीचे आने का समय",
  "t1":"{gl} रक्त में {hor} छोड़ती है; यह पूरे शरीर में जाता है पर असर अपने लक्ष्य पर करता है: {tg}।",
  "t2":"{t} मिनट बाद {n} अर्धायु बीत चुकी हैं: स्तर = {c0} % × (½)^{n} = {c} %।",
  "t3.exam":"परीक्षा से पहले एड्रिनलिन दिल की धड़कन और साँस तेज़ कर देता है: 'लड़ो या भागो' वाला एहसास। यह कुछ ही मिनटों में चला जाता है, इसलिए धीमी साँस लेने से मन शांत होता है।",
  "t3.teen":"पीयूष ग्रंथि, यानी 'मास्टर ग्रंथि', वृद्धि हार्मोन को रुक-रुककर छोड़ती है, सबसे अधिक गहरी नींद में। नींद, भोजन और व्यायाम किशोरों की वृद्धि में मदद करते हैं।",
  "t3.thyroid":"थायरॉइड को हार्मोन बनाने के लिए आयोडीन चाहिए; ये हार्मोन तय करते हैं कि शरीर ऊर्जा कितनी तेज़ी से खर्च करे। आयोडीन कम हो तो थायरॉइड फूल सकती है (घेंघा); आयोडीन युक्त नमक इसे रोकता है। थायरॉक्सिन (T₄) लगभग एक हफ़्ता रहता है।",
  "t3.sleep":"अँधेरा पीनियल ग्रंथि को मेलाटोनिन छोड़ने का संकेत देता है, जिससे नींद आती है। देर रात तेज़ रोशनी वाली स्क्रीन इसे टाल देती है।",
  "t4":"पूछिए: हार्मोन तंत्रिका संकेतों से धीमे पर अधिक देर तक क्यों असर करते हैं? (वे रक्त में चलते हैं और टूटने तक रहते हैं: यहाँ 10 % से नीचे आने में लगभग {d} मिनट।)",
  "c.set.exam":"परीक्षा कक्ष","c.set.teen":"खेल का मैदान","c.set.thyroid":"रसोई: आयोडीन युक्त नमक","c.set.sleep":"सोने का समय",
  "c.gl.pineal":"पीनियल","c.gl.pit":"पीयूष","c.gl.thy":"थायरॉइड","c.gl.adr":"अधिवृक्क","c.gl.pan":"अग्न्याशय","c.tg":"लक्ष्य",
  "c.level":"अभी का स्तर {c} %","c.time":"समय (मिनट)","c.half":"रेखाएँ: हर {h} मिनट",
  "und.h":"अर्धायु {v} मिनट","und.t":"समय {v} मिनट",
  "q1":"बोर्ड पर: {hor} का सबसे ऊँचा स्तर {c0} % है और अर्धायु {h} मिनट। {t} मिनट बाद स्तर क्या होगा?",
  "s1a":"बीती अर्धायु = {t} ÷ {h} = {n}",
  "a1":"सबसे ऊँचे स्तर का {c} %",
  "q2":"एक हार्मोन का स्तर {c} % है। उसकी अर्धायु {h} मिनट है। {t} मिनट बाद स्तर क्या होगा?",
  "s2a":"{t} ÷ {h} = {k} अर्धायु: {k} बार आधा करें",
  "a2":"{c} %",
  "q3":"एड्रिनलिन की अर्धायु लगभग {h} मिनट है। उसका स्तर सबसे ऊँचे स्तर का 1/{f} होने में कितने मिनट लगेंगे?",
  "s3a":"1/{f} = (½)^{k}, यानी {k} अर्धायु",
  "a3":"{t} मिनट",
  "q4":"एक तंत्रिका संकेत 1 m के रास्ते पर {v} m/s से चलता है। रक्त से उसी जगह पहुँचने में हार्मोन को लगभग {s} s लगते हैं। तंत्रिका संकेत कितने गुना तेज़ है?",
  "s4a":"तंत्रिका का समय = 1 m ÷ {v} m/s = {tn} s",
  "a4":"लगभग {k} गुना तेज़"
 },
 te:{
  "sw.exam":"పరీక్షకు ముందు <b>అధివృక్క గ్రంథులు</b> (మూత్రపిండాల పైన) అడ్రినలిన్‌ను విడుదల చేస్తాయి: గుండె వేగంగా కొట్టుకుంటుంది. దాని స్థాయి గరిష్ఠంగా {c0} % చేరుతుంది.","sw.teen":"యుక్తవయస్కులలో <b>పీయూష గ్రంథి</b> (మెదడు కింద) పెరుగుదల హార్మోన్‌ను పంపుతుంది, అది ఎముకలు, కండరాలు పెరగమని చెబుతుంది. దాని స్థాయి గరిష్ఠంగా {c0} % చేరుతుంది.","sw.thyroid":"మెడలోని <b>థైరాయిడ్ గ్రంథి</b> అయోడిన్‌తో (అయోడిన్ ఉప్పు నుంచి) థైరాయిడ్ హార్మోన్ తయారుచేస్తుంది, అది ప్రతి కణం ఎంత వేగంగా పనిచేయాలో నిర్ణయిస్తుంది. దాని స్థాయి గరిష్ఠంగా {c0} % చేరుతుంది.","sw.sleep":"నిద్రపోయే సమయంలో మెదడులోని <b>పీనియల్ గ్రంథి</b> నిద్ర హార్మోన్ అయిన మెలటోనిన్‌ను విడుదల చేస్తుంది. దాని స్థాయి గరిష్ఠంగా {c0} % చేరుతుంది.","sw.idea":"<b>హార్మోన్</b> ఒక రసాయన సందేశవాహకం: గ్రంథి దాన్ని రక్తంలోకి విడుదల చేస్తుంది, రక్తం దాన్ని లక్ష్యం వరకు తీసుకెళ్తుంది. తర్వాత శరీరం దాన్ని విచ్ఛిన్నం చేస్తుంది; స్థాయి సగం కావడానికి పట్టే సమయమే <b>అర్ధాయువు</b>.","sw.zero":"ఇంకా సమయం గడవలేదు (0 నిమిషాలు), కాబట్టి స్థాయి ఇంకా గరిష్ఠంగానే ఉంది: <b>{c0} %</b>.","sw.count1":"అర్ధాయువు = {h} నిమిషాలు{hh}. విడుదలైన తర్వాత సమయం = {t} నిమిషాలు{th}. {t} ÷ {h} = <b>{n}</b> అర్ధాయువు.","sw.countN":"అర్ధాయువు = {h} నిమిషాలు{hh}. విడుదలైన తర్వాత సమయం = {t} నిమిషాలు{th}. {t} ÷ {h} = <b>{n}</b> అర్ధాయువులు.","sw.chain":"ప్రతి అర్ధాయువు స్థాయిని సగం చేస్తుంది: {chain}. ఇప్పటి స్థాయి: <b>{C} %</b>.","sw.halve":"సగం చేసిన సార్లు: {n}. {c0} % × ½ × ½ … ≈ <b>{C} %</b> ఇప్పుడు మిగిలి ఉంది.","sw.gone":"దాదాపు అంతా పోయింది.","sw.t10":"సుమారు {d} నిమిషాల{dh} తర్వాత అది 10 % కంటే కిందికి పడిపోతుంది. వైద్యులు నిజమైన హార్మోన్ స్థాయిలను రక్త పరీక్షలతో చూస్తారు.","sw.try":"ప్రయత్నించండి: \"విడుదలైన తర్వాత సమయం\" స్లైడర్‌ను లాగండి: ఎరుపు \"ఇప్పటి స్థాయి\" తగ్గుతూ, ప్రతి బంగారు గీత దగ్గర సగమవుతుంది.",
  "dt1":"హైపోథలామస్ (ముందు మెదడు అడుగు) పీయూష గ్రంథిని నియంత్రించే విడుదల, నిరోధక హార్మోన్లను తయారుచేస్తుంది. పూర్వ పీయూష: పెరుగుదల హార్మోన్, ప్రోలాక్టిన్, థైరాయిడ్ ప్రేరక, అడ్రినో కార్టికోట్రోపిక్, ల్యూటినైజింగ్, పుటికా ప్రేరక హార్మోన్లు; పర పీయూష హైపోథలామస్‌లో తయారైన ఆక్సిటోసిన్, వాసోప్రెసిన్ (ఏడీహెచ్)లను విడుదల చేస్తుంది. పీనియల్ గ్రంథి మెలటోనిన్‌ను తయారుచేస్తుంది, అది నిద్ర–మెలకువ లయను కాపాడుతుంది.","dt2":"థైరాయిడ్: థైరాక్సిన్ (T₄), T₃ జీవక్రియ రేటును నిర్ణయిస్తాయి, వీటికి అయోడిన్ అవసరం; థైరోకాల్సిటోనిన్ కూడా. పారాథైరాయిడ్: పారాథార్మోన్ రక్తంలో Ca²⁺ ను పెంచుతుంది. థైమస్: థైమోసిన్లు T-లింఫోసైట్లు పరిపక్వమవ్వడానికి సాయపడతాయి (వయసుతో థైమస్ కుంచించుకుంటుంది). అధివృక్క దవ్వ: అడ్రినలిన్, నార్అడ్రినలిన్ (పోరాడు లేదా పారిపో); అధివృక్క వల్కలం: కార్టిసాల్ (గ్లూకోకార్టికాయిడ్), ఆల్డోస్టిరాన్ (మినరలోకార్టికాయిడ్).","dt3":"క్లోమ ద్వీపాలు: β-కణాలు ఇన్సులిన్ (రక్త గ్లూకోజ్ తగ్గిస్తుంది), α-కణాలు గ్లూకగాన్ (పెంచుతుంది) తయారుచేస్తాయి. ముష్కం: టెస్టోస్టిరాన్ వంటి ఆండ్రోజెన్లు — పురుష ద్వితీయ లైంగిక లక్షణాలు, శుక్రకణాల ఉత్పత్తి. అండాశయం: ఈస్ట్రోజెన్ (స్త్రీ లక్షణాలు, ఋతుచక్రం), ప్రొజెస్టిరాన్ (గర్భాన్ని నిలుపుతుంది).","dt4":"గ్రంథులు కాని అవయవాల నుండీ హార్మోన్లు వస్తాయి: గుండె కర్ణికలు — ఏట్రియల్ నాట్రియూరెటిక్ కారకం (రక్తపోటు తగ్గిస్తుంది); మూత్రపిండం — ఎరిత్రోపాయిటిన్ (ఎర్ర రక్తకణాల ఉత్పత్తి); ఆహారనాళం — గాస్ట్రిన్ (జఠర రసం), సెక్రెటిన్ (క్లోమం నుండి బైకార్బొనేట్), కోలిసిస్టోకైనిన్ (పైత్యరసం, క్లోమ ఎంజైములు), గాస్ట్రిక్ ఇన్‌హిబిటరీ పెప్టైడ్ (జఠరాన్ని నెమ్మది చేస్తుంది).","dt5":"హార్మోన్లు ఎలా పనిచేస్తాయి: పెప్టైడ్, అమైన్ హార్మోన్లు (ఇన్సులిన్, అడ్రినలిన్, గ్లూకగాన్) కణంలోకి వెళ్లవు; త్వచంపై గ్రాహకాలకు అతుక్కుని ద్వితీయ సందేశవాహకాల (చక్రీయ ఏఎంపీ, Ca²⁺) ద్వారా పనిచేస్తాయి. స్టిరాయిడ్ హార్మోన్లు (కార్టిసాల్, ఈస్ట్రోజెన్), థైరాక్సిన్ కణంలోకి వెళ్లి లోపలి గ్రాహకాలకు అతుక్కుని జన్యువులను ఆన్ లేదా ఆఫ్ చేస్తాయి.","dt6":"రుగ్మతలు (వైద్యుడిని కలవండి): బాల్యంలో పెరుగుదల హార్మోన్ ఎక్కువ → అతికాయత్వం, తక్కువ → పీయూష వామనత్వం; పుట్టుకతో థైరాక్సిన్ తక్కువ → క్రెటినిజం; అయోడిన్ లోపం → గాయిటర్; మధుమేహం (ఇన్సులిన్ సమస్య); అడిసన్ వ్యాధి (అధివృక్క వల్కలం తక్కువ కార్టిసాల్ తయారుచేయడం).","qz1":"{x} ను ఏ గ్రంథి తయారుచేస్తుంది?","sz1":"గ్రంథి–హార్మోన్ పట్టిక గుర్తుచేసుకోండి: హైపోథలామస్, పీయూష, పీనియల్, థైరాయిడ్, పారాథైరాయిడ్, థైమస్, అధివృక్క, క్లోమం, బీజకోశాలు.","qz1.k0":"మెలటోనిన్","qz1.a0":"పీనియల్ గ్రంథి","qz1.k1":"థైరాక్సిన్","qz1.a1":"థైరాయిడ్ గ్రంథి","qz1.k2":"పారాథార్మోన్","qz1.a2":"పారాథైరాయిడ్ గ్రంథులు","qz1.k3":"థైమోసిన్లు","qz1.a3":"థైమస్","qz1.k4":"కార్టిసాల్, ఆల్డోస్టిరాన్","qz1.a4":"అధివృక్క వల్కలం","qz1.k5":"పెరుగుదల హార్మోన్","qz1.a5":"పూర్వ పీయూష","qz1.k6":"టెస్టోస్టిరాన్","qz1.a6":"ముష్కం (లీడిగ్ కణాలు)","qz2":"{x} ఎక్కడ తయారవుతుంది, ఏం చేస్తుంది?","sz2":"కొన్ని హార్మోన్లు ప్రత్యేక గ్రంథుల నుండి కాక గుండె, మూత్రపిండం, ఆహారనాళం నుండి వస్తాయి.","qz2.k0":"ఏట్రియల్ నాట్రియూరెటిక్ కారకం","qz2.a0":"గుండె కర్ణికలు: నాళాలను వెడల్పు చేసి రక్తపోటు తగ్గిస్తుంది","qz2.k1":"ఎరిత్రోపాయిటిన్","qz2.a1":"మూత్రపిండం: ఎముక మజ్జ ఎర్ర కణాలను తయారుచేసేలా చేస్తుంది","qz2.k2":"గాస్ట్రిన్","qz2.a2":"జఠరం: జఠర గ్రంథులు స్రవించేలా చేస్తుంది","qz2.k3":"సెక్రెటిన్","qz2.a3":"చిన్న ప్రేగు: క్లోమం నీరు, బైకార్బొనేట్ విడుదల చేసేలా చేస్తుంది","qz2.k4":"కోలిసిస్టోకైనిన్","qz2.a4":"చిన్న ప్రేగు: పైత్యరసం, క్లోమ ఎంజైముల విడుదల","qz2.k5":"గాస్ట్రిక్ ఇన్‌హిబిటరీ పెప్టైడ్","qz2.a5":"చిన్న ప్రేగు: జఠర స్రావం, కదలికను నెమ్మది చేస్తుంది","qz3":"{x} కణ ఉపరితలంపై (ద్వితీయ సందేశవాహకంతో) పనిచేస్తుందా, కణం లోపలా?","sz3":"నీటిలో కరిగే పెప్టైడ్, అమైన్ హార్మోన్లు బయటే ఉంటాయి; కొవ్వులో కరిగే స్టిరాయిడ్లు త్వచాన్ని దాటుతాయి.","qz3.k0":"ఇన్సులిన్","qz3.a0":"ఉపరితల గ్రాహకం → ద్వితీయ సందేశవాహకాలు","qz3.k1":"అడ్రినలిన్","qz3.a1":"ఉపరితల గ్రాహకం → చక్రీయ ఏఎంపీ","qz3.k2":"కార్టిసాల్","qz3.a2":"కణం లోపల → జన్యువులపై ప్రభావం","qz3.k3":"ఈస్ట్రోజెన్","qz3.a3":"కణం లోపల → జన్యువులపై ప్రభావం","qz3.k4":"గ్లూకగాన్","qz3.a4":"ఉపరితల గ్రాహకం → చక్రీయ ఏఎంపీ","qz4":"ఇది ఏ రుగ్మత: {x}?","sz4":"గ్రంథిని గుర్తించి అది హార్మోన్‌ను ఎక్కువగా చేస్తోందా తక్కువగానా చూడండి.","qz4.k0":"బాల్యంలో పెరుగుదల హార్మోన్ ఎక్కువ","qz4.a0":"అతికాయత్వం","qz4.k1":"బాల్యంలో పెరుగుదల హార్మోన్ తక్కువ","qz4.a1":"పీయూష వామనత్వం","qz4.k2":"పుట్టుకతో థైరాక్సిన్ తక్కువ, నెమ్మది పెరుగుదల, నేర్చుకోవడం","qz4.a2":"క్రెటినిజం","qz4.k3":"అధివృక్క వల్కలం తక్కువ కార్టిసాల్ తయారుచేయడం","qz4.a3":"అడిసన్ వ్యాధి","qz4.k4":"అయోడిన్ లోపంతో థైరాయిడ్ ఉబ్బడం","qz4.a4":"సాధారణ గాయిటర్",
  "name":"హార్మోన్లు, అంతఃస్రావ వ్యవస్థ",
  "fsub":"గ్రంథి హార్మోన్‌ను రక్తంలోకి విడుదల చేస్తుంది; శరీరం దాన్ని విచ్ఛిన్నం చేస్తూ ఉండగా ప్రతి అర్ధాయువు (t½) లో దాని స్థాయి సగమవుతుంది",
  "idea":"అంతఃస్రావ గ్రంథులకు నాళాలు ఉండవు: అవి రసాయన సందేశవాహకాలైన హార్మోన్లను నేరుగా రక్తంలోకి విడుదల చేస్తాయి. రక్తం వాటిని శరీరమంతా తీసుకెళ్తుంది, కానీ సరైన గ్రాహకాలు ఉన్న లక్ష్య అవయవాలు మాత్రమే స్పందిస్తాయి.",
  "p.C0":"గరిష్ఠ స్థాయి","p.h":"అర్ధాయువు (నిమిషాలు)","p.t":"విడుదలైన తర్వాత సమయం (నిమిషాలు)","u.min":"నిమి","u.h":"గం",
  "ex.exam":"📝 పరీక్షకు ముందు అడ్రినలిన్","ex.teen":"🏀 యుక్తవయస్సులో పెరుగుదల","ex.thyroid":"🧂 థైరాయిడ్, అయోడిన్ ఉప్పు","ex.sleep":"🌙 నిద్ర హార్మోన్",
  "h.exam":"అడ్రినలిన్","h.teen":"పెరుగుదల హార్మోన్","h.thyroid":"థైరాయిడ్ హార్మోన్ (T₃)","h.sleep":"మెలటోనిన్",
  "g.exam":"అధివృక్క గ్రంథులు","g.teen":"పీయూష గ్రంథి","g.thyroid":"థైరాయిడ్ గ్రంథి","g.sleep":"పీనియల్ గ్రంథి",
  "tg.exam":"గుండె, ఊపిరితిత్తులు, కండరాలు","tg.teen":"ఎముకలు, కండరాలు","tg.thyroid":"దాదాపు ప్రతి కణం","tg.sleep":"మెదడులోని జీవ గడియారం",
  "v.hor":"హార్మోన్","v.h":"అర్ధాయువు","v.t":"విడుదలైన తర్వాత సమయం","v.n":"గడిచిన అర్ధాయువులు","v.C":"ఇప్పటి స్థాయి","v.t10":"10 % కంటే తగ్గే సమయం",
  "t1":"{gl} రక్తంలోకి {hor} విడుదల చేస్తాయి; అది శరీరమంతా ప్రయాణిస్తుంది కానీ తన లక్ష్యంపైనే పనిచేస్తుంది: {tg}.",
  "t2":"{t} నిమిషాల తర్వాత {n} అర్ధాయువులు గడిచాయి: స్థాయి = {c0} % × (½)^{n} = {c} %.",
  "t3.exam":"పరీక్షకు ముందు అడ్రినలిన్ గుండె వేగాన్ని, శ్వాసను పెంచుతుంది: 'పోరాడు లేదా పారిపో' భావన. ఇది కొన్ని నిమిషాల్లోనే తగ్గిపోతుంది, కాబట్టి నెమ్మదిగా శ్వాస తీసుకుంటే మనసు శాంతిస్తుంది.",
  "t3.teen":"'ప్రధాన గ్రంథి' అయిన పీయూష గ్రంథి పెరుగుదల హార్మోన్‌ను విడతలవారీగా విడుదల చేస్తుంది, అన్నిటికంటే ఎక్కువగా గాఢ నిద్రలో. నిద్ర, ఆహారం, వ్యాయామం యుక్తవయస్కుల పెరుగుదలకు సహాయపడతాయి.",
  "t3.thyroid":"హార్మోన్లు తయారు చేయడానికి థైరాయిడ్‌కు అయోడిన్ కావాలి; శరీరం శక్తిని ఎంత వేగంగా వాడాలో ఈ హార్మోన్లే నిర్ణయిస్తాయి. అయోడిన్ తక్కువైతే థైరాయిడ్ ఉబ్బవచ్చు (గాయిటర్); అయోడిన్ ఉప్పు దీన్ని నివారిస్తుంది. థైరాక్సిన్ (T₄) సుమారు ఒక వారం ఉంటుంది.",
  "t3.sleep":"చీకటి పడగానే పీనియల్ గ్రంథి మెలటోనిన్‌ను విడుదల చేస్తుంది, దాంతో నిద్ర వస్తుంది. రాత్రి ఆలస్యంగా ప్రకాశవంతమైన తెరలు చూస్తే అది ఆలస్యమవుతుంది.",
  "t4":"అడగండి: హార్మోన్లు నాడీ సంకేతాల కంటే నెమ్మదిగా పనిచేసినా ఎక్కువసేపు ఎందుకు ఉంటాయి? (అవి రక్తంలో ప్రయాణించి, విచ్ఛిన్నమయ్యే వరకు ఉంటాయి: ఇక్కడ 10 % కంటే తగ్గడానికి సుమారు {d} నిమిషాలు.)",
  "c.set.exam":"పరీక్ష గది","c.set.teen":"ఆట స్థలం","c.set.thyroid":"వంటగది: అయోడిన్ ఉప్పు","c.set.sleep":"నిద్ర వేళ",
  "c.gl.pineal":"పీనియల్","c.gl.pit":"పీయూష","c.gl.thy":"థైరాయిడ్","c.gl.adr":"అధివృక్క","c.gl.pan":"క్లోమం","c.tg":"లక్ష్యం",
  "c.level":"ఇప్పటి స్థాయి {c} %","c.time":"సమయం (నిమిషాలు)","c.half":"గీతలు: ప్రతి {h} నిమి",
  "und.h":"అర్ధాయువు {v} నిమి","und.t":"సమయం {v} నిమి",
  "q1":"బోర్డుపై: {hor} గరిష్ఠ స్థాయి {c0} %, అర్ధాయువు {h} నిమిషాలు. {t} నిమిషాల తర్వాత స్థాయి ఎంత?",
  "s1a":"గడిచిన అర్ధాయువులు = {t} ÷ {h} = {n}",
  "a1":"గరిష్ఠ స్థాయిలో {c} %",
  "q2":"ఒక హార్మోన్ స్థాయి {c} %. దాని అర్ధాయువు {h} నిమిషాలు. {t} నిమిషాల తర్వాత స్థాయి ఎంత?",
  "s2a":"{t} ÷ {h} = {k} అర్ధాయువులు: {k} సార్లు సగం చేయండి",
  "a2":"{c} %",
  "q3":"అడ్రినలిన్ అర్ధాయువు సుమారు {h} నిమిషాలు. దాని స్థాయి గరిష్ఠంలో 1/{f} కు తగ్గడానికి ఎన్ని నిమిషాలు?",
  "s3a":"1/{f} = (½)^{k}, కాబట్టి {k} అర్ధాయువులు",
  "a3":"{t} నిమిషాలు",
  "q4":"ఒక నాడీ సంకేతం 1 m దారిలో {v} m/s వేగంతో వెళ్తుంది. రక్తం ద్వారా అదే చోటికి చేరడానికి హార్మోన్‌కు సుమారు {s} s పడుతుంది. నాడీ సంకేతం ఎన్ని రెట్లు వేగం?",
  "s4a":"నాడి సమయం = 1 m ÷ {v} m/s = {tn} s",
  "a4":"సుమారు {k} రెట్లు వేగం"
 },
 ta:{
  "sw.exam":"தேர்வுக்குச் சற்று முன், <b>அட்ரீனல் சுரப்பிகள்</b> (சிறுநீரகங்களின் மேல்) அட்ரினலினை வெளியிடுகின்றன: இதயம் வேகமாகத் துடிக்கிறது. அதன் அளவு உச்சமாக {c0} % வரை செல்கிறது.","sw.teen":"பதின்வயதினரிடம் <b>பிட்யூட்டரி சுரப்பி</b> (மூளைக்குக் கீழே) வளர்ச்சி ஹார்மோனை அனுப்புகிறது, அது எலும்புகளையும் தசைகளையும் வளரச் சொல்கிறது. அதன் அளவு உச்சமாக {c0} % வரை செல்கிறது.","sw.thyroid":"கழுத்தில் உள்ள <b>தைராய்டு சுரப்பி</b> அயோடினைக் கொண்டு (அயோடின் உப்பிலிருந்து) தைராய்டு ஹார்மோனை உருவாக்குகிறது, அது ஒவ்வொரு செல்லும் எவ்வளவு வேகமாக வேலை செய்ய வேண்டும் என்பதை அமைக்கிறது. அதன் அளவு உச்சமாக {c0} % வரை செல்கிறது.","sw.sleep":"தூங்கும் நேரத்தில் மூளையில் உள்ள <b>பீனியல் சுரப்பி</b> தூக்க ஹார்மோனான மெலடோனினை வெளியிடுகிறது. அதன் அளவு உச்சமாக {c0} % வரை செல்கிறது.","sw.idea":"<b>ஹார்மோன்</b> என்பது ஒரு வேதித் தூதுவர்: சுரப்பி அதை இரத்தத்தில் வெளியிடுகிறது, இரத்தம் அதை இலக்கு உறுப்புக்குக் கொண்டு செல்கிறது. பிறகு உடல் அதைச் சிதைக்கிறது; அளவு பாதியாகக் குறைய ஆகும் நேரமே <b>அரை ஆயுள்</b>.","sw.zero":"இன்னும் நேரம் கடக்கவில்லை (0 நிமிடம்), எனவே அளவு இன்னும் உச்சத்திலேயே உள்ளது: <b>{c0} %</b>.","sw.count1":"அரை ஆயுள் = {h} நிமிடம்{hh}. வெளியிட்ட பின் நேரம் = {t} நிமிடம்{th}. {t} ÷ {h} = <b>{n}</b> அரை ஆயுள்.","sw.countN":"அரை ஆயுள் = {h} நிமிடம்{hh}. வெளியிட்ட பின் நேரம் = {t} நிமிடம்{th}. {t} ÷ {h} = <b>{n}</b> அரை ஆயுள்கள்.","sw.chain":"ஒவ்வோர் அரை ஆயுளும் அளவைப் பாதியாக்குகிறது: {chain}. இப்போதைய அளவு: <b>{C} %</b>.","sw.halve":"பாதியாக்கிய தடவைகள்: {n}. {c0} % × ½ × ½ … ≈ <b>{C} %</b> இப்போது மீதம் உள்ளது.","sw.gone":"கிட்டத்தட்ட எல்லாம் போய்விட்டது.","sw.t10":"சுமார் {d} நிமிடம்{dh} கழித்து அது 10 % க்குக் கீழே இறங்குகிறது. மருத்துவர்கள் உண்மையான ஹார்மோன் அளவுகளை இரத்தப் பரிசோதனையால் பார்க்கிறார்கள்.","sw.try":"முயன்று பாருங்கள்: \"வெளியிட்ட பின் நேரம்\" நகர்த்தியை இழுங்கள்: சிவப்பு \"இப்போதைய அளவு\" குறைந்து, ஒவ்வொரு தங்கக் கோட்டிலும் பாதியாகிறது.",
  "dt1":"ஹைப்போதலாமஸ் (முன்மூளையின் அடிப்பகுதி) பிட்யூட்டரியைக் கட்டுப்படுத்தும் விடுவிப்பு, தடுப்பு ஹார்மோன்களைச் சுரக்கிறது. முன் பிட்யூட்டரி: வளர்ச்சி ஹார்மோன், புரோலாக்டின், தைராய்டு தூண்டும், அட்ரினோகார்டிகோட்ரோபிக், லூட்டினைசிங், நுண்குமிழ் தூண்டும் ஹார்மோன்கள்; பின் பிட்யூட்டரி ஹைப்போதலாமஸில் உருவான ஆக்சிடோசின், வாசோபிரசின் (ஏடிஎச்) ஐ வெளியிடுகிறது. பீனியல் சுரப்பி மெலடோனினைச் சுரக்கிறது; அது தூக்கம்–விழிப்பு தாளத்தைக் காக்கிறது.","dt2":"தைராய்டு: தைராக்சின் (T₄), T₃ வளர்சிதை வீதத்தை அமைக்கின்றன, அயோடின் தேவை; தைரோகால்சிடோனினும். பாராதைராய்டு: பாராதார்மோன் இரத்த Ca²⁺ ஐ உயர்த்துகிறது. தைமஸ்: தைமோசின்கள் T-லிம்போசைட்டுகள் முதிர உதவுகின்றன (வயதுடன் தைமஸ் சுருங்கும்). அட்ரினல் அகணி: அட்ரினலின், நார்அட்ரினலின் (போராடு அல்லது ஓடு); அட்ரினல் புறணி: கார்டிசால் (குளுக்கோகார்டிகாய்டு), ஆல்டோஸ்டீரோன் (மினரலோகார்டிகாய்டு).","dt3":"கணையத் திட்டுகள்: β-செல்கள் இன்சுலின் (இரத்த குளுக்கோஸைக் குறைக்கும்), α-செல்கள் குளுக்ககான் (உயர்த்தும்). விந்தகம்: டெஸ்டோஸ்டீரோன் போன்ற ஆண்ட்ரோஜன்கள் — ஆண் இரண்டாம் நிலைப் பால் பண்புகள், விந்தணு உற்பத்தி. அண்டகம்: ஈஸ்ட்ரோஜன் (பெண் பண்புகள், மாதவிடாய் சுழற்சி), புரோஜெஸ்டீரோன் (கர்ப்பத்தைத் தாங்கும்).","dt4":"சுரப்பிகள் அல்லாத உறுப்புகளிலிருந்தும் ஹார்மோன்கள்: இதய ஆரிக்கிள்கள் — ஏட்ரியல் நேட்ரியூரெடிக் காரணி (இரத்த அழுத்தம் குறைக்கும்); சிறுநீரகம் — எரித்ரோபாய்டின் (சிவப்பணு உற்பத்தி); உணவுப்பாதை — காஸ்ட்ரின் (இரைப்பைச் சாறு), செக்ரிட்டின் (கணையத்திலிருந்து பைகார்பனேட்), கோலிசிஸ்டோகைனின் (பித்தநீர், கணைய நொதிகள்), காஸ்ட்ரிக் இன்ஹிபிட்டரி பெப்டைடு (இரைப்பையை மெதுவாக்கும்).","dt5":"ஹார்மோன்கள் செயல்படும் விதம்: பெப்டைடு, அமீன் ஹார்மோன்கள் (இன்சுலின், அட்ரினலின், குளுக்ககான்) செல்லுக்குள் நுழையாது; சவ்வின் ஏற்பிகளுடன் இணைந்து இரண்டாம் தூதுவர்கள் (சுழல் ஏஎம்பி, Ca²⁺) மூலம் செயல்படும். ஸ்டீராய்டு ஹார்மோன்கள் (கார்டிசால், ஈஸ்ட்ரோஜன்), தைராக்சின் செல்லுக்குள் நுழைந்து உள் ஏற்பிகளுடன் இணைந்து மரபணுக்களை இயக்கும் அல்லது நிறுத்தும்.","dt6":"கோளாறுகள் (மருத்துவரை அணுகவும்): குழந்தைப் பருவத்தில் அதிக வளர்ச்சி ஹார்மோன் → அசுர வளர்ச்சி, குறைவு → பிட்யூட்டரி குள்ளத்தன்மை; பிறப்பிலிருந்து குறைந்த தைராக்சின் → கிரெட்டினிசம்; அயோடின் குறைவு → முன்கழுத்துக் கழலை; நீரிழிவு (இன்சுலின் பிரச்சினை); அடிசன் நோய் (அட்ரினல் புறணி குறைந்த கார்டிசால் சுரப்பது).","qz1":"{x} ஐ எந்தச் சுரப்பி சுரக்கிறது?","sz1":"சுரப்பி–ஹார்மோன் அட்டவணையை நினைவுகூருங்கள்: ஹைப்போதலாமஸ், பிட்யூட்டரி, பீனியல், தைராய்டு, பாராதைராய்டு, தைமஸ், அட்ரினல், கணையம், இனச்சுரப்பிகள்.","qz1.k0":"மெலடோனின்","qz1.a0":"பீனியல் சுரப்பி","qz1.k1":"தைராக்சின்","qz1.a1":"தைராய்டு சுரப்பி","qz1.k2":"பாராதார்மோன்","qz1.a2":"பாராதைராய்டு சுரப்பிகள்","qz1.k3":"தைமோசின்கள்","qz1.a3":"தைமஸ்","qz1.k4":"கார்டிசால், ஆல்டோஸ்டீரோன்","qz1.a4":"அட்ரினல் புறணி","qz1.k5":"வளர்ச்சி ஹார்மோன்","qz1.a5":"முன் பிட்யூட்டரி","qz1.k6":"டெஸ்டோஸ்டீரோன்","qz1.a6":"விந்தகம் (லீடிக் செல்கள்)","qz2":"{x} எங்கு உருவாகிறது, என்ன செய்கிறது?","sz2":"சில ஹார்மோன்கள் தனிச் சுரப்பிகளிலிருந்து அல்ல, இதயம், சிறுநீரகம், உணவுப்பாதையிலிருந்து வருகின்றன.","qz2.k0":"ஏட்ரியல் நேட்ரியூரெடிக் காரணி","qz2.a0":"இதய ஆரிக்கிள்கள்: குழாய்களை விரித்து இரத்த அழுத்தத்தைக் குறைக்கும்","qz2.k1":"எரித்ரோபாய்டின்","qz2.a1":"சிறுநீரகம்: எலும்பு மஜ்ஜை சிவப்பணுக்களை உருவாக்கச் செய்யும்","qz2.k2":"காஸ்ட்ரின்","qz2.a2":"இரைப்பை: இரைப்பைச் சுரப்பிகளைச் சுரக்கச் செய்யும்","qz2.k3":"செக்ரிட்டின்","qz2.a3":"சிறுகுடல்: கணையத்திலிருந்து நீர், பைகார்பனேட் வெளியிடச் செய்யும்","qz2.k4":"கோலிசிஸ்டோகைனின்","qz2.a4":"சிறுகுடல்: பித்தநீர், கணைய நொதிகளை வெளியிடச் செய்யும்","qz2.k5":"காஸ்ட்ரிக் இன்ஹிபிட்டரி பெப்டைடு","qz2.a5":"சிறுகுடல்: இரைப்பைச் சுரப்பையும் இயக்கத்தையும் மெதுவாக்கும்","qz3":"{x} செல் மேற்பரப்பில் (இரண்டாம் தூதுவர் மூலம்) செயல்படுகிறதா, செல்லுக்குள்ளா?","sz3":"நீரில் கரையும் பெப்டைடு, அமீன் ஹார்மோன்கள் வெளியே இருக்கும்; கொழுப்பில் கரையும் ஸ்டீராய்டுகள் சவ்வைக் கடக்கும்.","qz3.k0":"இன்சுலின்","qz3.a0":"மேற்பரப்பு ஏற்பி → இரண்டாம் தூதுவர்கள்","qz3.k1":"அட்ரினலின்","qz3.a1":"மேற்பரப்பு ஏற்பி → சுழல் ஏஎம்பி","qz3.k2":"கார்டிசால்","qz3.a2":"செல்லுக்குள் → மரபணுக்கள் மீது செயல்","qz3.k3":"ஈஸ்ட்ரோஜன்","qz3.a3":"செல்லுக்குள் → மரபணுக்கள் மீது செயல்","qz3.k4":"குளுக்ககான்","qz3.a4":"மேற்பரப்பு ஏற்பி → சுழல் ஏஎம்பி","qz4":"இது எந்தக் கோளாறு: {x}?","sz4":"சுரப்பியைக் கண்டறிந்து அது ஹார்மோனை அதிகமாகவா குறைவாகவா சுரக்கிறது என்று பாருங்கள்.","qz4.k0":"குழந்தைப் பருவத்தில் அதிக வளர்ச்சி ஹார்மோன்","qz4.a0":"அசுர வளர்ச்சி","qz4.k1":"குழந்தைப் பருவத்தில் குறைந்த வளர்ச்சி ஹார்மோன்","qz4.a1":"பிட்யூட்டரி குள்ளத்தன்மை","qz4.k2":"பிறப்பிலிருந்து குறைந்த தைராக்சின், மெதுவான வளர்ச்சி, கற்றல்","qz4.a2":"கிரெட்டினிசம்","qz4.k3":"அட்ரினல் புறணி குறைந்த கார்டிசால் சுரப்பது","qz4.a3":"அடிசன் நோய்","qz4.k4":"அயோடின் குறைவால் தைராய்டு வீங்குதல்","qz4.a4":"சாதாரண முன்கழுத்துக் கழலை",
  "name":"ஹார்மோன்களும் நாளமில்லாச் சுரப்பி மண்டலமும்",
  "fsub":"சுரப்பி ஹார்மோனை இரத்தத்தில் வெளியிடுகிறது; உடல் அதைச் சிதைக்கும்போது ஒவ்வொரு அரை ஆயுளிலும் (t½) அதன் அளவு பாதியாகிறது",
  "idea":"நாளமில்லாச் சுரப்பிகளுக்கு நாளங்கள் இல்லை: அவை வேதித் தூதுவர்களான ஹார்மோன்களை நேரடியாக இரத்தத்தில் வெளியிடுகின்றன. இரத்தம் அவற்றை உடல் முழுவதும் கொண்டு செல்கிறது, ஆனால் சரியான ஏற்பிகள் உள்ள இலக்கு உறுப்புகள் மட்டுமே பதில் அளிக்கின்றன.",
  "p.C0":"உச்ச அளவு","p.h":"அரை ஆயுள் (நிமிடங்கள்)","p.t":"வெளியிட்ட பின் நேரம் (நிமிடங்கள்)","u.min":"நிமி","u.h":"மணி",
  "ex.exam":"📝 தேர்வுக்கு முன் அட்ரினலின்","ex.teen":"🏀 பதின்பருவ வளர்ச்சி","ex.thyroid":"🧂 தைராய்டும் அயோடின் உப்பும்","ex.sleep":"🌙 தூக்க ஹார்மோன்",
  "h.exam":"அட்ரினலின்","h.teen":"வளர்ச்சி ஹார்மோன்","h.thyroid":"தைராய்டு ஹார்மோன் (T₃)","h.sleep":"மெலடோனின்",
  "g.exam":"அட்ரீனல் சுரப்பிகள்","g.teen":"பிட்யூட்டரி சுரப்பி","g.thyroid":"தைராய்டு சுரப்பி","g.sleep":"பீனியல் சுரப்பி",
  "tg.exam":"இதயம், நுரையீரல், தசைகள்","tg.teen":"எலும்புகள், தசைகள்","tg.thyroid":"ஏறக்குறைய ஒவ்வொரு செல்லும்","tg.sleep":"மூளையின் உயிர்க் கடிகாரம்",
  "v.hor":"ஹார்மோன்","v.h":"அரை ஆயுள்","v.t":"வெளியிட்ட பின் நேரம்","v.n":"கடந்த அரை ஆயுள்கள்","v.C":"இப்போதைய அளவு","v.t10":"10 % க்குக் கீழ் இறங்கும் நேரம்",
  "t1":"{gl} இரத்தத்தில் {hor} வெளியிடுகின்றன; அது உடல் முழுவதும் செல்கிறது, ஆனால் தன் இலக்கில் மட்டும் செயல்படுகிறது: {tg}.",
  "t2":"{t} நிமிடங்களுக்குப் பிறகு {n} அரை ஆயுள்கள் கடந்துவிட்டன: அளவு = {c0} % × (½)^{n} = {c} %.",
  "t3.exam":"தேர்வுக்கு முன் அட்ரினலின் இதயத் துடிப்பையும் மூச்சையும் வேகப்படுத்துகிறது: 'போராடு அல்லது ஓடு' உணர்வு. இது சில நிமிடங்களில் மறைந்துவிடும், அதனால் மெதுவாக மூச்சு விடுவது அமைதிப்படுத்தும்.",
  "t3.teen":"'தலைமைச் சுரப்பி' எனப்படும் பிட்யூட்டரி வளர்ச்சி ஹார்மோனை விட்டுவிட்டு வெளியிடுகிறது, ஆழ்ந்த தூக்கத்தில் மிக அதிகமாக. தூக்கம், உணவு, உடற்பயிற்சி பதின்பருவ வளர்ச்சிக்கு உதவுகின்றன.",
  "t3.thyroid":"ஹார்மோன்களை உருவாக்கத் தைராய்டுக்கு அயோடின் தேவை; உடல் ஆற்றலை எவ்வளவு வேகமாகப் பயன்படுத்துகிறது என்பதை இவை தீர்மானிக்கின்றன. அயோடின் குறைந்தால் தைராய்டு வீங்கலாம் (முன்கழுத்துக் கழலை); அயோடின் உப்பு இதைத் தடுக்கிறது. தைராக்சின் (T₄) சுமார் ஒரு வாரம் நீடிக்கிறது.",
  "t3.sleep":"இருட்டு பீனியல் சுரப்பிக்கு மெலடோனினை வெளியிடச் சொல்கிறது, அதனால் தூக்கம் வருகிறது. இரவில் தாமதமாகப் பிரகாசமான திரைகளைப் பார்த்தால் அது தள்ளிப்போகிறது.",
  "t4":"கேளுங்கள்: ஹார்மோன்கள் நரம்புச் சமிக்ஞைகளை விட மெதுவாகச் செயல்பட்டாலும் ஏன் நீண்ட நேரம் நீடிக்கின்றன? (அவை இரத்தத்தில் பயணித்து, சிதையும் வரை இருக்கின்றன: இங்கே 10 % க்குக் கீழ் இறங்க சுமார் {d} நிமிடங்கள்.)",
  "c.set.exam":"தேர்வு அறை","c.set.teen":"விளையாட்டு மைதானம்","c.set.thyroid":"சமையலறை: அயோடின் உப்பு","c.set.sleep":"தூங்கும் நேரம்",
  "c.gl.pineal":"பீனியல்","c.gl.pit":"பிட்யூட்டரி","c.gl.thy":"தைராய்டு","c.gl.adr":"அட்ரீனல்","c.gl.pan":"கணையம்","c.tg":"இலக்கு",
  "c.level":"இப்போதைய அளவு {c} %","c.time":"நேரம் (நிமிடங்கள்)","c.half":"கோடுகள்: ஒவ்வொரு {h} நிமி",
  "und.h":"அரை ஆயுள் {v} நிமி","und.t":"நேரம் {v} நிமி",
  "q1":"பலகையில்: {hor} உச்ச அளவு {c0} %, அரை ஆயுள் {h} நிமிடங்கள். {t} நிமிடங்களுக்குப் பிறகு அளவு என்ன?",
  "s1a":"கடந்த அரை ஆயுள்கள் = {t} ÷ {h} = {n}",
  "a1":"உச்ச அளவின் {c} %",
  "q2":"ஒரு ஹார்மோனின் அளவு {c} %. அதன் அரை ஆயுள் {h} நிமிடங்கள். {t} நிமிடங்களுக்குப் பிறகு அளவு என்ன?",
  "s2a":"{t} ÷ {h} = {k} அரை ஆயுள்கள்: {k} முறை பாதியாக்குங்கள்",
  "a2":"{c} %",
  "q3":"அட்ரினலினின் அரை ஆயுள் சுமார் {h} நிமிடங்கள். அதன் அளவு உச்சத்தின் 1/{f} ஆகக் குறைய எத்தனை நிமிடங்கள்?",
  "s3a":"1/{f} = (½)^{k}, எனவே {k} அரை ஆயுள்கள்",
  "a3":"{t} நிமிடங்கள்",
  "q4":"ஒரு நரம்புச் சமிக்ஞை 1 m பாதையில் {v} m/s வேகத்தில் செல்கிறது. இரத்தம் வழியாக அதே இடத்தை அடைய ஹார்மோனுக்கு சுமார் {s} s ஆகிறது. நரம்புச் சமிக்ஞை எத்தனை மடங்கு வேகம்?",
  "s4a":"நரம்பு நேரம் = 1 m ÷ {v} m/s = {tn} s",
  "a4":"சுமார் {k} மடங்கு வேகம்"
 },
 kn:{
  "sw.exam":"ಪರೀಕ್ಷೆಗೆ ಸ್ವಲ್ಪ ಮೊದಲು <b>ಅಡ್ರೀನಲ್ ಗ್ರಂಥಿಗಳು</b> (ಮೂತ್ರಪಿಂಡಗಳ ಮೇಲೆ) ಅಡ್ರಿನಲಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ: ಹೃದಯ ವೇಗವಾಗಿ ಬಡಿಯುತ್ತದೆ. ಅದರ ಮಟ್ಟ ಗರಿಷ್ಠ {c0} % ತಲುಪುತ್ತದೆ.","sw.teen":"ಹದಿಹರೆಯದವರಲ್ಲಿ <b>ಪಿಟ್ಯುಟರಿ ಗ್ರಂಥಿ</b> (ಮಿದುಳಿನ ಕೆಳಗೆ) ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್ ಕಳುಹಿಸುತ್ತದೆ, ಅದು ಮೂಳೆ ಮತ್ತು ಸ್ನಾಯುಗಳಿಗೆ ಬೆಳೆಯಲು ಹೇಳುತ್ತದೆ. ಅದರ ಮಟ್ಟ ಗರಿಷ್ಠ {c0} % ತಲುಪುತ್ತದೆ.","sw.thyroid":"ಕುತ್ತಿಗೆಯಲ್ಲಿರುವ <b>ಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿ</b> ಅಯೋಡಿನ್ ಬಳಸಿ (ಅಯೋಡಿನ್ ಉಪ್ಪಿನಿಂದ) ಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನ್ ತಯಾರಿಸುತ್ತದೆ, ಅದು ಪ್ರತಿ ಕೋಶ ಎಷ್ಟು ವೇಗವಾಗಿ ಕೆಲಸ ಮಾಡಬೇಕು ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ. ಅದರ ಮಟ್ಟ ಗರಿಷ್ಠ {c0} % ತಲುಪುತ್ತದೆ.","sw.sleep":"ಮಲಗುವ ಸಮಯದಲ್ಲಿ ಮಿದುಳಿನ <b>ಪೀನಿಯಲ್ ಗ್ರಂಥಿ</b> ನಿದ್ರೆಯ ಹಾರ್ಮೋನ್ ಆದ ಮೆಲಟೋನಿನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಅದರ ಮಟ್ಟ ಗರಿಷ್ಠ {c0} % ತಲುಪುತ್ತದೆ.","sw.idea":"<b>ಹಾರ್ಮೋನ್</b> ಒಂದು ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕ: ಗ್ರಂಥಿ ಅದನ್ನು ರಕ್ತಕ್ಕೆ ಬಿಡುತ್ತದೆ, ರಕ್ತ ಅದನ್ನು ಗುರಿ ಅಂಗಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ. ನಂತರ ದೇಹ ಅದನ್ನು ಒಡೆಯುತ್ತದೆ; ಮಟ್ಟ ಅರ್ಧವಾಗಲು ಬೇಕಾಗುವ ಸಮಯವೇ <b>ಅರ್ಧಾಯುಷ್ಯ</b>.","sw.zero":"ಇನ್ನೂ ಸಮಯ ಕಳೆದಿಲ್ಲ (0 ನಿಮಿಷ), ಆದ್ದರಿಂದ ಮಟ್ಟ ಇನ್ನೂ ಗರಿಷ್ಠದಲ್ಲೇ ಇದೆ: <b>{c0} %</b>.","sw.count1":"ಅರ್ಧಾಯುಷ್ಯ = {h} ನಿಮಿಷ{hh}. ಬಿಡುಗಡೆಯ ನಂತರದ ಸಮಯ = {t} ನಿಮಿಷ{th}. {t} ÷ {h} = <b>{n}</b> ಅರ್ಧಾಯುಷ್ಯ.","sw.countN":"ಅರ್ಧಾಯುಷ್ಯ = {h} ನಿಮಿಷ{hh}. ಬಿಡುಗಡೆಯ ನಂತರದ ಸಮಯ = {t} ನಿಮಿಷ{th}. {t} ÷ {h} = <b>{n}</b> ಅರ್ಧಾಯುಷ್ಯಗಳು.","sw.chain":"ಪ್ರತಿ ಅರ್ಧಾಯುಷ್ಯ ಮಟ್ಟವನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ: {chain}. ಈಗಿನ ಮಟ್ಟ: <b>{C} %</b>.","sw.halve":"ಅರ್ಧ ಮಾಡಿದ ಬಾರಿಗಳು: {n}. {c0} % × ½ × ½ … ≈ <b>{C} %</b> ಈಗ ಉಳಿದಿದೆ.","sw.gone":"ಬಹುತೇಕ ಎಲ್ಲವೂ ಹೋಗಿದೆ.","sw.t10":"ಸುಮಾರು {d} ನಿಮಿಷ{dh} ನಂತರ ಅದು 10 % ಗಿಂತ ಕೆಳಗಿಳಿಯುತ್ತದೆ. ವೈದ್ಯರು ನಿಜವಾದ ಹಾರ್ಮೋನ್ ಮಟ್ಟಗಳನ್ನು ರಕ್ತ ಪರೀಕ್ಷೆಯಿಂದ ನೋಡುತ್ತಾರೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಬಿಡುಗಡೆಯ ನಂತರದ ಸಮಯ\" ಸ್ಲೈಡರ್ ಎಳೆಯಿರಿ: ಕೆಂಪು \"ಈಗಿನ ಮಟ್ಟ\" ಇಳಿಯುತ್ತಾ, ಪ್ರತಿ ಚಿನ್ನದ ಗೆರೆಯಲ್ಲಿ ಅರ್ಧವಾಗುತ್ತದೆ.",
  "dt1":"ಹೈಪೋಥಲಾಮಸ್ (ಮುಮ್ಮಿದುಳಿನ ತಳ) ಪಿಟ್ಯುಟರಿಯನ್ನು ನಿಯಂತ್ರಿಸುವ ಬಿಡುಗಡೆ ಮತ್ತು ತಡೆ ಹಾರ್ಮೋನುಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಮುಂ ಪಿಟ್ಯುಟರಿ: ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನು, ಪ್ರೊಲ್ಯಾಕ್ಟಿನ್, ಥೈರಾಯ್ಡ್ ಪ್ರಚೋದಕ, ಅಡ್ರಿನೊಕಾರ್ಟಿಕೊಟ್ರೋಪಿಕ್, ಲ್ಯೂಟಿನೈಸಿಂಗ್, ಕೋಶಿಕಾ ಪ್ರಚೋದಕ ಹಾರ್ಮೋನುಗಳು; ಹಿಂ ಪಿಟ್ಯುಟರಿ ಹೈಪೋಥಲಾಮಸ್‌ನಲ್ಲಿ ತಯಾರಾದ ಆಕ್ಸಿಟೋಸಿನ್, ವ್ಯಾಸೋಪ್ರೆಸಿನ್ (ಎಡಿಎಚ್) ಬಿಡುತ್ತದೆ. ಪೀನಿಯಲ್ ಗ್ರಂಥಿ ಮೆಲಟೋನಿನ್ ಮಾಡುತ್ತದೆ; ಅದು ನಿದ್ರೆ–ಎಚ್ಚರದ ಲಯ ಕಾಯುತ್ತದೆ.","dt2":"ಥೈರಾಯ್ಡ್: ಥೈರಾಕ್ಸಿನ್ (T₄), T₃ ಚಯಾಪಚಯ ದರ ನಿರ್ಧರಿಸುತ್ತವೆ, ಅಯೋಡಿನ್ ಬೇಕು; ಥೈರೋಕ್ಯಾಲ್ಸಿಟೋನಿನ್ ಕೂಡ. ಪ್ಯಾರಾಥೈರಾಯ್ಡ್: ಪ್ಯಾರಾಥಾರ್ಮೋನ್ ರಕ್ತದ Ca²⁺ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಥೈಮಸ್: ಥೈಮೋಸಿನ್‌ಗಳು T-ಲಿಂಫೋಸೈಟ್‌ಗಳು ಪಕ್ವವಾಗಲು ನೆರವಾಗುತ್ತವೆ (ವಯಸ್ಸಿನೊಂದಿಗೆ ಥೈಮಸ್ ಕುಗ್ಗುತ್ತದೆ). ಅಡ್ರಿನಲ್ ಮಜ್ಜೆ: ಅಡ್ರಿನಲಿನ್, ನಾರ್‌ಅಡ್ರಿನಲಿನ್ (ಹೋರಾಡು ಅಥವಾ ಓಡು); ಅಡ್ರಿನಲ್ ತೊಗಟೆ: ಕಾರ್ಟಿಸೋಲ್ (ಗ್ಲೂಕೋಕಾರ್ಟಿಕಾಯ್ಡ್), ಆಲ್ಡೋಸ್ಟೆರೋನ್ (ಮಿನರಲೋಕಾರ್ಟಿಕಾಯ್ಡ್).","dt3":"ಮೇದೋಜೀರಕ ದ್ವೀಪಗಳು: β-ಕೋಶಗಳು ಇನ್ಸುಲಿನ್ (ರಕ್ತ ಗ್ಲೂಕೋಸ್ ಇಳಿಸುತ್ತದೆ), α-ಕೋಶಗಳು ಗ್ಲುಕಗಾನ್ (ಏರಿಸುತ್ತದೆ). ವೃಷಣ: ಟೆಸ್ಟೋಸ್ಟೆರೋನ್‌ನಂತಹ ಆಂಡ್ರೋಜೆನ್‌ಗಳು — ಗಂಡು ದ್ವಿತೀಯ ಲೈಂಗಿಕ ಲಕ್ಷಣಗಳು, ವೀರ್ಯಾಣು ಉತ್ಪಾದನೆ. ಅಂಡಾಶಯ: ಈಸ್ಟ್ರೋಜೆನ್ (ಹೆಣ್ಣು ಲಕ್ಷಣಗಳು, ಋತುಚಕ್ರ), ಪ್ರೊಜೆಸ್ಟೆರೋನ್ (ಗರ್ಭ ಕಾಪಾಡುತ್ತದೆ).","dt4":"ಗ್ರಂಥಿಗಳಲ್ಲದ ಅಂಗಗಳಿಂದಲೂ ಹಾರ್ಮೋನುಗಳು: ಹೃದಯದ ಹೃತ್ಕರ್ಣಗಳು — ಏಟ್ರಿಯಲ್ ನ್ಯಾಟ್ರಿಯೂರೆಟಿಕ್ ಅಂಶ (ರಕ್ತದೊತ್ತಡ ಇಳಿಸುತ್ತದೆ); ಮೂತ್ರಪಿಂಡ — ಎರಿಥ್ರೋಪಾಯಿಟಿನ್ (ಕೆಂಪು ರಕ್ತಕಣ ಉತ್ಪಾದನೆ); ಆಹಾರನಾಳ — ಗ್ಯಾಸ್ಟ್ರಿನ್ (ಜಠರ ರಸ), ಸೆಕ್ರೆಟಿನ್ (ಮೇದೋಜೀರಕದಿಂದ ಬೈಕಾರ್ಬೊನೇಟ್), ಕೊಲಿಸಿಸ್ಟೋಕೈನಿನ್ (ಪಿತ್ತರಸ, ಮೇದೋಜೀರಕ ಕಿಣ್ವಗಳು), ಗ್ಯಾಸ್ಟ್ರಿಕ್ ಇನ್‌ಹಿಬಿಟರಿ ಪೆಪ್ಟೈಡ್ (ಜಠರವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ).","dt5":"ಹಾರ್ಮೋನುಗಳು ಕೆಲಸ ಮಾಡುವ ಬಗೆ: ಪೆಪ್ಟೈಡ್, ಅಮೈನ್ ಹಾರ್ಮೋನುಗಳು (ಇನ್ಸುಲಿನ್, ಅಡ್ರಿನಲಿನ್, ಗ್ಲುಕಗಾನ್) ಕೋಶದೊಳಗೆ ಹೋಗುವುದಿಲ್ಲ; ಪೊರೆಯ ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟಿ ದ್ವಿತೀಯ ಸಂದೇಶವಾಹಕಗಳ (ಚಕ್ರೀಯ ಎಎಂಪಿ, Ca²⁺) ಮೂಲಕ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ಸ್ಟೀರಾಯ್ಡ್ ಹಾರ್ಮೋನುಗಳು (ಕಾರ್ಟಿಸೋಲ್, ಈಸ್ಟ್ರೋಜೆನ್), ಥೈರಾಕ್ಸಿನ್ ಕೋಶದೊಳಗೆ ಹೋಗಿ ಒಳಗಿನ ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟಿ ಜೀನುಗಳನ್ನು ಚಾಲೂ ಅಥವಾ ಬಂದ್ ಮಾಡುತ್ತವೆ.","dt6":"ಅಸ್ವಸ್ಥತೆಗಳು (ವೈದ್ಯರನ್ನು ಕಾಣಿ): ಬಾಲ್ಯದಲ್ಲಿ ಹೆಚ್ಚು ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನು → ದೈತ್ಯತೆ, ಕಡಿಮೆ → ಪಿಟ್ಯುಟರಿ ಕುಬ್ಜತೆ; ಹುಟ್ಟಿನಿಂದ ಕಡಿಮೆ ಥೈರಾಕ್ಸಿನ್ → ಕ್ರೆಟಿನಿಸಂ; ಅಯೋಡಿನ್ ಕೊರತೆ → ಗಳಗಂಡ; ಮಧುಮೇಹ (ಇನ್ಸುಲಿನ್ ಸಮಸ್ಯೆ); ಅಡಿಸನ್ ರೋಗ (ಅಡ್ರಿನಲ್ ತೊಗಟೆ ಕಡಿಮೆ ಕಾರ್ಟಿಸೋಲ್ ಮಾಡುವುದು).","qz1":"{x} ಅನ್ನು ಯಾವ ಗ್ರಂಥಿ ಮಾಡುತ್ತದೆ?","sz1":"ಗ್ರಂಥಿ–ಹಾರ್ಮೋನು ಕೋಷ್ಟಕ ನೆನಪಿಸಿಕೊಳ್ಳಿ: ಹೈಪೋಥಲಾಮಸ್, ಪಿಟ್ಯುಟರಿ, ಪೀನಿಯಲ್, ಥೈರಾಯ್ಡ್, ಪ್ಯಾರಾಥೈರಾಯ್ಡ್, ಥೈಮಸ್, ಅಡ್ರಿನಲ್, ಮೇದೋಜೀರಕ, ಜನನಗ್ರಂಥಿಗಳು.","qz1.k0":"ಮೆಲಟೋನಿನ್","qz1.a0":"ಪೀನಿಯಲ್ ಗ್ರಂಥಿ","qz1.k1":"ಥೈರಾಕ್ಸಿನ್","qz1.a1":"ಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿ","qz1.k2":"ಪ್ಯಾರಾಥಾರ್ಮೋನ್","qz1.a2":"ಪ್ಯಾರಾಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿಗಳು","qz1.k3":"ಥೈಮೋಸಿನ್‌ಗಳು","qz1.a3":"ಥೈಮಸ್","qz1.k4":"ಕಾರ್ಟಿಸೋಲ್, ಆಲ್ಡೋಸ್ಟೆರೋನ್","qz1.a4":"ಅಡ್ರಿನಲ್ ತೊಗಟೆ","qz1.k5":"ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನು","qz1.a5":"ಮುಂ ಪಿಟ್ಯುಟರಿ","qz1.k6":"ಟೆಸ್ಟೋಸ್ಟೆರೋನ್","qz1.a6":"ವೃಷಣ (ಲೈಡಿಗ್ ಕೋಶಗಳು)","qz2":"{x} ಎಲ್ಲಿ ತಯಾರಾಗುತ್ತದೆ, ಏನು ಮಾಡುತ್ತದೆ?","sz2":"ಕೆಲವು ಹಾರ್ಮೋನುಗಳು ಪ್ರತ್ಯೇಕ ಗ್ರಂಥಿಗಳಿಂದಲ್ಲ, ಹೃದಯ, ಮೂತ್ರಪಿಂಡ, ಆಹಾರನಾಳದಿಂದ ಬರುತ್ತವೆ.","qz2.k0":"ಏಟ್ರಿಯಲ್ ನ್ಯಾಟ್ರಿಯೂರೆಟಿಕ್ ಅಂಶ","qz2.a0":"ಹೃತ್ಕರ್ಣಗಳು: ನಾಳಗಳನ್ನು ಹಿಗ್ಗಿಸಿ ರಕ್ತದೊತ್ತಡ ಇಳಿಸುತ್ತದೆ","qz2.k1":"ಎರಿಥ್ರೋಪಾಯಿಟಿನ್","qz2.a1":"ಮೂತ್ರಪಿಂಡ: ಮೂಳೆ ಮಜ್ಜೆ ಕೆಂಪು ಕಣಗಳನ್ನು ಮಾಡುವಂತೆ ಮಾಡುತ್ತದೆ","qz2.k2":"ಗ್ಯಾಸ್ಟ್ರಿನ್","qz2.a2":"ಜಠರ: ಜಠರ ಗ್ರಂಥಿಗಳು ಸ್ರವಿಸುವಂತೆ ಮಾಡುತ್ತದೆ","qz2.k3":"ಸೆಕ್ರೆಟಿನ್","qz2.a3":"ಸಣ್ಣ ಕರುಳು: ಮೇದೋಜೀರಕದಿಂದ ನೀರು, ಬೈಕಾರ್ಬೊನೇಟ್ ಬಿಡುಗಡೆ","qz2.k4":"ಕೊಲಿಸಿಸ್ಟೋಕೈನಿನ್","qz2.a4":"ಸಣ್ಣ ಕರುಳು: ಪಿತ್ತರಸ, ಮೇದೋಜೀರಕ ಕಿಣ್ವಗಳ ಬಿಡುಗಡೆ","qz2.k5":"ಗ್ಯಾಸ್ಟ್ರಿಕ್ ಇನ್‌ಹಿಬಿಟರಿ ಪೆಪ್ಟೈಡ್","qz2.a5":"ಸಣ್ಣ ಕರುಳು: ಜಠರದ ಸ್ರಾವ, ಚಲನೆ ನಿಧಾನ","qz3":"{x} ಕೋಶದ ಮೇಲ್ಮೈಯಲ್ಲಿ (ದ್ವಿತೀಯ ಸಂದೇಶವಾಹಕದ ಮೂಲಕ) ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ, ಕೋಶದೊಳಗೇ?","sz3":"ನೀರಿನಲ್ಲಿ ಕರಗುವ ಪೆಪ್ಟೈಡ್, ಅಮೈನ್ ಹಾರ್ಮೋನುಗಳು ಹೊರಗೇ ಇರುತ್ತವೆ; ಕೊಬ್ಬಿನಲ್ಲಿ ಕರಗುವ ಸ್ಟೀರಾಯ್ಡ್‌ಗಳು ಪೊರೆ ದಾಟುತ್ತವೆ.","qz3.k0":"ಇನ್ಸುಲಿನ್","qz3.a0":"ಮೇಲ್ಮೈ ಗ್ರಾಹಕ → ದ್ವಿತೀಯ ಸಂದೇಶವಾಹಕಗಳು","qz3.k1":"ಅಡ್ರಿನಲಿನ್","qz3.a1":"ಮೇಲ್ಮೈ ಗ್ರಾಹಕ → ಚಕ್ರೀಯ ಎಎಂಪಿ","qz3.k2":"ಕಾರ್ಟಿಸೋಲ್","qz3.a2":"ಕೋಶದೊಳಗೆ → ಜೀನುಗಳ ಮೇಲೆ ಪರಿಣಾಮ","qz3.k3":"ಈಸ್ಟ್ರೋಜೆನ್","qz3.a3":"ಕೋಶದೊಳಗೆ → ಜೀನುಗಳ ಮೇಲೆ ಪರಿಣಾಮ","qz3.k4":"ಗ್ಲುಕಗಾನ್","qz3.a4":"ಮೇಲ್ಮೈ ಗ್ರಾಹಕ → ಚಕ್ರೀಯ ಎಎಂಪಿ","qz4":"ಇದು ಯಾವ ಅಸ್ವಸ್ಥತೆ: {x}?","sz4":"ಗ್ರಂಥಿಯನ್ನು ಗುರುತಿಸಿ, ಅದು ಹಾರ್ಮೋನನ್ನು ಹೆಚ್ಚು ಮಾಡುತ್ತಿದೆಯೇ ಕಡಿಮೆಯೇ ನೋಡಿ.","qz4.k0":"ಬಾಲ್ಯದಲ್ಲಿ ಹೆಚ್ಚು ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನು","qz4.a0":"ದೈತ್ಯತೆ","qz4.k1":"ಬಾಲ್ಯದಲ್ಲಿ ಕಡಿಮೆ ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನು","qz4.a1":"ಪಿಟ್ಯುಟರಿ ಕುಬ್ಜತೆ","qz4.k2":"ಹುಟ್ಟಿನಿಂದ ಕಡಿಮೆ ಥೈರಾಕ್ಸಿನ್, ನಿಧಾನ ಬೆಳವಣಿಗೆ, ಕಲಿಕೆ","qz4.a2":"ಕ್ರೆಟಿನಿಸಂ","qz4.k3":"ಅಡ್ರಿನಲ್ ತೊಗಟೆ ಕಡಿಮೆ ಕಾರ್ಟಿಸೋಲ್ ಮಾಡುವುದು","qz4.a3":"ಅಡಿಸನ್ ರೋಗ","qz4.k4":"ಅಯೋಡಿನ್ ಕೊರತೆಯಿಂದ ಥೈರಾಯ್ಡ್ ಊದುವುದು","qz4.a4":"ಸರಳ ಗಳಗಂಡ",
  "name":"ಹಾರ್ಮೋನುಗಳು ಮತ್ತು ನಿರ್ನಾಳ ಗ್ರಂಥಿ ವ್ಯವಸ್ಥೆ",
  "fsub":"ಗ್ರಂಥಿ ಹಾರ್ಮೋನನ್ನು ರಕ್ತಕ್ಕೆ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ದೇಹ ಅದನ್ನು ವಿಭಜಿಸುತ್ತಿದ್ದಂತೆ ಪ್ರತಿ ಅರ್ಧಾಯುಷ್ಯದಲ್ಲಿ (t½) ಅದರ ಮಟ್ಟ ಅರ್ಧವಾಗುತ್ತದೆ",
  "idea":"ನಿರ್ನಾಳ ಗ್ರಂಥಿಗಳಿಗೆ ನಾಳಗಳಿಲ್ಲ: ಅವು ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳಾದ ಹಾರ್ಮೋನುಗಳನ್ನು ನೇರವಾಗಿ ರಕ್ತಕ್ಕೆ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ. ರಕ್ತ ಅವನ್ನು ದೇಹದಾದ್ಯಂತ ಒಯ್ಯುತ್ತದೆ, ಆದರೆ ಸರಿಯಾದ ಗ್ರಾಹಕಗಳಿರುವ ಗುರಿ ಅಂಗಗಳು ಮಾತ್ರ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ.",
  "p.C0":"ಗರಿಷ್ಠ ಮಟ್ಟ","p.h":"ಅರ್ಧಾಯುಷ್ಯ (ನಿಮಿಷಗಳು)","p.t":"ಬಿಡುಗಡೆಯ ನಂತರದ ಸಮಯ (ನಿಮಿಷಗಳು)","u.min":"ನಿಮಿ","u.h":"ಗಂ",
  "ex.exam":"📝 ಪರೀಕ್ಷೆಗೆ ಮೊದಲು ಅಡ್ರಿನಲಿನ್","ex.teen":"🏀 ಹದಿಹರೆಯದ ಬೆಳವಣಿಗೆ","ex.thyroid":"🧂 ಥೈರಾಯ್ಡ್ ಮತ್ತು ಅಯೋಡಿನ್ ಉಪ್ಪು","ex.sleep":"🌙 ನಿದ್ರೆಯ ಹಾರ್ಮೋನ್",
  "h.exam":"ಅಡ್ರಿನಲಿನ್","h.teen":"ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್","h.thyroid":"ಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನ್ (T₃)","h.sleep":"ಮೆಲಟೋನಿನ್",
  "g.exam":"ಅಡ್ರೀನಲ್ ಗ್ರಂಥಿಗಳು","g.teen":"ಪಿಟ್ಯುಟರಿ ಗ್ರಂಥಿ","g.thyroid":"ಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿ","g.sleep":"ಪೀನಿಯಲ್ ಗ್ರಂಥಿ",
  "tg.exam":"ಹೃದಯ, ಶ್ವಾಸಕೋಶ, ಸ್ನಾಯುಗಳು","tg.teen":"ಮೂಳೆಗಳು, ಸ್ನಾಯುಗಳು","tg.thyroid":"ಬಹುತೇಕ ಪ್ರತಿ ಕೋಶ","tg.sleep":"ಮಿದುಳಿನ ಜೈವಿಕ ಗಡಿಯಾರ",
  "v.hor":"ಹಾರ್ಮೋನ್","v.h":"ಅರ್ಧಾಯುಷ್ಯ","v.t":"ಬಿಡುಗಡೆಯ ನಂತರದ ಸಮಯ","v.n":"ಕಳೆದ ಅರ್ಧಾಯುಷ್ಯಗಳು","v.C":"ಈಗಿನ ಮಟ್ಟ","v.t10":"10 % ಗಿಂತ ಕೆಳಗಿಳಿಯುವ ಸಮಯ",
  "t1":"{gl} ರಕ್ತಕ್ಕೆ {hor} ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ; ಅದು ದೇಹದಾದ್ಯಂತ ಸಾಗುತ್ತದೆ ಆದರೆ ತನ್ನ ಗುರಿಯ ಮೇಲೆ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ: {tg}.",
  "t2":"{t} ನಿಮಿಷಗಳ ನಂತರ {n} ಅರ್ಧಾಯುಷ್ಯಗಳು ಕಳೆದಿವೆ: ಮಟ್ಟ = {c0} % × (½)^{n} = {c} %.",
  "t3.exam":"ಪರೀಕ್ಷೆಗೆ ಮೊದಲು ಅಡ್ರಿನಲಿನ್ ಹೃದಯ ಬಡಿತ ಮತ್ತು ಉಸಿರಾಟವನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ: 'ಹೋರಾಡು ಅಥವಾ ಓಡು' ಭಾವನೆ. ಇದು ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಮಾಯವಾಗುತ್ತದೆ, ಹಾಗಾಗಿ ನಿಧಾನವಾಗಿ ಉಸಿರಾಡಿದರೆ ಮನಸ್ಸು ಶಾಂತವಾಗುತ್ತದೆ.",
  "t3.teen":"'ಪ್ರಧಾನ ಗ್ರಂಥಿ' ಎನ್ನುವ ಪಿಟ್ಯುಟರಿ ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನನ್ನು ಆಗಾಗ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ, ಎಲ್ಲಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿ ಗಾಢ ನಿದ್ರೆಯಲ್ಲಿ. ನಿದ್ರೆ, ಆಹಾರ, ವ್ಯಾಯಾಮ ಹದಿಹರೆಯದವರ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "t3.thyroid":"ಹಾರ್ಮೋನುಗಳನ್ನು ತಯಾರಿಸಲು ಥೈರಾಯ್ಡ್‌ಗೆ ಅಯೋಡಿನ್ ಬೇಕು; ದೇಹ ಶಕ್ತಿಯನ್ನು ಎಷ್ಟು ವೇಗವಾಗಿ ಬಳಸಬೇಕು ಎಂಬುದನ್ನು ಇವು ನಿರ್ಧರಿಸುತ್ತವೆ. ಅಯೋಡಿನ್ ಕಡಿಮೆಯಾದರೆ ಥೈರಾಯ್ಡ್ ಊದಿಕೊಳ್ಳಬಹುದು (ಗಳಗಂಡ); ಅಯೋಡಿನ್ ಉಪ್ಪು ಇದನ್ನು ತಡೆಯುತ್ತದೆ. ಥೈರಾಕ್ಸಿನ್ (T₄) ಸುಮಾರು ಒಂದು ವಾರ ಇರುತ್ತದೆ.",
  "t3.sleep":"ಕತ್ತಲು ಪೀನಿಯಲ್ ಗ್ರಂಥಿಗೆ ಮೆಲಟೋನಿನ್ ಬಿಡುಗಡೆ ಮಾಡಲು ಸೂಚಿಸುತ್ತದೆ, ಅದರಿಂದ ನಿದ್ರೆ ಬರುತ್ತದೆ. ತಡರಾತ್ರಿ ಪ್ರಕಾಶಮಾನ ಪರದೆಗಳನ್ನು ನೋಡಿದರೆ ಅದು ತಡವಾಗುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಹಾರ್ಮೋನುಗಳು ನರ ಸಂಕೇತಗಳಿಗಿಂತ ನಿಧಾನವಾಗಿ ಕೆಲಸ ಮಾಡಿದರೂ ಹೆಚ್ಚು ಹೊತ್ತು ಏಕೆ ಇರುತ್ತವೆ? (ಅವು ರಕ್ತದಲ್ಲಿ ಸಾಗಿ, ವಿಭಜನೆಯಾಗುವವರೆಗೆ ಇರುತ್ತವೆ: ಇಲ್ಲಿ 10 % ಗಿಂತ ಕೆಳಗಿಳಿಯಲು ಸುಮಾರು {d} ನಿಮಿಷಗಳು.)",
  "c.set.exam":"ಪರೀಕ್ಷಾ ಕೊಠಡಿ","c.set.teen":"ಆಟದ ಮೈದಾನ","c.set.thyroid":"ಅಡುಗೆಮನೆ: ಅಯೋಡಿನ್ ಉಪ್ಪು","c.set.sleep":"ನಿದ್ರೆಯ ಸಮಯ",
  "c.gl.pineal":"ಪೀನಿಯಲ್","c.gl.pit":"ಪಿಟ್ಯುಟರಿ","c.gl.thy":"ಥೈರಾಯ್ಡ್","c.gl.adr":"ಅಡ್ರೀನಲ್","c.gl.pan":"ಮೇದೋಜೀರಕ","c.tg":"ಗುರಿ",
  "c.level":"ಈಗಿನ ಮಟ್ಟ {c} %","c.time":"ಸಮಯ (ನಿಮಿಷಗಳು)","c.half":"ಗೆರೆಗಳು: ಪ್ರತಿ {h} ನಿಮಿ",
  "und.h":"ಅರ್ಧಾಯುಷ್ಯ {v} ನಿಮಿ","und.t":"ಸಮಯ {v} ನಿಮಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {hor} ಗರಿಷ್ಠ ಮಟ್ಟ {c0} %, ಅರ್ಧಾಯುಷ್ಯ {h} ನಿಮಿಷಗಳು. {t} ನಿಮಿಷಗಳ ನಂತರ ಮಟ್ಟ ಎಷ್ಟು?",
  "s1a":"ಕಳೆದ ಅರ್ಧಾಯುಷ್ಯಗಳು = {t} ÷ {h} = {n}",
  "a1":"ಗರಿಷ್ಠ ಮಟ್ಟದ {c} %",
  "q2":"ಒಂದು ಹಾರ್ಮೋನಿನ ಮಟ್ಟ {c} %. ಅದರ ಅರ್ಧಾಯುಷ್ಯ {h} ನಿಮಿಷಗಳು. {t} ನಿಮಿಷಗಳ ನಂತರ ಮಟ್ಟ ಎಷ್ಟು?",
  "s2a":"{t} ÷ {h} = {k} ಅರ್ಧಾಯುಷ್ಯಗಳು: {k} ಬಾರಿ ಅರ್ಧ ಮಾಡಿ",
  "a2":"{c} %",
  "q3":"ಅಡ್ರಿನಲಿನ್‌ನ ಅರ್ಧಾಯುಷ್ಯ ಸುಮಾರು {h} ನಿಮಿಷಗಳು. ಅದರ ಮಟ್ಟ ಗರಿಷ್ಠದ 1/{f} ಕ್ಕೆ ಇಳಿಯಲು ಎಷ್ಟು ನಿಮಿಷಗಳು?",
  "s3a":"1/{f} = (½)^{k}, ಆದ್ದರಿಂದ {k} ಅರ್ಧಾಯುಷ್ಯಗಳು",
  "a3":"{t} ನಿಮಿಷಗಳು",
  "q4":"ಒಂದು ನರ ಸಂಕೇತ 1 m ದಾರಿಯಲ್ಲಿ {v} m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ರಕ್ತದ ಮೂಲಕ ಅದೇ ಸ್ಥಳ ತಲುಪಲು ಹಾರ್ಮೋನಿಗೆ ಸುಮಾರು {s} s ಬೇಕು. ನರ ಸಂಕೇತ ಎಷ್ಟು ಪಟ್ಟು ವೇಗ?",
  "s4a":"ನರದ ಸಮಯ = 1 m ÷ {v} m/s = {tn} s",
  "a4":"ಸುಮಾರು {k} ಪಟ್ಟು ವೇಗ"
 }
},
kw:{
  en:{law:["hormone","endocrine","gland","adrenaline","adrenal","thyroid","thyroxine","melatonin","growth hormone","pituitary","pineal"],
    ex:{exam:["exam","adrenaline","adrenal","stage fright"],teen:["growth hormone","teenager","teen","growing taller","puberty","pituitary","basketball"],thyroid:["thyroid","thyroxine","iodine","iodised","iodized","goitre","goiter"],sleep:["melatonin","sleep hormone","bedtime","pineal"]},
    param:{C0:["peak"],h:["half-life"],t:["time"]},
    endo:["endocrine","gland","adrenaline","adrenal","thyroid","thyroxine","melatonin","growth hormone","pituitary","pineal","sleep hormone"],
    halfw:["half-life","half life","halflife"],minw:["min"],hourw:["hour","hr"],dayw:["day"]},
  es:{law:["hormona","endocrin","glándula","adrenalina","suprarrenal","tiroides","tiroxina","melatonina","hormona del crecimiento","hipófisis","pineal"],
    ex:{exam:["examen","adrenalina","nervios"],teen:["hormona del crecimiento","adolescen","pubertad","baloncesto","crecer"],thyroid:["tiroides","tiroxina","yodo","yodada","bocio"],sleep:["melatonina","hormona del sueño","hora de dormir","pineal"]},
    param:{C0:["nivel máximo"],h:["semivida"],t:["tiempo"]},
    endo:["endocrin","glándula","adrenalina","suprarrenal","tiroides","tiroxina","melatonina","hormona del crecimiento","hipófisis","pineal","hormona del sueño"],
    halfw:["semivida","vida media"],minw:["min"],hourw:["hora"],dayw:["día","dia"]},
  hi:{law:["हार्मोन","अंतःस्रावी","ग्रंथि","एड्रिनलिन","अधिवृक्क","थायरॉइड","थायरॉक्सिन","अवटु","मेलाटोनिन","वृद्धि हार्मोन","पीयूष","पीनियल"],
    ex:{exam:["परीक्षा","एड्रिनलिन","अधिवृक्क"],teen:["वृद्धि हार्मोन","किशोर","लंबाई","पीयूष"],thyroid:["थायरॉइड","थायरॉक्सिन","आयोडीन","घेंघा","अवटु"],sleep:["मेलाटोनिन","नींद","पीनियल"]},
    param:{C0:["सबसे ऊँचा स्तर"],h:["अर्धायु"],t:["समय"]},
    endo:["अंतःस्रावी","ग्रंथि","एड्रिनलिन","अधिवृक्क","थायरॉइड","थायरॉक्सिन","मेलाटोनिन","वृद्धि हार्मोन","पीयूष","पीनियल","नींद का हार्मोन"],
    halfw:["अर्धायु","अर्ध आयु"],minw:["मिनट"],hourw:["घंट","घण्ट"],dayw:["दिन"]},
  te:{law:["హార్మోన్","అంతఃస్రావ","గ్రంథి","అడ్రినలిన్","అధివృక్క","థైరాయిడ్","థైరాక్సిన్","మెలటోనిన్","పెరుగుదల హార్మోన్","పీయూష","పిట్యూటరీ","పీనియల్"],
    ex:{exam:["పరీక్ష","అడ్రినలిన్","అధివృక్క"],teen:["పెరుగుదల హార్మోన్","యుక్తవయస్","కౌమార","పీయూష"],thyroid:["థైరాయిడ్","థైరాక్సిన్","అయోడిన్","గాయిటర్"],sleep:["మెలటోనిన్","నిద్ర","పీనియల్"]},
    param:{C0:["గరిష్ఠ స్థాయి"],h:["అర్ధాయువు"],t:["సమయం"]},
    endo:["అంతఃస్రావ","గ్రంథి","అడ్రినలిన్","అధివృక్క","థైరాయిడ్","థైరాక్సిన్","మెలటోనిన్","పెరుగుదల హార్మోన్","పీయూష","పిట్యూటరీ","పీనియల్","నిద్ర హార్మోన్"],
    halfw:["అర్ధాయు"],minw:["నిమిష","నిమి"],hourw:["గంట"],dayw:["రోజు","రోజుల"]},
  ta:{law:["ஹார்மோன்","நாளமில்லா","சுரப்பி","அட்ரினலின்","அட்ரீனல்","தைராய்டு","தைராக்சின்","மெலடோனின்","வளர்ச்சி ஹார்மோன்","பிட்யூட்டரி","பீனியல்"],
    ex:{exam:["தேர்வு","அட்ரினலின்","அட்ரீனல்"],teen:["வளர்ச்சி ஹார்மோன்","பதின்","பருவ வயது","பிட்யூட்டரி"],thyroid:["தைராய்டு","தைராக்சின்","அயோடின்","கழலை"],sleep:["மெலடோனின்","தூக்க","பீனியல்"]},
    param:{C0:["உச்ச அளவு"],h:["அரை ஆயுள்"],t:["நேரம்"]},
    endo:["நாளமில்லா","சுரப்பி","அட்ரினலின்","அட்ரீனல்","தைராய்டு","தைராக்சின்","மெலடோனின்","வளர்ச்சி ஹார்மோன்","பிட்யூட்டரி","பீனியல்","தூக்க ஹார்மோன்"],
    halfw:["அரை ஆயுள்","அரைஆயுள்"],minw:["நிமிட","நிமி"],hourw:["மணி"],dayw:["நாள்","நாட்கள்"]},
  kn:{law:["ಹಾರ್ಮೋನ್","ನಿರ್ನಾಳ","ಗ್ರಂಥಿ","ಅಡ್ರಿನಲಿನ್","ಅಡ್ರೀನಲ್","ಥೈರಾಯ್ಡ್","ಥೈರಾಕ್ಸಿನ್","ಮೆಲಟೋನಿನ್","ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್","ಪಿಟ್ಯುಟರಿ","ಪೀನಿಯಲ್"],
    ex:{exam:["ಪರೀಕ್ಷೆ","ಅಡ್ರಿನಲಿನ್","ಅಡ್ರೀನಲ್"],teen:["ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್","ಹದಿಹರೆಯ","ಪಿಟ್ಯುಟರಿ"],thyroid:["ಥೈರಾಯ್ಡ್","ಥೈರಾಕ್ಸಿನ್","ಅಯೋಡಿನ್","ಗಳಗಂಡ"],sleep:["ಮೆಲಟೋನಿನ್","ನಿದ್ರೆ","ಪೀನಿಯಲ್"]},
    param:{C0:["ಗರಿಷ್ಠ ಮಟ್ಟ"],t:["ಸಮಯ"]},
    endo:["ನಿರ್ನಾಳ","ಗ್ರಂಥಿ","ಅಡ್ರಿನಲಿನ್","ಅಡ್ರೀನಲ್","ಥೈರಾಯ್ಡ್","ಥೈರಾಕ್ಸಿನ್","ಮೆಲಟೋನಿನ್","ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್","ಪಿಟ್ಯುಟರಿ","ಪೀನಿಯಲ್","ನಿದ್ರೆಯ ಹಾರ್ಮೋನ್"],
    halfw:["ಅರ್ಧಾಯು"],minw:["ನಿಮಿಷ","ನಿಮಿ"],hourw:["ಗಂಟೆ"],dayw:["ದಿನ"]}
}
});
})(window.TB);
