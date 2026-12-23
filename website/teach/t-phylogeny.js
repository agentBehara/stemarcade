// Phylogenetic Trees, Cladograms & Speciation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='phylogeny', tx=TB.tr(ID);
const MODES=['🌳','🗺️'], ISO=['🏔️','🦜','🕐','🐴'], IK=['geo','beh','time','hyb'];
const TREES={vert:{t:['lamprey','shark','frog','lizard','mouse'],e:['🐍','🦈','🐸','🦎','🐭'],tr:['vert','jaws','limbs','egg','hair']},
  apes:{t:['lemur','monkey','orang','gorilla','human'],e:['🐒','🐵','🦧','🦍','🧍'],tr:['grasp','fwd','tail','big','biped']},
  plant:{t:['alga','moss','fern','pine','mango'],e:['🟢','🌿','🌱','🌲','🥭'],tr:['chl','embryo','vasc','seed','flower']}};
const RATE=0.2;   // % DNA difference per million years between two lineages (0.1 % per lineage)
function calc(p,ex){ const m=Math.max(0,MODES.indexOf(p.m)), a=clamp(Math.round(+p.a||1),1,5), b=clamp(Math.round(+p.b||1),1,5), d=clamp(+p.d||0,0,30), ii=Math.max(0,ISO.indexOf(p.iso)), g=clamp(+p.g||0,0,20000);
  const i=Math.min(a,b)-1, j=Math.max(a,b)-1, shared=i+1, T=d/RATE, D=100*(1-Math.exp(-g/5000));
  return {m,mode:m?'spec':'tree',a,b,i,j,shared,d,T,ii,iso:IK[ii],g,D,done:D>=60}; }
const tree=ex=>TREES[ex&&ex.tree]||TREES.vert;
TB.topic({
id:ID, subj:'bio', ord:72, short:"shared derived traits → common ancestor",
hint:[],
route:[{re:'phylogen|cladogram|clade\\b|common ancestor|speciation|reproductive isolation|behaviou?ral isolation|temporal isolation|prezygotic|postzygotic|allopatric|sympatric|molecular clock|filogen|cladograma|especiaci[oó]n|aislamiento reproductivo|ancestro com[uú]n', s:12},{kw:'phx', s:10}],
formula:'more shared derived traits → more recent common ancestor &nbsp;·&nbsp; split time ≈ DNA difference ÷ rate',
params:{ m:{l:'p.m',choice:MODES}, a:{l:'p.a',u:'',min:1,max:5,step:1}, b:{l:'p.b',u:'',min:1,max:5,step:1}, d:{l:'p.d',u:'%',min:0,max:30,step:0.1}, iso:{l:'p.iso',choice:ISO}, g:{l:'p.g',u:'',min:0,max:20000,step:100} },
examples:[
  {id:'zoo',tree:'vert',set:{m:'🌳',a:3,b:5,d:12,iso:'🏔️',g:5000}},
  {id:'garden',tree:'plant',set:{m:'🌳',a:2,b:5,d:20,iso:'🏔️',g:5000}},
  {id:'apes',tree:'apes',set:{m:'🌳',a:4,b:5,d:1.2,iso:'🏔️',g:5000}},
  {id:'finches',tree:'vert',set:{m:'🗺️',a:3,b:5,d:5,iso:'🏔️',g:8000}},
  {id:'mule',tree:'vert',set:{m:'🗺️',a:3,b:5,d:5,iso:'🐴',g:15000}},
  {id:'crickets',tree:'vert',set:{m:'🗺️',a:3,b:5,d:5,iso:'🦜',g:3000}}
],
calc(p){ return calc(p); },
vals(p,r,ex){ const T=tree(ex);
  if(r.mode==='tree') return [[tx('v.pair'),tx('tz.'+T.t[r.a-1])+' · '+tx('tz.'+T.t[r.b-1])],[tx('v.shared'),String(r.shared)],[tx('v.mrca'),tx('v.node')+' '+(r.i+1)],[tx('p.d'),fmt(r.d,1)+' %'],[tx('v.T'),fmt(r.T,1)+' '+tx('my')]];
  return [[tx('p.iso'),tx('iso.'+r.iso)],[tx('p.g'),fmt(r.g,0)],[tx('v.D'),fmt(r.D,0)+' %'],[tx('v.sp'),tx(r.done?'yes':'notyet')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], T=tree(ex), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); organisms, features and numbers are {placeholders}.
  const E=k=>S('ex_'+k);
  const has=['zoo','garden','apes','finches','mule','crickets'].includes(ex.id);
  if(r.mode==='tree'){ const A=tx('tz.'+T.t[r.a-1]), B=tx('tz.'+T.t[r.b-1]);
    out.push(E(has?ex.id:'zoo'));
    out.push(S('clado'));
    if(r.a===r.b){ out.push(S('same',{A})); }
    else { out.push(S(r.shared===1?'share1':'shareN',{A,B,n:r.shared,f:T.tr.slice(0,r.shared).map(k=>tx('tr.'+k)).join(', '),i:r.i+1}));
      out.push(r.d<=0?S('dna0'):S('dna',{d:fmt(r.d,1),t:fmt(r.T,1)})); }
    out.push(S('tryTree')); return out; }
  out.push(E(has?ex.id:'finches')+' '+S('barrier',{b:tx('iso.'+r.iso)}));
  out.push(S('species'));
  out.push(S('iso_'+r.iso));
  out.push(S(r.done?'diffDone':'diffNot',{g:fmt(r.g,0),D:fmt(r.D,0)}));
  out.push(S(r.done?'tryDone':'tryNot'));
  return out; },
talk(p,r,ex){ const T=tree(ex);
  if(r.mode==='tree'){ const A=tx('tz.'+T.t[r.a-1]), B=tx('tz.'+T.t[r.b-1]), list=T.tr.slice(0,r.shared).map(k=>tx('tr.'+k)).join(', ');
    return [r.a===r.b?tx('t1same',{A}):tx('t1',{A,B,n:r.shared,list,k:r.i+1}),tx('t2',{d:fmt(r.d,1),T:fmt(r.T,1)}),tx('t3'),tx('t4'),tx('x.'+ex.id)]; }
  return [tx('s1',{iso:tx('iso.'+r.iso),g:fmt(r.g,0),D:fmt(r.D,0)})+' '+tx(r.done?'s1y':'s1n'),tx('isod.'+r.iso),tx('s3'),tx('s4'),tx('x.'+ex.id)]; },
draw(c,W,H,p,r0,t,ex){
  const r=r0, T=tree(ex); sky(c,W,H); const g=t>=999?1:clamp((t%6)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,928,420,14); c.fill();
  if(r.mode==='tree'){
    // ladder cladogram: root bottom-left, taxa along the top, traits marked where they first appear
    const x0=90, y0=390, tx0=i=>170+i*150, ty=80, node=i=>[x0+(tx0(i)-x0)*0.5+i*0+ (i*60), y0-(i+1)*55];
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y0); const tip=node(4); c.lineTo(tip[0],tip[1]); c.stroke();
    for(let i=0;i<5;i++){ const n=node(i), hi=i>=r.i&&i<=r.j&&r.a!==r.b, mrca=i===r.i&&r.a!==r.b; const tx1=tx0(i);
      const prog=clamp(g*5-i,0,1); c.strokeStyle=(i===r.a-1||i===r.b-1)?THEME.gold:THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(n[0],n[1]); c.lineTo(n[0]+(tx1-n[0])*prog,n[1]+(ty+30-n[1])*prog); c.stroke();
      c.fillStyle=mrca?THEME.force:THEME.ink; c.beginPath(); c.arc(n[0],n[1],mrca?9:5,0,7); c.fill();
      c.font='32px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(T.e[i],tx1,ty-6);
      label(c,i+1+'. '+tx('tz.'+T.t[i]),tx1,ty+28,(i===r.a-1||i===r.b-1)?THEME.gold:THEME.ink,13);
      // trait tick on the trunk just below node i
      const q=[x0+(n[0]-x0)*0.88,y0+(n[1]-y0)*0.88]; c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(q[0]-9,q[1]-9); c.lineTo(q[0]+9,q[1]+9); c.stroke();
      label(c,tx('tr.'+T.tr[i]),q[0]+70,q[1]+10,THEME.good,12); }
    if(r.a!==r.b){ const n=node(r.i); label(c,tx('c.mrca'),n[0]-60,n[1]-18,THEME.force,13); }
    c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 21px '+CF; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(tx('c.sum',{n:r.shared,d:fmt(r.d,1),T:fmt(r.T,1)}),480,486,900);
  } else {
    // one population splits in two and drifts apart
    const sep=r.iso==='geo'?1:0.35, mid=480, prog=g*r.D/100;
    if(r.iso==='geo'){ c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(mid-60,400); c.lineTo(mid,120+(1-g)*260); c.lineTo(mid+60,400); c.closePath(); c.fill(); }
    if(r.iso==='time'){ label(c,'🌸 🗓️ ≠ 🗓️ 🌸',mid,90,THEME.ink,16); }
    for(let k=0;k<40;k++){ const side=k%2, x=(side?mid+40+sep*150:mid-40-sep*150)+((k*37)%140)-70+Math.sin(t+k)*6, y=150+((k*53)%220)+Math.cos(t*1.2+k)*6;
      const c1=[66,165,245], c2=side?[239,83,80]:[66,165,245], f=prog, col=c1.map((v,j)=>Math.round(v+(c2[j]-v)*f));
      c.fillStyle='rgb('+col.join(',')+')'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
    label(c,tx('iso.'+r.iso),mid,44,THEME.gold,16);
    const bx=120, by=406, bw=720; c.fillStyle=THEME.grid; c.fillRect(bx,by,bw,16); c.fillStyle=r.done?THEME.good:THEME.vel; c.fillRect(bx,by,bw*r.D/100*g,16); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(bx+bw*0.6,by-6); c.lineTo(bx+bw*0.6,by+22); c.stroke();
    c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 21px '+CF; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(tx('c.ssum',{g:fmt(r.g,0),D:fmt(r.D,0)})+' · '+tx(r.done?'yes':'notyet'),480,486,900);
  }
},
problems(p,r,ex){ const T=tree(ex); let cur;
  if(r.mode==='tree'){ const A=tx('tz.'+T.t[r.a-1]), B=tx('tz.'+T.t[r.b-1]);
    cur={from:true,q:tx('q1',{A,B,d:fmt(r.d,1)}),steps:[tx('s1a',{n:r.shared,list:T.tr.slice(0,r.shared).map(k=>tx('tr.'+k)).join(', ')}),'T ≈ '+fmt(r.d,1)+' ÷ '+RATE+' = '+fmt(r.T,1)+' '+tx('my')],ans:tx('a1',{n:r.shared,T:fmt(r.T,1)})}; }
  else cur={from:true,q:tx('q1s',{iso:tx('iso.'+r.iso),g:fmt(r.g,0)}),steps:['D = 1 − e^(−'+fmt(r.g,0)+' ÷ 5000) = '+fmt(r.D,0)+' %',tx('isod.'+r.iso)],ans:fmt(r.D,0)+' % · '+tx(r.done?'yes':'notyet')+' · '+tx(r.iso==='hyb'?'post':'pre')};
  const d2=pick([1.2,2,4,8,16]); const q2={q:tx('q2',{d:d2}),steps:['T = d ÷ '+RATE,'T = '+d2+' ÷ '+RATE+' = '+fmt(d2/RATE,1)],ans:fmt(d2/RATE,1)+' '+tx('my')};
  const tk=pick(['vert','plant']), TT=TREES[tk], k3=rint(2,4);
  const q3={q:tx('q3',{a:tx('tz.'+TT.t[k3-1]),b:tx('tz.'+TT.t[k3]),c:tx('tz.'+TT.t[k3-2])}),steps:[tx('s3a'),tx('s3b',{n:k3})],ans:tx('tz.'+TT.t[k3-1])+' + '+tx('tz.'+TT.t[k3])};
  const i4=pick(IK); const q4={q:tx('q4.'+i4),steps:[tx('s4a'),tx('isod.'+i4)],ans:tx(i4==='hyb'?'post':'pre')};
  const k5=rint(1,5); const q5={q:tx('q5',{A:tx('tz.'+TREES.vert.t[k5-1])}),steps:[tx('s5a'),TREES.vert.tr.slice(0,k5).map(k=>tx('tr.'+k)).join(', ')],ans:String(k5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  if(has(q,KW.mspec)&&x.p.m!=='🗺️') setP('m','🗺️',tx('p.m')+' = '+tx('mode.spec')); else if(has(q,KW.mtree)&&x.p.m!=='🌳') setP('m','🌳',tx('p.m')+' = '+tx('mode.tree'));
  const k=IK.findIndex(z=>has(q,KW['i'+z])); if(k>=0) setP('iso',ISO[k],tx('p.iso')+' = '+tx('iso.'+IK[k]));
  nums.forEach(n=>{ const rest=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(!n.kind&&rest.startsWith('%')){ n.kind='used'; setP('d',n.v); }
    else if(!n.kind&&has(rest.slice(0,16),KW.gen)){ n.kind='used'; setP('g',n.v); } }); },
tests:[
  ["en","cladogram of vertebrates at the zoo: frog and mouse common ancestor","zoo",{"m":"🌳"}],
  ["en","phylogenetic tree of plants in a garden: moss to mango","garden",{"m":"🌳"}],
  ["en","molecular clock: humans and chimpanzees differ by 1.2% DNA","apes",{"m":"🌳","d":1.2}],
  ["en","Galapagos finches: allopatric speciation after 8000 generations","finches",{"m":"🗺️","iso":"🏔️","g":8000}],
  ["en","a mule is a sterile hybrid: postzygotic reproductive isolation","mule",{"m":"🗺️","iso":"🐴"}],
  ["en","crickets with different mating songs: behavioural isolation","crickets",{"m":"🗺️","iso":"🦜"}],
  ["es","cladograma de vertebrados en el zoológico","zoo",{"m":"🌳"}],
  ["es","la mula es un híbrido estéril: aislamiento reproductivo","mule",{"m":"🗺️","iso":"🐴"}],
  ["hi","चिड़ियाघर के कशेरुकियों का जातिवृत्त और साझा पूर्वज","zoo",{"m":"🌳"}],
  ["hi","खच्चर बंध्य संकर है: जनन पृथक्करण","mule",{"m":"🗺️","iso":"🐴"}],
  ["te","జంతుప్రదర్శనశాల సకశేరుకాల వంశవృక్ష చిత్రం","zoo",{"m":"🌳"}],
  ["te","గాలపాగోస్ ఫించ్ పక్షులు: భౌగోళిక జాతుల ఉత్పత్తి","finches",{"m":"🗺️","iso":"🏔️"}],
  ["ta","விலங்குக் காட்சிச்சாலை முதுகெலும்பிகளின் கிளை வரைபடம்","zoo",{"m":"🌳"}],
  ["ta","கோவேறு கழுதை மலட்டுக் கலப்பினம்: இனப்பெருக்கத் தனிமைப்பாடு","mule",{"m":"🗺️","iso":"🐴"}],
  ["kn","ಮೃಗಾಲಯದ ಕಶೇರುಕಗಳ ವಂಶವೃಕ್ಷ ಚಿತ್ರ","zoo",{"m":"🌳"}],
  ["kn","ಹೇಸರಗತ್ತೆ ಬಂಜೆ ಸಂಕರ: ಸಂತಾನೋತ್ಪತ್ತಿ ಪ್ರತ್ಯೇಕತೆ","mule",{"m":"🗺️","iso":"🐴"}]
],
i18n:{
 en:{
   "sw.ex_zoo":"At the zoo, you compare a lamprey, shark, frog, lizard and mouse.","sw.ex_garden":"In a garden, you compare an alga, moss, fern, pine and mango tree.","sw.ex_apes":"In a museum, you compare a lemur, monkey, orangutan, gorilla and human.","sw.ex_finches":"On the Galápagos Islands, finches (small birds) live on different islands.","sw.ex_mule":"On a farm, a horse and a donkey have a baby: a mule.","sw.ex_crickets":"In a field, two groups of crickets sing different songs.","sw.clado":"A <b>cladogram</b> is a family tree of living things. Each branch point is a <b>common ancestor</b>. The more new features two groups share, the more recently they split apart.","sw.same":"Both choices are the {A}: pick two different organisms to compare.","sw.share1":"The {A} and the {B} share <b>{n}</b> new feature ({f}), so their latest common ancestor is <b>branch point {i}</b>.","sw.shareN":"The {A} and the {B} share <b>{n}</b> new features ({f}), so their latest common ancestor is <b>branch point {i}</b>.","sw.dna0":"Their DNA does not differ here, so they have not split at all.","sw.dna":"Their DNA differs by {d} %. DNA changes about 0.2 % every million years, so {d} ÷ 0.2 = <b>{t} million years</b> ago they split.","sw.tryTree":"Try it: change \"organism 2\" and watch the red \"common ancestor\" mark move on the tree.","sw.barrier":"Here the barrier is: {b}.","sw.species":"A new <b>species</b> forms when two groups of the same kind stop breeding with each other. Then each group changes in its own way.","sw.iso_geo":"A mountain, river or sea keeps the groups apart, so they cannot meet to breed.","sw.iso_beh":"They live side by side, but do not answer each other's songs or dances.","sw.iso_time":"They breed at different times of year, so they never mix.","sw.iso_hyb":"They can mate, but the baby cannot have young (like the mule), so the mix stops there.","sw.diffDone":"After {g} generations apart, the groups differ by about <b>{D} %</b>. That is enough: they are now <b>separate species</b>.","sw.diffNot":"After {g} generations apart, the groups differ by about <b>{D} %</b>. Not enough yet (this model needs 60 %): they are <b>not yet</b> separate species.","sw.tryDone":"Try it: lower the \"generations apart\" slider and see when the groups were not yet separate species.","sw.tryNot":"Try it: raise the \"generations apart\" slider until the groups become separate species.",
  "short":"shared traits → common ancestor","name":"Phylogenetic Trees, Cladograms & Speciation",
  "fsub":"each branch point is a common ancestor; taxa that share more derived traits (or more DNA) split more recently",
  "idea":"A cladogram groups organisms by shared derived traits: every branch point is a common ancestor, and two groups that share more new traits split more recently. DNA differences give the same tree and, with a molecular clock, a date. New species form when populations stop interbreeding: a barrier such as a mountain or sea (allopatric), different songs or habits (behavioural), different breeding seasons (temporal), or hybrids that are sterile (postzygotic, like the mule).",
  "p.m":"view","p.a":"organism 1","p.b":"organism 2","p.d":"DNA difference","p.iso":"isolating barrier","p.g":"generations apart",
  "mode.tree":"tree","mode.spec":"speciation",
  "ex.zoo":"🦁 Vertebrates at the zoo","ex.garden":"🌿 Plants in a garden","ex.apes":"🐒 Humans and chimpanzees (molecular clock)","ex.finches":"🐦 Galápagos finches","ex.mule":"🐴 Horse, donkey and mule (farm)","ex.crickets":"🦗 Crickets with different songs",
  "tz.lemur":"lemur","tz.monkey":"monkey","tz.orang":"orangutan","tz.gorilla":"gorilla","tz.human":"human","tr.grasp":"grasping hands","tr.fwd":"forward-facing eyes","tr.tail":"no tail","tr.big":"large brain","tr.biped":"walks upright",
  "tz.lamprey":"lamprey","tz.shark":"shark","tz.frog":"frog","tz.lizard":"lizard","tz.mouse":"mouse","tz.alga":"green alga","tz.moss":"moss","tz.fern":"fern","tz.pine":"pine","tz.mango":"mango",
  "tr.vert":"backbone","tr.jaws":"jaws","tr.limbs":"four limbs","tr.egg":"amniotic egg","tr.hair":"hair and milk","tr.chl":"chlorophyll","tr.embryo":"embryo on land","tr.vasc":"vascular tissue","tr.seed":"seeds","tr.flower":"flowers",
  "iso.geo":"geographic barrier (allopatric)","iso.beh":"different songs or courtship (behavioural)","iso.time":"different breeding seasons (temporal)","iso.hyb":"sterile hybrids (postzygotic)",
  "isod.geo":"A mountain, river or sea splits the population; each half adapts and drifts on its own until they can no longer interbreed.",
  "isod.beh":"The groups live side by side but no longer respond to each other's mating songs or displays (prezygotic).",
  "isod.time":"The groups breed at different times of the year, so their gametes never meet (prezygotic).",
  "isod.hyb":"Mating happens, but the hybrid is weak or sterile, like the mule (horse × donkey): genes cannot flow on (postzygotic).",
  "pre":"prezygotic (stops mating or fertilisation)","post":"postzygotic (hybrid weak or sterile)",
  "v.pair":"organisms compared","v.shared":"shared derived traits","v.mrca":"most recent common ancestor","v.node":"node","v.T":"split about","my":"million years ago","v.D":"difference between groups","v.sp":"separate species?","yes":"yes","notyet":"not yet",
  "t1":"{A} and {B} share {n} derived traits ({list}); their most recent common ancestor is node {k}.","t1same":"Both choices are {A}: pick two different organisms to find their common ancestor.",
  "t2":"With a DNA difference of {d} % and a molecular clock of 0.2 % per million years, the two lineages split about {T} million years ago.",
  "t3":"Ask: on a cladogram, is a frog more closely related to a shark or to a mouse? (Count back to the most recent shared branch point.)",
  "t4":"Branches can rotate around a node without changing the tree; read relationships from branch points, not from the order of names along the top.",
  "s1":"{iso}: after {g} generations the two groups differ by about {D} %.","s1y":"They can no longer interbreed: two species.","s1n":"They could still interbreed if they met.",
  "s3":"Ask: why does a barrier have to stop gene flow for new species to form?",
  "s4":"Allopatric speciation needs a physical barrier; sympatric speciation happens in the same place, for example by a change in chromosome number in plants.",
  "x.zoo":"At the zoo, a mouse and a lizard share the amniotic egg; only the mouse has hair and milk, so mammals branch off last on this tree.",
  "x.garden":"In a garden, moss has no water-carrying vessels; ferns do, pines add seeds, and the mango tree adds flowers and fruit.",
  "x.apes":"Humans and chimpanzees share about 98.8 % of their DNA: by the clock they split roughly 6 million years ago. They are cousins, not ancestors.",
  "x.finches":"Darwin's finches on different Galápagos islands evolved different beaks for different foods after being separated by sea.",
  "x.mule":"A mule (horse × donkey) is strong but sterile: horses and donkeys stay separate species.",
  "x.crickets":"Female crickets answer only their own species' song, so two species can share one field without mixing.",
  "c.mrca":"common ancestor","c.sum":"{n} shared traits · DNA difference {d} % → split ≈ {T} million years ago","c.ssum":"{g} generations → difference {D} %",
  "q1":"On the board: {A} and {B}, with a DNA difference of {d} %. How many derived traits do they share, and when did they split (0.2 % per million years)?",
  "s1a":"shared derived traits: {n} ({list})",
  "a1":"{n} traits; about {T} million years ago",
  "q1s":"On the board: {iso}, after {g} generations. How far have the groups diverged, are they separate species, and is the barrier prezygotic or postzygotic?",
  "q2":"Two species differ by {d} % of their DNA. With a molecular clock of 0.2 % per million years, when did they split?",
  "q3":"On the tree, which two are most closely related: {a}, {b} or {c}?",
  "s3a":"Find the most recent branch point that two of them share","s3b":"the pair after node {n} shares the most traits",
  "q4.geo":"Two squirrel populations live on opposite sides of a canyon and never meet. Which kind of isolation is this?",
  "q4.beh":"Two bird species live in the same forest but ignore each other's courtship dances. Which kind of isolation is this?",
  "q4.time":"One frog species breeds in early spring, a close relative in early summer. Which kind of isolation is this?",
  "q4.hyb":"A tiger and a lion can produce a cub, but it is usually sterile. Which kind of isolation is this?",
  "s4a":"Does the barrier act before fertilisation or after it?",
  "q5":"On the vertebrate cladogram, how many of the derived traits does the {A} have?",
  "s5a":"Count the trait marks below its branch"
 },
 es:{
   "sw.ex_zoo":"En el zoo comparas una lamprea, un tiburón, una rana, un lagarto y un ratón.","sw.ex_garden":"En un jardín comparas un alga, un musgo, un helecho, un pino y un mango.","sw.ex_apes":"En un museo comparas un lémur, un mono, un orangután, un gorila y un humano.","sw.ex_finches":"En las islas Galápagos, los pinzones (pájaros pequeños) viven en islas distintas.","sw.ex_mule":"En una granja, una yegua y un burro tienen una cría: una mula.","sw.ex_crickets":"En un campo, dos grupos de grillos cantan canciones distintas.","sw.clado":"Un <b>cladograma</b> es un árbol familiar de los seres vivos. Cada ramificación es un <b>ancestro común</b>. Cuantas más características nuevas comparten dos grupos, más recientemente se separaron.","sw.same":"Las dos opciones son: {A}. Elige dos organismos distintos para comparar.","sw.share1":"{A} y {B} comparten <b>{n}</b> característica nueva ({f}), así que su ancestro común más reciente es la <b>ramificación {i}</b>.","sw.shareN":"{A} y {B} comparten <b>{n}</b> características nuevas ({f}), así que su ancestro común más reciente es la <b>ramificación {i}</b>.","sw.dna0":"Su ADN no difiere aquí, así que no se han separado en absoluto.","sw.dna":"Su ADN difiere en un {d} %. El ADN cambia cerca de un 0.2 % cada millón de años, así que se separaron hace {d} ÷ 0.2 = <b>{t} millones de años</b>.","sw.tryTree":"Pruébalo: cambia \"organismo 2\" y mira cómo se mueve en el árbol la marca roja de \"ancestro común\".","sw.barrier":"Aquí la barrera es: {b}.","sw.species":"Una nueva <b>especie</b> se forma cuando dos grupos de la misma clase dejan de reproducirse entre sí. Después cada grupo cambia a su manera.","sw.iso_geo":"Una montaña, un río o el mar mantiene separados a los grupos, así que no pueden encontrarse para reproducirse.","sw.iso_beh":"Viven lado a lado, pero no responden a los cantos ni a los bailes del otro grupo.","sw.iso_time":"Se reproducen en épocas distintas del año, así que nunca se mezclan.","sw.iso_hyb":"Pueden aparearse, pero la cría no puede tener crías (como la mula), así que la mezcla se detiene ahí.","sw.diffDone":"Tras {g} generaciones separados, los grupos difieren en un <b>{D} %</b> aproximadamente. Es suficiente: ahora son <b>especies distintas</b>.","sw.diffNot":"Tras {g} generaciones separados, los grupos difieren en un <b>{D} %</b> aproximadamente. Todavía no es suficiente (este modelo necesita un 60 %): <b>aún no</b> son especies distintas.","sw.tryDone":"Pruébalo: baja el control de \"generaciones separados\" y mira cuándo los grupos aún no eran especies distintas.","sw.tryNot":"Pruébalo: sube el control de \"generaciones separados\" hasta que los grupos sean especies distintas.",
  "short":"rasgos compartidos → ancestro común","name":"Árboles filogenéticos, cladogramas y especiación",
  "fsub":"cada ramificación es un ancestro común; los grupos que comparten más rasgos derivados (o más ADN) se separaron más recientemente",
  "idea":"Un cladograma agrupa organismos por rasgos derivados compartidos: cada ramificación es un ancestro común, y dos grupos que comparten más rasgos nuevos se separaron más recientemente. Las diferencias de ADN dan el mismo árbol y, con un reloj molecular, una fecha. Las especies nuevas se forman cuando las poblaciones dejan de cruzarse: una barrera como una montaña o el mar (alopátrica), cantos o costumbres distintos (conductual), épocas de reproducción distintas (temporal) o híbridos estériles (poscigótica, como la mula).",
  "p.m":"vista","p.a":"organismo 1","p.b":"organismo 2","p.d":"diferencia de ADN","p.iso":"barrera de aislamiento","p.g":"generaciones separados",
  "mode.tree":"árbol","mode.spec":"especiación",
  "ex.zoo":"🦁 Vertebrados del zoológico","ex.garden":"🌿 Plantas de un jardín","ex.apes":"🐒 Humanos y chimpancés (reloj molecular)","ex.finches":"🐦 Pinzones de Galápagos","ex.mule":"🐴 Caballo, burro y mula (granja)","ex.crickets":"🦗 Grillos con cantos distintos",
  "tz.lemur":"lémur","tz.monkey":"mono","tz.orang":"orangután","tz.gorilla":"gorila","tz.human":"ser humano","tr.grasp":"manos prensiles","tr.fwd":"ojos al frente","tr.tail":"sin cola","tr.big":"cerebro grande","tr.biped":"camina erguido",
  "tz.lamprey":"lamprea","tz.shark":"tiburón","tz.frog":"rana","tz.lizard":"lagarto","tz.mouse":"ratón","tz.alga":"alga verde","tz.moss":"musgo","tz.fern":"helecho","tz.pine":"pino","tz.mango":"mango",
  "tr.vert":"columna vertebral","tr.jaws":"mandíbulas","tr.limbs":"cuatro extremidades","tr.egg":"huevo amniótico","tr.hair":"pelo y leche","tr.chl":"clorofila","tr.embryo":"embrión en tierra","tr.vasc":"tejido vascular","tr.seed":"semillas","tr.flower":"flores",
  "iso.geo":"barrera geográfica (alopátrica)","iso.beh":"cantos o cortejo distintos (conductual)","iso.time":"épocas de reproducción distintas (temporal)","iso.hyb":"híbridos estériles (poscigótica)",
  "isod.geo":"Una montaña, un río o el mar divide la población; cada mitad se adapta y cambia por su cuenta hasta que ya no pueden cruzarse.",
  "isod.beh":"Los grupos viven juntos pero ya no responden a los cantos o exhibiciones de cortejo del otro (precigótica).",
  "isod.time":"Los grupos se reproducen en épocas distintas del año, así que sus gametos nunca se encuentran (precigótica).",
  "isod.hyb":"Hay apareamiento, pero el híbrido es débil o estéril, como la mula (yegua × burro): los genes no siguen fluyendo (poscigótica).",
  "pre":"precigótica (impide el apareamiento o la fecundación)","post":"poscigótica (híbrido débil o estéril)",
  "v.pair":"organismos comparados","v.shared":"rasgos derivados compartidos","v.mrca":"ancestro común más reciente","v.node":"nodo","v.T":"separación hace unos","my":"millones de años","v.D":"diferencia entre grupos","v.sp":"¿especies distintas?","yes":"sí","notyet":"todavía no",
  "t1":"{A} y {B} comparten {n} rasgos derivados ({list}); su ancestro común más reciente es el nodo {k}.","t1same":"Ambas opciones son {A}: elige dos organismos distintos para hallar su ancestro común.",
  "t2":"Con una diferencia de ADN del {d} % y un reloj molecular de 0.2 % por millón de años, los dos linajes se separaron hace unos {T} millones de años.",
  "t3":"Pregunta: en un cladograma, ¿la rana está más emparentada con el tiburón o con el ratón? (Busca la ramificación compartida más reciente.)",
  "t4":"Las ramas pueden girar alrededor de un nodo sin cambiar el árbol; el parentesco se lee en las ramificaciones, no en el orden de los nombres.",
  "s1":"{iso}: tras {g} generaciones los dos grupos difieren en un {D} %.","s1y":"Ya no pueden cruzarse: dos especies.","s1n":"Aún podrían cruzarse si se encontraran.",
  "s3":"Pregunta: ¿por qué una barrera debe detener el flujo de genes para que se formen especies nuevas?",
  "s4":"La especiación alopátrica necesita una barrera física; la simpátrica ocurre en el mismo lugar, por ejemplo por un cambio en el número de cromosomas en plantas.",
  "x.zoo":"En el zoológico, el ratón y el lagarto comparten el huevo amniótico; solo el ratón tiene pelo y leche, así que los mamíferos se separan al final de este árbol.",
  "x.garden":"En un jardín, el musgo no tiene vasos que conduzcan agua; el helecho sí, el pino añade semillas y el mango añade flores y fruto.",
  "x.apes":"Humanos y chimpancés comparten cerca del 98.8 % de su ADN: según el reloj se separaron hace unos 6 millones de años. Son primos, no antepasados.",
  "x.finches":"Los pinzones de Darwin en distintas islas Galápagos desarrollaron picos distintos para alimentos distintos tras quedar separados por el mar.",
  "x.mule":"La mula (yegua × burro) es fuerte pero estéril: caballos y burros siguen siendo especies distintas.",
  "x.crickets":"Las hembras de grillo solo responden al canto de su propia especie, así que dos especies comparten un campo sin mezclarse.",
  "c.mrca":"ancestro común","c.sum":"{n} rasgos compartidos · diferencia de ADN {d} % → separación hace ≈ {T} millones de años","c.ssum":"{g} generaciones → diferencia {D} %",
  "q1":"En la pizarra: {A} y {B}, con una diferencia de ADN del {d} %. ¿Cuántos rasgos derivados comparten y cuándo se separaron (0.2 % por millón de años)?",
  "s1a":"rasgos derivados compartidos: {n} ({list})",
  "a1":"{n} rasgos; hace unos {T} millones de años",
  "q1s":"En la pizarra: {iso}, tras {g} generaciones. ¿Cuánto han divergido los grupos, son especies distintas y la barrera es precigótica o poscigótica?",
  "q2":"Dos especies difieren en el {d} % de su ADN. Con un reloj molecular de 0.2 % por millón de años, ¿cuándo se separaron?",
  "q3":"En el árbol, ¿cuáles dos están más emparentados: {a}, {b} o {c}?",
  "s3a":"Busca la ramificación más reciente que comparten dos de ellos","s3b":"la pareja tras el nodo {n} comparte más rasgos",
  "q4.geo":"Dos poblaciones de ardillas viven a ambos lados de un cañón y nunca se encuentran. ¿Qué tipo de aislamiento es?",
  "q4.beh":"Dos especies de aves viven en el mismo bosque pero ignoran las danzas de cortejo de la otra. ¿Qué tipo de aislamiento es?",
  "q4.time":"Una especie de rana se reproduce a principios de primavera y una pariente a principios de verano. ¿Qué tipo de aislamiento es?",
  "q4.hyb":"Un tigre y una leona pueden tener una cría, pero suele ser estéril. ¿Qué tipo de aislamiento es?",
  "s4a":"¿La barrera actúa antes o después de la fecundación?",
  "q5":"En el cladograma de vertebrados, ¿cuántos de los rasgos derivados tiene el {A}?",
  "s5a":"Cuenta las marcas de rasgos debajo de su rama"
 },
 hi:{
   "sw.ex_zoo":"चिड़ियाघर में तुम लैम्प्रे, शार्क, मेंढक, छिपकली और चूहे की तुलना करते हो।","sw.ex_garden":"एक बगीचे में तुम शैवाल, मॉस, फ़र्न, चीड़ और आम के पेड़ की तुलना करते हो।","sw.ex_apes":"एक संग्रहालय में तुम लीमर, बंदर, ओरंगुटान, गोरिल्ला और मनुष्य की तुलना करते हो।","sw.ex_finches":"गैलापागोस द्वीपों पर फ़िंच (छोटी चिड़ियाँ) अलग-अलग द्वीपों पर रहती हैं।","sw.ex_mule":"एक खेत पर घोड़े और गधे का एक बच्चा होता है: खच्चर।","sw.ex_crickets":"एक मैदान में झींगुरों के दो समूह अलग-अलग गीत गाते हैं।","sw.clado":"<b>वंशवृक्ष आरेख</b> जीवों का पारिवारिक पेड़ है। हर शाखा बिंदु एक <b>साझा पूर्वज</b> है। दो समूह जितनी ज़्यादा नई विशेषताएँ साझा करते हैं, वे उतने ही हाल में अलग हुए।","sw.same":"दोनों विकल्प एक ही हैं: {A}। तुलना के लिए दो अलग जीव चुनो।","sw.share1":"{A} और {B} <b>{n}</b> नई विशेषता साझा करते हैं ({f}), इसलिए उनका सबसे हाल का साझा पूर्वज <b>शाखा बिंदु {i}</b> है।","sw.shareN":"{A} और {B} <b>{n}</b> नई विशेषताएँ साझा करते हैं ({f}), इसलिए उनका सबसे हाल का साझा पूर्वज <b>शाखा बिंदु {i}</b> है।","sw.dna0":"यहाँ उनका DNA अलग नहीं है, इसलिए वे बिल्कुल अलग नहीं हुए।","sw.dna":"उनका DNA {d} % अलग है। DNA हर दस लाख वर्ष में लगभग 0.2 % बदलता है, इसलिए {d} ÷ 0.2 = <b>{t} × दस लाख वर्ष</b> पहले वे अलग हुए।","sw.tryTree":"करके देखो: \"जीव 2\" बदलो और पेड़ पर लाल \"साझा पूर्वज\" निशान को खिसकते देखो।","sw.barrier":"यहाँ बाधा है: {b}।","sw.species":"नई <b>जाति</b> तब बनती है जब एक ही तरह के दो समूह आपस में प्रजनन करना बंद कर देते हैं। फिर हर समूह अपने ढंग से बदलता है।","sw.iso_geo":"पहाड़, नदी या समुद्र समूहों को अलग रखता है, इसलिए वे प्रजनन के लिए मिल नहीं पाते।","sw.iso_beh":"वे पास-पास रहते हैं, पर एक-दूसरे के गीतों या नाचों का जवाब नहीं देते।","sw.iso_time":"वे साल के अलग-अलग समय पर प्रजनन करते हैं, इसलिए कभी नहीं मिलते।","sw.iso_hyb":"वे जोड़ा बना सकते हैं, पर उनका बच्चा आगे बच्चे पैदा नहीं कर सकता (खच्चर की तरह), इसलिए मेल वहीं रुक जाता है।","sw.diffDone":"{g} पीढ़ियों तक अलग रहने के बाद समूह लगभग <b>{D} %</b> अलग हैं। यह काफ़ी है: अब वे <b>अलग जातियाँ</b> हैं।","sw.diffNot":"{g} पीढ़ियों तक अलग रहने के बाद समूह लगभग <b>{D} %</b> अलग हैं। अभी काफ़ी नहीं (इस मॉडल को 60 % चाहिए): वे <b>अभी</b> अलग जातियाँ <b>नहीं</b> हैं।","sw.tryDone":"करके देखो: \"अलग पीढ़ियाँ\" स्लाइडर घटाओ और देखो कब समूह अभी अलग जातियाँ नहीं थे।","sw.tryNot":"करके देखो: \"अलग पीढ़ियाँ\" स्लाइडर तब तक बढ़ाओ जब तक समूह अलग जातियाँ न बन जाएँ।",
  "short":"साझे लक्षण → साझा पूर्वज","name":"जातिवृत्तीय वृक्ष, वंशवृक्ष आरेख और जाति उद्भवन",
  "fsub":"हर शाखा बिंदु एक साझा पूर्वज है; अधिक व्युत्पन्न लक्षण (या अधिक आनुवंशिक समानता) साझा करने वाले समूह हाल में अलग हुए",
  "idea":"वंशवृक्ष आरेख जीवों को साझे व्युत्पन्न लक्षणों से समूहित करता है: हर शाखा बिंदु एक साझा पूर्वज है, और अधिक नए लक्षण साझा करने वाले दो समूह हाल में अलग हुए। आनुवंशिक पदार्थ के अंतर वही वृक्ष देते हैं और आण्विक घड़ी से समय भी। नई जातियाँ तब बनती हैं जब समष्टियाँ आपस में प्रजनन बंद कर दें: पहाड़ या समुद्र जैसी बाधा (भौगोलिक), अलग गीत या आदतें (व्यवहारिक), अलग प्रजनन ऋतु (कालिक), या बंध्य संकर (युग्मनज-पश्च, जैसे खच्चर)।",
  "p.m":"दृश्य","p.a":"जीव 1","p.b":"जीव 2","p.d":"आनुवंशिक अंतर","p.iso":"पृथक्करण बाधा","p.g":"अलग पीढ़ियाँ",
  "mode.tree":"वृक्ष","mode.spec":"जाति उद्भवन",
  "ex.zoo":"🦁 चिड़ियाघर के कशेरुकी","ex.garden":"🌿 बगीचे के पौधे","ex.apes":"🐒 मनुष्य और चिंपैंज़ी (आण्विक घड़ी)","ex.finches":"🐦 गैलापागोस फिंच","ex.mule":"🐴 घोड़ा, गधा और खच्चर (खेत)","ex.crickets":"🦗 अलग गीत वाले झींगुर",
  "tz.lemur":"लीमर","tz.monkey":"बंदर","tz.orang":"ओरांगउटान","tz.gorilla":"गोरिल्ला","tz.human":"मनुष्य","tr.grasp":"पकड़ने वाले हाथ","tr.fwd":"सामने देखती आँखें","tr.tail":"पूँछ नहीं","tr.big":"बड़ा मस्तिष्क","tr.biped":"सीधा चलना",
  "tz.lamprey":"लैम्प्रे","tz.shark":"शार्क","tz.frog":"मेंढक","tz.lizard":"छिपकली","tz.mouse":"चूहा","tz.alga":"हरा शैवाल","tz.moss":"मॉस","tz.fern":"फ़र्न","tz.pine":"चीड़","tz.mango":"आम",
  "tr.vert":"मेरुदंड","tr.jaws":"जबड़े","tr.limbs":"चार पाद","tr.egg":"उल्बीय अंडा","tr.hair":"बाल और दूध","tr.chl":"पर्णहरित","tr.embryo":"भूमि पर भ्रूण","tr.vasc":"संवहन ऊतक","tr.seed":"बीज","tr.flower":"फूल",
  "iso.geo":"भौगोलिक बाधा (विस्थानिक)","iso.beh":"अलग गीत या प्रणय (व्यवहारिक)","iso.time":"अलग प्रजनन ऋतु (कालिक)","iso.hyb":"बंध्य संकर (युग्मनज-पश्च)",
  "isod.geo":"पहाड़, नदी या समुद्र समष्टि को बाँट देता है; हर आधा अपने ढंग से अनुकूलित होता है जब तक वे आपस में प्रजनन न कर सकें।",
  "isod.beh":"समूह साथ रहते हैं पर एक-दूसरे के प्रणय गीतों या प्रदर्शन पर प्रतिक्रिया नहीं करते (युग्मनज-पूर्व)।",
  "isod.time":"समूह साल के अलग समय प्रजनन करते हैं, इसलिए उनके युग्मक कभी नहीं मिलते (युग्मनज-पूर्व)।",
  "isod.hyb":"संगम होता है, पर संकर कमज़ोर या बंध्य होता है, जैसे खच्चर (घोड़ी × गधा): जीन आगे नहीं बह पाते (युग्मनज-पश्च)।",
  "pre":"युग्मनज-पूर्व (संगम या निषेचन रोकता है)","post":"युग्मनज-पश्च (संकर कमज़ोर या बंध्य)",
  "v.pair":"तुलना किए गए जीव","v.shared":"साझे व्युत्पन्न लक्षण","v.mrca":"सबसे निकट साझा पूर्वज","v.node":"बिंदु","v.T":"अलग हुए लगभग","my":"× दस लाख वर्ष पहले","v.D":"समूहों में अंतर","v.sp":"अलग जातियाँ?","yes":"हाँ","notyet":"अभी नहीं",
  "t1":"{A} और {B} में {n} व्युत्पन्न लक्षण साझे हैं ({list}); उनका सबसे निकट साझा पूर्वज बिंदु {k} है।","t1same":"दोनों चुनाव {A} हैं: साझा पूर्वज जानने के लिए दो अलग जीव चुनिए।",
  "t2":"{d} % आनुवंशिक अंतर और प्रति दस लाख वर्ष 0.2 % की आण्विक घड़ी से, दोनों वंश लगभग {T} × दस लाख वर्ष पहले अलग हुए।",
  "t3":"पूछिए: वंशवृक्ष आरेख में मेंढक शार्क के अधिक निकट है या चूहे के? (सबसे निकट साझे शाखा बिंदु तक पीछे गिनिए।)",
  "t4":"शाखाएँ किसी बिंदु के चारों ओर घूम सकती हैं, वृक्ष नहीं बदलता; संबंध शाखा बिंदुओं से पढ़िए, नामों के क्रम से नहीं।",
  "s1":"{iso}: {g} पीढ़ियों के बाद दोनों समूहों में लगभग {D} % अंतर है।","s1y":"वे अब आपस में प्रजनन नहीं कर सकते: दो जातियाँ।","s1n":"मिलने पर वे अभी भी प्रजनन कर सकते हैं।",
  "s3":"पूछिए: नई जातियाँ बनने के लिए बाधा को जीन प्रवाह क्यों रोकना पड़ता है?",
  "s4":"विस्थानिक जाति उद्भवन के लिए भौतिक बाधा चाहिए; समस्थानिक जाति उद्भवन उसी स्थान पर होता है, जैसे पौधों में गुणसूत्र संख्या बदलने से।",
  "x.zoo":"चिड़ियाघर में चूहा और छिपकली उल्बीय अंडा साझा करते हैं; केवल चूहे में बाल और दूध हैं, इसलिए स्तनधारी इस वृक्ष पर सबसे अंत में अलग होते हैं।",
  "x.garden":"बगीचे में मॉस में पानी ढोने वाली वाहिकाएँ नहीं; फ़र्न में हैं, चीड़ में बीज जुड़ते हैं, और आम में फूल और फल।",
  "x.apes":"मनुष्य और चिंपैंज़ी का लगभग 98.8 % आनुवंशिक पदार्थ समान है: घड़ी के अनुसार वे लगभग 60 लाख वर्ष पहले अलग हुए। वे चचेरे संबंधी हैं, पूर्वज नहीं।",
  "x.finches":"गैलापागोस के अलग द्वीपों पर डार्विन की फिंच समुद्र से अलग होने के बाद अलग भोजन के लिए अलग चोंच वाली बन गईं।",
  "x.mule":"खच्चर (घोड़ी × गधा) मज़बूत पर बंध्य होता है: घोड़े और गधे अलग जातियाँ बने रहते हैं।",
  "x.crickets":"मादा झींगुर केवल अपनी जाति के गीत का उत्तर देती है, इसलिए दो जातियाँ एक खेत में बिना मिले रहती हैं।",
  "c.mrca":"साझा पूर्वज","c.sum":"{n} साझे लक्षण · आनुवंशिक अंतर {d} % → अलग हुए ≈ {T} × दस लाख वर्ष पहले","c.ssum":"{g} पीढ़ियाँ → अंतर {D} %",
  "q1":"बोर्ड पर: {A} और {B}, आनुवंशिक अंतर {d} %। वे कितने व्युत्पन्न लक्षण साझा करते हैं, और कब अलग हुए (प्रति दस लाख वर्ष 0.2 %)?",
  "s1a":"साझे व्युत्पन्न लक्षण: {n} ({list})",
  "a1":"{n} लक्षण; लगभग {T} × दस लाख वर्ष पहले",
  "q1s":"बोर्ड पर: {iso}, {g} पीढ़ियों के बाद। समूह कितने अलग हुए, क्या वे अलग जातियाँ हैं, और बाधा युग्मनज-पूर्व है या युग्मनज-पश्च?",
  "q2":"दो जातियों के आनुवंशिक पदार्थ में {d} % अंतर है। प्रति दस लाख वर्ष 0.2 % की आण्विक घड़ी से वे कब अलग हुए?",
  "q3":"वृक्ष पर कौन-से दो सबसे निकट संबंधी हैं: {a}, {b} या {c}?",
  "s3a":"वह सबसे हाल का शाखा बिंदु खोजिए जिसे इनमें से दो साझा करते हैं","s3b":"बिंदु {n} के बाद वाला जोड़ा सबसे अधिक लक्षण साझा करता है",
  "q4.geo":"गिलहरियों की दो समष्टियाँ एक घाटी के दोनों ओर रहती हैं और कभी नहीं मिलतीं। यह किस प्रकार का पृथक्करण है?",
  "q4.beh":"पक्षियों की दो जातियाँ एक ही वन में रहती हैं पर एक-दूसरे के प्रणय नृत्य को अनदेखा करती हैं। यह किस प्रकार का पृथक्करण है?",
  "q4.time":"मेंढक की एक जाति शुरुआती वसंत में और उसकी निकट संबंधी शुरुआती गर्मी में प्रजनन करती है। यह किस प्रकार का पृथक्करण है?",
  "q4.hyb":"बाघ और शेरनी से बच्चा हो सकता है, पर वह प्रायः बंध्य होता है। यह किस प्रकार का पृथक्करण है?",
  "s4a":"बाधा निषेचन से पहले काम करती है या बाद में?",
  "q5":"कशेरुकी वंशवृक्ष आरेख पर {A} में कितने व्युत्पन्न लक्षण हैं?",
  "s5a":"उसकी शाखा के नीचे लक्षण चिह्न गिनिए"
 },
 te:{
   "sw.ex_zoo":"జంతుప్రదర్శనశాలలో నువ్వు లాంప్రే, సొరచేప, కప్ప, బల్లి, ఎలుకలను పోల్చుతావు.","sw.ex_garden":"ఒక తోటలో నువ్వు శైవలం, నాచు, ఫెర్న్, పైన్, మామిడి చెట్టును పోల్చుతావు.","sw.ex_apes":"ఒక మ్యూజియంలో నువ్వు లెమూర్, కోతి, ఒరాంగుటాన్, గొరిల్లా, మనిషిని పోల్చుతావు.","sw.ex_finches":"గాలాపాగోస్ దీవుల్లో ఫించ్‌లు (చిన్న పక్షులు) వేర్వేరు దీవుల్లో జీవిస్తాయి.","sw.ex_mule":"ఒక పొలంలో గుర్రానికి, గాడిదకు ఒక పిల్ల పుడుతుంది: కంచర గాడిద.","sw.ex_crickets":"ఒక పొలంలో రెండు కీచురాళ్ల గుంపులు వేర్వేరు పాటలు పాడతాయి.","sw.clado":"<b>వంశవృక్ష చిత్రం</b> అంటే జీవుల కుటుంబ వృక్షం. ప్రతి శాఖా బిందువు ఒక <b>ఉమ్మడి పూర్వీకుడు</b>. రెండు గుంపులు ఎన్ని కొత్త లక్షణాలు పంచుకుంటే, అవి అంత ఇటీవల విడిపోయాయి.","sw.same":"రెండు ఎంపికలూ ఒకటే: {A}. పోల్చడానికి రెండు వేర్వేరు జీవులను ఎంచుకో.","sw.share1":"{A}, {B} — ఈ రెండూ <b>{n}</b> కొత్త లక్షణం పంచుకుంటాయి ({f}), కాబట్టి వాటి అతి ఇటీవలి ఉమ్మడి పూర్వీకుడు <b>శాఖా బిందువు {i}</b>.","sw.shareN":"{A}, {B} — ఈ రెండూ <b>{n}</b> కొత్త లక్షణాలు పంచుకుంటాయి ({f}), కాబట్టి వాటి అతి ఇటీవలి ఉమ్మడి పూర్వీకుడు <b>శాఖా బిందువు {i}</b>.","sw.dna0":"ఇక్కడ వాటి DNA తేడా లేదు, కాబట్టి అవి అసలు విడిపోలేదు.","sw.dna":"వాటి DNA {d} % తేడాగా ఉంది. DNA ప్రతి పది లక్షల సంవత్సరాలకు సుమారు 0.2 % మారుతుంది, కాబట్టి {d} ÷ 0.2 = <b>{t} మిలియన్ సంవత్సరాల</b> క్రితం అవి విడిపోయాయి.","sw.tryTree":"ప్రయత్నించు: \"జీవి 2\" ని మార్చి, వృక్షంపై ఎరుపు \"ఉమ్మడి పూర్వీకుడు\" గుర్తు కదలడం చూడు.","sw.barrier":"ఇక్కడ అడ్డు: {b}.","sw.species":"ఒకే రకమైన రెండు గుంపులు ఒకదానితో ఒకటి ప్రత్యుత్పత్తి ఆపేసినప్పుడు కొత్త <b>జాతి</b> ఏర్పడుతుంది. తర్వాత ప్రతి గుంపు తన దారిలో మారుతుంది.","sw.iso_geo":"కొండ, నది లేదా సముద్రం గుంపులను వేరుగా ఉంచుతుంది, కాబట్టి అవి ప్రత్యుత్పత్తికి కలవలేవు.","sw.iso_beh":"అవి పక్కపక్కనే జీవిస్తాయి, కానీ ఒకదాని పాటలకు, నాట్యాలకు మరొకటి స్పందించవు.","sw.iso_time":"అవి సంవత్సరంలో వేర్వేరు సమయాల్లో ప్రత్యుత్పత్తి చేస్తాయి, కాబట్టి ఎప్పుడూ కలవవు.","sw.iso_hyb":"అవి జతకట్టగలవు, కానీ పుట్టిన పిల్ల మళ్లీ పిల్లలను కనలేదు (కంచర గాడిదలా), కాబట్టి కలయిక అక్కడే ఆగిపోతుంది.","sw.diffDone":"{g} తరాలు వేరుగా ఉన్న తర్వాత గుంపుల మధ్య సుమారు <b>{D} %</b> తేడా ఉంది. ఇది చాలు: ఇప్పుడు అవి <b>వేర్వేరు జాతులు</b>.","sw.diffNot":"{g} తరాలు వేరుగా ఉన్న తర్వాత గుంపుల మధ్య సుమారు <b>{D} %</b> తేడా ఉంది. ఇంకా చాలదు (ఈ నమూనాకు 60 % కావాలి): అవి <b>ఇంకా</b> వేర్వేరు జాతులు <b>కావు</b>.","sw.tryDone":"ప్రయత్నించు: \"వేరైన తరాలు\" స్లైడర్‌ను తగ్గించి, గుంపులు ఇంకా వేర్వేరు జాతులు కాని సమయం చూడు.","sw.tryNot":"ప్రయత్నించు: గుంపులు వేర్వేరు జాతులు అయ్యే వరకు \"వేరైన తరాలు\" స్లైడర్‌ను పెంచు.",
  "short":"ఉమ్మడి లక్షణాలు → ఉమ్మడి పూర్వీకుడు","name":"జాతివృత్త వృక్షాలు, వంశవృక్ష చిత్రాలు, జాతుల ఉత్పత్తి",
  "fsub":"ప్రతి శాఖా బిందువు ఒక ఉమ్మడి పూర్వీకుడు; ఎక్కువ ఉత్పన్న లక్షణాలు (లేదా ఎక్కువ జన్యు పోలిక) పంచుకునే సమూహాలు ఇటీవల విడిపోయాయి",
  "idea":"వంశవృక్ష చిత్రం జీవులను పంచుకున్న ఉత్పన్న లక్షణాల ఆధారంగా సమూహపరుస్తుంది: ప్రతి శాఖా బిందువు ఒక ఉమ్మడి పూర్వీకుడు, ఎక్కువ కొత్త లక్షణాలు పంచుకునే రెండు సమూహాలు ఇటీవల విడిపోయాయి. జన్యు పదార్థ తేడాలు అదే వృక్షాన్ని, అణు గడియారంతో కాలాన్ని కూడా ఇస్తాయి. జనాభాలు పరస్పరం ప్రత్యుత్పత్తి ఆపినప్పుడు కొత్త జాతులు ఏర్పడతాయి: కొండ లేదా సముద్రం వంటి అడ్డు (భౌగోళిక), వేర్వేరు పాటలు లేదా అలవాట్లు (ప్రవర్తనా), వేర్వేరు ప్రత్యుత్పత్తి కాలాలు (కాలిక), లేదా వంధ్య సంకరాలు (సంయుక్తబీజ అనంతర, కంచరగాడిదలా).",
  "p.m":"దృశ్యం","p.a":"జీవి 1","p.b":"జీవి 2","p.d":"జన్యు తేడా","p.iso":"వేరుచేసే అడ్డు","p.g":"వేరైన తరాలు",
  "mode.tree":"వృక్షం","mode.spec":"జాతుల ఉత్పత్తి",
  "ex.zoo":"🦁 జంతుప్రదర్శనశాల సకశేరుకాలు","ex.garden":"🌿 తోటలోని మొక్కలు","ex.apes":"🐒 మానవులు, చింపాంజీలు (అణు గడియారం)","ex.finches":"🐦 గాలపాగోస్ ఫించ్‌లు","ex.mule":"🐴 గుర్రం, గాడిద, కంచరగాడిద (పొలం)","ex.crickets":"🦗 వేర్వేరు పాటల కీచురాళ్ళు",
  "tz.lemur":"లీమర్","tz.monkey":"కోతి","tz.orang":"ఒరాంగుటాన్","tz.gorilla":"గొరిల్లా","tz.human":"మానవుడు","tr.grasp":"పట్టుకునే చేతులు","tr.fwd":"ముందుకు చూసే కళ్ళు","tr.tail":"తోక లేదు","tr.big":"పెద్ద మెదడు","tr.biped":"నిటారుగా నడక",
  "tz.lamprey":"లాంప్రే","tz.shark":"సొరచేప","tz.frog":"కప్ప","tz.lizard":"బల్లి","tz.mouse":"ఎలుక","tz.alga":"పచ్చని శైవలం","tz.moss":"నాచు","tz.fern":"ఫెర్న్","tz.pine":"పైన్","tz.mango":"మామిడి",
  "tr.vert":"వెన్నెముక","tr.jaws":"దవడలు","tr.limbs":"నాలుగు అవయవాలు","tr.egg":"ఉల్బ గుడ్డు","tr.hair":"రోమాలు, పాలు","tr.chl":"పత్రహరితం","tr.embryo":"నేలపై పిండం","tr.vasc":"నాళికా కణజాలం","tr.seed":"విత్తనాలు","tr.flower":"పువ్వులు",
  "iso.geo":"భౌగోళిక అడ్డు","iso.beh":"వేర్వేరు పాటలు లేదా ప్రణయం (ప్రవర్తనా)","iso.time":"వేర్వేరు ప్రత్యుత్పత్తి కాలాలు (కాలిక)","iso.hyb":"వంధ్య సంకరాలు (సంయుక్తబీజ అనంతర)",
  "isod.geo":"కొండ, నది లేదా సముద్రం జనాభాను విడదీస్తుంది; ప్రతి సగం తనదైన రీతిలో మారుతుంది, చివరకు పరస్పరం ప్రత్యుత్పత్తి చేయలేవు.",
  "isod.beh":"సమూహాలు పక్కపక్కనే ఉన్నా ఒకదాని ప్రణయ పాటలకు మరొకటి స్పందించవు (సంయుక్తబీజ పూర్వ).",
  "isod.time":"సమూహాలు సంవత్సరంలో వేర్వేరు కాలాల్లో ప్రత్యుత్పత్తి చేస్తాయి, కాబట్టి వాటి సంయోగబీజాలు ఎప్పుడూ కలవవు (సంయుక్తబీజ పూర్వ).",
  "isod.hyb":"సంగమం జరుగుతుంది, కానీ సంకరం బలహీనం లేదా వంధ్యం, కంచరగాడిదలా (గుర్రం × గాడిద): జన్యువులు ముందుకు సాగవు (సంయుక్తబీజ అనంతర).",
  "pre":"సంయుక్తబీజ పూర్వ (సంగమం లేదా ఫలదీకరణను ఆపుతుంది)","post":"సంయుక్తబీజ అనంతర (సంకరం బలహీనం లేదా వంధ్యం)",
  "v.pair":"పోల్చిన జీవులు","v.shared":"పంచుకున్న ఉత్పన్న లక్షణాలు","v.mrca":"అతి దగ్గరి ఉమ్మడి పూర్వీకుడు","v.node":"బిందువు","v.T":"విడిపోయింది సుమారు","my":"మిలియన్ సంవత్సరాల క్రితం","v.D":"సమూహాల తేడా","v.sp":"వేర్వేరు జాతులా?","yes":"అవును","notyet":"ఇంకా కాదు",
  "t1":"{A}, {B} {n} ఉత్పన్న లక్షణాలు పంచుకుంటాయి ({list}); వాటి అతి దగ్గరి ఉమ్మడి పూర్వీకుడు బిందువు {k}.","t1same":"రెండు ఎంపికలూ {A}: ఉమ్మడి పూర్వీకుడిని కనుగొనడానికి రెండు వేర్వేరు జీవులను ఎంచుకోండి.",
  "t2":"{d} % జన్యు తేడా, మిలియన్ సంవత్సరాలకు 0.2 % అణు గడియారంతో, రెండు వంశాలు సుమారు {T} మిలియన్ సంవత్సరాల క్రితం విడిపోయాయి.",
  "t3":"అడగండి: వంశవృక్ష చిత్రంలో కప్ప సొరచేపకు దగ్గరా, ఎలుకకా? (అతి దగ్గరి ఉమ్మడి శాఖా బిందువు వరకు వెనక్కి లెక్కించండి.)",
  "t4":"శాఖలు బిందువు చుట్టూ తిరిగినా వృక్షం మారదు; సంబంధాలను శాఖా బిందువుల నుండి చదవండి, పేర్ల క్రమం నుండి కాదు.",
  "s1":"{iso}: {g} తరాల తర్వాత రెండు సమూహాలు సుమారు {D} % తేడాగా ఉన్నాయి.","s1y":"ఇక పరస్పరం ప్రత్యుత్పత్తి చేయలేవు: రెండు జాతులు.","s1n":"కలిస్తే ఇంకా ప్రత్యుత్పత్తి చేయగలవు.",
  "s3":"అడగండి: కొత్త జాతులు ఏర్పడాలంటే అడ్డు జన్యు ప్రవాహాన్ని ఎందుకు ఆపాలి?",
  "s4":"భౌగోళిక జాతుల ఉత్పత్తికి భౌతిక అడ్డు కావాలి; ఒకే చోట జాతుల ఉత్పత్తి కూడా జరుగుతుంది, ఉదాహరణకు మొక్కల్లో క్రోమోజోముల సంఖ్య మారడం వల్ల.",
  "x.zoo":"జంతుప్రదర్శనశాలలో ఎలుక, బల్లి ఉల్బ గుడ్డును పంచుకుంటాయి; ఎలుకకు మాత్రమే రోమాలు, పాలు ఉంటాయి, కాబట్టి క్షీరదాలు ఈ వృక్షంలో చివరగా విడిపోతాయి.",
  "x.garden":"తోటలో నాచుకు నీటిని మోసే నాళాలు లేవు; ఫెర్న్‌కు ఉన్నాయి, పైన్ విత్తనాలు జోడిస్తుంది, మామిడి పువ్వులు, పండ్లు జోడిస్తుంది.",
  "x.apes":"మానవులు, చింపాంజీలు సుమారు 98.8 % జన్యు పదార్థాన్ని పంచుకుంటారు: గడియారం ప్రకారం సుమారు 6 మిలియన్ సంవత్సరాల క్రితం విడిపోయారు. వారు దాయాదులు, పూర్వీకులు కాదు.",
  "x.finches":"వేర్వేరు గాలపాగోస్ దీవులపై డార్విన్ ఫించ్‌లు సముద్రం వల్ల విడిపోయాక వేర్వేరు ఆహారాలకు వేర్వేరు ముక్కులు పెంచుకున్నాయి.",
  "x.mule":"కంచరగాడిద (గుర్రం × గాడిద) బలమైనది కానీ వంధ్యం: గుర్రాలు, గాడిదలు వేర్వేరు జాతులుగానే ఉంటాయి.",
  "x.crickets":"ఆడ కీచురాళ్ళు తమ జాతి పాటకే స్పందిస్తాయి, కాబట్టి రెండు జాతులు ఒకే పొలంలో కలవకుండా ఉంటాయి.",
  "c.mrca":"ఉమ్మడి పూర్వీకుడు","c.sum":"{n} ఉమ్మడి లక్షణాలు · జన్యు తేడా {d} % → విడిపోయింది ≈ {T} మిలియన్ సంవత్సరాల క్రితం","c.ssum":"{g} తరాలు → తేడా {D} %",
  "q1":"బోర్డుపై: {A}, {B}, జన్యు తేడా {d} %. అవి ఎన్ని ఉత్పన్న లక్షణాలు పంచుకుంటాయి, ఎప్పుడు విడిపోయాయి (మిలియన్ సంవత్సరాలకు 0.2 %)?",
  "s1a":"పంచుకున్న ఉత్పన్న లక్షణాలు: {n} ({list})",
  "a1":"{n} లక్షణాలు; సుమారు {T} మిలియన్ సంవత్సరాల క్రితం",
  "q1s":"బోర్డుపై: {iso}, {g} తరాల తర్వాత. సమూహాలు ఎంత విడిపోయాయి, అవి వేర్వేరు జాతులా, అడ్డు సంయుక్తబీజ పూర్వమా అనంతరమా?",
  "q2":"రెండు జాతుల జన్యు పదార్థంలో {d} % తేడా ఉంది. మిలియన్ సంవత్సరాలకు 0.2 % అణు గడియారంతో అవి ఎప్పుడు విడిపోయాయి?",
  "q3":"వృక్షంపై ఏ రెండు అతి దగ్గరి సంబంధీకులు: {a}, {b} లేదా {c}?",
  "s3a":"వాటిలో రెండు పంచుకునే అతి ఇటీవలి శాఖా బిందువును కనుగొనండి","s3b":"బిందువు {n} తర్వాతి జంట ఎక్కువ లక్షణాలు పంచుకుంటుంది",
  "q4.geo":"రెండు ఉడుత జనాభాలు ఒక లోయకు రెండు వైపులా ఉంటాయి, ఎప్పుడూ కలవవు. ఇది ఏ రకమైన వేర్పాటు?",
  "q4.beh":"రెండు పక్షి జాతులు ఒకే అడవిలో ఉన్నా ఒకదాని ప్రణయ నృత్యాన్ని మరొకటి పట్టించుకోవు. ఇది ఏ రకమైన వేర్పాటు?",
  "q4.time":"ఒక కప్ప జాతి వసంత ప్రారంభంలో, దాని దగ్గరి బంధువు వేసవి ప్రారంభంలో ప్రత్యుత్పత్తి చేస్తాయి. ఇది ఏ రకమైన వేర్పాటు?",
  "q4.hyb":"పులి, సింహం కలిసి పిల్లను కనవచ్చు, కానీ అది సాధారణంగా వంధ్యం. ఇది ఏ రకమైన వేర్పాటు?",
  "s4a":"అడ్డు ఫలదీకరణకు ముందు పనిచేస్తుందా, తర్వాతా?",
  "q5":"సకశేరుక వంశవృక్ష చిత్రంలో {A} కు ఎన్ని ఉత్పన్న లక్షణాలు ఉన్నాయి?",
  "s5a":"దాని శాఖ కింద ఉన్న లక్షణ గుర్తులను లెక్కించండి"
 },
 ta:{
   "sw.ex_zoo":"விலங்குக் காட்சிச்சாலையில் நீ லாம்ப்ரே, சுறா, தவளை, பல்லி, எலி ஆகியவற்றை ஒப்பிடுகிறாய்.","sw.ex_garden":"ஒரு தோட்டத்தில் நீ பாசி, மாஸ், பெரணி, பைன், மாமரம் ஆகியவற்றை ஒப்பிடுகிறாய்.","sw.ex_apes":"ஓர் அருங்காட்சியகத்தில் நீ லெமூர், குரங்கு, ஒராங்குட்டான், கொரில்லா, மனிதன் ஆகியோரை ஒப்பிடுகிறாய்.","sw.ex_finches":"கலபகோஸ் தீவுகளில் பிஞ்ச் பறவைகள் (சிறு பறவைகள்) வெவ்வேறு தீவுகளில் வாழ்கின்றன.","sw.ex_mule":"ஒரு பண்ணையில் குதிரைக்கும் கழுதைக்கும் ஒரு குட்டி பிறக்கிறது: கோவேறு கழுதை.","sw.ex_crickets":"ஒரு வயலில் இரண்டு சுவர்க்கோழிக் கூட்டங்கள் வெவ்வேறு பாடல்களைப் பாடுகின்றன.","sw.clado":"<b>கிளை வரைபடம்</b> என்பது உயிரினங்களின் குடும்ப மரம். ஒவ்வொரு கிளைப் புள்ளியும் ஒரு <b>பொது மூதாதை</b>. இரண்டு குழுக்கள் எவ்வளவு அதிகப் புதிய பண்புகளைப் பகிர்கின்றனவோ, அவ்வளவு அண்மையில் பிரிந்தன.","sw.same":"இரண்டு தேர்வுகளும் ஒன்றே: {A}. ஒப்பிட இரண்டு வெவ்வேறு உயிரினங்களைத் தேர்ந்தெடு.","sw.share1":"{A}, {B} — இவ்விரண்டும் <b>{n}</b> புதிய பண்பைப் பகிர்கின்றன ({f}), எனவே அவற்றின் மிக அண்மைப் பொது மூதாதை <b>கிளைப் புள்ளி {i}</b>.","sw.shareN":"{A}, {B} — இவ்விரண்டும் <b>{n}</b> புதிய பண்புகளைப் பகிர்கின்றன ({f}), எனவே அவற்றின் மிக அண்மைப் பொது மூதாதை <b>கிளைப் புள்ளி {i}</b>.","sw.dna0":"இங்கே அவற்றின் DNA வேறுபடவில்லை, எனவே அவை பிரியவே இல்லை.","sw.dna":"அவற்றின் DNA {d} % வேறுபடுகிறது. DNA ஒவ்வொரு பத்து லட்சம் ஆண்டுகளுக்கும் சுமார் 0.2 % மாறுகிறது, எனவே {d} ÷ 0.2 = <b>{t} மில்லியன் ஆண்டுகளுக்கு</b> முன் அவை பிரிந்தன.","sw.tryTree":"செய்து பார்: \"உயிரினம் 2\" ஐ மாற்றி, மரத்தில் சிவப்பு \"பொது மூதாதை\" குறி நகர்வதைப் பார்.","sw.barrier":"இங்கே தடை: {b}.","sw.species":"ஒரே வகையின் இரண்டு குழுக்கள் ஒன்றோடொன்று இனப்பெருக்கம் செய்வதை நிறுத்தும்போது புதிய <b>சிற்றினம்</b> உருவாகிறது. பின்னர் ஒவ்வொரு குழுவும் தன் வழியில் மாறுகிறது.","sw.iso_geo":"மலை, ஆறு அல்லது கடல் குழுக்களைப் பிரித்து வைக்கிறது, எனவே அவை இனப்பெருக்கத்துக்குச் சந்திக்க முடியாது.","sw.iso_beh":"அவை அருகருகே வாழ்கின்றன, ஆனால் ஒன்றின் பாடல்களுக்கோ நடனங்களுக்கோ மற்றது பதில் தருவதில்லை.","sw.iso_time":"அவை ஆண்டின் வெவ்வேறு காலங்களில் இனப்பெருக்கம் செய்கின்றன, எனவே ஒருபோதும் கலப்பதில்லை.","sw.iso_hyb":"அவை இணைசேர முடியும், ஆனால் பிறக்கும் குட்டி மேலும் குட்டிகளை ஈன முடியாது (கோவேறு கழுதை போல), எனவே கலப்பு அங்கேயே நின்றுவிடுகிறது.","sw.diffDone":"{g} தலைமுறைகள் பிரிந்திருந்த பிறகு குழுக்கள் சுமார் <b>{D} %</b> வேறுபடுகின்றன. இது போதும்: இப்போது அவை <b>தனிச் சிற்றினங்கள்</b>.","sw.diffNot":"{g} தலைமுறைகள் பிரிந்திருந்த பிறகு குழுக்கள் சுமார் <b>{D} %</b> வேறுபடுகின்றன. இன்னும் போதாது (இந்த மாதிரிக்கு 60 % தேவை): அவை <b>இன்னும்</b> தனிச் சிற்றினங்கள் <b>அல்ல</b>.","sw.tryDone":"செய்து பார்: \"பிரிந்த தலைமுறைகள்\" நகர்த்தியைக் குறைத்து, குழுக்கள் இன்னும் தனிச் சிற்றினங்களாக இல்லாத நேரத்தைப் பார்.","sw.tryNot":"செய்து பார்: குழுக்கள் தனிச் சிற்றினங்கள் ஆகும் வரை \"பிரிந்த தலைமுறைகள்\" நகர்த்தியை உயர்த்து.",
  "short":"பொதுப் பண்புகள் → பொது மூதாதை","name":"இனவரலாற்று மரங்கள், கிளை வரைபடங்கள், சிற்றினமாக்கம்",
  "fsub":"ஒவ்வொரு கிளைப் புள்ளியும் ஒரு பொது மூதாதை; அதிகப் புதிய பண்புகளை (அல்லது அதிக மரபுப் பொருள் ஒற்றுமையை) பகிரும் குழுக்கள் அண்மையில் பிரிந்தன",
  "idea":"கிளை வரைபடம் உயிரினங்களைப் பகிர்ந்த புதிய பண்புகளால் குழுவாக்குகிறது: ஒவ்வொரு கிளைப் புள்ளியும் ஒரு பொது மூதாதை; அதிகப் புதிய பண்புகளைப் பகிரும் இரண்டு குழுக்கள் அண்மையில் பிரிந்தன. மரபுப் பொருள் வேறுபாடுகள் அதே மரத்தையும், மூலக்கூறுக் கடிகாரத்துடன் காலத்தையும் தருகின்றன. தொகைகள் தமக்குள் இனப்பெருக்கம் செய்வதை நிறுத்தும்போது புதிய சிற்றினங்கள் உருவாகின்றன: மலை, கடல் போன்ற தடை (புவியியல்), வேறு பாடல்கள் அல்லது பழக்கங்கள் (நடத்தை), வேறு இனப்பெருக்கக் காலங்கள் (காலம்), அல்லது மலட்டுக் கலப்பினங்கள் (கருவுறலுக்குப் பின், கோவேறு கழுதை போல).",
  "p.m":"காட்சி","p.a":"உயிரினம் 1","p.b":"உயிரினம் 2","p.d":"மரபுப் பொருள் வேறுபாடு","p.iso":"பிரிக்கும் தடை","p.g":"பிரிந்த தலைமுறைகள்",
  "mode.tree":"மரம்","mode.spec":"சிற்றினமாக்கம்",
  "ex.zoo":"🦁 விலங்குக் காட்சிச்சாலை முதுகெலும்பிகள்","ex.garden":"🌿 தோட்டத் தாவரங்கள்","ex.apes":"🐒 மனிதரும் சிம்பன்சியும் (மூலக்கூறுக் கடிகாரம்)","ex.finches":"🐦 கலாபகோஸ் பிஞ்சுகள்","ex.mule":"🐴 குதிரை, கழுதை, கோவேறு கழுதை (பண்ணை)","ex.crickets":"🦗 வேறு பாடல் பாடும் சுவர்க்கோழிகள்",
  "tz.lemur":"லெமூர்","tz.monkey":"குரங்கு","tz.orang":"ஒராங்குட்டான்","tz.gorilla":"கொரில்லா","tz.human":"மனிதர்","tr.grasp":"பற்றும் கைகள்","tr.fwd":"முன்னோக்கும் கண்கள்","tr.tail":"வால் இல்லை","tr.big":"பெரிய மூளை","tr.biped":"நிமிர்ந்து நடத்தல்",
  "tz.lamprey":"லாம்ப்ரே","tz.shark":"சுறா","tz.frog":"தவளை","tz.lizard":"பல்லி","tz.mouse":"எலி","tz.alga":"பச்சைப் பாசி","tz.moss":"மாஸ்","tz.fern":"பெரணி","tz.pine":"பைன்","tz.mango":"மா",
  "tr.vert":"முதுகெலும்பு","tr.jaws":"தாடைகள்","tr.limbs":"நான்கு கால்கள்","tr.egg":"அம்னியான் முட்டை","tr.hair":"முடியும் பாலும்","tr.chl":"பச்சையம்","tr.embryo":"நிலத்தில் கரு","tr.vasc":"கடத்து திசு","tr.seed":"விதைகள்","tr.flower":"மலர்கள்",
  "iso.geo":"புவியியல் தடை","iso.beh":"வேறு பாடல் அல்லது இணைதேடல் (நடத்தை)","iso.time":"வேறு இனப்பெருக்கக் காலம்","iso.hyb":"மலட்டுக் கலப்பினங்கள் (கருவுறலுக்குப் பின்)",
  "isod.geo":"மலை, ஆறு அல்லது கடல் தொகையைப் பிரிக்கிறது; ஒவ்வொரு பாதியும் தனியாக மாறுகிறது, இறுதியில் தமக்குள் இனப்பெருக்கம் செய்ய முடியாது.",
  "isod.beh":"குழுக்கள் அருகருகே வாழ்ந்தாலும் ஒன்றின் இணைதேடல் பாடலுக்கு மற்றொன்று பதில் தருவதில்லை (கருவுறலுக்கு முன்).",
  "isod.time":"குழுக்கள் ஆண்டின் வேறு காலங்களில் இனப்பெருக்கம் செய்கின்றன, எனவே இனச்செல்கள் சந்திப்பதே இல்லை (கருவுறலுக்கு முன்).",
  "isod.hyb":"இணைதல் நடக்கிறது, ஆனால் கலப்பினம் வலுவற்றது அல்லது மலடு, கோவேறு கழுதை போல (குதிரை × கழுதை): மரபணுக்கள் மேலும் பாய்வதில்லை (கருவுறலுக்குப் பின்).",
  "pre":"கருவுறலுக்கு முன் (இணைதலையோ கருவுறலையோ தடுக்கிறது)","post":"கருவுறலுக்குப் பின் (கலப்பினம் வலுவற்றது அல்லது மலடு)",
  "v.pair":"ஒப்பிட்ட உயிரினங்கள்","v.shared":"பகிர்ந்த புதிய பண்புகள்","v.mrca":"மிக அண்மைப் பொது மூதாதை","v.node":"புள்ளி","v.T":"பிரிந்தது சுமார்","my":"மில்லியன் ஆண்டுகளுக்கு முன்","v.D":"குழுக்களிடை வேறுபாடு","v.sp":"தனிச் சிற்றினங்களா?","yes":"ஆம்","notyet":"இன்னும் இல்லை",
  "t1":"{A}, {B} இரண்டும் {n} புதிய பண்புகளைப் பகிர்கின்றன ({list}); அவற்றின் மிக அண்மைப் பொது மூதாதை புள்ளி {k}.","t1same":"இரண்டு தேர்வுகளும் {A}: பொது மூதாதையைக் காண இரண்டு வேறு உயிரினங்களைத் தேர்ந்தெடுங்கள்.",
  "t2":"{d} % மரபுப் பொருள் வேறுபாடும், மில்லியன் ஆண்டுக்கு 0.2 % மூலக்கூறுக் கடிகாரமும் கொண்டு, இரண்டு வழித்தோன்றல்களும் சுமார் {T} மில்லியன் ஆண்டுகளுக்கு முன் பிரிந்தன.",
  "t3":"கேளுங்கள்: கிளை வரைபடத்தில் தவளை சுறாவுக்கு நெருக்கமா, எலிக்கா? (மிக அண்மைப் பொதுக் கிளைப் புள்ளி வரை பின்னோக்கி எண்ணுங்கள்.)",
  "t4":"கிளைகள் ஒரு புள்ளியைச் சுற்றித் திரும்பினாலும் மரம் மாறாது; உறவுகளைக் கிளைப் புள்ளிகளிலிருந்து படியுங்கள், பெயர்களின் வரிசையிலிருந்து அல்ல.",
  "s1":"{iso}: {g} தலைமுறைகளுக்குப் பின் இரண்டு குழுக்களும் சுமார் {D} % வேறுபடுகின்றன.","s1y":"இனி தமக்குள் இனப்பெருக்கம் செய்ய முடியாது: இரண்டு சிற்றினங்கள்.","s1n":"சந்தித்தால் இன்னும் இனப்பெருக்கம் செய்ய முடியும்.",
  "s3":"கேளுங்கள்: புதிய சிற்றினங்கள் உருவாக தடை ஏன் மரபணு ஓட்டத்தை நிறுத்த வேண்டும்?",
  "s4":"புவியியல் சிற்றினமாக்கத்துக்கு இயற்பியல் தடை தேவை; அதே இடத்திலும் சிற்றினமாக்கம் நடக்கலாம், எ.கா. தாவரங்களில் குரோமோசோம் எண்ணிக்கை மாறுவதால்.",
  "x.zoo":"காட்சிச்சாலையில் எலியும் பல்லியும் அம்னியான் முட்டையைப் பகிர்கின்றன; எலிக்கு மட்டுமே முடியும் பாலும், எனவே பாலூட்டிகள் இந்த மரத்தில் கடைசியாகப் பிரிகின்றன.",
  "x.garden":"தோட்டத்தில் மாஸுக்கு நீர் கடத்தும் குழாய்கள் இல்லை; பெரணிக்கு உண்டு, பைன் விதைகளைச் சேர்க்கிறது, மா மலர்களையும் கனிகளையும் சேர்க்கிறது.",
  "x.apes":"மனிதரும் சிம்பன்சியும் சுமார் 98.8 % மரபுப் பொருளைப் பகிர்கின்றனர்: கடிகாரப்படி சுமார் 6 மில்லியன் ஆண்டுகளுக்கு முன் பிரிந்தனர். அவர்கள் உறவினர், மூதாதையர் அல்ல.",
  "x.finches":"வெவ்வேறு கலாபகோஸ் தீவுகளில் டார்வினின் பிஞ்சுகள் கடலால் பிரிந்தபின் வெவ்வேறு உணவுக்கு வெவ்வேறு அலகுகளைப் பெற்றன.",
  "x.mule":"கோவேறு கழுதை (குதிரை × கழுதை) வலிமையானது ஆனால் மலடு: குதிரைகளும் கழுதைகளும் தனிச் சிற்றினங்களாகவே உள்ளன.",
  "x.crickets":"பெண் சுவர்க்கோழிகள் தம் சிற்றினப் பாடலுக்கு மட்டுமே பதில் தருகின்றன, எனவே இரண்டு சிற்றினங்கள் ஒரே வயலில் கலக்காமல் வாழ்கின்றன.",
  "c.mrca":"பொது மூதாதை","c.sum":"{n} பொதுப் பண்புகள் · மரபுப் பொருள் வேறுபாடு {d} % → பிரிவு ≈ {T} மில்லியன் ஆண்டுகளுக்கு முன்","c.ssum":"{g} தலைமுறைகள் → வேறுபாடு {D} %",
  "q1":"பலகையில்: {A}, {B}, மரபுப் பொருள் வேறுபாடு {d} %. அவை எத்தனை புதிய பண்புகளைப் பகிர்கின்றன, எப்போது பிரிந்தன (மில்லியன் ஆண்டுக்கு 0.2 %)?",
  "s1a":"பகிர்ந்த புதிய பண்புகள்: {n} ({list})",
  "a1":"{n} பண்புகள்; சுமார் {T} மில்லியன் ஆண்டுகளுக்கு முன்",
  "q1s":"பலகையில்: {iso}, {g} தலைமுறைகளுக்குப் பின். குழுக்கள் எவ்வளவு பிரிந்துள்ளன, தனிச் சிற்றினங்களா, தடை கருவுறலுக்கு முன்னதா பின்னதா?",
  "q2":"இரண்டு சிற்றினங்களின் மரபுப் பொருளில் {d} % வேறுபாடு. மில்லியன் ஆண்டுக்கு 0.2 % கடிகாரத்துடன் அவை எப்போது பிரிந்தன?",
  "q3":"மரத்தில் எந்த இரண்டு மிக நெருங்கிய உறவினர்: {a}, {b} அல்லது {c}?",
  "s3a":"இவற்றில் இரண்டு பகிரும் மிக அண்மைக் கிளைப் புள்ளியைக் காண்க","s3b":"புள்ளி {n} க்குப் பின்னுள்ள இணை அதிகப் பண்புகளைப் பகிர்கிறது",
  "q4.geo":"இரண்டு அணில் தொகைகள் ஒரு பள்ளத்தாக்கின் இரு பக்கங்களில் வாழ்கின்றன, சந்திப்பதே இல்லை. இது எந்த வகைத் தனிமைப்பாடு?",
  "q4.beh":"இரண்டு பறவைச் சிற்றினங்கள் ஒரே காட்டில் வாழ்ந்தாலும் ஒன்றின் இணைதேடல் நடனத்தை மற்றொன்று பொருட்படுத்துவதில்லை. இது எந்த வகைத் தனிமைப்பாடு?",
  "q4.time":"ஒரு தவளைச் சிற்றினம் இளவேனில் தொடக்கத்திலும், நெருங்கிய உறவு கோடை தொடக்கத்திலும் இனப்பெருக்கம் செய்கின்றன. இது எந்த வகைத் தனிமைப்பாடு?",
  "q4.hyb":"புலியும் சிங்கமும் குட்டியை ஈனலாம், ஆனால் அது பொதுவாக மலடு. இது எந்த வகைத் தனிமைப்பாடு?",
  "s4a":"தடை கருவுறலுக்கு முன் செயல்படுகிறதா, பின்னா?",
  "q5":"முதுகெலும்பிக் கிளை வரைபடத்தில் {A} க்கு எத்தனை புதிய பண்புகள் உள்ளன?",
  "s5a":"அதன் கிளைக்குக் கீழுள்ள பண்புக் குறிகளை எண்ணுங்கள்"
 },
 kn:{
   "sw.ex_zoo":"ಮೃಗಾಲಯದಲ್ಲಿ ನೀನು ಲ್ಯಾಂಪ್ರೆ, ಶಾರ್ಕ್, ಕಪ್ಪೆ, ಹಲ್ಲಿ ಮತ್ತು ಇಲಿಯನ್ನು ಹೋಲಿಸುತ್ತೀಯ.","sw.ex_garden":"ಒಂದು ತೋಟದಲ್ಲಿ ನೀನು ಪಾಚಿ, ಹಾವಸೆ, ಜರೀಗಿಡ, ಪೈನ್ ಮತ್ತು ಮಾವಿನ ಮರವನ್ನು ಹೋಲಿಸುತ್ತೀಯ.","sw.ex_apes":"ಒಂದು ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ನೀನು ಲೆಮೂರ್, ಕೋತಿ, ಒರಾಂಗುಟಾನ್, ಗೊರಿಲ್ಲಾ ಮತ್ತು ಮನುಷ್ಯನನ್ನು ಹೋಲಿಸುತ್ತೀಯ.","sw.ex_finches":"ಗ್ಯಾಲಪಗೋಸ್ ದ್ವೀಪಗಳಲ್ಲಿ ಫಿಂಚ್‌ಗಳು (ಸಣ್ಣ ಹಕ್ಕಿಗಳು) ಬೇರೆ ಬೇರೆ ದ್ವೀಪಗಳಲ್ಲಿ ವಾಸಿಸುತ್ತವೆ.","sw.ex_mule":"ಒಂದು ತೋಟದಲ್ಲಿ ಕುದುರೆ ಮತ್ತು ಕತ್ತೆಗೆ ಒಂದು ಮರಿ ಹುಟ್ಟುತ್ತದೆ: ಹೇಸರಗತ್ತೆ.","sw.ex_crickets":"ಒಂದು ಹೊಲದಲ್ಲಿ ಎರಡು ಜೀರುಂಡೆ ಗುಂಪುಗಳು ಬೇರೆ ಬೇರೆ ಹಾಡುಗಳನ್ನು ಹಾಡುತ್ತವೆ.","sw.clado":"<b>ಕ್ಲೇಡೋಗ್ರಾಮ್</b> ಎಂದರೆ ಜೀವಿಗಳ ಕುಟುಂಬ ವೃಕ್ಷ. ಪ್ರತಿ ಕವಲು ಬಿಂದುವೂ ಒಂದು <b>ಸಾಮಾನ್ಯ ಪೂರ್ವಜ</b>. ಎರಡು ಗುಂಪುಗಳು ಹೆಚ್ಚು ಹೊಸ ಲಕ್ಷಣಗಳನ್ನು ಹಂಚಿಕೊಂಡಷ್ಟೂ ಅವು ಇತ್ತೀಚೆಗೆ ಬೇರ್ಪಟ್ಟಿವೆ.","sw.same":"ಎರಡೂ ಆಯ್ಕೆಗಳು ಒಂದೇ: {A}. ಹೋಲಿಸಲು ಎರಡು ಬೇರೆ ಜೀವಿಗಳನ್ನು ಆರಿಸು.","sw.share1":"{A}, {B} — ಇವೆರಡೂ <b>{n}</b> ಹೊಸ ಲಕ್ಷಣವನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ ({f}), ಆದ್ದರಿಂದ ಅವುಗಳ ಅತಿ ಇತ್ತೀಚಿನ ಸಾಮಾನ್ಯ ಪೂರ್ವಜ <b>ಕವಲು ಬಿಂದು {i}</b>.","sw.shareN":"{A}, {B} — ಇವೆರಡೂ <b>{n}</b> ಹೊಸ ಲಕ್ಷಣಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ ({f}), ಆದ್ದರಿಂದ ಅವುಗಳ ಅತಿ ಇತ್ತೀಚಿನ ಸಾಮಾನ್ಯ ಪೂರ್ವಜ <b>ಕವಲು ಬಿಂದು {i}</b>.","sw.dna0":"ಇಲ್ಲಿ ಅವುಗಳ DNA ಭಿನ್ನವಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಅವು ಬೇರ್ಪಟ್ಟೇ ಇಲ್ಲ.","sw.dna":"ಅವುಗಳ DNA {d} % ಭಿನ್ನವಾಗಿದೆ. DNA ಪ್ರತಿ ದಶಲಕ್ಷ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 0.2 % ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ {d} ÷ 0.2 = <b>{t} ದಶಲಕ್ಷ ವರ್ಷಗಳ</b> ಹಿಂದೆ ಅವು ಬೇರ್ಪಟ್ಟವು.","sw.tryTree":"ಮಾಡಿ ನೋಡು: \"ಜೀವಿ 2\" ಬದಲಿಸಿ, ವೃಕ್ಷದ ಮೇಲೆ ಕೆಂಪು \"ಸಾಮಾನ್ಯ ಪೂರ್ವಜ\" ಗುರುತು ಸರಿಯುವುದನ್ನು ನೋಡು.","sw.barrier":"ಇಲ್ಲಿ ಅಡ್ಡಿ: {b}.","sw.species":"ಒಂದೇ ಬಗೆಯ ಎರಡು ಗುಂಪುಗಳು ಪರಸ್ಪರ ಸಂತಾನೋತ್ಪತ್ತಿ ನಿಲ್ಲಿಸಿದಾಗ ಹೊಸ <b>ಪ್ರಭೇದ</b> ಉಂಟಾಗುತ್ತದೆ. ನಂತರ ಪ್ರತಿ ಗುಂಪು ತನ್ನದೇ ರೀತಿಯಲ್ಲಿ ಬದಲಾಗುತ್ತದೆ.","sw.iso_geo":"ಬೆಟ್ಟ, ನದಿ ಅಥವಾ ಸಮುದ್ರ ಗುಂಪುಗಳನ್ನು ಬೇರೆಯಾಗಿ ಇಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ಸಂತಾನೋತ್ಪತ್ತಿಗೆ ಸೇರಲಾರವು.","sw.iso_beh":"ಅವು ಅಕ್ಕಪಕ್ಕದಲ್ಲೇ ವಾಸಿಸುತ್ತವೆ, ಆದರೆ ಒಂದರ ಹಾಡು ಅಥವಾ ನೃತ್ಯಕ್ಕೆ ಇನ್ನೊಂದು ಸ್ಪಂದಿಸುವುದಿಲ್ಲ.","sw.iso_time":"ಅವು ವರ್ಷದ ಬೇರೆ ಬೇರೆ ಸಮಯಗಳಲ್ಲಿ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಂದಿಗೂ ಬೆರೆಯುವುದಿಲ್ಲ.","sw.iso_hyb":"ಅವು ಜೊತೆಗೂಡಬಹುದು, ಆದರೆ ಹುಟ್ಟಿದ ಮರಿ ಮುಂದೆ ಮರಿ ಹಾಕಲಾರದು (ಹೇಸರಗತ್ತೆಯಂತೆ), ಆದ್ದರಿಂದ ಬೆರಕೆ ಅಲ್ಲೇ ನಿಲ್ಲುತ್ತದೆ.","sw.diffDone":"{g} ತಲೆಮಾರುಗಳು ಬೇರ್ಪಟ್ಟ ನಂತರ ಗುಂಪುಗಳು ಸುಮಾರು <b>{D} %</b> ಭಿನ್ನವಾಗಿವೆ. ಇಷ್ಟು ಸಾಕು: ಈಗ ಅವು <b>ಬೇರೆ ಪ್ರಭೇದಗಳು</b>.","sw.diffNot":"{g} ತಲೆಮಾರುಗಳು ಬೇರ್ಪಟ್ಟ ನಂತರ ಗುಂಪುಗಳು ಸುಮಾರು <b>{D} %</b> ಭಿನ್ನವಾಗಿವೆ. ಇನ್ನೂ ಸಾಲದು (ಈ ಮಾದರಿಗೆ 60 % ಬೇಕು): ಅವು <b>ಇನ್ನೂ</b> ಬೇರೆ ಪ್ರಭೇದಗಳು <b>ಅಲ್ಲ</b>.","sw.tryDone":"ಮಾಡಿ ನೋಡು: \"ಬೇರ್ಪಟ್ಟ ತಲೆಮಾರುಗಳು\" ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ಗುಂಪುಗಳು ಇನ್ನೂ ಬೇರೆ ಪ್ರಭೇದಗಳಾಗಿರದ ಸಮಯ ನೋಡು.","sw.tryNot":"ಮಾಡಿ ನೋಡು: ಗುಂಪುಗಳು ಬೇರೆ ಪ್ರಭೇದಗಳಾಗುವವರೆಗೆ \"ಬೇರ್ಪಟ್ಟ ತಲೆಮಾರುಗಳು\" ಸ್ಲೈಡರ್ ಏರಿಸು.",
  "short":"ಹಂಚಿಕೊಂಡ ಲಕ್ಷಣ → ಸಾಮಾನ್ಯ ಪೂರ್ವಜ","name":"ವಂಶಾವಳಿ ವೃಕ್ಷಗಳು, ಕ್ಲೇಡೋಗ್ರಾಮ್ ಮತ್ತು ಪ್ರಭೇದೀಕರಣ",
  "fsub":"ಪ್ರತಿ ಕವಲು ಬಿಂದು ಒಂದು ಸಾಮಾನ್ಯ ಪೂರ್ವಜ; ಹೆಚ್ಚು ಹೊಸ ಲಕ್ಷಣಗಳನ್ನು (ಅಥವಾ ಹೆಚ್ಚು ಆನುವಂಶಿಕ ಹೋಲಿಕೆ) ಹಂಚಿಕೊಳ್ಳುವ ಗುಂಪುಗಳು ಇತ್ತೀಚೆಗೆ ಬೇರ್ಪಟ್ಟವು",
  "idea":"ಕ್ಲೇಡೋಗ್ರಾಮ್ ಜೀವಿಗಳನ್ನು ಹಂಚಿಕೊಂಡ ಹೊಸ ಲಕ್ಷಣಗಳಿಂದ ಗುಂಪು ಮಾಡುತ್ತದೆ: ಪ್ರತಿ ಕವಲು ಬಿಂದು ಒಂದು ಸಾಮಾನ್ಯ ಪೂರ್ವಜ, ಹೆಚ್ಚು ಹೊಸ ಲಕ್ಷಣ ಹಂಚಿಕೊಳ್ಳುವ ಎರಡು ಗುಂಪುಗಳು ಇತ್ತೀಚೆಗೆ ಬೇರ್ಪಟ್ಟವು. ಆನುವಂಶಿಕ ವಸ್ತುವಿನ ವ್ಯತ್ಯಾಸಗಳು ಅದೇ ವೃಕ್ಷವನ್ನು, ಆಣ್ವಿಕ ಗಡಿಯಾರದಿಂದ ಕಾಲವನ್ನೂ ನೀಡುತ್ತವೆ. ಸಮುದಾಯಗಳು ಪರಸ್ಪರ ಸಂತಾನೋತ್ಪತ್ತಿ ನಿಲ್ಲಿಸಿದಾಗ ಹೊಸ ಪ್ರಭೇದಗಳು ರೂಪುಗೊಳ್ಳುತ್ತವೆ: ಬೆಟ್ಟ ಅಥವಾ ಸಮುದ್ರದಂತಹ ತಡೆ (ಭೌಗೋಳಿಕ), ಬೇರೆ ಹಾಡು ಅಥವಾ ಅಭ್ಯಾಸ (ನಡವಳಿಕೆ), ಬೇರೆ ಸಂತಾನ ಋತು (ಕಾಲಿಕ), ಅಥವಾ ಬಂಜೆ ಸಂಕರಗಳು (ಯುಗ್ಮಜ ನಂತರದ, ಹೇಸರಗತ್ತೆಯಂತೆ).",
  "p.m":"ನೋಟ","p.a":"ಜೀವಿ 1","p.b":"ಜೀವಿ 2","p.d":"ಆನುವಂಶಿಕ ವ್ಯತ್ಯಾಸ","p.iso":"ಬೇರ್ಪಡಿಸುವ ತಡೆ","p.g":"ಬೇರ್ಪಟ್ಟ ತಲೆಮಾರುಗಳು",
  "mode.tree":"ವೃಕ್ಷ","mode.spec":"ಪ್ರಭೇದೀಕರಣ",
  "ex.zoo":"🦁 ಮೃಗಾಲಯದ ಕಶೇರುಕಗಳು","ex.garden":"🌿 ತೋಟದ ಸಸ್ಯಗಳು","ex.apes":"🐒 ಮಾನವರು ಮತ್ತು ಚಿಂಪಾಂಜಿಗಳು (ಆಣ್ವಿಕ ಗಡಿಯಾರ)","ex.finches":"🐦 ಗಲಪಗೋಸ್ ಫಿಂಚ್‌ಗಳು","ex.mule":"🐴 ಕುದುರೆ, ಕತ್ತೆ ಮತ್ತು ಹೇಸರಗತ್ತೆ (ತೋಟ)","ex.crickets":"🦗 ಬೇರೆ ಹಾಡುಗಳ ಜೀರುಂಡೆಗಳು",
  "tz.lemur":"ಲೀಮರ್","tz.monkey":"ಕೋತಿ","tz.orang":"ಒರಾಂಗುಟಾನ್","tz.gorilla":"ಗೊರಿಲ್ಲಾ","tz.human":"ಮಾನವ","tr.grasp":"ಹಿಡಿಯುವ ಕೈಗಳು","tr.fwd":"ಮುಂದೆ ನೋಡುವ ಕಣ್ಣುಗಳು","tr.tail":"ಬಾಲವಿಲ್ಲ","tr.big":"ದೊಡ್ಡ ಮೆದುಳು","tr.biped":"ನೇರವಾಗಿ ನಡೆಯುವುದು",
  "tz.lamprey":"ಲ್ಯಾಂಪ್ರೆ","tz.shark":"ಶಾರ್ಕ್","tz.frog":"ಕಪ್ಪೆ","tz.lizard":"ಹಲ್ಲಿ","tz.mouse":"ಇಲಿ","tz.alga":"ಹಸಿರು ಪಾಚಿ","tz.moss":"ಮಾಸ್","tz.fern":"ಜರೀಗಿಡ","tz.pine":"ಪೈನ್","tz.mango":"ಮಾವು",
  "tr.vert":"ಬೆನ್ನುಮೂಳೆ","tr.jaws":"ದವಡೆಗಳು","tr.limbs":"ನಾಲ್ಕು ಕಾಲುಗಳು","tr.egg":"ಆಮ್ನಿಯಾನ್ ಮೊಟ್ಟೆ","tr.hair":"ಕೂದಲು ಮತ್ತು ಹಾಲು","tr.chl":"ಪತ್ರಹರಿತ್ತು","tr.embryo":"ನೆಲದ ಮೇಲೆ ಭ್ರೂಣ","tr.vasc":"ನಾಳ ಅಂಗಾಂಶ","tr.seed":"ಬೀಜಗಳು","tr.flower":"ಹೂವುಗಳು",
  "iso.geo":"ಭೌಗೋಳಿಕ ತಡೆ","iso.beh":"ಬೇರೆ ಹಾಡು ಅಥವಾ ಪ್ರಣಯ (ನಡವಳಿಕೆ)","iso.time":"ಬೇರೆ ಸಂತಾನ ಋತು (ಕಾಲಿಕ)","iso.hyb":"ಬಂಜೆ ಸಂಕರಗಳು (ಯುಗ್ಮಜ ನಂತರದ)",
  "isod.geo":"ಬೆಟ್ಟ, ನದಿ ಅಥವಾ ಸಮುದ್ರ ಸಮುದಾಯವನ್ನು ವಿಭಜಿಸುತ್ತದೆ; ಪ್ರತಿ ಅರ್ಧ ತನ್ನದೇ ರೀತಿ ಬದಲಾಗುತ್ತದೆ, ಕೊನೆಗೆ ಪರಸ್ಪರ ಸಂತಾನೋತ್ಪತ್ತಿ ಸಾಧ್ಯವಿಲ್ಲ.",
  "isod.beh":"ಗುಂಪುಗಳು ಅಕ್ಕಪಕ್ಕ ಇದ್ದರೂ ಒಂದರ ಪ್ರಣಯ ಹಾಡಿಗೆ ಇನ್ನೊಂದು ಸ್ಪಂದಿಸುವುದಿಲ್ಲ (ಯುಗ್ಮಜ ಪೂರ್ವ).",
  "isod.time":"ಗುಂಪುಗಳು ವರ್ಷದ ಬೇರೆ ಬೇರೆ ಸಮಯದಲ್ಲಿ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಲಿಂಗಾಣುಗಳು ಸಂಧಿಸುವುದೇ ಇಲ್ಲ (ಯುಗ್ಮಜ ಪೂರ್ವ).",
  "isod.hyb":"ಸಂಗಮ ನಡೆಯುತ್ತದೆ, ಆದರೆ ಸಂಕರ ದುರ್ಬಲ ಅಥವಾ ಬಂಜೆ, ಹೇಸರಗತ್ತೆಯಂತೆ (ಕುದುರೆ × ಕತ್ತೆ): ಜೀನ್‌ಗಳು ಮುಂದೆ ಹರಿಯುವುದಿಲ್ಲ (ಯುಗ್ಮಜ ನಂತರದ).",
  "pre":"ಯುಗ್ಮಜ ಪೂರ್ವ (ಸಂಗಮ ಅಥವಾ ಫಲೀಕರಣ ತಡೆಯುತ್ತದೆ)","post":"ಯುಗ್ಮಜ ನಂತರದ (ಸಂಕರ ದುರ್ಬಲ ಅಥವಾ ಬಂಜೆ)",
  "v.pair":"ಹೋಲಿಸಿದ ಜೀವಿಗಳು","v.shared":"ಹಂಚಿಕೊಂಡ ಹೊಸ ಲಕ್ಷಣಗಳು","v.mrca":"ಅತಿ ಇತ್ತೀಚಿನ ಸಾಮಾನ್ಯ ಪೂರ್ವಜ","v.node":"ಬಿಂದು","v.T":"ಬೇರ್ಪಟ್ಟದ್ದು ಸುಮಾರು","my":"ದಶಲಕ್ಷ ವರ್ಷಗಳ ಹಿಂದೆ","v.D":"ಗುಂಪುಗಳ ವ್ಯತ್ಯಾಸ","v.sp":"ಬೇರೆ ಪ್ರಭೇದಗಳೇ?","yes":"ಹೌದು","notyet":"ಇನ್ನೂ ಇಲ್ಲ",
  "t1":"{A} ಮತ್ತು {B} {n} ಹೊಸ ಲಕ್ಷಣಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ ({list}); ಅವುಗಳ ಅತಿ ಇತ್ತೀಚಿನ ಸಾಮಾನ್ಯ ಪೂರ್ವಜ ಬಿಂದು {k}.","t1same":"ಎರಡೂ ಆಯ್ಕೆಗಳು {A}: ಸಾಮಾನ್ಯ ಪೂರ್ವಜ ಕಂಡುಹಿಡಿಯಲು ಎರಡು ಬೇರೆ ಜೀವಿಗಳನ್ನು ಆರಿಸಿ.",
  "t2":"{d} % ಆನುವಂಶಿಕ ವ್ಯತ್ಯಾಸ ಮತ್ತು ದಶಲಕ್ಷ ವರ್ಷಕ್ಕೆ 0.2 % ಆಣ್ವಿಕ ಗಡಿಯಾರದಿಂದ, ಎರಡು ವಂಶಗಳು ಸುಮಾರು {T} ದಶಲಕ್ಷ ವರ್ಷಗಳ ಹಿಂದೆ ಬೇರ್ಪಟ್ಟವು.",
  "t3":"ಕೇಳಿ: ಕ್ಲೇಡೋಗ್ರಾಮ್‌ನಲ್ಲಿ ಕಪ್ಪೆ ಶಾರ್ಕ್‌ಗೆ ಹತ್ತಿರವೇ, ಇಲಿಗೇ? (ಅತಿ ಇತ್ತೀಚಿನ ಹಂಚಿಕೊಂಡ ಕವಲು ಬಿಂದುವಿನವರೆಗೆ ಹಿಂದಕ್ಕೆ ಎಣಿಸಿ.)",
  "t4":"ಕವಲುಗಳು ಬಿಂದುವಿನ ಸುತ್ತ ತಿರುಗಿದರೂ ವೃಕ್ಷ ಬದಲಾಗದು; ಸಂಬಂಧಗಳನ್ನು ಕವಲು ಬಿಂದುಗಳಿಂದ ಓದಿ, ಹೆಸರುಗಳ ಕ್ರಮದಿಂದಲ್ಲ.",
  "s1":"{iso}: {g} ತಲೆಮಾರುಗಳ ನಂತರ ಎರಡು ಗುಂಪುಗಳು ಸುಮಾರು {D} % ಬೇರೆಯಾಗಿವೆ.","s1y":"ಇನ್ನು ಪರಸ್ಪರ ಸಂತಾನೋತ್ಪತ್ತಿ ಸಾಧ್ಯವಿಲ್ಲ: ಎರಡು ಪ್ರಭೇದಗಳು.","s1n":"ಭೇಟಿಯಾದರೆ ಇನ್ನೂ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡಬಲ್ಲವು.",
  "s3":"ಕೇಳಿ: ಹೊಸ ಪ್ರಭೇದಗಳು ರೂಪುಗೊಳ್ಳಲು ತಡೆ ಜೀನ್ ಹರಿವನ್ನು ಏಕೆ ನಿಲ್ಲಿಸಬೇಕು?",
  "s4":"ಭೌಗೋಳಿಕ ಪ್ರಭೇದೀಕರಣಕ್ಕೆ ಭೌತಿಕ ತಡೆ ಬೇಕು; ಅದೇ ಸ್ಥಳದಲ್ಲೂ ಪ್ರಭೇದೀಕರಣ ಆಗಬಹುದು, ಉದಾ. ಸಸ್ಯಗಳಲ್ಲಿ ವರ್ಣತಂತು ಸಂಖ್ಯೆ ಬದಲಾದಾಗ.",
  "x.zoo":"ಮೃಗಾಲಯದಲ್ಲಿ ಇಲಿ ಮತ್ತು ಹಲ್ಲಿ ಆಮ್ನಿಯಾನ್ ಮೊಟ್ಟೆ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ; ಇಲಿಗೆ ಮಾತ್ರ ಕೂದಲು ಮತ್ತು ಹಾಲು, ಆದ್ದರಿಂದ ಸಸ್ತನಿಗಳು ಈ ವೃಕ್ಷದಲ್ಲಿ ಕೊನೆಗೆ ಬೇರ್ಪಡುತ್ತವೆ.",
  "x.garden":"ತೋಟದಲ್ಲಿ ಮಾಸ್‌ಗೆ ನೀರು ಸಾಗಿಸುವ ನಾಳಗಳಿಲ್ಲ; ಜರೀಗಿಡಕ್ಕೆ ಇವೆ, ಪೈನ್ ಬೀಜಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ, ಮಾವು ಹೂವು ಮತ್ತು ಹಣ್ಣು ಸೇರಿಸುತ್ತದೆ.",
  "x.apes":"ಮಾನವರು ಮತ್ತು ಚಿಂಪಾಂಜಿಗಳು ಸುಮಾರು 98.8 % ಆನುವಂಶಿಕ ವಸ್ತು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ: ಗಡಿಯಾರದ ಪ್ರಕಾರ ಸುಮಾರು 6 ದಶಲಕ್ಷ ವರ್ಷಗಳ ಹಿಂದೆ ಬೇರ್ಪಟ್ಟರು. ಅವರು ಸಂಬಂಧಿಗಳು, ಪೂರ್ವಜರಲ್ಲ.",
  "x.finches":"ಬೇರೆ ಬೇರೆ ಗಲಪಗೋಸ್ ದ್ವೀಪಗಳ ಡಾರ್ವಿನ್ ಫಿಂಚ್‌ಗಳು ಸಮುದ್ರದಿಂದ ಬೇರ್ಪಟ್ಟ ನಂತರ ಬೇರೆ ಆಹಾರಕ್ಕೆ ಬೇರೆ ಕೊಕ್ಕುಗಳನ್ನು ಬೆಳೆಸಿಕೊಂಡವು.",
  "x.mule":"ಹೇಸರಗತ್ತೆ (ಕುದುರೆ × ಕತ್ತೆ) ಬಲಿಷ್ಠ ಆದರೆ ಬಂಜೆ: ಕುದುರೆಗಳು ಮತ್ತು ಕತ್ತೆಗಳು ಬೇರೆ ಪ್ರಭೇದಗಳಾಗಿಯೇ ಉಳಿಯುತ್ತವೆ.",
  "x.crickets":"ಹೆಣ್ಣು ಜೀರುಂಡೆಗಳು ತಮ್ಮ ಪ್ರಭೇದದ ಹಾಡಿಗೆ ಮಾತ್ರ ಸ್ಪಂದಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಎರಡು ಪ್ರಭೇದಗಳು ಒಂದೇ ಹೊಲದಲ್ಲಿ ಬೆರೆಯದೆ ಇರುತ್ತವೆ.",
  "c.mrca":"ಸಾಮಾನ್ಯ ಪೂರ್ವಜ","c.sum":"{n} ಹಂಚಿಕೊಂಡ ಲಕ್ಷಣಗಳು · ಆನುವಂಶಿಕ ವ್ಯತ್ಯಾಸ {d} % → ಬೇರ್ಪಟ್ಟದ್ದು ≈ {T} ದಶಲಕ್ಷ ವರ್ಷಗಳ ಹಿಂದೆ","c.ssum":"{g} ತಲೆಮಾರುಗಳು → ವ್ಯತ್ಯಾಸ {D} %",
  "q1":"ಫಲಕದಲ್ಲಿ: {A} ಮತ್ತು {B}, ಆನುವಂಶಿಕ ವ್ಯತ್ಯಾಸ {d} %. ಅವು ಎಷ್ಟು ಹೊಸ ಲಕ್ಷಣ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ, ಯಾವಾಗ ಬೇರ್ಪಟ್ಟವು (ದಶಲಕ್ಷ ವರ್ಷಕ್ಕೆ 0.2 %)?",
  "s1a":"ಹಂಚಿಕೊಂಡ ಹೊಸ ಲಕ್ಷಣಗಳು: {n} ({list})",
  "a1":"{n} ಲಕ್ಷಣಗಳು; ಸುಮಾರು {T} ದಶಲಕ್ಷ ವರ್ಷಗಳ ಹಿಂದೆ",
  "q1s":"ಫಲಕದಲ್ಲಿ: {iso}, {g} ತಲೆಮಾರುಗಳ ನಂತರ. ಗುಂಪುಗಳು ಎಷ್ಟು ಬೇರೆಯಾಗಿವೆ, ಬೇರೆ ಪ್ರಭೇದಗಳೇ, ತಡೆ ಯುಗ್ಮಜ ಪೂರ್ವವೇ ನಂತರದ್ದೇ?",
  "q2":"ಎರಡು ಪ್ರಭೇದಗಳ ಆನುವಂಶಿಕ ವಸ್ತುವಿನಲ್ಲಿ {d} % ವ್ಯತ್ಯಾಸ. ದಶಲಕ್ಷ ವರ್ಷಕ್ಕೆ 0.2 % ಗಡಿಯಾರದಿಂದ ಅವು ಯಾವಾಗ ಬೇರ್ಪಟ್ಟವು?",
  "q3":"ವೃಕ್ಷದಲ್ಲಿ ಯಾವ ಎರಡು ಅತಿ ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು: {a}, {b} ಅಥವಾ {c}?",
  "s3a":"ಅವುಗಳಲ್ಲಿ ಎರಡು ಹಂಚಿಕೊಳ್ಳುವ ಅತಿ ಇತ್ತೀಚಿನ ಕವಲು ಬಿಂದು ಹುಡುಕಿ","s3b":"ಬಿಂದು {n} ನಂತರದ ಜೋಡಿ ಹೆಚ್ಚು ಲಕ್ಷಣ ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ",
  "q4.geo":"ಎರಡು ಅಳಿಲು ಸಮುದಾಯಗಳು ಕಣಿವೆಯ ಎರಡು ಬದಿಗಳಲ್ಲಿ ವಾಸಿಸುತ್ತವೆ, ಭೇಟಿಯಾಗುವುದೇ ಇಲ್ಲ. ಇದು ಯಾವ ವಿಧದ ಪ್ರತ್ಯೇಕತೆ?",
  "q4.beh":"ಎರಡು ಹಕ್ಕಿ ಪ್ರಭೇದಗಳು ಒಂದೇ ಕಾಡಿನಲ್ಲಿದ್ದರೂ ಒಂದರ ಪ್ರಣಯ ನೃತ್ಯವನ್ನು ಇನ್ನೊಂದು ಗಮನಿಸುವುದಿಲ್ಲ. ಇದು ಯಾವ ವಿಧದ ಪ್ರತ್ಯೇಕತೆ?",
  "q4.time":"ಒಂದು ಕಪ್ಪೆ ಪ್ರಭೇದ ವಸಂತದ ಆರಂಭದಲ್ಲಿ, ಅದರ ಹತ್ತಿರದ ಸಂಬಂಧಿ ಬೇಸಿಗೆಯ ಆರಂಭದಲ್ಲಿ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ. ಇದು ಯಾವ ವಿಧದ ಪ್ರತ್ಯೇಕತೆ?",
  "q4.hyb":"ಹುಲಿ ಮತ್ತು ಸಿಂಹಿಣಿಗೆ ಮರಿ ಹುಟ್ಟಬಹುದು, ಆದರೆ ಅದು ಸಾಮಾನ್ಯವಾಗಿ ಬಂಜೆ. ಇದು ಯಾವ ವಿಧದ ಪ್ರತ್ಯೇಕತೆ?",
  "s4a":"ತಡೆ ಫಲೀಕರಣಕ್ಕೆ ಮೊದಲು ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ, ನಂತರವೇ?",
  "q5":"ಕಶೇರುಕ ಕ್ಲೇಡೋಗ್ರಾಮ್‌ನಲ್ಲಿ {A} ಗೆ ಎಷ್ಟು ಹೊಸ ಲಕ್ಷಣಗಳಿವೆ?",
  "s5a":"ಅದರ ಕವಲಿನ ಕೆಳಗಿನ ಲಕ್ಷಣ ಗುರುತುಗಳನ್ನು ಎಣಿಸಿ"
 }
},
kw:{
  en:{law:["phylogen","cladogram","clade","common ancestor","speciation","reproductive isolation","allopatric","sympatric","molecular clock","derived trait"],
    ex:{zoo:["vertebrate","zoo","frog and mouse"],garden:["plants in a garden","moss","fern","mango"],apes:["chimpanzee","humans and chimp","molecular clock"],finches:["finch","galapagos","allopatric"],mule:["mule","sterile hybrid","postzygotic"],crickets:["cricket","mating song","behavioural isolation","behavioral isolation"]},
    phx:["phylogenetic","cladogram","speciation","reproductive isolation","common ancestor","molecular clock"],
    mspec:["speciation","isolation","hybrid","generations"],mtree:["cladogram","tree","common ancestor","molecular clock"],
    igeo:["allopatric","geographic","canyon","island"],ibeh:["behavioural","behavioral","song","courtship"],itime:["temporal","season"],ihyb:["sterile","postzygotic","mule"],gen:["generation"]},
  es:{law:["filogen","cladograma","ancestro común","especiación","aislamiento reproductivo","alopátrica","simpátrica","reloj molecular"],
    ex:{zoo:["vertebrados","zoológico"],garden:["plantas de un jardín","musgo","helecho"],apes:["chimpancé","reloj molecular"],finches:["pinzones","galápagos"],mule:["mula","híbrido estéril"],crickets:["grillos","canto"]},
    phx:["filogenético","cladograma","especiación","aislamiento reproductivo","ancestro común"],
    mspec:["especiación","aislamiento","híbrido","generaciones"],mtree:["cladograma","árbol","ancestro común"],
    igeo:["alopátrica","geográfica"," isla"],ibeh:["conductual","canto","cortejo"],itime:["temporal","época"],ihyb:["estéril","poscigótica","mula"],gen:["generacion"]},
  hi:{law:["जातिवृत्त","वंशवृक्ष","साझा पूर्वज","जाति उद्भवन","जनन पृथक्करण","आण्विक घड़ी"],
    ex:{zoo:["कशेरुकी","चिड़ियाघर"],garden:["बगीचे के पौधे","फ़र्न"],apes:["चिंपैंज़ी"],finches:["फिंच","गैलापागोस"],mule:["खच्चर","बंध्य संकर"],crickets:["झींगुर"]},
    phx:["जातिवृत्त","वंशवृक्ष","जाति उद्भवन","जनन पृथक्करण"],
    mspec:["जाति उद्भवन","पृथक्करण","संकर","पीढ़ि"],mtree:["वंशवृक्ष","साझा पूर्वज"],
    igeo:["भौगोलिक"],ibeh:["व्यवहारिक","गीत"],itime:["कालिक","ऋतु"],ihyb:["बंध्य","खच्चर"],gen:["पीढ़ि"]},
  te:{law:["జాతివృత్త","వంశవృక్ష","ఉమ్మడి పూర్వీకు","జాతుల ఉత్పత్తి","ప్రత్యుత్పత్తి వేర్పాటు","అణు గడియార"],
    ex:{zoo:["సకశేరుక","జంతుప్రదర్శనశాల"],garden:["తోటలోని మొక్క","ఫెర్న్"],apes:["చింపాంజీ"],finches:["ఫించ్","గాలపాగోస్"],mule:["కంచరగాడిద","వంధ్య సంకర"],crickets:["కీచురాళ్ళ"]},
    phx:["జాతివృత్త","వంశవృక్ష","జాతుల ఉత్పత్తి","ప్రత్యుత్పత్తి వేర్పాటు"],
    mspec:["జాతుల ఉత్పత్తి","వేర్పాటు","సంకర","తరాల"],mtree:["వంశవృక్ష","ఉమ్మడి పూర్వీకు"],
    igeo:["భౌగోళిక"],ibeh:["ప్రవర్తనా","పాట"],itime:["కాలిక"],ihyb:["వంధ్య","కంచరగాడిద"],gen:["తరాల"]},
  ta:{law:["இனவரலாற்று","கிளை வரைபட","பொது மூதாதை","சிற்றினமாக்கம்","இனப்பெருக்கத் தனிமைப்பாடு","மூலக்கூறுக் கடிகார"],
    ex:{zoo:["முதுகெலும்பி","காட்சிச்சாலை"],garden:["தோட்டத் தாவர","பெரணி"],apes:["சிம்பன்சி"],finches:["பிஞ்சு","கலாபகோஸ்"],mule:["கோவேறு கழுதை","மலட்டுக் கலப்பின"],crickets:["சுவர்க்கோழி"]},
    phx:["இனவரலாற்று","கிளை வரைபட","சிற்றினமாக்கம்","இனப்பெருக்கத் தனிமைப்பாடு"],
    mspec:["சிற்றினமாக்கம்","தனிமைப்பாடு","கலப்பின","தலைமுறை"],mtree:["கிளை வரைபட","பொது மூதாதை"],
    igeo:["புவியியல்"],ibeh:["நடத்தை","பாடல்"],itime:["இனப்பெருக்கக் காலம்"],ihyb:["மலட்டு","கோவேறு"],gen:["தலைமுறை"]},
  kn:{law:["ವಂಶಾವಳಿ","ವಂಶವೃಕ್ಷ","ಕ್ಲೇಡೋಗ್ರಾಮ್","ಸಾಮಾನ್ಯ ಪೂರ್ವಜ","ಪ್ರಭೇದೀಕರಣ","ಸಂತಾನೋತ್ಪತ್ತಿ ಪ್ರತ್ಯೇಕತೆ","ಆಣ್ವಿಕ ಗಡಿಯಾರ"],
    ex:{zoo:["ಕಶೇರುಕ","ಮೃಗಾಲಯ"],garden:["ತೋಟದ ಸಸ್ಯ","ಜರೀಗಿಡ"],apes:["ಚಿಂಪಾಂಜಿ"],finches:["ಫಿಂಚ್","ಗಲಪಗೋಸ್"],mule:["ಹೇಸರಗತ್ತೆ","ಬಂಜೆ ಸಂಕರ"],crickets:["ಜೀರುಂಡೆ"]},
    phx:["ವಂಶಾವಳಿ","ವಂಶವೃಕ್ಷ","ಪ್ರಭೇದೀಕರಣ","ಸಂತಾನೋತ್ಪತ್ತಿ ಪ್ರತ್ಯೇಕತೆ"],
    mspec:["ಪ್ರಭೇದೀಕರಣ","ಪ್ರತ್ಯೇಕತೆ","ಸಂಕರ","ತಲೆಮಾರು"],mtree:["ವಂಶವೃಕ್ಷ","ಸಾಮಾನ್ಯ ಪೂರ್ವಜ"],
    igeo:["ಭೌಗೋಳಿಕ"],ibeh:["ನಡವಳಿಕೆ","ಹಾಡು"],itime:["ಕಾಲಿಕ","ಋತು"],ihyb:["ಬಂಜೆ","ಹೇಸರಗತ್ತೆ"],gen:["ತಲೆಮಾರು"]}
}
});
})(window.TB);
