// Classification of Living Things — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='classify', tx=TB.tr(ID);
// each living thing (the drop-down shows its emoji) and its path down the tree: kingdom → sub-group → class
const ORG={'🦠':['bac',['mon']],'🧫':['amo',['pro']],'🍄':['mus',['fun']],'🌿':['fern',['pla','nos']],'🌲':['pine',['pla','seed','gym']],
  '🌻':['sun',['pla','seed','flo']],'🌾':['rice',['pla','seed','flo']],'🦋':['but',['ani','inv']],'🐟':['fish',['ani','ver','fis']],
  '🐸':['frog',['ani','ver','amp']],'🐍':['snake',['ani','ver','rep']],'🐦':['bird',['ani','ver','bir']],'🦇':['bat',['ani','ver','mam']],'🐄':['cow',['ani','ver','mam']]};
const EMO=Object.keys(ORG), BYID={}; EMO.forEach(e=>{ BYID[ORG[e][0]]=e; });
const fix=p=>{ if(!ORG[p.a]) p.a='🦇'; if(!ORG[p.b]) p.b='🐦'; return p; };   // any unknown choice falls back to the bat and the bird
// the tree: node → [x, row, parent]
const N={root:[480,0,null],mon:[60,1,'root'],pro:[165,1,'root'],fun:[270,1,'root'],pla:[400,1,'root'],ani:[710,1,'root'],
  nos:[240,2,'pla'],seed:[350,2,'pla'],inv:[600,2,'ani'],ver:[760,2,'ani'],
  gym:[300,3,'seed'],flo:[400,3,'seed'],fis:[520,3,'ver'],amp:[615,3,'ver'],rep:[710,3,'ver'],bir:[805,3,'ver'],mam:[900,3,'ver']};
const RY=[40,122,204,286];
const nm=e=>tx('o.'+ORG[e][0]), leaf=e=>ORG[e][1][ORG[e][1].length-1];
const pathTxt=e=>ORG[e][1].map(k=>tx('n.'+k)).join(' → ');
function share(a,b){ const A=ORG[a][1], B=ORG[b][1]; let d=0; while(d<A.length&&d<B.length&&A[d]===B[d]) d++; return {d,node:d?A[d-1]:'root'}; }
TB.topic({
id:ID, subj:'bio', ord:38,
hint:[],
// sorting words beat topics that share an animal or plant word (sound: bat, echo in 'helecho'; states: butter in 'butterfly')
route:[{re:'classif|clasific|kingdom|reino|vertebra|taxonom|dichotom|dicot[oó]m', kw:'cl', s:8}],
formula:'kingdom → group → class → … → species',
params:{ a:{l:'p.a',choice:EMO}, b:{l:'p.b',choice:EMO} },
examples:[
  {id:'garden',set:{a:'🌻',b:'🦋'}},
  {id:'zoo',set:{a:'🐍',b:'🐸'}},
  {id:'mushroom',set:{a:'🍄',b:'🌿'}},
  {id:'bat',set:{a:'🦇',b:'🐦'}}
],
calc(p){ fix(p); return share(p.a,p.b); },
vals(p,r,ex){ fix(p); return [[p.a+' '+nm(p.a),pathTxt(p.a)],[p.b+' '+nm(p.b),pathTxt(p.b)],[tx('v.share'),tx('n.'+r.node)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ fix(p); const A=nm(p.a), B=nm(p.b), out=[], art=s=>(/^[aeiou]/i.test(s)?'an ':'a ')+s, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names and groups are filled in with {placeholders}.
  // {aA}/{aB} carry the English "a/an"; the other languages use the plain names {A}/{B}.
  out.push(S('cmp.'+(['garden','zoo','mushroom','bat'].includes(ex.id)?ex.id:'any'),{A,B,aA:art(A),aB:art(B),ea:p.a,eb:p.b}));
  out.push(S('idea'));
  const one=e=>S('line',{N:nm(e)[0].toUpperCase()+nm(e).slice(1),path:pathTxt(e),d:leaf(e)==='fun'?S('dFun'):tx('d.'+leaf(e))});
  out.push(one(p.a)); if(p.a!==p.b) out.push(one(p.b));
  if(p.a===p.b) out.push(S('same'));
  else if(r.d) out.push(S('meet',{g:tx('n.'+r.node),gd:tx('d.'+r.node)}));
  else out.push(S('diff'));
  out.push(S('try',{e:p.b==='🐄'?'🐟':'🐄'}));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2'),tx('g1t3'),tx('g1t4'),tx('g1t5')]); },
_talkG1(p,r,ex){ fix(p); const one=e=>tx('t1',{a:nm(e),path:pathTxt(e),d:tx('d.'+leaf(e))});
  const k=p.a===p.b?'t3.ident':r.d?'t3.same':'t3.diff';
  return [one(p.a),one(p.b),tx(k,{a:nm(p.a),b:nm(p.b),n:tx('n.'+r.node),d:tx('d.'+r.node)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id; sky(c,W,H,id==='bat'?'#0b1030':THEME.sky2,THEME.sky);
  // the setting, top-left corner
  c.save(); c.beginPath(); c.rect(0,0,200,96); c.clip();
  if(id==='garden'){ c.fillStyle='#4caf50'; c.fillRect(0,80,200,16); for(let k=0;k<5;k++){ const x=20+k*38, sw=Math.sin(t*2+k)*3; c.strokeStyle='#2e7d32'; c.lineWidth=3; c.beginPath(); c.moveTo(x,82); c.lineTo(x+sw,56); c.stroke(); c.fillStyle=['#ffca28','#ec407a','#ab47bc'][k%3]; c.beginPath(); c.arc(x+sw,54,7,0,7); c.fill(); }
    c.font='22px '+CF; c.textAlign='center'; c.fillText('🐝',100+Math.cos(t*1.7)*70,32+Math.sin(t*3)*10); }
  else if(id==='zoo'){ c.fillStyle='#8d6e63'; c.fillRect(30,40,8,56); c.fillStyle='#2e7d32'; rr(c,10,12,120,40,6); c.fill(); c.font='24px '+CF; c.textAlign='center'; c.fillText('🦒🐘',70,42); c.fillText('🦜',165,30+Math.sin(t*2)*8); }
  else if(id==='mushroom'){ c.fillStyle='#5d4037'; rr(c,10,66,170,22,10); c.fill(); for(let k=0;k<3;k++){ const x=40+k*50; c.fillStyle='#efebe9'; c.fillRect(x-4,48,8,20); c.fillStyle=k===1?'#d84315':'#a1887f'; c.beginPath(); c.ellipse(x,48,18+Math.sin(t+k)*1.5,10,0,Math.PI,0); c.fill(); } }
  else { c.fillStyle='#fff8e1'; c.beginPath(); c.arc(40,36,18,0,7); c.fill(); c.fillStyle='#0b1030'; c.beginPath(); c.arc(48,30,16,0,7); c.fill(); c.fillStyle='#fff'; for(let k=0;k<7;k++){ c.globalAlpha=0.5+0.5*Math.sin(t*2+k); c.fillRect(80+k*17,12+(k*23)%60,2,2); } c.globalAlpha=1; }
  c.restore();
  // edges, then nodes
  const ON=new Set(), pa=['root',...ORG[p.a][1]], pb=['root',...ORG[p.b][1]], sh=pa.slice(0,r.d+1);
  Object.entries(N).forEach(([k,[x,row,par]])=>{ if(!par) return; const [px,prow]=N[par]; const inA=pa.includes(k), inB=pb.includes(k);
    c.strokeStyle=sh.includes(k)?THEME.gold:inA?THEME.vel:inB?THEME.force:THEME.muted; c.lineWidth=inA||inB?4:1.5; c.globalAlpha=inA||inB?1:0.6;
    c.beginPath(); c.moveTo(px,RY[prow]+13); c.lineTo(x,RY[row]-13); c.stroke(); c.globalAlpha=1; });
  c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle';
  Object.entries(N).forEach(([k,[x,row]])=>{ const inA=pa.includes(k), inB=pb.includes(k), w=k==='root'?150:row===1?100:92, y=RY[row];
    c.fillStyle=THEME.panel; rr(c,x-w/2,y-13,w,26,8); c.fill(); c.lineWidth=sh.includes(k)?3:inA||inB?2.5:1; c.strokeStyle=sh.includes(k)?THEME.gold:inA?THEME.vel:inB?THEME.force:THEME.grid; c.stroke();
    c.fillStyle=inA||inB?THEME.ink:THEME.muted; c.fillText(tx('n.'+k),x,y+1,w-8); });
  c.textBaseline='alphabetic';
  // each living thing slides down its path
  const done=t>=999, ph=done?1:clamp(((t%8)-0.4)/4.5,0,1);
  [[p.a,pa,-18],[p.b,pb,18]].forEach(([e,path,dx])=>{ const pts=path.map(k=>[N[k][0],RY[N[k][1]]]); const L=pts.length-1, f=ph*L, i=Math.min(Math.floor(f),L-1), u=L?f-i:0;
    const x0=L?pts[i][0]+(pts[i+1][0]-pts[i][0])*u:pts[0][0], y0=L?pts[i][1]+(pts[i+1][1]-pts[i][1])*u:pts[0][1];
    c.font='28px '+CF; c.textAlign='center'; c.fillText(e,x0+(p.a===p.b||leaf(p.a)===leaf(p.b)?dx:0),y0+42); });
  // cards
  c.fillStyle=THEME.panel; rr(c,10,364,940,166,14); c.fill();
  label(c,tx('c.share',{n:tx('n.'+r.node)}),480,386,THEME.gold,17);
  [[p.a,20,THEME.vel],[p.b,490,THEME.force]].forEach(([e,x,col])=>{ c.strokeStyle=col; c.lineWidth=2.5; rr(c,x,404,450,116,10); c.stroke();
    c.font='40px '+CF; c.textAlign='center'; c.fillText(e,x+40,466);
    c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 19px '+CF; c.fillText(nm(e),x+78,434,360);
    c.fillStyle=col; c.font='700 14px '+CF; c.fillText(pathTxt(e),x+78,462,362);
    c.fillStyle=THEME.ink; c.font='600 15px '+CF; c.fillText(tx('d.'+leaf(e)),x+78,494,362); });
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const P=[]; {const K=pick(['wh','ro','ma','pu','pe']); P.push({q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)});}{const K=pick(['ma','mu','wh','mz','gr']); P.push({q:tx('g2q',{x:tx('g2i.'+K)}),steps:[tx('g2s1'),tx('g2s2')],ans:tx('g2a.'+K)});}{const K=pick(['ca','fi','ya','fr','cac']); P.push({q:tx('g3q',{x:tx('g3i.'+K)}),steps:[tx('g3s1'),tx('g3s2')],ans:tx('g3a.'+K)});} P.push({q:tx('g4q'),steps:[tx('g4s1'),tx('g4s2')],ans:tx('g4a')}); return P; })()); },
_probG1(p,r,ex){ fix(p);
  const cur={from:true,q:tx('q1',{a:nm(p.a),b:nm(p.b)}),steps:[tx('s1',{o:nm(p.a),path:pathTxt(p.a)}),tx('s1',{o:nm(p.b),path:pathTxt(p.b)})],ans:tx('a1',{n:tx('n.'+r.node)})};
  const e2=pick(['🦠','🧫','🍄','🌿','🌲','🌻','🦋','🐄','🐍']), k2=ORG[e2][1][0];
  const q2={q:tx('q2',{o:nm(e2)}),steps:[tx('s2a',{d:tx('d.'+k2)}),tx('s2b',{k:tx('n.'+k2)})],ans:tx('n.'+k2)};
  const e3=pick(['🐟','🐸','🐍','🐦','🦇','🐄']), l3=leaf(e3);
  const q3={q:tx('q3',{d:tx('d.'+l3)}),steps:[tx('s3a'),tx('s3b',{d:tx('d.'+l3),c:tx('n.'+l3)})],ans:tx('a3',{c:tx('n.'+l3),o:nm(e3)})};
  const pr=pick([['🦇','🐦'],['🍄','🌻'],['🐍','🐸'],['🌲','🌻'],['🦋','🐦'],['🐟','🐸'],['🦠','🧫'],['🐄','🦇']]), s4=share(pr[0],pr[1]);
  const q4={q:tx('q4',{a:nm(pr[0]),b:nm(pr[1])}),steps:[tx('s1',{o:nm(pr[0]),path:pathTxt(pr[0])}),tx('s1',{o:nm(pr[1]),path:pathTxt(pr[1])})],ans:tx('a4',{n:tx('n.'+s4.node),da:tx('d.'+leaf(pr[0])),db:tx('d.'+leaf(pr[1]))})};
  return [cur,q2,q3,q4];
},
// the first two living things named in the prompt (any language) fill the two drop-downs, in the order they are typed
parse(q,nums,setP,x){ const O=x.KW.o||{}, hit=[];
  Object.entries(O).forEach(([id,list])=>{ let at=-1; list.forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(at<0||i<at)) at=i; }); if(at>=0&&BYID[id]) hit.push([at,id]); });
  hit.sort((a,b)=>a[0]-b[0]); const e=hit.map(h=>BYID[h[1]]);
  if(e[0]) setP('a',e[0],tx('p.a')+' = '+e[0]+' '+nm(e[0])); if(e[1]) setP('b',e[1],tx('p.b')+' = '+e[1]+' '+nm(e[1])); },
tests:[
  ["en","classify a sunflower and a butterfly from the school garden","garden",{"a":"🌻","b":"🦋"}],
  ["en","zoo sign: snake and frog, which class? classification","zoo",{"a":"🐍","b":"🐸"}],
  ["en","is a mushroom a plant? kingdom fungi vs fern","mushroom",{"a":"🍄","b":"🌿"}],
  ["en","bat vs bird: which vertebrate class?","bat",{"a":"🦇","b":"🐦"}],
  ["en","classify a cow and a bat","bat",{"a":"🐄","b":"🦇"}],
  ["es","clasificar un murciélago y un ave","bat",{"a":"🦇","b":"🐦"}],
  ["es","reino de los hongos: champiñón y helecho","mushroom",{"a":"🍄","b":"🌿"}],
  ["hi","चमगादड़ और पक्षी का वर्गीकरण","bat",{"a":"🦇","b":"🐦"}],
  ["hi","विद्यालय के बगीचे में सूरजमुखी और तितली का वर्गीकरण","garden",{"a":"🌻","b":"🦋"}],
  ["te","గబ్బిలం, పక్షి వర్గీకరణ","bat",{"a":"🦇","b":"🐦"}],
  ["te","పుట్టగొడుగు మొక్కా? శిలీంధ్రాల రాజ్యం","mushroom",{"a":"🍄","b":"🌿"}],
  ["ta","வௌவால், பறவை வகைப்பாடு","bat",{"a":"🦇","b":"🐦"}],
  ["ta","உயிரியல் பூங்கா அறிவிப்பு: பாம்பு, தவளை வகைப்பாடு","zoo",{"a":"🐍","b":"🐸"}],
  ["kn","ಬಾವಲಿ ಮತ್ತು ಪಕ್ಷಿಯ ವರ್ಗೀಕರಣ","bat",{"a":"🦇","b":"🐦"}],
  ["kn","ಅಣಬೆ ಮತ್ತು ಜರೀಗಿಡ ವರ್ಗೀಕರಣ","mushroom",{"a":"🍄","b":"🌿"}]
],
i18n:{
 en:{
  "sw.cmp.garden":"In the school garden we compare {aA} {ea} and {aB} {eb}. How closely related are they?","sw.cmp.zoo":"At the zoo we compare {aA} {ea} and {aB} {eb}. How closely related are they?","sw.cmp.mushroom":"On a walk in the woods we compare {aA} {ea} and {aB} {eb}. How closely related are they?","sw.cmp.bat":"At dusk we compare {aA} {ea} and {aB} {eb}. How closely related are they?","sw.cmp.any":"Here we compare {aA} {ea} and {aB} {eb}. How closely related are they?","sw.idea":"Scientists sort living things like books on shelves: first into 5 big groups called <b>kingdoms</b>, then into smaller and smaller groups by features such as a backbone, feathers or seeds.","sw.line":"{N}: {path} ({d}).","sw.dFun":"not green (no chlorophyll); absorbs food; spores","sw.same":"Both are the same living thing. Pick two different ones to compare.","sw.meet":"They meet in the group <b>{g}</b> ({gd}). The more groups two living things share, the more <b>closely related</b> they are.","sw.diff":"They are in <b>different kingdoms</b>, so they share only the top group: they are both alive. They are not closely related.","sw.try":"Try it: change living thing 2 to {e} and watch the gold \"Shared group\" label change.",
  "g1t1":"Plants by stem: herbs have soft green stems (wheat, mint), shrubs have many woody branches near the ground (rose, hibiscus), trees have one thick woody trunk (mango, neem); creepers spread on the ground (pumpkin) and climbers hold on to supports (pea, money plant).","g1t2":"Leaves with a net of veins (reticulate venation) usually go with a taproot (mustard, mango); leaves with parallel veins go with fibrous roots (wheat, maize, grass). These are the dicots and the monocots.","g1t3":"Adaptations fit a habitat: a camel has long legs and a fatty hump and loses little water (desert); a fish is streamlined with gills and fins (water); a yak has long thick hair (cold mountains); a cactus stores water and has spines for leaves.","g1t4":"Every species has a two-part scientific name, genus then species, used all over the world: humans are Homo sapiens, the mango is Mangifera indica, the tiger is Panthera tigris.","g1t5":"Groups sit inside bigger groups: kingdom → phylum → class → order → family → genus → species. The lower the group, the more features its members share.","g1q":"Herb, shrub, tree, creeper or climber? {x}","g1i.wh":"wheat","g1i.ro":"rose","g1i.ma":"mango","g1i.pu":"pumpkin","g1i.pe":"pea","g1s1":"Look at the stem: soft and green, or hard and woody?","g1s2":"Woody: one trunk = tree, many low branches = shrub; weak stem: on the ground = creeper, on a support = climber","g1a.wh":"herb","g1a.ro":"shrub","g1a.ma":"tree","g1a.pu":"creeper","g1a.pe":"climber","g2q":"Which venation and which root type? {x}","g2i.ma":"mango","g2i.mu":"mustard","g2i.wh":"wheat","g2i.mz":"maize","g2i.gr":"grass","g2s1":"Net-like veins (reticulate) go with a taproot","g2s2":"Parallel veins go with fibrous roots","g2a.ma":"reticulate venation, taproot","g2a.mu":"reticulate venation, taproot","g2a.wh":"parallel venation, fibrous roots","g2a.mz":"parallel venation, fibrous roots","g2a.gr":"parallel venation, fibrous roots","g3q":"Name the habitat and one adaptation: {x}","g3i.ca":"camel","g3i.fi":"fish","g3i.ya":"yak","g3i.fr":"frog","g3i.cac":"cactus","g3s1":"Ask: where does it live, and what problem does that place give it?","g3s2":"Find the body feature that solves that problem","g3a.ca":"desert: long legs, fat in the hump, very little water lost","g3a.fi":"water: streamlined body, gills, fins","g3a.ya":"cold mountains: long thick hair","g3a.fr":"pond (land and water): webbed feet, breathes through moist skin","g3a.cac":"desert: stores water in a thick stem, spines instead of leaves","g4q":"Put in order from the biggest group to the smallest: genus, kingdom, family, species, class, order, phylum.","g4s1":"Start with the biggest group, the kingdom","g4s2":"Each smaller group shares more features","g4a":"kingdom → phylum → class → order → family → genus → species",
  "name":"Classification of Living Things","short":"5 kingdoms",
  "fsub":"sort by shared features: the more groups two living things share, the closer they are related",
  "idea":"Living things are sorted into 5 kingdoms, then into smaller and smaller groups by features such as a backbone, feathers or seeds.",
  "p.a":"living thing 1","p.b":"living thing 2",
  "ex.garden":"🌻 School garden survey","ex.zoo":"🦒 Zoo signs","ex.mushroom":"🍄 Mushroom vs plant","ex.bat":"🦇 Bat vs bird",
  "o.bac":"bacterium","o.amo":"amoeba","o.mus":"mushroom","o.fern":"fern","o.pine":"pine tree","o.sun":"sunflower","o.rice":"rice plant",
  "o.but":"butterfly","o.fish":"fish","o.frog":"frog","o.snake":"snake","o.bird":"sparrow","o.bat":"bat","o.cow":"cow",
  "n.root":"Living things","n.mon":"Monera","n.pro":"Protista","n.fun":"Fungi","n.pla":"Plants","n.ani":"Animals",
  "n.nos":"no seeds","n.seed":"seed plants","n.inv":"invertebrates","n.ver":"vertebrates","n.gym":"cone plants","n.flo":"flowering",
  "n.fis":"fish","n.amp":"amphibians","n.rep":"reptiles","n.bir":"birds","n.mam":"mammals",
  "d.root":"they are alive: they grow, feed and reproduce","d.mon":"one cell with no nucleus","d.pro":"one cell with a nucleus","d.fun":"no chlorophyll; absorbs food; spores",
  "d.pla":"green; makes its own food","d.ani":"eats food; most can move","d.nos":"no seeds; spreads by spores","d.seed":"grows from seeds",
  "d.inv":"no backbone","d.ver":"has a backbone","d.gym":"seeds in cones, no flowers","d.flo":"flowers; seeds inside fruits",
  "d.fis":"gills, fins and scales","d.amp":"moist skin; lives in water and on land","d.rep":"dry scaly skin; lays eggs on land","d.bir":"feathers and a beak; lays hard eggs","d.mam":"hair or fur; feeds its young on milk",
  "v.share":"smallest shared group",
  "t1":"{a}: {path} ({d}).",
  "t3.same":"{a} and {b} are both in the group {n} ({d}). The more groups they share, the more closely related they are.",
  "t3.diff":"{a} and {b} are in different kingdoms: they share only the top group, {n}.",
  "t3.ident":"Both choices are {a}: pick two different living things to compare.",
  "t4.garden":"In a garden survey, list every living thing you find, then sort them with yes/no questions: a dichotomous key.",
  "t4.zoo":"Zoo signs name the class (reptile, amphibian …) because animals in one class share key features.",
  "t4.mushroom":"A mushroom looks like a plant, but it has no chlorophyll and absorbs food from dead matter: it is a fungus.",
  "t4.bat":"A bat flies like a bird, but it has fur and feeds its young on milk: it is a mammal.",
  "c.share":"Shared group: {n}",
  "q1":"On the board: {a} and {b}. What is the smallest group they both belong to?",
  "s1":"{o}: {path}",
  "a1":"{n}",
  "q2":"In which kingdom does a {o} belong? Give the key feature.",
  "s2a":"Key feature: {d}",
  "s2b":"So it belongs to: {k}",
  "q3":"An animal with a backbone has: {d}. To which class does it belong?",
  "s3a":"A backbone means it is a vertebrate",
  "s3b":"{d} → {c}",
  "a3":"{c} (for example, the {o})",
  "q4":"What is the smallest group that a {a} and a {b} share, and how do they differ?",
  "a4":"{n}; they differ: {da} / {db}"
 },
 es:{
  "sw.cmp.garden":"En el huerto escolar comparamos dos seres vivos: {A} {ea} y {B} {eb}. ¿Qué tan emparentados están?","sw.cmp.zoo":"En el zoológico comparamos dos seres vivos: {A} {ea} y {B} {eb}. ¿Qué tan emparentados están?","sw.cmp.mushroom":"Paseando por el bosque comparamos dos seres vivos: {A} {ea} y {B} {eb}. ¿Qué tan emparentados están?","sw.cmp.bat":"Al atardecer comparamos dos seres vivos: {A} {ea} y {B} {eb}. ¿Qué tan emparentados están?","sw.cmp.any":"Aquí comparamos dos seres vivos: {A} {ea} y {B} {eb}. ¿Qué tan emparentados están?","sw.idea":"Los científicos ordenan los seres vivos como libros en estantes: primero en 5 grandes grupos llamados <b>reinos</b>, y luego en grupos cada vez más pequeños según rasgos como la columna vertebral, las plumas o las semillas.","sw.line":"{N}: {path} ({d}).","sw.dFun":"no es verde (sin clorofila); absorbe el alimento; esporas","sw.same":"Los dos son el mismo ser vivo. Elige dos distintos para compararlos.","sw.meet":"Se encuentran en el grupo <b>{g}</b> ({gd}). Cuantos más grupos comparten dos seres vivos, más <b>emparentados</b> están.","sw.diff":"Están en <b>reinos distintos</b>, así que solo comparten el grupo de arriba: los dos están vivos. No están muy emparentados.","sw.try":"Pruébalo: cambia el ser vivo 2 a {e} y mira cómo cambia la etiqueta dorada \"Grupo común\".",
  "g1t1":"Plantas según el tallo: las hierbas tienen tallo blando y verde (trigo, menta), los arbustos muchas ramas leñosas cerca del suelo (rosal, hibisco), los árboles un tronco leñoso grueso (mango, nim); las rastreras se extienden por el suelo (calabaza) y las trepadoras se sujetan a soportes (guisante, potus).","g1t2":"Las hojas con nervios en red (nervadura reticulada) suelen ir con raíz pivotante (mostaza, mango); las de nervios paralelos, con raíces fasciculadas (trigo, maíz, hierba). Son las dicotiledóneas y las monocotiledóneas.","g1t3":"Las adaptaciones encajan con el hábitat: el camello tiene patas largas, una joroba de grasa y pierde poca agua (desierto); el pez es hidrodinámico, con branquias y aletas (agua); el yak tiene pelo largo y grueso (montañas frías); el cactus guarda agua y tiene espinas en lugar de hojas.","g1t4":"Cada especie tiene un nombre científico de dos partes, género y especie, usado en todo el mundo: los humanos somos Homo sapiens, el mango es Mangifera indica, el tigre es Panthera tigris.","g1t5":"Los grupos están dentro de grupos mayores: reino → filo → clase → orden → familia → género → especie. Cuanto más bajo el grupo, más rasgos comparten sus miembros.","g1q":"¿Hierba, arbusto, árbol, rastrera o trepadora? {x}","g1i.wh":"trigo","g1i.ro":"rosal","g1i.ma":"mango","g1i.pu":"calabaza","g1i.pe":"guisante","g1s1":"Mira el tallo: ¿blando y verde, o duro y leñoso?","g1s2":"Leñoso: un tronco = árbol, muchas ramas bajas = arbusto; tallo débil: por el suelo = rastrera, en un soporte = trepadora","g1a.wh":"hierba","g1a.ro":"arbusto","g1a.ma":"árbol","g1a.pu":"rastrera","g1a.pe":"trepadora","g2q":"¿Qué nervadura y qué tipo de raíz? {x}","g2i.ma":"mango","g2i.mu":"mostaza","g2i.wh":"trigo","g2i.mz":"maíz","g2i.gr":"hierba de césped","g2s1":"Nervios en red (reticulada) van con raíz pivotante","g2s2":"Nervios paralelos van con raíces fasciculadas","g2a.ma":"nervadura reticulada, raíz pivotante","g2a.mu":"nervadura reticulada, raíz pivotante","g2a.wh":"nervadura paralela, raíces fasciculadas","g2a.mz":"nervadura paralela, raíces fasciculadas","g2a.gr":"nervadura paralela, raíces fasciculadas","g3q":"Nombra el hábitat y una adaptación: {x}","g3i.ca":"camello","g3i.fi":"pez","g3i.ya":"yak","g3i.fr":"rana","g3i.cac":"cactus","g3s1":"Pregunta: ¿dónde vive y qué problema le plantea ese lugar?","g3s2":"Busca el rasgo del cuerpo que resuelve ese problema","g3a.ca":"desierto: patas largas, grasa en la joroba, pierde muy poca agua","g3a.fi":"agua: cuerpo hidrodinámico, branquias, aletas","g3a.ya":"montañas frías: pelo largo y grueso","g3a.fr":"estanque (tierra y agua): patas palmeadas, respira por la piel húmeda","g3a.cac":"desierto: guarda agua en un tallo grueso, espinas en vez de hojas","g4q":"Ordena del grupo mayor al menor: género, reino, familia, especie, clase, orden, filo.","g4s1":"Empieza por el grupo mayor, el reino","g4s2":"Cada grupo menor comparte más rasgos","g4a":"reino → filo → clase → orden → familia → género → especie",
  "name":"Clasificación de los seres vivos","short":"5 reinos",
  "fsub":"se agrupa por rasgos comunes: cuantos más grupos comparten dos seres vivos, más emparentados están",
  "idea":"Los seres vivos se ordenan en 5 reinos y luego en grupos cada vez más pequeños según rasgos como la columna vertebral, las plumas o las semillas.",
  "p.a":"ser vivo 1","p.b":"ser vivo 2",
  "ex.garden":"🌻 Censo en el huerto escolar","ex.zoo":"🦒 Carteles del zoológico","ex.mushroom":"🍄 Champiñón frente a planta","ex.bat":"🦇 Murciélago frente a ave",
  "o.bac":"bacteria","o.amo":"ameba","o.mus":"champiñón","o.fern":"helecho","o.pine":"pino","o.sun":"girasol","o.rice":"planta de arroz",
  "o.but":"mariposa","o.fish":"pez","o.frog":"rana","o.snake":"serpiente","o.bird":"gorrión","o.bat":"murciélago","o.cow":"vaca",
  "n.root":"Seres vivos","n.mon":"Móneras","n.pro":"Protistas","n.fun":"Hongos","n.pla":"Plantas","n.ani":"Animales",
  "n.nos":"sin semillas","n.seed":"con semillas","n.inv":"invertebrados","n.ver":"vertebrados","n.gym":"con conos","n.flo":"con flores",
  "n.fis":"peces","n.amp":"anfibios","n.rep":"reptiles","n.bir":"aves","n.mam":"mamíferos",
  "d.root":"están vivos: crecen, se alimentan y se reproducen","d.mon":"una célula sin núcleo","d.pro":"una célula con núcleo","d.fun":"sin clorofila; absorbe el alimento; esporas",
  "d.pla":"verde; fabrica su propio alimento","d.ani":"come alimento; casi todos se mueven","d.nos":"sin semillas; se propaga por esporas","d.seed":"nace de semillas",
  "d.inv":"sin columna vertebral","d.ver":"con columna vertebral","d.gym":"semillas en conos, sin flores","d.flo":"flores; semillas dentro de frutos",
  "d.fis":"branquias, aletas y escamas","d.amp":"piel húmeda; vive en el agua y en tierra","d.rep":"piel seca con escamas; pone huevos en tierra","d.bir":"plumas y pico; pone huevos duros","d.mam":"pelo; alimenta a sus crías con leche",
  "v.share":"grupo común más pequeño",
  "t1":"{a}: {path} ({d}).",
  "t3.same":"{a} y {b} están los dos en el grupo {n} ({d}). Cuantos más grupos comparten, más emparentados están.",
  "t3.diff":"{a} y {b} están en reinos distintos: solo comparten el grupo superior, {n}.",
  "t3.ident":"Las dos opciones son {a}: elige dos seres vivos distintos para comparar.",
  "t4.garden":"En un censo del huerto se anota cada ser vivo y luego se ordena con preguntas de sí o no: una clave dicotómica.",
  "t4.zoo":"Los carteles del zoológico indican la clase (reptil, anfibio …) porque los animales de una clase comparten rasgos clave.",
  "t4.mushroom":"Un champiñón parece una planta, pero no tiene clorofila y absorbe el alimento de materia muerta: es un hongo.",
  "t4.bat":"Un murciélago vuela como un ave, pero tiene pelo y amamanta a sus crías: es un mamífero.",
  "c.share":"Grupo común: {n}",
  "q1":"En la pizarra: {a} y {b}. ¿Cuál es el grupo más pequeño al que pertenecen los dos?",
  "s1":"{o}: {path}",
  "a1":"{n}",
  "q2":"¿A qué reino pertenece un/una {o}? Da el rasgo clave.",
  "s2a":"Rasgo clave: {d}",
  "s2b":"Así que pertenece a: {k}",
  "q3":"Un animal con columna vertebral tiene: {d}. ¿A qué clase pertenece?",
  "s3a":"La columna vertebral indica que es un vertebrado",
  "s3b":"{d} → {c}",
  "a3":"{c} (por ejemplo, {o})",
  "q4":"¿Cuál es el grupo más pequeño que comparten {a} y {b}, y en qué se diferencian?",
  "a4":"{n}; se diferencian: {da} / {db}"
 },
 hi:{
  "sw.cmp.garden":"स्कूल के बगीचे में हम दो जीवों की तुलना करते हैं: {A} {ea} और {B} {eb}। ये आपस में कितने निकट संबंधी हैं?","sw.cmp.zoo":"चिड़ियाघर में हम दो जीवों की तुलना करते हैं: {A} {ea} और {B} {eb}। ये आपस में कितने निकट संबंधी हैं?","sw.cmp.mushroom":"जंगल में घूमते हुए हम दो जीवों की तुलना करते हैं: {A} {ea} और {B} {eb}। ये आपस में कितने निकट संबंधी हैं?","sw.cmp.bat":"शाम के धुँधलके में हम दो जीवों की तुलना करते हैं: {A} {ea} और {B} {eb}। ये आपस में कितने निकट संबंधी हैं?","sw.cmp.any":"यहाँ हम दो जीवों की तुलना करते हैं: {A} {ea} और {B} {eb}। ये आपस में कितने निकट संबंधी हैं?","sw.idea":"वैज्ञानिक जीवों को अलमारी में किताबों की तरह छाँटते हैं: पहले 5 बड़े समूहों में जिन्हें <b>जगत</b> कहते हैं, फिर मेरुदंड, पंख या बीज जैसे लक्षणों के आधार पर छोटे से छोटे समूहों में।","sw.line":"{N}: {path} ({d})।","sw.dFun":"हरा नहीं (पर्णहरित नहीं); भोजन सोखता है; बीजाणु","sw.same":"दोनों एक ही जीव हैं। तुलना के लिए दो अलग जीव चुनिए।","sw.meet":"ये <b>{g}</b> समूह में मिलते हैं ({gd})। दो जीव जितने ज़्यादा समूह साझा करते हैं, वे उतने ही <b>निकट संबंधी</b> होते हैं।","sw.diff":"ये <b>अलग-अलग जगतों</b> में हैं, इसलिए ये केवल सबसे ऊपर का समूह साझा करते हैं: दोनों जीवित हैं। ये निकट संबंधी नहीं हैं।","sw.try":"करके देखिए: सजीव 2 को {e} पर बदलिए और सुनहरे \"साझा समूह\" लेबल को बदलते देखिए।",
  "g1t1":"तने के अनुसार पौधे: शाक का तना नरम और हरा (गेहूँ, पुदीना), झाड़ी में ज़मीन के पास कई कठोर शाखाएँ (गुलाब, गुड़हल), वृक्ष में एक मोटा कठोर तना (आम, नीम); विसर्पी लताएँ ज़मीन पर फैलती हैं (कद्दू) और आरोही लताएँ सहारे पर चढ़ती हैं (मटर, मनी प्लांट)।","g1t2":"जालीदार शिराविन्यास वाली पत्तियों के साथ प्रायः मूसला जड़ होती है (सरसों, आम); समानांतर शिराविन्यास वाली पत्तियों के साथ झकड़ा जड़ें (गेहूँ, मक्का, घास)। ये द्विबीजपत्री और एकबीजपत्री हैं।","g1t3":"अनुकूलन आवास के अनुरूप होते हैं: ऊँट की लंबी टाँगें, वसा वाला कूबड़ और कम पानी का नुकसान (रेगिस्तान); मछली धारारेखित, क्लोम और पंखों वाली (पानी); याक के लंबे घने बाल (ठंडे पहाड़); नागफनी पानी जमा करती है और पत्तियों की जगह काँटे।","g1t4":"हर जाति का दो भागों वाला वैज्ञानिक नाम होता है, पहले वंश फिर जाति, जो पूरे विश्व में चलता है: मनुष्य होमो सेपियंस, आम मैंजीफ़ेरा इंडिका, बाघ पैंथेरा टाइग्रिस।","g1t5":"समूह बड़े समूहों के भीतर होते हैं: जगत → संघ → वर्ग → गण → कुल → वंश → जाति। समूह जितना नीचे, उसके सदस्यों में उतने अधिक समान लक्षण।","g1q":"शाक, झाड़ी, वृक्ष, विसर्पी या आरोही? {x}","g1i.wh":"गेहूँ","g1i.ro":"गुलाब","g1i.ma":"आम","g1i.pu":"कद्दू","g1i.pe":"मटर","g1s1":"तना देखो: नरम और हरा, या कठोर और काष्ठीय?","g1s2":"काष्ठीय: एक तना = वृक्ष, नीचे कई शाखाएँ = झाड़ी; कमज़ोर तना: ज़मीन पर = विसर्पी, सहारे पर = आरोही","g1a.wh":"शाक","g1a.ro":"झाड़ी","g1a.ma":"वृक्ष","g1a.pu":"विसर्पी लता","g1a.pe":"आरोही लता","g2q":"कौन-सा शिराविन्यास और कौन-सी जड़? {x}","g2i.ma":"आम","g2i.mu":"सरसों","g2i.wh":"गेहूँ","g2i.mz":"मक्का","g2i.gr":"घास","g2s1":"जालीदार शिराविन्यास के साथ मूसला जड़","g2s2":"समानांतर शिराविन्यास के साथ झकड़ा जड़ें","g2a.ma":"जालीदार शिराविन्यास, मूसला जड़","g2a.mu":"जालीदार शिराविन्यास, मूसला जड़","g2a.wh":"समानांतर शिराविन्यास, झकड़ा जड़ें","g2a.mz":"समानांतर शिराविन्यास, झकड़ा जड़ें","g2a.gr":"समानांतर शिराविन्यास, झकड़ा जड़ें","g3q":"आवास और एक अनुकूलन बताओ: {x}","g3i.ca":"ऊँट","g3i.fi":"मछली","g3i.ya":"याक","g3i.fr":"मेंढक","g3i.cac":"नागफनी","g3s1":"पूछो: यह कहाँ रहता है, और वह जगह इसे क्या कठिनाई देती है?","g3s2":"वह शारीरिक लक्षण खोजो जो उस कठिनाई का हल है","g3a.ca":"रेगिस्तान: लंबी टाँगें, कूबड़ में वसा, बहुत कम पानी का नुकसान","g3a.fi":"पानी: धारारेखित शरीर, क्लोम, पंख","g3a.ya":"ठंडे पहाड़: लंबे घने बाल","g3a.fr":"तालाब (ज़मीन और पानी): झिल्लीदार पैर, नम त्वचा से श्वसन","g3a.cac":"रेगिस्तान: मोटे तने में पानी, पत्तियों की जगह काँटे","g4q":"सबसे बड़े से सबसे छोटे समूह के क्रम में लगाओ: वंश, जगत, कुल, जाति, वर्ग, गण, संघ।","g4s1":"सबसे बड़े समूह, जगत, से शुरू करो","g4s2":"हर छोटे समूह में अधिक समान लक्षण","g4a":"जगत → संघ → वर्ग → गण → कुल → वंश → जाति",
  "name":"सजीवों का वर्गीकरण","short":"5 जगत",
  "fsub":"समान लक्षणों के आधार पर समूह: दो सजीव जितने अधिक समूह साझा करते हैं, उतने ही निकट संबंधी होते हैं",
  "idea":"सजीवों को 5 जगतों में बाँटा जाता है, फिर मेरुदंड, पंख या बीज जैसे लक्षणों से और छोटे-छोटे समूहों में।",
  "p.a":"सजीव 1","p.b":"सजीव 2",
  "ex.garden":"🌻 विद्यालय के बगीचे का सर्वेक्षण","ex.zoo":"🦒 चिड़ियाघर के बोर्ड","ex.mushroom":"🍄 मशरूम बनाम पौधा","ex.bat":"🦇 चमगादड़ बनाम पक्षी",
  "o.bac":"जीवाणु","o.amo":"अमीबा","o.mus":"मशरूम","o.fern":"फ़र्न","o.pine":"चीड़ का पेड़","o.sun":"सूरजमुखी","o.rice":"धान का पौधा",
  "o.but":"तितली","o.fish":"मछली","o.frog":"मेंढक","o.snake":"साँप","o.bird":"गौरैया","o.bat":"चमगादड़","o.cow":"गाय",
  "n.root":"सजीव","n.mon":"मोनेरा","n.pro":"प्रोटिस्टा","n.fun":"कवक","n.pla":"पादप","n.ani":"जंतु",
  "n.nos":"बीजरहित","n.seed":"बीजीय पादप","n.inv":"अकशेरुकी","n.ver":"कशेरुकी","n.gym":"अनावृतबीजी","n.flo":"पुष्पी पादप",
  "n.fis":"मत्स्य","n.amp":"उभयचर","n.rep":"सरीसृप","n.bir":"पक्षी","n.mam":"स्तनधारी",
  "d.root":"ये जीवित हैं: बढ़ते हैं, भोजन लेते हैं और प्रजनन करते हैं","d.mon":"एक कोशिका, केंद्रक नहीं","d.pro":"एक कोशिका, केंद्रक सहित","d.fun":"पर्णहरित नहीं; भोजन सोखता है; बीजाणु",
  "d.pla":"हरा; अपना भोजन स्वयं बनाता है","d.ani":"भोजन खाता है; अधिकतर चल-फिर सकते हैं","d.nos":"बीज नहीं; बीजाणुओं से फैलता है","d.seed":"बीज से उगता है",
  "d.inv":"मेरुदंड नहीं","d.ver":"मेरुदंड है","d.gym":"शंकु में बीज, फूल नहीं","d.flo":"फूल; बीज फल के अंदर",
  "d.fis":"गलफड़े, पख और शल्क","d.amp":"नम त्वचा; जल और थल दोनों पर","d.rep":"सूखी शल्कयुक्त त्वचा; थल पर अंडे","d.bir":"पंख और चोंच; कठोर अंडे","d.mam":"बाल या फर; बच्चों को दूध पिलाते हैं",
  "v.share":"सबसे छोटा साझा समूह",
  "t1":"{a}: {path} ({d})।",
  "t3.same":"{a} और {b} दोनों {n} समूह में हैं ({d})। जितने अधिक समूह साझा, उतना निकट संबंध।",
  "t3.diff":"{a} और {b} अलग-अलग जगतों में हैं: वे केवल सबसे ऊपर का समूह, {n}, साझा करते हैं।",
  "t3.ident":"दोनों विकल्प {a} हैं: तुलना के लिए दो अलग सजीव चुनें।",
  "t4.garden":"बगीचे के सर्वेक्षण में हर सजीव की सूची बनाएँ, फिर हाँ/नहीं वाले प्रश्नों से उन्हें छाँटें: यह द्विभाजी कुंजी है।",
  "t4.zoo":"चिड़ियाघर के बोर्ड पर वर्ग (सरीसृप, उभयचर …) लिखा होता है, क्योंकि एक वर्ग के जंतुओं के मुख्य लक्षण समान होते हैं।",
  "t4.mushroom":"मशरूम पौधे जैसा दिखता है, पर उसमें पर्णहरित नहीं होता और वह मृत पदार्थों से भोजन सोखता है: वह कवक है।",
  "t4.bat":"चमगादड़ पक्षी की तरह उड़ता है, पर उसके शरीर पर फर है और वह बच्चों को दूध पिलाता है: वह स्तनधारी है।",
  "c.share":"साझा समूह: {n}",
  "q1":"बोर्ड पर: {a} और {b}। वह सबसे छोटा समूह कौन-सा है जिसमें दोनों आते हैं?",
  "s1":"{o}: {path}",
  "a1":"{n}",
  "q2":"{o} किस जगत में आता है? मुख्य लक्षण बताइए।",
  "s2a":"मुख्य लक्षण: {d}",
  "s2b":"इसलिए यह इसमें आता है: {k}",
  "q3":"एक मेरुदंड वाले जंतु में है: {d}। यह किस वर्ग का है?",
  "s3a":"मेरुदंड है, इसलिए यह कशेरुकी है",
  "s3b":"{d} → {c}",
  "a3":"{c} (उदाहरण: {o})",
  "q4":"{a} और {b} का सबसे छोटा साझा समूह कौन-सा है, और वे कैसे अलग हैं?",
  "a4":"{n}; अंतर: {da} / {db}"
 },
 te:{
  "sw.cmp.garden":"బడి తోటలో మనం రెండు జీవులను పోలుస్తాం: {A} {ea}, {B} {eb}. ఇవి ఎంత దగ్గరి బంధువులు?","sw.cmp.zoo":"జంతు ప్రదర్శనశాలలో మనం రెండు జీవులను పోలుస్తాం: {A} {ea}, {B} {eb}. ఇవి ఎంత దగ్గరి బంధువులు?","sw.cmp.mushroom":"అడవిలో నడుస్తూ మనం రెండు జీవులను పోలుస్తాం: {A} {ea}, {B} {eb}. ఇవి ఎంత దగ్గరి బంధువులు?","sw.cmp.bat":"సంధ్యా సమయంలో మనం రెండు జీవులను పోలుస్తాం: {A} {ea}, {B} {eb}. ఇవి ఎంత దగ్గరి బంధువులు?","sw.cmp.any":"ఇక్కడ మనం రెండు జీవులను పోలుస్తాం: {A} {ea}, {B} {eb}. ఇవి ఎంత దగ్గరి బంధువులు?","sw.idea":"శాస్త్రవేత్తలు జీవులను అరలలో పుస్తకాల్లా వర్గీకరిస్తారు: మొదట <b>రాజ్యాలు</b> అనే 5 పెద్ద సమూహాలుగా, తర్వాత వెన్నెముక, ఈకలు, విత్తనాలు వంటి లక్షణాలతో మరింత చిన్న సమూహాలుగా.","sw.line":"{N}: {path} ({d}).","sw.dFun":"ఆకుపచ్చ కాదు (పత్రహరితం లేదు); ఆహారాన్ని పీల్చుకుంటుంది; సిద్ధబీజాలు","sw.same":"రెండూ ఒకే జీవి. పోల్చడానికి రెండు వేర్వేరు జీవులను ఎంచుకోండి.","sw.meet":"ఇవి <b>{g}</b> సమూహంలో కలుస్తాయి ({gd}). రెండు జీవులు ఎన్ని ఎక్కువ సమూహాలను పంచుకుంటే, అవి అంత <b>దగ్గరి బంధువులు</b>.","sw.diff":"ఇవి <b>వేర్వేరు రాజ్యాలలో</b> ఉన్నాయి, కాబట్టి పైనున్న సమూహాన్ని మాత్రమే పంచుకుంటాయి: రెండూ జీవం ఉన్నవి. ఇవి దగ్గరి బంధువులు కావు.","sw.try":"ప్రయత్నించండి: జీవి 2 ను {e} గా మార్చి, బంగారు రంగు \"ఉమ్మడి సమూహం\" గుర్తు మారడం చూడండి.",
  "g1t1":"కాండం ఆధారంగా మొక్కలు: గుల్మాలకు మెత్తని ఆకుపచ్చ కాండం (గోధుమ, పుదీనా), పొదలకు నేల దగ్గర చాలా గట్టి కొమ్మలు (గులాబీ, మందార), వృక్షాలకు ఒక మందమైన గట్టి కాండం (మామిడి, వేప); నేలపై పాకేవి పాకే మొక్కలు (గుమ్మడి), ఆధారంపై ఎక్కేవి ఎగబాకే మొక్కలు (బఠానీ, మనీ ప్లాంట్).","g1t2":"జాలాకార ఈనెల వ్యాపనం ఉన్న ఆకులతో సాధారణంగా తల్లివేరు ఉంటుంది (ఆవాలు, మామిడి); సమాంతర ఈనెల వ్యాపనం ఉన్న ఆకులతో గుబురు వేర్లు (గోధుమ, మొక్కజొన్న, గడ్డి). ఇవి ద్విదళ, ఏకదళ మొక్కలు.","g1t3":"అనుకూలనాలు ఆవాసానికి సరిపోతాయి: ఒంటెకు పొడవైన కాళ్లు, కొవ్వు మూపురం, తక్కువ నీటి నష్టం (ఎడారి); చేప ధారారేఖీయ శరీరం, మొప్పలు, వాజాలు (నీరు); యాక్‌కు పొడవైన దట్టమైన వెంట్రుకలు (చల్లని పర్వతాలు); బ్రహ్మజెముడు నీరు నిల్వ చేసి ఆకులకు బదులు ముళ్లు కలిగి ఉంటుంది.","g1t4":"ప్రతి జాతికి రెండు భాగాల శాస్త్రీయ నామం ఉంటుంది, ముందు ప్రజాతి తర్వాత జాతి, ప్రపంచమంతా వాడతారు: మనిషి హోమో సేపియన్స్, మామిడి మాంజిఫెరా ఇండికా, పులి పాంథెరా టైగ్రిస్.","g1t5":"సమూహాలు పెద్ద సమూహాల్లో ఉంటాయి: రాజ్యం → వర్గం → తరగతి → క్రమం → కుటుంబం → ప్రజాతి → జాతి. సమూహం ఎంత కింద ఉంటే సభ్యుల్లో అన్ని ఎక్కువ సమాన లక్షణాలు.","g1q":"గుల్మమా, పొదా, వృక్షమా, పాకే మొక్కా, ఎగబాకే మొక్కా? {x}","g1i.wh":"గోధుమ","g1i.ro":"గులాబీ","g1i.ma":"మామిడి","g1i.pu":"గుమ్మడి","g1i.pe":"బఠానీ","g1s1":"కాండం చూడండి: మెత్తగా ఆకుపచ్చగానా, గట్టిగా కర్రలాగానా?","g1s2":"గట్టి: ఒక కాండం = వృక్షం, కింద చాలా కొమ్మలు = పొద; బలహీన కాండం: నేలపై = పాకే మొక్క, ఆధారంపై = ఎగబాకే మొక్క","g1a.wh":"గుల్మం","g1a.ro":"పొద","g1a.ma":"వృక్షం","g1a.pu":"పాకే మొక్క","g1a.pe":"ఎగబాకే మొక్క","g2q":"ఏ ఈనెల వ్యాపనం, ఏ వేరు వ్యవస్థ? {x}","g2i.ma":"మామిడి","g2i.mu":"ఆవాలు","g2i.wh":"గోధుమ","g2i.mz":"మొక్కజొన్న","g2i.gr":"గడ్డి","g2s1":"జాలాకార ఈనెలతో తల్లివేరు","g2s2":"సమాంతర ఈనెలతో గుబురు వేర్లు","g2a.ma":"జాలాకార ఈనెలు, తల్లివేరు","g2a.mu":"జాలాకార ఈనెలు, తల్లివేరు","g2a.wh":"సమాంతర ఈనెలు, గుబురు వేర్లు","g2a.mz":"సమాంతర ఈనెలు, గుబురు వేర్లు","g2a.gr":"సమాంతర ఈనెలు, గుబురు వేర్లు","g3q":"ఆవాసం, ఒక అనుకూలనం చెప్పండి: {x}","g3i.ca":"ఒంటె","g3i.fi":"చేప","g3i.ya":"యాక్","g3i.fr":"కప్ప","g3i.cac":"బ్రహ్మజెముడు","g3s1":"అడగండి: ఇది ఎక్కడ నివసిస్తుంది, ఆ చోటు దానికి ఏ సమస్య ఇస్తుంది?","g3s2":"ఆ సమస్యను పరిష్కరించే శరీర లక్షణం కనుగొనండి","g3a.ca":"ఎడారి: పొడవైన కాళ్లు, మూపురంలో కొవ్వు, అతి తక్కువ నీటి నష్టం","g3a.fi":"నీరు: ధారారేఖీయ శరీరం, మొప్పలు, వాజాలు","g3a.ya":"చల్లని పర్వతాలు: పొడవైన దట్టమైన వెంట్రుకలు","g3a.fr":"చెరువు (నేల, నీరు): జాలపాదాలు, తడి చర్మం ద్వారా శ్వాస","g3a.cac":"ఎడారి: మందమైన కాండంలో నీరు, ఆకులకు బదులు ముళ్లు","g4q":"పెద్ద సమూహం నుంచి చిన్నదానికి క్రమంలో అమర్చండి: ప్రజాతి, రాజ్యం, కుటుంబం, జాతి, తరగతి, క్రమం, వర్గం.","g4s1":"అతిపెద్ద సమూహం, రాజ్యంతో మొదలుపెట్టండి","g4s2":"ప్రతి చిన్న సమూహంలో ఎక్కువ సమాన లక్షణాలు","g4a":"రాజ్యం → వర్గం → తరగతి → క్రమం → కుటుంబం → ప్రజాతి → జాతి",
  "name":"జీవుల వర్గీకరణ","short":"5 రాజ్యాలు",
  "fsub":"ఉమ్మడి లక్షణాల ఆధారంగా వర్గీకరణ: రెండు జీవులు ఎన్ని ఎక్కువ సమూహాలు పంచుకుంటే అంత దగ్గరి బంధువులు",
  "idea":"జీవులను 5 రాజ్యాలుగా, తర్వాత వెన్నెముక, ఈకలు, విత్తనాలు వంటి లక్షణాలతో ఇంకా చిన్న సమూహాలుగా విభజిస్తారు.",
  "p.a":"జీవి 1","p.b":"జీవి 2",
  "ex.garden":"🌻 పాఠశాల తోట సర్వే","ex.zoo":"🦒 జంతుప్రదర్శనశాల బోర్డులు","ex.mushroom":"🍄 పుట్టగొడుగు, మొక్క","ex.bat":"🦇 గబ్బిలం, పక్షి",
  "o.bac":"బ్యాక్టీరియా","o.amo":"అమీబా","o.mus":"పుట్టగొడుగు","o.fern":"ఫెర్న్","o.pine":"పైన్ చెట్టు","o.sun":"పొద్దుతిరుగుడు","o.rice":"వరి మొక్క",
  "o.but":"సీతాకోకచిలుక","o.fish":"చేప","o.frog":"కప్ప","o.snake":"పాము","o.bird":"పిచ్చుక","o.bat":"గబ్బిలం","o.cow":"ఆవు",
  "n.root":"జీవులు","n.mon":"మొనెరా","n.pro":"ప్రొటిస్టా","n.fun":"శిలీంధ్రాలు","n.pla":"మొక్కలు","n.ani":"జంతువులు",
  "n.nos":"విత్తనాలు లేనివి","n.seed":"విత్తన మొక్కలు","n.inv":"అకశేరుకాలు","n.ver":"సకశేరుకాలు","n.gym":"వివృతబీజాలు","n.flo":"పుష్పించేవి",
  "n.fis":"చేపలు","n.amp":"ఉభయచరాలు","n.rep":"సరీసృపాలు","n.bir":"పక్షులు","n.mam":"క్షీరదాలు",
  "d.root":"ఇవి జీవం ఉన్నవి: పెరుగుతాయి, ఆహారం తీసుకుంటాయి, ప్రత్యుత్పత్తి చేస్తాయి","d.mon":"ఒకే కణం, కేంద్రకం లేదు","d.pro":"ఒకే కణం, కేంద్రకంతో","d.fun":"పత్రహరితం లేదు; ఆహారాన్ని పీల్చుకుంటుంది; సిద్ధబీజాలు",
  "d.pla":"ఆకుపచ్చ; తన ఆహారం తానే తయారు చేసుకుంటుంది","d.ani":"ఆహారం తింటుంది; చాలావరకు కదలగలవు","d.nos":"విత్తనాలు లేవు; సిద్ధబీజాలతో వ్యాపిస్తుంది","d.seed":"విత్తనం నుండి పెరుగుతుంది",
  "d.inv":"వెన్నెముక లేదు","d.ver":"వెన్నెముక ఉంది","d.gym":"శంకువులలో విత్తనాలు, పువ్వులు లేవు","d.flo":"పువ్వులు; పండ్లలో విత్తనాలు",
  "d.fis":"మొప్పలు, వాజాలు, పొలుసులు","d.amp":"తడి చర్మం; నీటిలో, నేలపై జీవిస్తుంది","d.rep":"పొడి పొలుసుల చర్మం; నేలపై గుడ్లు","d.bir":"ఈకలు, ముక్కు; గట్టి గుడ్లు","d.mam":"వెంట్రుకలు; పిల్లలకు పాలు ఇస్తాయి",
  "v.share":"అతి చిన్న ఉమ్మడి సమూహం",
  "t1":"{a}: {path} ({d}).",
  "t3.same":"{a}, {b} రెండూ {n} సమూహంలో ఉన్నాయి ({d}). ఎక్కువ సమూహాలు పంచుకుంటే అంత దగ్గరి బంధువులు.",
  "t3.diff":"{a}, {b} వేర్వేరు రాజ్యాలలో ఉన్నాయి: అవి పై సమూహం {n} ను మాత్రమే పంచుకుంటాయి.",
  "t3.ident":"రెండు ఎంపికలూ {a}: పోల్చడానికి రెండు వేర్వేరు జీవులను ఎంచుకోండి.",
  "t4.garden":"తోట సర్వేలో కనిపించిన ప్రతి జీవినీ రాసి, అవును/కాదు ప్రశ్నలతో వర్గీకరించండి: ఇదే ద్విశాఖ కీ.",
  "t4.zoo":"ఒక వర్గంలోని జంతువులకు ముఖ్య లక్షణాలు ఒకేలా ఉంటాయి కాబట్టి బోర్డులు వర్గాన్ని (సరీసృపం, ఉభయచరం …) చెబుతాయి.",
  "t4.mushroom":"పుట్టగొడుగు మొక్కలా కనిపిస్తుంది, కానీ పత్రహరితం లేదు, చనిపోయిన పదార్థాల నుండి ఆహారం పీల్చుకుంటుంది: అది శిలీంధ్రం.",
  "t4.bat":"గబ్బిలం పక్షిలా ఎగురుతుంది, కానీ దానికి బొచ్చు ఉంది, పిల్లలకు పాలు ఇస్తుంది: అది క్షీరదం.",
  "c.share":"ఉమ్మడి సమూహం: {n}",
  "q1":"బోర్డుపై: {a}, {b}. రెండూ చెందిన అతి చిన్న సమూహం ఏది?",
  "s1":"{o}: {path}",
  "a1":"{n}",
  "q2":"{o} ఏ రాజ్యానికి చెందుతుంది? ముఖ్య లక్షణం చెప్పండి.",
  "s2a":"ముఖ్య లక్షణం: {d}",
  "s2b":"కాబట్టి ఇది చెందేది: {k}",
  "q3":"వెన్నెముక ఉన్న ఒక జంతువుకు ఇవి ఉన్నాయి: {d}. అది ఏ వర్గానికి చెందుతుంది?",
  "s3a":"వెన్నెముక ఉంది కాబట్టి ఇది సకశేరుకం",
  "s3b":"{d} → {c}",
  "a3":"{c} (ఉదాహరణ: {o})",
  "q4":"{a}, {b} పంచుకునే అతి చిన్న సమూహం ఏది, అవి ఎలా వేరుగా ఉంటాయి?",
  "a4":"{n}; తేడా: {da} / {db}"
 },
 ta:{
  "sw.cmp.garden":"பள்ளித் தோட்டத்தில் இரண்டு உயிரினங்களை ஒப்பிடுகிறோம்: {A} {ea}, {B} {eb}. இவை எவ்வளவு நெருங்கிய உறவுடையவை?","sw.cmp.zoo":"விலங்குக் காட்சிசாலையில் இரண்டு உயிரினங்களை ஒப்பிடுகிறோம்: {A} {ea}, {B} {eb}. இவை எவ்வளவு நெருங்கிய உறவுடையவை?","sw.cmp.mushroom":"காட்டில் நடக்கும்போது இரண்டு உயிரினங்களை ஒப்பிடுகிறோம்: {A} {ea}, {B} {eb}. இவை எவ்வளவு நெருங்கிய உறவுடையவை?","sw.cmp.bat":"அந்தி நேரத்தில் இரண்டு உயிரினங்களை ஒப்பிடுகிறோம்: {A} {ea}, {B} {eb}. இவை எவ்வளவு நெருங்கிய உறவுடையவை?","sw.cmp.any":"இங்கே இரண்டு உயிரினங்களை ஒப்பிடுகிறோம்: {A} {ea}, {B} {eb}. இவை எவ்வளவு நெருங்கிய உறவுடையவை?","sw.idea":"அறிவியலாளர்கள் உயிரினங்களை அலமாரியில் புத்தகங்களைப் போல வகைப்படுத்துகிறார்கள்: முதலில் <b>உலகங்கள்</b> எனப்படும் 5 பெரிய குழுக்களாக, பிறகு முதுகெலும்பு, இறகுகள், விதைகள் போன்ற பண்புகளால் இன்னும் சிறிய குழுக்களாக.","sw.line":"{N}: {path} ({d}).","sw.dFun":"பச்சை அல்ல (பச்சையம் இல்லை); உணவை உறிஞ்சும்; வித்துகள்","sw.same":"இரண்டும் ஒரே உயிரினம். ஒப்பிட இரண்டு வெவ்வேறு உயிரினங்களைத் தேர்ந்தெடுங்கள்.","sw.meet":"இவை சந்திக்கும் குழு: <b>{g}</b> ({gd}). இரண்டு உயிரினங்கள் எவ்வளவு அதிகக் குழுக்களைப் பகிர்கின்றனவோ, அவ்வளவு <b>நெருங்கிய உறவுடையவை</b>.","sw.diff":"இவை <b>வெவ்வேறு உலகங்களில்</b> உள்ளன, எனவே மேல் குழுவை மட்டுமே பகிர்கின்றன: இரண்டும் உயிருள்ளவை. இவை நெருங்கிய உறவுடையவை அல்ல.","sw.try":"முயன்று பாருங்கள்: உயிரினம் 2 ஐ {e} என மாற்றி, தங்க நிற \"பொதுக் குழு\" குறி மாறுவதைப் பாருங்கள்.",
  "g1t1":"தண்டின் அடிப்படையில் தாவரங்கள்: சிறுசெடிகளுக்கு மென்மையான பச்சைத் தண்டு (கோதுமை, புதினா), புதர்களுக்குத் தரையருகே பல கடினக் கிளைகள் (ரோஜா, செம்பருத்தி), மரங்களுக்கு ஒரு தடித்த கடினத் தண்டு (மா, வேம்பு); படர்கொடிகள் தரையில் படரும் (பூசணி), ஏறுகொடிகள் பற்றுக்கோட்டில் ஏறும் (பட்டாணி, மணி பிளாண்ட்).","g1t2":"வலைப்பின்னல் நரம்பமைப்பு உள்ள இலைகளுடன் பொதுவாக ஆணிவேர் இருக்கும் (கடுகு, மா); இணை நரம்பமைப்பு உள்ள இலைகளுடன் சல்லிவேர்கள் (கோதுமை, மக்காச்சோளம், புல்). இவை இருவித்திலை, ஒருவித்திலைத் தாவரங்கள்.","g1t3":"தகவமைப்புகள் வாழிடத்துக்குப் பொருந்துகின்றன: ஒட்டகத்துக்கு நீண்ட கால்கள், கொழுப்புத் திமில், குறைந்த நீர் இழப்பு (பாலைவனம்); மீனுக்கு நீரோட்ட உடல், செவுள்கள், துடுப்புகள் (நீர்); யாக்குக்கு நீண்ட அடர்ந்த முடி (குளிர் மலைகள்); சப்பாத்திக்கள்ளி நீரைச் சேமித்து இலைகளுக்குப் பதில் முட்கள் கொண்டது.","g1t4":"ஒவ்வொரு சிற்றினத்துக்கும் இரு பகுதி அறிவியல் பெயர் உண்டு, முதலில் பேரினம் பின் சிற்றினம், உலகம் முழுவதும் பயன்படுகிறது: மனிதர் ஹோமோ சேப்பியன்ஸ், மாமரம் மாஞ்சிஃபெரா இண்டிகா, புலி பாந்தெரா டைக்ரிஸ்.","g1t5":"குழுக்கள் பெரிய குழுக்களுக்குள் உள்ளன: உலகம் → தொகுதி → வகுப்பு → வரிசை → குடும்பம் → பேரினம் → சிற்றினம். குழு கீழே செல்லச் செல்ல உறுப்பினர்களுக்குப் பொதுப் பண்புகள் அதிகம்.","g1q":"சிறுசெடியா, புதரா, மரமா, படர்கொடியா, ஏறுகொடியா? {x}","g1i.wh":"கோதுமை","g1i.ro":"ரோஜா","g1i.ma":"மா","g1i.pu":"பூசணி","g1i.pe":"பட்டாணி","g1s1":"தண்டைப் பாருங்கள்: மென்மையாகப் பச்சையாகவா, கடினமாக மரம்போலவா?","g1s2":"கடினம்: ஒரே அடிமரம் = மரம், கீழே பல கிளைகள் = புதர்; வலுவற்ற தண்டு: தரையில் = படர்கொடி, பற்றுக்கோட்டில் = ஏறுகொடி","g1a.wh":"சிறுசெடி","g1a.ro":"புதர்","g1a.ma":"மரம்","g1a.pu":"படர்கொடி","g1a.pe":"ஏறுகொடி","g2q":"எந்த நரம்பமைப்பு, எந்த வேர் வகை? {x}","g2i.ma":"மா","g2i.mu":"கடுகு","g2i.wh":"கோதுமை","g2i.mz":"மக்காச்சோளம்","g2i.gr":"புல்","g2s1":"வலைப்பின்னல் நரம்பமைப்புடன் ஆணிவேர்","g2s2":"இணை நரம்பமைப்புடன் சல்லிவேர்கள்","g2a.ma":"வலைப்பின்னல் நரம்பமைப்பு, ஆணிவேர்","g2a.mu":"வலைப்பின்னல் நரம்பமைப்பு, ஆணிவேர்","g2a.wh":"இணை நரம்பமைப்பு, சல்லிவேர்கள்","g2a.mz":"இணை நரம்பமைப்பு, சல்லிவேர்கள்","g2a.gr":"இணை நரம்பமைப்பு, சல்லிவேர்கள்","g3q":"வாழிடத்தையும் ஒரு தகவமைப்பையும் சொல்லுங்கள்: {x}","g3i.ca":"ஒட்டகம்","g3i.fi":"மீன்","g3i.ya":"யாக்","g3i.fr":"தவளை","g3i.cac":"சப்பாத்திக்கள்ளி","g3s1":"கேளுங்கள்: இது எங்கே வாழ்கிறது, அந்த இடம் என்ன சிக்கல் தருகிறது?","g3s2":"அந்தச் சிக்கலைத் தீர்க்கும் உடல் பண்பைக் கண்டுபிடியுங்கள்","g3a.ca":"பாலைவனம்: நீண்ட கால்கள், திமிலில் கொழுப்பு, மிகக் குறைந்த நீர் இழப்பு","g3a.fi":"நீர்: நீரோட்ட உடல், செவுள்கள், துடுப்புகள்","g3a.ya":"குளிர் மலைகள்: நீண்ட அடர்ந்த முடி","g3a.fr":"குளம் (நிலம், நீர்): சவ்வுக் கால்கள், ஈரத் தோல் வழிச் சுவாசம்","g3a.cac":"பாலைவனம்: தடித்த தண்டில் நீர், இலைகளுக்குப் பதில் முட்கள்","g4q":"பெரிய குழுவிலிருந்து சிறியதுக்கு வரிசைப்படுத்துங்கள்: பேரினம், உலகம், குடும்பம், சிற்றினம், வகுப்பு, வரிசை, தொகுதி.","g4s1":"மிகப் பெரிய குழுவான உலகத்திலிருந்து தொடங்குங்கள்","g4s2":"ஒவ்வொரு சிறிய குழுவுக்கும் பொதுப் பண்புகள் அதிகம்","g4a":"உலகம் → தொகுதி → வகுப்பு → வரிசை → குடும்பம் → பேரினம் → சிற்றினம்",
  "name":"உயிரினங்களின் வகைப்பாடு","short":"5 உலகங்கள்",
  "fsub":"பொதுப் பண்புகளின்படி வகைப்படுத்தல்: இரண்டு உயிரினங்கள் அதிகக் குழுக்களைப் பகிர்ந்தால் அவை நெருங்கிய தொடர்புடையவை",
  "idea":"உயிரினங்கள் 5 உலகங்களாகவும், பின்னர் முதுகெலும்பு, இறகுகள், விதைகள் போன்ற பண்புகளால் மேலும் சிறிய குழுக்களாகவும் பிரிக்கப்படுகின்றன.",
  "p.a":"உயிரினம் 1","p.b":"உயிரினம் 2",
  "ex.garden":"🌻 பள்ளித் தோட்டக் கணக்கெடுப்பு","ex.zoo":"🦒 உயிரியல் பூங்கா அறிவிப்புகள்","ex.mushroom":"🍄 காளானும் தாவரமும்","ex.bat":"🦇 வௌவாலும் பறவையும்",
  "o.bac":"பாக்டீரியா","o.amo":"அமீபா","o.mus":"காளான்","o.fern":"பெரணி","o.pine":"பைன் மரம்","o.sun":"சூரியகாந்தி","o.rice":"நெற்பயிர்",
  "o.but":"பட்டாம்பூச்சி","o.fish":"மீன்","o.frog":"தவளை","o.snake":"பாம்பு","o.bird":"சிட்டுக்குருவி","o.bat":"வௌவால்","o.cow":"பசு",
  "n.root":"உயிரினங்கள்","n.mon":"மொனிரா","n.pro":"புரோட்டிஸ்டா","n.fun":"பூஞ்சைகள்","n.pla":"தாவரங்கள்","n.ani":"விலங்குகள்",
  "n.nos":"விதையற்றவை","n.seed":"விதைத் தாவரங்கள்","n.inv":"முதுகெலும்பற்றவை","n.ver":"முதுகெலும்புள்ளவை","n.gym":"திறந்த விதையுடையவை","n.flo":"பூக்கும் தாவரங்கள்",
  "n.fis":"மீன்கள்","n.amp":"இருவாழ்விகள்","n.rep":"ஊர்வன","n.bir":"பறவைகள்","n.mam":"பாலூட்டிகள்",
  "d.root":"இவை உயிருள்ளவை: வளர்கின்றன, உணவு உண்கின்றன, இனப்பெருக்கம் செய்கின்றன","d.mon":"ஒரே செல், உட்கரு இல்லை","d.pro":"ஒரே செல், உட்கருவுடன்","d.fun":"பச்சையம் இல்லை; உணவை உறிஞ்சும்; வித்துகள்",
  "d.pla":"பச்சை; தன் உணவைத் தானே தயாரிக்கும்","d.ani":"உணவை உண்ணும்; பெரும்பாலானவை நகரும்","d.nos":"விதை இல்லை; வித்துகள் மூலம் பரவும்","d.seed":"விதையிலிருந்து வளரும்",
  "d.inv":"முதுகெலும்பு இல்லை","d.ver":"முதுகெலும்பு உண்டு","d.gym":"கூம்புகளில் விதைகள், பூக்கள் இல்லை","d.flo":"பூக்கள்; பழத்தினுள் விதைகள்",
  "d.fis":"செவுள்கள், துடுப்புகள், செதில்கள்","d.amp":"ஈரத் தோல்; நீரிலும் நிலத்திலும் வாழும்","d.rep":"உலர்ந்த செதில் தோல்; நிலத்தில் முட்டை","d.bir":"இறகுகள், அலகு; கடின ஓட்டு முட்டை","d.mam":"உரோமம்; குட்டிகளுக்குப் பாலூட்டும்",
  "v.share":"மிகச் சிறிய பொதுக் குழு",
  "t1":"{a}: {path} ({d}).",
  "t3.same":"{a}, {b} இரண்டும் {n} குழுவில் உள்ளன ({d}). அதிகக் குழுக்களைப் பகிர்ந்தால் நெருங்கிய தொடர்பு.",
  "t3.diff":"{a}, {b} வெவ்வேறு உலகங்களில் உள்ளன: மேல் குழுவான {n} ஐ மட்டுமே பகிர்கின்றன.",
  "t3.ident":"இரண்டு தேர்வுகளும் {a}: ஒப்பிட இரண்டு வெவ்வேறு உயிரினங்களைத் தேர்ந்தெடுக்கவும்.",
  "t4.garden":"தோட்டக் கணக்கெடுப்பில் காணும் ஒவ்வொரு உயிரினத்தையும் பட்டியலிட்டு, ஆம்/இல்லை கேள்விகளால் வகைப்படுத்தவும்: இது இருகிளை வகைப்பாட்டுத் திறவுகோல்.",
  "t4.zoo":"ஒரே வகுப்பு விலங்குகளுக்கு முக்கியப் பண்புகள் பொதுவானவை; அதனால் அறிவிப்புகள் வகுப்பைக் (ஊர்வன, இருவாழ்வி …) குறிப்பிடுகின்றன.",
  "t4.mushroom":"காளான் தாவரம் போலத் தோன்றினாலும் அதில் பச்சையம் இல்லை; இறந்த பொருள்களிலிருந்து உணவை உறிஞ்சுகிறது: அது பூஞ்சை.",
  "t4.bat":"வௌவால் பறவை போலப் பறக்கிறது, ஆனால் அதற்கு உரோமம் உண்டு, குட்டிகளுக்குப் பாலூட்டுகிறது: அது பாலூட்டி.",
  "c.share":"பொதுக் குழு: {n}",
  "q1":"பலகையில்: {a}, {b}. இரண்டும் சேரும் மிகச் சிறிய குழு எது?",
  "s1":"{o}: {path}",
  "a1":"{n}",
  "q2":"{o} எந்த உலகத்தைச் சேர்ந்தது? முக்கியப் பண்பைக் கூறுக.",
  "s2a":"முக்கியப் பண்பு: {d}",
  "s2b":"எனவே இது சேருவது: {k}",
  "q3":"முதுகெலும்புள்ள ஒரு விலங்குக்கு உள்ளவை: {d}. இது எந்த வகுப்பைச் சேர்ந்தது?",
  "s3a":"முதுகெலும்பு உள்ளதால் இது முதுகெலும்புள்ளது",
  "s3b":"{d} → {c}",
  "a3":"{c} (உதாரணம்: {o})",
  "q4":"{a}, {b} பகிரும் மிகச் சிறிய குழு எது, அவை எப்படி வேறுபடுகின்றன?",
  "a4":"{n}; வேறுபாடு: {da} / {db}"
 },
 kn:{
  "sw.cmp.garden":"ಶಾಲಾ ತೋಟದಲ್ಲಿ ನಾವು ಎರಡು ಜೀವಿಗಳನ್ನು ಹೋಲಿಸುತ್ತೇವೆ: {A} {ea}, {B} {eb}. ಇವು ಎಷ್ಟು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು?","sw.cmp.zoo":"ಮೃಗಾಲಯದಲ್ಲಿ ನಾವು ಎರಡು ಜೀವಿಗಳನ್ನು ಹೋಲಿಸುತ್ತೇವೆ: {A} {ea}, {B} {eb}. ಇವು ಎಷ್ಟು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು?","sw.cmp.mushroom":"ಕಾಡಿನಲ್ಲಿ ನಡೆಯುವಾಗ ನಾವು ಎರಡು ಜೀವಿಗಳನ್ನು ಹೋಲಿಸುತ್ತೇವೆ: {A} {ea}, {B} {eb}. ಇವು ಎಷ್ಟು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು?","sw.cmp.bat":"ಮುಸ್ಸಂಜೆಯಲ್ಲಿ ನಾವು ಎರಡು ಜೀವಿಗಳನ್ನು ಹೋಲಿಸುತ್ತೇವೆ: {A} {ea}, {B} {eb}. ಇವು ಎಷ್ಟು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು?","sw.cmp.any":"ಇಲ್ಲಿ ನಾವು ಎರಡು ಜೀವಿಗಳನ್ನು ಹೋಲಿಸುತ್ತೇವೆ: {A} {ea}, {B} {eb}. ಇವು ಎಷ್ಟು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು?","sw.idea":"ವಿಜ್ಞಾನಿಗಳು ಜೀವಿಗಳನ್ನು ಕಪಾಟಿನಲ್ಲಿ ಪುಸ್ತಕಗಳಂತೆ ವಿಂಗಡಿಸುತ್ತಾರೆ: ಮೊದಲು <b>ಸಾಮ್ರಾಜ್ಯಗಳು</b> ಎಂಬ 5 ದೊಡ್ಡ ಗುಂಪುಗಳಾಗಿ, ನಂತರ ಬೆನ್ನೆಲುಬು, ಗರಿಗಳು, ಬೀಜಗಳಂತಹ ಲಕ್ಷಣಗಳಿಂದ ಇನ್ನೂ ಚಿಕ್ಕ ಗುಂಪುಗಳಾಗಿ.","sw.line":"{N}: {path} ({d}).","sw.dFun":"ಹಸಿರಲ್ಲ (ಪತ್ರಹರಿತ್ತು ಇಲ್ಲ); ಆಹಾರ ಹೀರುತ್ತದೆ; ಬೀಜಕಗಳು","sw.same":"ಎರಡೂ ಒಂದೇ ಜೀವಿ. ಹೋಲಿಸಲು ಎರಡು ಬೇರೆ ಜೀವಿಗಳನ್ನು ಆರಿಸಿ.","sw.meet":"ಇವು ಸೇರುವ ಗುಂಪು: <b>{g}</b> ({gd}). ಎರಡು ಜೀವಿಗಳು ಎಷ್ಟು ಹೆಚ್ಚು ಗುಂಪುಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆಯೋ, ಅಷ್ಟು <b>ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು</b>.","sw.diff":"ಇವು <b>ಬೇರೆ ಬೇರೆ ಸಾಮ್ರಾಜ್ಯಗಳಲ್ಲಿ</b> ಇವೆ, ಆದ್ದರಿಂದ ಮೇಲಿನ ಗುಂಪನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: ಎರಡೂ ಜೀವಂತ. ಇವು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಜೀವಿ 2 ಅನ್ನು {e} ಗೆ ಬದಲಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ \"ಹಂಚಿದ ಗುಂಪು\" ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಕಾಂಡದ ಆಧಾರದಲ್ಲಿ ಸಸ್ಯಗಳು: ಓಷಧಿಗಳಿಗೆ ಮೃದು ಹಸಿರು ಕಾಂಡ (ಗೋಧಿ, ಪುದೀನ), ಪೊದೆಗಳಿಗೆ ನೆಲದ ಬಳಿ ಹಲವು ಗಟ್ಟಿ ಕೊಂಬೆಗಳು (ಗುಲಾಬಿ, ದಾಸವಾಳ), ಮರಗಳಿಗೆ ಒಂದು ದಪ್ಪ ಗಟ್ಟಿ ಕಾಂಡ (ಮಾವು, ಬೇವು); ನೆಲದ ಮೇಲೆ ಹರಡುವವು ತೆವಳುಬಳ್ಳಿಗಳು (ಕುಂಬಳ), ಆಸರೆಗೆ ಹಬ್ಬುವವು ಆರೋಹಿ ಬಳ್ಳಿಗಳು (ಬಟಾಣಿ, ಮನಿ ಪ್ಲಾಂಟ್).","g1t2":"ಜಾಲಾಕಾರ ನಾಳವಿನ್ಯಾಸದ ಎಲೆಗಳೊಂದಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ತಾಯಿಬೇರು (ಸಾಸಿವೆ, ಮಾವು); ಸಮಾಂತರ ನಾಳವಿನ್ಯಾಸದ ಎಲೆಗಳೊಂದಿಗೆ ತಂತುಬೇರುಗಳು (ಗೋಧಿ, ಮೆಕ್ಕೆಜೋಳ, ಹುಲ್ಲು). ಇವು ದ್ವಿದಳ ಮತ್ತು ಏಕದಳ ಸಸ್ಯಗಳು.","g1t3":"ಹೊಂದಾಣಿಕೆಗಳು ಆವಾಸಕ್ಕೆ ಸರಿಹೊಂದುತ್ತವೆ: ಒಂಟೆಗೆ ಉದ್ದ ಕಾಲು, ಕೊಬ್ಬಿನ ಡುಬ್ಬ, ಕಡಿಮೆ ನೀರಿನ ನಷ್ಟ (ಮರುಭೂಮಿ); ಮೀನಿಗೆ ಸುವ್ಯವಸ್ಥಿತ ದೇಹ, ಕಿವಿರು, ಈಜುರೆಕ್ಕೆ (ನೀರು); ಯಾಕ್‌ಗೆ ಉದ್ದ ದಟ್ಟ ಕೂದಲು (ಚಳಿ ಪರ್ವತ); ಪಾಪಾಸುಕಳ್ಳಿ ನೀರು ಸಂಗ್ರಹಿಸಿ ಎಲೆಯ ಬದಲು ಮುಳ್ಳು ಹೊಂದಿದೆ.","g1t4":"ಪ್ರತಿ ಪ್ರಭೇದಕ್ಕೆ ಎರಡು ಭಾಗದ ವೈಜ್ಞಾನಿಕ ಹೆಸರಿದೆ, ಮೊದಲು ಕುಲ ನಂತರ ಪ್ರಭೇದ, ವಿಶ್ವದೆಲ್ಲೆಡೆ ಬಳಕೆ: ಮನುಷ್ಯ ಹೋಮೋ ಸೇಪಿಯನ್ಸ್, ಮಾವು ಮ್ಯಾಂಜಿಫೆರಾ ಇಂಡಿಕಾ, ಹುಲಿ ಪ್ಯಾಂಥೆರಾ ಟೈಗ್ರಿಸ್.","g1t5":"ಗುಂಪುಗಳು ದೊಡ್ಡ ಗುಂಪುಗಳೊಳಗಿವೆ: ಸಾಮ್ರಾಜ್ಯ → ವಂಶ → ವರ್ಗ → ಗಣ → ಕುಟುಂಬ → ಕುಲ → ಪ್ರಭೇದ. ಗುಂಪು ಕೆಳಗಿದ್ದಷ್ಟೂ ಸದಸ್ಯರಲ್ಲಿ ಹೆಚ್ಚು ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು.","g1q":"ಓಷಧಿಯೇ, ಪೊದೆಯೇ, ಮರವೇ, ತೆವಳುಬಳ್ಳಿಯೇ, ಆರೋಹಿ ಬಳ್ಳಿಯೇ? {x}","g1i.wh":"ಗೋಧಿ","g1i.ro":"ಗುಲಾಬಿ","g1i.ma":"ಮಾವು","g1i.pu":"ಕುಂಬಳ","g1i.pe":"ಬಟಾಣಿ","g1s1":"ಕಾಂಡ ನೋಡಿ: ಮೃದು ಹಸಿರೇ, ಗಟ್ಟಿ ಮರದಂತೆಯೇ?","g1s2":"ಗಟ್ಟಿ: ಒಂದು ಕಾಂಡ = ಮರ, ಕೆಳಗೆ ಹಲವು ಕೊಂಬೆ = ಪೊದೆ; ದುರ್ಬಲ ಕಾಂಡ: ನೆಲದ ಮೇಲೆ = ತೆವಳುಬಳ್ಳಿ, ಆಸರೆಯ ಮೇಲೆ = ಆರೋಹಿ","g1a.wh":"ಓಷಧಿ","g1a.ro":"ಪೊದೆ","g1a.ma":"ಮರ","g1a.pu":"ತೆವಳುಬಳ್ಳಿ","g1a.pe":"ಆರೋಹಿ ಬಳ್ಳಿ","g2q":"ಯಾವ ನಾಳವಿನ್ಯಾಸ, ಯಾವ ಬೇರು? {x}","g2i.ma":"ಮಾವು","g2i.mu":"ಸಾಸಿವೆ","g2i.wh":"ಗೋಧಿ","g2i.mz":"ಮೆಕ್ಕೆಜೋಳ","g2i.gr":"ಹುಲ್ಲು","g2s1":"ಜಾಲಾಕಾರ ನಾಳವಿನ್ಯಾಸದೊಂದಿಗೆ ತಾಯಿಬೇರು","g2s2":"ಸಮಾಂತರ ನಾಳವಿನ್ಯಾಸದೊಂದಿಗೆ ತಂತುಬೇರುಗಳು","g2a.ma":"ಜಾಲಾಕಾರ ನಾಳವಿನ್ಯಾಸ, ತಾಯಿಬೇರು","g2a.mu":"ಜಾಲಾಕಾರ ನಾಳವಿನ್ಯಾಸ, ತಾಯಿಬೇರು","g2a.wh":"ಸಮಾಂತರ ನಾಳವಿನ್ಯಾಸ, ತಂತುಬೇರು","g2a.mz":"ಸಮಾಂತರ ನಾಳವಿನ್ಯಾಸ, ತಂತುಬೇರು","g2a.gr":"ಸಮಾಂತರ ನಾಳವಿನ್ಯಾಸ, ತಂತುಬೇರು","g3q":"ಆವಾಸ ಮತ್ತು ಒಂದು ಹೊಂದಾಣಿಕೆ ಹೇಳಿ: {x}","g3i.ca":"ಒಂಟೆ","g3i.fi":"ಮೀನು","g3i.ya":"ಯಾಕ್","g3i.fr":"ಕಪ್ಪೆ","g3i.cac":"ಪಾಪಾಸುಕಳ್ಳಿ","g3s1":"ಕೇಳಿ: ಇದು ಎಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ, ಆ ಸ್ಥಳ ಅದಕ್ಕೆ ಯಾವ ಸಮಸ್ಯೆ ಕೊಡುತ್ತದೆ?","g3s2":"ಆ ಸಮಸ್ಯೆ ಪರಿಹರಿಸುವ ದೇಹದ ಲಕ್ಷಣ ಹುಡುಕಿ","g3a.ca":"ಮರುಭೂಮಿ: ಉದ್ದ ಕಾಲು, ಡುಬ್ಬದಲ್ಲಿ ಕೊಬ್ಬು, ಅತಿ ಕಡಿಮೆ ನೀರಿನ ನಷ್ಟ","g3a.fi":"ನೀರು: ಸುವ್ಯವಸ್ಥಿತ ದೇಹ, ಕಿವಿರು, ಈಜುರೆಕ್ಕೆ","g3a.ya":"ಚಳಿ ಪರ್ವತ: ಉದ್ದ ದಟ್ಟ ಕೂದಲು","g3a.fr":"ಕೊಳ (ನೆಲ, ನೀರು): ಜಾಲಪಾದ, ತೇವ ಚರ್ಮದಿಂದ ಉಸಿರಾಟ","g3a.cac":"ಮರುಭೂಮಿ: ದಪ್ಪ ಕಾಂಡದಲ್ಲಿ ನೀರು, ಎಲೆಯ ಬದಲು ಮುಳ್ಳು","g4q":"ದೊಡ್ಡ ಗುಂಪಿನಿಂದ ಚಿಕ್ಕದಕ್ಕೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: ಕುಲ, ಸಾಮ್ರಾಜ್ಯ, ಕುಟುಂಬ, ಪ್ರಭೇದ, ವರ್ಗ, ಗಣ, ವಂಶ.","g4s1":"ಅತಿ ದೊಡ್ಡ ಗುಂಪು ಸಾಮ್ರಾಜ್ಯದಿಂದ ಆರಂಭಿಸಿ","g4s2":"ಪ್ರತಿ ಚಿಕ್ಕ ಗುಂಪಿನಲ್ಲಿ ಹೆಚ್ಚು ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು","g4a":"ಸಾಮ್ರಾಜ್ಯ → ವಂಶ → ವರ್ಗ → ಗಣ → ಕುಟುಂಬ → ಕುಲ → ಪ್ರಭೇದ",
  "name":"ಜೀವಿಗಳ ವರ್ಗೀಕರಣ","short":"5 ಸಾಮ್ರಾಜ್ಯಗಳು",
  "fsub":"ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳ ಆಧಾರದ ಮೇಲೆ ವಿಂಗಡಣೆ: ಎರಡು ಜೀವಿಗಳು ಹೆಚ್ಚು ಗುಂಪುಗಳನ್ನು ಹಂಚಿಕೊಂಡಷ್ಟೂ ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು",
  "idea":"ಜೀವಿಗಳನ್ನು 5 ಸಾಮ್ರಾಜ್ಯಗಳಾಗಿ, ನಂತರ ಬೆನ್ನೆಲುಬು, ಗರಿಗಳು, ಬೀಜಗಳಂತಹ ಲಕ್ಷಣಗಳಿಂದ ಇನ್ನೂ ಚಿಕ್ಕ ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸಲಾಗುತ್ತದೆ.",
  "p.a":"ಜೀವಿ 1","p.b":"ಜೀವಿ 2",
  "ex.garden":"🌻 ಶಾಲಾ ತೋಟದ ಸಮೀಕ್ಷೆ","ex.zoo":"🦒 ಮೃಗಾಲಯದ ಫಲಕಗಳು","ex.mushroom":"🍄 ಅಣಬೆ ಮತ್ತು ಸಸ್ಯ","ex.bat":"🦇 ಬಾವಲಿ ಮತ್ತು ಪಕ್ಷಿ",
  "o.bac":"ಬ್ಯಾಕ್ಟೀರಿಯಾ","o.amo":"ಅಮೀಬಾ","o.mus":"ಅಣಬೆ","o.fern":"ಜರೀಗಿಡ","o.pine":"ಪೈನ್ ಮರ","o.sun":"ಸೂರ್ಯಕಾಂತಿ","o.rice":"ಭತ್ತದ ಸಸ್ಯ",
  "o.but":"ಚಿಟ್ಟೆ","o.fish":"ಮೀನು","o.frog":"ಕಪ್ಪೆ","o.snake":"ಹಾವು","o.bird":"ಗುಬ್ಬಚ್ಚಿ","o.bat":"ಬಾವಲಿ","o.cow":"ಹಸು",
  "n.root":"ಜೀವಿಗಳು","n.mon":"ಮೊನೆರಾ","n.pro":"ಪ್ರೊಟಿಸ್ಟಾ","n.fun":"ಶಿಲೀಂಧ್ರಗಳು","n.pla":"ಸಸ್ಯಗಳು","n.ani":"ಪ್ರಾಣಿಗಳು",
  "n.nos":"ಬೀಜರಹಿತ","n.seed":"ಬೀಜ ಸಸ್ಯಗಳು","n.inv":"ಅಕಶೇರುಕಗಳು","n.ver":"ಕಶೇರುಕಗಳು","n.gym":"ಅನಾವೃತ ಬೀಜಿಗಳು","n.flo":"ಹೂಬಿಡುವ ಸಸ್ಯಗಳು",
  "n.fis":"ಮೀನುಗಳು","n.amp":"ಉಭಯವಾಸಿಗಳು","n.rep":"ಸರೀಸೃಪಗಳು","n.bir":"ಪಕ್ಷಿಗಳು","n.mam":"ಸಸ್ತನಿಗಳು",
  "d.root":"ಇವು ಜೀವಂತ: ಬೆಳೆಯುತ್ತವೆ, ಆಹಾರ ಸೇವಿಸುತ್ತವೆ, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ","d.mon":"ಒಂದೇ ಜೀವಕೋಶ, ಕೋಶಕೇಂದ್ರ ಇಲ್ಲ","d.pro":"ಒಂದೇ ಜೀವಕೋಶ, ಕೋಶಕೇಂದ್ರ ಸಹಿತ","d.fun":"ಪತ್ರಹರಿತ್ತು ಇಲ್ಲ; ಆಹಾರ ಹೀರುತ್ತದೆ; ಬೀಜಕಗಳು",
  "d.pla":"ಹಸಿರು; ತನ್ನ ಆಹಾರವನ್ನು ತಾನೇ ತಯಾರಿಸುತ್ತದೆ","d.ani":"ಆಹಾರ ತಿನ್ನುತ್ತದೆ; ಹೆಚ್ಚಿನವು ಚಲಿಸುತ್ತವೆ","d.nos":"ಬೀಜವಿಲ್ಲ; ಬೀಜಕಗಳಿಂದ ಹರಡುತ್ತದೆ","d.seed":"ಬೀಜದಿಂದ ಬೆಳೆಯುತ್ತದೆ",
  "d.inv":"ಬೆನ್ನೆಲುಬು ಇಲ್ಲ","d.ver":"ಬೆನ್ನೆಲುಬು ಇದೆ","d.gym":"ಶಂಕುಗಳಲ್ಲಿ ಬೀಜಗಳು, ಹೂವಿಲ್ಲ","d.flo":"ಹೂವುಗಳು; ಹಣ್ಣಿನೊಳಗೆ ಬೀಜಗಳು",
  "d.fis":"ಕಿವಿರುಗಳು, ಈಜುರೆಕ್ಕೆಗಳು, ಹುರುಪೆಗಳು","d.amp":"ತೇವದ ಚರ್ಮ; ನೀರು ಮತ್ತು ನೆಲ ಎರಡರಲ್ಲೂ","d.rep":"ಒಣ ಹುರುಪೆ ಚರ್ಮ; ನೆಲದ ಮೇಲೆ ಮೊಟ್ಟೆ","d.bir":"ಗರಿಗಳು, ಕೊಕ್ಕು; ಗಟ್ಟಿ ಮೊಟ್ಟೆ","d.mam":"ಕೂದಲು; ಮರಿಗಳಿಗೆ ಹಾಲುಣಿಸುತ್ತವೆ",
  "v.share":"ಅತಿ ಚಿಕ್ಕ ಹಂಚಿದ ಗುಂಪು",
  "t1":"{a}: {path} ({d}).",
  "t3.same":"{a} ಮತ್ತು {b} ಎರಡೂ {n} ಗುಂಪಿನಲ್ಲಿವೆ ({d}). ಹೆಚ್ಚು ಗುಂಪುಗಳನ್ನು ಹಂಚಿಕೊಂಡಷ್ಟೂ ಹತ್ತಿರದ ಸಂಬಂಧ.",
  "t3.diff":"{a} ಮತ್ತು {b} ಬೇರೆ ಬೇರೆ ಸಾಮ್ರಾಜ್ಯಗಳಲ್ಲಿವೆ: ಅವು ಮೇಲಿನ ಗುಂಪು {n} ಅನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.",
  "t3.ident":"ಎರಡೂ ಆಯ್ಕೆಗಳು {a}: ಹೋಲಿಸಲು ಎರಡು ಬೇರೆ ಜೀವಿಗಳನ್ನು ಆರಿಸಿ.",
  "t4.garden":"ತೋಟದ ಸಮೀಕ್ಷೆಯಲ್ಲಿ ಕಂಡ ಪ್ರತಿ ಜೀವಿಯನ್ನೂ ಪಟ್ಟಿ ಮಾಡಿ, ಹೌದು/ಇಲ್ಲ ಪ್ರಶ್ನೆಗಳಿಂದ ವಿಂಗಡಿಸಿ: ಇದೇ ದ್ವಿಶಾಖಾ ಕೀಲಿ.",
  "t4.zoo":"ಒಂದೇ ವರ್ಗದ ಪ್ರಾಣಿಗಳ ಮುಖ್ಯ ಲಕ್ಷಣಗಳು ಒಂದೇ; ಆದ್ದರಿಂದ ಮೃಗಾಲಯದ ಫಲಕಗಳು ವರ್ಗವನ್ನು (ಸರೀಸೃಪ, ಉಭಯವಾಸಿ …) ಹೇಳುತ್ತವೆ.",
  "t4.mushroom":"ಅಣಬೆ ಸಸ್ಯದಂತೆ ಕಾಣುತ್ತದೆ, ಆದರೆ ಅದರಲ್ಲಿ ಪತ್ರಹರಿತ್ತು ಇಲ್ಲ, ಸತ್ತ ವಸ್ತುಗಳಿಂದ ಆಹಾರ ಹೀರುತ್ತದೆ: ಅದು ಶಿಲೀಂಧ್ರ.",
  "t4.bat":"ಬಾವಲಿ ಪಕ್ಷಿಯಂತೆ ಹಾರುತ್ತದೆ, ಆದರೆ ಅದಕ್ಕೆ ತುಪ್ಪಳವಿದೆ, ಮರಿಗಳಿಗೆ ಹಾಲುಣಿಸುತ್ತದೆ: ಅದು ಸಸ್ತನಿ.",
  "c.share":"ಹಂಚಿದ ಗುಂಪು: {n}",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} ಮತ್ತು {b}. ಎರಡೂ ಸೇರುವ ಅತಿ ಚಿಕ್ಕ ಗುಂಪು ಯಾವುದು?",
  "s1":"{o}: {path}",
  "a1":"{n}",
  "q2":"{o} ಯಾವ ಸಾಮ್ರಾಜ್ಯಕ್ಕೆ ಸೇರುತ್ತದೆ? ಮುಖ್ಯ ಲಕ್ಷಣ ತಿಳಿಸಿ.",
  "s2a":"ಮುಖ್ಯ ಲಕ್ಷಣ: {d}",
  "s2b":"ಆದ್ದರಿಂದ ಇದು ಸೇರುವುದು: {k}",
  "q3":"ಬೆನ್ನೆಲುಬು ಇರುವ ಒಂದು ಪ್ರಾಣಿಗೆ ಇವು ಇವೆ: {d}. ಇದು ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರುತ್ತದೆ?",
  "s3a":"ಬೆನ್ನೆಲುಬು ಇರುವುದರಿಂದ ಇದು ಕಶೇರುಕ",
  "s3b":"{d} → {c}",
  "a3":"{c} (ಉದಾಹರಣೆ: {o})",
  "q4":"{a} ಮತ್ತು {b} ಹಂಚಿಕೊಳ್ಳುವ ಅತಿ ಚಿಕ್ಕ ಗುಂಪು ಯಾವುದು, ಅವು ಹೇಗೆ ಭಿನ್ನ?",
  "a4":"{n}; ವ್ಯತ್ಯಾಸ: {da} / {db}"
 }
},
kw:{
  en:{law:["classify","classification","classif","kingdom","five kingdom","5 kingdom","taxonom","vertebrate","invertebrate","dichotomous key","phylum","which class"],
    cl:["classif","kingdom","vertebrate","taxonom","dichotomous"],
    ex:{garden:["garden","survey"],zoo:["zoo","zoo sign"],mushroom:["mushroom","fungi","fungus"],bat:[" bat","bats","bat vs"]},
    o:{bac:["bacterium"],amo:["amoeba","ameba"],mus:["mushroom"],fern:["fern"],pine:["pine"],sun:["sunflower"],rice:["rice plant","paddy"],but:["butterfly"],fish:["fish"],frog:["frog"],snake:["snake"],bird:["bird","sparrow"],bat:[" bat"],cow:[" cow"]}},
  es:{law:["clasificar","clasificación","reino","cinco reinos","taxonom","vertebrado","invertebrado","clave dicotómica","filo"],
    cl:["clasific","reino","vertebrad","taxonom","dicotóm"],
    ex:{garden:["huerto","jardín escolar","censo"],zoo:["zoológico","zoo"],mushroom:["champiñón","hongo","seta"],bat:["murciélago"]},
    o:{bac:["bacteria"],amo:["ameba"],mus:["champiñón","seta"],fern:["helecho"],pine:["pino"],sun:["girasol"],rice:["planta de arroz"],but:["mariposa"],fish:["pez","peces"],frog:["rana"],snake:["serpiente"],bird:["ave ","pájaro","gorrión"],bat:["murciélago"],cow:["vaca"]}},
  hi:{law:["वर्गीकरण","जगत","पाँच जगत","कशेरुकी","अकशेरुकी","द्विभाजी कुंजी"],
    cl:["वर्गीकरण","जगत","कशेरुकी"],
    ex:{garden:["बगीचे","बगीचा","सर्वेक्षण"],zoo:["चिड़ियाघर"],mushroom:["मशरूम","खुंभी","कवक"],bat:["चमगादड़"]},
    o:{bac:["जीवाणु"],amo:["अमीबा"],mus:["मशरूम","खुंभी"],fern:["फ़र्न","फर्न"],pine:["चीड़"],sun:["सूरजमुखी"],rice:["धान"],but:["तितली"],fish:["मछली"],frog:["मेंढक"],snake:["साँप","सांप"],bird:["पक्षी","गौरैया","चिड़िया"],bat:["चमगादड़"],cow:["गाय"]}},
  te:{law:["వర్గీకరణ","రాజ్యం","రాజ్యాల","సకశేరుక","అకశేరుక","ద్విశాఖ కీ"],
    cl:["వర్గీకరణ","రాజ్య","సకశేరుక","అకశేరుక"],
    ex:{garden:["తోట","సర్వే"],zoo:["జంతుప్రదర్శనశాల","జంతు ప్రదర్శనశాల"],mushroom:["పుట్టగొడుగు","శిలీంధ్ర"],bat:["గబ్బిలం","గబ్బిలా"]},
    o:{bac:["బ్యాక్టీరియా"],amo:["అమీబా"],mus:["పుట్టగొడుగు"],fern:["ఫెర్న్"],pine:["పైన్"],sun:["పొద్దుతిరుగుడు"],rice:["వరి"],but:["సీతాకోకచిలుక"],fish:["చేప"],frog:["కప్ప"],snake:["పాము"],bird:["పక్షి","పిచ్చుక"],bat:["గబ్బిలం","గబ్బిలా"],cow:["ఆవు"]}},
  ta:{law:["வகைப்பாடு","வகைப்படுத்த","ஐந்து உலக","முதுகெலும்புள்ள","முதுகெலும்பற்ற"],
    cl:["வகைப்பாடு","வகைப்படுத்த","முதுகெலும்பு"],
    ex:{garden:["தோட்ட","கணக்கெடுப்பு"],zoo:["உயிரியல் பூங்கா","விலங்குக் காட்சி"],mushroom:["காளான்","பூஞ்சை"],bat:["வௌவால்"]},
    o:{bac:["பாக்டீரியா"],amo:["அமீபா"],mus:["காளான்"],fern:["பெரணி"],pine:["பைன்"],sun:["சூரியகாந்தி"],rice:["நெற்பயிர்","நெல்"],but:["பட்டாம்பூச்சி","வண்ணத்துப்பூச்சி"],fish:["மீன்"],frog:["தவளை"],snake:["பாம்பு"],bird:["பறவை","சிட்டுக்குருவி"],bat:["வௌவால்"],cow:["பசு"]}},
  kn:{law:["ವರ್ಗೀಕರಣ","ಸಾಮ್ರಾಜ್ಯ","ಕಶೇರುಕ","ಅಕಶೇರುಕ","ದ್ವಿಶಾಖಾ ಕೀಲಿ"],
    cl:["ವರ್ಗೀಕರಣ","ಸಾಮ್ರಾಜ್ಯ","ಕಶೇರುಕ"],
    ex:{garden:["ತೋಟ","ಸಮೀಕ್ಷೆ"],zoo:["ಮೃಗಾಲಯ"],mushroom:["ಅಣಬೆ","ಶಿಲೀಂಧ್ರ"],bat:["ಬಾವಲಿ"]},
    o:{bac:["ಬ್ಯಾಕ್ಟೀರಿಯಾ"],amo:["ಅಮೀಬಾ"],mus:["ಅಣಬೆ"],fern:["ಜರೀಗಿಡ"],pine:["ಪೈನ್"],sun:["ಸೂರ್ಯಕಾಂತಿ"],rice:["ಭತ್ತ"],but:["ಚಿಟ್ಟೆ"],fish:["ಮೀನು"],frog:["ಕಪ್ಪೆ"],snake:["ಹಾವು"],bird:["ಪಕ್ಷಿ","ಗುಬ್ಬಚ್ಚಿ"],bat:["ಬಾವಲಿ"],cow:["ಹಸು"]}}
}
});
})(window.TB);
