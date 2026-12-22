// Mendel's Law of Segregation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='mendel', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.n1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const k=pick(['hyd','rab','pea']); return {q:tx('gb.nq.'+k),steps:[tx('gb.ns1'),tx('gb.ns.'+k)],ans:tx('gb.na')}; })()]; }
TB.topic({
id:ID, subj:'bio', ord:1,
hint:[],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
route:[{geno:true, s:4}],   // extra score when the prompt has genotypes like Tt, TT, tt
formula:'Aa × Aa → 1 AA : 2 Aa : 1 aa',
params:{ p1:{l:'p.p1',choice:['AA','Aa','aa']}, p2:{l:'p.p2',choice:['AA','Aa','aa']} },
examples:[
  {id:'height',set:{p1:'Aa',p2:'Aa'},L:'T'},
  {id:'flower',set:{p1:'Aa',p2:'aa'},L:'P'},
  {id:'seed',set:{p1:'AA',p2:'aa'},L:'Y'},
  {id:'shape',set:{p1:'Aa',p2:'Aa'},L:'R'}
],
calc(p){ const g1=p.p1.split(''), g2=p.p2.split(''); const cells=[]; g1.forEach(a=>g2.forEach(b=>cells.push([a,b].sort().join('')))); // 'AA','Aa','aa' (uppercase sorts first)
  const cnt={AA:0,Aa:0,aa:0}; cells.forEach(k=>cnt[k]++); return {cells,cnt,dom:(cnt.AA+cnt.Aa)/4,rec:cnt.aa/4}; },
vals(p,r,ex){ const L=ex.L, sh=g=>g.replace(/A/g,L).replace(/a/g,L.toLowerCase()); const M=this; return [[tx('p.p1'),sh(p.p1)],[tx('p.p2'),sh(p.p2)],[sh('AA')+' : '+sh('Aa')+' : '+sh('aa'),`${r.cnt.AA} : ${r.cnt.Aa} : ${r.cnt.aa}`],[exT(M,ex,'dom'),fmt(r.dom*100,0)+' %'],[exT(M,ex,'rec'),fmt(r.rec*100,0)+' %']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), L=ex.L, l=L.toLowerCase(), sh=g=>g.replace(/A/g,L).replace(/a/g,l), dom=exT(this,ex,'dom'), rec=exT(this,ex,'rec'), trait=exT(this,ex,'trait'), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const g1=sh(p.p1), g2=sh(p.p2), gm=g=>g[0]===g[1]?S('only',{a:g[0]}):S('or',{a:g[0],b:g[1]});
  out.push(S('cross',{trait,g1,g2,L,l,dom,rec}));
  out.push(S('alleles',{L,l,dom,rec}));
  out.push(S('pass',{a:gm(g1),b:gm(g2)}));
  out.push(S('boxes',{cells:r.cells.map(sh).join(', '),nd:r.cnt.AA+r.cnt.Aa,pd:fmt(r.dom*100,0),dom,nr:r.cnt.aa,pr:fmt(r.rec*100,0),rec}));
  out.push(p.p1==='Aa'&&p.p2==='Aa'?S('ratio'):p.p1==='aa'||p.p2==='aa'?S('test',{l}):S('chance'));
  out.push(S('try',{g:p.p2==='aa'?sh('Aa'):sh('aa')}));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const L=ex.L, sh=g=>g.replace(/A/g,L).replace(/a/g,L.toLowerCase()), dom=exT(this,ex,'dom'), rec=exT(this,ex,'rec');
  return [tx('t1',{L,l:L.toLowerCase(),dom,rec}),tx('t2',{g1:sh(p.p1),a:sh(p.p1)[0],b:sh(p.p1)[1],g2:sh(p.p2),c:sh(p.p2)[0],d:sh(p.p2)[1]}),
    tx('t3',{n1:r.cnt.AA,AA:sh('AA'),n2:r.cnt.Aa,Aa:sh('Aa'),n3:r.cnt.aa,aa:sh('aa'),pd:fmt(r.dom*100,0),dom,pr:fmt(r.rec*100,0),rec}),
    tx(p.p1==='Aa'&&p.p2==='Aa'?'t4.31':p.p2==='aa'||p.p1==='aa'?'t4.test':'t4.chance')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky); const L=ex.L, sh=g=>g.replace(/A/g,L).replace(/a/g,L.toLowerCase());
  const plant=(x,y,g,s)=>{ const d=g.includes('A'); c.save(); c.translate(x,y);
    if(ex.id==='height'){ const h=(d?120:55)*s; c.strokeStyle='#4caf50'; c.lineWidth=5*s; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke(); c.fillStyle='#66bb6a'; for(let k=1;k<4;k++){ c.beginPath(); c.ellipse((k%2?12:-12)*s,-h*k/4,12*s,6*s,(k%2?-0.5:0.5),0,7); c.fill(); } }
    else if(ex.id==='flower'){ c.strokeStyle='#4caf50'; c.lineWidth=4*s; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-60*s); c.stroke(); c.fillStyle=d?'#8e44ad':'#f4f4f4'; for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(Math.cos(k*1.256)*12*s,-60*s+Math.sin(k*1.256)*12*s,10*s,7*s,k*1.256,0,7); c.fill(); } c.fillStyle='#ffd54f'; c.beginPath(); c.arc(0,-60*s,6*s,0,7); c.fill(); }
    else { c.fillStyle=ex.id==='seed'?(d?'#f6d23a':'#7cb342'):'#c8b26a'; c.beginPath(); if(ex.id==='shape'&&!d){ for(let k=0;k<=24;k++){ const a=k/24*6.283, rr2=(22+(k%2?-5:3))*s; c.lineTo(Math.cos(a)*rr2,-24*s+Math.sin(a)*rr2); } } else c.arc(0,-24*s,22*s,0,7); c.fill(); }
    c.restore(); if(s>0.8) label(c,sh(g),x,y+22*s,THEME.ink,16*s); };
  plant(W*0.22,150,p.p1,1.1); plant(W*0.78-80,150,p.p2,1.1); label(c,'×',W*0.5-40,110,THEME.ink,26);
  // Punnett square
  const sx=W*0.5-190, sy=230, cs=110, g1=sh(p.p1).split(''), g2=sh(p.p2).split('');
  const ph=(t%7)/7, fill=Math.floor(clamp((ph-0.15)/0.55,0,1)*4.999);
  c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(tx('c.g2'),sx+cs*2,sy-50,cs*2+40); c.save(); c.translate(sx+cs-56,sy+cs); c.rotate(-Math.PI/2); c.fillText(tx('c.g1'),0,0,cs*2+20); c.restore();
  g2.forEach((a,j)=>label(c,a,sx+cs+cs*j+cs/2,sy-22,THEME.gold,24)); g1.forEach((a,i)=>label(c,a,sx+cs-26,sy+cs*i+cs/2,THEME.gold,24));
  for(let i=0;i<2;i++) for(let j=0;j<2;j++){ const k=i*2+j, x=sx+cs+cs*j, y=sy+cs*i; c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x,y,cs,cs);
    if(k<fill){ const gk=[g1[i],g2[j]].sort((a,b)=>a===b?0:a===a.toUpperCase()?-1:1).join(''); const dm=gk.includes(L); c.fillStyle=dm?'rgba(61,220,151,0.18)':'rgba(255,138,92,0.18)'; c.fillRect(x+2,y+2,cs-4,cs-4); label(c,gk,x+cs/2,y+28,THEME.ink,20); plant(x+cs/2,y+cs-14,dm?'A'+(gk===L+L?'A':'a'):'aa',0.5); } }
  // ratio bars
  const bx=W-250, by=250; c.fillStyle=THEME.panel; rr(c,bx-14,by-34,240,190,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText(tx('c.off'),bx,by-12,212);
  [[exT(this,ex,'dom'),r.dom,THEME.good],[exT(this,ex,'rec'),r.rec,THEME.fric]].forEach(([n,v,col],i)=>{ const y=by+20+i*62; c.fillStyle=THEME.grid; c.fillRect(bx,y,200,24); c.fillStyle=col; c.fillRect(bx,y,200*v*(fill>=4?1:fill/4),24); c.fillStyle=THEME.ink; c.fillText(n+'  '+(fill>=4?fmt(v*100,0)+' %':'…'),bx,y+44,212); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const L=ex.L, sh=g=>g.replace(/A/g,L).replace(/a/g,L.toLowerCase()), rec=exT(this,ex,'rec'), OR=tx('or');
  const cur={from:true,q:tx('q1',{g1:sh(p.p1),g2:sh(p.p2),trait:exT(this,ex,'trait'),rec}),steps:[tx('s1a',{a:sh(p.p1).split('').join(OR),b:sh(p.p2).split('').join(OR)}),tx('s1b',{list:r.cells.map(sh).join(', ')}),tx('s1c',{rec,aa:sh('aa'),n:r.cnt.aa})],ans:tx('a1',{n:r.cnt.aa,p:fmt(r.rec*100,0),rec})};
  const n=pick([400,800,1200]);
  const q2={q:tx('q2',{n}),steps:['Tt × Tt → TT, Tt, Tt, tt',tx('s2b'),`${n} ÷ 4`],ans:tx('a2',{k:n/4})};
  const q3={q:tx('q3'),steps:[tx('s3a'),tx('s3b'),tx('s3c')],ans:tx('a3')};
  const q4={q:tx('q4'),steps:[tx('s4a'),tx('s4b'),'Yy × Yy → 1 YY : 2 Yy : 1 yy'],ans:tx('a4')};
  return [cur,q2,q3,q4];
},
// a genotype in the prompt (Yy, RR …) picks the example that uses that letter
pickEx(x){ return x.geno.length?this.examples.find(e=>e.L===x.geno[0][0].toUpperCase()):null; },
parse(q,nums,setP,x){ const geno=x.geno, p=x.p, ex=x.ex, norm=g=>g[0]===g[0].toUpperCase()?(g[1]===g[1].toUpperCase()?'AA':'Aa'):'aa';
  if(geno[0]) setP('p1',norm(geno[0]),tx('p.p1')+' = '+geno[0]); if(geno[1]) setP('p2',norm(geno[1]),tx('p.p2')+' = '+geno[1]);
  const Lx=ex.L||'A', shx=g=>g.replace(/A/g,Lx).replace(/a/g,Lx.toLowerCase());
  if(!geno.length){ if(/both\s+(hybrid|heterozygous)|two\s+(hybrid|heterozygous)/.test(q)||x.has(q,x.KW.bothhybrid)){ setP('p1','Aa',tx('p.p1')+' = '+shx('Aa')); setP('p2','Aa',tx('p.p2')+' = '+shx('Aa')); }
    else if(/test cross/.test(q)||x.has(q,x.KW.testcross)){ setP('p1','Aa',tx('p.p1')+' = '+shx('Aa')); setP('p2','aa',tx('und.testcross',{g:shx('aa')})); } }
  if(geno[0]&&!geno[1]&&/self|selfed|itself/.test(q)) setP('p2',p.p1); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","Tt x Tt pea plants","height",{"p1":"Aa","p2":"Aa"}],
  ["en","test cross for purple flowers","flower",{"p1":"Aa","p2":"aa"}],
  ["en","YY x yy seed colour","seed",{"p1":"AA","p2":"aa"}],
  ["en","Rr x Rr round seeds","shape",{"p1":"Aa","p2":"Aa"}],
  ["es","Tt x Tt plantas de guisante","height",{"p1":"Aa","p2":"Aa"}],
  ["es","cruza de prueba para flores moradas","flower",{"p1":"Aa","p2":"aa"}],
  ["hi","Tt x Tt मटर के पौधे","height",{"p1":"Aa","p2":"Aa"}],
  ["hi","बैंगनी फूलों का परीक्षार्थ संकरण","flower",{"p1":"Aa","p2":"aa"}],
  ["te","Tt x Tt బఠానీ మొక్కలు","height",{"p1":"Aa","p2":"Aa"}],
  ["te","ఊదా పువ్వులకు పరీక్షా సంకరణం","flower",{"p1":"Aa","p2":"aa"}],
  ["ta","Tt x Tt பட்டாணிச் செடிகள்","height",{"p1":"Aa","p2":"Aa"}],
  ["ta","ஊதா மலர்களுக்குச் சோதனைக் கலப்பு","flower",{"p1":"Aa","p2":"aa"}],
  ["kn","Tt x Tt ಬಟಾಣಿ ಸಸ್ಯಗಳು","height",{"p1":"Aa","p2":"Aa"}],
  ["kn","ನೇರಳೆ ಹೂವುಗಳಿಗೆ ಪರೀಕ್ಷಾ ಸಂಕರಣ","flower",{"p1":"Aa","p2":"aa"}]
],
// every string, by language; keys are written without the "mendel." prefix
i18n:{
 en:{
  "sw.only":"only {a}","sw.or":"{a} or {b}","sw.cross":"Two pea plants are crossed for {trait}: parent 1 is <b>{g1}</b> and parent 2 is <b>{g2}</b> ({L} = the {dom} version, {l} = the {rec} version).","sw.alleles":"Every plant carries two copies of the gene (called <b>alleles</b>), one from each parent. The capital-letter one is <b>dominant</b>: one {L} is enough to look {dom}. To look {rec}, a plant needs two: {l}{l}.","sw.pass":"Each parent passes on just <b>one</b> copy, picked at random, like a coin toss. Parent 1 gives {a}; parent 2 gives {b}.","sw.boxes":"The 4 equally likely boxes: {cells}. So {nd} of 4 = <b>{pd} % {dom}</b> and {nr} of 4 = <b>{pr} % {rec}</b>.","sw.ratio":"This is the famous <b>3 : 1</b> ratio Mendel counted in his pea plants.","sw.test":"Crossing with a {l}{l} plant shows whether the other parent carries a hidden {l} copy.","sw.chance":"These are chances: in a real family of 4, the numbers can come out differently.","sw.try":"Try it: change parent 2 to {g} and watch the boxes in the Punnett square change.",
  "gb.n1":"Genes are not the whole story: hydrangea flowers are blue in acidic soil and pink in alkaline soil; Himalayan rabbits grow dark fur only on their cold ears, nose and paws; well-fed pea plants grow taller. Phenotype = genotype + environment.",
  "gb.nq.hyd":"Two cuttings from the same hydrangea are planted, one in acidic soil and one in alkaline soil. One flowers blue, the other pink. Is the difference caused by genes or by the environment?",
  "gb.nq.rab":"A patch of fur is shaved from a Himalayan rabbit's back and kept cold with an ice pack while it regrows. The new fur is dark. Genes or environment?",
  "gb.nq.pea":"Seeds from one pure-breeding tall pea line are grown in rich soil and in poor, dry soil. The poor-soil plants are much shorter. Genes or environment?",
  "gb.ns1":"The plants or animals compared have the same genotype",
  "gb.ns.hyd":"Soil pH changes which pigment form the petals show",
  "gb.ns.rab":"A heat-sensitive enzyme makes dark pigment only where the skin is cold",
  "gb.ns.pea":"The tall genotype can only reach full height with enough water and nutrients",
  "gb.na":"the environment: same genes, different phenotype",
  "name":"Mendel's Law of Segregation",
  "short":"Punnett square",
  "fsub":"each parent passes on ONE of its two alleles, chosen at random",
  "idea":"Each parent has two alleles for a trait; they separate into gametes, so each offspring gets one from each parent.",
  "p.p1":"parent 1","p.p2":"parent 2",
  "ex.height":"🌱 Pea height","ex.flower":"🌸 Flower colour","ex.seed":"🟡 Seed colour","ex.shape":"🔵 Seed shape",
  "height.dom":"tall","height.rec":"short","height.trait":"height",
  "flower.dom":"purple","flower.rec":"white","flower.trait":"flower colour",
  "seed.dom":"yellow","seed.rec":"green","seed.trait":"seed colour",
  "shape.dom":"round","shape.rec":"wrinkled","shape.trait":"seed shape",
  "t1":"{L} ({dom}) is dominant over {l} ({rec}): one {L} is enough to show {dom}.",
  "t2":"Parent 1 ({g1}) makes gametes {a} and {b}; parent 2 ({g2}) makes {c} and {d}.",
  "t3":"The four boxes are equally likely: {n1} {AA}, {n2} {Aa}, {n3} {aa}, so {pd} % {dom} and {pr} % {rec}.",
  "t4.31":"This is the famous 3 : 1 ratio Mendel counted in his pea plants.","t4.test":"Crossing with the recessive type is a test cross: it reveals a hidden recessive allele.",
  "t4.chance":"Ratios are chances: in a real family of 4 the numbers can differ.",
  "c.g2":"parent 2 gametes →","c.g1":"parent 1 gametes →","c.off":"Offspring",
  "q1":"On the board: {g1} × {g2} ({trait}). What fraction of the offspring will be {rec}?",
  "or":" or ",
  "s1a":"Gametes: {a} × {b}",
  "s1b":"Punnett boxes: {list}",
  "s1c":"{rec} needs two recessive alleles ({aa}): {n} of 4 boxes",
  "a1":"{n}/4 = {p} % {rec}",
  "q2":"Two tall pea plants, both Tt, are crossed and give {n} seedlings. About how many will be short?",
  "s2b":"Short = tt = 1 in 4",
  "a2":"About {k} short plants",
  "q3":"A purple-flowered plant is crossed with a white one (pp). Half the offspring are white. What was the purple parent's genotype?",
  "s3a":"White offspring (pp) must get a p from each parent",
  "s3b":"So the purple parent carries p: it is Pp",
  "s3c":"Check: Pp × pp → Pp, Pp, pp, pp = 1 : 1",
  "a3":"Pp (heterozygous)",
  "q4":"YY (yellow) × yy (green) peas. What do the offspring look like, and what happens if two of them are crossed?",
  "s4a":"YY × yy → all Yy",
  "s4b":"Y is dominant, so all are yellow",
  "a4":"All yellow; then 3 yellow : 1 green",
  "und.testcross":"test cross with {g}"
 },
 es:{
  "sw.only":"solo {a}","sw.or":"{a} o {b}","sw.cross":"Se cruzan dos plantas de guisante por su {trait}: el progenitor 1 es <b>{g1}</b> y el progenitor 2 es <b>{g2}</b> ({L} = la versión {dom}, {l} = la versión {rec}).","sw.alleles":"Cada planta lleva dos copias del gen (llamadas <b>alelos</b>), una de cada progenitor. La de letra mayúscula es <b>dominante</b>: basta un {L} para que la planta sea {dom}. Para ser {rec}, la planta necesita dos: {l}{l}.","sw.pass":"Cada progenitor pasa solo <b>una</b> copia, elegida al azar, como al lanzar una moneda. El progenitor 1 da {a}; el progenitor 2 da {b}.","sw.boxes":"Las 4 casillas igual de probables: {cells}. Así que {nd} de 4 = <b>{pd} % {dom}</b> y {nr} de 4 = <b>{pr} % {rec}</b>.","sw.ratio":"Esta es la famosa proporción <b>3 : 1</b> que Mendel contó en sus plantas de guisante.","sw.test":"Cruzar con una planta {l}{l} muestra si el otro progenitor lleva una copia {l} escondida.","sw.chance":"Son probabilidades: en una familia real de 4, los números pueden salir distintos.","sw.try":"Pruébalo: cambia el progenitor 2 a {g} y mira cómo cambian las casillas del cuadro de Punnett.",
  "gb.n1":"Los genes no lo explican todo: las hortensias dan flores azules en suelo ácido y rosas en suelo alcalino; los conejos himalayos tienen pelo oscuro solo en orejas, nariz y patas, que están frías; los guisantes bien nutridos crecen más. Fenotipo = genotipo + ambiente.",
  "gb.nq.hyd":"Dos esquejes de la misma hortensia se plantan, uno en suelo ácido y otro en suelo alcalino. Uno florece azul y el otro rosa. ¿La diferencia se debe a los genes o al ambiente?",
  "gb.nq.rab":"Se afeita una zona del lomo de un conejo himalayo y se mantiene fría con hielo mientras el pelo vuelve a crecer. El pelo nuevo es oscuro. ¿Genes o ambiente?",
  "gb.nq.pea":"Semillas de una línea pura de guisantes altos se cultivan en suelo rico y en suelo pobre y seco. Las del suelo pobre son mucho más bajas. ¿Genes o ambiente?",
  "gb.ns1":"Los organismos comparados tienen el mismo genotipo",
  "gb.ns.hyd":"El pH del suelo cambia la forma del pigmento de los pétalos",
  "gb.ns.rab":"Una enzima sensible al calor solo fabrica pigmento oscuro donde la piel está fría",
  "gb.ns.pea":"El genotipo alto solo alcanza su altura con suficiente agua y nutrientes",
  "gb.na":"el ambiente: mismos genes, distinto fenotipo",
  "name":"Ley de segregación de Mendel",
  "short":"Cuadro de Punnett",
  "fsub":"cada progenitor transmite UNO de sus dos alelos, elegido al azar",
  "idea":"Cada progenitor tiene dos alelos para un rasgo; se separan en los gametos, así que cada descendiente recibe uno de cada progenitor.",
  "p.p1":"progenitor 1","p.p2":"progenitor 2",
  "ex.height":"🌱 Altura del guisante","ex.flower":"🌸 Color de la flor","ex.seed":"🟡 Color de la semilla","ex.shape":"🔵 Forma de la semilla",
  "height.dom":"alta","height.rec":"baja","height.trait":"altura",
  "flower.dom":"morada","flower.rec":"blanca","flower.trait":"color de la flor",
  "seed.dom":"amarilla","seed.rec":"verde","seed.trait":"color de la semilla",
  "shape.dom":"lisa","shape.rec":"rugosa","shape.trait":"forma de la semilla",
  "t1":"{L} ({dom}) es dominante sobre {l} ({rec}): basta un {L} para que sea {dom}.",
  "t2":"El progenitor 1 ({g1}) forma gametos {a} y {b}; el progenitor 2 ({g2}) forma {c} y {d}.",
  "t3":"Las cuatro casillas son igual de probables: {n1} {AA}, {n2} {Aa}, {n3} {aa}, así que {pd} % {dom} y {pr} % {rec}.",
  "t4.31":"Esta es la famosa proporción 3 : 1 que Mendel contó en sus plantas de guisante.","t4.test":"Cruzar con el tipo recesivo es una cruza de prueba: revela un alelo recesivo oculto.",
  "t4.chance":"Las proporciones son probabilidades: en una familia real de 4 los números pueden variar.",
  "c.g2":"gametos del progenitor 2 →","c.g1":"gametos del progenitor 1 →","c.off":"Descendencia",
  "q1":"En la pizarra: {g1} × {g2} ({trait}). ¿Qué fracción de la descendencia será {rec}?",
  "or":" o ",
  "s1a":"Gametos: {a} × {b}",
  "s1b":"Casillas de Punnett: {list}",
  "s1c":"Para ser {rec} se necesitan dos alelos recesivos ({aa}): {n} de 4 casillas",
  "a1":"{n}/4 = {p} % {rec}",
  "q2":"Se cruzan dos plantas de guisante altas, ambas Tt, y dan {n} plántulas. Aproximadamente, ¿cuántas serán bajas?",
  "s2b":"Baja = tt = 1 de cada 4",
  "a2":"Unas {k} plantas bajas",
  "q3":"Una planta de flores moradas se cruza con una de flores blancas (pp). La mitad de la descendencia es blanca. ¿Cuál era el genotipo del progenitor morado?",
  "s3a":"La descendencia blanca (pp) debe recibir una p de cada progenitor",
  "s3b":"Entonces el progenitor morado lleva p: es Pp",
  "s3c":"Comprobación: Pp × pp → Pp, Pp, pp, pp = 1 : 1",
  "a3":"Pp (heterocigoto)",
  "q4":"Guisantes YY (amarillos) × yy (verdes). ¿Cómo es la descendencia y qué pasa si se cruzan dos de ellos?",
  "s4a":"YY × yy → todos Yy",
  "s4b":"Y es dominante, así que todos son amarillos",
  "a4":"Todos amarillos; después, 3 amarillos : 1 verde",
  "und.testcross":"cruza de prueba con {g}"
 },
 hi:{
  "sw.only":"सिर्फ़ {a}","sw.or":"{a} या {b}","sw.cross":"{trait} के लिए मटर के दो पौधों का संकरण किया जाता है: जनक 1 <b>{g1}</b> है और जनक 2 <b>{g2}</b> है ({L} = {dom} रूप, {l} = {rec} रूप)।","sw.alleles":"हर पौधे में जीन की दो प्रतियाँ होती हैं (इन्हें <b>युग्मविकल्पी</b> कहते हैं), हर जनक से एक। बड़े अक्षर वाली <b>प्रभावी</b> होती है: {dom} दिखने के लिए एक {L} काफ़ी है। {rec} दिखने के लिए पौधे को दोनों चाहिए: {l}{l}।","sw.pass":"हर जनक सिर्फ़ <b>एक</b> प्रति आगे देता है, सिक्का उछालने की तरह बेतरतीब चुनी हुई। जनक 1 देता है {a}; जनक 2 देता है {b}।","sw.boxes":"4 बराबर संभावना वाले खाने: {cells}। इसलिए 4 में से {nd} = <b>{pd} % {dom}</b> और 4 में से {nr} = <b>{pr} % {rec}</b>।","sw.ratio":"यही वह मशहूर <b>3 : 1</b> अनुपात है जो मेंडल ने अपने मटर के पौधों में गिना था।","sw.test":"{l}{l} पौधे से संकरण करने पर पता चलता है कि दूसरे जनक में कोई छिपी {l} प्रति है या नहीं।","sw.chance":"ये संभावनाएँ हैं: 4 की असली संतानों में संख्याएँ अलग आ सकती हैं।","sw.try":"करके देखिए: जनक 2 को {g} कीजिए और पनेट वर्ग के खानों को बदलते देखिए।",
  "gb.n1":"जीन ही सब कुछ नहीं: हाइड्रेंजिया के फूल अम्लीय मिट्टी में नीले और क्षारीय मिट्टी में गुलाबी होते हैं; हिमालयी खरगोश के केवल ठंडे कान, नाक और पंजों पर काले बाल उगते हैं; अच्छा पोषण पाए मटर के पौधे अधिक लंबे होते हैं। लक्षणप्ररूप = जीनप्ररूप + पर्यावरण।",
  "gb.nq.hyd":"एक ही हाइड्रेंजिया की दो कलमें लगाई जाती हैं, एक अम्लीय और एक क्षारीय मिट्टी में। एक में नीले, दूसरे में गुलाबी फूल आते हैं। अंतर जीन के कारण है या पर्यावरण के?",
  "gb.nq.rab":"हिमालयी खरगोश की पीठ का एक भाग मूँड़कर बाल दोबारा उगते समय बर्फ़ से ठंडा रखा जाता है। नए बाल काले उगते हैं। जीन या पर्यावरण?",
  "gb.nq.pea":"एक शुद्ध लंबी मटर किस्म के बीज उपजाऊ मिट्टी और कमज़ोर सूखी मिट्टी में उगाए जाते हैं। कमज़ोर मिट्टी के पौधे बहुत छोटे रहते हैं। जीन या पर्यावरण?",
  "gb.ns1":"तुलना किए गए जीवों का जीनप्ररूप एक ही है",
  "gb.ns.hyd":"मिट्टी का pH पंखुड़ियों के वर्णक का रूप बदलता है",
  "gb.ns.rab":"ताप-संवेदी एंज़ाइम केवल ठंडी त्वचा पर काला वर्णक बनाता है",
  "gb.ns.pea":"लंबा जीनप्ररूप पर्याप्त पानी और पोषण से ही पूरी ऊँचाई पाता है",
  "gb.na":"पर्यावरण: वही जीन, अलग लक्षणप्ररूप",
  "name":"मेंडल का पृथक्करण का नियम",
  "short":"पनेट वर्ग",
  "fsub":"हर जनक अपने दो युग्मविकल्पियों में से कोई एक, यादृच्छिक रूप से, आगे देता है",
  "idea":"हर जनक में किसी लक्षण के दो युग्मविकल्पी होते हैं; युग्मक बनते समय ये अलग हो जाते हैं, इसलिए हर संतान को प्रत्येक जनक से एक मिलता है।",
  "p.p1":"जनक 1","p.p2":"जनक 2",
  "ex.height":"🌱 मटर की ऊँचाई","ex.flower":"🌸 फूल का रंग","ex.seed":"🟡 बीज का रंग","ex.shape":"🔵 बीज का आकार",
  "height.dom":"लंबा","height.rec":"बौना","height.trait":"पौधे की ऊँचाई",
  "flower.dom":"बैंगनी","flower.rec":"सफ़ेद","flower.trait":"फूल का रंग",
  "seed.dom":"पीला","seed.rec":"हरा","seed.trait":"बीज का रंग",
  "shape.dom":"गोल","shape.rec":"झुर्रीदार","shape.trait":"बीज का आकार",
  "t1":"{L} ({dom}), {l} ({rec}) पर प्रभावी है: {dom} लक्षण दिखाने के लिए एक {L} काफ़ी है।",
  "t2":"जनक 1 ({g1}) के युग्मक {a} और {b} होते हैं; जनक 2 ({g2}) के {c} और {d}।",
  "t3":"चारों खाने समान रूप से संभव हैं: {n1} {AA}, {n2} {Aa}, {n3} {aa}, इसलिए {pd} % {dom} और {pr} % {rec}।",
  "t4.31":"यही वह प्रसिद्ध 3 : 1 अनुपात है जो मेंडल ने अपने मटर के पौधों में गिना था।","t4.test":"अप्रभावी प्रकार से संकरण को परीक्षार्थ संकरण कहते हैं: यह छिपे हुए अप्रभावी युग्मविकल्पी को प्रकट करता है।",
  "t4.chance":"अनुपात संभावनाएँ हैं: 4 संतानों वाले असली परिवार में संख्याएँ अलग हो सकती हैं।",
  "c.g2":"जनक 2 के युग्मक →","c.g1":"जनक 1 के युग्मक →","c.off":"संतति",
  "q1":"बोर्ड पर: {g1} × {g2} ({trait})। संतति का कितना भाग {rec} होगा?",
  "or":" या ",
  "s1a":"युग्मक: {a} × {b}",
  "s1b":"पनेट वर्ग के खाने: {list}",
  "s1c":"{rec} होने के लिए दो अप्रभावी युग्मविकल्पी ({aa}) चाहिए: 4 में से {n} खाने",
  "a1":"{n}/4 = {p} % {rec}",
  "q2":"दो लंबे मटर के पौधों (दोनों Tt) का संकरण कराने पर {n} पौधे मिलते हैं। लगभग कितने बौने होंगे?",
  "s2b":"बौना = tt = 4 में से 1",
  "a2":"लगभग {k} बौने पौधे",
  "q3":"बैंगनी फूल वाले एक पौधे का संकरण सफ़ेद फूल वाले (pp) पौधे से कराया जाता है। आधी संतति सफ़ेद है। बैंगनी जनक का जीनोटाइप क्या था?",
  "s3a":"सफ़ेद संतति (pp) को हर जनक से एक p मिलना चाहिए",
  "s3b":"इसलिए बैंगनी जनक में p है: वह Pp है",
  "s3c":"जाँच: Pp × pp → Pp, Pp, pp, pp = 1 : 1",
  "a3":"Pp (विषमयुग्मजी)",
  "q4":"YY (पीले) × yy (हरे) मटर। संतति कैसी दिखेगी, और उनमें से दो का संकरण कराने पर क्या होगा?",
  "s4a":"YY × yy → सभी Yy",
  "s4b":"Y प्रभावी है, इसलिए सभी पीले हैं",
  "a4":"सभी पीले; फिर 3 पीले : 1 हरा",
  "und.testcross":"{g} के साथ परीक्षार्थ संकरण"
 },
 te:{
  "sw.only":"కేవలం {a}","sw.or":"{a} లేదా {b}","sw.cross":"{trait} కోసం రెండు బఠాణీ మొక్కలను సంకరం చేస్తారు: జనకం 1 <b>{g1}</b>, జనకం 2 <b>{g2}</b> ({L} = {dom} రూపం, {l} = {rec} రూపం).","sw.alleles":"ప్రతి మొక్కలో జన్యువుకు రెండు ప్రతులు ఉంటాయి (వీటిని <b>యుగ్మ వికల్పాలు</b> అంటారు), ఒక్కో జనకం నుంచి ఒకటి. పెద్ద అక్షరం ఉన్నది <b>బహిర్గతం</b>: {dom} గా కనిపించడానికి ఒక్క {L} చాలు. {rec} గా కనిపించడానికి మొక్కకు రెండూ కావాలి: {l}{l}.","sw.pass":"ప్రతి జనకం కేవలం <b>ఒక</b> ప్రతినే అందిస్తుంది, నాణెం ఎగరేసినట్లు యాదృచ్ఛికంగా. జనకం 1 ఇచ్చేది {a}; జనకం 2 ఇచ్చేది {b}.","sw.boxes":"సమాన అవకాశం ఉన్న 4 గళ్లు: {cells}. కాబట్టి 4 లో {nd} = <b>{pd} % {dom}</b>, 4 లో {nr} = <b>{pr} % {rec}</b>.","sw.ratio":"ఇదే మెండల్ తన బఠాణీ మొక్కలలో లెక్కించిన ప్రసిద్ధ <b>3 : 1</b> నిష్పత్తి.","sw.test":"{l}{l} మొక్కతో సంకరం చేస్తే మరో జనకంలో దాగిన {l} ప్రతి ఉందో లేదో తెలుస్తుంది.","sw.chance":"ఇవి అవకాశాలు: నిజమైన 4 సంతతిలో సంఖ్యలు వేరుగా రావచ్చు.","sw.try":"ప్రయత్నించండి: జనకం 2 ను {g} గా మార్చి పన్నెట్ చతురస్రంలోని గళ్లు మారడం చూడండి.",
  "gb.n1":"జన్యువులే అన్నీ కాదు: హైడ్రాంజియా పువ్వులు ఆమ్ల నేలలో నీలం, క్షార నేలలో గులాబీ; హిమాలయ కుందేళ్ళకు చల్లని చెవులు, ముక్కు, పాదాలపైనే నల్లని బొచ్చు; బాగా పోషణ పొందిన బఠానీ మొక్కలు ఎక్కువ పొడవు పెరుగుతాయి. దృశ్యరూపం = జన్యురూపం + పర్యావరణం.",
  "gb.nq.hyd":"ఒకే హైడ్రాంజియా నుండి రెండు కొమ్మలు నాటారు, ఒకటి ఆమ్ల నేలలో, ఒకటి క్షార నేలలో. ఒకదానికి నీలం, మరొకదానికి గులాబీ పువ్వులు. తేడా జన్యువుల వల్లా, పర్యావరణం వల్లా?",
  "gb.nq.rab":"హిమాలయ కుందేలు వీపుపై కొంత బొచ్చు గొరిగి, మళ్ళీ పెరిగేటప్పుడు మంచుతో చల్లగా ఉంచారు. కొత్త బొచ్చు నల్లగా పెరిగింది. జన్యువులా, పర్యావరణమా?",
  "gb.nq.pea":"ఒక శుద్ధ పొడవు బఠానీ రకం విత్తనాలను సారవంతమైన నేలలో, పేద పొడి నేలలో పెంచారు. పేద నేల మొక్కలు చాలా పొట్టిగా ఉన్నాయి. జన్యువులా, పర్యావరణమా?",
  "gb.ns1":"పోల్చిన జీవుల జన్యురూపం ఒక్కటే",
  "gb.ns.hyd":"నేల pH రేకల వర్ణద్రవ్య రూపాన్ని మారుస్తుంది",
  "gb.ns.rab":"ఉష్ణ-సున్నిత ఎంజైమ్ చల్లని చర్మంపైనే నల్ల వర్ణద్రవ్యం తయారుచేస్తుంది",
  "gb.ns.pea":"పొడవు జన్యురూపం తగినంత నీరు, పోషకాలతోనే పూర్తి ఎత్తు చేరుతుంది",
  "gb.na":"పర్యావరణం: ఒకే జన్యువులు, వేర్వేరు దృశ్యరూపం",
  "name":"మెండల్ పృథక్కరణ సూత్రం",
  "short":"పన్నెట్ చతురస్రం",
  "fsub":"ప్రతి జనకం తన రెండు యుగ్మ వికల్పాలలో ఒకదాన్ని యాదృచ్ఛికంగా అందిస్తుంది",
  "idea":"ప్రతి జనకంలో ఒక లక్షణానికి రెండు యుగ్మ వికల్పాలు ఉంటాయి; సంయోగబీజాలు ఏర్పడేటప్పుడు అవి విడిపోతాయి, కాబట్టి ప్రతి సంతతికి ఒక్కో జనకం నుండి ఒకటి వస్తుంది.",
  "p.p1":"జనకం 1","p.p2":"జనకం 2",
  "ex.height":"🌱 బఠానీ మొక్క ఎత్తు","ex.flower":"🌸 పువ్వు రంగు","ex.seed":"🟡 విత్తనం రంగు","ex.shape":"🔵 విత్తనం ఆకారం",
  "height.dom":"పొడవు","height.rec":"పొట్టి","height.trait":"మొక్క ఎత్తు",
  "flower.dom":"ఊదా","flower.rec":"తెలుపు","flower.trait":"పువ్వు రంగు",
  "seed.dom":"పసుపు","seed.rec":"ఆకుపచ్చ","seed.trait":"విత్తనం రంగు",
  "shape.dom":"గుండ్రని","shape.rec":"ముడతలు","shape.trait":"విత్తనం ఆకారం",
  "t1":"{L} ({dom}) లక్షణం {l} ({rec}) పై బహిర్గతం: {dom} లక్షణం కనిపించడానికి ఒక్క {L} చాలు.",
  "t2":"జనకం 1 ({g1}) {a}, {b} సంయోగబీజాలను ఏర్పరుస్తుంది; జనకం 2 ({g2}) {c}, {d} లను ఏర్పరుస్తుంది.",
  "t3":"నాలుగు గడులకూ సమాన సంభావ్యత: {n1} {AA}, {n2} {Aa}, {n3} {aa}, కాబట్టి {pd} % {dom}, {pr} % {rec}.",
  "t4.31":"మెండల్ తన బఠానీ మొక్కలలో లెక్కించిన ప్రసిద్ధ 3 : 1 నిష్పత్తి ఇదే.","t4.test":"అంతర్గత రకంతో సంకరణం పరీక్షా సంకరణం: ఇది దాగి ఉన్న అంతర్గత యుగ్మ వికల్పాన్ని బయటపెడుతుంది.",
  "t4.chance":"నిష్పత్తులు సంభావ్యతలు మాత్రమే: 4 సంతతులున్న నిజమైన కుటుంబంలో సంఖ్యలు మారవచ్చు.",
  "c.g2":"జనకం 2 సంయోగబీజాలు →","c.g1":"జనకం 1 సంయోగబీజాలు →","c.off":"సంతతి",
  "q1":"బోర్డుపై: {g1} × {g2} ({trait}). సంతతిలో ఎంత భాగం {rec} గా ఉంటుంది?",
  "or":" లేదా ",
  "s1a":"సంయోగబీజాలు: {a} × {b}",
  "s1b":"పన్నెట్ గడులు: {list}",
  "s1c":"{rec} కావడానికి రెండు అంతర్గత యుగ్మ వికల్పాలు ({aa}) కావాలి: 4 లో {n} గడులు",
  "a1":"{n}/4 = {p} % {rec}",
  "q2":"రెండు పొడవైన బఠానీ మొక్కలను (రెండూ Tt) సంకరణం చేస్తే {n} మొలకలు వచ్చాయి. సుమారు ఎన్ని పొట్టివి?",
  "s2b":"పొట్టి = tt = 4 లో 1",
  "a2":"సుమారు {k} పొట్టి మొక్కలు",
  "q3":"ఊదా పువ్వుల మొక్కను తెల్ల పువ్వుల (pp) మొక్కతో సంకరణం చేశారు. సంతతిలో సగం తెల్లవి. ఊదా జనకం జన్యురూపం ఏమిటి?",
  "s3a":"తెల్ల సంతతి (pp) కి ప్రతి జనకం నుండి ఒక p రావాలి",
  "s3b":"కాబట్టి ఊదా జనకంలో p ఉంది: అది Pp",
  "s3c":"సరిచూడండి: Pp × pp → Pp, Pp, pp, pp = 1 : 1",
  "a3":"Pp (విషమయుగ్మజం)",
  "q4":"YY (పసుపు) × yy (ఆకుపచ్చ) బఠానీలు. సంతతి ఎలా ఉంటుంది, వాటిలో రెండింటిని సంకరణం చేస్తే ఏమవుతుంది?",
  "s4a":"YY × yy → అన్నీ Yy",
  "s4b":"Y బహిర్గతం, కాబట్టి అన్నీ పసుపు",
  "a4":"అన్నీ పసుపు; తర్వాత 3 పసుపు : 1 ఆకుపచ్చ",
  "und.testcross":"{g} తో పరీక్షా సంకరణం"
 },
 ta:{
  "sw.only":"{a} மட்டும்","sw.or":"{a} அல்லது {b}","sw.cross":"{trait} பண்புக்காக இரண்டு பட்டாணிச் செடிகள் கலப்பு செய்யப்படுகின்றன: பெற்றோர் 1 <b>{g1}</b>, பெற்றோர் 2 <b>{g2}</b> ({L} = {dom} வடிவம், {l} = {rec} வடிவம்).","sw.alleles":"ஒவ்வொரு செடியிலும் மரபணுவின் இரண்டு நகல்கள் உள்ளன (இவை <b>அல்லீல்கள்</b>), ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒன்று. பெரிய எழுத்து உள்ளது <b>ஓங்கு</b> தன்மை கொண்டது: {dom} ஆகத் தோன்ற ஒரு {L} போதும். {rec} ஆகத் தோன்ற செடிக்கு இரண்டும் தேவை: {l}{l}.","sw.pass":"ஒவ்வொரு பெற்றோரும் <b>ஒரே ஒரு</b> நகலைத்தான் தருகிறார், நாணயம் சுண்டுவது போலத் தற்செயலாக. பெற்றோர் 1 தருவது {a}; பெற்றோர் 2 தருவது {b}.","sw.boxes":"சம வாய்ப்புள்ள 4 கட்டங்கள்: {cells}. எனவே 4 இல் {nd} = <b>{pd} % {dom}</b>, 4 இல் {nr} = <b>{pr} % {rec}</b>.","sw.ratio":"இதுவே மெண்டல் தன் பட்டாணிச் செடிகளில் எண்ணிய புகழ்பெற்ற <b>3 : 1</b> விகிதம்.","sw.test":"{l}{l} செடியுடன் கலப்பு செய்தால் மற்ற பெற்றோரிடம் மறைந்த {l} நகல் உள்ளதா என்று தெரியும்.","sw.chance":"இவை வாய்ப்புகள்: உண்மையான 4 சந்ததிகளில் எண்கள் வேறுபடலாம்.","sw.try":"முயன்று பாருங்கள்: பெற்றோர் 2 ஐ {g} ஆக மாற்றி, பன்னெட் கட்டத்தின் கட்டங்கள் மாறுவதைப் பாருங்கள்.",
  "gb.n1":"மரபணுக்கள் மட்டுமே எல்லாம் அல்ல: ஹைட்ரேஞ்சியா மலர்கள் அமில மண்ணில் நீலமும் கார மண்ணில் இளஞ்சிவப்பும்; இமாலய முயல்களுக்குக் குளிர்ந்த காது, மூக்கு, பாதங்களில் மட்டும் கருமை முடி; நல்ல ஊட்டம் பெற்ற பட்டாணிச் செடிகள் உயரமாக வளர்கின்றன. புறத்தோற்றவகையம் = மரபணுவகையம் + சூழல்.",
  "gb.nq.hyd":"ஒரே ஹைட்ரேஞ்சியாவின் இரண்டு போத்துகள் நடப்படுகின்றன, ஒன்று அமில மண்ணில், ஒன்று கார மண்ணில். ஒன்றில் நீல, மற்றதில் இளஞ்சிவப்பு மலர்கள். வேறுபாடு மரபணுக்களாலா, சூழலாலா?",
  "gb.nq.rab":"இமாலய முயலின் முதுகில் ஒரு பகுதி முடி மழிக்கப்பட்டு, மீண்டும் வளரும்போது பனிக்கட்டியால் குளிராக வைக்கப்படுகிறது. புதிய முடி கருமையாக வளர்கிறது. மரபணுக்களா, சூழலா?",
  "gb.nq.pea":"ஒரு தூய நெட்டைப் பட்டாணி வரிசையின் விதைகள் வளமான மண்ணிலும் வறண்ட மோசமான மண்ணிலும் வளர்க்கப்படுகின்றன. மோசமான மண் செடிகள் மிகக் குட்டை. மரபணுக்களா, சூழலா?",
  "gb.ns1":"ஒப்பிட்ட உயிரினங்களுக்கு ஒரே மரபணுவகையம்",
  "gb.ns.hyd":"மண்ணின் pH இதழ் நிறமியின் வடிவத்தை மாற்றுகிறது",
  "gb.ns.rab":"வெப்பம் உணரும் நொதி குளிர்ந்த தோலில் மட்டும் கருநிறமியை உருவாக்குகிறது",
  "gb.ns.pea":"நெட்டை மரபணுவகையம் போதுமான நீர், ஊட்டத்துடன் மட்டுமே முழு உயரம் அடைகிறது",
  "gb.na":"சூழல்: ஒரே மரபணுக்கள், வேறு புறத்தோற்றம்",
  "name":"மெண்டலின் தனித்துப் பிரிதல் விதி",
  "short":"பன்னெட் கட்டம்",
  "fsub":"ஒவ்வொரு பெற்றோரும் தன் இரண்டு அல்லீல்களில் ஒன்றைத் தற்செயலாகக் கடத்துகிறது",
  "idea":"ஒவ்வொரு பெற்றோரிடமும் ஒரு பண்புக்கு இரண்டு அல்லீல்கள் உள்ளன; இனச்செல்கள் உருவாகும்போது அவை பிரிகின்றன, எனவே ஒவ்வொரு சந்ததியும் ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒன்றைப் பெறுகிறது.",
  "p.p1":"பெற்றோர் 1","p.p2":"பெற்றோர் 2",
  "ex.height":"🌱 பட்டாணிச் செடி உயரம்","ex.flower":"🌸 மலர் நிறம்","ex.seed":"🟡 விதை நிறம்","ex.shape":"🔵 விதை வடிவம்",
  "height.dom":"நெட்டை","height.rec":"குட்டை","height.trait":"செடி உயரம்",
  "flower.dom":"ஊதா","flower.rec":"வெள்ளை","flower.trait":"மலர் நிறம்",
  "seed.dom":"மஞ்சள்","seed.rec":"பச்சை","seed.trait":"விதை நிறம்",
  "shape.dom":"உருண்டை","shape.rec":"சுருங்கிய","shape.trait":"விதை வடிவம்",
  "t1":"{L} ({dom}) பண்பு {l} ({rec}) மீது ஓங்கு தன்மை கொண்டது: {dom} பண்பு தோன்ற ஒரு {L} போதும்.",
  "t2":"பெற்றோர் 1 ({g1}) {a}, {b} இனச்செல்களை உருவாக்குகிறது; பெற்றோர் 2 ({g2}) {c}, {d} ஐ உருவாக்குகிறது.",
  "t3":"நான்கு கட்டங்களும் சம வாய்ப்புள்ளவை: {n1} {AA}, {n2} {Aa}, {n3} {aa}, எனவே {pd} % {dom}, {pr} % {rec}.",
  "t4.31":"மெண்டல் தன் பட்டாணிச் செடிகளில் எண்ணிய புகழ்பெற்ற 3 : 1 விகிதம் இதுதான்.","t4.test":"ஒடுங்கு வகையுடன் கலப்பது சோதனைக் கலப்பு: இது மறைந்திருக்கும் ஒடுங்கு அல்லீலை வெளிப்படுத்துகிறது.",
  "t4.chance":"விகிதங்கள் வாய்ப்புகள் மட்டுமே: 4 சந்ததிகள் கொண்ட உண்மைக் குடும்பத்தில் எண்கள் மாறலாம்.",
  "c.g2":"பெற்றோர் 2 இனச்செல்கள் →","c.g1":"பெற்றோர் 1 இனச்செல்கள் →","c.off":"சந்ததி",
  "q1":"பலகையில்: {g1} × {g2} ({trait}). சந்ததியில் எந்தப் பின்னப் பகுதி {rec} ஆக இருக்கும்?",
  "or":" அல்லது ",
  "s1a":"இனச்செல்கள்: {a} × {b}",
  "s1b":"பன்னெட் கட்டங்கள்: {list}",
  "s1c":"{rec} ஆக இரண்டு ஒடுங்கு அல்லீல்கள் ({aa}) தேவை: 4 இல் {n} கட்டங்கள்",
  "a1":"{n}/4 = {p} % {rec}",
  "q2":"இரண்டு நெட்டைப் பட்டாணிச் செடிகளை (இரண்டும் Tt) கலப்பு செய்தால் {n} நாற்றுகள் கிடைக்கின்றன. ஏறக்குறைய எத்தனை குட்டையாக இருக்கும்?",
  "s2b":"குட்டை = tt = 4 இல் 1",
  "a2":"சுமார் {k} குட்டைச் செடிகள்",
  "q3":"ஊதா மலர்ச் செடி ஒன்று வெள்ளை மலர்ச் செடியுடன் (pp) கலப்பு செய்யப்படுகிறது. சந்ததியில் பாதி வெள்ளை. ஊதா பெற்றோரின் மரபணுவகையம் என்ன?",
  "s3a":"வெள்ளைச் சந்ததி (pp) ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒரு p பெற வேண்டும்",
  "s3b":"எனவே ஊதா பெற்றோரிடம் p உள்ளது: அது Pp",
  "s3c":"சரிபார்ப்பு: Pp × pp → Pp, Pp, pp, pp = 1 : 1",
  "a3":"Pp (இருவேறு அல்லீல்கள் கொண்டது)",
  "q4":"YY (மஞ்சள்) × yy (பச்சை) பட்டாணிகள். சந்ததி எப்படி இருக்கும், அவற்றில் இரண்டைக் கலப்பு செய்தால் என்ன நடக்கும்?",
  "s4a":"YY × yy → எல்லாம் Yy",
  "s4b":"Y ஓங்கு தன்மை கொண்டது, எனவே எல்லாம் மஞ்சள்",
  "a4":"எல்லாம் மஞ்சள்; பிறகு 3 மஞ்சள் : 1 பச்சை",
  "und.testcross":"{g} உடன் சோதனைக் கலப்பு"
 },
 kn:{
  "sw.only":"ಕೇವಲ {a}","sw.or":"{a} ಅಥವಾ {b}","sw.cross":"{trait} ಗಾಗಿ ಎರಡು ಬಟಾಣಿ ಸಸ್ಯಗಳನ್ನು ಸಂಕರಿಸಲಾಗುತ್ತದೆ: ಪೋಷಕ 1 <b>{g1}</b>, ಪೋಷಕ 2 <b>{g2}</b> ({L} = {dom} ರೂಪ, {l} = {rec} ರೂಪ).","sw.alleles":"ಪ್ರತಿ ಸಸ್ಯದಲ್ಲಿ ವಂಶವಾಹಿಯ ಎರಡು ಪ್ರತಿಗಳಿರುತ್ತವೆ (ಇವು <b>ಆಲೀಲ್‌ಗಳು</b>), ಪ್ರತಿ ಪೋಷಕದಿಂದ ಒಂದು. ದೊಡ್ಡ ಅಕ್ಷರದ್ದು <b>ಪ್ರಬಲ</b>: {dom} ಆಗಿ ಕಾಣಲು ಒಂದು {L} ಸಾಕು. {rec} ಆಗಿ ಕಾಣಲು ಸಸ್ಯಕ್ಕೆ ಎರಡೂ ಬೇಕು: {l}{l}.","sw.pass":"ಪ್ರತಿ ಪೋಷಕ ಕೇವಲ <b>ಒಂದು</b> ಪ್ರತಿಯನ್ನು ಮಾತ್ರ ಕೊಡುತ್ತದೆ, ನಾಣ್ಯ ಚಿಮ್ಮಿದಂತೆ ಯಾದೃಚ್ಛಿಕವಾಗಿ. ಪೋಷಕ 1 ಕೊಡುವುದು {a}; ಪೋಷಕ 2 ಕೊಡುವುದು {b}.","sw.boxes":"ಸಮಾನ ಸಾಧ್ಯತೆಯ 4 ಚೌಕಗಳು: {cells}. ಆದ್ದರಿಂದ 4 ರಲ್ಲಿ {nd} = <b>{pd} % {dom}</b>, 4 ರಲ್ಲಿ {nr} = <b>{pr} % {rec}</b>.","sw.ratio":"ಇದೇ ಮೆಂಡೆಲ್ ತನ್ನ ಬಟಾಣಿ ಸಸ್ಯಗಳಲ್ಲಿ ಎಣಿಸಿದ ಪ್ರಸಿದ್ಧ <b>3 : 1</b> ಅನುಪಾತ.","sw.test":"{l}{l} ಸಸ್ಯದೊಂದಿಗೆ ಸಂಕರಿಸಿದರೆ ಇನ್ನೊಂದು ಪೋಷಕದಲ್ಲಿ ಅಡಗಿದ {l} ಪ್ರತಿ ಇದೆಯೇ ಎಂದು ತಿಳಿಯುತ್ತದೆ.","sw.chance":"ಇವು ಸಾಧ್ಯತೆಗಳು: ನಿಜವಾದ 4 ಸಂತತಿಗಳಲ್ಲಿ ಸಂಖ್ಯೆಗಳು ಬೇರೆಯಾಗಬಹುದು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಪೋಷಕ 2 ಅನ್ನು {g} ಗೆ ಬದಲಿಸಿ, ಪನೆಟ್ ಚೌಕದ ಚೌಕಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "gb.n1":"ಜೀನ್‌ಗಳೇ ಎಲ್ಲವಲ್ಲ: ಹೈಡ್ರಾಂಜಿಯಾ ಹೂವುಗಳು ಆಮ್ಲೀಯ ಮಣ್ಣಿನಲ್ಲಿ ನೀಲಿ, ಪ್ರತ್ಯಾಮ್ಲೀಯ ಮಣ್ಣಿನಲ್ಲಿ ಗುಲಾಬಿ; ಹಿಮಾಲಯನ್ ಮೊಲಕ್ಕೆ ತಣ್ಣನೆಯ ಕಿವಿ, ಮೂಗು, ಪಾದಗಳ ಮೇಲೆ ಮಾತ್ರ ಕಪ್ಪು ತುಪ್ಪಳ; ಚೆನ್ನಾಗಿ ಪೋಷಣೆ ಪಡೆದ ಬಟಾಣಿ ಸಸ್ಯಗಳು ಎತ್ತರ ಬೆಳೆಯುತ್ತವೆ. ಸ್ವರೂಪ = ಜೀನ್ ವಿಧ + ಪರಿಸರ.",
  "gb.nq.hyd":"ಒಂದೇ ಹೈಡ್ರಾಂಜಿಯಾದ ಎರಡು ಕಡ್ಡಿಗಳನ್ನು ನೆಡಲಾಗಿದೆ, ಒಂದು ಆಮ್ಲೀಯ, ಒಂದು ಪ್ರತ್ಯಾಮ್ಲೀಯ ಮಣ್ಣಿನಲ್ಲಿ. ಒಂದರಲ್ಲಿ ನೀಲಿ, ಇನ್ನೊಂದರಲ್ಲಿ ಗುಲಾಬಿ ಹೂವು. ವ್ಯತ್ಯಾಸ ಜೀನ್‌ಗಳಿಂದಲೇ, ಪರಿಸರದಿಂದಲೇ?",
  "gb.nq.rab":"ಹಿಮಾಲಯನ್ ಮೊಲದ ಬೆನ್ನಿನ ಸ್ವಲ್ಪ ತುಪ್ಪಳ ಕ್ಷೌರ ಮಾಡಿ, ಮತ್ತೆ ಬೆಳೆಯುವಾಗ ಮಂಜುಗಡ್ಡೆಯಿಂದ ತಣ್ಣಗಿಡಲಾಗಿದೆ. ಹೊಸ ತುಪ್ಪಳ ಕಪ್ಪಾಗಿ ಬೆಳೆಯುತ್ತದೆ. ಜೀನ್‌ಗಳೇ, ಪರಿಸರವೇ?",
  "gb.nq.pea":"ಶುದ್ಧ ಎತ್ತರದ ಬಟಾಣಿ ತಳಿಯ ಬೀಜಗಳನ್ನು ಫಲವತ್ತಾದ ಮಣ್ಣಿನಲ್ಲಿ ಮತ್ತು ಬಡ ಒಣ ಮಣ್ಣಿನಲ್ಲಿ ಬೆಳೆಸಲಾಗಿದೆ. ಬಡ ಮಣ್ಣಿನ ಸಸ್ಯಗಳು ತುಂಬಾ ಗಿಡ್ಡ. ಜೀನ್‌ಗಳೇ, ಪರಿಸರವೇ?",
  "gb.ns1":"ಹೋಲಿಸಿದ ಜೀವಿಗಳ ಜೀನ್ ವಿಧ ಒಂದೇ",
  "gb.ns.hyd":"ಮಣ್ಣಿನ pH ದಳಗಳ ವರ್ಣದ್ರವ್ಯದ ರೂಪ ಬದಲಿಸುತ್ತದೆ",
  "gb.ns.rab":"ಉಷ್ಣ-ಸೂಕ್ಷ್ಮ ಕಿಣ್ವ ತಣ್ಣನೆಯ ಚರ್ಮದಲ್ಲಿ ಮಾತ್ರ ಕಪ್ಪು ವರ್ಣದ್ರವ್ಯ ತಯಾರಿಸುತ್ತದೆ",
  "gb.ns.pea":"ಎತ್ತರದ ಜೀನ್ ವಿಧ ಸಾಕಷ್ಟು ನೀರು, ಪೋಷಕಾಂಶದಿಂದ ಮಾತ್ರ ಪೂರ್ಣ ಎತ್ತರ ತಲುಪುತ್ತದೆ",
  "gb.na":"ಪರಿಸರ: ಒಂದೇ ಜೀನ್‌ಗಳು, ಬೇರೆ ಸ್ವರೂಪ",
  "name":"ಮೆಂಡೆಲ್‌ನ ಪ್ರತ್ಯೇಕತೆಯ ನಿಯಮ",
  "short":"ಪನೆಟ್ ಚೌಕ",
  "fsub":"ಪ್ರತಿ ಪೋಷಕವೂ ತನ್ನ ಎರಡು ಆಲೀಲ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಮುಂದಕ್ಕೆ ನೀಡುತ್ತದೆ",
  "idea":"ಪ್ರತಿ ಪೋಷಕದಲ್ಲಿ ಒಂದು ಲಕ್ಷಣಕ್ಕೆ ಎರಡು ಆಲೀಲ್‌ಗಳಿರುತ್ತವೆ; ಲಿಂಗಾಣುಗಳು ರೂಪುಗೊಳ್ಳುವಾಗ ಅವು ಬೇರ್ಪಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಸಂತತಿಯು ಪ್ರತಿ ಪೋಷಕದಿಂದ ಒಂದನ್ನು ಪಡೆಯುತ್ತದೆ.",
  "p.p1":"ಪೋಷಕ 1","p.p2":"ಪೋಷಕ 2",
  "ex.height":"🌱 ಬಟಾಣಿ ಸಸ್ಯದ ಎತ್ತರ","ex.flower":"🌸 ಹೂವಿನ ಬಣ್ಣ","ex.seed":"🟡 ಬೀಜದ ಬಣ್ಣ","ex.shape":"🔵 ಬೀಜದ ಆಕಾರ",
  "height.dom":"ಎತ್ತರ","height.rec":"ಗಿಡ್ಡ","height.trait":"ಸಸ್ಯದ ಎತ್ತರ",
  "flower.dom":"ನೇರಳೆ","flower.rec":"ಬಿಳಿ","flower.trait":"ಹೂವಿನ ಬಣ್ಣ",
  "seed.dom":"ಹಳದಿ","seed.rec":"ಹಸಿರು","seed.trait":"ಬೀಜದ ಬಣ್ಣ",
  "shape.dom":"ದುಂಡು","shape.rec":"ಸುಕ್ಕು","shape.trait":"ಬೀಜದ ಆಕಾರ",
  "t1":"{L} ({dom}) ಲಕ್ಷಣವು {l} ({rec}) ಮೇಲೆ ಪ್ರಬಲ: {dom} ಲಕ್ಷಣ ಕಾಣಲು ಒಂದು {L} ಸಾಕು.",
  "t2":"ಪೋಷಕ 1 ({g1}) {a} ಮತ್ತು {b} ಲಿಂಗಾಣುಗಳನ್ನು ರೂಪಿಸುತ್ತದೆ; ಪೋಷಕ 2 ({g2}) {c} ಮತ್ತು {d} ರೂಪಿಸುತ್ತದೆ.",
  "t3":"ನಾಲ್ಕೂ ಚೌಕಗಳ ಸಂಭವನೀಯತೆ ಸಮಾನ: {n1} {AA}, {n2} {Aa}, {n3} {aa}, ಆದ್ದರಿಂದ {pd} % {dom} ಮತ್ತು {pr} % {rec}.",
  "t4.31":"ಮೆಂಡೆಲ್ ತನ್ನ ಬಟಾಣಿ ಸಸ್ಯಗಳಲ್ಲಿ ಎಣಿಸಿದ ಪ್ರಸಿದ್ಧ 3 : 1 ಅನುಪಾತ ಇದೇ.","t4.test":"ಅಪ್ರಬಲ ಬಗೆಯೊಂದಿಗೆ ಸಂಕರಣ ಮಾಡುವುದು ಪರೀಕ್ಷಾ ಸಂಕರಣ: ಇದು ಅಡಗಿರುವ ಅಪ್ರಬಲ ಆಲೀಲನ್ನು ಹೊರಹಾಕುತ್ತದೆ.",
  "t4.chance":"ಅನುಪಾತಗಳು ಸಂಭವನೀಯತೆಗಳು ಮಾತ್ರ: 4 ಮಕ್ಕಳ ನಿಜವಾದ ಕುಟುಂಬದಲ್ಲಿ ಸಂಖ್ಯೆಗಳು ಬೇರೆಯಾಗಬಹುದು.",
  "c.g2":"ಪೋಷಕ 2 ಲಿಂಗಾಣುಗಳು →","c.g1":"ಪೋಷಕ 1 ಲಿಂಗಾಣುಗಳು →","c.off":"ಸಂತತಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {g1} × {g2} ({trait}). ಸಂತತಿಯ ಎಷ್ಟು ಭಾಗ {rec} ಆಗಿರುತ್ತದೆ?",
  "or":" ಅಥವಾ ",
  "s1a":"ಲಿಂಗಾಣುಗಳು: {a} × {b}",
  "s1b":"ಪನೆಟ್ ಚೌಕಗಳು: {list}",
  "s1c":"{rec} ಆಗಲು ಎರಡು ಅಪ್ರಬಲ ಆಲೀಲ್‌ಗಳು ({aa}) ಬೇಕು: 4 ರಲ್ಲಿ {n} ಚೌಕಗಳು",
  "a1":"{n}/4 = {p} % {rec}",
  "q2":"ಎರಡು ಎತ್ತರದ ಬಟಾಣಿ ಸಸ್ಯಗಳನ್ನು (ಎರಡೂ Tt) ಸಂಕರಣ ಮಾಡಿದಾಗ {n} ಸಸಿಗಳು ದೊರೆಯುತ್ತವೆ. ಸುಮಾರು ಎಷ್ಟು ಗಿಡ್ಡವಾಗಿರುತ್ತವೆ?",
  "s2b":"ಗಿಡ್ಡ = tt = 4 ರಲ್ಲಿ 1",
  "a2":"ಸುಮಾರು {k} ಗಿಡ್ಡ ಸಸ್ಯಗಳು",
  "q3":"ನೇರಳೆ ಹೂವಿನ ಸಸ್ಯವನ್ನು ಬಿಳಿ ಹೂವಿನ (pp) ಸಸ್ಯದೊಂದಿಗೆ ಸಂಕರಣ ಮಾಡಲಾಗಿದೆ. ಸಂತತಿಯ ಅರ್ಧ ಬಿಳಿ. ನೇರಳೆ ಪೋಷಕದ ಜೀನ್ ವಿಧ (ಜೀನೋಟೈಪ್) ಏನು?",
  "s3a":"ಬಿಳಿ ಸಂತತಿ (pp) ಪ್ರತಿ ಪೋಷಕದಿಂದ ಒಂದು p ಪಡೆಯಬೇಕು",
  "s3b":"ಆದ್ದರಿಂದ ನೇರಳೆ ಪೋಷಕದಲ್ಲಿ p ಇದೆ: ಅದು Pp",
  "s3c":"ಪರಿಶೀಲನೆ: Pp × pp → Pp, Pp, pp, pp = 1 : 1",
  "a3":"Pp (ಭಿನ್ನಯುಗ್ಮಜ)",
  "q4":"YY (ಹಳದಿ) × yy (ಹಸಿರು) ಬಟಾಣಿಗಳು. ಸಂತತಿ ಹೇಗಿರುತ್ತದೆ, ಮತ್ತು ಅವುಗಳಲ್ಲಿ ಎರಡನ್ನು ಸಂಕರಣ ಮಾಡಿದರೆ ಏನಾಗುತ್ತದೆ?",
  "s4a":"YY × yy → ಎಲ್ಲವೂ Yy",
  "s4b":"Y ಪ್ರಬಲ, ಆದ್ದರಿಂದ ಎಲ್ಲವೂ ಹಳದಿ",
  "a4":"ಎಲ್ಲವೂ ಹಳದಿ; ನಂತರ 3 ಹಳದಿ : 1 ಹಸಿರು",
  "und.testcross":"{g} ಜೊತೆ ಪರೀಕ್ಷಾ ಸಂಕರಣ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["mendel","punnett","genetic","genetics","gene","allele","dominant","recessive","inherit","inheritance","cross","offspring","genotype","phenotype","hybrid","heterozygous","homozygous","monohybrid","segregation"],
    ex:{height:["tall","short","height","pea plant","dwarf"],flower:["flower","purple","white","petal"],seed:["seed colour","seed color","yellow","green seed","green"],shape:["round","wrinkled","seed shape","shape"]}},
  es:{law:["mendel","punnett","genétic","alelo","dominante","recesiv","herencia","cruce","cruza","descendencia","genotipo","fenotipo","híbrido","heterocig","homocig","guisante","chícharo","arveja"],
    ex:{height:["planta alta","plantas altas","baja","enana","altura","planta de guisante","plantas de guisante"],flower:["flor","flores","morad","blanc","pétalo"],seed:["color de la semilla","amarill","verde"],shape:["lisa","rugosa","forma de la semilla"]},
    testcross:["cruza de prueba","cruce de prueba","retrocruza"],
    bothhybrid:["ambos híbridos","dos híbridos"]},
  hi:{law:["मेंडल","पनेट","आनुवंशिक","जीन","युग्मविकल्पी","प्रभावी","अप्रभावी","वंशागति","संकरण","संतति","जीनोटाइप","फीनोटाइप","संकर","विषमयुग्मजी","समयुग्मजी","मटर"],
    ex:{height:["लंबे पौधे","लंबा पौधा","बौना","बौने","मटर"],flower:["फूल","बैंगनी","सफ़ेद","सफेद","पंखुड़ी"],seed:["बीज का रंग","पीला","पीले","हरे बीज","हरा बीज"],shape:["गोल बीज","झुर्रीदार","बीज का आकार"]},
    testcross:["परीक्षार्थ संकरण","परीक्षण संकरण"],
    bothhybrid:["दोनों संकर"]},
  te:{law:["మెండల్","పన్నెట్","జన్యు","యుగ్మ వికల్ప","బహిర్గత","అంతర్గత","అనువంశిక","సంకరణ","సంతతి","జన్యురూప","దృశ్యరూప","సంకర","విషమయుగ్మజ","సమయుగ్మజ","బఠానీ"],
    ex:{height:["పొడవైన","పొట్టి","బఠానీ మొక్క"],flower:["పువ్వు","పూల","పుష్ప","ఊదా","తెల్ల","తెలుపు","రేక"],seed:["విత్తనం రంగు","విత్తన రంగు","పసుపు","ఆకుపచ్చ"],shape:["గుండ్రని","గుండ్రటి","ముడత","విత్తనం ఆకారం","విత్తన ఆకార"]},
    testcross:["పరీక్షా సంకరణ","పరీక్ష సంకరణ"],
    bothhybrid:["రెండూ సంకర"]},
  ta:{law:["மெண்டல்","பன்னெட்","மரபியல்","மரபணு","அல்லீல்","ஓங்கு","ஒடுங்கு","பாரம்பரிய","கலப்பு","சந்ததி","மரபணுவகைய","புறத்தோற்றவகைய","கலப்பின","பட்டாணி"],
    ex:{height:["நெட்டை","குட்டை","பட்டாணிச் செடி"],flower:["மலர்","பூ ","பூக்கள்","ஊதா","வெள்ளை","இதழ்"],seed:["விதை நிற","மஞ்சள்","பச்சை"],shape:["உருண்டை","சுருங்கிய","விதை வடிவ"]},
    testcross:["சோதனைக் கலப்பு","சோதனை கலப்பு"],
    bothhybrid:["இரண்டும் கலப்பின"]},
  kn:{law:["ಮೆಂಡೆಲ್","ಪನೆಟ್","ಆನುವಂಶಿಕ","ಜೀನ್","ಆಲೀಲ್","ಪ್ರಬಲ","ಅಪ್ರಬಲ","ಸಂಕರಣ","ಸಂತತಿ","ಜೀನೋಟೈಪ್","ಫೀನೋಟೈಪ್","ಸಂಕರ","ಭಿನ್ನಯುಗ್ಮಜ","ಸಮಯುಗ್ಮಜ","ಬಟಾಣಿ"],
    ex:{height:["ಎತ್ತರದ ಸಸ್ಯ","ಗಿಡ್ಡ","ಬಟಾಣಿ ಸಸ್ಯ"],flower:["ಹೂವ","ಹೂ ","ನೇರಳೆ","ಬಿಳಿ"],seed:["ಬೀಜದ ಬಣ್ಣ","ಹಳದಿ","ಹಸಿರು"],shape:["ದುಂಡು","ಸುಕ್ಕು","ಬೀಜದ ಆಕಾರ"]},
    testcross:["ಪರೀಕ್ಷಾ ಸಂಕರಣ"],
    bothhybrid:["ಎರಡೂ ಸಂಕರ"]}
}
});
})(window.TB);
