// Monoclonal Antibodies (hybridoma production, pregnancy test strip as a schematic, diagnosis and research tags, targeted treatment,
// advantages and side effects; AQA 8461 4.3.2) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run
// teach-manifest.js. Safety: general biology; medical tests and treatments are a doctor's decision.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='antibodies', tx=TB.tr(ID);
const WJ='⁠', HCG='hC'+WJ+'G', LIM=25;
const MODES=['🐭 → 🧫','🤰 ▮▮','🔬 ✨','🎯 💊','⚖️ ±'], MK=['make','preg','diag','treat','pros'];
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), d=clamp(Math.round(+p.d||0),0,14), c=clamp(+p.c||0,0,500), cells=Math.pow(2,d), det=c>=LIM;
  return {m,mode:MK[m],d,c,cells,det,glow:clamp(c/200,0,1)}; }
// a Y-shaped antibody: stem at (x,y), arms pointing at angle a (radians, 0 = up)
function ab(c,x,y,s,a,col,tag){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle=col; c.lineWidth=4*s; c.lineCap='round'; c.beginPath(); c.moveTo(0,14*s); c.lineTo(0,0); c.lineTo(-9*s,-12*s); c.moveTo(0,0); c.lineTo(9*s,-12*s); c.stroke();
  if(tag){ c.fillStyle=tag; c.beginPath(); c.arc(0,18*s,5*s,0,7); c.fill(); } c.restore(); }
function cell(c,x,y,r,fill,edge){ c.fillStyle=fill; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); if(edge){ c.strokeStyle=edge; c.lineWidth=2.5; c.stroke(); } }
TB.topic({
id:ID, subj:'bio', ord:85, short:'Y + ◆ → Y◆',
hint:[],
route:[{re:'monoclonal|hybridoma|myeloma|pregnancy test (strip|kit|stick)|anticuerpos? monoclonal|hibridoma|एकक्लोनी|मोनोक्लोनल|संकर कोशिका|మోనోక్లోనల్|ఏకక్లోన|సంకర కణ|ஒற்றைப்படி|மோனோக்ளோனல்|கலப்பு செல்|ಏಕಕ್ಲೋನ|ಮೊನೊಕ್ಲೋನಲ್|ಸಂಕರ ಕೋಶ',kw:'mb',s:16}],
formula:'1 hybridoma → 2ᵈ identical cells · one antibody fits one antigen',
params:{ m:{l:'p.m',choice:MODES}, d:{l:'p.d',u:'',min:0,max:14,step:1}, c:{l:'p.c',u:'',min:0,max:500,step:5} },
examples:[
  {id:'mouse',set:{m:MODES[0],d:7,c:100}},
  {id:'preg',set:{m:MODES[1],d:7,c:100}},
  {id:'clinic',set:{m:MODES[2],d:5,c:60}},
  {id:'research',set:{m:MODES[2],d:10,c:200}},
  {id:'cancer',set:{m:MODES[3],d:8,c:150}},
  {id:'debate',set:{m:MODES[4],d:6,c:40}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.m'),tx('mode.'+r.mode)],[tx('v.clone',{d:r.d}),'2^'+r.d+' = '+fmt(r.cells)],[tx('p.c'),fmt(r.c)+' ('+tx('v.lim')+' '+LIM+')']];
  v.push([tx('v.res'),r.mode==='preg'?tx(r.det?'c.pos':'c.neg'):tx(r.det?'v.yes':'v.no')]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], m=r.mode, det=r.det, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={d:r.d,sup:String(r.d).split('').map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+x]).join(''),cells:fmt(r.cells),c:fmt(r.c),lim:LIM,hcg:'hCG'};
  out.push(S('ex_'+ex.id,v));
  out.push(S('idea'));
  out.push(r.d===0?S('day0'):S(r.d===1?'day1':'dayN',v));
  out.push(S(m==='preg'?(det?'pregPos':'pregNeg'):det?'det':'notDet',v)+(m==='treat'?' '+S('treat'):m==='pros'?' '+S('pros'):''));
  if(m==='preg'||m==='diag'||m==='treat') out.push(S(m==='preg'?'safePreg':'safeDoc'));
  out.push(S(det?'tryBelow':'tryAbove',v));
  return out; },
talk(p,r,ex){ const a={d:r.d,cells:fmt(r.cells),c:fmt(r.c),lim:LIM};
  return [tx('k.'+r.mode),tx('clone',a),tx(r.det?'samp.yes':'samp.no',a),tx('q.'+r.mode),tx('x.'+ex.id),tx('safe')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const md=r.mode, done=t>=999, u=done?1:(t%5)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+md),316,38,THEME.gold,15);
  // right: one antibody docking onto its antigen, plus the live numbers
  label(c,tx('c.fit'),788,38,THEME.gold,15);
  const k=done?1:clamp(0.5+0.5*Math.sin(t*1.5),0,1), ay=150-40*(1-k); c.fillStyle='#ef5350'; c.beginPath(); c.moveTo(788,96); c.lineTo(806,114); c.lineTo(788,132); c.lineTo(770,114); c.closePath(); c.fill();
  label(c,tx('c.antigen'),868,114,THEME.ink,12); ab(c,788,ay+30,2.2,0,'#42a5f5'); label(c,tx('c.antibody'),868,ay+40,THEME.ink,12);
  label(c,tx('c.clone',{d:r.d}),788,250,THEME.ink,14); label(c,fmt(r.cells)+' '+tx('c.cells'),788,280,THEME.gold,16);
  label(c,tx('p.c')+': '+fmt(r.c),788,330,THEME.ink,14); label(c,r.det?'✔ '+tx('c.seen'):'✖ '+tx('c.notseen'),788,362,r.det?THEME.good:THEME.force,14);
  if(md==='make'){
    const S=['c.s1','c.s2','c.s3','c.s4','c.s5'], st=done?4:Math.floor(u*5);
    // 1 mouse
    c.fillStyle='#bdbdbd'; c.beginPath(); c.ellipse(88,130,40,24,0,0,7); c.fill(); c.beginPath(); c.arc(124,116,12,0,7); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=3; c.beginPath(); c.moveTo(48,134); c.quadraticCurveTo(26,150,36,170); c.stroke();
    c.fillStyle='#ef5350'; c.beginPath(); c.moveTo(150,80); c.lineTo(160,90); c.lineTo(150,100); c.lineTo(140,90); c.closePath(); c.fill();
    // 2 lymphocyte + tumour cell
    cell(c,250,120,26,'#90caf9','#1e88e5'); ab(c,250,120,0.9,0,'#0d47a1'); label(c,tx('c.lymph'),250,166,THEME.ink,12);
    cell(c,330,120,26,'#ce93d8','#8e24aa'); label(c,tx('c.tumour'),330,166,THEME.ink,12);
    // 3 hybridoma
    cell(c,450,120,32,'#b39ddb','#5e35b1'); ab(c,450,120,1,0,'#0d47a1'); label(c,tx('c.hyb'),450,170,THEME.gold,13);
    TB.arrow(c,170,120,218,120,THEME.muted,null,3); TB.arrow(c,362,120,412,120,THEME.muted,null,3);
    // 4 clone grows: up to 64 dots shown, count label
    const shown=Math.min(64,r.cells); for(let i=0;i<shown;i++){ const x=60+(i%16)*20, y=226+Math.floor(i/16)*22; cell(c,x,y,8,'#b39ddb',null); }
    label(c,'× '+fmt(r.cells),420,250,THEME.gold,16);
    // 5 antibodies collected
    for(let i=0;i<8;i++){ const x=420+(i%4)*36, y=320+Math.floor(i/4)*34+(done?0:Math.sin(t*2+i)*3); ab(c,x,y,1,0,'#42a5f5'); }
    label(c,tx('c.pure'),476,400,THEME.ink,12);
    S.forEach((s,i)=>label(c,(i+1)+'. '+tx(s),150,322+i*20-(i>2?0:0),i<=st?THEME.ink:THEME.muted,11));
  } else if(md==='preg'){
    // the strip: sample pad, moving antibodies with blue beads, test line, control line
    const x0=40, y0=200, L=540; c.fillStyle='#fafafa'; rr(c,x0,y0,L,70,10); c.fill(); c.fillStyle='#ffe082'; c.fillRect(x0,y0,110,70);
    label(c,tx('c.sample'),x0+55,y0+92,THEME.ink,12); label(c,tx('c.mobile'),220,y0-22,THEME.ink,12); label(c,tx('c.test'),360,y0+92,THEME.ink,12); label(c,tx('c.control'),470,y0+92,THEME.ink,12);
    const tl=r.det?0.25+0.75*r.glow:0.06, show=done?1:clamp(u*1.6-0.4,0,1);
    c.fillStyle='rgba(30,136,229,'+(0.06+(tl-0.06)*show)+')'; c.fillRect(352,y0+6,16,58); c.fillStyle='rgba(30,136,229,'+(0.1+0.85*show)+')'; c.fillRect(462,y0+6,16,58);
    for(let i=0;i<10;i++){ const x=x0+20+((i*53+u*420)%480); ab(c,x,y0+36+((i%3)-1)*14,0.8,Math.PI/2,'#42a5f5','#1565c0'); }
    const nh=Math.round(clamp(r.c/25,0,12)); for(let i=0;i<nh;i++){ const x=x0+12+((i*37+u*300)%360); c.fillStyle='#ef5350'; c.beginPath(); c.arc(x,y0+18+(i%4)*12,4,0,7); c.fill(); }
    label(c,HCG+': '+fmt(r.c)+(r.det?' ≥ ':' < ')+LIM,200,120,THEME.ink,14);
    label(c,r.det?'▮ ▮ '+tx('c.pos'):'▯ ▮ '+tx('c.neg'),420,120,r.det?THEME.good:THEME.ink,15);
    label(c,tx('c.schem'),316,380,THEME.muted,12);
  } else if(md==='diag'){
    const res=ex.id==='research', n=Math.round(clamp(r.c/20,0,20));
    if(res){ for(let i=0;i<6;i++) cell(c,120+(i%3)*170,130+Math.floor(i/3)*150,60,'rgba(255,224,178,0.5)','#ffb74d'); }
    else { c.fillStyle='rgba(239,83,80,0.18)'; rr(c,60,80,500,280,20); c.fill(); for(let i=0;i<9;i++) cell(c,110+(i%5)*100,140+Math.floor(i/5)*140+Math.sin(t+i)*4,26,'#e57373',null); }
    for(let i=0;i<n;i++){ const x=90+((i*97)%440), y=110+((i*61)%230), bound=done||((u*20)>i), g=r.glow;
      c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); if(bound){ c.fillStyle='rgba(118,255,3,'+(0.25+0.6*g)+')'; c.beginPath(); c.arc(x,y,14,0,7); c.fill(); ab(c,x,y+18,0.8,0,'#42a5f5','#76ff03'); } }
    label(c,tx(res?'c.locate':'c.marker'),316,390,THEME.ink,13); label(c,tx('c.dye'),316,412,THEME.muted,12);
  } else if(md==='treat'){
    cell(c,200,220,90,'rgba(171,71,188,0.35)','#8e24aa'); label(c,tx('c.cancer'),200,330,THEME.ink,13);
    for(let i=0;i<8;i++){ const a=i*0.785, x=200+Math.cos(a)*90, y=220+Math.sin(a)*90; c.fillStyle='#ef5350'; c.beginPath(); c.arc(x,y,7,0,7); c.fill();
      const s=done?1:clamp(u*1.5-i*0.08,0,1), bx=x+Math.cos(a)*(26+80*(1-s)), by=y+Math.sin(a)*(26+80*(1-s)); ab(c,bx,by,1,a+Math.PI/2*3,'#42a5f5','#ffb300'); }
    cell(c,470,150,40,'rgba(129,199,132,0.35)','#43a047'); cell(c,480,300,40,'rgba(129,199,132,0.35)','#43a047'); label(c,tx('c.normal'),476,380,THEME.ink,13);
    label(c,'● '+tx('c.drug'),316,70,'#ffb300',13);
  } else {
    [['c.adv',140,THEME.good,['c.a1','c.a2','c.a3']],['c.dis',460,THEME.force,['c.d1','c.d2','c.d3']]].forEach(([h,x,col,items])=>{ label(c,tx(h),x,80,col,15);
      items.forEach((k2,i)=>{ const on=done||u*3>i; c.fillStyle=on?'rgba(255,255,255,0.12)':'rgba(255,255,255,0.04)'; rr(c,x-140,110+i*90,280,70,10); c.fill(); label(c,tx(k2),x,145+i*90,on?THEME.ink:THEME.muted,12); }); });
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.sum',{d:r.d,cells:fmt(r.cells),c:fmt(r.c),res:r.det?'✔':'✖'}),480,486,900);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:r.d,c:fmt(r.c),lim:LIM}),steps:['2^'+r.d+' = '+fmt(r.cells),fmt(r.c)+(r.det?' ≥ ':' < ')+LIM],ans:tx('a1',{cells:fmt(r.cells),res:tx(r.det?'v.yes':'v.no')})};
  const k2=pick(['both','ctrl','none','testonly']);
  const q2={q:tx('q2',{s:tx('l.'+k2)}),steps:[tx('s2a'),tx('s2b')],ans:tx('a2.'+k2)};
  const k3=pick(['lymph','tumour','hyb']);
  const q3={q:tx('q3',{s:tx('c.'+k3)}),steps:[tx('s3a'),tx('s3b')],ans:tx('a3.'+k3)};
  const n0=pick([1,10,100]), T=pick([12,24]), Hh=pick([48,72,96]), k=Hh/T, N=n0*Math.pow(2,k);
  const q4={q:tx('q4',{n:n0,t:T,h:Hh}),steps:[Hh+' ÷ '+T+' = '+k,n0+' × 2^'+k+' = '+fmt(N)],ans:tx('a4',{N:fmt(N)})};
  const k5=pick(['1','2','3','4','5','6']), isAdv=+k5<=3;
  const q5={q:tx('q5',{s:tx(isAdv?'c.a'+k5:'c.d'+(+k5-3))}),steps:[tx('s5a'),tx('s5b')],ans:tx(isAdv?'c.adv':'c.dis')};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=MK.findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.m) setP('m',MODES[md],tx('p.m')+' = '+tx('mode.'+MK[md]));
  const after=n=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
  nums.filter(n=>!n.kind).forEach(n=>{ const w=after(n).split(/\d/)[0].slice(0,30); if(has(w,KW.days)){ n.kind='used'; setP('d',n.v); } });
  const lv=nums.find(n=>!n.kind&&has(x.raw.slice(Math.max(0,n.at-30),n.at+30).toLowerCase(),KW.lev)); if(lv){ lv.kind='used'; setP('c',lv.v); } },
tests:[
  ["en","making monoclonal antibodies: mouse lymphocyte fused with a myeloma cell, hybridoma grown for 7 days","mouse",{"m":"🐭 → 🧫","d":7}],
  ["en","home pregnancy test strip with monoclonal antibodies, hCG level 80","preg",{"m":"🤰 ▮▮","c":80}],
  ["en","monoclonal antibodies to find a disease marker in a blood sample","clinic",{"m":"🔬 ✨"}],
  ["en","monoclonal antibodies with fluorescent dye to locate proteins in research","research",{"m":"🔬 ✨"}],
  ["en","monoclonal antibodies carrying a drug to cancer cells","cancer",{"m":"🎯 💊"}],
  ["en","advantages and side effects of monoclonal antibodies","debate",{"m":"⚖️ ±"}],
  ["es","prueba de embarazo con anticuerpos monoclonales, nivel de hormona 10","preg",{"m":"🤰 ▮▮","c":10}],
  ["es","anticuerpos monoclonales: hibridoma cultivado 5 días","mouse",{"m":"🐭 → 🧫","d":5}],
  ["hi","एकक्लोनी प्रतिरक्षी से कैंसर कोशिकाओं तक दवा","cancer",{"m":"🎯 💊"}],
  ["hi","गर्भावस्था परीक्षण पट्टी में एकक्लोनी प्रतिरक्षी","preg",{"m":"🤰 ▮▮"}],
  ["te","మోనోక్లోనల్ ప్రతిరక్షకాలు: సంకర కణం 6 రోజులు పెరిగింది","mouse",{"m":"🐭 → 🧫","d":6}],
  ["te","మోనోక్లోనల్ ప్రతిరక్షకాల లాభాలు, దుష్ప్రభావాలు","debate",{"m":"⚖️ ±"}],
  ["ta","ஒற்றைப்படி எதிர்ப்பான்கள்: இரத்த மாதிரியில் நோய்க் குறிப்பான்","clinic",{"m":"🔬 ✨"}],
  ["ta","கர்ப்ப சோதனைப் பட்டை, ஒற்றைப்படி எதிர்ப்பான்கள்","preg",{"m":"🤰 ▮▮"}],
  ["kn","ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯಗಳು ಪ್ರತಿದೀಪಕ ಬಣ್ಣದಿಂದ ಸಂಶೋಧನೆಯಲ್ಲಿ ಪ್ರೋಟೀನ್ ಪತ್ತೆ","research",{"m":"🔬 ✨"}],
  ["kn","ಗರ್ಭ ಪರೀಕ್ಷೆ ಪಟ್ಟಿ, ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯಗಳು","preg",{"m":"🤰 ▮▮"}]
],
i18n:{
 en:{
   "sw.ex_mouse":"In a lab, scientists make lots of one antibody.","sw.ex_preg":"A home pregnancy test strip checks for a hormone ({hcg}) that the body makes in early pregnancy.","sw.ex_clinic":"A hospital lab checks a blood sample for a disease marker.","sw.ex_research":"Scientists tag cells with glowing antibodies to see where a molecule is.","sw.ex_cancer":"At a hospital, antibodies carry a medicine straight to cancer cells.","sw.ex_debate":"A class debates the good points and the side effects of antibody medicines.","sw.idea":"An <b>antibody</b> is a Y-shaped protein. It fits one target (its <b>antigen</b>) like a key in a lock. <b>Monoclonal</b> means many identical copies, all made by one cell's family.","sw.day0":"One special cell (a <b>hybridoma</b>: an antibody cell joined to a fast-dividing cell) splits once a day. At day 0 there is just <b>1</b> cell.","sw.day1":"One special cell (a <b>hybridoma</b>: an antibody cell joined to a fast-dividing cell) splits once a day. After {d} day: 2{sup} = <b>{cells}</b> identical cells, all making the same antibody.","sw.dayN":"One special cell (a <b>hybridoma</b>: an antibody cell joined to a fast-dividing cell) splits once a day. After {d} days: 2{sup} = <b>{cells}</b> identical cells, all making the same antibody.","sw.pregPos":"The target level in the sample is {c}. The test can spot it from {lim} up: {c} ≥ {lim}, so <b>two lines</b> show (positive).","sw.pregNeg":"The target level in the sample is {c}. The test can spot it from {lim} up: {c} < {lim}, so <b>only one line</b> shows (negative).","sw.det":"The target level in the sample is {c}. The test can spot it from {lim} up: {c} ≥ {lim}, so it is <b>detected</b>.","sw.notDet":"The target level in the sample is {c}. The test can spot it from {lim} up: {c} < {lim}, so it is <b>too little to detect</b>.","sw.treat":"The antibody finds the cancer cells and brings the medicine to them.","sw.pros":"They help a lot, but some cause more side effects than expected.","sw.safePreg":"Home tests can be wrong; a doctor can confirm the result.","sw.safeDoc":"Tests and treatments like this are done and explained by doctors.","sw.tryBelow":"Try it: move the \"target level\" slider below {lim} and watch the result change.","sw.tryAbove":"Try it: move the \"target level\" slider above {lim} and watch the result change.",
  "name":"Monoclonal Antibodies",
  "fsub":"one type of lymphocyte is fused with a fast-dividing tumour cell to make a hybridoma; its clone makes huge amounts of one identical antibody that binds one specific antigen",
  "idea":"An antibody fits one antigen, like a key in a lock. A lymphocyte makes one kind of antibody but cannot divide in a lab; a tumour cell divides fast but makes no antibody. Fusing them makes a hybridoma cell that does both. Its clone makes lots of identical (monoclonal) antibodies. They are used in pregnancy tests, to diagnose disease, to find molecules in research and to carry treatments to cancer cells. They help a lot, but some cause more side effects than expected.",
  "p.m":"what to show","p.d":"days the clone grows","p.c":"target level in the sample",
  "mode.make":"making them (hybridoma)","mode.preg":"pregnancy test strip","mode.diag":"diagnosis and research","mode.treat":"treating cancer","mode.pros":"advantages and side effects",
  "ex.mouse":"🐭 Making monoclonal antibodies (lab)","ex.preg":"🤰 Home pregnancy test (pharmacy)","ex.clinic":"🩺 A disease marker in blood (hospital lab)","ex.research":"🔬 Glowing tags on cells (research)","ex.cancer":"🎯 Carrying a drug to cancer cells (hospital)","ex.debate":"⚖️ Advantages and side effects (class debate)",
  "v.clone":"cells after {d} days","v.lim":"test detects from","v.res":"result","v.yes":"detected","v.no":"too little to detect",
  "clone":"Starting from one hybridoma cell that divides about once a day, after {d} days the clone has 2^{d} = {cells} identical cells, all making the same antibody.",
  "samp.yes":"The sample level is {c}, at or above the test limit of {lim}: enough antibodies bind to show a line or a glow.","samp.no":"The sample level is {c}, below the test limit of {lim}: too few antibodies bind to see.",
  "k.make":"Steps: inject a mouse with the antigen; its lymphocytes make the antibody. Fuse a lymphocyte with a tumour (myeloma) cell to make a hybridoma. Clone it, then collect and purify the antibody.",
  "k.preg":"A pregnancy test finds the hormone hCG in urine. Antibodies with blue beads pick up hCG and move along the strip. At the test line, fixed antibodies catch the hCG: a blue line. The control line catches spare antibodies, showing the test worked.",
  "k.diag":"Antibodies can carry a coloured or glowing (fluorescent) dye. They stick only to their target, so the glow shows where a hormone, a germ or a cancer marker is, and how much there is.",
  "k.treat":"An antibody that fits a protein on cancer cells can carry a drug, a poison or a radioactive substance straight to them. Some just mark the cancer cell so the immune system attacks it. Normal cells are mostly left alone.",
  "k.pros":"Advantages: they bind only one target, so tests are accurate and treatments are aimed. Problems: they can cause more side effects than expected, and they are expensive to make.",
  "q.make":"Ask: why can't we just grow lymphocytes in a dish to make antibodies?",
  "q.preg":"Ask: if no control line appears, what should you conclude?",
  "q.diag":"Ask: why does each test need its own monoclonal antibody?",
  "q.treat":"Ask: why might this cause fewer side effects than ordinary chemotherapy?",
  "q.pros":"Ask: early trials showed unexpected side effects. How should doctors and scientists respond?",
  "x.mouse":"Monoclonal antibodies were first made in 1975 by César Milstein and Georges Köhler. Today many use human-like antibodies.",
  "x.preg":"A home test strip is a schematic of this idea; a doctor or pharmacist can confirm a result.",
  "x.clinic":"Labs use antibody tests to measure hormones and to find infections such as dengue quickly.",
  "x.research":"Scientists tag a protein with a glowing antibody to see where it sits inside a cell under the microscope.",
  "x.cancer":"Some breast cancers are treated with an antibody that blocks a growth signal on the cancer cells.",
  "x.debate":"New antibody medicines go through the same trial phases as any medicine before doctors can use them.",
  "safe":"This is general biology. Medical tests and treatments are a doctor's decision.",
  "c.fit":"antibody fits antigen","c.antigen":"antigen","c.antibody":"antibody","c.clone":"after {d} days:","c.cells":"cells","c.seen":"detected","c.notseen":"not detected",
  "c.s1":"inject mouse","c.s2":"lymphocyte + tumour cell","c.s3":"fuse: hybridoma","c.s4":"clone","c.s5":"collect, purify",
  "c.lymph":"lymphocyte","c.tumour":"tumour cell","c.hyb":"hybridoma","c.pure":"identical antibodies",
  "c.sample":"urine here","c.mobile":"antibodies + blue beads","c.test":"test line","c.control":"control line","c.pos":"pregnant","c.neg":"not pregnant","c.schem":"schematic, not to scale",
  "c.marker":"antibodies stick to the marker","c.locate":"tagged proteins in cells","c.dye":"glowing dye shows where",
  "c.cancer":"cancer cell","c.normal":"normal cells","c.drug":"drug carried by the antibody",
  "c.adv":"advantages","c.dis":"problems","c.a1":"bind only one target","c.a2":"treat only the cancer cells","c.a3":"fast, accurate tests","c.d1":"more side effects than expected","c.d2":"expensive to make","c.d3":"some cause allergic reactions",
  "c.sum":"clone after {d} days: {cells} cells · sample {c} {res}",
  "q1":"One hybridoma cell divides once a day. How many cells are there after {d} days? A test detects levels of {lim} or more. Is a level of {c} detected?",
  "a1":"{cells} cells; {res}",
  "q2":"A pregnancy test strip shows this: “{s}”. What does it mean?","s2a":"The control line must always appear, or the test did not work.","s2b":"The test line appears only when hCG is caught there.",
  "l.both":"a test line and a control line","l.ctrl":"only the control line","l.none":"no lines at all","l.testonly":"only the test line",
  "a2.both":"pregnant (hCG found)","a2.ctrl":"not pregnant (no hCG)","a2.none":"the test did not work: use a new one","a2.testonly":"the test did not work: use a new one",
  "q3":"What can a “{s}” do on its own?","s3a":"A lymphocyte makes one antibody but cannot divide in a lab.","s3b":"A tumour cell divides fast but makes no antibody; a hybridoma does both.",
  "a3.lymph":"make one antibody, but not divide","a3.tumour":"divide fast, but make no antibody","a3.hyb":"divide fast and make one antibody",
  "q4":"A culture starts with {n} hybridoma cells that double every {t} hours. How many are there after {h} hours?","a4":"{N} cells",
  "q5":"Advantage or problem of monoclonal antibodies? “{s}”","s5a":"Advantages come from binding one specific target.","s5b":"Problems include side effects and cost."
 },
 es:{
   "sw.ex_mouse":"En un laboratorio, los científicos fabrican mucha cantidad de un mismo anticuerpo.","sw.ex_preg":"Una tira casera de prueba de embarazo busca una hormona ({hcg}) que el cuerpo produce al inicio del embarazo.","sw.ex_clinic":"El laboratorio de un hospital busca en una muestra de sangre una señal de enfermedad.","sw.ex_research":"Los científicos marcan células con anticuerpos que brillan para ver dónde está una molécula.","sw.ex_cancer":"En un hospital, los anticuerpos llevan un medicamento directo a las células cancerosas.","sw.ex_debate":"Una clase debate lo bueno y los efectos secundarios de los medicamentos con anticuerpos.","sw.idea":"Un <b>anticuerpo</b> es una proteína con forma de Y. Encaja con un solo blanco (su <b>antígeno</b>) como una llave en su cerradura. <b>Monoclonal</b> significa muchas copias idénticas, todas hechas por la familia de una sola célula.","sw.day0":"Una célula especial (un <b>hibridoma</b>: una célula de anticuerpos unida a una célula que se divide rápido) se divide una vez al día. En el día 0 hay solo <b>1</b> célula.","sw.day1":"Una célula especial (un <b>hibridoma</b>: una célula de anticuerpos unida a una célula que se divide rápido) se divide una vez al día. Después de {d} día: 2{sup} = <b>{cells}</b> células idénticas, todas fabricando el mismo anticuerpo.","sw.dayN":"Una célula especial (un <b>hibridoma</b>: una célula de anticuerpos unida a una célula que se divide rápido) se divide una vez al día. Después de {d} días: 2{sup} = <b>{cells}</b> células idénticas, todas fabricando el mismo anticuerpo.","sw.pregPos":"El nivel de la sustancia en la muestra es {c}. La prueba la detecta desde {lim}: {c} ≥ {lim}, así que aparecen <b>dos líneas</b> (positivo).","sw.pregNeg":"El nivel de la sustancia en la muestra es {c}. La prueba la detecta desde {lim}: {c} < {lim}, así que aparece <b>solo una línea</b> (negativo).","sw.det":"El nivel de la sustancia en la muestra es {c}. La prueba la detecta desde {lim}: {c} ≥ {lim}, así que se <b>detecta</b>.","sw.notDet":"El nivel de la sustancia en la muestra es {c}. La prueba la detecta desde {lim}: {c} < {lim}, así que hay <b>demasiado poco para detectarla</b>.","sw.treat":"El anticuerpo encuentra las células cancerosas y les lleva el medicamento.","sw.pros":"Ayudan mucho, pero algunos causan más efectos secundarios de lo esperado.","sw.safePreg":"Las pruebas caseras pueden fallar; un médico puede confirmar el resultado.","sw.safeDoc":"Pruebas y tratamientos como este los hacen y explican los médicos.","sw.tryBelow":"Pruébalo: baja el control \"nivel de la sustancia\" por debajo de {lim} y mira cómo cambia el resultado.","sw.tryAbove":"Pruébalo: sube el control \"nivel de la sustancia\" por encima de {lim} y mira cómo cambia el resultado.",
  "name":"Anticuerpos monoclonales",
  "fsub":"un linfocito se fusiona con una célula tumoral que se divide rápido para formar un hibridoma; su clon fabrica grandes cantidades de un anticuerpo idéntico que se une a un antígeno concreto",
  "idea":"Un anticuerpo encaja con un solo antígeno, como una llave en su cerradura. Un linfocito fabrica un tipo de anticuerpo, pero no se divide en el laboratorio; una célula tumoral se divide rápido, pero no fabrica anticuerpos. Al fusionarlos se obtiene un hibridoma que hace las dos cosas. Su clon fabrica muchos anticuerpos idénticos (monoclonales). Se usan en pruebas de embarazo, para diagnosticar enfermedades, para localizar moléculas en investigación y para llevar tratamientos a células cancerosas. Ayudan mucho, pero algunos causan más efectos secundarios de lo esperado.",
  "p.m":"qué mostrar","p.d":"días de crecimiento del clon","p.c":"nivel de la sustancia en la muestra",
  "mode.make":"cómo se fabrican (hibridoma)","mode.preg":"tira de prueba de embarazo","mode.diag":"diagnóstico e investigación","mode.treat":"tratamiento del cáncer","mode.pros":"ventajas y efectos secundarios",
  "ex.mouse":"🐭 Fabricar anticuerpos monoclonales (laboratorio)","ex.preg":"🤰 Prueba de embarazo casera (farmacia)","ex.clinic":"🩺 Un marcador de enfermedad en sangre (laboratorio del hospital)","ex.research":"🔬 Marcas brillantes en células (investigación)","ex.cancer":"🎯 Llevar un fármaco a células cancerosas (hospital)","ex.debate":"⚖️ Ventajas y efectos secundarios (debate en clase)",
  "v.clone":"células tras {d} días","v.lim":"la prueba detecta desde","v.res":"resultado","v.yes":"detectado","v.no":"demasiado poco para detectarlo",
  "clone":"Partiendo de un hibridoma que se divide más o menos una vez al día, tras {d} días el clon tiene 2^{d} = {cells} células idénticas, todas con el mismo anticuerpo.",
  "samp.yes":"El nivel de la muestra es {c}, igual o mayor que el límite de {lim}: se unen bastantes anticuerpos para ver una línea o un brillo.","samp.no":"El nivel de la muestra es {c}, menor que el límite de {lim}: se unen muy pocos anticuerpos para verlo.",
  "k.make":"Pasos: se inyecta el antígeno a un ratón y sus linfocitos fabrican el anticuerpo. Un linfocito se fusiona con una célula tumoral (de mieloma) y forma un hibridoma. Se clona y luego se recoge y purifica el anticuerpo.",
  "k.preg":"La prueba de embarazo detecta la hormona hCG en la orina. Unos anticuerpos con bolitas azules atrapan la hCG y avanzan por la tira. En la línea de prueba, anticuerpos fijos atrapan la hCG: aparece una línea azul. La línea de control atrapa los anticuerpos sobrantes y muestra que la prueba funcionó.",
  "k.diag":"Los anticuerpos pueden llevar un tinte de color o brillante (fluorescente). Solo se pegan a su objetivo, así que el brillo muestra dónde hay una hormona, un microbio o un marcador de cáncer, y cuánto hay.",
  "k.treat":"Un anticuerpo que encaja con una proteína de las células cancerosas puede llevarles directamente un fármaco, un veneno o una sustancia radiactiva. Otros solo marcan la célula para que el sistema inmunitario la ataque. Las células normales casi no se tocan.",
  "k.pros":"Ventajas: se unen a un solo objetivo, así que las pruebas son precisas y los tratamientos van dirigidos. Problemas: pueden causar más efectos secundarios de lo esperado y su fabricación es cara.",
  "q.make":"Pregunta: ¿por qué no basta con cultivar linfocitos en una placa para obtener anticuerpos?",
  "q.preg":"Pregunta: si no aparece la línea de control, ¿qué hay que concluir?",
  "q.diag":"Pregunta: ¿por qué cada prueba necesita su propio anticuerpo monoclonal?",
  "q.treat":"Pregunta: ¿por qué podría causar menos efectos secundarios que la quimioterapia común?",
  "q.pros":"Pregunta: los primeros ensayos mostraron efectos secundarios inesperados. ¿Cómo deberían responder médicos y científicos?",
  "x.mouse":"Los anticuerpos monoclonales se fabricaron por primera vez en 1975, gracias a César Milstein y Georges Köhler. Hoy muchos son de tipo humano.",
  "x.preg":"Una tira casera es un esquema de esta idea; un médico o un farmacéutico puede confirmar el resultado.",
  "x.clinic":"Los laboratorios usan pruebas con anticuerpos para medir hormonas y detectar rápido infecciones como el dengue.",
  "x.research":"Los científicos marcan una proteína con un anticuerpo brillante para ver al microscopio dónde está dentro de la célula.",
  "x.cancer":"Algunos cánceres de mama se tratan con un anticuerpo que bloquea una señal de crecimiento de las células cancerosas.",
  "x.debate":"Los nuevos medicamentos con anticuerpos pasan por las mismas fases de ensayo que cualquier medicamento antes de usarse.",
  "safe":"Esto es biología general. Las pruebas y los tratamientos médicos los decide un médico.",
  "c.fit":"el anticuerpo encaja con el antígeno","c.antigen":"antígeno","c.antibody":"anticuerpo","c.clone":"tras {d} días:","c.cells":"células","c.seen":"detectado","c.notseen":"no detectado",
  "c.s1":"inyectar al ratón","c.s2":"linfocito + célula tumoral","c.s3":"fusionar: hibridoma","c.s4":"clonar","c.s5":"recoger, purificar",
  "c.lymph":"linfocito","c.tumour":"célula tumoral","c.hyb":"hibridoma","c.pure":"anticuerpos idénticos",
  "c.sample":"orina aquí","c.mobile":"anticuerpos + bolitas azules","c.test":"línea de prueba","c.control":"línea de control","c.pos":"embarazo","c.neg":"sin embarazo","c.schem":"esquema, no a escala",
  "c.marker":"los anticuerpos se pegan al marcador","c.locate":"proteínas marcadas en células","c.dye":"el tinte brillante muestra dónde",
  "c.cancer":"célula cancerosa","c.normal":"células normales","c.drug":"fármaco que lleva el anticuerpo",
  "c.adv":"ventajas","c.dis":"problemas","c.a1":"se unen a un solo objetivo","c.a2":"tratan solo las células cancerosas","c.a3":"pruebas rápidas y precisas","c.d1":"más efectos secundarios de lo esperado","c.d2":"caros de fabricar","c.d3":"algunos causan alergias",
  "c.sum":"clon tras {d} días: {cells} células · muestra {c} {res}",
  "q1":"Un hibridoma se divide una vez al día. ¿Cuántas células hay tras {d} días? Una prueba detecta niveles de {lim} o más. ¿Se detecta un nivel de {c}?",
  "a1":"{cells} células; {res}",
  "q2":"Una tira de prueba de embarazo muestra esto: «{s}». ¿Qué significa?","s2a":"La línea de control debe aparecer siempre; si no, la prueba no funcionó.","s2b":"La línea de prueba solo aparece cuando allí se atrapa hCG.",
  "l.both":"una línea de prueba y una de control","l.ctrl":"solo la línea de control","l.none":"ninguna línea","l.testonly":"solo la línea de prueba",
  "a2.both":"embarazo (hay hCG)","a2.ctrl":"sin embarazo (no hay hCG)","a2.none":"la prueba no funcionó: usa otra","a2.testonly":"la prueba no funcionó: usa otra",
  "q3":"¿Qué puede hacer por sí sola una «{s}»?","s3a":"Un linfocito fabrica un anticuerpo, pero no se divide en el laboratorio.","s3b":"Una célula tumoral se divide rápido, pero no fabrica anticuerpos; un hibridoma hace las dos cosas.",
  "a3.lymph":"fabricar un anticuerpo, pero no dividirse","a3.tumour":"dividirse rápido, pero sin fabricar anticuerpos","a3.hyb":"dividirse rápido y fabricar un anticuerpo",
  "q4":"Un cultivo empieza con {n} hibridomas que se duplican cada {t} horas. ¿Cuántos hay tras {h} horas?","a4":"{N} células",
  "q5":"¿Ventaja o problema de los anticuerpos monoclonales? «{s}»","s5a":"Las ventajas vienen de unirse a un objetivo concreto.","s5b":"Los problemas incluyen efectos secundarios y coste."
 },
 hi:{
   "sw.ex_mouse":"प्रयोगशाला में वैज्ञानिक एक ही प्रतिरक्षी बहुत मात्रा में बनाते हैं।","sw.ex_preg":"घरेलू गर्भावस्था परीक्षण पट्टी एक हार्मोन ({hcg}) को खोजती है, जिसे शरीर गर्भावस्था की शुरुआत में बनाता है।","sw.ex_clinic":"अस्पताल की प्रयोगशाला रक्त के नमूने में किसी रोग का चिह्न खोजती है।","sw.ex_research":"वैज्ञानिक कोशिकाओं पर चमकने वाली प्रतिरक्षी लगाते हैं, ताकि दिखे कि कोई अणु कहाँ है।","sw.ex_cancer":"अस्पताल में प्रतिरक्षी दवा को सीधे कैंसर कोशिकाओं तक ले जाती हैं।","sw.ex_debate":"एक कक्षा प्रतिरक्षी दवाओं के अच्छे पहलुओं और दुष्प्रभावों पर बहस करती है।","sw.idea":"<b>प्रतिरक्षी</b> Y आकार का एक प्रोटीन है। यह एक ही लक्ष्य (अपने <b>प्रतिजन</b>) में वैसे फिट होती है जैसे ताले में चाबी। <b>एकक्लोनी</b> का अर्थ है बहुत सी एक जैसी प्रतियाँ, जो सब एक ही कोशिका के परिवार ने बनाई हैं।","sw.day0":"एक विशेष कोशिका (<b>संकर कोशिका</b>: प्रतिरक्षी बनाने वाली कोशिका, तेज़ी से विभाजित होने वाली कोशिका से जुड़ी) दिन में एक बार विभाजित होती है। दिन 0 पर केवल <b>1</b> कोशिका है।","sw.day1":"एक विशेष कोशिका (<b>संकर कोशिका</b>: प्रतिरक्षी बनाने वाली कोशिका, तेज़ी से विभाजित होने वाली कोशिका से जुड़ी) दिन में एक बार विभाजित होती है। {d} दिन बाद: 2{sup} = <b>{cells}</b> एक जैसी कोशिकाएँ, सभी एक ही प्रतिरक्षी बनाती हैं।","sw.dayN":"एक विशेष कोशिका (<b>संकर कोशिका</b>: प्रतिरक्षी बनाने वाली कोशिका, तेज़ी से विभाजित होने वाली कोशिका से जुड़ी) दिन में एक बार विभाजित होती है। {d} दिन बाद: 2{sup} = <b>{cells}</b> एक जैसी कोशिकाएँ, सभी एक ही प्रतिरक्षी बनाती हैं।","sw.pregPos":"नमूने में लक्ष्य का स्तर {c} है। परीक्षण इसे {lim} से ऊपर पहचान लेता है: {c} ≥ {lim}, इसलिए <b>दो रेखाएँ</b> दिखती हैं (धनात्मक)।","sw.pregNeg":"नमूने में लक्ष्य का स्तर {c} है। परीक्षण इसे {lim} से ऊपर पहचान लेता है: {c} < {lim}, इसलिए <b>केवल एक रेखा</b> दिखती है (ऋणात्मक)।","sw.det":"नमूने में लक्ष्य का स्तर {c} है। परीक्षण इसे {lim} से ऊपर पहचान लेता है: {c} ≥ {lim}, इसलिए यह <b>पहचाना गया</b>।","sw.notDet":"नमूने में लक्ष्य का स्तर {c} है। परीक्षण इसे {lim} से ऊपर पहचान लेता है: {c} < {lim}, इसलिए यह <b>पहचानने के लिए बहुत कम</b> है।","sw.treat":"प्रतिरक्षी कैंसर कोशिकाओं को ढूँढ़ती है और दवा उन तक पहुँचाती है।","sw.pros":"ये बहुत मदद करती हैं, पर कुछ से उम्मीद से ज़्यादा दुष्प्रभाव होते हैं।","sw.safePreg":"घरेलू परीक्षण गलत हो सकते हैं; डॉक्टर परिणाम की पुष्टि कर सकते हैं।","sw.safeDoc":"ऐसे परीक्षण और उपचार डॉक्टर करते और समझाते हैं।","sw.tryBelow":"करके देखो: \"नमूने में लक्ष्य का स्तर\" स्लाइडर को {lim} से नीचे ले जाओ और परिणाम बदलते देखो।","sw.tryAbove":"करके देखो: \"नमूने में लक्ष्य का स्तर\" स्लाइडर को {lim} से ऊपर ले जाओ और परिणाम बदलते देखो।",
  "name":"एकक्लोनी प्रतिरक्षी",
  "fsub":"एक लसीकाणु को तेज़ी से विभाजित होने वाली अर्बुद कोशिका से जोड़कर संकर कोशिका बनती है; उसका क्लोन एक ही प्रकार की प्रतिरक्षी बहुत मात्रा में बनाता है, जो एक विशेष प्रतिजन से जुड़ती है",
  "idea":"एक प्रतिरक्षी केवल एक प्रतिजन में फिट होती है, जैसे ताले में चाबी। लसीकाणु एक प्रकार की प्रतिरक्षी बनाता है पर प्रयोगशाला में विभाजित नहीं होता; अर्बुद कोशिका तेज़ी से विभाजित होती है पर प्रतिरक्षी नहीं बनाती। दोनों को जोड़ने से संकर कोशिका बनती है जो दोनों काम करती है। उसका क्लोन बहुत-सी एक जैसी (एकक्लोनी) प्रतिरक्षियाँ बनाता है। इनका उपयोग गर्भावस्था परीक्षण, रोग पहचानने, अनुसंधान में अणु खोजने और कैंसर कोशिकाओं तक उपचार पहुँचाने में होता है। ये बहुत उपयोगी हैं, पर कुछ अपेक्षा से अधिक दुष्प्रभाव देती हैं।",
  "p.m":"क्या दिखाएँ","p.d":"क्लोन बढ़ने के दिन","p.c":"नमूने में लक्ष्य का स्तर",
  "mode.make":"बनाना (संकर कोशिका)","mode.preg":"गर्भावस्था परीक्षण पट्टी","mode.diag":"निदान और अनुसंधान","mode.treat":"कैंसर का उपचार","mode.pros":"लाभ और दुष्प्रभाव",
  "ex.mouse":"🐭 एकक्लोनी प्रतिरक्षी बनाना (प्रयोगशाला)","ex.preg":"🤰 घर पर गर्भावस्था परीक्षण (दवा की दुकान)","ex.clinic":"🩺 रक्त में रोग का संकेतक (अस्पताल प्रयोगशाला)","ex.research":"🔬 कोशिकाओं पर चमकते चिह्न (अनुसंधान)","ex.cancer":"🎯 कैंसर कोशिकाओं तक दवा (अस्पताल)","ex.debate":"⚖️ लाभ और दुष्प्रभाव (कक्षा वाद-विवाद)",
  "v.clone":"{d} दिन बाद कोशिकाएँ","v.lim":"परीक्षण पहचानता है","v.res":"परिणाम","v.yes":"पहचाना गया","v.no":"पहचानने के लिए बहुत कम",
  "clone":"लगभग दिन में एक बार विभाजित होने वाली एक संकर कोशिका से शुरू करें, तो {d} दिन बाद क्लोन में 2^{d} = {cells} एक जैसी कोशिकाएँ होती हैं, सब एक ही प्रतिरक्षी बनाती हैं।",
  "samp.yes":"नमूने का स्तर {c} है, जो परीक्षण सीमा {lim} के बराबर या अधिक है: पर्याप्त प्रतिरक्षी जुड़ती हैं और रेखा या चमक दिखती है।","samp.no":"नमूने का स्तर {c} है, जो परीक्षण सीमा {lim} से कम है: बहुत कम प्रतिरक्षी जुड़ती हैं, कुछ नहीं दिखता।",
  "k.make":"चरण: चूहे में प्रतिजन का इंजेक्शन; उसके लसीकाणु प्रतिरक्षी बनाते हैं। एक लसीकाणु को अर्बुद (मायलोमा) कोशिका से जोड़कर संकर कोशिका बनाएँ। उसका क्लोन बनाएँ, फिर प्रतिरक्षी इकट्ठा करके शुद्ध करें।",
  "k.preg":"गर्भावस्था परीक्षण मूत्र में hC⁠G हार्मोन खोजता है। नीले मनकों वाली प्रतिरक्षियाँ hC⁠G को पकड़कर पट्टी पर आगे बढ़ती हैं। परीक्षण रेखा पर स्थिर प्रतिरक्षियाँ hC⁠G को पकड़ती हैं: नीली रेखा। नियंत्रण रेखा बची हुई प्रतिरक्षियों को पकड़ती है, जिससे पता चलता है कि परीक्षण ठीक चला।",
  "k.diag":"प्रतिरक्षियाँ रंगीन या चमकने वाला (प्रतिदीप्त) रंजक ले जा सकती हैं। वे केवल अपने लक्ष्य से चिपकती हैं, इसलिए चमक बताती है कि हार्मोन, रोगाणु या कैंसर संकेतक कहाँ और कितना है।",
  "k.treat":"कैंसर कोशिकाओं के प्रोटीन में फिट होने वाली प्रतिरक्षी दवा, विष या रेडियोधर्मी पदार्थ सीधे उन तक पहुँचा सकती है। कुछ केवल कैंसर कोशिका पर निशान लगाती हैं ताकि प्रतिरक्षा तंत्र उस पर हमला करे। सामान्य कोशिकाएँ लगभग बची रहती हैं।",
  "k.pros":"लाभ: ये केवल एक लक्ष्य से जुड़ती हैं, इसलिए परीक्षण सटीक और उपचार लक्षित होते हैं। समस्याएँ: अपेक्षा से अधिक दुष्प्रभाव हो सकते हैं, और इन्हें बनाना महँगा है।",
  "q.make":"पूछें: प्रतिरक्षी के लिए हम लसीकाणुओं को ही तश्तरी में क्यों नहीं उगा सकते?",
  "q.preg":"पूछें: नियंत्रण रेखा न दिखे तो क्या निष्कर्ष निकालें?",
  "q.diag":"पूछें: हर परीक्षण को अपनी अलग एकक्लोनी प्रतिरक्षी क्यों चाहिए?",
  "q.treat":"पूछें: इससे सामान्य कीमोथेरेपी से कम दुष्प्रभाव क्यों हो सकते हैं?",
  "q.pros":"पूछें: शुरुआती परीक्षणों में अनपेक्षित दुष्प्रभाव दिखे। डॉक्टरों और वैज्ञानिकों को क्या करना चाहिए?",
  "x.mouse":"एकक्लोनी प्रतिरक्षी पहली बार 1975 में सीज़र मिल्स्टीन और जॉर्ज कोहलर ने बनाईं। आज कई मानव-जैसी प्रतिरक्षियाँ उपयोग होती हैं।",
  "x.preg":"घरेलू परीक्षण पट्टी इस विचार का एक योजनाबद्ध रूप है; डॉक्टर या फार्मासिस्ट परिणाम की पुष्टि कर सकते हैं।",
  "x.clinic":"प्रयोगशालाएँ प्रतिरक्षी परीक्षणों से हार्मोन मापती हैं और डेंगू जैसे संक्रमण जल्दी पहचानती हैं।",
  "x.research":"वैज्ञानिक एक प्रोटीन पर चमकने वाली प्रतिरक्षी लगाकर सूक्ष्मदर्शी में देखते हैं कि वह कोशिका में कहाँ है।",
  "x.cancer":"स्तन कैंसर के कुछ प्रकारों का उपचार ऐसी प्रतिरक्षी से होता है जो कैंसर कोशिकाओं पर वृद्धि संकेत रोकती है।",
  "x.debate":"प्रतिरक्षी वाली नई दवाएँ भी डॉक्टरों के उपयोग से पहले हर दवा जैसे परीक्षण चरणों से गुज़रती हैं।",
  "safe":"यह सामान्य जीवविज्ञान है। चिकित्सा परीक्षण और उपचार डॉक्टर तय करते हैं।",
  "c.fit":"प्रतिरक्षी प्रतिजन में फिट","c.antigen":"प्रतिजन","c.antibody":"प्रतिरक्षी","c.clone":"{d} दिन बाद:","c.cells":"कोशिकाएँ","c.seen":"पहचाना गया","c.notseen":"नहीं पहचाना",
  "c.s1":"चूहे में इंजेक्शन","c.s2":"लसीकाणु + अर्बुद कोशिका","c.s3":"जोड़ें: संकर कोशिका","c.s4":"क्लोन","c.s5":"इकट्ठा, शुद्ध करें",
  "c.lymph":"लसीकाणु","c.tumour":"अर्बुद कोशिका","c.hyb":"संकर कोशिका","c.pure":"एक जैसी प्रतिरक्षियाँ",
  "c.sample":"यहाँ मूत्र","c.mobile":"प्रतिरक्षी + नीले मनके","c.test":"परीक्षण रेखा","c.control":"नियंत्रण रेखा","c.pos":"गर्भवती","c.neg":"गर्भवती नहीं","c.schem":"योजनाबद्ध, पैमाने पर नहीं",
  "c.marker":"प्रतिरक्षी संकेतक से चिपकती है","c.locate":"कोशिकाओं में चिह्नित प्रोटीन","c.dye":"चमकता रंजक स्थान दिखाता है",
  "c.cancer":"कैंसर कोशिका","c.normal":"सामान्य कोशिकाएँ","c.drug":"प्रतिरक्षी द्वारा ले जाई गई दवा",
  "c.adv":"लाभ","c.dis":"समस्याएँ","c.a1":"केवल एक लक्ष्य से जुड़ती हैं","c.a2":"केवल कैंसर कोशिकाओं का उपचार","c.a3":"तेज़, सटीक परीक्षण","c.d1":"अपेक्षा से अधिक दुष्प्रभाव","c.d2":"बनाना महँगा","c.d3":"कुछ से एलर्जी",
  "c.sum":"{d} दिन बाद क्लोन: {cells} कोशिकाएँ · नमूना {c} {res}",
  "q1":"एक संकर कोशिका दिन में एक बार विभाजित होती है। {d} दिन बाद कितनी कोशिकाएँ होंगी? परीक्षण {lim} या अधिक स्तर पहचानता है। क्या {c} स्तर पहचाना जाएगा?",
  "a1":"{cells} कोशिकाएँ; {res}",
  "q2":"गर्भावस्था परीक्षण पट्टी पर यह दिखा: “{s}”। इसका क्या अर्थ है?","s2a":"नियंत्रण रेखा हमेशा आनी चाहिए, नहीं तो परीक्षण ठीक नहीं चला।","s2b":"परीक्षण रेखा तभी आती है जब वहाँ hC⁠G पकड़ा जाए।",
  "l.both":"एक परीक्षण रेखा और एक नियंत्रण रेखा","l.ctrl":"केवल नियंत्रण रेखा","l.none":"कोई रेखा नहीं","l.testonly":"केवल परीक्षण रेखा",
  "a2.both":"गर्भवती (hC⁠G मिला)","a2.ctrl":"गर्भवती नहीं (hC⁠G नहीं)","a2.none":"परीक्षण ठीक नहीं चला: नई पट्टी लें","a2.testonly":"परीक्षण ठीक नहीं चला: नई पट्टी लें",
  "q3":"“{s}” अकेले क्या कर सकती है?","s3a":"लसीकाणु एक प्रतिरक्षी बनाता है, पर प्रयोगशाला में विभाजित नहीं होता।","s3b":"अर्बुद कोशिका तेज़ी से विभाजित होती है पर प्रतिरक्षी नहीं बनाती; संकर कोशिका दोनों करती है।",
  "a3.lymph":"एक प्रतिरक्षी बनाना, पर विभाजन नहीं","a3.tumour":"तेज़ी से विभाजन, पर प्रतिरक्षी नहीं","a3.hyb":"तेज़ी से विभाजन और एक प्रतिरक्षी बनाना",
  "q4":"एक संवर्धन {n} संकर कोशिकाओं से शुरू होता है, जो हर {t} घंटे में दोगुनी होती हैं। {h} घंटे बाद कितनी होंगी?","a4":"{N} कोशिकाएँ",
  "q5":"एकक्लोनी प्रतिरक्षी का लाभ या समस्या? “{s}”","s5a":"लाभ एक विशेष लक्ष्य से जुड़ने के कारण हैं।","s5b":"समस्याओं में दुष्प्रभाव और लागत शामिल हैं।"
 },
 te:{
   "sw.ex_mouse":"ప్రయోగశాలలో శాస్త్రవేత్తలు ఒకే ప్రతిరక్షకాన్ని చాలా ఎక్కువగా తయారు చేస్తారు.","sw.ex_preg":"ఇంటి గర్భ పరీక్ష పట్టీ ఒక హార్మోన్ ({hcg}) కోసం చూస్తుంది; గర్భం మొదట్లో శరీరం దీన్ని తయారు చేస్తుంది.","sw.ex_clinic":"ఆసుపత్రి ప్రయోగశాల ఒక రక్త నమూనాలో వ్యాధి గుర్తు కోసం చూస్తుంది.","sw.ex_research":"ఒక అణువు ఎక్కడ ఉందో చూడటానికి శాస్త్రవేత్తలు కణాలకు మెరిసే ప్రతిరక్షకాలను అంటిస్తారు.","sw.ex_cancer":"ఆసుపత్రిలో ప్రతిరక్షకాలు మందును నేరుగా క్యాన్సర్ కణాల దగ్గరికి తీసుకెళ్తాయి.","sw.ex_debate":"ఒక తరగతి ప్రతిరక్షక మందుల మంచి విషయాలు, దుష్ప్రభావాల గురించి చర్చిస్తుంది.","sw.idea":"<b>ప్రతిరక్షకం</b> Y ఆకారపు ప్రోటీన్. తాళంలో తాళం చెవిలా ఇది ఒకే లక్ష్యానికి (తన <b>ప్రతిజనకానికి</b>) సరిపోతుంది. <b>మోనోక్లోనల్</b> అంటే ఒకే కణ కుటుంబం తయారు చేసిన చాలా ఒకేలాంటి ప్రతులు.","sw.day0":"ఒక ప్రత్యేక కణం (<b>సంకర కణం</b>: ప్రతిరక్షకం తయారు చేసే కణం, వేగంగా విభజన చెందే కణంతో కలిపినది) రోజుకు ఒకసారి విభజన చెందుతుంది. రోజు 0 వద్ద <b>1</b> కణం మాత్రమే ఉంది.","sw.day1":"ఒక ప్రత్యేక కణం (<b>సంకర కణం</b>: ప్రతిరక్షకం తయారు చేసే కణం, వేగంగా విభజన చెందే కణంతో కలిపినది) రోజుకు ఒకసారి విభజన చెందుతుంది. {d} రోజు తర్వాత: 2{sup} = <b>{cells}</b> ఒకేలాంటి కణాలు, అన్నీ ఒకే ప్రతిరక్షకాన్ని తయారు చేస్తాయి.","sw.dayN":"ఒక ప్రత్యేక కణం (<b>సంకర కణం</b>: ప్రతిరక్షకం తయారు చేసే కణం, వేగంగా విభజన చెందే కణంతో కలిపినది) రోజుకు ఒకసారి విభజన చెందుతుంది. {d} రోజుల తర్వాత: 2{sup} = <b>{cells}</b> ఒకేలాంటి కణాలు, అన్నీ ఒకే ప్రతిరక్షకాన్ని తయారు చేస్తాయి.","sw.pregPos":"నమూనాలో లక్ష్య స్థాయి {c}. పరీక్ష {lim} నుంచి పైన దీన్ని గుర్తిస్తుంది: {c} ≥ {lim}, కాబట్టి <b>రెండు గీతలు</b> కనిపిస్తాయి (పాజిటివ్).","sw.pregNeg":"నమూనాలో లక్ష్య స్థాయి {c}. పరీక్ష {lim} నుంచి పైన దీన్ని గుర్తిస్తుంది: {c} < {lim}, కాబట్టి <b>ఒకే గీత</b> కనిపిస్తుంది (నెగెటివ్).","sw.det":"నమూనాలో లక్ష్య స్థాయి {c}. పరీక్ష {lim} నుంచి పైన దీన్ని గుర్తిస్తుంది: {c} ≥ {lim}, కాబట్టి ఇది <b>గుర్తించబడింది</b>.","sw.notDet":"నమూనాలో లక్ష్య స్థాయి {c}. పరీక్ష {lim} నుంచి పైన దీన్ని గుర్తిస్తుంది: {c} < {lim}, కాబట్టి ఇది <b>గుర్తించడానికి చాలా తక్కువ</b>.","sw.treat":"ప్రతిరక్షకం క్యాన్సర్ కణాలను వెతికి, మందును వాటి దగ్గరికి తీసుకెళ్తుంది.","sw.pros":"ఇవి చాలా సహాయపడతాయి, కానీ కొన్ని అనుకున్నదానికంటే ఎక్కువ దుష్ప్రభావాలు కలిగిస్తాయి.","sw.safePreg":"ఇంటి పరీక్షలు తప్పు కావచ్చు; వైద్యుడు ఫలితాన్ని నిర్ధారించగలరు.","sw.safeDoc":"ఇలాంటి పరీక్షలు, చికిత్సలు వైద్యులే చేసి వివరిస్తారు.","sw.tryBelow":"ప్రయత్నించు: \"నమూనాలో లక్ష్య స్థాయి\" స్లైడర్‌ను {lim} కంటే కిందికి జరిపి ఫలితం మారడం చూడు.","sw.tryAbove":"ప్రయత్నించు: \"నమూనాలో లక్ష్య స్థాయి\" స్లైడర్‌ను {lim} కంటే పైకి జరిపి ఫలితం మారడం చూడు.",
  "name":"మోనోక్లోనల్ ప్రతిరక్షకాలు",
  "fsub":"ఒక లింఫోసైట్‌ను వేగంగా విభజన చెందే కణితి కణంతో కలిపి సంకర కణం (హైబ్రిడోమా) తయారు చేస్తారు; దాని క్లోన్ ఒక నిర్దిష్ట ప్రతిజనకానికి అతుక్కునే ఒకే రకమైన ప్రతిరక్షకాన్ని భారీగా తయారు చేస్తుంది",
  "idea":"ఒక ప్రతిరక్షకం తాళంలో తాళం చెవిలా ఒకే ప్రతిజనకానికి సరిపోతుంది. లింఫోసైట్ ఒక రకమైన ప్రతిరక్షకాన్ని తయారు చేస్తుంది కానీ ప్రయోగశాలలో విభజన చెందదు; కణితి కణం వేగంగా విభజన చెందుతుంది కానీ ప్రతిరక్షకం తయారు చేయదు. రెండింటినీ కలిపితే రెండు పనులూ చేసే సంకర కణం వస్తుంది. దాని క్లోన్ ఒకేలాంటి (మోనోక్లోనల్) ప్రతిరక్షకాలను చాలా తయారు చేస్తుంది. వీటిని గర్భ పరీక్షలు, వ్యాధి నిర్ధారణ, పరిశోధనలో అణువులను గుర్తించడం, క్యాన్సర్ కణాలకు చికిత్స చేర్చడంలో వాడతారు. ఇవి చాలా ఉపయోగకరం, కానీ కొన్ని ఊహించిన దానికంటే ఎక్కువ దుష్ప్రభావాలు కలిగిస్తాయి.",
  "p.m":"ఏమి చూపాలి","p.d":"క్లోన్ పెరిగిన రోజులు","p.c":"నమూనాలో లక్ష్య స్థాయి",
  "mode.make":"తయారీ (సంకర కణం)","mode.preg":"గర్భ పరీక్ష పట్టీ","mode.diag":"నిర్ధారణ, పరిశోధన","mode.treat":"క్యాన్సర్ చికిత్స","mode.pros":"లాభాలు, దుష్ప్రభావాలు",
  "ex.mouse":"🐭 మోనోక్లోనల్ ప్రతిరక్షకాల తయారీ (ప్రయోగశాల)","ex.preg":"🤰 ఇంట్లో గర్భ పరీక్ష (మందుల దుకాణం)","ex.clinic":"🩺 రక్తంలో వ్యాధి సూచిక (ఆసుపత్రి ప్రయోగశాల)","ex.research":"🔬 కణాలపై మెరిసే గుర్తులు (పరిశోధన)","ex.cancer":"🎯 క్యాన్సర్ కణాలకు ఔషధం (ఆసుపత్రి)","ex.debate":"⚖️ లాభాలు, దుష్ప్రభావాలు (తరగతి చర్చ)",
  "v.clone":"{d} రోజుల తర్వాత కణాలు","v.lim":"పరీక్ష గుర్తించేది","v.res":"ఫలితం","v.yes":"గుర్తించబడింది","v.no":"గుర్తించడానికి చాలా తక్కువ",
  "clone":"రోజుకు సుమారు ఒకసారి విభజన చెందే ఒక సంకర కణంతో మొదలుపెడితే, {d} రోజుల తర్వాత క్లోన్‌లో 2^{d} = {cells} ఒకేలాంటి కణాలు ఉంటాయి; అన్నీ ఒకే ప్రతిరక్షకాన్ని తయారు చేస్తాయి.",
  "samp.yes":"నమూనా స్థాయి {c}, పరీక్ష పరిమితి {lim} కి సమానం లేదా ఎక్కువ: సరిపడా ప్రతిరక్షకాలు అతుక్కుని గీత లేదా మెరుపు కనిపిస్తుంది.","samp.no":"నమూనా స్థాయి {c}, పరీక్ష పరిమితి {lim} కంటే తక్కువ: చాలా తక్కువ ప్రతిరక్షకాలు అతుక్కుంటాయి, ఏమీ కనిపించదు.",
  "k.make":"దశలు: ఎలుకకు ప్రతిజనకం ఇంజెక్ట్ చేయాలి; దాని లింఫోసైట్‌లు ప్రతిరక్షకం తయారు చేస్తాయి. ఒక లింఫోసైట్‌ను కణితి (మైలోమా) కణంతో కలిపి సంకర కణం తయారు చేయాలి. దాన్ని క్లోన్ చేసి, ప్రతిరక్షకాన్ని సేకరించి శుద్ధి చేయాలి.",
  "k.preg":"గర్భ పరీక్ష మూత్రంలో hC⁠G హార్మోన్‌ను గుర్తిస్తుంది. నీలి పూసలున్న ప్రతిరక్షకాలు hC⁠G ని పట్టుకుని పట్టీపై ముందుకు కదులుతాయి. పరీక్ష గీత వద్ద స్థిర ప్రతిరక్షకాలు hC⁠G ని పట్టుకుంటాయి: నీలి గీత. నియంత్రణ గీత మిగిలిన ప్రతిరక్షకాలను పట్టుకుని పరీక్ష పనిచేసిందని చూపుతుంది.",
  "k.diag":"ప్రతిరక్షకాలు రంగు లేదా మెరిసే (ప్రతిదీప్త) రంజకాన్ని మోయగలవు. అవి తమ లక్ష్యానికే అతుక్కుంటాయి, కాబట్టి మెరుపు ఒక హార్మోన్, సూక్ష్మజీవి లేదా క్యాన్సర్ సూచిక ఎక్కడ, ఎంత ఉందో చూపుతుంది.",
  "k.treat":"క్యాన్సర్ కణాలపై ఉన్న ప్రోటీన్‌కు సరిపోయే ప్రతిరక్షకం ఔషధం, విషం లేదా రేడియోధార్మిక పదార్థాన్ని నేరుగా వాటికి చేర్చగలదు. కొన్ని క్యాన్సర్ కణాన్ని గుర్తు పెడతాయి, అప్పుడు రోగనిరోధక వ్యవస్థ దాడి చేస్తుంది. సాధారణ కణాలు దాదాపు సురక్షితం.",
  "k.pros":"లాభాలు: ఒకే లక్ష్యానికి అతుక్కుంటాయి, కాబట్టి పరీక్షలు ఖచ్చితం, చికిత్స లక్ష్యంగా ఉంటుంది. సమస్యలు: ఊహించిన దానికంటే ఎక్కువ దుష్ప్రభావాలు రావచ్చు, తయారీ ఖరీదైనది.",
  "q.make":"అడగండి: ప్రతిరక్షకాల కోసం లింఫోసైట్‌లనే పళ్లెంలో ఎందుకు పెంచలేం?",
  "q.preg":"అడగండి: నియంత్రణ గీత కనిపించకపోతే ఏమి నిర్ణయించాలి?",
  "q.diag":"అడగండి: ప్రతి పరీక్షకూ దాని సొంత మోనోక్లోనల్ ప్రతిరక్షకం ఎందుకు కావాలి?",
  "q.treat":"అడగండి: సాధారణ కీమోథెరపీ కంటే దీనిలో దుష్ప్రభావాలు ఎందుకు తక్కువగా ఉండవచ్చు?",
  "q.pros":"అడగండి: తొలి పరీక్షల్లో ఊహించని దుష్ప్రభావాలు కనిపించాయి. వైద్యులు, శాస్త్రవేత్తలు ఏమి చేయాలి?",
  "x.mouse":"మోనోక్లోనల్ ప్రతిరక్షకాలను మొదటిసారి 1975లో సీజర్ మిల్‌స్టీన్, జార్జెస్ కోహ్లర్ తయారు చేశారు. నేడు చాలావరకు మానవ తరహా ప్రతిరక్షకాలు వాడుతున్నారు.",
  "x.preg":"ఇంటి పరీక్ష పట్టీ ఈ ఆలోచనకు ఒక రేఖాచిత్ర రూపం; ఫలితాన్ని వైద్యుడు లేదా ఫార్మసిస్ట్ నిర్ధారించగలరు.",
  "x.clinic":"ప్రయోగశాలలు ప్రతిరక్షక పరీక్షలతో హార్మోన్లను కొలుస్తాయి, డెంగీ వంటి సంక్రమణలను త్వరగా గుర్తిస్తాయి.",
  "x.research":"శాస్త్రవేత్తలు ఒక ప్రోటీన్‌కు మెరిసే ప్రతిరక్షకాన్ని అతికించి, సూక్ష్మదర్శినిలో అది కణంలో ఎక్కడ ఉందో చూస్తారు.",
  "x.cancer":"కొన్ని రొమ్ము క్యాన్సర్లకు, క్యాన్సర్ కణాలపై పెరుగుదల సంకేతాన్ని అడ్డుకునే ప్రతిరక్షకంతో చికిత్స చేస్తారు.",
  "x.debate":"ప్రతిరక్షకాలతో చేసిన కొత్త ఔషధాలు కూడా వైద్యులు వాడే ముందు ఏ ఔషధానికైనా ఉండే పరీక్ష దశలన్నీ దాటాలి.",
  "safe":"ఇది సాధారణ జీవశాస్త్రం. వైద్య పరీక్షలు, చికిత్సలు వైద్యుడే నిర్ణయిస్తారు.",
  "c.fit":"ప్రతిరక్షకం ప్రతిజనకానికి సరిపోతుంది","c.antigen":"ప్రతిజనకం","c.antibody":"ప్రతిరక్షకం","c.clone":"{d} రోజుల తర్వాత:","c.cells":"కణాలు","c.seen":"గుర్తించబడింది","c.notseen":"గుర్తించబడలేదు",
  "c.s1":"ఎలుకకు ఇంజెక్షన్","c.s2":"లింఫోసైట్ + కణితి కణం","c.s3":"కలపడం: సంకర కణం","c.s4":"క్లోన్","c.s5":"సేకరణ, శుద్ధి",
  "c.lymph":"లింఫోసైట్","c.tumour":"కణితి కణం","c.hyb":"సంకర కణం","c.pure":"ఒకేలాంటి ప్రతిరక్షకాలు",
  "c.sample":"ఇక్కడ మూత్రం","c.mobile":"ప్రతిరక్షకాలు + నీలి పూసలు","c.test":"పరీక్ష గీత","c.control":"నియంత్రణ గీత","c.pos":"గర్భం ఉంది","c.neg":"గర్భం లేదు","c.schem":"రేఖాచిత్రం, కొలమానం కాదు",
  "c.marker":"ప్రతిరక్షకాలు సూచికకు అతుక్కుంటాయి","c.locate":"కణాల్లో గుర్తు పెట్టిన ప్రోటీన్లు","c.dye":"మెరిసే రంజకం స్థానం చూపుతుంది",
  "c.cancer":"క్యాన్సర్ కణం","c.normal":"సాధారణ కణాలు","c.drug":"ప్రతిరక్షకం మోసే ఔషధం",
  "c.adv":"లాభాలు","c.dis":"సమస్యలు","c.a1":"ఒకే లక్ష్యానికి అతుకుతాయి","c.a2":"క్యాన్సర్ కణాలకే చికిత్స","c.a3":"వేగమైన, ఖచ్చితమైన పరీక్షలు","c.d1":"ఊహించిన దానికంటే ఎక్కువ దుష్ప్రభావాలు","c.d2":"తయారీ ఖరీదు","c.d3":"కొన్నిటితో అలర్జీ",
  "c.sum":"{d} రోజుల తర్వాత క్లోన్: {cells} కణాలు · నమూనా {c} {res}",
  "q1":"ఒక సంకర కణం రోజుకు ఒకసారి విభజన చెందుతుంది. {d} రోజుల తర్వాత ఎన్ని కణాలు ఉంటాయి? పరీక్ష {lim} లేదా అంతకంటే ఎక్కువ స్థాయిని గుర్తిస్తుంది. {c} స్థాయి గుర్తించబడుతుందా?",
  "a1":"{cells} కణాలు; {res}",
  "q2":"గర్భ పరీక్ష పట్టీపై ఇలా కనిపించింది: “{s}”. దీని అర్థం ఏమిటి?","s2a":"నియంత్రణ గీత ఎప్పుడూ రావాలి; రాకపోతే పరీక్ష పనిచేయలేదు.","s2b":"అక్కడ hC⁠G పట్టుబడినప్పుడే పరీక్ష గీత వస్తుంది.",
  "l.both":"ఒక పరీక్ష గీత, ఒక నియంత్రణ గీత","l.ctrl":"నియంత్రణ గీత మాత్రమే","l.none":"ఏ గీతా లేదు","l.testonly":"పరీక్ష గీత మాత్రమే",
  "a2.both":"గర్భం ఉంది (hC⁠G దొరికింది)","a2.ctrl":"గర్భం లేదు (hC⁠G లేదు)","a2.none":"పరీక్ష పనిచేయలేదు: కొత్త పట్టీ వాడండి","a2.testonly":"పరీక్ష పనిచేయలేదు: కొత్త పట్టీ వాడండి",
  "q3":"“{s}” ఒంటరిగా ఏమి చేయగలదు?","s3a":"లింఫోసైట్ ఒక ప్రతిరక్షకాన్ని తయారు చేస్తుంది, కానీ ప్రయోగశాలలో విభజన చెందదు.","s3b":"కణితి కణం వేగంగా విభజన చెందుతుంది కానీ ప్రతిరక్షకం తయారు చేయదు; సంకర కణం రెండూ చేస్తుంది.",
  "a3.lymph":"ఒక ప్రతిరక్షకం తయారీ, కానీ విభజన లేదు","a3.tumour":"వేగంగా విభజన, కానీ ప్రతిరక్షకం లేదు","a3.hyb":"వేగంగా విభజన, ఒక ప్రతిరక్షకం తయారీ",
  "q4":"ఒక వర్ధనం {n} సంకర కణాలతో మొదలవుతుంది; అవి ప్రతి {t} గంటలకు రెట్టింపవుతాయి. {h} గంటల తర్వాత ఎన్ని ఉంటాయి?","a4":"{N} కణాలు",
  "q5":"మోనోక్లోనల్ ప్రతిరక్షకాల లాభమా, సమస్యా? “{s}”","s5a":"లాభాలు ఒక నిర్దిష్ట లక్ష్యానికి అతుక్కోవడం వల్ల వస్తాయి.","s5b":"సమస్యల్లో దుష్ప్రభావాలు, ఖర్చు ఉన్నాయి."
 },
 ta:{
   "sw.ex_mouse":"ஆய்வகத்தில் அறிவியலாளர்கள் ஒரே எதிர்ப்பானை மிக அதிக அளவில் உருவாக்குகிறார்கள்.","sw.ex_preg":"வீட்டுக் கர்ப்பச் சோதனைப் பட்டை ஒரு ஹார்மோனைத் ({hcg}) தேடுகிறது; கர்ப்பத்தின் தொடக்கத்தில் உடல் இதை உருவாக்குகிறது.","sw.ex_clinic":"மருத்துவமனை ஆய்வகம் ஒரு இரத்த மாதிரியில் நோய் அடையாளத்தைத் தேடுகிறது.","sw.ex_research":"ஒரு மூலக்கூறு எங்கே உள்ளது என்று பார்க்க, அறிவியலாளர்கள் செல்களில் ஒளிரும் எதிர்ப்பான்களை ஒட்டுகிறார்கள்.","sw.ex_cancer":"மருத்துவமனையில் எதிர்ப்பான்கள் மருந்தை நேராகப் புற்றுநோய் செல்களுக்குக் கொண்டு செல்கின்றன.","sw.ex_debate":"ஒரு வகுப்பு எதிர்ப்பான் மருந்துகளின் நன்மைகள், பக்க விளைவுகள் பற்றி விவாதிக்கிறது.","sw.idea":"<b>எதிர்ப்பான்</b> Y வடிவப் புரதம். பூட்டில் சாவி போல இது ஒரே இலக்குக்கு (தன் <b>எதிர்ப்பொருளுக்கு</b>) பொருந்தும். <b>ஒற்றைப்படி</b> என்றால் ஒரே செல் குடும்பம் உருவாக்கிய பல ஒரே மாதிரியான படிகள்.","sw.day0":"ஒரு சிறப்பு செல் (<b>கலப்பு செல்</b>: எதிர்ப்பான் உருவாக்கும் செல், வேகமாகப் பிரியும் செல்லுடன் இணைந்தது) நாளுக்கு ஒருமுறை பிரிகிறது. நாள் 0 இல் <b>1</b> செல் மட்டுமே உள்ளது.","sw.day1":"ஒரு சிறப்பு செல் (<b>கலப்பு செல்</b>: எதிர்ப்பான் உருவாக்கும் செல், வேகமாகப் பிரியும் செல்லுடன் இணைந்தது) நாளுக்கு ஒருமுறை பிரிகிறது. {d} நாள் கழித்து: 2{sup} = <b>{cells}</b> ஒரே மாதிரியான செல்கள், எல்லாம் ஒரே எதிர்ப்பானை உருவாக்குகின்றன.","sw.dayN":"ஒரு சிறப்பு செல் (<b>கலப்பு செல்</b>: எதிர்ப்பான் உருவாக்கும் செல், வேகமாகப் பிரியும் செல்லுடன் இணைந்தது) நாளுக்கு ஒருமுறை பிரிகிறது. {d} நாட்கள் கழித்து: 2{sup} = <b>{cells}</b> ஒரே மாதிரியான செல்கள், எல்லாம் ஒரே எதிர்ப்பானை உருவாக்குகின்றன.","sw.pregPos":"மாதிரியில் இலக்கின் அளவு {c}. சோதனை இதை {lim} முதல் கண்டறியும்: {c} ≥ {lim}, எனவே <b>இரண்டு கோடுகள்</b> தெரிகின்றன (நேர்மறை).","sw.pregNeg":"மாதிரியில் இலக்கின் அளவு {c}. சோதனை இதை {lim} முதல் கண்டறியும்: {c} < {lim}, எனவே <b>ஒரே ஒரு கோடு</b> தெரிகிறது (எதிர்மறை).","sw.det":"மாதிரியில் இலக்கின் அளவு {c}. சோதனை இதை {lim} முதல் கண்டறியும்: {c} ≥ {lim}, எனவே இது <b>கண்டறியப்பட்டது</b>.","sw.notDet":"மாதிரியில் இலக்கின் அளவு {c}. சோதனை இதை {lim} முதல் கண்டறியும்: {c} < {lim}, எனவே இது <b>கண்டறிய மிகக் குறைவு</b>.","sw.treat":"எதிர்ப்பான் புற்றுநோய் செல்களைக் கண்டுபிடித்து மருந்தை அவற்றிடம் கொண்டு சேர்க்கிறது.","sw.pros":"இவை மிகவும் உதவுகின்றன, ஆனால் சில எதிர்பார்த்ததை விட அதிக பக்க விளைவுகளை ஏற்படுத்துகின்றன.","sw.safePreg":"வீட்டுச் சோதனைகள் தவறலாம்; மருத்துவர் முடிவை உறுதிப்படுத்தலாம்.","sw.safeDoc":"இது போன்ற சோதனைகளையும் சிகிச்சைகளையும் மருத்துவர்களே செய்து விளக்குகிறார்கள்.","sw.tryBelow":"செய்து பார்: \"மாதிரியில் இலக்கின் அளவு\" நகர்த்தியை {lim} க்குக் கீழே நகர்த்தி முடிவு மாறுவதைப் பார்.","sw.tryAbove":"செய்து பார்: \"மாதிரியில் இலக்கின் அளவு\" நகர்த்தியை {lim} க்கு மேலே நகர்த்தி முடிவு மாறுவதைப் பார்.",
  "name":"ஒற்றைப்படி எதிர்ப்பான்கள்",
  "fsub":"ஒரு நிணநீர்க் கலத்தை வேகமாகப் பிரியும் கட்டி செல்லுடன் இணைத்துக் கலப்பு செல் (ஹைப்ரிடோமா) உருவாகிறது; அதன் படியெடுப்பு ஒரு குறிப்பிட்ட எதிர்ப்பொருளுடன் இணையும் ஒரே வகை எதிர்ப்பானை மிகுதியாக உருவாக்குகிறது",
  "idea":"ஒரு எதிர்ப்பான் பூட்டில் சாவி போல ஒரே ஒரு எதிர்ப்பொருளுக்குப் பொருந்தும். நிணநீர்க் கலம் ஒரு வகை எதிர்ப்பானை உருவாக்கும், ஆனால் ஆய்வகத்தில் பிரியாது; கட்டி செல் வேகமாகப் பிரியும், ஆனால் எதிர்ப்பான் உருவாக்காது. இரண்டையும் இணைத்தால் இரண்டு வேலையும் செய்யும் கலப்பு செல் கிடைக்கிறது. அதன் படியெடுப்பு ஒரே மாதிரியான (ஒற்றைப்படி) எதிர்ப்பான்களை மிகுதியாக உருவாக்குகிறது. இவை கர்ப்ப சோதனை, நோய் கண்டறிதல், ஆய்வில் மூலக்கூறுகளைக் கண்டறிதல், புற்றுநோய் செல்களுக்கு மருந்து கொண்டு செல்லுதல் ஆகியவற்றில் பயன்படுகின்றன. இவை மிகவும் உதவுகின்றன; ஆனால் சில எதிர்பார்த்ததை விட அதிகப் பக்க விளைவுகளைத் தருகின்றன.",
  "p.m":"எதைக் காட்ட","p.d":"படியெடுப்பு வளரும் நாள்கள்","p.c":"மாதிரியில் இலக்கின் அளவு",
  "mode.make":"உருவாக்குதல் (கலப்பு செல்)","mode.preg":"கர்ப்ப சோதனைப் பட்டை","mode.diag":"நோய் கண்டறிதலும் ஆய்வும்","mode.treat":"புற்றுநோய் சிகிச்சை","mode.pros":"நன்மைகளும் பக்க விளைவுகளும்",
  "ex.mouse":"🐭 ஒற்றைப்படி எதிர்ப்பான்களை உருவாக்குதல் (ஆய்வகம்)","ex.preg":"🤰 வீட்டில் கர்ப்ப சோதனை (மருந்தகம்)","ex.clinic":"🩺 இரத்தத்தில் நோய்க் குறிப்பான் (மருத்துவமனை ஆய்வகம்)","ex.research":"🔬 செல்களில் ஒளிரும் குறிகள் (ஆய்வு)","ex.cancer":"🎯 புற்றுநோய் செல்களுக்கு மருந்து (மருத்துவமனை)","ex.debate":"⚖️ நன்மைகளும் பக்க விளைவுகளும் (வகுப்பு விவாதம்)",
  "v.clone":"{d} நாள்களுக்குப் பின் செல்கள்","v.lim":"சோதனை கண்டறியும் அளவு","v.res":"முடிவு","v.yes":"கண்டறியப்பட்டது","v.no":"கண்டறிய மிகக் குறைவு",
  "clone":"நாளுக்கு சுமார் ஒருமுறை பிரியும் ஒரு கலப்பு செல்லிலிருந்து தொடங்கினால், {d} நாள்களுக்குப் பின் படியெடுப்பில் 2^{d} = {cells} ஒரே மாதிரியான செல்கள் இருக்கும்; அனைத்தும் ஒரே எதிர்ப்பானை உருவாக்கும்.",
  "samp.yes":"மாதிரியின் அளவு {c}, சோதனை வரம்பு {lim} க்குச் சமம் அல்லது அதிகம்: போதுமான எதிர்ப்பான்கள் இணைந்து கோடு அல்லது ஒளிர்வு தெரிகிறது.","samp.no":"மாதிரியின் அளவு {c}, சோதனை வரம்பு {lim} ஐ விடக் குறைவு: மிகச் சில எதிர்ப்பான்களே இணைகின்றன; எதுவும் தெரியாது.",
  "k.make":"படிகள்: எலிக்கு எதிர்ப்பொருளை ஊசி மூலம் செலுத்து; அதன் நிணநீர்க் கலங்கள் எதிர்ப்பானை உருவாக்கும். ஒரு நிணநீர்க் கலத்தைக் கட்டி (மைலோமா) செல்லுடன் இணைத்துக் கலப்பு செல் உருவாக்கு. அதைப் படியெடுத்து, எதிர்ப்பானைச் சேகரித்துத் தூய்மைப்படுத்து.",
  "k.preg":"கர்ப்ப சோதனை சிறுநீரில் hC⁠G ஹார்மோனைக் கண்டறிகிறது. நீல மணிகள் கொண்ட எதிர்ப்பான்கள் hC⁠G ஐப் பிடித்துப் பட்டையில் நகர்கின்றன. சோதனைக் கோட்டில் நிலையான எதிர்ப்பான்கள் hC⁠G ஐப் பிடிக்கின்றன: நீலக் கோடு. கட்டுப்பாட்டுக் கோடு மீதமுள்ள எதிர்ப்பான்களைப் பிடித்துச் சோதனை வேலை செய்தது என்று காட்டுகிறது.",
  "k.diag":"எதிர்ப்பான்கள் நிறமுள்ள அல்லது ஒளிரும் சாயத்தைச் சுமக்கலாம். அவை தங்கள் இலக்குடன் மட்டுமே ஒட்டுகின்றன; எனவே ஒளிர்வு ஒரு ஹார்மோன், நுண்ணுயிரி அல்லது புற்றுநோய்க் குறிப்பான் எங்கே, எவ்வளவு உள்ளது என்று காட்டுகிறது.",
  "k.treat":"புற்றுநோய் செல்களின் புரதத்துக்குப் பொருந்தும் எதிர்ப்பான் மருந்து, நஞ்சு அல்லது கதிரியக்கப் பொருளை நேரடியாக அவற்றுக்குக் கொண்டு செல்லலாம். சில புற்றுநோய் செல்லைக் குறிக்கின்றன; பின் நோய்த்தடுப்பு மண்டலம் தாக்குகிறது. இயல்பான செல்கள் பெரும்பாலும் பாதிக்கப்படுவதில்லை.",
  "k.pros":"நன்மைகள்: ஒரே இலக்குடன் இணைவதால் சோதனைகள் துல்லியம், சிகிச்சை இலக்கு நோக்கியது. சிக்கல்கள்: எதிர்பார்த்ததை விட அதிகப் பக்க விளைவுகள் வரலாம்; உருவாக்கச் செலவு அதிகம்.",
  "q.make":"கேளுங்கள்: எதிர்ப்பான்களுக்காக நிணநீர்க் கலங்களையே தட்டில் ஏன் வளர்க்க முடியாது?",
  "q.preg":"கேளுங்கள்: கட்டுப்பாட்டுக் கோடு தோன்றவில்லை என்றால் என்ன முடிவு செய்ய வேண்டும்?",
  "q.diag":"கேளுங்கள்: ஒவ்வொரு சோதனைக்கும் தனி ஒற்றைப்படி எதிர்ப்பான் ஏன் தேவை?",
  "q.treat":"கேளுங்கள்: சாதாரண வேதிச் சிகிச்சையை விட இதில் பக்க விளைவுகள் ஏன் குறைவாக இருக்கலாம்?",
  "q.pros":"கேளுங்கள்: தொடக்கச் சோதனைகளில் எதிர்பாராத பக்க விளைவுகள் தெரிந்தன. மருத்துவர்களும் அறிவியலாளர்களும் என்ன செய்ய வேண்டும்?",
  "x.mouse":"ஒற்றைப்படி எதிர்ப்பான்கள் முதன்முதலில் 1975 இல் சீசர் மில்ஸ்டீன், ஜார்ஜஸ் கோலர் ஆகியோரால் உருவாக்கப்பட்டன. இன்று பல மனித வகை எதிர்ப்பான்கள் பயன்படுகின்றன.",
  "x.preg":"வீட்டுச் சோதனைப் பட்டை இந்த எண்ணத்தின் ஒரு வரைபட வடிவம்; முடிவை மருத்துவர் அல்லது மருந்தாளுநர் உறுதிப்படுத்தலாம்.",
  "x.clinic":"ஆய்வகங்கள் எதிர்ப்பான் சோதனைகளால் ஹார்மோன்களை அளக்கின்றன; டெங்கு போன்ற தொற்றுகளை விரைவில் கண்டறிகின்றன.",
  "x.research":"அறிவியலாளர்கள் ஒரு புரதத்தில் ஒளிரும் எதிர்ப்பானைப் பொருத்தி, நுண்ணோக்கியில் அது செல்லில் எங்கே உள்ளது எனப் பார்க்கின்றனர்.",
  "x.cancer":"சில மார்பகப் புற்றுநோய்கள், புற்றுநோய் செல்களின் வளர்ச்சிச் சமிக்ஞையைத் தடுக்கும் எதிர்ப்பானால் சிகிச்சை பெறுகின்றன.",
  "x.debate":"எதிர்ப்பான் கொண்ட புதிய மருந்துகளும் மருத்துவர்கள் பயன்படுத்தும் முன் எல்லா மருந்துகளையும் போலச் சோதனைக் கட்டங்களைக் கடக்க வேண்டும்.",
  "safe":"இது பொது உயிரியல். மருத்துவச் சோதனைகளையும் சிகிச்சைகளையும் மருத்துவரே முடிவு செய்வார்.",
  "c.fit":"எதிர்ப்பான் எதிர்ப்பொருளுக்குப் பொருந்துகிறது","c.antigen":"எதிர்ப்பொருள்","c.antibody":"எதிர்ப்பான்","c.clone":"{d} நாள்களுக்குப் பின்:","c.cells":"செல்கள்","c.seen":"கண்டறியப்பட்டது","c.notseen":"கண்டறியப்படவில்லை",
  "c.s1":"எலிக்கு ஊசி","c.s2":"நிணநீர்க் கலம் + கட்டி செல்","c.s3":"இணைத்தல்: கலப்பு செல்","c.s4":"படியெடுப்பு","c.s5":"சேகரி, தூய்மைப்படுத்து",
  "c.lymph":"நிணநீர்க் கலம்","c.tumour":"கட்டி செல்","c.hyb":"கலப்பு செல்","c.pure":"ஒரே மாதிரி எதிர்ப்பான்கள்",
  "c.sample":"இங்கே சிறுநீர்","c.mobile":"எதிர்ப்பான்கள் + நீல மணிகள்","c.test":"சோதனைக் கோடு","c.control":"கட்டுப்பாட்டுக் கோடு","c.pos":"கர்ப்பம் உண்டு","c.neg":"கர்ப்பம் இல்லை","c.schem":"வரைபடம், அளவுப்படி அல்ல",
  "c.marker":"எதிர்ப்பான்கள் குறிப்பானுடன் ஒட்டுகின்றன","c.locate":"செல்களில் குறியிட்ட புரதங்கள்","c.dye":"ஒளிரும் சாயம் இடத்தைக் காட்டுகிறது",
  "c.cancer":"புற்றுநோய் செல்","c.normal":"இயல்பான செல்கள்","c.drug":"எதிர்ப்பான் சுமக்கும் மருந்து",
  "c.adv":"நன்மைகள்","c.dis":"சிக்கல்கள்","c.a1":"ஒரே இலக்குடன் இணையும்","c.a2":"புற்றுநோய் செல்களுக்கு மட்டும் சிகிச்சை","c.a3":"விரைவான, துல்லியமான சோதனைகள்","c.d1":"எதிர்பார்த்ததை விட அதிகப் பக்க விளைவுகள்","c.d2":"உருவாக்கச் செலவு அதிகம்","c.d3":"சிலவற்றால் ஒவ்வாமை",
  "c.sum":"{d} நாள்களுக்குப் பின் படியெடுப்பு: {cells} செல்கள் · மாதிரி {c} {res}",
  "q1":"ஒரு கலப்பு செல் நாளுக்கு ஒருமுறை பிரிகிறது. {d} நாள்களுக்குப் பின் எத்தனை செல்கள்? சோதனை {lim} அல்லது அதற்கு மேற்பட்ட அளவைக் கண்டறியும். {c} அளவு கண்டறியப்படுமா?",
  "a1":"{cells} செல்கள்; {res}",
  "q2":"கர்ப்ப சோதனைப் பட்டையில் இது தெரிகிறது: “{s}”. இதன் பொருள் என்ன?","s2a":"கட்டுப்பாட்டுக் கோடு எப்போதும் தோன்ற வேண்டும்; இல்லையெனில் சோதனை வேலை செய்யவில்லை.","s2b":"அங்கே hC⁠G பிடிபடும் போது மட்டுமே சோதனைக் கோடு தோன்றும்.",
  "l.both":"ஒரு சோதனைக் கோடும் ஒரு கட்டுப்பாட்டுக் கோடும்","l.ctrl":"கட்டுப்பாட்டுக் கோடு மட்டும்","l.none":"எந்தக் கோடும் இல்லை","l.testonly":"சோதனைக் கோடு மட்டும்",
  "a2.both":"கர்ப்பம் உண்டு (hC⁠G உள்ளது)","a2.ctrl":"கர்ப்பம் இல்லை (hC⁠G இல்லை)","a2.none":"சோதனை வேலை செய்யவில்லை: புதிய பட்டை பயன்படுத்துக","a2.testonly":"சோதனை வேலை செய்யவில்லை: புதிய பட்டை பயன்படுத்துக",
  "q3":"“{s}” தனியாக என்ன செய்ய முடியும்?","s3a":"நிணநீர்க் கலம் ஒரு எதிர்ப்பானை உருவாக்கும், ஆனால் ஆய்வகத்தில் பிரியாது.","s3b":"கட்டி செல் வேகமாகப் பிரியும், ஆனால் எதிர்ப்பான் உருவாக்காது; கலப்பு செல் இரண்டும் செய்யும்.",
  "a3.lymph":"ஒரு எதிர்ப்பானை உருவாக்கும், ஆனால் பிரியாது","a3.tumour":"வேகமாகப் பிரியும், ஆனால் எதிர்ப்பான் இல்லை","a3.hyb":"வேகமாகப் பிரிந்து ஒரு எதிர்ப்பானை உருவாக்கும்",
  "q4":"ஒரு வளர்ப்பு {n} கலப்பு செல்களுடன் தொடங்குகிறது; அவை ஒவ்வொரு {t} மணி நேரத்துக்கும் இரட்டிப்பாகின்றன. {h} மணி நேரத்துக்குப் பின் எத்தனை?","a4":"{N} செல்கள்",
  "q5":"ஒற்றைப்படி எதிர்ப்பான்களின் நன்மையா, சிக்கலா? “{s}”","s5a":"ஒரு குறிப்பிட்ட இலக்குடன் இணைவதால் நன்மைகள் வருகின்றன.","s5b":"சிக்கல்களில் பக்க விளைவுகளும் செலவும் அடங்கும்."
 },
 kn:{
   "sw.ex_mouse":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವಿಜ್ಞಾನಿಗಳು ಒಂದೇ ಪ್ರತಿಕಾಯವನ್ನು ತುಂಬಾ ಹೆಚ್ಚು ತಯಾರಿಸುತ್ತಾರೆ.","sw.ex_preg":"ಮನೆಯ ಗರ್ಭ ಪರೀಕ್ಷಾ ಪಟ್ಟಿ ಒಂದು ಹಾರ್ಮೋನ್ ({hcg}) ಗಾಗಿ ಹುಡುಕುತ್ತದೆ; ಗರ್ಭದ ಆರಂಭದಲ್ಲಿ ದೇಹ ಇದನ್ನು ತಯಾರಿಸುತ್ತದೆ.","sw.ex_clinic":"ಆಸ್ಪತ್ರೆಯ ಪ್ರಯೋಗಾಲಯ ರಕ್ತದ ಮಾದರಿಯಲ್ಲಿ ರೋಗದ ಗುರುತನ್ನು ಹುಡುಕುತ್ತದೆ.","sw.ex_research":"ಒಂದು ಅಣು ಎಲ್ಲಿದೆ ಎಂದು ನೋಡಲು ವಿಜ್ಞಾನಿಗಳು ಕೋಶಗಳಿಗೆ ಹೊಳೆಯುವ ಪ್ರತಿಕಾಯಗಳನ್ನು ಅಂಟಿಸುತ್ತಾರೆ.","sw.ex_cancer":"ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಪ್ರತಿಕಾಯಗಳು ಔಷಧವನ್ನು ನೇರವಾಗಿ ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳಿಗೆ ಒಯ್ಯುತ್ತವೆ.","sw.ex_debate":"ಒಂದು ತರಗತಿ ಪ್ರತಿಕಾಯ ಔಷಧಗಳ ಒಳ್ಳೆಯ ಅಂಶಗಳು ಮತ್ತು ಅಡ್ಡಪರಿಣಾಮಗಳ ಬಗ್ಗೆ ಚರ್ಚಿಸುತ್ತದೆ.","sw.idea":"<b>ಪ್ರತಿಕಾಯ</b> Y ಆಕಾರದ ಪ್ರೋಟೀನ್. ಬೀಗಕ್ಕೆ ಕೀಲಿಕೈಯಂತೆ ಇದು ಒಂದೇ ಗುರಿಗೆ (ತನ್ನ <b>ಪ್ರತಿಜನಕಕ್ಕೆ</b>) ಹೊಂದುತ್ತದೆ. <b>ಏಕಕ್ಲೋನ</b> ಎಂದರೆ ಒಂದೇ ಕೋಶದ ಕುಟುಂಬ ತಯಾರಿಸಿದ ಅನೇಕ ಒಂದೇ ರೀತಿಯ ಪ್ರತಿಗಳು.","sw.day0":"ಒಂದು ವಿಶೇಷ ಕೋಶ (<b>ಸಂಕರ ಕೋಶ</b>: ಪ್ರತಿಕಾಯ ತಯಾರಿಸುವ ಕೋಶ, ವೇಗವಾಗಿ ವಿಭಜಿಸುವ ಕೋಶದೊಂದಿಗೆ ಬೆಸೆದದ್ದು) ದಿನಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜಿಸುತ್ತದೆ. ದಿನ 0 ರಲ್ಲಿ <b>1</b> ಕೋಶ ಮಾತ್ರ ಇದೆ.","sw.day1":"ಒಂದು ವಿಶೇಷ ಕೋಶ (<b>ಸಂಕರ ಕೋಶ</b>: ಪ್ರತಿಕಾಯ ತಯಾರಿಸುವ ಕೋಶ, ವೇಗವಾಗಿ ವಿಭಜಿಸುವ ಕೋಶದೊಂದಿಗೆ ಬೆಸೆದದ್ದು) ದಿನಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜಿಸುತ್ತದೆ. {d} ದಿನದ ನಂತರ: 2{sup} = <b>{cells}</b> ಒಂದೇ ರೀತಿಯ ಕೋಶಗಳು, ಎಲ್ಲವೂ ಒಂದೇ ಪ್ರತಿಕಾಯವನ್ನು ತಯಾರಿಸುತ್ತವೆ.","sw.dayN":"ಒಂದು ವಿಶೇಷ ಕೋಶ (<b>ಸಂಕರ ಕೋಶ</b>: ಪ್ರತಿಕಾಯ ತಯಾರಿಸುವ ಕೋಶ, ವೇಗವಾಗಿ ವಿಭಜಿಸುವ ಕೋಶದೊಂದಿಗೆ ಬೆಸೆದದ್ದು) ದಿನಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜಿಸುತ್ತದೆ. {d} ದಿನಗಳ ನಂತರ: 2{sup} = <b>{cells}</b> ಒಂದೇ ರೀತಿಯ ಕೋಶಗಳು, ಎಲ್ಲವೂ ಒಂದೇ ಪ್ರತಿಕಾಯವನ್ನು ತಯಾರಿಸುತ್ತವೆ.","sw.pregPos":"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ {c}. ಪರೀಕ್ಷೆ ಇದನ್ನು {lim} ರಿಂದ ಮೇಲೆ ಗುರುತಿಸುತ್ತದೆ: {c} ≥ {lim}, ಆದ್ದರಿಂದ <b>ಎರಡು ಗೆರೆಗಳು</b> ಕಾಣುತ್ತವೆ (ಧನಾತ್ಮಕ).","sw.pregNeg":"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ {c}. ಪರೀಕ್ಷೆ ಇದನ್ನು {lim} ರಿಂದ ಮೇಲೆ ಗುರುತಿಸುತ್ತದೆ: {c} < {lim}, ಆದ್ದರಿಂದ <b>ಒಂದೇ ಗೆರೆ</b> ಕಾಣುತ್ತದೆ (ಋಣಾತ್ಮಕ).","sw.det":"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ {c}. ಪರೀಕ್ಷೆ ಇದನ್ನು {lim} ರಿಂದ ಮೇಲೆ ಗುರುತಿಸುತ್ತದೆ: {c} ≥ {lim}, ಆದ್ದರಿಂದ ಇದು <b>ಪತ್ತೆಯಾಗಿದೆ</b>.","sw.notDet":"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ {c}. ಪರೀಕ್ಷೆ ಇದನ್ನು {lim} ರಿಂದ ಮೇಲೆ ಗುರುತಿಸುತ್ತದೆ: {c} < {lim}, ಆದ್ದರಿಂದ ಇದು <b>ಪತ್ತೆಹಚ್ಚಲು ತುಂಬಾ ಕಡಿಮೆ</b>.","sw.treat":"ಪ್ರತಿಕಾಯ ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳನ್ನು ಹುಡುಕಿ ಔಷಧವನ್ನು ಅವುಗಳ ಬಳಿಗೆ ತರುತ್ತದೆ.","sw.pros":"ಇವು ತುಂಬಾ ಸಹಾಯ ಮಾಡುತ್ತವೆ, ಆದರೆ ಕೆಲವು ನಿರೀಕ್ಷೆಗಿಂತ ಹೆಚ್ಚು ಅಡ್ಡಪರಿಣಾಮ ಉಂಟುಮಾಡುತ್ತವೆ.","sw.safePreg":"ಮನೆಯ ಪರೀಕ್ಷೆಗಳು ತಪ್ಪಾಗಬಹುದು; ವೈದ್ಯರು ಫಲಿತಾಂಶವನ್ನು ದೃಢಪಡಿಸಬಹುದು.","sw.safeDoc":"ಇಂತಹ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳನ್ನು ವೈದ್ಯರೇ ಮಾಡಿ ವಿವರಿಸುತ್ತಾರೆ.","sw.tryBelow":"ಮಾಡಿ ನೋಡು: \"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ\" ಸ್ಲೈಡರ್ ಅನ್ನು {lim} ಕ್ಕಿಂತ ಕೆಳಗೆ ಸರಿಸಿ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.tryAbove":"ಮಾಡಿ ನೋಡು: \"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ\" ಸ್ಲೈಡರ್ ಅನ್ನು {lim} ಕ್ಕಿಂತ ಮೇಲೆ ಸರಿಸಿ ಫಲಿತಾಂಶ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯಗಳು",
  "fsub":"ಒಂದು ಲಿಂಫೋಸೈಟ್ ಅನ್ನು ವೇಗವಾಗಿ ವಿಭಜಿಸುವ ಗಡ್ಡೆ ಕೋಶದೊಂದಿಗೆ ಬೆಸೆದು ಸಂಕರ ಕೋಶ (ಹೈಬ್ರಿಡೋಮಾ) ಮಾಡುತ್ತಾರೆ; ಅದರ ತದ್ರೂಪಿ ಗುಂಪು ಒಂದು ನಿರ್ದಿಷ್ಟ ಪ್ರತಿಜನಕಕ್ಕೆ ಅಂಟುವ ಒಂದೇ ರೀತಿಯ ಪ್ರತಿಕಾಯವನ್ನು ಅಪಾರವಾಗಿ ತಯಾರಿಸುತ್ತದೆ",
  "idea":"ಒಂದು ಪ್ರತಿಕಾಯ ಬೀಗಕ್ಕೆ ಕೀಲಿಕೈಯಂತೆ ಒಂದೇ ಪ್ರತಿಜನಕಕ್ಕೆ ಹೊಂದುತ್ತದೆ. ಲಿಂಫೋಸೈಟ್ ಒಂದು ರೀತಿಯ ಪ್ರತಿಕಾಯ ತಯಾರಿಸುತ್ತದೆ, ಆದರೆ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವಿಭಜಿಸುವುದಿಲ್ಲ; ಗಡ್ಡೆ ಕೋಶ ವೇಗವಾಗಿ ವಿಭಜಿಸುತ್ತದೆ, ಆದರೆ ಪ್ರತಿಕಾಯ ತಯಾರಿಸುವುದಿಲ್ಲ. ಎರಡನ್ನೂ ಬೆಸೆದರೆ ಎರಡೂ ಕೆಲಸ ಮಾಡುವ ಸಂಕರ ಕೋಶ ಸಿಗುತ್ತದೆ. ಅದರ ತದ್ರೂಪಿಗಳು ಒಂದೇ ರೀತಿಯ (ಏಕಕ್ಲೋನ) ಪ್ರತಿಕಾಯಗಳನ್ನು ಬಹಳ ತಯಾರಿಸುತ್ತವೆ. ಇವನ್ನು ಗರ್ಭ ಪರೀಕ್ಷೆ, ರೋಗ ಪತ್ತೆ, ಸಂಶೋಧನೆಯಲ್ಲಿ ಅಣುಗಳನ್ನು ಗುರುತಿಸುವುದು, ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ತಲುಪಿಸುವುದರಲ್ಲಿ ಬಳಸುತ್ತಾರೆ. ಇವು ತುಂಬಾ ಉಪಯುಕ್ತ, ಆದರೆ ಕೆಲವು ನಿರೀಕ್ಷೆಗಿಂತ ಹೆಚ್ಚು ಅಡ್ಡ ಪರಿಣಾಮ ಉಂಟುಮಾಡುತ್ತವೆ.",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.d":"ತದ್ರೂಪಿ ಗುಂಪು ಬೆಳೆದ ದಿನಗಳು","p.c":"ಮಾದರಿಯಲ್ಲಿ ಗುರಿಯ ಮಟ್ಟ",
  "mode.make":"ತಯಾರಿಕೆ (ಸಂಕರ ಕೋಶ)","mode.preg":"ಗರ್ಭ ಪರೀಕ್ಷೆ ಪಟ್ಟಿ","mode.diag":"ರೋಗ ಪತ್ತೆ ಮತ್ತು ಸಂಶೋಧನೆ","mode.treat":"ಕ್ಯಾನ್ಸರ್ ಚಿಕಿತ್ಸೆ","mode.pros":"ಲಾಭಗಳು ಮತ್ತು ಅಡ್ಡ ಪರಿಣಾಮಗಳು",
  "ex.mouse":"🐭 ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯಗಳ ತಯಾರಿಕೆ (ಪ್ರಯೋಗಾಲಯ)","ex.preg":"🤰 ಮನೆಯಲ್ಲಿ ಗರ್ಭ ಪರೀಕ್ಷೆ (ಔಷಧಾಲಯ)","ex.clinic":"🩺 ರಕ್ತದಲ್ಲಿ ರೋಗ ಸೂಚಕ (ಆಸ್ಪತ್ರೆ ಪ್ರಯೋಗಾಲಯ)","ex.research":"🔬 ಕೋಶಗಳ ಮೇಲೆ ಹೊಳೆಯುವ ಗುರುತುಗಳು (ಸಂಶೋಧನೆ)","ex.cancer":"🎯 ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳಿಗೆ ಔಷಧಿ (ಆಸ್ಪತ್ರೆ)","ex.debate":"⚖️ ಲಾಭಗಳು ಮತ್ತು ಅಡ್ಡ ಪರಿಣಾಮಗಳು (ತರಗತಿ ಚರ್ಚೆ)",
  "v.clone":"{d} ದಿನಗಳ ನಂತರ ಕೋಶಗಳು","v.lim":"ಪರೀಕ್ಷೆ ಪತ್ತೆಹಚ್ಚುವ ಮಟ್ಟ","v.res":"ಫಲಿತಾಂಶ","v.yes":"ಪತ್ತೆಯಾಯಿತು","v.no":"ಪತ್ತೆಹಚ್ಚಲು ತುಂಬಾ ಕಡಿಮೆ",
  "clone":"ದಿನಕ್ಕೆ ಸುಮಾರು ಒಮ್ಮೆ ವಿಭಜಿಸುವ ಒಂದು ಸಂಕರ ಕೋಶದಿಂದ ಆರಂಭಿಸಿದರೆ, {d} ದಿನಗಳ ನಂತರ ತದ್ರೂಪಿ ಗುಂಪಿನಲ್ಲಿ 2^{d} = {cells} ಒಂದೇ ರೀತಿಯ ಕೋಶಗಳು ಇರುತ್ತವೆ; ಎಲ್ಲವೂ ಒಂದೇ ಪ್ರತಿಕಾಯ ತಯಾರಿಸುತ್ತವೆ.",
  "samp.yes":"ಮಾದರಿಯ ಮಟ್ಟ {c}, ಪರೀಕ್ಷೆಯ ಮಿತಿ {lim} ಕ್ಕೆ ಸಮ ಅಥವಾ ಹೆಚ್ಚು: ಸಾಕಷ್ಟು ಪ್ರತಿಕಾಯಗಳು ಅಂಟಿ ಗೆರೆ ಅಥವಾ ಹೊಳಪು ಕಾಣುತ್ತದೆ.","samp.no":"ಮಾದರಿಯ ಮಟ್ಟ {c}, ಪರೀಕ್ಷೆಯ ಮಿತಿ {lim} ಕ್ಕಿಂತ ಕಡಿಮೆ: ತುಂಬಾ ಕಡಿಮೆ ಪ್ರತಿಕಾಯಗಳು ಅಂಟುತ್ತವೆ; ಏನೂ ಕಾಣುವುದಿಲ್ಲ.",
  "k.make":"ಹಂತಗಳು: ಇಲಿಗೆ ಪ್ರತಿಜನಕ ಚುಚ್ಚಿ; ಅದರ ಲಿಂಫೋಸೈಟ್‌ಗಳು ಪ್ರತಿಕಾಯ ತಯಾರಿಸುತ್ತವೆ. ಒಂದು ಲಿಂಫೋಸೈಟ್ ಅನ್ನು ಗಡ್ಡೆ (ಮೈಲೋಮಾ) ಕೋಶದೊಂದಿಗೆ ಬೆಸೆದು ಸಂಕರ ಕೋಶ ಮಾಡಿ. ಅದರ ತದ್ರೂಪಿಗಳನ್ನು ಬೆಳೆಸಿ, ಪ್ರತಿಕಾಯವನ್ನು ಸಂಗ್ರಹಿಸಿ ಶುದ್ಧೀಕರಿಸಿ.",
  "k.preg":"ಗರ್ಭ ಪರೀಕ್ಷೆ ಮೂತ್ರದಲ್ಲಿ hC⁠G ಹಾರ್ಮೋನ್ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ. ನೀಲಿ ಮಣಿಗಳಿರುವ ಪ್ರತಿಕಾಯಗಳು hC⁠G ಹಿಡಿದು ಪಟ್ಟಿಯ ಮೇಲೆ ಮುಂದೆ ಸಾಗುತ್ತವೆ. ಪರೀಕ್ಷಾ ಗೆರೆಯಲ್ಲಿ ಸ್ಥಿರ ಪ್ರತಿಕಾಯಗಳು hC⁠G ಹಿಡಿಯುತ್ತವೆ: ನೀಲಿ ಗೆರೆ. ನಿಯಂತ್ರಣ ಗೆರೆ ಉಳಿದ ಪ್ರತಿಕಾಯಗಳನ್ನು ಹಿಡಿದು ಪರೀಕ್ಷೆ ಕೆಲಸ ಮಾಡಿತು ಎಂದು ತೋರಿಸುತ್ತದೆ.",
  "k.diag":"ಪ್ರತಿಕಾಯಗಳು ಬಣ್ಣದ ಅಥವಾ ಹೊಳೆಯುವ (ಪ್ರತಿದೀಪಕ) ವರ್ಣಕವನ್ನು ಹೊರಬಲ್ಲವು. ಅವು ತಮ್ಮ ಗುರಿಗೆ ಮಾತ್ರ ಅಂಟುತ್ತವೆ; ಆದ್ದರಿಂದ ಹೊಳಪು ಒಂದು ಹಾರ್ಮೋನ್, ರೋಗಾಣು ಅಥವಾ ಕ್ಯಾನ್ಸರ್ ಸೂಚಕ ಎಲ್ಲಿ, ಎಷ್ಟು ಇದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.",
  "k.treat":"ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳ ಪ್ರೋಟೀನ್‌ಗೆ ಹೊಂದುವ ಪ್ರತಿಕಾಯ ಔಷಧಿ, ವಿಷ ಅಥವಾ ವಿಕಿರಣಶೀಲ ವಸ್ತುವನ್ನು ನೇರವಾಗಿ ಅವುಗಳಿಗೆ ತಲುಪಿಸಬಲ್ಲದು. ಕೆಲವು ಕ್ಯಾನ್ಸರ್ ಕೋಶವನ್ನು ಗುರುತಿಸುತ್ತವೆ; ಆಗ ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆ ದಾಳಿ ಮಾಡುತ್ತದೆ. ಸಾಮಾನ್ಯ ಕೋಶಗಳು ಬಹುತೇಕ ಸುರಕ್ಷಿತ.",
  "k.pros":"ಲಾಭಗಳು: ಒಂದೇ ಗುರಿಗೆ ಅಂಟುವುದರಿಂದ ಪರೀಕ್ಷೆಗಳು ನಿಖರ, ಚಿಕಿತ್ಸೆ ಗುರಿಯತ್ತ. ಸಮಸ್ಯೆಗಳು: ನಿರೀಕ್ಷೆಗಿಂತ ಹೆಚ್ಚು ಅಡ್ಡ ಪರಿಣಾಮಗಳು ಬರಬಹುದು; ತಯಾರಿಕೆ ದುಬಾರಿ.",
  "q.make":"ಕೇಳಿ: ಪ್ರತಿಕಾಯಗಳಿಗಾಗಿ ಲಿಂಫೋಸೈಟ್‌ಗಳನ್ನೇ ತಟ್ಟೆಯಲ್ಲಿ ಏಕೆ ಬೆಳೆಸಲಾಗದು?",
  "q.preg":"ಕೇಳಿ: ನಿಯಂತ್ರಣ ಗೆರೆ ಕಾಣದಿದ್ದರೆ ಏನು ತೀರ್ಮಾನಿಸಬೇಕು?",
  "q.diag":"ಕೇಳಿ: ಪ್ರತಿ ಪರೀಕ್ಷೆಗೂ ತನ್ನದೇ ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯ ಏಕೆ ಬೇಕು?",
  "q.treat":"ಕೇಳಿ: ಸಾಮಾನ್ಯ ಕೀಮೋಥೆರಪಿಗಿಂತ ಇದರಲ್ಲಿ ಅಡ್ಡ ಪರಿಣಾಮ ಏಕೆ ಕಡಿಮೆ ಇರಬಹುದು?",
  "q.pros":"ಕೇಳಿ: ಆರಂಭದ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಅನಿರೀಕ್ಷಿತ ಅಡ್ಡ ಪರಿಣಾಮಗಳು ಕಂಡವು. ವೈದ್ಯರು ಮತ್ತು ವಿಜ್ಞಾನಿಗಳು ಏನು ಮಾಡಬೇಕು?",
  "x.mouse":"ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯಗಳನ್ನು ಮೊದಲು 1975 ರಲ್ಲಿ ಸೀಸರ್ ಮಿಲ್‌ಸ್ಟೀನ್ ಮತ್ತು ಜಾರ್ಜಸ್ ಕೋಹ್ಲರ್ ತಯಾರಿಸಿದರು. ಇಂದು ಹಲವು ಮಾನವ ರೀತಿಯ ಪ್ರತಿಕಾಯಗಳು ಬಳಕೆಯಲ್ಲಿವೆ.",
  "x.preg":"ಮನೆಯ ಪರೀಕ್ಷಾ ಪಟ್ಟಿ ಈ ಕಲ್ಪನೆಯ ರೇಖಾಚಿತ್ರ ರೂಪ; ಫಲಿತಾಂಶವನ್ನು ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರು ದೃಢಪಡಿಸಬಹುದು.",
  "x.clinic":"ಪ್ರಯೋಗಾಲಯಗಳು ಪ್ರತಿಕಾಯ ಪರೀಕ್ಷೆಗಳಿಂದ ಹಾರ್ಮೋನ್‌ಗಳನ್ನು ಅಳೆಯುತ್ತವೆ; ಡೆಂಗ್ಯೂ ರೀತಿಯ ಸೋಂಕುಗಳನ್ನು ಬೇಗ ಪತ್ತೆಹಚ್ಚುತ್ತವೆ.",
  "x.research":"ವಿಜ್ಞಾನಿಗಳು ಒಂದು ಪ್ರೋಟೀನ್‌ಗೆ ಹೊಳೆಯುವ ಪ್ರತಿಕಾಯ ಅಂಟಿಸಿ, ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಅದು ಕೋಶದೊಳಗೆ ಎಲ್ಲಿದೆ ಎಂದು ನೋಡುತ್ತಾರೆ.",
  "x.cancer":"ಕೆಲವು ಸ್ತನ ಕ್ಯಾನ್ಸರ್‌ಗಳಿಗೆ, ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳ ಬೆಳವಣಿಗೆ ಸಂಕೇತ ತಡೆಯುವ ಪ್ರತಿಕಾಯದಿಂದ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ.",
  "x.debate":"ಪ್ರತಿಕಾಯದ ಹೊಸ ಔಷಧಿಗಳೂ ವೈದ್ಯರು ಬಳಸುವ ಮೊದಲು ಎಲ್ಲ ಔಷಧಿಗಳಂತೆ ಪರೀಕ್ಷಾ ಹಂತಗಳನ್ನು ದಾಟಬೇಕು.",
  "safe":"ಇದು ಸಾಮಾನ್ಯ ಜೀವಶಾಸ್ತ್ರ. ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಚಿಕಿತ್ಸೆಯನ್ನು ವೈದ್ಯರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "c.fit":"ಪ್ರತಿಕಾಯ ಪ್ರತಿಜನಕಕ್ಕೆ ಹೊಂದುತ್ತದೆ","c.antigen":"ಪ್ರತಿಜನಕ","c.antibody":"ಪ್ರತಿಕಾಯ","c.clone":"{d} ದಿನಗಳ ನಂತರ:","c.cells":"ಕೋಶಗಳು","c.seen":"ಪತ್ತೆಯಾಯಿತು","c.notseen":"ಪತ್ತೆಯಾಗಿಲ್ಲ",
  "c.s1":"ಇಲಿಗೆ ಚುಚ್ಚುಮದ್ದು","c.s2":"ಲಿಂಫೋಸೈಟ್ + ಗಡ್ಡೆ ಕೋಶ","c.s3":"ಬೆಸೆಯುವುದು: ಸಂಕರ ಕೋಶ","c.s4":"ತದ್ರೂಪಿ ಬೆಳವಣಿಗೆ","c.s5":"ಸಂಗ್ರಹ, ಶುದ್ಧೀಕರಣ",
  "c.lymph":"ಲಿಂಫೋಸೈಟ್","c.tumour":"ಗಡ್ಡೆ ಕೋಶ","c.hyb":"ಸಂಕರ ಕೋಶ","c.pure":"ಒಂದೇ ರೀತಿಯ ಪ್ರತಿಕಾಯಗಳು",
  "c.sample":"ಇಲ್ಲಿ ಮೂತ್ರ","c.mobile":"ಪ್ರತಿಕಾಯಗಳು + ನೀಲಿ ಮಣಿಗಳು","c.test":"ಪರೀಕ್ಷಾ ಗೆರೆ","c.control":"ನಿಯಂತ್ರಣ ಗೆರೆ","c.pos":"ಗರ್ಭವಿದೆ","c.neg":"ಗರ್ಭವಿಲ್ಲ","c.schem":"ರೇಖಾಚಿತ್ರ, ಪ್ರಮಾಣಾನುಸಾರವಲ್ಲ",
  "c.marker":"ಪ್ರತಿಕಾಯಗಳು ಸೂಚಕಕ್ಕೆ ಅಂಟುತ್ತವೆ","c.locate":"ಕೋಶಗಳಲ್ಲಿ ಗುರುತಿಸಿದ ಪ್ರೋಟೀನ್‌ಗಳು","c.dye":"ಹೊಳೆಯುವ ವರ್ಣಕ ಸ್ಥಳ ತೋರಿಸುತ್ತದೆ",
  "c.cancer":"ಕ್ಯಾನ್ಸರ್ ಕೋಶ","c.normal":"ಸಾಮಾನ್ಯ ಕೋಶಗಳು","c.drug":"ಪ್ರತಿಕಾಯ ಹೊತ್ತ ಔಷಧಿ",
  "c.adv":"ಲಾಭಗಳು","c.dis":"ಸಮಸ್ಯೆಗಳು","c.a1":"ಒಂದೇ ಗುರಿಗೆ ಅಂಟುತ್ತವೆ","c.a2":"ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳಿಗೆ ಮಾತ್ರ ಚಿಕಿತ್ಸೆ","c.a3":"ವೇಗದ, ನಿಖರ ಪರೀಕ್ಷೆಗಳು","c.d1":"ನಿರೀಕ್ಷೆಗಿಂತ ಹೆಚ್ಚು ಅಡ್ಡ ಪರಿಣಾಮ","c.d2":"ತಯಾರಿಕೆ ದುಬಾರಿ","c.d3":"ಕೆಲವು ಅಲರ್ಜಿ ತರುತ್ತವೆ",
  "c.sum":"{d} ದಿನಗಳ ನಂತರ ತದ್ರೂಪಿ: {cells} ಕೋಶಗಳು · ಮಾದರಿ {c} {res}",
  "q1":"ಒಂದು ಸಂಕರ ಕೋಶ ದಿನಕ್ಕೆ ಒಮ್ಮೆ ವಿಭಜಿಸುತ್ತದೆ. {d} ದಿನಗಳ ನಂತರ ಎಷ್ಟು ಕೋಶಗಳು? ಪರೀಕ್ಷೆ {lim} ಅಥವಾ ಹೆಚ್ಚಿನ ಮಟ್ಟ ಪತ್ತೆಹಚ್ಚುತ್ತದೆ. {c} ಮಟ್ಟ ಪತ್ತೆಯಾಗುತ್ತದೆಯೇ?",
  "a1":"{cells} ಕೋಶಗಳು; {res}",
  "q2":"ಗರ್ಭ ಪರೀಕ್ಷೆ ಪಟ್ಟಿಯಲ್ಲಿ ಇದು ಕಾಣುತ್ತದೆ: “{s}”. ಇದರ ಅರ್ಥವೇನು?","s2a":"ನಿಯಂತ್ರಣ ಗೆರೆ ಯಾವಾಗಲೂ ಬರಬೇಕು; ಇಲ್ಲದಿದ್ದರೆ ಪರೀಕ್ಷೆ ಕೆಲಸ ಮಾಡಿಲ್ಲ.","s2b":"ಅಲ್ಲಿ hC⁠G ಹಿಡಿಯಲ್ಪಟ್ಟಾಗ ಮಾತ್ರ ಪರೀಕ್ಷಾ ಗೆರೆ ಬರುತ್ತದೆ.",
  "l.both":"ಒಂದು ಪರೀಕ್ಷಾ ಗೆರೆ ಮತ್ತು ಒಂದು ನಿಯಂತ್ರಣ ಗೆರೆ","l.ctrl":"ನಿಯಂತ್ರಣ ಗೆರೆ ಮಾತ್ರ","l.none":"ಯಾವ ಗೆರೆಯೂ ಇಲ್ಲ","l.testonly":"ಪರೀಕ್ಷಾ ಗೆರೆ ಮಾತ್ರ",
  "a2.both":"ಗರ್ಭವಿದೆ (hC⁠G ಸಿಕ್ಕಿದೆ)","a2.ctrl":"ಗರ್ಭವಿಲ್ಲ (hC⁠G ಇಲ್ಲ)","a2.none":"ಪರೀಕ್ಷೆ ಕೆಲಸ ಮಾಡಿಲ್ಲ: ಹೊಸ ಪಟ್ಟಿ ಬಳಸಿ","a2.testonly":"ಪರೀಕ್ಷೆ ಕೆಲಸ ಮಾಡಿಲ್ಲ: ಹೊಸ ಪಟ್ಟಿ ಬಳಸಿ",
  "q3":"“{s}” ತಾನೇ ಏನು ಮಾಡಬಲ್ಲದು?","s3a":"ಲಿಂಫೋಸೈಟ್ ಒಂದು ಪ್ರತಿಕಾಯ ತಯಾರಿಸುತ್ತದೆ, ಆದರೆ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವಿಭಜಿಸುವುದಿಲ್ಲ.","s3b":"ಗಡ್ಡೆ ಕೋಶ ವೇಗವಾಗಿ ವಿಭಜಿಸುತ್ತದೆ ಆದರೆ ಪ್ರತಿಕಾಯ ತಯಾರಿಸುವುದಿಲ್ಲ; ಸಂಕರ ಕೋಶ ಎರಡೂ ಮಾಡುತ್ತದೆ.",
  "a3.lymph":"ಒಂದು ಪ್ರತಿಕಾಯ ತಯಾರಿಕೆ, ಆದರೆ ವಿಭಜನೆ ಇಲ್ಲ","a3.tumour":"ವೇಗದ ವಿಭಜನೆ, ಆದರೆ ಪ್ರತಿಕಾಯ ಇಲ್ಲ","a3.hyb":"ವೇಗದ ವಿಭಜನೆ ಮತ್ತು ಒಂದು ಪ್ರತಿಕಾಯ ತಯಾರಿಕೆ",
  "q4":"ಒಂದು ಸಂವರ್ಧನೆ {n} ಸಂಕರ ಕೋಶಗಳಿಂದ ಆರಂಭವಾಗುತ್ತದೆ; ಅವು ಪ್ರತಿ {t} ಗಂಟೆಗೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು?","a4":"{N} ಕೋಶಗಳು",
  "q5":"ಏಕಕ್ಲೋನ ಪ್ರತಿಕಾಯಗಳ ಲಾಭವೇ, ಸಮಸ್ಯೆಯೇ? “{s}”","s5a":"ಒಂದು ನಿರ್ದಿಷ್ಟ ಗುರಿಗೆ ಅಂಟುವುದರಿಂದ ಲಾಭಗಳು ಬರುತ್ತವೆ.","s5b":"ಸಮಸ್ಯೆಗಳಲ್ಲಿ ಅಡ್ಡ ಪರಿಣಾಮ ಮತ್ತು ವೆಚ್ಚ ಸೇರಿವೆ."
 }
},
kw:{
  en:{law:["monoclonal","hybridoma","myeloma","pregnancy test strip","antibody tag"],
    ex:{mouse:["making monoclonal","mouse","myeloma","hybridoma"],preg:["pregnancy test","hcg"],clinic:["disease marker","blood sample","diagnos"],research:["fluorescent","locate proteins","research"],cancer:["cancer cells","carrying a drug","cancer treatment"],debate:["advantages","side effects","disadvantages"]},
    param:{},
    mb:["monoclonal","hybridoma"],
    mmake:["hybridoma","myeloma","making monoclonal","mouse"],mpreg:["pregnancy"],mdiag:["disease marker","diagnos","fluorescent","locate"],mtreat:["cancer"],mpros:["advantages","side effects","disadvantages"],
    days:["day"],lev:["level","hcg","hormone","marker"]},
  es:{law:["monoclonal","hibridoma","mieloma","prueba de embarazo"],
    ex:{mouse:["fabricar anticuerpos","ratón","mieloma","hibridoma"],preg:["prueba de embarazo","hcg"],clinic:["marcador","muestra de sangre","diagnóstic"],research:["fluorescente","localizar proteínas","investigación"],cancer:["células cancerosas","cáncer"],debate:["ventajas","efectos secundarios"]},
    param:{},
    mb:["monoclonal","hibridoma"],
    mmake:["hibridoma","mieloma","ratón"],mpreg:["embarazo"],mdiag:["marcador","diagnóstic","fluorescente","localizar"],mtreat:["cáncer"],mpros:["ventajas","efectos secundarios"],
    days:["día","dia"],lev:["nivel","hcg","hormona"]},
  hi:{law:["एकक्लोनी","मोनोक्लोनल","संकर कोशिका","मायलोमा","गर्भावस्था परीक्षण"],
    ex:{mouse:["चूहे","संकर कोशिका","मायलोमा","बनाना"],preg:["गर्भावस्था परीक्षण","पट्टी"],clinic:["रोग संकेतक","रक्त का नमूना","निदान"],research:["प्रतिदीप्त","अनुसंधान"],cancer:["कैंसर कोशिका","कैंसर"],debate:["लाभ","दुष्प्रभाव"]},
    param:{},
    mb:["एकक्लोनी","मोनोक्लोनल","संकर कोशिका"],
    mmake:["संकर कोशिका","मायलोमा","चूहे"],mpreg:["गर्भावस्था"],mdiag:["संकेतक","निदान","प्रतिदीप्त","अनुसंधान"],mtreat:["कैंसर"],mpros:["लाभ","दुष्प्रभाव"],
    days:["दिन"],lev:["स्तर","हार्मोन"]},
  te:{law:["మోనోక్లోనల్","ఏకక్లోన","సంకర కణ","మైలోమా","గర్భ పరీక్ష"],
    ex:{mouse:["ఎలుక","సంకర కణ","మైలోమా","తయారీ"],preg:["గర్భ పరీక్ష","పట్టీ"],clinic:["వ్యాధి సూచిక","రక్త నమూనా","నిర్ధారణ"],research:["ప్రతిదీప్త","పరిశోధన"],cancer:["క్యాన్సర్ కణ","క్యాన్సర్"],debate:["లాభాలు","దుష్ప్రభావ"]},
    param:{},
    mb:["మోనోక్లోనల్","ఏకక్లోన","సంకర కణ"],
    mmake:["సంకర కణ","మైలోమా","ఎలుక"],mpreg:["గర్భ"],mdiag:["సూచిక","నిర్ధారణ","ప్రతిదీప్త","పరిశోధన"],mtreat:["క్యాన్సర్"],mpros:["లాభాలు","దుష్ప్రభావ"],
    days:["రోజు"],lev:["స్థాయి","హార్మోన్"]},
  ta:{law:["ஒற்றைப்படி எதிர்ப்பான்","மோனோக்ளோனல்","கலப்பு செல்","மைலோமா","கர்ப்ப சோதனை"],
    ex:{mouse:["எலி","கலப்பு செல்","மைலோமா","உருவாக்கு"],preg:["கர்ப்ப சோதனை","பட்டை"],clinic:["நோய்க் குறிப்பான்","இரத்த மாதிரி","கண்டறி"],research:["ஒளிரும்","ஆய்வு"],cancer:["புற்றுநோய் செல்","புற்றுநோய்"],debate:["நன்மைகள்","பக்க விளைவு"]},
    param:{},
    mb:["ஒற்றைப்படி","மோனோக்ளோனல்","கலப்பு செல்"],
    mmake:["கலப்பு செல்","மைலோமா","எலி"],mpreg:["கர்ப்ப"],mdiag:["குறிப்பான்","கண்டறி","ஒளிரும்","ஆய்வு"],mtreat:["புற்றுநோய்"],mpros:["நன்மைகள்","பக்க விளைவு"],
    days:["நாள்"],lev:["அளவு","ஹார்மோன்"]},
  kn:{law:["ಏಕಕ್ಲೋನ","ಮೊನೊಕ್ಲೋನಲ್","ಸಂಕರ ಕೋಶ","ಮೈಲೋಮಾ","ಗರ್ಭ ಪರೀಕ್ಷೆ"],
    ex:{mouse:["ಇಲಿ","ಸಂಕರ ಕೋಶ","ಮೈಲೋಮಾ","ತಯಾರಿಕೆ"],preg:["ಗರ್ಭ ಪರೀಕ್ಷೆ","ಪಟ್ಟಿ"],clinic:["ರೋಗ ಸೂಚಕ","ರಕ್ತದ ಮಾದರಿ","ಪತ್ತೆ"],research:["ಪ್ರತಿದೀಪಕ","ಸಂಶೋಧನೆ"],cancer:["ಕ್ಯಾನ್ಸರ್ ಕೋಶ","ಕ್ಯಾನ್ಸರ್"],debate:["ಲಾಭಗಳು","ಅಡ್ಡ ಪರಿಣಾಮ"]},
    param:{},
    mb:["ಏಕಕ್ಲೋನ","ಮೊನೊಕ್ಲೋನಲ್","ಸಂಕರ ಕೋಶ"],
    mmake:["ಸಂಕರ ಕೋಶ","ಮೈಲೋಮಾ","ಇಲಿ"],mpreg:["ಗರ್ಭ"],mdiag:["ಸೂಚಕ","ಪ್ರತಿದೀಪಕ","ಸಂಶೋಧನೆ"],mtreat:["ಕ್ಯಾನ್ಸರ್"],mpros:["ಲಾಭಗಳು","ಅಡ್ಡ ಪರಿಣಾಮ"],
    days:["ದಿನ"],lev:["ಮಟ್ಟ","ಹಾರ್ಮೋನ್"]}
}
});
})(window.TB);
