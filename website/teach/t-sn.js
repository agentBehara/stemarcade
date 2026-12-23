// Reaction Mechanisms: SN1 & SN2 — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='sn', tx=TB.tr(ID);
// model rate constants at 25 °C: SN2 k (M⁻¹ s⁻¹) for CH₃, 1°, 2°; SN1 k (s⁻¹) for 3°; M = mol/L
const SUBS=['CH₃–Br','1° R–Br','2° R–Br','3° R–Br'], K2=[3e-2,1e-3,2e-5], K1=5e-3;
const GR=[['H','H','H'],['H','H','C₃H₇'],['H','CH₃','C₂H₅'],['CH₃','CH₃','CH₃']];
const H2=[0.95,0.72,0.38,0.04], H1=[0.03,0.07,0.36,0.95];
const num=(v,d)=>isFinite(+v)?+v:d;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x);
  let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(+m.toFixed(2))>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]).join(''); };
function info(p){ let i=SUBS.indexOf(p.s); if(i<0) i=1; const A=clamp(num(p.A,0.1),0,10), B=clamp(num(p.B,0.1),0,10), sn1=i===3;
  const k=sn1?K1:K2[i], rate=sn1?k*A:k*A*B; return {i,A,B,sn1,k,rate,r2:sn1?rate:2*rate,h:0.693/K1,s:SUBS[i]}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:62, short:"SN2: k[RX][Nu⁻] · SN1: k[RX]",
hint:[],
route:[{re:'\\bsn ?[12]\\b|nucleophil|nucle[oó]fil|substitution (reaction|mechanism)|sustituci[oó]n nucle|walden|back-?side attack|carbocation|carbocati[oó]n|leaving group|grupo saliente|racemi|bimolecular|unimolecular|inversion of configuration|inversi[oó]n de (la )?configuraci', kw:'snw', s:16}],   // beats Haloalkanes (bromo/chloro words) and Rate Laws (rate, order)
formula:'SN2: r = k[R–X][Nu⁻] · SN1: r = k[R–X]',
params:{ s:{l:'p.s',choice:SUBS}, A:{l:'p.A',u:'M',min:0.01,max:2,step:0.01}, B:{l:'p.B',u:'M',min:0.01,max:2,step:0.01} },
examples:[
  {id:'alcohol',set:{s:'1° R–Br',A:1,B:1},tint:'#455a64'},
  {id:'drug',set:{s:'CH₃–Br',A:0.1,B:0.2},tint:'#00897b'},
  {id:'model',set:{s:'2° R–Br',A:0.5,B:1},tint:'#5e35b1'},
  {id:'tert',set:{s:'3° R–Br',A:0.2,B:0.5},tint:'#ef6c00'}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.mech'),r.sn1?'SN1':'SN2'],[tx('v.law'),r.sn1?'k[R–Br]':'k[R–Br][OH⁻]'],[tx('v.k'),sci(r.k)+(r.sn1?' s⁻¹':' M⁻¹ s⁻¹')],[tx('v.rate'),sci(r.rate)+' M s⁻¹'],[tx('v.stereo'),tx(r.sn1?'w.rac':'w.inv')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), F={oh:'OH⁻',ch3:'CH₃',chbr:'CH₃–Br',sn1:'SN1',sn2:'SN2'}, tiny=/× 10/.test(sci(r.rate)+sci(r.k))?' '+S('tiny'):'', nm=S(['nm0','nm1','nm2','nm3'][r.i],F);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders} (formulas stay exactly as typed).
  const st=['alcohol','drug','model','tert'].includes(ex.id)?S('st_'+ex.id,F):'';
  const w=Object.assign({nm,A:fmt(r.A),B:fmt(r.B),rate:sci(r.rate),k:sci(r.k),tiny,r2:sci(r.r2)},F);
  out.push(({alcohol:1,drug:0,model:2,tert:3}[ex.id]===r.i?st+' ':'')+S('board',w));
  out.push(S('idea',F));
  if(!r.sn1){ out.push(S('sn2a',F));
    out.push(S('sn2b',w));
    out.push(S('try2',F)); }
  else { out.push(S('sn1a',F));
    out.push(S('sn1b',w));
    out.push(S('sn1c'));
    out.push(S('try1',F)); }
  return out; },
talk(p,r,ex){ const v={s:r.s,k:sci(r.k),a:fmt(r.A),b:fmt(r.B),r:sci(r.rate),r2:sci(r.r2),h:fmt(r.h)};
  return r.sn1?[tx('t1b',v),tx('t2b',v),tx('t3b'),tx('t4.'+ex.id)]:[tx('t1a',v),tx('t2a',v),tx('t3a'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%7)/6, cx=300, cy=200;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting, top right of the mechanism panel
  const px=548, py=74;
  if(ex.id==='alcohol'){ c.fillStyle='#78909c'; rr(c,px-34,py-30,68,74,8); c.fill(); c.fillStyle='#b0bec5'; c.fillRect(px-26,py-18,52,10); c.fillStyle='#607d8b'; c.fillRect(px+30,py-50,10,40);
    for(let k=0;k<3;k++){ c.fillStyle='rgba(207,216,220,'+(0.5-0.15*k)+')'; c.beginPath(); c.arc(px+35+6*Math.sin(t+k),py-60-k*14-((t*12)%14),7+k*2,0,7); c.fill(); } }
  else if(ex.id==='drug'){ c.save(); c.translate(px,py); c.rotate(-0.5+0.1*Math.sin(t)); c.fillStyle='#26a69a'; rr(c,-34,-14,34,28,14); c.fill(); c.fillStyle='#fafafa'; rr(c,0,-14,34,28,14); c.fill(); c.restore(); }
  else if(ex.id==='model'){ const f=r.sn1?0:(ease((T-0.35)/0.4)*2-1); c.strokeStyle='#5e35b1'; c.lineWidth=4; c.beginPath(); c.moveTo(px,py-30); c.lineTo(px,py+34); c.stroke();
    c.fillStyle='#7e57c2'; c.beginPath(); c.moveTo(px-36,py-30+22*f); c.quadraticCurveTo(px,py-30-24*f,px+36,py-30+22*f); c.lineTo(px,py-30); c.closePath(); c.fill(); }
  else { c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(px,py+6,30,0,7); c.stroke(); c.fillStyle='#ef6c00'; c.fillRect(px-6,py-34,12,8);
    const a=t*2; c.beginPath(); c.moveTo(px,py+6); c.lineTo(px+24*Math.sin(a),py+6-24*Math.cos(a)); c.stroke(); }
  // the molecule: central C, three groups, Br on the right, Nu on the left
  const atom=(x,y,R,fill,txt,tc)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+Math.round(R*0.8)+'px '+CF; c.fillText(txt,x,y+1,R*2.2); } };
  const bond=(x1,y1,x2,y2,dash)=>{ c.strokeStyle=THEME.muted; c.lineWidth=5; c.setLineDash(dash?[6,6]:[]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.setLineDash([]); };
  const grp=r=>GR[r.i];
  const mol=(x,y,sc,tilt,nu,br,plus)=>{ const g=grp(r), pos=[[tilt*38,-74],[tilt*38-22,58],[tilt*38+26,44]];
    if(nu) bond(x,y,x+nu.x*sc,y,nu.d); if(br) bond(x,y,x+br.x*sc,y,br.d);
    pos.forEach(([dx,dy],k)=>{ bond(x,y,x+dx*sc,y+dy*sc); });
    pos.forEach(([dx,dy],k)=>{ const h=g[k]==='H'; atom(x+dx*sc,y+dy*sc,(h?13:21)*sc,h?'#eceff1':'#78909c',g[k],h?'#37474f':'#fff'); });
    atom(x,y,20*sc,'#37474f','C'); if(plus) label(c,'+',x+16*sc,y-24*sc,THEME.gold,15);
    if(nu) atom(x+nu.x*sc,y,22*sc,'#e53935','OH');
    if(br) atom(x+br.x*sc,y,26*sc,'#8d2c1f','Br'); };
  let cap='';
  if(!r.sn1){ // SN2: one step, back-side attack, umbrella flip
    const a=ease(T/0.35), f=ease((T-0.35)/0.4), l=ease((T-0.5)/0.5);
    const nuX=-230+140*a+(f>0?10*f:0), brX=90+(f>0.5?150*l:0), tilt=-1+2*f, ts=T>0.3&&T<0.75;
    mol(cx,cy,1,tilt,{x:nuX,d:f<0.5},{x:brX,d:f>0.2},false);
    if(T<0.75){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(cx+nuX/2-10,cy-50,40,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
    if(ts) label(c,'[HO···C···Br]⁻ ‡',cx,58,THEME.gold,17);
    cap=ts?tx('c.ts'):T<0.35?tx('c.back'):tx('c.inv');
    label(c,'SN2 · '+tx('c.one'),cx,350,THEME.vel,16);
  } else { // SN1: slow ionisation, flat carbocation, attack from both faces
    const a=ease(T/0.35), f=ease((T-0.45)/0.35);
    if(T<0.5){ mol(cx,cy,1,-1+a,null,{x:90+180*a,d:a>0.1},a>0.6); c.fillStyle='rgba(255,201,77,'+(0.25*a)+')'; c.beginPath(); c.ellipse(cx-34,cy,26,16,0,0,7); c.ellipse(cx+34,cy,26,16,0,0,7); c.fill();
      cap=a<0.95?tx('c.slow'):tx('c.cat'); }
    else { const s=0.72; mol(cx-130,cy,s,1,{x:-60-120*(1-f),d:f<0.9},null,false); mol(cx+120,cy,s,-1,{x:60+120*(1-f),d:f<0.9},null,false);
      label(c,'50 : 50',cx,cy+100,THEME.gold,17); atom(cx+250,cy+100,18,'#8d2c1f','Br'); label(c,'Br⁻',cx+250,cy+132,THEME.ink,14); cap=tx('c.fast'); }
    label(c,'SN1 · '+(T<0.5?tx('c.slow'):tx('c.fast')),cx,350,THEME.vel,16);
  }
  label(c,cap,cx,32,THEME.ink,16);
  // relative rates for the four substrates (log scale)
  label(c,tx('c.rel'),787,36,THEME.ink,15); const bx=660, by=300, bh=200, grow=t>=999?1:clamp((t%7)/2,0,1);
  ['CH₃','1°','2°','3°'].forEach((s,k)=>{ const x=bx+k*70, h2=bh*H2[k]*grow, h1=bh*H1[k]*grow, on=k===r.i;
    c.fillStyle=THEME.force; c.globalAlpha=on||!r.sn1?1:0.45; c.fillRect(x,by-h2,24,h2); c.fillStyle=THEME.vel; c.globalAlpha=on||r.sn1?1:0.45; c.fillRect(x+28,by-h1,24,h1); c.globalAlpha=1;
    if(on){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.strokeRect(x-5,by-bh-8,62,bh+12); }
    c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.fillText(s,x+26,by+20); });
  c.fillStyle=THEME.force; c.fillRect(660,342,16,16); c.fillStyle=THEME.vel; c.fillRect(800,342,16,16); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='left'; c.fillText('SN2',682,351); c.fillText('SN1',822,351); c.textAlign='center';
  // cards
  const cards=[[tx('v.mech'),r.sn1?'SN1':'SN2'],[tx('v.k'),sci(r.k)],[tx('v.rate'),sci(r.rate)+' M s⁻¹'],[tx('v.stereo'),tx(r.sn1?'w.rac':'w.inv')]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 '+(i===3?18:24)+'px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const v={s:r.s,a:fmt(r.A),b:fmt(r.B),k:sci(r.k),r:sci(r.rate)};
  const cur=r.sn1?{from:true,q:tx('q1b',v),steps:['r = k[R–Br]',`${sci(r.k)} × ${fmt(r.A)} = ${sci(r.rate)}`],ans:tx('a.rate',{r:sci(r.rate)})}
                 :{from:true,q:tx('q1a',v),steps:['r = k[R–Br][OH⁻]',`${sci(r.k)} × ${fmt(r.A)} × ${fmt(r.B)} = ${sci(r.rate)}`],ans:tx('a.rate',{r:sci(r.rate)})};
  const r2=pick([2e-4,5e-4,1.2e-3,3e-3,6e-5]), f=pick([2,3,0.5]), g=pick([2,3,4]), fg=f*g;
  const q2={q:tx('q2',{r:sci(r2),f,g}),steps:[tx('s2a',{f,g,fg:fmt(fg)}),`${sci(r2)} × ${fmt(fg)} = ${sci(r2*fg)}`],ans:tx('a.rate',{r:sci(r2*fg)})};
  const k3=pick([2e-3,5e-3,1e-2,4e-3]), a3=pick([0.1,0.2,0.4,0.5]), r3=k3*a3;
  const q3={q:tx('q3',{k:sci(k3),a:a3}),steps:['r = k[R–Br]',`${sci(k3)} × ${a3} = ${sci(r3)}`,tx('s3b')],ans:tx('a3',{r:sci(r3)})};
  const k4=pick([6.93e-3,1.386e-2,3.465e-3,2.31e-2]), t4=0.693/k4;
  const q4={q:tx('q4',{k:sci(k4)}),steps:['t½ = 0.693 ÷ k',`0.693 ÷ ${sci(k4)} = ${fmt(t4)} s`],ans:tx('a4',{t:fmt(t4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, setS=i=>setP('s',SUBS[i],tx('p.s')+': '+SUBS[i]);
  if(x.has(q,KW.s3)) setS(3); else if(x.has(q,KW.s2)) setS(2); else if(x.has(q,KW.s1)) setS(1); else if(x.has(q,KW.s0)) setS(0);
  const conc=[]; nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ', a=after(x,n);
    if(/[a-zऀ-೿]/i.test(pre)||n.v<0||/^-/.test(a)){ if(!n.kind||n.kind==='angle') n.kind='used'; return; }
    if(n.kind==='angle'&&n.v>=1&&n.v<=3&&n.v%1===0){ setS(n.v); n.kind='used'; return; }
    if((n.kind==='length'&&n.u==='m')||(!n.kind&&(KW.molw||[]).some(w=>a.startsWith(w)))){ conc.push(n); n.kind='used'; } });
  if(conc[0]) setP('A',conc[0].v); if(conc[1]) setP('B',conc[1].v); },
tests:[
  ["en","SN2: 1-bromobutane to butan-1-ol, 1 M haloalkane and 1 M hydroxide","alcohol",{"s":"1° R–Br","A":1,"B":1}],
  ["en","nucleophilic substitution in drug synthesis: methyl bromide 0.1 M with 0.2 M nucleophile","drug",{"s":"CH₃–Br","A":0.1,"B":0.2}],
  ["en","SN2 inversion umbrella model: 2-bromobutane 0.5 M, OH- 1 M","model",{"s":"2° R–Br","A":0.5,"B":1}],
  ["en","SN1 rate vs substrate: tert-butyl bromide 0.2 M in water with 0.5 M hydroxide","tert",{"s":"3° R–Br","A":0.2,"B":0.5}],
  ["es","SN2 en la industria: 1-bromobutano a butan-1-ol, 1 mol/L y 1 mol/L de hidróxido","alcohol",{"s":"1° R–Br","A":1,"B":1}],
  ["es","SN1 velocidad según el sustrato: bromuro de terc-butilo 0.4 M y 0.5 M de hidróxido","tert",{"s":"3° R–Br","A":0.4,"B":0.5}],
  ["hi","SN2 विन्यास का प्रतिलोमन, छतरी मॉडल: 2-ब्रोमोब्यूटेन 0.5 M, हाइड्रॉक्साइड 1 M","model",{"s":"2° R–Br","A":0.5,"B":1}],
  ["hi","नाभिकरागी प्रतिस्थापन से औषधि संश्लेषण: मेथिल ब्रोमाइड 0.1 M, 0.2 M","drug",{"s":"CH₃–Br","A":0.1,"B":0.2}],
  ["te","SN1 తృతీయ బ్యూటైల్ బ్రోమైడ్ 0.2 M, హైడ్రాక్సైడ్ 0.5 M, క్రియాజనకం బట్టి రేటు","tert",{"s":"3° R–Br","A":0.2,"B":0.5}],
  ["te","SN2 పరిశ్రమలో ఆల్కహాల్ తయారీ: ప్రాథమిక బ్రోమైడ్ 1 M, హైడ్రాక్సైడ్ 1 M","alcohol",{"s":"1° R–Br","A":1,"B":1}],
  ["ta","கருக்கவர் பதிலீட்டு வினை மருந்து தயாரிப்பு: மெத்தில் புரோமைடு 0.1 M, 0.2 M","drug",{"s":"CH₃–Br","A":0.1,"B":0.2}],
  ["ta","SN2 குடை மாதிரி அமைப்பு தலைகீழாதல்: இரண்டாம்நிலை புரோமைடு 0.5 M, 1 M","model",{"s":"2° R–Br","A":0.5,"B":1}],
  ["kn","SN2 ಕೈಗಾರಿಕೆಯಲ್ಲಿ ಆಲ್ಕೋಹಾಲ್ ತಯಾರಿಕೆ: ಪ್ರಾಥಮಿಕ ಬ್ರೋಮೈಡ್ 1 M, ಹೈಡ್ರಾಕ್ಸೈಡ್ 1 M","alcohol",{"s":"1° R–Br","A":1,"B":1}],
  ["kn","SN1 ತೃತೀಯ ಬ್ಯೂಟೈಲ್ ಬ್ರೋಮೈಡ್ 0.2 M, 0.5 M, ವೇಗ ಹೋಲಿಕೆ","tert",{"s":"3° R–Br","A":0.2,"B":0.5}]
],
i18n:{
 en:{
   "sw.tiny":"(10⁻³ = one thousandth)","sw.nm0":"bromomethane ({chbr})","sw.nm1":"a 1° bromide (its carbon has 1 carbon neighbour)","sw.nm2":"a 2° bromide (2 carbon neighbours)","sw.nm3":"a 3° bromide (3 carbon neighbours: crowded)","sw.st_alcohol":"Factories turn haloalkanes into alcohols with hydroxide ({oh}).","sw.st_drug":"Drug chemists use this reaction to attach small groups to molecules.","sw.st_model":"A ball-and-stick model shows how this molecule flips over.","sw.st_tert":"A crowded haloalkane reacts in a different way.","sw.board":"Board: {nm} at {A} M, with {oh} at {B} M (M: moles per litre).","sw.idea":"In <b>substitution</b>, {oh} swaps in for Br. {oh} is pulled toward the carbon holding Br, which is slightly positive.","sw.sn2a":"This carbon is not too crowded, so {oh} pushes in from the <b>back</b> as Br leaves: <b>one step</b> ({sn2}), flipping the molecule like an umbrella. More carbon neighbours block the back, so {ch3} > 1° > 2° in speed.","sw.sn2b":"Speed = k × {A} × {B} = {rate} M per second, with k = {k}{tiny}. Both count: double the {oh} and it doubles to {r2}.","sw.try2":"Try it: change the {oh} slider and watch the rate change with it.","sw.sn1a":"Three groups crowd the carbon, so {oh} cannot get in from the back. Instead Br leaves first (slow), leaving a flat + carbon; then {oh} joins (fast): <b>two steps</b> ({sn1}).","sw.sn1b":"Speed = k × {A} = {rate} M per second, with k = {k}{tiny}. The {oh} amount does <b>not</b> count: it only joins in the fast second step.","sw.sn1c":"The flat carbon can be hit from either side, so you get a 50 : 50 mix of both shapes.","sw.try1":"Try it: move the {oh} slider: the rate stays the same. Then move the haloalkane slider.",
  "name":"Reaction Mechanisms: SN1 & SN2",
  "fsub":"nucleophilic substitution of haloalkanes: SN2 in one step with inversion, SN1 in two steps through a carbocation (M = mol/L)",
  "idea":"In a haloalkane the C–X bond is polar, so the carbon is δ+. A nucleophile (an electron-pair donor such as OH⁻) attacks it and the halide leaves. SN2 is one step: the nucleophile comes in from the back as the halide leaves, so rate = k[R–X][Nu⁻] and the molecule turns inside out like an umbrella (inversion). SN1 is two steps: the C–X bond breaks first (slow) to give a flat carbocation, which the nucleophile attacks from either side, so rate = k[R–X] and a chiral haloalkane gives a racemic mixture. CH₃–X and 1° prefer SN2; bulky 3° prefer SN1.",
  "p.s":"haloalkane (substrate)","p.A":"haloalkane [R–Br]","p.B":"nucleophile [OH⁻]",
  "ex.alcohol":"🏭 Making alcohols in industry","ex.drug":"💊 Building a drug molecule","ex.model":"☂️ Inversion: the umbrella model","ex.tert":"⏱️ Rate vs substrate (3°)",
  "v.mech":"mechanism","v.law":"rate law","v.k":"rate constant k","v.rate":"rate","v.stereo":"product shape",
  "w.inv":"inversion (Walden)","w.rac":"racemisation (50 : 50)",
  "t1a":"{s} → SN2 in one step: rate = k[R–Br][OH⁻] = {k} × {a} × {b} = {r} M s⁻¹.",
  "t1b":"{s} → SN1 in two steps: rate = k[R–Br] = {k} × {a} = {r} M s⁻¹. The {b} M of OH⁻ is not in the rate law.",
  "t2a":"Double [OH⁻] and the rate doubles to {r2} M s⁻¹: both species meet in the single step. Groups on the carbon block the back-side attack, so CH₃ > 1° > 2° ≫ 3°.",
  "t2b":"The slow step is C–Br breaking to give a flat 3° carbocation (half-life here {h} s). Alkyl groups push electrons in (+I effect, hyperconjugation) and stabilise it: 3° > 2° > 1° > CH₃.",
  "t3a":"Ask: why does an SN2 product have the opposite shape? (The nucleophile enters opposite the leaving group, so the other three groups flip like an umbrella in the wind: Walden inversion.)",
  "t3b":"Ask: why does a chiral 3° haloalkane give a 50 : 50 mixture? (The carbocation is flat, so the nucleophile attacks the top and bottom faces equally: racemisation.)",
  "t4.alcohol":"Industry makes alcohols from haloalkanes with aqueous hydroxide: 1-bromobutane gives butan-1-ol by SN2. With a 3° haloalkane and a strong base, elimination to an alkene competes.",
  "t4.drug":"Drug chemists often add a methyl group to an N or O atom by SN2 on a CH₃–X reagent: it is the fastest substrate because nothing blocks the back of the carbon. (General chemistry: this is done in licensed labs.)",
  "t4.model":"A ball-and-stick model of 2-bromobutane shows it: the three groups flip over like an umbrella, so (R)-2-bromobutane gives (S)-butan-2-ol.",
  "t4.tert":"Tert-butyl bromide reacts with water even without OH⁻: water itself is the nucleophile (solvolysis). Polar protic solvents such as water favour SN1 by stabilising the ions.",
  "c.slow":"step 1: slow","c.fast":"step 2: fast","c.one":"one step","c.ts":"transition state","c.cat":"flat carbocation","c.back":"back-side attack","c.inv":"umbrella flips","c.rel":"relative rate (log)",
  "q1a":"On the board: {s} reacts by SN2 with [R–Br] = {a} M and [OH⁻] = {b} M, k = {k} M⁻¹ s⁻¹. Find the rate.",
  "q1b":"On the board: {s} reacts by SN1 with [R–Br] = {a} M and [OH⁻] = {b} M, k = {k} s⁻¹. Find the rate.",
  "a.rate":"rate = {r} M s⁻¹",
  "q2":"An SN2 reaction runs at {r} M s⁻¹. [R–Br] is multiplied by {f} and [OH⁻] by {g}. What is the new rate?",
  "s2a":"rate ∝ [R–Br] × [OH⁻] → factor {f} × {g} = {fg}",
  "q3":"An SN1 reaction has k = {k} s⁻¹ and [R–Br] = {a} M. Find the rate. What happens if [OH⁻] is doubled?",
  "s3b":"OH⁻ is not in the rate law: doubling it changes nothing",
  "a3":"{r} M s⁻¹, unchanged",
  "q4":"An SN1 hydrolysis is first order with k = {k} s⁻¹. How long until half of the haloalkane has reacted?",
  "a4":"t½ ≈ {t} s"
 },
 es:{
   "sw.tiny":"(10⁻³ = una milésima)","sw.nm0":"bromometano ({chbr})","sw.nm1":"un bromuro 1° (su carbono tiene 1 carbono vecino)","sw.nm2":"un bromuro 2° (2 carbonos vecinos)","sw.nm3":"un bromuro 3° (3 carbonos vecinos: abarrotado)","sw.st_alcohol":"Las fábricas convierten haloalcanos en alcoholes con hidróxido ({oh}).","sw.st_drug":"Los químicos de medicamentos usan esta reacción para unir grupos pequeños a moléculas.","sw.st_model":"Un modelo de bolas y varillas muestra cómo se da la vuelta esta molécula.","sw.st_tert":"Un haloalcano abarrotado reacciona de otra manera.","sw.board":"Tablero: {nm} a {A} M, con {oh} a {B} M (M: moles por litro).","sw.idea":"En la <b>sustitución</b>, el {oh} ocupa el lugar del Br. El {oh} es atraído hacia el carbono que sujeta el Br, que es un poco positivo.","sw.sn2a":"Este carbono no está muy abarrotado, así que el {oh} entra por <b>detrás</b> mientras sale el Br: <b>un solo paso</b> ({sn2}), dando la vuelta a la molécula como un paraguas. Más carbonos vecinos tapan la parte de atrás, así que en velocidad {ch3} > 1° > 2°.","sw.sn2b":"Velocidad = k × {A} × {B} = {rate} M por segundo, con k = {k}{tiny}. Los dos cuentan: duplica el {oh} y se duplica a {r2}.","sw.try2":"Pruébalo: cambia el control de {oh} y mira cómo la velocidad cambia con él.","sw.sn1a":"Tres grupos abarrotan el carbono, así que el {oh} no puede entrar por detrás. En cambio, primero sale el Br (lento), dejando un carbono + plano; luego se une el {oh} (rápido): <b>dos pasos</b> ({sn1}).","sw.sn1b":"Velocidad = k × {A} = {rate} M por segundo, con k = {k}{tiny}. La cantidad de {oh} <b>no</b> cuenta: solo se une en el segundo paso, que es rápido.","sw.sn1c":"El carbono plano puede ser atacado por cualquiera de los dos lados, así que se obtiene una mezcla 50 : 50 de las dos formas.","sw.try1":"Pruébalo: mueve el control de {oh}: la velocidad sigue igual. Luego mueve el control del haloalcano.",
  "name":"Mecanismos de reacción: SN1 y SN2",
  "fsub":"sustitución nucleófila de haloalcanos: SN2 en un paso con inversión, SN1 en dos pasos a través de un carbocatión (M = mol/L)",
  "idea":"En un haloalcano el enlace C–X es polar, así que el carbono es δ+. Un nucleófilo (un donador de un par de electrones, como OH⁻) lo ataca y el haluro sale. La SN2 ocurre en un paso: el nucleófilo entra por detrás mientras sale el haluro, así que velocidad = k[R–X][Nu⁻] y la molécula se da la vuelta como un paraguas (inversión). La SN1 ocurre en dos pasos: primero se rompe el enlace C–X (lento) y queda un carbocatión plano, que el nucleófilo ataca por cualquier lado, así que velocidad = k[R–X] y un haloalcano quiral da una mezcla racémica. CH₃–X y 1° prefieren SN2; los 3°, voluminosos, prefieren SN1.",
  "p.s":"haloalcano (sustrato)","p.A":"haloalcano [R–Br]","p.B":"nucleófilo [OH⁻]",
  "ex.alcohol":"🏭 Fabricar alcoholes en la industria","ex.drug":"💊 Construir una molécula de fármaco","ex.model":"☂️ Inversión: el modelo del paraguas","ex.tert":"⏱️ Velocidad según el sustrato (3°)",
  "v.mech":"mecanismo","v.law":"ley de velocidad","v.k":"constante de velocidad k","v.rate":"velocidad","v.stereo":"forma del producto",
  "w.inv":"inversión (de Walden)","w.rac":"racemización (50 : 50)",
  "t1a":"{s} → SN2 en un paso: velocidad = k[R–Br][OH⁻] = {k} × {a} × {b} = {r} M s⁻¹.",
  "t1b":"{s} → SN1 en dos pasos: velocidad = k[R–Br] = {k} × {a} = {r} M s⁻¹. Los {b} M de OH⁻ no aparecen en la ley de velocidad.",
  "t2a":"Si se duplica [OH⁻], la velocidad se duplica a {r2} M s⁻¹: las dos especies se encuentran en el único paso. Los grupos del carbono tapan el ataque por detrás, así que CH₃ > 1° > 2° ≫ 3°.",
  "t2b":"El paso lento es la ruptura C–Br, que da un carbocatión 3° plano (aquí la vida media es {h} s). Los grupos alquilo empujan electrones (efecto +I, hiperconjugación) y lo estabilizan: 3° > 2° > 1° > CH₃.",
  "t3a":"Pregunta: ¿por qué el producto de una SN2 tiene la forma opuesta? (El nucleófilo entra por el lado contrario al grupo saliente, y los otros tres grupos se dan la vuelta como un paraguas con viento: inversión de Walden.)",
  "t3b":"Pregunta: ¿por qué un haloalcano 3° quiral da una mezcla 50 : 50? (El carbocatión es plano, así que el nucleófilo ataca por arriba y por abajo por igual: racemización.)",
  "t4.alcohol":"La industria obtiene alcoholes de haloalcanos con hidróxido acuoso: el 1-bromobutano da butan-1-ol por SN2. Con un haloalcano 3° y una base fuerte compite la eliminación, que da un alqueno.",
  "t4.drug":"En química de fármacos se añade a menudo un grupo metilo a un átomo de N u O por SN2 sobre un reactivo CH₃–X: es el sustrato más rápido porque nada tapa la parte trasera del carbono. (Química general: se hace en laboratorios autorizados.)",
  "t4.model":"Un modelo de bolas y varillas del 2-bromobutano lo muestra: los tres grupos se dan la vuelta como un paraguas, así que el (R)-2-bromobutano da (S)-butan-2-ol.",
  "t4.tert":"El bromuro de terc-butilo reacciona con agua incluso sin OH⁻: el agua misma es el nucleófilo (solvólisis). Los disolventes polares próticos como el agua favorecen la SN1 porque estabilizan los iones.",
  "c.slow":"paso 1: lento","c.fast":"paso 2: rápido","c.one":"un solo paso","c.ts":"estado de transición","c.cat":"carbocatión plano","c.back":"ataque por detrás","c.inv":"el paraguas se voltea","c.rel":"velocidad relativa (log)",
  "q1a":"En la pizarra: {s} reacciona por SN2 con [R–Br] = {a} M y [OH⁻] = {b} M, k = {k} M⁻¹ s⁻¹. Halla la velocidad.",
  "q1b":"En la pizarra: {s} reacciona por SN1 con [R–Br] = {a} M y [OH⁻] = {b} M, k = {k} s⁻¹. Halla la velocidad.",
  "a.rate":"velocidad = {r} M s⁻¹",
  "q2":"Una reacción SN2 va a {r} M s⁻¹. [R–Br] se multiplica por {f} y [OH⁻] por {g}. ¿Cuál es la nueva velocidad?",
  "s2a":"velocidad ∝ [R–Br] × [OH⁻] → factor {f} × {g} = {fg}",
  "q3":"Una reacción SN1 tiene k = {k} s⁻¹ y [R–Br] = {a} M. Halla la velocidad. ¿Qué pasa si se duplica [OH⁻]?",
  "s3b":"El OH⁻ no está en la ley de velocidad: duplicarlo no cambia nada",
  "a3":"{r} M s⁻¹, sin cambio",
  "q4":"Una hidrólisis SN1 es de primer orden con k = {k} s⁻¹. ¿Cuánto tarda en reaccionar la mitad del haloalcano?",
  "a4":"t½ ≈ {t} s"
 },
 hi:{
   "sw.tiny":"(10⁻³ = एक हज़ारवाँ भाग)","sw.nm0":"ब्रोमोमेथेन ({chbr})","sw.nm1":"1° ब्रोमाइड (उसके कार्बन का 1 कार्बन पड़ोसी)","sw.nm2":"2° ब्रोमाइड (2 कार्बन पड़ोसी)","sw.nm3":"3° ब्रोमाइड (3 कार्बन पड़ोसी: भीड़भाड़)","sw.st_alcohol":"कारखाने हाइड्रॉक्साइड ({oh}) से हैलोऐल्केन को ऐल्कोहॉल में बदलते हैं।","sw.st_drug":"दवा रसायनज्ञ अणुओं से छोटे समूह जोड़ने के लिए इस अभिक्रिया का उपयोग करते हैं।","sw.st_model":"गेंद-और-छड़ी मॉडल दिखाता है कि यह अणु कैसे उलटता है।","sw.st_tert":"भीड़भाड़ वाला हैलोऐल्केन अलग तरीके से अभिक्रिया करता है।","sw.board":"बोर्ड: {nm}, {A} M पर, {oh} {B} M पर (M: मोल प्रति लीटर)।","sw.idea":"<b>प्रतिस्थापन</b> में {oh}, Br की जगह ले लेता है। {oh} उस कार्बन की ओर खिंचता है जो Br पकड़े है और थोड़ा धनात्मक है।","sw.sn2a":"यह कार्बन ज़्यादा भीड़ वाला नहीं है, इसलिए Br के निकलते ही {oh} <b>पीछे</b> से घुसता है: <b>एक ही कदम</b> ({sn2}), अणु को छतरी की तरह उलटते हुए। ज़्यादा कार्बन पड़ोसी पीछे का रास्ता रोकते हैं, इसलिए चाल में {ch3} > 1° > 2°।","sw.sn2b":"चाल = k × {A} × {B} = {rate} M प्रति सेकंड, जहाँ k = {k}{tiny}। दोनों मायने रखते हैं: {oh} दोगुना करो तो यह दोगुना होकर {r2} हो जाती है।","sw.try2":"करके देखो: {oh} स्लाइडर बदलो और दर को उसके साथ बदलता देखो।","sw.sn1a":"तीन समूह कार्बन को घेरते हैं, इसलिए {oh} पीछे से नहीं घुस पाता। इसके बजाय पहले Br निकलता है (धीमा), एक चपटा + कार्बन छोड़कर; फिर {oh} जुड़ता है (तेज़): <b>दो कदम</b> ({sn1})।","sw.sn1b":"चाल = k × {A} = {rate} M प्रति सेकंड, जहाँ k = {k}{tiny}। {oh} की मात्रा मायने <b>नहीं</b> रखती: वह केवल तेज़ दूसरे कदम में जुड़ता है।","sw.sn1c":"चपटे कार्बन पर किसी भी ओर से हमला हो सकता है, इसलिए दोनों आकृतियों का 50 : 50 मिश्रण मिलता है।","sw.try1":"करके देखो: {oh} स्लाइडर हिलाओ: दर वही रहती है। फिर हैलोऐल्केन स्लाइडर हिलाओ।",
  "name":"अभिक्रिया की क्रियाविधि: SN1 और SN2",
  "fsub":"हैलोऐल्केन का नाभिकरागी प्रतिस्थापन: SN2 एक चरण में प्रतिलोमन के साथ, SN1 दो चरणों में कार्बधनायन द्वारा (M = मोल/लीटर)",
  "idea":"हैलोऐल्केन में C–X आबंध ध्रुवीय है, इसलिए कार्बन δ+ है। नाभिकरागी (OH⁻ जैसा इलेक्ट्रॉन-युग्म दाता) उस पर आक्रमण करता है और हैलाइड निकल जाता है। SN2 एक चरण में होती है: नाभिकरागी पीछे से आता है और उसी समय हैलाइड निकलता है, इसलिए वेग = k[R–X][Nu⁻] और अणु छतरी की तरह उलट जाता है (प्रतिलोमन)। SN1 दो चरणों में होती है: पहले C–X आबंध टूटता है (धीमा) और समतलीय कार्बधनायन बनता है, जिस पर नाभिकरागी किसी भी ओर से आक्रमण करता है, इसलिए वेग = k[R–X] और किरैल हैलोऐल्केन से रेसिमिक मिश्रण बनता है। CH₃–X और 1° SN2 पसंद करते हैं; भारी 3° SN1।",
  "p.s":"हैलोऐल्केन (क्रियाधार)","p.A":"हैलोऐल्केन [R–Br]","p.B":"नाभिकरागी [OH⁻]",
  "ex.alcohol":"🏭 उद्योग में ऐल्कोहॉल बनाना","ex.drug":"💊 औषधि का अणु बनाना","ex.model":"☂️ प्रतिलोमन: छतरी मॉडल","ex.tert":"⏱️ क्रियाधार के अनुसार वेग (3°)",
  "v.mech":"क्रियाविधि","v.law":"वेग नियम","v.k":"वेग स्थिरांक k","v.rate":"वेग","v.stereo":"उत्पाद की आकृति",
  "w.inv":"प्रतिलोमन (वाल्डेन)","w.rac":"रेसिमीकरण (50 : 50)",
  "t1a":"{s} → SN2 एक चरण में: वेग = k[R–Br][OH⁻] = {k} × {a} × {b} = {r} M s⁻¹।",
  "t1b":"{s} → SN1 दो चरणों में: वेग = k[R–Br] = {k} × {a} = {r} M s⁻¹। {b} M OH⁻ वेग नियम में नहीं है।",
  "t2a":"[OH⁻] दोगुना करें तो वेग भी दोगुना होकर {r2} M s⁻¹ हो जाता है: दोनों स्पीशीज़ एक ही चरण में मिलती हैं। कार्बन पर लगे समूह पीछे से आक्रमण रोकते हैं, इसलिए CH₃ > 1° > 2° ≫ 3°।",
  "t2b":"धीमा चरण C–Br का टूटना है, जिससे समतलीय 3° कार्बधनायन बनता है (यहाँ अर्धायु {h} s)। ऐल्किल समूह इलेक्ट्रॉन धकेलते हैं (+I प्रभाव, अतिसंयुग्मन) और उसे स्थायी बनाते हैं: 3° > 2° > 1° > CH₃।",
  "t3a":"पूछिए: SN2 के उत्पाद की आकृति उलटी क्यों होती है? (नाभिकरागी निर्गामी समूह के ठीक विपरीत ओर से आता है, इसलिए बाकी तीन समूह आँधी में छतरी की तरह उलट जाते हैं: वाल्डेन प्रतिलोमन।)",
  "t3b":"पूछिए: किरैल 3° हैलोऐल्केन से 50 : 50 मिश्रण क्यों बनता है? (कार्बधनायन समतलीय है, इसलिए नाभिकरागी ऊपर और नीचे दोनों ओर से बराबर आक्रमण करता है: रेसिमीकरण।)",
  "t4.alcohol":"उद्योग में जलीय हाइड्रॉक्साइड से हैलोऐल्केन को ऐल्कोहॉल में बदला जाता है: 1-ब्रोमोब्यूटेन SN2 से ब्यूटेन-1-ऑल देता है। 3° हैलोऐल्केन और प्रबल क्षार के साथ विलोपन (ऐल्कीन) भी होता है।",
  "t4.drug":"औषधि रसायनज्ञ अक्सर CH₃–X अभिकर्मक पर SN2 द्वारा N या O परमाणु पर मेथिल समूह जोड़ते हैं: यह सबसे तेज़ क्रियाधार है क्योंकि कार्बन के पीछे कोई रुकावट नहीं। (सामान्य रसायन: यह अनुमति-प्राप्त प्रयोगशालाओं में होता है।)",
  "t4.model":"2-ब्रोमोब्यूटेन का गेंद-छड़ मॉडल यह दिखाता है: तीनों समूह छतरी की तरह उलट जाते हैं, इसलिए (R)-2-ब्रोमोब्यूटेन से (S)-ब्यूटेन-2-ऑल बनता है।",
  "t4.tert":"तृतीयक ब्यूटिल ब्रोमाइड OH⁻ के बिना भी जल से अभिक्रिया करता है: जल स्वयं नाभिकरागी है (विलायक-अपघटन)। जल जैसे ध्रुवीय प्रोटिक विलायक आयनों को स्थायी करके SN1 में मदद करते हैं।",
  "c.slow":"चरण 1: धीमा","c.fast":"चरण 2: तेज़","c.one":"एक ही चरण","c.ts":"संक्रमण अवस्था","c.cat":"समतलीय कार्बधनायन","c.back":"पीछे से आक्रमण","c.inv":"छतरी उलटी","c.rel":"सापेक्ष वेग (लघुगणक)",
  "q1a":"बोर्ड पर: {s} SN2 से अभिक्रिया करता है, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} M⁻¹ s⁻¹। वेग ज्ञात कीजिए।",
  "q1b":"बोर्ड पर: {s} SN1 से अभिक्रिया करता है, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} s⁻¹। वेग ज्ञात कीजिए।",
  "a.rate":"वेग = {r} M s⁻¹",
  "q2":"एक SN2 अभिक्रिया का वेग {r} M s⁻¹ है। [R–Br] को {f} से और [OH⁻] को {g} से गुणा किया गया। नया वेग क्या है?",
  "s2a":"वेग ∝ [R–Br] × [OH⁻] → गुणक {f} × {g} = {fg}",
  "q3":"एक SN1 अभिक्रिया में k = {k} s⁻¹ और [R–Br] = {a} M है। वेग ज्ञात कीजिए। [OH⁻] दोगुना करने पर क्या होगा?",
  "s3b":"OH⁻ वेग नियम में नहीं है: दोगुना करने से कुछ नहीं बदलता",
  "a3":"{r} M s⁻¹, अपरिवर्तित",
  "q4":"एक SN1 जल-अपघटन प्रथम कोटि का है, k = {k} s⁻¹। आधा हैलोऐल्केन कितने समय में अभिक्रिया कर लेगा?",
  "a4":"t½ ≈ {t} s"
 },
 te:{
   "sw.tiny":"(10⁻³ = వెయ్యో వంతు)","sw.nm0":"బ్రోమోమీథేన్ ({chbr})","sw.nm1":"1° బ్రోమైడ్ (దాని కార్బన్‌కు 1 కార్బన్ పొరుగు)","sw.nm2":"2° బ్రోమైడ్ (2 కార్బన్ పొరుగులు)","sw.nm3":"3° బ్రోమైడ్ (3 కార్బన్ పొరుగులు: రద్దీ)","sw.st_alcohol":"కర్మాగారాలు హైడ్రాక్సైడ్ ({oh}) తో హాలోఆల్కేన్‌లను ఆల్కహాల్‌లుగా మారుస్తాయి.","sw.st_drug":"ఔషధ రసాయన శాస్త్రవేత్తలు అణువులకు చిన్న సమూహాలను జోడించడానికి ఈ చర్యను వాడతారు.","sw.st_model":"బంతి-కర్ర నమూనా ఈ అణువు ఎలా తిరగబడుతుందో చూపిస్తుంది.","sw.st_tert":"రద్దీగా ఉన్న హాలోఆల్కేన్ వేరే విధంగా చర్య జరుపుతుంది.","sw.board":"బోర్డు: {nm} {A} M వద్ద, {oh} {B} M వద్ద (M: లీటరుకు మోల్‌లు).","sw.idea":"<b>ప్రతిక్షేపణ</b> లో {oh}, Br స్థానంలోకి వస్తుంది. Br ను పట్టుకున్న, కొంచెం ధనాత్మకంగా ఉన్న కార్బన్ వైపు {oh} ఆకర్షించబడుతుంది.","sw.sn2a":"ఈ కార్బన్ అంత రద్దీగా లేదు, కాబట్టి Br వెళ్లిపోతుండగా {oh} <b>వెనుక</b> నుంచి దూరుతుంది: <b>ఒకే మెట్టు</b> ({sn2}), అణువును గొడుగులా తిరగేస్తూ. ఎక్కువ కార్బన్ పొరుగులు వెనుక దారిని అడ్డుకుంటాయి, కాబట్టి వేగంలో {ch3} > 1° > 2°.","sw.sn2b":"వేగం = k × {A} × {B} = సెకనుకు {rate} M, ఇక్కడ k = {k}{tiny}. రెండూ ముఖ్యమే: {oh} రెట్టింపు చేస్తే అది రెట్టింపై {r2} అవుతుంది.","sw.try2":"ప్రయత్నించు: {oh} స్లైడర్ మార్చు, రేటు దానితో పాటు మారడం చూడు.","sw.sn1a":"మూడు సమూహాలు కార్బన్‌ను చుట్టుముడతాయి, కాబట్టి {oh} వెనుక నుంచి దూరలేదు. బదులుగా ముందు Br వెళ్లిపోతుంది (నెమ్మది), చదునైన + కార్బన్‌ను వదిలి; తర్వాత {oh} చేరుతుంది (వేగం): <b>రెండు మెట్లు</b> ({sn1}).","sw.sn1b":"వేగం = k × {A} = సెకనుకు {rate} M, ఇక్కడ k = {k}{tiny}. {oh} పరిమాణం ముఖ్యం <b>కాదు</b>: అది వేగమైన రెండో మెట్టులో మాత్రమే చేరుతుంది.","sw.sn1c":"చదునైన కార్బన్‌ను ఏ వైపు నుంచైనా తాకవచ్చు, కాబట్టి రెండు ఆకారాల 50 : 50 మిశ్రమం వస్తుంది.","sw.try1":"ప్రయత్నించు: {oh} స్లైడర్ జరుపు: రేటు అలాగే ఉంటుంది. తర్వాత హాలోఆల్కేన్ స్లైడర్ జరుపు.",
  "name":"చర్యా విధానాలు: SN1, SN2",
  "fsub":"హాలోఆల్కేన్‌ల కేంద్రకాభిలాషి ప్రతిక్షేపణ: SN2 ఒకే దశలో విలోమనంతో, SN1 రెండు దశల్లో కార్బోకాటయాన్ ద్వారా (M = మోల్/లీటరు)",
  "idea":"హాలోఆల్కేన్‌లో C–X బంధం ధ్రువీయం, కాబట్టి కార్బన్ δ+. కేంద్రకాభిలాషి (OH⁻ లాంటి ఎలక్ట్రాన్ జంట దాత) దానిపై దాడి చేస్తుంది, హాలైడ్ బయటకు వెళ్తుంది. SN2 ఒకే దశ: కేంద్రకాభిలాషి వెనుక నుంచి వస్తూ ఉండగానే హాలైడ్ వెళ్తుంది, కాబట్టి రేటు = k[R–X][Nu⁻], అణువు గొడుగులా తిరగబడుతుంది (విలోమనం). SN1 రెండు దశలు: మొదట C–X బంధం తెగి (నెమ్మది) సమతల కార్బోకాటయాన్ ఏర్పడుతుంది, దానిపై కేంద్రకాభిలాషి ఏ వైపు నుంచైనా దాడి చేస్తుంది, కాబట్టి రేటు = k[R–X], కైరల్ హాలోఆల్కేన్ రెసిమిక్ మిశ్రమాన్ని ఇస్తుంది. CH₃–X, 1° లు SN2 ను; పెద్ద 3° లు SN1 ను ఇష్టపడతాయి.",
  "p.s":"హాలోఆల్కేన్ (క్రియాజనకం)","p.A":"హాలోఆల్కేన్ [R–Br]","p.B":"కేంద్రకాభిలాషి [OH⁻]",
  "ex.alcohol":"🏭 పరిశ్రమలో ఆల్కహాల్ తయారీ","ex.drug":"💊 ఔషధ అణువు నిర్మాణం","ex.model":"☂️ విలోమనం: గొడుగు నమూనా","ex.tert":"⏱️ క్రియాజనకం బట్టి రేటు (3°)",
  "v.mech":"చర్యా విధానం","v.law":"రేటు నియమం","v.k":"రేటు స్థిరాంకం k","v.rate":"రేటు","v.stereo":"ఉత్పన్నం ఆకారం",
  "w.inv":"విలోమనం (వాల్డెన్)","w.rac":"రెసిమీకరణం (50 : 50)",
  "t1a":"{s} → SN2 ఒకే దశలో: రేటు = k[R–Br][OH⁻] = {k} × {a} × {b} = {r} M s⁻¹.",
  "t1b":"{s} → SN1 రెండు దశల్లో: రేటు = k[R–Br] = {k} × {a} = {r} M s⁻¹. {b} M OH⁻ రేటు నియమంలో లేదు.",
  "t2a":"[OH⁻] రెట్టింపు చేస్తే రేటు కూడా రెట్టింపై {r2} M s⁻¹ అవుతుంది: రెండూ ఒకే దశలో కలుస్తాయి. కార్బన్‌పై ఉన్న సమూహాలు వెనుక దాడిని అడ్డుకుంటాయి, కాబట్టి CH₃ > 1° > 2° ≫ 3°.",
  "t2b":"నెమ్మదైన దశ C–Br తెగడం, దాంతో సమతల 3° కార్బోకాటయాన్ ఏర్పడుతుంది (ఇక్కడ అర్ధ జీవిత కాలం {h} s). ఆల్కైల్ సమూహాలు ఎలక్ట్రాన్లను నెడతాయి (+I ప్రభావం, అతిసంయుగ్మం), దాన్ని స్థిరపరుస్తాయి: 3° > 2° > 1° > CH₃.",
  "t3a":"అడగండి: SN2 ఉత్పన్నం ఆకారం ఎందుకు తిరగబడుతుంది? (కేంద్రకాభిలాషి వెడలిపోయే సమూహానికి ఎదురుగా ప్రవేశిస్తుంది, కాబట్టి మిగిలిన మూడు సమూహాలు గాలికి గొడుగులా తిరగబడతాయి: వాల్డెన్ విలోమనం.)",
  "t3b":"అడగండి: కైరల్ 3° హాలోఆల్కేన్ 50 : 50 మిశ్రమాన్ని ఎందుకు ఇస్తుంది? (కార్బోకాటయాన్ సమతలం, కాబట్టి కేంద్రకాభిలాషి పైనుంచీ కిందనుంచీ సమానంగా దాడి చేస్తుంది: రెసిమీకరణం.)",
  "t4.alcohol":"పరిశ్రమలో జల హైడ్రాక్సైడ్‌తో హాలోఆల్కేన్‌ల నుంచి ఆల్కహాల్‌లు తయారుచేస్తారు: 1-బ్రోమోబ్యూటేన్ SN2 ద్వారా బ్యూటేన్-1-ఆల్ ఇస్తుంది. 3° హాలోఆల్కేన్, బలమైన క్షారంతో విలోపనం (ఆల్కీన్) పోటీ పడుతుంది.",
  "t4.drug":"ఔషధ రసాయన శాస్త్రవేత్తలు తరచుగా CH₃–X కారకంపై SN2 ద్వారా N లేదా O పరమాణువుకు మిథైల్ సమూహం కలుపుతారు: కార్బన్ వెనుక అడ్డు లేనందున ఇదే వేగవంతమైన క్రియాజనకం. (సాధారణ రసాయనం: ఇది అనుమతి ఉన్న ప్రయోగశాలల్లో జరుగుతుంది.)",
  "t4.model":"2-బ్రోమోబ్యూటేన్ బంతి-కర్ర నమూనా దీన్ని చూపిస్తుంది: మూడు సమూహాలు గొడుగులా తిరగబడతాయి, కాబట్టి (R)-2-బ్రోమోబ్యూటేన్ నుంచి (S)-బ్యూటేన్-2-ఆల్ వస్తుంది.",
  "t4.tert":"తృతీయ బ్యూటైల్ బ్రోమైడ్ OH⁻ లేకపోయినా నీటితో చర్య జరుపుతుంది: నీరే కేంద్రకాభిలాషి (ద్రావణి విశ్లేషణ). నీటి లాంటి ధ్రువ ప్రోటిక్ ద్రావణులు అయాన్లను స్థిరపరిచి SN1 కు సహాయం చేస్తాయి.",
  "c.slow":"దశ 1: నెమ్మది","c.fast":"దశ 2: వేగం","c.one":"ఒకే దశ","c.ts":"పరివర్తన స్థితి","c.cat":"సమతల కార్బోకాటయాన్","c.back":"వెనుక నుంచి దాడి","c.inv":"గొడుగు తిరగబడింది","c.rel":"సాపేక్ష రేటు (సంవర్గమానం)",
  "q1a":"బోర్డుపై: {s} SN2 ద్వారా చర్య జరుపుతుంది, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} M⁻¹ s⁻¹. రేటు కనుగొనండి.",
  "q1b":"బోర్డుపై: {s} SN1 ద్వారా చర్య జరుపుతుంది, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} s⁻¹. రేటు కనుగొనండి.",
  "a.rate":"రేటు = {r} M s⁻¹",
  "q2":"ఒక SN2 చర్య రేటు {r} M s⁻¹. [R–Br] ను {f} తో, [OH⁻] ను {g} తో గుణించారు. కొత్త రేటు ఎంత?",
  "s2a":"రేటు ∝ [R–Br] × [OH⁻] → గుణకం {f} × {g} = {fg}",
  "q3":"ఒక SN1 చర్యలో k = {k} s⁻¹, [R–Br] = {a} M. రేటు కనుగొనండి. [OH⁻] రెట్టింపు చేస్తే ఏమవుతుంది?",
  "s3b":"OH⁻ రేటు నియమంలో లేదు: రెట్టింపు చేసినా ఏమీ మారదు",
  "a3":"{r} M s⁻¹, మారదు",
  "q4":"ఒక SN1 జలవిశ్లేషణ ప్రథమ క్రమం, k = {k} s⁻¹. సగం హాలోఆల్కేన్ చర్య జరపడానికి ఎంత సమయం పడుతుంది?",
  "a4":"t½ ≈ {t} s"
 },
 ta:{
   "sw.tiny":"(10⁻³ = ஆயிரத்தில் ஒரு பங்கு)","sw.nm0":"புரோமோமீத்தேன் ({chbr})","sw.nm1":"1° புரோமைடு (அதன் கார்பனுக்கு 1 கார்பன் அண்டை)","sw.nm2":"2° புரோமைடு (2 கார்பன் அண்டைகள்)","sw.nm3":"3° புரோமைடு (3 கார்பன் அண்டைகள்: நெரிசல்)","sw.st_alcohol":"தொழிற்சாலைகள் ஹைட்ராக்சைடு ({oh}) மூலம் ஹாலோஆல்கேன்களை ஆல்கஹால்களாக மாற்றுகின்றன.","sw.st_drug":"மருந்து வேதியியலாளர்கள் மூலக்கூறுகளுடன் சிறு தொகுதிகளை இணைக்க இந்த வினையைப் பயன்படுத்துகின்றனர்.","sw.st_model":"பந்து-குச்சி மாதிரி இந்த மூலக்கூறு எப்படிப் புரள்கிறது எனக் காட்டுகிறது.","sw.st_tert":"நெரிசலான ஹாலோஆல்கேன் வேறு வழியில் வினைபுரிகிறது.","sw.board":"பலகை: {nm} {A} M இல், {oh} {B} M இல் (M: லிட்டருக்கு மோல்).","sw.idea":"<b>பதிலீட்டில்</b> {oh}, Br இன் இடத்தைப் பிடிக்கிறது. Br ஐப் பிடித்துள்ள, சற்று நேர்மின் தன்மையுள்ள கார்பனை நோக்கி {oh} இழுக்கப்படுகிறது.","sw.sn2a":"இந்தக் கார்பன் அவ்வளவு நெரிசல் இல்லை, எனவே Br வெளியேறும்போது {oh} <b>பின்புறம்</b> இருந்து நுழைகிறது: <b>ஒரே படி</b> ({sn2}), மூலக்கூறைக் குடை போலப் புரட்டுகிறது. அதிக கார்பன் அண்டைகள் பின்புறத்தை அடைக்கின்றன, எனவே வேகத்தில் {ch3} > 1° > 2°.","sw.sn2b":"வேகம் = k × {A} × {B} = வினாடிக்கு {rate} M, இங்கு k = {k}{tiny}. இரண்டும் முக்கியம்: {oh} ஐ இரு மடங்காக்கினால் அது இரு மடங்காகி {r2} ஆகிறது.","sw.try2":"செய்து பார்: {oh} நகர்த்தியை மாற்றி, வீதம் அதனுடன் மாறுவதைப் பார்.","sw.sn1a":"மூன்று தொகுதிகள் கார்பனைச் சூழ்கின்றன, எனவே {oh} பின்புறம் நுழைய முடியாது. பதிலாக முதலில் Br வெளியேறுகிறது (மெதுவாக), தட்டையான + கார்பனை விட்டு; பிறகு {oh} இணைகிறது (வேகமாக): <b>இரண்டு படிகள்</b> ({sn1}).","sw.sn1b":"வேகம் = k × {A} = வினாடிக்கு {rate} M, இங்கு k = {k}{tiny}. {oh} அளவு முக்கியம் <b>இல்லை</b>: அது வேகமான இரண்டாம் படியில் மட்டுமே இணைகிறது.","sw.sn1c":"தட்டையான கார்பனை எந்தப் பக்கத்திலிருந்தும் தாக்கலாம், எனவே இரண்டு வடிவங்களின் 50 : 50 கலவை கிடைக்கிறது.","sw.try1":"செய்து பார்: {oh} நகர்த்தியை நகர்த்து: வீதம் மாறாது. பிறகு ஹாலோஆல்கேன் நகர்த்தியை நகர்த்து.",
  "name":"வினை வழிமுறைகள்: SN1, SN2",
  "fsub":"ஹேலோ ஆல்கேன்களின் கருக்கவர் பதிலீட்டு வினை: SN2 ஒரே படியில் தலைகீழாதலுடன், SN1 இரண்டு படிகளில் கார்பன் நேர் அயனி வழியாக (M = மோல்/லிட்டர்)",
  "idea":"ஹேலோ ஆல்கேனில் C–X பிணைப்பு முனைவுள்ளது, எனவே கார்பன் δ+. கருக்கவர் பொருள் (OH⁻ போன்ற எலக்ட்ரான் இரட்டை வழங்கி) அதைத் தாக்குகிறது, ஹேலைடு வெளியேறுகிறது. SN2 ஒரே படி: கருக்கவர் பின்புறமாக நுழையும்போதே ஹேலைடு வெளியேறுகிறது, எனவே வேகம் = k[R–X][Nu⁻], மூலக்கூறு குடைபோல் தலைகீழாகிறது. SN1 இரண்டு படிகள்: முதலில் C–X பிணைப்பு உடைந்து (மெதுவாக) தட்டையான கார்பன் நேர் அயனி உருவாகிறது, கருக்கவர் அதை எந்தப் பக்கத்திலிருந்தும் தாக்குகிறது, எனவே வேகம் = k[R–X], நாற்தொகுதிச் சமச்சீரற்ற ஹேலோ ஆல்கேன் ரெசிமிக் கலவையைத் தருகிறது. CH₃–X, 1° ஆகியவை SN2 ஐயும், பருமனான 3° SN1 ஐயும் விரும்புகின்றன.",
  "p.s":"ஹேலோ ஆல்கேன் (வினைபடு பொருள்)","p.A":"ஹேலோ ஆல்கேன் [R–Br]","p.B":"கருக்கவர் [OH⁻]",
  "ex.alcohol":"🏭 தொழிற்சாலையில் ஆல்கஹால் தயாரிப்பு","ex.drug":"💊 மருந்து மூலக்கூறு உருவாக்கம்","ex.model":"☂️ தலைகீழாதல்: குடை மாதிரி","ex.tert":"⏱️ வினைபடு பொருளைப் பொறுத்த வேகம் (3°)",
  "v.mech":"வழிமுறை","v.law":"வேக விதி","v.k":"வேக மாறிலி k","v.rate":"வேகம்","v.stereo":"விளைபொருளின் வடிவம்",
  "w.inv":"தலைகீழாதல் (வால்டன்)","w.rac":"ரெசிமிக் ஆதல் (50 : 50)",
  "t1a":"{s} → SN2 ஒரே படியில்: வேகம் = k[R–Br][OH⁻] = {k} × {a} × {b} = {r} M s⁻¹.",
  "t1b":"{s} → SN1 இரண்டு படிகளில்: வேகம் = k[R–Br] = {k} × {a} = {r} M s⁻¹. {b} M OH⁻ வேக விதியில் இல்லை.",
  "t2a":"[OH⁻] இரட்டித்தால் வேகமும் இரட்டித்து {r2} M s⁻¹ ஆகிறது: இரண்டும் ஒரே படியில் சந்திக்கின்றன. கார்பனில் உள்ள தொகுதிகள் பின்புறத் தாக்குதலைத் தடுக்கின்றன, எனவே CH₃ > 1° > 2° ≫ 3°.",
  "t2b":"மெதுவான படி C–Br உடைதல்; அது தட்டையான 3° கார்பன் நேர் அயனியைத் தருகிறது (இங்கு அரை ஆயுள் {h} s). ஆல்கைல் தொகுதிகள் எலக்ட்ரான்களைத் தள்ளி (+I விளைவு, மிகைஇணைவு) அதை நிலைப்படுத்துகின்றன: 3° > 2° > 1° > CH₃.",
  "t3a":"கேளுங்கள்: SN2 விளைபொருளின் வடிவம் ஏன் எதிர்மாறாக உள்ளது? (கருக்கவர் வெளியேறும் தொகுதிக்கு நேர் எதிரே நுழைகிறது, எனவே மற்ற மூன்று தொகுதிகளும் காற்றில் குடைபோல் புரள்கின்றன: வால்டன் தலைகீழாதல்.)",
  "t3b":"கேளுங்கள்: நாற்தொகுதிச் சமச்சீரற்ற 3° ஹேலோ ஆல்கேன் ஏன் 50 : 50 கலவையைத் தருகிறது? (கார்பன் நேர் அயனி தட்டையானது, எனவே கருக்கவர் மேலிருந்தும் கீழிருந்தும் சமமாகத் தாக்குகிறது: ரெசிமிக் ஆதல்.)",
  "t4.alcohol":"தொழிற்சாலைகளில் நீர்த்த ஹைட்ராக்சைடுடன் ஹேலோ ஆல்கேன்களிலிருந்து ஆல்கஹால்கள் தயாரிக்கப்படுகின்றன: 1-புரோமோபியூட்டேன் SN2 மூலம் பியூட்டேன்-1-ஆல் தருகிறது. 3° ஹேலோ ஆல்கேனும் வலிய காரமும் இருந்தால் நீக்க வினை (ஆல்கீன்) போட்டியிடுகிறது.",
  "t4.drug":"மருந்து வேதியியலாளர்கள் CH₃–X வினைப்பொருளில் SN2 மூலம் N அல்லது O அணுவுடன் மெத்தில் தொகுதியைச் சேர்க்கிறார்கள்: கார்பனின் பின்புறம் தடை இல்லாததால் இதுவே மிக வேகமானது. (பொது வேதியியல்: இது அனுமதி பெற்ற ஆய்வகங்களில் நடக்கிறது.)",
  "t4.model":"2-புரோமோபியூட்டேனின் பந்து-குச்சி மாதிரி இதைக் காட்டுகிறது: மூன்று தொகுதிகளும் குடைபோல் புரள்கின்றன, எனவே (R)-2-புரோமோபியூட்டேன் (S)-பியூட்டேன்-2-ஆல் தருகிறது.",
  "t4.tert":"மூன்றாம்நிலை பியூட்டைல் புரோமைடு OH⁻ இல்லாமலே நீருடன் வினைபுரிகிறது: நீரே கருக்கவர் (கரைப்பான் பகுப்பு). நீர் போன்ற முனைவுள்ள புரோட்டிக் கரைப்பான்கள் அயனிகளை நிலைப்படுத்தி SN1 க்கு உதவுகின்றன.",
  "c.slow":"படி 1: மெதுவாக","c.fast":"படி 2: வேகமாக","c.one":"ஒரே படி","c.ts":"இடைநிலை நிலை","c.cat":"தட்டையான நேர் அயனி","c.back":"பின்புறத் தாக்குதல்","c.inv":"குடை புரள்கிறது","c.rel":"ஒப்பு வேகம் (மடக்கை)",
  "q1a":"பலகையில்: {s} SN2 மூலம் வினைபுரிகிறது, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} M⁻¹ s⁻¹. வேகத்தைக் காண்க.",
  "q1b":"பலகையில்: {s} SN1 மூலம் வினைபுரிகிறது, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} s⁻¹. வேகத்தைக் காண்க.",
  "a.rate":"வேகம் = {r} M s⁻¹",
  "q2":"ஒரு SN2 வினையின் வேகம் {r} M s⁻¹. [R–Br] ஐ {f} ஆலும் [OH⁻] ஐ {g} ஆலும் பெருக்கினால் புதிய வேகம் என்ன?",
  "s2a":"வேகம் ∝ [R–Br] × [OH⁻] → காரணி {f} × {g} = {fg}",
  "q3":"ஒரு SN1 வினையில் k = {k} s⁻¹, [R–Br] = {a} M. வேகத்தைக் காண்க. [OH⁻] இரட்டித்தால் என்ன ஆகும்?",
  "s3b":"OH⁻ வேக விதியில் இல்லை: இரட்டித்தாலும் எதுவும் மாறாது",
  "a3":"{r} M s⁻¹, மாற்றமில்லை",
  "q4":"ஒரு SN1 நீராற்பகுப்பு முதல் வகை வினை, k = {k} s⁻¹. பாதி ஹேலோ ஆல்கேன் வினைபுரிய எவ்வளவு நேரம் ஆகும்?",
  "a4":"t½ ≈ {t} s"
 },
 kn:{
   "sw.tiny":"(10⁻³ = ಸಾವಿರದ ಒಂದು ಭಾಗ)","sw.nm0":"ಬ್ರೋಮೋಮೀಥೇನ್ ({chbr})","sw.nm1":"1° ಬ್ರೋಮೈಡ್ (ಅದರ ಕಾರ್ಬನ್‌ಗೆ 1 ಕಾರ್ಬನ್ ನೆರೆ)","sw.nm2":"2° ಬ್ರೋಮೈಡ್ (2 ಕಾರ್ಬನ್ ನೆರೆಗಳು)","sw.nm3":"3° ಬ್ರೋಮೈಡ್ (3 ಕಾರ್ಬನ್ ನೆರೆಗಳು: ಇಕ್ಕಟ್ಟು)","sw.st_alcohol":"ಕಾರ್ಖಾನೆಗಳು ಹೈಡ್ರಾಕ್ಸೈಡ್ ({oh}) ಬಳಸಿ ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳನ್ನು ಆಲ್ಕೋಹಾಲ್‌ಗಳಾಗಿ ಬದಲಿಸುತ್ತವೆ.","sw.st_drug":"ಔಷಧ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು ಅಣುಗಳಿಗೆ ಚಿಕ್ಕ ಗುಂಪುಗಳನ್ನು ಜೋಡಿಸಲು ಈ ಕ್ರಿಯೆಯನ್ನು ಬಳಸುತ್ತಾರೆ.","sw.st_model":"ಚೆಂಡು-ಕಡ್ಡಿ ಮಾದರಿ ಈ ಅಣು ಹೇಗೆ ತಿರುಗಿಬೀಳುತ್ತದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.","sw.st_tert":"ಇಕ್ಕಟ್ಟಾದ ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.","sw.board":"ಫಲಕ: {nm} {A} M ನಲ್ಲಿ, {oh} {B} M ನಲ್ಲಿ (M: ಲೀಟರ್‌ಗೆ ಮೋಲ್).","sw.idea":"<b>ಪ್ರತಿಸ್ಥಾಪನೆ</b>ಯಲ್ಲಿ {oh}, Br ನ ಜಾಗಕ್ಕೆ ಬರುತ್ತದೆ. Br ಹಿಡಿದಿರುವ, ಸ್ವಲ್ಪ ಧನಾತ್ಮಕ ಕಾರ್ಬನ್ ಕಡೆಗೆ {oh} ಆಕರ್ಷಿತವಾಗುತ್ತದೆ.","sw.sn2a":"ಈ ಕಾರ್ಬನ್ ಹೆಚ್ಚು ಇಕ್ಕಟ್ಟಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ Br ಹೊರಡುತ್ತಿದ್ದಂತೆ {oh} <b>ಹಿಂದಿನಿಂದ</b> ನುಗ್ಗುತ್ತದೆ: <b>ಒಂದೇ ಹಂತ</b> ({sn2}), ಅಣುವನ್ನು ಕೊಡೆಯಂತೆ ತಿರುಗಿಸುತ್ತಾ. ಹೆಚ್ಚು ಕಾರ್ಬನ್ ನೆರೆಗಳು ಹಿಂಭಾಗವನ್ನು ತಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ವೇಗದಲ್ಲಿ {ch3} > 1° > 2°.","sw.sn2b":"ವೇಗ = k × {A} × {B} = ಸೆಕೆಂಡಿಗೆ {rate} M, ಇಲ್ಲಿ k = {k}{tiny}. ಎರಡೂ ಮುಖ್ಯ: {oh} ಎರಡು ಪಟ್ಟು ಮಾಡಿದರೆ ಅದು ಎರಡು ಪಟ್ಟಾಗಿ {r2} ಆಗುತ್ತದೆ.","sw.try2":"ಮಾಡಿ ನೋಡು: {oh} ಸ್ಲೈಡರ್ ಬದಲಿಸು, ದರ ಅದರೊಂದಿಗೆ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.sn1a":"ಮೂರು ಗುಂಪುಗಳು ಕಾರ್ಬನ್ ಅನ್ನು ಸುತ್ತುವರಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ {oh} ಹಿಂದಿನಿಂದ ನುಗ್ಗಲಾರದು. ಬದಲಾಗಿ ಮೊದಲು Br ಹೊರಡುತ್ತದೆ (ನಿಧಾನ), ಚಪ್ಪಟೆ + ಕಾರ್ಬನ್ ಬಿಟ್ಟು; ನಂತರ {oh} ಸೇರುತ್ತದೆ (ವೇಗ): <b>ಎರಡು ಹಂತಗಳು</b> ({sn1}).","sw.sn1b":"ವೇಗ = k × {A} = ಸೆಕೆಂಡಿಗೆ {rate} M, ಇಲ್ಲಿ k = {k}{tiny}. {oh} ಪ್ರಮಾಣ ಮುಖ್ಯ <b>ಅಲ್ಲ</b>: ಅದು ವೇಗದ ಎರಡನೇ ಹಂತದಲ್ಲಿ ಮಾತ್ರ ಸೇರುತ್ತದೆ.","sw.sn1c":"ಚಪ್ಪಟೆ ಕಾರ್ಬನ್ ಅನ್ನು ಯಾವುದೇ ಬದಿಯಿಂದ ತಾಗಬಹುದು, ಆದ್ದರಿಂದ ಎರಡೂ ಆಕಾರಗಳ 50 : 50 ಮಿಶ್ರಣ ಸಿಗುತ್ತದೆ.","sw.try1":"ಮಾಡಿ ನೋಡು: {oh} ಸ್ಲೈಡರ್ ಸರಿಸು: ದರ ಅದೇ ಉಳಿಯುತ್ತದೆ. ನಂತರ ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ಸ್ಲೈಡರ್ ಸರಿಸು.",
  "name":"ಕ್ರಿಯಾ ವಿಧಾನಗಳು: SN1 ಮತ್ತು SN2",
  "fsub":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳ ನ್ಯೂಕ್ಲಿಯೊಫಿಲಿಕ್ ಪ್ರತಿಸ್ಥಾಪನೆ: SN2 ಒಂದೇ ಹಂತದಲ್ಲಿ ವಿಲೋಮನದೊಂದಿಗೆ, SN1 ಎರಡು ಹಂತಗಳಲ್ಲಿ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಮೂಲಕ (M = ಮೋಲ್/ಲೀಟರ್)",
  "idea":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ನಲ್ಲಿ C–X ಬಂಧ ಧ್ರುವೀಯ, ಆದ್ದರಿಂದ ಕಾರ್ಬನ್ δ+. ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ (OH⁻ ನಂತಹ ಎಲೆಕ್ಟ್ರಾನ್ ಜೋಡಿ ದಾನಿ) ಅದರ ಮೇಲೆ ದಾಳಿ ಮಾಡುತ್ತದೆ, ಹ್ಯಾಲೈಡ್ ಹೊರಹೋಗುತ್ತದೆ. SN2 ಒಂದೇ ಹಂತ: ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ ಹಿಂದಿನಿಂದ ಬರುತ್ತಿರುವಾಗಲೇ ಹ್ಯಾಲೈಡ್ ಹೊರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ದರ = k[R–X][Nu⁻], ಅಣು ಕೊಡೆಯಂತೆ ತಿರುಗುತ್ತದೆ (ವಿಲೋಮನ). SN1 ಎರಡು ಹಂತ: ಮೊದಲು C–X ಬಂಧ ಮುರಿದು (ನಿಧಾನ) ಸಮತಟ್ಟಾದ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಆಗುತ್ತದೆ, ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ ಅದನ್ನು ಯಾವುದೇ ಬದಿಯಿಂದ ದಾಳಿ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ದರ = k[R–X], ಕೈರಲ್ ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ರೆಸಿಮಿಕ್ ಮಿಶ್ರಣ ಕೊಡುತ್ತದೆ. CH₃–X ಮತ್ತು 1° SN2 ಅನ್ನು, ದೊಡ್ಡ 3° SN1 ಅನ್ನು ಇಷ್ಟಪಡುತ್ತವೆ.",
  "p.s":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್ (ಕ್ರಿಯಾಧಾರ)","p.A":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್ [R–Br]","p.B":"ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ [OH⁻]",
  "ex.alcohol":"🏭 ಕೈಗಾರಿಕೆಯಲ್ಲಿ ಆಲ್ಕೋಹಾಲ್ ತಯಾರಿಕೆ","ex.drug":"💊 ಔಷಧ ಅಣು ನಿರ್ಮಾಣ","ex.model":"☂️ ವಿಲೋಮನ: ಕೊಡೆ ಮಾದರಿ","ex.tert":"⏱️ ಕ್ರಿಯಾಧಾರದ ಪ್ರಕಾರ ದರ (3°)",
  "v.mech":"ಕ್ರಿಯಾ ವಿಧಾನ","v.law":"ದರ ನಿಯಮ","v.k":"ದರ ಸ್ಥಿರಾಂಕ k","v.rate":"ದರ","v.stereo":"ಉತ್ಪನ್ನದ ಆಕಾರ",
  "w.inv":"ವಿಲೋಮನ (ವಾಲ್ಡನ್)","w.rac":"ರೆಸಿಮೀಕರಣ (50 : 50)",
  "t1a":"{s} → SN2 ಒಂದೇ ಹಂತದಲ್ಲಿ: ದರ = k[R–Br][OH⁻] = {k} × {a} × {b} = {r} M s⁻¹.",
  "t1b":"{s} → SN1 ಎರಡು ಹಂತಗಳಲ್ಲಿ: ದರ = k[R–Br] = {k} × {a} = {r} M s⁻¹. {b} M OH⁻ ದರ ನಿಯಮದಲ್ಲಿ ಇಲ್ಲ.",
  "t2a":"[OH⁻] ಇಮ್ಮಡಿಯಾದರೆ ದರವೂ ಇಮ್ಮಡಿಯಾಗಿ {r2} M s⁻¹ ಆಗುತ್ತದೆ: ಎರಡೂ ಒಂದೇ ಹಂತದಲ್ಲಿ ಭೇಟಿಯಾಗುತ್ತವೆ. ಕಾರ್ಬನ್ ಮೇಲಿನ ಗುಂಪುಗಳು ಹಿಂಭಾಗದ ದಾಳಿಯನ್ನು ತಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ CH₃ > 1° > 2° ≫ 3°.",
  "t2b":"ನಿಧಾನ ಹಂತ C–Br ಮುರಿಯುವುದು; ಅದು ಸಮತಟ್ಟಾದ 3° ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಕೊಡುತ್ತದೆ (ಇಲ್ಲಿ ಅರ್ಧಾಯುಷ್ಯ {h} s). ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳಿ (+I ಪರಿಣಾಮ, ಅತಿಸಂಯುಗ್ಮನ) ಅದನ್ನು ಸ್ಥಿರಗೊಳಿಸುತ್ತವೆ: 3° > 2° > 1° > CH₃.",
  "t3a":"ಕೇಳಿ: SN2 ಉತ್ಪನ್ನದ ಆಕಾರ ಏಕೆ ತಿರುಗಿರುತ್ತದೆ? (ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ ಹೊರಹೋಗುವ ಗುಂಪಿನ ಎದುರು ಬದಿಯಿಂದ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಉಳಿದ ಮೂರು ಗುಂಪುಗಳು ಗಾಳಿಗೆ ಕೊಡೆಯಂತೆ ತಿರುಗುತ್ತವೆ: ವಾಲ್ಡನ್ ವಿಲೋಮನ.)",
  "t3b":"ಕೇಳಿ: ಕೈರಲ್ 3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್ 50 : 50 ಮಿಶ್ರಣ ಏಕೆ ಕೊಡುತ್ತದೆ? (ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಸಮತಟ್ಟು, ಆದ್ದರಿಂದ ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ ಮೇಲಿನಿಂದಲೂ ಕೆಳಗಿನಿಂದಲೂ ಸಮನಾಗಿ ದಾಳಿ ಮಾಡುತ್ತದೆ: ರೆಸಿಮೀಕರಣ.)",
  "t4.alcohol":"ಕೈಗಾರಿಕೆಯಲ್ಲಿ ಜಲೀಯ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ನಿಂದ ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳಿಂದ ಆಲ್ಕೋಹಾಲ್ ತಯಾರಿಸುತ್ತಾರೆ: 1-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್ SN2 ಮೂಲಕ ಬ್ಯೂಟೇನ್-1-ಆಲ್ ಕೊಡುತ್ತದೆ. 3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ಮತ್ತು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲದೊಂದಿಗೆ ನಿರಸನ (ಆಲ್ಕೀನ್) ಸ್ಪರ್ಧಿಸುತ್ತದೆ.",
  "t4.drug":"ಔಷಧ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು CH₃–X ಕಾರಕದ ಮೇಲೆ SN2 ಮೂಲಕ N ಅಥವಾ O ಪರಮಾಣುವಿಗೆ ಮೀಥೈಲ್ ಗುಂಪು ಸೇರಿಸುತ್ತಾರೆ: ಕಾರ್ಬನ್ ಹಿಂದೆ ಅಡ್ಡಿ ಇಲ್ಲದ ಕಾರಣ ಇದೇ ಅತಿ ವೇಗದ ಕ್ರಿಯಾಧಾರ. (ಸಾಮಾನ್ಯ ರಸಾಯನಶಾಸ್ತ್ರ: ಇದು ಅನುಮತಿ ಪಡೆದ ಪ್ರಯೋಗಾಲಯಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ.)",
  "t4.model":"2-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್‌ನ ಚೆಂಡು-ಕಡ್ಡಿ ಮಾದರಿ ಇದನ್ನು ತೋರಿಸುತ್ತದೆ: ಮೂರು ಗುಂಪುಗಳು ಕೊಡೆಯಂತೆ ತಿರುಗುತ್ತವೆ, ಆದ್ದರಿಂದ (R)-2-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್ (S)-ಬ್ಯೂಟೇನ್-2-ಆಲ್ ಕೊಡುತ್ತದೆ.",
  "t4.tert":"ತೃತೀಯ ಬ್ಯೂಟೈಲ್ ಬ್ರೋಮೈಡ್ OH⁻ ಇಲ್ಲದೆಯೂ ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ: ನೀರೇ ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ (ದ್ರಾವಕ ವಿಭಜನೆ). ನೀರಿನಂತಹ ಧ್ರುವೀಯ ಪ್ರೋಟಿಕ್ ದ್ರಾವಕಗಳು ಅಯಾನುಗಳನ್ನು ಸ್ಥಿರಗೊಳಿಸಿ SN1 ಗೆ ನೆರವಾಗುತ್ತವೆ.",
  "c.slow":"ಹಂತ 1: ನಿಧಾನ","c.fast":"ಹಂತ 2: ವೇಗ","c.one":"ಒಂದೇ ಹಂತ","c.ts":"ಸಂಕ್ರಮಣ ಸ್ಥಿತಿ","c.cat":"ಸಮತಟ್ಟು ಕ್ಯಾಟಯಾನ್","c.back":"ಹಿಂಭಾಗದ ದಾಳಿ","c.inv":"ಕೊಡೆ ತಿರುಗಿತು","c.rel":"ಸಾಪೇಕ್ಷ ದರ (ಲಘುಗಣಕ)",
  "q1a":"ಫಲಕದಲ್ಲಿ: {s} SN2 ಮೂಲಕ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} M⁻¹ s⁻¹. ದರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1b":"ಫಲಕದಲ್ಲಿ: {s} SN1 ಮೂಲಕ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ, [R–Br] = {a} M, [OH⁻] = {b} M, k = {k} s⁻¹. ದರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a.rate":"ದರ = {r} M s⁻¹",
  "q2":"ಒಂದು SN2 ಕ್ರಿಯೆಯ ದರ {r} M s⁻¹. [R–Br] ಅನ್ನು {f} ರಿಂದ, [OH⁻] ಅನ್ನು {g} ರಿಂದ ಗುಣಿಸಲಾಗಿದೆ. ಹೊಸ ದರ ಎಷ್ಟು?",
  "s2a":"ದರ ∝ [R–Br] × [OH⁻] → ಗುಣಕ {f} × {g} = {fg}",
  "q3":"ಒಂದು SN1 ಕ್ರಿಯೆಯಲ್ಲಿ k = {k} s⁻¹, [R–Br] = {a} M. ದರ ಕಂಡುಹಿಡಿಯಿರಿ. [OH⁻] ಇಮ್ಮಡಿಯಾದರೆ ಏನಾಗುತ್ತದೆ?",
  "s3b":"OH⁻ ದರ ನಿಯಮದಲ್ಲಿ ಇಲ್ಲ: ಇಮ್ಮಡಿ ಮಾಡಿದರೂ ಏನೂ ಬದಲಾಗದು",
  "a3":"{r} M s⁻¹, ಬದಲಾಗದು",
  "q4":"ಒಂದು SN1 ಜಲವಿಭಜನೆ ಪ್ರಥಮ ಕ್ರಮದ್ದು, k = {k} s⁻¹. ಅರ್ಧ ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ಕ್ರಿಯೆ ನಡೆಸಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "a4":"t½ ≈ {t} s"
 }
},
kw:{
  en:{law:["sn1","sn2","nucleophilic substitution","nucleophile","substitution mechanism","walden inversion","carbocation","leaving group","reaction mechanism"],
    ex:{alcohol:["1-bromobutane","butan-1-ol","butanol","alcohol plant","industrial alcohol","making alcohol"],drug:["drug synthesis","drug molecule","pharma","methylation","methyl bromide","bromomethane"],model:["umbrella","model kit","ball-and-stick","2-bromobutane","inversion"],tert:["tert-butyl","tertiary","rate vs substrate","2-bromo-2-methylpropane","solvolysis"]},
    param:{A:["haloalkane"],B:["nucleophile","hydroxide"]},snw:["sn1","sn2","nucleophil","carbocation","walden"],
    s0:["methyl bromide","bromomethane","ch3br","ch3-br","methyl halide","iodomethane"],s1:["primary","1-bromo","bromoethane","1-chloro"],s2:["secondary","2-bromobutane","2-chlorobutane","2-bromopropane"],s3:["tertiary","tert-","t-butyl","2-bromo-2-methyl"],molw:["mol/l","mol l","mol per"]},
  es:{law:["sustitución nucleófila","nucleófilo","mecanismo de sustitución","inversión de walden","carbocatión","grupo saliente","mecanismo de reacción"],
    ex:{alcohol:["1-bromobutano","butan-1-ol","butanol","la industria","alcohol industrial"],drug:["síntesis de fármacos","fármaco","metilación","bromuro de metilo","bromometano"],model:["paraguas","modelo de bolas","2-bromobutano","inversión"],tert:["terc-butilo","terciario","según el sustrato","solvólisis"]},
    param:{A:["haloalcano"],B:["nucleófilo","hidróxido"]},snw:["nucleófil","carbocati","walden"],
    s0:["bromuro de metilo","bromometano","yodometano","haluro de metilo"],s1:["primario","1-bromo","bromoetano"],s2:["secundario","2-bromobutano","2-bromopropano"],s3:["terciario","terc-","2-bromo-2-metil"],molw:["mol/l","mol por"]},
  hi:{law:["नाभिकरागी प्रतिस्थापन","नाभिकस्नेही","नाभिकरागी","कार्बधनायन","क्रियाविधि","निर्गामी समूह","वाल्डेन"],
    ex:{alcohol:["ऐल्कोहॉल बनाना","उद्योग","ब्यूटेन-1-ऑल","1-ब्रोमोब्यूटेन"],drug:["औषधि","दवा का अणु","मेथिल ब्रोमाइड","मेथिलन"],model:["छतरी","मॉडल","2-ब्रोमोब्यूटेन","प्रतिलोमन"],tert:["तृतीयक","टर्शियरी","क्रियाधार के अनुसार"]},
    param:{A:["हैलोऐल्केन"],B:["नाभिकरागी","हाइड्रॉक्साइड"]},snw:["नाभिकरागी","नाभिकस्नेही","कार्बधनायन","वाल्डेन"],
    s0:["मेथिल ब्रोमाइड","ब्रोमोमेथेन"],s1:["प्राथमिक","1-ब्रोमो"],s2:["द्वितीयक","2-ब्रोमोब्यूटेन"],s3:["तृतीयक","टर्शियरी"],molw:["मोल"]},
  te:{law:["కేంద్రకాభిలాషి ప్రతిక్షేపణ","కేంద్రకాభిలాషి","న్యూక్లియోఫిలిక్","కార్బోకాటయాన్","చర్యా విధానం","వాల్డెన్"],
    ex:{alcohol:["ఆల్కహాల్ తయారీ","పరిశ్రమ","బ్యూటేన్-1-ఆల్","1-బ్రోమోబ్యూటేన్"],drug:["ఔషధ","మందుల తయారీ","మిథైల్ బ్రోమైడ్"],model:["గొడుగు","నమూనా","2-బ్రోమోబ్యూటేన్","విలోమనం"],tert:["తృతీయ","బ్యూటైల్","క్రియాజనకం బట్టి"]},
    param:{A:["హాలోఆల్కేన్"],B:["కేంద్రకాభిలాషి","హైడ్రాక్సైడ్"]},snw:["కేంద్రకాభిలాషి","న్యూక్లియోఫిలిక్","కార్బోకాటయాన్","వాల్డెన్"],
    s0:["మిథైల్ బ్రోమైడ్","బ్రోమోమీథేన్"],s1:["ప్రాథమిక","1-బ్రోమో"],s2:["ద్వితీయ","2-బ్రోమోబ్యూటేన్"],s3:["తృతీయ"],molw:["మోల్"]},
  ta:{law:["கருக்கவர் பதிலீட்டு","கருக்கவர்","கார்பன் நேர் அயனி","வினை வழிமுறை","வெளியேறும் தொகுதி","வால்டன்"],
    ex:{alcohol:["ஆல்கஹால் தயாரிப்பு","தொழிற்சாலை","பியூட்டேன்-1-ஆல்","1-புரோமோபியூட்டேன்"],drug:["மருந்து தயாரிப்பு","மருந்து மூலக்கூறு","மெத்தில் புரோமைடு"],model:["குடை","மாதிரி","2-புரோமோபியூட்டேன்","தலைகீழாதல்"],tert:["மூன்றாம்நிலை","பியூட்டைல்","வேக ஒப்பீடு"]},
    param:{A:["ஹேலோ ஆல்கேன்"],B:["கருக்கவர்","ஹைட்ராக்சைடு"]},snw:["கருக்கவர்","கார்பன் நேர் அயனி","வால்டன்"],
    s0:["மெத்தில் புரோமைடு","புரோமோமீத்தேன்"],s1:["முதனிலை","1-புரோமோ"],s2:["இரண்டாம்நிலை","2-புரோமோபியூட்டேன்"],s3:["மூன்றாம்நிலை"],molw:["மோல்"]},
  kn:{law:["ನ್ಯೂಕ್ಲಿಯೊಫಿಲಿಕ್ ಪ್ರತಿಸ್ಥಾಪನೆ","ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್","ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್","ಕ್ರಿಯಾ ವಿಧಾನ","ವಾಲ್ಡನ್"],
    ex:{alcohol:["ಆಲ್ಕೋಹಾಲ್ ತಯಾರಿಕೆ","ಕೈಗಾರಿಕೆ","ಬ್ಯೂಟೇನ್-1-ಆಲ್","1-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್"],drug:["ಔಷಧ","ಮೀಥೈಲ್ ಬ್ರೋಮೈಡ್"],model:["ಕೊಡೆ","ಮಾದರಿ","2-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್","ವಿಲೋಮನ"],tert:["ತೃತೀಯ","ಬ್ಯೂಟೈಲ್","ವೇಗ ಹೋಲಿಕೆ"]},
    param:{A:["ಹ್ಯಾಲೋಆಲ್ಕೇನ್"],B:["ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್","ಹೈಡ್ರಾಕ್ಸೈಡ್"]},snw:["ನ್ಯೂಕ್ಲಿಯೊಫಿಲಿಕ್","ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್","ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್","ವಾಲ್ಡನ್"],
    s0:["ಮೀಥೈಲ್ ಬ್ರೋಮೈಡ್","ಬ್ರೋಮೋಮೀಥೇನ್"],s1:["ಪ್ರಾಥಮಿಕ","1-ಬ್ರೋಮೋ"],s2:["ದ್ವಿತೀಯ","2-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್"],s3:["ತೃತೀಯ"],molw:["ಮೋಲ್"]}
}
});
})(window.TB);
