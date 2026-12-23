// Solid State: Crystal Lattices & Packing — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='solidstate', tx=TB.tr(ID);
// cubic cells: simple (Z = 1, a = 2r), body-centred (Z = 2, √3a = 4r), face-centred / ccp (Z = 4, √2a = 4r), diamond (Z = 8, √3a = 8r)
// density ρ = Z·M ÷ (a³·Nₐ) with a in cm (1 pm = 10⁻¹⁰ cm); packing efficiency = Z·(4/3)πr³ ÷ a³
const ZS=['⬜ Z=1','🔷 Z=2','🔶 Z=4','💎 Z=8'], ZN=[1,2,4,8], CN=[6,8,12,4], NA=6.022e23;
const RF=[a=>a/2,a=>Math.sqrt(3)*a/4,a=>Math.sqrt(2)*a/4,a=>Math.sqrt(3)*a/8];
const num=(v,d)=>isFinite(+v)?+v:d;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x);
  let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(+m.toFixed(2))>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]).join(''); };
function info(p){ let i=ZS.indexOf(p.z); if(i<0) i=2; const a=clamp(num(p.a,400),50,2000), M=clamp(num(p.M,50),0.1,1000), Z=ZN[i], r=RF[i](a);
  const a3=Math.pow(a*1e-10,3), rho=Z*M/(a3*NA), pe=100*Z*(4/3)*Math.PI*r*r*r/(a*a*a); return {i,a,M,Z,r,a3,rho,pe,cn:CN[i]}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// atom positions in a unit cube (0..1) for each cell type
const corners=[]; for(let x=0;x<2;x++) for(let y=0;y<2;y++) for(let z=0;z<2;z++) corners.push([x,y,z]);
const faces=[[0.5,0.5,0],[0.5,0.5,1],[0.5,0,0.5],[0.5,1,0.5],[0,0.5,0.5],[1,0.5,0.5]];
const tet=[[0.25,0.25,0.25],[0.75,0.75,0.25],[0.75,0.25,0.75],[0.25,0.75,0.75]];
const SITES=[corners,corners.concat([[0.5,0.5,0.5]]),corners.concat(faces),corners.concat(faces,tet)];
TB.topic({
id:ID, subj:'chem', ord:66, short:"ρ = Z·M ÷ (a³·Nₐ)",
hint:[],
route:[{re:'^(?![\\s\\S]*(?:3-?d distance|distance formula|\\(\\s*-?\\d+(?:\\.\\d+)?\\s*,\\s*-?\\d+(?:\\.\\d+)?\\s*,))[\\s\\S]*(?:unit cell|crystal lattice|space lattice|cubic lattice|packing (efficiency|fraction)|\\bfcc\\b|\\bbcc\\b|\\bccp\\b|\\bhcp\\b|face[- ]cent(red|ered)|body[- ]cent(red|ered)|simple cubic|close[- ]pack|celda (unidad|unitaria)|red cristalina|eficiencia de empaquetamiento|empaquetamiento compacto|centrada en (las caras|el cuerpo)|c[uú]bica simple|edge length|longitud de (la )?arista)', kw:'ssw', s:20}],   // beats Carbon (diamond), Metals (copper), States (ice) and Mole (salt)
formula:'ρ = Z·M ÷ (a³·Nₐ) · fcc: √2·a = 4r',
params:{ z:{l:'p.z',choice:ZS}, a:{l:'p.a',u:'pm',min:100,max:700,step:1}, M:{l:'p.M',min:1,max:250,step:0.1} },
examples:[
  {id:'salt',set:{z:'🔶 Z=4',a:564,M:58.5}},
  {id:'copper',set:{z:'🔶 Z=4',a:361,M:63.5}},
  {id:'diamond',set:{z:'💎 Z=8',a:357,M:12}},
  {id:'ice',set:{z:'💎 Z=8',a:635,M:18}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.t'),tx('t.'+r.i)],['Z',String(r.Z)],[tx('v.r'),fmt(r.r)+' pm'],[tx('v.pe'),fmt(r.pe,1)+' %'],[tx('v.cn'),String(r.cn)],[tx('v.rho'),fmt(r.rho,2)+' g/cm³']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], t=tx('t.'+r.i), home={salt:2,copper:2,diamond:3,ice:3}[ex.id], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=['salt','copper','diamond','ice'].includes(ex.id)?S('st_'+ex.id):'';
  const w={t,a:fmt(r.a),M:fmt(r.M),z:S('z'+r.i),pe:fmt(r.pe,1),cn:r.cn,Z:r.Z,rho:fmt(r.rho,2)};
  out.push((home===r.i?st+' ':'')+S('board',w));
  out.push(S('idea'));
  out.push(S('zline',w));
  out.push(S('dens',w)+' '+S(r.rho>23?'tooDense':r.rho<0.3?'tooLight':r.rho<1?'floats':'sinks'));
  if(ex.id==='ice'&&home===r.i) out.push(S('ice'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const v={t:tx('t.'+r.i),z:r.Z,a:fmt(r.a),M:fmt(r.M),rho:fmt(r.rho,2),rel:tx('rel.'+r.i),r:fmt(r.r),pe:fmt(r.pe,1),cn:r.cn};
  return [tx('t1',v),tx('t2',v),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting (top right of the left panel)
  const px=548, py=80;
  if(ex.id==='salt'){ c.fillStyle='#eceff1'; rr(c,px-20,py-30,40,60,10); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(px-20,py-38,40,12);
    for(let k=0;k<4;k++){ const s=8+(k%2)*4; c.fillStyle='rgba(255,255,255,0.9)'; c.save(); c.translate(px-40+k*26,py+48+3*Math.sin(t*2+k)); c.rotate(0.3*k); c.fillRect(-s/2,-s/2,s,s); c.restore(); } }
  else if(ex.id==='copper'){ c.strokeStyle='#d87a3a'; c.lineWidth=6; for(let k=0;k<4;k++){ c.beginPath(); c.ellipse(px-30+k*16,py,10,30,0,0,7); c.stroke(); } c.beginPath(); c.moveTo(px+18,py+20); c.quadraticCurveTo(px+50,py+40+8*Math.sin(t),px+60,py+10); c.stroke(); }
  else if(ex.id==='diamond'){ c.strokeStyle='#ffd54f'; c.lineWidth=5; c.beginPath(); c.arc(px,py+20,24,0,7); c.stroke(); c.fillStyle='rgba(179,229,252,0.95)'; c.beginPath(); c.moveTo(px-18,py-16); c.lineTo(px+18,py-16); c.lineTo(px+26,py-6); c.lineTo(px,py+16); c.lineTo(px-26,py-6); c.closePath(); c.fill();
    const s=Math.abs(Math.sin(t*2.5)); c.fillStyle='rgba(255,255,255,'+s+')'; c.beginPath(); c.arc(px+10,py-12,4,0,7); c.fill(); }
  else { c.fillStyle='#b3e5fc'; c.beginPath(); c.moveTo(px-50,py+40); c.lineTo(px-20,py-20); c.lineTo(px+6,py+4); c.lineTo(px+30,py-30); c.lineTo(px+56,py+40); c.closePath(); c.fill(); c.fillStyle='rgba(41,121,255,0.55)'; c.fillRect(px-60,py+30+3*Math.sin(t),126,16); }
  // the unit cell, turning slowly (simple 3D projection)
  const ang=t>=999?0.6:0.6+0.35*t, cx=250, cy=212, S=128, co=Math.cos(ang), si=Math.sin(ang);
  const P=([x,y,z])=>{ const X=x-0.5, Y=y-0.5, Z=z-0.5, rx=X*co-Z*si, rz=X*si+Z*co; return [cx+S*rx, cy-S*(Y*0.92-rz*0.28), rz]; };
  const edges=[]; corners.forEach((a,i)=>corners.forEach((b,j)=>{ if(j>i&&Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])===1) edges.push([a,b]); }));
  c.strokeStyle=THEME.muted; c.lineWidth=2; edges.forEach(([a,b])=>{ const A=P(a), B=P(b); c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(B[0],B[1]); c.stroke(); });
  const rr2=clamp(S*r.r/r.a,6,S*0.4), col=['#78909c','#7e57c2','#ff8a65','#4fc3f7'][ex.id==='salt'?2:ex.id==='copper'?2:3], col2=ex.id==='salt'?'#ab47bc':ex.id==='copper'?'#d87a3a':ex.id==='ice'?'#e53935':'#90a4ae';
  const pts=SITES[r.i].map(q=>{ const pp=P(q); return {x:pp[0],y:pp[1],d:pp[2],q}; }).sort((a,b)=>b.d-a.d);
  const tt=t%8, grow=t>=999?1:clamp((tt-2.5)/2,0,1), gs=0.35+0.65*grow;
  pts.forEach(pt=>{ const inside=pt.q.some(v=>v>0&&v<1), tetr=r.i===3&&pt.q.every(v=>v===0.25||v===0.75);
    c.globalAlpha=0.85; c.fillStyle=tetr?col:inside?col:col2; c.beginPath(); c.arc(pt.x,pt.y,rr2*gs*(1-0.12*pt.d),0,7); c.fill(); c.globalAlpha=1;
    c.strokeStyle='rgba(0,0,0,0.25)'; c.lineWidth=1; c.stroke(); });
  if(r.i===3){ c.strokeStyle=THEME.good; c.lineWidth=2; tet.forEach(q=>{ const A=P(q); const n=[[q[0]-0.25,q[1]-0.25,q[2]-0.25],[q[0]+0.25,q[1]+0.25,q[2]-0.25],[q[0]+0.25,q[1]-0.25,q[2]+0.25],[q[0]-0.25,q[1]+0.25,q[2]+0.25]];
    n.forEach(b=>{ const B=P(b); c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(B[0],B[1]); c.stroke(); }); }); }
  label(c,tx('t.'+r.i)+' · Z = '+r.Z,cx,34,THEME.ink,16);
  label(c,'a = '+fmt(r.a)+' pm',130,362,THEME.vel,15); label(c,'r = '+fmt(r.r)+' pm · '+tx('v.cn')+' '+r.cn,420,362,THEME.gold,14);
  // right panel: packing efficiency and density compared with water
  label(c,tx('v.pe'),787,40,THEME.ink,15);
  const g3=t>=999?1:clamp(tt/2,0,1), fill=clamp(r.pe/100,0,1)*g3; c.fillStyle=THEME.grid; rr(c,670,64,234,32,8); c.fill(); c.fillStyle=THEME.good; rr(c,670,64,Math.max(10,234*fill),32,8); c.fill();
  c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.fillText(fmt(r.pe,1)+' %',787,81);
  label(c,tx('v.rho'),787,140,THEME.ink,15);
  const hmax=170, h=clamp(r.rho/12,0,1)*hmax*g3, hw=clamp(1/12,0,1)*hmax; c.fillStyle=THEME.vel; c.fillRect(700,350-h,60,h); c.fillStyle='rgba(79,195,247,0.5)'; c.fillRect(814,350-hw,60,hw);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(680,350); c.lineTo(900,350); c.stroke();
  label(c,fmt(r.rho,2),730,Math.max(176,334-h),THEME.gold,14); label(c,'1.00',844,334-hw,THEME.muted,13); label(c,'💧',844,366,THEME.ink,13); label(c,'⬛',730,366,THEME.ink,13);
  if(r.rho<1) label(c,tx('c.float'),787,190,THEME.good,14);
  // cards
  const cards=[['Z',String(r.Z)],[tx('v.r'),fmt(r.r)+' pm'],[tx('v.pe'),fmt(r.pe,1)+' %'],[tx('v.rho'),fmt(r.rho,2)+' g/cm³']];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===3?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{t:tx('t.'+r.i),z:r.Z,a:fmt(r.a),M:fmt(r.M)}),steps:['ρ = Z × M ÷ (a³ × Nₐ)',`a³ = (${fmt(r.a)} × 10⁻¹⁰ cm)³ = ${sci(r.a3)} cm³`,`${r.Z} × ${fmt(r.M)} ÷ (${sci(r.a3)} × 6.022 × 10²³) = ${fmt(r.rho,2)} g/cm³`],ans:fmt(r.rho,2)+' g/cm³'};
  const [s2,a2,i2]=pick([['Fe',287,1],['Au',408,2],['Al',405,2],['Na',429,1],['Cr',288,1],['Ag',409,2]]), r2=RF[i2](a2);
  const q2={q:tx('q2',{m:s2,t:tx('t.'+i2),a:a2}),steps:[tx('rel.'+i2),`r = ${i2===1?'√3':'√2'} × ${a2} ÷ 4 = ${fmt(r2)} pm`],ans:'r ≈ '+fmt(r2)+' pm'};
  const [s3,a3,M3,d3,z3]=pick([['Fe',287,55.85,7.86,2],['Al',405,27,2.70,4],['Cu',361,63.5,8.96,4],['Na',429,23,0.97,2],['Po',336,209,9.15,1]]), A3=Math.pow(a3*1e-10,3), Z3=d3*A3*NA/M3;
  const q3={q:tx('q3',{m:s3,a:a3,M:M3,d:d3}),steps:['Z = ρ × a³ × Nₐ ÷ M',`${d3} × ${sci(A3)} × 6.022 × 10²³ ÷ ${M3} = ${fmt(Z3,2)} ≈ ${z3}`,tx('s3c',{t:tx('t.'+[0,0,1,0,2][z3])})],ans:'Z = '+z3+' → '+tx('t.'+[0,0,1,0,2][z3])};
  const [s4,z4,M4]=pick([['Cu',4,63.5],['Fe',2,55.85],['Al',4,27],['Na',2,23]]), m4=pick([1,2,5,10]), n4=m4/M4*NA/z4;
  const q4={q:tx('q4',{m:m4,s:s4,z:z4,M:M4}),steps:[`${m4} ÷ ${M4} × 6.022 × 10²³ = ${sci(m4/M4*NA)}`,`${sci(m4/M4*NA)} ÷ ${z4} = ${sci(n4)}`],ans:sci(n4)};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, setZ=i=>setP('z',ZS[i],tx('p.z')+': '+ZS[i]);
  if(x.has(q,KW.z8)) setZ(3); else if(x.has(q,KW.z2)) setZ(1); else if(x.has(q,KW.z1)) setZ(0); else if(x.has(q,KW.z4)) setZ(2);
  nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ', a=after(x,n);
    if(/[a-zऀ-೿]/i.test(pre)&&!/[=:]/.test(pre)){ if(!n.kind) n.kind='used'; return; }
    if(/^pm|^पिको|^పికో|^பிகோ|^ಪಿಕೋ/.test(a)&&!n.kind){ setP('a',n.v); n.kind='used'; }
    else if(/^(å|angstrom|ångström)/.test(a)&&!n.kind){ setP('a',n.v*100); n.kind='used'; }
    else if(/^nm/.test(a)&&!n.kind){ setP('a',n.v*1000); n.kind='used'; }
    else if(n.kind==='mass'||(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w)))){ setP('M',n.v); n.kind='used'; }
    else if(!n.kind&&[1,2,4,8].includes(n.v)&&(KW.atomw||[]).some(w=>a.startsWith(w))){ setZ([1,2,4,8].indexOf(n.v)); n.kind='used'; } }); },
tests:[
  ["en","table salt crystals: rock salt fcc unit cell, a = 564 pm, M = 58.5 g/mol","salt",{"z":"🔶 Z=4","a":564,"M":58.5}],
  ["en","copper metal for wire: face-centred cubic, edge length 361 pm, 63.5 g/mol","copper",{"z":"🔶 Z=4","a":361,"M":63.5}],
  ["en","diamond unit cell: 8 atoms per cell, a = 357 pm, 12 g/mol","diamond",{"z":"💎 Z=8","a":357,"M":12}],
  ["en","ice crystal lattice: frozen lake, a = 635 pm, M = 18 g/mol","ice",{"z":"💎 Z=8","a":635,"M":18}],
  ["en","iron is body-centred cubic: unit cell a = 287 pm, 55.85 g/mol, copper metal comparison","copper",{"z":"🔷 Z=2","a":287,"M":55.85}],
  ["es","sal de mesa: celda unidad cúbica centrada en las caras, a = 564 pm, 58.5 g/mol","salt",{"z":"🔶 Z=4","a":564,"M":58.5}],
  ["es","hielo de un lago congelado: red cristalina, a = 635 pm, 18 g/mol","ice",{"z":"💎 Z=8","a":635,"M":18}],
  ["hi","हीरे की एकक कोष्ठिका: a = 357 pm, 12 ग्राम/मोल","diamond",{"z":"💎 Z=8","a":357,"M":12}],
  ["te","రాగి తీగ: ముఖ కేంద్రిత ఘనం, యూనిట్ సెల్ a = 361 pm, 63.5 గ్రా/మోల్","copper",{"z":"🔶 Z=4","a":361,"M":63.5}],
  ["ta","சமையல் உப்புப் படிகம்: அலகுக் கூடு a = 564 pm, 58.5 கிராம்/மோல்","salt",{"z":"🔶 Z=4","a":564,"M":58.5}],
  ["kn","ಹೆಪ್ಪುಗಟ್ಟಿದ ಸರೋವರದ ಮಂಜುಗಡ್ಡೆ: ಏಕಕ ಕೋಶ a = 635 pm, 18 ಗ್ರಾಂ/ಮೋಲ್","ice",{"z":"💎 Z=8","a":635,"M":18}]
],
i18n:{
 en:{
   "sw.st_salt":"Table salt is made of one tiny box of ions repeated over and over.","sw.st_copper":"Copper wire is a metal crystal.","sw.st_diamond":"Diamond is a crystal of carbon.","sw.st_ice":"Ice on a lake is a crystal of water molecules.","sw.board":"Board: a {t} box with edge a = {a} pm (picometres: trillionths of a metre) and molar mass {M} g/mol.","sw.idea":"A crystal is one tiny box (the <b>unit cell</b>) repeated in every direction. Z counts the particles that belong to one box: a corner atom is shared by 8 boxes, a face atom by 2.","sw.z0":"8 corners × ⅛ = <b>1</b>","sw.z1":"8 corners × ⅛ + 1 in the middle = <b>2</b>","sw.z2":"8 corners × ⅛ + 6 faces × ½ = <b>4</b>","sw.z3":"4 (like face-centred) + 4 inside = <b>8</b>","sw.zline":"Here Z = {z}. The spheres fill {pe} % of the box, each touching {cn} neighbours.","sw.dens":"Density = mass of one box ÷ its volume = {Z} × {M} ÷ (6.022 × 10²³ × a³, with a in cm) ≈ <b>{rho} g/cm³</b>.","sw.tooDense":"No real solid is that dense (the densest metal is about 22.6 g/cm³): this slider mix is not real.","sw.tooLight":"Real crystals are not that light: this slider mix is not real.","sw.floats":"Less than water (1 g/cm³), so it floats.","sw.sinks":"More than water (1 g/cm³), so it sinks.","sw.ice":"Ice's open pattern is why lakes freeze from the top: the ice floats.","sw.try":"Try it: make the edge a bigger and watch the density fall.",
  "name":"Solid State: Crystal Lattices & Packing",
  "fsub":"a crystal repeats one small box, the unit cell: from Z atoms per cell, the edge a and the molar mass M you get the density and how tightly the atoms pack",
  "idea":"In a crystalline solid the particles sit in a regular 3D pattern. The smallest repeating box is the unit cell. In a simple cubic cell atoms sit only at the 8 corners, each shared by 8 cells (Z = 1). A body-centred cell adds one atom in the middle (Z = 2); a face-centred cell (cubic close packing) adds half an atom on each of the 6 faces (Z = 4). Touching spheres fix the radius: a = 2r, √3a = 4r or √2a = 4r. Packing efficiency is 52%, 68% and 74%. Density follows from ρ = Z·M ÷ (a³·Nₐ).",
  "p.z":"cubic cell (Z = particles per cell)","p.a":"edge length a","p.M":"molar mass M (g/mol)",
  "ex.salt":"🧂 Table salt crystals","ex.copper":"🔌 Copper wire (fcc metal)","ex.diamond":"💎 Diamond","ex.ice":"🧊 Ice on a frozen lake",
  "t.0":"simple cubic","t.1":"body-centred cubic","t.2":"face-centred cubic","t.3":"diamond cubic",
  "rel.0":"touching along the edge: a = 2r","rel.1":"touching along the body diagonal: √3·a = 4r","rel.2":"touching along the face diagonal: √2·a = 4r","rel.3":"bonded along a quarter of the body diagonal: √3·a = 8r",
  "v.t":"cell type","v.r":"radius r","v.pe":"packing efficiency","v.cn":"neighbours","v.rho":"density",
  "t1":"{t} cell: Z = {z}, a = {a} pm, M = {M} g/mol. ρ = Z·M ÷ (a³·Nₐ) = {rho} g/cm³.",
  "t2":"Spheres {rel}, so r = {r} pm. They fill {pe}% of the space and each touches {cn} neighbours.",
  "t3":"Ask: why does face-centred cubic pack better than body-centred and simple cubic? (Each atom has 12 neighbours and every layer sits in the hollows of the one below: 74% filled. Body-centred has 8 neighbours (68%), simple cubic 6 (52%).)",
  "t4.salt":"Table salt has the rock-salt structure: Cl⁻ ions form a face-centred lattice and Na⁺ ions sit in the octahedral holes, 4 NaCl units per cell. Along an edge a = 2(r₊ + r₋), so r(Na⁺) + r(Cl⁻) = 282 pm.",
  "t4.copper":"Copper, silver, gold and aluminium are face-centred (ccp) metals. Their close-packed layers slide over each other easily, so they can be drawn into thin wire.",
  "t4.diamond":"In diamond each carbon bonds to 4 others in a tetrahedron: 8 atoms per cell but only 34% of the space filled. The strong covalent network still makes it the hardest natural material.",
  "t4.ice":"In ice each water molecule hydrogen-bonds to 4 neighbours, so the O atoms sit in an open, diamond-like pattern. That is why ice is less dense than water and lakes freeze from the top.",
  "c.float":"less dense than water",
  "q1":"On the board: a {t} cell (Z = {z}) with edge a = {a} pm and M = {M} g/mol. Find the density.",
  "q2":"{m} has a {t} cell with edge a = {a} pm. Find the atomic radius r.",
  "q3":"{m} (M = {M} g/mol) has a cubic cell with a = {a} pm and density {d} g/cm³. Find Z and the type of cell.",
  "s3c":"Z = 1 → simple, 2 → body-centred, 4 → face-centred: here {t}",
  "q4":"How many unit cells are there in {m} g of {s} (Z = {z}, M = {M} g/mol)?"
 },
 es:{
   "sw.st_salt":"La sal de mesa está hecha de una cajita de iones repetida una y otra vez.","sw.st_copper":"El cable de cobre es un cristal metálico.","sw.st_diamond":"El diamante es un cristal de carbono.","sw.st_ice":"El hielo de un lago es un cristal de moléculas de agua.","sw.board":"Tablero: una caja {t} con arista a = {a} pm (picómetros: billonésimas de metro) y masa molar {M} g/mol.","sw.idea":"Un cristal es una cajita (la <b>celda unidad</b>) repetida en todas las direcciones. Z cuenta las partículas que pertenecen a una caja: un átomo de esquina lo comparten 8 cajas; uno de cara, 2.","sw.z0":"8 esquinas × ⅛ = <b>1</b>","sw.z1":"8 esquinas × ⅛ + 1 en el centro = <b>2</b>","sw.z2":"8 esquinas × ⅛ + 6 caras × ½ = <b>4</b>","sw.z3":"4 (como la centrada en las caras) + 4 dentro = <b>8</b>","sw.zline":"Aquí Z = {z}. Las esferas llenan el {pe} % de la caja, y cada una toca {cn} vecinas.","sw.dens":"Densidad = masa de una caja ÷ su volumen = {Z} × {M} ÷ (6.022 × 10²³ × a³, con a en cm) ≈ <b>{rho} g/cm³</b>.","sw.tooDense":"Ningún sólido real es tan denso (el metal más denso tiene unos 22.6 g/cm³): esta combinación de controles no es real.","sw.tooLight":"Los cristales reales no son tan ligeros: esta combinación de controles no es real.","sw.floats":"Menos que el agua (1 g/cm³), así que flota.","sw.sinks":"Más que el agua (1 g/cm³), así que se hunde.","sw.ice":"El patrón abierto del hielo es la razón de que los lagos se congelen desde arriba: el hielo flota.","sw.try":"Pruébalo: haz la arista a más grande y mira cómo baja la densidad.",
  "name":"Estado sólido: redes cristalinas y empaquetamiento",
  "fsub":"un cristal repite una caja pequeña, la celda unidad: con Z partículas por celda, la arista a y la masa molar M se obtienen la densidad y lo compacto del empaquetamiento",
  "idea":"En un sólido cristalino las partículas forman un patrón regular en 3D. La caja más pequeña que se repite es la celda unidad. En la cúbica simple los átomos solo están en los 8 vértices, cada uno compartido por 8 celdas (Z = 1). La centrada en el cuerpo añade un átomo en el centro (Z = 2); la centrada en las caras (empaquetamiento cúbico compacto) añade medio átomo en cada una de las 6 caras (Z = 4). Las esferas en contacto fijan el radio: a = 2r, √3a = 4r o √2a = 4r. La eficiencia de empaquetamiento es 52 %, 68 % y 74 %. La densidad sale de ρ = Z·M ÷ (a³·Nₐ).",
  "p.z":"celda cúbica (Z = partículas por celda)","p.a":"arista a","p.M":"masa molar M (g/mol)",
  "ex.salt":"🧂 Cristales de sal de mesa","ex.copper":"🔌 Cable de cobre (metal fcc)","ex.diamond":"💎 Diamante","ex.ice":"🧊 Hielo de un lago congelado",
  "t.0":"cúbica simple","t.1":"cúbica centrada en el cuerpo","t.2":"cúbica centrada en las caras","t.3":"cúbica tipo diamante",
  "rel.0":"en contacto a lo largo de la arista: a = 2r","rel.1":"en contacto en la diagonal del cubo: √3·a = 4r","rel.2":"en contacto en la diagonal de la cara: √2·a = 4r","rel.3":"enlazados a un cuarto de la diagonal del cubo: √3·a = 8r",
  "v.t":"tipo de celda","v.r":"radio r","v.pe":"eficiencia de empaquetamiento","v.cn":"vecinos","v.rho":"densidad",
  "t1":"Celda {t}: Z = {z}, a = {a} pm, M = {M} g/mol. ρ = Z·M ÷ (a³·Nₐ) = {rho} g/cm³.",
  "t2":"Esferas {rel}, así que r = {r} pm. Ocupan el {pe} % del espacio y cada una toca {cn} vecinas.",
  "t3":"Pregunta: ¿por qué la cúbica centrada en las caras empaqueta mejor que la centrada en el cuerpo y la simple? (Cada átomo tiene 12 vecinos y cada capa se apoya en los huecos de la de abajo: 74 % lleno. La centrada en el cuerpo tiene 8 vecinos (68 %) y la simple 6 (52 %).)",
  "t4.salt":"La sal de mesa tiene la estructura de sal gema: los iones Cl⁻ forman una red centrada en las caras y los Na⁺ ocupan los huecos octaédricos, 4 unidades de NaCl por celda. A lo largo de una arista a = 2(r₊ + r₋), así que r(Na⁺) + r(Cl⁻) = 282 pm.",
  "t4.copper":"El cobre, la plata, el oro y el aluminio son metales centrados en las caras (ccp). Sus capas compactas se deslizan fácilmente unas sobre otras, por eso se pueden estirar en hilos finos.",
  "t4.diamond":"En el diamante cada carbono se une a otros 4 en un tetraedro: 8 átomos por celda pero solo el 34 % del espacio ocupado. Aun así, la fuerte red covalente lo hace el material natural más duro.",
  "t4.ice":"En el hielo cada molécula de agua forma puentes de hidrógeno con 4 vecinas, así que los átomos de O quedan en un patrón abierto, parecido al del diamante. Por eso el hielo es menos denso que el agua y los lagos se congelan desde arriba.",
  "c.float":"menos denso que el agua",
  "q1":"En la pizarra: celda {t} (Z = {z}) con arista a = {a} pm y M = {M} g/mol. Halla la densidad.",
  "q2":"El {m} tiene una celda {t} con arista a = {a} pm. Halla el radio atómico r.",
  "q3":"El {m} (M = {M} g/mol) tiene una celda cúbica con a = {a} pm y densidad {d} g/cm³. Halla Z y el tipo de celda.",
  "s3c":"Z = 1 → simple, 2 → centrada en el cuerpo, 4 → centrada en las caras: aquí {t}",
  "q4":"¿Cuántas celdas unidad hay en {m} g de {s} (Z = {z}, M = {M} g/mol)?"
 },
 hi:{
   "sw.st_salt":"खाने का नमक आयनों के एक नन्हे डिब्बे से बना है जो बार-बार दोहराया गया है।","sw.st_copper":"ताँबे का तार एक धातु क्रिस्टल है।","sw.st_diamond":"हीरा कार्बन का क्रिस्टल है।","sw.st_ice":"झील पर जमी बर्फ़ पानी के अणुओं का क्रिस्टल है।","sw.board":"बोर्ड: {t} डिब्बा, किनारा a = {a} pm (पिकोमीटर: मीटर का लाख-करोड़वाँ भाग) और मोलर द्रव्यमान {M} g/mol।","sw.idea":"क्रिस्टल एक नन्हा डिब्बा (<b>एकक कोष्ठिका</b>) है जो हर दिशा में दोहराया गया है। Z एक डिब्बे के कणों को गिनता है: कोने का परमाणु 8 डिब्बों में बँटता है, फलक का परमाणु 2 में।","sw.z0":"8 कोने × ⅛ = <b>1</b>","sw.z1":"8 कोने × ⅛ + 1 बीच में = <b>2</b>","sw.z2":"8 कोने × ⅛ + 6 फलक × ½ = <b>4</b>","sw.z3":"4 (फलक-केंद्रित जैसा) + 4 अंदर = <b>8</b>","sw.zline":"यहाँ Z = {z}। गोले डिब्बे का {pe} % भरते हैं, हर एक {cn} पड़ोसियों को छूता है।","sw.dens":"घनत्व = एक डिब्बे का द्रव्यमान ÷ उसका आयतन = {Z} × {M} ÷ (6.022 × 10²³ × a³, a cm में) ≈ <b>{rho} g/cm³</b>।","sw.tooDense":"कोई असली ठोस इतना घना नहीं (सबसे घनी धातु लगभग 22.6 g/cm³ है): स्लाइडरों का यह मेल असली नहीं है।","sw.tooLight":"असली क्रिस्टल इतने हल्के नहीं होते: स्लाइडरों का यह मेल असली नहीं है।","sw.floats":"पानी (1 g/cm³) से कम, इसलिए यह तैरता है।","sw.sinks":"पानी (1 g/cm³) से ज़्यादा, इसलिए यह डूबता है।","sw.ice":"बर्फ़ की खुली बनावट ही वजह है कि झीलें ऊपर से जमती हैं: बर्फ़ तैरती है।","sw.try":"करके देखो: किनारा a बड़ा करो और घनत्व गिरता देखो।",
  "name":"ठोस अवस्था: क्रिस्टल जालक और संकुलन",
  "fsub":"क्रिस्टल एक छोटी पेटी, एकक कोष्ठिका, को दोहराता है: प्रति कोष्ठिका Z कण, कोर a और मोलर द्रव्यमान M से घनत्व और संकुलन की सघनता मिलती है",
  "idea":"क्रिस्टलीय ठोस में कण त्रिविम नियमित प्रतिरूप में रहते हैं। सबसे छोटी दोहराई जाने वाली पेटी एकक कोष्ठिका है। सरल घनीय कोष्ठिका में परमाणु केवल 8 कोनों पर होते हैं, हर एक 8 कोष्ठिकाओं में साझा (Z = 1)। अंतःकेंद्रित कोष्ठिका बीच में एक परमाणु जोड़ती है (Z = 2); फलक-केंद्रित (घनीय निविड संकुलन) 6 फलकों पर आधा-आधा परमाणु जोड़ती है (Z = 4)। छूते गोले त्रिज्या तय करते हैं: a = 2r, √3a = 4r या √2a = 4r। संकुलन दक्षता 52%, 68% और 74% है। घनत्व ρ = Z·M ÷ (a³·Nₐ) से मिलता है।",
  "p.z":"घनीय कोष्ठिका (Z = प्रति कोष्ठिका कण)","p.a":"कोर की लंबाई a","p.M":"मोलर द्रव्यमान M (ग्राम/मोल)",
  "ex.salt":"🧂 खाने के नमक के क्रिस्टल","ex.copper":"🔌 ताँबे का तार (फलक-केंद्रित धातु)","ex.diamond":"💎 हीरा","ex.ice":"🧊 जमी झील की बर्फ़",
  "t.0":"सरल घनीय","t.1":"अंतःकेंद्रित घनीय","t.2":"फलक-केंद्रित घनीय","t.3":"हीरा-घनीय",
  "rel.0":"कोर के अनुदिश स्पर्श: a = 2r","rel.1":"काय विकर्ण के अनुदिश स्पर्श: √3·a = 4r","rel.2":"फलक विकर्ण के अनुदिश स्पर्श: √2·a = 4r","rel.3":"काय विकर्ण के चौथाई पर आबंधित: √3·a = 8r",
  "v.t":"कोष्ठिका का प्रकार","v.r":"त्रिज्या r","v.pe":"संकुलन दक्षता","v.cn":"निकटतम पड़ोसी","v.rho":"घनत्व",
  "t1":"{t} कोष्ठिका: Z = {z}, a = {a} pm, M = {M} ग्राम/मोल। ρ = Z·M ÷ (a³·Nₐ) = {rho} g/cm³।",
  "t2":"गोले {rel}, इसलिए r = {r} pm। वे {pe}% स्थान भरते हैं और हर गोला {cn} पड़ोसियों को छूता है।",
  "t3":"पूछिए: फलक-केंद्रित घनीय, अंतःकेंद्रित और सरल घनीय से बेहतर क्यों संकुलित होती है? (हर परमाणु के 12 पड़ोसी हैं और हर परत नीचे वाली परत के गड्ढों में बैठती है: 74% भरा। अंतःकेंद्रित में 8 पड़ोसी (68%), सरल घनीय में 6 (52%)।)",
  "t4.salt":"खाने का नमक रॉक-लवण संरचना वाला है: Cl⁻ आयन फलक-केंद्रित जालक बनाते हैं और Na⁺ आयन अष्टफलकीय रिक्तियों में बैठते हैं, प्रति कोष्ठिका 4 सूत्र इकाइयाँ। कोर के अनुदिश a = 2(r₊ + r₋), इसलिए r(Na⁺) + r(Cl⁻) = 282 pm।",
  "t4.copper":"ताँबा, चाँदी, सोना और ऐलुमिनियम फलक-केंद्रित (घनीय निविड संकुलित) धातुएँ हैं। इनकी निविड परतें आसानी से एक-दूसरे पर फिसलती हैं, इसलिए इनसे पतले तार खींचे जा सकते हैं।",
  "t4.diamond":"हीरे में हर कार्बन चतुष्फलक में 4 अन्य से आबंधित है: प्रति कोष्ठिका 8 परमाणु, पर केवल 34% स्थान भरा। फिर भी प्रबल सहसंयोजी जाल इसे सबसे कठोर प्राकृतिक पदार्थ बनाता है।",
  "t4.ice":"बर्फ़ में हर जल अणु 4 पड़ोसियों से हाइड्रोजन आबंध बनाता है, इसलिए O परमाणु खुले, हीरे जैसे प्रतिरूप में रहते हैं। इसी से बर्फ़ जल से कम घनी है और झीलें ऊपर से जमती हैं।",
  "c.float":"जल से कम घना",
  "q1":"बोर्ड पर: {t} कोष्ठिका (Z = {z}), कोर a = {a} pm और M = {M} ग्राम/मोल। घनत्व ज्ञात कीजिए।",
  "q2":"{m} की {t} कोष्ठिका का कोर a = {a} pm है। परमाणु त्रिज्या r ज्ञात कीजिए।",
  "q3":"{m} (M = {M} ग्राम/मोल) की घनीय कोष्ठिका में a = {a} pm और घनत्व {d} g/cm³ है। Z और कोष्ठिका का प्रकार ज्ञात कीजिए।",
  "s3c":"Z = 1 → सरल, 2 → अंतःकेंद्रित, 4 → फलक-केंद्रित: यहाँ {t}",
  "q4":"{m} g {s} (Z = {z}, M = {M} ग्राम/मोल) में कितनी एकक कोष्ठिकाएँ हैं?"
 },
 te:{
   "sw.st_salt":"ఉప్పు అయాన్ల చిన్న పెట్టె మళ్లీ మళ్లీ పునరావృతం కావడంతో తయారవుతుంది.","sw.st_copper":"రాగి తీగ ఒక లోహ స్ఫటికం.","sw.st_diamond":"వజ్రం కార్బన్ స్ఫటికం.","sw.st_ice":"సరస్సుపై మంచు నీటి అణువుల స్ఫటికం.","sw.board":"బోర్డు: {t} పెట్టె, అంచు a = {a} pm (పికోమీటర్లు: మీటరులో లక్ష కోట్ల వంతు), మోలార్ ద్రవ్యరాశి {M} g/mol.","sw.idea":"స్ఫటికం అంటే ప్రతి దిశలో పునరావృతమయ్యే ఒక చిన్న పెట్టె (<b>ఏకక కణం</b>). Z ఒక పెట్టెకు చెందిన కణాలను లెక్కిస్తుంది: మూల పరమాణువు 8 పెట్టెలకు, ముఖ పరమాణువు 2 పెట్టెలకు పంచబడుతుంది.","sw.z0":"8 మూలలు × ⅛ = <b>1</b>","sw.z1":"8 మూలలు × ⅛ + 1 మధ్యలో = <b>2</b>","sw.z2":"8 మూలలు × ⅛ + 6 ముఖాలు × ½ = <b>4</b>","sw.z3":"4 (ముఖ-కేంద్రిత లాగా) + 4 లోపల = <b>8</b>","sw.zline":"ఇక్కడ Z = {z}. గోళాలు పెట్టెలో {pe} % నింపుతాయి, ప్రతిదీ {cn} పొరుగులను తాకుతుంది.","sw.dens":"సాంద్రత = ఒక పెట్టె ద్రవ్యరాశి ÷ దాని ఘనపరిమాణం = {Z} × {M} ÷ (6.022 × 10²³ × a³, a cm లో) ≈ <b>{rho} g/cm³</b>.","sw.tooDense":"ఏ నిజమైన ఘనమూ అంత సాంద్రమైనది కాదు (అత్యంత సాంద్ర లోహం సుమారు 22.6 g/cm³): ఈ స్లైడర్ కలయిక నిజం కాదు.","sw.tooLight":"నిజమైన స్ఫటికాలు అంత తేలికగా ఉండవు: ఈ స్లైడర్ కలయిక నిజం కాదు.","sw.floats":"నీటి (1 g/cm³) కంటే తక్కువ, కాబట్టి అది తేలుతుంది.","sw.sinks":"నీటి (1 g/cm³) కంటే ఎక్కువ, కాబట్టి అది మునుగుతుంది.","sw.ice":"మంచు విశాలమైన అమరిక వల్లే సరస్సులు పై నుంచి గడ్డకడతాయి: మంచు తేలుతుంది.","sw.try":"ప్రయత్నించు: అంచు a ను పెంచు, సాంద్రత తగ్గడం చూడు.",
  "name":"ఘన స్థితి: స్ఫటిక జాలకాలు, సంకులనం",
  "fsub":"స్ఫటికం ఒక చిన్న పెట్టెను, యూనిట్ సెల్‌ను, పునరావృతం చేస్తుంది: సెల్‌కు Z కణాలు, అంచు a, మోలార్ ద్రవ్యరాశి M నుంచి సాంద్రత, సంకులన గాఢత తెలుస్తాయి",
  "idea":"స్ఫటిక ఘనంలో కణాలు త్రిమితీయ క్రమ నమూనాలో ఉంటాయి. పునరావృతమయ్యే అతి చిన్న పెట్టె యూనిట్ సెల్. సరళ ఘన సెల్‌లో పరమాణువులు 8 మూలల్లో మాత్రమే ఉంటాయి, ఒక్కొక్కటి 8 సెల్‌లలో పంచుకోబడుతుంది (Z = 1). అంతః కేంద్రిత సెల్ మధ్యలో ఒక పరమాణువు కలుపుతుంది (Z = 2); ముఖ కేంద్రిత సెల్ (ఘన సన్నిహిత సంకులనం) 6 ముఖాలపై సగం సగం పరమాణువులు కలుపుతుంది (Z = 4). తాకే గోళాలు వ్యాసార్ధాన్ని నిర్ణయిస్తాయి: a = 2r, √3a = 4r లేదా √2a = 4r. సంకులన సామర్థ్యం 52%, 68%, 74%. సాంద్రత ρ = Z·M ÷ (a³·Nₐ).",
  "p.z":"ఘన సెల్ (Z = సెల్‌కు కణాలు)","p.a":"అంచు పొడవు a","p.M":"మోలార్ ద్రవ్యరాశి M (గ్రా/మోల్)",
  "ex.salt":"🧂 ఉప్పు స్ఫటికాలు","ex.copper":"🔌 రాగి తీగ (ముఖ కేంద్రిత లోహం)","ex.diamond":"💎 వజ్రం","ex.ice":"🧊 గడ్డకట్టిన సరస్సు మంచు",
  "t.0":"సరళ ఘన","t.1":"అంతః కేంద్రిత ఘన","t.2":"ముఖ కేంద్రిత ఘన","t.3":"వజ్ర ఘన",
  "rel.0":"అంచు వెంబడి తాకుతాయి: a = 2r","rel.1":"దేహ వికర్ణం వెంబడి తాకుతాయి: √3·a = 4r","rel.2":"ముఖ వికర్ణం వెంబడి తాకుతాయి: √2·a = 4r","rel.3":"దేహ వికర్ణం నాలుగో వంతులో బంధితం: √3·a = 8r",
  "v.t":"సెల్ రకం","v.r":"వ్యాసార్ధం r","v.pe":"సంకులన సామర్థ్యం","v.cn":"పొరుగువి","v.rho":"సాంద్రత",
  "t1":"{t} సెల్: Z = {z}, a = {a} pm, M = {M} గ్రా/మోల్. ρ = Z·M ÷ (a³·Nₐ) = {rho} g/cm³.",
  "t2":"గోళాలు {rel}, కాబట్టి r = {r} pm. అవి {pe}% స్థలాన్ని నింపుతాయి, ప్రతి గోళం {cn} పొరుగు గోళాలను తాకుతుంది.",
  "t3":"అడగండి: ముఖ కేంద్రిత ఘనం అంతః కేంద్రిత, సరళ ఘనాల కంటే బాగా ఎందుకు సంకులనం చెందుతుంది? (ప్రతి పరమాణువుకు 12 పొరుగువి, ప్రతి పొర కింది పొర గుంటల్లో కూర్చుంటుంది: 74% నిండుతుంది. అంతః కేంద్రితంలో 8 పొరుగువి (68%), సరళ ఘనంలో 6 (52%).)",
  "t4.salt":"ఉప్పుది రాతి-ఉప్పు నిర్మాణం: Cl⁻ అయాన్లు ముఖ కేంద్రిత జాలకం ఏర్పరుస్తాయి, Na⁺ అయాన్లు అష్టముఖీయ రంధ్రాల్లో ఉంటాయి, సెల్‌కు 4 సూత్ర యూనిట్‌లు. అంచు వెంబడి a = 2(r₊ + r₋), కాబట్టి r(Na⁺) + r(Cl⁻) = 282 pm.",
  "t4.copper":"రాగి, వెండి, బంగారం, అల్యూమినియం ముఖ కేంద్రిత (ఘన సన్నిహిత సంకులన) లోహాలు. వాటి సన్నిహిత పొరలు సులభంగా ఒకదానిపై ఒకటి జారతాయి, కాబట్టి వాటిని సన్నని తీగలుగా సాగదీయవచ్చు.",
  "t4.diamond":"వజ్రంలో ప్రతి కార్బన్ చతుర్ముఖంలో మరో 4 కార్బన్‌లతో బంధం ఏర్పరుస్తుంది: సెల్‌కు 8 పరమాణువులు, కానీ 34% స్థలమే నిండుతుంది. అయినా బలమైన సమయోజనీయ జాలం దాన్ని అత్యంత కఠినమైన సహజ పదార్థంగా చేస్తుంది.",
  "t4.ice":"మంచులో ప్రతి నీటి అణువు 4 పొరుగు అణువులతో హైడ్రోజన్ బంధాలు ఏర్పరుస్తుంది, కాబట్టి O పరమాణువులు వజ్రం లాంటి తెరిచిన నమూనాలో ఉంటాయి. అందుకే మంచు నీటి కంటే తక్కువ సాంద్రత కలది, సరస్సులు పైనుంచి గడ్డకడతాయి.",
  "c.float":"నీటి కంటే తక్కువ సాంద్రత",
  "q1":"బోర్డుపై: {t} సెల్ (Z = {z}), అంచు a = {a} pm, M = {M} గ్రా/మోల్. సాంద్రత కనుగొనండి.",
  "q2":"{m} కు అంచు a = {a} pm ఉన్న {t} సెల్ ఉంది. పరమాణు వ్యాసార్ధం r కనుగొనండి.",
  "q3":"{m} (M = {M} గ్రా/మోల్) ఘన సెల్‌లో a = {a} pm, సాంద్రత {d} g/cm³. Z, సెల్ రకం కనుగొనండి.",
  "s3c":"Z = 1 → సరళ, 2 → అంతః కేంద్రిత, 4 → ముఖ కేంద్రిత: ఇక్కడ {t}",
  "q4":"{m} g {s} లో (Z = {z}, M = {M} గ్రా/మోల్) ఎన్ని యూనిట్ సెల్‌లు ఉన్నాయి?"
 },
 ta:{
   "sw.st_salt":"சமையல் உப்பு அயனிகளின் ஒரு சிறு பெட்டி மீண்டும் மீண்டும் வருவதால் ஆனது.","sw.st_copper":"செப்புக் கம்பி ஓர் உலோகப் படிகம்.","sw.st_diamond":"வைரம் கார்பனின் படிகம்.","sw.st_ice":"ஏரியின் மேல் உள்ள பனி நீர் மூலக்கூறுகளின் படிகம்.","sw.board":"பலகை: {t} பெட்டி, விளிம்பு a = {a} pm (பிக்கோமீட்டர்: மீட்டரின் லட்சம் கோடியில் ஒரு பங்கு), மோலார் நிறை {M} g/mol.","sw.idea":"படிகம் என்பது எல்லாத் திசைகளிலும் திரும்பத் திரும்ப வரும் ஒரு சிறு பெட்டி (<b>அலகுக் கூடு</b>). Z ஒரு பெட்டிக்குச் சொந்தமான துகள்களை எண்ணுகிறது: மூலை அணு 8 பெட்டிகளுக்கும், முக அணு 2 பெட்டிகளுக்கும் பகிரப்படுகிறது.","sw.z0":"8 மூலைகள் × ⅛ = <b>1</b>","sw.z1":"8 மூலைகள் × ⅛ + 1 நடுவில் = <b>2</b>","sw.z2":"8 மூலைகள் × ⅛ + 6 முகங்கள் × ½ = <b>4</b>","sw.z3":"4 (முக மையம் போல) + 4 உள்ளே = <b>8</b>","sw.zline":"இங்கே Z = {z}. கோளங்கள் பெட்டியின் {pe} % ஐ நிரப்புகின்றன, ஒவ்வொன்றும் {cn} அண்டைகளைத் தொடுகிறது.","sw.dens":"அடர்த்தி = ஒரு பெட்டியின் நிறை ÷ அதன் கனஅளவு = {Z} × {M} ÷ (6.022 × 10²³ × a³, a cm இல்) ≈ <b>{rho} g/cm³</b>.","sw.tooDense":"எந்த உண்மையான திண்மமும் அவ்வளவு அடர்த்தியானது அல்ல (மிக அடர்த்தியான உலோகம் சுமார் 22.6 g/cm³): இந்த நகர்த்திக் கலவை உண்மையல்ல.","sw.tooLight":"உண்மையான படிகங்கள் அவ்வளவு இலேசானவை அல்ல: இந்த நகர்த்திக் கலவை உண்மையல்ல.","sw.floats":"நீரை (1 g/cm³) விடக் குறைவு, எனவே அது மிதக்கிறது.","sw.sinks":"நீரை (1 g/cm³) விட அதிகம், எனவே அது மூழ்குகிறது.","sw.ice":"பனியின் திறந்த அமைப்பே ஏரிகள் மேலிருந்து உறைவதற்குக் காரணம்: பனி மிதக்கிறது.","sw.try":"செய்து பார்: விளிம்பு a ஐப் பெரிதாக்கி, அடர்த்தி குறைவதைப் பார்.",
  "name":"திண்ம நிலை: படிக அணிக்கோவைகளும் பொதிவும்",
  "fsub":"ஒரு படிகம் ஒரு சிறிய பெட்டியை, அலகுக் கூட்டை, திரும்பத் திரும்ப அமைக்கிறது: கூட்டுக்கு Z துகள்கள், விளிம்பு a, மோலார் நிறை M மூலம் அடர்த்தியும் பொதிவின் நெருக்கமும் கிடைக்கின்றன",
  "idea":"படிகத் திண்மத்தில் துகள்கள் முப்பரிமாண ஒழுங்கான அமைப்பில் உள்ளன. திரும்ப அமையும் மிகச் சிறிய பெட்டி அலகுக் கூடு. எளிய கனசதுரக் கூட்டில் அணுக்கள் 8 மூலைகளில் மட்டும், ஒவ்வொன்றும் 8 கூடுகளில் பகிரப்படுகிறது (Z = 1). பொருள் மைய கனசதுரம் நடுவில் ஒரு அணுவைச் சேர்க்கிறது (Z = 2); முகப்பு மைய கனசதுரம் (கனசதுர நெருங்கிய பொதிவு) 6 முகப்புகளிலும் அரை அணுக்களைச் சேர்க்கிறது (Z = 4). தொடும் கோளங்கள் ஆரத்தை நிர்ணயிக்கின்றன: a = 2r, √3a = 4r அல்லது √2a = 4r. பொதிவுத் திறன் 52%, 68%, 74%. அடர்த்தி ρ = Z·M ÷ (a³·Nₐ).",
  "p.z":"கனசதுரக் கூடு (Z = கூட்டுக்குத் துகள்கள்)","p.a":"விளிம்பு நீளம் a","p.M":"மோலார் நிறை M (கிராம்/மோல்)",
  "ex.salt":"🧂 சமையல் உப்புப் படிகங்கள்","ex.copper":"🔌 தாமிரக் கம்பி (முகப்பு மைய உலோகம்)","ex.diamond":"💎 வைரம்","ex.ice":"🧊 உறைந்த ஏரியின் பனிக்கட்டி",
  "t.0":"எளிய கனசதுரம்","t.1":"பொருள் மைய கனசதுரம்","t.2":"முகப்பு மைய கனசதுரம்","t.3":"வைர கனசதுரம்",
  "rel.0":"விளிம்பு வழியே தொடுகின்றன: a = 2r","rel.1":"பொருள் மூலைவிட்டம் வழியே தொடுகின்றன: √3·a = 4r","rel.2":"முகப்பு மூலைவிட்டம் வழியே தொடுகின்றன: √2·a = 4r","rel.3":"பொருள் மூலைவிட்டத்தின் கால் பகுதியில் பிணைந்துள்ளன: √3·a = 8r",
  "v.t":"கூட்டின் வகை","v.r":"ஆரம் r","v.pe":"பொதிவுத் திறன்","v.cn":"அண்டை அணுக்கள்","v.rho":"அடர்த்தி",
  "t1":"{t} கூடு: Z = {z}, a = {a} pm, M = {M} கிராம்/மோல். ρ = Z·M ÷ (a³·Nₐ) = {rho} g/cm³.",
  "t2":"கோளங்கள் {rel}, எனவே r = {r} pm. அவை {pe}% இடத்தை நிரப்புகின்றன, ஒவ்வொன்றும் {cn} அண்டைக் கோளங்களைத் தொடுகிறது.",
  "t3":"கேளுங்கள்: முகப்பு மைய கனசதுரம் பொருள் மைய, எளிய கனசதுரங்களை விட ஏன் நன்கு பொதிகிறது? (ஒவ்வொரு அணுவுக்கும் 12 அண்டைகள், ஒவ்வொரு அடுக்கும் கீழ் அடுக்கின் குழிகளில் அமர்கிறது: 74% நிரம்புகிறது. பொருள் மையத்தில் 8 அண்டைகள் (68%), எளியதில் 6 (52%).)",
  "t4.salt":"சமையல் உப்பு பாறை-உப்பு அமைப்புடையது: Cl⁻ அயனிகள் முகப்பு மைய அணிக்கோவையை அமைக்கின்றன, Na⁺ அயனிகள் எண்முக வெற்றிடங்களில் அமர்கின்றன, கூட்டுக்கு 4 வாய்பாட்டு அலகுகள். விளிம்பு வழியே a = 2(r₊ + r₋), எனவே r(Na⁺) + r(Cl⁻) = 282 pm.",
  "t4.copper":"தாமிரம், வெள்ளி, தங்கம், அலுமினியம் முகப்பு மைய (கனசதுர நெருங்கிய பொதிவு) உலோகங்கள். அவற்றின் நெருங்கிய அடுக்குகள் எளிதில் ஒன்றின் மேல் ஒன்று நழுவுவதால் அவற்றை மெல்லிய கம்பிகளாக இழுக்கலாம்.",
  "t4.diamond":"வைரத்தில் ஒவ்வொரு கார்பனும் நான்முகியில் மற்ற 4 கார்பன்களுடன் பிணைகிறது: கூட்டுக்கு 8 அணுக்கள், ஆனால் 34% இடமே நிரம்புகிறது. இருந்தும் வலிய சகப்பிணைப்பு வலை அதை மிகக் கடினமான இயற்கைப் பொருளாக்குகிறது.",
  "t4.ice":"பனிக்கட்டியில் ஒவ்வொரு நீர் மூலக்கூறும் 4 அண்டைகளுடன் ஹைட்ரஜன் பிணைப்பு கொள்கிறது, எனவே O அணுக்கள் வைரம் போன்ற திறந்த அமைப்பில் உள்ளன. அதனால்தான் பனிக்கட்டி நீரை விட அடர்த்தி குறைந்தது, ஏரிகள் மேலிருந்து உறைகின்றன.",
  "c.float":"நீரை விட அடர்த்தி குறைவு",
  "q1":"பலகையில்: {t} கூடு (Z = {z}), விளிம்பு a = {a} pm, M = {M} கிராம்/மோல். அடர்த்தியைக் காண்க.",
  "q2":"{m} க்கு விளிம்பு a = {a} pm உடைய {t} கூடு உள்ளது. அணு ஆரம் r ஐக் காண்க.",
  "q3":"{m} (M = {M} கிராம்/மோல்) கனசதுரக் கூட்டில் a = {a} pm, அடர்த்தி {d} g/cm³. Z ஐயும் கூட்டின் வகையையும் காண்க.",
  "s3c":"Z = 1 → எளியது, 2 → பொருள் மையம், 4 → முகப்பு மையம்: இங்கு {t}",
  "q4":"{m} g {s} இல் (Z = {z}, M = {M} கிராம்/மோல்) எத்தனை அலகுக் கூடுகள் உள்ளன?"
 },
 kn:{
   "sw.st_salt":"ಅಡುಗೆ ಉಪ್ಪು ಅಯಾನುಗಳ ಒಂದು ಚಿಕ್ಕ ಪೆಟ್ಟಿಗೆ ಮತ್ತೆ ಮತ್ತೆ ಪುನರಾವರ್ತನೆಯಾಗಿ ಆಗಿದೆ.","sw.st_copper":"ತಾಮ್ರದ ತಂತಿ ಒಂದು ಲೋಹದ ಸ್ಫಟಿಕ.","sw.st_diamond":"ವಜ್ರ ಕಾರ್ಬನ್‌ನ ಸ್ಫಟಿಕ.","sw.st_ice":"ಸರೋವರದ ಮೇಲಿನ ಮಂಜುಗಡ್ಡೆ ನೀರಿನ ಅಣುಗಳ ಸ್ಫಟಿಕ.","sw.board":"ಫಲಕ: {t} ಪೆಟ್ಟಿಗೆ, ಅಂಚು a = {a} pm (ಪಿಕೋಮೀಟರ್: ಮೀಟರ್‌ನ ಲಕ್ಷ ಕೋಟಿಯ ಒಂದು ಭಾಗ), ಮೋಲಾರ್ ದ್ರವ್ಯರಾಶಿ {M} g/mol.","sw.idea":"ಸ್ಫಟಿಕ ಎಂದರೆ ಎಲ್ಲ ದಿಕ್ಕುಗಳಲ್ಲಿ ಪುನರಾವರ್ತನೆಯಾಗುವ ಒಂದು ಚಿಕ್ಕ ಪೆಟ್ಟಿಗೆ (<b>ಏಕಕ ಕೋಶ</b>). Z ಒಂದು ಪೆಟ್ಟಿಗೆಗೆ ಸೇರಿದ ಕಣಗಳನ್ನು ಎಣಿಸುತ್ತದೆ: ಮೂಲೆಯ ಪರಮಾಣು 8 ಪೆಟ್ಟಿಗೆಗಳಿಗೆ, ಮುಖದ ಪರಮಾಣು 2 ಕ್ಕೆ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ.","sw.z0":"8 ಮೂಲೆಗಳು × ⅛ = <b>1</b>","sw.z1":"8 ಮೂಲೆಗಳು × ⅛ + 1 ಮಧ್ಯದಲ್ಲಿ = <b>2</b>","sw.z2":"8 ಮೂಲೆಗಳು × ⅛ + 6 ಮುಖಗಳು × ½ = <b>4</b>","sw.z3":"4 (ಮುಖ-ಕೇಂದ್ರಿತದಂತೆ) + 4 ಒಳಗೆ = <b>8</b>","sw.zline":"ಇಲ್ಲಿ Z = {z}. ಗೋಳಗಳು ಪೆಟ್ಟಿಗೆಯ {pe} % ತುಂಬುತ್ತವೆ, ಪ್ರತಿಯೊಂದೂ {cn} ನೆರೆಗಳನ್ನು ಸ್ಪರ್ಶಿಸುತ್ತದೆ.","sw.dens":"ಸಾಂದ್ರತೆ = ಒಂದು ಪೆಟ್ಟಿಗೆಯ ದ್ರವ್ಯರಾಶಿ ÷ ಅದರ ಘನಫಲ = {Z} × {M} ÷ (6.022 × 10²³ × a³, a cm ನಲ್ಲಿ) ≈ <b>{rho} g/cm³</b>.","sw.tooDense":"ಯಾವ ನಿಜವಾದ ಘನವೂ ಅಷ್ಟು ಸಾಂದ್ರವಲ್ಲ (ಅತಿ ಸಾಂದ್ರ ಲೋಹ ಸುಮಾರು 22.6 g/cm³): ಈ ಸ್ಲೈಡರ್ ಸಂಯೋಜನೆ ನಿಜವಲ್ಲ.","sw.tooLight":"ನಿಜವಾದ ಸ್ಫಟಿಕಗಳು ಅಷ್ಟು ಹಗುರವಲ್ಲ: ಈ ಸ್ಲೈಡರ್ ಸಂಯೋಜನೆ ನಿಜವಲ್ಲ.","sw.floats":"ನೀರಿಗಿಂತ (1 g/cm³) ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು ತೇಲುತ್ತದೆ.","sw.sinks":"ನೀರಿಗಿಂತ (1 g/cm³) ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದು ಮುಳುಗುತ್ತದೆ.","sw.ice":"ಮಂಜುಗಡ್ಡೆಯ ತೆರೆದ ವಿನ್ಯಾಸದಿಂದಲೇ ಸರೋವರಗಳು ಮೇಲಿನಿಂದ ಹೆಪ್ಪುಗಟ್ಟುತ್ತವೆ: ಮಂಜುಗಡ್ಡೆ ತೇಲುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಅಂಚು a ದೊಡ್ಡದು ಮಾಡು, ಸಾಂದ್ರತೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "name":"ಘನ ಸ್ಥಿತಿ: ಸ್ಫಟಿಕ ಜಾಲಕಗಳು ಮತ್ತು ಸಂಕುಲನ",
  "fsub":"ಸ್ಫಟಿಕ ಒಂದು ಚಿಕ್ಕ ಪೆಟ್ಟಿಗೆಯನ್ನು, ಏಕಕ ಕೋಶವನ್ನು, ಪುನರಾವರ್ತಿಸುತ್ತದೆ: ಕೋಶಕ್ಕೆ Z ಕಣಗಳು, ಅಂಚು a ಮತ್ತು ಮೋಲಾರ್ ರಾಶಿ M ನಿಂದ ಸಾಂದ್ರತೆ ಮತ್ತು ಸಂಕುಲನದ ಬಿಗಿತ ಸಿಗುತ್ತವೆ",
  "idea":"ಸ್ಫಟಿಕ ಘನದಲ್ಲಿ ಕಣಗಳು ಮೂರು ಆಯಾಮದ ನಿಯಮಿತ ವಿನ್ಯಾಸದಲ್ಲಿರುತ್ತವೆ. ಪುನರಾವರ್ತಿಸುವ ಅತಿ ಚಿಕ್ಕ ಪೆಟ್ಟಿಗೆ ಏಕಕ ಕೋಶ. ಸರಳ ಘನ ಕೋಶದಲ್ಲಿ ಪರಮಾಣುಗಳು 8 ಮೂಲೆಗಳಲ್ಲಿ ಮಾತ್ರ, ಪ್ರತಿಯೊಂದೂ 8 ಕೋಶಗಳಲ್ಲಿ ಹಂಚಿಕೆ (Z = 1). ಕಾಯ ಕೇಂದ್ರಿತ ಕೋಶ ಮಧ್ಯದಲ್ಲಿ ಒಂದು ಪರಮಾಣು ಸೇರಿಸುತ್ತದೆ (Z = 2); ಮುಖ ಕೇಂದ್ರಿತ ಕೋಶ (ಘನ ನಿಕಟ ಸಂಕುಲನ) 6 ಮುಖಗಳ ಮೇಲೆ ಅರ್ಧ ಅರ್ಧ ಪರಮಾಣು ಸೇರಿಸುತ್ತದೆ (Z = 4). ಸ್ಪರ್ಶಿಸುವ ಗೋಳಗಳು ತ್ರಿಜ್ಯವನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ: a = 2r, √3a = 4r ಅಥವಾ √2a = 4r. ಸಂಕುಲನ ದಕ್ಷತೆ 52%, 68% ಮತ್ತು 74%. ಸಾಂದ್ರತೆ ρ = Z·M ÷ (a³·Nₐ).",
  "p.z":"ಘನ ಕೋಶ (Z = ಕೋಶಕ್ಕೆ ಕಣಗಳು)","p.a":"ಅಂಚಿನ ಉದ್ದ a","p.M":"ಮೋಲಾರ್ ರಾಶಿ M (ಗ್ರಾಂ/ಮೋಲ್)",
  "ex.salt":"🧂 ಅಡುಗೆ ಉಪ್ಪಿನ ಸ್ಫಟಿಕಗಳು","ex.copper":"🔌 ತಾಮ್ರದ ತಂತಿ (ಮುಖ ಕೇಂದ್ರಿತ ಲೋಹ)","ex.diamond":"💎 ವಜ್ರ","ex.ice":"🧊 ಹೆಪ್ಪುಗಟ್ಟಿದ ಸರೋವರದ ಮಂಜುಗಡ್ಡೆ",
  "t.0":"ಸರಳ ಘನ","t.1":"ಕಾಯ ಕೇಂದ್ರಿತ ಘನ","t.2":"ಮುಖ ಕೇಂದ್ರಿತ ಘನ","t.3":"ವಜ್ರ ಘನ",
  "rel.0":"ಅಂಚಿನ ಉದ್ದಕ್ಕೂ ಸ್ಪರ್ಶ: a = 2r","rel.1":"ಕಾಯ ಕರ್ಣದ ಉದ್ದಕ್ಕೂ ಸ್ಪರ್ಶ: √3·a = 4r","rel.2":"ಮುಖ ಕರ್ಣದ ಉದ್ದಕ್ಕೂ ಸ್ಪರ್ಶ: √2·a = 4r","rel.3":"ಕಾಯ ಕರ್ಣದ ಕಾಲು ಭಾಗದಲ್ಲಿ ಬಂಧಿತ: √3·a = 8r",
  "v.t":"ಕೋಶದ ಬಗೆ","v.r":"ತ್ರಿಜ್ಯ r","v.pe":"ಸಂಕುಲನ ದಕ್ಷತೆ","v.cn":"ನೆರೆಯವು","v.rho":"ಸಾಂದ್ರತೆ",
  "t1":"{t} ಕೋಶ: Z = {z}, a = {a} pm, M = {M} ಗ್ರಾಂ/ಮೋಲ್. ρ = Z·M ÷ (a³·Nₐ) = {rho} g/cm³.",
  "t2":"ಗೋಳಗಳು {rel}, ಆದ್ದರಿಂದ r = {r} pm. ಅವು {pe}% ಜಾಗ ತುಂಬುತ್ತವೆ, ಪ್ರತಿ ಗೋಳ {cn} ನೆರೆಯ ಗೋಳಗಳನ್ನು ಸ್ಪರ್ಶಿಸುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಮುಖ ಕೇಂದ್ರಿತ ಘನ ಕಾಯ ಕೇಂದ್ರಿತ ಮತ್ತು ಸರಳ ಘನಕ್ಕಿಂತ ಏಕೆ ಚೆನ್ನಾಗಿ ಸಂಕುಲನಗೊಳ್ಳುತ್ತದೆ? (ಪ್ರತಿ ಪರಮಾಣುವಿಗೆ 12 ನೆರೆಯವು, ಪ್ರತಿ ಪದರ ಕೆಳಗಿನ ಪದರದ ತಗ್ಗುಗಳಲ್ಲಿ ಕೂರುತ್ತದೆ: 74% ತುಂಬಿದೆ. ಕಾಯ ಕೇಂದ್ರಿತದಲ್ಲಿ 8 ನೆರೆಯವು (68%), ಸರಳ ಘನದಲ್ಲಿ 6 (52%).)",
  "t4.salt":"ಅಡುಗೆ ಉಪ್ಪು ಕಲ್ಲುಪ್ಪಿನ ರಚನೆ ಹೊಂದಿದೆ: Cl⁻ ಅಯಾನುಗಳು ಮುಖ ಕೇಂದ್ರಿತ ಜಾಲಕ ಮಾಡುತ್ತವೆ, Na⁺ ಅಯಾನುಗಳು ಅಷ್ಟಮುಖೀಯ ರಂಧ್ರಗಳಲ್ಲಿ ಕೂರುತ್ತವೆ, ಕೋಶಕ್ಕೆ 4 ಸೂತ್ರ ಘಟಕಗಳು. ಅಂಚಿನ ಉದ್ದಕ್ಕೂ a = 2(r₊ + r₋), ಆದ್ದರಿಂದ r(Na⁺) + r(Cl⁻) = 282 pm.",
  "t4.copper":"ತಾಮ್ರ, ಬೆಳ್ಳಿ, ಚಿನ್ನ ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ಮುಖ ಕೇಂದ್ರಿತ (ಘನ ನಿಕಟ ಸಂಕುಲನ) ಲೋಹಗಳು. ಅವುಗಳ ನಿಕಟ ಪದರಗಳು ಸುಲಭವಾಗಿ ಒಂದರ ಮೇಲೊಂದು ಜಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವನ್ನು ತೆಳುವಾದ ತಂತಿಗಳಾಗಿ ಎಳೆಯಬಹುದು.",
  "t4.diamond":"ವಜ್ರದಲ್ಲಿ ಪ್ರತಿ ಕಾರ್ಬನ್ ಚತುರ್ಮುಖದಲ್ಲಿ ಇತರ 4 ಕಾರ್ಬನ್‌ಗಳೊಂದಿಗೆ ಬಂಧಿಸಿದೆ: ಕೋಶಕ್ಕೆ 8 ಪರಮಾಣುಗಳು, ಆದರೆ 34% ಜಾಗ ಮಾತ್ರ ತುಂಬಿದೆ. ಆದರೂ ಬಲವಾದ ಸಹವೇಲೆನ್ಸೀಯ ಜಾಲ ಅದನ್ನು ಅತ್ಯಂತ ಕಠಿಣ ನೈಸರ್ಗಿಕ ವಸ್ತುವಾಗಿಸುತ್ತದೆ.",
  "t4.ice":"ಮಂಜುಗಡ್ಡೆಯಲ್ಲಿ ಪ್ರತಿ ನೀರಿನ ಅಣು 4 ನೆರೆಯವುಗಳೊಂದಿಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ O ಪರಮಾಣುಗಳು ವಜ್ರದಂತಹ ತೆರೆದ ವಿನ್ಯಾಸದಲ್ಲಿರುತ್ತವೆ. ಅದಕ್ಕೇ ಮಂಜುಗಡ್ಡೆ ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರ, ಸರೋವರಗಳು ಮೇಲಿನಿಂದ ಹೆಪ್ಪುಗಟ್ಟುತ್ತವೆ.",
  "c.float":"ನೀರಿಗಿಂತ ಕಡಿಮೆ ಸಾಂದ್ರ",
  "q1":"ಫಲಕದಲ್ಲಿ: {t} ಕೋಶ (Z = {z}), ಅಂಚು a = {a} pm, M = {M} ಗ್ರಾಂ/ಮೋಲ್. ಸಾಂದ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{m} ಗೆ ಅಂಚು a = {a} pm ಇರುವ {t} ಕೋಶವಿದೆ. ಪರಮಾಣು ತ್ರಿಜ್ಯ r ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{m} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಘನ ಕೋಶದಲ್ಲಿ a = {a} pm, ಸಾಂದ್ರತೆ {d} g/cm³. Z ಮತ್ತು ಕೋಶದ ಬಗೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3c":"Z = 1 → ಸರಳ, 2 → ಕಾಯ ಕೇಂದ್ರಿತ, 4 → ಮುಖ ಕೇಂದ್ರಿತ: ಇಲ್ಲಿ {t}",
  "q4":"{m} g {s} ನಲ್ಲಿ (Z = {z}, M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಎಷ್ಟು ಏಕಕ ಕೋಶಗಳಿವೆ?"
 }
},
kw:{
  en:{gram:["g/mol","gram"],law:["unit cell","crystal lattice","packing efficiency","face-centred","face-centered","body-centred","body-centered","simple cubic","close packing","solid state","edge length"],
    ex:{salt:["table salt","salt crystal","rock salt","nacl","sodium chloride"],copper:["copper metal","metal crystal","copper crystal","copper lattice"],diamond:["diamond","gem","jewel"],ice:["ice","frozen lake"]},
    param:{a:["edge"],M:["molar"]},ssw:[],
    z1:["simple cubic","primitive cubic","polonium"],z2:["body-centred","body-centered","bcc","iron","sodium metal"],z4:["face-centred","face-centered","fcc","ccp","copper","salt","nacl","aluminium","silver","gold"],z8:["diamond","ice"],atomw:["atom","particle"]},
  es:{gram:["g/mol","gramo"],law:["celda unidad","celda unitaria","red cristalina","eficiencia de empaquetamiento","centrada en las caras","centrada en el cuerpo","cúbica simple","estado sólido"],
    ex:{salt:["sal de mesa","cristales de sal","sal gema","cloruro de sodio"],copper:["cobre","cable de cobre"],diamond:["diamante","joya"],ice:["hielo","lago congelado","nieve"]},
    param:{a:["arista"],M:["masa molar"]},ssw:[],
    z1:["cúbica simple","polonio"],z2:["centrada en el cuerpo","hierro"],z4:["centrada en las caras","cobre","sal ","aluminio","plata","oro"],z8:["diamante","hielo"],atomw:["átomo","partícula"]},
  hi:{gram:["ग्राम"],law:["एकक कोष्ठिका","क्रिस्टल जालक","संकुलन दक्षता","फलक-केंद्रित","फलक केंद्रित","अंतःकेंद्रित","सरल घनीय","निविड संकुलन"],
    ex:{salt:["खाने का नमक","नमक के क्रिस्टल","सोडियम क्लोराइड"],copper:["ताँबे","तांबे","ताँबा"],diamond:["हीरे","हीरा"],ice:["बर्फ़","बर्फ","जमी झील"]},
    param:{a:["कोर"],M:["मोलर द्रव्यमान"]},ssw:["एकक कोष्ठिका","क्रिस्टल जालक","संकुलन दक्षता","फलक-केंद्रित","फलक केंद्रित","अंतःकेंद्रित"],
    z1:["सरल घनीय"],z2:["अंतःकेंद्रित","लोहा"],z4:["फलक-केंद्रित","फलक केंद्रित","ताँबे","तांबे","नमक"],z8:["हीरे","हीरा","बर्फ़","बर्फ"],atomw:["परमाणु","कण"]},
  te:{gram:["గ్రా"],law:["యూనిట్ సెల్","ప్రమాణ కణం","స్ఫటిక జాలకం","సంకులన సామర్థ్యం","ముఖ కేంద్రిత","అంతః కేంద్రిత","సరళ ఘన"],
    ex:{salt:["ఉప్పు స్ఫటిక","సోడియం క్లోరైడ్","ఉప్పు"],copper:["రాగి"],diamond:["వజ్రం","వజ్ర"],ice:["మంచు","గడ్డకట్టిన సరస్సు"]},
    param:{a:["అంచు"],M:["మోలార్ ద్రవ్యరాశి"]},ssw:["యూనిట్ సెల్","స్ఫటిక జాలకం","సంకులన సామర్థ్యం","ముఖ కేంద్రిత","అంతః కేంద్రిత"],
    z1:["సరళ ఘన"],z2:["అంతః కేంద్రిత","ఇనుము"],z4:["ముఖ కేంద్రిత","రాగి","ఉప్పు"],z8:["వజ్ర","మంచు"],atomw:["పరమాణు","కణ"]},
  ta:{gram:["கிராம்"],law:["அலகுக் கூடு","படிக அணிக்கோவை","பொதிவுத் திறன்","முகப்பு மைய","பொருள் மைய","எளிய கனசதுர"],
    ex:{salt:["சமையல் உப்பு","உப்புப் படிக","சோடியம் குளோரைடு"],copper:["தாமிர"],diamond:["வைர"],ice:["பனிக்கட்டி","உறைந்த ஏரி"]},
    param:{a:["விளிம்பு"],M:["மோலார் நிறை"]},ssw:["அலகுக் கூடு","படிக அணிக்கோவை","பொதிவுத் திறன்","முகப்பு மைய","பொருள் மைய"],
    z1:["எளிய கனசதுர"],z2:["பொருள் மைய","இரும்பு"],z4:["முகப்பு மைய","தாமிர","உப்பு"],z8:["வைர","பனிக்கட்டி"],atomw:["அணு","துகள்"]},
  kn:{gram:["ಗ್ರಾಂ"],law:["ಏಕಕ ಕೋಶ","ಸ್ಫಟಿಕ ಜಾಲಕ","ಸಂಕುಲನ ದಕ್ಷತೆ","ಮುಖ ಕೇಂದ್ರಿತ","ಕಾಯ ಕೇಂದ್ರಿತ","ಸರಳ ಘನ"],
    ex:{salt:["ಅಡುಗೆ ಉಪ್ಪು","ಉಪ್ಪಿನ ಸ್ಫಟಿಕ","ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್"],copper:["ತಾಮ್ರ"],diamond:["ವಜ್ರ"],ice:["ಮಂಜುಗಡ್ಡೆ","ಹೆಪ್ಪುಗಟ್ಟಿದ ಸರೋವರ"]},
    param:{a:["ಅಂಚು"],M:["ಮೋಲಾರ್ ರಾಶಿ"]},ssw:["ಏಕಕ ಕೋಶ","ಸ್ಫಟಿಕ ಜಾಲಕ","ಸಂಕುಲನ ದಕ್ಷತೆ","ಮುಖ ಕೇಂದ್ರಿತ","ಕಾಯ ಕೇಂದ್ರಿತ"],
    z1:["ಸರಳ ಘನ"],z2:["ಕಾಯ ಕೇಂದ್ರಿತ","ಕಬ್ಬಿಣ"],z4:["ಮುಖ ಕೇಂದ್ರಿತ","ತಾಮ್ರ","ಉಪ್ಪು"],z8:["ವಜ್ರ","ಮಂಜುಗಡ್ಡೆ"],atomw:["ಪರಮಾಣು","ಕಣ"]}
}
});
})(window.TB);
