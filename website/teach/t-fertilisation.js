// Sexual Reproduction in Flowering Plants: Double Fertilisation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='fertilisation', tx=TB.tr(ID);
const MODE=['🌸','🍌','🌾'], MK=['df','parth','apo'];
// NCERT: ploidy of the cells of a flower (factor × n)
const CELLS=[['egg',1],['syn',1],['anti',1],['pen',3],['endo',3],['zyg',2],['gen',1],['nuc',2],['integ',2]];
// unknown values fall back to the default (double fertilisation, style 100 mm, 5 mm/h, n = 12)
const fix=p=>{ if(!MODE.includes(p.mode)) p.mode=MODE[0]; const d={L:100,v:5,n:12}, lim={L:[1,300],v:[0.5,20],n:[2,40]};
  Object.keys(d).forEach(k=>{ let x=+p[k]; if(!isFinite(x)) x=d[k]; p[k]=clamp(x,lim[k][0],lim[k][1]); }); p.n=Math.round(p.n); p.L=Math.round(p.L); p.v=Math.round(p.v*2)/2; return p; };
TB.topic({
id:ID, subj:'bio', ord:67, short:'n + n = 2n · n + n + n = 3n',
hint:[],
// double fertilisation / embryo sac / triple fusion / endosperm / apomixis words beat Pollination (pollen tube, ovule) and Seed Germination
route:[{kw:'df',s:24}],
formula:'syngamy: n + n = 2n (zygote) · triple fusion: n + 2n = 3n (endosperm) · t = L ÷ v',
params:{ L:{l:'p.L',u:'mm',min:1,max:300,step:1}, v:{l:'p.v',u:'mm/h',min:0.5,max:20,step:0.5}, n:{l:'p.n',min:2,max:40,step:1}, mode:{l:'p.mode',choice:MODE} },
examples:[
  {id:'tube',set:{L:100,v:5,n:12,mode:'🌸'}},
  {id:'coconut',set:{L:20,v:2,n:16,mode:'🌸'}},
  {id:'seedless',set:{L:10,v:2,n:11,mode:'🍌'}},
  {id:'apomixis',set:{L:5,v:2,n:10,mode:'🌾'}}
],
calc(p){ fix(p); const m=MK[MODE.indexOf(p.mode)]; return {m,T:p.L/p.v,d:2*p.n,e:3*p.n,df:m==='df'}; },
vals(p,r){ return [[tx('p.mode'),p.mode+' '+tx('m.'+r.m)],[tx('v.T'),r.df?fmt(r.T)+' h':'—'],[tx('v.egg'),'n = '+p.n],
  [tx('v.zyg'),r.m==='parth'?tx('none'):r.m==='apo'?'2n = '+r.d+' · '+tx('nofuse'):'2n = '+r.d],[tx('v.pen'),r.df?'3n = '+r.e:r.m==='apo'?tx('apoend'):tx('none')],
  [tx('v.seed'),tx('seed.'+r.m)],[tx('v.fus'),r.df?'2':'0']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], n=p.n, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=['tube','coconut','seedless','apomixis'].includes(ex.id)?S('st_'+ex.id,{L:fmt(p.L)}):'';
  out.push(st+' '+S('shows',{m:S('m_'+r.m),n}));
  if(r.df){ out.push(S('dfWhat'));
    out.push(S('dfTime',{L:fmt(p.L),v:fmt(p.v),T:fmt(r.T)}));
    out.push(S('dfSets',{n,d:r.d,e:r.e}));
    out.push(S('dfTry')); }
  else { out.push(S(r.m==='parth'?'pWhat':'aWhat'));
    out.push(r.m==='parth'?S('pSets',{n}):S('aSets',{n,d:r.d}));
    out.push(S('tryRoute')); }
  return out; },
talk(p,r,ex){ return [r.df?tx('t1.df',{L:fmt(p.L),v:fmt(p.v),T:fmt(r.T)}):tx('t1.'+r.m),
    r.df?tx('t2.df',{n:p.n,d:r.d,e:r.e}):tx('t2.'+r.m,{n:p.n,d:r.d}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, tt=fin?0:t, ph=fin?10:t%10, grow=clamp(ph/5,0,1), mv=clamp((ph-5)/2,0,1), done=ph>=7;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,290,466,14); c.clip();
  if(id==='tube'){ c.fillStyle='#e8eaf6'; c.fillRect(10,64,290,466); c.fillStyle='#8d6e63'; c.fillRect(10,440,290,90);
    c.fillStyle='#cfd8dc'; c.fillRect(60,400,180,14); c.fillStyle='rgba(144,202,249,0.6)'; c.beginPath(); c.ellipse(150,398,40,8,0,0,7); c.fill();
    for(let i=0;i<5;i++){ const x=125+i*12, y=398; c.fillStyle='#fdd835'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); c.strokeStyle='#f9a825'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+6,y+8,x+4+grow*14*Math.sin(i),y+2+grow*10); c.stroke(); }
    c.strokeStyle='#558b2f'; c.lineWidth=5; c.beginPath(); c.moveTo(150,380); c.lineTo(150,200); c.stroke();
    for(let i=0;i<6;i++){ const a=i*1.047+tt*0.05; c.fillStyle='#fff'; c.beginPath(); c.ellipse(150+Math.cos(a)*40,170+Math.sin(a)*30,40,12,a,0,7); c.fill(); c.strokeStyle='#e1bee7'; c.lineWidth=1; c.stroke(); }
    c.fillStyle='#ff8f00'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(150+Math.cos(i)*22,165+Math.sin(i)*16,4,0,7); c.fill(); } c.font='26px '+CF; c.textAlign='center'; c.fillText('🔬',255,380); }
  else if(id==='coconut'){ c.fillStyle='#b3e5fc'; c.fillRect(10,64,290,466); c.fillStyle='#f0d9a0'; c.fillRect(10,440,290,90);
    c.strokeStyle='#8d6e63'; c.lineWidth=14; c.beginPath(); c.moveTo(90,450); c.quadraticCurveTo(110,300,160,170); c.stroke();
    c.strokeStyle='#2e7d32'; c.lineWidth=5; for(let i=0;i<7;i++){ const a=-2.9+i*0.47+(fin?0:Math.sin(tt+i)*0.05); c.beginPath(); c.moveTo(160,170); c.quadraticCurveTo(160+Math.cos(a)*70,170+Math.sin(a)*70-20,160+Math.cos(a)*120,170+Math.sin(a)*120+30); c.stroke(); }
    c.fillStyle='#6d4c41'; [[150,190],[172,195],[160,210]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); });
    c.fillStyle='#8bc34a'; c.beginPath(); c.arc(230,380,40,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(230,380,30,0,7); c.fill(); c.fillStyle='rgba(144,202,249,0.8)'; c.beginPath(); c.arc(230,380,24,0,7); c.fill();
    c.font='26px '+CF; c.textAlign='center'; c.fillText('🥥',60,420); }
  else if(id==='seedless'){ c.fillStyle='#fff8e1'; c.fillRect(10,64,290,466); for(let i=0;i<6;i++){ c.fillStyle=i%2?'#fff':'#43a047'; c.fillRect(10+i*49,64,49,40); }
    c.fillStyle='#8d6e63'; c.fillRect(10,330,290,200); c.fillStyle='#6d4c41'; c.fillRect(10,320,290,14);
    c.font='50px '+CF; c.textAlign='center'; c.fillText('🍌🍌',100,300); c.fillText('🍇',230,300+(fin?0:Math.sin(tt*2)*2));
    c.fillStyle='#fff59d'; c.beginPath(); c.ellipse(150,430,90,30,0,0,7); c.fill(); c.fillStyle='#f9a825'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(100+i*20,430+(i%2?6:-6),2,0,7); c.fill(); } }
  else { c.fillStyle='#e3f2fd'; c.fillRect(10,64,290,466); c.fillStyle='#9ccc65'; c.fillRect(10,330,290,200);
    for(let i=0;i<22;i++){ const x=20+i*13, h=120+((i*37)%60), sw=fin?0:Math.sin(tt*1.5+i*0.4)*8; c.strokeStyle=i%3?'#7cb342':'#558b2f'; c.lineWidth=3; c.beginPath(); c.moveTo(x,470); c.quadraticCurveTo(x+sw/2,470-h/2,x+sw,470-h); c.stroke();
      if(i%4===0){ c.fillStyle='#c0a060'; for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(x+sw+(k%2?4:-4),470-h+k*7,3,5,0,0,7); c.fill(); } } } }
  c.restore();
  label(c,tx('c.set.'+id),155,36,THEME.gold,15);
  // ---- middle: the pistil; the pollen tube grows down the style
  const px=400, sy0=110, sy1=330, oy=400;
  c.fillStyle='#c5e1a5'; c.beginPath(); c.moveTo(px-16,sy0); c.lineTo(px+16,sy0); c.lineTo(px+10,sy1); c.lineTo(px-10,sy1); c.fill();
  c.fillStyle='#aed581'; c.beginPath(); c.ellipse(px,sy0,34,14,0,0,7); c.fill();
  c.fillStyle=r.m==='parth'?'#fff176':'#dcedc8'; const sw=r.m==='parth'?1+0.4*grow:1; c.beginPath(); c.ellipse(px,oy,62*sw,80*sw,0,0,7); c.fill(); c.strokeStyle='#7cb342'; c.lineWidth=3; c.stroke();
  c.fillStyle=r.m==='parth'?'rgba(141,110,99,0.5)':'#fff3e0'; c.beginPath(); c.ellipse(px,oy+10,26,36,0,0,7); c.fill(); c.strokeStyle='#bcaaa4'; c.lineWidth=2; c.stroke();
  if(r.df||(id==='tube'&&r.m!=='parth')){ c.fillStyle='#fdd835'; c.beginPath(); c.arc(px-8,sy0-8,7,0,7); c.fill();
    if(r.df){ const L=(sy1-sy0)+60, len=L*grow; c.strokeStyle='#f57f17'; c.lineWidth=4; c.beginPath(); c.moveTo(px-8,sy0-4);
      const a=Math.min(len,sy1-sy0); c.lineTo(px-2,sy0+a); if(len>sy1-sy0){ c.quadraticCurveTo(px+30,sy1+20,px+(len-(sy1-sy0))*0.4,oy-26+(len-(sy1-sy0))*0.3); } c.stroke();
      c.fillStyle='#e65100'; c.beginPath(); c.arc(px-2,sy0+Math.min(a,sy1-sy0)-6,3,0,7); c.fill(); } }
  label(c,r.df?tx('c.tube',{x:fmt(p.L*grow),L:fmt(p.L),h:fmt(r.T*grow)}):tx('c.notube'),px,sy0-34,THEME.ink,13);
  label(c,tx('c.style',{L:fmt(p.L)}),px-24,(sy0+sy1)/2,THEME.muted,12,'right');
  // ---- right: the embryo sac, enlarged
  const ex0=760, ey0=300; c.fillStyle=THEME.panel; rr(c,560,150,390,300,14); c.fill();
  c.strokeStyle='#8d6e63'; c.lineWidth=3; c.fillStyle='rgba(255,243,224,0.9)'; c.beginPath(); c.ellipse(ex0,ey0,170,95,0,0,7); c.fill(); c.stroke();
  // antipodals (left), central cell with polar nuclei, egg apparatus at the micropyle (right)
  c.fillStyle='#ce93d8'; [[615,268],[605,300],[615,332]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,15,0,7); c.fill(); });
  const fused=(r.df&&done)||r.m==='apo';
  c.fillStyle=r.df&&done?'#ff7043':'#90caf9'; if(r.df&&done){ c.beginPath(); c.arc(ex0-10,ey0,18,0,7); c.fill(); } else { c.beginPath(); c.arc(ex0-26,ey0,11,0,7); c.arc(ex0+4,ey0,11,0,7); c.fill(); }
  c.fillStyle='#a5d6a7'; [[880,262],[880,338]].forEach(([x,y])=>{ c.beginPath(); c.ellipse(x,y,22,14,0,0,7); c.fill(); });
  c.fillStyle=fused?'#ef5350':'#f48fb1'; c.beginPath(); c.arc(865,ey0,20,0,7); c.fill();
  if(r.df&&!done&&ph>=5){ const g1x=930-(930-865)*mv, g2x=930-(930-(ex0-10))*mv; c.fillStyle='#f57f17'; c.beginPath(); c.arc(g1x,ey0-6+6*mv,6,0,7); c.fill(); c.beginPath(); c.arc(g2x,ey0+10-10*mv,6,0,7); c.fill(); }
  c.strokeStyle='#f57f17'; c.lineWidth=3; if(r.df&&ph>=4){ c.beginPath(); c.moveTo(948,ey0); c.lineTo(925,ey0); c.stroke(); }
  if(r.m==='apo'){ c.fillStyle='#ef5350'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(842-i*10,ey0+(i-1)*14,5+(fin?3:2*mv),0,7); c.fill(); } }
  label(c,tx('c.anti')+' (n)',640,190,THEME.ink,12);
  label(c,r.df&&done?tx('c.pen')+' 3n = '+r.e:tx('c.polar')+' n + n',ex0-10,ey0+56,r.df&&done?THEME.good:THEME.ink,13);
  label(c,fused?(r.m==='apo'?tx('c.apo')+' 2n = '+r.d:tx('c.zyg')+' 2n = '+r.d):tx('c.egg')+' n = '+p.n,860,ey0-58,fused?THEME.good:THEME.ink,13);
  label(c,tx('c.syn'),880,ey0+66,THEME.muted,12);
  label(c,tx('c.mic'),900,170,THEME.muted,12);
  readout(c,[r.df?tx('c.T',{L:fmt(p.L),v:fmt(p.v),T:fmt(r.T)}):tx('c.mode.'+r.m),r.df?tx('c.fuse',{n:p.n,d:r.d,e:r.e}):tx('seed.'+r.m)],560,462);
},
problems(p,r,ex){ fix(p);
  const cur={from:true,q:tx('q1',{L:fmt(p.L),v:fmt(p.v),n:p.n}),steps:[`t = ${fmt(p.L)} ÷ ${fmt(p.v)} = ${fmt(r.T)} h`,tx('s1b',{n:p.n,d:r.d,e:r.e})],ans:tx('a1',{T:fmt(r.T),d:r.d,e:r.e})};
  const cl=pick(CELLS), n2=pick([7,8,10,12,14,20]);
  const q2={q:tx('q2',{d:2*n2,cell:tx('cl.'+cl[0])}),steps:[tx('s2a',{n:n2,d:2*n2}),tx('s2.'+cl[1],{x:cl[1]*n2})],ans:String(cl[1]*n2)};
  const o=rint(4,30,2);
  const q3={q:tx('q3',{o}),steps:[tx('s3a',{o}),tx('s3b',{x:2*o})],ans:tx('a3',{o,x:2*o})};
  const v4=pick([1,2,2.5,4,5]), L4=v4*pick([2,4,6,8,10]);
  const q4={q:tx('q4',{L:fmt(L4),v:fmt(v4)}),steps:[tx('s4a'),`${fmt(L4)} ÷ ${fmt(v4)} = ${fmt(L4/v4)} h`],ans:fmt(L4/v4)+' h'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const K=x.KW||{}, raw=(x.raw||'').toLowerCase();
  if(x.has(q,K.apo||[])) setP('mode','🌾','🌾 '+tx('m.apo')); else if(x.has(q,K.parth||[])) setP('mode','🍌','🍌 '+tx('m.parth')); else if(x.has(q,K.dfw||[])) setP('mode','🌸','🌸 '+tx('m.df'));
  const rate=raw.match(/(\d+(?:\.\d+)?)\s*mm\s*(?:\/\s*h|per\s*h|por\s*h|प्रति\s*घंट|\/\s*గంట|ప్రతి\s*గంట|ஒரு\s*மணி|மணிக்கு|ಪ್ರತಿ\s*ಗಂಟೆ|ಗಂಟೆಗೆ|గంటకు)/);
  let rv=null; if(rate){ rv=+rate[1]; setP('v',rv); }
  const m2=raw.match(/2\s*n\s*[=:]\s*(\d+)/), m1=m2?null:raw.match(/(^|[^0-9a-zऀ-෿])n\s*[=:]\s*(\d+)/);
  if(m2) setP('n',m2[1]/2,'2n = '+m2[1]+' → n = '+fmt(m2[1]/2)); else if(m1) setP('n',+m1[2]);
  let usedRate=false;
  nums.forEach(n=>{ if(n.u==='n'){ n.kind='used'; return; }
    if(rv!=null&&!usedRate&&n.v===rv&&raw.slice(n.at,n.at+14).match(/mm\s*(\/|per|por|प्रति|ప్రతి|ஒரு|மணி|ಪ್ರತಿ|ಗಂಟೆ|గంట)/)){ n.kind='used'; usedRate=true; return; }
    if((m2&&n.v===+m2[1])||(m1&&n.v===+m1[2])){ n.kind='used'; return; }
    if(n.kind==='length'){ const mm=n.v*n.f*1000; if(mm>=1&&mm<=300){ setP('L',mm); n.kind='used'; } } }); },
tests:[
  ["en","pollen tube grows 5 mm/h down a 100 mm style to the embryo sac: double fertilisation, n = 12","tube",{"L":100,"v":5,"n":12,"mode":"🌸"}],
  ["en","coconut water is free-nuclear endosperm: triple fusion, style 20 mm, tube 2 mm per hour, 2n = 32","coconut",{"L":20,"v":2,"n":16,"mode":"🌸"}],
  ["en","seedless banana by parthenocarpy, no fertilisation","seedless",{"mode":"🍌"}],
  ["en","apomixis in grasses: seeds without fertilisation, n = 10","apomixis",{"mode":"🌾","n":10}],
  ["es","doble fecundación: el tubo polínico crece 5 mm/h por un estilo de 100 mm hasta el saco embrionario","tube",{"L":100,"v":5,"mode":"🌸"}],
  ["es","agua de coco: endospermo por triple fusión, 2n = 32","coconut",{"n":16}],
  ["hi","द्विनिषेचन: परागनलिका 5 mm प्रति घंटा, वर्तिका 100 mm, भ्रूणकोष","tube",{"L":100,"v":5}],
  ["hi","नारियल पानी भ्रूणपोष है: त्रिसंलयन, 2n = 32","coconut",{"n":16}],
  ["te","విత్తనాలు లేని అరటి: అనిషేకఫలనం","seedless",{"mode":"🍌"}],
  ["te","కొబ్బరి నీళ్ళు అంకురచ్ఛదం: ద్విఫలదీకరణం, 2n = 32","coconut",{"n":16}],
  ["ta","இரட்டைக் கருவுறுதல்: மகரந்தக் குழல் 5 mm ஒரு மணிக்கு, சூலகத்தண்டு 100 mm","tube",{"L":100,"v":5}],
  ["ta","புற்களில் கருவுறா வித்து உருவாதல், n = 10","apomixis",{"mode":"🌾","n":10}],
  ["kn","ದ್ವಿನಿಷೇಚನ: ಎಳನೀರು ಭ್ರೂಣಪೋಷ, 2n = 32","coconut",{"n":16}],
  ["kn","ಬೀಜರಹಿತ ಬಾಳೆ: ಅನಿಷೇಕ ಫಲನ","seedless",{"mode":"🍌"}]
],
i18n:{
 en:{
   "sw.st_tube":"In the school lab, lily pollen grows tubes down a style (the stalk of the flower's seed part) {L} mm long.","sw.st_coconut":"On a coconut farm: the coconut water we drink is the liquid food store (endosperm) of the seed.","sw.st_seedless":"At the market there are seedless bananas and grapes.","sw.st_apomixis":"Some wild grasses make seeds with no pollen at all.","sw.m_df":"double fertilisation","sw.m_parth":"fruit without fertilisation","sw.m_apo":"seed without fertilisation","sw.shows":"The board shows: <b>{m}</b>. Each set of chromosomes here has n = {n}.","sw.dfWhat":"A pollen grain grows a tube to the ovule and delivers <b>two</b> male cells: one joins the egg (→ embryo), the other joins two more nuclei (→ endosperm, the seed's food store). This is <b>double fertilisation</b>.","sw.dfTime":"The tube must grow {L} mm at {v} mm an hour: {L} ÷ {v} = <b>{T} h</b>.","sw.dfSets":"Egg + male cell: {n} + {n} = <b>{d}</b> (2 sets: the zygote). Male cell + 2 nuclei: {n} + {n} + {n} = <b>{e}</b> (3 sets: the endosperm).","sw.dfTry":"Try it: drag the \"pollen tube growth rate\" slider and watch the time on the growing tube change.","sw.pWhat":"Usually fruit forms after fertilisation. In <b>parthenocarpy</b> the ovary grows into fruit with no fertilisation at all, so there are <b>no seeds</b>.","sw.aWhat":"Usually a seed needs fertilisation. In <b>apomixis</b> a cell of the ovule grows straight into an embryo with no fertilisation, so the new plant is a copy of the mother.","sw.pSets":"No zygote and no endosperm are made; the egg stays a single set (n = {n}).","sw.aSets":"The embryo keeps the mother's 2 sets: 2 × {n} = <b>{d}</b> chromosomes, without any fusion.","sw.tryRoute":"Try it: switch the route to 🌸 and watch the two fusions happen inside the embryo sac.",
  "t5":"Before fertilisation: a stamen is an anther on a filament. A bilobed anther has 4 microsporangia; their wall has an epidermis, endothecium, middle layers and the tapetum, which feeds the young pollen. The pistil has a stigma, a style and an ovary with ovules (integuments, nucellus, micropyle).",
  "t6":"Microsporogenesis: each pollen mother cell (2n = {d}) divides by meiosis into a tetrad of 4 microspores (n = {n}) that become pollen grains: a hard exine of sporopollenin with germ pores, an intine inside, and a vegetative and a generative cell. Rice and wheat pollen stay viable for about 30 minutes, some rose- and pea-family pollen for months; pollen banks store it in liquid nitrogen at −196 °C.",
  "t7":"Megasporogenesis: one megaspore mother cell (2n = {d}) in the nucellus divides by meiosis into 4 megaspores (n = {n}); 3 degenerate and 1 survives (monosporic). Its nucleus divides 3 times by mitosis, 2 → 4 → 8 free nuclei, then walls form: an embryo sac of 7 cells and 8 nuclei (Polygonum type).",
  "t8":"After fertilisation the endosperm develops first and feeds the embryo. The zygote grows into a proembryo, then globular, heart-shaped and mature embryo (dicot: 2 cotyledons; monocot: 1 scutellum, coleoptile and coleorhiza). Ovule → seed, integuments → seed coat, ovary → fruit, ovary wall → pericarp. Wheat, maize and castor seeds keep endosperm (albuminous); pea and groundnut use it up (non-albuminous).",
  "q5":"An anther has {m} pollen mother cells with 2n = {d}. Each one goes through meiosis. How many pollen grains form, and how many chromosomes does each have?",
  "s5a":"Meiosis: 1 pollen mother cell → a tetrad of 4 microspores (pollen grains)",
  "s5b":"Chromosomes are halved: n = {d} ÷ 2 = {n}",
  "a5":"{p} pollen grains, each with n = {n}",
  "q6":"An ovary has {o} ovules, each with one megaspore mother cell. How many megaspores form, how many survive, and how many cells and nuclei are there in all the embryo sacs together?",
  "s6a":"Meiosis: {o} × 4 = {m} megaspores; 3 of each 4 degenerate, so {o} survive",
  "s6b":"Each functional megaspore → 3 mitoses → 8 nuclei, 7 cells: {o} × 8 = {k} nuclei, {o} × 7 = {c} cells",
  "a6":"{m} megaspores, {o} survive; {c} cells and {k} nuclei",
  "q7":"After double fertilisation, what does the {part} of the flower become?",
  "s7a":"After fertilisation the flower turns into fruit and seed; each part has its own fate.",
  "s7b":"{part} → {fate}",
  "pp.ovule":"ovule",
  "pp.ovary":"ovary",
  "pp.integ":"integuments",
  "pp.wall":"ovary wall",
  "pp.zyg":"zygote",
  "pp.pen":"primary endosperm nucleus",
  "pf.ovule":"seed",
  "pf.ovary":"fruit",
  "pf.integ":"seed coat",
  "pf.wall":"pericarp (fruit wall)",
  "pf.zyg":"embryo",
  "pf.pen":"endosperm",
  "name":"Sexual Reproduction in Flowering Plants: Double Fertilisation","short":"n + n = 2n · n + n + n = 3n",
  "fsub":"one male gamete fuses with the egg (syngamy → zygote, 2n); the other with two polar nuclei (triple fusion → endosperm, 3n)",
  "idea":"A pollen grain lands on the stigma and grows a pollen tube down the style; the time it takes is t = L ÷ v. The tube enters the ovule through the micropyle and releases two male gametes into the embryo sac (7 cells, 8 nuclei: egg, 2 synergids, 3 antipodals and a central cell with 2 polar nuclei). One male gamete fuses with the egg (syngamy) to form the zygote (2n); the other fuses with the two polar nuclei (triple fusion) to form the primary endosperm nucleus (3n). Two fusions in one embryo sac: double fertilisation, found only in flowering plants.",
  "p.L":"style length L","p.v":"pollen tube growth rate v","p.n":"haploid number n","p.mode":"route to fruit and seed",
  "ex.tube":"🌸 Pollen tubes growing in a lily in the school lab","ex.coconut":"🥥 Coconut water on a coconut farm","ex.seedless":"🍌 Seedless bananas and grapes at the market","ex.apomixis":"🌾 Seeds without fertilisation in wild grasses",
  "m.df":"double fertilisation","m.parth":"parthenocarpy: fruit without fertilisation","m.apo":"apomixis: seed without fertilisation",
  "v.T":"time for the tube to reach the ovule","v.egg":"egg and male gamete","v.zyg":"zygote → embryo","v.pen":"primary endosperm nucleus","v.seed":"result","v.fus":"fusions in the embryo sac",
  "none":"none","nofuse":"no fusion of gametes","apoend":"forms in some grasses, often after pollination",
  "seed.df":"seed with embryo and endosperm, inside a fruit","seed.parth":"fruit with no seeds","seed.apo":"seed whose embryo is a copy of the mother plant",
  "t1.df":"The pollen tube grows {L} mm down the style at {v} mm/h, so it reaches the ovule after t = {L} ÷ {v} = {T} hours.",
  "t1.parth":"In parthenocarpy the ovary grows into a fruit without fertilisation, so no seeds form. It can happen naturally or be caused by spraying plant hormones (auxins or gibberellins).",
  "t1.apo":"In apomixis a seed forms without fertilisation: a diploid cell of the ovule (or an unreduced egg) grows straight into the embryo, with no fusion of gametes.",
  "t2.df":"Syngamy: n + n = {n} + {n} = {d} (zygote). Triple fusion: n + n + n = {e} (primary endosperm nucleus). Two fusions in one embryo sac: double fertilisation.",
  "t2.parth":"With no fusion there is no zygote and no endosperm: the fruit is seedless. Cultivated bananas are also triploid and sterile, so their tiny ovules never become seeds.",
  "t2.apo":"The embryo keeps the mother's full set, 2n = {d}, so every seedling is a clone of the mother. Breeders want this to keep hybrid seeds true every year.",
  "t3.tube":"Put pollen grains in a drop of sugar solution on a slide: in about half an hour pollen tubes grow out. In the flower, the tube is guided to the micropyle by signals from the synergids.",
  "t3.coconut":"Coconut water is free-nuclear endosperm: thousands of nuclei without cell walls. The white kernel around it is cellular endosperm. Both come from triple fusion and are 3n.",
  "t3.seedless":"Seedless grapes, watermelons and cucumbers can be made by spraying growth hormones on flowers, or by breeding plants whose seeds do not develop.",
  "t3.apomixis":"Some grasses and plants such as citrus and mango make seeds by apomixis. Several embryos in one seed (polyembryony) are often seen in citrus and mango.",
  "t4":"Ask: why is double fertilisation called 'double'? Why is endosperm 3n? Which fruits that you eat have no seeds, and how were they produced?",
  "c.set.tube":"School lab: lily pollen","c.set.coconut":"Farm: coconut palms","c.set.seedless":"Market: seedless fruit","c.set.apomixis":"Nature: wild grasses",
  "c.tube":"tube {x} of {L} mm · {h} h","c.notube":"no pollen tube needed","c.style":"style {L} mm",
  "c.anti":"antipodals","c.polar":"polar nuclei","c.pen":"endosperm","c.egg":"egg","c.zyg":"zygote","c.apo":"embryo","c.syn":"synergids","c.mic":"micropyle",
  "c.T":"t = {L} mm ÷ {v} mm/h = {T} h","c.fuse":"egg n = {n} → zygote {d} · endosperm {e}","c.mode.parth":"no fertilisation: ovary → fruit","c.mode.apo":"no fertilisation: ovule cell → embryo",
  "q1":"On the board: a style {L} mm long; the pollen tube grows {v} mm/h. The plant has n = {n}. How long until fertilisation, and how many chromosomes are in the zygote and the primary endosperm nucleus?",
  "s1b":"zygote = n + n = {d}; endosperm nucleus = n + n + n = {e}","a1":"{T} h; zygote {d}; endosperm {e}",
  "q2":"A flowering plant has 2n = {d}. How many chromosomes are in {cell}?",
  "s2a":"n = {d} ÷ 2 = {n}","s2.1":"it is haploid (n): {x}","s2.2":"it is diploid (2n): {x}","s2.3":"it is triploid (3n): {x}",
  "cl.egg":"the egg cell","cl.syn":"a synergid","cl.anti":"an antipodal cell","cl.pen":"the primary endosperm nucleus","cl.endo":"an endosperm cell","cl.zyg":"the zygote",
  "cl.gen":"the generative cell of a pollen grain","cl.nuc":"a nucellus cell","cl.integ":"an integument cell",
  "q3":"An ovary has {o} ovules, and every one is fertilised. How many pollen tubes and male gametes are needed, and how many fusions happen?",
  "s3a":"one pollen tube per ovule: {o} tubes, each with 2 male gametes","s3b":"each ovule has 2 fusions (syngamy + triple fusion): {x}",
  "a3":"{o} tubes; {x} male gametes; {x} fusions",
  "q4":"A pollen tube must grow {L} mm at {v} mm/h. How long does it take?",
  "s4a":"t = L ÷ v"
 },
 es:{
   "sw.st_tube":"En el laboratorio de la escuela, el polen de lirio hace crecer tubos a lo largo de un estilo (el tallito de la parte del fruto de la flor) de {L} mm.","sw.st_coconut":"En una plantación de cocos: el agua de coco que bebemos es la reserva líquida de alimento (endospermo) de la semilla.","sw.st_seedless":"En el mercado hay plátanos y uvas sin semillas.","sw.st_apomixis":"Algunas hierbas silvestres hacen semillas sin nada de polen.","sw.m_df":"doble fecundación","sw.m_parth":"fruto sin fecundación","sw.m_apo":"semilla sin fecundación","sw.shows":"El tablero muestra: <b>{m}</b>. Cada juego de cromosomas aquí tiene n = {n}.","sw.dfWhat":"Un grano de polen hace crecer un tubo hasta el óvulo y entrega <b>dos</b> células masculinas: una se une a la ovocélula (→ embrión), la otra se une a otros dos núcleos (→ endospermo, la reserva de alimento de la semilla). Esto es la <b>doble fecundación</b>.","sw.dfTime":"El tubo debe crecer {L} mm a {v} mm por hora: {L} ÷ {v} = <b>{T} h</b>.","sw.dfSets":"Ovocélula + célula masculina: {n} + {n} = <b>{d}</b> (2 juegos: el cigoto). Célula masculina + 2 núcleos: {n} + {n} + {n} = <b>{e}</b> (3 juegos: el endospermo).","sw.dfTry":"Pruébalo: mueve el deslizador \"velocidad del tubo polínico\" y mira cómo cambia el tiempo sobre el tubo que crece.","sw.pWhat":"Normalmente el fruto se forma tras la fecundación. En la <b>partenocarpia</b> el ovario se convierte en fruto sin ninguna fecundación, así que <b>no hay semillas</b>.","sw.aWhat":"Normalmente una semilla necesita fecundación. En la <b>apomixis</b> una célula del óvulo se convierte directamente en embrión sin fecundación, así que la nueva planta es una copia de la madre.","sw.pSets":"No se forman ni cigoto ni endospermo; la ovocélula sigue con un solo juego (n = {n}).","sw.aSets":"El embrión conserva los 2 juegos de la madre: 2 × {n} = <b>{d}</b> cromosomas, sin ninguna fusión.","sw.tryRoute":"Pruébalo: cambia la ruta a 🌸 y mira las dos fusiones dentro del saco embrionario.",
  "t5":"Antes de la fecundación: un estambre es una antera sobre un filamento. Una antera bilobulada tiene 4 microsporangios; su pared tiene epidermis, endotecio, capas medias y el tapete, que alimenta al polen joven. El pistilo tiene estigma, estilo y un ovario con óvulos (tegumentos, nucela, micrópilo).",
  "t6":"Microsporogénesis: cada célula madre del polen (2n = {d}) se divide por meiosis en una tétrada de 4 micrósporas (n = {n}) que se convierten en granos de polen: una exina dura de esporopolenina con poros germinativos, una intina dentro y una célula vegetativa y otra generativa. El polen de arroz y trigo es viable unos 30 minutos; el de algunas rosáceas y leguminosas, meses; los bancos de polen lo guardan en nitrógeno líquido a −196 °C.",
  "t7":"Megasporogénesis: una célula madre de las megásporas (2n = {d}) en la nucela se divide por meiosis en 4 megásporas (n = {n}); 3 degeneran y 1 sobrevive (monospórico). Su núcleo se divide 3 veces por mitosis, 2 → 4 → 8 núcleos libres, y luego se forman paredes: un saco embrionario de 7 células y 8 núcleos (tipo Polygonum).",
  "t8":"Tras la fecundación primero se desarrolla el endospermo, que alimenta al embrión. El cigoto pasa a proembrión, luego embrión globular, acorazonado y maduro (dicotiledónea: 2 cotiledones; monocotiledónea: 1 escutelo, coleóptilo y coleorriza). Óvulo → semilla, tegumentos → cubierta de la semilla, ovario → fruto, pared del ovario → pericarpio. Las semillas de trigo, maíz y ricino conservan endospermo (albuminosas); las de guisante y cacahuete lo consumen (exalbuminosas).",
  "q5":"Una antera tiene {m} células madre del polen con 2n = {d}. Cada una pasa por meiosis. ¿Cuántos granos de polen se forman y cuántos cromosomas tiene cada uno?",
  "s5a":"Meiosis: 1 célula madre del polen → una tétrada de 4 micrósporas (granos de polen)",
  "s5b":"Los cromosomas se reducen a la mitad: n = {d} ÷ 2 = {n}",
  "a5":"{p} granos de polen, cada uno con n = {n}",
  "q6":"Un ovario tiene {o} óvulos, cada uno con una célula madre de las megásporas. ¿Cuántas megásporas se forman, cuántas sobreviven y cuántas células y núcleos hay en todos los sacos embrionarios juntos?",
  "s6a":"Meiosis: {o} × 4 = {m} megásporas; de cada 4 degeneran 3, así que sobreviven {o}",
  "s6b":"Cada megáspora funcional → 3 mitosis → 8 núcleos, 7 células: {o} × 8 = {k} núcleos, {o} × 7 = {c} células",
  "a6":"{m} megásporas, sobreviven {o}; {c} células y {k} núcleos",
  "q7":"Tras la doble fecundación, ¿en qué se convierte esta parte de la flor: {part}?",
  "s7a":"Tras la fecundación la flor se transforma en fruto y semilla; cada parte tiene su destino.",
  "s7b":"{part} → {fate}",
  "pp.ovule":"óvulo",
  "pp.ovary":"ovario",
  "pp.integ":"tegumentos",
  "pp.wall":"pared del ovario",
  "pp.zyg":"cigoto",
  "pp.pen":"núcleo primario del endospermo",
  "pf.ovule":"semilla",
  "pf.ovary":"fruto",
  "pf.integ":"cubierta de la semilla",
  "pf.wall":"pericarpio (pared del fruto)",
  "pf.zyg":"embrión",
  "pf.pen":"endospermo",
  "name":"Reproducción sexual de las plantas con flor: doble fecundación","short":"n + n = 2n · n + n + n = 3n",
  "fsub":"un gameto masculino se une a la oósfera (singamia → cigoto, 2n); el otro a los dos núcleos polares (triple fusión → endospermo, 3n)",
  "idea":"Un grano de polen cae en el estigma y forma un tubo polínico que baja por el estilo; tarda t = L ÷ v. El tubo entra al óvulo por el micrópilo y libera dos gametos masculinos en el saco embrionario (7 células, 8 núcleos: oósfera, 2 sinérgidas, 3 antípodas y una célula central con 2 núcleos polares). Un gameto se une a la oósfera (singamia) y forma el cigoto (2n); el otro se une a los dos núcleos polares (triple fusión) y forma el núcleo primario del endospermo (3n). Dos fusiones en un saco embrionario: doble fecundación, propia de las plantas con flor.",
  "p.L":"longitud del estilo L","p.v":"velocidad del tubo polínico v","p.n":"número haploide n","p.mode":"camino al fruto y la semilla",
  "ex.tube":"🌸 Tubos polínicos de lirio en el laboratorio escolar","ex.coconut":"🥥 Agua de coco en una finca de cocos","ex.seedless":"🍌 Plátanos y uvas sin semillas en el mercado","ex.apomixis":"🌾 Semillas sin fecundación en pastos silvestres",
  "m.df":"doble fecundación","m.parth":"partenocarpia: fruto sin fecundación","m.apo":"apomixis: semilla sin fecundación",
  "v.T":"tiempo para que el tubo llegue al óvulo","v.egg":"oósfera y gameto masculino","v.zyg":"cigoto → embrión","v.pen":"núcleo primario del endospermo","v.seed":"resultado","v.fus":"fusiones en el saco embrionario",
  "none":"ninguno","nofuse":"sin fusión de gametos","apoend":"se forma en algunos pastos, a menudo tras la polinización",
  "seed.df":"semilla con embrión y endospermo, dentro de un fruto","seed.parth":"fruto sin semillas","seed.apo":"semilla cuyo embrión es copia de la planta madre",
  "t1.df":"El tubo polínico baja {L} mm por el estilo a {v} mm/h, así que llega al óvulo tras t = {L} ÷ {v} = {T} horas.",
  "t1.parth":"En la partenocarpia el ovario se convierte en fruto sin fecundación, así que no hay semillas. Puede ser natural o provocada rociando hormonas vegetales (auxinas o giberelinas).",
  "t1.apo":"En la apomixis se forma una semilla sin fecundación: una célula diploide del óvulo (o una oósfera no reducida) crece directamente como embrión, sin fusión de gametos.",
  "t2.df":"Singamia: n + n = {n} + {n} = {d} (cigoto). Triple fusión: n + n + n = {e} (núcleo primario del endospermo). Dos fusiones en un saco embrionario: doble fecundación.",
  "t2.parth":"Sin fusión no hay cigoto ni endospermo: el fruto no tiene semillas. Además, los plátanos cultivados son triploides y estériles, así que sus óvulos diminutos nunca llegan a semilla.",
  "t2.apo":"El embrión conserva el juego completo de la madre, 2n = {d}, así que cada plántula es un clon de la madre. Los mejoradores lo buscan para mantener las semillas híbridas año tras año.",
  "t3.tube":"Pon granos de polen en una gota de agua azucarada sobre un portaobjetos: en una media hora salen los tubos polínicos. En la flor, las sinérgidas guían el tubo hasta el micrópilo.",
  "t3.coconut":"El agua de coco es endospermo de núcleos libres: miles de núcleos sin paredes celulares. La pulpa blanca es endospermo celular. Ambos vienen de la triple fusión y son 3n.",
  "t3.seedless":"Las uvas, sandías y pepinos sin semillas se logran rociando hormonas en las flores o criando plantas cuyas semillas no se desarrollan.",
  "t3.apomixis":"Algunos pastos y plantas como los cítricos y el mango forman semillas por apomixis. Varios embriones en una semilla (poliembrionía) son comunes en cítricos y mango.",
  "t4":"Pregunta: ¿por qué se llama doble a la doble fecundación? ¿Por qué el endospermo es 3n? ¿Qué frutos que comes no tienen semillas y cómo se obtuvieron?",
  "c.set.tube":"Laboratorio: polen de lirio","c.set.coconut":"Finca: cocoteros","c.set.seedless":"Mercado: fruta sin semillas","c.set.apomixis":"Naturaleza: pastos",
  "c.tube":"tubo {x} de {L} mm · {h} h","c.notube":"no hace falta tubo polínico","c.style":"estilo {L} mm",
  "c.anti":"antípodas","c.polar":"núcleos polares","c.pen":"endospermo","c.egg":"oósfera","c.zyg":"cigoto","c.apo":"embrión","c.syn":"sinérgidas","c.mic":"micrópilo",
  "c.T":"t = {L} mm ÷ {v} mm/h = {T} h","c.fuse":"oósfera n = {n} → cigoto {d} · endospermo {e}","c.mode.parth":"sin fecundación: ovario → fruto","c.mode.apo":"sin fecundación: célula del óvulo → embrión",
  "q1":"En la pizarra: un estilo de {L} mm; el tubo polínico crece {v} mm/h. La planta tiene n = {n}. ¿Cuánto tarda la fecundación y cuántos cromosomas tienen el cigoto y el núcleo primario del endospermo?",
  "s1b":"cigoto = n + n = {d}; núcleo del endospermo = n + n + n = {e}","a1":"{T} h; cigoto {d}; endospermo {e}",
  "q2":"Una planta con flor tiene 2n = {d}. ¿Cuántos cromosomas hay en {cell}?",
  "s2a":"n = {d} ÷ 2 = {n}","s2.1":"es haploide (n): {x}","s2.2":"es diploide (2n): {x}","s2.3":"es triploide (3n): {x}",
  "cl.egg":"la oósfera","cl.syn":"una sinérgida","cl.anti":"una antípoda","cl.pen":"el núcleo primario del endospermo","cl.endo":"una célula del endospermo","cl.zyg":"el cigoto",
  "cl.gen":"la célula generativa del polen","cl.nuc":"una célula de la nucela","cl.integ":"una célula del tegumento",
  "q3":"Un ovario tiene {o} óvulos y todos se fecundan. ¿Cuántos tubos polínicos y gametos masculinos hacen falta y cuántas fusiones ocurren?",
  "s3a":"un tubo por óvulo: {o} tubos, cada uno con 2 gametos masculinos","s3b":"cada óvulo tiene 2 fusiones (singamia + triple fusión): {x}",
  "a3":"{o} tubos; {x} gametos masculinos; {x} fusiones",
  "q4":"Un tubo polínico debe crecer {L} mm a {v} mm/h. ¿Cuánto tarda?",
  "s4a":"t = L ÷ v"
 },
 hi:{
   "sw.st_tube":"स्कूल की प्रयोगशाला में लिली के पराग {L} mm लंबी वर्तिका (फूल के बीज वाले भाग की डंडी) में नलिकाएँ बढ़ाते हैं।","sw.st_coconut":"नारियल के बाग़ में: जो नारियल पानी हम पीते हैं, वह बीज का तरल भोजन-भंडार (भ्रूणपोष) है।","sw.st_seedless":"बाज़ार में बिना बीज वाले केले और अंगूर हैं।","sw.st_apomixis":"कुछ जंगली घासें बिना किसी पराग के बीज बनाती हैं।","sw.m_df":"द्विनिषेचन","sw.m_parth":"बिना निषेचन फल","sw.m_apo":"बिना निषेचन बीज","sw.shows":"बोर्ड दिखाता है: <b>{m}</b>। यहाँ गुणसूत्रों के हर समूह में n = {n}।","sw.dfWhat":"परागकण बीजांड तक एक नलिका बढ़ाता है और <b>दो</b> नर कोशिकाएँ पहुँचाता है: एक अंड से मिलती है (→ भ्रूण), दूसरी दो और केंद्रकों से मिलती है (→ भ्रूणपोष, बीज का भोजन-भंडार)। यही <b>द्विनिषेचन</b> है।","sw.dfTime":"नलिका को {v} mm प्रति घंटे की दर से {L} mm बढ़ना है: {L} ÷ {v} = <b>{T} h</b>।","sw.dfSets":"अंड + नर कोशिका: {n} + {n} = <b>{d}</b> (2 समूह: युग्मनज)। नर कोशिका + 2 केंद्रक: {n} + {n} + {n} = <b>{e}</b> (3 समूह: भ्रूणपोष)।","sw.dfTry":"करके देखो: \"परागनलिका की वृद्धि दर\" स्लाइडर खिसकाओ और बढ़ती नलिका पर समय बदलते देखो।","sw.pWhat":"आमतौर पर फल निषेचन के बाद बनता है। <b>अनिषेकफलन</b> में अंडाशय बिना किसी निषेचन के फल बन जाता है, इसलिए <b>बीज नहीं</b> होते।","sw.aWhat":"आमतौर पर बीज के लिए निषेचन ज़रूरी है। <b>असंगजनन</b> में बीजांड की एक कोशिका बिना निषेचन के सीधे भ्रूण बन जाती है, इसलिए नया पौधा माँ की नकल होता है।","sw.pSets":"न युग्मनज बनता है न भ्रूणपोष; अंड एक ही समूह में रहता है (n = {n})।","sw.aSets":"भ्रूण माँ के 2 समूह रखता है: 2 × {n} = <b>{d}</b> गुणसूत्र, बिना किसी संलयन के।","sw.tryRoute":"करके देखो: रास्ता 🌸 पर बदलो और भ्रूणकोष के अंदर दोनों संलयन होते देखो।",
  "t5":"निषेचन से पहले: पुंकेसर = तंतु पर परागकोश। द्विपालित परागकोश में 4 लघुबीजाणुधानियाँ होती हैं; उनकी भित्ति में बाह्यत्वचा, अंतस्थीसियम, मध्य परतें और टेपीटम होते हैं, जो नए परागकणों को पोषण देता है। स्त्रीकेसर में वर्तिकाग्र, वर्तिका और बीजांडों वाला अंडाशय होता है (अध्यावरण, बीजांडकाय, बीजांडद्वार)।",
  "t6":"लघुबीजाणुजनन: हर पराग मातृ कोशिका (2n = {d}) अर्धसूत्री विभाजन से 4 लघुबीजाणुओं (n = {n}) की चतुष्क बनाती है, जो परागकण बनते हैं: स्पोरोपोलेनिन का कठोर बाह्यचोल, जनन छिद्र, भीतर अंतःचोल, और एक कायिक तथा एक जनन कोशिका। धान और गेहूँ के परागकण लगभग 30 मिनट जीवित रहते हैं, गुलाब और मटर कुल के कुछ महीनों तक; पराग बैंक इन्हें −196 °C पर द्रव नाइट्रोजन में रखते हैं।",
  "t7":"गुरुबीजाणुजनन: बीजांडकाय की एक गुरुबीजाणु मातृ कोशिका (2n = {d}) अर्धसूत्री विभाजन से 4 गुरुबीजाणु (n = {n}) बनाती है; 3 नष्ट हो जाते हैं और 1 बचता है (एकबीजाणुज)। उसका केंद्रक समसूत्री विभाजन से 3 बार बँटता है, 2 → 4 → 8 मुक्त केंद्रक, फिर भित्तियाँ बनती हैं: 7 कोशिकाओं और 8 केंद्रकों वाला भ्रूणकोष (पॉलीगोनम प्रकार)।",
  "t8":"निषेचन के बाद पहले भ्रूणपोष बनता है और भ्रूण को पोषण देता है। युग्मनज से प्राक्भ्रूण, फिर गोलाकार, हृदयाकार और परिपक्व भ्रूण बनता है (द्विबीजपत्री: 2 बीजपत्र; एकबीजपत्री: 1 स्कुटेलम, प्रांकुरचोल और मूलांकुरचोल)। बीजांड → बीज, अध्यावरण → बीजावरण, अंडाशय → फल, अंडाशय भित्ति → फलभित्ति। गेहूँ, मक्का और अरंड के बीजों में भ्रूणपोष बचा रहता है (भ्रूणपोषी); मटर और मूँगफली में खत्म हो जाता है (अभ्रूणपोषी)।",
  "q5":"एक परागकोश में 2n = {d} वाली {m} पराग मातृ कोशिकाएँ हैं। हर एक अर्धसूत्री विभाजन करती है। कितने परागकण बनेंगे, और हर एक में कितने गुणसूत्र होंगे?",
  "s5a":"अर्धसूत्री विभाजन: 1 पराग मातृ कोशिका → 4 लघुबीजाणुओं (परागकणों) की चतुष्क",
  "s5b":"गुणसूत्र आधे होते हैं: n = {d} ÷ 2 = {n}",
  "a5":"{p} परागकण, हर एक में n = {n}",
  "q6":"एक अंडाशय में {o} बीजांड हैं, हर एक में एक गुरुबीजाणु मातृ कोशिका। कितने गुरुबीजाणु बनेंगे, कितने बचेंगे, और सभी भ्रूणकोषों में कुल कितनी कोशिकाएँ और केंद्रक होंगे?",
  "s6a":"अर्धसूत्री विभाजन: {o} × 4 = {m} गुरुबीजाणु; हर 4 में से 3 नष्ट, इसलिए {o} बचते हैं",
  "s6b":"हर क्रियाशील गुरुबीजाणु → 3 समसूत्री विभाजन → 8 केंद्रक, 7 कोशिकाएँ: {o} × 8 = {k} केंद्रक, {o} × 7 = {c} कोशिकाएँ",
  "a6":"{m} गुरुबीजाणु, {o} बचते हैं; {c} कोशिकाएँ और {k} केंद्रक",
  "q7":"द्विनिषेचन के बाद पुष्प का {part} किसमें बदलता है?",
  "s7a":"निषेचन के बाद पुष्प फल और बीज में बदलता है; हर भाग का अपना भविष्य है।",
  "s7b":"{part} → {fate}",
  "pp.ovule":"बीजांड",
  "pp.ovary":"अंडाशय",
  "pp.integ":"अध्यावरण",
  "pp.wall":"अंडाशय भित्ति",
  "pp.zyg":"युग्मनज",
  "pp.pen":"प्राथमिक भ्रूणपोष केंद्रक",
  "pf.ovule":"बीज",
  "pf.ovary":"फल",
  "pf.integ":"बीजावरण",
  "pf.wall":"फलभित्ति",
  "pf.zyg":"भ्रूण",
  "pf.pen":"भ्रूणपोष",
  "name":"पुष्पी पादपों में लैंगिक जनन: द्विनिषेचन","short":"n + n = 2n · n + n + n = 3n",
  "fsub":"एक नर युग्मक अंड से मिलता है (युग्मक संलयन → युग्मनज, 2n); दूसरा दो ध्रुवीय केंद्रकों से (त्रिसंलयन → भ्रूणपोष, 3n)",
  "idea":"परागकण वर्तिकाग्र पर गिरकर वर्तिका में नीचे परागनलिका बढ़ाता है; लगने वाला समय t = L ÷ v है। नलिका बीजांडद्वार से बीजांड में जाकर भ्रूणकोष (7 कोशिकाएँ, 8 केंद्रक: अंड, 2 सहायक कोशिकाएँ, 3 प्रतिमुखी कोशिकाएँ और 2 ध्रुवीय केंद्रक वाली केंद्रीय कोशिका) में दो नर युग्मक छोड़ती है। एक नर युग्मक अंड से मिलकर (युग्मक संलयन) युग्मनज (2n) बनाता है; दूसरा दो ध्रुवीय केंद्रकों से मिलकर (त्रिसंलयन) प्राथमिक भ्रूणपोष केंद्रक (3n) बनाता है। एक भ्रूणकोष में दो संलयन: द्विनिषेचन, जो केवल पुष्पी पादपों में होता है।",
  "p.L":"वर्तिका की लंबाई L","p.v":"परागनलिका की वृद्धि दर v","p.n":"अगुणित संख्या n","p.mode":"फल और बीज का मार्ग",
  "ex.tube":"🌸 प्रयोगशाला में लिली की परागनलिकाएँ","ex.coconut":"🥥 नारियल के खेत में नारियल पानी","ex.seedless":"🍌 बाज़ार में बीजरहित केले और अंगूर","ex.apomixis":"🌾 जंगली घासों में बिना निषेचन बीज",
  "m.df":"द्विनिषेचन","m.parth":"अनिषेकफलन: बिना निषेचन फल","m.apo":"असंगजनन: बिना निषेचन बीज",
  "v.T":"नलिका के बीजांड तक पहुँचने का समय","v.egg":"अंड और नर युग्मक","v.zyg":"युग्मनज → भ्रूण","v.pen":"प्राथमिक भ्रूणपोष केंद्रक","v.seed":"परिणाम","v.fus":"भ्रूणकोष में संलयन",
  "none":"नहीं","nofuse":"युग्मकों का संलयन नहीं","apoend":"कुछ घासों में बनता है, प्रायः परागण के बाद",
  "seed.df":"भ्रूण और भ्रूणपोष वाला बीज, फल के भीतर","seed.parth":"बिना बीज का फल","seed.apo":"बीज जिसका भ्रूण मातृ पौधे की प्रतिलिपि है",
  "t1.df":"परागनलिका {v} mm/h की दर से वर्तिका में {L} mm नीचे बढ़ती है, इसलिए t = {L} ÷ {v} = {T} घंटे बाद बीजांड तक पहुँचती है।",
  "t1.parth":"अनिषेकफलन में अंडाशय बिना निषेचन के फल बन जाता है, इसलिए बीज नहीं बनते। यह प्राकृतिक हो सकता है या पादप हॉर्मोन (ऑक्सिन या जिबरेलिन) छिड़ककर कराया जा सकता है।",
  "t1.apo":"असंगजनन में बिना निषेचन बीज बनता है: बीजांड की एक द्विगुणित कोशिका (या अनपचयित अंड) सीधे भ्रूण बन जाती है, युग्मकों का संलयन नहीं होता।",
  "t2.df":"युग्मक संलयन: n + n = {n} + {n} = {d} (युग्मनज)। त्रिसंलयन: n + n + n = {e} (प्राथमिक भ्रूणपोष केंद्रक)। एक भ्रूणकोष में दो संलयन: द्विनिषेचन।",
  "t2.parth":"संलयन न होने से न युग्मनज बनता है न भ्रूणपोष: फल बीजरहित होता है। उगाए जाने वाले केले त्रिगुणित और बंध्य भी होते हैं, इसलिए उनके छोटे बीजांड कभी बीज नहीं बनते।",
  "t2.apo":"भ्रूण में माँ का पूरा समुच्चय, 2n = {d}, रहता है, इसलिए हर पौध माँ का क्लोन होती है। प्रजनक इसे चाहते हैं ताकि संकर बीज हर वर्ष वैसे ही रहें।",
  "t3.tube":"काँच की स्लाइड पर शक्कर के घोल की बूँद में परागकण रखिए: लगभग आधे घंटे में परागनलिकाएँ निकल आती हैं। फूल में सहायक कोशिकाएँ नलिका को बीजांडद्वार तक ले जाती हैं।",
  "t3.coconut":"नारियल पानी मुक्त केंद्रकी भ्रूणपोष है: बिना कोशिका भित्ति के हज़ारों केंद्रक। उसके चारों ओर की सफ़ेद गिरी कोशिकीय भ्रूणपोष है। दोनों त्रिसंलयन से बनते हैं और 3n हैं।",
  "t3.seedless":"बीजरहित अंगूर, तरबूज़ और खीरा फूलों पर वृद्धि हॉर्मोन छिड़ककर या ऐसे पौधे उगाकर बनाए जाते हैं जिनके बीज विकसित नहीं होते।",
  "t3.apomixis":"कुछ घासें और नींबू वंश व आम जैसे पौधे असंगजनन से बीज बनाते हैं। एक बीज में कई भ्रूण (बहुभ्रूणता) नींबू वंश और आम में प्रायः दिखते हैं।",
  "t4":"पूछिए: द्विनिषेचन को 'द्वि' क्यों कहते हैं? भ्रूणपोष 3n क्यों है? आप कौन-से बीजरहित फल खाते हैं, और वे कैसे बनाए गए?",
  "c.set.tube":"प्रयोगशाला: लिली के परागकण","c.set.coconut":"खेत: नारियल के पेड़","c.set.seedless":"बाज़ार: बीजरहित फल","c.set.apomixis":"प्रकृति: जंगली घास",
  "c.tube":"नलिका {L} में से {x} mm · {h} h","c.notube":"परागनलिका की ज़रूरत नहीं","c.style":"वर्तिका {L} mm",
  "c.anti":"प्रतिमुखी","c.polar":"ध्रुवीय केंद्रक","c.pen":"भ्रूणपोष","c.egg":"अंड","c.zyg":"युग्मनज","c.apo":"भ्रूण","c.syn":"सहायक कोशिकाएँ","c.mic":"बीजांडद्वार",
  "c.T":"t = {L} mm ÷ {v} mm/h = {T} h","c.fuse":"अंड n = {n} → युग्मनज {d} · भ्रूणपोष {e}","c.mode.parth":"निषेचन नहीं: अंडाशय → फल","c.mode.apo":"निषेचन नहीं: बीजांड कोशिका → भ्रूण",
  "q1":"बोर्ड पर: {L} mm लंबी वर्तिका; परागनलिका {v} mm/h बढ़ती है। पौधे में n = {n}। निषेचन में कितना समय लगेगा, और युग्मनज व प्राथमिक भ्रूणपोष केंद्रक में कितने गुणसूत्र होंगे?",
  "s1b":"युग्मनज = n + n = {d}; भ्रूणपोष केंद्रक = n + n + n = {e}","a1":"{T} h; युग्मनज {d}; भ्रूणपोष {e}",
  "q2":"एक पुष्पी पादप में 2n = {d} है। {cell} में कितने गुणसूत्र होंगे?",
  "s2a":"n = {d} ÷ 2 = {n}","s2.1":"यह अगुणित (n) है: {x}","s2.2":"यह द्विगुणित (2n) है: {x}","s2.3":"यह त्रिगुणित (3n) है: {x}",
  "cl.egg":"अंड कोशिका","cl.syn":"एक सहायक कोशिका","cl.anti":"एक प्रतिमुखी कोशिका","cl.pen":"प्राथमिक भ्रूणपोष केंद्रक","cl.endo":"भ्रूणपोष की एक कोशिका","cl.zyg":"युग्मनज",
  "cl.gen":"परागकण की जनन कोशिका","cl.nuc":"बीजांडकाय की एक कोशिका","cl.integ":"अध्यावरण की एक कोशिका",
  "q3":"एक अंडाशय में {o} बीजांड हैं, और सब निषेचित होते हैं। कितनी परागनलिकाएँ और नर युग्मक चाहिए, और कितने संलयन होंगे?",
  "s3a":"हर बीजांड के लिए एक नलिका: {o} नलिकाएँ, हर एक में 2 नर युग्मक","s3b":"हर बीजांड में 2 संलयन (युग्मक संलयन + त्रिसंलयन): {x}",
  "a3":"{o} नलिकाएँ; {x} नर युग्मक; {x} संलयन",
  "q4":"एक परागनलिका को {v} mm/h की दर से {L} mm बढ़ना है। कितना समय लगेगा?",
  "s4a":"t = L ÷ v"
 },
 te:{
   "sw.st_tube":"బడి ప్రయోగశాలలో, లిల్లీ పరాగం {L} mm పొడవైన కీలం (పువ్వు విత్తన భాగపు కాడ) గుండా నాళాలను పెంచుతుంది.","sw.st_coconut":"కొబ్బరి తోటలో: మనం తాగే కొబ్బరి నీళ్లు విత్తనంలోని ద్రవ ఆహార నిల్వ (అంకురచ్ఛదం).","sw.st_seedless":"మార్కెట్‌లో విత్తనాలు లేని అరటిపండ్లు, ద్రాక్షలు ఉన్నాయి.","sw.st_apomixis":"కొన్ని అడవి గడ్డి మొక్కలు అసలు పరాగం లేకుండానే విత్తనాలు తయారుచేస్తాయి.","sw.m_df":"ద్విఫలదీకరణం","sw.m_parth":"ఫలదీకరణ లేని ఫలం","sw.m_apo":"ఫలదీకరణ లేని విత్తనం","sw.shows":"బోర్డు చూపిస్తోంది: <b>{m}</b>. ఇక్కడ ప్రతి క్రోమోజోముల సమితిలో n = {n}.","sw.dfWhat":"పరాగరేణువు అండం వరకు ఒక నాళాన్ని పెంచి <b>రెండు</b> పురుష కణాలను అందిస్తుంది: ఒకటి అండకణంతో కలుస్తుంది (→ పిండం), రెండోది మరో రెండు కేంద్రకాలతో కలుస్తుంది (→ అంకురచ్ఛదం, విత్తన ఆహార నిల్వ). ఇదే <b>ద్విఫలదీకరణం</b>.","sw.dfTime":"నాళం గంటకు {v} mm చొప్పున {L} mm పెరగాలి: {L} ÷ {v} = <b>{T} h</b>.","sw.dfSets":"అండకణం + పురుష కణం: {n} + {n} = <b>{d}</b> (2 సమితులు: సంయుక్తబీజం). పురుష కణం + 2 కేంద్రకాలు: {n} + {n} + {n} = <b>{e}</b> (3 సమితులు: అంకురచ్ఛదం).","sw.dfTry":"ప్రయత్నించు: \"పరాగ నాళం పెరుగుదల రేటు\" స్లైడర్‌ను జరిపి, పెరిగే నాళం మీద సమయం మారడం చూడు.","sw.pWhat":"సాధారణంగా ఫలదీకరణం తర్వాత ఫలం ఏర్పడుతుంది. <b>అనిషేకఫలనంలో</b> అండాశయం అసలు ఫలదీకరణం లేకుండానే ఫలంగా పెరుగుతుంది, కాబట్టి <b>విత్తనాలు ఉండవు</b>.","sw.aWhat":"సాధారణంగా విత్తనానికి ఫలదీకరణం కావాలి. <b>అసంయోగజననంలో</b> అండంలోని ఒక కణం ఫలదీకరణం లేకుండా నేరుగా పిండంగా పెరుగుతుంది, కాబట్టి కొత్త మొక్క తల్లికి నకలు.","sw.pSets":"సంయుక్తబీజం గానీ అంకురచ్ఛదం గానీ ఏర్పడవు; అండకణం ఒకే సమితితో ఉంటుంది (n = {n}).","sw.aSets":"పిండం తల్లి 2 సమితులను ఉంచుకుంటుంది: 2 × {n} = <b>{d}</b> క్రోమోజోములు, ఏ కలయికా లేకుండా.","sw.tryRoute":"ప్రయత్నించు: మార్గాన్ని 🌸 కి మార్చి, పిండకోశం లోపల రెండు కలయికలు జరగడం చూడు.",
  "t5":"ఫలదీకరణానికి ముందు: కేసరం = కేసరదండంపై పరాగకోశం. ద్విలంబికా పరాగకోశంలో 4 లఘుసిద్ధబీజాశయాలు ఉంటాయి; వాటి గోడలో బాహ్యచర్మం, ఎండోథీషియం, మధ్యపొరలు, టపెటం ఉంటాయి — టపెటం లేత పరాగరేణువులకు పోషణ ఇస్తుంది. అండకోశంలో కీలాగ్రం, కీలం, అండాలున్న అండాశయం (అండకవచాలు, అండాంతఃకణజాలం, అండద్వారం) ఉంటాయి.",
  "t6":"లఘుసిద్ధబీజజననం: ప్రతి పరాగ మాతృకణం (2n = {d}) క్షయకరణ విభజనతో 4 లఘుసిద్ధబీజాల (n = {n}) చతుష్కంగా మారుతుంది, అవి పరాగరేణువులవుతాయి: స్పోరోపొలెనిన్‌తో గట్టి బాహ్యకవచం, జననరంధ్రాలు, లోపల అంతఃకవచం, ఒక శాఖీయ కణం, ఒక ఉత్పాదక కణం. వరి, గోధుమ పరాగం సుమారు 30 నిమిషాలు, గులాబీ, బఠాణీ కుటుంబాల్లో కొన్నింటిది నెలల తరబడి జీవిస్తుంది; పరాగ బ్యాంకులు దీనిని −196 °C ద్రవ నైట్రోజన్‌లో నిల్వ చేస్తాయి.",
  "t7":"గురుసిద్ధబీజజననం: అండాంతఃకణజాలంలోని ఒక గురుసిద్ధబీజ మాతృకణం (2n = {d}) క్షయకరణ విభజనతో 4 గురుసిద్ధబీజాలు (n = {n}) ఏర్పరుస్తుంది; 3 నశిస్తాయి, 1 మిగులుతుంది (ఏకసిద్ధబీజ). దాని కేంద్రకం సమవిభజనతో 3 సార్లు విభజన చెందుతుంది, 2 → 4 → 8 స్వేచ్ఛా కేంద్రకాలు, తర్వాత గోడలు ఏర్పడతాయి: 7 కణాలు, 8 కేంద్రకాల పిండకోశం (పాలిగోనం రకం).",
  "t8":"ఫలదీకరణం తర్వాత ముందుగా అంకురచ్ఛదం ఏర్పడి పిండానికి పోషణ ఇస్తుంది. సంయుక్తబీజం పూర్వపిండంగా, తర్వాత గోళాకార, హృదయాకార, పరిపక్వ పిండంగా మారుతుంది (ద్విదళబీజం: 2 బీజదళాలు; ఏకదళబీజం: 1 స్కుటెల్లం, ప్రాంకుర కంచుకం, ప్రథమమూల కంచుకం). అండం → విత్తనం, అండకవచాలు → బీజకవచం, అండాశయం → ఫలం, అండాశయ కుడ్యం → ఫలకవచం. గోధుమ, మొక్కజొన్న, ఆముదం విత్తనాల్లో అంకురచ్ఛదం మిగులుతుంది (అంకురచ్ఛదయుతం); బఠాణీ, వేరుశనగలో పూర్తిగా వాడబడుతుంది (అంకురచ్ఛదరహితం).",
  "q5":"ఒక పరాగకోశంలో 2n = {d} ఉన్న {m} పరాగ మాతృకణాలు ఉన్నాయి. ప్రతిదీ క్షయకరణ విభజన చెందుతుంది. ఎన్ని పరాగరేణువులు ఏర్పడతాయి, ఒక్కోదానిలో ఎన్ని క్రోమోజోములు ఉంటాయి?",
  "s5a":"క్షయకరణ విభజన: 1 పరాగ మాతృకణం → 4 లఘుసిద్ధబీజాల (పరాగరేణువుల) చతుష్కం",
  "s5b":"క్రోమోజోములు సగం: n = {d} ÷ 2 = {n}",
  "a5":"{p} పరాగరేణువులు, ఒక్కోదానిలో n = {n}",
  "q6":"ఒక అండాశయంలో {o} అండాలు ఉన్నాయి, ఒక్కోదానిలో ఒక గురుసిద్ధబీజ మాతృకణం. ఎన్ని గురుసిద్ధబీజాలు ఏర్పడతాయి, ఎన్ని మిగులుతాయి, అన్ని పిండకోశాల్లో కలిపి ఎన్ని కణాలు, కేంద్రకాలు ఉంటాయి?",
  "s6a":"క్షయకరణ విభజన: {o} × 4 = {m} గురుసిద్ధబీజాలు; ప్రతి 4లో 3 నశిస్తాయి, కాబట్టి {o} మిగులుతాయి",
  "s6b":"ప్రతి క్రియాశీల గురుసిద్ధబీజం → 3 సమవిభజనలు → 8 కేంద్రకాలు, 7 కణాలు: {o} × 8 = {k} కేంద్రకాలు, {o} × 7 = {c} కణాలు",
  "a6":"{m} గురుసిద్ధబీజాలు, {o} మిగులుతాయి; {c} కణాలు, {k} కేంద్రకాలు",
  "q7":"ద్విఫలదీకరణం తర్వాత పుష్పంలోని {part} దేనిగా మారుతుంది?",
  "s7a":"ఫలదీకరణం తర్వాత పుష్పం ఫలంగా, విత్తనంగా మారుతుంది; ప్రతి భాగానికి తనదైన గమ్యం ఉంది.",
  "s7b":"{part} → {fate}",
  "pp.ovule":"అండం",
  "pp.ovary":"అండాశయం",
  "pp.integ":"అండకవచాలు",
  "pp.wall":"అండాశయ కుడ్యం",
  "pp.zyg":"సంయుక్తబీజం",
  "pp.pen":"ప్రాథమిక అంకురచ్ఛద కేంద్రకం",
  "pf.ovule":"విత్తనం",
  "pf.ovary":"ఫలం",
  "pf.integ":"బీజకవచం",
  "pf.wall":"ఫలకవచం",
  "pf.zyg":"పిండం",
  "pf.pen":"అంకురచ్ఛదం",
  "name":"పుష్పించే మొక్కల్లో లైంగిక ప్రత్యుత్పత్తి: ద్విఫలదీకరణం","short":"n + n = 2n · n + n + n = 3n",
  "fsub":"ఒక పురుష సంయోగబీజం అండంతో కలుస్తుంది (సంయుక్త సంయోగం → సంయుక్తబీజం, 2n); మరొకటి రెండు ధ్రువ కేంద్రకాలతో (త్రిసంయోగం → అంకురచ్ఛదం, 3n)",
  "idea":"పరాగరేణువు కీలాగ్రంపై పడి కీలం గుండా పరాగ నాళాన్ని పెంచుతుంది; పట్టే సమయం t = L ÷ v. నాళం సూక్ష్మరంధ్రం ద్వారా అండంలోకి ప్రవేశించి పిండకోశంలోకి (7 కణాలు, 8 కేంద్రకాలు: అండం, 2 సహాయ కణాలు, 3 ప్రతిపాద కణాలు, 2 ధ్రువ కేంద్రకాల కేంద్ర కణం) రెండు పురుష సంయోగబీజాలను విడుదల చేస్తుంది. ఒకటి అండంతో కలిసి (సంయుక్త సంయోగం) సంయుక్తబీజం (2n) అవుతుంది; మరొకటి రెండు ధ్రువ కేంద్రకాలతో కలిసి (త్రిసంయోగం) ప్రాథమిక అంకురచ్ఛద కేంద్రకం (3n) అవుతుంది. ఒక పిండకోశంలో రెండు సంయోగాలు: ద్విఫలదీకరణం, పుష్పించే మొక్కల్లో మాత్రమే.",
  "p.L":"కీలం పొడవు L","p.v":"పరాగ నాళం పెరుగుదల రేటు v","p.n":"ఏకస్థితిక సంఖ్య n","p.mode":"ఫలం, విత్తనం దారి",
  "ex.tube":"🌸 ప్రయోగశాలలో లిల్లీ పరాగ నాళాలు","ex.coconut":"🥥 కొబ్బరి తోటలో కొబ్బరి నీళ్ళు","ex.seedless":"🍌 మార్కెట్‌లో విత్తనాలు లేని అరటి, ద్రాక్ష","ex.apomixis":"🌾 అడవి గడ్డిలో ఫలదీకరణ లేని విత్తనాలు",
  "m.df":"ద్విఫలదీకరణం","m.parth":"అనిషేకఫలనం: ఫలదీకరణ లేని ఫలం","m.apo":"అసంయోగజననం: ఫలదీకరణ లేని విత్తనం",
  "v.T":"నాళం అండాన్ని చేరే సమయం","v.egg":"అండం, పురుష సంయోగబీజం","v.zyg":"సంయుక్తబీజం → పిండం","v.pen":"ప్రాథమిక అంకురచ్ఛద కేంద్రకం","v.seed":"ఫలితం","v.fus":"పిండకోశంలో సంయోగాలు",
  "none":"లేదు","nofuse":"సంయోగబీజాల కలయిక లేదు","apoend":"కొన్ని గడ్డుల్లో ఏర్పడుతుంది, తరచుగా పరాగసంపర్కం తర్వాత",
  "seed.df":"పిండం, అంకురచ్ఛదం ఉన్న విత్తనం, ఫలం లోపల","seed.parth":"విత్తనాలు లేని ఫలం","seed.apo":"తల్లి మొక్క ప్రతిరూపమైన పిండం ఉన్న విత్తనం",
  "t1.df":"పరాగ నాళం {v} mm/h రేటుతో కీలంలో {L} mm కిందికి పెరుగుతుంది, కాబట్టి t = {L} ÷ {v} = {T} గంటల తర్వాత అండాన్ని చేరుతుంది.",
  "t1.parth":"అనిషేకఫలనంలో అండాశయం ఫలదీకరణ లేకుండానే ఫలంగా మారుతుంది, కాబట్టి విత్తనాలు ఉండవు. ఇది సహజంగా జరగవచ్చు, లేదా మొక్క హార్మోన్లు (ఆక్సిన్లు, జిబ్బరెల్లిన్లు) చల్లి చేయవచ్చు.",
  "t1.apo":"అసంయోగజననంలో ఫలదీకరణ లేకుండా విత్తనం ఏర్పడుతుంది: అండంలోని ఒక ద్వయస్థితిక కణం (లేదా క్షయకరణం కాని అండం) నేరుగా పిండంగా పెరుగుతుంది, సంయోగబీజాల కలయిక లేదు.",
  "t2.df":"సంయుక్త సంయోగం: n + n = {n} + {n} = {d} (సంయుక్తబీజం). త్రిసంయోగం: n + n + n = {e} (ప్రాథమిక అంకురచ్ఛద కేంద్రకం). ఒక పిండకోశంలో రెండు సంయోగాలు: ద్విఫలదీకరణం.",
  "t2.parth":"కలయిక లేకపోతే సంయుక్తబీజం గానీ అంకురచ్ఛదం గానీ ఉండవు: ఫలంలో విత్తనాలు ఉండవు. సాగు అరటి త్రయస్థితికం, వంధ్యం కూడా, కాబట్టి దాని చిన్న అండాలు విత్తనాలు కావు.",
  "t2.apo":"పిండంలో తల్లి పూర్తి సమితి 2n = {d} ఉంటుంది, కాబట్టి ప్రతి మొలక తల్లికి నకలు. సంకర విత్తనాలు ఏటా అలాగే ఉండాలని ప్రజననకారులు దీనిని కోరుకుంటారు.",
  "t3.tube":"స్లైడుపై చక్కెర ద్రావణం చుక్కలో పరాగరేణువులు వేయండి: సుమారు అరగంటలో పరాగ నాళాలు బయటికి వస్తాయి. పువ్వులో సహాయ కణాలు నాళాన్ని సూక్ష్మరంధ్రం వైపు నడిపిస్తాయి.",
  "t3.coconut":"కొబ్బరి నీళ్ళు స్వేచ్ఛా కేంద్రక అంకురచ్ఛదం: కణ కవచాలు లేని వేలాది కేంద్రకాలు. చుట్టూ ఉన్న తెల్లని కొబ్బరి కణయుత అంకురచ్ఛదం. రెండూ త్రిసంయోగం నుండి వచ్చినవే, 3n.",
  "t3.seedless":"విత్తనాలు లేని ద్రాక్ష, పుచ్చ, దోస పువ్వులపై పెరుగుదల హార్మోన్లు చల్లి, లేదా విత్తనాలు అభివృద్ధి చెందని మొక్కలను పెంచి తయారు చేస్తారు.",
  "t3.apomixis":"కొన్ని గడ్డులు, నిమ్మజాతి, మామిడి వంటి మొక్కలు అసంయోగజననంతో విత్తనాలు చేస్తాయి. ఒక విత్తనంలో అనేక పిండాలు (బహుపిండత) నిమ్మజాతి, మామిడిలో తరచుగా కనిపిస్తాయి.",
  "t4":"అడగండి: ద్విఫలదీకరణాన్ని 'ద్వి' అని ఎందుకు అంటారు? అంకురచ్ఛదం 3n ఎందుకు? మీరు తినే ఏ పండ్లలో విత్తనాలు ఉండవు, అవి ఎలా తయారయ్యాయి?",
  "c.set.tube":"ప్రయోగశాల: లిల్లీ పుప్పొడి","c.set.coconut":"పొలం: కొబ్బరి చెట్లు","c.set.seedless":"మార్కెట్: విత్తనాలు లేని పండ్లు","c.set.apomixis":"ప్రకృతి: అడవి గడ్డి",
  "c.tube":"నాళం {L} లో {x} mm · {h} h","c.notube":"పరాగ నాళం అవసరం లేదు","c.style":"కీలం {L} mm",
  "c.anti":"ప్రతిపాద కణాలు","c.polar":"ధ్రువ కేంద్రకాలు","c.pen":"అంకురచ్ఛదం","c.egg":"అండం","c.zyg":"సంయుక్తబీజం","c.apo":"పిండం","c.syn":"సహాయ కణాలు","c.mic":"సూక్ష్మరంధ్రం",
  "c.T":"t = {L} mm ÷ {v} mm/h = {T} h","c.fuse":"అండం n = {n} → సంయుక్తబీజం {d} · అంకురచ్ఛదం {e}","c.mode.parth":"ఫలదీకరణం లేదు: అండాశయం → ఫలం","c.mode.apo":"ఫలదీకరణం లేదు: అండ కణం → పిండం",
  "q1":"బోర్డుపై: {L} mm పొడవైన కీలం; పరాగ నాళం {v} mm/h పెరుగుతుంది. మొక్కలో n = {n}. ఫలదీకరణకు ఎంత సమయం, సంయుక్తబీజం, ప్రాథమిక అంకురచ్ఛద కేంద్రకంలో ఎన్ని క్రోమోజోములు?",
  "s1b":"సంయుక్తబీజం = n + n = {d}; అంకురచ్ఛద కేంద్రకం = n + n + n = {e}","a1":"{T} h; సంయుక్తబీజం {d}; అంకురచ్ఛదం {e}",
  "q2":"ఒక పుష్పించే మొక్కలో 2n = {d}. {cell} లో ఎన్ని క్రోమోజోములు?",
  "s2a":"n = {d} ÷ 2 = {n}","s2.1":"ఇది ఏకస్థితికం (n): {x}","s2.2":"ఇది ద్వయస్థితికం (2n): {x}","s2.3":"ఇది త్రయస్థితికం (3n): {x}",
  "cl.egg":"అండ కణం","cl.syn":"ఒక సహాయ కణం","cl.anti":"ఒక ప్రతిపాద కణం","cl.pen":"ప్రాథమిక అంకురచ్ఛద కేంద్రకం","cl.endo":"ఒక అంకురచ్ఛద కణం","cl.zyg":"సంయుక్తబీజం",
  "cl.gen":"పరాగరేణువు ఉత్పాదక కణం","cl.nuc":"అండాంతఃకణజాల కణం","cl.integ":"అండకవచ కణం",
  "q3":"ఒక అండాశయంలో {o} అండాలు ఉన్నాయి, అన్నీ ఫలదీకరణం చెందుతాయి. ఎన్ని పరాగ నాళాలు, పురుష సంయోగబీజాలు కావాలి, ఎన్ని సంయోగాలు జరుగుతాయి?",
  "s3a":"ఒక్కో అండానికి ఒక నాళం: {o} నాళాలు, ఒక్కోదానిలో 2 పురుష సంయోగబీజాలు","s3b":"ప్రతి అండంలో 2 సంయోగాలు (సంయుక్త సంయోగం + త్రిసంయోగం): {x}",
  "a3":"{o} నాళాలు; {x} పురుష సంయోగబీజాలు; {x} సంయోగాలు",
  "q4":"ఒక పరాగ నాళం {v} mm/h రేటుతో {L} mm పెరగాలి. ఎంత సమయం పడుతుంది?",
  "s4a":"t = L ÷ v"
 },
 ta:{
   "sw.st_tube":"பள்ளி ஆய்வகத்தில், லில்லி மகரந்தம் {L} mm நீளச் சூல்தண்டு (பூவின் விதைப் பகுதியின் தண்டு) வழியே குழல்களை வளர்க்கிறது.","sw.st_coconut":"தென்னந்தோப்பில்: நாம் குடிக்கும் இளநீர் விதையின் திரவ உணவுச் சேமிப்பு (கருவூண்).","sw.st_seedless":"சந்தையில் விதையில்லா வாழைப்பழங்களும் திராட்சைகளும் உள்ளன.","sw.st_apomixis":"சில காட்டுப் புற்கள் மகரந்தமே இல்லாமல் விதைகளை உருவாக்குகின்றன.","sw.m_df":"இரட்டைக் கருவுறுதல்","sw.m_parth":"கருவுறாமல் கனி","sw.m_apo":"கருவுறாமல் விதை","sw.shows":"பலகை காட்டுவது: <b>{m}</b>. இங்கே ஒவ்வொரு குரோமோசோம் தொகுப்பிலும் n = {n}.","sw.dfWhat":"மகரந்தத் துகள் சூல் வரை ஒரு குழலை வளர்த்து <b>இரண்டு</b> ஆண் செல்களைக் கொண்டுசேர்க்கிறது: ஒன்று அண்டத்துடன் இணைகிறது (→ கரு), மற்றொன்று மேலும் இரண்டு உட்கருக்களுடன் இணைகிறது (→ கருவூண், விதையின் உணவுச் சேமிப்பு). இதுவே <b>இரட்டைக் கருவுறுதல்</b>.","sw.dfTime":"குழல் மணிக்கு {v} mm வேகத்தில் {L} mm வளர வேண்டும்: {L} ÷ {v} = <b>{T} h</b>.","sw.dfSets":"அண்டம் + ஆண் செல்: {n} + {n} = <b>{d}</b> (2 தொகுப்புகள்: கருவணு). ஆண் செல் + 2 உட்கருக்கள்: {n} + {n} + {n} = <b>{e}</b> (3 தொகுப்புகள்: கருவூண்).","sw.dfTry":"முயன்று பார்: \"மகரந்தக் குழல் வளர்ச்சி வேகம்\" நழுவியை இழுத்து, வளரும் குழல் மேல் நேரம் மாறுவதைப் பார்.","sw.pWhat":"வழக்கமாகக் கருவுறுதலுக்குப் பின் கனி உருவாகிறது. <b>கருவுறாக் கனியாதலில்</b> சூலகம் கருவுறுதலே இல்லாமல் கனியாக வளர்கிறது, எனவே <b>விதைகள் இல்லை</b>.","sw.aWhat":"வழக்கமாக விதைக்குக் கருவுறுதல் தேவை. <b>கருவுறா வித்து உருவாதலில்</b> சூலின் ஒரு செல் கருவுறாமல் நேரடியாகக் கருவாக வளர்கிறது, எனவே புதிய தாவரம் தாயின் நகல்.","sw.pSets":"கருவணுவும் கருவூணும் உருவாவதில்லை; அண்டம் ஒரே தொகுப்புடன் இருக்கிறது (n = {n}).","sw.aSets":"கரு தாயின் 2 தொகுப்புகளை வைத்துக்கொள்கிறது: 2 × {n} = <b>{d}</b> குரோமோசோம்கள், எந்த இணைவும் இல்லாமல்.","sw.tryRoute":"முயன்று பார்: வழியை 🌸 என மாற்றி, கருப்பைக்குள் இரண்டு இணைவுகள் நடப்பதைப் பார்.",
  "t5":"கருவுறுதலுக்கு முன்: மகரந்தத்தாள் = இழையின் மேல் மகரந்தப்பை. இரு கதுப்பு மகரந்தப்பையில் 4 நுண்வித்தகங்கள் உள்ளன; அவற்றின் சுவரில் புறத்தோல், எண்டோதீசியம், நடு அடுக்குகள், டபீட்டம் உள்ளன — டபீட்டம் இளம் மகரந்தத்துக்கு ஊட்டம் தருகிறது. சூலகத்தில் சூலகமுடி, சூலகத்தண்டு, சூல்களுடன் சூலகப்பை (சூலுறைகள், நியூசெல்லஸ், சூல்துளை) உள்ளன.",
  "t6":"நுண்வித்து உருவாக்கம்: ஒவ்வொரு மகரந்தத் தாய் செல்லும் (2n = {d}) குன்றல் பகுப்பால் 4 நுண்வித்துகளின் (n = {n}) நான்மம் ஆகிறது, அவை மகரந்தத் துகள்களாகின்றன: ஸ்போரோபொலனின் கொண்ட கடினமான வெளியுறை, முளைத்துளைகள், உள்ளே உள்ளுறை, ஒரு உடல் செல், ஒரு உற்பத்தி செல். நெல், கோதுமை மகரந்தம் சுமார் 30 நிமிடம் உயிர்ப்புடன் இருக்கும், ரோஜா, பட்டாணி குடும்பத்தில் சிலவை மாதக்கணக்கில்; மகரந்த வங்கிகள் அதை −196 °C திரவ நைட்ரஜனில் சேமிக்கின்றன.",
  "t7":"பெருவித்து உருவாக்கம்: நியூசெல்லஸில் உள்ள ஒரு பெருவித்துத் தாய் செல் (2n = {d}) குன்றல் பகுப்பால் 4 பெருவித்துகளை (n = {n}) உருவாக்குகிறது; 3 சிதைகின்றன, 1 மட்டும் நிலைக்கிறது (ஒற்றை வித்து). அதன் உட்கரு சமபகுப்பால் 3 முறை பிரிகிறது, 2 → 4 → 8 தனி உட்கருக்கள், பின் சுவர்கள் உருவாகின்றன: 7 செல்கள், 8 உட்கருக்கள் கொண்ட கருப்பை (பாலிகோனம் வகை).",
  "t8":"கருவுறுதலுக்குப் பின் முதலில் கருவூண் திசு வளர்ந்து கருவுக்கு உணவளிக்கிறது. கருமுட்டை முன்கரு, பின் கோள வடிவ, இதய வடிவ, முதிர்ந்த கருவாகிறது (இருவித்திலை: 2 வித்திலைகள்; ஒருவித்திலை: 1 ஸ்குட்டெல்லம், முளைக்குருத்துறை, முளைவேருறை). சூல் → விதை, சூலுறைகள் → விதையுறை, சூலகப்பை → கனி, சூலகப்பைச் சுவர் → கனியுறை. கோதுமை, மக்காச்சோளம், ஆமணக்கு விதைகளில் கருவூண் திசு இருக்கும் (கருவூண் உள்ளவை); பட்டாணி, நிலக்கடலையில் தீர்ந்துவிடும் (கருவூண் அற்றவை).",
  "q5":"ஒரு மகரந்தப்பையில் 2n = {d} கொண்ட {m} மகரந்தத் தாய் செல்கள் உள்ளன. ஒவ்வொன்றும் குன்றல் பகுப்படைகிறது. எத்தனை மகரந்தத் துகள்கள் உருவாகும், ஒவ்வொன்றிலும் எத்தனை குரோமோசோம்கள்?",
  "s5a":"குன்றல் பகுப்பு: 1 மகரந்தத் தாய் செல் → 4 நுண்வித்துகளின் (மகரந்தத் துகள்களின்) நான்மம்",
  "s5b":"குரோமோசோம்கள் பாதியாகின்றன: n = {d} ÷ 2 = {n}",
  "a5":"{p} மகரந்தத் துகள்கள், ஒவ்வொன்றிலும் n = {n}",
  "q6":"ஒரு சூலகப்பையில் {o} சூல்கள் உள்ளன, ஒவ்வொன்றிலும் ஒரு பெருவித்துத் தாய் செல். எத்தனை பெருவித்துகள் உருவாகும், எத்தனை நிலைக்கும், எல்லாக் கருப்பைகளிலும் சேர்த்து எத்தனை செல்கள், உட்கருக்கள்?",
  "s6a":"குன்றல் பகுப்பு: {o} × 4 = {m} பெருவித்துகள்; ஒவ்வொரு 4இலும் 3 சிதைகின்றன, எனவே {o} நிலைக்கின்றன",
  "s6b":"ஒவ்வொரு செயல்படும் பெருவித்தும் → 3 சமபகுப்புகள் → 8 உட்கருக்கள், 7 செல்கள்: {o} × 8 = {k} உட்கருக்கள், {o} × 7 = {c} செல்கள்",
  "a6":"{m} பெருவித்துகள், {o} நிலைக்கின்றன; {c} செல்கள், {k} உட்கருக்கள்",
  "q7":"இரட்டைக் கருவுறுதலுக்குப் பின் மலரின் {part} எதுவாக மாறுகிறது?",
  "s7a":"கருவுறுதலுக்குப் பின் மலர் கனியாகவும் விதையாகவும் மாறுகிறது; ஒவ்வொரு பகுதிக்கும் தனி விதி உண்டு.",
  "s7b":"{part} → {fate}",
  "pp.ovule":"சூல்",
  "pp.ovary":"சூலகப்பை",
  "pp.integ":"சூலுறைகள்",
  "pp.wall":"சூலகப்பைச் சுவர்",
  "pp.zyg":"கருமுட்டை",
  "pp.pen":"முதன்மைக் கருவூண் உட்கரு",
  "pf.ovule":"விதை",
  "pf.ovary":"கனி",
  "pf.integ":"விதையுறை",
  "pf.wall":"கனியுறை",
  "pf.zyg":"கரு",
  "pf.pen":"கருவூண் திசு",
  "name":"பூக்கும் தாவரங்களில் பாலினப் பெருக்கம்: இரட்டைக் கருவுறுதல்","short":"n + n = 2n · n + n + n = 3n",
  "fsub":"ஒரு ஆண் கேமீட் அண்டத்துடன் இணைகிறது (கேமீட் இணைவு → கருமுட்டை, 2n); மற்றொன்று இரு துருவ உட்கருக்களுடன் (மூவிணைவு → கருவூண், 3n)",
  "idea":"மகரந்தத் துகள் சூலக முடியில் விழுந்து சூலகத்தண்டின் வழியே மகரந்தக் குழலை வளர்க்கிறது; ஆகும் நேரம் t = L ÷ v. குழல் நுண்துளை வழியே சூலுக்குள் நுழைந்து கருப்பையில் (7 செல்கள், 8 உட்கருக்கள்: அண்டம், 2 உதவி செல்கள், 3 எதிர்முனை செல்கள், 2 துருவ உட்கருக்கள் உள்ள மைய செல்) இரண்டு ஆண் கேமீட்டுகளை விடுவிக்கிறது. ஒன்று அண்டத்துடன் இணைந்து (கேமீட் இணைவு) கருமுட்டை (2n) ஆகிறது; மற்றொன்று இரு துருவ உட்கருக்களுடன் இணைந்து (மூவிணைவு) முதன்மைக் கருவூண் உட்கரு (3n) ஆகிறது. ஒரு கருப்பையில் இரண்டு இணைவுகள்: இரட்டைக் கருவுறுதல், பூக்கும் தாவரங்களில் மட்டும்.",
  "p.L":"சூலகத்தண்டு நீளம் L","p.v":"மகரந்தக் குழல் வளர்ச்சி வேகம் v","p.n":"ஒருமடிய எண் n","p.mode":"கனி, விதைக்கான வழி",
  "ex.tube":"🌸 ஆய்வகத்தில் லில்லி மகரந்தக் குழல்கள்","ex.coconut":"🥥 தென்னந்தோப்பில் இளநீர்","ex.seedless":"🍌 சந்தையில் விதையில்லா வாழை, திராட்சை","ex.apomixis":"🌾 காட்டுப் புற்களில் கருவுறா விதைகள்",
  "m.df":"இரட்டைக் கருவுறுதல்","m.parth":"கருவுறாக் கனியாதல்: கருவுறாமல் கனி","m.apo":"கருவுறா வித்து உருவாதல்: கருவுறாமல் விதை",
  "v.T":"குழல் சூலை அடையும் நேரம்","v.egg":"அண்டம், ஆண் கேமீட்","v.zyg":"கருமுட்டை → கரு","v.pen":"முதன்மைக் கருவூண் உட்கரு","v.seed":"விளைவு","v.fus":"கருப்பையில் இணைவுகள்",
  "none":"இல்லை","nofuse":"கேமீட் இணைவு இல்லை","apoend":"சில புற்களில் உருவாகும், பெரும்பாலும் மகரந்தச் சேர்க்கைக்குப் பின்",
  "seed.df":"கருவும் கருவூணும் உள்ள விதை, கனிக்குள்","seed.parth":"விதையில்லாக் கனி","seed.apo":"தாய்த் தாவரத்தின் நகலான கரு உள்ள விதை",
  "t1.df":"மகரந்தக் குழல் {v} mm/h வேகத்தில் சூலகத்தண்டில் {L} mm கீழே வளர்கிறது, எனவே t = {L} ÷ {v} = {T} மணி நேரத்தில் சூலை அடைகிறது.",
  "t1.parth":"கருவுறாக் கனியாதலில் சூலகப்பை கருவுறாமலே கனியாகிறது, எனவே விதைகள் இல்லை. இது இயற்கையாக நிகழலாம், அல்லது தாவர ஹார்மோன்களை (ஆக்சின், ஜிப்ரல்லின்) தெளித்து உண்டாக்கலாம்.",
  "t1.apo":"கருவுறா வித்து உருவாதலில் கருவுறாமல் விதை உருவாகிறது: சூலின் ஒரு இருமடிய செல் (அல்லது குறையாத அண்டம்) நேரடியாகக் கருவாக வளர்கிறது, கேமீட் இணைவு இல்லை.",
  "t2.df":"கேமீட் இணைவு: n + n = {n} + {n} = {d} (கருமுட்டை). மூவிணைவு: n + n + n = {e} (முதன்மைக் கருவூண் உட்கரு). ஒரு கருப்பையில் இரண்டு இணைவுகள்: இரட்டைக் கருவுறுதல்.",
  "t2.parth":"இணைவு இல்லையெனில் கருமுட்டையும் கருவூணும் இல்லை: கனியில் விதை இல்லை. பயிரிடும் வாழை மும்மடியமும் மலடும் கூட, எனவே அதன் சிறிய சூல்கள் விதையாவதில்லை.",
  "t2.apo":"கருவில் தாயின் முழுத் தொகுப்பு 2n = {d} இருக்கும், எனவே ஒவ்வொரு நாற்றும் தாயின் நகல். கலப்பின விதைகள் ஆண்டுதோறும் மாறாமல் இருக்க இனப்பெருக்கியாளர்கள் இதை விரும்புகிறார்கள்.",
  "t3.tube":"கண்ணாடித் தகட்டில் சர்க்கரைக் கரைசல் துளியில் மகரந்தத் துகள்களை வையுங்கள்: சுமார் அரை மணியில் மகரந்தக் குழல்கள் வெளிவரும். மலரில் உதவி செல்கள் குழலை நுண்துளைக்கு வழிநடத்துகின்றன.",
  "t3.coconut":"இளநீர் தனி உட்கரு கருவூண்: செல் சுவர் இல்லாத ஆயிரக்கணக்கான உட்கருக்கள். சுற்றியுள்ள வெள்ளைத் தேங்காய் செல் கருவூண். இரண்டும் மூவிணைவிலிருந்து வந்தவை, 3n.",
  "t3.seedless":"விதையில்லாத் திராட்சை, தர்பூசணி, வெள்ளரி மலர்களில் வளர்ச்சி ஹார்மோன் தெளித்தோ, விதை வளராத தாவரங்களை வளர்த்தோ உருவாக்கப்படுகின்றன.",
  "t3.apomixis":"சில புற்களும் எலுமிச்சை வகை, மா போன்ற தாவரங்களும் கருவுறாமல் விதை உருவாக்குகின்றன. ஒரு விதையில் பல கருக்கள் (பல்கருநிலை) எலுமிச்சை வகையிலும் மாவிலும் அடிக்கடி காணப்படும்.",
  "t4":"கேளுங்கள்: இரட்டைக் கருவுறுதலை 'இரட்டை' என்று ஏன் சொல்கிறோம்? கருவூண் ஏன் 3n? நீங்கள் உண்ணும் எந்தக் கனிகளில் விதை இல்லை, அவை எப்படி உருவாக்கப்பட்டன?",
  "c.set.tube":"ஆய்வகம்: லில்லி மகரந்தம்","c.set.coconut":"பண்ணை: தென்னை மரங்கள்","c.set.seedless":"சந்தை: விதையில்லாக் கனி","c.set.apomixis":"இயற்கை: காட்டுப் புல்",
  "c.tube":"குழல் {L} இல் {x} mm · {h} h","c.notube":"மகரந்தக் குழல் தேவையில்லை","c.style":"சூலகத்தண்டு {L} mm",
  "c.anti":"எதிர்முனை செல்கள்","c.polar":"துருவ உட்கருக்கள்","c.pen":"கருவூண்","c.egg":"அண்டம்","c.zyg":"கருமுட்டை","c.apo":"கரு","c.syn":"உதவி செல்கள்","c.mic":"நுண்துளை",
  "c.T":"t = {L} mm ÷ {v} mm/h = {T} h","c.fuse":"அண்டம் n = {n} → கருமுட்டை {d} · கருவூண் {e}","c.mode.parth":"கருவுறுதல் இல்லை: சூலகப்பை → கனி","c.mode.apo":"கருவுறுதல் இல்லை: சூல் செல் → கரு",
  "q1":"பலகையில்: {L} mm நீள சூலகத்தண்டு; மகரந்தக் குழல் {v} mm/h வளர்கிறது. தாவரத்தில் n = {n}. கருவுறுதலுக்கு எவ்வளவு நேரம், கருமுட்டையிலும் முதன்மைக் கருவூண் உட்கருவிலும் எத்தனை குரோமோசோம்கள்?",
  "s1b":"கருமுட்டை = n + n = {d}; கருவூண் உட்கரு = n + n + n = {e}","a1":"{T} h; கருமுட்டை {d}; கருவூண் {e}",
  "q2":"ஒரு பூக்கும் தாவரத்தில் 2n = {d}. {cell} இல் எத்தனை குரோமோசோம்கள்?",
  "s2a":"n = {d} ÷ 2 = {n}","s2.1":"இது ஒருமடியம் (n): {x}","s2.2":"இது இருமடியம் (2n): {x}","s2.3":"இது மும்மடியம் (3n): {x}",
  "cl.egg":"அண்ட செல்","cl.syn":"ஒரு உதவி செல்","cl.anti":"ஒரு எதிர்முனை செல்","cl.pen":"முதன்மைக் கருவூண் உட்கரு","cl.endo":"ஒரு கருவூண் செல்","cl.zyg":"கருமுட்டை",
  "cl.gen":"மகரந்தத் துகளின் உற்பத்தி செல்","cl.nuc":"சூல்திசு (நியூசெல்லஸ்) செல்","cl.integ":"சூலுறை செல்",
  "q3":"ஒரு சூலகப்பையில் {o} சூல்கள், அனைத்தும் கருவுறுகின்றன. எத்தனை மகரந்தக் குழல்களும் ஆண் கேமீட்டுகளும் தேவை, எத்தனை இணைவுகள் நிகழும்?",
  "s3a":"ஒரு சூலுக்கு ஒரு குழல்: {o} குழல்கள், ஒவ்வொன்றிலும் 2 ஆண் கேமீட்டுகள்","s3b":"ஒவ்வொரு சூலிலும் 2 இணைவுகள் (கேமீட் இணைவு + மூவிணைவு): {x}",
  "a3":"{o} குழல்கள்; {x} ஆண் கேமீட்டுகள்; {x} இணைவுகள்",
  "q4":"ஒரு மகரந்தக் குழல் {v} mm/h வேகத்தில் {L} mm வளர வேண்டும். எவ்வளவு நேரம் ஆகும்?",
  "s4a":"t = L ÷ v"
 },
 kn:{
   "sw.st_tube":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, ಲಿಲ್ಲಿ ಪರಾಗ {L} mm ಉದ್ದದ ಶಲಾಕೆ (ಹೂವಿನ ಬೀಜ ಭಾಗದ ಕಾಂಡ) ಮೂಲಕ ನಳಿಕೆಗಳನ್ನು ಬೆಳೆಸುತ್ತದೆ.","sw.st_coconut":"ತೆಂಗಿನ ತೋಟದಲ್ಲಿ: ನಾವು ಕುಡಿಯುವ ಎಳನೀರು ಬೀಜದ ದ್ರವ ಆಹಾರ ಸಂಗ್ರಹ (ಭ್ರೂಣಪೋಷ).","sw.st_seedless":"ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಬೀಜರಹಿತ ಬಾಳೆಹಣ್ಣು ಮತ್ತು ದ್ರಾಕ್ಷಿ ಇವೆ.","sw.st_apomixis":"ಕೆಲವು ಕಾಡು ಹುಲ್ಲುಗಳು ಪರಾಗವೇ ಇಲ್ಲದೆ ಬೀಜ ಮಾಡುತ್ತವೆ.","sw.m_df":"ದ್ವಿನಿಷೇಚನ","sw.m_parth":"ನಿಷೇಚನವಿಲ್ಲದ ಹಣ್ಣು","sw.m_apo":"ನಿಷೇಚನವಿಲ್ಲದ ಬೀಜ","sw.shows":"ಬೋರ್ಡ್ ತೋರಿಸುತ್ತಿದೆ: <b>{m}</b>. ಇಲ್ಲಿ ಪ್ರತಿ ವರ್ಣತಂತು ಗುಂಪಿನಲ್ಲಿ n = {n}.","sw.dfWhat":"ಪರಾಗರೇಣು ಅಂಡಕದವರೆಗೆ ಒಂದು ನಳಿಕೆ ಬೆಳೆಸಿ <b>ಎರಡು</b> ಪುರುಷ ಕೋಶಗಳನ್ನು ತಲುಪಿಸುತ್ತದೆ: ಒಂದು ಅಂಡದೊಂದಿಗೆ ಸೇರುತ್ತದೆ (→ ಭ್ರೂಣ), ಇನ್ನೊಂದು ಇನ್ನೆರಡು ಕೋಶಕೇಂದ್ರಗಳೊಂದಿಗೆ ಸೇರುತ್ತದೆ (→ ಭ್ರೂಣಪೋಷ, ಬೀಜದ ಆಹಾರ ಸಂಗ್ರಹ). ಇದೇ <b>ದ್ವಿನಿಷೇಚನ</b>.","sw.dfTime":"ನಳಿಕೆ ಗಂಟೆಗೆ {v} mm ದರದಲ್ಲಿ {L} mm ಬೆಳೆಯಬೇಕು: {L} ÷ {v} = <b>{T} h</b>.","sw.dfSets":"ಅಂಡ + ಪುರುಷ ಕೋಶ: {n} + {n} = <b>{d}</b> (2 ಗುಂಪು: ಯುಗ್ಮಜ). ಪುರುಷ ಕೋಶ + 2 ಕೋಶಕೇಂದ್ರ: {n} + {n} + {n} = <b>{e}</b> (3 ಗುಂಪು: ಭ್ರೂಣಪೋಷ).","sw.dfTry":"ಪ್ರಯತ್ನಿಸು: \"ಪರಾಗನಳಿಕೆಯ ಬೆಳವಣಿಗೆ ದರ\" ಸ್ಲೈಡರ್ ಎಳೆದು, ಬೆಳೆಯುವ ನಳಿಕೆಯ ಮೇಲೆ ಸಮಯ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.pWhat":"ಸಾಮಾನ್ಯವಾಗಿ ನಿಷೇಚನದ ನಂತರ ಹಣ್ಣು ಉಂಟಾಗುತ್ತದೆ. <b>ಅನಿಷೇಕ ಫಲನದಲ್ಲಿ</b> ಅಂಡಾಶಯ ನಿಷೇಚನವೇ ಇಲ್ಲದೆ ಹಣ್ಣಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ <b>ಬೀಜಗಳಿಲ್ಲ</b>.","sw.aWhat":"ಸಾಮಾನ್ಯವಾಗಿ ಬೀಜಕ್ಕೆ ನಿಷೇಚನ ಬೇಕು. <b>ಅಸಂಯೋಗ ಜನನದಲ್ಲಿ</b> ಅಂಡಕದ ಒಂದು ಕೋಶ ನಿಷೇಚನವಿಲ್ಲದೆ ನೇರವಾಗಿ ಭ್ರೂಣವಾಗಿ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೊಸ ಸಸ್ಯ ತಾಯಿಯ ನಕಲು.","sw.pSets":"ಯುಗ್ಮಜವೂ ಭ್ರೂಣಪೋಷವೂ ಉಂಟಾಗುವುದಿಲ್ಲ; ಅಂಡ ಒಂದೇ ಗುಂಪಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ (n = {n}).","sw.aSets":"ಭ್ರೂಣ ತಾಯಿಯ 2 ಗುಂಪುಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ: 2 × {n} = <b>{d}</b> ವರ್ಣತಂತುಗಳು, ಯಾವುದೇ ಸಮ್ಮಿಲನವಿಲ್ಲದೆ.","sw.tryRoute":"ಪ್ರಯತ್ನಿಸು: ದಾರಿಯನ್ನು 🌸 ಗೆ ಬದಲಿಸಿ, ಭ್ರೂಣಕೋಶದೊಳಗೆ ಎರಡು ಸಮ್ಮಿಲನಗಳು ನಡೆಯುವುದನ್ನು ನೋಡು.",
  "t5":"ನಿಷೇಚನದ ಮೊದಲು: ಕೇಸರ = ತಂತುವಿನ ಮೇಲಿನ ಪರಾಗಕೋಶ. ದ್ವಿಹಾಲೆ ಪರಾಗಕೋಶದಲ್ಲಿ 4 ಲಘುಬೀಜಕಧಾನಿಗಳಿವೆ; ಅವುಗಳ ಗೋಡೆಯಲ್ಲಿ ಹೊರಚರ್ಮ, ಎಂಡೋಥೀಸಿಯಂ, ಮಧ್ಯ ಪದರಗಳು ಮತ್ತು ಟೆಪೀಟಂ ಇವೆ — ಟೆಪೀಟಂ ಎಳೆಯ ಪರಾಗಕ್ಕೆ ಪೋಷಣೆ ನೀಡುತ್ತದೆ. ಅಂಡಕೋಶದಲ್ಲಿ ಶಲಾಕಾಗ್ರ, ಶಲಾಕೆ, ಅಂಡಕಗಳಿರುವ ಅಂಡಾಶಯ (ಅಂಡಕಾವರಣಗಳು, ನ್ಯೂಸೆಲಸ್, ಅಂಡಕರಂಧ್ರ) ಇವೆ.",
  "t6":"ಲಘುಬೀಜಕ ಜನನ: ಪ್ರತಿ ಪರಾಗ ಮಾತೃಕೋಶ (2n = {d}) ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆಯಿಂದ 4 ಲಘುಬೀಜಕಗಳ (n = {n}) ಚತುಷ್ಕವಾಗುತ್ತದೆ, ಅವು ಪರಾಗರೇಣುಗಳಾಗುತ್ತವೆ: ಸ್ಪೋರೋಪೊಲೆನಿನ್‌ನ ಗಟ್ಟಿ ಹೊರಪೊರೆ, ಮೊಳಕೆ ರಂಧ್ರಗಳು, ಒಳಗೆ ಒಳಪೊರೆ, ಒಂದು ಸಸ್ಯಕ ಕೋಶ, ಒಂದು ಜನನ ಕೋಶ. ಭತ್ತ, ಗೋಧಿ ಪರಾಗ ಸುಮಾರು 30 ನಿಮಿಷ, ಗುಲಾಬಿ, ಬಟಾಣಿ ಕುಟುಂಬದ ಕೆಲವು ತಿಂಗಳುಗಟ್ಟಲೆ ಜೀವಂತವಾಗಿರುತ್ತವೆ; ಪರಾಗ ಬ್ಯಾಂಕುಗಳು ಅದನ್ನು −196 °C ದ್ರವ ಸಾರಜನಕದಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ.",
  "t7":"ಗುರುಬೀಜಕ ಜನನ: ನ್ಯೂಸೆಲಸ್‌ನ ಒಂದು ಗುರುಬೀಜಕ ಮಾತೃಕೋಶ (2n = {d}) ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆಯಿಂದ 4 ಗುರುಬೀಜಕಗಳನ್ನು (n = {n}) ಮಾಡುತ್ತದೆ; 3 ನಾಶವಾಗುತ್ತವೆ, 1 ಉಳಿಯುತ್ತದೆ (ಏಕಬೀಜಕ). ಅದರ ಕೋಶಕೇಂದ್ರ ಸಮಸೂತ್ರ ವಿಭಜನೆಯಿಂದ 3 ಬಾರಿ ವಿಭಜಿಸುತ್ತದೆ, 2 → 4 → 8 ಮುಕ್ತ ಕೇಂದ್ರಗಳು, ನಂತರ ಗೋಡೆಗಳು: 7 ಕೋಶ, 8 ಕೇಂದ್ರಗಳ ಭ್ರೂಣಕೋಶ (ಪಾಲಿಗೋನಮ್ ಮಾದರಿ).",
  "t8":"ನಿಷೇಚನದ ನಂತರ ಮೊದಲು ಭ್ರೂಣಪೋಷ ಬೆಳೆದು ಭ್ರೂಣಕ್ಕೆ ಆಹಾರ ನೀಡುತ್ತದೆ. ಯುಗ್ಮಜ ಪೂರ್ವಭ್ರೂಣ, ನಂತರ ಗೋಳಾಕಾರ, ಹೃದಯಾಕಾರ ಮತ್ತು ಪಕ್ವ ಭ್ರೂಣವಾಗುತ್ತದೆ (ದ್ವಿದಳ: 2 ಬೀಜದಳಗಳು; ಏಕದಳ: 1 ಸ್ಕುಟೆಲಮ್, ಮೊಳಕೆಕವಚ, ಬೇರುಕವಚ). ಅಂಡಕ → ಬೀಜ, ಅಂಡಕಾವರಣಗಳು → ಬೀಜಕವಚ, ಅಂಡಾಶಯ → ಹಣ್ಣು, ಅಂಡಾಶಯದ ಗೋಡೆ → ಫಲಕವಚ. ಗೋಧಿ, ಮೆಕ್ಕೆಜೋಳ, ಹರಳು ಬೀಜಗಳಲ್ಲಿ ಭ್ರೂಣಪೋಷ ಉಳಿಯುತ್ತದೆ (ಭ್ರೂಣಪೋಷಯುಕ್ತ); ಬಟಾಣಿ, ಕಡಲೆಕಾಯಿಯಲ್ಲಿ ಮುಗಿದುಹೋಗುತ್ತದೆ (ಭ್ರೂಣಪೋಷರಹಿತ).",
  "q5":"ಒಂದು ಪರಾಗಕೋಶದಲ್ಲಿ 2n = {d} ಇರುವ {m} ಪರಾಗ ಮಾತೃಕೋಶಗಳಿವೆ. ಪ್ರತಿಯೊಂದೂ ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆಗೊಳ್ಳುತ್ತದೆ. ಎಷ್ಟು ಪರಾಗರೇಣುಗಳು ಆಗುತ್ತವೆ, ಪ್ರತಿಯೊಂದರಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತುಗಳು?",
  "s5a":"ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆ: 1 ಪರಾಗ ಮಾತೃಕೋಶ → 4 ಲಘುಬೀಜಕಗಳ (ಪರಾಗರೇಣುಗಳ) ಚತುಷ್ಕ",
  "s5b":"ವರ್ಣತಂತುಗಳು ಅರ್ಧವಾಗುತ್ತವೆ: n = {d} ÷ 2 = {n}",
  "a5":"{p} ಪರಾಗರೇಣುಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ n = {n}",
  "q6":"ಒಂದು ಅಂಡಾಶಯದಲ್ಲಿ {o} ಅಂಡಕಗಳಿವೆ, ಪ್ರತಿಯೊಂದರಲ್ಲಿ ಒಂದು ಗುರುಬೀಜಕ ಮಾತೃಕೋಶ. ಎಷ್ಟು ಗುರುಬೀಜಕಗಳು ಆಗುತ್ತವೆ, ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ, ಎಲ್ಲಾ ಭ್ರೂಣಕೋಶಗಳಲ್ಲಿ ಒಟ್ಟು ಎಷ್ಟು ಕೋಶಗಳು, ಕೇಂದ್ರಗಳು?",
  "s6a":"ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆ: {o} × 4 = {m} ಗುರುಬೀಜಕಗಳು; ಪ್ರತಿ 4ರಲ್ಲಿ 3 ನಾಶ, ಆದ್ದರಿಂದ {o} ಉಳಿಯುತ್ತವೆ",
  "s6b":"ಪ್ರತಿ ಕ್ರಿಯಾಶೀಲ ಗುರುಬೀಜಕ → 3 ಸಮಸೂತ್ರ ವಿಭಜನೆ → 8 ಕೇಂದ್ರಗಳು, 7 ಕೋಶಗಳು: {o} × 8 = {k} ಕೇಂದ್ರಗಳು, {o} × 7 = {c} ಕೋಶಗಳು",
  "a6":"{m} ಗುರುಬೀಜಕಗಳು, {o} ಉಳಿಯುತ್ತವೆ; {c} ಕೋಶಗಳು, {k} ಕೇಂದ್ರಗಳು",
  "q7":"ದ್ವಿನಿಷೇಚನದ ನಂತರ ಹೂವಿನ {part} ಏನಾಗುತ್ತದೆ?",
  "s7a":"ನಿಷೇಚನದ ನಂತರ ಹೂವು ಹಣ್ಣು ಮತ್ತು ಬೀಜವಾಗುತ್ತದೆ; ಪ್ರತಿ ಭಾಗಕ್ಕೂ ತನ್ನದೇ ಗತಿ ಇದೆ.",
  "s7b":"{part} → {fate}",
  "pp.ovule":"ಅಂಡಕ",
  "pp.ovary":"ಅಂಡಾಶಯ",
  "pp.integ":"ಅಂಡಕಾವರಣಗಳು",
  "pp.wall":"ಅಂಡಾಶಯದ ಗೋಡೆ",
  "pp.zyg":"ಯುಗ್ಮಜ",
  "pp.pen":"ಪ್ರಾಥಮಿಕ ಭ್ರೂಣಪೋಷ ಕೇಂದ್ರ",
  "pf.ovule":"ಬೀಜ",
  "pf.ovary":"ಹಣ್ಣು",
  "pf.integ":"ಬೀಜಕವಚ",
  "pf.wall":"ಫಲಕವಚ",
  "pf.zyg":"ಭ್ರೂಣ",
  "pf.pen":"ಭ್ರೂಣಪೋಷ",
  "name":"ಹೂಬಿಡುವ ಸಸ್ಯಗಳಲ್ಲಿ ಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿ: ದ್ವಿನಿಷೇಚನ","short":"n + n = 2n · n + n + n = 3n",
  "fsub":"ಒಂದು ಗಂಡು ಲಿಂಗಾಣು ಅಂಡಾಣುವಿನೊಂದಿಗೆ ಸೇರುತ್ತದೆ (ಯುಗ್ಮಕ ಸಂಯೋಜನೆ → ಯುಗ್ಮಜ, 2n); ಇನ್ನೊಂದು ಎರಡು ಧ್ರುವ ಕೋಶಕೇಂದ್ರಗಳೊಂದಿಗೆ (ತ್ರಿಸಂಯೋಜನೆ → ಭ್ರೂಣಪೋಷ, 3n)",
  "idea":"ಪರಾಗ ಕಣ ಶಲಾಕಾಗ್ರದ ಮೇಲೆ ಬಿದ್ದು ಶಲಾಕೆಯ ಮೂಲಕ ಪರಾಗನಳಿಕೆ ಬೆಳೆಸುತ್ತದೆ; ತಗಲುವ ಸಮಯ t = L ÷ v. ನಳಿಕೆ ಸೂಕ್ಷ್ಮರಂಧ್ರದ ಮೂಲಕ ಅಂಡಕದೊಳಗೆ ಹೋಗಿ ಭ್ರೂಣಕೋಶದಲ್ಲಿ (7 ಕೋಶಗಳು, 8 ಕೋಶಕೇಂದ್ರಗಳು: ಅಂಡಾಣು, 2 ಸಹಾಯಕ ಕೋಶಗಳು, 3 ಪ್ರತಿಪಾದ ಕೋಶಗಳು, 2 ಧ್ರುವ ಕೋಶಕೇಂದ್ರಗಳಿರುವ ಕೇಂದ್ರ ಕೋಶ) ಎರಡು ಗಂಡು ಲಿಂಗಾಣುಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಒಂದು ಅಂಡಾಣುವಿನೊಂದಿಗೆ ಸೇರಿ (ಯುಗ್ಮಕ ಸಂಯೋಜನೆ) ಯುಗ್ಮಜ (2n) ಆಗುತ್ತದೆ; ಇನ್ನೊಂದು ಎರಡು ಧ್ರುವ ಕೋಶಕೇಂದ್ರಗಳೊಂದಿಗೆ ಸೇರಿ (ತ್ರಿಸಂಯೋಜನೆ) ಪ್ರಾಥಮಿಕ ಭ್ರೂಣಪೋಷ ಕೋಶಕೇಂದ್ರ (3n) ಆಗುತ್ತದೆ. ಒಂದು ಭ್ರೂಣಕೋಶದಲ್ಲಿ ಎರಡು ಸಂಯೋಜನೆ: ದ್ವಿನಿಷೇಚನ, ಹೂಬಿಡುವ ಸಸ್ಯಗಳಲ್ಲಿ ಮಾತ್ರ.",
  "p.L":"ಶಲಾಕೆಯ ಉದ್ದ L","p.v":"ಪರಾಗನಳಿಕೆಯ ಬೆಳವಣಿಗೆ ದರ v","p.n":"ಏಕಗುಣಿತ ಸಂಖ್ಯೆ n","p.mode":"ಹಣ್ಣು, ಬೀಜದ ದಾರಿ",
  "ex.tube":"🌸 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಲಿಲ್ಲಿ ಪರಾಗನಳಿಕೆಗಳು","ex.coconut":"🥥 ತೆಂಗಿನ ತೋಟದಲ್ಲಿ ಎಳನೀರು","ex.seedless":"🍌 ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಬೀಜರಹಿತ ಬಾಳೆ, ದ್ರಾಕ್ಷಿ","ex.apomixis":"🌾 ಕಾಡು ಹುಲ್ಲಿನಲ್ಲಿ ನಿಷೇಚನವಿಲ್ಲದ ಬೀಜ",
  "m.df":"ದ್ವಿನಿಷೇಚನ","m.parth":"ಅನಿಷೇಕ ಫಲನ: ನಿಷೇಚನವಿಲ್ಲದ ಹಣ್ಣು","m.apo":"ಅಸಂಯೋಗ ಜನನ: ನಿಷೇಚನವಿಲ್ಲದ ಬೀಜ",
  "v.T":"ನಳಿಕೆ ಅಂಡಕ ತಲುಪುವ ಸಮಯ","v.egg":"ಅಂಡಾಣು, ಗಂಡು ಲಿಂಗಾಣು","v.zyg":"ಯುಗ್ಮಜ → ಭ್ರೂಣ","v.pen":"ಪ್ರಾಥಮಿಕ ಭ್ರೂಣಪೋಷ ಕೋಶಕೇಂದ್ರ","v.seed":"ಫಲಿತಾಂಶ","v.fus":"ಭ್ರೂಣಕೋಶದಲ್ಲಿ ಸಂಯೋಜನೆಗಳು",
  "none":"ಇಲ್ಲ","nofuse":"ಲಿಂಗಾಣು ಸಂಯೋಜನೆ ಇಲ್ಲ","apoend":"ಕೆಲವು ಹುಲ್ಲುಗಳಲ್ಲಿ ಆಗುತ್ತದೆ, ಹೆಚ್ಚಾಗಿ ಪರಾಗಸ್ಪರ್ಶದ ನಂತರ",
  "seed.df":"ಭ್ರೂಣ, ಭ್ರೂಣಪೋಷ ಇರುವ ಬೀಜ, ಹಣ್ಣಿನೊಳಗೆ","seed.parth":"ಬೀಜವಿಲ್ಲದ ಹಣ್ಣು","seed.apo":"ತಾಯಿ ಸಸ್ಯದ ನಕಲಾದ ಭ್ರೂಣವಿರುವ ಬೀಜ",
  "t1.df":"ಪರಾಗನಳಿಕೆ {v} mm/h ದರದಲ್ಲಿ ಶಲಾಕೆಯಲ್ಲಿ {L} mm ಕೆಳಗೆ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ t = {L} ÷ {v} = {T} ಗಂಟೆಗಳ ನಂತರ ಅಂಡಕ ತಲುಪುತ್ತದೆ.",
  "t1.parth":"ಅನಿಷೇಕ ಫಲನದಲ್ಲಿ ಅಂಡಾಶಯ ನಿಷೇಚನವಿಲ್ಲದೆ ಹಣ್ಣಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೀಜಗಳಿಲ್ಲ. ಇದು ಸಹಜವಾಗಿ ಆಗಬಹುದು, ಅಥವಾ ಸಸ್ಯ ಹಾರ್ಮೋನ್ (ಆಕ್ಸಿನ್, ಜಿಬ್ಬರೆಲಿನ್) ಸಿಂಪಡಿಸಿ ಮಾಡಬಹುದು.",
  "t1.apo":"ಅಸಂಯೋಗ ಜನನದಲ್ಲಿ ನಿಷೇಚನವಿಲ್ಲದೆ ಬೀಜ ಆಗುತ್ತದೆ: ಅಂಡಕದ ಒಂದು ದ್ವಿಗುಣಿತ ಕೋಶ (ಅಥವಾ ಅರ್ಧವಾಗದ ಅಂಡಾಣು) ನೇರವಾಗಿ ಭ್ರೂಣವಾಗುತ್ತದೆ, ಲಿಂಗಾಣು ಸಂಯೋಜನೆ ಇಲ್ಲ.",
  "t2.df":"ಯುಗ್ಮಕ ಸಂಯೋಜನೆ: n + n = {n} + {n} = {d} (ಯುಗ್ಮಜ). ತ್ರಿಸಂಯೋಜನೆ: n + n + n = {e} (ಪ್ರಾಥಮಿಕ ಭ್ರೂಣಪೋಷ ಕೋಶಕೇಂದ್ರ). ಒಂದು ಭ್ರೂಣಕೋಶದಲ್ಲಿ ಎರಡು ಸಂಯೋಜನೆ: ದ್ವಿನಿಷೇಚನ.",
  "t2.parth":"ಸಂಯೋಜನೆ ಇಲ್ಲದಿದ್ದರೆ ಯುಗ್ಮಜವೂ ಇಲ್ಲ ಭ್ರೂಣಪೋಷವೂ ಇಲ್ಲ: ಹಣ್ಣು ಬೀಜರಹಿತ. ಬೆಳೆಸುವ ಬಾಳೆ ತ್ರಿಗುಣಿತ ಮತ್ತು ಬಂಜೆ ಕೂಡ, ಆದ್ದರಿಂದ ಅದರ ಚಿಕ್ಕ ಅಂಡಕಗಳು ಬೀಜವಾಗುವುದಿಲ್ಲ.",
  "t2.apo":"ಭ್ರೂಣದಲ್ಲಿ ತಾಯಿಯ ಪೂರ್ಣ ಸಮೂಹ 2n = {d} ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಸಸಿ ತಾಯಿಯ ತದ್ರೂಪಿ. ಸಂಕರ ಬೀಜಗಳು ಪ್ರತಿ ವರ್ಷ ಹಾಗೆಯೇ ಇರಲು ತಳಿಗಾರರು ಇದನ್ನು ಬಯಸುತ್ತಾರೆ.",
  "t3.tube":"ಗಾಜಿನ ಪಟ್ಟಿಯ ಮೇಲೆ ಸಕ್ಕರೆ ದ್ರಾವಣದ ಹನಿಯಲ್ಲಿ ಪರಾಗ ಕಣಗಳನ್ನು ಇಡಿ: ಸುಮಾರು ಅರ್ಧ ಗಂಟೆಯಲ್ಲಿ ಪರಾಗನಳಿಕೆಗಳು ಹೊರಬರುತ್ತವೆ. ಹೂವಿನಲ್ಲಿ ಸಹಾಯಕ ಕೋಶಗಳು ನಳಿಕೆಯನ್ನು ಸೂಕ್ಷ್ಮರಂಧ್ರದತ್ತ ಮಾರ್ಗದರ್ಶಿಸುತ್ತವೆ.",
  "t3.coconut":"ಎಳನೀರು ಮುಕ್ತ ಕೋಶಕೇಂದ್ರ ಭ್ರೂಣಪೋಷ: ಕೋಶಭಿತ್ತಿ ಇಲ್ಲದ ಸಾವಿರಾರು ಕೋಶಕೇಂದ್ರಗಳು. ಸುತ್ತಲಿನ ಬಿಳಿ ಕಾಯಿ ಕೋಶೀಯ ಭ್ರೂಣಪೋಷ. ಎರಡೂ ತ್ರಿಸಂಯೋಜನೆಯಿಂದ ಬಂದವು, 3n.",
  "t3.seedless":"ಬೀಜರಹಿತ ದ್ರಾಕ್ಷಿ, ಕಲ್ಲಂಗಡಿ, ಸೌತೆಕಾಯಿಗಳನ್ನು ಹೂವುಗಳ ಮೇಲೆ ಬೆಳವಣಿಗೆ ಹಾರ್ಮೋನ್ ಸಿಂಪಡಿಸಿ, ಅಥವಾ ಬೀಜ ಬೆಳೆಯದ ಸಸ್ಯಗಳನ್ನು ಬೆಳೆಸಿ ಮಾಡಲಾಗುತ್ತದೆ.",
  "t3.apomixis":"ಕೆಲವು ಹುಲ್ಲುಗಳು ಮತ್ತು ನಿಂಬೆ ಜಾತಿ, ಮಾವಿನಂತಹ ಸಸ್ಯಗಳು ಅಸಂಯೋಗ ಜನನದಿಂದ ಬೀಜ ಮಾಡುತ್ತವೆ. ಒಂದು ಬೀಜದಲ್ಲಿ ಅನೇಕ ಭ್ರೂಣಗಳು (ಬಹುಭ್ರೂಣತೆ) ನಿಂಬೆ ಜಾತಿ, ಮಾವಿನಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಕಾಣುತ್ತವೆ.",
  "t4":"ಕೇಳಿ: ದ್ವಿನಿಷೇಚನವನ್ನು 'ದ್ವಿ' ಎಂದು ಏಕೆ ಕರೆಯುತ್ತಾರೆ? ಭ್ರೂಣಪೋಷ 3n ಏಕೆ? ನೀವು ತಿನ್ನುವ ಯಾವ ಹಣ್ಣುಗಳಲ್ಲಿ ಬೀಜವಿಲ್ಲ, ಅವು ಹೇಗೆ ತಯಾರಾದವು?",
  "c.set.tube":"ಪ್ರಯೋಗಾಲಯ: ಲಿಲ್ಲಿ ಪರಾಗ","c.set.coconut":"ತೋಟ: ತೆಂಗಿನ ಮರಗಳು","c.set.seedless":"ಮಾರುಕಟ್ಟೆ: ಬೀಜರಹಿತ ಹಣ್ಣು","c.set.apomixis":"ಪ್ರಕೃತಿ: ಕಾಡು ಹುಲ್ಲು",
  "c.tube":"ನಳಿಕೆ {L} ರಲ್ಲಿ {x} mm · {h} h","c.notube":"ಪರಾಗನಳಿಕೆ ಬೇಕಿಲ್ಲ","c.style":"ಶಲಾಕೆ {L} mm",
  "c.anti":"ಪ್ರತಿಪಾದ ಕೋಶಗಳು","c.polar":"ಧ್ರುವ ಕೋಶಕೇಂದ್ರಗಳು","c.pen":"ಭ್ರೂಣಪೋಷ","c.egg":"ಅಂಡಾಣು","c.zyg":"ಯುಗ್ಮಜ","c.apo":"ಭ್ರೂಣ","c.syn":"ಸಹಾಯಕ ಕೋಶಗಳು","c.mic":"ಸೂಕ್ಷ್ಮರಂಧ್ರ",
  "c.T":"t = {L} mm ÷ {v} mm/h = {T} h","c.fuse":"ಅಂಡಾಣು n = {n} → ಯುಗ್ಮಜ {d} · ಭ್ರೂಣಪೋಷ {e}","c.mode.parth":"ನಿಷೇಚನ ಇಲ್ಲ: ಅಂಡಾಶಯ → ಹಣ್ಣು","c.mode.apo":"ನಿಷೇಚನ ಇಲ್ಲ: ಅಂಡಕ ಕೋಶ → ಭ್ರೂಣ",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} mm ಉದ್ದದ ಶಲಾಕೆ; ಪರಾಗನಳಿಕೆ {v} mm/h ಬೆಳೆಯುತ್ತದೆ. ಸಸ್ಯದಲ್ಲಿ n = {n}. ನಿಷೇಚನಕ್ಕೆ ಎಷ್ಟು ಸಮಯ, ಯುಗ್ಮಜ ಮತ್ತು ಪ್ರಾಥಮಿಕ ಭ್ರೂಣಪೋಷ ಕೋಶಕೇಂದ್ರದಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತುಗಳು?",
  "s1b":"ಯುಗ್ಮಜ = n + n = {d}; ಭ್ರೂಣಪೋಷ ಕೋಶಕೇಂದ್ರ = n + n + n = {e}","a1":"{T} h; ಯುಗ್ಮಜ {d}; ಭ್ರೂಣಪೋಷ {e}",
  "q2":"ಒಂದು ಹೂಬಿಡುವ ಸಸ್ಯದಲ್ಲಿ 2n = {d}. {cell} ನಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತುಗಳು?",
  "s2a":"n = {d} ÷ 2 = {n}","s2.1":"ಇದು ಏಕಗುಣಿತ (n): {x}","s2.2":"ಇದು ದ್ವಿಗುಣಿತ (2n): {x}","s2.3":"ಇದು ತ್ರಿಗುಣಿತ (3n): {x}",
  "cl.egg":"ಅಂಡಾಣು ಕೋಶ","cl.syn":"ಒಂದು ಸಹಾಯಕ ಕೋಶ","cl.anti":"ಒಂದು ಪ್ರತಿಪಾದ ಕೋಶ","cl.pen":"ಪ್ರಾಥಮಿಕ ಭ್ರೂಣಪೋಷ ಕೋಶಕೇಂದ್ರ","cl.endo":"ಒಂದು ಭ್ರೂಣಪೋಷ ಕೋಶ","cl.zyg":"ಯುಗ್ಮಜ",
  "cl.gen":"ಪರಾಗ ಕಣದ ಉತ್ಪಾದಕ ಕೋಶ","cl.nuc":"ಅಂಡಕಾಯ ಕೋಶ","cl.integ":"ಅಂಡಕಾವರಣ ಕೋಶ",
  "q3":"ಒಂದು ಅಂಡಾಶಯದಲ್ಲಿ {o} ಅಂಡಕಗಳಿವೆ, ಎಲ್ಲವೂ ನಿಷೇಚನಗೊಳ್ಳುತ್ತವೆ. ಎಷ್ಟು ಪರಾಗನಳಿಕೆಗಳು, ಗಂಡು ಲಿಂಗಾಣುಗಳು ಬೇಕು, ಎಷ್ಟು ಸಂಯೋಜನೆಗಳು ಆಗುತ್ತವೆ?",
  "s3a":"ಒಂದು ಅಂಡಕಕ್ಕೆ ಒಂದು ನಳಿಕೆ: {o} ನಳಿಕೆಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2 ಗಂಡು ಲಿಂಗಾಣುಗಳು","s3b":"ಪ್ರತಿ ಅಂಡಕದಲ್ಲಿ 2 ಸಂಯೋಜನೆ (ಯುಗ್ಮಕ ಸಂಯೋಜನೆ + ತ್ರಿಸಂಯೋಜನೆ): {x}",
  "a3":"{o} ನಳಿಕೆಗಳು; {x} ಗಂಡು ಲಿಂಗಾಣುಗಳು; {x} ಸಂಯೋಜನೆಗಳು",
  "q4":"ಒಂದು ಪರಾಗನಳಿಕೆ {v} mm/h ದರದಲ್ಲಿ {L} mm ಬೆಳೆಯಬೇಕು. ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s4a":"t = L ÷ v"
 }
},
kw:{
  en:{law:["double fertilisation","double fertilization","triple fusion","syngamy","embryo sac","endosperm","polar nuclei","synergid","antipodal","parthenocarp","apomixis","polyembryony","micropyle"],
    ex:{tube:["pollen tube","lily","sugar solution"],coconut:["coconut"],seedless:["seedless","banana","grapes"],apomixis:["apomixis","grass","without fertili"]},
    param:{L:["style"],v:["growth rate"]},
    df:["double fertili","triple fusion","syngamy","embryo sac","endosperm","polar nucle","synergid","antipodal","parthenocarp","apomixis","polyembryony","micropyle","coconut water","tube grows","pollen tube grow"],
    apo:["apomixis","without fertili"],parth:["parthenocarp","seedless"],dfw:["double fertili","triple fusion"]},
  es:{law:["doble fecundación","triple fusión","singamia","saco embrionario","endospermo","núcleos polares","sinérgida","antípoda","partenocarpia","apomixis","poliembrionía","micrópilo"],
    ex:{tube:["tubo polínico","lirio","agua azucarada"],coconut:["coco"],seedless:["sin semillas","plátano","uvas"],apomixis:["apomixis","pasto","sin fecundación"]},
    df:["doble fecundación","triple fusión","singamia","saco embrionario","endospermo","núcleos polares","partenocarp","apomixis","poliembrion","agua de coco"],
    apo:["apomixis","semilla sin fecundación"],parth:["partenocarp","sin semillas"],dfw:["doble fecundación","triple fusión"]},
  hi:{law:["द्विनिषेचन","त्रिसंलयन","युग्मक संलयन","भ्रूणकोष","भ्रूणपोष","ध्रुवीय केंद्रक","सहायक कोशिका","प्रतिमुखी","अनिषेकफलन","असंगजनन","बहुभ्रूणता","बीजांडद्वार"],
    ex:{tube:["परागनलिका","लिली"],coconut:["नारियल"],seedless:["बीजरहित","केला","केले","अंगूर"],apomixis:["असंगजनन","घास"]},
    param:{L:["वर्तिका"],v:["वृद्धि दर"]},
    df:["द्विनिषेचन","त्रिसंलयन","युग्मक संलयन","भ्रूणकोष","भ्रूणपोष","ध्रुवीय केंद्रक","अनिषेकफलन","असंगजनन","बहुभ्रूणता","नारियल पानी"],
    apo:["असंगजनन","बिना निषेचन बीज"],parth:["अनिषेकफलन","बीजरहित"],dfw:["द्विनिषेचन","त्रिसंलयन"]},
  te:{law:["ద్విఫలదీకరణ","త్రిసంయోగ","సంయుక్త సంయోగ","పిండకోశ","అంకురచ్ఛద","ధ్రువ కేంద్రక","సహాయ కణ","ప్రతిపాద కణ","అనిషేకఫలన","అసంయోగజనన","బహుపిండత","సూక్ష్మరంధ్ర"],
    ex:{tube:["పరాగ నాళ","లిల్లీ"],coconut:["కొబ్బరి"],seedless:["విత్తనాలు లేని","అరటి","ద్రాక్ష"],apomixis:["అసంయోగజనన","గడ్డి"]},
    param:{L:["కీలం"],v:["పెరుగుదల రేటు"]},
    df:["ద్విఫలదీకరణ","త్రిసంయోగ","పిండకోశ","అంకురచ్ఛద","ధ్రువ కేంద్రక","అనిషేకఫలన","అసంయోగజనన","బహుపిండత","కొబ్బరి నీళ్ళు"],
    apo:["అసంయోగజనన"],parth:["అనిషేకఫలన","విత్తనాలు లేని"],dfw:["ద్విఫలదీకరణ","త్రిసంయోగ"]},
  ta:{law:["இரட்டைக் கருவுறுதல்","மூவிணைவு","கேமீட் இணைவு","கருப்பை","கருவூண்","துருவ உட்கரு","உதவி செல்","எதிர்முனை செல்","கருவுறாக் கனி","கருவுறா வித்து","பல்கருநிலை","நுண்துளை"],
    ex:{tube:["மகரந்தக் குழல்","லில்லி"],coconut:["இளநீர்","தேங்காய்","தென்னை"],seedless:["விதையில்லா","வாழை","திராட்சை"],apomixis:["கருவுறா வித்து","புற்"]},
    param:{L:["சூலகத்தண்டு"],v:["வளர்ச்சி வேகம்"]},
    df:["இரட்டைக் கருவுறுதல்","மூவிணைவு","கருவூண்","துருவ உட்கரு","கருவுறாக் கனி","கருவுறா வித்து","பல்கருநிலை","இளநீர்"],
    apo:["கருவுறா வித்து"],parth:["கருவுறாக் கனி","விதையில்லா"],dfw:["இரட்டைக் கருவுறுதல்","மூவிணைவு"]},
  kn:{law:["ದ್ವಿನಿಷೇಚನ","ತ್ರಿಸಂಯೋಜನೆ","ಯುಗ್ಮಕ ಸಂಯೋಜನೆ","ಭ್ರೂಣಕೋಶ","ಭ್ರೂಣಪೋಷ","ಧ್ರುವ ಕೋಶಕೇಂದ್ರ","ಸಹಾಯಕ ಕೋಶ","ಪ್ರತಿಪಾದ ಕೋಶ","ಅನಿಷೇಕ ಫಲನ","ಅಸಂಯೋಗ ಜನನ","ಬಹುಭ್ರೂಣತೆ","ಸೂಕ್ಷ್ಮರಂಧ್ರ"],
    ex:{tube:["ಪರಾಗನಳಿಕೆ","ಲಿಲ್ಲಿ"],coconut:["ಎಳನೀರು","ತೆಂಗಿನ"],seedless:["ಬೀಜರಹಿತ","ಬಾಳೆ","ದ್ರಾಕ್ಷಿ"],apomixis:["ಅಸಂಯೋಗ ಜನನ","ಹುಲ್ಲು"]},
    param:{L:["ಶಲಾಕೆ"],v:["ಬೆಳವಣಿಗೆ ದರ"]},
    df:["ದ್ವಿನಿಷೇಚನ","ತ್ರಿಸಂಯೋಜನೆ","ಭ್ರೂಣಕೋಶ","ಭ್ರೂಣಪೋಷ","ಧ್ರುವ ಕೋಶಕೇಂದ್ರ","ಅನಿಷೇಕ ಫಲನ","ಅಸಂಯೋಗ ಜನನ","ಬಹುಭ್ರೂಣತೆ","ಎಳನೀರು"],
    apo:["ಅಸಂಯೋಗ ಜನನ"],parth:["ಅನಿಷೇಕ ಫಲನ","ಬೀಜರಹಿತ"],dfw:["ದ್ವಿನಿಷೇಚನ","ತ್ರಿಸಂಯೋಜನೆ"]}
}
});
})(window.TB);
