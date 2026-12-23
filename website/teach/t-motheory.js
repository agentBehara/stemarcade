// Molecular Orbital Theory (bond order, magnetism) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='motheory', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.m1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const B=pick([['H₂',74,436],['Cl₂',199,242],['H'+GBJ+'Cl',127,431],['N₂',110,945]]), e=B[2]*1000/6.022e23;
  return {q:tx('gb.mq',{m:B[0],r:B[1],E:B[2]}),steps:[tx('gb.ms1',{r:B[1]}),tx('gb.ms2',{E:B[2]}),B[2]+' × 1000 ÷ 6.022 × 10²³ = '+fmt(e*1e19,2)+' × 10⁻¹⁹ J'],ans:tx('gb.ma',{r:B[1],E:B[2],e:fmt(e*1e19,2)})}; })()]; }
// homonuclear diatomics of the first two periods; MO order with s–p mixing for Z ≤ 7, without it for O, F, Ne
const MOL=['H₂','He₂','Li₂','Be₂','B₂','C₂','N₂','O₂','F₂','Ne₂'], EL=['H','He','Li','Be','B','C','N','O','F','Ne'];
const LV={σ1:['σ1s',1,1],s1:['σ*1s',1,0],σ2:['σ2s',1,1],s2:['σ*2s',1,0],π:['π2p',2,1],σp:['σ2p',1,1],ps:['π*2p',2,0],sp:['σ*2p',1,0]};
const ORD_A=['σ1','s1','σ2','s2','π','σp','ps','sp'], ORD_B=['σ1','s1','σ2','s2','σp','π','ps','sp'];
const DATA={'H₂':[74,436],'H₂⁺':[106,256],'Li₂':[267,105],'B₂':[159,290],'C₂':[124,602],'N₂':[110,946],'N₂⁺':[112,841],'O₂':[121,498],'O₂⁺':[112,643],'O₂⁻':[133,0],'O₂²⁻':[149,0],'F₂':[142,159]};
const CH={'-2':'²⁻','-1':'⁻','0':'','1':'⁺','2':'²⁺'}, SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const num=(v,d)=>isFinite(+v)?+v:d;
function mo(mi,q){ const Z=mi+1, e=clamp(2*Z-q,0,20), qe=2*Z-e, ord=Z>=8?ORD_B:ORD_A; let left=e, nb=0, na=0, un=0; const fill={};
  for(const k of ord){ const [,deg,bond]=LV[k], put=Math.min(left,2*deg); left-=put; fill[k]=put; if(bond) nb+=put; else na+=put; un+=put<=deg?put:2*deg-put; }
  const sp=MOL[mi]+(CH[String(qe)]!=null?CH[String(qe)]:''), d=DATA[sp]||null;
  const cfg=ord.filter(k=>fill[k]).map(k=>LV[k][0]+String(fill[k]).replace(/\d/g,x=>SUP[x])).join(' ');
  return {Z,e,q:qe,ord,fill,nb,na,un,bo:(nb-na)/2,sp,len:d?d[0]:0,en:d?d[1]:0,cfg:cfg||'—'}; }
function info(p){ let mi=MOL.indexOf(p.m); if(mi<0) mi=7; const q=clamp(Math.round(num(p.q,0)),-2,2); return Object.assign({mi},mo(mi,q)); }
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:74, short:"BO = (N_b − N_a) ÷ 2",
hint:[],
route:[{re:'molecular orbital|\\bmot\\b|\\bm\\.?o\\.? (theory|diagram)|bond order|anti-?bonding|\\blcao\\b|orbitales? moleculares?|orbital molecular|orden de enlace|antienlazante|liquid oxygen.{0,30}magnet|ox[ií]geno l[ií]quido.{0,30}im[aá]n|superoxide|super[oó]xido', kw:'mw', s:20}],   // beats Bonding ("bond"), Electron Configuration ("orbitals", "Hund") and Hybridisation
formula:'BO = (N_b − N_a) ÷ 2 · unpaired e⁻ > 0 ⇒ paramagnetic',
params:{ m:{l:'p.m',choice:MOL}, q:{l:'p.q',min:-2,max:2,step:1} },
examples:[
  {id:'oxygen',set:{m:'O₂',q:0}},
  {id:'nitrogen',set:{m:'N₂',q:0}},
  {id:'helium',set:{m:'He₂',q:0}},
  {id:'ions',set:{m:'O₂',q:-1}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.sp'),r.sp],[tx('v.e'),String(r.e)],[tx('v.nb'),r.nb+' / '+r.na],[tx('v.bo'),fmt(r.bo)],[tx('v.un'),String(r.un)],[tx('v.mag'),tx(r.e===0||r.bo<=0?'w.none':r.un?'w.para':'w.dia')],[tx('v.len'),r.len?r.len+' pm':'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], home={oxygen:['O₂',0],nitrogen:['N₂',0],helium:['He₂',0],ions:['O₂',null]}[ex.id]||[], m=MOL[r.mi], S=(k,v)=>tx('sw.'+k,v);
  const at=m===home[0]&&(home[1]===null||home[1]===r.q), sp=m+(CH[String(r.q)]||''), d=DATA[sp], len=d?d[0]:0;   // species from the electron count (charge = r.q)
  const st=['oxygen','nitrogen','helium','ions'].includes(ex.id)?S('st.'+ex.id):'';
  out.push((at&&st?st+' ':at?' ':'')+S(r.e===1?'here1':'here',{sp,e:r.e}));
  out.push(S('idea'));
  if(r.e===0){ out.push(S('none')); }
  else { out.push(S(r.nb===1?'bo1':'bo',{nb:r.nb,na:r.na,bo:fmt(r.bo)}));
    out.push(r.bo<=0?S('bo0',{sp})
      :(r.un?S(r.un>1?'un':'un1',{un:r.un,sp}):S('pair',{sp}))+(len?' '+S('len',{len}):'')); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const v={sp:r.sp,e:r.e,nb:r.nb,na:r.na,bo:fmt(r.bo),u:r.un,len:r.len,en:r.en};
  const k2=r.bo<=0?'t2.no':r.un?'t2.para':'t2.dia';
  return [tx('t1',v),tx(k2,v)+(r.len?' '+tx(r.en?'t2.data':'t2.len',v):''),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting (top left)
  const ix=52, iy=76;
  if(ex.id==='oxygen'){ c.fillStyle='#90caf9'; rr(c,ix-12,iy-30,24,62,10); c.fill(); c.fillStyle='#1565c0'; c.fillRect(ix-6,iy-38,12,10); c.fillStyle='#fff'; c.font='900 12px '+CF; c.fillText('O₂',ix,iy+4); }
  else if(ex.id==='nitrogen'){ c.fillStyle='#7cb342'; for(let k=0;k<4;k++){ c.beginPath(); c.ellipse(ix-21+k*14,iy+12,5,16+2*Math.sin(t*2+k),0,0,7); c.fill(); } c.fillStyle='#6d4c41'; c.fillRect(ix-32,iy+26,64,8); }
  else if(ex.id==='helium'){ const bob=3*Math.sin(t*1.5); c.fillStyle='#ef5350'; c.beginPath(); c.ellipse(ix,iy-10+bob,18,22,0,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(ix,iy+12+bob); c.quadraticCurveTo(ix+8,iy+30,ix,iy+44); c.stroke(); }
  else { c.fillStyle='#ffb300'; c.beginPath(); c.arc(ix,iy-6,18,Math.PI,0); c.fill(); c.fillRect(ix-18,iy-6,36,8); c.fillStyle='#fff59d'; c.beginPath(); c.arc(ix,iy-12,5+2*Math.abs(Math.sin(t*3)),0,7); c.fill(); c.fillStyle='#607d8b'; rr(c,ix-14,iy+6,28,30,6); c.fill(); }
  // MO energy diagram: atomic orbitals (left, right) and molecular orbitals (middle)
  const ax=150, bx=480, mx=315, Y={σ1:350,s1:318,σ2:276,s2:244}, two=r.Z>=8;
  Y.π=two?168:196; Y.σp=two?196:168; Y.ps=126; Y.sp=92;
  const show=t>=999?r.e:Math.min(r.e,Math.floor(ease(T/0.8)*r.e+0.001));
  const arrows=(x,y,n,col)=>{ c.strokeStyle=col; c.fillStyle=col; c.lineWidth=2.5; for(let i=0;i<n;i++){ const xx=x-7+i*14, upw=i===0; c.beginPath(); c.moveTo(xx,y+(upw?9:-9)); c.lineTo(xx,y+(upw?-9:9)); c.stroke(); c.beginPath(); c.moveTo(xx,y+(upw?-12:12)); c.lineTo(xx-4,y+(upw?-5:5)); c.lineTo(xx+4,y+(upw?-5:5)); c.closePath(); c.fill(); } };
  const lvl=(x,y,w,col,lw)=>{ c.strokeStyle=col; c.lineWidth=lw||3; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.stroke(); };
  // atomic orbitals
  const ao=[[340,'1s'],[260,'2s'],[182,'2p']];
  for(const x of [ax,bx]){ ao.forEach(([y,n],i)=>{ if(i===2){ for(let k=-1;k<=1;k++) lvl(x+k*30,y,24,THEME.muted,3); } else lvl(x,y,34,THEME.muted,3); c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(n,x+(x<mx?-62:62),y); }); }
  label(c,EL[r.mi],ax,62,THEME.ink,16); label(c,EL[r.mi],bx,62,THEME.ink,16); label(c,r.sp,mx,36,THEME.gold,20);
  // dashed correlation lines
  c.setLineDash([4,5]); c.strokeStyle=THEME.grid; c.lineWidth=1.5;
  for(const [k,a] of [['σ1',340],['s1',340],['σ2',260],['s2',260],['π',182],['σp',182],['ps',182],['sp',182]]){ c.beginPath(); c.moveTo(ax+20,a); c.lineTo(mx-40,Y[k]); c.moveTo(bx-20,a); c.lineTo(mx+40,Y[k]); c.stroke(); }
  c.setLineDash([]);
  // fill the molecular orbitals one electron at a time (Aufbau, Hund)
  let left=show;
  for(const k of r.ord){ const [name,deg,bond]=LV[k], y=Y[k], put=Math.min(left,2*deg); left-=put; const col=bond?THEME.good:THEME.force, on=r.fill[k]>0;
    if(deg===1){ lvl(mx,y,46,on?col:THEME.grid,4); arrows(mx,y,put,col); }
    else { const n1=put>=1?1:0, n2=put>=2?1:0, n3=put>=3?1:0, n4=put>=4?1:0;
      lvl(mx-30,y,40,on?col:THEME.grid,4); lvl(mx+30,y,40,on?col:THEME.grid,4); arrows(mx-30,y,n1+n3,col); arrows(mx+30,y,n2+n4,col); }
    c.fillStyle=on?col:THEME.muted; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(name,mx+62,y,70); c.textAlign='center'; }
  label(c,tx('c.e',{n:show,e:r.e}),mx,372,THEME.ink,14);
  // right panel: bond order and the magnet test
  label(c,tx('c.bo'),787,40,THEME.ink,14);
  c.fillStyle=THEME.grid; rr(c,660,64,254,22,8); c.fill(); const bw=clamp(r.bo/3,0,1)*254; c.fillStyle=r.bo>0?THEME.gold:THEME.fric; rr(c,660,64,Math.max(4,bw),22,8); c.fill();
  for(let k=0;k<=3;k++){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(String(k),660+k*254/3,100); }
  label(c,'BO = '+fmt(r.bo),787,124,r.bo>0?THEME.gold:THEME.fric,18);
  // magnet: liquid stream bends toward the poles if paramagnetic
  const px=860, py=250, para=r.un>0&&r.bo>0;
  c.fillStyle='#e53935'; c.fillRect(px-6,py-60,30,26); c.fillStyle='#1e88e5'; c.fillRect(px-6,py+34,30,26); c.fillStyle='#9e9e9e'; c.fillRect(px+18,py-60,14,120);
  c.fillStyle='#fff'; c.font='900 13px '+CF; c.fillText('N',px+9,py-47); c.fillText('S',px+9,py+47);
  const pull=para?clamp(r.un/2,0.5,1.5):0, dia=!para&&r.e>0&&r.bo>0;
  for(let k=0;k<7;k++){ const s=((t>=999?0.5:t)*0.9+k/7)%1, y=150+s*190, bend=para?pull*60*Math.sin(Math.PI*clamp((y-170)/160,0,1)):dia?-10*Math.sin(Math.PI*clamp((y-170)/160,0,1)):0;
    c.fillStyle='rgba(129,212,250,0.9)'; c.beginPath(); c.arc(720+bend,y,6,0,7); c.fill(); }
  label(c,tx(r.e===0||r.bo<=0?'w.none':para?'w.para':'w.dia'),735,362,para?THEME.good:THEME.ink,14);
  // cards
  const cards=[[tx('v.sp'),r.sp],[tx('v.nb'),r.nb+' / '+r.na],[tx('v.bo'),fmt(r.bo)],[tx('v.un'),String(r.un)]];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const mag=s=>tx(s.e===0||s.bo<=0?'w.none':s.un?'w.para':'w.dia');
  const cur={from:true,q:tx('q1',{sp:r.sp}),steps:[tx('s.e',{e:r.e}),r.cfg,tx('s.bo',{nb:r.nb,na:r.na,bo:fmt(r.bo)}),tx('s.un',{u:r.un})],ans:'BO = '+fmt(r.bo)+' · '+mag(r)};
  const A=pick([[6,1],[7,1],[7,-2],[5,0],[4,0],[1,1],[0,-1],[8,0],[2,0]]), a=mo(A[0],A[1]);
  const q2={q:tx('q2',{sp:a.sp}),steps:[tx('s.e',{e:a.e}),a.cfg,tx('s.bo',{nb:a.nb,na:a.na,bo:fmt(a.bo)})],ans:'BO = '+fmt(a.bo)};
  const B=pick([[4,0],[7,0],[7,-1],[7,-2],[5,0],[6,1]]), b=mo(B[0],B[1]);
  const q3={q:tx('q3',{sp:b.sp}),steps:[tx('s.e',{e:b.e}),b.cfg,tx('s.un',{u:b.un})],ans:tx('a.un',{u:b.un,m:mag(b)})};
  const C=pick([[[7,0],[7,1]],[[6,0],[6,1]],[[7,0],[7,-1]],[[0,0],[0,1]],[[7,-2],[7,-1]]]), c1=mo(C[0][0],C[0][1]), c2=mo(C[1][0],C[1][1]), win=c1.bo>c2.bo?c1:c2;
  const q4={q:tx('q4',{a:c1.sp,b:c2.sp}),steps:[c1.sp+': BO = ('+c1.nb+' − '+c1.na+') ÷ 2 = '+fmt(c1.bo),c2.sp+': BO = ('+c2.nb+' − '+c2.na+') ÷ 2 = '+fmt(c2.bo),tx('s.short')],ans:win.sp};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let mi=null, ch=null;
  const m=q.match(/(?:^|[^a-z])(he|li|be|ne|h|b|c|n|o|f)\s*(?:2|₂)(?:\s*(\^?\s*\(?\s*([12]?)\s*([+\-−⁺⁻])\)?|²⁺|²⁻|⁺|⁻))?(?![a-z0-9])/);
  if(m){ mi=EL.map(e=>e.toLowerCase()).indexOf(m[1]); const g=m[2]||''; if(g){ const neg=/[-−⁻]/.test(g), two=/2|²/.test(g.replace(/^\^?\s*\(?/,'').slice(0,2))&&(m[3]==='2'||/²/.test(g)); ch=(neg?-1:1)*(two?2:1); } else ch=0; }
  if(mi===null) for(let i=0;i<10;i++) if(x.has(q,KW['s'+(i+1)]||[])){ mi=i; break; }
  if(x.has(q,KW.sup||[])){ mi=7; ch=-1; } else if(x.has(q,KW.per||[])){ mi=7; ch=-2; } else if(ch===null&&x.has(q,KW.cat||[])) ch=1; else if(ch===null&&x.has(q,KW.an||[])) ch=-1;
  if(mi!==null){ setP('m',MOL[mi],tx('p.m')+': '+MOL[mi]); if(ch===null) ch=0; }
  if(ch!==null) setP('q',ch,tx('p.q')+' = '+(ch>0?'+':'')+ch);
  nums.forEach(n=>{ if(!n.kind) n.kind='used'; }); },
tests:[
  ["en","liquid oxygen sticks to a magnet: MO diagram and bond order of O2","oxygen",{"m":"O₂","q":0}],
  ["en","why is nitrogen gas N2 so unreactive? bond order from molecular orbital theory","nitrogen",{"m":"N₂","q":0}],
  ["en","balloon helium: does He2 exist? molecular orbital bond order","helium",{"m":"He₂","q":0}],
  ["en","superoxide ion O2⁻ in breathing apparatus: bond order and paramagnetism","ions",{"m":"O₂","q":-1}],
  ["en","molecular orbital theory: bond order of O2+ (dioxygenyl cation)","ions",{"m":"O₂","q":1}],
  ["es","oxígeno líquido atraído por un imán: orden de enlace del O2","oxygen",{"m":"O₂","q":0}],
  ["es","orbitales moleculares: ¿existe el He2? globo de helio","helium",{"m":"He₂","q":0}],
  ["hi","नाइट्रोजन N2 निष्क्रिय क्यों? आण्विक कक्षक सिद्धांत, आबंध कोटि","nitrogen",{"m":"N₂","q":0}],
  ["te","ద్రవ ఆక్సిజన్ అయస్కాంతానికి అంటుకుంటుంది: అణు ఆర్బిటాల్ సిద్ధాంతం, బంధ క్రమం","oxygen",{"m":"O₂","q":0}],
  ["ta","சூப்பர்ஆக்சைடு அயனி: மூலக்கூறு ஆர்பிட்டால் கொள்கை, பிணைப்பு வரிசை","ions",{"m":"O₂","q":-1}],
  ["kn","ಹೀಲಿಯಂ ಬಲೂನ್: He2 ಇದೆಯೇ? ಅಣು ಕಕ್ಷಕ ಸಿದ್ಧಾಂತ, ಬಂಧ ಶ್ರೇಣಿ","helium",{"m":"He₂","q":0}]
],
i18n:{
 en:{
   "sw.st.oxygen":"Liquid oxygen sticks to a strong magnet, but liquid nitrogen runs straight through.","sw.st.nitrogen":"The nitrogen in air hardly ever reacts.","sw.st.helium":"Hydrogen gas is made of H₂ pairs, but helium in a balloon is single atoms.","sw.st.ions":"Breathing kits for miners use oxygen ions: O₂ with an electron added or removed.","sw.here":"Here: <b>{sp}</b>, with {e} electrons in total.","sw.here1":"Here: <b>{sp}</b>, with {e} electron in total.","sw.idea":"When two atoms meet, their electrons move into shared \"rooms\" (molecular orbitals). <b>Bonding</b> rooms glue the atoms together; <b>antibonding</b> rooms (marked *) push them apart. Rooms fill from the lowest, 2 electrons each.","sw.none":"With no electrons at all, there is nothing to glue the atoms: no bond.","sw.bo":"{nb} electrons are in bonding rooms and {na} in antibonding rooms. Bond order = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = single bond, 2 = double, 3 = triple).","sw.bo1":"{nb} electron is in bonding rooms and {na} in antibonding rooms. Bond order = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = single bond, 2 = double, 3 = triple).","sw.bo0":"Bond order 0: the push cancels the glue, so {sp} does not hold together.","sw.un":"{un} electrons are alone (unpaired), so {sp} is <b>pulled toward a magnet</b>.","sw.un1":"{un} electron is alone (unpaired), so {sp} is <b>pulled toward a magnet</b>.","sw.pair":"All electrons are in pairs, so {sp} is <b>not pulled</b> by a magnet.","sw.len":"Its bond is {len} pm long (pm: trillionths of a metre); a higher bond order means a shorter, stronger bond.","sw.try":"Try it: change the charge to add or remove an electron and watch the bond order change.",
  "gb.m1":"Potential energy vs distance: far apart, E = 0; as the atoms approach, attraction lowers E to a minimum at the bond length r₀; pushed closer, the nuclei repel and E shoots up. The depth of the well is the bond energy.",
  "gb.mq":"On the potential-energy curve for {m}, the minimum is at {r} pm and −{E} kJ per mole. What are the bond length and bond energy, and how much energy breaks one bond?",
  "gb.ms1":"bond length = distance at the minimum = {r} pm",
  "gb.ms2":"bond energy = depth of the well = {E} kJ per mole",
  "gb.ma":"r₀ = {r} pm; {E} kJ per mole; {e} × 10⁻¹⁹ J per bond",
  "name":"Molecular Orbital Theory (bond order, magnetism)",
  "fsub":"atomic orbitals combine into bonding and antibonding molecular orbitals; electrons fill them by energy (Aufbau, Pauli, Hund); bond order = (bonding − antibonding) ÷ 2",
  "idea":"When two atoms approach, their atomic orbitals combine (LCAO) into the same number of molecular orbitals: a bonding MO, lower in energy, with electron density between the nuclei, and an antibonding MO (*), higher in energy, with a node between them. Electrons fill the MOs from the lowest energy (Aufbau), two per orbital with opposite spins (Pauli), and singly in degenerate orbitals first (Hund). Bond order = (N_b − N_a) ÷ 2: if it is zero the molecule does not exist; a higher bond order means a shorter, stronger bond. Unpaired electrons make a molecule paramagnetic (attracted by a magnet); all paired means diamagnetic. For Li₂ to N₂ the π2p orbitals lie below σ2p (s–p mixing); for O₂, F₂ and Ne₂, σ2p lies below π2p. MO theory explains what Lewis structures cannot: O₂ has two unpaired electrons.",
  "p.m":"molecule","p.q":"charge",
  "ex.oxygen":"🏥 Liquid oxygen sticks to a magnet","ex.nitrogen":"🌾 Why N₂ is so unreactive","ex.helium":"🎈 H₂ exists, He₂ does not","ex.ions":"⛑️ O₂⁺ and O₂⁻ (breathing apparatus)",
  "v.sp":"species","v.e":"electrons","v.nb":"N_b / N_a","v.bo":"bond order","v.un":"unpaired e⁻","v.mag":"magnetism","v.len":"bond length",
  "w.para":"paramagnetic","w.dia":"diamagnetic","w.none":"no stable bond",
  "t1":"{sp} has {e} electrons: {nb} in bonding and {na} in antibonding MOs. Bond order = ({nb} − {na}) ÷ 2 = {bo}.",
  "t2.no":"Bond order 0: the antibonding electrons cancel the bonding ones, so {sp} does not exist as a stable molecule.",
  "t2.para":"{u} unpaired electron(s): {sp} is paramagnetic and is pulled into a magnetic field.",
  "t2.dia":"All electrons are paired: {sp} is diamagnetic (weakly pushed out of a magnetic field).",
  "t2.data":"Measured: bond length {len} pm, bond energy {en} kJ/mol.","t2.len":"Measured bond length: {len} pm.",
  "t3":"Ask: put O₂²⁻, O₂⁻, O₂ and O₂⁺ in order of bond length. (Bond orders 1, 1.5, 2, 2.5: higher bond order means a shorter, stronger bond, so O₂⁺ is shortest and O₂²⁻ longest.)",
  "t4.oxygen":"Pour liquid oxygen (−183 °C) between the poles of a strong magnet and it hangs there: O₂ has two unpaired electrons in π*2p. Hospitals store oxygen as a liquid in insulated tanks. Liquid nitrogen just runs through.",
  "t4.nitrogen":"N₂ has a triple bond (bond order 3, 946 kJ/mol), so air's nitrogen hardly reacts. Plants cannot use it directly; farmers rely on fertilisers made by the Haber process or on bacteria in legume roots.",
  "t4.helium":"H₂ has bond order 1, but He₂ has 2 bonding and 2 antibonding electrons, so bond order 0. That is why helium in a balloon is made of single atoms.",
  "t4.ions":"Removing an antibonding electron from O₂ gives O₂⁺ (bond order 2.5); adding one gives superoxide O₂⁻ (1.5). Potassium superoxide in breathing equipment for miners and astronauts releases oxygen when it absorbs breath moisture and CO₂.",
  "c.e":"electrons filled: {n} / {e}","c.bo":"bond order",
  "q1":"On the board: {sp}. Find its bond order and say whether it is paramagnetic.",
  "s.e":"total electrons = {e}; fill σ1s, σ*1s, σ2s, σ*2s, then the 2p MOs","s.bo":"BO = ({nb} − {na}) ÷ 2 = {bo}","s.un":"unpaired electrons: {u}","s.short":"higher bond order → shorter, stronger bond",
  "q2":"Use MO theory to find the bond order of {sp}.",
  "q3":"How many unpaired electrons does {sp} have? Is it paramagnetic?",
  "a.un":"{u} unpaired · {m}",
  "q4":"Which has the higher bond order and the shorter bond: {a} or {b}?"
 },
 es:{
   "sw.st.oxygen":"El oxígeno líquido se pega a un imán fuerte, pero el nitrógeno líquido pasa de largo.","sw.st.nitrogen":"El nitrógeno del aire casi nunca reacciona.","sw.st.helium":"El hidrógeno gaseoso está hecho de parejas H₂, pero el helio de un globo son átomos sueltos.","sw.st.ions":"Los equipos de respiración de los mineros usan iones de oxígeno: O₂ con un electrón de más o de menos.","sw.here":"Aquí: <b>{sp}</b>, con {e} electrones en total.","sw.here1":"Aquí: <b>{sp}</b>, con {e} electrón en total.","sw.idea":"Cuando dos átomos se juntan, sus electrones pasan a \"habitaciones\" compartidas (orbitales moleculares). Las habitaciones <b>enlazantes</b> pegan los átomos; las <b>antienlazantes</b> (marcadas con *) los separan. Las habitaciones se llenan desde la más baja, con 2 electrones cada una.","sw.none":"Sin ningún electrón no hay nada que pegue los átomos: no hay enlace.","sw.bo":"Hay {nb} electrones en habitaciones enlazantes y {na} en antienlazantes. Orden de enlace = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = enlace simple, 2 = doble, 3 = triple).","sw.bo1":"Hay {nb} electrón en habitaciones enlazantes y {na} en antienlazantes. Orden de enlace = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = enlace simple, 2 = doble, 3 = triple).","sw.bo0":"Orden de enlace 0: la separación anula el pegamento, así que {sp} no se mantiene unido.","sw.un":"{un} electrones están solos (desapareados), así que {sp} es <b>atraído por un imán</b>.","sw.un1":"{un} electrón está solo (desapareado), así que {sp} es <b>atraído por un imán</b>.","sw.pair":"Todos los electrones están en parejas, así que {sp} <b>no es atraído</b> por un imán.","sw.len":"Su enlace mide {len} pm (pm: billonésimas de metro); un orden de enlace mayor significa un enlace más corto y más fuerte.","sw.try":"Pruébalo: cambia la carga para añadir o quitar un electrón y mira cómo cambia el orden de enlace.",
  "gb.m1":"Energía potencial frente a distancia: muy separados, E = 0; al acercarse, la atracción baja E hasta un mínimo en la longitud de enlace r₀; más cerca, los núcleos se repelen y E sube bruscamente. La profundidad del pozo es la energía de enlace.",
  "gb.mq":"En la curva de energía potencial del {m}, el mínimo está a {r} pm y −{E} kJ por mol. ¿Cuál es la longitud y la energía de enlace, y cuánta energía rompe un solo enlace?",
  "gb.ms1":"longitud de enlace = distancia en el mínimo = {r} pm",
  "gb.ms2":"energía de enlace = profundidad del pozo = {E} kJ por mol",
  "gb.ma":"r₀ = {r} pm; {E} kJ por mol; {e} × 10⁻¹⁹ J por enlace",
  "name":"Teoría de orbitales moleculares (orden de enlace, magnetismo)",
  "fsub":"los orbitales atómicos se combinan en orbitales moleculares enlazantes y antienlazantes; los electrones los llenan por energía (Aufbau, Pauli, Hund); orden de enlace = (enlazantes − antienlazantes) ÷ 2",
  "idea":"Cuando dos átomos se acercan, sus orbitales atómicos se combinan (CLOA) en el mismo número de orbitales moleculares: uno enlazante, de menor energía, con densidad electrónica entre los núcleos, y uno antienlazante (*), de mayor energía, con un nodo entre ellos. Los electrones llenan los OM desde la energía más baja (Aufbau), dos por orbital con espines opuestos (Pauli) y de uno en uno en los orbitales degenerados primero (Hund). Orden de enlace = (N_b − N_a) ÷ 2: si es cero, la molécula no existe; un orden mayor significa un enlace más corto y más fuerte. Los electrones desapareados hacen que una molécula sea paramagnética (la atrae un imán); si todos están apareados es diamagnética. Del Li₂ al N₂ los orbitales π2p están por debajo del σ2p (mezcla s–p); en O₂, F₂ y Ne₂ el σ2p está por debajo de los π2p. La teoría OM explica lo que las estructuras de Lewis no pueden: el O₂ tiene dos electrones desapareados.",
  "p.m":"molécula","p.q":"carga",
  "ex.oxygen":"🏥 El oxígeno líquido se pega a un imán","ex.nitrogen":"🌾 Por qué el N₂ casi no reacciona","ex.helium":"🎈 El H₂ existe, el He₂ no","ex.ions":"⛑️ O₂⁺ y O₂⁻ (equipos de respiración)",
  "v.sp":"especie","v.e":"electrones","v.nb":"N_b / N_a","v.bo":"orden de enlace","v.un":"e⁻ desapareados","v.mag":"magnetismo","v.len":"longitud de enlace",
  "w.para":"paramagnética","w.dia":"diamagnética","w.none":"sin enlace estable",
  "t1":"{sp} tiene {e} electrones: {nb} en OM enlazantes y {na} en antienlazantes. Orden de enlace = ({nb} − {na}) ÷ 2 = {bo}.",
  "t2.no":"Orden de enlace 0: los electrones antienlazantes anulan a los enlazantes, así que {sp} no existe como molécula estable.",
  "t2.para":"{u} electrón(es) desapareado(s): {sp} es paramagnética y un campo magnético la atrae.",
  "t2.dia":"Todos los electrones están apareados: {sp} es diamagnética (un campo magnético la repele un poco).",
  "t2.data":"Medido: longitud de enlace {len} pm, energía de enlace {en} kJ/mol.","t2.len":"Longitud de enlace medida: {len} pm.",
  "t3":"Pregunta: ordena O₂²⁻, O₂⁻, O₂ y O₂⁺ por longitud de enlace. (Órdenes 1, 1.5, 2 y 2.5: a mayor orden, enlace más corto y fuerte, así que el O₂⁺ es el más corto y el O₂²⁻ el más largo.)",
  "t4.oxygen":"Si se vierte oxígeno líquido (−183 °C) entre los polos de un imán potente, queda colgado: el O₂ tiene dos electrones desapareados en π*2p. Los hospitales guardan el oxígeno líquido en tanques aislados. El nitrógeno líquido simplemente pasa de largo.",
  "t4.nitrogen":"El N₂ tiene un enlace triple (orden 3, 946 kJ/mol), así que el nitrógeno del aire casi no reacciona. Las plantas no pueden usarlo directamente; los agricultores dependen de abonos del proceso Haber o de bacterias en las raíces de las leguminosas.",
  "t4.helium":"El H₂ tiene orden de enlace 1, pero el He₂ tiene 2 electrones enlazantes y 2 antienlazantes: orden 0. Por eso el helio de un globo está formado por átomos sueltos.",
  "t4.ions":"Quitar un electrón antienlazante al O₂ da O₂⁺ (orden 2.5); añadir uno da el superóxido O₂⁻ (1.5). El superóxido de potasio de los equipos de respiración de mineros y astronautas libera oxígeno al absorber la humedad y el CO₂ del aliento.",
  "c.e":"electrones colocados: {n} / {e}","c.bo":"orden de enlace",
  "q1":"En la pizarra: {sp}. Calcula su orden de enlace y di si es paramagnética.",
  "s.e":"electrones totales = {e}; se llenan σ1s, σ*1s, σ2s, σ*2s y luego los OM 2p","s.bo":"orden = ({nb} − {na}) ÷ 2 = {bo}","s.un":"electrones desapareados: {u}","s.short":"mayor orden de enlace → enlace más corto y más fuerte",
  "q2":"Usa la teoría OM para hallar el orden de enlace de {sp}.",
  "q3":"¿Cuántos electrones desapareados tiene {sp}? ¿Es paramagnética?",
  "a.un":"{u} desapareados · {m}",
  "q4":"¿Cuál tiene mayor orden de enlace y enlace más corto: {a} o {b}?"
 },
 hi:{
   "sw.st.oxygen":"द्रव ऑक्सीजन तेज़ चुंबक से चिपक जाती है, पर द्रव नाइट्रोजन सीधे बह जाती है।","sw.st.nitrogen":"हवा की नाइट्रोजन शायद ही कभी अभिक्रिया करती है।","sw.st.helium":"हाइड्रोजन गैस H₂ जोड़ों से बनी है, पर गुब्बारे की हीलियम अकेले परमाणु हैं।","sw.st.ions":"खनिकों की साँस किट ऑक्सीजन आयन उपयोग करती है: O₂ जिसमें एक इलेक्ट्रॉन जोड़ा या हटाया गया हो।","sw.here":"यहाँ: <b>{sp}</b>, कुल {e} इलेक्ट्रॉन।","sw.here1":"यहाँ: <b>{sp}</b>, कुल {e} इलेक्ट्रॉन।","sw.idea":"जब दो परमाणु मिलते हैं, उनके इलेक्ट्रॉन साझा \"कमरों\" (आण्विक कक्षकों) में जाते हैं। <b>आबंधी</b> कमरे परमाणुओं को जोड़ते हैं; <b>प्रतिआबंधी</b> कमरे (* चिह्न वाले) उन्हें दूर धकेलते हैं। कमरे सबसे नीचे वाले से भरते हैं, हर एक में 2 इलेक्ट्रॉन।","sw.none":"एक भी इलेक्ट्रॉन न हो तो परमाणुओं को जोड़ने वाला कुछ नहीं: कोई आबंध नहीं।","sw.bo":"{nb} इलेक्ट्रॉन आबंधी कमरों में और {na} प्रतिआबंधी कमरों में हैं। आबंध कोटि = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = एकल आबंध, 2 = द्वि, 3 = त्रि)।","sw.bo1":"{nb} इलेक्ट्रॉन आबंधी कमरों में और {na} प्रतिआबंधी कमरों में है। आबंध कोटि = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = एकल आबंध, 2 = द्वि, 3 = त्रि)।","sw.bo0":"आबंध कोटि 0: धकेलना जोड़ को रद्द कर देता है, इसलिए {sp} जुड़ा नहीं रहता।","sw.un":"{un} इलेक्ट्रॉन अकेले (अयुग्मित) हैं, इसलिए {sp} <b>चुंबक की ओर खिंचता है</b>।","sw.un1":"{un} इलेक्ट्रॉन अकेला (अयुग्मित) है, इसलिए {sp} <b>चुंबक की ओर खिंचता है</b>।","sw.pair":"सभी इलेक्ट्रॉन जोड़ों में हैं, इसलिए {sp} चुंबक से <b>नहीं खिंचता</b>।","sw.len":"इसका आबंध {len} pm लंबा है (pm: मीटर का दस खरबवाँ भाग); अधिक आबंध कोटि यानी छोटा और मज़बूत आबंध।","sw.try":"करके देखिए: आवेश बदलकर एक इलेक्ट्रॉन जोड़िए या हटाइए और आबंध कोटि बदलते देखिए।",
  "gb.m1":"स्थितिज ऊर्जा बनाम दूरी: बहुत दूर E = 0; परमाणु पास आने पर आकर्षण E को आबंध लंबाई r₀ पर न्यूनतम तक घटाता है; और पास धकेलने पर नाभिक प्रतिकर्षित होते हैं और E तेज़ी से बढ़ती है। गर्त की गहराई आबंध ऊर्जा है।",
  "gb.mq":"{m} के स्थितिज ऊर्जा वक्र पर न्यूनतम {r} pm और −{E} kJ प्रति मोल पर है। आबंध लंबाई और आबंध ऊर्जा क्या हैं, और एक आबंध तोड़ने में कितनी ऊर्जा लगती है?",
  "gb.ms1":"आबंध लंबाई = न्यूनतम पर दूरी = {r} pm",
  "gb.ms2":"आबंध ऊर्जा = गर्त की गहराई = {E} kJ प्रति मोल",
  "gb.ma":"r₀ = {r} pm; {E} kJ प्रति मोल; प्रति आबंध {e} × 10⁻¹⁹ J",
  "name":"आण्विक कक्षक सिद्धांत (आबंध कोटि, चुंबकत्व)",
  "fsub":"परमाणु कक्षक मिलकर आबंधी और प्रतिआबंधी आण्विक कक्षक बनाते हैं; इलेक्ट्रॉन ऊर्जा क्रम में भरते हैं (आउफ़बाउ, पाउली, हुंड); आबंध कोटि = (आबंधी − प्रतिआबंधी) ÷ 2",
  "idea":"जब दो परमाणु पास आते हैं, उनके परमाणु कक्षक मिलकर (परमाणु कक्षकों का रैखिक संयोजन) उतने ही आण्विक कक्षक बनाते हैं: कम ऊर्जा वाला आबंधी कक्षक, जिसमें नाभिकों के बीच इलेक्ट्रॉन घनत्व होता है, और अधिक ऊर्जा वाला प्रतिआबंधी कक्षक (*), जिसमें उनके बीच नोड होता है। इलेक्ट्रॉन सबसे कम ऊर्जा से भरते हैं (आउफ़बाउ), हर कक्षक में विपरीत चक्रण वाले दो (पाउली), और समान ऊर्जा वाले कक्षकों में पहले एक-एक (हुंड)। आबंध कोटि = (N_b − N_a) ÷ 2: शून्य हो तो अणु का अस्तित्व नहीं; अधिक आबंध कोटि यानी छोटा और प्रबल आबंध। अयुग्मित इलेक्ट्रॉन अणु को अनुचुंबकीय बनाते हैं (चुंबक की ओर खिंचता है); सब युग्मित हों तो प्रतिचुंबकीय। Li₂ से N₂ तक π2p कक्षक σ2p से नीचे होते हैं (s–p मिश्रण); O₂, F₂ और Ne₂ में σ2p, π2p से नीचे। आण्विक कक्षक सिद्धांत वह समझाता है जो लूइस संरचना नहीं समझा पाती: O₂ में दो अयुग्मित इलेक्ट्रॉन हैं।",
  "p.m":"अणु","p.q":"आवेश",
  "ex.oxygen":"🏥 द्रव ऑक्सीजन चुंबक से चिपकती है","ex.nitrogen":"🌾 N₂ इतनी निष्क्रिय क्यों","ex.helium":"🎈 H₂ है, He₂ नहीं","ex.ions":"⛑️ O₂⁺ और O₂⁻ (श्वसन उपकरण)",
  "v.sp":"स्पीशीज़","v.e":"इलेक्ट्रॉन","v.nb":"N_b / N_a","v.bo":"आबंध कोटि","v.un":"अयुग्मित e⁻","v.mag":"चुंबकत्व","v.len":"आबंध लंबाई",
  "w.para":"अनुचुंबकीय","w.dia":"प्रतिचुंबकीय","w.none":"स्थायी आबंध नहीं",
  "t1":"{sp} में {e} इलेक्ट्रॉन हैं: {nb} आबंधी और {na} प्रतिआबंधी कक्षकों में। आबंध कोटि = ({nb} − {na}) ÷ 2 = {bo}।",
  "t2.no":"आबंध कोटि 0: प्रतिआबंधी इलेक्ट्रॉन आबंधी इलेक्ट्रॉनों का प्रभाव रद्द कर देते हैं, इसलिए {sp} स्थायी अणु के रूप में नहीं रहता।",
  "t2.para":"{u} अयुग्मित इलेक्ट्रॉन: {sp} अनुचुंबकीय है और चुंबकीय क्षेत्र में खिंचता है।",
  "t2.dia":"सभी इलेक्ट्रॉन युग्मित हैं: {sp} प्रतिचुंबकीय है (चुंबकीय क्षेत्र से हल्का-सा बाहर धकेला जाता है)।",
  "t2.data":"मापा गया: आबंध लंबाई {len} pm, आबंध ऊर्जा {en} kJ/मोल।","t2.len":"मापी गई आबंध लंबाई: {len} pm।",
  "t3":"पूछिए: O₂²⁻, O₂⁻, O₂ और O₂⁺ को आबंध लंबाई के क्रम में रखो। (आबंध कोटि 1, 1.5, 2, 2.5: अधिक आबंध कोटि यानी छोटा, प्रबल आबंध, इसलिए O₂⁺ सबसे छोटा और O₂²⁻ सबसे लंबा।)",
  "t4.oxygen":"तेज़ चुंबक के ध्रुवों के बीच द्रव ऑक्सीजन (−183 °C) डालो तो वह वहीं लटक जाती है: O₂ के π*2p में दो अयुग्मित इलेक्ट्रॉन हैं। अस्पताल ऑक्सीजन को ऊष्मारोधी टंकियों में द्रव रूप में रखते हैं। द्रव नाइट्रोजन सीधे बह जाती है।",
  "t4.nitrogen":"N₂ में त्रिआबंध है (आबंध कोटि 3, 946 kJ/मोल), इसलिए वायु की नाइट्रोजन मुश्किल से क्रिया करती है। पौधे इसे सीधे उपयोग नहीं कर पाते; किसान हाबर प्रक्रम से बने उर्वरकों या दलहनी जड़ों के जीवाणुओं पर निर्भर हैं।",
  "t4.helium":"H₂ की आबंध कोटि 1 है, पर He₂ में 2 आबंधी और 2 प्रतिआबंधी इलेक्ट्रॉन हैं, यानी आबंध कोटि 0। इसीलिए गुब्बारे की हीलियम अकेले परमाणुओं से बनी होती है।",
  "t4.ions":"O₂ से एक प्रतिआबंधी इलेक्ट्रॉन हटाने पर O₂⁺ (आबंध कोटि 2.5) और एक जोड़ने पर सुपरऑक्साइड O₂⁻ (1.5) बनता है। खनिकों और अंतरिक्ष यात्रियों के श्वसन उपकरणों का पोटैशियम सुपरऑक्साइड साँस की नमी और CO₂ सोखकर ऑक्सीजन छोड़ता है।",
  "c.e":"भरे इलेक्ट्रॉन: {n} / {e}","c.bo":"आबंध कोटि",
  "q1":"बोर्ड पर: {sp}। इसकी आबंध कोटि ज्ञात करो और बताओ कि यह अनुचुंबकीय है या नहीं।",
  "s.e":"कुल इलेक्ट्रॉन = {e}; σ1s, σ*1s, σ2s, σ*2s, फिर 2p आण्विक कक्षक भरो","s.bo":"आबंध कोटि = ({nb} − {na}) ÷ 2 = {bo}","s.un":"अयुग्मित इलेक्ट्रॉन: {u}","s.short":"अधिक आबंध कोटि → छोटा, प्रबल आबंध",
  "q2":"आण्विक कक्षक सिद्धांत से {sp} की आबंध कोटि ज्ञात करो।",
  "q3":"{sp} में कितने अयुग्मित इलेक्ट्रॉन हैं? क्या यह अनुचुंबकीय है?",
  "a.un":"{u} अयुग्मित · {m}",
  "q4":"किसकी आबंध कोटि अधिक और आबंध छोटा है: {a} या {b}?"
 },
 te:{
   "sw.st.oxygen":"ద్రవ ఆక్సిజన్ బలమైన అయస్కాంతానికి అంటుకుంటుంది, కానీ ద్రవ నైట్రోజన్ నేరుగా జారిపోతుంది.","sw.st.nitrogen":"గాలిలోని నైట్రోజన్ దాదాపు ఎప్పుడూ చర్య జరపదు.","sw.st.helium":"హైడ్రోజన్ వాయువు H₂ జతలతో ఉంటుంది, కానీ బెలూన్‌లోని హీలియం ఒంటరి పరమాణువులు.","sw.st.ions":"గని కార్మికుల శ్వాస కిట్లు ఆక్సిజన్ అయాన్లను వాడతాయి: ఒక ఎలక్ట్రాన్ కలిపిన లేదా తీసిన O₂.","sw.here":"ఇక్కడ: <b>{sp}</b>, మొత్తం ఎలక్ట్రాన్లు {e}.","sw.here1":"ఇక్కడ: <b>{sp}</b>, మొత్తం ఎలక్ట్రాన్ {e}.","sw.idea":"రెండు పరమాణువులు కలిసినప్పుడు, వాటి ఎలక్ట్రాన్లు పంచుకునే \"గదుల్లోకి\" (అణు ఆర్బిటాల్‌లు) వెళ్తాయి. <b>బంధక</b> గదులు పరమాణువులను అతికిస్తాయి; <b>ప్రతిబంధక</b> గదులు (* గుర్తు) వాటిని దూరంగా నెడతాయి. గదులు అతి కింది దాని నుండి నిండుతాయి, ఒక్కోదానిలో 2 ఎలక్ట్రాన్లు.","sw.none":"ఒక్క ఎలక్ట్రాన్ కూడా లేకపోతే పరమాణువులను అతికించేది ఏమీ లేదు: బంధం లేదు.","sw.bo":"బంధక గదుల్లో ఎలక్ట్రాన్లు {nb}, ప్రతిబంధక గదుల్లో {na}. బంధ క్రమం = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = ఏక బంధం, 2 = ద్విబంధం, 3 = త్రిబంధం).","sw.bo1":"బంధక గదుల్లో ఎలక్ట్రాన్ {nb}, ప్రతిబంధక గదుల్లో {na}. బంధ క్రమం = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = ఏక బంధం, 2 = ద్విబంధం, 3 = త్రిబంధం).","sw.bo0":"బంధ క్రమం 0: నెట్టడం అతుకును రద్దు చేస్తుంది, కాబట్టి {sp} కలిసి ఉండదు.","sw.un":"ఒంటరి (జతకాని) ఎలక్ట్రాన్లు {un}, కాబట్టి {sp} <b>అయస్కాంతం వైపు లాగబడుతుంది</b>.","sw.un1":"ఒంటరి (జతకాని) ఎలక్ట్రాన్ {un}, కాబట్టి {sp} <b>అయస్కాంతం వైపు లాగబడుతుంది</b>.","sw.pair":"అన్ని ఎలక్ట్రాన్లూ జతలుగా ఉన్నాయి, కాబట్టి {sp} అయస్కాంతం వైపు <b>లాగబడదు</b>.","sw.len":"దీని బంధం పొడవు {len} pm (pm: మీటరులో లక్ష కోట్లవ వంతు); ఎక్కువ బంధ క్రమం అంటే పొట్టి, బలమైన బంధం.","sw.try":"ప్రయత్నించండి: ఆవేశాన్ని మార్చి ఒక ఎలక్ట్రాన్ కలపండి లేదా తీయండి, బంధ క్రమం మారడం చూడండి.",
  "gb.m1":"స్థితిజ శక్తి వర్సెస్ దూరం: చాలా దూరంలో E = 0; పరమాణువులు దగ్గరయ్యే కొద్దీ ఆకర్షణ E ను బంధ దైర్ఘ్యం r₀ వద్ద కనిష్ఠానికి తగ్గిస్తుంది; ఇంకా దగ్గర చేస్తే కేంద్రకాలు వికర్షించి E వేగంగా పెరుగుతుంది. గుంత లోతే బంధ శక్తి.",
  "gb.mq":"{m} స్థితిజ శక్తి వక్రంపై కనిష్ఠం {r} pm, −{E} kJ ప్రతి మోల్ వద్ద ఉంది. బంధ దైర్ఘ్యం, బంధ శక్తి ఎంత, ఒక బంధాన్ని తెంపడానికి ఎంత శక్తి కావాలి?",
  "gb.ms1":"బంధ దైర్ఘ్యం = కనిష్ఠం వద్ద దూరం = {r} pm",
  "gb.ms2":"బంధ శక్తి = గుంత లోతు = {E} kJ ప్రతి మోల్",
  "gb.ma":"r₀ = {r} pm; {E} kJ ప్రతి మోల్; ఒక బంధానికి {e} × 10⁻¹⁹ J",
  "name":"అణు ఆర్బిటాల్ సిద్ధాంతం (బంధ క్రమం, అయస్కాంతత్వం)",
  "fsub":"పరమాణు ఆర్బిటాల్‌లు కలిసి బంధక, ప్రతిబంధక అణు ఆర్బిటాల్‌లు ఏర్పడతాయి; ఎలక్ట్రాన్లు శక్తి క్రమంలో నిండుతాయి (ఆఫ్‌బౌ, పౌలీ, హుండ్); బంధ క్రమం = (బంధక − ప్రతిబంధక) ÷ 2",
  "idea":"రెండు పరమాణువులు దగ్గరకు వచ్చినప్పుడు వాటి పరమాణు ఆర్బిటాల్‌లు కలిసి (రేఖీయ సంయోగం) అన్నే అణు ఆర్బిటాల్‌లు ఏర్పడతాయి: తక్కువ శక్తి గల బంధక ఆర్బిటాల్, కేంద్రకాల మధ్య ఎలక్ట్రాన్ సాంద్రతతో; ఎక్కువ శక్తి గల ప్రతిబంధక ఆర్బిటాల్ (*), వాటి మధ్య శూన్య తలంతో. ఎలక్ట్రాన్లు అతి తక్కువ శక్తి నుంచి నిండుతాయి (ఆఫ్‌బౌ), ఒక్కో ఆర్బిటాల్‌లో వ్యతిరేక స్పిన్‌తో రెండు (పౌలీ), సమశక్తి ఆర్బిటాల్‌లలో ముందు ఒక్కొక్కటి (హుండ్). బంధ క్రమం = (N_b − N_a) ÷ 2: సున్నా అయితే అణువు ఉండదు; ఎక్కువ బంధ క్రమం అంటే చిన్న, బలమైన బంధం. జతకాని ఎలక్ట్రాన్లు అణువును పారా అయస్కాంత పదార్థంగా చేస్తాయి (అయస్కాంతం ఆకర్షిస్తుంది); అన్నీ జతైతే డయా అయస్కాంతం. Li₂ నుంచి N₂ వరకు π2p ఆర్బిటాల్‌లు σ2p కంటే కింద ఉంటాయి (s–p మిశ్రణం); O₂, F₂, Ne₂ లలో σ2p, π2p కంటే కింద. లూయిస్ నిర్మాణాలు చెప్పలేనిది ఈ సిద్ధాంతం వివరిస్తుంది: O₂ లో రెండు జతకాని ఎలక్ట్రాన్లు ఉన్నాయి.",
  "p.m":"అణువు","p.q":"ఆవేశం",
  "ex.oxygen":"🏥 ద్రవ ఆక్సిజన్ అయస్కాంతానికి అంటుకుంటుంది","ex.nitrogen":"🌾 N₂ ఎందుకు అంత జడం","ex.helium":"🎈 H₂ ఉంది, He₂ లేదు","ex.ions":"⛑️ O₂⁺, O₂⁻ (శ్వాస పరికరాలు)",
  "v.sp":"జాతి","v.e":"ఎలక్ట్రాన్లు","v.nb":"N_b / N_a","v.bo":"బంధ క్రమం","v.un":"జతకాని e⁻","v.mag":"అయస్కాంతత్వం","v.len":"బంధ పొడవు",
  "w.para":"పారా అయస్కాంత","w.dia":"డయా అయస్కాంత","w.none":"స్థిర బంధం లేదు",
  "t1":"{sp} లో {e} ఎలక్ట్రాన్లు: {nb} బంధక, {na} ప్రతిబంధక ఆర్బిటాల్‌లలో. బంధ క్రమం = ({nb} − {na}) ÷ 2 = {bo}.",
  "t2.no":"బంధ క్రమం 0: ప్రతిబంధక ఎలక్ట్రాన్లు బంధక ఎలక్ట్రాన్ల ప్రభావాన్ని రద్దు చేస్తాయి, కాబట్టి {sp} స్థిర అణువుగా ఉండదు.",
  "t2.para":"{u} జతకాని ఎలక్ట్రాన్లు: {sp} పారా అయస్కాంతం, అయస్కాంత క్షేత్రంలోకి లాగబడుతుంది.",
  "t2.dia":"అన్ని ఎలక్ట్రాన్లూ జతగా ఉన్నాయి: {sp} డయా అయస్కాంతం (అయస్కాంత క్షేత్రం దాన్ని కొంచెం బయటకు నెడుతుంది).",
  "t2.data":"కొలిచిన విలువలు: బంధ పొడవు {len} pm, బంధ శక్తి {en} kJ/మోల్.","t2.len":"కొలిచిన బంధ పొడవు: {len} pm.",
  "t3":"అడగండి: O₂²⁻, O₂⁻, O₂, O₂⁺ లను బంధ పొడవు క్రమంలో అమర్చండి. (బంధ క్రమాలు 1, 1.5, 2, 2.5: ఎక్కువ బంధ క్రమం అంటే చిన్న, బలమైన బంధం, కాబట్టి O₂⁺ అతి చిన్నది, O₂²⁻ అతి పొడవైనది.)",
  "t4.oxygen":"బలమైన అయస్కాంత ధ్రువాల మధ్య ద్రవ ఆక్సిజన్ (−183 °C) పోస్తే అది అక్కడే వేలాడుతుంది: O₂ π*2p లో రెండు జతకాని ఎలక్ట్రాన్లు ఉన్నాయి. ఆసుపత్రులు ఆక్సిజన్‌ను ఉష్ణనిరోధక ట్యాంకుల్లో ద్రవంగా నిల్వ చేస్తాయి. ద్రవ నైట్రోజన్ నేరుగా ప్రవహించిపోతుంది.",
  "t4.nitrogen":"N₂ లో త్రిబంధం ఉంది (బంధ క్రమం 3, 946 kJ/మోల్), కాబట్టి గాలిలోని నైట్రోజన్ దాదాపు చర్య జరపదు. మొక్కలు దాన్ని నేరుగా వాడలేవు; రైతులు హేబర్ పద్ధతి ఎరువులపై లేదా పప్పుధాన్యాల వేర్లలోని బ్యాక్టీరియాపై ఆధారపడతారు.",
  "t4.helium":"H₂ బంధ క్రమం 1, కానీ He₂ లో 2 బంధక, 2 ప్రతిబంధక ఎలక్ట్రాన్లు, అంటే బంధ క్రమం 0. అందుకే బెలూన్‌లోని హీలియం ఒంటరి పరమాణువులతో ఉంటుంది.",
  "t4.ions":"O₂ నుంచి ఒక ప్రతిబంధక ఎలక్ట్రాన్ తీస్తే O₂⁺ (బంధ క్రమం 2.5), ఒకటి కలిపితే సూపర్‌ఆక్సైడ్ O₂⁻ (1.5). గని కార్మికులు, వ్యోమగాముల శ్వాస పరికరాల్లోని పొటాషియం సూపర్‌ఆక్సైడ్ శ్వాసలోని తేమ, CO₂ ను పీల్చుకుని ఆక్సిజన్ విడుదల చేస్తుంది.",
  "c.e":"నిండిన ఎలక్ట్రాన్లు: {n} / {e}","c.bo":"బంధ క్రమం",
  "q1":"బోర్డుపై: {sp}. దాని బంధ క్రమం కనుగొని, అది పారా అయస్కాంతమా కాదా చెప్పండి.",
  "s.e":"మొత్తం ఎలక్ట్రాన్లు = {e}; σ1s, σ*1s, σ2s, σ*2s, తర్వాత 2p అణు ఆర్బిటాల్‌లు నింపండి","s.bo":"బంధ క్రమం = ({nb} − {na}) ÷ 2 = {bo}","s.un":"జతకాని ఎలక్ట్రాన్లు: {u}","s.short":"ఎక్కువ బంధ క్రమం → చిన్న, బలమైన బంధం",
  "q2":"అణు ఆర్బిటాల్ సిద్ధాంతంతో {sp} బంధ క్రమం కనుగొనండి.",
  "q3":"{sp} లో ఎన్ని జతకాని ఎలక్ట్రాన్లు ఉన్నాయి? అది పారా అయస్కాంతమా?",
  "a.un":"{u} జతకానివి · {m}",
  "q4":"దేనికి బంధ క్రమం ఎక్కువ, బంధం చిన్నది: {a} లేదా {b}?"
 },
 ta:{
   "sw.st.oxygen":"திரவ ஆக்சிஜன் வலுவான காந்தத்தில் ஒட்டிக்கொள்கிறது, ஆனால் திரவ நைட்ரஜன் நேராக ஓடிவிடுகிறது.","sw.st.nitrogen":"காற்றிலுள்ள நைட்ரஜன் அரிதாகவே வினைபுரிகிறது.","sw.st.helium":"ஹைட்ரஜன் வாயு H₂ இணைகளால் ஆனது, ஆனால் பலூனிலுள்ள ஹீலியம் தனி அணுக்கள்.","sw.st.ions":"சுரங்கத் தொழிலாளர்களின் சுவாசக் கருவிகள் ஆக்சிஜன் அயனிகளைப் பயன்படுத்துகின்றன: ஒரு எலக்ட்ரான் சேர்க்கப்பட்ட அல்லது நீக்கப்பட்ட O₂.","sw.here":"இங்கே: <b>{sp}</b>, மொத்த எலக்ட்ரான்கள் {e}.","sw.here1":"இங்கே: <b>{sp}</b>, மொத்த எலக்ட்ரான் {e}.","sw.idea":"இரண்டு அணுக்கள் சந்திக்கும்போது, அவற்றின் எலக்ட்ரான்கள் பகிர்ந்த \"அறைகளுக்கு\" (மூலக்கூறு ஆர்பிட்டால்கள்) செல்கின்றன. <b>பிணைப்பு</b> அறைகள் அணுக்களை ஒட்டுகின்றன; <b>எதிர்ப்பிணைப்பு</b> அறைகள் (* குறி) அவற்றைத் தள்ளுகின்றன. அறைகள் மிகக் கீழிருந்து நிரம்புகின்றன, ஒவ்வொன்றிலும் 2 எலக்ட்ரான்கள்.","sw.none":"ஒரு எலக்ட்ரானும் இல்லையென்றால் அணுக்களை ஒட்ட எதுவும் இல்லை: பிணைப்பு இல்லை.","sw.bo":"பிணைப்பு அறைகளில் எலக்ட்ரான்கள் {nb}, எதிர்ப்பிணைப்பு அறைகளில் {na}. பிணைப்பு வரிசை = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = ஒற்றைப் பிணைப்பு, 2 = இரட்டை, 3 = மும்மை).","sw.bo1":"பிணைப்பு அறைகளில் எலக்ட்ரான் {nb}, எதிர்ப்பிணைப்பு அறைகளில் {na}. பிணைப்பு வரிசை = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = ஒற்றைப் பிணைப்பு, 2 = இரட்டை, 3 = மும்மை).","sw.bo0":"பிணைப்பு வரிசை 0: தள்ளுதல் ஒட்டுதலை நீக்குகிறது, எனவே {sp} சேர்ந்து இருப்பதில்லை.","sw.un":"தனி (இணையாத) எலக்ட்ரான்கள் {un}, எனவே {sp} <b>காந்தத்தை நோக்கி இழுக்கப்படுகிறது</b>.","sw.un1":"தனி (இணையாத) எலக்ட்ரான் {un}, எனவே {sp} <b>காந்தத்தை நோக்கி இழுக்கப்படுகிறது</b>.","sw.pair":"எல்லா எலக்ட்ரான்களும் இணைகளாக உள்ளன, எனவே {sp} காந்தத்தால் <b>இழுக்கப்படுவதில்லை</b>.","sw.len":"இதன் பிணைப்பு நீளம் {len} pm (pm: மீட்டரில் ஒரு லட்சம் கோடியில் ஒரு பங்கு); அதிக பிணைப்பு வரிசை என்றால் குட்டையான, வலுவான பிணைப்பு.","sw.try":"செய்து பாருங்கள்: மின்னூட்டத்தை மாற்றி ஒரு எலக்ட்ரானைச் சேர்த்தோ நீக்கியோ, பிணைப்பு வரிசை மாறுவதைப் பாருங்கள்.",
  "gb.m1":"நிலை ஆற்றல் எதிர் தொலைவு: வெகு தொலைவில் E = 0; அணுக்கள் நெருங்கும்போது ஈர்ப்பு E ஐப் பிணைப்பு நீளம் r₀ இல் சிறுமத்துக்குக் குறைக்கிறது; இன்னும் நெருக்கினால் உட்கருக்கள் விலக்கி E வேகமாக உயர்கிறது. குழியின் ஆழமே பிணைப்பு ஆற்றல்.",
  "gb.mq":"{m} இன் நிலை ஆற்றல் வளைவில் சிறுமம் {r} pm, −{E} kJ ஒரு மோலுக்கு. பிணைப்பு நீளமும் பிணைப்பு ஆற்றலும் என்ன, ஒரு பிணைப்பை உடைக்க எவ்வளவு ஆற்றல்?",
  "gb.ms1":"பிணைப்பு நீளம் = சிறுமத்தில் தொலைவு = {r} pm",
  "gb.ms2":"பிணைப்பு ஆற்றல் = குழியின் ஆழம் = {E} kJ ஒரு மோலுக்கு",
  "gb.ma":"r₀ = {r} pm; {E} kJ ஒரு மோலுக்கு; ஒரு பிணைப்புக்கு {e} × 10⁻¹⁹ J",
  "name":"மூலக்கூறு ஆர்பிட்டால் கொள்கை (பிணைப்பு வரிசை, காந்தத்தன்மை)",
  "fsub":"அணு ஆர்பிட்டால்கள் இணைந்து பிணைப்பு, எதிர்ப்பிணைப்பு மூலக்கூறு ஆர்பிட்டால்களாகின்றன; எலக்ட்ரான்கள் ஆற்றல் வரிசையில் நிரம்புகின்றன (ஆஃபா, பௌலி, ஹூண்ட்); பிணைப்பு வரிசை = (பிணைப்பு − எதிர்ப்பிணைப்பு) ÷ 2",
  "idea":"இரண்டு அணுக்கள் நெருங்கும்போது அவற்றின் அணு ஆர்பிட்டால்கள் இணைந்து (நேர்கோட்டுச் சேர்க்கை) அதே எண்ணிக்கை மூலக்கூறு ஆர்பிட்டால்கள் உருவாகின்றன: குறைந்த ஆற்றல் உள்ள பிணைப்பு ஆர்பிட்டால், உட்கருக்களுக்கு இடையே எலக்ட்ரான் அடர்த்தியுடன்; அதிக ஆற்றல் உள்ள எதிர்ப்பிணைப்பு ஆர்பிட்டால் (*), அவற்றுக்கு இடையே கணுவுடன். எலக்ட்ரான்கள் குறைந்த ஆற்றலிலிருந்து நிரம்புகின்றன (ஆஃபா), ஒவ்வொரு ஆர்பிட்டாலிலும் எதிர் சுழற்சியுடன் இரண்டு (பௌலி), சம ஆற்றல் ஆர்பிட்டால்களில் முதலில் ஒவ்வொன்றாக (ஹூண்ட்). பிணைப்பு வரிசை = (N_b − N_a) ÷ 2: பூஜ்ஜியம் என்றால் மூலக்கூறு இல்லை; அதிக பிணைப்பு வரிசை என்றால் குட்டையான, வலிமையான பிணைப்பு. இணையாத எலக்ட்ரான்கள் மூலக்கூறைப் பாரா காந்தத்தன்மை உடையதாக்குகின்றன (காந்தம் ஈர்க்கும்); அனைத்தும் இணைந்திருந்தால் டயா காந்தத்தன்மை. Li₂ முதல் N₂ வரை π2p ஆர்பிட்டால்கள் σ2p க்குக் கீழே (s–p கலப்பு); O₂, F₂, Ne₂ இல் σ2p, π2p க்குக் கீழே. லூயிஸ் அமைப்புகள் விளக்க முடியாததை இக்கொள்கை விளக்குகிறது: O₂ இல் இரண்டு இணையாத எலக்ட்ரான்கள் உள்ளன.",
  "p.m":"மூலக்கூறு","p.q":"மின்சுமை",
  "ex.oxygen":"🏥 திரவ ஆக்சிஜன் காந்தத்தில் ஒட்டுகிறது","ex.nitrogen":"🌾 N₂ ஏன் இவ்வளவு மந்தம்","ex.helium":"🎈 H₂ உண்டு, He₂ இல்லை","ex.ions":"⛑️ O₂⁺, O₂⁻ (சுவாசக் கருவிகள்)",
  "v.sp":"வகைப்பொருள்","v.e":"எலக்ட்ரான்கள்","v.nb":"N_b / N_a","v.bo":"பிணைப்பு வரிசை","v.un":"இணையாத e⁻","v.mag":"காந்தத்தன்மை","v.len":"பிணைப்பு நீளம்",
  "w.para":"பாரா காந்தம்","w.dia":"டயா காந்தம்","w.none":"நிலையான பிணைப்பு இல்லை",
  "t1":"{sp} இல் {e} எலக்ட்ரான்கள்: {nb} பிணைப்பு, {na} எதிர்ப்பிணைப்பு ஆர்பிட்டால்களில். பிணைப்பு வரிசை = ({nb} − {na}) ÷ 2 = {bo}.",
  "t2.no":"பிணைப்பு வரிசை 0: எதிர்ப்பிணைப்பு எலக்ட்ரான்கள் பிணைப்பு எலக்ட்ரான்களின் விளைவை நீக்குகின்றன, எனவே {sp} நிலையான மூலக்கூறாக இல்லை.",
  "t2.para":"{u} இணையாத எலக்ட்ரான்கள்: {sp} பாரா காந்தம், காந்தப்புலத்துக்குள் இழுக்கப்படுகிறது.",
  "t2.dia":"எல்லா எலக்ட்ரான்களும் இணைந்துள்ளன: {sp} டயா காந்தம் (காந்தப்புலம் அதைச் சற்று வெளியே தள்ளுகிறது).",
  "t2.data":"அளந்த மதிப்புகள்: பிணைப்பு நீளம் {len} pm, பிணைப்பு ஆற்றல் {en} kJ/மோல்.","t2.len":"அளந்த பிணைப்பு நீளம்: {len} pm.",
  "t3":"கேளுங்கள்: O₂²⁻, O₂⁻, O₂, O₂⁺ ஆகியவற்றைப் பிணைப்பு நீள வரிசையில் அடுக்குக. (பிணைப்பு வரிசைகள் 1, 1.5, 2, 2.5: அதிக வரிசை என்றால் குட்டையான, வலிமையான பிணைப்பு; எனவே O₂⁺ மிகக் குட்டை, O₂²⁻ மிக நீளம்.)",
  "t4.oxygen":"வலிமையான காந்தத்தின் துருவங்களுக்கு இடையே திரவ ஆக்சிஜனை (−183 °C) ஊற்றினால் அது அங்கேயே தொங்குகிறது: O₂ இன் π*2p இல் இரண்டு இணையாத எலக்ட்ரான்கள் உள்ளன. மருத்துவமனைகள் ஆக்சிஜனை வெப்பக்காப்புத் தொட்டிகளில் திரவமாகச் சேமிக்கின்றன. திரவ நைட்ரஜன் நேராக ஓடிவிடுகிறது.",
  "t4.nitrogen":"N₂ இல் முப்பிணைப்பு உள்ளது (பிணைப்பு வரிசை 3, 946 kJ/மோல்), எனவே காற்றின் நைட்ரஜன் அரிதாகவே வினைபுரிகிறது. தாவரங்கள் அதை நேரடியாகப் பயன்படுத்த முடியாது; விவசாயிகள் ஹேபர் முறை உரங்களையோ பருப்புத் தாவர வேர்களின் பாக்டீரியாவையோ நம்பியுள்ளனர்.",
  "t4.helium":"H₂ இன் பிணைப்பு வரிசை 1, ஆனால் He₂ இல் 2 பிணைப்பு, 2 எதிர்ப்பிணைப்பு எலக்ட்ரான்கள், எனவே வரிசை 0. அதனால்தான் பலூனில் உள்ள ஹீலியம் தனித்த அணுக்களால் ஆனது.",
  "t4.ions":"O₂ இலிருந்து ஒரு எதிர்ப்பிணைப்பு எலக்ட்ரானை நீக்கினால் O₂⁺ (வரிசை 2.5), ஒன்றைச் சேர்த்தால் சூப்பர்ஆக்சைடு O₂⁻ (1.5). சுரங்கத் தொழிலாளர், விண்வெளி வீரர்களின் சுவாசக் கருவிகளில் உள்ள பொட்டாசியம் சூப்பர்ஆக்சைடு மூச்சின் ஈரத்தையும் CO₂ ஐயும் உறிஞ்சி ஆக்சிஜனை வெளியிடுகிறது.",
  "c.e":"நிரம்பிய எலக்ட்ரான்கள்: {n} / {e}","c.bo":"பிணைப்பு வரிசை",
  "q1":"பலகையில்: {sp}. அதன் பிணைப்பு வரிசையைக் கண்டு, அது பாரா காந்தமா எனக் கூறுக.",
  "s.e":"மொத்த எலக்ட்ரான்கள் = {e}; σ1s, σ*1s, σ2s, σ*2s, பின் 2p மூலக்கூறு ஆர்பிட்டால்களை நிரப்புக","s.bo":"பிணைப்பு வரிசை = ({nb} − {na}) ÷ 2 = {bo}","s.un":"இணையாத எலக்ட்ரான்கள்: {u}","s.short":"அதிக பிணைப்பு வரிசை → குட்டையான, வலிமையான பிணைப்பு",
  "q2":"மூலக்கூறு ஆர்பிட்டால் கொள்கையால் {sp} இன் பிணைப்பு வரிசையைக் காண்க.",
  "q3":"{sp} இல் எத்தனை இணையாத எலக்ட்ரான்கள் உள்ளன? அது பாரா காந்தமா?",
  "a.un":"{u} இணையாதவை · {m}",
  "q4":"எதற்குப் பிணைப்பு வரிசை அதிகம், பிணைப்பு குட்டை: {a} அல்லது {b}?"
 },
 kn:{
   "sw.st.oxygen":"ದ್ರವ ಆಕ್ಸಿಜನ್ ಬಲವಾದ ಕಾಂತಕ್ಕೆ ಅಂಟಿಕೊಳ್ಳುತ್ತದೆ, ಆದರೆ ದ್ರವ ನೈಟ್ರೋಜನ್ ನೇರವಾಗಿ ಹರಿದುಹೋಗುತ್ತದೆ.","sw.st.nitrogen":"ಗಾಳಿಯ ನೈಟ್ರೋಜನ್ ಅಪರೂಪಕ್ಕೆ ಮಾತ್ರ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.","sw.st.helium":"ಹೈಡ್ರೋಜನ್ ಅನಿಲ H₂ ಜೋಡಿಗಳಿಂದ ಆಗಿದೆ, ಆದರೆ ಬಲೂನಿನ ಹೀಲಿಯಮ್ ಒಂಟಿ ಪರಮಾಣುಗಳು.","sw.st.ions":"ಗಣಿ ಕಾರ್ಮಿಕರ ಉಸಿರಾಟದ ಕಿಟ್‌ಗಳು ಆಕ್ಸಿಜನ್ ಅಯಾನುಗಳನ್ನು ಬಳಸುತ್ತವೆ: ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಸೇರಿಸಿದ ಅಥವಾ ತೆಗೆದ O₂.","sw.here":"ಇಲ್ಲಿ: <b>{sp}</b>, ಒಟ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {e}.","sw.here1":"ಇಲ್ಲಿ: <b>{sp}</b>, ಒಟ್ಟು ಎಲೆಕ್ಟ್ರಾನ್ {e}.","sw.idea":"ಎರಡು ಪರಮಾಣುಗಳು ಸೇರಿದಾಗ, ಅವುಗಳ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹಂಚಿಕೊಂಡ \"ಕೋಣೆಗಳಿಗೆ\" (ಅಣು ಕಕ್ಷಕಗಳು) ಹೋಗುತ್ತವೆ. <b>ಬಂಧಕ</b> ಕೋಣೆಗಳು ಪರಮಾಣುಗಳನ್ನು ಅಂಟಿಸುತ್ತವೆ; <b>ಪ್ರತಿಬಂಧಕ</b> ಕೋಣೆಗಳು (* ಗುರುತು) ಅವುಗಳನ್ನು ದೂರ ತಳ್ಳುತ್ತವೆ. ಕೋಣೆಗಳು ಅತಿ ಕೆಳಗಿನದರಿಂದ ತುಂಬುತ್ತವೆ, ಪ್ರತಿಯೊಂದರಲ್ಲಿ 2 ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು.","sw.none":"ಒಂದೂ ಎಲೆಕ್ಟ್ರಾನ್ ಇಲ್ಲದಿದ್ದರೆ ಪರಮಾಣುಗಳನ್ನು ಅಂಟಿಸಲು ಏನೂ ಇಲ್ಲ: ಬಂಧ ಇಲ್ಲ.","sw.bo":"ಬಂಧಕ ಕೋಣೆಗಳಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {nb}, ಪ್ರತಿಬಂಧಕ ಕೋಣೆಗಳಲ್ಲಿ {na}. ಬಂಧ ಶ್ರೇಣಿ = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = ಏಕ ಬಂಧ, 2 = ದ್ವಿ, 3 = ತ್ರಿ).","sw.bo1":"ಬಂಧಕ ಕೋಣೆಗಳಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್ {nb}, ಪ್ರತಿಬಂಧಕ ಕೋಣೆಗಳಲ್ಲಿ {na}. ಬಂಧ ಶ್ರೇಣಿ = ({nb} − {na}) ÷ 2 = <b>{bo}</b> (1 = ಏಕ ಬಂಧ, 2 = ದ್ವಿ, 3 = ತ್ರಿ).","sw.bo0":"ಬಂಧ ಶ್ರೇಣಿ 0: ತಳ್ಳುವಿಕೆ ಅಂಟನ್ನು ರದ್ದುಗೊಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ {sp} ಒಟ್ಟಿಗೆ ಉಳಿಯುವುದಿಲ್ಲ.","sw.un":"ಒಂಟಿ (ಜೋಡಿಯಾಗದ) ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {un}, ಆದ್ದರಿಂದ {sp} <b>ಕಾಂತದ ಕಡೆಗೆ ಸೆಳೆಯಲ್ಪಡುತ್ತದೆ</b>.","sw.un1":"ಒಂಟಿ (ಜೋಡಿಯಾಗದ) ಎಲೆಕ್ಟ್ರಾನ್ {un}, ಆದ್ದರಿಂದ {sp} <b>ಕಾಂತದ ಕಡೆಗೆ ಸೆಳೆಯಲ್ಪಡುತ್ತದೆ</b>.","sw.pair":"ಎಲ್ಲಾ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಜೋಡಿಗಳಲ್ಲಿವೆ, ಆದ್ದರಿಂದ {sp} ಕಾಂತದಿಂದ <b>ಸೆಳೆಯಲ್ಪಡುವುದಿಲ್ಲ</b>.","sw.len":"ಇದರ ಬಂಧದ ಉದ್ದ {len} pm (pm: ಮೀಟರಿನ ಲಕ್ಷ ಕೋಟಿಯ ಒಂದು ಭಾಗ); ಹೆಚ್ಚಿನ ಬಂಧ ಶ್ರೇಣಿ ಎಂದರೆ ಚಿಕ್ಕ, ಬಲವಾದ ಬಂಧ.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಆವೇಶವನ್ನು ಬದಲಿಸಿ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಸೇರಿಸಿ ಅಥವಾ ತೆಗೆದು, ಬಂಧ ಶ್ರೇಣಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "gb.m1":"ಸ್ಥಿತಿ ಶಕ್ತಿ ಮತ್ತು ದೂರ: ಬಹಳ ದೂರದಲ್ಲಿ E = 0; ಪರಮಾಣುಗಳು ಹತ್ತಿರ ಬಂದಂತೆ ಆಕರ್ಷಣೆ E ಯನ್ನು ಬಂಧದ ಉದ್ದ r₀ ನಲ್ಲಿ ಕನಿಷ್ಠಕ್ಕೆ ಇಳಿಸುತ್ತದೆ; ಇನ್ನೂ ಹತ್ತಿರ ತಳ್ಳಿದರೆ ಬೀಜಕೇಂದ್ರಗಳು ವಿಕರ್ಷಿಸಿ E ತೀವ್ರವಾಗಿ ಏರುತ್ತದೆ. ಗುಂಡಿಯ ಆಳವೇ ಬಂಧ ಶಕ್ತಿ.",
  "gb.mq":"{m} ನ ಸ್ಥಿತಿ ಶಕ್ತಿ ವಕ್ರದ ಕನಿಷ್ಠ {r} pm ಮತ್ತು −{E} kJ ಪ್ರತಿ ಮೋಲ್‌ನಲ್ಲಿದೆ. ಬಂಧದ ಉದ್ದ ಮತ್ತು ಬಂಧ ಶಕ್ತಿ ಎಷ್ಟು, ಒಂದು ಬಂಧ ಮುರಿಯಲು ಎಷ್ಟು ಶಕ್ತಿ?",
  "gb.ms1":"ಬಂಧದ ಉದ್ದ = ಕನಿಷ್ಠದಲ್ಲಿನ ದೂರ = {r} pm",
  "gb.ms2":"ಬಂಧ ಶಕ್ತಿ = ಗುಂಡಿಯ ಆಳ = {E} kJ ಪ್ರತಿ ಮೋಲ್",
  "gb.ma":"r₀ = {r} pm; {E} kJ ಪ್ರತಿ ಮೋಲ್; ಪ್ರತಿ ಬಂಧಕ್ಕೆ {e} × 10⁻¹⁹ J",
  "name":"ಅಣು ಕಕ್ಷಕ ಸಿದ್ಧಾಂತ (ಬಂಧ ಶ್ರೇಣಿ, ಕಾಂತೀಯತೆ)",
  "fsub":"ಪರಮಾಣು ಕಕ್ಷಕಗಳು ಸೇರಿ ಬಂಧಕ ಮತ್ತು ಪ್ರತಿಬಂಧಕ ಅಣು ಕಕ್ಷಕಗಳಾಗುತ್ತವೆ; ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಶಕ್ತಿ ಕ್ರಮದಲ್ಲಿ ತುಂಬುತ್ತವೆ (ಆಫ್‌ಬೌ, ಪೌಲಿ, ಹುಂಡ್); ಬಂಧ ಶ್ರೇಣಿ = (ಬಂಧಕ − ಪ್ರತಿಬಂಧಕ) ÷ 2",
  "idea":"ಎರಡು ಪರಮಾಣುಗಳು ಹತ್ತಿರ ಬಂದಾಗ ಅವುಗಳ ಪರಮಾಣು ಕಕ್ಷಕಗಳು ಸೇರಿ (ರೇಖೀಯ ಸಂಯೋಜನೆ) ಅಷ್ಟೇ ಅಣು ಕಕ್ಷಕಗಳಾಗುತ್ತವೆ: ಕಡಿಮೆ ಶಕ್ತಿಯ ಬಂಧಕ ಕಕ್ಷಕ, ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳ ನಡುವೆ ಎಲೆಕ್ಟ್ರಾನ್ ಸಾಂದ್ರತೆಯೊಂದಿಗೆ; ಹೆಚ್ಚು ಶಕ್ತಿಯ ಪ್ರತಿಬಂಧಕ ಕಕ್ಷಕ (*), ಅವುಗಳ ನಡುವೆ ಶೂನ್ಯ ತಲದೊಂದಿಗೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕಡಿಮೆ ಶಕ್ತಿಯಿಂದ ತುಂಬುತ್ತವೆ (ಆಫ್‌ಬೌ), ಪ್ರತಿ ಕಕ್ಷಕದಲ್ಲಿ ವಿರುದ್ಧ ಸ್ಪಿನ್‌ನ ಎರಡು (ಪೌಲಿ), ಸಮಶಕ್ತಿ ಕಕ್ಷಕಗಳಲ್ಲಿ ಮೊದಲು ಒಂದೊಂದು (ಹುಂಡ್). ಬಂಧ ಶ್ರೇಣಿ = (N_b − N_a) ÷ 2: ಸೊನ್ನೆಯಾದರೆ ಅಣು ಇರುವುದಿಲ್ಲ; ಹೆಚ್ಚು ಬಂಧ ಶ್ರೇಣಿ ಎಂದರೆ ಚಿಕ್ಕ, ಪ್ರಬಲ ಬಂಧ. ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಅಣುವನ್ನು ಅನುಕಾಂತೀಯ ಮಾಡುತ್ತವೆ (ಕಾಂತ ಆಕರ್ಷಿಸುತ್ತದೆ); ಎಲ್ಲವೂ ಜೋಡಿಯಾಗಿದ್ದರೆ ಪ್ರತಿಕಾಂತೀಯ. Li₂ ನಿಂದ N₂ ವರೆಗೆ π2p ಕಕ್ಷಕಗಳು σ2p ಗಿಂತ ಕೆಳಗೆ (s–p ಮಿಶ್ರಣ); O₂, F₂, Ne₂ ನಲ್ಲಿ σ2p, π2p ಗಿಂತ ಕೆಳಗೆ. ಲೂಯಿಸ್ ರಚನೆಗಳು ವಿವರಿಸಲಾಗದ್ದನ್ನು ಈ ಸಿದ್ಧಾಂತ ವಿವರಿಸುತ್ತದೆ: O₂ ನಲ್ಲಿ ಎರಡು ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ.",
  "p.m":"ಅಣು","p.q":"ಆವೇಶ",
  "ex.oxygen":"🏥 ದ್ರವ ಆಕ್ಸಿಜನ್ ಕಾಂತಕ್ಕೆ ಅಂಟುತ್ತದೆ","ex.nitrogen":"🌾 N₂ ಏಕೆ ಇಷ್ಟು ಜಡ","ex.helium":"🎈 H₂ ಇದೆ, He₂ ಇಲ್ಲ","ex.ions":"⛑️ O₂⁺, O₂⁻ (ಉಸಿರಾಟ ಉಪಕರಣ)",
  "v.sp":"ಪ್ರಭೇದ","v.e":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.nb":"N_b / N_a","v.bo":"ಬಂಧ ಶ್ರೇಣಿ","v.un":"ಜೋಡಿಯಾಗದ e⁻","v.mag":"ಕಾಂತೀಯತೆ","v.len":"ಬಂಧದ ಉದ್ದ",
  "w.para":"ಅನುಕಾಂತೀಯ","w.dia":"ಪ್ರತಿಕಾಂತೀಯ","w.none":"ಸ್ಥಿರ ಬಂಧ ಇಲ್ಲ",
  "t1":"{sp} ನಲ್ಲಿ {e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {nb} ಬಂಧಕ, {na} ಪ್ರತಿಬಂಧಕ ಕಕ್ಷಕಗಳಲ್ಲಿ. ಬಂಧ ಶ್ರೇಣಿ = ({nb} − {na}) ÷ 2 = {bo}.",
  "t2.no":"ಬಂಧ ಶ್ರೇಣಿ 0: ಪ್ರತಿಬಂಧಕ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಬಂಧಕ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಪರಿಣಾಮವನ್ನು ರದ್ದುಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ {sp} ಸ್ಥಿರ ಅಣುವಾಗಿ ಇರುವುದಿಲ್ಲ.",
  "t2.para":"{u} ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {sp} ಅನುಕಾಂತೀಯ, ಕಾಂತಕ್ಷೇತ್ರದೊಳಗೆ ಎಳೆಯಲ್ಪಡುತ್ತದೆ.",
  "t2.dia":"ಎಲ್ಲಾ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಜೋಡಿಯಾಗಿವೆ: {sp} ಪ್ರತಿಕಾಂತೀಯ (ಕಾಂತಕ್ಷೇತ್ರ ಅದನ್ನು ಸ್ವಲ್ಪ ಹೊರಕ್ಕೆ ತಳ್ಳುತ್ತದೆ).",
  "t2.data":"ಅಳೆದ ಮೌಲ್ಯಗಳು: ಬಂಧದ ಉದ್ದ {len} pm, ಬಂಧ ಶಕ್ತಿ {en} kJ/ಮೋಲ್.","t2.len":"ಅಳೆದ ಬಂಧದ ಉದ್ದ: {len} pm.",
  "t3":"ಕೇಳಿ: O₂²⁻, O₂⁻, O₂, O₂⁺ ಅನ್ನು ಬಂಧದ ಉದ್ದದ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ. (ಬಂಧ ಶ್ರೇಣಿಗಳು 1, 1.5, 2, 2.5: ಹೆಚ್ಚು ಶ್ರೇಣಿ ಎಂದರೆ ಚಿಕ್ಕ, ಪ್ರಬಲ ಬಂಧ; ಆದ್ದರಿಂದ O₂⁺ ಅತಿ ಚಿಕ್ಕದು, O₂²⁻ ಅತಿ ಉದ್ದ.)",
  "t4.oxygen":"ಪ್ರಬಲ ಕಾಂತದ ಧ್ರುವಗಳ ನಡುವೆ ದ್ರವ ಆಕ್ಸಿಜನ್ (−183 °C) ಸುರಿದರೆ ಅದು ಅಲ್ಲೇ ನೇತಾಡುತ್ತದೆ: O₂ ನ π*2p ನಲ್ಲಿ ಎರಡು ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ. ಆಸ್ಪತ್ರೆಗಳು ಆಕ್ಸಿಜನ್ ಅನ್ನು ಉಷ್ಣನಿರೋಧಕ ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ದ್ರವವಾಗಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ. ದ್ರವ ನೈಟ್ರೋಜನ್ ನೇರವಾಗಿ ಹರಿದುಹೋಗುತ್ತದೆ.",
  "t4.nitrogen":"N₂ ನಲ್ಲಿ ತ್ರಿಬಂಧ ಇದೆ (ಬಂಧ ಶ್ರೇಣಿ 3, 946 kJ/ಮೋಲ್), ಆದ್ದರಿಂದ ಗಾಳಿಯ ನೈಟ್ರೋಜನ್ ಬಹಳ ಕಡಿಮೆ ವರ್ತಿಸುತ್ತದೆ. ಸಸ್ಯಗಳು ಅದನ್ನು ನೇರವಾಗಿ ಬಳಸಲಾರವು; ರೈತರು ಹೇಬರ್ ವಿಧಾನದ ಗೊಬ್ಬರಗಳು ಅಥವಾ ದ್ವಿದಳ ಸಸ್ಯಗಳ ಬೇರುಗಳ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಅವಲಂಬಿಸುತ್ತಾರೆ.",
  "t4.helium":"H₂ ನ ಬಂಧ ಶ್ರೇಣಿ 1, ಆದರೆ He₂ ನಲ್ಲಿ 2 ಬಂಧಕ ಮತ್ತು 2 ಪ್ರತಿಬಂಧಕ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಅಂದರೆ ಶ್ರೇಣಿ 0. ಅದಕ್ಕೇ ಬಲೂನಿನ ಹೀಲಿಯಂ ಒಂಟಿ ಪರಮಾಣುಗಳಿಂದ ಕೂಡಿದೆ.",
  "t4.ions":"O₂ ನಿಂದ ಒಂದು ಪ್ರತಿಬಂಧಕ ಎಲೆಕ್ಟ್ರಾನ್ ತೆಗೆದರೆ O₂⁺ (ಶ್ರೇಣಿ 2.5), ಒಂದನ್ನು ಸೇರಿಸಿದರೆ ಸೂಪರ್‌ಆಕ್ಸೈಡ್ O₂⁻ (1.5). ಗಣಿ ಕಾರ್ಮಿಕರು ಮತ್ತು ಗಗನಯಾತ್ರಿಗಳ ಉಸಿರಾಟ ಉಪಕರಣಗಳ ಪೊಟ್ಯಾಸಿಯಂ ಸೂಪರ್‌ಆಕ್ಸೈಡ್ ಉಸಿರಿನ ತೇವ ಮತ್ತು CO₂ ಹೀರಿ ಆಕ್ಸಿಜನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ.",
  "c.e":"ತುಂಬಿದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {n} / {e}","c.bo":"ಬಂಧ ಶ್ರೇಣಿ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {sp}. ಅದರ ಬಂಧ ಶ್ರೇಣಿ ಕಂಡುಹಿಡಿದು, ಅದು ಅನುಕಾಂತೀಯವೇ ಎಂದು ತಿಳಿಸಿ.",
  "s.e":"ಒಟ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು = {e}; σ1s, σ*1s, σ2s, σ*2s, ನಂತರ 2p ಅಣು ಕಕ್ಷಕಗಳನ್ನು ತುಂಬಿ","s.bo":"ಬಂಧ ಶ್ರೇಣಿ = ({nb} − {na}) ÷ 2 = {bo}","s.un":"ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {u}","s.short":"ಹೆಚ್ಚು ಬಂಧ ಶ್ರೇಣಿ → ಚಿಕ್ಕ, ಪ್ರಬಲ ಬಂಧ",
  "q2":"ಅಣು ಕಕ್ಷಕ ಸಿದ್ಧಾಂತದಿಂದ {sp} ನ ಬಂಧ ಶ್ರೇಣಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{sp} ನಲ್ಲಿ ಎಷ್ಟು ಜೋಡಿಯಾಗದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ? ಅದು ಅನುಕಾಂತೀಯವೇ?",
  "a.un":"{u} ಜೋಡಿಯಾಗದವು · {m}",
  "q4":"ಯಾವುದರ ಬಂಧ ಶ್ರೇಣಿ ಹೆಚ್ಚು, ಬಂಧ ಚಿಕ್ಕದು: {a} ಅಥವಾ {b}?"
 }
},
kw:{
  en:{law:["molecular orbital","bond order","antibonding","mo diagram","lcao"],
    ex:{oxygen:["liquid oxygen","magnet","oxygen tank","hospital oxygen"],nitrogen:["unreactive","inert","nitrogen gas","triple bond","fertiliser"],helium:["balloon","helium","he2"],ions:["superoxide","superoxide ion","o2⁻","breathing apparatus","dioxygenyl","o2+","o2-","peroxide"]},
    param:{q:["charge"]},mw:["molecular orbital","bond order","antibonding"],
    s1:["hydrogen"],s2:["helium"],s3:["lithium"],s4:["beryllium"],s5:["boron"],s6:["carbon"],s7:["nitrogen"],s8:["oxygen"],s9:["fluorine"],s10:["neon"],
    per:["peroxide"],sup:["superoxide"],cat:["cation","positive ion"],an:["anion","negative ion"]},
  es:{law:["orbital molecular","orbitales moleculares","orden de enlace","antienlazante"],
    ex:{oxygen:["oxígeno líquido","imán","tanque de oxígeno"],nitrogen:["no reacciona","inerte","nitrógeno","triple enlace","abono"],helium:["globo","helio","he2"],ions:["superóxido","equipo de respiración","o2+","o2-","peróxido"]},
    param:{q:["carga"]},mw:["orbital molecular","orbitales moleculares","orden de enlace","antienlazante"],
    s1:["hidrógeno"],s2:["helio"],s3:["litio"],s4:["berilio"],s5:["boro"],s6:["carbono"],s7:["nitrógeno"],s8:["oxígeno"],s9:["flúor"],s10:["neón"],
    per:["peróxido"],sup:["superóxido"],cat:["catión"],an:["anión"]},
  hi:{law:["आण्विक कक्षक","आबंध कोटि","प्रतिआबंधी"],
    ex:{oxygen:["द्रव ऑक्सीजन","चुंबक","ऑक्सीजन टंकी"],nitrogen:["निष्क्रिय","नाइट्रोजन","त्रिआबंध","उर्वरक"],helium:["गुब्बारा","गुब्बारे","हीलियम"],ions:["सुपरऑक्साइड","श्वसन उपकरण","परॉक्साइड"]},
    param:{q:["आवेश"]},mw:["आण्विक कक्षक","आबंध कोटि","प्रतिआबंधी"],
    s1:["हाइड्रोजन"],s2:["हीलियम"],s3:["लीथियम"],s4:["बेरिलियम"],s5:["बोरॉन"],s6:["कार्बन"],s7:["नाइट्रोजन"],s8:["ऑक्सीजन"],s9:["फ़्लुओरीन","फ्लुओरीन"],s10:["नियॉन"],
    per:["परॉक्साइड"],sup:["सुपरऑक्साइड"],cat:["धनायन"],an:["ऋणायन"]},
  te:{law:["అణు ఆర్బిటాల్","బంధ క్రమం","ప్రతిబంధక"],
    ex:{oxygen:["ద్రవ ఆక్సిజన్","అయస్కాంత","ఆక్సిజన్ ట్యాంక్"],nitrogen:["జడ","నైట్రోజన్","త్రిబంధ","ఎరువు"],helium:["బెలూన్","హీలియం"],ions:["సూపర్‌ఆక్సైడ్","సూపర్ ఆక్సైడ్","శ్వాస పరికర","పెరాక్సైడ్"]},
    param:{q:["ఆవేశం"]},mw:["అణు ఆర్బిటాల్","బంధ క్రమం","ప్రతిబంధక"],
    s1:["హైడ్రోజన్"],s2:["హీలియం"],s3:["లిథియం"],s4:["బెరీలియం"],s5:["బోరాన్"],s6:["కార్బన్"],s7:["నైట్రోజన్"],s8:["ఆక్సిజన్"],s9:["ఫ్లోరిన్"],s10:["నియాన్"],
    per:["పెరాక్సైడ్"],sup:["సూపర్‌ఆక్సైడ్","సూపర్ ఆక్సైడ్"],cat:["కాటయాన్"],an:["ఆనయాన్"]},
  ta:{law:["மூலக்கூறு ஆர்பிட்டால்","பிணைப்பு வரிசை","எதிர்ப்பிணைப்பு"],
    ex:{oxygen:["திரவ ஆக்சிஜன்","காந்தம்","ஆக்சிஜன் தொட்டி"],nitrogen:["மந்த","நைட்ரஜன்","முப்பிணைப்பு","உரம்"],helium:["பலூன்","ஹீலியம்"],ions:["சூப்பர்ஆக்சைடு","சுவாசக் கருவி","பெராக்சைடு"]},
    param:{q:["மின்சுமை"]},mw:["மூலக்கூறு ஆர்பிட்டால்","பிணைப்பு வரிசை","எதிர்ப்பிணைப்பு"],
    s1:["ஹைட்ரஜன்"],s2:["ஹீலியம்"],s3:["லித்தியம்"],s4:["பெரிலியம்"],s5:["போரான்"],s6:["கார்பன்"],s7:["நைட்ரஜன்"],s8:["ஆக்சிஜன்"],s9:["ஃப்ளூரின்"],s10:["நியான்"],
    per:["பெராக்சைடு"],sup:["சூப்பர்ஆக்சைடு"],cat:["நேரயனி"],an:["எதிரயனி"]},
  kn:{law:["ಅಣು ಕಕ್ಷಕ","ಬಂಧ ಶ್ರೇಣಿ","ಪ್ರತಿಬಂಧಕ"],
    ex:{oxygen:["ದ್ರವ ಆಕ್ಸಿಜನ್","ಕಾಂತ","ಆಕ್ಸಿಜನ್ ಟ್ಯಾಂಕ್"],nitrogen:["ಜಡ","ನೈಟ್ರೋಜನ್","ತ್ರಿಬಂಧ","ಗೊಬ್ಬರ"],helium:["ಬಲೂನ್","ಹೀಲಿಯಂ"],ions:["ಸೂಪರ್‌ಆಕ್ಸೈಡ್","ಸೂಪರ್ ಆಕ್ಸೈಡ್","ಉಸಿರಾಟ ಉಪಕರಣ","ಪೆರಾಕ್ಸೈಡ್"]},
    param:{q:["ಆವೇಶ"]},mw:["ಅಣು ಕಕ್ಷಕ","ಬಂಧ ಶ್ರೇಣಿ","ಪ್ರತಿಬಂಧಕ"],
    s1:["ಹೈಡ್ರೋಜನ್"],s2:["ಹೀಲಿಯಂ"],s3:["ಲಿಥಿಯಂ"],s4:["ಬೆರಿಲಿಯಂ"],s5:["ಬೋರಾನ್"],s6:["ಕಾರ್ಬನ್"],s7:["ನೈಟ್ರೋಜನ್"],s8:["ಆಕ್ಸಿಜನ್"],s9:["ಫ್ಲೋರಿನ್"],s10:["ನಿಯಾನ್"],
    per:["ಪೆರಾಕ್ಸೈಡ್"],sup:["ಸೂಪರ್‌ಆಕ್ಸೈಡ್","ಸೂಪರ್ ಆಕ್ಸೈಡ್"],cat:["ಧನಅಯಾನ್"],an:["ಋಣಅಯಾನ್"]}
}
});
})(window.TB);
