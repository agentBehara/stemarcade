// Polymers & Plastics — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='polymers', tx=TB.tr(ID);
// per example: repeat unit, its molar mass (g/mol), length per unit when stretched (nm), recycling code, addition or condensation, bead colours
const D={bottle:{F:'C₁₀H₈O₄',Mu:192,Lu:1.08,code:'1',ty:'cond',c1:'#4fc3f7',c2:'#e57373'},rope:{F:'C₁₂H₂₂N₂O₂',Mu:226,Lu:1.72,code:'7',ty:'cond',c1:'#ffb74d',c2:'#9575cd'},
  tyre:{F:'C₅H₈',Mu:68,Lu:0.47,code:'',ty:'add',c1:'#546e7a',c2:'#546e7a'},jug:{F:'C₂H₄',Mu:28,Lu:0.254,code:'2',ty:'add',c1:'#eceff1',c2:'#cfd8dc'},
  bag:{F:'C₂H₄',Mu:28,Lu:0.254,code:'4',ty:'add',c1:'#fff59d',c2:'#ffe082'}};
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).replace('-','⁻').split('').map(d=>SUP[+d]||d).join('');
const sci=x=>{ if(!(x>0)||!isFinite(x)) return '—'; const e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); return fmt(m,1)+' × 10'+sup(e); };
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function info(p,ex){ const d=D[ex.id]||D.bottle, Mp=p.n*d.Mu, nu=p.m/d.Mu, nc=p.m/Mp, L=p.n*d.Lu;
  return {d,Mp,nu,nc,N:nc*6.022e23,L,Ls:L>=1000?fmt(L/1000)+' µm':fmt(L)+' nm'}; }
TB.topic({
id:ID, subj:'chem', ord:33,
hint:["mass"],
route:[{re:'polymer|polímer|monomer|monómer|plastic|plástic|nylon|nailon|polyth|polyeth|polyest|poliet|poliést|hdpe|\\bpet\\b|recycling code|vulcani', kw:'rb', s:8}],
formula:'M(chain) = n × M(unit)',
params:{ n:{l:'p.n',u:'',min:20,max:20000,step:10}, m:{l:'p.m',u:'g',min:1,max:10000,step:1,kind:'mass'} },
examples:[
  {id:'bottle',set:{n:130,m:25}},
  {id:'rope',set:{n:80,m:500}},
  {id:'tyre',set:{n:10000,m:4000}},
  {id:'jug',set:{n:5000,m:60}},
  {id:'bag',set:{n:2000,m:8}}
],
calc(p){ return {n:p.n,m:p.m}; },
vals(p,r,ex){ const I=info(p,ex), d=I.d;
  return [[tx('v.unit'),d.F+' · '+tx('u.gmol',{M:d.Mu})],[tx('v.n'),fmt(p.n)],[tx('v.Mp'),tx('u.gmol',{M:fmt(I.Mp)})],[tx('v.nu',{it:tx(ex.id+'.it')}),tx('u.mol',{n:fmt(I.nu)})],
    [tx('v.N'),sci(I.N)],[tx('v.L'),I.Ls],[tx('v.type'),tx('ty.'+d.ty)],[tx('v.code'),d.code?'♳♴♵♶♷♸♹'[+d.code-1]+' '+d.code:tx('c.nocode')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), I=info(p,ex), d=I.d, m=fmt(p.m), n=fmt(p.n), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('i.'+ex.id,{m}));
  out.push(S('idea'));
  out.push(S('chain',{n,Mu:d.Mu,Mp:fmt(I.Mp)}));
  out.push(S(I.L>=1000?'lenUm':'lenNm',{Ls:I.Ls,it:tx(ex.id+'.it'),N:sci(I.N)}));
  out.push(S('f.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p,ex), d=I.d;
  return [tx('t1',{n:fmt(p.n),mo:tx(ex.id+'.mo'),Mu:d.Mu,Mp:fmt(I.Mp)}),tx('t2',{m:fmt(p.m),it:tx(ex.id+'.it'),nu:fmt(I.nu),N:sci(I.N),L:I.Ls}),
    tx('t3.'+ex.id,{n:fmt(p.n),k:fmt(2*p.n-1),c:fmt(2*p.n)}),tx('t4.'+ex.id),tx('t5'),tx('t6.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p,ex), d=I.d, B=clamp(Math.round(6*Math.log10(p.n)),10,26), ph=t>=999?1:clamp((t%8)/6,0,1), g=ph*B, k=Math.min(B,Math.floor(g)), f=g-k;
  label(c,'–[ '+d.F+' ]ₙ–   n = '+fmt(p.n),300,30,THEME.gold,20);
  label(c,tx('c.show',{b:B,n:fmt(p.n)}),720,30,THEME.muted,14);
  const x0=70, x1=890, sp=(x1-x0)/(B-1), y0=ex.id==='tyre'?180:230;
  const pos=i=>[x0+i*sp,y0+34*Math.sin(i*0.75+t*0.6)];
  const bead=(x,y,i,a)=>{ c.globalAlpha=a; c.fillStyle=i%2?d.c2:d.c1; c.strokeStyle='#263238'; c.lineWidth=1.5;
    if(ex.id==='bottle'){ c.beginPath(); for(let j=0;j<6;j++){ const an=j*Math.PI/3; c.lineTo(x+13*Math.cos(an),y+13*Math.sin(an)); } c.closePath(); c.fill(); c.stroke(); }
    else { c.beginPath(); c.arc(x,y,ex.id==='jug'?11:13,0,7); c.fill(); c.stroke(); }
    c.globalAlpha=1; };
  // the chain (and a second chain with sulfur bridges for vulcanised rubber)
  c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); for(let i=0;i<k;i++){ const [x,y]=pos(i); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(ex.id==='tyre'){ c.strokeStyle=THEME.muted; c.beginPath(); for(let i=0;i<B;i++){ const [x,y]=pos(i); i?c.lineTo(x,y+120):c.moveTo(x,y+120); } c.stroke();
    for(let i=1;i<B;i+=4){ const [x,y]=pos(i); c.strokeStyle='#fdd835'; c.lineWidth=3; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x,y+12); c.lineTo(x,y+108); c.stroke(); c.setLineDash([]);
      c.fillStyle='#fdd835'; c.beginPath(); c.arc(x,y+60,7,0,7); c.fill(); }
    for(let i=0;i<B;i++){ const [x,y]=pos(i); bead(x,y+120,i,1); }
    label(c,tx('c.sbridge'),480,y0+60,'#fdd835',14); }
  for(let i=0;i<B;i++){ const [x,y]=pos(i); bead(x,y,i,i<k?1:0.14); }
  // the next monomer flying in; condensation gives off water at the new link, addition opens a C=C
  if(k<B){ const [tx0,ty0]=pos(k), sx=W-60, sy=110, e=f*f*(3-2*f), x=sx+(tx0-sx)*e, y=sy+(ty0-sy)*e; bead(x,y,k,1);
    if(d.ty==='add'){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(x-9,y-17); c.lineTo(x+9,y-17); c.moveTo(x-9,y-22); c.lineTo(x+9,y-22); c.stroke(); } }
  if(d.ty==='cond'&&k>0&&k<=B){ const [x,y]=pos(Math.max(0,k-1)), u=t>=999?1:f; c.globalAlpha=1-u*0.8; c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(x+sp/2,y-24-u*50,8,0,7); c.fill();
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('H₂O',x+sp/2,y-44-u*50); c.globalAlpha=1; }
  label(c,tx('ty.'+d.ty),130,y0-70,d.ty==='add'?THEME.vel:THEME.good,15);
  // the everyday item with its recycling code
  const ix=24, iy=372; c.fillStyle=THEME.panel; rr(c,ix,iy,250,156,14); c.fill();
  if(ex.id==='bottle'){ c.fillStyle='rgba(79,195,247,0.55)'; rr(c,ix+40,iy+40,56,104,14); c.fill(); c.fillStyle='#1565c0'; c.fillRect(ix+56,iy+24,24,18);
    c.fillStyle='rgba(255,255,255,0.4)'; c.fillRect(ix+48,iy+60+20*Math.sin(t),6,40); }
  else if(ex.id==='rope'){ c.strokeStyle='#ffb74d'; c.lineWidth=7; for(let j=0;j<4;j++){ c.beginPath(); c.ellipse(ix+70,iy+96,46-j*9,30-j*6,0.2*Math.sin(t*0.5),0,7); c.stroke(); } }
  else if(ex.id==='tyre'){ c.save(); c.translate(ix+72,iy+82); c.rotate(t*0.8); c.fillStyle='#212121'; c.beginPath(); c.arc(0,0,58,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.beginPath(); c.arc(0,0,28,0,7); c.fill();
    c.strokeStyle='#424242'; c.lineWidth=4; for(let j=0;j<12;j++){ const a=j*Math.PI/6; c.beginPath(); c.moveTo(48*Math.cos(a),48*Math.sin(a)); c.lineTo(58*Math.cos(a),58*Math.sin(a)); c.stroke(); } c.restore(); }
  else if(ex.id==='bag'){ const sw=4*Math.sin(t*1.5); c.fillStyle='rgba(255,245,157,0.9)'; c.beginPath(); c.moveTo(ix+30,iy+60); c.lineTo(ix+110,iy+60); c.lineTo(ix+116+sw,iy+146); c.lineTo(ix+24+sw,iy+146); c.closePath(); c.fill();
    c.strokeStyle='rgba(255,245,157,0.9)'; c.lineWidth=7; c.beginPath(); c.arc(ix+52,iy+60,14,Math.PI,0); c.stroke(); c.beginPath(); c.arc(ix+88,iy+60,14,Math.PI,0); c.stroke();
    c.font='20px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🛢️→🏭→🛍️',ix+70,iy+22,130); }
  else { c.fillStyle='#f5f5f5'; rr(c,ix+34,iy+42,70,100,12); c.fill(); c.strokeStyle='#f5f5f5'; c.lineWidth=8; c.beginPath(); c.arc(ix+104,iy+76,18,-1.4,1.4); c.stroke();
    c.fillStyle='#1976d2'; c.fillRect(ix+48,iy+30,26,14); c.fillStyle='rgba(255,255,255,0.9)'; c.fillRect(ix+40,iy+90,58,40); }
  // the recycling triangle
  const cx=ix+190, cy=iy+70, s=1+0.06*Math.sin(t*3); c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath();
  for(let j=0;j<3;j++){ const a=-Math.PI/2+j*2*Math.PI/3; c.lineTo(cx+36*s*Math.cos(a),cy+36*s*Math.sin(a)); } c.closePath(); c.stroke();
  c.fillStyle=THEME.ink; c.font='900 26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(d.code||'–',cx,cy+6);
  label(c,d.code?tx('code.'+ex.id):tx('c.nocode'),cx,iy+136,THEME.good,13);
  readout(c,[tx('c.Mp',{n:fmt(p.n),Mu:d.Mu,Mp:fmt(I.Mp)}),tx('c.nu',{m:fmt(p.m),nu:fmt(I.nu)}),tx('c.N',{N:sci(I.N)}),tx('c.L',{L:I.Ls})],300,390);
},
problems(p,r,ex){
  const I=info(p,ex), d=I.d;
  const cur={from:true,q:tx('q1',{it:tx(ex.id+'.it'),n:fmt(p.n),F:d.F,Mu:d.Mu,m:fmt(p.m)}),steps:[`M = ${fmt(p.n)} × ${d.Mu} = ${fmt(I.Mp)}`,`n = ${fmt(p.m)} ÷ ${d.Mu} = ${fmt(I.nu)}`],ans:tx('a1',{Mp:fmt(I.Mp),nu:fmt(I.nu)})};
  const k2=pick([1000,2500,5000,8000]);
  const q2={q:tx('q2',{Mp:fmt(28*k2)}),steps:[tx('s2a'),`${fmt(28*k2)} ÷ 28 = ${fmt(k2)}`],ans:tx('a2',{k:fmt(k2)})};
  const k3=pick([1,2,3,5]), m3=19.2*k3;
  const q3={q:tx('q3',{m:fmt(m3)}),steps:['n = m ÷ M',`n = ${fmt(m3)} ÷ 192 = ${fmt(k3/10)}`],ans:tx('u.mol',{n:fmt(k3/10)})};
  const k4=pick([0.5,1,2,5]);
  const q4={q:tx('q4',{k:fmt(k4)}),steps:[tx('s4a',{k:fmt(k4)}),`m = ${fmt(k4)} × 18 = ${fmt(18*k4)} g`],ans:fmt(18*k4)+' g'};
  const N5=pick([100,500,1000]), m5=pick([5,8,10]), y5=pick([25,40,50]), E5=N5*m5/1000, F5=E5*100/y5;
  const q5={q:tx('q5',{N:N5,m:m5,y:y5}),steps:[tx('s5a'),`${N5} × ${m5} g = ${fmt(E5)} kg`,`${fmt(E5)} ÷ ${y5/100} = ${fmt(F5)} kg`],ans:tx('a5',{E:fmt(E5),F:fmt(F5)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW;
  nums.forEach(n=>{ const a=after(x,n), pre=x.raw.slice(Math.max(0,n.at-14),n.at).toLowerCase();
    if(/[A-Za-z]$/.test(pre)||(KW.code||[]).some(w=>pre.includes(w))){ n.kind='used'; return; }   // a formula subscript or a recycling code
    if(n.kind==='mass') setP('m',n.v*n.f*1000);
    else if(!n.kind&&starts(a,KW.gram)){ setP('m',n.v); n.kind='used'; }
    else if(!n.kind){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","polymers: a PET plastic bottle of 25 g, chains of 130 repeat units","bottle",{"m":25,"n":130}],
  ["en","nylon rope of 500 g, polymer chains of 80 units","rope",{"m":500,"n":80}],
  ["en","rubber tyre: natural rubber polymer with 10000 isoprene units","tyre",{"n":10000}],
  ["en","recycling code 2 milk jug made of polythene, 60 g","jug",{"m":60}],
  ["es","botella de plástico PET de 25 g, un polímero de 130 unidades","bottle",{"m":25,"n":130}],
  ["hi","नायलॉन की रस्सी, 500 ग्राम, बहुलक","rope",{"m":500}],
  ["te","రబ్బరు టైరు పాలిమర్, 10000 ఐసోప్రీన్ యూనిట్లు","tyre",{"n":10000}],
  ["ta","பாலித்தீன் பால் குடுவை, 60 கிராம் பலபடி","jug",{"m":60}],
  ["kn","ಪಿಇಟಿ ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿ ಪಾಲಿಮರ್, 25 ಗ್ರಾಂ","bottle",{"m":25}],
  ["en","plastic carrier bag made from crude oil, 8 g of polythene","bag",{"m":8}],
  ["es","bolsa de plástico hecha a partir del petróleo, 8 g","bag",{"m":8}],
  ["hi","कच्चे तेल से बनी प्लास्टिक की थैली, 8 ग्राम","bag",{"m":8}],
  ["te","ముడి చమురు నుండి తయారైన ప్లాస్టిక్ సంచి, 8 గ్రాములు","bag",{"m":8}],
  ["ta","கச்சா எண்ணெயிலிருந்து செய்த நெகிழிப் பை, 8 கிராம்","bag",{"m":8}],
  ["kn","ಕಚ್ಚಾ ತೈಲದಿಂದ ಮಾಡಿದ ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲ, 8 ಗ್ರಾಂ","bag",{"m":8}]
],
i18n:{
 en:{
  "sw.i.bottle":"A {m} g (grams) water bottle is made of a plastic called PET.","sw.i.rope":"A {m} g (grams) rope is made of nylon.","sw.i.tyre":"A tyre holds {m} g (grams) of rubber.","sw.i.jug":"A {m} g (grams) milk jug is made of polythene.","sw.i.bag":"A {m} g (grams) shopping bag is made of polythene.","sw.idea":"A <b>polymer</b> is a very long chain of small pieces joined end to end, like beads on a string.","sw.chain":"Here each chain has {n} beads. One bead has a mass of {Mu} (in chemists' units, g/mol), so one chain has {n} × {Mu} = <b>{Mp}</b>.","sw.lenUm":"Stretched out, one chain would be about <b>{Ls}</b> long (µm: a millionth of a metre), still far too thin to see. The {it} holds about {N} chains: a huge number.","sw.lenNm":"Stretched out, one chain would be about <b>{Ls}</b> long (nm: a billionth of a metre), still far too thin to see. The {it} holds about {N} chains: a huge number.","sw.f.bottle":"Tiny living things in soil cannot cut these long chains, so a bottle can last hundreds of years. Recycle it: look for code ① PET.","sw.f.rope":"In a nylon rope the chains line up and grip each other, so even a thin rope is very strong.","sw.f.tyre":"Sulfur bridges tie the rubber chains to each other, so the tyre can stretch and then spring back.","sw.f.jug":"Long tangled chains make the jug light and tough. Recycle it: look for code ② HDPE.","sw.f.bag":"A bag is used for minutes but can last hundreds of years, because few living things can cut its chains: reduce, reuse, recycle.","sw.try":"Try it: slide \"repeat units per chain\" up and watch each chain get heavier and longer.",
  "name":"Polymers & Plastics","short":"–[ C₂H₄ ]ₙ–",
  "fsub":"a polymer is a very long chain of small repeat units (monomers) joined together; n units of molar mass M make a chain of molar mass n × M",
  "idea":"Thousands of small molecules join end to end like beads on a string. In addition polymers (polythene, rubber) a C=C bond opens and nothing is given off; in condensation polymers (PET, nylon) each new link gives off a small molecule, usually water. Long tangled chains make plastics strong, light and slow to rot.",
  "p.n":"repeat units per chain (n)","p.m":"mass of the item",
  "ex.bottle":"🧴 PET plastic bottle","ex.rope":"🪢 Nylon rope","ex.tyre":"🛞 Rubber tyre","ex.jug":"♻️ Recycling codes: polythene milk jug",
  "bottle.it":"bottle","rope.it":"rope","tyre.it":"tyre rubber","jug.it":"jug",
  "bottle.mo":"PET","rope.mo":"nylon-6,6","tyre.mo":"isoprene","jug.mo":"ethene",
  "code.bottle":"① PET","code.jug":"② HDPE","code.rope":"⑦ other","c.nocode":"no resin code",
  "ty.add":"addition polymer","ty.cond":"condensation polymer",
  "v.unit":"repeat unit","v.n":"units per chain","v.Mp":"molar mass of one chain","v.nu":"repeat units in the {it}","v.N":"number of chains","v.L":"one chain stretched out","v.type":"type","v.code":"recycling code",
  "u.gmol":"{M} g/mol","u.mol":"{n} mol",
  "t1":"{n} units of {mo} join into one chain: M = {n} × {Mu} = {Mp} g/mol.",
  "t2":"The {m} g {it} holds {nu} mol of repeat units in about {N} chains, each about {L} long if stretched out.",
  "t3.bottle":"Ask: why does a PET bottle not rot in the soil? (Microbes have no enzymes that cut its long chains, so it can last hundreds of years.)",
  "t3.rope":"Ask: each link in nylon gives off one water molecule. How many links are in one chain of {n} repeat units? (About {k}: two links per repeat unit.)",
  "t3.tyre":"Ask: why is tyre rubber heated with sulfur (vulcanised)? (Sulfur bridges join neighbouring chains, so the rubber is tougher and springs back.)",
  "t3.jug":"Ask: how many carbon atoms are in one chain of {n} ethene units? ({c}: two per unit.)",
  "ex.bag":"🛍️ Plastic bag: from crude oil to shop","bag.it":"bag","bag.mo":"ethene","code.bag":"④ LDPE","t3.bag":"Ask: one bag of {n}-unit chains takes seconds to make and is used for minutes. Why does it last hundreds of years in a landfill? (Few microbes can break C–C chains.)","t4.bag":"Low-density polythene (LDPE, code ④) has many side branches, so its chains pack loosely: it is soft, thin and stretchy, just right for film and bags.","t5":"From natural resource to product: crude oil or natural gas (natural resources) → refinery → naphtha → cracking gives ethene → polymerisation → polythene → bags, jugs, pipes. Plants are also sources (rubber latex, cotton, sugarcane ethanol). Synthetic materials made life cheaper and safer (seat belts, medical tubing) but also created plastic waste: reduce, reuse, recycle.","t6.bottle":"Structure → function: PET chains contain flat benzene rings that make them stiff and pack tightly, so the bottle is strong, clear and keeps the fizz (CO₂) in.","t6.rope":"Structure → function: when nylon is drawn into a fibre its chains line up, and hydrogen bonds between N–H and C=O groups tie neighbouring chains together, so a thin rope is very strong.","t6.tyre":"Structure → function: vulcanising adds sulfur bridges between rubber chains. The chains can stretch but the bridges pull them back, so the tyre is elastic and tough; with too many bridges it becomes hard ebonite.","t6.jug":"Structure → function: HDPE chains are long and straight with few branches, so they pack closely: the jug is stiff and strong. Branched LDPE packs loosely and makes soft bags.","t6.bag":"Structure → function: the branches on LDPE chains keep them apart, so the film is soft and stretchy but weaker and melts at a lower temperature than HDPE.","q5":"About {y}% of the naphtha fed into a cracker becomes ethene. How much naphtha is needed for {N} bags of {m} g each? (Addition polymerisation: all the ethene ends up in the polymer.)","s5a":"mass of ethene = mass of polythene","a5":"{E} kg of ethene from about {F} kg of naphtha",
  "t4.bottle":"PET is a condensation polymer with code ①. Clean bottles are recycled into fibre for clothes and into new bottles.",
  "t4.rope":"Nylon-6,6 is a condensation polymer used for ropes, fishing nets and seat belts. It has no code of its own, so it is marked ⑦ (other).",
  "t4.tyre":"Natural rubber (polyisoprene) comes from the latex of rubber trees. Tyres have no resin code; old tyres are shredded into crumb rubber for tracks and mats.",
  "t4.jug":"Polythene (HDPE, code ②) is an addition polymer: the C=C bond opens and units add on with nothing given off. Jugs and buckets are recycled into pipes and crates.",
  "q1":"On the board: a {it} chain has {n} repeat units of {F} (M = {Mu} g/mol). Find the molar mass of one chain and the moles of repeat units in {m} g.",
  "a1":"{Mp} g/mol per chain; {nu} mol of repeat units",
  "q2":"A polythene chain has a molar mass of {Mp} g/mol. Each ethene unit (C₂H₄) is 28 g/mol. How many units are in the chain?",
  "s2a":"units = molar mass of the chain ÷ molar mass of one unit",
  "a2":"{k} units",
  "q3":"A {m} g PET bottle is made of repeat units of 192 g/mol. How many moles of repeat units does it contain?",
  "q4":"When nylon is made, {k} mol of links form. Each link gives off one water molecule (H₂O, 18 g/mol). What mass of water is given off?",
  "s4a":"one water per link: {k} mol of water",
  "c.show":"showing {b} of {n} units","c.sbridge":"sulfur bridges","c.Mp":"M = {n} × {Mu} = {Mp} g/mol","c.nu":"{m} g → {nu} mol of units","c.N":"chains: {N}","c.L":"stretched: {L}"
 },
 es:{
  "sw.i.bottle":"Una botella de agua de {m} g (gramos) está hecha de un plástico llamado PET.","sw.i.rope":"Una cuerda de {m} g (gramos) está hecha de nailon.","sw.i.tyre":"Un neumático tiene {m} g (gramos) de caucho.","sw.i.jug":"Una garrafa de leche de {m} g (gramos) está hecha de polietileno.","sw.i.bag":"Una bolsa de la compra de {m} g (gramos) está hecha de polietileno.","sw.idea":"Un <b>polímero</b> es una cadena muy larga de piezas pequeñas unidas una tras otra, como las cuentas de un collar.","sw.chain":"Aquí cada cadena tiene {n} cuentas. Una cuenta tiene una masa de {Mu} (en unidades de químicos, g/mol), así que una cadena tiene {n} × {Mu} = <b>{Mp}</b>.","sw.lenUm":"Estirada, una cadena mediría unos <b>{Ls}</b> (µm: una millonésima de metro), aún demasiado fina para verla. La pieza ({it}) tiene unas {N} cadenas: un número enorme.","sw.lenNm":"Estirada, una cadena mediría unos <b>{Ls}</b> (nm: una milmillonésima de metro), aún demasiado fina para verla. La pieza ({it}) tiene unas {N} cadenas: un número enorme.","sw.f.bottle":"Los seres vivos diminutos del suelo no pueden cortar estas cadenas largas, así que una botella puede durar cientos de años. Recíclala: busca el código ① PET.","sw.f.rope":"En una cuerda de nailon las cadenas se alinean y se agarran entre sí, así que incluso una cuerda fina es muy fuerte.","sw.f.tyre":"Unos puentes de azufre atan las cadenas del caucho entre sí, así que el neumático puede estirarse y luego volver a su forma.","sw.f.jug":"Las cadenas largas y enredadas hacen la garrafa ligera y resistente. Recíclala: busca el código ② HDPE.","sw.f.bag":"Una bolsa se usa unos minutos pero puede durar cientos de años, porque pocos seres vivos pueden cortar sus cadenas: reduce, reutiliza, recicla.","sw.try":"Pruébalo: sube \"unidades por cadena\" y mira cómo cada cadena se hace más pesada y más larga.",
  "name":"Polímeros y plásticos","short":"–[ C₂H₄ ]ₙ–",
  "fsub":"un polímero es una cadena muy larga de pequeñas unidades repetidas (monómeros) unidas; n unidades de masa molar M forman una cadena de masa molar n × M",
  "idea":"Miles de moléculas pequeñas se unen una tras otra como cuentas de un collar. En los polímeros de adición (polietileno, caucho) se abre un enlace C=C y no se libera nada; en los de condensación (PET, nailon) cada enlace nuevo libera una molécula pequeña, casi siempre agua. Las cadenas largas y enredadas hacen que los plásticos sean fuertes, ligeros y tarden en degradarse.",
  "p.n":"unidades por cadena (n)","p.m":"masa del objeto",
  "ex.bottle":"🧴 Botella de plástico PET","ex.rope":"🪢 Cuerda de nailon","ex.tyre":"🛞 Neumático de caucho","ex.jug":"♻️ Códigos de reciclaje: garrafa de leche de polietileno",
  "bottle.it":"botella","rope.it":"cuerda","tyre.it":"caucho del neumático","jug.it":"garrafa",
  "bottle.mo":"PET","rope.mo":"nailon 6,6","tyre.mo":"isopreno","jug.mo":"eteno",
  "code.bottle":"① PET","code.jug":"② PEAD","code.rope":"⑦ otros","c.nocode":"sin código de resina",
  "ty.add":"polímero de adición","ty.cond":"polímero de condensación",
  "v.unit":"unidad repetida","v.n":"unidades por cadena","v.Mp":"masa molar de una cadena","v.nu":"unidades en la {it}","v.N":"número de cadenas","v.L":"una cadena estirada","v.type":"tipo","v.code":"código de reciclaje",
  "u.gmol":"{M} g por mol","u.mol":"{n} moles",
  "t1":"{n} unidades de {mo} se unen en una cadena: M = {n} × {Mu} = {Mp} g/mol.",
  "t2":"La {it} de {m} g tiene {nu} mol de unidades en unas {N} cadenas; cada una mediría unos {L} estirada.",
  "t3.bottle":"Pregunta: ¿por qué una botella PET no se pudre en la tierra? (Los microbios no tienen enzimas que corten sus cadenas largas, y puede durar cientos de años.)",
  "t3.rope":"Pregunta: cada enlace del nailon libera una molécula de agua. ¿Cuántos enlaces hay en una cadena de {n} unidades? (Unos {k}: dos enlaces por unidad.)",
  "t3.tyre":"Pregunta: ¿por qué se calienta el caucho con azufre (vulcanizado)? (Los puentes de azufre unen cadenas vecinas: el caucho es más duro y recupera su forma.)",
  "t3.jug":"Pregunta: ¿cuántos átomos de carbono hay en una cadena de {n} unidades de eteno? ({c}: dos por unidad.)",
  "ex.bag":"🛍️ Bolsa de plástico: del petróleo a la tienda","bag.it":"bolsa","bag.mo":"eteno","code.bag":"④ PEBD","t3.bag":"Pregunta: una bolsa de cadenas de {n} unidades se hace en segundos y se usa minutos. ¿Por qué dura cientos de años en un vertedero? (Pocos microbios pueden romper cadenas C–C.)","t4.bag":"El polietileno de baja densidad (PEBD, código ④) tiene muchas ramas laterales, así que sus cadenas se acomodan sueltas: es blando, fino y elástico, ideal para películas y bolsas.","t5":"Del recurso natural al producto: petróleo o gas natural (recursos naturales) → refinería → nafta → el craqueo da eteno → polimerización → polietileno → bolsas, garrafas, tubos. Las plantas también son fuente (látex, algodón, etanol de caña). Los materiales sintéticos abarataron y dieron seguridad a la vida (cinturones, tubos médicos), pero también crearon residuos plásticos: reducir, reutilizar, reciclar.","t6.bottle":"Estructura → función: las cadenas de PET tienen anillos bencénicos planos que las hacen rígidas y se acomodan apretadas: la botella es fuerte, transparente y retiene el gas (CO₂).","t6.rope":"Estructura → función: al estirar el nailon en fibra sus cadenas se alinean, y los puentes de hidrógeno entre grupos N–H y C=O unen cadenas vecinas: una cuerda delgada resulta muy resistente.","t6.tyre":"Estructura → función: la vulcanización añade puentes de azufre entre las cadenas del caucho. Las cadenas se estiran pero los puentes las devuelven: el neumático es elástico y resistente; con demasiados puentes se vuelve ebonita dura.","t6.jug":"Estructura → función: las cadenas de PEAD son largas y rectas, con pocas ramas, y se acomodan muy juntas: la garrafa es rígida y fuerte. El PEBD ramificado se acomoda suelto y da bolsas blandas.","t6.bag":"Estructura → función: las ramas del PEBD mantienen las cadenas separadas: la película es blanda y elástica, pero más débil y se funde a menor temperatura que el PEAD.","q5":"Cerca del {y}% de la nafta que entra a un craqueador se convierte en eteno. ¿Cuánta nafta se necesita para {N} bolsas de {m} g cada una? (Polimerización por adición: todo el eteno queda en el polímero.)","s5a":"masa de eteno = masa de polietileno","a5":"{E} kg de eteno a partir de unos {F} kg de nafta",
  "t4.bottle":"El PET es un polímero de condensación con código ①. Las botellas limpias se reciclan en fibra para ropa y en botellas nuevas.",
  "t4.rope":"El nailon 6,6 es un polímero de condensación para cuerdas, redes de pesca y cinturones de seguridad. No tiene código propio y se marca ⑦ (otros).",
  "t4.tyre":"El caucho natural (poliisopreno) viene del látex del árbol del caucho. Los neumáticos no tienen código de resina; los viejos se trituran para pistas y alfombrillas.",
  "t4.jug":"El polietileno (PEAD, código ②) es de adición: el enlace C=C se abre y las unidades se suman sin liberar nada. Garrafas y cubetas se reciclan en tubos y cajas.",
  "q1":"En la pizarra: una cadena de la {it} tiene {n} unidades de {F} (M = {Mu} g/mol). Halla la masa molar de una cadena y los moles de unidades en {m} g.",
  "a1":"{Mp} g/mol por cadena; {nu} mol de unidades",
  "q2":"Una cadena de polietileno tiene una masa molar de {Mp} g/mol. Cada unidad de eteno (C₂H₄) es de 28 g/mol. ¿Cuántas unidades tiene?",
  "s2a":"unidades = masa molar de la cadena ÷ masa molar de una unidad",
  "a2":"{k} unidades",
  "q3":"Una botella PET de {m} g está hecha de unidades de 192 g/mol. ¿Cuántos moles de unidades contiene?",
  "q4":"Al fabricar nailon se forman {k} mol de enlaces. Cada enlace libera una molécula de agua (H₂O, 18 g/mol). ¿Qué masa de agua se libera?",
  "s4a":"un agua por enlace: {k} mol de agua",
  "c.show":"se ven {b} de {n} unidades","c.sbridge":"puentes de azufre","c.Mp":"M = {n} × {Mu} = {Mp} g/mol","c.nu":"{m} g → {nu} mol de unidades","c.N":"cadenas: {N}","c.L":"estirada: {L}"
 },
 hi:{
  "sw.i.bottle":"{m} g (ग्राम) की पानी की बोतल पीईटी नाम के प्लास्टिक से बनी है।","sw.i.rope":"{m} g (ग्राम) की रस्सी नायलॉन से बनी है।","sw.i.tyre":"एक टायर में {m} g (ग्राम) रबर है।","sw.i.jug":"{m} g (ग्राम) का दूध का डिब्बा पॉलीथीन से बना है।","sw.i.bag":"{m} g (ग्राम) का खरीदारी का थैला पॉलीथीन से बना है।","sw.idea":"<b>बहुलक</b> छोटे-छोटे टुकड़ों की एक बहुत लंबी शृंखला है जो एक के बाद एक जुड़े होते हैं, जैसे माला में मोती।","sw.chain":"यहाँ हर शृंखला में {n} मोती हैं। एक मोती का द्रव्यमान {Mu} है (रसायनज्ञों की इकाई g/mol में), इसलिए एक शृंखला का द्रव्यमान {n} × {Mu} = <b>{Mp}</b> है।","sw.lenUm":"खींचकर सीधा करें तो एक शृंखला लगभग <b>{Ls}</b> लंबी होगी (µm: मीटर का दस लाखवाँ भाग), फिर भी देखने के लिए बहुत पतली। {it} में लगभग {N} शृंखलाएँ हैं: बहुत बड़ी संख्या।","sw.lenNm":"खींचकर सीधा करें तो एक शृंखला लगभग <b>{Ls}</b> लंबी होगी (nm: मीटर का अरबवाँ भाग), फिर भी देखने के लिए बहुत पतली। {it} में लगभग {N} शृंखलाएँ हैं: बहुत बड़ी संख्या।","sw.f.bottle":"मिट्टी के नन्हे जीव इन लंबी शृंखलाओं को काट नहीं सकते, इसलिए बोतल सैकड़ों साल टिक सकती है। इसे रीसायकल कीजिए: कोड ① PET देखिए।","sw.f.rope":"नायलॉन की रस्सी में शृंखलाएँ एक पंक्ति में लगकर एक-दूसरे को पकड़ती हैं, इसलिए पतली रस्सी भी बहुत मज़बूत होती है।","sw.f.tyre":"गंधक के पुल रबर की शृंखलाओं को आपस में बाँधते हैं, इसलिए टायर खिंचकर फिर वापस अपने आकार में आ जाता है।","sw.f.jug":"लंबी उलझी शृंखलाएँ डिब्बे को हल्का और मज़बूत बनाती हैं। इसे रीसायकल कीजिए: कोड ② HDPE देखिए।","sw.f.bag":"थैला कुछ मिनट इस्तेमाल होता है पर सैकड़ों साल टिक सकता है, क्योंकि बहुत कम जीव इसकी शृंखलाएँ काट पाते हैं: कम इस्तेमाल करें, दोबारा इस्तेमाल करें, रीसायकल करें।","sw.try":"करके देखिए: \"प्रति शृंखला इकाइयाँ\" बढ़ाइए और हर शृंखला को भारी और लंबी होते देखिए।",
  "name":"बहुलक और प्लास्टिक","short":"–[ C₂H₄ ]ₙ–",
  "fsub":"बहुलक छोटी दोहराई जाने वाली इकाइयों (एकलकों) से बनी बहुत लंबी शृंखला है; मोलर द्रव्यमान M की n इकाइयाँ मिलकर n × M मोलर द्रव्यमान की शृंखला बनाती हैं",
  "idea":"हज़ारों छोटे अणु माला के मोतियों की तरह एक के बाद एक जुड़ते हैं। योगज बहुलकों (पॉलीथीन, रबर) में C=C आबंध खुलता है और कुछ नहीं निकलता; संघनन बहुलकों (पीईटी, नायलॉन) में हर नई कड़ी पर एक छोटा अणु, प्रायः पानी, निकलता है। लंबी उलझी शृंखलाएँ प्लास्टिक को मज़बूत, हल्का और देर से सड़ने वाला बनाती हैं।",
  "p.n":"प्रति शृंखला इकाइयाँ (n)","p.m":"वस्तु का द्रव्यमान",
  "ex.bottle":"🧴 पीईटी प्लास्टिक की बोतल","ex.rope":"🪢 नायलॉन की रस्सी","ex.tyre":"🛞 रबर का टायर","ex.jug":"♻️ पुनर्चक्रण कोड: पॉलीथीन का दूध का डिब्बा",
  "bottle.it":"बोतल","rope.it":"रस्सी","tyre.it":"टायर का रबर","jug.it":"डिब्बा",
  "bottle.mo":"पीईटी","rope.mo":"नायलॉन-6,6","tyre.mo":"आइसोप्रीन","jug.mo":"एथीन",
  "code.bottle":"① पीईटी","code.jug":"② एचडीपीई","code.rope":"⑦ अन्य","c.nocode":"कोई रेज़िन कोड नहीं",
  "ty.add":"योगज बहुलक","ty.cond":"संघनन बहुलक",
  "v.unit":"दोहराई इकाई","v.n":"प्रति शृंखला इकाइयाँ","v.Mp":"एक शृंखला का मोलर द्रव्यमान","v.nu":"{it} में इकाइयाँ","v.N":"शृंखलाओं की संख्या","v.L":"एक शृंखला फैलाने पर","v.type":"प्रकार","v.code":"पुनर्चक्रण कोड",
  "u.gmol":"{M} ग्राम/मोल","u.mol":"{n} मोल",
  "t1":"{mo} की {n} इकाइयाँ जुड़कर एक शृंखला बनाती हैं: M = {n} × {Mu} = {Mp} ग्राम/मोल।",
  "t2":"{m} ग्राम की {it} में {nu} मोल इकाइयाँ लगभग {N} शृंखलाओं में हैं; फैलाने पर हर शृंखला लगभग {L} लंबी।",
  "t3.bottle":"पूछें: पीईटी बोतल मिट्टी में क्यों नहीं सड़ती? (सूक्ष्मजीवों के पास इसकी लंबी शृंखला काटने वाले एंज़ाइम नहीं हैं, इसलिए यह सैकड़ों साल टिक सकती है।)",
  "t3.rope":"पूछें: नायलॉन की हर कड़ी पर पानी का एक अणु निकलता है। {n} इकाइयों की एक शृंखला में कितनी कड़ियाँ हैं? (लगभग {k}: प्रति इकाई दो कड़ियाँ।)",
  "t3.tyre":"पूछें: टायर के रबर को गंधक के साथ क्यों गरम करते हैं (वल्कनीकरण)? (गंधक के सेतु पास की शृंखलाओं को जोड़ते हैं, इसलिए रबर मज़बूत होता है और वापस आकार में आता है।)",
  "t3.jug":"पूछें: एथीन की {n} इकाइयों की एक शृंखला में कितने कार्बन परमाणु हैं? ({c}: प्रति इकाई दो।)",
  "ex.bag":"🛍️ प्लास्टिक की थैली: कच्चे तेल से दुकान तक","bag.it":"थैली","bag.mo":"एथीन","code.bag":"④ निम्न घनत्व पॉलीथीन","t3.bag":"पूछिए: {n} इकाई वाली शृंखलाओं की एक थैली कुछ सेकंड में बनती है और कुछ मिनट काम आती है। फिर भी कूड़े के ढेर में सैकड़ों वर्ष क्यों रहती है? (बहुत कम सूक्ष्मजीव C–C शृंखला तोड़ पाते हैं।)","t4.bag":"निम्न घनत्व पॉलीथीन (कोड ④) में बहुत-सी शाखाएँ होती हैं, इसलिए शृंखलाएँ ढीली जमती हैं: यह नरम, पतली और खिंचने वाली होती है, पन्नी और थैलियों के लिए ठीक।","t5":"प्राकृतिक संसाधन से उत्पाद तक: कच्चा तेल या प्राकृतिक गैस (प्राकृतिक संसाधन) → रिफ़ाइनरी → नैफ़्था → भंजन से एथीन → बहुलकीकरण → पॉलीथीन → थैलियाँ, डिब्बे, पाइप। पौधे भी स्रोत हैं (रबर का दूध, कपास, गन्ने से एथेनॉल)। संश्लिष्ट पदार्थों ने जीवन सस्ता और सुरक्षित बनाया (सीट बेल्ट, चिकित्सा नलियाँ), पर प्लास्टिक कचरा भी बढ़ाया: कम उपयोग, पुनः उपयोग, पुनर्चक्रण।","t6.bottle":"संरचना → कार्य: पीईटी शृंखलाओं में चपटे बेंज़ीन वलय होते हैं जो उन्हें कड़ा बनाते और पास-पास जमाते हैं, इसलिए बोतल मज़बूत, पारदर्शी होती है और गैस (CO₂) अंदर रखती है।","t6.rope":"संरचना → कार्य: नायलॉन को रेशे में खींचने पर शृंखलाएँ एक सीध में आ जाती हैं, और N–H तथा C=O समूहों के बीच हाइड्रोजन आबंध पड़ोसी शृंखलाओं को बाँधते हैं, इसलिए पतली रस्सी भी बहुत मज़बूत होती है।","t6.tyre":"संरचना → कार्य: वल्कनीकरण रबर की शृंखलाओं के बीच सल्फ़र के पुल जोड़ता है। शृंखलाएँ खिंचती हैं पर पुल उन्हें वापस खींचते हैं, इसलिए टायर प्रत्यास्थ और मज़बूत होता है; बहुत अधिक पुल हों तो यह कठोर एबोनाइट बन जाता है।","t6.jug":"संरचना → कार्य: उच्च घनत्व पॉलीथीन की शृंखलाएँ लंबी, सीधी और कम शाखाओं वाली होती हैं, इसलिए पास-पास जमती हैं: डिब्बा कड़ा और मज़बूत होता है। शाखाओं वाली पॉलीथीन ढीली जमती है और नरम थैलियाँ बनाती है।","t6.bag":"संरचना → कार्य: शाखाएँ शृंखलाओं को दूर रखती हैं, इसलिए पन्नी नरम और खिंचने वाली होती है, पर कमज़ोर होती है और उच्च घनत्व पॉलीथीन से कम ताप पर पिघलती है।","q5":"भंजक में डाले गए नैफ़्था का लगभग {y}% एथीन बनता है। {m} ग्राम वाली {N} थैलियों के लिए कितना नैफ़्था चाहिए? (योगज बहुलकीकरण: सारा एथीन बहुलक में चला जाता है।)","s5a":"एथीन का द्रव्यमान = पॉलीथीन का द्रव्यमान","a5":"{E} kg एथीन, लगभग {F} kg नैफ़्था से",
  "t4.bottle":"पीईटी कोड ① वाला संघनन बहुलक है। साफ़ बोतलें कपड़ों के रेशे और नई बोतलें बनाने में पुनर्चक्रित होती हैं।",
  "t4.rope":"नायलॉन-6,6 संघनन बहुलक है; इससे रस्सी, मछली के जाल और सीट बेल्ट बनते हैं। इसका अपना कोड नहीं, इसलिए इस पर ⑦ (अन्य) लिखा जाता है।",
  "t4.tyre":"प्राकृतिक रबर (पॉलीआइसोप्रीन) रबर के पेड़ के दूध (लैटेक्स) से आता है। टायरों पर रेज़िन कोड नहीं होता; पुराने टायर पीसकर ट्रैक और चटाई बनाई जाती हैं।",
  "t4.jug":"पॉलीथीन (एचडीपीई, कोड ②) योगज बहुलक है: C=C आबंध खुलता है और इकाइयाँ बिना कुछ छोड़े जुड़ती हैं। डिब्बे और बाल्टियाँ पाइप और क्रेट में पुनर्चक्रित होते हैं।",
  "q1":"बोर्ड पर: {it} की एक शृंखला में {F} की {n} इकाइयाँ हैं (M = {Mu} ग्राम/मोल)। एक शृंखला का मोलर द्रव्यमान और {m} ग्राम में इकाइयों के मोल ज्ञात करें।",
  "a1":"प्रति शृंखला {Mp} ग्राम/मोल; इकाइयों के {nu} मोल",
  "q2":"पॉलीथीन की एक शृंखला का मोलर द्रव्यमान {Mp} ग्राम/मोल है। हर एथीन इकाई (C₂H₄) 28 ग्राम/मोल की है। शृंखला में कितनी इकाइयाँ हैं?",
  "s2a":"इकाइयाँ = शृंखला का मोलर द्रव्यमान ÷ एक इकाई का मोलर द्रव्यमान",
  "a2":"{k} इकाइयाँ",
  "q3":"{m} ग्राम की पीईटी बोतल 192 ग्राम/मोल की इकाइयों से बनी है। इसमें इकाइयों के कितने मोल हैं?",
  "q4":"नायलॉन बनाते समय {k} मोल कड़ियाँ बनती हैं। हर कड़ी पर पानी का एक अणु (H₂O, 18 ग्राम/मोल) निकलता है। कितना पानी निकलता है?",
  "s4a":"हर कड़ी पर एक पानी: पानी के {k} मोल",
  "c.show":"{n} में से {b} इकाइयाँ दिखाई गईं","c.sbridge":"गंधक सेतु","c.Mp":"M = {n} × {Mu} = {Mp} ग्राम/मोल","c.nu":"{m} ग्राम → इकाइयों के {nu} मोल","c.N":"शृंखलाएँ: {N}","c.L":"फैलाने पर: {L}"
 },
 te:{
  "sw.i.bottle":"{m} g (గ్రాములు) నీటి సీసా పీఈటీ అనే ప్లాస్టిక్‌తో తయారైంది.","sw.i.rope":"{m} g (గ్రాములు) తాడు నైలాన్‌తో తయారైంది.","sw.i.tyre":"ఒక టైరులో {m} g (గ్రాములు) రబ్బరు ఉంది.","sw.i.jug":"{m} g (గ్రాములు) పాల డబ్బా పాలిథీన్‌తో తయారైంది.","sw.i.bag":"{m} g (గ్రాములు) షాపింగ్ సంచి పాలిథీన్‌తో తయారైంది.","sw.idea":"<b>పాలిమర్</b> అంటే చిన్న ముక్కలు ఒకదాని తర్వాత ఒకటి కలిసిన చాలా పొడవైన గొలుసు, దండలో పూసల్లా.","sw.chain":"ఇక్కడ ప్రతి గొలుసులో {n} పూసలు ఉన్నాయి. ఒక పూస ద్రవ్యరాశి {Mu} (రసాయన శాస్త్రవేత్తల ప్రమాణం g/mol లో), కాబట్టి ఒక గొలుసు ద్రవ్యరాశి {n} × {Mu} = <b>{Mp}</b>.","sw.lenUm":"సాగదీస్తే ఒక గొలుసు సుమారు <b>{Ls}</b> పొడవు ఉంటుంది (µm: మీటరులో పది లక్షల వంతు), అయినా చూడలేనంత సన్నగా. {it} లో సుమారు {N} గొలుసులు ఉన్నాయి: చాలా పెద్ద సంఖ్య.","sw.lenNm":"సాగదీస్తే ఒక గొలుసు సుమారు <b>{Ls}</b> పొడవు ఉంటుంది (nm: మీటరులో వంద కోట్ల వంతు), అయినా చూడలేనంత సన్నగా. {it} లో సుమారు {N} గొలుసులు ఉన్నాయి: చాలా పెద్ద సంఖ్య.","sw.f.bottle":"మట్టిలోని సూక్ష్మజీవులు ఈ పొడవైన గొలుసులను కత్తిరించలేవు, కాబట్టి సీసా వందల ఏళ్లు ఉండగలదు. దాన్ని రీసైకిల్ చేయండి: కోడ్ ① PET చూడండి.","sw.f.rope":"నైలాన్ తాడులో గొలుసులు వరుసగా పేర్చుకుని ఒకదాన్నొకటి పట్టుకుంటాయి, కాబట్టి సన్నని తాడు కూడా చాలా బలంగా ఉంటుంది.","sw.f.tyre":"గంధకపు వంతెనలు రబ్బరు గొలుసులను ఒకదానితో ఒకటి కట్టేస్తాయి, కాబట్టి టైరు సాగి మళ్లీ తిరిగి తన ఆకారానికి వస్తుంది.","sw.f.jug":"పొడవైన చిక్కుబడిన గొలుసులు డబ్బాను తేలికగా, గట్టిగా చేస్తాయి. దాన్ని రీసైకిల్ చేయండి: కోడ్ ② HDPE చూడండి.","sw.f.bag":"సంచిని కొన్ని నిమిషాలే వాడతాం కానీ అది వందల ఏళ్లు ఉండగలదు, ఎందుకంటే దాని గొలుసులను కత్తిరించగల జీవులు చాలా తక్కువ: తగ్గించండి, మళ్లీ వాడండి, రీసైకిల్ చేయండి.","sw.try":"ప్రయత్నించండి: \"గొలుసుకు యూనిట్లు\" పెంచి ప్రతి గొలుసు బరువుగా, పొడవుగా మారడం చూడండి.",
  "name":"పాలిమర్లు, ప్లాస్టిక్‌లు","short":"–[ C₂H₄ ]ₙ–",
  "fsub":"పాలిమర్ అంటే చిన్న పునరావృత యూనిట్లు (మోనోమర్లు) కలిసి ఏర్పడిన చాలా పొడవైన గొలుసు; మోలార్ ద్రవ్యరాశి M గల n యూనిట్లు n × M మోలార్ ద్రవ్యరాశి గల గొలుసు అవుతాయి",
  "idea":"వేల చిన్న అణువులు దండలో పూసల్లా ఒకదాని తర్వాత ఒకటి కలుస్తాయి. సంకలన పాలిమర్లలో (పాలిథీన్, రబ్బరు) C=C బంధం తెరుచుకుంటుంది, ఏమీ విడుదల కాదు; సంఘనన పాలిమర్లలో (పీఈటీ, నైలాన్) ప్రతి కొత్త లింకుకు ఒక చిన్న అణువు, సాధారణంగా నీరు, విడుదలవుతుంది. పొడవైన చిక్కుబడిన గొలుసుల వల్ల ప్లాస్టిక్ గట్టిగా, తేలికగా ఉండి ఆలస్యంగా కుళ్లుతుంది.",
  "p.n":"గొలుసుకు యూనిట్లు (n)","p.m":"వస్తువు ద్రవ్యరాశి",
  "ex.bottle":"🧴 పీఈటీ ప్లాస్టిక్ సీసా","ex.rope":"🪢 నైలాన్ తాడు","ex.tyre":"🛞 రబ్బరు టైరు","ex.jug":"♻️ రీసైక్లింగ్ కోడ్‌లు: పాలిథీన్ పాల డబ్బా",
  "bottle.it":"సీసా","rope.it":"తాడు","tyre.it":"టైరు రబ్బరు","jug.it":"డబ్బా",
  "bottle.mo":"పీఈటీ","rope.mo":"నైలాన్-6,6","tyre.mo":"ఐసోప్రీన్","jug.mo":"ఈథీన్",
  "code.bottle":"① పీఈటీ","code.jug":"② హెచ్‌డీపీఈ","code.rope":"⑦ ఇతరాలు","c.nocode":"రెసిన్ కోడ్ లేదు",
  "ty.add":"సంకలన పాలిమర్","ty.cond":"సంఘనన పాలిమర్",
  "v.unit":"పునరావృత యూనిట్","v.n":"గొలుసుకు యూనిట్లు","v.Mp":"ఒక గొలుసు మోలార్ ద్రవ్యరాశి","v.nu":"{it} లో యూనిట్లు","v.N":"గొలుసుల సంఖ్య","v.L":"ఒక గొలుసు సాగదీస్తే","v.type":"రకం","v.code":"రీసైక్లింగ్ కోడ్",
  "u.gmol":"{M} గ్రా/మోల్","u.mol":"{n} మోల్",
  "t1":"{mo} యొక్క {n} యూనిట్లు కలిసి ఒక గొలుసు: M = {n} × {Mu} = {Mp} గ్రా/మోల్.",
  "t2":"{m} గ్రా {it} లో {nu} మోల్ యూనిట్లు సుమారు {N} గొలుసుల్లో ఉన్నాయి; సాగదీస్తే ఒక్కో గొలుసు సుమారు {L}.",
  "t3.bottle":"అడగండి: పీఈటీ సీసా మట్టిలో ఎందుకు కుళ్లదు? (దాని పొడవైన గొలుసులను కోసే ఎంజైమ్‌లు సూక్ష్మజీవులకు లేవు, కాబట్టి వందల ఏళ్లు ఉండగలదు.)",
  "t3.rope":"అడగండి: నైలాన్‌లో ప్రతి లింకుకు ఒక నీటి అణువు విడుదలవుతుంది. {n} యూనిట్ల గొలుసులో ఎన్ని లింకులు? (సుమారు {k}: యూనిట్‌కు రెండు లింకులు.)",
  "t3.tyre":"అడగండి: టైరు రబ్బరును గంధకంతో ఎందుకు వేడి చేస్తారు (వల్కనీకరణం)? (గంధకపు వంతెనలు పక్క గొలుసులను కలుపుతాయి; రబ్బరు గట్టిపడి మళ్లీ ఆకారానికి వస్తుంది.)",
  "t3.jug":"అడగండి: {n} ఈథీన్ యూనిట్ల గొలుసులో ఎన్ని కార్బన్ పరమాణువులు? ({c}: యూనిట్‌కు రెండు.)",
  "ex.bag":"🛍️ ప్లాస్టిక్ సంచి: ముడి చమురు నుండి దుకాణం వరకు","bag.it":"సంచి","bag.mo":"ఈథీన్","code.bag":"④ తక్కువ సాంద్రత పాలిథీన్","t3.bag":"అడగండి: {n} యూనిట్ల గొలుసుల సంచి కొన్ని సెకన్లలో తయారై కొన్ని నిమిషాలే వాడతారు. అయినా చెత్త కుప్పలో వందల ఏళ్లు ఎందుకు ఉంటుంది? (చాలా తక్కువ సూక్ష్మజీవులే C–C గొలుసులను తెంచగలవు.)","t4.bag":"తక్కువ సాంద్రత పాలిథీన్ (కోడ్ ④) లో చాలా పక్క కొమ్మలు ఉంటాయి, అందుకే గొలుసులు వదులుగా అమరుతాయి: ఇది మెత్తగా, పలుచగా, సాగేదిగా ఉండి పొరలకు, సంచులకు సరిపోతుంది.","t5":"సహజ వనరు నుండి ఉత్పత్తి వరకు: ముడి చమురు లేదా సహజ వాయువు (సహజ వనరులు) → శుద్ధి కర్మాగారం → నాఫ్తా → విచ్ఛేదనంతో ఈథీన్ → పాలిమరీకరణం → పాలిథీన్ → సంచులు, డబ్బాలు, పైపులు. మొక్కలు కూడా మూలాలు (రబ్బరు పాలు, పత్తి, చెరకు నుండి ఇథనాల్). కృత్రిమ పదార్థాలు జీవితాన్ని చౌకగా, సురక్షితంగా చేశాయి (సీటు బెల్టులు, వైద్య గొట్టాలు), కానీ ప్లాస్టిక్ వ్యర్థాలనూ పెంచాయి: తగ్గించు, మళ్లీ వాడు, పునఃచక్రీయం చేయి.","t6.bottle":"నిర్మాణం → పని: పీఈటీ గొలుసుల్లో చదునైన బెంజీన్ వలయాలు ఉండి వాటిని గట్టిగా చేసి దగ్గరగా అమరుస్తాయి, అందుకే సీసా బలంగా, పారదర్శకంగా ఉండి వాయువును (CO₂) లోపల ఉంచుతుంది.","t6.rope":"నిర్మాణం → పని: నైలాన్‌ను దారంగా లాగితే గొలుసులు ఒకే వరుసలో అమరుతాయి, N–H, C=O సమూహాల మధ్య హైడ్రోజన్ బంధాలు పక్క గొలుసులను కలుపుతాయి, అందుకే సన్నని తాడు కూడా చాలా బలంగా ఉంటుంది.","t6.tyre":"నిర్మాణం → పని: వల్కనీకరణం రబ్బరు గొలుసుల మధ్య గంధకపు వంతెనలు కలుపుతుంది. గొలుసులు సాగుతాయి కానీ వంతెనలు వాటిని వెనక్కి లాగుతాయి, అందుకే టైరు స్థితిస్థాపకంగా, దృఢంగా ఉంటుంది; వంతెనలు మరీ ఎక్కువైతే అది గట్టి ఎబొనైట్ అవుతుంది.","t6.jug":"నిర్మాణం → పని: అధిక సాంద్రత పాలిథీన్ గొలుసులు పొడవుగా, నిటారుగా, తక్కువ కొమ్మలతో ఉంటాయి, అందుకే దగ్గరగా అమరుతాయి: డబ్బా గట్టిగా, బలంగా ఉంటుంది. కొమ్మల పాలిథీన్ వదులుగా అమరి మెత్తని సంచులు అవుతుంది.","t6.bag":"నిర్మాణం → పని: కొమ్మలు గొలుసులను దూరంగా ఉంచుతాయి, అందుకే పొర మెత్తగా, సాగేదిగా ఉంటుంది, కానీ బలహీనంగా ఉండి అధిక సాంద్రత పాలిథీన్ కంటే తక్కువ ఉష్ణోగ్రతకే కరుగుతుంది.","q5":"విచ్ఛేదన యంత్రంలో వేసిన నాఫ్తాలో సుమారు {y}% ఈథీన్ అవుతుంది. ఒక్కోటి {m} గ్రాముల {N} సంచులకు ఎంత నాఫ్తా కావాలి? (సంకలన పాలిమరీకరణం: ఈథీన్ అంతా పాలిమర్‌లోకి వెళ్తుంది.)","s5a":"ఈథీన్ ద్రవ్యరాశి = పాలిథీన్ ద్రవ్యరాశి","a5":"{E} kg ఈథీన్, సుమారు {F} kg నాఫ్తా నుండి",
  "t4.bottle":"పీఈటీ కోడ్ ① గల సంఘనన పాలిమర్. శుభ్రమైన సీసాలు దుస్తుల దారాలుగా, కొత్త సీసాలుగా రీసైకిల్ అవుతాయి.",
  "t4.rope":"నైలాన్-6,6 సంఘనన పాలిమర్; తాళ్లు, చేపల వలలు, సీటు బెల్టులు చేస్తారు. దానికి సొంత కోడ్ లేదు, అందుకే ⑦ (ఇతరాలు) గుర్తు వేస్తారు.",
  "t4.tyre":"సహజ రబ్బరు (పాలిఐసోప్రీన్) రబ్బరు చెట్టు పాలు (లేటెక్స్) నుంచి వస్తుంది. టైర్లకు రెసిన్ కోడ్ ఉండదు; పాత టైర్లను ముక్కలు చేసి ట్రాక్‌లు, చాపలు చేస్తారు.",
  "t4.jug":"పాలిథీన్ (హెచ్‌డీపీఈ, కోడ్ ②) సంకలన పాలిమర్: C=C బంధం తెరుచుకుని యూనిట్లు ఏమీ విడుదల చేయకుండా కలుస్తాయి. డబ్బాలు, బకెట్లు పైపులుగా, క్రేట్లుగా రీసైకిల్ అవుతాయి.",
  "q1":"బోర్డుపై: {it} గొలుసులో {F} యొక్క {n} యూనిట్లు ఉన్నాయి (M = {Mu} గ్రా/మోల్). ఒక గొలుసు మోలార్ ద్రవ్యరాశి, {m} గ్రాములో యూనిట్ల మోల్‌లు కనుగొనండి.",
  "a1":"గొలుసుకు {Mp} గ్రా/మోల్; యూనిట్లు {nu} మోల్",
  "q2":"ఒక పాలిథీన్ గొలుసు మోలార్ ద్రవ్యరాశి {Mp} గ్రా/మోల్. ఒక్కో ఈథీన్ యూనిట్ (C₂H₄) 28 గ్రా/మోల్. గొలుసులో ఎన్ని యూనిట్లు?",
  "s2a":"యూనిట్లు = గొలుసు మోలార్ ద్రవ్యరాశి ÷ ఒక యూనిట్ మోలార్ ద్రవ్యరాశి",
  "a2":"{k} యూనిట్లు",
  "q3":"{m} గ్రా పీఈటీ సీసా 192 గ్రా/మోల్ యూనిట్లతో తయారైంది. దానిలో ఎన్ని మోల్ యూనిట్లు ఉన్నాయి?",
  "q4":"నైలాన్ తయారీలో {k} మోల్ లింకులు ఏర్పడతాయి. ప్రతి లింకుకు ఒక నీటి అణువు (H₂O, 18 గ్రా/మోల్) విడుదలవుతుంది. ఎంత ద్రవ్యరాశి నీరు విడుదలవుతుంది?",
  "s4a":"లింకుకు ఒక నీరు: {k} మోల్ నీరు",
  "c.show":"{n} లో {b} యూనిట్లు చూపించాం","c.sbridge":"గంధకపు వంతెనలు","c.Mp":"M = {n} × {Mu} = {Mp} గ్రా/మోల్","c.nu":"{m} గ్రా → {nu} మోల్ యూనిట్లు","c.N":"గొలుసులు: {N}","c.L":"సాగదీస్తే: {L}"
 },
 ta:{
  "sw.i.bottle":"{m} g (கிராம்) நீர்ப் பாட்டில் பிஈடி என்ற பிளாஸ்டிக்கால் ஆனது.","sw.i.rope":"{m} g (கிராம்) கயிறு நைலானால் ஆனது.","sw.i.tyre":"ஒரு டயரில் {m} g (கிராம்) ரப்பர் உள்ளது.","sw.i.jug":"{m} g (கிராம்) பால் குடுவை பாலித்தீனால் ஆனது.","sw.i.bag":"{m} g (கிராம்) கடைப் பை பாலித்தீனால் ஆனது.","sw.idea":"<b>பலபடி</b> என்பது சிறு துண்டுகள் ஒன்றன்பின் ஒன்றாக இணைந்த மிக நீண்ட சங்கிலி, மாலையில் மணிகள் போல.","sw.chain":"இங்கே ஒவ்வொரு சங்கிலியிலும் {n} மணிகள் உள்ளன. ஒரு மணியின் நிறை {Mu} (வேதியியலாளர் அலகு g/mol இல்), எனவே ஒரு சங்கிலியின் நிறை {n} × {Mu} = <b>{Mp}</b>.","sw.lenUm":"நீட்டினால் ஒரு சங்கிலி சுமார் <b>{Ls}</b> நீளம் இருக்கும் (µm: ஒரு மீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு), இருந்தாலும் பார்க்க முடியாத அளவு மெல்லியது. {it} இல் சுமார் {N} சங்கிலிகள் உள்ளன: மிகப் பெரிய எண்.","sw.lenNm":"நீட்டினால் ஒரு சங்கிலி சுமார் <b>{Ls}</b> நீளம் இருக்கும் (nm: ஒரு மீட்டரில் நூறு கோடியில் ஒரு பங்கு), இருந்தாலும் பார்க்க முடியாத அளவு மெல்லியது. {it} இல் சுமார் {N} சங்கிலிகள் உள்ளன: மிகப் பெரிய எண்.","sw.f.bottle":"மண்ணிலுள்ள நுண்ணுயிரிகளால் இந்த நீண்ட சங்கிலிகளை வெட்ட முடியாது, எனவே பாட்டில் நூற்றுக்கணக்கான ஆண்டுகள் நீடிக்கும். அதை மறுசுழற்சி செய்யுங்கள்: குறியீடு ① PET ஐப் பாருங்கள்.","sw.f.rope":"நைலான் கயிற்றில் சங்கிலிகள் வரிசையாக அமைந்து ஒன்றையொன்று பற்றுகின்றன, எனவே மெல்லிய கயிறும் மிக வலிமையானது.","sw.f.tyre":"கந்தகப் பாலங்கள் ரப்பர் சங்கிலிகளை ஒன்றோடொன்று கட்டுகின்றன, எனவே டயர் நீண்டு மீண்டும் பழைய வடிவுக்குத் திரும்புகிறது.","sw.f.jug":"நீண்ட சிக்கலான சங்கிலிகள் குடுவையை லேசாகவும் உறுதியாகவும் ஆக்குகின்றன. அதை மறுசுழற்சி செய்யுங்கள்: குறியீடு ② HDPE ஐப் பாருங்கள்.","sw.f.bag":"பை சில நிமிடங்களே பயன்படுகிறது, ஆனால் நூற்றுக்கணக்கான ஆண்டுகள் நீடிக்கும், ஏனெனில் அதன் சங்கிலிகளை வெட்டக்கூடிய உயிரினங்கள் மிகக் குறைவு: குறையுங்கள், மீண்டும் பயன்படுத்துங்கள், மறுசுழற்சி செய்யுங்கள்.","sw.try":"முயன்று பாருங்கள்: \"சங்கிலிக்கு அலகுகள்\" ஐ உயர்த்தி, ஒவ்வொரு சங்கிலியும் கனமாகவும் நீளமாகவும் ஆவதைப் பாருங்கள்.",
  "name":"பலபடிகளும் பிளாஸ்டிக்குகளும்","short":"–[ C₂H₄ ]ₙ–",
  "fsub":"பலபடி என்பது சிறிய மீளும் அலகுகள் (ஒருபடிகள்) இணைந்த மிக நீண்ட சங்கிலி; மோலார் நிறை M உடைய n அலகுகள் n × M மோலார் நிறையுள்ள சங்கிலியாகின்றன",
  "idea":"ஆயிரக்கணக்கான சிறு மூலக்கூறுகள் மாலையில் மணிகள்போல் ஒன்றன்பின் ஒன்றாக இணைகின்றன. கூட்டு பலபடிகளில் (பாலித்தீன், ரப்பர்) C=C பிணைப்பு திறக்கிறது, எதுவும் வெளியேறுவதில்லை; குறுக்க பலபடிகளில் (பிஇடி, நைலான்) ஒவ்வொரு புதிய இணைப்பிலும் ஒரு சிறு மூலக்கூறு, பெரும்பாலும் நீர், வெளியேறுகிறது. நீண்ட சிக்கலான சங்கிலிகள் பிளாஸ்டிக்கை உறுதியாகவும் இலேசாகவும் மெதுவாக மட்குவதாகவும் ஆக்குகின்றன.",
  "p.n":"சங்கிலிக்கு அலகுகள் (n)","p.m":"பொருளின் நிறை",
  "ex.bottle":"🧴 பிஇடி பிளாஸ்டிக் பாட்டில்","ex.rope":"🪢 நைலான் கயிறு","ex.tyre":"🛞 ரப்பர் டயர்","ex.jug":"♻️ மறுசுழற்சி குறியீடு: பாலித்தீன் பால் குடுவை",
  "bottle.it":"பாட்டில்","rope.it":"கயிறு","tyre.it":"டயர் ரப்பர்","jug.it":"குடுவை",
  "bottle.mo":"பிஇடி","rope.mo":"நைலான்-6,6","tyre.mo":"ஐசோப்ரீன்","jug.mo":"ஈத்தீன்",
  "code.bottle":"① பிஇடி","code.jug":"② எச்டிபிஇ","code.rope":"⑦ மற்றவை","c.nocode":"ரெசின் குறியீடு இல்லை",
  "ty.add":"கூட்டு பலபடி","ty.cond":"குறுக்க பலபடி",
  "v.unit":"மீளும் அலகு","v.n":"சங்கிலிக்கு அலகுகள்","v.Mp":"ஒரு சங்கிலியின் மோலார் நிறை","v.nu":"{it} இல் அலகுகள்","v.N":"சங்கிலிகளின் எண்ணிக்கை","v.L":"ஒரு சங்கிலியை நீட்டினால்","v.type":"வகை","v.code":"மறுசுழற்சி குறியீடு",
  "u.gmol":"{M} கி/மோல்","u.mol":"{n} மோல்",
  "t1":"{mo} இன் {n} அலகுகள் இணைந்து ஒரு சங்கிலி: M = {n} × {Mu} = {Mp} கி/மோல்.",
  "t2":"{m} கி {it} இல் {nu} மோல் அலகுகள் சுமார் {N} சங்கிலிகளில் உள்ளன; நீட்டினால் ஒவ்வொன்றும் சுமார் {L}.",
  "t3.bottle":"கேளுங்கள்: பிஇடி பாட்டில் மண்ணில் ஏன் மட்குவதில்லை? (அதன் நீண்ட சங்கிலிகளை வெட்டும் நொதிகள் நுண்ணுயிரிகளிடம் இல்லை; அதனால் நூற்றுக்கணக்கான ஆண்டுகள் நிலைக்கும்.)",
  "t3.rope":"கேளுங்கள்: நைலானில் ஒவ்வொரு இணைப்பிலும் ஒரு நீர் மூலக்கூறு வெளியேறுகிறது. {n} அலகுச் சங்கிலியில் எத்தனை இணைப்புகள்? (சுமார் {k}: அலகுக்கு இரண்டு.)",
  "t3.tyre":"கேளுங்கள்: டயர் ரப்பரை ஏன் கந்தகத்துடன் சூடாக்குகிறார்கள் (வல்கனைசேஷன்)? (கந்தகப் பாலங்கள் அருகிலுள்ள சங்கிலிகளை இணைப்பதால் ரப்பர் உறுதியாகி மீண்டும் வடிவம் பெறுகிறது.)",
  "t3.jug":"கேளுங்கள்: {n} ஈத்தீன் அலகுச் சங்கிலியில் எத்தனை கார்பன் அணுக்கள்? ({c}: அலகுக்கு இரண்டு.)",
  "ex.bag":"🛍️ நெகிழிப் பை: கச்சா எண்ணெயிலிருந்து கடை வரை","bag.it":"பை","bag.mo":"எத்தீன்","code.bag":"④ குறை அடர்த்தி பாலித்தீன்","t3.bag":"கேளுங்கள்: {n} அலகுச் சங்கிலிகளால் ஆன பை சில நொடிகளில் உருவாகிச் சில நிமிடங்களே பயன்படுகிறது. அப்படியிருந்தும் குப்பைக் கிடங்கில் நூற்றுக்கணக்கான ஆண்டுகள் ஏன் இருக்கிறது? (மிகச் சில நுண்ணுயிரிகளே C–C சங்கிலிகளை உடைக்க முடியும்.)","t4.bag":"குறை அடர்த்தி பாலித்தீனில் (குறியீடு ④) பல கிளைகள் உள்ளன, எனவே சங்கிலிகள் தளர்வாக அடுக்கப்படுகின்றன: அது மென்மையாக, மெல்லியதாக, இழுபடுவதாக இருந்து படலங்களுக்கும் பைகளுக்கும் ஏற்றது.","t5":"இயற்கை வளத்திலிருந்து பொருள் வரை: கச்சா எண்ணெய் அல்லது இயற்கை எரிவாயு (இயற்கை வளங்கள்) → சுத்திகரிப்பு ஆலை → நாப்தா → பிளத்தல் மூலம் எத்தீன் → பலபடியாக்கல் → பாலித்தீன் → பைகள், குடுவைகள், குழாய்கள். தாவரங்களும் மூலங்கள் (ரப்பர் பால், பருத்தி, கரும்பு எத்தனால்). செயற்கைப் பொருள்கள் வாழ்வை மலிவாகவும் பாதுகாப்பாகவும் ஆக்கின (இருக்கைப் பட்டை, மருத்துவக் குழாய்), ஆனால் நெகிழிக் கழிவையும் உருவாக்கின: குறை, மீண்டும் பயன்படுத்து, மறுசுழற்சி செய்.","t6.bottle":"அமைப்பு → பயன்: பிஇடி சங்கிலிகளில் உள்ள தட்டையான பென்சீன் வளையங்கள் அவற்றை விறைப்பாக்கி நெருக்கமாக அடுக்குகின்றன, எனவே பாட்டில் வலுவாக, தெளிவாக இருந்து வாயுவை (CO₂) உள்ளே வைக்கிறது.","t6.rope":"அமைப்பு → பயன்: நைலானை இழையாக இழுக்கும்போது சங்கிலிகள் ஒரே வரிசையில் அமைகின்றன, N–H, C=O தொகுதிகளுக்கு இடையிலான ஹைட்ரஜன் பிணைப்புகள் அடுத்த சங்கிலிகளைப் பிணைக்கின்றன, எனவே மெல்லிய கயிறும் மிக வலுவானது.","t6.tyre":"அமைப்பு → பயன்: வல்கனைசேஷன் ரப்பர் சங்கிலிகளுக்கு இடையே கந்தகப் பாலங்களைச் சேர்க்கிறது. சங்கிலிகள் நீள்கின்றன, ஆனால் பாலங்கள் அவற்றைத் திரும்ப இழுக்கின்றன, எனவே டயர் மீள்தன்மையும் உறுதியும் கொண்டது; பாலங்கள் மிக அதிகமானால் அது கடின எபோனைட் ஆகும்.","t6.jug":"அமைப்பு → பயன்: உயர் அடர்த்தி பாலித்தீன் சங்கிலிகள் நீளமாக, நேராக, குறைந்த கிளைகளுடன் இருப்பதால் நெருக்கமாக அடுக்கப்படுகின்றன: குடுவை விறைப்பாக, வலுவாக இருக்கும். கிளைத்த பாலித்தீன் தளர்வாக அடுக்கப்பட்டு மென்மையான பைகளாகிறது.","t6.bag":"அமைப்பு → பயன்: கிளைகள் சங்கிலிகளை விலக்கி வைக்கின்றன, எனவே படலம் மென்மையாக, இழுபடுவதாக இருக்கும், ஆனால் வலு குறைவு, உயர் அடர்த்தி பாலித்தீனை விடக் குறைந்த வெப்பநிலையில் உருகும்.","q5":"பிளத்தல் கலனில் இடப்படும் நாப்தாவில் சுமார் {y}% எத்தீன் ஆகிறது. ஒவ்வொன்றும் {m} கிராம் உள்ள {N} பைகளுக்கு எவ்வளவு நாப்தா தேவை? (கூட்டுப் பலபடியாக்கல்: எல்லா எத்தீனும் பலபடியில் சேர்கிறது.)","s5a":"எத்தீன் நிறை = பாலித்தீன் நிறை","a5":"{E} kg எத்தீன், சுமார் {F} kg நாப்தாவிலிருந்து",
  "t4.bottle":"பிஇடி குறியீடு ① உடைய குறுக்க பலபடி. சுத்தமான பாட்டில்கள் ஆடை இழைகளாகவும் புதிய பாட்டில்களாகவும் மறுசுழற்சி ஆகின்றன.",
  "t4.rope":"நைலான்-6,6 குறுக்க பலபடி; கயிறு, மீன்பிடி வலை, இருக்கைப் பட்டை செய்ய உதவுகிறது. தனிக் குறியீடு இல்லாததால் ⑦ (மற்றவை) எனக் குறிக்கப்படுகிறது.",
  "t4.tyre":"இயற்கை ரப்பர் (பாலிஐசோப்ரீன்) ரப்பர் மரப் பாலிலிருந்து (லேட்டக்ஸ்) கிடைக்கிறது. டயர்களுக்கு ரெசின் குறியீடு இல்லை; பழைய டயர்கள் துண்டாக்கப்பட்டு ஓடுதளம், பாய் ஆகின்றன.",
  "t4.jug":"பாலித்தீன் (எச்டிபிஇ, குறியீடு ②) கூட்டு பலபடி: C=C பிணைப்பு திறந்து அலகுகள் எதையும் வெளியிடாமல் சேர்கின்றன. குடுவைகள், வாளிகள் குழாய்களாகவும் பெட்டிகளாகவும் மறுசுழற்சி ஆகின்றன.",
  "q1":"பலகையில்: ஒரு {it} சங்கிலியில் {F} இன் {n} அலகுகள் உள்ளன (M = {Mu} கி/மோல்). ஒரு சங்கிலியின் மோலார் நிறையையும் {m} கி இல் உள்ள அலகுகளின் மோல்களையும் காண்க.",
  "a1":"சங்கிலிக்கு {Mp} கி/மோல்; அலகுகள் {nu} மோல்",
  "q2":"ஒரு பாலித்தீன் சங்கிலியின் மோலார் நிறை {Mp} கி/மோல். ஒவ்வொரு ஈத்தீன் அலகும் (C₂H₄) 28 கி/மோல். சங்கிலியில் எத்தனை அலகுகள்?",
  "s2a":"அலகுகள் = சங்கிலியின் மோலார் நிறை ÷ ஒரு அலகின் மோலார் நிறை",
  "a2":"{k} அலகுகள்",
  "q3":"{m} கி பிஇடி பாட்டில் 192 கி/மோல் அலகுகளால் ஆனது. அதில் எத்தனை மோல் அலகுகள் உள்ளன?",
  "q4":"நைலான் தயாரிக்கும்போது {k} மோல் இணைப்புகள் உருவாகின்றன. ஒவ்வொரு இணைப்பும் ஒரு நீர் மூலக்கூறை (H₂O, 18 கி/மோல்) வெளியிடுகிறது. எவ்வளவு நிறை நீர் வெளியேறும்?",
  "s4a":"இணைப்புக்கு ஒரு நீர்: {k} மோல் நீர்",
  "c.show":"{n} இல் {b} அலகுகள் காட்டப்படுகின்றன","c.sbridge":"கந்தகப் பாலங்கள்","c.Mp":"M = {n} × {Mu} = {Mp} கி/மோல்","c.nu":"{m} கி → {nu} மோல் அலகுகள்","c.N":"சங்கிலிகள்: {N}","c.L":"நீட்டினால்: {L}"
 },
 kn:{
  "sw.i.bottle":"{m} g (ಗ್ರಾಂ) ನೀರಿನ ಬಾಟಲಿ ಪಿಇಟಿ ಎಂಬ ಪ್ಲಾಸ್ಟಿಕ್‌ನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.i.rope":"{m} g (ಗ್ರಾಂ) ಹಗ್ಗ ನೈಲಾನ್‌ನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.i.tyre":"ಒಂದು ಟೈರ್‌ನಲ್ಲಿ {m} g (ಗ್ರಾಂ) ರಬ್ಬರ್ ಇದೆ.","sw.i.jug":"{m} g (ಗ್ರಾಂ) ಹಾಲಿನ ಡಬ್ಬಿ ಪಾಲಿಥೀನ್‌ನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.i.bag":"{m} g (ಗ್ರಾಂ) ಶಾಪಿಂಗ್ ಚೀಲ ಪಾಲಿಥೀನ್‌ನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.idea":"<b>ಪಾಲಿಮರ್</b> ಎಂದರೆ ಸಣ್ಣ ತುಂಡುಗಳು ಒಂದರ ನಂತರ ಒಂದು ಸೇರಿದ ತುಂಬಾ ಉದ್ದದ ಸರಪಳಿ, ಹಾರದ ಮಣಿಗಳಂತೆ.","sw.chain":"ಇಲ್ಲಿ ಪ್ರತಿ ಸರಪಳಿಯಲ್ಲಿ {n} ಮಣಿಗಳಿವೆ. ಒಂದು ಮಣಿಯ ರಾಶಿ {Mu} (ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರ ಏಕಮಾನ g/mol ನಲ್ಲಿ), ಆದ್ದರಿಂದ ಒಂದು ಸರಪಳಿಯ ರಾಶಿ {n} × {Mu} = <b>{Mp}</b>.","sw.lenUm":"ಎಳೆದು ನೇರ ಮಾಡಿದರೆ ಒಂದು ಸರಪಳಿ ಸುಮಾರು <b>{Ls}</b> ಉದ್ದವಿರುತ್ತದೆ (µm: ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ), ಆದರೂ ನೋಡಲಾಗದಷ್ಟು ತೆಳು. {it} ನಲ್ಲಿ ಸುಮಾರು {N} ಸರಪಳಿಗಳಿವೆ: ತುಂಬಾ ದೊಡ್ಡ ಸಂಖ್ಯೆ.","sw.lenNm":"ಎಳೆದು ನೇರ ಮಾಡಿದರೆ ಒಂದು ಸರಪಳಿ ಸುಮಾರು <b>{Ls}</b> ಉದ್ದವಿರುತ್ತದೆ (nm: ಮೀಟರ್‌ನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ), ಆದರೂ ನೋಡಲಾಗದಷ್ಟು ತೆಳು. {it} ನಲ್ಲಿ ಸುಮಾರು {N} ಸರಪಳಿಗಳಿವೆ: ತುಂಬಾ ದೊಡ್ಡ ಸಂಖ್ಯೆ.","sw.f.bottle":"ಮಣ್ಣಿನ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಈ ಉದ್ದದ ಸರಪಳಿಗಳನ್ನು ಕತ್ತರಿಸಲಾರವು, ಆದ್ದರಿಂದ ಬಾಟಲಿ ನೂರಾರು ವರ್ಷ ಉಳಿಯಬಹುದು. ಅದನ್ನು ಮರುಬಳಕೆ ಮಾಡಿ: ಕೋಡ್ ① PET ನೋಡಿ.","sw.f.rope":"ನೈಲಾನ್ ಹಗ್ಗದಲ್ಲಿ ಸರಪಳಿಗಳು ಸಾಲಾಗಿ ನಿಂತು ಒಂದನ್ನೊಂದು ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ತೆಳು ಹಗ್ಗವೂ ತುಂಬಾ ಬಲವಾಗಿದೆ.","sw.f.tyre":"ಗಂಧಕದ ಸೇತುವೆಗಳು ರಬ್ಬರ್ ಸರಪಳಿಗಳನ್ನು ಒಂದಕ್ಕೊಂದು ಕಟ್ಟುತ್ತವೆ, ಆದ್ದರಿಂದ ಟೈರ್ ಹಿಗ್ಗಿ ಮತ್ತೆ ತನ್ನ ಆಕಾರಕ್ಕೆ ಮರಳುತ್ತದೆ.","sw.f.jug":"ಉದ್ದದ ಸಿಕ್ಕುಸಿಕ್ಕಾದ ಸರಪಳಿಗಳು ಡಬ್ಬಿಯನ್ನು ಹಗುರ ಮತ್ತು ಗಟ್ಟಿಯಾಗಿಸುತ್ತವೆ. ಅದನ್ನು ಮರುಬಳಕೆ ಮಾಡಿ: ಕೋಡ್ ② HDPE ನೋಡಿ.","sw.f.bag":"ಚೀಲವನ್ನು ಕೆಲವೇ ನಿಮಿಷ ಬಳಸುತ್ತೇವೆ, ಆದರೆ ಅದು ನೂರಾರು ವರ್ಷ ಉಳಿಯಬಹುದು, ಏಕೆಂದರೆ ಅದರ ಸರಪಳಿಗಳನ್ನು ಕತ್ತರಿಸಬಲ್ಲ ಜೀವಿಗಳು ಬಹಳ ಕಡಿಮೆ: ಕಡಿಮೆ ಬಳಸಿ, ಮತ್ತೆ ಬಳಸಿ, ಮರುಬಳಕೆ ಮಾಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಸರಪಳಿಗೆ ಘಟಕಗಳು\" ಹೆಚ್ಚಿಸಿ, ಪ್ರತಿ ಸರಪಳಿ ಭಾರ ಮತ್ತು ಉದ್ದವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪಾಲಿಮರ್‌ಗಳು ಮತ್ತು ಪ್ಲಾಸ್ಟಿಕ್‌ಗಳು","short":"–[ C₂H₄ ]ₙ–",
  "fsub":"ಪಾಲಿಮರ್ ಎಂದರೆ ಸಣ್ಣ ಪುನರಾವರ್ತಿತ ಘಟಕಗಳು (ಮಾನೋಮರ್‌ಗಳು) ಸೇರಿ ಆದ ತುಂಬಾ ಉದ್ದದ ಸರಪಳಿ; ಮೋಲಾರ್ ರಾಶಿ M ಇರುವ n ಘಟಕಗಳು n × M ಮೋಲಾರ್ ರಾಶಿಯ ಸರಪಳಿ ಆಗುತ್ತವೆ",
  "idea":"ಸಾವಿರಾರು ಸಣ್ಣ ಅಣುಗಳು ಹಾರದ ಮಣಿಗಳಂತೆ ಒಂದರ ನಂತರ ಒಂದು ಸೇರುತ್ತವೆ. ಸಂಕಲನ ಪಾಲಿಮರ್‌ಗಳಲ್ಲಿ (ಪಾಲಿಥೀನ್, ರಬ್ಬರ್) C=C ಬಂಧ ತೆರೆಯುತ್ತದೆ, ಏನೂ ಹೊರಬರುವುದಿಲ್ಲ; ಸಾಂದ್ರೀಕರಣ ಪಾಲಿಮರ್‌ಗಳಲ್ಲಿ (ಪಿಇಟಿ, ನೈಲಾನ್) ಪ್ರತಿ ಹೊಸ ಕೊಂಡಿಗೆ ಒಂದು ಸಣ್ಣ ಅಣು, ಸಾಮಾನ್ಯವಾಗಿ ನೀರು, ಹೊರಬರುತ್ತದೆ. ಉದ್ದದ ಸಿಕ್ಕು ಸರಪಳಿಗಳು ಪ್ಲಾಸ್ಟಿಕನ್ನು ಗಟ್ಟಿ, ಹಗುರ ಮತ್ತು ನಿಧಾನವಾಗಿ ಕೊಳೆಯುವಂತೆ ಮಾಡುತ್ತವೆ.",
  "p.n":"ಸರಪಳಿಗೆ ಘಟಕಗಳು (n)","p.m":"ವಸ್ತುವಿನ ರಾಶಿ",
  "ex.bottle":"🧴 ಪಿಇಟಿ ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿ","ex.rope":"🪢 ನೈಲಾನ್ ಹಗ್ಗ","ex.tyre":"🛞 ರಬ್ಬರ್ ಟೈರ್","ex.jug":"♻️ ಮರುಬಳಕೆ ಕೋಡ್: ಪಾಲಿಥೀನ್ ಹಾಲಿನ ಡಬ್ಬಿ",
  "bottle.it":"ಬಾಟಲಿ","rope.it":"ಹಗ್ಗ","tyre.it":"ಟೈರ್ ರಬ್ಬರ್","jug.it":"ಡಬ್ಬಿ",
  "bottle.mo":"ಪಿಇಟಿ","rope.mo":"ನೈಲಾನ್-6,6","tyre.mo":"ಐಸೋಪ್ರೀನ್","jug.mo":"ಈಥೀನ್",
  "code.bottle":"① ಪಿಇಟಿ","code.jug":"② ಎಚ್‌ಡಿಪಿಇ","code.rope":"⑦ ಇತರೆ","c.nocode":"ರೆಸಿನ್ ಕೋಡ್ ಇಲ್ಲ",
  "ty.add":"ಸಂಕಲನ ಪಾಲಿಮರ್","ty.cond":"ಸಾಂದ್ರೀಕರಣ ಪಾಲಿಮರ್",
  "v.unit":"ಪುನರಾವರ್ತಿತ ಘಟಕ","v.n":"ಸರಪಳಿಗೆ ಘಟಕಗಳು","v.Mp":"ಒಂದು ಸರಪಳಿಯ ಮೋಲಾರ್ ರಾಶಿ","v.nu":"{it} ನಲ್ಲಿ ಘಟಕಗಳು","v.N":"ಸರಪಳಿಗಳ ಸಂಖ್ಯೆ","v.L":"ಒಂದು ಸರಪಳಿ ಚಾಚಿದರೆ","v.type":"ಬಗೆ","v.code":"ಮರುಬಳಕೆ ಕೋಡ್",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್","u.mol":"{n} ಮೋಲ್",
  "t1":"{mo} ನ {n} ಘಟಕಗಳು ಸೇರಿ ಒಂದು ಸರಪಳಿ: M = {n} × {Mu} = {Mp} ಗ್ರಾಂ/ಮೋಲ್.",
  "t2":"{m} ಗ್ರಾಂ {it} ನಲ್ಲಿ {nu} ಮೋಲ್ ಘಟಕಗಳು ಸುಮಾರು {N} ಸರಪಳಿಗಳಲ್ಲಿವೆ; ಚಾಚಿದರೆ ಪ್ರತಿಯೊಂದೂ ಸುಮಾರು {L}.",
  "t3.bottle":"ಕೇಳಿ: ಪಿಇಟಿ ಬಾಟಲಿ ಮಣ್ಣಿನಲ್ಲಿ ಏಕೆ ಕೊಳೆಯುವುದಿಲ್ಲ? (ಅದರ ಉದ್ದ ಸರಪಳಿಗಳನ್ನು ಕತ್ತರಿಸುವ ಕಿಣ್ವಗಳು ಸೂಕ್ಷ್ಮಜೀವಿಗಳಲ್ಲಿ ಇಲ್ಲ; ಆದ್ದರಿಂದ ನೂರಾರು ವರ್ಷ ಉಳಿಯಬಹುದು.)",
  "t3.rope":"ಕೇಳಿ: ನೈಲಾನ್‌ನ ಪ್ರತಿ ಕೊಂಡಿಗೆ ಒಂದು ನೀರಿನ ಅಣು ಹೊರಬರುತ್ತದೆ. {n} ಘಟಕಗಳ ಸರಪಳಿಯಲ್ಲಿ ಎಷ್ಟು ಕೊಂಡಿಗಳು? (ಸುಮಾರು {k}: ಘಟಕಕ್ಕೆ ಎರಡು.)",
  "t3.tyre":"ಕೇಳಿ: ಟೈರ್ ರಬ್ಬರನ್ನು ಗಂಧಕದೊಂದಿಗೆ ಏಕೆ ಕಾಯಿಸುತ್ತಾರೆ (ವಲ್ಕನೀಕರಣ)? (ಗಂಧಕದ ಸೇತುವೆಗಳು ಪಕ್ಕದ ಸರಪಳಿಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ; ರಬ್ಬರ್ ಗಟ್ಟಿಯಾಗಿ ಮತ್ತೆ ಆಕಾರಕ್ಕೆ ಮರಳುತ್ತದೆ.)",
  "t3.jug":"ಕೇಳಿ: {n} ಈಥೀನ್ ಘಟಕಗಳ ಸರಪಳಿಯಲ್ಲಿ ಎಷ್ಟು ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು? ({c}: ಘಟಕಕ್ಕೆ ಎರಡು.)",
  "ex.bag":"🛍️ ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲ: ಕಚ್ಚಾ ತೈಲದಿಂದ ಅಂಗಡಿಯವರೆಗೆ","bag.it":"ಚೀಲ","bag.mo":"ಈಥೀನ್","code.bag":"④ ಕಡಿಮೆ ಸಾಂದ್ರತೆ ಪಾಲಿಥೀನ್","t3.bag":"ಕೇಳಿ: {n} ಘಟಕಗಳ ಸರಪಳಿಗಳ ಚೀಲ ಕೆಲವು ಸೆಕೆಂಡುಗಳಲ್ಲಿ ತಯಾರಾಗಿ ಕೆಲವು ನಿಮಿಷ ಮಾತ್ರ ಬಳಕೆಯಾಗುತ್ತದೆ. ಆದರೂ ಕಸದ ರಾಶಿಯಲ್ಲಿ ನೂರಾರು ವರ್ಷ ಏಕೆ ಉಳಿಯುತ್ತದೆ? (ಬಹಳ ಕಡಿಮೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಮಾತ್ರ C–C ಸರಪಳಿಗಳನ್ನು ಮುರಿಯಬಲ್ಲವು.)","t4.bag":"ಕಡಿಮೆ ಸಾಂದ್ರತೆ ಪಾಲಿಥೀನ್‌ನಲ್ಲಿ (ಕೋಡ್ ④) ಅನೇಕ ಕವಲುಗಳಿವೆ, ಆದ್ದರಿಂದ ಸರಪಳಿಗಳು ಸಡಿಲವಾಗಿ ಜೋಡಣೆಯಾಗುತ್ತವೆ: ಅದು ಮೃದು, ತೆಳು, ಹಿಗ್ಗುವಂಥದ್ದು, ಹಾಳೆ ಮತ್ತು ಚೀಲಗಳಿಗೆ ಸೂಕ್ತ.","t5":"ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲದಿಂದ ಉತ್ಪನ್ನದವರೆಗೆ: ಕಚ್ಚಾ ತೈಲ ಅಥವಾ ನೈಸರ್ಗಿಕ ಅನಿಲ (ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳು) → ಸಂಸ್ಕರಣಾಗಾರ → ನಾಫ್ತಾ → ಭಂಜನದಿಂದ ಈಥೀನ್ → ಪಾಲಿಮರೀಕರಣ → ಪಾಲಿಥೀನ್ → ಚೀಲ, ಡಬ್ಬಿ, ಪೈಪ್. ಸಸ್ಯಗಳೂ ಮೂಲಗಳು (ರಬ್ಬರ್ ಹಾಲು, ಹತ್ತಿ, ಕಬ್ಬಿನ ಎಥೆನಾಲ್). ಸಂಶ್ಲೇಷಿತ ವಸ್ತುಗಳು ಜೀವನವನ್ನು ಅಗ್ಗ ಮತ್ತು ಸುರಕ್ಷಿತಗೊಳಿಸಿದವು (ಸೀಟ್ ಬೆಲ್ಟ್, ವೈದ್ಯಕೀಯ ಕೊಳವೆ), ಆದರೆ ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯವನ್ನೂ ಹೆಚ್ಚಿಸಿದವು: ಕಡಿಮೆ ಮಾಡಿ, ಮರುಬಳಸಿ, ಮರುಚಕ್ರೀಕರಿಸಿ.","t6.bottle":"ರಚನೆ → ಕಾರ್ಯ: ಪಿಇಟಿ ಸರಪಳಿಗಳಲ್ಲಿನ ಚಪ್ಪಟೆ ಬೆಂಜೀನ್ ಉಂಗುರಗಳು ಅವನ್ನು ಗಟ್ಟಿಗೊಳಿಸಿ ಹತ್ತಿರ ಜೋಡಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಾಟಲಿ ಬಲವಾಗಿ, ಪಾರದರ್ಶಕವಾಗಿದ್ದು ಅನಿಲವನ್ನು (CO₂) ಒಳಗೇ ಇಡುತ್ತದೆ.","t6.rope":"ರಚನೆ → ಕಾರ್ಯ: ನೈಲಾನ್ ಅನ್ನು ನಾರಾಗಿ ಎಳೆದಾಗ ಸರಪಳಿಗಳು ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲುತ್ತವೆ, N–H ಮತ್ತು C=O ಗುಂಪುಗಳ ನಡುವಿನ ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳು ನೆರೆಯ ಸರಪಳಿಗಳನ್ನು ಕಟ್ಟುತ್ತವೆ, ಆದ್ದರಿಂದ ತೆಳು ಹಗ್ಗವೂ ತುಂಬಾ ಬಲವಾದದ್ದು.","t6.tyre":"ರಚನೆ → ಕಾರ್ಯ: ವಲ್ಕನೀಕರಣ ರಬ್ಬರ್ ಸರಪಳಿಗಳ ನಡುವೆ ಗಂಧಕದ ಸೇತುವೆಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ. ಸರಪಳಿಗಳು ಹಿಗ್ಗುತ್ತವೆ ಆದರೆ ಸೇತುವೆಗಳು ಅವನ್ನು ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಟೈರ್ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮತ್ತು ದೃಢ; ಸೇತುವೆಗಳು ಅತಿ ಹೆಚ್ಚಾದರೆ ಅದು ಗಟ್ಟಿ ಎಬೊನೈಟ್ ಆಗುತ್ತದೆ.","t6.jug":"ರಚನೆ → ಕಾರ್ಯ: ಹೆಚ್ಚು ಸಾಂದ್ರತೆ ಪಾಲಿಥೀನ್ ಸರಪಳಿಗಳು ಉದ್ದ, ನೇರ ಮತ್ತು ಕಡಿಮೆ ಕವಲಿನವು, ಆದ್ದರಿಂದ ಹತ್ತಿರ ಜೋಡಣೆಯಾಗುತ್ತವೆ: ಡಬ್ಬಿ ಗಟ್ಟಿ ಮತ್ತು ಬಲವಾದದ್ದು. ಕವಲುಗಳ ಪಾಲಿಥೀನ್ ಸಡಿಲವಾಗಿ ಜೋಡಣೆಯಾಗಿ ಮೃದು ಚೀಲಗಳಾಗುತ್ತದೆ.","t6.bag":"ರಚನೆ → ಕಾರ್ಯ: ಕವಲುಗಳು ಸರಪಳಿಗಳನ್ನು ದೂರ ಇಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಹಾಳೆ ಮೃದು ಮತ್ತು ಹಿಗ್ಗುವಂಥದ್ದು, ಆದರೆ ದುರ್ಬಲ ಮತ್ತು ಹೆಚ್ಚು ಸಾಂದ್ರತೆ ಪಾಲಿಥೀನ್‌ಗಿಂತ ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಕರಗುತ್ತದೆ.","q5":"ಭಂಜಕಕ್ಕೆ ಹಾಕಿದ ನಾಫ್ತಾದ ಸುಮಾರು {y}% ಈಥೀನ್ ಆಗುತ್ತದೆ. ತಲಾ {m} ಗ್ರಾಂನ {N} ಚೀಲಗಳಿಗೆ ಎಷ್ಟು ನಾಫ್ತಾ ಬೇಕು? (ಸಂಕಲನ ಪಾಲಿಮರೀಕರಣ: ಎಲ್ಲ ಈಥೀನ್ ಪಾಲಿಮರ್ ಆಗುತ್ತದೆ.)","s5a":"ಈಥೀನ್ ರಾಶಿ = ಪಾಲಿಥೀನ್ ರಾಶಿ","a5":"{E} kg ಈಥೀನ್, ಸುಮಾರು {F} kg ನಾಫ್ತಾದಿಂದ",
  "t4.bottle":"ಪಿಇಟಿ ಕೋಡ್ ① ಇರುವ ಸಾಂದ್ರೀಕರಣ ಪಾಲಿಮರ್. ಸ್ವಚ್ಛ ಬಾಟಲಿಗಳು ಬಟ್ಟೆಯ ನಾರು ಮತ್ತು ಹೊಸ ಬಾಟಲಿಗಳಾಗಿ ಮರುಬಳಕೆಯಾಗುತ್ತವೆ.",
  "t4.rope":"ನೈಲಾನ್-6,6 ಸಾಂದ್ರೀಕರಣ ಪಾಲಿಮರ್; ಹಗ್ಗ, ಮೀನಿನ ಬಲೆ, ಸೀಟ್ ಬೆಲ್ಟ್ ಮಾಡುತ್ತಾರೆ. ಅದಕ್ಕೆ ತನ್ನದೇ ಕೋಡ್ ಇಲ್ಲ, ಆದ್ದರಿಂದ ⑦ (ಇತರೆ) ಎಂದು ಗುರುತಿಸುತ್ತಾರೆ.",
  "t4.tyre":"ನೈಸರ್ಗಿಕ ರಬ್ಬರ್ (ಪಾಲಿಐಸೋಪ್ರೀನ್) ರಬ್ಬರ್ ಮರದ ಹಾಲಿನಿಂದ (ಲ್ಯಾಟೆಕ್ಸ್) ಬರುತ್ತದೆ. ಟೈರ್‌ಗಳಿಗೆ ರೆಸಿನ್ ಕೋಡ್ ಇಲ್ಲ; ಹಳೆಯ ಟೈರ್‌ಗಳನ್ನು ಚೂರು ಮಾಡಿ ಟ್ರ್ಯಾಕ್, ಚಾಪೆ ಮಾಡುತ್ತಾರೆ.",
  "t4.jug":"ಪಾಲಿಥೀನ್ (ಎಚ್‌ಡಿಪಿಇ, ಕೋಡ್ ②) ಸಂಕಲನ ಪಾಲಿಮರ್: C=C ಬಂಧ ತೆರೆದು ಘಟಕಗಳು ಏನನ್ನೂ ಬಿಡದೆ ಸೇರುತ್ತವೆ. ಡಬ್ಬಿ, ಬಕೆಟ್‌ಗಳು ಪೈಪ್ ಮತ್ತು ಕ್ರೇಟ್‌ಗಳಾಗಿ ಮರುಬಳಕೆಯಾಗುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {it} ನ ಒಂದು ಸರಪಳಿಯಲ್ಲಿ {F} ನ {n} ಘಟಕಗಳಿವೆ (M = {Mu} ಗ್ರಾಂ/ಮೋಲ್). ಒಂದು ಸರಪಳಿಯ ಮೋಲಾರ್ ರಾಶಿ ಮತ್ತು {m} ಗ್ರಾಂನಲ್ಲಿ ಘಟಕಗಳ ಮೋಲ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"ಸರಪಳಿಗೆ {Mp} ಗ್ರಾಂ/ಮೋಲ್; ಘಟಕಗಳು {nu} ಮೋಲ್",
  "q2":"ಒಂದು ಪಾಲಿಥೀನ್ ಸರಪಳಿಯ ಮೋಲಾರ್ ರಾಶಿ {Mp} ಗ್ರಾಂ/ಮೋಲ್. ಪ್ರತಿ ಈಥೀನ್ ಘಟಕ (C₂H₄) 28 ಗ್ರಾಂ/ಮೋಲ್. ಸರಪಳಿಯಲ್ಲಿ ಎಷ್ಟು ಘಟಕಗಳು?",
  "s2a":"ಘಟಕಗಳು = ಸರಪಳಿಯ ಮೋಲಾರ್ ರಾಶಿ ÷ ಒಂದು ಘಟಕದ ಮೋಲಾರ್ ರಾಶಿ",
  "a2":"{k} ಘಟಕಗಳು",
  "q3":"{m} ಗ್ರಾಂ ಪಿಇಟಿ ಬಾಟಲಿ 192 ಗ್ರಾಂ/ಮೋಲ್ ಘಟಕಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ. ಅದರಲ್ಲಿ ಎಷ್ಟು ಮೋಲ್ ಘಟಕಗಳಿವೆ?",
  "q4":"ನೈಲಾನ್ ತಯಾರಿಸುವಾಗ {k} ಮೋಲ್ ಕೊಂಡಿಗಳು ಆಗುತ್ತವೆ. ಪ್ರತಿ ಕೊಂಡಿ ಒಂದು ನೀರಿನ ಅಣುವನ್ನು (H₂O, 18 ಗ್ರಾಂ/ಮೋಲ್) ಬಿಡುತ್ತದೆ. ಎಷ್ಟು ರಾಶಿ ನೀರು ಹೊರಬರುತ್ತದೆ?",
  "s4a":"ಕೊಂಡಿಗೆ ಒಂದು ನೀರು: {k} ಮೋಲ್ ನೀರು",
  "c.show":"{n} ರಲ್ಲಿ {b} ಘಟಕಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ","c.sbridge":"ಗಂಧಕದ ಸೇತುವೆಗಳು","c.Mp":"M = {n} × {Mu} = {Mp} ಗ್ರಾಂ/ಮೋಲ್","c.nu":"{m} ಗ್ರಾಂ → {nu} ಮೋಲ್ ಘಟಕಗಳು","c.N":"ಸರಪಳಿಗಳು: {N}","c.L":"ಚಾಚಿದರೆ: {L}"
 }
},
kw:{
  en:{law:["polymer","polymerisation","polymerization","monomer","plastic","repeat unit","macromolecule","addition polymer","condensation polymer"],
    ex:{bottle:["pet bottle","pet plastic","plastic bottle","polyester"," pet "],rope:["nylon","rope","fishing net"],tyre:["rubber","tyre","tire","latex","vulcani","isoprene"],jug:["polythene","polyethylene","polyethene","hdpe","milk jug","jug","recycling code","resin code"],bag:["plastic bag","carrier bag","shopping bag","ldpe","crude oil","made from oil","synthetic material"]},
    param:{n:["units","chain"],m:["mass"]},
    gram:["gram"],code:["code"],rb:[]},
  es:{law:["polímero","polimerización","monómero","plástico","unidad repetida","macromolécula"],
    ex:{bottle:["botella pet","botella de plástico","poliéster"," pet "],rope:["nailon","nylon","cuerda","red de pesca"],tyre:["caucho","neumático","llanta","látex","vulcaniz","isopreno"],jug:["polietileno","pead","garrafa","código de reciclaje"],bag:["bolsa de plástico","bolsa de la compra","pebd","petróleo","material sintético"]},
    param:{n:["unidades","cadena"],m:["masa"]},
    gram:["gramo"],code:["código"],rb:[]},
  hi:{law:["बहुलकीकरण","एकलक","प्लास्टिक","मोनोमर","पॉलिमर"],
    ex:{bottle:["पीईटी","प्लास्टिक की बोतल","पॉलिएस्टर"],rope:["नायलॉन","रस्सी","मछली का जाल"],tyre:["रबर","टायर","लैटेक्स","वल्कनीकरण","आइसोप्रीन"],jug:["पॉलीथीन","पॉलिथीन","एचडीपीई","दूध का डिब्बा","पुनर्चक्रण कोड"],bag:["थैली","कच्चे तेल","कच्चा तेल","संश्लिष्ट पदार्थ"]},
    param:{n:["इकाइ"],m:["द्रव्यमान"]},
    gram:["ग्राम"],code:["कोड"],rb:["बहुलकीकरण","एकलक","नायलॉन","पॉलीथीन","प्लास्टिक"]},
  te:{law:["పాలిమర్","బహులక","మోనోమర్","ప్లాస్టిక్","పునరావృత యూనిట్"],
    ex:{bottle:["పీఈటీ","ప్లాస్టిక్ సీసా","పాలిఎస్టర్"],rope:["నైలాన్","తాడు","చేపల వల"],tyre:["రబ్బరు","టైరు","టైర్","లేటెక్స్","వల్కనీకరణ","ఐసోప్రీన్"],jug:["పాలిథీన్","హెచ్‌డీపీఈ","పాల డబ్బా","రీసైక్లింగ్ కోడ్"],bag:["ప్లాస్టిక్ సంచి","సంచి","ముడి చమురు","కృత్రిమ పదార్థ"]},
    param:{n:["యూనిట్"],m:["ద్రవ్యరాశి"]},
    gram:["గ్రా"],code:["కోడ్"],rb:["పాలిమర్","మోనోమర్","నైలాన్","పాలిథీన్","ప్లాస్టిక్"]},
  ta:{law:["பலபடி","பலபடியாக்க","ஒருபடி","பிளாஸ்டிக்","பாலிமர்"],
    ex:{bottle:["பிஇடி","பிளாஸ்டிக் பாட்டில்","பாலியெஸ்டர்"],rope:["நைலான்","கயிறு","மீன்பிடி வலை"],tyre:["ரப்பர்","டயர்","லேட்டக்ஸ்","வல்கனை","ஐசோப்ரீன்"],jug:["பாலித்தீன்","எச்டிபிஇ","பால் குடுவை","மறுசுழற்சி குறியீடு"],bag:["நெகிழிப் பை","பிளாஸ்டிக் பை","கச்சா எண்ணெய்","செயற்கைப் பொருள்"]},
    param:{n:["அலகு"],m:["நிறை"]},
    gram:["கிராம்"],code:["குறியீடு"],rb:["பலபடி","ஒருபடி","நைலான்","பாலித்தீன்","பிளாஸ்டிக்"]},
  kn:{law:["ಪಾಲಿಮರ್","ಮಾನೋಮರ್","ಪ್ಲಾಸ್ಟಿಕ್","ಪುನರಾವರ್ತಿತ ಘಟಕ"],
    ex:{bottle:["ಪಿಇಟಿ","ಪ್ಲಾಸ್ಟಿಕ್ ಬಾಟಲಿ","ಪಾಲಿಯೆಸ್ಟರ್"],rope:["ನೈಲಾನ್","ಹಗ್ಗ","ಮೀನಿನ ಬಲೆ"],tyre:["ರಬ್ಬರ್","ಟೈರ್","ಲ್ಯಾಟೆಕ್ಸ್","ವಲ್ಕನೀಕರಣ","ಐಸೋಪ್ರೀನ್"],jug:["ಪಾಲಿಥೀನ್","ಎಚ್‌ಡಿಪಿಇ","ಹಾಲಿನ ಡಬ್ಬಿ","ಮರುಬಳಕೆ ಕೋಡ್"],bag:["ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲ","ಚೀಲ","ಕಚ್ಚಾ ತೈಲ","ಸಂಶ್ಲೇಷಿತ ವಸ್ತು"]},
    param:{n:["ಘಟಕ"],m:["ರಾಶಿ"]},
    gram:["ಗ್ರಾಂ"],code:["ಕೋಡ್"],rb:["ಪಾಲಿಮರ್","ಮಾನೋಮರ್","ನೈಲಾನ್","ಪಾಲಿಥೀನ್","ಪ್ಲಾಸ್ಟಿಕ್"]}
}
});
})(window.TB);
