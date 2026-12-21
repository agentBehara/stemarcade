// Rusting & Corrosion Prevention — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='corrosion', tx=TB.tr(ID);
const PR=['✗','🎨','Zn ▦','Zn ⚓','🛢️'], PK=['none','paint','galv','anode','oil'];
const COAT=85, FE=7.87; // zinc coat thickness (µm); grams of iron in 1 µm × 1 m²
const fr=i=>{ const s=Math.sin(i*127.1+11.7)*43758.5453; return s-Math.floor(s); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const lossAt=(pk,k,life,y)=>pk==='none'?k*y:pk==='paint'?0.1*k*y:pk==='oil'?0.3*k*y:pk==='anode'?0:(y<=life?0:k*(y-life));
TB.topic({
id:ID, subj:'chem', ord:22, short:"4Fe + 3O₂ → 2Fe₂O₃",
hint:[],
formula:'iron lost = rate × time · 4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O',
params:{ rh:{l:'p.rh',u:'%',min:0,max:100,step:1}, salt:{l:'p.salt',u:'g/L',min:0,max:35,step:0.5}, prot:{l:'p.prot',choice:PR}, yrs:{l:'p.yrs',u:'',min:0.5,max:20,step:0.5} },
examples:[
  {id:'gate',set:{rh:85,salt:0,prot:'✗',yrs:5}},
  {id:'ship',set:{rh:100,salt:35,prot:'Zn ⚓',yrs:10}},
  {id:'bucket',set:{rh:90,salt:0,prot:'Zn ▦',yrs:10}},
  {id:'car',set:{rh:80,salt:5,prot:'🎨',yrs:3}}
],
calc(p){ const pk=PK[PR.indexOf(p.prot)]||'none', h=clamp((p.rh-35)/65,0,1), k=60*h*h*(1+p.salt/7), kz=k/12, life=kz>0?COAT/kz:Infinity;
  const loss=lossAt(pk,k,life,p.yrs), fe=FE*loss, rust=fe*160/112;
  const zn=pk==='galv'?Math.min(COAT,kz*p.yrs):pk==='anode'?FE*k*p.yrs*65.4/55.8:0;
  const bare=k*p.yrs;
  return {pk,h,k,kz,life,loss,fe,rust,zn,bare,lifeT:isFinite(life)?fmt(life):'∞',dry:p.rh<45}; },
vals(p,r){ return [[tx('v.k'),tx('u.rate',{k:fmt(r.k)})],[tx('v.prot'),tx('pr.'+r.pk)],[tx('v.loss'),fmt(r.loss)+' µm'],[tx('v.fe'),fmt(r.fe)+' g'],[tx('v.rust'),fmt(r.rust)+' g'],
  [tx('v.zn'),r.pk==='galv'?fmt(r.zn)+' µm':r.pk==='anode'?fmt(r.zn)+' g/m²':'0']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), y=fmt(p.yrs), l=r.loss<0.05?S('nothing'):fmt(r.loss)+' µm', zg=fmt(r.zn)+' g'+(r.zn>=1000?' '+S('kg',{kg:fmt(r.zn/1000)}):''), out=[], yr=S(p.yrs===1?'yr1':'yrN');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={y,yr,l,rh:fmt(p.rh),salt:fmt(p.salt)};
  out.push(S('i.'+(['gate','ship','bucket','car'].includes(ex.id)?ex.id:'other'),v)+' '+S(p.salt>0?'airSalt':'airNo',v));
  out.push(S('idea'));
  out.push(r.dry?S('dry',v):S('rate',{k:fmt(r.k)}));
  if(r.dry) out.push(S('dryLoss',v)); else out.push(r.pk==='galv'?S('galv',{life:r.lifeT})+' '+S(p.yrs>r.life?'galvAfter':'galvStill',v)
    :S('p.'+r.pk,Object.assign({fe:fmt(r.fe),rust:fmt(r.rust),zg},v)));
  if(r.pk!=='none'&&!r.dry) out.push(S('bare',{b:fmt(r.bare)}));
  out.push(S('try',{lost:tx('c.lost')}));
  return out; },
talk(p,r,ex){ const t1=r.dry?tx('t1d',{rh:fmt(p.rh)}):tx('t1',{rh:fmt(p.rh),salt:fmt(p.salt),k:fmt(r.k)});
  const t2=tx('t2.'+r.pk,{y:fmt(p.yrs),l:fmt(r.loss),fe:fmt(r.fe),rust:fmt(r.rust),life:r.lifeT,zn:fmt(r.zn)});
  return [t1,t2,tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const e=t>=999?1:clamp((t%6)/4.5,0,1), shown=r.loss*e, rf=clamp(Math.sqrt(shown/150),0,1);
  const metal={none:'#7d8792',paint:{gate:'#2e7d32',ship:'#263238',bucket:'#1e88e5',car:'#c62828'}[ex.id],galv:'#b8c4cc',anode:'#7d8792',oil:'#5b6470'}[r.pk];
  const spots=[]; // rectangles where rust may appear
  // ground or sea
  if(ex.id==='ship'){ c.fillStyle='rgba(30,110,170,0.85)'; c.fillRect(0,330,560,210); }
  else { c.fillStyle='rgba(120,140,90,0.5)'; c.fillRect(0,450,560,90); }
  if(ex.id==='gate'){ c.fillStyle=metal; c.fillRect(70,150,420,16); c.fillRect(70,420,420,16);
    for(let i=0;i<9;i++){ const x=82+i*48; c.fillRect(x,150,12,286); spots.push([x,170,12,250]); } spots.push([70,150,420,16]); }
  else if(ex.id==='ship'){ c.fillStyle=metal; c.beginPath(); c.moveTo(40,240); c.lineTo(540,240); c.lineTo(500,420); c.lineTo(90,420); c.closePath(); c.fill();
    c.fillStyle='#eceff1'; c.fillRect(160,180,240,60); spots.push([80,250,420,70],[110,340,370,70]);
    if(r.pk==='anode'){ const left=clamp(1-r.zn/(r.zn+400),0.25,1)*(t>=999?1:1-0.15*e); for(let i=0;i<4;i++){ c.fillStyle='#cfd8dc'; c.fillRect(150+i*80,372,46*left,22); } label(c,'Zn ⚓',300,450,THEME.ink,14); } }
  else if(ex.id==='bucket'){ c.fillStyle=metal; c.beginPath(); c.moveTo(150,200); c.lineTo(410,200); c.lineTo(380,440); c.lineTo(180,440); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(280,205,130,Math.PI,2*Math.PI); c.stroke(); spots.push([180,220,200,200]);
    if(r.pk==='galv'){ c.fillStyle='rgba(255,255,255,0.35)'; for(let i=0;i<14;i++){ c.beginPath(); c.arc(190+fr(i)*180,230+fr(i+50)*190,6+5*fr(i+9),0,7); c.fill(); } } }
  else { c.fillStyle=metal; rr(c,60,230,450,150,40); c.fill(); c.fillStyle='rgba(180,220,255,0.6)'; rr(c,150,180,250,70,20); c.fill();
    c.fillStyle='#212121'; c.beginPath(); c.arc(150,385,42,0,7); c.arc(420,385,42,0,7); c.fill();
    c.strokeStyle='#eceff1'; c.lineWidth=3; c.beginPath(); c.moveTo(250,300); c.lineTo(330,318); c.stroke(); spots.push([250,290,90,36]); label(c,tx('c.scratch'),290,262,THEME.ink,14); }
  if(r.pk==='oil'){ c.fillStyle='rgba(255,230,120,0.18)'; spots.forEach(([x,y,w,h])=>c.fillRect(x,y,w,h)); }
  // rust spots grow with the iron lost
  const n=Math.round(60*rf); c.fillStyle='#b5541c';
  for(let i=0;i<n;i++){ const s=spots[i%spots.length]; const x=s[0]+fr(i)*s[2], y=s[1]+fr(i+99)*s[3]; c.globalAlpha=0.6+0.4*fr(i+7); c.beginPath(); c.arc(x,y,3+6*rf*fr(i+3),0,7); c.fill(); }
  c.globalAlpha=1;
  // water and oxygen arriving
  const drops=Math.round(20*r.h); c.strokeStyle='rgba(110,180,255,0.85)'; c.lineWidth=2;
  for(let i=0;i<drops;i++){ const x=20+fr(i+300)*520, y=30+((t*140+fr(i+200)*400)%380); c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+11); c.stroke(); }
  for(let i=0;i<6;i++){ const x=40+((t*30+i*90)%480), y=70+30*Math.sin(t+i); c.fillStyle='#ef5350'; c.beginPath(); c.arc(x,y,5,0,7); c.arc(x+9,y,5,0,7); c.fill(); }
  if(p.salt>0){ c.fillStyle='#ffffff'; for(let i=0;i<Math.round(p.salt/2);i++){ c.fillRect(30+fr(i+500)*500,ex.id==='ship'?350+fr(i+600)*170:460+fr(i+600)*70,4,4); } }
  const ok=k=>k?'✓':'✗';
  label(c,'💧 '+tx('c.water')+' '+ok(!r.dry),110,24,r.dry?THEME.force:THEME.vel,14);
  label(c,'O₂ '+tx('c.o2')+' ✓',300,24,THEME.good,14);
  label(c,'🧂 '+fmt(p.salt)+' g/L',470,24,THEME.muted,14);
  if(r.dry) label(c,tx('c.dry'),280,120,THEME.gold,16);
  // numbers panel
  readout(c,[tx('c.rate')+': '+fmt(r.k)+' µm/'+tx('c.yr'),tx('c.lost')+': '+fmt(r.loss)+' µm',tx('c.rust')+': '+fmt(r.rust)+' g/m²'],590,14);
  // graph: iron lost against time, bare iron dashed
  const gx=620, gy=210, gw=310, gh=250, ymax=Math.max(r.bare,1), X=y=>gx+gw*y/p.yrs, Y=v=>gy+gh-gh*clamp(v/ymax,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-36,gy-22,gw+56,gh+82,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  c.setLineDash([6,5]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(p.yrs),Y(r.bare)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); for(let i=0;i<=40;i++){ const y=p.yrs*i/40, v=lossAt(r.pk,r.k,r.life,y); i?c.lineTo(X(y),Y(v)):c.moveTo(X(y),Y(v)); } c.stroke();
  const ym=p.yrs*e; c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(ym),Y(lossAt(r.pk,r.k,r.life,ym)),7,0,7); c.fill();
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(tx('c.graph'),gx-30,gy-6,gw+40);
  c.textAlign='right'; c.fillText(fmt(ymax),gx-4,gy+10,30); c.fillText('0',gx-4,gy+gh,30);
  c.textAlign='center'; c.fillText(fmt(p.yrs)+' '+tx('c.yr'),gx+gw-20,gy+gh+20,90); c.fillText(tx('c.time'),gx+gw/2-30,gy+gh+20,150);
  c.fillStyle=THEME.muted; c.textAlign='left'; c.fillText('- - '+tx('pr.none'),gx,gy+gh+44,gw);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{k:fmt(r.k),pn:tx('pr.'+r.pk),y:fmt(p.yrs)}),steps:[tx('s1.'+r.pk,{k:fmt(r.k),y:fmt(p.yrs),l:fmt(r.loss),life:r.lifeT}),`m = 7.87 × ${fmt(r.loss)} = ${fmt(r.fe)} g`],ans:fmt(r.fe)+' g'};
  const [cz,rz]=pick([[85,1],[85,5],[60,2],[100,4],[120,3],[90,6],[50,2]]);
  const q2={q:tx('q2',{c:cz,r:rz}),steps:[tx('s2a'),`${cz} ÷ ${rz} = ${fmt(cz/rz)}`],ans:tx('u.yr',{n:fmt(cz/rz)})};
  const m3=pick([56,112,224,280,560,1120]);
  const q3={q:tx('q3',{m:m3}),steps:['4Fe + 3O₂ → 2Fe₂O₃',tx('s3a'),`m = ${m3} × 320 ÷ 224 = ${fmt(m3*320/224)} g`],ans:fmt(m3*320/224)+' g Fe₂O₃'};
  const [M,w]=pick([[20,4],[30,5],[40,8],[60,10],[45,6],[36,4]]);
  const q4={q:tx('q4',{M,w}),steps:[tx('s4a'),`${M} ÷ ${w} = ${fmt(M/w)}`],ans:tx('u.yr',{n:fmt(M/w)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  const pr=[['panode','Zn ⚓'],['pgalv','Zn ▦'],['ppaint','🎨'],['poil','🛢️'],['pnone','✗']].find(([g])=>x.has(q,KW[g]||[]));
  if(pr) setP('prot',pr[1]);
  nums.forEach(n=>{ const a=after(x,n);
    if(a.startsWith('%')||starts(a,KW.pct)){ setP('rh',n.v); n.kind='used'; }
    else if(a.startsWith('g/')||starts(a,KW.gpl)){ setP('salt',n.v); n.kind='used'; }
    else if(starts(a,KW.yr)){ setP('yrs',n.v); n.kind='used'; } }); },
tests:[
  ["en","iron gate rusting in the monsoon at 85% humidity for 5 years","gate",{"rh":85,"yrs":5}],
  ["en","rusting ship hull in sea water with 35 g/L salt and sacrificial zinc blocks, 10 years","ship",{"salt":35,"prot":"Zn ⚓","yrs":10}],
  ["en","zinc-coated bucket left in the rain for 10 years: when does it start to rust?","bucket",{"prot":"Zn ▦","yrs":10}],
  ["en","a scratch in the car paint is rusting, 3 years, 80% humidity","car",{"prot":"🎨","yrs":3,"rh":80}],
  ["es","portón de hierro oxidándose en la temporada de lluvias, 85% de humedad","gate",{"rh":85}],
  ["es","casco de barco en agua de mar con bloques de zinc de sacrificio","ship",{"prot":"Zn ⚓"}],
  ["hi","बरसात में लोहे का गेट जंग खा रहा है, नमी 85%","gate",{"rh":85}],
  ["hi","कार के पेंट पर खरोंच से जंग, 3 साल","car",{"yrs":3,"prot":"🎨"}],
  ["te","సముద్రపు నీటిలో ఓడ అడుగుభాగం తుప్పు, జింక్ దిమ్మెలు","ship",{"prot":"Zn ⚓"}],
  ["te","వర్షాకాలంలో ఇనుప గేటు తుప్పు పడుతోంది, 5 సంవత్సరాలు","gate",{"yrs":5}],
  ["ta","கால்வனைஸ் செய்த வாளி மழையில் துருப்பிடிக்குமா, 10 ஆண்டுகள்","bucket",{"prot":"Zn ▦","yrs":10}],
  ["ta","காரின் பெயிண்ட் கீறலில் துரு பரவுகிறது","car",{"prot":"🎨"}],
  ["kn","ಹಡಗಿನ ತಳಭಾಗ ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ತುಕ್ಕು, ಸತುವಿನ ತುಂಡುಗಳು","ship",{"prot":"Zn ⚓"}],
  ["kn","ಮಳೆಗಾಲದಲ್ಲಿ ಕಬ್ಬಿಣದ ಗೇಟ್ ತುಕ್ಕು ಹಿಡಿಯುತ್ತಿದೆ, ತೇವಾಂಶ 85%","gate",{"rh":85}]
],
i18n:{
 en:{
  "sw.nothing":"almost nothing","sw.kg":"(about {kg} kg)","sw.yr1":"year","sw.yrN":"years","sw.i.gate":"An iron gate stands outside through the monsoon for {y} {yr}.","sw.i.ship":"A steel ship sits in the sea for {y} {yr}.","sw.i.bucket":"A galvanised iron bucket stands out in the rain for {y} {yr}.","sw.i.car":"A car has a small scratch in its paint for {y} {yr}.","sw.i.other":"Some iron is left outside for {y} {yr}.","sw.airSalt":"The air is {rh}% humid (how damp it is), and the water has {salt} g of salt in each litre.","sw.airNo":"The air is {rh}% humid (how damp it is), with no salt.","sw.idea":"<b>Rust</b> forms when iron meets <b>water and oxygen</b> together; salt speeds it up. Rust flakes off, so fresh iron below keeps rusting.","sw.dry":"At {rh}% the air is too dry for a film of water to form, so the iron hardly rusts at all.","sw.rate":"Here bare iron loses about <b>{k} µm</b> of its thickness every year (µm: a thousandth of a millimetre).","sw.dryLoss":"So in {y} {yr} it loses {l}, whatever the protection.","sw.p.none":"With no protection, in {y} {yr} it loses {l}: {fe} g of iron from each square metre turns into <b>{rust} g of rust</b>.","sw.p.paint":"<b>Paint</b> keeps water and air out, so only scratches rust: {l} lost in {y} {yr}.","sw.galv":"The <b>zinc coat</b> corrodes first instead of the iron (zinc is more reactive) and lasts about {life} years here.","sw.galvAfter":"After that the bare iron rusts, so it loses {l} in {y} {yr}.","sw.galvStill":"The iron itself loses {l} in {y} {yr}.","sw.p.anode":"The <b>zinc blocks</b> corrode instead of the steel: {zg} of zinc per square metre is used up, and the hull itself loses {l} in {y} {yr}.","sw.p.oil":"<b>Oil or grease</b> keeps most water out: {l} lost in {y} {yr}. It wears off, so it must be put on again.","sw.bare":"Without any protection it would have lost {b} µm.","sw.try":"Try it: change the protection and watch the \"{lost}\" line on the graph stay low or climb.",
  "name":"Rusting & Corrosion Prevention",
  "fsub":"rust needs both water and oxygen; salt speeds it up; a coat, or a more reactive metal, protects the iron",
  "idea":"Iron rusts when water and oxygen reach its surface together: the iron is oxidised to hydrated iron(Ⅲ) oxide, which flakes off and exposes fresh metal. Humid or salty air makes it faster. Paint, oil and grease keep water and air out. A zinc coat (galvanising) or a zinc block (sacrificial protection) corrodes instead of the iron, because zinc is more reactive.",
  "p.rh":"relative humidity","p.salt":"salt in the water","p.prot":"protection","p.yrs":"time (years)",
  "pr.none":"none (bare iron)","pr.paint":"paint","pr.galv":"zinc coat (galvanised)","pr.anode":"zinc blocks (sacrificial)","pr.oil":"oil or grease",
  "ex.gate":"🚪 Iron gate in the monsoon","ex.ship":"🚢 Ship hull with zinc blocks","ex.bucket":"🪣 Galvanised bucket in the rain","ex.car":"🚗 Scratch in car paint",
  "v.k":"bare iron corrodes at","v.prot":"protection","v.loss":"iron thickness lost","v.fe":"iron lost from 1 m²","v.rust":"rust formed on 1 m²","v.zn":"zinc used up",
  "u.rate":"{k} µm per year","u.yr":"{n} years",
  "t1":"At {rh}% humidity and {salt} g/L of salt, bare iron loses about {k} µm of its thickness every year.",
  "t1d":"At {rh}% humidity the air is too dry for a film of water to form on the metal, so iron hardly rusts.",
  "t2.none":"With no protection, in {y} years the iron loses {l} µm: {fe} g from every square metre, which becomes {rust} g of rust.",
  "t2.paint":"Paint keeps water and air out, so only scratches rust. In {y} years the iron loses {l} µm, a tenth of what bare iron would lose.",
  "t2.galv":"The zinc coat corrodes first and lasts about {life} years here. In {y} years the iron itself loses {l} µm.",
  "t2.anode":"Zinc is more reactive than iron, so the zinc blocks are oxidised instead of the steel: the hull loses {l} µm, while {zn} g of zinc per m² is used up in {y} years.",
  "t2.oil":"Oil or grease keeps most water out: {l} µm lost in {y} years. It wears off and must be renewed, so it suits moving parts like chains and hinges.",
  "t3":"Ask: a nail in boiled water under a layer of oil does not rust, and a nail in dry air with calcium chloride does not rust either. Why? (Rust needs both water and oxygen.)",
  "t4.gate":"Gates, grills and bicycles rust fastest in the monsoon. Rust is porous and flakes off, so it lets water reach the iron below: scrape it off and repaint before the rains.",
  "t4.ship":"Ships, jetties and buried pipelines carry blocks of zinc or magnesium. Salt makes sea water conduct well, so steel corrodes fast; the blocks are replaced at each dry-dock visit.",
  "t4.bucket":"Buckets, roof sheets and electricity poles are galvanised in a factory by dipping them in molten zinc. Even where the coat is scratched, the zinc corrodes first and protects the iron.",
  "t4.car":"A stone chip in car paint lets water reach the steel, and rust spreads under the paint. Road salt in snowy places makes it worse, so car bodies are usually galvanised under the paint.",
  "c.water":"water","c.o2":"oxygen","c.dry":"too dry to rust","c.scratch":"scratch","c.rate":"bare iron","c.yr":"yr","c.lost":"iron lost","c.rust":"rust",
  "c.graph":"iron lost (µm)","c.time":"time",
  "q1":"On the board: bare iron here corrodes at {k} µm a year. Protection: {pn}. What mass of iron is lost from 1 m² in {y} years? (1 µm of iron over 1 m² = 7.87 g)",
  "s1.none":"Bare iron: {k} × {y} = {l} µm",
  "s1.paint":"Only the scratches rust: 0.1 × {k} × {y} = {l} µm",
  "s1.galv":"The 85 µm zinc coat lasts {life} years; after that the iron rusts: {l} µm",
  "s1.anode":"The zinc blocks corrode instead of the iron: {l} µm",
  "s1.oil":"Oil keeps out most water: 0.3 × {k} × {y} = {l} µm",
  "q2":"A bucket has a zinc coat {c} µm thick. In the open air zinc corrodes at {r} µm a year. For how many years does the coat protect the iron?",
  "s2a":"years = coat thickness ÷ zinc lost per year",
  "q3":"{m} g of iron rusts completely to iron(Ⅲ) oxide, Fe₂O₃. What mass of oxide forms? (Fe = 56, O = 16)",
  "s3a":"224 g of iron gives 320 g of Fe₂O₃",
  "q4":"A ship carries {M} kg of zinc blocks, which wear away at {w} kg a year. After how many years must they be replaced?",
  "s4a":"years = mass of zinc ÷ mass used each year"
 },
 es:{
  "sw.nothing":"casi nada","sw.kg":"(unos {kg} kg)","sw.yr1":"año","sw.yrN":"años","sw.i.gate":"Un portón de hierro pasa la temporada de lluvias a la intemperie durante {y} {yr}.","sw.i.ship":"Un barco de acero está en el mar durante {y} {yr}.","sw.i.bucket":"Una cubeta de hierro galvanizado está bajo la lluvia durante {y} {yr}.","sw.i.car":"Un coche tiene un pequeño rayón en la pintura durante {y} {yr}.","sw.i.other":"Un trozo de hierro se deja a la intemperie durante {y} {yr}.","sw.airSalt":"El aire tiene un {rh}% de humedad (lo húmedo que está), y el agua tiene {salt} g de sal en cada litro.","sw.airNo":"El aire tiene un {rh}% de humedad (lo húmedo que está), sin sal.","sw.idea":"El <b>óxido</b> se forma cuando el hierro se encuentra con <b>agua y oxígeno</b> a la vez; la sal lo acelera. El óxido se desprende, así que el hierro nuevo de debajo sigue oxidándose.","sw.dry":"Con un {rh}% el aire está demasiado seco para que se forme una película de agua, así que el hierro casi no se oxida.","sw.rate":"Aquí el hierro sin proteger pierde unos <b>{k} µm</b> de grosor cada año (µm: una milésima de milímetro).","sw.dryLoss":"Así que en {y} {yr} pierde {l}, tenga la protección que tenga.","sw.p.none":"Sin protección, en {y} {yr} pierde {l}: {fe} g de hierro de cada metro cuadrado se convierten en <b>{rust} g de óxido</b>.","sw.p.paint":"La <b>pintura</b> no deja pasar el agua ni el aire, así que solo se oxidan los rayones: {l} perdidos en {y} {yr}.","sw.galv":"La <b>capa de zinc</b> se corroe primero en lugar del hierro (el zinc es más reactivo) y aquí dura unos {life} años.","sw.galvAfter":"Después, el hierro descubierto se oxida, así que pierde {l} en {y} {yr}.","sw.galvStill":"El hierro en sí pierde {l} en {y} {yr}.","sw.p.anode":"Los <b>bloques de zinc</b> se corroen en lugar del acero: se gastan {zg} de zinc por metro cuadrado, y el casco en sí pierde {l} en {y} {yr}.","sw.p.oil":"El <b>aceite o la grasa</b> no deja pasar casi nada de agua: {l} perdidos en {y} {yr}. Se gasta, así que hay que volver a ponerlo.","sw.bare":"Sin ninguna protección habría perdido {b} µm.","sw.try":"Pruébalo: cambia la protección y mira si la línea \"{lost}\" de la gráfica se queda baja o sube.",
  "name":"Oxidación del hierro y protección contra la corrosión",
  "fsub":"la herrumbre necesita agua y oxígeno a la vez; la sal la acelera; una capa, o un metal más reactivo, protege al hierro",
  "idea":"El hierro se oxida cuando el agua y el oxígeno llegan juntos a su superficie: se forma óxido de hierro(Ⅲ) hidratado, que se desprende y deja metal nuevo al descubierto. El aire húmedo o salino lo acelera. La pintura, el aceite y la grasa impiden el paso del agua y del aire. Una capa de zinc (galvanizado) o un bloque de zinc (protección de sacrificio) se corroe en lugar del hierro, porque el zinc es más reactivo.",
  "p.rh":"humedad relativa","p.salt":"sal en el agua","p.prot":"protección","p.yrs":"tiempo (años)",
  "pr.none":"ninguna (hierro desnudo)","pr.paint":"pintura","pr.galv":"capa de zinc (galvanizado)","pr.anode":"bloques de zinc (sacrificio)","pr.oil":"aceite o grasa",
  "ex.gate":"🚪 Portón de hierro en temporada de lluvias","ex.ship":"🚢 Casco de barco con bloques de zinc","ex.bucket":"🪣 Cubeta galvanizada bajo la lluvia","ex.car":"🚗 Rayón en la pintura del coche",
  "v.k":"el hierro desnudo se corroe a","v.prot":"protección","v.loss":"espesor de hierro perdido","v.fe":"hierro perdido de 1 m²","v.rust":"herrumbre formada en 1 m²","v.zn":"zinc gastado",
  "u.rate":"{k} µm por año","u.yr":"{n} años",
  "t1":"Con {rh}% de humedad y {salt} g/L de sal, el hierro desnudo pierde unos {k} µm de espesor cada año.",
  "t1d":"Con {rh}% de humedad el aire es demasiado seco para que se forme una película de agua, así que el hierro casi no se oxida.",
  "t2.none":"Sin protección, en {y} años el hierro pierde {l} µm: {fe} g de cada metro cuadrado, que se convierten en {rust} g de herrumbre.",
  "t2.paint":"La pintura impide el paso del agua y del aire; solo se oxidan los rayones. En {y} años se pierden {l} µm, una décima parte que con hierro desnudo.",
  "t2.galv":"La capa de zinc se corroe primero y aquí dura unos {life} años. En {y} años el propio hierro pierde {l} µm.",
  "t2.anode":"El zinc es más reactivo que el hierro, así que los bloques se oxidan en lugar del acero: el casco pierde {l} µm y se gastan {zn} g de zinc por m² en {y} años.",
  "t2.oil":"El aceite o la grasa impiden el paso de casi toda el agua: se pierden {l} µm en {y} años. Se gasta y hay que renovarlo, por eso sirve para piezas móviles como cadenas y bisagras.",
  "t3":"Pregunta: un clavo en agua hervida bajo una capa de aceite no se oxida, y uno en aire seco con cloruro de calcio tampoco. ¿Por qué? (La herrumbre necesita agua y oxígeno a la vez.)",
  "t4.gate":"Portones, rejas y bicicletas se oxidan más rápido en la temporada de lluvias. La herrumbre es porosa y se desprende, así que deja pasar el agua al hierro de abajo: hay que rasparla y volver a pintar antes de las lluvias.",
  "t4.ship":"Barcos, muelles y tuberías enterradas llevan bloques de zinc o magnesio. La sal hace que el agua de mar conduzca bien y el acero se corroe rápido; los bloques se cambian en cada visita al dique seco.",
  "t4.bucket":"Cubetas, láminas de techo y postes eléctricos se galvanizan en una fábrica sumergiéndolos en zinc fundido. Aunque la capa se raye, el zinc se corroe primero y protege al hierro.",
  "t4.car":"Un golpe de piedra en la pintura deja que el agua llegue al acero y la herrumbre avanza bajo la pintura. La sal de las carreteras con nieve lo empeora, por eso las carrocerías suelen ir galvanizadas bajo la pintura.",
  "c.water":"agua","c.o2":"oxígeno","c.dry":"muy seco: no se oxida","c.scratch":"rayón","c.rate":"hierro desnudo","c.yr":"año","c.lost":"hierro perdido","c.rust":"herrumbre",
  "c.graph":"hierro perdido (µm)","c.time":"tiempo",
  "q1":"En la pizarra: aquí el hierro desnudo se corroe a {k} µm por año. Protección: {pn}. ¿Qué masa de hierro se pierde de 1 m² en {y} años? (1 µm de hierro sobre 1 m² = 7.87 g)",
  "s1.none":"Hierro desnudo: {k} × {y} = {l} µm",
  "s1.paint":"Solo se oxidan los rayones: 0.1 × {k} × {y} = {l} µm",
  "s1.galv":"La capa de zinc de 85 µm dura {life} años; después se oxida el hierro: {l} µm",
  "s1.anode":"Los bloques de zinc se corroen en lugar del hierro: {l} µm",
  "s1.oil":"El aceite impide el paso de casi toda el agua: 0.3 × {k} × {y} = {l} µm",
  "q2":"Una cubeta tiene una capa de zinc de {c} µm. Al aire libre el zinc se corroe a {r} µm por año. ¿Cuántos años protege la capa al hierro?",
  "s2a":"años = espesor de la capa ÷ zinc perdido por año",
  "q3":"{m} g de hierro se oxidan por completo a óxido de hierro(Ⅲ), Fe₂O₃. ¿Qué masa de óxido se forma? (Fe = 56, O = 16)",
  "s3a":"224 g de hierro dan 320 g de Fe₂O₃",
  "q4":"Un barco lleva {M} kg de bloques de zinc, que se gastan a razón de {w} kg por año. ¿Después de cuántos años hay que cambiarlos?",
  "s4a":"años = masa de zinc ÷ masa gastada por año"
 },
 hi:{
  "sw.nothing":"लगभग कुछ नहीं","sw.kg":"(लगभग {kg} kg)","sw.yr1":"साल","sw.yrN":"साल","sw.i.gate":"लोहे का एक गेट बरसात भर {y} {yr} बाहर खड़ा रहता है।","sw.i.ship":"स्टील का एक जहाज़ {y} {yr} समुद्र में रहता है।","sw.i.bucket":"यशदलेपित लोहे की एक बाल्टी {y} {yr} बारिश में बाहर रहती है।","sw.i.car":"एक कार के पेंट पर {y} {yr} से एक छोटी खरोंच है।","sw.i.other":"कुछ लोहा {y} {yr} बाहर छोड़ा जाता है।","sw.airSalt":"हवा में {rh}% नमी है (हवा कितनी गीली है), और पानी के हर लीटर में {salt} g नमक है।","sw.airNo":"हवा में {rh}% नमी है (हवा कितनी गीली है), और कोई नमक नहीं है।","sw.idea":"जब लोहे को <b>पानी और ऑक्सीजन</b> एक साथ मिलते हैं तो <b>जंग</b> बनती है; नमक इसे तेज़ करता है। जंग झड़ जाती है, इसलिए नीचे का नया लोहा भी जंग खाता रहता है।","sw.dry":"{rh}% पर हवा इतनी सूखी है कि पानी की परत नहीं बनती, इसलिए लोहे पर जंग लगभग नहीं लगती।","sw.rate":"यहाँ खुला लोहा हर साल अपनी मोटाई का लगभग <b>{k} µm</b> खोता है (µm: मिलीमीटर का हज़ारवाँ भाग)।","sw.dryLoss":"इसलिए {y} {yr} में वह {l} खोता है, चाहे बचाव कुछ भी हो।","sw.p.none":"बिना बचाव के {y} {yr} में वह {l} खोता है: हर वर्ग मीटर का {fe} g लोहा <b>{rust} g जंग</b> बन जाता है।","sw.p.paint":"<b>पेंट</b> पानी और हवा को अंदर नहीं आने देता, इसलिए सिर्फ़ खरोंचों पर जंग लगती है: {y} {yr} में {l} की कमी।","sw.galv":"<b>ज़िंक की परत</b> लोहे की जगह पहले घिसती है (ज़िंक अधिक अभिक्रियाशील है) और यहाँ लगभग {life} साल चलती है।","sw.galvAfter":"उसके बाद खुले लोहे पर जंग लगती है, इसलिए {y} {yr} में वह {l} खोता है।","sw.galvStill":"लोहा खुद {y} {yr} में {l} खोता है।","sw.p.anode":"<b>ज़िंक के टुकड़े</b> स्टील की जगह घिसते हैं: हर वर्ग मीटर पर {zg} ज़िंक खर्च होता है, और जहाज़ का तल खुद {y} {yr} में {l} खोता है।","sw.p.oil":"<b>तेल या ग्रीस</b> ज़्यादातर पानी को बाहर रखता है: {y} {yr} में {l} की कमी। यह घिस जाता है, इसलिए इसे फिर से लगाना पड़ता है।","sw.bare":"बिना किसी बचाव के यह {b} µm खो देता।","sw.try":"करके देखिए: बचाव बदलिए और देखिए कि ग्राफ़ पर \"{lost}\" वाली रेखा नीचे रहती है या चढ़ती है।",
  "name":"जंग लगना और संक्षारण से बचाव",
  "fsub":"जंग के लिए जल और ऑक्सीजन दोनों चाहिए; नमक इसे तेज़ करता है; परत या अधिक अभिक्रियाशील धातु लोहे को बचाती है",
  "idea":"जब जल और ऑक्सीजन एक साथ लोहे की सतह तक पहुँचते हैं तो उस पर जंग लगती है: लोहा ऑक्सीकृत होकर जलयोजित आयरन(Ⅲ) ऑक्साइड बनाता है, जो झड़ जाता है और नई धातु खुल जाती है। नम या नमकीन हवा इसे तेज़ करती है। पेंट, तेल और ग्रीस जल और हवा को रोकते हैं। ज़िंक की परत (यशदलेपन) या ज़िंक का टुकड़ा (बलिदानी सुरक्षा) लोहे की जगह स्वयं संक्षारित होता है, क्योंकि ज़िंक अधिक अभिक्रियाशील है।",
  "p.rh":"आपेक्षिक आर्द्रता","p.salt":"जल में नमक","p.prot":"सुरक्षा","p.yrs":"समय (वर्ष)",
  "pr.none":"कोई नहीं (खुला लोहा)","pr.paint":"पेंट","pr.galv":"ज़िंक की परत (यशदलेपित)","pr.anode":"ज़िंक के टुकड़े (बलिदानी)","pr.oil":"तेल या ग्रीस",
  "ex.gate":"🚪 बरसात में लोहे का गेट","ex.ship":"🚢 ज़िंक के टुकड़ों वाला जहाज़ का तल","ex.bucket":"🪣 बारिश में यशदलेपित बाल्टी","ex.car":"🚗 कार के पेंट पर खरोंच",
  "v.k":"खुले लोहे के संक्षारण की दर","v.prot":"सुरक्षा","v.loss":"लोहे की घटी मोटाई","v.fe":"1 m² से घटा लोहा","v.rust":"1 m² पर बनी जंग","v.zn":"खर्च हुआ ज़िंक",
  "u.rate":"{k} µm प्रति वर्ष","u.yr":"{n} वर्ष",
  "t1":"{rh}% आर्द्रता और {salt} g/L नमक पर खुला लोहा हर वर्ष लगभग {k} µm मोटाई खो देता है।",
  "t1d":"{rh}% आर्द्रता पर हवा इतनी सूखी है कि धातु पर जल की परत नहीं बनती, इसलिए लोहे पर लगभग जंग नहीं लगती।",
  "t2.none":"बिना सुरक्षा के {y} वर्ष में लोहा {l} µm खोता है: हर वर्ग मीटर से {fe} g, जिससे {rust} g जंग बनती है।",
  "t2.paint":"पेंट जल और हवा को रोकता है, केवल खरोंच पर जंग लगती है। {y} वर्ष में {l} µm घटता है, खुले लोहे का दसवाँ भाग।",
  "t2.galv":"ज़िंक की परत पहले संक्षारित होती है और यहाँ लगभग {life} वर्ष चलती है। {y} वर्ष में लोहा स्वयं {l} µm खोता है।",
  "t2.anode":"ज़िंक लोहे से अधिक अभिक्रियाशील है, इसलिए स्टील की जगह ज़िंक के टुकड़े ऑक्सीकृत होते हैं: तल {l} µm खोता है, और {y} वर्ष में प्रति m² {zn} g ज़िंक खर्च होता है।",
  "t2.oil":"तेल या ग्रीस अधिकांश जल को रोकते हैं: {y} वर्ष में {l} µm घटता है। यह घिस जाता है और फिर लगाना पड़ता है, इसलिए यह चेन और कब्ज़ों जैसे चलने वाले भागों के लिए ठीक है।",
  "t3":"पूछिए: उबले जल में तेल की परत के नीचे रखी कील पर जंग नहीं लगती, और कैल्सियम क्लोराइड वाली सूखी हवा में रखी कील पर भी नहीं। क्यों? (जंग के लिए जल और ऑक्सीजन दोनों चाहिए।)",
  "t4.gate":"गेट, ग्रिल और साइकिलों पर बरसात में सबसे तेज़ जंग लगती है। जंग छिद्रयुक्त होती है और झड़ती है, इसलिए नीचे के लोहे तक जल पहुँचता है: बारिश से पहले जंग खुरचकर फिर से पेंट करें।",
  "t4.ship":"जहाज़, घाट और ज़मीन में दबी पाइपलाइनों पर ज़िंक या मैग्नीशियम के टुकड़े लगाए जाते हैं। नमक से समुद्री जल अच्छा चालक बनता है और स्टील तेज़ी से संक्षारित होता है; ये टुकड़े हर बार गोदी में बदले जाते हैं।",
  "t4.bucket":"बाल्टियाँ, छत की चादरें और बिजली के खंभे कारखाने में पिघले ज़िंक में डुबोकर यशदलेपित किए जाते हैं। परत पर खरोंच हो तब भी ज़िंक पहले संक्षारित होकर लोहे को बचाता है।",
  "t4.car":"कार के पेंट पर पत्थर की चोट से जल स्टील तक पहुँचता है और जंग पेंट के नीचे फैलती है। बर्फ़ीले इलाकों में सड़क का नमक इसे बढ़ाता है, इसलिए कार की बॉडी पेंट के नीचे प्रायः यशदलेपित होती है।",
  "c.water":"जल","c.o2":"ऑक्सीजन","c.dry":"बहुत सूखा: जंग नहीं","c.scratch":"खरोंच","c.rate":"खुला लोहा","c.yr":"वर्ष","c.lost":"घटा लोहा","c.rust":"जंग",
  "c.graph":"घटा लोहा (µm)","c.time":"समय",
  "q1":"बोर्ड पर: यहाँ खुला लोहा {k} µm प्रति वर्ष की दर से संक्षारित होता है। सुरक्षा: {pn}। {y} वर्ष में 1 m² से कितना लोहा घटेगा? (1 m² पर 1 µm लोहा = 7.87 g)",
  "s1.none":"खुला लोहा: {k} × {y} = {l} µm",
  "s1.paint":"केवल खरोंच पर जंग: 0.1 × {k} × {y} = {l} µm",
  "s1.galv":"85 µm की ज़िंक परत {life} वर्ष चलती है; उसके बाद लोहे पर जंग: {l} µm",
  "s1.anode":"लोहे की जगह ज़िंक के टुकड़े संक्षारित होते हैं: {l} µm",
  "s1.oil":"तेल अधिकांश जल रोकता है: 0.3 × {k} × {y} = {l} µm",
  "q2":"एक बाल्टी पर {c} µm मोटी ज़िंक की परत है। खुली हवा में ज़िंक {r} µm प्रति वर्ष संक्षारित होता है। परत कितने वर्ष तक लोहे को बचाएगी?",
  "s2a":"वर्ष = परत की मोटाई ÷ प्रति वर्ष घटा ज़िंक",
  "q3":"{m} g लोहा पूरी तरह जंग लगकर आयरन(Ⅲ) ऑक्साइड, Fe₂O₃ बनता है। कितना ऑक्साइड बनेगा? (Fe = 56, O = 16)",
  "s3a":"224 g लोहे से 320 g Fe₂O₃ बनता है",
  "q4":"एक जहाज़ पर {M} kg ज़िंक के टुकड़े हैं, जो प्रति वर्ष {w} kg घिसते हैं। कितने वर्ष बाद उन्हें बदलना होगा?",
  "s4a":"वर्ष = ज़िंक का द्रव्यमान ÷ प्रति वर्ष खर्च द्रव्यमान"
 },
 te:{
  "sw.nothing":"దాదాపు ఏమీ లేదు","sw.kg":"(సుమారు {kg} kg)","sw.yr1":"సంవత్సరం","sw.yrN":"సంవత్సరాలు","sw.i.gate":"ఒక ఇనుప గేటు వర్షాకాలమంతా {y} {yr} బయట నిలబడి ఉంటుంది.","sw.i.ship":"ఒక ఉక్కు ఓడ {y} {yr} సముద్రంలో ఉంటుంది.","sw.i.bucket":"గాల్వనైజ్ చేసిన ఒక ఇనుప బకెట్ {y} {yr} వర్షంలో బయట ఉంటుంది.","sw.i.car":"ఒక కారు పెయింట్‌పై {y} {yr} పాటు చిన్న గీత ఉంటుంది.","sw.i.other":"కొంత ఇనుమును {y} {yr} బయట వదిలేస్తారు.","sw.airSalt":"గాలిలో తేమ {rh}% (గాలి ఎంత తడిగా ఉందో), నీటిలో ప్రతి లీటరుకు {salt} g ఉప్పు ఉంది.","sw.airNo":"గాలిలో తేమ {rh}% (గాలి ఎంత తడిగా ఉందో), ఉప్పు లేదు.","sw.idea":"ఇనుముకు <b>నీరు, ఆక్సిజన్</b> కలిసి తగిలినప్పుడు <b>తుప్పు</b> ఏర్పడుతుంది; ఉప్పు దాన్ని వేగవంతం చేస్తుంది. తుప్పు రాలిపోతుంది, కాబట్టి కింద ఉన్న కొత్త ఇనుము కూడా తుప్పు పడుతూనే ఉంటుంది.","sw.dry":"{rh}% వద్ద గాలి చాలా పొడిగా ఉంది, నీటి పొర ఏర్పడదు, కాబట్టి ఇనుము దాదాపు తుప్పు పట్టదు.","sw.rate":"ఇక్కడ రక్షణ లేని ఇనుము ప్రతి సంవత్సరం తన మందంలో సుమారు <b>{k} µm</b> కోల్పోతుంది (µm: మిల్లీమీటరులో వెయ్యో వంతు).","sw.dryLoss":"కాబట్టి {y} {yr} లో అది {l} కోల్పోతుంది, రక్షణ ఏదైనా సరే.","sw.p.none":"రక్షణ లేకపోతే {y} {yr} లో అది {l} కోల్పోతుంది: ప్రతి చదరపు మీటరు నుంచి {fe} g ఇనుము <b>{rust} g తుప్పుగా</b> మారుతుంది.","sw.p.paint":"<b>పెయింట్</b> నీటిని, గాలిని లోపలికి రానివ్వదు, కాబట్టి గీతలు మాత్రమే తుప్పు పడతాయి: {y} {yr} లో {l} నష్టం.","sw.galv":"<b>జింక్ పూత</b> ఇనుముకు బదులుగా ముందు క్షయం చెందుతుంది (జింక్ ఎక్కువ చర్యాశీలం), ఇక్కడ సుమారు {life} సంవత్సరాలు నిలుస్తుంది.","sw.galvAfter":"ఆ తర్వాత రక్షణ లేని ఇనుము తుప్పు పడుతుంది, కాబట్టి {y} {yr} లో {l} కోల్పోతుంది.","sw.galvStill":"ఇనుము స్వయంగా {y} {yr} లో {l} కోల్పోతుంది.","sw.p.anode":"<b>జింక్ దిమ్మెలు</b> ఉక్కుకు బదులుగా క్షయం చెందుతాయి: ప్రతి చదరపు మీటరుకు {zg} జింక్ ఖర్చవుతుంది, ఓడ అడుగుభాగం స్వయంగా {y} {yr} లో {l} కోల్పోతుంది.","sw.p.oil":"<b>నూనె లేదా గ్రీజు</b> చాలా వరకు నీటిని దూరంగా ఉంచుతుంది: {y} {yr} లో {l} నష్టం. అది అరిగిపోతుంది, కాబట్టి మళ్లీ పూయాలి.","sw.bare":"ఏ రక్షణా లేకపోతే అది {b} µm కోల్పోయేది.","sw.try":"ప్రయత్నించండి: రక్షణను మార్చి గ్రాఫ్‌పై \"{lost}\" రేఖ కిందే ఉంటుందో పైకి ఎక్కుతుందో చూడండి.",
  "name":"తుప్పు పట్టడం, క్షయం నివారణ",
  "fsub":"తుప్పుకు నీరు, ఆక్సిజన్ రెండూ కావాలి; ఉప్పు దాన్ని వేగవంతం చేస్తుంది; పూత లేదా ఎక్కువ చర్యాశీల లోహం ఇనుమును కాపాడుతుంది",
  "idea":"నీరు, ఆక్సిజన్ కలిసి ఇనుము ఉపరితలాన్ని చేరినప్పుడు తుప్పు పడుతుంది: ఇనుము ఆక్సీకరణం చెంది జలయుత ఐరన్(Ⅲ) ఆక్సైడ్ అవుతుంది, అది రాలిపోయి కొత్త లోహం బయటపడుతుంది. తేమ లేదా ఉప్పు గాలి దీనిని వేగవంతం చేస్తుంది. పెయింట్, నూనె, గ్రీజు నీటిని, గాలిని అడ్డుకుంటాయి. జింక్ పూత (గాల్వనీకరణం) లేదా జింక్ దిమ్మె (త్యాగ రక్షణ) ఇనుముకు బదులుగా తానే క్షయమవుతుంది, ఎందుకంటే జింక్ ఎక్కువ చర్యాశీలమైనది.",
  "p.rh":"సాపేక్ష ఆర్ద్రత","p.salt":"నీటిలో ఉప్పు","p.prot":"రక్షణ","p.yrs":"కాలం (సంవత్సరాలు)",
  "pr.none":"ఏదీ లేదు (బయటి ఇనుము)","pr.paint":"పెయింట్","pr.galv":"జింక్ పూత (గాల్వనీకరణం)","pr.anode":"జింక్ దిమ్మెలు (త్యాగ రక్షణ)","pr.oil":"నూనె లేదా గ్రీజు",
  "ex.gate":"🚪 వర్షాకాలంలో ఇనుప గేటు","ex.ship":"🚢 జింక్ దిమ్మెలున్న ఓడ అడుగుభాగం","ex.bucket":"🪣 వర్షంలో గాల్వనైజ్ చేసిన బకెట్","ex.car":"🚗 కారు పెయింట్‌పై గీత",
  "v.k":"బయటి ఇనుము క్షయ రేటు","v.prot":"రక్షణ","v.loss":"తగ్గిన ఇనుము మందం","v.fe":"1 m² నుండి పోయిన ఇనుము","v.rust":"1 m² పై ఏర్పడిన తుప్పు","v.zn":"ఖర్చైన జింక్",
  "u.rate":"సంవత్సరానికి {k} µm","u.yr":"{n} సంవత్సరాలు",
  "t1":"{rh}% ఆర్ద్రత, {salt} g/L ఉప్పు వద్ద బయటి ఇనుము ప్రతి సంవత్సరం సుమారు {k} µm మందం కోల్పోతుంది.",
  "t1d":"{rh}% ఆర్ద్రత వద్ద గాలి చాలా పొడిగా ఉంది, లోహంపై నీటి పొర ఏర్పడదు, కాబట్టి ఇనుముకు దాదాపు తుప్పు పట్టదు.",
  "t2.none":"రక్షణ లేకుండా {y} సంవత్సరాల్లో ఇనుము {l} µm కోల్పోతుంది: ప్రతి చదరపు మీటరు నుండి {fe} g, అది {rust} g తుప్పుగా మారుతుంది.",
  "t2.paint":"పెయింట్ నీటిని, గాలిని అడ్డుకుంటుంది, గీతలకు మాత్రమే తుప్పు పడుతుంది. {y} సంవత్సరాల్లో {l} µm తగ్గుతుంది, బయటి ఇనుములో పదో వంతు.",
  "t2.galv":"జింక్ పూత మొదట క్షయమవుతుంది, ఇక్కడ సుమారు {life} సంవత్సరాలు ఉంటుంది. {y} సంవత్సరాల్లో ఇనుము స్వయంగా {l} µm కోల్పోతుంది.",
  "t2.anode":"జింక్ ఇనుము కంటే ఎక్కువ చర్యాశీలమైనది, కాబట్టి ఉక్కుకు బదులు జింక్ దిమ్మెలు ఆక్సీకరణం చెందుతాయి: అడుగుభాగం {l} µm కోల్పోతుంది, {y} సంవత్సరాల్లో ప్రతి m² కు {zn} g జింక్ ఖర్చవుతుంది.",
  "t2.oil":"నూనె లేదా గ్రీజు చాలా వరకు నీటిని అడ్డుకుంటాయి: {y} సంవత్సరాల్లో {l} µm తగ్గుతుంది. ఇది అరిగిపోతుంది, మళ్లీ పూయాలి, కాబట్టి చైన్లు, కీళ్ల వంటి కదిలే భాగాలకు సరిపోతుంది.",
  "t3":"అడగండి: మరిగించిన నీటిలో నూనె పొర కింద ఉంచిన మేకుకు తుప్పు పట్టదు, కాల్షియం క్లోరైడ్ ఉన్న పొడి గాలిలోని మేకుకు కూడా పట్టదు. ఎందుకు? (తుప్పుకు నీరు, ఆక్సిజన్ రెండూ కావాలి.)",
  "t4.gate":"గేట్లు, గ్రిల్స్, సైకిళ్లకు వర్షాకాలంలో వేగంగా తుప్పు పడుతుంది. తుప్పు రంధ్రాలతో ఉండి రాలిపోతుంది, కింది ఇనుముకు నీరు చేరుతుంది: వర్షాలకు ముందే తుప్పు గీకి మళ్లీ పెయింట్ వేయండి.",
  "t4.ship":"ఓడలు, జెట్టీలు, భూమిలో పాతిన పైపులకు జింక్ లేదా మెగ్నీషియం దిమ్మెలు అమర్చుతారు. ఉప్పు వల్ల సముద్రపు నీరు బాగా విద్యుత్ ప్రవహింపజేస్తుంది, ఉక్కు వేగంగా క్షయమవుతుంది; ప్రతిసారి డాక్‌లో ఈ దిమ్మెలు మారుస్తారు.",
  "t4.bucket":"బకెట్లు, పైకప్పు రేకులు, విద్యుత్ స్తంభాలను కర్మాగారంలో కరిగిన జింక్‌లో ముంచి గాల్వనీకరణం చేస్తారు. పూతపై గీత పడినా జింక్ మొదట క్షయమై ఇనుమును కాపాడుతుంది.",
  "t4.car":"కారు పెయింట్‌పై రాయి తగిలితే నీరు ఉక్కును చేరుతుంది, తుప్పు పెయింట్ కింద వ్యాపిస్తుంది. మంచు ప్రాంతాల్లో రోడ్డు ఉప్పు దీన్ని పెంచుతుంది, అందుకే కారు బాడీని పెయింట్ కింద సాధారణంగా గాల్వనీకరణం చేస్తారు.",
  "c.water":"నీరు","c.o2":"ఆక్సిజన్","c.dry":"పొడిగాలి: తుప్పు లేదు","c.scratch":"గీత","c.rate":"బయటి ఇనుము","c.yr":"సం.","c.lost":"పోయిన ఇనుము","c.rust":"తుప్పు",
  "c.graph":"పోయిన ఇనుము (µm)","c.time":"కాలం",
  "q1":"బోర్డుపై: ఇక్కడ బయటి ఇనుము సంవత్సరానికి {k} µm క్షయమవుతుంది. రక్షణ: {pn}. {y} సంవత్సరాల్లో 1 m² నుండి ఎంత ఇనుము పోతుంది? (1 m² పై 1 µm ఇనుము = 7.87 g)",
  "s1.none":"బయటి ఇనుము: {k} × {y} = {l} µm",
  "s1.paint":"గీతలకు మాత్రమే తుప్పు: 0.1 × {k} × {y} = {l} µm",
  "s1.galv":"85 µm జింక్ పూత {life} సంవత్సరాలు ఉంటుంది; తర్వాత ఇనుముకు తుప్పు: {l} µm",
  "s1.anode":"ఇనుముకు బదులు జింక్ దిమ్మెలు క్షయమవుతాయి: {l} µm",
  "s1.oil":"నూనె చాలా నీటిని అడ్డుకుంటుంది: 0.3 × {k} × {y} = {l} µm",
  "q2":"ఒక బకెట్‌పై {c} µm మందమైన జింక్ పూత ఉంది. బయటి గాలిలో జింక్ సంవత్సరానికి {r} µm క్షయమవుతుంది. పూత ఎన్ని సంవత్సరాలు ఇనుమును కాపాడుతుంది?",
  "s2a":"సంవత్సరాలు = పూత మందం ÷ సంవత్సరానికి పోయే జింక్",
  "q3":"{m} g ఇనుము పూర్తిగా తుప్పు పట్టి ఐరన్(Ⅲ) ఆక్సైడ్, Fe₂O₃ అవుతుంది. ఎంత ఆక్సైడ్ ఏర్పడుతుంది? (Fe = 56, O = 16)",
  "s3a":"224 g ఇనుము నుండి 320 g Fe₂O₃ వస్తుంది",
  "q4":"ఒక ఓడపై {M} kg జింక్ దిమ్మెలు ఉన్నాయి, అవి సంవత్సరానికి {w} kg అరిగిపోతాయి. ఎన్ని సంవత్సరాల తర్వాత వాటిని మార్చాలి?",
  "s4a":"సంవత్సరాలు = జింక్ ద్రవ్యరాశి ÷ సంవత్సరానికి ఖర్చయ్యే ద్రవ్యరాశి"
 },
 ta:{
  "sw.nothing":"கிட்டத்தட்ட எதுவும் இல்லை","sw.kg":"(சுமார் {kg} kg)","sw.yr1":"ஆண்டு","sw.yrN":"ஆண்டுகள்","sw.i.gate":"ஓர் இரும்புக் கதவு மழைக்காலம் முழுவதும் {y} {yr} வெளியே நிற்கிறது.","sw.i.ship":"ஓர் எஃகுக் கப்பல் {y} {yr} கடலில் இருக்கிறது.","sw.i.bucket":"நாகமுலாம் பூசிய ஓர் இரும்பு வாளி {y} {yr} மழையில் வெளியே இருக்கிறது.","sw.i.car":"ஒரு காரின் வண்ணப்பூச்சில் {y} {yr} ஒரு சிறிய கீறல் உள்ளது.","sw.i.other":"சிறிது இரும்பு {y} {yr} வெளியே விடப்படுகிறது.","sw.airSalt":"காற்றின் ஈரப்பதம் {rh}% (காற்று எவ்வளவு ஈரமாக உள்ளது), நீரில் ஒவ்வொரு லிட்டருக்கும் {salt} g உப்பு உள்ளது.","sw.airNo":"காற்றின் ஈரப்பதம் {rh}% (காற்று எவ்வளவு ஈரமாக உள்ளது), உப்பு இல்லை.","sw.idea":"இரும்பு <b>நீரையும் ஆக்ஸிஜனையும்</b> ஒன்றாகச் சந்திக்கும்போது <b>துரு</b> உருவாகிறது; உப்பு அதை வேகப்படுத்துகிறது. துரு உதிர்கிறது, எனவே கீழே உள்ள புதிய இரும்பும் துருப்பிடித்துக்கொண்டே இருக்கிறது.","sw.dry":"{rh}% இல் காற்று மிக உலர்ந்துள்ளது, நீர்ப் படலம் உருவாகாது, எனவே இரும்பு கிட்டத்தட்டத் துருப்பிடிக்காது.","sw.rate":"இங்கே பாதுகாப்பில்லாத இரும்பு ஒவ்வோர் ஆண்டும் தன் தடிமனில் சுமார் <b>{k} µm</b> இழக்கிறது (µm: ஒரு மில்லிமீட்டரில் ஆயிரத்தில் ஒரு பங்கு).","sw.dryLoss":"எனவே {y} {yr} இல் அது {l} இழக்கிறது, பாதுகாப்பு எதுவாக இருந்தாலும்.","sw.p.none":"பாதுகாப்பு இல்லாமல் {y} {yr} இல் அது {l} இழக்கிறது: ஒவ்வொரு சதுர மீட்டரிலிருந்தும் {fe} g இரும்பு <b>{rust} g துருவாக</b> மாறுகிறது.","sw.p.paint":"<b>வண்ணப்பூச்சு</b> நீரையும் காற்றையும் உள்ளே விடுவதில்லை, எனவே கீறல்கள் மட்டுமே துருப்பிடிக்கின்றன: {y} {yr} இல் {l} இழப்பு.","sw.galv":"<b>துத்தநாகப் பூச்சு</b> இரும்புக்குப் பதிலாக முதலில் அரிக்கப்படுகிறது (துத்தநாகம் அதிக வினைதிறன் கொண்டது), இங்கே சுமார் {life} ஆண்டுகள் நீடிக்கிறது.","sw.galvAfter":"அதன் பிறகு வெற்று இரும்பு துருப்பிடிக்கிறது, எனவே {y} {yr} இல் {l} இழக்கிறது.","sw.galvStill":"இரும்பு தானே {y} {yr} இல் {l} இழக்கிறது.","sw.p.anode":"<b>துத்தநாகக் கட்டிகள்</b> எஃகுக்குப் பதிலாக அரிக்கப்படுகின்றன: ஒவ்வொரு சதுர மீட்டருக்கும் {zg} துத்தநாகம் செலவாகிறது, கப்பலின் அடிப்பகுதி தானே {y} {yr} இல் {l} இழக்கிறது.","sw.p.oil":"<b>எண்ணெய் அல்லது கிரீஸ்</b> பெரும்பாலான நீரை வெளியே வைக்கிறது: {y} {yr} இல் {l} இழப்பு. அது தேய்ந்துவிடும், எனவே மீண்டும் பூச வேண்டும்.","sw.bare":"எந்தப் பாதுகாப்பும் இல்லாவிட்டால் அது {b} µm இழந்திருக்கும்.","sw.try":"முயன்று பாருங்கள்: பாதுகாப்பை மாற்றி, வரைபடத்தில் \"{lost}\" கோடு கீழேயே இருக்கிறதா மேலே ஏறுகிறதா என்று பாருங்கள்.",
  "name":"துருப்பிடித்தல் மற்றும் அரிமானத் தடுப்பு",
  "fsub":"துருப்பிடிக்க நீரும் ஆக்ஸிஜனும் இரண்டும் தேவை; உப்பு அதை வேகப்படுத்தும்; பூச்சு அல்லது அதிக வினைதிறன் உலோகம் இரும்பைக் காக்கும்",
  "idea":"நீரும் ஆக்ஸிஜனும் சேர்ந்து இரும்பின் பரப்பை அடையும்போது துருப்பிடிக்கிறது: இரும்பு ஆக்ஸிஜனேற்றம் அடைந்து நீரேறிய இரும்பு(Ⅲ) ஆக்சைடு ஆகிறது, அது உதிர்ந்து புதிய உலோகம் வெளிப்படுகிறது. ஈரமான அல்லது உப்புக் காற்று இதை வேகப்படுத்தும். வண்ணப்பூச்சு, எண்ணெய், கிரீஸ் ஆகியவை நீரையும் காற்றையும் தடுக்கின்றன. துத்தநாகப் பூச்சு (நாகமுலாம்) அல்லது துத்தநாகக் கட்டி (தியாக முறை) இரும்புக்குப் பதிலாகத் தானே அரிக்கப்படுகிறது, ஏனெனில் துத்தநாகம் அதிக வினைதிறன் கொண்டது.",
  "p.rh":"ஒப்பு ஈரப்பதம்","p.salt":"நீரில் உப்பு","p.prot":"பாதுகாப்பு","p.yrs":"காலம் (ஆண்டுகள்)",
  "pr.none":"இல்லை (வெற்று இரும்பு)","pr.paint":"வண்ணப்பூச்சு","pr.galv":"துத்தநாகப் பூச்சு (நாகமுலாம்)","pr.anode":"துத்தநாகக் கட்டிகள் (தியாக முறை)","pr.oil":"எண்ணெய் அல்லது கிரீஸ்",
  "ex.gate":"🚪 மழைக்காலத்தில் இரும்புக் கதவு","ex.ship":"🚢 துத்தநாகக் கட்டிகளுடன் கப்பலின் அடிப்பகுதி","ex.bucket":"🪣 மழையில் நாகமுலாம் பூசிய வாளி","ex.car":"🚗 கார் வண்ணப்பூச்சில் கீறல்",
  "v.k":"வெற்று இரும்பின் அரிமான வீதம்","v.prot":"பாதுகாப்பு","v.loss":"இழந்த இரும்புத் தடிமன்","v.fe":"1 m² இலிருந்து இழந்த இரும்பு","v.rust":"1 m² இல் உருவான துரு","v.zn":"செலவான துத்தநாகம்",
  "u.rate":"ஆண்டுக்கு {k} µm","u.yr":"{n} ஆண்டுகள்",
  "t1":"{rh}% ஈரப்பதம், {salt} g/L உப்பு இருக்கும்போது வெற்று இரும்பு ஒவ்வோர் ஆண்டும் சுமார் {k} µm தடிமனை இழக்கிறது.",
  "t1d":"{rh}% ஈரப்பதத்தில் காற்று மிக உலர்ந்துள்ளது, உலோகத்தின் மீது நீர்ப் படலம் உருவாகாது, எனவே இரும்பு அரிதாகவே துருப்பிடிக்கும்.",
  "t2.none":"பாதுகாப்பு இல்லாமல் {y} ஆண்டுகளில் இரும்பு {l} µm இழக்கிறது: ஒவ்வொரு சதுர மீட்டரிலிருந்தும் {fe} g, அது {rust} g துருவாக மாறுகிறது.",
  "t2.paint":"வண்ணப்பூச்சு நீரையும் காற்றையும் தடுக்கிறது, கீறல்கள் மட்டுமே துருப்பிடிக்கும். {y} ஆண்டுகளில் {l} µm குறைகிறது, வெற்று இரும்பில் பத்தில் ஒரு பங்கு.",
  "t2.galv":"துத்தநாகப் பூச்சு முதலில் அரிக்கப்பட்டு இங்கே சுமார் {life} ஆண்டுகள் நீடிக்கிறது. {y} ஆண்டுகளில் இரும்பு தானே {l} µm இழக்கிறது.",
  "t2.anode":"துத்தநாகம் இரும்பை விட அதிக வினைதிறன் கொண்டது, எனவே எஃகுக்குப் பதிலாகத் துத்தநாகக் கட்டிகள் ஆக்ஸிஜனேற்றம் அடைகின்றன: அடிப்பகுதி {l} µm இழக்கிறது, {y} ஆண்டுகளில் ஒரு m² க்கு {zn} g துத்தநாகம் செலவாகிறது.",
  "t2.oil":"எண்ணெய் அல்லது கிரீஸ் பெரும்பாலான நீரைத் தடுக்கும்: {y} ஆண்டுகளில் {l} µm குறைகிறது. இது தேய்ந்துவிடும், மீண்டும் பூச வேண்டும், எனவே சங்கிலி, கீல் போன்ற நகரும் பாகங்களுக்கு ஏற்றது.",
  "t3":"கேளுங்கள்: கொதிக்க வைத்த நீரில் எண்ணெய்ப் படலத்தின் கீழ் உள்ள ஆணி துருப்பிடிக்காது, கால்சியம் குளோரைடு உள்ள உலர்ந்த காற்றில் உள்ள ஆணியும் துருப்பிடிக்காது. ஏன்? (துருவுக்கு நீரும் ஆக்ஸிஜனும் இரண்டும் தேவை.)",
  "t4.gate":"கதவுகள், கிரில்கள், மிதிவண்டிகள் மழைக்காலத்தில் வேகமாகத் துருப்பிடிக்கின்றன. துரு நுண்துளைகள் கொண்டு உதிர்வதால் கீழுள்ள இரும்புக்கு நீர் செல்கிறது: மழைக்கு முன் துருவைச் சுரண்டி மீண்டும் வண்ணம் பூசுங்கள்.",
  "t4.ship":"கப்பல்கள், துறைமேடைகள், புதைக்கப்பட்ட குழாய்களில் துத்தநாக அல்லது மெக்னீசியக் கட்டிகள் பொருத்தப்படுகின்றன. உப்பால் கடல் நீர் நன்கு மின்சாரம் கடத்துவதால் எஃகு வேகமாக அரிக்கப்படுகிறது; ஒவ்வொரு முறை கப்பல் தளத்துக்கு வரும்போதும் கட்டிகள் மாற்றப்படுகின்றன.",
  "t4.bucket":"வாளிகள், கூரைத் தகடுகள், மின் கம்பங்கள் தொழிற்சாலையில் உருகிய துத்தநாகத்தில் முக்கி நாகமுலாம் பூசப்படுகின்றன. பூச்சில் கீறல் விழுந்தாலும் துத்தநாகம் முதலில் அரிக்கப்பட்டு இரும்பைக் காக்கிறது.",
  "t4.car":"கார் வண்ணப்பூச்சில் கல் பட்டால் நீர் எஃகை அடைகிறது, துரு வண்ணத்தின் கீழ் பரவுகிறது. பனிப் பகுதிகளில் சாலை உப்பு இதை மோசமாக்குகிறது, எனவே கார் உடல் பொதுவாக வண்ணத்தின் கீழ் நாகமுலாம் பூசப்படுகிறது.",
  "c.water":"நீர்","c.o2":"ஆக்ஸிஜன்","c.dry":"உலர்ந்தது: துரு இல்லை","c.scratch":"கீறல்","c.rate":"வெற்று இரும்பு","c.yr":"ஆண்டு","c.lost":"இழந்த இரும்பு","c.rust":"துரு",
  "c.graph":"இழந்த இரும்பு (µm)","c.time":"காலம்",
  "q1":"பலகையில்: இங்கே வெற்று இரும்பு ஆண்டுக்கு {k} µm அரிக்கப்படுகிறது. பாதுகாப்பு: {pn}. {y} ஆண்டுகளில் 1 m² இலிருந்து எவ்வளவு இரும்பு இழக்கப்படும்? (1 m² இல் 1 µm இரும்பு = 7.87 g)",
  "s1.none":"வெற்று இரும்பு: {k} × {y} = {l} µm",
  "s1.paint":"கீறல்கள் மட்டும் துருப்பிடிக்கும்: 0.1 × {k} × {y} = {l} µm",
  "s1.galv":"85 µm துத்தநாகப் பூச்சு {life} ஆண்டுகள் நீடிக்கும்; பிறகு இரும்பு துருப்பிடிக்கும்: {l} µm",
  "s1.anode":"இரும்புக்குப் பதிலாகத் துத்தநாகக் கட்டிகள் அரிக்கப்படுகின்றன: {l} µm",
  "s1.oil":"எண்ணெய் பெரும்பாலான நீரைத் தடுக்கும்: 0.3 × {k} × {y} = {l} µm",
  "q2":"ஒரு வாளியில் {c} µm தடிமனான துத்தநாகப் பூச்சு உள்ளது. திறந்த காற்றில் துத்தநாகம் ஆண்டுக்கு {r} µm அரிக்கப்படுகிறது. பூச்சு எத்தனை ஆண்டுகள் இரும்பைக் காக்கும்?",
  "s2a":"ஆண்டுகள் = பூச்சுத் தடிமன் ÷ ஆண்டுக்கு இழக்கும் துத்தநாகம்",
  "q3":"{m} g இரும்பு முழுவதும் துருப்பிடித்து இரும்பு(Ⅲ) ஆக்சைடு, Fe₂O₃ ஆகிறது. எவ்வளவு ஆக்சைடு உருவாகும்? (Fe = 56, O = 16)",
  "s3a":"224 g இரும்பிலிருந்து 320 g Fe₂O₃ கிடைக்கும்",
  "q4":"ஒரு கப்பலில் {M} kg துத்தநாகக் கட்டிகள் உள்ளன, அவை ஆண்டுக்கு {w} kg தேய்கின்றன. எத்தனை ஆண்டுகளுக்குப் பிறகு அவற்றை மாற்ற வேண்டும்?",
  "s4a":"ஆண்டுகள் = துத்தநாக நிறை ÷ ஆண்டுக்குச் செலவாகும் நிறை"
 },
 kn:{
  "sw.nothing":"ಬಹುತೇಕ ಏನೂ ಇಲ್ಲ","sw.kg":"(ಸುಮಾರು {kg} kg)","sw.yr1":"ವರ್ಷ","sw.yrN":"ವರ್ಷಗಳು","sw.i.gate":"ಒಂದು ಕಬ್ಬಿಣದ ಗೇಟ್ ಮಳೆಗಾಲವಿಡೀ {y} {yr} ಹೊರಗೆ ನಿಂತಿರುತ್ತದೆ.","sw.i.ship":"ಒಂದು ಉಕ್ಕಿನ ಹಡಗು {y} {yr} ಸಮುದ್ರದಲ್ಲಿ ಇರುತ್ತದೆ.","sw.i.bucket":"ಗ್ಯಾಲ್ವನೀಕೃತ ಕಬ್ಬಿಣದ ಬಕೆಟ್ {y} {yr} ಮಳೆಯಲ್ಲಿ ಹೊರಗೆ ಇರುತ್ತದೆ.","sw.i.car":"ಒಂದು ಕಾರಿನ ಬಣ್ಣದ ಮೇಲೆ {y} {yr} ಒಂದು ಸಣ್ಣ ಗೀರು ಇದೆ.","sw.i.other":"ಸ್ವಲ್ಪ ಕಬ್ಬಿಣವನ್ನು {y} {yr} ಹೊರಗೆ ಬಿಡಲಾಗಿದೆ.","sw.airSalt":"ಗಾಳಿಯಲ್ಲಿ {rh}% ತೇವಾಂಶವಿದೆ (ಗಾಳಿ ಎಷ್ಟು ತೇವವಾಗಿದೆ), ಮತ್ತು ನೀರಿನ ಪ್ರತಿ ಲೀಟರ್‌ನಲ್ಲಿ {salt} g ಉಪ್ಪಿದೆ.","sw.airNo":"ಗಾಳಿಯಲ್ಲಿ {rh}% ತೇವಾಂಶವಿದೆ (ಗಾಳಿ ಎಷ್ಟು ತೇವವಾಗಿದೆ), ಉಪ್ಪಿಲ್ಲ.","sw.idea":"ಕಬ್ಬಿಣಕ್ಕೆ <b>ನೀರು ಮತ್ತು ಆಕ್ಸಿಜನ್</b> ಒಟ್ಟಿಗೆ ತಗುಲಿದಾಗ <b>ತುಕ್ಕು</b> ಉಂಟಾಗುತ್ತದೆ; ಉಪ್ಪು ಅದನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ. ತುಕ್ಕು ಉದುರುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೆಳಗಿನ ಹೊಸ ಕಬ್ಬಿಣವೂ ತುಕ್ಕು ಹಿಡಿಯುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.dry":"{rh}% ನಲ್ಲಿ ಗಾಳಿ ತುಂಬಾ ಒಣಗಿದೆ, ನೀರಿನ ಪದರ ಉಂಟಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಬ್ಬಿಣಕ್ಕೆ ಬಹುತೇಕ ತುಕ್ಕು ಹಿಡಿಯುವುದಿಲ್ಲ.","sw.rate":"ಇಲ್ಲಿ ರಕ್ಷಣೆಯಿಲ್ಲದ ಕಬ್ಬಿಣ ಪ್ರತಿ ವರ್ಷ ತನ್ನ ದಪ್ಪದಲ್ಲಿ ಸುಮಾರು <b>{k} µm</b> ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ (µm: ಮಿಲಿಮೀಟರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.dryLoss":"ಆದ್ದರಿಂದ {y} {yr} ನಲ್ಲಿ ಅದು {l} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ರಕ್ಷಣೆ ಯಾವುದೇ ಇರಲಿ.","sw.p.none":"ರಕ್ಷಣೆ ಇಲ್ಲದೆ {y} {yr} ನಲ್ಲಿ ಅದು {l} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ: ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ನಿಂದ {fe} g ಕಬ್ಬಿಣ <b>{rust} g ತುಕ್ಕು</b> ಆಗುತ್ತದೆ.","sw.p.paint":"<b>ಬಣ್ಣ</b> ನೀರು ಮತ್ತು ಗಾಳಿಯನ್ನು ಒಳಗೆ ಬಿಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಗೀರುಗಳಿಗೆ ಮಾತ್ರ ತುಕ್ಕು: {y} {yr} ನಲ್ಲಿ {l} ನಷ್ಟ.","sw.galv":"<b>ಸತುವಿನ ಲೇಪನ</b> ಕಬ್ಬಿಣದ ಬದಲು ಮೊದಲು ಸವೆಯುತ್ತದೆ (ಸತು ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ) ಮತ್ತು ಇಲ್ಲಿ ಸುಮಾರು {life} ವರ್ಷ ಬಾಳುತ್ತದೆ.","sw.galvAfter":"ಅದರ ನಂತರ ಬರಿ ಕಬ್ಬಿಣಕ್ಕೆ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ {y} {yr} ನಲ್ಲಿ {l} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.galvStill":"ಕಬ್ಬಿಣ ಸ್ವತಃ {y} {yr} ನಲ್ಲಿ {l} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.p.anode":"<b>ಸತುವಿನ ತುಂಡುಗಳು</b> ಉಕ್ಕಿನ ಬದಲು ಸವೆಯುತ್ತವೆ: ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ {zg} ಸತು ಖರ್ಚಾಗುತ್ತದೆ, ಹಡಗಿನ ತಳ ಸ್ವತಃ {y} {yr} ನಲ್ಲಿ {l} ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.p.oil":"<b>ಎಣ್ಣೆ ಅಥವಾ ಗ್ರೀಸ್</b> ಹೆಚ್ಚಿನ ನೀರನ್ನು ಹೊರಗಿಡುತ್ತದೆ: {y} {yr} ನಲ್ಲಿ {l} ನಷ್ಟ. ಅದು ಸವೆದುಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಮತ್ತೆ ಹಚ್ಚಬೇಕು.","sw.bare":"ಯಾವುದೇ ರಕ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ ಅದು {b} µm ಕಳೆದುಕೊಳ್ಳುತ್ತಿತ್ತು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ರಕ್ಷಣೆಯನ್ನು ಬದಲಿಸಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ \"{lost}\" ರೇಖೆ ಕೆಳಗೇ ಉಳಿಯುತ್ತದೆಯೇ ಅಥವಾ ಏರುತ್ತದೆಯೇ ನೋಡಿ.",
  "name":"ತುಕ್ಕು ಹಿಡಿಯುವಿಕೆ ಮತ್ತು ಸವೆತ ತಡೆ",
  "fsub":"ತುಕ್ಕಿಗೆ ನೀರು ಮತ್ತು ಆಕ್ಸಿಜನ್ ಎರಡೂ ಬೇಕು; ಉಪ್ಪು ಅದನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ; ಲೇಪನ ಅಥವಾ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ ಕಬ್ಬಿಣವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ",
  "idea":"ನೀರು ಮತ್ತು ಆಕ್ಸಿಜನ್ ಒಟ್ಟಿಗೆ ಕಬ್ಬಿಣದ ಮೇಲ್ಮೈ ತಲುಪಿದಾಗ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ: ಕಬ್ಬಿಣ ಉತ್ಕರ್ಷಣಗೊಂಡು ಜಲಯುಕ್ತ ಐರನ್(Ⅲ) ಆಕ್ಸೈಡ್ ಆಗುತ್ತದೆ, ಅದು ಉದುರಿ ಹೊಸ ಲೋಹ ತೆರೆದುಕೊಳ್ಳುತ್ತದೆ. ತೇವ ಅಥವಾ ಉಪ್ಪಿನ ಗಾಳಿ ಇದನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ. ಬಣ್ಣ, ಎಣ್ಣೆ ಮತ್ತು ಗ್ರೀಸ್ ನೀರು ಮತ್ತು ಗಾಳಿಯನ್ನು ತಡೆಯುತ್ತವೆ. ಸತುವಿನ ಲೇಪನ (ಗ್ಯಾಲ್ವನೀಕರಣ) ಅಥವಾ ಸತುವಿನ ತುಂಡು (ತ್ಯಾಗದ ರಕ್ಷಣೆ) ಕಬ್ಬಿಣದ ಬದಲು ತಾನೇ ಸವೆಯುತ್ತದೆ, ಏಕೆಂದರೆ ಸತು ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ.",
  "p.rh":"ಸಾಪೇಕ್ಷ ಆರ್ದ್ರತೆ","p.salt":"ನೀರಿನಲ್ಲಿ ಉಪ್ಪು","p.prot":"ರಕ್ಷಣೆ","p.yrs":"ಸಮಯ (ವರ್ಷಗಳು)",
  "pr.none":"ಇಲ್ಲ (ತೆರೆದ ಕಬ್ಬಿಣ)","pr.paint":"ಬಣ್ಣ","pr.galv":"ಸತುವಿನ ಲೇಪನ (ಗ್ಯಾಲ್ವನೀಕೃತ)","pr.anode":"ಸತುವಿನ ತುಂಡುಗಳು (ತ್ಯಾಗದ ರಕ್ಷಣೆ)","pr.oil":"ಎಣ್ಣೆ ಅಥವಾ ಗ್ರೀಸ್",
  "ex.gate":"🚪 ಮಳೆಗಾಲದಲ್ಲಿ ಕಬ್ಬಿಣದ ಗೇಟ್","ex.ship":"🚢 ಸತುವಿನ ತುಂಡುಗಳಿರುವ ಹಡಗಿನ ತಳ","ex.bucket":"🪣 ಮಳೆಯಲ್ಲಿ ಗ್ಯಾಲ್ವನೀಕೃತ ಬಕೆಟ್","ex.car":"🚗 ಕಾರಿನ ಬಣ್ಣದ ಮೇಲೆ ಗೀರು",
  "v.k":"ತೆರೆದ ಕಬ್ಬಿಣದ ಸವೆತ ದರ","v.prot":"ರಕ್ಷಣೆ","v.loss":"ಕಳೆದ ಕಬ್ಬಿಣದ ದಪ್ಪ","v.fe":"1 m² ನಿಂದ ಕಳೆದ ಕಬ್ಬಿಣ","v.rust":"1 m² ಮೇಲೆ ಆದ ತುಕ್ಕು","v.zn":"ಖರ್ಚಾದ ಸತು",
  "u.rate":"ವರ್ಷಕ್ಕೆ {k} µm","u.yr":"{n} ವರ್ಷಗಳು",
  "t1":"{rh}% ಆರ್ದ್ರತೆ ಮತ್ತು {salt} g/L ಉಪ್ಪಿನಲ್ಲಿ ತೆರೆದ ಕಬ್ಬಿಣ ಪ್ರತಿ ವರ್ಷ ಸುಮಾರು {k} µm ದಪ್ಪ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t1d":"{rh}% ಆರ್ದ್ರತೆಯಲ್ಲಿ ಗಾಳಿ ತುಂಬಾ ಒಣಗಿದೆ, ಲೋಹದ ಮೇಲೆ ನೀರಿನ ಪದರ ಆಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಬ್ಬಿಣಕ್ಕೆ ಬಹುತೇಕ ತುಕ್ಕು ಹಿಡಿಯುವುದಿಲ್ಲ.",
  "t2.none":"ರಕ್ಷಣೆ ಇಲ್ಲದೆ {y} ವರ್ಷಗಳಲ್ಲಿ ಕಬ್ಬಿಣ {l} µm ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ: ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ನಿಂದ {fe} g, ಅದು {rust} g ತುಕ್ಕಾಗುತ್ತದೆ.",
  "t2.paint":"ಬಣ್ಣ ನೀರು ಮತ್ತು ಗಾಳಿಯನ್ನು ತಡೆಯುತ್ತದೆ, ಗೀರುಗಳಿಗೆ ಮಾತ್ರ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ. {y} ವರ್ಷಗಳಲ್ಲಿ {l} µm ಕಳೆಯುತ್ತದೆ, ತೆರೆದ ಕಬ್ಬಿಣದ ಹತ್ತನೇ ಒಂದು ಭಾಗ.",
  "t2.galv":"ಸತುವಿನ ಲೇಪನ ಮೊದಲು ಸವೆಯುತ್ತದೆ ಮತ್ತು ಇಲ್ಲಿ ಸುಮಾರು {life} ವರ್ಷ ಬಾಳುತ್ತದೆ. {y} ವರ್ಷಗಳಲ್ಲಿ ಕಬ್ಬಿಣ ತಾನೇ {l} µm ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t2.anode":"ಸತು ಕಬ್ಬಿಣಕ್ಕಿಂತ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ, ಆದ್ದರಿಂದ ಉಕ್ಕಿನ ಬದಲು ಸತುವಿನ ತುಂಡುಗಳು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತವೆ: ತಳ {l} µm ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, {y} ವರ್ಷಗಳಲ್ಲಿ ಪ್ರತಿ m² ಗೆ {zn} g ಸತು ಖರ್ಚಾಗುತ್ತದೆ.",
  "t2.oil":"ಎಣ್ಣೆ ಅಥವಾ ಗ್ರೀಸ್ ಹೆಚ್ಚಿನ ನೀರನ್ನು ತಡೆಯುತ್ತದೆ: {y} ವರ್ಷಗಳಲ್ಲಿ {l} µm ಕಳೆಯುತ್ತದೆ. ಇದು ಸವೆದು ಹೋಗುತ್ತದೆ, ಮತ್ತೆ ಹಚ್ಚಬೇಕು, ಆದ್ದರಿಂದ ಸರಪಳಿ, ಕೀಲುಗಳಂತಹ ಚಲಿಸುವ ಭಾಗಗಳಿಗೆ ಸೂಕ್ತ.",
  "t3":"ಕೇಳಿ: ಕುದಿಸಿದ ನೀರಿನಲ್ಲಿ ಎಣ್ಣೆಯ ಪದರದ ಕೆಳಗಿರುವ ಮೊಳೆಗೆ ತುಕ್ಕು ಹಿಡಿಯುವುದಿಲ್ಲ, ಕ್ಯಾಲ್ಸಿಯಂ ಕ್ಲೋರೈಡ್ ಇರುವ ಒಣ ಗಾಳಿಯಲ್ಲಿರುವ ಮೊಳೆಗೂ ಹಿಡಿಯುವುದಿಲ್ಲ. ಏಕೆ? (ತುಕ್ಕಿಗೆ ನೀರು ಮತ್ತು ಆಕ್ಸಿಜನ್ ಎರಡೂ ಬೇಕು.)",
  "t4.gate":"ಗೇಟ್‌ಗಳು, ಗ್ರಿಲ್‌ಗಳು, ಸೈಕಲ್‌ಗಳಿಗೆ ಮಳೆಗಾಲದಲ್ಲಿ ಬೇಗ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ. ತುಕ್ಕು ರಂಧ್ರಮಯವಾಗಿದ್ದು ಉದುರುವುದರಿಂದ ಕೆಳಗಿನ ಕಬ್ಬಿಣಕ್ಕೆ ನೀರು ತಲುಪುತ್ತದೆ: ಮಳೆಗೆ ಮೊದಲು ತುಕ್ಕು ಕೆರೆದು ಮತ್ತೆ ಬಣ್ಣ ಹಚ್ಚಿ.",
  "t4.ship":"ಹಡಗುಗಳು, ಜೆಟ್ಟಿಗಳು, ಹೂತಿಟ್ಟ ಕೊಳವೆಗಳಿಗೆ ಸತು ಅಥವಾ ಮೆಗ್ನೀಸಿಯಮ್ ತುಂಡುಗಳನ್ನು ಜೋಡಿಸುತ್ತಾರೆ. ಉಪ್ಪಿನಿಂದ ಸಮುದ್ರದ ನೀರು ಚೆನ್ನಾಗಿ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ, ಉಕ್ಕು ಬೇಗ ಸವೆಯುತ್ತದೆ; ಪ್ರತಿ ಬಾರಿ ಹಡಗುಕಟ್ಟೆಗೆ ಬಂದಾಗ ತುಂಡುಗಳನ್ನು ಬದಲಿಸುತ್ತಾರೆ.",
  "t4.bucket":"ಬಕೆಟ್‌ಗಳು, ಛಾವಣಿ ತಗಡುಗಳು, ವಿದ್ಯುತ್ ಕಂಬಗಳನ್ನು ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಕರಗಿದ ಸತುವಿನಲ್ಲಿ ಅದ್ದಿ ಗ್ಯಾಲ್ವನೀಕರಿಸುತ್ತಾರೆ. ಲೇಪನದ ಮೇಲೆ ಗೀರು ಬಿದ್ದರೂ ಸತು ಮೊದಲು ಸವೆದು ಕಬ್ಬಿಣವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",
  "t4.car":"ಕಾರಿನ ಬಣ್ಣಕ್ಕೆ ಕಲ್ಲು ಬಡಿದರೆ ನೀರು ಉಕ್ಕನ್ನು ತಲುಪುತ್ತದೆ, ತುಕ್ಕು ಬಣ್ಣದ ಕೆಳಗೆ ಹರಡುತ್ತದೆ. ಹಿಮದ ಪ್ರದೇಶಗಳಲ್ಲಿ ರಸ್ತೆಯ ಉಪ್ಪು ಇದನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಾರಿನ ಮೈಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಬಣ್ಣದ ಕೆಳಗೆ ಗ್ಯಾಲ್ವನೀಕರಿಸುತ್ತಾರೆ.",
  "c.water":"ನೀರು","c.o2":"ಆಕ್ಸಿಜನ್","c.dry":"ಒಣ ಗಾಳಿ: ತುಕ್ಕಿಲ್ಲ","c.scratch":"ಗೀರು","c.rate":"ತೆರೆದ ಕಬ್ಬಿಣ","c.yr":"ವರ್ಷ","c.lost":"ಕಳೆದ ಕಬ್ಬಿಣ","c.rust":"ತುಕ್ಕು",
  "c.graph":"ಕಳೆದ ಕಬ್ಬಿಣ (µm)","c.time":"ಸಮಯ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಇಲ್ಲಿ ತೆರೆದ ಕಬ್ಬಿಣ ವರ್ಷಕ್ಕೆ {k} µm ಸವೆಯುತ್ತದೆ. ರಕ್ಷಣೆ: {pn}. {y} ವರ್ಷಗಳಲ್ಲಿ 1 m² ನಿಂದ ಎಷ್ಟು ಕಬ್ಬಿಣ ಕಳೆಯುತ್ತದೆ? (1 m² ಮೇಲೆ 1 µm ಕಬ್ಬಿಣ = 7.87 g)",
  "s1.none":"ತೆರೆದ ಕಬ್ಬಿಣ: {k} × {y} = {l} µm",
  "s1.paint":"ಗೀರುಗಳಿಗೆ ಮಾತ್ರ ತುಕ್ಕು: 0.1 × {k} × {y} = {l} µm",
  "s1.galv":"85 µm ಸತುವಿನ ಲೇಪನ {life} ವರ್ಷ ಬಾಳುತ್ತದೆ; ನಂತರ ಕಬ್ಬಿಣಕ್ಕೆ ತುಕ್ಕು: {l} µm",
  "s1.anode":"ಕಬ್ಬಿಣದ ಬದಲು ಸತುವಿನ ತುಂಡುಗಳು ಸವೆಯುತ್ತವೆ: {l} µm",
  "s1.oil":"ಎಣ್ಣೆ ಹೆಚ್ಚಿನ ನೀರನ್ನು ತಡೆಯುತ್ತದೆ: 0.3 × {k} × {y} = {l} µm",
  "q2":"ಒಂದು ಬಕೆಟ್ ಮೇಲೆ {c} µm ದಪ್ಪದ ಸತುವಿನ ಲೇಪನವಿದೆ. ತೆರೆದ ಗಾಳಿಯಲ್ಲಿ ಸತು ವರ್ಷಕ್ಕೆ {r} µm ಸವೆಯುತ್ತದೆ. ಲೇಪನ ಎಷ್ಟು ವರ್ಷ ಕಬ್ಬಿಣವನ್ನು ರಕ್ಷಿಸುತ್ತದೆ?",
  "s2a":"ವರ್ಷಗಳು = ಲೇಪನದ ದಪ್ಪ ÷ ವರ್ಷಕ್ಕೆ ಕಳೆಯುವ ಸತು",
  "q3":"{m} g ಕಬ್ಬಿಣ ಪೂರ್ತಿ ತುಕ್ಕು ಹಿಡಿದು ಐರನ್(Ⅲ) ಆಕ್ಸೈಡ್, Fe₂O₃ ಆಗುತ್ತದೆ. ಎಷ್ಟು ಆಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತದೆ? (Fe = 56, O = 16)",
  "s3a":"224 g ಕಬ್ಬಿಣದಿಂದ 320 g Fe₂O₃ ದೊರೆಯುತ್ತದೆ",
  "q4":"ಒಂದು ಹಡಗಿನಲ್ಲಿ {M} kg ಸತುವಿನ ತುಂಡುಗಳಿವೆ, ಅವು ವರ್ಷಕ್ಕೆ {w} kg ಸವೆಯುತ್ತವೆ. ಎಷ್ಟು ವರ್ಷಗಳ ನಂತರ ಅವನ್ನು ಬದಲಿಸಬೇಕು?",
  "s4a":"ವರ್ಷಗಳು = ಸತುವಿನ ದ್ರವ್ಯರಾಶಿ ÷ ವರ್ಷಕ್ಕೆ ಖರ್ಚಾಗುವ ದ್ರವ್ಯರಾಶಿ"
 }
},
kw:{
  en:{law:["rust","corrosion","corrode","sacrificial","prevent rusting","humidity"],
    ex:{gate:["gate","grill","monsoon","railing"],ship:["ship hull","hull","sacrificial anode","zinc block"],bucket:["bucket","zinc-coated","in the rain","galvanised bucket","galvanized bucket"],car:["car paint","scratch","car body","paint chip"]},
    param:{yrs:["time"],salt:["salt"],rh:["humidity"]},
    pct:["percent","per cent"],yr:["year","yr"],gpl:["g/l","grams per litre","grams per liter"],
    ppaint:["paint"],pgalv:["galvanis","galvaniz","zinc coat","zinc-coated"],panode:["sacrificial","zinc block","anode"],poil:["oil","grease"],pnone:["bare iron","no protection","unprotected"]},
  es:{law:["herrumbre","corrosión","corroe","se oxida","oxidándose","humedad"],
    ex:{gate:["portón","reja","verja","temporada de lluvias"],ship:["casco de barco","casco del barco","agua de mar","bloques de zinc"],bucket:["cubeta","balde","cubo galvanizado"],car:["pintura del coche","pintura del auto","rayón","arañazo"]},
    param:{yrs:["tiempo"],salt:["sal"],rh:["humedad"]},
    pct:["por ciento"],yr:["año"],gpl:["gramos por litro"],
    ppaint:["pintura"],pgalv:["galvaniz","capa de zinc"],panode:["sacrificio","bloques de zinc","bloque de zinc","ánodo"],poil:["aceite","grasa"],pnone:["sin protección","hierro desnudo"]},
  hi:{law:["जंग","संक्षारण","नमी","आर्द्रता"],
    ex:{gate:["गेट","ग्रिल","बरसात"],ship:["जहाज","जहाज़","समुद्री जल","समुद्र के पानी"],bucket:["बाल्टी"],car:["कार के पेंट","खरोंच"]},
    param:{yrs:["समय"],salt:["नमक"],rh:["नमी","आर्द्रता"]},
    pct:["प्रतिशत"],yr:["साल","वर्ष"],gpl:["ग्राम प्रति लीटर"],
    ppaint:["पेंट"],pgalv:["यशदलेपित","गैल्वनी","ज़िंक की परत"],panode:["बलिदानी","ज़िंक के टुकड़","जिंक के टुकड़"],poil:["तेल","ग्रीस"],pnone:["बिना सुरक्षा"]},
  te:{law:["తుప్పు","క్షయం","ఆర్ద్రత","తేమ"],
    ex:{gate:["గేటు","గేట్","గ్రిల్","వర్షాకాల"],ship:["ఓడ అడుగు","ఓడ","సముద్రపు నీ"],bucket:["బకెట్","బాల్చీ"],car:["కారు పెయింట్","కారు రంగు"]},
    param:{yrs:["కాలం"],salt:["ఉప్పు"],rh:["ఆర్ద్రత","తేమ"]},
    pct:["శాతం"],yr:["సంవత్సర","ఏళ్ల"],gpl:["గ్రాములు/లీటరు"],
    ppaint:["పెయింట్"],pgalv:["గాల్వనైజ్","గాల్వనీకరణ","జింక్ పూత"],panode:["జింక్ దిమ్మె","త్యాగ"],poil:["నూనె","గ్రీజు"],pnone:["రక్షణ లేని"]},
  ta:{law:["துரு","அரிமான","ஈரப்பத"],
    ex:{gate:["கேட்","இரும்புக் கதவு","மழைக்கால"],ship:["கப்பல்","கடல் நீர்"],bucket:["வாளி","கால்வனை"],car:["கார் பெயிண்ட்","காரின் பெயிண்ட்","கீறல்"]},
    param:{yrs:["காலம்"],salt:["உப்பு"],rh:["ஈரப்பத"]},
    pct:["சதவீத"],yr:["ஆண்டு","வருட"],gpl:["கிராம்/லிட்டர்"],
    ppaint:["பெயிண்ட்","வண்ணப்பூச்சு"],pgalv:["கால்வனை","நாகமுலாம்"],panode:["துத்தநாகக் கட்டி","தியாக"],poil:["எண்ணெய்","கிரீஸ்"],pnone:["பாதுகாப்பு இல்லாத"]},
  kn:{law:["ತುಕ್ಕು","ಸವೆತ","ಆರ್ದ್ರತೆ","ತೇವಾಂಶ"],
    ex:{gate:["ಗೇಟ್","ಗ್ರಿಲ್","ಮಳೆಗಾಲ"],ship:["ಹಡಗ","ಸಮುದ್ರದ ನೀರ"],bucket:["ಬಕೆಟ್","ಬಾಲ್ದಿ"],car:["ಕಾರಿನ ಬಣ್ಣ","ಕಾರಿನ ಪೇಂಟ್","ಗೀರು"]},
    param:{yrs:["ಸಮಯ"],salt:["ಉಪ್ಪು"],rh:["ಆರ್ದ್ರತೆ","ತೇವಾಂಶ"]},
    pct:["ಶೇಕಡ"],yr:["ವರ್ಷ"],gpl:["ಗ್ರಾಂ/ಲೀಟರ್"],
    ppaint:["ಪೇಂಟ್","ಬಣ್ಣ"],pgalv:["ಗ್ಯಾಲ್ವನೀ","ಸತುವಿನ ಲೇಪನ"],panode:["ಸತುವಿನ ತುಂಡು","ತ್ಯಾಗ"],poil:["ಎಣ್ಣೆ","ಗ್ರೀಸ್"],pnone:["ರಕ್ಷಣೆ ಇಲ್ಲದ"]}
}
});
})(window.TB);
