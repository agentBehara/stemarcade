// Coordination Compounds — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='complexes', tx=TB.tr(ID);
const SUB='₀₁₂₃₄₅₆₇₈₉', sub=n=>n>1?String(n).split('').map(d=>SUB[+d]).join(''):'';
const zs=z=>{ if(!z) return ''; const a=Math.abs(z); return (a>1?'⁰¹²³⁴⁵⁶⁷⁸⁹'[a]:'')+(z>0?'⁺':'⁻'); };
const ox=z=>(z>0?'+':'')+z;
// ligands: f = formula, b = formula without charge, z = charge, d = donor atoms (denticity)
const LG={h2o:{f:'H₂O',b:'H₂O',z:0,d:1,col:'#4fc3f7'},nh3:{f:'NH₃',b:'NH₃',z:0,d:1,col:'#81c784'},cn:{f:'CN⁻',b:'CN',z:-1,d:1,col:'#b0bec5'},
  s2o3:{f:'S₂O₃²⁻',b:'S₂O₃',z:-2,d:1,col:'#fff176'},co:{f:'CO',b:'CO',z:0,d:1,col:'#cfd8dc'},en:{f:'en',b:'en',z:0,d:2,col:'#ce93d8'},
  p:{f:'P²⁻',b:'P',z:-2,d:4,col:'#ef9a9a'},n:{f:'N',b:'N',z:0,d:1,col:'#80cbc4'},o2:{f:'O₂',b:'O₂',z:0,d:1,col:'#e57373'},
  cl:{f:'Cl⁻',b:'Cl',z:-1,d:1,col:'#a5d6a7'},c2o4:{f:'C₂O₄²⁻',b:'C₂O₄',z:-2,d:2,col:'#ffcc80'}};
const GRP={Cu:11,Ag:11,Fe:8,Co:9,Ni:10,Cr:6,Zn:12,Pt:10,Mg:0};
// the complexes on the board: M = metal, z = charge of the whole complex, L = [ligand, how many], g = shape, col/k = colour
const CXS=[
 ['[Cu(H₂O)₆]²⁺',{M:'Cu',z:2,L:[['h2o',6]],g:'oct',col:'#90caf9',k:'paleblue'}],
 ['[Cu(NH₃)₄]²⁺',{M:'Cu',z:2,L:[['nh3',4]],g:'sqp',col:'#1a3fb0',k:'deepblue'}],
 ['[Ag(NH₃)₂]⁺',{M:'Ag',z:1,L:[['nh3',2]],g:'lin',col:null,k:'none'}],
 ['[Ag(S₂O₃)₂]³⁻',{M:'Ag',z:-3,L:[['s2o3',2]],g:'lin',col:null,k:'none'}],
 ['[Fe(CN)₆]⁴⁻',{M:'Fe',z:-4,L:[['cn',6]],g:'oct',col:'#fff59d',k:'paleyellow'}],
 ['[Co(NH₃)₆]³⁺',{M:'Co',z:3,L:[['nh3',6]],g:'oct',col:'#ffb74d',k:'orange'}],
 ['[Co(en)₃]³⁺',{M:'Co',z:3,L:[['en',3]],g:'oct',col:'#ffa726',k:'orange'}],
 ['[Ni(CO)₄]',{M:'Ni',z:0,L:[['co',4]],g:'tet',col:null,k:'none'}],
 ['[Fe(P)(N)(O₂)]',{M:'Fe',z:0,L:[['p',1],['n',1],['o2',1]],g:'oct',col:'#c62828',k:'red'}],
 ['[Mg(P)]',{M:'Mg',z:0,L:[['p',1]],g:'sqp',col:'#2e7d32',k:'green'}],
 ['[Pt(NH₃)₂Cl₂]',{M:'Pt',z:0,L:[['nh3',2],['cl',2]],g:'sqp',col:'#fff59d',k:'paleyellow'}]];
const CX=CXS.map(a=>a[0]), C={}; CXS.forEach(([f,v])=>{ C[f]=v; });
const key=s=>s.toLowerCase().replace(/[₀-₉]/g,d=>d.charCodeAt(0)-0x2080).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻+\-−\s\[\]()]/g,'');
const KEYS=CX.map(f=>key(f.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+$/,'')));
function info(f0){ const f=C[f0]?f0:CX[1], d=C[f]; let sum=0, cn=0; d.L.forEach(([l,n])=>{ sum+=LG[l].z*n; cn+=LG[l].d*n; });
  const o=d.z-sum, g=GRP[d.M], dn=g>=3?g-o:null;
  const nat=d.L.some(([l])=>l==='p'), strong=d.L.some(([l])=>STRONG.includes(l)), dd=dn==null?null:Math.min(dn,10), fl=dd==null?null:fillD(dd,d.g,strong);
  return {f,d,sum,cn,o,dn,nat,strong,fl,name:nameOf(d.M,d.z,o,d.L),hyb:hybOf(d.g,strong,dd),iso:isoOf(d),ligs:d.L.map(([l,n])=>(n>1?n+' × ':'')+LG[l].f).join(', '),parts:d.L.map(([l,n])=>n+' × '+LG[l].d).join(' + '),geo:tx('geo.'+d.g),col:tx('col.'+d.k)}; }
// donor sites (3D unit vectors) for each shape; for octahedral with two-donor ligands, neighbours come in pairs
const J='⁠';   // word joiner: keeps formulas like Ag⁠Cl, Co⁠Cl₃, d⁠sp² from reading as English words in the language checks
const V0='x · CN', V1='[M(L)₆]X₃', V2='Δₒ · t₂g / e_g', V3='MA₂B₂ · M(AA)₃', VW=[V0,V1,V2,V3], vwOf=p=>VW.includes(p&&p.vw)?p.vw:V0;
// crystal field: strong-field ligands (large Δ, electrons pair up); spectrochemical series shown on the board
const STRONG=['cn','co','en','nh3','p','n','o2'], SPEC=['I⁻','Br⁻','Cl⁻','F⁻','C₂O₄²⁻','H₂O','NH₃','en','CN⁻','CO'], SPK={cl:'Cl⁻',c2o4:'C₂O₄²⁻',h2o:'H₂O',nh3:'NH₃',en:'en',cn:'CN⁻',co:'CO'};
// fill d electrons into split levels: lo/hi = orbitals in the lower/upper set; strong field fills (and pairs) the lower set first
function fillD(dn,g,strong){ const lo=g==='oct'?3:g==='tet'?2:g==='sqp'?4:5, hi=5-lo, low=g==='sqp'||(g==='oct'&&strong), occ=new Array(5).fill(0); let e=dn;
  if(low){ for(let k=0;k<lo&&e>0;k++){ occ[k]++; e--; } for(let k=0;k<lo&&e>0;k++){ occ[k]++; e--; } for(let k=lo;k<5&&e>0;k++){ occ[k]++; e--; } for(let k=lo;k<5&&e>0;k++){ occ[k]++; e--; } }
  else { for(let k=0;k<5&&e>0;k++){ occ[k]++; e--; } for(let k=0;k<5&&e>0;k++){ occ[k]++; e--; } }
  const nl=occ.slice(0,lo).reduce((a,b)=>a+b,0), nh=dn-nl, un=occ.filter(v=>v===1).length;
  const cf=g==='oct'?-0.4*nl+0.6*nh:g==='tet'?-0.6*nl+0.4*nh:null;
  return {occ,lo,hi,nl,nh,un,mu:Math.sqrt(un*(un+2)),cf,low}; }
const hybOf=(g,strong,dn)=>g==='lin'?'sp':g==='tet'?'sp³':g==='sqp'?'d'+J+'sp²':(strong||(dn!=null&&dn<=3))?'d²sp³':'sp³d²';
const cfgOf=(fl,g)=>!fl?'':g==='oct'?'t₂g'+sup(fl.nl)+' e_g'+sup(fl.nh):g==='tet'?'e'+sup(fl.nl)+' t₂'+sup(fl.nh):'d'+sup(fl.nl+fl.nh);
const sup=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
// isomers of the complexes on the board: MA₂B₂ square planar → cis/trans; M(AA)₃ octahedral → optical (d/l)
const isoOf=d=>d.L.some(([l])=>l==='p')?'nat':d.g==='sqp'&&d.L.length===2?'ct':d.g==='oct'&&d.L.length===1&&LG[d.L[0][0]].d===2?'opt':'none';
// IUPAC name of the complex entity: ligands in alphabetical order (with di/tri/… or bis/tris), metal (‑ate if the complex is an anion), oxidation state in Roman numerals
const LORD=['nh3','h2o','co','cl','cn','en','c2o4','s2o3'];
function nameOf(M,z,o,L){ if(L.some(([l])=>!LORD.includes(l))||o<0||o>4) return tx('nm.nat');
  const parts=L.slice().sort((a,b)=>LORD.indexOf(a[0])-LORD.indexOf(b[0])).map(([l,n])=>l==='en'?(n>1?tx('bis.'+n):'')+'('+tx('lg.en')+')':(n>1?tx('pre.'+n):'')+tx('lg.'+l));
  return parts.join('')+tx((z<0?'ma.':'m.')+M)+'('+tx('rn.'+o)+')'; }
const strip=f=>f.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+$/,'');
const saltOf=(f,z)=>z>0?strip(f)+'Cl'+(z>1?sup(z).replace(/./g,ch=>'₀₁₂₃₄₅₆₇₈₉'['⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(ch)]):''):z<0?'K'+'₀₁₂₃₄₅₆₇₈₉'[Math.min(-z,9)].replace('₁','')+strip(f):f;
const S3=1/Math.sqrt(3), CFSE='CF'+J+'SE';
const SITES={lin:[[1,0,0],[-1,0,0]],tet:[[S3,S3,S3],[-S3,-S3,S3],[-S3,S3,-S3],[S3,-S3,-S3]],sqp:[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]],
  oct:[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0],[0,1,0]],octp:[[1,0,0],[0,1,0],[-1,0,0],[0,0,1],[0,-1,0],[0,0,-1]]};
const EXTRA=[['[Cr(H₂O)₆]³⁺','Cr',3,[['h2o',6]]],['[Co⁠Cl₄]²⁻','Co',-2,[['cl',4]]],['[Fe(C₂O₄)₃]³⁻','Fe',-3,[['c2o4',3]]],['[Zn(NH₃)₄]²⁺','Zn',2,[['nh3',4]]],
  ['[Ni(CN)₄]²⁻','Ni',-2,[['cn',4]]],['[Pt(NH₃)₂Cl₂]','Pt',0,[['nh3',2],['cl',2]]],['[Ag(CN)₂]⁻','Ag',-1,[['cn',2]]],['[Fe(H₂O)₆]³⁺','Fe',3,[['h2o',6]]]];
function cx3d(c,I,cx,cy,R,a,t,fin,mir,sc){
  const d=I.d, two=d.L.some(([l])=>LG[l].d===2), sites=SITES[d.g==='oct'&&two?'octp':d.g], tl=0.45, k1=sc||1;
  const P=sites.map(([x,y,z])=>{ const x1=x*Math.cos(a)+z*Math.sin(a), z1=-x*Math.sin(a)+z*Math.cos(a), y2=y*Math.cos(tl)-z1*Math.sin(tl), z2=y*Math.sin(tl)+z1*Math.cos(tl);
    return {X:cx+(mir?-1:1)*R*x1,Y:cy-R*y2,Z:z2}; });
  const own=[]; let k=0; d.L.forEach(([l,n])=>{ for(let j=0;j<n;j++){ const L=LG[l], idx=[]; for(let q=0;q<L.d;q++) idx.push(k++); own.push({l,L,idx}); } });
  own.forEach(o=>{ if(o.L.d>1){ const pts=o.idx.map(i=>P[i]).filter(Boolean); if(pts.length<2) return; c.strokeStyle=o.L.col; c.globalAlpha=0.55; c.lineWidth=o.L.d>2?10:7;
    c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q.X,q.Y):c.moveTo(q.X,q.Y)); if(o.L.d>2) c.closePath(); c.stroke(); if(o.L.d>2){ c.fillStyle=o.L.col; c.globalAlpha=0.18; c.fill(); } c.globalAlpha=1; } });
  const order=P.map((q,i)=>i).sort((i,j)=>P[i].Z-P[j].Z), drawM=()=>{ c.fillStyle=d.M==='Mg'?'#66bb6a':'#ffb300'; c.beginPath(); c.arc(cx,cy,30*k1,0,7); c.fill();
    c.fillStyle='#1e2240'; c.font='900 '+Math.round(20*k1)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(d.M,cx,cy-4*k1); c.font='800 '+Math.round(12*k1)+'px '+CF; c.fillText(ox(I.o),cx,cy+13*k1); };
  let mDone=false;
  order.forEach(i=>{ const q=P[i]; if(!mDone&&q.Z>0){ drawM(); mDone=true; } const o=own.find(w=>w.idx.includes(i)); if(!o) return; const s=1+0.18*q.Z;
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(q.X,q.Y); c.stroke();
    const u=fin?0.5:((t*0.8+i*0.17)%1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(q.X+(cx-q.X)*u,q.Y+(cy-q.Y)*u,4,0,7); c.fill();
    c.fillStyle=o.L.col; c.beginPath(); c.arc(q.X,q.Y,20*s*k1,0,7); c.fill(); c.fillStyle='#1e2240'; c.font='800 '+Math.round(13*s*k1)+'px '+CF; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(o.L.d>1?o.L.b:o.L.f,q.X,q.Y,38*s*k1); });
  if(!mDone) drawM();
}
// Werner's view: ligands inside the coordination sphere (secondary valence, not ionisable); ions outside (primary valence, ionisable)
function drawWerner(c,I,t,fin){ const d=I.d, z=d.z, cx=250, cy=250, u=fin?1:clamp((t%6)/3,0,1);
  label(c,saltOf(I.f,z),290,40,THEME.gold,20);
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.setLineDash([10,8]); c.beginPath(); c.arc(cx,cy,150,0,7); c.stroke(); c.setLineDash([]);
  const units=[]; d.L.forEach(([l,n])=>{ for(let j=0;j<n;j++) units.push(LG[l]); });
  units.forEach((L,i)=>{ const a=-Math.PI/2+i*2*Math.PI/units.length+(fin?0:0.15*Math.sin(t*0.8)), x=cx+100*Math.cos(a), y=cy+100*Math.sin(a);
    c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy); c.lineTo(x,y); c.stroke();
    c.fillStyle=L.col; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.fillStyle='#1e2240'; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.d>1?L.b:L.f,x,y,44); });
  c.fillStyle=d.M==='Mg'?'#66bb6a':'#ffb300'; c.beginPath(); c.arc(cx,cy,30,0,7); c.fill(); c.fillStyle='#1e2240'; c.font='900 20px '+CF; c.textAlign='center'; c.fillText(d.M,cx,cy-4); c.font='800 12px '+CF; c.fillText(ox(I.o),cx,cy+13);
  label(c,tx('c.sv',{cn:I.cn}),cx,cy+172,THEME.gold,14);
  const n=Math.min(Math.abs(z),5);
  if(!n) label(c,tx('c.noion'),470,250,THEME.muted,14);
  for(let k=0;k<n;k++){ const y=110+k*62, x=470+(fin?0:6*Math.sin(t*2+k));
    if(z>0){ const yy=y+(330+60*k-y)*u, ag=u>=1; c.fillStyle=ag?'#eceff1':'#81c784'; c.beginPath(); c.arc(x,ag?yy:y,ag?20:17,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.stroke();
      c.fillStyle='#1e2240'; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(ag?'Ag'+J+'Cl':'Cl⁻',x,ag?yy:y,38);
      if(!ag){ const dy=60+(y-60)*u; c.fillStyle='#b0bec5'; c.beginPath(); c.arc(x+34,dy,10,0,7); c.fill(); c.fillStyle='#1e2240'; c.font='800 10px '+CF; c.fillText('Ag⁺',x+34,dy,20); } }
    else { c.fillStyle='#ce93d8'; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.fillStyle='#1e2240'; c.font='800 12px '+CF; c.textAlign='center'; c.fillText('K⁺',x,y); } }
  label(c,tx('c.pv',{o:ox(I.o)}),470,64,THEME.good,14);
  if(z>0) label(c,tx('c.agcl',{n:z}),430,494,THEME.ink,14);
}
// crystal field view: the five d orbitals split by the ligands; electrons fill the lower set first if the field is strong
function drawCFT(c,I,t,fin){ const d=I.d, fl=I.fl, sp=fin?1:clamp((t%7)/2,0,1);
  label(c,I.f,290,40,THEME.gold,20);
  if(!fl){ c.fillStyle=THEME.muted; c.globalAlpha=0.5+0.3*Math.sin(t*2); c.beginPath(); c.arc(290,240,40,0,7); c.fill(); c.globalAlpha=1; label(c,tx('c.nod',{m:d.M}),290,320,THEME.ink,15); }
  else { const y0=250, D=d.g==='oct'?(I.strong?170:100):d.g==='tet'?60:d.g==='sqp'?170:0, f=d.g==='oct'?0.4:d.g==='tet'?0.6:d.g==='sqp'?0.25:0;
    const yl=y0+f*D*sp, yh=y0-(1-f)*D*sp, bw=34, box=(x,y,occ,k)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x,y-18,bw,36);
      if(sp>=1||fin){ c.fillStyle=THEME.vel; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; if(occ>=1) c.fillText('↑',x+(occ>1?10:17),y); if(occ>1) c.fillText('↓',x+24,y); } };
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([6,6]); c.beginPath(); c.moveTo(40,y0); c.lineTo(400,y0); c.stroke(); c.setLineDash([]);
    label(c,tx('c.free'),110,y0+40,THEME.muted,12);
    for(let k=0;k<5;k++) { c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(36+k*30,y0-12,26,24); }
    const xs=n=>{ const w=n*(bw+6); return Array.from({length:n},(_,k)=>300-w/2+k*(bw+6)); };
    if(fl.hi===0) xs(5).forEach((x,k)=>box(x,y0,fl.occ[k]));
    else { xs(fl.lo).forEach((x,k)=>box(x,yl,fl.occ[k])); xs(fl.hi).forEach((x,k)=>box(x,yh,fl.occ[fl.lo+k]));
      const nl=d.g==='oct'?'t₂g':d.g==='tet'?'e':'', nh=d.g==='oct'?'e_g':d.g==='tet'?'t₂':'';
      if(nl){ label(c,nl,300+(fl.lo*(bw+6))/2+24,yl,THEME.ink,15,'left'); label(c,nh,300+(fl.hi*(bw+6))/2+24,yh,THEME.ink,15,'left'); }
      if(D*sp>30){ c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(470,yh); c.lineTo(470,yl); c.stroke(); label(c,d.g==='tet'?'Δₜ':d.g==='oct'?'Δₒ':'Δ',488,(yl+yh)/2,THEME.force,16,'left'); } }
    if(!fin&&sp<1){ const ph=(t*1.5)%1; c.strokeStyle=I.d.col||THEME.gold; c.lineWidth=3; c.beginPath(); for(let x=0;x<120;x+=4) c.lineTo(40+x+ph*30,90+8*Math.sin((x+ph*30)/6)); c.stroke(); }
    if(d.g==='oct'||d.g==='tet') label(c,tx(d.g==='oct'&&I.strong?'c.big':'c.small'),300,Math.max(yh-40,76),THEME.force,13);
    label(c,cfgOf(fl,d.g)+' · n = '+fl.un+' · μ = '+fmt(fl.mu,2)+' BM',290,410,THEME.ink,15);
    label(c,tx('c.hyb',{h:I.hyb}),290,436,THEME.good,14); }
  // spectrochemical series
  const lig=d.L.map(([l])=>SPK[l]).filter(Boolean); c.textBaseline='middle'; c.textAlign='center';
  SPEC.forEach((s,k)=>{ const x=44+k*52, on=lig.includes(s); c.font=(on?'900 15px ':'700 12px ')+CF; c.fillStyle=on?THEME.gold:THEME.muted; c.fillText(s,x,478,50); if(k) { c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText('<',x-26,478); } });
  label(c,tx('c.spec'),290,504,THEME.muted,12);
}
// isomer view: the complex beside its mirror image; and cis/trans for MA₂B₂ (square planar)
function drawIso(c,I,t,fin){ const a=fin?0.6:0.6+t*0.5;
  label(c,tx('c.mirror'),290,36,THEME.muted,13);
  cx3d(c,I,150,170,78,a,t,fin,false,0.7); cx3d(c,I,430,170,78,a,t,fin,true,0.7);
  c.strokeStyle=THEME.sky2||THEME.muted; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.moveTo(290,60); c.lineTo(290,270); c.stroke(); c.setLineDash([]);
  label(c,tx('ci.'+I.iso),290,290,I.iso==='opt'?THEME.good:THEME.ink,15);
  const sq=(x,y,cis,w)=>{ const pos=[[1,0],[0,1],[-1,0],[0,-1]], who=cis?['nh3','nh3','cl','cl']:['nh3','cl','nh3','cl'], R=52;
    pos.forEach(([dx,dy],k)=>{ const L=LG[who[k]], px=x+R*(dx*Math.cos(w)-dy*Math.sin(w)), py=y+R*(dx*Math.sin(w)+dy*Math.cos(w));
      c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(px,py); c.stroke(); c.fillStyle=L.col; c.beginPath(); c.arc(px,py,18,0,7); c.fill();
      c.fillStyle='#1e2240'; c.font='800 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.f,px,py,34); });
    c.fillStyle='#ffb300'; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.fillStyle='#1e2240'; c.font='900 14px '+CF; c.fillText('Pt',x,y); };
  const w=fin?0:0.25*Math.sin(t*1.2);
  sq(150,410,true,w); sq(430,410,false,-w);
  label(c,tx('c.cis'),150,494,THEME.ink,14); label(c,tx('c.trans'),430,494,THEME.ink,14);
}
TB.topic({
id:ID, subj:'chem', ord:48, short:'[M(L)ₙ]ᶻ · x + Σq = Q',
hint:[],
route:[{re:'cisplatin|crystal field|campo cristalino|spectrochemical|espectroqu[ií]mic|bordeaux|caldo bordel|ligand|coordinat(ion|e) (compound|complex|number|entit|sphere|bond)|complex (ion|compound|salt)|werner|chelat|dentate|denticity|tetraammine|ammine|hexaaqua|hexacyan|ferrocyan|carbonyl|thiosulph|thiosulf|tollens|ligando|compuestos? de coordinaci|n[uú]mero de coordinaci|quelat|i[oó]n complejo|complejo de', kw:'cx', s:12}],   // beats Equilibrium's "haemoglobin" and d-block's metal words
formula:'x + Σ q<sub>L</sub> = Q · CN = Σ n × d',
params:{ cx:{l:'p.cx',choice:CX}, vw:{l:'p.vw',choice:VW} },
examples:[
  {id:'haem',set:{cx:'[Fe(P)(N)(O₂)]',vw:V0}},
  {id:'chl',set:{cx:'[Mg(P)]',vw:V0}},
  {id:'lab',set:{cx:'[Cu(NH₃)₄]²⁺',vw:V0}},
  {id:'fixer',set:{cx:'[Ag(S₂O₃)₂]³⁻',vw:V0}},
  {id:'werner',set:{cx:'[Co(NH₃)₆]³⁺',vw:V1}},
  {id:'farm',set:{cx:'[Cu(H₂O)₆]²⁺',vw:V2}},
  {id:'cisplatin',set:{cx:'[Pt(NH₃)₂Cl₂]',vw:V3}}
],
calc(p){ const I=info(p.cx); return {o:I.o,cn:I.cn,vw:vwOf(p)}; },
vals(p,r,ex){ const I=info(p.cx), d=I.d;
  return [[tx('v.cx'),I.f],[tx('v.m'),d.M+' ('+ox(I.o)+')'],[tx('v.lig'),I.ligs],[tx('v.sum'),ox(I.sum)],[tx('v.z'),ox(d.z)],['CN',I.cn+' ('+I.parts+')'],[tx('v.geo'),I.geo],
    [tx('v.d'),I.dn==null?tx('v.s'):'d'+'⁰¹²³⁴⁵⁶⁷⁸⁹'.split('').concat(['¹⁰'])[Math.min(I.dn,10)]],[tx('v.col'),I.col],[tx('v.name'),I.name],
    ...(r.vw===V1?[[tx('v.salt'),saltOf(I.f,d.z)],[tx('v.pv'),ox(I.o)+' · '+tx('v.sv')+' '+I.cn]]:[]),
    ...(r.vw===V2&&I.fl?[[tx('v.cfg'),cfgOf(I.fl,d.g)+(I.fl.cf!=null?' · '+CFSE+' = '+fmt(I.fl.cf,1)+(d.g==='tet'?' Δₜ':' Δₒ'):'')],[tx('v.un'),I.fl.un+' · μ = '+fmt(I.fl.mu,2)+' BM'],[tx('v.hyb'),I.hyb]]:[]),
    ...(r.vw===V3?[[tx('v.iso'),tx('iso.'+I.iso)]]:[])]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p.cx), d=I.d, out=[], vw=r.vw, pz=v=>v<0?'('+ox(v).replace('-','−')+')':ox(v), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); formulas and numbers are filled in with {placeholders}.
  const home={haem:'[Fe(P)(N)(O₂)]',chl:'[Mg(P)]',lab:'[Cu(NH₃)₄]²⁺',fixer:'[Ag(S₂O₃)₂]³⁻',werner:'[Co(NH₃)₆]³⁺',farm:'[Cu(H₂O)₆]²⁺',cisplatin:'[Pt(NH₃)₂Cl₂]'}[ex.id];
  out.push((I.f===home?S('st_'+ex.id)+' ':'')+S(I.nat?'boardP':'board',{f:I.f,M:d.M,ligs:I.ligs}));
  out.push(S('idea'));
  if(vw===V1){ const z=d.z, s=saltOf(I.f,z);
    out.push(S('werner'));
    out.push(z>0?S(z>1?'saltPosN':'saltPos1',{s,z}):z<0?S(z<-1?'saltNegN':'saltNeg1',{s,z:-z}):S('saltZero')); }
  else if(vw===V2){ if(!I.fl) out.push(S('noD',{M:d.M}));
    else { const fl=I.fl, full=I.dn>=10||I.dn===0;
      out.push(S(I.strong?'splitStrong':'splitWeak'));
      out.push(S('e'+(I.dn===1?'1':'N')+(fl.un?'P':'U'),{M:d.M,dn:I.dn,un:fl.un})+' '+(full?S('clear'):S('jump',{col:I.col}))); } }
  else if(vw===V3){ out.push(S(I.iso==='ct'?'isoCt':I.iso==='opt'?'isoOpt':I.iso==='nat'?'isoNat':'isoNone')); }
  else { out.push(S('charge',{sum:pz(I.sum),z:ox(d.z).replace('-','−'),o:ox(I.o).replace('-','−')}));
    out.push(S('donors',{parts:I.parts,cn:I.cn,geo:I.geo,col:I.col})); }
  if(I.f===home&&ex.id==='haem') out.push(S('haemCO'));
  if(I.f===home&&(ex.id==='lab'||ex.id==='werner')) out.push(S('safeLab'));
  if(I.f===home&&ex.id==='farm') out.push(S('safeFarm'));
  out.push(vw===V3?(I.iso==='ct'||I.iso==='opt'?S('tryIso'):S('tryPick')):S('tryOther'));
  return out; },
talk(p,r,ex){ const I=info(p.cx);
  const out=[tx('t1',{f:I.f,m:I.d.M,lig:I.ligs}),tx('t2',{sum:ox(I.sum),z:ox(I.d.z),o:ox(I.o),cn:I.cn,g:I.geo}),tx('t3'),tx('t4.'+ex.id),tx(I.nat?'t5n':'t5',{f:I.f,n:I.name})];
  if(r.vw===V1){ const z=I.d.z; out.push(tx(z>0?'t6w':z<0?'t6wa':'t6wn',{m:I.d.M,o:ox(I.o),cn:I.cn,z:Math.abs(z),s:saltOf(I.f,z)})); out.push(tx('t7w')); }
  if(r.vw===V2){ if(I.fl){ out.push(tx('t6c',{d:I.dn,g:I.geo,cfg:cfgOf(I.fl,I.d.g),n:I.fl.un,mu:fmt(I.fl.mu,2),h:I.hyb,fs:tx(I.strong?'fs.1':'fs.0'),pm:tx(I.fl.un?'pm.1':'pm.0')})); out.push(tx('t7c',{col:I.col})); } else out.push(tx('t6cn',{m:I.d.M})); }
  if(r.vw===V3){ out.push(tx('t6i.'+I.iso,{f:I.f})); out.push(tx('t7i')); }
  return out; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const I=info(p.cx), d=I.d, fin=t>=999;
  c.fillStyle=THEME.panel; rr(c,16,16,548,508,14); c.fill(); rr(c,580,16,364,290,14); c.fill(); rr(c,580,318,364,206,14); c.fill();
  // the complex in 3D, turning slowly; ligands give lone pairs to the metal
  if(r.vw===V0||!r.vw){ cx3d(c,I,290,262,d.g==='lin'?150:130,fin?0.6:0.6+t*0.5,t,fin,false,1);
  label(c,I.f,290,40,THEME.gold,20);
  label(c,tx('c.cn',{cn:I.cn,g:I.geo}),290,494,THEME.ink,15); }
  else if(r.vw===V1) drawWerner(c,I,t,fin);
  else if(r.vw===V2) drawCFT(c,I,t,fin);
  else drawIso(c,I,t,fin);
  // the numbers
  const rows=[[tx('c.metal'),d.M+' '+ox(I.o)],[tx('c.lig'),I.ligs],['CN',String(I.cn)],[tx('v.geo'),I.geo]];
  rows.forEach(([A,B],i)=>{ c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(A,598,46+i*34,120);
    c.fillStyle=THEME.ink; c.font='900 16px '+CF; c.fillText(B,722,46+i*34,210); });
  label(c,'x + ('+ox(I.sum)+') = '+ox(d.z)+'  →  x = '+ox(I.o),762,196,THEME.good,16);
  c.fillStyle=d.col||'rgba(255,255,255,0.12)'; rr(c,610,234,60,52,10); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
  label(c,I.col,690,260,THEME.ink,14,'left');
  // the everyday setting
  const vx=762, vy=420;
  if(ex.id==='haem'){ c.fillStyle='#8e1b1b'; rr(c,600,370,324,90,40); c.fill();
    for(let j=0;j<6;j++){ const x=600+((j*58+(fin?0:t*60))%324), y=402+((j*17)%30); c.fillStyle='#e53935'; c.beginPath(); c.ellipse(x,y,20,11,0,0,7); c.fill(); c.fillStyle='#b71c1c'; c.beginPath(); c.ellipse(x,y,8,4,0,0,7); c.fill(); } }
  else if(ex.id==='chl'){ c.fillStyle='#43a047'; c.beginPath(); c.moveTo(640,440); c.quadraticCurveTo(740,340,880,400); c.quadraticCurveTo(760,480,640,440); c.fill();
    c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.moveTo(640,440); c.lineTo(870,402); c.stroke();
    for(let j=0;j<4;j++){ const u=fin?0.7:((t*0.7+j/4)%1); c.strokeStyle='#ffeb3b'; c.lineWidth=3; c.beginPath(); c.moveTo(640+j*60,350); c.lineTo(640+j*60+30*u,350+50*u); c.stroke(); } }
  else if(ex.id==='lab'){ const u=fin?1:clamp((t%6)/4,0,1), mix=(A,B)=>'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')';
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(vx-24,350); c.lineTo(vx-24,450); c.arc(vx,450,24,Math.PI,0,true); c.lineTo(vx+24,350); c.stroke();
    c.fillStyle=mix([144,202,249],[26,63,176]); c.fillRect(vx-21,392,42,58); c.beginPath(); c.arc(vx,450,21,0,Math.PI); c.fill();
    if(!fin&&u<1){ c.fillStyle='#e0f7fa'; c.beginPath(); c.arc(vx,352+((t*80)%40),4,0,7); c.fill(); }
    label(c,'NH₃',vx+70,370,THEME.muted,13); }
  else if(ex.id==='werner'){ c.fillStyle='#8d6e63'; c.fillRect(620,452,284,12); for(let j=0;j<4;j++){ const x=650+j*66; c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(x-12,360); c.lineTo(x-12,440); c.arc(x,440,12,Math.PI,0,true); c.lineTo(x+12,360); c.stroke();
      c.fillStyle='rgba(255,183,77,0.55)'; c.fillRect(x-10,396,20,44); const h=fin?14:clamp(((t+j)%6)*4,0,14); c.fillStyle='#eceff1'; c.fillRect(x-10,446-h,20,h); } }
  else if(ex.id==='farm'){ c.fillStyle='#7cb342'; c.fillRect(600,470,324,30); for(let j=0;j<5;j++){ c.fillStyle='#388e3c'; c.beginPath(); c.ellipse(640+j*60,450,14,26,0.3,0,7); c.fill(); }
      c.fillStyle='#1e88e5'; rr(c,820,370,56,80,10); c.fill(); c.strokeStyle='#546e7a'; c.lineWidth=4; c.beginPath(); c.moveTo(820,400); c.lineTo(760,380); c.stroke();
      for(let j=0;j<8;j++){ const u=fin?0.5:((t*0.9+j/8)%1); c.fillStyle='rgba(66,165,245,0.8)'; c.beginPath(); c.arc(756-u*90,380+u*50+((j*7)%12),3,0,7); c.fill(); } }
  else if(ex.id==='cisplatin'){ c.fillStyle='#90a4ae'; c.fillRect(870,350,6,150); c.fillRect(840,350,40,5); c.fillStyle='rgba(255,245,157,0.85)'; rr(c,826,360,40,60,8); c.fill();
      c.strokeStyle='#b0bec5'; c.lineWidth=2; c.beginPath(); c.moveTo(846,420); c.quadraticCurveTo(820,470,700,470); c.stroke(); c.fillStyle='#ffe082'; c.beginPath(); c.arc(846,432+((fin?0:t*20)%30),3,0,7); c.fill();
      c.fillStyle='#eceff1'; rr(c,620,450,150,30,10); c.fill(); c.fillStyle='#ffccbc'; c.beginPath(); c.arc(640,440,14,0,7); c.fill(); }
  else { c.fillStyle='#455a64'; rr(c,610,400,300,60,8); c.fill(); c.fillStyle='rgba(255,241,118,0.25)'; c.fillRect(618,406,284,48);
    for(let j=0;j<5;j++){ const x=630+j*56; c.fillStyle='#212121'; c.fillRect(x,372,44,34); c.fillStyle=fin?'#9e9e9e':'rgba(200,200,200,'+(0.4+0.4*Math.sin(t*2+j))+')'; c.fillRect(x+6,378,32,22); } }
  label(c,tx('c.'+ex.id),vx,340,THEME.ink,13);
  label(c,tx('ex.'+ex.id).replace(/^\S+\s/,''),vx,500,THEME.muted,12);
},
problems(p,r,ex){
  const I=info(p.cx), d=I.d;
  const cur={from:true,q:tx('q1',{f:I.f,m:d.M}),steps:[tx('s1a',{lig:I.ligs,sum:ox(I.sum)}),`x + (${ox(I.sum)}) = ${ox(d.z)} → x = ${ox(I.o)}`,`CN = ${I.parts} = ${I.cn} → ${I.geo}`],
    ans:d.M+': '+ox(I.o)+' · CN = '+I.cn+' · '+I.geo};
  const [f2,M2,z2,L2]=pick(EXTRA); let s2=0, c2=0; L2.forEach(([l,n])=>{ s2+=LG[l].z*n; c2+=LG[l].d*n; });
  const q2={q:tx('q2',{f:f2,m:M2}),steps:[L2.map(([l,n])=>n+' × ('+ox(LG[l].z)+')').join(' + ')+' = '+ox(s2),`x + (${ox(s2)}) = ${ox(z2)} → x = ${ox(z2-s2)}`,`CN = ${L2.map(([l,n])=>n+' × '+LG[l].d).join(' + ')} = ${c2}`],
    ans:M2+': '+ox(z2-s2)+' · CN = '+c2};
  const l3=pick(['en','c2o4','nh3','h2o','cn']), L3=LG[l3], n3=L3.d===2?pick([2,3]):pick([2,4,6]), cn3=n3*L3.d, g3=cn3===2?'lin':cn3===4?'four':'oct';
  const q3={q:tx('q3',{n:n3,l:L3.f,d:L3.d}),steps:[`CN = ${n3} × ${L3.d} = ${cn3}`,tx('s3b',{cn:cn3,g:tx('geo.'+g3)})],ans:'CN = '+cn3+' · '+tx('geo.'+g3)};
  const [M4,o4,l4,n4]=pick([['Fe',3,'cn',6],['Fe',2,'cn',6],['Co',3,'nh3',6],['Ni',2,'cn',4],['Ag',1,'s2o3',2],['Co',2,'cl',4],['Cu',2,'cl',4],['Cr',3,'h2o',6]]), z4=o4+n4*LG[l4].z;
  const f4='['+M4+'('+LG[l4].b+')'+sub(n4)+']'+zs(z4);
  const q4={q:tx('q4',{m:M4,o:ox(o4),n:n4,l:LG[l4].f}),steps:[`${ox(o4)} + ${n4} × (${ox(LG[l4].z)}) = ${ox(z4)}`,f4],ans:f4+' ('+ox(z4)+')'};
  // IUPAC name
  const N5=pick(CXS.filter(([f5,v])=>!v.L.some(([l])=>l==='p')).map(([f5,v])=>[f5,v.M,v.z,v.L]).concat(EXTRA)), s5=N5[3].reduce((a,[l,n])=>a+LG[l].z*n,0), o5=N5[2]-s5;
  const q5={q:tx('q5',{f:N5[0]}),steps:[`x + (${ox(s5)}) = ${ox(N5[2])} → x = ${ox(o5)}`,tx(N5[2]<0?'s5a':'s5c'),tx('s5b')],ans:nameOf(N5[1],N5[2],o5,N5[3])};
  // Werner: CoCl₃·xNH₃ and silver nitrate
  const x6=pick([6,5,4]), m6=pick([0.1,0.2,0.5]), out6=x6-3, f6=x6===6?'[Co(NH₃)₆]Cl₃':x6===5?'[Co'+J+'Cl(NH₃)₅]Cl₂':'[Co'+J+'Cl₂(NH₃)₄]Cl';
  const q6={q:tx('q6',{x:x6,m:m6,n:fmt(m6*out6,2),co:'Co'+J+'Cl₃',ag:'Ag'+J+'NO₃',agcl:'Ag'+J+'Cl'}),steps:[tx('s6a',{n:out6,agcl:'Ag'+J+'Cl'}),tx('s6b',{x:x6,c:6-x6})],ans:f6+' · '+tx('a6',{n:out6})};
  // crystal field: unpaired electrons, magnetic moment, hybridisation
  const C7=pick([['[Co(NH₃)₆]³⁺','Co',3,'oct',1],['[CoF₆]³⁻','Co',3,'oct',0],['[Fe(CN)₆]³⁻','Fe',3,'oct',1],['[Fe(H₂O)₆]³⁺','Fe',3,'oct',0],['[Ni(CN)₄]²⁻','Ni',2,'sqp',1],['[Ni'+J+'Cl₄]²⁻','Ni',2,'tet',0],['[Cr(H₂O)₆]³⁺','Cr',3,'oct',0],['[Mn(CN)₆]³⁻','Mn',3,'oct',1]]);
  const d7=({Co:9,Fe:8,Ni:10,Cr:6,Mn:7})[C7[1]]-C7[2], fl7=fillD(d7,C7[3],!!C7[4]);
  const q7={q:tx('q7',{f:C7[0],m:C7[1],o:ox(C7[2]),fs:tx(C7[4]?'fs.1':'fs.0')}),steps:[`${C7[1]}${zs(C7[2])}: 3d${sup(d7)}`,cfgOf(fl7,C7[3])+' → n = '+fl7.un,'μ = √(n(n + 2)) = √'+(fl7.un*(fl7.un+2))+' = '+fmt(fl7.mu,2)+' BM'],ans:'n = '+fl7.un+' · μ = '+fmt(fl7.mu,2)+' BM · '+hybOf(C7[3],!!C7[4],d7)};
  // stereoisomers
  const C8=pick([['[Pt(NH₃)₂Cl₂]','ct',2],['[Co(NH₃)₄Cl₂]⁺','ct',2],['[Co(en)₃]³⁺','opt',2],['[Co'+J+'Cl₂(en)₂]⁺','both',3],['[Co(NH₃)₃(NO₂)₃]','fm',2]]);
  const q8={q:tx('q8',{f:C8[0]}),steps:[tx('s8.'+C8[1]),tx('s8n',{n:C8[2]})],ans:tx('a8.'+C8[1],{n:C8[2]})};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW; let hit=-1, best=0;
  CX.forEach((f,i)=>{ (KW['c'+i]||[]).forEach(w=>{ if(q.includes(w)&&w.length>best){ best=w.length; hit=i; } }); });
  const k=key(x.raw); KEYS.forEach((s,i)=>{ if(s.length>3&&k.includes(s)&&s.length+20>best){ best=s.length+20; hit=i; } });
  if(hit>=0) setP('cx',CX[hit],tx('p.cx')+': '+CX[hit]);
  const vw=x.has(q,KW.viso||[])?3:x.has(q,KW.vcft||[])?2:x.has(q,KW.vwer||[])?1:0; if(vw) setP('vw',VW[vw],tx('p.vw')+': '+tx('vw.'+vw));
  nums.forEach(n=>{ const a=x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''); if(/^\s?[+−-]/.test(a)||/^[)\]]/.test(a)||/^\s?(x|×)/.test(a)) n.kind='used'; }); },
tests:[
  ["en","haemoglobin as a coordination compound: Fe2+ in a ring of ligands, carrying O2","haem",{"cx":"[Fe(P)(N)(O₂)]"}],
  ["en","chlorophyll is a complex: Mg2+ held by 4 nitrogen donor atoms of one ligand","chl",{"cx":"[Mg(P)]"}],
  ["en","school lab: the deep blue tetraammine copper complex ion forms when ammonia solution is added to copper sulphate","lab",{"cx":"[Cu(NH₃)₄]²⁺"}],
  ["en","photographic fixer: the silver thiosulphate complex and its ligands","fixer",{"cx":"[Ag(S₂O₃)₂]³⁻"}],
  ["en","coordination compound [Co(NH3)6]3+ ligands in the school lab","lab",{"cx":"[Co(NH₃)₆]³⁺"}],
  ["es","compuesto de coordinación: la clorofila tiene Mg2+ unido a un ligando","chl",{"cx":"[Mg(P)]"}],
  ["es","fijador fotográfico: complejo de plata con tiosulfato y sus ligandos","fixer",{"cx":"[Ag(S₂O₃)₂]³⁻"}],
  ["hi","उपसहसंयोजन यौगिक: हीमोग्लोबिन में लोहा और लिगन्ड","haem",{"cx":"[Fe(P)(N)(O₂)]"}],
  ["te","సమన్వయ సమ్మేళనం: పత్రహరితంలో మెగ్నీషియం, లైగాండ్లు","chl",{"cx":"[Mg(P)]"}],
  ["ta","அணைவுச் சேர்மம்: ஆய்வகத்தில் அடர் நீல தாமிர அம்மோனியா அணைவு அயனி","lab",{"cx":"[Cu(NH₃)₄]²⁺"}],
  ["kn","ಸಮನ್ವಯ ಸಂಯುಕ್ತ: ಛಾಯಾಚಿತ್ರ ಫಿಕ್ಸರ್‌ನಲ್ಲಿ ಬೆಳ್ಳಿ ಮತ್ತು ಲಿಗ್ಯಾಂಡ್","fixer",{"cx":"[Ag(S₂O₃)₂]³⁻"}],
  ["en","Werner's theory: CoCl3.6NH3 gives 3 mol AgCl with silver nitrate, primary and secondary valence","werner",{"cx":"[Co(NH₃)₆]³⁺","vw":"[M(L)₆]X₃"}],
  ["en","Bordeaux mixture on the farm: why is blue vitriol blue? crystal field splitting of the copper complex","farm",{"cx":"[Cu(H₂O)₆]²⁺","vw":"Δₒ · t₂g / e_g"}],
  ["en","cisplatin anticancer drug: cis and trans isomers of the platinum complex","cisplatin",{"cx":"[Pt(NH₃)₂Cl₂]","vw":"MA₂B₂ · M(AA)₃"}],
  ["en","chelate complex ion [Co(en)3]3+ in the school lab: its two optical isomers","lab",{"cx":"[Co(en)₃]³⁺","vw":"MA₂B₂ · M(AA)₃"}],
  ["en","school lab: crystal field theory for the hexacyanoferrate complex ion, low spin, magnetic moment","lab",{"cx":"[Fe(CN)₆]⁴⁻","vw":"Δₒ · t₂g / e_g"}],
  ["es","teoría de Werner: valencia primaria y secundaria, prueba con nitrato de plata","werner",{"cx":"[Co(NH₃)₆]³⁺","vw":"[M(L)₆]X₃"}],
  ["es","caldo bordelés en el campo: campo cristalino del complejo de cobre","farm",{"cx":"[Cu(H₂O)₆]²⁺","vw":"Δₒ · t₂g / e_g"}],
  ["es","cisplatino, fármaco anticancerígeno: isómeros cis- y trans-","cisplatin",{"cx":"[Pt(NH₃)₂Cl₂]","vw":"MA₂B₂ · M(AA)₃"}],
  ["hi","वर्नर का सिद्धांत: प्राथमिक और द्वितीयक संयोजकता","werner",{"cx":"[Co(NH₃)₆]³⁺","vw":"[M(L)₆]X₃"}],
  ["hi","खेत में बोर्डो मिश्रण: नीला थोथा नीला क्यों, क्रिस्टल क्षेत्र विपाटन","farm",{"cx":"[Cu(H₂O)₆]²⁺","vw":"Δₒ · t₂g / e_g"}],
  ["hi","सिसप्लैटिन कैंसर रोधी दवा: समपक्ष और विपक्ष समावयव","cisplatin",{"cx":"[Pt(NH₃)₂Cl₂]","vw":"MA₂B₂ · M(AA)₃"}],
  ["te","వెర్నర్ సిద్ధాంతం: ప్రాథమిక, ద్వితీయ సంయోజకత","werner",{"cx":"[Co(NH₃)₆]³⁺","vw":"[M(L)₆]X₃"}],
  ["te","పొలంలో బోర్డో మిశ్రమం: మైల తుత్తం రంగు, స్ఫటిక క్షేత్ర విభజన","farm",{"cx":"[Cu(H₂O)₆]²⁺","vw":"Δₒ · t₂g / e_g"}],
  ["te","సిస్‌ప్లాటిన్ క్యాన్సర్ నిరోధక మందు: సిస్, ట్రాన్స్ సాదృశ్యాలు","cisplatin",{"cx":"[Pt(NH₃)₂Cl₂]","vw":"MA₂B₂ · M(AA)₃"}],
  ["ta","வெர்னர் கொள்கை: முதன்மை இணைதிறன், இரண்டாம் நிலை இணைதிறன்","werner",{"cx":"[Co(NH₃)₆]³⁺","vw":"[M(L)₆]X₃"}],
  ["ta","வயலில் போர்டோ கலவை: மயில் துத்தம் ஏன் நீலம், படிகப் புலப் பிளவு","farm",{"cx":"[Cu(H₂O)₆]²⁺","vw":"Δₒ · t₂g / e_g"}],
  ["ta","சிஸ்பிளாட்டின் புற்றுநோய் எதிர்ப்பு மருந்து: சிஸ், டிரான்ஸ் மாற்றியங்கள்","cisplatin",{"cx":"[Pt(NH₃)₂Cl₂]","vw":"MA₂B₂ · M(AA)₃"}],
  ["kn","ವರ್ನರ್ ಸಿದ್ಧಾಂತ: ಪ್ರಾಥಮಿಕ ಮತ್ತು ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ","werner",{"cx":"[Co(NH₃)₆]³⁺","vw":"[M(L)₆]X₃"}],
  ["kn","ಹೊಲದಲ್ಲಿ ಬೋರ್ಡೋ ಮಿಶ್ರಣ: ಮೈಲುತುತ್ತದ ಬಣ್ಣ, ಸ್ಫಟಿಕ ಕ್ಷೇತ್ರ ವಿಭಜನೆ","farm",{"cx":"[Cu(H₂O)₆]²⁺","vw":"Δₒ · t₂g / e_g"}],
  ["kn","ಸಿಸ್‌ಪ್ಲಾಟಿನ್ ಕ್ಯಾನ್ಸರ್ ನಿರೋಧಕ ಔಷಧ: ಸಿಸ್ ಮತ್ತು ಟ್ರಾನ್ಸ್ ಸಮಾಂಗಿಗಳು","cisplatin",{"cx":"[Pt(NH₃)₂Cl₂]","vw":"MA₂B₂ · M(AA)₃"}]
],
i18n:{
 en:{
  "sw.st_haem":"Haemoglobin in your blood carries oxygen on an iron ion.","sw.st_chl":"Chlorophyll, the green of leaves, holds a magnesium ion.","sw.st_lab":"In a school lab, ammonia turns pale blue copper solution deep blue.","sw.st_fixer":"Old photo \"fixer\" washed unused silver out of the film.","sw.st_werner":"Alfred Werner explained compounds of cobalt and ammonia.","sw.st_farm":"Blue copper spray protects grapes from fungus.","sw.st_cisplatin":"Cisplatin is a hospital cancer medicine.","sw.board":"The board shows {f}: the metal ion {M} in the middle, with {ligs} around it.","sw.boardP":"The board shows {f}: the metal ion {M} in the middle, with {ligs} around it (P²⁻ is a flat ring that grips with 4 hands).","sw.idea":"In a <b>complex</b>, molecules or ions called <b>ligands</b> crowd around a metal ion, and each lends it a pair of electrons, like hands holding a ball.","sw.werner":"Werner's idea: ligands inside the square brackets are held tight. Ions outside the brackets float free in water.","sw.saltPos1":"In the salt {s}, {z} Cl⁻ ion sits outside. Silver nitrate turns exactly those {z} into white solid AgCl; the ones inside stay put.","sw.saltPosN":"In the salt {s}, {z} Cl⁻ ions sit outside. Silver nitrate turns exactly those {z} into white solid AgCl; the ones inside stay put.","sw.saltNeg1":"The complex is negative, so {z} K⁺ ion sits outside the brackets in {s}. The ligands inside never come loose.","sw.saltNegN":"The complex is negative, so {z} K⁺ ions sit outside the brackets in {s}. The ligands inside never come loose.","sw.saltZero":"The complex has no charge, so no ions sit outside: it gives no white solid with silver nitrate.","sw.noD":"{M} has no d electrons, so the ligands cannot split anything: no colour from the metal. The green comes from the big ring.","sw.splitStrong":"The ligands split the metal's 5 d \"rooms\" (orbitals) into a lower and a higher set. These ligands are strong: a big gap, so electrons pair up low.","sw.splitWeak":"The ligands split the metal's 5 d \"rooms\" (orbitals) into a lower and a higher set. These ligands are weak: a small gap, so electrons spread out.","sw.e1P":"{M} here has {dn} d electron: {un} unpaired, so it is <b>pulled</b> by a magnet.","sw.e1U":"{M} here has {dn} d electron: {un} unpaired, so it is <b>not pulled</b> by a magnet.","sw.eNP":"{M} here has {dn} d electrons: {un} unpaired, so it is <b>pulled</b> by a magnet.","sw.eNU":"{M} here has {dn} d electrons: {un} unpaired, so it is <b>not pulled</b> by a magnet.","sw.clear":"No electron can jump across the gap, so it is colourless.","sw.jump":"An electron jumping the gap soaks up some light; we see the rest: <b>{col}</b>.","sw.isoCt":"Two NH₃ and two Cl⁻ can sit <b>side by side</b> (cis) or <b>opposite</b> (trans). Same parts, different shape: only cis works as the cancer medicine.","sw.isoOpt":"Three en rings make a propeller. Its <b>mirror image</b> cannot be laid on top of it, like left and right hands: two different forms.","sw.isoNat":"This is a natural ring complex; its isomers are not covered here.","sw.isoNone":"All its ligands are alike, so every arrangement is the same: <b>no isomers</b>.","sw.charge":"Charge check: metal (x) + ligands = whole complex: x + {sum} = {z}, so the metal's charge is <b>{o}</b>.","sw.donors":"Count the donor \"hands\": {parts} = <b>{cn}</b>, so the shape is {geo}. It looks {col}.","sw.haemCO":"Carbon monoxide grabs this iron even harder than oxygen does, which is why CO gas is so dangerous.","sw.safeLab":"Safety: school lab only, with a teacher and goggles. Never mix chemicals at home.","sw.safeFarm":"Safety: farm sprays are handled by trained adults with gloves.","sw.tryIso":"Try it: pick a complex with all-alike ligands and see the isomers disappear.","sw.tryPick":"Try it: pick [Pt(NH₃)₂Cl₂] or [Co(en)₃]³⁺ to see isomers.","sw.tryOther":"Try it: pick another complex and watch the shape and numbers change.",
  "name":"Coordination Compounds",
  "fsub":"x = oxidation state of the metal, q<sub>L</sub> = charge of each ligand, Q = charge of the complex, n × d = ligands × donor atoms each; a central metal ion with ligands, each giving a lone pair (coordinate bond); CN = coordination number; P²⁻ = flat porphyrin ring with 4 N donors; en = ethane-1,2-diamine (2 donors)",
  "idea":"In a complex, ligands (molecules or ions with a lone pair) crowd around a central metal ion and each donor atom gives it a pair of electrons. Count the donor atoms to get the coordination number (2, 4 or 6), which sets the shape. The metal's oxidation state is the charge of the complex minus the ligands' charges.",
  "p.cx":"complex",
  "ex.haem":"🩸 Haemoglobin (general)","ex.chl":"🌿 Chlorophyll","ex.lab":"🧪 Deep blue copper–ammonia (lab)","ex.fixer":"🎞️ Photographic fixer (general)",
  "v.cx":"complex","v.m":"central metal","v.lig":"ligands","v.sum":"ligand charges","v.z":"charge of the complex","v.geo":"shape","v.d":"metal d-electrons","v.s":"not a d-block metal","v.col":"colour",
  "t1":"{f}: {m} sits in the middle and the ligands ({lig}) each give a lone pair to it through coordinate bonds.",
  "t2":"Oxidation state: x + ({sum}) = {z}, so x = {o}. Donor atoms: CN = {cn}, so the shape is {g}.",
  "t3":"Ask: why can one en molecule hold the metal with two 'hands' but NH₃ with only one? Count the donor atoms: bidentate and monodentate ligands.",
  "t4.haem":"In haemoglobin, Fe²⁺ sits in a flat porphyrin ring (4 N), is held from below by an N of the protein and binds O₂ above: CN 6. CO binds Fe²⁺ more strongly than O₂, which is why carbon monoxide is so dangerous. General science only.",
  "t4.chl":"Chlorophyll holds Mg²⁺ in a similar flat ring with 4 N donors. It absorbs red and blue light and reflects green: the first step of photosynthesis.",
  "t4.lab":"In the school lab, adding ammonia solution to pale blue copper sulphate first gives a precipitate, then the deep blue [Cu(NH₃)₄]²⁺ solution. School lab only, with a teacher: never mix chemicals at home.",
  "t4.fixer":"In film photography, the fixer ('hypo', sodium thiosulphate) dissolved the unused silver bromide as the colourless [Ag(S₂O₃)₂]³⁻ complex, so the picture no longer changed in light.",
  "c.cn":"CN = {cn} · {g}","c.metal":"metal","c.lig":"ligands",
  "c.haem":"Fe²⁺ in haem carries O₂","c.chl":"Mg²⁺ in chlorophyll","c.lab":"pale blue → deep blue","c.fixer":"silver washed out as a complex",
  "geo.lin":"linear","geo.tet":"tetrahedral","geo.sqp":"square planar","geo.oct":"octahedral","geo.four":"tetrahedral or square planar",
  "col.paleblue":"pale blue","col.deepblue":"deep blue","col.none":"colourless","col.paleyellow":"pale yellow","col.orange":"orange-yellow","col.red":"red","col.green":"green",
  "q1":"On the board: {f}. Find the oxidation state of {m}, the coordination number and the shape.",
  "s1a":"ligands: {lig}; their charges add up to {sum}",
  "q2":"Find the oxidation state of {m} and the coordination number in {f}.",
  "q3":"A metal ion holds {n} {l} ligands, and each {l} bonds through {d} donor atom(s). What is the coordination number and the likely shape?",
  "s3b":"CN {cn} → {g}",
  "q4":"A {m} ion in the {o} state holds {n} {l} ligands. Write the formula of the complex with its overall charge.",
  "p.vw":"view",
  "vw.1":"Werner's theory",
  "vw.2":"crystal field",
  "vw.3":"isomers",
  "ex.werner":"🧪 Werner's cobalt ammines (lab demo)",
  "ex.farm":"🌾 Blue copper spray on the farm",
  "ex.cisplatin":"💊 Cisplatin, a cancer medicine (general)",
  "t4.werner":"Alfred Werner (Nobel Prize 1913) explained why Co⁠Cl₃·6NH₃ gives all 3 Cl⁻ as Ag⁠Cl with silver nitrate but Co⁠Cl₃·4NH₃ gives only 1. Teacher demo in the lab only, with goggles: never mix chemicals at home.",
  "t4.farm":"Bordeaux mixture (copper sulphate with lime) is sprayed on grapes and potatoes against fungus. Its blue colour comes from Cu²⁺ (d⁹): a d electron jumps from t₂g to e_g by absorbing orange-red light, and we see blue. Farm sprays are handled by trained adults with gloves.",
  "t4.cisplatin":"Cisplatin, cis-[Pt(NH₃)₂Cl₂], is a hospital cancer medicine that binds to the DNA of cancer cells. The trans isomer does not work: the shape matters. General science only.",
  "c.werner":"Ag⁠Cl settles out",
  "c.farm":"Cu²⁺ spray is blue",
  "c.cisplatin":"cis isomer in a drip",
  "v.name":"IUPAC name",
  "v.salt":"compound (Werner)",
  "v.pv":"primary valence",
  "v.sv":"secondary",
  "v.cfg":"d electrons in the field",
  "v.un":"unpaired electrons",
  "v.hyb":"hybridisation (valence bond)",
  "v.iso":"stereoisomers",
  "iso.none":"none (all ligands alike)",
  "iso.ct":"geometrical: cis and trans",
  "iso.opt":"optical: d and l (mirror images)",
  "iso.nat":"natural ring complex (not covered here)",
  "t5":"IUPAC name of {f}: {n}. Ligands first, in alphabetical order (di-, tri-, tetra-, hexa-; bis-, tris- before names in brackets), then the metal and its oxidation state in Roman numerals; an anionic complex ends in -ate (ferrate, argentate, cuprate).",
  "t5n":"{f} is a natural complex with a large ring ligand, so it keeps a common name. Practise the IUPAC rules on [Co(NH₃)₆]³⁺: hexaamminecobalt(III).",
  "t6w":"Werner: {m} shows primary valence {o} (ionisable: the {z} Cl⁻ outside the bracket in {s}) and secondary valence {cn} (the ligands inside the bracket, fixed in space). With silver nitrate only the Cl⁻ outside give white Ag⁠Cl: {z} mol per mol.",
  "t6wa":"Werner: {m} shows primary valence {o} and secondary valence {cn}. This complex is an anion, so {z} K⁺ ions sit outside the bracket in {s}; the ligands inside do not ionise.",
  "t6wn":"Werner: {m} shows primary valence {o} and secondary valence {cn}. The complex is neutral: no ions outside the bracket ({s}), so it hardly conducts and gives no precipitate with silver nitrate.",
  "t7w":"Werner's postulates: the secondary valence equals the coordination number and points in fixed directions (octahedral, square planar, tetrahedral); the primary valence is satisfied by ions outside the coordination sphere. Silver nitrate tests and conductivity of Co⁠Cl₃·6NH₃, ·5NH₃ and ·4NH₃ (3, 2 and 1 free Cl⁻) proved it.",
  "t6c":"Crystal field: a d{d} ion with {fs} ligands in a {g} field → {cfg}. Unpaired electrons n = {n}, μ = √(n(n + 2)) = {mu} BM, so it is {pm}. Valence bond picture: {h} hybridisation.",
  "t6cn":"{m} has no d electrons, so there is no crystal field splitting and no d–d colour; the green of chlorophyll comes from its large ring.",
  "t7c":"Spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. Strong-field ligands give a large Δₒ, so electrons pair in t₂g (low spin); weak-field ligands give a small Δₒ (high spin). CF⁠SE = (−0.4 × t₂g electrons + 0.6 × e_g electrons) Δₒ. A d–d jump absorbs one colour and we see the rest: here {col}.",
  "t6i.none":"{f}: all its ligands are alike, so every arrangement is the same: no geometrical or optical isomers. Isomers need different ligands (MA₄B₂, MA₂B₂) or chelate rings (M(AA)₃).",
  "t6i.ct":"{f} is square planar MA₂B₂: the two Cl can be side by side (cis, 90°) or opposite (trans, 180°). These geometrical isomers behave differently: cis is the anticancer drug cisplatin, trans is not.",
  "t6i.opt":"{f} has three en rings like a propeller. Its mirror image cannot be laid on top of it, so it has two optical isomers (d and l) that turn plane-polarised light in opposite directions.",
  "t6i.nat":"{f} is held by a big flat ring; its isomers are not studied at this level.",
  "t7i":"Structural isomers have different bonds: ionisation ([Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄), linkage (–NO₂ or –O⁠NO), hydrate (Cr⁠Cl₃·6H₂O: violet and green forms) and coordination ([Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]). Stereoisomers have the same bonds in a different arrangement: geometrical and optical.",
  "fs.1":"strong-field",
  "fs.0":"weak-field",
  "pm.1":"paramagnetic",
  "pm.0":"diamagnetic",
  "c.sv":"secondary valence = CN = {cn}",
  "c.noion":"no ions outside",
  "c.pv":"primary valence {o}",
  "c.agcl":"{n} Ag⁠Cl ↓ per formula unit",
  "c.nod":"{m}: no d electrons",
  "c.free":"free ion",
  "c.big":"strong field: large Δₒ",
  "c.small":"weak field: small Δ",
  "c.hyb":"valence bond: {h}",
  "c.spec":"spectrochemical series: weak → strong",
  "c.mirror":"complex  |  mirror image",
  "ci.none":"same as its mirror image",
  "ci.ct":"cis and trans possible",
  "ci.opt":"mirror images differ: optical",
  "ci.nat":"natural ring complex",
  "c.cis":"cis",
  "c.trans":"trans",
  "nm.nat":"(natural complex: common name only)",
  "q5":"Write the IUPAC name of {f}.",
  "s5a":"The complex is an anion, so the metal name ends in -ate.",
  "s5c":"The complex is a cation or neutral, so the metal keeps its usual name.",
  "s5b":"Ligands in alphabetical order with di-, tri-, tetra-, hexa-, then the metal, then its oxidation state in Roman numerals.",
  "q6":"In a teacher's lab demo, {m} mol of {co}·{x}NH₃ is treated with excess {ag} and gives {n} mol of {agcl}. Write its Werner formula.",
  "s6a":"{n} Cl⁻ per formula unit are outside the bracket (primary valence): they give {agcl}",
  "s6b":"CN = 6: {x} NH₃ and {c} Cl inside the bracket (secondary valence)",
  "a6":"{n} ionisable Cl⁻",
  "q7":"{f}: {m} is in the {o} state and the ligands are {fs}. How many unpaired electrons, what magnetic moment and which hybridisation?",
  "q8":"How many stereoisomers does {f} have, and of which kind?",
  "s8.ct":"MA₄B₂ or MA₂B₂: the two B can be cis (90°) or trans (180°)",
  "s8.opt":"M(AA)₃: three chelate rings; the mirror image does not fit on top → d and l",
  "s8.both":"M(AA)₂B₂: trans has a mirror plane; cis is chiral → cis-d, cis-l and trans",
  "s8.fm":"MA₃B₃: fac (three alike on one face) and mer (three alike around the middle)",
  "s8n":"total = {n}",
  "a8.ct":"{n}: cis and trans",
  "a8.opt":"{n}: d and l (optical)",
  "a8.both":"{n}: cis-d, cis-l and trans",
  "a8.fm":"{n}: fac and mer",
  "pre.2":"di",
  "pre.3":"tri",
  "pre.4":"tetra",
  "pre.5":"penta",
  "pre.6":"hexa",
  "bis.2":"bis",
  "bis.3":"tris",
  "lg.nh3":"ammine",
  "lg.h2o":"aqua",
  "lg.co":"carbonyl",
  "lg.cl":"chlorido",
  "lg.cn":"cyanido",
  "lg.en":"ethane-1,2-diamine",
  "lg.c2o4":"oxalato",
  "lg.s2o3":"thiosulfato",
  "m.Cu":"copper",
  "m.Ag":"silver",
  "m.Fe":"iron",
  "m.Co":"cobalt",
  "m.Ni":"nickel",
  "m.Cr":"chromium",
  "m.Zn":"zinc",
  "m.Pt":"platinum",
  "ma.Cu":"cuprate",
  "ma.Ag":"argentate",
  "ma.Fe":"ferrate",
  "ma.Co":"cobaltate",
  "ma.Ni":"nickelate",
  "ma.Cr":"chromate",
  "ma.Zn":"zincate",
  "ma.Pt":"platinate",
  "rn.0":"0",
  "rn.1":"I",
  "rn.2":"II",
  "rn.3":"III",
  "rn.4":"IV"
 },
 es:{
  "sw.st_haem":"La hemoglobina de la sangre transporta oxígeno sobre un ion de hierro.","sw.st_chl":"La clorofila, el verde de las hojas, sujeta un ion de magnesio.","sw.st_lab":"En el laboratorio escolar, el amoníaco vuelve azul intenso la disolución de cobre azul pálido.","sw.st_fixer":"El antiguo \"fijador\" fotográfico quitaba de la película la plata que no se había usado.","sw.st_werner":"Alfred Werner explicó los compuestos de cobalto y amoníaco.","sw.st_farm":"Un pulverizado azul de cobre protege las uvas de los hongos.","sw.st_cisplatin":"El cisplatino es un medicamento de hospital contra el cáncer.","sw.board":"La pizarra muestra {f}: el ion metálico {M} en el centro, con {ligs} alrededor.","sw.boardP":"La pizarra muestra {f}: el ion metálico {M} en el centro, con {ligs} alrededor (P²⁻ es un anillo plano que agarra con 4 manos).","sw.idea":"En un <b>complejo</b>, moléculas o iones llamados <b>ligandos</b> rodean a un ion metálico, y cada uno le presta un par de electrones, como manos que sujetan una pelota.","sw.werner":"La idea de Werner: los ligandos dentro de los corchetes están bien sujetos. Los iones fuera de los corchetes quedan libres en el agua.","sw.saltPos1":"En la sal {s}, {z} ion Cl⁻ está fuera. El nitrato de plata convierte exactamente ese {z} en AgCl, un sólido blanco; los de dentro no se mueven.","sw.saltPosN":"En la sal {s}, {z} iones Cl⁻ están fuera. El nitrato de plata convierte exactamente esos {z} en AgCl, un sólido blanco; los de dentro no se mueven.","sw.saltNeg1":"El complejo es negativo, así que {z} ion K⁺ está fuera de los corchetes en {s}. Los ligandos de dentro nunca se sueltan.","sw.saltNegN":"El complejo es negativo, así que {z} iones K⁺ están fuera de los corchetes en {s}. Los ligandos de dentro nunca se sueltan.","sw.saltZero":"El complejo no tiene carga, así que no hay iones fuera: no da sólido blanco con nitrato de plata.","sw.noD":"{M} no tiene electrones d, así que los ligandos no pueden separar nada: el metal no da color. El verde viene del anillo grande.","sw.splitStrong":"Los ligandos separan las 5 \"habitaciones\" d del metal (orbitales) en un grupo bajo y otro alto. Estos ligandos son fuertes: una separación grande, así que los electrones se emparejan abajo.","sw.splitWeak":"Los ligandos separan las 5 \"habitaciones\" d del metal (orbitales) en un grupo bajo y otro alto. Estos ligandos son débiles: una separación pequeña, así que los electrones se reparten.","sw.e1P":"Aquí {M} tiene {dn} electrón d: {un} desapareado, así que un imán lo <b>atrae</b>.","sw.e1U":"Aquí {M} tiene {dn} electrón d: {un} desapareado, así que un imán <b>no lo atrae</b>.","sw.eNP":"Aquí {M} tiene {dn} electrones d: {un} desapareados, así que un imán lo <b>atrae</b>.","sw.eNU":"Aquí {M} tiene {dn} electrones d: {un} desapareados, así que un imán <b>no lo atrae</b>.","sw.clear":"Ningún electrón puede saltar la separación, así que es incoloro.","sw.jump":"Un electrón que salta la separación absorbe algo de luz; vemos el resto: <b>{col}</b>.","sw.isoCt":"Dos NH₃ y dos Cl⁻ pueden ponerse <b>uno al lado del otro</b> (cis) u <b>opuestos</b> (trans). Mismas piezas, distinta forma: solo el cis sirve como medicamento contra el cáncer.","sw.isoOpt":"Tres anillos en forman una hélice. Su <b>imagen en el espejo</b> no se puede superponer a ella, como la mano izquierda y la derecha: dos formas distintas.","sw.isoNat":"Es un complejo natural en anillo; sus isómeros no se ven aquí.","sw.isoNone":"Todos sus ligandos son iguales, así que todas las colocaciones son la misma: <b>no hay isómeros</b>.","sw.charge":"Comprobación de carga: metal (x) + ligandos = complejo entero: x + {sum} = {z}, así que la carga del metal es <b>{o}</b>.","sw.donors":"Cuenta las \"manos\" dadoras: {parts} = <b>{cn}</b>, así que la forma es {geo}. Se ve de color {col}.","sw.haemCO":"El monóxido de carbono se agarra a este hierro con más fuerza aún que el oxígeno; por eso el gas CO es tan peligroso.","sw.safeLab":"Seguridad: solo en el laboratorio escolar, con un docente y gafas. Nunca mezcles productos químicos en casa.","sw.safeFarm":"Seguridad: los pulverizados agrícolas los manejan adultos formados y con guantes.","sw.tryIso":"Pruébalo: elige un complejo con todos los ligandos iguales y mira cómo desaparecen los isómeros.","sw.tryPick":"Pruébalo: elige [Pt(NH₃)₂Cl₂] o [Co(en)₃]³⁺ para ver isómeros.","sw.tryOther":"Pruébalo: elige otro complejo y mira cómo cambian la forma y los números.",
  "name":"Compuestos de coordinación",
  "fsub":"x = estado de oxidación del metal, q<sub>L</sub> = carga de cada ligando, Q = carga del complejo, n × d = ligandos × átomos dadores de cada uno; un ion metálico central con ligandos, cada uno cede un par solitario (enlace coordinado); CN = número de coordinación; P²⁻ = anillo plano de porfirina con 4 N dadores; en = etano-1,2-diamina (2 dadores)",
  "idea":"En un complejo, los ligandos (moléculas o iones con un par solitario) rodean a un ion metálico central y cada átomo dador le cede un par de electrones. Cuenta los átomos dadores para obtener el número de coordinación (2, 4 o 6), que fija la forma. El estado de oxidación del metal es la carga del complejo menos las cargas de los ligandos.",
  "p.cx":"complejo",
  "ex.haem":"🩸 Hemoglobina (general)","ex.chl":"🌿 Clorofila","ex.lab":"🧪 Cobre–amoníaco azul intenso (laboratorio)","ex.fixer":"🎞️ Fijador fotográfico (general)",
  "v.cx":"complejo","v.m":"metal central","v.lig":"ligandos","v.sum":"cargas de los ligandos","v.z":"carga del complejo","v.geo":"forma","v.d":"electrones d del metal","v.s":"no es un metal del bloque d","v.col":"color",
  "t1":"{f}: el {m} está en el centro y cada ligando ({lig}) le cede un par solitario mediante enlaces coordinados.",
  "t2":"Estado de oxidación: x + ({sum}) = {z}, así que x = {o}. Átomos dadores: CN = {cn}, así que la forma es {g}.",
  "t3":"Pregunta: ¿por qué una molécula de en sujeta al metal con dos «manos» y el NH₃ con una sola? Cuenta los átomos dadores: ligandos bidentados y monodentados.",
  "t4.haem":"En la hemoglobina, el Fe²⁺ está en un anillo plano de porfirina (4 N), un N de la proteína lo sujeta por debajo y arriba se une el O₂: CN 6. El CO se une al Fe²⁺ con más fuerza que el O₂; por eso el monóxido de carbono es tan peligroso. Solo ciencia general.",
  "t4.chl":"La clorofila sujeta al Mg²⁺ en un anillo plano parecido, con 4 N dadores. Absorbe luz roja y azul y refleja la verde: el primer paso de la fotosíntesis.",
  "t4.lab":"En el laboratorio escolar, al añadir disolución de amoníaco al sulfato de cobre azul pálido primero se forma un precipitado y luego la disolución azul intenso de [Cu(NH₃)₄]²⁺. Solo en el laboratorio escolar, con un docente: nunca mezcles productos químicos en casa.",
  "t4.fixer":"En la fotografía con película, el fijador («hipo», tiosulfato de sodio) disolvía el bromuro de plata sin usar como el complejo incoloro [Ag(S₂O₃)₂]³⁻, y así la imagen ya no cambiaba con la luz.",
  "c.cn":"CN = {cn} · {g}","c.metal":"metal","c.lig":"ligandos",
  "c.haem":"el Fe²⁺ del hemo lleva O₂","c.chl":"Mg²⁺ en la clorofila","c.lab":"azul pálido → azul intenso","c.fixer":"la plata sale como complejo",
  "geo.lin":"lineal","geo.tet":"tetraédrica","geo.sqp":"plana cuadrada","geo.oct":"octaédrica","geo.four":"tetraédrica o plana cuadrada",
  "col.paleblue":"azul pálido","col.deepblue":"azul intenso","col.none":"incoloro","col.paleyellow":"amarillo pálido","col.orange":"amarillo anaranjado","col.red":"rojo","col.green":"verde",
  "q1":"En la pizarra: {f}. Halla el estado de oxidación del {m}, el número de coordinación y la forma.",
  "s1a":"ligandos: {lig}; sus cargas suman {sum}",
  "q2":"Halla el estado de oxidación del {m} y el número de coordinación en {f}.",
  "q3":"Un ion metálico sujeta {n} ligandos {l}, y cada {l} se une por {d} átomo(s) dador(es). ¿Cuál es el número de coordinación y la forma probable?",
  "s3b":"CN {cn} → {g}",
  "q4":"Un ion de {m} en estado {o} sujeta {n} ligandos {l}. Escribe la fórmula del complejo con su carga total.",
  "p.vw":"vista",
  "vw.1":"teoría de Werner",
  "vw.2":"campo cristalino",
  "vw.3":"isómeros",
  "ex.werner":"🧪 Aminas de cobalto de Werner (demostración)",
  "ex.farm":"🌾 Rociado azul de cobre en el campo",
  "ex.cisplatin":"💊 Cisplatino, un medicamento contra el cáncer (general)",
  "t4.werner":"Alfred Werner (Premio Nobel 1913) explicó por qué Co⁠Cl₃·6NH₃ da los 3 Cl⁻ como Ag⁠Cl con nitrato de plata y Co⁠Cl₃·4NH₃ solo 1. Solo como demostración del docente en el laboratorio, con gafas: nunca mezcles productos químicos en casa.",
  "t4.farm":"El caldo bordelés (sulfato de cobre con cal) se rocía sobre uvas y papas contra los hongos. Su color azul viene del Cu²⁺ (d⁹): un electrón d salta de t₂g a e_g al absorber luz rojo-anaranjada, y vemos azul. Los productos agrícolas los manejan adultos formados, con guantes.",
  "t4.cisplatin":"El cisplatino, cis-[Pt(NH₃)₂Cl₂], es un medicamento hospitalario contra el cáncer que se une al ADN de las células cancerosas. El isómero trans no funciona: la forma importa. Solo ciencia general.",
  "c.werner":"precipita Ag⁠Cl",
  "c.farm":"el rociado de Cu²⁺ es azul",
  "c.cisplatin":"isómero cis en un gotero",
  "v.name":"nombre IUPAC",
  "v.salt":"compuesto (Werner)",
  "v.pv":"valencia primaria",
  "v.sv":"secundaria",
  "v.cfg":"electrones d en el campo",
  "v.un":"electrones desapareados",
  "v.hyb":"hibridación (enlace de valencia)",
  "v.iso":"estereoisómeros",
  "iso.none":"ninguno (ligandos iguales)",
  "iso.ct":"geométricos: cis y trans",
  "iso.opt":"ópticos: d y l (imágenes especulares)",
  "iso.nat":"complejo natural de anillo (no se trata aquí)",
  "t5":"Nombre IUPAC de {f}: {n}. Primero los ligandos en orden alfabético (di-, tri-, tetra-, hexa-; bis-, tris- delante de nombres entre paréntesis), luego el metal y su estado de oxidación en números romanos; un complejo aniónico termina en -ato (ferrato, argentato, cuprato).",
  "t5n":"{f} es un complejo natural con un gran ligando en anillo, así que conserva un nombre común. Practica las reglas IUPAC con [Co(NH₃)₆]³⁺: hexaammincobalto(III).",
  "t6w":"Werner: el {m} muestra valencia primaria {o} (ionizable: los {z} Cl⁻ fuera del corchete en {s}) y valencia secundaria {cn} (los ligandos dentro del corchete, fijos en el espacio). Con nitrato de plata solo los Cl⁻ de fuera dan Ag⁠Cl blanco: {z} mol por mol.",
  "t6wa":"Werner: el {m} muestra valencia primaria {o} y valencia secundaria {cn}. Este complejo es un anión, así que {z} iones K⁺ quedan fuera del corchete en {s}; los ligandos de dentro no se ionizan.",
  "t6wn":"Werner: el {m} muestra valencia primaria {o} y valencia secundaria {cn}. El complejo es neutro: no hay iones fuera del corchete ({s}), así que casi no conduce y no precipita con nitrato de plata.",
  "t7w":"Postulados de Werner: la valencia secundaria es igual al número de coordinación y apunta en direcciones fijas (octaédrica, plana cuadrada, tetraédrica); la valencia primaria la satisfacen iones fuera de la esfera de coordinación. Lo probaron las pruebas con nitrato de plata y la conductividad de Co⁠Cl₃·6NH₃, ·5NH₃ y ·4NH₃ (3, 2 y 1 Cl⁻ libres).",
  "t6c":"Campo cristalino: un ion d{d} con ligandos de {fs} en un campo {g} → {cfg}. Electrones desapareados n = {n}, μ = √(n(n + 2)) = {mu} BM, así que es {pm}. Teoría del enlace de valencia: hibridación {h}.",
  "t6cn":"El {m} no tiene electrones d: no hay desdoblamiento del campo cristalino ni color d–d; el verde de la clorofila viene de su gran anillo.",
  "t7c":"Serie espectroquímica: I⁻ < Br⁻ < Cl⁻ < F⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. Los ligandos de campo fuerte dan un Δₒ grande y los electrones se aparean en t₂g (bajo espín); los de campo débil dan un Δₒ pequeño (alto espín). CF⁠SE = (−0.4 × electrones t₂g + 0.6 × electrones e_g) Δₒ. Un salto d–d absorbe un color y vemos el resto: aquí {col}.",
  "t6i.none":"{f}: todos sus ligandos son iguales, así que cualquier disposición es la misma: no hay isómeros geométricos ni ópticos. Hacen falta ligandos distintos (MA₄B₂, MA₂B₂) o anillos quelato (M(AA)₃).",
  "t6i.ct":"{f} es plano cuadrado MA₂B₂: los dos Cl pueden estar juntos (cis, 90°) u opuestos (trans, 180°). Estos isómeros geométricos se comportan distinto: el cis es el fármaco anticancerígeno cisplatino; el trans no.",
  "t6i.opt":"{f} tiene tres anillos de en como una hélice. Su imagen especular no se superpone con él, así que tiene dos isómeros ópticos (d y l) que giran la luz polarizada en sentidos opuestos.",
  "t6i.nat":"{f} está sujeto por un gran anillo plano; sus isómeros no se estudian en este nivel.",
  "t7i":"Los isómeros estructurales tienen enlaces distintos: de ionización ([Co(NH₃)₅(SO₄)]Br y [Co(NH₃)₅Br]SO₄), de enlace (–NO₂ o –O⁠NO), de hidratación (Cr⁠Cl₃·6H₂O: formas violeta y verde) y de coordinación ([Co(NH₃)₆][Cr(CN)₆] y [Cr(NH₃)₆][Co(CN)₆]). Los estereoisómeros tienen los mismos enlaces con otra disposición: geométricos y ópticos.",
  "fs.1":"campo fuerte",
  "fs.0":"campo débil",
  "pm.1":"paramagnético",
  "pm.0":"diamagnético",
  "c.sv":"valencia secundaria = CN = {cn}",
  "c.noion":"sin iones fuera",
  "c.pv":"valencia primaria {o}",
  "c.agcl":"{n} Ag⁠Cl ↓ por fórmula",
  "c.nod":"{m}: sin electrones d",
  "c.free":"ion libre",
  "c.big":"campo fuerte: Δₒ grande",
  "c.small":"campo débil: Δ pequeño",
  "c.hyb":"enlace de valencia: {h}",
  "c.spec":"serie espectroquímica: débil → fuerte",
  "c.mirror":"complejo  |  imagen especular",
  "ci.none":"igual a su imagen especular",
  "ci.ct":"posibles cis y trans",
  "ci.opt":"imágenes distintas: óptico",
  "ci.nat":"complejo natural de anillo",
  "c.cis":"cis",
  "c.trans":"trans",
  "nm.nat":"(complejo natural: solo nombre común)",
  "q5":"Escribe el nombre IUPAC de {f}.",
  "s5a":"El complejo es un anión, así que el nombre del metal termina en -ato.",
  "s5c":"El complejo es un catión o neutro, así que el metal conserva su nombre.",
  "s5b":"Ligandos en orden alfabético con di-, tri-, tetra-, hexa-, luego el metal y su estado de oxidación en números romanos.",
  "q6":"En una demostración del docente, {m} mol de {co}·{x}NH₃ se tratan con exceso de {ag} y dan {n} mol de {agcl}. Escribe su fórmula de Werner.",
  "s6a":"{n} Cl⁻ por fórmula están fuera del corchete (valencia primaria): dan {agcl}",
  "s6b":"CN = 6: {x} NH₃ y {c} Cl dentro del corchete (valencia secundaria)",
  "a6":"{n} Cl⁻ ionizables",
  "q7":"{f}: el {m} está en estado {o} y los ligandos son de {fs}. ¿Cuántos electrones desapareados, qué momento magnético y qué hibridación?",
  "q8":"¿Cuántos estereoisómeros tiene {f} y de qué tipo?",
  "s8.ct":"MA₄B₂ o MA₂B₂: los dos B pueden estar en cis (90°) o en trans (180°)",
  "s8.opt":"M(AA)₃: tres anillos quelato; la imagen especular no se superpone → d y l",
  "s8.both":"M(AA)₂B₂: el trans tiene un plano de simetría; el cis es quiral → cis-d, cis-l y trans",
  "s8.fm":"MA₃B₃: fac (tres iguales en una cara) y mer (tres iguales alrededor del centro)",
  "s8n":"total = {n}",
  "a8.ct":"{n}: cis y trans",
  "a8.opt":"{n}: d y l (ópticos)",
  "a8.both":"{n}: cis-d, cis-l y trans",
  "a8.fm":"{n}: fac y mer",
  "pre.2":"di",
  "pre.3":"tri",
  "pre.4":"tetra",
  "pre.5":"penta",
  "pre.6":"hexa",
  "bis.2":"bis",
  "bis.3":"tris",
  "lg.nh3":"ammin",
  "lg.h2o":"acua",
  "lg.co":"carbonil",
  "lg.cl":"clorido",
  "lg.cn":"cianido",
  "lg.en":"etano-1,2-diamina",
  "lg.c2o4":"oxalato",
  "lg.s2o3":"tiosulfato",
  "m.Cu":"cobre",
  "m.Ag":"plata",
  "m.Fe":"hierro",
  "m.Co":"cobalto",
  "m.Ni":"níquel",
  "m.Cr":"cromo",
  "m.Zn":"cinc",
  "m.Pt":"platino",
  "ma.Cu":"cuprato",
  "ma.Ag":"argentato",
  "ma.Fe":"ferrato",
  "ma.Co":"cobaltato",
  "ma.Ni":"niquelato",
  "ma.Cr":"cromato",
  "ma.Zn":"cincato",
  "ma.Pt":"platinato",
  "rn.0":"0",
  "rn.1":"I",
  "rn.2":"II",
  "rn.3":"III",
  "rn.4":"IV"
 },
 hi:{
  "sw.st_haem":"आपके रक्त का हीमोग्लोबिन एक लोहे के आयन पर ऑक्सीजन ढोता है।","sw.st_chl":"पत्तियों का हरा रंग, क्लोरोफ़िल, एक मैग्नीशियम आयन को थामे रहता है।","sw.st_lab":"स्कूल की प्रयोगशाला में अमोनिया हल्के नीले कॉपर विलयन को गहरा नीला कर देती है।","sw.st_fixer":"पुराने फ़ोटो \"फ़िक्सर\" फ़िल्म से बिना उपयोग हुई चाँदी धो देते थे।","sw.st_werner":"अल्फ्रेड वर्नर ने कोबाल्ट और अमोनिया के यौगिकों को समझाया।","sw.st_farm":"नीला कॉपर छिड़काव अंगूरों को फफूँद से बचाता है।","sw.st_cisplatin":"सिस्प्लैटिन अस्पताल में दी जाने वाली कैंसर की दवा है।","sw.board":"बोर्ड पर {f} है: बीच में धातु आयन {M}, और उसके चारों ओर लिगन्ड: {ligs}।","sw.boardP":"बोर्ड पर {f} है: बीच में धातु आयन {M}, और उसके चारों ओर लिगन्ड: {ligs} (P²⁻ एक चपटा छल्ला है जो 4 हाथों से पकड़ता है)।","sw.idea":"<b>संकुल</b> में <b>लिगन्ड</b> कहलाने वाले अणु या आयन एक धातु आयन के चारों ओर जमा होते हैं, और हर एक उसे इलेक्ट्रॉनों का एक जोड़ा देता है, जैसे गेंद को पकड़े हाथ।","sw.werner":"वर्नर का विचार: बड़े कोष्ठक के अंदर के लिगन्ड कसकर पकड़े रहते हैं। कोष्ठक के बाहर के आयन पानी में आज़ाद तैरते हैं।","sw.saltPos1":"लवण {s} में {z} Cl⁻ आयन बाहर है। सिल्वर नाइट्रेट ठीक उसी को सफ़ेद ठोस AgCl में बदलता है (गिनती: {z}); अंदर वाले अपनी जगह रहते हैं।","sw.saltPosN":"लवण {s} में {z} Cl⁻ आयन बाहर हैं। सिल्वर नाइट्रेट ठीक उन्हीं को सफ़ेद ठोस AgCl में बदलता है (गिनती: {z}); अंदर वाले अपनी जगह रहते हैं।","sw.saltNeg1":"संकुल ऋणात्मक है, इसलिए {s} में {z} K⁺ आयन कोष्ठक के बाहर है। अंदर के लिगन्ड कभी ढीले नहीं होते।","sw.saltNegN":"संकुल ऋणात्मक है, इसलिए {s} में {z} K⁺ आयन कोष्ठक के बाहर हैं। अंदर के लिगन्ड कभी ढीले नहीं होते।","sw.saltZero":"संकुल पर कोई आवेश नहीं है, इसलिए बाहर कोई आयन नहीं: सिल्वर नाइट्रेट से कोई सफ़ेद ठोस नहीं बनता।","sw.noD":"इस धातु ({M}) में कोई d इलेक्ट्रॉन नहीं है, इसलिए लिगन्ड कुछ नहीं बाँट सकते: धातु से कोई रंग नहीं। हरा रंग बड़े छल्ले से आता है।","sw.splitStrong":"लिगन्ड धातु के 5 d \"कमरों\" (कक्षकों) को एक निचले और एक ऊँचे समूह में बाँट देते हैं। ये लिगन्ड प्रबल हैं: बड़ा अंतर, इसलिए इलेक्ट्रॉन नीचे ही जोड़े बनाते हैं।","sw.splitWeak":"लिगन्ड धातु के 5 d \"कमरों\" (कक्षकों) को एक निचले और एक ऊँचे समूह में बाँट देते हैं। ये लिगन्ड दुर्बल हैं: छोटा अंतर, इसलिए इलेक्ट्रॉन फैल जाते हैं।","sw.e1P":"यहाँ धातु ({M}) में {dn} d इलेक्ट्रॉन है: {un} अयुग्मित, इसलिए चुंबक उसे <b>खींचता है</b>।","sw.e1U":"यहाँ धातु ({M}) में {dn} d इलेक्ट्रॉन है: {un} अयुग्मित, इसलिए चुंबक उसे <b>नहीं खींचता</b>।","sw.eNP":"यहाँ धातु ({M}) में {dn} d इलेक्ट्रॉन हैं: {un} अयुग्मित, इसलिए चुंबक उसे <b>खींचता है</b>।","sw.eNU":"यहाँ धातु ({M}) में {dn} d इलेक्ट्रॉन हैं: {un} अयुग्मित, इसलिए चुंबक उसे <b>नहीं खींचता</b>।","sw.clear":"कोई इलेक्ट्रॉन अंतर पार करके नहीं कूद सकता, इसलिए यह रंगहीन है।","sw.jump":"अंतर पार कूदता इलेक्ट्रॉन कुछ प्रकाश सोख लेता है; बाकी हमें दिखता है: <b>{col}</b>।","sw.isoCt":"दो NH₃ और दो Cl⁻ <b>पास-पास</b> (सिस) या <b>आमने-सामने</b> (ट्रांस) बैठ सकते हैं। वही हिस्से, अलग आकृति: केवल सिस रूप कैंसर की दवा का काम करता है।","sw.isoOpt":"तीन en छल्ले एक पंखे (प्रोपेलर) जैसा आकार बनाते हैं। इसका <b>दर्पण प्रतिबिंब</b> इस पर ठीक-ठीक नहीं बैठता, जैसे बायाँ और दायाँ हाथ: दो अलग रूप।","sw.isoNat":"यह एक प्राकृतिक छल्ला संकुल है; इसके समावयवी यहाँ शामिल नहीं हैं।","sw.isoNone":"इसके सारे लिगन्ड एक जैसे हैं, इसलिए हर व्यवस्था एक ही है: <b>कोई समावयवी नहीं</b>।","sw.charge":"आवेश की जाँच: धातु (x) + लिगन्ड = पूरा संकुल: x + {sum} = {z}, इसलिए धातु का आवेश <b>{o}</b> है।","sw.donors":"दाता \"हाथ\" गिनिए: {parts} = <b>{cn}</b>, इसलिए आकृति है: {geo}। इसका रंग: {col}।","sw.haemCO":"कार्बन मोनोऑक्साइड इस लोहे को ऑक्सीजन से भी ज़्यादा कसकर पकड़ती है, इसीलिए CO गैस इतनी ख़तरनाक है।","sw.safeLab":"सुरक्षा: केवल स्कूल प्रयोगशाला में, शिक्षक के साथ और चश्मा पहनकर। घर पर कभी रसायन न मिलाएँ।","sw.safeFarm":"सुरक्षा: खेती के छिड़काव प्रशिक्षित बड़े लोग दस्ताने पहनकर ही करते हैं।","sw.tryIso":"करके देखिए: सभी एक जैसे लिगन्ड वाला संकुल चुनिए और समावयवियों को गायब होते देखिए।","sw.tryPick":"करके देखिए: समावयवी देखने के लिए [Pt(NH₃)₂Cl₂] या [Co(en)₃]³⁺ चुनिए।","sw.tryOther":"करके देखिए: कोई और संकुल चुनिए और आकृति व संख्याओं को बदलते देखिए।",
  "name":"उपसहसंयोजन यौगिक",
  "fsub":"x = धातु की ऑक्सीकरण अवस्था, q<sub>L</sub> = हर लिगन्ड का आवेश, Q = संकुल का आवेश, n × d = लिगन्ड × हर एक के दाता परमाणु; एक केंद्रीय धातु आयन और लिगन्ड, हर लिगन्ड एक एकाकी युग्म देता है (उपसहसंयोजी आबंध); CN = उपसहसंयोजन संख्या; P²⁻ = 4 N दाता वाला चपटा पोर्फिरिन वलय; en = एथेन-1,2-डाइएमीन (2 दाता)",
  "idea":"संकुल में लिगन्ड (एकाकी इलेक्ट्रॉन युग्म वाले अणु या आयन) केंद्रीय धातु आयन को घेरते हैं, और हर दाता परमाणु उसे एक इलेक्ट्रॉन युग्म देता है। दाता परमाणु गिनने से उपसहसंयोजन संख्या (2, 4 या 6) मिलती है, जो आकृति तय करती है। धातु की ऑक्सीकरण अवस्था = संकुल का आवेश − लिगन्डों का आवेश।",
  "p.cx":"संकुल",
  "ex.haem":"🩸 हीमोग्लोबिन (सामान्य)","ex.chl":"🌿 पर्णहरित","ex.lab":"🧪 गहरा नीला ताँबा–अमोनिया (प्रयोगशाला)","ex.fixer":"🎞️ फोटो का स्थिरक (सामान्य)",
  "v.cx":"संकुल","v.m":"केंद्रीय धातु","v.lig":"लिगन्ड","v.sum":"लिगन्डों का आवेश","v.z":"संकुल का आवेश","v.geo":"आकृति","v.d":"धातु के d-इलेक्ट्रॉन","v.s":"d-खंड की धातु नहीं","v.col":"रंग",
  "t1":"{f}: {m} बीच में है और हर लिगन्ड ({lig}) उपसहसंयोजी आबंध से उसे एक एकाकी युग्म देता है।",
  "t2":"ऑक्सीकरण अवस्था: x + ({sum}) = {z}, इसलिए x = {o}। दाता परमाणु: CN = {cn}, इसलिए आकृति {g} है।",
  "t3":"पूछिए: en का एक अणु धातु को दो 'हाथों' से क्यों पकड़ता है और NH₃ केवल एक से? दाता परमाणु गिनिए: द्विदंती और एकदंती लिगन्ड।",
  "t4.haem":"हीमोग्लोबिन में Fe²⁺ एक चपटे पोर्फिरिन वलय (4 N) में बैठता है, नीचे से प्रोटीन का एक N उसे पकड़ता है और ऊपर O₂ जुड़ता है: CN 6। CO, O₂ से अधिक मज़बूती से Fe²⁺ से जुड़ता है, इसीलिए कार्बन मोनोऑक्साइड इतनी खतरनाक है। केवल सामान्य विज्ञान।",
  "t4.chl":"पर्णहरित Mg²⁺ को 4 N दाता वाले वैसे ही चपटे वलय में रखता है। यह लाल और नीला प्रकाश सोखता है और हरा लौटाता है: प्रकाश संश्लेषण का पहला चरण।",
  "t4.lab":"विद्यालय की प्रयोगशाला में हल्के नीले कॉपर सल्फेट में अमोनिया विलयन मिलाने पर पहले अवक्षेप बनता है, फिर गहरा नीला [Cu(NH₃)₄]²⁺ विलयन। केवल विद्यालय की प्रयोगशाला में, शिक्षक के साथ: घर पर कभी रसायन न मिलाएँ।",
  "t4.fixer":"फिल्म वाली फोटोग्राफी में स्थिरक (हाइपो, सोडियम थायोसल्फेट) बिना उपयोग का सिल्वर ब्रोमाइड रंगहीन [Ag(S₂O₃)₂]³⁻ संकुल बनाकर घोल देता था, जिससे चित्र प्रकाश में फिर नहीं बदलता था।",
  "c.cn":"CN = {cn} · {g}","c.metal":"धातु","c.lig":"लिगन्ड",
  "c.haem":"हीम का Fe²⁺ O₂ ले जाता है","c.chl":"पर्णहरित में Mg²⁺","c.lab":"हल्का नीला → गहरा नीला","c.fixer":"चाँदी संकुल बनकर धुलती है",
  "geo.lin":"रैखिक","geo.tet":"चतुष्फलकीय","geo.sqp":"वर्ग समतली","geo.oct":"अष्टफलकीय","geo.four":"चतुष्फलकीय या वर्ग समतली",
  "col.paleblue":"हल्का नीला","col.deepblue":"गहरा नीला","col.none":"रंगहीन","col.paleyellow":"हल्का पीला","col.orange":"नारंगी-पीला","col.red":"लाल","col.green":"हरा",
  "q1":"बोर्ड पर: {f}। {m} की ऑक्सीकरण अवस्था, उपसहसंयोजन संख्या और आकृति ज्ञात कीजिए।",
  "s1a":"लिगन्ड: {lig}; इनके आवेशों का योग {sum}",
  "q2":"{f} में {m} की ऑक्सीकरण अवस्था और उपसहसंयोजन संख्या ज्ञात कीजिए।",
  "q3":"एक धातु आयन {n} {l} लिगन्ड पकड़ता है, और हर {l} {d} दाता परमाणु से जुड़ता है। उपसहसंयोजन संख्या और संभावित आकृति क्या है?",
  "s3b":"CN {cn} → {g}",
  "q4":"{o} अवस्था वाला {m} आयन {n} {l} लिगन्ड पकड़ता है। संकुल का सूत्र उसके कुल आवेश के साथ लिखिए।",
  "p.vw":"दृश्य",
  "vw.1":"वर्नर का सिद्धांत",
  "vw.2":"क्रिस्टल क्षेत्र",
  "vw.3":"समावयव",
  "ex.werner":"🧪 वर्नर के कोबाल्ट ऐम्मीन (प्रदर्शन)",
  "ex.farm":"🌾 खेत में नीला कॉपर छिड़काव",
  "ex.cisplatin":"💊 सिसप्लैटिन, कैंसर की दवा (सामान्य)",
  "t4.werner":"अल्फ्रेड वर्नर (नोबेल पुरस्कार 1913) ने समझाया कि Co⁠Cl₃·6NH₃ सिल्वर नाइट्रेट से तीनों Cl⁻ को Ag⁠Cl के रूप में क्यों देता है, जबकि Co⁠Cl₃·4NH₃ केवल 1। केवल प्रयोगशाला में शिक्षक का प्रदर्शन, चश्मे के साथ: घर पर कभी रसायन न मिलाएँ।",
  "t4.farm":"बोर्डो मिश्रण (कॉपर सल्फेट और चूना) अंगूर और आलू पर फफूँद के विरुद्ध छिड़का जाता है। इसका नीला रंग Cu²⁺ (d⁹) से है: एक d इलेक्ट्रॉन नारंगी-लाल प्रकाश सोखकर t₂g से e_g में कूदता है, और हमें नीला दिखता है। खेत के रसायन प्रशिक्षित वयस्क दस्ताने पहनकर ही संभालते हैं।",
  "t4.cisplatin":"सिसप्लैटिन, समपक्ष-[Pt(NH₃)₂Cl₂], अस्पताल में दी जाने वाली कैंसर की दवा है जो कैंसर कोशिकाओं के डीएनए से जुड़ती है। विपक्ष समावयव काम नहीं करता: आकृति मायने रखती है। केवल सामान्य विज्ञान।",
  "c.werner":"Ag⁠Cl नीचे बैठता है",
  "c.farm":"Cu²⁺ छिड़काव नीला",
  "c.cisplatin":"ड्रिप में समपक्ष समावयव",
  "v.name":"आईयूपीएसी नाम",
  "v.salt":"यौगिक (वर्नर)",
  "v.pv":"प्राथमिक संयोजकता",
  "v.sv":"द्वितीयक",
  "v.cfg":"क्षेत्र में d-इलेक्ट्रॉन",
  "v.un":"अयुग्मित इलेक्ट्रॉन",
  "v.hyb":"संकरण (संयोजकता आबंध)",
  "v.iso":"त्रिविम समावयव",
  "iso.none":"कोई नहीं (सभी लिगन्ड समान)",
  "iso.ct":"ज्यामितीय: समपक्ष और विपक्ष",
  "iso.opt":"प्रकाशिक: d और l (दर्पण प्रतिबिंब)",
  "iso.nat":"प्राकृतिक वलय संकुल (यहाँ नहीं)",
  "t5":"{f} का आईयूपीएसी नाम: {n}। पहले लिगन्ड वर्णक्रम में (डाइ, ट्राइ, टेट्रा, हेक्सा; कोष्ठक वाले नामों से पहले बिस, ट्रिस), फिर धातु और रोमन अंकों में उसकी ऑक्सीकरण अवस्था; ऋणायनी संकुल का नाम -एट पर समाप्त होता है (फेरेट, अर्जेन्टेट, क्यूप्रेट)।",
  "t5n":"{f} बड़े वलय लिगन्ड वाला प्राकृतिक संकुल है, इसलिए इसका सामान्य नाम ही चलता है। आईयूपीएसी नियमों का अभ्यास [Co(NH₃)₆]³⁺ पर करें: हेक्साऐम्मीनकोबाल्ट(Ⅲ)।",
  "t6w":"वर्नर: {m} की प्राथमिक संयोजकता {o} है (आयननीय: {s} में कोष्ठक के बाहर के {z} Cl⁻) और द्वितीयक संयोजकता {cn} (कोष्ठक के अंदर के लिगन्ड, दिक्स्थान में स्थिर)। सिल्वर नाइट्रेट से केवल बाहर के Cl⁻ सफ़ेद Ag⁠Cl देते हैं: प्रति मोल {z} मोल।",
  "t6wa":"वर्नर: {m} की प्राथमिक संयोजकता {o} और द्वितीयक संयोजकता {cn} है। यह संकुल ऋणायन है, इसलिए {s} में {z} K⁺ आयन कोष्ठक के बाहर हैं; अंदर के लिगन्ड आयनित नहीं होते।",
  "t6wn":"वर्नर: {m} की प्राथमिक संयोजकता {o} और द्वितीयक संयोजकता {cn} है। संकुल उदासीन है: कोष्ठक के बाहर कोई आयन नहीं ({s}), इसलिए यह लगभग चालन नहीं करता और सिल्वर नाइट्रेट से अवक्षेप नहीं देता।",
  "t7w":"वर्नर के अभिगृहीत: द्वितीयक संयोजकता उपसहसंयोजन संख्या के बराबर होती है और निश्चित दिशाओं में होती है (अष्टफलकीय, वर्ग समतली, चतुष्फलकीय); प्राथमिक संयोजकता उपसहसंयोजन मंडल के बाहर के आयनों से पूरी होती है। Co⁠Cl₃·6NH₃, ·5NH₃ और ·4NH₃ (3, 2 और 1 मुक्त Cl⁻) के सिल्वर नाइट्रेट परीक्षण और चालकता ने इसे सिद्ध किया।",
  "t6c":"क्रिस्टल क्षेत्र: {fs} लिगन्डों के साथ d{d} आयन, {g} क्षेत्र में → {cfg}। अयुग्मित इलेक्ट्रॉन n = {n}, μ = √(n(n + 2)) = {mu} BM, इसलिए यह {pm} है। संयोजकता आबंध चित्र: {h} संकरण।",
  "t6cn":"{m} में d इलेक्ट्रॉन नहीं हैं, इसलिए न क्रिस्टल क्षेत्र विपाटन है न d–d रंग; पर्णहरित का हरा रंग उसके बड़े वलय से आता है।",
  "t7c":"स्पेक्ट्रमी रासायनिक श्रेणी: I⁻ < Br⁻ < Cl⁻ < F⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO। प्रबल क्षेत्र लिगन्ड बड़ा Δₒ देते हैं, इसलिए इलेक्ट्रॉन t₂g में युग्मित होते हैं (निम्न चक्रण); दुर्बल क्षेत्र लिगन्ड छोटा Δₒ देते हैं (उच्च चक्रण)। CF⁠SE = (−0.4 × t₂g इलेक्ट्रॉन + 0.6 × e_g इलेक्ट्रॉन) Δₒ। d–d संक्रमण एक रंग सोखता है और हमें बाकी दिखता है: यहाँ {col}।",
  "t6i.none":"{f}: इसके सभी लिगन्ड समान हैं, इसलिए हर व्यवस्था एक जैसी है: न ज्यामितीय न प्रकाशिक समावयव। समावयवों के लिए अलग लिगन्ड (MA₄B₂, MA₂B₂) या कीलेट वलय (M(AA)₃) चाहिए।",
  "t6i.ct":"{f} वर्ग समतली MA₂B₂ है: दो Cl पास-पास (समपक्ष, 90°) या आमने-सामने (विपक्ष, 180°) हो सकते हैं। ये ज्यामितीय समावयव अलग व्यवहार करते हैं: समपक्ष कैंसर रोधी दवा सिसप्लैटिन है, विपक्ष नहीं।",
  "t6i.opt":"{f} में पंखे की तरह तीन en वलय हैं। इसका दर्पण प्रतिबिंब इस पर ठीक नहीं बैठता, इसलिए इसके दो प्रकाशिक समावयव (d और l) हैं जो समतल ध्रुवित प्रकाश को उलटी दिशाओं में घुमाते हैं।",
  "t6i.nat":"{f} एक बड़े चपटे वलय से बँधा है; इसके समावयव इस स्तर पर नहीं पढ़े जाते।",
  "t7i":"संरचनात्मक समावयवों में आबंध अलग होते हैं: आयनन ([Co(NH₃)₅(SO₄)]Br और [Co(NH₃)₅Br]SO₄), बंधनी (–NO₂ या –O⁠NO), जलयोजन (Cr⁠Cl₃·6H₂O: बैंगनी और हरा रूप) और उपसहसंयोजन ([Co(NH₃)₆][Cr(CN)₆] और [Cr(NH₃)₆][Co(CN)₆])। त्रिविम समावयवों में आबंध वही पर दिक्स्थान में व्यवस्था अलग: ज्यामितीय और प्रकाशिक।",
  "fs.1":"प्रबल क्षेत्र",
  "fs.0":"दुर्बल क्षेत्र",
  "pm.1":"अनुचुंबकीय",
  "pm.0":"प्रतिचुंबकीय",
  "c.sv":"द्वितीयक संयोजकता = CN = {cn}",
  "c.noion":"बाहर कोई आयन नहीं",
  "c.pv":"प्राथमिक संयोजकता {o}",
  "c.agcl":"प्रति सूत्र इकाई {n} Ag⁠Cl ↓",
  "c.nod":"{m}: d इलेक्ट्रॉन नहीं",
  "c.free":"मुक्त आयन",
  "c.big":"प्रबल क्षेत्र: बड़ा Δₒ",
  "c.small":"दुर्बल क्षेत्र: छोटा Δ",
  "c.hyb":"संयोजकता आबंध: {h}",
  "c.spec":"स्पेक्ट्रमी रासायनिक श्रेणी: दुर्बल → प्रबल",
  "c.mirror":"संकुल  |  दर्पण प्रतिबिंब",
  "ci.none":"अपने प्रतिबिंब जैसा",
  "ci.ct":"समपक्ष और विपक्ष संभव",
  "ci.opt":"प्रतिबिंब अलग: प्रकाशिक",
  "ci.nat":"प्राकृतिक वलय संकुल",
  "c.cis":"समपक्ष",
  "c.trans":"विपक्ष",
  "nm.nat":"(प्राकृतिक संकुल: केवल सामान्य नाम)",
  "q5":"{f} का आईयूपीएसी नाम लिखिए।",
  "s5a":"संकुल ऋणायन है, इसलिए धातु का नाम -एट पर समाप्त होता है।",
  "s5c":"संकुल धनायन या उदासीन है, इसलिए धातु का सामान्य नाम रहता है।",
  "s5b":"लिगन्ड वर्णक्रम में डाइ, ट्राइ, टेट्रा, हेक्सा के साथ, फिर धातु, फिर रोमन अंकों में ऑक्सीकरण अवस्था।",
  "q6":"शिक्षक के प्रयोगशाला प्रदर्शन में {co}·{x}NH₃ के {m} मोल पर अधिक {ag} डालने से {agcl} के {n} मोल मिलते हैं। इसका वर्नर सूत्र लिखिए।",
  "s6a":"प्रति सूत्र इकाई {n} Cl⁻ कोष्ठक के बाहर हैं (प्राथमिक संयोजकता): ये {agcl} देते हैं",
  "s6b":"CN = 6: कोष्ठक के अंदर {x} NH₃ और {c} Cl (द्वितीयक संयोजकता)",
  "a6":"{n} आयननीय Cl⁻",
  "q7":"{f}: {m} की अवस्था {o} है और लिगन्ड {fs} वाले हैं। कितने अयुग्मित इलेक्ट्रॉन, कितना चुंबकीय आघूर्ण और कौन-सा संकरण?",
  "q8":"{f} के कितने त्रिविम समावयव हैं, और किस प्रकार के?",
  "s8.ct":"MA₄B₂ या MA₂B₂: दोनों B समपक्ष (90°) या विपक्ष (180°) हो सकते हैं",
  "s8.opt":"M(AA)₃: तीन कीलेट वलय; दर्पण प्रतिबिंब ऊपर नहीं बैठता → d और l",
  "s8.both":"M(AA)₂B₂: विपक्ष में दर्पण तल है; समपक्ष किरेल है → समपक्ष-d, समपक्ष-l और विपक्ष",
  "s8.fm":"MA₃B₃: फलकीय (तीन समान एक फलक पर) और याम्योत्तरी (तीन समान बीच के चारों ओर)",
  "s8n":"कुल = {n}",
  "a8.ct":"{n}: समपक्ष और विपक्ष",
  "a8.opt":"{n}: d और l (प्रकाशिक)",
  "a8.both":"{n}: समपक्ष-d, समपक्ष-l और विपक्ष",
  "a8.fm":"{n}: फलकीय और याम्योत्तरी",
  "pre.2":"डाइ",
  "pre.3":"ट्राइ",
  "pre.4":"टेट्रा",
  "pre.5":"पेन्टा",
  "pre.6":"हेक्सा",
  "bis.2":"बिस",
  "bis.3":"ट्रिस",
  "lg.nh3":"ऐम्मीन",
  "lg.h2o":"ऐक्वा",
  "lg.co":"कार्बोनिल",
  "lg.cl":"क्लोरिडो",
  "lg.cn":"सायनिडो",
  "lg.en":"एथेन-1,2-डाइऐमीन",
  "lg.c2o4":"ऑक्सेलेटो",
  "lg.s2o3":"थायोसल्फेटो",
  "m.Cu":"कॉपर",
  "m.Ag":"सिल्वर",
  "m.Fe":"आयरन",
  "m.Co":"कोबाल्ट",
  "m.Ni":"निकैल",
  "m.Cr":"क्रोमियम",
  "m.Zn":"ज़िंक",
  "m.Pt":"प्लैटिनम",
  "ma.Cu":"क्यूप्रेट",
  "ma.Ag":"अर्जेन्टेट",
  "ma.Fe":"फेरेट",
  "ma.Co":"कोबाल्टेट",
  "ma.Ni":"निकेलेट",
  "ma.Cr":"क्रोमेट",
  "ma.Zn":"ज़िंकेट",
  "ma.Pt":"प्लैटिनेट",
  "rn.0":"0",
  "rn.1":"Ⅰ",
  "rn.2":"Ⅱ",
  "rn.3":"Ⅲ",
  "rn.4":"Ⅳ"
 },
 te:{
  "sw.st_haem":"మీ రక్తంలోని హీమోగ్లోబిన్ ఒక ఇనుప అయాన్‌పై ఆక్సిజన్‌ను మోస్తుంది.","sw.st_chl":"ఆకుల ఆకుపచ్చ రంగు అయిన క్లోరోఫిల్ ఒక మెగ్నీషియం అయాన్‌ను పట్టుకుని ఉంటుంది.","sw.st_lab":"పాఠశాల ప్రయోగశాలలో అమ్మోనియా లేత నీలి రాగి ద్రావణాన్ని ముదురు నీలంగా మారుస్తుంది.","sw.st_fixer":"పాత ఫోటో \"ఫిక్సర్\" ఫిల్మ్ నుంచి వాడని వెండిని కడిగేసేది.","sw.st_werner":"ఆల్ఫ్రెడ్ వెర్నర్ కోబాల్ట్, అమ్మోనియా సమ్మేళనాలను వివరించాడు.","sw.st_farm":"నీలి రాగి పిచికారీ ద్రాక్షను శిలీంధ్రాల నుంచి కాపాడుతుంది.","sw.st_cisplatin":"సిస్‌ప్లాటిన్ ఆసుపత్రిలో వాడే క్యాన్సర్ మందు.","sw.board":"బోర్డు చూపుతోంది: {f}. మధ్యలో లోహ అయాన్ {M}, దాని చుట్టూ లైగాండ్లు: {ligs}.","sw.boardP":"బోర్డు చూపుతోంది: {f}. మధ్యలో లోహ అయాన్ {M}, దాని చుట్టూ లైగాండ్లు: {ligs} (P²⁻ అనేది 4 చేతులతో పట్టుకునే చదునైన వలయం).","sw.idea":"<b>సంక్లిష్టం</b>లో <b>లైగాండ్లు</b> అనే అణువులు లేదా అయాన్లు ఒక లోహ అయాన్ చుట్టూ గుమిగూడతాయి; ప్రతిదీ దానికి ఒక ఎలక్ట్రాన్ జతను ఇస్తుంది, బంతిని పట్టుకున్న చేతుల్లాగా.","sw.werner":"వెర్నర్ ఆలోచన: చతురస్ర బ్రాకెట్ల లోపలి లైగాండ్లు గట్టిగా పట్టుకోబడి ఉంటాయి. బ్రాకెట్ల బయటి అయాన్లు నీటిలో స్వేచ్ఛగా తేలుతాయి.","sw.saltPos1":"ఈ లవణంలో ({s}) బయట ఉన్న Cl⁻ అయాన్ల సంఖ్య: {z}. సిల్వర్ నైట్రేట్ సరిగ్గా వాటినే తెల్లని ఘన AgCl గా మారుస్తుంది; లోపలివి కదలవు.","sw.saltPosN":"ఈ లవణంలో ({s}) బయట ఉన్న Cl⁻ అయాన్ల సంఖ్య: {z}. సిల్వర్ నైట్రేట్ సరిగ్గా వాటినే తెల్లని ఘన AgCl గా మారుస్తుంది; లోపలివి కదలవు.","sw.saltNeg1":"సంక్లిష్టం ఋణాత్మకం, కాబట్టి ఈ సమ్మేళనంలో ({s}) బ్రాకెట్ల బయట ఉన్న K⁺ అయాన్ల సంఖ్య: {z}. లోపలి లైగాండ్లు ఎప్పుడూ వదులవవు.","sw.saltNegN":"సంక్లిష్టం ఋణాత్మకం, కాబట్టి ఈ సమ్మేళనంలో ({s}) బ్రాకెట్ల బయట ఉన్న K⁺ అయాన్ల సంఖ్య: {z}. లోపలి లైగాండ్లు ఎప్పుడూ వదులవవు.","sw.saltZero":"సంక్లిష్టానికి ఆవేశం లేదు, కాబట్టి బయట అయాన్లు లేవు: సిల్వర్ నైట్రేట్‌తో తెల్లని ఘనపదార్థం రాదు.","sw.noD":"ఈ లోహంలో ({M}) d ఎలక్ట్రాన్లు లేవు, కాబట్టి లైగాండ్లు దేన్నీ విడదీయలేవు: లోహం నుంచి రంగు రాదు. ఆకుపచ్చ రంగు పెద్ద వలయం నుంచి వస్తుంది.","sw.splitStrong":"లైగాండ్లు లోహపు 5 d \"గదుల\"ను (ఆర్బిటాళ్లను) ఒక దిగువ, ఒక ఎగువ సమూహంగా విడదీస్తాయి. ఈ లైగాండ్లు బలమైనవి: పెద్ద అంతరం, కాబట్టి ఎలక్ట్రాన్లు కిందే జతకడతాయి.","sw.splitWeak":"లైగాండ్లు లోహపు 5 d \"గదుల\"ను (ఆర్బిటాళ్లను) ఒక దిగువ, ఒక ఎగువ సమూహంగా విడదీస్తాయి. ఈ లైగాండ్లు బలహీనమైనవి: చిన్న అంతరం, కాబట్టి ఎలక్ట్రాన్లు విస్తరిస్తాయి.","sw.e1P":"ఇక్కడ లోహం ({M}) లో d ఎలక్ట్రాన్లు: {dn}; జతకానివి: {un}, కాబట్టి అయస్కాంతం దాన్ని <b>ఆకర్షిస్తుంది</b>.","sw.e1U":"ఇక్కడ లోహం ({M}) లో d ఎలక్ట్రాన్లు: {dn}; జతకానివి: {un}, కాబట్టి అయస్కాంతం దాన్ని <b>ఆకర్షించదు</b>.","sw.eNP":"ఇక్కడ లోహం ({M}) లో d ఎలక్ట్రాన్లు: {dn}; జతకానివి: {un}, కాబట్టి అయస్కాంతం దాన్ని <b>ఆకర్షిస్తుంది</b>.","sw.eNU":"ఇక్కడ లోహం ({M}) లో d ఎలక్ట్రాన్లు: {dn}; జతకానివి: {un}, కాబట్టి అయస్కాంతం దాన్ని <b>ఆకర్షించదు</b>.","sw.clear":"ఏ ఎలక్ట్రాన్ కూడా అంతరాన్ని దాటి దూకలేదు, కాబట్టి ఇది రంగులేనిది.","sw.jump":"అంతరాన్ని దాటి దూకే ఎలక్ట్రాన్ కొంత కాంతిని పీల్చుకుంటుంది; మిగిలినది మనకు కనిపిస్తుంది: <b>{col}</b>.","sw.isoCt":"రెండు NH₃, రెండు Cl⁻ <b>పక్కపక్కనే</b> (సిస్) లేదా <b>ఎదురెదురుగా</b> (ట్రాన్స్) కూర్చోవచ్చు. అవే భాగాలు, వేరే ఆకారం: సిస్ రూపం మాత్రమే క్యాన్సర్ మందుగా పనిచేస్తుంది.","sw.isoOpt":"మూడు en వలయాలు ఒక ప్రొపెల్లర్‌లా ఏర్పడతాయి. దాని <b>అద్దపు ప్రతిబింబం</b> దానిపై సరిగ్గా అతకదు, ఎడమ, కుడి చేతుల్లాగా: రెండు వేర్వేరు రూపాలు.","sw.isoNat":"ఇది సహజమైన వలయ సంక్లిష్టం; దాని సాదృశ్యాలు ఇక్కడ చూపడం లేదు.","sw.isoNone":"దాని లైగాండ్లన్నీ ఒకేలా ఉన్నాయి, కాబట్టి ప్రతి అమరిక ఒక్కటే: <b>సాదృశ్యాలు లేవు</b>.","sw.charge":"ఆవేశ పరిశీలన: లోహం (x) + లైగాండ్లు = మొత్తం సంక్లిష్టం: x + {sum} = {z}, కాబట్టి లోహపు ఆవేశం <b>{o}</b>.","sw.donors":"దాత \"చేతులు\" లెక్కించండి: {parts} = <b>{cn}</b>, కాబట్టి ఆకారం: {geo}. దాని రంగు: {col}.","sw.haemCO":"కార్బన్ మోనాక్సైడ్ ఈ ఇనుమును ఆక్సిజన్ కంటే గట్టిగా పట్టుకుంటుంది, అందుకే CO వాయువు అంత ప్రమాదకరం.","sw.safeLab":"భద్రత: పాఠశాల ప్రయోగశాలలో మాత్రమే, ఉపాధ్యాయుల సమక్షంలో, కళ్లద్దాలతో. ఇంట్లో ఎప్పుడూ రసాయనాలు కలపవద్దు.","sw.safeFarm":"భద్రత: వ్యవసాయ పిచికారీలను శిక్షణ పొందిన పెద్దలు చేతి తొడుగులతో మాత్రమే వాడతారు.","sw.tryIso":"ప్రయత్నించండి: అన్నీ ఒకే లైగాండ్లు ఉన్న సంక్లిష్టాన్ని ఎంచుకుని, సాదృశ్యాలు మాయమవడం చూడండి.","sw.tryPick":"ప్రయత్నించండి: సాదృశ్యాలు చూడడానికి [Pt(NH₃)₂Cl₂] లేదా [Co(en)₃]³⁺ ఎంచుకోండి.","sw.tryOther":"ప్రయత్నించండి: మరో సంక్లిష్టాన్ని ఎంచుకుని, ఆకారం, సంఖ్యలు మారడం చూడండి.",
  "name":"సమన్వయ సమ్మేళనాలు",
  "fsub":"x = లోహ ఆక్సీకరణ స్థితి, q<sub>L</sub> = ప్రతి లైగాండ్ ఆవేశం, Q = సంక్లిష్ట ఆవేశం, n × d = లైగాండ్లు × ఒక్కొక్క దాని దాత పరమాణువులు; ఒక కేంద్ర లోహ అయాన్, దాని చుట్టూ లైగాండ్లు; ప్రతి లైగాండ్ ఒక ఒంటరి జంటను ఇస్తుంది (సమన్వయ బంధం); CN = సమన్వయ సంఖ్య; P²⁻ = 4 N దాతలు గల చదునైన పోర్ఫిరిన్ వలయం; en = ఈథేన్-1,2-డైఅమీన్ (2 దాతలు)",
  "idea":"సంక్లిష్టంలో లైగాండ్లు (ఒంటరి ఎలక్ట్రాన్ జంట గల అణువులు లేదా అయాన్లు) కేంద్ర లోహ అయాన్ చుట్టూ చేరతాయి; ప్రతి దాత పరమాణువు దానికి ఒక ఎలక్ట్రాన్ జంటను ఇస్తుంది. దాత పరమాణువులను లెక్కిస్తే సమన్వయ సంఖ్య (2, 4 లేదా 6) వస్తుంది, అదే ఆకారాన్ని నిర్ణయిస్తుంది. లోహ ఆక్సీకరణ స్థితి = సంక్లిష్ట ఆవేశం − లైగాండ్ల ఆవేశాలు.",
  "p.cx":"సంక్లిష్టం",
  "ex.haem":"🩸 హిమోగ్లోబిన్ (సాధారణ)","ex.chl":"🌿 పత్రహరితం","ex.lab":"🧪 ముదురు నీలి రాగి–అమ్మోనియా (ప్రయోగశాల)","ex.fixer":"🎞️ ఫోటో స్థిరీకారి (సాధారణ)",
  "v.cx":"సంక్లిష్టం","v.m":"కేంద్ర లోహం","v.lig":"లైగాండ్లు","v.sum":"లైగాండ్ల ఆవేశం","v.z":"సంక్లిష్ట ఆవేశం","v.geo":"ఆకారం","v.d":"లోహపు d-ఎలక్ట్రాన్లు","v.s":"d-బ్లాక్ లోహం కాదు","v.col":"రంగు",
  "t1":"{f}: మధ్యలో {m} ఉంది, ప్రతి లైగాండ్ ({lig}) సమన్వయ బంధం ద్వారా దానికి ఒక ఒంటరి జంటను ఇస్తుంది.",
  "t2":"ఆక్సీకరణ స్థితి: x + ({sum}) = {z}, కాబట్టి x = {o}. దాత పరమాణువులు: CN = {cn}, కాబట్టి ఆకారం {g}.",
  "t3":"అడగండి: ఒక en అణువు లోహాన్ని రెండు 'చేతులతో' ఎందుకు పట్టుకుంటుంది, NH₃ ఒక్కదానితోనే ఎందుకు? దాత పరమాణువులు లెక్కించండి: ద్విదంత, ఏకదంత లైగాండ్లు.",
  "t4.haem":"హిమోగ్లోబిన్‌లో Fe²⁺ చదునైన పోర్ఫిరిన్ వలయంలో (4 N) ఉంటుంది, కింద నుండి ప్రోటీన్ యొక్క ఒక N పట్టుకుంటుంది, పైన O₂ కలుస్తుంది: CN 6. CO, O₂ కంటే బలంగా Fe²⁺ తో కలుస్తుంది; అందుకే కార్బన్ మోనాక్సైడ్ ఇంత ప్రమాదకరం. సాధారణ విజ్ఞానం మాత్రమే.",
  "t4.chl":"పత్రహరితం Mg²⁺ ను 4 N దాతలు గల అలాంటి చదునైన వలయంలో ఉంచుతుంది. ఇది ఎరుపు, నీలి కాంతిని శోషించి ఆకుపచ్చను పరావర్తనం చేస్తుంది: కిరణజన్య సంయోగక్రియ మొదటి మెట్టు.",
  "t4.lab":"పాఠశాల ప్రయోగశాలలో లేత నీలి కాపర్ సల్ఫేట్‌కు అమ్మోనియా ద్రావణం కలిపితే మొదట అవక్షేపం, తర్వాత ముదురు నీలి [Cu(NH₃)₄]²⁺ ద్రావణం వస్తుంది. పాఠశాల ప్రయోగశాలలో మాత్రమే, ఉపాధ్యాయునితో: ఇంట్లో ఎప్పుడూ రసాయనాలు కలపవద్దు.",
  "t4.fixer":"ఫిల్మ్ ఫోటోగ్రఫీలో స్థిరీకారి (హైపో, సోడియం థయోసల్ఫేట్) వాడని సిల్వర్ బ్రోమైడ్‌ను రంగులేని [Ag(S₂O₃)₂]³⁻ సంక్లిష్టంగా కరిగించేది, దాంతో చిత్రం కాంతిలో ఇక మారేది కాదు.",
  "c.cn":"CN = {cn} · {g}","c.metal":"లోహం","c.lig":"లైగాండ్లు",
  "c.haem":"హీమ్‌లో Fe²⁺ O₂ ను మోస్తుంది","c.chl":"పత్రహరితంలో Mg²⁺","c.lab":"లేత నీలం → ముదురు నీలం","c.fixer":"వెండి సంక్లిష్టంగా కడిగివేయబడుతుంది",
  "geo.lin":"రేఖీయ","geo.tet":"చతుర్ముఖీయ","geo.sqp":"చతురస్ర సమతల","geo.oct":"అష్టముఖీయ","geo.four":"చతుర్ముఖీయ లేదా చతురస్ర సమతల",
  "col.paleblue":"లేత నీలం","col.deepblue":"ముదురు నీలం","col.none":"రంగులేని","col.paleyellow":"లేత పసుపు","col.orange":"నారింజ-పసుపు","col.red":"ఎరుపు","col.green":"ఆకుపచ్చ",
  "q1":"బోర్డుపై: {f}. {m} ఆక్సీకరణ స్థితి, సమన్వయ సంఖ్య, ఆకారం కనుగొనండి.",
  "s1a":"లైగాండ్లు: {lig}; వాటి ఆవేశాల మొత్తం {sum}",
  "q2":"{f} లో {m} ఆక్సీకరణ స్థితి, సమన్వయ సంఖ్య కనుగొనండి.",
  "q3":"ఒక లోహ అయాన్ {n} {l} లైగాండ్లను పట్టుకుంటుంది, ప్రతి {l} {d} దాత పరమాణువు(ల) ద్వారా కలుస్తుంది. సమన్వయ సంఖ్య, సంభావ్య ఆకారం ఏమిటి?",
  "s3b":"CN {cn} → {g}",
  "q4":"{o} స్థితిలోని {m} అయాన్ {n} {l} లైగాండ్లను పట్టుకుంటుంది. సంక్లిష్టపు ఫార్ములాను మొత్తం ఆవేశంతో రాయండి.",
  "p.vw":"దృశ్యం",
  "vw.1":"వెర్నర్ సిద్ధాంతం",
  "vw.2":"స్ఫటిక క్షేత్రం",
  "vw.3":"సాదృశ్యాలు",
  "ex.werner":"🧪 వెర్నర్ కోబాల్ట్ అమ్మీన్లు (ప్రదర్శన)",
  "ex.farm":"🌾 పొలంలో నీలి రాగి పిచికారీ",
  "ex.cisplatin":"💊 సిస్‌ప్లాటిన్, క్యాన్సర్ మందు (సాధారణ)",
  "t4.werner":"ఆల్‌ఫ్రెడ్ వెర్నర్ (నోబెల్ బహుమతి 1913) Co⁠Cl₃·6NH₃ సిల్వర్ నైట్రేట్‌తో మూడు Cl⁻ లనూ Ag⁠Cl గా ఎందుకు ఇస్తుందో, Co⁠Cl₃·4NH₃ ఒక్కటే ఎందుకు ఇస్తుందో వివరించాడు. ప్రయోగశాలలో ఉపాధ్యాయుని ప్రదర్శన మాత్రమే, కళ్లద్దాలతో: ఇంట్లో ఎప్పుడూ రసాయనాలు కలపవద్దు.",
  "t4.farm":"బోర్డో మిశ్రమం (కాపర్ సల్ఫేట్, సున్నం) ద్రాక్ష, బంగాళాదుంపలపై శిలీంధ్రాలకు వ్యతిరేకంగా పిచికారీ చేస్తారు. దాని నీలి రంగు Cu²⁺ (d⁹) వల్ల: ఒక d ఎలక్ట్రాన్ నారింజ-ఎరుపు కాంతిని శోషించి t₂g నుండి e_g కి దూకుతుంది, మనకు నీలం కనిపిస్తుంది. పొలం రసాయనాలను శిక్షణ పొందిన పెద్దలే చేతి తొడుగులతో వాడతారు.",
  "t4.cisplatin":"సిస్‌ప్లాటిన్, సిస్-[Pt(NH₃)₂Cl₂], ఆసుపత్రిలో వాడే క్యాన్సర్ మందు; ఇది క్యాన్సర్ కణాల డీఎన్ఏ తో కలుస్తుంది. ట్రాన్స్ సాదృశ్యం పనిచేయదు: ఆకారం ముఖ్యం. సాధారణ విజ్ఞానం మాత్రమే.",
  "c.werner":"Ag⁠Cl అడుగుకు చేరుతుంది",
  "c.farm":"Cu²⁺ పిచికారీ నీలం",
  "c.cisplatin":"డ్రిప్‌లో సిస్ సాదృశ్యం",
  "v.name":"ఐయూపీఏసీ పేరు",
  "v.salt":"సమ్మేళనం (వెర్నర్)",
  "v.pv":"ప్రాథమిక సంయోజకత",
  "v.sv":"ద్వితీయ",
  "v.cfg":"క్షేత్రంలో d-ఎలక్ట్రాన్లు",
  "v.un":"జతకాని ఎలక్ట్రాన్లు",
  "v.hyb":"సంకరీకరణ (సంయోజకత బంధం)",
  "v.iso":"త్రిమితీయ సాదృశ్యాలు",
  "iso.none":"లేవు (అన్ని లైగాండ్లు ఒకటే)",
  "iso.ct":"జ్యామితీయ: సిస్, ట్రాన్స్",
  "iso.opt":"దృక్ సాదృశ్యం: d, l (దర్పణ ప్రతిబింబాలు)",
  "iso.nat":"సహజ వలయ సంక్లిష్టం (ఇక్కడ కాదు)",
  "t5":"{f} ఐయూపీఏసీ పేరు: {n}. మొదట లైగాండ్లు అక్షర క్రమంలో (డై, ట్రై, టెట్రా, హెక్సా; కుండలీకరణ పేర్లకు ముందు బిస్, ట్రిస్), తర్వాత లోహం, రోమన్ అంకెల్లో దాని ఆక్సీకరణ స్థితి; ఋణ సంక్లిష్టం పేరు -ఏట్ తో ముగుస్తుంది (ఫెర్రేట్, అర్జెంటేట్, క్యూప్రేట్).",
  "t5n":"{f} పెద్ద వలయ లైగాండ్ గల సహజ సంక్లిష్టం, కాబట్టి దానికి సాధారణ పేరే ఉంటుంది. ఐయూపీఏసీ నియమాలను [Co(NH₃)₆]³⁺ పై సాధన చేయండి: హెక్సాఅమ్మీన్‌కోబాల్ట్(Ⅲ).",
  "t6w":"వెర్నర్: {m} ప్రాథమిక సంయోజకత {o} (అయనీకరణం చెందేది: {s} లో కుండలీకరణం బయట ఉన్న {z} Cl⁻), ద్వితీయ సంయోజకత {cn} (కుండలీకరణం లోపలి లైగాండ్లు, అంతరాళంలో స్థిరం). సిల్వర్ నైట్రేట్‌తో బయటి Cl⁻ మాత్రమే తెల్లని Ag⁠Cl ఇస్తాయి: మోల్‌కు {z} మోల్.",
  "t6wa":"వెర్నర్: {m} ప్రాథమిక సంయోజకత {o}, ద్వితీయ సంయోజకత {cn}. ఈ సంక్లిష్టం ఋణ అయాన్, కాబట్టి {s} లో {z} K⁺ అయాన్లు కుండలీకరణం బయట ఉంటాయి; లోపలి లైగాండ్లు అయనీకరణం చెందవు.",
  "t6wn":"వెర్నర్: {m} ప్రాథమిక సంయోజకత {o}, ద్వితీయ సంయోజకత {cn}. సంక్లిష్టం తటస్థం: కుండలీకరణం బయట అయాన్లు లేవు ({s}), కాబట్టి ఇది దాదాపు విద్యుత్ ప్రవహింపజేయదు, సిల్వర్ నైట్రేట్‌తో అవక్షేపం ఇవ్వదు.",
  "t7w":"వెర్నర్ ప్రతిపాదనలు: ద్వితీయ సంయోజకత సమన్వయ సంఖ్యకు సమానం, నిర్దిష్ట దిశల్లో ఉంటుంది (అష్టముఖీయ, చతురస్ర సమతల, చతుర్ముఖీయ); ప్రాథమిక సంయోజకతను సమన్వయ గోళం బయటి అయాన్లు పూరిస్తాయి. Co⁠Cl₃·6NH₃, ·5NH₃, ·4NH₃ (3, 2, 1 స్వేచ్ఛా Cl⁻) సిల్వర్ నైట్రేట్ పరీక్షలు, వాహకత దీన్ని నిరూపించాయి.",
  "t6c":"స్ఫటిక క్షేత్రం: {fs} లైగాండ్లతో d{d} అయాన్, {g} క్షేత్రంలో → {cfg}. జతకాని ఎలక్ట్రాన్లు n = {n}, μ = √(n(n + 2)) = {mu} BM, కాబట్టి ఇది {pm}. సంయోజకత బంధ చిత్రం: {h} సంకరీకరణ.",
  "t6cn":"{m} లో d ఎలక్ట్రాన్లు లేవు, కాబట్టి స్ఫటిక క్షేత్ర విభజన లేదు, d–d రంగు లేదు; పత్రహరితం ఆకుపచ్చ దాని పెద్ద వలయం వల్ల వస్తుంది.",
  "t7c":"వర్ణపట రసాయన శ్రేణి: I⁻ < Br⁻ < Cl⁻ < F⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. బలమైన క్షేత్ర లైగాండ్లు పెద్ద Δₒ ఇస్తాయి, కాబట్టి ఎలక్ట్రాన్లు t₂g లో జతకడతాయి (అల్ప భ్రమణం); బలహీన క్షేత్ర లైగాండ్లు చిన్న Δₒ ఇస్తాయి (అధిక భ్రమణం). CF⁠SE = (−0.4 × t₂g ఎలక్ట్రాన్లు + 0.6 × e_g ఎలక్ట్రాన్లు) Δₒ. d–d దూకుడు ఒక రంగును శోషిస్తుంది, మిగిలినది కనిపిస్తుంది: ఇక్కడ {col}.",
  "t6i.none":"{f}: దాని లైగాండ్లు అన్నీ ఒకటే, కాబట్టి ప్రతి అమరిక ఒకేలా ఉంటుంది: జ్యామితీయ, దృక్ సాదృశ్యాలు లేవు. సాదృశ్యాలకు వేర్వేరు లైగాండ్లు (MA₄B₂, MA₂B₂) లేదా కీలేట్ వలయాలు (M(AA)₃) కావాలి.",
  "t6i.ct":"{f} చతురస్ర సమతల MA₂B₂: రెండు Cl పక్కపక్కన (సిస్, 90°) లేదా ఎదురెదురుగా (ట్రాన్స్, 180°) ఉండవచ్చు. ఈ జ్యామితీయ సాదృశ్యాలు వేరుగా ప్రవర్తిస్తాయి: సిస్ క్యాన్సర్ నిరోధక మందు సిస్‌ప్లాటిన్, ట్రాన్స్ కాదు.",
  "t6i.opt":"{f} లో ఫ్యాన్ రెక్కల్లా మూడు en వలయాలు ఉన్నాయి. దాని దర్పణ ప్రతిబింబం దానిపై సరిగ్గా కూర్చోదు, కాబట్టి దానికి రెండు దృక్ సాదృశ్యాలు (d, l) ఉన్నాయి; అవి సమతల ధ్రువిత కాంతిని వ్యతిరేక దిశల్లో తిప్పుతాయి.",
  "t6i.nat":"{f} ఒక పెద్ద చదునైన వలయంతో పట్టుకోబడింది; దాని సాదృశ్యాలు ఈ స్థాయిలో చదవరు.",
  "t7i":"నిర్మాణాత్మక సాదృశ్యాలలో బంధాలు వేరు: అయనీకరణ ([Co(NH₃)₅(SO₄)]Br, [Co(NH₃)₅Br]SO₄), బంధక (–NO₂ లేదా –O⁠NO), హైడ్రేట్ (Cr⁠Cl₃·6H₂O: ఊదా, ఆకుపచ్చ రూపాలు), సమన్వయ ([Co(NH₃)₆][Cr(CN)₆], [Cr(NH₃)₆][Co(CN)₆]). త్రిమితీయ సాదృశ్యాలలో బంధాలు అవే, అమరిక వేరు: జ్యామితీయ, దృక్.",
  "fs.1":"బలమైన క్షేత్ర",
  "fs.0":"బలహీన క్షేత్ర",
  "pm.1":"పరాయస్కాంత",
  "pm.0":"డయా అయస్కాంత",
  "c.sv":"ద్వితీయ సంయోజకత = CN = {cn}",
  "c.noion":"బయట అయాన్లు లేవు",
  "c.pv":"ప్రాథమిక సంయోజకత {o}",
  "c.agcl":"ఒక సూత్ర ప్రమాణానికి {n} Ag⁠Cl ↓",
  "c.nod":"{m}: d ఎలక్ట్రాన్లు లేవు",
  "c.free":"స్వేచ్ఛా అయాన్",
  "c.big":"బలమైన క్షేత్రం: పెద్ద Δₒ",
  "c.small":"బలహీన క్షేత్రం: చిన్న Δ",
  "c.hyb":"సంయోజకత బంధం: {h}",
  "c.spec":"వర్ణపట రసాయన శ్రేణి: బలహీన → బలమైన",
  "c.mirror":"సంక్లిష్టం  |  దర్పణ ప్రతిబింబం",
  "ci.none":"ప్రతిబింబంతో ఒకటే",
  "ci.ct":"సిస్, ట్రాన్స్ సాధ్యం",
  "ci.opt":"ప్రతిబింబాలు వేరు: దృక్",
  "ci.nat":"సహజ వలయ సంక్లిష్టం",
  "c.cis":"సిస్",
  "c.trans":"ట్రాన్స్",
  "nm.nat":"(సహజ సంక్లిష్టం: సాధారణ పేరు మాత్రమే)",
  "q5":"{f} ఐయూపీఏసీ పేరు రాయండి.",
  "s5a":"సంక్లిష్టం ఋణ అయాన్, కాబట్టి లోహం పేరు -ఏట్ తో ముగుస్తుంది.",
  "s5c":"సంక్లిష్టం ధన అయాన్ లేదా తటస్థం, కాబట్టి లోహం సాధారణ పేరే ఉంటుంది.",
  "s5b":"లైగాండ్లు అక్షర క్రమంలో డై, ట్రై, టెట్రా, హెక్సా తో, తర్వాత లోహం, తర్వాత రోమన్ అంకెల్లో ఆక్సీకరణ స్థితి.",
  "q6":"ఉపాధ్యాయుని ప్రయోగశాల ప్రదర్శనలో {co}·{x}NH₃ యొక్క {m} మోల్‌కు అధిక {ag} కలిపితే {agcl} {n} మోల్ వస్తుంది. దాని వెర్నర్ ఫార్ములా రాయండి.",
  "s6a":"ఒక సూత్ర ప్రమాణానికి {n} Cl⁻ కుండలీకరణం బయట (ప్రాథమిక సంయోజకత): అవి {agcl} ఇస్తాయి",
  "s6b":"CN = 6: కుండలీకరణం లోపల {x} NH₃, {c} Cl (ద్వితీయ సంయోజకత)",
  "a6":"{n} అయనీకరణ Cl⁻",
  "q7":"{f}: {m} {o} స్థితిలో ఉంది, లైగాండ్లు {fs} రకం. జతకాని ఎలక్ట్రాన్లు ఎన్ని, అయస్కాంత భ్రామకం ఎంత, సంకరీకరణ ఏది?",
  "q8":"{f} కు ఎన్ని త్రిమితీయ సాదృశ్యాలు ఉన్నాయి, ఏ రకం?",
  "s8.ct":"MA₄B₂ లేదా MA₂B₂: రెండు B సిస్ (90°) లేదా ట్రాన్స్ (180°) గా ఉండవచ్చు",
  "s8.opt":"M(AA)₃: మూడు కీలేట్ వలయాలు; దర్పణ ప్రతిబింబం పైన సరిపోదు → d, l",
  "s8.both":"M(AA)₂B₂: ట్రాన్స్‌కు దర్పణ తలం ఉంది; సిస్ కైరల్ → సిస్-d, సిస్-l, ట్రాన్స్",
  "s8.fm":"MA₃B₃: ఫాక్ (మూడు ఒకే ముఖంపై), మెర్ (మూడు మధ్య రేఖ చుట్టూ)",
  "s8n":"మొత్తం = {n}",
  "a8.ct":"{n}: సిస్, ట్రాన్స్",
  "a8.opt":"{n}: d, l (దృక్)",
  "a8.both":"{n}: సిస్-d, సిస్-l, ట్రాన్స్",
  "a8.fm":"{n}: ఫాక్, మెర్",
  "pre.2":"డై",
  "pre.3":"ట్రై",
  "pre.4":"టెట్రా",
  "pre.5":"పెంటా",
  "pre.6":"హెక్సా",
  "bis.2":"బిస్",
  "bis.3":"ట్రిస్",
  "lg.nh3":"అమ్మీన్",
  "lg.h2o":"ఆక్వా",
  "lg.co":"కార్బొనిల్",
  "lg.cl":"క్లోరిడో",
  "lg.cn":"సయనిడో",
  "lg.en":"ఈథేన్-1,2-డైఅమీన్",
  "lg.c2o4":"ఆక్సలేటో",
  "lg.s2o3":"థయోసల్ఫేటో",
  "m.Cu":"కాపర్",
  "m.Ag":"సిల్వర్",
  "m.Fe":"ఐరన్",
  "m.Co":"కోబాల్ట్",
  "m.Ni":"నికెల్",
  "m.Cr":"క్రోమియం",
  "m.Zn":"జింక్",
  "m.Pt":"ప్లాటినం",
  "ma.Cu":"క్యూప్రేట్",
  "ma.Ag":"అర్జెంటేట్",
  "ma.Fe":"ఫెర్రేట్",
  "ma.Co":"కోబాల్టేట్",
  "ma.Ni":"నికెలేట్",
  "ma.Cr":"క్రోమేట్",
  "ma.Zn":"జింకేట్",
  "ma.Pt":"ప్లాటినేట్",
  "rn.0":"0",
  "rn.1":"Ⅰ",
  "rn.2":"Ⅱ",
  "rn.3":"Ⅲ",
  "rn.4":"Ⅳ"
 },
 ta:{
  "sw.st_haem":"உங்கள் இரத்தத்தில் உள்ள ஹீமோகுளோபின் ஓர் இரும்பு அயனியின் மேல் ஆக்சிஜனைச் சுமக்கிறது.","sw.st_chl":"இலைகளின் பச்சை நிறமான பச்சையம் ஒரு மெக்னீசியம் அயனியைப் பிடித்து வைத்திருக்கிறது.","sw.st_lab":"பள்ளி ஆய்வகத்தில் அம்மோனியா வெளிர் நீலத் தாமிரக் கரைசலை அடர் நீலமாக்குகிறது.","sw.st_fixer":"பழைய புகைப்பட \"நிலைப்படுத்தி\" படச்சுருளிலிருந்து பயன்படாத வெள்ளியைக் கழுவி நீக்கியது.","sw.st_werner":"ஆல்ஃபிரட் வெர்னர் கோபால்ட், அம்மோனியா சேர்மங்களை விளக்கினார்.","sw.st_farm":"நீலத் தாமிரத் தெளிப்பு திராட்சையைப் பூஞ்சையிலிருந்து காக்கிறது.","sw.st_cisplatin":"சிஸ்பிளாட்டின் மருத்துவமனையில் தரப்படும் புற்றுநோய் மருந்து.","sw.board":"பலகை காட்டுவது: {f}. நடுவில் உலோக அயனி {M}, அதைச் சுற்றி ஈனிகள்: {ligs}.","sw.boardP":"பலகை காட்டுவது: {f}. நடுவில் உலோக அயனி {M}, அதைச் சுற்றி ஈனிகள்: {ligs} (P²⁻ என்பது 4 கைகளால் பிடிக்கும் தட்டையான வளையம்).","sw.idea":"<b>அணைவு</b>ச் சேர்மத்தில் <b>ஈனிகள்</b> எனப்படும் மூலக்கூறுகள் அல்லது அயனிகள் ஓர் உலோக அயனியைச் சுற்றிக் கூடுகின்றன; ஒவ்வொன்றும் அதற்கு ஓர் எலக்ட்ரான் இணையைக் கொடுக்கிறது, பந்தைப் பிடிக்கும் கைகள் போல.","sw.werner":"வெர்னரின் கருத்து: சதுர அடைப்புக்குறிகளுக்குள் உள்ள ஈனிகள் இறுக்கமாகப் பிடிக்கப்பட்டுள்ளன. அடைப்புக்குறிகளுக்கு வெளியே உள்ள அயனிகள் நீரில் சுதந்திரமாக மிதக்கின்றன.","sw.saltPos1":"இந்த உப்பில் ({s}) வெளியே உள்ள Cl⁻ அயனிகளின் எண்ணிக்கை: {z}. சில்வர் நைட்ரேட் சரியாக அவற்றை மட்டும் வெள்ளைத் திண்ம AgCl ஆக மாற்றுகிறது; உள்ளே உள்ளவை அசைவதில்லை.","sw.saltPosN":"இந்த உப்பில் ({s}) வெளியே உள்ள Cl⁻ அயனிகளின் எண்ணிக்கை: {z}. சில்வர் நைட்ரேட் சரியாக அவற்றை மட்டும் வெள்ளைத் திண்ம AgCl ஆக மாற்றுகிறது; உள்ளே உள்ளவை அசைவதில்லை.","sw.saltNeg1":"அணைவு எதிர்மின்னூட்டம் கொண்டது, எனவே இந்தச் சேர்மத்தில் ({s}) அடைப்புக்குறிகளுக்கு வெளியே உள்ள K⁺ அயனிகளின் எண்ணிக்கை: {z}. உள்ளே உள்ள ஈனிகள் ஒருபோதும் தளர்வதில்லை.","sw.saltNegN":"அணைவு எதிர்மின்னூட்டம் கொண்டது, எனவே இந்தச் சேர்மத்தில் ({s}) அடைப்புக்குறிகளுக்கு வெளியே உள்ள K⁺ அயனிகளின் எண்ணிக்கை: {z}. உள்ளே உள்ள ஈனிகள் ஒருபோதும் தளர்வதில்லை.","sw.saltZero":"அணைவுக்கு மின்னூட்டம் இல்லை, எனவே வெளியே அயனிகள் இல்லை: சில்வர் நைட்ரேட்டுடன் வெள்ளைத் திண்மம் உருவாவதில்லை.","sw.noD":"இந்த உலோகத்தில் ({M}) d எலக்ட்ரான்கள் இல்லை, எனவே ஈனிகள் எதையும் பிரிக்க முடியாது: உலோகத்திலிருந்து நிறம் இல்லை. பச்சை நிறம் பெரிய வளையத்திலிருந்து வருகிறது.","sw.splitStrong":"ஈனிகள் உலோகத்தின் 5 d \"அறைகளை\" (ஆர்பிட்டால்களை) ஒரு கீழ்த் தொகுதியாகவும் ஒரு மேல் தொகுதியாகவும் பிரிக்கின்றன. இந்த ஈனிகள் வலிமையானவை: பெரிய இடைவெளி, எனவே எலக்ட்ரான்கள் கீழேயே இணைகின்றன.","sw.splitWeak":"ஈனிகள் உலோகத்தின் 5 d \"அறைகளை\" (ஆர்பிட்டால்களை) ஒரு கீழ்த் தொகுதியாகவும் ஒரு மேல் தொகுதியாகவும் பிரிக்கின்றன. இந்த ஈனிகள் வலுக்குறைந்தவை: சிறிய இடைவெளி, எனவே எலக்ட்ரான்கள் பரவுகின்றன.","sw.e1P":"இங்கே உலோகத்தில் ({M}) d எலக்ட்ரான்கள்: {dn}; இணையாகாதவை: {un}, எனவே காந்தம் அதை <b>ஈர்க்கிறது</b>.","sw.e1U":"இங்கே உலோகத்தில் ({M}) d எலக்ட்ரான்கள்: {dn}; இணையாகாதவை: {un}, எனவே காந்தம் அதை <b>ஈர்ப்பதில்லை</b>.","sw.eNP":"இங்கே உலோகத்தில் ({M}) d எலக்ட்ரான்கள்: {dn}; இணையாகாதவை: {un}, எனவே காந்தம் அதை <b>ஈர்க்கிறது</b>.","sw.eNU":"இங்கே உலோகத்தில் ({M}) d எலக்ட்ரான்கள்: {dn}; இணையாகாதவை: {un}, எனவே காந்தம் அதை <b>ஈர்ப்பதில்லை</b>.","sw.clear":"எந்த எலக்ட்ரானும் இடைவெளியைத் தாண்டித் தாவ முடியாது, எனவே இது நிறமற்றது.","sw.jump":"இடைவெளியைத் தாண்டும் எலக்ட்ரான் கொஞ்சம் ஒளியை உறிஞ்சுகிறது; மீதியை நாம் பார்க்கிறோம்: <b>{col}</b>.","sw.isoCt":"இரண்டு NH₃, இரண்டு Cl⁻ <b>பக்கம் பக்கமாக</b> (சிஸ்) அல்லது <b>எதிரெதிராக</b> (டிரான்ஸ்) அமரலாம். அதே பகுதிகள், வேறு வடிவம்: சிஸ் வடிவம் மட்டுமே புற்றுநோய் மருந்தாகச் செயல்படுகிறது.","sw.isoOpt":"மூன்று en வளையங்கள் ஒரு சுழலி போல அமைகின்றன. அதன் <b>கண்ணாடிப் பிம்பத்தை</b> அதன் மேல் சரியாகப் பொருத்த முடியாது, இடது, வலது கைகள் போல: இரண்டு வெவ்வேறு வடிவங்கள்.","sw.isoNat":"இது இயற்கையான வளைய அணைவு; அதன் மாற்றியங்கள் இங்கே காட்டப்படவில்லை.","sw.isoNone":"அதன் ஈனிகள் அனைத்தும் ஒன்றுபோல உள்ளன, எனவே எல்லா அமைப்புகளும் ஒன்றே: <b>மாற்றியங்கள் இல்லை</b>.","sw.charge":"மின்னூட்டச் சரிபார்ப்பு: உலோகம் (x) + ஈனிகள் = முழு அணைவு: x + {sum} = {z}, எனவே உலோகத்தின் மின்னூட்டம் <b>{o}</b>.","sw.donors":"கொடுக்கும் \"கைகளை\" எண்ணுங்கள்: {parts} = <b>{cn}</b>, எனவே வடிவம்: {geo}. அதன் நிறம்: {col}.","sw.haemCO":"கார்பன் மோனாக்சைடு இந்த இரும்பை ஆக்சிஜனை விட இறுக்கமாகப் பிடிக்கிறது, அதனால்தான் CO வாயு அவ்வளவு ஆபத்தானது.","sw.safeLab":"பாதுகாப்பு: பள்ளி ஆய்வகத்தில் மட்டும், ஆசிரியருடன், கண்ணாடி அணிந்து. வீட்டில் ஒருபோதும் வேதிப்பொருள்களைக் கலக்காதீர்கள்.","sw.safeFarm":"பாதுகாப்பு: பண்ணைத் தெளிப்புகளைப் பயிற்சி பெற்ற பெரியவர்கள் கையுறை அணிந்து மட்டுமே கையாள்கிறார்கள்.","sw.tryIso":"முயன்று பாருங்கள்: எல்லா ஈனிகளும் ஒன்றுபோல உள்ள அணைவைத் தேர்ந்தெடுத்து, மாற்றியங்கள் மறைவதைப் பாருங்கள்.","sw.tryPick":"முயன்று பாருங்கள்: மாற்றியங்களைப் பார்க்க [Pt(NH₃)₂Cl₂] அல்லது [Co(en)₃]³⁺ ஐத் தேர்ந்தெடுங்கள்.","sw.tryOther":"முயன்று பாருங்கள்: வேறோர் அணைவைத் தேர்ந்தெடுத்து, வடிவமும் எண்களும் மாறுவதைப் பாருங்கள்.",
  "name":"அணைவுச் சேர்மங்கள்",
  "fsub":"x = உலோகத்தின் ஆக்சிஜனேற்ற நிலை, q<sub>L</sub> = ஒவ்வொரு ஈனியின் மின்சுமை, Q = அணைவின் மின்சுமை, n × d = ஈனிகள் × ஒவ்வொன்றின் கொடையாளி அணுக்கள்; ஒரு மைய உலோக அயனியும் ஈனிகளும்; ஒவ்வொரு ஈனியும் ஒரு தனி இரட்டையைத் தருகிறது (ஈதல் பிணைப்பு); CN = அணைவு எண்; P²⁻ = 4 N கொடையாளிகள் உள்ள தட்டையான போர்பைரின் வளையம்; en = ஈத்தேன்-1,2-டைஅமீன் (2 கொடையாளிகள்)",
  "idea":"அணைவில் ஈனிகள் (தனி எலக்ட்ரான் இரட்டை உள்ள மூலக்கூறுகள் அல்லது அயனிகள்) மைய உலோக அயனியைச் சூழ்கின்றன; ஒவ்வொரு கொடையாளி அணுவும் அதற்கு ஓர் எலக்ட்ரான் இரட்டையைத் தருகிறது. கொடையாளி அணுக்களை எண்ணினால் அணைவு எண் (2, 4 அல்லது 6) கிடைக்கிறது, அதுவே வடிவத்தைத் தீர்மானிக்கிறது. உலோகத்தின் ஆக்சிஜனேற்ற நிலை = அணைவின் மின்சுமை − ஈனிகளின் மின்சுமை.",
  "p.cx":"அணைவு",
  "ex.haem":"🩸 ஹீமோகுளோபின் (பொது)","ex.chl":"🌿 பச்சையம்","ex.lab":"🧪 அடர் நீல தாமிர–அம்மோனியா (ஆய்வகம்)","ex.fixer":"🎞️ புகைப்பட நிலைநிறுத்தி (பொது)",
  "v.cx":"அணைவு","v.m":"மைய உலோகம்","v.lig":"ஈனிகள்","v.sum":"ஈனிகளின் மின்சுமை","v.z":"அணைவின் மின்சுமை","v.geo":"வடிவம்","v.d":"உலோகத்தின் d-எலக்ட்ரான்கள்","v.s":"d-தொகுதி உலோகம் அல்ல","v.col":"நிறம்",
  "t1":"{f}: நடுவில் {m} உள்ளது; ஒவ்வொரு ஈனியும் ({lig}) ஈதல் பிணைப்பின் மூலம் அதற்கு ஒரு தனி இரட்டையைத் தருகிறது.",
  "t2":"ஆக்சிஜனேற்ற நிலை: x + ({sum}) = {z}, எனவே x = {o}. கொடையாளி அணுக்கள்: CN = {cn}, எனவே வடிவம் {g}.",
  "t3":"கேளுங்கள்: ஒரு en மூலக்கூறு உலோகத்தை இரண்டு 'கைகளால்' பிடிக்கிறது, NH₃ ஒன்றால் மட்டும் ஏன்? கொடையாளி அணுக்களை எண்ணுங்கள்: இருமுனை, ஒருமுனை ஈனிகள்.",
  "t4.haem":"ஹீமோகுளோபினில் Fe²⁺ ஒரு தட்டையான போர்பைரின் வளையத்தில் (4 N) அமர்ந்துள்ளது; கீழிருந்து புரதத்தின் ஒரு N பிடிக்கிறது, மேலே O₂ இணைகிறது: CN 6. CO, O₂ ஐவிட வலுவாக Fe²⁺ உடன் இணைகிறது; அதனால்தான் கார்பன் மோனாக்சைடு மிக ஆபத்தானது. பொது அறிவியல் மட்டும்.",
  "t4.chl":"பச்சையம் Mg²⁺ ஐ 4 N கொடையாளிகள் உள்ள அதுபோன்ற தட்டையான வளையத்தில் வைத்துள்ளது. அது சிவப்பு, நீல ஒளியை உறிஞ்சி பச்சையைப் பிரதிபலிக்கிறது: ஒளிச்சேர்க்கையின் முதல் படி.",
  "t4.lab":"பள்ளி ஆய்வகத்தில் வெளிர் நீல காப்பர் சல்பேட்டுடன் அம்மோனியா கரைசல் சேர்த்தால் முதலில் வீழ்படிவு, பின் அடர் நீல [Cu(NH₃)₄]²⁺ கரைசல் உருவாகிறது. பள்ளி ஆய்வகத்தில் மட்டும், ஆசிரியருடன்: வீட்டில் ஒருபோதும் வேதிப்பொருட்களைக் கலக்காதீர்கள்.",
  "t4.fixer":"படச்சுருள் புகைப்படத்தில் நிலைநிறுத்தி (ஹைப்போ, சோடியம் தயோசல்பேட்) பயன்படாத சில்வர் புரோமைடை நிறமற்ற [Ag(S₂O₃)₂]³⁻ அணைவாகக் கரைத்தது; அதனால் படம் ஒளியில் மேலும் மாறவில்லை.",
  "c.cn":"CN = {cn} · {g}","c.metal":"உலோகம்","c.lig":"ஈனிகள்",
  "c.haem":"ஹீமில் Fe²⁺ O₂ ஐ எடுத்துச் செல்கிறது","c.chl":"பச்சையத்தில் Mg²⁺","c.lab":"வெளிர் நீலம் → அடர் நீலம்","c.fixer":"வெள்ளி அணைவாகக் கழுவப்படுகிறது",
  "geo.lin":"நேர்கோட்டு","geo.tet":"நான்முகி","geo.sqp":"சதுரத் தளம்","geo.oct":"எண்முகி","geo.four":"நான்முகி அல்லது சதுரத் தளம்",
  "col.paleblue":"வெளிர் நீலம்","col.deepblue":"அடர் நீலம்","col.none":"நிறமற்றது","col.paleyellow":"வெளிர் மஞ்சள்","col.orange":"ஆரஞ்சு-மஞ்சள்","col.red":"சிவப்பு","col.green":"பச்சை",
  "q1":"பலகையில்: {f}. {m} இன் ஆக்சிஜனேற்ற நிலை, அணைவு எண், வடிவம் ஆகியவற்றைக் காண்க.",
  "s1a":"ஈனிகள்: {lig}; அவற்றின் மின்சுமைகளின் கூட்டுத்தொகை {sum}",
  "q2":"{f} இல் {m} இன் ஆக்சிஜனேற்ற நிலையையும் அணைவு எண்ணையும் காண்க.",
  "q3":"ஒரு உலோக அயனி {n} {l} ஈனிகளைப் பிடிக்கிறது; ஒவ்வொரு {l} உம் {d} கொடையாளி அணு(க்கள்) மூலம் இணைகிறது. அணைவு எண்ணும் வடிவமும் என்ன?",
  "s3b":"CN {cn} → {g}",
  "q4":"{o} நிலையில் உள்ள {m} அயனி {n} {l} ஈனிகளைப் பிடிக்கிறது. அணைவின் வாய்பாட்டை மொத்த மின்சுமையுடன் எழுதுக.",
  "p.vw":"காட்சி",
  "vw.1":"வெர்னர் கொள்கை",
  "vw.2":"படிகப் புலம்",
  "vw.3":"மாற்றியங்கள்",
  "ex.werner":"🧪 வெர்னரின் கோபால்ட் அம்மைன்கள் (செய்முறை)",
  "ex.farm":"🌾 வயலில் நீல காப்பர் தெளிப்பு",
  "ex.cisplatin":"💊 சிஸ்பிளாட்டின், புற்றுநோய் மருந்து (பொது)",
  "t4.werner":"ஆல்ஃபிரெட் வெர்னர் (நோபல் பரிசு 1913) Co⁠Cl₃·6NH₃ சில்வர் நைட்ரேட்டுடன் மூன்று Cl⁻ ஐயும் Ag⁠Cl ஆகத் தருவது ஏன், Co⁠Cl₃·4NH₃ ஒன்றை மட்டும் தருவது ஏன் என விளக்கினார். ஆய்வகத்தில் ஆசிரியரின் செய்முறை மட்டும், கண்ணாடியுடன்: வீட்டில் ஒருபோதும் வேதிப்பொருட்களைக் கலக்காதீர்கள்.",
  "t4.farm":"போர்டோ கலவை (காப்பர் சல்பேட்டும் சுண்ணாம்பும்) திராட்சை, உருளைக்கிழங்கின் மீது பூஞ்சைக்கு எதிராகத் தெளிக்கப்படுகிறது. அதன் நீல நிறம் Cu²⁺ (d⁹) ஆல்: ஒரு d எலக்ட்ரான் ஆரஞ்சு-சிவப்பு ஒளியை உறிஞ்சி t₂g இலிருந்து e_g க்குத் தாவுகிறது; நமக்கு நீலம் தெரிகிறது. வயல் வேதிப்பொருட்களைப் பயிற்சி பெற்ற பெரியவர்களே கையுறையுடன் கையாள்வர்.",
  "t4.cisplatin":"சிஸ்பிளாட்டின், சிஸ்-[Pt(NH₃)₂Cl₂], மருத்துவமனையில் தரப்படும் புற்றுநோய் மருந்து; அது புற்றுநோய் செல்களின் டிஎன்ஏ உடன் இணைகிறது. டிரான்ஸ் மாற்றியம் வேலை செய்யாது: வடிவம் முக்கியம். பொது அறிவியல் மட்டும்.",
  "c.werner":"Ag⁠Cl படிகிறது",
  "c.farm":"Cu²⁺ தெளிப்பு நீலம்",
  "c.cisplatin":"சொட்டு மருந்தில் சிஸ் மாற்றியம்",
  "v.name":"ஐயுபிஏசி பெயர்",
  "v.salt":"சேர்மம் (வெர்னர்)",
  "v.pv":"முதன்மை இணைதிறன்",
  "v.sv":"இரண்டாம் நிலை",
  "v.cfg":"புலத்தில் d-எலக்ட்ரான்கள்",
  "v.un":"இணையாகாத எலக்ட்ரான்கள்",
  "v.hyb":"கலப்பினமாக்கல் (இணைதிறன் பிணைப்பு)",
  "v.iso":"முப்பரிமாண மாற்றியங்கள்",
  "iso.none":"இல்லை (எல்லா ஈனிகளும் ஒன்றே)",
  "iso.ct":"வடிவியல்: சிஸ், டிரான்ஸ்",
  "iso.opt":"ஒளிசுழற்று: d, l (ஆடி பிம்பங்கள்)",
  "iso.nat":"இயற்கை வளைய அணைவு (இங்கு இல்லை)",
  "t5":"{f} இன் ஐயுபிஏசி பெயர்: {n}. முதலில் ஈனிகள் அகர வரிசையில் (டை, ட்ரை, டெட்ரா, ஹெக்சா; அடைப்புக்குறிப் பெயர்களுக்கு முன் பிஸ், ட்ரிஸ்), பின் உலோகம், ரோமன் எண்களில் அதன் ஆக்சிஜனேற்ற நிலை; எதிர்மின் அணைவின் பெயர் -ஏட் இல் முடியும் (ஃபெரேட், அர்ஜென்டேட், குப்ரேட்).",
  "t5n":"{f} பெரிய வளைய ஈனி கொண்ட இயற்கை அணைவு; அதற்குப் பொதுப் பெயரே உண்டு. ஐயுபிஏசி விதிகளை [Co(NH₃)₆]³⁺ இல் பயிற்சி செய்யுங்கள்: ஹெக்சாஅம்மைன்கோபால்ட்(Ⅲ).",
  "t6w":"வெர்னர்: {m} இன் முதன்மை இணைதிறன் {o} (அயனியாகும்: {s} இல் அடைப்புக்கு வெளியே உள்ள {z} Cl⁻), இரண்டாம் நிலை இணைதிறன் {cn} (அடைப்புக்குள் உள்ள ஈனிகள், வெளியில் நிலையானவை). சில்வர் நைட்ரேட்டுடன் வெளியே உள்ள Cl⁻ மட்டுமே வெள்ளை Ag⁠Cl தருகின்றன: ஒரு மோலுக்கு {z} மோல்.",
  "t6wa":"வெர்னர்: {m} இன் முதன்மை இணைதிறன் {o}, இரண்டாம் நிலை இணைதிறன் {cn}. இந்த அணைவு எதிர்மின் அயனி; எனவே {s} இல் {z} K⁺ அயனிகள் அடைப்புக்கு வெளியே உள்ளன; உள்ளே உள்ள ஈனிகள் அயனியாவதில்லை.",
  "t6wn":"வெர்னர்: {m} இன் முதன்மை இணைதிறன் {o}, இரண்டாம் நிலை இணைதிறன் {cn}. அணைவு நடுநிலையானது: அடைப்புக்கு வெளியே அயனிகள் இல்லை ({s}); எனவே இது கிட்டத்தட்ட மின்சாரம் கடத்தாது, சில்வர் நைட்ரேட்டுடன் வீழ்படிவு தராது.",
  "t7w":"வெர்னரின் கோட்பாடுகள்: இரண்டாம் நிலை இணைதிறன் அணைவு எண்ணுக்குச் சமம், அது குறிப்பிட்ட திசைகளில் அமையும் (எண்முகி, சதுரத் தளம், நான்முகி); முதன்மை இணைதிறனை அணைவுக் கோளத்துக்கு வெளியே உள்ள அயனிகள் நிறைவு செய்கின்றன. Co⁠Cl₃·6NH₃, ·5NH₃, ·4NH₃ (3, 2, 1 கட்டற்ற Cl⁻) சில்வர் நைட்ரேட் சோதனைகளும் கடத்துத்திறனும் இதை நிரூபித்தன.",
  "t6c":"படிகப் புலம்: {fs} ஈனிகளுடன் d{d} அயனி, {g} புலத்தில் → {cfg}. இணையாகாத எலக்ட்ரான்கள் n = {n}, μ = √(n(n + 2)) = {mu} BM; எனவே இது {pm}. இணைதிறன் பிணைப்புப் படம்: {h} கலப்பினமாக்கல்.",
  "t6cn":"{m} இல் d எலக்ட்ரான்கள் இல்லை; எனவே படிகப் புலப் பிளவும் இல்லை, d–d நிறமும் இல்லை; பச்சையத்தின் பச்சை அதன் பெரிய வளையத்தால் வருகிறது.",
  "t7c":"நிறமாலை வேதி வரிசை: I⁻ < Br⁻ < Cl⁻ < F⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. வலிய புல ஈனிகள் பெரிய Δₒ தருகின்றன; எனவே எலக்ட்ரான்கள் t₂g இல் இணைகின்றன (தாழ் சுழற்சி); மென் புல ஈனிகள் சிறிய Δₒ தருகின்றன (உயர் சுழற்சி). CF⁠SE = (−0.4 × t₂g எலக்ட்ரான்கள் + 0.6 × e_g எலக்ட்ரான்கள்) Δₒ. d–d தாவல் ஒரு நிறத்தை உறிஞ்சுகிறது, மீதி நமக்குத் தெரிகிறது: இங்கு {col}.",
  "t6i.none":"{f}: அதன் ஈனிகள் எல்லாம் ஒன்றே; எனவே ஒவ்வொரு அமைப்பும் ஒன்றுதான்: வடிவியல், ஒளிசுழற்று மாற்றியங்கள் இல்லை. மாற்றியங்களுக்கு வேறுபட்ட ஈனிகள் (MA₄B₂, MA₂B₂) அல்லது கீலேட் வளையங்கள் (M(AA)₃) வேண்டும்.",
  "t6i.ct":"{f} சதுரத் தள MA₂B₂: இரண்டு Cl அருகருகே (சிஸ், 90°) அல்லது எதிரெதிரே (டிரான்ஸ், 180°) இருக்கலாம். இந்த வடிவியல் மாற்றியங்கள் வேறுபட்டு நடந்துகொள்கின்றன: சிஸ் புற்றுநோய் எதிர்ப்பு மருந்து சிஸ்பிளாட்டின்; டிரான்ஸ் அல்ல.",
  "t6i.opt":"{f} இல் விசிறி போல மூன்று en வளையங்கள் உள்ளன. அதன் ஆடி பிம்பம் அதன் மேல் பொருந்தாது; எனவே அதற்கு இரண்டு ஒளிசுழற்று மாற்றியங்கள் (d, l) உண்டு; அவை தள முனைவுற்ற ஒளியை எதிர் திசைகளில் சுழற்றுகின்றன.",
  "t6i.nat":"{f} ஒரு பெரிய தட்டையான வளையத்தால் பிடிக்கப்பட்டுள்ளது; அதன் மாற்றியங்கள் இந்த நிலையில் படிக்கப்படுவதில்லை.",
  "t7i":"அமைப்பு மாற்றியங்களில் பிணைப்புகள் வேறு: அயனியாதல் ([Co(NH₃)₅(SO₄)]Br, [Co(NH₃)₅Br]SO₄), இணைப்பு (–NO₂ அல்லது –O⁠NO), நீரேற்ற (Cr⁠Cl₃·6H₂O: ஊதா, பச்சை வடிவங்கள்), அணைவு ([Co(NH₃)₆][Cr(CN)₆], [Cr(NH₃)₆][Co(CN)₆]). முப்பரிமாண மாற்றியங்களில் பிணைப்புகள் அதே, அமைப்பு வேறு: வடிவியல், ஒளிசுழற்று.",
  "fs.1":"வலிய புல",
  "fs.0":"மென் புல",
  "pm.1":"பாரா காந்தத்தன்மை",
  "pm.0":"டயா காந்தத்தன்மை",
  "c.sv":"இரண்டாம் நிலை இணைதிறன் = CN = {cn}",
  "c.noion":"வெளியே அயனி இல்லை",
  "c.pv":"முதன்மை இணைதிறன் {o}",
  "c.agcl":"ஒரு வாய்பாட்டு அலகுக்கு {n} Ag⁠Cl ↓",
  "c.nod":"{m}: d எலக்ட்ரான் இல்லை",
  "c.free":"கட்டற்ற அயனி",
  "c.big":"வலிய புலம்: பெரிய Δₒ",
  "c.small":"மென் புலம்: சிறிய Δ",
  "c.hyb":"இணைதிறன் பிணைப்பு: {h}",
  "c.spec":"நிறமாலை வேதி வரிசை: மென் → வலிய",
  "c.mirror":"அணைவு  |  ஆடி பிம்பம்",
  "ci.none":"பிம்பத்துடன் ஒன்றே",
  "ci.ct":"சிஸ், டிரான்ஸ் சாத்தியம்",
  "ci.opt":"பிம்பங்கள் வேறு: ஒளிசுழற்று",
  "ci.nat":"இயற்கை வளைய அணைவு",
  "c.cis":"சிஸ்",
  "c.trans":"டிரான்ஸ்",
  "nm.nat":"(இயற்கை அணைவு: பொதுப் பெயர் மட்டும்)",
  "q5":"{f} இன் ஐயுபிஏசி பெயரை எழுதுக.",
  "s5a":"அணைவு எதிர்மின் அயனி; எனவே உலோகப் பெயர் -ஏட் இல் முடியும்.",
  "s5c":"அணைவு நேர்மின் அயனி அல்லது நடுநிலை; எனவே உலோகம் தன் வழக்கமான பெயரை வைத்திருக்கும்.",
  "s5b":"ஈனிகள் அகர வரிசையில் டை, ட்ரை, டெட்ரா, ஹெக்சா உடன், பின் உலோகம், பின் ரோமன் எண்களில் ஆக்சிஜனேற்ற நிலை.",
  "q6":"ஆசிரியரின் ஆய்வகச் செய்முறையில் {co}·{x}NH₃ இன் {m} மோலுடன் மிகுதியான {ag} சேர்த்தால் {agcl} {n} மோல் கிடைக்கிறது. அதன் வெர்னர் வாய்பாட்டை எழுதுக.",
  "s6a":"ஒரு வாய்பாட்டு அலகுக்கு {n} Cl⁻ அடைப்புக்கு வெளியே (முதன்மை இணைதிறன்): அவை {agcl} தருகின்றன",
  "s6b":"CN = 6: அடைப்புக்குள் {x} NH₃, {c} Cl (இரண்டாம் நிலை இணைதிறன்)",
  "a6":"{n} அயனியாகும் Cl⁻",
  "q7":"{f}: {m} {o} நிலையில் உள்ளது, ஈனிகள் {fs} வகை. இணையாகாத எலக்ட்ரான்கள் எத்தனை, காந்தத் திருப்புத்திறன் எவ்வளவு, எந்தக் கலப்பினமாக்கல்?",
  "q8":"{f} க்கு எத்தனை முப்பரிமாண மாற்றியங்கள் உள்ளன, எந்த வகை?",
  "s8.ct":"MA₄B₂ அல்லது MA₂B₂: இரண்டு B சிஸ் (90°) அல்லது டிரான்ஸ் (180°) ஆக இருக்கலாம்",
  "s8.opt":"M(AA)₃: மூன்று கீலேட் வளையங்கள்; ஆடி பிம்பம் மேலே பொருந்தாது → d, l",
  "s8.both":"M(AA)₂B₂: டிரான்ஸுக்கு ஆடித் தளம் உண்டு; சிஸ் கைரல் → சிஸ்-d, சிஸ்-l, டிரான்ஸ்",
  "s8.fm":"MA₃B₃: ஃபாக் (மூன்று ஒரே முகத்தில்), மெர் (மூன்று நடுக்கோட்டைச் சுற்றி)",
  "s8n":"மொத்தம் = {n}",
  "a8.ct":"{n}: சிஸ், டிரான்ஸ்",
  "a8.opt":"{n}: d, l (ஒளிசுழற்று)",
  "a8.both":"{n}: சிஸ்-d, சிஸ்-l, டிரான்ஸ்",
  "a8.fm":"{n}: ஃபாக், மெர்",
  "pre.2":"டை",
  "pre.3":"ட்ரை",
  "pre.4":"டெட்ரா",
  "pre.5":"பென்டா",
  "pre.6":"ஹெக்சா",
  "bis.2":"பிஸ்",
  "bis.3":"ட்ரிஸ்",
  "lg.nh3":"அம்மைன்",
  "lg.h2o":"அக்வா",
  "lg.co":"கார்பனைல்",
  "lg.cl":"குளோரிடோ",
  "lg.cn":"சயனிடோ",
  "lg.en":"ஈத்தேன்-1,2-டைஅமீன்",
  "lg.c2o4":"ஆக்சலேட்டோ",
  "lg.s2o3":"தயோசல்பேட்டோ",
  "m.Cu":"காப்பர்",
  "m.Ag":"சில்வர்",
  "m.Fe":"அயர்ன்",
  "m.Co":"கோபால்ட்",
  "m.Ni":"நிக்கல்",
  "m.Cr":"குரோமியம்",
  "m.Zn":"ஜிங்க்",
  "m.Pt":"பிளாட்டினம்",
  "ma.Cu":"குப்ரேட்",
  "ma.Ag":"அர்ஜென்டேட்",
  "ma.Fe":"ஃபெரேட்",
  "ma.Co":"கோபால்டேட்",
  "ma.Ni":"நிக்கலேட்",
  "ma.Cr":"குரோமேட்",
  "ma.Zn":"ஜிங்கேட்",
  "ma.Pt":"பிளாட்டினேட்",
  "rn.0":"0",
  "rn.1":"Ⅰ",
  "rn.2":"Ⅱ",
  "rn.3":"Ⅲ",
  "rn.4":"Ⅳ"
 },
 kn:{
  "sw.st_haem":"ನಿಮ್ಮ ರಕ್ತದ ಹೀಮೋಗ್ಲೋಬಿನ್ ಒಂದು ಕಬ್ಬಿಣದ ಅಯಾನಿನ ಮೇಲೆ ಆಮ್ಲಜನಕವನ್ನು ಸಾಗಿಸುತ್ತದೆ.","sw.st_chl":"ಎಲೆಗಳ ಹಸಿರು ಬಣ್ಣವಾದ ಪತ್ರಹರಿತ್ತು ಒಂದು ಮೆಗ್ನೀಸಿಯಂ ಅಯಾನನ್ನು ಹಿಡಿದಿರುತ್ತದೆ.","sw.st_lab":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಅಮೋನಿಯಾ ತಿಳಿ ನೀಲಿ ತಾಮ್ರದ ದ್ರಾವಣವನ್ನು ಗಾಢ ನೀಲಿಯಾಗಿಸುತ್ತದೆ.","sw.st_fixer":"ಹಳೆಯ ಫೋಟೋ \"ಫಿಕ್ಸರ್\" ಫಿಲ್ಮ್‌ನಿಂದ ಬಳಕೆಯಾಗದ ಬೆಳ್ಳಿಯನ್ನು ತೊಳೆದು ತೆಗೆಯುತ್ತಿತ್ತು.","sw.st_werner":"ಆಲ್ಫ್ರೆಡ್ ವರ್ನರ್ ಕೋಬಾಲ್ಟ್ ಮತ್ತು ಅಮೋನಿಯಾದ ಸಂಯುಕ್ತಗಳನ್ನು ವಿವರಿಸಿದರು.","sw.st_farm":"ನೀಲಿ ತಾಮ್ರದ ಸಿಂಪಡಣೆ ದ್ರಾಕ್ಷಿಯನ್ನು ಶಿಲೀಂಧ್ರದಿಂದ ರಕ್ಷಿಸುತ್ತದೆ.","sw.st_cisplatin":"ಸಿಸ್‌ಪ್ಲಾಟಿನ್ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಕೊಡುವ ಕ್ಯಾನ್ಸರ್ ಔಷಧಿ.","sw.board":"ಫಲಕ ತೋರಿಸುವುದು: {f}. ಮಧ್ಯದಲ್ಲಿ ಲೋಹದ ಅಯಾನ್ {M}, ಅದರ ಸುತ್ತ ಲಿಗ್ಯಾಂಡ್‌ಗಳು: {ligs}.","sw.boardP":"ಫಲಕ ತೋರಿಸುವುದು: {f}. ಮಧ್ಯದಲ್ಲಿ ಲೋಹದ ಅಯಾನ್ {M}, ಅದರ ಸುತ್ತ ಲಿಗ್ಯಾಂಡ್‌ಗಳು: {ligs} (P²⁻ ಎಂಬುದು 4 ಕೈಗಳಿಂದ ಹಿಡಿಯುವ ಚಪ್ಪಟೆ ಉಂಗುರ).","sw.idea":"<b>ಸಂಕೀರ್ಣ</b>ದಲ್ಲಿ <b>ಲಿಗ್ಯಾಂಡ್‌ಗಳು</b> ಎಂಬ ಅಣುಗಳು ಅಥವಾ ಅಯಾನುಗಳು ಒಂದು ಲೋಹದ ಅಯಾನಿನ ಸುತ್ತ ಗುಂಪುಗೂಡುತ್ತವೆ; ಪ್ರತಿಯೊಂದೂ ಅದಕ್ಕೆ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಯನ್ನು ಕೊಡುತ್ತದೆ, ಚೆಂಡನ್ನು ಹಿಡಿದ ಕೈಗಳಂತೆ.","sw.werner":"ವರ್ನರ್ ಅವರ ವಿಚಾರ: ಚೌಕ ಆವರಣದ ಒಳಗಿನ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಬಿಗಿಯಾಗಿ ಹಿಡಿಯಲ್ಪಟ್ಟಿರುತ್ತವೆ. ಆವರಣದ ಹೊರಗಿನ ಅಯಾನುಗಳು ನೀರಿನಲ್ಲಿ ಸ್ವತಂತ್ರವಾಗಿ ತೇಲುತ್ತವೆ.","sw.saltPos1":"ಈ ಲವಣದಲ್ಲಿ ({s}) ಹೊರಗಿರುವ Cl⁻ ಅಯಾನುಗಳ ಸಂಖ್ಯೆ: {z}. ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ನಿಖರವಾಗಿ ಅವನ್ನೇ ಬಿಳಿ ಘನ AgCl ಆಗಿ ಬದಲಿಸುತ್ತದೆ; ಒಳಗಿನವು ಅಲುಗಾಡುವುದಿಲ್ಲ.","sw.saltPosN":"ಈ ಲವಣದಲ್ಲಿ ({s}) ಹೊರಗಿರುವ Cl⁻ ಅಯಾನುಗಳ ಸಂಖ್ಯೆ: {z}. ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ನಿಖರವಾಗಿ ಅವನ್ನೇ ಬಿಳಿ ಘನ AgCl ಆಗಿ ಬದಲಿಸುತ್ತದೆ; ಒಳಗಿನವು ಅಲುಗಾಡುವುದಿಲ್ಲ.","sw.saltNeg1":"ಸಂಕೀರ್ಣ ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಈ ಸಂಯುಕ್ತದಲ್ಲಿ ({s}) ಆವರಣದ ಹೊರಗಿರುವ K⁺ ಅಯಾನುಗಳ ಸಂಖ್ಯೆ: {z}. ಒಳಗಿನ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಎಂದಿಗೂ ಸಡಿಲವಾಗುವುದಿಲ್ಲ.","sw.saltNegN":"ಸಂಕೀರ್ಣ ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಈ ಸಂಯುಕ್ತದಲ್ಲಿ ({s}) ಆವರಣದ ಹೊರಗಿರುವ K⁺ ಅಯಾನುಗಳ ಸಂಖ್ಯೆ: {z}. ಒಳಗಿನ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಎಂದಿಗೂ ಸಡಿಲವಾಗುವುದಿಲ್ಲ.","sw.saltZero":"ಸಂಕೀರ್ಣಕ್ಕೆ ಆವೇಶವಿಲ್ಲ, ಆದ್ದರಿಂದ ಹೊರಗೆ ಅಯಾನುಗಳಿಲ್ಲ: ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನೊಂದಿಗೆ ಬಿಳಿ ಘನ ಉಂಟಾಗುವುದಿಲ್ಲ.","sw.noD":"ಈ ಲೋಹದಲ್ಲಿ ({M}) d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಏನನ್ನೂ ವಿಭಜಿಸಲಾರವು: ಲೋಹದಿಂದ ಬಣ್ಣವಿಲ್ಲ. ಹಸಿರು ಬಣ್ಣ ದೊಡ್ಡ ಉಂಗುರದಿಂದ ಬರುತ್ತದೆ.","sw.splitStrong":"ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಲೋಹದ 5 d \"ಕೋಣೆ\"ಗಳನ್ನು (ಕಕ್ಷಕಗಳನ್ನು) ಒಂದು ಕೆಳಗಿನ ಮತ್ತು ಒಂದು ಮೇಲಿನ ಗುಂಪಾಗಿ ವಿಭಜಿಸುತ್ತವೆ. ಈ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಪ್ರಬಲ: ದೊಡ್ಡ ಅಂತರ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕೆಳಗೇ ಜೋಡಿಯಾಗುತ್ತವೆ.","sw.splitWeak":"ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಲೋಹದ 5 d \"ಕೋಣೆ\"ಗಳನ್ನು (ಕಕ್ಷಕಗಳನ್ನು) ಒಂದು ಕೆಳಗಿನ ಮತ್ತು ಒಂದು ಮೇಲಿನ ಗುಂಪಾಗಿ ವಿಭಜಿಸುತ್ತವೆ. ಈ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ದುರ್ಬಲ: ಚಿಕ್ಕ ಅಂತರ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹರಡಿಕೊಳ್ಳುತ್ತವೆ.","sw.e1P":"ಇಲ್ಲಿ ಲೋಹದಲ್ಲಿ ({M}) d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {dn}; ಜೋಡಿಯಾಗದವು: {un}, ಆದ್ದರಿಂದ ಆಯಸ್ಕಾಂತ ಅದನ್ನು <b>ಸೆಳೆಯುತ್ತದೆ</b>.","sw.e1U":"ಇಲ್ಲಿ ಲೋಹದಲ್ಲಿ ({M}) d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {dn}; ಜೋಡಿಯಾಗದವು: {un}, ಆದ್ದರಿಂದ ಆಯಸ್ಕಾಂತ ಅದನ್ನು <b>ಸೆಳೆಯುವುದಿಲ್ಲ</b>.","sw.eNP":"ಇಲ್ಲಿ ಲೋಹದಲ್ಲಿ ({M}) d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {dn}; ಜೋಡಿಯಾಗದವು: {un}, ಆದ್ದರಿಂದ ಆಯಸ್ಕಾಂತ ಅದನ್ನು <b>ಸೆಳೆಯುತ್ತದೆ</b>.","sw.eNU":"ಇಲ್ಲಿ ಲೋಹದಲ್ಲಿ ({M}) d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {dn}; ಜೋಡಿಯಾಗದವು: {un}, ಆದ್ದರಿಂದ ಆಯಸ್ಕಾಂತ ಅದನ್ನು <b>ಸೆಳೆಯುವುದಿಲ್ಲ</b>.","sw.clear":"ಯಾವ ಎಲೆಕ್ಟ್ರಾನ್ ಕೂಡ ಅಂತರವನ್ನು ದಾಟಿ ಜಿಗಿಯಲಾರದು, ಆದ್ದರಿಂದ ಇದು ಬಣ್ಣರಹಿತ.","sw.jump":"ಅಂತರವನ್ನು ದಾಟಿ ಜಿಗಿಯುವ ಎಲೆಕ್ಟ್ರಾನ್ ಸ್ವಲ್ಪ ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ; ಉಳಿದದ್ದು ನಮಗೆ ಕಾಣುತ್ತದೆ: <b>{col}</b>.","sw.isoCt":"ಎರಡು NH₃ ಮತ್ತು ಎರಡು Cl⁻ <b>ಅಕ್ಕಪಕ್ಕ</b> (ಸಿಸ್) ಅಥವಾ <b>ಎದುರುಬದುರು</b> (ಟ್ರಾನ್ಸ್) ಕೂರಬಹುದು. ಅದೇ ಭಾಗಗಳು, ಬೇರೆ ಆಕಾರ: ಸಿಸ್ ರೂಪ ಮಾತ್ರ ಕ್ಯಾನ್ಸರ್ ಔಷಧಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.isoOpt":"ಮೂರು en ಉಂಗುರಗಳು ಒಂದು ಪ್ರೊಪೆಲ್ಲರ್‌ನಂತೆ ರೂಪುಗೊಳ್ಳುತ್ತವೆ. ಅದರ <b>ಕನ್ನಡಿ ಬಿಂಬ</b>ವನ್ನು ಅದರ ಮೇಲೆ ನಿಖರವಾಗಿ ಇಡಲಾಗದು, ಎಡ ಮತ್ತು ಬಲ ಕೈಗಳಂತೆ: ಎರಡು ಬೇರೆ ರೂಪಗಳು.","sw.isoNat":"ಇದು ನೈಸರ್ಗಿಕ ಉಂಗುರ ಸಂಕೀರ್ಣ; ಅದರ ಸಮಾಂಗಿಗಳನ್ನು ಇಲ್ಲಿ ತೋರಿಸಿಲ್ಲ.","sw.isoNone":"ಅದರ ಎಲ್ಲಾ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಒಂದೇ ರೀತಿ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಜೋಡಣೆಯೂ ಒಂದೇ: <b>ಸಮಾಂಗಿಗಳಿಲ್ಲ</b>.","sw.charge":"ಆವೇಶ ಪರಿಶೀಲನೆ: ಲೋಹ (x) + ಲಿಗ್ಯಾಂಡ್‌ಗಳು = ಇಡೀ ಸಂಕೀರ್ಣ: x + {sum} = {z}, ಆದ್ದರಿಂದ ಲೋಹದ ಆವೇಶ <b>{o}</b>.","sw.donors":"ದಾನಿ \"ಕೈ\"ಗಳನ್ನು ಎಣಿಸಿ: {parts} = <b>{cn}</b>, ಆದ್ದರಿಂದ ಆಕಾರ: {geo}. ಅದರ ಬಣ್ಣ: {col}.","sw.haemCO":"ಕಾರ್ಬನ್ ಮೊನಾಕ್ಸೈಡ್ ಈ ಕಬ್ಬಿಣವನ್ನು ಆಮ್ಲಜನಕಕ್ಕಿಂತಲೂ ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತದೆ, ಅದಕ್ಕೇ CO ಅನಿಲ ಅಷ್ಟು ಅಪಾಯಕಾರಿ.","sw.safeLab":"ಸುರಕ್ಷತೆ: ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾತ್ರ, ಶಿಕ್ಷಕರೊಂದಿಗೆ, ಕನ್ನಡಕ ಧರಿಸಿ. ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ರಾಸಾಯನಿಕಗಳನ್ನು ಬೆರೆಸಬೇಡಿ.","sw.safeFarm":"ಸುರಕ್ಷತೆ: ಕೃಷಿ ಸಿಂಪಡಣೆಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ವಯಸ್ಕರು ಕೈಗವಸು ಧರಿಸಿ ಮಾತ್ರ ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.tryIso":"ಪ್ರಯತ್ನಿಸಿ: ಎಲ್ಲಾ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಒಂದೇ ರೀತಿ ಇರುವ ಸಂಕೀರ್ಣವನ್ನು ಆರಿಸಿ, ಸಮಾಂಗಿಗಳು ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryPick":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಾಂಗಿಗಳನ್ನು ನೋಡಲು [Pt(NH₃)₂Cl₂] ಅಥವಾ [Co(en)₃]³⁺ ಆರಿಸಿ.","sw.tryOther":"ಪ್ರಯತ್ನಿಸಿ: ಇನ್ನೊಂದು ಸಂಕೀರ್ಣವನ್ನು ಆರಿಸಿ, ಆಕಾರ ಮತ್ತು ಸಂಖ್ಯೆಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಮನ್ವಯ ಸಂಯುಕ್ತಗಳು",
  "fsub":"x = ಲೋಹದ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ, q<sub>L</sub> = ಪ್ರತಿ ಲಿಗ್ಯಾಂಡಿನ ಆವೇಶ, Q = ಸಂಕೀರ್ಣದ ಆವೇಶ, n × d = ಲಿಗ್ಯಾಂಡ್‌ಗಳು × ಪ್ರತಿಯೊಂದರ ದಾನಿ ಪರಮಾಣುಗಳು; ಒಂದು ಕೇಂದ್ರ ಲೋಹದ ಅಯಾನು ಮತ್ತು ಲಿಗ್ಯಾಂಡ್‌ಗಳು; ಪ್ರತಿ ಲಿಗ್ಯಾಂಡ್ ಒಂದು ಏಕಾಂಗಿ ಜೋಡಿಯನ್ನು ಕೊಡುತ್ತದೆ (ಸಮನ್ವಯ ಬಂಧ); CN = ಸಮನ್ವಯ ಸಂಖ್ಯೆ; P²⁻ = 4 N ದಾನಿಗಳಿರುವ ಚಪ್ಪಟೆ ಪೋರ್ಫಿರಿನ್ ಉಂಗುರ; en = ಈಥೇನ್-1,2-ಡೈಅಮೀನ್ (2 ದಾನಿಗಳು)",
  "idea":"ಸಂಕೀರ್ಣದಲ್ಲಿ ಲಿಗ್ಯಾಂಡ್‌ಗಳು (ಏಕಾಂಗಿ ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ಇರುವ ಅಣುಗಳು ಅಥವಾ ಅಯಾನುಗಳು) ಕೇಂದ್ರ ಲೋಹದ ಅಯಾನನ್ನು ಸುತ್ತುವರಿಯುತ್ತವೆ; ಪ್ರತಿ ದಾನಿ ಪರಮಾಣು ಅದಕ್ಕೆ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ಕೊಡುತ್ತದೆ. ದಾನಿ ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸಿದರೆ ಸಮನ್ವಯ ಸಂಖ್ಯೆ (2, 4 ಅಥವಾ 6) ಸಿಗುತ್ತದೆ, ಅದೇ ಆಕಾರವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಲೋಹದ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ = ಸಂಕೀರ್ಣದ ಆವೇಶ − ಲಿಗ್ಯಾಂಡ್‌ಗಳ ಆವೇಶ.",
  "p.cx":"ಸಂಕೀರ್ಣ",
  "ex.haem":"🩸 ಹಿಮೋಗ್ಲೋಬಿನ್ (ಸಾಮಾನ್ಯ)","ex.chl":"🌿 ಪತ್ರಹರಿತ್ತು","ex.lab":"🧪 ಗಾಢ ನೀಲಿ ತಾಮ್ರ–ಅಮೋನಿಯ (ಪ್ರಯೋಗಾಲಯ)","ex.fixer":"🎞️ ಛಾಯಾಚಿತ್ರ ಸ್ಥಿರಕಾರಿ (ಸಾಮಾನ್ಯ)",
  "v.cx":"ಸಂಕೀರ್ಣ","v.m":"ಕೇಂದ್ರ ಲೋಹ","v.lig":"ಲಿಗ್ಯಾಂಡ್‌ಗಳು","v.sum":"ಲಿಗ್ಯಾಂಡ್‌ಗಳ ಆವೇಶ","v.z":"ಸಂಕೀರ್ಣದ ಆವೇಶ","v.geo":"ಆಕಾರ","v.d":"ಲೋಹದ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.s":"d-ಖಂಡದ ಲೋಹವಲ್ಲ","v.col":"ಬಣ್ಣ",
  "t1":"{f}: ಮಧ್ಯದಲ್ಲಿ {m} ಇದೆ; ಪ್ರತಿ ಲಿಗ್ಯಾಂಡ್ ({lig}) ಸಮನ್ವಯ ಬಂಧದ ಮೂಲಕ ಅದಕ್ಕೆ ಒಂದು ಏಕಾಂಗಿ ಜೋಡಿ ಕೊಡುತ್ತದೆ.",
  "t2":"ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ: x + ({sum}) = {z}, ಆದ್ದರಿಂದ x = {o}. ದಾನಿ ಪರಮಾಣುಗಳು: CN = {cn}, ಆದ್ದರಿಂದ ಆಕಾರ {g}.",
  "t3":"ಕೇಳಿ: ಒಂದು en ಅಣು ಲೋಹವನ್ನು ಎರಡು 'ಕೈ'ಗಳಿಂದ ಏಕೆ ಹಿಡಿಯುತ್ತದೆ, NH₃ ಒಂದರಿಂದಲೇ ಏಕೆ? ದಾನಿ ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸಿ: ದ್ವಿದಂತ ಮತ್ತು ಏಕದಂತ ಲಿಗ್ಯಾಂಡ್‌ಗಳು.",
  "t4.haem":"ಹಿಮೋಗ್ಲೋಬಿನ್‌ನಲ್ಲಿ Fe²⁺ ಚಪ್ಪಟೆ ಪೋರ್ಫಿರಿನ್ ಉಂಗುರದಲ್ಲಿ (4 N) ಕುಳಿತಿದೆ; ಕೆಳಗಿನಿಂದ ಪ್ರೋಟೀನಿನ ಒಂದು N ಹಿಡಿಯುತ್ತದೆ, ಮೇಲೆ O₂ ಸೇರುತ್ತದೆ: CN 6. CO, O₂ ಗಿಂತ ಬಲವಾಗಿ Fe²⁺ ಗೆ ಸೇರುತ್ತದೆ; ಅದಕ್ಕೇ ಕಾರ್ಬನ್ ಮೊನಾಕ್ಸೈಡ್ ತುಂಬಾ ಅಪಾಯಕಾರಿ. ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ.",
  "t4.chl":"ಪತ್ರಹರಿತ್ತು Mg²⁺ ಅನ್ನು 4 N ದಾನಿಗಳಿರುವ ಅಂತಹದೇ ಚಪ್ಪಟೆ ಉಂಗುರದಲ್ಲಿ ಹಿಡಿದಿಡುತ್ತದೆ. ಅದು ಕೆಂಪು ಮತ್ತು ನೀಲಿ ಬೆಳಕನ್ನು ಹೀರಿ ಹಸಿರನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ: ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಮೊದಲ ಹೆಜ್ಜೆ.",
  "t4.lab":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ತಿಳಿ ನೀಲಿ ಕಾಪರ್ ಸಲ್ಫೇಟ್‌ಗೆ ಅಮೋನಿಯ ದ್ರಾವಣ ಸೇರಿಸಿದಾಗ ಮೊದಲು ಅವಕ್ಷೇಪ, ನಂತರ ಗಾಢ ನೀಲಿ [Cu(NH₃)₄]²⁺ ದ್ರಾವಣ ಉಂಟಾಗುತ್ತದೆ. ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾತ್ರ, ಶಿಕ್ಷಕರೊಂದಿಗೆ: ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ರಾಸಾಯನಿಕಗಳನ್ನು ಬೆರೆಸಬೇಡಿ.",
  "t4.fixer":"ಫಿಲ್ಮ್ ಛಾಯಾಗ್ರಹಣದಲ್ಲಿ ಸ್ಥಿರಕಾರಿ (ಹೈಪೋ, ಸೋಡಿಯಂ ಥಯೋಸಲ್ಫೇಟ್) ಬಳಸದ ಸಿಲ್ವರ್ ಬ್ರೋಮೈಡ್ ಅನ್ನು ಬಣ್ಣರಹಿತ [Ag(S₂O₃)₂]³⁻ ಸಂಕೀರ್ಣವಾಗಿ ಕರಗಿಸುತ್ತಿತ್ತು; ಹೀಗಾಗಿ ಚಿತ್ರ ಬೆಳಕಿನಲ್ಲಿ ಮತ್ತೆ ಬದಲಾಗುತ್ತಿರಲಿಲ್ಲ.",
  "c.cn":"CN = {cn} · {g}","c.metal":"ಲೋಹ","c.lig":"ಲಿಗ್ಯಾಂಡ್‌ಗಳು",
  "c.haem":"ಹೀಮ್‌ನ Fe²⁺ O₂ ಹೊತ್ತೊಯ್ಯುತ್ತದೆ","c.chl":"ಪತ್ರಹರಿತ್ತಿನಲ್ಲಿ Mg²⁺","c.lab":"ತಿಳಿ ನೀಲಿ → ಗಾಢ ನೀಲಿ","c.fixer":"ಬೆಳ್ಳಿ ಸಂಕೀರ್ಣವಾಗಿ ತೊಳೆಯಲ್ಪಡುತ್ತದೆ",
  "geo.lin":"ರೇಖೀಯ","geo.tet":"ಚತುರ್ಮುಖೀಯ","geo.sqp":"ಚೌಕ ಸಮತಲ","geo.oct":"ಅಷ್ಟಮುಖೀಯ","geo.four":"ಚತುರ್ಮುಖೀಯ ಅಥವಾ ಚೌಕ ಸಮತಲ",
  "col.paleblue":"ತಿಳಿ ನೀಲಿ","col.deepblue":"ಗಾಢ ನೀಲಿ","col.none":"ಬಣ್ಣರಹಿತ","col.paleyellow":"ತಿಳಿ ಹಳದಿ","col.orange":"ಕಿತ್ತಳೆ-ಹಳದಿ","col.red":"ಕೆಂಪು","col.green":"ಹಸಿರು",
  "q1":"ಫಲಕದಲ್ಲಿ: {f}. {m} ನ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ, ಸಮನ್ವಯ ಸಂಖ್ಯೆ ಮತ್ತು ಆಕಾರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಲಿಗ್ಯಾಂಡ್‌ಗಳು: {lig}; ಅವುಗಳ ಆವೇಶಗಳ ಮೊತ್ತ {sum}",
  "q2":"{f} ನಲ್ಲಿ {m} ನ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ ಮತ್ತು ಸಮನ್ವಯ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಲೋಹದ ಅಯಾನು {n} {l} ಲಿಗ್ಯಾಂಡ್‌ಗಳನ್ನು ಹಿಡಿದಿದೆ; ಪ್ರತಿ {l} {d} ದಾನಿ ಪರಮಾಣು(ಗಳ) ಮೂಲಕ ಸೇರುತ್ತದೆ. ಸಮನ್ವಯ ಸಂಖ್ಯೆ ಮತ್ತು ಸಂಭವನೀಯ ಆಕಾರ ಏನು?",
  "s3b":"CN {cn} → {g}",
  "q4":"{o} ಸ್ಥಿತಿಯ {m} ಅಯಾನು {n} {l} ಲಿಗ್ಯಾಂಡ್‌ಗಳನ್ನು ಹಿಡಿದಿದೆ. ಸಂಕೀರ್ಣದ ಸೂತ್ರವನ್ನು ಒಟ್ಟು ಆವೇಶದೊಂದಿಗೆ ಬರೆಯಿರಿ.",
  "p.vw":"ನೋಟ",
  "vw.1":"ವರ್ನರ್ ಸಿದ್ಧಾಂತ",
  "vw.2":"ಸ್ಫಟಿಕ ಕ್ಷೇತ್ರ",
  "vw.3":"ಸಮಾಂಗಿಗಳು",
  "ex.werner":"🧪 ವರ್ನರ್‌ನ ಕೋಬಾಲ್ಟ್ ಅಮ್ಮೀನ್‌ಗಳು (ಪ್ರದರ್ಶನ)",
  "ex.farm":"🌾 ಹೊಲದಲ್ಲಿ ನೀಲಿ ತಾಮ್ರ ಸಿಂಪಡಣೆ",
  "ex.cisplatin":"💊 ಸಿಸ್‌ಪ್ಲಾಟಿನ್, ಕ್ಯಾನ್ಸರ್ ಔಷಧ (ಸಾಮಾನ್ಯ)",
  "t4.werner":"ಆಲ್ಫ್ರೆಡ್ ವರ್ನರ್ (ನೊಬೆಲ್ ಪ್ರಶಸ್ತಿ 1913) Co⁠Cl₃·6NH₃ ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನೊಂದಿಗೆ ಮೂರೂ Cl⁻ ಅನ್ನು Ag⁠Cl ಆಗಿ ಏಕೆ ಕೊಡುತ್ತದೆ, Co⁠Cl₃·4NH₃ ಒಂದನ್ನೇ ಏಕೆ ಕೊಡುತ್ತದೆ ಎಂದು ವಿವರಿಸಿದರು. ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ, ಕನ್ನಡಕದೊಂದಿಗೆ: ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ರಾಸಾಯನಿಕಗಳನ್ನು ಬೆರೆಸಬೇಡಿ.",
  "t4.farm":"ಬೋರ್ಡೋ ಮಿಶ್ರಣ (ಕಾಪರ್ ಸಲ್ಫೇಟ್ ಮತ್ತು ಸುಣ್ಣ) ದ್ರಾಕ್ಷಿ, ಆಲೂಗಡ್ಡೆಯ ಮೇಲೆ ಶಿಲೀಂಧ್ರದ ವಿರುದ್ಧ ಸಿಂಪಡಿಸಲಾಗುತ್ತದೆ. ಅದರ ನೀಲಿ ಬಣ್ಣ Cu²⁺ (d⁹) ನಿಂದ: ಒಂದು d ಎಲೆಕ್ಟ್ರಾನ್ ಕಿತ್ತಳೆ-ಕೆಂಪು ಬೆಳಕನ್ನು ಹೀರಿ t₂g ಯಿಂದ e_g ಗೆ ಜಿಗಿಯುತ್ತದೆ; ನಮಗೆ ನೀಲಿ ಕಾಣುತ್ತದೆ. ಹೊಲದ ರಾಸಾಯನಿಕಗಳನ್ನು ತರಬೇತಿ ಪಡೆದ ವಯಸ್ಕರು ಕೈಗವಸುಗಳೊಂದಿಗೆ ಮಾತ್ರ ಬಳಸುತ್ತಾರೆ.",
  "t4.cisplatin":"ಸಿಸ್‌ಪ್ಲಾಟಿನ್, ಸಿಸ್-[Pt(NH₃)₂Cl₂], ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಕೊಡುವ ಕ್ಯಾನ್ಸರ್ ಔಷಧ; ಇದು ಕ್ಯಾನ್ಸರ್ ಕೋಶಗಳ ಡಿಎನ್ಎ ಗೆ ಸೇರುತ್ತದೆ. ಟ್ರಾನ್ಸ್ ಸಮಾಂಗಿ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ: ಆಕಾರ ಮುಖ್ಯ. ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ.",
  "c.werner":"Ag⁠Cl ತಳಕ್ಕೆ ಇಳಿಯುತ್ತದೆ",
  "c.farm":"Cu²⁺ ಸಿಂಪಡಣೆ ನೀಲಿ",
  "c.cisplatin":"ಡ್ರಿಪ್‌ನಲ್ಲಿ ಸಿಸ್ ಸಮಾಂಗಿ",
  "v.name":"ಐಯುಪಿಎಸಿ ಹೆಸರು",
  "v.salt":"ಸಂಯುಕ್ತ (ವರ್ನರ್)",
  "v.pv":"ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ",
  "v.sv":"ದ್ವಿತೀಯ",
  "v.cfg":"ಕ್ಷೇತ್ರದಲ್ಲಿ d-ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "v.un":"ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "v.hyb":"ಸಂಕರಣ (ವೇಲೆನ್ಸಿ ಬಂಧ)",
  "v.iso":"ತ್ರಿವಿಮ ಸಮಾಂಗಿಗಳು",
  "iso.none":"ಇಲ್ಲ (ಎಲ್ಲಾ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಒಂದೇ)",
  "iso.ct":"ಜ್ಯಾಮಿತೀಯ: ಸಿಸ್ ಮತ್ತು ಟ್ರಾನ್ಸ್",
  "iso.opt":"ದೃಕ್: d ಮತ್ತು l (ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬಗಳು)",
  "iso.nat":"ನೈಸರ್ಗಿಕ ಉಂಗುರ ಸಂಕೀರ್ಣ (ಇಲ್ಲಿಲ್ಲ)",
  "t5":"{f} ನ ಐಯುಪಿಎಸಿ ಹೆಸರು: {n}. ಮೊದಲು ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಅಕ್ಷರ ಕ್ರಮದಲ್ಲಿ (ಡೈ, ಟ್ರೈ, ಟೆಟ್ರಾ, ಹೆಕ್ಸಾ; ಆವರಣದ ಹೆಸರುಗಳ ಮೊದಲು ಬಿಸ್, ಟ್ರಿಸ್), ನಂತರ ಲೋಹ ಮತ್ತು ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ ಅದರ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ; ಋಣ ಸಂಕೀರ್ಣದ ಹೆಸರು -ಏಟ್‌ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ (ಫೆರೇಟ್, ಅರ್ಜೆಂಟೇಟ್, ಕ್ಯುಪ್ರೇಟ್).",
  "t5n":"{f} ದೊಡ್ಡ ಉಂಗುರ ಲಿಗ್ಯಾಂಡ್ ಇರುವ ನೈಸರ್ಗಿಕ ಸಂಕೀರ್ಣ; ಅದಕ್ಕೆ ಸಾಮಾನ್ಯ ಹೆಸರೇ ಇದೆ. ಐಯುಪಿಎಸಿ ನಿಯಮಗಳನ್ನು [Co(NH₃)₆]³⁺ ಮೇಲೆ ಅಭ್ಯಾಸ ಮಾಡಿ: ಹೆಕ್ಸಾಅಮ್ಮೀನ್‌ಕೋಬಾಲ್ಟ್(Ⅲ).",
  "t6w":"ವರ್ನರ್: {m} ನ ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ {o} (ಅಯಾನೀಕರಿಸುವ: {s} ನಲ್ಲಿ ಆವರಣದ ಹೊರಗಿನ {z} Cl⁻) ಮತ್ತು ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ {cn} (ಆವರಣದೊಳಗಿನ ಲಿಗ್ಯಾಂಡ್‌ಗಳು, ಆಕಾಶದಲ್ಲಿ ಸ್ಥಿರ). ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನೊಂದಿಗೆ ಹೊರಗಿನ Cl⁻ ಮಾತ್ರ ಬಿಳಿ Ag⁠Cl ಕೊಡುತ್ತವೆ: ಪ್ರತಿ ಮೋಲ್‌ಗೆ {z} ಮೋಲ್.",
  "t6wa":"ವರ್ನರ್: {m} ನ ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ {o}, ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ {cn}. ಈ ಸಂಕೀರ್ಣ ಋಣ ಅಯಾನು; ಆದ್ದರಿಂದ {s} ನಲ್ಲಿ {z} K⁺ ಅಯಾನುಗಳು ಆವರಣದ ಹೊರಗಿವೆ; ಒಳಗಿನ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಅಯಾನೀಕರಿಸುವುದಿಲ್ಲ.",
  "t6wn":"ವರ್ನರ್: {m} ನ ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ {o}, ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ {cn}. ಸಂಕೀರ್ಣ ತಟಸ್ಥ: ಆವರಣದ ಹೊರಗೆ ಅಯಾನುಗಳಿಲ್ಲ ({s}); ಆದ್ದರಿಂದ ಇದು ಬಹುತೇಕ ವಿದ್ಯುತ್ ವಹಿಸುವುದಿಲ್ಲ, ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನೊಂದಿಗೆ ಅವಕ್ಷೇಪ ಕೊಡುವುದಿಲ್ಲ.",
  "t7w":"ವರ್ನರ್‌ನ ಪ್ರತಿಪಾದನೆಗಳು: ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ ಸಮನ್ವಯ ಸಂಖ್ಯೆಗೆ ಸಮ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ದಿಕ್ಕುಗಳಲ್ಲಿರುತ್ತದೆ (ಅಷ್ಟಮುಖೀಯ, ಚೌಕ ಸಮತಲ, ಚತುರ್ಮುಖೀಯ); ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿಯನ್ನು ಸಮನ್ವಯ ಗೋಳದ ಹೊರಗಿನ ಅಯಾನುಗಳು ಪೂರೈಸುತ್ತವೆ. Co⁠Cl₃·6NH₃, ·5NH₃, ·4NH₃ (3, 2, 1 ಮುಕ್ತ Cl⁻) ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ವಾಹಕತೆ ಇದನ್ನು ಸಾಬೀತುಪಡಿಸಿದವು.",
  "t6c":"ಸ್ಫಟಿಕ ಕ್ಷೇತ್ರ: {fs} ಲಿಗ್ಯಾಂಡ್‌ಗಳೊಂದಿಗೆ d{d} ಅಯಾನು, {g} ಕ್ಷೇತ್ರದಲ್ಲಿ → {cfg}. ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು n = {n}, μ = √(n(n + 2)) = {mu} BM; ಆದ್ದರಿಂದ ಇದು {pm}. ವೇಲೆನ್ಸಿ ಬಂಧ ಚಿತ್ರ: {h} ಸಂಕರಣ.",
  "t6cn":"{m} ನಲ್ಲಿ d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಲ್ಲ; ಆದ್ದರಿಂದ ಸ್ಫಟಿಕ ಕ್ಷೇತ್ರ ವಿಭಜನೆಯೂ ಇಲ್ಲ, d–d ಬಣ್ಣವೂ ಇಲ್ಲ; ಪತ್ರಹರಿತ್ತಿನ ಹಸಿರು ಅದರ ದೊಡ್ಡ ಉಂಗುರದಿಂದ ಬರುತ್ತದೆ.",
  "t7c":"ರೋಹಿತ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ: I⁻ < Br⁻ < Cl⁻ < F⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. ಪ್ರಬಲ ಕ್ಷೇತ್ರ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ದೊಡ್ಡ Δₒ ಕೊಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು t₂g ಯಲ್ಲಿ ಜೋಡಿಯಾಗುತ್ತವೆ (ಕಡಿಮೆ ಸ್ಪಿನ್); ದುರ್ಬಲ ಕ್ಷೇತ್ರ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಚಿಕ್ಕ Δₒ ಕೊಡುತ್ತವೆ (ಹೆಚ್ಚು ಸ್ಪಿನ್). CF⁠SE = (−0.4 × t₂g ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು + 0.6 × e_g ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು) Δₒ. d–d ಜಿಗಿತ ಒಂದು ಬಣ್ಣವನ್ನು ಹೀರುತ್ತದೆ, ಉಳಿದದ್ದು ನಮಗೆ ಕಾಣುತ್ತದೆ: ಇಲ್ಲಿ {col}.",
  "t6i.none":"{f}: ಅದರ ಎಲ್ಲಾ ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಒಂದೇ; ಆದ್ದರಿಂದ ಪ್ರತಿ ಜೋಡಣೆಯೂ ಒಂದೇ: ಜ್ಯಾಮಿತೀಯ ಅಥವಾ ದೃಕ್ ಸಮಾಂಗಿಗಳಿಲ್ಲ. ಸಮಾಂಗಿಗಳಿಗೆ ಬೇರೆ ಬೇರೆ ಲಿಗ್ಯಾಂಡ್‌ಗಳು (MA₄B₂, MA₂B₂) ಅಥವಾ ಕೀಲೇಟ್ ಉಂಗುರಗಳು (M(AA)₃) ಬೇಕು.",
  "t6i.ct":"{f} ಚೌಕ ಸಮತಲ MA₂B₂: ಎರಡು Cl ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ (ಸಿಸ್, 90°) ಅಥವಾ ಎದುರುಬದುರು (ಟ್ರಾನ್ಸ್, 180°) ಇರಬಹುದು. ಈ ಜ್ಯಾಮಿತೀಯ ಸಮಾಂಗಿಗಳು ಬೇರೆಯಾಗಿ ವರ್ತಿಸುತ್ತವೆ: ಸಿಸ್ ಕ್ಯಾನ್ಸರ್ ನಿರೋಧಕ ಔಷಧ ಸಿಸ್‌ಪ್ಲಾಟಿನ್, ಟ್ರಾನ್ಸ್ ಅಲ್ಲ.",
  "t6i.opt":"{f} ನಲ್ಲಿ ಫ್ಯಾನ್ ರೆಕ್ಕೆಗಳಂತೆ ಮೂರು en ಉಂಗುರಗಳಿವೆ. ಅದರ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ ಅದರ ಮೇಲೆ ಹೊಂದುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಎರಡು ದೃಕ್ ಸಮಾಂಗಿಗಳು (d, l) ಇವೆ; ಅವು ಸಮತಲ ಧ್ರುವೀಕೃತ ಬೆಳಕನ್ನು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ತಿರುಗಿಸುತ್ತವೆ.",
  "t6i.nat":"{f} ಒಂದು ದೊಡ್ಡ ಚಪ್ಪಟೆ ಉಂಗುರದಿಂದ ಹಿಡಿಯಲ್ಪಟ್ಟಿದೆ; ಅದರ ಸಮಾಂಗಿಗಳನ್ನು ಈ ಹಂತದಲ್ಲಿ ಓದುವುದಿಲ್ಲ.",
  "t7i":"ರಚನಾತ್ಮಕ ಸಮಾಂಗಿಗಳಲ್ಲಿ ಬಂಧಗಳು ಬೇರೆ: ಅಯಾನೀಕರಣ ([Co(NH₃)₅(SO₄)]Br, [Co(NH₃)₅Br]SO₄), ಬಂಧನ (–NO₂ ಅಥವಾ –O⁠NO), ಜಲಯೋಜನ (Cr⁠Cl₃·6H₂O: ನೇರಳೆ, ಹಸಿರು ರೂಪಗಳು), ಸಮನ್ವಯ ([Co(NH₃)₆][Cr(CN)₆], [Cr(NH₃)₆][Co(CN)₆]). ತ್ರಿವಿಮ ಸಮಾಂಗಿಗಳಲ್ಲಿ ಬಂಧಗಳು ಅದೇ, ಜೋಡಣೆ ಬೇರೆ: ಜ್ಯಾಮಿತೀಯ ಮತ್ತು ದೃಕ್.",
  "fs.1":"ಪ್ರಬಲ ಕ್ಷೇತ್ರ",
  "fs.0":"ದುರ್ಬಲ ಕ್ಷೇತ್ರ",
  "pm.1":"ಅನುಕಾಂತೀಯ",
  "pm.0":"ಪ್ರತಿಕಾಂತೀಯ",
  "c.sv":"ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ = CN = {cn}",
  "c.noion":"ಹೊರಗೆ ಅಯಾನುಗಳಿಲ್ಲ",
  "c.pv":"ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ {o}",
  "c.agcl":"ಪ್ರತಿ ಸೂತ್ರ ಘಟಕಕ್ಕೆ {n} Ag⁠Cl ↓",
  "c.nod":"{m}: d ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಲ್ಲ",
  "c.free":"ಮುಕ್ತ ಅಯಾನು",
  "c.big":"ಪ್ರಬಲ ಕ್ಷೇತ್ರ: ದೊಡ್ಡ Δₒ",
  "c.small":"ದುರ್ಬಲ ಕ್ಷೇತ್ರ: ಚಿಕ್ಕ Δ",
  "c.hyb":"ವೇಲೆನ್ಸಿ ಬಂಧ: {h}",
  "c.spec":"ರೋಹಿತ ರಾಸಾಯನಿಕ ಶ್ರೇಣಿ: ದುರ್ಬಲ → ಪ್ರಬಲ",
  "c.mirror":"ಸಂಕೀರ್ಣ  |  ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ",
  "ci.none":"ಪ್ರತಿಬಿಂಬದಂತೆಯೇ",
  "ci.ct":"ಸಿಸ್, ಟ್ರಾನ್ಸ್ ಸಾಧ್ಯ",
  "ci.opt":"ಪ್ರತಿಬಿಂಬಗಳು ಬೇರೆ: ದೃಕ್",
  "ci.nat":"ನೈಸರ್ಗಿಕ ಉಂಗುರ ಸಂಕೀರ್ಣ",
  "c.cis":"ಸಿಸ್",
  "c.trans":"ಟ್ರಾನ್ಸ್",
  "nm.nat":"(ನೈಸರ್ಗಿಕ ಸಂಕೀರ್ಣ: ಸಾಮಾನ್ಯ ಹೆಸರು ಮಾತ್ರ)",
  "q5":"{f} ನ ಐಯುಪಿಎಸಿ ಹೆಸರು ಬರೆಯಿರಿ.",
  "s5a":"ಸಂಕೀರ್ಣ ಋಣ ಅಯಾನು, ಆದ್ದರಿಂದ ಲೋಹದ ಹೆಸರು -ಏಟ್‌ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ.",
  "s5c":"ಸಂಕೀರ್ಣ ಧನ ಅಯಾನು ಅಥವಾ ತಟಸ್ಥ, ಆದ್ದರಿಂದ ಲೋಹದ ಸಾಮಾನ್ಯ ಹೆಸರೇ ಉಳಿಯುತ್ತದೆ.",
  "s5b":"ಲಿಗ್ಯಾಂಡ್‌ಗಳು ಅಕ್ಷರ ಕ್ರಮದಲ್ಲಿ ಡೈ, ಟ್ರೈ, ಟೆಟ್ರಾ, ಹೆಕ್ಸಾ ಜೊತೆ, ನಂತರ ಲೋಹ, ನಂತರ ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿ.",
  "q6":"ಶಿಕ್ಷಕರ ಪ್ರಯೋಗಾಲಯ ಪ್ರದರ್ಶನದಲ್ಲಿ {co}·{x}NH₃ ನ {m} ಮೋಲ್‌ಗೆ ಹೆಚ್ಚುವರಿ {ag} ಸೇರಿಸಿದಾಗ {agcl} {n} ಮೋಲ್ ಸಿಗುತ್ತದೆ. ಅದರ ವರ್ನರ್ ಸೂತ್ರ ಬರೆಯಿರಿ.",
  "s6a":"ಪ್ರತಿ ಸೂತ್ರ ಘಟಕಕ್ಕೆ {n} Cl⁻ ಆವರಣದ ಹೊರಗೆ (ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ): ಅವು {agcl} ಕೊಡುತ್ತವೆ",
  "s6b":"CN = 6: ಆವರಣದೊಳಗೆ {x} NH₃ ಮತ್ತು {c} Cl (ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ)",
  "a6":"{n} ಅಯಾನೀಕರಿಸುವ Cl⁻",
  "q7":"{f}: {m} {o} ಸ್ಥಿತಿಯಲ್ಲಿದೆ, ಲಿಗ್ಯಾಂಡ್‌ಗಳು {fs} ಬಗೆಯವು. ಎಷ್ಟು ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಎಷ್ಟು ಕಾಂತೀಯ ಭ್ರಾಮಕ, ಯಾವ ಸಂಕರಣ?",
  "q8":"{f} ಗೆ ಎಷ್ಟು ತ್ರಿವಿಮ ಸಮಾಂಗಿಗಳಿವೆ, ಯಾವ ಬಗೆಯವು?",
  "s8.ct":"MA₄B₂ ಅಥವಾ MA₂B₂: ಎರಡು B ಸಿಸ್ (90°) ಅಥವಾ ಟ್ರಾನ್ಸ್ (180°) ಆಗಿರಬಹುದು",
  "s8.opt":"M(AA)₃: ಮೂರು ಕೀಲೇಟ್ ಉಂಗುರಗಳು; ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ ಮೇಲೆ ಹೊಂದುವುದಿಲ್ಲ → d ಮತ್ತು l",
  "s8.both":"M(AA)₂B₂: ಟ್ರಾನ್ಸ್‌ಗೆ ಕನ್ನಡಿ ತಲವಿದೆ; ಸಿಸ್ ಕೈರಲ್ → ಸಿಸ್-d, ಸಿಸ್-l, ಟ್ರಾನ್ಸ್",
  "s8.fm":"MA₃B₃: ಫ್ಯಾಕ್ (ಮೂರು ಒಂದೇ ಮುಖದಲ್ಲಿ), ಮೆರ್ (ಮೂರು ಮಧ್ಯರೇಖೆಯ ಸುತ್ತ)",
  "s8n":"ಒಟ್ಟು = {n}",
  "a8.ct":"{n}: ಸಿಸ್ ಮತ್ತು ಟ್ರಾನ್ಸ್",
  "a8.opt":"{n}: d ಮತ್ತು l (ದೃಕ್)",
  "a8.both":"{n}: ಸಿಸ್-d, ಸಿಸ್-l, ಟ್ರಾನ್ಸ್",
  "a8.fm":"{n}: ಫ್ಯಾಕ್ ಮತ್ತು ಮೆರ್",
  "pre.2":"ಡೈ",
  "pre.3":"ಟ್ರೈ",
  "pre.4":"ಟೆಟ್ರಾ",
  "pre.5":"ಪೆಂಟಾ",
  "pre.6":"ಹೆಕ್ಸಾ",
  "bis.2":"ಬಿಸ್",
  "bis.3":"ಟ್ರಿಸ್",
  "lg.nh3":"ಅಮ್ಮೀನ್",
  "lg.h2o":"ಆಕ್ವಾ",
  "lg.co":"ಕಾರ್ಬೊನಿಲ್",
  "lg.cl":"ಕ್ಲೋರಿಡೋ",
  "lg.cn":"ಸಯನಿಡೋ",
  "lg.en":"ಈಥೇನ್-1,2-ಡೈಅಮೀನ್",
  "lg.c2o4":"ಆಕ್ಸಲೇಟೋ",
  "lg.s2o3":"ಥಯೋಸಲ್ಫೇಟೋ",
  "m.Cu":"ಕಾಪರ್",
  "m.Ag":"ಸಿಲ್ವರ್",
  "m.Fe":"ಐರನ್",
  "m.Co":"ಕೋಬಾಲ್ಟ್",
  "m.Ni":"ನಿಕೆಲ್",
  "m.Cr":"ಕ್ರೋಮಿಯಂ",
  "m.Zn":"ಜಿಂಕ್",
  "m.Pt":"ಪ್ಲಾಟಿನಂ",
  "ma.Cu":"ಕ್ಯುಪ್ರೇಟ್",
  "ma.Ag":"ಅರ್ಜೆಂಟೇಟ್",
  "ma.Fe":"ಫೆರೇಟ್",
  "ma.Co":"ಕೋಬಾಲ್ಟೇಟ್",
  "ma.Ni":"ನಿಕೆಲೇಟ್",
  "ma.Cr":"ಕ್ರೋಮೇಟ್",
  "ma.Zn":"ಜಿಂಕೇಟ್",
  "ma.Pt":"ಪ್ಲಾಟಿನೇಟ್",
  "rn.0":"0",
  "rn.1":"Ⅰ",
  "rn.2":"Ⅱ",
  "rn.3":"Ⅲ",
  "rn.4":"Ⅳ"
 }
},
kw:{
  en:{law:["coordination compound","coordination complex","complex ion","ligand","coordination number","central metal","coordinate bond","chelate","bidentate","monodentate","werner"],
    ex:{haem:["haemoglobin","hemoglobin","haem","heme"],chl:["chlorophyll"],lab:["tetraammine","deep blue","copper ammonia","copper-ammonia","ammonia solution","school lab"],fixer:["fixer","photographic","thiosulphate","thiosulfate","film photography"],werner:["werner","primary valence","secondary valence","silver nitrate test","cocl3"],farm:["bordeaux","blue vitriol","copper sulphate spray","fungicide spray","farm spray"],cisplatin:["cisplatin","anticancer","cancer drug"]},
    param:{},cx:[],
    c0:["hexaaqua copper","hexaaquacopper","aqua copper"],c1:["tetraammine","copper ammonia","copper-ammonia","deep blue"],c2:["tollens","diammine silver","diamminesilver","silver ammonia","silver mirror"],c3:["thiosulph","thiosulf","fixer"],
    c4:["ferrocyanide","hexacyano","hexacyanido"],c5:["hexaammine cobalt","hexaamminecobalt","cobalt ammine"],c6:["ethylenediamine","ethane-1,2-diamine","(en)"],c7:["nickel carbonyl","tetracarbonyl","mond process"],
    c8:["haemoglobin","hemoglobin","haem","heme"],c9:["chlorophyll"],c10:["cisplatin","diamminedichloridoplatinum","platinum complex"],
    vwer:["werner","primary valence","secondary valence","ionisable","ionizable","silver nitrate"],vcft:["crystal field","cft","splitting","spectrochemical","high spin","low spin","cfse","valence bond","hybridis","hybridiz","magnetic moment","unpaired","t2g"],viso:["isomer","cis-"," cis ","trans-"," trans ","optical","mirror image","chiral","geometrical"]},
  es:{law:["compuesto de coordinación","compuestos de coordinación","ion complejo","ligando","número de coordinación","metal central","enlace coordinado","quelato","bidentado","monodentado"],
    ex:{haem:["hemoglobina","hemo"],chl:["clorofila"],lab:["tetraamín","azul intenso","cobre y amoníaco","disolución de amoníaco","laboratorio escolar"],fixer:["fijador","fotográfic","tiosulfato"],werner:["werner","valencia primaria","valencia secundaria","nitrato de plata"],farm:["caldo bordelés","sulfato de cobre en el campo","fungicida"],cisplatin:["cisplatino","anticancerígeno","fármaco contra el cáncer"]},
    param:{},cx:[],
    c1:["tetraamín","cobre y amoníaco","azul intenso"],c2:["tollens","plata y amoníaco","espejo de plata"],c3:["tiosulfato","fijador"],c4:["ferrocianuro","hexacian"],c6:["etilendiamina"],c7:["níquel carbonilo","tetracarbonil"],c8:["hemoglobina"],c9:["clorofila"],c10:["cisplatino","complejo de platino"],
    vwer:["werner","valencia primaria","valencia secundaria","ionizable","nitrato de plata"],vcft:["campo cristalino","desdoblamiento","espectroquímic","alto espín","bajo espín","enlace de valencia","hibridaci","momento magnético","desapareados"],viso:["isómer","cis-","trans-","óptic","imagen especular","quiral","geométric"]},
  hi:{law:["उपसहसंयोजन यौगिक","उपसहसंयोजक यौगिक","संकुल आयन","लिगन्ड","लिगैंड","उपसहसंयोजन संख्या","केंद्रीय धातु","उपसहसंयोजी आबंध","कीलेट"],
    ex:{haem:["हीमोग्लोबिन","हीम"],chl:["पर्णहरित","क्लोरोफिल"],lab:["गहरा नीला","ताँबा अमोनिया","अमोनिया विलयन"],fixer:["स्थिरक","फिक्सर","फोटो","हाइपो","थायोसल्फेट"],werner:["वर्नर","प्राथमिक संयोजकता","द्वितीयक संयोजकता"],farm:["बोर्डो","नीला थोथा","तूतिया","फफूँदनाशी"],cisplatin:["सिसप्लैटिन","सिस्प्लैटिन","कैंसर रोधी"]},
    param:{},cx:["सिसप्लैटिन","सिस्प्लैटिन","बोर्डो","क्रिस्टल क्षेत्र","वर्नर","उपसहसंयोजन","उपसहसंयोजक","लिगन्ड","लिगैंड","संकुल आयन"],
    c1:["गहरा नीला","ताँबा अमोनिया"],c3:["थायोसल्फेट","हाइपो","स्थिरक","फिक्सर"],c8:["हीमोग्लोबिन"],c9:["पर्णहरित","क्लोरोफिल"],c10:["सिसप्लैटिन","सिस्प्लैटिन","प्लैटिनम संकुल"],
    vwer:["वर्नर","प्राथमिक संयोजकता","द्वितीयक संयोजकता","आयननीय"],vcft:["क्रिस्टल क्षेत्र","विपाटन","स्पेक्ट्रमी रासायनिक","उच्च चक्रण","निम्न चक्रण","संयोजकता आबंध","संकरण","चुंबकीय आघूर्ण","अयुग्मित"],viso:["समावयव","समपक्ष","विपक्ष","प्रकाशिक","दर्पण प्रतिबिंब"]},
  te:{law:["సమన్వయ సమ్మేళన","సంక్లిష్ట అయాన్","లైగాండ్","సమన్వయ సంఖ్య","కేంద్ర లోహ","సమన్వయ బంధ","కీలేట్"],
    ex:{haem:["హిమోగ్లోబిన్","హీమ్"],chl:["పత్రహరిత","క్లోరోఫిల్"],lab:["ముదురు నీలి","రాగి అమ్మోనియా","అమ్మోనియా ద్రావణ"],fixer:["స్థిరీకారి","ఫిక్సర్","ఫోటో","హైపో","థయోసల్ఫేట్"],werner:["వెర్నర్","ప్రాథమిక సంయోజకత","ద్వితీయ సంయోజకత"],farm:["బోర్డో","మైల తుత్తం","శిలీంద్రనాశిని"],cisplatin:["సిస్‌ప్లాటిన్","సిస్ప్లాటిన్","క్యాన్సర్ నిరోధక"]},
    param:{},cx:["సిస్‌ప్లాటిన్","సిస్ప్లాటిన్","బోర్డో","స్ఫటిక క్షేత్ర","వెర్నర్","సమన్వయ సమ్మేళన","లైగాండ్","సంక్లిష్ట అయాన్","సమన్వయ సంఖ్య"],
    c1:["ముదురు నీలి","రాగి అమ్మోనియా"],c3:["థయోసల్ఫేట్","హైపో","స్థిరీకారి","ఫిక్సర్"],c8:["హిమోగ్లోబిన్"],c9:["పత్రహరిత","క్లోరోఫిల్"],c10:["సిస్‌ప్లాటిన్","సిస్ప్లాటిన్","ప్లాటినం సంక్లిష్ట"],
    vwer:["వెర్నర్","ప్రాథమిక సంయోజకత","ద్వితీయ సంయోజకత"],vcft:["స్ఫటిక క్షేత్ర","విభజన","వర్ణపట రసాయన","సంకరీకరణ","అయస్కాంత భ్రామక","జతకాని"],viso:["సాదృశ్య","సిస్","ట్రాన్స్","దర్పణ ప్రతిబింబ"]},
  ta:{law:["அணைவுச் சேர்ம","அணைவு சேர்ம","அணைவு அயனி","ஈனி","அணைவு எண்","மைய உலோக","ஈதல் பிணைப்பு","கீலேட்"],
    ex:{haem:["ஹீமோகுளோபின்","ஹீம்"],chl:["பச்சைய","குளோரோபில்"],lab:["அடர் நீல","தாமிர அம்மோனியா","அம்மோனியா கரைசல்"],fixer:["நிலைநிறுத்தி","ஃபிக்சர்","புகைப்பட","ஹைப்போ","தயோசல்பேட்"],werner:["வெர்னர்","முதன்மை இணைதிறன்","இரண்டாம் நிலை இணைதிறன்"],farm:["போர்டோ","மயில் துத்த","பூஞ்சைக் கொல்லி"],cisplatin:["சிஸ்பிளாட்டின்","புற்றுநோய் எதிர்ப்பு"]},
    param:{},cx:["சிஸ்பிளாட்டின்","போர்டோ","படிகப் புல","வெர்னர்","அணைவுச் சேர்ம","அணைவு சேர்ம","அணைவு அயனி","ஈனி","அணைவு எண்"],
    c1:["அடர் நீல","தாமிர அம்மோனியா"],c3:["தயோசல்பேட்","ஹைப்போ","நிலைநிறுத்தி"],c8:["ஹீமோகுளோபின்"],c9:["பச்சைய","குளோரோபில்"],c10:["சிஸ்பிளாட்டின்","பிளாட்டினம் அணைவு"],
    vwer:["வெர்னர்","முதன்மை இணைதிறன்","இரண்டாம் நிலை இணைதிறன்"],vcft:["படிகப் புல","பிளவு","நிறமாலை வேதி","கலப்பினமாக்கல்","காந்தத் திருப்புத்திறன்","இணையாகாத"],viso:["மாற்றிய","சிஸ்","டிரான்ஸ்","ஆடி பிம்ப"]},
  kn:{law:["ಸಮನ್ವಯ ಸಂಯುಕ್ತ","ಸಂಕೀರ್ಣ ಅಯಾನು","ಲಿಗ್ಯಾಂಡ್","ಸಮನ್ವಯ ಸಂಖ್ಯೆ","ಕೇಂದ್ರ ಲೋಹ","ಸಮನ್ವಯ ಬಂಧ","ಕೀಲೇಟ್"],
    ex:{haem:["ಹಿಮೋಗ್ಲೋಬಿನ್","ಹೀಮ್"],chl:["ಪತ್ರಹರಿತ್ತು","ಕ್ಲೋರೋಫಿಲ್"],lab:["ಗಾಢ ನೀಲಿ","ತಾಮ್ರ ಅಮೋನಿಯ","ಅಮೋನಿಯ ದ್ರಾವಣ"],fixer:["ಸ್ಥಿರಕಾರಿ","ಫಿಕ್ಸರ್","ಛಾಯಾಚಿತ್ರ","ಹೈಪೋ","ಥಯೋಸಲ್ಫೇಟ್"],werner:["ವರ್ನರ್","ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ","ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ"],farm:["ಬೋರ್ಡೋ","ಮೈಲುತುತ್ತ","ಶಿಲೀಂಧ್ರನಾಶಕ"],cisplatin:["ಸಿಸ್‌ಪ್ಲಾಟಿನ್","ಸಿಸ್ಪ್ಲಾಟಿನ್","ಕ್ಯಾನ್ಸರ್ ನಿರೋಧಕ"]},
    param:{},cx:["ಸಿಸ್‌ಪ್ಲಾಟಿನ್","ಸಿಸ್ಪ್ಲಾಟಿನ್","ಬೋರ್ಡೋ","ಸ್ಫಟಿಕ ಕ್ಷೇತ್ರ","ವರ್ನರ್","ಸಮನ್ವಯ ಸಂಯುಕ್ತ","ಲಿಗ್ಯಾಂಡ್","ಸಂಕೀರ್ಣ ಅಯಾನು","ಸಮನ್ವಯ ಸಂಖ್ಯೆ"],
    c1:["ಗಾಢ ನೀಲಿ","ತಾಮ್ರ ಅಮೋನಿಯ"],c3:["ಥಯೋಸಲ್ಫೇಟ್","ಹೈಪೋ","ಸ್ಥಿರಕಾರಿ","ಫಿಕ್ಸರ್"],c8:["ಹಿಮೋಗ್ಲೋಬಿನ್"],c9:["ಪತ್ರಹರಿತ್ತು","ಕ್ಲೋರೋಫಿಲ್"],c10:["ಸಿಸ್‌ಪ್ಲಾಟಿನ್","ಸಿಸ್ಪ್ಲಾಟಿನ್","ಪ್ಲಾಟಿನಂ ಸಂಕೀರ್ಣ"],
    vwer:["ವರ್ನರ್","ಪ್ರಾಥಮಿಕ ವೇಲೆನ್ಸಿ","ದ್ವಿತೀಯ ವೇಲೆನ್ಸಿ"],vcft:["ಸ್ಫಟಿಕ ಕ್ಷೇತ್ರ","ವಿಭಜನೆ","ರೋಹಿತ ರಾಸಾಯನಿಕ","ಸಂಕರಣ","ಕಾಂತೀಯ ಭ್ರಾಮಕ","ಜೋಡಿಯಾಗದ"],viso:["ಸಮಾಂಗಿ","ಸಮಾಂಗತೆ","ಸಿಸ್","ಟ್ರಾನ್ಸ್","ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ"]}
}
});
})(window.TB);
