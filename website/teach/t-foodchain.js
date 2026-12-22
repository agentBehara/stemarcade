// Food Chains & the 10% Rule — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick,exT}=TB;
const ID='foodchain', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const kj=x=>fmt(x,x>=100?0:1)+' kJ';
// simple organisms, centred at (x,y), about 60 px wide at s = 1
function critter(c,k,x,y,s,t){ c.save(); c.translate(x,y+Math.sin(t*2+x)*2); c.scale(s,s); c.lineCap='round';
  const quad=(body,stripes,antlers,spots)=>{ c.strokeStyle=body; c.lineWidth=5; [-18,-8,10,20].forEach(l=>{ c.beginPath(); c.moveTo(l,4); c.lineTo(l+Math.sin(t*6+l)*3,24); c.stroke(); });
    c.fillStyle=body; c.strokeStyle='#555'; c.lineWidth=1.5; c.beginPath(); c.ellipse(0,0,28,13,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(30,-12,10,0,7); c.fill(); c.stroke(); c.strokeStyle=body; c.lineWidth=4; c.beginPath(); c.moveTo(-27,-2); c.lineTo(-38,8); c.stroke();
    if(stripes){ c.strokeStyle='#222'; c.lineWidth=3; for(let i=-16;i<=16;i+=8){ c.beginPath(); c.moveTo(i,-12); c.lineTo(i+3,0); c.stroke(); } }
    if(antlers){ c.strokeStyle='#6d4c41'; c.lineWidth=3; c.beginPath(); c.moveTo(28,-20); c.lineTo(24,-34); c.moveTo(25,-28); c.lineTo(18,-34); c.moveTo(34,-20); c.lineTo(40,-34); c.stroke(); }
    if(spots){ c.fillStyle='#333'; [[-10,-3],[8,4],[14,-6]].forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); }); } };
  const fish=(col,len)=>{ c.fillStyle=col; c.beginPath(); c.ellipse(0,0,len,len*0.38,0,0,7); c.fill(); c.beginPath(); c.moveTo(-len*0.9,0); c.lineTo(-len*1.4,-len*0.4+Math.sin(t*8)*3); c.lineTo(-len*1.4,len*0.4); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(len*0.6,-len*0.08,2.5,0,7); c.fill(); };
  if(k==='grass'){ c.strokeStyle='#7cb342'; c.lineWidth=3; for(let i=-4;i<=4;i++){ c.beginPath(); c.moveTo(i*7,22); c.quadraticCurveTo(i*7+4,0,i*8+Math.sin(t*2+i)*4,-22); c.stroke(); } }
  else if(k==='deer') quad('#a1693d',false,true,false);
  else if(k==='tiger') quad('#f08c2e',true,false,false);
  else if(k==='algae'){ for(let i=0;i<9;i++){ c.fillStyle=i%2?'#66bb6a':'#9ccc65'; c.beginPath(); c.arc(Math.cos(i*0.7)*18*(i%3/2+0.4),Math.sin(i*1.3)*14,6,0,7); c.fill(); } }
  else if(k==='fish'){ c.translate(-12,-6); fish('#90a4ae',14); c.translate(26,14); fish('#b0bec5',12); }
  else if(k==='heron'){ c.strokeStyle='#90a4ae'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,8); c.lineTo(-6,30); c.moveTo(4,8); c.lineTo(6,30); c.stroke(); c.fillStyle='#cfd8dc'; c.beginPath(); c.ellipse(0,0,20,11,-0.3,0,7); c.fill();
    c.strokeStyle='#cfd8dc'; c.lineWidth=5; c.beginPath(); c.moveTo(14,-6); c.quadraticCurveTo(26,-20,18,-34); c.stroke(); c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(20,-36,6,0,7); c.fill(); c.strokeStyle='#ffb300'; c.lineWidth=3; c.beginPath(); c.moveTo(25,-36); c.lineTo(40,-33); c.stroke(); }
  else if(k==='maize'){ c.strokeStyle='#558b2f'; c.lineWidth=4; c.beginPath(); c.moveTo(0,26); c.lineTo(0,-30); c.stroke(); c.fillStyle='#7cb342'; [[-1,0],[1,-12],[-1,-22]].forEach(([d,yy])=>{ c.beginPath(); c.ellipse(d*16,yy,18,4,d*0.6,0,7); c.fill(); }); c.fillStyle='#fbc02d'; c.beginPath(); c.ellipse(7,-6,5,11,0.3,0,7); c.fill(); }
  else if(k==='cow') quad('#eeeeee',false,false,true);
  else if(k==='human'){ c.restore(); person(c,x-12,y+26,0.62,'#ffcc80'); person(c,x+14,y+26,0.5,'#90caf9'); return; }
  else if(k==='plankton'){ for(let i=0;i<14;i++){ c.fillStyle=i%3?'#a5d6a7':'#fff59d'; c.beginPath(); c.arc(Math.sin(i*2.1+t)*24,Math.cos(i*1.7+t*0.8)*16,2.5+(i%3),0,7); c.fill(); } }
  else if(k==='sardine'){ c.translate(-10,-8); fish('#b0bec5',12); c.translate(18,16); fish('#cfd8dc',11); }
  else if(k==='tuna') fish('#1e5f8c',26);
  c.restore(); }
TB.topic({
id:ID, subj:'bio', ord:4, short:'E₂ ≈ 0.1 × E₁',
hint:[],
formula:'E<sub>next</sub> ≈ 10 % × E',
params:{ E:{l:'p.E',u:'kJ',min:1000,max:1000000,step:1000}, eff:{l:'p.eff',u:'%',min:5,max:20,step:1} },
examples:[
  {id:'grass',set:{E:1000000,eff:10},k:['grass','deer','tiger'],bg:['#cddc39','#8bc34a']},
  {id:'pond',set:{E:50000,eff:10},k:['algae','fish','heron'],bg:['#4fc3f7','#0277bd']},
  {id:'farm',set:{E:200000,eff:10},k:['maize','cow','human'],bg:['#d7b46a','#a1887f']},
  {id:'ocean',set:{E:400000,eff:15},k:['plankton','sardine','tuna'],bg:['#1565c0','#0d2c54']}
],
calc(p){ const f=p.eff/100, E2=p.E*f, E3=E2*f; return {f,E2,E3,lost1:p.E-E2,lost2:E2-E3,top:f*f*100}; },
vals(p,r,ex){ return [[exT(this,ex,'l1'),kj(p.E)],[exT(this,ex,'l2'),kj(r.E2)],[exT(this,ex,'l3'),kj(r.E3)],[tx('v.pass'),fmt(p.eff)+' %'],[tx('v.top'),fmt(r.top,2)+' %'],[tx('v.lost'),kj(r.lost1+r.lost2)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), l1=exT(this,ex,'l1'), l2=exT(this,ex,'l2'), l3=exT(this,ex,'l3'), e=fmt(p.eff), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const ok=['grass','pond','farm','ocean'].includes(ex.id);
  out.push((ok?S('i.'+ex.id):'')+' '+S(ex.id==='grass'||ex.id==='farm'?'catchS':'catchP',{l1,E:kj(p.E)}));
  out.push(S('idea'));
  out.push(S('step1',{e,l1,l2,E:kj(p.E),E2:kj(r.E2),lost:kj(r.lost1)}));
  out.push(S('step2',{l2,l3,e,E2:kj(r.E2),E3:kj(r.E3),top:fmt(r.top,2)})+' '+(ok?S('why.'+ex.id):''));
  out.push(S('try',{eff:tx('p.eff')}));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{l1:exT(this,ex,'l1'),E:kj(p.E),p:fmt(p.eff),e2:kj(r.E2),e3:kj(r.E3)}),tx('t2',{lost:kj(r.lost1)}),tx('t3.'+ex.id),tx('t4',{tp:fmt(r.top,2),l3:exT(this,ex,'l3')})]; },
draw(c,W,H,p,r,t,ex){
  const sea=ex.id==='ocean'; sky(c,W,H,sea?'#0b3d7a':THEME.sky2,sea?'#06213f':THEME.sky);
  // setting band at the bottom
  const g=c.createLinearGradient(0,470,0,H); g.addColorStop(0,ex.bg[0]); g.addColorStop(1,ex.bg[1]); c.fillStyle=g; c.fillRect(0,470,W,H-470);
  if(ex.id==='farm'){ c.strokeStyle='#8d6e63'; c.lineWidth=4; for(let x=10;x<W;x+=60){ c.beginPath(); c.moveTo(x,470); c.lineTo(x,500); c.stroke(); } c.beginPath(); c.moveTo(0,480); c.lineTo(W,480); c.stroke(); }
  if(sea){ c.strokeStyle='rgba(255,255,255,0.08)'; c.lineWidth=30; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(150+i*220+Math.sin(t*0.5+i)*20,0); c.lineTo(80+i*220,470); c.stroke(); } }
  // sun: the energy source
  c.fillStyle='#ffd54f'; c.beginPath(); c.arc(330,60,26+Math.sin(t*2)*2,0,7); c.fill();
  const yc=[400,300,200], E=[p.E,r.E2,r.E3], cx=640, wid=E.map(v=>110+390*Math.sqrt(v/p.E));
  arrow(c,330,95,330,yc[0]-46,'#ffd54f',null,4);
  // energy pyramid
  const cols=['#43a047','#fb8c00','#e53935'];
  for(let i=0;i<3;i++){ const w=wid[i], x=cx-w/2, y=yc[i]-40; c.fillStyle=cols[i]; c.globalAlpha=0.85; rr(c,x,y,w,80,10); c.fill(); c.globalAlpha=1;
    critter(c,ex.k[i],70,yc[i],0.9,t);
    label(c,exT(this,ex,'l'+(i+1)),190,yc[i]-14,THEME.ink,15); label(c,tx('c.t'+(i+1)),190,yc[i]+14,THEME.muted,12); }
  // energy packets: most leave each level as heat, about eff % move up
  const keep=Math.max(1,Math.round(100/p.eff));
  for(let i=0;i<30;i++){ const f=(t*0.22+i/30)%1, lane=cx-60+(i*37)%120, y=yc[0]+30-f*240, up=i%keep===0, lvl=y<yc[0]-40?(y<yc[1]-40?2:1):0;
    if(lvl>0&&!up){ const d=(yc[0]-40-y)/40; if(d>1) continue; c.globalAlpha=1-d; c.fillStyle=THEME.fric; c.beginPath(); c.arc(lane+d*120,y+d*10,4,0,7); c.fill(); c.globalAlpha=1; continue; }
    if(lvl>1&&i%(keep*keep)!==0){ const d=(yc[1]-40-y)/40; if(d>1) continue; c.globalAlpha=1-d; c.fillStyle=THEME.fric; c.beginPath(); c.arc(lane+d*120,y+d*10,4,0,7); c.fill(); c.globalAlpha=1; continue; }
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(lane,y,4,0,7); c.fill(); }
  for(let i=0;i<3;i++) label(c,kj(E[i]),cx,yc[i],THEME.ink,17);
  // heat lost at each step
  [[r.lost1,yc[0]-40,wid[1]],[r.lost2,yc[1]-40,wid[2]]].forEach(([q,y,w])=>{ const x=cx+w/2+8; arrow(c,x,y,x+50,y-26,THEME.fric,null,4); label(c,tx('c.heat',{q:kj(q)}),Math.min(x+120,880),y-34,THEME.fric,13); });
  readout(c,[`E₂ = ${kj(p.E)} × ${fmt(p.eff)} % = ${kj(r.E2)}`,`E₃ = ${kj(r.E2)} × ${fmt(p.eff)} % = ${kj(r.E3)}`],W-330,20);
  c.font='700 12px '+CF; c.textAlign='center'; c.fillStyle=THEME.muted; c.fillText(tx('c.scale'),cx,yc[0]+56,400);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const K=pick(['a','b']); return [{q:tx('g1q.'+K),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)}]; })()); },
_probG1(p,r,ex){
  const l1=exT(this,ex,'l1'), l3=exT(this,ex,'l3');
  const cur={from:true,q:tx('q1',{E:kj(p.E),p:fmt(p.eff),l1,l3}),steps:[`E₂ = ${kj(p.E)} × ${fmt(p.eff)} % = ${kj(r.E2)}`,`E₃ = ${kj(r.E2)} × ${fmt(p.eff)} % = ${kj(r.E3)}`],ans:tx('a1',{e:kj(r.E3),l3})};
  const E=pick([10000,20000,50000]);
  const q2={q:tx('q2',{E:kj(E)}),steps:[`${kj(E)} × 10 % = ${kj(E/10)}`,`${kj(E/10)} × 10 % = ${kj(E/100)}`,`${kj(E/100)} × 10 % = ${kj(E/1000)}`],ans:tx('a2',{e:kj(E/1000)})};
  const F=pick([500000,800000,1200000]), n=F/10000, n2=F/100000;
  const q3={q:tx('q3',{F:kj(F)}),steps:[tx('s3a',{F:kj(F),n}),tx('s3b',{F:kj(F),k:kj(F/10),n:n2})],ans:tx('a3',{n,n2})};
  const T=pick([50,80,120]);
  const q4={q:tx('q4',{T:kj(T)}),steps:[tx('s4a',{a:kj(T),b:kj(T*10)}),tx('s4b',{b:kj(T*10),c:kj(T*100)})],ans:kj(T*100)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase();
  const cm=x.raw.match(/\d{1,3}(?:,\d{3})+/);   // 1,000,000
  if(cm){ const v=+cm[0].replace(/,/g,''), a=cm.index, b=a+cm[0].length; nums.forEach(n=>{ if(n.at>=a&&n.at<b) n.kind='used'; }); const mj=/^\s*mj/i.test(x.raw.slice(b)); setP('E',mj?v*1000:v); }
  const bare=[];
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(/^%/.test(a)||x.has(a.slice(0,12),x.KW.pct)){ setP('eff',n.v); n.kind='used'; }
    else if(/^mj/.test(a)){ setP('E',n.v*1000); n.kind='used'; }
    else if(/^kj/.test(a)||x.has(a.slice(0,12),x.KW.kj)){ setP('E',n.v); n.kind='used'; }
    else bare.push(n); });
  const big=bare.filter(n=>n.v>=1000); if(big.length===1&&!cm){ setP('E',big[0].v); big[0].kind='used'; } },
tests:[
  ["en","grassland food chain: grass 1000000 kJ, deer, tiger","grass",{"E":1000000,"eff":10}],
  ["en","pond food chain with algae 50000 kJ and herons, 10 % rule","pond",{"E":50000,"eff":10}],
  ["en","farm: maize to cow to humans, 200000 kJ, energy pyramid","farm",{"E":200000,"eff":10}],
  ["en","ocean food chain plankton, sardine, tuna: 15 % passed on, 400000 kJ","ocean",{"E":400000,"eff":15}],
  ["en","food chain where the grass captures 2,500,000 kJ","grass",{"E":1000000,"eff":10}],
  ["es","cadena alimentaria del océano: plancton, sardina, atún, 15 %","ocean",{"E":400000,"eff":15}],
  ["hi","घास, हिरण और बाघ की आहार शृंखला, 1000000 kJ","grass",{"E":1000000,"eff":10}],
  ["hi","खेत में मक्का से गाय से मनुष्य तक, ऊर्जा पिरामिड","farm",{"E":200000,"eff":10}],
  ["te","చెరువు ఆహార గొలుసు: శైవలాలు, చేపలు, కొంగ, 50000 kJ","pond",{"E":50000,"eff":10}],
  ["te","మొక్కజొన్న, ఆవు, మనుషులు ఆహార గొలుసు, 200000 kJ","farm",{"E":200000,"eff":10}],
  ["ta","கடல் உணவுச் சங்கிலி: மிதவை உயிரி, மத்தி மீன், சூரை, 15 %","ocean",{"E":400000,"eff":15}],
  ["ta","புல், மான்கள், புலி உணவுச் சங்கிலி 10 %","grass",{"E":1000000,"eff":10}],
  ["kn","ಮೆಕ್ಕೆಜೋಳ, ಹಸು, ಮನುಷ್ಯರು ಆಹಾರ ಸರಪಳಿ, 200000 kJ","farm",{"E":200000,"eff":10}],
  ["kn","ಕೊಳದ ಆಹಾರ ಸರಪಳಿ: ಪಾಚಿ, ಮೀನು, ಕೊಕ್ಕರೆ","pond",{"E":50000,"eff":10}]
],
i18n:{
 en:{
  "sw.i.grass":"In a grassland, deer eat the grass and tigers eat the deer.","sw.i.pond":"In a pond, small fish eat the algae and a heron eats the fish.","sw.i.farm":"On a farm, cows eat the maize and people drink the milk and eat the meat.","sw.i.ocean":"In the ocean, sardines eat the plankton and tuna eat the sardines.","sw.catchS":"The {l1} catches {E} (kilojoules: units of energy) from sunlight.","sw.catchP":"The {l1} catch {E} (kilojoules: units of energy) from sunlight.","sw.idea":"A <b>food chain</b> shows who eats whom. Each eater uses most of its food energy to live, and it is lost as <b>heat</b>. Only about one tenth passes on.","sw.step1":"Here {e} % passes up each step. From {l1} to {l2}: {E} × {e} ÷ 100 = <b>{E2}</b>. The other {lost} is lost as heat.","sw.step2":"From {l2} to {l3}: {E2} × {e} ÷ 100 = <b>{E3}</b>. Only {top} % of the starting energy reaches the {l3}.","sw.why.grass":"That is why there are far fewer tigers than deer.","sw.why.pond":"That is why there are far fewer herons than fish.","sw.why.farm":"That is why eating the maize directly feeds more people than feeding it to cows first.","sw.why.ocean":"That is why there are far fewer tuna than sardines.","sw.try":"Try it: move the \"{eff}\" slider and watch the energy bars change.",
  "g1t1":"An ecosystem has living (biotic) parts, such as plants, animals and decomposers, and non-living (abiotic) parts, such as sunlight, water, air, soil and temperature. The food chain links the living parts; the Sun powers it.","g1q.a":"Sort into biotic and abiotic parts of a grassland: grass, sunlight, deer, water, mushrooms, soil.","g1a.a":"biotic: grass, deer, mushrooms; abiotic: sunlight, water, soil","g1q.b":"Sort into biotic and abiotic parts of a pond: fish, temperature, algae, air, frogs, mud.","g1a.b":"biotic: fish, algae, frogs; abiotic: temperature, air, mud","g1s1":"Living things feed, grow and reproduce: they are biotic","g1s2":"Sunlight, water, air, soil and temperature are non-living: abiotic",
  "name":"Food Chains & the 10% Rule",
  "fsub":"only about a tenth of the energy at one level passes to the next",
  "idea":"Producers capture the Sun's energy; each consumer passes on only about 10 % of what it eats, because most is used for living and lost as heat.",
  "p.E":"energy captured by producers","p.eff":"energy passed up each step",
  "ex.grass":"🐅 Grassland: grass → deer → tiger","ex.pond":"🐟 Pond: algae → fish → heron","ex.farm":"🌽 Farm: maize → cow → humans","ex.ocean":"🌊 Ocean: plankton → sardine → tuna",
  "grass.l1":"grass","grass.l2":"deer","grass.l3":"tiger",
  "pond.l1":"algae","pond.l2":"small fish","pond.l3":"heron",
  "farm.l1":"maize","farm.l2":"cow","farm.l3":"humans",
  "ocean.l1":"plankton","ocean.l2":"sardines","ocean.l3":"tuna",
  "v.pass":"passed up each step","v.top":"reaches the top","v.lost":"lost as heat",
  "t1":"The producers ({l1}) capture {E}; only {p} % passes up each step: {e2}, then {e3}.",
  "t2":"The rest ({lost} at the first step) is used for living and lost as heat, so food chains stay short.",
  "t3.grass":"Ask: why does a forest have far fewer tigers than deer?",
  "t3.pond":"Ask: why must a heron catch many fish every day?",
  "t3.farm":"Eating the maize directly feeds about 10 times more people than feeding it to cows first.",
  "t3.ocean":"Tuna are top predators: harmful chemicals such as mercury build up at each step, so big fish carry the most.",
  "t4":"Only {tp} % of the producers' energy reaches the top consumer ({l3}).",
  "c.t1":"producer","c.t2":"primary consumer","c.t3":"secondary consumer","c.heat":"heat: {q}","c.scale":"bar widths are not to scale",
  "q1":"On the board: the producers ({l1}) capture {E} and {p} % passes up each step. How much energy reaches the top consumer ({l3})?",
  "a1":"{e} reach the top consumer ({l3})",
  "q2":"In the chain grass → grasshopper → frog → snake, the grass captures {E}. With the 10 % rule, how much energy reaches the snake?",
  "a2":"{e} reach the snake",
  "q3":"A maize field gives {F} of food energy. A person needs 10,000 kJ a day. How many person-days of food if people eat the maize, and if it is fed to cows first?",
  "s3a":"Eat the maize: {F} ÷ 10,000 kJ = {n} person-days",
  "s3b":"Cows first: {F} × 10 % = {k} → {n} person-days",
  "a3":"{n} person-days directly, but only {n2} via cows",
  "q4":"A tuna gains {T} from the sardines it eats. With the 10 % rule, how much plankton energy was needed?",
  "s4a":"Sardines: {a} ÷ 0.1 = {b}",
  "s4b":"Plankton: {b} ÷ 0.1 = {c}"
 },
 es:{
  "sw.i.grass":"En una pradera, los ciervos comen hierba y los tigres comen ciervos.","sw.i.pond":"En un estanque, los peces pequeños comen algas y una garza come los peces.","sw.i.farm":"En una granja, las vacas comen maíz y las personas beben la leche y comen la carne.","sw.i.ocean":"En el océano, las sardinas comen plancton y los atunes comen sardinas.","sw.catchS":"El productor ({l1}) capta {E} (kilojulios: unidades de energía) de la luz del sol.","sw.catchP":"El productor ({l1}) capta {E} (kilojulios: unidades de energía) de la luz del sol.","sw.idea":"Una <b>cadena alimentaria</b> muestra quién se come a quién. Cada ser usa casi toda la energía de su comida para vivir, y se pierde como <b>calor</b>. Solo pasa más o menos una décima parte.","sw.step1":"Aquí pasa un {e} % en cada paso. De {l1} a {l2}: {E} × {e} ÷ 100 = <b>{E2}</b>. Los otros {lost} se pierden como calor.","sw.step2":"De {l2} a {l3}: {E2} × {e} ÷ 100 = <b>{E3}</b>. Solo el {top} % de la energía inicial llega al último eslabón ({l3}).","sw.why.grass":"Por eso hay muchos menos tigres que ciervos.","sw.why.pond":"Por eso hay muchas menos garzas que peces.","sw.why.farm":"Por eso comer el maíz directamente alimenta a más personas que dárselo antes a las vacas.","sw.why.ocean":"Por eso hay muchos menos atunes que sardinas.","sw.try":"Pruébalo: mueve el control \"{eff}\" y mira cómo cambian las barras de energía.",
  "g1t1":"Un ecosistema tiene partes vivas (bióticas), como plantas, animales y descomponedores, y partes no vivas (abióticas), como la luz solar, el agua, el aire, el suelo y la temperatura. La cadena alimentaria une las partes vivas; el Sol la mueve.","g1q.a":"Clasifica en partes bióticas y abióticas de una pradera: hierba, luz solar, ciervo, agua, setas, suelo.","g1a.a":"bióticas: hierba, ciervo, setas; abióticas: luz solar, agua, suelo","g1q.b":"Clasifica en partes bióticas y abióticas de un estanque: peces, temperatura, algas, aire, ranas, lodo.","g1a.b":"bióticas: peces, algas, ranas; abióticas: temperatura, aire, lodo","g1s1":"Los seres vivos se alimentan, crecen y se reproducen: son bióticos","g1s2":"La luz, el agua, el aire, el suelo y la temperatura no viven: son abióticos",
  "name":"Cadenas alimentarias y regla del 10 %",
  "fsub":"solo cerca de una décima parte de la energía de un nivel pasa al siguiente",
  "idea":"Los productores captan la energía del Sol; cada consumidor transmite solo cerca del 10 % de lo que come, porque la mayor parte se usa para vivir y se pierde como calor.",
  "p.E":"energía captada por los productores","p.eff":"energía que pasa en cada paso",
  "ex.grass":"🐅 Pradera: hierba → ciervo → tigre","ex.pond":"🐟 Estanque: algas → peces → garza","ex.farm":"🌽 Granja: maíz → vaca → personas","ex.ocean":"🌊 Océano: plancton → sardina → atún",
  "grass.l1":"hierba","grass.l2":"ciervo","grass.l3":"tigre",
  "pond.l1":"algas","pond.l2":"peces pequeños","pond.l3":"garza",
  "farm.l1":"maíz","farm.l2":"vaca","farm.l3":"personas",
  "ocean.l1":"plancton","ocean.l2":"sardinas","ocean.l3":"atún",
  "v.pass":"pasa en cada paso","v.top":"llega a la cima","v.lost":"perdida como calor",
  "t1":"Los productores ({l1}) captan {E}; solo el {p} % pasa en cada paso: {e2} y luego {e3}.",
  "t2":"El resto ({lost} en el primer paso) se usa para vivir y se pierde como calor, por eso las cadenas alimentarias son cortas.",
  "t3.grass":"Pregunta: ¿por qué en un bosque hay muchos menos tigres que ciervos?",
  "t3.pond":"Pregunta: ¿por qué una garza debe atrapar muchos peces cada día?",
  "t3.farm":"Comer el maíz directamente alimenta a unas 10 veces más personas que dárselo antes a las vacas.",
  "t3.ocean":"El atún es un depredador final: sustancias dañinas como el mercurio se acumulan en cada paso, así que los peces grandes tienen más.",
  "t4":"Solo el {tp} % de la energía de los productores llega al consumidor final ({l3}).",
  "c.t1":"productor","c.t2":"consumidor primario","c.t3":"consumidor secundario","c.heat":"calor: {q}","c.scale":"los anchos no están a escala",
  "q1":"En la pizarra: los productores ({l1}) captan {E} y pasa el {p} % en cada paso. ¿Cuánta energía llega al consumidor final ({l3})?",
  "a1":"llegan {e} al consumidor final ({l3})",
  "q2":"En la cadena hierba → saltamontes → rana → serpiente, la hierba capta {E}. Con la regla del 10 %, ¿cuánta energía llega a la serpiente?",
  "a2":"llegan {e} a la serpiente",
  "q3":"Un campo de maíz da {F} de energía alimentaria. Una persona necesita 10,000 kJ al día. ¿Para cuántos días-persona alcanza si la gente come el maíz, y si primero se lo comen las vacas?",
  "s3a":"Comer el maíz: {F} ÷ 10,000 kJ = {n} días-persona",
  "s3b":"Primero las vacas: {F} × 10 % = {k} → {n} días-persona",
  "a3":"{n} días-persona directamente, pero solo {n2} a través de las vacas",
  "q4":"Un atún obtiene {T} de las sardinas que come. Con la regla del 10 %, ¿cuánta energía de plancton hizo falta?",
  "s4a":"Sardinas: {a} ÷ 0.1 = {b}",
  "s4b":"Plancton: {b} ÷ 0.1 = {c}"
 },
 hi:{
  "sw.i.grass":"घास के मैदान में हिरण घास खाते हैं और बाघ हिरण खाते हैं।","sw.i.pond":"तालाब में छोटी मछलियाँ शैवाल खाती हैं और बगुला मछलियाँ खाता है।","sw.i.farm":"खेत पर गायें मक्का खाती हैं और लोग दूध पीते हैं और मांस खाते हैं।","sw.i.ocean":"समुद्र में सार्डिन मछलियाँ प्लवक खाती हैं और टूना सार्डिन खाती हैं।","sw.catchS":"सूरज की रोशनी से {l1} को {E} (किलोजूल: ऊर्जा की इकाई) ऊर्जा मिलती है।","sw.catchP":"सूरज की रोशनी से {l1} को {E} (किलोजूल: ऊर्जा की इकाई) ऊर्जा मिलती है।","sw.idea":"<b>आहार शृंखला</b> दिखाती है कि कौन किसे खाता है। हर खाने वाला अपने भोजन की ज़्यादातर ऊर्जा जीने में लगाता है, और वह <b>ऊष्मा</b> बनकर खो जाती है। सिर्फ़ लगभग दसवाँ भाग आगे जाता है।","sw.step1":"यहाँ हर चरण में {e} % आगे जाता है। {l1} से {l2} तक: {E} × {e} ÷ 100 = <b>{E2}</b>। बाक़ी {lost} ऊष्मा बनकर खो जाती है।","sw.step2":"{l2} से {l3} तक: {E2} × {e} ÷ 100 = <b>{E3}</b>। शुरुआती ऊर्जा का सिर्फ़ {top} % {l3} तक पहुँचता है।","sw.why.grass":"इसीलिए हिरणों से बहुत कम बाघ होते हैं।","sw.why.pond":"इसीलिए मछलियों से बहुत कम बगुले होते हैं।","sw.why.farm":"इसीलिए मक्का सीधे खाने से, पहले गायों को खिलाने की तुलना में, ज़्यादा लोगों का पेट भरता है।","sw.why.ocean":"इसीलिए सार्डिन से बहुत कम टूना होती हैं।","sw.try":"करके देखिए: \"{eff}\" स्लाइडर खिसकाइए और ऊर्जा की पट्टियों को बदलते देखिए।",
  "g1t1":"पारितंत्र में सजीव (जैविक) घटक, जैसे पौधे, जंतु और अपघटक, और निर्जीव (अजैविक) घटक, जैसे सूर्य का प्रकाश, पानी, हवा, मिट्टी और ताप होते हैं। आहार शृंखला सजीव घटकों को जोड़ती है; सूर्य इसे ऊर्जा देता है।","g1q.a":"घास के मैदान के जैविक और अजैविक घटक अलग करो: घास, सूर्य का प्रकाश, हिरण, पानी, मशरूम, मिट्टी।","g1a.a":"जैविक: घास, हिरण, मशरूम; अजैविक: सूर्य का प्रकाश, पानी, मिट्टी","g1q.b":"तालाब के जैविक और अजैविक घटक अलग करो: मछली, ताप, शैवाल, हवा, मेंढक, कीचड़।","g1a.b":"जैविक: मछली, शैवाल, मेंढक; अजैविक: ताप, हवा, कीचड़","g1s1":"सजीव भोजन लेते, बढ़ते और जनन करते हैं: ये जैविक हैं","g1s2":"प्रकाश, पानी, हवा, मिट्टी और ताप निर्जीव हैं: अजैविक",
  "name":"आहार शृंखला और 10 % का नियम",
  "fsub":"एक स्तर की ऊर्जा का केवल लगभग दसवाँ भाग अगले स्तर तक पहुँचता है",
  "idea":"उत्पादक सूर्य की ऊर्जा ग्रहण करते हैं; हर उपभोक्ता जो खाता है उसका केवल लगभग 10 % आगे देता है, क्योंकि अधिकांश जीवन क्रियाओं में लगकर ऊष्मा के रूप में नष्ट हो जाता है।",
  "p.E":"उत्पादकों द्वारा ग्रहण की गई ऊर्जा","p.eff":"हर चरण में आगे जाने वाली ऊर्जा",
  "ex.grass":"🐅 घास का मैदान: घास → हिरण → बाघ","ex.pond":"🐟 तालाब: शैवाल → मछली → बगुला","ex.farm":"🌽 खेत: मक्का → गाय → मनुष्य","ex.ocean":"🌊 समुद्र: प्लवक → सार्डिन → टूना",
  "grass.l1":"घास","grass.l2":"हिरण","grass.l3":"बाघ",
  "pond.l1":"शैवाल","pond.l2":"छोटी मछलियाँ","pond.l3":"बगुला",
  "farm.l1":"मक्का","farm.l2":"गाय","farm.l3":"मनुष्य",
  "ocean.l1":"प्लवक","ocean.l2":"सार्डिन मछली","ocean.l3":"टूना मछली",
  "v.pass":"हर चरण में आगे","v.top":"शीर्ष तक पहुँचती है","v.lost":"ऊष्मा के रूप में नष्ट",
  "t1":"{l1} द्वारा ग्रहण की गई ऊर्जा {E} है; हर चरण में केवल {p} % आगे जाती है: {e2}, फिर {e3}।",
  "t2":"बाकी ऊर्जा (पहले चरण में {lost}) जीवन क्रियाओं में लगकर ऊष्मा के रूप में नष्ट होती है, इसलिए आहार शृंखलाएँ छोटी होती हैं।",
  "t3.grass":"पूछिए: जंगल में हिरणों की तुलना में बाघ बहुत कम क्यों होते हैं?",
  "t3.pond":"पूछिए: बगुले को रोज़ बहुत सारी मछलियाँ क्यों पकड़नी पड़ती हैं?",
  "t3.farm":"मक्का सीधे खाने से, पहले गायों को खिलाने की तुलना में लगभग 10 गुना अधिक लोगों का पेट भरता है।",
  "t3.ocean":"टूना शीर्ष शिकारी है: पारे जैसे हानिकारक रसायन हर चरण में जमा होते जाते हैं, इसलिए बड़ी मछलियों में सबसे अधिक होते हैं।",
  "t4":"उत्पादकों की ऊर्जा का केवल {tp} % {l3} तक पहुँचता है।",
  "c.t1":"उत्पादक","c.t2":"प्राथमिक उपभोक्ता","c.t3":"द्वितीयक उपभोक्ता","c.heat":"ऊष्मा: {q}","c.scale":"पट्टियों की चौड़ाई पैमाने पर नहीं है",
  "q1":"बोर्ड पर: {l1} द्वारा ग्रहण की गई ऊर्जा {E} है और हर चरण में {p} % आगे जाती है। {l3} तक कितनी ऊर्जा पहुँचती है?",
  "a1":"{l3} तक {e} पहुँचती है",
  "q2":"शृंखला घास → टिड्डा → मेंढक → साँप में घास {E} ग्रहण करती है। 10 % के नियम से साँप तक कितनी ऊर्जा पहुँचती है?",
  "a2":"साँप तक {e} पहुँचती है",
  "q3":"मक्के का एक खेत {F} भोजन ऊर्जा देता है। एक व्यक्ति को प्रतिदिन 10,000 kJ चाहिए। लोग मक्का सीधे खाएँ तो कितने व्यक्ति-दिन का भोजन होगा, और पहले गायों को खिलाया जाए तो कितने?",
  "s3a":"मक्का सीधे खाएँ: {F} ÷ 10,000 kJ = {n} व्यक्ति-दिन",
  "s3b":"पहले गायें: {F} × 10 % = {k} → {n} व्यक्ति-दिन",
  "a3":"सीधे {n} व्यक्ति-दिन, पर गायों के रास्ते केवल {n2}",
  "q4":"एक टूना सार्डिन खाकर {T} ऊर्जा पाती है। 10 % के नियम से कितनी प्लवक ऊर्जा की ज़रूरत पड़ी?",
  "s4a":"सार्डिन: {a} ÷ 0.1 = {b}",
  "s4b":"प्लवक: {b} ÷ 0.1 = {c}"
 },
 te:{
  "sw.i.grass":"గడ్డి మైదానంలో జింకలు గడ్డిని తింటాయి, పులులు జింకలను తింటాయి.","sw.i.pond":"చెరువులో చిన్న చేపలు నాచును తింటాయి, కొంగ చేపలను తింటుంది.","sw.i.farm":"పొలంలో ఆవులు మొక్కజొన్న తింటాయి, మనుషులు పాలు తాగుతారు, మాంసం తింటారు.","sw.i.ocean":"సముద్రంలో సార్డిన్ చేపలు ప్లవకాలను తింటాయి, ట్యూనా సార్డిన్‌లను తింటుంది.","sw.catchS":"{l1} సూర్యకాంతి నుంచి {E} (కిలోజౌల్: శక్తి ప్రమాణాలు) గ్రహిస్తుంది.","sw.catchP":"{l1} సూర్యకాంతి నుంచి {E} (కిలోజౌల్: శక్తి ప్రమాణాలు) గ్రహిస్తాయి.","sw.idea":"<b>ఆహార గొలుసు</b> ఎవరు ఎవరిని తింటారో చూపిస్తుంది. ప్రతి జీవి తన ఆహార శక్తిలో ఎక్కువ భాగాన్ని బతకడానికే వాడుతుంది, అది <b>వేడిగా</b> పోతుంది. సుమారు పదో వంతు మాత్రమే ముందుకు వెళ్తుంది.","sw.step1":"ఇక్కడ ప్రతి దశలో {e} % ముందుకు వెళ్తుంది. {l1} నుంచి {l2} కి: {E} × {e} ÷ 100 = <b>{E2}</b>. మిగిలిన {lost} వేడిగా పోతుంది.","sw.step2":"{l2} నుంచి {l3} కి: {E2} × {e} ÷ 100 = <b>{E3}</b>. మొదటి శక్తిలో కేవలం {top} % మాత్రమే {l3} కి చేరుతుంది.","sw.why.grass":"అందుకే జింకల కంటే పులులు చాలా తక్కువ.","sw.why.pond":"అందుకే చేపల కంటే కొంగలు చాలా తక్కువ.","sw.why.farm":"అందుకే మొక్కజొన్నను ముందు ఆవులకు పెట్టడం కంటే నేరుగా తింటే ఎక్కువ మందికి ఆహారం అందుతుంది.","sw.why.ocean":"అందుకే సార్డిన్‌ల కంటే ట్యూనాలు చాలా తక్కువ.","sw.try":"ప్రయత్నించండి: \"{eff}\" స్లైడర్‌ను కదిలించి శక్తి పట్టీలు మారడం చూడండి.",
  "g1t1":"పర్యావరణ వ్యవస్థలో సజీవ (జీవ) భాగాలు, మొక్కలు, జంతువులు, విఘటనకారులు; నిర్జీవ (అజీవ) భాగాలు, సూర్యకాంతి, నీరు, గాలి, నేల, ఉష్ణోగ్రత ఉంటాయి. ఆహార గొలుసు సజీవ భాగాలను కలుపుతుంది; సూర్యుడు దానికి శక్తినిస్తాడు.","g1q.a":"గడ్డి మైదానంలో జీవ, అజీవ భాగాలను వేరు చేయండి: గడ్డి, సూర్యకాంతి, జింక, నీరు, పుట్టగొడుగులు, నేల.","g1a.a":"జీవ: గడ్డి, జింక, పుట్టగొడుగులు; అజీవ: సూర్యకాంతి, నీరు, నేల","g1q.b":"చెరువులో జీవ, అజీవ భాగాలను వేరు చేయండి: చేపలు, ఉష్ణోగ్రత, శైవలాలు, గాలి, కప్పలు, బురద.","g1a.b":"జీవ: చేపలు, శైవలాలు, కప్పలు; అజీవ: ఉష్ణోగ్రత, గాలి, బురద","g1s1":"సజీవులు ఆహారం తీసుకుంటాయి, పెరుగుతాయి, ప్రత్యుత్పత్తి చేస్తాయి: ఇవి జీవ భాగాలు","g1s2":"కాంతి, నీరు, గాలి, నేల, ఉష్ణోగ్రత నిర్జీవం: అజీవ భాగాలు",
  "name":"ఆహార గొలుసులు, 10 % నియమం",
  "fsub":"ఒక స్థాయిలోని శక్తిలో సుమారు పదో వంతు మాత్రమే తర్వాతి స్థాయికి చేరుతుంది",
  "idea":"ఉత్పత్తిదారులు సూర్యుని శక్తిని గ్రహిస్తాయి; ప్రతి వినియోగదారు తాను తిన్నదానిలో సుమారు 10 % మాత్రమే ముందుకు ఇస్తుంది, ఎందుకంటే ఎక్కువ భాగం జీవక్రియలకు వాడి ఉష్ణంగా పోతుంది.",
  "p.E":"ఉత్పత్తిదారులు గ్రహించిన శక్తి","p.eff":"ప్రతి దశలో ముందుకు వెళ్ళే శక్తి",
  "ex.grass":"🐅 గడ్డి మైదానం: గడ్డి → జింక → పులి","ex.pond":"🐟 చెరువు: శైవలాలు → చేపలు → కొంగ","ex.farm":"🌽 పొలం: మొక్కజొన్న → ఆవు → మనుషులు","ex.ocean":"🌊 సముద్రం: ప్లవకాలు → సార్డిన్ → ట్యూనా",
  "grass.l1":"గడ్డి","grass.l2":"జింక","grass.l3":"పులి",
  "pond.l1":"శైవలాలు","pond.l2":"చిన్న చేపలు","pond.l3":"కొంగ",
  "farm.l1":"మొక్కజొన్న","farm.l2":"ఆవు","farm.l3":"మనుషులు",
  "ocean.l1":"ప్లవకాలు","ocean.l2":"సార్డిన్ చేపలు","ocean.l3":"ట్యూనా చేప",
  "v.pass":"ప్రతి దశలో ముందుకు","v.top":"పై స్థాయికి చేరేది","v.lost":"ఉష్ణంగా పోయినది",
  "t1":"{l1} {E} గ్రహిస్తుంది; ప్రతి దశలో {p} % మాత్రమే ముందుకు వెళ్తుంది: {e2}, తర్వాత {e3}.",
  "t2":"మిగతా శక్తి (మొదటి దశలో {lost}) జీవక్రియలకు వాడి ఉష్ణంగా పోతుంది, అందుకే ఆహార గొలుసులు చిన్నవిగా ఉంటాయి.",
  "t3.grass":"అడగండి: అడవిలో జింకల కంటే పులులు ఎందుకు చాలా తక్కువగా ఉంటాయి?",
  "t3.pond":"అడగండి: కొంగ రోజూ ఎన్నో చేపలను ఎందుకు పట్టాలి?",
  "t3.farm":"మొక్కజొన్నను నేరుగా తింటే, ముందు ఆవులకు పెట్టడం కంటే సుమారు 10 రెట్లు ఎక్కువ మందికి ఆహారం అందుతుంది.",
  "t3.ocean":"ట్యూనా అగ్ర భక్షకం: పాదరసం వంటి హానికర రసాయనాలు ప్రతి దశలో పేరుకుపోతాయి, కాబట్టి పెద్ద చేపల్లో ఎక్కువగా ఉంటాయి.",
  "t4":"ఉత్పత్తిదారుల శక్తిలో {tp} % మాత్రమే {l3} కు చేరుతుంది.",
  "c.t1":"ఉత్పత్తిదారు","c.t2":"ప్రాథమిక వినియోగదారు","c.t3":"ద్వితీయ వినియోగదారు","c.heat":"ఉష్ణం: {q}","c.scale":"పట్టీల వెడల్పులు స్కేలు ప్రకారం కావు",
  "q1":"బోర్డుపై: {l1} {E} గ్రహిస్తుంది, ప్రతి దశలో {p} % ముందుకు వెళ్తుంది. {l3} కు ఎంత శక్తి చేరుతుంది?",
  "a1":"{l3} కు {e} చేరుతుంది",
  "q2":"గడ్డి → మిడత → కప్ప → పాము గొలుసులో గడ్డి {E} గ్రహిస్తుంది. 10 % నియమం ప్రకారం పాముకు ఎంత శక్తి చేరుతుంది?",
  "a2":"పాముకు {e} చేరుతుంది",
  "q3":"ఒక మొక్కజొన్న పొలం {F} ఆహార శక్తిని ఇస్తుంది. ఒక వ్యక్తికి రోజుకు 10,000 kJ కావాలి. మనుషులు మొక్కజొన్నను నేరుగా తింటే ఎన్ని వ్యక్తి-రోజుల ఆహారం, ముందు ఆవులకు పెడితే ఎన్ని?",
  "s3a":"నేరుగా తింటే: {F} ÷ 10,000 kJ = {n} వ్యక్తి-రోజులు",
  "s3b":"ముందు ఆవులకు: {F} × 10 % = {k} → {n} వ్యక్తి-రోజులు",
  "a3":"నేరుగా {n} వ్యక్తి-రోజులు, ఆవుల ద్వారా కేవలం {n2}",
  "q4":"ఒక ట్యూనా సార్డిన్ చేపలను తిని {T} శక్తి పొందుతుంది. 10 % నియమం ప్రకారం ఎంత ప్లవక శక్తి అవసరమైంది?",
  "s4a":"సార్డిన్: {a} ÷ 0.1 = {b}",
  "s4b":"ప్లవకాలు: {b} ÷ 0.1 = {c}"
 },
 ta:{
  "sw.i.grass":"புல்வெளியில் மான்கள் புல்லை உண்கின்றன, புலிகள் மான்களை உண்கின்றன.","sw.i.pond":"குளத்தில் சிறு மீன்கள் பாசியை உண்கின்றன, கொக்கு மீன்களை உண்கிறது.","sw.i.farm":"பண்ணையில் பசுக்கள் மக்காச்சோளத்தை உண்கின்றன, மக்கள் பாலைக் குடித்து இறைச்சியை உண்கிறார்கள்.","sw.i.ocean":"கடலில் மத்தி மீன்கள் மிதவை உயிரிகளை உண்கின்றன, சூரை மீன்கள் மத்திகளை உண்கின்றன.","sw.catchS":"{l1} சூரிய ஒளியிலிருந்து {E} (கிலோஜூல்: ஆற்றல் அலகுகள்) பிடிக்கிறது.","sw.catchP":"{l1} சூரிய ஒளியிலிருந்து {E} (கிலோஜூல்: ஆற்றல் அலகுகள்) பிடிக்கின்றன.","sw.idea":"<b>உணவுச் சங்கிலி</b> யார் யாரை உண்கிறார்கள் என்று காட்டுகிறது. ஒவ்வொரு உண்ணியும் தன் உணவு ஆற்றலின் பெரும்பகுதியை வாழப் பயன்படுத்துகிறது, அது <b>வெப்பமாக</b> இழக்கப்படுகிறது. சுமார் பத்தில் ஒரு பங்கு மட்டுமே அடுத்ததற்குச் செல்கிறது.","sw.step1":"இங்கே ஒவ்வொரு படியிலும் {e} % மேலே செல்கிறது. {l1} இலிருந்து {l2} க்கு: {E} × {e} ÷ 100 = <b>{E2}</b>. மீதி {lost} வெப்பமாக இழக்கப்படுகிறது.","sw.step2":"{l2} இலிருந்து {l3} க்கு: {E2} × {e} ÷ 100 = <b>{E3}</b>. தொடக்க ஆற்றலில் {top} % மட்டுமே {l3} ஐ அடைகிறது.","sw.why.grass":"அதனால்தான் மான்களை விடப் புலிகள் மிகக் குறைவு.","sw.why.pond":"அதனால்தான் மீன்களை விடக் கொக்குகள் மிகக் குறைவு.","sw.why.farm":"அதனால்தான் மக்காச்சோளத்தை முதலில் பசுக்களுக்குக் கொடுப்பதை விட நேரடியாக உண்டால் அதிக மக்களுக்கு உணவு கிடைக்கிறது.","sw.why.ocean":"அதனால்தான் மத்திகளை விடச் சூரை மீன்கள் மிகக் குறைவு.","sw.try":"முயன்று பாருங்கள்: \"{eff}\" நகர்த்தியை நகர்த்தி, ஆற்றல் பட்டைகள் மாறுவதைப் பாருங்கள்.",
  "g1t1":"சூழல் மண்டலத்தில் உயிருள்ள (உயிரியல்) கூறுகள், தாவரங்கள், விலங்குகள், சிதைப்பவைகள்; உயிரற்ற (உயிரற்றவை) கூறுகள், சூரிய ஒளி, நீர், காற்று, மண், வெப்பநிலை உள்ளன. உணவுச் சங்கிலி உயிருள்ள கூறுகளை இணைக்கிறது; சூரியன் அதற்கு ஆற்றல் தருகிறது.","g1q.a":"புல்வெளியின் உயிருள்ள, உயிரற்ற கூறுகளைப் பிரியுங்கள்: புல், சூரிய ஒளி, மான், நீர், காளான், மண்.","g1a.a":"உயிருள்ளவை: புல், மான், காளான்; உயிரற்றவை: சூரிய ஒளி, நீர், மண்","g1q.b":"குளத்தின் உயிருள்ள, உயிரற்ற கூறுகளைப் பிரியுங்கள்: மீன், வெப்பநிலை, பாசி, காற்று, தவளை, சேறு.","g1a.b":"உயிருள்ளவை: மீன், பாசி, தவளை; உயிரற்றவை: வெப்பநிலை, காற்று, சேறு","g1s1":"உயிருள்ளவை உண்கின்றன, வளர்கின்றன, இனப்பெருக்கம் செய்கின்றன","g1s2":"ஒளி, நீர், காற்று, மண், வெப்பநிலை உயிரற்றவை",
  "name":"உணவுச் சங்கிலி மற்றும் 10 % விதி",
  "fsub":"ஒரு நிலையின் ஆற்றலில் சுமார் பத்தில் ஒரு பங்கு மட்டுமே அடுத்த நிலைக்குச் செல்கிறது",
  "idea":"உற்பத்தியாளர்கள் சூரிய ஆற்றலைப் பிடிக்கின்றன; ஒவ்வொரு நுகர்வோரும் தான் உண்பதில் சுமார் 10 % மட்டுமே கடத்துகிறது, ஏனெனில் பெரும்பகுதி வாழ்க்கைச் செயல்களுக்குப் பயன்பட்டு வெப்பமாக இழக்கப்படுகிறது.",
  "p.E":"உற்பத்தியாளர்கள் பிடிக்கும் ஆற்றல்","p.eff":"ஒவ்வொரு படியிலும் கடத்தப்படும் ஆற்றல்",
  "ex.grass":"🐅 புல்வெளி: புல் → மான் → புலி","ex.pond":"🐟 குளம்: பாசி → மீன் → கொக்கு","ex.farm":"🌽 வயல்: மக்காச்சோளம் → பசு → மனிதர்கள்","ex.ocean":"🌊 கடல்: மிதவை உயிரிகள் → மத்தி → சூரை",
  "grass.l1":"புல்","grass.l2":"மான்","grass.l3":"புலி",
  "pond.l1":"பாசி","pond.l2":"சிறு மீன்கள்","pond.l3":"கொக்கு",
  "farm.l1":"மக்காச்சோளம்","farm.l2":"பசு","farm.l3":"மனிதர்கள்",
  "ocean.l1":"மிதவை உயிரிகள்","ocean.l2":"மத்தி மீன்கள்","ocean.l3":"சூரை மீன்",
  "v.pass":"ஒவ்வொரு படியிலும் கடத்தல்","v.top":"உச்சியை அடைவது","v.lost":"வெப்பமாக இழப்பு",
  "t1":"{l1} {E} பிடிக்கிறது; ஒவ்வொரு படியிலும் {p} % மட்டுமே மேலே செல்கிறது: {e2}, பிறகு {e3}.",
  "t2":"மீதி ஆற்றல் (முதல் படியில் {lost}) வாழ்க்கைச் செயல்களுக்குப் பயன்பட்டு வெப்பமாக இழக்கப்படுகிறது, அதனால் உணவுச் சங்கிலிகள் குறுகியவை.",
  "t3.grass":"கேளுங்கள்: காட்டில் மான்களைவிடப் புலிகள் ஏன் மிகக் குறைவாக உள்ளன?",
  "t3.pond":"கேளுங்கள்: கொக்கு ஏன் ஒவ்வொரு நாளும் பல மீன்களைப் பிடிக்க வேண்டும்?",
  "t3.farm":"மக்காச்சோளத்தை நேரடியாக உண்டால், முதலில் பசுக்களுக்குக் கொடுப்பதைவிடச் சுமார் 10 மடங்கு அதிகமான மக்களுக்கு உணவு கிடைக்கும்.",
  "t3.ocean":"சூரை உச்ச வேட்டையாடி: பாதரசம் போன்ற தீங்கான வேதிப்பொருள்கள் ஒவ்வொரு படியிலும் சேர்கின்றன, எனவே பெரிய மீன்களில் அதிகம் உள்ளன.",
  "t4":"உற்பத்தியாளர்களின் ஆற்றலில் {tp} % மட்டுமே {l3} ஐ அடைகிறது.",
  "c.t1":"உற்பத்தியாளர்","c.t2":"முதல்நிலை நுகர்வோர்","c.t3":"இரண்டாம்நிலை நுகர்வோர்","c.heat":"வெப்பம்: {q}","c.scale":"பட்டை அகலங்கள் அளவுப்படி அல்ல",
  "q1":"பலகையில்: {l1} {E} பிடிக்கிறது, ஒவ்வொரு படியிலும் {p} % மேலே செல்கிறது. {l3} ஐ எவ்வளவு ஆற்றல் அடைகிறது?",
  "a1":"{l3} ஐ {e} அடைகிறது",
  "q2":"புல் → வெட்டுக்கிளி → தவளை → பாம்பு என்ற சங்கிலியில் புல் {E} பிடிக்கிறது. 10 % விதிப்படி பாம்பை எவ்வளவு ஆற்றல் அடையும்?",
  "a2":"பாம்பை {e} அடைகிறது",
  "q3":"ஒரு மக்காச்சோள வயல் {F} உணவு ஆற்றல் தருகிறது. ஒருவருக்கு நாளொன்றுக்கு 10,000 kJ தேவை. மக்கள் மக்காச்சோளத்தை நேரடியாக உண்டால் எத்தனை நபர்-நாள் உணவு, முதலில் பசுக்களுக்குக் கொடுத்தால் எத்தனை?",
  "s3a":"நேரடியாக உண்டால்: {F} ÷ 10,000 kJ = {n} நபர்-நாள்",
  "s3b":"முதலில் பசுக்கள்: {F} × 10 % = {k} → {n} நபர்-நாள்",
  "a3":"நேரடியாக {n} நபர்-நாள், பசுக்கள் வழியாக {n2} மட்டுமே",
  "q4":"ஒரு சூரை மீன் மத்தி மீன்களை உண்டு {T} ஆற்றல் பெறுகிறது. 10 % விதிப்படி எவ்வளவு மிதவை உயிரி ஆற்றல் தேவைப்பட்டது?",
  "s4a":"மத்தி: {a} ÷ 0.1 = {b}",
  "s4b":"மிதவை உயிரிகள்: {b} ÷ 0.1 = {c}"
 },
 kn:{
  "sw.i.grass":"ಹುಲ್ಲುಗಾವಲಿನಲ್ಲಿ ಜಿಂಕೆಗಳು ಹುಲ್ಲು ತಿನ್ನುತ್ತವೆ, ಹುಲಿಗಳು ಜಿಂಕೆಗಳನ್ನು ತಿನ್ನುತ್ತವೆ.","sw.i.pond":"ಕೊಳದಲ್ಲಿ ಸಣ್ಣ ಮೀನುಗಳು ಪಾಚಿಯನ್ನು ತಿನ್ನುತ್ತವೆ, ಕೊಕ್ಕರೆ ಮೀನುಗಳನ್ನು ತಿನ್ನುತ್ತದೆ.","sw.i.farm":"ಜಮೀನಿನಲ್ಲಿ ಹಸುಗಳು ಮೆಕ್ಕೆಜೋಳ ತಿನ್ನುತ್ತವೆ, ಜನರು ಹಾಲು ಕುಡಿಯುತ್ತಾರೆ ಮತ್ತು ಮಾಂಸ ತಿನ್ನುತ್ತಾರೆ.","sw.i.ocean":"ಸಮುದ್ರದಲ್ಲಿ ಬೂತಾಯಿ ಮೀನುಗಳು ಪ್ಲವಕಗಳನ್ನು ತಿನ್ನುತ್ತವೆ, ಟ್ಯೂನಾ ಬೂತಾಯಿಗಳನ್ನು ತಿನ್ನುತ್ತದೆ.","sw.catchS":"{l1} ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ {E} (ಕಿಲೋಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನಗಳು) ಹಿಡಿಯುತ್ತದೆ.","sw.catchP":"{l1} ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ {E} (ಕಿಲೋಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನಗಳು) ಹಿಡಿಯುತ್ತವೆ.","sw.idea":"<b>ಆಹಾರ ಸರಪಳಿ</b> ಯಾರು ಯಾರನ್ನು ತಿನ್ನುತ್ತಾರೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. ಪ್ರತಿ ತಿನ್ನುವ ಜೀವಿ ತನ್ನ ಆಹಾರ ಶಕ್ತಿಯ ಬಹುಪಾಲನ್ನು ಬದುಕಲು ಬಳಸುತ್ತದೆ, ಅದು <b>ಶಾಖವಾಗಿ</b> ಕಳೆದುಹೋಗುತ್ತದೆ. ಸುಮಾರು ಹತ್ತನೇ ಒಂದು ಭಾಗ ಮಾತ್ರ ಮುಂದೆ ಹೋಗುತ್ತದೆ.","sw.step1":"ಇಲ್ಲಿ ಪ್ರತಿ ಹಂತದಲ್ಲಿ {e} % ಮೇಲೆ ಹೋಗುತ್ತದೆ. {l1} ನಿಂದ {l2} ಗೆ: {E} × {e} ÷ 100 = <b>{E2}</b>. ಉಳಿದ {lost} ಶಾಖವಾಗಿ ಕಳೆದುಹೋಗುತ್ತದೆ.","sw.step2":"{l2} ನಿಂದ {l3} ಗೆ: {E2} × {e} ÷ 100 = <b>{E3}</b>. ಆರಂಭದ ಶಕ್ತಿಯ ಕೇವಲ {top} % ಮಾತ್ರ {l3} ಅನ್ನು ತಲುಪುತ್ತದೆ.","sw.why.grass":"ಅದಕ್ಕೇ ಜಿಂಕೆಗಳಿಗಿಂತ ಹುಲಿಗಳು ತುಂಬಾ ಕಡಿಮೆ.","sw.why.pond":"ಅದಕ್ಕೇ ಮೀನುಗಳಿಗಿಂತ ಕೊಕ್ಕರೆಗಳು ತುಂಬಾ ಕಡಿಮೆ.","sw.why.farm":"ಅದಕ್ಕೇ ಮೆಕ್ಕೆಜೋಳವನ್ನು ಮೊದಲು ಹಸುಗಳಿಗೆ ಕೊಡುವುದಕ್ಕಿಂತ ನೇರವಾಗಿ ತಿಂದರೆ ಹೆಚ್ಚು ಜನರಿಗೆ ಆಹಾರ ಸಿಗುತ್ತದೆ.","sw.why.ocean":"ಅದಕ್ಕೇ ಬೂತಾಯಿಗಳಿಗಿಂತ ಟ್ಯೂನಾಗಳು ತುಂಬಾ ಕಡಿಮೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"{eff}\" ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಶಕ್ತಿಯ ಪಟ್ಟಿಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಜೈವಿಕ ಘಟಕಗಳು, ಸಸ್ಯ, ಪ್ರಾಣಿ, ವಿಘಟಕಗಳು; ಅಜೈವಿಕ ಘಟಕಗಳು, ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು, ಗಾಳಿ, ಮಣ್ಣು, ತಾಪ ಇರುತ್ತವೆ. ಆಹಾರ ಸರಪಳಿ ಜೈವಿಕ ಘಟಕಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ; ಸೂರ್ಯ ಅದಕ್ಕೆ ಶಕ್ತಿ ಕೊಡುತ್ತಾನೆ.","g1q.a":"ಹುಲ್ಲುಗಾವಲಿನ ಜೈವಿಕ, ಅಜೈವಿಕ ಘಟಕಗಳನ್ನು ವಿಂಗಡಿಸಿ: ಹುಲ್ಲು, ಸೂರ್ಯನ ಬೆಳಕು, ಜಿಂಕೆ, ನೀರು, ಅಣಬೆ, ಮಣ್ಣು.","g1a.a":"ಜೈವಿಕ: ಹುಲ್ಲು, ಜಿಂಕೆ, ಅಣಬೆ; ಅಜೈವಿಕ: ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು, ಮಣ್ಣು","g1q.b":"ಕೊಳದ ಜೈವಿಕ, ಅಜೈವಿಕ ಘಟಕಗಳನ್ನು ವಿಂಗಡಿಸಿ: ಮೀನು, ತಾಪ, ಪಾಚಿ, ಗಾಳಿ, ಕಪ್ಪೆ, ಕೆಸರು.","g1a.b":"ಜೈವಿಕ: ಮೀನು, ಪಾಚಿ, ಕಪ್ಪೆ; ಅಜೈವಿಕ: ತಾಪ, ಗಾಳಿ, ಕೆಸರು","g1s1":"ಸಜೀವಿಗಳು ಆಹಾರ ಸೇವಿಸಿ, ಬೆಳೆದು, ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತವೆ: ಜೈವಿಕ","g1s2":"ಬೆಳಕು, ನೀರು, ಗಾಳಿ, ಮಣ್ಣು, ತಾಪ ನಿರ್ಜೀವ: ಅಜೈವಿಕ",
  "name":"ಆಹಾರ ಸರಪಳಿ ಮತ್ತು 10 % ನಿಯಮ",
  "fsub":"ಒಂದು ಸ್ತರದ ಶಕ್ತಿಯ ಸುಮಾರು ಹತ್ತನೇ ಒಂದು ಭಾಗ ಮಾತ್ರ ಮುಂದಿನ ಸ್ತರಕ್ಕೆ ಹೋಗುತ್ತದೆ",
  "idea":"ಉತ್ಪಾದಕಗಳು ಸೂರ್ಯನ ಶಕ್ತಿಯನ್ನು ಹಿಡಿಯುತ್ತವೆ; ಪ್ರತಿ ಭಕ್ಷಕವೂ ತಾನು ತಿಂದದ್ದರಲ್ಲಿ ಸುಮಾರು 10 % ಮಾತ್ರ ಮುಂದಕ್ಕೆ ನೀಡುತ್ತದೆ, ಏಕೆಂದರೆ ಹೆಚ್ಚಿನದು ಜೀವಕ್ರಿಯೆಗಳಿಗೆ ಬಳಕೆಯಾಗಿ ಉಷ್ಣವಾಗಿ ನಷ್ಟವಾಗುತ್ತದೆ.",
  "p.E":"ಉತ್ಪಾದಕಗಳು ಹಿಡಿದ ಶಕ್ತಿ","p.eff":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಮುಂದೆ ಹೋಗುವ ಶಕ್ತಿ",
  "ex.grass":"🐅 ಹುಲ್ಲುಗಾವಲು: ಹುಲ್ಲು → ಜಿಂಕೆ → ಹುಲಿ","ex.pond":"🐟 ಕೊಳ: ಪಾಚಿ → ಮೀನು → ಕೊಕ್ಕರೆ","ex.farm":"🌽 ಹೊಲ: ಮೆಕ್ಕೆಜೋಳ → ಹಸು → ಮನುಷ್ಯರು","ex.ocean":"🌊 ಸಮುದ್ರ: ಪ್ಲವಕಗಳು → ಬೂತಾಯಿ → ಟ್ಯೂನ",
  "grass.l1":"ಹುಲ್ಲು","grass.l2":"ಜಿಂಕೆ","grass.l3":"ಹುಲಿ",
  "pond.l1":"ಪಾಚಿ","pond.l2":"ಸಣ್ಣ ಮೀನುಗಳು","pond.l3":"ಕೊಕ್ಕರೆ",
  "farm.l1":"ಮೆಕ್ಕೆಜೋಳ","farm.l2":"ಹಸು","farm.l3":"ಮನುಷ್ಯರು",
  "ocean.l1":"ಪ್ಲವಕಗಳು","ocean.l2":"ಬೂತಾಯಿ ಮೀನುಗಳು","ocean.l3":"ಟ್ಯೂನ ಮೀನು",
  "v.pass":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಮುಂದೆ","v.top":"ತುದಿಗೆ ತಲುಪುವುದು","v.lost":"ಉಷ್ಣವಾಗಿ ನಷ್ಟ",
  "t1":"{l1} {E} ಹಿಡಿಯುತ್ತದೆ; ಪ್ರತಿ ಹಂತದಲ್ಲಿ {p} % ಮಾತ್ರ ಮುಂದೆ ಹೋಗುತ್ತದೆ: {e2}, ನಂತರ {e3}.",
  "t2":"ಉಳಿದ ಶಕ್ತಿ (ಮೊದಲ ಹಂತದಲ್ಲಿ {lost}) ಜೀವಕ್ರಿಯೆಗಳಿಗೆ ಬಳಕೆಯಾಗಿ ಉಷ್ಣವಾಗಿ ನಷ್ಟವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಹಾರ ಸರಪಳಿಗಳು ಚಿಕ್ಕವು.",
  "t3.grass":"ಕೇಳಿ: ಕಾಡಿನಲ್ಲಿ ಜಿಂಕೆಗಳಿಗಿಂತ ಹುಲಿಗಳು ಏಕೆ ಬಹಳ ಕಡಿಮೆ?",
  "t3.pond":"ಕೇಳಿ: ಕೊಕ್ಕರೆ ಪ್ರತಿದಿನ ಅನೇಕ ಮೀನುಗಳನ್ನು ಏಕೆ ಹಿಡಿಯಬೇಕು?",
  "t3.farm":"ಮೆಕ್ಕೆಜೋಳವನ್ನು ನೇರವಾಗಿ ತಿಂದರೆ, ಮೊದಲು ಹಸುಗಳಿಗೆ ತಿನ್ನಿಸುವುದಕ್ಕಿಂತ ಸುಮಾರು 10 ಪಟ್ಟು ಹೆಚ್ಚು ಜನರಿಗೆ ಆಹಾರ ಸಿಗುತ್ತದೆ.",
  "t3.ocean":"ಟ್ಯೂನ ಉನ್ನತ ಬೇಟೆಗಾರ: ಪಾದರಸದಂತಹ ಹಾನಿಕಾರಕ ರಾಸಾಯನಿಕಗಳು ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ದೊಡ್ಡ ಮೀನುಗಳಲ್ಲಿ ಹೆಚ್ಚು ಇರುತ್ತವೆ.",
  "t4":"ಉತ್ಪಾದಕಗಳ ಶಕ್ತಿಯ {tp} % ಮಾತ್ರ {l3} ಗೆ ತಲುಪುತ್ತದೆ.",
  "c.t1":"ಉತ್ಪಾದಕ","c.t2":"ಪ್ರಾಥಮಿಕ ಭಕ್ಷಕ","c.t3":"ದ್ವಿತೀಯ ಭಕ್ಷಕ","c.heat":"ಉಷ್ಣ: {q}","c.scale":"ಪಟ್ಟಿಗಳ ಅಗಲ ಪ್ರಮಾಣಾನುಸಾರವಲ್ಲ",
  "q1":"ಫಲಕದಲ್ಲಿ: {l1} {E} ಹಿಡಿಯುತ್ತದೆ, ಪ್ರತಿ ಹಂತದಲ್ಲಿ {p} % ಮುಂದೆ ಹೋಗುತ್ತದೆ. {l3} ಗೆ ಎಷ್ಟು ಶಕ್ತಿ ತಲುಪುತ್ತದೆ?",
  "a1":"{l3} ಗೆ {e} ತಲುಪುತ್ತದೆ",
  "q2":"ಹುಲ್ಲು → ಮಿಡತೆ → ಕಪ್ಪೆ → ಹಾವು ಸರಪಳಿಯಲ್ಲಿ ಹುಲ್ಲು {E} ಹಿಡಿಯುತ್ತದೆ. 10 % ನಿಯಮದಂತೆ ಹಾವಿಗೆ ಎಷ್ಟು ಶಕ್ತಿ ತಲುಪುತ್ತದೆ?",
  "a2":"ಹಾವಿಗೆ {e} ತಲುಪುತ್ತದೆ",
  "q3":"ಒಂದು ಮೆಕ್ಕೆಜೋಳದ ಹೊಲ {F} ಆಹಾರ ಶಕ್ತಿ ನೀಡುತ್ತದೆ. ಒಬ್ಬರಿಗೆ ದಿನಕ್ಕೆ 10,000 kJ ಬೇಕು. ಜನರು ಮೆಕ್ಕೆಜೋಳವನ್ನು ನೇರವಾಗಿ ತಿಂದರೆ ಎಷ್ಟು ವ್ಯಕ್ತಿ-ದಿನಗಳ ಆಹಾರ, ಮೊದಲು ಹಸುಗಳಿಗೆ ತಿನ್ನಿಸಿದರೆ ಎಷ್ಟು?",
  "s3a":"ನೇರವಾಗಿ ತಿಂದರೆ: {F} ÷ 10,000 kJ = {n} ವ್ಯಕ್ತಿ-ದಿನಗಳು",
  "s3b":"ಮೊದಲು ಹಸುಗಳು: {F} × 10 % = {k} → {n} ವ್ಯಕ್ತಿ-ದಿನಗಳು",
  "a3":"ನೇರವಾಗಿ {n} ವ್ಯಕ್ತಿ-ದಿನಗಳು, ಹಸುಗಳ ಮೂಲಕ ಕೇವಲ {n2}",
  "q4":"ಒಂದು ಟ್ಯೂನ ಬೂತಾಯಿ ಮೀನುಗಳನ್ನು ತಿಂದು {T} ಶಕ್ತಿ ಪಡೆಯುತ್ತದೆ. 10 % ನಿಯಮದಂತೆ ಎಷ್ಟು ಪ್ಲವಕ ಶಕ್ತಿ ಬೇಕಾಯಿತು?",
  "s4a":"ಬೂತಾಯಿ: {a} ÷ 0.1 = {b}",
  "s4b":"ಪ್ಲವಕಗಳು: {b} ÷ 0.1 = {c}"
 }
},
kw:{
  en:{law:["food chain","food web","energy pyramid","pyramid of energy","10% rule","10 % rule","ten percent rule","trophic","producer","primary consumer","herbivore","carnivore","predator"],
    ex:{grass:["grassland","grass","deer","tiger","savanna"],pond:["pond","algae","heron"],farm:["maize","corn","cow","cattle","beef"],ocean:["ocean","plankton","sardine","tuna"]},
    param:{E:["energy"],eff:["efficiency"]},
    pct:["percent","per cent"],kj:["kilojoule"]},
  es:{law:["cadena alimentaria","cadena trófica","red trófica","pirámide de energía","pirámide energética","regla del 10","nivel trófico","productor","consumidor"],
    ex:{grass:["pradera","ciervo","venado","tigre"],pond:["estanque","algas","garza"],farm:["maíz","vaca","ganado"],ocean:["océano","plancton","sardina","atún"]},
    param:{E:["energía"]},
    pct:["por ciento"],kj:["kilojulio"]},
  hi:{law:["आहार शृंखला","आहार श्रृंखला","खाद्य श्रृंखला","आहार जाल","ऊर्जा पिरामिड","10% नियम","10 % नियम","पोषी स्तर","उत्पादक","उपभोक्ता"],
    ex:{grass:["घास","हिरण","बाघ"],pond:["तालाब","शैवाल","बगुला"],farm:["मक्का","मक्के","गाय"],ocean:["समुद्र","प्लवक","सार्डिन","टूना"]},
    param:{E:["ऊर्जा"]},
    pct:["प्रतिशत"],kj:["किलोजूल"]},
  te:{law:["ఆహార గొలుసు","ఆహార జాలకం","శక్తి పిరమిడ్","10% నియమం","10 % నియమం","పోషక స్థాయి","ఉత్పత్తిదారు","వినియోగదారు"],
    ex:{grass:["గడ్డి","జింక","పులి"],pond:["చెరువు","శైవలాలు","శైవలం","కొంగ"],farm:["మొక్కజొన్న","ఆవు","పశువు"],ocean:["సముద్ర","ప్లవకాలు","సార్డిన్","ట్యూనా"]},
    param:{E:["శక్తి"]},
    pct:["శాతం"],kj:["కిలోజౌల్"]},
  ta:{law:["உணவுச் சங்கிலி","உணவுச்சங்கிலி","உணவு வலை","ஆற்றல் பிரமிடு","10% விதி","10 % விதி","ஊட்ட நிலை","உற்பத்தியாளர்","நுகர்வோர்"],
    ex:{grass:["புல்வெளி","மான்கள்","புள்ளிமான்","புலி"],pond:["குளம்","பாசி","கொக்கு"],farm:["மக்காச்சோள","பசுக்கள்","பசுமாடு","மாடுகள்"],ocean:["கடல்","மிதவை உயிரி","மத்தி மீன்","சூரை"]},
    param:{E:["ஆற்றல்"]},
    pct:["சதவீத","விழுக்காடு"],kj:["கிலோஜூல்"]},
  kn:{law:["ಆಹಾರ ಸರಪಳಿ","ಆಹಾರ ಜಾಲ","ಶಕ್ತಿಯ ಪಿರಮಿಡ್","ಶಕ್ತಿ ಪಿರಮಿಡ್","10% ನಿಯಮ","10 % ನಿಯಮ","ಪೋಷಣಾ ಸ್ತರ","ಉತ್ಪಾದಕ","ಭಕ್ಷಕ"],
    ex:{grass:["ಹುಲ್ಲುಗಾವಲು","ಜಿಂಕೆ","ಹುಲಿ"],pond:["ಕೊಳ","ಪಾಚಿ","ಕೊಕ್ಕರೆ"],farm:["ಮೆಕ್ಕೆಜೋಳ","ಹಸು","ದನಕರು"],ocean:["ಸಮುದ್ರ","ಪ್ಲವಕ","ಬೂತಾಯಿ","ಟ್ಯೂನ"]},
    param:{E:["ಶಕ್ತಿ"]},
    pct:["ಶೇಕಡ"],kj:["ಕಿಲೋಜೌಲ್"]}
}
});
})(window.TB);
