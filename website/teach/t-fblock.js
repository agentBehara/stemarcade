// f-Block Elements: Lanthanoids & Actinoids — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='fblock', tx=TB.tr(ID);
// M³⁺ = [core] fⁿ with n = place in the series (La³⁺/Ac³⁺ f⁰ … Lu³⁺/Lr³⁺ f¹⁴); unpaired = n ≤ 7 ? n : 14 − n; spin-only μ = √(u(u + 2)) BM
// ionic radii of M³⁺ (pm, 6-coordinate): lanthanoids from tables, actinoids approximate; the steady fall is the lanthanoid (actinoid) contraction
const J='⁠', jf=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner: formulas, not English words
const fixJ=o=>{ Object.values(o).forEach(L=>Object.keys(L).forEach(k=>{ L[k]=jf(L[k]); })); return o; };
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>SUP[+d]).join('');
const SER=['4f','5f'];
const SYM=[['La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu'],['Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr']];
const RAD=[[103.2,101,99,98.3,97,95.8,94.7,93.8,92.3,91.2,90.1,89,88,86.8,86.1],[112,108,104,102.5,101,100,97.5,97,96,95,94,93,92,91,90]];
const ATOM=[['5d¹ 6s²','4f¹ 5d¹ 6s²','4f³ 6s²','4f⁴ 6s²','4f⁵ 6s²','4f⁶ 6s²','4f⁷ 6s²','4f⁷ 5d¹ 6s²','4f⁹ 6s²','4f¹⁰ 6s²','4f¹¹ 6s²','4f¹² 6s²','4f¹³ 6s²','4f¹⁴ 6s²','4f¹⁴ 5d¹ 6s²'],
  ['6d¹ 7s²','6d² 7s²','5f² 6d¹ 7s²','5f³ 6d¹ 7s²','5f⁴ 6d¹ 7s²','5f⁶ 7s²','5f⁷ 7s²','5f⁷ 6d¹ 7s²','5f⁹ 7s²','5f¹⁰ 7s²','5f¹¹ 7s²','5f¹² 7s²','5f¹³ 7s²','5f¹⁴ 7s²','5f¹⁴ 6d¹ 7s²']];
const OX=[[[3],[3,4],[3,4],[2,3,4],[3],[2,3],[2,3],[3],[3,4],[3,4],[3],[3],[2,3],[2,3],[3]],[[3],[4],[4,5],[3,4,5,6],[3,4,5,6,7],[3,4,5,6,7],[3,4,5,6],[3,4],[3,4],[3],[3],[3],[2,3],[2,3],[3]]];
const COL=['none','none','green','lilac','pink','yellow','none','none','pink','yellow','yellow','pink','green','none','none'];
const num=(v,d)=>isFinite(+v)?+v:d;
function calc(p){ const s=Math.max(0,SER.indexOf(p.ser)), n=Math.round(clamp(num(p.n,3),0,14)), u=n<=7?n:14-n;
  return {s,n,sh:SER[s],sym:SYM[s][n],Z:(s?89:57)+n,u,mu:Math.sqrt(u*(u+2)),r:RAD[s][n],dr:RAD[s][0]-RAD[s][n],atom:(s?'[Rn] ':'[Xe] ')+ATOM[s][n],
    ion:(s?'[Rn] ':'[Xe] ')+SER[s]+sup(n),ox:OX[s][n].map(o=>'+'+o).join(', '),col:s?'':COL[n]}; }
const ELW=[['la',0,0],['ce',0,1],['nd',0,3],['eu',0,6],['gd',0,7],['lu',0,14],['th',1,1],['u',1,3],['pu',1,5],['am',1,6]];
TB.topic({
id:ID, subj:'chem', ord:74, short:"Mⁿ⁺: 4fⁿ / 5fⁿ · r ↓ →",
hint:[],
route:[{re:'lanthan|actin[oi]d|f-?block|\\bf block|\\b[45]f series|rare.earth|tierras raras|neodym|neodim|europ(ium|io)|lutet|lutec|gadolin|\\bcerium|\\bcerio\\b|lantánid|actínid|bloque f|contracci[oó]n lant', kw:'fb', s:24}],   // beats Transition Metals (oxidation states, magnetic moment, unpaired), Nuclear Energy and Half-life (uranium)
formula:'M³⁺: [Xe] 4fⁿ (n = 0 … 14) · μ = √(u(u + 2)) BM · r(M³⁺) falls across the series',
params:{ ser:{l:'p.ser',choice:SER}, n:{l:'p.n',u:'',min:0,max:14,step:1} },
examples:[
  {id:'magnet',set:{ser:'4f',n:3}},
  {id:'uranium',set:{ser:'5f',n:3}},
  {id:'contraction',set:{ser:'4f',n:14}},
  {id:'phosphor',set:{ser:'4f',n:6}}
],
calc,
vals(p,r,ex){ const v=[[tx('v.el'),r.sym+' (Z = '+r.Z+')'],[tx('v.atom'),r.atom],[tx('v.ion'),r.sym+'³⁺: '+r.ion],[tx('v.u'),String(r.u)],['μ',fmt(r.mu,2)+' BM'],
  [tx('v.ox'),r.ox],[tx('v.r'),(r.s?'≈ ':'')+fmt(r.r,1)+' pm']]; if(!r.s) v.push([tx('v.col'),tx('col.'+r.col)]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f1=v=>fmt(Math.round(v*10)/10,1), S=(k,v)=>tx('sw.'+k,v), ion=r.sym+'³⁺';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  const NM=[S('nmL').split('|'),S('nmA').split('|')];
  const nm=NM[r.s][r.n], el=S('el',{nm,sym:r.sym,Z:r.Z}), is=(s,n)=>r.s===s&&r.n===n, out=[], o=OX[r.s][r.n], Nm=nm[0].toUpperCase()+nm.slice(1);
  const rad=r.s?' '+S('radA'):is(0,4)?' '+S('radPm'):'';
  if(ex.id==='magnet') out.push(S(is(0,3)?'magHome':'magOther',{el})+rad);
  else if(ex.id==='uranium') out.push(S(is(1,3)?'uHome':'uOther',{el})+rad);
  else if(ex.id==='phosphor') out.push(S(is(0,6)?'phHome':'phOther',{el,led:'LED'})+rad);
  else out.push(S('walk',{a:NM[r.s][0],b:NM[r.s][14],el,k:r.n+1})+rad);
  out.push(S(r.s?'rowA':'rowL'));
  const fill=r.n===0?S('f0'):r.n===14?S('f14'):r.n===7?S('f7'):r.n<7?S('fLow',{n:r.n}):S(r.n===8?'f8':r.u===1?'fHi1':'fHi',{n:r.n,k:r.n-7,u:r.u});
  out.push(S(r.n===1?'keep1':'keep',{ion,sym:r.sym,n:r.n})+' '+fill);
  let m=r.u?S('mag',{u:r.u,u2:r.u+2,mu:fmt(r.mu,2),bm:'BM'}):S('mag0',{bm:'BM'});
  if(!r.s) m+=' '+(is(0,6)?S('colEu'):r.col==='none'?S('colNone'):S('col',{c:tx('col.'+r.col)}));
  if(r.s) m+=' '+(o.length>1?S(o.length>2?'oxTo':'oxOr',{Nm,list:o.slice(0,-1).join(', '),last:o[o.length-1],a:o[0]}):S('oxOne',{Nm,o:o[0],ox:r.ox}))+(is(1,3)?' '+S('fuel4'):'');
  out.push(m);
  const rr=r.s?S('abt',{x:f1(r.r)}):f1(r.r);
  out.push(r.n===0?S('big',{r:rr}):S('shrink',{r:rr,r0:f1(RAD[r.s][0]),r1:f1(r.r),d:f1(r.dr),s0:SYM[r.s][0]}));
  out.push(ex.id==='uranium'?S('tryU',{ser:r.s?'4f':'5f'}):S('tryN',{k:r.n<7?14:0}));
  return out; },
talk(p,r,ex){ return [tx('t1',{el:r.sym,Z:r.Z,sh:r.sh,n:r.n,u:r.u,mu:fmt(r.mu,2)}),tx('t2.'+r.sh,{r:fmt(r.r,1),d:fmt(r.dr,1),el:r.sym,r0:fmt(RAD[r.s][0],1),a:SYM[r.s][0]}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,440,372,14); c.fill(); rr(c,470,16,474,372,14); c.fill(); c.textBaseline='middle';
  // 1) the M³⁺ ions of the series, drawn to scale: each is a little smaller than the last
  label(c,tx('c.row'),236,36,THEME.ink,15);
  const x0=40, dx=27.5, cy=120, tint=r.s?THEME.vel:THEME.gold;
  for(let k=0;k<15;k++){ const x=x0+k*dx, rad=4+(RAD[r.s][k]-84)*0.42, on=k===r.n;
    c.fillStyle=on?tint:'rgba(144,164,174,'+(0.25+0.03*k)+')'; c.beginPath(); c.arc(x,cy,rad*(on?1+0.06*Math.sin(t*4):1),0,7); c.fill();
    if(on){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(x,cy,rad+5,0,7); c.stroke(); }
    c.fillStyle=on?THEME.ink:THEME.muted; c.font=(on?'900 13px ':'700 11px ')+CF; c.textAlign='center'; c.fillText(SYM[r.s][k],x,cy+30); }
  const ax=x0+(14*dx)*g; c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(x0,cy+48); c.lineTo(Math.max(ax,x0+2),cy+48); c.stroke(); c.setLineDash([]);
  label(c,tx('c.shrink'),236,cy+66,THEME.force,12);
  // f-orbital boxes for M³⁺, filled by Hund's rule (one in each, then pairs)
  label(c,tx('c.orb')+': '+r.sym+'³⁺ '+r.sh+sup(r.n),236,236,THEME.ink,13);
  const shown=t>=999?r.n:Math.min(r.n,Math.floor((t%8)*3)), bw=48, bx=236-3.5*bw;
  for(let k=0;k<7;k++){ const x=bx+k*bw; c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x,262,bw-4,52);
    const up=shown>k, dn=shown>k+7; c.fillStyle=THEME.vel; c.font='900 24px '+CF; c.textAlign='center';
    if(up) c.fillText('↑',x+(dn?14:22),288); if(dn){ c.fillStyle=THEME.force; c.fillText('↓',x+30,288); } }
  label(c,tx('v.u')+' = '+r.u+' · μ = '+fmt(r.mu,2)+' BM',236,346,THEME.gold,13);
  // 2) radius against position in the series, both series
  label(c,tx('c.graph'),707,36,THEME.ink,15);
  const X0=540, X1=920, Y0=320, Y1=80, gx=k=>X0+(X1-X0)*k/14, gy=v=>Y0-(Y0-Y1)*(v-84)/(114-84);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X0,Y1-8); c.lineTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; [85,95,105].forEach(v=>c.fillText(String(v),X0-4,gy(v))); c.textAlign='left'; c.fillText('r (pm)',X0+6,Y1-14);
  c.textAlign='center'; [0,7,14].forEach(k=>c.fillText('f'+sup(k),gx(k),Y0+14));
  [[0,THEME.gold],[1,THEME.vel]].forEach(([s,col])=>{ c.strokeStyle=col; c.lineWidth=s===r.s?4:2; c.globalAlpha=s===r.s?1:0.5; c.beginPath();
    const m=Math.max(1,Math.round(14*g)); for(let k=0;k<=m;k++){ const x=gx(k), y=gy(RAD[s][k]); if(k) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke(); c.globalAlpha=1; });
  label(c,tx('c.ln'),X1-70,gy(RAD[0][14])-18,THEME.gold,12); label(c,tx('c.an'),X1-70,gy(RAD[1][14])-20,THEME.vel,12);
  const px=gx(r.n), py=gy(r.r); c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7+1.5*Math.sin(t*4),0,7); c.fill();
  label(c,r.sym+'³⁺ '+fmt(r.r,1)+' pm',clamp(px,X0+60,X1-60),py+(py>Y0-50?-22:22),THEME.force,13);
  label(c,'Z = '+r.Z,707,356,THEME.muted,12);
  // 3) cards
  const cards=[[tx('v.el'),r.sym+' · Z = '+r.Z],[r.sym+'³⁺',r.sh+sup(r.n)],[tx('v.ox'),r.ox],[tx('v.r'),fmt(r.r,1)+' pm']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===1?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{el:r.sym,Z:r.Z}),
    steps:[`${r.sym}: ${r.atom}; ${r.sym}³⁺: ${r.ion}`,tx('s1b',{n:r.n,u:r.u}),`μ = √(${r.u} × ${r.u+2}) = ${fmt(r.mu,2)} BM`],ans:r.sh+sup(r.n)+', u = '+r.u+', μ = '+fmt(r.mu,2)+' BM'};
  const k2=pick([3,6,7,10,14]), d2=RAD[0][0]-RAD[0][k2];
  const q2={q:tx('q2',{el:SYM[0][k2],r:RAD[0][k2]}),steps:[`Δr = 103.2 − ${RAD[0][k2]} = ${fmt(d2,1)} pm`,tx('s2b',{k:k2,d:fmt(d2/k2,2)})],ans:'Δr = '+fmt(d2,1)+' pm ('+fmt(d2/k2,2)+' pm)'};
  const [ion,sh,f]=pick([['Ce³⁺','4f',1],['Pr³⁺','4f',2],['Nd³⁺','4f',3],['Sm³⁺','4f',5],['Eu²⁺','4f',7],['Gd³⁺','4f',7],['Tb³⁺','4f',8],['Dy³⁺','4f',9],['Yb³⁺','4f',13],['Ce⁴⁺','4f',0],['U⁴⁺','5f',2],['Pu⁴⁺','5f',4]]), u3=f<=7?f:14-f;
  const q3={q:tx('q3',{ion}),steps:[`${ion}: ${sh}${sup(f)}`,tx('s1b',{n:f,u:u3}),`μ = √(${u3} × ${u3+2}) = ${fmt(Math.sqrt(u3*(u3+2)),2)} BM`],ans:'u = '+u3+', μ = '+fmt(Math.sqrt(u3*(u3+2)),2)+' BM'};
  const [fo,m,an,cnt,q]=pick([['UO₂²⁺','U','O',2,2],['CeO₂','Ce','O',2,0],['UF₆','U','F',6,0],['PuO₂','Pu','O',2,0],['Eu₂O₃','Eu','O',3,0],['ThO₂','Th','O',2,0],['NpO₂⁺','Np','O',2,1],['EuCl₂','Eu','Cl',2,0]]);
  const ac=an==='O'?-2:-1, mc=/₂O/.test(fo)?2:1, ox=(q-cnt*ac)/mc;
  const q4={q:tx('q4',{f:jf(fo),m}),steps:[`${an} = ${ac}; ${mc>1?mc+'x':'x'} + ${cnt} × (${ac}) = ${q}`,`x = +${fmt(ox,0)}`],ans:m+': +'+fmt(ox,0)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw;
  const z=raw.match(/(?:\bz\s*=\s*|atomic number\s*(?:of\s*)?|número atómico\s*|परमाणु क्रमांक\s*|పరమాణు సంఖ్య\s*|அணு எண்\s*|ಪರಮಾಣು ಸಂಖ್ಯೆ\s*)(\d{2,3})/i);
  const at=(s,n,txt)=>{ setP('ser',SER[s]); setP('n',n,txt||SYM[s][n]+' (Z = '+((s?89:57)+n)+')'); };
  if(z){ const Z=+z[1]; if(Z>=57&&Z<=71) at(0,Z-57); else if(Z>=89&&Z<=103) at(1,Z-89); nums.forEach(n=>{ if(n.v===Z) n.kind='used'; }); return; }
  const w=ELW.find(([k])=>x.has(q,KW['e_'+k]||[])); if(w){ at(w[1],w[2]); return; }
  const sm=[...raw.matchAll(/\b(La|Ce|Pr|Nd|Pm|Sm|Eu|Gd|Tb|Dy|Ho|Er|Tm|Yb|Lu|Ac|Th|Np|Pu|Am|Cm|Bk|Cf|Fm|Md|Lr)\b/g)].pop();
  if(sm){ const s=SYM[0].includes(sm[1])?0:1; at(s,SYM[s].indexOf(sm[1])); return; }
  if(/\b5f\b/.test(q)||x.has(q,KW.act||[])) setP('ser','5f'); else if(/\b4f\b/.test(q)||x.has(q,KW.lan||[])) setP('ser','4f'); },
tests:[
  ["en","neodymium magnet in a phone speaker: lanthanoid Nd³⁺ 4f electrons","magnet",{"ser":"4f","n":3}],
  ["en","uranium fuel in a power plant: actinoid, 5f electrons and oxidation states","uranium",{"ser":"5f","n":3}],
  ["en","lanthanoid contraction from La to Lu: ionic radius","contraction",{"ser":"4f","n":14}],
  ["en","europium red phosphor in a TV screen, f-block","phosphor",{"ser":"4f","n":6}],
  ["en","lanthanoid contraction: gadolinium, atomic number 64","contraction",{"ser":"4f","n":7}],
  ["es","imán de neodimio del móvil: lantánido","magnet",{"ser":"4f","n":3}],
  ["es","contracción lantánida: radio iónico del lutecio","contraction",{"ser":"4f","n":14}],
  ["hi","यूरेनियम ईंधन: ऐक्टिनॉयड, 5f इलेक्ट्रॉन","uranium",{"ser":"5f","n":3}],
  ["hi","लैंथेनॉयड आकुंचन: ल्यूटीशियम की आयनिक त्रिज्या","contraction",{"ser":"4f","n":14}],
  ["te","ఫోన్‌లో నియోడిమియం అయస్కాంతం: లాంథనాయిడ్","magnet",{"ser":"4f","n":3}],
  ["te","టీవీ ఫాస్ఫర్‌లో యూరోపియం: లాంథనాయిడ్","phosphor",{"ser":"4f","n":6}],
  ["ta","யுரேனியம் எரிபொருள்: ஆக்டினைடு","uranium",{"ser":"5f","n":3}],
  ["ta","லாந்தனைடு குறுக்கம்: அயனி ஆரம்","contraction",{"ser":"4f","n":14}],
  ["kn","ಫೋನಿನ ನಿಯೋಡಿಮಿಯಮ್ ಕಾಂತ: ಲ್ಯಾಂಥನೈಡ್","magnet",{"ser":"4f","n":3}],
  ["kn","ಟಿವಿ ಫಾಸ್ಫರ್‌ನಲ್ಲಿ ಯುರೋಪಿಯಮ್: ಲ್ಯಾಂಥನೈಡ್","phosphor",{"ser":"4f","n":6}]
],
i18n:fixJ({
 en:{
   "sw.nmL":"lanthanum|cerium|praseodymium|neodymium|promethium|samarium|europium|gadolinium|terbium|dysprosium|holmium|erbium|thulium|ytterbium|lutetium","sw.nmA":"actinium|thorium|protactinium|uranium|neptunium|plutonium|americium|curium|berkelium|californium|einsteinium|fermium|mendelevium|nobelium|lawrencium","sw.el":"{nm} ({sym}), element {Z}","sw.radA":"All actinoids are <b>radioactive</b>: only trained experts handle them.","sw.radPm":"Promethium is <b>radioactive</b>: only trained experts handle it.","sw.magHome":"Your phone speaker has a tiny, strong magnet made with {el}.","sw.magOther":"Phone magnets use neodymium, but you picked {el}.","sw.uHome":"Power plants split atoms of {el}, for heat.","sw.uOther":"Power-plant fuel uses uranium, but you picked {el}.","sw.phHome":"The red light in screens and white {led}s comes from {el}.","sw.phOther":"Red screen light comes from europium, but you picked {el}.","sw.walk":"This example walks the row from {a} to {b}. You are at {el}, number {k} of 15.","sw.rowL":"The lanthanoids are the first row under the main table. Each step adds one proton and one electron to the <b>f orbitals</b>: 7 “rooms”, 2 electrons each.","sw.rowA":"The actinoids are the second row under the main table. Each step adds one proton and one electron to the <b>f orbitals</b>: 7 “rooms”, 2 electrons each.","sw.keep1":"{ion} ({sym} minus 3 electrons) keeps {n} f electron.","sw.keep":"{ion} ({sym} minus 3 electrons) keeps {n} f electrons.","sw.f0":"The rooms are empty, so 0 are <b>unpaired</b> (alone).","sw.f14":"Every room holds a pair, so 0 are <b>unpaired</b> (alone).","sw.f7":"One sits in each room: 7 <b>unpaired</b> (alone), the most possible.","sw.fLow":"Each takes an empty room first, so all {n} are <b>unpaired</b> (alone).","sw.f8":"7 sit one per room, then the 8th pairs up, so 14 − {n} = {u} are <b>unpaired</b> (alone).","sw.fHi":"7 sit one per room, then the other {k} pair up, so 14 − {n} = {u} are <b>unpaired</b> (alone).","sw.fHi1":"7 sit one per room, then the other {k} pair up, so 14 − {n} = {u} is <b>unpaired</b> (alone).","sw.mag":"Unpaired electrons are tiny magnets: strength ≈ √({u} × {u2}) ≈ <b>{mu} {bm}</b> (unit for atom magnets).","sw.mag0":"With no unpaired electrons, a magnet does not pull it: <b>0 {bm}</b>.","sw.colNone":"In water it is colourless.","sw.colEu":"In water it is colourless, but when energy hits it, its f electrons jump and give out red light.","sw.col":"In water it looks {c}.","sw.oxTo":"{Nm} can lose {list} or {last} electrons (+{a} to +{last}).","sw.oxOr":"{Nm} can lose {list} or {last} electrons (+{a} or +{last}).","sw.oxOne":"{Nm} usually loses just {o} electrons ({ox}).","sw.fuel4":"In fuel it is +4.","sw.abt":"about {x}","sw.big":"It is first in the row, so its ion is the <b>biggest</b>: radius {r} pm (pm: a trillionth of a metre).","sw.shrink":"Its radius is {r} pm (pm: a trillionth of a metre). That is {r0} − {r1} = {d} pm less than {s0}³⁺; more protons pull electrons in, so ions <b>shrink</b> along the row.","sw.tryU":"Try it: switch the series to {ser} and compare the gold (lanthanoid) and blue (actinoid) lines on the graph.","sw.tryN":"Try it: set “place in the series” to {k}; watch the 7 boxes and the pink dot on the graph.",
  "name":"f-Block Elements: Lanthanoids & Actinoids",
  "fsub":"in the lanthanoids (La–Lu) electrons fill the 4f orbitals and in the actinoids (Ac–Lr) the 5f orbitals; the M³⁺ ions shrink steadily across each series",
  "idea":"The f-block sits in two rows below the main table. Across a series the nuclear charge rises by one each step, but the added f electron shields poorly, so the outer electrons are pulled in and the ions get smaller: the lanthanoid contraction. Lanthanoids show mainly +3; actinoids show many oxidation states (up to +7) because 5f, 6d and 7s energies are close. Unpaired f electrons give colour and magnetism.",
  "p.ser":"series (4f lanthanoids / 5f actinoids)","p.n":"place in the series (f electrons in M³⁺)",
  "ex.magnet":"📱 Neodymium magnet in a phone","ex.uranium":"⚛️ Uranium fuel in a power plant","ex.contraction":"🏫 Lanthanoid contraction","ex.phosphor":"📺 Europium red phosphor",
  "v.el":"element","v.atom":"atom","v.ion":"ion","v.u":"unpaired electrons","v.ox":"oxidation states","v.r":"radius of M³⁺","v.col":"colour of M³⁺ in water",
  "col.none":"colourless","col.green":"green","col.lilac":"lilac","col.pink":"pink","col.yellow":"yellow",
  "t1":"{el} (Z = {Z}): its M³⁺ ion has {n} electrons in the {sh} orbitals, {u} of them unpaired, so the spin-only moment is about {mu} BM.",
  "t2.4f":"Lanthanoid contraction: the {el}³⁺ ion is {r} pm, {d} pm smaller than {a}³⁺ ({r0} pm). 4f electrons shield the growing nuclear charge poorly, so each step pulls the electron cloud in a little.",
  "t2.5f":"Actinoid contraction: the {el}³⁺ ion is about {r} pm, about {d} pm smaller than {a}³⁺ ({r0} pm). 5f electrons shield even worse than 4f, and the actinoids are all radioactive.",
  "t3":"Ask: why are zirconium (period 5) and hafnium (period 6) almost the same size, so hard to separate? (The 14 lanthanoids in between shrink the atoms just enough to cancel the extra shell.)",
  "t4.magnet":"Phone speakers, earbuds and electric motors use tiny but strong neodymium–iron–boron magnets. Nd³⁺ has 3 unpaired 4f electrons; their spins line up in the alloy.",
  "t4.uranium":"Uranium is an actinoid. In reactor fuel it is uranium dioxide (+4), and it also forms +6 compounds. Its 5f, 6d and 7s electrons are close in energy, so it can lose many of them.",
  "t4.contraction":"From La³⁺ to Lu³⁺ the radius falls by about 17 pm. Because of this, the lanthanoids are so alike that separating them takes many repeated steps.",
  "t4.phosphor":"Europium ions glow red when struck by energy, because electrons jump between 4f levels. They give the red in screens and in many white LEDs and lamps.",
  "c.row":"M³⁺ ions across the series","c.shrink":"radius shrinks →","c.orb":"f orbitals","c.graph":"radius of M³⁺ ions","c.ln":"lanthanoids","c.an":"actinoids",
  "q1":"On the board: {el} (Z = {Z}). Write the configuration of its M³⁺ ion and find the unpaired electrons and the spin-only magnetic moment.",
  "s1b":"{n} f electrons → {u} unpaired (one in each orbital first, then pairs)",
  "q2":"La³⁺ is 103.2 pm and {el}³⁺ is {r} pm. Find the contraction, and the average drop per element.",
  "s2b":"{k} steps from La → average drop = {d} pm per element",
  "q3":"Find the unpaired electrons and the spin-only magnetic moment of {ion}.",
  "q4":"Find the oxidation state of {m} in {f}."
 },
 es:{
   "sw.nmL":"lantano|cerio|praseodimio|neodimio|prometio|samario|europio|gadolinio|terbio|disprosio|holmio|erbio|tulio|iterbio|lutecio","sw.nmA":"actinio|torio|protactinio|uranio|neptunio|plutonio|americio|curio|berkelio|californio|einstenio|fermio|mendelevio|nobelio|laurencio","sw.el":"{nm} ({sym}), elemento {Z}","sw.radA":"Todos los actínidos son <b>radiactivos</b>: solo los manejan expertos formados.","sw.radPm":"El prometio es <b>radiactivo</b>: solo lo manejan expertos formados.","sw.magHome":"El altavoz de tu móvil tiene un imán diminuto y fuerte hecho con {el}.","sw.magOther":"Los imanes del móvil usan neodimio, pero tú elegiste {el}.","sw.uHome":"Las centrales parten átomos de {el} para dar calor.","sw.uOther":"El combustible de las centrales usa uranio, pero tú elegiste {el}.","sw.phHome":"La luz roja de las pantallas y de los {led} blancos sale de {el}.","sw.phOther":"La luz roja de las pantallas sale del europio, pero tú elegiste {el}.","sw.walk":"Este ejemplo recorre la fila de {a} a {b}. Estás en {el}, número {k} de 15.","sw.rowL":"Los lantánidos son la primera fila bajo la tabla principal. Cada paso añade un protón y un electrón a los <b>orbitales f</b>: 7 “cuartos”, 2 electrones cada uno.","sw.rowA":"Los actínidos son la segunda fila bajo la tabla principal. Cada paso añade un protón y un electrón a los <b>orbitales f</b>: 7 “cuartos”, 2 electrones cada uno.","sw.keep1":"{ion} ({sym} menos 3 electrones) conserva {n} electrón f.","sw.keep":"{ion} ({sym} menos 3 electrones) conserva {n} electrones f.","sw.f0":"Los cuartos están vacíos, así que hay 0 <b>desapareados</b> (solos).","sw.f14":"Cada cuarto tiene una pareja, así que hay 0 <b>desapareados</b> (solos).","sw.f7":"Hay uno en cada cuarto: 7 <b>desapareados</b> (solos), el máximo posible.","sw.fLow":"Cada uno ocupa primero un cuarto vacío, así que los {n} están <b>desapareados</b> (solos).","sw.f8":"7 se sientan uno por cuarto, luego el 8.º se empareja, así que 14 − {n} = {u} están <b>desapareados</b> (solos).","sw.fHi":"7 se sientan uno por cuarto, luego los otros {k} se emparejan, así que 14 − {n} = {u} están <b>desapareados</b> (solos).","sw.fHi1":"7 se sientan uno por cuarto, luego los otros {k} se emparejan, así que 14 − {n} = {u} está <b>desapareado</b> (solo).","sw.mag":"Los electrones desapareados son imanes diminutos: fuerza ≈ √({u} × {u2}) ≈ <b>{mu} {bm}</b> (unidad para imanes atómicos).","sw.mag0":"Sin electrones desapareados, un imán no lo atrae: <b>0 {bm}</b>.","sw.colNone":"En agua es incoloro.","sw.colEu":"En agua es incoloro, pero cuando le llega energía, sus electrones f saltan y dan luz roja.","sw.col":"En agua se ve {c}.","sw.oxTo":"{Nm} puede perder {list} o {last} electrones (de +{a} a +{last}).","sw.oxOr":"{Nm} puede perder {list} o {last} electrones (+{a} o +{last}).","sw.oxOne":"{Nm} suele perder solo {o} electrones ({ox}).","sw.fuel4":"En el combustible está en +4.","sw.abt":"unos {x}","sw.big":"Es el primero de la fila, así que su ion es el <b>más grande</b>: radio {r} pm (pm: una billonésima de metro).","sw.shrink":"Su radio es {r} pm (pm: una billonésima de metro). Eso es {r0} − {r1} = {d} pm menos que {s0}³⁺; más protones atraen a los electrones, así que los iones se <b>encogen</b> a lo largo de la fila.","sw.tryU":"Pruébalo: cambia la serie a {ser} y compara las líneas dorada (lantánidos) y azul (actínidos) del gráfico.","sw.tryN":"Pruébalo: pon “lugar en la serie” en {k}; mira las 7 casillas y el punto rosa del gráfico.",
  "name":"Elementos del bloque f: lantánidos y actínidos",
  "fsub":"en los lantánidos (La–Lu) los electrones llenan los orbitales 4f y en los actínidos (Ac–Lr) los 5f; los iones M³⁺ se encogen de forma continua en cada serie",
  "idea":"El bloque f ocupa dos filas bajo la tabla principal. En cada serie la carga nuclear sube uno en cada paso, pero el electrón f añadido apantalla mal, así que los electrones externos son atraídos y los iones se hacen más pequeños: la contracción lantánida. Los lantánidos muestran sobre todo +3; los actínidos muchos estados de oxidación (hasta +7) porque las energías 5f, 6d y 7s son cercanas. Los electrones f desapareados dan color y magnetismo.",
  "p.ser":"serie (4f lantánidos / 5f actínidos)","p.n":"lugar en la serie (electrones f en M³⁺)",
  "ex.magnet":"📱 Imán de neodimio del móvil","ex.uranium":"⚛️ Combustible de uranio en una central","ex.contraction":"🏫 Contracción lantánida","ex.phosphor":"📺 Fósforo rojo de europio",
  "v.el":"elemento","v.atom":"átomo","v.ion":"ion","v.u":"electrones desapareados","v.ox":"estados de oxidación","v.r":"radio de M³⁺","v.col":"color de M³⁺ en agua",
  "col.none":"incoloro","col.green":"verde","col.lilac":"lila","col.pink":"rosa","col.yellow":"amarillo",
  "t1":"{el} (Z = {Z}): su ion M³⁺ tiene {n} electrones en los orbitales {sh}, {u} desapareados, así que el momento de solo espín es de unos {mu} BM.",
  "t2.4f":"Contracción lantánida: el ion {el}³⁺ mide {r} pm, {d} pm menos que {a}³⁺ ({r0} pm). Los electrones 4f apantallan mal la carga nuclear creciente, y cada paso atrae un poco la nube electrónica.",
  "t2.5f":"Contracción actínida: el ion {el}³⁺ mide unos {r} pm, unos {d} pm menos que {a}³⁺ ({r0} pm). Los electrones 5f apantallan aún peor que los 4f, y todos los actínidos son radiactivos.",
  "t3":"Pregunta: ¿por qué el circonio (periodo 5) y el hafnio (periodo 6) tienen casi el mismo tamaño y cuesta tanto separarlos? (Los 14 lantánidos intermedios encogen los átomos justo lo que añade la capa extra.)",
  "t4.magnet":"Altavoces de móvil, auriculares y motores eléctricos usan imanes pequeños pero fuertes de neodimio, hierro y boro. El Nd³⁺ tiene 3 electrones 4f desapareados; sus espines se alinean en la aleación.",
  "t4.uranium":"El uranio es un actínido. En el combustible de los reactores está como dióxido de uranio (+4), y también forma compuestos +6. Sus electrones 5f, 6d y 7s tienen energías cercanas y puede perder muchos.",
  "t4.contraction":"Del La³⁺ al Lu³⁺ el radio baja unos 17 pm. Por eso los lantánidos se parecen tanto que separarlos exige muchos pasos repetidos.",
  "t4.phosphor":"Los iones de europio brillan en rojo al recibir energía, porque los electrones saltan entre niveles 4f. Dan el rojo de las pantallas y de muchos LED blancos y lámparas.",
  "c.row":"iones M³⁺ a lo largo de la serie","c.shrink":"el radio se encoge →","c.orb":"orbitales f","c.graph":"radio de los iones M³⁺","c.ln":"lantánidos","c.an":"actínidos",
  "q1":"En la pizarra: {el} (Z = {Z}). Escribe la configuración de su ion M³⁺ y halla los electrones desapareados y el momento magnético de solo espín.",
  "s1b":"{n} electrones f → {u} desapareados (primero uno en cada orbital, luego parejas)",
  "q2":"El La³⁺ mide 103.2 pm y el {el}³⁺ mide {r} pm. Halla la contracción y la disminución media por elemento.",
  "s2b":"{k} pasos desde el La → disminución media = {d} pm por elemento",
  "q3":"Halla los electrones desapareados y el momento magnético de solo espín del {ion}.",
  "q4":"Halla el estado de oxidación del {m} en {f}."
 },
 hi:{
   "sw.nmL":"लैंथेनम|सीरियम|प्रेसियोडिमियम|नियोडिमियम|प्रोमीथियम|समेरियम|यूरोपियम|गैडोलिनियम|टर्बियम|डिस्प्रोसियम|होल्मियम|अर्बियम|थूलियम|इटर्बियम|ल्यूटेशियम","sw.nmA":"ऐक्टिनियम|थोरियम|प्रोटैक्टिनियम|यूरेनियम|नेप्टूनियम|प्लूटोनियम|अमेरिशियम|क्यूरियम|बर्केलियम|कैलिफ़ोर्नियम|आइंस्टीनियम|फ़र्मियम|मेंडेलीवियम|नोबेलियम|लॉरेंसियम","sw.el":"{nm} ({sym}), तत्व {Z}","sw.radA":"सभी ऐक्टिनॉयड <b>रेडियोधर्मी</b> हैं: इन्हें केवल प्रशिक्षित विशेषज्ञ ही छूते हैं।","sw.radPm":"प्रोमीथियम <b>रेडियोधर्मी</b> है: इसे केवल प्रशिक्षित विशेषज्ञ ही छूते हैं।","sw.magHome":"तुम्हारे फ़ोन के स्पीकर में एक छोटा, ताक़तवर चुंबक है, जो इससे बना है: {el}।","sw.magOther":"फ़ोन के चुंबक नियोडिमियम से बनते हैं, पर तुमने चुना: {el}।","sw.uHome":"बिजलीघर ऊष्मा के लिए इसके परमाणु तोड़ते हैं: {el}।","sw.uOther":"बिजलीघर के ईंधन में यूरेनियम होता है, पर तुमने चुना: {el}।","sw.phHome":"स्क्रीन और सफ़ेद {led} की लाल रोशनी इससे आती है: {el}।","sw.phOther":"स्क्रीन की लाल रोशनी यूरोपियम से आती है, पर तुमने चुना: {el}।","sw.walk":"यह उदाहरण पंक्ति में {a} से {b} तक चलता है। तुम यहाँ हो: {el}, 15 में से संख्या {k}।","sw.rowL":"लैंथेनॉयड मुख्य सारणी के नीचे की पहली पंक्ति हैं। हर कदम पर <b>f कक्षकों</b> में एक प्रोटॉन और एक इलेक्ट्रॉन जुड़ता है: 7 “कमरे”, हर एक में 2 इलेक्ट्रॉन।","sw.rowA":"ऐक्टिनॉयड मुख्य सारणी के नीचे की दूसरी पंक्ति हैं। हर कदम पर <b>f कक्षकों</b> में एक प्रोटॉन और एक इलेक्ट्रॉन जुड़ता है: 7 “कमरे”, हर एक में 2 इलेक्ट्रॉन।","sw.keep1":"{ion} ({sym} में से 3 इलेक्ट्रॉन कम) में {n} f इलेक्ट्रॉन बचता है।","sw.keep":"{ion} ({sym} में से 3 इलेक्ट्रॉन कम) में {n} f इलेक्ट्रॉन बचते हैं।","sw.f0":"कमरे ख़ाली हैं, इसलिए 0 <b>अयुग्मित</b> (अकेले) हैं।","sw.f14":"हर कमरे में एक जोड़ा है, इसलिए 0 <b>अयुग्मित</b> (अकेले) हैं।","sw.f7":"हर कमरे में एक बैठा है: 7 <b>अयुग्मित</b> (अकेले), जितने हो सकते हैं उतने।","sw.fLow":"हर एक पहले ख़ाली कमरा लेता है, इसलिए सभी {n} <b>अयुग्मित</b> (अकेले) हैं।","sw.f8":"7 हर कमरे में एक-एक बैठते हैं, फिर 8वाँ जोड़ा बनाता है, इसलिए 14 − {n} = {u} <b>अयुग्मित</b> (अकेले) हैं।","sw.fHi":"7 हर कमरे में एक-एक बैठते हैं, फिर बाक़ी {k} जोड़े बनाते हैं, इसलिए 14 − {n} = {u} <b>अयुग्मित</b> (अकेले) हैं।","sw.fHi1":"7 हर कमरे में एक-एक बैठते हैं, फिर बाक़ी {k} जोड़े बनाते हैं, इसलिए 14 − {n} = {u} <b>अयुग्मित</b> (अकेला) है।","sw.mag":"अयुग्मित इलेक्ट्रॉन छोटे चुंबक हैं: ताक़त ≈ √({u} × {u2}) ≈ <b>{mu} {bm}</b> (परमाणु चुंबकों की इकाई)।","sw.mag0":"कोई अयुग्मित इलेक्ट्रॉन नहीं, इसलिए चुंबक इसे नहीं खींचता: <b>0 {bm}</b>।","sw.colNone":"पानी में यह रंगहीन है।","sw.colEu":"पानी में यह रंगहीन है, पर जब इस पर ऊर्जा पड़ती है, इसके f इलेक्ट्रॉन उछलते हैं और लाल रोशनी देते हैं।","sw.col":"पानी में यह ऐसा दिखता है: {c}।","sw.oxTo":"{Nm} {list} या {last} इलेक्ट्रॉन खो सकता है (+{a} से +{last} तक)।","sw.oxOr":"{Nm} {list} या {last} इलेक्ट्रॉन खो सकता है (+{a} या +{last})।","sw.oxOne":"{Nm} आमतौर पर केवल {o} इलेक्ट्रॉन खोता है ({ox})।","sw.fuel4":"ईंधन में यह +4 होता है।","sw.abt":"लगभग {x}","sw.big":"यह पंक्ति में पहला है, इसलिए इसका आयन <b>सबसे बड़ा</b> है: त्रिज्या {r} pm (pm: मीटर का खरबवाँ भाग)।","sw.shrink":"इसकी त्रिज्या {r} pm है (pm: मीटर का खरबवाँ भाग)। यह {s0}³⁺ से {r0} − {r1} = {d} pm कम है; ज़्यादा प्रोटॉन इलेक्ट्रॉनों को अंदर खींचते हैं, इसलिए पंक्ति में आगे आयन <b>सिकुड़ते</b> हैं।","sw.tryU":"करके देखो: श्रेणी को {ser} पर बदलो और ग्राफ़ पर सुनहरी (लैंथेनॉयड) और नीली (ऐक्टिनॉयड) रेखाओं की तुलना करो।","sw.tryN":"करके देखो: “श्रेणी में स्थान” को {k} पर रखो; 7 खाने और ग्राफ़ पर गुलाबी बिंदु देखो।",
  "name":"f-ब्लॉक तत्व: लैंथेनॉयड और ऐक्टिनॉयड",
  "fsub":"लैंथेनॉयडों (La–Lu) में इलेक्ट्रॉन 4f कक्षक भरते हैं और ऐक्टिनॉयडों (Ac–Lr) में 5f कक्षक; हर श्रेणी में M³⁺ आयन लगातार छोटे होते जाते हैं",
  "idea":"f-ब्लॉक मुख्य सारणी के नीचे दो पंक्तियों में है। श्रेणी में आगे बढ़ने पर हर कदम पर नाभिकीय आवेश एक बढ़ता है, पर जुड़ा f इलेक्ट्रॉन ठीक से परिरक्षण नहीं करता, इसलिए बाहरी इलेक्ट्रॉन भीतर खिंचते हैं और आयन छोटे होते जाते हैं: लैंथेनॉयड आकुंचन। लैंथेनॉयड मुख्यतः +3 दिखाते हैं; ऐक्टिनॉयड कई ऑक्सीकरण अवस्थाएँ (+7 तक) दिखाते हैं क्योंकि 5f, 6d और 7s की ऊर्जाएँ पास-पास हैं। अयुग्मित f इलेक्ट्रॉन रंग और चुंबकत्व देते हैं।",
  "p.ser":"श्रेणी (4f लैंथेनॉयड / 5f ऐक्टिनॉयड)","p.n":"श्रेणी में स्थान (M³⁺ में f इलेक्ट्रॉन)",
  "ex.magnet":"📱 फ़ोन में नियोडिमियम चुंबक","ex.uranium":"⚛️ बिजलीघर में यूरेनियम ईंधन","ex.contraction":"🏫 लैंथेनॉयड आकुंचन","ex.phosphor":"📺 यूरोपियम लाल फ़ॉस्फ़र",
  "v.el":"तत्व","v.atom":"परमाणु","v.ion":"आयन","v.u":"अयुग्मित इलेक्ट्रॉन","v.ox":"ऑक्सीकरण अवस्थाएँ","v.r":"M³⁺ की त्रिज्या","v.col":"जल में M³⁺ का रंग",
  "col.none":"रंगहीन","col.green":"हरा","col.lilac":"हल्का बैंगनी","col.pink":"गुलाबी","col.yellow":"पीला",
  "t1":"{el} (Z = {Z}): इसके M³⁺ आयन में {sh} कक्षकों में {n} इलेक्ट्रॉन हैं, जिनमें {u} अयुग्मित हैं, इसलिए केवल-चक्रण आघूर्ण लगभग {mu} BM है।",
  "t2.4f":"लैंथेनॉयड आकुंचन: {el}³⁺ आयन {r} pm का है, {a}³⁺ ({r0} pm) से {d} pm छोटा। 4f इलेक्ट्रॉन बढ़ते नाभिकीय आवेश का परिरक्षण ठीक से नहीं करते, इसलिए हर कदम पर इलेक्ट्रॉन बादल थोड़ा भीतर खिंचता है।",
  "t2.5f":"ऐक्टिनॉयड आकुंचन: {el}³⁺ आयन लगभग {r} pm का है, {a}³⁺ ({r0} pm) से लगभग {d} pm छोटा। 5f इलेक्ट्रॉन 4f से भी कम परिरक्षण करते हैं, और सभी ऐक्टिनॉयड रेडियोऐक्टिव हैं।",
  "t3":"पूछिए: ज़िरकोनियम (आवर्त 5) और हैफ़्नियम (आवर्त 6) लगभग एक ही आकार के क्यों हैं, जिससे उन्हें अलग करना कठिन है? (बीच के 14 लैंथेनॉयड परमाणुओं को उतना ही सिकोड़ देते हैं जितना अतिरिक्त कोश बढ़ाता है।)",
  "t4.magnet":"फ़ोन के स्पीकर, ईयरबड और बिजली की मोटरें नियोडिमियम-लोहा-बोरॉन के छोटे पर शक्तिशाली चुंबक इस्तेमाल करती हैं। Nd³⁺ में 3 अयुग्मित 4f इलेक्ट्रॉन हैं; मिश्रधातु में उनके चक्रण एक सीध में आ जाते हैं।",
  "t4.uranium":"यूरेनियम एक ऐक्टिनॉयड है। रिऐक्टर ईंधन में यह यूरेनियम डाइऑक्साइड (+4) के रूप में है, और +6 यौगिक भी बनाता है। इसके 5f, 6d और 7s इलेक्ट्रॉनों की ऊर्जाएँ पास हैं, इसलिए यह कई इलेक्ट्रॉन खो सकता है।",
  "t4.contraction":"La³⁺ से Lu³⁺ तक त्रिज्या लगभग 17 pm घटती है। इसी कारण लैंथेनॉयड इतने समान हैं कि उन्हें अलग करने में कई बार दोहराए चरण लगते हैं।",
  "t4.phosphor":"यूरोपियम आयन ऊर्जा पाने पर लाल चमकते हैं, क्योंकि इलेक्ट्रॉन 4f स्तरों के बीच कूदते हैं। स्क्रीनों और कई सफ़ेद एलईडी व लैंपों का लाल रंग इन्हीं से आता है।",
  "c.row":"श्रेणी में M³⁺ आयन","c.shrink":"त्रिज्या घटती है →","c.orb":"f कक्षक","c.graph":"M³⁺ आयनों की त्रिज्या","c.ln":"लैंथेनॉयड","c.an":"ऐक्टिनॉयड",
  "q1":"बोर्ड पर: {el} (Z = {Z})। इसके M³⁺ आयन का विन्यास लिखिए और अयुग्मित इलेक्ट्रॉन तथा केवल-चक्रण चुंबकीय आघूर्ण ज्ञात कीजिए।",
  "s1b":"{n} f इलेक्ट्रॉन → {u} अयुग्मित (पहले हर कक्षक में एक, फिर जोड़े)",
  "q2":"La³⁺ 103.2 pm और {el}³⁺ {r} pm है। आकुंचन और प्रति तत्व औसत कमी ज्ञात कीजिए।",
  "s2b":"La से {k} कदम → औसत कमी = {d} pm प्रति तत्व",
  "q3":"{ion} के अयुग्मित इलेक्ट्रॉन और केवल-चक्रण चुंबकीय आघूर्ण ज्ञात कीजिए।",
  "q4":"{f} में {m} की ऑक्सीकरण अवस्था ज्ञात कीजिए।"
 },
 te:{
   "sw.nmL":"లాంథనం|సీరియం|ప్రాసియోడిమియం|నియోడిమియం|ప్రొమీథియం|సమేరియం|యూరోపియం|గాడోలినియం|టెర్బియం|డిస్ప్రోసియం|హోల్మియం|ఎర్బియం|థూలియం|ఇటర్బియం|లుటీషియం","sw.nmA":"ఆక్టినియం|థోరియం|ప్రొటాక్టినియం|యురేనియం|నెప్ట్యూనియం|ప్లుటోనియం|అమెరిషియం|క్యూరియం|బెర్కెలియం|కాలిఫోర్నియం|ఐన్‌స్టీనియం|ఫెర్మియం|మెండలీవియం|నోబెలియం|లారెన్షియం","sw.el":"{nm} ({sym}), మూలకం {Z}","sw.radA":"ఆక్టినాయిడ్లు అన్నీ <b>రేడియోధార్మికమైనవి</b>: శిక్షణ పొందిన నిపుణులు మాత్రమే వాటిని వాడతారు.","sw.radPm":"ప్రొమీథియం <b>రేడియోధార్మికమైనది</b>: శిక్షణ పొందిన నిపుణులు మాత్రమే దాన్ని వాడతారు.","sw.magHome":"నీ ఫోన్ స్పీకర్‌లో చిన్న, బలమైన అయస్కాంతం ఉంది; దాన్ని చేసిన మూలకం: {el}.","sw.magOther":"ఫోన్ అయస్కాంతాలకు నియోడిమియం వాడతారు, కానీ నువ్వు ఎంచుకున్నది: {el}.","sw.uHome":"విద్యుత్ కేంద్రాలు వేడి కోసం ఈ మూలకం పరమాణువులను చీలుస్తాయి: {el}.","sw.uOther":"విద్యుత్ కేంద్రాల ఇంధనంలో యురేనియం వాడతారు, కానీ నువ్వు ఎంచుకున్నది: {el}.","sw.phHome":"తెరలు, తెల్లని {led} లలోని ఎరుపు కాంతి వచ్చేది దీని నుంచి: {el}.","sw.phOther":"తెరల ఎరుపు కాంతి యూరోపియం నుంచి వస్తుంది, కానీ నువ్వు ఎంచుకున్నది: {el}.","sw.walk":"ఈ ఉదాహరణ వరుసలో మొదటిది {a}, చివరిది {b}. నువ్వు ఉన్నది: {el}, 15 లో సంఖ్య {k}.","sw.rowL":"లాంథనాయిడ్లు ప్రధాన పట్టిక కింద మొదటి వరుస. ప్రతి అడుగులో <b>f ఆర్బిటాళ్లకు</b> ఒక ప్రోటాన్, ఒక ఎలక్ట్రాన్ చేరతాయి: 7 “గదులు”, ఒక్కోదానిలో 2 ఎలక్ట్రాన్లు.","sw.rowA":"ఆక్టినాయిడ్లు ప్రధాన పట్టిక కింద రెండో వరుస. ప్రతి అడుగులో <b>f ఆర్బిటాళ్లకు</b> ఒక ప్రోటాన్, ఒక ఎలక్ట్రాన్ చేరతాయి: 7 “గదులు”, ఒక్కోదానిలో 2 ఎలక్ట్రాన్లు.","sw.keep1":"{ion} ({sym} నుంచి 3 ఎలక్ట్రాన్లు తీసివేస్తే) లో మిగిలే f ఎలక్ట్రాన్లు: {n}.","sw.keep":"{ion} ({sym} నుంచి 3 ఎలక్ట్రాన్లు తీసివేస్తే) లో మిగిలే f ఎలక్ట్రాన్లు: {n}.","sw.f0":"గదులు ఖాళీ, కాబట్టి <b>జతకాని</b> (ఒంటరి) ఎలక్ట్రాన్లు 0.","sw.f14":"ప్రతి గదిలో ఒక జత ఉంది, కాబట్టి <b>జతకాని</b> (ఒంటరి) ఎలక్ట్రాన్లు 0.","sw.f7":"ప్రతి గదిలో ఒకటి కూర్చుంది: 7 <b>జతకాని</b> (ఒంటరి) ఎలక్ట్రాన్లు, సాధ్యమైనంత ఎక్కువ.","sw.fLow":"ప్రతిదీ ముందుగా ఖాళీ గదిని తీసుకుంటుంది, కాబట్టి {n} ఎలక్ట్రాన్లూ <b>జతకానివి</b> (ఒంటరివి).","sw.f8":"7 ఒక్కో గదిలో ఒక్కటిగా కూర్చుంటాయి, తర్వాత 8వది జత కడుతుంది, కాబట్టి 14 − {n} = {u} <b>జతకానివి</b> (ఒంటరివి).","sw.fHi":"7 ఒక్కో గదిలో ఒక్కటిగా కూర్చుంటాయి, తర్వాత మిగిలిన {k} జత కడతాయి, కాబట్టి 14 − {n} = {u} <b>జతకానివి</b> (ఒంటరివి).","sw.fHi1":"7 ఒక్కో గదిలో ఒక్కటిగా కూర్చుంటాయి, తర్వాత మిగిలిన {k} జత కడతాయి, కాబట్టి 14 − {n} = {u} <b>జతకానిది</b> (ఒంటరిది).","sw.mag":"జతకాని ఎలక్ట్రాన్లు చిన్న అయస్కాంతాలు: బలం ≈ √({u} × {u2}) ≈ <b>{mu} {bm}</b> (పరమాణు అయస్కాంతాల ప్రమాణం).","sw.mag0":"జతకాని ఎలక్ట్రాన్లు లేవు, కాబట్టి అయస్కాంతం దీన్ని లాగదు: <b>0 {bm}</b>.","sw.colNone":"నీటిలో ఇది రంగులేనిది.","sw.colEu":"నీటిలో ఇది రంగులేనిది, కానీ దానిపై శక్తి పడినప్పుడు దాని f ఎలక్ట్రాన్లు ఎగిరి ఎరుపు కాంతిని ఇస్తాయి.","sw.col":"నీటిలో దీని రంగు: {c}.","sw.oxTo":"{Nm} కోల్పోగల ఎలక్ట్రాన్లు: {list} లేదా {last} (+{a} నుంచి +{last} వరకు).","sw.oxOr":"{Nm} కోల్పోగల ఎలక్ట్రాన్లు: {list} లేదా {last} (+{a} లేదా +{last}).","sw.oxOne":"{Nm} సాధారణంగా కోల్పోయే ఎలక్ట్రాన్లు {o} మాత్రమే ({ox}).","sw.fuel4":"ఇంధనంలో ఇది +4.","sw.abt":"సుమారు {x}","sw.big":"ఇది వరుసలో మొదటిది, కాబట్టి దీని అయాన్ <b>అన్నిటికంటే పెద్దది</b>: వ్యాసార్థం {r} pm (pm: మీటరులో ట్రిలియన్ వంతు).","sw.shrink":"దీని వ్యాసార్థం {r} pm (pm: మీటరులో ట్రిలియన్ వంతు). ఇది {s0}³⁺ కంటే {r0} − {r1} = {d} pm తక్కువ; ఎక్కువ ప్రోటాన్లు ఎలక్ట్రాన్లను లోపలికి లాగుతాయి, కాబట్టి వరుసలో ముందుకు వెళ్లే కొద్దీ అయాన్లు <b>కుంచించుకుపోతాయి</b>.","sw.tryU":"ప్రయత్నించు: శ్రేణిని {ser} కి మార్చి, గ్రాఫ్‌లోని బంగారు రంగు (లాంథనాయిడ్), నీలం (ఆక్టినాయిడ్) గీతలను పోల్చు.","sw.tryN":"ప్రయత్నించు: “శ్రేణిలో స్థానం” ను {k} కి పెట్టు; 7 పెట్టెలను, గ్రాఫ్‌లోని గులాబీ చుక్కను చూడు.",
  "name":"f-బ్లాక్ మూలకాలు: లాంథనాయిడ్లు, ఆక్టినాయిడ్లు",
  "fsub":"లాంథనాయిడ్లలో (La–Lu) ఎలక్ట్రాన్లు 4f ఆర్బిటాళ్ళను, ఆక్టినాయిడ్లలో (Ac–Lr) 5f ఆర్బిటాళ్ళను నింపుతాయి; ప్రతి శ్రేణిలో M³⁺ అయాన్లు క్రమంగా చిన్నవవుతాయి",
  "idea":"f-బ్లాక్ ప్రధాన పట్టిక కింద రెండు వరుసల్లో ఉంటుంది. శ్రేణిలో ప్రతి అడుగుకు కేంద్రక ఆవేశం ఒకటి పెరుగుతుంది, కానీ చేరిన f ఎలక్ట్రాన్ సరిగా పరిరక్షించదు, కాబట్టి బాహ్య ఎలక్ట్రాన్లు లోపలికి లాగబడి అయాన్లు చిన్నవవుతాయి: లాంథనాయిడ్ సంకోచం. లాంథనాయిడ్లు ప్రధానంగా +3 చూపుతాయి; ఆక్టినాయిడ్లు అనేక ఆక్సీకరణ స్థితులు (+7 వరకు) చూపుతాయి, ఎందుకంటే 5f, 6d, 7s శక్తులు దగ్గరగా ఉంటాయి. జతకూడని f ఎలక్ట్రాన్లు రంగు, అయస్కాంతత్వం ఇస్తాయి.",
  "p.ser":"శ్రేణి (4f లాంథనాయిడ్ / 5f ఆక్టినాయిడ్)","p.n":"శ్రేణిలో స్థానం (M³⁺ లో f ఎలక్ట్రాన్లు)",
  "ex.magnet":"📱 ఫోన్‌లో నియోడిమియం అయస్కాంతం","ex.uranium":"⚛️ విద్యుత్ కేంద్రంలో యురేనియం ఇంధనం","ex.contraction":"🏫 లాంథనాయిడ్ సంకోచం","ex.phosphor":"📺 యూరోపియం ఎరుపు ఫాస్ఫర్",
  "v.el":"మూలకం","v.atom":"పరమాణువు","v.ion":"అయాన్","v.u":"జతకూడని ఎలక్ట్రాన్లు","v.ox":"ఆక్సీకరణ స్థితులు","v.r":"M³⁺ వ్యాసార్ధం","v.col":"నీటిలో M³⁺ రంగు",
  "col.none":"రంగులేనిది","col.green":"ఆకుపచ్చ","col.lilac":"లేత ఊదా","col.pink":"గులాబీ","col.yellow":"పసుపు",
  "t1":"{el} (Z = {Z}): దాని M³⁺ అయాన్‌లో {sh} ఆర్బిటాళ్ళలో {n} ఎలక్ట్రాన్లు, వాటిలో {u} జతకూడనివి, కాబట్టి స్పిన్-మాత్ర భ్రామకం సుమారు {mu} BM.",
  "t2.4f":"లాంథనాయిడ్ సంకోచం: {el}³⁺ అయాన్ {r} pm, {a}³⁺ ({r0} pm) కంటే {d} pm చిన్నది. 4f ఎలక్ట్రాన్లు పెరిగే కేంద్రక ఆవేశాన్ని సరిగా పరిరక్షించవు, కాబట్టి ప్రతి అడుగులో ఎలక్ట్రాన్ మేఘం కొంచెం లోపలికి లాగబడుతుంది.",
  "t2.5f":"ఆక్టినాయిడ్ సంకోచం: {el}³⁺ అయాన్ సుమారు {r} pm, {a}³⁺ ({r0} pm) కంటే సుమారు {d} pm చిన్నది. 5f ఎలక్ట్రాన్లు 4f కంటే ఇంకా తక్కువ పరిరక్షిస్తాయి, అన్ని ఆక్టినాయిడ్లు రేడియోధార్మికాలు.",
  "t3":"అడగండి: జిర్కోనియం (5వ పీరియడ్), హాఫ్నియం (6వ పీరియడ్) దాదాపు ఒకే పరిమాణంలో ఎందుకు ఉంటాయి, వేరుచేయడం ఎందుకు కష్టం? (మధ్యలోని 14 లాంథనాయిడ్లు అదనపు కర్పరం పెంచినంత మేరకే పరమాణువులను కుదిస్తాయి.)",
  "t4.magnet":"ఫోన్ స్పీకర్లు, ఇయర్‌బడ్‌లు, విద్యుత్ మోటార్లు నియోడిమియం-ఇనుము-బోరాన్ చిన్న కానీ బలమైన అయస్కాంతాలను వాడతాయి. Nd³⁺ లో 3 జతకూడని 4f ఎలక్ట్రాన్లు ఉంటాయి; మిశ్రలోహంలో వాటి స్పిన్‌లు ఒకే దిశలో అమరుతాయి.",
  "t4.uranium":"యురేనియం ఒక ఆక్టినాయిడ్. రియాక్టర్ ఇంధనంలో ఇది యురేనియం డయాక్సైడ్ (+4) గా ఉంటుంది, +6 సమ్మేళనాలనూ ఏర్పరుస్తుంది. దాని 5f, 6d, 7s ఎలక్ట్రాన్ల శక్తులు దగ్గరగా ఉంటాయి, కాబట్టి అది చాలా ఎలక్ట్రాన్లను కోల్పోగలదు.",
  "t4.contraction":"La³⁺ నుండి Lu³⁺ వరకు వ్యాసార్ధం సుమారు 17 pm తగ్గుతుంది. అందుకే లాంథనాయిడ్లు ఎంతో పోలి ఉంటాయి, వాటిని వేరుచేయడానికి ఎన్నో పునరావృత దశలు కావాలి.",
  "t4.phosphor":"యూరోపియం అయాన్లు శక్తి అందినప్పుడు ఎరుపుగా మెరుస్తాయి, ఎందుకంటే ఎలక్ట్రాన్లు 4f స్థాయిల మధ్య దూకుతాయి. తెరల్లో, చాలా తెల్ల ఎల్ఈడీలు, దీపాల్లో ఎరుపు రంగు వీటి నుండే వస్తుంది.",
  "c.row":"శ్రేణిలో M³⁺ అయాన్లు","c.shrink":"వ్యాసార్ధం తగ్గుతుంది →","c.orb":"f ఆర్బిటాళ్ళు","c.graph":"M³⁺ అయాన్ల వ్యాసార్ధం","c.ln":"లాంథనాయిడ్లు","c.an":"ఆక్టినాయిడ్లు",
  "q1":"బోర్డుపై: {el} (Z = {Z}). దాని M³⁺ అయాన్ విన్యాసం రాసి, జతకూడని ఎలక్ట్రాన్లు, స్పిన్-మాత్ర అయస్కాంత భ్రామకం కనుగొనండి.",
  "s1b":"{n} f ఎలక్ట్రాన్లు → {u} జతకూడనివి (మొదట ప్రతి ఆర్బిటాల్‌లో ఒకటి, తర్వాత జతలు)",
  "q2":"La³⁺ 103.2 pm, {el}³⁺ {r} pm. సంకోచం, ఒక్కో మూలకానికి సగటు తగ్గుదల కనుగొనండి.",
  "s2b":"La నుండి {k} అడుగులు → సగటు తగ్గుదల = ఒక్కో మూలకానికి {d} pm",
  "q3":"{ion} లో జతకూడని ఎలక్ట్రాన్లు, స్పిన్-మాత్ర అయస్కాంత భ్రామకం కనుగొనండి.",
  "q4":"{f} లో {m} ఆక్సీకరణ స్థితి కనుగొనండి."
 },
 ta:{
   "sw.nmL":"லாந்தனம்|சீரியம்|பிரசியோடைமியம்|நியோடைமியம்|புரோமித்தியம்|சமாரியம்|யூரோப்பியம்|கடோலினியம்|டெர்பியம்|டிஸ்புரோசியம்|ஹோல்மியம்|எர்பியம்|தூலியம்|இட்டெர்பியம்|லுட்டீசியம்","sw.nmA":"ஆக்டினியம்|தோரியம்|புரோட்டாக்டினியம்|யுரேனியம்|நெப்டியூனியம்|புளூட்டோனியம்|அமெரிசியம்|கியூரியம்|பெர்க்கெலியம்|கலிஃபோர்னியம்|ஐன்ஸ்டீனியம்|ஃபெர்மியம்|மெண்டலீவியம்|நொபேலியம்|லாரன்சியம்","sw.el":"{nm} ({sym}), தனிமம் {Z}","sw.radA":"எல்லா ஆக்டினைடுகளும் <b>கதிரியக்கம்</b> கொண்டவை: பயிற்சி பெற்ற வல்லுநர்கள் மட்டுமே அவற்றைக் கையாளுவார்கள்.","sw.radPm":"புரோமித்தியம் <b>கதிரியக்கம்</b> கொண்டது: பயிற்சி பெற்ற வல்லுநர்கள் மட்டுமே அதைக் கையாளுவார்கள்.","sw.magHome":"உன் கைபேசி ஒலிபெருக்கியில் சிறிய, வலிமையான காந்தம் உள்ளது; அதைச் செய்த தனிமம்: {el}.","sw.magOther":"கைபேசி காந்தங்களுக்கு நியோடைமியம் பயன்படுகிறது, ஆனால் நீ தேர்ந்தெடுத்தது: {el}.","sw.uHome":"மின் நிலையங்கள் வெப்பத்துக்காக இந்தத் தனிமத்தின் அணுக்களைப் பிளக்கின்றன: {el}.","sw.uOther":"மின் நிலைய எரிபொருளில் யுரேனியம் பயன்படுகிறது, ஆனால் நீ தேர்ந்தெடுத்தது: {el}.","sw.phHome":"திரைகள், வெள்ளை {led}-களின் சிவப்பு ஒளி வருவது இதிலிருந்து: {el}.","sw.phOther":"திரைகளின் சிவப்பு ஒளி யூரோப்பியத்திலிருந்து வருகிறது, ஆனால் நீ தேர்ந்தெடுத்தது: {el}.","sw.walk":"இந்த எடுத்துக்காட்டில் வரிசையின் முதல் தனிமம் {a}, கடைசி {b}. நீ இருப்பது: {el}, 15-இல் எண் {k}.","sw.rowL":"லாந்தனைடுகள் முதன்மை அட்டவணைக்குக் கீழே உள்ள முதல் வரிசை. ஒவ்வொரு படியிலும் <b>f ஆர்பிட்டால்களில்</b> ஒரு புரோட்டானும் ஒரு எலக்ட்ரானும் சேர்கின்றன: 7 “அறைகள்”, ஒவ்வொன்றிலும் 2 எலக்ட்ரான்கள்.","sw.rowA":"ஆக்டினைடுகள் முதன்மை அட்டவணைக்குக் கீழே உள்ள இரண்டாம் வரிசை. ஒவ்வொரு படியிலும் <b>f ஆர்பிட்டால்களில்</b> ஒரு புரோட்டானும் ஒரு எலக்ட்ரானும் சேர்கின்றன: 7 “அறைகள்”, ஒவ்வொன்றிலும் 2 எலக்ட்ரான்கள்.","sw.keep1":"{ion} ({sym}-இலிருந்து 3 எலக்ட்ரான்கள் நீக்கியது) இல் மீதமுள்ள f எலக்ட்ரான்கள்: {n}.","sw.keep":"{ion} ({sym}-இலிருந்து 3 எலக்ட்ரான்கள் நீக்கியது) இல் மீதமுள்ள f எலக்ட்ரான்கள்: {n}.","sw.f0":"அறைகள் காலியாக உள்ளன, எனவே <b>இணையாகாத</b> (தனித்த) எலக்ட்ரான்கள் 0.","sw.f14":"ஒவ்வொரு அறையிலும் ஓர் இணை உள்ளது, எனவே <b>இணையாகாத</b> (தனித்த) எலக்ட்ரான்கள் 0.","sw.f7":"ஒவ்வொரு அறையிலும் ஒன்று அமர்ந்துள்ளது: 7 <b>இணையாகாத</b> (தனித்த) எலக்ட்ரான்கள், அதிகபட்சம்.","sw.fLow":"ஒவ்வொன்றும் முதலில் காலி அறையை எடுக்கிறது, எனவே {n} எலக்ட்ரான்களும் <b>இணையாகாதவை</b> (தனித்தவை).","sw.f8":"7 ஒவ்வோர் அறையிலும் ஒன்றாக அமர்கின்றன, பின் 8-வது இணை சேர்கிறது, எனவே 14 − {n} = {u} <b>இணையாகாதவை</b> (தனித்தவை).","sw.fHi":"7 ஒவ்வோர் அறையிலும் ஒன்றாக அமர்கின்றன, பின் மீதமுள்ள {k} இணை சேர்கின்றன, எனவே 14 − {n} = {u} <b>இணையாகாதவை</b> (தனித்தவை).","sw.fHi1":"7 ஒவ்வோர் அறையிலும் ஒன்றாக அமர்கின்றன, பின் மீதமுள்ள {k} இணை சேர்கின்றன, எனவே 14 − {n} = {u} <b>இணையாகாதது</b> (தனித்தது).","sw.mag":"இணையாகாத எலக்ட்ரான்கள் சிறிய காந்தங்கள்: வலிமை ≈ √({u} × {u2}) ≈ <b>{mu} {bm}</b> (அணுக் காந்தங்களின் அலகு).","sw.mag0":"இணையாகாத எலக்ட்ரான்கள் இல்லை, எனவே காந்தம் இதை இழுக்காது: <b>0 {bm}</b>.","sw.colNone":"நீரில் இது நிறமற்றது.","sw.colEu":"நீரில் இது நிறமற்றது, ஆனால் இதன் மீது ஆற்றல் படும்போது இதன் f எலக்ட்ரான்கள் தாவி சிவப்பு ஒளியைத் தருகின்றன.","sw.col":"நீரில் இதன் நிறம்: {c}.","sw.oxTo":"{Nm} இழக்கக்கூடிய எலக்ட்ரான்கள்: {list} அல்லது {last} (+{a} முதல் +{last} வரை).","sw.oxOr":"{Nm} இழக்கக்கூடிய எலக்ட்ரான்கள்: {list} அல்லது {last} (+{a} அல்லது +{last}).","sw.oxOne":"{Nm} வழக்கமாக இழக்கும் எலக்ட்ரான்கள் {o} மட்டுமே ({ox}).","sw.fuel4":"எரிபொருளில் இது +4.","sw.abt":"சுமார் {x}","sw.big":"இது வரிசையில் முதலாவது, எனவே இதன் அயனி <b>மிகப் பெரியது</b>: ஆரம் {r} pm (pm: மீட்டரில் டிரில்லியனில் ஒரு பங்கு).","sw.shrink":"இதன் ஆரம் {r} pm (pm: மீட்டரில் டிரில்லியனில் ஒரு பங்கு). இது {s0}³⁺-ஐவிட {r0} − {r1} = {d} pm குறைவு; அதிகப் புரோட்டான்கள் எலக்ட்ரான்களை உள்ளே இழுக்கின்றன, எனவே வரிசையில் செல்லச் செல்ல அயனிகள் <b>சுருங்குகின்றன</b>.","sw.tryU":"முயன்று பார்: வரிசையை {ser} என மாற்றி, வரைபடத்தில் தங்க நிற (லாந்தனைடு), நீல நிற (ஆக்டினைடு) கோடுகளை ஒப்பிடு.","sw.tryN":"முயன்று பார்: “வரிசையில் இடம்” என்பதை {k} என வை; 7 பெட்டிகளையும் வரைபடத்தில் இளஞ்சிவப்புப் புள்ளியையும் பார்.",
  "name":"f-தொகுதி தனிமங்கள்: லாந்தனைடுகள், ஆக்டினைடுகள்",
  "fsub":"லாந்தனைடுகளில் (La–Lu) எலக்ட்ரான்கள் 4f ஆர்பிட்டால்களையும், ஆக்டினைடுகளில் (Ac–Lr) 5f ஆர்பிட்டால்களையும் நிரப்புகின்றன; ஒவ்வொரு வரிசையிலும் M³⁺ அயனிகள் படிப்படியாகச் சிறியதாகின்றன",
  "idea":"f-தொகுதி முதன்மை அட்டவணைக்குக் கீழே இரு வரிசைகளில் உள்ளது. வரிசையில் ஒவ்வொரு படியிலும் அணுக்கரு மின்சுமை ஒன்று கூடுகிறது, ஆனால் சேர்ந்த f எலக்ட்ரான் சரியாக மறைப்பதில்லை; எனவே வெளி எலக்ட்ரான்கள் உள்ளே இழுக்கப்பட்டு அயனிகள் சிறியதாகின்றன: லாந்தனைடு குறுக்கம். லாந்தனைடுகள் பெரும்பாலும் +3 காட்டுகின்றன; ஆக்டினைடுகள் பல ஆக்சிஜனேற்ற நிலைகளை (+7 வரை) காட்டுகின்றன, ஏனெனில் 5f, 6d, 7s ஆற்றல்கள் நெருக்கமானவை. இணையாகாத f எலக்ட்ரான்கள் நிறமும் காந்தத்தன்மையும் தருகின்றன.",
  "p.ser":"வரிசை (4f லாந்தனைடு / 5f ஆக்டினைடு)","p.n":"வரிசையில் இடம் (M³⁺ இல் f எலக்ட்ரான்கள்)",
  "ex.magnet":"📱 கைப்பேசியில் நியோடிமியம் காந்தம்","ex.uranium":"⚛️ மின் நிலையத்தில் யுரேனியம் எரிபொருள்","ex.contraction":"🏫 லாந்தனைடு குறுக்கம்","ex.phosphor":"📺 யூரோப்பியம் சிவப்பு பாஸ்பர்",
  "v.el":"தனிமம்","v.atom":"அணு","v.ion":"அயனி","v.u":"இணையாகாத எலக்ட்ரான்கள்","v.ox":"ஆக்சிஜனேற்ற நிலைகள்","v.r":"M³⁺ இன் ஆரம்","v.col":"நீரில் M³⁺ இன் நிறம்",
  "col.none":"நிறமற்றது","col.green":"பச்சை","col.lilac":"இளஞ்சிவப்பு ஊதா","col.pink":"இளஞ்சிவப்பு","col.yellow":"மஞ்சள்",
  "t1":"{el} (Z = {Z}): இதன் M³⁺ அயனியில் {sh} ஆர்பிட்டால்களில் {n} எலக்ட்ரான்கள், அவற்றில் {u} இணையாகாதவை; எனவே சுழற்சி-மட்டும் திருப்புத்திறன் சுமார் {mu} BM.",
  "t2.4f":"லாந்தனைடு குறுக்கம்: {el}³⁺ அயனி {r} pm, {a}³⁺ ({r0} pm) ஐ விட {d} pm சிறியது. 4f எலக்ட்ரான்கள் வளரும் அணுக்கரு மின்சுமையைச் சரியாக மறைப்பதில்லை; எனவே ஒவ்வொரு படியிலும் எலக்ட்ரான் மேகம் சற்று உள்ளே இழுக்கப்படுகிறது.",
  "t2.5f":"ஆக்டினைடு குறுக்கம்: {el}³⁺ அயனி சுமார் {r} pm, {a}³⁺ ({r0} pm) ஐ விட சுமார் {d} pm சிறியது. 5f எலக்ட்ரான்கள் 4f ஐ விடவும் குறைவாக மறைக்கின்றன; எல்லா ஆக்டினைடுகளும் கதிரியக்கத் தன்மையுடையவை.",
  "t3":"கேளுங்கள்: சிர்கோனியம் (5 ஆம் வரிசை), ஹாஃப்னியம் (6 ஆம் வரிசை) ஏன் ஏறக்குறைய ஒரே அளவில் உள்ளன, பிரிப்பது ஏன் கடினம்? (இடையிலுள்ள 14 லாந்தனைடுகள் கூடுதல் கூடு பெருக்கும் அளவுக்கே அணுக்களைச் சுருக்குகின்றன.)",
  "t4.magnet":"கைப்பேசி ஒலிபெருக்கிகள், காதணிகள், மின் மோட்டார்கள் நியோடிமியம்-இரும்பு-போரான் சிறிய ஆனால் வலிய காந்தங்களைப் பயன்படுத்துகின்றன. Nd³⁺ இல் 3 இணையாகாத 4f எலக்ட்ரான்கள் உள்ளன; உலோகக்கலவையில் அவற்றின் சுழற்சிகள் ஒரே திசையில் அமைகின்றன.",
  "t4.uranium":"யுரேனியம் ஒரு ஆக்டினைடு. அணு உலை எரிபொருளில் இது யுரேனியம் டைஆக்சைடு (+4) ஆக உள்ளது; +6 சேர்மங்களையும் உருவாக்குகிறது. இதன் 5f, 6d, 7s எலக்ட்ரான்களின் ஆற்றல்கள் நெருக்கமானவை, எனவே பல எலக்ட்ரான்களை இழக்க முடியும்.",
  "t4.contraction":"La³⁺ இலிருந்து Lu³⁺ வரை ஆரம் சுமார் 17 pm குறைகிறது. அதனால் லாந்தனைடுகள் மிகவும் ஒத்திருக்கின்றன; அவற்றைப் பிரிக்கப் பல முறை திரும்பத் திரும்பப் படிகள் தேவை.",
  "t4.phosphor":"யூரோப்பியம் அயனிகள் ஆற்றல் பெறும்போது சிவப்பாக ஒளிர்கின்றன, ஏனெனில் எலக்ட்ரான்கள் 4f நிலைகளுக்கு இடையே தாவுகின்றன. திரைகளிலும் பல வெள்ளை ஒளி உமிழ் இருமுனையங்கள், விளக்குகளிலும் சிவப்பு நிறம் இவற்றால் வருகிறது.",
  "c.row":"வரிசையில் M³⁺ அயனிகள்","c.shrink":"ஆரம் குறைகிறது →","c.orb":"f ஆர்பிட்டால்கள்","c.graph":"M³⁺ அயனிகளின் ஆரம்","c.ln":"லாந்தனைடுகள்","c.an":"ஆக்டினைடுகள்",
  "q1":"பலகையில்: {el} (Z = {Z}). இதன் M³⁺ அயனியின் அமைப்பை எழுதி, இணையாகாத எலக்ட்ரான்களையும் சுழற்சி-மட்டும் காந்தத் திருப்புத்திறனையும் காண்க.",
  "s1b":"{n} f எலக்ட்ரான்கள் → {u} இணையாகாதவை (முதலில் ஒவ்வொரு ஆர்பிட்டாலிலும் ஒன்று, பின் இணைகள்)",
  "q2":"La³⁺ 103.2 pm, {el}³⁺ {r} pm. குறுக்கத்தையும் ஒரு தனிமத்துக்கான சராசரிக் குறைவையும் காண்க.",
  "s2b":"La இலிருந்து {k} படிகள் → சராசரிக் குறைவு = ஒரு தனிமத்துக்கு {d} pm",
  "q3":"{ion} இன் இணையாகாத எலக்ட்ரான்களையும் சுழற்சி-மட்டும் காந்தத் திருப்புத்திறனையும் காண்க.",
  "q4":"{f} இல் {m} இன் ஆக்சிஜனேற்ற நிலையைக் காண்க."
 },
 kn:{
   "sw.nmL":"ಲ್ಯಾಂಥನಮ್|ಸೀರಿಯಮ್|ಪ್ರಾಸಿಯೋಡಿಮಿಯಮ್|ನಿಯೋಡಿಮಿಯಮ್|ಪ್ರೊಮೀಥಿಯಮ್|ಸಮೇರಿಯಮ್|ಯೂರೋಪಿಯಮ್|ಗ್ಯಾಡೋಲಿನಿಯಮ್|ಟರ್ಬಿಯಮ್|ಡಿಸ್ಪ್ರೋಸಿಯಮ್|ಹೋಲ್ಮಿಯಮ್|ಅರ್ಬಿಯಮ್|ಥೂಲಿಯಮ್|ಇಟರ್ಬಿಯಮ್|ಲ್ಯುಟೀಷಿಯಮ್","sw.nmA":"ಆಕ್ಟಿನಿಯಮ್|ಥೋರಿಯಮ್|ಪ್ರೊಟ್ಯಾಕ್ಟಿನಿಯಮ್|ಯುರೇನಿಯಮ್|ನೆಪ್ಚೂನಿಯಮ್|ಪ್ಲುಟೋನಿಯಮ್|ಅಮೆರಿಸಿಯಮ್|ಕ್ಯೂರಿಯಮ್|ಬರ್ಕೆಲಿಯಮ್|ಕ್ಯಾಲಿಫೋರ್ನಿಯಮ್|ಐನ್‌ಸ್ಟೀನಿಯಮ್|ಫರ್ಮಿಯಮ್|ಮೆಂಡಲೀವಿಯಮ್|ನೊಬೆಲಿಯಮ್|ಲಾರೆನ್ಸಿಯಮ್","sw.el":"{nm} ({sym}), ಧಾತು {Z}","sw.radA":"ಎಲ್ಲ ಆಕ್ಟಿನೈಡ್‌ಗಳು <b>ವಿಕಿರಣಶೀಲ</b>: ತರಬೇತಿ ಪಡೆದ ತಜ್ಞರು ಮಾತ್ರ ಅವುಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.radPm":"ಪ್ರೊಮೀಥಿಯಮ್ <b>ವಿಕಿರಣಶೀಲ</b>: ತರಬೇತಿ ಪಡೆದ ತಜ್ಞರು ಮಾತ್ರ ಅದನ್ನು ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.magHome":"ನಿನ್ನ ಫೋನ್ ಸ್ಪೀಕರ್‌ನಲ್ಲಿ ಸಣ್ಣ, ಬಲವಾದ ಕಾಂತ ಇದೆ; ಅದನ್ನು ಮಾಡಿದ ಧಾತು: {el}.","sw.magOther":"ಫೋನ್ ಕಾಂತಗಳಿಗೆ ನಿಯೋಡಿಮಿಯಮ್ ಬಳಸುತ್ತಾರೆ, ಆದರೆ ನೀನು ಆರಿಸಿದ್ದು: {el}.","sw.uHome":"ವಿದ್ಯುತ್ ಸ್ಥಾವರಗಳು ಶಾಖಕ್ಕಾಗಿ ಈ ಧಾತುವಿನ ಪರಮಾಣುಗಳನ್ನು ಸೀಳುತ್ತವೆ: {el}.","sw.uOther":"ವಿದ್ಯುತ್ ಸ್ಥಾವರದ ಇಂಧನದಲ್ಲಿ ಯುರೇನಿಯಮ್ ಬಳಸುತ್ತಾರೆ, ಆದರೆ ನೀನು ಆರಿಸಿದ್ದು: {el}.","sw.phHome":"ಪರದೆಗಳು ಮತ್ತು ಬಿಳಿ {led} ಗಳ ಕೆಂಪು ಬೆಳಕು ಬರುವುದು ಇದರಿಂದ: {el}.","sw.phOther":"ಪರದೆಗಳ ಕೆಂಪು ಬೆಳಕು ಯೂರೋಪಿಯಮ್‌ನಿಂದ ಬರುತ್ತದೆ, ಆದರೆ ನೀನು ಆರಿಸಿದ್ದು: {el}.","sw.walk":"ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಸಾಲಿನ ಮೊದಲ ಧಾತು {a}, ಕೊನೆಯದು {b}. ನೀನು ಇರುವುದು: {el}, 15 ರಲ್ಲಿ ಸಂಖ್ಯೆ {k}.","sw.rowL":"ಲ್ಯಾಂಥನೈಡ್‌ಗಳು ಮುಖ್ಯ ಕೋಷ್ಟಕದ ಕೆಳಗಿನ ಮೊದಲ ಸಾಲು. ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ <b>f ಕಕ್ಷಕಗಳಿಗೆ</b> ಒಂದು ಪ್ರೋಟಾನ್ ಮತ್ತು ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಸೇರುತ್ತವೆ: 7 “ಕೋಣೆಗಳು”, ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2 ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.rowA":"ಆಕ್ಟಿನೈಡ್‌ಗಳು ಮುಖ್ಯ ಕೋಷ್ಟಕದ ಕೆಳಗಿನ ಎರಡನೇ ಸಾಲು. ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ <b>f ಕಕ್ಷಕಗಳಿಗೆ</b> ಒಂದು ಪ್ರೋಟಾನ್ ಮತ್ತು ಒಂದು ಇಲೆಕ್ಟ್ರಾನ್ ಸೇರುತ್ತವೆ: 7 “ಕೋಣೆಗಳು”, ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2 ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.keep1":"{ion} ({sym} ನಿಂದ 3 ಇಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದದ್ದು) ನಲ್ಲಿ ಉಳಿಯುವ f ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {n}.","sw.keep":"{ion} ({sym} ನಿಂದ 3 ಇಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದದ್ದು) ನಲ್ಲಿ ಉಳಿಯುವ f ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {n}.","sw.f0":"ಕೋಣೆಗಳು ಖಾಲಿ, ಆದ್ದರಿಂದ <b>ಜೋಡಿಯಾಗದ</b> (ಒಂಟಿ) ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು 0.","sw.f14":"ಪ್ರತಿ ಕೋಣೆಯಲ್ಲಿ ಒಂದು ಜೋಡಿ ಇದೆ, ಆದ್ದರಿಂದ <b>ಜೋಡಿಯಾಗದ</b> (ಒಂಟಿ) ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು 0.","sw.f7":"ಪ್ರತಿ ಕೋಣೆಯಲ್ಲಿ ಒಂದು ಕುಳಿತಿದೆ: 7 <b>ಜೋಡಿಯಾಗದ</b> (ಒಂಟಿ) ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಸಾಧ್ಯವಾದಷ್ಟು ಹೆಚ್ಚು.","sw.fLow":"ಪ್ರತಿಯೊಂದೂ ಮೊದಲು ಖಾಲಿ ಕೋಣೆ ಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಎಲ್ಲ {n} ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳೂ <b>ಜೋಡಿಯಾಗದವು</b> (ಒಂಟಿ).","sw.f8":"7 ಪ್ರತಿ ಕೋಣೆಯಲ್ಲಿ ಒಂದೊಂದಾಗಿ ಕೂರುತ್ತವೆ, ನಂತರ 8ನೆಯದು ಜೋಡಿಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ 14 − {n} = {u} <b>ಜೋಡಿಯಾಗದವು</b> (ಒಂಟಿ).","sw.fHi":"7 ಪ್ರತಿ ಕೋಣೆಯಲ್ಲಿ ಒಂದೊಂದಾಗಿ ಕೂರುತ್ತವೆ, ನಂತರ ಉಳಿದ {k} ಜೋಡಿಯಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ 14 − {n} = {u} <b>ಜೋಡಿಯಾಗದವು</b> (ಒಂಟಿ).","sw.fHi1":"7 ಪ್ರತಿ ಕೋಣೆಯಲ್ಲಿ ಒಂದೊಂದಾಗಿ ಕೂರುತ್ತವೆ, ನಂತರ ಉಳಿದ {k} ಜೋಡಿಯಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ 14 − {n} = {u} <b>ಜೋಡಿಯಾಗದ್ದು</b> (ಒಂಟಿ).","sw.mag":"ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಸಣ್ಣ ಕಾಂತಗಳು: ಬಲ ≈ √({u} × {u2}) ≈ <b>{mu} {bm}</b> (ಪರಮಾಣು ಕಾಂತಗಳ ಏಕಮಾನ).","sw.mag0":"ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಾಂತ ಇದನ್ನು ಎಳೆಯುವುದಿಲ್ಲ: <b>0 {bm}</b>.","sw.colNone":"ನೀರಿನಲ್ಲಿ ಇದು ಬಣ್ಣರಹಿತ.","sw.colEu":"ನೀರಿನಲ್ಲಿ ಇದು ಬಣ್ಣರಹಿತ, ಆದರೆ ಇದರ ಮೇಲೆ ಶಕ್ತಿ ಬಿದ್ದಾಗ ಇದರ f ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಜಿಗಿದು ಕೆಂಪು ಬೆಳಕು ನೀಡುತ್ತವೆ.","sw.col":"ನೀರಿನಲ್ಲಿ ಇದರ ಬಣ್ಣ: {c}.","sw.oxTo":"{Nm} ಕಳೆದುಕೊಳ್ಳಬಲ್ಲ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {list} ಅಥವಾ {last} (+{a} ರಿಂದ +{last} ವರೆಗೆ).","sw.oxOr":"{Nm} ಕಳೆದುಕೊಳ್ಳಬಲ್ಲ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {list} ಅಥವಾ {last} (+{a} ಅಥವಾ +{last}).","sw.oxOne":"{Nm} ಸಾಮಾನ್ಯವಾಗಿ ಕಳೆದುಕೊಳ್ಳುವ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು {o} ಮಾತ್ರ ({ox}).","sw.fuel4":"ಇಂಧನದಲ್ಲಿ ಇದು +4.","sw.abt":"ಸುಮಾರು {x}","sw.big":"ಇದು ಸಾಲಿನಲ್ಲಿ ಮೊದಲನೆಯದು, ಆದ್ದರಿಂದ ಇದರ ಅಯಾನ್ <b>ಅತಿ ದೊಡ್ಡದು</b>: ತ್ರಿಜ್ಯ {r} pm (pm: ಮೀಟರ್‌ನ ಟ್ರಿಲಿಯನ್‌ನೇ ಒಂದು ಭಾಗ).","sw.shrink":"ಇದರ ತ್ರಿಜ್ಯ {r} pm (pm: ಮೀಟರ್‌ನ ಟ್ರಿಲಿಯನ್‌ನೇ ಒಂದು ಭಾಗ). ಇದು {s0}³⁺ ಗಿಂತ {r0} − {r1} = {d} pm ಕಡಿಮೆ; ಹೆಚ್ಚು ಪ್ರೋಟಾನ್‌ಗಳು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಳಕ್ಕೆ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಸಾಲಿನಲ್ಲಿ ಮುಂದೆ ಹೋದಂತೆ ಅಯಾನುಗಳು <b>ಕುಗ್ಗುತ್ತವೆ</b>.","sw.tryU":"ಪ್ರಯತ್ನಿಸು: ಸರಣಿಯನ್ನು {ser} ಗೆ ಬದಲಿಸಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ ಚಿನ್ನದ ಬಣ್ಣದ (ಲ್ಯಾಂಥನೈಡ್) ಮತ್ತು ನೀಲಿ (ಆಕ್ಟಿನೈಡ್) ರೇಖೆಗಳನ್ನು ಹೋಲಿಸು.","sw.tryN":"ಪ್ರಯತ್ನಿಸು: “ಸರಣಿಯಲ್ಲಿ ಸ್ಥಾನ” ಅನ್ನು {k} ಗೆ ಇಡು; 7 ಪೆಟ್ಟಿಗೆಗಳನ್ನು ಮತ್ತು ಗ್ರಾಫ್‌ನ ಗುಲಾಬಿ ಚುಕ್ಕೆಯನ್ನು ನೋಡು.",
  "name":"f-ಬ್ಲಾಕ್ ಧಾತುಗಳು: ಲ್ಯಾಂಥನೈಡ್‌ಗಳು ಮತ್ತು ಆಕ್ಟಿನೈಡ್‌ಗಳು",
  "fsub":"ಲ್ಯಾಂಥನೈಡ್‌ಗಳಲ್ಲಿ (La–Lu) ಇಲೆಕ್ಟ್ರಾನುಗಳು 4f ಕಕ್ಷೆಗಳನ್ನು, ಆಕ್ಟಿನೈಡ್‌ಗಳಲ್ಲಿ (Ac–Lr) 5f ಕಕ್ಷೆಗಳನ್ನು ತುಂಬುತ್ತವೆ; ಪ್ರತಿ ಸರಣಿಯಲ್ಲಿ M³⁺ ಅಯಾನುಗಳು ಕ್ರಮೇಣ ಚಿಕ್ಕದಾಗುತ್ತವೆ",
  "idea":"f-ಬ್ಲಾಕ್ ಮುಖ್ಯ ಕೋಷ್ಟಕದ ಕೆಳಗೆ ಎರಡು ಸಾಲುಗಳಲ್ಲಿದೆ. ಸರಣಿಯಲ್ಲಿ ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶ ಒಂದು ಏರುತ್ತದೆ, ಆದರೆ ಸೇರಿದ f ಇಲೆಕ್ಟ್ರಾನ್ ಸರಿಯಾಗಿ ಮರೆಮಾಡುವುದಿಲ್ಲ; ಹೀಗಾಗಿ ಹೊರ ಇಲೆಕ್ಟ್ರಾನುಗಳು ಒಳಗೆಳೆಯಲ್ಪಟ್ಟು ಅಯಾನುಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ: ಲ್ಯಾಂಥನೈಡ್ ಸಂಕೋಚನ. ಲ್ಯಾಂಥನೈಡ್‌ಗಳು ಮುಖ್ಯವಾಗಿ +3 ತೋರಿಸುತ್ತವೆ; ಆಕ್ಟಿನೈಡ್‌ಗಳು ಅನೇಕ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳನ್ನು (+7 ವರೆಗೆ) ತೋರಿಸುತ್ತವೆ, ಏಕೆಂದರೆ 5f, 6d, 7s ಶಕ್ತಿಗಳು ಹತ್ತಿರವಿವೆ. ಜೋಡಿಯಾಗದ f ಇಲೆಕ್ಟ್ರಾನುಗಳು ಬಣ್ಣ ಮತ್ತು ಕಾಂತತ್ವ ನೀಡುತ್ತವೆ.",
  "p.ser":"ಸರಣಿ (4f ಲ್ಯಾಂಥನೈಡ್ / 5f ಆಕ್ಟಿನೈಡ್)","p.n":"ಸರಣಿಯಲ್ಲಿ ಸ್ಥಾನ (M³⁺ ನಲ್ಲಿ f ಇಲೆಕ್ಟ್ರಾನುಗಳು)",
  "ex.magnet":"📱 ಫೋನಿನಲ್ಲಿ ನಿಯೋಡಿಮಿಯಮ್ ಕಾಂತ","ex.uranium":"⚛️ ವಿದ್ಯುತ್ ಸ್ಥಾವರದಲ್ಲಿ ಯುರೇನಿಯಮ್ ಇಂಧನ","ex.contraction":"🏫 ಲ್ಯಾಂಥನೈಡ್ ಸಂಕೋಚನ","ex.phosphor":"📺 ಯುರೋಪಿಯಮ್ ಕೆಂಪು ಫಾಸ್ಫರ್",
  "v.el":"ಧಾತು","v.atom":"ಪರಮಾಣು","v.ion":"ಅಯಾನು","v.u":"ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನುಗಳು","v.ox":"ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಗಳು","v.r":"M³⁺ ನ ತ್ರಿಜ್ಯ","v.col":"ನೀರಿನಲ್ಲಿ M³⁺ ಬಣ್ಣ",
  "col.none":"ಬಣ್ಣರಹಿತ","col.green":"ಹಸಿರು","col.lilac":"ತಿಳಿ ನೇರಳೆ","col.pink":"ಗುಲಾಬಿ","col.yellow":"ಹಳದಿ",
  "t1":"{el} (Z = {Z}): ಇದರ M³⁺ ಅಯಾನಿನಲ್ಲಿ {sh} ಕಕ್ಷೆಗಳಲ್ಲಿ {n} ಇಲೆಕ್ಟ್ರಾನುಗಳು, ಅವುಗಳಲ್ಲಿ {u} ಜೋಡಿಯಾಗದವು; ಆದ್ದರಿಂದ ಸ್ಪಿನ್-ಮಾತ್ರ ಭ್ರಾಮಕ ಸುಮಾರು {mu} BM.",
  "t2.4f":"ಲ್ಯಾಂಥನೈಡ್ ಸಂಕೋಚನ: {el}³⁺ ಅಯಾನು {r} pm, {a}³⁺ ({r0} pm) ಗಿಂತ {d} pm ಚಿಕ್ಕದು. 4f ಇಲೆಕ್ಟ್ರಾನುಗಳು ಏರುವ ನ್ಯೂಕ್ಲಿಯರ್ ಆವೇಶವನ್ನು ಸರಿಯಾಗಿ ಮರೆಮಾಡುವುದಿಲ್ಲ; ಹೀಗಾಗಿ ಪ್ರತಿ ಹೆಜ್ಜೆಯಲ್ಲಿ ಇಲೆಕ್ಟ್ರಾನ್ ಮೋಡ ಸ್ವಲ್ಪ ಒಳಗೆಳೆಯಲ್ಪಡುತ್ತದೆ.",
  "t2.5f":"ಆಕ್ಟಿನೈಡ್ ಸಂಕೋಚನ: {el}³⁺ ಅಯಾನು ಸುಮಾರು {r} pm, {a}³⁺ ({r0} pm) ಗಿಂತ ಸುಮಾರು {d} pm ಚಿಕ್ಕದು. 5f ಇಲೆಕ್ಟ್ರಾನುಗಳು 4f ಗಿಂತಲೂ ಕಡಿಮೆ ಮರೆಮಾಡುತ್ತವೆ; ಎಲ್ಲ ಆಕ್ಟಿನೈಡ್‌ಗಳು ವಿಕಿರಣಶೀಲ.",
  "t3":"ಕೇಳಿ: ಜಿರ್ಕೋನಿಯಮ್ (5ನೇ ಆವರ್ತ) ಮತ್ತು ಹ್ಯಾಫ್ನಿಯಮ್ (6ನೇ ಆವರ್ತ) ಏಕೆ ಬಹುತೇಕ ಒಂದೇ ಗಾತ್ರದಲ್ಲಿವೆ, ಬೇರ್ಪಡಿಸುವುದು ಏಕೆ ಕಷ್ಟ? (ನಡುವಿನ 14 ಲ್ಯಾಂಥನೈಡ್‌ಗಳು ಹೆಚ್ಚುವರಿ ಕವಚ ಹೆಚ್ಚಿಸಿದಷ್ಟೇ ಪರಮಾಣುಗಳನ್ನು ಕುಗ್ಗಿಸುತ್ತವೆ.)",
  "t4.magnet":"ಫೋನ್ ಸ್ಪೀಕರ್‌ಗಳು, ಇಯರ್‌ಬಡ್‌ಗಳು, ವಿದ್ಯುತ್ ಮೋಟಾರುಗಳು ನಿಯೋಡಿಮಿಯಮ್-ಕಬ್ಬಿಣ-ಬೋರಾನ್ ಚಿಕ್ಕ ಆದರೆ ಬಲವಾದ ಕಾಂತಗಳನ್ನು ಬಳಸುತ್ತವೆ. Nd³⁺ ನಲ್ಲಿ 3 ಜೋಡಿಯಾಗದ 4f ಇಲೆಕ್ಟ್ರಾನುಗಳಿವೆ; ಮಿಶ್ರಲೋಹದಲ್ಲಿ ಅವುಗಳ ಸ್ಪಿನ್‌ಗಳು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಜೋಡಣೆಯಾಗುತ್ತವೆ.",
  "t4.uranium":"ಯುರೇನಿಯಮ್ ಒಂದು ಆಕ್ಟಿನೈಡ್. ರಿಯಾಕ್ಟರ್ ಇಂಧನದಲ್ಲಿ ಇದು ಯುರೇನಿಯಮ್ ಡೈಆಕ್ಸೈಡ್ (+4) ಆಗಿರುತ್ತದೆ; +6 ಸಂಯುಕ್ತಗಳನ್ನೂ ರೂಪಿಸುತ್ತದೆ. ಇದರ 5f, 6d, 7s ಇಲೆಕ್ಟ್ರಾನುಗಳ ಶಕ್ತಿಗಳು ಹತ್ತಿರವಿವೆ, ಆದ್ದರಿಂದ ಅನೇಕ ಇಲೆಕ್ಟ್ರಾನುಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳಬಲ್ಲದು.",
  "t4.contraction":"La³⁺ ನಿಂದ Lu³⁺ ವರೆಗೆ ತ್ರಿಜ್ಯ ಸುಮಾರು 17 pm ಇಳಿಯುತ್ತದೆ. ಆದ್ದರಿಂದ ಲ್ಯಾಂಥನೈಡ್‌ಗಳು ಎಷ್ಟು ಹೋಲುತ್ತವೆಂದರೆ ಅವನ್ನು ಬೇರ್ಪಡಿಸಲು ಹಲವು ಪುನರಾವರ್ತಿತ ಹಂತಗಳು ಬೇಕು.",
  "t4.phosphor":"ಯುರೋಪಿಯಮ್ ಅಯಾನುಗಳು ಶಕ್ತಿ ಪಡೆದಾಗ ಕೆಂಪಾಗಿ ಹೊಳೆಯುತ್ತವೆ, ಏಕೆಂದರೆ ಇಲೆಕ್ಟ್ರಾನುಗಳು 4f ಮಟ್ಟಗಳ ನಡುವೆ ಜಿಗಿಯುತ್ತವೆ. ಪರದೆಗಳಲ್ಲಿ ಮತ್ತು ಅನೇಕ ಬಿಳಿ ಎಲ್‌ಇಡಿ, ದೀಪಗಳಲ್ಲಿ ಕೆಂಪು ಬಣ್ಣ ಇವುಗಳಿಂದ ಬರುತ್ತದೆ.",
  "c.row":"ಸರಣಿಯಲ್ಲಿ M³⁺ ಅಯಾನುಗಳು","c.shrink":"ತ್ರಿಜ್ಯ ಇಳಿಯುತ್ತದೆ →","c.orb":"f ಕಕ್ಷೆಗಳು","c.graph":"M³⁺ ಅಯಾನುಗಳ ತ್ರಿಜ್ಯ","c.ln":"ಲ್ಯಾಂಥನೈಡ್‌ಗಳು","c.an":"ಆಕ್ಟಿನೈಡ್‌ಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: {el} (Z = {Z}). ಇದರ M³⁺ ಅಯಾನಿನ ವಿನ್ಯಾಸ ಬರೆದು, ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನುಗಳು ಮತ್ತು ಸ್ಪಿನ್-ಮಾತ್ರ ಕಾಂತೀಯ ಭ್ರಾಮಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"{n} f ಇಲೆಕ್ಟ್ರಾನುಗಳು → {u} ಜೋಡಿಯಾಗದವು (ಮೊದಲು ಪ್ರತಿ ಕಕ್ಷೆಗೆ ಒಂದು, ನಂತರ ಜೋಡಿಗಳು)",
  "q2":"La³⁺ 103.2 pm, {el}³⁺ {r} pm. ಸಂಕೋಚನ ಮತ್ತು ಪ್ರತಿ ಧಾತುವಿಗೆ ಸರಾಸರಿ ಇಳಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2b":"La ನಿಂದ {k} ಹೆಜ್ಜೆಗಳು → ಸರಾಸರಿ ಇಳಿಕೆ = ಪ್ರತಿ ಧಾತುವಿಗೆ {d} pm",
  "q3":"{ion} ನ ಜೋಡಿಯಾಗದ ಇಲೆಕ್ಟ್ರಾನುಗಳು ಮತ್ತು ಸ್ಪಿನ್-ಮಾತ್ರ ಕಾಂತೀಯ ಭ್ರಾಮಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{f} ನಲ್ಲಿ {m} ನ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
}),
kw:{
  en:{law:["lanthanoid","lanthanide","actinoid","actinide","f-block","f block","rare earth"],
    ex:{magnet:["neodymium","ndfeb","phone magnet","speaker magnet"],uranium:["uranium","nuclear fuel","fuel rod"],contraction:["contraction","ionic radius","la to lu","zirconium","hafnium"],phosphor:["europium","phosphor","red glow","tv screen"]},
    param:{n:["place"]},fb:["lanthanoid","lanthanide","actinoid","actinide","f-block","rare earth"],
    lan:["lanthanoid","lanthanide"],act:["actinoid","actinide"],
    e_la:["lanthanum"],e_ce:["cerium"],e_nd:["neodymium"],e_eu:["europium"],e_gd:["gadolinium"],e_lu:["lutetium"],e_th:["thorium"],e_u:["uranium"],e_pu:["plutonium"],e_am:["americium"]},
  es:{law:["lantánido","actínido","bloque f","tierras raras","contracción lantánida"],
    ex:{magnet:["neodimio","imán del móvil","altavoz"],uranium:["uranio","combustible nuclear"],contraction:["contracción","radio iónico","circonio","hafnio"],phosphor:["europio","fósforo rojo","pantalla de televisión"]},
    param:{n:["lugar"]},fb:["lantánido","actínido","bloque f","tierras raras"],lan:["lantánido"],act:["actínido"],
    e_la:["lantano"],e_ce:["cerio"],e_nd:["neodimio"],e_eu:["europio"],e_gd:["gadolinio"],e_lu:["lutecio"],e_th:["torio"],e_u:["uranio"],e_pu:["plutonio"],e_am:["americio"]},
  hi:{law:["लैंथेनॉयड","लैंथेनाइड","ऐक्टिनॉयड","एक्टिनाइड","f-ब्लॉक","दुर्लभ मृदा"],
    ex:{magnet:["नियोडिमियम","चुंबक"],uranium:["यूरेनियम","नाभिकीय ईंधन"],contraction:["आकुंचन","संकुचन","आयनिक त्रिज्या"],phosphor:["यूरोपियम","फ़ॉस्फ़र","फॉस्फर"]},
    param:{n:["स्थान"]},fb:["लैंथेनॉयड","लैंथेनाइड","ऐक्टिनॉयड","एक्टिनाइड","f-ब्लॉक"],lan:["लैंथेनॉयड","लैंथेनाइड"],act:["ऐक्टिनॉयड","एक्टिनाइड"],
    e_la:["लैंथेनम"],e_ce:["सीरियम"],e_nd:["नियोडिमियम"],e_eu:["यूरोपियम"],e_gd:["गैडोलिनियम"],e_lu:["ल्यूटीशियम"],e_th:["थोरियम"],e_u:["यूरेनियम"],e_pu:["प्लूटोनियम"],e_am:["अमेरिशियम"]},
  te:{law:["లాంథనాయిడ్","ఆక్టినాయిడ్","f-బ్లాక్","అరుదైన మృత్తిక"],
    ex:{magnet:["నియోడిమియం","అయస్కాంత"],uranium:["యురేనియం","అణు ఇంధన"],contraction:["సంకోచ","అయానిక వ్యాసార్ధ"],phosphor:["యూరోపియం","ఫాస్ఫర్"]},
    param:{n:["స్థాన"]},fb:["లాంథనాయిడ్","ఆక్టినాయిడ్","f-బ్లాక్"],lan:["లాంథనాయిడ్"],act:["ఆక్టినాయిడ్"],
    e_la:["లాంథనం"],e_ce:["సీరియం"],e_nd:["నియోడిమియం"],e_eu:["యూరోపియం"],e_gd:["గాడోలినియం"],e_lu:["ల్యూటీషియం"],e_th:["థోరియం"],e_u:["యురేనియం"],e_pu:["ప్లుటోనియం"],e_am:["అమెరీషియం"]},
  ta:{law:["லாந்தனைடு","ஆக்டினைடு","f-தொகுதி","அரிய மண்"],
    ex:{magnet:["நியோடிமியம்","காந்த"],uranium:["யுரேனியம்","அணு எரிபொருள்"],contraction:["குறுக்கம்","அயனி ஆரம்"],phosphor:["யூரோப்பியம்","பாஸ்பர்"]},
    param:{n:["இடம்"]},fb:["லாந்தனைடு","ஆக்டினைடு","f-தொகுதி"],lan:["லாந்தனைடு"],act:["ஆக்டினைடு"],
    e_la:["லாந்தனம்"],e_ce:["சீரியம்"],e_nd:["நியோடிமியம்"],e_eu:["யூரோப்பியம்"],e_gd:["கடோலினியம்"],e_lu:["லுட்டீசியம்"],e_th:["தோரியம்"],e_u:["யுரேனியம்"],e_pu:["புளுட்டோனியம்"],e_am:["அமெரிசியம்"]},
  kn:{law:["ಲ್ಯಾಂಥನೈಡ್","ಆಕ್ಟಿನೈಡ್","f-ಬ್ಲಾಕ್","ಅಪರೂಪದ ಮಣ್ಣು"],
    ex:{magnet:["ನಿಯೋಡಿಮಿಯಮ್","ಕಾಂತ"],uranium:["ಯುರೇನಿಯಮ್","ಪರಮಾಣು ಇಂಧನ"],contraction:["ಸಂಕೋಚನ","ಅಯಾನಿಕ ತ್ರಿಜ್ಯ"],phosphor:["ಯುರೋಪಿಯಮ್","ಫಾಸ್ಫರ್"]},
    param:{n:["ಸ್ಥಾನ"]},fb:["ಲ್ಯಾಂಥನೈಡ್","ಆಕ್ಟಿನೈಡ್","f-ಬ್ಲಾಕ್"],lan:["ಲ್ಯಾಂಥನೈಡ್"],act:["ಆಕ್ಟಿನೈಡ್"],
    e_la:["ಲ್ಯಾಂಥನಮ್"],e_ce:["ಸೀರಿಯಮ್"],e_nd:["ನಿಯೋಡಿಮಿಯಮ್"],e_eu:["ಯುರೋಪಿಯಮ್"],e_gd:["ಗ್ಯಾಡೊಲಿನಿಯಮ್"],e_lu:["ಲ್ಯುಟೀಶಿಯಮ್"],e_th:["ಥೋರಿಯಮ್"],e_u:["ಯುರೇನಿಯಮ್"],e_pu:["ಪ್ಲುಟೋನಿಯಮ್"],e_am:["ಅಮೆರಿಸಿಯಮ್"]}
}
});
})(window.TB);
