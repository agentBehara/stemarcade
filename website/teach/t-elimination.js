// Elimination Reactions: E1, E2 & Saytzeff Rule — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='elimination', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps formulas such as KOH or CHBr from reading as English words in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
// substrates: formula, class, M (g/mol), Saytzeff alkene, other alkene (null: only one), Saytzeff share (textbook data), alkene M, SN product, its M
const SD=[
  ['CH₃–CHBr–CH₂–CH₃',2,137,'CH₃–CH=CH–CH₃','CH₂=CH–CH₂–CH₃',0.81,56,'CH₃–CH(OH)–CH₂–CH₃',74],
  ['CH₃–CHBr–(CH₂)₂–CH₃',2,151,'CH₃–CH=CH–CH₂–CH₃','CH₂=CH–(CH₂)₂–CH₃',0.81,70,'CH₃–CH(OH)–(CH₂)₂–CH₃',88],
  ['(CH₃)₂CBr–CH₂–CH₃',3,151,'(CH₃)₂C=CH–CH₃','CH₂=C(CH₃)–CH₂–CH₃',0.71,70,'(CH₃)₂C(OH)–CH₂–CH₃',88],
  ['(CH₃)₃C–Br',3,137,'(CH₃)₂C=CH₂',null,1,56,'(CH₃)₃C–OH',74],
  ['CH₃–CH₂–CH₂–Br',1,123,'CH₃–CH=CH₂',null,1,42,'CH₃–CH₂–CH₂–OH',60]];
const SUBS=SD.map(d=>F(d[0])), BASES=[F('KOH / C₂H₅OH'),F('KOH / H₂O')];
// teaching model: share of elimination at 20 °C by class (1°, 2°, 3°); heat pushes it up
const E0={alc:[0,0.3,0.8,0.95],aq:[0,0.03,0.2,0.35]};
const num=(v,d)=>isFinite(+v)?+v:d;
function info(p){ let i=SUBS.indexOf(p.s); if(i<0) i=0; const D=SD[i], alc=p.b!==BASES[1], T=clamp(num(p.T,25),20,100), m=clamp(num(p.m,10),1,100);
  const e0=(alc?E0.alc:E0.aq)[D[1]], e=clamp(e0+(1-e0)*0.5*(T-20)/80,0,1), sz=D[5], n=m/D[2];
  return {i,D,cls:D[1],alc,T,m,e,u:1-e,sz,n,M:D[2],Ma:D[6],nE:n*e,nS:n*e*sz,gS:n*e*sz*D[6],gH:n*e*(1-sz)*D[6],gU:n*(1-e)*D[8],
    e1:D[1]===3&&!alc,s:SUBS[i],b:alc?BASES[0]:BASES[1],maj:F(D[3]),min:D[4]?F(D[4]):null,sub:F(D[7])}; }
const me=r=>r.e1?'E1':'E2', ms=r=>r.cls===3?'SN1':'SN2';
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:63, short:"R–CH₂–CH₂X → R–CH=CH₂ + HX",
hint:["mass"],
route:[{re:'saytzeff|saytzev|zaitsev|zaytsev|elimination (reaction|mechanism)|β-elimin|beta.elimin|dehydrohalogen|\\be[12]\\b|e1 or e2|alcoholic koh|alc\\.? koh|ethanolic koh|substitution (vs\\.?|or|versus) elimination|eliminaci[oó]n|deshidrohalogen|koh alcoh[oó]lic', kw:'elw', s:18}],   // beats SN1/SN2 (carbocation, 2-bromobutane) and simultaneous equations (elimination method)
formula:'R–CH₂–CH₂–X + KOH → R–CH=CH₂ + KX + H₂O',
params:{ s:{l:'p.s',choice:SUBS}, b:{l:'p.b',choice:BASES}, T:{l:'p.T',u:'°C',min:20,max:100,step:5}, m:{l:'p.m',u:'g',min:1,max:100,step:0.1,kind:'mass'} },
examples:[
  {id:'lab',set:{s:SUBS[1],b:BASES[0],T:70,m:15.1}},
  {id:'tyre',set:{s:SUBS[3],b:BASES[0],T:60,m:13.7}},
  {id:'med',set:{s:SUBS[0],b:BASES[1],T:25,m:27.4}},
  {id:'fuel',set:{s:SUBS[2],b:BASES[0],T:80,m:30.2}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.mech'),me(r)+' / '+ms(r)],[tx('v.e'),fmt(r.e*100,0)+' %'],[tx('v.maj'),r.maj],[tx('v.mm'),fmt(r.gS)+' g'],[tx('v.sub'),r.sub+': '+fmt(r.gU)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], home={lab:[1,true],tyre:[3,true],med:[0,false],fuel:[2,true]}[ex.id]||[], at=home[0]===r.i&&home[1]===r.alc, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=['lab','tyre','med','fuel'].includes(ex.id)?S('st_'+ex.id):'', v={m:fmt(r.m),s:r.s,T:fmt(r.T),e:fmt(r.e*100,0),sb:100-Math.round(r.e*100),maj:r.maj,sz:fmt(r.sz*100,0),g:fmt(r.gS)};
  out.push((at?st+' ':'')+S(r.alc?'boardAlc':'boardWat',v));
  out.push(S('what'));
  out.push(S(r.e1?'shareE1':'shareE2',v));
  out.push(S(r.min?'two':'one',v));
  out.push(S('yield',v)+(r.e<0.005?' '+S('none'):''));
  if(ex.id==='lab') out.push(S('safe'));
  out.push(S(r.alc?'tryWat':'tryAlc'));
  return out; },
talk(p,r,ex){ const v={m:fmt(r.m),s:r.s,b:r.b,T:fmt(r.T),e:fmt(r.e*100,0),u:fmt(r.u*100,0),me:me(r),ms:ms(r),g:fmt(r.gS),a:r.maj,p:fmt(r.sz*100,0),h:r.min||''};
  return [tx('t1',v),r.min?tx('t2',v):tx('t2one',v),tx(r.e1?'t3.e1':'t3.e2'),tx('t4'),tx('t5.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=t>=999?1:clamp((t%8)/3,0,1), ph=t>=999?1:(t%6)/6;
  c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,420,370,14); c.fill(); rr(c,734,16,210,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the setting
  if(ex.id==='lab'){ c.fillStyle='#455a64'; rr(c,56,290,150,22,6); c.fill(); for(let k=0;k<3;k++){ c.fillStyle='rgba(255,112,67,'+(0.5+0.4*Math.sin(t*6+k))+')'; c.beginPath(); c.arc(100+k*30,284,7,0,7); c.fill(); }
    c.fillStyle='rgba(129,212,250,0.35)'; c.beginPath(); c.arc(131,230,52,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.stroke(); c.fillStyle='#90a4ae'; c.fillRect(124,90,14,90);
    c.fillStyle='#ffe082'; c.beginPath(); c.arc(131,240,38,0,Math.PI); c.fill();
    for(let k=0;k<5;k++){ const s=(t*0.7+k/5)%1; c.fillStyle='rgba(255,255,255,'+(0.8*(1-s))+')'; c.beginPath(); c.arc(112+k*10,268-s*60,3+2*s,0,7); c.fill(); }
    label(c,tx('c.lab'),131,350,THEME.ink,15); }
  else if(ex.id==='tyre'){ const a=t*1.5; c.strokeStyle='#263238'; c.lineWidth=16; c.beginPath(); c.arc(131,210,80,0,7); c.stroke(); c.strokeStyle='#ef6c00'; c.lineWidth=5; c.beginPath(); c.arc(131,210,70,0,7); c.stroke();
    c.strokeStyle='#90a4ae'; c.lineWidth=2; c.beginPath(); for(let k=0;k<12;k++){ c.moveTo(131,210); c.lineTo(131+66*Math.cos(a+k*0.5236),210+66*Math.sin(a+k*0.5236)); } c.stroke();
    c.fillStyle='#607d8b'; c.beginPath(); c.arc(131,210,9,0,7); c.fill(); label(c,tx('c.tyre'),131,350,THEME.ink,15); }
  else if(ex.id==='med'){ c.fillStyle='#fff'; rr(c,76,130,110,160,12); c.fill(); c.fillStyle='#1e88e5'; rr(c,70,110,122,30,8); c.fill(); c.fillStyle='#e3f2fd'; rr(c,88,180,86,60,6); c.fill();
    c.fillStyle='#1e88e5'; c.font='900 30px '+CF; c.fillText('+',131,211);
    for(let k=0;k<3;k++){ const y=150+((t*40+k*45)%130); c.fillStyle=k%2?'#e53935':'#fdd835'; rr(c,212,y,26,12,6); c.fill(); }
    label(c,tx('c.med'),131,350,THEME.ink,15); }
  else { c.fillStyle='#e53935'; rr(c,70,100,100,200,12); c.fill(); c.fillStyle='#263238'; rr(c,84,120,72,46,6); c.fill(); c.fillStyle='#69f0ae'; c.font='800 16px '+CF; c.fillText(fmt(r.gS),120,144,64);
    c.strokeStyle='#263238'; c.lineWidth=6; c.beginPath(); c.moveTo(170,150); c.quadraticCurveTo(220,160,214,250); c.stroke(); c.fillStyle='#455a64'; rr(c,204,246,20,36,4); c.fill();
    const s=(t*0.8)%1; c.fillStyle='rgba(255,214,0,'+(1-s)+')'; c.beginPath(); c.arc(214,290+s*40,5,0,7); c.fill(); label(c,tx('c.fuel'),131,350,THEME.ink,15); }
  // thermometer
  const th=(r.T-20)/80; c.fillStyle='#eceff1'; rr(c,252,80,16,200,8); c.fill(); c.fillStyle='#e53935'; c.fillRect(255,272-186*th,10,186*th+4); c.beginPath(); c.arc(260,286,12,0,7); c.fill();
  label(c,fmt(r.T)+' °C',240,44,THEME.fric,15);
  // the mechanism: Cα (with Br) and Cβ (with H); the base takes the β-H, Br⁻ leaves, C=C forms
  label(c,tx(r.e1?'c.t1':'c.t2'),510,40,THEME.ink,15); label(c,r.s,510,78,THEME.muted,15);
  const ax=465, bx=565, y=180, st=r.e1?(ph<0.35?0:ph<0.7?1:2):(ph<0.4?0:ph<0.7?1:2);
  const brOut=r.e1?ease(ph/0.35):ease((ph-0.4)/0.3), hOut=r.e1?ease((ph-0.35)/0.35):ease((ph-0.4)/0.3), baseIn=r.e1?ease((ph-0.35)/0.3):ease(ph/0.4);
  const bonded=st===2;
  c.strokeStyle=THEME.muted; c.lineWidth=5; c.beginPath(); c.moveTo(ax-70,y); c.lineTo(ax,y); c.moveTo(bx,y); c.lineTo(bx+70,y); c.stroke();
  c.strokeStyle=THEME.ink; c.lineWidth=5; c.beginPath(); c.moveTo(ax,y-(bonded?6:0)); c.lineTo(bx,y-(bonded?6:0)); if(bonded){ c.moveTo(ax,y+6); c.lineTo(bx,y+6); } c.stroke();
  const brY=y-62-brOut*60, hY=y+62+hOut*28, hX=bx+hOut*55;
  c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); if(brOut<0.15){ c.moveTo(ax,y); c.lineTo(ax,brY); } if(hOut<0.15){ c.moveTo(bx,y); c.lineTo(hX,hY); } c.stroke();
  const atom=(x,yy,txt,col,rad,tc)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,yy,rad,0,7); c.fill(); c.fillStyle=tc||'#fff'; c.font='800 15px '+CF; c.fillText(txt,x,yy+1); };
  atom(ax-70,y,'R','#78909c',16); atom(bx+70,y,'R′','#78909c',16);
  atom(ax,y,r.e1&&st>=1&&!bonded?'C⁺':'C','#455a64',22); atom(bx,y,'C','#455a64',22);
  atom(ax,brY,brOut>0.15?'Br⁻':'Br','#8d6e63',20); atom(hX,hY,'H','#eceff1',14,'#263238');
  const bx0=690, by0=300, tx0=bx+26, ty0=y+92; const ox=bx0+(tx0+hOut*55-bx0)*baseIn, oy=by0+(ty0-by0)*baseIn;
  atom(ox,oy,hOut>0.5?'H₂O':'OH⁻',hOut>0.5?'#29b6f6':'#e53935',20);
  c.font='800 14px '+CF; c.fillStyle=THEME.gold; c.fillText('α',ax-26,y-26); c.fillText('β',bx+26,y-26);
  if(st===1&&t<999){ c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); c.moveTo(ox-12,oy-14); c.quadraticCurveTo(bx+40,y+110,hX+6,hY+10); c.stroke(); c.beginPath(); c.moveTo(bx-8,y+30); c.quadraticCurveTo(515,y+40,515,y+8); c.stroke(); }
  label(c,tx(r.e1?['c.e1a','c.e1b','c.st2'][st]:['c.st0','c.st1','c.st2'][st]),510,362,THEME.vel,14);
  label(c,r.maj,510,318,THEME.gold,18);
  // products: Saytzeff alkene, other alkene, substitution product (teaching model)
  label(c,tx('c.prod'),839,40,THEME.ink,15);
  const bars=[[r.e*r.sz,THEME.good,'C=C ★'],[r.e*(1-r.sz),THEME.gold,'C=C'],[r.u,THEME.vel,'C–OH']];
  bars.forEach(([f,col,cap],i)=>{ const x=772+i*67, h=230*f*g; c.fillStyle=col; c.fillRect(x-22,320-h,44,h); c.strokeStyle=THEME.muted; c.lineWidth=1; c.strokeRect(x-22,90,44,230);
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(fmt(f*100,0)+' %',x,76,62); c.font='800 13px '+CF; c.fillText(cap,x,342,62); });
  // cards
  const cards=[[tx('v.mech'),me(r)+' / '+ms(r)],[tx('v.e'),fmt(r.e*100,0)+' %'],[tx('v.maj'),r.maj],[tx('v.mm'),fmt(r.gS)+' g']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===2?THEME.good:THEME.ink; c.font='900 '+(i===2?18:24)+'px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(r.m),s:r.s,b:r.b,T:fmt(r.T),e:fmt(r.e*100,0),p:fmt(r.sz*100,0),a:r.maj}),
    steps:[tx('s1a',{m:fmt(r.m),M:r.M,n:fmt(r.n,4)}),tx('s1b',{n:fmt(r.n,4),e:fmt(r.e,2),ne:fmt(r.nE,4),p:fmt(r.sz,2),ns:fmt(r.nS,4)}),`${fmt(r.nS,4)} × ${r.Ma} = ${fmt(r.gS)} g`],ans:tx('a1',{g:fmt(r.gS),a:r.maj})};
  const Z=pick([['CH₃–CHBr–CH₂–CH₃','CH₃–CH=CH–CH₃','CH₂=CH–CH₂–CH₃'],['CH₃–CHBr–(CH₂)₂–CH₃','CH₃–CH=CH–CH₂–CH₃','CH₂=CH–(CH₂)₂–CH₃'],
    ['(CH₃)₂CBr–CH₂–CH₃','(CH₃)₂C=CH–CH₃','CH₂=C(CH₃)–CH₂–CH₃'],['(CH₃)₂CH–CHBr–CH₃','(CH₃)₂C=CH–CH₃','(CH₃)₂CH–CH=CH₂'],['C₆H₅–CH₂–CHBr–CH₃','C₆H₅–CH=CH–CH₃','C₆H₅–CH₂–CH=CH₂']]);
  const q2={q:tx('q2',{s:F(Z[0])}),steps:[tx('s2a',{a:F(Z[1]),b:F(Z[2])}),tx('s2b',{a:F(Z[1])})],ans:F(Z[1])};
  const m3=pick([15.1,30.2,75.5,151]), n3=m3/151;
  const q3={q:tx('q3',{m:m3}),steps:[tx('s3a',{m:m3,n:fmt(n3,3)}),`${fmt(n3,3)} × 0.81 × 70 = ${fmt(n3*0.81*70)} g · ${fmt(n3,3)} × 0.19 × 70 = ${fmt(n3*0.19*70)} g`],ans:tx('a3',{a:fmt(n3*0.81*70),b:fmt(n3*0.19*70)})};
  const Y=pick([['CH₃–CH₂–CH₂–Br','KOH / H₂O','sn2','sub','CH₃–CH₂–CH₂–OH'],['CH₃–CHBr–CH₃','KOH / C₂H₅OH, 350 K','e2','el','CH₃–CH=CH₂'],['(CH₃)₃C–Br','KOH / C₂H₅OH, 350 K','e','el','(CH₃)₂C=CH₂'],
    ['(CH₃)₃C–Br','H₂O, 298 K','sn1','sub','(CH₃)₃C–OH'],['CH₃–Br','KOH / C₂H₅OH, 350 K','nob','sub','CH₃–O–C₂H₅']]);
  const q4={q:tx('q4',{s:F(Y[0]),r:F(Y[1])}),steps:[tx('s4.'+Y[2]),F(Y[0]+' → '+Y[4])],ans:tx('a4.'+Y[3])+': '+F(Y[4])};
  const f5=pick([2,3,4,0.5]);
  const q5={q:tx('q5',{f:f5}),steps:[tx('s5a',{f:f5}),tx('s5b')],ans:tx('a5',{f:f5})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW, setS=i=>setP('s',SUBS[i],tx('p.s')+': '+SUBS[i]);
  if(x.has(q,KW.s2)) setS(2); else if(x.has(q,KW.s3)) setS(3); else if(x.has(q,KW.s1)) setS(1); else if(x.has(q,KW.s4)) setS(4); else if(x.has(q,KW.s0)) setS(0);
  if(x.has(q,KW.aq)) setP('b',BASES[1],tx('p.b')+': '+BASES[1]); else if(x.has(q,KW.alc)) setP('b',BASES[0],tx('p.b')+': '+BASES[0]);
  nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ', a=after(x,n);
    if(/[a-zऀ-೿\-]/i.test(pre)||/^[-–]/.test(a)){ n.kind='used'; return; }
    if((KW.deg||[]).some(w=>a.startsWith(w))||/^°\s*c/.test(a)){ setP('T',n.v); n.kind='used'; return; }
    if(n.kind==='mass'){ setP('m',n.v*n.f*1000); return; }
    if(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',n.v); n.kind='used'; return; }
    if(n.kind==='angle'){ n.kind='used'; } }); },
tests:[
  ["en","Saytzeff rule lab demo: 15.1 g of 2-bromopentane with alcoholic KOH at 70 °C","lab",{"s":SUBS[1],"b":BASES[0],"T":70,"m":15.1}],
  ["en","elimination reaction for tyre tubes: 13.7 g tert-butyl bromide, alcoholic KOH, 60 °C","tyre",{"s":SUBS[3],"b":BASES[0],"T":60,"m":13.7}],
  ["en","substitution vs elimination in a medicine lab: 27.4 g 2-bromobutane with aqueous KOH at 25 °C","med",{"s":SUBS[0],"b":BASES[1],"T":25,"m":27.4}],
  ["en","E2 dehydrohalogenation of 2-bromo-2-methylbutane for petrol, 30.2 g at 80 °C","fuel",{"s":SUBS[2],"b":BASES[0],"T":80,"m":30.2}],
  ["es","regla de Saytzeff en el laboratorio: 15.1 g de 2-bromopentano con KOH alcohólico a 70 °C","lab",{"s":SUBS[1],"b":BASES[0],"T":70,"m":15.1}],
  ["es","reacción de eliminación para gasolina: 30.2 g de 2-bromo-2-metilbutano a 80 °C","fuel",{"s":SUBS[2],"b":BASES[0],"T":80,"m":30.2}],
  ["hi","सेत्ज़ेफ़ नियम प्रयोगशाला प्रदर्शन: 2-ब्रोमोपेन्टेन 15.1 ग्राम, ऐल्कोहॉली KOH, 70 डिग्री","lab",{"s":SUBS[1],"b":BASES[0],"T":70,"m":15.1}],
  ["hi","दवा प्रयोगशाला में विलोपन और प्रतिस्थापन: 2-ब्रोमोब्यूटेन 20 ग्राम, जलीय KOH, 25 डिग्री","med",{"s":SUBS[0],"b":BASES[1],"T":25,"m":20}],
  ["te","టైర్ ట్యూబుల కోసం విలోపన చర్య: తృతీయ బ్యూటైల్ బ్రోమైడ్ 13.7 గ్రాములు, 60 డిగ్రీలు","tyre",{"s":SUBS[3],"b":BASES[0],"T":60,"m":13.7}],
  ["te","సైట్జెఫ్ నియమం ప్రయోగశాల: 2-బ్రోమోపెంటేన్ 15.1 గ్రాములు, 70 డిగ్రీలు","lab",{"s":SUBS[1],"b":BASES[0],"T":70,"m":15.1}],
  ["ta","பெட்ரோலுக்கான நீக்கல் வினை: 2-புரோமோ-2-மெத்தில்பியூட்டேன் 30.2 கிராம், 80 டிகிரி","fuel",{"s":SUBS[2],"b":BASES[0],"T":80,"m":30.2}],
  ["ta","மருந்து ஆய்வகத்தில் நீக்கல் வினை: 2-புரோமோபியூட்டேன் 27.4 கிராம், நீர்க்கரைசல் KOH, 25 டிகிரி","med",{"s":SUBS[0],"b":BASES[1],"T":25,"m":27.4}],
  ["kn","ಟೈರ್ ಟ್ಯೂಬ್‌ಗಾಗಿ ನಿರ್ಮೂಲನ ಕ್ರಿಯೆ: ತೃತೀಯ ಬ್ಯೂಟೈಲ್ ಬ್ರೋಮೈಡ್ 20 ಗ್ರಾಂ, 60 ಡಿಗ್ರಿ","tyre",{"s":SUBS[3],"b":BASES[0],"T":60,"m":20}],
  ["kn","ಪೆಟ್ರೋಲ್‌ಗಾಗಿ ಸೈಟ್ಜೆಫ್ ನಿಯಮ: 2-ಬ್ರೋಮೋ-2-ಮೀಥೈಲ್‌ಬ್ಯೂಟೇನ್ 30.2 ಗ್ರಾಂ, 80 ಡಿಗ್ರಿ","fuel",{"s":SUBS[2],"b":BASES[0],"T":80,"m":30.2}]
],
i18n:fixI({
 en:{
   "sw.st_lab":"In a teacher demo, a bromine compound is heated with a strong base.","sw.st_tyre":"Factories need the alkene used to make rubber for tyre tubes.","sw.st_med":"A medicine lab wants an alcohol, but a side reaction gets in the way.","sw.st_fuel":"Branched alkenes help petrol burn smoothly.","sw.boardAlc":"Board: {m} g of {s}, with KOH dissolved in alcohol (strong base, little water), at {T} °C.","sw.boardWat":"Board: {m} g of {s}, with KOH dissolved in water, at {T} °C.","sw.what":"In <b>elimination</b>, the base pulls an H off one carbon while Br leaves the next, so a C=C <b>double bond</b> forms (an alkene). The rival path, <b>substitution</b>, swaps Br for OH.","sw.shareE1":"Alcohol, heat and crowded carbons favour elimination; water and cool favour substitution. In this teaching model about <b>{e} %</b> eliminates (E1: two steps) and {sb} % is substituted.","sw.shareE2":"Alcohol, heat and crowded carbons favour elimination; water and cool favour substitution. In this teaching model about <b>{e} %</b> eliminates (E2: one step) and {sb} % is substituted.","sw.two":"Two alkenes can form. The one with more groups around the double bond is more stable and wins (Saytzeff's rule): {maj}, {sz} % of the alkene.","sw.one":"Every H that can leave gives the same alkene, so only one forms: {maj}.","sw.yield":"From {m} g you get about <b>{g} g</b> of {maj} (lighter, since H and Br leave).","sw.none":"(Almost nothing: here substitution wins.)","sw.safe":"Safety: teacher demo in a fume cupboard; ethanol burns and KOH is corrosive.","sw.tryWat":"Try it: switch to KOH in water and watch the alkene share drop.","sw.tryAlc":"Try it: switch to KOH in alcohol and raise the temperature: more alkene.",
  "name":"Elimination Reactions: E1, E2 & Saytzeff Rule",
  "fsub":"a haloalkane loses HX: a base removes a β-hydrogen and X⁻ leaves, so a C=C double bond forms",
  "idea":"In an elimination (β-elimination or dehydrohalogenation) a haloalkane loses a hydrogen from the β-carbon and the halogen from the α-carbon, so a C=C double bond forms. When a molecule has different kinds of β-hydrogen, Saytzeff's rule says the more substituted alkene (more alkyl groups on the double-bond carbons) is the major product. E2 happens in one step with a strong base; E1 happens in two steps through a carbocation. Elimination competes with substitution: alcoholic KOH, heat and crowded 3° haloalkanes favour elimination, while aqueous KOH and 1° haloalkanes favour substitution.",
  "p.s":"haloalkane","p.b":"reagent","p.T":"temperature","p.m":"mass of haloalkane",
  "ex.lab":"🧪 Saytzeff rule: teacher's lab demo","ex.tyre":"🚲 Isobutylene for tyre tubes","ex.med":"💊 Medicine lab: a side reaction","ex.fuel":"⛽ Branched alkenes for petrol",
  "v.mech":"mechanism","v.e":"eliminated","v.maj":"major alkene","v.mm":"mass of major alkene","v.sub":"substitution product",
  "t1":"{m} g of {s} with {b} at {T} °C: in this teaching model about {e} % eliminates ({me}) and {u} % is substituted ({ms}), giving {g} g of {a}.",
  "t2":"Saytzeff rule: two kinds of β-hydrogen give two alkenes. The more substituted one, {a}, is more stable and major ({p} %); {h} is minor.",
  "t2one":"Here every β-hydrogen gives the same alkene, so only {a} forms: Saytzeff's rule has nothing to choose between.",
  "t3.e2":"E2 is one step: the base pulls off a β-hydrogen while Br⁻ leaves, so rate = k[R–X][base]. A strong base such as alcoholic KOH (ethoxide ion) drives it, even for 3° haloalkanes.",
  "t3.e1":"E1 is two steps: Br⁻ leaves first to give a flat 3° carbocation (slow, rate = k[R–X]), then water or a weak base removes a β-hydrogen (fast). The same carbocation also gives the SN1 alcohol.",
  "t4":"Ask: substitution or elimination? Alcoholic KOH (strong base, little water), heat and crowded 3° haloalkanes favour elimination; aqueous KOH, low temperature and 1° haloalkanes favour substitution. The board's percentages are a simple teaching model: real yields depend on exact conditions.",
  "t5.lab":"NCERT's example: 2-bromopentane with alcoholic KOH gives pent-2-ene (81 %) and pent-1-ene (19 %). It is a teacher's demonstration in a fume cupboard: ethanol is flammable and KOH is corrosive.",
  "t5.tyre":"2-Methylpropene (isobutylene) is polymerised with a little isoprene into butyl rubber, which holds air very well: it is used for tyre inner tubes and balls. Industry makes the alkene from petroleum.",
  "t5.med":"Medicine makers often want the substitution product (here butan-2-ol). They use aqueous base and keep the mixture cool, so the elimination side reaction stays small and less purification is needed.",
  "t5.fuel":"2-Methylbut-2-ene is a branched alkene found in petrol; branched molecules burn smoothly and resist knocking. Refineries make such alkenes by cracking, not from haloalkanes: the board shows the chemistry, not the factory route.",
  "c.lab":"teacher's demo","c.tyre":"butyl rubber tube","c.med":"medicine lab","c.fuel":"petrol pump","c.t2":"E2: one step","c.t1":"E1: two steps",
  "c.st0":"base reaches a β-H","c.st1":"C=C forms, Br⁻ leaves","c.st2":"alkene formed","c.e1a":"Br⁻ leaves first","c.e1b":"carbocation: base takes β-H","c.prod":"products",
  "q1":"On the board: {m} g of {s} with {b} at {T} °C. With {e} % elimination and {p} % of it as the Saytzeff alkene, what mass of {a} forms?",
  "s1a":"n = {m} ÷ {M} = {n} mol",
  "s1b":"eliminated: {n} × {e} = {ne} mol; Saytzeff alkene: × {p} = {ns} mol",
  "a1":"{g} g of {a}",
  "q2":"Which alkene is the major product when {s} is heated with alcoholic KOH?",
  "s2a":"Two kinds of β-hydrogen: removing them gives {a} or {b}.",
  "s2b":"Saytzeff rule: the alkene with more alkyl groups on its C=C carbons is more stable, so {a} is major.",
  "q3":"{m} g of 2-bromopentane is heated with alcoholic KOH and eliminates completely, giving pent-2-ene (81 %) and pent-1-ene (19 %). What mass of each forms? (C₅H₁₀ = 70 g/mol)",
  "s3a":"n = {m} ÷ 151 = {n} mol",
  "a3":"pent-2-ene {a} g, pent-1-ene {b} g",
  "q4":"Predict the main reaction: {s} with {r}.",
  "s4.sn2":"A 1° haloalkane with aqueous base: OH⁻ attacks the carbon from the back (SN2).",
  "s4.e2":"A 2° haloalkane with alcoholic KOH and heat: the strong base removes a β-hydrogen (E2).",
  "s4.e":"A 3° haloalkane is too crowded for SN2; the strong base in alcohol removes a β-hydrogen (elimination).",
  "s4.sn1":"A 3° haloalkane in water: Br⁻ leaves to give a carbocation and water adds (SN1); a little alkene also forms (E1).",
  "s4.nob":"CH₃–Br has no β-carbon, so it cannot eliminate: the ethoxide ion substitutes (an ether forms).",
  "a4.sub":"substitution","a4.el":"elimination",
  "q5":"The concentration of the base is multiplied by {f}. How does the rate change for an E2 and for an E1 reaction?",
  "s5a":"E2: rate = k[R–X][base], so the rate is multiplied by {f}.",
  "s5b":"E1: rate = k[R–X]; the base acts only in the fast second step, so the rate does not change.",
  "a5":"E2: × {f}; E1: no change"
 },
 es:{
   "sw.st_lab":"En una demostración del profesor, un compuesto de bromo se calienta con una base fuerte.","sw.st_tyre":"Las fábricas necesitan el alqueno que sirve para hacer goma para cámaras de neumático.","sw.st_med":"Un laboratorio de medicinas quiere un alcohol, pero una reacción secundaria estorba.","sw.st_fuel":"Los alquenos ramificados ayudan a que la gasolina arda suavemente.","sw.boardAlc":"Tablero: {m} g de {s}, con KOH disuelto en alcohol (base fuerte, poca agua), a {T} °C.","sw.boardWat":"Tablero: {m} g de {s}, con KOH disuelto en agua, a {T} °C.","sw.what":"En la <b>eliminación</b>, la base arranca un H de un carbono mientras el Br sale del siguiente, y se forma un <b>doble enlace</b> C=C (un alqueno). El camino rival, la <b>sustitución</b>, cambia el Br por OH.","sw.shareE1":"El alcohol, el calor y los carbonos apretados favorecen la eliminación; el agua y el frío favorecen la sustitución. En este modelo de clase, cerca del <b>{e} %</b> se elimina (E1: dos pasos) y el {sb} % se sustituye.","sw.shareE2":"El alcohol, el calor y los carbonos apretados favorecen la eliminación; el agua y el frío favorecen la sustitución. En este modelo de clase, cerca del <b>{e} %</b> se elimina (E2: un paso) y el {sb} % se sustituye.","sw.two":"Se pueden formar dos alquenos. El que tiene más grupos alrededor del doble enlace es más estable y gana (regla de Saytzeff): {maj}, el {sz} % del alqueno.","sw.one":"Cualquier H que salga da el mismo alqueno, así que solo se forma uno: {maj}.","sw.yield":"De {m} g sacas unos <b>{g} g</b> de {maj} (pesa menos, porque salen H y Br).","sw.none":"(Casi nada: aquí gana la sustitución.)","sw.safe":"Seguridad: demostración del profesor en una campana de gases; el etanol arde y el KOH es corrosivo.","sw.tryWat":"Pruébalo: cambia a KOH en agua y mira cómo baja la parte de alqueno.","sw.tryAlc":"Pruébalo: cambia a KOH en alcohol y sube la temperatura: más alqueno.",
  "name":"Reacciones de eliminación: E1, E2 y regla de Saytzeff",
  "fsub":"un haloalcano pierde HX: una base quita un hidrógeno β y sale X⁻, y se forma un doble enlace C=C",
  "idea":"En una eliminación (eliminación β o deshidrohalogenación) un haloalcano pierde un hidrógeno del carbono β y el halógeno del carbono α, y se forma un doble enlace C=C. Si la molécula tiene distintos hidrógenos β, la regla de Saytzeff dice que el alqueno más sustituido (más grupos alquilo en los carbonos del doble enlace) es el producto mayoritario. La E2 ocurre en un paso con una base fuerte; la E1, en dos pasos a través de un carbocatión. La eliminación compite con la sustitución: KOH alcohólico, calor y haloalcanos 3° impedidos favorecen la eliminación; KOH acuoso y haloalcanos 1° favorecen la sustitución.",
  "p.s":"haloalcano","p.b":"reactivo","p.T":"temperatura","p.m":"masa de haloalcano",
  "ex.lab":"🧪 Regla de Saytzeff: demostración del docente","ex.tyre":"🚲 Isobutileno para cámaras de neumático","ex.med":"💊 Laboratorio farmacéutico: reacción secundaria","ex.fuel":"⛽ Alquenos ramificados para gasolina",
  "v.mech":"mecanismo","v.e":"eliminado","v.maj":"alqueno mayoritario","v.mm":"masa del alqueno mayoritario","v.sub":"producto de sustitución",
  "t1":"{m} g de {s} con {b} a {T} °C: en este modelo escolar cerca del {e} % se elimina ({me}) y el {u} % se sustituye ({ms}), dando {g} g de {a}.",
  "t2":"Regla de Saytzeff: dos tipos de hidrógeno β dan dos alquenos. El más sustituido, {a}, es más estable y mayoritario ({p} %); {h} es minoritario.",
  "t2one":"Aquí todos los hidrógenos β dan el mismo alqueno, así que solo se forma {a}: la regla de Saytzeff no tiene entre qué elegir.",
  "t3.e2":"La E2 es un solo paso: la base arranca un hidrógeno β mientras sale el Br⁻, así que velocidad = k[R–X][base]. Una base fuerte como el KOH alcohólico (ion etóxido) la impulsa, incluso con haloalcanos 3°.",
  "t3.e1":"La E1 tiene dos pasos: primero sale el Br⁻ y queda un carbocatión 3° plano (lento, velocidad = k[R–X]); luego el agua o una base débil quita un hidrógeno β (rápido). El mismo carbocatión da también el alcohol SN1.",
  "t4":"Pregunta: ¿sustitución o eliminación? KOH alcohólico (base fuerte, poca agua), calor y haloalcanos 3° impedidos favorecen la eliminación; KOH acuoso, baja temperatura y haloalcanos 1° favorecen la sustitución. Los porcentajes del tablero son un modelo escolar sencillo: el rendimiento real depende de las condiciones.",
  "t5.lab":"Ejemplo del libro NCERT: el 2-bromopentano con KOH alcohólico da pent-2-eno (81 %) y pent-1-eno (19 %). Es una demostración del docente en campana extractora: el etanol es inflamable y el KOH es corrosivo.",
  "t5.tyre":"El 2-metilpropeno (isobutileno) se polimeriza con un poco de isopreno para dar caucho butílico, que retiene muy bien el aire: se usa en cámaras de neumático y balones. La industria obtiene el alqueno del petróleo.",
  "t5.med":"Los fabricantes de medicamentos suelen querer el producto de sustitución (aquí butan-2-ol). Usan base acuosa y mantienen la mezcla fría, para que la eliminación secundaria sea pequeña y haya que purificar menos.",
  "t5.fuel":"El 2-metilbut-2-eno es un alqueno ramificado presente en la gasolina; las moléculas ramificadas arden suavemente y resisten el picado. Las refinerías los obtienen por craqueo, no de haloalcanos: el tablero muestra la química, no la ruta industrial.",
  "c.lab":"demostración del docente","c.tyre":"cámara de caucho butílico","c.med":"laboratorio farmacéutico","c.fuel":"surtidor de gasolina","c.t2":"E2: un paso","c.t1":"E1: dos pasos",
  "c.st0":"la base llega a un H β","c.st1":"se forma C=C, sale Br⁻","c.st2":"alqueno formado","c.e1a":"primero sale Br⁻","c.e1b":"carbocatión: la base quita H β","c.prod":"productos",
  "q1":"En el tablero: {m} g de {s} con {b} a {T} °C. Con un {e} % de eliminación y el {p} % de ella como alqueno de Saytzeff, ¿qué masa de {a} se forma?",
  "s1a":"cantidad: n = {m} ÷ {M} = {n} mol",
  "s1b":"eliminado: {n} × {e} = {ne} mol; alqueno de Saytzeff: × {p} = {ns} mol",
  "a1":"{g} g de {a}",
  "q2":"¿Qué alqueno es el producto mayoritario al calentar {s} con KOH alcohólico?",
  "s2a":"Dos tipos de hidrógeno β: al quitarlos se forma {a} o {b}.",
  "s2b":"Regla de Saytzeff: el alqueno con más grupos alquilo en los carbonos del C=C es más estable, así que {a} es mayoritario.",
  "q3":"Se calientan {m} g de 2-bromopentano con KOH alcohólico y se eliminan por completo, dando pent-2-eno (81 %) y pent-1-eno (19 %). ¿Qué masa de cada uno se forma? (C₅H₁₀ = 70 g/mol)",
  "s3a":"cantidad: n = {m} ÷ 151 = {n} mol",
  "a3":"pent-2-eno {a} g, pent-1-eno {b} g",
  "q4":"Predice la reacción principal: {s} con {r}.",
  "s4.sn2":"Haloalcano 1° con base acuosa: el OH⁻ ataca el carbono por detrás (SN2).",
  "s4.e2":"Haloalcano 2° con KOH alcohólico y calor: la base fuerte quita un hidrógeno β (E2).",
  "s4.e":"Un haloalcano 3° está demasiado impedido para la SN2; la base fuerte en alcohol quita un hidrógeno β (eliminación).",
  "s4.sn1":"Haloalcano 3° en agua: sale Br⁻, queda un carbocatión y se une el agua (SN1); también se forma algo de alqueno (E1).",
  "s4.nob":"El CH₃–Br no tiene carbono β, así que no puede eliminar: el ion etóxido sustituye (se forma un éter).",
  "a4.sub":"sustitución","a4.el":"eliminación",
  "q5":"La concentración de la base se multiplica por {f}. ¿Cómo cambia la velocidad en una reacción E2 y en una E1?",
  "s5a":"E2: velocidad = k[R–X][base], así que se multiplica por {f}.",
  "s5b":"E1: velocidad = k[R–X]; la base actúa solo en el segundo paso, rápido, así que la velocidad no cambia.",
  "a5":"E2: × {f}; E1: sin cambio"
 },
 hi:{
   "sw.st_lab":"शिक्षक के प्रदर्शन में एक ब्रोमीन यौगिक को प्रबल क्षारक के साथ गरम किया जाता है।","sw.st_tyre":"कारखानों को वह ऐल्कीन चाहिए जिससे टायर की ट्यूब का रबर बनता है।","sw.st_med":"एक दवा प्रयोगशाला को ऐल्कोहॉल चाहिए, पर एक साइड अभिक्रिया बीच में आ जाती है।","sw.st_fuel":"शाखित ऐल्कीन पेट्रोल को आराम से जलने में मदद करते हैं।","sw.boardAlc":"बोर्ड: {s} का {m} g, ऐल्कोहॉल में घुले KOH के साथ (प्रबल क्षारक, कम पानी), {T} °C पर।","sw.boardWat":"बोर्ड: {s} का {m} g, पानी में घुले KOH के साथ, {T} °C पर।","sw.what":"<b>विलोपन</b> में क्षारक एक कार्बन से H खींच लेता है और अगले से Br निकल जाता है, इसलिए C=C <b>द्वि-आबंध</b> बनता है (एक ऐल्कीन)। दूसरा रास्ता, <b>प्रतिस्थापन</b>, Br की जगह OH लगा देता है।","sw.shareE1":"ऐल्कोहॉल, गरमी और भीड़ वाले कार्बन विलोपन के पक्ष में हैं; पानी और ठंडक प्रतिस्थापन के पक्ष में। इस शिक्षण मॉडल में लगभग <b>{e} %</b> का विलोपन होता है (E1: दो चरण) और {sb} % का प्रतिस्थापन।","sw.shareE2":"ऐल्कोहॉल, गरमी और भीड़ वाले कार्बन विलोपन के पक्ष में हैं; पानी और ठंडक प्रतिस्थापन के पक्ष में। इस शिक्षण मॉडल में लगभग <b>{e} %</b> का विलोपन होता है (E2: एक चरण) और {sb} % का प्रतिस्थापन।","sw.two":"दो ऐल्कीन बन सकते हैं। जिसके द्वि-आबंध के आसपास ज़्यादा समूह हों, वह ज़्यादा स्थायी है और जीतता है (सेत्ज़ेफ़ नियम): {maj}, ऐल्कीन का {sz} %।","sw.one":"जो भी H निकले, एक ही ऐल्कीन बनता है, इसलिए केवल एक बनता है: {maj}।","sw.yield":"{m} g से लगभग <b>{g} g</b> {maj} मिलता है (हल्का, क्योंकि H और Br निकल जाते हैं)।","sw.none":"(लगभग कुछ नहीं: यहाँ प्रतिस्थापन जीतता है।)","sw.safe":"सुरक्षा: धूम-कक्ष में शिक्षक का प्रदर्शन; एथेनॉल जलता है और KOH संक्षारक है।","sw.tryWat":"करके देखो: पानी में KOH पर बदलो और ऐल्कीन का हिस्सा घटते देखो।","sw.tryAlc":"करके देखो: ऐल्कोहॉल में KOH पर बदलो और तापमान बढ़ाओ: ज़्यादा ऐल्कीन।",
  "name":"विलोपन अभिक्रियाएँ: E1, E2 और सेत्ज़ेफ़ नियम",
  "fsub":"हैलोऐल्केन HX खोता है: क्षारक β-हाइड्रोजन हटाता है और X⁻ निकलता है, जिससे C=C द्वि-आबंध बनता है",
  "idea":"विलोपन (β-विलोपन या विहाइड्रोहैलोजनीकरण) में हैलोऐल्केन β-कार्बन से हाइड्रोजन और α-कार्बन से हैलोजन खोता है, जिससे C=C द्वि-आबंध बनता है। अणु में भिन्न प्रकार के β-हाइड्रोजन हों तो सेत्ज़ेफ़ नियम कहता है कि अधिक प्रतिस्थापित ऐल्कीन (द्वि-आबंध कार्बनों पर अधिक ऐल्किल समूह) मुख्य उत्पाद होता है। E2 प्रबल क्षारक के साथ एक चरण में होता है; E1 दो चरणों में, कार्बधनायन द्वारा। विलोपन और प्रतिस्थापन में प्रतिस्पर्धा है: ऐल्कोहॉली KOH, ऊष्मा और भीड़ वाले 3° हैलोऐल्केन विलोपन के पक्ष में; जलीय KOH और 1° हैलोऐल्केन प्रतिस्थापन के पक्ष में।",
  "p.s":"हैलोऐल्केन","p.b":"अभिकर्मक","p.T":"ताप","p.m":"हैलोऐल्केन का द्रव्यमान",
  "ex.lab":"🧪 सेत्ज़ेफ़ नियम: शिक्षक का प्रयोगशाला प्रदर्शन","ex.tyre":"🚲 टायर ट्यूब के लिए आइसोब्यूटिलीन","ex.med":"💊 दवा प्रयोगशाला: पार्श्व अभिक्रिया","ex.fuel":"⛽ पेट्रोल के लिए शाखित ऐल्कीन",
  "v.mech":"क्रियाविधि","v.e":"विलोपित","v.maj":"मुख्य ऐल्कीन","v.mm":"मुख्य ऐल्कीन का द्रव्यमान","v.sub":"प्रतिस्थापन उत्पाद",
  "t1":"{m} g {s}, {b} के साथ {T} °C पर: इस शिक्षण मॉडल में लगभग {e} % का विलोपन ({me}) और {u} % का प्रतिस्थापन ({ms}) होता है, और {g} g {a} बनता है।",
  "t2":"सेत्ज़ेफ़ नियम: दो प्रकार के β-हाइड्रोजन से दो ऐल्कीन बनते हैं। अधिक प्रतिस्थापित {a} अधिक स्थायी है और मुख्य ({p} %); {h} गौण है।",
  "t2one":"यहाँ हर β-हाइड्रोजन से एक ही ऐल्कीन बनता है, इसलिए केवल {a}: सेत्ज़ेफ़ नियम को चुनना ही नहीं पड़ता।",
  "t3.e2":"E2 एक चरण है: क्षारक β-हाइड्रोजन खींचता है और साथ ही Br⁻ निकलता है, इसलिए वेग = k[R–X][क्षारक]। ऐल्कोहॉली KOH (एथॉक्साइड आयन) जैसा प्रबल क्षारक इसे चलाता है, 3° हैलोऐल्केन में भी।",
  "t3.e1":"E1 दो चरण है: पहले Br⁻ निकलता है और समतल 3° कार्बधनायन बनता है (धीमा, वेग = k[R–X]), फिर जल या दुर्बल क्षारक β-हाइड्रोजन हटाता है (तेज़)। यही कार्बधनायन SN1 ऐल्कोहॉल भी देता है।",
  "t4":"पूछिए: प्रतिस्थापन या विलोपन? ऐल्कोहॉली KOH (प्रबल क्षारक, कम जल), ऊष्मा और भीड़ वाले 3° हैलोऐल्केन विलोपन के पक्ष में; जलीय KOH, कम ताप और 1° हैलोऐल्केन प्रतिस्थापन के पक्ष में। बोर्ड के प्रतिशत एक सरल शिक्षण मॉडल हैं: वास्तविक लब्धि परिस्थितियों पर निर्भर है।",
  "t5.lab":"एनसीईआरटी का उदाहरण: ऐल्कोहॉली KOH के साथ 2-ब्रोमोपेन्टेन से पेन्ट-2-ईन (81 %) और पेन्ट-1-ईन (19 %) बनते हैं। यह धूम-कक्ष में शिक्षक का प्रदर्शन है: एथेनॉल ज्वलनशील है और KOH संक्षारक।",
  "t5.tyre":"2-मेथिलप्रोपीन (आइसोब्यूटिलीन) थोड़े आइसोप्रीन के साथ बहुलकित होकर ब्यूटिल रबर बनता है, जो हवा को बहुत अच्छी तरह रोकता है: टायर की भीतरी ट्यूब और गेंदों में उपयोग। उद्योग यह ऐल्कीन पेट्रोलियम से बनाता है।",
  "t5.med":"दवा निर्माता प्रायः प्रतिस्थापन उत्पाद (यहाँ ब्यूटेन-2-ऑल) चाहते हैं। वे जलीय क्षारक लेते हैं और मिश्रण ठंडा रखते हैं, ताकि विलोपन की पार्श्व अभिक्रिया कम रहे और शोधन कम करना पड़े।",
  "t5.fuel":"2-मेथिलब्यूट-2-ईन पेट्रोल में पाया जाने वाला शाखित ऐल्कीन है; शाखित अणु सहज जलते हैं और अपस्फोटन रोकते हैं। रिफ़ाइनरी ऐसे ऐल्कीन भंजन से बनाती है, हैलोऐल्केन से नहीं: बोर्ड रसायन दिखाता है, कारखाने का मार्ग नहीं।",
  "c.lab":"शिक्षक का प्रदर्शन","c.tyre":"ब्यूटिल रबर ट्यूब","c.med":"दवा प्रयोगशाला","c.fuel":"पेट्रोल पंप","c.t2":"E2: एक चरण","c.t1":"E1: दो चरण",
  "c.st0":"क्षारक β-H तक पहुँचा","c.st1":"C=C बनता है, Br⁻ निकलता है","c.st2":"ऐल्कीन बना","c.e1a":"पहले Br⁻ निकलता है","c.e1b":"कार्बधनायन: क्षारक β-H लेता है","c.prod":"उत्पाद",
  "q1":"बोर्ड पर: {m} g {s}, {b} के साथ {T} °C पर। {e} % विलोपन और उसमें {p} % सेत्ज़ेफ़ ऐल्कीन हो तो कितना {a} बनेगा?",
  "s1a":"n = {m} ÷ {M} = {n} मोल",
  "s1b":"विलोपित: {n} × {e} = {ne} मोल; सेत्ज़ेफ़ ऐल्कीन: × {p} = {ns} मोल",
  "a1":"{g} g {a}",
  "q2":"{s} को ऐल्कोहॉली KOH के साथ गर्म करने पर मुख्य उत्पाद कौन-सा ऐल्कीन है?",
  "s2a":"दो प्रकार के β-हाइड्रोजन: उन्हें हटाने से {a} या {b} बनता है।",
  "s2b":"सेत्ज़ेफ़ नियम: जिस ऐल्कीन के C=C कार्बनों पर अधिक ऐल्किल समूह हों वह अधिक स्थायी है, इसलिए {a} मुख्य है।",
  "q3":"{m} g 2-ब्रोमोपेन्टेन को ऐल्कोहॉली KOH के साथ गर्म करने पर पूरा विलोपन होता है और पेन्ट-2-ईन (81 %) व पेन्ट-1-ईन (19 %) बनते हैं। प्रत्येक कितना बनता है? (C₅H₁₀ = 70 ग्राम/मोल)",
  "s3a":"n = {m} ÷ 151 = {n} मोल",
  "a3":"पेन्ट-2-ईन {a} g, पेन्ट-1-ईन {b} g",
  "q4":"मुख्य अभिक्रिया बताइए: {s} और {r}।",
  "s4.sn2":"1° हैलोऐल्केन और जलीय क्षारक: OH⁻ कार्बन पर पीछे से आक्रमण करता है (SN2)।",
  "s4.e2":"2° हैलोऐल्केन, ऐल्कोहॉली KOH और ऊष्मा: प्रबल क्षारक β-हाइड्रोजन हटाता है (E2)।",
  "s4.e":"3° हैलोऐल्केन SN2 के लिए बहुत भीड़ वाला है; ऐल्कोहॉल में प्रबल क्षारक β-हाइड्रोजन हटाता है (विलोपन)।",
  "s4.sn1":"जल में 3° हैलोऐल्केन: Br⁻ निकलकर कार्बधनायन बनता है और जल जुड़ता है (SN1); थोड़ा ऐल्कीन भी बनता है (E1)।",
  "s4.nob":"CH₃–Br में β-कार्बन नहीं, इसलिए विलोपन संभव नहीं: एथॉक्साइड आयन प्रतिस्थापन करता है (ईथर बनता है)।",
  "a4.sub":"प्रतिस्थापन","a4.el":"विलोपन",
  "q5":"क्षारक की सांद्रता {f} गुना की जाती है। E2 और E1 अभिक्रिया का वेग कैसे बदलेगा?",
  "s5a":"E2: वेग = k[R–X][क्षारक], इसलिए वेग {f} गुना।",
  "s5b":"E1: वेग = k[R–X]; क्षारक केवल तेज़ दूसरे चरण में काम करता है, इसलिए वेग नहीं बदलता।",
  "a5":"E2: × {f}; E1: कोई परिवर्तन नहीं"
 },
 te:{
   "sw.st_lab":"ఉపాధ్యాయుల ప్రదర్శనలో, ఒక బ్రోమిన్ సమ్మేళనాన్ని బలమైన క్షారంతో వేడి చేస్తారు.","sw.st_tyre":"టైరు ట్యూబుల రబ్బరు తయారీకి వాడే ఆల్కీన్ కర్మాగారాలకు కావాలి.","sw.st_med":"ఒక మందుల ప్రయోగశాలకు ఆల్కహాల్ కావాలి, కానీ ఒక పక్క చర్య అడ్డు వస్తుంది.","sw.st_fuel":"శాఖలున్న ఆల్కీన్లు పెట్రోల్ సాఫీగా మండటానికి సాయపడతాయి.","sw.boardAlc":"బోర్డు: {s}, బరువు {m} g; ఆల్కహాల్‌లో కరిగిన KOH (బలమైన క్షారం, తక్కువ నీరు); ఉష్ణోగ్రత {T} °C.","sw.boardWat":"బోర్డు: {s}, బరువు {m} g; నీటిలో కరిగిన KOH; ఉష్ణోగ్రత {T} °C.","sw.what":"<b>విలోపనం</b> చర్యలో క్షారం ఒక కార్బన్ నుంచి H ను లాగుతుంది, పక్క కార్బన్ నుంచి Br వెళ్లిపోతుంది, కాబట్టి C=C <b>ద్విబంధం</b> ఏర్పడుతుంది (ఒక ఆల్కీన్). పోటీ మార్గం <b>ప్రతిక్షేపణ</b>, Br స్థానంలో OH ను పెడుతుంది.","sw.shareE1":"ఆల్కహాల్, వేడి, రద్దీగా ఉన్న కార్బన్లు విలోపనానికి అనుకూలం; నీరు, చల్లదనం ప్రతిక్షేపణకు అనుకూలం. ఈ బోధనా నమూనాలో సుమారు <b>{e} %</b> విలోపనం చెందుతుంది (E1: రెండు దశలు), {sb} % ప్రతిక్షేపణ చెందుతుంది.","sw.shareE2":"ఆల్కహాల్, వేడి, రద్దీగా ఉన్న కార్బన్లు విలోపనానికి అనుకూలం; నీరు, చల్లదనం ప్రతిక్షేపణకు అనుకూలం. ఈ బోధనా నమూనాలో సుమారు <b>{e} %</b> విలోపనం చెందుతుంది (E2: ఒకే దశ), {sb} % ప్రతిక్షేపణ చెందుతుంది.","sw.two":"రెండు ఆల్కీన్లు ఏర్పడవచ్చు. ద్విబంధం చుట్టూ ఎక్కువ సమూహాలు ఉన్నది ఎక్కువ స్థిరమైనది, అదే గెలుస్తుంది (సైట్జెఫ్ నియమం): {maj}, ఆల్కీన్‌లో {sz} %.","sw.one":"ఏ H వెళ్లినా అదే ఆల్కీన్ వస్తుంది, కాబట్టి ఒక్కటే ఏర్పడుతుంది: {maj}.","sw.yield":"{m} g నుంచి సుమారు <b>{g} g</b> వస్తుంది: {maj} (బరువు తక్కువ, ఎందుకంటే H, Br వెళ్లిపోతాయి).","sw.none":"(దాదాపు ఏమీ లేదు: ఇక్కడ ప్రతిక్షేపణ గెలుస్తుంది.)","sw.safe":"భద్రత: ఇది పొగ గూడులో ఉపాధ్యాయుల ప్రదర్శన మాత్రమే; ఇథనాల్ మండుతుంది, KOH క్షయకారి.","sw.tryWat":"ప్రయత్నించు: నీటిలో KOH కి మార్చి, ఆల్కీన్ వాటా తగ్గడం చూడు.","sw.tryAlc":"ప్రయత్నించు: ఆల్కహాల్‌లో KOH కి మార్చి ఉష్ణోగ్రత పెంచు: ఆల్కీన్ ఎక్కువ.",
  "name":"విలోపన చర్యలు: E1, E2, సైట్జెఫ్ నియమం",
  "fsub":"హాలోఆల్కేన్ HX ను కోల్పోతుంది: క్షారం β-హైడ్రోజన్‌ను తొలగిస్తుంది, X⁻ వెళ్లిపోతుంది, C=C ద్విబంధం ఏర్పడుతుంది",
  "idea":"విలోపనంలో (β-విలోపనం లేదా డీహైడ్రోహాలోజనీకరణం) హాలోఆల్కేన్ β-కార్బన్ నుండి హైడ్రోజన్‌ను, α-కార్బన్ నుండి హాలోజన్‌ను కోల్పోయి C=C ద్విబంధాన్ని ఏర్పరుస్తుంది. అణువులో వేర్వేరు β-హైడ్రోజన్‌లు ఉంటే, ఎక్కువ ప్రతిక్షేపిత ఆల్కీన్ (ద్విబంధ కార్బన్‌లపై ఎక్కువ ఆల్కైల్ సమూహాలు) ప్రధాన ఉత్పన్నం అని సైట్జెఫ్ నియమం చెబుతుంది. E2 బలమైన క్షారంతో ఒకే దశలో జరుగుతుంది; E1 కార్బోకాటయాన్ ద్వారా రెండు దశల్లో. విలోపనం, ప్రతిక్షేపణ పోటీపడతాయి: ఆల్కహాలిక్ KOH, వేడి, రద్దీ గల 3° హాలోఆల్కేన్‌లు విలోపనానికి; జల KOH, 1° హాలోఆల్కేన్‌లు ప్రతిక్షేపణకు అనుకూలం.",
  "p.s":"హాలోఆల్కేన్","p.b":"కారకం","p.T":"ఉష్ణోగ్రత","p.m":"హాలోఆల్కేన్ ద్రవ్యరాశి",
  "ex.lab":"🧪 సైట్జెఫ్ నియమం: ఉపాధ్యాయుని ప్రయోగశాల ప్రదర్శన","ex.tyre":"🚲 టైర్ ట్యూబుల కోసం ఐసోబ్యూటిలీన్","ex.med":"💊 ఔషధ ప్రయోగశాల: పక్క చర్య","ex.fuel":"⛽ పెట్రోల్ కోసం శాఖాయుత ఆల్కీన్‌లు",
  "v.mech":"చర్యా విధానం","v.e":"విలోపనం చెందినది","v.maj":"ప్రధాన ఆల్కీన్","v.mm":"ప్రధాన ఆల్కీన్ ద్రవ్యరాశి","v.sub":"ప్రతిక్షేపణ ఉత్పన్నం",
  "t1":"{m} g {s}, {b} తో {T} °C వద్ద: ఈ బోధనా నమూనాలో సుమారు {e} % విలోపనం ({me}), {u} % ప్రతిక్షేపణ ({ms}) చెంది {g} g {a} వస్తుంది.",
  "t2":"సైట్జెఫ్ నియమం: రెండు రకాల β-హైడ్రోజన్‌లు రెండు ఆల్కీన్‌లను ఇస్తాయి. ఎక్కువ ప్రతిక్షేపిత {a} ఎక్కువ స్థిరమైనది, ప్రధానం ({p} %); {h} గౌణం.",
  "t2one":"ఇక్కడ ప్రతి β-హైడ్రోజన్ ఒకే ఆల్కీన్‌ను ఇస్తుంది, కాబట్టి {a} మాత్రమే: సైట్జెఫ్ నియమానికి ఎంచుకోవాల్సిన పని లేదు.",
  "t3.e2":"E2 ఒకే దశ: క్షారం β-హైడ్రోజన్‌ను లాగుతుండగా Br⁻ వెళ్లిపోతుంది, కాబట్టి రేటు = k[R–X][క్షారం]. ఆల్కహాలిక్ KOH (ఇథాక్సైడ్ అయాన్) వంటి బలమైన క్షారం దీన్ని నడుపుతుంది, 3° హాలోఆల్కేన్‌లలో కూడా.",
  "t3.e1":"E1 రెండు దశలు: మొదట Br⁻ వెళ్లి సమతల 3° కార్బోకాటయాన్ ఏర్పడుతుంది (నెమ్మది, రేటు = k[R–X]), తర్వాత నీరు లేదా బలహీన క్షారం β-హైడ్రోజన్‌ను తొలగిస్తుంది (వేగం). అదే కార్బోకాటయాన్ SN1 ఆల్కహాల్‌ను కూడా ఇస్తుంది.",
  "t4":"అడగండి: ప్రతిక్షేపణా లేక విలోపనమా? ఆల్కహాలిక్ KOH (బలమైన క్షారం, తక్కువ నీరు), వేడి, రద్దీ గల 3° హాలోఆల్కేన్‌లు విలోపనానికి; జల KOH, తక్కువ ఉష్ణోగ్రత, 1° హాలోఆల్కేన్‌లు ప్రతిక్షేపణకు అనుకూలం. బోర్డు శాతాలు సరళమైన బోధనా నమూనా: నిజమైన దిగుబడి పరిస్థితులపై ఆధారపడుతుంది.",
  "t5.lab":"ఎన్‌సీఈఆర్‌టీ ఉదాహరణ: ఆల్కహాలిక్ KOH తో 2-బ్రోమోపెంటేన్ పెంట్-2-ఈన్ (81 %), పెంట్-1-ఈన్ (19 %) ఇస్తుంది. ఇది ధూమ గదిలో ఉపాధ్యాయుని ప్రదర్శన: ఇథనాల్ మండేది, KOH క్షయకారి.",
  "t5.tyre":"2-మిథైల్‌ప్రొపీన్ (ఐసోబ్యూటిలీన్) కొద్దిగా ఐసోప్రీన్‌తో బహులకీకరణం చెంది బ్యూటైల్ రబ్బరు అవుతుంది, ఇది గాలిని బాగా నిలుపుతుంది: టైర్ లోపలి ట్యూబులు, బంతుల్లో వాడతారు. పరిశ్రమ ఈ ఆల్కీన్‌ను పెట్రోలియం నుండి తయారుచేస్తుంది.",
  "t5.med":"ఔషధ తయారీదారులు తరచుగా ప్రతిక్షేపణ ఉత్పన్నాన్ని (ఇక్కడ బ్యూటేన్-2-ఆల్) కోరుకుంటారు. జల క్షారాన్ని వాడి, మిశ్రమాన్ని చల్లగా ఉంచుతారు, దీంతో విలోపన పక్క చర్య తక్కువగా ఉండి శుద్ధి తక్కువ అవసరం.",
  "t5.fuel":"2-మిథైల్‌బ్యూట్-2-ఈన్ పెట్రోల్‌లో ఉండే శాఖాయుత ఆల్కీన్; శాఖాయుత అణువులు సాఫీగా మండి నాకింగ్‌ను నిరోధిస్తాయి. రిఫైనరీలు ఇలాంటి ఆల్కీన్‌లను భంజనంతో చేస్తాయి, హాలోఆల్కేన్‌ల నుండి కాదు: బోర్డు రసాయనశాస్త్రాన్ని చూపుతుంది, కర్మాగార మార్గాన్ని కాదు.",
  "c.lab":"ఉపాధ్యాయుని ప్రదర్శన","c.tyre":"బ్యూటైల్ రబ్బరు ట్యూబు","c.med":"ఔషధ ప్రయోగశాల","c.fuel":"పెట్రోల్ బంక్","c.t2":"E2: ఒకే దశ","c.t1":"E1: రెండు దశలు",
  "c.st0":"క్షారం β-H ను చేరింది","c.st1":"C=C ఏర్పడుతుంది, Br⁻ వెళ్తుంది","c.st2":"ఆల్కీన్ ఏర్పడింది","c.e1a":"మొదట Br⁻ వెళ్తుంది","c.e1b":"కార్బోకాటయాన్: క్షారం β-H తీసుకుంటుంది","c.prod":"ఉత్పన్నాలు",
  "q1":"బోర్డుపై: {m} g {s}, {b} తో {T} °C వద్ద. {e} % విలోపనం, అందులో {p} % సైట్జెఫ్ ఆల్కీన్ అయితే ఎంత {a} ఏర్పడుతుంది?",
  "s1a":"n = {m} ÷ {M} = {n} మోల్",
  "s1b":"విలోపనం: {n} × {e} = {ne} మోల్; సైట్జెఫ్ ఆల్కీన్: × {p} = {ns} మోల్",
  "a1":"{g} g {a}",
  "q2":"{s} ను ఆల్కహాలిక్ KOH తో వేడిచేస్తే ప్రధాన ఉత్పన్నం ఏ ఆల్కీన్?",
  "s2a":"రెండు రకాల β-హైడ్రోజన్‌లు: వాటిని తొలగిస్తే {a} లేదా {b} వస్తుంది.",
  "s2b":"సైట్జెఫ్ నియమం: C=C కార్బన్‌లపై ఎక్కువ ఆల్కైల్ సమూహాలున్న ఆల్కీన్ ఎక్కువ స్థిరమైనది, కాబట్టి {a} ప్రధానం.",
  "q3":"{m} g 2-బ్రోమోపెంటేన్‌ను ఆల్కహాలిక్ KOH తో వేడిచేస్తే పూర్తిగా విలోపనం చెంది పెంట్-2-ఈన్ (81 %), పెంట్-1-ఈన్ (19 %) వస్తాయి. ఒక్కొక్కటి ఎంత? (C₅H₁₀ = 70 గ్రా/మోల్)",
  "s3a":"n = {m} ÷ 151 = {n} మోల్",
  "a3":"పెంట్-2-ఈన్ {a} g, పెంట్-1-ఈన్ {b} g",
  "q4":"ప్రధాన చర్యను ఊహించండి: {s}, {r} తో.",
  "s4.sn2":"1° హాలోఆల్కేన్, జల క్షారం: OH⁻ కార్బన్‌పై వెనుక నుండి దాడి చేస్తుంది (SN2).",
  "s4.e2":"2° హాలోఆల్కేన్, ఆల్కహాలిక్ KOH, వేడి: బలమైన క్షారం β-హైడ్రోజన్‌ను తొలగిస్తుంది (E2).",
  "s4.e":"3° హాలోఆల్కేన్ SN2 కు చాలా రద్దీగా ఉంటుంది; ఆల్కహాల్‌లోని బలమైన క్షారం β-హైడ్రోజన్‌ను తొలగిస్తుంది (విలోపనం).",
  "s4.sn1":"నీటిలో 3° హాలోఆల్కేన్: Br⁻ వెళ్లి కార్బోకాటయాన్ ఏర్పడి నీరు చేరుతుంది (SN1); కొద్దిగా ఆల్కీన్ కూడా వస్తుంది (E1).",
  "s4.nob":"CH₃–Br కు β-కార్బన్ లేదు, కాబట్టి విలోపనం సాధ్యం కాదు: ఇథాక్సైడ్ అయాన్ ప్రతిక్షేపిస్తుంది (ఈథర్ ఏర్పడుతుంది).",
  "a4.sub":"ప్రతిక్షేపణ","a4.el":"విలోపనం",
  "q5":"క్షారం గాఢతను {f} రెట్లు చేస్తారు. E2, E1 చర్యల రేటు ఎలా మారుతుంది?",
  "s5a":"E2: రేటు = k[R–X][క్షారం], కాబట్టి రేటు {f} రెట్లు.",
  "s5b":"E1: రేటు = k[R–X]; క్షారం వేగవంతమైన రెండో దశలో మాత్రమే పనిచేస్తుంది, కాబట్టి రేటు మారదు.",
  "a5":"E2: × {f}; E1: మార్పు లేదు"
 },
 ta:{
   "sw.st_lab":"ஆசிரியர் செய்துகாட்டலில், ஒரு புரோமின் சேர்மம் வலிமையான காரத்துடன் சூடாக்கப்படுகிறது.","sw.st_tyre":"டயர் குழாய்களுக்கான ரப்பர் செய்யப் பயன்படும் ஆல்கீன் தொழிற்சாலைகளுக்குத் தேவை.","sw.st_med":"ஒரு மருந்து ஆய்வகத்துக்கு ஆல்கஹால் வேண்டும், ஆனால் ஒரு பக்க வினை குறுக்கே வருகிறது.","sw.st_fuel":"கிளைத்த ஆல்கீன்கள் பெட்ரோல் சீராக எரிய உதவுகின்றன.","sw.boardAlc":"பலகை: {s}, எடை {m} g; ஆல்கஹாலில் கரைந்த KOH (வலிமையான காரம், குறைந்த நீர்); வெப்பநிலை {T} °C.","sw.boardWat":"பலகை: {s}, எடை {m} g; நீரில் கரைந்த KOH; வெப்பநிலை {T} °C.","sw.what":"<b>நீக்கல்</b> வினையில், காரம் ஒரு கார்பனிலிருந்து H-ஐ இழுக்கிறது, அடுத்த கார்பனிலிருந்து Br வெளியேறுகிறது, எனவே C=C <b>இரட்டைப் பிணைப்பு</b> உருவாகிறது (ஒரு ஆல்கீன்). போட்டி வழியான <b>பதிலீடு</b>, Br-க்குப் பதில் OH-ஐ வைக்கிறது.","sw.shareE1":"ஆல்கஹால், வெப்பம், நெரிசலான கார்பன்கள் நீக்கலுக்குச் சாதகம்; நீரும் குளிர்ச்சியும் பதிலீட்டுக்குச் சாதகம். இந்தக் கற்பித்தல் மாதிரியில் சுமார் <b>{e} %</b> நீக்கப்படுகிறது (E1: இரண்டு படிகள்), {sb} % பதிலீடு ஆகிறது.","sw.shareE2":"ஆல்கஹால், வெப்பம், நெரிசலான கார்பன்கள் நீக்கலுக்குச் சாதகம்; நீரும் குளிர்ச்சியும் பதிலீட்டுக்குச் சாதகம். இந்தக் கற்பித்தல் மாதிரியில் சுமார் <b>{e} %</b> நீக்கப்படுகிறது (E2: ஒரே படி), {sb} % பதிலீடு ஆகிறது.","sw.two":"இரண்டு ஆல்கீன்கள் உருவாகலாம். இரட்டைப் பிணைப்பைச் சுற்றி அதிகத் தொகுதிகள் உள்ளது அதிக நிலையானது, அதுவே வெல்கிறது (சேட்செஃப் விதி): {maj}, ஆல்கீனில் {sz} %.","sw.one":"எந்த H வெளியேறினாலும் அதே ஆல்கீன் வருகிறது, எனவே ஒன்று மட்டுமே உருவாகிறது: {maj}.","sw.yield":"{m} g-இலிருந்து சுமார் <b>{g} g</b> கிடைக்கிறது: {maj} (எடை குறைவு, ஏனெனில் H, Br வெளியேறுகின்றன).","sw.none":"(கிட்டத்தட்ட ஒன்றுமில்லை: இங்கே பதிலீடு வெல்கிறது.)","sw.safe":"பாதுகாப்பு: இது புகைக் கூண்டில் ஆசிரியர் செய்துகாட்டல் மட்டுமே; எத்தனால் எரியும், KOH அரிக்கும் தன்மை கொண்டது.","sw.tryWat":"முயன்று பார்: நீரில் KOH என மாற்றி, ஆல்கீன் பங்கு குறைவதைப் பார்.","sw.tryAlc":"முயன்று பார்: ஆல்கஹாலில் KOH என மாற்றி வெப்பநிலையை உயர்த்து: அதிக ஆல்கீன்.",
  "name":"நீக்கல் வினைகள்: E1, E2, சேட்செஃப் விதி",
  "fsub":"ஹாலோஆல்கேன் HX ஐ இழக்கிறது: காரம் β-ஹைட்ரஜனை நீக்குகிறது, X⁻ வெளியேறுகிறது, C=C இரட்டைப் பிணைப்பு உருவாகிறது",
  "idea":"நீக்கல் வினையில் (β-நீக்கல் அல்லது ஹைட்ரோஹாலஜன் நீக்கம்) ஹாலோஆல்கேன் β-கார்பனிலிருந்து ஹைட்ரஜனையும் α-கார்பனிலிருந்து ஹாலஜனையும் இழந்து C=C இரட்டைப் பிணைப்பை உருவாக்குகிறது. மூலக்கூறில் வெவ்வேறு β-ஹைட்ரஜன்கள் இருந்தால், அதிகம் பதிலீடு பெற்ற ஆல்கீன் (இரட்டைப் பிணைப்புக் கார்பன்களில் அதிக ஆல்கைல் தொகுதிகள்) முதன்மை விளைபொருள் என்கிறது சேட்செஃப் விதி. E2 வலுவான காரத்துடன் ஒரே படியில் நிகழ்கிறது; E1 கார்போகேட்டயன் வழியாக இரண்டு படிகளில். நீக்கலும் பதிலீடும் போட்டியிடுகின்றன: ஆல்கஹால் கலந்த KOH, வெப்பம், நெரிசலான 3° ஹாலோஆல்கேன்கள் நீக்கலுக்கு; நீர்க்கரைசல் KOH, 1° ஹாலோஆல்கேன்கள் பதிலீட்டுக்குச் சாதகம்.",
  "p.s":"ஹாலோஆல்கேன்","p.b":"வினைப்பொருள்","p.T":"வெப்பநிலை","p.m":"ஹாலோஆல்கேன் நிறை",
  "ex.lab":"🧪 சேட்செஃப் விதி: ஆசிரியரின் ஆய்வக செயல்விளக்கம்","ex.tyre":"🚲 டயர் குழாய்களுக்கு ஐசோபியூட்டிலீன்","ex.med":"💊 மருந்து ஆய்வகம்: பக்க வினை","ex.fuel":"⛽ பெட்ரோலுக்குக் கிளை ஆல்கீன்கள்",
  "v.mech":"வினை வழிமுறை","v.e":"நீக்கப்பட்டது","v.maj":"முதன்மை ஆல்கீன்","v.mm":"முதன்மை ஆல்கீன் நிறை","v.sub":"பதிலீட்டு விளைபொருள்",
  "t1":"{m} g {s}, {b} உடன் {T} °C இல்: இந்தக் கற்பித்தல் மாதிரியில் சுமார் {e} % நீக்கல் ({me}), {u} % பதிலீடு ({ms}) அடைந்து {g} g {a} கிடைக்கிறது.",
  "t2":"சேட்செஃப் விதி: இரண்டு வகை β-ஹைட்ரஜன்கள் இரண்டு ஆல்கீன்களைத் தருகின்றன. அதிகம் பதிலீடு பெற்ற {a} அதிக நிலைப்புத்தன்மை கொண்டது, முதன்மை ({p} %); {h} சிறுபான்மை.",
  "t2one":"இங்கு ஒவ்வொரு β-ஹைட்ரஜனும் ஒரே ஆல்கீனைத் தருகிறது, எனவே {a} மட்டும்: சேட்செஃப் விதிக்குத் தேர்வு தேவையில்லை.",
  "t3.e2":"E2 ஒரே படி: காரம் β-ஹைட்ரஜனை இழுக்கும்போதே Br⁻ வெளியேறுகிறது, எனவே வேகம் = k[R–X][காரம்]. ஆல்கஹால் கலந்த KOH (எத்தாக்சைடு அயனி) போன்ற வலுவான காரம் இதை இயக்குகிறது, 3° ஹாலோஆல்கேன்களிலும்.",
  "t3.e1":"E1 இரண்டு படிகள்: முதலில் Br⁻ வெளியேறி தட்டையான 3° கார்போகேட்டயன் உருவாகிறது (மெதுவானது, வேகம் = k[R–X]), பின் நீர் அல்லது வலுக்குறைந்த காரம் β-ஹைட்ரஜனை நீக்குகிறது (விரைவானது). அதே கார்போகேட்டயன் SN1 ஆல்கஹாலையும் தருகிறது.",
  "t4":"கேளுங்கள்: பதிலீடா நீக்கலா? ஆல்கஹால் கலந்த KOH (வலுவான காரம், குறைந்த நீர்), வெப்பம், நெரிசலான 3° ஹாலோஆல்கேன்கள் நீக்கலுக்கு; நீர்க்கரைசல் KOH, குறைந்த வெப்பநிலை, 1° ஹாலோஆல்கேன்கள் பதிலீட்டுக்குச் சாதகம். பலகையின் சதவீதங்கள் எளிய கற்பித்தல் மாதிரி: உண்மை விளைச்சல் நிலைகளைப் பொறுத்தது.",
  "t5.lab":"என்சிஇஆர்டி எடுத்துக்காட்டு: ஆல்கஹால் கலந்த KOH உடன் 2-புரோமோபென்டேன் பென்ட்-2-ஈன் (81 %), பென்ட்-1-ஈன் (19 %) தருகிறது. இது புகைக்கூண்டில் ஆசிரியரின் செயல்விளக்கம்: எத்தனால் எளிதில் தீப்பற்றும், KOH அரிக்கும்.",
  "t5.tyre":"2-மெத்தில்புரோப்பீன் (ஐசோபியூட்டிலீன்) சிறிது ஐசோபிரீனுடன் பலபடியாக்கப்பட்டு பியூட்டைல் ரப்பர் ஆகிறது, இது காற்றை நன்கு தக்கவைக்கிறது: டயர் உள்குழாய்கள், பந்துகளில் பயன்படுகிறது. தொழிற்சாலை இந்த ஆல்கீனை பெட்ரோலியத்திலிருந்து தயாரிக்கிறது.",
  "t5.med":"மருந்து தயாரிப்பாளர்கள் பெரும்பாலும் பதிலீட்டு விளைபொருளை (இங்கு பியூட்டேன்-2-ஆல்) விரும்புகின்றனர். நீர்க்கரைசல் காரத்தைப் பயன்படுத்தி கலவையைக் குளிர்வாக வைப்பதால் நீக்கல் பக்க வினை குறைவாக இருந்து தூய்மையாக்கல் குறைவாகத் தேவைப்படுகிறது.",
  "t5.fuel":"2-மெத்தில்பியூட்-2-ஈன் பெட்ரோலில் உள்ள கிளை ஆல்கீன்; கிளை மூலக்கூறுகள் சீராக எரிந்து நாக்கிங்கைத் தடுக்கின்றன. சுத்திகரிப்பு ஆலைகள் இத்தகைய ஆல்கீன்களை பிளவு மூலம் தயாரிக்கின்றன, ஹாலோஆல்கேன்களிலிருந்து அல்ல: பலகை வேதியியலைக் காட்டுகிறது, தொழிற்சாலை வழியை அல்ல.",
  "c.lab":"ஆசிரியர் செயல்விளக்கம்","c.tyre":"பியூட்டைல் ரப்பர் குழாய்","c.med":"மருந்து ஆய்வகம்","c.fuel":"பெட்ரோல் பம்ப்","c.t2":"E2: ஒரே படி","c.t1":"E1: இரண்டு படிகள்",
  "c.st0":"காரம் β-H ஐ அடைகிறது","c.st1":"C=C உருவாகிறது, Br⁻ வெளியேறுகிறது","c.st2":"ஆல்கீன் உருவானது","c.e1a":"முதலில் Br⁻ வெளியேறுகிறது","c.e1b":"கார்போகேட்டயன்: காரம் β-H எடுக்கிறது","c.prod":"விளைபொருள்கள்",
  "q1":"பலகையில்: {m} g {s}, {b} உடன் {T} °C இல். {e} % நீக்கல், அதில் {p} % சேட்செஃப் ஆல்கீன் எனில் எவ்வளவு {a} உருவாகும்?",
  "s1a":"n = {m} ÷ {M} = {n} மோல்",
  "s1b":"நீக்கப்பட்டது: {n} × {e} = {ne} மோல்; சேட்செஃப் ஆல்கீன்: × {p} = {ns} மோல்",
  "a1":"{g} g {a}",
  "q2":"{s} ஐ ஆல்கஹால் கலந்த KOH உடன் சூடாக்கினால் முதன்மை விளைபொருள் எந்த ஆல்கீன்?",
  "s2a":"இரண்டு வகை β-ஹைட்ரஜன்கள்: அவற்றை நீக்கினால் {a} அல்லது {b} கிடைக்கும்.",
  "s2b":"சேட்செஃப் விதி: C=C கார்பன்களில் அதிக ஆல்கைல் தொகுதிகள் உள்ள ஆல்கீன் அதிக நிலைப்பானது, எனவே {a} முதன்மை.",
  "q3":"{m} g 2-புரோமோபென்டேனை ஆல்கஹால் கலந்த KOH உடன் சூடாக்கினால் முழுமையாக நீக்கல் அடைந்து பென்ட்-2-ஈன் (81 %), பென்ட்-1-ஈன் (19 %) கிடைக்கின்றன. ஒவ்வொன்றும் எவ்வளவு? (C₅H₁₀ = 70 கி/மோல்)",
  "s3a":"n = {m} ÷ 151 = {n} மோல்",
  "a3":"பென்ட்-2-ஈன் {a} g, பென்ட்-1-ஈன் {b} g",
  "q4":"முதன்மை வினையைக் கணிக்க: {s}, {r} உடன்.",
  "s4.sn2":"1° ஹாலோஆல்கேன், நீர்க்கரைசல் காரம்: OH⁻ கார்பனைப் பின்புறமிருந்து தாக்குகிறது (SN2).",
  "s4.e2":"2° ஹாலோஆல்கேன், ஆல்கஹால் கலந்த KOH, வெப்பம்: வலுவான காரம் β-ஹைட்ரஜனை நீக்குகிறது (E2).",
  "s4.e":"3° ஹாலோஆல்கேன் SN2 க்கு மிக நெரிசலானது; ஆல்கஹாலில் உள்ள வலுவான காரம் β-ஹைட்ரஜனை நீக்குகிறது (நீக்கல்).",
  "s4.sn1":"நீரில் 3° ஹாலோஆல்கேன்: Br⁻ வெளியேறி கார்போகேட்டயன் உருவாகி நீர் சேர்கிறது (SN1); சிறிது ஆல்கீனும் உருவாகிறது (E1).",
  "s4.nob":"CH₃–Br க்கு β-கார்பன் இல்லை, எனவே நீக்கல் இயலாது: எத்தாக்சைடு அயனி பதிலீடு செய்கிறது (ஈதர் உருவாகிறது).",
  "a4.sub":"பதிலீடு","a4.el":"நீக்கல்",
  "q5":"காரத்தின் செறிவு {f} மடங்காக்கப்படுகிறது. E2, E1 வினைகளின் வேகம் எவ்வாறு மாறும்?",
  "s5a":"E2: வேகம் = k[R–X][காரம்], எனவே வேகம் {f} மடங்கு.",
  "s5b":"E1: வேகம் = k[R–X]; காரம் விரைவான இரண்டாம் படியில் மட்டுமே செயல்படுகிறது, எனவே வேகம் மாறாது.",
  "a5":"E2: × {f}; E1: மாற்றமில்லை"
 },
 kn:{
   "sw.st_lab":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನದಲ್ಲಿ, ಒಂದು ಬ್ರೋಮಿನ್ ಸಂಯುಕ್ತವನ್ನು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲದೊಂದಿಗೆ ಬಿಸಿ ಮಾಡಲಾಗುತ್ತದೆ.","sw.st_tyre":"ಟೈರ್ ಟ್ಯೂಬ್‌ಗಳ ರಬ್ಬರ್ ಮಾಡಲು ಬಳಸುವ ಆಲ್ಕೀನ್ ಕಾರ್ಖಾನೆಗಳಿಗೆ ಬೇಕು.","sw.st_med":"ಒಂದು ಔಷಧ ಪ್ರಯೋಗಾಲಯಕ್ಕೆ ಆಲ್ಕೋಹಾಲ್ ಬೇಕು, ಆದರೆ ಒಂದು ಪಕ್ಕದ ಕ್ರಿಯೆ ಅಡ್ಡ ಬರುತ್ತದೆ.","sw.st_fuel":"ಕವಲೊಡೆದ ಆಲ್ಕೀನ್‌ಗಳು ಪೆಟ್ರೋಲ್ ಸರಾಗವಾಗಿ ಉರಿಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.","sw.boardAlc":"ಬೋರ್ಡ್: {s}, ತೂಕ {m} g; ಆಲ್ಕೋಹಾಲ್‌ನಲ್ಲಿ ಕರಗಿದ KOH (ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ, ಕಡಿಮೆ ನೀರು); ತಾಪಮಾನ {T} °C.","sw.boardWat":"ಬೋರ್ಡ್: {s}, ತೂಕ {m} g; ನೀರಿನಲ್ಲಿ ಕರಗಿದ KOH; ತಾಪಮಾನ {T} °C.","sw.what":"<b>ನಿರ್ಮೂಲನ</b> ಕ್ರಿಯೆಯಲ್ಲಿ ಪ್ರತ್ಯಾಮ್ಲ ಒಂದು ಕಾರ್ಬನ್‌ನಿಂದ H ಅನ್ನು ಎಳೆಯುತ್ತದೆ, ಪಕ್ಕದ ಕಾರ್ಬನ್‌ನಿಂದ Br ಹೊರಡುತ್ತದೆ, ಆದ್ದರಿಂದ C=C <b>ದ್ವಿಬಂಧ</b> ಉಂಟಾಗುತ್ತದೆ (ಒಂದು ಆಲ್ಕೀನ್). ಪೈಪೋಟಿಯ ದಾರಿ <b>ಆದೇಶ</b>, Br ಬದಲು OH ಇಡುತ್ತದೆ.","sw.shareE1":"ಆಲ್ಕೋಹಾಲ್, ಶಾಖ ಮತ್ತು ದಟ್ಟವಾದ ಕಾರ್ಬನ್‌ಗಳು ನಿರ್ಮೂಲನಕ್ಕೆ ಅನುಕೂಲ; ನೀರು ಮತ್ತು ತಂಪು ಆದೇಶಕ್ಕೆ ಅನುಕೂಲ. ಈ ಬೋಧನಾ ಮಾದರಿಯಲ್ಲಿ ಸುಮಾರು <b>{e} %</b> ನಿರ್ಮೂಲನಗೊಳ್ಳುತ್ತದೆ (E1: ಎರಡು ಹಂತ), {sb} % ಆದೇಶಗೊಳ್ಳುತ್ತದೆ.","sw.shareE2":"ಆಲ್ಕೋಹಾಲ್, ಶಾಖ ಮತ್ತು ದಟ್ಟವಾದ ಕಾರ್ಬನ್‌ಗಳು ನಿರ್ಮೂಲನಕ್ಕೆ ಅನುಕೂಲ; ನೀರು ಮತ್ತು ತಂಪು ಆದೇಶಕ್ಕೆ ಅನುಕೂಲ. ಈ ಬೋಧನಾ ಮಾದರಿಯಲ್ಲಿ ಸುಮಾರು <b>{e} %</b> ನಿರ್ಮೂಲನಗೊಳ್ಳುತ್ತದೆ (E2: ಒಂದೇ ಹಂತ), {sb} % ಆದೇಶಗೊಳ್ಳುತ್ತದೆ.","sw.two":"ಎರಡು ಆಲ್ಕೀನ್‌ಗಳು ಉಂಟಾಗಬಹುದು. ದ್ವಿಬಂಧದ ಸುತ್ತ ಹೆಚ್ಚು ಗುಂಪುಗಳಿರುವುದು ಹೆಚ್ಚು ಸ್ಥಿರ, ಅದೇ ಗೆಲ್ಲುತ್ತದೆ (ಸೈಟ್ಜೆಫ್ ನಿಯಮ): {maj}, ಆಲ್ಕೀನ್‌ನ {sz} %.","sw.one":"ಯಾವ H ಹೊರಟರೂ ಅದೇ ಆಲ್ಕೀನ್ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಉಂಟಾಗುತ್ತದೆ: {maj}.","sw.yield":"{m} g ನಿಂದ ಸುಮಾರು <b>{g} g</b> ಸಿಗುತ್ತದೆ: {maj} (ಹಗುರ, ಏಕೆಂದರೆ H ಮತ್ತು Br ಹೊರಡುತ್ತವೆ).","sw.none":"(ಬಹುತೇಕ ಏನೂ ಇಲ್ಲ: ಇಲ್ಲಿ ಆದೇಶ ಗೆಲ್ಲುತ್ತದೆ.)","sw.safe":"ಸುರಕ್ಷತೆ: ಇದು ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ; ಎಥನಾಲ್ ಉರಿಯುತ್ತದೆ ಮತ್ತು KOH ನಾಶಕಾರಿ.","sw.tryWat":"ಪ್ರಯತ್ನಿಸು: ನೀರಿನಲ್ಲಿ KOH ಗೆ ಬದಲಿಸಿ, ಆಲ್ಕೀನ್ ಪಾಲು ಇಳಿಯುವುದನ್ನು ನೋಡು.","sw.tryAlc":"ಪ್ರಯತ್ನಿಸು: ಆಲ್ಕೋಹಾಲ್‌ನಲ್ಲಿ KOH ಗೆ ಬದಲಿಸಿ ತಾಪಮಾನ ಹೆಚ್ಚಿಸು: ಹೆಚ್ಚು ಆಲ್ಕೀನ್.",
  "name":"ನಿರ್ಮೂಲನ ಕ್ರಿಯೆಗಳು: E1, E2, ಸೈಟ್ಜೆಫ್ ನಿಯಮ",
  "fsub":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್ HX ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ: ಪ್ರತ್ಯಾಮ್ಲ β-ಹೈಡ್ರೋಜನ್ ತೆಗೆಯುತ್ತದೆ, X⁻ ಹೊರಹೋಗುತ್ತದೆ, C=C ದ್ವಿಬಂಧ ಉಂಟಾಗುತ್ತದೆ",
  "idea":"ನಿರ್ಮೂಲನದಲ್ಲಿ (β-ನಿರ್ಮೂಲನ ಅಥವಾ ಡಿಹೈಡ್ರೋಹ್ಯಾಲೋಜನೀಕರಣ) ಹ್ಯಾಲೋಆಲ್ಕೇನ್ β-ಕಾರ್ಬನ್‌ನಿಂದ ಹೈಡ್ರೋಜನ್ ಮತ್ತು α-ಕಾರ್ಬನ್‌ನಿಂದ ಹ್ಯಾಲೋಜನ್ ಕಳೆದುಕೊಂಡು C=C ದ್ವಿಬಂಧ ರೂಪಿಸುತ್ತದೆ. ಅಣುವಿನಲ್ಲಿ ಬೇರೆ ಬೇರೆ β-ಹೈಡ್ರೋಜನ್‌ಗಳಿದ್ದರೆ, ಹೆಚ್ಚು ಆದೇಶಿತ ಆಲ್ಕೀನ್ (ದ್ವಿಬಂಧ ಕಾರ್ಬನ್‌ಗಳ ಮೇಲೆ ಹೆಚ್ಚು ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು) ಮುಖ್ಯ ಉತ್ಪನ್ನ ಎನ್ನುತ್ತದೆ ಸೈಟ್ಜೆಫ್ ನಿಯಮ. E2 ಬಲವಾದ ಪ್ರತ್ಯಾಮ್ಲದೊಂದಿಗೆ ಒಂದೇ ಹಂತದಲ್ಲಿ; E1 ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಮೂಲಕ ಎರಡು ಹಂತಗಳಲ್ಲಿ. ನಿರ್ಮೂಲನ ಮತ್ತು ಆದೇಶ ಪೈಪೋಟಿ ನಡೆಸುತ್ತವೆ: ಆಲ್ಕೋಹಾಲಿಕ್ KOH, ಶಾಖ, ದಟ್ಟ 3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳು ನಿರ್ಮೂಲನಕ್ಕೆ; ಜಲೀಯ KOH, 1° ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳು ಆದೇಶಕ್ಕೆ ಅನುಕೂಲ.",
  "p.s":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್","p.b":"ಕಾರಕ","p.T":"ತಾಪ","p.m":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ರಾಶಿ",
  "ex.lab":"🧪 ಸೈಟ್ಜೆಫ್ ನಿಯಮ: ಶಿಕ್ಷಕರ ಪ್ರಯೋಗಾಲಯ ಪ್ರದರ್ಶನ","ex.tyre":"🚲 ಟೈರ್ ಟ್ಯೂಬ್‌ಗಾಗಿ ಐಸೋಬ್ಯೂಟಿಲೀನ್","ex.med":"💊 ಔಷಧ ಪ್ರಯೋಗಾಲಯ: ಉಪ ಕ್ರಿಯೆ","ex.fuel":"⛽ ಪೆಟ್ರೋಲ್‌ಗಾಗಿ ಕವಲು ಆಲ್ಕೀನ್‌ಗಳು",
  "v.mech":"ಕ್ರಿಯಾ ವಿಧಾನ","v.e":"ನಿರ್ಮೂಲನಗೊಂಡದ್ದು","v.maj":"ಮುಖ್ಯ ಆಲ್ಕೀನ್","v.mm":"ಮುಖ್ಯ ಆಲ್ಕೀನ್ ರಾಶಿ","v.sub":"ಆದೇಶ ಉತ್ಪನ್ನ",
  "t1":"{m} g {s}, {b} ಜೊತೆ {T} °C ನಲ್ಲಿ: ಈ ಬೋಧನಾ ಮಾದರಿಯಲ್ಲಿ ಸುಮಾರು {e} % ನಿರ್ಮೂಲನ ({me}), {u} % ಆದೇಶ ({ms}) ಆಗಿ {g} g {a} ದೊರೆಯುತ್ತದೆ.",
  "t2":"ಸೈಟ್ಜೆಫ್ ನಿಯಮ: ಎರಡು ಬಗೆಯ β-ಹೈಡ್ರೋಜನ್‌ಗಳು ಎರಡು ಆಲ್ಕೀನ್ ನೀಡುತ್ತವೆ. ಹೆಚ್ಚು ಆದೇಶಿತ {a} ಹೆಚ್ಚು ಸ್ಥಿರ, ಮುಖ್ಯ ({p} %); {h} ಗೌಣ.",
  "t2one":"ಇಲ್ಲಿ ಪ್ರತಿ β-ಹೈಡ್ರೋಜನ್ ಒಂದೇ ಆಲ್ಕೀನ್ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ {a} ಮಾತ್ರ: ಸೈಟ್ಜೆಫ್ ನಿಯಮಕ್ಕೆ ಆಯ್ಕೆ ಬೇಕಿಲ್ಲ.",
  "t3.e2":"E2 ಒಂದೇ ಹಂತ: ಪ್ರತ್ಯಾಮ್ಲ β-ಹೈಡ್ರೋಜನ್ ಎಳೆಯುವಾಗಲೇ Br⁻ ಹೊರಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವೇಗ = k[R–X][ಪ್ರತ್ಯಾಮ್ಲ]. ಆಲ್ಕೋಹಾಲಿಕ್ KOH (ಎಥಾಕ್ಸೈಡ್ ಅಯಾನು) ನಂತಹ ಬಲವಾದ ಪ್ರತ್ಯಾಮ್ಲ ಇದನ್ನು ನಡೆಸುತ್ತದೆ, 3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳಲ್ಲೂ.",
  "t3.e1":"E1 ಎರಡು ಹಂತ: ಮೊದಲು Br⁻ ಹೊರಹೋಗಿ ಸಮತಲ 3° ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಉಂಟಾಗುತ್ತದೆ (ನಿಧಾನ, ವೇಗ = k[R–X]), ನಂತರ ನೀರು ಅಥವಾ ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ β-ಹೈಡ್ರೋಜನ್ ತೆಗೆಯುತ್ತದೆ (ವೇಗ). ಅದೇ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ SN1 ಆಲ್ಕೋಹಾಲ್ ಕೂಡ ನೀಡುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಆದೇಶವೋ ನಿರ್ಮೂಲನವೋ? ಆಲ್ಕೋಹಾಲಿಕ್ KOH (ಬಲವಾದ ಪ್ರತ್ಯಾಮ್ಲ, ಕಡಿಮೆ ನೀರು), ಶಾಖ, ದಟ್ಟ 3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳು ನಿರ್ಮೂಲನಕ್ಕೆ; ಜಲೀಯ KOH, ಕಡಿಮೆ ತಾಪ, 1° ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳು ಆದೇಶಕ್ಕೆ ಅನುಕೂಲ. ಫಲಕದ ಶೇಕಡಾಗಳು ಸರಳ ಬೋಧನಾ ಮಾದರಿ: ನಿಜವಾದ ಇಳುವರಿ ಸ್ಥಿತಿಗಳನ್ನು ಅವಲಂಬಿಸುತ್ತದೆ.",
  "t5.lab":"ಎನ್‌ಸಿಇಆರ್‌ಟಿ ಉದಾಹರಣೆ: ಆಲ್ಕೋಹಾಲಿಕ್ KOH ಜೊತೆ 2-ಬ್ರೋಮೋಪೆಂಟೇನ್ ಪೆಂಟ್-2-ಈನ್ (81 %), ಪೆಂಟ್-1-ಈನ್ (19 %) ನೀಡುತ್ತದೆ. ಇದು ಧೂಮ ಕಪಾಟಿನಲ್ಲಿ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಎಥನಾಲ್ ಸುಡುವಂಥದ್ದು, KOH ನಾಶಕಾರಿ.",
  "t5.tyre":"2-ಮೀಥೈಲ್‌ಪ್ರೊಪೀನ್ (ಐಸೋಬ್ಯೂಟಿಲೀನ್) ಸ್ವಲ್ಪ ಐಸೋಪ್ರೀನ್ ಜೊತೆ ಬಹ್ವಂಗೀಕರಣಗೊಂಡು ಬ್ಯೂಟೈಲ್ ರಬ್ಬರ್ ಆಗುತ್ತದೆ, ಇದು ಗಾಳಿಯನ್ನು ಚೆನ್ನಾಗಿ ಹಿಡಿದಿಡುತ್ತದೆ: ಟೈರ್ ಒಳ ಟ್ಯೂಬ್, ಚೆಂಡುಗಳಲ್ಲಿ ಬಳಕೆ. ಕೈಗಾರಿಕೆ ಈ ಆಲ್ಕೀನ್ ಅನ್ನು ಪೆಟ್ರೋಲಿಯಂನಿಂದ ತಯಾರಿಸುತ್ತದೆ.",
  "t5.med":"ಔಷಧ ತಯಾರಕರು ಹೆಚ್ಚಾಗಿ ಆದೇಶ ಉತ್ಪನ್ನವನ್ನು (ಇಲ್ಲಿ ಬ್ಯುಟೇನ್-2-ಆಲ್) ಬಯಸುತ್ತಾರೆ. ಜಲೀಯ ಪ್ರತ್ಯಾಮ್ಲ ಬಳಸಿ ಮಿಶ್ರಣವನ್ನು ತಂಪಾಗಿಡುತ್ತಾರೆ, ಆಗ ನಿರ್ಮೂಲನ ಉಪ ಕ್ರಿಯೆ ಕಡಿಮೆ, ಶುದ್ಧೀಕರಣ ಕಡಿಮೆ.",
  "t5.fuel":"2-ಮೀಥೈಲ್‌ಬ್ಯೂಟ್-2-ಈನ್ ಪೆಟ್ರೋಲ್‌ನಲ್ಲಿರುವ ಕವಲು ಆಲ್ಕೀನ್; ಕವಲು ಅಣುಗಳು ಸರಾಗವಾಗಿ ಉರಿದು ನಾಕಿಂಗ್ ತಡೆಯುತ್ತವೆ. ಸಂಸ್ಕರಣಾಗಾರಗಳು ಇಂಥ ಆಲ್ಕೀನ್‌ಗಳನ್ನು ಭಂಜನದಿಂದ ತಯಾರಿಸುತ್ತವೆ, ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳಿಂದಲ್ಲ: ಫಲಕ ರಸಾಯನಶಾಸ್ತ್ರ ತೋರಿಸುತ್ತದೆ, ಕಾರ್ಖಾನೆ ಮಾರ್ಗವಲ್ಲ.",
  "c.lab":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ","c.tyre":"ಬ್ಯೂಟೈಲ್ ರಬ್ಬರ್ ಟ್ಯೂಬ್","c.med":"ಔಷಧ ಪ್ರಯೋಗಾಲಯ","c.fuel":"ಪೆಟ್ರೋಲ್ ಬಂಕ್","c.t2":"E2: ಒಂದೇ ಹಂತ","c.t1":"E1: ಎರಡು ಹಂತ",
  "c.st0":"ಪ್ರತ್ಯಾಮ್ಲ β-H ತಲುಪಿತು","c.st1":"C=C ಉಂಟಾಗುತ್ತದೆ, Br⁻ ಹೊರಕ್ಕೆ","c.st2":"ಆಲ್ಕೀನ್ ಉಂಟಾಯಿತು","c.e1a":"ಮೊದಲು Br⁻ ಹೊರಕ್ಕೆ","c.e1b":"ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್: ಪ್ರತ್ಯಾಮ್ಲ β-H ತೆಗೆಯುತ್ತದೆ","c.prod":"ಉತ್ಪನ್ನಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {s}, {b} ಜೊತೆ {T} °C ನಲ್ಲಿ. {e} % ನಿರ್ಮೂಲನ, ಅದರಲ್ಲಿ {p} % ಸೈಟ್ಜೆಫ್ ಆಲ್ಕೀನ್ ಆದರೆ ಎಷ್ಟು {a} ಉಂಟಾಗುತ್ತದೆ?",
  "s1a":"n = {m} ÷ {M} = {n} ಮೋಲ್",
  "s1b":"ನಿರ್ಮೂಲನ: {n} × {e} = {ne} ಮೋಲ್; ಸೈಟ್ಜೆಫ್ ಆಲ್ಕೀನ್: × {p} = {ns} ಮೋಲ್",
  "a1":"{g} g {a}",
  "q2":"{s} ಅನ್ನು ಆಲ್ಕೋಹಾಲಿಕ್ KOH ಜೊತೆ ಬಿಸಿಮಾಡಿದರೆ ಮುಖ್ಯ ಉತ್ಪನ್ನ ಯಾವ ಆಲ್ಕೀನ್?",
  "s2a":"ಎರಡು ಬಗೆಯ β-ಹೈಡ್ರೋಜನ್: ಅವನ್ನು ತೆಗೆದರೆ {a} ಅಥವಾ {b} ಉಂಟಾಗುತ್ತದೆ.",
  "s2b":"ಸೈಟ್ಜೆಫ್ ನಿಯಮ: C=C ಕಾರ್ಬನ್‌ಗಳ ಮೇಲೆ ಹೆಚ್ಚು ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳಿರುವ ಆಲ್ಕೀನ್ ಹೆಚ್ಚು ಸ್ಥಿರ, ಆದ್ದರಿಂದ {a} ಮುಖ್ಯ.",
  "q3":"{m} g 2-ಬ್ರೋಮೋಪೆಂಟೇನ್ ಅನ್ನು ಆಲ್ಕೋಹಾಲಿಕ್ KOH ಜೊತೆ ಬಿಸಿಮಾಡಿದಾಗ ಪೂರ್ಣ ನಿರ್ಮೂಲನವಾಗಿ ಪೆಂಟ್-2-ಈನ್ (81 %), ಪೆಂಟ್-1-ಈನ್ (19 %) ಉಂಟಾಗುತ್ತವೆ. ಪ್ರತಿಯೊಂದು ಎಷ್ಟು? (C₅H₁₀ = 70 ಗ್ರಾಂ/ಮೋಲ್)",
  "s3a":"n = {m} ÷ 151 = {n} ಮೋಲ್",
  "a3":"ಪೆಂಟ್-2-ಈನ್ {a} g, ಪೆಂಟ್-1-ಈನ್ {b} g",
  "q4":"ಮುಖ್ಯ ಕ್ರಿಯೆಯನ್ನು ಊಹಿಸಿ: {s}, {r} ಜೊತೆ.",
  "s4.sn2":"1° ಹ್ಯಾಲೋಆಲ್ಕೇನ್, ಜಲೀಯ ಪ್ರತ್ಯಾಮ್ಲ: OH⁻ ಕಾರ್ಬನ್ ಮೇಲೆ ಹಿಂದಿನಿಂದ ದಾಳಿ ಮಾಡುತ್ತದೆ (SN2).",
  "s4.e2":"2° ಹ್ಯಾಲೋಆಲ್ಕೇನ್, ಆಲ್ಕೋಹಾಲಿಕ್ KOH, ಶಾಖ: ಬಲವಾದ ಪ್ರತ್ಯಾಮ್ಲ β-ಹೈಡ್ರೋಜನ್ ತೆಗೆಯುತ್ತದೆ (E2).",
  "s4.e":"3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್ SN2 ಗೆ ತುಂಬಾ ದಟ್ಟ; ಆಲ್ಕೋಹಾಲ್‌ನಲ್ಲಿರುವ ಬಲವಾದ ಪ್ರತ್ಯಾಮ್ಲ β-ಹೈಡ್ರೋಜನ್ ತೆಗೆಯುತ್ತದೆ (ನಿರ್ಮೂಲನ).",
  "s4.sn1":"ನೀರಿನಲ್ಲಿ 3° ಹ್ಯಾಲೋಆಲ್ಕೇನ್: Br⁻ ಹೊರಹೋಗಿ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಉಂಟಾಗಿ ನೀರು ಸೇರುತ್ತದೆ (SN1); ಸ್ವಲ್ಪ ಆಲ್ಕೀನ್ ಕೂಡ (E1).",
  "s4.nob":"CH₃–Br ಗೆ β-ಕಾರ್ಬನ್ ಇಲ್ಲ, ಆದ್ದರಿಂದ ನಿರ್ಮೂಲನ ಸಾಧ್ಯವಿಲ್ಲ: ಎಥಾಕ್ಸೈಡ್ ಅಯಾನು ಆದೇಶಿಸುತ್ತದೆ (ಈಥರ್ ಉಂಟಾಗುತ್ತದೆ).",
  "a4.sub":"ಆದೇಶ","a4.el":"ನಿರ್ಮೂಲನ",
  "q5":"ಪ್ರತ್ಯಾಮ್ಲದ ಸಾರತೆಯನ್ನು {f} ಪಟ್ಟು ಮಾಡಲಾಗಿದೆ. E2, E1 ಕ್ರಿಯೆಗಳ ವೇಗ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ?",
  "s5a":"E2: ವೇಗ = k[R–X][ಪ್ರತ್ಯಾಮ್ಲ], ಆದ್ದರಿಂದ ವೇಗ {f} ಪಟ್ಟು.",
  "s5b":"E1: ವೇಗ = k[R–X]; ಪ್ರತ್ಯಾಮ್ಲ ವೇಗದ ಎರಡನೇ ಹಂತದಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ವೇಗ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "a5":"E2: × {f}; E1: ಬದಲಾವಣೆ ಇಲ್ಲ"
 }
}),
kw:{
  en:{law:["elimination reaction","dehydrohalogenation","saytzeff","zaitsev","saytzev","beta-elimination","β-elimination","alcoholic koh","ethanolic koh","e1 mechanism","e2 mechanism","substitution vs elimination","substitution or elimination"],
    ex:{lab:["saytzeff rule lab","lab demo","2-bromopentane","pent-2-ene","teacher demo"],tyre:["tyre","tire","inner tube","isobutylene","butyl rubber","tert-butyl bromide","2-methylpropene"],med:["medicine lab","pharma","side reaction","butan-2-ol","2-bromobutane"],fuel:["petrol","gasoline","2-bromo-2-methylbutane","2-methylbut-2-ene","branched alkene"]},
    gram:["gram"],param:{T:["temperature"],m:["mass"]},elw:["saytzeff","zaitsev","dehydrohalogen","elimination reaction"],
    s0:["2-bromobutane"],s1:["2-bromopentane"],s2:["2-bromo-2-methylbutane"],s3:["tert-butyl bromide","t-butyl bromide","2-bromo-2-methylpropane"],s4:["1-bromopropane","propyl bromide"],
    aq:["aqueous","aq koh","aq. koh"],alc:["alcoholic","ethanolic","alc koh","alc. koh"],deg:["°c","° c","degrees c","degree c","deg c","celsius"]},
  es:{law:["reacción de eliminación","eliminación β","deshidrohalogenación","regla de saytzeff","koh alcohólico","sustitución o eliminación"],
    ex:{lab:["2-bromopentano","pent-2-eno","demostración"],tyre:["neumático","cámara","isobutileno","caucho butílico","bromuro de terc-butilo"],med:["farmacéutico","medicamento","reacción secundaria","2-bromobutano"],fuel:["gasolina","2-bromo-2-metilbutano","alqueno ramificado"]},
    gram:["gramo"],param:{T:["temperatura"],m:["masa"]},elw:["eliminación","saytzeff","deshidrohalogen"],
    s0:["2-bromobutano"],s1:["2-bromopentano"],s2:["2-bromo-2-metilbutano"],s3:["bromuro de terc-butilo","2-bromo-2-metilpropano"],s4:["1-bromopropano"],
    aq:["acuoso","acuosa"],alc:["alcohólico","alcohólica","etanólico"],deg:["°c","grados"]},
  hi:{law:["विलोपन अभिक्रिया","विलोपन और प्रतिस्थापन","सेत्ज़ेफ़","सेत्ज़ेफ","सेटजेफ","सैत्जेफ","विहाइड्रोहैलोजनीकरण","ऐल्कोहॉली","β-विलोपन"],
    ex:{lab:["प्रयोगशाला प्रदर्शन","2-ब्रोमोपेन्टेन","पेन्ट-2-ईन"],tyre:["टायर","ट्यूब","आइसोब्यूटिलीन","ब्यूटिल रबर","ब्यूटिल ब्रोमाइड"],med:["दवा प्रयोगशाला","दवा","पार्श्व अभिक्रिया","2-ब्रोमोब्यूटेन"],fuel:["पेट्रोल","2-ब्रोमो-2-मेथिलब्यूटेन","शाखित ऐल्कीन"]},
    gram:["ग्राम"],param:{T:["ताप"],m:["द्रव्यमान"]},elw:["विलोपन अभिक्रिया","विलोपन और प्रतिस्थापन","सेत्ज़ेफ़","सेत्ज़ेफ","सेटजेफ"],
    s0:["2-ब्रोमोब्यूटेन"],s1:["2-ब्रोमोपेन्टेन"],s2:["2-ब्रोमो-2-मेथिलब्यूटेन"],s3:["ब्यूटिल ब्रोमाइड","2-ब्रोमो-2-मेथिलप्रोपेन"],s4:["1-ब्रोमोप्रोपेन"],
    aq:["जलीय"],alc:["ऐल्कोहॉली","ऐल्कोहॉलीय"],deg:["डिग्री"]},
  te:{law:["విలోపన","సైట్జెఫ్","డీహైడ్రోహాలోజనీకరణ","ఆల్కహాలిక్","β-విలోపన"],
    ex:{lab:["ప్రయోగశాల","2-బ్రోమోపెంటేన్","పెంట్-2-ఈన్"],tyre:["టైర్","ట్యూబు","ఐసోబ్యూటిలీన్","బ్యూటైల్ రబ్బరు","బ్యూటైల్ బ్రోమైడ్"],med:["ఔషధ ప్రయోగశాల","ఔషధ","పక్క చర్య","2-బ్రోమోబ్యూటేన్"],fuel:["పెట్రోల్","2-బ్రోమో-2-మిథైల్‌బ్యూటేన్","శాఖాయుత ఆల్కీన్"]},
    gram:["గ్రా"],param:{T:["ఉష్ణోగ్రత"],m:["ద్రవ్యరాశి"]},elw:["విలోపన","సైట్జెఫ్"],
    s0:["2-బ్రోమోబ్యూటేన్"],s1:["2-బ్రోమోపెంటేన్"],s2:["2-బ్రోమో-2-మిథైల్‌బ్యూటేన్"],s3:["బ్యూటైల్ బ్రోమైడ్","2-బ్రోమో-2-మిథైల్‌ప్రొపేన్"],s4:["1-బ్రోమోప్రొపేన్"],
    aq:["జల ","జలీయ"],alc:["ఆల్కహాలిక్"],deg:["డిగ్రీ"]},
  ta:{law:["நீக்கல் வினை","சேட்செஃப்","ஹைட்ரோஹாலஜன் நீக்கம்","ஆல்கஹால் கலந்த","β-நீக்கல்"],
    ex:{lab:["ஆய்வக செயல்விளக்கம்","2-புரோமோபென்டேன்","பென்ட்-2-ஈன்"],tyre:["டயர்","குழாய்","ஐசோபியூட்டிலீன்","பியூட்டைல் ரப்பர்","பியூட்டைல் புரோமைடு"],med:["மருந்து ஆய்வக","மருந்து","பக்க வினை","2-புரோமோபியூட்டேன்"],fuel:["பெட்ரோல்","2-புரோமோ-2-மெத்தில்பியூட்டேன்","கிளை ஆல்கீன்"]},
    gram:["கிராம்","கி."],param:{T:["வெப்பநிலை"],m:["நிறை"]},elw:["நீக்கல் வினை","சேட்செஃப்"],
    s0:["2-புரோமோபியூட்டேன்"],s1:["2-புரோமோபென்டேன்"],s2:["2-புரோமோ-2-மெத்தில்பியூட்டேன்"],s3:["பியூட்டைல் புரோமைடு","2-புரோமோ-2-மெத்தில்புரோப்பேன்"],s4:["1-புரோமோபுரோப்பேன்"],
    aq:["நீர்க்கரைசல்"],alc:["ஆல்கஹால் கலந்த"],deg:["டிகிரி"]},
  kn:{law:["ನಿರ್ಮೂಲನ","ಸೈಟ್ಜೆಫ್","ಡಿಹೈಡ್ರೋಹ್ಯಾಲೋಜನೀಕರಣ","ಆಲ್ಕೋಹಾಲಿಕ್","β-ನಿರ್ಮೂಲನ"],
    ex:{lab:["ಪ್ರಯೋಗಾಲಯ ಪ್ರದರ್ಶನ","2-ಬ್ರೋಮೋಪೆಂಟೇನ್","ಪೆಂಟ್-2-ಈನ್"],tyre:["ಟೈರ್","ಟ್ಯೂಬ್","ಐಸೋಬ್ಯೂಟಿಲೀನ್","ಬ್ಯೂಟೈಲ್ ರಬ್ಬರ್","ಬ್ಯೂಟೈಲ್ ಬ್ರೋಮೈಡ್"],med:["ಔಷಧ ಪ್ರಯೋಗಾಲಯ","ಔಷಧ","ಉಪ ಕ್ರಿಯೆ","2-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್"],fuel:["ಪೆಟ್ರೋಲ್","2-ಬ್ರೋಮೋ-2-ಮೀಥೈಲ್‌ಬ್ಯೂಟೇನ್","ಕವಲು ಆಲ್ಕೀನ್"]},
    gram:["ಗ್ರಾಂ"],param:{T:["ತಾಪ"],m:["ರಾಶಿ"]},elw:["ನಿರ್ಮೂಲನ","ಸೈಟ್ಜೆಫ್"],
    s0:["2-ಬ್ರೋಮೋಬ್ಯೂಟೇನ್"],s1:["2-ಬ್ರೋಮೋಪೆಂಟೇನ್"],s2:["2-ಬ್ರೋಮೋ-2-ಮೀಥೈಲ್‌ಬ್ಯೂಟೇನ್"],s3:["ಬ್ಯೂಟೈಲ್ ಬ್ರೋಮೈಡ್","2-ಬ್ರೋಮೋ-2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್"],s4:["1-ಬ್ರೋಮೋಪ್ರೊಪೇನ್"],
    aq:["ಜಲೀಯ"],alc:["ಆಲ್ಕೋಹಾಲಿಕ್"],deg:["ಡಿಗ್ರಿ"]}
}
});
})(window.TB);
