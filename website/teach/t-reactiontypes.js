// Types of Chemical Reactions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='reactiontypes', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.r1',{a:gbz('AgNO₃ + NaCl → AgCl↓ + NaNO₃'),b:gbz('Ag⁺ + Cl⁻ → AgCl(s)'),c:'H⁺ + OH⁻ → H₂O'})]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const R=pick([['Ba(NO₃)₂ + Na₂SO₄','Ba²⁺ + SO₄²⁻ → BaSO₄(s)','Na⁺, NO₃⁻'],['HCl + NaOH','H⁺ + OH⁻ → H₂O(l)','Na⁺, Cl⁻'],['AgNO₃ + KCl','Ag⁺ + Cl⁻ → AgCl(s)','K⁺, NO₃⁻'],['Pb(NO₃)₂ + 2 KI','Pb²⁺ + 2 I⁻ → PbI₂(s)','K⁺, NO₃⁻']]).map(gbz);
  return {q:tx('gb.rq',{r:R[0]}),steps:[tx('gb.rs1'),tx('gb.rs2',{s:R[2]})],ans:R[1]}; })()]; }
const J='⁠', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas so they never read as English words
// reactions: id, type, equation, main reactant [formula, molar mass, coefficient], main product [formula, molar mass, coefficient], energy needed
const RX=[
  {id:'lime',ty:'comb',e:'CaO + H₂O → Ca(OH)₂',r:['CaO',56,1],p:['Ca(OH)₂',74,1],en:''},
  {id:'mg',ty:'comb',e:'2Mg + O₂ → 2MgO',r:['Mg',24,2],p:['MgO',40,2],en:''},
  {id:'caco3',ty:'dec',e:'CaCO₃ → CaO + CO₂',r:['CaCO₃',100,1],p:['CaO',56,1],en:'heat'},
  {id:'h2o',ty:'dec',e:'2H₂O → 2H₂ + O₂',r:['H₂O',18,2],p:['H₂',2,2],en:'elec'},
  {id:'agcl',ty:'dec',e:'2AgCl → 2Ag + Cl₂',r:['AgCl',143.5,2],p:['Ag',108,2],en:'light'},
  {id:'fe',ty:'disp',e:'Fe + CuSO₄ → FeSO₄ + Cu',r:['Fe',56,1],p:['Cu',63.5,1],en:''},
  {id:'ba',ty:'dbl',e:'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl',r:['Na₂SO₄',142,1],p:['BaSO₄',233,1],en:''},
  {id:'ch4',ty:'burn',e:'CH₄ + 2O₂ → CO₂ + 2H₂O',r:['CH₄',16,1],p:['CO₂',44,1],en:''},
  {id:'hcl',ty:'neut',e:'HCl + NaOH → NaCl + H₂O',r:['NaOH',40,1],p:['NaCl',58.5,1],en:''}
].map(x=>Object.assign(x,{e:F(x.e),r:[F(x.r[0]),x.r[1],x.r[2]],p:[F(x.p[0]),x.p[1],x.p[2]]}));
const EQ=RX.map(x=>x.e), TY=['comb','dec','disp','dbl','burn','neut'];
const POOL=[['Zn + 2HCl → ZnCl₂ + H₂','disp'],['2KClO₃ → 2KCl + 3O₂','dec'],['H₂ + Cl₂ → 2HCl','comb'],['AgNO₃ + NaCl → AgCl↓ + NaNO₃','dbl'],['Zn + CuSO₄ → ZnSO₄ + Cu','disp'],
  ['NH₃ + HCl → NH₄Cl','comb'],['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O','burn'],['H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O','neut'],['2H₂O₂ → 2H₂O + O₂','dec'],['2Na + 2H₂O → 2NaOH + H₂','disp']];
const BRK=[['CaCO₃','heat','b1'],['FeSO₄','heat','b2'],['H₂O','elec','b3'],['NaCl','elec','b4'],['AgCl','light','b5'],['AgBr','light','b6']];
const MET=[['Zn',1],['Fe',1],['Mg',1],['Pb',1],['Ag',0],['Au',0]];
// particle layouts (before → after) for each type: [colour, label, x0, y0, x1, y1]
const CO={A:'#ffb300',B:'#42a5f5',C:'#66bb6a',D:'#ec407a',c:'#37474f',h:'#eceff1',o:'#e53935'};
const LAY={comb:[['A',-70,0,-14,0],['B',70,0,14,0]],dec:[['A',-14,0,-70,0],['B',14,0,70,0]],
  disp:[['A',-90,0,-40,0],['B',30,0,90,0],['C',58,0,-12,0]],dbl:[['A',-90,0,-90,0],['B',-62,0,72,0],['C',44,0,44,0],['D',72,0,-62,0]],
  burn:[['c',-90,0,-40,-30],['h',-90,-24,30,22],['h',-90,24,72,22],['h',-114,0,30,56],['h',-66,0,72,56],['o',30,-30,-64,-30],['o',56,-30,-16,-30],['o',30,30,51,6],['o',56,30,51,40]],
  neut:[['h',-90,0,40,0],['C',-62,0,-62,0],['D',-90,0,-90,0],['o',46,0,64,0],['h',70,0,88,0]]};
const PAT={comb:'A + B → AB',dec:'AB → A + B',disp:'A + BC → AC + B',dbl:'AB + CD → AD + CB',burn:'fuel + O₂ → CO₂ + H₂O',neut:'acid + base → salt + H₂O'};
const fixDef=d=>{ Object.values(d.i18n).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); })); return d; };
const rxOf=p=>RX[Math.max(0,EQ.indexOf(p.rx))];
TB.topic(fixDef({
id:ID, subj:'chem', ord:78,
hint:["mass"],
route:[{re:'types? of (chemical )?reactions?|combination reaction|decomposition reaction|double displacement|synthesis reaction|thermal decomposition|tipos? de reacci|reacción de (combinación|descomposición)|doble desplazamiento|rancid', kw:'rb', s:20}],
formula:'mass of product = (m ÷ M) × ratio × M′',
params:{ rx:{l:'p.rx',choice:EQ}, m:{l:'p.m',u:'g',min:0.1,max:500,step:0.1,kind:'mass'} },
examples:[
  {id:'whitewash',set:{rx:EQ[0],m:56}},
  {id:'kiln',set:{rx:EQ[2],m:100}},
  {id:'water',set:{rx:EQ[3],m:36}},
  {id:'photo',set:{rx:EQ[4],m:28.7}},
  {id:'nail',set:{rx:EQ[5],m:5.6}},
  {id:'ppt',set:{rx:EQ[6],m:14.2}},
  {id:'stove',set:{rx:EQ[7],m:16}}
],
calc(p){ const R=rxOf(p), n=p.m/R.r[1], np=n*R.p[2]/R.r[2]; return {R,n,np,mp:np*R.p[1]}; },
vals(p,r){ const R=r.R; return [[tx('v.ty'),tx('t.'+R.ty)],[tx('v.pat'),PAT[R.ty].replace('fuel',tx('w.fuel')).replace('acid',tx('w.acid')).replace('base',tx('w.base')).replace('salt',tx('w.salt'))],
  [tx('v.in',{r:R.r[0]}),fmt(p.m)+' g = '+tx('u.mol',{n:fmt(r.n,3)})],[tx('v.out',{p:R.p[0]}),fmt(r.mp)+' g'],[tx('v.en'),tx('en.'+(R.en||'none'))]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), R=r.R, m=fmt(p.m), Rm=R.r[1]*R.r[2], Pm=R.p[1]*R.p[2], out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const a=S('a.'+R.id), b=S('b.'+R.id);
  out.push(S('i.'+R.id,{m}));
  out.push(S('ty.'+R.ty,R.ty==='dec'?{en:tx('en.'+R.en)}:undefined));
  out.push(S('recipe',{Rm:fmt(Rm),Pm:fmt(Pm),a,b,m,mp:fmt(r.mp)}));
  out.push(Pm<Rm?S('less'):S('more'));
  if(['mg','h2o','fe','ba','hcl'].includes(R.id)) out.push(S('demo'));
  else if(R.id==='lime') out.push(S('lime'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const R=r.R;
  return [tx('t1',{m:fmt(p.m),r:R.r[0],x:fmt(r.mp),p:R.p[0],e:R.e}),tx('t2.'+R.ty),tx('t3'),tx('t4.'+R.id),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const R=r.R, fin=t>=999, e=fin?1:clamp(((t%6)-1)/3,0,1), s=e*e*(3-2*e);
  const panel=(x,y,w,h)=>{ c.fillStyle=THEME.panel; rr(c,x,y,w,h,14); c.fill(); };
  const bub=(x,y,n,col,h)=>{ for(let i=0;i<n;i++){ const u=(t*0.6+i/n)%1; c.fillStyle=col; c.beginPath(); c.arc(x+8*Math.sin(t*2+i),y-u*h,3+(i%3),0,7); c.fill(); } };
  const tube=(x,y,col)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x-26,y); c.lineTo(x-26,y+150); c.arc(x,y+150,26,Math.PI,0,true); c.lineTo(x+26,y); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x-28,y-50); c.lineTo(x-28,y+150); c.arc(x,y+150,28,Math.PI,0,true); c.lineTo(x+28,y-50); c.stroke(); };
  // ---- left: where it happens ----
  panel(20,30,440,280); const cx=240, demo=['mg','fe','ba','hcl','agcl','h2o'].includes(R.id);
  if(R.id==='lime'){ c.fillStyle='#eceff1'; c.fillRect(40,60,150,230); c.fillStyle='rgba(255,255,255,0.9)'; c.fillRect(40,60,150*Math.min(1,0.2+s),230);
    c.fillStyle='#78909c'; c.beginPath(); c.moveTo(250,170); c.lineTo(400,170); c.lineTo(385,290); c.lineTo(265,290); c.closePath(); c.fill(); c.fillStyle='#f5f5f5'; c.fillRect(262,180,130,30);
    bub(325,178,8,'rgba(255,255,255,0.8)',90); label(c,tx('c.hot'),325,80,THEME.force,14); }
  else if(R.id==='mg'){ c.strokeStyle='#90a4ae'; c.lineWidth=5; c.beginPath(); c.moveTo(80,280); c.lineTo(230,170); c.stroke();
    const g=c.createRadialGradient(250,155,2,250,155,70+10*Math.sin(t*9)); g.addColorStop(0,'#ffffff'); g.addColorStop(0.4,'rgba(255,255,255,0.8)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(250,155,90,0,7); c.fill();
    c.fillStyle='#fafafa'; for(let i=0;i<Math.round(12*s);i++){ c.beginPath(); c.arc(240+((i*29)%60),270-((i*13)%20),4,0,7); c.fill(); } }
  else if(R.id==='caco3'){ c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(150,290); c.lineTo(180,80); c.lineTo(300,80); c.lineTo(330,290); c.closePath(); c.fill();
    c.fillStyle='#ff7043'; for(let i=0;i<5;i++){ const fl=10+6*Math.sin(t*8+i); c.beginPath(); c.ellipse(190+i*25,270,8,fl,0,0,7); c.fill(); }
    c.fillStyle=lerpC(s); rr(c,195,120,90,90,8); c.fill(); bub(240,80,6,'rgba(200,200,200,0.7)',50); label(c,F('CO₂ ↑'),330,70,THEME.muted,13); }
  else if(R.id==='h2o'){ c.fillStyle='rgba(79,195,247,0.35)'; c.fillRect(90,140,300,150); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(90,140,300,150);
    [[170,2,'H₂'],[310,1,'O₂']].forEach(([x,k,n])=>{ c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x-20,60,40,200); c.fillStyle='rgba(255,255,255,0.75)'; c.fillRect(x-19,61,38,Math.max(2,90*k*s));
      c.fillStyle='#424242'; c.fillRect(x-4,230,8,40); bub(x,258,5,'rgba(255,255,255,0.8)',100); label(c,F(n),x,44,THEME.ink,14); });
    c.fillStyle='#263238'; rr(c,200,292,80,14,4); c.fill(); label(c,'⚡ 6 V',240,300,THEME.gold,12); }
  else if(R.id==='agcl'){ c.fillStyle='#fff59d'; c.beginPath(); c.arc(80,80,30,0,7); c.fill(); for(let i=0;i<8;i++){ const a=i*Math.PI/4+t*0.5; c.strokeStyle='#fff59d'; c.lineWidth=3; c.beginPath(); c.moveTo(80+38*Math.cos(a),80+38*Math.sin(a)); c.lineTo(80+52*Math.cos(a),80+52*Math.sin(a)); c.stroke(); }
    c.fillStyle='#b0bec5'; rr(c,150,170,240,90,10); c.fill(); const g=Math.round(245-150*s); c.fillStyle='rgb('+g+','+g+','+g+')'; rr(c,165,182,210,66,8); c.fill(); }
  else if(R.id==='fe'){ const k=s; tube(cx,110,'rgba('+Math.round(30+60*k)+','+Math.round(136+20*k)+','+Math.round(229-150*k)+',0.75)');
    c.fillStyle='#78909c'; c.fillRect(cx-4,60,8,200); c.fillStyle='#a1887f'; c.fillRect(cx-5,140,10,Math.max(4,120*k)); }
  else if(R.id==='ba'){ tube(cx,110,'rgba(225,245,254,0.6)'); for(let i=0;i<Math.round(40*s);i++){ const y=120+((i*37+t*30)%140)*(1-s)+s*(240+((i*7)%30)); c.fillStyle='#fafafa'; c.beginPath(); c.arc(cx-18+((i*11)%36),Math.min(y,285),3,0,7); c.fill(); }
    label(c,F('BaSO₄↓'),cx+90,250,THEME.ink,14); }
  else if(R.id==='ch4'){ c.fillStyle='#455a64'; rr(c,110,240,260,30,8); c.fill(); for(let i=0;i<7;i++){ const fl=18+8*Math.sin(t*10+i); c.fillStyle='#29b6f6'; c.beginPath(); c.ellipse(150+i*30,232,7,fl,0,0,7); c.fill(); c.fillStyle='#e1f5fe'; c.beginPath(); c.ellipse(150+i*30,236,3,fl*0.4,0,0,7); c.fill(); }
    c.fillStyle='#616161'; rr(c,170,150,140,60,10); c.fill(); bub(240,145,6,'rgba(220,220,220,0.6)',80); }
  else { tube(cx,110,s<0.5?'rgba(236,64,122,0.6)':'rgba(236,236,236,'+(0.6*(s-0.5)*2)+')'); for(let i=0;i<4;i++){ const y=60+((t*60+i*25)%50); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(cx,y,4,0,7); c.fill(); }
    label(c,tx('c.ind'),cx+110,140,THEME.muted,13); }
  if(demo) label(c,tx('c.demo'),240,294,THEME.gold,13); else if(R.id==='ch4') label(c,tx('c.home'),240,294,THEME.muted,13);
  function lerpC(f){ const a=[245,245,245], b=[255,255,255]; return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*f)).join(',')+')'; }
  // ---- right: the particle pattern for this type ----
  panel(480,30,460,280); const px=710, py=150;
  LAY[R.ty].forEach(([k,x0,y0,x1,y1])=>{ const x=px+x0+(x1-x0)*s, y=py+y0+(y1-y0)*s+1.5*Math.sin(t*3+x0); const big=k.length===1&&k===k.toUpperCase();
    c.fillStyle=CO[k]; c.beginPath(); c.arc(x,y,big?16:k==='h'?9:13,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1.5; c.stroke();
    if(big){ c.fillStyle='#10131f'; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(k,x,y+1); } });
  c.fillStyle=THEME.ink; c.font='800 18px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(F(PAT[R.ty].replace('fuel',tx('w.fuel')).replace('acid',tx('w.acid')).replace('base',tx('w.base')).replace('salt',tx('w.salt'))),px,250,430);
  label(c,tx('t.'+R.ty),px,62,THEME.good,17);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx(s<0.5?'c.before':'c.after'),px,285,420);
  // ---- bottom: the equation, the six types and the masses ----
  panel(20,330,920,190);
  c.fillStyle=THEME.ink; c.font='800 24px '+CF; c.textAlign='center'; c.fillText(R.e+(R.en?'   ('+tx('en.'+R.en)+')':''),480,362,880);
  TY.forEach((k,i)=>{ const x=30+i*152, on=k===R.ty; c.fillStyle=on?THEME.good:'rgba(127,127,127,0.22)'; c.globalAlpha=on?0.6+0.4*Math.abs(Math.sin(t*2)):1; rr(c,x,392,144,34,9); c.fill(); c.globalAlpha=1;
    c.fillStyle=on?'#10131f':THEME.muted; c.font='800 13px '+CF; c.fillText(tx('t.'+k),x+72,410,136); });
  const bw=380;
  label(c,tx('c.mass',{m:fmt(p.m),r:R.r[0],x:fmt(r.mp*s),p:R.p[0]}),480,462,THEME.gold,16);
  const mx=Math.max(p.m,r.mp,1e-9), lr=bw*clamp(p.m/mx,0.03,1), lp=bw*s*clamp(r.mp/mx,0.03,1); c.fillStyle=THEME.vel; rr(c,470-lr,488,lr,16,6); c.fill(); c.fillStyle=THEME.good; rr(c,490,488,Math.max(2,lp),16,6); c.fill();
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r){ const R=r.R;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),r:R.r[0],e:R.e,p:R.p[0]}),steps:[tx('s1a',{t:tx('t.'+R.ty),pt:PAT[R.ty].replace('fuel',tx('w.fuel')).replace('acid',tx('w.acid')).replace('base',tx('w.base')).replace('salt',tx('w.salt'))}),
    tx('s1b',{r:R.r[0],m:fmt(p.m),M:R.r[1],n:fmt(r.n,4)}),`${R.p[0]}: ${fmt(r.n,4)} × ${R.p[2]}/${R.r[2]} × ${R.p[1]} = ${fmt(r.mp)} g`],ans:tx('t.'+R.ty)+' · '+fmt(r.mp)+' g '+R.p[0]};
  const [eq,ty]=pick(POOL);
  const q2={q:tx('q2',{e:F(eq)}),steps:[tx('pt.'+ty),tx('s2b',{t:tx('t.'+ty)})],ans:tx('t.'+ty)};
  const [sb,en,why]=pick(BRK);
  const q3={q:tx('q3',{s:F(sb)}),steps:[tx(why),tx('s3b',{e:tx('en.'+en)})],ans:tx('en.'+en)};
  const m4=pick([10,20,25,50,150,200]);
  const q4={q:tx('q4',{m:m4}),steps:[F('CaCO₃ → CaO + CO₂  (100 g → 56 g + 44 g)'),`${m4} × 44 ÷ 100 = ${fmt(m4*0.44)} g`],ans:fmt(m4*0.44)+' g'};
  const [mt,ok]=pick(MET);
  const q5={q:tx('q5',{x:mt}),steps:['K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au',tx(ok?'s5y':'s5n',{x:mt})],ans:tx(ok?'a5y':'a5n')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const m=x.byKind('mass'); if(m[0]) setP('m',m[0].v*m[0].f*1000); },
tests:[
  ["en","quicklime and water for whitewash: 56 g of calcium oxide, combination reaction","whitewash",{"rx":EQ[0],"m":56}],
  ["en","lime kiln: heating 100 g limestone, thermal decomposition","kiln",{"rx":EQ[2],"m":100}],
  ["en","electrolysis of water, 36 g: decomposition reaction","water",{"rx":EQ[3],"m":36}],
  ["en","silver chloride turns grey in sunlight: 28.7 g, types of reactions","photo",{"rx":EQ[4],"m":28.7}],
  ["en","types of reactions: iron nail turns brown in copper sulphate solution, 5.6 g iron","nail",{"rx":EQ[5],"m":5.6}],
  ["en","barium chloride and sodium sulphate make a white precipitate, 14.2 g: double displacement","ppt",{"rx":EQ[6],"m":14.2}],
  ["en","gas stove burning 16 g of methane: types of chemical reactions","stove",{"rx":EQ[7],"m":16}],
  ["es","tipos de reacciones: el clavo se vuelve marrón en sulfato de cobre, 5.6 g","nail",{"rx":EQ[5],"m":5.6}],
  ["es","horno de cal: 100 g de caliza, reacción de descomposición","kiln",{"rx":EQ[2],"m":100}],
  ["hi","चूने के पानी से सफ़ेदी: 56 g बिना बुझा चूना, संयोजन अभिक्रिया","whitewash",{"rx":EQ[0],"m":56}],
  ["hi","अभिक्रियाओं के प्रकार: कॉपर सल्फेट में लोहे की कील भूरी होती है, 5.6 g","nail",{"rx":EQ[5],"m":5.6}],
  ["te","36 g నీటి విద్యుద్విశ్లేషణ: వియోగ చర్య","water",{"rx":EQ[3],"m":36}],
  ["te","తెల్లని అవక్షేపం: 14.2 g సోడియం సల్ఫేట్, బేరియం క్లోరైడ్, ద్వంద్వ స్థానభ్రంశ చర్య","ppt",{"rx":EQ[6],"m":14.2}],
  ["ta","சூரிய ஒளியில் சில்வர் குளோரைடு சாம்பலாகிறது, 28.7 g: சிதைவு வினை","photo",{"rx":EQ[4],"m":28.7}],
  ["ta","எரிவாயு அடுப்பு 16 g மீத்தேன் எரிகிறது: வேதி வினைகளின் வகைகள்","stove",{"rx":EQ[7],"m":16}],
  ["kn","ಸುಣ್ಣದ ಗೂಡು: 100 g ಸುಣ್ಣದ ಕಲ್ಲು ಕಾಯಿಸುವುದು, ವಿಭಜನೆ ಕ್ರಿಯೆ","kiln",{"rx":EQ[2],"m":100}],
  ["kn","ಕ್ರಿಯೆಗಳ ವಿಧಗಳು: ತಾಮ್ರದ ಸಲ್ಫೇಟ್‌ನಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ ಕಂದು ಆಗುತ್ತದೆ, 5.6 g","nail",{"rx":EQ[5],"m":5.6}]
],
i18n:{
 en:{
  "sw.a.lime":"quicklime","sw.b.lime":"slaked lime","sw.a.mg":"magnesium","sw.b.mg":"magnesium oxide","sw.a.caco3":"limestone","sw.b.caco3":"quicklime","sw.a.h2o":"water","sw.b.h2o":"hydrogen gas","sw.a.agcl":"silver chloride","sw.b.agcl":"silver","sw.a.fe":"iron","sw.b.fe":"copper","sw.a.ba":"sodium sulphate","sw.b.ba":"barium sulphate","sw.a.ch4":"methane gas","sw.b.ch4":"carbon dioxide","sw.a.hcl":"sodium hydroxide (a base)","sw.b.hcl":"salt (sodium chloride)","sw.i.lime":"Workers pour water on {m} g (grams) of quicklime to make whitewash for walls.","sw.i.mg":"The teacher burns {m} g (grams) of magnesium ribbon in air.","sw.i.caco3":"A lime kiln heats {m} g (grams) of limestone until it is red hot.","sw.i.h2o":"The teacher passes electricity through {m} g (grams) of water.","sw.i.agcl":"{m} g (grams) of white silver chloride is left in sunlight.","sw.i.fe":"An iron nail ({m} g of iron, g = grams) sits in blue copper sulphate solution.","sw.i.ba":"The teacher mixes two clear liquids; one holds {m} g (grams) of sodium sulphate.","sw.i.ch4":"A gas stove burns {m} g (grams) of methane gas.","sw.i.hcl":"The teacher adds acid to {m} g (grams) of sodium hydroxide, a base.","sw.ty.comb":"<b>Combination</b>: two things join into one new thing, like two Lego bricks clicking together.","sw.ty.dec":"<b>Decomposition</b>: one thing breaks into simpler things. It needs energy to happen, here {en}.","sw.ty.disp":"<b>Displacement</b>: a more reactive metal pushes a less reactive one out of its compound, like a stronger player taking a seat. Iron pushes out copper.","sw.ty.dbl":"<b>Double displacement</b>: two compounds swap partners, like two dancing couples swapping. One new product does not dissolve, so it appears as a white solid.","sw.ty.burn":"<b>Combustion</b>: a fuel burns with oxygen from the air and gives out heat and light.","sw.ty.neut":"<b>Neutralisation</b>: an acid and a base cancel each other out, giving a salt and water.","sw.recipe":"The recipe: {Rm} g of {a} always makes {Pm} g of {b}. So {m} g makes {m} × {Pm} ÷ {Rm} = <b>{mp} g</b> of {b}.","sw.less":"That is less than we started with, because the rest of the atoms go into the other product. Atoms are never lost, only rearranged.","sw.more":"That is more than we started with, because it also took in atoms from the other substance. Atoms are never made from nothing.","sw.demo":"This is a <b>teacher demo</b>, done with goggles and safety gear.","sw.lime":"It hisses and gets very hot, so workers wear gloves and goggles.","sw.try":"Try it: pick another reaction from the list and compare the before and after pictures.",
  "gb.r1":"Net ionic equations: write strong electrolytes as separate ions, then cancel the spectator ions that appear unchanged on both sides. {a} becomes {b}; every strong acid + strong base becomes {c}.",
  "gb.rq":"Write the net ionic equation for {r} in water.",
  "gb.rs1":"Split soluble ionic compounds and strong acids/bases into ions; keep solids, water and gases whole",
  "gb.rs2":"Cancel the spectator ions: {s}",
  "s1b":"moles of {r}: n = {m} ÷ {M} = {n} mol","u.mol":"{n} mol",
  "name":"Types of Chemical Reactions","short":"combination · decomposition · displacement",
  "fsub":"combination, decomposition, displacement, double displacement, combustion, neutralisation",
  "idea":"Chemical reactions can be sorted by what happens to the substances: they join (combination), break up (decomposition), swap one partner (displacement), swap both partners (double displacement), burn in oxygen (combustion) or an acid meets a base (neutralisation).",
  "p.rx":"reaction","p.m":"mass of the first reactant",
  "ex.whitewash":"🏠 Quicklime + water for whitewash","ex.kiln":"🏭 Lime kiln: heating limestone","ex.water":"⚡ Splitting water with electricity","ex.photo":"📷 Silver chloride darkens in light","ex.nail":"🔩 Iron nail in copper sulphate","ex.ppt":"🧪 A white precipitate forms","ex.stove":"🔥 Gas burning on a stove",
  "t.comb":"combination","t.dec":"decomposition","t.disp":"displacement","t.dbl":"double displacement","t.burn":"combustion","t.neut":"neutralisation",
  "w.fuel":"fuel","w.acid":"acid","w.base":"base","w.salt":"salt",
  "en.heat":"heat","en.elec":"electricity","en.light":"light","en.none":"none needed to keep it going",
  "v.ty":"type","v.pat":"pattern","v.in":"{r} used","v.out":"{p} formed","v.en":"energy to break it up",
  "t1":"{m} g of {r} gives {x} g of {p}: {e}",
  "t2.comb":"Combination: two or more substances join to make one product (A + B → AB). Quicklime and water give slaked lime and a lot of heat.",
  "t2.dec":"Decomposition: one substance breaks into two or more simpler ones (AB → A + B). It needs energy: heat (thermal), electricity (electrolysis) or light (photolysis).",
  "t2.disp":"Displacement: a more reactive element pushes a less reactive one out of its compound (A + BC → AC + B). Iron is more reactive than copper, so it takes copper's place.",
  "t2.dbl":"Double displacement: two compounds swap partners (AB + CD → AD + CB). When one product does not dissolve it falls out as a solid: a precipitate.",
  "t2.burn":"Combustion: a fuel burns in oxygen and gives out heat and light. Fuels made of carbon and hydrogen give carbon dioxide and water.",
  "t2.neut":"Neutralisation: an acid and a base react to give a salt and water. The H⁺ of the acid and the OH⁻ of the base join to make H₂O.",
  "t3":"Ask: how can you tell the type from the equation alone? (Count the substances: two into one is combination, one into two is decomposition; an element swapping into a compound is displacement; two compounds swapping is double displacement.)",
  "t4.lime":"Whitewash: workers add water to quicklime (CaO) in a drum. It hisses and gets very hot, so they wear gloves and goggles. The slaked lime on the wall slowly takes in CO₂ from air and becomes shiny CaCO₃.",
  "t4.mg":"Teacher demo only: a magnesium ribbon held in tongs burns with a dazzling white light (do not stare at it) and leaves white magnesium oxide powder.",
  "t4.caco3":"In a lime kiln, limestone (CaCO₃) is heated to about 900 °C and breaks into quicklime (CaO) and carbon dioxide. Cement works use the same reaction.",
  "t4.h2o":"Teacher demo: passing current through slightly acidic water gives hydrogen at one electrode and oxygen at the other, twice as much hydrogen by volume. The ratio 2 : 1 matches H₂O.",
  "t4.agcl":"White silver chloride turns grey in sunlight as it breaks into silver and chlorine. Old black-and-white photography used this; it is kept in dark bottles in the lab.",
  "t4.fe":"Teacher demo: an iron nail in blue copper sulphate solution turns brown (copper coats it) and the blue colour fades to pale green (iron sulphate) in about 20 minutes.",
  "t4.ba":"Teacher demo with gloves (barium salts are poisonous): sodium sulphate and barium chloride solutions are both clear, but mixed they give white barium sulphate, which does not dissolve.",
  "t4.ch4":"At home you see combustion every day on a gas stove. A blue flame means complete burning; a yellow, sooty flame means too little air and some carbon monoxide.",
  "t4.hcl":"Teacher demo: dilute hydrochloric acid is added drop by drop to sodium hydroxide with phenolphthalein. The pink colour disappears when the base is used up.",
  "t5":"Energy: reactions that give out heat are exothermic (quicklime + water, burning, respiration). Reactions that take in energy are endothermic (breaking up limestone, electrolysis of water).",
  "t6":"Oxidation is gain of oxygen (or loss of hydrogen); reduction is loss of oxygen (or gain of hydrogen). In CuO + H₂ → Cu + H₂O, copper oxide is reduced and hydrogen is oxidised: a redox reaction.",
  "t7":"Oxidation in daily life: corrosion (iron rusts, silver turns black, copper turns green) and rancidity (fats and oils go stale and smell bad). Chips packets are filled with nitrogen, and food is kept airtight or in the fridge to slow rancidity.",
  "t8":"A chemical equation must be balanced: the same number of each kind of atom on both sides, because atoms are not made or destroyed and mass is conserved.",
  "c.hot":"very hot!","c.demo":"🥽 teacher demo · safety gear","c.home":"seen at home","c.ind":"indicator","c.before":"before","c.after":"after: new partners",
  "c.mass":"{m} g {r} → {x} g {p}",
  "q1":"On the board: {m} g of {r} reacts: {e}. What type of reaction is it, and what mass of {p} forms?",
  "s1a":"Type: {t} ({pt})",
  "q2":"What type of reaction is this? {e}",
  "pt.comb":"Two substances join into one product: A + B → AB.","pt.dec":"One substance breaks into simpler ones: AB → A + B.","pt.disp":"An element takes the place of another in a compound: A + BC → AC + B.",
  "pt.dbl":"Two compounds swap partners: AB + CD → AD + CB.","pt.burn":"A fuel burns in oxygen to give carbon dioxide and water.","pt.neut":"An acid and a base give a salt and water.",
  "s2b":"So it is a {t} reaction.",
  "q3":"What kind of energy breaks up {s}: heat, electricity or light?",
  "b1":"Limestone is heated in a kiln to make quicklime.","b2":"Green ferrous sulphate crystals, heated, give a brown solid and gases with a burning-sulphur smell.","b3":"Current through water gives hydrogen and oxygen.",
  "b4":"Molten salt is split by current to make sodium metal and chlorine.","b5":"Silver chloride turns grey in sunlight.","b6":"Silver bromide in photo film darkens in light.",
  "s3b":"So the energy is: {e}",
  "q4":"Limestone (CaCO₃) is heated in a lab. What mass of carbon dioxide is given off from {m} g?",
  "q5":"Will a strip of {x} displace copper from copper sulphate solution?",
  "s5y":"{x} is above copper in the reactivity series, so it is more reactive.","s5n":"{x} is below copper in the reactivity series, so it is less reactive.",
  "a5y":"Yes: copper is pushed out","a5n":"No reaction"
 },
 es:{
  "sw.a.lime":"cal viva","sw.b.lime":"cal apagada","sw.a.mg":"magnesio","sw.b.mg":"óxido de magnesio","sw.a.caco3":"caliza","sw.b.caco3":"cal viva","sw.a.h2o":"agua","sw.b.h2o":"gas hidrógeno","sw.a.agcl":"cloruro de plata","sw.b.agcl":"plata","sw.a.fe":"hierro","sw.b.fe":"cobre","sw.a.ba":"sulfato de sodio","sw.b.ba":"sulfato de bario","sw.a.ch4":"gas metano","sw.b.ch4":"dióxido de carbono","sw.a.hcl":"hidróxido de sodio (una base)","sw.b.hcl":"sal (cloruro de sodio)","sw.i.lime":"Unos obreros echan agua sobre {m} g (gramos) de cal viva para hacer cal para pintar paredes.","sw.i.mg":"El docente quema {m} g (gramos) de cinta de magnesio en el aire.","sw.i.caco3":"Un horno de cal calienta {m} g (gramos) de caliza hasta ponerla al rojo vivo.","sw.i.h2o":"El docente hace pasar electricidad por {m} g (gramos) de agua.","sw.i.agcl":"Se dejan {m} g (gramos) de cloruro de plata blanco al sol.","sw.i.fe":"Un clavo de hierro ({m} g de hierro, g = gramos) está en una disolución azul de sulfato de cobre.","sw.i.ba":"El docente mezcla dos líquidos transparentes; uno tiene {m} g (gramos) de sulfato de sodio.","sw.i.ch4":"Una cocina de gas quema {m} g (gramos) de gas metano.","sw.i.hcl":"El docente añade ácido a {m} g (gramos) de hidróxido de sodio, una base.","sw.ty.comb":"<b>Combinación</b>: dos cosas se unen en una cosa nueva, como dos piezas de Lego que encajan.","sw.ty.dec":"<b>Descomposición</b>: una cosa se rompe en cosas más simples. Necesita energía para ocurrir, aquí {en}.","sw.ty.disp":"<b>Desplazamiento</b>: un metal más reactivo expulsa a uno menos reactivo de su compuesto, como un jugador más fuerte que se queda con el asiento. El hierro expulsa al cobre.","sw.ty.dbl":"<b>Doble desplazamiento</b>: dos compuestos se intercambian la pareja, como dos parejas de baile que se cambian. Un producto nuevo no se disuelve, así que aparece como un sólido blanco.","sw.ty.burn":"<b>Combustión</b>: un combustible arde con el oxígeno del aire y desprende calor y luz.","sw.ty.neut":"<b>Neutralización</b>: un ácido y una base se anulan entre sí y dan una sal y agua.","sw.recipe":"La receta: {Rm} g de {a} siempre dan {Pm} g de {b}. Así que {m} g dan {m} × {Pm} ÷ {Rm} = <b>{mp} g</b> de {b}.","sw.less":"Es menos de lo que teníamos al principio, porque el resto de los átomos va al otro producto. Los átomos nunca se pierden, solo se reordenan.","sw.more":"Es más de lo que teníamos al principio, porque también tomó átomos de la otra sustancia. Los átomos nunca salen de la nada.","sw.demo":"Es una <b>demostración del docente</b>, hecha con gafas y equipo de seguridad.","sw.lime":"Sisea y se calienta mucho, por eso los obreros usan guantes y gafas.","sw.try":"Pruébalo: elige otra reacción de la lista y compara los dibujos de antes y después.",
  "gb.r1":"Ecuaciones iónicas netas: escribe los electrolitos fuertes como iones separados y cancela los iones espectadores, que aparecen iguales en ambos lados. {a} queda {b}; todo ácido fuerte + base fuerte queda {c}.",
  "gb.rq":"Escribe la ecuación iónica neta de {r} en agua.",
  "gb.rs1":"Separa en iones los compuestos iónicos solubles y los ácidos/bases fuertes; deja enteros sólidos, agua y gases",
  "gb.rs2":"Cancela los iones espectadores: {s}",
  "s1b":"moles de {r}: n = {m} ÷ {M} = {n} mol","u.mol":"{n} moles",
  "name":"Tipos de reacciones químicas","short":"combinación · descomposición · desplazamiento",
  "fsub":"combinación, descomposición, desplazamiento, doble desplazamiento, combustión, neutralización",
  "idea":"Las reacciones químicas se clasifican por lo que les pasa a las sustancias: se unen (combinación), se rompen (descomposición), cambian una pareja (desplazamiento), cambian las dos parejas (doble desplazamiento), arden en oxígeno (combustión) o un ácido se encuentra con una base (neutralización).",
  "p.rx":"reacción","p.m":"masa del primer reactivo",
  "ex.whitewash":"🏠 Cal viva + agua para encalar","ex.kiln":"🏭 Horno de cal: calentar caliza","ex.water":"⚡ Separar el agua con electricidad","ex.photo":"📷 El cloruro de plata se oscurece con la luz","ex.nail":"🔩 Clavo de hierro en sulfato de cobre","ex.ppt":"🧪 Se forma un precipitado blanco","ex.stove":"🔥 Gas que arde en la estufa",
  "t.comb":"combinación","t.dec":"descomposición","t.disp":"desplazamiento","t.dbl":"doble desplazamiento","t.burn":"combustión","t.neut":"neutralización",
  "w.fuel":"combustible","w.acid":"ácido","w.base":"base","w.salt":"sal",
  "en.heat":"calor","en.elec":"electricidad","en.light":"luz","en.none":"no hace falta para que siga",
  "v.ty":"tipo","v.pat":"patrón","v.in":"{r} usado","v.out":"{p} formado","v.en":"energía para romperlo",
  "t1":"{m} g de {r} dan {x} g de {p}: {e}",
  "t2.comb":"Combinación: dos o más sustancias se unen en un solo producto (A + B → AB). La cal viva y el agua dan cal apagada y mucho calor.",
  "t2.dec":"Descomposición: una sustancia se rompe en dos o más más simples (AB → A + B). Necesita energía: calor (térmica), electricidad (electrólisis) o luz (fotólisis).",
  "t2.disp":"Desplazamiento: un elemento más reactivo saca de su compuesto a otro menos reactivo (A + BC → AC + B). El hierro es más reactivo que el cobre y ocupa su lugar.",
  "t2.dbl":"Doble desplazamiento: dos compuestos intercambian parejas (AB + CD → AD + CB). Si un producto no se disuelve, aparece como sólido: un precipitado.",
  "t2.burn":"Combustión: un combustible arde en oxígeno y desprende calor y luz. Los combustibles de carbono e hidrógeno dan dióxido de carbono y agua.",
  "t2.neut":"Neutralización: un ácido y una base reaccionan y dan una sal y agua. El H⁺ del ácido y el OH⁻ de la base se unen y forman H₂O.",
  "t3":"Pregunta: ¿cómo se sabe el tipo solo con la ecuación? (Cuenta las sustancias: dos en una es combinación, una en dos es descomposición; un elemento que entra en un compuesto es desplazamiento; dos compuestos que se intercambian, doble desplazamiento.)",
  "t4.lime":"Encalado: los trabajadores echan agua a la cal viva (CaO) en un bidón. Silba y se calienta mucho, así que usan guantes y gafas. La cal apagada de la pared toma poco a poco CO₂ del aire y se vuelve CaCO₃ brillante.",
  "t4.mg":"Solo como demostración del profesor: una cinta de magnesio sujeta con pinzas arde con una luz blanca deslumbrante (no la mires fijamente) y deja polvo blanco de óxido de magnesio.",
  "t4.caco3":"En un horno de cal la caliza (CaCO₃) se calienta a unos 900 °C y se rompe en cal viva (CaO) y dióxido de carbono. Las cementeras usan la misma reacción.",
  "t4.h2o":"Demostración del profesor: al pasar corriente por agua un poco ácida sale hidrógeno en un electrodo y oxígeno en el otro, el doble de hidrógeno en volumen. La proporción 2 : 1 coincide con H₂O.",
  "t4.agcl":"El cloruro de plata blanco se vuelve gris con la luz del sol al romperse en plata y cloro. La fotografía en blanco y negro antigua lo usaba; en el laboratorio se guarda en frascos oscuros.",
  "t4.fe":"Demostración del profesor: un clavo de hierro en disolución azul de sulfato de cobre se vuelve marrón (lo cubre el cobre) y el azul se aclara a verde pálido (sulfato de hierro) en unos 20 minutos.",
  "t4.ba":"Demostración del profesor con guantes (las sales de bario son venenosas): las disoluciones de sulfato de sodio y cloruro de bario son transparentes, pero al mezclarlas dan sulfato de bario blanco, que no se disuelve.",
  "t4.ch4":"En casa ves la combustión cada día en la estufa de gas. Una llama azul indica combustión completa; una llama amarilla y con hollín indica poco aire y algo de monóxido de carbono.",
  "t4.hcl":"Demostración del profesor: se añade ácido clorhídrico diluido gota a gota a hidróxido de sodio con fenolftaleína. El color rosa desaparece cuando se acaba la base.",
  "t5":"Energía: las reacciones que desprenden calor son exotérmicas (cal viva + agua, combustión, respiración). Las que absorben energía son endotérmicas (descomponer la caliza, electrólisis del agua).",
  "t6":"La oxidación es ganar oxígeno (o perder hidrógeno); la reducción es perder oxígeno (o ganar hidrógeno). En CuO + H₂ → Cu + H₂O, el óxido de cobre se reduce y el hidrógeno se oxida: una reacción redox.",
  "t7":"Oxidación en la vida diaria: corrosión (el hierro se oxida, la plata se ennegrece, el cobre se pone verde) y enranciamiento (grasas y aceites se ponen rancios y huelen mal). Las bolsas de papas fritas se llenan con nitrógeno, y la comida se guarda bien cerrada o en la nevera.",
  "t8":"Una ecuación química debe estar balanceada: el mismo número de átomos de cada tipo a los dos lados, porque los átomos no se crean ni se destruyen y la masa se conserva.",
  "c.hot":"¡muy caliente!","c.demo":"🥽 demostración del profesor · equipo de seguridad","c.home":"se ve en casa","c.ind":"indicador","c.before":"antes","c.after":"después: parejas nuevas",
  "c.mass":"{m} g {r} → {x} g {p}",
  "q1":"En la pizarra: reaccionan {m} g de {r}: {e}. ¿Qué tipo de reacción es y qué masa de {p} se forma?",
  "s1a":"Tipo: {t} ({pt})",
  "q2":"¿Qué tipo de reacción es esta? {e}",
  "pt.comb":"Dos sustancias se unen en un solo producto: A + B → AB.","pt.dec":"Una sustancia se rompe en otras más simples: AB → A + B.","pt.disp":"Un elemento ocupa el lugar de otro en un compuesto: A + BC → AC + B.",
  "pt.dbl":"Dos compuestos intercambian parejas: AB + CD → AD + CB.","pt.burn":"Un combustible arde en oxígeno y da dióxido de carbono y agua.","pt.neut":"Un ácido y una base dan una sal y agua.",
  "s2b":"Entonces es una reacción de {t}.",
  "q3":"¿Qué energía rompe el {s}: calor, electricidad o luz?",
  "b1":"La caliza se calienta en un horno para obtener cal viva.","b2":"Los cristales verdes de sulfato ferroso, al calentarlos, dan un sólido marrón y gases con olor a azufre quemado.","b3":"La corriente que pasa por el agua da hidrógeno y oxígeno.",
  "b4":"La sal fundida se separa con corriente en sodio metálico y cloro.","b5":"El cloruro de plata se vuelve gris con la luz del sol.","b6":"El bromuro de plata de las películas fotográficas se oscurece con la luz.",
  "s3b":"Entonces la energía es: {e}",
  "q4":"En el laboratorio se calienta caliza (CaCO₃). ¿Qué masa de dióxido de carbono se desprende de {m} g?",
  "q5":"¿Una tira de {x} desplaza al cobre de una disolución de sulfato de cobre?",
  "s5y":"El {x} está por encima del cobre en la serie de reactividad: es más reactivo.","s5n":"El {x} está por debajo del cobre en la serie de reactividad: es menos reactivo.",
  "a5y":"Sí: el cobre sale del compuesto","a5n":"No hay reacción"
 },
 hi:{
  "sw.a.lime":"बिना बुझा चूना","sw.b.lime":"बुझा चूना","sw.a.mg":"मैग्नीशियम","sw.b.mg":"मैग्नीशियम ऑक्साइड","sw.a.caco3":"चूना पत्थर","sw.b.caco3":"बिना बुझा चूना","sw.a.h2o":"पानी","sw.b.h2o":"हाइड्रोजन गैस","sw.a.agcl":"सिल्वर क्लोराइड","sw.b.agcl":"चाँदी","sw.a.fe":"लोहा","sw.b.fe":"ताँबा","sw.a.ba":"सोडियम सल्फेट","sw.b.ba":"बेरियम सल्फेट","sw.a.ch4":"मीथेन गैस","sw.b.ch4":"कार्बन डाइऑक्साइड","sw.a.hcl":"सोडियम हाइड्रॉक्साइड (एक क्षारक)","sw.b.hcl":"नमक (सोडियम क्लोराइड)","sw.i.lime":"मज़दूर दीवारों की सफ़ेदी बनाने के लिए {m} g (ग्राम) बिना बुझे चूने पर पानी डालते हैं।","sw.i.mg":"शिक्षक {m} g (ग्राम) मैग्नीशियम का फ़ीता हवा में जलाते हैं।","sw.i.caco3":"चूने का भट्ठा {m} g (ग्राम) चूना पत्थर को लाल गरम होने तक गरम करता है।","sw.i.h2o":"शिक्षक {m} g (ग्राम) पानी में से बिजली गुज़ारते हैं।","sw.i.agcl":"{m} g (ग्राम) सफ़ेद सिल्वर क्लोराइड धूप में रखा जाता है।","sw.i.fe":"लोहे की एक कील ({m} g लोहा, g = ग्राम) नीले कॉपर सल्फेट विलयन में रखी है।","sw.i.ba":"शिक्षक दो साफ़ द्रव मिलाते हैं; एक में {m} g (ग्राम) सोडियम सल्फेट है।","sw.i.ch4":"गैस का चूल्हा {m} g (ग्राम) मीथेन गैस जलाता है।","sw.i.hcl":"शिक्षक {m} g (ग्राम) सोडियम हाइड्रॉक्साइड, एक क्षारक, में अम्ल मिलाते हैं।","sw.ty.comb":"<b>संयोजन</b>: दो चीज़ें मिलकर एक नई चीज़ बनती हैं, जैसे लेगो की दो ईंटें आपस में जुड़ जाती हैं।","sw.ty.dec":"<b>वियोजन</b>: एक चीज़ टूटकर सरल चीज़ों में बँटती है। इसके लिए ऊर्जा चाहिए, यहाँ {en}।","sw.ty.disp":"<b>विस्थापन</b>: अधिक अभिक्रियाशील धातु कम अभिक्रियाशील धातु को उसके यौगिक से बाहर धकेल देती है, जैसे ताक़तवर खिलाड़ी कुर्सी ले लेता है। लोहा ताँबे को बाहर धकेलता है।","sw.ty.dbl":"<b>द्वि-विस्थापन</b>: दो यौगिक अपने साथी बदल लेते हैं, जैसे नाचते हुए दो जोड़े साथी बदलते हैं। एक नया उत्पाद घुलता नहीं, इसलिए सफ़ेद ठोस के रूप में दिखता है।","sw.ty.burn":"<b>दहन</b>: ईंधन हवा की ऑक्सीजन के साथ जलता है और ऊष्मा व प्रकाश देता है।","sw.ty.neut":"<b>उदासीनीकरण</b>: अम्ल और क्षारक एक-दूसरे का असर ख़त्म कर देते हैं, और लवण व पानी बनते हैं।","sw.recipe":"नुस्खा: {Rm} g {a} से हमेशा {Pm} g {b} बनता है। इसलिए {m} g से {m} × {Pm} ÷ {Rm} = <b>{mp} g</b> {b} बनता है।","sw.less":"यह शुरुआत से कम है, क्योंकि बाक़ी परमाणु दूसरे उत्पाद में चले जाते हैं। परमाणु कभी खोते नहीं, बस नए ढंग से जुड़ते हैं।","sw.more":"यह शुरुआत से ज़्यादा है, क्योंकि इसने दूसरे पदार्थ से भी परमाणु लिए। परमाणु कभी शून्य से नहीं बनते।","sw.demo":"यह <b>शिक्षक प्रदर्शन</b> है, चश्मे और सुरक्षा साधनों के साथ।","sw.lime":"यह सनसनाता है और बहुत गरम हो जाता है, इसलिए मज़दूर दस्ताने और चश्मा पहनते हैं।","sw.try":"करके देखिए: सूची से कोई दूसरी अभिक्रिया चुनिए और पहले व बाद के चित्रों की तुलना कीजिए।",
  "gb.r1":"नेट आयनिक समीकरण: प्रबल विद्युत-अपघट्यों को अलग आयनों के रूप में लिखिए, फिर दोनों ओर बिना बदले आने वाले दर्शक आयन हटा दीजिए। {a} बन जाता है {b}; हर प्रबल अम्ल + प्रबल क्षारक बन जाता है {c}।",
  "gb.rq":"पानी में {r} का नेट आयनिक समीकरण लिखिए।",
  "gb.rs1":"घुलनशील आयनिक यौगिकों और प्रबल अम्ल/क्षारकों को आयनों में तोड़िए; ठोस, पानी और गैसें पूरी रखिए",
  "gb.rs2":"दर्शक आयन हटाइए: {s}",
  "s1b":"{r} के मोल: n = {m} ÷ {M} = {n} मोल","u.mol":"{n} मोल",
  "name":"रासायनिक अभिक्रियाओं के प्रकार","short":"संयोजन · वियोजन · विस्थापन",
  "fsub":"संयोजन, वियोजन, विस्थापन, द्वि-विस्थापन, दहन, उदासीनीकरण",
  "idea":"रासायनिक अभिक्रियाओं को इस आधार पर बाँटते हैं कि पदार्थों के साथ क्या होता है: वे जुड़ते हैं (संयोजन), टूटते हैं (वियोजन), एक साथी बदलते हैं (विस्थापन), दोनों साथी बदलते हैं (द्वि-विस्थापन), ऑक्सीजन में जलते हैं (दहन), या अम्ल क्षारक से मिलता है (उदासीनीकरण)।",
  "p.rx":"अभिक्रिया","p.m":"पहले अभिकारक का द्रव्यमान",
  "ex.whitewash":"🏠 सफ़ेदी के लिए बिना बुझा चूना + पानी","ex.kiln":"🏭 चूने का भट्ठा: चूना पत्थर गरम करना","ex.water":"⚡ विद्युत से पानी का विघटन","ex.photo":"📷 प्रकाश में सिल्वर क्लोराइड का काला पड़ना","ex.nail":"🔩 कॉपर सल्फेट में लोहे की कील","ex.ppt":"🧪 सफ़ेद अवक्षेप बनना","ex.stove":"🔥 चूल्हे पर गैस का जलना",
  "t.comb":"संयोजन","t.dec":"वियोजन","t.disp":"विस्थापन","t.dbl":"द्वि-विस्थापन","t.burn":"दहन","t.neut":"उदासीनीकरण",
  "w.fuel":"ईंधन","w.acid":"अम्ल","w.base":"क्षारक","w.salt":"लवण",
  "en.heat":"ऊष्मा","en.elec":"विद्युत","en.light":"प्रकाश","en.none":"चलते रहने के लिए आवश्यक नहीं",
  "v.ty":"प्रकार","v.pat":"स्वरूप","v.in":"प्रयुक्त {r}","v.out":"बना {p}","v.en":"तोड़ने के लिए ऊर्जा",
  "t1":"{m} g {r} से {x} g {p} बनता है: {e}",
  "t2.comb":"संयोजन: दो या अधिक पदार्थ मिलकर एक उत्पाद बनाते हैं (A + B → AB)। बिना बुझा चूना और पानी बुझा चूना और बहुत ऊष्मा देते हैं।",
  "t2.dec":"वियोजन: एक पदार्थ दो या अधिक सरल पदार्थों में टूटता है (AB → A + B)। इसके लिए ऊर्जा चाहिए: ऊष्मा (ऊष्मीय), विद्युत (विद्युत अपघटन) या प्रकाश (प्रकाशीय)।",
  "t2.disp":"विस्थापन: अधिक अभिक्रियाशील तत्व कम अभिक्रियाशील तत्व को उसके यौगिक से हटा देता है (A + BC → AC + B)। लोहा ताँबे से अधिक अभिक्रियाशील है, इसलिए उसकी जगह लेता है।",
  "t2.dbl":"द्वि-विस्थापन: दो यौगिक साथी बदलते हैं (AB + CD → AD + CB)। जब एक उत्पाद नहीं घुलता तो वह ठोस बनकर नीचे बैठता है: अवक्षेप।",
  "t2.burn":"दहन: ईंधन ऑक्सीजन में जलकर ऊष्मा और प्रकाश देता है। कार्बन और हाइड्रोजन से बने ईंधन कार्बन डाइऑक्साइड और पानी देते हैं।",
  "t2.neut":"उदासीनीकरण: अम्ल और क्षारक अभिक्रिया करके लवण और पानी देते हैं। अम्ल का H⁺ और क्षारक का OH⁻ मिलकर H₂O बनाते हैं।",
  "t3":"पूछिए: केवल समीकरण देखकर प्रकार कैसे पहचानें? (पदार्थ गिनिए: दो से एक संयोजन, एक से दो वियोजन; तत्व का यौगिक में घुसना विस्थापन; दो यौगिकों की अदला-बदली द्वि-विस्थापन।)",
  "t4.lime":"सफ़ेदी: मज़दूर ड्रम में बिना बुझे चूने (CaO) पर पानी डालते हैं। वह सनसनाता है और बहुत गरम होता है, इसलिए वे दस्ताने और चश्मा पहनते हैं। दीवार पर बुझा चूना हवा की CO₂ धीरे-धीरे लेकर चमकदार CaCO₃ बनता है।",
  "t4.mg":"केवल शिक्षक प्रदर्शन: चिमटे से पकड़ा मैग्नीशियम का फीता चकाचौंध करने वाले सफ़ेद प्रकाश से जलता है (उसे घूरें नहीं) और मैग्नीशियम ऑक्साइड का सफ़ेद चूर्ण छोड़ता है।",
  "t4.caco3":"चूने के भट्ठे में चूना पत्थर (CaCO₃) लगभग 900 °C तक गरम होकर बिना बुझे चूने (CaO) और कार्बन डाइऑक्साइड में टूटता है। सीमेंट कारखाने भी यही अभिक्रिया करते हैं।",
  "t4.h2o":"शिक्षक प्रदर्शन: हल्के अम्लीय पानी में धारा प्रवाहित करने पर एक इलेक्ट्रोड पर हाइड्रोजन और दूसरे पर ऑक्सीजन मिलती है, आयतन में हाइड्रोजन दोगुनी। अनुपात 2 : 1 H₂O से मेल खाता है।",
  "t4.agcl":"सफ़ेद सिल्वर क्लोराइड धूप में सिल्वर और क्लोरीन में टूटकर धूसर हो जाता है। पुरानी श्वेत-श्याम फ़ोटोग्राफ़ी में इसका उपयोग होता था; प्रयोगशाला में इसे गहरे रंग की बोतलों में रखते हैं।",
  "t4.fe":"शिक्षक प्रदर्शन: नीले कॉपर सल्फेट विलयन में लोहे की कील लगभग 20 मिनट में भूरी हो जाती है (ताँबे की परत) और नीला रंग हल्का हरा (आयरन सल्फेट) हो जाता है।",
  "t4.ba":"दस्तानों के साथ शिक्षक प्रदर्शन (बेरियम लवण विषैले हैं): सोडियम सल्फेट और बेरियम क्लोराइड के विलयन दोनों पारदर्शी हैं, पर मिलाने पर सफ़ेद बेरियम सल्फेट बनता है, जो नहीं घुलता।",
  "t4.ch4":"घर में गैस चूल्हे पर रोज़ दहन दिखता है। नीली लौ पूर्ण दहन है; पीली, कालिख वाली लौ का अर्थ है हवा कम और कुछ कार्बन मोनोऑक्साइड।",
  "t4.hcl":"शिक्षक प्रदर्शन: फ़ीनॉल्फ़्थेलिन वाले सोडियम हाइड्रॉक्साइड में तनु हाइड्रोक्लोरिक अम्ल बूँद-बूँद डाला जाता है। क्षारक खत्म होते ही गुलाबी रंग गायब हो जाता है।",
  "t5":"ऊर्जा: ऊष्मा देने वाली अभिक्रियाएँ ऊष्माक्षेपी हैं (बिना बुझा चूना + पानी, दहन, श्वसन)। ऊर्जा लेने वाली अभिक्रियाएँ ऊष्माशोषी हैं (चूना पत्थर का टूटना, पानी का विद्युत अपघटन)।",
  "t6":"ऑक्सीकरण ऑक्सीजन का जुड़ना (या हाइड्रोजन का हटना) है; अपचयन ऑक्सीजन का हटना (या हाइड्रोजन का जुड़ना) है। CuO + H₂ → Cu + H₂O में कॉपर ऑक्साइड अपचयित और हाइड्रोजन ऑक्सीकृत होती है: रेडॉक्स अभिक्रिया।",
  "t7":"दैनिक जीवन में ऑक्सीकरण: संक्षारण (लोहे पर जंग, चाँदी काली, ताँबा हरा) और विकृतगंधिता (वसा और तेल बासी होकर बदबू देते हैं)। चिप्स के पैकेट नाइट्रोजन से भरे जाते हैं, और भोजन वायुरुद्ध या फ़्रिज में रखा जाता है।",
  "t8":"रासायनिक समीकरण संतुलित होना चाहिए: दोनों ओर हर प्रकार के परमाणु बराबर, क्योंकि परमाणु न बनते हैं न नष्ट होते हैं और द्रव्यमान संरक्षित रहता है।",
  "c.hot":"बहुत गरम!","c.demo":"🥽 शिक्षक प्रदर्शन · सुरक्षा उपकरण","c.home":"घर में दिखता है","c.ind":"सूचक","c.before":"पहले","c.after":"बाद में: नए साथी",
  "c.mass":"{m} g {r} → {x} g {p}",
  "q1":"बोर्ड पर: {m} g {r} अभिक्रिया करता है: {e}। यह किस प्रकार की अभिक्रिया है, और कितना {p} बनता है?",
  "s1a":"प्रकार: {t} ({pt})",
  "q2":"यह किस प्रकार की अभिक्रिया है? {e}",
  "pt.comb":"दो पदार्थ मिलकर एक उत्पाद बनाते हैं: A + B → AB।","pt.dec":"एक पदार्थ सरल पदार्थों में टूटता है: AB → A + B।","pt.disp":"एक तत्व यौगिक में दूसरे की जगह लेता है: A + BC → AC + B।",
  "pt.dbl":"दो यौगिक साथी बदलते हैं: AB + CD → AD + CB।","pt.burn":"ईंधन ऑक्सीजन में जलकर कार्बन डाइऑक्साइड और पानी देता है।","pt.neut":"अम्ल और क्षारक लवण और पानी देते हैं।",
  "s2b":"इसलिए यह {t} अभिक्रिया है।",
  "q3":"{s} को कौन सी ऊर्जा तोड़ती है: ऊष्मा, विद्युत या प्रकाश?",
  "b1":"चूना पत्थर को भट्ठे में गरम करके बिना बुझा चूना बनाते हैं।","b2":"हरे फेरस सल्फेट क्रिस्टल गरम करने पर भूरा ठोस और जलते गंधक की गंध वाली गैसें देते हैं।","b3":"पानी में धारा से हाइड्रोजन और ऑक्सीजन मिलती है।",
  "b4":"पिघले नमक को धारा से सोडियम धातु और क्लोरीन में तोड़ते हैं।","b5":"सिल्वर क्लोराइड धूप में धूसर हो जाता है।","b6":"फ़ोटो फ़िल्म का सिल्वर ब्रोमाइड प्रकाश में काला पड़ता है।",
  "s3b":"इसलिए ऊर्जा है: {e}",
  "q4":"प्रयोगशाला में चूना पत्थर (CaCO₃) गरम किया जाता है। {m} g से कितनी कार्बन डाइऑक्साइड निकलेगी?",
  "q5":"क्या {x} की पट्टी कॉपर सल्फेट विलयन से ताँबे को विस्थापित करेगी?",
  "s5y":"अभिक्रियाशीलता श्रेणी में {x} ताँबे से ऊपर है, इसलिए अधिक अभिक्रियाशील है।","s5n":"अभिक्रियाशीलता श्रेणी में {x} ताँबे से नीचे है, इसलिए कम अभिक्रियाशील है।",
  "a5y":"हाँ: ताँबा बाहर निकलता है","a5n":"कोई अभिक्रिया नहीं"
 },
 te:{
  "sw.a.lime":"పొడి సున్నం","sw.b.lime":"తడి సున్నం","sw.a.mg":"మెగ్నీషియం","sw.b.mg":"మెగ్నీషియం ఆక్సైడ్","sw.a.caco3":"సున్నపురాయి","sw.b.caco3":"పొడి సున్నం","sw.a.h2o":"నీరు","sw.b.h2o":"హైడ్రోజన్ వాయువు","sw.a.agcl":"సిల్వర్ క్లోరైడ్","sw.b.agcl":"వెండి","sw.a.fe":"ఇనుము","sw.b.fe":"రాగి","sw.a.ba":"సోడియం సల్ఫేట్","sw.b.ba":"బేరియం సల్ఫేట్","sw.a.ch4":"మీథేన్ వాయువు","sw.b.ch4":"కార్బన్ డయాక్సైడ్","sw.a.hcl":"సోడియం హైడ్రాక్సైడ్ (ఒక క్షారం)","sw.b.hcl":"ఉప్పు (సోడియం క్లోరైడ్)","sw.i.lime":"గోడలకు సున్నం వేయడానికి కూలీలు {m} g (గ్రాములు) పొడి సున్నంపై నీరు పోస్తారు.","sw.i.mg":"ఉపాధ్యాయులు {m} g (గ్రాములు) మెగ్నీషియం రిబ్బన్‌ను గాలిలో మండిస్తారు.","sw.i.caco3":"సున్నపు బట్టీ {m} g (గ్రాములు) సున్నపురాయిని ఎర్రగా కాలే వరకు వేడి చేస్తుంది.","sw.i.h2o":"ఉపాధ్యాయులు {m} g (గ్రాములు) నీటి గుండా విద్యుత్తును పంపుతారు.","sw.i.agcl":"{m} g (గ్రాములు) తెల్లని సిల్వర్ క్లోరైడ్‌ను ఎండలో ఉంచుతారు.","sw.i.fe":"ఒక ఇనుప మేకు ({m} g ఇనుము, g = గ్రాములు) నీలి కాపర్ సల్ఫేట్ ద్రావణంలో ఉంది.","sw.i.ba":"ఉపాధ్యాయులు రెండు పారదర్శక ద్రవాలను కలుపుతారు; ఒకదానిలో {m} g (గ్రాములు) సోడియం సల్ఫేట్ ఉంది.","sw.i.ch4":"గ్యాస్ పొయ్యి {m} g (గ్రాములు) మీథేన్ వాయువును మండిస్తుంది.","sw.i.hcl":"ఉపాధ్యాయులు {m} g (గ్రాములు) సోడియం హైడ్రాక్సైడ్ అనే క్షారానికి ఆమ్లం కలుపుతారు.","sw.ty.comb":"<b>సంయోగం</b>: రెండు వస్తువులు కలిసి ఒక కొత్త వస్తువు అవుతాయి, రెండు లెగో ఇటుకలు అతుక్కున్నట్లు.","sw.ty.dec":"<b>వియోగం</b>: ఒక వస్తువు సరళమైన వస్తువులుగా విడిపోతుంది. జరగడానికి శక్తి కావాలి, ఇక్కడ {en}.","sw.ty.disp":"<b>స్థానభ్రంశం</b>: ఎక్కువ చర్యాశీలత ఉన్న లోహం తక్కువ చర్యాశీలత ఉన్న లోహాన్ని దాని సమ్మేళనం నుంచి బయటకు నెడుతుంది, బలమైన ఆటగాడు కుర్చీని ఆక్రమించినట్లు. ఇనుము రాగిని బయటకు నెడుతుంది.","sw.ty.dbl":"<b>ద్వంద్వ స్థానభ్రంశం</b>: రెండు సమ్మేళనాలు భాగస్వాములను మార్చుకుంటాయి, నాట్యం చేసే రెండు జంటలు జతలు మార్చుకున్నట్లు. ఒక కొత్త ఉత్పన్నం కరగదు, కాబట్టి తెల్లని ఘనంగా కనిపిస్తుంది.","sw.ty.burn":"<b>దహనం</b>: ఇంధనం గాలిలోని ఆక్సిజన్‌తో మండి వేడిని, కాంతిని ఇస్తుంది.","sw.ty.neut":"<b>తటస్థీకరణం</b>: ఆమ్లం, క్షారం ఒకదాని ప్రభావాన్ని మరొకటి రద్దు చేసి లవణం, నీరు ఇస్తాయి.","sw.recipe":"లెక్క: {Rm} g {a} నుంచి ఎప్పుడూ {Pm} g {b} వస్తుంది. కాబట్టి {m} g నుంచి {m} × {Pm} ÷ {Rm} = <b>{mp} g</b> {b} వస్తుంది.","sw.less":"ఇది మొదట ఉన్నదానికంటే తక్కువ, ఎందుకంటే మిగిలిన పరమాణువులు మరో ఉత్పన్నంలోకి వెళ్తాయి. పరమాణువులు ఎప్పుడూ పోవు, కేవలం తిరిగి అమరుతాయి.","sw.more":"ఇది మొదట ఉన్నదానికంటే ఎక్కువ, ఎందుకంటే అది మరో పదార్థం నుంచి కూడా పరమాణువులను తీసుకుంది. పరమాణువులు ఎప్పుడూ శూన్యం నుంచి పుట్టవు.","sw.demo":"ఇది కళ్లద్దాలు, రక్షణ సామగ్రితో చేసే <b>ఉపాధ్యాయ ప్రదర్శన</b>.","sw.lime":"అది బుస కొడుతూ చాలా వేడెక్కుతుంది, కాబట్టి కూలీలు చేతి తొడుగులు, కళ్లద్దాలు వేసుకుంటారు.","sw.try":"ప్రయత్నించండి: జాబితా నుంచి మరో చర్యను ఎంచుకుని ముందు, తర్వాత బొమ్మలను పోల్చండి.",
  "gb.r1":"నికర అయానిక సమీకరణాలు: బలమైన విద్యుద్విశ్లేష్యాలను విడి అయాన్లుగా రాసి, రెండు వైపులా మారకుండా ఉండే ప్రేక్షక అయాన్లను తొలగించండి. {a} అవుతుంది {b}; ప్రతి బలమైన ఆమ్లం + బలమైన క్షారం అవుతుంది {c}.",
  "gb.rq":"నీటిలో {r} కు నికర అయానిక సమీకరణం రాయండి.",
  "gb.rs1":"కరిగే అయానిక సమ్మేళనాలు, బలమైన ఆమ్ల/క్షారాలను అయాన్లుగా విడదీయండి; ఘనాలు, నీరు, వాయువులను అలాగే ఉంచండి",
  "gb.rs2":"ప్రేక్షక అయాన్లను తొలగించండి: {s}",
  "s1b":"{r} మోల్‌లు: n = {m} ÷ {M} = {n} మోల్","u.mol":"{n} మోల్",
  "name":"రసాయన చర్యల రకాలు","short":"సంయోగం · వియోగం · స్థానభ్రంశం",
  "fsub":"సంయోగం, వియోగం, స్థానభ్రంశం, ద్వంద్వ స్థానభ్రంశం, దహనం, తటస్థీకరణం",
  "idea":"పదార్థాలకు ఏమి జరుగుతుందో దాన్ని బట్టి రసాయన చర్యలను వర్గీకరిస్తాం: అవి కలుస్తాయి (సంయోగం), విడిపోతాయి (వియోగం), ఒక భాగస్వామిని మార్చుకుంటాయి (స్థానభ్రంశం), రెండు భాగస్వాములను మార్చుకుంటాయి (ద్వంద్వ స్థానభ్రంశం), ఆక్సిజన్‌లో మండుతాయి (దహనం), లేదా ఆమ్లం క్షారంతో కలుస్తుంది (తటస్థీకరణం).",
  "p.rx":"చర్య","p.m":"మొదటి క్రియాజనకం ద్రవ్యరాశి",
  "ex.whitewash":"🏠 సున్నం వేయడానికి పొడి సున్నం + నీరు","ex.kiln":"🏭 సున్నపు బట్టీ: సున్నపురాయి వేడి చేయడం","ex.water":"⚡ విద్యుత్తుతో నీటిని విడగొట్టడం","ex.photo":"📷 కాంతిలో సిల్వర్ క్లోరైడ్ నల్లబడడం","ex.nail":"🔩 కాపర్ సల్ఫేట్‌లో ఇనుప మేకు","ex.ppt":"🧪 తెల్లని అవక్షేపం ఏర్పడడం","ex.stove":"🔥 పొయ్యిపై గ్యాస్ మండడం",
  "t.comb":"సంయోగం","t.dec":"వియోగం","t.disp":"స్థానభ్రంశం","t.dbl":"ద్వంద్వ స్థానభ్రంశం","t.burn":"దహనం","t.neut":"తటస్థీకరణం",
  "w.fuel":"ఇంధనం","w.acid":"ఆమ్లం","w.base":"క్షారం","w.salt":"లవణం",
  "en.heat":"ఉష్ణం","en.elec":"విద్యుత్","en.light":"కాంతి","en.none":"కొనసాగడానికి అవసరం లేదు",
  "v.ty":"రకం","v.pat":"నమూనా","v.in":"వాడిన {r}","v.out":"ఏర్పడిన {p}","v.en":"విడగొట్టడానికి శక్తి",
  "t1":"{m} g {r} నుండి {x} g {p} వస్తుంది: {e}",
  "t2.comb":"సంయోగం: రెండు లేదా ఎక్కువ పదార్థాలు కలిసి ఒకే ఉత్పన్నం ఏర్పరుస్తాయి (A + B → AB). పొడి సున్నం, నీరు కలిసి తడి సున్నం, చాలా ఉష్ణం ఇస్తాయి.",
  "t2.dec":"వియోగం: ఒక పదార్థం రెండు లేదా ఎక్కువ సరళ పదార్థాలుగా విడిపోతుంది (AB → A + B). దీనికి శక్తి కావాలి: ఉష్ణం (ఉష్ణ వియోగం), విద్యుత్ (విద్యుద్విశ్లేషణ), లేదా కాంతి (కాంతి వియోగం).",
  "t2.disp":"స్థానభ్రంశం: ఎక్కువ చర్యాశీలత ఉన్న మూలకం తక్కువ చర్యాశీలత ఉన్నదాన్ని దాని సమ్మేళనం నుండి తొలగిస్తుంది (A + BC → AC + B). ఇనుము రాగి కంటే చర్యాశీలమైనది, కాబట్టి దాని స్థానం తీసుకుంటుంది.",
  "t2.dbl":"ద్వంద్వ స్థానభ్రంశం: రెండు సమ్మేళనాలు భాగస్వాములను మార్చుకుంటాయి (AB + CD → AD + CB). ఒక ఉత్పన్నం కరగకపోతే అది ఘనంగా అడుగుకు చేరుతుంది: అవక్షేపం.",
  "t2.burn":"దహనం: ఇంధనం ఆక్సిజన్‌లో మండి ఉష్ణం, కాంతి ఇస్తుంది. కార్బన్, హైడ్రోజన్‌లతో ఉన్న ఇంధనాలు కార్బన్ డయాక్సైడ్, నీరు ఇస్తాయి.",
  "t2.neut":"తటస్థీకరణం: ఆమ్లం, క్షారం చర్య జరిపి లవణం, నీరు ఇస్తాయి. ఆమ్లంలోని H⁺, క్షారంలోని OH⁻ కలిసి H₂O ఏర్పడుతుంది.",
  "t3":"అడగండి: సమీకరణం చూసే రకాన్ని ఎలా గుర్తిస్తాం? (పదార్థాలు లెక్కించండి: రెండు ఒకటైతే సంయోగం, ఒకటి రెండైతే వియోగం; మూలకం సమ్మేళనంలోకి వెళ్తే స్థానభ్రంశం; రెండు సమ్మేళనాలు మార్చుకుంటే ద్వంద్వ స్థానభ్రంశం.)",
  "t4.lime":"సున్నం వేయడం: కార్మికులు డ్రమ్ములో పొడి సున్నం (CaO) పై నీరు పోస్తారు. అది బుసలు కొట్టి చాలా వేడెక్కుతుంది, కాబట్టి చేతి తొడుగులు, కళ్లద్దాలు వాడతారు. గోడపై తడి సున్నం గాలిలోని CO₂ ను నెమ్మదిగా తీసుకుని మెరిసే CaCO₃ అవుతుంది.",
  "t4.mg":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే: పట్టకారుతో పట్టుకున్న మెగ్నీషియం రిబ్బను కళ్లు మిరుమిట్లు గొలిపే తెల్లని కాంతితో మండుతుంది (తేరిపార చూడవద్దు), తెల్లని మెగ్నీషియం ఆక్సైడ్ పొడి మిగులుతుంది.",
  "t4.caco3":"సున్నపు బట్టీలో సున్నపురాయి (CaCO₃) ను సుమారు 900 °C కు వేడి చేస్తే పొడి సున్నం (CaO), కార్బన్ డయాక్సైడ్‌గా విడిపోతుంది. సిమెంటు కర్మాగారాలు ఇదే చర్య వాడతాయి.",
  "t4.h2o":"ఉపాధ్యాయ ప్రదర్శన: కొద్దిగా ఆమ్లీకరించిన నీటిలో విద్యుత్ ప్రవహింపజేస్తే ఒక ఎలక్ట్రోడ్ వద్ద హైడ్రోజన్, మరొక దాని వద్ద ఆక్సిజన్ వస్తాయి, ఘనపరిమాణంలో హైడ్రోజన్ రెట్టింపు. 2 : 1 నిష్పత్తి H₂O కు సరిపోతుంది.",
  "t4.agcl":"తెల్లని సిల్వర్ క్లోరైడ్ ఎండలో సిల్వర్, క్లోరిన్‌గా విడిపోయి బూడిద రంగుకు మారుతుంది. పాత నలుపు-తెలుపు ఫోటోగ్రఫీలో దీన్ని వాడేవారు; ప్రయోగశాలలో దీన్ని ముదురు రంగు సీసాల్లో ఉంచుతారు.",
  "t4.fe":"ఉపాధ్యాయ ప్రదర్శన: నీలి కాపర్ సల్ఫేట్ ద్రావణంలో ఇనుప మేకు సుమారు 20 నిమిషాల్లో గోధుమ రంగుకు మారుతుంది (రాగి పొర), నీలి రంగు లేత ఆకుపచ్చ (ఐరన్ సల్ఫేట్) అవుతుంది.",
  "t4.ba":"చేతి తొడుగులతో ఉపాధ్యాయ ప్రదర్శన (బేరియం లవణాలు విషపూరితం): సోడియం సల్ఫేట్, బేరియం క్లోరైడ్ ద్రావణాలు రెండూ పారదర్శకం, కానీ కలిపితే కరగని తెల్లని బేరియం సల్ఫేట్ ఏర్పడుతుంది.",
  "t4.ch4":"ఇంట్లో గ్యాస్ పొయ్యిపై ప్రతిరోజూ దహనం చూస్తాం. నీలి మంట సంపూర్ణ దహనం; పసుపు, మసితో మంట అంటే గాలి తక్కువ, కొంత కార్బన్ మోనాక్సైడ్.",
  "t4.hcl":"ఉపాధ్యాయ ప్రదర్శన: ఫినాఫ్తలీన్ కలిపిన సోడియం హైడ్రాక్సైడ్‌కు విలీన హైడ్రోక్లోరిక్ ఆమ్లాన్ని చుక్క చుక్కగా కలుపుతారు. క్షారం అయిపోగానే గులాబీ రంగు పోతుంది.",
  "t5":"శక్తి: ఉష్ణం విడుదల చేసే చర్యలు ఉష్ణమోచక చర్యలు (పొడి సున్నం + నీరు, దహనం, శ్వాసక్రియ). శక్తిని గ్రహించే చర్యలు ఉష్ణగ్రాహక చర్యలు (సున్నపురాయి విడిపోవడం, నీటి విద్యుద్విశ్లేషణ).",
  "t6":"ఆక్సీకరణం అంటే ఆక్సిజన్ చేరడం (లేదా హైడ్రోజన్ కోల్పోవడం); క్షయకరణం అంటే ఆక్సిజన్ కోల్పోవడం (లేదా హైడ్రోజన్ చేరడం). CuO + H₂ → Cu + H₂O లో కాపర్ ఆక్సైడ్ క్షయకరణం, హైడ్రోజన్ ఆక్సీకరణం చెందుతాయి: రిడాక్స్ చర్య.",
  "t7":"నిత్య జీవితంలో ఆక్సీకరణం: క్షయం (ఇనుముకు తుప్పు, వెండి నల్లబడడం, రాగి పచ్చబడడం), ముక్కిపోవడం (కొవ్వులు, నూనెలు పాతబడి దుర్వాసన). చిప్స్ ప్యాకెట్లను నైట్రోజన్‌తో నింపుతారు, ఆహారాన్ని గాలి చొరని డబ్బాల్లో లేదా ఫ్రిజ్‌లో ఉంచుతారు.",
  "t8":"రసాయన సమీకరణం తుల్యం కావాలి: రెండు వైపులా ప్రతి రకం పరమాణువుల సంఖ్య సమానం, ఎందుకంటే పరమాణువులు సృష్టించబడవు, నశించవు, ద్రవ్యరాశి నిత్యత్వం పాటిస్తుంది.",
  "c.hot":"చాలా వేడి!","c.demo":"🥽 ఉపాధ్యాయ ప్రదర్శన · రక్షణ సామగ్రి","c.home":"ఇంట్లో కనిపిస్తుంది","c.ind":"సూచిక","c.before":"ముందు","c.after":"తర్వాత: కొత్త భాగస్వాములు",
  "c.mass":"{m} g {r} → {x} g {p}",
  "q1":"బోర్డుపై: {m} g {r} చర్య జరుపుతుంది: {e}. ఇది ఏ రకం చర్య, ఎంత {p} ఏర్పడుతుంది?",
  "s1a":"రకం: {t} ({pt})",
  "q2":"ఇది ఏ రకం చర్య? {e}",
  "pt.comb":"రెండు పదార్థాలు కలిసి ఒక ఉత్పన్నం: A + B → AB.","pt.dec":"ఒక పదార్థం సరళ పదార్థాలుగా విడిపోతుంది: AB → A + B.","pt.disp":"ఒక మూలకం సమ్మేళనంలో మరొకదాని స్థానం తీసుకుంటుంది: A + BC → AC + B.",
  "pt.dbl":"రెండు సమ్మేళనాలు భాగస్వాములను మార్చుకుంటాయి: AB + CD → AD + CB.","pt.burn":"ఇంధనం ఆక్సిజన్‌లో మండి కార్బన్ డయాక్సైడ్, నీరు ఇస్తుంది.","pt.neut":"ఆమ్లం, క్షారం లవణం, నీరు ఇస్తాయి.",
  "s2b":"కాబట్టి ఇది {t} చర్య.",
  "q3":"{s} ను ఏ శక్తి విడగొడుతుంది: ఉష్ణం, విద్యుత్ లేదా కాంతి?",
  "b1":"సున్నపురాయిని బట్టీలో వేడి చేసి పొడి సున్నం చేస్తారు.","b2":"ఆకుపచ్చ ఫెర్రస్ సల్ఫేట్ స్ఫటికాలను వేడి చేస్తే గోధుమ ఘనం, మండే గంధకం వాసన గల వాయువులు వస్తాయి.","b3":"నీటిలో విద్యుత్ ప్రవాహం హైడ్రోజన్, ఆక్సిజన్ ఇస్తుంది.",
  "b4":"కరిగిన ఉప్పును విద్యుత్తుతో సోడియం లోహం, క్లోరిన్‌గా విడగొడతారు.","b5":"సిల్వర్ క్లోరైడ్ ఎండలో బూడిద రంగుకు మారుతుంది.","b6":"ఫోటో ఫిల్మ్‌లోని సిల్వర్ బ్రోమైడ్ కాంతిలో నల్లబడుతుంది.",
  "s3b":"కాబట్టి శక్తి: {e}",
  "q4":"ప్రయోగశాలలో సున్నపురాయి (CaCO₃) ని వేడి చేశారు. {m} g నుండి ఎంత కార్బన్ డయాక్సైడ్ విడుదలవుతుంది?",
  "q5":"{x} పట్టీ కాపర్ సల్ఫేట్ ద్రావణం నుండి రాగిని స్థానభ్రంశం చేస్తుందా?",
  "s5y":"చర్యాశీలత శ్రేణిలో {x} రాగి కంటే పైన ఉంది, కాబట్టి ఎక్కువ చర్యాశీలమైనది.","s5n":"చర్యాశీలత శ్రేణిలో {x} రాగి కంటే కింద ఉంది, కాబట్టి తక్కువ చర్యాశీలమైనది.",
  "a5y":"అవును: రాగి బయటకు వస్తుంది","a5n":"చర్య జరగదు"
 },
 ta:{
  "sw.a.lime":"சுட்ட சுண்ணாம்பு","sw.b.lime":"நீற்றுச் சுண்ணாம்பு","sw.a.mg":"மெக்னீசியம்","sw.b.mg":"மெக்னீசியம் ஆக்சைடு","sw.a.caco3":"சுண்ணாம்புக்கல்","sw.b.caco3":"சுட்ட சுண்ணாம்பு","sw.a.h2o":"நீர்","sw.b.h2o":"ஹைட்ரஜன் வாயு","sw.a.agcl":"சில்வர் குளோரைடு","sw.b.agcl":"வெள்ளி","sw.a.fe":"இரும்பு","sw.b.fe":"தாமிரம்","sw.a.ba":"சோடியம் சல்பேட்","sw.b.ba":"பேரியம் சல்பேட்","sw.a.ch4":"மீத்தேன் வாயு","sw.b.ch4":"கார்பன் டைஆக்சைடு","sw.a.hcl":"சோடியம் ஹைட்ராக்சைடு (ஒரு காரம்)","sw.b.hcl":"உப்பு (சோடியம் குளோரைடு)","sw.i.lime":"சுவர்களுக்கு வெள்ளையடிக்க, தொழிலாளர்கள் {m} g (கிராம்) சுட்ட சுண்ணாம்பின் மீது நீர் ஊற்றுகிறார்கள்.","sw.i.mg":"ஆசிரியர் {m} g (கிராம்) மெக்னீசியம் நாடாவைக் காற்றில் எரிக்கிறார்.","sw.i.caco3":"சுண்ணாம்புச் சூளை {m} g (கிராம்) சுண்ணாம்புக்கல்லைச் சிவக்கும் வரை சூடாக்குகிறது.","sw.i.h2o":"ஆசிரியர் {m} g (கிராம்) நீரின் வழியே மின்சாரத்தைச் செலுத்துகிறார்.","sw.i.agcl":"{m} g (கிராம்) வெள்ளை சில்வர் குளோரைடு வெயிலில் வைக்கப்படுகிறது.","sw.i.fe":"ஓர் இரும்பு ஆணி ({m} g இரும்பு, g = கிராம்) நீல காப்பர் சல்பேட் கரைசலில் உள்ளது.","sw.i.ba":"ஆசிரியர் இரண்டு தெளிவான திரவங்களைக் கலக்கிறார்; ஒன்றில் {m} g (கிராம்) சோடியம் சல்பேட் உள்ளது.","sw.i.ch4":"எரிவாயு அடுப்பு {m} g (கிராம்) மீத்தேன் வாயுவை எரிக்கிறது.","sw.i.hcl":"ஆசிரியர் {m} g (கிராம்) சோடியம் ஹைட்ராக்சைடு என்ற காரத்தில் அமிலம் சேர்க்கிறார்.","sw.ty.comb":"<b>சேர்க்கை</b>: இரண்டு பொருள்கள் இணைந்து ஒரு புதிய பொருள் ஆகின்றன, இரண்டு லெகோ கட்டைகள் பொருந்துவது போல.","sw.ty.dec":"<b>சிதைவு</b>: ஒரு பொருள் எளிய பொருள்களாக உடைகிறது. அது நடக்க ஆற்றல் தேவை, இங்கே {en}.","sw.ty.disp":"<b>இடப்பெயர்ச்சி</b>: அதிக வினைதிறன் கொண்ட உலோகம் குறைந்த வினைதிறன் கொண்டதை அதன் சேர்மத்திலிருந்து வெளியே தள்ளுகிறது, வலிமையான ஆட்டக்காரர் இருக்கையைப் பிடிப்பது போல. இரும்பு தாமிரத்தை வெளியே தள்ளுகிறது.","sw.ty.dbl":"<b>இரட்டை இடப்பெயர்ச்சி</b>: இரண்டு சேர்மங்கள் இணைகளை மாற்றிக்கொள்கின்றன, நடனமாடும் இரண்டு ஜோடிகள் இணை மாற்றுவது போல. ஒரு புதிய விளைபொருள் கரையாததால் வெள்ளைத் திண்மமாகத் தோன்றுகிறது.","sw.ty.burn":"<b>எரிதல்</b>: எரிபொருள் காற்றிலுள்ள ஆக்சிஜனுடன் எரிந்து வெப்பமும் ஒளியும் தருகிறது.","sw.ty.neut":"<b>நடுநிலையாக்கல்</b>: அமிலமும் காரமும் ஒன்றையொன்று சமன் செய்து உப்பும் நீரும் தருகின்றன.","sw.recipe":"கணக்கு: {Rm} g {a} எப்போதும் {Pm} g {b} ஐத் தருகிறது. எனவே {m} g, {m} × {Pm} ÷ {Rm} = <b>{mp} g</b> {b} ஐத் தருகிறது.","sw.less":"இது தொடக்கத்தில் இருந்ததை விடக் குறைவு, ஏனெனில் மீதி அணுக்கள் மற்ற விளைபொருளுக்குச் செல்கின்றன. அணுக்கள் ஒருபோதும் இழக்கப்படுவதில்லை, மறுசீரமைக்கப்படுகின்றன.","sw.more":"இது தொடக்கத்தில் இருந்ததை விட அதிகம், ஏனெனில் அது மற்ற பொருளிலிருந்தும் அணுக்களை எடுத்துக்கொண்டது. அணுக்கள் ஒருபோதும் ஒன்றுமில்லாமையிலிருந்து உருவாவதில்லை.","sw.demo":"இது கண்ணாடியும் பாதுகாப்புக் கருவிகளும் அணிந்து செய்யும் <b>ஆசிரியர் செய்முறை</b>.","sw.lime":"அது சீறிக்கொண்டு மிகவும் சூடாகிறது, எனவே தொழிலாளர்கள் கையுறையும் கண்ணாடியும் அணிகிறார்கள்.","sw.try":"முயன்று பாருங்கள்: பட்டியலிலிருந்து வேறொரு வினையைத் தேர்ந்தெடுத்து முன், பின் படங்களை ஒப்பிடுங்கள்.",
  "gb.r1":"நிகர அயனிச் சமன்பாடுகள்: வலிமையான மின்பகுளிகளைத் தனி அயனிகளாக எழுதி, இருபுறமும் மாறாமல் வரும் பார்வையாளர் அயனிகளை நீக்குக. {a} ஆவது {b}; ஒவ்வொரு வலிமையான அமிலம் + வலிமையான காரமும் ஆவது {c}.",
  "gb.rq":"நீரில் {r} க்கு நிகர அயனிச் சமன்பாட்டை எழுதுக.",
  "gb.rs1":"கரையும் அயனிச் சேர்மங்களையும் வலிமையான அமில/காரங்களையும் அயனிகளாகப் பிரிக்க; திண்மங்கள், நீர், வாயுக்களை முழுதாக வைக்க",
  "gb.rs2":"பார்வையாளர் அயனிகளை நீக்குக: {s}",
  "s1b":"{r} மோல்கள்: n = {m} ÷ {M} = {n} மோல்","u.mol":"{n} மோல்",
  "name":"வேதி வினைகளின் வகைகள்","short":"சேர்க்கை · சிதைவு · இடப்பெயர்ச்சி",
  "fsub":"சேர்க்கை, சிதைவு, இடப்பெயர்ச்சி, இரட்டை இடப்பெயர்ச்சி, எரிதல், நடுநிலையாக்கல்",
  "idea":"பொருள்களுக்கு என்ன நடக்கிறது என்பதை வைத்து வேதி வினைகளை வகைப்படுத்தலாம்: அவை இணைகின்றன (சேர்க்கை), உடைகின்றன (சிதைவு), ஒரு இணையை மாற்றுகின்றன (இடப்பெயர்ச்சி), இரண்டு இணைகளையும் மாற்றுகின்றன (இரட்டை இடப்பெயர்ச்சி), ஆக்சிஜனில் எரிகின்றன (எரிதல்), அல்லது அமிலம் காரத்தைச் சந்திக்கிறது (நடுநிலையாக்கல்).",
  "p.rx":"வினை","p.m":"முதல் வினைபடுபொருளின் நிறை",
  "ex.whitewash":"🏠 வெள்ளையடிக்கச் சுட்ட சுண்ணாம்பு + நீர்","ex.kiln":"🏭 சுண்ணாம்புச் சூளை: சுண்ணாம்புக்கல் சூடாக்கல்","ex.water":"⚡ மின்சாரத்தால் நீரைப் பிரித்தல்","ex.photo":"📷 ஒளியில் சில்வர் குளோரைடு கருத்தல்","ex.nail":"🔩 காப்பர் சல்பேட்டில் இரும்பு ஆணி","ex.ppt":"🧪 வெள்ளை வீழ்படிவு உருவாதல்","ex.stove":"🔥 அடுப்பில் எரிவாயு எரிதல்",
  "t.comb":"சேர்க்கை","t.dec":"சிதைவு","t.disp":"இடப்பெயர்ச்சி","t.dbl":"இரட்டை இடப்பெயர்ச்சி","t.burn":"எரிதல்","t.neut":"நடுநிலையாக்கல்",
  "w.fuel":"எரிபொருள்","w.acid":"அமிலம்","w.base":"காரம்","w.salt":"உப்பு",
  "en.heat":"வெப்பம்","en.elec":"மின்சாரம்","en.light":"ஒளி","en.none":"தொடர்ந்து நடக்கத் தேவையில்லை",
  "v.ty":"வகை","v.pat":"அமைப்பு","v.in":"பயன்பட்ட {r}","v.out":"உருவான {p}","v.en":"உடைக்கத் தேவையான ஆற்றல்",
  "t1":"{m} g {r} இலிருந்து {x} g {p} கிடைக்கிறது: {e}",
  "t2.comb":"சேர்க்கை: இரண்டு அல்லது அதற்கு மேற்பட்ட பொருள்கள் இணைந்து ஒரே விளைபொருளை உருவாக்குகின்றன (A + B → AB). சுட்ட சுண்ணாம்பும் நீரும் நீற்றிய சுண்ணாம்பையும் மிகுந்த வெப்பத்தையும் தருகின்றன.",
  "t2.dec":"சிதைவு: ஒரு பொருள் இரண்டு அல்லது அதற்கு மேற்பட்ட எளிய பொருள்களாக உடைகிறது (AB → A + B). இதற்கு ஆற்றல் தேவை: வெப்பம், மின்சாரம் (மின்னாற்பகுப்பு) அல்லது ஒளி.",
  "t2.disp":"இடப்பெயர்ச்சி: வினைத்திறன் மிக்க தனிமம் குறைந்த வினைத்திறன் உள்ளதை அதன் சேர்மத்திலிருந்து வெளியேற்றுகிறது (A + BC → AC + B). இரும்பு செம்பை விட வினைத்திறன் மிக்கது, எனவே அதன் இடத்தைப் பிடிக்கிறது.",
  "t2.dbl":"இரட்டை இடப்பெயர்ச்சி: இரண்டு சேர்மங்கள் இணைகளை மாற்றிக்கொள்கின்றன (AB + CD → AD + CB). ஒரு விளைபொருள் கரையாவிட்டால் அது திண்மமாக அடியில் படிகிறது: வீழ்படிவு.",
  "t2.burn":"எரிதல்: எரிபொருள் ஆக்சிஜனில் எரிந்து வெப்பமும் ஒளியும் தருகிறது. கார்பன், ஹைட்ரஜனால் ஆன எரிபொருள்கள் கார்பன் டைஆக்சைடும் நீரும் தருகின்றன.",
  "t2.neut":"நடுநிலையாக்கல்: அமிலமும் காரமும் வினைபுரிந்து உப்பும் நீரும் தருகின்றன. அமிலத்தின் H⁺ உம் காரத்தின் OH⁻ உம் இணைந்து H₂O ஆகின்றன.",
  "t3":"கேளுங்கள்: சமன்பாட்டை மட்டும் பார்த்து வகையை எப்படி அறிவது? (பொருள்களை எண்ணுங்கள்: இரண்டு ஒன்றானால் சேர்க்கை, ஒன்று இரண்டானால் சிதைவு; தனிமம் சேர்மத்துள் நுழைந்தால் இடப்பெயர்ச்சி; இரு சேர்மங்கள் மாற்றிக்கொண்டால் இரட்டை இடப்பெயர்ச்சி.)",
  "t4.lime":"வெள்ளையடித்தல்: தொழிலாளர்கள் பீப்பாயில் சுட்ட சுண்ணாம்பின் (CaO) மேல் நீர் ஊற்றுகிறார்கள். அது சீறி மிகவும் சூடாகிறது; எனவே கையுறை, கண்ணாடி அணிகிறார்கள். சுவரில் நீற்றிய சுண்ணாம்பு காற்றின் CO₂ ஐ மெதுவாக எடுத்துப் பளபளப்பான CaCO₃ ஆகிறது.",
  "t4.mg":"ஆசிரியர் செய்முறை மட்டும்: இடுக்கியில் பிடித்த மெக்னீசியம் நாடா கண்கூசும் வெள்ளை ஒளியுடன் எரிகிறது (உற்றுப் பார்க்காதீர்கள்); வெள்ளை மெக்னீசியம் ஆக்சைடு தூள் மீதமிருக்கிறது.",
  "t4.caco3":"சுண்ணாம்புச் சூளையில் சுண்ணாம்புக்கல் (CaCO₃) சுமார் 900 °C க்குச் சூடாக்கப்பட்டு சுட்ட சுண்ணாம்பாகவும் (CaO) கார்பன் டைஆக்சைடாகவும் உடைகிறது. சிமெண்ட் ஆலைகளும் இதே வினையைப் பயன்படுத்துகின்றன.",
  "t4.h2o":"ஆசிரியர் செய்முறை: சற்று அமிலமாக்கிய நீரில் மின்னோட்டம் செலுத்தினால் ஒரு மின்முனையில் ஹைட்ரஜனும் மற்றதில் ஆக்சிஜனும் கிடைக்கின்றன; பருமனில் ஹைட்ரஜன் இருமடங்கு. 2 : 1 விகிதம் H₂O உடன் பொருந்துகிறது.",
  "t4.agcl":"வெள்ளை சில்வர் குளோரைடு வெயிலில் சில்வராகவும் குளோரினாகவும் உடைந்து சாம்பல் நிறமாகிறது. பழைய கருப்பு-வெள்ளைப் புகைப்படக் கலையில் இது பயன்பட்டது; ஆய்வகத்தில் இதை இருண்ட புட்டிகளில் வைக்கிறார்கள்.",
  "t4.fe":"ஆசிரியர் செய்முறை: நீல காப்பர் சல்பேட் கரைசலில் இரும்பு ஆணி சுமார் 20 நிமிடத்தில் பழுப்பாகிறது (செம்புப் பூச்சு), நீல நிறம் வெளிர் பச்சையாகிறது (இரும்பு சல்பேட்).",
  "t4.ba":"கையுறையுடன் ஆசிரியர் செய்முறை (பேரியம் உப்புகள் நச்சுத்தன்மை உடையவை): சோடியம் சல்பேட், பேரியம் குளோரைடு கரைசல்கள் இரண்டும் தெளிவானவை; ஆனால் கலந்தால் கரையாத வெள்ளை பேரியம் சல்பேட் உருவாகிறது.",
  "t4.ch4":"வீட்டில் எரிவாயு அடுப்பில் தினமும் எரிதலைக் காண்கிறோம். நீலச் சுடர் முழு எரிதல்; மஞ்சள், கரி படியும் சுடர் என்றால் காற்று குறைவு, சிறிது கார்பன் மோனாக்சைடு.",
  "t4.hcl":"ஆசிரியர் செய்முறை: பீனால்ப்தலீன் சேர்த்த சோடியம் ஹைட்ராக்சைடில் நீர்த்த ஹைட்ரோகுளோரிக் அமிலம் துளித்துளியாகச் சேர்க்கப்படுகிறது. காரம் தீர்ந்ததும் இளஞ்சிவப்பு நிறம் மறைகிறது.",
  "t5":"ஆற்றல்: வெப்பம் வெளியிடும் வினைகள் வெப்ப உமிழ் வினைகள் (சுட்ட சுண்ணாம்பு + நீர், எரிதல், சுவாசம்). ஆற்றலை உறிஞ்சும் வினைகள் வெப்ப கொள் வினைகள் (சுண்ணாம்புக்கல் உடைதல், நீரின் மின்னாற்பகுப்பு).",
  "t6":"ஆக்சிஜனேற்றம் என்பது ஆக்சிஜன் சேர்தல் (அல்லது ஹைட்ரஜன் இழத்தல்); ஒடுக்கம் என்பது ஆக்சிஜன் இழத்தல் (அல்லது ஹைட்ரஜன் சேர்தல்). CuO + H₂ → Cu + H₂O இல் காப்பர் ஆக்சைடு ஒடுக்கப்படுகிறது, ஹைட்ரஜன் ஆக்சிஜனேற்றப்படுகிறது: ஆக்சிஜனேற்ற-ஒடுக்க வினை.",
  "t7":"அன்றாட ஆக்சிஜனேற்றம்: அரிமானம் (இரும்பு துருப்பிடித்தல், வெள்ளி கருத்தல், செம்பு பச்சையாதல்), காரல் (கொழுப்பும் எண்ணெயும் பழையதாகி நாற்றம்). சிப்ஸ் பைகள் நைட்ரஜனால் நிரப்பப்படுகின்றன; உணவு காற்றுப்புகாத டப்பாவில் அல்லது குளிர்பதனப் பெட்டியில் வைக்கப்படுகிறது.",
  "t8":"வேதிச் சமன்பாடு சமன்செய்யப்பட வேண்டும்: இருபுறமும் ஒவ்வொரு வகை அணுவும் சம எண்ணிக்கையில், ஏனெனில் அணுக்கள் உருவாவதுமில்லை அழிவதுமில்லை, நிறை மாறாது.",
  "c.hot":"மிகவும் சூடு!","c.demo":"🥽 ஆசிரியர் செய்முறை · பாதுகாப்புக் கருவிகள்","c.home":"வீட்டில் காணலாம்","c.ind":"நிறங்காட்டி","c.before":"முன்","c.after":"பின்: புதிய இணைகள்",
  "c.mass":"{m} g {r} → {x} g {p}",
  "q1":"பலகையில்: {m} g {r} வினைபுரிகிறது: {e}. இது எந்த வகை வினை, எவ்வளவு {p} உருவாகிறது?",
  "s1a":"வகை: {t} ({pt})",
  "q2":"இது எந்த வகை வினை? {e}",
  "pt.comb":"இரண்டு பொருள்கள் இணைந்து ஒரு விளைபொருள்: A + B → AB.","pt.dec":"ஒரு பொருள் எளிய பொருள்களாக உடைகிறது: AB → A + B.","pt.disp":"ஒரு தனிமம் சேர்மத்தில் மற்றொன்றின் இடத்தைப் பிடிக்கிறது: A + BC → AC + B.",
  "pt.dbl":"இரண்டு சேர்மங்கள் இணைகளை மாற்றுகின்றன: AB + CD → AD + CB.","pt.burn":"எரிபொருள் ஆக்சிஜனில் எரிந்து கார்பன் டைஆக்சைடும் நீரும் தருகிறது.","pt.neut":"அமிலமும் காரமும் உப்பும் நீரும் தருகின்றன.",
  "s2b":"எனவே இது {t} வினை.",
  "q3":"{s} ஐ எந்த ஆற்றல் உடைக்கிறது: வெப்பம், மின்சாரம் அல்லது ஒளி?",
  "b1":"சுண்ணாம்புக்கல்லைச் சூளையில் சூடாக்கிச் சுட்ட சுண்ணாம்பு தயாரிக்கிறார்கள்.","b2":"பச்சை பெர்ரஸ் சல்பேட் படிகங்களைச் சூடாக்கினால் பழுப்புத் திண்மமும் எரியும் கந்தக மணமுள்ள வாயுக்களும் கிடைக்கின்றன.","b3":"நீரில் மின்னோட்டம் ஹைட்ரஜனையும் ஆக்சிஜனையும் தருகிறது.",
  "b4":"உருகிய உப்பை மின்னோட்டத்தால் சோடியம் உலோகமாகவும் குளோரினாகவும் பிரிக்கிறார்கள்.","b5":"சில்வர் குளோரைடு வெயிலில் சாம்பல் நிறமாகிறது.","b6":"புகைப்படச் சுருளின் சில்வர் புரோமைடு ஒளியில் கருக்கிறது.",
  "s3b":"எனவே ஆற்றல்: {e}",
  "q4":"ஆய்வகத்தில் சுண்ணாம்புக்கல் (CaCO₃) சூடாக்கப்படுகிறது. {m} g இலிருந்து எவ்வளவு கார்பன் டைஆக்சைடு வெளியேறும்?",
  "q5":"{x} பட்டை காப்பர் சல்பேட் கரைசலிலிருந்து செம்பை இடப்பெயர்ச்சி செய்யுமா?",
  "s5y":"வினைத்திறன் வரிசையில் {x} செம்புக்கு மேலே உள்ளது, எனவே அதிக வினைத்திறன் கொண்டது.","s5n":"வினைத்திறன் வரிசையில் {x} செம்புக்குக் கீழே உள்ளது, எனவே குறைந்த வினைத்திறன் கொண்டது.",
  "a5y":"ஆம்: செம்பு வெளியேறுகிறது","a5n":"வினை இல்லை"
 },
 kn:{
  "sw.a.lime":"ಸುಟ್ಟ ಸುಣ್ಣ","sw.b.lime":"ಅರಳಿದ ಸುಣ್ಣ","sw.a.mg":"ಮೆಗ್ನೀಸಿಯಂ","sw.b.mg":"ಮೆಗ್ನೀಸಿಯಂ ಆಕ್ಸೈಡ್","sw.a.caco3":"ಸುಣ್ಣದ ಕಲ್ಲು","sw.b.caco3":"ಸುಟ್ಟ ಸುಣ್ಣ","sw.a.h2o":"ನೀರು","sw.b.h2o":"ಹೈಡ್ರೋಜನ್ ಅನಿಲ","sw.a.agcl":"ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್","sw.b.agcl":"ಬೆಳ್ಳಿ","sw.a.fe":"ಕಬ್ಬಿಣ","sw.b.fe":"ತಾಮ್ರ","sw.a.ba":"ಸೋಡಿಯಂ ಸಲ್ಫೇಟ್","sw.b.ba":"ಬೇರಿಯಂ ಸಲ್ಫೇಟ್","sw.a.ch4":"ಮೀಥೇನ್ ಅನಿಲ","sw.b.ch4":"ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","sw.a.hcl":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ (ಒಂದು ಪ್ರತ್ಯಾಮ್ಲ)","sw.b.hcl":"ಉಪ್ಪು (ಸೋಡಿಯಂ ಕ್ಲೋರೈಡ್)","sw.i.lime":"ಗೋಡೆಗಳಿಗೆ ಸುಣ್ಣ ಬಳಿಯಲು ಕಾರ್ಮಿಕರು {m} g (ಗ್ರಾಂ) ಸುಟ್ಟ ಸುಣ್ಣದ ಮೇಲೆ ನೀರು ಸುರಿಯುತ್ತಾರೆ.","sw.i.mg":"ಶಿಕ್ಷಕರು {m} g (ಗ್ರಾಂ) ಮೆಗ್ನೀಸಿಯಂ ಪಟ್ಟಿಯನ್ನು ಗಾಳಿಯಲ್ಲಿ ಉರಿಸುತ್ತಾರೆ.","sw.i.caco3":"ಸುಣ್ಣದ ಗೂಡು {m} g (ಗ್ರಾಂ) ಸುಣ್ಣದ ಕಲ್ಲನ್ನು ಕೆಂಪಗೆ ಕಾಯುವವರೆಗೆ ಕಾಯಿಸುತ್ತದೆ.","sw.i.h2o":"ಶಿಕ್ಷಕರು {m} g (ಗ್ರಾಂ) ನೀರಿನ ಮೂಲಕ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತಾರೆ.","sw.i.agcl":"{m} g (ಗ್ರಾಂ) ಬಿಳಿ ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್ ಅನ್ನು ಬಿಸಿಲಿನಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ.","sw.i.fe":"ಒಂದು ಕಬ್ಬಿಣದ ಮೊಳೆ ({m} g ಕಬ್ಬಿಣ, g = ಗ್ರಾಂ) ನೀಲಿ ಕಾಪರ್ ಸಲ್ಫೇಟ್ ದ್ರಾವಣದಲ್ಲಿದೆ.","sw.i.ba":"ಶಿಕ್ಷಕರು ಎರಡು ಪಾರದರ್ಶಕ ದ್ರವಗಳನ್ನು ಬೆರೆಸುತ್ತಾರೆ; ಒಂದರಲ್ಲಿ {m} g (ಗ್ರಾಂ) ಸೋಡಿಯಂ ಸಲ್ಫೇಟ್ ಇದೆ.","sw.i.ch4":"ಗ್ಯಾಸ್ ಒಲೆ {m} g (ಗ್ರಾಂ) ಮೀಥೇನ್ ಅನಿಲವನ್ನು ಉರಿಸುತ್ತದೆ.","sw.i.hcl":"ಶಿಕ್ಷಕರು {m} g (ಗ್ರಾಂ) ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ಎಂಬ ಪ್ರತ್ಯಾಮ್ಲಕ್ಕೆ ಆಮ್ಲ ಸೇರಿಸುತ್ತಾರೆ.","sw.ty.comb":"<b>ಸಂಯೋಗ</b>: ಎರಡು ವಸ್ತುಗಳು ಸೇರಿ ಒಂದು ಹೊಸ ವಸ್ತುವಾಗುತ್ತವೆ, ಎರಡು ಲೆಗೋ ಇಟ್ಟಿಗೆಗಳು ಜೋಡಣೆಯಾದಂತೆ.","sw.ty.dec":"<b>ವಿಭಜನೆ</b>: ಒಂದು ವಸ್ತು ಸರಳ ವಸ್ತುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ. ಇದು ನಡೆಯಲು ಶಕ್ತಿ ಬೇಕು, ಇಲ್ಲಿ {en}.","sw.ty.disp":"<b>ಸ್ಥಾನಪಲ್ಲಟ</b>: ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಲೋಹ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಲೋಹವನ್ನು ಅದರ ಸಂಯುಕ್ತದಿಂದ ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ, ಬಲಶಾಲಿ ಆಟಗಾರ ಕುರ್ಚಿ ಹಿಡಿದಂತೆ. ಕಬ್ಬಿಣ ತಾಮ್ರವನ್ನು ಹೊರಗೆ ತಳ್ಳುತ್ತದೆ.","sw.ty.dbl":"<b>ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ</b>: ಎರಡು ಸಂಯುಕ್ತಗಳು ಜೊತೆಗಾರರನ್ನು ಬದಲಿಸಿಕೊಳ್ಳುತ್ತವೆ, ನೃತ್ಯ ಮಾಡುವ ಎರಡು ಜೋಡಿಗಳು ಜೊತೆ ಬದಲಿಸಿದಂತೆ. ಒಂದು ಹೊಸ ಉತ್ಪನ್ನ ಕರಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬಿಳಿ ಘನವಾಗಿ ಕಾಣುತ್ತದೆ.","sw.ty.burn":"<b>ದಹನ</b>: ಇಂಧನ ಗಾಳಿಯ ಆಕ್ಸಿಜನ್ ಜೊತೆ ಉರಿದು ಶಾಖ ಮತ್ತು ಬೆಳಕು ಕೊಡುತ್ತದೆ.","sw.ty.neut":"<b>ತಟಸ್ಥೀಕರಣ</b>: ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಒಂದನ್ನೊಂದು ರದ್ದುಗೊಳಿಸಿ ಲವಣ ಮತ್ತು ನೀರು ಕೊಡುತ್ತವೆ.","sw.recipe":"ಲೆಕ್ಕ: {Rm} g {a} ಯಾವಾಗಲೂ {Pm} g {b} ಕೊಡುತ್ತದೆ. ಆದ್ದರಿಂದ {m} g, {m} × {Pm} ÷ {Rm} = <b>{mp} g</b> {b} ಕೊಡುತ್ತದೆ.","sw.less":"ಇದು ಆರಂಭದಲ್ಲಿದ್ದುದಕ್ಕಿಂತ ಕಡಿಮೆ, ಏಕೆಂದರೆ ಉಳಿದ ಪರಮಾಣುಗಳು ಇನ್ನೊಂದು ಉತ್ಪನ್ನಕ್ಕೆ ಹೋಗುತ್ತವೆ. ಪರಮಾಣುಗಳು ಎಂದಿಗೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ, ಮರುಜೋಡಣೆಯಾಗುತ್ತವೆ ಅಷ್ಟೆ.","sw.more":"ಇದು ಆರಂಭದಲ್ಲಿದ್ದುದಕ್ಕಿಂತ ಹೆಚ್ಚು, ಏಕೆಂದರೆ ಅದು ಇನ್ನೊಂದು ವಸ್ತುವಿನಿಂದಲೂ ಪರಮಾಣುಗಳನ್ನು ತೆಗೆದುಕೊಂಡಿತು. ಪರಮಾಣುಗಳು ಎಂದಿಗೂ ಶೂನ್ಯದಿಂದ ಹುಟ್ಟುವುದಿಲ್ಲ.","sw.demo":"ಇದು ಕನ್ನಡಕ ಮತ್ತು ಸುರಕ್ಷತಾ ಸಾಧನಗಳೊಂದಿಗೆ ಮಾಡುವ <b>ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ</b>.","sw.lime":"ಅದು ಸುಂಯ್ ಎನ್ನುತ್ತಾ ತುಂಬಾ ಬಿಸಿಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಾರ್ಮಿಕರು ಕೈಗವಸು ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸುತ್ತಾರೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯಿಂದ ಬೇರೆ ಕ್ರಿಯೆಯನ್ನು ಆರಿಸಿ, ಮೊದಲು ಮತ್ತು ನಂತರದ ಚಿತ್ರಗಳನ್ನು ಹೋಲಿಸಿ.",
  "gb.r1":"ನಿವ್ವಳ ಅಯಾನಿಕ ಸಮೀಕರಣ: ಪ್ರಬಲ ವಿದ್ಯುದ್ವಿಭಜ್ಯಗಳನ್ನು ಬೇರೆ ಬೇರೆ ಅಯಾನುಗಳಾಗಿ ಬರೆದು, ಎರಡೂ ಕಡೆ ಬದಲಾಗದೆ ಬರುವ ಪ್ರೇಕ್ಷಕ ಅಯಾನುಗಳನ್ನು ತೆಗೆಯಿರಿ. {a} ಆಗುತ್ತದೆ {b}; ಪ್ರತಿ ಪ್ರಬಲ ಆಮ್ಲ + ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ ಆಗುತ್ತದೆ {c}.",
  "gb.rq":"ನೀರಿನಲ್ಲಿ {r} ಗೆ ನಿವ್ವಳ ಅಯಾನಿಕ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "gb.rs1":"ಕರಗುವ ಅಯಾನಿಕ ಸಂಯುಕ್ತಗಳು ಮತ್ತು ಪ್ರಬಲ ಆಮ್ಲ/ಪ್ರತ್ಯಾಮ್ಲಗಳನ್ನು ಅಯಾನುಗಳಾಗಿ ಒಡೆಯಿರಿ; ಘನ, ನೀರು, ಅನಿಲಗಳನ್ನು ಹಾಗೆಯೇ ಇಡಿ",
  "gb.rs2":"ಪ್ರೇಕ್ಷಕ ಅಯಾನುಗಳನ್ನು ತೆಗೆಯಿರಿ: {s}",
  "s1b":"{r} ಮೋಲ್‌ಗಳು: n = {m} ÷ {M} = {n} ಮೋಲ್","u.mol":"{n} ಮೋಲ್",
  "name":"ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳ ವಿಧಗಳು","short":"ಸಂಯೋಗ · ವಿಭಜನೆ · ಸ್ಥಾನಪಲ್ಲಟ",
  "fsub":"ಸಂಯೋಗ, ವಿಭಜನೆ, ಸ್ಥಾನಪಲ್ಲಟ, ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ, ದಹನ, ತಟಸ್ಥೀಕರಣ",
  "idea":"ವಸ್ತುಗಳಿಗೆ ಏನಾಗುತ್ತದೆ ಎಂಬುದರ ಮೇಲೆ ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳನ್ನು ವಿಂಗಡಿಸುತ್ತೇವೆ: ಅವು ಸೇರುತ್ತವೆ (ಸಂಯೋಗ), ಒಡೆಯುತ್ತವೆ (ವಿಭಜನೆ), ಒಂದು ಜೊತೆಗಾರನನ್ನು ಬದಲಿಸುತ್ತವೆ (ಸ್ಥಾನಪಲ್ಲಟ), ಎರಡೂ ಜೊತೆಗಾರರನ್ನು ಬದಲಿಸುತ್ತವೆ (ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ), ಆಮ್ಲಜನಕದಲ್ಲಿ ಉರಿಯುತ್ತವೆ (ದಹನ), ಅಥವಾ ಆಮ್ಲ ಪ್ರತ್ಯಾಮ್ಲವನ್ನು ಸೇರುತ್ತದೆ (ತಟಸ್ಥೀಕರಣ).",
  "p.rx":"ಕ್ರಿಯೆ","p.m":"ಮೊದಲ ಪ್ರತಿವರ್ತಕದ ರಾಶಿ",
  "ex.whitewash":"🏠 ಸುಣ್ಣ ಬಳಿಯಲು ಸುಟ್ಟ ಸುಣ್ಣ + ನೀರು","ex.kiln":"🏭 ಸುಣ್ಣದ ಗೂಡು: ಸುಣ್ಣದ ಕಲ್ಲು ಕಾಯಿಸುವುದು","ex.water":"⚡ ವಿದ್ಯುತ್ತಿನಿಂದ ನೀರನ್ನು ವಿಭಜಿಸುವುದು","ex.photo":"📷 ಬೆಳಕಿನಲ್ಲಿ ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್ ಕಪ್ಪಾಗುವುದು","ex.nail":"🔩 ತಾಮ್ರದ ಸಲ್ಫೇಟ್‌ನಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ","ex.ppt":"🧪 ಬಿಳಿ ಅವಕ್ಷೇಪ ಉಂಟಾಗುವುದು","ex.stove":"🔥 ಒಲೆಯ ಮೇಲೆ ಅನಿಲ ಉರಿಯುವುದು",
  "t.comb":"ಸಂಯೋಗ","t.dec":"ವಿಭಜನೆ","t.disp":"ಸ್ಥಾನಪಲ್ಲಟ","t.dbl":"ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ","t.burn":"ದಹನ","t.neut":"ತಟಸ್ಥೀಕರಣ",
  "w.fuel":"ಇಂಧನ","w.acid":"ಆಮ್ಲ","w.base":"ಪ್ರತ್ಯಾಮ್ಲ","w.salt":"ಲವಣ",
  "en.heat":"ಶಾಖ","en.elec":"ವಿದ್ಯುತ್","en.light":"ಬೆಳಕು","en.none":"ಮುಂದುವರಿಯಲು ಬೇಕಿಲ್ಲ",
  "v.ty":"ವಿಧ","v.pat":"ಮಾದರಿ","v.in":"ಬಳಸಿದ {r}","v.out":"ಉಂಟಾದ {p}","v.en":"ಒಡೆಯಲು ಶಕ್ತಿ",
  "t1":"{m} g {r} ಯಿಂದ {x} g {p} ಸಿಗುತ್ತದೆ: {e}",
  "t2.comb":"ಸಂಯೋಗ: ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ವಸ್ತುಗಳು ಸೇರಿ ಒಂದೇ ಉತ್ಪನ್ನ ಉಂಟಾಗುತ್ತದೆ (A + B → AB). ಸುಟ್ಟ ಸುಣ್ಣ ಮತ್ತು ನೀರು ಅರಳಿದ ಸುಣ್ಣ ಮತ್ತು ತುಂಬ ಶಾಖ ಕೊಡುತ್ತವೆ.",
  "t2.dec":"ವಿಭಜನೆ: ಒಂದು ವಸ್ತು ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಸರಳ ವಸ್ತುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ (AB → A + B). ಇದಕ್ಕೆ ಶಕ್ತಿ ಬೇಕು: ಶಾಖ, ವಿದ್ಯುತ್ (ವಿದ್ಯುದ್ವಿಭಜನೆ) ಅಥವಾ ಬೆಳಕು.",
  "t2.disp":"ಸ್ಥಾನಪಲ್ಲಟ: ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಧಾತು ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ ಧಾತುವನ್ನು ಅದರ ಸಂಯುಕ್ತದಿಂದ ಹೊರಹಾಕುತ್ತದೆ (A + BC → AC + B). ಕಬ್ಬಿಣ ತಾಮ್ರಕ್ಕಿಂತ ಕ್ರಿಯಾಶೀಲ, ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನ ಪಡೆಯುತ್ತದೆ.",
  "t2.dbl":"ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ: ಎರಡು ಸಂಯುಕ್ತಗಳು ಜೊತೆಗಾರರನ್ನು ಬದಲಿಸುತ್ತವೆ (AB + CD → AD + CB). ಒಂದು ಉತ್ಪನ್ನ ಕರಗದಿದ್ದರೆ ಅದು ಘನವಾಗಿ ತಳಕ್ಕೆ ಕೂರುತ್ತದೆ: ಅವಕ್ಷೇಪ.",
  "t2.burn":"ದಹನ: ಇಂಧನ ಆಮ್ಲಜನಕದಲ್ಲಿ ಉರಿದು ಶಾಖ ಮತ್ತು ಬೆಳಕು ಕೊಡುತ್ತದೆ. ಇಂಗಾಲ, ಜಲಜನಕದಿಂದಾದ ಇಂಧನಗಳು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು ಕೊಡುತ್ತವೆ.",
  "t2.neut":"ತಟಸ್ಥೀಕರಣ: ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಕ್ರಿಯೆ ನಡೆಸಿ ಲವಣ ಮತ್ತು ನೀರು ಕೊಡುತ್ತವೆ. ಆಮ್ಲದ H⁺ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲದ OH⁻ ಸೇರಿ H₂O ಆಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಸಮೀಕರಣ ನೋಡಿಯೇ ವಿಧವನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು? (ವಸ್ತುಗಳನ್ನು ಎಣಿಸಿ: ಎರಡು ಒಂದಾದರೆ ಸಂಯೋಗ, ಒಂದು ಎರಡಾದರೆ ವಿಭಜನೆ; ಧಾತು ಸಂಯುಕ್ತದೊಳಗೆ ಹೋದರೆ ಸ್ಥಾನಪಲ್ಲಟ; ಎರಡು ಸಂಯುಕ್ತಗಳು ಬದಲಿಸಿಕೊಂಡರೆ ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ.)",
  "t4.lime":"ಸುಣ್ಣ ಬಳಿಯುವುದು: ಕೆಲಸಗಾರರು ಡ್ರಮ್ಮಿನಲ್ಲಿ ಸುಟ್ಟ ಸುಣ್ಣದ (CaO) ಮೇಲೆ ನೀರು ಹಾಕುತ್ತಾರೆ. ಅದು ಸುಯ್ಯೆಂದು ತುಂಬ ಬಿಸಿಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೈಗವಸು, ಕನ್ನಡಕ ಧರಿಸುತ್ತಾರೆ. ಗೋಡೆಯ ಮೇಲೆ ಅರಳಿದ ಸುಣ್ಣ ಗಾಳಿಯ CO₂ ಅನ್ನು ನಿಧಾನವಾಗಿ ಹೀರಿ ಹೊಳೆಯುವ CaCO₃ ಆಗುತ್ತದೆ.",
  "t4.mg":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ: ಇಕ್ಕಳದಲ್ಲಿ ಹಿಡಿದ ಮೆಗ್ನೀಸಿಯಂ ಪಟ್ಟಿ ಕಣ್ಣು ಕೋರೈಸುವ ಬಿಳಿ ಬೆಳಕಿನೊಂದಿಗೆ ಉರಿಯುತ್ತದೆ (ದಿಟ್ಟಿಸಿ ನೋಡಬೇಡಿ), ಬಿಳಿ ಮೆಗ್ನೀಸಿಯಂ ಆಕ್ಸೈಡ್ ಪುಡಿ ಉಳಿಯುತ್ತದೆ.",
  "t4.caco3":"ಸುಣ್ಣದ ಗೂಡಿನಲ್ಲಿ ಸುಣ್ಣದ ಕಲ್ಲು (CaCO₃) ಸುಮಾರು 900 °C ಗೆ ಕಾಯಿಸಿದಾಗ ಸುಟ್ಟ ಸುಣ್ಣ (CaO) ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಆಗಿ ಒಡೆಯುತ್ತದೆ. ಸಿಮೆಂಟ್ ಕಾರ್ಖಾನೆಗಳೂ ಇದೇ ಕ್ರಿಯೆ ಬಳಸುತ್ತವೆ.",
  "t4.h2o":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಸ್ವಲ್ಪ ಆಮ್ಲೀಕರಿಸಿದ ನೀರಿನಲ್ಲಿ ವಿದ್ಯುತ್ ಹರಿಸಿದಾಗ ಒಂದು ವಿದ್ಯುದ್ವಾರದಲ್ಲಿ ಜಲಜನಕ, ಇನ್ನೊಂದರಲ್ಲಿ ಆಮ್ಲಜನಕ ಸಿಗುತ್ತವೆ; ಗಾತ್ರದಲ್ಲಿ ಜಲಜನಕ ಎರಡರಷ್ಟು. 2 : 1 ಅನುಪಾತ H₂O ಗೆ ಹೊಂದುತ್ತದೆ.",
  "t4.agcl":"ಬಿಳಿ ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್ ಬಿಸಿಲಿನಲ್ಲಿ ಸಿಲ್ವರ್ ಮತ್ತು ಕ್ಲೋರಿನ್ ಆಗಿ ಒಡೆದು ಬೂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತದೆ. ಹಳೆಯ ಕಪ್ಪು-ಬಿಳುಪು ಛಾಯಾಗ್ರಹಣದಲ್ಲಿ ಇದನ್ನು ಬಳಸುತ್ತಿದ್ದರು; ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಇದನ್ನು ಕಪ್ಪು ಬಾಟಲಿಗಳಲ್ಲಿ ಇಡುತ್ತಾರೆ.",
  "t4.fe":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ನೀಲಿ ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ದ್ರಾವಣದಲ್ಲಿ ಕಬ್ಬಿಣದ ಮೊಳೆ ಸುಮಾರು 20 ನಿಮಿಷದಲ್ಲಿ ಕಂದಾಗುತ್ತದೆ (ತಾಮ್ರದ ಲೇಪ), ನೀಲಿ ಬಣ್ಣ ತಿಳಿ ಹಸಿರಾಗುತ್ತದೆ (ಐರನ್ ಸಲ್ಫೇಟ್).",
  "t4.ba":"ಕೈಗವಸುಗಳೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ (ಬೇರಿಯಂ ಲವಣಗಳು ವಿಷಕಾರಿ): ಸೋಡಿಯಂ ಸಲ್ಫೇಟ್ ಮತ್ತು ಬೇರಿಯಂ ಕ್ಲೋರೈಡ್ ದ್ರಾವಣಗಳು ಎರಡೂ ಪಾರದರ್ಶಕ, ಆದರೆ ಬೆರೆಸಿದರೆ ಕರಗದ ಬಿಳಿ ಬೇರಿಯಂ ಸಲ್ಫೇಟ್ ಉಂಟಾಗುತ್ತದೆ.",
  "t4.ch4":"ಮನೆಯಲ್ಲಿ ಅನಿಲದ ಒಲೆಯ ಮೇಲೆ ಪ್ರತಿದಿನ ದಹನ ಕಾಣುತ್ತೇವೆ. ನೀಲಿ ಜ್ವಾಲೆ ಪೂರ್ಣ ದಹನ; ಹಳದಿ, ಮಸಿ ಜ್ವಾಲೆ ಎಂದರೆ ಗಾಳಿ ಕಡಿಮೆ, ಸ್ವಲ್ಪ ಕಾರ್ಬನ್ ಮೊನಾಕ್ಸೈಡ್.",
  "t4.hcl":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಫಿನಾಫ್ತಲೀನ್ ಸೇರಿಸಿದ ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ಗೆ ಸಾರರಿಕ್ತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ ಹನಿ ಹನಿಯಾಗಿ ಸೇರಿಸುತ್ತಾರೆ. ಪ್ರತ್ಯಾಮ್ಲ ಮುಗಿದ ಕೂಡಲೇ ಗುಲಾಬಿ ಬಣ್ಣ ಮಾಯವಾಗುತ್ತದೆ.",
  "t5":"ಶಕ್ತಿ: ಶಾಖ ಹೊರಸೂಸುವ ಕ್ರಿಯೆಗಳು ಬಹಿರುಷ್ಣಕ (ಸುಟ್ಟ ಸುಣ್ಣ + ನೀರು, ದಹನ, ಉಸಿರಾಟ). ಶಕ್ತಿ ಹೀರುವ ಕ್ರಿಯೆಗಳು ಅಂತರುಷ್ಣಕ (ಸುಣ್ಣದ ಕಲ್ಲು ಒಡೆಯುವುದು, ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ).",
  "t6":"ಉತ್ಕರ್ಷಣ ಎಂದರೆ ಆಮ್ಲಜನಕ ಸೇರುವುದು (ಅಥವಾ ಜಲಜನಕ ಕಳೆದುಕೊಳ್ಳುವುದು); ಅಪಕರ್ಷಣ ಎಂದರೆ ಆಮ್ಲಜನಕ ಕಳೆದುಕೊಳ್ಳುವುದು (ಅಥವಾ ಜಲಜನಕ ಸೇರುವುದು). CuO + H₂ → Cu + H₂O ಯಲ್ಲಿ ಕಾಪರ್ ಆಕ್ಸೈಡ್ ಅಪಕರ್ಷಣೆ, ಜಲಜನಕ ಉತ್ಕರ್ಷಣೆ ಹೊಂದುತ್ತವೆ: ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ.",
  "t7":"ದಿನನಿತ್ಯದ ಉತ್ಕರ್ಷಣ: ಸವೆತ (ಕಬ್ಬಿಣಕ್ಕೆ ತುಕ್ಕು, ಬೆಳ್ಳಿ ಕಪ್ಪಾಗುವುದು, ತಾಮ್ರ ಹಸಿರಾಗುವುದು) ಮತ್ತು ಕಮಟು (ಕೊಬ್ಬು, ಎಣ್ಣೆ ಹಳಸಿ ದುರ್ವಾಸನೆ). ಚಿಪ್ಸ್ ಪೊಟ್ಟಣಗಳನ್ನು ಸಾರಜನಕದಿಂದ ತುಂಬುತ್ತಾರೆ; ಆಹಾರವನ್ನು ಗಾಳಿಯಾಡದ ಡಬ್ಬದಲ್ಲಿ ಅಥವಾ ಫ್ರಿಜ್‌ನಲ್ಲಿ ಇಡುತ್ತಾರೆ.",
  "t8":"ರಾಸಾಯನಿಕ ಸಮೀಕರಣ ಸಂತುಲಿತವಾಗಿರಬೇಕು: ಎರಡೂ ಕಡೆ ಪ್ರತಿ ಬಗೆಯ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ ಸಮ, ಏಕೆಂದರೆ ಪರಮಾಣುಗಳು ಸೃಷ್ಟಿಯಾಗುವುದಿಲ್ಲ, ನಾಶವಾಗುವುದಿಲ್ಲ; ರಾಶಿ ಸಂರಕ್ಷಿತ.",
  "c.hot":"ತುಂಬ ಬಿಸಿ!","c.demo":"🥽 ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ · ಸುರಕ್ಷಾ ಸಾಧನ","c.home":"ಮನೆಯಲ್ಲಿ ಕಾಣುತ್ತದೆ","c.ind":"ಸೂಚಕ","c.before":"ಮೊದಲು","c.after":"ನಂತರ: ಹೊಸ ಜೊತೆಗಾರರು",
  "c.mass":"{m} g {r} → {x} g {p}",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {r} ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ: {e}. ಇದು ಯಾವ ವಿಧದ ಕ್ರಿಯೆ, ಎಷ್ಟು {p} ಉಂಟಾಗುತ್ತದೆ?",
  "s1a":"ವಿಧ: {t} ({pt})",
  "q2":"ಇದು ಯಾವ ವಿಧದ ಕ್ರಿಯೆ? {e}",
  "pt.comb":"ಎರಡು ವಸ್ತುಗಳು ಸೇರಿ ಒಂದು ಉತ್ಪನ್ನ: A + B → AB.","pt.dec":"ಒಂದು ವಸ್ತು ಸರಳ ವಸ್ತುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ: AB → A + B.","pt.disp":"ಒಂದು ಧಾತು ಸಂಯುಕ್ತದಲ್ಲಿ ಇನ್ನೊಂದರ ಸ್ಥಾನ ಪಡೆಯುತ್ತದೆ: A + BC → AC + B.",
  "pt.dbl":"ಎರಡು ಸಂಯುಕ್ತಗಳು ಜೊತೆಗಾರರನ್ನು ಬದಲಿಸುತ್ತವೆ: AB + CD → AD + CB.","pt.burn":"ಇಂಧನ ಆಮ್ಲಜನಕದಲ್ಲಿ ಉರಿದು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು ಕೊಡುತ್ತದೆ.","pt.neut":"ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಲವಣ ಮತ್ತು ನೀರು ಕೊಡುತ್ತವೆ.",
  "s2b":"ಆದ್ದರಿಂದ ಇದು {t} ಕ್ರಿಯೆ.",
  "q3":"{s} ಅನ್ನು ಯಾವ ಶಕ್ತಿ ಒಡೆಯುತ್ತದೆ: ಶಾಖ, ವಿದ್ಯುತ್ ಅಥವಾ ಬೆಳಕು?",
  "b1":"ಸುಣ್ಣದ ಕಲ್ಲನ್ನು ಗೂಡಿನಲ್ಲಿ ಕಾಯಿಸಿ ಸುಟ್ಟ ಸುಣ್ಣ ಮಾಡುತ್ತಾರೆ.","b2":"ಹಸಿರು ಫೆರಸ್ ಸಲ್ಫೇಟ್ ಹರಳುಗಳನ್ನು ಕಾಯಿಸಿದರೆ ಕಂದು ಘನ ಮತ್ತು ಉರಿಯುವ ಗಂಧಕದ ವಾಸನೆಯ ಅನಿಲಗಳು ಬರುತ್ತವೆ.","b3":"ನೀರಿನಲ್ಲಿ ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಜಲಜನಕ ಮತ್ತು ಆಮ್ಲಜನಕ ಕೊಡುತ್ತದೆ.",
  "b4":"ಕರಗಿದ ಉಪ್ಪನ್ನು ವಿದ್ಯುತ್ತಿನಿಂದ ಸೋಡಿಯಂ ಲೋಹ ಮತ್ತು ಕ್ಲೋರಿನ್ ಆಗಿ ಒಡೆಯುತ್ತಾರೆ.","b5":"ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್ ಬಿಸಿಲಿನಲ್ಲಿ ಬೂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತದೆ.","b6":"ಫೋಟೋ ಫಿಲ್ಮಿನ ಸಿಲ್ವರ್ ಬ್ರೋಮೈಡ್ ಬೆಳಕಿನಲ್ಲಿ ಕಪ್ಪಾಗುತ್ತದೆ.",
  "s3b":"ಆದ್ದರಿಂದ ಶಕ್ತಿ: {e}",
  "q4":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಸುಣ್ಣದ ಕಲ್ಲು (CaCO₃) ಕಾಯಿಸಲಾಗುತ್ತದೆ. {m} g ಯಿಂದ ಎಷ್ಟು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಹೊರಬರುತ್ತದೆ?",
  "q5":"{x} ಪಟ್ಟಿ ತಾಮ್ರದ ಸಲ್ಫೇಟ್ ದ್ರಾವಣದಿಂದ ತಾಮ್ರವನ್ನು ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆಯೇ?",
  "s5y":"ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ {x} ತಾಮ್ರಕ್ಕಿಂತ ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ.","s5n":"ಕ್ರಿಯಾಶೀಲತೆಯ ಶ್ರೇಣಿಯಲ್ಲಿ {x} ತಾಮ್ರಕ್ಕಿಂತ ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ.",
  "a5y":"ಹೌದು: ತಾಮ್ರ ಹೊರಬರುತ್ತದೆ","a5n":"ಕ್ರಿಯೆ ಇಲ್ಲ"
 }
},
kw:{
  en:{rb:[],law:["types of reaction","type of reaction","types of chemical reaction","combination reaction","decomposition reaction","displacement reaction","double displacement","precipitation reaction","rancidity"],
    ex:{whitewash:["quicklime","whitewash","calcium oxide","slaked lime"],kiln:["lime kiln","kiln","limestone"],water:["electrolysis of water","splitting water"],photo:["silver chloride","silver bromide","grey in sunlight","darkens in light"],nail:["nail turns brown","nail in blue"],ppt:["barium chloride","sodium sulphate","sodium sulfate","white precipitate"],stove:["gas stove","stove"]},
    param:{m:["mass"]}},
  es:{rb:["reacción de combinación","reacción de descomposición","doble desplazamiento"],law:["tipos de reacci","combinación","descomposición","desplazamiento","precipitación"],
    ex:{whitewash:["cal viva","encalar","óxido de calcio"],kiln:["horno de cal","caliza"],water:["electrólisis del agua"],photo:["cloruro de plata","bromuro de plata"],nail:["clavo se vuelve marrón"],ppt:["cloruro de bario","sulfato de sodio","precipitado blanco"],stove:["estufa de gas","metano"]},
    param:{}},
  hi:{rb:["संयोजन अभिक्रिया","वियोजन अभिक्रिया","द्वि-विस्थापन","अभिक्रियाओं के प्रकार"],law:["संयोजन","वियोजन","विस्थापन","अवक्षेप","विकृतगंधिता"],
    ex:{whitewash:["बिना बुझा चूना","सफ़ेदी","सफेदी"],kiln:["भट्ठा","चूना पत्थर"],water:["पानी का विद्युत अपघटन","विद्युत अपघटन"],photo:["सिल्वर क्लोराइड","सिल्वर ब्रोमाइड"],nail:["कील भूरी"],ppt:["बेरियम क्लोराइड","सोडियम सल्फेट","सफ़ेद अवक्षेप"],stove:["गैस चूल्हा","मीथेन"]},
    param:{}},
  te:{rb:["సంయోగ చర్య","వియోగ చర్య","ద్వంద్వ స్థానభ్రంశ","చర్యల రకాలు"],law:["సంయోగ","వియోగ","స్థానభ్రంశ","అవక్షేప","ముక్కిపోవ"],
    ex:{whitewash:["పొడి సున్నం","సున్నం వేయ"],kiln:["సున్నపు బట్టీ","సున్నపురాయి"],water:["విద్యుద్విశ్లేషణ"],photo:["సిల్వర్ క్లోరైడ్","సిల్వర్ బ్రోమైడ్"],nail:["మేకు గోధుమ"],ppt:["బేరియం క్లోరైడ్","సోడియం సల్ఫేట్","తెల్లని అవక్షేపం"],stove:["గ్యాస్ పొయ్యి","మీథేన్"]},
    param:{}},
  ta:{rb:["சேர்க்கை வினை","சிதைவு வினை","இரட்டை இடப்பெயர்ச்சி","வினைகளின் வகைகள்"],law:["சேர்க்கை","சிதைவு","இடப்பெயர்ச்சி","வீழ்படிவு","காரல்"],
    ex:{whitewash:["சுட்ட சுண்ணாம்பு","வெள்ளையடி"],kiln:["சுண்ணாம்புச் சூளை","சுண்ணாம்புக்கல்"],water:["நீரின் மின்னாற்பகுப்பு","மின்னாற்பகுப்பு"],photo:["சில்வர் குளோரைடு","சில்வர் புரோமைடு"],nail:["ஆணி பழுப்பா"],ppt:["பேரியம் குளோரைடு","சோடியம் சல்பேட்","வெள்ளை வீழ்படிவு"],stove:["எரிவாயு அடுப்பு","மீத்தேன்"]},
    param:{}},
  kn:{rb:["ಸಂಯೋಗ ಕ್ರಿಯೆ","ವಿಭಜನೆ ಕ್ರಿಯೆ","ದ್ವಿ ಸ್ಥಾನಪಲ್ಲಟ","ಕ್ರಿಯೆಗಳ ವಿಧಗಳು"],law:["ಸಂಯೋಗ","ವಿಭಜನೆ","ಸ್ಥಾನಪಲ್ಲಟ","ಅವಕ್ಷೇಪ","ಕಮಟು"],
    ex:{whitewash:["ಸುಟ್ಟ ಸುಣ್ಣ","ಸುಣ್ಣ ಬಳಿ"],kiln:["ಸುಣ್ಣದ ಗೂಡು","ಸುಣ್ಣದ ಕಲ್ಲು"],water:["ನೀರಿನ ವಿದ್ಯುದ್ವಿಭಜನೆ","ವಿದ್ಯುದ್ವಿಭಜನೆ"],photo:["ಸಿಲ್ವರ್ ಕ್ಲೋರೈಡ್","ಸಿಲ್ವರ್ ಬ್ರೋಮೈಡ್"],nail:["ಮೊಳೆ ಕಂದು"],ppt:["ಬೇರಿಯಂ ಕ್ಲೋರೈಡ್","ಸೋಡಿಯಂ ಸಲ್ಫೇಟ್","ಬಿಳಿ ಅವಕ್ಷೇಪ"],stove:["ಅನಿಲದ ಒಲೆ","ಮೀಥೇನ್"]},
    param:{}}
}
}));
})(window.TB);
