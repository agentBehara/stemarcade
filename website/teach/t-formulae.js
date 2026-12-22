// Writing Chemical Formulae: Valency & Ions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='formulae', tx=TB.tr(ID);
const J='⁠', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas so they never read as English words
const SUB='₀₁₂₃₄₅₆₇₈₉', sub=n=>String(n).split('').map(d=>SUB[+d]).join('');
// ions: [label, symbol, charge, mass in u, polyatomic?, atoms]
const CAT=[['Na⁺','Na',1,23,0,{Na:1}],['K⁺','K',1,39,0,{K:1}],['NH₄⁺','NH₄',1,18,1,{N:1,H:4}],['Ag⁺','Ag',1,108,0,{Ag:1}],['Mg²⁺','Mg',2,24,0,{Mg:1}],['Ca²⁺','Ca',2,40,0,{Ca:1}],
  ['Cu²⁺','Cu',2,63.5,0,{Cu:1}],['Zn²⁺','Zn',2,65,0,{Zn:1}],['Fe³⁺','Fe',3,56,0,{Fe:1}],['Al³⁺','Al',3,27,0,{Al:1}]].map(c=>[F(c[0]),F(c[1])].concat(c.slice(2)));
const AN=[['Cl⁻','Cl',1,35.5,0,{Cl:1}],['OH⁻','OH',1,17,1,{O:1,H:1}],['NO₃⁻','NO₃',1,62,1,{N:1,O:3}],['HCO₃⁻','HCO₃',1,61,1,{H:1,C:1,O:3}],['O²⁻','O',2,16,0,{O:1}],
  ['S²⁻','S',2,32,0,{S:1}],['SO₄²⁻','SO₄',2,96,1,{S:1,O:4}],['CO₃²⁻','CO₃',2,60,1,{C:1,O:3}],['PO₄³⁻','PO₄',3,95,1,{P:1,O:4}]].map(c=>[F(c[0]),F(c[1])].concat(c.slice(2)));
const CL=CAT.map(c=>c[0]), AL=AN.map(a=>a[0]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const part=(ion,k)=>k===1?ion[1]:ion[4]?'('+ion[1]+')'+sub(k):ion[1]+sub(k);
const build=(C,A)=>{ const g=gcd(C[2],A[2]), x=A[2]/g, y=C[2]/g; return {x,y,f:part(C,x)+part(A,y),M:x*C[3]+y*A[3],at:x*Object.values(C[5]).reduce((s,v)=>s+v,0)+y*Object.values(A[5]).reduce((s,v)=>s+v,0)}; };
const MOL=[['H₂O','2 × 1 + 16',18],['CO₂','12 + 2 × 16',44],['NH₃','14 + 3 × 1',17],['CH₄','12 + 4 × 1',16],['H₂SO₄','2 × 1 + 32 + 4 × 16',98],['C₆H₁₂O₆','6 × 12 + 12 × 1 + 6 × 16',180],['C₂H₅OH','2 × 12 + 6 × 1 + 16',46]];
const VAL=[['Al₂O₃','Al','O',2,3,2,3],['FeCl₃','Fe','Cl',1,1,3,3],['Cu₂O','Cu','O',2,2,1,1],['CaCl₂','Ca','Cl',1,1,2,2],['N₂O₅','N','O',2,2,5,5],['P₂O₅','P','O',2,2,5,5],['SnO₂','Sn','O',2,1,2,4]];
const ATM=[['He',1,'mono'],['Ar',1,'mono'],['O₂',2,'di'],['N₂',2,'di'],['O₃',3,'tri'],['P₄',4,'tetra'],['S₈',8,'poly']];
const fixDef=d=>{ Object.values(d.i18n).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); })); return d; };
const ions=p=>[CAT[Math.max(0,CL.indexOf(p.cat))],AN[Math.max(0,AL.indexOf(p.an))]];
TB.topic(fixDef({
id:ID, subj:'chem', ord:80,
hint:[],
route:[{re:'criss-?cross|writ(e|ing) (the )?(chemical )?formula|chemical formulae?|formula (of|for) (the )?(compound|salt)|valenc|formula mass|formula unit|atomicity|fórmula química|valencia', kw:'rb', s:12}],
formula:'charges add to zero:  x × (+a) + y × (−b) = 0',
params:{ cat:{l:'p.cat',choice:CL}, an:{l:'p.an',choice:AL}, n:{l:'p.n',u:'',min:1,max:12,step:1} },
examples:[
  {id:'salt',set:{cat:CL[0],an:AL[0],n:4}},
  {id:'chalk',set:{cat:CL[5],an:AL[7],n:3}},
  {id:'pan',set:{cat:CL[9],an:AL[4],n:2}},
  {id:'fert',set:{cat:CL[2],an:AL[6],n:2}},
  {id:'antacid',set:{cat:CL[4],an:AL[1],n:3}},
  {id:'bone',set:{cat:CL[5],an:AL[8],n:1}}
],
calc(p){ const [C,A]=ions(p), b=build(C,A), n=Math.round(p.n); return Object.assign(b,{C,A,n,F:F(b.f)}); },
vals(p,r){ return [[tx('v.ions'),r.C[0]+' + '+r.A[0]],[tx('v.f'),r.F],[tx('v.M'),fmt(r.M)+' u'],[tx('v.ratio'),r.x+' : '+r.y],
  [tx('v.units',{n:r.n}),tx('v.cnt',{c:r.n*r.x,a:r.n*r.y,t:r.n*r.at})]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), cn=S('c'+Math.max(0,CL.indexOf(p.cat))), an=S('a'+Math.max(0,AL.indexOf(p.an))), a=r.C[2], b=r.A[2], out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['salt','chalk','pan','fert','antacid','bone'].includes(ex.id)?S('i.'+ex.id):'')+' '+S('built',{cn,C:r.C[0],an,A:r.A[0]}));
  out.push(S('idea'));
  out.push(S('charges',{Cn:cn.replace(/^./,c=>c.toUpperCase()),a,an,b}));
  out.push(S('cancel',{x:r.x,a,xa:r.x*a,y:r.y,b,yb:r.y*b,F:r.F,cn,an})+((r.C[4]&&r.x>1)||(r.A[4]&&r.y>1)?' '+S('br'):''));
  out.push(S(r.n>1?'unitsN':'units1',{n:r.n,F:r.F,nx:r.n*r.x,ny:r.n*r.y,at:r.n*r.at}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{c:r.C[0],a:r.C[2],an:r.A[0],b:r.A[2],x:r.x,y:r.y,f:r.F}),tx('t2'),tx('t3'),tx('t4.'+ex.id),tx('t5',{n:r.n,f:r.F,c:r.n*r.x,a:r.n*r.y,t:r.n*r.at,M:fmt(r.M*r.n)}),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const fin=t>=999, e=fin?1:clamp(((t%6)-0.6)/2.4,0,1), s=e*e*(3-2*e);
  const panel=(x,y,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x,y,w,h,14); c.fill(); };
  const BL='#42a5f5', PK='#ec407a';
  // ---- left: criss-cross ----
  panel(20,30,450,300);
  c.textAlign='center'; c.textBaseline='middle';
  const xs=[150,340], ys=105;
  [[r.C,BL,xs[0]],[r.A,PK,xs[1]]].forEach(([I,col,x])=>{ c.fillStyle=col; rr(c,x-70,ys-34,140,68,14); c.fill(); c.fillStyle='#10131f'; c.font='800 30px '+CF; c.fillText(I[0],x,ys+2,130); });
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx('c.val'),245,160,200);
  [[r.C[2],xs[0]],[r.A[2],xs[1]]].forEach(([v,x])=>{ c.fillStyle=THEME.gold; c.font='800 26px '+CF; c.fillText(String(v),x,188); });
  // crossing arrows: the cation's valency goes under the anion, the anion's under the cation
  const ax0=xs[0]+16, ax1=xs[1]-16; c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,5]);
  c.beginPath(); c.moveTo(ax0,200); c.lineTo(ax0+(ax1-ax0)*s,200+50*s); c.stroke(); c.beginPath(); c.moveTo(ax1,200); c.lineTo(ax1+(ax0-ax1)*s,200+50*s); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.ink; c.font='800 34px '+CF; c.globalAlpha=0.3+0.7*s; c.fillText(r.F,245,285,420); c.globalAlpha=1;
  if(r.x!==r.A[2]||r.y!==r.C[2]) label(c,tx('c.simp',{a:r.A[2],b:r.C[2]}),245,318,THEME.muted,12);
  // ---- right: n formula units as ions ----
  panel(490,30,450,300); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.fillText(tx('c.units',{n:r.n,f:r.F}),715,52,420);
  const per=r.x+r.y, cols=r.n<=4?2:r.n<=9?3:4, rows=Math.ceil(r.n/cols), cw=430/cols, ch=Math.min(80,250/rows), rad=clamp(Math.min(cw/(per*2.4),ch/3),5,16);
  for(let u=0;u<r.n;u++){ const ux=500+(u%cols)*cw+cw/2, uy=78+Math.floor(u/cols)*ch+ch/2, show=fin||u<Math.ceil(r.n*clamp((t%6)/3,0.1,1));
    if(!show) continue; c.strokeStyle=THEME.grid; c.lineWidth=1; rr(c,ux-cw/2+4,uy-ch/2+3,cw-8,ch-6,8); c.stroke();
    for(let i=0;i<per;i++){ const isC=i<r.x, x=ux+(i-(per-1)/2)*rad*2.3, y=uy+1.5*Math.sin(t*3+u+i);
      c.fillStyle=isC?BL:PK; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); if(rad>=10){ c.fillStyle='#10131f'; c.font='800 '+Math.round(rad*0.9)+'px '+CF; c.fillText(isC?'+':'−',x,y+1); } } }
  // ---- bottom: charge balance and formula mass ----
  panel(20,350,920,170);
  const pos=r.x*r.C[2], bw=Math.min(380,pos*60), mid=480;
  c.fillStyle=BL; rr(c,mid-bw-6,380,bw,28,8); c.fill(); c.fillStyle=PK; rr(c,mid+6,380,bw,28,8); c.fill();
  c.fillStyle='#10131f'; c.font='800 15px '+CF; c.fillText(tx('c.pos',{x:r.x,a:r.C[2],s:pos}),mid-bw/2-6,394,Math.max(60,bw-8)); c.fillText(tx('c.neg',{y:r.y,b:r.A[2],s:pos}),mid+bw/2+6,394,Math.max(60,bw-8));
  label(c,tx('c.zero'),mid,430,THEME.good,15);
  label(c,tx('c.mass',{f:r.F,x:r.x,mc:r.C[3],y:r.y,ma:r.A[3],M:fmt(r.M)}),mid,470,THEME.ink,16);
  label(c,tx('c.key'),mid,502,THEME.muted,12);
},
problems(p,r){ const ion=(n)=>tx('v.cnt',{c:n*r.x,a:n*r.y,t:n*r.at});
  const cur={from:true,q:tx('q1',{n:r.n,c:r.C[0],an:r.A[0]}),steps:[tx('s1a',{a:r.C[2],b:r.A[2],x:r.x,y:r.y}),tx('s1b',{f:r.F}),`M = ${r.x} × ${r.C[3]} + ${r.y} × ${r.A[3]} = ${fmt(r.M)} u`,tx('s1d',{n:r.n,k:ion(r.n)})],
    ans:r.F+' · '+fmt(r.M)+' u · '+ion(r.n)};
  const C=pick(CAT), A=pick(AN), b=build(C,A);
  const q2={q:tx('q2',{c:C[0],an:A[0]}),steps:[tx('s1a',{a:C[2],b:A[2],x:b.x,y:b.y}),tx('s1b',{f:F(b.f)})],ans:F(b.f)};
  const [mf,ms,mv]=pick(MOL);
  const q3={q:tx('q3',{f:F(mf)}),steps:[tx('s3a'),`${F(mf)}: ${ms} = ${mv} u`],ans:mv+' u'};
  const [vf,ve,vo,nx,ny,vy,vx]=pick(VAL);
  const q4={q:tx('q4',{f:F(vf),x:ve}),steps:[tx('s4a',{o:vo,v:vy}),tx('s4b',{x:ve,ny,v:vy,nx,r:vx})],ans:String(vx)};
  const [af,an,ak]=pick(ATM);
  const q5={q:tx('q5',{f:F(af)}),steps:[tx('s5a'),tx('s5b',{f:F(af),n:an,k:tx('at.'+ak)})],ans:an+' · '+tx('at.'+ak)};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const v=nums.filter(n=>!n.kind&&n.v>=1&&n.v<=12&&Number.isInteger(n.v)); if(v[0]){ setP('n',v[0].v,tx('p.n')+' = '+v[0].v); v[0].kind='used'; } },
tests:[
  ["en","write the formula of table salt: 4 formula units of sodium chloride","salt",{"cat":CL[0],"an":AL[0],"n":4}],
  ["en","chalk is calcium carbonate: write the chemical formula, 3 formula units","chalk",{"cat":CL[5],"an":AL[7],"n":3}],
  ["en","oxide layer on an aluminium pan: criss-cross formula of aluminium oxide, 2 units","pan",{"cat":CL[9],"an":AL[4],"n":2}],
  ["en","fertiliser ammonium sulphate: write the formula with valency, 2 units","fert",{"cat":CL[2],"an":AL[6],"n":2}],
  ["en","milk of magnesia antacid: formula of magnesium hydroxide, 3 formula units","antacid",{"cat":CL[4],"an":AL[1],"n":3}],
  ["en","bones contain calcium phosphate: write its chemical formula","bone",{"cat":CL[5],"an":AL[8],"n":1}],
  ["es","fórmula química del óxido de aluminio de una sartén, 2 unidades","pan",{"cat":CL[9],"an":AL[4],"n":2}],
  ["es","fórmula química del sulfato de amonio, fertilizante, 2 unidades","fert",{"cat":CL[2],"an":AL[6],"n":2}],
  ["hi","खाने का नमक सोडियम क्लोराइड का रासायनिक सूत्र, 4 सूत्र इकाइयाँ","salt",{"cat":CL[0],"an":AL[0],"n":4}],
  ["hi","मिल्क ऑफ़ मैग्नीशिया: मैग्नीशियम हाइड्रॉक्साइड का रासायनिक सूत्र, 3 इकाइयाँ","antacid",{"cat":CL[4],"an":AL[1],"n":3}],
  ["te","సుద్ద కాల్షియం కార్బొనేట్: రసాయన ఫార్ములా రాయండి, 3 యూనిట్లు","chalk",{"cat":CL[5],"an":AL[7],"n":3}],
  ["te","ఎముకల్లో కాల్షియం ఫాస్ఫేట్: రసాయన ఫార్ములా, సంయోజకత","bone",{"cat":CL[5],"an":AL[8],"n":1}],
  ["ta","அலுமினியப் பாத்திரத்தின் அலுமினியம் ஆக்சைடு: வேதி வாய்ப்பாடு எழுதுக, 2 அலகுகள்","pan",{"cat":CL[9],"an":AL[4],"n":2}],
  ["ta","சமையல் உப்பு சோடியம் குளோரைடு: வேதி வாய்ப்பாடு, 4 அலகுகள்","salt",{"cat":CL[0],"an":AL[0],"n":4}],
  ["kn","ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್ ಗೊಬ್ಬರ: ರಾಸಾಯನಿಕ ಸೂತ್ರ ಬರೆಯಿರಿ, 2 ಘಟಕಗಳು","fert",{"cat":CL[2],"an":AL[6],"n":2}],
  ["kn","ಮೂಳೆಗಳಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಫಾಸ್ಫೇಟ್: ರಾಸಾಯನಿಕ ಸೂತ್ರ, ವೇಲೆನ್ಸಿ","bone",{"cat":CL[5],"an":AL[8],"n":1}]
],
i18n:{
 en:{
  "sw.c0":"sodium","sw.c1":"potassium","sw.c2":"ammonium","sw.c3":"silver","sw.c4":"magnesium","sw.c5":"calcium","sw.c6":"copper","sw.c7":"zinc","sw.c8":"iron","sw.c9":"aluminium","sw.a0":"chloride","sw.a1":"hydroxide","sw.a2":"nitrate","sw.a3":"hydrogencarbonate","sw.a4":"oxide","sw.a5":"sulphide","sw.a6":"sulphate","sw.a7":"carbonate","sw.a8":"phosphate","sw.i.salt":"Table salt in the kitchen is a compound.","sw.i.chalk":"Chalk on the blackboard is a compound.","sw.i.pan":"An aluminium pan has a thin protective coat.","sw.i.fert":"Farmers spread a fertiliser on crops.","sw.i.antacid":"Milk of magnesia is a medicine for extra stomach acid (for real stomach pain, see a doctor).","sw.i.bone":"Bones and teeth are made of a hard compound.","sw.built":"On the board it is built from {cn} ions ({C}) and {an} ions ({A}).","sw.idea":"An <b>ion</b> is an atom (or small group) with a + or − charge. A compound has no charge overall, so the charges must <b>cancel</b>, like a balanced see-saw.","sw.charges":"{Cn} has charge +{a}; {an} has charge −{b}.","sw.cancel":"To cancel: {x} × (+{a}) = +{xa}, and {y} × (−{b}) = −{yb}. Total: 0. So the formula is <b>{F}</b>: {x} {cn} for every {y} {an}.","sw.br":"Brackets show that the whole group is used more than once.","sw.units1":"{n} unit of {F} holds {nx} + {ny} ions, with {at} atoms in all.","sw.unitsN":"{n} units of {F} hold {nx} + {ny} ions, with {at} atoms in all.","sw.try":"Try it: pick another negative ion and watch the blue (+) and pink (−) ions regroup.",
  "name":"Writing Chemical Formulae: Valency & Ions","short":"criss-cross: Al³⁺ + O²⁻ → Al₂O₃",
  "fsub":"the positive and negative charges must add up to zero",
  "idea":"A compound is neutral, so its positive and negative charges must cancel. Swap the valencies (criss-cross), simplify to the smallest whole-number ratio, and put brackets round a polyatomic ion used more than once.",
  "p.cat":"positive ion (cation)","p.an":"negative ion (anion)","p.n":"formula units shown",
  "ex.salt":"🧂 Table salt in the kitchen","ex.chalk":"🏫 Chalk on the blackboard","ex.pan":"🍳 Oxide layer on an aluminium pan","ex.fert":"🌾 Ammonium sulphate fertiliser","ex.antacid":"💊 Milk of magnesia antacid","ex.bone":"🦴 Calcium phosphate in bones",
  "v.ions":"ions","v.f":"formula","v.M":"formula mass","v.ratio":"cations : anions","v.units":"in {n} formula units","v.cnt":"{c} cations, {a} anions, {t} atoms",
  "t1":"{c} has a charge of +{a} and {an} has −{b}. To balance: {x} × (+{a}) + {y} × (−{b}) = 0, so the formula is {f}.",
  "t2":"Criss-cross method: write each ion's valency, swap them to become the subscripts of the other ion, then cancel any common factor (Mg₂O₂ → MgO). A subscript 1 is not written.",
  "t3":"Ask: why is it CaO and not Ca₂O₂? (A formula shows the smallest whole-number ratio of ions.) And why does (NH₄)₂SO₄ need brackets? (The subscript 2 belongs to the whole NH₄⁺ ion.)",
  "t4.salt":"Table salt, NaCl: one Na⁺ for each Cl⁻, because both have valency 1. A salt crystal is a huge 3-D grid of these ions, not separate molecules.",
  "t4.chalk":"Chalk, limestone and marble are calcium carbonate, CaCO₃: Ca²⁺ and CO₃²⁻ have equal charges, so the ratio is 1 : 1.",
  "t4.pan":"An aluminium pan is protected by a thin layer of aluminium oxide, Al₂O₃: two Al³⁺ (+6) balance three O²⁻ (−6). The same oxide is in bauxite ore and in rubies.",
  "t4.fert":"Ammonium sulphate, (NH₄)₂SO₄, gives crops nitrogen and sulphur. NH₄⁺ is a polyatomic ion, so two of them go in brackets.",
  "t4.antacid":"Milk of magnesia is magnesium hydroxide, Mg(OH)₂: one Mg²⁺ needs two OH⁻. It neutralises extra stomach acid.",
  "t4.bone":"Bones and teeth are mostly calcium phosphate, Ca₃(PO₄)₂: three Ca²⁺ (+6) balance two PO₄³⁻ (−6).",
  "t5":"{n} formula units of {f}: {c} cations, {a} anions and {t} atoms in all; total mass {M} u.",
  "t6":"Valency is the combining capacity of an atom. H has 1, O has 2, N has 3, C has 4: so water is H₂O, ammonia NH₃, methane CH₄ and carbon dioxide CO₂. Covalent molecules follow valency too.",
  "t7":"Molecules and atomicity: the number of atoms in one molecule. He and Ar are monatomic, O₂ and N₂ diatomic, O₃ triatomic, P₄ tetratomic, S₈ polyatomic.",
  "t8":"Atomic masses are measured in atomic mass units (u): 1 u is 1/12 of the mass of a carbon-12 atom. H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5. Formula mass = sum of the atomic masses.",
  "c.val":"valency (charge)","c.simp":"simplified from {a} : {b}","c.units":"{n} × {f}","c.pos":"{x} × (+{a}) = +{s}","c.neg":"{y} × (−{b}) = −{s}","c.zero":"total charge = 0: neutral",
  "c.mass":"{f}: {x} × {mc} + {y} × {ma} = {M} u","c.key":"blue = cation (+) · pink = anion (−)",
  "q1":"On the board: {n} formula units of the compound of {c} and {an}. Write its formula, find its formula mass and count the ions.",
  "s1a":"Charges +{a} and −{b}: criss-cross and simplify → {x} : {y}",
  "s1b":"Formula: {f}",
  "s1d":"{n} units: {k}",
  "q2":"Write the formula of the compound formed by {c} and {an}.",
  "q3":"Find the molecular mass of {f} (H = 1, C = 12, N = 14, O = 16, S = 32).",
  "s3a":"Add the atomic masses of all the atoms in one molecule.",
  "q4":"What is the valency of {x} in {f}?",
  "s4a":"{o} has valency {v}.",
  "s4b":"Charges must balance: {x} = {ny} × {v} ÷ {nx} = {r}",
  "q5":"What is the atomicity of {f}?",
  "s5a":"Atomicity = number of atoms in one molecule.",
  "s5b":"{f} has {n} atom(s): {k}",
  "at.mono":"monatomic","at.di":"diatomic","at.tri":"triatomic","at.tetra":"tetratomic","at.poly":"polyatomic"
 },
 es:{
  "sw.c0":"sodio","sw.c1":"potasio","sw.c2":"amonio","sw.c3":"plata","sw.c4":"magnesio","sw.c5":"calcio","sw.c6":"cobre","sw.c7":"zinc","sw.c8":"hierro","sw.c9":"aluminio","sw.a0":"cloruro","sw.a1":"hidróxido","sw.a2":"nitrato","sw.a3":"hidrogenocarbonato","sw.a4":"óxido","sw.a5":"sulfuro","sw.a6":"sulfato","sw.a7":"carbonato","sw.a8":"fosfato","sw.i.salt":"La sal de mesa de la cocina es un compuesto.","sw.i.chalk":"La tiza de la pizarra es un compuesto.","sw.i.pan":"Una sartén de aluminio tiene una fina capa protectora.","sw.i.fert":"Los agricultores echan un fertilizante en los cultivos.","sw.i.antacid":"La leche de magnesia es un medicamento para el exceso de ácido del estómago (si de verdad te duele el estómago, ve al médico).","sw.i.bone":"Los huesos y los dientes están hechos de un compuesto duro.","sw.built":"En el tablero está formado por iones de {cn} ({C}) e iones {an} ({A}).","sw.idea":"Un <b>ion</b> es un átomo (o un grupo pequeño) con carga + o −. Un compuesto no tiene carga en total, así que las cargas deben <b>anularse</b>, como un balancín equilibrado.","sw.charges":"{Cn}: carga +{a}; {an}: carga −{b}.","sw.cancel":"Para anularlas: {x} × (+{a}) = +{xa}, y {y} × (−{b}) = −{yb}. Total: 0. Así que la fórmula es <b>{F}</b>: {x} de {cn} por cada {y} de {an}.","sw.br":"Los paréntesis muestran que el grupo entero se usa más de una vez.","sw.units1":"{n} unidad de {F} tiene {nx} + {ny} iones, con {at} átomos en total.","sw.unitsN":"{n} unidades de {F} tienen {nx} + {ny} iones, con {at} átomos en total.","sw.try":"Pruébalo: elige otro ion negativo y mira cómo se reagrupan los iones azules (+) y rosas (−).",
  "name":"Escribir fórmulas químicas: valencia e iones","short":"cruce: Al³⁺ + O²⁻ → Al₂O₃",
  "fsub":"las cargas positivas y negativas deben sumar cero",
  "idea":"Un compuesto es neutro, así que sus cargas positivas y negativas deben anularse. Se cruzan las valencias, se simplifica a la menor proporción entera y se ponen paréntesis a un ion poliatómico que aparece más de una vez.",
  "p.cat":"ion positivo (catión)","p.an":"ion negativo (anión)","p.n":"unidades fórmula mostradas",
  "ex.salt":"🧂 Sal de mesa en la cocina","ex.chalk":"🏫 Tiza en la pizarra","ex.pan":"🍳 Capa de óxido en una sartén de aluminio","ex.fert":"🌾 Fertilizante de sulfato de amonio","ex.antacid":"💊 Leche de magnesia, antiácido","ex.bone":"🦴 Fosfato de calcio en los huesos",
  "v.ions":"iones","v.f":"fórmula","v.M":"masa fórmula","v.ratio":"cationes : aniones","v.units":"en {n} unidades fórmula","v.cnt":"{c} cationes, {a} aniones, {t} átomos",
  "t1":"{c} tiene carga +{a} y {an} tiene −{b}. Para equilibrar: {x} × (+{a}) + {y} × (−{b}) = 0, así que la fórmula es {f}.",
  "t2":"Método del cruce: escribe la valencia de cada ion, pásalas como subíndice del otro ion y simplifica si hay un factor común (Mg₂O₂ → MgO). El subíndice 1 no se escribe.",
  "t3":"Pregunta: ¿por qué es CaO y no Ca₂O₂? (La fórmula muestra la menor proporción entera de iones.) ¿Y por qué (NH₄)₂SO₄ lleva paréntesis? (El subíndice 2 es de todo el ion NH₄⁺.)",
  "t4.salt":"Sal de mesa, NaCl: un Na⁺ por cada Cl⁻, porque los dos tienen valencia 1. Un cristal de sal es una enorme red 3D de estos iones, no moléculas sueltas.",
  "t4.chalk":"La tiza, la caliza y el mármol son carbonato de calcio, CaCO₃: Ca²⁺ y CO₃²⁻ tienen cargas iguales, así que la proporción es 1 : 1.",
  "t4.pan":"Una sartén de aluminio está protegida por una capa fina de óxido de aluminio, Al₂O₃: dos Al³⁺ (+6) equilibran tres O²⁻ (−6). El mismo óxido está en la bauxita y en los rubíes.",
  "t4.fert":"El sulfato de amonio, (NH₄)₂SO₄, aporta nitrógeno y azufre a los cultivos. NH₄⁺ es un ion poliatómico, por eso los dos van entre paréntesis.",
  "t4.antacid":"La leche de magnesia es hidróxido de magnesio, Mg(OH)₂: un Mg²⁺ necesita dos OH⁻. Neutraliza el exceso de ácido del estómago.",
  "t4.bone":"Los huesos y los dientes son sobre todo fosfato de calcio, Ca₃(PO₄)₂: tres Ca²⁺ (+6) equilibran dos PO₄³⁻ (−6).",
  "t5":"{n} unidades fórmula de {f}: {c} cationes, {a} aniones y {t} átomos en total; masa total {M} u.",
  "t6":"La valencia es la capacidad de combinación de un átomo. H tiene 1, O tiene 2, N tiene 3, C tiene 4: por eso el agua es H₂O, el amoníaco NH₃, el metano CH₄ y el dióxido de carbono CO₂. Las moléculas covalentes también la siguen.",
  "t7":"Moléculas y atomicidad: el número de átomos de una molécula. He y Ar son monoatómicos, O₂ y N₂ diatómicos, O₃ triatómico, P₄ tetraatómico, S₈ poliatómico.",
  "t8":"Las masas atómicas se miden en unidades de masa atómica (u): 1 u es 1/12 de la masa de un átomo de carbono 12. H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5. Masa fórmula = suma de las masas atómicas.",
  "c.val":"valencia (carga)","c.simp":"simplificado de {a} : {b}","c.units":"{n} × {f}","c.pos":"{x} × (+{a}) = +{s}","c.neg":"{y} × (−{b}) = −{s}","c.zero":"carga total = 0: neutro",
  "c.mass":"{f}: {x} × {mc} + {y} × {ma} = {M} u","c.key":"azul = catión (+) · rosa = anión (−)",
  "q1":"En la pizarra: {n} unidades fórmula del compuesto de {c} y {an}. Escribe su fórmula, halla su masa fórmula y cuenta los iones.",
  "s1a":"Cargas +{a} y −{b}: cruza y simplifica → {x} : {y}",
  "s1b":"Fórmula: {f}",
  "s1d":"{n} unidades: {k}",
  "q2":"Escribe la fórmula del compuesto formado por {c} y {an}.",
  "q3":"Halla la masa molecular del {f} (H = 1, C = 12, N = 14, O = 16, S = 32).",
  "s3a":"Suma las masas atómicas de todos los átomos de una molécula.",
  "q4":"¿Cuál es la valencia del {x} en {f}?",
  "s4a":"El {o} tiene valencia {v}.",
  "s4b":"Las cargas se equilibran: {x} = {ny} × {v} ÷ {nx} = {r}",
  "q5":"¿Cuál es la atomicidad del {f}?",
  "s5a":"Atomicidad = número de átomos de una molécula.",
  "s5b":"{f} tiene {n} átomo(s): {k}",
  "at.mono":"monoatómica","at.di":"diatómica","at.tri":"triatómica","at.tetra":"tetraatómica","at.poly":"poliatómica"
 },
 hi:{
  "sw.c0":"सोडियम","sw.c1":"पोटैशियम","sw.c2":"अमोनियम","sw.c3":"सिल्वर","sw.c4":"मैग्नीशियम","sw.c5":"कैल्सियम","sw.c6":"कॉपर","sw.c7":"ज़िंक","sw.c8":"आयरन","sw.c9":"ऐलुमिनियम","sw.a0":"क्लोराइड","sw.a1":"हाइड्रॉक्साइड","sw.a2":"नाइट्रेट","sw.a3":"हाइड्रोजन कार्बोनेट","sw.a4":"ऑक्साइड","sw.a5":"सल्फाइड","sw.a6":"सल्फेट","sw.a7":"कार्बोनेट","sw.a8":"फॉस्फेट","sw.i.salt":"रसोई का खाने का नमक एक यौगिक है।","sw.i.chalk":"ब्लैकबोर्ड का चॉक एक यौगिक है।","sw.i.pan":"ऐलुमिनियम के बर्तन पर एक पतली रक्षक परत होती है।","sw.i.fert":"किसान फ़सलों पर उर्वरक डालते हैं।","sw.i.antacid":"मिल्क ऑफ़ मैग्नीशिया पेट के ज़्यादा अम्ल की दवा है (पेट में सच में दर्द हो तो डॉक्टर को दिखाइए)।","sw.i.bone":"हड्डियाँ और दाँत एक कठोर यौगिक से बने हैं।","sw.built":"बोर्ड पर यह {cn} आयनों ({C}) और {an} आयनों ({A}) से बना है।","sw.idea":"<b>आयन</b> वह परमाणु (या छोटा समूह) है जिस पर + या − आवेश हो। यौगिक पर कुल कोई आवेश नहीं होता, इसलिए आवेशों को एक-दूसरे को <b>निरस्त</b> करना होता है, जैसे संतुलित सी-सॉ।","sw.charges":"{Cn} का आवेश +{a} है; {an} का आवेश −{b} है।","sw.cancel":"निरस्त करने के लिए: {x} × (+{a}) = +{xa}, और {y} × (−{b}) = −{yb}। कुल: 0। इसलिए सूत्र <b>{F}</b> है: हर {y} {an} के लिए {x} {cn}।","sw.br":"कोष्ठक बताते हैं कि पूरा समूह एक से ज़्यादा बार इस्तेमाल हुआ है।","sw.units1":"{F} की {n} इकाई में {nx} + {ny} आयन हैं, कुल {at} परमाणु।","sw.unitsN":"{F} की {n} इकाइयों में {nx} + {ny} आयन हैं, कुल {at} परमाणु।","sw.try":"करके देखिए: कोई दूसरा ऋण आयन चुनिए और नीले (+) और गुलाबी (−) आयनों को फिर से समूह बनाते देखिए।",
  "name":"रासायनिक सूत्र लिखना: संयोजकता और आयन","short":"क्रॉस विधि: Al³⁺ + O²⁻ → Al₂O₃",
  "fsub":"धनात्मक और ऋणात्मक आवेशों का योग शून्य होना चाहिए",
  "idea":"यौगिक उदासीन होता है, इसलिए उसके धन और ऋण आवेश एक-दूसरे को निरस्त करते हैं। संयोजकताओं की अदला-बदली कीजिए (क्रॉस विधि), सबसे छोटे पूर्ण-संख्या अनुपात तक सरल कीजिए, और एक से अधिक बार आने वाले बहुपरमाणुक आयन पर कोष्ठक लगाइए।",
  "p.cat":"धनायन","p.an":"ऋणायन","p.n":"दिखाई गई सूत्र इकाइयाँ",
  "ex.salt":"🧂 रसोई में खाने का नमक","ex.chalk":"🏫 श्यामपट्ट पर चॉक","ex.pan":"🍳 एल्युमिनियम कड़ाही पर ऑक्साइड परत","ex.fert":"🌾 अमोनियम सल्फेट उर्वरक","ex.antacid":"💊 मिल्क ऑफ़ मैग्नीशिया प्रतिअम्ल","ex.bone":"🦴 हड्डियों में कैल्शियम फ़ॉस्फ़ेट",
  "v.ions":"आयन","v.f":"सूत्र","v.M":"सूत्र द्रव्यमान","v.ratio":"धनायन : ऋणायन","v.units":"{n} सूत्र इकाइयों में","v.cnt":"{c} धनायन, {a} ऋणायन, {t} परमाणु",
  "t1":"{c} का आवेश +{a} और {an} का −{b} है। संतुलन के लिए: {x} × (+{a}) + {y} × (−{b}) = 0, इसलिए सूत्र {f} है।",
  "t2":"क्रॉस विधि: हर आयन की संयोजकता लिखिए, उन्हें अदल-बदल कर दूसरे आयन का पादांक बनाइए, फिर उभयनिष्ठ गुणनखंड काटिए (Mg₂O₂ → Mg⁠O)। पादांक 1 नहीं लिखा जाता।",
  "t3":"पूछिए: Ca⁠O क्यों, Ca₂O₂ क्यों नहीं? (सूत्र आयनों का सबसे छोटा पूर्ण-संख्या अनुपात दिखाता है।) और (NH₄)₂SO₄ में कोष्ठक क्यों? (पादांक 2 पूरे NH₄⁺ आयन का है।)",
  "t4.salt":"खाने का नमक, Na⁠Cl: हर Cl⁻ के लिए एक Na⁺, क्योंकि दोनों की संयोजकता 1 है। नमक का क्रिस्टल इन आयनों का विशाल त्रिविमीय जाल है, अलग अणु नहीं।",
  "t4.chalk":"चॉक, चूना पत्थर और संगमरमर कैल्शियम कार्बोनेट, CaCO₃ हैं: Ca²⁺ और CO₃²⁻ के आवेश बराबर हैं, इसलिए अनुपात 1 : 1 है।",
  "t4.pan":"एल्युमिनियम की कड़ाही एल्युमिनियम ऑक्साइड, Al₂O₃ की पतली परत से सुरक्षित रहती है: दो Al³⁺ (+6) तीन O²⁻ (−6) को संतुलित करते हैं। यही ऑक्साइड बॉक्साइट अयस्क और माणिक में है।",
  "t4.fert":"अमोनियम सल्फेट, (NH₄)₂SO₄, फसलों को नाइट्रोजन और सल्फर देता है। NH₄⁺ बहुपरमाणुक आयन है, इसलिए दोनों कोष्ठक में जाते हैं।",
  "t4.antacid":"मिल्क ऑफ़ मैग्नीशिया मैग्नीशियम हाइड्रॉक्साइड, Mg(OH)₂ है: एक Mg²⁺ को दो OH⁻ चाहिए। यह पेट के अतिरिक्त अम्ल को उदासीन करता है।",
  "t4.bone":"हड्डियाँ और दाँत मुख्यतः कैल्शियम फ़ॉस्फ़ेट, Ca₃(PO₄)₂ हैं: तीन Ca²⁺ (+6) दो PO₄³⁻ (−6) को संतुलित करते हैं।",
  "t5":"{f} की {n} सूत्र इकाइयाँ: कुल {c} धनायन, {a} ऋणायन और {t} परमाणु; कुल द्रव्यमान {M} u।",
  "t6":"संयोजकता परमाणु की संयोजन क्षमता है। H की 1, O की 2, N की 3, C की 4: इसलिए जल H₂O, अमोनिया NH₃, मीथेन CH₄ और कार्बन डाइऑक्साइड CO₂ है। सहसंयोजक अणु भी संयोजकता मानते हैं।",
  "t7":"अणु और परमाणुकता: एक अणु में परमाणुओं की संख्या। He और Ar एकपरमाणुक, O₂ और N₂ द्विपरमाणुक, O₃ त्रिपरमाणुक, P₄ चतुष्परमाणुक, S₈ बहुपरमाणुक।",
  "t8":"परमाणु द्रव्यमान परमाणु द्रव्यमान इकाई (u) में मापे जाते हैं: 1 u कार्बन-12 परमाणु के द्रव्यमान का 1/12 है। H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5। सूत्र द्रव्यमान = परमाणु द्रव्यमानों का योग।",
  "c.val":"संयोजकता (आवेश)","c.simp":"{a} : {b} से सरल किया","c.units":"{n} × {f}","c.pos":"{x} × (+{a}) = +{s}","c.neg":"{y} × (−{b}) = −{s}","c.zero":"कुल आवेश = 0: उदासीन",
  "c.mass":"{f}: {x} × {mc} + {y} × {ma} = {M} u","c.key":"नीला = धनायन (+) · गुलाबी = ऋणायन (−)",
  "q1":"बोर्ड पर: {c} और {an} से बने यौगिक की {n} सूत्र इकाइयाँ। उसका सूत्र लिखिए, सूत्र द्रव्यमान ज्ञात कीजिए और आयन गिनिए।",
  "s1a":"आवेश +{a} और −{b}: क्रॉस करके सरल कीजिए → {x} : {y}",
  "s1b":"सूत्र: {f}",
  "s1d":"{n} इकाइयाँ: {k}",
  "q2":"{c} और {an} से बने यौगिक का सूत्र लिखिए।",
  "q3":"{f} का आण्विक द्रव्यमान ज्ञात कीजिए (H = 1, C = 12, N = 14, O = 16, S = 32)।",
  "s3a":"एक अणु के सभी परमाणुओं के परमाणु द्रव्यमान जोड़िए।",
  "q4":"{f} में {x} की संयोजकता क्या है?",
  "s4a":"{o} की संयोजकता {v} है।",
  "s4b":"आवेश संतुलित होने चाहिए: {x} = {ny} × {v} ÷ {nx} = {r}",
  "q5":"{f} की परमाणुकता क्या है?",
  "s5a":"परमाणुकता = एक अणु में परमाणुओं की संख्या।",
  "s5b":"{f} में {n} परमाणु: {k}",
  "at.mono":"एकपरमाणुक","at.di":"द्विपरमाणुक","at.tri":"त्रिपरमाणुक","at.tetra":"चतुष्परमाणुक","at.poly":"बहुपरमाणुक"
 },
 te:{
  "sw.c0":"సోడియం","sw.c1":"పొటాషియం","sw.c2":"అమ్మోనియం","sw.c3":"సిల్వర్","sw.c4":"మెగ్నీషియం","sw.c5":"కాల్షియం","sw.c6":"కాపర్","sw.c7":"జింక్","sw.c8":"ఐరన్","sw.c9":"అల్యూమినియం","sw.a0":"క్లోరైడ్","sw.a1":"హైడ్రాక్సైడ్","sw.a2":"నైట్రేట్","sw.a3":"హైడ్రోజన్ కార్బోనేట్","sw.a4":"ఆక్సైడ్","sw.a5":"సల్ఫైడ్","sw.a6":"సల్ఫేట్","sw.a7":"కార్బోనేట్","sw.a8":"ఫాస్ఫేట్","sw.i.salt":"వంటింట్లోని వంట ఉప్పు ఒక సమ్మేళనం.","sw.i.chalk":"నల్లబల్లపై వాడే సుద్దముక్క ఒక సమ్మేళనం.","sw.i.pan":"అల్యూమినియం పాత్రపై పలుచని రక్షణ పొర ఉంటుంది.","sw.i.fert":"రైతులు పంటలపై ఎరువు చల్లుతారు.","sw.i.antacid":"మిల్క్ ఆఫ్ మెగ్నీషియా కడుపులో అధిక ఆమ్లానికి మందు (నిజంగా కడుపు నొప్పి ఉంటే డాక్టర్‌ను కలవండి).","sw.i.bone":"ఎముకలు, పళ్లు ఒక గట్టి సమ్మేళనంతో తయారయ్యాయి.","sw.built":"బోర్డు మీద ఇది {cn} అయాన్లు ({C}), {an} అయాన్లు ({A}) తో తయారైంది.","sw.idea":"<b>అయాన్</b> అంటే + లేదా − ఆవేశం ఉన్న పరమాణువు (లేదా చిన్న సమూహం). సమ్మేళనానికి మొత్తం మీద ఆవేశం ఉండదు, కాబట్టి ఆవేశాలు ఒకదాన్నొకటి <b>రద్దు</b> చేసుకోవాలి, సమతూకంలో ఉన్న ఉయ్యాల బల్లలా.","sw.charges":"{Cn} ఆవేశం +{a}; {an} ఆవేశం −{b}.","sw.cancel":"రద్దు చేయడానికి: {x} × (+{a}) = +{xa}, {y} × (−{b}) = −{yb}. మొత్తం: 0. కాబట్టి ఫార్ములా <b>{F}</b>: ప్రతి {y} {an} కి {x} {cn}.","sw.br":"మొత్తం సమూహం ఒకసారి కంటే ఎక్కువ వాడినట్లు బ్రాకెట్లు చూపిస్తాయి.","sw.units1":"{F} యొక్క {n} యూనిట్‌లో {nx} + {ny} అయాన్లు, మొత్తం {at} పరమాణువులు ఉన్నాయి.","sw.unitsN":"{F} యొక్క {n} యూనిట్లలో {nx} + {ny} అయాన్లు, మొత్తం {at} పరమాణువులు ఉన్నాయి.","sw.try":"ప్రయత్నించండి: మరో ఋణ అయాన్‌ను ఎంచుకుని నీలి (+), గులాబీ (−) అయాన్లు మళ్లీ జట్టు కట్టడం చూడండి.",
  "name":"రసాయన ఫార్ములాలు రాయడం: సంయోజకత, అయాన్లు","short":"అడ్డ గుణకారం: Al³⁺ + O²⁻ → Al₂O₃",
  "fsub":"ధన, ఋణ ఆవేశాల మొత్తం సున్నా కావాలి",
  "idea":"సమ్మేళనం తటస్థం, కాబట్టి దాని ధన, ఋణ ఆవేశాలు రద్దవ్వాలి. సంయోజకతలను అడ్డంగా మార్చండి, అతి చిన్న పూర్ణసంఖ్య నిష్పత్తికి సూక్ష్మీకరించండి, ఒకటి కంటే ఎక్కువసార్లు వచ్చే బహుపరమాణుక అయాన్‌కు బ్రాకెట్ పెట్టండి.",
  "p.cat":"ధన అయాన్ (కాటయాన్)","p.an":"ఋణ అయాన్ (ఆనయాన్)","p.n":"చూపిన ఫార్ములా యూనిట్లు",
  "ex.salt":"🧂 వంటగదిలో ఉప్పు","ex.chalk":"🏫 నల్లబల్లపై సుద్ద","ex.pan":"🍳 అల్యూమినియం బాణలిపై ఆక్సైడ్ పొర","ex.fert":"🌾 అమ్మోనియం సల్ఫేట్ ఎరువు","ex.antacid":"💊 మిల్క్ ఆఫ్ మెగ్నీషియా యాంటాసిడ్","ex.bone":"🦴 ఎముకల్లో కాల్షియం ఫాస్ఫేట్",
  "v.ions":"అయాన్లు","v.f":"ఫార్ములా","v.M":"ఫార్ములా ద్రవ్యరాశి","v.ratio":"కాటయాన్లు : ఆనయాన్లు","v.units":"{n} ఫార్ములా యూనిట్లలో","v.cnt":"{c} కాటయాన్లు, {a} ఆనయాన్లు, {t} పరమాణువులు",
  "t1":"{c} ఆవేశం +{a}, {an} ఆవేశం −{b}. సమతుల్యం కోసం: {x} × (+{a}) + {y} × (−{b}) = 0, కాబట్టి ఫార్ములా {f}.",
  "t2":"అడ్డ గుణకార పద్ధతి: ప్రతి అయాన్ సంయోజకత రాసి, వాటిని మార్చి మరొక అయాన్ కింది సంఖ్యగా పెట్టండి, ఉమ్మడి కారణాంకం ఉంటే కొట్టేయండి (Mg₂O₂ → Mg⁠O). కింది సంఖ్య 1 రాయరు.",
  "t3":"అడగండి: Ca₂O₂ కాకుండా Ca⁠O ఎందుకు? (ఫార్ములా అయాన్ల అతి చిన్న పూర్ణసంఖ్య నిష్పత్తిని చూపుతుంది.) (NH₄)₂SO₄ కు బ్రాకెట్ ఎందుకు? (కింది సంఖ్య 2 మొత్తం NH₄⁺ అయాన్‌ది.)",
  "t4.salt":"ఉప్పు, Na⁠Cl: ప్రతి Cl⁻ కి ఒక Na⁺, ఎందుకంటే రెండింటి సంయోజకత 1. ఉప్పు స్ఫటికం ఈ అయాన్ల భారీ త్రిమితీయ జాలకం, విడి అణువులు కావు.",
  "t4.chalk":"సుద్ద, సున్నపురాయి, పాలరాయి కాల్షియం కార్బొనేట్, CaCO₃: Ca²⁺, CO₃²⁻ ఆవేశాలు సమానం, కాబట్టి నిష్పత్తి 1 : 1.",
  "t4.pan":"అల్యూమినియం బాణలిని అల్యూమినియం ఆక్సైడ్, Al₂O₃ పలుచని పొర కాపాడుతుంది: రెండు Al³⁺ (+6) మూడు O²⁻ (−6) ను సమతుల్యం చేస్తాయి. ఇదే ఆక్సైడ్ బాక్సైట్ ఖనిజం, కెంపుల్లో ఉంటుంది.",
  "t4.fert":"అమ్మోనియం సల్ఫేట్, (NH₄)₂SO₄, పంటలకు నైట్రోజన్, సల్ఫర్ ఇస్తుంది. NH₄⁺ బహుపరమాణుక అయాన్, కాబట్టి రెండూ బ్రాకెట్‌లో.",
  "t4.antacid":"మిల్క్ ఆఫ్ మెగ్నీషియా అంటే మెగ్నీషియం హైడ్రాక్సైడ్, Mg(OH)₂: ఒక Mg²⁺ కి రెండు OH⁻ కావాలి. ఇది కడుపులోని అదనపు ఆమ్లాన్ని తటస్థీకరిస్తుంది.",
  "t4.bone":"ఎముకలు, దంతాలు ముఖ్యంగా కాల్షియం ఫాస్ఫేట్, Ca₃(PO₄)₂: మూడు Ca²⁺ (+6) రెండు PO₄³⁻ (−6) ను సమతుల్యం చేస్తాయి.",
  "t5":"{f} యొక్క {n} ఫార్ములా యూనిట్లు: మొత్తం {c} కాటయాన్లు, {a} ఆనయాన్లు, {t} పరమాణువులు; మొత్తం ద్రవ్యరాశి {M} u.",
  "t6":"సంయోజకత అంటే పరమాణువు సంయోగ సామర్థ్యం. H కి 1, O కి 2, N కి 3, C కి 4: అందుకే నీరు H₂O, అమ్మోనియా NH₃, మీథేన్ CH₄, కార్బన్ డయాక్సైడ్ CO₂. సమయోజనీయ అణువులు కూడా సంయోజకతను పాటిస్తాయి.",
  "t7":"అణువులు, పరమాణుకత: ఒక అణువులోని పరమాణువుల సంఖ్య. He, Ar ఏకపరమాణుక, O₂, N₂ ద్విపరమాణుక, O₃ త్రిపరమాణుక, P₄ చతుర్పరమాణుక, S₈ బహుపరమాణుక.",
  "t8":"పరమాణు ద్రవ్యరాశులను పరమాణు ద్రవ్యరాశి ప్రమాణాల్లో (u) కొలుస్తారు: 1 u అంటే కార్బన్-12 పరమాణువు ద్రవ్యరాశిలో 1/12. H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5. ఫార్ములా ద్రవ్యరాశి = పరమాణు ద్రవ్యరాశుల మొత్తం.",
  "c.val":"సంయోజకత (ఆవేశం)","c.simp":"{a} : {b} నుండి సూక్ష్మీకరించారు","c.units":"{n} × {f}","c.pos":"{x} × (+{a}) = +{s}","c.neg":"{y} × (−{b}) = −{s}","c.zero":"మొత్తం ఆవేశం = 0: తటస్థం",
  "c.mass":"{f}: {x} × {mc} + {y} × {ma} = {M} u","c.key":"నీలం = కాటయాన్ (+) · గులాబీ = ఆనయాన్ (−)",
  "q1":"బోర్డుపై: {c}, {an} లతో ఏర్పడిన సమ్మేళనం {n} ఫార్ములా యూనిట్లు. దాని ఫార్ములా రాసి, ఫార్ములా ద్రవ్యరాశి కనుగొని, అయాన్లను లెక్కించండి.",
  "s1a":"ఆవేశాలు +{a}, −{b}: అడ్డంగా మార్చి సూక్ష్మీకరించండి → {x} : {y}",
  "s1b":"ఫార్ములా: {f}",
  "s1d":"{n} యూనిట్లు: {k}",
  "q2":"{c}, {an} లతో ఏర్పడే సమ్మేళనం ఫార్ములా రాయండి.",
  "q3":"{f} అణు ద్రవ్యరాశి కనుగొనండి (H = 1, C = 12, N = 14, O = 16, S = 32).",
  "s3a":"ఒక అణువులోని అన్ని పరమాణువుల పరమాణు ద్రవ్యరాశులు కలపండి.",
  "q4":"{f} లో {x} సంయోజకత ఎంత?",
  "s4a":"{o} సంయోజకత {v}.",
  "s4b":"ఆవేశాలు సమతుల్యం కావాలి: {x} = {ny} × {v} ÷ {nx} = {r}",
  "q5":"{f} పరమాణుకత ఎంత?",
  "s5a":"పరమాణుకత = ఒక అణువులోని పరమాణువుల సంఖ్య.",
  "s5b":"{f} లో {n} పరమాణువు(లు): {k}",
  "at.mono":"ఏకపరమాణుక","at.di":"ద్విపరమాణుక","at.tri":"త్రిపరమాణుక","at.tetra":"చతుర్పరమాణుక","at.poly":"బహుపరమాణుక"
 },
 ta:{
  "sw.c0":"சோடியம்","sw.c1":"பொட்டாசியம்","sw.c2":"அம்மோனியம்","sw.c3":"சில்வர்","sw.c4":"மெக்னீசியம்","sw.c5":"கால்சியம்","sw.c6":"காப்பர்","sw.c7":"துத்தநாகம்","sw.c8":"இரும்பு","sw.c9":"அலுமினியம்","sw.a0":"குளோரைடு","sw.a1":"ஹைட்ராக்சைடு","sw.a2":"நைட்ரேட்","sw.a3":"ஹைட்ரஜன் கார்பனேட்","sw.a4":"ஆக்சைடு","sw.a5":"சல்பைடு","sw.a6":"சல்பேட்","sw.a7":"கார்பனேட்","sw.a8":"பாஸ்பேட்","sw.i.salt":"சமையலறையிலுள்ள சமையல் உப்பு ஒரு சேர்மம்.","sw.i.chalk":"கரும்பலகைச் சுண்ணக்கட்டி ஒரு சேர்மம்.","sw.i.pan":"அலுமினியப் பாத்திரத்தின் மேல் மெல்லிய பாதுகாப்புப் பூச்சு உள்ளது.","sw.i.fert":"விவசாயிகள் பயிர்களின் மீது உரம் தூவுகிறார்கள்.","sw.i.antacid":"மில்க் ஆஃப் மக்னீசியா வயிற்றின் அதிக அமிலத்துக்கான மருந்து (உண்மையில் வயிற்று வலி இருந்தால் மருத்துவரைப் பாருங்கள்).","sw.i.bone":"எலும்புகளும் பற்களும் ஒரு கடினமான சேர்மத்தால் ஆனவை.","sw.built":"பலகையில் இது {cn} அயனிகள் ({C}), {an} அயனிகள் ({A}) ஆகியவற்றால் ஆனது.","sw.idea":"<b>அயனி</b> என்பது + அல்லது − மின்சுமை கொண்ட அணு (அல்லது சிறு தொகுதி). சேர்மத்துக்கு மொத்தத்தில் மின்சுமை இல்லை, எனவே மின்சுமைகள் ஒன்றையொன்று <b>சமன்</b> செய்ய வேண்டும், சமநிலையிலுள்ள ஏற்றப்பலகை போல.","sw.charges":"{Cn} இன் மின்சுமை +{a}; {an} இன் மின்சுமை −{b}.","sw.cancel":"சமன் செய்ய: {x} × (+{a}) = +{xa}, {y} × (−{b}) = −{yb}. மொத்தம்: 0. எனவே வாய்ப்பாடு <b>{F}</b>: ஒவ்வொரு {y} {an} க்கும் {x} {cn}.","sw.br":"முழுத் தொகுதியும் ஒருமுறைக்கு மேல் பயன்படுத்தப்பட்டதை அடைப்புக்குறிகள் காட்டுகின்றன.","sw.units1":"{F} இன் {n} அலகில் {nx} + {ny} அயனிகள், மொத்தம் {at} அணுக்கள் உள்ளன.","sw.unitsN":"{F} இன் {n} அலகுகளில் {nx} + {ny} அயனிகள், மொத்தம் {at} அணுக்கள் உள்ளன.","sw.try":"முயன்று பாருங்கள்: வேறோர் எதிர் அயனியைத் தேர்ந்தெடுத்து, நீல (+), இளஞ்சிவப்பு (−) அயனிகள் மீண்டும் குழுவாவதைப் பாருங்கள்.",
  "name":"வேதி வாய்ப்பாடுகள் எழுதுதல்: இணைதிறன், அயனிகள்","short":"குறுக்குப் பெருக்கல்: Al³⁺ + O²⁻ → Al₂O₃",
  "fsub":"நேர், எதிர் மின்சுமைகளின் கூட்டுத்தொகை பூஜ்ஜியமாக வேண்டும்",
  "idea":"சேர்மம் நடுநிலையானது; எனவே அதன் நேர், எதிர் மின்சுமைகள் சமன்செய்யப்பட வேண்டும். இணைதிறன்களைக் குறுக்காக மாற்றுங்கள், மிகச் சிறிய முழு எண் விகிதத்துக்குச் சுருக்குங்கள், ஒன்றுக்கு மேல் வரும் பல அணு அயனிக்கு அடைப்புக்குறி இடுங்கள்.",
  "p.cat":"நேர் அயனி","p.an":"எதிர் அயனி","p.n":"காட்டிய வாய்ப்பாட்டு அலகுகள்",
  "ex.salt":"🧂 சமையலறையில் உப்பு","ex.chalk":"🏫 கரும்பலகையில் சுண்ணக்கட்டி","ex.pan":"🍳 அலுமினியப் பாத்திரத்தில் ஆக்சைடு படலம்","ex.fert":"🌾 அம்மோனியம் சல்பேட் உரம்","ex.antacid":"💊 மில்க் ஆஃப் மெக்னீசியா அமில நீக்கி","ex.bone":"🦴 எலும்புகளில் கால்சியம் பாஸ்பேட்",
  "v.ions":"அயனிகள்","v.f":"வாய்ப்பாடு","v.M":"வாய்ப்பாட்டு நிறை","v.ratio":"நேர் அயனிகள் : எதிர் அயனிகள்","v.units":"{n} வாய்ப்பாட்டு அலகுகளில்","v.cnt":"{c} நேர் அயனிகள், {a} எதிர் அயனிகள், {t} அணுக்கள்",
  "t1":"{c} இன் மின்சுமை +{a}, {an} இன் மின்சுமை −{b}. சமன்செய்ய: {x} × (+{a}) + {y} × (−{b}) = 0; எனவே வாய்ப்பாடு {f}.",
  "t2":"குறுக்குப் பெருக்கல் முறை: ஒவ்வொரு அயனியின் இணைதிறனையும் எழுதி, அவற்றை மாற்றி மற்ற அயனியின் கீழ் எண்ணாக இடுங்கள்; பொதுக் காரணி இருந்தால் சுருக்குங்கள் (Mg₂O₂ → Mg⁠O). கீழ் எண் 1 எழுதப்படுவதில்லை.",
  "t3":"கேளுங்கள்: Ca₂O₂ அல்ல, Ca⁠O ஏன்? (வாய்ப்பாடு அயனிகளின் மிகச் சிறிய முழு எண் விகிதத்தைக் காட்டுகிறது.) (NH₄)₂SO₄ க்கு அடைப்புக்குறி ஏன்? (கீழ் எண் 2 முழு NH₄⁺ அயனிக்கும் உரியது.)",
  "t4.salt":"சமையல் உப்பு, Na⁠Cl: ஒவ்வொரு Cl⁻ க்கும் ஒரு Na⁺, ஏனெனில் இரண்டின் இணைதிறனும் 1. உப்புப் படிகம் இந்த அயனிகளின் பெரிய முப்பரிமாண வலை; தனி மூலக்கூறுகள் அல்ல.",
  "t4.chalk":"சுண்ணக்கட்டி, சுண்ணாம்புக்கல், சலவைக்கல் ஆகியவை கால்சியம் கார்பனேட், CaCO₃: Ca²⁺, CO₃²⁻ மின்சுமைகள் சமம்; எனவே விகிதம் 1 : 1.",
  "t4.pan":"அலுமினியப் பாத்திரத்தை அலுமினியம் ஆக்சைடு, Al₂O₃ இன் மெல்லிய படலம் காக்கிறது: இரண்டு Al³⁺ (+6) மூன்று O²⁻ (−6) ஐச் சமன்செய்கின்றன. இதே ஆக்சைடு பாக்சைட் தாதுவிலும் மாணிக்கத்திலும் உள்ளது.",
  "t4.fert":"அம்மோனியம் சல்பேட், (NH₄)₂SO₄, பயிர்களுக்கு நைட்ரஜனும் சல்பரும் தருகிறது. NH₄⁺ பல அணு அயனி; எனவே இரண்டும் அடைப்புக்குறிக்குள்.",
  "t4.antacid":"மில்க் ஆஃப் மெக்னீசியா என்பது மெக்னீசியம் ஹைட்ராக்சைடு, Mg(OH)₂: ஒரு Mg²⁺ க்கு இரண்டு OH⁻ தேவை. இது வயிற்றின் கூடுதல் அமிலத்தை நடுநிலையாக்குகிறது.",
  "t4.bone":"எலும்புகளும் பற்களும் பெரும்பாலும் கால்சியம் பாஸ்பேட், Ca₃(PO₄)₂: மூன்று Ca²⁺ (+6) இரண்டு PO₄³⁻ (−6) ஐச் சமன்செய்கின்றன.",
  "t5":"{f} இன் {n} வாய்ப்பாட்டு அலகுகள்: மொத்தம் {c} நேர் அயனிகள், {a} எதிர் அயனிகள், {t} அணுக்கள்; மொத்த நிறை {M} u.",
  "t6":"இணைதிறன் என்பது அணுவின் இணையும் திறன். H க்கு 1, O க்கு 2, N க்கு 3, C க்கு 4: எனவே நீர் H₂O, அம்மோனியா NH₃, மீத்தேன் CH₄, கார்பன் டைஆக்சைடு CO₂. சகப்பிணைப்பு மூலக்கூறுகளும் இணைதிறனைப் பின்பற்றுகின்றன.",
  "t7":"மூலக்கூறுகளும் அணுக்கட்டு எண்ணும்: ஒரு மூலக்கூறிலுள்ள அணுக்களின் எண்ணிக்கை. He, Ar ஓரணு, O₂, N₂ ஈரணு, O₃ மூவணு, P₄ நான்கணு, S₈ பல அணு.",
  "t8":"அணு நிறைகள் அணு நிறை அலகில் (u) அளக்கப்படுகின்றன: 1 u என்பது கார்பன்-12 அணுவின் நிறையில் 1/12. H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5. வாய்ப்பாட்டு நிறை = அணு நிறைகளின் கூட்டுத்தொகை.",
  "c.val":"இணைதிறன் (மின்சுமை)","c.simp":"{a} : {b} இலிருந்து சுருக்கியது","c.units":"{n} × {f}","c.pos":"{x} × (+{a}) = +{s}","c.neg":"{y} × (−{b}) = −{s}","c.zero":"மொத்த மின்சுமை = 0: நடுநிலை",
  "c.mass":"{f}: {x} × {mc} + {y} × {ma} = {M} u","c.key":"நீலம் = நேர் அயனி (+) · இளஞ்சிவப்பு = எதிர் அயனி (−)",
  "q1":"பலகையில்: {c}, {an} ஆல் ஆன சேர்மத்தின் {n} வாய்ப்பாட்டு அலகுகள். அதன் வாய்ப்பாட்டை எழுதி, வாய்ப்பாட்டு நிறையைக் கண்டு, அயனிகளை எண்ணுக.",
  "s1a":"மின்சுமைகள் +{a}, −{b}: குறுக்காக மாற்றிச் சுருக்குக → {x} : {y}",
  "s1b":"வாய்ப்பாடு: {f}",
  "s1d":"{n} அலகுகள்: {k}",
  "q2":"{c}, {an} ஆல் உருவாகும் சேர்மத்தின் வாய்ப்பாட்டை எழுதுக.",
  "q3":"{f} இன் மூலக்கூறு நிறையைக் காண்க (H = 1, C = 12, N = 14, O = 16, S = 32).",
  "s3a":"ஒரு மூலக்கூறிலுள்ள எல்லா அணுக்களின் அணு நிறைகளையும் கூட்டுக.",
  "q4":"{f} இல் {x} இன் இணைதிறன் என்ன?",
  "s4a":"{o} இன் இணைதிறன் {v}.",
  "s4b":"மின்சுமைகள் சமன்பட வேண்டும்: {x} = {ny} × {v} ÷ {nx} = {r}",
  "q5":"{f} இன் அணுக்கட்டு எண் என்ன?",
  "s5a":"அணுக்கட்டு எண் = ஒரு மூலக்கூறிலுள்ள அணுக்களின் எண்ணிக்கை.",
  "s5b":"{f} இல் {n} அணு(க்கள்): {k}",
  "at.mono":"ஓரணு","at.di":"ஈரணு","at.tri":"மூவணு","at.tetra":"நான்கணு","at.poly":"பல அணு"
 },
 kn:{
  "sw.c0":"ಸೋಡಿಯಂ","sw.c1":"ಪೊಟ್ಯಾಸಿಯಂ","sw.c2":"ಅಮೋನಿಯಂ","sw.c3":"ಸಿಲ್ವರ್","sw.c4":"ಮೆಗ್ನೀಸಿಯಂ","sw.c5":"ಕ್ಯಾಲ್ಸಿಯಂ","sw.c6":"ಕಾಪರ್","sw.c7":"ಜಿಂಕ್","sw.c8":"ಐರನ್","sw.c9":"ಅಲ್ಯೂಮಿನಿಯಂ","sw.a0":"ಕ್ಲೋರೈಡ್","sw.a1":"ಹೈಡ್ರಾಕ್ಸೈಡ್","sw.a2":"ನೈಟ್ರೇಟ್","sw.a3":"ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್","sw.a4":"ಆಕ್ಸೈಡ್","sw.a5":"ಸಲ್ಫೈಡ್","sw.a6":"ಸಲ್ಫೇಟ್","sw.a7":"ಕಾರ್ಬೊನೇಟ್","sw.a8":"ಫಾಸ್ಫೇಟ್","sw.i.salt":"ಅಡುಗೆಮನೆಯ ಅಡುಗೆ ಉಪ್ಪು ಒಂದು ಸಂಯುಕ್ತ.","sw.i.chalk":"ಕಪ್ಪುಹಲಗೆಯ ಸೀಮೆಸುಣ್ಣ ಒಂದು ಸಂಯುಕ್ತ.","sw.i.pan":"ಅಲ್ಯೂಮಿನಿಯಂ ಪಾತ್ರೆಯ ಮೇಲೆ ತೆಳುವಾದ ರಕ್ಷಣಾ ಲೇಪನವಿದೆ.","sw.i.fert":"ರೈತರು ಬೆಳೆಗಳ ಮೇಲೆ ಗೊಬ್ಬರ ಹರಡುತ್ತಾರೆ.","sw.i.antacid":"ಮಿಲ್ಕ್ ಆಫ್ ಮೆಗ್ನೀಷಿಯಾ ಹೊಟ್ಟೆಯ ಹೆಚ್ಚುವರಿ ಆಮ್ಲಕ್ಕೆ ಔಷಧಿ (ನಿಜವಾಗಿ ಹೊಟ್ಟೆ ನೋವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ).","sw.i.bone":"ಮೂಳೆಗಳು ಮತ್ತು ಹಲ್ಲುಗಳು ಒಂದು ಗಟ್ಟಿ ಸಂಯುಕ್ತದಿಂದ ಮಾಡಲ್ಪಟ್ಟಿವೆ.","sw.built":"ಬೋರ್ಡ್‌ನಲ್ಲಿ ಇದು {cn} ಅಯಾನುಗಳು ({C}) ಮತ್ತು {an} ಅಯಾನುಗಳಿಂದ ({A}) ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.idea":"<b>ಅಯಾನು</b> ಎಂದರೆ + ಅಥವಾ − ಆವೇಶವಿರುವ ಪರಮಾಣು (ಅಥವಾ ಸಣ್ಣ ಗುಂಪು). ಸಂಯುಕ್ತಕ್ಕೆ ಒಟ್ಟಾರೆ ಆವೇಶವಿಲ್ಲ, ಆದ್ದರಿಂದ ಆವೇಶಗಳು ಒಂದನ್ನೊಂದು <b>ರದ್ದುಗೊಳಿಸಬೇಕು</b>, ಸಮತೋಲನದ ಜಾರುಹಲಗೆಯಂತೆ.","sw.charges":"{Cn} ಆವೇಶ +{a}; {an} ಆವೇಶ −{b}.","sw.cancel":"ರದ್ದುಗೊಳಿಸಲು: {x} × (+{a}) = +{xa}, ಮತ್ತು {y} × (−{b}) = −{yb}. ಒಟ್ಟು: 0. ಆದ್ದರಿಂದ ಸೂತ್ರ <b>{F}</b>: ಪ್ರತಿ {y} {an} ಗೆ {x} {cn}.","sw.br":"ಇಡೀ ಗುಂಪನ್ನು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ ಬಳಸಲಾಗಿದೆ ಎಂದು ಆವರಣಗಳು ತೋರಿಸುತ್ತವೆ.","sw.units1":"{F} ನ {n} ಘಟಕದಲ್ಲಿ {nx} + {ny} ಅಯಾನುಗಳು, ಒಟ್ಟು {at} ಪರಮಾಣುಗಳಿವೆ.","sw.unitsN":"{F} ನ {n} ಘಟಕಗಳಲ್ಲಿ {nx} + {ny} ಅಯಾನುಗಳು, ಒಟ್ಟು {at} ಪರಮಾಣುಗಳಿವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬೇರೊಂದು ಋಣ ಅಯಾನನ್ನು ಆರಿಸಿ, ನೀಲಿ (+) ಮತ್ತು ಗುಲಾಬಿ (−) ಅಯಾನುಗಳು ಮತ್ತೆ ಗುಂಪಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ರಾಸಾಯನಿಕ ಸೂತ್ರಗಳನ್ನು ಬರೆಯುವುದು: ವೇಲೆನ್ಸಿ ಮತ್ತು ಅಯಾನುಗಳು","short":"ಅಡ್ಡ ಗುಣಾಕಾರ: Al³⁺ + O²⁻ → Al₂O₃",
  "fsub":"ಧನ ಮತ್ತು ಋಣ ಆವೇಶಗಳ ಮೊತ್ತ ಸೊನ್ನೆ ಆಗಬೇಕು",
  "idea":"ಸಂಯುಕ್ತ ತಟಸ್ಥ, ಆದ್ದರಿಂದ ಅದರ ಧನ ಮತ್ತು ಋಣ ಆವೇಶಗಳು ರದ್ದಾಗಬೇಕು. ವೇಲೆನ್ಸಿಗಳನ್ನು ಅಡ್ಡವಾಗಿ ಬದಲಿಸಿ, ಅತಿ ಚಿಕ್ಕ ಪೂರ್ಣಾಂಕ ಅನುಪಾತಕ್ಕೆ ಸರಳಗೊಳಿಸಿ, ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ ಬರುವ ಬಹುಪರಮಾಣು ಅಯಾನಿಗೆ ಆವರಣ ಹಾಕಿ.",
  "p.cat":"ಧನ ಅಯಾನು","p.an":"ಋಣ ಅಯಾನು","p.n":"ತೋರಿಸಿದ ಸೂತ್ರ ಘಟಕಗಳು",
  "ex.salt":"🧂 ಅಡುಗೆಮನೆಯ ಉಪ್ಪು","ex.chalk":"🏫 ಕಪ್ಪುಹಲಗೆಯ ಸೀಮೆಸುಣ್ಣ","ex.pan":"🍳 ಅಲ್ಯೂಮಿನಿಯಂ ಬಾಣಲೆಯ ಆಕ್ಸೈಡ್ ಪದರ","ex.fert":"🌾 ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್ ಗೊಬ್ಬರ","ex.antacid":"💊 ಮಿಲ್ಕ್ ಆಫ್ ಮೆಗ್ನೀಷಿಯಾ ಆಂಟಾಸಿಡ್","ex.bone":"🦴 ಮೂಳೆಗಳಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಫಾಸ್ಫೇಟ್",
  "v.ions":"ಅಯಾನುಗಳು","v.f":"ಸೂತ್ರ","v.M":"ಸೂತ್ರ ರಾಶಿ","v.ratio":"ಧನ ಅಯಾನು : ಋಣ ಅಯಾನು","v.units":"{n} ಸೂತ್ರ ಘಟಕಗಳಲ್ಲಿ","v.cnt":"{c} ಧನ ಅಯಾನು, {a} ಋಣ ಅಯಾನು, {t} ಪರಮಾಣುಗಳು",
  "t1":"{c} ಆವೇಶ +{a}, {an} ಆವೇಶ −{b}. ಸಮತೋಲನಕ್ಕೆ: {x} × (+{a}) + {y} × (−{b}) = 0, ಆದ್ದರಿಂದ ಸೂತ್ರ {f}.",
  "t2":"ಅಡ್ಡ ಗುಣಾಕಾರ ವಿಧಾನ: ಪ್ರತಿ ಅಯಾನಿನ ವೇಲೆನ್ಸಿ ಬರೆದು, ಅವನ್ನು ಬದಲಿಸಿ ಇನ್ನೊಂದು ಅಯಾನಿನ ಕೆಳ ಸಂಖ್ಯೆಯಾಗಿಸಿ, ಸಾಮಾನ್ಯ ಅಪವರ್ತನ ಇದ್ದರೆ ಸರಳಗೊಳಿಸಿ (Mg₂O₂ → Mg⁠O). ಕೆಳ ಸಂಖ್ಯೆ 1 ಬರೆಯುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: Ca₂O₂ ಅಲ್ಲ, Ca⁠O ಏಕೆ? (ಸೂತ್ರ ಅಯಾನುಗಳ ಅತಿ ಚಿಕ್ಕ ಪೂರ್ಣಾಂಕ ಅನುಪಾತ ತೋರಿಸುತ್ತದೆ.) (NH₄)₂SO₄ ಗೆ ಆವರಣ ಏಕೆ? (ಕೆಳ ಸಂಖ್ಯೆ 2 ಇಡೀ NH₄⁺ ಅಯಾನಿನದು.)",
  "t4.salt":"ಅಡುಗೆ ಉಪ್ಪು, Na⁠Cl: ಪ್ರತಿ Cl⁻ ಗೆ ಒಂದು Na⁺, ಏಕೆಂದರೆ ಎರಡರ ವೇಲೆನ್ಸಿ 1. ಉಪ್ಪಿನ ಹರಳು ಈ ಅಯಾನುಗಳ ದೊಡ್ಡ ತ್ರಿಮಿತೀಯ ಜಾಲರಿ, ಪ್ರತ್ಯೇಕ ಅಣುಗಳಲ್ಲ.",
  "t4.chalk":"ಸೀಮೆಸುಣ್ಣ, ಸುಣ್ಣದ ಕಲ್ಲು, ಅಮೃತಶಿಲೆ ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್, CaCO₃: Ca²⁺, CO₃²⁻ ಆವೇಶಗಳು ಸಮ, ಆದ್ದರಿಂದ ಅನುಪಾತ 1 : 1.",
  "t4.pan":"ಅಲ್ಯೂಮಿನಿಯಂ ಬಾಣಲೆಯನ್ನು ಅಲ್ಯೂಮಿನಿಯಂ ಆಕ್ಸೈಡ್, Al₂O₃ ನ ತೆಳು ಪದರ ಕಾಪಾಡುತ್ತದೆ: ಎರಡು Al³⁺ (+6) ಮೂರು O²⁻ (−6) ಅನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತವೆ. ಇದೇ ಆಕ್ಸೈಡ್ ಬಾಕ್ಸೈಟ್ ಅದಿರು ಮತ್ತು ಮಾಣಿಕ್ಯದಲ್ಲಿದೆ.",
  "t4.fert":"ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್, (NH₄)₂SO₄, ಬೆಳೆಗಳಿಗೆ ಸಾರಜನಕ ಮತ್ತು ಗಂಧಕ ಕೊಡುತ್ತದೆ. NH₄⁺ ಬಹುಪರಮಾಣು ಅಯಾನು, ಆದ್ದರಿಂದ ಎರಡೂ ಆವರಣದೊಳಗೆ.",
  "t4.antacid":"ಮಿಲ್ಕ್ ಆಫ್ ಮೆಗ್ನೀಷಿಯಾ ಎಂದರೆ ಮೆಗ್ನೀಸಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್, Mg(OH)₂: ಒಂದು Mg²⁺ ಗೆ ಎರಡು OH⁻ ಬೇಕು. ಇದು ಹೊಟ್ಟೆಯ ಹೆಚ್ಚುವರಿ ಆಮ್ಲವನ್ನು ತಟಸ್ಥಗೊಳಿಸುತ್ತದೆ.",
  "t4.bone":"ಮೂಳೆಗಳು ಮತ್ತು ಹಲ್ಲುಗಳು ಮುಖ್ಯವಾಗಿ ಕ್ಯಾಲ್ಸಿಯಂ ಫಾಸ್ಫೇಟ್, Ca₃(PO₄)₂: ಮೂರು Ca²⁺ (+6) ಎರಡು PO₄³⁻ (−6) ಅನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತವೆ.",
  "t5":"{f} ನ {n} ಸೂತ್ರ ಘಟಕಗಳು: ಒಟ್ಟು {c} ಧನ ಅಯಾನು, {a} ಋಣ ಅಯಾನು ಮತ್ತು {t} ಪರಮಾಣುಗಳು; ಒಟ್ಟು ರಾಶಿ {M} u.",
  "t6":"ವೇಲೆನ್ಸಿ ಎಂದರೆ ಪರಮಾಣುವಿನ ಸಂಯೋಗ ಸಾಮರ್ಥ್ಯ. H ಗೆ 1, O ಗೆ 2, N ಗೆ 3, C ಗೆ 4: ಆದ್ದರಿಂದ ನೀರು H₂O, ಅಮೋನಿಯಾ NH₃, ಮೀಥೇನ್ CH₄, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ CO₂. ಸಹವೇಲೆನ್ಸೀಯ ಅಣುಗಳೂ ವೇಲೆನ್ಸಿಯನ್ನು ಪಾಲಿಸುತ್ತವೆ.",
  "t7":"ಅಣುಗಳು ಮತ್ತು ಪರಮಾಣುಕತೆ: ಒಂದು ಅಣುವಿನಲ್ಲಿರುವ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ. He, Ar ಏಕಪರಮಾಣುಕ, O₂, N₂ ದ್ವಿಪರಮಾಣುಕ, O₃ ತ್ರಿಪರಮಾಣುಕ, P₄ ಚತುರ್ಪರಮಾಣುಕ, S₈ ಬಹುಪರಮಾಣುಕ.",
  "t8":"ಪರಮಾಣು ರಾಶಿಗಳನ್ನು ಪರಮಾಣು ರಾಶಿ ಏಕಮಾನದಲ್ಲಿ (u) ಅಳೆಯುತ್ತಾರೆ: 1 u ಎಂದರೆ ಕಾರ್ಬನ್-12 ಪರಮಾಣುವಿನ ರಾಶಿಯ 1/12. H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5. ಸೂತ್ರ ರಾಶಿ = ಪರಮಾಣು ರಾಶಿಗಳ ಮೊತ್ತ.",
  "c.val":"ವೇಲೆನ್ಸಿ (ಆವೇಶ)","c.simp":"{a} : {b} ಯಿಂದ ಸರಳಗೊಳಿಸಿದೆ","c.units":"{n} × {f}","c.pos":"{x} × (+{a}) = +{s}","c.neg":"{y} × (−{b}) = −{s}","c.zero":"ಒಟ್ಟು ಆವೇಶ = 0: ತಟಸ್ಥ",
  "c.mass":"{f}: {x} × {mc} + {y} × {ma} = {M} u","c.key":"ನೀಲಿ = ಧನ ಅಯಾನು (+) · ಗುಲಾಬಿ = ಋಣ ಅಯಾನು (−)",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {c} ಮತ್ತು {an} ನಿಂದ ಆದ ಸಂಯುಕ್ತದ {n} ಸೂತ್ರ ಘಟಕಗಳು. ಅದರ ಸೂತ್ರ ಬರೆದು, ಸೂತ್ರ ರಾಶಿ ಕಂಡುಹಿಡಿದು, ಅಯಾನುಗಳನ್ನು ಎಣಿಸಿ.",
  "s1a":"ಆವೇಶಗಳು +{a}, −{b}: ಅಡ್ಡವಾಗಿ ಬದಲಿಸಿ ಸರಳಗೊಳಿಸಿ → {x} : {y}",
  "s1b":"ಸೂತ್ರ: {f}",
  "s1d":"{n} ಘಟಕಗಳು: {k}",
  "q2":"{c} ಮತ್ತು {an} ನಿಂದ ಉಂಟಾಗುವ ಸಂಯುಕ್ತದ ಸೂತ್ರ ಬರೆಯಿರಿ.",
  "q3":"{f} ನ ಅಣು ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ (H = 1, C = 12, N = 14, O = 16, S = 32).",
  "s3a":"ಒಂದು ಅಣುವಿನ ಎಲ್ಲ ಪರಮಾಣುಗಳ ಪರಮಾಣು ರಾಶಿಗಳನ್ನು ಕೂಡಿಸಿ.",
  "q4":"{f} ನಲ್ಲಿ {x} ನ ವೇಲೆನ್ಸಿ ಎಷ್ಟು?",
  "s4a":"{o} ನ ವೇಲೆನ್ಸಿ {v}.",
  "s4b":"ಆವೇಶಗಳು ಸಮತೋಲನವಾಗಬೇಕು: {x} = {ny} × {v} ÷ {nx} = {r}",
  "q5":"{f} ನ ಪರಮಾಣುಕತೆ ಎಷ್ಟು?",
  "s5a":"ಪರಮಾಣುಕತೆ = ಒಂದು ಅಣುವಿನಲ್ಲಿರುವ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ.",
  "s5b":"{f} ನಲ್ಲಿ {n} ಪರಮಾಣು(ಗಳು): {k}",
  "at.mono":"ಏಕಪರಮಾಣುಕ","at.di":"ದ್ವಿಪರಮಾಣುಕ","at.tri":"ತ್ರಿಪರಮಾಣುಕ","at.tetra":"ಚತುರ್ಪರಮಾಣುಕ","at.poly":"ಬಹುಪರಮಾಣುಕ"
 }
},
kw:{
  en:{rb:[],law:["chemical formula","write the formula","writing formulae","valency","criss-cross","criss cross","formula unit","formula mass","atomicity","polyatomic ion"],
    ex:{salt:["table salt","sodium chloride"],chalk:["chalk","calcium carbonate","marble"],pan:["aluminium pan","aluminum pan","aluminium oxide","aluminum oxide"],fert:["ammonium sulphate","ammonium sulfate"],antacid:["milk of magnesia","magnesium hydroxide"],bone:["calcium phosphate","bones contain"]},
    param:{n:["units"]}},
  es:{rb:["fórmula química"],law:["fórmula química","valencia","unidad fórmula","atomicidad","ion poliatómico"],
    ex:{salt:["sal de mesa","cloruro de sodio"],chalk:["tiza","carbonato de calcio","mármol"],pan:["sartén de aluminio","óxido de aluminio"],fert:["sulfato de amonio"],antacid:["leche de magnesia","hidróxido de magnesio"],bone:["fosfato de calcio"]},
    param:{}},
  hi:{rb:["रासायनिक सूत्र","संयोजकता"],law:["रासायनिक सूत्र","संयोजकता","सूत्र इकाई","सूत्र द्रव्यमान","परमाणुकता"],
    ex:{salt:["सोडियम क्लोराइड"],chalk:["चॉक","खड़िया","कैल्शियम कार्बोनेट"],pan:["एल्युमिनियम ऑक्साइड","कड़ाही"],fert:["अमोनियम सल्फेट"],antacid:["मिल्क ऑफ़ मैग्नीशिया","मैग्नीशियम हाइड्रॉक्साइड"],bone:["कैल्शियम फ़ॉस्फ़ेट","कैल्शियम फास्फेट"]},
    param:{}},
  te:{rb:["రసాయన ఫార్ములా","సంయోజకత"],law:["రసాయన ఫార్ములా","సంయోజకత","ఫార్ములా యూనిట్","ఫార్ములా ద్రవ్యరాశి","పరమాణుకత"],
    ex:{salt:["సోడియం క్లోరైడ్"],chalk:["సుద్ద","కాల్షియం కార్బొనేట్"],pan:["అల్యూమినియం ఆక్సైడ్","బాణలి"],fert:["అమ్మోనియం సల్ఫేట్"],antacid:["మిల్క్ ఆఫ్ మెగ్నీషియా","మెగ్నీషియం హైడ్రాక్సైడ్"],bone:["కాల్షియం ఫాస్ఫేట్"]},
    param:{}},
  ta:{rb:["வேதி வாய்ப்பாடு","இணைதிறன்"],law:["வேதி வாய்ப்பாடு","இணைதிறன்","வாய்ப்பாட்டு நிறை","அணுக்கட்டு எண்"],
    ex:{salt:["சோடியம் குளோரைடு","சமையல் உப்பு"],chalk:["சுண்ணக்கட்டி","கால்சியம் கார்பனேட்"],pan:["அலுமினியம் ஆக்சைடு","அலுமினியப் பாத்திர"],fert:["அம்மோனியம் சல்பேட்"],antacid:["மில்க் ஆஃப் மெக்னீசியா","மெக்னீசியம் ஹைட்ராக்சைடு"],bone:["கால்சியம் பாஸ்பேட்"]},
    param:{}},
  kn:{rb:["ರಾಸಾಯನಿಕ ಸೂತ್ರ","ವೇಲೆನ್ಸಿ"],law:["ರಾಸಾಯನಿಕ ಸೂತ್ರ","ವೇಲೆನ್ಸಿ","ಸೂತ್ರ ಘಟಕ","ಸೂತ್ರ ರಾಶಿ","ಪರಮಾಣುಕತೆ"],
    ex:{salt:["ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್"],chalk:["ಸೀಮೆಸುಣ್ಣ","ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೊನೇಟ್"],pan:["ಅಲ್ಯೂಮಿನಿಯಂ ಆಕ್ಸೈಡ್","ಬಾಣಲೆ"],fert:["ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್"],antacid:["ಮಿಲ್ಕ್ ಆಫ್ ಮೆಗ್ನೀಷಿಯಾ","ಮೆಗ್ನೀಸಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್"],bone:["ಕ್ಯಾಲ್ಸಿಯಂ ಫಾಸ್ಫೇಟ್"]},
    param:{}}
}
}));
})(window.TB);
