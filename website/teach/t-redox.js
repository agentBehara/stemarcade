// Oxidation & Reduction (OIL RIG) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='redox', tx=TB.tr(ID);
const WJ='⁠'; // word joiner: MgO, AgBr, CuO are formulas, not English words
const RX={
  '2Mg + O₂':{k:'mg',eq:'2Mg + O₂ → 2Mg'+WJ+'O',A:'Mg',M:24,eA:2,ox:'Mg',red:'O₂',oh:'Mg → Mg²⁺ + 2e⁻',rh:'O₂ + 4e⁻ → 2O²⁻',P:'Mg'+WJ+'O',MP:40,pr:1,on:[['Mg',0,2],['O',0,-2]]},
  '4Fe + 3O₂':{k:'fe',eq:'4Fe + 3O₂ → 2Fe₂O₃',A:'Fe',M:56,eA:3,ox:'Fe',red:'O₂',oh:'Fe → Fe³⁺ + 3e⁻',rh:'O₂ + 4e⁻ → 2O²⁻',P:'Fe₂O₃',MP:160,pr:0.5,on:[['Fe',0,3],['O',0,-2]]},
  'Zn + Cu²⁺':{k:'zn',eq:'Zn + Cu²⁺ → Zn²⁺ + Cu',A:'Zn',M:65,eA:2,ox:'Zn',red:'Cu²⁺',oh:'Zn → Zn²⁺ + 2e⁻',rh:'Cu²⁺ + 2e⁻ → Cu',P:'Cu',MP:63.5,pr:1,on:[['Zn',0,2],['Cu',2,0]]},
  ['2Ag'+WJ+'Br']:{k:'ag',eq:'2Ag'+WJ+'Br → 2Ag + Br₂',A:'Ag'+WJ+'Br',M:188,eA:1,ox:'Br⁻',red:'Ag⁺',oh:'2Br⁻ → Br₂ + 2e⁻',rh:'Ag⁺ + e⁻ → Ag',P:'Ag',MP:108,pr:1,on:[['Br',-1,0],['Ag',1,0]]},
  ['Cu'+WJ+'O + H₂']:{k:'cu',eq:'Cu'+WJ+'O + H₂ → Cu + H₂O',A:'Cu'+WJ+'O',M:79.5,eA:2,ox:'H₂',red:'Cu²⁺',oh:'H₂ → 2H⁺ + 2e⁻',rh:'Cu²⁺ + 2e⁻ → Cu',P:'Cu',MP:63.5,pr:1,on:[['H',0,1],['Cu',2,0]]}};
const RL=Object.keys(RX);
const TY={mg:'comb',fe:'comb',zn:'disp',ag:'dec',cu:'disp'}; // NCERT types of redox reaction
const TBANK=[['C + O₂ → CO₂','comb'],['H₂ + Cl₂ → 2H'+WJ+'Cl','comb'],['2K'+WJ+'Cl'+WJ+'O₃ → 2K'+WJ+'Cl + 3O₂','dec'],['2H₂O → 2H₂ + O₂','dec'],['2Hg'+WJ+'O → 2Hg + O₂','dec'],
  ['Zn + 2H⁺ → Zn²⁺ + H₂','disp'],['Fe + Cu²⁺ → Fe²⁺ + Cu','disp'],['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂','disp'],['2H₂O₂ → 2H₂O + O₂','dpr'],['Cl₂ + 2OH⁻ → Cl⁻ + Cl'+WJ+'O⁻ + H₂O','dpr'],['3Cl'+WJ+'O⁻ → 2Cl⁻ + Cl'+WJ+'O₃⁻','dpr']];
const sg=v=>v>0?'+'+v:v<0?'−'+(-v):'0';
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
// reactions for "which is oxidised?" practice: [equation, oxidised, from, to, reduced, from, to]
const BANK=[['Cu'+WJ+'O + H₂ → Cu + H₂O','H',0,1,'Cu',2,0],['Zn'+WJ+'O + C → Zn + CO','C',0,2,'Zn',2,0],['2Mg + O₂ → 2Mg'+WJ+'O','Mg',0,2,'O',0,-2],['Fe₂O₃ + 3CO → 2Fe + 3CO₂','C',2,4,'Fe',3,0],
  ['2Na + Cl₂ → 2Na'+WJ+'Cl','Na',0,1,'Cl',0,-1],['Cl₂ + 2I⁻ → 2Cl⁻ + I₂','I',-1,0,'Cl',0,-1],['Zn + Cu²⁺ → Zn²⁺ + Cu','Zn',0,2,'Cu',2,0],['2Ag'+WJ+'Br → 2Ag + Br₂','Br',-1,0,'Ag',1,0]];
TB.topic({
id:ID, subj:'chem', ord:26, short:"X → Xⁿ⁺ + n e⁻",
hint:[],
formula:'oxidation: X → X<sup>n+</sup> + n e⁻ · reduction: Y + n e⁻ → Y<sup>n−</sup>',
params:{ rx:{l:'p.rx',choice:RL}, m:{l:'p.m',u:'g',min:0.1,max:100,step:0.01,kind:'mass'} },
examples:[
  {id:'rust',set:{rx:'4Fe + 3O₂',m:5.6}},
  {id:'mg',set:{rx:'2Mg + O₂',m:2.4}},
  {id:'photo',set:{rx:'2Ag'+WJ+'Br',m:1.88}},
  {id:'cell',set:{rx:'Zn + Cu²⁺',m:6.5}}
],
calc(p){ const R=RX[p.rx]||RX['2Mg + O₂'], n=p.m/R.M, e=n*R.eA; return {R,n,e,pm:n*R.pr*R.MP,Q:e*96485}; },
vals(p,r){ const R=r.R; return [[tx('v.eq'),R.eq],[tx('v.ox'),R.ox],[tx('v.red'),R.red],[tx('v.ra'),R.ox],[tx('v.oa'),R.red],
  [tx('v.e'),fmt(r.e)+' '+tx('u.mol')+' e⁻'],[tx('v.p',{P:R.P}),fmt(r.pm)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const R=r.R, m=fmt(p.m), out=[], S=(k,v)=>tx('sw.'+k,v), amt=x=>x<0.0995?S('amtMm',{x:fmt(x*1000)}):S('amtMol',{x:fmt(x)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); the word equation is a key per reaction ("sw.w_mg" …).
  out.push(S('ex_'+(['rust','mg','photo','cell'].includes(ex.id)?ex.id:'rust'))+' '+S('board',{w:S('w_'+R.k),eq:R.eq,m,A:R.A}));
  out.push(S('idea'));
  out.push(S('who',{ox:R.ox,red:R.red}));
  out.push(S(R.eA>1?'countN':'count1',{m,M:R.M,n:amt(r.n),A:R.A,eA:R.eA,e:amt(r.e),pm:fmt(r.pm),P:R.P}));
  out.push(S(R.k==='mg'?'tryMg':'try'));
  return out; },
talk(p,r,ex){ const R=r.R;
  return [tx('t1',{ox:R.ox,oh:R.oh,red:R.red,rh:R.rh}),tx('t2',{m:fmt(p.m),A:R.A,n:fmt(r.n),e:fmt(r.e),pm:fmt(r.pm),P:R.P}),tx('t3',{eq:R.eq,oa:R.red}),tx('t4.'+ex.id),
    tx('t5',{eq:R.eq,ty:tx('ty.'+TY[R.k]),why:tx('w.'+TY[R.k])}),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const R=r.R, e=t>=999?1:clamp((t%6)/4.5,0,1);
  // equation and the two half-equations
  c.fillStyle=THEME.panel; rr(c,16,10,600,112,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 22px '+CF; c.textAlign='center'; c.fillText(R.eq,316,42,580);
  c.font='800 16px '+CF; c.fillStyle=THEME.force; c.fillText(tx('c.ox')+': '+R.oh,316,74,580); c.fillStyle=THEME.vel; c.fillText(tx('c.red')+': '+R.rh,316,102,580);
  // the electron giver and the electron taker
  const ax=150, bx=480, cy=250, rad=62;
  [[ax,R.ox,THEME.force,'c.loses','c.ra'],[bx,R.red,THEME.vel,'c.gains','c.oa']].forEach(([x,s,col,k1,k2],i)=>{
    const pulse=1+0.05*Math.sin(t*3+i*2); c.fillStyle=col; c.globalAlpha=0.25; c.beginPath(); c.arc(x,cy,rad*pulse,0,7); c.fill(); c.globalAlpha=1;
    c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.arc(x,cy,rad*pulse,0,7); c.stroke();
    c.fillStyle=THEME.ink; c.font='800 26px '+CF; c.textAlign='center'; c.fillText(s,x,cy+9,rad*1.8);
    label(c,tx(k1),x,cy+rad+24,col,15); label(c,tx(k2),x,cy+rad+50,THEME.muted,13); });
  // electrons hop along an arc from the giver to the taker
  const ne=Math.min(R.eA,4);
  for(let i=0;i<ne*2;i++){ const u=((t*0.45)+i/(ne*2))%1, x=ax+rad+(bx-ax-2*rad)*u, y=cy-70*Math.sin(Math.PI*u);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.fillStyle='#1a1a1a'; c.font='800 11px '+CF; c.textAlign='center'; c.fillText('e⁻',x,y+4); }
  label(c,R.eA+' e⁻ →',(ax+bx)/2,cy-92,THEME.gold,15);
  // oxidation numbers moving: up for the oxidised element, down for the reduced one
  const lx=50, lw=540, ly=470, X=v=>lx+lw*(v+2)/5;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(lx,ly); c.lineTo(lx+lw,ly); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center';
  for(let v=-2;v<=3;v++){ c.fillRect(X(v)-1,ly-6,2,12); c.fillText(sg(v),X(v),ly+24); }
  c.textAlign='left'; c.fillText(tx('c.on'),lx,ly-44,lw);
  R.on.forEach(([el,a,b],i)=>{ const v=a+(b-a)*e, col=i?THEME.vel:THEME.force, y=ly-14-i*14;
    c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(X(a),y); c.lineTo(X(v),y); c.stroke();
    c.fillStyle=col; c.beginPath(); c.arc(X(v),y,7,0,7); c.fill(); label(c,el+' '+sg(a)+'→'+sg(b),clamp(X(v),40,600),y-(i?-26:22),col,12); });
  // numbers and an everyday picture (right)
  readout(c,[R.A+': '+fmt(p.m)+' g = '+fmt(r.n)+' '+tx('u.mol'),'e⁻: '+fmt(r.e)+' '+tx('u.mol'),R.P+': '+fmt(r.pm)+' g'],650,14);
  const vx=650, vy=150, vw=290, vh=370; c.fillStyle=THEME.panel; rr(c,vx,vy,vw,vh,14); c.fill();
  if(ex.id==='rust'){ c.fillStyle='#78909c'; for(let i=0;i<5;i++) c.fillRect(vx+40+i*48,vy+60,14,230); c.fillRect(vx+30,vy+60,240,12); c.fillRect(vx+30,vy+280,240,12);
    c.fillStyle='#b5541c'; for(let i=0;i<Math.round(30*e);i++){ c.beginPath(); c.arc(vx+44+((i*37)%220),vy+80+((i*53)%200),4+(i%3),0,7); c.fill(); }
    for(let i=0;i<8;i++){ const y=vy+40+((t*90+i*47)%260); c.strokeStyle='rgba(110,180,255,0.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(vx+30+i*32,y); c.lineTo(vx+27+i*32,y+10); c.stroke(); } }
  else if(ex.id==='mg'){ c.strokeStyle='#cfd8dc'; c.lineWidth=6; c.beginPath(); c.moveTo(vx+40,vy+250); c.lineTo(vx+150,vy+170); c.stroke();
    const g=0.7+0.3*Math.sin(t*13); c.fillStyle=`rgba(255,255,255,${g})`; c.beginPath(); c.arc(vx+150,vy+170,22+6*g,0,7); c.fill();
    c.fillStyle='rgba(240,240,240,0.7)'; for(let i=0;i<6;i++){ const u=(t*0.5+i/6)%1; c.beginPath(); c.arc(vx+150+10*Math.sin(i+t),vy+150-u*90,5+6*u,0,7); c.fill(); }
    c.font='40px '+CF; c.textAlign='center'; c.fillText('🥽',vx+230,vy+110); label(c,tx('c.demo'),vx+vw/2,vy+310,THEME.gold,14); }
  else if(ex.id==='photo'){ const sun=0.5+0.5*Math.sin(t*0.9), dark=t>=999?0.75:0.15+0.6*sun;
    c.fillStyle='#ffd54f'; c.beginPath(); c.arc(vx+60,vy+70,26+4*sun,0,7); c.fill();
    for(const s of [-1,1]){ c.fillStyle=`rgba(40,40,40,${dark})`; c.beginPath(); c.ellipse(vx+145+s*55,vy+200,46,32,0,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.ellipse(vx+145+s*55,vy+200,46,32,0,0,7); c.stroke(); }
    c.beginPath(); c.moveTo(vx+136,vy+196); c.lineTo(vx+154,vy+196); c.stroke(); c.fillStyle='#e0e0e0'; for(let i=0;i<Math.round(12*dark);i++){ c.fillRect(vx+100+((i*29)%90),vy+185+((i*17)%30),3,3); }
    label(c,'Ag⁺ + e⁻ → Ag',vx+vw/2,vy+290,THEME.vel,14); }
  else { // zinc–copper cell lighting a bulb
    c.fillStyle='rgba(150,200,255,0.35)'; c.fillRect(vx+30,vy+200,90,120); c.fillStyle='rgba(40,120,230,0.5)'; c.fillRect(vx+170,vy+200,90,120);
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(vx+30,vy+200,90,120); c.strokeRect(vx+170,vy+200,90,120);
    c.fillStyle='#90a4ae'; c.fillRect(vx+66,vy+170,16,130); c.fillStyle='#d9844a'; c.fillRect(vx+208,vy+170,16,130);
    c.strokeStyle='#fdd835'; c.lineWidth=3; c.beginPath(); c.moveTo(vx+74,vy+170); c.lineTo(vx+74,vy+90); c.lineTo(vx+216,vy+90); c.lineTo(vx+216,vy+170); c.stroke();
    const glow=0.6+0.4*Math.sin(t*5); c.fillStyle=`rgba(255,235,59,${glow})`; c.beginPath(); c.arc(vx+145,vy+70,20,0,7); c.fill();
    const u=(t*0.5)%1, px=u<0.5?vx+74+(142)*u*2:vx+216, py=u<0.5?vy+90:vy+90+80*(u-0.5)*2; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,6,0,7); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=8; c.beginPath(); c.moveTo(vx+100,vy+215); c.quadraticCurveTo(vx+145,vy+160,vx+190,vy+215); c.stroke();
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText('Zn',vx+74,vy+345); c.fillText('Cu',vx+216,vy+345); }
},
problems(p,r){ const R=r.R;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),A:R.A,eq:R.eq,P:R.P}),steps:[`n = ${fmt(p.m)} ÷ ${R.M} = ${fmt(r.n)} ${tx('u.mol')}`,tx('s1b',{eA:R.eA,e:fmt(r.e)}),`m(${R.P}) = ${fmt(r.n)} × ${R.pr} × ${R.MP} = ${fmt(r.pm)} g`],ans:tx('a1',{e:fmt(r.e),pm:fmt(r.pm),P:R.P})};
  const b=pick(BANK);
  const q2={q:tx('q2',{eq:b[0]}),steps:[tx('s2a',{x:b[1],a:sg(b[2]),b:sg(b[3])}),tx('s2b',{x:b[4],a:sg(b[5]),b:sg(b[6])})],ans:tx('a2',{ox:b[1],red:b[4]})};
  const [X,ion,z,M3]=pick([['Na','Na⁺',1,23],['Mg','Mg²⁺',2,24],['Al','Al³⁺',3,27],['Fe','Fe²⁺',2,56],['Fe','Fe³⁺',3,56],['Zn','Zn²⁺',2,65],['Cu','Cu²⁺',2,64]]), k3=pick([0.1,0.2,0.5,1,2]);
  const q3={q:tx('q3',{m:fmt(k3*M3),X,ion}),steps:[`n = ${fmt(k3*M3)} ÷ ${M3} = ${fmt(k3)} ${tx('u.mol')}`,`${X} → ${ion} + ${z}e⁻: ${fmt(k3)} × ${z} = ${fmt(k3*z)}`],ans:fmt(k3*z)+' '+tx('u.mol')+' e⁻'};
  const g4=pick([1.3,6.5,13,32.5,65]);
  const q4={q:tx('q4',{g:g4}),steps:[tx('s4a'),`n(Zn) = ${g4} ÷ 65 = ${fmt(g4/65)} ${tx('u.mol')}`,`m(Cu) = ${fmt(g4/65)} × 63.5 = ${fmt(g4/65*63.5)} g`],ans:fmt(g4/65*63.5)+' g Cu'};
  const [e5,k5]=pick(TBANK);
  const q5={q:tx('q5',{eq:e5}),steps:[tx('s5'),tx('w.'+k5)],ans:tx('ty.'+k5)};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  [['rag','2Ag'+WJ+'Br'],['rcu','Cu'+WJ+'O + H₂'],['rzn','Zn + Cu²⁺'],['rmg','2Mg + O₂'],['rfe','4Fe + 3O₂']].forEach(([g,v])=>{
    (KW[g]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&(!best||i<best[1])) best=[v,i]; }); });
  if(best) setP('rx',best[0]);
  nums.forEach(n=>{ const a=after(x,n);
    if(n.kind==='mass') setP('m',n.v*n.f*1000);
    else if(!n.kind&&starts(a,KW.gram)){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","redox: when iron rusts, 5.6 g of iron is oxidised","rust",{"rx":"4Fe + 3O₂","m":5.6}],
  ["en","burning magnesium ribbon in the lab: 2.4 g, oxidation and reduction","mg",{"rx":"2Mg + O₂","m":2.4}],
  ["en","photochromic sunglasses darken: silver bromide is reduced, 1.88 g","photo",{"rx":"2Ag⁠Br","m":1.88}],
  ["en","Daniell cell: 6.5 g of zinc is oxidised, OIL RIG","cell",{"rx":"Zn + Cu²⁺","m":6.5}],
  ["en","oxidation and reduction (redox): copper oxide heated in hydrogen, 7.95 g","cell",{"rx":"Cu⁠O + H₂","m":7.95}],
  ["es","pila Daniell: 6.5 g de zinc se oxidan, reacción redox","cell",{"rx":"Zn + Cu²⁺","m":6.5}],
  ["hi","मैग्नीशियम का फीता जलाना: ऑक्सीकरण और अपचयन, 2.4 ग्राम","mg",{"rx":"2Mg + O₂","m":2.4}],
  ["te","ఫోటోక్రోమిక్ కళ్లద్దాలు: సిల్వర్ బ్రోమైడ్ క్షయకరణం","photo",{"rx":"2Ag⁠Br"}],
  ["ta","டேனியல் மின்கலத்தில் துத்தநாகம் ஆக்ஸிஜனேற்றம் அடைகிறது","cell",{"rx":"Zn + Cu²⁺"}],
  ["kn","ಕಬ್ಬಿಣಕ್ಕೆ ತುಕ್ಕು ಹಿಡಿಯುವಿಕೆ: ಉತ್ಕರ್ಷಣ ಮತ್ತು ಅಪಕರ್ಷಣ","rust",{"rx":"4Fe + 3O₂"}]
],
i18n:{
 en:{
   "sw.ex_rust":"An iron gate rusts in damp air.","sw.ex_mg":"A teacher burns magnesium ribbon (dazzling flame: never stare at it).","sw.ex_photo":"Photochromic glasses go dark in sunlight.","sw.ex_cell":"A zinc–copper cell lights a bulb.","sw.w_mg":"magnesium + oxygen → magnesium oxide","sw.w_fe":"iron + oxygen → iron oxide (rust)","sw.w_zn":"zinc + copper ions → zinc ions + copper","sw.w_ag":"silver bromide → silver + bromine","sw.w_cu":"copper oxide + hydrogen → copper + water","sw.board":"The reaction on the board: {w} ({eq}), starting with {m} g of {A}.","sw.idea":"In a <b>redox</b> reaction, electrons (tiny negative particles) jump from one substance to another. Losing electrons is <b>oxidation</b>; gaining them is <b>reduction</b>. Memory trick: OIL RIG, Oxidation Is Loss, Reduction Is Gain.","sw.who":"Here <b>{ox}</b> gives electrons away, so it is oxidised. <b>{red}</b> takes them, so it is reduced. One cannot happen without the other.","sw.amtMm":"{x} millimoles","sw.amtMol":"{x} mol","sw.count1":"Count: {m} g ÷ {M} g per mole = {n} of {A} (a mole is a big, fixed pack of particles). Each one moves {eA} electron, so <b>{e} of electrons</b> move, and {pm} g of {P} forms.","sw.countN":"Count: {m} g ÷ {M} g per mole = {n} of {A} (a mole is a big, fixed pack of particles). Each one moves {eA} electrons, so <b>{e} of electrons</b> move, and {pm} g of {P} forms.","sw.tryMg":"Teacher demo only. Try it: pick another reaction and see who loses and who gains electrons.","sw.try":"Try it: pick another reaction and watch the oxidation numbers: the one that goes up is oxidised, the one that goes down is reduced.",
  "name":"Oxidation & Reduction (Redox)",
  "fsub":"OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain; one substance cannot be oxidised unless another is reduced",
  "idea":"In a redox reaction electrons move from one substance to another. The substance that loses electrons is oxidised and its oxidation number goes up; the substance that gains them is reduced and its oxidation number goes down. The electron giver is the reducing agent, and the electron taker is the oxidising agent. The older idea still works too: gaining oxygen is oxidation, losing oxygen is reduction. Rusting, burning, extracting metals, photography and every battery are redox reactions.",
  "p.rx":"reaction","p.m":"mass of the first reactant",
  "ex.rust":"🔩 Rusting of iron","ex.mg":"✨ Burning magnesium (teacher demo)","ex.photo":"🕶️ Photochromic glasses and film","ex.cell":"🔋 A zinc–copper cell lights a bulb",
  "v.eq":"reaction","v.ox":"oxidised (loses e⁻)","v.red":"reduced (gains e⁻)","v.ra":"reducing agent","v.oa":"oxidising agent","v.e":"electrons moved","v.p":"{P} formed",
  "u.mol":"mol",
  "t1":"{ox} loses electrons, so it is oxidised: {oh}. {red} gains them, so it is reduced: {rh}.",
  "t2":"{m} g of {A} = {n} mol; it moves {e} mol of electrons and gives {pm} g of {P}.",
  "t3":"Ask: in {eq}, which substance is the oxidising agent? ({oa}: it takes the electrons and is itself reduced. Remember OIL RIG: Oxidation Is Loss, Reduction Is Gain.)",
  "t4.rust":"Rusting is a slow redox reaction: iron gives electrons to oxygen dissolved in water, so iron is oxidised and oxygen is reduced. Paint stops it by keeping the oxygen and water away.",
  "t4.mg":"Teacher demo only: the ribbon is held with tongs over a heat-proof mat, and nobody looks straight at the dazzling white flame. Magnesium is oxidised to magnesium oxide, a white powder; oxygen is reduced.",
  "t4.photo":"Photochromic glasses and old photographic film contain silver salts. Light gives the energy to move an electron from bromide to silver, making tiny grains of silver metal that darken the glass.",
  "t4.cell":"In a zinc–copper (Daniell) cell, zinc is oxidised at one metal and copper ions are reduced at the other. The electrons travel through the wire and light the bulb: every battery is a redox reaction split into two halves.",
  "c.ox":"oxidation","c.red":"reduction","c.loses":"loses e⁻: oxidised","c.gains":"gains e⁻: reduced","c.ra":"reducing agent","c.oa":"oxidising agent","c.on":"oxidation number","c.demo":"teacher demo only",
  "q1":"On the board: {m} g of {A} reacts: {eq}. How many moles of electrons move, and what mass of {P} forms?",
  "s1b":"each unit moves {eA} e⁻: {e} mol of electrons",
  "a1":"{e} mol e⁻ · {pm} g {P}",
  "q2":"In {eq}, which element is oxidised and which is reduced?",
  "s2a":"{x}: oxidation number {a} → {b}, goes up: loses electrons, oxidised",
  "s2b":"{x}: oxidation number {a} → {b}, goes down: gains electrons, reduced",
  "a2":"oxidised: {ox} · reduced: {red}",
  "q3":"{m} g of {X} is oxidised to {ion}. How many moles of electrons are lost?",
  "q4":"In a zinc–copper cell, {g} g of zinc dissolves. What mass of copper is deposited? (Zn = 65, Cu = 63.5)",
  "s4a":"Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu: one Cu for every Zn",
  "t5":"Type of redox reaction: {eq} is a {ty} reaction. {why}",
  "ty.comb":"combination",
  "ty.dec":"decomposition",
  "ty.disp":"displacement",
  "ty.dpr":"disproportionation",
  "w.comb":"Two substances join into one product; at least one of them is an element.",
  "w.dec":"One compound breaks into two or more substances, at least one of them an element.",
  "w.disp":"A more reactive element pushes another element out of its compound.",
  "w.dpr":"One element in one oxidation state is oxidised and reduced at the same time.",
  "t6":"The four types of redox reaction: combination (C + O₂ → CO₂), decomposition (2H₂O → 2H₂ + O₂, by electrolysis), displacement (Zn + Cu²⁺ → Zn²⁺ + Cu) and disproportionation (2H₂O₂ → 2H₂O + O₂: oxygen goes from −1 to −2 and to 0).",
  "q5":"Classify this redox reaction as combination, decomposition, displacement or disproportionation: {eq}",
  "s5":"Compare the reactants and products, and follow the oxidation numbers"
 },
 es:{
   "sw.ex_rust":"Una verja de hierro se oxida en el aire húmedo.","sw.ex_mg":"Un profesor quema cinta de magnesio (llama deslumbrante: nunca la mires fijamente).","sw.ex_photo":"Las gafas fotocromáticas se oscurecen con la luz del sol.","sw.ex_cell":"Una pila de zinc y cobre enciende una bombilla.","sw.w_mg":"magnesio + oxígeno → óxido de magnesio","sw.w_fe":"hierro + oxígeno → óxido de hierro (herrumbre)","sw.w_zn":"zinc + iones de cobre → iones de zinc + cobre","sw.w_ag":"bromuro de plata → plata + bromo","sw.w_cu":"óxido de cobre + hidrógeno → cobre + agua","sw.board":"La reacción de la pizarra: {w} ({eq}), empezando con {m} g de {A}.","sw.idea":"En una reacción <b>redox</b>, los electrones (partículas negativas diminutas) saltan de una sustancia a otra. Perder electrones es <b>oxidación</b>; ganarlos es <b>reducción</b>. Truco para recordarlo: el que se oxida pierde, el que se reduce gana.","sw.who":"Aquí <b>{ox}</b> cede electrones, así que se oxida. <b>{red}</b> los toma, así que se reduce. Uno no puede ocurrir sin el otro.","sw.amtMm":"{x} milimoles","sw.amtMol":"{x} mol","sw.count1":"Cuenta: {m} g ÷ {M} g por mol = {n} de {A} (un mol es un paquete grande y fijo de partículas). Cada uno mueve {eA} electrón, así que se mueven <b>{e} de electrones</b>, y se forman {pm} g de {P}.","sw.countN":"Cuenta: {m} g ÷ {M} g por mol = {n} de {A} (un mol es un paquete grande y fijo de partículas). Cada uno mueve {eA} electrones, así que se mueven <b>{e} de electrones</b>, y se forman {pm} g de {P}.","sw.tryMg":"Solo demostración del profesor. Pruébalo: elige otra reacción y mira quién pierde y quién gana electrones.","sw.try":"Pruébalo: elige otra reacción y mira los números de oxidación: el que sube se oxida, el que baja se reduce.",
  "name":"Oxidación y reducción (redox)",
  "fsub":"OIL RIG: la oxidación es pérdida de electrones y la reducción es ganancia; una sustancia no se oxida si otra no se reduce",
  "idea":"En una reacción redox los electrones pasan de una sustancia a otra. La que pierde electrones se oxida y su número de oxidación sube; la que los gana se reduce y su número de oxidación baja. La que cede electrones es el agente reductor y la que los toma es el agente oxidante. La idea antigua también sirve: ganar oxígeno es oxidación y perder oxígeno es reducción. La herrumbre, la combustión, la extracción de metales, la fotografía y todas las pilas son reacciones redox.",
  "p.rx":"reacción","p.m":"masa del primer reactivo",
  "ex.rust":"🔩 Oxidación del hierro (herrumbre)","ex.mg":"✨ Magnesio ardiendo (demostración del docente)","ex.photo":"🕶️ Gafas fotocromáticas y película","ex.cell":"🔋 Una pila de zinc y cobre enciende un foco",
  "v.eq":"reacción","v.ox":"se oxida (pierde e⁻)","v.red":"se reduce (gana e⁻)","v.ra":"agente reductor","v.oa":"agente oxidante","v.e":"electrones transferidos","v.p":"{P} formado",
  "u.mol":"moles",
  "t1":"{ox} pierde electrones, así que se oxida: {oh}. {red} los gana, así que se reduce: {rh}.",
  "t2":"{m} g de {A} = {n} mol; transfiere {e} mol de electrones y da {pm} g de {P}.",
  "t3":"Pregunta: en {eq}, ¿cuál es el agente oxidante? ({oa}: toma los electrones y él mismo se reduce. Regla: la oxidación es pérdida y la reducción es ganancia de electrones.)",
  "t4.rust":"La herrumbre es una reacción redox lenta: el hierro cede electrones al oxígeno disuelto en el agua, así que el hierro se oxida y el oxígeno se reduce. La pintura la frena porque aleja el oxígeno y el agua.",
  "t4.mg":"Solo como demostración del docente: la cinta se sujeta con pinzas sobre una placa resistente al calor y nadie mira directamente la llama blanca deslumbrante. El magnesio se oxida a óxido de magnesio, un polvo blanco; el oxígeno se reduce.",
  "t4.photo":"Las gafas fotocromáticas y la película fotográfica antigua tienen sales de plata. La luz da la energía para pasar un electrón del bromuro a la plata y se forman granitos de plata metálica que oscurecen el vidrio.",
  "t4.cell":"En una pila de zinc y cobre (Daniell), el zinc se oxida en un metal y los iones de cobre se reducen en el otro. Los electrones viajan por el cable y encienden el foco: toda pila es una reacción redox partida en dos mitades.",
  "c.ox":"oxidación","c.red":"reducción","c.loses":"pierde e⁻: se oxida","c.gains":"gana e⁻: se reduce","c.ra":"agente reductor","c.oa":"agente oxidante","c.on":"número de oxidación","c.demo":"solo demostración del docente",
  "q1":"En la pizarra: reaccionan {m} g de {A}: {eq}. ¿Cuántos moles de electrones se transfieren y qué masa de {P} se forma?",
  "s1b":"cada unidad transfiere {eA} e⁻: {e} moles de electrones",
  "a1":"{e} moles de e⁻ · {pm} g de {P}",
  "q2":"En {eq}, ¿qué elemento se oxida y cuál se reduce?",
  "s2a":"{x}: número de oxidación {a} → {b}, sube: pierde electrones, se oxida",
  "s2b":"{x}: número de oxidación {a} → {b}, baja: gana electrones, se reduce",
  "a2":"se oxida: {ox} · se reduce: {red}",
  "q3":"{m} g de {X} se oxidan a {ion}. ¿Cuántos moles de electrones se pierden?",
  "q4":"En una pila de zinc y cobre se disuelven {g} g de zinc. ¿Qué masa de cobre se deposita? (Zn = 65, Cu = 63.5)",
  "s4a":"Zn → Zn²⁺ + 2e⁻ y Cu²⁺ + 2e⁻ → Cu: un Cu por cada Zn",
  "t5":"Tipo de reacción redox: {eq} es una reacción de {ty}. {why}",
  "ty.comb":"combinación",
  "ty.dec":"descomposición",
  "ty.disp":"desplazamiento",
  "ty.dpr":"dismutación",
  "w.comb":"Dos sustancias se unen en un solo producto; al menos una es un elemento.",
  "w.dec":"Un compuesto se rompe en dos o más sustancias, al menos una de ellas un elemento.",
  "w.disp":"Un elemento más reactivo saca a otro elemento de su compuesto.",
  "w.dpr":"Un mismo elemento en un estado de oxidación se oxida y se reduce a la vez.",
  "t6":"Los cuatro tipos de reacción redox: combinación (C + O₂ → CO₂), descomposición (2H₂O → 2H₂ + O₂, por electrólisis), desplazamiento (Zn + Cu²⁺ → Zn²⁺ + Cu) y dismutación (2H₂O₂ → 2H₂O + O₂: el oxígeno pasa de −1 a −2 y a 0).",
  "q5":"Clasifica esta reacción redox como combinación, descomposición, desplazamiento o dismutación: {eq}",
  "s5":"Compara reactivos y productos, y sigue los números de oxidación"
 },
 hi:{
   "sw.ex_rust":"लोहे का फाटक नम हवा में जंग खाता है।","sw.ex_mg":"एक शिक्षक मैग्नीशियम का फीता जलाते हैं (चौंधियाने वाली लौ: उसे कभी घूरकर मत देखो)।","sw.ex_photo":"फोटोक्रोमिक चश्मे धूप में गहरे हो जाते हैं।","sw.ex_cell":"जस्ता–ताँबा सेल एक बल्ब जलाता है।","sw.w_mg":"मैग्नीशियम + ऑक्सीजन → मैग्नीशियम ऑक्साइड","sw.w_fe":"लोहा + ऑक्सीजन → आयरन ऑक्साइड (जंग)","sw.w_zn":"जस्ता + ताँबे के आयन → जस्ते के आयन + ताँबा","sw.w_ag":"सिल्वर ब्रोमाइड → चाँदी + ब्रोमीन","sw.w_cu":"कॉपर ऑक्साइड + हाइड्रोजन → ताँबा + पानी","sw.board":"बोर्ड पर अभिक्रिया: {w} ({eq}), {m} g {A} से शुरू।","sw.idea":"<b>रेडॉक्स</b> अभिक्रिया में इलेक्ट्रॉन (छोटे ऋणात्मक कण) एक पदार्थ से दूसरे पर कूदते हैं। इलेक्ट्रॉन खोना <b>ऑक्सीकरण</b> है; पाना <b>अपचयन</b> है। याद रखने की तरकीब: ऑक्सीकरण = खोना, अपचयन = पाना।","sw.who":"यहाँ <b>{ox}</b> इलेक्ट्रॉन देता है, इसलिए उसका ऑक्सीकरण होता है। <b>{red}</b> उन्हें लेता है, इसलिए उसका अपचयन होता है। एक दूसरे के बिना नहीं हो सकता।","sw.amtMm":"{x} मिलीमोल","sw.amtMol":"{x} मोल","sw.count1":"गिनो: {m} g ÷ {M} g प्रति मोल = {A} के {n} (मोल कणों का एक बड़ा, तय पैकेट है)। हर एक {eA} इलेक्ट्रॉन भेजता है, इसलिए <b>{e} इलेक्ट्रॉन</b> चलते हैं, और {pm} g {P} बनता है।","sw.countN":"गिनो: {m} g ÷ {M} g प्रति मोल = {A} के {n} (मोल कणों का एक बड़ा, तय पैकेट है)। हर एक {eA} इलेक्ट्रॉन भेजता है, इसलिए <b>{e} इलेक्ट्रॉन</b> चलते हैं, और {pm} g {P} बनता है।","sw.tryMg":"केवल शिक्षक का प्रदर्शन। करके देखो: दूसरी अभिक्रिया चुनो और देखो कौन इलेक्ट्रॉन खोता है और कौन पाता है।","sw.try":"करके देखो: दूसरी अभिक्रिया चुनो और ऑक्सीकरण संख्याएँ देखो: जो बढ़ती है उसका ऑक्सीकरण होता है, जो घटती है उसका अपचयन।",
  "name":"ऑक्सीकरण और अपचयन (रेडॉक्स)",
  "fsub":"ऑक्सीकरण = इलेक्ट्रॉन की हानि, अपचयन = इलेक्ट्रॉन की प्राप्ति; एक पदार्थ तभी ऑक्सीकृत होता है जब दूसरा अपचयित हो",
  "idea":"रेडॉक्स अभिक्रिया में इलेक्ट्रॉन एक पदार्थ से दूसरे में जाते हैं। जो पदार्थ इलेक्ट्रॉन खोता है वह ऑक्सीकृत होता है और उसकी ऑक्सीकरण संख्या बढ़ती है; जो इलेक्ट्रॉन पाता है वह अपचयित होता है और उसकी ऑक्सीकरण संख्या घटती है। इलेक्ट्रॉन देने वाला अपचायक है और लेने वाला ऑक्सीकारक। पुरानी परिभाषा भी काम करती है: ऑक्सीजन पाना ऑक्सीकरण है, ऑक्सीजन खोना अपचयन। जंग लगना, जलना, धातु निष्कर्षण, फ़ोटोग्राफ़ी और हर बैटरी रेडॉक्स अभिक्रियाएँ हैं।",
  "p.rx":"अभिक्रिया","p.m":"पहले अभिकारक का द्रव्यमान",
  "ex.rust":"🔩 लोहे पर जंग लगना","ex.mg":"✨ मैग्नीशियम का जलना (शिक्षक प्रदर्शन)","ex.photo":"🕶️ फोटोक्रोमिक चश्मा और फ़िल्म","ex.cell":"🔋 ज़िंक–ताँबा सेल से बल्ब जलना",
  "v.eq":"अभिक्रिया","v.ox":"ऑक्सीकृत (e⁻ खोता है)","v.red":"अपचयित (e⁻ पाता है)","v.ra":"अपचायक","v.oa":"ऑक्सीकारक","v.e":"स्थानांतरित इलेक्ट्रॉन","v.p":"बना {P}",
  "u.mol":"मोल",
  "t1":"{ox} इलेक्ट्रॉन खोता है, इसलिए ऑक्सीकृत होता है: {oh}। {red} उन्हें पाता है, इसलिए अपचयित होता है: {rh}।",
  "t2":"{m} g {A} = {n} मोल; यह {e} मोल इलेक्ट्रॉन स्थानांतरित करता है और {pm} g {P} देता है।",
  "t3":"पूछिए: {eq} में ऑक्सीकारक कौन है? ({oa}: यह इलेक्ट्रॉन लेता है और स्वयं अपचयित होता है। याद रखें: ऑक्सीकरण = हानि, अपचयन = प्राप्ति।)",
  "t4.rust":"जंग लगना धीमी रेडॉक्स अभिक्रिया है: लोहा जल में घुली ऑक्सीजन को इलेक्ट्रॉन देता है, इसलिए लोहा ऑक्सीकृत और ऑक्सीजन अपचयित होती है। पेंट ऑक्सीजन और जल को दूर रखकर इसे रोकता है।",
  "t4.mg":"केवल शिक्षक प्रदर्शन: फीते को चिमटे से ऊष्मा-रोधी चटाई के ऊपर पकड़ा जाता है और कोई भी चकाचौंध करने वाली सफ़ेद लौ को सीधे नहीं देखता। मैग्नीशियम ऑक्सीकृत होकर सफ़ेद चूर्ण मैग्नीशियम ऑक्साइड बनाता है; ऑक्सीजन अपचयित होती है।",
  "t4.photo":"फोटोक्रोमिक चश्मे और पुरानी फ़ोटोग्राफ़िक फ़िल्म में चाँदी के लवण होते हैं। प्रकाश ब्रोमाइड से चाँदी तक इलेक्ट्रॉन पहुँचाने की ऊर्जा देता है, जिससे चाँदी के बारीक कण बनते हैं और काँच गहरा हो जाता है।",
  "t4.cell":"ज़िंक–ताँबा (डेनियल) सेल में एक धातु पर ज़िंक ऑक्सीकृत और दूसरी पर ताँबे के आयन अपचयित होते हैं। इलेक्ट्रॉन तार से होकर बल्ब जलाते हैं: हर बैटरी दो भागों में बँटी रेडॉक्स अभिक्रिया है।",
  "c.ox":"ऑक्सीकरण","c.red":"अपचयन","c.loses":"e⁻ खोता: ऑक्सीकृत","c.gains":"e⁻ पाता: अपचयित","c.ra":"अपचायक","c.oa":"ऑक्सीकारक","c.on":"ऑक्सीकरण संख्या","c.demo":"केवल शिक्षक प्रदर्शन",
  "q1":"बोर्ड पर: {m} g {A} अभिक्रिया करता है: {eq}। कितने मोल इलेक्ट्रॉन स्थानांतरित होते हैं और कितना {P} बनता है?",
  "s1b":"हर इकाई {eA} e⁻ देती है: {e} मोल इलेक्ट्रॉन",
  "a1":"{e} मोल e⁻ · {pm} g {P}",
  "q2":"{eq} में कौन-सा तत्व ऑक्सीकृत और कौन-सा अपचयित होता है?",
  "s2a":"{x}: ऑक्सीकरण संख्या {a} → {b}, बढ़ी: इलेक्ट्रॉन खोए, ऑक्सीकृत",
  "s2b":"{x}: ऑक्सीकरण संख्या {a} → {b}, घटी: इलेक्ट्रॉन पाए, अपचयित",
  "a2":"ऑक्सीकृत: {ox} · अपचयित: {red}",
  "q3":"{m} g {X} ऑक्सीकृत होकर {ion} बनता है। कितने मोल इलेक्ट्रॉन खोए जाते हैं?",
  "q4":"ज़िंक–ताँबा सेल में {g} g ज़िंक घुलता है। कितना ताँबा जमा होगा? (Zn = 65, Cu = 63.5)",
  "s4a":"Zn → Zn²⁺ + 2e⁻ और Cu²⁺ + 2e⁻ → Cu: हर Zn के लिए एक Cu",
  "t5":"रेडॉक्स अभिक्रिया का प्रकार: {eq} एक {ty} अभिक्रिया है। {why}",
  "ty.comb":"संयोजन",
  "ty.dec":"वियोजन",
  "ty.disp":"विस्थापन",
  "ty.dpr":"असमानुपातन",
  "w.comb":"दो पदार्थ मिलकर एक उत्पाद बनाते हैं; इनमें कम से कम एक तत्व है।",
  "w.dec":"एक यौगिक टूटकर दो या अधिक पदार्थ देता है, जिनमें कम से कम एक तत्व है।",
  "w.disp":"अधिक क्रियाशील तत्व दूसरे तत्व को उसके यौगिक से बाहर कर देता है।",
  "w.dpr":"एक ही ऑक्सीकरण अवस्था वाला एक तत्व एक साथ ऑक्सीकृत और अपचयित होता है।",
  "t6":"रेडॉक्स अभिक्रिया के चार प्रकार: संयोजन (C + O₂ → CO₂), वियोजन (2H₂O → 2H₂ + O₂, विद्युत-अपघटन से), विस्थापन (Zn + Cu²⁺ → Zn²⁺ + Cu) और असमानुपातन (2H₂O₂ → 2H₂O + O₂: ऑक्सीजन −1 से −2 और 0 में जाती है)।",
  "q5":"इस रेडॉक्स अभिक्रिया को संयोजन, वियोजन, विस्थापन या असमानुपातन में वर्गीकृत कीजिए: {eq}",
  "s5":"अभिकारकों और उत्पादों की तुलना कीजिए, और ऑक्सीकरण संख्याएँ देखिए"
 },
 te:{
   "sw.ex_rust":"ఇనుప గేటు తేమ గాలిలో తుప్పు పడుతుంది.","sw.ex_mg":"ఒక ఉపాధ్యాయుడు మెగ్నీషియం రిబ్బన్‌ను మండిస్తారు (కళ్లు మిరుమిట్లు గొలిపే మంట: దాన్ని ఎప్పుడూ తదేకంగా చూడకు).","sw.ex_photo":"ఫోటోక్రోమిక్ కళ్లద్దాలు ఎండలో నల్లబడతాయి.","sw.ex_cell":"జింక్–రాగి ఘటం ఒక బల్బును వెలిగిస్తుంది.","sw.w_mg":"మెగ్నీషియం + ఆక్సిజన్ → మెగ్నీషియం ఆక్సైడ్","sw.w_fe":"ఇనుము + ఆక్సిజన్ → ఐరన్ ఆక్సైడ్ (తుప్పు)","sw.w_zn":"జింక్ + రాగి అయాన్‌లు → జింక్ అయాన్‌లు + రాగి","sw.w_ag":"సిల్వర్ బ్రోమైడ్ → వెండి + బ్రోమిన్","sw.w_cu":"కాపర్ ఆక్సైడ్ + హైడ్రోజన్ → రాగి + నీరు","sw.board":"బోర్డుపై చర్య: {w} ({eq}), {m} g {A} తో మొదలు.","sw.idea":"<b>రెడాక్స్</b> చర్యలో ఎలక్ట్రాన్‌లు (చిన్న రుణ కణాలు) ఒక పదార్థం నుంచి మరొకదానికి దూకుతాయి. ఎలక్ట్రాన్‌లను కోల్పోవడం <b>ఆక్సీకరణం</b>; పొందడం <b>క్షయకరణం</b>. గుర్తుంచుకునే చిట్కా: ఆక్సీకరణం = కోల్పోవడం, క్షయకరణం = పొందడం.","sw.who":"ఇక్కడ <b>{ox}</b> ఎలక్ట్రాన్‌లను ఇస్తుంది, కాబట్టి అది ఆక్సీకరణం చెందుతుంది. <b>{red}</b> వాటిని తీసుకుంటుంది, కాబట్టి అది క్షయకరణం చెందుతుంది. ఒకటి మరొకటి లేకుండా జరగదు.","sw.amtMm":"{x} మిల్లీమోల్‌లు","sw.amtMol":"{x} మోల్","sw.count1":"లెక్కించు: {m} g ÷ మోల్‌కు {M} g = {n} {A} (మోల్ అంటే కణాల పెద్ద, స్థిర పొట్లం). ప్రతిదీ {eA} ఎలక్ట్రాన్‌ను కదిలిస్తుంది, కాబట్టి <b>{e} ఎలక్ట్రాన్‌లు</b> కదులుతాయి, {pm} g {P} ఏర్పడుతుంది.","sw.countN":"లెక్కించు: {m} g ÷ మోల్‌కు {M} g = {n} {A} (మోల్ అంటే కణాల పెద్ద, స్థిర పొట్లం). ప్రతిదీ {eA} ఎలక్ట్రాన్‌లను కదిలిస్తుంది, కాబట్టి <b>{e} ఎలక్ట్రాన్‌లు</b> కదులుతాయి, {pm} g {P} ఏర్పడుతుంది.","sw.tryMg":"ఉపాధ్యాయుడి ప్రదర్శన మాత్రమే. ప్రయత్నించు: వేరే చర్యను ఎంచుకుని, ఎవరు ఎలక్ట్రాన్‌లు కోల్పోతారో, ఎవరు పొందుతారో చూడు.","sw.try":"ప్రయత్నించు: వేరే చర్యను ఎంచుకుని ఆక్సీకరణ సంఖ్యలను చూడు: పెరిగేది ఆక్సీకరణం చెందుతుంది, తగ్గేది క్షయకరణం చెందుతుంది.",
  "name":"ఆక్సీకరణ, క్షయకరణం (రెడాక్స్)",
  "fsub":"ఆక్సీకరణ అంటే ఎలక్ట్రాన్‌ల నష్టం, క్షయకరణం అంటే ఎలక్ట్రాన్‌ల గ్రహణం; మరొకటి క్షయకరణం చెందకుండా ఏదీ ఆక్సీకరణం చెందదు",
  "idea":"రెడాక్స్ చర్యలో ఎలక్ట్రాన్‌లు ఒక పదార్థం నుండి మరొకదానికి వెళ్తాయి. ఎలక్ట్రాన్‌లు కోల్పోయే పదార్థం ఆక్సీకరణం చెందుతుంది, దాని ఆక్సీకరణ సంఖ్య పెరుగుతుంది; ఎలక్ట్రాన్‌లు పొందే పదార్థం క్షయకరణం చెందుతుంది, దాని ఆక్సీకరణ సంఖ్య తగ్గుతుంది. ఎలక్ట్రాన్‌లు ఇచ్చేది క్షయకారి, తీసుకునేది ఆక్సీకారి. పాత నిర్వచనం కూడా పనిచేస్తుంది: ఆక్సిజన్ పొందడం ఆక్సీకరణ, ఆక్సిజన్ కోల్పోవడం క్షయకరణం. తుప్పు, దహనం, లోహ నిష్కర్షణ, ఫోటోగ్రఫీ, ప్రతి బ్యాటరీ రెడాక్స్ చర్యలే.",
  "p.rx":"చర్య","p.m":"మొదటి క్రియాజనకం ద్రవ్యరాశి",
  "ex.rust":"🔩 ఇనుము తుప్పు పట్టడం","ex.mg":"✨ మెగ్నీషియం మండడం (ఉపాధ్యాయ ప్రదర్శన)","ex.photo":"🕶️ ఫోటోక్రోమిక్ కళ్లద్దాలు, ఫిల్మ్","ex.cell":"🔋 జింక్–రాగి ఘటం బల్బు వెలిగిస్తుంది",
  "v.eq":"చర్య","v.ox":"ఆక్సీకరణం (e⁻ కోల్పోతుంది)","v.red":"క్షయకరణం (e⁻ పొందుతుంది)","v.ra":"క్షయకారి","v.oa":"ఆక్సీకారి","v.e":"బదిలీ అయిన ఎలక్ట్రాన్‌లు","v.p":"ఏర్పడిన {P}",
  "u.mol":"మోల్",
  "t1":"{ox} ఎలక్ట్రాన్‌లు కోల్పోతుంది, కాబట్టి ఆక్సీకరణం చెందుతుంది: {oh}. {red} వాటిని పొందుతుంది, కాబట్టి క్షయకరణం చెందుతుంది: {rh}.",
  "t2":"{m} g {A} = {n} మోల్; ఇది {e} మోల్ ఎలక్ట్రాన్‌లను బదిలీ చేసి {pm} g {P} ఇస్తుంది.",
  "t3":"అడగండి: {eq} లో ఆక్సీకారి ఏది? ({oa}: ఇది ఎలక్ట్రాన్‌లను తీసుకుని తానే క్షయకరణం చెందుతుంది. గుర్తుంచుకోండి: ఆక్సీకరణ = నష్టం, క్షయకరణం = గ్రహణం.)",
  "t4.rust":"తుప్పు పట్టడం నెమ్మదైన రెడాక్స్ చర్య: ఇనుము నీటిలో కరిగిన ఆక్సిజన్‌కు ఎలక్ట్రాన్‌లు ఇస్తుంది, కాబట్టి ఇనుము ఆక్సీకరణం, ఆక్సిజన్ క్షయకరణం చెందుతాయి. పెయింట్ ఆక్సిజన్‌ను, నీటిని దూరం పెట్టి దీన్ని ఆపుతుంది.",
  "t4.mg":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే: రిబ్బన్‌ను పట్టకారుతో ఉష్ణ నిరోధక పలకపై పట్టుకుంటారు, మిరుమిట్లు గొలిపే తెల్లని మంటను ఎవరూ నేరుగా చూడకూడదు. మెగ్నీషియం ఆక్సీకరణం చెంది తెల్లని పొడి మెగ్నీషియం ఆక్సైడ్ అవుతుంది; ఆక్సిజన్ క్షయకరణం చెందుతుంది.",
  "t4.photo":"ఫోటోక్రోమిక్ కళ్లద్దాలు, పాత ఫోటో ఫిల్మ్‌లో వెండి లవణాలు ఉంటాయి. కాంతి బ్రోమైడ్ నుండి వెండికి ఎలక్ట్రాన్‌ను పంపే శక్తిని ఇస్తుంది, సూక్ష్మ వెండి రేణువులు ఏర్పడి గాజు ముదురుతుంది.",
  "t4.cell":"జింక్–రాగి (డేనియల్) ఘటంలో ఒక లోహం వద్ద జింక్ ఆక్సీకరణం, మరో లోహం వద్ద రాగి అయాన్‌లు క్షయకరణం చెందుతాయి. ఎలక్ట్రాన్‌లు తీగ గుండా వెళ్లి బల్బు వెలిగిస్తాయి: ప్రతి బ్యాటరీ రెండు భాగాలుగా విడిపోయిన రెడాక్స్ చర్యే.",
  "c.ox":"ఆక్సీకరణ","c.red":"క్షయకరణం","c.loses":"e⁻ కోల్పోతుంది: ఆక్సీకరణం","c.gains":"e⁻ పొందుతుంది: క్షయకరణం","c.ra":"క్షయకారి","c.oa":"ఆక్సీకారి","c.on":"ఆక్సీకరణ సంఖ్య","c.demo":"ఉపాధ్యాయ ప్రదర్శన మాత్రమే",
  "q1":"బోర్డుపై: {m} g {A} చర్య జరుపుతుంది: {eq}. ఎన్ని మోల్ ఎలక్ట్రాన్‌లు బదిలీ అవుతాయి, ఎంత {P} ఏర్పడుతుంది?",
  "s1b":"ప్రతి యూనిట్ {eA} e⁻ బదిలీ చేస్తుంది: {e} మోల్ ఎలక్ట్రాన్‌లు",
  "a1":"{e} మోల్ e⁻ · {pm} g {P}",
  "q2":"{eq} లో ఏ మూలకం ఆక్సీకరణం, ఏది క్షయకరణం చెందుతుంది?",
  "s2a":"{x}: ఆక్సీకరణ సంఖ్య {a} → {b}, పెరిగింది: ఎలక్ట్రాన్‌లు కోల్పోయింది, ఆక్సీకరణం",
  "s2b":"{x}: ఆక్సీకరణ సంఖ్య {a} → {b}, తగ్గింది: ఎలక్ట్రాన్‌లు పొందింది, క్షయకరణం",
  "a2":"ఆక్సీకరణం: {ox} · క్షయకరణం: {red}",
  "q3":"{m} g {X} ఆక్సీకరణం చెంది {ion} అవుతుంది. ఎన్ని మోల్ ఎలక్ట్రాన్‌లు కోల్పోతుంది?",
  "q4":"జింక్–రాగి ఘటంలో {g} g జింక్ కరుగుతుంది. ఎంత రాగి నిక్షేపమవుతుంది? (Zn = 65, Cu = 63.5)",
  "s4a":"Zn → Zn²⁺ + 2e⁻, Cu²⁺ + 2e⁻ → Cu: ప్రతి Zn కు ఒక Cu",
  "t5":"రెడాక్స్ చర్య రకం: {eq} ఒక {ty} చర్య. {why}",
  "ty.comb":"సంయోగ",
  "ty.dec":"వియోగ",
  "ty.disp":"స్థానభ్రంశ",
  "ty.dpr":"అననుపాత",
  "w.comb":"రెండు పదార్థాలు కలిసి ఒకే ఉత్పన్నం ఏర్పరుస్తాయి; వాటిలో కనీసం ఒకటి మూలకం.",
  "w.dec":"ఒక సమ్మేళనం విడిపోయి రెండు లేదా ఎక్కువ పదార్థాలు ఇస్తుంది, వాటిలో కనీసం ఒకటి మూలకం.",
  "w.disp":"ఎక్కువ చర్యాశీలత గల మూలకం మరో మూలకాన్ని దాని సమ్మేళనం నుండి బయటకు నెడుతుంది.",
  "w.dpr":"ఒకే ఆక్సీకరణ స్థితిలోని ఒక మూలకం ఒకేసారి ఆక్సీకరణం, క్షయకరణం చెందుతుంది.",
  "t6":"రెడాక్స్ చర్యల నాలుగు రకాలు: సంయోగ (C + O₂ → CO₂), వియోగ (2H₂O → 2H₂ + O₂, విద్యుద్విశ్లేషణతో), స్థానభ్రంశ (Zn + Cu²⁺ → Zn²⁺ + Cu), అననుపాత (2H₂O₂ → 2H₂O + O₂: ఆక్సిజన్ −1 నుండి −2 కి, 0 కి మారుతుంది).",
  "q5":"ఈ రెడాక్స్ చర్యను సంయోగ, వియోగ, స్థానభ్రంశ లేదా అననుపాత చర్యగా వర్గీకరించండి: {eq}",
  "s5":"క్రియాజనకాలు, ఉత్పన్నాలను పోల్చండి, ఆక్సీకరణ సంఖ్యలను గమనించండి"
 },
 ta:{
   "sw.ex_rust":"இரும்புக் கதவு ஈரக் காற்றில் துருப்பிடிக்கிறது.","sw.ex_mg":"ஒரு ஆசிரியர் மெக்னீசிய நாடாவை எரிக்கிறார் (கண் கூசும் சுடர்: அதை ஒருபோதும் உற்றுப் பார்க்காதே).","sw.ex_photo":"ஒளிநிறம் மாறும் கண்ணாடிகள் வெயிலில் கருக்கின்றன.","sw.ex_cell":"துத்தநாகம்–தாமிர மின்கலம் ஒரு விளக்கை ஒளிரச் செய்கிறது.","sw.w_mg":"மெக்னீசியம் + ஆக்சிஜன் → மெக்னீசியம் ஆக்சைடு","sw.w_fe":"இரும்பு + ஆக்சிஜன் → இரும்பு ஆக்சைடு (துரு)","sw.w_zn":"துத்தநாகம் + தாமிர அயனிகள் → துத்தநாக அயனிகள் + தாமிரம்","sw.w_ag":"வெள்ளி புரோமைடு → வெள்ளி + புரோமின்","sw.w_cu":"தாமிர ஆக்சைடு + ஹைட்ரஜன் → தாமிரம் + நீர்","sw.board":"பலகையில் உள்ள வினை: {w} ({eq}), {m} g {A} உடன் தொடக்கம்.","sw.idea":"<b>ஆக்சிஜனேற்ற-ஒடுக்க</b> வினையில் எலக்ட்ரான்கள் (சிறு எதிர்மின் துகள்கள்) ஒரு பொருளிலிருந்து மற்றொன்றுக்குத் தாவுகின்றன. எலக்ட்ரான்களை இழப்பது <b>ஆக்சிஜனேற்றம்</b>; பெறுவது <b>ஒடுக்கம்</b>. நினைவுக் குறிப்பு: ஆக்சிஜனேற்றம் = இழப்பு, ஒடுக்கம் = பெறுதல்.","sw.who":"இங்கே <b>{ox}</b> எலக்ட்ரான்களைக் கொடுக்கிறது, எனவே அது ஆக்சிஜனேற்றம் அடைகிறது. <b>{red}</b> அவற்றைப் பெறுகிறது, எனவே அது ஒடுக்கம் அடைகிறது. ஒன்று மற்றொன்று இல்லாமல் நடக்காது.","sw.amtMm":"{x} மில்லிமோல்","sw.amtMol":"{x} மோல்","sw.count1":"எண்ணு: {m} g ÷ மோலுக்கு {M} g = {n} {A} (மோல் என்பது துகள்களின் பெரிய, நிலையான பொதி). ஒவ்வொன்றும் {eA} எலக்ட்ரானை நகர்த்துகிறது, எனவே <b>{e} எலக்ட்ரான்கள்</b> நகர்கின்றன, {pm} g {P} உருவாகிறது.","sw.countN":"எண்ணு: {m} g ÷ மோலுக்கு {M} g = {n} {A} (மோல் என்பது துகள்களின் பெரிய, நிலையான பொதி). ஒவ்வொன்றும் {eA} எலக்ட்ரான்களை நகர்த்துகிறது, எனவே <b>{e} எலக்ட்ரான்கள்</b> நகர்கின்றன, {pm} g {P} உருவாகிறது.","sw.tryMg":"ஆசிரியர் செய்துகாட்டல் மட்டுமே. செய்து பார்: வேறு வினையைத் தேர்ந்தெடுத்து, யார் எலக்ட்ரான்களை இழக்கிறார், யார் பெறுகிறார் என்று பார்.","sw.try":"செய்து பார்: வேறு வினையைத் தேர்ந்தெடுத்து ஆக்சிஜனேற்ற எண்களைப் பார்: ஏறுவது ஆக்சிஜனேற்றம் அடைகிறது, இறங்குவது ஒடுக்கம் அடைகிறது.",
  "name":"ஆக்ஸிஜனேற்றம், ஒடுக்கம் (ரெடாக்ஸ்)",
  "fsub":"ஆக்ஸிஜனேற்றம் என்பது எலக்ட்ரான் இழப்பு, ஒடுக்கம் என்பது எலக்ட்ரான் ஏற்பு; ஒன்று ஒடுக்கப்படாமல் மற்றொன்று ஆக்ஸிஜனேற்றம் அடையாது",
  "idea":"ரெடாக்ஸ் வினையில் எலக்ட்ரான்கள் ஒரு பொருளிலிருந்து மற்றொன்றுக்குச் செல்கின்றன. எலக்ட்ரான்களை இழக்கும் பொருள் ஆக்ஸிஜனேற்றம் அடைகிறது, அதன் ஆக்ஸிஜனேற்ற எண் உயர்கிறது; எலக்ட்ரான்களை ஏற்கும் பொருள் ஒடுக்கப்படுகிறது, அதன் ஆக்ஸிஜனேற்ற எண் குறைகிறது. எலக்ட்ரான் தருவது ஒடுக்கி, ஏற்பது ஆக்ஸிஜனேற்றி. பழைய வரையறையும் பொருந்தும்: ஆக்ஸிஜனைப் பெறுவது ஆக்ஸிஜனேற்றம், இழப்பது ஒடுக்கம். துருப்பிடித்தல், எரிதல், உலோகப் பிரித்தெடுப்பு, புகைப்படக்கலை, ஒவ்வொரு மின்கலமும் ரெடாக்ஸ் வினைகளே.",
  "p.rx":"வினை","p.m":"முதல் வினைபடுபொருளின் நிறை",
  "ex.rust":"🔩 இரும்பு துருப்பிடித்தல்","ex.mg":"✨ மெக்னீசியம் எரிதல் (ஆசிரியர் செய்முறை)","ex.photo":"🕶️ ஃபோட்டோகுரோமிக் கண்ணாடி, ஃபிலிம்","ex.cell":"🔋 துத்தநாக–தாமிர மின்கலம் விளக்கை எரிக்கிறது",
  "v.eq":"வினை","v.ox":"ஆக்ஸிஜனேற்றம் (e⁻ இழக்கிறது)","v.red":"ஒடுக்கம் (e⁻ ஏற்கிறது)","v.ra":"ஒடுக்கி","v.oa":"ஆக்ஸிஜனேற்றி","v.e":"இடம்பெயர்ந்த எலக்ட்ரான்கள்","v.p":"உருவான {P}",
  "u.mol":"மோல்",
  "t1":"{ox} எலக்ட்ரான்களை இழக்கிறது, எனவே ஆக்ஸிஜனேற்றம் அடைகிறது: {oh}. {red} அவற்றை ஏற்கிறது, எனவே ஒடுக்கப்படுகிறது: {rh}.",
  "t2":"{m} g {A} = {n} மோல்; இது {e} மோல் எலக்ட்ரான்களை இடம்பெயர்த்து {pm} g {P} தருகிறது.",
  "t3":"கேளுங்கள்: {eq} இல் ஆக்ஸிஜனேற்றி எது? ({oa}: இது எலக்ட்ரான்களை ஏற்றுத் தானே ஒடுக்கப்படுகிறது. நினைவில் கொள்க: ஆக்ஸிஜனேற்றம் = இழப்பு, ஒடுக்கம் = ஏற்பு.)",
  "t4.rust":"துருப்பிடித்தல் மெதுவான ரெடாக்ஸ் வினை: இரும்பு நீரில் கரைந்த ஆக்ஸிஜனுக்கு எலக்ட்ரான்களைத் தருகிறது, எனவே இரும்பு ஆக்ஸிஜனேற்றம், ஆக்ஸிஜன் ஒடுக்கம் அடைகின்றன. வண்ணப்பூச்சு ஆக்ஸிஜனையும் நீரையும் விலக்கி இதைத் தடுக்கிறது.",
  "t4.mg":"ஆசிரியர் செய்முறை மட்டும்: நாடாவை இடுக்கியால் வெப்பம் தாங்கும் தட்டின் மேல் பிடிக்க வேண்டும், கண்ணைக் கூசும் வெண்சுடரை யாரும் நேரடியாகப் பார்க்கக் கூடாது. மெக்னீசியம் ஆக்ஸிஜனேற்றம் அடைந்து வெண்ணிறத் தூள் மெக்னீசியம் ஆக்சைடு ஆகிறது; ஆக்ஸிஜன் ஒடுக்கப்படுகிறது.",
  "t4.photo":"ஃபோட்டோகுரோமிக் கண்ணாடியிலும் பழைய புகைப்பட ஃபிலிமிலும் வெள்ளி உப்புகள் உள்ளன. ஒளி புரோமைடிலிருந்து வெள்ளிக்கு எலக்ட்ரானை நகர்த்தும் ஆற்றலைத் தருகிறது, நுண்ணிய வெள்ளித் துகள்கள் உருவாகிக் கண்ணாடி கருமையாகிறது.",
  "t4.cell":"துத்தநாக–தாமிர (டேனியல்) மின்கலத்தில் ஒரு உலோகத்தில் துத்தநாகம் ஆக்ஸிஜனேற்றம் அடைகிறது, மற்றதில் தாமிர அயனிகள் ஒடுக்கப்படுகின்றன. எலக்ட்ரான்கள் கம்பி வழியே சென்று விளக்கை எரிக்கின்றன: ஒவ்வொரு மின்கலமும் இரண்டு பாதிகளாகப் பிரிந்த ரெடாக்ஸ் வினையே.",
  "c.ox":"ஆக்ஸிஜனேற்றம்","c.red":"ஒடுக்கம்","c.loses":"e⁻ இழப்பு: ஆக்ஸிஜனேற்றம்","c.gains":"e⁻ ஏற்பு: ஒடுக்கம்","c.ra":"ஒடுக்கி","c.oa":"ஆக்ஸிஜனேற்றி","c.on":"ஆக்ஸிஜனேற்ற எண்","c.demo":"ஆசிரியர் செய்முறை மட்டும்",
  "q1":"பலகையில்: {m} g {A} வினைபுரிகிறது: {eq}. எத்தனை மோல் எலக்ட்ரான்கள் இடம்பெயர்கின்றன, எவ்வளவு {P} உருவாகும்?",
  "s1b":"ஒவ்வொரு அலகும் {eA} e⁻ இடம்பெயர்க்கிறது: {e} மோல் எலக்ட்ரான்கள்",
  "a1":"{e} மோல் e⁻ · {pm} g {P}",
  "q2":"{eq} இல் எந்தத் தனிமம் ஆக்ஸிஜனேற்றம் அடைகிறது, எது ஒடுக்கப்படுகிறது?",
  "s2a":"{x}: ஆக்ஸிஜனேற்ற எண் {a} → {b}, உயர்ந்தது: எலக்ட்ரான் இழப்பு, ஆக்ஸிஜனேற்றம்",
  "s2b":"{x}: ஆக்ஸிஜனேற்ற எண் {a} → {b}, குறைந்தது: எலக்ட்ரான் ஏற்பு, ஒடுக்கம்",
  "a2":"ஆக்ஸிஜனேற்றம்: {ox} · ஒடுக்கம்: {red}",
  "q3":"{m} g {X} ஆக்ஸிஜனேற்றம் அடைந்து {ion} ஆகிறது. எத்தனை மோல் எலக்ட்ரான்கள் இழக்கப்படுகின்றன?",
  "q4":"துத்தநாக–தாமிர மின்கலத்தில் {g} g துத்தநாகம் கரைகிறது. எவ்வளவு தாமிரம் படியும்? (Zn = 65, Cu = 63.5)",
  "s4a":"Zn → Zn²⁺ + 2e⁻, Cu²⁺ + 2e⁻ → Cu: ஒவ்வொரு Zn க்கும் ஒரு Cu",
  "t5":"ரெடாக்ஸ் வினையின் வகை: {eq} ஒரு {ty} வினை. {why}",
  "ty.comb":"சேர்க்கை",
  "ty.dec":"சிதைவு",
  "ty.disp":"இடப்பெயர்ச்சி",
  "ty.dpr":"விகிதச்சமமற்ற",
  "w.comb":"இரண்டு பொருள்கள் சேர்ந்து ஒரே விளைபொருள் உருவாகிறது; அவற்றில் குறைந்தது ஒன்று தனிமம்.",
  "w.dec":"ஒரு சேர்மம் உடைந்து இரண்டு அல்லது அதற்கு மேற்பட்ட பொருள்கள் தருகிறது, அவற்றில் குறைந்தது ஒன்று தனிமம்.",
  "w.disp":"வினைத்திறன் மிகுந்த தனிமம் மற்றொரு தனிமத்தை அதன் சேர்மத்திலிருந்து வெளியேற்றுகிறது.",
  "w.dpr":"ஒரே ஆக்ஸிஜனேற்ற நிலையில் உள்ள ஒரு தனிமம் ஒரே நேரத்தில் ஆக்ஸிஜனேற்றமும் ஒடுக்கமும் அடைகிறது.",
  "t6":"ரெடாக்ஸ் வினைகளின் நான்கு வகைகள்: சேர்க்கை (C + O₂ → CO₂), சிதைவு (2H₂O → 2H₂ + O₂, மின்னாற்பகுப்பால்), இடப்பெயர்ச்சி (Zn + Cu²⁺ → Zn²⁺ + Cu), விகிதச்சமமற்ற வினை (2H₂O₂ → 2H₂O + O₂: ஆக்சிஜன் −1 இலிருந்து −2 க்கும் 0 க்கும் மாறுகிறது).",
  "q5":"இந்த வினையைச் சேர்க்கை, சிதைவு, இடப்பெயர்ச்சி அல்லது விகிதச்சமமற்ற வினை என வகைப்படுத்துக: {eq}",
  "s5":"வினைபடு பொருள்களையும் விளைபொருள்களையும் ஒப்பிட்டு, ஆக்ஸிஜனேற்ற எண்களைக் கவனியுங்கள்"
 },
 kn:{
   "sw.ex_rust":"ಕಬ್ಬಿಣದ ಗೇಟು ತೇವದ ಗಾಳಿಯಲ್ಲಿ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ.","sw.ex_mg":"ಒಬ್ಬ ಶಿಕ್ಷಕರು ಮೆಗ್ನೀಸಿಯಂ ರಿಬ್ಬನ್ ಸುಡುತ್ತಾರೆ (ಕಣ್ಣು ಕುಕ್ಕುವ ಜ್ವಾಲೆ: ಅದನ್ನು ಎಂದಿಗೂ ದಿಟ್ಟಿಸಬೇಡ).","sw.ex_photo":"ಫೋಟೋಕ್ರೋಮಿಕ್ ಕನ್ನಡಕಗಳು ಬಿಸಿಲಿನಲ್ಲಿ ಕಪ್ಪಾಗುತ್ತವೆ.","sw.ex_cell":"ಸತು–ತಾಮ್ರ ಕೋಶ ಒಂದು ಬಲ್ಬನ್ನು ಬೆಳಗಿಸುತ್ತದೆ.","sw.w_mg":"ಮೆಗ್ನೀಸಿಯಂ + ಆಕ್ಸಿಜನ್ → ಮೆಗ್ನೀಸಿಯಂ ಆಕ್ಸೈಡ್","sw.w_fe":"ಕಬ್ಬಿಣ + ಆಕ್ಸಿಜನ್ → ಕಬ್ಬಿಣದ ಆಕ್ಸೈಡ್ (ತುಕ್ಕು)","sw.w_zn":"ಸತು + ತಾಮ್ರದ ಅಯಾನುಗಳು → ಸತುವಿನ ಅಯಾನುಗಳು + ತಾಮ್ರ","sw.w_ag":"ಬೆಳ್ಳಿ ಬ್ರೋಮೈಡ್ → ಬೆಳ್ಳಿ + ಬ್ರೋಮಿನ್","sw.w_cu":"ತಾಮ್ರದ ಆಕ್ಸೈಡ್ + ಹೈಡ್ರೋಜನ್ → ತಾಮ್ರ + ನೀರು","sw.board":"ಫಲಕದಲ್ಲಿನ ಕ್ರಿಯೆ: {w} ({eq}), {m} g {A} ಯಿಂದ ಆರಂಭ.","sw.idea":"<b>ರೆಡಾಕ್ಸ್</b> ಕ್ರಿಯೆಯಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು (ಸಣ್ಣ ಋಣ ಕಣಗಳು) ಒಂದು ವಸ್ತುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಹಾರುತ್ತವೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಳ್ಳುವುದು <b>ಉತ್ಕರ್ಷಣ</b>; ಪಡೆಯುವುದು <b>ಅಪಕರ್ಷಣ</b>. ನೆನಪಿನ ಉಪಾಯ: ಉತ್ಕರ್ಷಣ = ಕಳೆದುಕೊಳ್ಳುವುದು, ಅಪಕರ್ಷಣ = ಪಡೆಯುವುದು.","sw.who":"ಇಲ್ಲಿ <b>{ox}</b> ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ. <b>{red}</b> ಅವನ್ನು ಪಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ. ಒಂದು ಇನ್ನೊಂದಿಲ್ಲದೆ ನಡೆಯದು.","sw.amtMm":"{x} ಮಿಲಿಮೋಲ್","sw.amtMol":"{x} ಮೋಲ್","sw.count1":"ಎಣಿಸು: {m} g ÷ ಮೋಲ್‌ಗೆ {M} g = {n} {A} (ಮೋಲ್ ಎಂದರೆ ಕಣಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ). ಪ್ರತಿಯೊಂದೂ {eA} ಎಲೆಕ್ಟ್ರಾನನ್ನು ಸಾಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ <b>{e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> ಚಲಿಸುತ್ತವೆ, {pm} g {P} ಉಂಟಾಗುತ್ತದೆ.","sw.countN":"ಎಣಿಸು: {m} g ÷ ಮೋಲ್‌ಗೆ {M} g = {n} {A} (ಮೋಲ್ ಎಂದರೆ ಕಣಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ). ಪ್ರತಿಯೊಂದೂ {eA} ಎಲೆಕ್ಟ್ರಾನ್ಗಳನ್ನು ಸಾಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ <b>{e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> ಚಲಿಸುತ್ತವೆ, {pm} g {P} ಉಂಟಾಗುತ್ತದೆ.","sw.tryMg":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ. ಮಾಡಿ ನೋಡು: ಬೇರೆ ಕ್ರಿಯೆಯನ್ನು ಆರಿಸಿ, ಯಾರು ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುತ್ತಾರೆ, ಯಾರು ಪಡೆಯುತ್ತಾರೆ ಎಂದು ನೋಡು.","sw.try":"ಮಾಡಿ ನೋಡು: ಬೇರೆ ಕ್ರಿಯೆಯನ್ನು ಆರಿಸಿ ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆಗಳನ್ನು ನೋಡು: ಏರುವುದು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ, ಇಳಿಯುವುದು ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ.",
  "name":"ಉತ್ಕರ್ಷಣ ಮತ್ತು ಅಪಕರ್ಷಣ (ರೆಡಾಕ್ಸ್)",
  "fsub":"ಉತ್ಕರ್ಷಣ ಎಂದರೆ ಎಲೆಕ್ಟ್ರಾನ್ ನಷ್ಟ, ಅಪಕರ್ಷಣ ಎಂದರೆ ಎಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ; ಇನ್ನೊಂದು ಅಪಕರ್ಷಣಗೊಳ್ಳದೆ ಯಾವುದೂ ಉತ್ಕರ್ಷಣಗೊಳ್ಳದು",
  "idea":"ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಯಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಒಂದು ವಸ್ತುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಹೋಗುತ್ತವೆ. ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುವ ವಸ್ತು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ, ಅದರ ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ ಏರುತ್ತದೆ; ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆಯುವ ವಸ್ತು ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ, ಅದರ ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ ಇಳಿಯುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್ ನೀಡುವುದು ಅಪಕರ್ಷಕ, ಪಡೆಯುವುದು ಉತ್ಕರ್ಷಕ. ಹಳೆಯ ವ್ಯಾಖ್ಯೆಯೂ ಸರಿ: ಆಕ್ಸಿಜನ್ ಪಡೆಯುವುದು ಉತ್ಕರ್ಷಣ, ಕಳೆದುಕೊಳ್ಳುವುದು ಅಪಕರ್ಷಣ. ತುಕ್ಕು, ದಹನ, ಲೋಹಗಳ ಉದ್ಧರಣ, ಛಾಯಾಗ್ರಹಣ ಮತ್ತು ಪ್ರತಿಯೊಂದು ಬ್ಯಾಟರಿ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಗಳೇ.",
  "p.rx":"ಕ್ರಿಯೆ","p.m":"ಮೊದಲ ಪ್ರತಿವರ್ತಕದ ರಾಶಿ",
  "ex.rust":"🔩 ಕಬ್ಬಿಣಕ್ಕೆ ತುಕ್ಕು ಹಿಡಿಯುವಿಕೆ","ex.mg":"✨ ಮೆಗ್ನೀಸಿಯಮ್ ಉರಿಯುವಿಕೆ (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ)","ex.photo":"🕶️ ಫೋಟೋಕ್ರೋಮಿಕ್ ಕನ್ನಡಕ, ಫಿಲ್ಮ್","ex.cell":"🔋 ಸತು–ತಾಮ್ರ ಕೋಶ ಬಲ್ಬ್ ಉರಿಸುತ್ತದೆ",
  "v.eq":"ಕ್ರಿಯೆ","v.ox":"ಉತ್ಕರ್ಷಣ (e⁻ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ)","v.red":"ಅಪಕರ್ಷಣ (e⁻ ಪಡೆಯುತ್ತದೆ)","v.ra":"ಅಪಕರ್ಷಕ","v.oa":"ಉತ್ಕರ್ಷಕ","v.e":"ವರ್ಗಾವಣೆಯಾದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","v.p":"ಉಂಟಾದ {P}",
  "u.mol":"ಮೋಲ್",
  "t1":"{ox} ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ: {oh}. {red} ಅವನ್ನು ಪಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ: {rh}.",
  "t2":"{m} g {A} = {n} ಮೋಲ್; ಇದು {e} ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್ ವರ್ಗಾಯಿಸಿ {pm} g {P} ನೀಡುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: {eq} ನಲ್ಲಿ ಉತ್ಕರ್ಷಕ ಯಾವುದು? ({oa}: ಇದು ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದು ತಾನೇ ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ. ನೆನಪಿಡಿ: ಉತ್ಕರ್ಷಣ = ನಷ್ಟ, ಅಪಕರ್ಷಣ = ಗಳಿಕೆ.)",
  "t4.rust":"ತುಕ್ಕು ಹಿಡಿಯುವಿಕೆ ನಿಧಾನವಾದ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ: ಕಬ್ಬಿಣ ನೀರಿನಲ್ಲಿ ಕರಗಿದ ಆಕ್ಸಿಜನ್‌ಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಬ್ಬಿಣ ಉತ್ಕರ್ಷಣ, ಆಕ್ಸಿಜನ್ ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತವೆ. ಬಣ್ಣ ಆಕ್ಸಿಜನ್ ಮತ್ತು ನೀರನ್ನು ದೂರವಿಟ್ಟು ಇದನ್ನು ತಡೆಯುತ್ತದೆ.",
  "t4.mg":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ: ಪಟ್ಟಿಯನ್ನು ಇಕ್ಕಳದಿಂದ ಉಷ್ಣ ನಿರೋಧಕ ಹಾಸಿನ ಮೇಲೆ ಹಿಡಿಯುತ್ತಾರೆ, ಕಣ್ಣು ಕುಕ್ಕುವ ಬಿಳಿ ಜ್ವಾಲೆಯನ್ನು ಯಾರೂ ನೇರವಾಗಿ ನೋಡಬಾರದು. ಮೆಗ್ನೀಸಿಯಮ್ ಉತ್ಕರ್ಷಣಗೊಂಡು ಬಿಳಿ ಪುಡಿ ಮೆಗ್ನೀಸಿಯಮ್ ಆಕ್ಸೈಡ್ ಆಗುತ್ತದೆ; ಆಕ್ಸಿಜನ್ ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ.",
  "t4.photo":"ಫೋಟೋಕ್ರೋಮಿಕ್ ಕನ್ನಡಕ ಮತ್ತು ಹಳೆಯ ಛಾಯಾಚಿತ್ರ ಫಿಲ್ಮ್‌ನಲ್ಲಿ ಬೆಳ್ಳಿಯ ಲವಣಗಳಿರುತ್ತವೆ. ಬೆಳಕು ಬ್ರೋಮೈಡ್‌ನಿಂದ ಬೆಳ್ಳಿಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ಸಾಗಿಸುವ ಶಕ್ತಿ ನೀಡುತ್ತದೆ, ಸೂಕ್ಷ್ಮ ಬೆಳ್ಳಿ ಕಣಗಳು ಉಂಟಾಗಿ ಗಾಜು ಕಪ್ಪಾಗುತ್ತದೆ.",
  "t4.cell":"ಸತು–ತಾಮ್ರ (ಡೇನಿಯಲ್) ಕೋಶದಲ್ಲಿ ಒಂದು ಲೋಹದಲ್ಲಿ ಸತು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ, ಇನ್ನೊಂದರಲ್ಲಿ ತಾಮ್ರದ ಅಯಾನುಗಳು ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತವೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ತಂತಿಯ ಮೂಲಕ ಹರಿದು ಬಲ್ಬ್ ಉರಿಸುತ್ತವೆ: ಪ್ರತಿಯೊಂದು ಬ್ಯಾಟರಿಯೂ ಎರಡು ಭಾಗಗಳಾಗಿ ವಿಭಜಿಸಿದ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆ.",
  "c.ox":"ಉತ್ಕರ್ಷಣ","c.red":"ಅಪಕರ್ಷಣ","c.loses":"e⁻ ನಷ್ಟ: ಉತ್ಕರ್ಷಣ","c.gains":"e⁻ ಗಳಿಕೆ: ಅಪಕರ್ಷಣ","c.ra":"ಅಪಕರ್ಷಕ","c.oa":"ಉತ್ಕರ್ಷಕ","c.on":"ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ","c.demo":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {A} ವರ್ತಿಸುತ್ತದೆ: {eq}. ಎಷ್ಟು ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್ ವರ್ಗಾವಣೆಯಾಗುತ್ತವೆ, ಎಷ್ಟು {P} ಉಂಟಾಗುತ್ತದೆ?",
  "s1b":"ಪ್ರತಿ ಘಟಕ {eA} e⁻ ವರ್ಗಾಯಿಸುತ್ತದೆ: {e} ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್",
  "a1":"{e} ಮೋಲ್ e⁻ · {pm} g {P}",
  "q2":"{eq} ನಲ್ಲಿ ಯಾವ ಧಾತು ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ, ಯಾವುದು ಅಪಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ?",
  "s2a":"{x}: ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ {a} → {b}, ಏರಿತು: ಎಲೆಕ್ಟ್ರಾನ್ ನಷ್ಟ, ಉತ್ಕರ್ಷಣ",
  "s2b":"{x}: ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆ {a} → {b}, ಇಳಿಯಿತು: ಎಲೆಕ್ಟ್ರಾನ್ ಗಳಿಕೆ, ಅಪಕರ್ಷಣ",
  "a2":"ಉತ್ಕರ್ಷಣ: {ox} · ಅಪಕರ್ಷಣ: {red}",
  "q3":"{m} g {X} ಉತ್ಕರ್ಷಣಗೊಂಡು {ion} ಆಗುತ್ತದೆ. ಎಷ್ಟು ಮೋಲ್ ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಹೋಗುತ್ತವೆ?",
  "q4":"ಸತು–ತಾಮ್ರ ಕೋಶದಲ್ಲಿ {g} g ಸತು ಕರಗುತ್ತದೆ. ಎಷ್ಟು ತಾಮ್ರ ಶೇಖರವಾಗುತ್ತದೆ? (Zn = 65, Cu = 63.5)",
  "s4a":"Zn → Zn²⁺ + 2e⁻ ಮತ್ತು Cu²⁺ + 2e⁻ → Cu: ಪ್ರತಿ Zn ಗೆ ಒಂದು Cu",
  "t5":"ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಯ ಪ್ರಕಾರ: {eq} ಒಂದು {ty} ಕ್ರಿಯೆ. {why}",
  "ty.comb":"ಸಂಯೋಗ",
  "ty.dec":"ವಿಭಜನೆ",
  "ty.disp":"ಸ್ಥಳಾಂತರ",
  "ty.dpr":"ಅಸಮಾನುಪಾತ",
  "w.comb":"ಎರಡು ವಸ್ತುಗಳು ಸೇರಿ ಒಂದೇ ಉತ್ಪನ್ನ ಆಗುತ್ತದೆ; ಅವುಗಳಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದು ಧಾತು.",
  "w.dec":"ಒಂದು ಸಂಯುಕ್ತ ಒಡೆದು ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ವಸ್ತುಗಳನ್ನು ಕೊಡುತ್ತದೆ, ಕನಿಷ್ಠ ಒಂದು ಧಾತು.",
  "w.disp":"ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ ಧಾತು ಇನ್ನೊಂದು ಧಾತುವನ್ನು ಅದರ ಸಂಯುಕ್ತದಿಂದ ಹೊರಹಾಕುತ್ತದೆ.",
  "w.dpr":"ಒಂದೇ ಉತ್ಕರ್ಷಣ ಸ್ಥಿತಿಯ ಒಂದು ಧಾತು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಉತ್ಕರ್ಷಣ ಮತ್ತು ಅಪಕರ್ಷಣ ಹೊಂದುತ್ತದೆ.",
  "t6":"ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಗಳ ನಾಲ್ಕು ಪ್ರಕಾರಗಳು: ಸಂಯೋಗ (C + O₂ → CO₂), ವಿಭಜನೆ (2H₂O → 2H₂ + O₂, ವಿದ್ಯುದ್ವಿಭಜನೆಯಿಂದ), ಸ್ಥಳಾಂತರ (Zn + Cu²⁺ → Zn²⁺ + Cu) ಮತ್ತು ಅಸಮಾನುಪಾತ (2H₂O₂ → 2H₂O + O₂: ಆಕ್ಸಿಜನ್ −1 ರಿಂದ −2 ಮತ್ತು 0 ಗೆ).",
  "q5":"ಈ ರೆಡಾಕ್ಸ್ ಕ್ರಿಯೆಯನ್ನು ಸಂಯೋಗ, ವಿಭಜನೆ, ಸ್ಥಳಾಂತರ ಅಥವಾ ಅಸಮಾನುಪಾತ ಎಂದು ವರ್ಗೀಕರಿಸಿ: {eq}",
  "s5":"ಪ್ರತಿವರ್ತಕಗಳು ಮತ್ತು ಉತ್ಪನ್ನಗಳನ್ನು ಹೋಲಿಸಿ, ಉತ್ಕರ್ಷಣ ಸಂಖ್ಯೆಗಳನ್ನು ಗಮನಿಸಿ"
 }
},
kw:{
  en:{law:["redox","oxidation","reduction","oxidised","oxidized","oil rig","oxidising agent","oxidizing agent","reducing agent","disproportionation","types of redox"],
    ex:{rust:["iron rusts","rusting of iron","rusting"],mg:["magnesium ribbon","burning magnesium","magnesium burns"],photo:["photochromic","sunglasses","photographic film","silver bromide"],cell:["daniell","dry cell","simple cell","cell reaction","zinc-copper cell"]},
    param:{m:["mass"]},
    gram:["gram"],
    rmg:["magnesium"],rfe:["iron","rust"],rzn:["zinc","daniell"],rag:["silver bromide","photochromic","sunglasses","film"],rcu:["copper oxide","copper(ii) oxide","cuo"]},
  es:{law:["redox","oxidación","oxidación-reducción","se reduce","agente oxidante","agente reductor","dismutación","desproporción"],
    ex:{rust:["oxidación del hierro","el hierro se oxida"],mg:["cinta de magnesio","magnesio ardiendo","quemar magnesio"],photo:["fotocromátic","gafas de sol","película fotográfica","bromuro de plata"],cell:["pila daniell","daniell","pila seca","pila de zinc"]},
    param:{m:["masa"]},
    gram:["gramo"],
    rmg:["magnesio"],rfe:["hierro"],rzn:["zinc","daniell"],rag:["bromuro de plata","fotocromátic","gafas de sol","película"],rcu:["óxido de cobre"]},
  hi:{law:["रेडॉक्स","ऑक्सीकरण","अपचयन","ऑक्सीकारक","अपचायक","असमानुपातन"],
    ex:{rust:["जंग लगना","लोहे पर जंग"],mg:["मैग्नीशियम का फीता","मैग्नीशियम रिबन","मैग्नीशियम का जलना"],photo:["फोटोक्रोमिक","धूप का चश्मा","फ़िल्म","सिल्वर ब्रोमाइड"],cell:["डेनियल","शुष्क सेल","सेल अभिक्रिया"]},
    param:{m:["द्रव्यमान"]},
    gram:["ग्राम"],
    rmg:["मैग्नीशियम"],rfe:["लोहा","लोहे","जंग"],rzn:["ज़िंक","जिंक","डेनियल"],rag:["सिल्वर ब्रोमाइड","फोटोक्रोमिक","फ़िल्म"],rcu:["कॉपर ऑक्साइड"]},
  te:{law:["రెడాక్స్","ఆక్సీకరణ","క్షయకరణం చెంద","ఆక్సీకారి","క్షయకారి","అననుపాత"],
    ex:{rust:["తుప్పు పట్టడం","ఇనుము తుప్పు"],mg:["మెగ్నీషియం రిబ్బన్","మెగ్నీషియం తీగ","మెగ్నీషియం మండ"],photo:["ఫోటోక్రోమిక్","చలువ కళ్లద్దాలు","సిల్వర్ బ్రోమైడ్","ఫిల్మ్"],cell:["డేనియల్","పొడి ఘటం","ఘట చర్య"]},
    param:{m:["ద్రవ్యరాశి"]},
    gram:["గ్రాము","గ్రాం"],
    rmg:["మెగ్నీషియం"],rfe:["ఇనుము","తుప్పు"],rzn:["జింక్","డేనియల్"],rag:["సిల్వర్ బ్రోమైడ్","ఫోటోక్రోమిక్","ఫిల్మ్"],rcu:["కాపర్ ఆక్సైడ్"]},
  ta:{law:["ரெடாக்ஸ்","ஆக்ஸிஜனேற்ற","ஒடுக்கம்","ஒடுக்கி","விகிதச்சமமற்ற"],
    ex:{rust:["துருப்பிடித்தல்","இரும்பு துரு"],mg:["மெக்னீசிய நாடா","மெக்னீசியம் எரி"],photo:["ஃபோட்டோகுரோமிக்","குளிர்க் கண்ணாடி","சில்வர் புரோமைடு","ஃபிலிம்"],cell:["டேனியல்","உலர் மின்கல","மின்கல வினை"]},
    param:{m:["நிறை"]},
    gram:["கிராம்"],
    rmg:["மெக்னீசிய"],rfe:["இரும்பு","துரு"],rzn:["துத்தநாக","டேனியல்"],rag:["சில்வர் புரோமைடு","ஃபோட்டோகுரோமிக்","ஃபிலிம்"],rcu:["காப்பர் ஆக்சைடு"]},
  kn:{law:["ರೆಡಾಕ್ಸ್","ಉತ್ಕರ್ಷಣ","ಅಪಕರ್ಷಣ","ಉತ್ಕರ್ಷಕ","ಅಪಕರ್ಷಕ","ಅಸಮಾನುಪಾತ"],
    ex:{rust:["ತುಕ್ಕು ಹಿಡಿಯುವಿಕೆ","ಕಬ್ಬಿಣಕ್ಕೆ ತುಕ್ಕು"],mg:["ಮೆಗ್ನೀಸಿಯಮ್ ಪಟ್ಟಿ","ಮೆಗ್ನೀಸಿಯಮ್ ಉರಿ"],photo:["ಫೋಟೋಕ್ರೋಮಿಕ್","ತಂಪು ಕನ್ನಡಕ","ಸಿಲ್ವರ್ ಬ್ರೋಮೈಡ್","ಫಿಲ್ಮ್"],cell:["ಡೇನಿಯಲ್","ಒಣ ಕೋಶ","ಕೋಶ ಕ್ರಿಯೆ"]},
    param:{m:["ರಾಶಿ"]},
    gram:["ಗ್ರಾಂ"],
    rmg:["ಮೆಗ್ನೀಸಿಯಮ್"],rfe:["ಕಬ್ಬಿಣ","ತುಕ್ಕು"],rzn:["ಸತು","ಡೇನಿಯಲ್"],rag:["ಸಿಲ್ವರ್ ಬ್ರೋಮೈಡ್","ಫೋಟೋಕ್ರೋಮಿಕ್","ಫಿಲ್ಮ್"],rcu:["ಕಾಪರ್ ಆಕ್ಸೈಡ್"]}
}
});
})(window.TB);
