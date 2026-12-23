// Sex-linked Inheritance (colour blindness, haemophilia) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk
// points, problems, prompt parsing and every string in 6 languages. General education only. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick,exT}=TB;
const ID='sexlinked', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const XA='Xᴬ', Xa='Xᵃ';
const MOM=['XᴬXᴬ','XᴬXᵃ','XᵃXᵃ'], DAD=['XᴬY','XᵃY'];
const gm=g=>[g.slice(0,2),g.slice(2)];                       // 'XᴬXᵃ' → ['Xᴬ','Xᵃ'];  'XᴬY' → ['Xᴬ','Y']
const kid=(e,s)=>s==='Y'?e+'Y':(e===Xa&&s===XA?s+e:e+s);     // daughters written with Xᴬ first
const fix=p=>{ if(!MOM.includes(p.m)) p.m=MOM[1]; if(!DAD.includes(p.f)) p.f=DAD[0]; return p; };   // any unknown choice falls back to the default cross
const st=g=>g.endsWith('Y')?(g==='XᵃY'?'a':'n'):(g==='XᵃXᵃ'?'a':g==='XᴬXᵃ'?'c':'n');
function cross(m,f){ const E=gm(m), S=gm(f), cells=[]; E.forEach(e=>S.forEach(s=>cells.push(kid(e,s))));
  const sons=cells.filter(g=>g.endsWith('Y')), dau=cells.filter(g=>!g.endsWith('Y'));
  const ps=sons.filter(g=>st(g)==='a').length/2*100, pd=dau.filter(g=>st(g)==='a').length/2*100, pc=dau.filter(g=>st(g)==='c').length/2*100;
  return {E,S,cells,sons,dau,ps,pd,pc,pa:cells.filter(g=>st(g)==='a').length/4*100}; }
const SC={n:()=>THEME.good,c:()=>THEME.gold,a:()=>THEME.force};
TB.topic({
id:ID, subj:'bio', ord:29, short:'XᴬXᵃ × XᴬY',
hint:[],
route:[{re:'(^|[^a-z])x\\^?[a-zᴬᵃᴮᵇᴴʰᶜ]\\s?(x\\^?[a-zᴬᵃᴮᵇᴴʰᶜ]|y)(?![a-z])', kw:'sx', s:8}],   // X-linked genotypes (XᴬXᵃ, XbY) and colour-blind / haemophilia words beat Mendel's Tt crosses
formula:'XᴬXᵃ × XᴬY → XᴬXᴬ, XᴬXᵃ, XᴬY, XᵃY',
params:{ m:{l:'p.m',choice:MOM}, f:{l:'p.f',choice:DAD} },
examples:[
  {id:'father',set:{m:'XᴬXᴬ',f:'XᵃY'}},
  {id:'pedigree',set:{m:'XᴬXᵃ',f:'XᵃY'}},
  {id:'cards',set:{m:'XᵃXᵃ',f:'XᴬY'}},
  {id:'haemo',set:{m:'XᴬXᵃ',f:'XᴬY'}}
],
calc(p){ fix(p); return cross(p.m,p.f); },
vals(p,r,ex){ fix(p); const aff=exT(this,ex,'aff');
  return [[tx('p.m'),p.m],[tx('p.f'),p.f],[tx('v.sa',{aff}),fmt(r.ps)+' %'],[tx('v.da',{aff}),fmt(r.pd)+' %'],[tx('v.dc'),fmt(r.pc)+' %'],[tx('v.any',{aff}),fmt(r.pa)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], hae=ex.id==='haemo', S=(k,v)=>tx('sw.'+k,v), U=a=>{ const u=[...new Set(a)]; return u.length>1?S('or',{a:u.slice(0,-1).join(', '),b:u[u.length-1]}):u.join(''); };
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); genotypes and numbers are filled in with {placeholders}.
  const sm=st(p.m), sf=st(p.f);
  const who=S('who',{m:p.m,f:p.f,ms:S('m_'+(sm==='a'&&hae?'ah':sm)),fs:S('f_'+(sf==='a'&&hae?'ah':sf==='a'?'a':'n'))});
  out.push(['father','pedigree','cards','haemo'].includes(ex.id)?S('ex_'+ex.id)+' '+who:who);
  out.push(S('idea',{xx:'XX',xy:'XY'}));
  out.push(S(hae?'sonsH':'sons',{s:U(r.sons),p:fmt(r.ps)}));
  out.push(S(hae?'dauH':'dau',{d:U(r.dau),p:fmt(r.pd),c:fmt(r.pc)}));
  out.push(S(hae?'docH':'doc')+' '+S('try'));
  return out; },
talk(p,r,ex){ fix(p); const aff=exT(this,ex,'aff');
  return [tx('t1',{m:p.m,e1:r.E[0],e2:r.E[1],f:p.f,x:r.S[0]}),tx('t2',{ps:fmt(r.ps),aff}),tx('t3.'+ex.id),tx('t4',{pd:fmt(r.pd),pc:fmt(r.pc),aff}),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){fix(p); 
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, aff=exT(this,ex,'aff'), done=t>=999, ph=done?1:(t%7)/7, fill=done?4:Math.floor(clamp((ph-0.12)/0.6,0,1)*4.999);
  // ---- parents
  const par=[[100,p.m,'c.mother','#ec407a',st(p.m)],[290,p.f,'c.father','#5c6bc0',st(p.f)]];
  par.forEach(([x,g,k,col,s])=>{ person(c,x,200,1.5,col); label(c,(k==='c.mother'?'♀ ':'♂ ')+tx(k),x,224,THEME.ink,15); label(c,g,x,254,SC[s](),18); });
  // ---- Punnett square: rows = eggs (mother), columns = sperm (father)
  const sx=560, sy=110, cs=118;
  label(c,tx('c.sperm'),sx+cs,sy-62,THEME.muted,13); label(c,tx('c.eggs'),sx-62,sy-30,THEME.muted,13);
  // gametes travel from the parents to the square
  if(!done){ const k=clamp(ph/0.12,0,1); c.fillStyle=THEME.gold;
    r.E.forEach((e,i)=>{ const x=100+(sx-30-100)*k, y=150+(sy+cs*i+cs/2-150)*k; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); });
    r.S.forEach((s,j)=>{ const x=290+(sx+cs*j+cs/2-290)*k, y=120+(sy-26-120)*k; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }); }
  r.S.forEach((s,j)=>label(c,s,sx+cs*j+cs/2,sy-26,THEME.gold,20)); r.E.forEach((e,i)=>label(c,e,sx-30,sy+cs*i+cs/2,THEME.gold,20));
  for(let i=0;i<2;i++) for(let j=0;j<2;j++){ const n=i*2+j, x=sx+cs*j, y=sy+cs*i, g=r.cells[n], s=st(g), boy=g.endsWith('Y');
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x,y,cs,cs);
    if(n<fill){ c.fillStyle=s==='a'?'rgba(255,95,168,0.22)':s==='c'?'rgba(255,201,77,0.22)':'rgba(61,220,151,0.18)'; c.fillRect(x+2,y+2,cs-4,cs-4);
      label(c,(boy?'♂ ':'♀ ')+g,x+cs/2,y+22,THEME.ink,16); person(c,x+cs/2,y+cs-30,0.62,boy?'#5c6bc0':'#ec407a');
      label(c,tx('st.'+s),x+cs/2,y+cs-14,SC[s](),12); } }
  // ---- the setting (bottom left)
  c.fillStyle=THEME.panel; rr(c,20,290,400,180,14); c.fill();
  if(id==='cards'||id==='father'){ // a red-green dot card: the number is hidden in red dots among green ones
    const cx=id==='cards'?120:330, cy=380, R=70, pulse=0.5+0.5*Math.sin(t*2);
    c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.fillStyle='#f5f0e1'; c.fill(); c.clip();
    for(let i=0;i<90;i++){ const a=i*2.399, rd=R*Math.sqrt((i+0.5)/90), x=cx+Math.cos(a)*rd, y=cy+Math.sin(a)*rd, inN=Math.abs(x-cx)<R*0.34&&Math.abs(y-cy)<R*0.5&&(Math.abs(x-cx)>R*0.18||Math.abs(y-cy)<R*0.12);
      c.fillStyle=inN?`rgba(214,${70+Math.round(50*(1-pulse))},60,1)`:(i%3?'#7cb342':'#9ccc65'); c.beginPath(); c.arc(x,y,5.5,0,7); c.fill(); }
    c.restore();
    if(id==='father'){ // father's glasses and the traffic light he must learn by position
      c.fillStyle='#37474f'; rr(c,60,310,46,120,10); c.fill(); ['#e53935','#ffb300','#43a047'].forEach((col,i)=>{ c.fillStyle=(Math.floor(t*1.2)%3===i||done)?col:'rgba(120,120,120,0.6)'; c.beginPath(); c.arc(83,333+i*38,14,0,7); c.fill(); });
      c.strokeStyle=THEME.ink; c.lineWidth=3; [170,214].forEach(x=>{ c.beginPath(); c.arc(x,380,18,0,7); c.stroke(); }); c.beginPath(); c.moveTo(188,380); c.lineTo(196,380); c.stroke(); }
    else { for(let i=0;i<6;i++){ const x=230+(i%3)*58, y=346+Math.floor(i/3)*70, ok=i!==2&&i!==4; person(c,x,y+26,0.5,THEME.muted); label(c,ok?'✓':'✗',x+18,y-20,ok?THEME.good:THEME.force,13); } }
  } else if(id==='pedigree'){ // generations: square = male, circle = female, filled = affected, half = carrier
    const sym=(x,y,male,s)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); if(male) c.rect(x-14,y-14,28,28); else c.arc(x,y,14,0,7);
      c.fillStyle=s==='a'?THEME.force:'rgba(0,0,0,0)'; c.fill(); c.stroke(); if(s==='c'){ c.save(); c.clip(); c.fillStyle=THEME.gold; c.fillRect(x-14,y-14,14,28); c.restore(); } };
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(80,320); c.lineTo(160,320); c.moveTo(120,320); c.lineTo(120,366); c.moveTo(134,380); c.lineTo(220,380); c.moveTo(177,380); c.lineTo(177,420); c.moveTo(80,420); c.lineTo(338,420); c.stroke();
    sym(66,320,true,'a'); sym(174,320,false,'n'); sym(120,380,false,st(p.m)); sym(234,380,true,st(p.f));
    const lit=done?4:Math.floor(t*1.5)%5; r.cells.forEach((g,i)=>{ const x=80+i*86; c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(x,420); c.lineTo(x,436); c.stroke(); sym(x,452,g.endsWith('Y'),i<lit?st(g):'n'); });
  } else { // haemophilia: a small cut, clotting fast (normal) or slowly
    const k=done?1:(t%4)/4;
    c.fillStyle='#ffcc80'; rr(c,40,320,180,110,30); c.fill(); c.strokeStyle='#b71c1c'; c.lineWidth=4; c.beginPath(); c.moveTo(80,375); c.lineTo(180,375); c.stroke();
    for(let i=0;i<5;i++){ const y=380+((k*60+i*12)%60); c.fillStyle='#c62828'; c.beginPath(); c.arc(100+i*18,y,5,0,7); c.fill(); }
    // clotting-factor threads join up (normal) — the faulty gene leaves gaps
    c.strokeStyle=THEME.good; c.lineWidth=3; for(let i=0;i<6;i++){ const L=clamp(k*1.4-i*0.12,0,1)*40; c.beginPath(); c.moveTo(250+i*24,330); c.lineTo(250+i*24+L*0.5,330+L); c.stroke(); }
    c.strokeStyle=THEME.force; c.setLineDash([5,6]); for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(250+i*24,400); c.lineTo(262+i*24,440); c.stroke(); } c.setLineDash([]);
    label(c,'Xᴬ ✓',330,370,THEME.good,14); label(c,'Xᵃ ✗',330,456,THEME.force,14); label(c,'🩸',60,340,THEME.ink,16); }
  // ---- what to expect
  readout(c,[tx('r.s',{p:fmt(r.ps),aff}),tx('r.d',{p:fmt(r.pd),c:fmt(r.pc),aff})],470,380);
  // legend
  ['n','c','a'].forEach((s,i)=>label(c,'■ '+tx('st.'+s),520+i*150,505,SC[s](),13));
},
problems(p,r,ex){
  const aff=exT(this,ex,'aff');
  const cur={from:true,q:tx('q1',{m:p.m,f:p.f,aff}),steps:[tx('s1a',{e1:r.E[0],e2:r.E[1],x:r.S[0]}),tx('s1b',{d1:r.dau[0],d2:r.dau[1],s1:r.sons[0],s2:r.sons[1]})],ans:tx('a1',{ps:fmt(r.ps),pd:fmt(r.pd)})};
  const [m2,f2]=pick([['XᴬXᵃ','XᴬY'],['XᴬXᴬ','XᵃY'],['XᴬXᵃ','XᵃY'],['XᵃXᵃ','XᴬY']]), R2=cross(m2,f2);
  const q2={q:tx('q2',{m:m2,f:f2}),steps:[tx('s2a',{d1:R2.dau[0],d2:R2.dau[1]}),tx('s2b')],ans:tx('a2',{p:fmt(R2.pc)})};
  const n=pick([4,6,8,10,12,20]);
  const q3={q:tx('q3',{n}),steps:[tx('s3a'),`${n} ÷ 2 = ${n/2}`],ans:tx('a3',{k:n/2})};
  const pm=pick([4,5,6,8,10]), q=pm/100, q2v=q*q;
  const q4={q:tx('q4',{pm}),steps:[tx('s4a',{q:fmt(q,2)}),tx('s4b',{q:fmt(q,2),q2:fmt(q2v,4)})],ans:tx('a4',{g:fmt(q2v*100,2)})};
  const s5=pick(['gh','bee','fly','hen']), F5={gh:[24,23],bee:[32,16],fly:[8,8],hen:[78,78]}[s5];
  const q5={q:tx('q5',{sp:tx('sp.'+s5),f:F5[0],sys:tx('sys.'+s5)}),steps:[tx('s5.'+s5),s5==='gh'?`${F5[0]} − 1 = ${F5[1]}`:s5==='bee'?`${F5[0]} ÷ 2 = ${F5[1]}`:`2n = ${F5[1]}`],ans:tx('a5',{m:F5[1]})};
  const k6=pick(['d','k','t']), S6={d:['45 + 2',47],k:['44 + 3',47],t:['44 + 1',45]}[k6];
  const q6={q:tx('q6',{k:tx('k.'+k6)}),steps:[tx('s6a',{sum:S6[0],m:S6[1]}),tx('s6.'+k6)],ans:tx('a6',{sy:tx('sy.'+k6),m:S6[1]})};
  const k7=pick([2,3,4,5]), d7=Math.pow(2,k7);
  const q7={q:tx('q7',{k:k7}),steps:[tx('s7a'),`(½)${['','','²','³','⁴','⁵'][k7]} = 1/${d7}`],ans:tx('a7',{d:d7,p:fmt(100/d7,1)})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
// a pedigree, test-card or haemophilia word beats "colour-blind father" (which most prompts contain)
pickEx(x){ const P=(this.KW||{}).pk||{}; const id=['haemo','pedigree','cards'].find(k=>TB.has(x.q,P[k]||[])); return id?this.examples.find(e=>e.id===id):null; },
parse(q,nums,setP,x){
  const raw=x.raw.replace(/\^/g,''), K=x.KW, AL='A-Za-zᴬᵃᴮᵇᴴʰᶜᴰᵈᴺⁿ', dom=ch=>/[A-Zᴬᴮᴴᴰᴺ]/.test(ch);
  const fem=new RegExp('X\\s?(['+AL+'])\\s?X\\s?(['+AL+'])','u'), mal=new RegExp('X\\s?(['+AL+'])\\s?Y(?![a-z])','u');
  const fm=fem.exec(raw), mm=mal.exec(fm?raw.slice(0,fm.index)+' '.repeat(fm[0].length)+raw.slice(fm.index+fm[0].length):raw);
  if(fm){ const d=(dom(fm[1])?1:0)+(dom(fm[2])?1:0); setP('m',MOM[2-d]); }
  else if(x.has(q,K.maff)) setP('m','XᵃXᵃ'); else if(x.has(q,K.mcar)) setP('m','XᴬXᵃ'); else if(x.has(q,K.mnorm)) setP('m','XᴬXᴬ');
  if(mm) setP('f',dom(mm[1])?'XᴬY':'XᵃY');
  else if(x.has(q,K.faff)) setP('f','XᵃY'); else if(x.has(q,K.fnorm)) setP('f','XᴬY'); },
tests:[
  ["en","colour-blind father and a mother with normal vision (not a carrier): what about their children?","father",{"m":"XᴬXᴬ","f":"XᵃY"}],
  ["en","family pedigree: carrier mother XAXa and colour blind father XaY","pedigree",{"m":"XᴬXᵃ","f":"XᵃY"}],
  ["en","red-green test cards: a colour-blind mother and a father with normal vision","cards",{"m":"XᵃXᵃ","f":"XᴬY"}],
  ["en","haemophilia: carrier mother XHXh and normal father XHY","haemo",{"m":"XᴬXᵃ","f":"XᴬY"}],
  ["es","padre daltónico XaY y madre portadora XAXa: árbol genealógico","pedigree",{"m":"XᴬXᵃ","f":"XᵃY"}],
  ["es","hemofilia: madre portadora y padre sano","haemo",{"m":"XᴬXᵃ","f":"XᴬY"}],
  ["hi","वर्णांध पिता XaY और सामान्य माता XAXA: बच्चों में वर्णांधता","father",{"m":"XᴬXᴬ","f":"XᵃY"}],
  ["hi","हीमोफ़ीलिया: वाहक माता XHXh, सामान्य पिता XHY","haemo",{"m":"XᴬXᵃ","f":"XᴬY"}],
  ["te","వంశవృక్షం: వాహక తల్లి XAXa, వర్ణాంధ తండ్రి XaY","pedigree",{"m":"XᴬXᵃ","f":"XᵃY"}],
  ["ta","சிவப்பு-பச்சை சோதனை அட்டை: நிறக்குருடு தாய் XaXa, இயல்பான தந்தை XAY","cards",{"m":"XᵃXᵃ","f":"XᴬY"}],
  ["kn","ಹಿಮೋಫಿಲಿಯಾ: ವಾಹಕ ತಾಯಿ XHXh ಮತ್ತು ಸಾಮಾನ್ಯ ತಂದೆ XHY","haemo",{"m":"XᴬXᵃ","f":"XᴬY"}]
],
i18n:{
 en:{
   "sw.or":"{a} or {b}","sw.who":"Mother {m} is {ms}; father {f} is {fs}.","sw.m_n":"normal, not a carrier","sw.m_c":"a <b>carrier</b> (healthy, but one X has the faulty gene)","sw.m_a":"colour-blind","sw.m_ah":"affected","sw.f_n":"normal","sw.f_a":"colour-blind","sw.f_ah":"affected","sw.ex_father":"A family asks: will our children be colour-blind (mixing up red and green)?","sw.ex_pedigree":"A family tree (pedigree) tracks red-green colour blindness.","sw.ex_cards":"At school, red-green dot cards test colour vision.","sw.ex_haemo":"Haemophilia means blood clots very slowly after a cut.","sw.idea":"The gene sits on the <b>X chromosome</b> (a thread of genes). Girls are {xx}, boys {xy}. Xᵃ carries the fault: a girl needs two Xᵃ to show it, a boy needs only one.","sw.sons":"A son gets his only X from his mother (his Y comes from the father). So sons are {s}: <b>{p} %</b> of sons are colour-blind.","sw.sonsH":"A son gets his only X from his mother (his Y comes from the father). So sons are {s}: <b>{p} %</b> of sons have haemophilia.","sw.dau":"A daughter gets one X from each parent: {d}. So <b>{p} %</b> of daughters are colour-blind, and {c} % are carriers.","sw.dauH":"A daughter gets one X from each parent: {d}. So <b>{p} %</b> of daughters have haemophilia, and {c} % are carriers.","sw.doc":"Only an eye doctor can test colour vision properly.","sw.docH":"This is only a general picture: doctors test for haemophilia and treat it.","sw.try":"Try it: change a parent and watch the 4 boxes: pink = affected, gold = carrier, green = normal.",
  "t5":"Sex determination: XX–XY in humans and fruit flies (the male is XY, so the father's sperm, X or Y, decides the child's sex, 50 : 50); XX–XO in grasshoppers (the male has one X and no Y); ZW–ZZ in birds (the female is ZW, so the egg decides); haplodiploidy in honey bees (males grow from unfertilised eggs and are haploid).",
  "t6":"Mendelian disorders follow one gene: haemophilia and colour blindness are X-linked recessive; sickle-cell anaemia, phenylketonuria and thalassemia are autosomal recessive. A pedigree chart (□ male, ○ female, filled = affected) traces them through a family.",
  "t7":"Chromosomal disorders come from an extra or missing chromosome, usually after non-disjunction in meiosis: Down's syndrome (trisomy 21, 47 chromosomes), Klinefelter's syndrome (47, XXY, male), Turner's syndrome (45, X0, female). General education only: doctors diagnose these from a karyotype.",
  "q5":"In the {sp}, a female has 2n = {f} chromosomes and sex is decided by the {sys} system. How many chromosomes does a male have?",
  "s5.gh":"XX–XO: the female is XX, the male has only one X (no Y)",
  "s5.bee":"Haplodiploidy: males come from unfertilised eggs, so they are haploid (n)",
  "s5.fly":"XX–XY: the male has X and Y instead of XX, the same number of chromosomes",
  "s5.hen":"ZW–ZZ: the male is ZZ and the female ZW, the same number of chromosomes",
  "sp.gh":"grasshopper",
  "sp.bee":"honey bee",
  "sp.fly":"fruit fly",
  "sp.hen":"chicken",
  "sys.gh":"XX–XO",
  "sys.bee":"haplodiploid",
  "sys.fly":"XX–XY",
  "sys.hen":"ZW–ZZ",
  "a5":"{m} chromosomes",
  "q6":"A karyotype shows {k}. Which chromosomal disorder is this, and how many chromosomes are there in all?",
  "k.d":"45 autosomes (chromosome 21 three times), plus XY",
  "k.k":"44 autosomes plus XXY",
  "k.t":"44 autosomes plus a single X",
  "s6a":"Count: {sum} = {m} chromosomes (normal is 46)",
  "sy.d":"Down's syndrome",
  "sy.k":"Klinefelter's syndrome",
  "sy.t":"Turner's syndrome",
  "s6.d":"An extra chromosome 21 (trisomy 21) → Down's syndrome",
  "s6.k":"An extra X in a male (XXY) → Klinefelter's syndrome",
  "s6.t":"One X missing in a female (X0) → Turner's syndrome",
  "a6":"{sy}, {m} chromosomes",
  "q7":"A couple plans {k} children. What is the chance that all of them are girls?",
  "s7a":"For each child the father's sperm carries X or Y with chance ½ each; the mother always gives X.",
  "a7":"1/{d} (about {p} %)",
  "name":"Sex-linked Inheritance",
  "fsub":"genes on the X chromosome: a son gets his only X from his mother; a daughter gets one X from each parent",
  "idea":"Some genes, such as those for red-green colour vision and a blood-clotting factor, sit on the X chromosome. Females are XX, so one working copy is enough and they can be carriers. Males are XY with a single X, so one faulty copy shows. That is why these conditions are far more common in boys.",
  "p.m":"mother","p.f":"father",
  "ex.father":"👨‍👧 Colour-blind father","ex.pedigree":"🌳 Family pedigree","ex.cards":"🔴 Red-green test cards","ex.haemo":"🩸 Haemophilia (general)",
  "father.aff":"colour-blind","pedigree.aff":"colour-blind","cards.aff":"colour-blind","haemo.aff":"with haemophilia",
  "v.sa":"sons {aff}","v.da":"daughters {aff}","v.dc":"daughters who are carriers","v.any":"any child {aff}",
  "st.n":"normal","st.c":"carrier","st.a":"affected",
  "t1":"Mother {m} makes eggs with {e1} or {e2}; father {f} makes sperm with {x} (→ a daughter) or Y (→ a son).",
  "t2":"A son gets his only X from his mother, so {ps} % of the sons are expected to be {aff}. A father never passes his X to a son.",
  "t3.father":"A colour-blind father passes his Xᵃ to every daughter (all become carriers) and his Y to every son (none is colour-blind from him).",
  "t3.pedigree":"Ask: the grandfather was colour-blind but his daughter sees normally. How can her son be colour-blind? (She is a carrier.)",
  "t3.cards":"Red-green test cards hide a number in coloured dots. About 8 % of boys but less than 1 % of girls cannot read some of them: boys have only one X.",
  "t3.haemo":"In haemophilia blood clots slowly because a clotting-factor gene on the X is faulty. This is general education: a family with a history of it should see a doctor or a genetic counsellor.",
  "t4":"Daughters: {pd} % are expected to be {aff} and {pc} % carriers. A carrier usually has no signs but can pass the allele on.",
  "c.mother":"mother","c.father":"father","c.eggs":"eggs ↓","c.sperm":"sperm →",
  "r.s":"♂ sons: {p} % {aff}","r.d":"♀ daughters: {p} % {aff}, {c} % carriers",
  "q1":"On the board: mother {m} × father {f}. What percentage of the sons and of the daughters are expected to be {aff}?",
  "s1a":"Eggs: {e1}, {e2} · sperm: {x}, Y","s1b":"Daughters: {d1}, {d2} · sons: {s1}, {s2}",
  "a1":"sons {ps} %, daughters {pd} %",
  "q2":"Mother {m} × father {f}. What percentage of their daughters are expected to be carriers?",
  "s2a":"A daughter gets one X from each parent: {d1} or {d2}","s2b":"A carrier has one Xᴬ and one Xᵃ","a2":"{p} %",
  "q3":"A carrier mother (XᴬXᵃ) and a father with normal vision (XᴬY) have {n} sons. About how many of the sons are expected to be colour-blind?",
  "s3a":"Each son gets Xᴬ or Xᵃ from his mother: a 1 in 2 chance","a3":"about {k} sons",
  "q4":"In a town {pm} % of boys are red-green colour-blind. About what percentage of girls are expected to be colour-blind?",
  "s4a":"For boys, the fraction affected = the allele frequency q = {q}","s4b":"A girl needs two copies: q² = {q}² = {q2}","a4":"about {g} % of girls"
 },
 es:{
   "sw.or":"{a} o {b}","sw.who":"La madre {m} es {ms}; el padre {f} es {fs}.","sw.m_n":"sana, no portadora","sw.m_c":"<b>portadora</b> (sana, pero un X tiene el gen defectuoso)","sw.m_a":"daltónica","sw.m_ah":"afectada","sw.f_n":"sano","sw.f_a":"daltónico","sw.f_ah":"afectado","sw.ex_father":"Una familia pregunta: ¿serán daltónicos nuestros hijos (confundirán el rojo y el verde)?","sw.ex_pedigree":"Un árbol genealógico sigue el daltonismo rojo-verde.","sw.ex_cards":"En la escuela, unas tarjetas de puntos rojos y verdes ponen a prueba la visión de los colores.","sw.ex_haemo":"Hemofilia significa que la sangre coagula muy despacio después de un corte.","sw.idea":"El gen está en el <b>cromosoma X</b> (un hilo de genes). Las chicas son {xx}; los chicos, {xy}. Xᵃ lleva el defecto: una chica necesita dos Xᵃ para mostrarlo, un chico solo uno.","sw.sons":"Un hijo recibe su único X de la madre (su Y viene del padre). Así que los hijos son {s}: el <b>{p} %</b> de los hijos son daltónicos.","sw.sonsH":"Un hijo recibe su único X de la madre (su Y viene del padre). Así que los hijos son {s}: el <b>{p} %</b> de los hijos tienen hemofilia.","sw.dau":"Una hija recibe un X de cada progenitor: {d}. Así que el <b>{p} %</b> de las hijas son daltónicas, y el {c} % son portadoras.","sw.dauH":"Una hija recibe un X de cada progenitor: {d}. Así que el <b>{p} %</b> de las hijas tienen hemofilia, y el {c} % son portadoras.","sw.doc":"Solo un oftalmólogo puede examinar bien la visión de los colores.","sw.docH":"Esto es solo una idea general: los médicos hacen pruebas de hemofilia y la tratan.","sw.try":"Pruébalo: cambia a uno de los padres y mira las 4 casillas: rosa = afectado, dorado = portadora, verde = sano.",
  "t5":"Determinación del sexo: XX–XY en humanos y moscas de la fruta (el macho es XY, así que el espermatozoide del padre, X o Y, decide el sexo, 50 : 50); XX–XO en saltamontes (el macho tiene una X y ninguna Y); ZW–ZZ en aves (la hembra es ZW, así que decide el óvulo); haplodiploidía en abejas (los machos nacen de óvulos no fecundados y son haploides).",
  "t6":"Los trastornos mendelianos dependen de un solo gen: la hemofilia y el daltonismo son recesivos ligados al X; la anemia falciforme, la fenilcetonuria y la talasemia son autosómicos recesivos. Un árbol genealógico (□ varón, ○ mujer, relleno = afectado) los sigue en una familia.",
  "t7":"Los trastornos cromosómicos se deben a un cromosoma de más o de menos, casi siempre por no disyunción en la meiosis: síndrome de Down (trisomía 21, 47 cromosomas), síndrome de Klinefelter (47, XXY, varón), síndrome de Turner (45, X0, mujer). Solo educación general: los médicos los diagnostican con un cariotipo.",
  "q5":"En el {sp}, una hembra tiene 2n = {f} cromosomas y el sexo se decide por el sistema {sys}. ¿Cuántos cromosomas tiene un macho?",
  "s5.gh":"XX–XO: la hembra es XX y el macho solo tiene una X (sin Y)",
  "s5.bee":"Haplodiploidía: los machos nacen de óvulos no fecundados, así que son haploides (n)",
  "s5.fly":"XX–XY: el macho tiene X e Y en vez de XX, el mismo número de cromosomas",
  "s5.hen":"ZW–ZZ: el macho es ZZ y la hembra ZW, el mismo número de cromosomas",
  "sp.gh":"saltamontes",
  "sp.bee":"caso de la abeja melífera",
  "sp.fly":"caso de la mosca de la fruta",
  "sp.hen":"pollo",
  "sys.gh":"XX–XO",
  "sys.bee":"haplodiploide",
  "sys.fly":"XX–XY",
  "sys.hen":"ZW–ZZ",
  "a5":"{m} cromosomas",
  "q6":"Un cariotipo muestra {k}. ¿Qué trastorno cromosómico es y cuántos cromosomas hay en total?",
  "k.d":"45 autosomas (el cromosoma 21 tres veces), más XY",
  "k.k":"44 autosomas más XXY",
  "k.t":"44 autosomas más una sola X",
  "s6a":"Cuenta: {sum} = {m} cromosomas (lo normal es 46)",
  "sy.d":"síndrome de Down",
  "sy.k":"síndrome de Klinefelter",
  "sy.t":"síndrome de Turner",
  "s6.d":"Un cromosoma 21 de más (trisomía 21) → síndrome de Down",
  "s6.k":"Una X de más en un varón (XXY) → síndrome de Klinefelter",
  "s6.t":"Falta una X en una mujer (X0) → síndrome de Turner",
  "a6":"{sy}, {m} cromosomas",
  "q7":"Una pareja planea tener {k} hijos. ¿Qué probabilidad hay de que todas sean niñas?",
  "s7a":"En cada hijo el espermatozoide del padre lleva X o Y con probabilidad ½; la madre siempre da X.",
  "a7":"1/{d} (alrededor del {p} %)",
  "name":"Herencia ligada al sexo",
  "fsub":"genes del cromosoma X: un hijo recibe su único X de la madre; una hija recibe un X de cada progenitor",
  "idea":"Algunos genes, como los de la visión rojo-verde y un factor de coagulación, están en el cromosoma X. Las mujeres son XX: basta una copia que funcione y pueden ser portadoras. Los hombres son XY, con un solo X, así que una copia defectuosa se manifiesta. Por eso estas condiciones son mucho más frecuentes en los chicos.",
  "p.m":"madre","p.f":"padre",
  "ex.father":"👨‍👧 Padre daltónico","ex.pedigree":"🌳 Árbol genealógico","ex.cards":"🔴 Láminas de prueba rojo-verde","ex.haemo":"🩸 Hemofilia (general)",
  "father.aff":"daltónicos","pedigree.aff":"daltónicos","cards.aff":"daltónicos","haemo.aff":"con hemofilia",
  "v.sa":"hijos {aff}","v.da":"hijas {aff}","v.dc":"hijas portadoras","v.any":"cualquier hijo {aff}",
  "st.n":"sano","st.c":"portadora","st.a":"afectado",
  "t1":"La madre {m} produce óvulos con {e1} o {e2}; el padre {f} produce espermatozoides con {x} (→ una hija) o Y (→ un hijo).",
  "t2":"Un hijo recibe su único X de la madre, así que se espera que el {ps} % de los hijos sean {aff}. Un padre nunca pasa su X a un hijo varón.",
  "t3.father":"Un padre daltónico pasa su Xᵃ a todas sus hijas (todas portadoras) y su Y a todos sus hijos (ninguno es daltónico por él).",
  "t3.pedigree":"Pregunta: el abuelo era daltónico pero su hija ve bien. ¿Cómo puede ser daltónico el hijo de ella? (Ella es portadora.)",
  "t3.cards":"Las láminas rojo-verde esconden un número entre puntos de colores. Cerca del 8 % de los chicos y menos del 1 % de las chicas no leen algunas: los chicos tienen un solo X.",
  "t3.haemo":"En la hemofilia la sangre coagula despacio porque falla un gen de un factor de coagulación del X. Es educación general: una familia con antecedentes debe consultar a un médico o a un asesor genético.",
  "t4":"Hijas: se espera un {pd} % {aff} y un {pc} % portadoras. Una portadora no suele tener síntomas, pero puede transmitir el alelo.",
  "c.mother":"madre","c.father":"padre","c.eggs":"óvulos ↓","c.sperm":"espermatozoides →",
  "r.s":"♂ hijos: {p} % {aff}","r.d":"♀ hijas: {p} % {aff}, {c} % portadoras",
  "q1":"En la pizarra: madre {m} × padre {f}. ¿Qué porcentaje de los hijos y de las hijas se espera que sean {aff}?",
  "s1a":"Óvulos: {e1}, {e2} · espermatozoides: {x}, Y","s1b":"Hijas: {d1}, {d2} · hijos: {s1}, {s2}",
  "a1":"hijos {ps} %, hijas {pd} %",
  "q2":"Madre {m} × padre {f}. ¿Qué porcentaje de sus hijas se espera que sean portadoras?",
  "s2a":"Una hija recibe un X de cada progenitor: {d1} o {d2}","s2b":"Una portadora tiene un Xᴬ y un Xᵃ","a2":"{p} %",
  "q3":"Una madre portadora (XᴬXᵃ) y un padre de visión normal (XᴬY) tienen {n} hijos varones. ¿Cuántos se espera, más o menos, que sean daltónicos?",
  "s3a":"Cada hijo recibe Xᴬ o Xᵃ de su madre: 1 posibilidad de 2","a3":"unos {k} hijos",
  "q4":"En una ciudad el {pm} % de los chicos son daltónicos rojo-verde. ¿Qué porcentaje de chicas se espera, más o menos, que lo sean?",
  "s4a":"En los chicos, la fracción afectada = la frecuencia del alelo q = {q}","s4b":"Una chica necesita dos copias: q² = {q}² = {q2}","a4":"cerca del {g} % de las chicas"
 },
 hi:{
   "sw.or":"{a} या {b}","sw.who":"माँ {m}: {ms}; पिता {f}: {fs}।","sw.m_n":"सामान्य, वाहक नहीं","sw.m_c":"<b>वाहक</b> (स्वस्थ, पर एक X में दोषपूर्ण जीन है)","sw.m_a":"वर्णांध","sw.m_ah":"प्रभावित","sw.f_n":"सामान्य","sw.f_a":"वर्णांध","sw.f_ah":"प्रभावित","sw.ex_father":"एक परिवार पूछता है: क्या हमारे बच्चे वर्णांध होंगे (लाल और हरे में गड़बड़)?","sw.ex_pedigree":"एक परिवार वृक्ष (वंशावली) लाल-हरी वर्णांधता को देखता है।","sw.ex_cards":"स्कूल में लाल-हरे बिंदुओं वाले कार्ड रंग-दृष्टि जाँचते हैं।","sw.ex_haemo":"हीमोफ़ीलिया का अर्थ है कि कटने पर ख़ून बहुत धीरे जमता है।","sw.idea":"यह जीन <b>X गुणसूत्र</b> (जीनों का धागा) पर है। लड़कियाँ {xx} हैं, लड़के {xy}। Xᵃ में दोष है: लड़की में यह दिखने के लिए दो Xᵃ चाहिए, लड़के में केवल एक।","sw.sons":"बेटे को उसका इकलौता X माँ से मिलता है (उसका Y पिता से आता है)। इसलिए बेटे {s} हैं: <b>{p} %</b> बेटे वर्णांध हैं।","sw.sonsH":"बेटे को उसका इकलौता X माँ से मिलता है (उसका Y पिता से आता है)। इसलिए बेटे {s} हैं: <b>{p} %</b> बेटों को हीमोफ़ीलिया है।","sw.dau":"बेटी को हर माता-पिता से एक X मिलता है: {d}। इसलिए <b>{p} %</b> बेटियाँ वर्णांध हैं, और {c} % वाहक हैं।","sw.dauH":"बेटी को हर माता-पिता से एक X मिलता है: {d}। इसलिए <b>{p} %</b> बेटियों को हीमोफ़ीलिया है, और {c} % वाहक हैं।","sw.doc":"केवल आँखों का डॉक्टर ही रंग-दृष्टि की ठीक से जाँच कर सकता है।","sw.docH":"यह केवल एक सामान्य तस्वीर है: डॉक्टर हीमोफ़ीलिया की जाँच और इलाज करते हैं।","sw.try":"करके देखो: किसी एक माता-पिता को बदलो और 4 खाने देखो: गुलाबी = प्रभावित, सुनहरा = वाहक, हरा = सामान्य।",
  "t5":"लिंग निर्धारण: मनुष्य और फल मक्खी में XX–XY (नर XY है, इसलिए पिता का शुक्राणु, X या Y, संतान का लिंग तय करता है, 50 : 50); टिड्डे में XX–XO (नर में एक X और कोई Y नहीं); पक्षियों में ZW–ZZ (मादा ZW है, इसलिए अंडाणु तय करता है); मधुमक्खी में अगुणित-द्विगुणित (नर अनिषेचित अंडों से बनते हैं और अगुणित होते हैं)।",
  "t6":"मेंडलीय विकार एक जीन से चलते हैं: हीमोफ़ीलिया और वर्णांधता X-सहलग्न अप्रभावी हैं; सिकल-सेल अरक्तता, फ़ीनाइलकीटोनूरिया और थैलेसीमिया अलिंगसूत्री अप्रभावी हैं। वंशावली चार्ट (□ पुरुष, ○ स्त्री, भरा = प्रभावित) उन्हें परिवार में खोजता है।",
  "t7":"गुणसूत्रीय विकार एक अतिरिक्त या कम गुणसूत्र से होते हैं, प्रायः अर्धसूत्री विभाजन में असंयोजन से: डाउन सिंड्रोम (21वें की त्रिसूत्रता, 47 गुणसूत्र), क्लाइनफ़ेल्टर सिंड्रोम (47, X⁠X⁠Y, पुरुष), टर्नर सिंड्रोम (45, X0, स्त्री)। यह केवल सामान्य जानकारी है: डॉक्टर कैरियोटाइप से इनका निदान करते हैं।",
  "q5":"{sp} में मादा के 2n = {f} गुणसूत्र हैं और लिंग {sys} पद्धति से तय होता है। नर में कितने गुणसूत्र होते हैं?",
  "s5.gh":"XX–XO: मादा XX है, नर में केवल एक X (कोई Y नहीं)",
  "s5.bee":"अगुणित-द्विगुणित: नर अनिषेचित अंडों से बनते हैं, इसलिए अगुणित (n) होते हैं",
  "s5.fly":"XX–XY: नर में XX की जगह X और Y, गुणसूत्रों की संख्या उतनी ही",
  "s5.hen":"ZW–ZZ: नर ZZ और मादा ZW, गुणसूत्रों की संख्या उतनी ही",
  "sp.gh":"टिड्डे",
  "sp.bee":"मधुमक्खी",
  "sp.fly":"फल मक्खी",
  "sp.hen":"मुर्गी",
  "sys.gh":"XX–XO",
  "sys.bee":"अगुणित-द्विगुणित",
  "sys.fly":"XX–XY",
  "sys.hen":"ZW–ZZ",
  "a5":"{m} गुणसूत्र",
  "q6":"एक कैरियोटाइप में {k} दिखते हैं। यह कौन सा गुणसूत्रीय विकार है, और कुल कितने गुणसूत्र हैं?",
  "k.d":"45 अलिंगसूत्र (21वाँ गुणसूत्र तीन बार), साथ में XY",
  "k.k":"44 अलिंगसूत्र और X⁠X⁠Y",
  "k.t":"44 अलिंगसूत्र और केवल एक X",
  "s6a":"गिनती: {sum} = {m} गुणसूत्र (सामान्य 46)",
  "sy.d":"डाउन सिंड्रोम",
  "sy.k":"क्लाइनफ़ेल्टर सिंड्रोम",
  "sy.t":"टर्नर सिंड्रोम",
  "s6.d":"एक अतिरिक्त 21वाँ गुणसूत्र (त्रिसूत्रता 21) → डाउन सिंड्रोम",
  "s6.k":"पुरुष में एक अतिरिक्त X (X⁠X⁠Y) → क्लाइनफ़ेल्टर सिंड्रोम",
  "s6.t":"स्त्री में एक X कम (X0) → टर्नर सिंड्रोम",
  "a6":"{sy}, {m} गुणसूत्र",
  "q7":"एक दंपति {k} संतानों की योजना बनाता है। सभी के लड़कियाँ होने की प्रायिकता क्या है?",
  "s7a":"हर संतान में पिता का शुक्राणु ½ प्रायिकता से X या Y देता है; माँ सदा X देती है।",
  "a7":"1/{d} (लगभग {p} %)",
  "name":"लिंग-सहलग्न वंशागति",
  "fsub":"X गुणसूत्र पर स्थित जीन: पुत्र को अपना एकमात्र X माता से मिलता है; पुत्री को एक X माता से और एक पिता से मिलता है",
  "idea":"कुछ जीन, जैसे लाल-हरा रंग पहचानने वाला जीन और रक्त का थक्का बनाने वाले कारक का जीन, X गुणसूत्र पर होते हैं। स्त्रियाँ XX होती हैं, इसलिए एक सही प्रति काफ़ी है और वे वाहक हो सकती हैं। पुरुष XY होते हैं, उनमें एक ही X है, इसलिए एक दोषपूर्ण प्रति का असर दिखता है। इसी कारण ये स्थितियाँ लड़कों में बहुत अधिक होती हैं।",
  "p.m":"माता","p.f":"पिता",
  "ex.father":"👨‍👧 वर्णांध पिता","ex.pedigree":"🌳 परिवार की वंशावली","ex.cards":"🔴 लाल-हरा परीक्षण कार्ड","ex.haemo":"🩸 हीमोफ़ीलिया (सामान्य जानकारी)",
  "father.aff":"वर्णांध","pedigree.aff":"वर्णांध","cards.aff":"वर्णांध","haemo.aff":"हीमोफ़ीलिया वाले",
  "v.sa":"{aff} पुत्र","v.da":"{aff} पुत्रियाँ","v.dc":"वाहक पुत्रियाँ","v.any":"कोई भी {aff} संतान",
  "st.n":"सामान्य","st.c":"वाहक","st.a":"प्रभावित",
  "t1":"माता {m} के अंडों में {e1} या {e2} होता है; पिता {f} के शुक्राणुओं में {x} (→ पुत्री) या Y (→ पुत्र) होता है।",
  "t2":"पुत्र को अपना एकमात्र X माता से मिलता है, इसलिए {ps} % पुत्रों के {aff} होने की संभावना है। पिता अपना X कभी पुत्र को नहीं देता।",
  "t3.father":"वर्णांध पिता अपना Xᵃ हर पुत्री को देता है (सभी वाहक बनती हैं) और अपना Y हर पुत्र को (उससे कोई पुत्र वर्णांध नहीं होता)।",
  "t3.pedigree":"पूछिए: नाना वर्णांध थे, पर उनकी पुत्री सामान्य देखती है। उसका पुत्र वर्णांध कैसे हो सकता है? (वह वाहक है।)",
  "t3.cards":"लाल-हरा परीक्षण कार्ड रंगीन बिंदुओं में एक संख्या छिपाते हैं। लगभग 8 % लड़के, पर 1 % से कम लड़कियाँ, कुछ कार्ड नहीं पढ़ पाते: लड़कों में एक ही X होता है।",
  "t3.haemo":"हीमोफ़ीलिया में रक्त धीरे जमता है, क्योंकि X पर थक्का बनाने वाले कारक का जीन दोषपूर्ण होता है। यह सामान्य शिक्षा है: जिस परिवार में इसका इतिहास हो, वह डॉक्टर या आनुवंशिक परामर्शदाता से मिले।",
  "t4":"पुत्रियाँ: {pd} % के {aff} और {pc} % के वाहक होने की संभावना है। वाहक में आम तौर पर कोई लक्षण नहीं होता, पर वह युग्मविकल्पी आगे दे सकती है।",
  "c.mother":"माता","c.father":"पिता","c.eggs":"अंडे ↓","c.sperm":"शुक्राणु →",
  "r.s":"♂ पुत्र: {p} % {aff}","r.d":"♀ पुत्रियाँ: {p} % {aff}, {c} % वाहक",
  "q1":"बोर्ड पर: माता {m} × पिता {f}। कितने प्रतिशत पुत्रों और कितने प्रतिशत पुत्रियों के {aff} होने की संभावना है?",
  "s1a":"अंडे: {e1}, {e2} · शुक्राणु: {x}, Y","s1b":"पुत्रियाँ: {d1}, {d2} · पुत्र: {s1}, {s2}",
  "a1":"पुत्र {ps} %, पुत्रियाँ {pd} %",
  "q2":"माता {m} × पिता {f}। उनकी कितने प्रतिशत पुत्रियों के वाहक होने की संभावना है?",
  "s2a":"पुत्री को हर माता-पिता से एक X मिलता है: {d1} या {d2}","s2b":"वाहक में एक Xᴬ और एक Xᵃ होता है","a2":"{p} %",
  "q3":"एक वाहक माता (XᴬXᵃ) और सामान्य दृष्टि वाले पिता (XᴬY) के {n} पुत्र हैं। लगभग कितने पुत्रों के वर्णांध होने की संभावना है?",
  "s3a":"हर पुत्र को माता से Xᴬ या Xᵃ मिलता है: 2 में से 1 संभावना","a3":"लगभग {k} पुत्र",
  "q4":"एक शहर में {pm} % लड़के लाल-हरा वर्णांध हैं। लगभग कितने प्रतिशत लड़कियों के वर्णांध होने की संभावना है?",
  "s4a":"लड़कों में प्रभावित भाग = युग्मविकल्पी आवृत्ति q = {q}","s4b":"लड़की को दो प्रतियाँ चाहिए: q² = {q}² = {q2}","a4":"लगभग {g} % लड़कियाँ"
 },
 te:{
   "sw.or":"{a} లేదా {b}","sw.who":"తల్లి {m}: {ms}; తండ్రి {f}: {fs}.","sw.m_n":"సాధారణం, వాహకం కాదు","sw.m_c":"<b>వాహకం</b> (ఆరోగ్యంగా ఉంది, కానీ ఒక X లో లోపం ఉన్న జన్యువు ఉంది)","sw.m_a":"వర్ణాంధత్వం ఉంది","sw.m_ah":"ప్రభావితం","sw.f_n":"సాధారణం","sw.f_a":"వర్ణాంధత్వం ఉంది","sw.f_ah":"ప్రభావితం","sw.ex_father":"ఒక కుటుంబం అడుగుతోంది: మా పిల్లలు వర్ణాంధులు అవుతారా (ఎరుపు, ఆకుపచ్చ కలగాపులగం)?","sw.ex_pedigree":"ఒక కుటుంబ వృక్షం (వంశవృక్షం) ఎరుపు-ఆకుపచ్చ వర్ణాంధత్వాన్ని గమనిస్తుంది.","sw.ex_cards":"బడిలో ఎరుపు-ఆకుపచ్చ చుక్కల కార్డులు రంగు దృష్టిని పరీక్షిస్తాయి.","sw.ex_haemo":"హిమోఫీలియా అంటే గాయం తర్వాత రక్తం చాలా నెమ్మదిగా గడ్డకడుతుంది.","sw.idea":"ఈ జన్యువు <b>X క్రోమోజోము</b> (జన్యువుల దారం) పై ఉంటుంది. ఆడపిల్లలు {xx}, మగపిల్లలు {xy}. Xᵃ లో లోపం ఉంటుంది: ఆడపిల్లలో అది కనిపించడానికి రెండు Xᵃ కావాలి, మగపిల్లవాడికి ఒక్కటి చాలు.","sw.sons":"కొడుకుకు తన ఏకైక X తల్లి నుంచి వస్తుంది (అతని Y తండ్రి నుంచి వస్తుంది). కాబట్టి కొడుకులు {s}: <b>{p} %</b> కొడుకులు వర్ణాంధులు.","sw.sonsH":"కొడుకుకు తన ఏకైక X తల్లి నుంచి వస్తుంది (అతని Y తండ్రి నుంచి వస్తుంది). కాబట్టి కొడుకులు {s}: <b>{p} %</b> కొడుకులు హిమోఫీలియా ఉన్నవారు.","sw.dau":"కూతురికి ప్రతి తల్లిదండ్రి నుంచి ఒక X వస్తుంది: {d}. కాబట్టి <b>{p} %</b> కూతుళ్లు వర్ణాంధులు, {c} % వాహకాలు.","sw.dauH":"కూతురికి ప్రతి తల్లిదండ్రి నుంచి ఒక X వస్తుంది: {d}. కాబట్టి <b>{p} %</b> కూతుళ్లు హిమోఫీలియా ఉన్నవారు, {c} % వాహకాలు.","sw.doc":"కంటి డాక్టర్ మాత్రమే రంగు దృష్టిని సరిగ్గా పరీక్షించగలరు.","sw.docH":"ఇది సాధారణ చిత్రం మాత్రమే: వైద్యులు హిమోఫీలియాను పరీక్షించి చికిత్స చేస్తారు.","sw.try":"ప్రయత్నించు: ఒక తల్లిదండ్రిని మార్చి 4 పెట్టెలను చూడు: గులాబీ = ప్రభావితం, బంగారు = వాహకం, ఆకుపచ్చ = సాధారణం.",
  "t5":"లింగ నిర్ధారణ: మానవులు, పండు ఈగల్లో XX–XY (పురుషుడు XY, కాబట్టి తండ్రి శుక్రకణం, X లేదా Y, సంతానపు లింగాన్ని నిర్ణయిస్తుంది, 50 : 50); మిడతల్లో XX–XO (మగదానికి ఒకే X, Y లేదు); పక్షుల్లో ZW–ZZ (ఆడది ZW, కాబట్టి అండం నిర్ణయిస్తుంది); తేనెటీగల్లో ఏకస్థితిక-ద్వయస్థితికత (మగవి ఫలదీకరణం చెందని అండాల నుండి వచ్చి ఏకస్థితికాలు).",
  "t6":"మెండేలియన్ రుగ్మతలు ఒక జన్యువును అనుసరిస్తాయి: హీమోఫీలియా, వర్ణాంధత్వం X-సహలగ్న అంతర్గతాలు; సికిల్-సెల్ రక్తహీనత, ఫినైల్‌కీటోనూరియా, థలసీమియా అలింగ క్రోమోజోమ్ అంతర్గతాలు. వంశవృక్ష పటం (□ పురుషుడు, ○ స్త్రీ, నిండినది = బాధితులు) వాటిని కుటుంబంలో గుర్తిస్తుంది.",
  "t7":"క్రోమోజోమ్ రుగ్మతలు ఒక అదనపు లేదా తక్కువ క్రోమోజోమ్ వల్ల వస్తాయి, సాధారణంగా క్షయకరణ విభజనలో వియోజనం జరగకపోవడం వల్ల: డౌన్ సిండ్రోమ్ (21వ త్రిసమాంగత, 47 క్రోమోజోములు), క్లైన్‌ఫెల్టర్ సిండ్రోమ్ (47, X⁠X⁠Y, పురుషుడు), టర్నర్ సిండ్రోమ్ (45, X0, స్త్రీ). ఇది సాధారణ అవగాహన మాత్రమే: వైద్యులు కేరియోటైప్‌తో నిర్ధారిస్తారు.",
  "q5":"{sp}లో ఆడదానికి 2n = {f} క్రోమోజోములు, లింగం {sys} పద్ధతిలో నిర్ణయమవుతుంది. మగదానికి ఎన్ని క్రోమోజోములు?",
  "s5.gh":"XX–XO: ఆడది XX, మగదానికి ఒకే X (Y లేదు)",
  "s5.bee":"ఏకస్థితిక-ద్వయస్థితికత: మగవి ఫలదీకరణం కాని అండాల నుండి వస్తాయి, కాబట్టి ఏకస్థితికాలు (n)",
  "s5.fly":"XX–XY: మగదానికి XX బదులు X, Y; క్రోమోజోముల సంఖ్య అంతే",
  "s5.hen":"ZW–ZZ: మగది ZZ, ఆడది ZW; క్రోమోజోముల సంఖ్య అంతే",
  "sp.gh":"మిడత",
  "sp.bee":"తేనెటీగ",
  "sp.fly":"పండు ఈగ",
  "sp.hen":"కోడి",
  "sys.gh":"XX–XO",
  "sys.bee":"ఏకస్థితిక-ద్వయస్థితిక",
  "sys.fly":"XX–XY",
  "sys.hen":"ZW–ZZ",
  "a5":"{m} క్రోమోజోములు",
  "q6":"ఒక కేరియోటైప్‌లో {k} కనిపిస్తున్నాయి. ఇది ఏ క్రోమోజోమ్ రుగ్మత, మొత్తం ఎన్ని క్రోమోజోములు?",
  "k.d":"45 అలింగ క్రోమోజోములు (21వది మూడుసార్లు), XY తో పాటు",
  "k.k":"44 అలింగ క్రోమోజోములు, X⁠X⁠Y",
  "k.t":"44 అలింగ క్రోమోజోములు, ఒకే ఒక X",
  "s6a":"లెక్క: {sum} = {m} క్రోమోజోములు (సాధారణం 46)",
  "sy.d":"డౌన్ సిండ్రోమ్",
  "sy.k":"క్లైన్‌ఫెల్టర్ సిండ్రోమ్",
  "sy.t":"టర్నర్ సిండ్రోమ్",
  "s6.d":"అదనపు 21వ క్రోమోజోమ్ (త్రిసమాంగత 21) → డౌన్ సిండ్రోమ్",
  "s6.k":"పురుషుడిలో అదనపు X (X⁠X⁠Y) → క్లైన్‌ఫెల్టర్ సిండ్రోమ్",
  "s6.t":"స్త్రీలో ఒక X తక్కువ (X0) → టర్నర్ సిండ్రోమ్",
  "a6":"{sy}, {m} క్రోమోజోములు",
  "q7":"ఒక జంట {k} మంది పిల్లలను కోరుకుంటోంది. అందరూ ఆడపిల్లలు అయ్యే సంభావ్యత ఎంత?",
  "s7a":"ప్రతి బిడ్డకు తండ్రి శుక్రకణం ½ సంభావ్యతతో X లేదా Y ఇస్తుంది; తల్లి ఎప్పుడూ X ఇస్తుంది.",
  "a7":"1/{d} (సుమారు {p} %)",
  "name":"లింగ సహలగ్న అనువంశికత",
  "fsub":"X క్రోమోజోమ్‌పై ఉండే జన్యువులు: కొడుకుకు తన ఏకైక X తల్లి నుంచి వస్తుంది; కూతురికి ఒక X తల్లి నుంచి, ఒకటి తండ్రి నుంచి వస్తాయి",
  "idea":"ఎరుపు-ఆకుపచ్చ రంగులు గుర్తించే జన్యువు, రక్తం గడ్డకట్టే కారకపు జన్యువు వంటివి X క్రోమోజోమ్‌పై ఉంటాయి. స్త్రీలు XX, కాబట్టి ఒక సరైన ప్రతి చాలు, వారు వాహకులుగా ఉండవచ్చు. పురుషులు XY, వారికి ఒకే X ఉంటుంది, కాబట్టి ఒక లోపమున్న ప్రతి ప్రభావం కనిపిస్తుంది. అందుకే ఈ స్థితులు అబ్బాయిలలో చాలా ఎక్కువ.",
  "p.m":"తల్లి","p.f":"తండ్రి",
  "ex.father":"👨‍👧 వర్ణాంధ తండ్రి","ex.pedigree":"🌳 కుటుంబ వంశవృక్షం","ex.cards":"🔴 ఎరుపు-ఆకుపచ్చ పరీక్ష కార్డులు","ex.haemo":"🩸 హిమోఫీలియా (సాధారణ సమాచారం)",
  "father.aff":"వర్ణాంధులు","pedigree.aff":"వర్ణాంధులు","cards.aff":"వర్ణాంధులు","haemo.aff":"హిమోఫీలియా ఉన్నవారు",
  "v.sa":"{aff} కొడుకులు","v.da":"{aff} కూతుళ్లు","v.dc":"వాహక కూతుళ్లు","v.any":"ఏ సంతానమైనా {aff}",
  "st.n":"సాధారణం","st.c":"వాహకం","st.a":"ప్రభావితం",
  "t1":"తల్లి {m} అండాలలో {e1} లేదా {e2} ఉంటుంది; తండ్రి {f} శుక్రకణాలలో {x} (→ కూతురు) లేదా Y (→ కొడుకు) ఉంటుంది.",
  "t2":"కొడుకుకు తన ఏకైక X తల్లి నుంచే వస్తుంది, కాబట్టి {ps} % కొడుకులు {aff} అయ్యే అవకాశం ఉంది. తండ్రి తన Xను కొడుకుకు ఎప్పుడూ ఇవ్వడు.",
  "t3.father":"వర్ణాంధ తండ్రి తన Xᵃను ప్రతి కూతురికి ఇస్తాడు (అందరూ వాహకులు), తన Yను ప్రతి కొడుకుకు ఇస్తాడు (అతని వల్ల ఏ కొడుకూ వర్ణాంధుడు కాడు).",
  "t3.pedigree":"అడగండి: తాతయ్య వర్ణాంధుడు, కానీ ఆయన కూతురికి చూపు సాధారణం. ఆమె కొడుకు వర్ణాంధుడు ఎలా కావచ్చు? (ఆమె వాహకురాలు.)",
  "t3.cards":"ఎరుపు-ఆకుపచ్చ పరీక్ష కార్డులు రంగు చుక్కల మధ్య ఒక సంఖ్యను దాచుతాయి. దాదాపు 8 % అబ్బాయిలు, కానీ 1 % కంటే తక్కువ అమ్మాయిలు కొన్నింటిని చదవలేరు: అబ్బాయిలకు ఒకే X ఉంటుంది.",
  "t3.haemo":"హిమోఫీలియాలో రక్తం నెమ్మదిగా గడ్డకడుతుంది, ఎందుకంటే Xపై ఉన్న గడ్డకట్టే కారకపు జన్యువులో లోపం ఉంటుంది. ఇది సాధారణ విద్య మాత్రమే: కుటుంబంలో ఇది ఉంటే వైద్యుడిని లేదా జన్యు సలహాదారుని సంప్రదించాలి.",
  "t4":"కూతుళ్లు: {pd} % {aff}, {pc} % వాహకులు అయ్యే అవకాశం ఉంది. వాహకురాలికి సాధారణంగా లక్షణాలు ఉండవు, కానీ ఆ యుగ్మ వికల్పాన్ని తర్వాతి తరానికి ఇవ్వగలదు.",
  "c.mother":"తల్లి","c.father":"తండ్రి","c.eggs":"అండాలు ↓","c.sperm":"శుక్రకణాలు →",
  "r.s":"♂ కొడుకులు: {p} % {aff}","r.d":"♀ కూతుళ్లు: {p} % {aff}, {c} % వాహకులు",
  "q1":"బోర్డుపై: తల్లి {m} × తండ్రి {f}. ఎంత శాతం కొడుకులు, ఎంత శాతం కూతుళ్లు {aff} అయ్యే అవకాశం ఉంది?",
  "s1a":"అండాలు: {e1}, {e2} · శుక్రకణాలు: {x}, Y","s1b":"కూతుళ్లు: {d1}, {d2} · కొడుకులు: {s1}, {s2}",
  "a1":"కొడుకులు {ps} %, కూతుళ్లు {pd} %",
  "q2":"తల్లి {m} × తండ్రి {f}. వారి కూతుళ్లలో ఎంత శాతం వాహకులు అయ్యే అవకాశం ఉంది?",
  "s2a":"కూతురికి తల్లిదండ్రులు ఒక్కొక్కరి నుంచి ఒక X వస్తుంది: {d1} లేదా {d2}","s2b":"వాహకురాలికి ఒక Xᴬ, ఒక Xᵃ ఉంటాయి","a2":"{p} %",
  "q3":"వాహక తల్లి (XᴬXᵃ), సాధారణ చూపు గల తండ్రి (XᴬY) లకు {n} మంది కొడుకులు. వారిలో దాదాపు ఎంతమంది వర్ణాంధులు అయ్యే అవకాశం ఉంది?",
  "s3a":"ప్రతి కొడుకుకు తల్లి నుంచి Xᴬ లేదా Xᵃ వస్తుంది: 2లో 1 అవకాశం","a3":"దాదాపు {k} మంది కొడుకులు",
  "q4":"ఒక పట్టణంలో {pm} % అబ్బాయిలు ఎరుపు-ఆకుపచ్చ వర్ణాంధులు. దాదాపు ఎంత శాతం అమ్మాయిలు వర్ణాంధులు అయ్యే అవకాశం ఉంది?",
  "s4a":"అబ్బాయిలలో ప్రభావిత భాగం = యుగ్మ వికల్ప పౌనఃపున్యం q = {q}","s4b":"అమ్మాయికి రెండు ప్రతులు కావాలి: q² = {q}² = {q2}","a4":"దాదాపు {g} % అమ్మాయిలు"
 },
 ta:{
   "sw.or":"{a} அல்லது {b}","sw.who":"தாய் {m}: {ms}; தந்தை {f}: {fs}.","sw.m_n":"இயல்பு, கடத்தி அல்ல","sw.m_c":"<b>கடத்தி</b> (நலமாக உள்ளார், ஆனால் ஒரு X இல் குறையுள்ள மரபணு உள்ளது)","sw.m_a":"நிறக்குருடு உள்ளவர்","sw.m_ah":"பாதிப்பு உள்ளவர்","sw.f_n":"இயல்பு","sw.f_a":"நிறக்குருடு உள்ளவர்","sw.f_ah":"பாதிப்பு உள்ளவர்","sw.ex_father":"ஒரு குடும்பம் கேட்கிறது: எங்கள் குழந்தைகளுக்கு நிறக்குருடு வருமா (சிவப்பும் பச்சையும் குழம்புவது)?","sw.ex_pedigree":"ஒரு குடும்ப மரம் (மரபுவழி அட்டவணை) சிவப்பு-பச்சை நிறக்குருட்டைப் பின்தொடர்கிறது.","sw.ex_cards":"பள்ளியில் சிவப்பு-பச்சைப் புள்ளி அட்டைகள் நிறப் பார்வையைச் சோதிக்கின்றன.","sw.ex_haemo":"ஹீமோஃபிலியா என்றால் வெட்டுக்குப் பின் இரத்தம் மிக மெதுவாக உறைகிறது.","sw.idea":"இந்த மரபணு <b>X குரோமோசோமில்</b> (மரபணுக்களின் இழை) உள்ளது. பெண்கள் {xx}, ஆண்கள் {xy}. Xᵃ குறையைக் கொண்டுள்ளது: பெண்ணில் அது வெளிப்பட இரண்டு Xᵃ தேவை, ஆணுக்கு ஒன்றே போதும்.","sw.sons":"மகனுக்குத் தன் ஒரே X தாயிடமிருந்து கிடைக்கிறது (அவனது Y தந்தையிடமிருந்து வருகிறது). எனவே மகன்கள் {s}: <b>{p} %</b> மகன்கள் நிறக்குருடு உள்ளவர்கள்.","sw.sonsH":"மகனுக்குத் தன் ஒரே X தாயிடமிருந்து கிடைக்கிறது (அவனது Y தந்தையிடமிருந்து வருகிறது). எனவே மகன்கள் {s}: <b>{p} %</b> மகன்கள் ஹீமோஃபிலியா உள்ளவர்கள்.","sw.dau":"மகளுக்கு ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒரு X கிடைக்கிறது: {d}. எனவே <b>{p} %</b> மகள்கள் நிறக்குருடு உள்ளவர்கள், {c} % கடத்திகள்.","sw.dauH":"மகளுக்கு ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒரு X கிடைக்கிறது: {d}. எனவே <b>{p} %</b> மகள்கள் ஹீமோஃபிலியா உள்ளவர்கள், {c} % கடத்திகள்.","sw.doc":"கண் மருத்துவர் மட்டுமே நிறப் பார்வையைச் சரியாகச் சோதிக்க முடியும்.","sw.docH":"இது ஒரு பொதுவான படம் மட்டுமே: மருத்துவர்கள் ஹீமோஃபிலியாவைச் சோதித்துச் சிகிச்சை அளிக்கின்றனர்.","sw.try":"செய்து பார்: ஒரு பெற்றோரை மாற்றி 4 கட்டங்களைப் பார்: இளஞ்சிவப்பு = பாதிப்பு, பொன்னிறம் = கடத்தி, பச்சை = இயல்பு.",
  "t5":"பால் நிர்ணயம்: மனிதர், பழ ஈயில் XX–XY (ஆண் XY, எனவே தந்தையின் விந்தணு, X அல்லது Y, குழந்தையின் பாலைத் தீர்மானிக்கிறது, 50 : 50); வெட்டுக்கிளியில் XX–XO (ஆணுக்கு ஒரு X, Y இல்லை); பறவைகளில் ZW–ZZ (பெண் ZW, எனவே அண்டம் தீர்மானிக்கிறது); தேனீயில் ஒருமடிய-இருமடியம் (ஆண்கள் கருவுறாத முட்டைகளிலிருந்து வருவதால் ஒருமடியம்).",
  "t6":"மெண்டலியக் குறைபாடுகள் ஒரு மரபணுவைப் பின்பற்றுகின்றன: ஹீமோஃபீலியா, நிறக்குருடு X-சார்ந்த ஒடுங்கியவை; அரிவாள் செல் இரத்தசோகை, ஃபீனைல்கீட்டோனூரியா, தலசீமியா உடல் குரோமோசோம் ஒடுங்கியவை. மரபுவழி அட்டவணை (□ ஆண், ○ பெண், நிரப்பியது = பாதிக்கப்பட்டவர்) குடும்பத்தில் அவற்றைப் பின்தொடர்கிறது.",
  "t7":"குரோமோசோம் குறைபாடுகள் ஒரு கூடுதல் அல்லது குறைந்த குரோமோசோமால் வருகின்றன, பெரும்பாலும் குன்றல் பகுப்பில் பிரியாமையால்: டவுன் நோய்க்குறி (21இன் மும்மை, 47 குரோமோசோம்கள்), கிளைன்ஃபெல்டர் நோய்க்குறி (47, X⁠X⁠Y, ஆண்), டர்னர் நோய்க்குறி (45, X0, பெண்). இது பொது அறிவு மட்டுமே: மருத்துவர்கள் கேரியோடைப் மூலம் கண்டறிகின்றனர்.",
  "q5":"{sp} இல் பெண்ணுக்கு 2n = {f} குரோமோசோம்கள், பால் {sys} முறையால் தீர்மானிக்கப்படுகிறது. ஆணுக்கு எத்தனை குரோமோசோம்கள்?",
  "s5.gh":"XX–XO: பெண் XX, ஆணுக்கு ஒரே ஒரு X (Y இல்லை)",
  "s5.bee":"ஒருமடிய-இருமடியம்: ஆண்கள் கருவுறாத முட்டைகளிலிருந்து வருவதால் ஒருமடியம் (n)",
  "s5.fly":"XX–XY: ஆணுக்கு XX க்குப் பதில் X, Y; குரோமோசோம் எண்ணிக்கை அதேதான்",
  "s5.hen":"ZW–ZZ: ஆண் ZZ, பெண் ZW; குரோமோசோம் எண்ணிக்கை அதேதான்",
  "sp.gh":"வெட்டுக்கிளி",
  "sp.bee":"தேனீ",
  "sp.fly":"பழ ஈ",
  "sp.hen":"கோழி",
  "sys.gh":"XX–XO",
  "sys.bee":"ஒருமடிய-இருமடிய",
  "sys.fly":"XX–XY",
  "sys.hen":"ZW–ZZ",
  "a5":"{m} குரோமோசோம்கள்",
  "q6":"ஒரு கேரியோடைப்பில் {k} தெரிகின்றன. இது எந்தக் குரோமோசோம் குறைபாடு, மொத்தம் எத்தனை குரோமோசோம்கள்?",
  "k.d":"45 உடல் குரோமோசோம்கள் (21ஆவது மூன்று முறை), கூடவே XY",
  "k.k":"44 உடல் குரோமோசோம்கள், X⁠X⁠Y",
  "k.t":"44 உடல் குரோமோசோம்கள், ஒரே ஒரு X",
  "s6a":"எண்ணிக்கை: {sum} = {m} குரோமோசோம்கள் (இயல்பு 46)",
  "sy.d":"டவுன் நோய்க்குறி",
  "sy.k":"கிளைன்ஃபெல்டர் நோய்க்குறி",
  "sy.t":"டர்னர் நோய்க்குறி",
  "s6.d":"கூடுதல் 21ஆம் குரோமோசோம் (மும்மை 21) → டவுன் நோய்க்குறி",
  "s6.k":"ஆணில் கூடுதல் X (X⁠X⁠Y) → கிளைன்ஃபெல்டர் நோய்க்குறி",
  "s6.t":"பெண்ணில் ஒரு X குறைவு (X0) → டர்னர் நோய்க்குறி",
  "a6":"{sy}, {m} குரோமோசோம்கள்",
  "q7":"ஒரு தம்பதி {k} குழந்தைகளைத் திட்டமிடுகிறார்கள். அனைவரும் பெண் குழந்தைகளாக இருக்கும் நிகழ்தகவு என்ன?",
  "s7a":"ஒவ்வொரு குழந்தைக்கும் தந்தையின் விந்தணு ½ நிகழ்தகவுடன் X அல்லது Y தருகிறது; தாய் எப்போதும் X தருகிறார்.",
  "a7":"1/{d} (சுமார் {p} %)",
  "name":"பால் சார்ந்த மரபுக்கடத்தல்",
  "fsub":"X குரோமோசோமில் உள்ள மரபணுக்கள்: மகனுக்கு அவனது ஒரே X தாயிடமிருந்து வருகிறது; மகளுக்கு ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒரு X வருகிறது",
  "idea":"சிவப்பு-பச்சை நிறம் காணும் மரபணு, இரத்தம் உறைய உதவும் காரணியின் மரபணு போன்றவை X குரோமோசோமில் உள்ளன. பெண்கள் XX: ஒரு சரியான நகல் போதும், அவர்கள் கடத்திகளாக இருக்கலாம். ஆண்கள் XY, ஒரே X மட்டும், எனவே ஒரு குறையுள்ள நகலின் விளைவு வெளிப்படும். அதனால் இந்நிலைகள் சிறுவர்களிடம் மிக அதிகம்.",
  "p.m":"தாய்","p.f":"தந்தை",
  "ex.father":"👨‍👧 நிறக்குருடு உள்ள தந்தை","ex.pedigree":"🌳 குடும்ப மரபுவழி அட்டவணை","ex.cards":"🔴 சிவப்பு-பச்சை சோதனை அட்டைகள்","ex.haemo":"🩸 ஹீமோஃபிலியா (பொதுத் தகவல்)",
  "father.aff":"நிறக்குருடு உள்ளவர்","pedigree.aff":"நிறக்குருடு உள்ளவர்","cards.aff":"நிறக்குருடு உள்ளவர்","haemo.aff":"ஹீமோஃபிலியா உள்ளவர்",
  "v.sa":"{aff} ஆகும் மகன்கள்","v.da":"{aff} ஆகும் மகள்கள்","v.dc":"கடத்தியாகும் மகள்கள்","v.any":"{aff} ஆகும் எந்தக் குழந்தையும்",
  "st.n":"இயல்பு","st.c":"கடத்தி","st.a":"பாதிப்பு",
  "t1":"தாய் {m} இன் அண்டங்களில் {e1} அல்லது {e2}; தந்தை {f} இன் விந்தணுக்களில் {x} (→ மகள்) அல்லது Y (→ மகன்).",
  "t2":"மகனுக்கு அவனது ஒரே X தாயிடமிருந்து வருகிறது, எனவே {ps} % மகன்கள் {aff} ஆக வாய்ப்பு உண்டு. தந்தை தன் X ஐ மகனுக்கு ஒருபோதும் தருவதில்லை.",
  "t3.father":"நிறக்குருடு உள்ள தந்தை தன் Xᵃ ஐ ஒவ்வொரு மகளுக்கும் தருகிறார் (அனைவரும் கடத்திகள்), தன் Y ஐ ஒவ்வொரு மகனுக்கும் தருகிறார் (அவரால் எந்த மகனும் நிறக்குருடு ஆவதில்லை).",
  "t3.pedigree":"கேளுங்கள்: தாத்தாவுக்கு நிறக்குருடு, ஆனால் அவர் மகளின் பார்வை இயல்பு. அவளுடைய மகன் எப்படி நிறக்குருடு ஆகலாம்? (அவள் ஒரு கடத்தி.)",
  "t3.cards":"சிவப்பு-பச்சை சோதனை அட்டைகள் வண்ணப் புள்ளிகளுக்குள் ஒரு எண்ணை மறைக்கின்றன. சுமார் 8 % சிறுவர்கள், ஆனால் 1 % க்கும் குறைவான சிறுமிகள் சிலவற்றைப் படிக்க முடியாது: சிறுவர்களுக்கு ஒரே X.",
  "t3.haemo":"ஹீமோஃபிலியாவில் இரத்தம் மெதுவாக உறைகிறது, ஏனெனில் X இல் உள்ள உறைதல் காரணி மரபணுவில் குறை உள்ளது. இது பொதுக் கல்வி மட்டுமே: குடும்பத்தில் இது இருந்தால் மருத்துவரையோ மரபியல் ஆலோசகரையோ அணுகவும்.",
  "t4":"மகள்கள்: {pd} % {aff} ஆகவும் {pc} % கடத்திகளாகவும் வாய்ப்பு உண்டு. கடத்திக்குப் பொதுவாக அறிகுறி இருக்காது, ஆனால் அந்த அல்லீலை அடுத்த தலைமுறைக்குத் தரலாம்.",
  "c.mother":"தாய்","c.father":"தந்தை","c.eggs":"அண்டங்கள் ↓","c.sperm":"விந்தணுக்கள் →",
  "r.s":"♂ மகன்கள்: {p} % {aff}","r.d":"♀ மகள்கள்: {p} % {aff}, {c} % கடத்திகள்",
  "q1":"பலகையில்: தாய் {m} × தந்தை {f}. எத்தனை சதவீத மகன்களும் எத்தனை சதவீத மகள்களும் {aff} ஆக வாய்ப்பு உண்டு?",
  "s1a":"அண்டங்கள்: {e1}, {e2} · விந்தணுக்கள்: {x}, Y","s1b":"மகள்கள்: {d1}, {d2} · மகன்கள்: {s1}, {s2}",
  "a1":"மகன்கள் {ps} %, மகள்கள் {pd} %",
  "q2":"தாய் {m} × தந்தை {f}. அவர்களுடைய மகள்களில் எத்தனை சதவீதம் கடத்திகளாக வாய்ப்பு உண்டு?",
  "s2a":"மகளுக்கு ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒரு X: {d1} அல்லது {d2}","s2b":"கடத்தியிடம் ஒரு Xᴬ, ஒரு Xᵃ உள்ளன","a2":"{p} %",
  "q3":"கடத்தியான தாய் (XᴬXᵃ), இயல்பான பார்வை உள்ள தந்தை (XᴬY) இவர்களுக்கு {n} மகன்கள். ஏறக்குறைய எத்தனை மகன்கள் நிறக்குருடு ஆக வாய்ப்பு உண்டு?",
  "s3a":"ஒவ்வொரு மகனுக்கும் தாயிடமிருந்து Xᴬ அல்லது Xᵃ: 2 இல் 1 வாய்ப்பு","a3":"ஏறக்குறைய {k} மகன்கள்",
  "q4":"ஒரு நகரில் {pm} % சிறுவர்களுக்குச் சிவப்பு-பச்சை நிறக்குருடு உள்ளது. ஏறக்குறைய எத்தனை சதவீத சிறுமிகளுக்கு அது இருக்க வாய்ப்பு உண்டு?",
  "s4a":"சிறுவர்களில் பாதிக்கப்பட்ட பகுதி = அல்லீல் நிகழ்வெண் q = {q}","s4b":"சிறுமிக்கு இரண்டு நகல்கள் தேவை: q² = {q}² = {q2}","a4":"ஏறக்குறைய {g} % சிறுமிகள்"
 },
 kn:{
   "sw.or":"{a} ಅಥವಾ {b}","sw.who":"ತಾಯಿ {m}: {ms}; ತಂದೆ {f}: {fs}.","sw.m_n":"ಸಾಮಾನ್ಯ, ವಾಹಕ ಅಲ್ಲ","sw.m_c":"<b>ವಾಹಕ</b> (ಆರೋಗ್ಯವಂತೆ, ಆದರೆ ಒಂದು X ನಲ್ಲಿ ದೋಷಯುಕ್ತ ಜೀನ್ ಇದೆ)","sw.m_a":"ವರ್ಣಾಂಧೆ","sw.m_ah":"ಪೀಡಿತೆ","sw.f_n":"ಸಾಮಾನ್ಯ","sw.f_a":"ವರ್ಣಾಂಧ","sw.f_ah":"ಪೀಡಿತ","sw.ex_father":"ಒಂದು ಕುಟುಂಬ ಕೇಳುತ್ತದೆ: ನಮ್ಮ ಮಕ್ಕಳು ವರ್ಣಾಂಧರಾಗುವರೇ (ಕೆಂಪು ಮತ್ತು ಹಸಿರು ಗೊಂದಲ)?","sw.ex_pedigree":"ಒಂದು ಕುಟುಂಬ ವೃಕ್ಷ (ವಂಶವೃಕ್ಷ) ಕೆಂಪು-ಹಸಿರು ವರ್ಣಾಂಧತೆಯನ್ನು ಗಮನಿಸುತ್ತದೆ.","sw.ex_cards":"ಶಾಲೆಯಲ್ಲಿ ಕೆಂಪು-ಹಸಿರು ಚುಕ್ಕೆ ಕಾರ್ಡ್‌ಗಳು ಬಣ್ಣದ ದೃಷ್ಟಿಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತವೆ.","sw.ex_haemo":"ಹಿಮೋಫಿಲಿಯಾ ಎಂದರೆ ಗಾಯದ ನಂತರ ರಕ್ತ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ.","sw.idea":"ಈ ಜೀನ್ <b>X ವರ್ಣತಂತುವಿನ</b> (ಜೀನ್‌ಗಳ ದಾರ) ಮೇಲಿದೆ. ಹುಡುಗಿಯರು {xx}, ಹುಡುಗರು {xy}. Xᵃ ದೋಷವನ್ನು ಹೊತ್ತಿದೆ: ಹುಡುಗಿಯಲ್ಲಿ ಅದು ಕಾಣಲು ಎರಡು Xᵃ ಬೇಕು, ಹುಡುಗನಿಗೆ ಒಂದೇ ಸಾಕು.","sw.sons":"ಮಗನಿಗೆ ಅವನ ಒಂದೇ X ತಾಯಿಯಿಂದ ಸಿಗುತ್ತದೆ (ಅವನ Y ತಂದೆಯಿಂದ ಬರುತ್ತದೆ). ಆದ್ದರಿಂದ ಮಗಂದಿರು {s}: <b>{p} %</b> ಮಗಂದಿರು ವರ್ಣಾಂಧರು.","sw.sonsH":"ಮಗನಿಗೆ ಅವನ ಒಂದೇ X ತಾಯಿಯಿಂದ ಸಿಗುತ್ತದೆ (ಅವನ Y ತಂದೆಯಿಂದ ಬರುತ್ತದೆ). ಆದ್ದರಿಂದ ಮಗಂದಿರು {s}: <b>{p} %</b> ಮಗಂದಿರು ಹಿಮೋಫಿಲಿಯಾ ಇರುವವರು.","sw.dau":"ಮಗಳಿಗೆ ಪ್ರತಿ ಪೋಷಕರಿಂದ ಒಂದು X ಸಿಗುತ್ತದೆ: {d}. ಆದ್ದರಿಂದ <b>{p} %</b> ಮಗಳಂದಿರು ವರ್ಣಾಂಧರು, {c} % ವಾಹಕರು.","sw.dauH":"ಮಗಳಿಗೆ ಪ್ರತಿ ಪೋಷಕರಿಂದ ಒಂದು X ಸಿಗುತ್ತದೆ: {d}. ಆದ್ದರಿಂದ <b>{p} %</b> ಮಗಳಂದಿರು ಹಿಮೋಫಿಲಿಯಾ ಇರುವವರು, {c} % ವಾಹಕರು.","sw.doc":"ಕಣ್ಣಿನ ವೈದ್ಯರು ಮಾತ್ರ ಬಣ್ಣದ ದೃಷ್ಟಿಯನ್ನು ಸರಿಯಾಗಿ ಪರೀಕ್ಷಿಸಬಲ್ಲರು.","sw.docH":"ಇದು ಕೇವಲ ಸಾಮಾನ್ಯ ಚಿತ್ರ: ವೈದ್ಯರು ಹಿಮೋಫಿಲಿಯಾವನ್ನು ಪರೀಕ್ಷಿಸಿ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಒಬ್ಬ ಪೋಷಕರನ್ನು ಬದಲಿಸಿ 4 ಚೌಕಗಳನ್ನು ನೋಡು: ಗುಲಾಬಿ = ಪೀಡಿತ, ಚಿನ್ನದ ಬಣ್ಣ = ವಾಹಕ, ಹಸಿರು = ಸಾಮಾನ್ಯ.",
  "t5":"ಲಿಂಗ ನಿರ್ಧಾರ: ಮಾನವ, ಹಣ್ಣಿನ ನೊಣದಲ್ಲಿ XX–XY (ಗಂಡು XY, ಆದ್ದರಿಂದ ತಂದೆಯ ವೀರ್ಯಾಣು, X ಅಥವಾ Y, ಮಗುವಿನ ಲಿಂಗ ನಿರ್ಧರಿಸುತ್ತದೆ, 50 : 50); ಮಿಡತೆಯಲ್ಲಿ XX–XO (ಗಂಡಿಗೆ ಒಂದೇ X, Y ಇಲ್ಲ); ಪಕ್ಷಿಗಳಲ್ಲಿ ZW–ZZ (ಹೆಣ್ಣು ZW, ಆದ್ದರಿಂದ ಅಂಡಾಣು ನಿರ್ಧರಿಸುತ್ತದೆ); ಜೇನುನೊಣದಲ್ಲಿ ಏಕಗುಣಿತ-ದ್ವಿಗುಣಿತ (ಗಂಡುಗಳು ನಿಷೇಚನವಾಗದ ಅಂಡಗಳಿಂದ ಬರುವುದರಿಂದ ಏಕಗುಣಿತ).",
  "t6":"ಮೆಂಡೆಲಿಯನ್ ಅಸ್ವಸ್ಥತೆಗಳು ಒಂದು ಜೀನ್ ಅನುಸರಿಸುತ್ತವೆ: ಹೀಮೋಫಿಲಿಯಾ, ಬಣ್ಣಗುರುಡು X-ಸಹಲಗ್ನ ಅಪ್ರಬಲ; ಕುಡಗೋಲು ಕೋಶ ರಕ್ತಹೀನತೆ, ಫಿನೈಲ್‌ಕೀಟೋನೂರಿಯಾ, ಥಲಸ್ಸೀಮಿಯಾ ದೇಹವರ್ಣತಂತು ಅಪ್ರಬಲ. ವಂಶವೃಕ್ಷ ಚಾರ್ಟ್ (□ ಪುರುಷ, ○ ಸ್ತ್ರೀ, ತುಂಬಿದ್ದು = ಬಾಧಿತ) ಅವನ್ನು ಕುಟುಂಬದಲ್ಲಿ ಗುರುತಿಸುತ್ತದೆ.",
  "t7":"ವರ್ಣತಂತು ಅಸ್ವಸ್ಥತೆಗಳು ಒಂದು ಹೆಚ್ಚುವರಿ ಅಥವಾ ಕಡಿಮೆ ವರ್ಣತಂತುವಿನಿಂದ ಬರುತ್ತವೆ, ಸಾಮಾನ್ಯವಾಗಿ ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆಯಲ್ಲಿ ಬೇರ್ಪಡದಿರುವಿಕೆಯಿಂದ: ಡೌನ್ ಸಿಂಡ್ರೋಮ್ (21ರ ತ್ರಿಸೂತ್ರತೆ, 47 ವರ್ಣತಂತುಗಳು), ಕ್ಲೈನ್‌ಫೆಲ್ಟರ್ ಸಿಂಡ್ರೋಮ್ (47, X⁠X⁠Y, ಪುರುಷ), ಟರ್ನರ್ ಸಿಂಡ್ರೋಮ್ (45, X0, ಸ್ತ್ರೀ). ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ: ವೈದ್ಯರು ಕ್ಯಾರಿಯೋಟೈಪ್‌ನಿಂದ ಪತ್ತೆ ಮಾಡುತ್ತಾರೆ.",
  "q5":"{sp}ದಲ್ಲಿ ಹೆಣ್ಣಿಗೆ 2n = {f} ವರ್ಣತಂತುಗಳು, ಲಿಂಗ {sys} ಪದ್ಧತಿಯಿಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ. ಗಂಡಿಗೆ ಎಷ್ಟು ವರ್ಣತಂತುಗಳು?",
  "s5.gh":"XX–XO: ಹೆಣ್ಣು XX, ಗಂಡಿಗೆ ಒಂದೇ X (Y ಇಲ್ಲ)",
  "s5.bee":"ಏಕಗುಣಿತ-ದ್ವಿಗುಣಿತ: ಗಂಡುಗಳು ನಿಷೇಚನವಾಗದ ಅಂಡಗಳಿಂದ ಬರುತ್ತವೆ, ಆದ್ದರಿಂದ ಏಕಗುಣಿತ (n)",
  "s5.fly":"XX–XY: ಗಂಡಿಗೆ XX ಬದಲು X ಮತ್ತು Y; ವರ್ಣತಂತುಗಳ ಸಂಖ್ಯೆ ಅಷ್ಟೇ",
  "s5.hen":"ZW–ZZ: ಗಂಡು ZZ, ಹೆಣ್ಣು ZW; ವರ್ಣತಂತುಗಳ ಸಂಖ್ಯೆ ಅಷ್ಟೇ",
  "sp.gh":"ಮಿಡತೆ",
  "sp.bee":"ಜೇನುನೊಣ",
  "sp.fly":"ಹಣ್ಣಿನ ನೊಣ",
  "sp.hen":"ಕೋಳಿ",
  "sys.gh":"XX–XO",
  "sys.bee":"ಏಕಗುಣಿತ-ದ್ವಿಗುಣಿತ",
  "sys.fly":"XX–XY",
  "sys.hen":"ZW–ZZ",
  "a5":"{m} ವರ್ಣತಂತುಗಳು",
  "q6":"ಒಂದು ಕ್ಯಾರಿಯೋಟೈಪ್‌ನಲ್ಲಿ {k} ಕಾಣುತ್ತವೆ. ಇದು ಯಾವ ವರ್ಣತಂತು ಅಸ್ವಸ್ಥತೆ, ಒಟ್ಟು ಎಷ್ಟು ವರ್ಣತಂತುಗಳು?",
  "k.d":"45 ದೇಹವರ್ಣತಂತುಗಳು (21ನೆಯದು ಮೂರು ಬಾರಿ), ಜೊತೆಗೆ XY",
  "k.k":"44 ದೇಹವರ್ಣತಂತುಗಳು ಮತ್ತು X⁠X⁠Y",
  "k.t":"44 ದೇಹವರ್ಣತಂತುಗಳು ಮತ್ತು ಒಂದೇ X",
  "s6a":"ಎಣಿಕೆ: {sum} = {m} ವರ್ಣತಂತುಗಳು (ಸಾಮಾನ್ಯ 46)",
  "sy.d":"ಡೌನ್ ಸಿಂಡ್ರೋಮ್",
  "sy.k":"ಕ್ಲೈನ್‌ಫೆಲ್ಟರ್ ಸಿಂಡ್ರೋಮ್",
  "sy.t":"ಟರ್ನರ್ ಸಿಂಡ್ರೋಮ್",
  "s6.d":"ಹೆಚ್ಚುವರಿ 21ನೇ ವರ್ಣತಂತು (ತ್ರಿಸೂತ್ರತೆ 21) → ಡೌನ್ ಸಿಂಡ್ರೋಮ್",
  "s6.k":"ಪುರುಷನಲ್ಲಿ ಹೆಚ್ಚುವರಿ X (X⁠X⁠Y) → ಕ್ಲೈನ್‌ಫೆಲ್ಟರ್ ಸಿಂಡ್ರೋಮ್",
  "s6.t":"ಸ್ತ್ರೀಯಲ್ಲಿ ಒಂದು X ಕಡಿಮೆ (X0) → ಟರ್ನರ್ ಸಿಂಡ್ರೋಮ್",
  "a6":"{sy}, {m} ವರ್ಣತಂತುಗಳು",
  "q7":"ಒಂದು ದಂಪತಿ {k} ಮಕ್ಕಳನ್ನು ಯೋಜಿಸುತ್ತಾರೆ. ಎಲ್ಲರೂ ಹೆಣ್ಣುಮಕ್ಕಳಾಗುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "s7a":"ಪ್ರತಿ ಮಗುವಿಗೆ ತಂದೆಯ ವೀರ್ಯಾಣು ½ ಸಂಭವನೀಯತೆಯಿಂದ X ಅಥವಾ Y ಕೊಡುತ್ತದೆ; ತಾಯಿ ಯಾವಾಗಲೂ X ಕೊಡುತ್ತಾಳೆ.",
  "a7":"1/{d} (ಸುಮಾರು {p} %)",
  "name":"ಲಿಂಗ ಸಂಬಂಧಿತ ಅನುವಂಶೀಯತೆ",
  "fsub":"X ವರ್ಣತಂತುವಿನ ಮೇಲಿನ ಜೀನ್‌ಗಳು: ಮಗನಿಗೆ ಅವನ ಏಕೈಕ X ತಾಯಿಯಿಂದ ಬರುತ್ತದೆ; ಮಗಳಿಗೆ ಪ್ರತಿ ಪೋಷಕರಿಂದ ಒಂದೊಂದು X ಬರುತ್ತದೆ",
  "idea":"ಕೆಂಪು-ಹಸಿರು ಬಣ್ಣ ಗುರುತಿಸುವ ಜೀನ್, ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಿಸುವ ಅಂಶದ ಜೀನ್ ಮುಂತಾದವು X ವರ್ಣತಂತುವಿನ ಮೇಲಿವೆ. ಹೆಣ್ಣು XX: ಒಂದು ಸರಿಯಾದ ಪ್ರತಿ ಸಾಕು, ಅವರು ವಾಹಕರಾಗಿರಬಹುದು. ಗಂಡು XY, ಒಂದೇ X, ಆದ್ದರಿಂದ ಒಂದು ದೋಷಯುಕ್ತ ಪ್ರತಿಯ ಪರಿಣಾಮ ಕಾಣುತ್ತದೆ. ಅದಕ್ಕೇ ಈ ಸ್ಥಿತಿಗಳು ಹುಡುಗರಲ್ಲಿ ಹೆಚ್ಚು.",
  "p.m":"ತಾಯಿ","p.f":"ತಂದೆ",
  "ex.father":"👨‍👧 ವರ್ಣಾಂಧ ತಂದೆ","ex.pedigree":"🌳 ಕುಟುಂಬದ ವಂಶವೃಕ್ಷ","ex.cards":"🔴 ಕೆಂಪು-ಹಸಿರು ಪರೀಕ್ಷಾ ಕಾರ್ಡ್‌ಗಳು","ex.haemo":"🩸 ಹಿಮೋಫಿಲಿಯಾ (ಸಾಮಾನ್ಯ ಮಾಹಿತಿ)",
  "father.aff":"ವರ್ಣಾಂಧರು","pedigree.aff":"ವರ್ಣಾಂಧರು","cards.aff":"ವರ್ಣಾಂಧರು","haemo.aff":"ಹಿಮೋಫಿಲಿಯಾ ಇರುವವರು",
  "v.sa":"{aff} ಆಗುವ ಗಂಡುಮಕ್ಕಳು","v.da":"{aff} ಆಗುವ ಹೆಣ್ಣುಮಕ್ಕಳು","v.dc":"ವಾಹಕರಾಗುವ ಹೆಣ್ಣುಮಕ್ಕಳು","v.any":"{aff} ಆಗುವ ಯಾವುದೇ ಮಗು",
  "st.n":"ಸಾಮಾನ್ಯ","st.c":"ವಾಹಕ","st.a":"ಪೀಡಿತ",
  "t1":"ತಾಯಿ {m} ಅಂಡಾಣುಗಳಲ್ಲಿ {e1} ಅಥವಾ {e2}; ತಂದೆ {f} ವೀರ್ಯಾಣುಗಳಲ್ಲಿ {x} (→ ಮಗಳು) ಅಥವಾ Y (→ ಮಗ).",
  "t2":"ಮಗನಿಗೆ ಅವನ ಏಕೈಕ X ತಾಯಿಯಿಂದಲೇ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ {ps} % ಗಂಡುಮಕ್ಕಳು {aff} ಆಗುವ ಸಾಧ್ಯತೆ ಇದೆ. ತಂದೆ ತನ್ನ X ಅನ್ನು ಮಗನಿಗೆ ಎಂದಿಗೂ ಕೊಡುವುದಿಲ್ಲ.",
  "t3.father":"ವರ್ಣಾಂಧ ತಂದೆ ತನ್ನ Xᵃ ಅನ್ನು ಪ್ರತಿ ಮಗಳಿಗೆ ಕೊಡುತ್ತಾನೆ (ಎಲ್ಲರೂ ವಾಹಕರು), ತನ್ನ Y ಅನ್ನು ಪ್ರತಿ ಮಗನಿಗೆ ಕೊಡುತ್ತಾನೆ (ಅವನಿಂದ ಯಾವ ಮಗನೂ ವರ್ಣಾಂಧನಾಗುವುದಿಲ್ಲ).",
  "t3.pedigree":"ಕೇಳಿ: ಅಜ್ಜ ವರ್ಣಾಂಧರಾಗಿದ್ದರು, ಆದರೆ ಅವರ ಮಗಳ ದೃಷ್ಟಿ ಸಾಮಾನ್ಯ. ಅವಳ ಮಗ ವರ್ಣಾಂಧನಾಗುವುದು ಹೇಗೆ? (ಅವಳು ವಾಹಕಿ.)",
  "t3.cards":"ಕೆಂಪು-ಹಸಿರು ಪರೀಕ್ಷಾ ಕಾರ್ಡ್‌ಗಳು ಬಣ್ಣದ ಚುಕ್ಕೆಗಳಲ್ಲಿ ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಅಡಗಿಸುತ್ತವೆ. ಸುಮಾರು 8 % ಹುಡುಗರು, ಆದರೆ 1 % ಕ್ಕಿಂತ ಕಡಿಮೆ ಹುಡುಗಿಯರು ಕೆಲವನ್ನು ಓದಲಾರರು: ಹುಡುಗರಿಗೆ ಒಂದೇ X.",
  "t3.haemo":"ಹಿಮೋಫಿಲಿಯಾದಲ್ಲಿ ರಕ್ತ ನಿಧಾನವಾಗಿ ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ, ಏಕೆಂದರೆ X ಮೇಲಿನ ಹೆಪ್ಪುಗಟ್ಟುವ ಅಂಶದ ಜೀನ್‌ನಲ್ಲಿ ದೋಷವಿದೆ. ಇದು ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ ಮಾತ್ರ: ಕುಟುಂಬದಲ್ಲಿ ಇದು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಅಥವಾ ಆನುವಂಶಿಕ ಸಲಹೆಗಾರರನ್ನು ಭೇಟಿಯಾಗಿ.",
  "t4":"ಹೆಣ್ಣುಮಕ್ಕಳು: {pd} % {aff} ಮತ್ತು {pc} % ವಾಹಕರಾಗುವ ಸಾಧ್ಯತೆ ಇದೆ. ವಾಹಕಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಲಕ್ಷಣಗಳಿರುವುದಿಲ್ಲ, ಆದರೆ ಆ ಆಲೀಲ್ ಅನ್ನು ಮುಂದಿನ ಪೀಳಿಗೆಗೆ ಕೊಡಬಹುದು.",
  "c.mother":"ತಾಯಿ","c.father":"ತಂದೆ","c.eggs":"ಅಂಡಾಣುಗಳು ↓","c.sperm":"ವೀರ್ಯಾಣುಗಳು →",
  "r.s":"♂ ಗಂಡುಮಕ್ಕಳು: {p} % {aff}","r.d":"♀ ಹೆಣ್ಣುಮಕ್ಕಳು: {p} % {aff}, {c} % ವಾಹಕರು",
  "q1":"ಫಲಕದಲ್ಲಿ: ತಾಯಿ {m} × ತಂದೆ {f}. ಎಷ್ಟು ಶೇಕಡಾ ಗಂಡುಮಕ್ಕಳು ಮತ್ತು ಎಷ್ಟು ಶೇಕಡಾ ಹೆಣ್ಣುಮಕ್ಕಳು {aff} ಆಗುವ ಸಾಧ್ಯತೆ ಇದೆ?",
  "s1a":"ಅಂಡಾಣುಗಳು: {e1}, {e2} · ವೀರ್ಯಾಣುಗಳು: {x}, Y","s1b":"ಹೆಣ್ಣುಮಕ್ಕಳು: {d1}, {d2} · ಗಂಡುಮಕ್ಕಳು: {s1}, {s2}",
  "a1":"ಗಂಡುಮಕ್ಕಳು {ps} %, ಹೆಣ್ಣುಮಕ್ಕಳು {pd} %",
  "q2":"ತಾಯಿ {m} × ತಂದೆ {f}. ಅವರ ಹೆಣ್ಣುಮಕ್ಕಳಲ್ಲಿ ಎಷ್ಟು ಶೇಕಡಾ ವಾಹಕರಾಗುವ ಸಾಧ್ಯತೆ ಇದೆ?",
  "s2a":"ಮಗಳಿಗೆ ಪ್ರತಿ ಪೋಷಕರಿಂದ ಒಂದು X: {d1} ಅಥವಾ {d2}","s2b":"ವಾಹಕಿಯಲ್ಲಿ ಒಂದು Xᴬ ಮತ್ತು ಒಂದು Xᵃ ಇರುತ್ತವೆ","a2":"{p} %",
  "q3":"ವಾಹಕ ತಾಯಿ (XᴬXᵃ) ಮತ್ತು ಸಾಮಾನ್ಯ ದೃಷ್ಟಿಯ ತಂದೆ (XᴬY) ಅವರಿಗೆ {n} ಗಂಡುಮಕ್ಕಳು. ಸುಮಾರು ಎಷ್ಟು ಗಂಡುಮಕ್ಕಳು ವರ್ಣಾಂಧರಾಗುವ ಸಾಧ್ಯತೆ ಇದೆ?",
  "s3a":"ಪ್ರತಿ ಮಗನಿಗೆ ತಾಯಿಯಿಂದ Xᴬ ಅಥವಾ Xᵃ: 2 ರಲ್ಲಿ 1 ಸಾಧ್ಯತೆ","a3":"ಸುಮಾರು {k} ಗಂಡುಮಕ್ಕಳು",
  "q4":"ಒಂದು ಪಟ್ಟಣದಲ್ಲಿ {pm} % ಹುಡುಗರು ಕೆಂಪು-ಹಸಿರು ವರ್ಣಾಂಧರು. ಸುಮಾರು ಎಷ್ಟು ಶೇಕಡಾ ಹುಡುಗಿಯರು ವರ್ಣಾಂಧರಾಗುವ ಸಾಧ್ಯತೆ ಇದೆ?",
  "s4a":"ಹುಡುಗರಲ್ಲಿ ಪೀಡಿತ ಭಾಗ = ಆಲೀಲ್ ಆವರ್ತನ q = {q}","s4b":"ಹುಡುಗಿಗೆ ಎರಡು ಪ್ರತಿಗಳು ಬೇಕು: q² = {q}² = {q2}","a4":"ಸುಮಾರು {g} % ಹುಡುಗಿಯರು"
 }
},
kw:{
  en:{law:["sex-linked","sex linked","x-linked","x linked","colour blind","color blind","colour-blind","color-blind","red-green","haemophilia","hemophilia","x chromosome","carrier mother"],
    ex:{father:["colour-blind father","color-blind father","colour blind father","color blind father","father is colour","father is color"],pedigree:["pedigree","family tree","grandfather","grandson","nephew"],cards:["test card","dot card","vision test","red-green test","colour test","color test"],haemo:["haemophilia","hemophilia","clotting","bleeding"]},
    pk:{haemo:["haemophilia","hemophilia","clotting","bleeding"],pedigree:["pedigree","family tree","grandfather","grandson","nephew"],cards:["test card","dot card","vision test","red-green test","colour test","color test"]},
    sx:["sex-linked","sex linked","x-linked","x linked","colour blind","color blind","colour-blind","color-blind","haemophilia","hemophilia","x chromosome"],
    maff:["colour-blind mother","color-blind mother","colour blind mother","color blind mother","mother is colour","mother is color","mother with haemophilia"],mcar:["carrier mother","mother is a carrier","mother a carrier","carrier woman"],mnorm:["not a carrier","non-carrier","normal mother"],
    faff:["colour-blind father","color-blind father","colour blind father","color blind father","father is colour","father is color","father with haemophilia","affected father"],fnorm:["normal father","father with normal","healthy father","father has normal","father sees normally"]},
  es:{law:["ligada al sexo","ligado al sexo","ligada al x","daltonismo","daltónic","hemofilia","cromosoma x","portadora"],
    ex:{father:["padre daltónico"],pedigree:["árbol genealógico","genealogía","abuelo","nieto"],cards:["lámina","prueba de colores","test de colores"],haemo:["hemofilia","coagulación","sangrado"]},
    pk:{haemo:["hemofilia","coagulación","sangrado"],pedigree:["árbol genealógico","genealogía","abuelo","nieto"],cards:["lámina","prueba de colores","test de colores"]},
    sx:["ligada al sexo","ligado al sexo","ligada al x","daltonismo","daltónic","hemofilia","cromosoma x"],
    maff:["madre daltónica","madre con hemofilia"],mcar:["madre portadora"],mnorm:["no portadora","madre sana"],faff:["padre daltónico","padre con hemofilia"],fnorm:["padre sano","padre con visión normal","padre normal"]},
  hi:{law:["लिंग-सहलग्न","लिंग सहलग्न","सहलग्न वंशागति","वर्णांध","हीमोफ़ीलिया","हीमोफीलिया","x गुणसूत्र","वाहक माता"],
    ex:{father:["वर्णांध पिता"],pedigree:["वंशावली","वंश वृक्ष","नाना","दादा"],cards:["परीक्षण कार्ड","रंग परीक्षण"],haemo:["हीमोफ़ीलिया","हीमोफीलिया","थक्का","रक्तस्राव"]},
    pk:{haemo:["हीमोफ़ीलिया","हीमोफीलिया","थक्का","रक्तस्राव"],pedigree:["वंशावली","वंश वृक्ष","नाना","दादा"],cards:["परीक्षण कार्ड","रंग परीक्षण"]},
    sx:["लिंग-सहलग्न","लिंग सहलग्न","वर्णांध","हीमोफ़ीलिया","हीमोफीलिया"],
    maff:["वर्णांध माता"],mcar:["वाहक माता"],mnorm:["सामान्य माता"],faff:["वर्णांध पिता"],fnorm:["सामान्य पिता"]},
  te:{law:["లింగ సహలగ్న","వర్ణాంధ","హిమోఫీలియా","x క్రోమోజోమ్","వాహక తల్లి"],
    ex:{father:["వర్ణాంధ తండ్రి"],pedigree:["వంశవృక్ష","వంశ వృక్ష","తాతయ్య","మనవడు"],cards:["పరీక్ష కార్డు","పరీక్ష కార్డ్","రంగు పరీక్ష"],haemo:["హిమోఫీలియా","గడ్డకట్ట","రక్తస్రావ"]},
    pk:{haemo:["హిమోఫీలియా","గడ్డకట్ట","రక్తస్రావ"],pedigree:["వంశవృక్ష","వంశ వృక్ష","తాతయ్య","మనవడు"],cards:["పరీక్ష కార్డు","పరీక్ష కార్డ్","రంగు పరీక్ష"]},
    sx:["లింగ సహలగ్న","వర్ణాంధ","హిమోఫీలియా"],
    maff:["వర్ణాంధ తల్లి"],mcar:["వాహక తల్లి"],mnorm:["సాధారణ తల్లి"],faff:["వర్ణాంధ తండ్రి"],fnorm:["సాధారణ తండ్రి"]},
  ta:{law:["பால் சார்ந்த மரபு","பால் இணைந்த","நிறக்குருடு","ஹீமோஃபிலியா","ஹீமோபிலியா","x குரோமோசோம்","கடத்தியான தாய்"],
    ex:{father:["நிறக்குருடு உள்ள தந்தை","நிறக்குருடு தந்தை"],pedigree:["மரபுவழி அட்டவணை","குடும்ப மரம்","தாத்தா","பேரன்"],cards:["சோதனை அட்டை","நிறச் சோதனை"],haemo:["ஹீமோஃபிலியா","ஹீமோபிலியா","உறைதல்","இரத்தப்போக்கு"]},
    pk:{haemo:["ஹீமோஃபிலியா","ஹீமோபிலியா","உறைதல்","இரத்தப்போக்கு"],pedigree:["மரபுவழி அட்டவணை","குடும்ப மரம்","தாத்தா","பேரன்"],cards:["சோதனை அட்டை","நிறச் சோதனை"]},
    sx:["பால் சார்ந்த மரபு","பால் இணைந்த","நிறக்குருடு","ஹீமோஃபிலியா","ஹீமோபிலியா"],
    maff:["நிறக்குருடு தாய்","நிறக்குருடு உள்ள தாய்"],mcar:["கடத்தியான தாய்","கடத்தி தாய்"],mnorm:["இயல்பான தாய்"],faff:["நிறக்குருடு தந்தை","நிறக்குருடு உள்ள தந்தை"],fnorm:["இயல்பான தந்தை"]},
  kn:{law:["ಲಿಂಗ ಸಂಬಂಧಿತ","ಲಿಂಗ ಸಹಲಗ್ನ","ವರ್ಣಾಂಧ","ಹಿಮೋಫಿಲಿಯಾ","x ವರ್ಣತಂತು","ವಾಹಕ ತಾಯಿ"],
    ex:{father:["ವರ್ಣಾಂಧ ತಂದೆ"],pedigree:["ವಂಶವೃಕ್ಷ","ವಂಶ ವೃಕ್ಷ","ಅಜ್ಜ","ಮೊಮ್ಮಗ"],cards:["ಪರೀಕ್ಷಾ ಕಾರ್ಡ್","ಬಣ್ಣ ಪರೀಕ್ಷೆ"],haemo:["ಹಿಮೋಫಿಲಿಯಾ","ಹೆಪ್ಪುಗಟ್ಟ","ರಕ್ತಸ್ರಾವ"]},
    pk:{haemo:["ಹಿಮೋಫಿಲಿಯಾ","ಹೆಪ್ಪುಗಟ್ಟ","ರಕ್ತಸ್ರಾವ"],pedigree:["ವಂಶವೃಕ್ಷ","ವಂಶ ವೃಕ್ಷ","ಅಜ್ಜ","ಮೊಮ್ಮಗ"],cards:["ಪರೀಕ್ಷಾ ಕಾರ್ಡ್","ಬಣ್ಣ ಪರೀಕ್ಷೆ"]},
    sx:["ಲಿಂಗ ಸಂಬಂಧಿತ","ಲಿಂಗ ಸಹಲಗ್ನ","ವರ್ಣಾಂಧ","ಹಿಮೋಫಿಲಿಯಾ"],
    maff:["ವರ್ಣಾಂಧ ತಾಯಿ"],mcar:["ವಾಹಕ ತಾಯಿ"],mnorm:["ಸಾಮಾನ್ಯ ತಾಯಿ"],faff:["ವರ್ಣಾಂಧ ತಂದೆ"],fnorm:["ಸಾಮಾನ್ಯ ತಂದೆ"]}
}
});
})(window.TB);
