// The Living World: Taxonomy & Binomial Nomenclature — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick,rint,arrow}=TB;
const ID='livingworld', tx=TB.tr(ID);
// scientific names are Latin in every language: a word joiner every 2 letters keeps them whole on screen (not English words)
const J='⁠', L=s=>/^(hi|te|ta|kn)$/.test(document.documentElement.lang)?String(s).replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1'+J):String(s);   // joiners only where Latin names sit inside Indic text
const ORGS=['🥭','🧍','🪰','🌾'], OK=['mango','human','fly','wheat'];
// NCERT Class 11 Table 1.1 (organisms with their taxonomic categories); counts = rough number of known (described) species in each group
const TAX={
  mango:{g:['Plantae','Angiospermae','Dicotyledonae','Sapindales','Anacardiaceae','Mangifera','Mangifera indica'],n:[390000,300000,225000,6500,800,70,1]},
  human:{g:['Animalia','Chordata','Mammalia','Primata','Hominidae','Homo','Homo sapiens'],n:[1500000,70000,6500,500,8,1,1]},
  fly:{g:['Animalia','Arthropoda','Insecta','Diptera','Muscidae','Musca','Musca domestica'],n:[1500000,1200000,1000000,160000,5000,60,1]},
  wheat:{g:['Plantae','Angiospermae','Monocotyledonae','Poales','Poaceae','Triticum','Triticum aestivum'],n:[390000,300000,70000,23000,12000,25,1]}
};
const BIN=[['🦁','Panthera','leo'],['🐯','Panthera','tigris'],['🥔','Solanum','tuberosum'],['🍆','Solanum','melongena'],['🦚','Pavo','cristatus'],
  ['🐈','Felis','catus'],['🥭','Mangifera','indica'],['🌾','Triticum','aestivum'],['🧍','Homo','sapiens'],['🪰','Musca','domestica']];
// unknown values fall back to the default (mango, species)
const fix=p=>{ if(!ORGS.includes(p.org)) p.org=ORGS[0]; let k=+p.rank; if(!isFinite(k)) k=7; p.rank=clamp(Math.round(k),1,7); return p; };
const key=p=>OK[ORGS.indexOf(p.org)]||'mango';
const shared=(a,b)=>{ let n=0; while(n<7&&TAX[a].g[n]===TAX[b].g[n]) n++; return n; };
TB.topic({
id:ID, subj:'bio', ord:62, short:'Genus species',
hint:[],
// binomial / nomenclature / hierarchy / genus / herbarium words beat Classification of Living Things (whose words include taxonomy and kingdom)
route:[{kw:'lw',s:12}],
formula:'kingdom → phylum → class → order → family → genus → species',
params:{ org:{l:'p.org',choice:ORGS}, rank:{l:'p.rank',min:1,max:7,step:1} },
examples:[
  {id:'mango',set:{org:'🥭',rank:7}},
  {id:'human',set:{org:'🧍',rank:5}},
  {id:'herbarium',set:{org:'🌾',rank:6}},
  {id:'hierarchy',set:{org:'🪰',rank:1}}
],
calc(p){ fix(p); const k=key(p), T=TAX[k], i=p.rank-1; return {k,i,grp:T.g[i],n:T.n[i],bin:T.g[6],kg:T.g[0],nk:T.n[0],pct:T.n[i]/T.n[0]*100,d:7-p.rank}; },
vals(p,r){ return [[tx('v.org'),p.org+' '+tx('o.'+r.k)],[tx('v.bin'),L(r.bin)],[tx('p.rank'),r.i+1+' · '+tx('r.'+r.i)],[tx('v.grp'),L(r.grp)],
  [tx('v.n'),'≈ '+fmt(r.n)],[tx('v.pct'),fmt(r.pct)+' %'],[tx('v.d'),String(r.d)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], T=TAX[r.k], org=tx('o.'+r.k), rk=tx('r.'+r.i).toLowerCase(), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names and numbers are filled in with {placeholders}.
  out.push((['mango','human','herbarium','hierarchy'].includes(ex.id)?S('ex.'+ex.id):'')+' '+S('board',{org}));
  out.push(S('idea'));
  out.push(r.i===6?S('sp',{grp:L(r.grp)}):S('rank',{i:r.i+1,rk,org,grp:L(r.grp),n:fmt(r.n)}));
  out.push(r.i===0?S('kingdom',{nk:fmt(r.nk),d:r.d}):S(r.pct<0.1?'shareOne':'sharePct',{x:fmt(Math.round(r.nk/r.n)),pct:fmt(r.pct),kg:L(r.kg),nk:fmt(r.nk)})+' '+(r.d?S(r.d>1?'moreN':'more1',{d:r.d}):S('lowest')));
  out.push(S('name',{g:L(T.g[5]),s:L(r.bin.split(' ')[1])}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const org=tx('o.'+r.k);
  return [tx('t1',{org,bin:L(r.bin),rk:tx('r.'+r.i),grp:L(r.grp),n:fmt(r.n)}),
    r.i?tx('t2',{kg:L(r.kg),nk:fmt(r.nk),grp:L(r.grp),n:fmt(r.n),pct:fmt(r.pct),d:r.d}):tx('t2.k',{kg:L(r.kg),nk:fmt(r.nk)}),
    tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, tt=fin?0:t;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='mango'){ c.fillStyle='#c8e6c9'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,450,320,80);
    c.fillStyle='#6d4c41'; c.fillRect(155,270,26,190); c.fillStyle='#2e7d32'; [[168,220,110],[110,260,62],[226,260,62]].forEach(([x,y,R])=>{ c.beginPath(); c.arc(x,y,R,0,7); c.fill(); });
    for(let k=0;k<7;k++){ const x=95+k*25, y=250+(k%3)*28+Math.sin(tt*2+k)*3; c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y-14); c.lineTo(x,y-6); c.stroke();
      c.fillStyle=k%2?'#ffb300':'#9ccc65'; c.beginPath(); c.ellipse(x,y+4,8,11,0.3,0,7); c.fill(); } person(c,70,470,0.9,'#5e35b1'); }
  else if(id==='human'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,320,466); c.fillStyle='#1b5e20'; rr(c,40,100,250,120,8); c.fill();
    c.fillStyle='#e8f5e9'; c.font='700 22px '+CF; c.textAlign='center'; c.fillText(L('Homo sapiens'),165,150); c.fillRect(70,170,190,3);
    c.fillStyle='#a1887f'; c.fillRect(10,470,320,60);
    [[80,'#1e88e5'],[165,'#e53935'],[250,'#43a047']].forEach(([x,col],i)=>{ c.fillStyle='#8d6e63'; c.fillRect(x-35,420,70,10); person(c,x,470-(i===Math.floor(tt)%3?6:0),1.05,col); }); }
  else if(id==='herbarium'){ c.fillStyle='#e0f2f1'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,460,320,70);
    c.save(); c.translate(170,280); c.rotate(-0.05+0.02*Math.sin(tt)); c.fillStyle='#fffde7'; c.fillRect(-110,-170,220,320); c.strokeStyle='#bcaaa4'; c.lineWidth=2; c.strokeRect(-110,-170,220,320);
    c.strokeStyle='#827717'; c.lineWidth=3; c.beginPath(); c.moveTo(-10,100); c.quadraticCurveTo(0,-20,10,-140); c.stroke();
    c.fillStyle='#c0a040'; for(let k=0;k<7;k++){ c.beginPath(); c.ellipse(10-k*1.5+(k%2?7:-7),-140+k*14,6,9,k%2?0.6:-0.6,0,7); c.fill(); }
    c.strokeStyle='#9e9d24'; c.lineWidth=2; [[20,40,1],[0,10,-1],[10,70,-1]].forEach(([x,y,s])=>{ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(s*40,y-40,s*70,y-80); c.stroke(); });
    c.fillStyle='#fff'; c.fillRect(20,105,80,40); c.strokeStyle='#90a4ae'; c.strokeRect(20,105,80,40); c.fillStyle='#78909c'; for(let k=0;k<3;k++) c.fillRect(28,114+k*10,64-k*12,3); c.restore(); }
  else { c.fillStyle='#fff8e1'; c.fillRect(10,64,320,466); c.fillStyle='#bcaaa4'; c.fillRect(10,380,320,150); c.fillStyle='#795548'; c.fillRect(10,370,320,14);
    c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(170,365,80,16,0,0,7); c.fill(); c.font='36px '+CF; c.textAlign='center'; c.fillText('🍌🍞',170,358);
    c.font='28px '+CF; c.fillText('🪰',170+Math.cos(tt*2.3)*90,220+Math.sin(tt*3.1)*60); c.strokeStyle='rgba(120,120,120,0.5)'; c.lineWidth=1.5; c.setLineDash([3,5]);
    c.beginPath(); c.ellipse(170,210,90,60,0,0,7); c.stroke(); c.setLineDash([]); }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- right: the hierarchy ladder; bar width = log of the number of known species in the group
  c.fillStyle=THEME.panel; rr(c,340,64,610,466,14); c.fill();
  const T=TAX[r.k], k=r.i, cyc=fin?99:(tt%7)/0.6, show=Math.min(k,Math.floor(cyc)), y0=88, dy=60, lmax=Math.log10(2e6);
  for(let i=0;i<7;i++){ const y=y0+i*dy, on=i<=show, cur=i===k&&show===k, w=130+230*Math.log10(T.n[i]+1)/lmax;
    c.font='800 14px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=on?THEME.ink:THEME.muted; c.fillText(i+1+' · '+tx('r.'+i),352,y+20,112);
    c.fillStyle=cur?THEME.gold:on?THEME.vel:THEME.grid; c.globalAlpha=cur?0.9:on?0.55:1; rr(c,470,y+4,w,32,8); c.fill(); c.globalAlpha=1;
    if(cur){ c.strokeStyle=THEME.gold; c.lineWidth=3; rr(c,468,y+2,w+4,36,9); c.stroke(); }
    c.fillStyle=on?THEME.ink:THEME.muted; c.font=(i>=5?'italic ':'')+'800 14px '+CF; c.fillText(L(T.g[i]),478,y+20,Math.max(60,w-10));
    c.textAlign='right'; c.font='700 13px '+CF; c.fillStyle=on?THEME.ink:THEME.muted; c.fillText('≈ '+fmt(T.n[i]),928,y+20,92); }
  // the organism walks down the ladder to the chosen rank
  const yy=y0+Math.min(k,cyc)*dy+20; c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(p.org,455-((fin?0:Math.sin(tt*6))*3),yy);
  c.textBaseline='alphabetic';
  arrow(c,944,y0+40,944,y0+6*dy-2,THEME.muted,null,2);
  readout(c,[L(r.bin)+' · '+tx('r.'+k)+': '+L(r.grp),tx('c.n',{n:fmt(r.n)})],560,6);
  label(c,tx('c.more'),645,520,THEME.muted,12);
},
problems(p,r,ex){ fix(p); const org=tx('o.'+r.k);
  const cur={from:true,q:tx('q1',{org,rk:tx('r.'+r.i)}),steps:[tx('s1a',{rk:tx('r.'+r.i),grp:L(r.grp)}),tx('s1b',{k:r.i+1,d:r.d})],ans:tx('a1',{grp:L(r.grp),d:r.d})};
  const b=pick(BIN), v=pick([0,1,2]), bad=v===0?(b[1]+' '+b[2]).toUpperCase():v===1?b[1].toLowerCase()+' '+b[2][0].toUpperCase()+b[2].slice(1):b[2]+' '+b[1];
  const q2={q:tx('q2',{e:b[0],bad:L(bad)}),steps:[tx('s2a',{g:L(b[1])}),tx('s2b',{s:L(b[2])})],ans:L(b[1]+' '+b[2])};
  const f=rint(3,9), g=rint(2,6), s=rint(2,5);
  const q3={q:tx('q3',{f,g,s}),steps:[tx('s3a',{f,g,x:f*g}),`${f*g} × ${s} = ${f*g*s}`],ans:tx('a3',{x:f*g*s,y:f*g})};
  const pr=pick([['human','fly'],['mango','wheat'],['human','mango'],['fly','wheat'],['wheat','human']]), n=shared(pr[0],pr[1]);
  const q4={q:tx('q4',{a:tx('o.'+pr[0]),b:tx('o.'+pr[1])}),steps:[tx('s4a',{a:L(TAX[pr[0]].g.slice(0,3).join(' › ')),b:L(TAX[pr[1]].g.slice(0,3).join(' › '))}),
    n?tx('s4b',{n,rk:tx('r.'+(n-1)),grp:L(TAX[pr[0]].g[n-1])}):tx('s4c')],ans:n?tx('a4',{n,rk:tx('r.'+(n-1)),grp:L(TAX[pr[0]].g[n-1])}):tx('a4.0')};
  const k5=pick(['garden','museum','zoo','flora']);
  const q5={q:tx('q5.'+k5),steps:[tx('s5a'),tx('aidw.'+k5)],ans:tx('aid.'+k5)};
  const n6=rint(4,16);
  const q6={q:tx('q6',{n:n6}),steps:[tx('s6a',{n:n6}),`${n6} − 1 = ${n6-1}`],ans:tx('a6',{x:n6-1})};
  const k7=pick(['crystal','mule','metab','sense']);
  const q7={q:tx('q7.'+k7),steps:[tx('s7a'),tx('s7.'+k7)],ans:tx(k7==='crystal'||k7==='mule'?'a7.n':'a7.y')};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const K=x.KW||{};
  const o=K.o||{}; let hit=null; OK.forEach((k,i)=>{ if(!hit&&x.has(q,o[k]||[])) hit=i; });
  if(hit!=null) setP('org',ORGS[hit],ORGS[hit]+' '+tx('o.'+OK[hit]));
  const rk=K.rk||{}; let best=-1, at=1e9;
  for(let i=6;i>=0;i--){ (rk['r'+(i+1)]||[]).forEach(w=>{ const j=q.indexOf(w); if(j>=0&&(j<at||(j===at&&i>best))){ at=j; best=i; } }); }
  if(best>=0) setP('rank',best+1,(best+1)+' · '+tx('r.'+best));
  else { const n=nums.filter(n=>!n.kind&&n.v>=1&&n.v<=7&&Number.isInteger(n.v)); if(n.length===1){ setP('rank',n[0].v,n[0].v+' · '+tx('r.'+(n[0].v-1))); n[0].kind='used'; } } },
tests:[
  ["en","binomial nomenclature: the mango's scientific name, Mangifera indica, at species level","mango",{"org":"🥭","rank":7}],
  ["en","Homo sapiens: humans in the family Hominidae, taxonomic hierarchy","human",{"org":"🧍","rank":5}],
  ["en","school herbarium sheet of wheat: which genus? Triticum","herbarium",{"org":"🌾","rank":6}],
  ["en","taxonomic hierarchy of the housefly from kingdom down, Musca domestica","hierarchy",{"org":"🪰","rank":1}],
  ["es","nomenclatura binomial del mango, Mangifera indica, nivel de especie","mango",{"org":"🥭","rank":7}],
  ["es","herbario escolar: hoja de trigo, ¿qué género?","herbarium",{"org":"🌾","rank":6}],
  ["hi","द्विनाम पद्धति: आम का वैज्ञानिक नाम, जाति स्तर","mango",{"org":"🥭","rank":7}],
  ["hi","घरेलू मक्खी का वर्गिकी पदानुक्रम, जगत से","hierarchy",{"org":"🪰","rank":1}],
  ["te","మనిషి శాస్త్రీయ నామం: కుటుంబం స్థాయి, ద్వినామ నామకరణ","human",{"org":"🧍","rank":5}],
  ["te","పాఠశాల హెర్బేరియం: గోధుమ మొక్క, ప్రజాతి","herbarium",{"org":"🌾","rank":6}],
  ["ta","இருசொற் பெயரிடுதல்: மாம்பழத்தின் அறிவியல் பெயர், சிற்றினம்","mango",{"org":"🥭","rank":7}],
  ["ta","வீட்டு ஈயின் வகைப்பாட்டு படிநிலை, உலகம் முதல்","hierarchy",{"org":"🪰","rank":1}],
  ["kn","ಹರ್ಬೇರಿಯಂ ಹಾಳೆ: ಗೋಧಿ ಸಸ್ಯದ ಜಾತಿ, ವೈಜ್ಞಾನಿಕ ಹೆಸರು","herbarium",{"org":"🌾","rank":6}],
  ["kn","ಮಾನವನ ದ್ವಿನಾಮ ನಾಮಕರಣ: ಕುಟುಂಬ ಮಟ್ಟ","human",{"org":"🧍","rank":5}]
],
i18n:{
 en:{
   "sw.ex.mango":"In a mango orchard, we want the proper name of what grows there.","sw.ex.human":"In biology class, we find where humans belong among living things.","sw.ex.herbarium":"A school herbarium keeps dried plants on sheets, each with its name.","sw.ex.hierarchy":"A housefly lands in the kitchen. Where does it fit among living things?","sw.board":"The board shows the <b>{org}</b>.","sw.idea":"<b>Classification</b> sorts living things into groups inside groups, like an address: country → state → city → street → house. Biology uses 7 levels (ranks): kingdom, phylum, class, order, family, genus, species.","sw.sp":"At rank 7 (species) the group is just one kind of living thing: <b>{grp}</b>.","sw.rank":"At rank {i} ({rk}) the {org} is in <b>{grp}</b>, a group of about {n} known species.","sw.kingdom":"This is the whole kingdom: the biggest group, with about {nk} species. There are {d} steps down to the species.","sw.shareOne":"That is only about 1 in {x} of its kingdom {kg} (about {nk} species).","sw.sharePct":"That is {pct} % of its kingdom {kg} (about {nk} species).","sw.more1":"{d} more step down to species: each step has fewer members, more alike.","sw.moreN":"{d} more steps down to species: each step has fewer members, more alike.","sw.lowest":"You cannot go lower than species.","sw.name":"Its scientific name has 2 parts: genus <i>{g}</i> (capital letter) + species <i>{s}</i> (small letter).","sw.try":"Try it: move the rank slider from 1 to 7 and watch the \"known species in this group\" number shrink.",
  "t5":"What is living? Growth and reproduction are not defining: crystals grow, and a mule or a worker bee cannot reproduce. Metabolism, cellular organisation and consciousness (sensing and responding to the surroundings) are found in every living thing and in nothing non-living, so they define life.",
  "t6":"Taxonomic aids: a herbarium (dried, pressed plant sheets), botanical gardens (Indian Botanic Garden, Howrah), museums (preserved specimens), zoological parks (live wild animals), keys (paired contrasting statements), and written aids: flora, manuals, monographs and catalogues.",
  "q5.garden":"A college keeps living plants of many species in labelled beds for identification. Which taxonomic aid is it?",
  "q5.museum":"Specimens are kept in jars of preservative, and insects are pinned in boxes after drying. Which taxonomic aid is it?",
  "q5.zoo":"Wild animals are kept alive in protected, near-natural surroundings so their habits can be studied. Which taxonomic aid is it?",
  "q5.flora":"A book gives the actual account of all the plant species of one region, with an index. Which taxonomic aid is it?",
  "s5a":"Clue: living or preserved? plants or animals? a place or a book?",
  "aidw.garden":"Living plants grown for reference and identification",
  "aidw.museum":"Preserved and dried specimens kept for study",
  "aidw.zoo":"Live wild animals in near-natural surroundings",
  "aidw.flora":"A written record of the plants of one area",
  "aid.garden":"botanical garden",
  "aid.museum":"museum",
  "aid.zoo":"zoological park",
  "aid.flora":"flora",
  "q6":"A dichotomous key must separate {n} species. Each couplet (a pair of contrasting statements) splits one group into two. How many couplets are needed?",
  "s6a":"Start with 1 group and end with {n} groups: each couplet adds one group",
  "a6":"{x} couplets",
  "q7.crystal":"A salt crystal in a saturated solution grows bigger. Is growth a defining property of life?",
  "q7.mule":"A mule is alive but cannot reproduce. Is reproduction a defining property of life?",
  "q7.metab":"A dead leaf has cells but no chemical reactions go on inside it. Is metabolism a defining property of life?",
  "q7.sense":"A plant bends towards light and a touch-me-not folds its leaves. Is consciousness (responding to surroundings) a defining property?",
  "s7a":"A defining property is found in all living things and in nothing non-living",
  "s7.crystal":"Non-living things (crystals, mountains) also grow by adding material",
  "s7.mule":"Mules, worker bees and sterile people are living but do not reproduce",
  "s7.metab":"Every living cell carries out metabolism; nothing non-living does",
  "s7.sense":"All organisms sense and respond to light, water, temperature or other organisms",
  "a7.y":"Yes, it is defining",
  "a7.n":"No, not defining",
  "name":"The Living World: Taxonomy & Binomial Nomenclature","short":"Genus species",
  "fsub":"every species gets a two-part Latin name; going down the hierarchy, each group has fewer members that share more characters",
  "idea":"Taxonomy is the science of identifying, naming and classifying living things. Each species has a scientific name in two parts (binomial nomenclature, Linnaeus): the genus, with a capital letter, then the specific epithet in small letters, printed in italics. Species are grouped into ever larger categories: genus, family, order, class, phylum (division in plants) and kingdom. This is the taxonomic hierarchy.",
  "p.org":"organism","p.rank":"rank (1 = kingdom, 7 = species)",
  "ex.mango":"🥭 Naming the mango in an orchard","ex.human":"🧍 Humans: Homo sapiens in class","ex.herbarium":"🌾 Wheat sheet in a school herbarium","ex.hierarchy":"🪰 Housefly: kingdom to species",
  "o.mango":"mango","o.human":"human","o.fly":"housefly","o.wheat":"wheat",
  "r.0":"Kingdom","r.1":"Phylum (Division)","r.2":"Class","r.3":"Order","r.4":"Family","r.5":"Genus","r.6":"Species",
  "v.org":"organism","v.bin":"scientific name","v.grp":"group at this rank","v.n":"known species in the group","v.pct":"share of its kingdom","v.d":"ranks below, down to species",
  "t1":"The {org} ({bin}) at the rank {rk} belongs to {grp}, a group of about {n} known species.",
  "t2":"Kingdom {kg} has about {nk} species; {grp} has about {n}, only {pct} % of them. {d} more steps down to the species, where only one kind is left and members share the most characters.",
  "t2.k":"The kingdom is the top rank: {kg} holds about {nk} known species, linked only by a few basic characters. Move the rank down to see the groups shrink.",
  "t3.mango":"Local names differ (aam, mamidi, maanga, maavu) but scientists everywhere write Mangifera indica: Mangifera is the genus, indica the specific epithet.",
  "t3.human":"We are Homo sapiens. Our genus Homo has only one living species, and our family Hominidae is the great apes. Handwritten names are underlined, printed names are in italics.",
  "t3.herbarium":"A herbarium keeps dried, pressed plants on sheets with labels: name, family, place and date of collection and collector. It is a store-house for taxonomists.",
  "t3.hierarchy":"Housefly and human share only the kingdom Animalia: from phylum down they are in different groups. The fewer ranks two organisms share, the less related they are.",
  "t4":"Ask: why is a scientific name better than a local name? And which rank is more closely related: two members of one family or two members of one order?",
  "c.set.mango":"Farm: a mango orchard","c.set.human":"School: a biology class","c.set.herbarium":"School lab: herbarium sheet","c.set.hierarchy":"Kitchen: a housefly",
  "c.n":"≈ {n} known species in this group","c.more":"down the ladder: fewer species, more shared characters",
  "q1":"On the board: the {org} at the rank {rk}. Name its group at this rank, and count the ranks below it down to the species.",
  "s1a":"{rk}: {grp}","s1b":"species is rank 7, so 7 − {k} = {d}","a1":"{grp}; {d} ranks below",
  "q2":"For {e} a student wrote \"{bad}\". Write the scientific name correctly.",
  "s2a":"Genus first, starting with a capital letter: {g}","s2b":"Specific epithet second, all small letters: {s}; print in italics (underline each word when handwritten)",
  "q3":"A herbarium has {f} families. Each family has {g} genera, and each genus {s} species with one sheet each. How many genera and how many sheets are there?",
  "s3a":"genera = {f} × {g} = {x}","a3":"{y} genera; {x} sheets",
  "q4":"Up to which rank are the {a} and the {b} in the same group?",
  "s4a":"Compare from the top: {a} and {b}","s4b":"They share the first {n} rank(s); the lowest shared rank is {rk}: {grp}","s4c":"Their kingdoms already differ, so they share no rank",
  "a4":"{n} rank(s), down to {rk} ({grp})","a4.0":"none: different kingdoms"
 },
 es:{
   "sw.ex.mango":"En un huerto de mangos queremos el nombre correcto de lo que crece allí.","sw.ex.human":"En clase de biología buscamos dónde encajan los humanos entre los seres vivos.","sw.ex.herbarium":"El herbario de un colegio guarda plantas secas en hojas, cada una con su nombre.","sw.ex.hierarchy":"Una mosca doméstica se posa en la cocina. ¿Dónde encaja entre los seres vivos?","sw.board":"El tablero muestra: <b>{org}</b>.","sw.idea":"La <b>clasificación</b> ordena los seres vivos en grupos dentro de grupos, como una dirección: país → región → ciudad → calle → casa. La biología usa 7 niveles (categorías): reino, filo, clase, orden, familia, género, especie.","sw.sp":"En la categoría 7 (especie) el grupo es una sola clase de ser vivo: <b>{grp}</b>.","sw.rank":"En la categoría {i} ({rk}), {org} está en <b>{grp}</b>, un grupo de unas {n} especies conocidas.","sw.kingdom":"Este es el reino entero: el grupo más grande, con unas {nk} especies. Hay {d} pasos hasta la especie.","sw.shareOne":"Eso es solo 1 de cada {x} de su reino {kg} (unas {nk} especies).","sw.sharePct":"Eso es el {pct} % de su reino {kg} (unas {nk} especies).","sw.more1":"Falta {d} paso hasta la especie: en cada paso hay menos miembros, más parecidos.","sw.moreN":"Faltan {d} pasos hasta la especie: en cada paso hay menos miembros, más parecidos.","sw.lowest":"No se puede bajar más que la especie.","sw.name":"Su nombre científico tiene 2 partes: género <i>{g}</i> (con mayúscula) + especie <i>{s}</i> (con minúscula).","sw.try":"Pruébalo: mueve el control de categoría de 1 a 7 y mira cómo se encoge el número de \"especies conocidas del grupo\".",
  "t5":"¿Qué es estar vivo? El crecimiento y la reproducción no son definitorios: los cristales crecen, y una mula o una abeja obrera no se reproducen. El metabolismo, la organización celular y la conciencia (percibir el entorno y responder) están en todo ser vivo y en nada inerte, así que definen la vida.",
  "t6":"Ayudas taxonómicas: el herbario (pliegos de plantas secas y prensadas), los jardines botánicos (Jardín Botánico Indio de Howrah), los museos (ejemplares conservados), los parques zoológicos (animales salvajes vivos), las claves (pares de enunciados opuestos) y ayudas escritas: flora, manuales, monografías y catálogos.",
  "q5.garden":"Una universidad mantiene plantas vivas de muchas especies en parterres con etiqueta para identificarlas. ¿Qué ayuda taxonómica es?",
  "q5.museum":"Los ejemplares se guardan en frascos con conservante, y los insectos se clavan con alfileres en cajas tras secarlos. ¿Qué ayuda taxonómica es?",
  "q5.zoo":"Animales salvajes viven protegidos en un entorno casi natural para estudiar sus hábitos. ¿Qué ayuda taxonómica es?",
  "q5.flora":"Un libro describe todas las especies de plantas de una región, con un índice. ¿Qué ayuda taxonómica es?",
  "s5a":"Pista: ¿vivo o conservado? ¿plantas o animales? ¿un lugar o un libro?",
  "aidw.garden":"Plantas vivas cultivadas como referencia para identificar",
  "aidw.museum":"Ejemplares conservados y secos para estudiar",
  "aidw.zoo":"Animales salvajes vivos en un entorno casi natural",
  "aidw.flora":"Un registro escrito de las plantas de una zona",
  "aid.garden":"jardín botánico",
  "aid.museum":"museo",
  "aid.zoo":"parque zoológico",
  "aid.flora":"flora",
  "q6":"Una clave dicotómica debe separar {n} especies. Cada par de enunciados opuestos divide un grupo en dos. ¿Cuántos pares hacen falta?",
  "s6a":"Se empieza con 1 grupo y se acaba con {n}: cada par añade un grupo",
  "a6":"{x} pares",
  "q7.crystal":"Un cristal de sal en una disolución saturada se hace más grande. ¿Es el crecimiento una propiedad que define la vida?",
  "q7.mule":"Una mula está viva pero no puede reproducirse. ¿Es la reproducción una propiedad que define la vida?",
  "q7.metab":"Una hoja muerta tiene células, pero dentro ya no ocurren reacciones químicas. ¿Es el metabolismo una propiedad que define la vida?",
  "q7.sense":"Una planta se curva hacia la luz y la mimosa pliega sus hojas al tocarla. ¿Es la conciencia (responder al entorno) una propiedad que define la vida?",
  "s7a":"Una propiedad definitoria está en todos los seres vivos y en nada inerte",
  "s7.crystal":"Las cosas inertes (cristales, montañas) también crecen al añadir material",
  "s7.mule":"Mulas, abejas obreras y personas estériles están vivas y no se reproducen",
  "s7.metab":"Toda célula viva tiene metabolismo; nada inerte lo tiene",
  "s7.sense":"Todos los organismos perciben la luz, el agua, la temperatura u otros seres y responden",
  "a7.y":"Sí, la define",
  "a7.n":"No, no la define",
  "name":"El mundo vivo: taxonomía y nomenclatura binomial","short":"Género especie",
  "fsub":"cada especie tiene un nombre latino de dos partes; al bajar en la jerarquía, cada grupo tiene menos miembros que comparten más caracteres",
  "idea":"La taxonomía es la ciencia que identifica, nombra y clasifica a los seres vivos. Cada especie tiene un nombre científico de dos partes (nomenclatura binomial, Linneo): el género, con mayúscula, y luego el epíteto específico en minúsculas, impreso en cursiva. Las especies se agrupan en categorías cada vez mayores: género, familia, orden, clase, filo (división en plantas) y reino. Esta es la jerarquía taxonómica.",
  "p.org":"organismo","p.rank":"categoría (1 = reino, 7 = especie)",
  "ex.mango":"🥭 Nombrar el mango en un huerto","ex.human":"🧍 Humanos: Homo sapiens en clase","ex.herbarium":"🌾 Hoja de trigo en un herbario escolar","ex.hierarchy":"🪰 Mosca doméstica: del reino a la especie",
  "o.mango":"árbol de mango","o.human":"ser humano","o.fly":"mosca doméstica","o.wheat":"trigo",
  "r.0":"Reino","r.1":"Filo (División)","r.2":"Clase","r.3":"Orden","r.4":"Familia","r.5":"Género","r.6":"Especie",
  "v.org":"organismo","v.bin":"nombre científico","v.grp":"grupo en esta categoría","v.n":"especies conocidas del grupo","v.pct":"parte de su reino","v.d":"categorías debajo, hasta la especie",
  "t1":"El {org} ({bin}) en la categoría {rk} pertenece a {grp}, un grupo de unas {n} especies conocidas.",
  "t2":"El reino {kg} tiene unas {nk} especies; {grp} tiene unas {n}, solo el {pct} % de ellas. Faltan {d} pasos hasta la especie, donde queda un solo tipo y los miembros comparten más caracteres.",
  "t2.k":"El reino es la categoría más alta: {kg} reúne unas {nk} especies conocidas, unidas solo por unos pocos caracteres básicos. Baja la categoría para ver cómo se encogen los grupos.",
  "t3.mango":"Los nombres locales cambian (aam, mamidi, maanga, maavu), pero los científicos de todo el mundo escriben Mangifera indica: Mangifera es el género e indica el epíteto específico.",
  "t3.human":"Somos Homo sapiens. Nuestro género Homo tiene una sola especie viva y nuestra familia Hominidae son los grandes simios. A mano el nombre se subraya; impreso va en cursiva.",
  "t3.herbarium":"Un herbario guarda plantas secas y prensadas en hojas con etiqueta: nombre, familia, lugar y fecha de recogida y recolector. Es un almacén para los taxónomos.",
  "t3.hierarchy":"La mosca doméstica y el ser humano solo comparten el reino Animalia: desde el filo están en grupos distintos. Cuantas menos categorías comparten dos organismos, menos emparentados están.",
  "t4":"Pregunta: ¿por qué un nombre científico es mejor que un nombre local? ¿Y qué están más emparentados: dos miembros de una familia o dos de un orden?",
  "c.set.mango":"Granja: un huerto de mangos","c.set.human":"Escuela: clase de biología","c.set.herbarium":"Laboratorio: hoja de herbario","c.set.hierarchy":"Cocina: una mosca",
  "c.n":"≈ {n} especies conocidas en este grupo","c.more":"al bajar: menos especies, más caracteres comunes",
  "q1":"En la pizarra: el {org} en la categoría {rk}. Nombra su grupo en esa categoría y cuenta las categorías que hay debajo hasta la especie.",
  "s1a":"{rk}: {grp}","s1b":"la especie es la categoría 7: 7 − {k} = {d}","a1":"{grp}; {d} categorías debajo",
  "q2":"Para {e} un alumno escribió \"{bad}\". Escribe bien el nombre científico.",
  "s2a":"Primero el género, con mayúscula inicial: {g}","s2b":"Después el epíteto específico, todo en minúsculas: {s}; impreso en cursiva (a mano, subraya cada palabra)",
  "q3":"Un herbario tiene {f} familias. Cada familia tiene {g} géneros y cada género {s} especies, con una hoja cada una. ¿Cuántos géneros y cuántas hojas hay?",
  "s3a":"géneros = {f} × {g} = {x}","a3":"{y} géneros; {x} hojas",
  "q4":"¿Hasta qué categoría están el {a} y el {b} en el mismo grupo?",
  "s4a":"Compara desde arriba: {a} y {b}","s4b":"Comparten las primeras {n} categorías; la más baja común es {rk}: {grp}","s4c":"Ya el reino es distinto, así que no comparten ninguna categoría",
  "a4":"{n} categorías, hasta {rk} ({grp})","a4.0":"ninguna: reinos distintos"
 },
 hi:{
   "sw.ex.mango":"आम के बाग़ में, हम वहाँ उगने वाली चीज़ का सही नाम जानना चाहते हैं।","sw.ex.human":"जीव विज्ञान की कक्षा में, हम पता करते हैं कि जीवों में मनुष्य कहाँ आते हैं।","sw.ex.herbarium":"स्कूल का हर्बेरियम सूखे पौधों को कागज़ों पर रखता है, हर एक पर उसका नाम।","sw.ex.hierarchy":"एक घरेलू मक्खी रसोई में बैठती है। जीवों में यह कहाँ आती है?","sw.board":"बोर्ड पर <b>{org}</b> है।","sw.idea":"<b>वर्गीकरण</b> जीवों को समूहों के अंदर समूहों में बाँटता है, पते की तरह: देश → राज्य → शहर → गली → घर। जीव विज्ञान 7 स्तर (संवर्ग) इस्तेमाल करता है: जगत, संघ, वर्ग, गण, कुल, वंश, जाति।","sw.sp":"संवर्ग 7 (जाति) पर समूह केवल एक तरह का जीव है: <b>{grp}</b>।","sw.rank":"संवर्ग {i} ({rk}) पर {org} <b>{grp}</b> में है, लगभग {n} ज्ञात जातियों का समूह।","sw.kingdom":"यह पूरा जगत है: सबसे बड़ा समूह, लगभग {nk} जातियों वाला। जाति तक {d} कदम नीचे हैं।","sw.shareOne":"यह अपने जगत {kg} (लगभग {nk} जातियाँ) का केवल लगभग {x} में 1 है।","sw.sharePct":"यह अपने जगत {kg} (लगभग {nk} जातियाँ) का {pct} % है।","sw.more1":"जाति तक {d} कदम और नीचे: हर कदम पर सदस्य कम और ज़्यादा मिलते-जुलते होते हैं।","sw.moreN":"जाति तक {d} कदम और नीचे: हर कदम पर सदस्य कम और ज़्यादा मिलते-जुलते होते हैं।","sw.lowest":"जाति से नीचे नहीं जा सकते।","sw.name":"इसके वैज्ञानिक नाम के 2 भाग हैं: वंश <i>{g}</i> (बड़ा अक्षर) + जाति <i>{s}</i> (छोटा अक्षर)।","sw.try":"करके देखो: संवर्ग स्लाइडर को 1 से 7 तक खिसकाओ और देखो \"समूह में ज्ञात जातियाँ\" संख्या घटती है।",
  "t5":"जीवित क्या है? वृद्धि और जनन परिभाषित करने वाले लक्षण नहीं हैं: क्रिस्टल भी बढ़ते हैं, और खच्चर या श्रमिक मधुमक्खी जनन नहीं करते। उपापचय, कोशिकीय संगठन और चेतना (परिवेश को अनुभव कर अनुक्रिया करना) हर जीव में होते हैं और किसी निर्जीव में नहीं, इसलिए ये जीवन को परिभाषित करते हैं।",
  "t6":"वर्गिकी सहायक साधन: हर्बेरियम (सूखे, दबाए पौधों की शीटें), वनस्पति उद्यान (भारतीय वनस्पति उद्यान, हावड़ा), संग्रहालय (परिरक्षित नमूने), प्राणी उद्यान (जीवित वन्य जंतु), कुंजी (विपरीत कथनों के जोड़े), और लिखित साधन: फ्लोरा, मैनुअल, मोनोग्राफ और सूचीपत्र।",
  "q5.garden":"एक महाविद्यालय पहचान के लिए अनेक जातियों के जीवित पौधे लेबल लगी क्यारियों में रखता है। यह कौन-सा वर्गिकी साधन है?",
  "q5.museum":"नमूने परिरक्षक द्रव के जारों में रखे जाते हैं, और कीटों को सुखाकर बक्सों में पिन से लगाया जाता है। यह कौन-सा वर्गिकी साधन है?",
  "q5.zoo":"वन्य जंतुओं को सुरक्षित, प्राकृतिक जैसे परिवेश में जीवित रखा जाता है ताकि उनकी आदतें देखी जा सकें। यह कौन-सा वर्गिकी साधन है?",
  "q5.flora":"एक पुस्तक किसी क्षेत्र की सभी पादप जातियों का विवरण अनुक्रमणिका सहित देती है। यह कौन-सा वर्गिकी साधन है?",
  "s5a":"संकेत: जीवित या परिरक्षित? पौधे या जंतु? कोई स्थान या पुस्तक?",
  "aidw.garden":"पहचान व संदर्भ के लिए उगाए गए जीवित पौधे",
  "aidw.museum":"अध्ययन के लिए परिरक्षित और सूखे नमूने",
  "aidw.zoo":"प्राकृतिक जैसे परिवेश में जीवित वन्य जंतु",
  "aidw.flora":"किसी क्षेत्र के पौधों का लिखित विवरण",
  "aid.garden":"वनस्पति उद्यान",
  "aid.museum":"संग्रहालय",
  "aid.zoo":"प्राणी उद्यान",
  "aid.flora":"फ्लोरा (वनस्पतिजात)",
  "q6":"एक द्विभाजी कुंजी को {n} जातियाँ अलग करनी हैं। हर युग्मक (विपरीत कथनों का जोड़ा) एक समूह को दो में बाँटता है। कितने युग्मक चाहिए?",
  "s6a":"1 समूह से शुरू, {n} समूहों पर अंत: हर युग्मक एक समूह जोड़ता है",
  "a6":"{x} युग्मक",
  "q7.crystal":"संतृप्त विलयन में नमक का क्रिस्टल बड़ा होता जाता है। क्या वृद्धि जीवन का परिभाषित लक्षण है?",
  "q7.mule":"खच्चर जीवित है पर जनन नहीं कर सकता। क्या जनन जीवन का परिभाषित लक्षण है?",
  "q7.metab":"मृत पत्ती में कोशिकाएँ हैं पर उनमें कोई रासायनिक अभिक्रिया नहीं होती। क्या उपापचय जीवन का परिभाषित लक्षण है?",
  "q7.sense":"पौधा प्रकाश की ओर मुड़ता है और छुईमुई छूने पर पत्तियाँ मोड़ लेती है। क्या चेतना (परिवेश के प्रति अनुक्रिया) परिभाषित लक्षण है?",
  "s7a":"परिभाषित लक्षण सभी जीवों में होता है और किसी निर्जीव में नहीं",
  "s7.crystal":"निर्जीव वस्तुएँ (क्रिस्टल, पहाड़) भी पदार्थ जुड़ने से बढ़ती हैं",
  "s7.mule":"खच्चर, श्रमिक मधुमक्खियाँ और बाँझ लोग जीवित हैं पर जनन नहीं करते",
  "s7.metab":"हर जीवित कोशिका में उपापचय होता है; किसी निर्जीव में नहीं",
  "s7.sense":"सभी जीव प्रकाश, जल, ताप या दूसरे जीवों को अनुभव कर अनुक्रिया करते हैं",
  "a7.y":"हाँ, यह परिभाषित लक्षण है",
  "a7.n":"नहीं, परिभाषित लक्षण नहीं",
  "name":"जीव जगत: वर्गिकी और द्विनाम पद्धति","short":"वंश जाति",
  "fsub":"हर जाति का दो भागों वाला लातिनी नाम होता है; पदानुक्रम में नीचे जाने पर हर समूह में सदस्य कम और साझा लक्षण अधिक होते हैं",
  "idea":"वर्गिकी जीवों को पहचानने, नाम देने और वर्गीकृत करने का विज्ञान है। हर जाति का वैज्ञानिक नाम दो भागों में होता है (द्विनाम पद्धति, लिनियस): पहले वंश का नाम, बड़े अक्षर से, फिर जाति संकेत पद छोटे अक्षरों में, छपाई में तिरछा। जातियों को बड़े-बड़े संवर्गों में रखा जाता है: वंश, कुल, गण, वर्ग, संघ (पौधों में प्रभाग) और जगत। यही वर्गिकी पदानुक्रम है।",
  "p.org":"जीव","p.rank":"संवर्ग (1 = जगत, 7 = जाति)",
  "ex.mango":"🥭 बाग़ में आम का नामकरण","ex.human":"🧍 मनुष्य: कक्षा में होमो सेपियन्स","ex.herbarium":"🌾 विद्यालय के हर्बेरियम में गेहूँ की शीट","ex.hierarchy":"🪰 घरेलू मक्खी: जगत से जाति तक",
  "o.mango":"आम","o.human":"मनुष्य","o.fly":"घरेलू मक्खी","o.wheat":"गेहूँ",
  "r.0":"जगत","r.1":"संघ (प्रभाग)","r.2":"वर्ग","r.3":"गण","r.4":"कुल","r.5":"वंश","r.6":"जाति",
  "v.org":"जीव","v.bin":"वैज्ञानिक नाम","v.grp":"इस संवर्ग में समूह","v.n":"समूह में ज्ञात जातियाँ","v.pct":"अपने जगत का भाग","v.d":"नीचे के संवर्ग, जाति तक",
  "t1":"{org} ({bin}) संवर्ग {rk} में {grp} का सदस्य है, जिसमें लगभग {n} ज्ञात जातियाँ हैं।",
  "t2":"जगत {kg} में लगभग {nk} जातियाँ हैं; {grp} में लगभग {n}, यानी केवल {pct} %। जाति तक {d} सीढ़ियाँ और, जहाँ केवल एक प्रकार बचता है और सदस्यों में सबसे अधिक लक्षण समान होते हैं।",
  "t2.k":"जगत सबसे ऊँचा संवर्ग है: {kg} में लगभग {nk} ज्ञात जातियाँ हैं, जो कुछ मूल लक्षणों से ही जुड़ी हैं। समूहों को छोटा होते देखने के लिए संवर्ग नीचे लाइए।",
  "t3.mango":"स्थानीय नाम अलग-अलग हैं (आम, मामिडी, मांगा, मावु), पर वैज्ञानिक हर जगह मैंजीफेरा इंडिका लिखते हैं: मैंजीफेरा वंश है और इंडिका जाति संकेत पद।",
  "t3.human":"हम होमो सेपियन्स हैं। हमारे वंश होमो में केवल एक जीवित जाति है, और हमारा कुल होमिनिडी बड़े कपियों का कुल है। हाथ से लिखे नाम के नीचे रेखा खींचते हैं, छपे नाम तिरछे होते हैं।",
  "t3.herbarium":"हर्बेरियम में सूखे, दबाए गए पौधे शीटों पर रखे जाते हैं, लेबल के साथ: नाम, कुल, संग्रह का स्थान व तिथि और संग्रहकर्ता। यह वर्गिकीविदों का भंडार है।",
  "t3.hierarchy":"घरेलू मक्खी और मनुष्य केवल जगत जंतु में साझा हैं: संघ से नीचे वे अलग समूहों में हैं। दो जीव जितने कम संवर्ग साझा करते हैं, उतने ही कम संबंधित होते हैं।",
  "t4":"पूछिए: स्थानीय नाम से वैज्ञानिक नाम बेहतर क्यों है? और कौन अधिक निकट संबंधी हैं: एक कुल के दो सदस्य या एक गण के दो सदस्य?",
  "c.set.mango":"खेत: आम का बाग़","c.set.human":"विद्यालय: जीवविज्ञान कक्षा","c.set.herbarium":"प्रयोगशाला: हर्बेरियम शीट","c.set.hierarchy":"रसोई: घरेलू मक्खी",
  "c.n":"इस समूह में ≈ {n} ज्ञात जातियाँ","c.more":"नीचे: जातियाँ कम, समान लक्षण अधिक",
  "q1":"बोर्ड पर: {org} संवर्ग {rk} पर। इस संवर्ग में उसका समूह बताइए, और जाति तक नीचे कितने संवर्ग हैं?",
  "s1a":"{rk}: {grp}","s1b":"जाति संवर्ग 7 है, इसलिए 7 − {k} = {d}","a1":"{grp}; नीचे {d} संवर्ग",
  "q2":"{e} के लिए एक विद्यार्थी ने \"{bad}\" लिखा। वैज्ञानिक नाम सही लिखिए।",
  "s2a":"पहले वंश, बड़े अक्षर से: {g}","s2b":"फिर जाति संकेत पद, सब छोटे अक्षर: {s}; छपाई में तिरछा (हाथ से लिखें तो हर शब्द के नीचे रेखा)",
  "q3":"एक हर्बेरियम में {f} कुल हैं। हर कुल में {g} वंश और हर वंश में {s} जातियाँ हैं, हर जाति की एक शीट। कितने वंश और कितनी शीटें हैं?",
  "s3a":"वंश = {f} × {g} = {x}","a3":"{y} वंश; {x} शीटें",
  "q4":"{a} और {b} किस संवर्ग तक एक ही समूह में हैं?",
  "s4a":"ऊपर से तुलना कीजिए: {a} और {b}","s4b":"पहले {n} संवर्ग साझा हैं; सबसे नीचे का साझा संवर्ग {rk}: {grp}","s4c":"जगत ही अलग है, इसलिए कोई संवर्ग साझा नहीं",
  "a4":"{n} संवर्ग, {rk} ({grp}) तक","a4.0":"कोई नहीं: जगत अलग"
 },
 te:{
   "sw.ex.mango":"ఒక మామిడి తోటలో, అక్కడ పెరిగేదాని సరైన పేరు తెలుసుకోవాలి.","sw.ex.human":"జీవశాస్త్ర తరగతిలో, జీవుల్లో మనుషులు ఎక్కడ చేరతారో కనుగొందాం.","sw.ex.herbarium":"పాఠశాల హెర్బేరియం ఎండిన మొక్కలను కాగితాలపై ఉంచుతుంది, ప్రతిదానిపై దాని పేరు.","sw.ex.hierarchy":"ఒక ఇంటి ఈగ వంటగదిలో వాలుతుంది. జీవుల్లో అది ఎక్కడ చేరుతుంది?","sw.board":"బోర్డు <b>{org}</b> చూపిస్తోంది.","sw.idea":"<b>వర్గీకరణ</b> జీవులను సమూహాల్లోని సమూహాలుగా విభజిస్తుంది, చిరునామాలా: దేశం → రాష్ట్రం → నగరం → వీధి → ఇల్లు. జీవశాస్త్రం 7 స్థాయిలు వాడుతుంది: రాజ్యం, వర్గం, తరగతి, క్రమం, కుటుంబం, ప్రజాతి, జాతి.","sw.sp":"స్థాయి 7 (జాతి) వద్ద సమూహం ఒకే రకమైన జీవి: <b>{grp}</b>.","sw.rank":"స్థాయి {i} ({rk}) వద్ద {org} <b>{grp}</b> లో ఉంది, సుమారు {n} తెలిసిన జాతుల సమూహం.","sw.kingdom":"ఇది పూర్తి రాజ్యం: అతిపెద్ద సమూహం, సుమారు {nk} జాతులతో. జాతి వరకు {d} మెట్లు కిందికి ఉన్నాయి.","sw.shareOne":"అది తన రాజ్యం {kg} (సుమారు {nk} జాతులు) లో సుమారు {x} లో 1 మాత్రమే.","sw.sharePct":"అది తన రాజ్యం {kg} (సుమారు {nk} జాతులు) లో {pct} %.","sw.more1":"జాతి వరకు ఇంకా {d} మెట్టు కిందికి: ప్రతి మెట్టులో సభ్యులు తక్కువ, ఎక్కువ పోలికలు.","sw.moreN":"జాతి వరకు ఇంకా {d} మెట్లు కిందికి: ప్రతి మెట్టులో సభ్యులు తక్కువ, ఎక్కువ పోలికలు.","sw.lowest":"జాతి కంటే కిందికి వెళ్లలేం.","sw.name":"దాని శాస్త్రీయ నామానికి 2 భాగాలు: ప్రజాతి <i>{g}</i> (పెద్ద అక్షరం) + జాతి <i>{s}</i> (చిన్న అక్షరం).","sw.try":"ప్రయత్నించు: స్థాయి స్లైడర్‌ను 1 నుంచి 7 కి జరిపి \"సమూహంలో తెలిసిన జాతులు\" సంఖ్య తగ్గడం చూడు.",
  "t5":"జీవం అంటే ఏమిటి? పెరుగుదల, ప్రత్యుత్పత్తి నిర్వచించే లక్షణాలు కావు: స్ఫటికాలు కూడా పెరుగుతాయి, కంచర గాడిద లేదా కూలీ తేనెటీగ ప్రత్యుత్పత్తి చేయవు. జీవక్రియ, కణ వ్యవస్థీకరణ, చైతన్యం (పరిసరాలను గ్రహించి ప్రతిస్పందించడం) ప్రతి జీవిలో ఉంటాయి, ఏ నిర్జీవిలోనూ ఉండవు; కాబట్టి ఇవే జీవాన్ని నిర్వచిస్తాయి.",
  "t6":"వర్గీకరణ సహాయకాలు: హెర్బేరియం (ఎండబెట్టి నొక్కిన మొక్కల షీట్లు), వృక్షశాస్త్ర ఉద్యానవనాలు (భారతీయ వృక్షశాస్త్ర ఉద్యానవనం, హౌరా), మ్యూజియంలు (భద్రపరచిన నమూనాలు), జంతు ప్రదర్శనశాలలు (బతికున్న వన్యజీవులు), కీలు (వ్యతిరేక వాక్యాల జతలు), రాతపూర్వక సహాయకాలు: ఫ్లోరా, మాన్యువల్స్, మోనోగ్రాఫ్‌లు, కేటలాగ్‌లు.",
  "q5.garden":"ఒక కళాశాల గుర్తింపు కోసం ఎన్నో జాతుల బతికున్న మొక్కలను లేబుల్ ఉన్న మడుల్లో పెంచుతుంది. ఇది ఏ వర్గీకరణ సహాయకం?",
  "q5.museum":"నమూనాలను సంరక్షక ద్రవం ఉన్న సీసాల్లో ఉంచుతారు, కీటకాలను ఎండబెట్టి పెట్టెల్లో పిన్నులతో గుచ్చుతారు. ఇది ఏ వర్గీకరణ సహాయకం?",
  "q5.zoo":"వన్యజంతువులను వాటి అలవాట్లు అధ్యయనం చేయడానికి సహజమైన పరిసరాల్లో రక్షణగా బతికిస్తారు. ఇది ఏ వర్గీకరణ సహాయకం?",
  "q5.flora":"ఒక పుస్తకం ఒక ప్రాంతంలోని అన్ని మొక్కల జాతుల వివరణను సూచికతో ఇస్తుంది. ఇది ఏ వర్గీకరణ సహాయకం?",
  "s5a":"సూచన: బతికున్నదా, భద్రపరచినదా? మొక్కలా, జంతువులా? ఒక స్థలమా, పుస్తకమా?",
  "aidw.garden":"గుర్తింపు కోసం పెంచిన బతికున్న మొక్కలు",
  "aidw.museum":"అధ్యయనం కోసం భద్రపరచిన, ఎండిన నమూనాలు",
  "aidw.zoo":"సహజమైన పరిసరాల్లో బతికున్న వన్యజంతువులు",
  "aidw.flora":"ఒక ప్రాంతపు మొక్కల రాతపూర్వక వివరణ",
  "aid.garden":"వృక్షశాస్త్ర ఉద్యానవనం",
  "aid.museum":"మ్యూజియం",
  "aid.zoo":"జంతు ప్రదర్శనశాల",
  "aid.flora":"ఫ్లోరా",
  "q6":"ఒక ద్విశాఖీయ కీ {n} జాతులను వేరు చేయాలి. ప్రతి జత (వ్యతిరేక వాక్యాల జత) ఒక సమూహాన్ని రెండుగా చీలుస్తుంది. ఎన్ని జతలు కావాలి?",
  "s6a":"1 సమూహంతో మొదలై {n} సమూహాలతో ముగుస్తుంది: ప్రతి జత ఒక సమూహాన్ని కలుపుతుంది",
  "a6":"{x} జతలు",
  "q7.crystal":"సంతృప్త ద్రావణంలో ఉప్పు స్ఫటికం పెద్దదవుతుంది. పెరుగుదల జీవాన్ని నిర్వచించే లక్షణమా?",
  "q7.mule":"కంచర గాడిద బతికే ఉంటుంది కానీ ప్రత్యుత్పత్తి చేయలేదు. ప్రత్యుత్పత్తి జీవాన్ని నిర్వచించే లక్షణమా?",
  "q7.metab":"ఎండిన ఆకులో కణాలు ఉన్నా వాటిలో రసాయన చర్యలు జరగవు. జీవక్రియ జీవాన్ని నిర్వచించే లక్షణమా?",
  "q7.sense":"మొక్క కాంతి వైపు వంగుతుంది, అత్తిపత్తి తాకగానే ఆకులు ముడుచుకుంటుంది. చైతన్యం (పరిసరాలకు ప్రతిస్పందన) నిర్వచించే లక్షణమా?",
  "s7a":"నిర్వచించే లక్షణం అన్ని జీవుల్లో ఉంటుంది, ఏ నిర్జీవిలోనూ ఉండదు",
  "s7.crystal":"నిర్జీవాలు (స్ఫటికాలు, పర్వతాలు) కూడా పదార్థం చేరడం వల్ల పెరుగుతాయి",
  "s7.mule":"కంచర గాడిదలు, కూలీ తేనెటీగలు, వంధ్యులు బతికే ఉంటారు కానీ ప్రత్యుత్పత్తి చేయరు",
  "s7.metab":"ప్రతి జీవకణంలో జీవక్రియ జరుగుతుంది; ఏ నిర్జీవిలోనూ జరగదు",
  "s7.sense":"అన్ని జీవులు కాంతి, నీరు, ఉష్ణోగ్రత, ఇతర జీవులను గ్రహించి ప్రతిస్పందిస్తాయి",
  "a7.y":"అవును, నిర్వచించే లక్షణం",
  "a7.n":"కాదు, నిర్వచించే లక్షణం కాదు",
  "name":"జీవ ప్రపంచం: వర్గీకరణ శాస్త్రం, ద్వినామ నామకరణ","short":"ప్రజాతి జాతి",
  "fsub":"ప్రతి జాతికి రెండు భాగాల లాటిన్ పేరు ఉంటుంది; శ్రేణిలో కిందికి వెళ్ళేకొద్దీ ప్రతి సమూహంలో సభ్యులు తగ్గుతారు, ఉమ్మడి లక్షణాలు పెరుగుతాయి",
  "idea":"జీవులను గుర్తించడం, పేరు పెట్టడం, వర్గీకరించడం చేసే శాస్త్రమే వర్గీకరణ శాస్త్రం. ప్రతి జాతికి రెండు భాగాల శాస్త్రీయ నామం ఉంటుంది (ద్వినామ నామకరణ, లిన్నేయస్): ముందు ప్రజాతి పేరు, పెద్ద అక్షరంతో, తర్వాత జాతి పదం చిన్న అక్షరాలతో, ముద్రణలో వాలు అక్షరాల్లో. జాతులను పెద్ద పెద్ద వర్గాల్లో ఉంచుతారు: ప్రజాతి, కుటుంబం, క్రమం, తరగతి, వర్గం (మొక్కల్లో విభాగం), రాజ్యం. ఇదే వర్గీకరణ శ్రేణి.",
  "p.org":"జీవి","p.rank":"స్థాయి (1 = రాజ్యం, 7 = జాతి)",
  "ex.mango":"🥭 తోటలో మామిడికి పేరు","ex.human":"🧍 మనిషి: తరగతిలో హోమో సేపియన్స్","ex.herbarium":"🌾 పాఠశాల హెర్బేరియంలో గోధుమ షీట్","ex.hierarchy":"🪰 ఈగ: రాజ్యం నుండి జాతి వరకు",
  "o.mango":"మామిడి","o.human":"మనిషి","o.fly":"ఇంటి ఈగ","o.wheat":"గోధుమ",
  "r.0":"రాజ్యం","r.1":"వర్గం (విభాగం)","r.2":"తరగతి","r.3":"క్రమం","r.4":"కుటుంబం","r.5":"ప్రజాతి","r.6":"జాతి",
  "v.org":"జీవి","v.bin":"శాస్త్రీయ నామం","v.grp":"ఈ స్థాయిలో సమూహం","v.n":"సమూహంలో తెలిసిన జాతులు","v.pct":"తన రాజ్యంలో భాగం","v.d":"కింది స్థాయిలు, జాతి వరకు",
  "t1":"{org} ({bin}) స్థాయి {rk} లో {grp} కు చెందుతుంది; ఆ సమూహంలో సుమారు {n} తెలిసిన జాతులు ఉన్నాయి.",
  "t2":"రాజ్యం {kg} లో సుమారు {nk} జాతులు; {grp} లో సుమారు {n}, అంటే {pct} % మాత్రమే. జాతి వరకు ఇంకా {d} మెట్లు; అక్కడ ఒకే రకం మిగులుతుంది, సభ్యుల మధ్య ఉమ్మడి లక్షణాలు ఎక్కువ.",
  "t2.k":"రాజ్యం అత్యున్నత స్థాయి: {kg} లో సుమారు {nk} తెలిసిన జాతులు, కొన్ని ప్రాథమిక లక్షణాలతో మాత్రమే కలిసి ఉంటాయి. సమూహాలు చిన్నవి కావడం చూడడానికి స్థాయిని కిందికి జరపండి.",
  "t3.mango":"స్థానిక పేర్లు వేరు (ఆమ్, మామిడి, మాంగా, మావు), కానీ శాస్త్రవేత్తలు అంతటా మాంజిఫెరా ఇండికా అని రాస్తారు: మాంజిఫెరా ప్రజాతి, ఇండికా జాతి పదం.",
  "t3.human":"మనం హోమో సేపియన్స్. మన ప్రజాతి హోమోలో జీవించి ఉన్న జాతి ఒక్కటే; మన కుటుంబం హోమినిడే పెద్ద కోతుల కుటుంబం. చేతితో రాసిన పేరుకు కింద గీత, ముద్రించిన పేరు వాలు అక్షరాల్లో.",
  "t3.herbarium":"హెర్బేరియంలో ఎండబెట్టి, అదిమిన మొక్కలను షీట్లపై లేబుల్‌తో ఉంచుతారు: పేరు, కుటుంబం, సేకరించిన స్థలం, తేదీ, సేకరించినవారు. ఇది వర్గీకరణ శాస్త్రవేత్తలకు భాండాగారం.",
  "t3.hierarchy":"ఈగ, మనిషి రాజ్యం జంతు మాత్రమే పంచుకుంటాయి: వర్గం నుండి కిందికి వేరు సమూహాలు. రెండు జీవులు ఎంత తక్కువ స్థాయిలు పంచుకుంటే, అంత తక్కువ సంబంధం.",
  "t4":"అడగండి: స్థానిక పేరు కంటే శాస్త్రీయ నామం ఎందుకు మేలు? ఏవి ఎక్కువ దగ్గరి బంధువులు: ఒకే కుటుంబంలోని రెండు జీవులా, ఒకే క్రమంలోని రెండు జీవులా?",
  "c.set.mango":"పొలం: మామిడి తోట","c.set.human":"పాఠశాల: జీవశాస్త్ర తరగతి","c.set.herbarium":"ప్రయోగశాల: హెర్బేరియం షీట్","c.set.hierarchy":"వంటగది: ఇంటి ఈగ",
  "c.n":"ఈ సమూహంలో ≈ {n} తెలిసిన జాతులు","c.more":"కిందికి: జాతులు తక్కువ, ఉమ్మడి లక్షణాలు ఎక్కువ",
  "q1":"బోర్డుపై: {org}, స్థాయి {rk}. ఈ స్థాయిలో దాని సమూహం పేరు చెప్పండి; జాతి వరకు కింద ఎన్ని స్థాయిలు ఉన్నాయి?",
  "s1a":"{rk}: {grp}","s1b":"జాతి స్థాయి 7, కాబట్టి 7 − {k} = {d}","a1":"{grp}; కింద {d} స్థాయిలు",
  "q2":"{e} కోసం ఒక విద్యార్థి \"{bad}\" అని రాశాడు. శాస్త్రీయ నామాన్ని సరిగా రాయండి.",
  "s2a":"ముందు ప్రజాతి, పెద్ద అక్షరంతో: {g}","s2b":"తర్వాత జాతి పదం, అన్నీ చిన్న అక్షరాలు: {s}; ముద్రణలో వాలు అక్షరాలు (చేతితో రాస్తే ప్రతి పదం కింద గీత)",
  "q3":"ఒక హెర్బేరియంలో {f} కుటుంబాలు ఉన్నాయి. ప్రతి కుటుంబంలో {g} ప్రజాతులు, ప్రతి ప్రజాతిలో {s} జాతులు, ఒక్కో జాతికి ఒక షీట్. ఎన్ని ప్రజాతులు, ఎన్ని షీట్లు?",
  "s3a":"ప్రజాతులు = {f} × {g} = {x}","a3":"{y} ప్రజాతులు; {x} షీట్లు",
  "q4":"{a}, {b} ఏ స్థాయి వరకు ఒకే సమూహంలో ఉంటాయి?",
  "s4a":"పైనుండి పోల్చండి: {a}, {b}","s4b":"మొదటి {n} స్థాయిలు ఉమ్మడి; కింది ఉమ్మడి స్థాయి {rk}: {grp}","s4c":"రాజ్యమే వేరు, కాబట్టి ఉమ్మడి స్థాయి లేదు",
  "a4":"{n} స్థాయిలు, {rk} ({grp}) వరకు","a4.0":"ఏదీ లేదు: రాజ్యాలు వేరు"
 },
 ta:{
   "sw.ex.mango":"ஒரு மாந்தோப்பில், அங்கு வளர்வதன் சரியான பெயரை அறிய விரும்புகிறோம்.","sw.ex.human":"உயிரியல் வகுப்பில், உயிரினங்களுக்கு இடையே மனிதர்கள் எங்கு அடங்குகிறார்கள் என்று காண்கிறோம்.","sw.ex.herbarium":"பள்ளி உலர்தாவரத் தொகுப்பு காய்ந்த தாவரங்களைத் தாள்களில் வைக்கிறது, ஒவ்வொன்றிலும் அதன் பெயர்.","sw.ex.hierarchy":"ஒரு வீட்டு ஈ சமையலறையில் அமர்கிறது. உயிரினங்களுக்கு இடையே அது எங்கு அடங்குகிறது?","sw.board":"பலகையில் <b>{org}</b> உள்ளது.","sw.idea":"<b>வகைப்பாடு</b> உயிரினங்களைக் குழுக்களுக்குள் குழுக்களாகப் பிரிக்கிறது, ஒரு முகவரி போல: நாடு → மாநிலம் → நகரம் → தெரு → வீடு. உயிரியல் 7 நிலைகளை (படிநிலைகள்) பயன்படுத்துகிறது: உலகம், தொகுதி, வகுப்பு, வரிசை, குடும்பம், பேரினம், சிற்றினம்.","sw.sp":"படிநிலை 7 (சிற்றினம்) இல் குழு ஒரே வகை உயிரினம் மட்டுமே: <b>{grp}</b>.","sw.rank":"படிநிலை {i} ({rk}) இல் {org} <b>{grp}</b> இல் உள்ளது, சுமார் {n} அறியப்பட்ட சிற்றினங்களின் குழு.","sw.kingdom":"இது முழு உலகம்: மிகப் பெரிய குழு, சுமார் {nk} சிற்றினங்களுடன். சிற்றினம் வரை {d} படிகள் கீழே உள்ளன.","sw.shareOne":"அது தன் உலகம் {kg} (சுமார் {nk} சிற்றினங்கள்) இல் சுமார் {x} இல் 1 மட்டுமே.","sw.sharePct":"அது தன் உலகம் {kg} (சுமார் {nk} சிற்றினங்கள்) இல் {pct} %.","sw.more1":"சிற்றினம் வரை இன்னும் {d} படி கீழே: ஒவ்வொரு படியிலும் உறுப்பினர்கள் குறைவு, ஒற்றுமை அதிகம்.","sw.moreN":"சிற்றினம் வரை இன்னும் {d} படிகள் கீழே: ஒவ்வொரு படியிலும் உறுப்பினர்கள் குறைவு, ஒற்றுமை அதிகம்.","sw.lowest":"சிற்றினத்துக்குக் கீழே செல்ல முடியாது.","sw.name":"அதன் அறிவியல் பெயருக்கு 2 பகுதிகள்: பேரினம் <i>{g}</i> (பெரிய எழுத்து) + சிற்றினம் <i>{s}</i> (சிறிய எழுத்து).","sw.try":"முயன்று பார்: படிநிலை நகர்த்தியை 1 இலிருந்து 7 வரை நகர்த்தி, \"தொகுப்பில் அறிந்த சிற்றினங்கள்\" எண் சுருங்குவதைப் பார்.",
  "t5":"உயிருள்ளது என்றால் என்ன? வளர்ச்சியும் இனப்பெருக்கமும் வரையறுக்கும் பண்புகள் அல்ல: படிகங்களும் வளர்கின்றன, கோவேறு கழுதையும் வேலைக்காரத் தேனீயும் இனப்பெருக்கம் செய்வதில்லை. வளர்சிதை மாற்றம், செல் அமைப்பு, உணர்வுநிலை (சூழலை உணர்ந்து துலங்குதல்) ஒவ்வொரு உயிரிலும் உள்ளன, எந்த உயிரற்றதிலும் இல்லை; எனவே இவையே உயிரை வரையறுக்கின்றன.",
  "t6":"வகைப்பாட்டு உதவிகள்: உலர் தாவரத் தொகுப்பு (உலர்த்தி அழுத்திய தாவரத் தாள்கள்), தாவரவியல் பூங்காக்கள் (இந்தியத் தாவரவியல் பூங்கா, ஹவுரா), அருங்காட்சியகங்கள் (பாதுகாக்கப்பட்ட மாதிரிகள்), விலங்கியல் பூங்காக்கள் (உயிருள்ள காட்டு விலங்குகள்), திறவுகோல்கள் (எதிரெதிர் கூற்றுகளின் இணைகள்), எழுத்து உதவிகள்: தாவரத் தொகுப்பு நூல், கையேடுகள், தனிவரைவு நூல்கள், பட்டியல்கள்.",
  "q5.garden":"ஒரு கல்லூரி அடையாளம் காண பல சிற்றினங்களின் உயிருள்ள தாவரங்களைப் பெயர்ப்பலகையுடன் பாத்திகளில் வளர்க்கிறது. இது எந்த வகைப்பாட்டு உதவி?",
  "q5.museum":"மாதிரிகள் பாதுகாப்புத் திரவம் உள்ள ஜாடிகளில் வைக்கப்படுகின்றன, பூச்சிகள் உலர்த்தப்பட்டுப் பெட்டிகளில் குண்டூசியால் குத்தப்படுகின்றன. இது எந்த வகைப்பாட்டு உதவி?",
  "q5.zoo":"காட்டு விலங்குகள் அவற்றின் பழக்கங்களைப் படிக்க இயற்கையைப் போன்ற சூழலில் பாதுகாப்பாக வாழ வைக்கப்படுகின்றன. இது எந்த வகைப்பாட்டு உதவி?",
  "q5.flora":"ஒரு நூல் ஒரு பகுதியின் எல்லாத் தாவர சிற்றினங்களின் விவரத்தையும் அகரவரிசையுடன் தருகிறது. இது எந்த வகைப்பாட்டு உதவி?",
  "s5a":"குறிப்பு: உயிருள்ளதா, பாதுகாக்கப்பட்டதா? தாவரமா, விலங்கா? இடமா, நூலா?",
  "aidw.garden":"அடையாளம் காண வளர்க்கப்படும் உயிருள்ள தாவரங்கள்",
  "aidw.museum":"படிப்பதற்காகப் பாதுகாக்கப்பட்ட, உலர்ந்த மாதிரிகள்",
  "aidw.zoo":"இயற்கை போன்ற சூழலில் உயிருள்ள காட்டு விலங்குகள்",
  "aidw.flora":"ஒரு பகுதியின் தாவரங்களைப் பற்றிய எழுத்துப் பதிவு",
  "aid.garden":"தாவரவியல் பூங்கா",
  "aid.museum":"அருங்காட்சியகம்",
  "aid.zoo":"விலங்கியல் பூங்கா",
  "aid.flora":"தாவரத் தொகுப்பு நூல்",
  "q6":"ஓர் இருகிளைத் திறவுகோல் {n} சிற்றினங்களைப் பிரிக்க வேண்டும். ஒவ்வொரு இணையும் (எதிரெதிர் கூற்றுகள்) ஒரு குழுவை இரண்டாகப் பிரிக்கிறது. எத்தனை இணைகள் தேவை?",
  "s6a":"1 குழுவில் தொடங்கி {n} குழுக்களில் முடிகிறது: ஒவ்வொரு இணையும் ஒரு குழுவைக் கூட்டுகிறது",
  "a6":"{x} இணைகள்",
  "q7.crystal":"தெவிட்டிய கரைசலில் உப்புப் படிகம் பெரிதாகிறது. வளர்ச்சி உயிரை வரையறுக்கும் பண்பா?",
  "q7.mule":"கோவேறு கழுதை உயிருடன் உள்ளது, ஆனால் இனப்பெருக்கம் செய்ய முடியாது. இனப்பெருக்கம் உயிரை வரையறுக்கும் பண்பா?",
  "q7.metab":"இறந்த இலையில் செல்கள் உள்ளன, ஆனால் அவற்றுள் வேதி வினைகள் நடைபெறுவதில்லை. வளர்சிதை மாற்றம் உயிரை வரையறுக்கும் பண்பா?",
  "q7.sense":"தாவரம் ஒளியை நோக்கி வளைகிறது, தொட்டாற்சிணுங்கி தொட்டதும் இலைகளை மடக்குகிறது. உணர்வுநிலை (சூழலுக்குத் துலங்குதல்) வரையறுக்கும் பண்பா?",
  "s7a":"வரையறுக்கும் பண்பு எல்லா உயிர்களிலும் இருக்கும், எந்த உயிரற்றதிலும் இருக்காது",
  "s7.crystal":"உயிரற்றவையும் (படிகங்கள், மலைகள்) பொருள் சேர்வதால் வளர்கின்றன",
  "s7.mule":"கோவேறு கழுதைகள், வேலைக்காரத் தேனீக்கள், மலட்டு மனிதர்கள் உயிருடன் உள்ளனர், ஆனால் இனப்பெருக்கம் செய்வதில்லை",
  "s7.metab":"ஒவ்வொரு உயிர் செல்லிலும் வளர்சிதை மாற்றம் நடக்கிறது; உயிரற்றதில் நடப்பதில்லை",
  "s7.sense":"எல்லா உயிரினங்களும் ஒளி, நீர், வெப்பநிலை அல்லது பிற உயிர்களை உணர்ந்து துலங்குகின்றன",
  "a7.y":"ஆம், வரையறுக்கும் பண்பு",
  "a7.n":"இல்லை, வரையறுக்கும் பண்பு அல்ல",
  "name":"உயிரி உலகம்: வகைப்பாட்டியல், இருசொற் பெயரிடுதல்","short":"பேரினம் சிற்றினம்",
  "fsub":"ஒவ்வொரு சிற்றினத்துக்கும் இரண்டு பகுதி இலத்தீன் பெயர்; படிநிலையில் கீழே செல்லச் செல்ல ஒவ்வொரு தொகுப்பிலும் உறுப்பினர் குறைவு, பொதுப் பண்புகள் அதிகம்",
  "idea":"உயிரினங்களை அடையாளம் கண்டு, பெயரிட்டு, வகைப்படுத்தும் அறிவியல் வகைப்பாட்டியல். ஒவ்வொரு சிற்றினத்துக்கும் இரண்டு பகுதி அறிவியல் பெயர் உண்டு (இருசொற் பெயரிடுதல், லின்னேயஸ்): முதலில் பேரினப் பெயர், பெரிய எழுத்தில், பின் சிற்றினச் சொல் சிறிய எழுத்தில், அச்சில் சாய்வாக. சிற்றினங்கள் பெரிய பெரிய படிகளில் தொகுக்கப்படுகின்றன: பேரினம், குடும்பம், வரிசை, வகுப்பு, தொகுதி (தாவரங்களில் பிரிவு), உலகம். இதுவே வகைப்பாட்டு படிநிலை.",
  "p.org":"உயிரினம்","p.rank":"படி (1 = உலகம், 7 = சிற்றினம்)",
  "ex.mango":"🥭 தோப்பில் மாமரத்துக்குப் பெயர்","ex.human":"🧍 மனிதன்: வகுப்பில் ஹோமோ சேப்பியன்ஸ்","ex.herbarium":"🌾 பள்ளி உலர் தாவரத் தொகுப்பில் கோதுமைத் தாள்","ex.hierarchy":"🪰 வீட்டு ஈ: உலகம் முதல் சிற்றினம் வரை",
  "o.mango":"மா","o.human":"மனிதன்","o.fly":"வீட்டு ஈ","o.wheat":"கோதுமை",
  "r.0":"உலகம்","r.1":"தொகுதி (பிரிவு)","r.2":"வகுப்பு","r.3":"வரிசை","r.4":"குடும்பம்","r.5":"பேரினம்","r.6":"சிற்றினம்",
  "v.org":"உயிரினம்","v.bin":"அறிவியல் பெயர்","v.grp":"இந்தப் படியில் தொகுப்பு","v.n":"தொகுப்பில் அறிந்த சிற்றினங்கள்","v.pct":"தன் உலகில் பங்கு","v.d":"கீழுள்ள படிகள், சிற்றினம் வரை",
  "t1":"{org} ({bin}) படி {rk} இல் {grp} இல் அடங்கும்; அதில் சுமார் {n} அறிந்த சிற்றினங்கள் உள்ளன.",
  "t2":"உலகம் {kg} இல் சுமார் {nk} சிற்றினங்கள்; {grp} இல் சுமார் {n}, அதாவது {pct} % மட்டுமே. சிற்றினம் வரை இன்னும் {d} படிகள்; அங்கே ஒரே வகை மட்டும், உறுப்பினர்களிடம் பொதுப் பண்புகள் மிக அதிகம்.",
  "t2.k":"உலகம் மிக உயர்ந்த படி: {kg} இல் சுமார் {nk} அறிந்த சிற்றினங்கள், சில அடிப்படைப் பண்புகளால் மட்டுமே இணைந்தவை. தொகுப்புகள் சுருங்குவதைப் பார்க்க படியைக் கீழே நகர்த்துங்கள்.",
  "t3.mango":"உள்ளூர்ப் பெயர்கள் வேறுபடும் (ஆம், மாமிடி, மாங்கா, மாவு), ஆனால் விஞ்ஞானிகள் எங்கும் மாஞ்ஜிஃபெரா இண்டிகா என்றே எழுதுகிறார்கள்: மாஞ்ஜிஃபெரா பேரினம், இண்டிகா சிற்றினச் சொல்.",
  "t3.human":"நாம் ஹோமோ சேப்பியன்ஸ். நம் பேரினம் ஹோமோவில் வாழும் சிற்றினம் ஒன்றே; நம் குடும்பம் ஹோமினிடே பெரிய மனிதக் குரங்குகளின் குடும்பம். கையால் எழுதும் பெயருக்குக் கீழே கோடு, அச்சில் சாய்வு எழுத்து.",
  "t3.herbarium":"உலர் தாவரத் தொகுப்பில் உலர்த்தி அழுத்திய தாவரங்கள் தாள்களில் குறிப்புச் சீட்டுடன் வைக்கப்படும்: பெயர், குடும்பம், சேகரித்த இடம், தேதி, சேகரித்தவர். இது வகைப்பாட்டியலாளர்களின் களஞ்சியம்.",
  "t3.hierarchy":"வீட்டு ஈயும் மனிதனும் விலங்கு உலகத்தை மட்டுமே பகிர்கின்றன: தொகுதியிலிருந்து கீழே வெவ்வேறு தொகுப்புகள். இரண்டு உயிரினங்கள் எவ்வளவு குறைவான படிகளைப் பகிர்கின்றனவோ, அவ்வளவு தொலைவான உறவு.",
  "t4":"கேளுங்கள்: உள்ளூர்ப் பெயரை விட அறிவியல் பெயர் ஏன் சிறந்தது? எவை நெருங்கிய உறவு: ஒரே குடும்பத்தின் இரண்டு உறுப்பினர்களா, ஒரே வரிசையின் இரண்டு உறுப்பினர்களா?",
  "c.set.mango":"பண்ணை: மாந்தோப்பு","c.set.human":"பள்ளி: உயிரியல் வகுப்பு","c.set.herbarium":"ஆய்வகம்: உலர் தாவரத் தாள்","c.set.hierarchy":"சமையலறை: வீட்டு ஈ",
  "c.n":"இந்தத் தொகுப்பில் ≈ {n} அறிந்த சிற்றினங்கள்","c.more":"கீழே: சிற்றினம் குறைவு, பொதுப் பண்பு அதிகம்",
  "q1":"பலகையில்: {org}, படி {rk}. இந்தப் படியில் அதன் தொகுப்பின் பெயர் என்ன, சிற்றினம் வரை கீழே எத்தனை படிகள்?",
  "s1a":"{rk}: {grp}","s1b":"சிற்றினம் படி 7, எனவே 7 − {k} = {d}","a1":"{grp}; கீழே {d} படிகள்",
  "q2":"{e} க்கு ஒரு மாணவர் \"{bad}\" என்று எழுதினார். அறிவியல் பெயரைச் சரியாக எழுதுங்கள்.",
  "s2a":"முதலில் பேரினம், பெரிய எழுத்தில் தொடங்கி: {g}","s2b":"பின் சிற்றினச் சொல், எல்லாம் சிறிய எழுத்து: {s}; அச்சில் சாய்வு (கையால் எழுதினால் ஒவ்வொரு சொல்லின் கீழும் கோடு)",
  "q3":"ஒரு உலர் தாவரத் தொகுப்பில் {f} குடும்பங்கள். ஒவ்வொரு குடும்பத்திலும் {g} பேரினங்கள், ஒவ்வொரு பேரினத்திலும் {s} சிற்றினங்கள், ஒவ்வொன்றுக்கும் ஒரு தாள். எத்தனை பேரினங்கள், எத்தனை தாள்கள்?",
  "s3a":"பேரினங்கள் = {f} × {g} = {x}","a3":"{y} பேரினங்கள்; {x} தாள்கள்",
  "q4":"{a}, {b} எந்தப் படி வரை ஒரே தொகுப்பில் உள்ளன?",
  "s4a":"மேலிருந்து ஒப்பிடுங்கள்: {a}, {b}","s4b":"முதல் {n} படிகள் பொதுவானவை; கீழ்ப் பொதுப் படி {rk}: {grp}","s4c":"உலகமே வேறு, எனவே பொதுப் படி இல்லை",
  "a4":"{n} படிகள், {rk} ({grp}) வரை","a4.0":"எதுவும் இல்லை: உலகங்கள் வேறு"
 },
 kn:{
   "sw.ex.mango":"ಮಾವಿನ ತೋಟದಲ್ಲಿ, ಅಲ್ಲಿ ಬೆಳೆಯುವುದರ ಸರಿಯಾದ ಹೆಸರು ತಿಳಿಯಬೇಕು.","sw.ex.human":"ಜೀವಶಾಸ್ತ್ರ ತರಗತಿಯಲ್ಲಿ, ಜೀವಿಗಳಲ್ಲಿ ಮನುಷ್ಯರು ಎಲ್ಲಿ ಸೇರುತ್ತಾರೆ ಎಂದು ಕಂಡುಹಿಡಿಯೋಣ.","sw.ex.herbarium":"ಶಾಲೆಯ ಹರ್ಬೇರಿಯಂ ಒಣಗಿದ ಸಸ್ಯಗಳನ್ನು ಹಾಳೆಗಳ ಮೇಲೆ ಇಡುತ್ತದೆ, ಪ್ರತಿಯೊಂದರ ಮೇಲೆ ಅದರ ಹೆಸರು.","sw.ex.hierarchy":"ಒಂದು ಮನೆ ನೊಣ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಕೂರುತ್ತದೆ. ಜೀವಿಗಳಲ್ಲಿ ಅದು ಎಲ್ಲಿ ಸೇರುತ್ತದೆ?","sw.board":"ಫಲಕ <b>{org}</b> ತೋರಿಸುತ್ತಿದೆ.","sw.idea":"<b>ವರ್ಗೀಕರಣ</b> ಜೀವಿಗಳನ್ನು ಗುಂಪುಗಳೊಳಗಿನ ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ, ವಿಳಾಸದಂತೆ: ದೇಶ → ರಾಜ್ಯ → ನಗರ → ಬೀದಿ → ಮನೆ. ಜೀವಶಾಸ್ತ್ರ 7 ಹಂತಗಳನ್ನು ಬಳಸುತ್ತದೆ: ಸಾಮ್ರಾಜ್ಯ, ವಂಶ, ವರ್ಗ, ಗಣ, ಕುಟುಂಬ, ಜಾತಿ, ಪ್ರಭೇದ.","sw.sp":"ಹಂತ 7 (ಪ್ರಭೇದ) ನಲ್ಲಿ ಗುಂಪು ಒಂದೇ ಬಗೆಯ ಜೀವಿ: <b>{grp}</b>.","sw.rank":"ಹಂತ {i} ({rk}) ನಲ್ಲಿ {org} <b>{grp}</b> ನಲ್ಲಿದೆ, ಸುಮಾರು {n} ತಿಳಿದ ಪ್ರಭೇದಗಳ ಗುಂಪು.","sw.kingdom":"ಇದು ಇಡೀ ಸಾಮ್ರಾಜ್ಯ: ಅತಿ ದೊಡ್ಡ ಗುಂಪು, ಸುಮಾರು {nk} ಪ್ರಭೇದಗಳೊಂದಿಗೆ. ಪ್ರಭೇದದವರೆಗೆ {d} ಹೆಜ್ಜೆ ಕೆಳಗಿದೆ.","sw.shareOne":"ಅದು ತನ್ನ ಸಾಮ್ರಾಜ್ಯ {kg} (ಸುಮಾರು {nk} ಪ್ರಭೇದಗಳು) ದ ಸುಮಾರು {x} ರಲ್ಲಿ 1 ಮಾತ್ರ.","sw.sharePct":"ಅದು ತನ್ನ ಸಾಮ್ರಾಜ್ಯ {kg} (ಸುಮಾರು {nk} ಪ್ರಭೇದಗಳು) ದ {pct} %.","sw.more1":"ಪ್ರಭೇದದವರೆಗೆ ಇನ್ನೂ {d} ಹೆಜ್ಜೆ ಕೆಳಗೆ: ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ಸದಸ್ಯರು ಕಡಿಮೆ, ಹೆಚ್ಚು ಹೋಲಿಕೆ.","sw.moreN":"ಪ್ರಭೇದದವರೆಗೆ ಇನ್ನೂ {d} ಹೆಜ್ಜೆಗಳು ಕೆಳಗೆ: ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ಸದಸ್ಯರು ಕಡಿಮೆ, ಹೆಚ್ಚು ಹೋಲಿಕೆ.","sw.lowest":"ಪ್ರಭೇದಕ್ಕಿಂತ ಕೆಳಗೆ ಹೋಗಲಾಗುವುದಿಲ್ಲ.","sw.name":"ಅದರ ವೈಜ್ಞಾನಿಕ ಹೆಸರಿಗೆ 2 ಭಾಗಗಳು: ಜಾತಿ <i>{g}</i> (ದೊಡ್ಡ ಅಕ್ಷರ) + ಪ್ರಭೇದ <i>{s}</i> (ಸಣ್ಣ ಅಕ್ಷರ).","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹಂತ ಸ್ಲೈಡರ್ ಅನ್ನು 1 ರಿಂದ 7 ಕ್ಕೆ ಸರಿಸಿ, \"ಗುಂಪಿನಲ್ಲಿ ತಿಳಿದ ಪ್ರಭೇದಗಳು\" ಸಂಖ್ಯೆ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಜೀವಂತ ಎಂದರೇನು? ಬೆಳವಣಿಗೆ ಮತ್ತು ಸಂತಾನೋತ್ಪತ್ತಿ ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣಗಳಲ್ಲ: ಹರಳುಗಳೂ ಬೆಳೆಯುತ್ತವೆ, ಹೇಸರಗತ್ತೆ ಅಥವಾ ಕೆಲಸಗಾರ ಜೇನುನೊಣ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುವುದಿಲ್ಲ. ಚಯಾಪಚಯ, ಜೀವಕೋಶೀಯ ಸಂಘಟನೆ ಮತ್ತು ಪ್ರಜ್ಞೆ (ಪರಿಸರವನ್ನು ಗ್ರಹಿಸಿ ಪ್ರತಿಕ್ರಿಯಿಸುವುದು) ಪ್ರತಿ ಜೀವಿಯಲ್ಲೂ ಇವೆ, ಯಾವ ನಿರ್ಜೀವಿಯಲ್ಲೂ ಇಲ್ಲ; ಆದ್ದರಿಂದ ಇವೇ ಜೀವವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ.",
  "t6":"ವರ್ಗೀಕರಣದ ಸಹಾಯಕಗಳು: ಹರ್ಬೇರಿಯಂ (ಒಣಗಿಸಿ ಒತ್ತಿದ ಸಸ್ಯಗಳ ಹಾಳೆಗಳು), ಸಸ್ಯೋದ್ಯಾನಗಳು (ಭಾರತೀಯ ಸಸ್ಯೋದ್ಯಾನ, ಹೌರಾ), ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳು (ಸಂರಕ್ಷಿತ ಮಾದರಿಗಳು), ಪ್ರಾಣಿಸಂಗ್ರಹಾಲಯಗಳು (ಜೀವಂತ ವನ್ಯಪ್ರಾಣಿಗಳು), ಕೀಲಿಗಳು (ವಿರುದ್ಧ ಹೇಳಿಕೆಗಳ ಜೋಡಿಗಳು), ಬರಹದ ಸಹಾಯಕಗಳು: ಸಸ್ಯಸಂಪತ್ತು ಗ್ರಂಥ, ಕೈಪಿಡಿಗಳು, ಏಕವಿಷಯ ಗ್ರಂಥಗಳು, ಪಟ್ಟಿಗಳು.",
  "q5.garden":"ಒಂದು ಕಾಲೇಜು ಗುರುತಿಸಲು ಅನೇಕ ಪ್ರಭೇದಗಳ ಜೀವಂತ ಸಸ್ಯಗಳನ್ನು ಹೆಸರುಪಟ್ಟಿ ಇರುವ ಮಡಿಗಳಲ್ಲಿ ಬೆಳೆಸುತ್ತದೆ. ಇದು ಯಾವ ವರ್ಗೀಕರಣ ಸಹಾಯಕ?",
  "q5.museum":"ಮಾದರಿಗಳನ್ನು ಸಂರಕ್ಷಕ ದ್ರವದ ಜಾಡಿಗಳಲ್ಲಿ ಇಡುತ್ತಾರೆ, ಕೀಟಗಳನ್ನು ಒಣಗಿಸಿ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ ಪಿನ್ನಿನಿಂದ ಚುಚ್ಚುತ್ತಾರೆ. ಇದು ಯಾವ ವರ್ಗೀಕರಣ ಸಹಾಯಕ?",
  "q5.zoo":"ವನ್ಯಪ್ರಾಣಿಗಳ ಅಭ್ಯಾಸಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಲು ಅವುಗಳನ್ನು ಸಹಜವಾದ ಪರಿಸರದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಜೀವಂತ ಇಡುತ್ತಾರೆ. ಇದು ಯಾವ ವರ್ಗೀಕರಣ ಸಹಾಯಕ?",
  "q5.flora":"ಒಂದು ಪುಸ್ತಕ ಒಂದು ಪ್ರದೇಶದ ಎಲ್ಲಾ ಸಸ್ಯ ಪ್ರಭೇದಗಳ ವಿವರವನ್ನು ಸೂಚಿಯೊಂದಿಗೆ ನೀಡುತ್ತದೆ. ಇದು ಯಾವ ವರ್ಗೀಕರಣ ಸಹಾಯಕ?",
  "s5a":"ಸುಳಿವು: ಜೀವಂತವೇ, ಸಂರಕ್ಷಿತವೇ? ಸಸ್ಯವೇ, ಪ್ರಾಣಿಯೇ? ಸ್ಥಳವೇ, ಪುಸ್ತಕವೇ?",
  "aidw.garden":"ಗುರುತಿಸಲು ಬೆಳೆಸಿದ ಜೀವಂತ ಸಸ್ಯಗಳು",
  "aidw.museum":"ಅಧ್ಯಯನಕ್ಕಾಗಿ ಸಂರಕ್ಷಿಸಿದ, ಒಣಗಿದ ಮಾದರಿಗಳು",
  "aidw.zoo":"ಸಹಜ ಪರಿಸರದಲ್ಲಿ ಜೀವಂತ ವನ್ಯಪ್ರಾಣಿಗಳು",
  "aidw.flora":"ಒಂದು ಪ್ರದೇಶದ ಸಸ್ಯಗಳ ಬರಹದ ದಾಖಲೆ",
  "aid.garden":"ಸಸ್ಯೋದ್ಯಾನ",
  "aid.museum":"ವಸ್ತುಸಂಗ್ರಹಾಲಯ",
  "aid.zoo":"ಪ್ರಾಣಿಸಂಗ್ರಹಾಲಯ",
  "aid.flora":"ಸಸ್ಯಸಂಪತ್ತು ಗ್ರಂಥ",
  "q6":"ಒಂದು ದ್ವಿಶಾಖಾ ಕೀಲಿ {n} ಪ್ರಭೇದಗಳನ್ನು ಬೇರ್ಪಡಿಸಬೇಕು. ಪ್ರತಿ ಜೋಡಿ (ವಿರುದ್ಧ ಹೇಳಿಕೆಗಳು) ಒಂದು ಗುಂಪನ್ನು ಎರಡಾಗಿ ಒಡೆಯುತ್ತದೆ. ಎಷ್ಟು ಜೋಡಿಗಳು ಬೇಕು?",
  "s6a":"1 ಗುಂಪಿನಿಂದ ಆರಂಭಿಸಿ {n} ಗುಂಪುಗಳಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ: ಪ್ರತಿ ಜೋಡಿ ಒಂದು ಗುಂಪನ್ನು ಸೇರಿಸುತ್ತದೆ",
  "a6":"{x} ಜೋಡಿಗಳು",
  "q7.crystal":"ಸಂತೃಪ್ತ ದ್ರಾವಣದಲ್ಲಿ ಉಪ್ಪಿನ ಹರಳು ದೊಡ್ಡದಾಗುತ್ತದೆ. ಬೆಳವಣಿಗೆ ಜೀವವನ್ನು ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣವೇ?",
  "q7.mule":"ಹೇಸರಗತ್ತೆ ಜೀವಂತವಾಗಿದೆ ಆದರೆ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡಲಾರದು. ಸಂತಾನೋತ್ಪತ್ತಿ ಜೀವವನ್ನು ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣವೇ?",
  "q7.metab":"ಸತ್ತ ಎಲೆಯಲ್ಲಿ ಜೀವಕೋಶಗಳಿವೆ ಆದರೆ ಅವುಗಳೊಳಗೆ ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು ನಡೆಯುವುದಿಲ್ಲ. ಚಯಾಪಚಯ ಜೀವವನ್ನು ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣವೇ?",
  "q7.sense":"ಸಸ್ಯ ಬೆಳಕಿನ ಕಡೆ ಬಾಗುತ್ತದೆ, ಮುಟ್ಟಿದರೆ ಮುನಿ ಎಲೆಗಳನ್ನು ಮಡಚುತ್ತದೆ. ಪ್ರಜ್ಞೆ (ಪರಿಸರಕ್ಕೆ ಪ್ರತಿಕ್ರಿಯೆ) ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣವೇ?",
  "s7a":"ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣ ಎಲ್ಲಾ ಜೀವಿಗಳಲ್ಲಿ ಇರುತ್ತದೆ, ಯಾವ ನಿರ್ಜೀವಿಯಲ್ಲೂ ಇರುವುದಿಲ್ಲ",
  "s7.crystal":"ನಿರ್ಜೀವಿಗಳೂ (ಹರಳುಗಳು, ಪರ್ವತಗಳು) ವಸ್ತು ಸೇರುವುದರಿಂದ ಬೆಳೆಯುತ್ತವೆ",
  "s7.mule":"ಹೇಸರಗತ್ತೆಗಳು, ಕೆಲಸಗಾರ ಜೇನುನೊಣಗಳು, ಬಂಜೆ ಜನರು ಜೀವಂತರು ಆದರೆ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುವುದಿಲ್ಲ",
  "s7.metab":"ಪ್ರತಿ ಜೀವಂತ ಕೋಶದಲ್ಲಿ ಚಯಾಪಚಯ ನಡೆಯುತ್ತದೆ; ನಿರ್ಜೀವಿಯಲ್ಲಿ ಇಲ್ಲ",
  "s7.sense":"ಎಲ್ಲಾ ಜೀವಿಗಳು ಬೆಳಕು, ನೀರು, ತಾಪ ಅಥವಾ ಇತರ ಜೀವಿಗಳನ್ನು ಗ್ರಹಿಸಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ",
  "a7.y":"ಹೌದು, ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣ",
  "a7.n":"ಇಲ್ಲ, ನಿರ್ಧರಿಸುವ ಲಕ್ಷಣವಲ್ಲ",
  "name":"ಜೀವ ಜಗತ್ತು: ವರ್ಗೀಕರಣ ಶಾಸ್ತ್ರ ಮತ್ತು ದ್ವಿನಾಮ ನಾಮಕರಣ","short":"ಜಾತಿ ಪ್ರಭೇದ",
  "fsub":"ಪ್ರತಿ ಪ್ರಭೇದಕ್ಕೆ ಎರಡು ಭಾಗದ ಲ್ಯಾಟಿನ್ ಹೆಸರು; ಶ್ರೇಣಿಯಲ್ಲಿ ಕೆಳಗೆ ಹೋದಂತೆ ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ ಸದಸ್ಯರು ಕಡಿಮೆ, ಸಮಾನ ಲಕ್ಷಣಗಳು ಹೆಚ್ಚು",
  "idea":"ಜೀವಿಗಳನ್ನು ಗುರುತಿಸುವ, ಹೆಸರಿಸುವ ಮತ್ತು ವರ್ಗೀಕರಿಸುವ ವಿಜ್ಞಾನವೇ ವರ್ಗೀಕರಣ ಶಾಸ್ತ್ರ. ಪ್ರತಿ ಪ್ರಭೇದಕ್ಕೆ ಎರಡು ಭಾಗದ ವೈಜ್ಞಾನಿಕ ಹೆಸರು ಇದೆ (ದ್ವಿನಾಮ ನಾಮಕರಣ, ಲಿನೇಯಸ್): ಮೊದಲು ಜಾತಿಯ ಹೆಸರು, ದೊಡ್ಡ ಅಕ್ಷರದಿಂದ, ನಂತರ ಪ್ರಭೇದ ಪದ ಸಣ್ಣ ಅಕ್ಷರಗಳಲ್ಲಿ, ಮುದ್ರಣದಲ್ಲಿ ಓರೆಯಾಗಿ. ಪ್ರಭೇದಗಳನ್ನು ದೊಡ್ಡ ದೊಡ್ಡ ವರ್ಗಗಳಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ: ಜಾತಿ, ಕುಟುಂಬ, ಗಣ, ವರ್ಗ, ವಂಶ (ಸಸ್ಯಗಳಲ್ಲಿ ವಿಭಾಗ), ಸಾಮ್ರಾಜ್ಯ. ಇದೇ ವರ್ಗೀಕರಣ ಶ್ರೇಣಿ.",
  "p.org":"ಜೀವಿ","p.rank":"ಹಂತ (1 = ಸಾಮ್ರಾಜ್ಯ, 7 = ಪ್ರಭೇದ)",
  "ex.mango":"🥭 ತೋಟದಲ್ಲಿ ಮಾವಿಗೆ ಹೆಸರು","ex.human":"🧍 ಮಾನವ: ತರಗತಿಯಲ್ಲಿ ಹೋಮೋ ಸೇಪಿಯನ್ಸ್","ex.herbarium":"🌾 ಶಾಲಾ ಹರ್ಬೇರಿಯಂನಲ್ಲಿ ಗೋಧಿ ಹಾಳೆ","ex.hierarchy":"🪰 ಮನೆನೊಣ: ಸಾಮ್ರಾಜ್ಯದಿಂದ ಪ್ರಭೇದದವರೆಗೆ",
  "o.mango":"ಮಾವು","o.human":"ಮಾನವ","o.fly":"ಮನೆನೊಣ","o.wheat":"ಗೋಧಿ",
  "r.0":"ಸಾಮ್ರಾಜ್ಯ","r.1":"ವಂಶ (ವಿಭಾಗ)","r.2":"ವರ್ಗ","r.3":"ಗಣ","r.4":"ಕುಟುಂಬ","r.5":"ಜಾತಿ","r.6":"ಪ್ರಭೇದ",
  "v.org":"ಜೀವಿ","v.bin":"ವೈಜ್ಞಾನಿಕ ಹೆಸರು","v.grp":"ಈ ಹಂತದಲ್ಲಿ ಗುಂಪು","v.n":"ಗುಂಪಿನಲ್ಲಿ ತಿಳಿದ ಪ್ರಭೇದಗಳು","v.pct":"ತನ್ನ ಸಾಮ್ರಾಜ್ಯದಲ್ಲಿ ಪಾಲು","v.d":"ಕೆಳಗಿನ ಹಂತಗಳು, ಪ್ರಭೇದದವರೆಗೆ",
  "t1":"{org} ({bin}) ಹಂತ {rk} ನಲ್ಲಿ {grp} ಗೆ ಸೇರುತ್ತದೆ; ಆ ಗುಂಪಿನಲ್ಲಿ ಸುಮಾರು {n} ತಿಳಿದ ಪ್ರಭೇದಗಳಿವೆ.",
  "t2":"ಸಾಮ್ರಾಜ್ಯ {kg} ನಲ್ಲಿ ಸುಮಾರು {nk} ಪ್ರಭೇದಗಳು; {grp} ನಲ್ಲಿ ಸುಮಾರು {n}, ಅಂದರೆ {pct} % ಮಾತ್ರ. ಪ್ರಭೇದದವರೆಗೆ ಇನ್ನೂ {d} ಮೆಟ್ಟಿಲು; ಅಲ್ಲಿ ಒಂದೇ ಬಗೆ ಉಳಿಯುತ್ತದೆ, ಸದಸ್ಯರಲ್ಲಿ ಸಮಾನ ಲಕ್ಷಣಗಳು ಅತಿ ಹೆಚ್ಚು.",
  "t2.k":"ಸಾಮ್ರಾಜ್ಯ ಅತಿ ಮೇಲಿನ ಹಂತ: {kg} ನಲ್ಲಿ ಸುಮಾರು {nk} ತಿಳಿದ ಪ್ರಭೇದಗಳು, ಕೆಲವೇ ಮೂಲ ಲಕ್ಷಣಗಳಿಂದ ಜೋಡಣೆ. ಗುಂಪುಗಳು ಕುಗ್ಗುವುದನ್ನು ನೋಡಲು ಹಂತವನ್ನು ಕೆಳಗೆ ಸರಿಸಿ.",
  "t3.mango":"ಸ್ಥಳೀಯ ಹೆಸರುಗಳು ಬೇರೆ (ಆಮ್, ಮಾಮಿಡಿ, ಮಾಂಗಾ, ಮಾವು), ಆದರೆ ವಿಜ್ಞಾನಿಗಳು ಎಲ್ಲೆಡೆ ಮ್ಯಾಂಜಿಫೆರಾ ಇಂಡಿಕಾ ಎಂದೇ ಬರೆಯುತ್ತಾರೆ: ಮ್ಯಾಂಜಿಫೆರಾ ಜಾತಿ, ಇಂಡಿಕಾ ಪ್ರಭೇದ ಪದ.",
  "t3.human":"ನಾವು ಹೋಮೋ ಸೇಪಿಯನ್ಸ್. ನಮ್ಮ ಜಾತಿ ಹೋಮೋದಲ್ಲಿ ಜೀವಂತ ಪ್ರಭೇದ ಒಂದೇ; ನಮ್ಮ ಕುಟುಂಬ ಹೋಮಿನಿಡೇ ದೊಡ್ಡ ವಾನರಗಳ ಕುಟುಂಬ. ಕೈಯಲ್ಲಿ ಬರೆದ ಹೆಸರಿನ ಕೆಳಗೆ ಗೆರೆ, ಮುದ್ರಿತ ಹೆಸರು ಓರೆ ಅಕ್ಷರದಲ್ಲಿ.",
  "t3.herbarium":"ಹರ್ಬೇರಿಯಂನಲ್ಲಿ ಒಣಗಿಸಿ ಒತ್ತಿದ ಸಸ್ಯಗಳನ್ನು ಹಾಳೆಗಳ ಮೇಲೆ ಚೀಟಿಯೊಂದಿಗೆ ಇಡುತ್ತಾರೆ: ಹೆಸರು, ಕುಟುಂಬ, ಸಂಗ್ರಹಿಸಿದ ಸ್ಥಳ, ದಿನಾಂಕ, ಸಂಗ್ರಹಕಾರ. ಇದು ವರ್ಗೀಕರಣ ತಜ್ಞರ ಉಗ್ರಾಣ.",
  "t3.hierarchy":"ಮನೆನೊಣ ಮತ್ತು ಮಾನವ ಪ್ರಾಣಿ ಸಾಮ್ರಾಜ್ಯವನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: ವಂಶದಿಂದ ಕೆಳಗೆ ಬೇರೆ ಗುಂಪುಗಳು. ಎರಡು ಜೀವಿಗಳು ಎಷ್ಟು ಕಡಿಮೆ ಹಂತಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆಯೋ ಅಷ್ಟು ದೂರದ ಸಂಬಂಧ.",
  "t4":"ಕೇಳಿ: ಸ್ಥಳೀಯ ಹೆಸರಿಗಿಂತ ವೈಜ್ಞಾನಿಕ ಹೆಸರು ಏಕೆ ಉತ್ತಮ? ಯಾವುವು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು: ಒಂದೇ ಕುಟುಂಬದ ಎರಡು ಸದಸ್ಯರೋ, ಒಂದೇ ಗಣದ ಎರಡು ಸದಸ್ಯರೋ?",
  "c.set.mango":"ಹೊಲ: ಮಾವಿನ ತೋಟ","c.set.human":"ಶಾಲೆ: ಜೀವಶಾಸ್ತ್ರ ತರಗತಿ","c.set.herbarium":"ಪ್ರಯೋಗಾಲಯ: ಹರ್ಬೇರಿಯಂ ಹಾಳೆ","c.set.hierarchy":"ಅಡುಗೆಮನೆ: ಮನೆನೊಣ",
  "c.n":"ಈ ಗುಂಪಿನಲ್ಲಿ ≈ {n} ತಿಳಿದ ಪ್ರಭೇದಗಳು","c.more":"ಕೆಳಗೆ: ಪ್ರಭೇದ ಕಡಿಮೆ, ಸಮಾನ ಲಕ್ಷಣ ಹೆಚ್ಚು",
  "q1":"ಫಲಕದಲ್ಲಿ: {org}, ಹಂತ {rk}. ಈ ಹಂತದಲ್ಲಿ ಅದರ ಗುಂಪಿನ ಹೆಸರೇನು, ಪ್ರಭೇದದವರೆಗೆ ಕೆಳಗೆ ಎಷ್ಟು ಹಂತಗಳು?",
  "s1a":"{rk}: {grp}","s1b":"ಪ್ರಭೇದ ಹಂತ 7, ಆದ್ದರಿಂದ 7 − {k} = {d}","a1":"{grp}; ಕೆಳಗೆ {d} ಹಂತಗಳು",
  "q2":"{e} ಗಾಗಿ ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ \"{bad}\" ಎಂದು ಬರೆದ. ವೈಜ್ಞಾನಿಕ ಹೆಸರನ್ನು ಸರಿಯಾಗಿ ಬರೆಯಿರಿ.",
  "s2a":"ಮೊದಲು ಜಾತಿ, ದೊಡ್ಡ ಅಕ್ಷರದಿಂದ: {g}","s2b":"ನಂತರ ಪ್ರಭೇದ ಪದ, ಎಲ್ಲ ಸಣ್ಣ ಅಕ್ಷರ: {s}; ಮುದ್ರಣದಲ್ಲಿ ಓರೆ (ಕೈಯಲ್ಲಿ ಬರೆದರೆ ಪ್ರತಿ ಪದದ ಕೆಳಗೆ ಗೆರೆ)",
  "q3":"ಒಂದು ಹರ್ಬೇರಿಯಂನಲ್ಲಿ {f} ಕುಟುಂಬಗಳಿವೆ. ಪ್ರತಿ ಕುಟುಂಬದಲ್ಲಿ {g} ಜಾತಿಗಳು, ಪ್ರತಿ ಜಾತಿಯಲ್ಲಿ {s} ಪ್ರಭೇದಗಳು, ಒಂದೊಂದಕ್ಕೆ ಒಂದು ಹಾಳೆ. ಎಷ್ಟು ಜಾತಿಗಳು, ಎಷ್ಟು ಹಾಳೆಗಳು?",
  "s3a":"ಜಾತಿಗಳು = {f} × {g} = {x}","a3":"{y} ಜಾತಿಗಳು; {x} ಹಾಳೆಗಳು",
  "q4":"{a} ಮತ್ತು {b} ಯಾವ ಹಂತದವರೆಗೆ ಒಂದೇ ಗುಂಪಿನಲ್ಲಿವೆ?",
  "s4a":"ಮೇಲಿನಿಂದ ಹೋಲಿಸಿ: {a} ಮತ್ತು {b}","s4b":"ಮೊದಲ {n} ಹಂತಗಳು ಸಮಾನ; ಕೆಳಗಿನ ಸಮಾನ ಹಂತ {rk}: {grp}","s4c":"ಸಾಮ್ರಾಜ್ಯವೇ ಬೇರೆ, ಆದ್ದರಿಂದ ಸಮಾನ ಹಂತವಿಲ್ಲ",
  "a4":"{n} ಹಂತಗಳು, {rk} ({grp}) ವರೆಗೆ","a4.0":"ಯಾವುದೂ ಇಲ್ಲ: ಸಾಮ್ರಾಜ್ಯ ಬೇರೆ"
 }
},
kw:{
  en:{law:["binomial nomenclature","binomial name","nomenclature","scientific name","taxonomic hierarchy","taxonomic categor","taxonomic rank","genus","herbarium","linnaeus","living world","homo sapiens","mangifera"],
    ex:{mango:["mango","mangifera","orchard"],human:["human","homo sapiens","hominidae"],herbarium:["herbarium","wheat","triticum"],hierarchy:["housefly","house fly","musca","hierarchy"]},
    param:{rank:["rank"]},
    lw:["binomial nomenclature","binomial name","nomenclature","scientific name","taxonomic hierarch","hierarchy","taxonomic categor","taxonomic rank","genus","herbarium","linnaeus","living world","homo sapiens","mangifera","musca domestica","triticum"],
    o:{mango:["mango","mangifera"],human:["human","homo sapiens"," man "],fly:["housefly","house fly","musca"],wheat:["wheat","triticum"]},
    rk:{r1:["kingdom"],r2:["phylum","division"],r3:["class "],r4:["order"],r5:["family","hominidae"],r6:["genus","which genus"],r7:["species"]}},
  es:{law:["nomenclatura binomial","nombre binomial","nomenclatura","nombre científico","jerarquía taxonómica","categoría taxonómica","género","herbario","linneo"],
    ex:{mango:["mango","huerto"],human:["humano","homo sapiens"],herbarium:["herbario","trigo"],hierarchy:["mosca","jerarquía"]},
    param:{rank:["categoría"]},
    lw:["nomenclatura binomial","nombre binomial","nomenclatura","nombre científico","jerarquía","categoría taxonómica","género","herbario","linneo","homo sapiens","mangifera"],
    o:{mango:["mango"],human:["humano","homo sapiens"],fly:["mosca"],wheat:["trigo"]},
    rk:{r1:["reino"],r2:["filo","división"],r3:["clase "],r4:["orden"],r5:["familia"],r6:["género"],r7:["especie"]}},
  hi:{law:["द्विनाम","नामपद्धति","नामकरण","वैज्ञानिक नाम","वर्गिकी","पदानुक्रम","हर्बेरियम","जीव जगत"],
    ex:{mango:["आम","बाग़","बाग"],human:["मनुष्य","मानव","होमो सेपियन्स"],herbarium:["हर्बेरियम","गेहूँ","गेहूं"],hierarchy:["मक्खी","पदानुक्रम"]},
    param:{rank:["संवर्ग"]},
    lw:["द्विनाम","नामपद्धति","वैज्ञानिक नाम","वर्गिकी","पदानुक्रम","हर्बेरियम","जीव जगत","होमो सेपियन्स"],
    o:{mango:["आम"],human:["मनुष्य","मानव"],fly:["मक्खी"],wheat:["गेहूँ","गेहूं"]},
    rk:{r1:["जगत"],r2:["संघ","प्रभाग"],r3:["वर्ग "],r4:["गण"],r5:["कुल"],r6:["वंश"],r7:["जाति"]}},
  te:{law:["ద్వినామ","నామకరణ","శాస్త్రీయ నామం","శాస్త్రీయ పేరు","వర్గీకరణ శ్రేణి","హెర్బేరియం","జీవ ప్రపంచం"],
    ex:{mango:["మామిడి","తోట"],human:["మనిషి","మానవ","హోమో సేపియన్స్"],herbarium:["హెర్బేరియం","గోధుమ"],hierarchy:["ఈగ","శ్రేణి"]},
    param:{rank:["స్థాయి"]},
    lw:["ద్వినామ","నామకరణ","శాస్త్రీయ నామ","శాస్త్రీయ పేరు","వర్గీకరణ శ్రేణి","హెర్బేరియం","జీవ ప్రపంచం","ప్రజాతి"],
    o:{mango:["మామిడి"],human:["మనిషి","మానవ"],fly:["ఈగ"],wheat:["గోధుమ"]},
    rk:{r1:["రాజ్యం"],r2:["వర్గం","విభాగం"],r3:["తరగతి"],r4:["క్రమం"],r5:["కుటుంబం"],r6:["ప్రజాతి"],r7:["జాతి"]}},
  ta:{law:["இருசொற் பெயர்","பெயரிடுதல்","அறிவியல் பெயர்","வகைப்பாட்டு படிநிலை","வகைப்பாட்டியல்","உலர் தாவரத் தொகுப்பு","ஹெர்பேரியம்"],
    ex:{mango:["மாம்பழ","மாமர","மா ","தோப்பு"],human:["மனிதன்","மனித","ஹோமோ சேப்பியன்ஸ்"],herbarium:["ஹெர்பேரியம்","உலர் தாவர","கோதுமை"],hierarchy:["ஈயின்","வீட்டு ஈ","படிநிலை"]},
    param:{rank:["படி"]},
    lw:["இருசொற்","பெயரிடுதல்","அறிவியல் பெயர்","படிநிலை","வகைப்பாட்டியல்","உலர் தாவர","ஹெர்பேரியம்","பேரினம்"],
    o:{mango:["மாம்பழ","மாமர"],human:["மனித"],fly:["வீட்டு ஈ","ஈயின்"],wheat:["கோதுமை"]},
    rk:{r1:["உலகம்"],r2:["தொகுதி","பிரிவு"],r3:["வகுப்பு"],r4:["வரிசை"],r5:["குடும்ப"],r6:["பேரினம்"],r7:["சிற்றினம்"]}},
  kn:{law:["ದ್ವಿನಾಮ","ನಾಮಕರಣ","ವೈಜ್ಞಾನಿಕ ಹೆಸರು","ವರ್ಗೀಕರಣ ಶ್ರೇಣಿ","ಹರ್ಬೇರಿಯಂ","ಜೀವ ಜಗತ್ತು"],
    ex:{mango:["ಮಾವು","ಮಾವಿನ","ತೋಟ"],human:["ಮಾನವ","ಹೋಮೋ ಸೇಪಿಯನ್ಸ್"],herbarium:["ಹರ್ಬೇರಿಯಂ","ಗೋಧಿ"],hierarchy:["ಮನೆನೊಣ","ನೊಣ","ಶ್ರೇಣಿ"]},
    param:{rank:["ಹಂತ"]},
    lw:["ದ್ವಿನಾಮ","ನಾಮಕರಣ","ವೈಜ್ಞಾನಿಕ ಹೆಸರು","ವರ್ಗೀಕರಣ ಶ್ರೇಣಿ","ಹರ್ಬೇರಿಯಂ","ಜೀವ ಜಗತ್ತು"],
    o:{mango:["ಮಾವು","ಮಾವಿನ"],human:["ಮಾನವ"],fly:["ನೊಣ"],wheat:["ಗೋಧಿ"]},
    rk:{r1:["ಸಾಮ್ರಾಜ್ಯ"],r2:["ವಂಶ","ವಿಭಾಗ"],r3:["ವರ್ಗ "],r4:["ಗಣ"],r5:["ಕುಟುಂಬ"],r6:["ಜಾತಿ"],r7:["ಪ್ರಭೇದ"]}}
}
});
})(window.TB);
