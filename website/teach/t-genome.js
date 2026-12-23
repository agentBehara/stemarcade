// Human Genome & DNA Fingerprinting — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='genome', tx=TB.tr(ID);
// DNA profiles compare markers (short repeats that differ between people). If a random person matches one marker with chance p, and the n markers
// are inherited independently, the chance of matching all of them is P = pⁿ; in a population of N people about N × P would match by chance.
// The same rule gives a recessive condition: both copies (n = 2) must carry a rare variant of frequency p, so P = p².
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; if(x>=1e-3&&x<1e6) return x>=1?fmt(x,x<10?2:0):String(+x.toPrecision(3));
  const e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e), ms=fmt(m,1); return (ms==='1'?'':ms+' × ')+'10'+String(e).split('').map(ch=>SUP[ch]).join(''); };
const oneIn=P=>P>0?sci(1/P):'—';
const LANES={forensic:['l.scene','l.pa','l.pb'],paternity:['l.mother','l.child','l.man'],ancestry:['l.you','l.rel','l.unrel'],disease:['l.normal','l.carrier','l.aff']};
TB.topic({
id:ID, subj:'bio', ord:59, short:'P = pⁿ',
hint:[],
route:[{kw:'gn',s:14}],
formula:'P = p<sup>n</sup>',
params:{ n:{l:'p.n',u:'',min:1,max:20,step:1}, p:{l:'p.p',u:'',min:0.001,max:0.5,step:0.001}, N:{l:'p.N',u:'',min:0.1,max:1400,step:0.1} },
examples:[
  {id:'forensic',set:{n:13,p:0.1,N:10}},
  {id:'paternity',set:{n:16,p:0.2,N:10}},
  {id:'ancestry',set:{n:20,p:0.5,N:1400}},
  {id:'disease',set:{n:2,p:0.01,N:1}}
],
calc(p){ const n=clamp(Math.round(+p.n||13),1,40), pp=clamp(isFinite(+p.p)&&+p.p>0?+p.p:0.1,1e-6,1), N=Math.max(0.001,+p.N||10);
  const P=Math.pow(pp,n), E=N*1e6*P; return {n,p:pp,N,P,E,X:1/P}; },
vals(p,r,ex){ return [[tx('p.n'),fmt(r.n)],[tx('p.p'),String(+r.p.toPrecision(3))],[tx('v.P'),sci(r.P)],[tx('v.X'),'1 : '+oneIn(r.P)],[tx('p.N'),fmt(r.N)+' × 10⁶'],[tx('v.E'),sci(r.E)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], n=fmt(r.n), pp=String(+r.p.toPrecision(3)), dz=ex.id==='disease', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S(dz?(n==='2'?'st_disease2':'st_disease'):'st_'+ex.id,{n})+' '+S(dz?'each':'rand',{pp}));
  out.push(S('mult'));
  const e=Math.floor(Math.log10(r.X)+1e-9), sup=String(e).split('').map(ch=>SUP[ch]).join('');
  out.push(S((r.n===1?'c1':'cN')+(e>=6?'e':''),{n,pp,x:oneIn(r.P),sup,e}));
  const E=r.E<0.01?S('almost0'):r.E<1?fmt(r.E,2):sci(r.E);
  out.push(S(dz?(r.E>=1&&r.E<1.5?'dzOne':'dzMany'):(r.E<1?'mLess':'mMore'),{N:fmt(r.N),E}));
  out.push(S(dz?'doc':'priv'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx(ex.id==='disease'?'t1d':'t1',{n:fmt(r.n),p:String(+r.p.toPrecision(3)),P:sci(r.P),X:oneIn(r.P),N:fmt(r.N),E:sci(r.E)}),tx('t2'),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=LANES[ex.id]?ex.id:'forensic', k=fin?1:clamp((t%7)/5,0,1);
  sky(c,W,H,'#1b2238','#0b0f1d');
  // gel
  const gx=24, gy=24, gw=540, gh=490;
  c.fillStyle='#1c3a4a'; rr(c,gx,gy,gw,gh,12); c.fill(); c.strokeStyle='rgba(120,200,255,0.25)'; c.lineWidth=2; rr(c,gx,gy,gw,gh,12); c.stroke();
  const lanes=['l.ladder',...LANES[id]], lw=96, x0=gx+40, dx=(gw-80-lw)/3, top=gy+70, bot=gy+gh-30;
  // band positions: each marker gives two bands (two copies); lanes share bands by inheritance
  const m=Math.min(r.n,8), hsh=(i,j)=>{ const v=Math.sin(i*12.9898+j*78.233+id.length*3.7)*43758.5453; return v-Math.floor(v); };
  const set=[]; // set[lane] = list of y fractions
  const own=s=>{ const a=[]; for(let i=0;i<m;i++){ a.push(0.04+0.88*hsh(2*i,s)); a.push(0.04+0.88*hsh(2*i+1,s)); } return a; };
  const A=own(1), B=own(2), C=own(3);
  if(id==='forensic'){ set.push(A,C,A); }
  else if(id==='paternity'){ const child=[]; for(let i=0;i<m;i++){ child.push(A[2*i],B[2*i+1]); } set.push(A,child,B); }
  else if(id==='ancestry'){ const rel=[]; for(let i=0;i<m;i++){ rel.push(A[2*i],(i%2?A:C)[2*i+1]); } set.push(A,rel,C); }
  else { const nb=[0.62,0.86], sk=[0.55]; set.push(nb,[...nb,...sk],sk); }
  // wells and the ladder
  lanes.forEach((key,j)=>{ const lx=x0+j*dx; c.fillStyle='#0b1a22'; c.fillRect(lx,top-18,lw,10);
    label(c,tx(key),lx+lw/2,gy+28,j===0?THEME.muted:THEME.ink,13); });
  const Y=f=>top+(bot-top)*f*k;
  for(let i=1;i<=10;i++){ c.fillStyle='rgba(200,220,255,0.55)'; c.fillRect(x0+8,Y(i/10.5)-3,lw-16,6); }
  const glow=id==='disease'?['#80deea','#ffd54f','#ff8a80']:['#80deea','#ffd54f','#b39ddb'];
  set.forEach((ys,j)=>{ const lx=x0+(j+1)*dx; ys.forEach(f=>{ c.fillStyle=glow[j]; c.globalAlpha=0.9; c.fillRect(lx+8,Y(f)-4,lw-16,8); }); c.globalAlpha=1; });
  // match lines for bands shared with the first sample lane
  if(k>0.95&&id!=='disease'){ c.strokeStyle=THEME.good; c.setLineDash([5,5]); c.lineWidth=1.5; const s0=set[0], li=id==='paternity'?[1]:[1,2];
    li.forEach(j=>{ set[j].forEach(f=>{ if(s0.some(g=>Math.abs(g-f)<0.002)){ c.beginPath(); c.moveTo(x0+dx+lw-8,Y(f)); c.lineTo(x0+(j+1)*dx+8,Y(f)); c.stroke(); } }); }); c.setLineDash([]); }
  // a tiny electric field arrow
  c.fillStyle=THEME.muted; c.font='800 16px '+CF; c.textAlign='center'; c.fillText('−',gx+18,top-6); c.fillText('+',gx+18,bot+10);
  label(c,tx('c.res.'+id),gx+gw/2,bot+2,THEME.gold,14);
  // right: numbers
  readout(c,['P = pⁿ = '+String(+r.p.toPrecision(3))+'^'+r.n,'P = '+sci(r.P),'1 : '+oneIn(r.P),'N × P = '+sci(r.E)],586,14);
  c.fillStyle=THEME.panel; rr(c,586,140,364,388,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.meter'),600,164,330);
  // chance falls with each marker: a log bar 10⁰ … 10⁻²⁰
  const lg=clamp(-Math.log10(r.P),0,20), shown=fin?lg:lg*clamp(k*1.2,0,1);
  c.fillStyle=THEME.grid; rr(c,600,176,330,22,6); c.fill(); c.fillStyle=THEME.vel; rr(c,600,176,Math.max(4,330*shown/20),22,6); c.fill();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText('1',600,214); c.textAlign='right'; c.fillText('10⁻²⁰',930,214); c.textAlign='left';
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(tx('c.exp',{N:fmt(r.N)}),600,248,330);
  // people icons: expected chance matches (up to 20 shown)
  const nP=Math.min(20,Math.round(r.E));
  for(let i=0;i<20;i++){ const px=612+(i%10)*32, py=274+Math.floor(i/10)*40; c.fillStyle=i<nP?THEME.force:THEME.grid; c.beginPath(); c.arc(px,py,7,0,7); c.fill(); c.fillRect(px-7,py+9,14,14); }
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(r.E>20?tx('c.more',{E:sci(r.E)}):r.E<0.5?tx('c.none'):tx('c.some',{E:sci(r.E)}),600,372,336);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.fact1'),600,410,336); c.fillText(tx('c.fact2'),600,434,336); c.fillText(tx('c.fact3'),600,458,336);
  c.fillStyle=THEME.gold; c.font='800 12px '+CF; c.fillText(tx(ex.id==='disease'?'c.doc':'c.care'),600,494,336);
},
problems(p,r,ex){
  const ps=String(+r.p.toPrecision(3));
  const cur={from:true,q:tx('q1',{n:fmt(r.n),p:ps,N:fmt(r.N)}),steps:[`P = ${ps}^${r.n} = ${sci(r.P)}`,`1 ÷ P = ${oneIn(r.P)}`,`${fmt(r.N)} × 10⁶ × ${sci(r.P)} = ${sci(r.E)}`],ans:tx('a1',{P:sci(r.P),X:oneIn(r.P),E:sci(r.E)})};
  const p2=pick([0.1,0.2,0.5]), n2=pick([3,4,5,6]), P2=Math.pow(p2,n2);
  const q2={q:tx('q2',{p:p2,n:n2}),steps:[`P = ${p2}^${n2} = ${sci(P2)}`,`1 ÷ ${sci(P2)} = ${oneIn(P2)}`],ans:'1 : '+oneIn(P2)};
  const d3=pick([50,100,200]), q3v=1/d3, A3=1e6*q3v*q3v;
  const q3={q:tx('q3',{d:d3}),steps:[`p = 1 ÷ ${d3} = ${fmt(q3v,3)}; P = p² = ${sci(q3v*q3v)}`,`10⁶ × ${sci(q3v*q3v)} = ${fmt(A3,0)}`],ans:tx('a3',{A:fmt(A3,0)})};
  const a=pick([8,9,10,11]), b=a+pick([2,3]), cc=b+pick([1,2]), d=cc+pick([2,3]), e=a+1, f=d+1;
  const q4={q:tx('q4',{a,b,c:cc,d,e,f}),steps:[tx('s4a',{a,c:cc}),tx('s4b',{c:cc,e,f})],ans:tx('a4',{c:cc})};
  return [cur,q2,q3,q4];
},
// "13 markers" → n; "1 in 10 people" / "p = 0.1" / "10 %" → p; "10 million" → N
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), K=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), pre=n=>raw.slice(Math.max(0,n.at-14),n.at);
  nums.forEach((n,i)=>{ if(n.kind) return; const a=aft(n), b=pre(n);
    if(/(^|[^a-z])p\s*=\s*$/.test(b)){ setP('p',n.v); n.kind='used'; return; }
    if((K.oneinw||[]).some(w=>b.endsWith(w))||/1\s*(in|en|:)\s*$/.test(b)){ if(n.v>0) setP('p',1/n.v); n.kind='used'; const one=nums[i-1]; if(one&&one.v===1) one.kind='used'; return; }
    if(a[0]==='%'){ setP('p',n.v/100); n.kind='used'; return; }
    if((K.mil||[]).some(w=>a.startsWith(w))){ setP('N',n.v); n.kind='used'; return; }
    if((K.bil||[]).some(w=>a.startsWith(w))){ setP('N',n.v*1000); n.kind='used'; return; }
    if((K.mark||[]).some(w=>a.startsWith(w))){ setP('n',n.v); n.kind='used'; return; }
    if(n.v===1&&/^(in|en|:)\s*\d/.test(a)){ n.kind='used'; } }); },
tests:[
  ["en","forensic dna profile: crime scene sample vs two people at 13 str markers, 1 in 10 people match each marker, city of 10 million","forensic",{"n":13,"p":0.1,"N":10}],
  ["en","paternity test: child, mother and alleged father compared at 16 markers, p = 0.2 per marker, 10 million men","paternity",{"n":16,"p":0.2,"N":10}],
  ["en","ancestry dna kit: you and a relative share 20 markers, 50 % chance each, 1400 million people","ancestry",{"n":20,"p":0.5,"N":1400}],
  ["en","rare disease gene: both copies of the gene changed, variant in 1 in 100 genes, 2 copies, 1 million people, genetic test","disease",{"n":2,"p":0.01,"N":1}],
  ["es","prueba de paternidad: hijo, madre y presunto padre comparados en 16 marcadores, p = 0.2","paternity",{"n":16,"p":0.2}],
  ["hi","डीएनए प्रोफ़ाइल, अपराध स्थल का नमूना: 13 चिह्नक, p = 0.1","forensic",{"n":13,"p":0.1}],
  ["te","వంశ చరిత్ర డీఎన్ఏ పరీక్ష: మీరు, బంధువు 20 గుర్తులు, 50 % అవకాశం","ancestry",{"n":20,"p":0.5}],
  ["ta","அரிய நோய் மரபணு: மரபணுச் சோதனை, 2 நகல்கள், p = 0.01","disease",{"p":0.01}],
  ["kn","ಪಿತೃತ್ವ ಪರೀಕ್ಷೆ: ಮಗು, ತಾಯಿ, ಪುರುಷ 16 ಗುರುತುಗಳು, p = 0.2","paternity",{"n":16,"p":0.2}]
],
i18n:{
 en:{
   "sw.st_forensic":"A forensic lab compares a crime-scene sample with a person's DNA at {n} markers (spots where people's DNA differs).","sw.st_paternity":"A paternity test compares a child and a man at {n} markers (spots where people's DNA differs).","sw.st_ancestry":"An ancestry kit compares two people at {n} markers (spots where people's DNA differs).","sw.st_disease2":"A rare disease shows only when both copies of a gene carry a rare change.","sw.st_disease":"A rare disease shows only when all {n} copies of a gene carry a rare change.","sw.each":"Each copy has the change with chance {pp}.","sw.rand":"A random person matches one marker with chance {pp}.","sw.mult":"When chances do not affect each other (like separate coin tosses), the chance that <b>all</b> happen is the single chance multiplied again and again.","sw.c1":"With 1 marker the chance is just {pp}: <b>1 chance in {x}</b>.","sw.c1e":"With 1 marker the chance is just {pp}: <b>1 chance in {x}</b> (10{sup} is a 1 followed by {e} zeros).","sw.cN":"Multiply {n} copies of {pp} together: <b>1 chance in {x}</b>.","sw.cNe":"Multiply {n} copies of {pp} together: <b>1 chance in {x}</b> (10{sup} is a 1 followed by {e} zeros).","sw.almost0":"almost 0","sw.dzOne":"In {N} million people, about <b>{E}</b> person would have it.","sw.dzMany":"In {N} million people, about <b>{E}</b> people would have it.","sw.mLess":"In {N} million people, about <b>{E}</b> people would match just by chance. Less than one, so a match points strongly to the right person.","sw.mMore":"In {N} million people, about <b>{E}</b> people would match just by chance. More than one, so a match alone is not enough proof.","sw.doc":"Doctors and genetic counsellors explain real test results.","sw.priv":"DNA results are private: labs handle them with care.","sw.try":"Try it: add markers with the \"markers compared\" slider and watch the chance-match meter fall.",
  "name":"Human Genome & DNA Fingerprinting",
  "fsub":"P = chance that an unrelated person matches by chance, p = chance of matching one marker, n = markers compared; expected chance matches = N × P",
  "idea":"The human genome has about 3.2 billion base pairs and about 20,000 genes, and any two people share about 99.9 % of it. DNA fingerprinting looks at the few places that differ most: markers made of short repeats. Matching one marker means little; matching many independent markers makes a chance match extremely unlikely.",
  "p.n":"markers compared n","p.p":"chance of matching one marker p","p.N":"population N (millions)",
  "ex.forensic":"🔎 Forensic lab: matching a sample","ex.paternity":"👪 Paternity test","ex.ancestry":"🌏 Ancestry test kit","ex.disease":"🏥 A rare disease gene",
  "v.P":"chance match P","v.X":"one in","v.E":"expected chance matches N × P",
  "t1":"Matching all {n} markers by chance has P = {p}^{n} = {P}, about 1 in {X}. In {N} million people, about {E} would match by chance.",
  "t1d":"A rare variant has frequency p = {p}. A recessive condition needs both copies changed, so P = {p}^{n} = {P}: about 1 in {X}, or {E} people in {N} million.",
  "t2":"Why multiply: each marker is inherited on its own, like separate dice. Each child gets one copy of every marker from each parent, so a child shares half its bands with the mother and half with the biological father. Identical twins share all of them.",
  "t3.forensic":"Labs compare a sample from a scene with reference samples using about 13–20 markers. A match supports, and a mismatch rules out; experts and courts judge the evidence with care, and samples must be handled so they are not mixed up.",
  "t3.paternity":"Every band in the child must come from the mother or the father. If the man lacks a band that the mother cannot explain, he is excluded; if he has them all, the numbers show how strong the evidence is. Results are kept private and explained by a counsellor.",
  "t3.ancestry":"Ancestry kits read hundreds of thousands of markers, not 20: with only 20, many unrelated people would match by chance. Relatives share long stretches of DNA: about 50 % with a parent, 25 % with a grandparent, 12.5 % with a first cousin.",
  "t3.disease":"Genetic tests can find a changed gene behind a rare condition. A carrier has one changed copy and is usually healthy; a child is affected only if both copies are changed. Families with questions should see a doctor or genetic counsellor.",
  "t4":"Ask: how many markers make a chance match rarer than 1 in the whole world (8 billion)? Try raising n one step at a time.",
  "q1":"On the board: {n} markers compared, chance of matching one marker p = {p}, population {N} million. Find P, 'one in how many', and the expected number of chance matches.",
  "a1":"P = {P} (1 in {X}); about {E} chance matches",
  "q2":"Each marker matches a random person with chance {p}. What is the chance that a random person matches all {n} markers?",
  "q3":"A recessive condition: 1 in {d} copies of a gene carries the change. How many people in 1 million have both copies changed?",
  "a3":"about {A} people",
  "q4":"At one marker the mother has {a} and {b} repeats, and the child has {a} and {c}. Which band came from the biological father? Man P has {c} and {d}; man Q has {e} and {f}. Who is excluded at this marker?",
  "s4a":"the child's {a} can come from the mother, so {c} must come from the father",
  "s4b":"P has {c}: not excluded; Q ({e}, {f}) has no {c}: excluded",
  "a4":"{c} repeats from the father; Q is excluded (P is not excluded, but one marker alone does not prove it)",
  "l.ladder":"ladder","l.scene":"sample","l.pa":"person A","l.pb":"person B","l.mother":"mother","l.child":"child","l.man":"man","l.you":"you","l.rel":"relative","l.unrel":"unrelated","l.normal":"usual","l.carrier":"carrier","l.aff":"affected",
  "c.res.forensic":"sample matches person B","c.res.paternity":"child: half bands from each parent","c.res.ancestry":"relative shares half the bands","c.res.disease":"changed gene: different bands",
  "c.meter":"chance match falls with every marker","c.exp":"chance matches in {N} million:","c.more":"about {E} people","c.none":"almost certainly none","c.some":"about {E}",
  "c.fact1":"genome ≈ 3.2 billion base pairs","c.fact2":"≈ 20,000 genes","c.fact3":"two people ≈ 99.9 % the same","c.care":"handle samples and results with care","c.doc":"questions? see a doctor"
 },
 es:{
   "sw.st_forensic":"Un laboratorio forense compara una muestra de la escena del crimen con el ADN de una persona en {n} marcadores (puntos donde el ADN de las personas es distinto).","sw.st_paternity":"Una prueba de paternidad compara a un niño y a un hombre en {n} marcadores (puntos donde el ADN de las personas es distinto).","sw.st_ancestry":"Un kit de ascendencia compara a dos personas en {n} marcadores (puntos donde el ADN de las personas es distinto).","sw.st_disease2":"Una enfermedad rara solo aparece cuando las dos copias de un gen llevan un cambio raro.","sw.st_disease":"Una enfermedad rara solo aparece cuando las {n} copias de un gen llevan un cambio raro.","sw.each":"Cada copia tiene el cambio con probabilidad {pp}.","sw.rand":"Una persona al azar coincide en un marcador con probabilidad {pp}.","sw.mult":"Cuando las probabilidades no se afectan entre sí (como lanzar monedas por separado), la probabilidad de que pasen <b>todas</b> es la probabilidad sola multiplicada una y otra vez.","sw.c1":"Con 1 marcador la probabilidad es solo {pp}: <b>1 posibilidad entre {x}</b>.","sw.c1e":"Con 1 marcador la probabilidad es solo {pp}: <b>1 posibilidad entre {x}</b> (10{sup} es un 1 seguido de {e} ceros).","sw.cN":"Multiplica {n} copias de {pp}: <b>1 posibilidad entre {x}</b>.","sw.cNe":"Multiplica {n} copias de {pp}: <b>1 posibilidad entre {x}</b> (10{sup} es un 1 seguido de {e} ceros).","sw.almost0":"casi 0","sw.dzOne":"En {N} millones de personas, unas <b>{E}</b> la tendrían.","sw.dzMany":"En {N} millones de personas, unas <b>{E}</b> la tendrían.","sw.mLess":"En {N} millones de personas, unas <b>{E}</b> coincidirían solo por azar. Es menos de una, así que una coincidencia apunta con fuerza a la persona correcta.","sw.mMore":"En {N} millones de personas, unas <b>{E}</b> coincidirían solo por azar. Es más de una, así que una coincidencia sola no basta como prueba.","sw.doc":"Los médicos y los asesores genéticos explican los resultados reales.","sw.priv":"Los resultados de ADN son privados: los laboratorios los tratan con cuidado.","sw.try":"Pruébalo: añade marcadores con el deslizador \"marcadores comparados\" y mira cómo baja el medidor de coincidencia por azar.",
  "name":"Genoma humano y huella genética",
  "fsub":"P = probabilidad de que una persona no emparentada coincida por azar, p = probabilidad de coincidir en un marcador, n = marcadores comparados; coincidencias esperadas por azar = N × P",
  "idea":"El genoma humano tiene unos 3200 millones de pares de bases y unos 20 000 genes, y dos personas comparten cerca del 99.9 %. La huella genética mira los pocos lugares que más varían: marcadores formados por repeticiones cortas. Coincidir en un marcador dice poco; coincidir en muchos marcadores independientes hace muy improbable una coincidencia por azar.",
  "p.n":"marcadores comparados n","p.p":"probabilidad de coincidir en un marcador p","p.N":"población N (millones)",
  "ex.forensic":"🔎 Laboratorio forense: comparar una muestra","ex.paternity":"👪 Prueba de paternidad","ex.ancestry":"🌏 Kit de ascendencia","ex.disease":"🏥 Un gen de enfermedad rara",
  "v.P":"coincidencia por azar P","v.X":"una de cada","v.E":"coincidencias esperadas N × P",
  "t1":"Coincidir por azar en los {n} marcadores tiene P = {p}^{n} = {P}, una de cada {X}. En {N} millones de personas, unas {E} coincidirían por azar.",
  "t1d":"Una variante rara tiene frecuencia p = {p}. Una condición recesiva necesita las dos copias cambiadas, así que P = {p}^{n} = {P}: una de cada {X}, o {E} personas en {N} millones.",
  "t2":"Por qué se multiplica: cada marcador se hereda por separado, como dados distintos. Cada hijo recibe una copia de cada marcador de cada progenitor, así que comparte la mitad de sus bandas con la madre y la mitad con el padre biológico. Los gemelos idénticos las comparten todas.",
  "t3.forensic":"Los laboratorios comparan una muestra de un lugar con muestras de referencia usando unos 13–20 marcadores. Una coincidencia apoya y una diferencia descarta; expertos y tribunales valoran la prueba con cuidado, y las muestras deben manejarse para que no se mezclen.",
  "t3.paternity":"Cada banda del hijo debe venir de la madre o del padre. Si el hombre no tiene una banda que la madre no explica, queda excluido; si las tiene todas, los números indican la fuerza de la prueba. Los resultados son privados y los explica un consejero.",
  "t3.ancestry":"Los kits de ascendencia leen cientos de miles de marcadores, no 20: con solo 20 muchas personas no emparentadas coincidirían por azar. Los parientes comparten tramos largos de ADN: un 50 % con un progenitor, 25 % con un abuelo, 12.5 % con un primo hermano.",
  "t3.disease":"Las pruebas genéticas pueden encontrar el gen cambiado detrás de una enfermedad rara. Un portador tiene una copia cambiada y suele estar sano; un hijo solo resulta afectado si las dos copias están cambiadas. Las familias con dudas deben consultar a un médico o a un consejero genético.",
  "t4":"Pregunta: ¿cuántos marcadores hacen que una coincidencia por azar sea más rara que 1 en todo el mundo (8000 millones)? Sube n paso a paso.",
  "q1":"En la pizarra: {n} marcadores comparados, probabilidad de coincidir en uno p = {p}, población de {N} millones. Halla P, «una de cada cuántas» y el número esperado de coincidencias por azar.",
  "a1":"P = {P} (una de cada {X}); unas {E} coincidencias por azar",
  "q2":"Cada marcador coincide con una persona al azar con probabilidad {p}. ¿Qué probabilidad hay de que coincida en los {n} marcadores?",
  "q3":"Una condición recesiva: 1 de cada {d} copias de un gen lleva el cambio. ¿Cuántas personas de cada millón tienen las dos copias cambiadas?",
  "a3":"unas {A} personas",
  "q4":"En un marcador la madre tiene {a} y {b} repeticiones, y el hijo {a} y {c}. ¿Qué banda vino del padre biológico? El hombre P tiene {c} y {d}; el hombre Q tiene {e} y {f}. ¿Quién queda excluido en este marcador?",
  "s4a":"el {a} del hijo puede venir de la madre, así que {c} debe venir del padre",
  "s4b":"P tiene {c}: no excluido; Q ({e}, {f}) no tiene {c}: excluido",
  "a4":"{c} repeticiones del padre; Q queda excluido (P no, pero un solo marcador no lo demuestra)",
  "l.ladder":"escalera","l.scene":"muestra","l.pa":"persona A","l.pb":"persona B","l.mother":"madre","l.child":"hijo","l.man":"hombre","l.you":"tú","l.rel":"pariente","l.unrel":"no pariente","l.normal":"habitual","l.carrier":"portador","l.aff":"afectado",
  "c.res.forensic":"la muestra coincide con la persona B","c.res.paternity":"hijo: mitad de bandas de cada uno","c.res.ancestry":"el pariente comparte la mitad","c.res.disease":"gen cambiado: otras bandas",
  "c.meter":"la coincidencia por azar baja con cada marcador","c.exp":"coincidencias por azar en {N} millones:","c.more":"unas {E} personas","c.none":"casi seguro ninguna","c.some":"unas {E}",
  "c.fact1":"genoma ≈ 3200 millones de pares de bases","c.fact2":"≈ 20 000 genes","c.fact3":"dos personas ≈ 99.9 % iguales","c.care":"trata muestras y resultados con cuidado","c.doc":"¿dudas? consulta a un médico"
 },
 hi:{
   "sw.st_forensic":"एक फ़ोरेंसिक प्रयोगशाला अपराध स्थल के नमूने की तुलना किसी व्यक्ति के डीएनए से {n} चिह्नकों पर करती है (वे जगहें जहाँ लोगों का डीएनए अलग होता है)।","sw.st_paternity":"पितृत्व जाँच एक बच्चे और एक आदमी की तुलना {n} चिह्नकों पर करती है (वे जगहें जहाँ लोगों का डीएनए अलग होता है)।","sw.st_ancestry":"वंश जाँच किट दो लोगों की तुलना {n} चिह्नकों पर करती है (वे जगहें जहाँ लोगों का डीएनए अलग होता है)।","sw.st_disease2":"एक दुर्लभ रोग तभी दिखता है जब किसी जीन की दोनों प्रतियों में एक दुर्लभ बदलाव हो।","sw.st_disease":"एक दुर्लभ रोग तभी दिखता है जब किसी जीन की सभी {n} प्रतियों में एक दुर्लभ बदलाव हो।","sw.each":"हर प्रति में बदलाव की संभावना {pp} है।","sw.rand":"कोई भी व्यक्ति एक चिह्नक पर {pp} संभावना से मेल खाता है।","sw.mult":"जब संभावनाएँ एक-दूसरे पर असर नहीं डालतीं (जैसे अलग-अलग सिक्के उछालना), तो <b>सब</b> होने की संभावना = एक संभावना को बार-बार गुणा करना।","sw.c1":"1 चिह्नक पर संभावना बस {pp} है: <b>{x} में 1 मौका</b>।","sw.c1e":"1 चिह्नक पर संभावना बस {pp} है: <b>{x} में 1 मौका</b> (10{sup} = 1 के बाद {e} शून्य)।","sw.cN":"{pp} की {n} प्रतियों को आपस में गुणा करो: <b>{x} में 1 मौका</b>।","sw.cNe":"{pp} की {n} प्रतियों को आपस में गुणा करो: <b>{x} में 1 मौका</b> (10{sup} = 1 के बाद {e} शून्य)।","sw.almost0":"लगभग 0","sw.dzOne":"{N} मिलियन लोगों में लगभग <b>{E}</b> व्यक्ति को यह होगा।","sw.dzMany":"{N} मिलियन लोगों में लगभग <b>{E}</b> लोगों को यह होगा।","sw.mLess":"{N} मिलियन लोगों में लगभग <b>{E}</b> लोग केवल संयोग से मेल खाएँगे। यह एक से कम है, इसलिए मेल सही व्यक्ति की ओर मज़बूती से इशारा करता है।","sw.mMore":"{N} मिलियन लोगों में लगभग <b>{E}</b> लोग केवल संयोग से मेल खाएँगे। यह एक से ज़्यादा है, इसलिए अकेला मेल काफ़ी सबूत नहीं है।","sw.doc":"असली जाँच के परिणाम डॉक्टर और आनुवंशिक परामर्शदाता समझाते हैं।","sw.priv":"डीएनए परिणाम निजी होते हैं: प्रयोगशालाएँ इन्हें सावधानी से रखती हैं।","sw.try":"करके देखो: \"तुलना किए गए चिह्नक\" स्लाइडर से चिह्नक बढ़ाओ और संयोग-मेल मीटर गिरते देखो।",
  "name":"मानव जीनोम और डीएनए अंगुलिछापी",
  "fsub":"P = किसी असंबंधित व्यक्ति के संयोग से मिलान की संभावना, p = एक चिह्नक पर मिलान की संभावना, n = तुलना किए गए चिह्नक; संयोग से अपेक्षित मिलान = N × P",
  "idea":"मानव जीनोम में लगभग 3.2 अरब क्षार युग्म और लगभग 20,000 जीन हैं, और कोई भी दो व्यक्ति इसका लगभग 99.9 % साझा करते हैं। डीएनए अंगुलिछापी उन कुछ स्थानों को देखती है जो सबसे अधिक भिन्न होते हैं: छोटे दोहरावों से बने चिह्नक। एक चिह्नक का मिलान कम बताता है; कई स्वतंत्र चिह्नकों का मिलान संयोग को लगभग असंभव बना देता है।",
  "p.n":"तुलना किए गए चिह्नक n","p.p":"एक चिह्नक पर मिलान की संभावना p","p.N":"जनसंख्या N (दस लाख में)",
  "ex.forensic":"🔎 न्यायालयिक प्रयोगशाला: नमूने का मिलान","ex.paternity":"👪 पितृत्व परीक्षण","ex.ancestry":"🌏 वंश परीक्षण किट","ex.disease":"🏥 एक दुर्लभ रोग जीन",
  "v.P":"संयोग से मिलान P","v.X":"इतनों में एक","v.E":"अपेक्षित संयोगी मिलान N × P",
  "t1":"सभी {n} चिह्नकों का संयोग से मिलान: P = {p}^{n} = {P}, यानी लगभग {X} में 1। {N} दस लाख लोगों में लगभग {E} संयोग से मिलेंगे।",
  "t1d":"एक दुर्लभ रूप की आवृत्ति p = {p} है। अप्रभावी स्थिति के लिए दोनों प्रतियाँ बदली होनी चाहिए, इसलिए P = {p}^{n} = {P}: लगभग {X} में 1, या {N} दस लाख में {E} लोग।",
  "t2":"गुणा क्यों: हर चिह्नक अलग से वंशागत होता है, अलग-अलग पासों की तरह। हर बच्चे को हर चिह्नक की एक प्रति माँ से और एक पिता से मिलती है, इसलिए उसकी आधी पट्टियाँ माँ से और आधी जैविक पिता से मिलती हैं। समरूप जुड़वाँ सारी साझा करते हैं।",
  "t3.forensic":"प्रयोगशालाएँ घटनास्थल के नमूने की तुलना संदर्भ नमूनों से लगभग 13–20 चिह्नकों पर करती हैं। मिलान समर्थन करता है और बेमेल व्यक्ति को बाहर करता है; विशेषज्ञ और न्यायालय सावधानी से साक्ष्य परखते हैं, और नमूनों को मिलने से बचाना ज़रूरी है।",
  "t3.paternity":"बच्चे की हर पट्टी माँ या पिता से आनी चाहिए। यदि पुरुष में वह पट्टी नहीं जो माँ से नहीं आई, तो वह बाहर हो जाता है; यदि सब हैं, तो संख्याएँ साक्ष्य की मज़बूती बताती हैं। परिणाम गोपनीय रखे जाते हैं और परामर्शदाता समझाते हैं।",
  "t3.ancestry":"वंश परीक्षण किट 20 नहीं, लाखों चिह्नक पढ़ती हैं: केवल 20 से बहुत से असंबंधित लोग संयोग से मिल जाते। संबंधी डीएनए के लंबे भाग साझा करते हैं: माता-पिता से लगभग 50 %, दादा-दादी से 25 %, चचेरे भाई-बहन से 12.5 %।",
  "t3.disease":"आनुवंशिक परीक्षण किसी दुर्लभ रोग के पीछे बदला हुआ जीन खोज सकते हैं। वाहक में एक बदली प्रति होती है और वह प्रायः स्वस्थ रहता है; बच्चा तभी प्रभावित होता है जब दोनों प्रतियाँ बदली हों। प्रश्न हों तो डॉक्टर या आनुवंशिक परामर्शदाता से मिलें।",
  "t4":"पूछिए: कितने चिह्नकों पर संयोगी मिलान पूरी दुनिया (8 अरब) में 1 से भी कम हो जाता है? n को एक-एक करके बढ़ाइए।",
  "q1":"बोर्ड पर: {n} चिह्नक, एक चिह्नक पर मिलान की संभावना p = {p}, जनसंख्या {N} दस लाख। P, 'कितनों में एक' और संयोग से अपेक्षित मिलानों की संख्या ज्ञात कीजिए।",
  "a1":"P = {P} ({X} में 1); लगभग {E} संयोगी मिलान",
  "q2":"हर चिह्नक किसी यादृच्छिक व्यक्ति से {p} संभावना से मिलता है। सभी {n} चिह्नकों के मिलने की संभावना क्या है?",
  "q3":"एक अप्रभावी स्थिति: किसी जीन की {d} प्रतियों में से 1 में बदलाव है। 10 लाख लोगों में कितनों की दोनों प्रतियाँ बदली होंगी?",
  "a3":"लगभग {A} लोग",
  "q4":"एक चिह्नक पर माँ में {a} और {b} दोहराव हैं, बच्चे में {a} और {c}। कौन-सी पट्टी जैविक पिता से आई? पुरुष P में {c} और {d} हैं; पुरुष Q में {e} और {f}। इस चिह्नक पर कौन बाहर होता है?",
  "s4a":"बच्चे का {a} माँ से आ सकता है, इसलिए {c} पिता से आया होगा",
  "s4b":"P में {c} है: बाहर नहीं; Q ({e}, {f}) में {c} नहीं: बाहर",
  "a4":"पिता से {c} दोहराव; Q बाहर है (P बाहर नहीं, पर केवल एक चिह्नक से सिद्ध नहीं होता)",
  "l.ladder":"मापक सीढ़ी","l.scene":"नमूना","l.pa":"व्यक्ति A","l.pb":"व्यक्ति B","l.mother":"माँ","l.child":"बच्चा","l.man":"पुरुष","l.you":"आप","l.rel":"संबंधी","l.unrel":"असंबंधित","l.normal":"सामान्य","l.carrier":"वाहक","l.aff":"प्रभावित",
  "c.res.forensic":"नमूना व्यक्ति B से मिलता है","c.res.paternity":"बच्चा: आधी पट्टियाँ हर माता-पिता से","c.res.ancestry":"संबंधी आधी पट्टियाँ साझा करता है","c.res.disease":"बदला जीन: अलग पट्टियाँ",
  "c.meter":"हर चिह्नक के साथ संयोगी मिलान घटता है","c.exp":"{N} दस लाख में संयोगी मिलान:","c.more":"लगभग {E} लोग","c.none":"लगभग निश्चित रूप से कोई नहीं","c.some":"लगभग {E}",
  "c.fact1":"जीनोम ≈ 3.2 अरब क्षार युग्म","c.fact2":"≈ 20,000 जीन","c.fact3":"दो व्यक्ति ≈ 99.9 % समान","c.care":"नमूने और परिणाम सावधानी से रखें","c.doc":"प्रश्न हों? डॉक्टर से मिलें"
 },
 te:{
   "sw.st_forensic":"ఒక ఫోరెన్సిక్ ప్రయోగశాల నేర స్థలంలోని నమూనాను ఒక వ్యక్తి డీఎన్ఏతో {n} గుర్తుల వద్ద పోలుస్తుంది (మనుషుల డీఎన్ఏ వేరుగా ఉండే చోట్లు).","sw.st_paternity":"పితృత్వ పరీక్ష ఒక పిల్లవాడిని, ఒక వ్యక్తిని {n} గుర్తుల వద్ద పోలుస్తుంది (మనుషుల డీఎన్ఏ వేరుగా ఉండే చోట్లు).","sw.st_ancestry":"వంశ పరీక్ష కిట్ ఇద్దరు వ్యక్తులను {n} గుర్తుల వద్ద పోలుస్తుంది (మనుషుల డీఎన్ఏ వేరుగా ఉండే చోట్లు).","sw.st_disease2":"ఒక జన్యువు రెండు ప్రతుల్లోనూ అరుదైన మార్పు ఉన్నప్పుడే ఒక అరుదైన వ్యాధి కనిపిస్తుంది.","sw.st_disease":"ఒక జన్యువు ప్రతులన్నిటిలో (మొత్తం {n}) అరుదైన మార్పు ఉన్నప్పుడే ఒక అరుదైన వ్యాధి కనిపిస్తుంది.","sw.each":"ప్రతి ప్రతిలో మార్పు ఉండే అవకాశం {pp}.","sw.rand":"ఏ వ్యక్తి అయినా ఒక గుర్తు వద్ద సరిపోలే అవకాశం {pp}.","sw.mult":"అవకాశాలు ఒకదానిపై ఒకటి ప్రభావం చూపనప్పుడు (వేర్వేరు నాణేల ఎగరవేతలా), <b>అన్నీ</b> జరిగే అవకాశం = ఒక్క అవకాశాన్ని మళ్లీ మళ్లీ గుణించడం.","sw.c1":"1 గుర్తుతో అవకాశం కేవలం {pp}: <b>{x} లో 1 అవకాశం</b>.","sw.c1e":"1 గుర్తుతో అవకాశం కేవలం {pp}: <b>{x} లో 1 అవకాశం</b> (10{sup} = 1 తర్వాత {e} సున్నాలు).","sw.cN":"{pp} ని {n} సార్లు గుణించు: <b>{x} లో 1 అవకాశం</b>.","sw.cNe":"{pp} ని {n} సార్లు గుణించు: <b>{x} లో 1 అవకాశం</b> (10{sup} = 1 తర్వాత {e} సున్నాలు).","sw.almost0":"దాదాపు 0","sw.dzOne":"{N} మిలియన్ల మందిలో సుమారు <b>{E}</b> వ్యక్తికి ఇది ఉంటుంది.","sw.dzMany":"{N} మిలియన్ల మందిలో సుమారు <b>{E}</b> మందికి ఇది ఉంటుంది.","sw.mLess":"{N} మిలియన్ల మందిలో సుమారు <b>{E}</b> మంది కేవలం యాదృచ్ఛికంగా సరిపోలుతారు. ఇది ఒకటి కంటే తక్కువ, కాబట్టి సరిపోలిక సరైన వ్యక్తి వైపు బలంగా చూపిస్తుంది.","sw.mMore":"{N} మిలియన్ల మందిలో సుమారు <b>{E}</b> మంది కేవలం యాదృచ్ఛికంగా సరిపోలుతారు. ఇది ఒకటి కంటే ఎక్కువ, కాబట్టి సరిపోలిక ఒక్కటే సరిపడా రుజువు కాదు.","sw.doc":"నిజమైన పరీక్ష ఫలితాలను డాక్టర్లు, జన్యు సలహాదారులు వివరిస్తారు.","sw.priv":"డీఎన్ఏ ఫలితాలు వ్యక్తిగతమైనవి: ప్రయోగశాలలు వాటిని జాగ్రత్తగా చూసుకుంటాయి.","sw.try":"ప్రయత్నించు: \"పోల్చిన గుర్తులు\" స్లైడర్‌తో గుర్తులు పెంచి, యాదృచ్ఛిక సరిపోలిక మీటర్ తగ్గడం చూడు.",
  "name":"మానవ జీనోమ్, డీఎన్ఏ వేలిముద్రణ",
  "fsub":"P = సంబంధం లేని వ్యక్తి యాదృచ్ఛికంగా సరిపోయే అవకాశం, p = ఒక గుర్తు సరిపోయే అవకాశం, n = పోల్చిన గుర్తులు; యాదృచ్ఛికంగా సరిపోయేవారు = N × P",
  "idea":"మానవ జీనోమ్‌లో దాదాపు 320 కోట్ల క్షార జతలు, దాదాపు 20,000 జన్యువులు ఉన్నాయి; ఏ ఇద్దరు వ్యక్తులైనా దాదాపు 99.9 % ఒకేలా ఉంటారు. డీఎన్ఏ వేలిముద్రణ ఎక్కువగా మారే కొన్ని చోట్లను చూస్తుంది: చిన్న పునరావృత్తులతో ఏర్పడిన గుర్తులు. ఒక గుర్తు సరిపోతే తక్కువ తెలుస్తుంది; చాలా స్వతంత్ర గుర్తులు సరిపోతే యాదృచ్ఛిక సరిపోలిక దాదాపు అసాధ్యం.",
  "p.n":"పోల్చిన గుర్తులు n","p.p":"ఒక గుర్తు సరిపోయే అవకాశం p","p.N":"జనాభా N (మిలియన్లు)",
  "ex.forensic":"🔎 ఫోరెన్సిక్ ప్రయోగశాల: నమూనా పోలిక","ex.paternity":"👪 పితృత్వ పరీక్ష","ex.ancestry":"🌏 వంశ చరిత్ర పరీక్ష కిట్","ex.disease":"🏥 ఒక అరుదైన వ్యాధి జన్యువు",
  "v.P":"యాదృచ్ఛిక సరిపోలిక P","v.X":"ఇంతమందిలో ఒకరు","v.E":"అంచనా సరిపోలికలు N × P",
  "t1":"మొత్తం {n} గుర్తులు యాదృచ్ఛికంగా సరిపోయే అవకాశం P = {p}^{n} = {P}, అంటే దాదాపు {X} లో 1. {N} మిలియన్ల మందిలో దాదాపు {E} మంది యాదృచ్ఛికంగా సరిపోతారు.",
  "t1d":"ఒక అరుదైన రూపం పౌనఃపున్యం p = {p}. అప్రబల స్థితికి రెండు ప్రతులూ మారాలి, కాబట్టి P = {p}^{n} = {P}: దాదాపు {X} లో 1, లేదా {N} మిలియన్లలో {E} మంది.",
  "t2":"ఎందుకు గుణించాలి: ప్రతి గుర్తు విడిగా అనువంశికంగా వస్తుంది, వేర్వేరు పాచికల్లా. ప్రతి బిడ్డకు ప్రతి గుర్తు ఒక ప్రతి తల్లి నుండి, ఒకటి తండ్రి నుండి వస్తుంది, కాబట్టి సగం పట్టీలు తల్లితో, సగం జీవ సంబంధ తండ్రితో సరిపోతాయి. ఏకరూప కవలలకు అన్నీ సరిపోతాయి.",
  "t3.forensic":"ప్రయోగశాలలు సంఘటన స్థలం నమూనాను సూచన నమూనాలతో దాదాపు 13–20 గుర్తులపై పోలుస్తాయి. సరిపోలిక మద్దతిస్తుంది, తేడా తోసిపుచ్చుతుంది; నిపుణులు, న్యాయస్థానాలు జాగ్రత్తగా సాక్ష్యాన్ని పరిశీలిస్తాయి, నమూనాలు కలవకుండా జాగ్రత్త పడాలి.",
  "t3.paternity":"బిడ్డ ప్రతి పట్టీ తల్లి నుండి గానీ తండ్రి నుండి గానీ రావాలి. తల్లి నుండి రాని పట్టీ ఆ పురుషుడిలో లేకపోతే అతను మినహాయించబడతాడు; అన్నీ ఉంటే సంఖ్యలు సాక్ష్యం బలాన్ని చూపుతాయి. ఫలితాలు గోప్యంగా ఉంచి సలహాదారు వివరిస్తారు.",
  "t3.ancestry":"వంశ చరిత్ర కిట్లు 20 కాదు, లక్షల గుర్తులను చదువుతాయి: 20 మాత్రమే అయితే చాలా మంది సంబంధం లేనివారు యాదృచ్ఛికంగా సరిపోతారు. బంధువులు డీఎన్ఏ పొడవైన భాగాలను పంచుకుంటారు: తల్లిదండ్రులతో దాదాపు 50 %, తాతయ్యతో 25 %, బావ-మరదళ్ళ వంటి మొదటి వరుస బంధువులతో 12.5 %.",
  "t3.disease":"జన్యు పరీక్షలు అరుదైన వ్యాధి వెనుక ఉన్న మారిన జన్యువును కనుగొనగలవు. వాహకంలో ఒక మారిన ప్రతి ఉంటుంది, సాధారణంగా ఆరోగ్యంగా ఉంటారు; రెండు ప్రతులూ మారితేనే బిడ్డ ప్రభావితమవుతుంది. సందేహాలుంటే వైద్యుడిని లేదా జన్యు సలహాదారుని కలవండి.",
  "t4":"అడగండి: ఎన్ని గుర్తులు పోలిస్తే యాదృచ్ఛిక సరిపోలిక మొత్తం ప్రపంచంలో (800 కోట్లు) 1 కంటే తక్కువ అవుతుంది? n ను ఒక్కొక్కటిగా పెంచండి.",
  "q1":"బోర్డుపై: {n} గుర్తులు, ఒక గుర్తు సరిపోయే అవకాశం p = {p}, జనాభా {N} మిలియన్లు. P, 'ఎంతమందిలో ఒకరు', యాదృచ్ఛిక సరిపోలికల అంచనా సంఖ్య కనుగొనండి.",
  "a1":"P = {P} ({X} లో 1); దాదాపు {E} యాదృచ్ఛిక సరిపోలికలు",
  "q2":"ప్రతి గుర్తు యాదృచ్ఛిక వ్యక్తితో {p} అవకాశంతో సరిపోతుంది. మొత్తం {n} గుర్తులు సరిపోయే అవకాశం ఎంత?",
  "q3":"ఒక అప్రబల స్థితి: ఒక జన్యువు ప్రతి {d} ప్రతుల్లో 1 లో మార్పు ఉంది. 10 లక్షల మందిలో ఎంతమందికి రెండు ప్రతులూ మారి ఉంటాయి?",
  "a3":"దాదాపు {A} మంది",
  "q4":"ఒక గుర్తు వద్ద తల్లికి {a}, {b} పునరావృత్తులు, బిడ్డకు {a}, {c} ఉన్నాయి. ఏ పట్టీ జీవ సంబంధ తండ్రి నుండి వచ్చింది? పురుషుడు P కి {c}, {d}; పురుషుడు Q కి {e}, {f} ఉన్నాయి. ఈ గుర్తు వద్ద ఎవరు మినహాయించబడతారు?",
  "s4a":"బిడ్డ {a} తల్లి నుండి రావచ్చు, కాబట్టి {c} తండ్రి నుండి రావాలి",
  "s4b":"P కి {c} ఉంది: మినహాయింపు లేదు; Q ({e}, {f}) కి {c} లేదు: మినహాయింపు",
  "a4":"తండ్రి నుండి {c} పునరావృత్తులు; Q మినహాయించబడతాడు (P కాదు, కానీ ఒక్క గుర్తుతో నిరూపణ కాదు)",
  "l.ladder":"కొలమానం","l.scene":"నమూనా","l.pa":"వ్యక్తి A","l.pb":"వ్యక్తి B","l.mother":"తల్లి","l.child":"బిడ్డ","l.man":"పురుషుడు","l.you":"మీరు","l.rel":"బంధువు","l.unrel":"సంబంధం లేనివారు","l.normal":"సాధారణ","l.carrier":"వాహకం","l.aff":"ప్రభావితం",
  "c.res.forensic":"నమూనా వ్యక్తి B తో సరిపోతుంది","c.res.paternity":"బిడ్డ: సగం పట్టీలు ఒక్కొక్కరి నుండి","c.res.ancestry":"బంధువు సగం పట్టీలు పంచుకుంటారు","c.res.disease":"మారిన జన్యువు: వేరే పట్టీలు",
  "c.meter":"ప్రతి గుర్తుతో యాదృచ్ఛిక సరిపోలిక తగ్గుతుంది","c.exp":"{N} మిలియన్లలో యాదృచ్ఛిక సరిపోలికలు:","c.more":"దాదాపు {E} మంది","c.none":"దాదాపు ఎవరూ ఉండరు","c.some":"దాదాపు {E}",
  "c.fact1":"జీనోమ్ ≈ 320 కోట్ల క్షార జతలు","c.fact2":"≈ 20,000 జన్యువులు","c.fact3":"ఇద్దరు వ్యక్తులు ≈ 99.9 % ఒకేలా","c.care":"నమూనాలు, ఫలితాలు జాగ్రత్తగా","c.doc":"సందేహమా? వైద్యుడిని కలవండి"
 },
 ta:{
   "sw.st_forensic":"ஒரு தடய அறிவியல் ஆய்வகம் குற்ற இடத்து மாதிரியை ஒருவரின் டிஎன்ஏ-வுடன் {n} குறிப்பான்களில் ஒப்பிடுகிறது (மக்களின் டிஎன்ஏ வேறுபடும் இடங்கள்).","sw.st_paternity":"தந்தைமைச் சோதனை ஒரு குழந்தையையும் ஒரு ஆணையும் {n} குறிப்பான்களில் ஒப்பிடுகிறது (மக்களின் டிஎன்ஏ வேறுபடும் இடங்கள்).","sw.st_ancestry":"மரபுவழிச் சோதனைக் கருவி இருவரை {n} குறிப்பான்களில் ஒப்பிடுகிறது (மக்களின் டிஎன்ஏ வேறுபடும் இடங்கள்).","sw.st_disease2":"ஒரு மரபணுவின் இரண்டு நகல்களிலும் அரிய மாற்றம் இருந்தால் மட்டுமே ஒரு அரிய நோய் தோன்றும்.","sw.st_disease":"ஒரு மரபணுவின் எல்லா நகல்களிலும் (மொத்தம் {n}) அரிய மாற்றம் இருந்தால் மட்டுமே ஒரு அரிய நோய் தோன்றும்.","sw.each":"ஒவ்வொரு நகலிலும் மாற்றம் இருக்கும் வாய்ப்பு {pp}.","sw.rand":"யாரோ ஒருவர் ஒரு குறிப்பானில் பொருந்தும் வாய்ப்பு {pp}.","sw.mult":"வாய்ப்புகள் ஒன்றையொன்று பாதிக்காதபோது (தனித்தனி நாணயச் சுண்டல்கள் போல), <b>எல்லாம்</b> நடக்கும் வாய்ப்பு = ஒற்றை வாய்ப்பை மீண்டும் மீண்டும் பெருக்குவது.","sw.c1":"1 குறிப்பானுடன் வாய்ப்பு வெறும் {pp}: <b>{x}-இல் 1 வாய்ப்பு</b>.","sw.c1e":"1 குறிப்பானுடன் வாய்ப்பு வெறும் {pp}: <b>{x}-இல் 1 வாய்ப்பு</b> (10{sup} = 1-க்குப் பின் {e} சுழிகள்).","sw.cN":"{pp}-ஐ {n} முறை பெருக்கு: <b>{x}-இல் 1 வாய்ப்பு</b>.","sw.cNe":"{pp}-ஐ {n} முறை பெருக்கு: <b>{x}-இல் 1 வாய்ப்பு</b> (10{sup} = 1-க்குப் பின் {e} சுழிகள்).","sw.almost0":"கிட்டத்தட்ட 0","sw.dzOne":"{N} மில்லியன் மக்களில் சுமார் <b>{E}</b> நபருக்கு இது இருக்கும்.","sw.dzMany":"{N} மில்லியன் மக்களில் சுமார் <b>{E}</b> பேருக்கு இது இருக்கும்.","sw.mLess":"{N} மில்லியன் மக்களில் சுமார் <b>{E}</b> பேர் தற்செயலாகவே பொருந்துவார்கள். இது ஒன்றைவிடக் குறைவு, எனவே பொருத்தம் சரியான நபரை வலுவாகக் காட்டுகிறது.","sw.mMore":"{N} மில்லியன் மக்களில் சுமார் <b>{E}</b> பேர் தற்செயலாகவே பொருந்துவார்கள். இது ஒன்றைவிட அதிகம், எனவே பொருத்தம் மட்டுமே போதுமான சான்று அல்ல.","sw.doc":"உண்மையான சோதனை முடிவுகளை மருத்துவர்களும் மரபியல் ஆலோசகர்களும் விளக்குவார்கள்.","sw.priv":"டிஎன்ஏ முடிவுகள் தனிப்பட்டவை: ஆய்வகங்கள் அவற்றைக் கவனமாகக் கையாளுகின்றன.","sw.try":"முயன்று பார்: \"ஒப்பிட்ட குறிப்பான்கள்\" நழுவியால் குறிப்பான்களைக் கூட்டி, தற்செயல் பொருத்த மீட்டர் குறைவதைப் பார்.",
  "name":"மனித மரபணுத் தொகுதி, டிஎன்ஏ கைரேகை முறை",
  "fsub":"P = உறவில்லாத ஒருவர் தற்செயலாகப் பொருந்தும் வாய்ப்பு, p = ஒரு குறிப்பான் பொருந்தும் வாய்ப்பு, n = ஒப்பிட்ட குறிப்பான்கள்; தற்செயல் பொருத்தங்கள் = N × P",
  "idea":"மனித மரபணுத் தொகுதியில் சுமார் 320 கோடி கார இணைகளும் சுமார் 20,000 மரபணுக்களும் உள்ளன; எந்த இருவரும் சுமார் 99.9 % ஒன்றுபோல் இருப்பர். டிஎன்ஏ கைரேகை முறை அதிகம் மாறுபடும் சில இடங்களைப் பார்க்கிறது: சிறு மீள்வரிசைகளால் ஆன குறிப்பான்கள். ஒரு குறிப்பான் பொருந்துவது குறைவாகவே சொல்கிறது; பல சார்பற்ற குறிப்பான்கள் பொருந்தினால் தற்செயல் பொருத்தம் மிக அரிது.",
  "p.n":"ஒப்பிட்ட குறிப்பான்கள் n","p.p":"ஒரு குறிப்பான் பொருந்தும் வாய்ப்பு p","p.N":"மக்கள்தொகை N (மில்லியன்)",
  "ex.forensic":"🔎 தடய அறிவியல் ஆய்வகம்: மாதிரி ஒப்பீடு","ex.paternity":"👪 தந்தைமை சோதனை","ex.ancestry":"🌏 மூதாதையர் சோதனைப் பெட்டி","ex.disease":"🏥 ஒரு அரிய நோய் மரபணு",
  "v.P":"தற்செயல் பொருத்தம் P","v.X":"இத்தனையில் ஒன்று","v.E":"எதிர்பார்க்கும் பொருத்தங்கள் N × P",
  "t1":"எல்லா {n} குறிப்பான்களும் தற்செயலாகப் பொருந்தும் வாய்ப்பு P = {p}^{n} = {P}, அதாவது சுமார் {X} இல் 1. {N} மில்லியன் மக்களில் சுமார் {E} பேர் தற்செயலாகப் பொருந்துவர்.",
  "t1d":"ஒரு அரிய வடிவத்தின் அதிர்வெண் p = {p}. ஒடுங்கு நிலைக்கு இரு நகல்களும் மாறியிருக்க வேண்டும், எனவே P = {p}^{n} = {P}: சுமார் {X} இல் 1, அல்லது {N} மில்லியனில் {E} பேர்.",
  "t2":"ஏன் பெருக்குகிறோம்: ஒவ்வொரு குறிப்பானும் தனித்தனியாக மரபுவழி வருகிறது, தனித்தனி பகடைகள் போல. ஒவ்வொரு குழந்தையும் ஒவ்வொரு குறிப்பானின் ஒரு நகலைத் தாயிடமிருந்தும் ஒன்றைத் தந்தையிடமிருந்தும் பெறுகிறது; எனவே பாதி பட்டைகள் தாயுடனும் பாதி உயிரியல் தந்தையுடனும் பொருந்தும். ஒத்த இரட்டையர் அனைத்தையும் பகிர்வர்.",
  "t3.forensic":"ஆய்வகங்கள் நிகழ்விடத்தின் மாதிரியைக் குறிப்பு மாதிரிகளுடன் சுமார் 13–20 குறிப்பான்களில் ஒப்பிடுகின்றன. பொருத்தம் ஆதரிக்கிறது, பொருந்தாமை விலக்குகிறது; வல்லுநர்களும் நீதிமன்றங்களும் கவனமாகச் சான்றை மதிப்பிடுகின்றனர்; மாதிரிகள் கலக்காமல் கையாளப்பட வேண்டும்.",
  "t3.paternity":"குழந்தையின் ஒவ்வொரு பட்டையும் தாயிடமோ தந்தையிடமோ இருந்து வர வேண்டும். தாயிடமிருந்து வராத பட்டை அந்த ஆணிடம் இல்லையெனில் அவர் விலக்கப்படுவார்; எல்லாம் இருந்தால் எண்கள் சான்றின் வலிமையைக் காட்டும். முடிவுகள் இரகசியமாக வைக்கப்பட்டு ஆலோசகர் விளக்குவார்.",
  "t3.ancestry":"மூதாதையர் சோதனைப் பெட்டிகள் 20 அல்ல, லட்சக்கணக்கான குறிப்பான்களைப் படிக்கின்றன: 20 மட்டும் என்றால் உறவில்லாத பலர் தற்செயலாகப் பொருந்துவர். உறவினர்கள் டிஎன்ஏவின் நீண்ட பகுதிகளைப் பகிர்கின்றனர்: பெற்றோருடன் சுமார் 50 %, தாத்தா பாட்டியுடன் 25 %, முதல்நிலை உறவினருடன் 12.5 %.",
  "t3.disease":"மரபணுச் சோதனைகள் ஒரு அரிய நோய்க்குப் பின்னால் உள்ள மாறிய மரபணுவைக் கண்டறியலாம். கடத்தியிடம் ஒரு மாறிய நகல் இருக்கும், பொதுவாக நலமாக இருப்பார்; இரு நகல்களும் மாறினால் மட்டுமே குழந்தை பாதிக்கப்படும். ஐயம் இருந்தால் மருத்துவரையோ மரபணு ஆலோசகரையோ அணுகவும்.",
  "t4":"கேளுங்கள்: எத்தனை குறிப்பான்கள் ஒப்பிட்டால் தற்செயல் பொருத்தம் உலகம் முழுவதிலும் (800 கோடி) 1 ஐ விடக் குறைவாகும்? n ஐ ஒவ்வொன்றாக உயர்த்துங்கள்.",
  "q1":"பலகையில்: {n} குறிப்பான்கள், ஒரு குறிப்பான் பொருந்தும் வாய்ப்பு p = {p}, மக்கள்தொகை {N} மில்லியன். P, 'எத்தனையில் ஒன்று', எதிர்பார்க்கும் தற்செயல் பொருத்தங்கள் ஆகியவற்றைக் காண்க.",
  "a1":"P = {P} ({X} இல் 1); சுமார் {E} தற்செயல் பொருத்தங்கள்",
  "q2":"ஒவ்வொரு குறிப்பானும் ஒரு சீரற்ற நபருடன் {p} வாய்ப்பில் பொருந்துகிறது. எல்லா {n} குறிப்பான்களும் பொருந்தும் வாய்ப்பு என்ன?",
  "q3":"ஒரு ஒடுங்கு நிலை: ஒரு மரபணுவின் {d} நகல்களில் 1 இல் மாற்றம் உள்ளது. 10 லட்சம் பேரில் எத்தனை பேருக்கு இரு நகல்களும் மாறியிருக்கும்?",
  "a3":"சுமார் {A} பேர்",
  "q4":"ஒரு குறிப்பானில் தாயிடம் {a}, {b} மீள்வரிசைகள், குழந்தையிடம் {a}, {c} உள்ளன. எந்தப் பட்டை உயிரியல் தந்தையிடமிருந்து வந்தது? ஆண் P இடம் {c}, {d}; ஆண் Q இடம் {e}, {f}. இந்தக் குறிப்பானில் யார் விலக்கப்படுவார்?",
  "s4a":"குழந்தையின் {a} தாயிடமிருந்து வரலாம், எனவே {c} தந்தையிடமிருந்து வர வேண்டும்",
  "s4b":"P இடம் {c} உள்ளது: விலக்கு இல்லை; Q ({e}, {f}) இடம் {c} இல்லை: விலக்கு",
  "a4":"தந்தையிடமிருந்து {c} மீள்வரிசைகள்; Q விலக்கப்படுவார் (P இல்லை, ஆனால் ஒரே குறிப்பான் நிரூபணம் அல்ல)",
  "l.ladder":"அளவுகோல்","l.scene":"மாதிரி","l.pa":"நபர் A","l.pb":"நபர் B","l.mother":"தாய்","l.child":"குழந்தை","l.man":"ஆண்","l.you":"நீங்கள்","l.rel":"உறவினர்","l.unrel":"உறவில்லாதவர்","l.normal":"வழக்கமான","l.carrier":"கடத்தி","l.aff":"பாதிப்பு",
  "c.res.forensic":"மாதிரி நபர் B உடன் பொருந்துகிறது","c.res.paternity":"குழந்தை: பாதி பட்டைகள் ஒவ்வொருவரிடமும்","c.res.ancestry":"உறவினர் பாதி பட்டைகளைப் பகிர்கிறார்","c.res.disease":"மாறிய மரபணு: வேறு பட்டைகள்",
  "c.meter":"ஒவ்வொரு குறிப்பானுக்கும் தற்செயல் பொருத்தம் குறைகிறது","c.exp":"{N} மில்லியனில் தற்செயல் பொருத்தங்கள்:","c.more":"சுமார் {E} பேர்","c.none":"ஏறக்குறைய யாருமில்லை","c.some":"சுமார் {E}",
  "c.fact1":"மரபணுத் தொகுதி ≈ 320 கோடி கார இணைகள்","c.fact2":"≈ 20,000 மரபணுக்கள்","c.fact3":"இருவர் ≈ 99.9 % ஒன்றுபோல்","c.care":"மாதிரிகளையும் முடிவுகளையும் கவனமாக","c.doc":"ஐயமா? மருத்துவரை அணுகவும்"
 },
 kn:{
   "sw.st_forensic":"ಒಂದು ವಿಧಿವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ ಅಪರಾಧ ಸ್ಥಳದ ಮಾದರಿಯನ್ನು ಒಬ್ಬ ವ್ಯಕ್ತಿಯ ಡಿಎನ್ಎ ಜೊತೆ {n} ಗುರುತುಗಳಲ್ಲಿ ಹೋಲಿಸುತ್ತದೆ (ಜನರ ಡಿಎನ್ಎ ಬೇರೆಯಾಗುವ ಸ್ಥಳಗಳು).","sw.st_paternity":"ಪಿತೃತ್ವ ಪರೀಕ್ಷೆ ಒಂದು ಮಗು ಮತ್ತು ಒಬ್ಬ ಪುರುಷನನ್ನು {n} ಗುರುತುಗಳಲ್ಲಿ ಹೋಲಿಸುತ್ತದೆ (ಜನರ ಡಿಎನ್ಎ ಬೇರೆಯಾಗುವ ಸ್ಥಳಗಳು).","sw.st_ancestry":"ವಂಶಾವಳಿ ಕಿಟ್ ಇಬ್ಬರನ್ನು {n} ಗುರುತುಗಳಲ್ಲಿ ಹೋಲಿಸುತ್ತದೆ (ಜನರ ಡಿಎನ್ಎ ಬೇರೆಯಾಗುವ ಸ್ಥಳಗಳು).","sw.st_disease2":"ಒಂದು ಜೀನ್‌ನ ಎರಡೂ ಪ್ರತಿಗಳಲ್ಲಿ ಅಪರೂಪದ ಬದಲಾವಣೆ ಇದ್ದಾಗ ಮಾತ್ರ ಒಂದು ಅಪರೂಪದ ರೋಗ ಕಾಣಿಸುತ್ತದೆ.","sw.st_disease":"ಒಂದು ಜೀನ್‌ನ ಎಲ್ಲ ಪ್ರತಿಗಳಲ್ಲಿ (ಒಟ್ಟು {n}) ಅಪರೂಪದ ಬದಲಾವಣೆ ಇದ್ದಾಗ ಮಾತ್ರ ಒಂದು ಅಪರೂಪದ ರೋಗ ಕಾಣಿಸುತ್ತದೆ.","sw.each":"ಪ್ರತಿ ಪ್ರತಿಯಲ್ಲಿ ಬದಲಾವಣೆ ಇರುವ ಸಾಧ್ಯತೆ {pp}.","sw.rand":"ಯಾರೇ ಒಬ್ಬರು ಒಂದು ಗುರುತಿನಲ್ಲಿ ಹೊಂದುವ ಸಾಧ್ಯತೆ {pp}.","sw.mult":"ಸಾಧ್ಯತೆಗಳು ಒಂದರ ಮೇಲೊಂದು ಪರಿಣಾಮ ಬೀರದಿದ್ದಾಗ (ಬೇರೆ ಬೇರೆ ನಾಣ್ಯ ಚಿಮ್ಮುವಿಕೆಯಂತೆ), <b>ಎಲ್ಲವೂ</b> ನಡೆಯುವ ಸಾಧ್ಯತೆ = ಒಂದು ಸಾಧ್ಯತೆಯನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಗುಣಿಸುವುದು.","sw.c1":"1 ಗುರುತಿನೊಂದಿಗೆ ಸಾಧ್ಯತೆ ಕೇವಲ {pp}: <b>{x} ರಲ್ಲಿ 1 ಅವಕಾಶ</b>.","sw.c1e":"1 ಗುರುತಿನೊಂದಿಗೆ ಸಾಧ್ಯತೆ ಕೇವಲ {pp}: <b>{x} ರಲ್ಲಿ 1 ಅವಕಾಶ</b> (10{sup} = 1 ರ ನಂತರ {e} ಸೊನ್ನೆಗಳು).","sw.cN":"{pp} ಅನ್ನು {n} ಬಾರಿ ಗುಣಿಸು: <b>{x} ರಲ್ಲಿ 1 ಅವಕಾಶ</b>.","sw.cNe":"{pp} ಅನ್ನು {n} ಬಾರಿ ಗುಣಿಸು: <b>{x} ರಲ್ಲಿ 1 ಅವಕಾಶ</b> (10{sup} = 1 ರ ನಂತರ {e} ಸೊನ್ನೆಗಳು).","sw.almost0":"ಬಹುತೇಕ 0","sw.dzOne":"{N} ಮಿಲಿಯನ್ ಜನರಲ್ಲಿ ಸುಮಾರು <b>{E}</b> ವ್ಯಕ್ತಿಗೆ ಇದು ಇರುತ್ತದೆ.","sw.dzMany":"{N} ಮಿಲಿಯನ್ ಜನರಲ್ಲಿ ಸುಮಾರು <b>{E}</b> ಜನರಿಗೆ ಇದು ಇರುತ್ತದೆ.","sw.mLess":"{N} ಮಿಲಿಯನ್ ಜನರಲ್ಲಿ ಸುಮಾರು <b>{E}</b> ಜನರು ಕೇವಲ ಆಕಸ್ಮಿಕವಾಗಿ ಹೊಂದುತ್ತಾರೆ. ಇದು ಒಂದಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಹೊಂದಿಕೆ ಸರಿಯಾದ ವ್ಯಕ್ತಿಯತ್ತ ಬಲವಾಗಿ ತೋರಿಸುತ್ತದೆ.","sw.mMore":"{N} ಮಿಲಿಯನ್ ಜನರಲ್ಲಿ ಸುಮಾರು <b>{E}</b> ಜನರು ಕೇವಲ ಆಕಸ್ಮಿಕವಾಗಿ ಹೊಂದುತ್ತಾರೆ. ಇದು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಹೊಂದಿಕೆ ಒಂದೇ ಸಾಕಷ್ಟು ಪುರಾವೆಯಲ್ಲ.","sw.doc":"ನಿಜವಾದ ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶಗಳನ್ನು ವೈದ್ಯರು ಮತ್ತು ಆನುವಂಶಿಕ ಸಲಹೆಗಾರರು ವಿವರಿಸುತ್ತಾರೆ.","sw.priv":"ಡಿಎನ್ಎ ಫಲಿತಾಂಶಗಳು ಖಾಸಗಿ: ಪ್ರಯೋಗಾಲಯಗಳು ಅವುಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ನಿರ್ವಹಿಸುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸು: \"ಹೋಲಿಸಿದ ಗುರುತುಗಳು\" ಸ್ಲೈಡರ್‌ನಿಂದ ಗುರುತುಗಳನ್ನು ಹೆಚ್ಚಿಸಿ, ಆಕಸ್ಮಿಕ ಹೊಂದಿಕೆ ಮೀಟರ್ ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಮಾನವ ಜೀನೋಮ್ ಮತ್ತು ಡಿಎನ್ಎ ಬೆರಳಚ್ಚು",
  "fsub":"P = ಸಂಬಂಧವಿಲ್ಲದ ವ್ಯಕ್ತಿ ಆಕಸ್ಮಿಕವಾಗಿ ಹೊಂದುವ ಸಾಧ್ಯತೆ, p = ಒಂದು ಗುರುತು ಹೊಂದುವ ಸಾಧ್ಯತೆ, n = ಹೋಲಿಸಿದ ಗುರುತುಗಳು; ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆಗಳು = N × P",
  "idea":"ಮಾನವ ಜೀನೋಮ್‌ನಲ್ಲಿ ಸುಮಾರು 320 ಕೋಟಿ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು ಮತ್ತು ಸುಮಾರು 20,000 ಜೀನ್‌ಗಳಿವೆ; ಯಾವುದೇ ಇಬ್ಬರು ಸುಮಾರು 99.9 % ಒಂದೇ. ಡಿಎನ್ಎ ಬೆರಳಚ್ಚು ಹೆಚ್ಚು ಬದಲಾಗುವ ಕೆಲವು ಸ್ಥಳಗಳನ್ನು ನೋಡುತ್ತದೆ: ಸಣ್ಣ ಪುನರಾವರ್ತನೆಗಳಿಂದಾದ ಗುರುತುಗಳು. ಒಂದು ಗುರುತು ಹೊಂದಿದರೆ ಕಡಿಮೆ ತಿಳಿಯುತ್ತದೆ; ಅನೇಕ ಸ್ವತಂತ್ರ ಗುರುತುಗಳು ಹೊಂದಿದರೆ ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆ ಬಹಳ ಅಪರೂಪ.",
  "p.n":"ಹೋಲಿಸಿದ ಗುರುತುಗಳು n","p.p":"ಒಂದು ಗುರುತು ಹೊಂದುವ ಸಾಧ್ಯತೆ p","p.N":"ಜನಸಂಖ್ಯೆ N (ಮಿಲಿಯನ್)",
  "ex.forensic":"🔎 ವಿಧಿವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ: ಮಾದರಿ ಹೋಲಿಕೆ","ex.paternity":"👪 ಪಿತೃತ್ವ ಪರೀಕ್ಷೆ","ex.ancestry":"🌏 ಪೂರ್ವಜರ ಪರೀಕ್ಷಾ ಕಿಟ್","ex.disease":"🏥 ಒಂದು ಅಪರೂಪದ ರೋಗ ಜೀನ್",
  "v.P":"ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆ P","v.X":"ಇಷ್ಟರಲ್ಲಿ ಒಬ್ಬರು","v.E":"ನಿರೀಕ್ಷಿತ ಹೊಂದಾಣಿಕೆಗಳು N × P",
  "t1":"ಎಲ್ಲಾ {n} ಗುರುತುಗಳು ಆಕಸ್ಮಿಕವಾಗಿ ಹೊಂದುವ ಸಾಧ್ಯತೆ P = {p}^{n} = {P}, ಅಂದರೆ ಸುಮಾರು {X} ರಲ್ಲಿ 1. {N} ಮಿಲಿಯನ್ ಜನರಲ್ಲಿ ಸುಮಾರು {E} ಜನ ಆಕಸ್ಮಿಕವಾಗಿ ಹೊಂದುತ್ತಾರೆ.",
  "t1d":"ಒಂದು ಅಪರೂಪದ ರೂಪದ ಆವರ್ತನ p = {p}. ಅಪ್ರಬಲ ಸ್ಥಿತಿಗೆ ಎರಡೂ ಪ್ರತಿಗಳು ಬದಲಾಗಿರಬೇಕು, ಆದ್ದರಿಂದ P = {p}^{n} = {P}: ಸುಮಾರು {X} ರಲ್ಲಿ 1, ಅಥವಾ {N} ಮಿಲಿಯನ್‌ನಲ್ಲಿ {E} ಜನ.",
  "t2":"ಏಕೆ ಗುಣಿಸಬೇಕು: ಪ್ರತಿ ಗುರುತು ಪ್ರತ್ಯೇಕವಾಗಿ ಆನುವಂಶಿಕವಾಗಿ ಬರುತ್ತದೆ, ಬೇರೆ ಬೇರೆ ದಾಳಗಳಂತೆ. ಪ್ರತಿ ಮಗುವಿಗೆ ಪ್ರತಿ ಗುರುತಿನ ಒಂದು ಪ್ರತಿ ತಾಯಿಯಿಂದ, ಒಂದು ತಂದೆಯಿಂದ ಬರುತ್ತದೆ; ಆದ್ದರಿಂದ ಅರ್ಧ ಪಟ್ಟಿಗಳು ತಾಯಿಯೊಂದಿಗೆ, ಅರ್ಧ ಜೈವಿಕ ತಂದೆಯೊಂದಿಗೆ ಹೊಂದುತ್ತವೆ. ಸಮರೂಪಿ ಅವಳಿಗಳು ಎಲ್ಲವನ್ನೂ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "t3.forensic":"ಪ್ರಯೋಗಾಲಯಗಳು ಘಟನಾ ಸ್ಥಳದ ಮಾದರಿಯನ್ನು ಉಲ್ಲೇಖ ಮಾದರಿಗಳೊಂದಿಗೆ ಸುಮಾರು 13–20 ಗುರುತುಗಳಲ್ಲಿ ಹೋಲಿಸುತ್ತವೆ. ಹೊಂದಾಣಿಕೆ ಬೆಂಬಲಿಸುತ್ತದೆ, ಹೊಂದದಿರುವುದು ಹೊರಗಿಡುತ್ತದೆ; ತಜ್ಞರು ಮತ್ತು ನ್ಯಾಯಾಲಯಗಳು ಎಚ್ಚರಿಕೆಯಿಂದ ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲಿಸುತ್ತವೆ; ಮಾದರಿಗಳು ಬೆರೆಯದಂತೆ ನೋಡಿಕೊಳ್ಳಬೇಕು.",
  "t3.paternity":"ಮಗುವಿನ ಪ್ರತಿ ಪಟ್ಟಿ ತಾಯಿಯಿಂದ ಅಥವಾ ತಂದೆಯಿಂದ ಬರಬೇಕು. ತಾಯಿಯಿಂದ ಬಾರದ ಪಟ್ಟಿ ಆ ಪುರುಷನಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ ಅವನು ಹೊರಗುಳಿಯುತ್ತಾನೆ; ಎಲ್ಲವೂ ಇದ್ದರೆ ಸಂಖ್ಯೆಗಳು ಸಾಕ್ಷ್ಯದ ಬಲ ತೋರಿಸುತ್ತವೆ. ಫಲಿತಾಂಶಗಳು ಗೋಪ್ಯವಾಗಿದ್ದು ಸಲಹೆಗಾರರು ವಿವರಿಸುತ್ತಾರೆ.",
  "t3.ancestry":"ಪೂರ್ವಜರ ಕಿಟ್‌ಗಳು 20 ಅಲ್ಲ, ಲಕ್ಷಾಂತರ ಗುರುತುಗಳನ್ನು ಓದುತ್ತವೆ: 20 ಮಾತ್ರವಾದರೆ ಸಂಬಂಧವಿಲ್ಲದ ಅನೇಕರು ಆಕಸ್ಮಿಕವಾಗಿ ಹೊಂದುತ್ತಾರೆ. ಸಂಬಂಧಿಕರು ಡಿಎನ್ಎಯ ಉದ್ದ ಭಾಗಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ: ಪೋಷಕರೊಂದಿಗೆ ಸುಮಾರು 50 %, ಅಜ್ಜ-ಅಜ್ಜಿಯೊಂದಿಗೆ 25 %, ಮೊದಲ ಸೋದರ ಸಂಬಂಧಿಯೊಂದಿಗೆ 12.5 %.",
  "t3.disease":"ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆಗಳು ಅಪರೂಪದ ರೋಗದ ಹಿಂದಿನ ಬದಲಾದ ಜೀನನ್ನು ಕಂಡುಹಿಡಿಯಬಲ್ಲವು. ವಾಹಕರಲ್ಲಿ ಒಂದು ಬದಲಾದ ಪ್ರತಿ ಇರುತ್ತದೆ, ಸಾಮಾನ್ಯವಾಗಿ ಆರೋಗ್ಯವಾಗಿರುತ್ತಾರೆ; ಎರಡೂ ಪ್ರತಿಗಳು ಬದಲಾದರೆ ಮಾತ್ರ ಮಗು ಬಾಧಿತವಾಗುತ್ತದೆ. ಸಂದೇಹಗಳಿದ್ದರೆ ವೈದ್ಯರು ಅಥವಾ ಆನುವಂಶಿಕ ಸಲಹೆಗಾರರನ್ನು ಭೇಟಿಯಾಗಿ.",
  "t4":"ಕೇಳಿ: ಎಷ್ಟು ಗುರುತುಗಳನ್ನು ಹೋಲಿಸಿದರೆ ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆ ಇಡೀ ಜಗತ್ತಿನಲ್ಲಿ (800 ಕೋಟಿ) 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಆಗುತ್ತದೆ? n ಅನ್ನು ಒಂದೊಂದಾಗಿ ಹೆಚ್ಚಿಸಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಗುರುತುಗಳು, ಒಂದು ಗುರುತು ಹೊಂದುವ ಸಾಧ್ಯತೆ p = {p}, ಜನಸಂಖ್ಯೆ {N} ಮಿಲಿಯನ್. P, 'ಎಷ್ಟರಲ್ಲಿ ಒಬ್ಬರು', ನಿರೀಕ್ಷಿತ ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"P = {P} ({X} ರಲ್ಲಿ 1); ಸುಮಾರು {E} ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆಗಳು",
  "q2":"ಪ್ರತಿ ಗುರುತು ಯಾದೃಚ್ಛಿಕ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ {p} ಸಾಧ್ಯತೆಯಲ್ಲಿ ಹೊಂದುತ್ತದೆ. ಎಲ್ಲಾ {n} ಗುರುತುಗಳು ಹೊಂದುವ ಸಾಧ್ಯತೆ ಎಷ್ಟು?",
  "q3":"ಒಂದು ಅಪ್ರಬಲ ಸ್ಥಿತಿ: ಒಂದು ಜೀನಿನ ಪ್ರತಿ {d} ಪ್ರತಿಗಳಲ್ಲಿ 1 ರಲ್ಲಿ ಬದಲಾವಣೆ ಇದೆ. 10 ಲಕ್ಷ ಜನರಲ್ಲಿ ಎಷ್ಟು ಜನರಿಗೆ ಎರಡೂ ಪ್ರತಿಗಳು ಬದಲಾಗಿರುತ್ತವೆ?",
  "a3":"ಸುಮಾರು {A} ಜನ",
  "q4":"ಒಂದು ಗುರುತಿನಲ್ಲಿ ತಾಯಿಗೆ {a} ಮತ್ತು {b} ಪುನರಾವರ್ತನೆಗಳು, ಮಗುವಿಗೆ {a} ಮತ್ತು {c} ಇವೆ. ಯಾವ ಪಟ್ಟಿ ಜೈವಿಕ ತಂದೆಯಿಂದ ಬಂದಿತು? ಪುರುಷ P ಗೆ {c}, {d}; ಪುರುಷ Q ಗೆ {e}, {f} ಇವೆ. ಈ ಗುರುತಿನಲ್ಲಿ ಯಾರು ಹೊರಗುಳಿಯುತ್ತಾರೆ?",
  "s4a":"ಮಗುವಿನ {a} ತಾಯಿಯಿಂದ ಬರಬಹುದು, ಆದ್ದರಿಂದ {c} ತಂದೆಯಿಂದ ಬಂದಿರಬೇಕು",
  "s4b":"P ಗೆ {c} ಇದೆ: ಹೊರಗಿಲ್ಲ; Q ({e}, {f}) ಗೆ {c} ಇಲ್ಲ: ಹೊರಗೆ",
  "a4":"ತಂದೆಯಿಂದ {c} ಪುನರಾವರ್ತನೆ; Q ಹೊರಗುಳಿಯುತ್ತಾನೆ (P ಅಲ್ಲ, ಆದರೆ ಒಂದೇ ಗುರುತಿನಿಂದ ಸಾಬೀತಾಗದು)",
  "l.ladder":"ಅಳತೆ ಏಣಿ","l.scene":"ಮಾದರಿ","l.pa":"ವ್ಯಕ್ತಿ A","l.pb":"ವ್ಯಕ್ತಿ B","l.mother":"ತಾಯಿ","l.child":"ಮಗು","l.man":"ಪುರುಷ","l.you":"ನೀವು","l.rel":"ಸಂಬಂಧಿ","l.unrel":"ಸಂಬಂಧವಿಲ್ಲದವರು","l.normal":"ಸಾಮಾನ್ಯ","l.carrier":"ವಾಹಕ","l.aff":"ಬಾಧಿತ",
  "c.res.forensic":"ಮಾದರಿ ವ್ಯಕ್ತಿ B ಗೆ ಹೊಂದುತ್ತದೆ","c.res.paternity":"ಮಗು: ಅರ್ಧ ಪಟ್ಟಿಗಳು ಪ್ರತಿಯೊಬ್ಬರಿಂದ","c.res.ancestry":"ಸಂಬಂಧಿ ಅರ್ಧ ಪಟ್ಟಿಗಳನ್ನು ಹಂಚುತ್ತಾರೆ","c.res.disease":"ಬದಲಾದ ಜೀನ್: ಬೇರೆ ಪಟ್ಟಿಗಳು",
  "c.meter":"ಪ್ರತಿ ಗುರುತಿನೊಂದಿಗೆ ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆ ಇಳಿಯುತ್ತದೆ","c.exp":"{N} ಮಿಲಿಯನ್‌ನಲ್ಲಿ ಆಕಸ್ಮಿಕ ಹೊಂದಾಣಿಕೆ:","c.more":"ಸುಮಾರು {E} ಜನ","c.none":"ಬಹುತೇಕ ಯಾರೂ ಇಲ್ಲ","c.some":"ಸುಮಾರು {E}",
  "c.fact1":"ಜೀನೋಮ್ ≈ 320 ಕೋಟಿ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿ","c.fact2":"≈ 20,000 ಜೀನ್‌ಗಳು","c.fact3":"ಇಬ್ಬರು ≈ 99.9 % ಒಂದೇ","c.care":"ಮಾದರಿ, ಫಲಿತಾಂಶ ಎಚ್ಚರಿಕೆಯಿಂದ","c.doc":"ಸಂದೇಹವೇ? ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ"
 }
},
kw:{
  en:{law:["human genome","genome","dna profil","dna fingerprint","str marker","markers","random match","match probability","gel electrophoresis","band pattern"],
    ex:{forensic:["forensic","crime scene","crime lab","suspect"],paternity:["paternity","alleged father","biological father","father"],ancestry:["ancestry","relative","family tree dna","genealogy"],disease:["rare disease","disease gene","genetic test","carrier","both copies"]},
    param:{n:["markers"],N:["population"]},
    gn:["human genome","genome","str marker","markers","random match","match probability","band pattern","ancestry","genetic test","rare disease gene","marcadores","genoma","ascendencia","prueba genética"],
    mark:["str","marker","loci","locus","marcador","copies","copias","चिह्नक","प्रतियाँ","గుర్తు","ప్రతులు","குறிப்பான","நகல","ಗುರುತು","ಪ್ರತಿಗಳು"],
    mil:["million","millones","दस लाख","मिलियन","మిలియన్","மில்லியன","ಮಿಲಿಯನ್"],bil:["billion","mil millones","अरब","బిలియన్","பில்லியன","ಬಿಲಿಯನ್"],
    oneinw:["1 in ","1 en "]},
  es:{law:["genoma humano","genoma","perfil de adn","huella genética","marcadores","coincidencia por azar","electroforesis","patrón de bandas"],
    ex:{forensic:["forense","escena del crimen","laboratorio forense"],paternity:["paternidad","presunto padre","padre biológico"],ancestry:["ascendencia","pariente","genealogía"],disease:["enfermedad rara","gen de enfermedad","prueba genética","portador"]},
    param:{n:["marcadores"],N:["población"]}},
  hi:{law:["मानव जीनोम","जीनोम","अंगुलिछापी","डीएनए प्रोफ़ाइल","चिह्नक","जेल वैद्युतकणसंचलन"],
    ex:{forensic:["न्यायालयिक","अपराध स्थल","घटनास्थल"],paternity:["पितृत्व","जैविक पिता"],ancestry:["वंश परीक्षण","वंश","संबंधी"],disease:["दुर्लभ रोग","आनुवंशिक परीक्षण","वाहक"]},
    param:{n:["चिह्नक"],N:["जनसंख्या"]},
    gn:["जीनोम","अंगुलिछापी","डीएनए प्रोफ़ाइल","चिह्नक","वंश परीक्षण","आनुवंशिक परीक्षण"]},
  te:{law:["మానవ జీనోమ్","జీనోమ్","వేలిముద్రణ","డీఎన్ఏ ప్రొఫైల్","గుర్తులు","జెల్ ఎలక్ట్రోఫోరెసిస్"],
    ex:{forensic:["ఫోరెన్సిక్","నేర స్థలం","సంఘటన స్థలం"],paternity:["పితృత్వ","జీవ సంబంధ తండ్రి"],ancestry:["వంశ చరిత్ర","బంధువు"],disease:["అరుదైన వ్యాధి","జన్యు పరీక్ష","వాహకం"]},
    param:{n:["గుర్తులు"],N:["జనాభా"]},
    gn:["జీనోమ్","వేలిముద్రణ","డీఎన్ఏ ప్రొఫైల్","వంశ చరిత్ర","జన్యు పరీక్ష"]},
  ta:{law:["மனித மரபணுத் தொகுதி","மரபணுத் தொகுதி","டிஎன்ஏ கைரேகை","குறிப்பான்கள்","ஜெல் மின்பிரிகை"],
    ex:{forensic:["தடய அறிவியல்","குற்றம் நடந்த இடம்","நிகழ்விடம்"],paternity:["தந்தைமை","உயிரியல் தந்தை"],ancestry:["மூதாதையர்","உறவினர்"],disease:["அரிய நோய்","மரபணுச் சோதனை","கடத்தி"]},
    param:{n:["குறிப்பான்"],N:["மக்கள்தொகை"]},
    gn:["மரபணுத் தொகுதி","டிஎன்ஏ கைரேகை","குறிப்பான்","மூதாதையர் சோதனை","மரபணுச் சோதனை"]},
  kn:{law:["ಮಾನವ ಜೀನೋಮ್","ಜೀನೋಮ್","ಡಿಎನ್ಎ ಬೆರಳಚ್ಚು","ಗುರುತುಗಳು","ಜೆಲ್ ಎಲೆಕ್ಟ್ರೋಫೋರೆಸಿಸ್"],
    ex:{forensic:["ವಿಧಿವಿಜ್ಞಾನ","ಅಪರಾಧ ಸ್ಥಳ","ಘಟನಾ ಸ್ಥಳ"],paternity:["ಪಿತೃತ್ವ","ಜೈವಿಕ ತಂದೆ"],ancestry:["ಪೂರ್ವಜ","ಸಂಬಂಧಿ"],disease:["ಅಪರೂಪದ ರೋಗ","ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆ","ವಾಹಕ"]},
    param:{n:["ಗುರುತು"],N:["ಜನಸಂಖ್ಯೆ"]},
    gn:["ಜೀನೋಮ್","ಡಿಎನ್ಎ ಬೆರಳಚ್ಚು","ಪಿತೃತ್ವ ಪರೀಕ್ಷೆ","ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆ"]}
}
});
})(window.TB);
