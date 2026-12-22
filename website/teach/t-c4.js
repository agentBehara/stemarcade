// C3, C4 & CAM Photosynthesis — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,arrow,pick}=TB;
const ID='c4', tx=TB.tr(ID);
const PATH=['🌾 C₃','🌽 C₄','🌵 🌙'], KEY=['c3','c4','cam'];
// a simple teaching model: gross rate peaks at an optimum temperature; C₃ loses a growing share to photorespiration as it gets hotter;
// water used per g of sugar (transpiration ratio) is lowest for CAM and rises with temperature for C₃ and C₄
const PAR={c3:{Pm:30,To:25,w:12,tr:600},c4:{Pm:45,To:34,w:11,tr:300},cam:{Pm:12,To:30,w:14,tr:80}};
const fix=p=>{ if(!PATH.includes(p.path)) p.path=PATH[0]; let T=+p.T; if(!isFinite(T)) T=30; p.T=clamp(T,10,45); return p; };
function model(k,T){ const P=PAR[k]||PAR.c3, pr=k==='c3'?clamp(0.1+0.015*(T-15),0.05,0.5):0.03, g=P.Pm*Math.exp(-Math.pow((T-P.To)/P.w,2)), net=g*(1-pr);
  const tr=P.tr*Math.max(0.3,1+(k==='cam'?0.01:0.04)*(T-25)); return {k,pr:pr*100,net,rel:net/45*100,tr}; }
TB.topic({
id:ID, subj:'bio', ord:61,
hint:[],
// C3/C4/CAM, Kranz, photorespiration, RuBisCO words: beat photosynthesis (limiting factors), transpiration (cactus) and crop yield (maize, rice)
route:[{kw:'cf',s:12}],
formula:'C₃: CO₂ + RuBP → 2 PGA · C₄: CO₂ + PEP → OAA',
params:{ path:{l:'p.path',choice:PATH}, T:{l:'p.T',u:'°C',min:10,max:45,step:1} },
examples:[
  {id:'rice',set:{path:'🌾 C₃',T:30}},
  {id:'cane',set:{path:'🌽 C₄',T:35}},
  {id:'cactus',set:{path:'🌵 🌙',T:40}},
  {id:'wheat',set:{path:'🌾 C₃',T:38}},
  {id:'desert',set:{path:'🌵 🌙',T:44}}
],
calc(p){ fix(p); const k=KEY[PATH.indexOf(p.path)], all=KEY.map(x=>model(x,p.T)); return Object.assign({all,T:p.T},model(k,p.T)); },
vals(p,r){ return [[tx('p.path'),tx('n.'+r.k)],[tx('p.T'),fmt(r.T)+' °C'],[tx('v.pr'),fmt(r.pr,0)+' %'],[tx('v.rel'),fmt(r.rel,0)+' %'],
  [tx('v.tr'),fmt(r.tr,0)+' g'],[tx('v.st'),tx('st.'+r.k)],[tx('v.fp'),tx('fp.'+r.k)],[tx('v.cv'),tx('cv.'+r.k)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ fix(p); const out=[], T=fmt(r.T), c3=r.all[0], c4=r.all[1], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={T,nm:S('n'+r.k),pr:fmt(r.pr,0),rel:fmt(r.rel,0),tr:fmt(r.tr,0),t3:fmt(c3.tr,0),t4:fmt(c4.tr,0)};
  out.push(S(['rice','cane','cactus','wheat','desert'].includes(ex.id)?ex.id:'gen')+' '+S('temp',v));
  out.push(S('rubisco'));
  out.push(S('k'+r.k,v));
  out.push(S('sugar',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const c3=r.all[0], c4=r.all[1];
  return [tx('t1',{n:tx('n.'+r.k),T:fmt(r.T),rel:fmt(r.rel,0),tr:fmt(r.tr,0)}),tx('t2.'+r.k,{pr:fmt(c3.pr,0),T:fmt(r.T)}),tx('t3.'+ex.id),tx('t4',{a:fmt(c3.tr,0),b:fmt(c4.tr,0)}),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, tt=fin?0:t, k=r.k, grow=fin?1:clamp((t%8)/3,0,1);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  const hot=clamp((r.T-10)/35,0,1);
  if(id==='cactus'){ c.fillStyle=`rgb(${40+60*(1-hot)},${40+40*(1-hot)},${90})`; c.fillRect(10,64,320,230); c.fillStyle='#e6c27a'; c.fillRect(10,294,320,236);
    c.fillStyle='#fffde7'; c.beginPath(); c.arc(260,120,22,0,7); c.fill(); c.fillStyle=`rgb(${40+60*(1-hot)},${40+40*(1-hot)},90)`; c.beginPath(); c.arc(250,112,20,0,7); c.fill();
    for(let i=0;i<12;i++){ c.fillStyle='rgba(255,255,255,'+(0.4+0.4*Math.sin(tt*2+i))+')'; c.fillRect(30+i*25,80+(i*37)%90,2,2); }
    c.fillStyle='#2e7d32'; rr(c,140,200,50,230,24); c.fill(); rr(c,90,260,34,90,16); c.fill(); rr(c,205,240,34,80,16); c.fill(); c.fillRect(110,330,40,16); c.fillRect(180,300,30,16);
    c.fillStyle='#ffffff'; for(let i=0;i<8;i++){ const y=220+i*26; c.fillRect(150,y,3,3); c.fillRect(176,y+12,3,3); }
    c.fillStyle='#90caf9'; for(let i=0;i<5;i++){ const f=((tt*0.4+i/5)%1); c.beginPath(); c.arc(60+i*50,190-f*20+f*70,4,0,7); c.fill(); } }
  else if(id==='desert'){ // Opuntia, a xerophyte: flat green stems (phylloclades) with spines, and a cut through its skin
    c.fillStyle=`rgb(255,${236-50*hot},${190-90*hot})`; c.fillRect(10,64,320,466); c.fillStyle='#ffb300'; c.beginPath(); c.arc(280,108,26+6*hot,0,7); c.fill();
    c.fillStyle='#e6b566'; c.beginPath(); c.moveTo(10,330); c.quadraticCurveTo(120,290,200,322); c.quadraticCurveTo(270,345,330,310); c.lineTo(330,530); c.lineTo(10,530); c.fill();
    c.strokeStyle='rgba(255,255,255,0.55)'; c.lineWidth=1.5; for(let i=0;i<4;i++){ const y=150+i*30; c.beginPath(); for(let x=200;x<=320;x+=8){ const yy=y+3*Math.sin(x*0.15+tt*4+i); x>200?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); }
    [[110,292,28,40,0],[80,232,22,32,-0.5],[142,228,22,33,0.45],[64,180,16,24,-0.3],[150,168,16,24,0.4]].forEach(([x,y,a,b,rt],i)=>{ c.save(); c.translate(x,y); c.rotate(rt);
      c.fillStyle='#689f38'; c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); c.ellipse(0,0,a,b,0,0,7); c.fill(); c.stroke();
      c.strokeStyle='#fffde7'; c.lineWidth=1.2; for(let j=0;j<6;j++){ const px=(j%2?0.35:-0.35)*a, py=(j/5-0.5)*1.3*b; c.beginPath(); c.moveTo(px,py); c.lineTo(px-6,py-5); c.moveTo(px,py); c.lineTo(px+6,py-5); c.moveTo(px,py); c.lineTo(px,py-7); c.stroke(); } c.restore(); });
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(156,142,9,0,7); c.fill(); c.fillStyle='#f57f17'; c.beginPath(); c.arc(156,142,4,0,7); c.fill();
    label(c,tx('c.pad'),250,206,THEME.good,12); label(c,tx('c.spine'),250,236,THEME.gold,12);
    // the cut: thick cuticle, a sunken stoma in a pit, water-storing cells
    c.fillStyle='#fffdf5'; rr(c,22,352,296,168,10); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=2; c.stroke();
    c.fillStyle='#ffca28'; c.fillRect(30,368,96,16); c.fillRect(176,368,134,16);
    c.fillStyle='#c5e1a5'; for(let x=30;x<126;x+=16) c.fillRect(x+1,385,14,13); for(let x=176;x<306;x+=16) c.fillRect(x+1,385,14,13);
    c.fillStyle='#ffca28'; c.fillRect(126,368,6,56); c.fillRect(170,368,6,56); c.fillStyle='#fff8e1'; c.fillRect(132,368,38,56);
    c.strokeStyle='#8d6e63'; c.lineWidth=1; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(133,376+i*9); c.lineTo(141,372+i*9); c.moveTo(169,376+i*9); c.lineTo(161,372+i*9); c.stroke(); }
    c.fillStyle='#43a047'; c.beginPath(); c.ellipse(144,428,9,5,0,0,7); c.ellipse(158,428,9,5,0,0,7); c.fill();
    c.fillStyle='rgba(66,165,245,0.85)'; const v=fin?0.5:(tt*0.3)%1; c.beginPath(); c.arc(151,424-50*v,3,0,7); c.fill();
    c.strokeStyle='#90caf9'; c.lineWidth=1.5; for(let i=0;i<9;i++){ c.beginPath(); c.arc(44+i*31,476+((i%2)?8:-4),13,0,7); c.stroke(); }
    label(c,tx('c.cut'),235,360,THEME.gold,11); label(c,tx('c.sunk'),235,420,THEME.good,11); label(c,tx('c.store'),170,506,THEME.vel,11); }
  else { c.fillStyle=`rgb(${150+100*hot},${200-20*hot},${240-120*hot})`; c.fillRect(10,64,320,230);
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(270,110,24+6*hot,0,7); c.fill();
    if(id==='rice'){ c.fillStyle='#4fc3f7'; c.fillRect(10,330,160,200); c.fillStyle='#8d6e63'; c.fillRect(170,330,160,200);
      for(let i=0;i<5;i++){ const x=30+i*30, sw=4*Math.sin(tt*1.5+i); c.strokeStyle='#7cb342'; c.lineWidth=3; for(let j=-1;j<=1;j++){ c.beginPath(); c.moveTo(x,360); c.quadraticCurveTo(x+j*8,320,x+j*14+sw,290); c.stroke(); } }
      for(let i=0;i<3;i++){ const x=200+i*45; c.strokeStyle='#558b2f'; c.lineWidth=6; c.beginPath(); c.moveTo(x,360); c.lineTo(x,220); c.stroke(); c.fillStyle='#9ccc65';
        c.beginPath(); c.ellipse(x+18,280,22,6,0.5+0.05*Math.sin(tt+i),0,7); c.ellipse(x-18,310,22,6,-0.5,0,7); c.fill(); c.fillStyle='#fdd835'; rr(c,x+4,250,9,26,4); c.fill(); }
      label(c,'C₃',90,470,'#0277bd',16); label(c,'C₄',250,470,'#33691e',16); }
    else if(id==='cane'){ c.fillStyle='#795548'; c.fillRect(10,420,320,110);
      for(let i=0;i<7;i++){ const x=30+i*44, sw=6*Math.sin(tt*1.2+i); c.strokeStyle='#9e9d24'; c.lineWidth=8; c.beginPath(); c.moveTo(x,430); c.lineTo(x+sw*0.3,190); c.stroke();
        c.strokeStyle='#6d6b17'; c.lineWidth=2; for(let j=0;j<6;j++){ c.beginPath(); c.moveTo(x-5,420-j*40); c.lineTo(x+5,420-j*40); c.stroke(); }
        c.strokeStyle='#7cb342'; c.lineWidth=3; c.beginPath(); c.moveTo(x,200); c.quadraticCurveTo(x+20,170,x+30+sw,190); c.moveTo(x,210); c.quadraticCurveTo(x-20,180,x-28+sw,200); c.stroke(); }
      c.fillStyle='#90a4ae'; c.fillRect(40,120,60,60); c.fillRect(78,90,12,40); c.fillStyle='rgba(236,239,241,0.8)'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(84+i*8,80-((tt*12+i*10)%40),7+i*2,0,7); c.fill(); } }
    else { c.fillStyle='#a1887f'; c.fillRect(10,440,320,90);
      for(let i=0;i<9;i++){ const x=25+i*35, sw=5*Math.sin(tt*1.6+i*0.7), droop=hot>0.7?14:4; c.strokeStyle='#c8a74a'; c.lineWidth=3; c.beginPath(); c.moveTo(x,450); c.quadraticCurveTo(x+sw,330,x+sw+droop,260); c.stroke();
        c.fillStyle='#e0b84c'; c.beginPath(); c.ellipse(x+sw+droop,250,6,18,0.2,0,7); c.fill(); }
      c.fillStyle='#ffffff'; rr(c,250,150,30,150,15); c.fill(); c.fillStyle='#e53935'; c.beginPath(); c.arc(265,300,14,0,7); c.fill(); c.fillRect(259,300-120*hot,12,120*hot); }
  }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- right top: the pathway in the selected plant type
  c.fillStyle=THEME.panel; rr(c,340,76,610,262,14); c.fill();
  label(c,tx('n.'+k),645,96,THEME.gold,15);
  const dot=(x,y,col,rad)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,rad||5,0,7); c.fill(); };
  const cyc=(x,y,R,lab)=>{ c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.arc(x,y,R,0.3,Math.PI*2-0.3); c.stroke(); const a=fin?0.3:tt*1.5;
    dot(x+R*Math.cos(a),y+R*Math.sin(a),THEME.good,6); label(c,lab,x,y,THEME.good,12); };
  const box=(x,y,w,h,lab,col)=>{ c.strokeStyle=col; c.lineWidth=3; rr(c,x,y,w,h,18); c.stroke(); label(c,lab,x+w/2,y+h-14,col,12); };
  if(k==='c3'){ box(380,116,540,206,tx('c.meso'),'#81c784');
    for(let i=0;i<6;i++){ const f=fin?(i+1)/7:((tt*0.35+i/6)%1); dot(390+f*230,170+10*Math.sin(i*2.1),THEME.vel); }
    label(c,'CO₂',405,140,THEME.vel,14); label(c,tx('c.rub'),640,170,THEME.gold,13); cyc(800,190,46,tx('c.calvin')); arrow(c,665,190,745,190,THEME.ink,'',3);
    const nO=Math.round(r.pr/6); for(let i=0;i<nO;i++){ const f=fin?0.5:((tt*0.5+i/Math.max(1,nO))%1); dot(560+60*Math.cos(i*1.7)+f*30,250+18*Math.sin(i*2.3)-f*40,THEME.force,4); }
    label(c,'O₂ → '+tx('c.pr')+' '+fmt(r.pr,0)+' %',560,286,THEME.force,13); label(c,'🍬',900,190,THEME.ink,16); }
  else if(k==='c4'){ box(370,116,260,206,tx('c.meso'),'#81c784'); box(650,116,280,206,tx('c.bs'),'#ffb74d');
    for(let i=0;i<5;i++){ const f=fin?(i+1)/6:((tt*0.35+i/5)%1); dot(380+f*140,175+12*Math.sin(i*2.1),THEME.vel); }
    label(c,'CO₂',400,140,THEME.vel,14); label(c,tx('c.pep'),500,220,THEME.gold,12);
    const f2=fin?1:((tt*0.5)%1); c.fillStyle='#ba68c8'; rr(c,540+f2*120,180,34,22,8); c.fill(); label(c,'4C',557+f2*120,166,'#ba68c8',12);
    for(let i=0;i<10;i++) dot(700+28*Math.cos(i*2.4)*(0.5+0.5*(i%3)/2),190+26*Math.sin(i*1.9)*(0.6),THEME.vel,4);
    label(c,'CO₂ ↑↑',700,240,THEME.vel,13); cyc(840,190,44,tx('c.calvin')); label(c,'🍬',900,280,THEME.ink,16); }
  else { const night=fin?true:(t%8)<4;
    box(370,116,270,206,'🌙 '+tx('c.night'),night?THEME.gold:THEME.muted); box(660,116,270,206,'☀ '+tx('c.day'),night?THEME.muted:THEME.gold);
    label(c,tx('c.open'),505,140,THEME.good,12); label(c,tx('c.shut'),795,140,THEME.force,12);
    for(let i=0;i<5;i++){ const f=fin?(i+1)/6:((tt*0.35+i/5)%1); dot(385+f*90,185+10*Math.sin(i*2.1),THEME.vel); }
    const fill=fin?1:night?(t%4)/4:1-((t%4)/4); c.fillStyle='rgba(186,104,200,0.25)'; c.beginPath(); c.arc(570,205,40,0,7); c.fill();
    c.fillStyle='#ba68c8'; c.beginPath(); c.arc(570,205,10+30*fill,0,7); c.fill(); label(c,tx('c.mal'),570,262,'#ba68c8',12);
    arrow(c,615,205,690,205,THEME.ink,'',3); label(c,'CO₂',730,205,THEME.vel,13); cyc(840,205,42,tx('c.calvin')); }
  // ---- right bottom: all three compared at this temperature
  c.fillStyle=THEME.panel; rr(c,340,346,610,184,14); c.fill();
  label(c,tx('c.rate'),490,366,THEME.ink,13); label(c,tx('c.water'),800,366,THEME.ink,13);
  r.all.forEach((m,i)=>{ const y=398+i*44, sel=m.k===k, col=sel?THEME.gold:THEME.muted;
    label(c,PATH[i],378,y,col,13);
    c.fillStyle=sel?THEME.good:'rgba(61,220,151,0.45)'; c.fillRect(420,y-10,200*clamp(m.rel/100,0,1)*grow,20); label(c,fmt(m.rel,0)+' %',630,y,col,12,'left');
    c.fillStyle=sel?THEME.vel:'rgba(57,208,255,0.4)'; c.fillRect(700,y-10,190*clamp(m.tr/900,0,1)*grow,20); label(c,fmt(m.tr,0)+' g',900,y,col,12,'left'); });
  readout(c,[tx('c.T',{T:fmt(r.T)}),tx('c.ro',{rel:fmt(r.rel,0),tr:fmt(r.tr,0)})],560,8);
},
problems(p,r){ fix(p);
  const W=r.tr*100;
  const cur={from:true,q:tx('q1',{n:tx('n.'+r.k),T:fmt(r.T),w:fmt(r.tr,0)}),steps:[tx('s1a',{w:fmt(r.tr,0),W:fmt(Math.round(r.tr)*100)}),tx('s1b',{T:fmt(r.T),pr:fmt(r.pr,0)})],ans:tx('a1',{kg:fmt(Math.round(r.tr)*100/1000,1),pr:fmt(r.pr,0)})};
  const n=pick([1,2,3,5,10]);
  const q2={q:tx('q2',{n}),steps:[tx('s2a',{n,c:6*n}),tx('s2b',{n,a:18*n,c:6*n,x:30*n})],ans:tx('a2',{c:6*n,x:30*n})};
  const m=pick([2,4,5,8,10]);
  const q3={q:tx('q3',{m}),steps:[tx('s3a',{m,a:m*600,b:m*300}),`${m*600} − ${m*300} = ${m*300}`],ans:tx('a3',{d:m*300})};
  const cl=pick(['kranz','night','pga']), ak={kranz:'c4',night:'cam',pga:'c3'}[cl];
  const q4={q:tx('q4.'+cl),steps:[tx('s4.'+cl),tx('s4b')],ans:tx('n.'+ak)};
  const g5=pick([1,2,3,5]), n5=6*g5;
  const q5={q:tx('q5',{n:n5,g:g5}),steps:[tx('s5a'),`${n5} × 3 = ${3*n5};  ${n5} × 2 = ${2*n5}`],ans:tx('a5',{a:3*n5,b:2*n5})};
  const k6=pick(['carb','red','regen']);
  const q6={q:tx('q6.'+k6),steps:[tx('s6a'),tx('s6.'+k6)],ans:tx('a6.'+k6)};
  const i7=pick([0,1,2,3]);
  const q7={q:tx('q7',{x:tx('ad.'+i7)}),steps:[tx('s7a'),tx('ad.e'+i7)],ans:tx('ad.a'+i7)};
  return [cur,q2,q3,q4,q5,q6,q7];
},
// Opuntia / xerophyte / sunken-stomata words pick the desert example even when "desert" or "cactus" (the CAM example's words) is also there
pickEx(x){ const K=this.KW||{}; return (K.xero||[]).some(w=>x.q.includes(w))?this.examples.find(e=>e.id==='desert'):null; },
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  const at=l=>{ let b=-1; (l||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(b<0||i<b)) b=i; }); return b; };   // the plant type named first wins
  const hit=[[PATH[0],at(K.c3w)],[PATH[1],at(K.c4w)],[PATH[2],at(K.camw)]].filter(h=>h[1]>=0).sort((a,b)=>a[1]-b[1]);
  if(hit.length) setP('path',hit[0][0]);
  const free=nums.filter(n=>!n.kind||n.kind==='angle'); let done=false;
  nums.forEach(n=>{ if(done) return; const after=raw.slice(n.at+String(n.v).length,n.at+String(n.v).length+12);
    if(n.kind==='angle'||/^\s*(°|º|deg|degree|grado)/.test(after)||(!n.kind&&free.length===1&&n.v>=10&&n.v<=45)){ setP('T',n.v); n.kind='used'; done=true; } }); },
tests:[
  ["en","desert plant adaptations: Opuntia (prickly pear) with spines, thick cuticle and sunken stomata at 44 °C","desert",{"path":"🌵 🌙","T":44}],
  ["en","xerophyte adaptations: phylloclade, sunken stomata, CAM","desert",{"path":"🌵 🌙"}],
  ["es","adaptaciones de las plantas del desierto: nopal (Opuntia) con espinas, cutícula gruesa y estomas hundidos, 44 grados","desert",{"path":"🌵 🌙","T":44}],
  ["hi","मरुद्भिद अनुकूलन: ओपंशिया में काँटे, मोटी उपत्वचा और धँसे रंध्र, 44 डिग्री","desert",{"path":"🌵 🌙","T":44}],
  ["te","ఎడారి మొక్క అనుకూలనాలు: నాగజెముడు ముళ్ళు, దళసరి అవభాసిని, మునిగిన పత్రరంధ్రాలు, 44 డిగ్రీలు","desert",{"path":"🌵 🌙","T":44}],
  ["ta","வறண்ட நிலத் தாவரத் தகவமைப்பு: சப்பாத்திக்கள்ளி முட்கள், தடித்த கியூட்டிக்கிள், குழிந்த இலைத்துளைகள், 44 டிகிரி","desert",{"path":"🌵 🌙","T":44}],
  ["kn","ಮರುಭೂಮಿ ಸಸ್ಯದ ಹೊಂದಾಣಿಕೆಗಳು: ಒಪಂಶಿಯಾ ಮುಳ್ಳುಗಳು, ದಪ್ಪ ಹೊರಪೊರೆ, ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರಗಳು, 44 ಡಿಗ್ರಿ","desert",{"path":"🌵 🌙","T":44}],
  ["en","rice (C3) next to maize (C4) at 30 °C: which photosynthesis pathway?","rice",{"path":"🌾 C₃","T":30}],
  ["en","sugarcane field, C4 plant with Kranz anatomy, 35 °C","cane",{"path":"🌽 C₄","T":35}],
  ["en","CAM plant: cactus opens its stomata at night, desert day 40 °C","cactus",{"path":"🌵 🌙","T":40}],
  ["en","wheat in a hot summer at 38 °C: photorespiration in a C3 crop","wheat",{"path":"🌾 C₃","T":38}],
  ["es","caña de azúcar, planta C4 con anatomía Kranz, a 35 grados","cane",{"path":"🌽 C₄","T":35}],
  ["es","trigo en verano caluroso a 38 grados: fotorrespiración en una planta C3","wheat",{"path":"🌾 C₃","T":38}],
  ["hi","नागफनी कैम पौधा, रात में रंध्र खुलते हैं, 40 डिग्री","cactus",{"path":"🌵 🌙","T":40}],
  ["hi","गन्ना C4 पौधा, क्रैंज़ शारीरिकी, 35 डिग्री","cane",{"path":"🌽 C₄","T":35}],
  ["te","వేసవిలో గోధుమ, 38 డిగ్రీలు, కాంతి శ్వాసక్రియ","wheat",{"path":"🌾 C₃","T":38}],
  ["te","వరి C3, మొక్కజొన్న C4 పక్కపక్కనే, 30 డిగ్రీలు","rice",{"path":"🌾 C₃","T":30}],
  ["ta","கரும்பு C4 தாவரம், கிரான்ஸ் அமைப்பு, 35 டிகிரி","cane",{"path":"🌽 C₄","T":35}],
  ["ta","கள்ளி காம் தாவரம், இரவில் இலைத்துளைகள் திறக்கும், 40 டிகிரி","cactus",{"path":"🌵 🌙","T":40}],
  ["kn","ಕಬ್ಬು C4 ಸಸ್ಯ, ಕ್ರಾಂಜ್ ರಚನೆ, 35 ಡಿಗ್ರಿ","cane",{"path":"🌽 C₄","T":35}],
  ["kn","ಬೇಸಿಗೆಯಲ್ಲಿ ಗೋಧಿ, 38 ಡಿಗ್ರಿ, ದ್ಯುತಿ ಉಸಿರಾಟ","wheat",{"path":"🌾 C₃","T":38}]
],
i18n:{
 en:{
  "sw.nc3":"C₃ plant","sw.nc4":"C₄ plant","sw.ncam":"CAM plant","sw.rice":"On a farm, rice grows next to maize.","sw.cane":"Sugarcane grows in a field near a sugar mill.","sw.cactus":"A cactus stands in the desert.","sw.wheat":"Wheat grows through a summer heat wave.","sw.desert":"An Opuntia cactus grows in a hot desert.","sw.gen":"A plant grows in the sun.","sw.temp":"Temperature: {T} °C (degrees Celsius). The board shows a <b>{nm}</b>.","sw.rubisco":"Plants build sugar from CO₂ (carbon dioxide) with a helper protein, RuBisCO. In heat it often grabs O₂ (oxygen) by mistake and wastes carbon: <b>photorespiration</b>.","sw.kc3":"A C₃ plant (like rice or wheat) has no trick, so at {T} °C it loses <b>{pr} %</b> of its carbon to this mistake.","sw.kc4":"A C₄ plant (like maize or sugarcane) first traps CO₂ in a 4-carbon acid and pumps it to inner cells, so RuBisCO is packed with CO₂: only <b>{pr} %</b> is lost.","sw.kcam":"A CAM plant (like a cactus) opens its stomata (leaf pores) only at night and stores the CO₂ as an acid. By day it uses it with pores shut: only <b>{pr} %</b> is lost.","sw.sugar":"So it makes sugar at <b>{rel} %</b> of the best C₄ rate and uses {tr} g of water for each 1 g of sugar. (At {T} °C: C₃ {t3} g, C₄ {t4} g.)","sw.try":"Try it: switch the plant type or raise the temperature, and compare the three bars for \"net photosynthesis\" and \"water per g of sugar\".",
  "ex.desert":"🌵 Opuntia in a hot desert: xerophyte","c.set.desert":"Desert by day: Opuntia","c.pad":"flat green stem","c.spine":"leaves → spines","c.cut":"thick waxy cuticle","c.sunk":"sunken stoma","c.store":"water-storing cells","t3.desert":"Desert plants (xerophytes) such as Opuntia save water: a thick waxy cuticle, stomata sunk in pits, leaves reduced to spines while a flat green stem (phylloclade) makes the food, water-storing tissue, and the CAM pathway that opens stomata only at night.","t6":"Adaptations to dry places: plants cut water loss (cuticle, sunken stomata, spines, CAM) and store water; desert animals such as the kangaroo rat get water from food and make very concentrated urine.","q7":"A desert plant such as Opuntia has {x}. How does this help it survive in the desert?","s7a":"Desert plants (xerophytes) must save water: each feature cuts water loss, stores water or lets the plant take in CO₂ when it is cool.","ad.0":"a thick, waxy cuticle","ad.1":"stomata sunk in pits","ad.2":"leaves reduced to spines and a flat green stem (phylloclade)","ad.3":"the CAM pathway","ad.e0":"Wax is waterproof, so less water evaporates through the surface.","ad.e1":"Still, moist air stays trapped in the pit, so water vapour diffuses out more slowly.","ad.e2":"Spines have almost no surface to lose water and keep animals away; the green stem does the photosynthesis.","ad.e3":"Stomata open at night when it is cool; CO₂ is stored as malic acid and used by day with the stomata shut.","ad.a0":"It cuts water loss through the surface.","ad.a1":"Less water is lost through the stomata.","ad.a2":"Little surface loses little water; the stem makes the food.","ad.a3":"It takes in CO₂ at night, losing far less water.",
  "t5":"Calvin cycle (C₃ pathway, in the stroma; traced by Melvin Calvin with ¹⁴C): 1 carboxylation: RuBisCO joins CO₂ to RuBP (5C) → 2 molecules of 3-PGA (3C); 2 reduction: ATP and NADPH turn PGA into triose phosphate (G3P), some of which makes sugar; 3 regeneration: more ATP rebuilds RuBP. Each CO₂ fixed costs 3 ATP + 2 NADPH, so one glucose needs 6 turns: 18 ATP + 12 NADPH.",
  "q5":"How much ATP and NADPH does the Calvin cycle use to fix {n} CO₂ molecules (enough for {g} glucose)?",
  "s5a":"Each CO₂ fixed needs 3 ATP + 2 NADPH",
  "a5":"{a} ATP and {b} NADPH",
  "q6.carb":"RuBisCO joins CO₂ to a 5-carbon acceptor, and the 6-carbon product splits at once into two 3-carbon acids. Which stage of the Calvin cycle?",
  "q6.red":"ATP and NADPH from the light reactions convert 3-PGA into triose phosphate. Which stage of the Calvin cycle?",
  "q6.regen":"Triose phosphate molecules are rearranged, using ATP, to rebuild the CO₂ acceptor. Which stage of the Calvin cycle?",
  "s6a":"Order: carboxylation → reduction → regeneration",
  "s6.carb":"CO₂ + RuBP → 2 PGA",
  "s6.red":"PGA → G3P uses 2 ATP + 2 NADPH per CO₂",
  "s6.regen":"G3P → RuBP uses 1 ATP per CO₂",
  "a6.carb":"carboxylation",
  "a6.red":"reduction",
  "a6.regen":"regeneration of RuBP",
  "name":"C3, C4 & CAM Photosynthesis","short":"C₃ · C₄ · CAM",
  "fsub":"C₃ plants fix CO₂ straight into a 3-carbon acid with RuBisCO; C₄ plants first make a 4-carbon acid and pump CO₂ to the bundle sheath; CAM plants take in CO₂ at night",
  "idea":"All plants use the Calvin cycle, but they capture CO₂ in different ways. In hot, bright, dry weather RuBisCO grabs O₂ instead of CO₂ (photorespiration) and wastes carbon. C₄ plants such as maize and sugarcane concentrate CO₂ around RuBisCO in bundle-sheath cells; CAM plants such as cacti open their stomata only at night, saving water.",
  "p.path":"plant type","p.T":"temperature",
  "ex.rice":"🌾 Rice beside maize in a farm","ex.cane":"🎋 Sugarcane field near a sugar mill","ex.cactus":"🌵 A cactus in the desert at night","ex.wheat":"🌾 Wheat in a hot summer",
  "n.c3":"C₃ plant","n.c4":"C₄ plant","n.cam":"CAM plant",
  "v.pr":"carbon lost to photorespiration","v.rel":"net photosynthesis (best C₄ = 100 %)","v.tr":"water used per g of sugar","v.st":"stomata open","v.fp":"first product","v.cv":"Calvin cycle in",
  "st.c3":"by day","st.c4":"by day (less wide)","st.cam":"at night",
  "fp.c3":"3-carbon acid (PGA)","fp.c4":"4-carbon acid (OAA)","fp.cam":"4-carbon malic acid, stored",
  "cv.c3":"mesophyll cells","cv.c4":"bundle-sheath cells","cv.cam":"mesophyll cells, by day",
  "t1":"A {n} at {T} °C: net photosynthesis {rel} % of the best C₄ rate, using {tr} g of water for every gram of sugar.",
  "t2.c3":"RuBisCO also grabs O₂. At {T} °C about {pr} % of the carbon a C₃ plant fixes is lost again by photorespiration, and the loss grows as it gets hotter.",
  "t2.c4":"PEP carboxylase grabs CO₂ (never O₂) into a 4-carbon acid, which carries it to the bundle sheath; there CO₂ is so concentrated that photorespiration almost stops. A C₃ plant at {T} °C would lose {pr} %.",
  "t2.cam":"Stomata open in the cool night: CO₂ is stored as malic acid in the vacuole. By day the stomata stay shut and the acid releases CO₂ to the Calvin cycle, so very little water is lost.",
  "t3.rice":"Rice and wheat are C₃ crops; maize, sorghum and millets are C₄. In the same hot field, maize usually grows faster and needs less water per kilogram of grain.",
  "t3.cane":"Sugarcane is one of the most productive crops on Earth: as a C₄ plant it keeps photosynthesising fast in strong tropical sun and heat.",
  "t3.cactus":"Cacti, pineapple and aloe are CAM plants. Opening stomata only at night keeps water loss tiny in the desert, but growth is slow.",
  "t3.wheat":"Wheat is a C₃ crop: a heat wave at grain filling raises photorespiration and cuts the harvest. This is why scientists try to breed heat-tolerant wheat.",
  "t4":"Ask: a C₃ crop uses about {a} g of water per gram of sugar here and a C₄ crop about {b} g. Which would you grow where water is scarce, and why?",
  "c.set.rice":"Farm: rice and maize","c.set.cane":"Sugarcane field","c.set.cactus":"Desert at night","c.set.wheat":"Wheat: heat wave",
  "c.meso":"mesophyll cell","c.bs":"bundle-sheath cell","c.rub":"RuBisCO","c.pep":"PEP carboxylase","c.calvin":"Calvin cycle","c.pr":"photorespiration",
  "c.night":"night","c.day":"day","c.open":"stomata open","c.shut":"stomata shut","c.mal":"malic acid stored",
  "c.rate":"net photosynthesis","c.water":"water per g of sugar","c.T":"temperature: {T} °C","c.ro":"rate {rel} % · water {tr} g per g",
  "q1":"On the board: a {n} at {T} °C uses {w} g of water per gram of sugar. How much water does it use to make 100 g of sugar, and what share of fixed carbon would a C₃ plant lose to photorespiration?",
  "s1a":"water = {w} g × 100 = {W} g",
  "s1b":"photorespiration in a C₃ plant at {T} °C ≈ {pr} %",
  "a1":"about {kg} kg of water; {pr} %",
  "q2":"The Calvin cycle needs 6 CO₂ and 18 ATP for each glucose. A C₄ plant spends 2 more ATP for every CO₂ it pumps. How many CO₂ and ATP does it need to make {n} glucose?",
  "s2a":"CO₂ = 6 × {n} = {c}",
  "s2b":"ATP = 18 × {n} + 2 × {c} = {a} + {c} × 2 = {x}",
  "a2":"{c} CO₂ and {x} ATP",
  "q3":"One hectare of crop makes {m} t of dry matter. A C₃ crop uses 600 t of water per t and a C₄ crop 300 t. How much water does the C₄ crop save?",
  "s3a":"C₃: {m} × 600 = {a} t; C₄: {m} × 300 = {b} t",
  "a3":"{d} t of water (about {d} m³)",
  "q4.kranz":"A leaf has a ring of large bundle-sheath cells full of chloroplasts around each vein (Kranz anatomy). Which type of plant is it?",
  "q4.night":"A desert plant opens its stomata only at night and its sap becomes more acidic by morning. Which type of plant is it?",
  "q4.pga":"In an experiment the first stable product of CO₂ fixation is a 3-carbon acid. Which type of plant is it?",
  "s4.kranz":"Kranz anatomy keeps the Calvin cycle in the bundle sheath, where CO₂ is concentrated",
  "s4.night":"CO₂ taken in at night is stored as malic acid, which makes the sap acidic",
  "s4.pga":"RuBisCO fixes CO₂ directly into 3-phosphoglycerate (3 carbons)",
  "s4b":"So the plant type is:"
 },
 es:{
  "sw.nc3":"planta C₃","sw.nc4":"planta C₄","sw.ncam":"planta CAM","sw.rice":"En una granja, el arroz crece junto al maíz.","sw.cane":"La caña de azúcar crece en un campo cerca de un ingenio.","sw.cactus":"Un cactus se alza en el desierto.","sw.wheat":"El trigo crece durante una ola de calor de verano.","sw.desert":"Un nopal (Opuntia) crece en un desierto caluroso.","sw.gen":"Una planta crece al sol.","sw.temp":"Temperatura: {T} °C (grados Celsius). La pizarra muestra una <b>{nm}</b>.","sw.rubisco":"Las plantas fabrican azúcar con CO₂ (dióxido de carbono) gracias a una proteína ayudante, la RuBisCO. Con calor, a menudo atrapa O₂ (oxígeno) por error y desperdicia carbono: la <b>fotorrespiración</b>.","sw.kc3":"Una planta C₃ (como el arroz o el trigo) no tiene ningún truco, así que a {T} °C pierde el <b>{pr} %</b> de su carbono por este error.","sw.kc4":"Una planta C₄ (como el maíz o la caña de azúcar) primero atrapa el CO₂ en un ácido de 4 carbonos y lo bombea a células interiores, así que la RuBisCO queda rodeada de CO₂: solo se pierde el <b>{pr} %</b>.","sw.kcam":"Una planta CAM (como un cactus) abre sus estomas (poros de la hoja) solo de noche y guarda el CO₂ como un ácido. De día lo usa con los poros cerrados: solo se pierde el <b>{pr} %</b>.","sw.sugar":"Así que fabrica azúcar al <b>{rel} %</b> del mejor ritmo C₄ y gasta {tr} g de agua por cada 1 g de azúcar. (A {T} °C: C₃ {t3} g, C₄ {t4} g.)","sw.try":"Pruébalo: cambia el tipo de planta o sube la temperatura y compara las tres barras de \"fotosíntesis neta\" y \"agua por g de azúcar\".",
  "ex.desert":"🌵 Nopal en un desierto caluroso: xerófita","c.set.desert":"Desierto de día: nopal","c.pad":"tallo verde plano","c.spine":"hojas → espinas","c.cut":"cutícula gruesa y cerosa","c.sunk":"estoma hundido","c.store":"células que guardan agua","t3.desert":"Las plantas del desierto (xerófitas) como el nopal ahorran agua: cutícula gruesa y cerosa, estomas hundidos en hoyos, hojas convertidas en espinas mientras un tallo verde y plano (filocladio) fabrica el alimento, tejido que guarda agua y la vía CAM, que abre los estomas solo de noche.","t6":"Adaptaciones a lugares secos: las plantas reducen la pérdida de agua (cutícula, estomas hundidos, espinas, CAM) y la almacenan; animales del desierto como la rata canguro obtienen agua del alimento y producen orina muy concentrada.","q7":"Una planta del desierto como el nopal tiene {x}. ¿Cómo le ayuda a sobrevivir en el desierto?","s7a":"Las xerófitas deben ahorrar agua: cada rasgo reduce la pérdida de agua, la almacena o permite tomar CO₂ cuando hace fresco.","ad.0":"una cutícula gruesa y cerosa","ad.1":"estomas hundidos en hoyos","ad.2":"hojas convertidas en espinas y un tallo verde y plano (filocladio)","ad.3":"la vía CAM","ad.e0":"La cera es impermeable, así que se evapora menos agua por la superficie.","ad.e1":"El aire húmedo queda atrapado en el hoyo, así que el vapor de agua sale más despacio.","ad.e2":"Las espinas casi no tienen superficie para perder agua y alejan a los animales; el tallo verde hace la fotosíntesis.","ad.e3":"Los estomas se abren de noche, cuando hace fresco; el CO₂ se guarda como ácido málico y se usa de día con los estomas cerrados.","ad.a0":"Reduce la pérdida de agua por la superficie.","ad.a1":"Se pierde menos agua por los estomas.","ad.a2":"Poca superficie pierde poca agua; el tallo fabrica el alimento.","ad.a3":"Toma CO₂ de noche y pierde mucha menos agua.",
  "t5":"Ciclo de Calvin (vía C₃, en el estroma; seguido por Melvin Calvin con ¹⁴C): 1 carboxilación: la RuBisCO une el CO₂ a la RuBP (5C) → 2 moléculas de 3-PGA (3C); 2 reducción: el ATP y el NADPH convierten el PGA en triosa fosfato (G3P), parte del cual forma azúcar; 3 regeneración: más ATP reconstruye la RuBP. Cada CO₂ fijado cuesta 3 ATP + 2 NADPH, así que una glucosa necesita 6 vueltas: 18 ATP + 12 NADPH.",
  "q5":"¿Cuánto ATP y NADPH usa el ciclo de Calvin para fijar {n} moléculas de CO₂ (suficiente para {g} glucosa)?",
  "s5a":"Cada CO₂ fijado necesita 3 ATP + 2 NADPH",
  "a5":"{a} ATP y {b} NADPH",
  "q6.carb":"La RuBisCO une el CO₂ a un aceptor de 5 carbonos, y el producto de 6 carbonos se parte enseguida en dos ácidos de 3 carbonos. ¿Qué fase del ciclo de Calvin?",
  "q6.red":"El ATP y el NADPH de las reacciones luminosas convierten el 3-PGA en triosa fosfato. ¿Qué fase del ciclo de Calvin?",
  "q6.regen":"Las triosas fosfato se reorganizan, gastando ATP, para rehacer el aceptor de CO₂. ¿Qué fase del ciclo de Calvin?",
  "s6a":"Orden: carboxilación → reducción → regeneración",
  "s6.carb":"CO₂ + RuBP → 2 PGA",
  "s6.red":"PGA → G3P gasta 2 ATP + 2 NADPH por CO₂",
  "s6.regen":"G3P → RuBP gasta 1 ATP por CO₂",
  "a6.carb":"carboxilación",
  "a6.red":"reducción",
  "a6.regen":"regeneración de la RuBP",
  "name":"Fotosíntesis C3, C4 y CAM","short":"C₃ · C₄ · CAM",
  "fsub":"las plantas C₃ fijan el CO₂ directamente en un ácido de 3 carbonos con la RuBisCO; las C₄ forman antes un ácido de 4 carbonos y bombean CO₂ a la vaina del haz; las CAM captan CO₂ de noche",
  "idea":"Todas las plantas usan el ciclo de Calvin, pero captan el CO₂ de formas distintas. Con calor, mucha luz y sequía, la RuBisCO atrapa O₂ en lugar de CO₂ (fotorrespiración) y se pierde carbono. Las plantas C₄, como el maíz y la caña de azúcar, concentran CO₂ junto a la RuBisCO en las células de la vaina del haz; las CAM, como los cactus, abren los estomas solo de noche y ahorran agua.",
  "p.path":"tipo de planta","p.T":"temperatura",
  "ex.rice":"🌾 Arroz junto a maíz en una granja","ex.cane":"🎋 Campo de caña cerca de un ingenio","ex.cactus":"🌵 Un cactus en el desierto de noche","ex.wheat":"🌾 Trigo en un verano caluroso",
  "n.c3":"planta C₃","n.c4":"planta C₄","n.cam":"planta CAM",
  "v.pr":"carbono perdido por fotorrespiración","v.rel":"fotosíntesis neta (mejor C₄ = 100 %)","v.tr":"agua usada por g de azúcar","v.st":"estomas abiertos","v.fp":"primer producto","v.cv":"ciclo de Calvin en",
  "st.c3":"de día","st.c4":"de día (menos abiertos)","st.cam":"de noche",
  "fp.c3":"ácido de 3 carbonos (PGA)","fp.c4":"ácido de 4 carbonos (OAA)","fp.cam":"ácido málico (4 carbonos), guardado",
  "cv.c3":"células del mesófilo","cv.c4":"células de la vaina del haz","cv.cam":"mesófilo, de día",
  "t1":"Una {n} a {T} °C: fotosíntesis neta del {rel} % de la mejor C₄, con {tr} g de agua por cada gramo de azúcar.",
  "t2.c3":"La RuBisCO también atrapa O₂. A {T} °C, cerca del {pr} % del carbono que fija una planta C₃ se pierde por fotorrespiración, y la pérdida crece con el calor.",
  "t2.c4":"La PEP carboxilasa atrapa CO₂ (nunca O₂) en un ácido de 4 carbonos que lo lleva a la vaina del haz; allí el CO₂ está tan concentrado que la fotorrespiración casi se detiene. Una planta C₃ a {T} °C perdería el {pr} %.",
  "t2.cam":"Los estomas se abren en la noche fresca: el CO₂ se guarda como ácido málico en la vacuola. De día los estomas siguen cerrados y el ácido libera CO₂ al ciclo de Calvin, así que se pierde muy poca agua.",
  "t3.rice":"El arroz y el trigo son cultivos C₃; el maíz, el sorgo y el mijo son C₄. En el mismo campo caluroso, el maíz suele crecer más rápido y necesita menos agua por kilo de grano.",
  "t3.cane":"La caña de azúcar es uno de los cultivos más productivos del planeta: como planta C₄ sigue haciendo fotosíntesis rápida con sol y calor tropicales.",
  "t3.cactus":"Los cactus, la piña y el aloe son plantas CAM. Abrir los estomas solo de noche reduce mucho la pérdida de agua en el desierto, pero crecen despacio.",
  "t3.wheat":"El trigo es un cultivo C₃: una ola de calor durante el llenado del grano aumenta la fotorrespiración y reduce la cosecha. Por eso se buscan variedades de trigo tolerantes al calor.",
  "t4":"Pregunta: aquí un cultivo C₃ usa unos {a} g de agua por gramo de azúcar y uno C₄ unos {b} g. ¿Cuál sembrarías donde falta agua y por qué?",
  "c.set.rice":"Granja: arroz y maíz","c.set.cane":"Campo de caña","c.set.cactus":"Desierto de noche","c.set.wheat":"Trigo: ola de calor",
  "c.meso":"célula del mesófilo","c.bs":"célula de la vaina","c.rub":"RuBisCO","c.pep":"PEP carboxilasa","c.calvin":"ciclo de Calvin","c.pr":"fotorrespiración",
  "c.night":"noche","c.day":"día","c.open":"estomas abiertos","c.shut":"estomas cerrados","c.mal":"ácido málico guardado",
  "c.rate":"fotosíntesis neta","c.water":"agua por g de azúcar","c.T":"temperatura: {T} °C","c.ro":"tasa {rel} % · agua {tr} g por g",
  "q1":"En la pizarra: una {n} a {T} °C usa {w} g de agua por gramo de azúcar. ¿Cuánta agua usa para fabricar 100 g de azúcar y qué parte del carbono fijado perdería una planta C₃ por fotorrespiración?",
  "s1a":"agua = {w} g × 100 = {W} g",
  "s1b":"fotorrespiración de una planta C₃ a {T} °C ≈ {pr} %",
  "a1":"unos {kg} kg de agua; {pr} %",
  "q2":"El ciclo de Calvin necesita 6 CO₂ y 18 ATP por cada glucosa. Una planta C₄ gasta 2 ATP más por cada CO₂ que bombea. ¿Cuántos CO₂ y ATP necesita para fabricar {n} glucosas?",
  "s2a":"CO₂ = 6 × {n} = {c}",
  "s2b":"ATP = 18 × {n} + 2 × {c} = {a} + {c} × 2 = {x}",
  "a2":"{c} CO₂ y {x} ATP",
  "q3":"Una hectárea de cultivo produce {m} t de materia seca. Un cultivo C₃ usa 600 t de agua por t y uno C₄ 300 t. ¿Cuánta agua ahorra el cultivo C₄?",
  "s3a":"C₃: {m} × 600 = {a} t; C₄: {m} × 300 = {b} t",
  "a3":"{d} t de agua (unos {d} m³)",
  "q4.kranz":"Una hoja tiene un anillo de grandes células de la vaina del haz llenas de cloroplastos alrededor de cada nervio (anatomía Kranz). ¿Qué tipo de planta es?",
  "q4.night":"Una planta del desierto abre los estomas solo de noche y su savia se vuelve más ácida por la mañana. ¿Qué tipo de planta es?",
  "q4.pga":"En un experimento, el primer producto estable de la fijación de CO₂ es un ácido de 3 carbonos. ¿Qué tipo de planta es?",
  "s4.kranz":"La anatomía Kranz deja el ciclo de Calvin en la vaina del haz, donde el CO₂ está concentrado",
  "s4.night":"El CO₂ captado de noche se guarda como ácido málico, que acidifica la savia",
  "s4.pga":"La RuBisCO fija el CO₂ directamente en 3-fosfoglicerato (3 carbonos)",
  "s4b":"Así que el tipo de planta es:"
 },
 hi:{
  "sw.nc3":"C₃ पौधा","sw.nc4":"C₄ पौधा","sw.ncam":"कैम पौधा","sw.rice":"एक खेत में धान मक्का के पास उगता है।","sw.cane":"चीनी मिल के पास एक खेत में गन्ना उगता है।","sw.cactus":"रेगिस्तान में एक नागफनी खड़ी है।","sw.wheat":"गर्मी की लू के बीच गेहूँ उगता है।","sw.desert":"एक ओपंशिया नागफनी गर्म रेगिस्तान में उगती है।","sw.gen":"एक पौधा धूप में उगता है।","sw.temp":"तापमान: {T} °C (डिग्री सेल्सियस)। बोर्ड पर है: <b>{nm}</b>।","sw.rubisco":"पौधे एक सहायक प्रोटीन, रूबिस्को, की मदद से CO₂ (कार्बन डाइऑक्साइड) से शर्करा बनाते हैं। गर्मी में यह अक्सर ग़लती से O₂ (ऑक्सीजन) पकड़ लेता है और कार्बन बर्बाद करता है: इसे <b>प्रकाशश्वसन</b> कहते हैं।","sw.kc3":"C₃ पौधे (जैसे धान या गेहूँ) के पास कोई तरकीब नहीं है, इसलिए {T} °C पर वह इस ग़लती से अपना <b>{pr} %</b> कार्बन खो देता है।","sw.kc4":"C₄ पौधा (जैसे मक्का या गन्ना) पहले CO₂ को 4-कार्बन वाले अम्ल में पकड़ता है और भीतरी कोशिकाओं तक पंप करता है, इसलिए रूबिस्को के पास CO₂ भरा रहता है: केवल <b>{pr} %</b> नुकसान।","sw.kcam":"कैम पौधा (जैसे नागफनी) अपने रंध्र (पत्ती के छिद्र) केवल रात में खोलता है और CO₂ को अम्ल के रूप में जमा करता है। दिन में छिद्र बंद रखकर उसका उपयोग करता है: केवल <b>{pr} %</b> नुकसान।","sw.sugar":"इसलिए यह सबसे अच्छी C₄ दर की <b>{rel} %</b> पर शर्करा बनाता है और हर 1 g शर्करा के लिए {tr} g पानी ख़र्च करता है। ({T} °C पर: C₃ {t3} g, C₄ {t4} g।)","sw.try":"करके देखें: पौधे का प्रकार बदलें या तापमान बढ़ाएँ, और \"शुद्ध प्रकाश संश्लेषण\" और \"प्रति g शर्करा पानी\" की तीनों पट्टियों की तुलना करें।",
  "ex.desert":"🌵 गर्म रेगिस्तान में नागफनी: मरुद्भिद","c.set.desert":"दिन का रेगिस्तान: नागफनी","c.pad":"चपटा हरा तना","c.spine":"पत्तियाँ → काँटे","c.cut":"मोटी मोमी उपत्वचा","c.sunk":"धँसा रंध्र","c.store":"जल संचय कोशिकाएँ","t3.desert":"ओपंशिया (नागफनी) जैसे मरुद्भिद पानी बचाते हैं: मोटी मोमी उपत्वचा, गड्ढों में धँसे रंध्र, काँटों में बदली पत्तियाँ जबकि चपटा हरा तना (पर्णाभ स्तंभ) भोजन बनाता है, जल संचय ऊतक, और कैम पथ जो रंध्र केवल रात में खोलता है।","t6":"सूखे स्थानों के अनुकूलन: पौधे पानी की हानि घटाते हैं (उपत्वचा, धँसे रंध्र, काँटे, कैम) और पानी जमा करते हैं; कंगारू चूहे जैसे रेगिस्तानी जंतु भोजन से पानी पाते हैं और बहुत सांद्र मूत्र बनाते हैं।","q7":"ओपंशिया जैसे रेगिस्तानी पौधे में {x} होते हैं। यह रेगिस्तान में जीवित रहने में कैसे मदद करता है?","s7a":"मरुद्भिदों को पानी बचाना होता है: हर लक्षण पानी की हानि घटाता है, पानी जमा करता है या ठंडे समय में CO₂ लेने देता है।","ad.0":"मोटी, मोमी उपत्वचा","ad.1":"गड्ढों में धँसे रंध्र","ad.2":"काँटों में बदली पत्तियाँ और चपटा हरा तना (पर्णाभ स्तंभ)","ad.3":"कैम पथ","ad.e0":"मोम जलरोधी है, इसलिए सतह से कम पानी वाष्पित होता है।","ad.e1":"गड्ढे में नम हवा रुकी रहती है, इसलिए जलवाष्प धीरे बाहर निकलती है।","ad.e2":"काँटों की सतह बहुत कम होती है और वे जंतुओं से बचाते हैं; हरा तना प्रकाश-संश्लेषण करता है।","ad.e3":"रंध्र रात में ठंडक में खुलते हैं; CO₂ मैलिक अम्ल के रूप में जमा होकर दिन में बंद रंध्रों के साथ उपयोग होती है।","ad.a0":"सतह से पानी की हानि घटती है।","ad.a1":"रंध्रों से कम पानी खोता है।","ad.a2":"कम सतह से कम पानी खोता है; तना भोजन बनाता है।","ad.a3":"रात में CO₂ लेता है, बहुत कम पानी खोता है।",
  "t5":"कैल्विन चक्र (C₃ पथ, पीठिका में; मेल्विन कैल्विन ने ¹⁴C से खोजा): 1 कार्बोक्सिलीकरण: रूबिस्को CO₂ को Ru⁠BP (5C) से जोड़ता है → 3-P⁠G⁠A (3C) के 2 अणु; 2 अपचयन: ए.टी.पी. और N⁠A⁠D⁠P⁠H P⁠G⁠A को ट्रायोज़ फ़ॉस्फ़ेट में बदलते हैं, जिसका कुछ भाग शर्करा बनाता है; 3 पुनर्जनन: और ए.टी.पी. से Ru⁠BP फिर बनता है। हर CO₂ के स्थिरीकरण में 3 ए.टी.पी. + 2 N⁠A⁠D⁠P⁠H लगते हैं, इसलिए एक ग्लूकोज़ के लिए 6 चक्कर: 18 ए.टी.पी. + 12 N⁠A⁠D⁠P⁠H।",
  "q5":"{n} CO₂ अणु स्थिर करने में ({g} ग्लूकोज़ के लिए पर्याप्त) कैल्विन चक्र कितने ए.टी.पी. और N⁠A⁠D⁠P⁠H लेता है?",
  "s5a":"हर CO₂ के लिए 3 ए.टी.पी. + 2 N⁠A⁠D⁠P⁠H",
  "a5":"{a} ए.टी.पी. और {b} N⁠A⁠D⁠P⁠H",
  "q6.carb":"रूबिस्को CO₂ को 5-कार्बन ग्राही से जोड़ता है, और 6-कार्बन उत्पाद तुरंत दो 3-कार्बन अम्लों में टूट जाता है। कैल्विन चक्र की कौन-सी अवस्था?",
  "q6.red":"प्रकाश अभिक्रियाओं के ए.टी.पी. और N⁠A⁠D⁠P⁠H 3-P⁠G⁠A को ट्रायोज़ फ़ॉस्फ़ेट में बदलते हैं। कैल्विन चक्र की कौन-सी अवस्था?",
  "q6.regen":"ट्रायोज़ फ़ॉस्फ़ेट अणु ए.टी.पी. लगाकर पुनर्व्यवस्थित होते हैं और CO₂ ग्राही फिर बनता है। कैल्विन चक्र की कौन-सी अवस्था?",
  "s6a":"क्रम: कार्बोक्सिलीकरण → अपचयन → पुनर्जनन",
  "s6.carb":"CO₂ + Ru⁠BP → 2 P⁠G⁠A",
  "s6.red":"P⁠G⁠A → ट्रायोज़ फ़ॉस्फ़ेट: हर CO₂ पर 2 ए.टी.पी. + 2 N⁠A⁠D⁠P⁠H",
  "s6.regen":"ट्रायोज़ फ़ॉस्फ़ेट → Ru⁠BP: हर CO₂ पर 1 ए.टी.पी.",
  "a6.carb":"कार्बोक्सिलीकरण",
  "a6.red":"अपचयन",
  "a6.regen":"Ru⁠BP का पुनर्जनन",
  "name":"C3, C4 और कैम प्रकाश संश्लेषण","short":"C₃ · C₄ · कैम",
  "fsub":"C₃ पौधे रूबिस्को से CO₂ को सीधे 3-कार्बन अम्ल में स्थिर करते हैं; C₄ पौधे पहले 4-कार्बन अम्ल बनाकर CO₂ को पूलाच्छद तक पहुँचाते हैं; कैम पौधे रात में CO₂ लेते हैं",
  "idea":"सभी पौधे केल्विन चक्र का उपयोग करते हैं, पर CO₂ को अलग-अलग ढंग से पकड़ते हैं। गर्म, तेज़ धूप और सूखे मौसम में रूबिस्को CO₂ की जगह O₂ पकड़ लेता है (प्रकाशश्वसन) और कार्बन बर्बाद होता है। मक्का और गन्ने जैसे C₄ पौधे पूलाच्छद कोशिकाओं में रूबिस्को के पास CO₂ सांद्रित करते हैं; नागफनी जैसे कैम पौधे केवल रात में रंध्र खोलकर पानी बचाते हैं।",
  "p.path":"पौधे का प्रकार","p.T":"तापमान",
  "ex.rice":"🌾 खेत में मक्का के पास धान","ex.cane":"🎋 चीनी मिल के पास गन्ने का खेत","ex.cactus":"🌵 रात में रेगिस्तान की नागफनी","ex.wheat":"🌾 तेज़ गर्मी में गेहूँ",
  "n.c3":"C₃ पौधा","n.c4":"C₄ पौधा","n.cam":"कैम पौधा",
  "v.pr":"प्रकाशश्वसन में खोया कार्बन","v.rel":"शुद्ध प्रकाश संश्लेषण (सबसे अच्छा C₄ = 100 %)","v.tr":"प्रति g शर्करा पर पानी","v.st":"रंध्र खुलते हैं","v.fp":"पहला उत्पाद","v.cv":"केल्विन चक्र कहाँ",
  "st.c3":"दिन में","st.c4":"दिन में (कम खुले)","st.cam":"रात में",
  "fp.c3":"3-कार्बन अम्ल (फॉस्फोग्लिसरेट)","fp.c4":"4-कार्बन अम्ल (ऑक्सैलोएसीटेट)","fp.cam":"4-कार्बन मैलिक अम्ल, संचित",
  "cv.c3":"पर्णमध्योतक कोशिकाएँ","cv.c4":"पूलाच्छद कोशिकाएँ","cv.cam":"पर्णमध्योतक, दिन में",
  "t1":"{T} °C पर {n}: शुद्ध प्रकाश संश्लेषण सबसे अच्छे C₄ का {rel} %, हर ग्राम शर्करा के लिए {tr} g पानी।",
  "t2.c3":"रूबिस्को O₂ भी पकड़ता है। {T} °C पर C₃ पौधे द्वारा स्थिर कार्बन का लगभग {pr} % प्रकाशश्वसन में फिर खो जाता है, और गर्मी बढ़ने पर यह हानि बढ़ती है।",
  "t2.c4":"पेप कार्बोक्सिलेज CO₂ (कभी O₂ नहीं) को 4-कार्बन अम्ल में पकड़ता है, जो उसे पूलाच्छद तक ले जाता है; वहाँ CO₂ इतनी सांद्र होती है कि प्रकाशश्वसन लगभग रुक जाता है। {T} °C पर C₃ पौधा {pr} % खोता।",
  "t2.cam":"ठंडी रात में रंध्र खुलते हैं: CO₂ रिक्तिका में मैलिक अम्ल के रूप में जमा होती है। दिन में रंध्र बंद रहते हैं और अम्ल केल्विन चक्र को CO₂ देता है, इसलिए बहुत कम पानी खोता है।",
  "t3.rice":"धान और गेहूँ C₃ फसलें हैं; मक्का, ज्वार और बाजरा C₄ हैं। एक ही गर्म खेत में मक्का प्रायः तेज़ बढ़ता है और प्रति किलो अनाज कम पानी लेता है।",
  "t3.cane":"गन्ना पृथ्वी की सबसे अधिक उत्पादक फसलों में से है: C₄ पौधा होने से यह तेज़ उष्णकटिबंधीय धूप और गर्मी में भी तेज़ी से प्रकाश संश्लेषण करता रहता है।",
  "t3.cactus":"नागफनी, अनानास और घृतकुमारी कैम पौधे हैं। केवल रात में रंध्र खोलने से रेगिस्तान में पानी की हानि बहुत कम होती है, पर वृद्धि धीमी रहती है।",
  "t3.wheat":"गेहूँ C₃ फसल है: दाना भरते समय लू प्रकाशश्वसन बढ़ाती है और उपज घटाती है। इसलिए वैज्ञानिक गर्मी सहने वाली गेहूँ की किस्में विकसित करते हैं।",
  "t4":"पूछिए: यहाँ C₃ फसल प्रति ग्राम शर्करा लगभग {a} g पानी लेती है और C₄ फसल लगभग {b} g। पानी की कमी वाली जगह आप कौन सी फसल उगाएँगे, और क्यों?",
  "c.set.rice":"खेत: धान और मक्का","c.set.cane":"गन्ने का खेत","c.set.cactus":"रात में रेगिस्तान","c.set.wheat":"गेहूँ: लू",
  "c.meso":"पर्णमध्योतक कोशिका","c.bs":"पूलाच्छद कोशिका","c.rub":"रूबिस्को","c.pep":"पेप कार्बोक्सिलेज","c.calvin":"केल्विन चक्र","c.pr":"प्रकाशश्वसन",
  "c.night":"रात","c.day":"दिन","c.open":"रंध्र खुले","c.shut":"रंध्र बंद","c.mal":"मैलिक अम्ल संचित",
  "c.rate":"शुद्ध प्रकाश संश्लेषण","c.water":"प्रति g शर्करा पानी","c.T":"तापमान: {T} °C","c.ro":"दर {rel} % · पानी {tr} g प्रति g",
  "q1":"बोर्ड पर: {T} °C पर {n} प्रति ग्राम शर्करा {w} g पानी लेता है। 100 g शर्करा बनाने में कितना पानी लगेगा, और C₃ पौधा स्थिर कार्बन का कितना भाग प्रकाशश्वसन में खोएगा?",
  "s1a":"पानी = {w} g × 100 = {W} g",
  "s1b":"{T} °C पर C₃ पौधे में प्रकाशश्वसन ≈ {pr} %",
  "a1":"लगभग {kg} kg पानी; {pr} %",
  "q2":"केल्विन चक्र को हर ग्लूकोज़ के लिए 6 CO₂ और 18 ATP चाहिए। C₄ पौधा हर CO₂ पहुँचाने में 2 ATP और खर्च करता है। {n} ग्लूकोज़ बनाने में कितने CO₂ और ATP लगेंगे?",
  "s2a":"CO₂ = 6 × {n} = {c}",
  "s2b":"ATP = 18 × {n} + 2 × {c} = {a} + {c} × 2 = {x}",
  "a2":"{c} CO₂ और {x} ATP",
  "q3":"एक हेक्टेयर फसल {m} t शुष्क पदार्थ बनाती है। C₃ फसल प्रति t 600 t पानी लेती है और C₄ फसल 300 t। C₄ फसल कितना पानी बचाती है?",
  "s3a":"C₃: {m} × 600 = {a} t; C₄: {m} × 300 = {b} t",
  "a3":"{d} t पानी (लगभग {d} m³)",
  "q4.kranz":"एक पत्ती में हर शिरा के चारों ओर हरितलवक से भरी बड़ी पूलाच्छद कोशिकाओं का घेरा है (क्रैंज़ शारीरिकी)। यह किस प्रकार का पौधा है?",
  "q4.night":"एक रेगिस्तानी पौधा केवल रात में रंध्र खोलता है और सुबह तक उसका रस अधिक अम्लीय हो जाता है। यह किस प्रकार का पौधा है?",
  "q4.pga":"एक प्रयोग में CO₂ स्थिरीकरण का पहला स्थायी उत्पाद 3-कार्बन अम्ल है। यह किस प्रकार का पौधा है?",
  "s4.kranz":"क्रैंज़ शारीरिकी केल्विन चक्र को पूलाच्छद में रखती है, जहाँ CO₂ सांद्र होती है",
  "s4.night":"रात में ली गई CO₂ मैलिक अम्ल के रूप में जमा होती है, जिससे रस अम्लीय होता है",
  "s4.pga":"रूबिस्को CO₂ को सीधे 3-फॉस्फोग्लिसरेट (3 कार्बन) में स्थिर करता है",
  "s4b":"इसलिए पौधे का प्रकार है:"
 },
 te:{
  "sw.nc3":"C₃ మొక్క","sw.nc4":"C₄ మొక్క","sw.ncam":"కామ్ మొక్క","sw.rice":"ఒక పొలంలో వరి మొక్కజొన్న పక్కన పెరుగుతుంది.","sw.cane":"చక్కెర మిల్లు దగ్గరి పొలంలో చెరకు పెరుగుతుంది.","sw.cactus":"ఎడారిలో ఒక బ్రహ్మజెముడు నిలబడి ఉంది.","sw.wheat":"వేసవి వడగాలుల మధ్య గోధుమ పెరుగుతుంది.","sw.desert":"వేడి ఎడారిలో ఒక నాగజెముడు (ఒపన్షియా) పెరుగుతుంది.","sw.gen":"ఎండలో ఒక మొక్క పెరుగుతుంది.","sw.temp":"ఉష్ణోగ్రత: {T} °C (డిగ్రీల సెల్సియస్). బోర్డు మీద: <b>{nm}</b>.","sw.rubisco":"మొక్కలు రూబిస్కో అనే సహాయక ప్రోటీన్‌తో CO₂ (కార్బన్ డయాక్సైడ్) నుంచి చక్కెర తయారు చేస్తాయి. వేడిలో అది తరచూ పొరపాటున O₂ (ఆక్సిజన్) ను పట్టుకుని కార్బన్‌ను వృథా చేస్తుంది: దీన్నే <b>కాంతి శ్వాసక్రియ</b> అంటారు.","sw.kc3":"C₃ మొక్కకు (వరి, గోధుమ లాంటివి) ఏ ఉపాయమూ లేదు, కాబట్టి {T} °C వద్ద ఈ పొరపాటు వల్ల తన కార్బన్‌లో <b>{pr} %</b> కోల్పోతుంది.","sw.kc4":"C₄ మొక్క (మొక్కజొన్న, చెరకు లాంటివి) మొదట CO₂ ను 4-కార్బన్ ఆమ్లంలో బంధించి లోపలి కణాలకు పంపుతుంది, కాబట్టి రూబిస్కో చుట్టూ CO₂ నిండి ఉంటుంది: <b>{pr} %</b> మాత్రమే నష్టం.","sw.kcam":"కామ్ మొక్క (బ్రహ్మజెముడు లాంటిది) తన పత్రరంధ్రాలను (ఆకు రంధ్రాలు) రాత్రి మాత్రమే తెరిచి CO₂ ను ఆమ్లంగా నిల్వ చేస్తుంది. పగలు రంధ్రాలు మూసి దాన్ని వాడుకుంటుంది: <b>{pr} %</b> మాత్రమే నష్టం.","sw.sugar":"కాబట్టి అది ఉత్తమ C₄ రేటులో <b>{rel} %</b> వద్ద చక్కెర తయారు చేస్తుంది, ప్రతి 1 g చక్కెరకు {tr} g నీరు వాడుతుంది. ({T} °C వద్ద: C₃ {t3} g, C₄ {t4} g.)","sw.try":"ప్రయత్నించండి: మొక్క రకాన్ని మార్చండి లేదా ఉష్ణోగ్రత పెంచండి, \"నికర కిరణజన్య సంయోగక్రియ\", \"ఒక g చక్కెరకు నీరు\" మూడు పట్టీలను పోల్చండి.",
  "ex.desert":"🌵 వేడి ఎడారిలో నాగజెముడు: ఎడారి మొక్క","c.set.desert":"పగటి ఎడారి: నాగజెముడు","c.pad":"చదునైన పచ్చని కాండం","c.spine":"ఆకులు → ముళ్ళు","c.cut":"దళసరి మైనపు అవభాసిని","c.sunk":"మునిగిన పత్రరంధ్రం","c.store":"నీటి నిల్వ కణాలు","t3.desert":"నాగజెముడు (ఒపన్షియా) వంటి ఎడారి మొక్కలు నీటిని పొదుపు చేస్తాయి: దళసరి మైనపు అవభాసిని, గుంటల్లో మునిగిన పత్రరంధ్రాలు, ముళ్ళుగా మారిన ఆకులు, ఆహారం తయారుచేసే చదునైన పచ్చని కాండం (పత్రాభకాండం), నీటి నిల్వ కణజాలం, రాత్రి మాత్రమే పత్రరంధ్రాలు తెరిచే కామ్ పథం.","t6":"పొడి ప్రదేశాలకు అనుకూలనాలు: మొక్కలు నీటి నష్టం తగ్గిస్తాయి (అవభాసిని, మునిగిన పత్రరంధ్రాలు, ముళ్ళు, కామ్), నీటిని నిల్వ చేస్తాయి; కంగారూ ఎలుక వంటి ఎడారి జంతువులు ఆహారం నుండే నీరు పొంది చాలా గాఢమైన మూత్రం విసర్జిస్తాయి.","q7":"నాగజెముడు వంటి ఎడారి మొక్కకు {x} ఉంటాయి. ఇది ఎడారిలో బతకడానికి ఎలా సహాయపడుతుంది?","s7a":"ఎడారి మొక్కలు నీటిని పొదుపు చేయాలి: ప్రతి లక్షణం నీటి నష్టం తగ్గిస్తుంది, నీటిని నిల్వ చేస్తుంది లేదా చల్లగా ఉన్నప్పుడు CO₂ తీసుకోనిస్తుంది.","ad.0":"దళసరి, మైనపు అవభాసిని","ad.1":"గుంటల్లో మునిగిన పత్రరంధ్రాలు","ad.2":"ముళ్ళుగా మారిన ఆకులు, చదునైన పచ్చని కాండం (పత్రాభకాండం)","ad.3":"కామ్ పథం","ad.e0":"మైనం నీటిని ఆపుతుంది, కాబట్టి ఉపరితలం నుండి తక్కువ నీరు ఆవిరవుతుంది.","ad.e1":"గుంటలో తేమ గాలి నిలిచి ఉంటుంది, కాబట్టి నీటి ఆవిరి నెమ్మదిగా బయటకు వెళ్తుంది.","ad.e2":"ముళ్ళకు ఉపరితలం చాలా తక్కువ, అవి జంతువుల నుండి కాపాడతాయి; పచ్చని కాండం కిరణజన్యసంయోగక్రియ చేస్తుంది.","ad.e3":"చల్లని రాత్రి పత్రరంధ్రాలు తెరుచుకుంటాయి; CO₂ మాలిక్ ఆమ్లంగా నిల్వ ఉండి పగలు మూసిన పత్రరంధ్రాలతో వాడబడుతుంది.","ad.a0":"ఉపరితలం నుండి నీటి నష్టం తగ్గుతుంది.","ad.a1":"పత్రరంధ్రాల నుండి తక్కువ నీరు పోతుంది.","ad.a2":"తక్కువ ఉపరితలం, తక్కువ నీటి నష్టం; కాండం ఆహారం తయారుచేస్తుంది.","ad.a3":"రాత్రి CO₂ తీసుకుని చాలా తక్కువ నీరు కోల్పోతుంది.",
  "t5":"కాల్విన్ వలయం (C₃ పథం, అవర్ణికలో; మెల్విన్ కాల్విన్ ¹⁴Cతో కనుగొన్నాడు): 1 కార్బాక్సిలేషన్: రుబిస్కో CO₂ను Ru⁠BP (5C)తో కలుపుతుంది → 3-P⁠G⁠A (3C) 2 అణువులు; 2 క్షయకరణం: ఏ.టి.పి., N⁠A⁠D⁠P⁠H P⁠G⁠Aను ట్రయోజ్ ఫాస్ఫేట్‌గా మారుస్తాయి, దానిలో కొంత చక్కెర అవుతుంది; 3 పునరుత్పత్తి: మరింత ఏ.టి.పి.తో Ru⁠BP మళ్ళీ ఏర్పడుతుంది. ప్రతి CO₂ స్థాపనకు 3 ఏ.టి.పి. + 2 N⁠A⁠D⁠P⁠H, కాబట్టి ఒక గ్లూకోజ్‌కు 6 వలయాలు: 18 ఏ.టి.పి. + 12 N⁠A⁠D⁠P⁠H.",
  "q5":"{n} CO₂ అణువులను స్థాపించడానికి ({g} గ్లూకోజ్‌కు సరిపడా) కాల్విన్ వలయం ఎన్ని ఏ.టి.పి., N⁠A⁠D⁠P⁠H వాడుతుంది?",
  "s5a":"ప్రతి CO₂కు 3 ఏ.టి.పి. + 2 N⁠A⁠D⁠P⁠H",
  "a5":"{a} ఏ.టి.పి., {b} N⁠A⁠D⁠P⁠H",
  "q6.carb":"రుబిస్కో CO₂ను 5-కార్బన్ గ్రాహకంతో కలుపుతుంది, 6-కార్బన్ ఉత్పన్నం వెంటనే రెండు 3-కార్బన్ ఆమ్లాలుగా విడిపోతుంది. కాల్విన్ వలయంలో ఏ దశ?",
  "q6.red":"కాంతి చర్యల ఏ.టి.పి., N⁠A⁠D⁠P⁠H 3-P⁠G⁠Aను ట్రయోజ్ ఫాస్ఫేట్‌గా మారుస్తాయి. కాల్విన్ వలయంలో ఏ దశ?",
  "q6.regen":"ట్రయోజ్ ఫాస్ఫేట్ అణువులు ఏ.టి.పి. వాడి పునర్వ్యవస్థీకరించబడి CO₂ గ్రాహకం మళ్ళీ ఏర్పడుతుంది. కాల్విన్ వలయంలో ఏ దశ?",
  "s6a":"క్రమం: కార్బాక్సిలేషన్ → క్షయకరణం → పునరుత్పత్తి",
  "s6.carb":"CO₂ + Ru⁠BP → 2 P⁠G⁠A",
  "s6.red":"P⁠G⁠A → ట్రయోజ్ ఫాస్ఫేట్: ప్రతి CO₂కు 2 ఏ.టి.పి. + 2 N⁠A⁠D⁠P⁠H",
  "s6.regen":"ట్రయోజ్ ఫాస్ఫేట్ → Ru⁠BP: ప్రతి CO₂కు 1 ఏ.టి.పి.",
  "a6.carb":"కార్బాక్సిలేషన్",
  "a6.red":"క్షయకరణం",
  "a6.regen":"Ru⁠BP పునరుత్పత్తి",
  "name":"C3, C4, కామ్ కిరణజన్య సంయోగక్రియ","short":"C₃ · C₄ · కామ్",
  "fsub":"C₃ మొక్కలు రూబిస్కోతో CO₂ ను నేరుగా 3-కార్బన్ ఆమ్లంగా స్థాపిస్తాయి; C₄ మొక్కలు ముందు 4-కార్బన్ ఆమ్లం చేసి CO₂ ను నాళికాపుంజపు తొడుగుకు పంపుతాయి; కామ్ మొక్కలు రాత్రి CO₂ తీసుకుంటాయి",
  "idea":"అన్ని మొక్కలూ కాల్విన్ వలయాన్ని వాడతాయి, కానీ CO₂ ను వేర్వేరు విధాలుగా పట్టుకుంటాయి. వేడి, తీవ్రమైన ఎండ, పొడి వాతావరణంలో రూబిస్కో CO₂ కు బదులు O₂ ను పట్టుకుంటుంది (కాంతి శ్వాసక్రియ), కార్బన్ వృథా అవుతుంది. మొక్కజొన్న, చెరకు వంటి C₄ మొక్కలు నాళికాపుంజపు తొడుగు కణాల్లో రూబిస్కో దగ్గర CO₂ ను సాంద్రం చేస్తాయి; బ్రహ్మజెముడు వంటి కామ్ మొక్కలు రాత్రి మాత్రమే పత్రరంధ్రాలను తెరిచి నీటిని ఆదా చేస్తాయి.",
  "p.path":"మొక్క రకం","p.T":"ఉష్ణోగ్రత",
  "ex.rice":"🌾 పొలంలో మొక్కజొన్న పక్కన వరి","ex.cane":"🎋 చక్కెర కర్మాగారం దగ్గర చెరకు తోట","ex.cactus":"🌵 రాత్రి ఎడారిలో బ్రహ్మజెముడు","ex.wheat":"🌾 తీవ్రమైన వేసవిలో గోధుమ",
  "n.c3":"C₃ మొక్క","n.c4":"C₄ మొక్క","n.cam":"కామ్ మొక్క",
  "v.pr":"కాంతి శ్వాసక్రియలో కోల్పోయిన కార్బన్","v.rel":"నికర కిరణజన్య సంయోగక్రియ (ఉత్తమ C₄ = 100 %)","v.tr":"ప్రతి g చక్కెరకు నీరు","v.st":"పత్రరంధ్రాలు తెరుచుకునేది","v.fp":"మొదటి ఉత్పన్నం","v.cv":"కాల్విన్ వలయం ఎక్కడ",
  "st.c3":"పగలు","st.c4":"పగలు (తక్కువగా)","st.cam":"రాత్రి",
  "fp.c3":"3-కార్బన్ ఆమ్లం (ఫాస్ఫోగ్లిసరేట్)","fp.c4":"4-కార్బన్ ఆమ్లం (ఆక్సలోఎసిటేట్)","fp.cam":"4-కార్బన్ మాలిక్ ఆమ్లం, నిల్వ",
  "cv.c3":"పత్రాంతర కణాలు","cv.c4":"నాళికాపుంజపు తొడుగు కణాలు","cv.cam":"పత్రాంతర కణాలు, పగలు",
  "t1":"{T} °C వద్ద {n}: నికర కిరణజన్య సంయోగక్రియ ఉత్తమ C₄ లో {rel} %, ప్రతి గ్రాము చక్కెరకు {tr} g నీరు.",
  "t2.c3":"రూబిస్కో O₂ ను కూడా పట్టుకుంటుంది. {T} °C వద్ద C₃ మొక్క స్థాపించిన కార్బన్‌లో సుమారు {pr} % కాంతి శ్వాసక్రియలో మళ్ళీ పోతుంది; వేడి పెరిగితే ఈ నష్టం పెరుగుతుంది.",
  "t2.c4":"పెప్ కార్బాక్సిలేజ్ CO₂ ను (ఎప్పుడూ O₂ కాదు) 4-కార్బన్ ఆమ్లంగా పట్టుకుని నాళికాపుంజపు తొడుగుకు తీసుకెళ్తుంది; అక్కడ CO₂ ఎంతో సాంద్రంగా ఉండటం వల్ల కాంతి శ్వాసక్రియ దాదాపు ఆగిపోతుంది. {T} °C వద్ద C₃ మొక్క {pr} % కోల్పోయేది.",
  "t2.cam":"చల్లని రాత్రి పత్రరంధ్రాలు తెరుచుకుంటాయి: CO₂ రిక్తికలో మాలిక్ ఆమ్లంగా నిల్వ ఉంటుంది. పగలు పత్రరంధ్రాలు మూసి ఉంటాయి, ఆమ్లం కాల్విన్ వలయానికి CO₂ ఇస్తుంది; కాబట్టి చాలా తక్కువ నీరు పోతుంది.",
  "t3.rice":"వరి, గోధుమ C₃ పంటలు; మొక్కజొన్న, జొన్న, సజ్జ C₄ పంటలు. ఒకే వేడి పొలంలో మొక్కజొన్న సాధారణంగా వేగంగా పెరుగుతుంది, ప్రతి కిలో గింజకు తక్కువ నీరు తీసుకుంటుంది.",
  "t3.cane":"భూమిపై అత్యధిక దిగుబడి ఇచ్చే పంటల్లో చెరకు ఒకటి: C₄ మొక్క కావడం వల్ల తీవ్రమైన ఉష్ణమండల ఎండ, వేడిలో కూడా వేగంగా కిరణజన్య సంయోగక్రియ జరుపుతుంది.",
  "t3.cactus":"బ్రహ్మజెముడు, అనాస, కలబంద కామ్ మొక్కలు. రాత్రి మాత్రమే పత్రరంధ్రాలు తెరవడం వల్ల ఎడారిలో నీటి నష్టం చాలా తక్కువ, కానీ పెరుగుదల నెమ్మది.",
  "t3.wheat":"గోధుమ C₃ పంట: గింజ నిండే సమయంలో వడగాలులు కాంతి శ్వాసక్రియను పెంచి దిగుబడిని తగ్గిస్తాయి. అందుకే శాస్త్రవేత్తలు వేడిని తట్టుకునే గోధుమ రకాలను రూపొందిస్తున్నారు.",
  "t4":"అడగండి: ఇక్కడ C₃ పంట ప్రతి గ్రాము చక్కెరకు సుమారు {a} g నీరు, C₄ పంట సుమారు {b} g వాడుతుంది. నీటి కొరత ఉన్న చోట మీరు ఏది పండిస్తారు, ఎందుకు?",
  "c.set.rice":"పొలం: వరి, మొక్కజొన్న","c.set.cane":"చెరకు తోట","c.set.cactus":"రాత్రి ఎడారి","c.set.wheat":"గోధుమ: వడగాలి",
  "c.meso":"పత్రాంతర కణం","c.bs":"తొడుగు కణం","c.rub":"రూబిస్కో","c.pep":"పెప్ కార్బాక్సిలేజ్","c.calvin":"కాల్విన్ వలయం","c.pr":"కాంతి శ్వాసక్రియ",
  "c.night":"రాత్రి","c.day":"పగలు","c.open":"పత్రరంధ్రాలు తెరిచి","c.shut":"పత్రరంధ్రాలు మూసి","c.mal":"మాలిక్ ఆమ్లం నిల్వ",
  "c.rate":"నికర కిరణజన్యం","c.water":"ప్రతి g చక్కెరకు నీరు","c.T":"ఉష్ణోగ్రత: {T} °C","c.ro":"రేటు {rel} % · నీరు {tr} g/g",
  "q1":"బోర్డుపై: {T} °C వద్ద {n} ప్రతి గ్రాము చక్కెరకు {w} g నీరు వాడుతుంది. 100 g చక్కెర తయారీకి ఎంత నీరు, C₃ మొక్క స్థాపిత కార్బన్‌లో ఎంత భాగం కాంతి శ్వాసక్రియలో కోల్పోతుంది?",
  "s1a":"నీరు = {w} g × 100 = {W} g",
  "s1b":"{T} °C వద్ద C₃ మొక్కలో కాంతి శ్వాసక్రియ ≈ {pr} %",
  "a1":"సుమారు {kg} kg నీరు; {pr} %",
  "q2":"ప్రతి గ్లూకోజ్‌కు కాల్విన్ వలయానికి 6 CO₂, 18 ATP కావాలి. C₄ మొక్క పంపే ప్రతి CO₂ కు 2 ATP అదనంగా ఖర్చు చేస్తుంది. {n} గ్లూకోజ్ తయారీకి ఎన్ని CO₂, ATP కావాలి?",
  "s2a":"CO₂ = 6 × {n} = {c}",
  "s2b":"ATP = 18 × {n} + 2 × {c} = {a} + {c} × 2 = {x}",
  "a2":"{c} CO₂, {x} ATP",
  "q3":"ఒక హెక్టారు పంట {m} t పొడి పదార్థాన్ని ఇస్తుంది. C₃ పంట ప్రతి t కి 600 t నీరు, C₄ పంట 300 t వాడుతుంది. C₄ పంట ఎంత నీరు ఆదా చేస్తుంది?",
  "s3a":"C₃: {m} × 600 = {a} t; C₄: {m} × 300 = {b} t",
  "a3":"{d} t నీరు (సుమారు {d} m³)",
  "q4.kranz":"ఒక ఆకులో ప్రతి ఈనె చుట్టూ హరితరేణువులతో నిండిన పెద్ద తొడుగు కణాల వలయం ఉంది (క్రాంజ్ అంతర్నిర్మాణం). ఇది ఏ రకం మొక్క?",
  "q4.night":"ఒక ఎడారి మొక్క రాత్రి మాత్రమే పత్రరంధ్రాలు తెరుస్తుంది, ఉదయానికి దాని రసం మరింత ఆమ్లంగా మారుతుంది. ఇది ఏ రకం మొక్క?",
  "q4.pga":"ఒక ప్రయోగంలో CO₂ స్థాపనలో మొదటి స్థిర ఉత్పన్నం 3-కార్బన్ ఆమ్లం. ఇది ఏ రకం మొక్క?",
  "s4.kranz":"క్రాంజ్ అంతర్నిర్మాణం కాల్విన్ వలయాన్ని CO₂ సాంద్రంగా ఉన్న తొడుగులో ఉంచుతుంది",
  "s4.night":"రాత్రి తీసుకున్న CO₂ మాలిక్ ఆమ్లంగా నిల్వ ఉండి రసాన్ని ఆమ్లంగా చేస్తుంది",
  "s4.pga":"రూబిస్కో CO₂ ను నేరుగా 3-ఫాస్ఫోగ్లిసరేట్‌గా (3 కార్బన్లు) స్థాపిస్తుంది",
  "s4b":"కాబట్టి మొక్క రకం:"
 },
 ta:{
  "sw.nc3":"C₃ தாவரம்","sw.nc4":"C₄ தாவரம்","sw.ncam":"காம் தாவரம்","sw.rice":"ஒரு வயலில் நெல் மக்காச்சோளத்தின் அருகே வளர்கிறது.","sw.cane":"சர்க்கரை ஆலை அருகே ஒரு வயலில் கரும்பு வளர்கிறது.","sw.cactus":"பாலைவனத்தில் ஒரு கள்ளி நிற்கிறது.","sw.wheat":"கோடை வெப்ப அலையின்போது கோதுமை வளர்கிறது.","sw.desert":"சூடான பாலைவனத்தில் ஒரு சப்பாத்திக்கள்ளி (ஒபன்ஷியா) வளர்கிறது.","sw.gen":"ஒரு தாவரம் வெயிலில் வளர்கிறது.","sw.temp":"வெப்பநிலை: {T} °C (டிகிரி செல்சியஸ்). பலகையில்: <b>{nm}</b>.","sw.rubisco":"தாவரங்கள் ரூபிஸ்கோ என்ற உதவிப் புரதத்தின் மூலம் CO₂ (கார்பன் டை ஆக்சைடு) இலிருந்து சர்க்கரை உருவாக்குகின்றன. வெப்பத்தில் அது அடிக்கடி தவறுதலாக O₂ (ஆக்சிஜன்) ஐப் பிடித்துக் கார்பனை வீணாக்குகிறது: இதுவே <b>ஒளிச்சுவாசம்</b>.","sw.kc3":"C₃ தாவரத்துக்கு (நெல், கோதுமை போன்றவை) எந்தத் தந்திரமும் இல்லை, எனவே {T} °C இல் இந்தத் தவறால் தன் கார்பனில் <b>{pr} %</b> இழக்கிறது.","sw.kc4":"C₄ தாவரம் (மக்காச்சோளம், கரும்பு போன்றவை) முதலில் CO₂ ஐ 4-கார்பன் அமிலத்தில் பிடித்து உள் செல்களுக்கு உந்துகிறது, எனவே ரூபிஸ்கோவைச் சுற்றி CO₂ நிறைந்திருக்கிறது: <b>{pr} %</b> மட்டுமே இழப்பு.","sw.kcam":"காம் தாவரம் (கள்ளி போன்றது) தன் இலைத்துளைகளை இரவில் மட்டுமே திறந்து CO₂ ஐ அமிலமாகச் சேமிக்கிறது. பகலில் துளைகளை மூடியபடி அதைப் பயன்படுத்துகிறது: <b>{pr} %</b> மட்டுமே இழப்பு.","sw.sugar":"எனவே அது சிறந்த C₄ வீதத்தின் <b>{rel} %</b> அளவில் சர்க்கரை உருவாக்குகிறது; ஒவ்வொரு 1 g சர்க்கரைக்கும் {tr} g நீர் செலவாகிறது. ({T} °C இல்: C₃ {t3} g, C₄ {t4} g.)","sw.try":"முயன்று பாருங்கள்: தாவர வகையை மாற்றுங்கள் அல்லது வெப்பநிலையை உயர்த்துங்கள்; \"நிகர ஒளிச்சேர்க்கை\", \"ஒரு g சர்க்கரைக்கு நீர்\" ஆகிய மூன்று பட்டைகளையும் ஒப்பிடுங்கள்.",
  "ex.desert":"🌵 வெப்பப் பாலைவனத்தில் சப்பாத்திக்கள்ளி","c.set.desert":"பகல் பாலைவனம்: சப்பாத்திக்கள்ளி","c.pad":"தட்டையான பச்சைத் தண்டு","c.spine":"இலைகள் → முட்கள்","c.cut":"தடித்த மெழுகுப் புறப்படலம்","c.sunk":"குழிந்த இலைத்துளை","c.store":"நீர் சேமிக்கும் செல்கள்","t3.desert":"சப்பாத்திக்கள்ளி போன்ற வறண்ட நிலத் தாவரங்கள் நீரைச் சேமிக்கின்றன: தடித்த மெழுகுப் புறப்படலம், குழிகளில் அமைந்த இலைத்துளைகள், முட்களாக மாறிய இலைகள், உணவு தயாரிக்கும் தட்டையான பச்சைத் தண்டு (இலைத்தொழில் தண்டு), நீர் சேமிக்கும் திசு, இரவில் மட்டும் இலைத்துளைகளைத் திறக்கும் காம் வழி.","t6":"வறண்ட இடங்களுக்கான தகவமைப்புகள்: தாவரங்கள் நீர் இழப்பைக் குறைக்கின்றன (புறப்படலம், குழிந்த இலைத்துளைகள், முட்கள், காம்), நீரைச் சேமிக்கின்றன; கங்காரு எலி போன்ற பாலைவன விலங்குகள் உணவிலிருந்தே நீர் பெற்று மிகச் செறிவான சிறுநீர் வெளியேற்றுகின்றன.","q7":"சப்பாத்திக்கள்ளி போன்ற பாலைவனத் தாவரத்தில் {x} உள்ளன. இது பாலைவனத்தில் வாழ எப்படி உதவுகிறது?","s7a":"வறண்ட நிலத் தாவரங்கள் நீரைச் சேமிக்க வேண்டும்: ஒவ்வொரு பண்பும் நீர் இழப்பைக் குறைக்கிறது, நீரைச் சேமிக்கிறது அல்லது குளிர்ந்த நேரத்தில் CO₂ எடுக்க உதவுகிறது.","ad.0":"தடித்த, மெழுகுப் புறப்படலம்","ad.1":"குழிகளில் அமைந்த இலைத்துளைகள்","ad.2":"முட்களாக மாறிய இலைகளும் தட்டையான பச்சைத் தண்டும் (இலைத்தொழில் தண்டு)","ad.3":"காம் வழி","ad.e0":"மெழுகு நீரை உட்புகவிடாது, எனவே பரப்பிலிருந்து குறைந்த நீர் ஆவியாகிறது.","ad.e1":"குழியில் ஈரக் காற்று தேங்கி நிற்கிறது, எனவே நீராவி மெதுவாக வெளியேறுகிறது.","ad.e2":"முட்களுக்குப் பரப்பு மிகக் குறைவு, அவை விலங்குகளிடமிருந்து காக்கின்றன; பச்சைத் தண்டு ஒளிச்சேர்க்கை செய்கிறது.","ad.e3":"குளிர்ந்த இரவில் இலைத்துளைகள் திறக்கின்றன; CO₂ மாலிக் அமிலமாகச் சேமிக்கப்பட்டு பகலில் மூடிய இலைத்துளைகளுடன் பயன்படுகிறது.","ad.a0":"பரப்பு வழி நீர் இழப்பு குறைகிறது.","ad.a1":"இலைத்துளைகள் வழி குறைந்த நீர் இழக்கப்படுகிறது.","ad.a2":"குறைந்த பரப்பு, குறைந்த நீர் இழப்பு; தண்டு உணவு தயாரிக்கிறது.","ad.a3":"இரவில் CO₂ எடுத்து மிகக் குறைந்த நீரை இழக்கிறது.",
  "t5":"கால்வின் சுழற்சி (C₃ வழி, ஸ்ட்ரோமாவில்; மெல்வின் கால்வின் ¹⁴C கொண்டு கண்டறிந்தார்): 1 கார்பாக்சிலேற்றம்: ரூபிஸ்கோ CO₂ ஐ Ru⁠BP (5C) உடன் இணைக்கிறது → 3-P⁠G⁠A (3C) இன் 2 மூலக்கூறுகள்; 2 ஒடுக்கம்: ஏ.டி.பி.யும் N⁠A⁠D⁠P⁠H உம் P⁠G⁠A ஐ டிரையோஸ் பாஸ்பேட்டாக மாற்றுகின்றன, அதில் சில சர்க்கரை ஆகிறது; 3 மீளுருவாக்கம்: மேலும் ஏ.டி.பி. Ru⁠BP ஐ மீண்டும் உருவாக்குகிறது. ஒவ்வொரு CO₂ நிலைநிறுத்தத்துக்கும் 3 ஏ.டி.பி. + 2 N⁠A⁠D⁠P⁠H, எனவே ஒரு குளுக்கோஸுக்கு 6 சுற்றுகள்: 18 ஏ.டி.பி. + 12 N⁠A⁠D⁠P⁠H.",
  "q5":"{n} CO₂ மூலக்கூறுகளை நிலைநிறுத்த ({g} குளுக்கோஸுக்குப் போதுமானது) கால்வின் சுழற்சி எத்தனை ஏ.டி.பி., N⁠A⁠D⁠P⁠H பயன்படுத்துகிறது?",
  "s5a":"ஒவ்வொரு CO₂ க்கும் 3 ஏ.டி.பி. + 2 N⁠A⁠D⁠P⁠H",
  "a5":"{a} ஏ.டி.பி., {b} N⁠A⁠D⁠P⁠H",
  "q6.carb":"ரூபிஸ்கோ CO₂ ஐ 5-கார்பன் ஏற்பியுடன் இணைக்கிறது, 6-கார்பன் விளைபொருள் உடனே இரண்டு 3-கார்பன் அமிலங்களாகப் பிரிகிறது. கால்வின் சுழற்சியின் எந்த நிலை?",
  "q6.red":"ஒளி வினைகளின் ஏ.டி.பி.யும் N⁠A⁠D⁠P⁠H உம் 3-P⁠G⁠A ஐ டிரையோஸ் பாஸ்பேட்டாக மாற்றுகின்றன. கால்வின் சுழற்சியின் எந்த நிலை?",
  "q6.regen":"டிரையோஸ் பாஸ்பேட் மூலக்கூறுகள் ஏ.டி.பி. செலவில் மறுசீரமைக்கப்பட்டு CO₂ ஏற்பி மீண்டும் உருவாகிறது. கால்வின் சுழற்சியின் எந்த நிலை?",
  "s6a":"வரிசை: கார்பாக்சிலேற்றம் → ஒடுக்கம் → மீளுருவாக்கம்",
  "s6.carb":"CO₂ + Ru⁠BP → 2 P⁠G⁠A",
  "s6.red":"P⁠G⁠A → டிரையோஸ் பாஸ்பேட்: ஒவ்வொரு CO₂ க்கும் 2 ஏ.டி.பி. + 2 N⁠A⁠D⁠P⁠H",
  "s6.regen":"டிரையோஸ் பாஸ்பேட் → Ru⁠BP: ஒவ்வொரு CO₂ க்கும் 1 ஏ.டி.பி.",
  "a6.carb":"கார்பாக்சிலேற்றம்",
  "a6.red":"ஒடுக்கம்",
  "a6.regen":"Ru⁠BP மீளுருவாக்கம்",
  "name":"C3, C4 மற்றும் காம் ஒளிச்சேர்க்கை","short":"C₃ · C₄ · காம்",
  "fsub":"C₃ தாவரங்கள் ரூபிஸ்கோ மூலம் CO₂ ஐ நேரடியாக 3-கார்பன் அமிலமாக நிலைநிறுத்துகின்றன; C₄ தாவரங்கள் முதலில் 4-கார்பன் அமிலம் உருவாக்கி CO₂ ஐக் கற்றை உறைக்கு அனுப்புகின்றன; காம் தாவரங்கள் இரவில் CO₂ எடுக்கின்றன",
  "idea":"எல்லாத் தாவரங்களும் கால்வின் சுழற்சியைப் பயன்படுத்துகின்றன, ஆனால் CO₂ ஐ வெவ்வேறு வழிகளில் பிடிக்கின்றன. வெப்பம், கடும் வெயில், வறட்சியில் ரூபிஸ்கோ CO₂ க்குப் பதில் O₂ ஐப் பிடிக்கிறது (ஒளிச்சுவாசம்), கார்பன் வீணாகிறது. மக்காச்சோளம், கரும்பு போன்ற C₄ தாவரங்கள் கற்றை உறை செல்களில் ரூபிஸ்கோ அருகே CO₂ ஐச் செறிவாக்குகின்றன; கள்ளி போன்ற காம் தாவரங்கள் இரவில் மட்டும் இலைத்துளைகளைத் திறந்து நீரைச் சேமிக்கின்றன.",
  "p.path":"தாவர வகை","p.T":"வெப்பநிலை",
  "ex.rice":"🌾 வயலில் மக்காச்சோளம் அருகே நெல்","ex.cane":"🎋 சர்க்கரை ஆலை அருகே கரும்புத் தோட்டம்","ex.cactus":"🌵 இரவில் பாலைவனக் கள்ளி","ex.wheat":"🌾 கடும் கோடையில் கோதுமை",
  "n.c3":"C₃ தாவரம்","n.c4":"C₄ தாவரம்","n.cam":"காம் தாவரம்",
  "v.pr":"ஒளிச்சுவாசத்தில் இழந்த கார்பன்","v.rel":"நிகர ஒளிச்சேர்க்கை (சிறந்த C₄ = 100 %)","v.tr":"ஒரு g சர்க்கரைக்கு நீர்","v.st":"இலைத்துளைகள் திறப்பது","v.fp":"முதல் விளைபொருள்","v.cv":"கால்வின் சுழற்சி எங்கே",
  "st.c3":"பகலில்","st.c4":"பகலில் (குறைவாக)","st.cam":"இரவில்",
  "fp.c3":"3-கார்பன் அமிலம் (பாஸ்போகிளிசரேட்)","fp.c4":"4-கார்பன் அமிலம் (ஆக்சலோஅசிட்டேட்)","fp.cam":"4-கார்பன் மாலிக் அமிலம், சேமிப்பு",
  "cv.c3":"இலையிடைத் திசு செல்கள்","cv.c4":"கற்றை உறை செல்கள்","cv.cam":"இலையிடைத் திசு, பகலில்",
  "t1":"{T} °C இல் {n}: நிகர ஒளிச்சேர்க்கை சிறந்த C₄ இன் {rel} %, ஒவ்வொரு கிராம் சர்க்கரைக்கும் {tr} g நீர்.",
  "t2.c3":"ரூபிஸ்கோ O₂ ஐயும் பிடிக்கிறது. {T} °C இல் C₃ தாவரம் நிலைநிறுத்தும் கார்பனில் சுமார் {pr} % ஒளிச்சுவாசத்தில் மீண்டும் இழக்கப்படுகிறது; வெப்பம் கூடினால் இழப்பு கூடும்.",
  "t2.c4":"பெப் கார்பாக்சிலேஸ் CO₂ ஐ (O₂ ஐ ஒருபோதும் அல்ல) 4-கார்பன் அமிலமாகப் பிடித்துக் கற்றை உறைக்குக் கொண்டு செல்கிறது; அங்கு CO₂ மிகச் செறிவாக இருப்பதால் ஒளிச்சுவாசம் ஏறக்குறைய நின்றுவிடும். {T} °C இல் C₃ தாவரம் {pr} % இழக்கும்.",
  "t2.cam":"குளிர்ந்த இரவில் இலைத்துளைகள் திறக்கின்றன: CO₂ நுண்குமிழியில் மாலிக் அமிலமாகச் சேமிக்கப்படுகிறது. பகலில் இலைத்துளைகள் மூடியிருக்க, அமிலம் கால்வின் சுழற்சிக்கு CO₂ தருகிறது; எனவே மிகக் குறைந்த நீரே இழக்கப்படுகிறது.",
  "t3.rice":"நெல், கோதுமை C₃ பயிர்கள்; மக்காச்சோளம், சோளம், கம்பு C₄ பயிர்கள். அதே வெப்ப வயலில் மக்காச்சோளம் பொதுவாக வேகமாக வளர்ந்து ஒரு கிலோ தானியத்துக்குக் குறைந்த நீர் எடுக்கிறது.",
  "t3.cane":"புவியில் அதிக விளைச்சல் தரும் பயிர்களில் கரும்பும் ஒன்று: C₄ தாவரமாக இருப்பதால் கடும் வெப்பமண்டல வெயிலிலும் வேகமாக ஒளிச்சேர்க்கை செய்கிறது.",
  "t3.cactus":"கள்ளி, அன்னாசி, சோற்றுக் கற்றாழை காம் தாவரங்கள். இரவில் மட்டும் இலைத்துளைகளைத் திறப்பதால் பாலைவனத்தில் நீர் இழப்பு மிகக் குறைவு, ஆனால் வளர்ச்சி மெதுவாக இருக்கும்.",
  "t3.wheat":"கோதுமை C₃ பயிர்: தானியம் நிரம்பும் நேரத்தில் வெப்ப அலை ஒளிச்சுவாசத்தைக் கூட்டி விளைச்சலைக் குறைக்கிறது. அதனால் அறிவியலாளர்கள் வெப்பம் தாங்கும் கோதுமை ரகங்களை உருவாக்குகின்றனர்.",
  "t4":"கேளுங்கள்: இங்கு C₃ பயிர் ஒரு கிராம் சர்க்கரைக்குச் சுமார் {a} g நீரும் C₄ பயிர் சுமார் {b} g நீரும் பயன்படுத்துகின்றன. நீர்ப் பற்றாக்குறை உள்ள இடத்தில் எதைப் பயிரிடுவீர்கள், ஏன்?",
  "c.set.rice":"வயல்: நெல், மக்காச்சோளம்","c.set.cane":"கரும்புத் தோட்டம்","c.set.cactus":"இரவுப் பாலைவனம்","c.set.wheat":"கோதுமை: வெப்ப அலை",
  "c.meso":"இலையிடைச் செல்","c.bs":"கற்றை உறைச் செல்","c.rub":"ரூபிஸ்கோ","c.pep":"பெப் கார்பாக்சிலேஸ்","c.calvin":"கால்வின் சுழற்சி","c.pr":"ஒளிச்சுவாசம்",
  "c.night":"இரவு","c.day":"பகல்","c.open":"இலைத்துளை திறப்பு","c.shut":"இலைத்துளை மூடல்","c.mal":"மாலிக் அமிலச் சேமிப்பு",
  "c.rate":"நிகர ஒளிச்சேர்க்கை","c.water":"ஒரு g சர்க்கரைக்கு நீர்","c.T":"வெப்பநிலை: {T} °C","c.ro":"வீதம் {rel} % · நீர் {tr} g/g",
  "q1":"பலகையில்: {T} °C இல் {n} ஒரு கிராம் சர்க்கரைக்கு {w} g நீர் பயன்படுத்துகிறது. 100 g சர்க்கரை உருவாக்க எவ்வளவு நீர், C₃ தாவரம் நிலைநிறுத்திய கார்பனில் எவ்வளவு பங்கை ஒளிச்சுவாசத்தில் இழக்கும்?",
  "s1a":"நீர் = {w} g × 100 = {W} g",
  "s1b":"{T} °C இல் C₃ தாவரத்தில் ஒளிச்சுவாசம் ≈ {pr} %",
  "a1":"சுமார் {kg} kg நீர்; {pr} %",
  "q2":"ஒவ்வொரு குளுக்கோஸுக்கும் கால்வின் சுழற்சிக்கு 6 CO₂, 18 ATP தேவை. C₄ தாவரம் அனுப்பும் ஒவ்வொரு CO₂ க்கும் 2 ATP கூடுதலாகச் செலவிடுகிறது. {n} குளுக்கோஸ் உருவாக்க எத்தனை CO₂, ATP தேவை?",
  "s2a":"CO₂ = 6 × {n} = {c}",
  "s2b":"ATP = 18 × {n} + 2 × {c} = {a} + {c} × 2 = {x}",
  "a2":"{c} CO₂, {x} ATP",
  "q3":"ஒரு ஹெக்டேர் பயிர் {m} t உலர் பொருள் தருகிறது. C₃ பயிர் ஒரு t க்கு 600 t நீரும் C₄ பயிர் 300 t நீரும் பயன்படுத்துகின்றன. C₄ பயிர் எவ்வளவு நீரைச் சேமிக்கிறது?",
  "s3a":"C₃: {m} × 600 = {a} t; C₄: {m} × 300 = {b} t",
  "a3":"{d} t நீர் (சுமார் {d} m³)",
  "q4.kranz":"ஓர் இலையில் ஒவ்வொரு நரம்பையும் சுற்றிப் பசுங்கணிகங்கள் நிறைந்த பெரிய கற்றை உறை செல்களின் வளையம் உள்ளது (கிரான்ஸ் அமைப்பு). இது எந்த வகைத் தாவரம்?",
  "q4.night":"ஒரு பாலைவனத் தாவரம் இரவில் மட்டும் இலைத்துளைகளைத் திறக்கிறது; காலையில் அதன் சாறு அதிக அமிலத்தன்மை பெறுகிறது. இது எந்த வகைத் தாவரம்?",
  "q4.pga":"ஒரு சோதனையில் CO₂ நிலைநிறுத்தத்தின் முதல் நிலையான விளைபொருள் 3-கார்பன் அமிலம். இது எந்த வகைத் தாவரம்?",
  "s4.kranz":"கிரான்ஸ் அமைப்பு கால்வின் சுழற்சியை CO₂ செறிவாக உள்ள கற்றை உறையில் வைக்கிறது",
  "s4.night":"இரவில் எடுத்த CO₂ மாலிக் அமிலமாகச் சேமிக்கப்பட்டுச் சாற்றை அமிலமாக்குகிறது",
  "s4.pga":"ரூபிஸ்கோ CO₂ ஐ நேரடியாக 3-பாஸ்போகிளிசரேட்டாக (3 கார்பன்) நிலைநிறுத்துகிறது",
  "s4b":"எனவே தாவர வகை:"
 },
 kn:{
  "sw.nc3":"C₃ ಸಸ್ಯ","sw.nc4":"C₄ ಸಸ್ಯ","sw.ncam":"ಕ್ಯಾಮ್ ಸಸ್ಯ","sw.rice":"ಒಂದು ಹೊಲದಲ್ಲಿ ಭತ್ತ ಮೆಕ್ಕೆಜೋಳದ ಪಕ್ಕ ಬೆಳೆಯುತ್ತದೆ.","sw.cane":"ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆಯ ಬಳಿಯ ಹೊಲದಲ್ಲಿ ಕಬ್ಬು ಬೆಳೆಯುತ್ತದೆ.","sw.cactus":"ಮರುಭೂಮಿಯಲ್ಲಿ ಒಂದು ಪಾಪಾಸುಕಳ್ಳಿ ನಿಂತಿದೆ.","sw.wheat":"ಬೇಸಿಗೆಯ ಬಿಸಿಗಾಳಿಯ ನಡುವೆ ಗೋಧಿ ಬೆಳೆಯುತ್ತದೆ.","sw.desert":"ಬಿಸಿ ಮರುಭೂಮಿಯಲ್ಲಿ ಒಂದು ಒಪುಂಶಿಯಾ ಕಳ್ಳಿ ಬೆಳೆಯುತ್ತದೆ.","sw.gen":"ಬಿಸಿಲಿನಲ್ಲಿ ಒಂದು ಸಸ್ಯ ಬೆಳೆಯುತ್ತದೆ.","sw.temp":"ತಾಪಮಾನ: {T} °C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್). ಫಲಕದಲ್ಲಿ: <b>{nm}</b>.","sw.rubisco":"ಸಸ್ಯಗಳು ರುಬಿಸ್ಕೋ ಎಂಬ ಸಹಾಯಕ ಪ್ರೋಟೀನ್ ಬಳಸಿ CO₂ (ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್) ನಿಂದ ಸಕ್ಕರೆ ತಯಾರಿಸುತ್ತವೆ. ಬಿಸಿಯಲ್ಲಿ ಅದು ಆಗಾಗ ತಪ್ಪಾಗಿ O₂ (ಆಮ್ಲಜನಕ) ಹಿಡಿದು ಕಾರ್ಬನ್ ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ: ಇದೇ <b>ದ್ಯುತಿ ಉಸಿರಾಟ</b>.","sw.kc3":"C₃ ಸಸ್ಯಕ್ಕೆ (ಭತ್ತ, ಗೋಧಿಯಂತಹವು) ಯಾವ ಉಪಾಯವೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ {T} °C ನಲ್ಲಿ ಈ ತಪ್ಪಿನಿಂದ ತನ್ನ ಕಾರ್ಬನ್‌ನ <b>{pr} %</b> ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.kc4":"C₄ ಸಸ್ಯ (ಮೆಕ್ಕೆಜೋಳ, ಕಬ್ಬಿನಂತಹವು) ಮೊದಲು CO₂ ಅನ್ನು 4-ಕಾರ್ಬನ್ ಆಮ್ಲದಲ್ಲಿ ಹಿಡಿದು ಒಳಗಿನ ಕೋಶಗಳಿಗೆ ಪಂಪ್ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ರುಬಿಸ್ಕೋ ಸುತ್ತ CO₂ ತುಂಬಿರುತ್ತದೆ: <b>{pr} %</b> ಮಾತ್ರ ನಷ್ಟ.","sw.kcam":"ಕ್ಯಾಮ್ ಸಸ್ಯ (ಕಳ್ಳಿಯಂತಹದು) ತನ್ನ ಪತ್ರರಂಧ್ರಗಳನ್ನು (ಎಲೆಯ ರಂಧ್ರಗಳು) ರಾತ್ರಿ ಮಾತ್ರ ತೆರೆದು CO₂ ಅನ್ನು ಆಮ್ಲವಾಗಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಹಗಲು ರಂಧ್ರಗಳನ್ನು ಮುಚ್ಚಿ ಅದನ್ನು ಬಳಸುತ್ತದೆ: <b>{pr} %</b> ಮಾತ್ರ ನಷ್ಟ.","sw.sugar":"ಆದ್ದರಿಂದ ಅದು ಅತ್ಯುತ್ತಮ C₄ ದರದ <b>{rel} %</b> ನಲ್ಲಿ ಸಕ್ಕರೆ ತಯಾರಿಸುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ 1 g ಸಕ್ಕರೆಗೆ {tr} g ನೀರು ಬಳಸುತ್ತದೆ. ({T} °C ನಲ್ಲಿ: C₃ {t3} g, C₄ {t4} g.)","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಸ್ಯದ ಬಗೆ ಬದಲಿಸಿ ಅಥವಾ ತಾಪಮಾನ ಏರಿಸಿ, \"ನಿವ್ವಳ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ\" ಮತ್ತು \"ಪ್ರತಿ g ಸಕ್ಕರೆಗೆ ನೀರು\" ಮೂರು ಪಟ್ಟಿಗಳನ್ನು ಹೋಲಿಸಿ.",
  "ex.desert":"🌵 ಬಿಸಿ ಮರುಭೂಮಿಯಲ್ಲಿ ಒಪಂಶಿಯಾ: ಶುಷ್ಕೋದ್ಭಿದ","c.set.desert":"ಹಗಲಿನ ಮರುಭೂಮಿ: ಒಪಂಶಿಯಾ","c.pad":"ಚಪ್ಪಟೆ ಹಸಿರು ಕಾಂಡ","c.spine":"ಎಲೆಗಳು → ಮುಳ್ಳುಗಳು","c.cut":"ದಪ್ಪ ಮೇಣದ ಹೊರಪೊರೆ","c.sunk":"ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರ","c.store":"ನೀರು ಸಂಗ್ರಹಿಸುವ ಕೋಶಗಳು","t3.desert":"ಒಪಂಶಿಯಾದಂತಹ ಮರುಭೂಮಿ ಸಸ್ಯಗಳು (ಶುಷ್ಕೋದ್ಭಿದಗಳು) ನೀರು ಉಳಿಸುತ್ತವೆ: ದಪ್ಪ ಮೇಣದ ಹೊರಪೊರೆ, ಗುಂಡಿಗಳಲ್ಲಿ ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರಗಳು, ಮುಳ್ಳುಗಳಾದ ಎಲೆಗಳು, ಆಹಾರ ತಯಾರಿಸುವ ಚಪ್ಪಟೆ ಹಸಿರು ಕಾಂಡ (ಎಲೆಯಂತಹ ಕಾಂಡ), ನೀರು ಸಂಗ್ರಹ ಅಂಗಾಂಶ, ಮತ್ತು ರಾತ್ರಿ ಮಾತ್ರ ಪತ್ರರಂಧ್ರ ತೆರೆಯುವ ಕ್ಯಾಮ್ ಪಥ.","t6":"ಒಣ ಪ್ರದೇಶಗಳಿಗೆ ಹೊಂದಾಣಿಕೆಗಳು: ಸಸ್ಯಗಳು ನೀರಿನ ನಷ್ಟ ತಗ್ಗಿಸುತ್ತವೆ (ಹೊರಪೊರೆ, ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರಗಳು, ಮುಳ್ಳುಗಳು, ಕ್ಯಾಮ್) ಮತ್ತು ನೀರು ಸಂಗ್ರಹಿಸುತ್ತವೆ; ಕಾಂಗರೂ ಇಲಿಯಂತಹ ಮರುಭೂಮಿ ಪ್ರಾಣಿಗಳು ಆಹಾರದಿಂದಲೇ ನೀರು ಪಡೆದು ತುಂಬಾ ಸಾಂದ್ರ ಮೂತ್ರ ವಿಸರ್ಜಿಸುತ್ತವೆ.","q7":"ಒಪಂಶಿಯಾದಂತಹ ಮರುಭೂಮಿ ಸಸ್ಯಕ್ಕೆ {x} ಇವೆ. ಇದು ಮರುಭೂಮಿಯಲ್ಲಿ ಬದುಕಲು ಹೇಗೆ ನೆರವಾಗುತ್ತದೆ?","s7a":"ಮರುಭೂಮಿ ಸಸ್ಯಗಳು ನೀರು ಉಳಿಸಬೇಕು: ಪ್ರತಿ ಲಕ್ಷಣವೂ ನೀರಿನ ನಷ್ಟ ತಗ್ಗಿಸುತ್ತದೆ, ನೀರು ಸಂಗ್ರಹಿಸುತ್ತದೆ ಅಥವಾ ತಂಪಾದಾಗ CO₂ ತೆಗೆದುಕೊಳ್ಳಲು ಬಿಡುತ್ತದೆ.","ad.0":"ದಪ್ಪ, ಮೇಣದ ಹೊರಪೊರೆ","ad.1":"ಗುಂಡಿಗಳಲ್ಲಿ ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರಗಳು","ad.2":"ಮುಳ್ಳುಗಳಾದ ಎಲೆಗಳು ಮತ್ತು ಚಪ್ಪಟೆ ಹಸಿರು ಕಾಂಡ (ಎಲೆಯಂತಹ ಕಾಂಡ)","ad.3":"ಕ್ಯಾಮ್ ಪಥ","ad.e0":"ಮೇಣ ನೀರು ಒಳಬಿಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಮೇಲ್ಮೈಯಿಂದ ಕಡಿಮೆ ನೀರು ಆವಿಯಾಗುತ್ತದೆ.","ad.e1":"ಗುಂಡಿಯಲ್ಲಿ ತೇವದ ಗಾಳಿ ನಿಂತಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀರಾವಿ ನಿಧಾನವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ.","ad.e2":"ಮುಳ್ಳುಗಳಿಗೆ ಮೇಲ್ಮೈ ತುಂಬಾ ಕಡಿಮೆ, ಅವು ಪ್ರಾಣಿಗಳಿಂದ ರಕ್ಷಿಸುತ್ತವೆ; ಹಸಿರು ಕಾಂಡ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಮಾಡುತ್ತದೆ.","ad.e3":"ತಂಪಾದ ರಾತ್ರಿ ಪತ್ರರಂಧ್ರಗಳು ತೆರೆಯುತ್ತವೆ; CO₂ ಮ್ಯಾಲಿಕ್ ಆಮ್ಲವಾಗಿ ಸಂಗ್ರಹವಾಗಿ ಹಗಲು ಮುಚ್ಚಿದ ಪತ್ರರಂಧ್ರಗಳೊಂದಿಗೆ ಬಳಕೆಯಾಗುತ್ತದೆ.","ad.a0":"ಮೇಲ್ಮೈಯಿಂದ ನೀರಿನ ನಷ್ಟ ತಗ್ಗುತ್ತದೆ.","ad.a1":"ಪತ್ರರಂಧ್ರಗಳಿಂದ ಕಡಿಮೆ ನೀರು ನಷ್ಟವಾಗುತ್ತದೆ.","ad.a2":"ಕಡಿಮೆ ಮೇಲ್ಮೈ, ಕಡಿಮೆ ನೀರಿನ ನಷ್ಟ; ಕಾಂಡ ಆಹಾರ ತಯಾರಿಸುತ್ತದೆ.","ad.a3":"ರಾತ್ರಿ CO₂ ತೆಗೆದುಕೊಂಡು ತುಂಬಾ ಕಡಿಮೆ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t5":"ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರ (C₃ ಪಥ, ಸ್ಟ್ರೋಮಾದಲ್ಲಿ; ಮೆಲ್ವಿನ್ ಕ್ಯಾಲ್ವಿನ್ ¹⁴C ಯಿಂದ ಕಂಡುಹಿಡಿದರು): 1 ಕಾರ್ಬಾಕ್ಸಿಲೀಕರಣ: ರುಬಿಸ್ಕೋ CO₂ ಅನ್ನು Ru⁠BP (5C) ಗೆ ಜೋಡಿಸುತ್ತದೆ → 3-P⁠G⁠A (3C) ನ 2 ಅಣುಗಳು; 2 ಅಪಕರ್ಷಣೆ: ಎ.ಟಿ.ಪಿ. ಮತ್ತು N⁠A⁠D⁠P⁠H P⁠G⁠A ಅನ್ನು ಟ್ರಯೋಸ್ ಫಾಸ್ಫೇಟ್ ಆಗಿಸುತ್ತವೆ, ಅದರ ಕೆಲವು ಭಾಗ ಸಕ್ಕರೆ ಆಗುತ್ತದೆ; 3 ಪುನರುತ್ಪಾದನೆ: ಇನ್ನಷ್ಟು ಎ.ಟಿ.ಪಿ.ಯಿಂದ Ru⁠BP ಮತ್ತೆ ರೂಪುಗೊಳ್ಳುತ್ತದೆ. ಪ್ರತಿ CO₂ ಸ್ಥಿರೀಕರಣಕ್ಕೆ 3 ಎ.ಟಿ.ಪಿ. + 2 N⁠A⁠D⁠P⁠H, ಆದ್ದರಿಂದ ಒಂದು ಗ್ಲೂಕೋಸ್‌ಗೆ 6 ಸುತ್ತುಗಳು: 18 ಎ.ಟಿ.ಪಿ. + 12 N⁠A⁠D⁠P⁠H.",
  "q5":"{n} CO₂ ಅಣುಗಳನ್ನು ಸ್ಥಿರೀಕರಿಸಲು ({g} ಗ್ಲೂಕೋಸ್‌ಗೆ ಸಾಕು) ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರ ಎಷ್ಟು ಎ.ಟಿ.ಪಿ., N⁠A⁠D⁠P⁠H ಬಳಸುತ್ತದೆ?",
  "s5a":"ಪ್ರತಿ CO₂ ಗೆ 3 ಎ.ಟಿ.ಪಿ. + 2 N⁠A⁠D⁠P⁠H",
  "a5":"{a} ಎ.ಟಿ.ಪಿ., {b} N⁠A⁠D⁠P⁠H",
  "q6.carb":"ರುಬಿಸ್ಕೋ CO₂ ಅನ್ನು 5-ಕಾರ್ಬನ್ ಸ್ವೀಕಾರಕಕ್ಕೆ ಜೋಡಿಸುತ್ತದೆ, 6-ಕಾರ್ಬನ್ ಉತ್ಪನ್ನ ಕೂಡಲೇ ಎರಡು 3-ಕಾರ್ಬನ್ ಆಮ್ಲಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ. ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರದ ಯಾವ ಹಂತ?",
  "q6.red":"ಬೆಳಕಿನ ಕ್ರಿಯೆಗಳ ಎ.ಟಿ.ಪಿ. ಮತ್ತು N⁠A⁠D⁠P⁠H 3-P⁠G⁠A ಅನ್ನು ಟ್ರಯೋಸ್ ಫಾಸ್ಫೇಟ್ ಆಗಿಸುತ್ತವೆ. ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರದ ಯಾವ ಹಂತ?",
  "q6.regen":"ಟ್ರಯೋಸ್ ಫಾಸ್ಫೇಟ್ ಅಣುಗಳು ಎ.ಟಿ.ಪಿ. ಬಳಸಿ ಮರುಜೋಡಿಸಲ್ಪಟ್ಟು CO₂ ಸ್ವೀಕಾರಕ ಮತ್ತೆ ರೂಪುಗೊಳ್ಳುತ್ತದೆ. ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರದ ಯಾವ ಹಂತ?",
  "s6a":"ಕ್ರಮ: ಕಾರ್ಬಾಕ್ಸಿಲೀಕರಣ → ಅಪಕರ್ಷಣೆ → ಪುನರುತ್ಪಾದನೆ",
  "s6.carb":"CO₂ + Ru⁠BP → 2 P⁠G⁠A",
  "s6.red":"P⁠G⁠A → ಟ್ರಯೋಸ್ ಫಾಸ್ಫೇಟ್: ಪ್ರತಿ CO₂ ಗೆ 2 ಎ.ಟಿ.ಪಿ. + 2 N⁠A⁠D⁠P⁠H",
  "s6.regen":"ಟ್ರಯೋಸ್ ಫಾಸ್ಫೇಟ್ → Ru⁠BP: ಪ್ರತಿ CO₂ ಗೆ 1 ಎ.ಟಿ.ಪಿ.",
  "a6.carb":"ಕಾರ್ಬಾಕ್ಸಿಲೀಕರಣ",
  "a6.red":"ಅಪಕರ್ಷಣೆ",
  "a6.regen":"Ru⁠BP ಪುನರುತ್ಪಾದನೆ",
  "name":"C3, C4 ಮತ್ತು ಕ್ಯಾಮ್ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","short":"C₃ · C₄ · ಕ್ಯಾಮ್",
  "fsub":"C₃ ಸಸ್ಯಗಳು ರುಬಿಸ್ಕೋ ಮೂಲಕ CO₂ ಅನ್ನು ನೇರವಾಗಿ 3-ಕಾರ್ಬನ್ ಆಮ್ಲವಾಗಿ ಸ್ಥಿರೀಕರಿಸುತ್ತವೆ; C₄ ಸಸ್ಯಗಳು ಮೊದಲು 4-ಕಾರ್ಬನ್ ಆಮ್ಲ ಮಾಡಿ CO₂ ಅನ್ನು ನಾಳಕಟ್ಟು ಕವಚಕ್ಕೆ ಕಳುಹಿಸುತ್ತವೆ; ಕ್ಯಾಮ್ ಸಸ್ಯಗಳು ರಾತ್ರಿ CO₂ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ",
  "idea":"ಎಲ್ಲ ಸಸ್ಯಗಳೂ ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರವನ್ನು ಬಳಸುತ್ತವೆ, ಆದರೆ CO₂ ಅನ್ನು ಬೇರೆ ಬೇರೆ ರೀತಿ ಹಿಡಿಯುತ್ತವೆ. ಬಿಸಿ, ತೀವ್ರ ಬಿಸಿಲು, ಒಣ ಹವೆಯಲ್ಲಿ ರುಬಿಸ್ಕೋ CO₂ ಬದಲು O₂ ಹಿಡಿಯುತ್ತದೆ (ದ್ಯುತಿ ಉಸಿರಾಟ), ಕಾರ್ಬನ್ ವ್ಯರ್ಥವಾಗುತ್ತದೆ. ಮೆಕ್ಕೆಜೋಳ, ಕಬ್ಬಿನಂತಹ C₄ ಸಸ್ಯಗಳು ನಾಳಕಟ್ಟು ಕವಚ ಕೋಶಗಳಲ್ಲಿ ರುಬಿಸ್ಕೋ ಬಳಿ CO₂ ಸಾಂದ್ರಗೊಳಿಸುತ್ತವೆ; ಪಾಪಾಸುಕಳ್ಳಿಯಂತಹ ಕ್ಯಾಮ್ ಸಸ್ಯಗಳು ರಾತ್ರಿ ಮಾತ್ರ ಪತ್ರರಂಧ್ರ ತೆರೆದು ನೀರು ಉಳಿಸುತ್ತವೆ.",
  "p.path":"ಸಸ್ಯದ ಬಗೆ","p.T":"ತಾಪಮಾನ",
  "ex.rice":"🌾 ಹೊಲದಲ್ಲಿ ಮೆಕ್ಕೆಜೋಳದ ಪಕ್ಕ ಭತ್ತ","ex.cane":"🎋 ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ ಬಳಿ ಕಬ್ಬಿನ ಗದ್ದೆ","ex.cactus":"🌵 ರಾತ್ರಿ ಮರುಭೂಮಿಯ ಪಾಪಾಸುಕಳ್ಳಿ","ex.wheat":"🌾 ತೀವ್ರ ಬೇಸಿಗೆಯಲ್ಲಿ ಗೋಧಿ",
  "n.c3":"C₃ ಸಸ್ಯ","n.c4":"C₄ ಸಸ್ಯ","n.cam":"ಕ್ಯಾಮ್ ಸಸ್ಯ",
  "v.pr":"ದ್ಯುತಿ ಉಸಿರಾಟದಲ್ಲಿ ಕಳೆದ ಕಾರ್ಬನ್","v.rel":"ನಿವ್ವಳ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ (ಉತ್ತಮ C₄ = 100 %)","v.tr":"ಪ್ರತಿ g ಸಕ್ಕರೆಗೆ ನೀರು","v.st":"ಪತ್ರರಂಧ್ರ ತೆರೆಯುವುದು","v.fp":"ಮೊದಲ ಉತ್ಪನ್ನ","v.cv":"ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರ ಎಲ್ಲಿ",
  "st.c3":"ಹಗಲು","st.c4":"ಹಗಲು (ಕಡಿಮೆ)","st.cam":"ರಾತ್ರಿ",
  "fp.c3":"3-ಕಾರ್ಬನ್ ಆಮ್ಲ (ಫಾಸ್ಫೋಗ್ಲಿಸರೇಟ್)","fp.c4":"4-ಕಾರ್ಬನ್ ಆಮ್ಲ (ಆಕ್ಸಲೋಅಸಿಟೇಟ್)","fp.cam":"4-ಕಾರ್ಬನ್ ಮ್ಯಾಲಿಕ್ ಆಮ್ಲ, ಸಂಗ್ರಹ",
  "cv.c3":"ಮಧ್ಯಪತ್ರ ಕೋಶಗಳು","cv.c4":"ನಾಳಕಟ್ಟು ಕವಚ ಕೋಶಗಳು","cv.cam":"ಮಧ್ಯಪತ್ರ ಕೋಶಗಳು, ಹಗಲು",
  "t1":"{T} °C ನಲ್ಲಿ {n}: ನಿವ್ವಳ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಉತ್ತಮ C₄ ನ {rel} %, ಪ್ರತಿ ಗ್ರಾಂ ಸಕ್ಕರೆಗೆ {tr} g ನೀರು.",
  "t2.c3":"ರುಬಿಸ್ಕೋ O₂ ಅನ್ನೂ ಹಿಡಿಯುತ್ತದೆ. {T} °C ನಲ್ಲಿ C₃ ಸಸ್ಯ ಸ್ಥಿರೀಕರಿಸಿದ ಕಾರ್ಬನ್‌ನ ಸುಮಾರು {pr} % ದ್ಯುತಿ ಉಸಿರಾಟದಲ್ಲಿ ಮತ್ತೆ ಕಳೆದುಹೋಗುತ್ತದೆ; ಬಿಸಿ ಹೆಚ್ಚಾದಂತೆ ನಷ್ಟ ಹೆಚ್ಚುತ್ತದೆ.",
  "t2.c4":"ಪೆಪ್ ಕಾರ್ಬಾಕ್ಸಿಲೇಸ್ CO₂ ಅನ್ನು (ಎಂದಿಗೂ O₂ ಅಲ್ಲ) 4-ಕಾರ್ಬನ್ ಆಮ್ಲವಾಗಿ ಹಿಡಿದು ನಾಳಕಟ್ಟು ಕವಚಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ; ಅಲ್ಲಿ CO₂ ಅತಿ ಸಾಂದ್ರವಾಗಿರುವುದರಿಂದ ದ್ಯುತಿ ಉಸಿರಾಟ ಬಹುತೇಕ ನಿಲ್ಲುತ್ತದೆ. {T} °C ನಲ್ಲಿ C₃ ಸಸ್ಯ {pr} % ಕಳೆದುಕೊಳ್ಳುತ್ತಿತ್ತು.",
  "t2.cam":"ತಂಪಾದ ರಾತ್ರಿ ಪತ್ರರಂಧ್ರಗಳು ತೆರೆಯುತ್ತವೆ: CO₂ ರಸದಾನಿಯಲ್ಲಿ ಮ್ಯಾಲಿಕ್ ಆಮ್ಲವಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ. ಹಗಲು ಪತ್ರರಂಧ್ರಗಳು ಮುಚ್ಚಿರುತ್ತವೆ, ಆಮ್ಲ ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರಕ್ಕೆ CO₂ ಕೊಡುತ್ತದೆ; ಹಾಗಾಗಿ ತುಂಬಾ ಕಡಿಮೆ ನೀರು ಕಳೆಯುತ್ತದೆ.",
  "t3.rice":"ಭತ್ತ, ಗೋಧಿ C₃ ಬೆಳೆಗಳು; ಮೆಕ್ಕೆಜೋಳ, ಜೋಳ, ಸಜ್ಜೆ C₄ ಬೆಳೆಗಳು. ಅದೇ ಬಿಸಿ ಹೊಲದಲ್ಲಿ ಮೆಕ್ಕೆಜೋಳ ಸಾಮಾನ್ಯವಾಗಿ ವೇಗವಾಗಿ ಬೆಳೆದು ಪ್ರತಿ ಕಿಲೋ ಕಾಳಿಗೆ ಕಡಿಮೆ ನೀರು ಬಳಸುತ್ತದೆ.",
  "t3.cane":"ಭೂಮಿಯ ಅತಿ ಹೆಚ್ಚು ಇಳುವರಿಯ ಬೆಳೆಗಳಲ್ಲಿ ಕಬ್ಬು ಒಂದು: C₄ ಸಸ್ಯವಾದ್ದರಿಂದ ತೀವ್ರ ಉಷ್ಣವಲಯದ ಬಿಸಿಲು, ಶಾಖದಲ್ಲೂ ವೇಗವಾಗಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಮಾಡುತ್ತದೆ.",
  "t3.cactus":"ಪಾಪಾಸುಕಳ್ಳಿ, ಅನಾನಸ್, ಲೋಳೆಸರ ಕ್ಯಾಮ್ ಸಸ್ಯಗಳು. ರಾತ್ರಿ ಮಾತ್ರ ಪತ್ರರಂಧ್ರ ತೆರೆಯುವುದರಿಂದ ಮರುಭೂಮಿಯಲ್ಲಿ ನೀರಿನ ನಷ್ಟ ಬಹಳ ಕಡಿಮೆ, ಆದರೆ ಬೆಳವಣಿಗೆ ನಿಧಾನ.",
  "t3.wheat":"ಗೋಧಿ C₃ ಬೆಳೆ: ಕಾಳು ತುಂಬುವಾಗ ಬಿಸಿಗಾಳಿ ದ್ಯುತಿ ಉಸಿರಾಟ ಹೆಚ್ಚಿಸಿ ಇಳುವರಿ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಅದಕ್ಕೇ ವಿಜ್ಞಾನಿಗಳು ಶಾಖ ತಡೆಯುವ ಗೋಧಿ ತಳಿಗಳನ್ನು ರೂಪಿಸುತ್ತಾರೆ.",
  "t4":"ಕೇಳಿ: ಇಲ್ಲಿ C₃ ಬೆಳೆ ಪ್ರತಿ ಗ್ರಾಂ ಸಕ್ಕರೆಗೆ ಸುಮಾರು {a} g ನೀರು, C₄ ಬೆಳೆ ಸುಮಾರು {b} g ಬಳಸುತ್ತದೆ. ನೀರಿನ ಕೊರತೆಯ ಕಡೆ ನೀವು ಯಾವುದನ್ನು ಬೆಳೆಯುತ್ತೀರಿ, ಏಕೆ?",
  "c.set.rice":"ಹೊಲ: ಭತ್ತ, ಮೆಕ್ಕೆಜೋಳ","c.set.cane":"ಕಬ್ಬಿನ ಗದ್ದೆ","c.set.cactus":"ರಾತ್ರಿ ಮರುಭೂಮಿ","c.set.wheat":"ಗೋಧಿ: ಬಿಸಿಗಾಳಿ",
  "c.meso":"ಮಧ್ಯಪತ್ರ ಕೋಶ","c.bs":"ಕವಚ ಕೋಶ","c.rub":"ರುಬಿಸ್ಕೋ","c.pep":"ಪೆಪ್ ಕಾರ್ಬಾಕ್ಸಿಲೇಸ್","c.calvin":"ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರ","c.pr":"ದ್ಯುತಿ ಉಸಿರಾಟ",
  "c.night":"ರಾತ್ರಿ","c.day":"ಹಗಲು","c.open":"ಪತ್ರರಂಧ್ರ ತೆರೆದಿದೆ","c.shut":"ಪತ್ರರಂಧ್ರ ಮುಚ್ಚಿದೆ","c.mal":"ಮ್ಯಾಲಿಕ್ ಆಮ್ಲ ಸಂಗ್ರಹ",
  "c.rate":"ನಿವ್ವಳ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","c.water":"ಪ್ರತಿ g ಸಕ್ಕರೆಗೆ ನೀರು","c.T":"ತಾಪಮಾನ: {T} °C","c.ro":"ದರ {rel} % · ನೀರು {tr} g/g",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} °C ನಲ್ಲಿ {n} ಪ್ರತಿ ಗ್ರಾಂ ಸಕ್ಕರೆಗೆ {w} g ನೀರು ಬಳಸುತ್ತದೆ. 100 g ಸಕ್ಕರೆ ಮಾಡಲು ಎಷ್ಟು ನೀರು, ಮತ್ತು C₃ ಸಸ್ಯ ಸ್ಥಿರೀಕರಿಸಿದ ಕಾರ್ಬನ್‌ನ ಎಷ್ಟು ಭಾಗ ದ್ಯುತಿ ಉಸಿರಾಟದಲ್ಲಿ ಕಳೆಯುತ್ತದೆ?",
  "s1a":"ನೀರು = {w} g × 100 = {W} g",
  "s1b":"{T} °C ನಲ್ಲಿ C₃ ಸಸ್ಯದಲ್ಲಿ ದ್ಯುತಿ ಉಸಿರಾಟ ≈ {pr} %",
  "a1":"ಸುಮಾರು {kg} kg ನೀರು; {pr} %",
  "q2":"ಪ್ರತಿ ಗ್ಲೂಕೋಸ್‌ಗೆ ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರಕ್ಕೆ 6 CO₂, 18 ATP ಬೇಕು. C₄ ಸಸ್ಯ ಕಳುಹಿಸುವ ಪ್ರತಿ CO₂ ಗೆ 2 ATP ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡುತ್ತದೆ. {n} ಗ್ಲೂಕೋಸ್ ಮಾಡಲು ಎಷ್ಟು CO₂, ATP ಬೇಕು?",
  "s2a":"CO₂ = 6 × {n} = {c}",
  "s2b":"ATP = 18 × {n} + 2 × {c} = {a} + {c} × 2 = {x}",
  "a2":"{c} CO₂, {x} ATP",
  "q3":"ಒಂದು ಹೆಕ್ಟೇರ್ ಬೆಳೆ {m} t ಒಣ ವಸ್ತು ಕೊಡುತ್ತದೆ. C₃ ಬೆಳೆ ಪ್ರತಿ t ಗೆ 600 t ನೀರು, C₄ ಬೆಳೆ 300 t ಬಳಸುತ್ತದೆ. C₄ ಬೆಳೆ ಎಷ್ಟು ನೀರು ಉಳಿಸುತ್ತದೆ?",
  "s3a":"C₃: {m} × 600 = {a} t; C₄: {m} × 300 = {b} t",
  "a3":"{d} t ನೀರು (ಸುಮಾರು {d} m³)",
  "q4.kranz":"ಒಂದು ಎಲೆಯಲ್ಲಿ ಪ್ರತಿ ನಾಳದ ಸುತ್ತ ಹರಿತಕಣಗಳಿಂದ ತುಂಬಿದ ದೊಡ್ಡ ಕವಚ ಕೋಶಗಳ ಉಂಗುರವಿದೆ (ಕ್ರಾಂಜ್ ರಚನೆ). ಇದು ಯಾವ ಬಗೆಯ ಸಸ್ಯ?",
  "q4.night":"ಒಂದು ಮರುಭೂಮಿ ಸಸ್ಯ ರಾತ್ರಿ ಮಾತ್ರ ಪತ್ರರಂಧ್ರ ತೆರೆಯುತ್ತದೆ; ಬೆಳಿಗ್ಗೆ ಅದರ ರಸ ಹೆಚ್ಚು ಆಮ್ಲೀಯವಾಗುತ್ತದೆ. ಇದು ಯಾವ ಬಗೆಯ ಸಸ್ಯ?",
  "q4.pga":"ಒಂದು ಪ್ರಯೋಗದಲ್ಲಿ CO₂ ಸ್ಥಿರೀಕರಣದ ಮೊದಲ ಸ್ಥಿರ ಉತ್ಪನ್ನ 3-ಕಾರ್ಬನ್ ಆಮ್ಲ. ಇದು ಯಾವ ಬಗೆಯ ಸಸ್ಯ?",
  "s4.kranz":"ಕ್ರಾಂಜ್ ರಚನೆ ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರವನ್ನು CO₂ ಸಾಂದ್ರವಾಗಿರುವ ಕವಚದಲ್ಲಿ ಇರಿಸುತ್ತದೆ",
  "s4.night":"ರಾತ್ರಿ ತೆಗೆದ CO₂ ಮ್ಯಾಲಿಕ್ ಆಮ್ಲವಾಗಿ ಸಂಗ್ರಹವಾಗಿ ರಸವನ್ನು ಆಮ್ಲೀಯಗೊಳಿಸುತ್ತದೆ",
  "s4.pga":"ರುಬಿಸ್ಕೋ CO₂ ಅನ್ನು ನೇರವಾಗಿ 3-ಫಾಸ್ಫೋಗ್ಲಿಸರೇಟ್ ಆಗಿ (3 ಕಾರ್ಬನ್) ಸ್ಥಿರೀಕರಿಸುತ್ತದೆ",
  "s4b":"ಹಾಗಾಗಿ ಸಸ್ಯದ ಬಗೆ:"
 }
},
kw:{
  en:{law:["c3 plant","c4 plant","cam plant","c3","c4","kranz","photorespiration","rubisco","pep carboxylase","bundle sheath","carbon fixation","calvin cycle","hatch-slack","crassulacean"],
    ex:{rice:["rice","paddy","beside maize","next to maize"],cane:["sugarcane","sugar cane","sugar mill"],cactus:["cactus","at night","desert"],wheat:["wheat","hot summer","heat wave"],desert:["xerophyte", "opuntia", "prickly pear", "sunken stomata", "phylloclade", "thick cuticle", "desert plant"]},
    param:{T:["temperature"]},
    cf:["xerophyte", "opuntia", "prickly pear", "sunken stomata", "phylloclade", "thick cuticle", "desert plant","c3","c4","c₃","c₄","cam plant","kranz","photorespiration","rubisco","pep carboxylase","bundle sheath","carbon fixation","crassulacean","hatch-slack"],
    xero:["xerophyte", "opuntia", "prickly pear", "sunken stomata", "phylloclade", "thick cuticle", "desert plant", "desert adaptation", "adaptations of desert", "adaptation"],c3w:["c3","c₃"],c4w:["c4","c₄","kranz"],camw:["cam plant","cam ","crassulacean","at night"]},
  es:{law:["planta c3","planta c4","planta cam","kranz","fotorrespiración","fotorrespiracion","rubisco","pep carboxilasa","vaina del haz","fijación del carbono","ciclo de calvin"],
    ex:{rice:["arroz","arrozal","junto al maíz"],cane:["caña de azúcar","ingenio"],cactus:["cactus","de noche","desierto"],wheat:["trigo","verano caluroso","ola de calor"],desert:["xerófita", "opuntia", "nopal", "estomas hundidos", "filocladio", "cutícula gruesa", "planta del desierto", "plantas del desierto"]},
    param:{T:["temperatura"]},
    cf:["xerófita", "opuntia", "nopal", "estomas hundidos", "filocladio", "cutícula gruesa", "planta del desierto", "plantas del desierto","c3","c4","c₃","c₄","planta cam","kranz","fotorrespiración","fotorrespiracion","rubisco","pep carboxilasa","vaina del haz","fijación del carbono"],
    xero:["xerófita", "opuntia", "nopal", "estomas hundidos", "filocladio", "cutícula gruesa", "planta del desierto", "plantas del desierto", "adaptacion", "adaptación", "adaptaciones"],c3w:["c3","c₃"],c4w:["c4","c₄","kranz"],camw:["planta cam","cam ","de noche"]},
  hi:{law:["कैम पौधा","क्रैंज़","प्रकाशश्वसन","रूबिस्को","पूलाच्छद","कार्बन स्थिरीकरण","केल्विन चक्र","पेप कार्बोक्सिलेज"],
    ex:{rice:["धान","मक्का के पास"],cane:["गन्ना","गन्ने","चीनी मिल"],cactus:["नागफनी","रात में","रेगिस्तान"],wheat:["गेहूँ","गेहूं","लू","तेज़ गर्मी"],desert:["मरुद्भिद", "ओपंशिया", "धँसे रंध्र", "गर्तीय रंध्र", "पर्णाभ स्तंभ", "मोटी उपत्वचा", "रेगिस्तानी पौध", "मरुस्थलीय पौध"]},
    param:{T:["तापमान"]},
    cf:["मरुद्भिद", "ओपंशिया", "धँसे रंध्र", "गर्तीय रंध्र", "पर्णाभ स्तंभ", "मोटी उपत्वचा", "रेगिस्तानी पौध", "मरुस्थलीय पौध","c3","c4","c₃","c₄","कैम पौध","कैम पादप","क्रैंज़","प्रकाशश्वसन","रूबिस्को","पूलाच्छद","कार्बन स्थिरीकरण","पेप कार्बोक्सिलेज"],
    xero:["मरुद्भिद", "ओपंशिया", "धँसे रंध्र", "गर्तीय रंध्र", "पर्णाभ स्तंभ", "मोटी उपत्वचा", "रेगिस्तानी पौध", "मरुस्थलीय पौध", "अनुकूलन"],c3w:["c3","c₃"],c4w:["c4","c₄","क्रैंज़"],camw:["कैम पौध","कैम पादप","रात में"]},
  te:{law:["కామ్ మొక్క","క్రాంజ్","కాంతి శ్వాసక్రియ","రూబిస్కో","నాళికాపుంజపు తొడుగు","కార్బన్ స్థాపన","కాల్విన్ వలయ","పెప్ కార్బాక్సిలేజ్"],
    ex:{rice:["వరి","మొక్కజొన్న పక్కన"],cane:["చెరకు","చక్కెర కర్మాగార"],cactus:["బ్రహ్మజెముడు","రాత్రి","ఎడారి"],wheat:["గోధుమ","వడగాలి","వేసవి"],desert:["ఎడారి మొక్క", "క్సీరోఫైట్", "ఒపన్షియా", "నాగజెముడు", "పత్రాభకాండ", "దళసరి అవభాసిని", "మునిగిన పత్రరంధ్ర"]},
    param:{T:["ఉష్ణోగ్రత"]},
    cf:["ఎడారి మొక్క", "క్సీరోఫైట్", "ఒపన్షియా", "నాగజెముడు", "పత్రాభకాండ", "దళసరి అవభాసిని", "మునిగిన పత్రరంధ్ర","c3","c4","c₃","c₄","కామ్ మొక్క","క్రాంజ్","కాంతి శ్వాసక్రియ","రూబిస్కో","నాళికాపుంజపు తొడుగు","కార్బన్ స్థాపన","పెప్ కార్బాక్సిలేజ్"],
    xero:["ఎడారి మొక్క", "క్సీరోఫైట్", "ఒపన్షియా", "నాగజెముడు", "పత్రాభకాండ", "దళసరి అవభాసిని", "మునిగిన పత్రరంధ్ర", "అనుకూలన"],c3w:["c3","c₃"],c4w:["c4","c₄","క్రాంజ్"],camw:["కామ్ మొక్క","రాత్రి"]},
  ta:{law:["காம் தாவர","கிரான்ஸ்","ஒளிச்சுவாச","ரூபிஸ்கோ","கற்றை உறை","கார்பன் நிலைநிறுத்த","கால்வின் சுழற்சி","பெப் கார்பாக்சிலேஸ்"],
    ex:{rice:["நெல்","மக்காச்சோளம் அருகே"],cane:["கரும்பு","சர்க்கரை ஆலை"],cactus:["கள்ளி","இரவில்","பாலைவன"],wheat:["கோதுமை","வெப்ப அலை","கோடை"],desert:["வறண்ட நிலத் தாவர", "சப்பாத்திக்கள்ளி", "குழிந்த இலைத்துளை", "இலைத்தொழில் தண்டு", "தடித்த கியூட்டிக்கிள்", "பாலைவனத் தாவர"]},
    param:{T:["வெப்பநிலை"]},
    cf:["வறண்ட நிலத் தாவர", "சப்பாத்திக்கள்ளி", "குழிந்த இலைத்துளை", "இலைத்தொழில் தண்டு", "தடித்த கியூட்டிக்கிள்", "பாலைவனத் தாவர","c3","c4","c₃","c₄","காம் தாவர","கிரான்ஸ்","ஒளிச்சுவாச","ரூபிஸ்கோ","கற்றை உறை","கார்பன் நிலைநிறுத்த","பெப் கார்பாக்சிலேஸ்"],
    xero:["வறண்ட நிலத் தாவர", "சப்பாத்திக்கள்ளி", "குழிந்த இலைத்துளை", "இலைத்தொழில் தண்டு", "தடித்த கியூட்டிக்கிள்", "பாலைவனத் தாவர", "தகவமைப்பு"],c3w:["c3","c₃"],c4w:["c4","c₄","கிரான்ஸ்"],camw:["காம் தாவர","இரவில்"]},
  kn:{law:["ಕ್ಯಾಮ್ ಸಸ್ಯ","ಕ್ರಾಂಜ್","ದ್ಯುತಿ ಉಸಿರಾಟ","ರುಬಿಸ್ಕೋ","ನಾಳಕಟ್ಟು ಕವಚ","ಕಾರ್ಬನ್ ಸ್ಥಿರೀಕರಣ","ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರ","ಪೆಪ್ ಕಾರ್ಬಾಕ್ಸಿಲೇಸ್"],
    ex:{rice:["ಭತ್ತ","ಮೆಕ್ಕೆಜೋಳದ ಪಕ್ಕ"],cane:["ಕಬ್ಬು","ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ"],cactus:["ಪಾಪಾಸುಕಳ್ಳಿ","ಕಳ್ಳಿ","ರಾತ್ರಿ","ಮರುಭೂಮಿ"],wheat:["ಗೋಧಿ","ಬಿಸಿಗಾಳಿ","ಬೇಸಿಗೆ"],desert:["ಮರುಭೂಮಿ ಸಸ್ಯ", "ಶುಷ್ಕೋದ್ಭಿದ", "ಒಪಂಶಿಯಾ", "ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರ", "ಎಲೆಯಂತಹ ಕಾಂಡ", "ದಪ್ಪ ಹೊರಪೊರೆ"]},
    param:{T:["ತಾಪಮಾನ"]},
    cf:["ಮರುಭೂಮಿ ಸಸ್ಯ", "ಶುಷ್ಕೋದ್ಭಿದ", "ಒಪಂಶಿಯಾ", "ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರ", "ಎಲೆಯಂತಹ ಕಾಂಡ", "ದಪ್ಪ ಹೊರಪೊರೆ","c3","c4","c₃","c₄","ಕ್ಯಾಮ್ ಸಸ್ಯ","ಕ್ರಾಂಜ್","ದ್ಯುತಿ ಉಸಿರಾಟ","ರುಬಿಸ್ಕೋ","ನಾಳಕಟ್ಟು ಕವಚ","ಕಾರ್ಬನ್ ಸ್ಥಿರೀಕರಣ","ಪೆಪ್ ಕಾರ್ಬಾಕ್ಸಿಲೇಸ್"],
    xero:["ಮರುಭೂಮಿ ಸಸ್ಯ", "ಶುಷ್ಕೋದ್ಭಿದ", "ಒಪಂಶಿಯಾ", "ತಗ್ಗಿದ ಪತ್ರರಂಧ್ರ", "ಎಲೆಯಂತಹ ಕಾಂಡ", "ದಪ್ಪ ಹೊರಪೊರೆ", "ಹೊಂದಾಣಿಕೆ"],c3w:["c3","c₃"],c4w:["c4","c₄","ಕ್ರಾಂಜ್"],camw:["ಕ್ಯಾಮ್ ಸಸ್ಯ","ರಾತ್ರಿ"]}
}
});
})(window.TB);
