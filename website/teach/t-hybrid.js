// Hybridisation (sp, sp², sp³) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='hybrid', tx=TB.tr(ID);
const J='⁠', BECL='Be'+J+'Cl₂';   // word joiner: a formula, not an English word
// central atom: one s + k p orbitals mix into k+1 hybrids; σ = bonded partners, lp = lone pairs, pi = π bonds made by the unmixed p orbitals
const M={
  'CH₄':{key:'ch4',c:'C',k:3,sg:4,pi:0,lp:0,ang:'109.5°',sh:'tet',o:['H','H','H','H']},
  'C₂H₄':{key:'c2h4',c:'C',k:2,sg:3,pi:1,lp:0,ang:'120°',sh:'tp',o:['C','H','H']},
  'C₂H₂':{key:'c2h2',c:'C',k:1,sg:2,pi:2,lp:0,ang:'180°',sh:'lin',o:['C','H']},
  '💎 C':{key:'dia',c:'C',k:3,sg:4,pi:0,lp:0,ang:'109.5°',sh:'net',o:['C','C','C','C']},
  '✏️ C':{key:'gra',c:'C',k:2,sg:3,pi:1,lp:0,ang:'120°',sh:'layer',o:['C','C','C']},
  'NH₃':{key:'nh3',c:'N',k:3,sg:3,pi:0,lp:1,ang:'107°',sh:'pyr',o:['H','H','H']},
  'H₂O':{key:'h2o',c:'O',k:3,sg:2,pi:0,lp:2,ang:'104.5°',sh:'bent',o:['H','H']},
  'BF₃':{key:'bf3',c:'B',k:2,sg:3,pi:0,lp:0,ang:'120°',sh:'tp',o:['F','F','F']},
  [BECL]:{key:'becl',c:'Be',k:1,sg:2,pi:0,lp:0,ang:'180°',sh:'lin',o:['Cl','Cl']},
  'CO₂':{key:'co2',c:'C',k:1,sg:2,pi:2,lp:0,ang:'180°',sh:'lin',o:['O','O']}
};
const MOLS=Object.keys(M), VE={C:4,N:5,O:6,B:3,Be:2};
const HY=['','sp','sp²','sp³'];
const DIR={3:[[0,1,0],[0.943,-0.333,0],[-0.471,-0.333,0.816],[-0.471,-0.333,-0.816]],2:[[0.866,-0.5,0],[-0.866,-0.5,0],[0,1,0]],1:[[1,0,0],[-1,0,0]]};
const PDIR={2:[[0,0,1]],1:[[0,1,0],[0,0,1]]};
const COL={H:'#eceff1',C:'#455a64',O:'#e53935',N:'#3949ab',Cl:'#43a047',F:'#9ccc65',B:'#f48fb1',Be:'#9e9e9e'};
function calc(p){ const f=M[p.m]?p.m:'CH₄', m=M[f], h=m.k+1;
  return {f,m,k:m.k,h,hyb:HY[m.k],u:3-m.k,s:100/h,pc:100*m.k/h,sg:m.sg,pi:m.pi,lp:m.lp,ang:m.ang,sh:m.sh,c:m.c,ve:VE[m.c]}; }
const nm=r=>r.m.key==='dia'||r.m.key==='gra'?tx('mol.'+r.m.key):r.f;
const Q3=[['C₂H₆','CH₃−CH₃',7,0,0],['C₂H₄','CH₂=CH₂',4,1,0],['C₂H₂','HC≡CH',2,0,1],['C₃H₆','CH₂=CH−CH₃',7,1,0],['C₃H₄','HC≡C−CH₃',5,0,1],['C₄H₆','CH₂=CH−CH=CH₂',7,2,0],['C₆H₆','⬡ C₆H₆',9,3,0]];
TB.topic({
id:ID, subj:'chem', ord:62, short:"sp · sp² · sp³",
hint:[],
route:[{re:'hybridi[sz]|hybrid orbital|\\bsp\\s?[23²³]?\\s?(hybrid|orbital|carbon)|\\bsp[²³23](?![a-z0-9])|s[- ]character|sigma and pi|σ and π|pi bonds?|sigma bonds?|hibridaci|orbitales? h[ií]brido|enlaces? pi\\b|enlaces? sigma|car[aá]cter s\\b', kw:'hy', s:16}],   // beats VSEPR's "bond angle / methane", Allotropes' "graphite / diamond" and Bonding
formula:'1 s + k p → (k + 1) spᵏ · s character = 1 ÷ (k + 1)',
params:{ m:{l:'p.m',choice:MOLS} },
examples:[
  {id:'gas',set:{m:'CH₄'}},
  {id:'fruit',set:{m:'C₂H₄'}},
  {id:'weld',set:{m:'C₂H₂'}},
  {id:'carbon',set:{m:'💎 C'}}
],
calc,
vals(p,r,ex){ return [[tx('p.m'),nm(r)],[tx('v.c'),r.c],[tx('v.hyb'),r.hyb],[tx('v.h'),String(r.h)],[tx('v.u'),String(r.u)],[tx('v.ang'),r.ang],[tx('v.sh'),tx('sh.'+r.sh)],
  [tx('v.s'),fmt(r.s,1)+' %'],[tx('v.sg'),String(r.sg)],[tx('v.pi'),String(r.pi)],[tx('v.lp'),String(r.lp)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], key=r.m.key, home={gas:['ch4'],fruit:['c2h4'],weld:['c2h2'],carbon:['dia','gra']}[ex.id]||[], net=key==='dia'||key==='gra', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names and numbers are filled in with {placeholders}.
  const st=['gas','fruit','weld','carbon'].includes(ex.id)&&home.includes(key)?S('st.'+ex.id)+' ':'', v={m:nm(r),c:r.c,k:r.k,h:r.h,hyb:r.hyb,ang:r.ang,u:r.u,pi:r.pi,shape:tx('sh.'+r.sh)};
  out.push(st+S(net?'boardNet':key==='c2h4'||key==='c2h2'?'boardTwo':'boardMid',v));
  out.push(S('mix'));
  out.push(S(r.k>1?'hybN':'hyb1',v)+' '+(r.lp?S('tetra'):S('point',Object.assign({}, v, {shape:S('sh.'+r.sh)}))));
  if(r.lp) out.push(S(r.lp===1?'lp1':'lp2',v));
  else if(r.pi) out.push(S(key==='gra'?'piGra':key==='co2'?'piCo2':r.pi===2?'pi2':'pi1',v));
  else if(r.u) out.push(S(r.u>1?'emptyN':'empty1',v));
  else out.push(S(key==='dia'?'dia':'single'));
  out.push(S(r.lp?'try2':'try'));
  return out; },
talk(p,r,ex){ const b=tx('t2',{ang:r.ang,sh:tx('sh.'+r.sh),s:fmt(r.s,1)})+(r.lp?' '+tx('t2lp',{lp:r.lp}):'')+(r.pi?' '+tx('t2pi',{pi:r.pi}):r.u?' '+tx('t2e'):'');
  return [tx('t1',{f:nm(r),c:r.c,k:r.k,h:r.h,hyb:r.hyb,u:r.u}),b,tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1), gg=g*g*(3-2*g);
  c.fillStyle=THEME.panel; rr(c,16,16,300,372,14); c.fill(); rr(c,330,16,390,372,14); c.fill(); rr(c,734,16,210,372,14); c.fill();
  c.textBaseline='middle';
  // 1) orbital boxes: ground state → hybrids (+ unmixed p)
  label(c,tx('c.mix',{c:r.c}),166,36,THEME.ink,15);
  const box=(x,y,e,col,on)=>{ c.globalAlpha=on==null?1:on; c.strokeStyle=col; c.lineWidth=2.5; c.strokeRect(x,y,26,28); c.font='900 16px '+CF; c.textAlign='center';
    if(e>0){ c.fillStyle=THEME.vel; c.fillText('↑',x+(e>1?8:13),y+15); } if(e>1){ c.fillStyle=THEME.force; c.fillText('↓',x+18,y+15); } c.globalAlpha=1; };
  // ground: 2s² then 2p by Hund's rule (Be, B, C, N, O)
  const ve=r.ve, es=Math.min(2,ve), ep=ve-es, pe=[0,0,0]; for(let i=0;i<ep;i++) pe[i%3]++;
  c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.textAlign='left'; c.fillText('2p',30,120); c.fillText('2s',30,250);
  [0,1,2].forEach(i=>box(56+i*28,106,pe[i],THEME.muted)); box(84,236,es,THEME.muted);
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(150,180); c.lineTo(150+30*gg,180); c.stroke(); if(gg>0.9){ c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(186,180); c.lineTo(176,173); c.lineTo(176,187); c.fill(); }
  // after: k+1 hybrids at the middle level, unmixed p above
  const hy=[]; for(let i=0;i<r.h;i++) hy.push(i<r.lp?2:1); const pp=[]; for(let i=0;i<r.u;i++) pp.push(i<r.pi?1:0);
  hy.forEach((e,i)=>box(194+i*28,190,e,THEME.gold,gg)); pp.forEach((e,i)=>box(194+i*28,106,e,THEME.good,gg));
  c.globalAlpha=gg; c.fillStyle=THEME.gold; c.font='900 15px '+CF; c.textAlign='left'; c.fillText(r.hyb+' × '+r.h,194,240); if(r.u){ c.fillStyle=THEME.good; c.fillText('p × '+r.u,194+r.u*28+6,120); } c.globalAlpha=1;
  label(c,tx('c.ene'),40,300,THEME.muted,12,'left');
  label(c,tx('c.s',{s:fmt(r.s,1)}),166,342,THEME.gold,15); label(c,tx('c.e',{n:ve}),166,370,THEME.muted,13);
  // 2) the molecule: hybrid lobes to partner atoms, lone pairs, π lobes; gently turning
  label(c,nm(r)+' · '+tx('sh.'+r.sh),525,36,THEME.ink,15);
  const cx=525, cy=206, R=128, a=0.6*Math.sin(t*0.5)+(r.k===1?0.5:0.35), tb=0.25;
  const P=v=>{ const x=v[0]*Math.cos(a)+v[2]*Math.sin(a), z=-v[0]*Math.sin(a)+v[2]*Math.cos(a), y=v[1]*Math.cos(tb)-z*Math.sin(tb), d=v[1]*Math.sin(tb)+z*Math.cos(tb); return [x,y,d]; };
  const dirs=DIR[r.k].map(P), items=dirs.map((v,i)=>({v,i,lp:i>=r.sg}));
  items.sort((A,B)=>A.v[2]-B.v[2]);
  const pl=(PDIR[r.k]||[]).slice(0,r.u).map(P);
  const pLobe=(v,i)=>{ [1,-1].forEach(s=>{ const L=56*gg, ang=Math.atan2(-v[1]*s,v[0]*s); c.save(); c.translate(cx,cy); c.rotate(ang); c.fillStyle=i<r.pi?(s>0?'rgba(61,220,151,0.5)':'rgba(61,220,151,0.3)'):'rgba(154,163,212,0.25)';
    c.beginPath(); c.ellipse(L*0.55*Math.max(0.35,Math.hypot(v[0],v[1])),0,L*0.55*Math.max(0.35,Math.hypot(v[0],v[1])),15,0,0,7); c.fill(); c.restore(); }); };
  pl.forEach((v,i)=>{ if(v[2]<0) pLobe(v,i); });
  const draw1=it=>{ const [x,y]=it.v, X=cx+R*x*gg+R*x*(1-gg)*0.5, Y=cy-R*y*gg-R*y*(1-gg)*0.5, ang=Math.atan2(Y-cy,X-cx), L=Math.hypot(X-cx,Y-cy)||1;
    c.save(); c.translate(cx,cy); c.rotate(ang); c.fillStyle=it.lp?'rgba(255,201,77,0.45)':'rgba(57,208,255,0.42)'; c.beginPath(); c.ellipse(L*0.36,0,L*0.36,it.lp?18:13,0,0,7); c.fill(); c.restore();
    if(it.lp){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx+(X-cx)*0.62-4*Math.sin(ang),cy+(Y-cy)*0.62+4*Math.cos(ang),4,0,7); c.arc(cx+(X-cx)*0.62+4*Math.sin(ang),cy+(Y-cy)*0.62-4*Math.cos(ang),4,0,7); c.fill(); return; }
    const o=r.m.o[it.i]||'H', rad=o==='H'?15:20; c.fillStyle=COL[o]||'#90a4ae'; c.beginPath(); c.arc(X,Y,rad,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1.5; c.stroke();
    c.fillStyle=['H','F','Be'].includes(o)?'#263238':'#fff'; c.font='900 13px '+CF; c.textAlign='center'; c.fillText(o,X,Y+1); };
  items.filter(it=>it.v[2]<0).forEach(draw1);
  c.fillStyle=COL[r.c]||'#90a4ae'; c.beginPath(); c.arc(cx,cy,24,0,7); c.fill(); c.fillStyle=['B','Be'].includes(r.c)?'#263238':'#fff'; c.font='900 16px '+CF; c.textAlign='center'; c.fillText(r.c,cx,cy+1);
  items.filter(it=>it.v[2]>=0).forEach(draw1); pl.forEach((v,i)=>{ if(v[2]>=0) pLobe(v,i); });
  { const A=P(DIR[r.k][0]), B=P(DIR[r.k][1]); let a1=Math.atan2(-A[1],A[0]), a2=Math.atan2(-B[1],B[0]); let d=a2-a1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
    c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,44,a1,a1+d*gg,d<0); c.stroke(); const mid=a1+d/2; label(c,r.ang,cx+80*Math.cos(mid),cy+80*Math.sin(mid),THEME.good,15); }
  if(r.pi) label(c,'π × '+r.pi,370,366,THEME.good,14,'left'); if(r.lp) label(c,tx('c.lp')+' × '+r.lp,700,366,THEME.gold,14,'right');
  // 3) the everyday setting
  const X0=839;
  if(ex.id==='gas'){ c.fillStyle='#424242'; rr(c,X0-80,262,160,20,6); c.fill(); for(let k=0;k<8;k++){ const x=X0-63+k*18, h=30+10*Math.sin(t*9+k*1.7); c.fillStyle='rgba(66,165,245,0.85)'; c.beginPath(); c.moveTo(x-7,262); c.quadraticCurveTo(x,262-h*1.4,x+7,262); c.fill(); }
    c.fillStyle='#8d6e63'; rr(c,X0-50,120,100,70,10); c.fill(); c.fillStyle='#6d4c41'; c.fillRect(X0-56,114,112,10); }
  else if(ex.id==='fruit'){ const rip=0.5+0.5*Math.sin(t*0.8); for(let k=0;k<3;k++){ const x=X0-50+k*48; c.save(); c.translate(x,200); c.rotate(-0.4+k*0.3);
      c.fillStyle=k===1?'#fdd835':'rgb('+Math.round(124+130*rip)+','+Math.round(179+40*rip)+',66)'; c.beginPath(); c.ellipse(0,0,14,46,0,0,7); c.fill(); c.fillStyle='#5d4037'; c.fillRect(-3,-52,6,10); c.restore(); }
    for(let k=0;k<5;k++){ const ph=(t*0.5+k/5)%1; c.globalAlpha=1-ph; c.fillStyle=THEME.good; c.beginPath(); c.arc(X0-10+k*8,170-ph*90,4,0,7); c.fill(); } c.globalAlpha=1; }
  else if(ex.id==='weld'){ c.fillStyle='#546e7a'; c.save(); c.translate(X0-40,230); c.rotate(-0.5); rr(c,-60,-8,90,16,6); c.fill(); c.restore();
    const fl=34+8*Math.sin(t*20); c.fillStyle='rgba(129,212,250,0.9)'; c.beginPath(); c.moveTo(X0-14,214); c.lineTo(X0-14+fl,214+fl*0.55); c.lineTo(X0-4,206); c.fill();
    c.fillStyle='#90a4ae'; c.fillRect(X0-60,292,140,14); for(let k=0;k<10;k++){ const ph=(t*1.5+k*0.13)%1, an=-0.3-k*0.25; c.fillStyle='#ffca28'; c.beginPath(); c.arc(X0+20+ph*60*Math.cos(an),272+ph*60*Math.sin(an)+ph*ph*40,2.5,0,7); c.fill(); } }
  else { c.save(); c.translate(X0-40,210); c.rotate(-0.6); c.fillStyle='#fbc02d'; c.fillRect(-60,-9,110,18); c.fillStyle='#ffe0b2'; c.beginPath(); c.moveTo(50,-9); c.lineTo(74,0); c.lineTo(50,9); c.fill(); c.fillStyle='#37474f'; c.beginPath(); c.moveTo(66,-3); c.lineTo(74,0); c.lineTo(66,3); c.fill(); c.restore();
    const sp=0.5+0.5*Math.sin(t*3); c.fillStyle='rgba(178,235,242,0.9)'; c.beginPath(); c.moveTo(X0+40,150); c.lineTo(X0+70,170); c.lineTo(X0+40,220); c.lineTo(X0+10,170); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke();
    c.fillStyle='rgba(255,255,255,'+sp+')'; c.beginPath(); c.arc(X0+52,160,4,0,7); c.fill(); }
  label(c,tx('c.'+ex.id),X0,366,THEME.ink,13);
  // 4) cards
  const cards=[[tx('v.hyb'),r.hyb],[tx('v.ang'),r.ang],[tx('v.s'),fmt(r.s,1)+' %'],[tx('c.bonds'),'σ '+r.sg+' · π '+r.pi]];
  cards.forEach(([A,B],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(A,x+110,430,205); c.fillStyle=i===0?THEME.gold:THEME.ink; c.font='900 26px '+CF; c.fillText(B,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f:nm(r),c:r.c}),steps:[tx('s1a',{c:r.c,sg:r.sg,lp:r.lp,h:r.h,hyb:r.hyb}),tx('s1b',{h:r.h,ang:r.ang,s:fmt(r.s,1)}),tx('s1c',{u:r.u,pi:r.pi})],
    ans:tx('a1',{hyb:r.hyb,ang:r.ang,s:fmt(r.s,1),sg:r.sg,pi:r.pi})};
  const [sg2,lp2]=pick([[4,0],[3,1],[2,2],[3,0],[2,1],[2,0]]), h2=sg2+lp2, an2=['','','180°','120°','109.5°'][h2];
  const q2={q:tx('q2',{sg:sg2,lp:lp2}),steps:[tx('s2a',{sg:sg2,lp:lp2,h:h2}),tx('s2b',{h:h2,hyb:HY[h2-1],ang:an2})],ans:HY[h2-1]+', '+an2};
  const [f3,st3,s3,d3,t3]=pick(Q3), sg3=s3+d3+t3, pi3=d3+2*t3;
  const q3={q:tx('q3',{f:f3,st:st3}),steps:[tx('s3a'),tx('s3b',{s:s3,d:d3,t:t3}),`σ = ${s3} + ${d3} + ${t3} = ${sg3} · π = ${d3} × 1 + ${t3} × 2 = ${pi3}`],ans:'σ = '+sg3+', π = '+pi3};
  const k4=pick([1,2,3]), h4=k4+1;
  const q4={q:tx('q4',{hyb:HY[k4]}),steps:[tx('s4a',{hyb:HY[k4],k:k4,h:h4}),`s = 1 ÷ ${h4} = ${fmt(100/h4,1)} % · p = ${k4} ÷ ${h4} = ${fmt(100*k4/h4,1)} %`],ans:tx('a4',{s:fmt(100/h4,1),p:fmt(100*k4/h4,1)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  MOLS.forEach(f=>{ (KW['m'+M[f].key]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(!best||i<best[2]||(i===best[2]&&w.length>best[1].length))) best=[f,w,i]; }); });
  if(best) setP('m',best[0],tx('p.m')+': '+(M[best[0]].key==='dia'||M[best[0]].key==='gra'?tx('mol.'+M[best[0]].key):best[0]));
  nums.forEach(n=>{ if(n.kind==='angle'||(!n.kind&&[2,3].includes(n.v))) n.kind='used'; }); },
tests:[
  ["en","hybridisation of carbon in methane from a gas stove: sp3","gas",{"m":"CH₄"}],
  ["en","ethene ripening bananas: sp2 carbon with one pi bond","fruit",{"m":"C₂H₄"}],
  ["en","ethyne in a welding torch: sp hybrid orbitals, sigma and pi bonds","weld",{"m":"C₂H₂"}],
  ["en","graphite vs diamond: hybridisation of carbon in graphite","carbon",{"m":"✏️ C"}],
  ["en","hybridisation of carbon in diamond","carbon",{"m":"💎 C"}],
  ["es","hibridación del carbono en el metano de la cocina de gas","gas",{"m":"CH₄"}],
  ["es","etino del soplete de soldadura: hibridación sp, enlaces sigma y pi","weld",{"m":"C₂H₂"}],
  ["hi","पकते केले और एथीन: कार्बन का sp² संकरण","fruit",{"m":"C₂H₄"}],
  ["hi","हीरा और ग्रेफाइट: हीरे में कार्बन का संकरण","carbon",{"m":"💎 C"}],
  ["te","వెల్డింగ్ టార్చ్‌లో ఈథైన్: sp సంకరీకరణం","weld",{"m":"C₂H₂"}],
  ["te","గ్యాస్ స్టవ్ మీథేన్‌లో కార్బన్ సంకరీకరణం","gas",{"m":"CH₄"}],
  ["ta","கிராஃபைட், வைரம்: கிராஃபைட்டில் கார்பனின் இனக்கலப்பு","carbon",{"m":"✏️ C"}],
  ["ta","பழம் பழுக்க ஈத்தீன்: sp² இனக்கலப்பு","fruit",{"m":"C₂H₄"}],
  ["kn","ಗ್ಯಾಸ್ ಸ್ಟೌವ್ ಮೀಥೇನ್‌ನಲ್ಲಿ ಕಾರ್ಬನ್ ಸಂಕರಣ","gas",{"m":"CH₄"}],
  ["kn","ವೆಲ್ಡಿಂಗ್ ಟಾರ್ಚ್‌ನ ಈಥೈನ್: sp ಸಂಕರಣ","weld",{"m":"C₂H₂"}]
],
i18n:{
 en:{
   "sw.st.gas":"Methane is the gas that burns in a gas stove.","sw.st.fruit":"Ripe fruit gives off ethene gas, which makes other fruit ripen.","sw.st.weld":"A welding torch burns ethyne, hot enough to melt steel.","sw.st.carbon":"Diamond and pencil \"lead\" (graphite) are both pure carbon, yet one is hard and one is soft.","sw.boardNet":"The board shows <b>{m}</b>; we look at one carbon atom.","sw.boardTwo":"The board shows <b>{m}</b>; we look at one of its two carbon atoms.","sw.boardMid":"The board shows <b>{m}</b>; we look at its middle atom, {c}.","sw.mix":"Before bonding, the atom <b>mixes</b> its electron clouds (orbitals) into equal new ones called hybrids. The hybrids push apart as far as they can, and that sets the shape.","sw.hyb1":"{c} mixes 1 s cloud + {k} p cloud = {h} hybrids, called <b>{hyb}</b>.","sw.hybN":"{c} mixes 1 s cloud + {k} p clouds = {h} hybrids, called <b>{hyb}</b>.","sw.tetra":"They point to the corners of a tetrahedron, about 109.5° apart.","sw.point":"They point {ang} apart: {shape}.","sw.sh.tet":"a tetrahedron (a pyramid with a triangle base)","sw.sh.tp":"a flat triangle","sw.sh.lin":"a straight line","sw.sh.net":"a 3-D net of tetrahedra","sw.sh.layer":"flat layers of hexagons","sw.lp1":"One hybrid holds a <b>lone pair</b> (2 electrons not in a bond), which pushes harder, so the bond angle squeezes to {ang}: a {shape} molecule.","sw.lp2":"Two hybrids each hold a <b>lone pair</b> (2 electrons not in a bond), which pushes harder, so the bond angle squeezes to {ang}: a {shape} molecule.","sw.piGra":"The leftover p cloud overlaps side by side and makes an extra bond (a π bond): its electrons move along the layers, so graphite conducts and its layers slide.","sw.piCo2":"The {u} leftover p clouds overlap side by side and make {pi} extra bonds (π bonds): two double bonds to the oxygens.","sw.pi1":"The leftover p cloud overlaps side by side and makes an extra bond (a π bond): that is the double bond.","sw.pi2":"The {u} leftover p clouds overlap side by side and make {pi} extra bonds (π bonds): that is the triple bond.","sw.empty1":"The leftover p cloud stays empty, so there are only single bonds.","sw.emptyN":"The {u} leftover p clouds stay empty, so there are only single bonds.","sw.dia":"Every carbon bonds to 4 others in a rigid 3-D net, so diamond is the hardest natural material.","sw.single":"All four bonds are single and equal, so methane is very stable.","sw.try":"Try it: pick NH₃, then H₂O, and watch lone pairs squeeze the angle.","sw.try2":"Try it: pick CH₄ and see the angle open back to 109.5°.",
  "name":"Hybridisation (sp, sp², sp³)",
  "fsub":"the central atom mixes one s and k p orbitals into k + 1 equal hybrids that point as far apart as possible: sp 180°, sp² 120°, sp³ 109.5°",
  "idea":"Before bonding, an atom such as carbon mixes its 2s orbital with one, two or three 2p orbitals to make equal hybrid orbitals. The hybrids push apart, which sets the bond angles: sp gives a line, sp² a flat triangle, sp³ a tetrahedron. Hybrids form σ bonds or hold lone pairs; the p orbitals left over overlap side-on to make π bonds.",
  "p.m":"molecule",
  "ex.gas":"🔥 Methane in a gas stove","ex.fruit":"🍌 Ethene ripening fruit","ex.weld":"🔧 Ethyne in a welding torch","ex.carbon":"💎 Graphite vs diamond",
  "mol.dia":"diamond (C)","mol.gra":"graphite (C)",
  "sh.tet":"tetrahedral","sh.tp":"trigonal planar","sh.lin":"linear","sh.pyr":"pyramidal","sh.bent":"bent","sh.net":"3-D network of tetrahedra","sh.layer":"flat hexagonal layers",
  "v.c":"central atom","v.hyb":"hybridisation","v.h":"hybrid orbitals","v.u":"unmixed p orbitals","v.ang":"bond angle","v.sh":"shape","v.s":"s character","v.sg":"σ bonds on the atom","v.pi":"π bonds on the atom","v.lp":"lone pairs",
  "t1":"{f}: the central {c} atom mixes one s and {k} p orbital(s) into {h} equal {hyb} hybrids, leaving {u} p orbital(s) unmixed.",
  "t2":"The hybrids point as far apart as they can: {ang}, a {sh} shape. Each hybrid has {s} % s character.",
  "t2lp":"{lp} hybrid(s) hold a lone pair, which squeezes the bond angle.",
  "t2pi":"The unmixed p orbitals overlap side-on to make {pi} π bond(s).",
  "t2e":"The unmixed p orbital(s) stay empty.",
  "t3":"Ask: why is the C≡C bond in ethyne shorter and stronger than C=C in ethene? (More s character holds the electrons closer, and two π bonds add to the σ bond.)",
  "t4.gas":"Methane is the main gas in natural gas (CNG) and biogas. Its carbon is sp³: four equal C–H bonds at 109.5°, all σ bonds, so methane is a very stable fuel.",
  "t4.fruit":"Ethene (ethylene) is a plant hormone given off by ripe fruit, so a ripe banana kept with unripe ones makes them ripen faster. Its C=C double bond is one σ bond plus one π bond.",
  "t4.weld":"Ethyne (acetylene) burns in oxygen at about 3100 °C, hot enough to weld steel. Each carbon is sp: a straight H–C≡C–H molecule with one σ and two π bonds between the carbons.",
  "t4.carbon":"In diamond every carbon is sp³ and bonded to four others in a rigid 3-D network: the hardest natural material. In graphite every carbon is sp² in flat layers; the spare p electrons move along the layers, so graphite conducts and its layers slide (pencil lead).",
  "c.mix":"orbitals of {c}: before → after","c.ene":"energy ↑","c.s":"s character {s} %","c.e":"{n} outer electrons","c.lp":"lone pair","c.bonds":"bonds on the atom",
  "c.gas":"gas stove","c.fruit":"ripening fruit","c.weld":"welding torch","c.carbon":"pencil and diamond",
  "q1":"On the board: {f}. What is the hybridisation of the central {c} atom, the bond angle and the % s character? How many σ and π bonds does that atom form?",
  "s1a":"σ bonds + lone pairs on {c} = {sg} + {lp} = {h} → {hyb}",
  "s1b":"{h} hybrids → {ang}; s character = 1 ÷ {h} = {s} %",
  "s1c":"unmixed p orbitals: {u} → π bonds: {pi}",
  "a1":"{hyb}, {ang}, {s} % s · σ {sg}, π {pi}",
  "q2":"A central atom forms {sg} σ bonds and has {lp} lone pair(s). What is its hybridisation, and the ideal angle between its hybrids?",
  "s2a":"steric number = σ bonds + lone pairs = {sg} + {lp} = {h}",
  "s2b":"{h} hybrids → {hyb} → {ang}",
  "q3":"How many σ and π bonds are there in {f} ({st})?",
  "s3a":"single bond = 1 σ · double = 1 σ + 1 π · triple = 1 σ + 2 π",
  "s3b":"count: {s} single, {d} double, {t} triple bonds",
  "q4":"What percentage s character and p character does an {hyb} hybrid orbital have?",
  "s4a":"{hyb}: 1 s + {k} p orbitals mix into {h} hybrids",
  "a4":"s {s} %, p {p} %"
 },
 es:{
   "sw.st.gas":"El metano es el gas que arde en una cocina de gas.","sw.st.fruit":"La fruta madura desprende gas eteno, que hace madurar a otras frutas.","sw.st.weld":"Un soplete de soldar quema etino, tan caliente que funde el acero.","sw.st.carbon":"El diamante y la \"mina\" del lápiz (grafito) son carbono puro, pero uno es duro y el otro blando.","sw.boardNet":"El tablero muestra <b>{m}</b>; miramos un átomo de carbono.","sw.boardTwo":"El tablero muestra <b>{m}</b>; miramos uno de sus dos átomos de carbono.","sw.boardMid":"El tablero muestra <b>{m}</b>; miramos su átomo central, {c}.","sw.mix":"Antes de enlazarse, el átomo <b>mezcla</b> sus nubes de electrones (orbitales) en otras nuevas e iguales llamadas híbridos. Los híbridos se separan todo lo que pueden, y eso fija la forma.","sw.hyb1":"{c} mezcla 1 nube s + {k} nube p = {h} híbridos, llamados <b>{hyb}</b>.","sw.hybN":"{c} mezcla 1 nube s + {k} nubes p = {h} híbridos, llamados <b>{hyb}</b>.","sw.tetra":"Apuntan a las esquinas de un tetraedro, a unos 109.5° entre sí.","sw.point":"Apuntan a {ang} entre sí: {shape}.","sw.sh.tet":"un tetraedro (una pirámide de base triangular)","sw.sh.tp":"un triángulo plano","sw.sh.lin":"una línea recta","sw.sh.net":"una red 3-D de tetraedros","sw.sh.layer":"capas planas de hexágonos","sw.lp1":"Un híbrido guarda un <b>par solitario</b> (2 electrones que no están en un enlace), que empuja más fuerte, así que el ángulo de enlace se cierra a {ang}: una molécula {shape}.","sw.lp2":"Dos híbridos guardan cada uno un <b>par solitario</b> (2 electrones que no están en un enlace), que empuja más fuerte, así que el ángulo de enlace se cierra a {ang}: una molécula {shape}.","sw.piGra":"La nube p que sobra se solapa de lado y forma un enlace extra (un enlace π): sus electrones se mueven por las capas, así que el grafito conduce y sus capas se deslizan.","sw.piCo2":"Las {u} nubes p que sobran se solapan de lado y forman {pi} enlaces extra (enlaces π): dos enlaces dobles con los oxígenos.","sw.pi1":"La nube p que sobra se solapa de lado y forma un enlace extra (un enlace π): ese es el enlace doble.","sw.pi2":"Las {u} nubes p que sobran se solapan de lado y forman {pi} enlaces extra (enlaces π): ese es el enlace triple.","sw.empty1":"La nube p que sobra queda vacía, así que solo hay enlaces simples.","sw.emptyN":"Las {u} nubes p que sobran quedan vacías, así que solo hay enlaces simples.","sw.dia":"Cada carbono se une a otros 4 en una red 3-D rígida, por eso el diamante es el material natural más duro.","sw.single":"Los cuatro enlaces son simples e iguales, por eso el metano es muy estable.","sw.try":"Pruébalo: elige NH₃, luego H₂O, y mira cómo los pares solitarios cierran el ángulo.","sw.try2":"Pruébalo: elige CH₄ y mira cómo el ángulo vuelve a abrirse a 109.5°.",
  "name":"Hibridación (sp, sp², sp³)",
  "fsub":"el átomo central mezcla un orbital s y k orbitales p en k + 1 híbridos iguales que se separan al máximo: sp 180°, sp² 120°, sp³ 109.5°",
  "idea":"Antes de enlazarse, un átomo como el carbono mezcla su orbital 2s con uno, dos o tres orbitales 2p y forma orbitales híbridos iguales. Los híbridos se repelen y eso fija los ángulos: sp da una línea, sp² un triángulo plano y sp³ un tetraedro. Los híbridos forman enlaces σ o guardan pares solitarios; los p sobrantes se solapan de lado y forman enlaces π.",
  "p.m":"molécula",
  "ex.gas":"🔥 Metano en una cocina de gas","ex.fruit":"🍌 El eteno madura la fruta","ex.weld":"🔧 Etino en un soplete de soldadura","ex.carbon":"💎 Grafito frente a diamante",
  "mol.dia":"diamante (C)","mol.gra":"grafito (C)",
  "sh.tet":"tetraédrica","sh.tp":"trigonal plana","sh.lin":"lineal","sh.pyr":"piramidal","sh.bent":"angular","sh.net":"red 3-D de tetraedros","sh.layer":"capas hexagonales planas",
  "v.c":"átomo central","v.hyb":"hibridación","v.h":"orbitales híbridos","v.u":"orbitales p sin mezclar","v.ang":"ángulo de enlace","v.sh":"forma","v.s":"carácter s","v.sg":"enlaces σ del átomo","v.pi":"enlaces π del átomo","v.lp":"pares solitarios",
  "t1":"{f}: el átomo central {c} mezcla un orbital s y {k} orbital(es) p en {h} híbridos {hyb} iguales y deja {u} orbital(es) p sin mezclar.",
  "t2":"Los híbridos se separan todo lo posible: {ang}, forma {sh}. Cada híbrido tiene {s} % de carácter s.",
  "t2lp":"{lp} híbrido(s) guardan un par solitario, que cierra el ángulo de enlace.",
  "t2pi":"Los orbitales p sin mezclar se solapan de lado y forman {pi} enlace(s) π.",
  "t2e":"Los orbitales p sin mezclar quedan vacíos.",
  "t3":"Pregunta: ¿por qué el enlace C≡C del etino es más corto y fuerte que el C=C del eteno? (Más carácter s acerca los electrones, y dos enlaces π se suman al σ.)",
  "t4.gas":"El metano es el gas principal del gas natural (GNC) y del biogás. Su carbono es sp³: cuatro enlaces C–H iguales a 109.5°, todos σ, por eso es un combustible muy estable.",
  "t4.fruit":"El eteno (etileno) es una hormona vegetal que desprende la fruta madura: un plátano maduro junto a otros verdes los hace madurar antes. Su doble enlace C=C es un enlace σ más uno π.",
  "t4.weld":"El etino (acetileno) arde en oxígeno a unos 3100 °C, suficiente para soldar acero. Cada carbono es sp: la molécula H–C≡C–H es recta, con un enlace σ y dos π entre los carbonos.",
  "t4.carbon":"En el diamante cada carbono es sp³ y se une a otros cuatro en una red 3-D rígida: el material natural más duro. En el grafito cada carbono es sp² en capas planas; los electrones p sobrantes se mueven por las capas, así que conduce y las capas se deslizan (mina del lápiz).",
  "c.mix":"orbitales del {c}: antes → después","c.ene":"energía ↑","c.s":"carácter s {s} %","c.e":"{n} electrones externos","c.lp":"par solitario","c.bonds":"enlaces del átomo",
  "c.gas":"cocina de gas","c.fruit":"fruta madurando","c.weld":"soplete","c.carbon":"lápiz y diamante",
  "q1":"En la pizarra: {f}. ¿Qué hibridación tiene el átomo central {c}, cuál es el ángulo de enlace y el % de carácter s? ¿Cuántos enlaces σ y π forma ese átomo?",
  "s1a":"enlaces σ + pares solitarios del {c} = {sg} + {lp} = {h} → {hyb}",
  "s1b":"{h} híbridos → {ang}; carácter s = 1 ÷ {h} = {s} %",
  "s1c":"orbitales p sin mezclar: {u} → enlaces π: {pi}",
  "a1":"{hyb}, {ang}, {s} % s · σ {sg}, π {pi}",
  "q2":"Un átomo central forma {sg} enlaces σ y tiene {lp} par(es) solitario(s). ¿Qué hibridación tiene y cuál es el ángulo ideal entre sus híbridos?",
  "s2a":"número estérico = enlaces σ + pares solitarios = {sg} + {lp} = {h}",
  "s2b":"{h} híbridos → {hyb} → {ang}",
  "q3":"¿Cuántos enlaces σ y π hay en {f} ({st})?",
  "s3a":"enlace simple = 1 σ · doble = 1 σ + 1 π · triple = 1 σ + 2 π",
  "s3b":"cuenta: {s} simples, {d} dobles, {t} triples",
  "q4":"¿Qué porcentaje de carácter s y de carácter p tiene un orbital híbrido {hyb}?",
  "s4a":"{hyb}: 1 orbital s + {k} p se mezclan en {h} híbridos",
  "a4":"s {s} %, p {p} %"
 },
 hi:{
   "sw.st.gas":"मेथेन वही गैस है जो गैस चूल्हे में जलती है।","sw.st.fruit":"पका फल एथीन गैस छोड़ता है, जिससे दूसरे फल भी पक जाते हैं।","sw.st.weld":"वेल्डिंग टॉर्च एथाइन जलाती है, इतनी गरम कि स्टील पिघल जाए।","sw.st.carbon":"हीरा और पेंसिल का \"सीसा\" (ग्रेफाइट) दोनों शुद्ध कार्बन हैं, फिर भी एक कठोर है और एक नरम।","sw.boardNet":"बोर्ड पर <b>{m}</b> है; हम एक कार्बन परमाणु को देखते हैं।","sw.boardTwo":"बोर्ड पर <b>{m}</b> है; हम उसके दो कार्बन परमाणुओं में से एक को देखते हैं।","sw.boardMid":"बोर्ड पर <b>{m}</b> है; हम उसके बीच वाले परमाणु {c} को देखते हैं।","sw.mix":"आबंध बनाने से पहले परमाणु अपने इलेक्ट्रॉन बादलों (कक्षकों) को <b>मिलाकर</b> नए, बराबर बादल बनाता है, जिन्हें संकर कक्षक कहते हैं। संकर कक्षक एक-दूसरे से जितना हो सके दूर जाते हैं, और यही आकार तय करता है।","sw.hyb1":"{c} 1 s बादल + {k} p बादल मिलाकर {h} संकर कक्षक बनाता है, जिन्हें <b>{hyb}</b> कहते हैं।","sw.hybN":"{c} 1 s बादल + {k} p बादल मिलाकर {h} संकर कक्षक बनाता है, जिन्हें <b>{hyb}</b> कहते हैं।","sw.tetra":"वे एक चतुष्फलक के कोनों की ओर, लगभग 109.5° की दूरी पर, इशारा करते हैं।","sw.point":"वे एक-दूसरे से {ang} पर इशारा करते हैं: {shape}।","sw.sh.tet":"एक चतुष्फलक (त्रिभुज आधार वाला पिरामिड)","sw.sh.tp":"एक समतल त्रिभुज","sw.sh.lin":"एक सीधी रेखा","sw.sh.net":"चतुष्फलकों का एक त्रिविम जाल","sw.sh.layer":"षट्भुजों की समतल परतें","sw.lp1":"एक संकर कक्षक में एक <b>एकाकी युग्म</b> (2 इलेक्ट्रॉन जो किसी आबंध में नहीं हैं) होता है, जो ज़्यादा ज़ोर से धकेलता है, इसलिए आबंध कोण सिकुड़कर {ang} हो जाता है: एक {shape} अणु।","sw.lp2":"दो संकर कक्षकों में एक-एक <b>एकाकी युग्म</b> (2 इलेक्ट्रॉन जो किसी आबंध में नहीं हैं) होता है, जो ज़्यादा ज़ोर से धकेलता है, इसलिए आबंध कोण सिकुड़कर {ang} हो जाता है: एक {shape} अणु।","sw.piGra":"बचा हुआ p बादल बगल से एक-दूसरे पर चढ़कर एक अतिरिक्त आबंध (एक π आबंध) बनाता है: इसके इलेक्ट्रॉन परतों के साथ चलते हैं, इसलिए ग्रेफाइट बिजली चलाता है और उसकी परतें फिसलती हैं।","sw.piCo2":"बचे हुए {u} p बादल बगल से एक-दूसरे पर चढ़कर {pi} अतिरिक्त आबंध (π आबंध) बनाते हैं: ऑक्सीजनों के साथ दो द्वि-आबंध।","sw.pi1":"बचा हुआ p बादल बगल से एक-दूसरे पर चढ़कर एक अतिरिक्त आबंध (एक π आबंध) बनाता है: यही द्वि-आबंध है।","sw.pi2":"बचे हुए {u} p बादल बगल से एक-दूसरे पर चढ़कर {pi} अतिरिक्त आबंध (π आबंध) बनाते हैं: यही त्रि-आबंध है।","sw.empty1":"बचा हुआ p बादल खाली रहता है, इसलिए केवल एकल आबंध होते हैं।","sw.emptyN":"बचे हुए {u} p बादल खाली रहते हैं, इसलिए केवल एकल आबंध होते हैं।","sw.dia":"हर कार्बन एक कठोर त्रिविम जाल में 4 दूसरे कार्बनों से जुड़ता है, इसलिए हीरा सबसे कठोर प्राकृतिक पदार्थ है।","sw.single":"चारों आबंध एकल और बराबर हैं, इसलिए मेथेन बहुत स्थायी है।","sw.try":"करके देखो: NH₃ चुनो, फिर H₂O, और देखो कैसे एकाकी युग्म कोण को सिकोड़ते हैं।","sw.try2":"करके देखो: CH₄ चुनो और देखो कोण फिर से 109.5° तक खुल जाता है।",
  "name":"संकरण (sp, sp², sp³)",
  "fsub":"केंद्रीय परमाणु एक s और k p कक्षकों को मिलाकर k + 1 समान संकर कक्षक बनाता है जो एक-दूसरे से अधिकतम दूर रहते हैं: sp 180°, sp² 120°, sp³ 109.5°",
  "idea":"आबंध बनाने से पहले कार्बन जैसा परमाणु अपने 2s कक्षक को एक, दो या तीन 2p कक्षकों से मिलाकर समान संकर कक्षक बनाता है। संकर कक्षक एक-दूसरे को दूर धकेलते हैं, इससे आबंध कोण तय होते हैं: sp से रेखा, sp² से समतल त्रिभुज, sp³ से चतुष्फलक। संकर कक्षक σ आबंध बनाते हैं या एकाकी युग्म रखते हैं; बचे p कक्षक बगल से अतिव्यापन कर π आबंध बनाते हैं।",
  "p.m":"अणु",
  "ex.gas":"🔥 गैस चूल्हे की मेथेन","ex.fruit":"🍌 फल पकाती एथीन","ex.weld":"🔧 वेल्डिंग टॉर्च की एथाइन","ex.carbon":"💎 ग्रेफाइट बनाम हीरा",
  "mol.dia":"हीरा (C)","mol.gra":"ग्रेफाइट (C)",
  "sh.tet":"चतुष्फलकीय","sh.tp":"त्रिकोणीय समतलीय","sh.lin":"रैखिक","sh.pyr":"पिरामिडी","sh.bent":"बंकित","sh.net":"चतुष्फलकों का त्रिविम जाल","sh.layer":"समतल षट्कोणीय परतें",
  "v.c":"केंद्रीय परमाणु","v.hyb":"संकरण","v.h":"संकर कक्षक","v.u":"बिना मिले p कक्षक","v.ang":"आबंध कोण","v.sh":"आकृति","v.s":"s लक्षण","v.sg":"परमाणु के σ आबंध","v.pi":"परमाणु के π आबंध","v.lp":"एकाकी युग्म",
  "t1":"{f}: केंद्रीय {c} परमाणु एक s और {k} p कक्षकों को मिलाकर {h} समान {hyb} संकर कक्षक बनाता है, और {u} p कक्षक बिना मिले रहते हैं।",
  "t2":"संकर कक्षक जितना हो सके उतने दूर रहते हैं: {ang}, {sh} आकृति। हर संकर कक्षक में {s} % s लक्षण है।",
  "t2lp":"{lp} संकर कक्षकों में एकाकी युग्म है, जो आबंध कोण को छोटा करता है।",
  "t2pi":"बिना मिले p कक्षक बगल से अतिव्यापन करके {pi} π आबंध बनाते हैं।",
  "t2e":"बिना मिले p कक्षक खाली रहते हैं।",
  "t3":"पूछिए: एथाइन का C≡C आबंध एथीन के C=C से छोटा और मज़बूत क्यों है? (अधिक s लक्षण इलेक्ट्रॉनों को पास रखता है, और दो π आबंध σ आबंध में जुड़ते हैं।)",
  "t4.gas":"मेथेन प्राकृतिक गैस (सीएनजी) और बायोगैस की मुख्य गैस है। इसका कार्बन sp³ है: 109.5° पर चार समान C–H आबंध, सभी σ, इसलिए मेथेन बहुत स्थायी ईंधन है।",
  "t4.fruit":"एथीन (एथिलीन) पके फलों से निकलने वाला पादप हार्मोन है, इसलिए कच्चे केलों के साथ एक पका केला रखने पर वे जल्दी पकते हैं। इसका C=C द्विआबंध एक σ और एक π आबंध है।",
  "t4.weld":"एथाइन (ऐसीटिलीन) ऑक्सीजन में लगभग 3100 °C पर जलती है, जो इस्पात की वेल्डिंग के लिए काफ़ी है। हर कार्बन sp है: सीधा H–C≡C–H अणु, कार्बनों के बीच एक σ और दो π आबंध।",
  "t4.carbon":"हीरे में हर कार्बन sp³ है और चार अन्य से कठोर त्रिविम जाल में जुड़ा है: सबसे कठोर प्राकृतिक पदार्थ। ग्रेफाइट में हर कार्बन sp² है और समतल परतों में है; बचे p इलेक्ट्रॉन परतों में चलते हैं, इसलिए ग्रेफाइट विद्युत चालक है और परतें फिसलती हैं (पेंसिल की लीड)।",
  "c.mix":"{c} के कक्षक: पहले → बाद में","c.ene":"ऊर्जा ↑","c.s":"s लक्षण {s} %","c.e":"{n} बाहरी इलेक्ट्रॉन","c.lp":"एकाकी युग्म","c.bonds":"परमाणु के आबंध",
  "c.gas":"गैस चूल्हा","c.fruit":"पकते फल","c.weld":"वेल्डिंग टॉर्च","c.carbon":"पेंसिल और हीरा",
  "q1":"बोर्ड पर: {f}। केंद्रीय {c} परमाणु का संकरण, आबंध कोण और % s लक्षण क्या है? वह परमाणु कितने σ और π आबंध बनाता है?",
  "s1a":"{c} पर σ आबंध + एकाकी युग्म = {sg} + {lp} = {h} → {hyb}",
  "s1b":"{h} संकर कक्षक → {ang}; s लक्षण = 1 ÷ {h} = {s} %",
  "s1c":"बिना मिले p कक्षक: {u} → π आबंध: {pi}",
  "a1":"{hyb}, {ang}, {s} % s · σ {sg}, π {pi}",
  "q2":"एक केंद्रीय परमाणु {sg} σ आबंध बनाता है और उस पर {lp} एकाकी युग्म हैं। उसका संकरण और संकर कक्षकों के बीच आदर्श कोण क्या है?",
  "s2a":"त्रिविम संख्या = σ आबंध + एकाकी युग्म = {sg} + {lp} = {h}",
  "s2b":"{h} संकर कक्षक → {hyb} → {ang}",
  "q3":"{f} ({st}) में कितने σ और π आबंध हैं?",
  "s3a":"एकल आबंध = 1 σ · द्विआबंध = 1 σ + 1 π · त्रिआबंध = 1 σ + 2 π",
  "s3b":"गिनती: {s} एकल, {d} द्वि, {t} त्रि आबंध",
  "q4":"{hyb} संकर कक्षक में कितना प्रतिशत s लक्षण और p लक्षण होता है?",
  "s4a":"{hyb}: 1 s + {k} p कक्षक मिलकर {h} संकर कक्षक",
  "a4":"s {s} %, p {p} %"
 },
 te:{
   "sw.st.gas":"గ్యాస్ పొయ్యిలో మండే వాయువు మీథేన్.","sw.st.fruit":"పండిన పండు ఈథీన్ వాయువును విడుదల చేస్తుంది, అది ఇతర పండ్లను కూడా పండిస్తుంది.","sw.st.weld":"వెల్డింగ్ టార్చ్ ఈథైన్‌ను మండిస్తుంది, ఉక్కు కరిగేంత వేడిగా.","sw.st.carbon":"వజ్రం, పెన్సిల్ \"సీసం\" (గ్రాఫైట్) రెండూ శుద్ధ కార్బన్, అయినా ఒకటి గట్టిది, ఒకటి మెత్తనిది.","sw.boardNet":"బోర్డు <b>{m}</b> చూపిస్తోంది; మనం ఒక కార్బన్ పరమాణువును చూద్దాం.","sw.boardTwo":"బోర్డు <b>{m}</b> చూపిస్తోంది; దానిలోని రెండు కార్బన్ పరమాణువుల్లో ఒకదాన్ని చూద్దాం.","sw.boardMid":"బోర్డు <b>{m}</b> చూపిస్తోంది; దాని మధ్య పరమాణువు {c} ని చూద్దాం.","sw.mix":"బంధం ఏర్పడే ముందు పరమాణువు తన ఎలక్ట్రాన్ మేఘాలను (ఆర్బిటాళ్లను) <b>కలిపి</b> సమానమైన కొత్త మేఘాలు చేస్తుంది, వాటిని సంకర ఆర్బిటాళ్లు అంటారు. సంకర ఆర్బిటాళ్లు వీలైనంత దూరంగా జరుగుతాయి, అదే ఆకారాన్ని నిర్ణయిస్తుంది.","sw.hyb1":"{c} 1 s మేఘం + {k} p మేఘం కలిపి {h} సంకర ఆర్బిటాళ్లు చేస్తుంది, వాటి పేరు <b>{hyb}</b>.","sw.hybN":"{c} 1 s మేఘం + {k} p మేఘాలు కలిపి {h} సంకర ఆర్బిటాళ్లు చేస్తుంది, వాటి పేరు <b>{hyb}</b>.","sw.tetra":"అవి ఒక చతుర్ముఖి మూలల వైపు, సుమారు 109.5° దూరంలో చూపిస్తాయి.","sw.point":"అవి ఒకదానికొకటి {ang} దూరంలో చూపిస్తాయి: {shape}.","sw.sh.tet":"ఒక చతుర్ముఖి (త్రిభుజ అడుగు ఉన్న పిరమిడ్)","sw.sh.tp":"ఒక సమతల త్రిభుజం","sw.sh.lin":"ఒక సరళ రేఖ","sw.sh.net":"చతుర్ముఖుల త్రిమితీయ జాలం","sw.sh.layer":"షడ్భుజాల సమతల పొరలు","sw.lp1":"ఒక సంకర ఆర్బిటాల్‌లో ఒక <b>ఒంటరి జంట</b> (బంధంలో లేని 2 ఎలక్ట్రాన్లు) ఉంటుంది, అది ఎక్కువగా తోస్తుంది, కాబట్టి బంధ కోణం {ang} కి కుంచించుకుపోతుంది: {shape} అణువు.","sw.lp2":"రెండు సంకర ఆర్బిటాళ్లలో ఒక్కొక్క <b>ఒంటరి జంట</b> (బంధంలో లేని 2 ఎలక్ట్రాన్లు) ఉంటుంది, అవి ఎక్కువగా తోస్తాయి, కాబట్టి బంధ కోణం {ang} కి కుంచించుకుపోతుంది: {shape} అణువు.","sw.piGra":"మిగిలిన p మేఘం పక్కపక్కగా అతిపాతం చెంది ఒక అదనపు బంధం (ఒక π బంధం) చేస్తుంది: దాని ఎలక్ట్రాన్లు పొరల వెంట కదులుతాయి, కాబట్టి గ్రాఫైట్ విద్యుత్తును ప్రవహింపజేస్తుంది, దాని పొరలు జారుతాయి.","sw.piCo2":"మిగిలిన {u} p మేఘాలు పక్కపక్కగా అతిపాతం చెంది {pi} అదనపు బంధాలు (π బంధాలు) చేస్తాయి: ఆక్సిజన్లతో రెండు ద్విబంధాలు.","sw.pi1":"మిగిలిన p మేఘం పక్కపక్కగా అతిపాతం చెంది ఒక అదనపు బంధం (ఒక π బంధం) చేస్తుంది: అదే ద్విబంధం.","sw.pi2":"మిగిలిన {u} p మేఘాలు పక్కపక్కగా అతిపాతం చెంది {pi} అదనపు బంధాలు (π బంధాలు) చేస్తాయి: అదే త్రిబంధం.","sw.empty1":"మిగిలిన p మేఘం ఖాళీగా ఉంటుంది, కాబట్టి ఏక బంధాలు మాత్రమే ఉంటాయి.","sw.emptyN":"మిగిలిన {u} p మేఘాలు ఖాళీగా ఉంటాయి, కాబట్టి ఏక బంధాలు మాత్రమే ఉంటాయి.","sw.dia":"ప్రతి కార్బన్ గట్టి త్రిమితీయ జాలంలో 4 ఇతర కార్బన్లతో బంధిస్తుంది, కాబట్టి వజ్రం అత్యంత గట్టి సహజ పదార్థం.","sw.single":"నాలుగు బంధాలూ ఏక బంధాలు, సమానమైనవి, కాబట్టి మీథేన్ చాలా స్థిరమైనది.","sw.try":"ప్రయత్నించు: NH₃ ఎంచుకో, తర్వాత H₂O, ఒంటరి జంటలు కోణాన్ని ఎలా కుంచిస్తాయో చూడు.","sw.try2":"ప్రయత్నించు: CH₄ ఎంచుకో, కోణం మళ్లీ 109.5° కి తెరుచుకోవడం చూడు.",
  "name":"సంకరీకరణం (sp, sp², sp³)",
  "fsub":"కేంద్ర పరమాణువు ఒక s, k p ఆర్బిటాళ్లను కలిపి k + 1 సమాన సంకర ఆర్బిటాళ్లు చేస్తుంది, అవి వీలైనంత దూరంగా ఉంటాయి: sp 180°, sp² 120°, sp³ 109.5°",
  "idea":"బంధం ఏర్పడే ముందు కార్బన్ వంటి పరమాణువు తన 2s ఆర్బిటాల్‌ను ఒకటి, రెండు లేదా మూడు 2p ఆర్బిటాళ్లతో కలిపి సమాన సంకర ఆర్బిటాళ్లు చేస్తుంది. సంకర ఆర్బిటాళ్లు ఒకదాన్నొకటి దూరంగా నెట్టుతాయి, దీంతో బంధ కోణాలు నిర్ణయమవుతాయి: sp సరళరేఖ, sp² సమతల త్రిభుజం, sp³ చతుర్ముఖి. సంకర ఆర్బిటాళ్లు σ బంధాలు చేస్తాయి లేదా ఒంటరి జంటలను ఉంచుతాయి; మిగిలిన p ఆర్బిటాళ్లు పక్కగా అతిపాతం చెంది π బంధాలు చేస్తాయి.",
  "p.m":"అణువు",
  "ex.gas":"🔥 గ్యాస్ స్టవ్‌లో మీథేన్","ex.fruit":"🍌 పండ్లను పండించే ఈథీన్","ex.weld":"🔧 వెల్డింగ్ టార్చ్‌లో ఈథైన్","ex.carbon":"💎 గ్రాఫైట్, వజ్రం పోలిక",
  "mol.dia":"వజ్రం (C)","mol.gra":"గ్రాఫైట్ (C)",
  "sh.tet":"చతుర్ముఖీయ","sh.tp":"త్రికోణ సమతల","sh.lin":"రేఖీయ","sh.pyr":"పిరమిడ్","sh.bent":"వంగిన","sh.net":"చతుర్ముఖుల త్రిమితీయ జాలం","sh.layer":"సమతల షడ్భుజ పొరలు",
  "v.c":"కేంద్ర పరమాణువు","v.hyb":"సంకరీకరణం","v.h":"సంకర ఆర్బిటాళ్లు","v.u":"కలవని p ఆర్బిటాళ్లు","v.ang":"బంధ కోణం","v.sh":"ఆకారం","v.s":"s లక్షణం","v.sg":"పరమాణువు σ బంధాలు","v.pi":"పరమాణువు π బంధాలు","v.lp":"ఒంటరి జంటలు",
  "t1":"{f}: కేంద్ర {c} పరమాణువు ఒక s, {k} p ఆర్బిటాళ్లను కలిపి {h} సమాన {hyb} సంకర ఆర్బిటాళ్లు చేస్తుంది; {u} p ఆర్బిటాళ్లు కలవకుండా ఉంటాయి.",
  "t2":"సంకర ఆర్బిటాళ్లు వీలైనంత దూరంగా ఉంటాయి: {ang}, {sh} ఆకారం. ప్రతి సంకర ఆర్బిటాల్‌లో {s} % s లక్షణం.",
  "t2lp":"{lp} సంకర ఆర్బిటాళ్లలో ఒంటరి జంట ఉంది, అది బంధ కోణాన్ని తగ్గిస్తుంది.",
  "t2pi":"కలవని p ఆర్బిటాళ్లు పక్కగా అతిపాతం చెంది {pi} π బంధాలు చేస్తాయి.",
  "t2e":"కలవని p ఆర్బిటాళ్లు ఖాళీగా ఉంటాయి.",
  "t3":"అడగండి: ఈథైన్‌లో C≡C బంధం ఈథీన్‌లోని C=C కంటే ఎందుకు పొట్టిగా, బలంగా ఉంటుంది? (ఎక్కువ s లక్షణం ఎలక్ట్రాన్లను దగ్గరగా ఉంచుతుంది, రెండు π బంధాలు σ బంధానికి తోడవుతాయి.)",
  "t4.gas":"మీథేన్ సహజ వాయువు (సీఎన్‌జీ), బయోగ్యాస్‌లో ప్రధాన వాయువు. దాని కార్బన్ sp³: 109.5° వద్ద నాలుగు సమాన C–H బంధాలు, అన్నీ σ, కాబట్టి మీథేన్ చాలా స్థిరమైన ఇంధనం.",
  "t4.fruit":"ఈథీన్ (ఇథిలీన్) పండిన పండ్లు విడుదల చేసే మొక్కల హార్మోన్; కాబట్టి పచ్చి అరటిపండ్లతో ఒక పండిన పండు ఉంచితే అవి త్వరగా పండుతాయి. దాని C=C ద్విబంధం ఒక σ, ఒక π బంధం.",
  "t4.weld":"ఈథైన్ (ఎసిటిలీన్) ఆక్సిజన్‌లో సుమారు 3100 °C వద్ద మండుతుంది, ఉక్కును వెల్డ్ చేసేంత వేడి. ప్రతి కార్బన్ sp: నేరుగా ఉండే H–C≡C–H అణువు, కార్బన్ల మధ్య ఒక σ, రెండు π బంధాలు.",
  "t4.carbon":"వజ్రంలో ప్రతి కార్బన్ sp³, నాలుగు ఇతర కార్బన్లతో దృఢమైన త్రిమితీయ జాలంలో బంధితం: అత్యంత కఠినమైన సహజ పదార్థం. గ్రాఫైట్‌లో ప్రతి కార్బన్ sp², సమతల పొరలలో ఉంటుంది; మిగిలిన p ఎలక్ట్రాన్లు పొరల వెంట కదులుతాయి, కాబట్టి గ్రాఫైట్ విద్యుత్ వాహకం, పొరలు జారుతాయి (పెన్సిల్ ముల్లు).",
  "c.mix":"{c} ఆర్బిటాళ్లు: ముందు → తర్వాత","c.ene":"శక్తి ↑","c.s":"s లక్షణం {s} %","c.e":"{n} బాహ్య ఎలక్ట్రాన్లు","c.lp":"ఒంటరి జంట","c.bonds":"పరమాణువు బంధాలు",
  "c.gas":"గ్యాస్ స్టవ్","c.fruit":"పండుతున్న పండ్లు","c.weld":"వెల్డింగ్ టార్చ్","c.carbon":"పెన్సిల్, వజ్రం",
  "q1":"బోర్డుపై: {f}. కేంద్ర {c} పరమాణువు సంకరీకరణం, బంధ కోణం, % s లక్షణం ఏమిటి? ఆ పరమాణువు ఎన్ని σ, π బంధాలు చేస్తుంది?",
  "s1a":"{c} పై σ బంధాలు + ఒంటరి జంటలు = {sg} + {lp} = {h} → {hyb}",
  "s1b":"{h} సంకర ఆర్బిటాళ్లు → {ang}; s లక్షణం = 1 ÷ {h} = {s} %",
  "s1c":"కలవని p ఆర్బిటాళ్లు: {u} → π బంధాలు: {pi}",
  "a1":"{hyb}, {ang}, {s} % s · σ {sg}, π {pi}",
  "q2":"ఒక కేంద్ర పరమాణువు {sg} σ బంధాలు చేస్తుంది, దానిపై {lp} ఒంటరి జంటలు ఉన్నాయి. దాని సంకరీకరణం, సంకర ఆర్బిటాళ్ల మధ్య ఆదర్శ కోణం ఏమిటి?",
  "s2a":"స్టెరిక్ సంఖ్య = σ బంధాలు + ఒంటరి జంటలు = {sg} + {lp} = {h}",
  "s2b":"{h} సంకర ఆర్బిటాళ్లు → {hyb} → {ang}",
  "q3":"{f} ({st}) లో ఎన్ని σ, π బంధాలు ఉన్నాయి?",
  "s3a":"ఏకబంధం = 1 σ · ద్విబంధం = 1 σ + 1 π · త్రిబంధం = 1 σ + 2 π",
  "s3b":"లెక్క: {s} ఏక, {d} ద్వి, {t} త్రి బంధాలు",
  "q4":"{hyb} సంకర ఆర్బిటాల్‌లో s లక్షణం, p లక్షణం ఎంత శాతం?",
  "s4a":"{hyb}: 1 s + {k} p ఆర్బిటాళ్లు కలిసి {h} సంకర ఆర్బిటాళ్లు",
  "a4":"s {s} %, p {p} %"
 },
 ta:{
   "sw.st.gas":"எரிவாயு அடுப்பில் எரியும் வாயு மீத்தேன்.","sw.st.fruit":"பழுத்த பழம் ஈத்தீன் வாயுவை வெளியிடுகிறது, அது மற்ற பழங்களையும் பழுக்கச் செய்கிறது.","sw.st.weld":"வெல்டிங் டார்ச் ஈத்தைனை எரிக்கிறது, எஃகு உருகும் அளவுக்குச் சூடாக.","sw.st.carbon":"வைரமும் பென்சில் \"ஈயமும்\" (கிராஃபைட்) இரண்டும் தூய கார்பன், ஆனாலும் ஒன்று கடினம், ஒன்று மென்மை.","sw.boardNet":"பலகை <b>{m}</b> ஐக் காட்டுகிறது; நாம் ஒரு கார்பன் அணுவைப் பார்க்கிறோம்.","sw.boardTwo":"பலகை <b>{m}</b> ஐக் காட்டுகிறது; அதன் இரண்டு கார்பன் அணுக்களில் ஒன்றைப் பார்க்கிறோம்.","sw.boardMid":"பலகை <b>{m}</b> ஐக் காட்டுகிறது; அதன் நடு அணுவான {c} ஐப் பார்க்கிறோம்.","sw.mix":"பிணைப்பதற்கு முன், அணு தன் எலக்ட்ரான் மேகங்களை (ஆர்பிட்டால்களை) <b>கலந்து</b> சமமான புதிய மேகங்களை உருவாக்குகிறது; அவை இனக்கலப்பு ஆர்பிட்டால்கள். அவை முடிந்தவரை விலகிச் செல்கின்றன, அதுவே வடிவத்தை முடிவு செய்கிறது.","sw.hyb1":"{c} 1 s மேகம் + {k} p மேகம் கலந்து {h} இனக்கலப்பு ஆர்பிட்டால்களை உருவாக்குகிறது, அவற்றின் பெயர் <b>{hyb}</b>.","sw.hybN":"{c} 1 s மேகம் + {k} p மேகங்கள் கலந்து {h} இனக்கலப்பு ஆர்பிட்டால்களை உருவாக்குகிறது, அவற்றின் பெயர் <b>{hyb}</b>.","sw.tetra":"அவை ஒரு நான்முகியின் மூலைகளை நோக்கி, சுமார் 109.5° இடைவெளியில் அமைகின்றன.","sw.point":"அவை ஒன்றுக்கொன்று {ang} இடைவெளியில் அமைகின்றன: {shape}.","sw.sh.tet":"ஒரு நான்முகி (முக்கோண அடிப்பகுதி கொண்ட பிரமிடு)","sw.sh.tp":"ஒரு சமதள முக்கோணம்","sw.sh.lin":"ஒரு நேர்கோடு","sw.sh.net":"நான்முகிகளின் முப்பரிமாண வலை","sw.sh.layer":"அறுகோணங்களின் சமதள அடுக்குகள்","sw.lp1":"ஒரு இனக்கலப்பு ஆர்பிட்டாலில் ஒரு <b>தனி இணை</b> (பிணைப்பில் இல்லாத 2 எலக்ட்ரான்கள்) உள்ளது, அது அதிகமாகத் தள்ளுகிறது, எனவே பிணைப்புக் கோணம் {ang} ஆகச் சுருங்குகிறது: ஒரு {shape} மூலக்கூறு.","sw.lp2":"இரண்டு இனக்கலப்பு ஆர்பிட்டால்களில் ஒவ்வொன்றிலும் ஒரு <b>தனி இணை</b> (பிணைப்பில் இல்லாத 2 எலக்ட்ரான்கள்) உள்ளது, அவை அதிகமாகத் தள்ளுகின்றன, எனவே பிணைப்புக் கோணம் {ang} ஆகச் சுருங்குகிறது: ஒரு {shape} மூலக்கூறு.","sw.piGra":"மீதமுள்ள p மேகம் பக்கவாட்டில் மேற்பொருந்தி ஒரு கூடுதல் பிணைப்பை (ஒரு π பிணைப்பு) உருவாக்குகிறது: அதன் எலக்ட்ரான்கள் அடுக்குகளின் வழியே நகர்கின்றன, எனவே கிராஃபைட் மின்சாரத்தைக் கடத்துகிறது, அதன் அடுக்குகள் வழுக்குகின்றன.","sw.piCo2":"மீதமுள்ள {u} p மேகங்கள் பக்கவாட்டில் மேற்பொருந்தி {pi} கூடுதல் பிணைப்புகளை (π பிணைப்புகள்) உருவாக்குகின்றன: ஆக்சிஜன்களுடன் இரண்டு இரட்டைப் பிணைப்புகள்.","sw.pi1":"மீதமுள்ள p மேகம் பக்கவாட்டில் மேற்பொருந்தி ஒரு கூடுதல் பிணைப்பை (ஒரு π பிணைப்பு) உருவாக்குகிறது: அதுவே இரட்டைப் பிணைப்பு.","sw.pi2":"மீதமுள்ள {u} p மேகங்கள் பக்கவாட்டில் மேற்பொருந்தி {pi} கூடுதல் பிணைப்புகளை (π பிணைப்புகள்) உருவாக்குகின்றன: அதுவே முப்பிணைப்பு.","sw.empty1":"மீதமுள்ள p மேகம் காலியாக இருக்கிறது, எனவே ஒற்றைப் பிணைப்புகள் மட்டுமே உள்ளன.","sw.emptyN":"மீதமுள்ள {u} p மேகங்கள் காலியாக இருக்கின்றன, எனவே ஒற்றைப் பிணைப்புகள் மட்டுமே உள்ளன.","sw.dia":"ஒவ்வொரு கார்பனும் உறுதியான முப்பரிமாண வலையில் வேறு 4 கார்பன்களுடன் பிணைகிறது, எனவே வைரம் மிகக் கடினமான இயற்கைப் பொருள்.","sw.single":"நான்கு பிணைப்புகளும் ஒற்றையானவை, சமமானவை, எனவே மீத்தேன் மிக நிலையானது.","sw.try":"முயன்று பார்: NH₃ ஐத் தேர்ந்தெடு, பிறகு H₂O, தனி இணைகள் கோணத்தைச் சுருக்குவதைப் பார்.","sw.try2":"முயன்று பார்: CH₄ ஐத் தேர்ந்தெடு, கோணம் மீண்டும் 109.5° ஆக விரிவதைப் பார்.",
  "name":"இனக்கலப்பு (sp, sp², sp³)",
  "fsub":"மைய அணு ஒரு s, k p ஆர்பிட்டால்களைக் கலந்து k + 1 சம இனக்கலப்பு ஆர்பிட்டால்களை உருவாக்குகிறது; அவை முடிந்தவரை விலகி இருக்கும்: sp 180°, sp² 120°, sp³ 109.5°",
  "idea":"பிணைப்புக்கு முன் கார்பன் போன்ற அணு தன் 2s ஆர்பிட்டாலை ஒன்று, இரண்டு அல்லது மூன்று 2p ஆர்பிட்டால்களுடன் கலந்து சம இனக்கலப்பு ஆர்பிட்டால்களை உருவாக்குகிறது. அவை ஒன்றையொன்று விலக்குவதால் பிணைப்புக் கோணங்கள் அமைகின்றன: sp நேர்கோடு, sp² சமதள முக்கோணம், sp³ நான்முகி. இனக்கலப்பு ஆர்பிட்டால்கள் σ பிணைப்புகளை உருவாக்குகின்றன அல்லது தனி இணைகளை வைத்திருக்கின்றன; மீதமுள்ள p ஆர்பிட்டால்கள் பக்கவாட்டில் மேற்பொருந்தி π பிணைப்புகளை உருவாக்குகின்றன.",
  "p.m":"மூலக்கூறு",
  "ex.gas":"🔥 எரிவாயு அடுப்பில் மீத்தேன்","ex.fruit":"🍌 பழம் பழுக்க வைக்கும் ஈத்தீன்","ex.weld":"🔧 பற்றவைப்புச் சுடரில் ஈத்தைன்","ex.carbon":"💎 கிராஃபைட், வைரம் ஒப்பீடு",
  "mol.dia":"வைரம் (C)","mol.gra":"கிராஃபைட் (C)",
  "sh.tet":"நான்முகி","sh.tp":"முக்கோணச் சமதளம்","sh.lin":"நேர்கோட்டு","sh.pyr":"பிரமிடு","sh.bent":"வளைந்த","sh.net":"நான்முகிகளின் முப்பரிமாண வலை","sh.layer":"சமதள அறுகோண அடுக்குகள்",
  "v.c":"மைய அணு","v.hyb":"இனக்கலப்பு","v.h":"இனக்கலப்பு ஆர்பிட்டால்கள்","v.u":"கலக்காத p ஆர்பிட்டால்கள்","v.ang":"பிணைப்புக் கோணம்","v.sh":"வடிவம்","v.s":"s பண்பு","v.sg":"அணுவின் σ பிணைப்புகள்","v.pi":"அணுவின் π பிணைப்புகள்","v.lp":"தனி இணைகள்",
  "t1":"{f}: மைய {c} அணு ஒரு s, {k} p ஆர்பிட்டால்களைக் கலந்து {h} சம {hyb} இனக்கலப்பு ஆர்பிட்டால்களை உருவாக்குகிறது; {u} p ஆர்பிட்டால்கள் கலக்காமல் உள்ளன.",
  "t2":"இனக்கலப்பு ஆர்பிட்டால்கள் முடிந்தவரை விலகி இருக்கின்றன: {ang}, {sh} வடிவம். ஒவ்வொன்றிலும் {s} % s பண்பு.",
  "t2lp":"{lp} இனக்கலப்பு ஆர்பிட்டால்களில் தனி இணை உள்ளது; அது பிணைப்புக் கோணத்தைக் குறைக்கிறது.",
  "t2pi":"கலக்காத p ஆர்பிட்டால்கள் பக்கவாட்டில் மேற்பொருந்தி {pi} π பிணைப்புகளை உருவாக்குகின்றன.",
  "t2e":"கலக்காத p ஆர்பிட்டால்கள் காலியாக உள்ளன.",
  "t3":"கேளுங்கள்: ஈத்தைனின் C≡C பிணைப்பு ஈத்தீனின் C=C ஐ விட ஏன் குட்டையாகவும் வலுவாகவும் உள்ளது? (அதிக s பண்பு எலக்ட்ரான்களை அருகில் வைக்கிறது; இரண்டு π பிணைப்புகள் σ பிணைப்புடன் சேர்கின்றன.)",
  "t4.gas":"மீத்தேன் இயற்கை எரிவாயு (சிஎன்ஜி), உயிர்வாயுவின் முக்கிய வாயு. அதன் கார்பன் sp³: 109.5° இல் நான்கு சம C–H பிணைப்புகள், அனைத்தும் σ; எனவே மீத்தேன் மிக நிலையான எரிபொருள்.",
  "t4.fruit":"ஈத்தீன் (எத்திலீன்) பழுத்த பழங்கள் வெளியிடும் தாவர ஹார்மோன்; எனவே காய்களுடன் ஒரு பழுத்த வாழைப்பழம் வைத்தால் அவை விரைவில் பழுக்கும். அதன் C=C இரட்டைப் பிணைப்பு ஒரு σ, ஒரு π பிணைப்பு.",
  "t4.weld":"ஈத்தைன் (அசிட்டிலீன்) ஆக்சிஜனில் சுமார் 3100 °C இல் எரிகிறது; எஃகைப் பற்றவைக்கப் போதுமான வெப்பம். ஒவ்வொரு கார்பனும் sp: நேரான H–C≡C–H மூலக்கூறு, கார்பன்களுக்கு இடையே ஒரு σ, இரண்டு π பிணைப்புகள்.",
  "t4.carbon":"வைரத்தில் ஒவ்வொரு கார்பனும் sp³, நான்கு கார்பன்களுடன் உறுதியான முப்பரிமாண வலையில் பிணைந்துள்ளது: மிகக் கடினமான இயற்கைப் பொருள். கிராஃபைட்டில் ஒவ்வொரு கார்பனும் sp², சமதள அடுக்குகளில்; மீதமுள்ள p எலக்ட்ரான்கள் அடுக்குகள் வழியே நகர்வதால் அது மின்சாரம் கடத்தும், அடுக்குகள் வழுக்கும் (பென்சில் முனை).",
  "c.mix":"{c} ஆர்பிட்டால்கள்: முன் → பின்","c.ene":"ஆற்றல் ↑","c.s":"s பண்பு {s} %","c.e":"{n} வெளி எலக்ட்ரான்கள்","c.lp":"தனி இணை","c.bonds":"அணுவின் பிணைப்புகள்",
  "c.gas":"எரிவாயு அடுப்பு","c.fruit":"பழுக்கும் பழங்கள்","c.weld":"பற்றவைப்புச் சுடர்","c.carbon":"பென்சில், வைரம்",
  "q1":"பலகையில்: {f}. மைய {c} அணுவின் இனக்கலப்பு, பிணைப்புக் கோணம், % s பண்பு என்ன? அந்த அணு எத்தனை σ, π பிணைப்புகளை உருவாக்குகிறது?",
  "s1a":"{c} இன் σ பிணைப்புகள் + தனி இணைகள் = {sg} + {lp} = {h} → {hyb}",
  "s1b":"{h} இனக்கலப்பு ஆர்பிட்டால்கள் → {ang}; s பண்பு = 1 ÷ {h} = {s} %",
  "s1c":"கலக்காத p ஆர்பிட்டால்கள்: {u} → π பிணைப்புகள்: {pi}",
  "a1":"{hyb}, {ang}, {s} % s · σ {sg}, π {pi}",
  "q2":"ஒரு மைய அணு {sg} σ பிணைப்புகளை உருவாக்குகிறது, அதில் {lp} தனி இணைகள் உள்ளன. அதன் இனக்கலப்பு, இனக்கலப்பு ஆர்பிட்டால்களுக்கு இடையிலான சிறந்த கோணம் என்ன?",
  "s2a":"இடத்தேவை எண் = σ பிணைப்புகள் + தனி இணைகள் = {sg} + {lp} = {h}",
  "s2b":"{h} இனக்கலப்பு ஆர்பிட்டால்கள் → {hyb} → {ang}",
  "q3":"{f} ({st}) இல் எத்தனை σ, π பிணைப்புகள் உள்ளன?",
  "s3a":"ஒற்றைப் பிணைப்பு = 1 σ · இரட்டை = 1 σ + 1 π · முப்பிணைப்பு = 1 σ + 2 π",
  "s3b":"எண்ணிக்கை: {s} ஒற்றை, {d} இரட்டை, {t} முப்பிணைப்புகள்",
  "q4":"{hyb} இனக்கலப்பு ஆர்பிட்டாலில் s பண்பு, p பண்பு எத்தனை சதவீதம்?",
  "s4a":"{hyb}: 1 s + {k} p ஆர்பிட்டால்கள் கலந்து {h} இனக்கலப்பு ஆர்பிட்டால்கள்",
  "a4":"s {s} %, p {p} %"
 },
 kn:{
   "sw.st.gas":"ಗ್ಯಾಸ್ ಒಲೆಯಲ್ಲಿ ಉರಿಯುವ ಅನಿಲ ಮೀಥೇನ್.","sw.st.fruit":"ಮಾಗಿದ ಹಣ್ಣು ಈಥೀನ್ ಅನಿಲವನ್ನು ಬಿಡುತ್ತದೆ, ಅದು ಬೇರೆ ಹಣ್ಣುಗಳನ್ನೂ ಮಾಗಿಸುತ್ತದೆ.","sw.st.weld":"ವೆಲ್ಡಿಂಗ್ ಟಾರ್ಚ್ ಈಥೈನ್ ಅನ್ನು ಉರಿಸುತ್ತದೆ, ಉಕ್ಕು ಕರಗುವಷ್ಟು ಬಿಸಿಯಾಗಿ.","sw.st.carbon":"ವಜ್ರ ಮತ್ತು ಪೆನ್ಸಿಲ್‌ನ \"ಸೀಸ\" (ಗ್ರಾಫೈಟ್) ಎರಡೂ ಶುದ್ಧ ಕಾರ್ಬನ್, ಆದರೂ ಒಂದು ಗಟ್ಟಿ, ಇನ್ನೊಂದು ಮೃದು.","sw.boardNet":"ಫಲಕ <b>{m}</b> ತೋರಿಸುತ್ತಿದೆ; ನಾವು ಒಂದು ಕಾರ್ಬನ್ ಪರಮಾಣುವನ್ನು ನೋಡುತ್ತೇವೆ.","sw.boardTwo":"ಫಲಕ <b>{m}</b> ತೋರಿಸುತ್ತಿದೆ; ಅದರ ಎರಡು ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳಲ್ಲಿ ಒಂದನ್ನು ನೋಡುತ್ತೇವೆ.","sw.boardMid":"ಫಲಕ <b>{m}</b> ತೋರಿಸುತ್ತಿದೆ; ಅದರ ಮಧ್ಯದ ಪರಮಾಣು {c} ಅನ್ನು ನೋಡುತ್ತೇವೆ.","sw.mix":"ಬಂಧಿಸುವ ಮೊದಲು ಪರಮಾಣು ತನ್ನ ಎಲೆಕ್ಟ್ರಾನ್ ಮೋಡಗಳನ್ನು (ಕಕ್ಷಕಗಳನ್ನು) <b>ಬೆರೆಸಿ</b> ಸಮಾನವಾದ ಹೊಸ ಮೋಡಗಳನ್ನು ಮಾಡುತ್ತದೆ; ಅವುಗಳನ್ನು ಸಂಕರ ಕಕ್ಷಕಗಳು ಎನ್ನುತ್ತಾರೆ. ಅವು ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ಸರಿಯುತ್ತವೆ, ಅದೇ ಆಕಾರವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.hyb1":"{c} 1 s ಮೋಡ + {k} p ಮೋಡ ಬೆರೆಸಿ {h} ಸಂಕರ ಕಕ್ಷಕಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಅವುಗಳ ಹೆಸರು <b>{hyb}</b>.","sw.hybN":"{c} 1 s ಮೋಡ + {k} p ಮೋಡಗಳು ಬೆರೆಸಿ {h} ಸಂಕರ ಕಕ್ಷಕಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಅವುಗಳ ಹೆಸರು <b>{hyb}</b>.","sw.tetra":"ಅವು ಒಂದು ಚತುಷ್ಫಲಕದ ಮೂಲೆಗಳ ಕಡೆಗೆ, ಸುಮಾರು 109.5° ಅಂತರದಲ್ಲಿ ತೋರಿಸುತ್ತವೆ.","sw.point":"ಅವು ಒಂದಕ್ಕೊಂದು {ang} ಅಂತರದಲ್ಲಿ ತೋರಿಸುತ್ತವೆ: {shape}.","sw.sh.tet":"ಒಂದು ಚತುಷ್ಫಲಕ (ತ್ರಿಭುಜ ತಳವಿರುವ ಪಿರಮಿಡ್)","sw.sh.tp":"ಒಂದು ಸಮತಲ ತ್ರಿಭುಜ","sw.sh.lin":"ಒಂದು ಸರಳ ರೇಖೆ","sw.sh.net":"ಚತುಷ್ಫಲಕಗಳ ತ್ರಿಮಿತೀಯ ಜಾಲ","sw.sh.layer":"ಷಡ್ಭುಜಗಳ ಸಮತಲ ಪದರಗಳು","sw.lp1":"ಒಂದು ಸಂಕರ ಕಕ್ಷಕದಲ್ಲಿ ಒಂದು <b>ಒಂಟಿ ಜೋಡಿ</b> (ಬಂಧದಲ್ಲಿಲ್ಲದ 2 ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು) ಇರುತ್ತದೆ, ಅದು ಹೆಚ್ಚು ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಂಧ ಕೋನ {ang} ಗೆ ಕುಗ್ಗುತ್ತದೆ: {shape} ಅಣು.","sw.lp2":"ಎರಡು ಸಂಕರ ಕಕ್ಷಕಗಳಲ್ಲಿ ತಲಾ ಒಂದು <b>ಒಂಟಿ ಜೋಡಿ</b> (ಬಂಧದಲ್ಲಿಲ್ಲದ 2 ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು) ಇರುತ್ತದೆ, ಅವು ಹೆಚ್ಚು ತಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಂಧ ಕೋನ {ang} ಗೆ ಕುಗ್ಗುತ್ತದೆ: {shape} ಅಣು.","sw.piGra":"ಉಳಿದ p ಮೋಡ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಅತಿಕ್ರಮಿಸಿ ಒಂದು ಹೆಚ್ಚುವರಿ ಬಂಧ (ಒಂದು π ಬಂಧ) ಮಾಡುತ್ತದೆ: ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಪದರಗಳ ಉದ್ದಕ್ಕೂ ಚಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಗ್ರಾಫೈಟ್ ವಿದ್ಯುತ್ ಹರಿಸುತ್ತದೆ ಮತ್ತು ಅದರ ಪದರಗಳು ಜಾರುತ್ತವೆ.","sw.piCo2":"ಉಳಿದ {u} p ಮೋಡಗಳು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಅತಿಕ್ರಮಿಸಿ {pi} ಹೆಚ್ಚುವರಿ ಬಂಧಗಳನ್ನು (π ಬಂಧಗಳು) ಮಾಡುತ್ತವೆ: ಆಕ್ಸಿಜನ್‌ಗಳೊಂದಿಗೆ ಎರಡು ದ್ವಿಬಂಧಗಳು.","sw.pi1":"ಉಳಿದ p ಮೋಡ ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಅತಿಕ್ರಮಿಸಿ ಒಂದು ಹೆಚ್ಚುವರಿ ಬಂಧ (ಒಂದು π ಬಂಧ) ಮಾಡುತ್ತದೆ: ಅದೇ ದ್ವಿಬಂಧ.","sw.pi2":"ಉಳಿದ {u} p ಮೋಡಗಳು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಅತಿಕ್ರಮಿಸಿ {pi} ಹೆಚ್ಚುವರಿ ಬಂಧಗಳನ್ನು (π ಬಂಧಗಳು) ಮಾಡುತ್ತವೆ: ಅದೇ ತ್ರಿಬಂಧ.","sw.empty1":"ಉಳಿದ p ಮೋಡ ಖಾಲಿಯಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಏಕ ಬಂಧಗಳು ಮಾತ್ರ ಇರುತ್ತವೆ.","sw.emptyN":"ಉಳಿದ {u} p ಮೋಡಗಳು ಖಾಲಿಯಾಗಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ಏಕ ಬಂಧಗಳು ಮಾತ್ರ ಇರುತ್ತವೆ.","sw.dia":"ಪ್ರತಿ ಕಾರ್ಬನ್ ಗಟ್ಟಿಯಾದ ತ್ರಿಮಿತೀಯ ಜಾಲದಲ್ಲಿ ಬೇರೆ 4 ಕಾರ್ಬನ್‌ಗಳೊಂದಿಗೆ ಬಂಧಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ವಜ್ರ ಅತ್ಯಂತ ಗಟ್ಟಿಯಾದ ನೈಸರ್ಗಿಕ ವಸ್ತು.","sw.single":"ನಾಲ್ಕೂ ಬಂಧಗಳು ಏಕ ಬಂಧಗಳು ಮತ್ತು ಸಮಾನ, ಆದ್ದರಿಂದ ಮೀಥೇನ್ ತುಂಬಾ ಸ್ಥಿರ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: NH₃ ಆರಿಸಿ, ನಂತರ H₂O, ಒಂಟಿ ಜೋಡಿಗಳು ಕೋನವನ್ನು ಹೇಗೆ ಕುಗ್ಗಿಸುತ್ತವೆ ನೋಡಿ.","sw.try2":"ಪ್ರಯತ್ನಿಸಿ: CH₄ ಆರಿಸಿ, ಕೋನ ಮತ್ತೆ 109.5° ಗೆ ತೆರೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಂಕರಣ (sp, sp², sp³)",
  "fsub":"ಕೇಂದ್ರ ಪರಮಾಣು ಒಂದು s ಮತ್ತು k p ಕಕ್ಷಕಗಳನ್ನು ಬೆರೆಸಿ k + 1 ಸಮಾನ ಸಂಕರ ಕಕ್ಷಕಗಳನ್ನು ಮಾಡುತ್ತದೆ; ಅವು ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ಇರುತ್ತವೆ: sp 180°, sp² 120°, sp³ 109.5°",
  "idea":"ಬಂಧ ರಚನೆಗೆ ಮೊದಲು ಕಾರ್ಬನ್‌ನಂತಹ ಪರಮಾಣು ತನ್ನ 2s ಕಕ್ಷಕವನ್ನು ಒಂದು, ಎರಡು ಅಥವಾ ಮೂರು 2p ಕಕ್ಷಕಗಳೊಂದಿಗೆ ಬೆರೆಸಿ ಸಮಾನ ಸಂಕರ ಕಕ್ಷಕಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಸಂಕರ ಕಕ್ಷಕಗಳು ಒಂದನ್ನೊಂದು ದೂರ ತಳ್ಳುವುದರಿಂದ ಬಂಧ ಕೋನಗಳು ನಿರ್ಧಾರವಾಗುತ್ತವೆ: sp ಸರಳರೇಖೆ, sp² ಸಮತಲ ತ್ರಿಭುಜ, sp³ ಚತುಷ್ಫಲಕ. ಸಂಕರ ಕಕ್ಷಕಗಳು σ ಬಂಧ ಮಾಡುತ್ತವೆ ಅಥವಾ ಒಂಟಿ ಜೋಡಿ ಹಿಡಿಯುತ್ತವೆ; ಉಳಿದ p ಕಕ್ಷಕಗಳು ಪಕ್ಕದಿಂದ ಅತಿವ್ಯಾಪಿಸಿ π ಬಂಧ ಮಾಡುತ್ತವೆ.",
  "p.m":"ಅಣು",
  "ex.gas":"🔥 ಗ್ಯಾಸ್ ಸ್ಟೌವಿನ ಮೀಥೇನ್","ex.fruit":"🍌 ಹಣ್ಣು ಮಾಗಿಸುವ ಈಥೀನ್","ex.weld":"🔧 ವೆಲ್ಡಿಂಗ್ ಟಾರ್ಚ್‌ನ ಈಥೈನ್","ex.carbon":"💎 ಗ್ರಾಫೈಟ್ ಮತ್ತು ವಜ್ರ",
  "mol.dia":"ವಜ್ರ (C)","mol.gra":"ಗ್ರಾಫೈಟ್ (C)",
  "sh.tet":"ಚತುಷ್ಫಲಕೀಯ","sh.tp":"ತ್ರಿಕೋನೀಯ ಸಮತಲ","sh.lin":"ರೇಖೀಯ","sh.pyr":"ಪಿರಮಿಡ್","sh.bent":"ಬಾಗಿದ","sh.net":"ಚತುಷ್ಫಲಕಗಳ ತ್ರಿಮಿತೀಯ ಜಾಲ","sh.layer":"ಸಮತಲ ಷಡ್ಭುಜ ಪದರಗಳು",
  "v.c":"ಕೇಂದ್ರ ಪರಮಾಣು","v.hyb":"ಸಂಕರಣ","v.h":"ಸಂಕರ ಕಕ್ಷಕಗಳು","v.u":"ಬೆರೆಯದ p ಕಕ್ಷಕಗಳು","v.ang":"ಬಂಧ ಕೋನ","v.sh":"ಆಕಾರ","v.s":"s ಗುಣ","v.sg":"ಪರಮಾಣುವಿನ σ ಬಂಧಗಳು","v.pi":"ಪರಮಾಣುವಿನ π ಬಂಧಗಳು","v.lp":"ಒಂಟಿ ಜೋಡಿಗಳು",
  "t1":"{f}: ಕೇಂದ್ರ {c} ಪರಮಾಣು ಒಂದು s ಮತ್ತು {k} p ಕಕ್ಷಕಗಳನ್ನು ಬೆರೆಸಿ {h} ಸಮಾನ {hyb} ಸಂಕರ ಕಕ್ಷಕಗಳನ್ನು ಮಾಡುತ್ತದೆ; {u} p ಕಕ್ಷಕಗಳು ಬೆರೆಯದೆ ಉಳಿಯುತ್ತವೆ.",
  "t2":"ಸಂಕರ ಕಕ್ಷಕಗಳು ಸಾಧ್ಯವಾದಷ್ಟು ದೂರ ಇರುತ್ತವೆ: {ang}, {sh} ಆಕಾರ. ಪ್ರತಿಯೊಂದರಲ್ಲಿ {s} % s ಗುಣ.",
  "t2lp":"{lp} ಸಂಕರ ಕಕ್ಷಕಗಳಲ್ಲಿ ಒಂಟಿ ಜೋಡಿ ಇದೆ; ಅದು ಬಂಧ ಕೋನವನ್ನು ಕುಗ್ಗಿಸುತ್ತದೆ.",
  "t2pi":"ಬೆರೆಯದ p ಕಕ್ಷಕಗಳು ಪಕ್ಕದಿಂದ ಅತಿವ್ಯಾಪಿಸಿ {pi} π ಬಂಧಗಳನ್ನು ಮಾಡುತ್ತವೆ.",
  "t2e":"ಬೆರೆಯದ p ಕಕ್ಷಕಗಳು ಖಾಲಿಯಾಗಿ ಉಳಿಯುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಈಥೈನ್‌ನ C≡C ಬಂಧ ಈಥೀನ್‌ನ C=C ಗಿಂತ ಏಕೆ ಚಿಕ್ಕದು ಮತ್ತು ಬಲವಾದದ್ದು? (ಹೆಚ್ಚು s ಗುಣ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹತ್ತಿರ ಇಡುತ್ತದೆ; ಎರಡು π ಬಂಧಗಳು σ ಬಂಧಕ್ಕೆ ಸೇರುತ್ತವೆ.)",
  "t4.gas":"ಮೀಥೇನ್ ನೈಸರ್ಗಿಕ ಅನಿಲ (ಸಿಎನ್‌ಜಿ) ಮತ್ತು ಜೈವಿಕ ಅನಿಲದ ಮುಖ್ಯ ಅನಿಲ. ಅದರ ಕಾರ್ಬನ್ sp³: 109.5° ನಲ್ಲಿ ನಾಲ್ಕು ಸಮಾನ C–H ಬಂಧಗಳು, ಎಲ್ಲವೂ σ; ಆದ್ದರಿಂದ ಮೀಥೇನ್ ತುಂಬಾ ಸ್ಥಿರ ಇಂಧನ.",
  "t4.fruit":"ಈಥೀನ್ (ಎಥಿಲೀನ್) ಮಾಗಿದ ಹಣ್ಣುಗಳು ಬಿಡುಗಡೆ ಮಾಡುವ ಸಸ್ಯ ಹಾರ್ಮೋನ್; ಆದ್ದರಿಂದ ಕಾಯಿಗಳ ಜೊತೆ ಒಂದು ಮಾಗಿದ ಬಾಳೆಹಣ್ಣು ಇಟ್ಟರೆ ಅವು ಬೇಗ ಮಾಗುತ್ತವೆ. ಅದರ C=C ದ್ವಿಬಂಧ ಒಂದು σ ಮತ್ತು ಒಂದು π ಬಂಧ.",
  "t4.weld":"ಈಥೈನ್ (ಅಸಿಟಿಲೀನ್) ಆಮ್ಲಜನಕದಲ್ಲಿ ಸುಮಾರು 3100 °C ನಲ್ಲಿ ಉರಿಯುತ್ತದೆ; ಉಕ್ಕನ್ನು ಬೆಸುಗೆ ಹಾಕುವಷ್ಟು ಬಿಸಿ. ಪ್ರತಿ ಕಾರ್ಬನ್ sp: ನೇರ H–C≡C–H ಅಣು, ಕಾರ್ಬನ್‌ಗಳ ನಡುವೆ ಒಂದು σ, ಎರಡು π ಬಂಧಗಳು.",
  "t4.carbon":"ವಜ್ರದಲ್ಲಿ ಪ್ರತಿ ಕಾರ್ಬನ್ sp³, ನಾಲ್ಕು ಕಾರ್ಬನ್‌ಗಳೊಂದಿಗೆ ದೃಢ ತ್ರಿಮಿತೀಯ ಜಾಲದಲ್ಲಿ ಬಂಧಿತ: ಅತ್ಯಂತ ಗಟ್ಟಿಯಾದ ನೈಸರ್ಗಿಕ ವಸ್ತು. ಗ್ರಾಫೈಟ್‌ನಲ್ಲಿ ಪ್ರತಿ ಕಾರ್ಬನ್ sp², ಸಮತಲ ಪದರಗಳಲ್ಲಿ; ಉಳಿದ p ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಪದರಗಳಲ್ಲಿ ಚಲಿಸುವುದರಿಂದ ಅದು ವಿದ್ಯುತ್ ವಾಹಕ, ಪದರಗಳು ಜಾರುತ್ತವೆ (ಪೆನ್ಸಿಲ್ ಸೀಸ).",
  "c.mix":"{c} ಕಕ್ಷಕಗಳು: ಮೊದಲು → ನಂತರ","c.ene":"ಶಕ್ತಿ ↑","c.s":"s ಗುಣ {s} %","c.e":"{n} ಹೊರ ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು","c.lp":"ಒಂಟಿ ಜೋಡಿ","c.bonds":"ಪರಮಾಣುವಿನ ಬಂಧಗಳು",
  "c.gas":"ಗ್ಯಾಸ್ ಸ್ಟೌವ್","c.fruit":"ಮಾಗುತ್ತಿರುವ ಹಣ್ಣು","c.weld":"ವೆಲ್ಡಿಂಗ್ ಟಾರ್ಚ್","c.carbon":"ಪೆನ್ಸಿಲ್ ಮತ್ತು ವಜ್ರ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f}. ಕೇಂದ್ರ {c} ಪರಮಾಣುವಿನ ಸಂಕರಣ, ಬಂಧ ಕೋನ, % s ಗುಣ ಏನು? ಆ ಪರಮಾಣು ಎಷ್ಟು σ ಮತ್ತು π ಬಂಧ ಮಾಡುತ್ತದೆ?",
  "s1a":"{c} ಮೇಲಿನ σ ಬಂಧಗಳು + ಒಂಟಿ ಜೋಡಿಗಳು = {sg} + {lp} = {h} → {hyb}",
  "s1b":"{h} ಸಂಕರ ಕಕ್ಷಕಗಳು → {ang}; s ಗುಣ = 1 ÷ {h} = {s} %",
  "s1c":"ಬೆರೆಯದ p ಕಕ್ಷಕಗಳು: {u} → π ಬಂಧಗಳು: {pi}",
  "a1":"{hyb}, {ang}, {s} % s · σ {sg}, π {pi}",
  "q2":"ಒಂದು ಕೇಂದ್ರ ಪರಮಾಣು {sg} σ ಬಂಧ ಮಾಡುತ್ತದೆ ಮತ್ತು ಅದರ ಮೇಲೆ {lp} ಒಂಟಿ ಜೋಡಿಗಳಿವೆ. ಅದರ ಸಂಕರಣ ಮತ್ತು ಸಂಕರ ಕಕ್ಷಕಗಳ ನಡುವಿನ ಆದರ್ಶ ಕೋನ ಏನು?",
  "s2a":"ಸ್ಟೆರಿಕ್ ಸಂಖ್ಯೆ = σ ಬಂಧಗಳು + ಒಂಟಿ ಜೋಡಿಗಳು = {sg} + {lp} = {h}",
  "s2b":"{h} ಸಂಕರ ಕಕ್ಷಕಗಳು → {hyb} → {ang}",
  "q3":"{f} ({st}) ನಲ್ಲಿ ಎಷ್ಟು σ ಮತ್ತು π ಬಂಧಗಳಿವೆ?",
  "s3a":"ಏಕಬಂಧ = 1 σ · ದ್ವಿಬಂಧ = 1 σ + 1 π · ತ್ರಿಬಂಧ = 1 σ + 2 π",
  "s3b":"ಎಣಿಕೆ: {s} ಏಕ, {d} ದ್ವಿ, {t} ತ್ರಿ ಬಂಧಗಳು",
  "q4":"{hyb} ಸಂಕರ ಕಕ್ಷಕದಲ್ಲಿ s ಗುಣ ಮತ್ತು p ಗುಣ ಎಷ್ಟು ಶೇಕಡ?",
  "s4a":"{hyb}: 1 s + {k} p ಕಕ್ಷಕಗಳು ಬೆರೆತು {h} ಸಂಕರ ಕಕ್ಷಕಗಳು",
  "a4":"s {s} %, p {p} %"
 }
},
kw:{
  en:{law:["hybridisation","hybridization","hybrid orbital","sp3","sp2","sp³","sp²","s character","s-character","sigma bond","pi bond"],
    ex:{gas:["gas stove","methane","natural gas","biogas","cng"],fruit:["ripening","ripen","banana","ethene","ethylene"],weld:["welding","ethyne","acetylene","torch"],carbon:["graphite","diamond","pencil"]},
    param:{},hy:["hybridisation","hybridization","hybrid orbital"],
    mch4:["methane","ch4","ch₄"],mc2h4:["ethene","ethylene","c2h4","c₂h₄"],mc2h2:["ethyne","acetylene","c2h2","c₂h₂"],mdia:["diamond"],mgra:["graphite"],mnh3:["ammonia","nh3","nh₃"],mh2o:["water","h2o","h₂o"],mbf3:["bf3","bf₃","boron trifluoride"],mbecl:["becl2","becl₂","beryllium chloride"],mco2:["carbon dioxide","co2","co₂"]},
  es:{law:["hibridación","orbital híbrido","orbitales híbridos","carácter s","enlace sigma","enlace pi"],
    ex:{gas:["cocina de gas","metano","gas natural","biogás"],fruit:["madurar","maduración","plátano","eteno","etileno"],weld:["soldadura","soplete","etino","acetileno"],carbon:["grafito","diamante","lápiz"]},
    param:{},hy:["hibridación","orbital híbrido","orbitales híbridos"],
    mch4:["metano"],mc2h4:["eteno","etileno"],mc2h2:["etino","acetileno"],mdia:["diamante"],mgra:["grafito"],mnh3:["amoníaco","amoniaco"],mh2o:["agua"],mbf3:["trifluoruro de boro"],mbecl:["cloruro de berilio"],mco2:["dióxido de carbono"]},
  hi:{law:["संकर कक्षक","कार्बन का संकरण","कक्षकों का संकरण","s लक्षण","σ आबंध","π आबंध"],
    ex:{gas:["गैस चूल्हे","मेथेन","प्राकृतिक गैस","बायोगैस"],fruit:["पकते","पकाती","केले","एथीन","एथिलीन"],weld:["वेल्डिंग","एथाइन","ऐसीटिलीन"],carbon:["ग्रेफाइट","हीरा","हीरे","पेंसिल"]},
    param:{},hy:["संकर कक्षक","कार्बन का संकरण","कक्षकों का संकरण","sp संकरण","sp² संकरण","sp³ संकरण","sp2 संकरण","sp3 संकरण"],
    mch4:["मेथेन"],mc2h4:["एथीन","एथिलीन"],mc2h2:["एथाइन","ऐसीटिलीन"],mdia:["हीरे में","हीरा"],mgra:["ग्रेफाइट में"],mnh3:["अमोनिया"],mh2o:["जल के","पानी"],mbf3:["बोरॉन ट्राइफ्लोराइड"],mbecl:["बेरिलियम क्लोराइड"],mco2:["कार्बन डाइऑक्साइड"]},
  te:{law:["సంకరీకరణ","సంకర ఆర్బిటాల్","s లక్షణ","σ బంధ","π బంధ"],
    ex:{gas:["గ్యాస్ స్టవ్","మీథేన్","సహజ వాయువు","బయోగ్యాస్"],fruit:["పండించే","పండుతున్న","అరటి","ఈథీన్","ఇథిలీన్"],weld:["వెల్డింగ్","ఈథైన్","ఎసిటిలీన్"],carbon:["గ్రాఫైట్","వజ్ర","పెన్సిల్"]},
    param:{},hy:["సంకరీకరణ","సంకర ఆర్బిటాల్"],
    mch4:["మీథేన్"],mc2h4:["ఈథీన్","ఇథిలీన్"],mc2h2:["ఈథైన్","ఎసిటిలీన్"],mdia:["వజ్రంలో","వజ్రం"],mgra:["గ్రాఫైట్‌లో"],mnh3:["అమ్మోనియా"],mh2o:["నీటి","నీరు"],mbf3:["బోరాన్ ట్రైఫ్లోరైడ్"],mbecl:["బెరీలియం క్లోరైడ్"],mco2:["కార్బన్ డయాక్సైడ్"]},
  ta:{law:["இனக்கலப்பு","s பண்பு","σ பிணைப்பு","π பிணைப்பு"],
    ex:{gas:["எரிவாயு அடுப்பு","மீத்தேன்","இயற்கை எரிவாயு","உயிர்வாயு"],fruit:["பழுக்க","வாழைப்பழ","ஈத்தீன்","எத்திலீன்"],weld:["பற்றவைப்பு","ஈத்தைன்","அசிட்டிலீன்"],carbon:["கிராஃபைட்","வைர","பென்சில்"]},
    param:{},hy:["இனக்கலப்பு"],
    mch4:["மீத்தேன்"],mc2h4:["ஈத்தீன்","எத்திலீன்"],mc2h2:["ஈத்தைன்","அசிட்டிலீன்"],mdia:["வைரத்தில்"],mgra:["கிராஃபைட்டில்"],mnh3:["அம்மோனியா"],mh2o:["நீர் மூலக்கூறு"],mbf3:["போரான் ட்ரைஃபுளூரைடு"],mbecl:["பெரிலியம் குளோரைடு"],mco2:["கார்பன் டைஆக்சைடு"]},
  kn:{law:["ಸಂಕರ ಕಕ್ಷಕ","ಕಾರ್ಬನ್ ಸಂಕರಣ","ಕಕ್ಷಕಗಳ ಸಂಕರಣ","s ಗುಣ","σ ಬಂಧ","π ಬಂಧ"],
    ex:{gas:["ಗ್ಯಾಸ್ ಸ್ಟೌ","ಮೀಥೇನ್","ನೈಸರ್ಗಿಕ ಅನಿಲ","ಜೈವಿಕ ಅನಿಲ"],fruit:["ಮಾಗಿಸುವ","ಮಾಗುವ","ಬಾಳೆ","ಈಥೀನ್","ಎಥಿಲೀನ್"],weld:["ವೆಲ್ಡಿಂಗ್","ಈಥೈನ್","ಅಸಿಟಿಲೀನ್"],carbon:["ಗ್ರಾಫೈಟ್","ವಜ್ರ","ಪೆನ್ಸಿಲ್"]},
    param:{},hy:["ಸಂಕರ ಕಕ್ಷಕ","ಕಾರ್ಬನ್ ಸಂಕರಣ","ಕಕ್ಷಕಗಳ ಸಂಕರಣ","sp ಸಂಕರಣ","sp² ಸಂಕರಣ","sp³ ಸಂಕರಣ","sp2 ಸಂಕರಣ","sp3 ಸಂಕರಣ"],
    mch4:["ಮೀಥೇನ್"],mc2h4:["ಈಥೀನ್","ಎಥಿಲೀನ್"],mc2h2:["ಈಥೈನ್","ಅಸಿಟಿಲೀನ್"],mdia:["ವಜ್ರದಲ್ಲಿ","ವಜ್ರ"],mgra:["ಗ್ರಾಫೈಟ್‌ನಲ್ಲಿ"],mnh3:["ಅಮೋನಿಯಾ"],mh2o:["ನೀರಿನ ಅಣು"],mbf3:["ಬೋರಾನ್ ಟ್ರೈಫ್ಲೋರೈಡ್"],mbecl:["ಬೆರಿಲಿಯಮ್ ಕ್ಲೋರೈಡ್"],mco2:["ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"]}
}
});
})(window.TB);
