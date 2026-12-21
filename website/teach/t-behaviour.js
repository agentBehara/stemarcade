// Animal Behaviour: Survival, Reproduction & Group Living — STEM Arcade Teacher Board topic (NGSS MS-LS1-4, HS-LS2-8; NCERT 6–8).
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='behaviour', tx=TB.tr(ID);
const AN={herd:['🦌','🐅','#c5e1a5'],flock:['🐦','🦅','#90caf9'],colony:['🐜','🕷️','#d7ccc8'],nest:['🐤','🐍','#dcedc8'],peacock:['🦚','🐆','#a5d6a7'],bees:['🐝','🐦','#fff59d'],elephant:['🐘','🦁','#e6ee9c']};
const H=i=>{ const s=Math.sin(i*78.233+12.9)*43758.5453; return s-Math.floor(s); };
function mdl(p){ const n=Math.max(1,Math.round(p.n)), q=p.p/100, P=1-Math.pow(1-q,n); return {n,q,P:P*100,risk:100/n}; }
TB.topic({
id:ID, subj:'bio', ord:8, short:'P = 1 − (1 − p)ⁿ',
hint:[],
route:[{kw:'bh',s:9}],
formula:'P(spot) = 1 − (1 − p)ⁿ ;  own risk ≈ 1 ÷ n',
params:{ n:{l:'p.n',u:'',min:1,max:50,step:1}, p:{l:'p.p',u:'%',min:5,max:50,step:1} },
examples:[
  {id:'herd',set:{n:12,p:20}},
  {id:'flock',set:{n:30,p:10}},
  {id:'colony',set:{n:40,p:5}},
  {id:'nest',set:{n:15,p:15}},
  {id:'peacock',set:{n:5,p:20}},
  {id:'bees',set:{n:20,p:10}},
  {id:'elephant',set:{n:8,p:25}}
],
calc(p){ return mdl(p); },
vals(p,r){ return [[tx('p.n'),fmt(r.n)],[tx('v.P'),fmt(r.P,1)+' %'],[tx('v.risk'),fmt(r.risk,1)+' %'],[tx('v.alone'),fmt(p.p)+' %']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const n=r.n, pp=fmt(p.p), out=[], miss=Math.pow(1-r.q,n), one=n===1, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['herd','flock','colony','nest','peacock','bees','elephant'].includes(ex.id)?ex.id:'herd';
  const v={n,pp,np:fmt(100-p.p),q:fmt(1-r.q,2),miss:fmt(miss,3),P:fmt(r.P,1),risk:fmt(r.risk,1)};
  out.push(S((one?'a.':'g.')+id,v));
  out.push(S('eyes')+' '+S('pr.'+id));
  if(one) out.push(S('alone',v));
  else { out.push(S(miss<0.0005?'notl0':'notl',v));
    out.push(S(miss<0.0005?'spots0':'spots',v)); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{n:fmt(r.n),p:fmt(p.p),P:fmt(r.P,1),r:fmt(r.risk,1)}),tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, A=AN[id]||AN.herd, fin=t>=999; sky(c,W,H0,THEME.sky2,THEME.sky);
  // ---- left: the group; some members look up (gold ring) each moment
  c.fillStyle=THEME.panel; rr(c,10,10,560,520,14); c.fill();
  c.fillStyle=A[2]; c.globalAlpha=0.25; c.fillRect(12,330,556,198); c.globalAlpha=1;
  if(id==='nest'){ c.strokeStyle='#6d4c41'; c.lineWidth=4; c.beginPath(); c.moveTo(20,70); c.lineTo(560,90); c.stroke(); c.fillStyle='#a1887f'; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(80+i*110,110,16,30,0,0,7); c.fill(); } }
  if(id==='bees'){ c.font='30px '+CF; c.textAlign='center'; for(let i=0;i<6;i++) c.fillText(i%2?'🌼':'🌸',60+i*90,500); }
  const slot=fin?0:Math.floor(t*1.2), cols=Math.ceil(Math.sqrt(r.n*1.8)), sz=clamp(260/cols,14,40); let look=0;
  c.font=Math.round(sz)+'px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<r.n;i++){ const x=50+(i%cols)*(480/Math.max(1,cols-1||1)), y=180+Math.floor(i/cols)*sz*1.15+(id==='flock'?Math.sin(t*2+i)*6:0), up=H(i*31+slot*7)<r.q;
    if(up){ look++; c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,sz*0.62,0,7); c.stroke(); }
    c.fillText(A[0],x,y); }
  const px=fin?520:540-((t*40)%160); c.font='44px '+CF; c.fillText(A[1],px,90);
  c.textBaseline='alphabetic';
  label(c,look?tx('c.alarm',{k:fmt(look)}):tx('c.none'),290,40,look?THEME.good:THEME.force,15);
  label(c,tx('c.b.'+id),290,505,THEME.gold,14);
  // ---- right: chance the group spots the predator, and each member's risk, against group size
  c.fillStyle=THEME.panel; rr(c,580,10,370,520,14); c.fill(); label(c,tx('c.graph'),765,34,THEME.ink,13);
  const X=n=>615+(n-1)/49*310, Y=v=>330-v*2.5; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(615,Y(100)); c.lineTo(615,330); c.lineTo(925,330); c.stroke();
  c.font='700 11px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; [0,50,100].forEach(v=>c.fillText(v+' %',610,Y(v)+4)); c.textAlign='center'; [1,10,25,50].forEach(n=>c.fillText(String(n),X(n),346));
  c.fillText(tx('c.size'),770,364,300);
  const upto=fin?50:clamp(Math.floor(t*12)%70,2,50);
  [[n=>100*(1-Math.pow(1-r.q,n)),THEME.good],[n=>100/n,THEME.force]].forEach(([f,col])=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let n=1;n<=upto;n++){ n===1?c.moveTo(X(n),Y(f(n))):c.lineTo(X(n),Y(f(n))); } c.stroke(); });
  c.fillStyle=THEME.good; c.beginPath(); c.arc(X(r.n),Y(r.P),7,0,7); c.fill(); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.n),Y(r.risk),7,0,7); c.fill();
  label(c,tx('c.spot'),700,390,THEME.good,12); label(c,tx('c.risk'),850,390,THEME.force,12);
  readout(c,[`P = 1 − (1 − ${fmt(r.q,2)})^${fmt(r.n)} = ${fmt(r.P,1)} %`,`1 ÷ ${fmt(r.n)} = ${fmt(r.risk,1)} %`],600,420);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{n:fmt(r.n),p:fmt(p.p)}),steps:[`P = 1 − (1 − ${fmt(r.q,2)})^${fmt(r.n)} = ${fmt(r.P,1)} %`,`1 ÷ ${fmt(r.n)} = ${fmt(r.risk,1)} %`],ans:tx('a1',{P:fmt(r.P,1),r:fmt(r.risk,1)})};
  const p2=pick([10,20,30]), n2=pick([2,3,5]), P2=100*(1-Math.pow(1-p2/100,n2));
  const q2={q:tx('q2',{p:p2,n:n2}),steps:[tx('s2a',{m:fmt(1-p2/100,2),n:n2,x:fmt(Math.pow(1-p2/100,n2),3)}),`1 − ${fmt(Math.pow(1-p2/100,n2),3)} = ${fmt(P2,1)} %`],ans:tx('a2',{P:fmt(P2,1),p:p2})};
  const n3=pick([4,5,10,20,25]);
  const q3={q:tx('q3',{n:n3}),steps:[tx('s3a'),`1 ÷ ${n3} = ${fmt(100/n3,1)} %`],ans:fmt(100/n3,1)+' %'};
  const b=pick(['court','nest','care','vigil','flockb','alarm','dance','terr']), rep=['court','nest','care','terr'].includes(b);
  const q4={q:tx('q4',{b:tx('bb.'+b)}),steps:[tx('s4a'),tx('why.'+b)],ans:tx(rep?'a4r':'a4s')};
  const f=rint(30,80,10), tr=rint(5,12);
  const q5={q:tx('q5',{f,t:tr}),steps:[`${f} × ${tr} = ${f*tr}`,tx('s5b')],ans:tx('a5',{n:f*tr})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().split(/[,;]/)[0].slice(0,18);
    if(/^%/.test(a)){ setP('p',n.v); n.kind='used'; } else if(x.has(a,x.KW.anim)){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","deer herd on the grassland: 12 deer watch for a tiger, group behaviour","herd",{"n":12,"p":20}],
  ["en","flock of 40 birds: why do birds fly in flocks? animal behaviour","flock",{"n":40,"p":10}],
  ["en","ant colony in the kitchen: division of labour, animal behaviour","colony",{"n":40,"p":5}],
  ["en","weaver birds nest building to attract a mate","nest",{"n":15,"p":15}],
  ["en","peacock courtship display, animal behaviour","peacock",{"n":5,"p":20}],
  ["en","honey bees waggle dance and pollination: plant animal interaction","bees",{"n":20,"p":10}],
  ["en","elephant herd parental care: calves in the middle, 30 % watching","elephant",{"n":8,"p":30}],
  ["es","comportamiento animal: manada de 20 ciervos vigilando","herd",{"n":20,"p":20}],
  ["es","cortejo del pavo real","peacock",{"n":5,"p":20}],
  ["hi","जंतु व्यवहार: बया पक्षी का घोंसला बनाना","nest",{"n":15,"p":15}],
  ["hi","जंतु व्यवहार: हिरणों का झुंड, 10 हिरण","herd",{"n":10,"p":20}],
  ["te","జంతు ప్రవర్తన: చీమల కాలనీ, శ్రమ విభజన","colony",{"n":40,"p":5}],
  ["te","జంతు ప్రవర్తన: తేనెటీగల నృత్యం, పరాగసంపర్కం","bees",{"n":20,"p":10}],
  ["ta","விலங்கு நடத்தை: மயில் இணை கவரும் நடனம்","peacock",{"n":5,"p":20}],
  ["ta","விலங்கு நடத்தை: பறவைக் கூட்டம், 25 பறவைகள்","flock",{"n":25,"p":10}],
  ["kn","ಪ್ರಾಣಿ ವರ್ತನೆ: ಆನೆ ಹಿಂಡು, ಮರಿಗಳ ಪೋಷಣೆ","elephant",{"n":8,"p":25}],
  ["kn","ಪ್ರಾಣಿ ವರ್ತನೆ: ಗೀಜಗ ಹಕ್ಕಿಯ ಗೂಡು ಕಟ್ಟುವಿಕೆ","nest",{"n":15,"p":15}]
],
i18n:{
 en:{
  "sw.a.herd":"One of the deer is alone, eating grass. It looks up to check for a tiger {pp} % of the time.","sw.g.herd":"A group of {n} deer is eating grass. Each one looks up to check for a tiger {pp} % of the time (the rest of the time it is busy eating).","sw.pr.herd":"And the tiger can catch only one animal, so the danger is shared.","sw.a.flock":"One of the birds is alone, eating seeds. It looks up to check for an eagle {pp} % of the time.","sw.g.flock":"A group of {n} birds is eating seeds. Each one looks up to check for an eagle {pp} % of the time (the rest of the time it is busy eating).","sw.pr.flock":"And the eagle can catch only one animal, so the danger is shared.","sw.a.colony":"One of the ants is alone, eating crumbs. It looks up to check for a spider {pp} % of the time.","sw.g.colony":"A group of {n} ants is eating crumbs. Each one looks up to check for a spider {pp} % of the time (the rest of the time it is busy eating).","sw.pr.colony":"And the spider can catch only one animal, so the danger is shared.","sw.a.nest":"One of the weaver birds is alone, eating seeds. It looks up to check for a snake {pp} % of the time.","sw.g.nest":"A group of {n} weaver birds is eating seeds. Each one looks up to check for a snake {pp} % of the time (the rest of the time it is busy eating).","sw.pr.nest":"And the snake can catch only one animal, so the danger is shared.","sw.a.peacock":"One of the peafowl is alone, eating insects. It looks up to check for a leopard {pp} % of the time.","sw.g.peacock":"A group of {n} peafowl is eating insects. Each one looks up to check for a leopard {pp} % of the time (the rest of the time it is busy eating).","sw.pr.peacock":"And the leopard can catch only one animal, so the danger is shared.","sw.a.bees":"One of the bees is alone, eating nectar. It looks up to check for a bird {pp} % of the time.","sw.g.bees":"A group of {n} bees is eating nectar. Each one looks up to check for a bird {pp} % of the time (the rest of the time it is busy eating).","sw.pr.bees":"And the bird can catch only one animal, so the danger is shared.","sw.a.elephant":"One of the elephants is alone, eating leaves. It looks up to check for a lion {pp} % of the time.","sw.g.elephant":"A group of {n} elephants is eating leaves. Each one looks up to check for a lion {pp} % of the time (the rest of the time it is busy eating).","sw.pr.elephant":"And the lion can catch only one animal, so the danger is shared.","sw.eyes":"Living in a group means <b>many eyes</b>: someone is nearly always watching.","sw.alone":"Alone, it spots danger only {pp} % of the time, and if it is attacked, the risk is all its own: <b>100 %</b>.","sw.notl":"Chance one animal is <b>not</b> looking: 100 − {pp} = {np} %. Chance all {n} are not looking: {q} multiplied {n} times = {miss}.","sw.notl0":"Chance one animal is <b>not</b> looking: 100 − {pp} = {np} %. Chance all {n} are not looking: {q} multiplied {n} times = almost 0.","sw.spots":"So the group spots danger <b>{P} %</b> of the time (alone: only {pp} %). If one is caught, each animal's risk is 100 ÷ {n} = <b>{risk} %</b>.","sw.spots0":"So the group spots danger <b>almost 100 %</b> of the time (alone: only {pp} %). If one is caught, each animal's risk is 100 ÷ {n} = <b>{risk} %</b>.","sw.try":"Try it: move the \"animals in the group\" slider and watch the green \"group spots danger\" line rise and the red \"own risk\" line fall on the graph.",
  "name":"Animal Behaviour: Survival, Reproduction & Group Living","fsub":"many eyes: the group spots danger with chance P = 1 − (1 − p)ⁿ",
  "idea":"Animals behave in ways that help them survive and reproduce: watching for predators, living in groups, building nests, courtship displays and caring for young. Animals and plants also help each other, as when bees pollinate flowers.",
  "p.n":"animals in the group (n)","p.p":"time each one looks up (p)",
  "ex.herd":"🦌 Grassland: a deer herd keeps watch","ex.flock":"🐦 Sky: a flock of birds","ex.colony":"🐜 Kitchen: an ant colony shares the work","ex.nest":"🐤 Farm: weaver birds build nests","ex.peacock":"🦚 Park: a peacock's courtship display","ex.bees":"🐝 Garden: bees, flowers and the waggle dance","ex.elephant":"🐘 Forest: elephants guard their calves",
  "v.P":"chance the group spots danger","v.risk":"risk for each one in an attack","v.alone":"chance for one animal alone",
  "t1":"With {n} animals each looking up {p} % of the time, the group spots a predator {P} % of the time, and each one's risk in an attack is about {r} %.",
  "t2.herd":"Vigilance: many eyes see danger sooner, so each deer can spend more time eating.","t2.flock":"Flocking: a moving crowd confuses predators, and birds save energy flying in V shapes.",
  "t2.colony":"Division of labour: workers find food, soldiers defend, the queen lays eggs; ants leave scent trails so others find the food.",
  "t2.nest":"Nest building: male weaver birds weave hanging nests; females choose the best nest, so good builders have more young.",
  "t2.peacock":"Courtship: the peacock spreads and shakes his tail; peahens choose males with the best display, which raises his reproductive success.",
  "t2.bees":"Plant and animal help each other: bees get nectar and pollen, flowers get pollinated. A forager's waggle dance tells others where the flowers are.",
  "t2.elephant":"Parental care: adults circle round the calves; protected young are more likely to survive to adulthood.",
  "t3.herd":"Ask: why does a lone deer eat less than a deer in a herd?","t3.flock":"Ask: why might a hawk find it hard to catch one bird from a big flock?",
  "t3.colony":"Ask: a single ant cannot survive long alone. Why?","t3.nest":"Ask: how does building a good nest help a weaver bird have chicks?",
  "t3.peacock":"Ask: a long, bright tail makes running away harder. Why does the peacock still have one?","t3.bees":"Ask: what would happen to fruit crops if there were no bees?",
  "t3.elephant":"Ask: why do elephant calves stay with the herd for many years?",
  "t4":"Some behaviours help survival (watching, fleeing, hiding, warning calls); others help reproduction (courtship, nests, territory, caring for young).",
  "t5":"Group living has costs too: more competition for food and faster spread of disease. It is worth it when protection and teamwork help more.",
  "t6":"Plants and animals interact: flowers attract pollinators with colour, scent and nectar; fruits are eaten and seeds are spread in droppings.",
  "t7":"Many behaviours are inborn (a spider spins a web without lessons); others are learned (birds learn songs, elephants learn routes from elders).",
  "c.alarm":"{k} on watch: alarm!","c.none":"nobody looking: danger!","c.graph":"chance against group size","c.size":"animals in the group (n)","c.spot":"group spots danger","c.risk":"own risk",
  "c.b.herd":"vigilance: many eyes","c.b.flock":"flocking: safety in numbers","c.b.colony":"division of labour","c.b.nest":"nests to attract a mate","c.b.peacock":"courtship display","c.b.bees":"waggle dance to flowers","c.b.elephant":"parental care",
  "q1":"On the board: a group of {n} animals; each looks up {p} % of the time. What is the chance that at least one spots a predator, and what is each one's risk if one is caught?",
  "a1":"spots it {P} % of the time; risk about {r} % each",
  "q2":"A meerkat alone spots danger {p} % of the time. What is the chance if {n} meerkats watch?",
  "s2a":"Chance that nobody spots it: {m}^{n} = {x}","a2":"{P} % (alone only {p} %)",
  "q3":"A lion catches one zebra from a herd of {n}. What is the chance that a given zebra is the one caught?",
  "s3a":"Each zebra is equally likely: risk = 1 ÷ n",
  "q4":"Does this behaviour mainly help survival or reproduction: {b}?",
  "s4a":"Ask: does it keep the animal alive, or help it have and raise young?",
  "bb.court":"a peacock spreading its tail","bb.nest":"a weaver bird weaving a nest","bb.care":"a hen guarding her chicks","bb.vigil":"deer taking turns to watch","bb.flockb":"starlings flying in a tight flock","bb.alarm":"a monkey giving an alarm call","bb.dance":"a bee doing a waggle dance","bb.terr":"a robin singing to guard its territory",
  "why.court":"It attracts a mate","why.nest":"It attracts a mate and protects eggs","why.care":"It helps the young survive","why.vigil":"Predators are seen sooner","why.flockb":"Predators find it hard to pick one bird","why.alarm":"Others hear it and hide","why.dance":"The colony finds food","why.terr":"It keeps a nesting area with food for the young",
  "a4r":"reproduction","a4s":"survival",
  "q5":"A bee visits {f} flowers on each trip and makes {t} trips a day. How many flowers can it pollinate in a day?",
  "s5b":"Each visit can carry pollen from flower to flower","a5":"{n} flowers"
 },
 es:{
  "sw.a.herd":"Uno de los ciervos está solo, comiendo hierba. El {pp} % del tiempo levanta la vista para ver si viene un tigre.","sw.g.herd":"Un grupo de {n} ciervos está comiendo hierba. El {pp} % del tiempo, cada uno levanta la vista para ver si viene un tigre (el resto del tiempo está ocupado comiendo).","sw.pr.herd":"Y el tigre solo puede atrapar a un animal, así que el peligro se reparte.","sw.a.flock":"Una de las aves está sola, comiendo semillas. El {pp} % del tiempo levanta la vista para ver si viene un águila.","sw.g.flock":"Un grupo de {n} aves está comiendo semillas. El {pp} % del tiempo, cada una levanta la vista para ver si viene un águila (el resto del tiempo está ocupada comiendo).","sw.pr.flock":"Y el águila solo puede atrapar a un animal, así que el peligro se reparte.","sw.a.colony":"Una de las hormigas está sola, comiendo migas. El {pp} % del tiempo levanta la vista para ver si viene una araña.","sw.g.colony":"Un grupo de {n} hormigas está comiendo migas. El {pp} % del tiempo, cada una levanta la vista para ver si viene una araña (el resto del tiempo está ocupada comiendo).","sw.pr.colony":"Y la araña solo puede atrapar a un animal, así que el peligro se reparte.","sw.a.nest":"Uno de los tejedores está solo, comiendo semillas. El {pp} % del tiempo levanta la vista para ver si viene una serpiente.","sw.g.nest":"Un grupo de {n} tejedores está comiendo semillas. El {pp} % del tiempo, cada uno levanta la vista para ver si viene una serpiente (el resto del tiempo está ocupado comiendo).","sw.pr.nest":"Y la serpiente solo puede atrapar a un animal, así que el peligro se reparte.","sw.a.peacock":"Uno de los pavos reales está solo, comiendo insectos. El {pp} % del tiempo levanta la vista para ver si viene un leopardo.","sw.g.peacock":"Un grupo de {n} pavos reales está comiendo insectos. El {pp} % del tiempo, cada uno levanta la vista para ver si viene un leopardo (el resto del tiempo está ocupado comiendo).","sw.pr.peacock":"Y el leopardo solo puede atrapar a un animal, así que el peligro se reparte.","sw.a.bees":"Una de las abejas está sola, libando néctar. El {pp} % del tiempo levanta la vista para ver si viene un pájaro.","sw.g.bees":"Un grupo de {n} abejas está libando néctar. El {pp} % del tiempo, cada una levanta la vista para ver si viene un pájaro (el resto del tiempo está ocupada comiendo).","sw.pr.bees":"Y el pájaro solo puede atrapar a un animal, así que el peligro se reparte.","sw.a.elephant":"Uno de los elefantes está solo, comiendo hojas. El {pp} % del tiempo levanta la vista para ver si viene un león.","sw.g.elephant":"Un grupo de {n} elefantes está comiendo hojas. El {pp} % del tiempo, cada uno levanta la vista para ver si viene un león (el resto del tiempo está ocupado comiendo).","sw.pr.elephant":"Y el león solo puede atrapar a un animal, así que el peligro se reparte.","sw.eyes":"Vivir en grupo significa <b>muchos ojos</b>: casi siempre hay alguien vigilando.","sw.alone":"Solo, ve el peligro únicamente el {pp} % del tiempo, y si lo atacan, todo el riesgo es suyo: <b>100 %</b>.","sw.notl":"Probabilidad de que un animal <b>no</b> esté mirando: 100 − {pp} = {np} %. Probabilidad de que ninguno de los {n} esté mirando: {q} multiplicado {n} veces = {miss}.","sw.notl0":"Probabilidad de que un animal <b>no</b> esté mirando: 100 − {pp} = {np} %. Probabilidad de que ninguno de los {n} esté mirando: {q} multiplicado {n} veces = casi 0.","sw.spots":"Así que el grupo ve el peligro el <b>{P} %</b> del tiempo (solo: apenas el {pp} %). Si atrapan a uno, el riesgo de cada animal es 100 ÷ {n} = <b>{risk} %</b>.","sw.spots0":"Así que el grupo ve el peligro <b>casi el 100 %</b> del tiempo (solo: apenas el {pp} %). Si atrapan a uno, el riesgo de cada animal es 100 ÷ {n} = <b>{risk} %</b>.","sw.try":"Pruébalo: mueve el control \"animales en el grupo\" y mira en la gráfica cómo sube la línea verde \"el grupo ve el peligro\" y baja la línea roja \"riesgo propio\".",
  "name":"Comportamiento animal: supervivencia, reproducción y vida en grupo","fsub":"muchos ojos: el grupo detecta el peligro con probabilidad P = 1 − (1 − p)ⁿ",
  "idea":"Los animales se comportan de maneras que les ayudan a sobrevivir y reproducirse: vigilar a los depredadores, vivir en grupo, construir nidos, hacer cortejos y cuidar a las crías. Animales y plantas también se ayudan, como cuando las abejas polinizan flores.",
  "p.n":"animales en el grupo (n)","p.p":"tiempo que cada uno vigila (p)",
  "ex.herd":"🦌 Pradera: una manada de ciervos vigila","ex.flock":"🐦 Cielo: una bandada de aves","ex.colony":"🐜 Cocina: una colonia de hormigas reparte el trabajo","ex.nest":"🐤 Granja: los tejedores construyen nidos","ex.peacock":"🦚 Parque: el cortejo del pavo real","ex.bees":"🐝 Jardín: abejas, flores y la danza","ex.elephant":"🐘 Bosque: los elefantes protegen a sus crías",
  "v.P":"probabilidad de que el grupo vea el peligro","v.risk":"riesgo de cada uno en un ataque","v.alone":"probabilidad de un animal solo",
  "t1":"Con {n} animales que vigilan cada uno el {p} % del tiempo, el grupo ve a un depredador el {P} % de las veces, y el riesgo de cada uno en un ataque es de un {r} %.",
  "t2.herd":"Vigilancia: muchos ojos ven antes el peligro, así cada ciervo puede pasar más tiempo comiendo.","t2.flock":"Bandada: una multitud en movimiento confunde al depredador, y las aves ahorran energía volando en V.",
  "t2.colony":"División del trabajo: las obreras buscan comida, las soldados defienden, la reina pone huevos; las hormigas dejan rastros de olor para que otras encuentren la comida.",
  "t2.nest":"Construcción de nidos: los machos tejedores tejen nidos colgantes; las hembras eligen el mejor nido, así los buenos constructores tienen más crías.",
  "t2.peacock":"Cortejo: el pavo real abre y agita la cola; las hembras eligen a los machos con el mejor despliegue, lo que aumenta su éxito reproductivo.",
  "t2.bees":"Planta y animal se ayudan: las abejas obtienen néctar y polen, las flores son polinizadas. La danza de una exploradora indica a las demás dónde están las flores.",
  "t2.elephant":"Cuidado parental: los adultos rodean a las crías; las crías protegidas tienen más probabilidad de llegar a adultas.",
  "t3.herd":"Pregunta: ¿por qué un ciervo solo come menos que uno en manada?","t3.flock":"Pregunta: ¿por qué a un halcón le cuesta atrapar un ave de una gran bandada?",
  "t3.colony":"Pregunta: una hormiga sola no sobrevive mucho tiempo. ¿Por qué?","t3.nest":"Pregunta: ¿cómo ayuda un buen nido a que un tejedor tenga polluelos?",
  "t3.peacock":"Pregunta: una cola larga y brillante dificulta huir. ¿Por qué la tiene el pavo real?","t3.bees":"Pregunta: ¿qué les pasaría a los cultivos de fruta si no hubiera abejas?",
  "t3.elephant":"Pregunta: ¿por qué las crías de elefante se quedan con la manada muchos años?",
  "t4":"Algunos comportamientos ayudan a sobrevivir (vigilar, huir, esconderse, dar alarma); otros ayudan a reproducirse (cortejo, nidos, territorio, cuidado de crías).",
  "t5":"Vivir en grupo también cuesta: más competencia por la comida y contagio más rápido de enfermedades. Vale la pena cuando la protección y el trabajo en equipo ayudan más.",
  "t6":"Plantas y animales interactúan: las flores atraen polinizadores con color, olor y néctar; los frutos se comen y las semillas se dispersan en los excrementos.",
  "t7":"Muchos comportamientos son innatos (una araña teje su red sin aprender); otros se aprenden (las aves aprenden cantos, los elefantes aprenden rutas de los mayores).",
  "c.alarm":"{k} vigilando: ¡alarma!","c.none":"nadie vigila: ¡peligro!","c.graph":"probabilidad según tamaño del grupo","c.size":"animales en el grupo (n)","c.spot":"el grupo ve el peligro","c.risk":"riesgo propio",
  "c.b.herd":"vigilancia: muchos ojos","c.b.flock":"bandada: seguridad en grupo","c.b.colony":"división del trabajo","c.b.nest":"nidos para atraer pareja","c.b.peacock":"cortejo","c.b.bees":"danza hacia las flores","c.b.elephant":"cuidado parental",
  "q1":"En la pizarra: un grupo de {n} animales; cada uno vigila el {p} % del tiempo. ¿Qué probabilidad hay de que al menos uno vea al depredador y cuál es el riesgo de cada uno si atrapan a uno?",
  "a1":"lo ve el {P} % de las veces; riesgo de un {r} % cada uno",
  "q2":"Una suricata sola detecta el peligro el {p} % de las veces. ¿Qué probabilidad hay si vigilan {n} suricatas?",
  "s2a":"Probabilidad de que nadie lo vea: {m}^{n} = {x}","a2":"{P} % (sola, solo el {p} %)",
  "q3":"Un león atrapa a una cebra de una manada de {n}. ¿Qué probabilidad tiene una cebra concreta de ser la atrapada?",
  "s3a":"Todas son igual de probables: riesgo = 1 ÷ n",
  "q4":"¿Este comportamiento ayuda sobre todo a sobrevivir o a reproducirse: {b}?",
  "s4a":"Pregunta: ¿lo mantiene vivo, o le ayuda a tener y criar crías?",
  "bb.court":"un pavo real abriendo la cola","bb.nest":"un tejedor tejiendo un nido","bb.care":"una gallina protegiendo a sus pollitos","bb.vigil":"ciervos que se turnan para vigilar","bb.flockb":"estorninos volando en bandada compacta","bb.alarm":"un mono dando un grito de alarma","bb.dance":"una abeja haciendo su danza","bb.terr":"un petirrojo cantando para defender su territorio",
  "why.court":"Atrae pareja","why.nest":"Atrae pareja y protege los huevos","why.care":"Ayuda a que sobrevivan las crías","why.vigil":"Se ve antes al depredador","why.flockb":"Al depredador le cuesta elegir un ave","why.alarm":"Los demás lo oyen y se esconden","why.dance":"La colonia encuentra comida","why.terr":"Guarda una zona de nido con comida para las crías",
  "a4r":"reproducción","a4s":"supervivencia",
  "q5":"Una abeja visita {f} flores en cada viaje y hace {t} viajes al día. ¿Cuántas flores puede polinizar en un día?",
  "s5b":"Cada visita puede llevar polen de flor en flor","a5":"{n} flores"
 },
 hi:{
  "sw.a.herd":"एक हिरण अकेला है और घास चर रहा है। वह अपने समय का {pp} % बाघ पर नज़र रखने के लिए ऊपर देखता है।","sw.g.herd":"{n} हिरणों का एक समूह घास चर रहा है। हर हिरण अपने समय का {pp} % बाघ पर नज़र रखने के लिए ऊपर देखता है (बाकी समय वह खाने में व्यस्त रहता है)।","sw.pr.herd":"और बाघ एक बार में केवल एक ही जंतु को पकड़ सकता है, इसलिए खतरा सबमें बँट जाता है।","sw.a.flock":"एक पक्षी अकेला है और दाने चुग रहा है। वह अपने समय का {pp} % गरुड़ पर नज़र रखने के लिए ऊपर देखता है।","sw.g.flock":"{n} पक्षियों का एक समूह दाने चुग रहा है। हर पक्षी अपने समय का {pp} % गरुड़ पर नज़र रखने के लिए ऊपर देखता है (बाकी समय वह खाने में व्यस्त रहता है)।","sw.pr.flock":"और गरुड़ एक बार में केवल एक ही जंतु को पकड़ सकता है, इसलिए खतरा सबमें बँट जाता है।","sw.a.colony":"एक चींटी अकेली है और खाने के कण खा रही है। वह अपने समय का {pp} % मकड़ी पर नज़र रखने के लिए ऊपर देखती है।","sw.g.colony":"{n} चींटियों का एक समूह खाने के कण खा रहा है। हर चींटी अपने समय का {pp} % मकड़ी पर नज़र रखने के लिए ऊपर देखती है (बाकी समय वह खाने में व्यस्त रहती है)।","sw.pr.colony":"और मकड़ी एक बार में केवल एक ही जंतु को पकड़ सकती है, इसलिए खतरा सबमें बँट जाता है।","sw.a.nest":"एक बया पक्षी अकेला है और दाने चुग रहा है। वह अपने समय का {pp} % साँप पर नज़र रखने के लिए ऊपर देखता है।","sw.g.nest":"{n} बया पक्षियों का एक समूह दाने चुग रहा है। हर बया पक्षी अपने समय का {pp} % साँप पर नज़र रखने के लिए ऊपर देखता है (बाकी समय वह खाने में व्यस्त रहता है)।","sw.pr.nest":"और साँप एक बार में केवल एक ही जंतु को पकड़ सकता है, इसलिए खतरा सबमें बँट जाता है।","sw.a.peacock":"एक मोर अकेला है और कीड़े खा रहा है। वह अपने समय का {pp} % तेंदुए पर नज़र रखने के लिए ऊपर देखता है।","sw.g.peacock":"{n} मोरों का एक समूह कीड़े खा रहा है। हर मोर अपने समय का {pp} % तेंदुए पर नज़र रखने के लिए ऊपर देखता है (बाकी समय वह खाने में व्यस्त रहता है)।","sw.pr.peacock":"और तेंदुआ एक बार में केवल एक ही जंतु को पकड़ सकता है, इसलिए खतरा सबमें बँट जाता है।","sw.a.bees":"एक मधुमक्खी अकेली है और मकरंद पी रही है। वह अपने समय का {pp} % चिड़िया पर नज़र रखने के लिए ऊपर देखती है।","sw.g.bees":"{n} मधुमक्खियों का एक समूह मकरंद पी रहा है। हर मधुमक्खी अपने समय का {pp} % चिड़िया पर नज़र रखने के लिए ऊपर देखती है (बाकी समय वह खाने में व्यस्त रहती है)।","sw.pr.bees":"और चिड़िया एक बार में केवल एक ही जंतु को पकड़ सकती है, इसलिए खतरा सबमें बँट जाता है।","sw.a.elephant":"एक हाथी अकेला है और पत्तियाँ खा रहा है। वह अपने समय का {pp} % शेर पर नज़र रखने के लिए ऊपर देखता है।","sw.g.elephant":"{n} हाथियों का एक समूह पत्तियाँ खा रहा है। हर हाथी अपने समय का {pp} % शेर पर नज़र रखने के लिए ऊपर देखता है (बाकी समय वह खाने में व्यस्त रहता है)।","sw.pr.elephant":"और शेर एक बार में केवल एक ही जंतु को पकड़ सकता है, इसलिए खतरा सबमें बँट जाता है।","sw.eyes":"समूह में रहने का मतलब है <b>बहुत-सी आँखें</b>: लगभग हमेशा कोई न कोई देख रहा होता है।","sw.alone":"अकेले में वह केवल {pp} % समय खतरा देख पाता है, और अगर उस पर हमला हो तो सारा जोखिम उसी का है: <b>100 %</b>।","sw.notl":"एक जंतु के ऊपर <b>न</b> देखने की संभावना: 100 − {pp} = {np} %। सभी {n} के ऊपर न देखने की संभावना: {q} को {n} बार गुणा करने पर = {miss}।","sw.notl0":"एक जंतु के ऊपर <b>न</b> देखने की संभावना: 100 − {pp} = {np} %। सभी {n} के ऊपर न देखने की संभावना: {q} को {n} बार गुणा करने पर = लगभग 0।","sw.spots":"इसलिए समूह <b>{P} %</b> समय खतरा देख लेता है (अकेले: केवल {pp} %)। अगर एक पकड़ा जाए, तो हर जंतु का जोखिम 100 ÷ {n} = <b>{risk} %</b> है।","sw.spots0":"इसलिए समूह <b>लगभग 100 %</b> समय खतरा देख लेता है (अकेले: केवल {pp} %)। अगर एक पकड़ा जाए, तो हर जंतु का जोखिम 100 ÷ {n} = <b>{risk} %</b> है।","sw.try":"करके देखिए: \"समूह में जंतु\" स्लाइडर खिसकाइए और ग्राफ़ पर हरी \"समूह खतरा देखता है\" रेखा को ऊपर और लाल \"अपना जोखिम\" रेखा को नीचे जाते देखिए।",
  "name":"जंतु व्यवहार: उत्तरजीविता, जनन और समूह में रहना","fsub":"अधिक आँखें: समूह खतरे को P = 1 − (1 − p)ⁿ संभावना से देखता है",
  "idea":"जंतु ऐसे व्यवहार करते हैं जो उन्हें जीवित रहने और जनन में मदद करें: शिकारी पर नज़र, समूह में रहना, घोंसला बनाना, प्रणय प्रदर्शन और बच्चों की देखभाल। जंतु और पौधे एक-दूसरे की मदद भी करते हैं, जैसे मधुमक्खियाँ फूलों का परागण करती हैं।",
  "p.n":"समूह में जंतु (n)","p.p":"हर एक के नज़र रखने का समय (p)",
  "ex.herd":"🦌 घास का मैदान: हिरणों का झुंड पहरा देता है","ex.flock":"🐦 आकाश: पक्षियों का झुंड","ex.colony":"🐜 रसोई: चींटियों की बस्ती में काम का बँटवारा","ex.nest":"🐤 खेत: बया पक्षी घोंसले बनाते हैं","ex.peacock":"🦚 उद्यान: मोर का प्रणय नृत्य","ex.bees":"🐝 बगीचा: मधुमक्खियाँ, फूल और नृत्य","ex.elephant":"🐘 जंगल: हाथी अपने बच्चों की रक्षा करते हैं",
  "v.P":"समूह द्वारा खतरा देखने की संभावना","v.risk":"हमले में हर एक का जोखिम","v.alone":"अकेले जंतु की संभावना",
  "t1":"{n} जंतु, हर एक {p} % समय नज़र रखता है: समूह {P} % बार शिकारी को देख लेता है, और हमले में हर एक का जोखिम लगभग {r} % है।",
  "t2.herd":"चौकसी: अधिक आँखें खतरा जल्दी देखती हैं, इसलिए हर हिरण अधिक समय चर सकता है।","t2.flock":"झुंड में उड़ना: चलती भीड़ शिकारी को भ्रमित करती है, और पक्षी V आकार में उड़कर ऊर्जा बचाते हैं।",
  "t2.colony":"काम का बँटवारा: श्रमिक भोजन खोजते हैं, सैनिक रक्षा करते हैं, रानी अंडे देती है; चींटियाँ गंध के निशान छोड़ती हैं ताकि दूसरी भोजन तक पहुँचें।",
  "t2.nest":"घोंसला बनाना: नर बया लटकते घोंसले बुनते हैं; मादा सबसे अच्छा घोंसला चुनती है, इसलिए अच्छे बुनकरों के अधिक बच्चे होते हैं।",
  "t2.peacock":"प्रणय: मोर पंख फैलाकर हिलाता है; मोरनियाँ सबसे अच्छे प्रदर्शन वाले मोर चुनती हैं, जिससे उसकी जनन सफलता बढ़ती है।",
  "t2.bees":"पौधे और जंतु एक-दूसरे की मदद करते हैं: मधुमक्खियों को मकरंद और पराग मिलता है, फूलों का परागण होता है। खोजी मधुमक्खी का नृत्य दूसरों को फूलों की दिशा बताता है।",
  "t2.elephant":"बच्चों की देखभाल: वयस्क हाथी बच्चों को घेरकर खड़े होते हैं; सुरक्षित बच्चों के बड़े होने की संभावना अधिक होती है।",
  "t3.herd":"पूछिए: अकेला हिरण झुंड वाले हिरण से कम क्यों चर पाता है?","t3.flock":"पूछिए: बड़े झुंड से एक पक्षी पकड़ना बाज़ के लिए कठिन क्यों है?",
  "t3.colony":"पूछिए: एक अकेली चींटी अधिक समय जीवित क्यों नहीं रह पाती?","t3.nest":"पूछिए: अच्छा घोंसला बया को बच्चे पाने में कैसे मदद करता है?",
  "t3.peacock":"पूछिए: लंबी, चमकीली पूँछ से भागना कठिन होता है। फिर भी मोर के पास वह क्यों है?","t3.bees":"पूछिए: मधुमक्खियाँ न हों तो फलों की फसलों का क्या होगा?",
  "t3.elephant":"पूछिए: हाथी के बच्चे कई वर्षों तक झुंड के साथ क्यों रहते हैं?",
  "t4":"कुछ व्यवहार जीवित रहने में मदद करते हैं (नज़र रखना, भागना, छिपना, चेतावनी पुकार); कुछ जनन में (प्रणय, घोंसले, क्षेत्र, बच्चों की देखभाल)।",
  "t5":"समूह में रहने की कीमत भी है: भोजन के लिए अधिक होड़ और रोग का तेज़ फैलाव। यह तब लाभदायक है जब सुरक्षा और मिलकर काम अधिक मदद करें।",
  "t6":"पौधे और जंतु परस्पर क्रिया करते हैं: फूल रंग, गंध और मकरंद से परागणकर्ताओं को आकर्षित करते हैं; फल खाए जाते हैं और बीज मल के साथ फैलते हैं।",
  "t7":"कई व्यवहार जन्मजात हैं (मकड़ी बिना सीखे जाला बुनती है); कुछ सीखे जाते हैं (पक्षी गीत सीखते हैं, हाथी बड़ों से रास्ते सीखते हैं)।",
  "c.alarm":"{k} पहरे पर: चेतावनी!","c.none":"कोई नहीं देख रहा: खतरा!","c.graph":"समूह के आकार के साथ संभावना","c.size":"समूह में जंतु (n)","c.spot":"समूह खतरा देखता है","c.risk":"अपना जोखिम",
  "c.b.herd":"चौकसी: अधिक आँखें","c.b.flock":"झुंड: संख्या में सुरक्षा","c.b.colony":"काम का बँटवारा","c.b.nest":"साथी को आकर्षित करने हेतु घोंसले","c.b.peacock":"प्रणय प्रदर्शन","c.b.bees":"फूलों की ओर नृत्य","c.b.elephant":"बच्चों की देखभाल",
  "q1":"बोर्ड पर: {n} जंतुओं का समूह; हर एक {p} % समय नज़र रखता है। कम से कम एक के शिकारी को देखने की संभावना क्या है, और एक पकड़ा जाए तो हर एक का जोखिम क्या है?",
  "a1":"{P} % बार देख लेते हैं; हर एक का जोखिम लगभग {r} %",
  "q2":"अकेला मीरकैट {p} % बार खतरा देखता है। {n} मीरकैट नज़र रखें तो संभावना क्या है?",
  "s2a":"किसी के न देखने की संभावना: {m}^{n} = {x}","a2":"{P} % (अकेले केवल {p} %)",
  "q3":"एक शेर {n} ज़ेबरा के झुंड से एक को पकड़ता है। किसी एक ज़ेबरा के पकड़े जाने की संभावना क्या है?",
  "s3a":"हर ज़ेबरा की संभावना बराबर: जोखिम = 1 ÷ n",
  "q4":"यह व्यवहार मुख्यतः जीवित रहने में मदद करता है या जनन में: {b}?",
  "s4a":"पूछो: क्या यह जंतु को जीवित रखता है, या बच्चे पाने और पालने में मदद करता है?",
  "bb.court":"मोर का पंख फैलाना","bb.nest":"बया का घोंसला बुनना","bb.care":"मुर्गी का चूज़ों की रक्षा करना","bb.vigil":"हिरणों का बारी-बारी पहरा","bb.flockb":"मैना का घने झुंड में उड़ना","bb.alarm":"बंदर की चेतावनी पुकार","bb.dance":"मधुमक्खी का नृत्य","bb.terr":"रॉबिन का क्षेत्र बचाने के लिए गाना",
  "why.court":"यह साथी को आकर्षित करता है","why.nest":"यह साथी को आकर्षित करता है और अंडों की रक्षा करता है","why.care":"इससे बच्चे जीवित रहते हैं","why.vigil":"शिकारी जल्दी दिखता है","why.flockb":"शिकारी के लिए एक पक्षी चुनना कठिन","why.alarm":"दूसरे सुनकर छिप जाते हैं","why.dance":"बस्ती को भोजन मिलता है","why.terr":"बच्चों के लिए भोजन वाला घोंसला क्षेत्र बचता है",
  "a4r":"जनन","a4s":"जीवित रहना (उत्तरजीविता)",
  "q5":"एक मधुमक्खी हर फेरे में {f} फूलों पर जाती है और दिन में {t} फेरे लगाती है। वह एक दिन में कितने फूलों का परागण कर सकती है?",
  "s5b":"हर बार पराग एक फूल से दूसरे फूल तक जा सकता है","a5":"{n} फूल"
 },
 te:{
  "sw.a.herd":"ఒక జింక ఒంటరిగా గడ్డి మేస్తోంది. అది {pp} % సమయం పులి వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.herd":"{n} జింకల గుంపు గడ్డి మేస్తోంది. ప్రతి ఒక్కటీ {pp} % సమయం పులి వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.herd":"పైగా పులి ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.a.flock":"ఒక పక్షి ఒంటరిగా గింజలు తింటోంది. అది {pp} % సమయం గద్ద వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.flock":"{n} పక్షుల గుంపు గింజలు తింటోంది. ప్రతి ఒక్కటీ {pp} % సమయం గద్ద వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.flock":"పైగా గద్ద ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.a.colony":"ఒక చీమ ఒంటరిగా ఆహారపు రేణువులు తింటోంది. అది {pp} % సమయం సాలీడు వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.colony":"{n} చీమల గుంపు ఆహారపు రేణువులు తింటోంది. ప్రతి ఒక్కటీ {pp} % సమయం సాలీడు వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.colony":"పైగా సాలీడు ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.a.nest":"ఒక గిజిగాడు పక్షి ఒంటరిగా గింజలు తింటోంది. అది {pp} % సమయం పాము వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.nest":"{n} గిజిగాడు పక్షుల గుంపు గింజలు తింటోంది. ప్రతి ఒక్కటీ {pp} % సమయం పాము వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.nest":"పైగా పాము ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.a.peacock":"ఒక నెమలి ఒంటరిగా పురుగులు తింటోంది. అది {pp} % సమయం చిరుతపులి వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.peacock":"{n} నెమళ్ల గుంపు పురుగులు తింటోంది. ప్రతి ఒక్కటీ {pp} % సమయం చిరుతపులి వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.peacock":"పైగా చిరుతపులి ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.a.bees":"ఒక తేనెటీగ ఒంటరిగా మకరందం తాగుతోంది. అది {pp} % సమయం పక్షి వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.bees":"{n} తేనెటీగల గుంపు మకరందం తాగుతోంది. ప్రతి ఒక్కటీ {pp} % సమయం పక్షి వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.bees":"పైగా పక్షి ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.a.elephant":"ఒక ఏనుగు ఒంటరిగా ఆకులు తింటోంది. అది {pp} % సమయం సింహం వస్తుందేమో అని తల ఎత్తి చూస్తుంది.","sw.g.elephant":"{n} ఏనుగుల గుంపు ఆకులు తింటోంది. ప్రతి ఒక్కటీ {pp} % సమయం సింహం వస్తుందేమో అని తల ఎత్తి చూస్తుంది (మిగతా సమయం తినడంలో మునిగి ఉంటుంది).","sw.pr.elephant":"పైగా సింహం ఒకసారికి ఒక్క జంతువునే పట్టుకోగలదు, కాబట్టి ప్రమాదం అందరి మధ్య పంచుకోబడుతుంది.","sw.eyes":"గుంపులో బతకడం అంటే <b>ఎన్నో కళ్లు</b>: దాదాపు ఎప్పుడూ ఎవరో ఒకరు చూస్తూనే ఉంటారు.","sw.alone":"ఒంటరిగా అది {pp} % సమయం మాత్రమే ప్రమాదాన్ని గుర్తిస్తుంది, దాడి జరిగితే ప్రమాదం అంతా దానిదే: <b>100 %</b>.","sw.notl":"ఒక జంతువు చూడకుండా <b>ఉండే</b> సంభావ్యత: 100 − {pp} = {np} %. మొత్తం {n} జంతువులూ చూడకుండా ఉండే సంభావ్యత: {q} × … × {q} ({n} సార్లు) = {miss}.","sw.notl0":"ఒక జంతువు చూడకుండా <b>ఉండే</b> సంభావ్యత: 100 − {pp} = {np} %. మొత్తం {n} జంతువులూ చూడకుండా ఉండే సంభావ్యత: {q} × … × {q} ({n} సార్లు) = దాదాపు 0.","sw.spots":"కాబట్టి గుంపు <b>{P} %</b> సమయం ప్రమాదాన్ని గుర్తిస్తుంది (ఒంటరిగా: {pp} % మాత్రమే). ఒకటి పట్టుబడితే, ప్రతి జంతువు ప్రమాదం 100 ÷ {n} = <b>{risk} %</b>.","sw.spots0":"కాబట్టి గుంపు <b>దాదాపు 100 %</b> సమయం ప్రమాదాన్ని గుర్తిస్తుంది (ఒంటరిగా: {pp} % మాత్రమే). ఒకటి పట్టుబడితే, ప్రతి జంతువు ప్రమాదం 100 ÷ {n} = <b>{risk} %</b>.","sw.try":"ప్రయత్నించండి: \"గుంపులో జంతువులు\" స్లైడర్‌ను కదిలించి, గ్రాఫ్‌లో ఆకుపచ్చ \"గుంపు ప్రమాదం గుర్తిస్తుంది\" గీత పెరగడం, ఎరుపు \"సొంత ప్రమాదం\" గీత తగ్గడం చూడండి.",
  "name":"జంతు ప్రవర్తన: మనుగడ, ప్రత్యుత్పత్తి, గుంపు జీవనం","fsub":"ఎక్కువ కళ్లు: గుంపు ప్రమాదాన్ని P = 1 − (1 − p)ⁿ సంభావ్యతతో గుర్తిస్తుంది",
  "idea":"జంతువులు బతకడానికి, ప్రత్యుత్పత్తికి సహాయపడే విధంగా ప్రవర్తిస్తాయి: వేటాడే జంతువులపై కాపలా, గుంపుగా జీవించడం, గూళ్లు కట్టడం, ఆకర్షణ ప్రదర్శనలు, పిల్లల సంరక్షణ. తేనెటీగలు పువ్వులకు పరాగసంపర్కం చేసినట్లు జంతువులు, మొక్కలు ఒకదానికొకటి సహాయపడతాయి.",
  "p.n":"గుంపులో జంతువులు (n)","p.p":"ప్రతి ఒక్కటి కాపలా కాసే సమయం (p)",
  "ex.herd":"🦌 పచ్చిక మైదానం: జింకల మంద కాపలా","ex.flock":"🐦 ఆకాశం: పక్షుల గుంపు","ex.colony":"🐜 వంటగది: చీమల కాలనీలో పని పంపకం","ex.nest":"🐤 పొలం: గిజిగాడు గూళ్లు అల్లుతాయి","ex.peacock":"🦚 పార్కు: నెమలి ఆకర్షణ నృత్యం","ex.bees":"🐝 తోట: తేనెటీగలు, పువ్వులు, నృత్యం","ex.elephant":"🐘 అడవి: ఏనుగులు పిల్లలను కాపాడతాయి",
  "v.P":"గుంపు ప్రమాదాన్ని గుర్తించే సంభావ్యత","v.risk":"దాడిలో ఒక్కోదాని ప్రమాదం","v.alone":"ఒంటరి జంతువు సంభావ్యత",
  "t1":"{n} జంతువులు, ఒక్కొక్కటి {p} % సమయం కాపలా: గుంపు {P} % సార్లు వేటగాడిని గుర్తిస్తుంది, దాడిలో ఒక్కోదాని ప్రమాదం సుమారు {r} %.",
  "t2.herd":"కాపలా: ఎక్కువ కళ్లు ప్రమాదాన్ని త్వరగా చూస్తాయి, కాబట్టి ప్రతి జింక ఎక్కువ సేపు మేయగలదు.","t2.flock":"గుంపుగా ఎగరడం: కదిలే గుంపు వేటగాడిని తికమక పెడుతుంది, V ఆకారంలో ఎగిరి పక్షులు శక్తి ఆదా చేస్తాయి.",
  "t2.colony":"శ్రమ విభజన: కూలీ చీమలు ఆహారం వెతుకుతాయి, సైనిక చీమలు కాపాడతాయి, రాణి గుడ్లు పెడుతుంది; ఇతర చీమలు ఆహారం చేరేలా వాసన గుర్తులు వదులుతాయి.",
  "t2.nest":"గూడు కట్టడం: మగ గిజిగాళ్లు వేలాడే గూళ్లు అల్లుతాయి; ఆడపక్షి ఉత్తమ గూడును ఎంచుకుంటుంది, కాబట్టి మంచి నిర్మాతలకు ఎక్కువ పిల్లలు.",
  "t2.peacock":"ఆకర్షణ: నెమలి పింఛం విప్పి ఊపుతుంది; ఆడ నెమళ్లు ఉత్తమ ప్రదర్శన ఉన్న మగవాటిని ఎంచుకుంటాయి, దాంతో దాని ప్రత్యుత్పత్తి విజయం పెరుగుతుంది.",
  "t2.bees":"మొక్క, జంతువు పరస్పర సహాయం: తేనెటీగలకు మకరందం, పుప్పొడి; పువ్వులకు పరాగసంపర్కం. వెతికే తేనెటీగ నృత్యం పువ్వులు ఎక్కడ ఉన్నాయో ఇతరులకు చెబుతుంది.",
  "t2.elephant":"పిల్లల సంరక్షణ: పెద్ద ఏనుగులు పిల్లల చుట్టూ నిలుస్తాయి; రక్షణ పొందిన పిల్లలు పెద్దయ్యే అవకాశం ఎక్కువ.",
  "t3.herd":"అడగండి: ఒంటరి జింక మందలోని జింక కంటే తక్కువ ఎందుకు మేస్తుంది?","t3.flock":"అడగండి: పెద్ద గుంపు నుంచి ఒక పక్షిని పట్టడం డేగకు ఎందుకు కష్టం?",
  "t3.colony":"అడగండి: ఒంటరి చీమ ఎక్కువ కాలం ఎందుకు బతకలేదు?","t3.nest":"అడగండి: మంచి గూడు గిజిగాడికి పిల్లలు పుట్టడంలో ఎలా సహాయపడుతుంది?",
  "t3.peacock":"అడగండి: పొడవైన, మెరిసే పింఛంతో పారిపోవడం కష్టం. అయినా నెమలికి అది ఎందుకు ఉంది?","t3.bees":"అడగండి: తేనెటీగలు లేకపోతే పండ్ల పంటలకు ఏమవుతుంది?",
  "t3.elephant":"అడగండి: ఏనుగు పిల్లలు చాలా ఏళ్లు మందతోనే ఎందుకు ఉంటాయి?",
  "t4":"కొన్ని ప్రవర్తనలు మనుగడకు (కాపలా, పారిపోవడం, దాక్కోవడం, హెచ్చరిక అరుపులు), కొన్ని ప్రత్యుత్పత్తికి (ఆకర్షణ, గూళ్లు, ప్రాంతం, పిల్లల సంరక్షణ) సహాయపడతాయి.",
  "t5":"గుంపు జీవనానికి ఖర్చులూ ఉన్నాయి: ఆహారం కోసం ఎక్కువ పోటీ, వ్యాధులు త్వరగా వ్యాపించడం. రక్షణ, జట్టు పని ఎక్కువ సహాయపడితేనే అది లాభం.",
  "t6":"మొక్కలు, జంతువులు పరస్పరం ప్రభావితం చేసుకుంటాయి: పువ్వులు రంగు, వాసన, మకరందంతో పరాగసంపర్కాలను ఆకర్షిస్తాయి; పండ్లు తిని విత్తనాలను రెట్టల ద్వారా వ్యాపింపజేస్తాయి.",
  "t7":"చాలా ప్రవర్తనలు సహజమైనవి (సాలీడు నేర్చుకోకుండానే గూడు అల్లుతుంది); కొన్ని నేర్చుకున్నవి (పక్షులు పాటలు నేర్చుకుంటాయి, ఏనుగులు పెద్దల నుంచి దారులు నేర్చుకుంటాయి).",
  "c.alarm":"{k} కాపలాలో: హెచ్చరిక!","c.none":"ఎవరూ చూడటం లేదు: ప్రమాదం!","c.graph":"గుంపు పరిమాణంతో సంభావ్యత","c.size":"గుంపులో జంతువులు (n)","c.spot":"గుంపు ప్రమాదం గుర్తిస్తుంది","c.risk":"సొంత ప్రమాదం",
  "c.b.herd":"కాపలా: ఎక్కువ కళ్లు","c.b.flock":"గుంపు: సంఖ్యలో భద్రత","c.b.colony":"శ్రమ విభజన","c.b.nest":"జతను ఆకర్షించే గూళ్లు","c.b.peacock":"ఆకర్షణ ప్రదర్శన","c.b.bees":"పువ్వుల వైపు నృత్యం","c.b.elephant":"పిల్లల సంరక్షణ",
  "q1":"బోర్డుపై: {n} జంతువుల గుంపు; ప్రతి ఒక్కటి {p} % సమయం కాపలా కాస్తుంది. కనీసం ఒక్కటి వేటగాడిని చూసే సంభావ్యత ఎంత, ఒకటి పట్టుబడితే ఒక్కోదాని ప్రమాదం ఎంత?",
  "a1":"{P} % సార్లు చూస్తాయి; ఒక్కోదానికి ప్రమాదం సుమారు {r} %",
  "q2":"ఒంటరి మీర్‌క్యాట్ {p} % సార్లు ప్రమాదాన్ని గుర్తిస్తుంది. {n} మీర్‌క్యాట్లు కాపలా కాస్తే సంభావ్యత ఎంత?",
  "s2a":"ఎవరూ చూడని సంభావ్యత: {m}^{n} = {x}","a2":"{P} % (ఒంటరిగా {p} % మాత్రమే)",
  "q3":"ఒక సింహం {n} జీబ్రాల మంద నుంచి ఒకదాన్ని పడుతుంది. ఒక నిర్దిష్ట జీబ్రా పట్టుబడే సంభావ్యత ఎంత?",
  "s3a":"ప్రతి జీబ్రాకు సమాన అవకాశం: ప్రమాదం = 1 ÷ n",
  "q4":"ఈ ప్రవర్తన ముఖ్యంగా మనుగడకా ప్రత్యుత్పత్తికా సహాయపడుతుంది: {b}?",
  "s4a":"అడగండి: ఇది జంతువును బతికిస్తుందా, లేదా పిల్లలను కని పెంచడానికి సహాయపడుతుందా?",
  "bb.court":"నెమలి పింఛం విప్పడం","bb.nest":"గిజిగాడు గూడు అల్లడం","bb.care":"కోడి పిల్లలను కాపాడడం","bb.vigil":"జింకలు వంతులవారీగా కాపలా","bb.flockb":"గోరువంకలు దట్టమైన గుంపులో ఎగరడం","bb.alarm":"కోతి హెచ్చరిక అరుపు","bb.dance":"తేనెటీగ నృత్యం","bb.terr":"రాబిన్ పక్షి తన ప్రాంతం కోసం పాడడం",
  "why.court":"జతను ఆకర్షిస్తుంది","why.nest":"జతను ఆకర్షించి గుడ్లను కాపాడుతుంది","why.care":"పిల్లలు బతకడానికి సహాయపడుతుంది","why.vigil":"వేటగాడు త్వరగా కనిపిస్తాడు","why.flockb":"ఒక పక్షిని ఎంచుకోవడం వేటగాడికి కష్టం","why.alarm":"ఇతరులు విని దాక్కుంటాయి","why.dance":"కాలనీకి ఆహారం దొరుకుతుంది","why.terr":"పిల్లల ఆహారంతో గూడు ప్రాంతం దక్కుతుంది",
  "a4r":"ప్రత్యుత్పత్తి","a4s":"మనుగడ",
  "q5":"ఒక తేనెటీగ ప్రతి ప్రయాణంలో {f} పువ్వులను సందర్శిస్తుంది, రోజుకు {t} ప్రయాణాలు చేస్తుంది. ఒక రోజులో ఎన్ని పువ్వులకు పరాగసంపర్కం చేయగలదు?",
  "s5b":"ప్రతి సందర్శనలో పుప్పొడి పువ్వు నుంచి పువ్వుకు చేరవచ్చు","a5":"{n} పువ్వులు"
 },
 ta:{
  "sw.a.herd":"ஒரு மான் தனியாக புல் மேய்கிறது. அது {pp} % நேரம் புலியைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.herd":"{n} மான்கள் கொண்ட ஒரு கூட்டம் புல் மேய்கிறது. ஒவ்வொன்றும் {pp} % நேரம் புலியைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.herd":"மேலும் புலியால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.a.flock":"ஒரு பறவை தனியாக விதைகளைத் தின்கிறது. அது {pp} % நேரம் கழுகைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.flock":"{n} பறவைகள் கொண்ட ஒரு கூட்டம் விதைகளைத் தின்கிறது. ஒவ்வொன்றும் {pp} % நேரம் கழுகைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.flock":"மேலும் கழுகால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.a.colony":"ஓர் எறும்பு தனியாக உணவுத் துகள்களைத் தின்கிறது. அது {pp} % நேரம் சிலந்தியைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.colony":"{n} எறும்புகள் கொண்ட ஒரு கூட்டம் உணவுத் துகள்களைத் தின்கிறது. ஒவ்வொன்றும் {pp} % நேரம் சிலந்தியைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.colony":"மேலும் சிலந்தியால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.a.nest":"ஒரு தூக்கணாங்குருவி தனியாக விதைகளைத் தின்கிறது. அது {pp} % நேரம் பாம்பைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.nest":"{n} தூக்கணாங்குருவிகள் கொண்ட ஒரு கூட்டம் விதைகளைத் தின்கிறது. ஒவ்வொன்றும் {pp} % நேரம் பாம்பைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.nest":"மேலும் பாம்பால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.a.peacock":"ஒரு மயில் தனியாக பூச்சிகளைத் தின்கிறது. அது {pp} % நேரம் சிறுத்தையைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.peacock":"{n} மயில்கள் கொண்ட ஒரு கூட்டம் பூச்சிகளைத் தின்கிறது. ஒவ்வொன்றும் {pp} % நேரம் சிறுத்தையைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.peacock":"மேலும் சிறுத்தையால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.a.bees":"ஒரு தேனீ தனியாக மலர்த்தேனைக் குடிக்கிறது. அது {pp} % நேரம் பறவையைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.bees":"{n} தேனீக்கள் கொண்ட ஒரு கூட்டம் மலர்த்தேனைக் குடிக்கிறது. ஒவ்வொன்றும் {pp} % நேரம் பறவையைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.bees":"மேலும் பறவையால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.a.elephant":"ஒரு யானை தனியாக இலைகளைத் தின்கிறது. அது {pp} % நேரம் சிங்கத்தைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது.","sw.g.elephant":"{n} யானைகள் கொண்ட ஒரு கூட்டம் இலைகளைத் தின்கிறது. ஒவ்வொன்றும் {pp} % நேரம் சிங்கத்தைத் தேடித் தலையை உயர்த்திப் பார்க்கிறது (மீதி நேரம் உண்பதில் மும்முரமாக இருக்கிறது).","sw.pr.elephant":"மேலும் சிங்கத்தால் ஒரு நேரத்தில் ஒரு விலங்கை மட்டுமே பிடிக்க முடியும், எனவே ஆபத்து பகிரப்படுகிறது.","sw.eyes":"கூட்டமாக வாழ்வது என்றால் <b>பல கண்கள்</b>: கிட்டத்தட்ட எப்போதும் யாராவது கவனித்துக்கொண்டே இருப்பார்கள்.","sw.alone":"தனியாக இருக்கும்போது அது {pp} % நேரம் மட்டுமே ஆபத்தைக் காண்கிறது, தாக்கப்பட்டால் முழு ஆபத்தும் அதற்கே: <b>100 %</b>.","sw.notl":"ஒரு விலங்கு <b>கவனிக்காமல்</b> இருக்கும் நிகழ்தகவு: 100 − {pp} = {np} %. மொத்த விலங்குகள்: {n}. அனைத்தும் கவனிக்காமல் இருக்கும் நிகழ்தகவு: {q} × … × {q} ({n} முறை) = {miss}.","sw.notl0":"ஒரு விலங்கு <b>கவனிக்காமல்</b> இருக்கும் நிகழ்தகவு: 100 − {pp} = {np} %. மொத்த விலங்குகள்: {n}. அனைத்தும் கவனிக்காமல் இருக்கும் நிகழ்தகவு: {q} × … × {q} ({n} முறை) = கிட்டத்தட்ட 0.","sw.spots":"எனவே கூட்டம் <b>{P} %</b> நேரம் ஆபத்தைக் காண்கிறது (தனியாக: {pp} % மட்டுமே). ஒன்று பிடிபட்டால், ஒவ்வொரு விலங்கின் ஆபத்து 100 ÷ {n} = <b>{risk} %</b>.","sw.spots0":"எனவே கூட்டம் <b>கிட்டத்தட்ட 100 %</b> நேரம் ஆபத்தைக் காண்கிறது (தனியாக: {pp} % மட்டுமே). ஒன்று பிடிபட்டால், ஒவ்வொரு விலங்கின் ஆபத்து 100 ÷ {n} = <b>{risk} %</b>.","sw.try":"முயன்று பாருங்கள்: \"கூட்டத்தில் விலங்குகள்\" நகர்த்தியை நகர்த்தி, வரைபடத்தில் பச்சை \"கூட்டம் ஆபத்தைக் காணும்\" கோடு உயர்வதையும் சிவப்பு \"சொந்த ஆபத்து\" கோடு இறங்குவதையும் பாருங்கள்.",
  "name":"விலங்கு நடத்தை: பிழைத்தல், இனப்பெருக்கம், கூட்டு வாழ்க்கை","fsub":"பல கண்கள்: கூட்டம் ஆபத்தை P = 1 − (1 − p)ⁿ நிகழ்தகவுடன் காண்கிறது",
  "idea":"விலங்குகள் பிழைக்கவும் இனப்பெருக்கம் செய்யவும் உதவும் விதத்தில் நடந்துகொள்கின்றன: வேட்டையாடிகளைக் கவனித்தல், கூட்டமாக வாழ்தல், கூடு கட்டுதல், இணை கவரும் காட்சி, குட்டிகளைப் பேணுதல். தேனீக்கள் பூக்களில் மகரந்தச் சேர்க்கை செய்வது போல விலங்குகளும் தாவரங்களும் ஒன்றுக்கொன்று உதவுகின்றன.",
  "p.n":"கூட்டத்தில் விலங்குகள் (n)","p.p":"ஒவ்வொன்றும் கவனிக்கும் நேரம் (p)",
  "ex.herd":"🦌 புல்வெளி: மான் கூட்டம் காவல் காக்கிறது","ex.flock":"🐦 வானம்: பறவைக் கூட்டம்","ex.colony":"🐜 சமையலறை: எறும்புக் கூட்டத்தில் வேலைப் பகிர்வு","ex.nest":"🐤 பண்ணை: தூக்கணாங்குருவிகள் கூடு கட்டுகின்றன","ex.peacock":"🦚 பூங்கா: மயிலின் இணை கவரும் நடனம்","ex.bees":"🐝 தோட்டம்: தேனீக்கள், பூக்கள், நடனம்","ex.elephant":"🐘 காடு: யானைகள் குட்டிகளைக் காக்கின்றன",
  "v.P":"கூட்டம் ஆபத்தைக் காணும் நிகழ்தகவு","v.risk":"தாக்குதலில் ஒவ்வொன்றின் ஆபத்து","v.alone":"தனி விலங்கின் நிகழ்தகவு",
  "t1":"{n} விலங்குகள், ஒவ்வொன்றும் {p} % நேரம் கவனிக்கிறது: கூட்டம் {P} % முறை வேட்டையாடியைக் காண்கிறது, தாக்குதலில் ஒவ்வொன்றின் ஆபத்து சுமார் {r} %.",
  "t2.herd":"விழிப்பு: பல கண்கள் ஆபத்தை விரைவில் காண்கின்றன, எனவே ஒவ்வொரு மானும் அதிக நேரம் மேயலாம்.","t2.flock":"கூட்டமாகப் பறத்தல்: நகரும் கூட்டம் வேட்டையாடியைக் குழப்புகிறது, V வடிவில் பறந்து பறவைகள் ஆற்றலைச் சேமிக்கின்றன.",
  "t2.colony":"வேலைப் பகிர்வு: வேலைக்கார எறும்புகள் உணவு தேடுகின்றன, படை எறும்புகள் காக்கின்றன, அரசி முட்டையிடுகிறது; மற்றவை உணவை அடைய மணத் தடங்களை விடுகின்றன.",
  "t2.nest":"கூடு கட்டுதல்: ஆண் தூக்கணாங்குருவிகள் தொங்கும் கூடுகளைப் பின்னுகின்றன; பெண் சிறந்த கூட்டைத் தேர்கிறது, எனவே நல்ல கட்டுநர்களுக்கு அதிகக் குஞ்சுகள்.",
  "t2.peacock":"இணை கவர்தல்: மயில் தோகையை விரித்து அசைக்கிறது; பெண் மயில்கள் சிறந்த காட்சியுள்ள ஆணைத் தேர்கின்றன, அதனால் அதன் இனப்பெருக்க வெற்றி உயர்கிறது.",
  "t2.bees":"தாவரமும் விலங்கும் உதவிக்கொள்கின்றன: தேனீக்களுக்குத் தேனும் மகரந்தமும், பூக்களுக்கு மகரந்தச் சேர்க்கை. தேடும் தேனீயின் நடனம் பூக்கள் எங்கே என்று மற்றவற்றுக்குச் சொல்கிறது.",
  "t2.elephant":"குட்டிப் பேணல்: பெரிய யானைகள் குட்டிகளைச் சுற்றி நிற்கின்றன; பாதுகாக்கப்பட்ட குட்டிகள் வளர்ந்து பெரியவையாகும் வாய்ப்பு அதிகம்.",
  "t3.herd":"கேளுங்கள்: தனி மான் கூட்டத்தில் உள்ள மானை விடக் குறைவாக ஏன் மேய்கிறது?","t3.flock":"கேளுங்கள்: பெரிய கூட்டத்திலிருந்து ஒரு பறவையைப் பிடிப்பது பருந்துக்கு ஏன் கடினம்?",
  "t3.colony":"கேளுங்கள்: தனி எறும்பு ஏன் நீண்ட நாள் வாழ முடியாது?","t3.nest":"கேளுங்கள்: நல்ல கூடு தூக்கணாங்குருவிக்குக் குஞ்சுகள் பெற எப்படி உதவுகிறது?",
  "t3.peacock":"கேளுங்கள்: நீண்ட, பளபளப்பான தோகையால் ஓடுவது கடினம். இருந்தும் மயிலுக்கு அது ஏன்?","t3.bees":"கேளுங்கள்: தேனீக்கள் இல்லையென்றால் பழப் பயிர்களுக்கு என்ன ஆகும்?",
  "t3.elephant":"கேளுங்கள்: யானைக் குட்டிகள் பல ஆண்டுகள் கூட்டத்துடன் ஏன் இருக்கின்றன?",
  "t4":"சில நடத்தைகள் பிழைக்க உதவுகின்றன (கவனித்தல், ஓடுதல், ஒளிதல், எச்சரிக்கை ஒலி); சில இனப்பெருக்கத்துக்கு (இணை கவர்தல், கூடு, எல்லை, குட்டிப் பேணல்).",
  "t5":"கூட்டு வாழ்க்கைக்கு விலையும் உண்டு: உணவுக்கு அதிகப் போட்டி, நோய் விரைவாகப் பரவுதல். பாதுகாப்பும் குழுப்பணியும் அதிகம் உதவும்போது அது பயன்.",
  "t6":"தாவரங்களும் விலங்குகளும் இடைவினை புரிகின்றன: பூக்கள் நிறம், மணம், தேன் மூலம் மகரந்தச் சேர்க்கையாளர்களைக் கவர்கின்றன; பழங்கள் உண்ணப்பட்டு விதைகள் எச்சம் வழியாகப் பரவுகின்றன.",
  "t7":"பல நடத்தைகள் பிறவியிலேயே உள்ளவை (சிலந்தி கற்காமலே வலை பின்னுகிறது); சில கற்றவை (பறவைகள் பாடல் கற்கின்றன, யானைகள் மூத்தவர்களிடம் வழிகளைக் கற்கின்றன).",
  "c.alarm":"{k} காவலில்: எச்சரிக்கை!","c.none":"யாரும் கவனிக்கவில்லை: ஆபத்து!","c.graph":"கூட்ட அளவுக்கு ஏற்ப நிகழ்தகவு","c.size":"கூட்டத்தில் விலங்குகள் (n)","c.spot":"கூட்டம் ஆபத்தைக் காணும்","c.risk":"சொந்த ஆபத்து",
  "c.b.herd":"விழிப்பு: பல கண்கள்","c.b.flock":"கூட்டம்: எண்ணிக்கையில் பாதுகாப்பு","c.b.colony":"வேலைப் பகிர்வு","c.b.nest":"இணையைக் கவரும் கூடுகள்","c.b.peacock":"இணை கவரும் காட்சி","c.b.bees":"பூக்களை நோக்கி நடனம்","c.b.elephant":"குட்டிப் பேணல்",
  "q1":"பலகையில்: {n} விலங்குகளின் கூட்டம்; ஒவ்வொன்றும் {p} % நேரம் கவனிக்கிறது. குறைந்தது ஒன்று வேட்டையாடியைக் காணும் நிகழ்தகவு என்ன, ஒன்று பிடிபட்டால் ஒவ்வொன்றின் ஆபத்து என்ன?",
  "a1":"{P} % முறை காண்கிறது; ஒவ்வொன்றுக்கும் ஆபத்து சுமார் {r} %",
  "q2":"தனி மீர்கேட் {p} % முறை ஆபத்தைக் காண்கிறது. {n} மீர்கேட்கள் கவனித்தால் நிகழ்தகவு என்ன?",
  "s2a":"யாரும் காணாத நிகழ்தகவு: {m}^{n} = {x}","a2":"{P} % (தனியாக {p} % மட்டும்)",
  "q3":"ஒரு சிங்கம் {n} வரிக்குதிரைகளின் கூட்டத்திலிருந்து ஒன்றைப் பிடிக்கிறது. ஒரு குறிப்பிட்ட வரிக்குதிரை பிடிபடும் நிகழ்தகவு என்ன?",
  "s3a":"ஒவ்வொன்றுக்கும் சம வாய்ப்பு: ஆபத்து = 1 ÷ n",
  "q4":"இந்த நடத்தை முக்கியமாகப் பிழைக்க உதவுகிறதா, இனப்பெருக்கத்துக்கா: {b}?",
  "s4a":"கேளுங்கள்: இது விலங்கை உயிருடன் வைக்கிறதா, அல்லது குட்டிகளைப் பெற்று வளர்க்க உதவுகிறதா?",
  "bb.court":"மயில் தோகை விரித்தல்","bb.nest":"தூக்கணாங்குருவி கூடு பின்னுதல்","bb.care":"கோழி குஞ்சுகளைக் காத்தல்","bb.vigil":"மான்கள் மாறி மாறிக் காவல்","bb.flockb":"மைனாக்கள் நெருக்கமான கூட்டமாகப் பறத்தல்","bb.alarm":"குரங்கின் எச்சரிக்கை ஒலி","bb.dance":"தேனீயின் நடனம்","bb.terr":"ராபின் தன் எல்லையைக் காக்கப் பாடுதல்",
  "why.court":"இணையைக் கவர்கிறது","why.nest":"இணையைக் கவர்ந்து முட்டைகளைக் காக்கிறது","why.care":"குட்டிகள் பிழைக்க உதவுகிறது","why.vigil":"வேட்டையாடி விரைவில் தெரிகிறது","why.flockb":"ஒரு பறவையைத் தேர்வது வேட்டையாடிக்குக் கடினம்","why.alarm":"மற்றவை கேட்டு ஒளிகின்றன","why.dance":"கூட்டத்துக்கு உணவு கிடைக்கிறது","why.terr":"குஞ்சுகளுக்கு உணவுள்ள கூட்டிடம் கிடைக்கிறது",
  "a4r":"இனப்பெருக்கம்","a4s":"பிழைத்தல்",
  "q5":"ஒரு தேனீ ஒவ்வொரு பயணத்திலும் {f} பூக்களுக்குச் செல்கிறது, நாளுக்கு {t} பயணங்கள் செய்கிறது. ஒரு நாளில் எத்தனை பூக்களில் மகரந்தச் சேர்க்கை செய்யலாம்?",
  "s5b":"ஒவ்வொரு வருகையிலும் மகரந்தம் பூவிலிருந்து பூவுக்குச் செல்லலாம்","a5":"{n} பூக்கள்"
 },
 kn:{
  "sw.a.herd":"ಒಂದು ಜಿಂಕೆ ಒಂಟಿಯಾಗಿ ಹುಲ್ಲು ಮೇಯುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಹುಲಿಯನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.herd":"{n} ಜಿಂಕೆಗಳ ಒಂದು ಗುಂಪು ಹುಲ್ಲು ಮೇಯುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಹುಲಿಯನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.herd":"ಅಲ್ಲದೆ ಹುಲಿ ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.a.flock":"ಒಂದು ಹಕ್ಕಿ ಒಂಟಿಯಾಗಿ ಕಾಳು ತಿನ್ನುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಹದ್ದನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.flock":"{n} ಹಕ್ಕಿಗಳ ಒಂದು ಗುಂಪು ಕಾಳು ತಿನ್ನುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಹದ್ದನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.flock":"ಅಲ್ಲದೆ ಹದ್ದು ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.a.colony":"ಒಂದು ಇರುವೆ ಒಂಟಿಯಾಗಿ ಆಹಾರದ ಚೂರುಗಳನ್ನು ತಿನ್ನುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಜೇಡವನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.colony":"{n} ಇರುವೆಗಳ ಒಂದು ಗುಂಪು ಆಹಾರದ ಚೂರುಗಳನ್ನು ತಿನ್ನುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಜೇಡವನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.colony":"ಅಲ್ಲದೆ ಜೇಡ ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.a.nest":"ಒಂದು ಗೀಜಗ ಹಕ್ಕಿ ಒಂಟಿಯಾಗಿ ಕಾಳು ತಿನ್ನುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಹಾವನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.nest":"{n} ಗೀಜಗ ಹಕ್ಕಿಗಳ ಒಂದು ಗುಂಪು ಕಾಳು ತಿನ್ನುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಹಾವನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.nest":"ಅಲ್ಲದೆ ಹಾವು ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.a.peacock":"ಒಂದು ನವಿಲು ಒಂಟಿಯಾಗಿ ಕೀಟಗಳನ್ನು ತಿನ್ನುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಚಿರತೆಯನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.peacock":"{n} ನವಿಲುಗಳ ಒಂದು ಗುಂಪು ಕೀಟಗಳನ್ನು ತಿನ್ನುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಚಿರತೆಯನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.peacock":"ಅಲ್ಲದೆ ಚಿರತೆ ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.a.bees":"ಒಂದು ಜೇನುನೊಣ ಒಂಟಿಯಾಗಿ ಮಕರಂದ ಹೀರುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಹಕ್ಕಿಯನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.bees":"{n} ಜೇನುನೊಣಗಳ ಒಂದು ಗುಂಪು ಮಕರಂದ ಹೀರುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಹಕ್ಕಿಯನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.bees":"ಅಲ್ಲದೆ ಹಕ್ಕಿ ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.a.elephant":"ಒಂದು ಆನೆ ಒಂಟಿಯಾಗಿ ಎಲೆಗಳನ್ನು ತಿನ್ನುತ್ತಿದೆ. ಅದು {pp} % ಸಮಯ ಸಿಂಹವನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ.","sw.g.elephant":"{n} ಆನೆಗಳ ಒಂದು ಗುಂಪು ಎಲೆಗಳನ್ನು ತಿನ್ನುತ್ತಿದೆ. ಪ್ರತಿಯೊಂದೂ {pp} % ಸಮಯ ಸಿಂಹವನ್ನು ಹುಡುಕಲು ತಲೆ ಎತ್ತಿ ನೋಡುತ್ತದೆ (ಉಳಿದ ಸಮಯ ತಿನ್ನುವುದರಲ್ಲಿ ನಿರತವಾಗಿರುತ್ತದೆ).","sw.pr.elephant":"ಅಲ್ಲದೆ ಸಿಂಹ ಒಮ್ಮೆಗೆ ಒಂದೇ ಪ್ರಾಣಿಯನ್ನು ಹಿಡಿಯಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಪಾಯ ಎಲ್ಲರಲ್ಲೂ ಹಂಚಿಹೋಗುತ್ತದೆ.","sw.eyes":"ಗುಂಪಿನಲ್ಲಿ ಬದುಕುವುದು ಎಂದರೆ <b>ಅನೇಕ ಕಣ್ಣುಗಳು</b>: ಬಹುತೇಕ ಯಾವಾಗಲೂ ಯಾರಾದರೂ ನೋಡುತ್ತಿರುತ್ತಾರೆ.","sw.alone":"ಒಂಟಿಯಾಗಿದ್ದಾಗ ಅದು {pp} % ಸಮಯ ಮಾತ್ರ ಅಪಾಯವನ್ನು ಗುರುತಿಸುತ್ತದೆ, ದಾಳಿಯಾದರೆ ಎಲ್ಲ ಅಪಾಯವೂ ಅದರದೇ: <b>100 %</b>.","sw.notl":"ಒಂದು ಪ್ರಾಣಿ <b>ನೋಡದೆ</b> ಇರುವ ಸಂಭವನೀಯತೆ: 100 − {pp} = {np} %. ಒಟ್ಟು ಪ್ರಾಣಿಗಳು: {n}. ಎಲ್ಲವೂ ನೋಡದೆ ಇರುವ ಸಂಭವನೀಯತೆ: {q} × … × {q} ({n} ಬಾರಿ) = {miss}.","sw.notl0":"ಒಂದು ಪ್ರಾಣಿ <b>ನೋಡದೆ</b> ಇರುವ ಸಂಭವನೀಯತೆ: 100 − {pp} = {np} %. ಒಟ್ಟು ಪ್ರಾಣಿಗಳು: {n}. ಎಲ್ಲವೂ ನೋಡದೆ ಇರುವ ಸಂಭವನೀಯತೆ: {q} × … × {q} ({n} ಬಾರಿ) = ಬಹುತೇಕ 0.","sw.spots":"ಆದ್ದರಿಂದ ಗುಂಪು <b>{P} %</b> ಸಮಯ ಅಪಾಯವನ್ನು ಗುರುತಿಸುತ್ತದೆ (ಒಂಟಿಯಾಗಿ: {pp} % ಮಾತ್ರ). ಒಂದು ಸಿಕ್ಕಿಬಿದ್ದರೆ, ಪ್ರತಿ ಪ್ರಾಣಿಯ ಅಪಾಯ 100 ÷ {n} = <b>{risk} %</b>.","sw.spots0":"ಆದ್ದರಿಂದ ಗುಂಪು <b>ಬಹುತೇಕ 100 %</b> ಸಮಯ ಅಪಾಯವನ್ನು ಗುರುತಿಸುತ್ತದೆ (ಒಂಟಿಯಾಗಿ: {pp} % ಮಾತ್ರ). ಒಂದು ಸಿಕ್ಕಿಬಿದ್ದರೆ, ಪ್ರತಿ ಪ್ರಾಣಿಯ ಅಪಾಯ 100 ÷ {n} = <b>{risk} %</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಗುಂಪಿನಲ್ಲಿ ಪ್ರಾಣಿಗಳು\" ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ ಹಸಿರು \"ಗುಂಪು ಅಪಾಯ ಕಾಣುತ್ತದೆ\" ರೇಖೆ ಏರುವುದನ್ನು ಮತ್ತು ಕೆಂಪು \"ಸ್ವಂತ ಅಪಾಯ\" ರೇಖೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪ್ರಾಣಿ ವರ್ತನೆ: ಉಳಿವು, ಸಂತಾನೋತ್ಪತ್ತಿ ಮತ್ತು ಗುಂಪು ಜೀವನ","fsub":"ಹಲವು ಕಣ್ಣುಗಳು: ಗುಂಪು ಅಪಾಯವನ್ನು P = 1 − (1 − p)ⁿ ಸಂಭವನೀಯತೆಯಲ್ಲಿ ಗುರುತಿಸುತ್ತದೆ",
  "idea":"ಪ್ರಾಣಿಗಳು ಬದುಕಲು ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿಗೆ ಸಹಾಯವಾಗುವಂತೆ ವರ್ತಿಸುತ್ತವೆ: ಬೇಟೆಗಾರರ ಮೇಲೆ ಕಣ್ಣು, ಗುಂಪಾಗಿ ಬದುಕು, ಗೂಡು ಕಟ್ಟುವಿಕೆ, ಪ್ರಣಯ ಪ್ರದರ್ಶನ, ಮರಿಗಳ ಆರೈಕೆ. ಜೇನುನೊಣಗಳು ಹೂಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡುವಂತೆ ಪ್ರಾಣಿಗಳು ಮತ್ತು ಸಸ್ಯಗಳು ಪರಸ್ಪರ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "p.n":"ಗುಂಪಿನಲ್ಲಿ ಪ್ರಾಣಿಗಳು (n)","p.p":"ಪ್ರತಿಯೊಂದೂ ಕಾವಲು ಕಾಯುವ ಸಮಯ (p)",
  "ex.herd":"🦌 ಹುಲ್ಲುಗಾವಲು: ಜಿಂಕೆ ಹಿಂಡು ಕಾವಲು","ex.flock":"🐦 ಆಕಾಶ: ಹಕ್ಕಿಗಳ ಗುಂಪು","ex.colony":"🐜 ಅಡುಗೆಮನೆ: ಇರುವೆ ಕಾಲೊನಿಯಲ್ಲಿ ಕೆಲಸ ಹಂಚಿಕೆ","ex.nest":"🐤 ಹೊಲ: ಗೀಜಗ ಹಕ್ಕಿಗಳು ಗೂಡು ಕಟ್ಟುತ್ತವೆ","ex.peacock":"🦚 ಉದ್ಯಾನ: ನವಿಲಿನ ಪ್ರಣಯ ನೃತ್ಯ","ex.bees":"🐝 ತೋಟ: ಜೇನುನೊಣ, ಹೂ ಮತ್ತು ನೃತ್ಯ","ex.elephant":"🐘 ಕಾಡು: ಆನೆಗಳು ಮರಿಗಳನ್ನು ಕಾಯುತ್ತವೆ",
  "v.P":"ಗುಂಪು ಅಪಾಯ ಗುರುತಿಸುವ ಸಂಭವನೀಯತೆ","v.risk":"ದಾಳಿಯಲ್ಲಿ ಪ್ರತಿಯೊಂದರ ಅಪಾಯ","v.alone":"ಒಂಟಿ ಪ್ರಾಣಿಯ ಸಂಭವನೀಯತೆ",
  "t1":"{n} ಪ್ರಾಣಿಗಳು, ಪ್ರತಿಯೊಂದೂ {p} % ಸಮಯ ಕಾವಲು: ಗುಂಪು {P} % ಬಾರಿ ಬೇಟೆಗಾರನನ್ನು ಕಾಣುತ್ತದೆ, ದಾಳಿಯಲ್ಲಿ ಪ್ರತಿಯೊಂದರ ಅಪಾಯ ಸುಮಾರು {r} %.",
  "t2.herd":"ಎಚ್ಚರ: ಹಲವು ಕಣ್ಣುಗಳು ಅಪಾಯವನ್ನು ಬೇಗ ಕಾಣುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಜಿಂಕೆ ಹೆಚ್ಚು ಹೊತ್ತು ಮೇಯಬಹುದು.","t2.flock":"ಗುಂಪಾಗಿ ಹಾರುವುದು: ಚಲಿಸುವ ಗುಂಪು ಬೇಟೆಗಾರನನ್ನು ಗೊಂದಲಗೊಳಿಸುತ್ತದೆ, V ಆಕಾರದಲ್ಲಿ ಹಾರಿ ಹಕ್ಕಿಗಳು ಶಕ್ತಿ ಉಳಿಸುತ್ತವೆ.",
  "t2.colony":"ಕೆಲಸ ಹಂಚಿಕೆ: ಕೆಲಸಗಾರ ಇರುವೆಗಳು ಆಹಾರ ಹುಡುಕುತ್ತವೆ, ಸೈನಿಕರು ರಕ್ಷಿಸುತ್ತವೆ, ರಾಣಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಇತರರು ಆಹಾರ ತಲುಪಲು ವಾಸನೆಯ ಜಾಡು ಬಿಡುತ್ತವೆ.",
  "t2.nest":"ಗೂಡು ಕಟ್ಟುವಿಕೆ: ಗಂಡು ಗೀಜಗಗಳು ನೇತಾಡುವ ಗೂಡು ಹೆಣೆಯುತ್ತವೆ; ಹೆಣ್ಣು ಉತ್ತಮ ಗೂಡು ಆರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಳ್ಳೆಯ ಕಟ್ಟುವವರಿಗೆ ಹೆಚ್ಚು ಮರಿಗಳು.",
  "t2.peacock":"ಪ್ರಣಯ: ನವಿಲು ಗರಿ ಬಿಚ್ಚಿ ಅಲ್ಲಾಡಿಸುತ್ತದೆ; ಹೆಣ್ಣು ನವಿಲುಗಳು ಉತ್ತಮ ಪ್ರದರ್ಶನದ ಗಂಡನ್ನು ಆರಿಸುತ್ತವೆ, ಅದರಿಂದ ಅದರ ಸಂತಾನೋತ್ಪತ್ತಿ ಯಶಸ್ಸು ಹೆಚ್ಚುತ್ತದೆ.",
  "t2.bees":"ಸಸ್ಯ ಮತ್ತು ಪ್ರಾಣಿ ಪರಸ್ಪರ ಸಹಾಯ: ಜೇನುನೊಣಗಳಿಗೆ ಮಕರಂದ, ಪರಾಗ; ಹೂಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶ. ಹುಡುಕುವ ಜೇನುನೊಣದ ನೃತ್ಯ ಹೂಗಳು ಎಲ್ಲಿವೆ ಎಂದು ಇತರರಿಗೆ ಹೇಳುತ್ತದೆ.",
  "t2.elephant":"ಮರಿಗಳ ಆರೈಕೆ: ದೊಡ್ಡ ಆನೆಗಳು ಮರಿಗಳ ಸುತ್ತ ನಿಲ್ಲುತ್ತವೆ; ರಕ್ಷಿತ ಮರಿಗಳು ದೊಡ್ಡವಾಗುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.",
  "t3.herd":"ಕೇಳಿ: ಒಂಟಿ ಜಿಂಕೆ ಹಿಂಡಿನ ಜಿಂಕೆಗಿಂತ ಕಡಿಮೆ ಏಕೆ ಮೇಯುತ್ತದೆ?","t3.flock":"ಕೇಳಿ: ದೊಡ್ಡ ಗುಂಪಿನಿಂದ ಒಂದು ಹಕ್ಕಿ ಹಿಡಿಯುವುದು ಗಿಡುಗಕ್ಕೆ ಏಕೆ ಕಷ್ಟ?",
  "t3.colony":"ಕೇಳಿ: ಒಂಟಿ ಇರುವೆ ಹೆಚ್ಚು ಕಾಲ ಏಕೆ ಬದುಕಲಾರದು?","t3.nest":"ಕೇಳಿ: ಒಳ್ಳೆಯ ಗೂಡು ಗೀಜಗಕ್ಕೆ ಮರಿಗಳನ್ನು ಪಡೆಯಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
  "t3.peacock":"ಕೇಳಿ: ಉದ್ದ, ಹೊಳೆಯುವ ಗರಿಯಿಂದ ಓಡುವುದು ಕಷ್ಟ. ಆದರೂ ನವಿಲಿಗೆ ಅದು ಏಕೆ?","t3.bees":"ಕೇಳಿ: ಜೇನುನೊಣಗಳು ಇಲ್ಲದಿದ್ದರೆ ಹಣ್ಣಿನ ಬೆಳೆಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "t3.elephant":"ಕೇಳಿ: ಆನೆ ಮರಿಗಳು ಹಲವು ವರ್ಷ ಹಿಂಡಿನೊಂದಿಗೇ ಏಕೆ ಇರುತ್ತವೆ?",
  "t4":"ಕೆಲವು ವರ್ತನೆಗಳು ಉಳಿವಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ (ಕಾವಲು, ಓಡುವುದು, ಅಡಗುವುದು, ಎಚ್ಚರಿಕೆ ಕೂಗು); ಕೆಲವು ಸಂತಾನೋತ್ಪತ್ತಿಗೆ (ಪ್ರಣಯ, ಗೂಡು, ಪ್ರದೇಶ, ಮರಿಗಳ ಆರೈಕೆ).",
  "t5":"ಗುಂಪು ಜೀವನಕ್ಕೆ ಬೆಲೆಯೂ ಇದೆ: ಆಹಾರಕ್ಕೆ ಹೆಚ್ಚು ಸ್ಪರ್ಧೆ, ರೋಗ ಬೇಗ ಹರಡುವುದು. ರಕ್ಷಣೆ ಮತ್ತು ತಂಡದ ಕೆಲಸ ಹೆಚ್ಚು ಸಹಾಯ ಮಾಡಿದಾಗ ಅದು ಲಾಭ.",
  "t6":"ಸಸ್ಯಗಳು ಮತ್ತು ಪ್ರಾಣಿಗಳು ಪರಸ್ಪರ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ: ಹೂಗಳು ಬಣ್ಣ, ವಾಸನೆ, ಮಕರಂದದಿಂದ ಪರಾಗಸ್ಪರ್ಶಕಗಳನ್ನು ಆಕರ್ಷಿಸುತ್ತವೆ; ಹಣ್ಣುಗಳನ್ನು ತಿಂದು ಬೀಜಗಳು ಹಿಕ್ಕೆಯ ಮೂಲಕ ಹರಡುತ್ತವೆ.",
  "t7":"ಹಲವು ವರ್ತನೆಗಳು ಹುಟ್ಟಿನಿಂದ ಬಂದವು (ಜೇಡ ಕಲಿಯದೆ ಬಲೆ ಹೆಣೆಯುತ್ತದೆ); ಕೆಲವು ಕಲಿತವು (ಹಕ್ಕಿಗಳು ಹಾಡು ಕಲಿಯುತ್ತವೆ, ಆನೆಗಳು ಹಿರಿಯರಿಂದ ದಾರಿ ಕಲಿಯುತ್ತವೆ).",
  "c.alarm":"{k} ಕಾವಲಿನಲ್ಲಿ: ಎಚ್ಚರಿಕೆ!","c.none":"ಯಾರೂ ನೋಡುತ್ತಿಲ್ಲ: ಅಪಾಯ!","c.graph":"ಗುಂಪಿನ ಗಾತ್ರದೊಂದಿಗೆ ಸಂಭವನೀಯತೆ","c.size":"ಗುಂಪಿನಲ್ಲಿ ಪ್ರಾಣಿಗಳು (n)","c.spot":"ಗುಂಪು ಅಪಾಯ ಕಾಣುತ್ತದೆ","c.risk":"ಸ್ವಂತ ಅಪಾಯ",
  "c.b.herd":"ಎಚ್ಚರ: ಹಲವು ಕಣ್ಣುಗಳು","c.b.flock":"ಗುಂಪು: ಸಂಖ್ಯೆಯಲ್ಲಿ ಸುರಕ್ಷತೆ","c.b.colony":"ಕೆಲಸ ಹಂಚಿಕೆ","c.b.nest":"ಜೊತೆಯನ್ನು ಸೆಳೆಯುವ ಗೂಡುಗಳು","c.b.peacock":"ಪ್ರಣಯ ಪ್ರದರ್ಶನ","c.b.bees":"ಹೂಗಳತ್ತ ನೃತ್ಯ","c.b.elephant":"ಮರಿಗಳ ಆರೈಕೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಪ್ರಾಣಿಗಳ ಗುಂಪು; ಪ್ರತಿಯೊಂದೂ {p} % ಸಮಯ ಕಾವಲು ಕಾಯುತ್ತದೆ. ಕನಿಷ್ಠ ಒಂದು ಬೇಟೆಗಾರನನ್ನು ಕಾಣುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು, ಒಂದು ಸಿಕ್ಕಿಬಿದ್ದರೆ ಪ್ರತಿಯೊಂದರ ಅಪಾಯ ಎಷ್ಟು?",
  "a1":"{P} % ಬಾರಿ ಕಾಣುತ್ತವೆ; ಪ್ರತಿಯೊಂದಕ್ಕೂ ಅಪಾಯ ಸುಮಾರು {r} %",
  "q2":"ಒಂಟಿ ಮೀರ್‌ಕ್ಯಾಟ್ {p} % ಬಾರಿ ಅಪಾಯ ಕಾಣುತ್ತದೆ. {n} ಮೀರ್‌ಕ್ಯಾಟ್‌ಗಳು ಕಾವಲು ಕಾದರೆ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s2a":"ಯಾರೂ ಕಾಣದ ಸಂಭವನೀಯತೆ: {m}^{n} = {x}","a2":"{P} % (ಒಂಟಿಯಾಗಿ {p} % ಮಾತ್ರ)",
  "q3":"ಒಂದು ಸಿಂಹ {n} ಜೀಬ್ರಾಗಳ ಹಿಂಡಿನಿಂದ ಒಂದನ್ನು ಹಿಡಿಯುತ್ತದೆ. ಒಂದು ನಿರ್ದಿಷ್ಟ ಜೀಬ್ರಾ ಸಿಕ್ಕಿಬೀಳುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s3a":"ಪ್ರತಿ ಜೀಬ್ರಾಗೂ ಸಮಾನ ಅವಕಾಶ: ಅಪಾಯ = 1 ÷ n",
  "q4":"ಈ ವರ್ತನೆ ಮುಖ್ಯವಾಗಿ ಉಳಿವಿಗೆ ಸಹಾಯವೇ ಅಥವಾ ಸಂತಾನೋತ್ಪತ್ತಿಗೆ: {b}?",
  "s4a":"ಕೇಳಿ: ಇದು ಪ್ರಾಣಿಯನ್ನು ಜೀವಂತವಾಗಿಡುತ್ತದೆಯೇ, ಅಥವಾ ಮರಿಗಳನ್ನು ಪಡೆದು ಬೆಳೆಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?",
  "bb.court":"ನವಿಲು ಗರಿ ಬಿಚ್ಚುವುದು","bb.nest":"ಗೀಜಗ ಗೂಡು ಹೆಣೆಯುವುದು","bb.care":"ಕೋಳಿ ಮರಿಗಳನ್ನು ಕಾಯುವುದು","bb.vigil":"ಜಿಂಕೆಗಳು ಸರದಿಯಲ್ಲಿ ಕಾವಲು","bb.flockb":"ಮೈನಾಗಳು ದಟ್ಟ ಗುಂಪಿನಲ್ಲಿ ಹಾರುವುದು","bb.alarm":"ಕೋತಿಯ ಎಚ್ಚರಿಕೆ ಕೂಗು","bb.dance":"ಜೇನುನೊಣದ ನೃತ್ಯ","bb.terr":"ರಾಬಿನ್ ತನ್ನ ಪ್ರದೇಶಕ್ಕಾಗಿ ಹಾಡುವುದು",
  "why.court":"ಜೊತೆಯನ್ನು ಸೆಳೆಯುತ್ತದೆ","why.nest":"ಜೊತೆಯನ್ನು ಸೆಳೆದು ಮೊಟ್ಟೆಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ","why.care":"ಮರಿಗಳು ಬದುಕಲು ಸಹಾಯ","why.vigil":"ಬೇಟೆಗಾರ ಬೇಗ ಕಾಣುತ್ತಾನೆ","why.flockb":"ಒಂದು ಹಕ್ಕಿ ಆರಿಸುವುದು ಬೇಟೆಗಾರನಿಗೆ ಕಷ್ಟ","why.alarm":"ಇತರರು ಕೇಳಿ ಅಡಗುತ್ತವೆ","why.dance":"ಕಾಲೊನಿಗೆ ಆಹಾರ ಸಿಗುತ್ತದೆ","why.terr":"ಮರಿಗಳಿಗೆ ಆಹಾರವಿರುವ ಗೂಡಿನ ಪ್ರದೇಶ ಉಳಿಯುತ್ತದೆ",
  "a4r":"ಸಂತಾನೋತ್ಪತ್ತಿ","a4s":"ಉಳಿವು",
  "q5":"ಒಂದು ಜೇನುನೊಣ ಪ್ರತಿ ಪಯಣದಲ್ಲಿ {f} ಹೂಗಳಿಗೆ ಭೇಟಿ ನೀಡುತ್ತದೆ, ದಿನಕ್ಕೆ {t} ಪಯಣ ಮಾಡುತ್ತದೆ. ಒಂದು ದಿನದಲ್ಲಿ ಎಷ್ಟು ಹೂಗಳಿಗೆ ಪರಾಗಸ್ಪರ್ಶ ಮಾಡಬಹುದು?",
  "s5b":"ಪ್ರತಿ ಭೇಟಿಯಲ್ಲಿ ಪರಾಗ ಹೂವಿನಿಂದ ಹೂವಿಗೆ ಸಾಗಬಹುದು","a5":"{n} ಹೂಗಳು"
 }
},
kw:{
  en:{law:["animal behaviour","animal behavior","group behaviour","group behavior","courtship","parental care","herd","flock","division of labour"],
    bh:["animal behavio","group behavio","courtship","parental care","division of labo","waggle dance","nest building"],
    ex:{herd:["deer herd","herd","vigilance"],flock:["flock","birds fly"],colony:["ant colony","colony"],nest:["weaver","nest building"],peacock:["peacock","courtship"],bees:["bees","waggle","pollination"],elephant:["elephant","calves"]},
    anim:["deer","bird","ant","animal","zebra","elephant","bee","meerkat"],param:{n:["group"],p:["watching"]}},
  es:{law:["comportamiento animal","conducta animal","cortejo","cuidado parental","manada","bandada"],
    bh:["comportamiento animal","conducta animal","cortejo","cuidado parental","manada","bandada"],
    ex:{herd:["ciervo","manada"],flock:["bandada","aves"],colony:["hormiga","colonia"],nest:["tejedor","nido"],peacock:["pavo real","cortejo"],bees:["abeja","danza"],elephant:["elefante"]},
    anim:["ciervo","ave","hormiga","animal","cebra","elefante","abeja"],param:{n:["grupo"],p:["vigilancia"]}},
  hi:{law:["जंतु व्यवहार","समूह व्यवहार","प्रणय","झुंड"],
    bh:["जंतु व्यवहार","समूह व्यवहार","प्रणय"],
    ex:{herd:["हिरण"],flock:["पक्षियों का झुंड","पक्षी"],colony:["चींटी"],nest:["बया","घोंसला"],peacock:["मोर"],bees:["मधुमक्खी"],elephant:["हाथी"]},
    anim:["हिरण","पक्षी","चींटि","जंतु","हाथी"],param:{n:["समूह"],p:["नज़र"]}},
  te:{law:["జంతు ప్రవర్తన","గుంపు ప్రవర్తన","శ్రమ విభజన","మంద"],
    bh:["జంతు ప్రవర్తన","గుంపు ప్రవర్తన","శ్రమ విభజన"],
    ex:{herd:["జింక"],flock:["పక్షుల గుంపు"],colony:["చీమ"],nest:["గిజిగాడు","గూడు"],peacock:["నెమలి"],bees:["తేనెటీగ"],elephant:["ఏనుగు"]},
    anim:["జింక","పక్షు","చీమ","జంతువు","ఏనుగు"],param:{n:["గుంపు"],p:["కాపలా"]}},
  ta:{law:["விலங்கு நடத்தை","கூட்டு நடத்தை","இணை கவர்","வேலைப் பகிர்வு"],
    bh:["விலங்கு நடத்தை","கூட்டு நடத்தை","இணை கவர்"],
    ex:{herd:["மான்"],flock:["பறவைக் கூட்டம்","பறவைகள்"],colony:["எறும்பு"],nest:["தூக்கணாங்குருவி","கூடு"],peacock:["மயில்"],bees:["தேனீ"],elephant:["யானை"]},
    anim:["மான்","பறவை","எறும்பு","விலங்கு","யானை"],param:{n:["கூட்டம்"],p:["கவனி"]}},
  kn:{law:["ಪ್ರಾಣಿ ವರ್ತನೆ","ಗುಂಪು ವರ್ತನೆ","ಪ್ರಣಯ","ಹಿಂಡು"],
    bh:["ಪ್ರಾಣಿ ವರ್ತನೆ","ಗುಂಪು ವರ್ತನೆ","ಪ್ರಣಯ"],
    ex:{herd:["ಜಿಂಕೆ"],flock:["ಹಕ್ಕಿಗಳ ಗುಂಪು"],colony:["ಇರುವೆ"],nest:["ಗೀಜಗ","ಗೂಡು"],peacock:["ನವಿಲು"],bees:["ಜೇನುನೊಣ"],elephant:["ಆನೆ"]},
    anim:["ಜಿಂಕೆ","ಹಕ್ಕಿ","ಇರುವೆ","ಪ್ರಾಣಿ","ಆನೆ"],param:{n:["ಗುಂಪು"],p:["ಕಾವಲು"]}}
}
});
})(window.TB);
