// Asexual Reproduction: Fission, Budding, Fragmentation, Spores & Vegetative Propagation — STEM Arcade Teacher Board topic. One file = one topic:
// scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='asexual', tx=TB.tr(ID);
const M=['➗','🫧','✂️','🍄','🌿','🪱'], MID={'➗':'fis','🫧':'bud','✂️':'frag','🍄':'spore','🌿':'veg','🪱':'regen'};
const SX=['🧬 =','🧬 ≠'];                                  // asexual copies / sexual variation
const mid=p=>MID[p.m]||'fis';
const HUE=i=>{ const s=Math.sin(i*12.9898+4.1)*43758.5453; return Math.floor((s-Math.floor(s))*360); };
TB.topic({
id:ID, subj:'bio', ord:7, short:'N = kⁿ',
hint:[],
route:[{kw:'ax',s:16}],
formula:'N = kⁿ  (k new ones from each parent per round, n rounds)',
params:{ m:{l:'p.m',choice:M}, k:{l:'p.k',u:'',min:2,max:8,step:1}, n:{l:'p.n',u:'',min:1,max:10,step:1}, sx:{l:'p.sx',choice:SX} },
examples:[
  {id:'amoeba',set:{m:'➗',k:2,n:5,sx:SX[0]}},
  {id:'yeast',set:{m:'🫧',k:2,n:6,sx:SX[0]}},
  {id:'spirogyra',set:{m:'✂️',k:3,n:4,sx:SX[0]}},
  {id:'mould',set:{m:'🍄',k:8,n:3,sx:SX[0]}},
  {id:'potato',set:{m:'🌿',k:5,n:2,sx:SX[0]}},
  {id:'bryophyllum',set:{m:'🌿',k:6,n:2,sx:SX[0]}},
  {id:'planaria',set:{m:'🪱',k:4,n:2,sx:SX[0]}}
],
calc(p){ const k=Math.round(p.k), n=Math.round(p.n); return {k,n,N:Math.pow(k,n),sex:p.sx===SX[1]}; },
vals(p,r){ return [[tx('p.m'),tx('m.'+mid(p))],[tx('v.N'),fmt(r.N)],[tx('v.kind'),tx(r.sex?'c.sex':'c.clone')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const k=r.k, n=r.n, md=mid(p), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const E=['amoeba','yeast','spirogyra','mould','potato','bryophyllum','planaria'];
  out.push(MID[ex.set.m]===md&&E.includes(ex.id)?S(ex.id==='yeast'&&k-1===1?'e.yeast1':'e.'+ex.id,{k,b:k-1}):S('g.'+md,{k}));
  out.push(S('asex',{m:tx('m.'+md)}));
  const seq=[]; for(let i=0;i<=Math.min(n,4);i++) seq.push(fmt(Math.pow(k,i)));
  const e=n===1?k:n<=5?Array(n).fill(k).join(' × '):S('mult',{n,k});
  out.push(S(n>4?'eachMore':'each',{k,seq:seq.join(' → ')})+' '+S(n===1?'after1':'after',{n,e,N:fmt(r.N)})+' '+S('fast'));
  out.push(S(r.sex?'sex':'clone'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:tx('m.'+mid(p)),k:fmt(r.k),n:fmt(r.n),N:fmt(r.N)}),tx(r.sex?'t2s':'t2a'),tx('t3.'+mid(p)),tx('t4.'+ex.id),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, md=mid(p), fin=t>=999, ph=fin?1:(t%4)/4;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: how the new individual forms
  c.fillStyle=THEME.panel; rr(c,10,10,450,330,14); c.fill(); label(c,tx('m.'+md),235,34,THEME.gold,16);
  c.save(); rr(c,10,50,450,290,14); c.clip(); const cx=235, cy=200;
  if(md==='fis'){ const sp=clamp(ph*1.6,0,1); c.fillStyle='rgba(129,199,132,0.75)'; c.strokeStyle='#2e7d32'; c.lineWidth=2;
    const d=sp*70; [[-1],[1]].forEach(([s])=>{ c.beginPath(); c.ellipse(cx+s*d,cy,70-sp*25,48-sp*8,0,0,7); c.fill(); c.stroke(); c.fillStyle='#5d4037'; c.beginPath(); c.arc(cx+s*Math.max(d,sp*24),cy,10,0,7); c.fill(); c.fillStyle='rgba(129,199,132,0.75)'; });
    label(c,tx(sp<1?'c.split':'c.two'),cx,300,THEME.ink,13); }
  else if(md==='bud'){ const g=clamp(ph*1.5,0,1); c.fillStyle='#ffe0b2'; c.strokeStyle='#8d6e63'; c.lineWidth=2; c.beginPath(); c.ellipse(cx-40,cy,62,48,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(cx+30+40*g,cy-20*g,14+24*g,12+18*g,0,0,7); c.fill(); c.stroke(); if(g>0.8){ c.beginPath(); c.ellipse(cx+95,cy-60,10*(g-0.8)*5,8*(g-0.8)*5,0,0,7); c.fill(); c.stroke(); }
    label(c,tx('c.bud'),cx+80,cy+70,THEME.ink,13); }
  else if(md==='frag'){ const k=r.k, brk=clamp(ph*1.4,0,1), L=360/k; c.lineWidth=14; c.lineCap='round';
    for(let i=0;i<k;i++){ const x0=cx-180+i*L+(i-(k-1)/2)*brk*16, gr=1+0.2*brk; c.strokeStyle='#43a047'; c.beginPath(); c.moveTo(x0+4,cy); c.lineTo(x0+L*gr-12,cy); c.stroke();
      c.strokeStyle='#c5e1a5'; c.lineWidth=3; for(let s=x0+10;s<x0+L-14;s+=10){ c.beginPath(); c.moveTo(s,cy-5); c.lineTo(s+6,cy+5); c.stroke(); } c.lineWidth=14; }
    c.lineCap='butt'; label(c,tx('c.frag',{k:fmt(k)}),cx,300,THEME.ink,13); }
  else if(md==='spore'){ c.fillStyle='#d7a86e'; rr(c,cx-150,cy+30,300,90,22); c.fill(); c.strokeStyle='#eeeeee'; c.lineWidth=1.5;
    for(let i=0;i<5;i++){ const x=cx-100+i*50; c.beginPath(); c.moveTo(x,cy+34); c.lineTo(x+Math.sin(i)*8,cy-30); c.stroke(); c.fillStyle='#424242'; c.beginPath(); c.arc(x+Math.sin(i)*8,cy-36,9,0,7); c.fill(); }
    c.fillStyle='#616161'; for(let j=0;j<24;j++){ const a=j*0.7, f=(ph+j/24)%1; c.beginPath(); c.arc(cx-100+(j%5)*50+Math.cos(a)*f*90,cy-36-f*90+Math.sin(a)*20,2.5,0,7); c.fill(); }
    label(c,tx('c.spore'),cx,300,THEME.ink,13); }
  else if(md==='veg'){ if(id==='bryophyllum'){ c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(cx,cy,150,60,0,0,7); c.fill(); c.strokeStyle='#2e7d32'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-150,cy); c.lineTo(cx+150,cy); c.stroke();
      for(let i=0;i<r.k;i++){ const a=Math.PI*(0.1+0.8*i/Math.max(1,r.k-1)), x=cx-150*Math.cos(a), y=cy-60*Math.sin(a), g=clamp(ph*2-i*0.15,0,1); c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-16*g); c.stroke(); c.fillStyle='#9ccc65'; c.beginPath(); c.ellipse(x-5,y-16*g,6*g,3*g,0.5,0,7); c.ellipse(x+5,y-16*g,6*g,3*g,-0.5,0,7); c.fill(); } }
    else { c.fillStyle='#c8a165'; c.beginPath(); c.ellipse(cx,cy+20,130,75,0,0,7); c.fill();
      for(let i=0;i<r.k;i++){ const a=i/r.k*2*Math.PI, x=cx+100*Math.cos(a), y=cy+20+55*Math.sin(a), g=clamp(ph*2-i*0.1,0,1); c.fillStyle='#6d4c41'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); c.strokeStyle='#7cb342'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*24*g,y+Math.sin(a)*24*g-10*g); c.stroke(); } }
    label(c,tx(id==='bryophyllum'?'c.leaf':'c.eyes',{k:fmt(r.k)}),cx,312,THEME.ink,13); }
  else { const k=r.k, cut=clamp(ph*1.5,0,1), L=300/k; for(let i=0;i<k;i++){ const x0=cx-150+i*L+(i-(k-1)/2)*cut*18; c.fillStyle='#bcaaa4'; c.beginPath(); c.ellipse(x0+L/2,cy,L/2-4,26,0,0,7); c.fill();
      if(cut>0.6){ c.fillStyle='#795548'; c.beginPath(); c.arc(x0+L/2-6,cy-8,3,0,7); c.arc(x0+L/2+6,cy-8,3,0,7); c.fill(); } }
    label(c,tx('c.regen',{k:fmt(k)}),cx,300,THEME.ink,13); }
  c.restore();
  // ---- right: the family tree, round by round
  c.fillStyle=THEME.panel; rr(c,470,10,480,520,14); c.fill(); label(c,tx('c.tree'),710,34,THEME.ink,14);
  const rows=Math.min(r.n,4), show=fin?rows:Math.min(rows,Math.floor((t%(rows*0.8+2))/0.8));
  for(let g=0;g<=rows;g++){ const cnt=Math.pow(r.k,g), draw=Math.min(cnt,40), y=74+g*92, on=g<=show;
    c.globalAlpha=on?1:0.15; for(let i=0;i<draw;i++){ const x=500+(draw>1?i*(400/(draw-1)):200), hue=r.sex&&g>0?HUE(g*97+i):120;
      c.fillStyle=`hsl(${hue},55%,55%)`; c.beginPath(); c.arc(x,y,draw>20?6:10,0,7); c.fill(); }
    c.globalAlpha=1; c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.fillText(fmt(cnt)+(cnt>draw?' …':''),940,y-14); c.textAlign='left'; c.fillText(tx('c.round',{g:fmt(g)}),484,y-14,140); }
  readout(c,[`N = ${fmt(r.k)}^${fmt(r.n)} = ${fmt(r.N)}`],560,470);
  // ---- bottom left: clones or variation
  c.fillStyle=THEME.panel; rr(c,10,350,450,180,14); c.fill(); label(c,tx(r.sex?'c.sex':'c.clone'),235,374,r.sex?THEME.fric:THEME.good,15);
  for(let i=0;i<8;i++){ const x=50+i*52, hue=r.sex?HUE(i+3):120; c.fillStyle=`hsl(${hue},55%,55%)`; c.beginPath(); c.arc(x,430,18,0,7); c.fill();
    c.fillStyle='#fff'; c.font='800 12px '+CF; c.textAlign='center'; c.fillText('🧬',x,435); }
  c.fillStyle=THEME.ink; c.font='600 13px '+CF; c.textAlign='center'; c.fillText(tx(r.sex?'c.sexw':'c.clonew'),235,490,430);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{m:tx('m.'+mid(p)),k:fmt(r.k),n:fmt(r.n)}),steps:[`N = k^n = ${fmt(r.k)}^${fmt(r.n)}`,`= ${fmt(r.N)}`],ans:tx('a1',{N:fmt(r.N)})};
  const g=pick([20,30,60]), h=pick([2,3,4]), dv=h*60/g;
  const q2={q:tx('q2',{g,h}),steps:[tx('s2a',{h,g,d:dv}),`2^${dv} = ${fmt(Math.pow(2,dv))}`],ans:tx('a2',{N:fmt(Math.pow(2,dv))})};
  const pt=rint(4,12), e=rint(3,6);
  const q3={q:tx('q3',{p:pt,e}),steps:[tx('s3a'),`${pt} × ${e} = ${pt*e}`],ans:tx('a3',{n:pt*e})};
  const o=pick(['amo','yea','hyd','spi','rhi','pla','pot','bry','plm']), ME={amo:'fis',yea:'bud',hyd:'bud',spi:'frag',rhi:'spore',pla:'regen',pot:'veg',bry:'veg',plm:'fis'}[o];
  const q4={q:tx('q4',{o:tx('o.'+o)}),steps:[tx('h.'+o),tx('s4b')],ans:tx('m.'+ME)};
  const q5={q:tx('q5'),steps:[tx('s5a'),tx('s5b')],ans:tx('a5')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), O=x.KW.meth||{};
  let best=null, at=1e9; Object.entries(O).forEach(([k,l])=>l.forEach(w=>{ const i=q.indexOf(w); if(i>=0&&i<at){ at=i; best=k; } }));
  const e=M.find(m=>MID[m]===best); if(e) setP('m',e,tx('p.m')+' = '+tx('m.'+best));
  if(x.has(q,x.KW.sexw)) setP('sx',SX[1],tx('c.sex'));
  nums.forEach(n=>{ if(n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().split(/[,;]/)[0].slice(0,16);
    if(x.has(a,x.KW.rounds)){ setP('n',n.v); n.kind='used'; } else if(x.has(a,x.KW.pieces)){ setP('k',n.v); n.kind='used'; } }); },
tests:[
  ["en","amoeba binary fission under the microscope: 5 divisions","amoeba",{"m":"➗","k":2,"n":5,"sx":"🧬 ="}],
  ["en","yeast budding in bread dough, 7 generations","yeast",{"m":"🫧","k":2,"n":7,"sx":"🧬 ="}],
  ["en","spirogyra fragmentation: each filament breaks into 3 pieces, 4 generations","spirogyra",{"m":"✂️","k":3,"n":4,"sx":"🧬 ="}],
  ["en","bread mould spores, asexual reproduction","mould",{"m":"🍄","k":8,"n":3,"sx":"🧬 ="}],
  ["en","vegetative propagation: potato with 6 eyes","potato",{"m":"🌿","k":6,"n":2,"sx":"🧬 ="}],
  ["en","bryophyllum leaf buds: vegetative propagation","bryophyllum",{"m":"🌿","k":6,"n":2,"sx":"🧬 ="}],
  ["en","planaria regeneration: cut into 4 pieces","planaria",{"m":"🪱","k":4,"n":2,"sx":"🧬 ="}],
  ["en","asexual vs sexual reproduction: amoeba fission compared with variation","amoeba",{"m":"➗","k":2,"n":5,"sx":"🧬 ≠"}],
  ["es","fisión binaria de la ameba, 6 divisiones","amoeba",{"m":"➗","k":2,"n":6,"sx":"🧬 ="}],
  ["es","reproducción asexual: gemación de la levadura","yeast",{"m":"🫧","k":2,"n":6,"sx":"🧬 ="}],
  ["hi","अमीबा में द्विखंडन, 4 बार","amoeba",{"m":"➗","k":2,"n":4,"sx":"🧬 ="}],
  ["hi","कायिक प्रवर्धन: आलू की आँखें","potato",{"m":"🌿","k":5,"n":2,"sx":"🧬 ="}],
  ["te","ఈస్ట్ మొగ్గతొడగడం, అలైంగిక ప్రత్యుత్పత్తి","yeast",{"m":"🫧","k":2,"n":6,"sx":"🧬 ="}],
  ["te","రొట్టె బూజు సిద్ధబీజాలు","mould",{"m":"🍄","k":8,"n":3,"sx":"🧬 ="}],
  ["ta","ஸ்பைரோகைரா துண்டாதல், பாலிலா இனப்பெருக்கம்","spirogyra",{"m":"✂️","k":3,"n":4,"sx":"🧬 ="}],
  ["ta","பிளனேரியா மீளுருவாக்கம்","planaria",{"m":"🪱","k":4,"n":2,"sx":"🧬 ="}],
  ["kn","ಬ್ರಯೋಫಿಲಮ್ ಎಲೆ ಮೊಗ್ಗುಗಳು: ಸಸ್ಯಕ ಸಂತಾನೋತ್ಪತ್ತಿ","bryophyllum",{"m":"🌿","k":6,"n":2,"sx":"🧬 ="}],
  ["kn","ಅಮೀಬಾದಲ್ಲಿ ದ್ವಿವಿದಳನ, ಅಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿ","amoeba",{"m":"➗","k":2,"n":5,"sx":"🧬 ="}]
],
i18n:{
 en:{
  "sw.e.amoeba":"In the lab, one Amoeba (a living thing made of just one cell) splits into {k}.","sw.e.yeast1":"In bread dough, each yeast cell grows a bud that breaks off, so 1 becomes {k}.","sw.e.yeast":"In bread dough, each yeast cell grows {b} buds that break off, so 1 becomes {k}.","sw.e.spirogyra":"In a pond, a thread of green Spirogyra breaks into {k} pieces, and each piece grows.","sw.e.mould":"On old bread, a mould bursts out spores (tiny seeds of fungus); each one makes {k} new moulds.","sw.e.potato":"A potato has {k} eyes (buds); each grows into a new plant.","sw.e.bryophyllum":"A Bryophyllum leaf grows {k} little plants along its edge.","sw.e.planaria":"A Planaria flatworm cut into {k} pieces regrows {k} whole worms.","sw.g.fis":"One cell splits into {k}.","sw.g.bud":"Each parent grows buds that break off: 1 becomes {k}.","sw.g.frag":"Each parent breaks into {k} pieces that all grow.","sw.g.spore":"Each parent makes spores that grow into {k} new ones.","sw.g.veg":"Each plant grows {k} new plants from its stem, root or leaf.","sw.g.regen":"Each one, cut into {k} pieces, regrows {k} whole animals.","sw.asex":"This is <b>asexual reproduction</b> (here, {m}): one parent makes new living things on its own, with no partner.","sw.each":"Each round, every one makes {k}: {seq}.","sw.eachMore":"Each round, every one makes {k}: {seq} → …","sw.after1":"After {n} round: {e} = <b>{N}</b>.","sw.after":"After {n} rounds: {e} = <b>{N}</b>.","sw.mult":"{n} {k}s multiplied together","sw.fast":"Numbers grow very fast.","sw.sex":"Compare: with <b>sexual</b> reproduction, two parents each give half their DNA (the body's instructions), so every baby is a little different.","sw.clone":"All of them are <b>clones</b>: exact copies with the same DNA (the body's instructions) as the parent, so they all look alike.","sw.try":"Try it: raise the rounds slider and watch the family tree grow.",
  "name":"Asexual Reproduction: Fission, Budding, Spores & Cuttings","fsub":"one parent makes copies of itself: N = kⁿ after n rounds",
  "idea":"In asexual reproduction one parent makes new individuals without gametes: by splitting (fission), budding, breaking into pieces (fragmentation, regeneration), spores, or plant parts (vegetative propagation). The young are copies (clones) of the parent, so numbers grow fast but variation is small.",
  "p.m":"method","p.k":"new ones from each parent per round (k)","p.n":"rounds (n)","p.sx":"compare",
  "ex.amoeba":"🔬 Lab: Amoeba splits in two","ex.yeast":"🍞 Kitchen: yeast buds in dough","ex.spirogyra":"🟢 Pond: Spirogyra breaks into pieces","ex.mould":"🍞 Home: mould spores on old bread","ex.potato":"🥔 Farm: potato eyes sprout","ex.bryophyllum":"🌿 Garden: Bryophyllum leaf buds","ex.planaria":"🪱 Lab: Planaria regrows",
  "m.fis":"binary fission","m.bud":"budding","m.frag":"fragmentation","m.spore":"spore formation","m.veg":"vegetative propagation","m.regen":"regeneration",
  "v.N":"individuals after n rounds","v.kind":"offspring",
  "c.clone":"asexual: identical copies (clones)","c.sex":"sexual: two parents, variation","c.clonew":"same DNA as the parent (rare copying errors)","c.sexw":"half the DNA from each parent: each one differs",
  "c.split":"the cell copies its DNA and pinches in two","c.two":"two daughter cells","c.bud":"a bud grows and breaks off","c.frag":"breaks into {k} pieces; each grows",
  "c.spore":"sporangium bursts: spores fly","c.eyes":"{k} eyes → {k} new plants","c.leaf":"{k} buds on the leaf edge","c.regen":"cut into {k}: each regrows the rest","c.tree":"family tree","c.round":"round {g}",
  "t1":"By {m}, each parent makes {k} new ones per round; after {n} rounds there are {k}ⁿ = {N}.",
  "t2a":"All of them are copies (clones) of one parent: the same DNA, except for rare small copying errors. That is why asexual offspring look alike.",
  "t2s":"With sexual reproduction each offspring gets half its DNA from each of two parents, so every one is a little different: much more variation.",
  "t3.fis":"Binary fission: the cell copies its DNA and splits into two (Amoeba, bacteria). Plasmodium splits into many cells at once (multiple fission).",
  "t3.bud":"Budding: a small outgrowth (bud) grows on the parent and breaks off as a new individual (yeast, Hydra).",
  "t3.frag":"Fragmentation: the body breaks into pieces and each piece grows into a new organism (Spirogyra).",
  "t3.spore":"Spore formation: tiny spores with a tough coat form in a sporangium, drift in the air and grow on moist food (bread mould, Rhizopus).",
  "t3.veg":"Vegetative propagation: new plants grow from roots, stems or leaves: potato eyes, Bryophyllum leaf buds, rose cuttings, sugarcane stems. Tissue culture grows many plants from a few cells.",
  "t3.regen":"Regeneration: if Planaria is cut into pieces, each piece regrows the missing parts, because its cells can divide and become any part.",
  "t4.amoeba":"Ask: why can Amoeba double its numbers every day, but an elephant cannot?","t4.yeast":"Ask: why does dough with yeast rise faster in a warm kitchen?",
  "t4.spirogyra":"Ask: a pond turns green in a few days after rain. How does fragmentation help?","t4.mould":"Ask: why does bread go mouldy faster when it is moist and warm?",
  "t4.potato":"Farmers plant pieces of potato, each with an eye: every new plant is a copy of a good parent.","t4.bryophyllum":"Ask: how can one leaf on wet soil give many new plants?",
  "t4.planaria":"Ask: if regeneration is so useful, why can't humans regrow an arm?",
  "t5":"Why reproduce? Reproduction keeps a species going. Asexual reproduction is fast and needs only one parent; sexual reproduction makes variation that helps a species survive when the environment changes.",
  "t6":"Farmers use asexual copies: once a plant with good traits is selected (sweet mango, disease-free banana), grafting, cuttings or tissue culture make exact copies. Choosing the best parents over many generations is artificial selection.",
  "t7":"The risk of clones: a disease that attacks one plant can attack them all. Variation from sexual reproduction protects a population.",
  "q1":"On the board: by {m}, each parent makes {k} new individuals per round. Starting from one, how many after {n} rounds?","a1":"{N} individuals",
  "q2":"A bacterium divides into two every {g} minutes. Starting with one, how many bacteria after {h} hours?",
  "s2a":"Divisions: {h} × 60 ÷ {g} = {d}","a2":"{N} bacteria",
  "q3":"A farmer cuts {p} potatoes so that every piece has one eye. Each potato has {e} eyes. How many new plants can grow?",
  "s3a":"Each eye grows into one new plant","a3":"{n} plants, all copies of the parent potatoes",
  "q4":"How does {o} reproduce asexually?",
  "o.amo":"Amoeba","o.yea":"yeast","o.hyd":"Hydra","o.spi":"Spirogyra","o.rhi":"bread mould (Rhizopus)","o.pla":"Planaria","o.pot":"potato","o.bry":"Bryophyllum","o.plm":"Plasmodium (malaria parasite)",
  "h.amo":"The single cell splits into two","h.yea":"A small bud grows out and separates","h.hyd":"A bud grows on its body and drops off","h.spi":"The filament breaks into pieces","h.rhi":"Spores released from sporangia grow on moist food",
  "h.pla":"Each cut piece regrows the missing parts","h.pot":"Buds in the eyes grow into new plants","h.bry":"Buds on the leaf edge grow into new plants","h.plm":"One cell splits into many at once",
  "s4b":"Name the method",
  "q5":"Which gives more variation, asexual or sexual reproduction, and why does variation matter?",
  "s5a":"Asexual: one parent, copies of the same DNA","s5b":"Sexual: DNA from two parents is mixed, so each offspring differs",
  "a5":"sexual reproduction; variation helps some individuals survive changes"
 },
 es:{
  "sw.e.amoeba":"En el laboratorio, una ameba (un ser vivo formado por una sola célula) se divide en {k}.","sw.e.yeast1":"En la masa del pan, cada célula de levadura forma una yema que se separa, así que 1 se convierte en {k}.","sw.e.yeast":"En la masa del pan, cada célula de levadura forma {b} yemas que se separan, así que 1 se convierte en {k}.","sw.e.spirogyra":"En un estanque, un filamento verde de Spirogyra se rompe en {k} trozos y cada trozo crece.","sw.e.mould":"Sobre pan viejo, un moho suelta esporas (semillitas de hongo); cada una forma {k} mohos nuevos.","sw.e.potato":"Una papa tiene {k} ojos (yemas); cada uno crece hasta ser una planta nueva.","sw.e.bryophyllum":"Una hoja de Bryophyllum forma {k} plantitas a lo largo de su borde.","sw.e.planaria":"Una planaria (un gusano plano) cortada en {k} trozos se regenera en {k} gusanos enteros.","sw.g.fis":"Una célula se divide en {k}.","sw.g.bud":"Cada progenitor forma yemas que se separan: 1 se convierte en {k}.","sw.g.frag":"Cada progenitor se rompe en {k} trozos que crecen todos.","sw.g.spore":"Cada progenitor forma esporas que crecen hasta dar {k} nuevos.","sw.g.veg":"Cada planta forma {k} plantas nuevas a partir de su tallo, raíz u hoja.","sw.g.regen":"Cada uno, cortado en {k} trozos, se regenera en {k} animales enteros.","sw.asex":"Esto es <b>reproducción asexual</b> (aquí, {m}): un solo progenitor forma seres vivos nuevos por sí mismo, sin pareja.","sw.each":"En cada ronda, cada uno da {k}: {seq}.","sw.eachMore":"En cada ronda, cada uno da {k}: {seq} → …","sw.after1":"Después de {n} ronda: {e} = <b>{N}</b>.","sw.after":"Después de {n} rondas: {e} = <b>{N}</b>.","sw.mult":"{k} multiplicado por sí mismo {n} veces","sw.fast":"Los números crecen muy rápido.","sw.sex":"Compara: en la reproducción <b>sexual</b>, cada uno de los dos progenitores da la mitad de su ADN (las instrucciones del cuerpo), así que cada cría es un poco distinta.","sw.clone":"Todos son <b>clones</b>: copias exactas con el mismo ADN (las instrucciones del cuerpo) que el progenitor, así que todos se parecen.","sw.try":"Pruébalo: sube el control de rondas y mira cómo crece el árbol familiar.",
  "name":"Reproducción asexual: fisión, gemación, esporas y esquejes","fsub":"un progenitor hace copias de sí mismo: N = kⁿ tras n rondas",
  "idea":"En la reproducción asexual un solo progenitor produce nuevos individuos sin gametos: dividiéndose (fisión), por gemación, rompiéndose en trozos (fragmentación, regeneración), por esporas o por partes de la planta (propagación vegetativa). Las crías son copias (clones), así que el número crece rápido pero hay poca variación.",
  "p.m":"método","p.k":"nuevos por progenitor en cada ronda (k)","p.n":"rondas (n)","p.sx":"comparar",
  "ex.amoeba":"🔬 Laboratorio: la ameba se divide en dos","ex.yeast":"🍞 Cocina: la levadura gema en la masa","ex.spirogyra":"🟢 Estanque: Spirogyra se rompe en trozos","ex.mould":"🍞 Casa: esporas de moho en pan viejo","ex.potato":"🥔 Granja: brotan los ojos de la papa","ex.bryophyllum":"🌿 Jardín: yemas en la hoja de Bryophyllum","ex.planaria":"🪱 Laboratorio: la planaria se regenera",
  "m.fis":"fisión binaria","m.bud":"gemación","m.frag":"fragmentación","m.spore":"formación de esporas","m.veg":"propagación vegetativa","m.regen":"regeneración",
  "v.N":"individuos tras n rondas","v.kind":"descendencia",
  "c.clone":"asexual: copias idénticas (clones)","c.sex":"sexual: dos progenitores, variación","c.clonew":"mismo ADN que el progenitor (errores de copia raros)","c.sexw":"la mitad del ADN de cada progenitor: cada uno es distinto",
  "c.split":"la célula copia su ADN y se estrangula en dos","c.two":"dos células hijas","c.bud":"crece una yema y se separa","c.frag":"se rompe en {k} trozos; cada uno crece",
  "c.spore":"estalla el esporangio: vuelan esporas","c.eyes":"{k} ojos → {k} plantas nuevas","c.leaf":"{k} yemas en el borde de la hoja","c.regen":"cortada en {k}: cada trozo regenera el resto","c.tree":"árbol familiar","c.round":"ronda {g}",
  "t1":"Por {m}, cada progenitor produce {k} nuevos por ronda; tras {n} rondas hay {k}ⁿ = {N}.",
  "t2a":"Todos son copias (clones) de un solo progenitor: el mismo ADN, salvo pequeños errores de copia raros. Por eso las crías asexuales se parecen.",
  "t2s":"En la reproducción sexual cada cría recibe la mitad de su ADN de cada uno de dos progenitores, así que cada una es algo distinta: mucha más variación.",
  "t3.fis":"Fisión binaria: la célula copia su ADN y se divide en dos (ameba, bacterias). Plasmodium se divide en muchas células a la vez (fisión múltiple).",
  "t3.bud":"Gemación: una pequeña protuberancia (yema) crece en el progenitor y se separa como nuevo individuo (levadura, hidra).",
  "t3.frag":"Fragmentación: el cuerpo se rompe en trozos y cada trozo crece hasta ser un organismo nuevo (Spirogyra).",
  "t3.spore":"Formación de esporas: esporas diminutas con cubierta resistente se forman en un esporangio, viajan por el aire y crecen en alimentos húmedos (moho del pan, Rhizopus).",
  "t3.veg":"Propagación vegetativa: nuevas plantas crecen de raíces, tallos u hojas: ojos de la papa, yemas de Bryophyllum, esquejes de rosal, tallos de caña. El cultivo de tejidos produce muchas plantas a partir de pocas células.",
  "t3.regen":"Regeneración: si se corta una planaria en trozos, cada trozo regenera las partes que faltan, porque sus células pueden dividirse y formar cualquier parte.",
  "t4.amoeba":"Pregunta: ¿por qué una ameba puede duplicar su número cada día y un elefante no?","t4.yeast":"Pregunta: ¿por qué la masa con levadura sube más rápido en una cocina cálida?",
  "t4.spirogyra":"Pregunta: un estanque se pone verde pocos días después de llover. ¿Cómo ayuda la fragmentación?","t4.mould":"Pregunta: ¿por qué el pan se enmohece antes si está húmedo y templado?",
  "t4.potato":"Los agricultores plantan trozos de papa, cada uno con un ojo: cada planta nueva es una copia de un buen progenitor.","t4.bryophyllum":"Pregunta: ¿cómo puede una sola hoja sobre tierra húmeda dar muchas plantas nuevas?",
  "t4.planaria":"Pregunta: si la regeneración es tan útil, ¿por qué los humanos no podemos regenerar un brazo?",
  "t5":"¿Para qué reproducirse? La reproducción mantiene viva una especie. La asexual es rápida y necesita un solo progenitor; la sexual produce variación que ayuda a sobrevivir cuando cambia el ambiente.",
  "t6":"Los agricultores usan copias asexuales: tras elegir una planta con buenos rasgos (mango dulce, plátano sin enfermedades), el injerto, los esquejes o el cultivo de tejidos hacen copias exactas. Elegir los mejores progenitores durante muchas generaciones es selección artificial.",
  "t7":"El riesgo de los clones: una enfermedad que ataca a una planta puede atacarlas a todas. La variación de la reproducción sexual protege a la población.",
  "q1":"En la pizarra: por {m}, cada progenitor produce {k} individuos nuevos por ronda. Empezando con uno, ¿cuántos hay tras {n} rondas?","a1":"{N} individuos",
  "q2":"Una bacteria se divide en dos cada {g} minutos. Empezando con una, ¿cuántas bacterias hay tras {h} horas?",
  "s2a":"Divisiones: {h} × 60 ÷ {g} = {d}","a2":"{N} bacterias",
  "q3":"Un agricultor corta {p} papas de modo que cada trozo tenga un ojo. Cada papa tiene {e} ojos. ¿Cuántas plantas nuevas pueden crecer?",
  "s3a":"Cada ojo da una planta nueva","a3":"{n} plantas, todas copias de las papas progenitoras",
  "q4":"¿Cómo se reproduce asexualmente {o}?",
  "o.amo":"la ameba","o.yea":"la levadura","o.hyd":"la hidra","o.spi":"Spirogyra","o.rhi":"el moho del pan (Rhizopus)","o.pla":"la planaria","o.pot":"la papa","o.bry":"Bryophyllum","o.plm":"Plasmodium (parásito de la malaria)",
  "h.amo":"La célula única se divide en dos","h.yea":"Crece una pequeña yema que se separa","h.hyd":"Le crece una yema en el cuerpo que se desprende","h.spi":"El filamento se rompe en trozos","h.rhi":"Las esporas liberadas de los esporangios crecen en alimentos húmedos",
  "h.pla":"Cada trozo cortado regenera las partes que faltan","h.pot":"Las yemas de los ojos dan plantas nuevas","h.bry":"Las yemas del borde de la hoja dan plantas nuevas","h.plm":"Una célula se divide en muchas a la vez",
  "s4b":"Nombra el método",
  "q5":"¿Qué produce más variación, la reproducción asexual o la sexual, y por qué importa la variación?",
  "s5a":"Asexual: un progenitor, copias del mismo ADN","s5b":"Sexual: se mezcla el ADN de dos progenitores, así que cada cría es distinta",
  "a5":"la reproducción sexual; la variación ayuda a que algunos sobrevivan a los cambios"
 },
 hi:{
  "sw.e.amoeba":"प्रयोगशाला में एक अमीबा (केवल एक कोशिका से बना जीव) {k} में बँट जाता है।","sw.e.yeast1":"ब्रेड के आटे में हर यीस्ट कोशिका पर एक कलिका उगती है जो टूटकर अलग हो जाती है, इसलिए 1 से {k} बन जाते हैं।","sw.e.yeast":"ब्रेड के आटे में हर यीस्ट कोशिका पर {b} कलिकाएँ उगती हैं जो टूटकर अलग हो जाती हैं, इसलिए 1 से {k} बन जाते हैं।","sw.e.spirogyra":"तालाब में हरे स्पाइरोगाइरा का एक धागा {k} टुकड़ों में टूटता है, और हर टुकड़ा बढ़ता है।","sw.e.mould":"पुरानी ब्रेड पर फफूँद बीजाणु (कवक के बहुत छोटे बीज) छोड़ती है; हर एक से {k} नई फफूँद बनती हैं।","sw.e.potato":"एक आलू में {k} आँखें (कलिकाएँ) हैं; हर एक से नया पौधा उगता है।","sw.e.bryophyllum":"ब्रायोफ़िलम की पत्ती के किनारे पर {k} छोटे पौधे उगते हैं।","sw.e.planaria":"प्लेनेरिया चपटे कृमि को {k} टुकड़ों में काटने पर {k} पूरे कृमि फिर से बन जाते हैं।","sw.g.fis":"एक कोशिका {k} में बँट जाती है।","sw.g.bud":"हर जनक पर कलिकाएँ उगती हैं जो टूटकर अलग होती हैं: 1 से {k} बन जाते हैं।","sw.g.frag":"हर जनक {k} टुकड़ों में टूटता है और सभी टुकड़े बढ़ते हैं।","sw.g.spore":"हर जनक बीजाणु बनाता है जिनसे {k} नए जीव उगते हैं।","sw.g.veg":"हर पौधा अपने तने, जड़ या पत्ती से {k} नए पौधे उगाता है।","sw.g.regen":"हर जीव को {k} टुकड़ों में काटने पर {k} पूरे जीव फिर से बन जाते हैं।","sw.asex":"यह <b>अलैंगिक जनन</b> है (यहाँ, {m}): एक ही जनक बिना किसी साथी के अपने आप नए जीव बनाता है।","sw.each":"हर चक्र में हर एक से {k} बनते हैं: {seq}।","sw.eachMore":"हर चक्र में हर एक से {k} बनते हैं: {seq} → …","sw.after1":"{n} चक्र के बाद: {e} = <b>{N}</b>।","sw.after":"{n} चक्रों के बाद: {e} = <b>{N}</b>।","sw.mult":"{k} × … × {k} ({n} बार)","sw.fast":"संख्याएँ बहुत तेज़ी से बढ़ती हैं।","sw.sex":"तुलना कीजिए: <b>लैंगिक</b> जनन में दो जनक अपने डीएनए (शरीर के निर्देश) का आधा-आधा भाग देते हैं, इसलिए हर संतान थोड़ी अलग होती है।","sw.clone":"ये सभी <b>क्लोन</b> हैं: जनक जैसे ही डीएनए (शरीर के निर्देश) वाली हूबहू प्रतियाँ, इसलिए सब एक जैसे दिखते हैं।","sw.try":"करके देखिए: चक्र वाला स्लाइडर बढ़ाइए और वंश-वृक्ष को बढ़ते देखिए।",
  "name":"अलैंगिक जनन: विखंडन, मुकुलन, बीजाणु और कलम","fsub":"एक जनक अपनी प्रतियाँ बनाता है: n चक्रों के बाद N = kⁿ",
  "idea":"अलैंगिक जनन में एक ही जनक युग्मकों के बिना नए जीव बनाता है: बँटकर (विखंडन), मुकुलन से, टुकड़ों में टूटकर (खंडन, पुनरुद्भवन), बीजाणुओं से, या पौधे के भागों से (कायिक प्रवर्धन)। संतानें जनक की प्रतियाँ (क्लोन) होती हैं, इसलिए संख्या तेज़ी से बढ़ती है पर विभिन्नता कम होती है।",
  "p.m":"विधि","p.k":"हर चक्र में प्रति जनक नए जीव (k)","p.n":"चक्र (n)","p.sx":"तुलना",
  "ex.amoeba":"🔬 प्रयोगशाला: अमीबा दो में बँटता है","ex.yeast":"🍞 रसोई: आटे में यीस्ट का मुकुलन","ex.spirogyra":"🟢 तालाब: स्पाइरोगाइरा टुकड़ों में टूटता है","ex.mould":"🍞 घर: पुरानी ब्रेड पर फफूँद के बीजाणु","ex.potato":"🥔 खेत: आलू की आँखें अंकुरित","ex.bryophyllum":"🌿 बगीचा: ब्रायोफ़िलम की पत्ती की कलिकाएँ","ex.planaria":"🪱 प्रयोगशाला: प्लेनेरिया फिर से बनता है",
  "m.fis":"द्विखंडन","m.bud":"मुकुलन","m.frag":"खंडन","m.spore":"बीजाणु निर्माण","m.veg":"कायिक प्रवर्धन","m.regen":"पुनरुद्भवन",
  "v.N":"n चक्रों के बाद जीव","v.kind":"संतान",
  "c.clone":"अलैंगिक: एक जैसी प्रतियाँ (क्लोन)","c.sex":"लैंगिक: दो जनक, विभिन्नता","c.clonew":"जनक जैसा ही डीएनए (कभी-कभी प्रतिलिपि त्रुटि)","c.sexw":"हर जनक से आधा डीएनए: हर संतान अलग",
  "c.split":"कोशिका डीएनए की प्रति बनाकर दो में बँटती है","c.two":"दो संतति कोशिकाएँ","c.bud":"मुकुल बढ़कर अलग होती है","c.frag":"{k} टुकड़ों में टूटता है; हर टुकड़ा बढ़ता है",
  "c.spore":"बीजाणुधानी फटती है: बीजाणु उड़ते हैं","c.eyes":"{k} आँखें → {k} नए पौधे","c.leaf":"पत्ती के किनारे {k} कलिकाएँ","c.regen":"{k} टुकड़े: हर टुकड़ा शेष भाग बनाता है","c.tree":"वंश वृक्ष","c.round":"चक्र {g}",
  "t1":"{m} से हर जनक प्रति चक्र {k} नए जीव बनाता है; {n} चक्रों के बाद {k}ⁿ = {N} जीव होते हैं।",
  "t2a":"ये सभी एक ही जनक की प्रतियाँ (क्लोन) हैं: एक जैसा डीएनए, कभी-कभी की छोटी प्रतिलिपि त्रुटियों को छोड़कर। इसीलिए अलैंगिक संतानें एक जैसी दिखती हैं।",
  "t2s":"लैंगिक जनन में हर संतान को दो जनकों में से हर एक से आधा डीएनए मिलता है, इसलिए हर संतान थोड़ी अलग होती है: कहीं अधिक विभिन्नता।",
  "t3.fis":"द्विखंडन: कोशिका अपने डीएनए की प्रति बनाकर दो में बँट जाती है (अमीबा, जीवाणु)। प्लाज़्मोडियम एक साथ कई कोशिकाओं में बँटता है (बहुखंडन)।",
  "t3.bud":"मुकुलन: जनक पर एक छोटा उभार (मुकुल) बढ़ता है और नए जीव के रूप में अलग हो जाता है (यीस्ट, हाइड्रा)।",
  "t3.frag":"खंडन: शरीर टुकड़ों में टूटता है और हर टुकड़ा नए जीव में विकसित होता है (स्पाइरोगाइरा)।",
  "t3.spore":"बीजाणु निर्माण: बीजाणुधानी में मोटे आवरण वाले छोटे बीजाणु बनते हैं, हवा में उड़ते हैं और नम भोजन पर उगते हैं (ब्रेड की फफूँद, राइज़ोपस)।",
  "t3.veg":"कायिक प्रवर्धन: जड़, तने या पत्ती से नए पौधे: आलू की आँखें, ब्रायोफ़िलम की पत्ती की कलिकाएँ, गुलाब की कलम, गन्ने का तना। ऊतक संवर्धन से कुछ कोशिकाओं से बहुत से पौधे उगाए जाते हैं।",
  "t3.regen":"पुनरुद्भवन: प्लेनेरिया को टुकड़ों में काटने पर हर टुकड़ा अपने खोए भाग फिर बना लेता है, क्योंकि उसकी कोशिकाएँ विभाजित होकर कोई भी भाग बना सकती हैं।",
  "t4.amoeba":"पूछिए: अमीबा रोज़ अपनी संख्या दोगुनी कर सकता है, हाथी क्यों नहीं?","t4.yeast":"पूछिए: गर्म रसोई में यीस्ट वाला आटा जल्दी क्यों फूलता है?",
  "t4.spirogyra":"पूछिए: बारिश के कुछ दिन बाद तालाब हरा क्यों हो जाता है? खंडन कैसे मदद करता है?","t4.mould":"पूछिए: नम और गर्म होने पर ब्रेड पर फफूँद जल्दी क्यों लगती है?",
  "t4.potato":"किसान आलू के ऐसे टुकड़े बोते हैं जिनमें एक आँख हो: हर नया पौधा अच्छे जनक की प्रति होता है।","t4.bryophyllum":"पूछिए: नम मिट्टी पर रखी एक पत्ती से कई नए पौधे कैसे बन सकते हैं?",
  "t4.planaria":"पूछिए: पुनरुद्भवन इतना उपयोगी है, तो मनुष्य हाथ फिर से क्यों नहीं उगा सकते?",
  "t5":"जनन क्यों? जनन से जाति बनी रहती है। अलैंगिक जनन तेज़ है और इसमें एक ही जनक चाहिए; लैंगिक जनन से विभिन्नता आती है जो पर्यावरण बदलने पर जीवित रहने में मदद करती है।",
  "t6":"किसान अलैंगिक प्रतियों का उपयोग करते हैं: अच्छे गुणों वाला पौधा (मीठा आम, रोगमुक्त केला) चुनने के बाद कलम, रोपण या ऊतक संवर्धन से उसकी हूबहू प्रतियाँ बनती हैं। कई पीढ़ियों तक सबसे अच्छे जनक चुनना कृत्रिम चयन है।",
  "t7":"क्लोन का जोखिम: जो रोग एक पौधे पर हमला करे, वह सब पर कर सकता है। लैंगिक जनन की विभिन्नता आबादी की रक्षा करती है।",
  "q1":"बोर्ड पर: {m} से हर जनक प्रति चक्र {k} नए जीव बनाता है। एक से शुरू करके {n} चक्रों के बाद कितने जीव होंगे?","a1":"{N} जीव",
  "q2":"एक जीवाणु हर {g} मिनट में दो में बँटता है। एक से शुरू करके {h} घंटे बाद कितने जीवाणु होंगे?",
  "s2a":"विभाजन: {h} × 60 ÷ {g} = {d}","a2":"{N} जीवाणु",
  "q3":"एक किसान {p} आलू ऐसे काटता है कि हर टुकड़े में एक आँख हो। हर आलू में {e} आँखें हैं। कितने नए पौधे उग सकते हैं?",
  "s3a":"हर आँख से एक नया पौधा उगता है","a3":"{n} पौधे, सभी जनक आलुओं की प्रतियाँ",
  "q4":"{o} अलैंगिक जनन कैसे करता है?",
  "o.amo":"अमीबा","o.yea":"यीस्ट","o.hyd":"हाइड्रा","o.spi":"स्पाइरोगाइरा","o.rhi":"ब्रेड की फफूँद (राइज़ोपस)","o.pla":"प्लेनेरिया","o.pot":"आलू","o.bry":"ब्रायोफ़िलम","o.plm":"प्लाज़्मोडियम (मलेरिया परजीवी)",
  "h.amo":"एक कोशिका दो में बँट जाती है","h.yea":"एक छोटी मुकुल बढ़कर अलग होती है","h.hyd":"शरीर पर मुकुल बढ़कर अलग हो जाती है","h.spi":"तंतु टुकड़ों में टूट जाता है","h.rhi":"बीजाणुधानी से निकले बीजाणु नम भोजन पर उगते हैं",
  "h.pla":"हर कटा टुकड़ा खोए भाग फिर बनाता है","h.pot":"आँखों की कलिकाएँ नए पौधे बनती हैं","h.bry":"पत्ती के किनारे की कलिकाएँ नए पौधे बनती हैं","h.plm":"एक कोशिका एक साथ कई में बँटती है",
  "s4b":"विधि का नाम बताओ",
  "q5":"किससे अधिक विभिन्नता आती है, अलैंगिक या लैंगिक जनन से, और विभिन्नता क्यों महत्वपूर्ण है?",
  "s5a":"अलैंगिक: एक जनक, एक जैसे डीएनए की प्रतियाँ","s5b":"लैंगिक: दो जनकों का डीएनए मिलता है, इसलिए हर संतान अलग",
  "a5":"लैंगिक जनन; विभिन्नता से कुछ जीव बदलावों में जीवित रह पाते हैं"
 },
 te:{
  "sw.e.amoeba":"ప్రయోగశాలలో ఒక అమీబా (ఒకే ఒక కణంతో ఉండే జీవి) విడిపోయి {k} అమీబాలు అవుతాయి.","sw.e.yeast1":"రొట్టె పిండిలో ప్రతి ఈస్ట్ కణానికి ఒక మొగ్గ పెరిగి విడిపోతుంది, కాబట్టి 1 నుంచి {k} అవుతాయి.","sw.e.yeast":"రొట్టె పిండిలో ప్రతి ఈస్ట్ కణానికి {b} మొగ్గలు పెరిగి విడిపోతాయి, కాబట్టి 1 నుంచి {k} అవుతాయి.","sw.e.spirogyra":"చెరువులో ఆకుపచ్చ స్పైరోగైరా దారం {k} ముక్కలవుతుంది, ప్రతి ముక్కా పెరుగుతుంది.","sw.e.mould":"పాత రొట్టెపై బూజు సిద్ధబీజాలను (శిలీంధ్రపు చిన్న విత్తనాలు) వెదజల్లుతుంది; ఒక్కొక్కటి {k} కొత్త బూజులను ఏర్పరుస్తుంది.","sw.e.potato":"ఒక బంగాళాదుంపకు {k} కళ్లు (మొగ్గలు) ఉన్నాయి; ప్రతిదీ కొత్త మొక్కగా పెరుగుతుంది.","sw.e.bryophyllum":"రణపాల (బ్రయోఫిల్లమ్) ఆకు అంచు వెంట {k} చిన్న మొక్కలు పెరుగుతాయి.","sw.e.planaria":"ప్లనేరియా బల్లపరుపు పురుగును {k} ముక్కలు చేస్తే, {k} పూర్తి పురుగులు మళ్లీ పెరుగుతాయి.","sw.g.fis":"ఒక కణం విడిపోయి {k} కణాలు అవుతాయి.","sw.g.bud":"ప్రతి జనకానికి మొగ్గలు పెరిగి విడిపోతాయి: 1 నుంచి {k} అవుతాయి.","sw.g.frag":"ప్రతి జనకం {k} ముక్కలవుతుంది, అన్ని ముక్కలూ పెరుగుతాయి.","sw.g.spore":"ప్రతి జనకం సిద్ధబీజాలను తయారు చేస్తుంది, అవి {k} కొత్త జీవులుగా పెరుగుతాయి.","sw.g.veg":"ప్రతి మొక్క తన కాండం, వేరు లేదా ఆకు నుంచి {k} కొత్త మొక్కలను పెంచుతుంది.","sw.g.regen":"ప్రతి జీవిని {k} ముక్కలు చేస్తే, {k} పూర్తి జంతువులు మళ్లీ పెరుగుతాయి.","sw.asex":"ఇది <b>అలైంగిక ప్రత్యుత్పత్తి</b> (ఇక్కడ, {m}): ఒకే జనకం తోడు లేకుండా తనంతట తానే కొత్త జీవులను తయారు చేస్తుంది.","sw.each":"ప్రతి దశలో ఒక్కొక్కటి {k} అవుతుంది: {seq}.","sw.eachMore":"ప్రతి దశలో ఒక్కొక్కటి {k} అవుతుంది: {seq} → …","sw.after1":"{n} దశ తర్వాత: {e} = <b>{N}</b>.","sw.after":"{n} దశల తర్వాత: {e} = <b>{N}</b>.","sw.mult":"{k} × … × {k} ({n} సార్లు)","sw.fast":"సంఖ్యలు చాలా వేగంగా పెరుగుతాయి.","sw.sex":"పోల్చండి: <b>లైంగిక</b> ప్రత్యుత్పత్తిలో ఇద్దరు జనకులు తమ డీఎన్ఏ (శరీరపు సూచనలు) లో సగం సగం ఇస్తారు, కాబట్టి ప్రతి పిల్ల కొంచెం వేరుగా ఉంటుంది.","sw.clone":"ఇవన్నీ <b>క్లోన్‌లు</b>: జనకం లాంటి డీఎన్ఏ (శరీరపు సూచనలు) తో ఉన్న సరిగ్గా అదే నకళ్లు, కాబట్టి అన్నీ ఒకేలా కనిపిస్తాయి.","sw.try":"ప్రయత్నించండి: దశల స్లైడర్‌ను పెంచి, వంశవృక్షం పెరగడం చూడండి.",
  "name":"అలైంగిక ప్రత్యుత్పత్తి: విచ్ఛిత్తి, మొగ్గతొడగడం, సిద్ధబీజాలు, కత్తిరింపులు","fsub":"ఒకే జనకం తన నకళ్లను చేస్తుంది: n దశల తర్వాత N = kⁿ",
  "idea":"అలైంగిక ప్రత్యుత్పత్తిలో ఒకే జనకం సంయోగబీజాలు లేకుండా కొత్త జీవులను చేస్తుంది: విడిపోవడం (విచ్ఛిత్తి), మొగ్గతొడగడం, ముక్కలవడం (ఖండీభవనం, పునరుత్పత్తి), సిద్ధబీజాలు, లేదా మొక్క భాగాలు (శాఖీయ వ్యాప్తి). పిల్లలు జనకానికి నకళ్లు (క్లోన్లు), కాబట్టి సంఖ్య వేగంగా పెరుగుతుంది కానీ వైవిధ్యం తక్కువ.",
  "p.m":"పద్ధతి","p.k":"ప్రతి దశలో ఒక్కో జనకం నుంచి కొత్తవి (k)","p.n":"దశలు (n)","p.sx":"పోలిక",
  "ex.amoeba":"🔬 ప్రయోగశాల: అమీబా రెండుగా విడిపోతుంది","ex.yeast":"🍞 వంటగది: పిండిలో ఈస్ట్ మొగ్గతొడుగుతుంది","ex.spirogyra":"🟢 చెరువు: స్పైరోగైరా ముక్కలవుతుంది","ex.mould":"🍞 ఇల్లు: పాత రొట్టెపై బూజు సిద్ధబీజాలు","ex.potato":"🥔 పొలం: బంగాళాదుంప కళ్లు మొలకెత్తుతాయి","ex.bryophyllum":"🌿 తోట: రణపాల ఆకు మొగ్గలు","ex.planaria":"🪱 ప్రయోగశాల: ప్లనేరియా మళ్లీ పెరుగుతుంది",
  "m.fis":"ద్విధావిచ్ఛిత్తి","m.bud":"మొగ్గతొడగడం","m.frag":"ఖండీభవనం","m.spore":"సిద్ధబీజాల ఏర్పాటు","m.veg":"శాఖీయ వ్యాప్తి","m.regen":"పునరుత్పత్తి",
  "v.N":"n దశల తర్వాత జీవులు","v.kind":"సంతానం",
  "c.clone":"అలైంగిక: ఒకేలాంటి నకళ్లు (క్లోన్లు)","c.sex":"లైంగిక: ఇద్దరు జనకులు, వైవిధ్యం","c.clonew":"జనకం లాంటి డీఎన్ఏ (అరుదుగా నకలు దోషాలు)","c.sexw":"ప్రతి జనకం నుంచి సగం డీఎన్ఏ: ప్రతి ఒక్కటీ వేరు",
  "c.split":"కణం డీఎన్ఏ నకలు చేసి రెండుగా చీలుతుంది","c.two":"రెండు పిల్ల కణాలు","c.bud":"మొగ్గ పెరిగి విడిపోతుంది","c.frag":"{k} ముక్కలవుతుంది; ప్రతి ముక్క పెరుగుతుంది",
  "c.spore":"సిద్ధబీజాశయం పగులుతుంది: సిద్ధబీజాలు ఎగురుతాయి","c.eyes":"{k} కళ్లు → {k} కొత్త మొక్కలు","c.leaf":"ఆకు అంచున {k} మొగ్గలు","c.regen":"{k} ముక్కలు: ప్రతి ముక్క మిగతాది పెంచుతుంది","c.tree":"వంశ వృక్షం","c.round":"దశ {g}",
  "t1":"{m} ద్వారా ప్రతి జనకం ఒక దశకు {k} కొత్తవి చేస్తుంది; {n} దశల తర్వాత {k}ⁿ = {N} ఉంటాయి.",
  "t2a":"ఇవన్నీ ఒకే జనకానికి నకళ్లు (క్లోన్లు): ఒకే డీఎన్ఏ, అరుదైన చిన్న నకలు దోషాలు తప్ప. అందుకే అలైంగిక సంతానం ఒకేలా కనిపిస్తుంది.",
  "t2s":"లైంగిక ప్రత్యుత్పత్తిలో ప్రతి సంతానం ఇద్దరు జనకుల్లో ఒక్కొక్కరి నుంచి సగం డీఎన్ఏ పొందుతుంది, కాబట్టి ప్రతి ఒక్కటీ కొంచెం వేరు: చాలా ఎక్కువ వైవిధ్యం.",
  "t3.fis":"ద్విధావిచ్ఛిత్తి: కణం తన డీఎన్ఏ నకలు చేసి రెండుగా విడిపోతుంది (అమీబా, బ్యాక్టీరియా). ప్లాస్మోడియం ఒకేసారి చాలా కణాలుగా విడిపోతుంది (బహుధావిచ్ఛిత్తి).",
  "t3.bud":"మొగ్గతొడగడం: జనకంపై చిన్న ఉబ్బు (మొగ్గ) పెరిగి కొత్త జీవిగా విడిపోతుంది (ఈస్ట్, హైడ్రా).",
  "t3.frag":"ఖండీభవనం: శరీరం ముక్కలై, ప్రతి ముక్క కొత్త జీవిగా పెరుగుతుంది (స్పైరోగైరా).",
  "t3.spore":"సిద్ధబీజాల ఏర్పాటు: సిద్ధబీజాశయంలో గట్టి పొర ఉన్న చిన్న సిద్ధబీజాలు ఏర్పడి, గాలిలో తేలి, తడి ఆహారంపై పెరుగుతాయి (రొట్టె బూజు, రైజోపస్).",
  "t3.veg":"శాఖీయ వ్యాప్తి: వేర్లు, కాండం లేదా ఆకుల నుంచి కొత్త మొక్కలు: బంగాళాదుంప కళ్లు, రణపాల ఆకు మొగ్గలు, గులాబీ కత్తిరింపులు, చెరకు కాండం. కణజాల వర్ధనంతో కొన్ని కణాల నుంచి చాలా మొక్కలు పెంచుతారు.",
  "t3.regen":"పునరుత్పత్తి: ప్లనేరియాను ముక్కలుగా కోస్తే ప్రతి ముక్క పోయిన భాగాలను మళ్లీ పెంచుకుంటుంది, ఎందుకంటే దాని కణాలు విభజన చెంది ఏ భాగమైనా కాగలవు.",
  "t4.amoeba":"అడగండి: అమీబా ప్రతిరోజూ తన సంఖ్యను రెట్టింపు చేయగలదు, ఏనుగు ఎందుకు చేయలేదు?","t4.yeast":"అడగండి: వెచ్చని వంటగదిలో ఈస్ట్ కలిపిన పిండి ఎందుకు త్వరగా పొంగుతుంది?",
  "t4.spirogyra":"అడగండి: వర్షం తర్వాత కొన్ని రోజుల్లో చెరువు ఆకుపచ్చగా మారుతుంది. ఖండీభవనం ఎలా సహాయపడుతుంది?","t4.mould":"అడగండి: తేమగా, వెచ్చగా ఉంటే రొట్టెకు బూజు ఎందుకు త్వరగా పడుతుంది?",
  "t4.potato":"రైతులు ఒక్కో కన్ను ఉండే బంగాళాదుంప ముక్కలను నాటుతారు: ప్రతి కొత్త మొక్క మంచి జనకానికి నకలు.","t4.bryophyllum":"అడగండి: తడి మట్టిపై ఉంచిన ఒక్క ఆకు చాలా కొత్త మొక్కలను ఎలా ఇవ్వగలదు?",
  "t4.planaria":"అడగండి: పునరుత్పత్తి ఇంత ఉపయోగకరమైతే మనుషులు చేతిని మళ్లీ ఎందుకు పెంచుకోలేరు?",
  "t5":"ఎందుకు ప్రత్యుత్పత్తి? ప్రత్యుత్పత్తి జాతిని కొనసాగిస్తుంది. అలైంగికం వేగం, ఒక్క జనకం చాలు; లైంగికం వైవిధ్యం ఇస్తుంది, పర్యావరణం మారినప్పుడు బతకడానికి సహాయపడుతుంది.",
  "t6":"రైతులు అలైంగిక నకళ్లను వాడతారు: మంచి లక్షణాలున్న మొక్కను (తీపి మామిడి, రోగం లేని అరటి) ఎంచుకున్నాక అంటుకట్టడం, కత్తిరింపులు, కణజాల వర్ధనం దాని సరైన నకళ్లు ఇస్తాయి. చాలా తరాలుగా ఉత్తమ జనకాలను ఎంచుకోవడమే కృత్రిమ ఎంపిక.",
  "t7":"క్లోన్ల ప్రమాదం: ఒక మొక్కపై దాడి చేసే వ్యాధి అన్నింటిపైనా చేయగలదు. లైంగిక ప్రత్యుత్పత్తి వైవిధ్యం జనాభాను కాపాడుతుంది.",
  "q1":"బోర్డుపై: {m} ద్వారా ప్రతి జనకం ఒక దశకు {k} కొత్త జీవులు చేస్తుంది. ఒక్కదానితో మొదలుపెడితే {n} దశల తర్వాత ఎన్ని?","a1":"{N} జీవులు",
  "q2":"ఒక బ్యాక్టీరియం ప్రతి {g} నిమిషాలకు రెండుగా విడిపోతుంది. ఒక్కదానితో మొదలుపెడితే {h} గంటల తర్వాత ఎన్ని బ్యాక్టీరియాలు?",
  "s2a":"విభజనలు: {h} × 60 ÷ {g} = {d}","a2":"{N} బ్యాక్టీరియాలు",
  "q3":"ఒక రైతు {p} బంగాళాదుంపలను ప్రతి ముక్కకు ఒక కన్ను ఉండేలా కోస్తాడు. ప్రతి దుంపకు {e} కళ్లు. ఎన్ని కొత్త మొక్కలు పెరగవచ్చు?",
  "s3a":"ప్రతి కన్ను ఒక కొత్త మొక్కగా పెరుగుతుంది","a3":"{n} మొక్కలు, అన్నీ జనక దుంపల నకళ్లు",
  "q4":"{o} అలైంగికంగా ఎలా ప్రత్యుత్పత్తి చేస్తుంది?",
  "o.amo":"అమీబా","o.yea":"ఈస్ట్","o.hyd":"హైడ్రా","o.spi":"స్పైరోగైరా","o.rhi":"రొట్టె బూజు (రైజోపస్)","o.pla":"ప్లనేరియా","o.pot":"బంగాళాదుంప","o.bry":"రణపాల","o.plm":"ప్లాస్మోడియం (మలేరియా పరాన్నజీవి)",
  "h.amo":"ఒకే కణం రెండుగా విడిపోతుంది","h.yea":"చిన్న మొగ్గ పెరిగి విడిపోతుంది","h.hyd":"శరీరంపై మొగ్గ పెరిగి రాలిపోతుంది","h.spi":"తంతువు ముక్కలవుతుంది","h.rhi":"సిద్ధబీజాశయాల నుంచి విడుదలైన సిద్ధబీజాలు తడి ఆహారంపై పెరుగుతాయి",
  "h.pla":"కోసిన ప్రతి ముక్క పోయిన భాగాలు పెంచుతుంది","h.pot":"కళ్లలోని మొగ్గలు కొత్త మొక్కలవుతాయి","h.bry":"ఆకు అంచు మొగ్గలు కొత్త మొక్కలవుతాయి","h.plm":"ఒక కణం ఒకేసారి చాలాగా విడిపోతుంది",
  "s4b":"పద్ధతి పేరు చెప్పండి",
  "q5":"అలైంగిక, లైంగిక ప్రత్యుత్పత్తుల్లో ఏది ఎక్కువ వైవిధ్యం ఇస్తుంది, వైవిధ్యం ఎందుకు ముఖ్యం?",
  "s5a":"అలైంగికం: ఒక జనకం, ఒకే డీఎన్ఏ నకళ్లు","s5b":"లైంగికం: ఇద్దరు జనకుల డీఎన్ఏ కలుస్తుంది, కాబట్టి ప్రతి సంతానం వేరు",
  "a5":"లైంగిక ప్రత్యుత్పత్తి; వైవిధ్యం వల్ల మార్పుల్లో కొన్ని జీవులు బతుకుతాయి"
 },
 ta:{
  "sw.e.amoeba":"ஆய்வகத்தில் ஓர் அமீபா (ஒரே ஒரு செல்லால் ஆன உயிரி) பிளந்து {k} அமீபாக்கள் ஆகின்றன.","sw.e.yeast1":"ரொட்டி மாவில் ஒவ்வொரு ஈஸ்ட் செல்லும் ஒரு மொட்டை வளர்க்கிறது, அது பிரிந்துவிடுகிறது; இப்படி 1 என்பது {k} ஆகிறது.","sw.e.yeast":"ரொட்டி மாவில் ஒவ்வொரு ஈஸ்ட் செல்லும் {b} மொட்டுகளை வளர்க்கிறது, அவை பிரிந்துவிடுகின்றன; இப்படி 1 என்பது {k} ஆகிறது.","sw.e.spirogyra":"குளத்தில் பச்சை ஸ்பைரோகைரா இழை {k} துண்டுகளாக உடைகிறது, ஒவ்வொரு துண்டும் வளர்கிறது.","sw.e.mould":"பழைய ரொட்டியில் பூஞ்சை வித்துகளை (பூஞ்சையின் சிறு விதைகள்) வெளியிடுகிறது; ஒவ்வொன்றும் {k} புதிய பூஞ்சைகளை உருவாக்குகிறது.","sw.e.potato":"ஓர் உருளைக்கிழங்கில் {k} கண்கள் (மொட்டுகள்) உள்ளன; ஒவ்வொன்றும் புதிய செடியாக வளர்கிறது.","sw.e.bryophyllum":"பிரையோஃபில்லம் இலையின் ஓரத்தில் {k} சிறு செடிகள் வளர்கின்றன.","sw.e.planaria":"பிளனேரியா தட்டைப்புழுவை {k} துண்டுகளாக வெட்டினால், {k} முழுப் புழுக்கள் மீண்டும் வளர்கின்றன.","sw.g.fis":"ஒரு செல் பிளந்து {k} செல்கள் ஆகின்றன.","sw.g.bud":"ஒவ்வொரு பெற்றோரும் மொட்டுகளை வளர்க்கிறது, அவை பிரிந்துவிடுகின்றன: 1 என்பது {k} ஆகிறது.","sw.g.frag":"ஒவ்வொரு பெற்றோரும் {k} துண்டுகளாக உடைகிறது, எல்லாத் துண்டுகளும் வளர்கின்றன.","sw.g.spore":"ஒவ்வொரு பெற்றோரும் வித்துகளை உருவாக்குகிறது; அவை {k} புதிய உயிரிகளாக வளர்கின்றன.","sw.g.veg":"ஒவ்வொரு செடியும் தன் தண்டு, வேர் அல்லது இலையிலிருந்து {k} புதிய செடிகளை வளர்க்கிறது.","sw.g.regen":"ஒவ்வொன்றையும் {k} துண்டுகளாக வெட்டினால், {k} முழு விலங்குகள் மீண்டும் வளர்கின்றன.","sw.asex":"இது <b>பாலிலா இனப்பெருக்கம்</b> (இங்கே, {m}): ஒரே பெற்றோர் துணை இல்லாமல் தானாகவே புதிய உயிரிகளை உருவாக்குகிறது.","sw.each":"ஒவ்வொரு சுற்றிலும் ஒவ்வொன்றும் {k} ஆகிறது: {seq}.","sw.eachMore":"ஒவ்வொரு சுற்றிலும் ஒவ்வொன்றும் {k} ஆகிறது: {seq} → …","sw.after1":"சுற்றுகள்: {n}. மொத்தம்: {e} = <b>{N}</b>.","sw.after":"சுற்றுகள்: {n}. மொத்தம்: {e} = <b>{N}</b>.","sw.mult":"{k} × … × {k} ({n} முறை)","sw.fast":"எண்கள் மிக வேகமாக வளர்கின்றன.","sw.sex":"ஒப்பிடுங்கள்: <b>பாலினப்</b> பெருக்கத்தில் இரண்டு பெற்றோர் ஒவ்வொருவரும் தங்கள் டிஎன்ஏவின் (உடலின் அறிவுறுத்தல்கள்) பாதியைத் தருகிறார்கள், எனவே ஒவ்வொரு குட்டியும் சற்று வேறுபட்டது.","sw.clone":"இவை அனைத்தும் <b>நகலிகள் (குளோன்கள்)</b>: பெற்றோரின் அதே டிஎன்ஏ (உடலின் அறிவுறுத்தல்கள்) கொண்ட அச்சு அசல் நகல்கள், எனவே அனைத்தும் ஒரே மாதிரி தோன்றுகின்றன.","sw.try":"முயன்று பாருங்கள்: சுற்றுகள் நகர்த்தியை உயர்த்தி, குடும்ப மரம் வளர்வதைப் பாருங்கள்.",
  "name":"பாலிலா இனப்பெருக்கம்: பிளவு, மொட்டு விடுதல், வித்துகள், தண்டுத் துண்டுகள்","fsub":"ஒரே பெற்றோர் தன்னைப் போன்ற நகல்களை உருவாக்குகிறது: n சுற்றுகளுக்குப் பின் N = kⁿ",
  "idea":"பாலிலா இனப்பெருக்கத்தில் ஒரே பெற்றோர் இனச்செல்கள் இல்லாமல் புதிய உயிரிகளை உருவாக்குகிறது: பிளவுபடுதல், மொட்டு விடுதல், துண்டுகளாதல் (துண்டாதல், மீளுருவாக்கம்), வித்துகள், அல்லது தாவரப் பகுதிகள் (தழைவழி இனப்பெருக்கம்). சந்ததிகள் பெற்றோரின் நகல்கள் (குளோன்கள்), எனவே எண்ணிக்கை வேகமாகப் பெருகும், ஆனால் வேறுபாடு குறைவு.",
  "p.m":"முறை","p.k":"ஒவ்வொரு சுற்றிலும் ஒரு பெற்றோரிடமிருந்து புதியவை (k)","p.n":"சுற்றுகள் (n)","p.sx":"ஒப்பீடு",
  "ex.amoeba":"🔬 ஆய்வகம்: அமீபா இரண்டாகப் பிளக்கிறது","ex.yeast":"🍞 சமையலறை: மாவில் ஈஸ்ட் மொட்டு விடுகிறது","ex.spirogyra":"🟢 குளம்: ஸ்பைரோகைரா துண்டுகளாகிறது","ex.mould":"🍞 வீடு: பழைய ரொட்டியில் பூஞ்சை வித்துகள்","ex.potato":"🥔 பண்ணை: உருளைக்கிழங்குக் கண்கள் முளைக்கின்றன","ex.bryophyllum":"🌿 தோட்டம்: பிரையோஃபில்லம் இலை மொட்டுகள்","ex.planaria":"🪱 ஆய்வகம்: பிளனேரியா மீண்டும் வளர்கிறது",
  "m.fis":"இருபிளவு","m.bud":"மொட்டு விடுதல்","m.frag":"துண்டாதல்","m.spore":"வித்து உருவாக்கம்","m.veg":"தழைவழி இனப்பெருக்கம்","m.regen":"மீளுருவாக்கம்",
  "v.N":"n சுற்றுகளுக்குப் பின் உயிரிகள்","v.kind":"சந்ததி",
  "c.clone":"பாலிலா: ஒரே மாதிரி நகல்கள் (குளோன்கள்)","c.sex":"பாலினம்: இரு பெற்றோர், வேறுபாடு","c.clonew":"பெற்றோரின் அதே டிஎன்ஏ (அரிதான நகல் பிழைகள்)","c.sexw":"ஒவ்வொரு பெற்றோரிடமிருந்தும் பாதி டிஎன்ஏ: ஒவ்வொன்றும் வேறு",
  "c.split":"செல் தன் டிஎன்ஏவை நகலெடுத்து இரண்டாகப் பிரிகிறது","c.two":"இரண்டு சேய் செல்கள்","c.bud":"மொட்டு வளர்ந்து பிரிகிறது","c.frag":"{k} துண்டுகளாகிறது; ஒவ்வொன்றும் வளர்கிறது",
  "c.spore":"வித்தகம் வெடிக்கிறது: வித்துகள் பறக்கின்றன","c.eyes":"{k} கண்கள் → {k} புதிய செடிகள்","c.leaf":"இலை விளிம்பில் {k} மொட்டுகள்","c.regen":"{k} துண்டுகள்: ஒவ்வொன்றும் மீதியை வளர்க்கும்","c.tree":"குடும்ப மரம்","c.round":"சுற்று {g}",
  "t1":"{m} மூலம் ஒவ்வொரு பெற்றோரும் ஒரு சுற்றுக்கு {k} புதியவற்றை உருவாக்குகிறது; {n} சுற்றுகளுக்குப் பின் {k}ⁿ = {N}.",
  "t2a":"இவை அனைத்தும் ஒரே பெற்றோரின் நகல்கள் (குளோன்கள்): அதே டிஎன்ஏ, அரிதான சிறு நகல் பிழைகள் தவிர. அதனால்தான் பாலிலா சந்ததிகள் ஒன்றுபோல் தோன்றுகின்றன.",
  "t2s":"பாலினப் பெருக்கத்தில் ஒவ்வொரு சந்ததியும் இரு பெற்றோரிடமிருந்தும் பாதிப் பாதி டிஎன்ஏ பெறுகிறது, எனவே ஒவ்வொன்றும் சற்று வேறு: மிக அதிக வேறுபாடு.",
  "t3.fis":"இருபிளவு: செல் தன் டிஎன்ஏவை நகலெடுத்து இரண்டாகப் பிரிகிறது (அமீபா, பாக்டீரியா). பிளாஸ்மோடியம் ஒரே நேரத்தில் பல செல்களாகப் பிரிகிறது (பலபிளவு).",
  "t3.bud":"மொட்டு விடுதல்: பெற்றோரின் மீது சிறு புடைப்பு (மொட்டு) வளர்ந்து புதிய உயிரியாகப் பிரிகிறது (ஈஸ்ட், ஹைட்ரா).",
  "t3.frag":"துண்டாதல்: உடல் துண்டுகளாக உடைந்து ஒவ்வொரு துண்டும் புதிய உயிரியாக வளர்கிறது (ஸ்பைரோகைரா).",
  "t3.spore":"வித்து உருவாக்கம்: வித்தகத்தில் கடினமான உறையுள்ள சிறு வித்துகள் உருவாகி, காற்றில் மிதந்து, ஈரமான உணவில் வளர்கின்றன (ரொட்டிப் பூஞ்சை, ரைசோபஸ்).",
  "t3.veg":"தழைவழி இனப்பெருக்கம்: வேர், தண்டு அல்லது இலையிலிருந்து புதிய செடிகள்: உருளைக்கிழங்குக் கண்கள், பிரையோஃபில்லம் இலை மொட்டுகள், ரோஜாத் தண்டுத் துண்டுகள், கரும்புத் தண்டு. திசு வளர்ப்பு சில செல்களிலிருந்து பல செடிகளை வளர்க்கிறது.",
  "t3.regen":"மீளுருவாக்கம்: பிளனேரியாவைத் துண்டுகளாக வெட்டினால் ஒவ்வொரு துண்டும் இழந்த பகுதிகளை மீண்டும் வளர்க்கிறது, ஏனெனில் அதன் செல்கள் பிரிந்து எந்தப் பகுதியாகவும் மாறலாம்.",
  "t4.amoeba":"கேளுங்கள்: அமீபா தினமும் தன் எண்ணிக்கையை இருமடங்காக்கலாம், யானை ஏன் முடியாது?","t4.yeast":"கேளுங்கள்: வெதுவெதுப்பான சமையலறையில் ஈஸ்ட் கலந்த மாவு ஏன் விரைவாகப் பொங்குகிறது?",
  "t4.spirogyra":"கேளுங்கள்: மழைக்குப் பின் சில நாட்களில் குளம் பச்சையாகிறது. துண்டாதல் எப்படி உதவுகிறது?","t4.mould":"கேளுங்கள்: ஈரமாகவும் வெதுவெதுப்பாகவும் இருந்தால் ரொட்டியில் ஏன் விரைவில் பூஞ்சை வருகிறது?",
  "t4.potato":"உழவர்கள் ஒவ்வொன்றிலும் ஒரு கண் உள்ள உருளைக்கிழங்குத் துண்டுகளை நடுகிறார்கள்: ஒவ்வொரு புதிய செடியும் நல்ல பெற்றோரின் நகல்.","t4.bryophyllum":"கேளுங்கள்: ஈர மண்ணில் வைத்த ஒரு இலை எப்படிப் பல புதிய செடிகளைத் தரும்?",
  "t4.planaria":"கேளுங்கள்: மீளுருவாக்கம் இவ்வளவு பயனுள்ளதென்றால் மனிதர்களால் கையை ஏன் மீண்டும் வளர்க்க முடியாது?",
  "t5":"ஏன் இனப்பெருக்கம்? இனப்பெருக்கம் ஒரு இனத்தைத் தொடர வைக்கிறது. பாலிலா முறை வேகமானது, ஒரு பெற்றோர் போதும்; பாலின முறை வேறுபாட்டைத் தருகிறது, சூழல் மாறும்போது பிழைக்க உதவுகிறது.",
  "t6":"உழவர்கள் பாலிலா நகல்களைப் பயன்படுத்துகிறார்கள்: நல்ல பண்புள்ள செடியைத் (இனிப்பு மாம்பழம், நோயற்ற வாழை) தேர்ந்தெடுத்த பின், ஒட்டுக் கட்டுதல், தண்டுத் துண்டுகள், திசு வளர்ப்பு அதன் சரியான நகல்களைத் தருகின்றன. பல தலைமுறைகளாகச் சிறந்த பெற்றோரைத் தேர்வது செயற்கைத் தேர்வு.",
  "t7":"குளோன்களின் ஆபத்து: ஒரு செடியைத் தாக்கும் நோய் அனைத்தையும் தாக்கலாம். பாலினப் பெருக்க வேறுபாடு ஒரு கூட்டத்தைக் காக்கிறது.",
  "q1":"பலகையில்: {m} மூலம் ஒவ்வொரு பெற்றோரும் ஒரு சுற்றுக்கு {k} புதிய உயிரிகளை உருவாக்குகிறது. ஒன்றிலிருந்து தொடங்கினால் {n} சுற்றுகளுக்குப் பின் எத்தனை?","a1":"{N} உயிரிகள்",
  "q2":"ஒரு பாக்டீரியம் {g} நிமிடத்துக்கு ஒருமுறை இரண்டாகப் பிரிகிறது. ஒன்றிலிருந்து தொடங்கினால் {h} மணிநேரத்துக்குப் பின் எத்தனை பாக்டீரியாக்கள்?",
  "s2a":"பிரிவுகள்: {h} × 60 ÷ {g} = {d}","a2":"{N} பாக்டீரியாக்கள்",
  "q3":"ஒரு உழவர் {p} உருளைக்கிழங்குகளை ஒவ்வொரு துண்டிலும் ஒரு கண் இருக்கும்படி வெட்டுகிறார். ஒவ்வொரு கிழங்கிலும் {e} கண்கள். எத்தனை புதிய செடிகள் வளரலாம்?",
  "s3a":"ஒவ்வொரு கண்ணும் ஒரு புதிய செடியாக வளரும்","a3":"{n} செடிகள், அனைத்தும் பெற்றோர் கிழங்குகளின் நகல்கள்",
  "q4":"{o} பாலிலா முறையில் எப்படி இனப்பெருக்கம் செய்கிறது?",
  "o.amo":"அமீபா","o.yea":"ஈஸ்ட்","o.hyd":"ஹைட்ரா","o.spi":"ஸ்பைரோகைரா","o.rhi":"ரொட்டிப் பூஞ்சை (ரைசோபஸ்)","o.pla":"பிளனேரியா","o.pot":"உருளைக்கிழங்கு","o.bry":"பிரையோஃபில்லம்","o.plm":"பிளாஸ்மோடியம் (மலேரியா ஒட்டுண்ணி)",
  "h.amo":"ஒரு செல் இரண்டாகப் பிரிகிறது","h.yea":"சிறு மொட்டு வளர்ந்து பிரிகிறது","h.hyd":"உடலில் மொட்டு வளர்ந்து விழுகிறது","h.spi":"இழை துண்டுகளாக உடைகிறது","h.rhi":"வித்தகங்களில் இருந்து வெளியான வித்துகள் ஈர உணவில் வளர்கின்றன",
  "h.pla":"வெட்டிய ஒவ்வொரு துண்டும் இழந்த பகுதிகளை வளர்க்கிறது","h.pot":"கண்களில் உள்ள மொட்டுகள் புதிய செடிகளாகின்றன","h.bry":"இலை விளிம்பு மொட்டுகள் புதிய செடிகளாகின்றன","h.plm":"ஒரு செல் ஒரே நேரத்தில் பலவாகப் பிரிகிறது",
  "s4b":"முறையின் பெயரைச் சொல்லுங்கள்",
  "q5":"பாலிலா, பாலின இனப்பெருக்கங்களில் எது அதிக வேறுபாட்டைத் தருகிறது, வேறுபாடு ஏன் முக்கியம்?",
  "s5a":"பாலிலா: ஒரு பெற்றோர், அதே டிஎன்ஏவின் நகல்கள்","s5b":"பாலினம்: இரு பெற்றோரின் டிஎன்ஏ கலக்கிறது, எனவே ஒவ்வொரு சந்ததியும் வேறு",
  "a5":"பாலின இனப்பெருக்கம்; வேறுபாட்டால் மாற்றங்களில் சில உயிரிகள் பிழைக்கின்றன"
 },
 kn:{
  "sw.e.amoeba":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ಅಮೀಬಾ (ಒಂದೇ ಒಂದು ಜೀವಕೋಶದಿಂದಾದ ಜೀವಿ) ವಿಭಜನೆಯಾಗಿ {k} ಅಮೀಬಾಗಳಾಗುತ್ತವೆ.","sw.e.yeast1":"ಬ್ರೆಡ್ ಹಿಟ್ಟಿನಲ್ಲಿ ಪ್ರತಿ ಯೀಸ್ಟ್ ಜೀವಕೋಶಕ್ಕೆ ಒಂದು ಮೊಗ್ಗು ಬೆಳೆದು ಬೇರ್ಪಡುತ್ತದೆ, ಹೀಗೆ 1 ರಿಂದ {k} ಆಗುತ್ತವೆ.","sw.e.yeast":"ಬ್ರೆಡ್ ಹಿಟ್ಟಿನಲ್ಲಿ ಪ್ರತಿ ಯೀಸ್ಟ್ ಜೀವಕೋಶಕ್ಕೆ {b} ಮೊಗ್ಗುಗಳು ಬೆಳೆದು ಬೇರ್ಪಡುತ್ತವೆ, ಹೀಗೆ 1 ರಿಂದ {k} ಆಗುತ್ತವೆ.","sw.e.spirogyra":"ಕೊಳದಲ್ಲಿ ಹಸಿರು ಸ್ಪೈರೋಗೈರಾದ ಎಳೆ {k} ತುಂಡುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, ಪ್ರತಿ ತುಂಡೂ ಬೆಳೆಯುತ್ತದೆ.","sw.e.mould":"ಹಳೆಯ ಬ್ರೆಡ್ ಮೇಲೆ ಬೂಷ್ಟು ಬೀಜಕಗಳನ್ನು (ಶಿಲೀಂಧ್ರದ ಪುಟ್ಟ ಬೀಜಗಳು) ಸಿಡಿಸುತ್ತದೆ; ಪ್ರತಿಯೊಂದೂ {k} ಹೊಸ ಬೂಷ್ಟುಗಳನ್ನು ಮಾಡುತ್ತದೆ.","sw.e.potato":"ಒಂದು ಆಲೂಗಡ್ಡೆಗೆ {k} ಕಣ್ಣುಗಳು (ಮೊಗ್ಗುಗಳು) ಇವೆ; ಪ್ರತಿಯೊಂದೂ ಹೊಸ ಸಸ್ಯವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.e.bryophyllum":"ಬ್ರಯೋಫಿಲಮ್ ಎಲೆಯ ಅಂಚಿನ ಉದ್ದಕ್ಕೂ {k} ಪುಟ್ಟ ಸಸ್ಯಗಳು ಬೆಳೆಯುತ್ತವೆ.","sw.e.planaria":"ಪ್ಲನೇರಿಯಾ ಚಪ್ಪಟೆಹುಳುವನ್ನು {k} ತುಂಡು ಮಾಡಿದರೆ, {k} ಪೂರ್ಣ ಹುಳುಗಳು ಮತ್ತೆ ಬೆಳೆಯುತ್ತವೆ.","sw.g.fis":"ಒಂದು ಜೀವಕೋಶ ವಿಭಜನೆಯಾಗಿ {k} ಜೀವಕೋಶಗಳಾಗುತ್ತವೆ.","sw.g.bud":"ಪ್ರತಿ ಪೋಷಕಕ್ಕೆ ಮೊಗ್ಗುಗಳು ಬೆಳೆದು ಬೇರ್ಪಡುತ್ತವೆ: 1 ರಿಂದ {k} ಆಗುತ್ತವೆ.","sw.g.frag":"ಪ್ರತಿ ಪೋಷಕ {k} ತುಂಡುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ, ಎಲ್ಲ ತುಂಡುಗಳೂ ಬೆಳೆಯುತ್ತವೆ.","sw.g.spore":"ಪ್ರತಿ ಪೋಷಕ ಬೀಜಕಗಳನ್ನು ಮಾಡುತ್ತದೆ; ಅವು {k} ಹೊಸ ಜೀವಿಗಳಾಗಿ ಬೆಳೆಯುತ್ತವೆ.","sw.g.veg":"ಪ್ರತಿ ಸಸ್ಯ ತನ್ನ ಕಾಂಡ, ಬೇರು ಅಥವಾ ಎಲೆಯಿಂದ {k} ಹೊಸ ಸಸ್ಯಗಳನ್ನು ಬೆಳೆಸುತ್ತದೆ.","sw.g.regen":"ಪ್ರತಿಯೊಂದನ್ನೂ {k} ತುಂಡು ಮಾಡಿದರೆ, {k} ಪೂರ್ಣ ಪ್ರಾಣಿಗಳು ಮತ್ತೆ ಬೆಳೆಯುತ್ತವೆ.","sw.asex":"ಇದು <b>ಅಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿ</b> (ಇಲ್ಲಿ, {m}): ಒಂದೇ ಪೋಷಕ ಸಂಗಾತಿಯಿಲ್ಲದೆ ತಾನೇ ಹೊಸ ಜೀವಿಗಳನ್ನು ಮಾಡುತ್ತದೆ.","sw.each":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {k} ಆಗುತ್ತದೆ: {seq}.","sw.eachMore":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ {k} ಆಗುತ್ತದೆ: {seq} → …","sw.after1":"ಸುತ್ತುಗಳು: {n}. ಒಟ್ಟು: {e} = <b>{N}</b>.","sw.after":"ಸುತ್ತುಗಳು: {n}. ಒಟ್ಟು: {e} = <b>{N}</b>.","sw.mult":"{k} × … × {k} ({n} ಬಾರಿ)","sw.fast":"ಸಂಖ್ಯೆಗಳು ತುಂಬಾ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತವೆ.","sw.sex":"ಹೋಲಿಸಿ: <b>ಲೈಂಗಿಕ</b> ಸಂತಾನೋತ್ಪತ್ತಿಯಲ್ಲಿ ಇಬ್ಬರು ಪೋಷಕರು ತಮ್ಮ ಡಿಎನ್ಎಯ (ದೇಹದ ಸೂಚನೆಗಳು) ಅರ್ಧ ಅರ್ಧ ಭಾಗ ಕೊಡುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಮರಿಯೂ ಸ್ವಲ್ಪ ಬೇರೆಯಾಗಿರುತ್ತದೆ.","sw.clone":"ಇವೆಲ್ಲವೂ <b>ತದ್ರೂಪಿಗಳು (ಕ್ಲೋನ್‌ಗಳು)</b>: ಪೋಷಕದ ಅದೇ ಡಿಎನ್ಎ (ದೇಹದ ಸೂಚನೆಗಳು) ಇರುವ ಯಥಾವತ್ ಪ್ರತಿಗಳು, ಆದ್ದರಿಂದ ಎಲ್ಲವೂ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸುತ್ತುಗಳ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸಿ, ವಂಶವೃಕ್ಷ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಅಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿ: ವಿದಳನ, ಮೊಗ್ಗುವಿಕೆ, ಬೀಜಕಗಳು, ಕಾಂಡದ ತುಂಡುಗಳು","fsub":"ಒಂದೇ ಪೋಷಕ ತನ್ನ ಪ್ರತಿಗಳನ್ನು ಮಾಡುತ್ತದೆ: n ಸುತ್ತುಗಳ ನಂತರ N = kⁿ",
  "idea":"ಅಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿಯಲ್ಲಿ ಒಂದೇ ಪೋಷಕ ಲಿಂಗಾಣುಗಳಿಲ್ಲದೆ ಹೊಸ ಜೀವಿಗಳನ್ನು ಮಾಡುತ್ತದೆ: ವಿಭಜನೆ (ವಿದಳನ), ಮೊಗ್ಗುವಿಕೆ, ತುಂಡಾಗುವಿಕೆ (ಖಂಡೀಕರಣ, ಪುನರುತ್ಪತ್ತಿ), ಬೀಜಕಗಳು, ಅಥವಾ ಸಸ್ಯದ ಭಾಗಗಳು (ಸಸ್ಯಕ ಸಂತಾನೋತ್ಪತ್ತಿ). ಮರಿಗಳು ಪೋಷಕದ ಪ್ರತಿಗಳು (ತದ್ರೂಪಿಗಳು), ಆದ್ದರಿಂದ ಸಂಖ್ಯೆ ವೇಗವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ ಆದರೆ ವೈವಿಧ್ಯ ಕಡಿಮೆ.",
  "p.m":"ವಿಧಾನ","p.k":"ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ ಪ್ರತಿ ಪೋಷಕದಿಂದ ಹೊಸವು (k)","p.n":"ಸುತ್ತುಗಳು (n)","p.sx":"ಹೋಲಿಕೆ",
  "ex.amoeba":"🔬 ಪ್ರಯೋಗಾಲಯ: ಅಮೀಬಾ ಎರಡಾಗಿ ವಿಭಜನೆ","ex.yeast":"🍞 ಅಡುಗೆಮನೆ: ಹಿಟ್ಟಿನಲ್ಲಿ ಯೀಸ್ಟ್ ಮೊಗ್ಗುವಿಕೆ","ex.spirogyra":"🟢 ಕೊಳ: ಸ್ಪೈರೋಗೈರಾ ತುಂಡಾಗುತ್ತದೆ","ex.mould":"🍞 ಮನೆ: ಹಳೆಯ ಬ್ರೆಡ್‌ನಲ್ಲಿ ಬೂಷ್ಟಿನ ಬೀಜಕಗಳು","ex.potato":"🥔 ಹೊಲ: ಆಲೂಗಡ್ಡೆ ಕಣ್ಣುಗಳು ಮೊಳೆಯುತ್ತವೆ","ex.bryophyllum":"🌿 ತೋಟ: ಬ್ರಯೋಫಿಲಮ್ ಎಲೆ ಮೊಗ್ಗುಗಳು","ex.planaria":"🪱 ಪ್ರಯೋಗಾಲಯ: ಪ್ಲನೇರಿಯಾ ಮತ್ತೆ ಬೆಳೆಯುತ್ತದೆ",
  "m.fis":"ದ್ವಿವಿದಳನ","m.bud":"ಮೊಗ್ಗುವಿಕೆ","m.frag":"ಖಂಡೀಕರಣ","m.spore":"ಬೀಜಕ ರಚನೆ","m.veg":"ಸಸ್ಯಕ ಸಂತಾನೋತ್ಪತ್ತಿ","m.regen":"ಪುನರುತ್ಪತ್ತಿ",
  "v.N":"n ಸುತ್ತುಗಳ ನಂತರ ಜೀವಿಗಳು","v.kind":"ಸಂತಾನ",
  "c.clone":"ಅಲೈಂಗಿಕ: ಒಂದೇ ರೀತಿಯ ಪ್ರತಿಗಳು (ತದ್ರೂಪಿಗಳು)","c.sex":"ಲೈಂಗಿಕ: ಇಬ್ಬರು ಪೋಷಕರು, ವೈವಿಧ್ಯ","c.clonew":"ಪೋಷಕದಂತೆಯೇ ಡಿಎನ್ಎ (ಅಪರೂಪದ ಪ್ರತಿ ದೋಷಗಳು)","c.sexw":"ಪ್ರತಿ ಪೋಷಕದಿಂದ ಅರ್ಧ ಡಿಎನ್ಎ: ಪ್ರತಿಯೊಂದೂ ಬೇರೆ",
  "c.split":"ಜೀವಕೋಶ ಡಿಎನ್ಎ ಪ್ರತಿ ಮಾಡಿ ಎರಡಾಗುತ್ತದೆ","c.two":"ಎರಡು ಮರಿ ಜೀವಕೋಶಗಳು","c.bud":"ಮೊಗ್ಗು ಬೆಳೆದು ಬೇರ್ಪಡುತ್ತದೆ","c.frag":"{k} ತುಂಡುಗಳಾಗುತ್ತದೆ; ಪ್ರತಿಯೊಂದೂ ಬೆಳೆಯುತ್ತದೆ",
  "c.spore":"ಬೀಜಕಧಾನಿ ಒಡೆಯುತ್ತದೆ: ಬೀಜಕಗಳು ಹಾರುತ್ತವೆ","c.eyes":"{k} ಕಣ್ಣುಗಳು → {k} ಹೊಸ ಸಸ್ಯಗಳು","c.leaf":"ಎಲೆಯ ಅಂಚಿನಲ್ಲಿ {k} ಮೊಗ್ಗುಗಳು","c.regen":"{k} ತುಂಡುಗಳು: ಪ್ರತಿಯೊಂದೂ ಉಳಿದದ್ದನ್ನು ಬೆಳೆಸುತ್ತದೆ","c.tree":"ವಂಶ ವೃಕ್ಷ","c.round":"ಸುತ್ತು {g}",
  "t1":"{m} ಮೂಲಕ ಪ್ರತಿ ಪೋಷಕ ಒಂದು ಸುತ್ತಿಗೆ {k} ಹೊಸವನ್ನು ಮಾಡುತ್ತದೆ; {n} ಸುತ್ತುಗಳ ನಂತರ {k}ⁿ = {N}.",
  "t2a":"ಇವೆಲ್ಲವೂ ಒಂದೇ ಪೋಷಕದ ಪ್ರತಿಗಳು (ತದ್ರೂಪಿಗಳು): ಅದೇ ಡಿಎನ್ಎ, ಅಪರೂಪದ ಸಣ್ಣ ಪ್ರತಿ ದೋಷಗಳನ್ನು ಬಿಟ್ಟು. ಅದಕ್ಕೇ ಅಲೈಂಗಿಕ ಮರಿಗಳು ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತವೆ.",
  "t2s":"ಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿಯಲ್ಲಿ ಪ್ರತಿ ಮರಿ ಇಬ್ಬರು ಪೋಷಕರಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರಿಂದ ಅರ್ಧ ಡಿಎನ್ಎ ಪಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದೂ ಸ್ವಲ್ಪ ಬೇರೆ: ಹೆಚ್ಚು ವೈವಿಧ್ಯ.",
  "t3.fis":"ದ್ವಿವಿದಳನ: ಜೀವಕೋಶ ತನ್ನ ಡಿಎನ್ಎ ಪ್ರತಿ ಮಾಡಿ ಎರಡಾಗಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ (ಅಮೀಬಾ, ಬ್ಯಾಕ್ಟೀರಿಯಾ). ಪ್ಲಾಸ್ಮೋಡಿಯಂ ಒಮ್ಮೆಗೇ ಹಲವು ಜೀವಕೋಶಗಳಾಗುತ್ತದೆ (ಬಹುವಿದಳನ).",
  "t3.bud":"ಮೊಗ್ಗುವಿಕೆ: ಪೋಷಕದ ಮೇಲೆ ಸಣ್ಣ ಉಬ್ಬು (ಮೊಗ್ಗು) ಬೆಳೆದು ಹೊಸ ಜೀವಿಯಾಗಿ ಬೇರ್ಪಡುತ್ತದೆ (ಯೀಸ್ಟ್, ಹೈಡ್ರಾ).",
  "t3.frag":"ಖಂಡೀಕರಣ: ದೇಹ ತುಂಡುಗಳಾಗಿ ಒಡೆದು ಪ್ರತಿ ತುಂಡೂ ಹೊಸ ಜೀವಿಯಾಗಿ ಬೆಳೆಯುತ್ತದೆ (ಸ್ಪೈರೋಗೈರಾ).",
  "t3.spore":"ಬೀಜಕ ರಚನೆ: ಬೀಜಕಧಾನಿಯಲ್ಲಿ ಗಟ್ಟಿ ಹೊದಿಕೆಯ ಸಣ್ಣ ಬೀಜಕಗಳು ಉಂಟಾಗಿ, ಗಾಳಿಯಲ್ಲಿ ತೇಲಿ, ತೇವದ ಆಹಾರದ ಮೇಲೆ ಬೆಳೆಯುತ್ತವೆ (ಬ್ರೆಡ್ ಬೂಷ್ಟು, ರೈಜೋಪಸ್).",
  "t3.veg":"ಸಸ್ಯಕ ಸಂತಾನೋತ್ಪತ್ತಿ: ಬೇರು, ಕಾಂಡ ಅಥವಾ ಎಲೆಯಿಂದ ಹೊಸ ಸಸ್ಯಗಳು: ಆಲೂಗಡ್ಡೆ ಕಣ್ಣುಗಳು, ಬ್ರಯೋಫಿಲಮ್ ಎಲೆ ಮೊಗ್ಗುಗಳು, ಗುಲಾಬಿ ಕಾಂಡದ ತುಂಡು, ಕಬ್ಬಿನ ಕಾಂಡ. ಅಂಗಾಂಶ ಕೃಷಿ ಕೆಲವು ಜೀವಕೋಶಗಳಿಂದ ಹಲವು ಸಸ್ಯ ಬೆಳೆಸುತ್ತದೆ.",
  "t3.regen":"ಪುನರುತ್ಪತ್ತಿ: ಪ್ಲನೇರಿಯಾವನ್ನು ತುಂಡು ಮಾಡಿದರೆ ಪ್ರತಿ ತುಂಡೂ ಕಳೆದ ಭಾಗಗಳನ್ನು ಮತ್ತೆ ಬೆಳೆಸುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಜೀವಕೋಶಗಳು ವಿಭಜನೆಯಾಗಿ ಯಾವುದೇ ಭಾಗವಾಗಬಹುದು.",
  "t4.amoeba":"ಕೇಳಿ: ಅಮೀಬಾ ಪ್ರತಿದಿನ ತನ್ನ ಸಂಖ್ಯೆ ದ್ವಿಗುಣಗೊಳಿಸಬಹುದು, ಆನೆ ಏಕೆ ಆಗದು?","t4.yeast":"ಕೇಳಿ: ಬೆಚ್ಚಗಿನ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಯೀಸ್ಟ್ ಹಾಕಿದ ಹಿಟ್ಟು ಏಕೆ ಬೇಗ ಉಬ್ಬುತ್ತದೆ?",
  "t4.spirogyra":"ಕೇಳಿ: ಮಳೆಯ ನಂತರ ಕೆಲವು ದಿನಗಳಲ್ಲಿ ಕೊಳ ಹಸಿರಾಗುತ್ತದೆ. ಖಂಡೀಕರಣ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?","t4.mould":"ಕೇಳಿ: ತೇವ ಮತ್ತು ಬೆಚ್ಚಗಿದ್ದರೆ ಬ್ರೆಡ್‌ಗೆ ಏಕೆ ಬೇಗ ಬೂಷ್ಟು ಬರುತ್ತದೆ?",
  "t4.potato":"ರೈತರು ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಒಂದು ಕಣ್ಣಿರುವ ಆಲೂಗಡ್ಡೆ ತುಂಡುಗಳನ್ನು ನೆಡುತ್ತಾರೆ: ಪ್ರತಿ ಹೊಸ ಸಸ್ಯವೂ ಒಳ್ಳೆಯ ಪೋಷಕದ ಪ್ರತಿ.","t4.bryophyllum":"ಕೇಳಿ: ತೇವದ ಮಣ್ಣಿನ ಮೇಲಿಟ್ಟ ಒಂದು ಎಲೆ ಹಲವು ಹೊಸ ಸಸ್ಯಗಳನ್ನು ಹೇಗೆ ಕೊಡಬಲ್ಲದು?",
  "t4.planaria":"ಕೇಳಿ: ಪುನರುತ್ಪತ್ತಿ ಇಷ್ಟು ಉಪಯುಕ್ತವಾದರೆ ಮನುಷ್ಯರು ಕೈಯನ್ನು ಮತ್ತೆ ಏಕೆ ಬೆಳೆಸಲಾರರು?",
  "t5":"ಏಕೆ ಸಂತಾನೋತ್ಪತ್ತಿ? ಸಂತಾನೋತ್ಪತ್ತಿ ಪ್ರಭೇದವನ್ನು ಮುಂದುವರಿಸುತ್ತದೆ. ಅಲೈಂಗಿಕ ವಿಧಾನ ವೇಗ, ಒಬ್ಬ ಪೋಷಕ ಸಾಕು; ಲೈಂಗಿಕ ವಿಧಾನ ವೈವಿಧ್ಯ ಕೊಡುತ್ತದೆ, ಪರಿಸರ ಬದಲಾದಾಗ ಬದುಕಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "t6":"ರೈತರು ಅಲೈಂಗಿಕ ಪ್ರತಿಗಳನ್ನು ಬಳಸುತ್ತಾರೆ: ಒಳ್ಳೆಯ ಲಕ್ಷಣದ ಸಸ್ಯ (ಸಿಹಿ ಮಾವು, ರೋಗರಹಿತ ಬಾಳೆ) ಆರಿಸಿದ ನಂತರ ಕಸಿ, ಕಾಂಡದ ತುಂಡು ಅಥವಾ ಅಂಗಾಂಶ ಕೃಷಿ ಅದರ ನಿಖರ ಪ್ರತಿಗಳನ್ನು ಕೊಡುತ್ತವೆ. ಹಲವು ಪೀಳಿಗೆಗಳವರೆಗೆ ಉತ್ತಮ ಪೋಷಕರನ್ನು ಆರಿಸುವುದೇ ಕೃತಕ ಆಯ್ಕೆ.",
  "t7":"ತದ್ರೂಪಿಗಳ ಅಪಾಯ: ಒಂದು ಸಸ್ಯದ ಮೇಲೆ ದಾಳಿ ಮಾಡುವ ರೋಗ ಎಲ್ಲದರ ಮೇಲೂ ಮಾಡಬಹುದು. ಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿಯ ವೈವಿಧ್ಯ ಸಮೂಹವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} ಮೂಲಕ ಪ್ರತಿ ಪೋಷಕ ಒಂದು ಸುತ್ತಿಗೆ {k} ಹೊಸ ಜೀವಿಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಒಂದರಿಂದ ಆರಂಭಿಸಿದರೆ {n} ಸುತ್ತುಗಳ ನಂತರ ಎಷ್ಟು?","a1":"{N} ಜೀವಿಗಳು",
  "q2":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಪ್ರತಿ {g} ನಿಮಿಷಕ್ಕೆ ಎರಡಾಗುತ್ತದೆ. ಒಂದರಿಂದ ಆರಂಭಿಸಿದರೆ {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಬ್ಯಾಕ್ಟೀರಿಯಾ?",
  "s2a":"ವಿಭಜನೆಗಳು: {h} × 60 ÷ {g} = {d}","a2":"{N} ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "q3":"ಒಬ್ಬ ರೈತ {p} ಆಲೂಗಡ್ಡೆಗಳನ್ನು ಪ್ರತಿ ತುಂಡಿನಲ್ಲಿ ಒಂದು ಕಣ್ಣಿರುವಂತೆ ಕತ್ತರಿಸುತ್ತಾನೆ. ಪ್ರತಿ ಗಡ್ಡೆಯಲ್ಲಿ {e} ಕಣ್ಣುಗಳಿವೆ. ಎಷ್ಟು ಹೊಸ ಸಸ್ಯಗಳು ಬೆಳೆಯಬಹುದು?",
  "s3a":"ಪ್ರತಿ ಕಣ್ಣು ಒಂದು ಹೊಸ ಸಸ್ಯವಾಗುತ್ತದೆ","a3":"{n} ಸಸ್ಯಗಳು, ಎಲ್ಲವೂ ಪೋಷಕ ಗಡ್ಡೆಗಳ ಪ್ರತಿಗಳು",
  "q4":"{o} ಅಲೈಂಗಿಕವಾಗಿ ಹೇಗೆ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ?",
  "o.amo":"ಅಮೀಬಾ","o.yea":"ಯೀಸ್ಟ್","o.hyd":"ಹೈಡ್ರಾ","o.spi":"ಸ್ಪೈರೋಗೈರಾ","o.rhi":"ಬ್ರೆಡ್ ಬೂಷ್ಟು (ರೈಜೋಪಸ್)","o.pla":"ಪ್ಲನೇರಿಯಾ","o.pot":"ಆಲೂಗಡ್ಡೆ","o.bry":"ಬ್ರಯೋಫಿಲಮ್","o.plm":"ಪ್ಲಾಸ್ಮೋಡಿಯಂ (ಮಲೇರಿಯಾ ಪರಾವಲಂಬಿ)",
  "h.amo":"ಒಂದು ಜೀವಕೋಶ ಎರಡಾಗುತ್ತದೆ","h.yea":"ಸಣ್ಣ ಮೊಗ್ಗು ಬೆಳೆದು ಬೇರ್ಪಡುತ್ತದೆ","h.hyd":"ದೇಹದ ಮೇಲೆ ಮೊಗ್ಗು ಬೆಳೆದು ಉದುರುತ್ತದೆ","h.spi":"ತಂತು ತುಂಡಾಗುತ್ತದೆ","h.rhi":"ಬೀಜಕಧಾನಿಯಿಂದ ಬಿಡುಗಡೆಯಾದ ಬೀಜಕಗಳು ತೇವದ ಆಹಾರದ ಮೇಲೆ ಬೆಳೆಯುತ್ತವೆ",
  "h.pla":"ಕತ್ತರಿಸಿದ ಪ್ರತಿ ತುಂಡೂ ಕಳೆದ ಭಾಗ ಬೆಳೆಸುತ್ತದೆ","h.pot":"ಕಣ್ಣುಗಳ ಮೊಗ್ಗುಗಳು ಹೊಸ ಸಸ್ಯಗಳಾಗುತ್ತವೆ","h.bry":"ಎಲೆ ಅಂಚಿನ ಮೊಗ್ಗುಗಳು ಹೊಸ ಸಸ್ಯಗಳಾಗುತ್ತವೆ","h.plm":"ಒಂದು ಜೀವಕೋಶ ಒಮ್ಮೆಗೇ ಹಲವಾಗುತ್ತದೆ",
  "s4b":"ವಿಧಾನದ ಹೆಸರು ಹೇಳಿ",
  "q5":"ಅಲೈಂಗಿಕ, ಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿಗಳಲ್ಲಿ ಯಾವುದು ಹೆಚ್ಚು ವೈವಿಧ್ಯ ಕೊಡುತ್ತದೆ, ವೈವಿಧ್ಯ ಏಕೆ ಮುಖ್ಯ?",
  "s5a":"ಅಲೈಂಗಿಕ: ಒಬ್ಬ ಪೋಷಕ, ಅದೇ ಡಿಎನ್ಎ ಪ್ರತಿಗಳು","s5b":"ಲೈಂಗಿಕ: ಇಬ್ಬರು ಪೋಷಕರ ಡಿಎನ್ಎ ಬೆರೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಮರಿ ಬೇರೆ",
  "a5":"ಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿ; ವೈವಿಧ್ಯದಿಂದ ಬದಲಾವಣೆಗಳಲ್ಲಿ ಕೆಲವು ಜೀವಿಗಳು ಬದುಕುತ್ತವೆ"
 }
},
kw:{
  en:{law:["asexual reproduction","asexual","binary fission","budding","fragmentation","spore formation","vegetative propagation","regeneration","clone"],
    ax:["asexual","binary fission","amoeba","budding","fragmentation","vegetative propagation","regeneration","spore"],
    ex:{amoeba:["amoeba","ameba","binary fission"],yeast:["yeast","budding"],spirogyra:["spirogyra","fragmentation"],mould:["bread mould","bread mold","mould spores","rhizopus"],potato:["potato"],bryophyllum:["bryophyllum","leaf buds"],planaria:["planaria","regeneration"]},
    meth:{fis:["fission","amoeba"],bud:["budding","yeast","hydra"],frag:["fragmentation","spirogyra"],spore:["spore","mould","mold"],veg:["vegetative","potato","bryophyllum","cutting"],regen:["regenerat","planaria"]},
    sexw:["vs sexual","versus sexual","compared with variation"],rounds:["round","generation","division","times"],pieces:["piece","eye","bud"],param:{k:["pieces"],n:["rounds"]}},
  es:{law:["reproducción asexual","asexual","fisión binaria","gemación","fragmentación","esporas","propagación vegetativa","regeneración"],
    ax:["asexual","fisión binaria","ameba","gemación","fragmentación","propagación vegetativa","regeneración"],
    ex:{amoeba:["ameba"],yeast:["levadura","gemación"],spirogyra:["spirogyra","espirogira"],mould:["moho del pan","esporas de moho"],potato:["papa","patata"],bryophyllum:["bryophyllum","kalanchoe"],planaria:["planaria"]},
    meth:{fis:["fisión","ameba"],bud:["gemación","levadura","hidra"],frag:["fragmentación","spirogyra"],spore:["espora","moho"],veg:["vegetativa","papa","patata","esqueje"],regen:["regenera","planaria"]},
    sexw:["reproducción sexual","frente a la sexual"],rounds:["ronda","generaci","divisi","veces"],pieces:["trozo","ojo","yema"],param:{k:["trozos"],n:["rondas"]}},
  hi:{law:["अलैंगिक जनन","द्विखंडन","मुकुलन","बीजाणु","कायिक प्रवर्धन","पुनरुद्भवन"],
    ax:["अलैंगिक","द्विखंडन","मुकुलन","कायिक प्रवर्धन","पुनरुद्भवन"],
    ex:{amoeba:["अमीबा"],yeast:["यीस्ट","खमीर"],spirogyra:["स्पाइरोगाइरा"],mould:["फफूँद","फफूंद"],potato:["आलू"],bryophyllum:["ब्रायोफ़िलम","पत्थरचट्टा"],planaria:["प्लेनेरिया"]},
    meth:{fis:["द्विखंडन","अमीबा"],bud:["मुकुलन","यीस्ट","हाइड्रा"],frag:["खंडन","स्पाइरोगाइरा"],spore:["बीजाणु","फफूँद"],veg:["कायिक","आलू","पत्थरचट्टा"],regen:["पुनरुद्भवन","प्लेनेरिया"]},
    sexw:["लैंगिक जनन से तुलना"],rounds:["बार","चक्र","पीढ़ी"],pieces:["टुकड़","आँख"],param:{k:["टुकड़े"],n:["चक्र"]}},
  te:{law:["అలైంగిక ప్రత్యుత్పత్తి","అలైంగిక","ద్విధావిచ్ఛిత్తి","మొగ్గతొడగడం","ఖండీభవనం","సిద్ధబీజాలు","శాఖీయ వ్యాప్తి","పునరుత్పత్తి"],
    ax:["అలైంగిక","ద్విధావిచ్ఛిత్తి","మొగ్గతొడగ","ఖండీభవన","శాఖీయ వ్యాప్తి","సిద్ధబీజ"],
    ex:{amoeba:["అమీబా"],yeast:["ఈస్ట్"],spirogyra:["స్పైరోగైరా"],mould:["బూజు"],potato:["బంగాళాదుంప"],bryophyllum:["రణపాల","బ్రయోఫిల్లమ్"],planaria:["ప్లనేరియా"]},
    meth:{fis:["విచ్ఛిత్తి","అమీబా"],bud:["మొగ్గతొడగ","ఈస్ట్","హైడ్రా"],frag:["ఖండీభవన","స్పైరోగైరా"],spore:["సిద్ధబీజ","బూజు"],veg:["శాఖీయ","బంగాళాదుంప","రణపాల"],regen:["పునరుత్పత్తి","ప్లనేరియా"]},
    sexw:["లైంగిక ప్రత్యుత్పత్తితో పోలిక"],rounds:["సార్లు","దశలు","తరాలు"],pieces:["ముక్క","కళ్లు"],param:{k:["ముక్కలు"],n:["దశలు"]}},
  ta:{law:["பாலிலா இனப்பெருக்கம்","இருபிளவு","மொட்டு விடுதல்","துண்டாதல்","வித்து","தழைவழி இனப்பெருக்கம்","மீளுருவாக்கம்"],
    ax:["பாலிலா","இருபிளவு","மொட்டு விடுதல்","துண்டாதல்","தழைவழி","மீளுருவாக்கம்"],
    ex:{amoeba:["அமீபா"],yeast:["ஈஸ்ட்"],spirogyra:["ஸ்பைரோகைரா"],mould:["பூஞ்சை"],potato:["உருளைக்கிழங்கு"],bryophyllum:["பிரையோஃபில்லம்","ரணகள்ளி"],planaria:["பிளனேரியா"]},
    meth:{fis:["இருபிளவு","அமீபா"],bud:["மொட்டு விடு","ஈஸ்ட்","ஹைட்ரா"],frag:["துண்டாதல்","ஸ்பைரோகைரா"],spore:["வித்து","பூஞ்சை"],veg:["தழைவழி","உருளைக்கிழங்கு","ரணகள்ளி"],regen:["மீளுருவாக்க","பிளனேரியா"]},
    sexw:["பாலின இனப்பெருக்கத்துடன் ஒப்பீடு"],rounds:["முறை","சுற்று","தலைமுறை"],pieces:["துண்டு","கண்"],param:{k:["துண்டுகள்"],n:["சுற்றுகள்"]}},
  kn:{law:["ಅಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿ","ದ್ವಿವಿದಳನ","ಮೊಗ್ಗುವಿಕೆ","ಖಂಡೀಕರಣ","ಬೀಜಕ","ಸಸ್ಯಕ ಸಂತಾನೋತ್ಪತ್ತಿ","ಪುನರುತ್ಪತ್ತಿ"],
    ax:["ಅಲೈಂಗಿಕ","ದ್ವಿವಿದಳನ","ಮೊಗ್ಗುವಿಕೆ","ಖಂಡೀಕರಣ","ಸಸ್ಯಕ ಸಂತಾನೋತ್ಪತ್ತಿ","ಪುನರುತ್ಪತ್ತಿ"],
    ex:{amoeba:["ಅಮೀಬಾ"],yeast:["ಯೀಸ್ಟ್"],spirogyra:["ಸ್ಪೈರೋಗೈರಾ"],mould:["ಬೂಷ್ಟು"],potato:["ಆಲೂಗಡ್ಡೆ"],bryophyllum:["ಬ್ರಯೋಫಿಲಮ್","ಪಾಷಾಣಭೇದಿ"],planaria:["ಪ್ಲನೇರಿಯಾ"]},
    meth:{fis:["ವಿದಳನ","ಅಮೀಬಾ"],bud:["ಮೊಗ್ಗುವಿಕೆ","ಯೀಸ್ಟ್","ಹೈಡ್ರಾ"],frag:["ಖಂಡೀಕರಣ","ಸ್ಪೈರೋಗೈರಾ"],spore:["ಬೀಜಕ","ಬೂಷ್ಟು"],veg:["ಸಸ್ಯಕ","ಆಲೂಗಡ್ಡೆ","ಬ್ರಯೋಫಿಲಮ್"],regen:["ಪುನರುತ್ಪತ್ತಿ","ಪ್ಲನೇರಿಯಾ"]},
    sexw:["ಲೈಂಗಿಕ ಸಂತಾನೋತ್ಪತ್ತಿಯೊಂದಿಗೆ ಹೋಲಿಕೆ"],rounds:["ಬಾರಿ","ಸುತ್ತು","ಪೀಳಿಗೆ"],pieces:["ತುಂಡು","ಕಣ್ಣು"],param:{k:["ತುಂಡುಗಳು"],n:["ಸುತ್ತುಗಳು"]}}
}
});
})(window.TB);
