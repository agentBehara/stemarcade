// Shapes of Molecules (VSEPR) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='vsepr', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.v1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const A=pick([['O₃',6,6,2],['O₃',6,2,6],['NH₄⁺',5,0,8],['CO₂',4,0,8],['N₃⁻',5,4,4]]), fc=A[1]-A[2]-A[3]/2;
  return {q:tx('gb.vq',{m:A[0],V:A[1],L:A[2],B:A[3]}),steps:['FC = V − L − B ÷ 2',A[1]+' − '+A[2]+' − '+A[3]+' ÷ 2 = '+fc],ans:'FC = '+(fc>0?'+':'')+fc}; })()]; }
const J='⁠', BECL='Be'+J+'Cl₂', PCL='P'+J+'Cl₅', XEF='Xe'+J+'F₄'; // word joiner: formulas, not English words
// shape of b bonded atoms + l lone pairs: electron-pair arrangement, molecular shape, ideal angle
const GEN={'2,0':['lin','lin','180°'],'3,0':['tp','tp','120°'],'2,1':['tp','bent','< 120°'],'4,0':['tet','tet','109.5°'],'3,1':['tet','pyr','≈ 107°'],'2,2':['tet','bent','≈ 104.5°'],'5,0':['tbp','tbp','90°, 120°'],'6,0':['oct','oct','90°'],'4,2':['oct','sq','90°']};
const s5=0.8166, c5=0.5774, r3=0.9426, y3=-0.3338, sw=Math.sin(52.25*Math.PI/180), cw=Math.cos(52.25*Math.PI/180);
const az=(d,y,r)=>[r*Math.cos(d*Math.PI/180),y,r*Math.sin(d*Math.PI/180)];
const LIN=[[1,0,0],[-1,0,0]];
// molecules: central, outer, bonds (unit vectors), lone pairs, angle shown, the two bonds the angle arc joins, polar?, double bonds?
const M={
  [BECL]:{c:'Be',o:'Cl',B:LIN,L:[],ang:'180°',pr:[0,1],pol:false},
  'CO₂':{c:'C',o:'O',B:LIN,L:[],ang:'180°',pr:[0,1],pol:false,dbl:true},
  'BF₃':{c:'B',o:'F',B:[[0,1,0],[-0.866,-0.5,0],[0.866,-0.5,0]],L:[],ang:'120°',pr:[1,2],pol:false},
  'SO₂':{c:'S',o:'O',B:[[-0.866,-0.5,0],[0.866,-0.5,0]],L:[[0,1,0]],ang:'≈ 119°',pr:[0,1],pol:true,dbl:true},
  'CH₄':{c:'C',o:'H',B:[[s5,-c5,0],[-s5,-c5,0],[0,c5,s5],[0,c5,-s5]],L:[],ang:'109.5°',pr:[0,1],pol:false},
  'NH₃':{c:'N',o:'H',B:[az(90,y3,r3),az(210,y3,r3),az(330,y3,r3)],L:[[0,1,0]],ang:'107°',pr:[1,2],pol:true},
  'H₂O':{c:'O',o:'H',B:[[sw,-cw,0],[-sw,-cw,0]],L:[[0,c5,s5],[0,c5,-s5]],ang:'104.5°',pr:[0,1],pol:true},
  [PCL]:{c:'P',o:'Cl',B:[[0,1,0],[0,-1,0],az(90,0,1),az(210,0,1),az(330,0,1)],L:[],ang:'90°, 120°',pr:[0,3],pol:false},
  'SF₆':{c:'S',o:'F',B:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],L:[],ang:'90°',pr:[0,2],pol:false},
  [XEF]:{c:'Xe',o:'F',B:[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],L:[[0,1,0],[0,-1,0]],ang:'90°',pr:[0,2],pol:false},
  'O₃':{c:'O',o:'O',B:[[0.8526,-0.5225,0],[-0.8526,-0.5225,0]],L:[[0,1,0]],ang:'117°',pr:[0,1],pol:true,res:true}
};
// bond parameters: bond, length (pm), bond enthalpy (kJ/mol, average; 0 = not given), bond order, dipole moment μ (D)
const BP={[BECL]:['Be–Cl','177',0,1,0],'CO₂':['C=O','116',799,2,0],'BF₃':['B–F','130',646,1,0],'SO₂':['S=O','143',522,2,1.63],'CH₄':['C–H','109',414,1,0],'NH₃':['N–H','101',389,1,1.47],
  'H₂O':['O–H','96',464,1,1.85],[PCL]:['P–Cl','204–219',326,1,0],'SF₆':['S–F','156',327,1,0],[XEF]:['Xe–F','195',130,1,0],'O₃':['O–O','128',0,1.5,0.53]};
const MOLS=Object.keys(M);
// Lewis structures for formal charge: central [element, valence e⁻, lone-pair e⁻], outer [element, valence, lone-pair e⁻, bond order]; first = best, then an alternative
const o4=(e,v,l,b,n)=>Array.from({length:n},()=>[e,v,l,b]);
const LEW={[BECL]:[{c:['Be',2,0],o:o4('Cl',7,6,1,2)}],'CO₂':[{c:['C',4,0],o:o4('O',6,4,2,2)},{c:['C',4,0],o:[['O',6,2,3],['O',6,6,1]]}],'BF₃':[{c:['B',3,0],o:o4('F',7,6,1,3)}],
  'SO₂':[{c:['S',6,2],o:o4('O',6,4,2,2)},{c:['S',6,2],o:[['O',6,4,2],['O',6,6,1]]}],'CH₄':[{c:['C',4,0],o:o4('H',1,0,1,4)}],'NH₃':[{c:['N',5,2],o:o4('H',1,0,1,3)}],'H₂O':[{c:['O',6,4],o:o4('H',1,0,1,2)}],
  [PCL]:[{c:['P',5,0],o:o4('Cl',7,6,1,5)}],'SF₆':[{c:['S',6,0],o:o4('F',7,6,1,6)}],[XEF]:[{c:['Xe',8,4],o:o4('F',7,6,1,4)}],'O₃':[{c:['O',6,2],o:[['O',6,4,2],['O',6,6,1]]},{c:['O',6,2],o:[['O',6,6,1],['O',6,4,2]]}]};
// formal charge FC = V − L − B ÷ 2 for every atom of a structure: [[element, V, L, B, FC], …] (central first)
const fcs=S=>{ const bc=2*S.o.reduce((a,x)=>a+x[3],0), out=[[S.c[0],S.c[1],S.c[2],bc,S.c[1]-S.c[2]-bc/2]]; S.o.forEach(x=>out.push([x[0],x[1],x[2],2*x[3],x[1]-x[2]-x[3]])); return out; };
const sgnf=v=>v>0?'+'+v:v<0?'−'+(-v):'0', fcsum=S=>fcs(S).reduce((a,x)=>a+Math.abs(x[4]),0);
const KEY={'O₃':'o3',[BECL]:'becl',[PCL]:'pcl',[XEF]:'xef','CO₂':'co2','BF₃':'bf3','SO₂':'so2','CH₄':'ch4','NH₃':'nh3','H₂O':'h2o','SF₆':'sf6'};
const COL={H:'#eceff1',C:'#455a64',O:'#e53935',N:'#3949ab',Cl:'#43a047',F:'#9ccc65',B:'#f48fb1',S:'#fdd835',P:'#ff9800',Xe:'#26a69a',Be:'#9e9e9e'};
function calc(p){ const f=M[p.m]?p.m:'H₂O', m=M[f], b=m.B.length, l=m.L.length, g=GEN[b+','+l];
  return {f,m,b,l,n:b+l,eg:g[0],sh:g[1],ang:m.ang,pol:m.pol}; }
TB.topic({
id:ID, subj:'chem', ord:42, short:"AXₙEₘ · ∠ 109.5°",
hint:[],
route:[{re:'formal charges?|cargas? formal(es)?|औपचारिक आवेश|ఫార్మల్ ఆవేశ|முறைசார் மின்னூட்ட|ಔಪಚಾರಿಕ ಆವೇಶ',s:18},{re:'vsepr|molecular (shape|geometry)|shapes? of (a |the )?molecul|bond angle|tetrahedral|trigonal|pyramidal|octahedral|square planar|bent shape|linear (shape|molecule)|electron pair repulsion|forma de la mol[eé]cula|geometr[ií]a molecular|[aá]ngulo de enlace|tetra[eé]dric|piramidal|octa[eé]dric', kw:'vs', s:10},{re:'ozone molecule|structure of ozone|resonance structure|estructuras? de resonancia|molécula de ozono|ओज़ोन अणु|ओजोन अणु|ఓజోన్ అణు|ஓசோன் மூலக்கூறு|ಓಝೋನ್ ಅಣು|अनुनादी संरचना|అనునాద నిర్మాణ|உடனிசைவு அமைப்பு|ಅನುರಣನ ರಚನೆ', s:18}],   // beats Bonding's "lone pair / bond" and the water/methane/ammonia example words
formula:'electron pairs = bonded atoms + lone pairs',
params:{ m:{l:'p.m',choice:MOLS} },
examples:[
  {id:'water',set:{m:'H₂O'}},
  {id:'gas',set:{m:'CH₄'}},
  {id:'ammonia',set:{m:'NH₃'}},
  {id:'co2',set:{m:'CO₂'}},
  {id:'ozone',set:{m:'O₃'}},
  {id:'formal',set:{m:'SO₂'}}
],
calc,
vals(p,r,ex){ return [[tx('p.m'),r.f],[tx('v.c'),r.m.c],[tx('v.b'),String(r.b)],[tx('v.l'),String(r.l)],[tx('v.n'),String(r.n)],[tx('v.eg'),tx('sh.'+r.eg)],[tx('v.sh'),tx('sh.'+r.sh)],[tx('v.ang'),r.ang],[tx('v.pol'),tx(r.pol?'yes':'no')],
  [tx('v.len'),BP[r.f][0]+' '+BP[r.f][1]+' pm'],[tx('v.be'),BP[r.f][2]?BP[r.f][2]+' '+tx('u.kj'):'—'],[tx('v.bo'),String(BP[r.f][3])],[tx('v.mu'),BP[r.f][4]+' D']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=r.m, sh=tx('sh.'+r.sh), out=[], S=(k,v)=>tx('sw.'+k,v), def={water:'H₂O',gas:'CH₄',ammonia:'NH₃',co2:'CO₂',ozone:'O₃',formal:'SO₂'}[ex.id];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  out.push((r.f===def?S('f_'+ex.id)+' ':'')+S('board',{f:r.f,c:m.c}));
  out.push(S('idea'));
  const eg=tx('sh.'+r.eg);
  out.push(S(/^[aeio]/.test(eg)?'pairsAn':'pairsA',{at:S(r.b>1?'atoms':'atom1',{n:r.b}),lp:S(r.l===1?'lp1':'lps',{n:r.l}),n:r.n,eg}));
  const A=r.ang, two=A.includes(','), ak=two?'ang2':A.startsWith('≈ ')?'angAbout':A.startsWith('< ')?'angLess':'ang1', av=two?A.split(', '):[A.replace(/^[≈<] /,'')];
  out.push(S(ak,{sh,a:av[0],b:av[1]||''})+(r.l&&r.sh!=='sq'?' '+S(r.l===1?'squeeze1':'squeezeN'):r.sh==='sq'?' '+S('sqFlat'):''));
  out.push(S(r.pol?'polar':'nonpolar'));
  if(m.res) out.push(S('res'));
  if(ex.id==='formal') out.push(S('formal'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const b=this._gbt0(p,r,ex).concat(GBT(p,r,ex)); if(ex.id!=='formal') return b;
  const L=LEW[r.f], A=fcs(L[0])[0], o={f:r.f,c:A[0],V:A[1],L:A[2],B:A[3],fc:sgnf(A[4])};
  const t2=L.length<2?tx('tf.one',o):fcsum(L[0])===fcsum(L[1])?tx('tf.res',o):tx('tf.alt',Object.assign(o,{a:fcs(L[1]).map(x=>x[0]+' '+sgnf(x[4])).join(', ')}));
  return [tx('tf.1',o),t2].concat(b.slice(-2)); },
_gbt0(p,r,ex){ return [tx('t1',{f:r.f,c:r.m.c,b:r.b,l:r.l,n:r.n,eg:tx('sh.'+r.eg)}),tx('t2',{sh:tx('sh.'+r.sh),a:r.ang})+' '+tx(r.pol?'t2p':'t2n'),tx('t3'),tx('t4.'+ex.id),
  tx('t5',{f:r.f,b:BP[r.f][0],len:BP[r.f][1],a:r.ang,be:BP[r.f][2]?BP[r.f][2]+' '+tx('u.kj'):'—',bo:BP[r.f][3]}),
  tx(BP[r.f][4]?'t6p':'t6z',{f:r.f,m:BP[r.f][4],sh:tx('sh.'+r.sh)}),tx(r.m.res?'t7o':'t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%8)/2.5,0,1), gg=g*g*(3-2*g), m=r.m;
  c.fillStyle=THEME.panel; rr(c,16,16,584,372,14); c.fill(); rr(c,616,16,328,372,14); c.fill();
  // 3-D molecule, gently turning; bonds grow out as the pairs push apart
  const cx=308, cy=200, R=118*(0.45+0.55*gg), a=0.75*Math.sin(t*0.6), tb=0.3;
  const P=v=>{ const x=v[0]*Math.cos(a)+v[2]*Math.sin(a), z=-v[0]*Math.sin(a)+v[2]*Math.cos(a), y=v[1]*Math.cos(tb)-z*Math.sin(tb), d=v[1]*Math.sin(tb)+z*Math.cos(tb); return [x,y,d]; };
  const items=[]; m.B.forEach((v,i)=>items.push({k:'b',v:P(v),i})); m.L.forEach(v=>items.push({k:'l',v:P(v)}));
  items.sort((A,B)=>A.v[2]-B.v[2]);
  const drawItem=it=>{ const [x,y]=it.v, X=cx+R*x, Y=cy-R*y;
    if(it.k==='l'){ const L=Math.hypot(x,y), an=Math.atan2(-y,x), mj=Math.max(10,R*0.42*Math.max(L,0.3)), dd=L>0.05?(24+mj*0.9)/L:0; c.save(); c.translate(cx+dd*x,cy-dd*y); c.rotate(an); c.fillStyle='rgba(255,201,77,0.35)'; c.strokeStyle=THEME.gold; c.lineWidth=2;
      c.beginPath(); c.ellipse(0,0,mj,R*0.22,0,0,7); c.fill(); c.stroke(); c.fillStyle=THEME.gold; c.beginPath(); c.arc(4,-6,4,0,7); c.arc(4,6,4,0,7); c.fill(); c.restore(); return; }
    c.strokeStyle=THEME.muted; c.lineWidth=7; c.lineCap='round'; const L=Math.hypot(X-cx,Y-cy)||1, st=it.v[2]>=0?Math.min(24,L):0, sx=cx+(X-cx)/L*st, sy=cy+(Y-cy)/L*st;
    const rk=m.res?(t>=999?-1:Math.floor(t/1.5)%2):-2;
    if(rk===-1){ const nx=-(Y-cy)/L*5, ny=(X-cx)/L*5; c.lineWidth=4; c.beginPath(); c.moveTo(sx+nx,sy+ny); c.lineTo(X+nx,Y+ny); c.stroke(); c.setLineDash([5,5]); c.beginPath(); c.moveTo(sx-nx,sy-ny); c.lineTo(X-nx,Y-ny); c.stroke(); c.setLineDash([]); }
    else if(m.dbl||rk===it.i){ const nx=-(Y-cy)/L*5, ny=(X-cx)/L*5; c.lineWidth=4; [1,-1].forEach(s=>{ c.beginPath(); c.moveTo(sx+s*nx,sy+s*ny); c.lineTo(X+s*nx,Y+s*ny); c.stroke(); }); }
    else { c.beginPath(); c.moveTo(sx,sy); c.lineTo(X,Y); c.stroke(); }
    const rad=m.o==='H'?15:19; c.fillStyle=COL[m.o]||'#90a4ae'; c.beginPath(); c.arc(X,Y,rad,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1.5; c.stroke();
    c.fillStyle=['H','F','S','Be'].includes(m.o)?'#263238':'#fff'; c.font='900 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(m.o,X,Y+1); };
  items.filter(it=>it.v[2]<0).forEach(drawItem);
  c.fillStyle=COL[m.c]||'#90a4ae'; c.beginPath(); c.arc(cx,cy,26,0,7); c.fill(); c.fillStyle=['S','Be','B'].includes(m.c)?'#263238':'#fff'; c.font='900 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(m.c,cx,cy+1);
  items.filter(it=>it.v[2]>=0).forEach(drawItem);
  c.fillStyle=['S','Be','B'].includes(m.c)?'#263238':'#fff'; c.font='900 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(m.c,cx,cy+1);
  // angle arc between two bonds
  { const A=P(m.B[m.pr[0]]), B=P(m.B[m.pr[1]]); let a1=Math.atan2(-A[1],A[0]), a2=Math.atan2(-B[1],B[0]); let d=a2-a1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
    if(Math.abs(Math.abs(d)-Math.PI)<0.05) d=-Math.PI; c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,46,a1,a1+d*gg,d<0); c.stroke();
    const mid=a1+d/2; label(c,r.ang,cx+84*Math.cos(mid),cy+84*Math.sin(mid),THEME.good,16); }
  if(r.l){ c.fillStyle='rgba(255,201,77,0.35)'; c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.ellipse(44,362,16,9,0,0,7); c.fill(); c.stroke(); label(c,tx('c.lp')+' × '+r.l,68,362,THEME.gold,14,'left'); }
  label(c,tx('sh.'+r.sh),308,40,THEME.ink,17);
  if(m.res) label(c,'⇄ '+tx('c.res')+' · '+BP[r.f][1]+' pm',470,362,THEME.good,14);
  // the count, then the everyday setting
  c.fillStyle=THEME.ink; c.font='900 32px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(r.f,780,60);
  label(c,tx('c.pairs',{b:r.b,l:r.l,n:r.n}),780,104,THEME.ink,15); label(c,tx('sh.'+r.eg),780,136,THEME.muted,14);
  const vx=780;
  if(ex.id==='water'){ c.fillStyle='rgba(129,212,250,0.35)'; c.beginPath(); c.moveTo(730,190); c.lineTo(830,190); c.lineTo(818,330); c.lineTo(742,330); c.closePath(); c.fill(); c.strokeStyle='#b3e5fc'; c.lineWidth=3; c.stroke();
    const lv=232+4*Math.sin(t*2); c.fillStyle='rgba(41,182,246,0.7)'; c.beginPath(); c.moveTo(733+((lv-190)/140)*3,lv); c.lineTo(827-((lv-190)/140)*3,lv); c.lineTo(818,330); c.lineTo(742,330); c.closePath(); c.fill();
    for(let k=0;k<4;k++){ const y=200+((t*40+k*30)%120); c.fillStyle='#81d4fa'; c.beginPath(); c.arc(870+k*16,y,5,0,7); c.fill(); } }
  else if(ex.id==='gas'){ c.fillStyle='#424242'; rr(c,700,300,160,22,6); c.fill(); c.fillStyle='#616161'; c.fillRect(760,280,40,20);
    for(let k=0;k<9;k++){ const x=712+k*17, h=26+10*Math.sin(t*9+k*1.7); c.fillStyle='rgba(66,165,245,0.85)'; c.beginPath(); c.moveTo(x-6,280); c.quadraticCurveTo(x,280-h*1.4,x+6,280); c.fill(); }
    c.fillStyle='#78909c'; rr(c,700,200,160,30,8); c.fill(); }
  else if(ex.id==='ammonia'){ c.fillStyle='#e0f2f1'; rr(c,738,200,70,130,10); c.fill(); c.fillStyle='#26a69a'; c.fillRect(752,180,42,22); c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(773,236); c.lineTo(794,276); c.lineTo(752,276); c.closePath(); c.fill(); c.fillStyle='#263238'; c.fillRect(771,248,4,16); c.fillRect(771,268,4,4);
    c.strokeStyle='rgba(158,158,158,0.8)'; c.lineWidth=3; for(let k=0;k<3;k++){ const ph=(t*0.8+k/3)%1; c.globalAlpha=1-ph; c.beginPath(); for(let y=0;y<50;y+=4){ const xx=830+k*30+6*Math.sin(y/6+t*4), yy=300-ph*120-y; y?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } c.globalAlpha=1; }
  else if(ex.id==='ozone'){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(700,200,22,0,7); c.fill(); c.fillStyle='rgba(79,195,247,0.35)'; c.fillRect(640,262,290,26); c.fillStyle='#43a047'; c.fillRect(640,318,290,16);
    for(let k=0;k<4;k++){ const u=t>=999?0.6:((t*0.5+k/4)%1), x0=716+k*50, y0=214, x1=x0+60*u, y1=y0+70*u; c.strokeStyle='#ce93d8'; c.lineWidth=3; c.beginPath(); for(let j=0;j<=10;j++){ const v=j/10, xx=x0+(x1-x0)*v, yy=y0+(y1-y0)*v+3*Math.sin(v*12+t*8); j?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); }
    label(c,'O₃',900,275,THEME.vel,13); }
  else if(ex.id==='formal'){ /* Lewis structures below */ }
  else { c.fillStyle='rgba(161,136,127,0.55)'; c.beginPath(); c.moveTo(735,190); c.lineTo(825,190); c.lineTo(815,330); c.lineTo(745,330); c.closePath(); c.fill(); c.strokeStyle='#d7ccc8'; c.lineWidth=3; c.stroke();
    for(let k=0;k<14;k++){ const y=325-((t*70+k*37)%130); c.fillStyle='rgba(255,255,255,0.85)'; c.beginPath(); c.arc(748+((k*29)%64),y,2.5+(k%3),0,7); c.fill(); } }
  if(ex.id!=='formal') label(c,tx('c.'+ex.id),vx,366,THEME.ink,14);
  else { const L=LEW[r.f], two=L.length>1, eq=two&&fcsum(L[0])===fcsum(L[1]), sh=t>=999?0:Math.floor(t/2)%(two?2:1);
    const T=(s,x,y,col,sz,mw)=>{ c.fillStyle=col; c.font='800 '+sz+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y,mw||200); };
    T('FC = V − L − B ÷ 2',780,170,THEME.gold,16);
    L.forEach((S,si)=>{ const cy0=two?226+si*100:270, cx0=760, F=fcs(S), n=S.o.length, on=!two||si===sh, rad=n>4?40:44;
      c.globalAlpha=on?1:0.45;
      const ang=i=>n===2?(i?0:Math.PI):n===4?i*Math.PI/2:-Math.PI/2+i*2*Math.PI/n;
      S.o.forEach((x,i)=>{ const a=ang(i), X=cx0+rad*Math.cos(a), Y=cy0+rad*Math.sin(a)*(two?0.82:1), nx=-Math.sin(a)*4, ny=Math.cos(a)*4;
        c.strokeStyle=THEME.ink; c.lineWidth=2; for(let k=0;k<x[3];k++){ const off=(k-(x[3]-1)/2); c.beginPath(); c.moveTo(cx0+12*Math.cos(a)+nx*off,cy0+12*Math.sin(a)+ny*off); c.lineTo(X-11*Math.cos(a)+nx*off,Y-11*Math.sin(a)+ny*off); c.stroke(); }
        c.fillStyle=THEME.gold; for(let k=0;k<x[2]/2;k++){ const b2=a+(k-(x[2]/2-1)/2)*1.1; [[-1],[1]].forEach(([s2])=>{ c.beginPath(); c.arc(X+13*Math.cos(b2)+s2*2.6*Math.sin(b2),Y+13*Math.sin(b2)-s2*2.6*Math.cos(b2),1.8,0,7); c.fill(); }); }
        T(x[0],X,Y,THEME.ink,15); const f=F[i+1][4]; if(f) T(sgnf(f),X+14,Y-16,f>0?THEME.force:THEME.vel,13); });
      T(S.c[0],cx0,cy0,THEME.ink,17); if(S.c[2]){ c.fillStyle=THEME.gold; for(let k=0;k<S.c[2]/2;k++){ const a=n===2?-Math.PI/2+k*Math.PI:Math.PI/2+(k-(S.c[2]/2-1)/2)*0.9; c.beginPath(); c.arc(cx0+15*Math.cos(a)-2.6,cy0+15*Math.sin(a),1.8,0,7); c.arc(cx0+15*Math.cos(a)+2.6,cy0+15*Math.sin(a),1.8,0,7); c.fill(); } }
      if(F[0][4]) T(sgnf(F[0][4]),cx0+17,cy0-17,F[0][4]>0?THEME.force:THEME.vel,13);
      c.globalAlpha=1;
      const tag=!two?'Σ|FC| = '+fcsum(S):eq?'⇄ '+tx('c.reso'):si===0?'✓ '+tx('c.best'):'Σ|FC| = '+fcsum(S);
      T(tag,880,cy0,si===0||eq?THEME.good:THEME.muted,13,110); });
    T(tx('c.fcrule'),780,366,THEME.ink,13,310); }
  // cards
  const cards=[[tx('v.sh'),tx('sh.'+r.sh),16,454],[tx('v.ang'),r.ang,482,221],[tx('v.pol'),tx(r.pol?'yes':'no'),715,229]];
  cards.forEach(([A,B,x,w])=>{ c.fillStyle=THEME.panel; rr(c,x,400,w,124,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A,x+w/2,428,w-16); c.fillStyle=THEME.ink; c.font='900 24px '+CF; c.fillText(B,x+w/2,474,w-16); });
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const shn=k=>tx('sh.'+k);
  let cur={from:true,q:tx('q1',{f:r.f,c:r.m.c,b:r.b,l:r.l}),steps:[tx('s1a',{b:r.b,l:r.l,n:r.n,eg:shn(r.eg)}),tx('s1b',{l:r.l,sh:shn(r.sh)})],ans:shn(r.sh)+', '+r.ang};
  const [b2,l2]=pick([[2,0],[3,0],[2,1],[4,0],[3,1],[2,2],[5,0],[6,0],[4,2]]), g2=GEN[b2+','+l2];
  const q2={q:tx('q2',{b:b2,l:l2}),steps:[tx('s1a',{b:b2,l:l2,n:b2+l2,eg:shn(g2[0])}),tx('s1b',{l:l2,sh:shn(g2[1])})],ans:shn(g2[1])+', '+g2[2]};
  const [c3,v3,b3]=pick([['C',4,4],['N',5,3],['O',6,2],['P',5,5],['S',6,6],['Xe',8,4],['B',3,3]]), l3=(v3-b3)/2, g3=GEN[b3+','+l3];
  const q3={q:tx('q3',{c:c3,v:v3,b:b3}),steps:[tx('s3a',{v:v3,b:b3,l:l3}),tx('s1a',{b:b3,l:l3,n:b3+l3,eg:shn(g3[0])})],ans:tx('a3',{l:l3,sh:shn(g3[1])})};
  const [A,B]=pick([['CH₄','NH₃'],['NH₃','H₂O'],['CH₄','H₂O']]), x4=M[A].ang, y4=M[B].ang, d4=+(parseFloat(x4)-parseFloat(y4)).toFixed(1);
  const q4={q:tx('q4',{a:A,b:B,x:x4,y:y4}),steps:[tx('s4a',{a:A,b:B,la:M[A].L.length,lb:M[B].L.length}),tx('s4b')],ans:tx('a4',{b:B,d:d4})};
  // resonance: average bond order = bonds shared over the equal positions
  const [s5,n5,b5,k5,m5]=pick([['O₃',2,3,2,'O–O'],['CO₃²⁻',3,4,3,'C–O'],['NO₃⁻',3,4,3,'N–O'],['NO₂⁻',2,3,2,'N–O'],['C₆H₆',2,9,6,'C–C']]);
  const q5={q:tx('q5',{f:s5,b:m5}),steps:[tx('s5a',{n:n5}),tx('s5b',{t:b5,k:k5,o:fmt(b5/k5,2)})],ans:tx('a5',{o:fmt(b5/k5,2)})};
  // bond enthalpy: energy to break every bond
  const [f6,b6,n6,e6]=pick([['CH₄','C–H',4,414],['NH₃','N–H',3,389],['H₂O','O–H',2,464],['CO₂','C=O',2,799]]), mol6=pick([0.5,2,3,5]), E6=n6*e6;
  const q6={q:tx('q6',{f:f6,b:b6,e:e6,n:fmt(mol6)}),steps:[`${n6} × ${e6} = ${E6} ${tx('u.kj')}`,`${fmt(mol6)} × ${E6} = ${fmt(mol6*E6)} kJ`],ans:`${fmt(mol6*E6)} kJ`};
  if(ex.id==='formal'){ const F=fcs(LEW[r.f][0]); cur={from:true,q:tx('qf1',{f:r.f}),steps:F.filter((x,i)=>i===0||F.findIndex(y=>y[0]===x[0]&&y[4]===x[4]&&y[2]===x[2])===i).map(x=>x[0]+': '+x[1]+' − '+x[2]+' − '+x[3]+' ÷ 2 = '+sgnf(x[4])),ans:F.map(x=>x[0]+' '+sgnf(x[4])).join(', ')}; }
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  MOLS.forEach(f=>{ (KW['m'+KEY[f]]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(!best||i<best[2]||(i===best[2]&&w.length>best[1].length))) best=[f,w,i]; }); });
  const bm=q.match(/(\d)\s*(bonded|bonding|bond|enlazad|átomos enlazados)/), lm=q.match(/(\d)\s*(lone|solitari|par(es)? libre)/);
  if(bm&&lm){ const f=MOLS.find(k=>M[k].B.length===+bm[1]&&M[k].L.length===+lm[1]); if(f){ best=[f,'',0]; nums.forEach(n=>{ if(!n.kind&&(n.v===+bm[1]||n.v===+lm[1])) n.kind='used'; }); } }
  if(best) setP('m',best[0],tx('p.m')+': '+best[0]);
  nums.forEach(n=>{ if(n.kind==='angle') n.kind='used'; }); },
tests:[
  ["en","formal charge on each atom of sulfur dioxide SO2: which Lewis structure is best?","formal",{"m":"SO₂"}],
  ["es","carga formal de cada átomo en el dióxido de azufre","formal",{"m":"SO₂"}],
  ["hi","औपचारिक आवेश: कार्बन डाइऑक्साइड की लूइस संरचना","formal",{"m":"CO₂"}],
  ["te","ఫార్మల్ ఆవేశం: ఓజోన్ లూయిస్ నిర్మాణం","formal",{"m":"O₃"}],
  ["ta","முறைசார் மின்னூட்டம்: கார்பன் டை ஆக்சைடு லூயிஸ் அமைப்பு","formal",{"m":"CO₂"}],
  ["kn","ಔಪಚಾರಿಕ ಆವೇಶ: ಓಝೋನ್ ಲೂಯಿಸ್ ರಚನೆ","formal",{"m":"O₃"}],
  ["en","shape of a water molecule: bent, bond angle 104.5°","water",{"m":"H₂O"}],
  ["en","methane in cooking gas: tetrahedral shape of CH4","gas",{"m":"CH₄"}],
  ["en","ammonia smell: trigonal pyramidal shape of NH3 with one lone pair","ammonia",{"m":"NH₃"}],
  ["en","carbon dioxide in fizzy drinks: linear molecule shape","co2",{"m":"CO₂"}],
  ["en","VSEPR: 4 bonded atoms and 2 lone pairs","co2",{"m":"Xe⁠F₄"}],
  ["es","forma de la molécula de agua: angular, ángulo de enlace","water",{"m":"H₂O"}],
  ["es","metano del gas de cocina: forma tetraédrica","gas",{"m":"CH₄"}],
  ["hi","पानी के अणु की आकृति: बंकित, आबंध कोण","water",{"m":"H₂O"}],
  ["hi","अमोनिया की गंध: त्रिकोणीय पिरामिडी आकृति","ammonia",{"m":"NH₃"}],
  ["te","వంట గ్యాస్‌లో మీథేన్: చతుర్ముఖీయ ఆకృతి","gas",{"m":"CH₄"}],
  ["te","కూల్ డ్రింక్‌లో కార్బన్ డయాక్సైడ్: రేఖీయ అణువు ఆకృతి","co2",{"m":"CO₂"}],
  ["ta","அம்மோனியா நெடி: முக்கோணப் பிரமிடு மூலக்கூறு வடிவம்","ammonia",{"m":"NH₃"}],
  ["ta","நீர் மூலக்கூறின் வடிவம்: வளைந்த, பிணைப்புக் கோணம்","water",{"m":"H₂O"}],
  ["kn","ತಂಪು ಪಾನೀಯದಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್: ರೇಖೀಯ ಅಣುವಿನ ಆಕಾರ","co2",{"m":"CO₂"}],
  ["kn","ಅಡುಗೆ ಅನಿಲದ ಮೀಥೇನ್: ಚತುರ್ಮುಖೀಯ ಅಣುವಿನ ಆಕಾರ","gas",{"m":"CH₄"}],
  ["en","resonance structures of the ozone molecule O3: bond angle 117°","ozone",{"m":"O₃"}],
  ["es","estructuras de resonancia de la molécula de ozono","ozone",{"m":"O₃"}],
  ["hi","ओज़ोन अणु की अनुनादी संरचनाएँ","ozone",{"m":"O₃"}],
  ["te","ఓజోన్ అణువు అనునాద నిర్మాణాలు","ozone",{"m":"O₃"}],
  ["ta","ஓசோன் மூலக்கூறின் உடனிசைவு அமைப்புகள்","ozone",{"m":"O₃"}],
  ["kn","ಓಝೋನ್ ಅಣುವಿನ ಅನುರಣನ ರಚನೆಗಳು","ozone",{"m":"O₃"}]
],
i18n:{
 en:{
   "sw.f_water":"Water molecules are bent.","sw.f_gas":"Methane is the main gas in cooking gas.","sw.f_ammonia":"Ammonia has a sharp smell (never sniff it from a bottle).","sw.f_co2":"Carbon dioxide makes drinks fizzy.","sw.f_ozone":"Ozone high in the sky blocks harmful UV sunlight.","sw.f_formal":"Sulfur dioxide can be drawn in more than one way.","sw.board":"On the board: <b>{f}</b>, with {c} as the middle atom.","sw.idea":"Electron pairs around the middle atom push each other as far apart as they can, like balloons tied together. A <b>lone pair</b> (a pair of electrons not holding an atom) pushes hardest.","sw.atom1":"{n} atom","sw.atoms":"{n} atoms","sw.lp1":"{n} lone pair","sw.lps":"{n} lone pairs","sw.pairsA":"Here: {at} + {lp} = <b>{n} pairs</b>, spread out in a {eg} pattern.","sw.pairsAn":"Here: {at} + {lp} = <b>{n} pairs</b>, spread out in an {eg} pattern.","sw.ang1":"We name the shape by the atoms only, so it is <b>{sh}</b>, with a bond angle of {a}.","sw.angAbout":"We name the shape by the atoms only, so it is <b>{sh}</b>, with a bond angle of about {a}.","sw.angLess":"We name the shape by the atoms only, so it is <b>{sh}</b>, with a bond angle of less than {a}.","sw.ang2":"We name the shape by the atoms only, so it is <b>{sh}</b>, with bond angles of {a} and {b}.","sw.squeeze1":"The lone pair squeezes the atoms closer together.","sw.squeezeN":"The lone pairs squeeze the atoms closer together.","sw.sqFlat":"The two lone pairs sit opposite each other, above and below, so the atoms stay flat.","sw.polar":"The shape is lopsided, so one end is slightly negative and the other slightly positive: the molecule is <b>polar</b>.","sw.nonpolar":"The shape is even, so the pulls of the bonds cancel: the molecule is <b>non-polar</b>.","sw.res":"Ozone's two O–O bonds are exactly equal: the real molecule is a mix of two drawings (resonance).","sw.formal":"To pick the best drawing, chemists give each atom a \"formal charge\": the best drawing has charges closest to 0.","sw.try":"Try it: pick another molecule and watch how lone pairs bend the shape.",
  "ex.formal":"⚖️ Formal charge: best Lewis structure","t4.formal":"Formal charge is bookkeeping: it splits each bond's electrons equally between its two atoms. Real charges are only partial, but formal charges point to the best Lewis structure.","tf.1":"In {f}, the central {c} has V = {V} valence electrons, L = {L} in lone pairs and B = {B} in bonds: formal charge = {V} − {L} − {B} ÷ 2 = {fc}.","tf.alt":"Another Lewis structure gives {a}. Its formal charges are further from zero, so the first structure is preferred.","tf.res":"The other structure has the same formal charges on swapped atoms: the two are resonance structures, and the real molecule is their hybrid.","tf.one":"Every atom in this Lewis structure of {f} has formal charge 0, so one structure describes it well.","c.reso":"resonance","c.best":"best","c.fcrule":"closest to 0 wins; − on the more electronegative atom","qf1":"On the board: work out the formal charge on each atom in the best Lewis structure of {f}.",
  "gb.v1":"Formal charge = valence electrons − lone-pair electrons − ½ bonding electrons. Among possible Lewis structures, the best one has formal charges closest to zero, with any negative charge on the more electronegative atom; resonance structures differ only in where the electrons sit.",
  "gb.vq":"In one Lewis structure of {m}, an atom has {V} valence electrons, {L} electrons in lone pairs and {B} bonding electrons. What is its formal charge?",
  "ex.ozone":"🌍 Ozone layer: resonance in O₃",
  "c.ozone":"the ozone layer absorbs UV",
  "c.res":"resonance hybrid",
  "u.kj":"kJ/mol",
  "t4.ozone":"High in the sky, ozone (O₃) absorbs the sun's harmful UV light. Its two O–O bonds are exactly equal (128 pm): neither single nor double, because O₃ is a resonance hybrid.",
  "v.len":"bond length",
  "v.be":"bond enthalpy",
  "v.bo":"bond order",
  "v.mu":"dipole moment μ",
  "t5":"Bond parameters of {f}: {b} bond length {len} pm, bond angle {a}, bond enthalpy {be}, bond order {bo}. The higher the bond order, the shorter and stronger the bond (C–O 143 pm, C=O 120 pm, C≡O 113 pm).",
  "t6p":"Dipole moment μ = {m} D: the bond dipoles of {f} add up because of its {sh} shape.",
  "t6z":"{f} has polar bonds, but its symmetric {sh} shape makes the bond dipoles cancel: μ = 0 D.",
  "t7":"Resonance (as in O₃, CO₃²⁻ or benzene): when one Lewis structure is not enough, the real molecule is a hybrid of several structures, with equal, in-between bonds, and it is more stable than any one of them.",
  "t7o":"Resonance: O₃ can be drawn as O=O–O or O–O=O (watch the double bond hop). The real molecule is the hybrid: both O–O bonds are 128 pm, bond order 1.5, between O–O (148 pm) and O=O (121 pm).",
  "q5":"Draw the resonance structures of {f}. What is the average {b} bond order?",
  "s5a":"{n} equivalent resonance structures: the double bond moves between equal positions",
  "s5b":"bond order = bonds shared ÷ positions = {t} ÷ {k} = {o}",
  "a5":"bond order = {o}: all these bonds are equal, between single and double",
  "q6":"The average {b} bond enthalpy is {e} kJ/mol. How much energy is needed to break every bond in {n} mol of {f}?",
  "name":"Shapes of Molecules (VSEPR)",
  "fsub":"electron pairs around the central atom push as far apart as they can; lone pairs push hardest",
  "idea":"Count the electron pairs around the central atom: bonded atoms plus lone pairs. They repel and spread out as far as possible. The arrangement of the pairs gives the shape, but we name the shape by where the atoms are, so lone pairs bend or flatten it.",
  "p.m":"molecule",
  "ex.water":"💧 Water: a bent molecule","ex.gas":"🔥 Methane in cooking gas","ex.ammonia":"🧴 Ammonia's sharp smell","ex.co2":"🥤 Carbon dioxide in fizzy drinks",
  "sh.lin":"linear","sh.tp":"trigonal planar","sh.bent":"bent (V-shaped)","sh.tet":"tetrahedral","sh.pyr":"trigonal pyramidal","sh.tbp":"trigonal bipyramidal","sh.oct":"octahedral","sh.sq":"square planar",
  "v.c":"central atom","v.b":"bonded atoms","v.l":"lone pairs","v.n":"electron pairs","v.eg":"pair arrangement","v.sh":"shape","v.ang":"bond angle","v.pol":"polar molecule?","yes":"yes","no":"no",
  "t1":"{f}: the central {c} atom has {b} bonded atom(s) and {l} lone pair(s), so {n} electron pairs push apart into a {eg} arrangement.",
  "t2":"We see only the atoms, so the shape is {sh}, with bond angle {a}.",
  "t2p":"The shape is lopsided, so the molecule is polar.",
  "t2n":"The shape is symmetric, so the pulls of the bonds cancel and the molecule is non-polar.",
  "t3":"Ask: CH₄, NH₃ and H₂O all have 4 electron pairs. Why do the angles fall from 109.5° to 107° to 104.5°? (Each lone pair pushes harder than a bonding pair and squeezes the bonds.)",
  "t4.water":"Water's bent shape makes it polar: the O end is slightly negative and the H ends slightly positive. That is why water dissolves salt and sugar so well.",
  "t4.gas":"Methane, the main part of natural gas, is a perfect tetrahedron with four 109.5° angles. The four pulls cancel, so it is non-polar and does not dissolve in water.",
  "t4.ammonia":"Ammonia's lone pair sits on top of the pyramid. It makes NH₃ polar and lets it pick up H⁺ to make NH₄⁺, which is why ammonia is a base. Its sharp smell is a warning: never sniff it from a bottle.",
  "t4.co2":"CO₂ is linear: O=C=O at 180°. Each C=O bond is polar, but the two pulls point opposite ways and cancel. Under pressure CO₂ dissolves in fizzy drinks; when the bottle opens it escapes as bubbles.",
  "c.water":"water: bent and polar","c.gas":"methane: non-polar","c.ammonia":"sharp smell: never sniff","c.co2":"bubbles of CO₂","c.lp":"lone pair","c.pairs":"{b} bonded + {l} lone = {n}",
  "q1":"On the board: in {f} the central {c} atom has {b} bonded atom(s) and {l} lone pair(s). Predict the shape and the bond angle.",
  "s1a":"electron pairs = {b} + {l} = {n} → {eg} arrangement",
  "s1b":"the {l} lone pair(s) are not counted in the name → shape: {sh}",
  "q2":"A central atom has {b} bonded atom(s) and {l} lone pair(s). Name the shape and give the bond angle.",
  "q3":"A central {c} atom has {v} valence electrons and forms {b} single bonds. How many lone pairs does it keep, and what is the shape?",
  "s3a":"lone pairs = ({v} − {b}) ÷ 2 = {l}",
  "a3":"{l} lone pair(s), {sh}",
  "q4":"{a} and {b} both have 4 electron pairs. Why is the bond angle in {a} ({x}) larger than in {b} ({y})?",
  "s4a":"lone pairs: {a} has {la}, {b} has {lb}",
  "s4b":"a lone pair pushes harder than a bonding pair, so the bonds are squeezed closer",
  "a4":"{b} has more lone pairs, so its angle is {d}° smaller"
 },
 es:{
   "sw.f_water":"Las moléculas de agua son angulares.","sw.f_gas":"El metano es el gas principal del gas de cocina.","sw.f_ammonia":"El amoníaco tiene un olor fuerte (nunca lo huelas directamente de la botella).","sw.f_co2":"El dióxido de carbono pone burbujas en los refrescos.","sw.f_ozone":"El ozono en lo alto del cielo bloquea la luz UV dañina del Sol.","sw.f_formal":"El dióxido de azufre se puede dibujar de más de una forma.","sw.board":"En la pizarra: <b>{f}</b>, con {c} como átomo central.","sw.idea":"Los pares de electrones alrededor del átomo central se empujan para alejarse todo lo posible, como globos atados juntos. Un <b>par libre</b> (un par de electrones que no sujeta ningún átomo) empuja más fuerte.","sw.atom1":"{n} átomo","sw.atoms":"{n} átomos","sw.lp1":"{n} par libre","sw.lps":"{n} pares libres","sw.pairsA":"Aquí: {at} + {lp} = <b>{n} pares</b>, repartidos en una distribución {eg}.","sw.pairsAn":"Aquí: {at} + {lp} = <b>{n} pares</b>, repartidos en una distribución {eg}.","sw.ang1":"La forma se nombra solo por los átomos, así que es <b>{sh}</b>, con un ángulo de enlace de {a}.","sw.angAbout":"La forma se nombra solo por los átomos, así que es <b>{sh}</b>, con un ángulo de enlace de unos {a}.","sw.angLess":"La forma se nombra solo por los átomos, así que es <b>{sh}</b>, con un ángulo de enlace de menos de {a}.","sw.ang2":"La forma se nombra solo por los átomos, así que es <b>{sh}</b>, con ángulos de enlace de {a} y {b}.","sw.squeeze1":"El par libre aprieta los átomos y los acerca.","sw.squeezeN":"Los pares libres aprietan los átomos y los acercan.","sw.sqFlat":"Los dos pares libres quedan enfrentados, uno arriba y otro abajo, así que los átomos quedan en un plano.","sw.polar":"La forma está desequilibrada, así que un extremo es un poco negativo y el otro un poco positivo: la molécula es <b>polar</b>.","sw.nonpolar":"La forma es simétrica, así que los tirones de los enlaces se anulan: la molécula es <b>apolar</b>.","sw.res":"Los dos enlaces O–O del ozono son exactamente iguales: la molécula real es una mezcla de dos dibujos (resonancia).","sw.formal":"Para elegir el mejor dibujo, los químicos dan a cada átomo una \"carga formal\": el mejor dibujo tiene cargas lo más cercanas a 0.","sw.try":"Pruébalo: elige otra molécula y mira cómo los pares libres doblan la forma.",
  "ex.formal":"⚖️ Carga formal: la mejor estructura de Lewis","t4.formal":"La carga formal es contabilidad: reparte los electrones de cada enlace a partes iguales entre sus dos átomos. Las cargas reales son solo parciales, pero las cargas formales señalan la mejor estructura de Lewis.","tf.1":"En {f}, el {c} central tiene V = {V} electrones de valencia, L = {L} en pares libres y B = {B} en enlaces: carga formal = {V} − {L} − {B} ÷ 2 = {fc}.","tf.alt":"Otra estructura de Lewis da {a}. Sus cargas formales están más lejos de cero, así que se prefiere la primera estructura.","tf.res":"La otra estructura tiene las mismas cargas formales en átomos intercambiados: son estructuras de resonancia y la molécula real es su híbrido.","tf.one":"Todos los átomos de esta estructura de Lewis de {f} tienen carga formal 0, así que una sola estructura la describe bien.","c.reso":"resonancia","c.best":"mejor","c.fcrule":"gana la más cercana a 0; − en el átomo más electronegativo","qf1":"En la pizarra: calcula la carga formal de cada átomo en la mejor estructura de Lewis de {f}.",
  "gb.v1":"Carga formal = electrones de valencia − electrones no enlazantes − ½ electrones enlazantes. Entre las estructuras de Lewis posibles, la mejor tiene cargas formales más cercanas a cero, con la carga negativa en el átomo más electronegativo; las estructuras de resonancia solo difieren en dónde están los electrones.",
  "gb.vq":"En una estructura de Lewis del {m}, un átomo tiene {V} electrones de valencia, {L} electrones en pares libres y {B} electrones enlazantes. ¿Cuál es su carga formal?",
  "ex.ozone":"🌍 Capa de ozono: resonancia en el O₃",
  "c.ozone":"la capa de ozono absorbe UV",
  "c.res":"híbrido de resonancia",
  "u.kj":"kJ/mol",
  "t4.ozone":"En lo alto del cielo, el ozono (O₃) absorbe la luz UV dañina del sol. Sus dos enlaces O–O son exactamente iguales (128 pm): ni simples ni dobles, porque el O₃ es un híbrido de resonancia.",
  "v.len":"longitud de enlace",
  "v.be":"entalpía de enlace",
  "v.bo":"orden de enlace",
  "v.mu":"momento dipolar μ",
  "t5":"Parámetros de enlace del {f}: longitud del enlace {b} {len} pm, ángulo {a}, entalpía de enlace {be}, orden de enlace {bo}. Cuanto mayor es el orden de enlace, más corto y fuerte es el enlace (C–O 143 pm, C=O 120 pm, C≡O 113 pm).",
  "t6p":"Momento dipolar μ = {m} D: los dipolos de enlace del {f} se suman por su forma {sh}.",
  "t6z":"El {f} tiene enlaces polares, pero su forma simétrica ({sh}) hace que los dipolos se anulen: μ = 0 D.",
  "t7":"Resonancia (como en O₃, CO₃²⁻ o el benceno): cuando una sola estructura de Lewis no basta, la molécula real es un híbrido de varias, con enlaces iguales e intermedios, y es más estable que cualquiera de ellas.",
  "t7o":"Resonancia: el O₃ se dibuja como O=O–O o como O–O=O (mira cómo salta el enlace doble). La molécula real es el híbrido: los dos enlaces O–O miden 128 pm, orden de enlace 1,5, entre O–O (148 pm) y O=O (121 pm).",
  "q5":"Dibuja las estructuras de resonancia del {f}. ¿Cuál es el orden medio del enlace {b}?",
  "s5a":"{n} estructuras de resonancia equivalentes: el enlace doble se mueve entre posiciones iguales",
  "s5b":"orden de enlace = enlaces compartidos ÷ posiciones = {t} ÷ {k} = {o}",
  "a5":"orden de enlace = {o}: todos esos enlaces son iguales, entre simple y doble",
  "q6":"La entalpía media del enlace {b} es {e} kJ/mol. ¿Cuánta energía hace falta para romper todos los enlaces de {n} mol de {f}?",
  "name":"Forma de las moléculas (TRePEV)",
  "fsub":"los pares de electrones del átomo central se alejan todo lo posible; los pares libres empujan más",
  "idea":"Cuenta los pares de electrones del átomo central: átomos enlazados más pares libres. Se repelen y se separan al máximo. La distribución de los pares da la forma, pero la forma se nombra por la posición de los átomos, así que los pares libres la doblan o la aplanan.",
  "p.m":"molécula",
  "ex.water":"💧 Agua: una molécula angular","ex.gas":"🔥 Metano del gas de cocina","ex.ammonia":"🧴 El olor fuerte del amoníaco","ex.co2":"🥤 Dióxido de carbono en refrescos",
  "sh.lin":"lineal","sh.tp":"trigonal plana","sh.bent":"angular (en V)","sh.tet":"tetraédrica","sh.pyr":"pirámide trigonal","sh.tbp":"bipirámide trigonal","sh.oct":"octaédrica","sh.sq":"plana cuadrada",
  "v.c":"átomo central","v.b":"átomos enlazados","v.l":"pares libres","v.n":"pares de electrones","v.eg":"distribución de pares","v.sh":"forma","v.ang":"ángulo de enlace","v.pol":"¿molécula polar?","yes":"sí","no":"no",
  "t1":"{f}: el átomo central de {c} tiene {b} átomo(s) enlazado(s) y {l} par(es) libre(s): {n} pares de electrones se separan en una distribución {eg}.",
  "t2":"Solo vemos los átomos, así que la forma es {sh}, con ángulo de enlace {a}.",
  "t2p":"La forma es asimétrica, así que la molécula es polar.",
  "t2n":"La forma es simétrica: los tirones de los enlaces se anulan y la molécula es apolar.",
  "t3":"Pregunta: CH₄, NH₃ y H₂O tienen 4 pares de electrones. ¿Por qué el ángulo baja de 109.5° a 107° y a 104.5°? (Cada par libre empuja más que un par enlazante y aprieta los enlaces.)",
  "t4.water":"La forma angular hace que el agua sea polar: el lado del O es algo negativo y los extremos H algo positivos. Por eso el agua disuelve tan bien la sal y el azúcar.",
  "t4.gas":"El metano, el principal componente del gas natural, es un tetraedro perfecto con cuatro ángulos de 109.5°. Los cuatro tirones se anulan: es apolar y no se disuelve en agua.",
  "t4.ammonia":"El par libre del amoníaco está en la punta de la pirámide. Hace que el NH₃ sea polar y le permite tomar un H⁺ para formar NH₄⁺; por eso es una base. Su olor fuerte es un aviso: nunca lo huelas directamente de la botella.",
  "t4.co2":"El CO₂ es lineal: O=C=O a 180°. Cada enlace C=O es polar, pero los dos tirones apuntan en sentidos opuestos y se anulan. A presión, el CO₂ se disuelve en los refrescos; al abrir la botella escapa en burbujas.",
  "c.water":"agua: angular y polar","c.gas":"metano: apolar","c.ammonia":"olor fuerte: no lo huelas","c.co2":"burbujas de CO₂","c.lp":"par libre","c.pairs":"{b} enlazados + {l} libres = {n}",
  "q1":"En la pizarra: en {f} el átomo central de {c} tiene {b} átomo(s) enlazado(s) y {l} par(es) libre(s). Predice la forma y el ángulo de enlace.",
  "s1a":"pares de electrones = {b} + {l} = {n} → distribución {eg}",
  "s1b":"los {l} pares libres no cuentan en el nombre → forma: {sh}",
  "q2":"Un átomo central tiene {b} átomo(s) enlazado(s) y {l} par(es) libre(s). Nombra la forma y da el ángulo de enlace.",
  "q3":"Un átomo central de {c} tiene {v} electrones de valencia y forma {b} enlaces simples. ¿Cuántos pares libres le quedan y cuál es la forma?",
  "s3a":"pares libres = ({v} − {b}) ÷ 2 = {l}",
  "a3":"{l} par(es) libre(s), {sh}",
  "q4":"{a} y {b} tienen 4 pares de electrones. ¿Por qué el ángulo de enlace en {a} ({x}) es mayor que en {b} ({y})?",
  "s4a":"pares libres: {a} tiene {la}, {b} tiene {lb}",
  "s4b":"un par libre empuja más que un par enlazante, así que los enlaces se juntan",
  "a4":"{b} tiene más pares libres, así que su ángulo es {d}° menor"
 },
 hi:{
   "sw.f_water":"पानी के अणु बंकित (मुड़े हुए) होते हैं।","sw.f_gas":"मेथेन रसोई गैस की मुख्य गैस है।","sw.f_ammonia":"अमोनिया की गंध तीखी होती है (उसे कभी बोतल से सीधे मत सूँघो)।","sw.f_co2":"कार्बन डाइऑक्साइड शीतल पेय में बुलबुले बनाती है।","sw.f_ozone":"आकाश में ऊँचाई पर ओज़ोन सूर्य की हानिकारक पराबैंगनी किरणों को रोकती है।","sw.f_formal":"सल्फ़र डाइऑक्साइड को एक से अधिक तरीकों से बनाया जा सकता है।","sw.board":"बोर्ड पर: <b>{f}</b>, जिसमें केंद्रीय परमाणु {c} है।","sw.idea":"केंद्रीय परमाणु के चारों ओर इलेक्ट्रॉन युग्म एक-दूसरे को जितना हो सके दूर धकेलते हैं, साथ बँधे गुब्बारों की तरह। <b>एकाकी युग्म</b> (इलेक्ट्रॉनों का वह युग्म जो किसी परमाणु को नहीं पकड़ता) सबसे ज़्यादा धकेलता है।","sw.atom1":"{n} परमाणु","sw.atoms":"{n} परमाणु","sw.lp1":"{n} एकाकी युग्म","sw.lps":"{n} एकाकी युग्म","sw.pairsA":"यहाँ: {at} + {lp} = <b>{n} युग्म</b>, जो {eg} व्यवस्था में फैले हैं।","sw.pairsAn":"यहाँ: {at} + {lp} = <b>{n} युग्म</b>, जो {eg} व्यवस्था में फैले हैं।","sw.ang1":"आकृति का नाम केवल परमाणुओं से रखते हैं, इसलिए यह <b>{sh}</b> है, आबंध कोण {a}।","sw.angAbout":"आकृति का नाम केवल परमाणुओं से रखते हैं, इसलिए यह <b>{sh}</b> है, आबंध कोण लगभग {a}।","sw.angLess":"आकृति का नाम केवल परमाणुओं से रखते हैं, इसलिए यह <b>{sh}</b> है, आबंध कोण {a} से कम।","sw.ang2":"आकृति का नाम केवल परमाणुओं से रखते हैं, इसलिए यह <b>{sh}</b> है, आबंध कोण {a} और {b}।","sw.squeeze1":"एकाकी युग्म परमाणुओं को दबाकर पास कर देता है।","sw.squeezeN":"एकाकी युग्म परमाणुओं को दबाकर पास कर देते हैं।","sw.sqFlat":"दोनों एकाकी युग्म एक-दूसरे के आमने-सामने, ऊपर और नीचे रहते हैं, इसलिए परमाणु समतल रहते हैं।","sw.polar":"आकृति असंतुलित है, इसलिए एक सिरा थोड़ा ऋणात्मक और दूसरा थोड़ा धनात्मक है: अणु <b>ध्रुवीय</b> है।","sw.nonpolar":"आकृति संतुलित है, इसलिए आबंधों के खिंचाव एक-दूसरे को निरस्त कर देते हैं: अणु <b>अध्रुवीय</b> है।","sw.res":"ओज़ोन के दोनों O–O आबंध बिल्कुल बराबर हैं: असली अणु दो चित्रों का मिश्रण है (अनुनाद)।","sw.formal":"सबसे अच्छा चित्र चुनने के लिए रसायनज्ञ हर परमाणु को एक \"औपचारिक आवेश\" देते हैं: सबसे अच्छे चित्र में आवेश 0 के सबसे पास होते हैं।","sw.try":"करके देखो: दूसरा अणु चुनो और देखो कि एकाकी युग्म आकृति को कैसे मोड़ते हैं।",
  "ex.formal":"⚖️ औपचारिक आवेश: सबसे अच्छी लूइस संरचना","t4.formal":"औपचारिक आवेश एक हिसाब है: यह हर आबंध के इलेक्ट्रॉनों को उसके दोनों परमाणुओं में बराबर बाँटता है। वास्तविक आवेश आंशिक होते हैं, पर औपचारिक आवेश सबसे अच्छी लूइस संरचना बताते हैं।","tf.1":"{f} में केंद्रीय {c} के V = {V} संयोजकता इलेक्ट्रॉन, L = {L} एकाकी युग्मों में और B = {B} आबंधों में हैं: औपचारिक आवेश = {V} − {L} − {B} ÷ 2 = {fc}।","tf.alt":"एक दूसरी लूइस संरचना {a} देती है। उसके औपचारिक आवेश शून्य से अधिक दूर हैं, इसलिए पहली संरचना बेहतर है।","tf.res":"दूसरी संरचना में वही औपचारिक आवेश अदला-बदली वाले परमाणुओं पर हैं: ये अनुनादी संरचनाएँ हैं और वास्तविक अणु इनका संकर है।","tf.one":"{f} की इस लूइस संरचना में हर परमाणु का औपचारिक आवेश 0 है, इसलिए एक ही संरचना इसे अच्छी तरह बताती है।","c.reso":"अनुनाद","c.best":"सबसे अच्छी","c.fcrule":"0 के सबसे पास जीतती है; − अधिक विद्युतऋणी परमाणु पर","qf1":"बोर्ड पर: {f} की सबसे अच्छी लूइस संरचना में हर परमाणु का औपचारिक आवेश निकालो।",
  "gb.v1":"औपचारिक आवेश = संयोजकता इलेक्ट्रॉन − एकाकी युग्म इलेक्ट्रॉन − ½ आबंधी इलेक्ट्रॉन। संभावित लूइस संरचनाओं में सबसे अच्छी वह है जिसके औपचारिक आवेश शून्य के सबसे पास हों और ऋण आवेश अधिक विद्युतऋणी परमाणु पर हो; अनुनादी संरचनाएँ केवल इलेक्ट्रॉनों की स्थिति में भिन्न होती हैं।",
  "gb.vq":"{m} की एक लूइस संरचना में एक परमाणु के {V} संयोजकता इलेक्ट्रॉन, {L} एकाकी युग्म इलेक्ट्रॉन और {B} आबंधी इलेक्ट्रॉन हैं। उसका औपचारिक आवेश क्या है?",
  "ex.ozone":"🌍 ओज़ोन परत: O₃ में अनुनाद",
  "c.ozone":"ओज़ोन परत पराबैंगनी किरणें सोखती है",
  "c.res":"अनुनाद संकर",
  "u.kj":"kJ/मोल",
  "t4.ozone":"आकाश में ऊँचाई पर ओज़ोन (O₃) सूर्य की हानिकारक पराबैंगनी किरणें सोखती है। इसके दोनों O–O आबंध बिल्कुल बराबर (128 pm) हैं: न एकल, न द्वि, क्योंकि O₃ एक अनुनाद संकर है।",
  "v.len":"आबंध लंबाई",
  "v.be":"आबंध एन्थैल्पी",
  "v.bo":"आबंध कोटि",
  "v.mu":"द्विध्रुव आघूर्ण μ",
  "t5":"{f} के आबंध प्राचल: {b} आबंध लंबाई {len} pm, आबंध कोण {a}, आबंध एन्थैल्पी {be}, आबंध कोटि {bo}। आबंध कोटि जितनी अधिक, आबंध उतना छोटा और प्रबल (C–O 143 pm, C=O 120 pm, C≡O 113 pm)।",
  "t6p":"द्विध्रुव आघूर्ण μ = {m} D: {sh} आकृति के कारण {f} के आबंध द्विध्रुव जुड़ जाते हैं।",
  "t6z":"{f} के आबंध ध्रुवीय हैं, पर इसकी सममित {sh} आकृति के कारण आबंध द्विध्रुव निरस्त हो जाते हैं: μ = 0 D।",
  "t7":"अनुनाद (जैसे O₃, CO₃²⁻ या बेंज़ीन में): जब एक लूइस संरचना पर्याप्त न हो, तो वास्तविक अणु कई संरचनाओं का संकर होता है, जिसके आबंध बराबर और बीच की प्रकृति के होते हैं; यह संकर किसी भी एक संरचना से अधिक स्थायी है।",
  "t7o":"अनुनाद: O₃ को O=O–O या O–O=O लिखा जा सकता है (द्विआबंध को उछलते देखिए)। वास्तविक अणु संकर है: दोनों O–O आबंध 128 pm, आबंध कोटि 1.5, जो O–O (148 pm) और O=O (121 pm) के बीच है।",
  "q5":"{f} की अनुनादी संरचनाएँ बनाइए। औसत {b} आबंध कोटि कितनी है?",
  "s5a":"{n} तुल्य अनुनादी संरचनाएँ: द्विआबंध बराबर स्थितियों के बीच घूमता है",
  "s5b":"आबंध कोटि = साझा आबंध ÷ स्थितियाँ = {t} ÷ {k} = {o}",
  "a5":"आबंध कोटि = {o}: ये सभी आबंध बराबर हैं, एकल और द्वि के बीच",
  "q6":"{b} की औसत आबंध एन्थैल्पी {e} kJ/मोल है। {n} मोल {f} के सभी आबंध तोड़ने में कितनी ऊर्जा लगेगी?",
  "name":"अणुओं की आकृति (संयोजकता कोश इलेक्ट्रॉन युग्म प्रतिकर्षण)",
  "fsub":"केंद्रीय परमाणु के इलेक्ट्रॉन युग्म एक-दूसरे से जितना हो सके दूर जाते हैं; एकाकी युग्म सबसे अधिक धकेलते हैं",
  "idea":"केंद्रीय परमाणु के इलेक्ट्रॉन युग्म गिनिए: आबंधित परमाणु और एकाकी युग्म। वे एक-दूसरे को प्रतिकर्षित करके अधिकतम दूर फैलते हैं। युग्मों की व्यवस्था से आकृति बनती है, पर आकृति का नाम परमाणुओं की स्थिति से रखते हैं, इसलिए एकाकी युग्म उसे मोड़ या चपटा कर देते हैं।",
  "p.m":"अणु",
  "ex.water":"💧 पानी: एक बंकित अणु","ex.gas":"🔥 रसोई गैस में मेथेन","ex.ammonia":"🧴 अमोनिया की तीखी गंध","ex.co2":"🥤 शीतल पेय में कार्बन डाइऑक्साइड",
  "sh.lin":"रैखिक","sh.tp":"त्रिकोणीय समतलीय","sh.bent":"बंकित (V आकृति)","sh.tet":"चतुष्फलकीय","sh.pyr":"त्रिकोणीय पिरामिडी","sh.tbp":"त्रिकोणीय द्विपिरामिडी","sh.oct":"अष्टफलकीय","sh.sq":"वर्ग समतलीय",
  "v.c":"केंद्रीय परमाणु","v.b":"आबंधित परमाणु","v.l":"एकाकी युग्म","v.n":"इलेक्ट्रॉन युग्म","v.eg":"युग्मों की व्यवस्था","v.sh":"आकृति","v.ang":"आबंध कोण","v.pol":"ध्रुवीय अणु?","yes":"हाँ","no":"नहीं",
  "t1":"{f}: केंद्रीय {c} परमाणु के {b} आबंधित परमाणु और {l} एकाकी युग्म हैं, इसलिए {n} इलेक्ट्रॉन युग्म दूर फैलकर {eg} व्यवस्था बनाते हैं।",
  "t2":"हमें केवल परमाणु दिखते हैं, इसलिए आकृति {sh} है, आबंध कोण {a}।",
  "t2p":"आकृति असममित है, इसलिए अणु ध्रुवीय है।",
  "t2n":"आकृति सममित है, इसलिए आबंधों के खिंचाव निरस्त हो जाते हैं और अणु अध्रुवीय है।",
  "t3":"पूछिए: CH₄, NH₃ और H₂O सभी में 4 इलेक्ट्रॉन युग्म हैं। फिर कोण 109.5° से 107° और 104.5° तक क्यों घटता है? (हर एकाकी युग्म आबंधी युग्म से अधिक धकेलता है और आबंधों को पास दबा देता है।)",
  "t4.water":"पानी की बंकित आकृति उसे ध्रुवीय बनाती है: O वाला सिरा थोड़ा ऋणात्मक और H वाले सिरे थोड़े धनात्मक। इसी कारण पानी नमक और चीनी को इतनी अच्छी तरह घोलता है।",
  "t4.gas":"प्राकृतिक गैस का मुख्य भाग मेथेन एक पूर्ण चतुष्फलक है, जिसके चारों कोण 109.5° हैं। चारों खिंचाव निरस्त होते हैं, इसलिए यह अध्रुवीय है और पानी में नहीं घुलती।",
  "t4.ammonia":"अमोनिया का एकाकी युग्म पिरामिड के शीर्ष पर है। वही NH₃ को ध्रुवीय बनाता है और उसे H⁺ लेकर NH₄⁺ बनाने देता है, इसीलिए अमोनिया क्षार है। इसकी तीखी गंध एक चेतावनी है: इसे बोतल से कभी न सूँघें।",
  "t4.co2":"CO₂ रैखिक है: O=C=O, 180° पर। हर C=O आबंध ध्रुवीय है, पर दोनों खिंचाव उलटी दिशाओं में होकर निरस्त हो जाते हैं। दाब पर CO₂ शीतल पेय में घुलती है; बोतल खुलते ही बुलबुलों के रूप में निकलती है।",
  "c.water":"पानी: बंकित और ध्रुवीय","c.gas":"मेथेन: अध्रुवीय","c.ammonia":"तीखी गंध: न सूँघें","c.co2":"CO₂ के बुलबुले","c.lp":"एकाकी युग्म","c.pairs":"{b} आबंधित + {l} एकाकी = {n}",
  "q1":"बोर्ड पर: {f} में केंद्रीय {c} परमाणु के {b} आबंधित परमाणु और {l} एकाकी युग्म हैं। आकृति और आबंध कोण बताइए।",
  "s1a":"इलेक्ट्रॉन युग्म = {b} + {l} = {n} → {eg} व्यवस्था",
  "s1b":"{l} एकाकी युग्म नाम में नहीं गिने जाते → आकृति: {sh}",
  "q2":"एक केंद्रीय परमाणु के {b} आबंधित परमाणु और {l} एकाकी युग्म हैं। आकृति का नाम और आबंध कोण बताइए।",
  "q3":"एक केंद्रीय {c} परमाणु में {v} संयोजकता इलेक्ट्रॉन हैं और वह {b} एकल आबंध बनाता है। उसके पास कितने एकाकी युग्म बचते हैं, और आकृति क्या है?",
  "s3a":"एकाकी युग्म = ({v} − {b}) ÷ 2 = {l}",
  "a3":"{l} एकाकी युग्म, {sh}",
  "q4":"{a} और {b} दोनों में 4 इलेक्ट्रॉन युग्म हैं। {a} का आबंध कोण ({x}), {b} के ({y}) से बड़ा क्यों है?",
  "s4a":"एकाकी युग्म: {a} में {la}, {b} में {lb}",
  "s4b":"एकाकी युग्म आबंधी युग्म से अधिक धकेलता है, इसलिए आबंध पास दब जाते हैं",
  "a4":"{b} में अधिक एकाकी युग्म हैं, इसलिए उसका कोण {d}° छोटा है"
 },
 te:{
   "sw.f_water":"నీటి అణువులు వంగి ఉంటాయి.","sw.f_gas":"వంట గ్యాస్‌లో ప్రధాన వాయువు మీథేన్.","sw.f_ammonia":"అమ్మోనియాకు ఘాటు వాసన ఉంటుంది (సీసా నుండి నేరుగా ఎప్పుడూ వాసన చూడకండి).","sw.f_co2":"కార్బన్ డయాక్సైడ్ కూల్ డ్రింక్‌లలో బుడగలు తెస్తుంది.","sw.f_ozone":"ఆకాశంలో ఎత్తున ఉన్న ఓజోన్ హానికరమైన అతినీలలోహిత సూర్యకాంతిని అడ్డుకుంటుంది.","sw.f_formal":"సల్ఫర్ డయాక్సైడ్‌ను ఒకటి కంటే ఎక్కువ విధాలుగా గీయవచ్చు.","sw.board":"బోర్డుపై: <b>{f}</b>, మధ్య పరమాణువు {c}.","sw.idea":"మధ్య పరమాణువు చుట్టూ ఉన్న ఎలక్ట్రాన్ జంటలు ఒకదాన్నొకటి వీలైనంత దూరం నెడతాయి, కలిపి కట్టిన బెలూన్‌లలా. <b>ఒంటరి జంట</b> (ఏ పరమాణువునూ పట్టుకోని ఎలక్ట్రాన్ జంట) అన్నింటికంటే గట్టిగా నెడుతుంది.","sw.atom1":"{n} పరమాణువు","sw.atoms":"{n} పరమాణువులు","sw.lp1":"{n} ఒంటరి జంట","sw.lps":"{n} ఒంటరి జంటలు","sw.pairsA":"ఇక్కడ: {at} + {lp} = <b>{n} జంటలు</b>, అవి {eg} అమరికలో విస్తరించి ఉంటాయి.","sw.pairsAn":"ఇక్కడ: {at} + {lp} = <b>{n} జంటలు</b>, అవి {eg} అమరికలో విస్తరించి ఉంటాయి.","sw.ang1":"ఆకృతికి పేరు పరమాణువులను బట్టి మాత్రమే పెడతాం, కాబట్టి ఆకృతి <b>{sh}</b>, బంధ కోణం {a}.","sw.angAbout":"ఆకృతికి పేరు పరమాణువులను బట్టి మాత్రమే పెడతాం, కాబట్టి ఆకృతి <b>{sh}</b>, బంధ కోణం సుమారు {a}.","sw.angLess":"ఆకృతికి పేరు పరమాణువులను బట్టి మాత్రమే పెడతాం, కాబట్టి ఆకృతి <b>{sh}</b>, బంధ కోణం {a} కంటే తక్కువ.","sw.ang2":"ఆకృతికి పేరు పరమాణువులను బట్టి మాత్రమే పెడతాం, కాబట్టి ఆకృతి <b>{sh}</b>, బంధ కోణాలు {a}, {b}.","sw.squeeze1":"ఒంటరి జంట పరమాణువులను నొక్కి దగ్గరికి చేస్తుంది.","sw.squeezeN":"ఒంటరి జంటలు పరమాణువులను నొక్కి దగ్గరికి చేస్తాయి.","sw.sqFlat":"రెండు ఒంటరి జంటలు ఒకదానికొకటి ఎదురుగా, పైన కింద ఉంటాయి, కాబట్టి పరమాణువులు సమతలంగా ఉంటాయి.","sw.polar":"ఆకృతి ఒకవైపు ఒరిగి ఉంది, కాబట్టి ఒక చివర కొద్దిగా ఋణ, మరో చివర కొద్దిగా ధన: అణువు <b>ధ్రువ</b> అణువు.","sw.nonpolar":"ఆకృతి సమంగా ఉంది, కాబట్టి బంధాల లాగుడులు ఒకదాన్నొకటి రద్దు చేసుకుంటాయి: అణువు <b>అధ్రువం</b>.","sw.res":"ఓజోన్‌లోని రెండు O–O బంధాలు సరిగ్గా సమానం: నిజమైన అణువు రెండు చిత్రాల మిశ్రమం (అనునాదం).","sw.formal":"ఉత్తమ చిత్రాన్ని ఎంచుకోవడానికి రసాయన శాస్త్రవేత్తలు ప్రతి పరమాణువుకు ఒక \"ఫార్మల్ ఆవేశం\" ఇస్తారు: ఉత్తమ చిత్రంలో ఆవేశాలు 0 కి అతి దగ్గరగా ఉంటాయి.","sw.try":"ప్రయత్నించండి: మరో అణువును ఎంచుకుని, ఒంటరి జంటలు ఆకృతిని ఎలా వంచుతాయో చూడండి.",
  "ex.formal":"⚖️ ఫార్మల్ ఆవేశం: ఉత్తమ లూయిస్ నిర్మాణం","t4.formal":"ఫార్మల్ ఆవేశం ఒక లెక్క: ప్రతి బంధపు ఎలక్ట్రాన్లను దాని రెండు పరమాణువులకు సమానంగా పంచుతుంది. నిజమైన ఆవేశాలు పాక్షికమే, కానీ ఫార్మల్ ఆవేశాలు ఉత్తమ లూయిస్ నిర్మాణాన్ని చూపుతాయి.","tf.1":"{f} లో కేంద్ర {c} కు V = {V} వేలన్సీ ఎలక్ట్రాన్లు, L = {L} ఒంటరి జతల్లో, B = {B} బంధాల్లో ఉన్నాయి: ఫార్మల్ ఆవేశం = {V} − {L} − {B} ÷ 2 = {fc}.","tf.alt":"మరో లూయిస్ నిర్మాణం {a} ఇస్తుంది. దాని ఫార్మల్ ఆవేశాలు సున్నాకు దూరంగా ఉన్నాయి, కాబట్టి మొదటి నిర్మాణమే మేలు.","tf.res":"రెండో నిర్మాణంలో అవే ఫార్మల్ ఆవేశాలు మారిన పరమాణువులపై ఉన్నాయి: ఇవి అనునాద నిర్మాణాలు, నిజమైన అణువు వీటి సంకరం.","tf.one":"{f} యొక్క ఈ లూయిస్ నిర్మాణంలో ప్రతి పరమాణువు ఫార్మల్ ఆవేశం 0, కాబట్టి ఒక్క నిర్మాణమే దాన్ని బాగా వివరిస్తుంది.","c.reso":"అనునాదం","c.best":"ఉత్తమం","c.fcrule":"0 కి దగ్గరిది గెలుస్తుంది; − ఎక్కువ ఋణవిద్యుదాత్మక పరమాణువుపై","qf1":"బోర్డుపై: {f} ఉత్తమ లూయిస్ నిర్మాణంలో ప్రతి పరమాణువు ఫార్మల్ ఆవేశం కనుగొనండి.",
  "gb.v1":"ఫార్మల్ ఆవేశం = వేలన్సీ ఎలక్ట్రాన్లు − ఒంటరి జత ఎలక్ట్రాన్లు − ½ బంధ ఎలక్ట్రాన్లు. సాధ్యమైన లూయిస్ నిర్మాణాలలో ఉత్తమమైనది ఫార్మల్ ఆవేశాలు సున్నాకు దగ్గరగా ఉండి, రుణావేశం ఎక్కువ విద్యుత్ రుణాత్మక పరమాణువుపై ఉన్నది; అనునాద నిర్మాణాలు ఎలక్ట్రాన్ల స్థానంలోనే తేడా.",
  "gb.vq":"{m} యొక్క ఒక లూయిస్ నిర్మాణంలో ఒక పరమాణువుకు {V} వేలన్సీ ఎలక్ట్రాన్లు, {L} ఒంటరి జత ఎలక్ట్రాన్లు, {B} బంధ ఎలక్ట్రాన్లు ఉన్నాయి. దాని ఫార్మల్ ఆవేశం ఎంత?",
  "ex.ozone":"🌍 ఓజోన్ పొర: O₃ లో అనునాదం",
  "c.ozone":"ఓజోన్ పొర అతినీలలోహిత కాంతిని శోషిస్తుంది",
  "c.res":"అనునాద సంకరం",
  "u.kj":"kJ/మోల్",
  "t4.ozone":"ఆకాశంలో ఎత్తున ఓజోన్ (O₃) సూర్యుని హానికర అతినీలలోహిత కాంతిని శోషిస్తుంది. దాని రెండు O–O బంధాలు సరిగ్గా సమానం (128 pm): ఏక బంధమూ కాదు, ద్విబంధమూ కాదు, ఎందుకంటే O₃ అనునాద సంకరం.",
  "v.len":"బంధ దైర్ఘ్యం",
  "v.be":"బంధ ఎంథాల్పీ",
  "v.bo":"బంధ క్రమం",
  "v.mu":"ద్విధ్రువ భ్రామకం μ",
  "t5":"{f} బంధ పరామితులు: {b} బంధ దైర్ఘ్యం {len} pm, బంధ కోణం {a}, బంధ ఎంథాల్పీ {be}, బంధ క్రమం {bo}. బంధ క్రమం ఎంత ఎక్కువైతే బంధం అంత చిన్నది, బలమైనది (C–O 143 pm, C=O 120 pm, C≡O 113 pm).",
  "t6p":"ద్విధ్రువ భ్రామకం μ = {m} D: {sh} ఆకృతి వల్ల {f} బంధ ద్విధ్రువాలు కలుస్తాయి.",
  "t6z":"{f} బంధాలు ధ్రువమైనవి, కానీ సౌష్ఠవ {sh} ఆకృతి వల్ల బంధ ద్విధ్రువాలు రద్దవుతాయి: μ = 0 D.",
  "t7":"అనునాదం (O₃, CO₃²⁻ లేదా బెంజీన్‌లో లాగా): ఒక్క లూయిస్ నిర్మాణం సరిపోనప్పుడు, అసలు అణువు అనేక నిర్మాణాల సంకరం; దాని బంధాలు సమానమైనవి, మధ్యస్థమైనవి, అది ఏ ఒక్క నిర్మాణం కంటే స్థిరమైనది.",
  "t7o":"అనునాదం: O₃ ను O=O–O లేదా O–O=O గా రాయవచ్చు (ద్విబంధం మారడం చూడండి). అసలు అణువు సంకరం: రెండు O–O బంధాలు 128 pm, బంధ క్రమం 1.5, O–O (148 pm), O=O (121 pm) ల మధ్య.",
  "q5":"{f} అనునాద నిర్మాణాలు గీయండి. సగటు {b} బంధ క్రమం ఎంత?",
  "s5a":"{n} సమాన అనునాద నిర్మాణాలు: ద్విబంధం సమాన స్థానాల మధ్య మారుతుంది",
  "s5b":"బంధ క్రమం = పంచుకున్న బంధాలు ÷ స్థానాలు = {t} ÷ {k} = {o}",
  "a5":"బంధ క్రమం = {o}: ఈ బంధాలన్నీ సమానం, ఏక, ద్విబంధాల మధ్య",
  "q6":"{b} సగటు బంధ ఎంథాల్పీ {e} kJ/మోల్. {n} మోల్ {f} లోని అన్ని బంధాలను తెంచడానికి ఎంత శక్తి కావాలి?",
  "name":"అణువుల ఆకృతులు (వేలన్సీ కక్ష్య ఎలక్ట్రాన్ జంట వికర్షణ)",
  "fsub":"కేంద్ర పరమాణువు చుట్టూ ఉన్న ఎలక్ట్రాన్ జంటలు వీలైనంత దూరం జరుగుతాయి; ఒంటరి జంటలు ఎక్కువగా నెడతాయి",
  "idea":"కేంద్ర పరమాణువు చుట్టూ ఎలక్ట్రాన్ జంటలను లెక్కించండి: బంధిత పరమాణువులు, ఒంటరి జంటలు. అవి ఒకదాన్నొకటి వికర్షించుకుని వీలైనంత దూరం విస్తరిస్తాయి. జంటల అమరిక ఆకృతిని ఇస్తుంది, కానీ ఆకృతి పేరు పరమాణువుల స్థానాన్ని బట్టి పెడతాం, కాబట్టి ఒంటరి జంటలు దాన్ని వంచుతాయి లేదా చదును చేస్తాయి.",
  "p.m":"అణువు",
  "ex.water":"💧 నీరు: వంగిన అణువు","ex.gas":"🔥 వంట గ్యాస్‌లో మీథేన్","ex.ammonia":"🧴 అమ్మోనియా ఘాటు వాసన","ex.co2":"🥤 కూల్ డ్రింక్‌లో కార్బన్ డయాక్సైడ్",
  "sh.lin":"రేఖీయ","sh.tp":"సమతల త్రిభుజాకార","sh.bent":"వంగిన (V ఆకారం)","sh.tet":"చతుర్ముఖీయ","sh.pyr":"త్రిభుజాకార పిరమిడ్","sh.tbp":"త్రిభుజాకార ద్విపిరమిడ్","sh.oct":"అష్టముఖీయ","sh.sq":"సమతల చతురస్ర",
  "v.c":"కేంద్ర పరమాణువు","v.b":"బంధిత పరమాణువులు","v.l":"ఒంటరి జంటలు","v.n":"ఎలక్ట్రాన్ జంటలు","v.eg":"జంటల అమరిక","v.sh":"ఆకృతి","v.ang":"బంధ కోణం","v.pol":"ధ్రువ అణువా?","yes":"అవును","no":"కాదు",
  "t1":"{f}: కేంద్ర {c} పరమాణువుకు {b} బంధిత పరమాణువులు, {l} ఒంటరి జంటలు ఉన్నాయి, కాబట్టి {n} ఎలక్ట్రాన్ జంటలు దూరంగా జరిగి {eg} అమరిక ఏర్పరుస్తాయి.",
  "t2":"మనకు పరమాణువులు మాత్రమే కనిపిస్తాయి, కాబట్టి ఆకృతి {sh}, బంధ కోణం {a}.",
  "t2p":"ఆకృతి అసమంగా ఉంది, కాబట్టి అణువు ధ్రువ అణువు.",
  "t2n":"ఆకృతి సౌష్ఠవంగా ఉంది, కాబట్టి బంధాల లాగుడు రద్దై అణువు అధ్రువ అణువు అవుతుంది.",
  "t3":"అడగండి: CH₄, NH₃, H₂O అన్నింటిలో 4 ఎలక్ట్రాన్ జంటలు ఉన్నాయి. మరి కోణం 109.5° నుండి 107°, 104.5° కి ఎందుకు తగ్గుతుంది? (ప్రతి ఒంటరి జంట బంధ జంట కంటే ఎక్కువగా నెట్టి బంధాలను దగ్గరకు నొక్కుతుంది.)",
  "t4.water":"నీటి వంగిన ఆకృతి దాన్ని ధ్రువ అణువుగా చేస్తుంది: O వైపు కొంచెం రుణాత్మకం, H చివరలు కొంచెం ధనాత్మకం. అందుకే నీరు ఉప్పు, చక్కెరలను బాగా కరిగిస్తుంది.",
  "t4.gas":"సహజ వాయువులో ముఖ్య భాగమైన మీథేన్ నాలుగు 109.5° కోణాలున్న పరిపూర్ణ చతుర్ముఖి. నాలుగు లాగుడులు రద్దవుతాయి, కాబట్టి అది అధ్రువం, నీటిలో కరగదు.",
  "t4.ammonia":"అమ్మోనియా ఒంటరి జంట పిరమిడ్ పైభాగంలో ఉంటుంది. అదే NH₃ ను ధ్రువ అణువుగా చేసి, H⁺ ను తీసుకుని NH₄⁺ ఏర్పరచేలా చేస్తుంది; అందుకే అమ్మోనియా క్షారం. దాని ఘాటు వాసన ఒక హెచ్చరిక: సీసా నుండి ఎప్పుడూ వాసన చూడకండి.",
  "t4.co2":"CO₂ రేఖీయం: O=C=O, 180° వద్ద. ప్రతి C=O బంధం ధ్రువమే, కానీ రెండు లాగుడులు వ్యతిరేక దిశల్లో ఉండి రద్దవుతాయి. పీడనం వద్ద CO₂ కూల్ డ్రింక్‌లో కరుగుతుంది; సీసా తెరవగానే బుడగలుగా బయటకు వస్తుంది.",
  "c.water":"నీరు: వంగిన, ధ్రువ అణువు","c.gas":"మీథేన్: అధ్రువం","c.ammonia":"ఘాటు వాసన: వాసన చూడకండి","c.co2":"CO₂ బుడగలు","c.lp":"ఒంటరి జంట","c.pairs":"{b} బంధిత + {l} ఒంటరి = {n}",
  "q1":"బోర్డుపై: {f} లో కేంద్ర {c} పరమాణువుకు {b} బంధిత పరమాణువులు, {l} ఒంటరి జంటలు ఉన్నాయి. ఆకృతి, బంధ కోణం చెప్పండి.",
  "s1a":"ఎలక్ట్రాన్ జంటలు = {b} + {l} = {n} → {eg} అమరిక",
  "s1b":"{l} ఒంటరి జంటలను పేరులో లెక్కించం → ఆకృతి: {sh}",
  "q2":"ఒక కేంద్ర పరమాణువుకు {b} బంధిత పరమాణువులు, {l} ఒంటరి జంటలు ఉన్నాయి. ఆకృతి పేరు, బంధ కోణం చెప్పండి.",
  "q3":"ఒక కేంద్ర {c} పరమాణువుకు {v} వేలన్సీ ఎలక్ట్రాన్లు ఉన్నాయి, అది {b} ఏక బంధాలు ఏర్పరుస్తుంది. దానికి ఎన్ని ఒంటరి జంటలు మిగులుతాయి, ఆకృతి ఏమిటి?",
  "s3a":"ఒంటరి జంటలు = ({v} − {b}) ÷ 2 = {l}",
  "a3":"{l} ఒంటరి జంటలు, {sh}",
  "q4":"{a}, {b} రెండింటిలో 4 ఎలక్ట్రాన్ జంటలు ఉన్నాయి. {a} లో బంధ కోణం ({x}), {b} లోని ({y}) కంటే ఎందుకు పెద్దది?",
  "s4a":"ఒంటరి జంటలు: {a} లో {la}, {b} లో {lb}",
  "s4b":"ఒంటరి జంట బంధ జంట కంటే ఎక్కువగా నెడుతుంది, కాబట్టి బంధాలు దగ్గరకు నొక్కబడతాయి",
  "a4":"{b} లో ఒంటరి జంటలు ఎక్కువ, కాబట్టి దాని కోణం {d}° తక్కువ"
 },
 ta:{
   "sw.f_water":"நீர் மூலக்கூறுகள் வளைந்தவை.","sw.f_gas":"சமையல் எரிவாயுவில் முக்கிய வாயு மீத்தேன்.","sw.f_ammonia":"அம்மோனியாவுக்குக் கார நெடி உண்டு (புட்டியிலிருந்து நேராக ஒருபோதும் முகராதீர்கள்).","sw.f_co2":"கார்பன் டை ஆக்சைடு குளிர்பானங்களில் குமிழ்களை உண்டாக்குகிறது.","sw.f_ozone":"வானில் உயரே உள்ள ஓசோன் தீங்கான புற ஊதாச் சூரிய ஒளியைத் தடுக்கிறது.","sw.f_formal":"சல்பர் டை ஆக்சைடை ஒன்றுக்கு மேற்பட்ட வழிகளில் வரையலாம்.","sw.board":"பலகையில்: <b>{f}</b>, மைய அணு {c}.","sw.idea":"மைய அணுவைச் சுற்றியுள்ள எலக்ட்ரான் இரட்டைகள் ஒன்றையொன்று முடிந்தவரை தொலைவுக்குத் தள்ளுகின்றன, ஒன்றாகக் கட்டிய பலூன்கள் போல. <b>தனி இரட்டை</b> (எந்த அணுவையும் பிடிக்காத எலக்ட்ரான் இரட்டை) மிக வலுவாகத் தள்ளுகிறது.","sw.atom1":"{n} அணு","sw.atoms":"{n} அணுக்கள்","sw.lp1":"{n} தனி இரட்டை","sw.lps":"{n} தனி இரட்டைகள்","sw.pairsA":"இங்கே: {at} + {lp} = <b>{n} இரட்டைகள்</b>, அவை {eg} அமைவில் பரவியுள்ளன.","sw.pairsAn":"இங்கே: {at} + {lp} = <b>{n} இரட்டைகள்</b>, அவை {eg} அமைவில் பரவியுள்ளன.","sw.ang1":"வடிவத்துக்கு அணுக்களை மட்டும் வைத்துப் பெயரிடுகிறோம், எனவே வடிவம்: <b>{sh}</b>, பிணைப்புக் கோணம் {a}.","sw.angAbout":"வடிவத்துக்கு அணுக்களை மட்டும் வைத்துப் பெயரிடுகிறோம், எனவே வடிவம்: <b>{sh}</b>, பிணைப்புக் கோணம் சுமார் {a}.","sw.angLess":"வடிவத்துக்கு அணுக்களை மட்டும் வைத்துப் பெயரிடுகிறோம், எனவே வடிவம்: <b>{sh}</b>, பிணைப்புக் கோணம் {a} என்பதைவிடக் குறைவு.","sw.ang2":"வடிவத்துக்கு அணுக்களை மட்டும் வைத்துப் பெயரிடுகிறோம், எனவே வடிவம்: <b>{sh}</b>, பிணைப்புக் கோணங்கள் {a}, {b}.","sw.squeeze1":"தனி இரட்டை அணுக்களை அழுத்தி நெருக்குகிறது.","sw.squeezeN":"தனி இரட்டைகள் அணுக்களை அழுத்தி நெருக்குகின்றன.","sw.sqFlat":"இரண்டு தனி இரட்டைகளும் ஒன்றுக்கொன்று எதிரே, மேலும் கீழும் உள்ளன, எனவே அணுக்கள் தட்டையாகவே இருக்கின்றன.","sw.polar":"வடிவம் ஒருபக்கம் சாய்ந்துள்ளது, எனவே ஒரு முனை சற்று எதிர்மின், மறுமுனை சற்று நேர்மின்: மூலக்கூறு <b>முனைவுள்ளது</b>.","sw.nonpolar":"வடிவம் சீராக உள்ளது, எனவே பிணைப்புகளின் இழுப்புகள் ஒன்றையொன்று சமன் செய்கின்றன: மூலக்கூறு <b>முனைவற்றது</b>.","sw.res":"ஓசோனின் இரு O–O பிணைப்புகளும் சரியாகச் சமம்: உண்மையான மூலக்கூறு இரண்டு வரைபடங்களின் கலப்பு (உடனிசைவு).","sw.formal":"சிறந்த வரைபடத்தைத் தேர்ந்தெடுக்க, வேதியியலாளர்கள் ஒவ்வொரு அணுவுக்கும் ஒரு \"முறைசார் மின்னூட்டம்\" தருகின்றனர்: சிறந்த வரைபடத்தில் மின்னூட்டங்கள் 0 க்கு மிக அருகில் இருக்கும்.","sw.try":"முயன்று பாருங்கள்: வேறொரு மூலக்கூறைத் தேர்ந்தெடுத்து, தனி இரட்டைகள் வடிவத்தை எப்படி வளைக்கின்றன எனப் பாருங்கள்.",
  "ex.formal":"⚖️ முறைசார் மின்னூட்டம்: சிறந்த லூயிஸ் அமைப்பு","t4.formal":"முறைசார் மின்னூட்டம் ஒரு கணக்கு: ஒவ்வொரு பிணைப்பின் எலக்ட்ரான்களையும் அதன் இரு அணுக்களுக்குச் சமமாகப் பிரிக்கிறது. உண்மை மின்னூட்டங்கள் பகுதியானவையே, ஆனால் முறைசார் மின்னூட்டங்கள் சிறந்த லூயிஸ் அமைப்பைக் காட்டும்.","tf.1":"{f} இல் மைய {c} க்கு V = {V} இணைதிறன் எலக்ட்ரான்கள், L = {L} தனி இணைகளில், B = {B} பிணைப்புகளில்: முறைசார் மின்னூட்டம் = {V} − {L} − {B} ÷ 2 = {fc}.","tf.alt":"இன்னொரு லூயிஸ் அமைப்பு {a} தருகிறது. அதன் முறைசார் மின்னூட்டங்கள் பூஜ்ஜியத்திலிருந்து தொலைவில் உள்ளன, எனவே முதல் அமைப்பே சிறந்தது.","tf.res":"மற்ற அமைப்பில் அதே முறைசார் மின்னூட்டங்கள் இடம் மாறிய அணுக்களில் உள்ளன: இவை உடனிசைவு அமைப்புகள், உண்மை மூலக்கூறு இவற்றின் கலப்பு.","tf.one":"{f} இன் இந்த லூயிஸ் அமைப்பில் ஒவ்வோர் அணுவின் முறைசார் மின்னூட்டமும் 0, எனவே ஒரே அமைப்பு அதை நன்கு விவரிக்கிறது.","c.reso":"உடனிசைவு","c.best":"சிறந்தது","c.fcrule":"0 க்கு அருகிலுள்ளது வெல்லும்; − அதிக எதிர்மின் அணுவில்","qf1":"பலகையில்: {f} இன் சிறந்த லூயிஸ் அமைப்பில் ஒவ்வோர் அணுவின் முறைசார் மின்னூட்டத்தைக் காண்க.",
  "gb.v1":"முறைசார் மின்னூட்டம் = இணைதிறன் எலக்ட்ரான்கள் − தனி இணை எலக்ட்ரான்கள் − ½ பிணைப்பு எலக்ட்ரான்கள். சாத்தியமான லூயிஸ் அமைப்புகளில் சிறந்தது, முறைசார் மின்னூட்டங்கள் சுழிக்கு அருகில் இருந்து எதிர் மின்னூட்டம் அதிக எலக்ட்ரான் கவர் அணுவில் இருப்பதே; உடனிசைவு அமைப்புகள் எலக்ட்ரான்களின் இடத்தில் மட்டும் வேறுபடுகின்றன.",
  "gb.vq":"{m} இன் ஒரு லூயிஸ் அமைப்பில் ஓர் அணுவுக்கு {V} இணைதிறன் எலக்ட்ரான்கள், {L} தனி இணை எலக்ட்ரான்கள், {B} பிணைப்பு எலக்ட்ரான்கள். அதன் முறைசார் மின்னூட்டம் என்ன?",
  "ex.ozone":"🌍 ஓசோன் படலம்: O₃ இல் உடனிசைவு",
  "c.ozone":"ஓசோன் படலம் புற ஊதாக் கதிர்களை உறிஞ்சுகிறது",
  "c.res":"உடனிசைவுக் கலப்பு",
  "u.kj":"kJ/மோல்",
  "t4.ozone":"வானில் உயரத்தில் ஓசோன் (O₃) சூரியனின் தீங்கான புற ஊதாக் கதிர்களை உறிஞ்சுகிறது. அதன் இரு O–O பிணைப்புகளும் சரியாகச் சமம் (128 pm): ஒற்றையும் அல்ல, இரட்டையும் அல்ல, ஏனெனில் O₃ ஓர் உடனிசைவுக் கலப்பு.",
  "v.len":"பிணைப்பு நீளம்",
  "v.be":"பிணைப்பு என்தால்பி",
  "v.bo":"பிணைப்பு வரிசை",
  "v.mu":"இருமுனை திருப்புத்திறன் μ",
  "t5":"{f} இன் பிணைப்புக் காரணிகள்: {b} பிணைப்பு நீளம் {len} pm, பிணைப்புக் கோணம் {a}, பிணைப்பு என்தால்பி {be}, பிணைப்பு வரிசை {bo}. பிணைப்பு வரிசை அதிகமானால் பிணைப்பு குட்டையாகவும் வலிமையாகவும் இருக்கும் (C–O 143 pm, C=O 120 pm, C≡O 113 pm).",
  "t6p":"இருமுனை திருப்புத்திறன் μ = {m} D: {sh} வடிவத்தால் {f} இன் பிணைப்பு இருமுனைகள் கூடுகின்றன.",
  "t6z":"{f} இன் பிணைப்புகள் முனைவுள்ளவை, ஆனால் சமச்சீர் {sh} வடிவத்தால் பிணைப்பு இருமுனைகள் ஒன்றையொன்று நீக்குகின்றன: μ = 0 D.",
  "t7":"உடனிசைவு (O₃, CO₃²⁻ அல்லது பென்சீனில் உள்ளது போல): ஒரு லூயிஸ் அமைப்பு போதாதபோது, உண்மையான மூலக்கூறு பல அமைப்புகளின் கலப்பு; அதன் பிணைப்புகள் சமமானவை, இடைப்பட்டவை, அது எந்த ஓர் அமைப்பையும்விட நிலையானது.",
  "t7o":"உடனிசைவு: O₃ ஐ O=O–O அல்லது O–O=O என வரையலாம் (இரட்டைப் பிணைப்பு தாவுவதைப் பாருங்கள்). உண்மையான மூலக்கூறு கலப்பு: இரு O–O பிணைப்புகளும் 128 pm, பிணைப்பு வரிசை 1.5, O–O (148 pm), O=O (121 pm) இடையே.",
  "q5":"{f} இன் உடனிசைவு அமைப்புகளை வரைக. சராசரி {b} பிணைப்பு வரிசை என்ன?",
  "s5a":"{n} சமமான உடனிசைவு அமைப்புகள்: இரட்டைப் பிணைப்பு சம இடங்களுக்கிடையே நகர்கிறது",
  "s5b":"பிணைப்பு வரிசை = பகிர்ந்த பிணைப்புகள் ÷ இடங்கள் = {t} ÷ {k} = {o}",
  "a5":"பிணைப்பு வரிசை = {o}: இந்தப் பிணைப்புகள் அனைத்தும் சமம், ஒற்றை, இரட்டைக்கு இடையே",
  "q6":"{b} இன் சராசரி பிணைப்பு என்தால்பி {e} kJ/மோல். {n} மோல் {f} இல் உள்ள எல்லாப் பிணைப்புகளையும் உடைக்க எவ்வளவு ஆற்றல் தேவை?",
  "name":"மூலக்கூறுகளின் வடிவங்கள் (இணைதிறன் கூட்டு எலக்ட்ரான் இரட்டை விலக்கம்)",
  "fsub":"மைய அணுவைச் சுற்றியுள்ள எலக்ட்ரான் இரட்டைகள் இயன்றவரை விலகிச் செல்கின்றன; தனி இரட்டைகள் அதிகம் தள்ளுகின்றன",
  "idea":"மைய அணுவைச் சுற்றியுள்ள எலக்ட்ரான் இரட்டைகளை எண்ணுங்கள்: பிணைந்த அணுக்களும் தனி இரட்டைகளும். அவை ஒன்றையொன்று விலக்கி இயன்றவரை பரவுகின்றன. இரட்டைகளின் அமைவு வடிவத்தைத் தருகிறது, ஆனால் வடிவத்தின் பெயர் அணுக்களின் இடத்தைக் கொண்டது, எனவே தனி இரட்டைகள் அதை வளைக்கின்றன அல்லது தட்டையாக்குகின்றன.",
  "p.m":"மூலக்கூறு",
  "ex.water":"💧 நீர்: வளைந்த மூலக்கூறு","ex.gas":"🔥 சமையல் எரிவாயுவில் மீத்தேன்","ex.ammonia":"🧴 அம்மோனியாவின் கார நெடி","ex.co2":"🥤 குளிர்பானத்தில் கார்பன் டை ஆக்சைடு",
  "sh.lin":"நேர்கோட்டு","sh.tp":"முக்கோணத் தள","sh.bent":"வளைந்த (V வடிவம்)","sh.tet":"நான்முகி","sh.pyr":"முக்கோணப் பிரமிடு","sh.tbp":"முக்கோண இருபிரமிடு","sh.oct":"எண்முகி","sh.sq":"சதுரத் தள",
  "v.c":"மைய அணு","v.b":"பிணைந்த அணுக்கள்","v.l":"தனி இரட்டைகள்","v.n":"எலக்ட்ரான் இரட்டைகள்","v.eg":"இரட்டைகளின் அமைவு","v.sh":"வடிவம்","v.ang":"பிணைப்புக் கோணம்","v.pol":"முனைவுள்ள மூலக்கூறா?","yes":"ஆம்","no":"இல்லை",
  "t1":"{f}: மைய {c} அணுவுக்கு {b} பிணைந்த அணுக்களும் {l} தனி இரட்டைகளும் உள்ளன, எனவே {n} எலக்ட்ரான் இரட்டைகள் விலகி {eg} அமைவை உருவாக்குகின்றன.",
  "t2":"நமக்கு அணுக்கள் மட்டுமே தெரிகின்றன, எனவே வடிவம் {sh}, பிணைப்புக் கோணம் {a}.",
  "t2p":"வடிவம் சமச்சீரற்றது, எனவே மூலக்கூறு முனைவுள்ளது.",
  "t2n":"வடிவம் சமச்சீரானது, எனவே பிணைப்புகளின் இழுப்புகள் ஒன்றையொன்று சமன்செய்து மூலக்கூறு முனைவற்றதாகிறது.",
  "t3":"கேளுங்கள்: CH₄, NH₃, H₂O அனைத்திலும் 4 எலக்ட்ரான் இரட்டைகள் உள்ளன. பின் கோணம் 109.5° இலிருந்து 107°, 104.5° ஆக ஏன் குறைகிறது? (ஒவ்வொரு தனி இரட்டையும் பிணைப்பு இரட்டையைவிட அதிகம் தள்ளிப் பிணைப்புகளை நெருக்குகிறது.)",
  "t4.water":"நீரின் வளைந்த வடிவம் அதை முனைவுள்ளதாக்குகிறது: O பக்கம் சற்று எதிர்மின், H முனைகள் சற்று நேர்மின். அதனால்தான் நீர் உப்பையும் சர்க்கரையையும் நன்றாகக் கரைக்கிறது.",
  "t4.gas":"இயற்கை எரிவாயுவின் முக்கிய பகுதியான மீத்தேன் நான்கு 109.5° கோணங்கள் கொண்ட முழுமையான நான்முகி. நான்கு இழுப்புகளும் சமன்செய்யப்படுவதால் அது முனைவற்றது, நீரில் கரையாது.",
  "t4.ammonia":"அம்மோனியாவின் தனி இரட்டை பிரமிடின் உச்சியில் உள்ளது. அதுவே NH₃ ஐ முனைவுள்ளதாக்கி, H⁺ ஐ ஏற்று NH₄⁺ ஆக மாற உதவுகிறது; அதனால் அம்மோனியா ஒரு காரம். அதன் கார நெடி ஓர் எச்சரிக்கை: புட்டியிலிருந்து ஒருபோதும் முகர வேண்டாம்.",
  "t4.co2":"CO₂ நேர்கோட்டு வடிவம்: O=C=O, 180° இல். ஒவ்வொரு C=O பிணைப்பும் முனைவுள்ளது, ஆனால் இரு இழுப்புகளும் எதிர்த் திசைகளில் இருந்து சமன்செய்யப்படுகின்றன. அழுத்தத்தில் CO₂ குளிர்பானத்தில் கரைகிறது; புட்டியைத் திறந்ததும் குமிழ்களாக வெளியேறுகிறது.",
  "c.water":"நீர்: வளைந்த, முனைவுள்ளது","c.gas":"மீத்தேன்: முனைவற்றது","c.ammonia":"கார நெடி: முகர வேண்டாம்","c.co2":"CO₂ குமிழ்கள்","c.lp":"தனி இரட்டை","c.pairs":"{b} பிணைந்த + {l} தனி = {n}",
  "q1":"பலகையில்: {f} இல் மைய {c} அணுவுக்கு {b} பிணைந்த அணுக்களும் {l} தனி இரட்டைகளும் உள்ளன. வடிவத்தையும் பிணைப்புக் கோணத்தையும் கணிக்கவும்.",
  "s1a":"எலக்ட்ரான் இரட்டைகள் = {b} + {l} = {n} → {eg} அமைவு",
  "s1b":"{l} தனி இரட்டைகள் பெயரில் எண்ணப்படுவதில்லை → வடிவம்: {sh}",
  "q2":"ஒரு மைய அணுவுக்கு {b} பிணைந்த அணுக்களும் {l} தனி இரட்டைகளும் உள்ளன. வடிவத்தின் பெயரையும் பிணைப்புக் கோணத்தையும் கூறுக.",
  "q3":"ஒரு மைய {c} அணுவுக்கு {v} இணைதிறன் எலக்ட்ரான்கள் உள்ளன, அது {b} ஒற்றைப் பிணைப்புகளை உருவாக்குகிறது. அதனிடம் எத்தனை தனி இரட்டைகள் மீதமுள்ளன, வடிவம் என்ன?",
  "s3a":"தனி இரட்டைகள் = ({v} − {b}) ÷ 2 = {l}",
  "a3":"{l} தனி இரட்டைகள், {sh}",
  "q4":"{a}, {b} இரண்டிலும் 4 எலக்ட்ரான் இரட்டைகள் உள்ளன. {a} இன் பிணைப்புக் கோணம் ({x}), {b} இன் ({y}) கோணத்தைவிட ஏன் பெரியது?",
  "s4a":"தனி இரட்டைகள்: {a} இல் {la}, {b} இல் {lb}",
  "s4b":"தனி இரட்டை பிணைப்பு இரட்டையைவிட அதிகம் தள்ளுவதால் பிணைப்புகள் நெருங்குகின்றன",
  "a4":"{b} இல் தனி இரட்டைகள் அதிகம், எனவே அதன் கோணம் {d}° குறைவு"
 },
 kn:{
   "sw.f_water":"ನೀರಿನ ಅಣುಗಳು ಬಾಗಿವೆ.","sw.f_gas":"ಅಡುಗೆ ಅನಿಲದ ಮುಖ್ಯ ಅನಿಲ ಮೀಥೇನ್.","sw.f_ammonia":"ಅಮೋನಿಯಕ್ಕೆ ತೀಕ್ಷ್ಣ ವಾಸನೆ ಇದೆ (ಬಾಟಲಿಯಿಂದ ನೇರವಾಗಿ ಎಂದಿಗೂ ಮೂಸಬೇಡಿ).","sw.f_co2":"ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ತಂಪು ಪಾನೀಯಗಳಲ್ಲಿ ಗುಳ್ಳೆಗಳನ್ನು ತರುತ್ತದೆ.","sw.f_ozone":"ಆಕಾಶದಲ್ಲಿ ಎತ್ತರದಲ್ಲಿರುವ ಓಝೋನ್ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಸೂರ್ಯಕಿರಣಗಳನ್ನು ತಡೆಯುತ್ತದೆ.","sw.f_formal":"ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್ ಅನ್ನು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ರೀತಿಯಲ್ಲಿ ಚಿತ್ರಿಸಬಹುದು.","sw.board":"ಫಲಕದಲ್ಲಿ: <b>{f}</b>, ಕೇಂದ್ರ ಪರಮಾಣು {c}.","sw.idea":"ಕೇಂದ್ರ ಪರಮಾಣುವಿನ ಸುತ್ತಲಿನ ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳು ಒಂದನ್ನೊಂದು ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ತಳ್ಳುತ್ತವೆ, ಒಟ್ಟಿಗೆ ಕಟ್ಟಿದ ಬಲೂನುಗಳಂತೆ. <b>ಏಕಾಂಗಿ ಜೋಡಿ</b> (ಯಾವ ಪರಮಾಣುವನ್ನೂ ಹಿಡಿಯದ ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ) ಎಲ್ಲಕ್ಕಿಂತ ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ.","sw.atom1":"{n} ಪರಮಾಣು","sw.atoms":"{n} ಪರಮಾಣುಗಳು","sw.lp1":"{n} ಏಕಾಂಗಿ ಜೋಡಿ","sw.lps":"{n} ಏಕಾಂಗಿ ಜೋಡಿಗಳು","sw.pairsA":"ಇಲ್ಲಿ: {at} + {lp} = <b>{n} ಜೋಡಿಗಳು</b>, ಅವು {eg} ಜೋಡಣೆಯಲ್ಲಿ ಹರಡಿವೆ.","sw.pairsAn":"ಇಲ್ಲಿ: {at} + {lp} = <b>{n} ಜೋಡಿಗಳು</b>, ಅವು {eg} ಜೋಡಣೆಯಲ್ಲಿ ಹರಡಿವೆ.","sw.ang1":"ಆಕಾರಕ್ಕೆ ಪರಮಾಣುಗಳನ್ನು ಮಾತ್ರ ನೋಡಿ ಹೆಸರಿಡುತ್ತೇವೆ, ಆದ್ದರಿಂದ ಆಕಾರ <b>{sh}</b>, ಬಂಧ ಕೋನ {a}.","sw.angAbout":"ಆಕಾರಕ್ಕೆ ಪರಮಾಣುಗಳನ್ನು ಮಾತ್ರ ನೋಡಿ ಹೆಸರಿಡುತ್ತೇವೆ, ಆದ್ದರಿಂದ ಆಕಾರ <b>{sh}</b>, ಬಂಧ ಕೋನ ಸುಮಾರು {a}.","sw.angLess":"ಆಕಾರಕ್ಕೆ ಪರಮಾಣುಗಳನ್ನು ಮಾತ್ರ ನೋಡಿ ಹೆಸರಿಡುತ್ತೇವೆ, ಆದ್ದರಿಂದ ಆಕಾರ <b>{sh}</b>, ಬಂಧ ಕೋನ {a} ಎಂಬುದಕ್ಕಿಂತ ಕಡಿಮೆ.","sw.ang2":"ಆಕಾರಕ್ಕೆ ಪರಮಾಣುಗಳನ್ನು ಮಾತ್ರ ನೋಡಿ ಹೆಸರಿಡುತ್ತೇವೆ, ಆದ್ದರಿಂದ ಆಕಾರ <b>{sh}</b>, ಬಂಧ ಕೋನಗಳು {a} ಮತ್ತು {b}.","sw.squeeze1":"ಏಕಾಂಗಿ ಜೋಡಿ ಪರಮಾಣುಗಳನ್ನು ಒತ್ತಿ ಹತ್ತಿರ ತರುತ್ತದೆ.","sw.squeezeN":"ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಪರಮಾಣುಗಳನ್ನು ಒತ್ತಿ ಹತ್ತಿರ ತರುತ್ತವೆ.","sw.sqFlat":"ಎರಡು ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಒಂದಕ್ಕೊಂದು ಎದುರಾಗಿ, ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ ಇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಪರಮಾಣುಗಳು ಸಮತಲವಾಗಿಯೇ ಇರುತ್ತವೆ.","sw.polar":"ಆಕಾರ ಒಂದು ಕಡೆ ವಾಲಿದೆ, ಆದ್ದರಿಂದ ಒಂದು ತುದಿ ಸ್ವಲ್ಪ ಋಣ, ಇನ್ನೊಂದು ತುದಿ ಸ್ವಲ್ಪ ಧನ: ಅಣು <b>ಧ್ರುವೀಯ</b>.","sw.nonpolar":"ಆಕಾರ ಸಮವಾಗಿದೆ, ಆದ್ದರಿಂದ ಬಂಧಗಳ ಎಳೆತಗಳು ಒಂದನ್ನೊಂದು ರದ್ದುಗೊಳಿಸುತ್ತವೆ: ಅಣು <b>ಅಧ್ರುವೀಯ</b>.","sw.res":"ಓಝೋನ್‌ನ ಎರಡು O–O ಬಂಧಗಳು ನಿಖರವಾಗಿ ಸಮ: ನಿಜವಾದ ಅಣು ಎರಡು ಚಿತ್ರಗಳ ಮಿಶ್ರಣ (ಅನುರಣನ).","sw.formal":"ಉತ್ತಮ ಚಿತ್ರವನ್ನು ಆರಿಸಲು ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಪ್ರತಿ ಪರಮಾಣುವಿಗೆ ಒಂದು \"ಔಪಚಾರಿಕ ಆವೇಶ\" ನೀಡುತ್ತಾರೆ: ಉತ್ತಮ ಚಿತ್ರದಲ್ಲಿ ಆವೇಶಗಳು 0 ಗೆ ಅತಿ ಹತ್ತಿರವಿರುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬೇರೊಂದು ಅಣುವನ್ನು ಆರಿಸಿ, ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಆಕಾರವನ್ನು ಹೇಗೆ ಬಾಗಿಸುತ್ತವೆ ಎಂದು ನೋಡಿ.",
  "ex.formal":"⚖️ ಔಪಚಾರಿಕ ಆವೇಶ: ಉತ್ತಮ ಲೂಯಿಸ್ ರಚನೆ","t4.formal":"ಔಪಚಾರಿಕ ಆವೇಶ ಒಂದು ಲೆಕ್ಕ: ಪ್ರತಿ ಬಂಧದ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಅದರ ಎರಡು ಪರಮಾಣುಗಳಿಗೆ ಸಮವಾಗಿ ಹಂಚುತ್ತದೆ. ನಿಜವಾದ ಆವೇಶಗಳು ಭಾಗಶಃ ಮಾತ್ರ, ಆದರೆ ಔಪಚಾರಿಕ ಆವೇಶಗಳು ಉತ್ತಮ ಲೂಯಿಸ್ ರಚನೆಯನ್ನು ತೋರಿಸುತ್ತವೆ.","tf.1":"{f} ನಲ್ಲಿ ಕೇಂದ್ರ {c} ಗೆ V = {V} ವೇಲೆನ್ಸಿ ಇಲೆಕ್ಟ್ರಾನ್, L = {L} ಏಕಾಂಗಿ ಜೋಡಿಗಳಲ್ಲಿ, B = {B} ಬಂಧಗಳಲ್ಲಿ: ಔಪಚಾರಿಕ ಆವೇಶ = {V} − {L} − {B} ÷ 2 = {fc}.","tf.alt":"ಇನ್ನೊಂದು ಲೂಯಿಸ್ ರಚನೆ {a} ಕೊಡುತ್ತದೆ. ಅದರ ಔಪಚಾರಿಕ ಆವೇಶಗಳು ಸೊನ್ನೆಯಿಂದ ದೂರ, ಆದ್ದರಿಂದ ಮೊದಲ ರಚನೆಯೇ ಉತ್ತಮ.","tf.res":"ಇನ್ನೊಂದು ರಚನೆಯಲ್ಲಿ ಅದೇ ಔಪಚಾರಿಕ ಆವೇಶಗಳು ಅದಲುಬದಲಾದ ಪರಮಾಣುಗಳ ಮೇಲಿವೆ: ಇವು ಅನುರಣನ ರಚನೆಗಳು, ನಿಜವಾದ ಅಣು ಇವುಗಳ ಸಂಕರ.","tf.one":"{f} ನ ಈ ಲೂಯಿಸ್ ರಚನೆಯಲ್ಲಿ ಪ್ರತಿ ಪರಮಾಣುವಿನ ಔಪಚಾರಿಕ ಆವೇಶ 0, ಆದ್ದರಿಂದ ಒಂದೇ ರಚನೆ ಅದನ್ನು ಚೆನ್ನಾಗಿ ವಿವರಿಸುತ್ತದೆ.","c.reso":"ಅನುರಣನ","c.best":"ಉತ್ತಮ","c.fcrule":"0 ಗೆ ಹತ್ತಿರದ್ದು ಗೆಲ್ಲುತ್ತದೆ; − ಹೆಚ್ಚು ಋಣವಿದ್ಯುತ್ ಪರಮಾಣುವಿನ ಮೇಲೆ","qf1":"ಫಲಕದಲ್ಲಿ: {f} ನ ಉತ್ತಮ ಲೂಯಿಸ್ ರಚನೆಯಲ್ಲಿ ಪ್ರತಿ ಪರಮಾಣುವಿನ ಔಪಚಾರಿಕ ಆವೇಶ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "gb.v1":"ಔಪಚಾರಿಕ ಆವೇಶ = ವೇಲೆನ್ಸಿ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು − ಏಕಾಂಗಿ ಜೋಡಿ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು − ½ ಬಂಧಕ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು. ಸಾಧ್ಯ ಲೂಯಿಸ್ ರಚನೆಗಳಲ್ಲಿ ಉತ್ತಮವಾದುದು ಔಪಚಾರಿಕ ಆವೇಶಗಳು ಸೊನ್ನೆಗೆ ಹತ್ತಿರವಿದ್ದು ಋಣಾವೇಶ ಹೆಚ್ಚು ವಿದ್ಯುದೃಣೀಯ ಪರಮಾಣುವಿನ ಮೇಲಿರುವುದು; ಅನುರಣನ ರಚನೆಗಳು ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಸ್ಥಾನದಲ್ಲಿ ಮಾತ್ರ ಬೇರೆ.",
  "gb.vq":"{m} ನ ಒಂದು ಲೂಯಿಸ್ ರಚನೆಯಲ್ಲಿ ಒಂದು ಪರಮಾಣುವಿಗೆ {V} ವೇಲೆನ್ಸಿ ಇಲೆಕ್ಟ್ರಾನ್, {L} ಏಕಾಂಗಿ ಜೋಡಿ ಇಲೆಕ್ಟ್ರಾನ್, {B} ಬಂಧಕ ಇಲೆಕ್ಟ್ರಾನ್ ಇವೆ. ಅದರ ಔಪಚಾರಿಕ ಆವೇಶ ಎಷ್ಟು?",
  "ex.ozone":"🌍 ಓಝೋನ್ ಪದರ: O₃ ನಲ್ಲಿ ಅನುರಣನ",
  "c.ozone":"ಓಝೋನ್ ಪದರ ನೇರಳಾತೀತ ಕಿರಣ ಹೀರುತ್ತದೆ",
  "c.res":"ಅನುರಣನ ಸಂಕರ",
  "u.kj":"kJ/ಮೋಲ್",
  "t4.ozone":"ಆಕಾಶದಲ್ಲಿ ಎತ್ತರದಲ್ಲಿ ಓಝೋನ್ (O₃) ಸೂರ್ಯನ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಬೆಳಕನ್ನು ಹೀರುತ್ತದೆ. ಅದರ ಎರಡು O–O ಬಂಧಗಳು ನಿಖರವಾಗಿ ಸಮ (128 pm): ಏಕ ಬಂಧವೂ ಅಲ್ಲ, ದ್ವಿಬಂಧವೂ ಅಲ್ಲ, ಏಕೆಂದರೆ O₃ ಅನುರಣನ ಸಂಕರ.",
  "v.len":"ಬಂಧದ ಉದ್ದ",
  "v.be":"ಬಂಧ ಎಂಥಾಲ್ಪಿ",
  "v.bo":"ಬಂಧ ಶ್ರೇಣಿ",
  "v.mu":"ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ μ",
  "t5":"{f} ನ ಬಂಧ ನಿಯತಾಂಕಗಳು: {b} ಬಂಧದ ಉದ್ದ {len} pm, ಬಂಧ ಕೋನ {a}, ಬಂಧ ಎಂಥಾಲ್ಪಿ {be}, ಬಂಧ ಶ್ರೇಣಿ {bo}. ಬಂಧ ಶ್ರೇಣಿ ಹೆಚ್ಚಾದಷ್ಟೂ ಬಂಧ ಚಿಕ್ಕದು ಮತ್ತು ಬಲಿಷ್ಠ (C–O 143 pm, C=O 120 pm, C≡O 113 pm).",
  "t6p":"ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ μ = {m} D: {sh} ಆಕಾರದಿಂದ {f} ನ ಬಂಧ ದ್ವಿಧ್ರುವಗಳು ಕೂಡುತ್ತವೆ.",
  "t6z":"{f} ನ ಬಂಧಗಳು ಧ್ರುವೀಯ, ಆದರೆ ಸಮಮಿತಿಯ {sh} ಆಕಾರದಿಂದ ಬಂಧ ದ್ವಿಧ್ರುವಗಳು ರದ್ದಾಗುತ್ತವೆ: μ = 0 D.",
  "t7":"ಅನುರಣನ (O₃, CO₃²⁻ ಅಥವಾ ಬೆಂಜೀನ್‌ನಲ್ಲಿರುವಂತೆ): ಒಂದೇ ಲೂಯಿಸ್ ರಚನೆ ಸಾಕಾಗದಿದ್ದಾಗ, ನಿಜವಾದ ಅಣು ಹಲವು ರಚನೆಗಳ ಸಂಕರ; ಅದರ ಬಂಧಗಳು ಸಮ ಮತ್ತು ಮಧ್ಯಂತರ, ಅದು ಯಾವುದೇ ಒಂದು ರಚನೆಗಿಂತ ಸ್ಥಿರ.",
  "t7o":"ಅನುರಣನ: O₃ ಅನ್ನು O=O–O ಅಥವಾ O–O=O ಎಂದು ಬರೆಯಬಹುದು (ದ್ವಿಬಂಧ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ). ನಿಜವಾದ ಅಣು ಸಂಕರ: ಎರಡೂ O–O ಬಂಧಗಳು 128 pm, ಬಂಧ ಶ್ರೇಣಿ 1.5, O–O (148 pm) ಮತ್ತು O=O (121 pm) ನಡುವೆ.",
  "q5":"{f} ನ ಅನುರಣನ ರಚನೆಗಳನ್ನು ಬರೆಯಿರಿ. ಸರಾಸರಿ {b} ಬಂಧ ಶ್ರೇಣಿ ಎಷ್ಟು?",
  "s5a":"{n} ಸಮಾನ ಅನುರಣನ ರಚನೆಗಳು: ದ್ವಿಬಂಧ ಸಮ ಸ್ಥಾನಗಳ ನಡುವೆ ಚಲಿಸುತ್ತದೆ",
  "s5b":"ಬಂಧ ಶ್ರೇಣಿ = ಹಂಚಿದ ಬಂಧಗಳು ÷ ಸ್ಥಾನಗಳು = {t} ÷ {k} = {o}",
  "a5":"ಬಂಧ ಶ್ರೇಣಿ = {o}: ಈ ಎಲ್ಲ ಬಂಧಗಳು ಸಮ, ಏಕ ಮತ್ತು ದ್ವಿ ಬಂಧಗಳ ನಡುವೆ",
  "q6":"{b} ಸರಾಸರಿ ಬಂಧ ಎಂಥಾಲ್ಪಿ {e} kJ/ಮೋಲ್. {n} ಮೋಲ್ {f} ನ ಎಲ್ಲ ಬಂಧಗಳನ್ನು ಮುರಿಯಲು ಎಷ್ಟು ಶಕ್ತಿ ಬೇಕು?",
  "name":"ಅಣುಗಳ ಆಕಾರಗಳು (ವೇಲೆನ್ಸಿ ಕವಚ ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ವಿಕರ್ಷಣೆ)",
  "fsub":"ಕೇಂದ್ರ ಪರಮಾಣುವಿನ ಸುತ್ತಲಿನ ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳು ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ಸರಿಯುತ್ತವೆ; ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಹೆಚ್ಚು ತಳ್ಳುತ್ತವೆ",
  "idea":"ಕೇಂದ್ರ ಪರಮಾಣುವಿನ ಸುತ್ತಲಿನ ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳನ್ನು ಎಣಿಸಿ: ಬಂಧಿತ ಪರಮಾಣುಗಳು ಮತ್ತು ಏಕಾಂಗಿ ಜೋಡಿಗಳು. ಅವು ಪರಸ್ಪರ ವಿಕರ್ಷಿಸಿ ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ಹರಡುತ್ತವೆ. ಜೋಡಿಗಳ ಜೋಡಣೆ ಆಕಾರವನ್ನು ನೀಡುತ್ತದೆ, ಆದರೆ ಆಕಾರದ ಹೆಸರು ಪರಮಾಣುಗಳ ಸ್ಥಾನದಿಂದ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಅದನ್ನು ಬಾಗಿಸುತ್ತವೆ ಅಥವಾ ಚಪ್ಪಟೆ ಮಾಡುತ್ತವೆ.",
  "p.m":"ಅಣು",
  "ex.water":"💧 ನೀರು: ಬಾಗಿದ ಅಣು","ex.gas":"🔥 ಅಡುಗೆ ಅನಿಲದಲ್ಲಿ ಮೀಥೇನ್","ex.ammonia":"🧴 ಅಮೋನಿಯದ ತೀಕ್ಷ್ಣ ವಾಸನೆ","ex.co2":"🥤 ತಂಪು ಪಾನೀಯದಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್",
  "sh.lin":"ರೇಖೀಯ","sh.tp":"ತ್ರಿಕೋನೀಯ ಸಮತಲ","sh.bent":"ಬಾಗಿದ (V ಆಕಾರ)","sh.tet":"ಚತುರ್ಮುಖೀಯ","sh.pyr":"ತ್ರಿಕೋನೀಯ ಪಿರಮಿಡ್","sh.tbp":"ತ್ರಿಕೋನೀಯ ದ್ವಿಪಿರಮಿಡ್","sh.oct":"ಅಷ್ಟಮುಖೀಯ","sh.sq":"ಚೌಕ ಸಮತಲ",
  "v.c":"ಕೇಂದ್ರ ಪರಮಾಣು","v.b":"ಬಂಧಿತ ಪರಮಾಣುಗಳು","v.l":"ಏಕಾಂಗಿ ಜೋಡಿಗಳು","v.n":"ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳು","v.eg":"ಜೋಡಿಗಳ ಜೋಡಣೆ","v.sh":"ಆಕಾರ","v.ang":"ಬಂಧ ಕೋನ","v.pol":"ಧ್ರುವೀಯ ಅಣುವೇ?","yes":"ಹೌದು","no":"ಇಲ್ಲ",
  "t1":"{f}: ಕೇಂದ್ರ {c} ಪರಮಾಣುವಿಗೆ {b} ಬಂಧಿತ ಪರಮಾಣುಗಳು ಮತ್ತು {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳಿವೆ, ಆದ್ದರಿಂದ {n} ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳು ದೂರ ಸರಿದು {eg} ಜೋಡಣೆ ಮಾಡುತ್ತವೆ.",
  "t2":"ನಮಗೆ ಪರಮಾಣುಗಳು ಮಾತ್ರ ಕಾಣುತ್ತವೆ, ಆದ್ದರಿಂದ ಆಕಾರ {sh}, ಬಂಧ ಕೋನ {a}.",
  "t2p":"ಆಕಾರ ಅಸಮಮಿತ, ಆದ್ದರಿಂದ ಅಣು ಧ್ರುವೀಯ.",
  "t2n":"ಆಕಾರ ಸಮಮಿತ, ಆದ್ದರಿಂದ ಬಂಧಗಳ ಎಳೆತಗಳು ರದ್ದಾಗಿ ಅಣು ಅಧ್ರುವೀಯ.",
  "t3":"ಕೇಳಿ: CH₄, NH₃, H₂O ಎಲ್ಲದರಲ್ಲೂ 4 ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳಿವೆ. ಹಾಗಿದ್ದರೂ ಕೋನ 109.5° ಯಿಂದ 107°, 104.5° ಗೆ ಏಕೆ ಇಳಿಯುತ್ತದೆ? (ಪ್ರತಿ ಏಕಾಂಗಿ ಜೋಡಿ ಬಂಧ ಜೋಡಿಗಿಂತ ಹೆಚ್ಚು ತಳ್ಳಿ ಬಂಧಗಳನ್ನು ಹತ್ತಿರಕ್ಕೆ ಒತ್ತುತ್ತದೆ.)",
  "t4.water":"ನೀರಿನ ಬಾಗಿದ ಆಕಾರ ಅದನ್ನು ಧ್ರುವೀಯವಾಗಿಸುತ್ತದೆ: O ತುದಿ ಸ್ವಲ್ಪ ಋಣ, H ತುದಿಗಳು ಸ್ವಲ್ಪ ಧನ. ಅದಕ್ಕೇ ನೀರು ಉಪ್ಪು ಮತ್ತು ಸಕ್ಕರೆಯನ್ನು ಚೆನ್ನಾಗಿ ಕರಗಿಸುತ್ತದೆ.",
  "t4.gas":"ನೈಸರ್ಗಿಕ ಅನಿಲದ ಮುಖ್ಯ ಭಾಗವಾದ ಮೀಥೇನ್ ನಾಲ್ಕು 109.5° ಕೋನಗಳಿರುವ ಪರಿಪೂರ್ಣ ಚತುರ್ಮುಖಿ. ನಾಲ್ಕು ಎಳೆತಗಳು ರದ್ದಾಗುವುದರಿಂದ ಅದು ಅಧ್ರುವೀಯ, ನೀರಿನಲ್ಲಿ ಕರಗುವುದಿಲ್ಲ.",
  "t4.ammonia":"ಅಮೋನಿಯದ ಏಕಾಂಗಿ ಜೋಡಿ ಪಿರಮಿಡ್‌ನ ತುದಿಯಲ್ಲಿದೆ. ಅದೇ NH₃ ಅನ್ನು ಧ್ರುವೀಯವಾಗಿಸಿ H⁺ ತೆಗೆದುಕೊಂಡು NH₄⁺ ಆಗಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ; ಅದಕ್ಕೇ ಅಮೋನಿಯ ಪ್ರತ್ಯಾಮ್ಲ. ಅದರ ತೀಕ್ಷ್ಣ ವಾಸನೆ ಒಂದು ಎಚ್ಚರಿಕೆ: ಬಾಟಲಿಯಿಂದ ಎಂದೂ ಮೂಸಬೇಡಿ.",
  "t4.co2":"CO₂ ರೇಖೀಯ: O=C=O, 180° ನಲ್ಲಿ. ಪ್ರತಿ C=O ಬಂಧ ಧ್ರುವೀಯ, ಆದರೆ ಎರಡು ಎಳೆತಗಳು ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿದ್ದು ರದ್ದಾಗುತ್ತವೆ. ಒತ್ತಡದಲ್ಲಿ CO₂ ತಂಪು ಪಾನೀಯದಲ್ಲಿ ಕರಗುತ್ತದೆ; ಬಾಟಲಿ ತೆರೆದಾಗ ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "c.water":"ನೀರು: ಬಾಗಿದ, ಧ್ರುವೀಯ","c.gas":"ಮೀಥೇನ್: ಅಧ್ರುವೀಯ","c.ammonia":"ತೀಕ್ಷ್ಣ ವಾಸನೆ: ಮೂಸಬೇಡಿ","c.co2":"CO₂ ಗುಳ್ಳೆಗಳು","c.lp":"ಏಕಾಂಗಿ ಜೋಡಿ","c.pairs":"{b} ಬಂಧಿತ + {l} ಏಕಾಂಗಿ = {n}",
  "q1":"ಫಲಕದಲ್ಲಿ: {f} ನಲ್ಲಿ ಕೇಂದ್ರ {c} ಪರಮಾಣುವಿಗೆ {b} ಬಂಧಿತ ಪರಮಾಣುಗಳು ಮತ್ತು {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳಿವೆ. ಆಕಾರ ಮತ್ತು ಬಂಧ ಕೋನವನ್ನು ಊಹಿಸಿ.",
  "s1a":"ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳು = {b} + {l} = {n} → {eg} ಜೋಡಣೆ",
  "s1b":"{l} ಏಕಾಂಗಿ ಜೋಡಿಗಳನ್ನು ಹೆಸರಿನಲ್ಲಿ ಎಣಿಸುವುದಿಲ್ಲ → ಆಕಾರ: {sh}",
  "q2":"ಒಂದು ಕೇಂದ್ರ ಪರಮಾಣುವಿಗೆ {b} ಬಂಧಿತ ಪರಮಾಣುಗಳು ಮತ್ತು {l} ಏಕಾಂಗಿ ಜೋಡಿಗಳಿವೆ. ಆಕಾರದ ಹೆಸರು ಮತ್ತು ಬಂಧ ಕೋನ ತಿಳಿಸಿ.",
  "q3":"ಒಂದು ಕೇಂದ್ರ {c} ಪರಮಾಣುವಿಗೆ {v} ವೇಲೆನ್ಸಿ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ, ಅದು {b} ಏಕ ಬಂಧಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಅದರಲ್ಲಿ ಎಷ್ಟು ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಉಳಿಯುತ್ತವೆ, ಆಕಾರ ಏನು?",
  "s3a":"ಏಕಾಂಗಿ ಜೋಡಿಗಳು = ({v} − {b}) ÷ 2 = {l}",
  "a3":"{l} ಏಕಾಂಗಿ ಜೋಡಿಗಳು, {sh}",
  "q4":"{a} ಮತ್ತು {b} ಎರಡರಲ್ಲೂ 4 ಇಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿಗಳಿವೆ. {a} ನ ಬಂಧ ಕೋನ ({x}), {b} ನ ({y}) ಗಿಂತ ಏಕೆ ದೊಡ್ಡದು?",
  "s4a":"ಏಕಾಂಗಿ ಜೋಡಿಗಳು: {a} ನಲ್ಲಿ {la}, {b} ನಲ್ಲಿ {lb}",
  "s4b":"ಏಕಾಂಗಿ ಜೋಡಿ ಬಂಧ ಜೋಡಿಗಿಂತ ಹೆಚ್ಚು ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಂಧಗಳು ಹತ್ತಿರಕ್ಕೆ ಒತ್ತಲ್ಪಡುತ್ತವೆ",
  "a4":"{b} ನಲ್ಲಿ ಏಕಾಂಗಿ ಜೋಡಿಗಳು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದರ ಕೋನ {d}° ಕಡಿಮೆ"
 }
},
kw:{
  en:{law:["formal charge","bond parameters","bond length","vsepr","molecular shape","shape of a molecule","shape of the molecule","shapes of molecules","molecular geometry","bond angle","tetrahedral","trigonal planar","trigonal pyramidal","bipyramidal","octahedral","square planar","electron pair repulsion"],
    mo3:["ozone","o3 ","o₃"],
    ex:{formal:["formal charge", "best lewis structure", "lewis structure"],ozone:["ozone molecule","structure of ozone","resonance in ozone","o3 molecule","resonance structure"],water:["water molecule","h2o"],gas:["methane","ch4","cooking gas"],ammonia:["ammonia","nh3"],co2:["carbon dioxide","co2"]},
    vs:["vsepr","molecular shape","molecular geometry","bond angle","tetrahedral","trigonal","pyramidal","octahedral","square planar"],
    mbecl:["becl2","beryllium chloride"],mco2:["co2","co₂","carbon dioxide"],mbf3:["bf3","boron trifluoride"],mso2:["so2","sulfur dioxide","sulphur dioxide"],mch4:["ch4","methane"],mnh3:["nh3","ammonia"],mh2o:["h2o","water"],mpcl:["pcl5","phosphorus pentachloride"],msf6:["sf6","sulfur hexafluoride","sulphur hexafluoride"],mxef:["xef4","xenon tetrafluoride"]},
  es:{law:["carga formal","parámetros de enlace","longitud de enlace","trepev","forma de la molécula","geometría molecular","ángulo de enlace","tetraédrica","trigonal plana","pirámide trigonal","octaédrica","plana cuadrada"],
    mo3:["ozono"],
    ex:{formal:["carga formal", "estructura de lewis"],ozone:["molécula de ozono","estructura del ozono","estructuras de resonancia"],water:["molécula de agua"],gas:["metano","gas de cocina"],ammonia:["amoníaco","amoniaco"],co2:["dióxido de carbono","refresco","gaseosa"]},
    vs:["trepev","forma de la molécula","geometría molecular","ángulo de enlace","tetraédric","piramidal","octaédric"],
    mbecl:["cloruro de berilio"],mco2:["dióxido de carbono"],mbf3:["trifluoruro de boro"],mso2:["dióxido de azufre"],mch4:["metano"],mnh3:["amoníaco","amoniaco"],mh2o:["agua"],mpcl:["pentacloruro de fósforo"],msf6:["hexafluoruro de azufre"],mxef:["tetrafluoruro de xenón"]},
  hi:{law:["औपचारिक आवेश","आबंध प्राचल","आबंध लंबाई","अणु की आकृति","आण्विक आकृति","अणुओं की आकृति","आबंध कोण","चतुष्फलकीय","त्रिकोणीय समतलीय","पिरामिडी","अष्टफलकीय","इलेक्ट्रॉन युग्म प्रतिकर्षण"],
    mo3:["ओज़ोन","ओजोन"],
    ex:{formal:["औपचारिक आवेश", "लूइस संरचना"],ozone:["ओज़ोन अणु","ओजोन अणु","अनुनादी संरचना"],water:["पानी के अणु","पानी का अणु","जल के अणु","जल का अणु"],gas:["मेथेन","रसोई गैस"],ammonia:["अमोनिया"],co2:["कार्बन डाइऑक्साइड","शीतल पेय","सोडा"]},
    vs:["अणु की आकृति","आण्विक आकृति","आबंध कोण","चतुष्फलकीय","पिरामिडी","अष्टफलकीय","बंकित"],
    mco2:["कार्बन डाइऑक्साइड"],mch4:["मेथेन"],mnh3:["अमोनिया"],mh2o:["पानी","जल"]},
  te:{law:["ఫార్మల్ ఆవేశం","బంధ పరామితులు","బంధ దైర్ఘ్య","అణువు ఆకృతి","అణువుల ఆకృతి","బంధ కోణం","చతుర్ముఖీయ","సమతల త్రిభుజాకార","త్రిభుజాకార పిరమిడ్","అష్టముఖీయ","జంట వికర్షణ"],
    mo3:["ఓజోన్"],
    ex:{formal:["ఫార్మల్ ఆవేశం", "లూయిస్ నిర్మాణం"],ozone:["ఓజోన్ అణు","అనునాద నిర్మాణ"],water:["నీటి అణువు","నీటి అణు"],gas:["మీథేన్","వంట గ్యాస్"],ammonia:["అమ్మోనియా"],co2:["కార్బన్ డయాక్సైడ్","కూల్ డ్రింక్","సోడా"]},
    vs:["అణువు ఆకృతి","అణువుల ఆకృతి","బంధ కోణం","చతుర్ముఖీయ","త్రిభుజాకార పిరమిడ్","అష్టముఖీయ","రేఖీయ అణు"],
    mco2:["కార్బన్ డయాక్సైడ్"],mch4:["మీథేన్"],mnh3:["అమ్మోనియా"],mh2o:["నీటి","నీరు"]},
  ta:{law:["முறைசார் மின்னூட்டம்","பிணைப்புக் காரணி","பிணைப்பு நீளம்","மூலக்கூறு வடிவ","மூலக்கூறின் வடிவ","பிணைப்புக் கோண","நான்முகி","முக்கோணத் தள","பிரமிடு","எண்முகி","இரட்டை விலக்கம்"],
    mo3:["ஓசோன்"],
    ex:{formal:["முறைசார் மின்னூட்டம்", "லூயிஸ் அமைப்பு"],ozone:["ஓசோன் மூலக்கூறு","உடனிசைவு அமைப்பு"],water:["நீர் மூலக்கூ"],gas:["மீத்தேன்","சமையல் எரிவாயு"],ammonia:["அம்மோனியா"],co2:["கார்பன் டை ஆக்சைடு","குளிர்பான","சோடா"]},
    vs:["மூலக்கூறு வடிவ","மூலக்கூறின் வடிவ","பிணைப்புக் கோண","நான்முகி","முக்கோணப் பிரமிடு","எண்முகி"],
    mco2:["கார்பன் டை ஆக்சைடு"],mch4:["மீத்தேன்"],mnh3:["அம்மோனியா"],mh2o:["நீர்"]},
  kn:{law:["ಔಪಚಾರಿಕ ಆವೇಶ","ಬಂಧ ನಿಯತಾಂಕ","ಬಂಧದ ಉದ್ದ","ಅಣುವಿನ ಆಕಾರ","ಅಣುಗಳ ಆಕಾರ","ಬಂಧ ಕೋನ","ಚತುರ್ಮುಖೀಯ","ತ್ರಿಕೋನೀಯ ಸಮತಲ","ಪಿರಮಿಡ್","ಅಷ್ಟಮುಖೀಯ","ಜೋಡಿ ವಿಕರ್ಷಣೆ"],
    mo3:["ಓಝೋನ್"],
    ex:{formal:["ಔಪಚಾರಿಕ ಆವೇಶ", "ಲೂಯಿಸ್ ರಚನೆ"],ozone:["ಓಝೋನ್ ಅಣು","ಅನುರಣನ ರಚನೆ"],water:["ನೀರಿನ ಅಣು"],gas:["ಮೀಥೇನ್","ಅಡುಗೆ ಅನಿಲ"],ammonia:["ಅಮೋನಿಯ"],co2:["ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","ತಂಪು ಪಾನೀಯ","ಸೋಡಾ"]},
    vs:["ಅಣುವಿನ ಆಕಾರ","ಅಣುಗಳ ಆಕಾರ","ಬಂಧ ಕೋನ","ಚತುರ್ಮುಖೀಯ","ತ್ರಿಕೋನೀಯ ಪಿರಮಿಡ್","ಅಷ್ಟಮುಖೀಯ","ರೇಖೀಯ ಅಣು"],
    mco2:["ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"],mch4:["ಮೀಥೇನ್"],mnh3:["ಅಮೋನಿಯ"],mh2o:["ನೀರು","ನೀರಿನ"]}
}
});
})(window.TB);
