// Functional Groups (alcohols, acids, esters, ketones) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk
// points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='functional', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "COOH" from reading as an English word in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const SB='₀₁₂₃₄₅₆₇₈₉', sb=n=>n===1?'':String(n).split('').map(d=>SB[+d]).join('');
const fm=(C,H,O)=>'C'+sb(C)+'H'+sb(H)+(O?'O'+sb(O):'');
// Indic strings: formulas such as –COOH get word joiners (see F)
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
const alk=c=>c<1?'H':'C'+sb(c)+'H'+sb(2*c+1);
// the four groups: family key, smallest member (carbon atoms), H and O count for n carbons, condensed formula
const G=['–OH','–CO₂H','–CO₂–','>C=O'];
const D={'–OH':{k:'al',min:1,H:n=>2*n+2,O:1,S:n=>alk(n)+'OH'},
  '–CO₂H':{k:'ac',min:1,H:n=>2*n,O:2,S:n=>alk(n-1)+'COOH'},
  '–CO₂–':{k:'es',min:2,H:n=>2*n,O:2,S:n=>{ const b=n>=4?2:1; return alk(n-b-1)+'COO'+alk(b); }},
  '>C=O':{k:'ke',min:3,H:n=>2*n,O:1,S:n=>'CH₃CO'+alk(n-2)}};
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function info(p){ const g=D[p.g]?p.g:'–OH', d=D[g], n0=isFinite(+p.n)?Math.round(+p.n):2, n=clamp(Math.max(n0,d.min),1,10), H=d.H(n), M=12*n+H+16*d.O, m=isFinite(+p.m)?+p.m:0;
  return {g,d,n,low:n0<d.min,H,O:d.O,M,F:F(fm(n,H,d.O)),S:F(d.S(n)),mol:m/M,pO:1600*d.O/M,pC:1200*n/M,pH:100*H/M,fam:tx('fam.'+d.k),suf:tx('suf.'+d.k)}; }
// the chain: zig-zag atoms; hl = atoms of the functional group
function chain(I){ const k=I.d.k, n=I.n, A=[], side=[];
  const push=(e,hl)=>A.push({e,hl});
  if(k==='al'){ for(let i=0;i<n;i++) push('C',false); push('O',true); push('H',true); }
  else if(k==='ac'){ for(let i=0;i<n;i++) push('C',i===n-1); side.push(n-1); push('O',true); push('H',true); }
  else if(k==='es'){ const b=n>=4?2:1, a=n-b; for(let i=0;i<a;i++) push('C',i===a-1); side.push(a-1); push('O',true); for(let i=0;i<b;i++) push('C',false); }
  else { for(let i=0;i<n;i++) push('C',i===1); side.push(1); }
  return {A,side}; }
TB.topic({
id:ID, subj:'chem', ord:42, short:'–OH · –CO₂H · –CO₂–',
hint:["mass"],
route:[{re:'functional group|grupos? funcional|carboxyl|carboxíl|\\bester|\\bésteres?\\b|esterif|ketone|cetona|acetone|acetona|hydroxyl|hidroxilo|oh group|grupo oh|butanoate|butanoato', kw:'rb', s:8}],
formula:'R–OH · R–COOH · R–COO–R′ · R–CO–R′',
params:{ g:{l:'p.g',choice:G}, n:{l:'p.n',u:'C',min:1,max:10,step:1}, m:{l:'p.m',u:'g',min:1,max:500,step:1,kind:'mass'} },
examples:[
  {id:'sanit',set:{g:'–OH',n:2,m:70}},
  {id:'vinegar',set:{g:'–CO₂H',n:2,m:5}},
  {id:'fruit',set:{g:'–CO₂–',n:6,m:2}},
  {id:'remover',set:{g:'>C=O',n:3,m:50}}
],
calc(p){ const I=info(p); return {M:I.M,mol:I.mol,pO:I.pO}; },
vals(p,r,ex){ const I=info(p), v=[[tx('v.fam'),I.fam],[tx('v.G'),I.g],[tx('v.F'),I.F],[tx('v.S'),I.S],[tx('v.M'),tx('u.gmol',{M:fmt(I.M)})],
    [tx('v.n'),tx('u.mol',{n:fmt(I.mol)})],[tx('v.O'),fmt(I.pO)+' %'],[tx('v.suf'),I.suf]];
  if(I.low) v.push([tx('v.min'),tx('min',{f:I.fam,k:I.n})]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p), m=fmt(p.m), out=[], S=(k,v)=>tx('sw.'+k,v), k=I.d.k, def={sanit:'–OH',vinegar:'–CO₂H',fruit:'–CO₂–',remover:'>C=O'}[ex.id];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); "a/an + family" and the plurals are keys too.
  out.push((I.g===def?S('ex_'+ex.id)+' ':'')+S('board',{m,s:I.S,af:S('af_'+k),c:S(I.n>1?'atN':'at1',{n:I.n})})+(I.low?' '+S('low',{fam:I.fam,n:I.n}):''));
  out.push(S('idea',{g:I.g})+' '+S('end_'+k,{suf:I.suf}));
  out.push(S('weigh',{c:S(I.n>1?'cN':'c1',{n:I.n}),h:I.H,o:S(I.O>1?'oN':'o1',{n:I.O}),mm:fmt(I.M)}));
  out.push(S(I.mol<1?'molS':'mol',{m,mm:fmt(I.M),mol:fmt(I.mol),milli:fmt(I.mol*1000),po:fmt(I.pO)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p);
  return [tx('t1',{F:I.F,S:I.S,f:I.fam,G:I.g}),tx('t2',{m:fmt(p.m),M:fmt(I.M),n:fmt(I.mol),o:fmt(I.pO)}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p), CH=chain(I), A=CH.A, N=A.length, fin=t>=999;
  label(c,tx('c.grp',{f:I.fam,G:I.g}),330,28,THEME.gold,20);
  c.fillStyle=THEME.panel; rr(c,16,52,628,300,16); c.fill();
  // zig-zag positions
  const dx=Math.min(100,540/Math.max(1,N-1)), x0=330-dx*(N-1)/2, yc=200, zz=Math.min(30,dx*0.4);
  const P=A.map((a,i)=>[x0+i*dx,yc+(i%2?-zz:zz)]);
  const shown=fin?N:Math.max(1,Math.ceil(clamp((t%8)/3.5,0,1)*N));
  const sideP=CH.side.map(i=>[P[i][0],P[i][1]+(P[i][1]<yc?-1:1)*Math.min(70,dx*0.95)]);
  c.lineWidth=4; c.strokeStyle=THEME.muted;
  for(let i=1;i<N;i++){ c.globalAlpha=i<shown?1:0.15; c.beginPath(); c.moveTo(P[i-1][0],P[i-1][1]); c.lineTo(P[i][0],P[i][1]); c.stroke(); }
  CH.side.forEach((i,j)=>{ c.globalAlpha=i<shown?1:0.15; c.strokeStyle=THEME.gold; const nx=5; [1,-1].forEach(s=>{ c.beginPath(); c.moveTo(P[i][0]+nx*s,P[i][1]); c.lineTo(sideP[j][0]+nx*s,sideP[j][1]); c.stroke(); }); });
  c.globalAlpha=1;
  const glow=0.35+0.3*Math.sin(t*4), rad=Math.max(11,Math.min(24,dx*0.3));
  const atom=(e,x,y,hl,on)=>{ c.globalAlpha=on?1:0.15;
    if(hl){ c.fillStyle='rgba(255,201,77,'+(fin?0.5:glow)+')'; c.beginPath(); c.arc(x,y,rad+9,0,7); c.fill(); }
    c.fillStyle=e==='C'?'#455a64':e==='O'?'#e53935':'#eceff1'; c.beginPath(); c.arc(x,y,e==='H'?rad*0.7:rad,0,7); c.fill(); c.strokeStyle='#263238'; c.lineWidth=1.5; c.stroke();
    c.fillStyle=e==='H'?'#263238':'#fff'; c.font='800 '+Math.round(rad*(e==='H'?0.9:1.1))+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,x,y+1); c.globalAlpha=1; };
  A.forEach((a,i)=>atom(a.e,P[i][0],P[i][1],a.hl,i<shown));
  CH.side.forEach((i,j)=>atom('O',sideP[j][0],sideP[j][1],true,i<shown));
  label(c,I.S,330,312,THEME.ink,18);
  label(c,I.F+' · '+tx('c.M',{M:fmt(I.M)}),330,72,THEME.muted,15);
  // the everyday object
  const ox=660, oy=52; c.fillStyle=THEME.panel; rr(c,ox,oy,284,300,16); c.fill(); const cx=ox+142;
  if(ex.id==='vinegar'){ c.fillStyle='rgba(255,236,179,0.85)'; rr(c,cx-34,oy+90,68,150,12); c.fill(); c.fillStyle='#795548'; c.fillRect(cx-14,oy+60,28,32);
    c.fillStyle='#fff'; c.fillRect(cx-30,oy+150,60,40); c.fillStyle='#8d6e63'; c.fillRect(cx-22,oy+162,44,6); c.fillRect(cx-22,oy+174,30,5);
    c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(cx,oy+272,90,16,0,0,7); c.fill(); const u=(t*0.7)%1; c.fillStyle='rgba(255,224,130,0.9)'; c.beginPath(); c.arc(cx+70,oy+120+u*140,5,0,7); c.fill(); }
  else if(ex.id==='fruit'){ c.fillStyle='#2e7d32'; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(cx+k*8,oy+120); c.lineTo(cx+k*22,oy+60+Math.abs(k)*12); c.lineTo(cx+k*8+6,oy+120); c.fill(); }
    c.fillStyle='#fbc02d'; c.beginPath(); c.ellipse(cx,oy+190,56,76,0,0,7); c.fill(); c.strokeStyle='#e65100'; c.lineWidth=2;
    for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(cx-56,oy+190+k*22-30); c.lineTo(cx+56,oy+190+k*22+30); c.stroke(); c.beginPath(); c.moveTo(cx+56,oy+190+k*22-30); c.lineTo(cx-56,oy+190+k*22+30); c.stroke(); }
    c.strokeStyle=THEME.good; c.lineWidth=3; for(let k=0;k<3;k++){ const u=((t*0.5)+k/3)%1; c.globalAlpha=1-u; c.beginPath(); for(let s=0;s<=20;s++){ const y=oy+110-u*50-s*2, x=cx+80+k*16+6*Math.sin(s*0.6+t*3); s?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); } c.globalAlpha=1; }
  else if(ex.id==='remover'){ c.fillStyle='rgba(236,64,122,0.75)'; rr(c,cx-60,oy+130,70,110,12); c.fill(); c.fillStyle='#eceff1'; c.fillRect(cx-40,oy+104,30,28);
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(cx+60,oy+220,40,16,0,0,7); c.fill(); c.fillStyle='#ffccbc'; rr(c,cx+40,oy+150,26,60,12); c.fill();
    const u=(Math.sin(t*2)+1)/2; c.fillStyle='rgba(229,57,53,'+(0.9-0.7*u)+')'; rr(c,cx+43,oy+152,20,18,6); c.fill(); }
  else { c.fillStyle='#4fc3f7'; rr(c,cx-40,oy+120,80,130,14); c.fill(); c.fillStyle='#eceff1'; c.fillRect(cx-10,oy+86,20,36); c.fillRect(cx-10,oy+80,50,12);
    c.fillStyle='#fff'; c.fillRect(cx-28,oy+160,56,34); c.fillStyle='#1e88e5'; c.fillRect(cx-6,oy+166,12,22); c.fillRect(cx-16,oy+172,32,10);
    const u=(t*0.8)%1; c.fillStyle='rgba(180,230,255,'+(0.9-0.7*u)+')'; c.beginPath(); c.arc(cx+44+u*40,oy+88+u*60,6,0,7); c.fill(); }
  label(c,tx('ex.'+(['sanit','vinegar','fruit','remover'].includes(ex.id)?ex.id:'sanit')).replace(/^\S+\s/,''),cx,oy+28,THEME.ink,14);
  // the mass split bar
  const bx=40, bw=880, by=392, f=fin?1:clamp((t%8)/1.5,0.25,1), parts=[[I.pC,'#78909c','c.C'],[I.pH,'#eceff1','c.H'],[I.pO,'#e53935','c.O']];
  c.fillStyle=THEME.panel; rr(c,bx-8,by-10,bw+16,56,10); c.fill(); let x=bx;
  parts.forEach(([pc,col])=>{ c.fillStyle=col; c.fillRect(x,by,bw*pc/100*f,36); x+=bw*pc/100*f; });
  let xs=bx; parts.forEach(([pc,col,k],i)=>{ const w=bw*pc/100; label(c,tx(k,{p:fmt(pc)}),clamp(xs+w/2,bx+80,bx+bw-80),by+64+i*0,i===2?THEME.force:THEME.ink,14); xs+=w; });
  label(c,tx('c.n',{m:fmt(p.m),M:fmt(I.M),n:fmt(I.mol)}),480,by+108,THEME.ink,16);
},
problems(p,r,ex){
  const I=info(p);
  const cur={from:true,q:tx('q1',{m:fmt(p.m),S:I.S,F:I.F}),steps:[`M = 12 × ${I.n} + 1 × ${I.H} + 16 × ${I.O} = ${fmt(I.M)}`,`n = ${fmt(p.m)} ÷ ${fmt(I.M)} = ${fmt(I.mol)}`],
    ans:tx('a1',{M:fmt(I.M),n:fmt(I.mol)})};
  const c2=rint(3,8), M2=14*c2+18, F2=F(alk(c2)+'OH');
  const q2={q:tx('q2',{c:c2}),steps:[tx('s2a'),`${F2}: M = 12 × ${c2} + 1 × ${2*c2+2} + 16 = ${M2}`],ans:tx('a2',{F:F2,M:M2})};
  const a3=pick([1,2,3,4]), b3=pick([1,2,3]), n3=a3+b3, M3=14*n3+32;
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[tx('s3a'),`C = ${a3} + ${b3} = ${n3} → ${fm(n3,2*n3,2)}`,`M = 12 × ${n3} + 1 × ${2*n3} + 32 = ${M3}`],ans:tx('a3',{F:fm(n3,2*n3,2),M:M3})};
  const g4=pick(G), d4=D[g4], n4=rint(Math.max(3,d4.min),7), S4=F(d4.S(n4));
  const q4={q:tx('q4',{S:S4}),steps:[tx('s4a'),tx('s4b',{G:g4,f:tx('fam.'+d4.k),s:tx('suf.'+d4.k)})],ans:tx('a4',{f:tx('fam.'+d4.k),s:tx('suf.'+d4.k)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW;
  let gi=-1; ['gal','gac','ges','gke'].forEach((k,i)=>{ if(x.has(q,KW[k]||[])) gi=i; });
  if(gi>=0) setP('g',G[gi],tx('p.g')+': '+tx('fam.'+['al','ac','es','ke'][gi]));
  const fc=q.match(/\bc(\d{1,2})h\d/); if(fc) setP('n',+fc[1]);
  nums.forEach(n=>{ const pre=x.raw.slice(Math.max(0,n.at-1),n.at), a=after(x,n);
    if(/[A-Za-z]/.test(pre)){ n.kind='used'; return; }   // a subscript inside a formula such as C2H5OH
    if(starts(a,KW.carb)||/^c\b/.test(a)){ setP('n',n.v); n.kind='used'; }
    else if(n.kind==='mass'&&!/^g\s*\/\s*mol/.test(a)) setP('m',n.v*n.f*1000);
    else if(!n.kind&&starts(a,KW.gram)){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","hand sanitiser: 70 g of ethanol, an alcohol with 2 carbon atoms and an OH group","sanit",{"g":"–OH","n":2,"m":70}],
  ["en","vinegar contains 5 g of acetic acid, a carboxylic acid","vinegar",{"g":"–CO₂H","m":5}],
  ["en","pineapple flavour ester ethyl butanoate C6H12O2, 2 g","fruit",{"g":"–CO₂–","n":6,"m":2}],
  ["en","nail polish remover: 50 g of acetone, a ketone","remover",{"g":">C=O","n":3,"m":50}],
  ["es","vinagre con 4 g de ácido acético, un ácido carboxílico","vinegar",{"g":"–CO₂H","m":4}],
  ["es","sabor a piña: un éster con 6 carbonos, 1 g","fruit",{"n":6,"m":1}],
  ["hi","हैंड सैनिटाइज़र में 70 ग्राम एथेनॉल, एक ऐल्कोहॉल","sanit",{"g":"–OH","m":70}],
  ["te","వెనిగర్‌లో 5 గ్రాముల ఎసిటిక్ ఆమ్లం, ఒక కార్బాక్సిలిక్ ఆమ్లం","vinegar",{"g":"–CO₂H","m":5}],
  ["ta","நகப்பூச்சு நீக்கியில் 50 கிராம் அசிட்டோன், ஒரு கீட்டோன்","remover",{"g":">C=O","m":50}],
  ["kn","ಅನಾನಸ್ ಸುವಾಸನೆಯ ಎಸ್ಟರ್, 2 ಗ್ರಾಂ","fruit",{"g":"–CO₂–","m":2}]
],
i18n:fixI({
 en:{
   "sw.ex_sanit":"Hand sanitiser is mostly alcohol (flammable: never drink it).","sw.ex_vinegar":"Vinegar tastes sour because of an acid.","sw.ex_fruit":"Fruit flavours in sweets come from esters.","sw.ex_remover":"Nail polish remover is acetone, a ketone (flammable: use it with a window open).","sw.af_al":"an alcohol","sw.af_ac":"a carboxylic acid","sw.af_es":"an ester","sw.af_ke":"a ketone","sw.at1":"{n} carbon atom","sw.atN":"{n} carbon atoms","sw.board":"On the board: a sample of {m} g (grams) of <b>{s}</b>, {af} with {c}.","sw.low":"(The smallest {fam} has {n} carbons, so the board uses {n}.)","sw.idea":"Most of the molecule is a chain of carbon atoms, the skeleton. The <b>functional group</b> (here {g}) is the small part that reacts and decides the family: –OH alcohol, –COOH acid, –COO– ester, C=O ketone.","sw.end_al":"An alcohol's name ends in \"{suf}\".","sw.end_ac":"A carboxylic acid's name ends in \"{suf}\".","sw.end_es":"An ester's name ends in \"{suf}\".","sw.end_ke":"A ketone's name ends in \"{suf}\".","sw.c1":"{n} carbon","sw.cN":"{n} carbons","sw.o1":"{n} oxygen","sw.oN":"{n} oxygens","sw.weigh":"Weigh one mole (a big, fixed pack of molecules): {c} × 12 + {h} hydrogens × 1 + {o} × 16 = <b>{mm} g</b>.","sw.mol":"So {m} g ÷ {mm} = <b>{mol} mol</b>. Oxygen is {po}% of the mass; a longer chain makes that share smaller.","sw.molS":"So {m} g ÷ {mm} = <b>{mol} mol</b> (≈ {milli} millimoles: thousandths of a mole). Oxygen is {po}% of the mass; a longer chain makes that share smaller.","sw.try":"Try it: drag \"carbon atoms\" and watch the grey chain grow while the glowing group stays the same, or pick another group to change the family.",
  "name":"Functional Groups (alcohols, acids, esters)",
  "fsub":"the functional group is the reactive part of an organic molecule; molecules with the same group form a family with the same chemistry",
  "idea":"A carbon chain is the skeleton; the functional group decides how the molecule behaves. –OH makes an alcohol, –COOH a carboxylic acid, –COO– an ester and C=O inside the chain a ketone. Add carbons and you get the next member of the same family: same group, 14 g/mol heavier.",
  "p.g":"functional group","p.n":"carbon atoms","p.m":"mass of the sample",
  "ex.sanit":"🧴 Alcohol in hand sanitiser","ex.vinegar":"🍶 Acid in kitchen vinegar","ex.fruit":"🍍 Esters in fruit flavours","ex.remover":"💅 Ketone in nail polish remover",
  "fam.al":"alcohol","fam.ac":"carboxylic acid","fam.es":"ester","fam.ke":"ketone",
  "suf.al":"-ol","suf.ac":"-oic acid","suf.es":"-oate","suf.ke":"-one",
  "v.fam":"family","v.G":"functional group","v.F":"molecular formula","v.S":"condensed formula","v.M":"molar mass","v.n":"amount in the sample","v.O":"oxygen by mass","v.suf":"name ending","v.min":"note",
  "min":"the smallest {f} has {k} carbon atoms, so the board uses {k}",
  "u.gmol":"{M} g/mol","u.mol":"{n} mol",
  "t1":"{S} ({F}) is a {f}: its {G} group is the part that reacts, and every {f} shares it.",
  "t2":"{m} g ÷ {M} g/mol = {n} mol. Oxygen is {o} % of the mass; a longer chain lowers that share.",
  "t3.sanit":"Ask: why does sanitiser feel cold and vanish from your hands? (Ethanol evaporates fast; the –OH group also mixes it with water.)",
  "t3.vinegar":"Ask: which hydrogen in the acid is the sour one? (The H of –COOH; it leaves as H⁺, the rest of the chain does not.)",
  "t3.fruit":"Ask: an acid smells sharp and an alcohol smells of spirit, so why does the ester made from them smell of fruit? (A new group, –COO–, gives new properties.)",
  "t3.remover":"Ask: why can acetone dissolve nail polish that water cannot? (Its C=O group is polar but it also has a carbon part that dissolves the polish.)",
  "t4.sanit":"Hand sanitiser is about 60–80 % alcohol (ethanol or propan-2-ol). It is flammable: keep it away from flames and never drink it.",
  "t4.vinegar":"Kitchen vinegar is about 4–5 % acetic (ethanoic) acid in water. Food factories also use it to keep pickles.",
  "t4.fruit":"Ripe fruit makes esters; factories make the same esters from an acid and an alcohol to flavour sweets and drinks.",
  "t4.remover":"Acetone (propanone) is the simplest ketone. It is flammable and its vapour irritates: use it with a window open.",
  "q1":"On the board: {m} g of {S} ({F}). Find its molar mass and the amount in moles.",
  "a1":"M = {M} g/mol, n = {n} mol",
  "q2":"An alcohol has a straight chain of {c} carbon atoms. Write its formula and find its molar mass.",
  "s2a":"Alcohols follow CₙH₂ₙ₊₁OH: the chain carries one –OH group.",
  "a2":"{F}, M = {M} g/mol",
  "q3":"In a school lab an acid with {a} carbon atoms reacts with an alcohol with {b} carbon atoms to make an ester and water. Find the ester's molecular formula and molar mass.",
  "s3a":"acid + alcohol → ester + water: the carbons of both join in the ester.",
  "a3":"{F}, M = {M} g/mol",
  "q4":"A compound is {S}. Which family is it, and how does its name end?",
  "s4a":"Find the group: –OH → alcohol, –COOH → acid, –COO– → ester, C=O inside the chain → ketone.",
  "s4b":"It has the {G} group, so it is a {f}; the name ends in {s}.",
  "a4":"{f} (name ends in {s})",
  "c.grp":"{f}: group {G}","c.M":"M = {M} g/mol","c.n":"n = {m} ÷ {M} = {n} mol","c.C":"carbon {p} %","c.H":"hydrogen {p} %","c.O":"oxygen {p} %"
 },
 es:{
   "sw.ex_sanit":"El gel desinfectante es sobre todo alcohol (inflamable: nunca lo bebas).","sw.ex_vinegar":"El vinagre sabe agrio por un ácido.","sw.ex_fruit":"Los sabores a fruta de los caramelos vienen de ésteres.","sw.ex_remover":"El quitaesmalte es acetona, una cetona (inflamable: úsalo con la ventana abierta).","sw.af_al":"un alcohol","sw.af_ac":"un ácido carboxílico","sw.af_es":"un éster","sw.af_ke":"una cetona","sw.at1":"{n} átomo de carbono","sw.atN":"{n} átomos de carbono","sw.board":"En la pizarra: una muestra de {m} g (gramos) de <b>{s}</b>, {af} con {c}.","sw.low":"(La molécula de {fam} más pequeña tiene {n} carbonos, así que la pizarra usa {n}.)","sw.idea":"Casi toda la molécula es una cadena de átomos de carbono, el esqueleto. El <b>grupo funcional</b> (aquí {g}) es la pequeña parte que reacciona y decide la familia: –OH alcohol, –COOH ácido, –COO– éster, C=O cetona.","sw.end_al":"El nombre de un alcohol termina en \"{suf}\".","sw.end_ac":"El nombre de un ácido carboxílico es \"{suf}\".","sw.end_es":"El nombre de un éster termina en \"{suf}\".","sw.end_ke":"El nombre de una cetona termina en \"{suf}\".","sw.c1":"{n} carbono","sw.cN":"{n} carbonos","sw.o1":"{n} oxígeno","sw.oN":"{n} oxígenos","sw.weigh":"Pesa un mol (un paquete grande y fijo de moléculas): {c} × 12 + {h} hidrógenos × 1 + {o} × 16 = <b>{mm} g</b>.","sw.mol":"Así que {m} g ÷ {mm} = <b>{mol} mol</b>. El oxígeno es el {po}% de la masa; una cadena más larga hace más pequeña esa parte.","sw.molS":"Así que {m} g ÷ {mm} = <b>{mol} mol</b> (≈ {milli} milimoles: milésimas de mol). El oxígeno es el {po}% de la masa; una cadena más larga hace más pequeña esa parte.","sw.try":"Pruébalo: arrastra \"átomos de carbono\" y mira cómo crece la cadena gris mientras el grupo brillante sigue igual, o elige otro grupo para cambiar la familia.",
  "name":"Grupos funcionales (alcoholes, ácidos, ésteres)",
  "fsub":"el grupo funcional es la parte reactiva de una molécula orgánica; las moléculas con el mismo grupo forman una familia con la misma química",
  "idea":"La cadena de carbonos es el esqueleto; el grupo funcional decide cómo se comporta la molécula. –OH da un alcohol, –COOH un ácido carboxílico, –COO– un éster y C=O dentro de la cadena una cetona. Si añades un carbono obtienes el siguiente miembro de la familia: el mismo grupo, 14 g/mol más.",
  "p.g":"grupo funcional","p.n":"átomos de carbono","p.m":"masa de la muestra",
  "ex.sanit":"🧴 Alcohol del gel desinfectante","ex.vinegar":"🍶 Ácido del vinagre de cocina","ex.fruit":"🍍 Ésteres de los sabores a fruta","ex.remover":"💅 Cetona del quitaesmalte",
  "fam.al":"alcohol","fam.ac":"ácido carboxílico","fam.es":"éster","fam.ke":"cetona",
  "suf.al":"-ol","suf.ac":"ácido …-oico","suf.es":"-oato","suf.ke":"-ona",
  "v.fam":"familia","v.G":"grupo funcional","v.F":"fórmula molecular","v.S":"fórmula condensada","v.M":"masa molar","v.n":"cantidad en la muestra","v.O":"oxígeno en masa","v.suf":"terminación del nombre","v.min":"nota",
  "min":"el {f} más pequeño tiene {k} átomos de carbono, así que la pizarra usa {k}",
  "u.gmol":"{M} g/mol","u.mol":"{n} mol",
  "t1":"{S} ({F}) es un {f}: su grupo {G} es la parte que reacciona, y toda la familia {f} lo comparte.",
  "t2":"{m} g ÷ {M} g/mol = {n} mol. El oxígeno es el {o} % de la masa; una cadena más larga baja esa parte.",
  "t3.sanit":"Pregunta: ¿por qué el gel se siente frío y desaparece de las manos? (El etanol se evapora rápido; el grupo –OH además lo mezcla con el agua.)",
  "t3.vinegar":"Pregunta: ¿qué hidrógeno del ácido es el ácido de verdad? (El H de –COOH; sale como H⁺, el resto de la cadena no.)",
  "t3.fruit":"Pregunta: un ácido huele fuerte y un alcohol huele a licor; ¿por qué el éster que forman huele a fruta? (Un grupo nuevo, –COO–, da propiedades nuevas.)",
  "t3.remover":"Pregunta: ¿por qué la acetona disuelve el esmalte y el agua no? (Su grupo C=O es polar, pero también tiene una parte de carbono que disuelve el esmalte.)",
  "t4.sanit":"El gel desinfectante tiene entre 60 y 80 % de alcohol (etanol o propan-2-ol). Es inflamable: lejos del fuego y nunca se bebe.",
  "t4.vinegar":"El vinagre de cocina tiene entre 4 y 5 % de ácido acético (etanoico) en agua. Las fábricas de alimentos lo usan para conservar encurtidos.",
  "t4.fruit":"La fruta madura produce ésteres; las fábricas hacen los mismos ésteres con un ácido y un alcohol para dar sabor a dulces y bebidas.",
  "t4.remover":"La acetona (propanona) es la cetona más sencilla. Es inflamable y su vapor irrita: úsala con la ventana abierta.",
  "q1":"En la pizarra: {m} g de {S} ({F}). Halla su masa molar y la cantidad en moles.",
  "a1":"masa molar {M} g/mol; {n} mol",
  "q2":"Un alcohol tiene una cadena recta de {c} átomos de carbono. Escribe su fórmula y halla su masa molar.",
  "s2a":"Los alcoholes siguen CₙH₂ₙ₊₁OH: la cadena lleva un grupo –OH.",
  "a2":"{F}; masa molar {M} g/mol",
  "q3":"En el laboratorio escolar, un ácido con {a} átomos de carbono reacciona con un alcohol con {b} átomos de carbono y forma un éster y agua. Halla la fórmula molecular y la masa molar del éster.",
  "s3a":"ácido + alcohol → éster + agua: los carbonos de los dos se unen en el éster.",
  "a3":"{F}; masa molar {M} g/mol",
  "q4":"Un compuesto es {S}. ¿A qué familia pertenece y cómo termina su nombre?",
  "s4a":"Busca el grupo: –OH → alcohol, –COOH → ácido, –COO– → éster, C=O dentro de la cadena → cetona.",
  "s4b":"Tiene el grupo {G}, así que es un {f}; el nombre termina en {s}.",
  "a4":"{f} (el nombre termina en {s})",
  "c.grp":"{f}: grupo {G}","c.M":"M = {M} g/mol","c.n":"n = {m} ÷ {M} = {n} mol","c.C":"carbono {p} %","c.H":"hidrógeno {p} %","c.O":"oxígeno {p} %"
 },
 hi:{
   "sw.ex_sanit":"हैंड सैनिटाइज़र ज़्यादातर ऐल्कोहॉल है (ज्वलनशील: इसे कभी मत पीना)।","sw.ex_vinegar":"सिरका एक अम्ल के कारण खट्टा लगता है।","sw.ex_fruit":"मिठाइयों में फलों का स्वाद एस्टरों से आता है।","sw.ex_remover":"नेल पॉलिश रिमूवर ऐसीटोन है, एक कीटोन (ज्वलनशील: खिड़की खोलकर इस्तेमाल करो)।","sw.af_al":"एक ऐल्कोहॉल","sw.af_ac":"एक कार्बोक्सिलिक अम्ल","sw.af_es":"एक एस्टर","sw.af_ke":"एक कीटोन","sw.at1":"{n} कार्बन परमाणु","sw.atN":"{n} कार्बन परमाणु","sw.board":"बोर्ड पर: <b>{s}</b> का {m} g (ग्राम) का नमूना, {af} जिसमें {c} हैं।","sw.low":"(सबसे छोटे {fam} में {n} कार्बन होते हैं, इसलिए बोर्ड {n} लेता है।)","sw.idea":"अणु का ज़्यादातर हिस्सा कार्बन परमाणुओं की एक शृंखला है, यानी ढाँचा। <b>प्रकार्यात्मक समूह</b> (यहाँ {g}) वह छोटा हिस्सा है जो अभिक्रिया करता है और परिवार तय करता है: –OH ऐल्कोहॉल, –COOH अम्ल, –COO– एस्टर, C=O कीटोन।","sw.end_al":"ऐल्कोहॉल का नाम \"{suf}\" पर ख़त्म होता है।","sw.end_ac":"कार्बोक्सिलिक अम्ल का नाम \"{suf}\" पर ख़त्म होता है।","sw.end_es":"एस्टर का नाम \"{suf}\" पर ख़त्म होता है।","sw.end_ke":"कीटोन का नाम \"{suf}\" पर ख़त्म होता है।","sw.c1":"{n} कार्बन","sw.cN":"{n} कार्बन","sw.o1":"{n} ऑक्सीजन","sw.oN":"{n} ऑक्सीजन","sw.weigh":"एक मोल (अणुओं का एक बड़ा, तय पैकेट) तौलो: {c} × 12 + {h} हाइड्रोजन × 1 + {o} × 16 = <b>{mm} g</b>।","sw.mol":"तो {m} g ÷ {mm} = <b>{mol} मोल</b>। द्रव्यमान का {po}% ऑक्सीजन है; लंबी शृंखला यह हिस्सा छोटा कर देती है।","sw.molS":"तो {m} g ÷ {mm} = <b>{mol} मोल</b> (≈ {milli} मिलीमोल: मोल का हज़ारवाँ भाग)। द्रव्यमान का {po}% ऑक्सीजन है; लंबी शृंखला यह हिस्सा छोटा कर देती है।","sw.try":"करके देखो: \"कार्बन परमाणु\" स्लाइडर खींचो और देखो कि धूसर शृंखला बढ़ती है जबकि चमकता समूह वैसा ही रहता है, या परिवार बदलने के लिए दूसरा समूह चुनो।",
  "name":"प्रकार्यात्मक समूह (ऐल्कोहॉल, अम्ल, एस्टर)",
  "fsub":"प्रकार्यात्मक समूह कार्बनिक अणु का अभिक्रियाशील भाग है; एक ही समूह वाले अणु एक कुल बनाते हैं जिनका रसायन एक जैसा होता है",
  "idea":"कार्बन शृंखला ढाँचा है; प्रकार्यात्मक समूह तय करता है कि अणु कैसा व्यवहार करेगा। –OH से ऐल्कोहॉल, –COOH से कार्बोक्सिलिक अम्ल, –COO– से एस्टर और शृंखला के भीतर C=O से कीटोन बनता है। एक कार्बन जोड़ें तो उसी कुल का अगला सदस्य मिलता है: वही समूह, 14 ग्राम/मोल भारी।",
  "p.g":"प्रकार्यात्मक समूह","p.n":"कार्बन परमाणु","p.m":"नमूने का द्रव्यमान",
  "ex.sanit":"🧴 हैंड सैनिटाइज़र में ऐल्कोहॉल","ex.vinegar":"🍶 रसोई के सिरके में अम्ल","ex.fruit":"🍍 फलों की सुगंध में एस्टर","ex.remover":"💅 नेल पॉलिश रिमूवर में कीटोन",
  "fam.al":"ऐल्कोहॉल","fam.ac":"कार्बोक्सिलिक अम्ल","fam.es":"एस्टर","fam.ke":"कीटोन",
  "suf.al":"-ऑल","suf.ac":"-ओइक अम्ल","suf.es":"-ओएट","suf.ke":"-ओन",
  "v.fam":"कुल","v.G":"प्रकार्यात्मक समूह","v.F":"अणुसूत्र","v.S":"संघनित सूत्र","v.M":"मोलर द्रव्यमान","v.n":"नमूने में मात्रा","v.O":"द्रव्यमान में ऑक्सीजन","v.suf":"नाम का अंत","v.min":"ध्यान दें",
  "min":"सबसे छोटे {f} में {k} कार्बन परमाणु होते हैं, इसलिए बोर्ड {k} लेता है",
  "u.gmol":"{M} ग्राम/मोल","u.mol":"{n} मोल",
  "t1":"{S} ({F}) एक {f} है: इसका {G} समूह ही अभिक्रिया करता है, और हर {f} में यही समूह होता है।",
  "t2":"{m} ग्राम ÷ {M} ग्राम/मोल = {n} मोल। द्रव्यमान का {o} % ऑक्सीजन है; लंबी शृंखला यह हिस्सा घटाती है।",
  "t3.sanit":"पूछें: सैनिटाइज़र हाथ पर ठंडा क्यों लगता है और जल्दी क्यों उड़ जाता है? (एथेनॉल जल्दी वाष्पित होता है; –OH समूह इसे पानी में भी घुलाता है।)",
  "t3.vinegar":"पूछें: अम्ल का कौन-सा हाइड्रोजन खट्टापन देता है? (–COOH वाला H; यह H⁺ बनकर निकलता है, बाकी शृंखला नहीं।)",
  "t3.fruit":"पूछें: अम्ल की गंध तीखी और ऐल्कोहॉल की गंध शराब जैसी, फिर इनसे बना एस्टर फल जैसा क्यों महकता है? (नया समूह –COO– नए गुण देता है।)",
  "t3.remover":"पूछें: ऐसीटोन नेल पॉलिश घोल देता है पर पानी नहीं, क्यों? (इसका C=O समूह ध्रुवीय है, पर इसका कार्बन भाग पॉलिश को घोलता है।)",
  "t4.sanit":"हैंड सैनिटाइज़र में लगभग 60–80 % ऐल्कोहॉल (एथेनॉल या प्रोपेन-2-ऑल) होता है। यह ज्वलनशील है: आग से दूर रखें और कभी न पिएँ।",
  "t4.vinegar":"रसोई के सिरके में पानी में लगभग 4–5 % ऐसीटिक (एथेनॉइक) अम्ल होता है। खाद्य कारखाने अचार को सुरक्षित रखने में इसका उपयोग करते हैं।",
  "t4.fruit":"पके फल एस्टर बनाते हैं; कारखाने अम्ल और ऐल्कोहॉल से वही एस्टर बनाकर मिठाइयों और पेयों को स्वाद देते हैं।",
  "t4.remover":"ऐसीटोन (प्रोपेनोन) सबसे सरल कीटोन है। यह ज्वलनशील है और इसकी वाष्प जलन करती है: खिड़की खोलकर उपयोग करें।",
  "q1":"बोर्ड पर: {S} ({F}) के {m} ग्राम। इसका मोलर द्रव्यमान और मोल में मात्रा ज्ञात करें।",
  "a1":"M = {M} ग्राम/मोल, n = {n} मोल",
  "q2":"एक ऐल्कोहॉल में {c} कार्बन परमाणुओं की सीधी शृंखला है। इसका सूत्र लिखें और मोलर द्रव्यमान ज्ञात करें।",
  "s2a":"ऐल्कोहॉल का सामान्य सूत्र CₙH₂ₙ₊₁OH है: शृंखला पर एक –OH समूह।",
  "a2":"{F}, M = {M} ग्राम/मोल",
  "q3":"विद्यालय की प्रयोगशाला में {a} कार्बन परमाणुओं वाला अम्ल {b} कार्बन परमाणुओं वाले ऐल्कोहॉल से अभिक्रिया करके एस्टर और पानी बनाता है। एस्टर का अणुसूत्र और मोलर द्रव्यमान ज्ञात करें।",
  "s3a":"अम्ल + ऐल्कोहॉल → एस्टर + पानी: दोनों के कार्बन एस्टर में जुड़ जाते हैं।",
  "a3":"{F}, M = {M} ग्राम/मोल",
  "q4":"एक यौगिक {S} है। यह किस कुल का है और इसका नाम किस प्रकार समाप्त होता है?",
  "s4a":"समूह पहचानें: –OH → ऐल्कोहॉल, –COOH → अम्ल, –COO– → एस्टर, शृंखला के भीतर C=O → कीटोन।",
  "s4b":"इसमें {G} समूह है, इसलिए यह {f} है; नाम के अंत में {s} आता है।",
  "a4":"{f} (नाम के अंत में {s})",
  "c.grp":"{f}: समूह {G}","c.M":"M = {M} ग्राम/मोल","c.n":"n = {m} ÷ {M} = {n} मोल","c.C":"कार्बन {p} %","c.H":"हाइड्रोजन {p} %","c.O":"ऑक्सीजन {p} %"
 },
 te:{
   "sw.ex_sanit":"హ్యాండ్ శానిటైజర్ ఎక్కువగా ఆల్కహాల్ (మండే స్వభావం: దాన్ని ఎప్పుడూ తాగకు).","sw.ex_vinegar":"వెనిగర్ ఒక ఆమ్లం వల్ల పుల్లగా ఉంటుంది.","sw.ex_fruit":"మిఠాయిల్లో పండ్ల రుచి ఎస్టర్‌ల నుంచి వస్తుంది.","sw.ex_remover":"నెయిల్ పాలిష్ రిమూవర్ అసిటోన్, ఒక కీటోన్ (మండే స్వభావం: కిటికీ తెరిచి వాడు).","sw.af_al":"ఒక ఆల్కహాల్","sw.af_ac":"ఒక కార్బాక్సిలిక్ ఆమ్లం","sw.af_es":"ఒక ఎస్టర్","sw.af_ke":"ఒక కీటోన్","sw.at1":"{n} కార్బన్ పరమాణువు","sw.atN":"{n} కార్బన్ పరమాణువులు","sw.board":"బోర్డుపై: <b>{s}</b> అనే సమ్మేళనం {m} g (గ్రాములు) నమూనా, {c} ఉన్న {af}.","sw.low":"(అతి చిన్న {fam} అణువులో {n} కార్బన్‌లు ఉంటాయి, కాబట్టి బోర్డు {n} తీసుకుంటుంది.)","sw.idea":"అణువులో ఎక్కువ భాగం కార్బన్ పరమాణువుల గొలుసు, అదే అస్థిపంజరం. <b>ప్రమేయ సమూహం</b> (ఇక్కడ {g}) చర్య జరిపే చిన్న భాగం, అదే కుటుంబాన్ని నిర్ణయిస్తుంది: –OH ఆల్కహాల్, –COOH ఆమ్లం, –COO– ఎస్టర్, C=O కీటోన్.","sw.end_al":"ఆల్కహాల్ పేరు \"{suf}\" తో ముగుస్తుంది.","sw.end_ac":"కార్బాక్సిలిక్ ఆమ్లం పేరు \"{suf}\" తో ముగుస్తుంది.","sw.end_es":"ఎస్టర్ పేరు \"{suf}\" తో ముగుస్తుంది.","sw.end_ke":"కీటోన్ పేరు \"{suf}\" తో ముగుస్తుంది.","sw.c1":"{n} కార్బన్","sw.cN":"{n} కార్బన్‌లు","sw.o1":"{n} ఆక్సిజన్","sw.oN":"{n} ఆక్సిజన్‌లు","sw.weigh":"ఒక మోల్ (అణువుల పెద్ద, స్థిర పొట్లం) తూకం వేయి: {c} × 12 + {h} హైడ్రోజన్‌లు × 1 + {o} × 16 = <b>{mm} g</b>.","sw.mol":"కాబట్టి {m} g ÷ {mm} = <b>{mol} మోల్</b>. ద్రవ్యరాశిలో {po}% ఆక్సిజన్; పొడవైన గొలుసు ఆ వాటాను తగ్గిస్తుంది.","sw.molS":"కాబట్టి {m} g ÷ {mm} = <b>{mol} మోల్</b> (≈ {milli} మిల్లీమోల్‌లు: మోల్‌లో వెయ్యో వంతు). ద్రవ్యరాశిలో {po}% ఆక్సిజన్; పొడవైన గొలుసు ఆ వాటాను తగ్గిస్తుంది.","sw.try":"ప్రయత్నించు: \"కార్బన్ పరమాణువులు\" స్లైడర్‌ను లాగి, మెరిసే సమూహం అలాగే ఉండగా బూడిద గొలుసు పెరగడం చూడు, లేదా కుటుంబాన్ని మార్చడానికి వేరే సమూహం ఎంచుకో.",
  "name":"ప్రమేయ సమూహాలు (ఆల్కహాల్‌లు, ఆమ్లాలు, ఎస్టర్‌లు)",
  "fsub":"ప్రమేయ సమూహం కర్బన అణువులో చర్య జరిపే భాగం; ఒకే సమూహం ఉన్న అణువులు ఒకే రసాయన ధర్మాలున్న కుటుంబం అవుతాయి",
  "idea":"కార్బన్ గొలుసు అస్థిపంజరం; అణువు ఎలా ప్రవర్తిస్తుందో ప్రమేయ సమూహం నిర్ణయిస్తుంది. –OH ఉంటే ఆల్కహాల్, –COOH ఉంటే కార్బాక్సిలిక్ ఆమ్లం, –COO– ఉంటే ఎస్టర్, గొలుసు లోపల C=O ఉంటే కీటోన్. ఒక కార్బన్ కలిపితే అదే కుటుంబంలో తర్వాతి సభ్యుడు వస్తాడు: అదే సమూహం, 14 గ్రా/మోల్ ఎక్కువ.",
  "p.g":"ప్రమేయ సమూహం","p.n":"కార్బన్ పరమాణువులు","p.m":"నమూనా ద్రవ్యరాశి",
  "ex.sanit":"🧴 హ్యాండ్ శానిటైజర్‌లో ఆల్కహాల్","ex.vinegar":"🍶 వంటింటి వెనిగర్‌లో ఆమ్లం","ex.fruit":"🍍 పండ్ల సువాసనలో ఎస్టర్‌లు","ex.remover":"💅 నెయిల్ పాలిష్ రిమూవర్‌లో కీటోన్",
  "fam.al":"ఆల్కహాల్","fam.ac":"కార్బాక్సిలిక్ ఆమ్లం","fam.es":"ఎస్టర్","fam.ke":"కీటోన్",
  "suf.al":"-ఆల్","suf.ac":"-ఓయిక్ ఆమ్లం","suf.es":"-ఓయేట్","suf.ke":"-ఓన్",
  "v.fam":"కుటుంబం","v.G":"ప్రమేయ సమూహం","v.F":"అణు సూత్రం","v.S":"సంక్షిప్త సూత్రం","v.M":"మోలార్ ద్రవ్యరాశి","v.n":"నమూనాలో పరిమాణం","v.O":"ద్రవ్యరాశిలో ఆక్సిజన్","v.suf":"పేరు చివర","v.min":"గమనిక",
  "min":"అతి చిన్న {f}లో {k} కార్బన్ పరమాణువులు ఉంటాయి, కాబట్టి బోర్డు {k} తీసుకుంటుంది",
  "u.gmol":"{M} గ్రా/మోల్","u.mol":"{n} మోల్",
  "t1":"{S} ({F}) ఒక {f}: దానిలోని {G} సమూహమే చర్య జరుపుతుంది, ప్రతి {f}లో ఇదే సమూహం ఉంటుంది.",
  "t2":"{m} గ్రా ÷ {M} గ్రా/మోల్ = {n} మోల్. ద్రవ్యరాశిలో {o} % ఆక్సిజన్; గొలుసు పొడవైతే ఈ వాటా తగ్గుతుంది.",
  "t3.sanit":"అడగండి: శానిటైజర్ చేతికి చల్లగా ఎందుకు అనిపిస్తుంది, ఎందుకు త్వరగా ఆవిరైపోతుంది? (ఇథనాల్ త్వరగా బాష్పీభవనం చెందుతుంది; –OH సమూహం దాన్ని నీటిలో కలిసేలా చేస్తుంది.)",
  "t3.vinegar":"అడగండి: ఆమ్లంలో పులుపునిచ్చే హైడ్రోజన్ ఏది? (–COOH లోని H; అది H⁺గా విడిపోతుంది, మిగతా గొలుసు కాదు.)",
  "t3.fruit":"అడగండి: ఆమ్లం ఘాటుగా, ఆల్కహాల్ సారాయి వాసనగా ఉంటే, వాటితో తయారైన ఎస్టర్ పండ్ల వాసన ఎందుకు? (కొత్త సమూహం –COO– కొత్త ధర్మాలను ఇస్తుంది.)",
  "t3.remover":"అడగండి: నీరు కరిగించలేని నెయిల్ పాలిష్‌ను ఎసిటోన్ ఎందుకు కరిగిస్తుంది? (దాని C=O సమూహం ధ్రువం, కానీ దాని కార్బన్ భాగం పాలిష్‌ను కరిగిస్తుంది.)",
  "t4.sanit":"హ్యాండ్ శానిటైజర్‌లో సుమారు 60–80 % ఆల్కహాల్ (ఇథనాల్ లేదా ప్రొపేన్-2-ఆల్) ఉంటుంది. ఇది మండే పదార్థం: మంటకు దూరంగా ఉంచండి, ఎప్పుడూ తాగవద్దు.",
  "t4.vinegar":"వంటింటి వెనిగర్‌లో నీటిలో సుమారు 4–5 % ఎసిటిక్ (ఇథనోయిక్) ఆమ్లం ఉంటుంది. ఆహార కర్మాగారాలు ఊరగాయలు నిల్వ చేయడానికి దీన్ని వాడతాయి.",
  "t4.fruit":"పండిన పండ్లు ఎస్టర్‌లను తయారుచేస్తాయి; కర్మాగారాలు ఆమ్లం, ఆల్కహాల్‌తో అవే ఎస్టర్‌లు చేసి మిఠాయిలకు, పానీయాలకు రుచి ఇస్తాయి.",
  "t4.remover":"ఎసిటోన్ (ప్రొపనోన్) అతి సరళమైన కీటోన్. ఇది మండుతుంది, దాని ఆవిరి చికాకు పెడుతుంది: కిటికీ తెరిచి వాడండి.",
  "q1":"బోర్డుపై: {S} ({F}) {m} గ్రా. దాని మోలార్ ద్రవ్యరాశి, మోల్‌లలో పరిమాణం కనుగొనండి.",
  "a1":"M = {M} గ్రా/మోల్, n = {n} మోల్",
  "q2":"ఒక ఆల్కహాల్‌లో {c} కార్బన్ పరమాణువుల తిన్నని గొలుసు ఉంది. దాని సూత్రం రాసి మోలార్ ద్రవ్యరాశి కనుగొనండి.",
  "s2a":"ఆల్కహాల్‌ల సాధారణ సూత్రం CₙH₂ₙ₊₁OH: గొలుసుపై ఒక –OH సమూహం.",
  "a2":"{F}, M = {M} గ్రా/మోల్",
  "q3":"పాఠశాల ప్రయోగశాలలో {a} కార్బన్ పరమాణువుల ఆమ్లం {b} కార్బన్ పరమాణువుల ఆల్కహాల్‌తో చర్య జరిపి ఎస్టర్, నీరు ఏర్పడతాయి. ఎస్టర్ అణు సూత్రం, మోలార్ ద్రవ్యరాశి కనుగొనండి.",
  "s3a":"ఆమ్లం + ఆల్కహాల్ → ఎస్టర్ + నీరు: రెండింటి కార్బన్‌లు ఎస్టర్‌లో కలుస్తాయి.",
  "a3":"{F}, M = {M} గ్రా/మోల్",
  "q4":"ఒక సమ్మేళనం {S}. ఇది ఏ కుటుంబానికి చెందుతుంది, దాని పేరు ఎలా ముగుస్తుంది?",
  "s4a":"సమూహాన్ని గుర్తించండి: –OH → ఆల్కహాల్, –COOH → ఆమ్లం, –COO– → ఎస్టర్, గొలుసు లోపల C=O → కీటోన్.",
  "s4b":"దీనిలో {G} సమూహం ఉంది, కాబట్టి ఇది {f}; పేరు చివర {s} వస్తుంది.",
  "a4":"{f} (పేరు చివర {s})",
  "c.grp":"{f}: సమూహం {G}","c.M":"M = {M} గ్రా/మోల్","c.n":"n = {m} ÷ {M} = {n} మోల్","c.C":"కార్బన్ {p} %","c.H":"హైడ్రోజన్ {p} %","c.O":"ఆక్సిజన్ {p} %"
 },
 ta:{
   "sw.ex_sanit":"கை சுத்திகரிப்பான் பெரும்பாலும் ஆல்கஹால் (எளிதில் தீப்பற்றும்: அதை ஒருபோதும் குடிக்காதே).","sw.ex_vinegar":"வினிகர் ஒரு அமிலத்தால் புளிக்கிறது.","sw.ex_fruit":"இனிப்புகளில் பழச் சுவை எஸ்டர்களிலிருந்து வருகிறது.","sw.ex_remover":"நகப்பூச்சு நீக்கி அசிட்டோன், ஒரு கீட்டோன் (எளிதில் தீப்பற்றும்: ஜன்னலைத் திறந்து வைத்துப் பயன்படுத்து).","sw.af_al":"ஒரு ஆல்கஹால்","sw.af_ac":"ஒரு கார்பாக்சிலிக் அமிலம்","sw.af_es":"ஒரு எஸ்டர்","sw.af_ke":"ஒரு கீட்டோன்","sw.at1":"{n} கார்பன் அணு","sw.atN":"{n} கார்பன் அணுக்கள்","sw.board":"பலகையில்: <b>{s}</b> என்ற சேர்மத்தின் {m} g (கிராம்) மாதிரி, {c} கொண்ட {af}.","sw.low":"(மிகச் சிறிய {fam} மூலக்கூறில் {n} கார்பன்கள் உள்ளன, எனவே பலகை {n} என்ற எண்ணை எடுக்கிறது.)","sw.idea":"மூலக்கூறின் பெரும்பகுதி கார்பன் அணுக்களின் சங்கிலி, அதுவே எலும்புக்கூடு. <b>வினைச்செயல் தொகுதி</b> (இங்கே {g}) வினைபுரியும் சிறு பகுதி, அதுவே குடும்பத்தைத் தீர்மானிக்கிறது: –OH ஆல்கஹால், –COOH அமிலம், –COO– எஸ்டர், C=O கீட்டோன்.","sw.end_al":"ஆல்கஹாலின் பெயர் \"{suf}\" என்று முடிகிறது.","sw.end_ac":"கார்பாக்சிலிக் அமிலத்தின் பெயர் \"{suf}\" என்று முடிகிறது.","sw.end_es":"எஸ்டரின் பெயர் \"{suf}\" என்று முடிகிறது.","sw.end_ke":"கீட்டோனின் பெயர் \"{suf}\" என்று முடிகிறது.","sw.c1":"{n} கார்பன்","sw.cN":"{n} கார்பன்கள்","sw.o1":"{n} ஆக்சிஜன்","sw.oN":"{n} ஆக்சிஜன்கள்","sw.weigh":"ஒரு மோல் (மூலக்கூறுகளின் பெரிய, நிலையான பொதி) நிறுத்துப் பார்: {c} × 12 + {h} ஹைட்ரஜன்கள் × 1 + {o} × 16 = <b>{mm} g</b>.","sw.mol":"எனவே {m} g ÷ {mm} = <b>{mol} மோல்</b>. நிறையில் {po}% ஆக்சிஜன்; நீண்ட சங்கிலி அந்தப் பங்கைக் குறைக்கிறது.","sw.molS":"எனவே {m} g ÷ {mm} = <b>{mol} மோல்</b> (≈ {milli} மில்லிமோல்: ஒரு மோலில் ஆயிரத்தில் ஒரு பங்கு). நிறையில் {po}% ஆக்சிஜன்; நீண்ட சங்கிலி அந்தப் பங்கைக் குறைக்கிறது.","sw.try":"செய்து பார்: \"கார்பன் அணுக்கள்\" நழுவியை இழுத்து, ஒளிரும் தொகுதி அப்படியே இருக்கச் சாம்பல் சங்கிலி வளர்வதைப் பார், அல்லது குடும்பத்தை மாற்ற வேறு தொகுதியைத் தேர்ந்தெடு.",
  "name":"வினைச்செயல் தொகுதிகள் (ஆல்கஹால், அமிலம், எஸ்டர்)",
  "fsub":"வினைச்செயல் தொகுதி என்பது கரிம மூலக்கூறில் வினைபுரியும் பகுதி; ஒரே தொகுதி உள்ள மூலக்கூறுகள் ஒரே வேதிப்பண்புள்ள குடும்பமாகின்றன",
  "idea":"கார்பன் சங்கிலி எலும்புக்கூடு; மூலக்கூறு எப்படி நடந்துகொள்ளும் என்பதை வினைச்செயல் தொகுதி தீர்மானிக்கிறது. –OH இருந்தால் ஆல்கஹால், –COOH இருந்தால் கார்பாக்சிலிக் அமிலம், –COO– இருந்தால் எஸ்டர், சங்கிலிக்குள் C=O இருந்தால் கீட்டோன். ஒரு கார்பன் சேர்த்தால் அதே குடும்பத்தின் அடுத்த உறுப்பினர்: அதே தொகுதி, 14 கிராம்/மோல் கூடுதல்.",
  "p.g":"வினைச்செயல் தொகுதி","p.n":"கார்பன் அணுக்கள்","p.m":"மாதிரியின் நிறை",
  "ex.sanit":"🧴 கை சுத்திகரிப்பானில் ஆல்கஹால்","ex.vinegar":"🍶 சமையல் வினிகரில் அமிலம்","ex.fruit":"🍍 பழ மணத்தில் எஸ்டர்கள்","ex.remover":"💅 நகப்பூச்சு நீக்கியில் கீட்டோன்",
  "fam.al":"ஆல்கஹால்","fam.ac":"கார்பாக்சிலிக் அமிலம்","fam.es":"எஸ்டர்","fam.ke":"கீட்டோன்",
  "suf.al":"-ஆல்","suf.ac":"-ஓயிக் அமிலம்","suf.es":"-ஓயேட்","suf.ke":"-ஓன்",
  "v.fam":"குடும்பம்","v.G":"வினைச்செயல் தொகுதி","v.F":"மூலக்கூறு வாய்பாடு","v.S":"சுருக்க வாய்பாடு","v.M":"மோலார் நிறை","v.n":"மாதிரியில் அளவு","v.O":"நிறையில் ஆக்சிஜன்","v.suf":"பெயரின் முடிவு","v.min":"குறிப்பு",
  "min":"மிகச் சிறிய {f} இல் {k} கார்பன் அணுக்கள் உள்ளன, எனவே பலகை {k} ஐ எடுக்கிறது",
  "u.gmol":"{M} கிராம்/மோல்","u.mol":"{n} மோல்",
  "t1":"{S} ({F}) ஒரு {f}: அதன் {G} தொகுதியே வினைபுரிகிறது; ஒவ்வொரு {f} இலும் இதே தொகுதி உண்டு.",
  "t2":"{m} கிராம் ÷ {M} கிராம்/மோல் = {n} மோல். நிறையில் {o} % ஆக்சிஜன்; நீண்ட சங்கிலி இந்தப் பங்கைக் குறைக்கிறது.",
  "t3.sanit":"கேளுங்கள்: சுத்திகரிப்பான் கையில் ஏன் குளிர்ச்சியாக இருந்து விரைவில் மறைகிறது? (எத்தனால் விரைவில் ஆவியாகிறது; –OH தொகுதி அதை நீருடனும் கலக்கச் செய்கிறது.)",
  "t3.vinegar":"கேளுங்கள்: அமிலத்தில் புளிப்பைத் தரும் ஹைட்ரஜன் எது? (–COOH இல் உள்ள H; அது H⁺ ஆகப் பிரிகிறது, மீதிச் சங்கிலி அல்ல.)",
  "t3.fruit":"கேளுங்கள்: அமிலம் காரமான மணம், ஆல்கஹால் சாராய மணம்; அவற்றால் ஆன எஸ்டர் ஏன் பழ மணம்? (புதிய தொகுதி –COO– புதிய பண்புகளைத் தருகிறது.)",
  "t3.remover":"கேளுங்கள்: நீர் கரைக்காத நகப்பூச்சை அசிட்டோன் ஏன் கரைக்கிறது? (அதன் C=O தொகுதி முனைவுள்ளது, அதன் கார்பன் பகுதி பூச்சைக் கரைக்கிறது.)",
  "t4.sanit":"கை சுத்திகரிப்பானில் சுமார் 60–80 % ஆல்கஹால் (எத்தனால் அல்லது புரொப்பேன்-2-ஆல்) உள்ளது. இது தீப்பற்றக்கூடியது: நெருப்பிலிருந்து விலக்கி வையுங்கள், ஒருபோதும் குடிக்காதீர்கள்.",
  "t4.vinegar":"சமையல் வினிகரில் நீரில் சுமார் 4–5 % அசிட்டிக் (எத்தனாயிக்) அமிலம் உள்ளது. உணவுத் தொழிற்சாலைகள் ஊறுகாயைப் பாதுகாக்க இதைப் பயன்படுத்துகின்றன.",
  "t4.fruit":"பழுத்த பழங்கள் எஸ்டர்களை உருவாக்குகின்றன; தொழிற்சாலைகள் அமிலமும் ஆல்கஹாலும் கொண்டு அதே எஸ்டர்களைச் செய்து இனிப்புகளுக்கும் பானங்களுக்கும் சுவை சேர்க்கின்றன.",
  "t4.remover":"அசிட்டோன் (புரொப்பனோன்) மிக எளிய கீட்டோன். இது தீப்பற்றக்கூடியது, அதன் ஆவி எரிச்சல் தரும்: சன்னலைத் திறந்து பயன்படுத்துங்கள்.",
  "q1":"பலகையில்: {S} ({F}) {m} கிராம். அதன் மோலார் நிறையையும் மோல் அளவையும் காண்க.",
  "a1":"M = {M} கிராம்/மோல், n = {n} மோல்",
  "q2":"ஒரு ஆல்கஹாலில் {c} கார்பன் அணுக்களின் நேர் சங்கிலி உள்ளது. அதன் வாய்பாட்டை எழுதி மோலார் நிறையைக் காண்க.",
  "s2a":"ஆல்கஹால்களின் பொது வாய்பாடு CₙH₂ₙ₊₁OH: சங்கிலியில் ஒரு –OH தொகுதி.",
  "a2":"{F}, M = {M} கிராம்/மோல்",
  "q3":"பள்ளி ஆய்வகத்தில் {a} கார்பன் அணுக்கள் கொண்ட அமிலம் {b} கார்பன் அணுக்கள் கொண்ட ஆல்கஹாலுடன் வினைபுரிந்து எஸ்டரும் நீரும் உருவாகின்றன. எஸ்டரின் மூலக்கூறு வாய்பாட்டையும் மோலார் நிறையையும் காண்க.",
  "s3a":"அமிலம் + ஆல்கஹால் → எஸ்டர் + நீர்: இரண்டின் கார்பன்களும் எஸ்டரில் இணைகின்றன.",
  "a3":"{F}, M = {M} கிராம்/மோல்",
  "q4":"ஒரு சேர்மம் {S}. இது எந்தக் குடும்பம், அதன் பெயர் எப்படி முடியும்?",
  "s4a":"தொகுதியைக் கண்டறி: –OH → ஆல்கஹால், –COOH → அமிலம், –COO– → எஸ்டர், சங்கிலிக்குள் C=O → கீட்டோன்.",
  "s4b":"இதில் {G} தொகுதி உள்ளது, எனவே இது {f}; பெயர் {s} என முடியும்.",
  "a4":"{f} (பெயர் {s} என முடியும்)",
  "c.grp":"{f}: தொகுதி {G}","c.M":"M = {M} கிராம்/மோல்","c.n":"n = {m} ÷ {M} = {n} மோல்","c.C":"கார்பன் {p} %","c.H":"ஹைட்ரஜன் {p} %","c.O":"ஆக்சிஜன் {p} %"
 },
 kn:{
   "sw.ex_sanit":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ ಹೆಚ್ಚಾಗಿ ಆಲ್ಕೋಹಾಲ್ (ಬೇಗ ಹೊತ್ತಿಕೊಳ್ಳುತ್ತದೆ: ಅದನ್ನು ಎಂದಿಗೂ ಕುಡಿಯಬೇಡ).","sw.ex_vinegar":"ವಿನೆಗರ್ ಒಂದು ಆಮ್ಲದಿಂದಾಗಿ ಹುಳಿಯಾಗಿರುತ್ತದೆ.","sw.ex_fruit":"ಸಿಹಿತಿಂಡಿಗಳಲ್ಲಿನ ಹಣ್ಣಿನ ರುಚಿ ಎಸ್ಟರ್‌ಗಳಿಂದ ಬರುತ್ತದೆ.","sw.ex_remover":"ನೇಲ್ ಪಾಲಿಷ್ ರಿಮೂವರ್ ಅಸಿಟೋನ್, ಒಂದು ಕೀಟೋನ್ (ಬೇಗ ಹೊತ್ತಿಕೊಳ್ಳುತ್ತದೆ: ಕಿಟಕಿ ತೆರೆದಿಟ್ಟು ಬಳಸು).","sw.af_al":"ಒಂದು ಆಲ್ಕೋಹಾಲ್","sw.af_ac":"ಒಂದು ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ","sw.af_es":"ಒಂದು ಎಸ್ಟರ್","sw.af_ke":"ಒಂದು ಕೀಟೋನ್","sw.at1":"{n} ಕಾರ್ಬನ್ ಪರಮಾಣು","sw.atN":"{n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು","sw.board":"ಫಲಕದಲ್ಲಿ: <b>{s}</b> ಎಂಬ ಸಂಯುಕ್ತದ {m} g (ಗ್ರಾಂ) ಮಾದರಿ, {c} ಇರುವ {af}.","sw.low":"(ಅತಿ ಚಿಕ್ಕ {fam} ಅಣುವಿನಲ್ಲಿ {n} ಕಾರ್ಬನ್‌ಗಳಿವೆ, ಆದ್ದರಿಂದ ಫಲಕ {n} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.)","sw.idea":"ಅಣುವಿನ ಹೆಚ್ಚಿನ ಭಾಗ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿ, ಅದೇ ಅಸ್ಥಿಪಂಜರ. <b>ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು</b> (ಇಲ್ಲಿ {g}) ಕ್ರಿಯೆ ನಡೆಸುವ ಚಿಕ್ಕ ಭಾಗ, ಅದೇ ಕುಟುಂಬವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: –OH ಆಲ್ಕೋಹಾಲ್, –COOH ಆಮ್ಲ, –COO– ಎಸ್ಟರ್, C=O ಕೀಟೋನ್.","sw.end_al":"ಆಲ್ಕೋಹಾಲ್‌ನ ಹೆಸರು \"{suf}\" ಎಂದು ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.","sw.end_ac":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲದ ಹೆಸರು \"{suf}\" ಎಂದು ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.","sw.end_es":"ಎಸ್ಟರ್‌ನ ಹೆಸರು \"{suf}\" ಎಂದು ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.","sw.end_ke":"ಕೀಟೋನ್‌ನ ಹೆಸರು \"{suf}\" ಎಂದು ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.","sw.c1":"{n} ಕಾರ್ಬನ್","sw.cN":"{n} ಕಾರ್ಬನ್‌ಗಳು","sw.o1":"{n} ಆಕ್ಸಿಜನ್","sw.oN":"{n} ಆಕ್ಸಿಜನ್‌ಗಳು","sw.weigh":"ಒಂದು ಮೋಲ್ (ಅಣುಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ) ತೂಗು: {c} × 12 + {h} ಹೈಡ್ರೋಜನ್‌ಗಳು × 1 + {o} × 16 = <b>{mm} g</b>.","sw.mol":"ಆದ್ದರಿಂದ {m} g ÷ {mm} = <b>{mol} ಮೋಲ್</b>. ರಾಶಿಯಲ್ಲಿ {po}% ಆಕ್ಸಿಜನ್; ಉದ್ದವಾದ ಸರಪಳಿ ಆ ಪಾಲನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.","sw.molS":"ಆದ್ದರಿಂದ {m} g ÷ {mm} = <b>{mol} ಮೋಲ್</b> (≈ {milli} ಮಿಲಿಮೋಲ್: ಮೋಲ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ). ರಾಶಿಯಲ್ಲಿ {po}% ಆಕ್ಸಿಜನ್; ಉದ್ದವಾದ ಸರಪಳಿ ಆ ಪಾಲನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು\" ಸ್ಲೈಡರ್ ಎಳೆದು, ಹೊಳೆಯುವ ಗುಂಪು ಹಾಗೆಯೇ ಇರುವಾಗ ಬೂದು ಸರಪಳಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡು, ಅಥವಾ ಕುಟುಂಬ ಬದಲಿಸಲು ಬೇರೆ ಗುಂಪು ಆರಿಸು.",
  "name":"ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪುಗಳು (ಆಲ್ಕೋಹಾಲ್, ಆಮ್ಲ, ಎಸ್ಟರ್)",
  "fsub":"ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು ಸಾವಯವ ಅಣುವಿನಲ್ಲಿ ಕ್ರಿಯೆ ನಡೆಸುವ ಭಾಗ; ಒಂದೇ ಗುಂಪಿರುವ ಅಣುಗಳು ಒಂದೇ ರಾಸಾಯನಿಕ ಗುಣದ ಕುಟುಂಬವಾಗುತ್ತವೆ",
  "idea":"ಕಾರ್ಬನ್ ಸರಪಳಿ ಅಸ್ಥಿಪಂಜರ; ಅಣು ಹೇಗೆ ವರ್ತಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು ನಿರ್ಧರಿಸುತ್ತದೆ. –OH ಇದ್ದರೆ ಆಲ್ಕೋಹಾಲ್, –COOH ಇದ್ದರೆ ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ, –COO– ಇದ್ದರೆ ಎಸ್ಟರ್, ಸರಪಳಿಯೊಳಗೆ C=O ಇದ್ದರೆ ಕೀಟೋನ್. ಒಂದು ಕಾರ್ಬನ್ ಸೇರಿಸಿದರೆ ಅದೇ ಕುಟುಂಬದ ಮುಂದಿನ ಸದಸ್ಯ: ಅದೇ ಗುಂಪು, 14 ಗ್ರಾಂ/ಮೋಲ್ ಹೆಚ್ಚು.",
  "p.g":"ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು","p.n":"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು","p.m":"ಮಾದರಿಯ ರಾಶಿ",
  "ex.sanit":"🧴 ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿ ಆಲ್ಕೋಹಾಲ್","ex.vinegar":"🍶 ಅಡುಗೆ ಮನೆಯ ವಿನೆಗರ್‌ನಲ್ಲಿ ಆಮ್ಲ","ex.fruit":"🍍 ಹಣ್ಣಿನ ಸುವಾಸನೆಯಲ್ಲಿ ಎಸ್ಟರ್","ex.remover":"💅 ನೇಲ್ ಪಾಲಿಷ್ ರಿಮೂವರ್‌ನಲ್ಲಿ ಕೀಟೋನ್",
  "fam.al":"ಆಲ್ಕೋಹಾಲ್","fam.ac":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ","fam.es":"ಎಸ್ಟರ್","fam.ke":"ಕೀಟೋನ್",
  "suf.al":"-ಆಲ್","suf.ac":"-ಓಯಿಕ್ ಆಮ್ಲ","suf.es":"-ಓಯೇಟ್","suf.ke":"-ಓನ್",
  "v.fam":"ಕುಟುಂಬ","v.G":"ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು","v.F":"ಅಣು ಸೂತ್ರ","v.S":"ಸಂಕ್ಷಿಪ್ತ ಸೂತ್ರ","v.M":"ಮೋಲಾರ್ ರಾಶಿ","v.n":"ಮಾದರಿಯಲ್ಲಿನ ಪ್ರಮಾಣ","v.O":"ರಾಶಿಯಲ್ಲಿ ಆಮ್ಲಜನಕ","v.suf":"ಹೆಸರಿನ ಕೊನೆ","v.min":"ಗಮನಿಸಿ",
  "min":"ಅತಿ ಚಿಕ್ಕ {f}ನಲ್ಲಿ {k} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳಿವೆ, ಆದ್ದರಿಂದ ಫಲಕ {k} ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್","u.mol":"{n} ಮೋಲ್",
  "t1":"{S} ({F}) ಒಂದು {f}: ಅದರ {G} ಗುಂಪೇ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ, ಪ್ರತಿ {f}ನಲ್ಲೂ ಇದೇ ಗುಂಪು ಇರುತ್ತದೆ.",
  "t2":"{m} ಗ್ರಾಂ ÷ {M} ಗ್ರಾಂ/ಮೋಲ್ = {n} ಮೋಲ್. ರಾಶಿಯ {o} % ಆಮ್ಲಜನಕ; ಉದ್ದದ ಸರಪಳಿ ಈ ಪಾಲನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
  "t3.sanit":"ಕೇಳಿ: ಸ್ಯಾನಿಟೈಸರ್ ಕೈಗೆ ಏಕೆ ತಂಪಾಗಿ ಅನಿಸಿ ಬೇಗ ಮಾಯವಾಗುತ್ತದೆ? (ಎಥನಾಲ್ ಬೇಗ ಆವಿಯಾಗುತ್ತದೆ; –OH ಗುಂಪು ಅದನ್ನು ನೀರಿನಲ್ಲೂ ಬೆರೆಯುವಂತೆ ಮಾಡುತ್ತದೆ.)",
  "t3.vinegar":"ಕೇಳಿ: ಆಮ್ಲದಲ್ಲಿ ಹುಳಿ ಕೊಡುವ ಹೈಡ್ರೋಜನ್ ಯಾವುದು? (–COOH ನ H; ಅದು H⁺ ಆಗಿ ಬೇರ್ಪಡುತ್ತದೆ, ಉಳಿದ ಸರಪಳಿ ಅಲ್ಲ.)",
  "t3.fruit":"ಕೇಳಿ: ಆಮ್ಲ ಘಾಟು ವಾಸನೆ, ಆಲ್ಕೋಹಾಲ್ ಮದ್ಯದ ವಾಸನೆ; ಅವುಗಳಿಂದಾದ ಎಸ್ಟರ್ ಹಣ್ಣಿನ ವಾಸನೆ ಏಕೆ? (ಹೊಸ ಗುಂಪು –COO– ಹೊಸ ಗುಣಗಳನ್ನು ಕೊಡುತ್ತದೆ.)",
  "t3.remover":"ಕೇಳಿ: ನೀರು ಕರಗಿಸದ ನೇಲ್ ಪಾಲಿಷ್ ಅನ್ನು ಅಸಿಟೋನ್ ಏಕೆ ಕರಗಿಸುತ್ತದೆ? (ಅದರ C=O ಗುಂಪು ಧ್ರುವೀಯ, ಅದರ ಕಾರ್ಬನ್ ಭಾಗ ಪಾಲಿಷ್ ಅನ್ನು ಕರಗಿಸುತ್ತದೆ.)",
  "t4.sanit":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿ ಸುಮಾರು 60–80 % ಆಲ್ಕೋಹಾಲ್ (ಎಥನಾಲ್ ಅಥವಾ ಪ್ರೊಪೇನ್-2-ಆಲ್) ಇರುತ್ತದೆ. ಇದು ಸುಡುವಂಥದ್ದು: ಬೆಂಕಿಯಿಂದ ದೂರ ಇಡಿ, ಎಂದೂ ಕುಡಿಯಬೇಡಿ.",
  "t4.vinegar":"ಅಡುಗೆ ಮನೆಯ ವಿನೆಗರ್‌ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಸುಮಾರು 4–5 % ಅಸಿಟಿಕ್ (ಎಥನೋಯಿಕ್) ಆಮ್ಲ ಇರುತ್ತದೆ. ಆಹಾರ ಕಾರ್ಖಾನೆಗಳು ಉಪ್ಪಿನಕಾಯಿ ಕಾಪಾಡಲು ಇದನ್ನು ಬಳಸುತ್ತವೆ.",
  "t4.fruit":"ಮಾಗಿದ ಹಣ್ಣುಗಳು ಎಸ್ಟರ್‌ಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ; ಕಾರ್ಖಾನೆಗಳು ಆಮ್ಲ ಮತ್ತು ಆಲ್ಕೋಹಾಲ್‌ನಿಂದ ಅದೇ ಎಸ್ಟರ್ ಮಾಡಿ ಸಿಹಿ ಮತ್ತು ಪಾನೀಯಗಳಿಗೆ ರುಚಿ ಕೊಡುತ್ತವೆ.",
  "t4.remover":"ಅಸಿಟೋನ್ (ಪ್ರೊಪನೋನ್) ಅತಿ ಸರಳ ಕೀಟೋನ್. ಇದು ಸುಡುವಂಥದ್ದು, ಇದರ ಆವಿ ಕಿರಿಕಿರಿ ಮಾಡುತ್ತದೆ: ಕಿಟಕಿ ತೆರೆದು ಬಳಸಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {S} ({F}) {m} ಗ್ರಾಂ. ಅದರ ಮೋಲಾರ್ ರಾಶಿ ಮತ್ತು ಮೋಲ್‌ಗಳಲ್ಲಿ ಪ್ರಮಾಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"M = {M} ಗ್ರಾಂ/ಮೋಲ್, n = {n} ಮೋಲ್",
  "q2":"ಒಂದು ಆಲ್ಕೋಹಾಲ್‌ನಲ್ಲಿ {c} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ನೇರ ಸರಪಳಿ ಇದೆ. ಅದರ ಸೂತ್ರ ಬರೆದು ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"ಆಲ್ಕೋಹಾಲ್‌ಗಳ ಸಾಮಾನ್ಯ ಸೂತ್ರ CₙH₂ₙ₊₁OH: ಸರಪಳಿಯ ಮೇಲೆ ಒಂದು –OH ಗುಂಪು.",
  "a2":"{F}, M = {M} ಗ್ರಾಂ/ಮೋಲ್",
  "q3":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ {a} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಆಮ್ಲವು {b} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಆಲ್ಕೋಹಾಲ್‌ನೊಂದಿಗೆ ಕ್ರಿಯೆ ನಡೆಸಿ ಎಸ್ಟರ್ ಮತ್ತು ನೀರು ಆಗುತ್ತವೆ. ಎಸ್ಟರ್‌ನ ಅಣು ಸೂತ್ರ ಮತ್ತು ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಆಮ್ಲ + ಆಲ್ಕೋಹಾಲ್ → ಎಸ್ಟರ್ + ನೀರು: ಎರಡರ ಕಾರ್ಬನ್‌ಗಳೂ ಎಸ್ಟರ್‌ನಲ್ಲಿ ಸೇರುತ್ತವೆ.",
  "a3":"{F}, M = {M} ಗ್ರಾಂ/ಮೋಲ್",
  "q4":"ಒಂದು ಸಂಯುಕ್ತ {S}. ಇದು ಯಾವ ಕುಟುಂಬದ್ದು, ಇದರ ಹೆಸರು ಹೇಗೆ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ?",
  "s4a":"ಗುಂಪನ್ನು ಗುರುತಿಸಿ: –OH → ಆಲ್ಕೋಹಾಲ್, –COOH → ಆಮ್ಲ, –COO– → ಎಸ್ಟರ್, ಸರಪಳಿಯೊಳಗೆ C=O → ಕೀಟೋನ್.",
  "s4b":"ಇದರಲ್ಲಿ {G} ಗುಂಪು ಇದೆ, ಆದ್ದರಿಂದ ಇದು {f}; ಹೆಸರಿನ ಕೊನೆಯಲ್ಲಿ {s} ಬರುತ್ತದೆ.",
  "a4":"{f} (ಹೆಸರಿನ ಕೊನೆ {s})",
  "c.grp":"{f}: ಗುಂಪು {G}","c.M":"M = {M} ಗ್ರಾಂ/ಮೋಲ್","c.n":"n = {m} ÷ {M} = {n} ಮೋಲ್","c.C":"ಕಾರ್ಬನ್ {p} %","c.H":"ಹೈಡ್ರೋಜನ್ {p} %","c.O":"ಆಮ್ಲಜನಕ {p} %"
 }
}),
kw:{
  en:{law:["functional group","alcohol","carboxylic acid","carboxylic","ester","ketone","hydroxyl","homologous series of alcohols"],
    ex:{sanit:["sanitiser","sanitizer","ethanol","rubbing alcohol"],vinegar:["vinegar","acetic acid","ethanoic acid","pickle"],fruit:["pineapple","fruit flavour","fruit flavor","fruity smell","banana flavour","ethyl butanoate","esterification"],remover:["nail polish","polish remover","acetone","propanone"]},
    param:{g:["group"],n:["carbon"],m:["mass","sample"]},
    gal:["alcohol","ethanol","methanol","propanol","oh group"],gac:["carboxylic","acetic acid","ethanoic acid","vinegar","cooh"],ges:["ester","butanoate","ethanoate","acetate"],gke:["ketone","acetone","propanone"],
    carb:["carbon","c atom","c-atom"],gram:["gram"],rb:[]},
  es:{law:["grupo funcional","grupos funcionales","alcohol","ácido carboxílico","éster","cetona","hidroxilo"],
    ex:{sanit:["gel desinfectante","desinfectante de manos","etanol","alcohol en gel"],vinegar:["vinagre","ácido acético","ácido etanoico","encurtido"],fruit:["piña","sabor a fruta","olor a fruta","sabor a plátano","butanoato de etilo","esterificación"],remover:["quitaesmalte","esmalte de uñas","acetona","propanona"]},
    param:{g:["grupo"],n:["carbono"],m:["masa","muestra"]},
    gal:["alcohol","etanol","metanol","propanol"],gac:["carboxílico","ácido acético","ácido etanoico","vinagre"],ges:["éster","ésteres","butanoato","etanoato","acetato"],gke:["cetona","acetona","propanona"],
    carb:["carbono"],gram:["gramo"],rb:[]},
  hi:{law:["प्रकार्यात्मक समूह","क्रियात्मक समूह","ऐल्कोहॉल","एल्कोहल","कार्बोक्सिलिक","एस्टर","कीटोन"],
    ex:{sanit:["सैनिटाइज़र","सैनिटाइजर","एथेनॉल"],vinegar:["सिरका","सिरके","ऐसीटिक अम्ल","एथेनॉइक अम्ल"],fruit:["अनानास","फलों की सुगंध","फल जैसी गंध","एस्टरीकरण"],remover:["नेल पॉलिश","रिमूवर","ऐसीटोन","एसीटोन","प्रोपेनोन"]},
    param:{g:["समूह"],n:["कार्बन"],m:["द्रव्यमान"]},
    gal:["ऐल्कोहॉल","एल्कोहल","एथेनॉल"],gac:["कार्बोक्सिलिक","ऐसीटिक अम्ल","एथेनॉइक","सिरका","सिरके"],ges:["एस्टर"],gke:["कीटोन","ऐसीटोन","एसीटोन"],
    carb:["कार्बन"],gram:["ग्राम"],rb:["प्रकार्यात्मक समूह","क्रियात्मक समूह","कार्बोक्सिलिक","एस्टर","कीटोन","ऐसीटोन","एसीटोन"]},
  te:{law:["ప్రమేయ సమూహ","క్రియాత్మక సమూహ","ఆల్కహాల్","కార్బాక్సిలిక్","ఎస్టర్","కీటోన్"],
    ex:{sanit:["శానిటైజర్","ఇథనాల్"],vinegar:["వెనిగర్","ఎసిటిక్ ఆమ్ల","ఇథనోయిక్"],fruit:["అనాస","పండ్ల సువాసన","పండ్ల వాసన","ఎస్టరీకరణ"],remover:["నెయిల్ పాలిష్","రిమూవర్","ఎసిటోన్","ప్రొపనోన్"]},
    param:{g:["సమూహ"],n:["కార్బన్"],m:["ద్రవ్యరాశి"]},
    gal:["ఆల్కహాల్","ఇథనాల్"],gac:["కార్బాక్సిలిక్","ఎసిటిక్","వెనిగర్"],ges:["ఎస్టర్"],gke:["కీటోన్","ఎసిటోన్"],
    carb:["కార్బన్"],gram:["గ్రా"],rb:["ప్రమేయ సమూహ","క్రియాత్మక సమూహ","కార్బాక్సిలిక్","ఎస్టర్","కీటోన్","ఎసిటోన్"]},
  ta:{law:["வினைச்செயல் தொகுதி","வினை செயல் தொகுதி","ஆல்கஹால்","கார்பாக்சிலிக்","எஸ்டர்","கீட்டோன்"],
    ex:{sanit:["சுத்திகரிப்பான்","சானிடைசர்","எத்தனால்"],vinegar:["வினிகர்","அசிட்டிக் அமில","எத்தனாயிக்"],fruit:["அன்னாசி","பழ மண","பழச் சுவை","எஸ்டராக்க"],remover:["நகப்பூச்சு","நீக்கி","அசிட்டோன்","புரொப்பனோன்"]},
    param:{g:["தொகுதி"],n:["கார்பன்"],m:["நிறை"]},
    gal:["ஆல்கஹால்","எத்தனால்"],gac:["கார்பாக்சிலிக்","அசிட்டிக்","வினிகர்"],ges:["எஸ்டர்"],gke:["கீட்டோன்","அசிட்டோன்"],
    carb:["கார்பன்"],gram:["கிராம்"],rb:["வினைச்செயல் தொகுதி","வினை செயல் தொகுதி","கார்பாக்சிலிக்","எஸ்டர்","கீட்டோன்","அசிட்டோன்"]},
  kn:{law:["ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು","ಕ್ರಿಯಾ ಗುಂಪು","ಆಲ್ಕೋಹಾಲ್","ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್","ಎಸ್ಟರ್","ಕೀಟೋನ್"],
    ex:{sanit:["ಸ್ಯಾನಿಟೈಸರ್","ಎಥನಾಲ್"],vinegar:["ವಿನೆಗರ್","ಅಸಿಟಿಕ್ ಆಮ್ಲ","ಎಥನೋಯಿಕ್"],fruit:["ಅನಾನಸ್","ಹಣ್ಣಿನ ಸುವಾಸನೆ","ಹಣ್ಣಿನ ವಾಸನೆ","ಎಸ್ಟರೀಕರಣ"],remover:["ನೇಲ್ ಪಾಲಿಷ್","ರಿಮೂವರ್","ಅಸಿಟೋನ್","ಪ್ರೊಪನೋನ್"]},
    param:{g:["ಗುಂಪು"],n:["ಕಾರ್ಬನ್"],m:["ರಾಶಿ"]},
    gal:["ಆಲ್ಕೋಹಾಲ್","ಎಥನಾಲ್"],gac:["ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್","ಅಸಿಟಿಕ್","ವಿನೆಗರ್"],ges:["ಎಸ್ಟರ್"],gke:["ಕೀಟೋನ್","ಅಸಿಟೋನ್"],
    carb:["ಕಾರ್ಬನ್"],gram:["ಗ್ರಾಂ"],rb:["ಕ್ರಿಯಾತ್ಮಕ ಗುಂಪು","ಕ್ರಿಯಾ ಗುಂಪು","ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್","ಎಸ್ಟರ್","ಕೀಟೋನ್","ಅಸಿಟೋನ್"]}
}
});
})(window.TB);
