// Named Organic Reactions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='namedrxn', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps formulas such as CHCl₃ or KOH from reading as English words in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
const XL=(k,i)=>String(tx(k)).split('|')[i]||'';
// reactions: id, drop-down text, setting, main reactant, M, product, Mp, mol product per mol reactant, steps [left, condition key, right]
const RX=[
  ['wf','① Ar–X + R–X + Na → Ar–R','fuel','C₆H₅–Br',157,'C₆H₅–CH₃',92,1,[['C₆H₅–Br + CH₃–Br + 2 Na','k.dry','C₆H₅–CH₃ + 2 NaBr']]],
  ['fi','② Ar–X + Ar–X + Na → Ar–Ar','fruit','C₆H₅–Cl',112.5,'C₆H₅–C₆H₅',154,0.5,[['2 C₆H₅–Cl + 2 Na','k.dry','C₆H₅–C₆H₅ + 2 NaCl']]],
  ['gr','③ R–MgX + C=O → C–OH','res','CH₃–CO–CH₃',58,'(CH₃)₃C–OH',74,1,[['CH₃–Br + Mg','k.dry','CH₃–MgBr'],['CH₃–MgBr + CH₃–CO–CH₃','k.add','(CH₃)₃C–O–MgBr'],['(CH₃)₃C–O–MgBr + H₂O','k.water','(CH₃)₃C–OH + Mg(OH)Br']]],
  ['rt','④ C₆H₅–OH + CHCl₃ → HO–C₆H₄–CHO','perf','C₆H₅–OH',94,'HO–C₆H₄–CHO',122,1,[['C₆H₅–OH + CHCl₃ + NaOH','k.warm','NaO–C₆H₄–CHO'],['NaO–C₆H₄–CHO + H⁺','k.acid','HO–C₆H₄–CHO (o)']]],
  ['ko','⑤ C₆H₅–ONa + CO₂ → HO–C₆H₄–COOH','pharm','C₆H₅–OH',94,'HO–C₆H₄–COOH',138,1,[['C₆H₅–OH + NaOH','k.base','C₆H₅–O⁻Na⁺'],['C₆H₅–O⁻Na⁺ + CO₂','k.ko','HO–C₆H₄–COONa'],['HO–C₆H₄–COONa + H⁺','k.acid','HO–C₆H₄–COOH (o)']]],
  ['al','⑥ 2 CH₃–CHO → CH₃–CH(OH)–CH₂–CHO','kitch','CH₃–CHO',44,'CH₃–CH(OH)–CH₂–CHO',88,0.5,[['2 CH₃–CHO','k.dil','CH₃–CH(OH)–CH₂–CHO'],['CH₃–CH(OH)–CH₂–CHO','k.heat','CH₃–CH=CH–CHO + H₂O']]],
  ['ca','⑦ 2 H–CHO + KOH → CH₃–OH + H–COOK','paint','H–CHO',30,'CH₃–OH',32,0.5,[['2 H–CHO + KOH','k.conc','CH₃–OH + H–COOK']]],
  ['ga','⑧ C₆H₄(CO)₂NH + R–X → R–NH₂','pharm','C₆H₄(CO)₂NH',147,'C₂H₅–NH₂',45,1,[['C₆H₄(CO)₂NH + KOH','k.base','C₆H₄(CO)₂N⁻K⁺'],['C₆H₄(CO)₂N⁻K⁺ + C₂H₅–Br','k.heat','C₆H₄(CO)₂N–C₂H₅'],['C₆H₄(CO)₂N–C₂H₅ + 2 NaOH','k.hyd','C₂H₅–NH₂ + C₆H₄(COONa)₂']]],
  ['ho','⑨ R–CONH₂ + Br₂ + NaOH → R–NH₂','test','CH₃–CONH₂',59,'CH₃–NH₂',31,1,[['CH₃–CONH₂ + Br₂ + 4 NaOH','k.warm','CH₃–NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O']]],
  ['cb','⑩ R–NH₂ + CHCl₃ + KOH → R–NC','test','C₆H₅–NH₂',93,'C₆H₅–NC',103,1,[['C₆H₅–NH₂ + CHCl₃ + 3 KOH','k.heat','C₆H₅–NC + 3 KCl + 3 H₂O']]]];
const OPT=RX.map(R=>F(R[1])), IDS=RX.map(R=>R[0]);
const num=(v,d)=>isFinite(+v)?+v:d;
function info(p){ let i=OPT.indexOf(p.rx); if(i<0) i=0; const R=RX[i], m=clamp(num(p.m,10),0.5,200), y=clamp(num(p.y,100),10,100), n=m/R[4], tn=n*R[7], g=tn*R[6];
  return {i,R,id:R[0],m,y,n,tn,g,a:g*y/100,r:F(R[3]),pr:F(R[5]),M:R[4],Mp:R[6],k:R[7]}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
function scene(c,st,t){
  if(st==='fuel'){ c.fillStyle='#e53935'; rr(c,70,100,100,200,12); c.fill(); c.fillStyle='#263238'; rr(c,84,120,72,46,6); c.fill(); c.strokeStyle='#263238'; c.lineWidth=6; c.beginPath(); c.moveTo(170,150); c.quadraticCurveTo(220,160,214,250); c.stroke(); c.fillStyle='#455a64'; rr(c,204,246,20,36,4); c.fill();
    const s=(t*0.8)%1; c.fillStyle='rgba(255,214,0,'+(1-s)+')'; c.beginPath(); c.arc(214,290+s*30,5,0,7); c.fill(); }
  else if(st==='fruit'){ for(let k=0;k<5;k++){ const x=70+k*40, y=230+(k%2)*28; c.fillStyle=k%2?'#fb8c00':'#fdd835'; c.beginPath(); c.ellipse(x,y,26,20,0,0,7); c.fill(); }
    c.fillStyle='#8d6e63'; rr(c,40,262,220,40,8); c.fill(); for(let k=0;k<4;k++){ const s=(t*0.3+k/4)%1; c.fillStyle='rgba(129,199,132,'+(0.7*(1-s))+')'; c.beginPath(); c.arc(80+k*45,200-s*90,5,0,7); c.fill(); } }
  else if(st==='res'){ c.fillStyle='rgba(129,212,250,0.35)'; c.beginPath(); c.moveTo(126,90); c.lineTo(126,170); c.lineTo(80,280); c.lineTo(200,280); c.lineTo(156,170); c.lineTo(156,90); c.closePath(); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.stroke();
    c.fillStyle='#b0bec5'; c.beginPath(); c.moveTo(98,240); c.lineTo(182,240); c.lineTo(200,280); c.lineTo(80,280); c.closePath(); c.fill();
    c.fillStyle='#ffca28'; c.beginPath(); c.arc(226,120,26,0,7); c.fill(); c.fillStyle='#5d4037'; c.font='800 13px '+CF; c.fillText('1912',226,121,44);
    for(let k=0;k<3;k++){ const s=(t*0.6+k/3)%1; c.fillStyle='rgba(255,255,255,'+(0.8*(1-s))+')'; c.beginPath(); c.arc(130+k*10,262-s*40,3,0,7); c.fill(); } }
  else if(st==='perf'){ c.fillStyle='rgba(206,147,216,0.8)'; rr(c,96,170,90,120,16); c.fill(); c.fillStyle='#78909c'; c.fillRect(128,140,26,32); c.fillStyle='#455a64'; c.beginPath(); c.arc(141,132,12,0,7); c.fill();
    for(let k=0;k<6;k++){ const s=(t*0.7+k/6)%1; c.fillStyle='rgba(244,143,177,'+(0.8*(1-s))+')'; c.beginPath(); c.arc(160+s*90,126-12*Math.sin(k)*s,3+5*s,0,7); c.fill(); } }
  else if(st==='pharm'){ c.fillStyle='#fff'; rr(c,76,130,110,160,12); c.fill(); c.fillStyle='#43a047'; rr(c,70,110,122,30,8); c.fill(); c.fillStyle='#e8f5e9'; rr(c,88,180,86,60,6); c.fill(); c.fillStyle='#43a047'; c.font='900 30px '+CF; c.fillText('+',131,211);
    for(let k=0;k<3;k++){ const y=150+((t*40+k*45)%130); c.fillStyle='#eceff1'; c.beginPath(); c.arc(226,y,10,0,7); c.fill(); } }
  else if(st==='kitch'){ c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(151,262,100,30,0,0,Math.PI); c.fill(); c.fillRect(51,250,200,12);
    for(let k=0;k<4;k++){ c.save(); c.translate(100+k*34,200); c.rotate(-0.4+0.1*k); c.fillStyle='#a0522d'; rr(c,-10,-60,20,110,8); c.fill(); c.strokeStyle='#6d3a1f'; c.lineWidth=2; c.stroke(); c.restore(); }
    for(let k=0;k<3;k++){ const s=(t*0.4+k/3)%1; c.strokeStyle='rgba(255,255,255,'+(0.6*(1-s))+')'; c.lineWidth=2; c.beginPath(); c.arc(130+k*20,120-s*50,6,0,7); c.stroke(); } }
  else if(st==='paint'){ c.fillStyle='#90a4ae'; rr(c,70,160,130,130,8); c.fill(); c.fillStyle='#1e88e5'; c.fillRect(70,160,130,24); const d=(t*20)%60; c.fillRect(100,184,12,10+d); c.beginPath(); c.arc(106,194+d,6,0,7); c.fill();
    c.fillStyle='#8d6e63'; c.save(); c.translate(220,170); c.rotate(0.5+0.15*Math.sin(t*2)); c.fillRect(-5,-60,10,70); c.fillStyle='#1e88e5'; rr(c,-12,8,24,28,4); c.fill(); c.restore(); }
  else { c.fillStyle='#b0bec5'; c.fillRect(56,250,190,12); c.fillRect(70,262,10,40); c.fillRect(222,262,10,40);
    [100,150,200].forEach((x,k)=>{ c.fillStyle='rgba(129,212,250,0.35)'; rr(c,x-14,120,28,140,12); c.fill(); c.fillStyle=k===1?'#ffe082':'#e1f5fe'; rr(c,x-12,200,24,58,10); c.fill(); });
    for(let k=0;k<3;k++){ const s=(t*0.5+k/3)%1; c.fillStyle='rgba(158,158,158,'+(0.6*(1-s))+')'; c.beginPath(); c.arc(150+8*Math.sin(t+k),110-s*50,5+4*s,0,7); c.fill(); } }
}
TB.topic({
id:ID, subj:'chem', ord:64, short:"A + B → C + D",
hint:["mass"],
route:[{re:'wurtz|fittig|grignard|reimer|tiemann|kolbe|aldol|cannizzaro|gabriel|phthalimid|ftalimid|bromamid|hoff?mann? (degradation|reaction|rearrangement)|carbylamin|carbilamin|isocyanide test|name[ds]? reactions?|reacciones? con nombre', kw:'nrw', s:18}],
formula:'A + B —(Δ)→ C + D',
params:{ rx:{l:'p.rx',choice:OPT}, m:{l:'p.m',u:'g',min:0.5,max:200,step:0.01,kind:'mass'}, y:{l:'p.y',u:'%',min:10,max:100,step:1} },
examples:[
  {id:'aspirin',set:{rx:OPT[4],m:9.4,y:80}},
  {id:'perfume',set:{rx:OPT[3],m:9.4,y:40}},
  {id:'cinnamon',set:{rx:OPT[5],m:8.8,y:70}},
  {id:'paint',set:{rx:OPT[6],m:6,y:90}},
  {id:'amtest',set:{rx:OPT[9],m:0.93,y:100}},
  {id:'fuel',set:{rx:OPT[0],m:15.7,y:60}},
  {id:'citrus',set:{rx:OPT[1],m:22.5,y:50}},
  {id:'nobel',set:{rx:OPT[2],m:5.8,y:85}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.rx'),XL('rn',r.i)],[tx('v.r'),r.r],[tx('v.p'),r.pr],[tx('v.n'),tx('u.mol',{n:fmt(r.n,3)})],[tx('v.t'),fmt(r.g)+' g'],[tx('v.a'),fmt(r.a)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], N=t=>+String(t).replace(/,/g,''), id=r.id, per=r.Mp, Min=r.M/r.k, eq=(a,b)=>Math.abs(a-N(b))<1e-9?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  const home={aspirin:'ko',perfume:'rt',cinnamon:'al',paint:'ca',amtest:'cb',fuel:'wf',citrus:'fi',nobel:'gr'}[ex.id];
  const st=home?S('st.'+ex.id):'', rn=XL('rn',r.i);
  out.push((home===id?st+' ':'')+S(/'s /.test(rn)?'boardp':'board',{rn,m:fmt(r.m),r:r.r}));
  out.push(S('idea')+' '+S('what.'+id));
  out.push(S('recipe',{Mx:r.k===1?r.M:'2 × '+r.M+' = '+fmt(2*r.M),r:r.r,Mp:r.Mp,pr:r.pr,m:fmt(r.m),Min:fmt(Min),e:eq(N(fmt(r.m))*per/Min,fmt(r.g)),g:fmt(r.g)}));
  out.push(r.y>=100?S('y100',{g:fmt(r.g)}):S('y',{y:fmt(r.y),g:fmt(r.g),e:eq(N(fmt(r.g))*r.y/100,fmt(r.a)),a:fmt(r.a)}));
  out.push(S(id==='cb'?'safe.cb':'safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(r.m),r:r.r,n:fmt(r.n,3),k:r.k,p:r.pr,g:fmt(r.g),t:fmt(r.tn,3),y:fmt(r.y),a:fmt(r.a)}),tx('t2.'+r.id),tx('t3'),tx('t4.'+r.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,644,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  scene(c,r.R[2],t); label(c,tx('s.'+r.R[2]),151,350,THEME.ink,15);
  label(c,XL('rn',r.i),622,40,THEME.ink,17);
  const S=r.R[8], n=S.length, cyc=2.2*n+1.8, tt=t>=999?1e9:t%cyc, ys=n===1?[170]:n===2?[120,225]:[95,180,265];
  S.forEach((s,i)=>{ const y=ys[i], f=t>=999?1:clamp((tt-i*2.2)/1.6,0,1);
    c.globalAlpha=(f>0||i===0)?1:0.4; c.fillStyle='rgba(127,127,127,0.16)'; rr(c,310,y-24,250,48,10); c.fill(); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.fillText(F(s[0]),435,y+1,236);
    c.strokeStyle=f>0?THEME.force:THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(566,y); c.lineTo(680,y); c.lineTo(670,y-8); c.moveTo(680,y); c.lineTo(670,y+8); c.stroke();
    if(f>0&&f<1){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(566+114*f,y,6,0,7); c.fill(); }
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx(s[1]),623,y-16,112);
    c.globalAlpha=clamp((f-0.5)*2,0,1); c.fillStyle='rgba(76,175,80,0.18)'; rr(c,686,y-24,250,48,10); c.fill(); c.fillStyle=THEME.good; c.font='800 15px '+CF; c.fillText(F(s[2]),811,y+1,236); c.globalAlpha=1; });
  label(c,tx('c.'+r.id),622,322,THEME.gold,15);
  if(r.id==='cb') label(c,tx('c.warn'),622,360,THEME.fric,13); else label(c,tx('c.safe'),622,360,THEME.muted,13);
  const cards=[[tx('v.r'),r.r+' · '+fmt(r.m)+' g'],[tx('v.n'),tx('u.mol',{n:fmt(r.n,3)})],[tx('v.t'),fmt(r.g)+' g'],[tx('v.a'),fmt(r.a)+' g ('+fmt(r.y)+' %)']];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===3?THEME.good:THEME.ink; c.font='900 '+(i===0?17:22)+'px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const nm=XL('rn',r.i);
  const cur={from:true,q:tx('q1',{m:fmt(r.m),r:r.r,x:nm,p:r.pr,y:fmt(r.y)}),
    steps:[tx('s1a',{m:fmt(r.m),M:r.M,n:fmt(r.n,4)}),tx('s1b',{n:fmt(r.n,4),k:r.k,t:fmt(r.tn,4),Mp:r.Mp,g:fmt(r.g)}),`${fmt(r.g)} × ${fmt(r.y)} % = ${fmt(r.a)} g`],ans:tx('a1',{a:fmt(r.a),p:r.pr})};
  const j=pick([0,1,2,3,4,5,6,7,8,9]), R2=RX[j], st=R2[8][R2[8].length>1?1:0];
  const q2={q:tx('q2',{e:F(st[0]+' → '+st[2]),c:tx(st[1])}),steps:[tx('s2a',{c:tx('c.'+R2[0])}),tx('s2b',{x:XL('rn',j)})],ans:XL('rn',j)};
  const V=pick([['wf','C₆H₅–Br + C₂H₅–Br + 2 Na','C₆H₅–C₂H₅'],['fi','2 C₆H₅–Br + 2 Na','C₆H₅–C₆H₅'],['gr','CH₃–MgBr + H–CHO, H₂O','CH₃–CH₂–OH'],['gr','CH₃–MgBr + CH₃–CHO, H₂O','(CH₃)₂CH–OH'],
    ['gr','C₂H₅–MgBr + CO₂, H₃O⁺','C₂H₅–COOH'],['ca','2 C₆H₅–CHO + KOH (50 %)','C₆H₅–CH₂–OH + C₆H₅–COOK'],['al','2 CH₃–CO–CH₃ + Ba(OH)₂','(CH₃)₂C(OH)–CH₂–CO–CH₃'],
    ['ga','C₆H₄(CO)₂N⁻K⁺ + CH₃–I, NaOH','CH₃–NH₂'],['ho','C₆H₅–CONH₂ + Br₂ + NaOH','C₆H₅–NH₂'],['ho','C₂H₅–CONH₂ + Br₂ + NaOH','C₂H₅–NH₂'],['cb','CH₃–NH₂ + CHCl₃ + KOH','CH₃–NC']]), jv=IDS.indexOf(V[0]);
  const q3={q:tx('q3',{e:F(V[1]),x:XL('rn',jv)}),steps:[tx('s2a',{c:tx('c.'+V[0])}),F(V[1]+' → '+V[2])],ans:F(V[2])};
  const k4=pick([0,3,4,6,7,8]), R4=RX[k4], m4=pick([0.1,0.2,0.5,1])*R4[4], y4=pick([40,50,60,75,80,90]), g4=m4/R4[4]*R4[7]*R4[6], a4=g4*y4/100;
  const q4={q:tx('q4',{a:fmt(a4),p:F(R4[5]),m:fmt(m4),r:F(R4[3]),x:XL('rn',k4)}),steps:[tx('s4a',{m:fmt(m4),M:R4[4],k:R4[7],Mp:R4[6],g:fmt(g4)}),`${fmt(a4)} ÷ ${fmt(g4)} × 100 = ${y4} %`],ans:y4+' %'};
  const A=pick([['CH₃–NH₂',1],['C₆H₅–NH₂',1],['C₂H₅–NH₂',1],['(CH₃)₂NH',0],['(CH₃)₃N',0],['C₆H₅–NH–CH₃',0]]);
  const q5={q:tx('q5',{f:F(A[0])}),steps:[tx('s5a'),tx(A[1]?'s5.y':'s5.n')],ans:tx(A[1]?'a5.y':'a5.n')};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const KW=x.KW, setR=i=>setP('rx',OPT[i],tx('p.rx')+': '+XL('rn',i));
  const order=[0,1,2,3,4,5,6,7,8,9]; for(const i of order){ if(x.has(q,KW['r'+i])){ setR(i); break; } }
  nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ', a=after(x,n);
    if(/[a-zऀ-೿\-]/i.test(pre)||/^[-–,]/.test(a)){ n.kind='used'; return; }
    if(/^%/.test(a)){ setP('y',n.v); n.kind='used'; return; }
    if(n.kind==='mass'){ setP('m',n.v*n.f*1000); return; }
    if(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',n.v); n.kind='used'; return; } }); },
tests:[
  ["en","Kolbe's reaction for aspirin: 9.4 g of phenol, 80 % yield","aspirin",{"rx":OPT[4],"m":9.4,"y":80}],
  ["en","Reimer-Tiemann reaction for perfume: 9.4 g phenol with 40 % yield","perfume",{"rx":OPT[3],"m":9.4,"y":40}],
  ["en","aldol condensation of 8.8 g ethanal, cinnamon flavour, 70 % yield","cinnamon",{"rx":OPT[5],"m":8.8,"y":70}],
  ["en","Cannizzaro reaction in a paint factory: 6 g methanal, 90 % yield","paint",{"rx":OPT[6],"m":6,"y":90}],
  ["en","carbylamine test for primary amines: 0.93 g aniline","amtest",{"rx":OPT[9],"m":0.93,"y":100}],
  ["en","Wurtz-Fittig reaction: toluene for petrol from 15.7 g bromobenzene, 60 % yield","fuel",{"rx":OPT[0],"m":15.7,"y":60}],
  ["en","Fittig reaction: biphenyl for citrus fruit from 22.5 g chlorobenzene","citrus",{"rx":OPT[1],"m":22.5,"y":50}],
  ["en","Grignard reagent with acetone: 5.8 g, 85 % yield","nobel",{"rx":OPT[2],"m":5.8,"y":85}],
  ["en","Gabriel phthalimide synthesis of a pure amine for medicines: 14.7 g, 70 % yield","aspirin",{"rx":OPT[7],"m":14.7,"y":70}],
  ["en","Hoffmann bromamide degradation in the school lab: 5.9 g acetamide","amtest",{"rx":OPT[8],"m":5.9,"y":100}],
  ["es","reacción de Kolbe para la aspirina: 9.4 g de fenol, 80 % de rendimiento","aspirin",{"rx":OPT[4],"m":9.4,"y":80}],
  ["es","degradación de Hoffmann con bromamida en el laboratorio escolar: 5.9 g de acetamida","amtest",{"rx":OPT[8],"m":5.9,"y":100}],
  ["hi","ऐस्पिरिन के लिए कोल्बे अभिक्रिया: फ़ीनॉल 9.4 ग्राम, 80 % लब्धि","aspirin",{"rx":OPT[4],"m":9.4,"y":80}],
  ["hi","ग्रिन्यार अभिकर्मक और ऐसीटोन: 5.8 ग्राम, नोबेल पुरस्कार","nobel",{"rx":OPT[2],"m":5.8,"y":85}],
  ["te","పరిమళం కోసం రైమర్–టీమన్ చర్య: ఫినాల్ 9.4 గ్రాములు, 40 % దిగుబడి","perfume",{"rx":OPT[3],"m":9.4,"y":40}],
  ["te","కార్బిలమీన్ పరీక్ష: అనిలీన్ 0.93 గ్రాములు","amtest",{"rx":OPT[9],"m":0.93,"y":100}],
  ["ta","பெயிண்ட் தொழிற்சாலையில் கனிசாரோ வினை: மெத்தனேல் 6 கிராம், 90 % விளைச்சல்","paint",{"rx":OPT[6],"m":6,"y":90}],
  ["ta","மருந்துக்கான காப்ரியல் தாலிமைடு தொகுப்பு: 14.7 கிராம்","aspirin",{"rx":OPT[7],"m":14.7,"y":80}],
  ["kn","ಪೆಟ್ರೋಲ್‌ಗಾಗಿ ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್ ಕ್ರಿಯೆ: ಬ್ರೋಮೋಬೆಂಜೀನ್ 15.7 ಗ್ರಾಂ, 60 % ಇಳುವರಿ","fuel",{"rx":OPT[0],"m":15.7,"y":60}],
  ["kn","ಕಿತ್ತಳೆ ಹಣ್ಣಿಗೆ ಫಿಟ್ಟಿಗ್ ಕ್ರಿಯೆ: ಕ್ಲೋರೋಬೆಂಜೀನ್ 22.5 ಗ್ರಾಂ","citrus",{"rx":OPT[1],"m":22.5,"y":50}]
],
i18n:fixI({
 en:{
   "sw.st.aspirin":"Pharmacies sell aspirin, made from salicylic acid.","sw.st.perfume":"Perfume makers need salicylaldehyde.","sw.st.cinnamon":"Flavours such as cinnamon are built by joining small molecules.","sw.st.paint":"A paint-resin factory uses a reaction where one chemical splits two ways.","sw.st.amtest":"A teacher tests whether a liquid contains a certain kind of amine.","sw.st.fuel":"Toluene is blended into petrol.","sw.st.citrus":"Biphenyl once kept citrus fruit from going mouldy.","sw.st.nobel":"Grignard won a Nobel Prize in 1912 for this reaction.","sw.board":"Board: the <b>{rn}</b>, starting from {m} g of {r}.","sw.boardp":"Board: <b>{rn}</b>, starting from {m} g of {r}.","sw.idea":"Some reactions are so useful they carry the name of the chemist who found them.","sw.what.wf":"In this one, sodium joins a benzene ring to a small carbon group: a new carbon–carbon bond.","sw.what.fi":"In this one, sodium joins two benzene rings together.","sw.what.gr":"In this one, a magnesium compound adds a carbon group to a C=O, giving an alcohol.","sw.what.rt":"In this one, a –CHO group is put onto the ring of phenol.","sw.what.ko":"In this one, carbon dioxide puts a –COOH group onto the ring of phenol.","sw.what.al":"In this one, two small aldehyde molecules join into one.","sw.what.ca":"In this one, methanal splits: half becomes an alcohol, half an acid salt.","sw.what.ga":"In this one, a pure amine (a nitrogen compound) is built step by step.","sw.what.ho":"In this one, an amide loses one carbon and becomes an amine.","sw.what.cb":"In this one, an amine with chloroform gives a foul-smelling product, used as a test.","sw.recipe":"The recipe: every {Mx} g of {r} can give at most {Mp} g of {pr}. So {m} g gives at most {m} × {Mp} ÷ {Min} {e} <b>{g} g</b>.","sw.y100":"At 100 % yield you would get all {g} g. Real reactions almost always lose some.","sw.y":"Real reactions lose some. At {y} % yield (the share you really collect): {g} × {y} ÷ 100 {e} <b>{a} g</b>.","sw.safe.cb":"Safety: the product is toxic and smells awful, so only a teacher does this, with tiny amounts in a fume cupboard.","sw.safe":"Safety: these chemicals are reactive or toxic; only trained people use them, in a lab. Never at home.","sw.try":"Try it: move the yield slider and watch the actual yield change.",
  "name":"Named Organic Reactions",
  "fsub":"famous reactions named after their discoverers: reactants + reagent (conditions) → products",
  "idea":"Some organic reactions are so useful that they carry the names of the chemists who found them. Each one makes a particular change: Wurtz–Fittig and Fittig join carbon groups with sodium; Grignard reagents add to C=O to give alcohols; Reimer–Tiemann and Kolbe put –CHO or –COOH on a phenol ring; aldol condensation and the Cannizzaro reaction depend on whether an aldehyde has an α-hydrogen; Gabriel and Hoffmann give amines; the carbylamine reaction is a test for 1° amines. Choose a reaction to step through its equation and work out how much product a given mass of reactant can make.",
  "p.rx":"reaction","p.m":"mass of main reactant","p.y":"percentage yield",
  "ex.aspirin":"💊 Salicylic acid for aspirin (pharmacy)","ex.perfume":"🌸 Salicylaldehyde for perfumes","ex.cinnamon":"🍂 Aldol: flavours such as cinnamon (kitchen)","ex.paint":"🎨 Cannizzaro in a paint-resin factory","ex.amtest":"🧪 Carbylamine test (school lab, teacher only)","ex.fuel":"⛽ Toluene for petrol (Wurtz–Fittig)","ex.citrus":"🍋 Biphenyl to protect citrus fruit (market)","ex.nobel":"🏆 Grignard reagent (Nobel Prize 1912)",
  "rn":"Wurtz–Fittig reaction|Fittig reaction|Grignard reaction|Reimer–Tiemann reaction|Kolbe's reaction|Aldol condensation|Cannizzaro reaction|Gabriel phthalimide synthesis|Hoffmann bromamide degradation|Carbylamine reaction",
  "v.rx":"reaction","v.r":"main reactant","v.p":"product","v.n":"amount of reactant","v.t":"theoretical yield","v.a":"actual yield",
  "u.mol":"{n} mol",
  "k.dry":"dry ether","k.add":"adds to C=O","k.water":"water, H⁺","k.warm":"warm, 340 K","k.acid":"acidify, H⁺","k.ko":"400 K, 4–7 atm","k.dil":"dilute NaOH","k.heat":"heat","k.conc":"50 % KOH","k.base":"alkali","k.hyd":"hydrolysis",
  "s.fuel":"petrol pump","s.fruit":"fruit market","s.res":"research lab","s.perf":"perfume","s.pharm":"pharmacy","s.kitch":"kitchen spices","s.paint":"paint factory","s.test":"school lab",
  "c.wf":"new C–C bond: Ar–R","c.fi":"two rings joined: Ar–Ar","c.gr":"R–MgX adds to C=O","c.rt":"–CHO enters at ortho","c.ko":"–COOH enters at ortho","c.al":"needs an α-hydrogen","c.ca":"no α-H: half reduced, half oxidised","c.ga":"gives a pure 1° amine","c.ho":"amine with one carbon fewer","c.cb":"test for 1° amines",
  "c.warn":"⚠ toxic, foul smell: teacher only, fume cupboard","c.safe":"done by a teacher with safety gear",
  "t1":"{m} g of {r} is {n} mol. The equation gives {k} mol of {p} per mol, so at most {g} g ({t} mol) forms; at {y} % yield you get {a} g.",
  "t2.wf":"Wurtz–Fittig: an aryl halide and an alkyl halide are joined by sodium in dry ether, making a new C–C bond (C₆H₅Br + CH₃Br + 2 Na → C₆H₅CH₃ + 2 NaBr). The ether must be dry because sodium reacts with water.",
  "t2.fi":"Fittig: two aryl halides couple with sodium in dry ether, joining the rings directly (2 C₆H₅Cl + 2 Na → C₆H₅–C₆H₅ + 2 NaCl). Two moles of aryl halide give one mole of biphenyl.",
  "t2.gr":"Grignard: R–X + Mg in dry ether gives R–MgX, whose carbon behaves like a carbanion. It adds to C=O and water then gives an alcohol: methanal → 1°, other aldehydes → 2°, ketones → 3° (CH₃MgBr + propanone → 2-methylpropan-2-ol).",
  "t2.rt":"Reimer–Tiemann: phenol warmed with chloroform and aqueous NaOH, then acidified, gets a –CHO group at the ortho position: salicylaldehyde (2-hydroxybenzaldehyde). The reactive intermediate is dichlorocarbene, :CCl₂.",
  "t2.ko":"Kolbe's reaction: sodium phenoxide is heated with CO₂ at about 400 K and 4–7 atm, then acidified; a –COOH group enters the ortho position, giving salicylic acid (2-hydroxybenzoic acid).",
  "t2.al":"Aldol condensation: an aldehyde or ketone with an α-hydrogen, in dilute alkali, adds to a second molecule (2 CH₃CHO → CH₃CH(OH)CH₂CHO: aldol = aldehyde + alcohol). On heating it loses water to give but-2-enal.",
  "t2.ca":"Cannizzaro: an aldehyde with no α-hydrogen (methanal, benzaldehyde) in concentrated alkali is half reduced to an alcohol and half oxidised to a carboxylate (2 HCHO + KOH → CH₃OH + HCOOK).",
  "t2.ga":"Gabriel phthalimide synthesis: phthalimide + KOH gives potassium phthalimide, which reacts with an alkyl halide; alkaline hydrolysis then frees a pure 1° amine. It cannot make aryl amines, because aryl halides do not substitute this way.",
  "t2.ho":"Hoffmann bromamide degradation: an amide warmed with Br₂ and NaOH loses its C=O carbon as carbonate and gives a 1° amine with one carbon fewer (CH₃CONH₂ + Br₂ + 4 NaOH → CH₃NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O).",
  "t2.cb":"Carbylamine reaction: a 1° amine (aliphatic or aromatic) heated with chloroform and alcoholic KOH gives an isocyanide, R–NC, with a very unpleasant smell. 2° and 3° amines do not react, so it is a test for 1° amines.",
  "t3":"Ask: which new bond does this reaction make (C–C, C–O or C–N), and how does the number of carbon atoms change from the main reactant to the product?",
  "t4.wf":"Toluene (methylbenzene) is blended into petrol to raise its octane rating and is a common solvent. Industry gets it from petroleum; Wurtz–Fittig is the textbook route.",
  "t4.fi":"Biphenyl has been used to keep citrus fruit from going mouldy during transport (food additive E230), and as a heat-transfer liquid in factories.",
  "t4.gr":"Victor Grignard won the 1912 Nobel Prize for these reagents. They build new C–C bonds for medicines, perfumes and plastics, and must be kept away from water and air.",
  "t4.rt":"Salicylaldehyde is used to make coumarin, which smells of freshly cut hay and is used in perfumes. The reaction's yield is modest, often only 30–50 %.",
  "t4.ko":"Salicylic acid is acetylated with ethanoic anhydride to make aspirin (acetylsalicylic acid), one of the most widely used medicines; it is also used in skin-care products.",
  "t4.al":"A crossed aldol of benzaldehyde with ethanal gives cinnamaldehyde, the flavour of cinnamon. Aldol reactions build many flavour, perfume and medicine molecules.",
  "t4.ca":"A Cannizzaro step is used in factories to make pentaerythritol from methanal and ethanal; it goes into alkyd paint resins and varnishes.",
  "t4.ga":"Ammonolysis of a haloalkane gives a mixture of 1°, 2° and 3° amines; Gabriel's method gives only the 1° amine, which is why it is useful for making pure amines for medicines.",
  "t4.ho":"It shortens a carbon chain by one atom, a useful step when a chemist needs an amine with one carbon less than the available acid or amide.",
  "t4.cb":"This is a lab test only: isocyanides are toxic and foul-smelling, so a teacher does it with tiny amounts in a fume cupboard. Students never try it at home.",
  "t5":"Safety: these reactions use reactive or toxic chemicals (sodium, chloroform, bromine, strong alkali). They are done only by trained people in a lab with goggles, gloves and a fume cupboard; never try them at home.",
  "q1":"On the board: {m} g of {r} undergoes the {x}. What mass of {p} forms at {y} % yield?",
  "s1a":"n = {m} ÷ {M} = {n} mol",
  "s1b":"product: {n} × {k} = {t} mol; × {Mp} g/mol = {g} g (theoretical)",
  "a1":"{a} g of {p}",
  "q2":"Name the reaction: {e} ({c}).",
  "s2a":"Look at what changes: {c}.",
  "s2b":"This is the {x}.",
  "q3":"Predict the main organic product: {e} ({x}).",
  "q4":"A lab gets {a} g of {p} from {m} g of {r} by the {x}. What is the percentage yield?",
  "s4a":"theoretical: {m} ÷ {M} × {k} × {Mp} = {g} g",
  "q5":"Does {f} give the carbylamine test (done by a teacher)?",
  "s5a":"Only 1° amines (R–NH₂ or Ar–NH₂) react with CHCl₃ and alcoholic KOH to give an isocyanide.",
  "s5.y":"It is a 1° amine (–NH₂), so the foul-smelling isocyanide forms.",
  "s5.n":"It is not a 1° amine, so no isocyanide forms.",
  "a5.y":"yes","a5.n":"no"
 },
 es:{
   "sw.st.aspirin":"Las farmacias venden aspirina, que se hace con ácido salicílico.","sw.st.perfume":"Los perfumistas necesitan salicilaldehído.","sw.st.cinnamon":"Sabores como la canela se construyen uniendo moléculas pequeñas.","sw.st.paint":"Una fábrica de resinas para pintura usa una reacción en la que una sustancia se divide de dos maneras.","sw.st.amtest":"Una docente comprueba si un líquido contiene cierto tipo de amina.","sw.st.fuel":"El tolueno se mezcla en la gasolina.","sw.st.citrus":"El bifenilo se usaba para que los cítricos no se enmohecieran.","sw.st.nobel":"Grignard ganó un Premio Nobel en 1912 por esta reacción.","sw.board":"Pizarra: <b>{rn}</b>, partiendo de {m} g de {r}.","sw.boardp":"Pizarra: <b>{rn}</b>, partiendo de {m} g de {r}.","sw.idea":"Algunas reacciones son tan útiles que llevan el nombre del químico que las descubrió.","sw.what.wf":"En esta, el sodio une un anillo de benceno a un grupo pequeño de carbono: un nuevo enlace carbono–carbono.","sw.what.fi":"En esta, el sodio une dos anillos de benceno.","sw.what.gr":"En esta, un compuesto de magnesio añade un grupo de carbono a un C=O y da un alcohol.","sw.what.rt":"En esta, se coloca un grupo –CHO en el anillo del fenol.","sw.what.ko":"En esta, el dióxido de carbono coloca un grupo –COOH en el anillo del fenol.","sw.what.al":"En esta, dos moléculas pequeñas de aldehído se unen en una.","sw.what.ca":"En esta, el metanal se divide: la mitad se vuelve alcohol y la otra mitad, sal de un ácido.","sw.what.ga":"En esta, se construye paso a paso una amina pura (un compuesto de nitrógeno).","sw.what.ho":"En esta, una amida pierde un carbono y se convierte en amina.","sw.what.cb":"En esta, una amina con cloroformo da un producto de olor horrible, que se usa como prueba.","sw.recipe":"La receta: cada {Mx} g de {r} pueden dar como mucho {Mp} g de {pr}. Así que {m} g dan como mucho {m} × {Mp} ÷ {Min} {e} <b>{g} g</b>.","sw.y100":"Con un rendimiento del 100 % obtendrías los {g} g. Las reacciones reales casi siempre pierden algo.","sw.y":"Las reacciones reales pierden algo. Con un rendimiento del {y} % (la parte que de verdad recoges): {g} × {y} ÷ 100 {e} <b>{a} g</b>.","sw.safe.cb":"Seguridad: el producto es tóxico y huele fatal, así que solo lo hace el docente, con cantidades diminutas en una campana de gases.","sw.safe":"Seguridad: estas sustancias son reactivas o tóxicas; solo las usan personas formadas, en un laboratorio. Nunca en casa.","sw.try":"Pruébalo: mueve el control de rendimiento y mira cómo cambia el rendimiento real.",
  "name":"Reacciones orgánicas con nombre",
  "fsub":"reacciones famosas con el nombre de quien las descubrió: reactivos + reactivo (condiciones) → productos",
  "idea":"Algunas reacciones orgánicas son tan útiles que llevan el nombre de sus descubridores. Cada una hace un cambio concreto: Wurtz–Fittig y Fittig unen grupos de carbono con sodio; los reactivos de Grignard se adicionan al C=O y dan alcoholes; Reimer–Tiemann y Kolbe colocan –CHO o –COOH en el anillo del fenol; la condensación aldólica y la reacción de Cannizzaro dependen de si el aldehído tiene hidrógeno α; Gabriel y Hoffmann dan aminas; la reacción de la carbilamina es una prueba de aminas 1°. Elige una reacción para recorrer su ecuación y calcular cuánto producto da una masa de reactivo.",
  "p.rx":"reacción","p.m":"masa del reactivo principal","p.y":"rendimiento porcentual",
  "ex.aspirin":"💊 Ácido salicílico para la aspirina (farmacia)","ex.perfume":"🌸 Salicilaldehído para perfumes","ex.cinnamon":"🍂 Aldol: sabores como la canela (cocina)","ex.paint":"🎨 Cannizzaro en una fábrica de resinas","ex.amtest":"🧪 Prueba de la carbilamina (solo el docente)","ex.fuel":"⛽ Tolueno para la gasolina (Wurtz–Fittig)","ex.citrus":"🍋 Bifenilo para proteger cítricos (mercado)","ex.nobel":"🏆 Reactivo de Grignard (Nobel 1912)",
  "rn":"reacción de Wurtz–Fittig|reacción de Fittig|reacción de Grignard|reacción de Reimer–Tiemann|reacción de Kolbe|condensación aldólica|reacción de Cannizzaro|síntesis de Gabriel con ftalimida|degradación de Hoffmann con bromamida|reacción de la carbilamina",
  "v.rx":"reacción","v.r":"reactivo principal","v.p":"producto","v.n":"cantidad de reactivo","v.t":"rendimiento teórico","v.a":"rendimiento real",
  "u.mol":"{n} mol",
  "k.dry":"éter seco","k.add":"se une al C=O","k.water":"agua, H⁺","k.warm":"tibio, 340 K","k.acid":"acidificar, H⁺","k.ko":"400 K, 4–7 atm","k.dil":"NaOH diluido","k.heat":"calor","k.conc":"KOH al 50 %","k.base":"álcali","k.hyd":"hidrólisis",
  "s.fuel":"surtidor de gasolina","s.fruit":"mercado de frutas","s.res":"laboratorio de investigación","s.perf":"perfume","s.pharm":"farmacia","s.kitch":"especias de cocina","s.paint":"fábrica de pintura","s.test":"laboratorio escolar",
  "c.wf":"nuevo enlace C–C: Ar–R","c.fi":"dos anillos unidos: Ar–Ar","c.gr":"R–MgX se une al C=O","c.rt":"–CHO entra en orto","c.ko":"–COOH entra en orto","c.al":"necesita un hidrógeno α","c.ca":"sin H α: mitad reducida, mitad oxidada","c.ga":"da una amina 1° pura","c.ho":"amina con un carbono menos","c.cb":"prueba de aminas 1°",
  "c.warn":"⚠ tóxico, olor horrible: solo el docente, en campana","c.safe":"lo hace un docente con equipo de seguridad",
  "t1":"{m} g de {r} son {n} mol. La ecuación da {k} mol de {p} por mol, así que como máximo se forman {g} g ({t} mol); con un rendimiento del {y} % se obtienen {a} g.",
  "t2.wf":"Wurtz–Fittig: un haluro de arilo y uno de alquilo se unen con sodio en éter seco, formando un nuevo enlace C–C (C₆H₅Br + CH₃Br + 2 Na → C₆H₅CH₃ + 2 NaBr). El éter debe estar seco porque el sodio reacciona con el agua.",
  "t2.fi":"Fittig: dos haluros de arilo se acoplan con sodio en éter seco y los anillos se unen directamente (2 C₆H₅Cl + 2 Na → C₆H₅–C₆H₅ + 2 NaCl). Dos moles de haluro de arilo dan un mol de bifenilo.",
  "t2.gr":"Grignard: R–X + Mg en éter seco da R–MgX, cuyo carbono actúa como un carbanión. Se adiciona al C=O y el agua da luego un alcohol: metanal → 1°, otros aldehídos → 2°, cetonas → 3° (CH₃MgBr + propanona → 2-metilpropan-2-ol).",
  "t2.rt":"Reimer–Tiemann: el fenol calentado con cloroformo y NaOH acuoso, y luego acidificado, recibe un grupo –CHO en orto: salicilaldehído (2-hidroxibenzaldehído). El intermedio reactivo es el diclorocarbeno, :CCl₂.",
  "t2.ko":"Reacción de Kolbe: el fenóxido de sodio se calienta con CO₂ a unos 400 K y 4–7 atm y luego se acidifica; entra un –COOH en orto y se obtiene ácido salicílico (ácido 2-hidroxibenzoico).",
  "t2.al":"Condensación aldólica: un aldehído o cetona con hidrógeno α, en álcali diluido, se une a otra molécula (2 CH₃CHO → CH₃CH(OH)CH₂CHO: aldol = aldehído + alcohol). Al calentar pierde agua y da but-2-enal.",
  "t2.ca":"Cannizzaro: un aldehído sin hidrógeno α (metanal, benzaldehído) en álcali concentrado se reduce a alcohol en una mitad y se oxida a carboxilato en la otra (2 HCHO + KOH → CH₃OH + HCOOK).",
  "t2.ga":"Síntesis de Gabriel: la ftalimida + KOH da ftalimida potásica, que reacciona con un haluro de alquilo; la hidrólisis alcalina libera una amina 1° pura. No sirve para arilaminas, porque los haluros de arilo no se sustituyen así.",
  "t2.ho":"Degradación de Hoffmann: una amida calentada con Br₂ y NaOH pierde su carbono del C=O como carbonato y da una amina 1° con un carbono menos (CH₃CONH₂ + Br₂ + 4 NaOH → CH₃NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O).",
  "t2.cb":"Reacción de la carbilamina: una amina 1° (alifática o aromática) calentada con cloroformo y KOH alcohólico da un isocianuro, R–NC, de olor muy desagradable. Las aminas 2° y 3° no reaccionan, así que es una prueba de aminas 1°.",
  "t3":"Pregunta: ¿qué enlace nuevo forma esta reacción (C–C, C–O o C–N) y cómo cambia el número de átomos de carbono del reactivo principal al producto?",
  "t4.wf":"El tolueno (metilbenceno) se mezcla con la gasolina para subir su octanaje y es un disolvente común. La industria lo obtiene del petróleo; Wurtz–Fittig es la ruta del libro de texto.",
  "t4.fi":"El bifenilo se ha usado para evitar que los cítricos se enmohezcan durante el transporte (aditivo E230) y como líquido caloportador en fábricas.",
  "t4.gr":"Victor Grignard ganó el Nobel de 1912 por estos reactivos. Forman nuevos enlaces C–C para medicamentos, perfumes y plásticos, y deben guardarse lejos del agua y del aire.",
  "t4.rt":"El salicilaldehído sirve para fabricar cumarina, que huele a heno recién cortado y se usa en perfumes. El rendimiento de la reacción es modesto, a menudo solo del 30–50 %.",
  "t4.ko":"El ácido salicílico se acetila con anhídrido etanoico para fabricar aspirina (ácido acetilsalicílico), uno de los medicamentos más usados; también se usa en productos para la piel.",
  "t4.al":"Un aldol cruzado de benzaldehído con etanal da cinamaldehído, el sabor de la canela. Las reacciones aldólicas construyen muchas moléculas de sabores, perfumes y medicamentos.",
  "t4.ca":"Un paso de Cannizzaro se usa en fábricas para obtener pentaeritritol a partir de metanal y etanal; se emplea en resinas alquídicas para pinturas y barnices.",
  "t4.ga":"La amonólisis de un haloalcano da una mezcla de aminas 1°, 2° y 3°; el método de Gabriel da solo la amina 1°, por eso sirve para fabricar aminas puras para medicamentos.",
  "t4.ho":"Acorta la cadena de carbono en un átomo: útil cuando se necesita una amina con un carbono menos que el ácido o la amida disponibles.",
  "t4.cb":"Es solo una prueba de laboratorio: los isocianuros son tóxicos y huelen fatal, así que el docente la hace con cantidades mínimas en una campana. Los estudiantes nunca deben intentarla en casa.",
  "t5":"Seguridad: estas reacciones usan sustancias reactivas o tóxicas (sodio, cloroformo, bromo, álcali fuerte). Solo las realizan personas formadas, en un laboratorio con gafas, guantes y campana; nunca se intentan en casa.",
  "q1":"En el tablero: {m} g de {r} sufren la {x}. ¿Qué masa de {p} se forma con un rendimiento del {y} %?",
  "s1a":"cantidad: n = {m} ÷ {M} = {n} mol",
  "s1b":"producto: {n} × {k} = {t} mol; × {Mp} g/mol = {g} g (teórico)",
  "a1":"{a} g de {p}",
  "q2":"Nombra la reacción: {e} ({c}).",
  "s2a":"Fíjate en lo que cambia: {c}.",
  "s2b":"Es la {x}.",
  "q3":"Predice el producto orgánico principal: {e} ({x}).",
  "q4":"Un laboratorio obtiene {a} g de {p} a partir de {m} g de {r} por la {x}. ¿Cuál es el rendimiento porcentual?",
  "s4a":"teórico: {m} ÷ {M} × {k} × {Mp} = {g} g",
  "q5":"¿Da {f} la prueba de la carbilamina (hecha por el docente)?",
  "s5a":"Solo las aminas 1° (R–NH₂ o Ar–NH₂) reaccionan con CHCl₃ y KOH alcohólico para dar un isocianuro.",
  "s5.y":"Es una amina 1° (–NH₂), así que se forma el isocianuro de olor horrible.",
  "s5.n":"No es una amina 1°, así que no se forma isocianuro.",
  "a5.y":"sí","a5.n":"no"
 },
 hi:{
   "sw.st.aspirin":"दवा की दुकानों पर ऐस्पिरिन मिलती है, जो सैलिसिलिक अम्ल से बनती है।","sw.st.perfume":"इत्र बनाने वालों को सैलिसिलैल्डिहाइड चाहिए।","sw.st.cinnamon":"दालचीनी जैसे स्वाद छोटे अणुओं को जोड़कर बनाए जाते हैं।","sw.st.paint":"पेंट-रेज़िन का एक कारखाना ऐसी अभिक्रिया उपयोग करता है जिसमें एक रसायन दो तरह से बँटता है।","sw.st.amtest":"एक शिक्षक जाँचते हैं कि किसी द्रव में एक ख़ास तरह का ऐमीन है या नहीं।","sw.st.fuel":"टॉलूईन पेट्रोल में मिलाया जाता है।","sw.st.citrus":"बाइफ़ेनिल कभी नींबू-संतरे जैसे फलों को फफूँद से बचाता था।","sw.st.nobel":"ग्रिन्यार को इस अभिक्रिया के लिए 1912 में नोबेल पुरस्कार मिला।","sw.board":"बोर्ड: <b>{rn}</b>, {r} के {m} g से शुरू।","sw.boardp":"बोर्ड: <b>{rn}</b>, {r} के {m} g से शुरू।","sw.idea":"कुछ अभिक्रियाएँ इतनी उपयोगी हैं कि उन्हें खोजने वाले रसायनज्ञ का नाम दिया गया है।","sw.what.wf":"इसमें सोडियम एक बेंज़ीन वलय को एक छोटे कार्बन समूह से जोड़ता है: एक नया कार्बन–कार्बन आबंध।","sw.what.fi":"इसमें सोडियम दो बेंज़ीन वलयों को आपस में जोड़ता है।","sw.what.gr":"इसमें एक मैग्नीशियम यौगिक C=O पर एक कार्बन समूह जोड़ता है, जिससे ऐल्कोहॉल बनता है।","sw.what.rt":"इसमें फ़ीनॉल के वलय पर एक –CHO समूह लगाया जाता है।","sw.what.ko":"इसमें कार्बन डाइऑक्साइड फ़ीनॉल के वलय पर एक –COOH समूह लगाती है।","sw.what.al":"इसमें दो छोटे ऐल्डिहाइड अणु जुड़कर एक बनते हैं।","sw.what.ca":"इसमें मेथेनैल बँटता है: आधा ऐल्कोहॉल बनता है, आधा अम्ल का लवण।","sw.what.ga":"इसमें एक शुद्ध ऐमीन (नाइट्रोजन यौगिक) क़दम-दर-क़दम बनाया जाता है।","sw.what.ho":"इसमें एक ऐमाइड एक कार्बन खोकर ऐमीन बन जाता है।","sw.what.cb":"इसमें ऐमीन क्लोरोफ़ॉर्म के साथ बहुत बदबूदार उत्पाद देता है, जो एक परीक्षण के रूप में उपयोग होता है।","sw.recipe":"नुस्ख़ा: {r} के हर {Mx} g से अधिकतम {Mp} g {pr} मिल सकता है। इसलिए {m} g से अधिकतम {m} × {Mp} ÷ {Min} {e} <b>{g} g</b> मिलता है।","sw.y100":"100 % लब्धि पर आपको पूरे {g} g मिलेंगे। असली अभिक्रियाओं में लगभग हमेशा कुछ नुकसान होता है।","sw.y":"असली अभिक्रियाओं में कुछ नुकसान होता है। {y} % लब्धि (जो हिस्सा आप सच में इकट्ठा करते हैं) पर: {g} × {y} ÷ 100 {e} <b>{a} g</b>।","sw.safe.cb":"सुरक्षा: उत्पाद विषैला है और बहुत बदबूदार है, इसलिए यह केवल शिक्षक करते हैं, बहुत थोड़ी मात्रा में, धूम-कक्ष (फ़्यूम कपबोर्ड) में।","sw.safe":"सुरक्षा: ये रसायन क्रियाशील या विषैले हैं; इन्हें केवल प्रशिक्षित लोग प्रयोगशाला में उपयोग करते हैं। घर पर कभी नहीं।","sw.try":"करके देखिए: लब्धि स्लाइडर खिसकाइए और वास्तविक लब्धि बदलते देखिए।",
  "name":"नामित कार्बनिक अभिक्रियाएँ",
  "fsub":"खोजकर्ताओं के नाम वाली प्रसिद्ध अभिक्रियाएँ: अभिकारक + अभिकर्मक (परिस्थितियाँ) → उत्पाद",
  "idea":"कुछ कार्बनिक अभिक्रियाएँ इतनी उपयोगी हैं कि उन्हें खोजने वाले रसायनज्ञों के नाम से जाना जाता है। हर एक एक विशेष परिवर्तन करती है: वुर्ट्ज़–फिटिग और फिटिग सोडियम से कार्बन समूहों को जोड़ती हैं; ग्रिन्यार अभिकर्मक C=O पर जुड़कर ऐल्कोहॉल देते हैं; राइमर–टीमान और कोल्बे फ़ीनॉल वलय पर –CHO या –COOH लगाती हैं; ऐल्डोल संघनन और कैनिज़ारो अभिक्रिया इस पर निर्भर हैं कि ऐल्डिहाइड में α-हाइड्रोजन है या नहीं; गैब्रियल और हॉफ़मान ऐमीन देती हैं; कार्बिलऐमीन अभिक्रिया 1° ऐमीन का परीक्षण है। एक अभिक्रिया चुनकर उसके समीकरण को चरणबद्ध देखिए और गणना कीजिए कि दिए द्रव्यमान से कितना उत्पाद बनेगा।",
  "p.rx":"अभिक्रिया","p.m":"मुख्य अभिकारक का द्रव्यमान","p.y":"प्रतिशत लब्धि",
  "ex.aspirin":"💊 ऐस्पिरिन के लिए सैलिसिलिक अम्ल (औषधालय)","ex.perfume":"🌸 इत्र के लिए सैलिसिलैल्डिहाइड","ex.cinnamon":"🍂 ऐल्डोल: दालचीनी जैसे स्वाद (रसोई)","ex.paint":"🎨 पेंट रेज़िन कारखाने में कैनिज़ारो","ex.amtest":"🧪 कार्बिलऐमीन परीक्षण (केवल शिक्षक)","ex.fuel":"⛽ पेट्रोल के लिए टॉलूईन (वुर्ट्ज़–फिटिग)","ex.citrus":"🍋 नींबू-संतरे की रक्षा हेतु बाइफ़ेनिल (बाज़ार)","ex.nobel":"🏆 ग्रिन्यार अभिकर्मक (नोबेल 1912)",
  "rn":"वुर्ट्ज़–फिटिग अभिक्रिया|फिटिग अभिक्रिया|ग्रिन्यार अभिक्रिया|राइमर–टीमान अभिक्रिया|कोल्बे अभिक्रिया|ऐल्डोल संघनन|कैनिज़ारो अभिक्रिया|गैब्रियल थैलिमाइड संश्लेषण|हॉफ़मान ब्रोमैमाइड निम्नीकरण|कार्बिलऐमीन अभिक्रिया",
  "v.rx":"अभिक्रिया","v.r":"मुख्य अभिकारक","v.p":"उत्पाद","v.n":"अभिकारक की मात्रा","v.t":"सैद्धांतिक लब्धि","v.a":"वास्तविक लब्धि",
  "u.mol":"{n} मोल",
  "k.dry":"शुष्क ईथर","k.add":"C=O पर योग","k.water":"जल, H⁺","k.warm":"गुनगुना, 340 K","k.acid":"अम्लीकरण, H⁺","k.ko":"400 K, 4–7 वायुमंडल","k.dil":"तनु NaOH","k.heat":"गर्म करें","k.conc":"50 % KOH","k.base":"क्षार","k.hyd":"जल-अपघटन",
  "s.fuel":"पेट्रोल पंप","s.fruit":"फल बाज़ार","s.res":"शोध प्रयोगशाला","s.perf":"इत्र","s.pharm":"औषधालय","s.kitch":"रसोई के मसाले","s.paint":"पेंट कारखाना","s.test":"विद्यालय प्रयोगशाला",
  "c.wf":"नया C–C आबंध: Ar–R","c.fi":"दो वलय जुड़े: Ar–Ar","c.gr":"R–MgX, C=O पर जुड़ता है","c.rt":"–CHO ऑर्थो पर","c.ko":"–COOH ऑर्थो पर","c.al":"α-हाइड्रोजन चाहिए","c.ca":"α-H नहीं: आधा अपचित, आधा ऑक्सीकृत","c.ga":"शुद्ध 1° ऐमीन","c.ho":"एक कार्बन कम वाला ऐमीन","c.cb":"1° ऐमीन का परीक्षण",
  "c.warn":"⚠ विषैला, दुर्गंध: केवल शिक्षक, धूम-कक्ष में","c.safe":"सुरक्षा उपकरण के साथ शिक्षक द्वारा",
  "t1":"{m} g {r} = {n} मोल। समीकरण से प्रति मोल {k} मोल {p} मिलता है, अतः अधिकतम {g} g ({t} मोल) बनता है; {y} % लब्धि पर {a} g मिलता है।",
  "t2.wf":"वुर्ट्ज़–फिटिग: ऐरिल हैलाइड और ऐल्किल हैलाइड शुष्क ईथर में सोडियम द्वारा जुड़कर नया C–C आबंध बनाते हैं (C₆H₅Br + CH₃Br + 2 Na → C₆H₅CH₃ + 2 NaBr)। ईथर शुष्क होना चाहिए क्योंकि सोडियम जल से अभिक्रिया करता है।",
  "t2.fi":"फिटिग: दो ऐरिल हैलाइड शुष्क ईथर में सोडियम के साथ युग्मित होकर वलयों को सीधे जोड़ते हैं (2 C₆H₅Cl + 2 Na → C₆H₅–C₆H₅ + 2 NaCl)। दो मोल ऐरिल हैलाइड से एक मोल बाइफ़ेनिल।",
  "t2.gr":"ग्रिन्यार: शुष्क ईथर में R–X + Mg से R–MgX बनता है, जिसका कार्बन कार्बऋणायन जैसा व्यवहार करता है। यह C=O पर जुड़ता है और फिर जल से ऐल्कोहॉल: मेथेनैल → 1°, अन्य ऐल्डिहाइड → 2°, कीटोन → 3° (CH₃MgBr + प्रोपेनोन → 2-मेथिलप्रोपेन-2-ऑल)।",
  "t2.rt":"राइमर–टीमान: फ़ीनॉल को क्लोरोफ़ॉर्म और जलीय NaOH के साथ गुनगुना करके फिर अम्लीय करने पर ऑर्थो स्थान पर –CHO आता है: सैलिसिलैल्डिहाइड (2-हाइड्रॉक्सीबेंज़ैल्डिहाइड)। सक्रिय मध्यवर्ती डाइक्लोरोकार्बीन, :CCl₂ है।",
  "t2.ko":"कोल्बे अभिक्रिया: सोडियम फ़ीनॉक्साइड को लगभग 400 K और 4–7 वायुमंडल पर CO₂ के साथ गर्म करके अम्लीय करते हैं; ऑर्थो स्थान पर –COOH आता है और सैलिसिलिक अम्ल (2-हाइड्रॉक्सीबेंज़ोइक अम्ल) बनता है।",
  "t2.al":"ऐल्डोल संघनन: α-हाइड्रोजन वाला ऐल्डिहाइड या कीटोन तनु क्षार में दूसरे अणु से जुड़ता है (2 CH₃CHO → CH₃CH(OH)CH₂CHO: ऐल्डोल = ऐल्डिहाइड + ऐल्कोहॉल)। गर्म करने पर जल खोकर ब्यूट-2-ईनैल देता है।",
  "t2.ca":"कैनिज़ारो: α-हाइड्रोजन रहित ऐल्डिहाइड (मेथेनैल, बेंज़ैल्डिहाइड) सांद्र क्षार में आधा ऐल्कोहॉल में अपचित और आधा कार्बोक्सिलेट में ऑक्सीकृत होता है (2 HCHO + KOH → CH₃OH + HCOOK)।",
  "t2.ga":"गैब्रियल थैलिमाइड संश्लेषण: थैलिमाइड + KOH से पोटैशियम थैलिमाइड बनता है जो ऐल्किल हैलाइड से अभिक्रिया करता है; फिर क्षारीय जल-अपघटन से शुद्ध 1° ऐमीन मुक्त होता है। इससे ऐरिल ऐमीन नहीं बनते, क्योंकि ऐरिल हैलाइड इस तरह प्रतिस्थापित नहीं होते।",
  "t2.ho":"हॉफ़मान ब्रोमैमाइड निम्नीकरण: ऐमाइड को Br₂ और NaOH के साथ गुनगुना करने पर उसका C=O कार्बन कार्बोनेट बनकर निकलता है और एक कार्बन कम वाला 1° ऐमीन मिलता है (CH₃CONH₂ + Br₂ + 4 NaOH → CH₃NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O)।",
  "t2.cb":"कार्बिलऐमीन अभिक्रिया: 1° ऐमीन (ऐलिफ़ैटिक या ऐरोमैटिक) क्लोरोफ़ॉर्म और ऐल्कोहॉली KOH के साथ गर्म करने पर बहुत दुर्गंधयुक्त आइसोसायनाइड, R–NC देता है। 2° और 3° ऐमीन अभिक्रिया नहीं करते, इसलिए यह 1° ऐमीन का परीक्षण है।",
  "t3":"पूछिए: यह अभिक्रिया कौन-सा नया आबंध बनाती है (C–C, C–O या C–N), और मुख्य अभिकारक से उत्पाद तक कार्बन परमाणुओं की संख्या कैसे बदलती है?",
  "t4.wf":"टॉलूईन (मेथिलबेंज़ीन) को ऑक्टेन संख्या बढ़ाने के लिए पेट्रोल में मिलाया जाता है और यह सामान्य विलायक है। उद्योग इसे पेट्रोलियम से प्राप्त करता है; वुर्ट्ज़–फिटिग पाठ्यपुस्तक का मार्ग है।",
  "t4.fi":"बाइफ़ेनिल का उपयोग परिवहन के दौरान नींबू-संतरे को फफूँद से बचाने (खाद्य योजक E230) और कारखानों में ऊष्मा-स्थानांतरण द्रव के रूप में हुआ है।",
  "t4.gr":"विक्टर ग्रिन्यार को इन अभिकर्मकों के लिए 1912 का नोबेल पुरस्कार मिला। ये दवाओं, इत्रों और प्लास्टिक के लिए नए C–C आबंध बनाते हैं और इन्हें जल व वायु से दूर रखना होता है।",
  "t4.rt":"सैलिसिलैल्डिहाइड से कूमारिन बनाया जाता है, जिसकी गंध ताज़ी कटी घास जैसी है और जो इत्रों में प्रयुक्त होता है। इस अभिक्रिया की लब्धि साधारण है, प्रायः 30–50 %।",
  "t4.ko":"सैलिसिलिक अम्ल का एथेनोइक ऐनहाइड्राइड से ऐसीटिलन करके ऐस्पिरिन (ऐसीटिलसैलिसिलिक अम्ल) बनाई जाती है, जो सबसे अधिक प्रयुक्त दवाओं में है; यह त्वचा-देखभाल उत्पादों में भी प्रयुक्त होता है।",
  "t4.al":"बेंज़ैल्डिहाइड और एथेनैल का क्रॉस ऐल्डोल सिनैमैल्डिहाइड देता है, जो दालचीनी का स्वाद है। ऐल्डोल अभिक्रियाएँ कई स्वाद, इत्र और दवा अणु बनाती हैं।",
  "t4.ca":"कारखानों में मेथेनैल और एथेनैल से पेन्टाएरिथ्रिटॉल बनाने में कैनिज़ारो चरण का उपयोग होता है; यह ऐल्किड पेंट रेज़िन और वार्निश में जाता है।",
  "t4.ga":"हैलोऐल्केन के अमोनी अपघटन से 1°, 2° और 3° ऐमीन का मिश्रण मिलता है; गैब्रियल विधि केवल 1° ऐमीन देती है, इसलिए दवाओं के लिए शुद्ध ऐमीन बनाने में उपयोगी है।",
  "t4.ho":"यह कार्बन शृंखला को एक परमाणु छोटा करती है: जब उपलब्ध अम्ल या ऐमाइड से एक कार्बन कम वाला ऐमीन चाहिए तब उपयोगी।",
  "t4.cb":"यह केवल प्रयोगशाला परीक्षण है: आइसोसायनाइड विषैले और दुर्गंधयुक्त हैं, इसलिए शिक्षक बहुत कम मात्रा में धूम-कक्ष में करते हैं। विद्यार्थी इसे घर पर कभी न करें।",
  "t5":"सुरक्षा: इन अभिक्रियाओं में सक्रिय या विषैले रसायन (सोडियम, क्लोरोफ़ॉर्म, ब्रोमीन, प्रबल क्षार) लगते हैं। इन्हें केवल प्रशिक्षित लोग चश्मे, दस्ताने और धूम-कक्ष वाली प्रयोगशाला में करते हैं; घर पर कभी न आज़माएँ।",
  "q1":"बोर्ड पर: {m} g {r} पर {x} होती है। {y} % लब्धि पर कितना {p} बनेगा?",
  "s1a":"n = {m} ÷ {M} = {n} मोल",
  "s1b":"उत्पाद: {n} × {k} = {t} मोल; × {Mp} ग्राम/मोल = {g} g (सैद्धांतिक)",
  "a1":"{a} g {p}",
  "q2":"अभिक्रिया का नाम बताइए: {e} ({c})।",
  "s2a":"देखिए क्या बदलता है: {c}।",
  "s2b":"यह {x} है।",
  "q3":"मुख्य कार्बनिक उत्पाद बताइए: {e} ({x})।",
  "q4":"एक प्रयोगशाला {x} द्वारा {m} g {r} से {a} g {p} प्राप्त करती है। प्रतिशत लब्धि कितनी है?",
  "s4a":"सैद्धांतिक: {m} ÷ {M} × {k} × {Mp} = {g} g",
  "q5":"क्या {f} कार्बिलऐमीन परीक्षण देता है (शिक्षक द्वारा)?",
  "s5a":"केवल 1° ऐमीन (R–NH₂ या Ar–NH₂) CHCl₃ और ऐल्कोहॉली KOH से आइसोसायनाइड देते हैं।",
  "s5.y":"यह 1° ऐमीन (–NH₂) है, इसलिए दुर्गंधयुक्त आइसोसायनाइड बनता है।",
  "s5.n":"यह 1° ऐमीन नहीं है, इसलिए आइसोसायनाइड नहीं बनता।",
  "a5.y":"हाँ","a5.n":"नहीं"
 },
 te:{
   "sw.st.aspirin":"మందుల దుకాణాలు ఆస్పిరిన్ అమ్ముతాయి, అది శాలిసిలిక్ ఆమ్లం నుండి తయారవుతుంది.","sw.st.perfume":"సుగంధ ద్రవ్యాల తయారీదారులకు శాలిసిలాల్డిహైడ్ కావాలి.","sw.st.cinnamon":"దాల్చిన చెక్క వంటి రుచులు చిన్న అణువులను కలపడం ద్వారా తయారవుతాయి.","sw.st.paint":"ఒక పెయింట్-రెసిన్ కర్మాగారం ఒక రసాయనం రెండు విధాలుగా విడిపోయే చర్యను వాడుతుంది.","sw.st.amtest":"ఒక ద్రవంలో ఒక రకమైన అమీన్ ఉందో లేదో ఉపాధ్యాయులు పరీక్షిస్తారు.","sw.st.fuel":"టోలుయీన్‌ను పెట్రోల్‌లో కలుపుతారు.","sw.st.citrus":"ఒకప్పుడు బైఫినైల్ నిమ్మజాతి పండ్లకు బూజు పట్టకుండా కాపాడేది.","sw.st.nobel":"ఈ చర్యకు గ్రిన్యార్డ్ 1912 లో నోబెల్ బహుమతి పొందారు.","sw.board":"బోర్డు: <b>{rn}</b>, {m} g {r} తో మొదలు.","sw.boardp":"బోర్డు: <b>{rn}</b>, {m} g {r} తో మొదలు.","sw.idea":"కొన్ని చర్యలు ఎంత ఉపయోగకరమంటే, వాటిని కనుగొన్న రసాయన శాస్త్రవేత్త పేరు వాటికి పెట్టారు.","sw.what.wf":"ఇందులో సోడియం ఒక బెంజీన్ వలయాన్ని ఒక చిన్న కార్బన్ సమూహంతో కలుపుతుంది: కొత్త కార్బన్–కార్బన్ బంధం.","sw.what.fi":"ఇందులో సోడియం రెండు బెంజీన్ వలయాలను కలుపుతుంది.","sw.what.gr":"ఇందులో ఒక మెగ్నీషియం సమ్మేళనం C=O కు ఒక కార్బన్ సమూహాన్ని కలుపుతుంది, ఆల్కహాల్ ఏర్పడుతుంది.","sw.what.rt":"ఇందులో ఫినాల్ వలయంపై ఒక –CHO సమూహం చేరుతుంది.","sw.what.ko":"ఇందులో కార్బన్ డయాక్సైడ్ ఫినాల్ వలయంపై ఒక –COOH సమూహాన్ని చేరుస్తుంది.","sw.what.al":"ఇందులో రెండు చిన్న ఆల్డిహైడ్ అణువులు కలిసి ఒకటవుతాయి.","sw.what.ca":"ఇందులో మెథనాల్ విడిపోతుంది: సగం ఆల్కహాల్‌గా, సగం ఆమ్ల లవణంగా మారుతుంది.","sw.what.ga":"ఇందులో ఒక శుద్ధ అమీన్ (నైట్రోజన్ సమ్మేళనం) దశలవారీగా తయారవుతుంది.","sw.what.ho":"ఇందులో ఒక అమైడ్ ఒక కార్బన్‌ను కోల్పోయి అమీన్‌గా మారుతుంది.","sw.what.cb":"ఇందులో ఒక అమీన్ క్లోరోఫామ్‌తో దుర్వాసన గల ఉత్పన్నాన్ని ఇస్తుంది, దీన్ని పరీక్షగా వాడతారు.","sw.recipe":"వంటకం: ప్రతి {Mx} g {r} నుండి గరిష్ఠంగా {Mp} g {pr} రావచ్చు. కాబట్టి {m} g నుండి గరిష్ఠంగా {m} × {Mp} ÷ {Min} {e} <b>{g} g</b>.","sw.y100":"100 % దిగుబడి వద్ద మొత్తం {g} g వస్తుంది. నిజమైన చర్యల్లో దాదాపు ఎప్పుడూ కొంత పోతుంది.","sw.y":"నిజమైన చర్యల్లో కొంత పోతుంది. {y} % దిగుబడి (మీరు నిజంగా సేకరించే భాగం) వద్ద: {g} × {y} ÷ 100 {e} <b>{a} g</b>.","sw.safe.cb":"జాగ్రత్త: ఉత్పన్నం విషపూరితం, భయంకరమైన వాసన కలది, కాబట్టి దీన్ని ఉపాధ్యాయులు మాత్రమే, చాలా కొద్ది మొత్తంలో, పొగ గూడు (ఫ్యూమ్ కప్‌బోర్డ్) లో చేస్తారు.","sw.safe":"జాగ్రత్త: ఈ రసాయనాలు చర్యాశీలమైనవి లేదా విషపూరితమైనవి; శిక్షణ పొందినవారు మాత్రమే ప్రయోగశాలలో వాడతారు. ఇంట్లో ఎప్పుడూ కాదు.","sw.try":"ప్రయత్నించండి: దిగుబడి స్లైడర్ జరిపి, వాస్తవ దిగుబడి మారడం చూడండి.",
  "name":"పేరుగల కర్బన చర్యలు",
  "fsub":"కనుగొన్నవారి పేర్లతో ప్రసిద్ధ చర్యలు: క్రియాజనకాలు + కారకం (పరిస్థితులు) → ఉత్పన్నాలు",
  "idea":"కొన్ని కర్బన చర్యలు ఎంత ఉపయోగకరమంటే అవి కనుగొన్న రసాయన శాస్త్రవేత్తల పేర్లతో పిలువబడతాయి. ప్రతి ఒక్కటి ఒక ప్రత్యేక మార్పు చేస్తుంది: వర్ట్జ్–ఫిట్టిగ్, ఫిట్టిగ్ సోడియంతో కార్బన్ సమూహాలను కలుపుతాయి; గ్రిన్యార్డ్ కారకాలు C=O కు చేరి ఆల్కహాల్‌లను ఇస్తాయి; రైమర్–టీమన్, కోల్బే ఫినాల్ వలయంపై –CHO లేదా –COOH ను ఉంచుతాయి; ఆల్డాల్ సంఘననం, కానిజారో చర్య ఆల్డిహైడ్‌కు α-హైడ్రోజన్ ఉందా లేదా అనే దానిపై ఆధారపడతాయి; గాబ్రియల్, హాఫ్‌మన్ అమీన్‌లను ఇస్తాయి; కార్బిలమీన్ చర్య 1° అమీన్‌ల పరీక్ష. ఒక చర్యను ఎంచుకుని దాని సమీకరణాన్ని దశలవారీగా చూసి, ఇచ్చిన ద్రవ్యరాశి నుండి ఎంత ఉత్పన్నం వస్తుందో లెక్కించండి.",
  "p.rx":"చర్య","p.m":"ప్రధాన క్రియాజనకం ద్రవ్యరాశి","p.y":"శాత దిగుబడి",
  "ex.aspirin":"💊 ఆస్పిరిన్ కోసం సాలిసిలిక్ ఆమ్లం (మందుల దుకాణం)","ex.perfume":"🌸 పరిమళాల కోసం సాలిసిలాల్డిహైడ్","ex.cinnamon":"🍂 ఆల్డాల్: దాల్చిన చెక్క వంటి రుచులు (వంటగది)","ex.paint":"🎨 పెయింట్ రెజిన్ కర్మాగారంలో కానిజారో","ex.amtest":"🧪 కార్బిలమీన్ పరీక్ష (ఉపాధ్యాయుడు మాత్రమే)","ex.fuel":"⛽ పెట్రోల్ కోసం టోలీన్ (వర్ట్జ్–ఫిట్టిగ్)","ex.citrus":"🍋 నిమ్మ, నారింజ రక్షణకు బైఫినైల్ (మార్కెట్)","ex.nobel":"🏆 గ్రిన్యార్డ్ కారకం (నోబెల్ 1912)",
  "rn":"వర్ట్జ్–ఫిట్టిగ్ చర్య|ఫిట్టిగ్ చర్య|గ్రిన్యార్డ్ చర్య|రైమర్–టీమన్ చర్య|కోల్బే చర్య|ఆల్డాల్ సంఘననం|కానిజారో చర్య|గాబ్రియల్ థాలిమైడ్ సంశ్లేషణ|హాఫ్‌మన్ బ్రోమమైడ్ విఘటనం|కార్బిలమీన్ చర్య",
  "v.rx":"చర్య","v.r":"ప్రధాన క్రియాజనకం","v.p":"ఉత్పన్నం","v.n":"క్రియాజనకం పరిమాణం","v.t":"సైద్ధాంతిక దిగుబడి","v.a":"వాస్తవ దిగుబడి",
  "u.mol":"{n} మోల్",
  "k.dry":"పొడి ఈథర్","k.add":"C=O కు చేరిక","k.water":"నీరు, H⁺","k.warm":"గోరువెచ్చగా, 340 K","k.acid":"ఆమ్లీకరణ, H⁺","k.ko":"400 K, 4–7 వాతావరణాలు","k.dil":"విలీన NaOH","k.heat":"వేడిచేయడం","k.conc":"50 % KOH","k.base":"క్షారం","k.hyd":"జలవిశ్లేషణ",
  "s.fuel":"పెట్రోల్ బంక్","s.fruit":"పండ్ల మార్కెట్","s.res":"పరిశోధన ప్రయోగశాల","s.perf":"పరిమళం","s.pharm":"మందుల దుకాణం","s.kitch":"వంటింటి మసాలాలు","s.paint":"పెయింట్ కర్మాగారం","s.test":"పాఠశాల ప్రయోగశాల",
  "c.wf":"కొత్త C–C బంధం: Ar–R","c.fi":"రెండు వలయాలు కలిశాయి: Ar–Ar","c.gr":"R–MgX, C=O కు చేరుతుంది","c.rt":"–CHO ఆర్థో వద్ద","c.ko":"–COOH ఆర్థో వద్ద","c.al":"α-హైడ్రోజన్ అవసరం","c.ca":"α-H లేదు: సగం క్షయకరణం, సగం ఆక్సీకరణం","c.ga":"శుద్ధ 1° అమీన్","c.ho":"ఒక కార్బన్ తక్కువ అమీన్","c.cb":"1° అమీన్‌ల పరీక్ష",
  "c.warn":"⚠ విషపూరితం, దుర్వాసన: ఉపాధ్యాయుడు మాత్రమే, ధూమ గదిలో","c.safe":"భద్రతా సామగ్రితో ఉపాధ్యాయుడు చేస్తారు",
  "t1":"{m} g {r} = {n} మోల్. సమీకరణం ప్రకారం ప్రతి మోల్‌కు {k} మోల్ {p}, కాబట్టి గరిష్ఠంగా {g} g ({t} మోల్) ఏర్పడుతుంది; {y} % దిగుబడి వద్ద {a} g వస్తుంది.",
  "t2.wf":"వర్ట్జ్–ఫిట్టిగ్: ఏరిల్ హాలైడ్, ఆల్కైల్ హాలైడ్ పొడి ఈథర్‌లో సోడియంతో కలిసి కొత్త C–C బంధాన్ని ఏర్పరుస్తాయి (C₆H₅Br + CH₃Br + 2 Na → C₆H₅CH₃ + 2 NaBr). సోడియం నీటితో చర్య జరుపుతుంది కాబట్టి ఈథర్ పొడిగా ఉండాలి.",
  "t2.fi":"ఫిట్టిగ్: రెండు ఏరిల్ హాలైడ్‌లు పొడి ఈథర్‌లో సోడియంతో జతకూడి వలయాలను నేరుగా కలుపుతాయి (2 C₆H₅Cl + 2 Na → C₆H₅–C₆H₅ + 2 NaCl). రెండు మోల్‌ల ఏరిల్ హాలైడ్ ఒక మోల్ బైఫినైల్ ఇస్తుంది.",
  "t2.gr":"గ్రిన్యార్డ్: పొడి ఈథర్‌లో R–X + Mg నుండి R–MgX వస్తుంది, దాని కార్బన్ కార్బ్ఆనయాన్‌లా ప్రవర్తిస్తుంది. ఇది C=O కు చేరి, తర్వాత నీటితో ఆల్కహాల్ ఇస్తుంది: మీథనేల్ → 1°, ఇతర ఆల్డిహైడ్‌లు → 2°, కీటోన్‌లు → 3° (CH₃MgBr + ప్రొపనోన్ → 2-మిథైల్‌ప్రొపేన్-2-ఆల్).",
  "t2.rt":"రైమర్–టీమన్: ఫినాల్‌ను క్లోరోఫార్మ్, జల NaOH తో గోరువెచ్చగా చేసి, తర్వాత ఆమ్లీకరిస్తే ఆర్థో స్థానంలో –CHO చేరుతుంది: సాలిసిలాల్డిహైడ్ (2-హైడ్రాక్సీబెంజాల్డిహైడ్). చురుకైన మధ్యస్థం డైక్లోరోకార్బీన్, :CCl₂.",
  "t2.ko":"కోల్బే చర్య: సోడియం ఫినాక్సైడ్‌ను సుమారు 400 K, 4–7 వాతావరణాల వద్ద CO₂ తో వేడిచేసి ఆమ్లీకరిస్తారు; ఆర్థో స్థానంలో –COOH చేరి సాలిసిలిక్ ఆమ్లం (2-హైడ్రాక్సీబెంజోయిక్ ఆమ్లం) వస్తుంది.",
  "t2.al":"ఆల్డాల్ సంఘననం: α-హైడ్రోజన్ గల ఆల్డిహైడ్ లేదా కీటోన్ విలీన క్షారంలో రెండో అణువుతో చేరుతుంది (2 CH₃CHO → CH₃CH(OH)CH₂CHO: ఆల్డాల్ = ఆల్డిహైడ్ + ఆల్కహాల్). వేడిచేస్తే నీటిని కోల్పోయి బ్యూట్-2-ఈనాల్ ఇస్తుంది.",
  "t2.ca":"కానిజారో: α-హైడ్రోజన్ లేని ఆల్డిహైడ్ (మీథనేల్, బెంజాల్డిహైడ్) గాఢ క్షారంలో సగం ఆల్కహాల్‌గా క్షయకరణం, సగం కార్బాక్సిలేట్‌గా ఆక్సీకరణం చెందుతుంది (2 HCHO + KOH → CH₃OH + HCOOK).",
  "t2.ga":"గాబ్రియల్ థాలిమైడ్ సంశ్లేషణ: థాలిమైడ్ + KOH పొటాషియం థాలిమైడ్ ఇస్తుంది, అది ఆల్కైల్ హాలైడ్‌తో చర్య జరుపుతుంది; తర్వాత క్షార జలవిశ్లేషణ శుద్ధ 1° అమీన్‌ను విడుదల చేస్తుంది. ఏరిల్ హాలైడ్‌లు ఇలా ప్రతిక్షేపణ చెందవు కాబట్టి ఏరిల్ అమీన్‌లు రావు.",
  "t2.ho":"హాఫ్‌మన్ బ్రోమమైడ్ విఘటనం: అమైడ్‌ను Br₂, NaOH తో గోరువెచ్చగా చేస్తే దాని C=O కార్బన్ కార్బొనేట్‌గా పోయి ఒక కార్బన్ తక్కువ 1° అమీన్ వస్తుంది (CH₃CONH₂ + Br₂ + 4 NaOH → CH₃NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O).",
  "t2.cb":"కార్బిలమీన్ చర్య: 1° అమీన్ (ఆలిఫాటిక్ లేదా ఆరోమాటిక్) క్లోరోఫార్మ్, ఆల్కహాలిక్ KOH తో వేడిచేస్తే చాలా దుర్వాసన గల ఐసోసయనైడ్ R–NC ఇస్తుంది. 2°, 3° అమీన్‌లు చర్య జరపవు, కాబట్టి ఇది 1° అమీన్‌ల పరీక్ష.",
  "t3":"అడగండి: ఈ చర్య ఏ కొత్త బంధాన్ని ఏర్పరుస్తుంది (C–C, C–O లేదా C–N), ప్రధాన క్రియాజనకం నుండి ఉత్పన్నానికి కార్బన్ పరమాణువుల సంఖ్య ఎలా మారుతుంది?",
  "t4.wf":"టోలీన్ (మిథైల్‌బెంజీన్) ఆక్టేన్ సంఖ్యను పెంచడానికి పెట్రోల్‌లో కలుపుతారు, ఇది సాధారణ ద్రావణి కూడా. పరిశ్రమ దీన్ని పెట్రోలియం నుండి పొందుతుంది; వర్ట్జ్–ఫిట్టిగ్ పాఠ్యపుస్తక మార్గం.",
  "t4.fi":"రవాణాలో నిమ్మ, నారింజ పండ్లకు బూజు పట్టకుండా (ఆహార సంకలితం E230), కర్మాగారాల్లో ఉష్ణ బదిలీ ద్రవంగా బైఫినైల్ వాడబడింది.",
  "t4.gr":"విక్టర్ గ్రిన్యార్డ్ ఈ కారకాలకు 1912 నోబెల్ బహుమతి పొందారు. ఇవి మందులు, పరిమళాలు, ప్లాస్టిక్‌ల కోసం కొత్త C–C బంధాలను నిర్మిస్తాయి; నీరు, గాలికి దూరంగా ఉంచాలి.",
  "t4.rt":"సాలిసిలాల్డిహైడ్ నుండి కూమరిన్ తయారుచేస్తారు, దాని వాసన తాజాగా కోసిన ఎండుగడ్డిలా ఉంటుంది, పరిమళాల్లో వాడతారు. ఈ చర్య దిగుబడి సాధారణం, తరచుగా 30–50 % మాత్రమే.",
  "t4.ko":"సాలిసిలిక్ ఆమ్లాన్ని ఇథనోయిక్ అన్‌హైడ్రైడ్‌తో ఎసిటైలేట్ చేసి ఆస్పిరిన్ (ఎసిటైల్‌సాలిసిలిక్ ఆమ్లం) తయారుచేస్తారు, ఇది అత్యధికంగా వాడే మందుల్లో ఒకటి; చర్మ సంరక్షణ ఉత్పత్తుల్లో కూడా వాడతారు.",
  "t4.al":"బెంజాల్డిహైడ్, ఈథనేల్ మిశ్రమ ఆల్డాల్ సిన్నమాల్డిహైడ్‌ను ఇస్తుంది, ఇదే దాల్చిన చెక్క రుచి. ఆల్డాల్ చర్యలు అనేక రుచి, పరిమళ, ఔషధ అణువులను నిర్మిస్తాయి.",
  "t4.ca":"కర్మాగారాల్లో మీథనేల్, ఈథనేల్ నుండి పెంటాఎరిథ్రిటాల్ తయారీలో కానిజారో దశ వాడతారు; ఇది ఆల్కిడ్ పెయింట్ రెజిన్‌లు, వార్నిష్‌లలోకి వెళ్తుంది.",
  "t4.ga":"హాలోఆల్కేన్ అమ్మోనోలిసిస్ 1°, 2°, 3° అమీన్‌ల మిశ్రమం ఇస్తుంది; గాబ్రియల్ పద్ధతి 1° అమీన్‌ను మాత్రమే ఇస్తుంది, అందుకే మందుల కోసం శుద్ధ అమీన్‌ల తయారీకి ఉపయోగకరం.",
  "t4.ho":"ఇది కార్బన్ గొలుసును ఒక పరమాణువు తగ్గిస్తుంది: అందుబాటులో ఉన్న ఆమ్లం లేదా అమైడ్ కంటే ఒక కార్బన్ తక్కువ అమీన్ కావాలంటే ఉపయోగకరం.",
  "t4.cb":"ఇది ప్రయోగశాల పరీక్ష మాత్రమే: ఐసోసయనైడ్‌లు విషపూరితమైనవి, దుర్వాసన గలవి, కాబట్టి ఉపాధ్యాయుడు చాలా కొద్ది మొత్తంలో ధూమ గదిలో చేస్తారు. విద్యార్థులు ఇంట్లో ఎప్పుడూ ప్రయత్నించకూడదు.",
  "t5":"భద్రత: ఈ చర్యల్లో చురుకైన లేదా విషపూరిత రసాయనాలు (సోడియం, క్లోరోఫార్మ్, బ్రోమిన్, బలమైన క్షారం) వాడతారు. శిక్షణ పొందినవారు మాత్రమే కళ్లజోడు, చేతి తొడుగులు, ధూమ గది గల ప్రయోగశాలలో చేస్తారు; ఇంట్లో ఎప్పుడూ ప్రయత్నించవద్దు.",
  "q1":"బోర్డుపై: {m} g {r} పై {x} జరుగుతుంది. {y} % దిగుబడి వద్ద ఎంత {p} ఏర్పడుతుంది?",
  "s1a":"n = {m} ÷ {M} = {n} మోల్",
  "s1b":"ఉత్పన్నం: {n} × {k} = {t} మోల్; × {Mp} గ్రా/మోల్ = {g} g (సైద్ధాంతిక)",
  "a1":"{a} g {p}",
  "q2":"చర్య పేరు చెప్పండి: {e} ({c}).",
  "s2a":"ఏమి మారుతుందో చూడండి: {c}.",
  "s2b":"ఇది {x}.",
  "q3":"ప్రధాన కర్బన ఉత్పన్నాన్ని ఊహించండి: {e} ({x}).",
  "q4":"ఒక ప్రయోగశాల {x} ద్వారా {m} g {r} నుండి {a} g {p} పొందుతుంది. శాత దిగుబడి ఎంత?",
  "s4a":"సైద్ధాంతిక: {m} ÷ {M} × {k} × {Mp} = {g} g",
  "q5":"{f} కార్బిలమీన్ పరీక్షను ఇస్తుందా (ఉపాధ్యాయుడు చేస్తారు)?",
  "s5a":"1° అమీన్‌లు (R–NH₂ లేదా Ar–NH₂) మాత్రమే CHCl₃, ఆల్కహాలిక్ KOH తో ఐసోసయనైడ్ ఇస్తాయి.",
  "s5.y":"ఇది 1° అమీన్ (–NH₂), కాబట్టి దుర్వాసన గల ఐసోసయనైడ్ ఏర్పడుతుంది.",
  "s5.n":"ఇది 1° అమీన్ కాదు, కాబట్టి ఐసోసయనైడ్ ఏర్పడదు.",
  "a5.y":"అవును","a5.n":"లేదు"
 },
 ta:{
   "sw.st.aspirin":"மருந்தகங்கள் சாலிசிலிக் அமிலத்திலிருந்து செய்யப்படும் ஆஸ்பிரினை விற்கின்றன.","sw.st.perfume":"வாசனைத் திரவியத் தயாரிப்பாளர்களுக்குச் சாலிசிலால்டிஹைடு தேவை.","sw.st.cinnamon":"இலவங்கப்பட்டை போன்ற சுவைகள் சிறு மூலக்கூறுகளை இணைத்து உருவாக்கப்படுகின்றன.","sw.st.paint":"ஒரு வண்ணப்பூச்சு-பிசின் தொழிற்சாலை ஒரு வேதிப்பொருள் இரண்டு வழிகளில் பிரியும் வினையைப் பயன்படுத்துகிறது.","sw.st.amtest":"ஒரு திரவத்தில் ஒரு குறிப்பிட்ட வகை அமீன் உள்ளதா என்று ஆசிரியர் சோதிக்கிறார்.","sw.st.fuel":"டொலுயீன் பெட்ரோலில் கலக்கப்படுகிறது.","sw.st.citrus":"ஒருகாலத்தில் பைஃபீனைல் எலுமிச்சை வகைப் பழங்கள் பூஞ்சை பிடிக்காமல் காத்தது.","sw.st.nobel":"இந்த வினைக்காக கிரிக்னார்டு 1912 இல் நோபல் பரிசு பெற்றார்.","sw.board":"பலகை: <b>{rn}</b>, {r} இன் {m} g இலிருந்து தொடக்கம்.","sw.boardp":"பலகை: <b>{rn}</b>, {r} இன் {m} g இலிருந்து தொடக்கம்.","sw.idea":"சில வினைகள் மிகப் பயனுள்ளவை என்பதால் அவற்றைக் கண்டறிந்த வேதியியலாளரின் பெயரைத் தாங்குகின்றன.","sw.what.wf":"இதில் சோடியம் ஒரு பென்சீன் வளையத்தை ஒரு சிறு கார்பன் தொகுதியுடன் இணைக்கிறது: ஒரு புதிய கார்பன்–கார்பன் பிணைப்பு.","sw.what.fi":"இதில் சோடியம் இரண்டு பென்சீன் வளையங்களை ஒன்றாக இணைக்கிறது.","sw.what.gr":"இதில் ஒரு மெக்னீசியம் சேர்மம் C=O உடன் ஒரு கார்பன் தொகுதியைச் சேர்த்து ஆல்கஹாலைத் தருகிறது.","sw.what.rt":"இதில் ஃபீனால் வளையத்தின் மீது ஒரு –CHO தொகுதி சேர்க்கப்படுகிறது.","sw.what.ko":"இதில் கார்பன் டைஆக்சைடு ஃபீனால் வளையத்தின் மீது ஒரு –COOH தொகுதியைச் சேர்க்கிறது.","sw.what.al":"இதில் இரண்டு சிறு ஆல்டிஹைடு மூலக்கூறுகள் இணைந்து ஒன்றாகின்றன.","sw.what.ca":"இதில் மெத்தனால் பிரிகிறது: பாதி ஆல்கஹாலாகவும், பாதி அமில உப்பாகவும் மாறுகிறது.","sw.what.ga":"இதில் ஒரு தூய அமீன் (நைட்ரஜன் சேர்மம்) படிப்படியாக உருவாக்கப்படுகிறது.","sw.what.ho":"இதில் ஒரு அமைடு ஒரு கார்பனை இழந்து அமீனாக மாறுகிறது.","sw.what.cb":"இதில் ஒரு அமீன் குளோரோஃபார்முடன் துர்நாற்றம் வீசும் விளைபொருளைத் தருகிறது; இது சோதனையாகப் பயன்படுகிறது.","sw.recipe":"செய்முறை: ஒவ்வொரு {Mx} g {r} அதிகபட்சம் {Mp} g {pr} தரலாம். எனவே {m} g அதிகபட்சம் {m} × {Mp} ÷ {Min} {e} <b>{g} g</b> தரும்.","sw.y100":"100 % விளைச்சலில் முழு {g} g கிடைக்கும். உண்மையான வினைகளில் எப்போதும் சிறிது இழப்பு உண்டு.","sw.y":"உண்மையான வினைகளில் சிறிது இழப்பு உண்டு. {y} % விளைச்சலில் (நீங்கள் உண்மையில் சேகரிக்கும் பங்கு): {g} × {y} ÷ 100 {e} <b>{a} g</b>.","sw.safe.cb":"பாதுகாப்பு: விளைபொருள் நச்சானது, மோசமாக நாறும், எனவே ஆசிரியர் மட்டுமே மிகச் சிறிய அளவில் புகைக் கூண்டில் (ஃப்யூம் கப்போர்டு) இதைச் செய்வார்.","sw.safe":"பாதுகாப்பு: இந்த வேதிப்பொருள்கள் வினைத்திறன் மிக்கவை அல்லது நச்சானவை; பயிற்சி பெற்றவர்கள் மட்டுமே ஆய்வகத்தில் பயன்படுத்துவர். வீட்டில் ஒருபோதும் வேண்டாம்.","sw.try":"செய்து பாருங்கள்: விளைச்சல் நழுவியை நகர்த்தி, உண்மை விளைச்சல் மாறுவதைப் பாருங்கள்.",
  "name":"பெயரிடப்பட்ட கரிம வினைகள்",
  "fsub":"கண்டுபிடித்தவர்களின் பெயர் கொண்ட புகழ்பெற்ற வினைகள்: வினைபடுபொருள்கள் + வினைப்பொருள் (நிலைகள்) → விளைபொருள்கள்",
  "idea":"சில கரிம வினைகள் மிகவும் பயனுள்ளவை என்பதால் அவற்றைக் கண்டுபிடித்த வேதியியலாளர்களின் பெயரால் அழைக்கப்படுகின்றன. ஒவ்வொன்றும் ஒரு குறிப்பிட்ட மாற்றத்தைச் செய்கிறது: உர்ட்ஸ்–ஃபிட்டிக், ஃபிட்டிக் சோடியம் மூலம் கார்பன் தொகுதிகளை இணைக்கின்றன; கிரிக்னார்டு வினைப்பொருள்கள் C=O உடன் சேர்ந்து ஆல்கஹால்களைத் தருகின்றன; ரைமர்–டீமன், கோல்பே ஃபீனால் வளையத்தில் –CHO அல்லது –COOH ஐச் சேர்க்கின்றன; ஆல்டால் குறுக்கமும் கனிசாரோ வினையும் ஆல்டிஹைடில் α-ஹைட்ரஜன் உள்ளதா என்பதைப் பொறுத்தவை; காப்ரியல், ஹாஃப்மன் அமீன்களைத் தருகின்றன; கார்பிலமீன் வினை 1° அமீன்களுக்கான சோதனை. ஒரு வினையைத் தேர்ந்தெடுத்து அதன் சமன்பாட்டைப் படிப்படியாகப் பார்த்து, கொடுத்த நிறையிலிருந்து எவ்வளவு விளைபொருள் கிடைக்கும் எனக் கணக்கிடுங்கள்.",
  "p.rx":"வினை","p.m":"முதன்மை வினைபடுபொருள் நிறை","p.y":"சதவீத விளைச்சல்",
  "ex.aspirin":"💊 ஆஸ்பிரினுக்கு சாலிசிலிக் அமிலம் (மருந்தகம்)","ex.perfume":"🌸 வாசனைத் திரவியத்துக்கு சாலிசிலால்டிஹைடு","ex.cinnamon":"🍂 ஆல்டால்: இலவங்கப்பட்டை போன்ற சுவைகள் (சமையலறை)","ex.paint":"🎨 பெயிண்ட் பிசின் தொழிற்சாலையில் கனிசாரோ","ex.amtest":"🧪 கார்பிலமீன் சோதனை (ஆசிரியர் மட்டும்)","ex.fuel":"⛽ பெட்ரோலுக்கு டொலுயீன் (உர்ட்ஸ்–ஃபிட்டிக்)","ex.citrus":"🍋 எலுமிச்சை, ஆரஞ்சு பாதுகாப்புக்கு பைஃபீனைல் (சந்தை)","ex.nobel":"🏆 கிரிக்னார்டு வினைப்பொருள் (நோபல் 1912)",
  "rn":"உர்ட்ஸ்–ஃபிட்டிக் வினை|ஃபிட்டிக் வினை|கிரிக்னார்டு வினை|ரைமர்–டீமன் வினை|கோல்பே வினை|ஆல்டால் குறுக்கம்|கனிசாரோ வினை|காப்ரியல் தாலிமைடு தொகுப்பு|ஹாஃப்மன் புரோமமைடு சிதைவு|கார்பிலமீன் வினை",
  "v.rx":"வினை","v.r":"முதன்மை வினைபடுபொருள்","v.p":"விளைபொருள்","v.n":"வினைபடுபொருள் அளவு","v.t":"கொள்கை விளைச்சல்","v.a":"உண்மை விளைச்சல்",
  "u.mol":"{n} மோல்",
  "k.dry":"உலர் ஈதர்","k.add":"C=O உடன் சேர்க்கை","k.water":"நீர், H⁺","k.warm":"வெதுவெதுப்பு, 340 K","k.acid":"அமிலமாக்கல், H⁺","k.ko":"400 K, 4–7 வளிமண்டலம்","k.dil":"நீர்த்த NaOH","k.heat":"சூடாக்கல்","k.conc":"50 % KOH","k.base":"காரம்","k.hyd":"நீராற்பகுப்பு",
  "s.fuel":"பெட்ரோல் பம்ப்","s.fruit":"பழச் சந்தை","s.res":"ஆராய்ச்சி ஆய்வகம்","s.perf":"வாசனைத் திரவியம்","s.pharm":"மருந்தகம்","s.kitch":"சமையலறை மசாலா","s.paint":"பெயிண்ட் தொழிற்சாலை","s.test":"பள்ளி ஆய்வகம்",
  "c.wf":"புதிய C–C பிணைப்பு: Ar–R","c.fi":"இரு வளையங்கள் இணைப்பு: Ar–Ar","c.gr":"R–MgX, C=O உடன் சேர்கிறது","c.rt":"–CHO ஆர்த்தோவில்","c.ko":"–COOH ஆர்த்தோவில்","c.al":"α-ஹைட்ரஜன் தேவை","c.ca":"α-H இல்லை: பாதி ஒடுக்கம், பாதி ஆக்சிஜனேற்றம்","c.ga":"தூய 1° அமீன்","c.ho":"ஒரு கார்பன் குறைந்த அமீன்","c.cb":"1° அமீன் சோதனை",
  "c.warn":"⚠ நச்சு, துர்நாற்றம்: ஆசிரியர் மட்டும், புகைக்கூண்டில்","c.safe":"பாதுகாப்புக் கருவிகளுடன் ஆசிரியர் செய்வார்",
  "t1":"{m} g {r} = {n} மோல். சமன்பாட்டின்படி ஒரு மோலுக்கு {k} மோல் {p}, எனவே அதிகபட்சம் {g} g ({t} மோல்) உருவாகும்; {y} % விளைச்சலில் {a} g கிடைக்கும்.",
  "t2.wf":"உர்ட்ஸ்–ஃபிட்டிக்: அரைல் ஹாலைடும் ஆல்கைல் ஹாலைடும் உலர் ஈதரில் சோடியத்தால் இணைந்து புதிய C–C பிணைப்பை உருவாக்குகின்றன (C₆H₅Br + CH₃Br + 2 Na → C₆H₅CH₃ + 2 NaBr). சோடியம் நீருடன் வினைபுரிவதால் ஈதர் உலர்ந்திருக்க வேண்டும்.",
  "t2.fi":"ஃபிட்டிக்: இரண்டு அரைல் ஹாலைடுகள் உலர் ஈதரில் சோடியத்துடன் இணைந்து வளையங்களை நேரடியாக இணைக்கின்றன (2 C₆H₅Cl + 2 Na → C₆H₅–C₆H₅ + 2 NaCl). இரண்டு மோல் அரைல் ஹாலைடு ஒரு மோல் பைஃபீனைல் தருகிறது.",
  "t2.gr":"கிரிக்னார்டு: உலர் ஈதரில் R–X + Mg இலிருந்து R–MgX கிடைக்கிறது, அதன் கார்பன் கார்பனயனி போல் செயல்படுகிறது. இது C=O உடன் சேர்ந்து, பின் நீரால் ஆல்கஹால் தருகிறது: மெத்தனேல் → 1°, பிற ஆல்டிஹைடுகள் → 2°, கீட்டோன்கள் → 3° (CH₃MgBr + புரோப்பனோன் → 2-மெத்தில்புரோப்பேன்-2-ஆல்).",
  "t2.rt":"ரைமர்–டீமன்: ஃபீனாலை குளோரோஃபார்ம், நீர்த்த NaOH உடன் வெதுவெதுப்பாக்கி பின் அமிலமாக்கினால் ஆர்த்தோ இடத்தில் –CHO சேர்கிறது: சாலிசிலால்டிஹைடு (2-ஹைட்ராக்சிபென்சால்டிஹைடு). வினைத்திறன் மிக்க இடைநிலை டைகுளோரோகார்பீன், :CCl₂.",
  "t2.ko":"கோல்பே வினை: சோடியம் ஃபீனாக்சைடை சுமார் 400 K, 4–7 வளிமண்டலத்தில் CO₂ உடன் சூடாக்கி அமிலமாக்குகின்றனர்; ஆர்த்தோ இடத்தில் –COOH சேர்ந்து சாலிசிலிக் அமிலம் (2-ஹைட்ராக்சிபென்சாயிக் அமிலம்) கிடைக்கிறது.",
  "t2.al":"ஆல்டால் குறுக்கம்: α-ஹைட்ரஜன் உள்ள ஆல்டிஹைடு அல்லது கீட்டோன் நீர்த்த காரத்தில் இரண்டாவது மூலக்கூறுடன் சேர்கிறது (2 CH₃CHO → CH₃CH(OH)CH₂CHO: ஆல்டால் = ஆல்டிஹைடு + ஆல்கஹால்). சூடாக்கினால் நீரை இழந்து பியூட்-2-ஈனால் தருகிறது.",
  "t2.ca":"கனிசாரோ: α-ஹைட்ரஜன் இல்லாத ஆல்டிஹைடு (மெத்தனேல், பென்சால்டிஹைடு) அடர் காரத்தில் பாதி ஆல்கஹாலாக ஒடுக்கமும் பாதி கார்பாக்சிலேட்டாக ஆக்சிஜனேற்றமும் அடைகிறது (2 HCHO + KOH → CH₃OH + HCOOK).",
  "t2.ga":"காப்ரியல் தாலிமைடு தொகுப்பு: தாலிமைடு + KOH பொட்டாசியம் தாலிமைடு தருகிறது, அது ஆல்கைல் ஹாலைடுடன் வினைபுரிகிறது; பின் கார நீராற்பகுப்பு தூய 1° அமீனை விடுவிக்கிறது. அரைல் ஹாலைடுகள் இவ்வாறு பதிலீடு அடையாததால் அரைல் அமீன்கள் கிடைக்காது.",
  "t2.ho":"ஹாஃப்மன் புரோமமைடு சிதைவு: அமைடை Br₂, NaOH உடன் வெதுவெதுப்பாக்கினால் அதன் C=O கார்பன் கார்பனேட்டாக வெளியேறி ஒரு கார்பன் குறைந்த 1° அமீன் கிடைக்கிறது (CH₃CONH₂ + Br₂ + 4 NaOH → CH₃NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O).",
  "t2.cb":"கார்பிலமீன் வினை: 1° அமீன் (அலிஃபாட்டிக் அல்லது அரோமாட்டிக்) குளோரோஃபார்ம், ஆல்கஹால் கலந்த KOH உடன் சூடாக்கினால் மிகவும் துர்நாற்றமுள்ள ஐசோசயனைடு R–NC தருகிறது. 2°, 3° அமீன்கள் வினைபுரிவதில்லை, எனவே இது 1° அமீன்களுக்கான சோதனை.",
  "t3":"கேளுங்கள்: இந்த வினை எந்தப் புதிய பிணைப்பை உருவாக்குகிறது (C–C, C–O அல்லது C–N), முதன்மை வினைபடுபொருளிலிருந்து விளைபொருளுக்குக் கார்பன் அணுக்களின் எண்ணிக்கை எப்படி மாறுகிறது?",
  "t4.wf":"டொலுயீன் (மெத்தில்பென்சீன்) ஆக்டேன் எண்ணை உயர்த்த பெட்ரோலில் கலக்கப்படுகிறது, இது பொதுவான கரைப்பானும் ஆகும். தொழிற்சாலை இதை பெட்ரோலியத்திலிருந்து பெறுகிறது; உர்ட்ஸ்–ஃபிட்டிக் பாடநூல் வழி.",
  "t4.fi":"போக்குவரத்தின்போது எலுமிச்சை, ஆரஞ்சு பூஞ்சை பிடிக்காமல் இருக்க (உணவுச் சேர்க்கை E230), தொழிற்சாலைகளில் வெப்பக் கடத்தும் திரவமாக பைஃபீனைல் பயன்பட்டுள்ளது.",
  "t4.gr":"விக்டர் கிரிக்னார்டு இந்த வினைப்பொருள்களுக்காக 1912 நோபல் பரிசு பெற்றார். இவை மருந்துகள், வாசனைத் திரவியங்கள், நெகிழிகளுக்குப் புதிய C–C பிணைப்புகளை உருவாக்குகின்றன; நீர், காற்றிலிருந்து விலக்கி வைக்க வேண்டும்.",
  "t4.rt":"சாலிசிலால்டிஹைடிலிருந்து கூமரின் தயாரிக்கப்படுகிறது, அது புதிதாக வெட்டிய வைக்கோல் போல் மணக்கிறது, வாசனைத் திரவியங்களில் பயன்படுகிறது. இவ்வினையின் விளைச்சல் மிதமானது, பெரும்பாலும் 30–50 % மட்டுமே.",
  "t4.ko":"சாலிசிலிக் அமிலத்தை எத்தனாயிக் நீரிலியுடன் அசிட்டைலேற்றி ஆஸ்பிரின் (அசிட்டைல்சாலிசிலிக் அமிலம்) தயாரிக்கப்படுகிறது, இது மிக அதிகம் பயன்படும் மருந்துகளில் ஒன்று; தோல் பராமரிப்புப் பொருள்களிலும் பயன்படுகிறது.",
  "t4.al":"பென்சால்டிஹைடு, எத்தனேல் கலப்பு ஆல்டால் சின்னமால்டிஹைடைத் தருகிறது, இதுவே இலவங்கப்பட்டையின் சுவை. ஆல்டால் வினைகள் பல சுவை, வாசனை, மருந்து மூலக்கூறுகளை உருவாக்குகின்றன.",
  "t4.ca":"தொழிற்சாலைகளில் மெத்தனேல், எத்தனேலிலிருந்து பென்டாஎரித்ரிட்டால் தயாரிக்க கனிசாரோ படி பயன்படுகிறது; இது ஆல்கிட் பெயிண்ட் பிசின்கள், வார்னிஷ்களில் சேர்கிறது.",
  "t4.ga":"ஹாலோஆல்கேனின் அம்மோனியாற்பகுப்பு 1°, 2°, 3° அமீன்களின் கலவையைத் தருகிறது; காப்ரியல் முறை 1° அமீனை மட்டும் தருகிறது, அதனால் மருந்துகளுக்குத் தூய அமீன்கள் தயாரிக்கப் பயனுள்ளது.",
  "t4.ho":"இது கார்பன் சங்கிலியை ஒரு அணு குறைக்கிறது: கிடைக்கும் அமிலம் அல்லது அமைடைவிட ஒரு கார்பன் குறைந்த அமீன் தேவைப்படும்போது பயனுள்ளது.",
  "t4.cb":"இது ஆய்வகச் சோதனை மட்டுமே: ஐசோசயனைடுகள் நச்சுத்தன்மையும் துர்நாற்றமும் உடையவை, எனவே ஆசிரியர் மிகச் சிறிய அளவில் புகைக்கூண்டில் செய்வார். மாணவர்கள் வீட்டில் ஒருபோதும் முயலக்கூடாது.",
  "t5":"பாதுகாப்பு: இந்த வினைகளில் வினைத்திறன் மிக்க அல்லது நச்சு வேதிப்பொருள்கள் (சோடியம், குளோரோஃபார்ம், புரோமின், வலுவான காரம்) பயன்படுகின்றன. பயிற்சி பெற்றவர்கள் மட்டுமே கண்ணாடி, கையுறை, புகைக்கூண்டு உள்ள ஆய்வகத்தில் செய்வார்கள்; வீட்டில் ஒருபோதும் முயலாதீர்கள்.",
  "q1":"பலகையில்: {m} g {r} மீது {x} நிகழ்கிறது. {y} % விளைச்சலில் எவ்வளவு {p} உருவாகும்?",
  "s1a":"n = {m} ÷ {M} = {n} மோல்",
  "s1b":"விளைபொருள்: {n} × {k} = {t} மோல்; × {Mp} கி/மோல் = {g} g (கொள்கை)",
  "a1":"{a} g {p}",
  "q2":"வினையின் பெயரைக் கூறுக: {e} ({c}).",
  "s2a":"என்ன மாறுகிறது எனப் பாருங்கள்: {c}.",
  "s2b":"இது {x}.",
  "q3":"முதன்மைக் கரிம விளைபொருளைக் கணிக்க: {e} ({x}).",
  "q4":"ஓர் ஆய்வகம் {x} மூலம் {m} g {r} இலிருந்து {a} g {p} பெறுகிறது. சதவீத விளைச்சல் என்ன?",
  "s4a":"கொள்கை: {m} ÷ {M} × {k} × {Mp} = {g} g",
  "q5":"{f} கார்பிலமீன் சோதனையைத் தருமா (ஆசிரியர் செய்வார்)?",
  "s5a":"1° அமீன்கள் (R–NH₂ அல்லது Ar–NH₂) மட்டுமே CHCl₃, ஆல்கஹால் கலந்த KOH உடன் ஐசோசயனைடு தருகின்றன.",
  "s5.y":"இது 1° அமீன் (–NH₂), எனவே துர்நாற்ற ஐசோசயனைடு உருவாகிறது.",
  "s5.n":"இது 1° அமீன் அல்ல, எனவே ஐசோசயனைடு உருவாகாது.",
  "a5.y":"ஆம்","a5.n":"இல்லை"
 },
 kn:{
   "sw.st.aspirin":"ಔಷಧ ಅಂಗಡಿಗಳು ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲದಿಂದ ತಯಾರಾದ ಆಸ್ಪಿರಿನ್ ಮಾರುತ್ತವೆ.","sw.st.perfume":"ಸುಗಂಧ ದ್ರವ್ಯ ತಯಾರಕರಿಗೆ ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್ ಬೇಕು.","sw.st.cinnamon":"ದಾಲ್ಚಿನ್ನಿಯಂತಹ ರುಚಿಗಳನ್ನು ಸಣ್ಣ ಅಣುಗಳನ್ನು ಜೋಡಿಸಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ.","sw.st.paint":"ಒಂದು ಬಣ್ಣ-ರಾಳದ ಕಾರ್ಖಾನೆ ಒಂದು ರಾಸಾಯನಿಕ ಎರಡು ರೀತಿಯಲ್ಲಿ ಒಡೆಯುವ ಕ್ರಿಯೆಯನ್ನು ಬಳಸುತ್ತದೆ.","sw.st.amtest":"ಒಂದು ದ್ರವದಲ್ಲಿ ಒಂದು ನಿರ್ದಿಷ್ಟ ಬಗೆಯ ಅಮೀನ್ ಇದೆಯೇ ಎಂದು ಶಿಕ್ಷಕರು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.","sw.st.fuel":"ಟೊಲ್ಯೂಯೀನ್ ಅನ್ನು ಪೆಟ್ರೋಲ್‌ಗೆ ಬೆರೆಸಲಾಗುತ್ತದೆ.","sw.st.citrus":"ಒಮ್ಮೆ ಬೈಫಿನೈಲ್ ನಿಂಬೆಜಾತಿ ಹಣ್ಣುಗಳಿಗೆ ಬೂಷ್ಟು ಹಿಡಿಯದಂತೆ ಕಾಪಾಡುತ್ತಿತ್ತು.","sw.st.nobel":"ಈ ಕ್ರಿಯೆಗಾಗಿ ಗ್ರಿಗ್ನಾರ್ಡ್ 1912 ರಲ್ಲಿ ನೊಬೆಲ್ ಪ್ರಶಸ್ತಿ ಪಡೆದರು.","sw.board":"ಫಲಕ: <b>{rn}</b>, {m} g {r} ಯಿಂದ ಆರಂಭ.","sw.boardp":"ಫಲಕ: <b>{rn}</b>, {m} g {r} ಯಿಂದ ಆರಂಭ.","sw.idea":"ಕೆಲವು ಕ್ರಿಯೆಗಳು ಎಷ್ಟು ಉಪಯುಕ್ತವೆಂದರೆ ಅವುಗಳನ್ನು ಕಂಡುಹಿಡಿದ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರ ಹೆಸರನ್ನು ಅವು ಹೊತ್ತಿವೆ.","sw.what.wf":"ಇದರಲ್ಲಿ ಸೋಡಿಯಮ್ ಒಂದು ಬೆಂಜೀನ್ ಉಂಗುರವನ್ನು ಸಣ್ಣ ಕಾರ್ಬನ್ ಗುಂಪಿಗೆ ಜೋಡಿಸುತ್ತದೆ: ಹೊಸ ಕಾರ್ಬನ್–ಕಾರ್ಬನ್ ಬಂಧ.","sw.what.fi":"ಇದರಲ್ಲಿ ಸೋಡಿಯಮ್ ಎರಡು ಬೆಂಜೀನ್ ಉಂಗುರಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ.","sw.what.gr":"ಇದರಲ್ಲಿ ಒಂದು ಮೆಗ್ನೀಸಿಯಮ್ ಸಂಯುಕ್ತ C=O ಗೆ ಒಂದು ಕಾರ್ಬನ್ ಗುಂಪನ್ನು ಸೇರಿಸಿ ಆಲ್ಕೋಹಾಲ್ ಕೊಡುತ್ತದೆ.","sw.what.rt":"ಇದರಲ್ಲಿ ಫೀನಾಲ್ ಉಂಗುರದ ಮೇಲೆ ಒಂದು –CHO ಗುಂಪನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ.","sw.what.ko":"ಇದರಲ್ಲಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಫೀನಾಲ್ ಉಂಗುರದ ಮೇಲೆ ಒಂದು –COOH ಗುಂಪನ್ನು ಸೇರಿಸುತ್ತದೆ.","sw.what.al":"ಇದರಲ್ಲಿ ಎರಡು ಸಣ್ಣ ಆಲ್ಡಿಹೈಡ್ ಅಣುಗಳು ಸೇರಿ ಒಂದಾಗುತ್ತವೆ.","sw.what.ca":"ಇದರಲ್ಲಿ ಮೆಥನಾಲ್ ಒಡೆಯುತ್ತದೆ: ಅರ್ಧ ಆಲ್ಕೋಹಾಲ್ ಆಗುತ್ತದೆ, ಅರ್ಧ ಆಮ್ಲದ ಲವಣ.","sw.what.ga":"ಇದರಲ್ಲಿ ಒಂದು ಶುದ್ಧ ಅಮೀನ್ (ನೈಟ್ರೋಜನ್ ಸಂಯುಕ್ತ) ಹಂತ ಹಂತವಾಗಿ ತಯಾರಾಗುತ್ತದೆ.","sw.what.ho":"ಇದರಲ್ಲಿ ಒಂದು ಅಮೈಡ್ ಒಂದು ಕಾರ್ಬನ್ ಕಳೆದುಕೊಂಡು ಅಮೀನ್ ಆಗುತ್ತದೆ.","sw.what.cb":"ಇದರಲ್ಲಿ ಒಂದು ಅಮೀನ್ ಕ್ಲೋರೋಫಾರ್ಮ್ ಜೊತೆ ದುರ್ವಾಸನೆಯ ಉತ್ಪನ್ನ ಕೊಡುತ್ತದೆ; ಇದನ್ನು ಪರೀಕ್ಷೆಯಾಗಿ ಬಳಸುತ್ತಾರೆ.","sw.recipe":"ಪಾಕವಿಧಾನ: ಪ್ರತಿ {Mx} g {r} ಗರಿಷ್ಠ {Mp} g {pr} ಕೊಡಬಹುದು. ಆದ್ದರಿಂದ {m} g ಗರಿಷ್ಠ {m} × {Mp} ÷ {Min} {e} <b>{g} g</b> ಕೊಡುತ್ತದೆ.","sw.y100":"100 % ಇಳುವರಿಯಲ್ಲಿ ಪೂರ್ತಿ {g} g ಸಿಗುತ್ತದೆ. ನಿಜವಾದ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಯಾವಾಗಲೂ ಸ್ವಲ್ಪ ನಷ್ಟವಾಗುತ್ತದೆ.","sw.y":"ನಿಜವಾದ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ನಷ್ಟವಾಗುತ್ತದೆ. {y} % ಇಳುವರಿಯಲ್ಲಿ (ನೀವು ನಿಜವಾಗಿ ಸಂಗ್ರಹಿಸುವ ಪಾಲು): {g} × {y} ÷ 100 {e} <b>{a} g</b>.","sw.safe.cb":"ಸುರಕ್ಷತೆ: ಉತ್ಪನ್ನ ವಿಷಕಾರಿ ಮತ್ತು ಭಯಂಕರ ವಾಸನೆಯದು, ಆದ್ದರಿಂದ ಶಿಕ್ಷಕರು ಮಾತ್ರ ಬಹಳ ಸಣ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ (ಫ್ಯೂಮ್ ಕಪ್‌ಬೋರ್ಡ್) ಇದನ್ನು ಮಾಡುತ್ತಾರೆ.","sw.safe":"ಸುರಕ್ಷತೆ: ಈ ರಾಸಾಯನಿಕಗಳು ಕ್ರಿಯಾಶೀಲ ಅಥವಾ ವಿಷಕಾರಿ; ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬಳಸುತ್ತಾರೆ. ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಬೇಡ.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಇಳುವರಿ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ನಿಜವಾದ ಇಳುವರಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಹೆಸರಿನ ಸಾವಯವ ಕ್ರಿಯೆಗಳು",
  "fsub":"ಕಂಡುಹಿಡಿದವರ ಹೆಸರಿನ ಪ್ರಸಿದ್ಧ ಕ್ರಿಯೆಗಳು: ಕ್ರಿಯಾಕಾರಿಗಳು + ಕಾರಕ (ಸ್ಥಿತಿಗಳು) → ಉತ್ಪನ್ನಗಳು",
  "idea":"ಕೆಲವು ಸಾವಯವ ಕ್ರಿಯೆಗಳು ಎಷ್ಟು ಉಪಯುಕ್ತವೆಂದರೆ ಅವುಗಳನ್ನು ಕಂಡುಹಿಡಿದ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರ ಹೆಸರಿನಿಂದ ಕರೆಯಲಾಗುತ್ತದೆ. ಪ್ರತಿಯೊಂದೂ ಒಂದು ನಿರ್ದಿಷ್ಟ ಬದಲಾವಣೆ ಮಾಡುತ್ತದೆ: ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್, ಫಿಟ್ಟಿಗ್ ಸೋಡಿಯಂನಿಂದ ಕಾರ್ಬನ್ ಗುಂಪುಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ; ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕಗಳು C=O ಗೆ ಸೇರಿ ಆಲ್ಕೋಹಾಲ್ ನೀಡುತ್ತವೆ; ರೈಮರ್–ಟೀಮನ್, ಕೋಲ್ಬೆ ಫಿನಾಲ್ ಉಂಗುರದ ಮೇಲೆ –CHO ಅಥವಾ –COOH ಇರಿಸುತ್ತವೆ; ಆಲ್ಡಾಲ್ ಸಾಂದ್ರೀಕರಣ ಮತ್ತು ಕ್ಯಾನಿಜಾರೋ ಕ್ರಿಯೆ ಆಲ್ಡಿಹೈಡ್‌ನಲ್ಲಿ α-ಹೈಡ್ರೋಜನ್ ಇದೆಯೇ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿವೆ; ಗ್ಯಾಬ್ರಿಯಲ್, ಹಾಫ್‌ಮನ್ ಅಮೀನ್ ನೀಡುತ್ತವೆ; ಕಾರ್ಬಿಲಮೀನ್ ಕ್ರಿಯೆ 1° ಅಮೀನ್ ಪರೀಕ್ಷೆ. ಒಂದು ಕ್ರಿಯೆ ಆರಿಸಿ ಅದರ ಸಮೀಕರಣವನ್ನು ಹಂತ ಹಂತವಾಗಿ ನೋಡಿ, ಕೊಟ್ಟ ರಾಶಿಯಿಂದ ಎಷ್ಟು ಉತ್ಪನ್ನ ದೊರೆಯುತ್ತದೆ ಎಂದು ಲೆಕ್ಕಿಸಿ.",
  "p.rx":"ಕ್ರಿಯೆ","p.m":"ಮುಖ್ಯ ಕ್ರಿಯಾಕಾರಿಯ ರಾಶಿ","p.y":"ಶೇಕಡಾ ಇಳುವರಿ",
  "ex.aspirin":"💊 ಆಸ್ಪಿರಿನ್‌ಗಾಗಿ ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ (ಔಷಧಾಲಯ)","ex.perfume":"🌸 ಸುಗಂಧ ದ್ರವ್ಯಕ್ಕಾಗಿ ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್","ex.cinnamon":"🍂 ಆಲ್ಡಾಲ್: ದಾಲ್ಚಿನ್ನಿಯಂಥ ರುಚಿಗಳು (ಅಡುಗೆಮನೆ)","ex.paint":"🎨 ಬಣ್ಣದ ರಾಳ ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಕ್ಯಾನಿಜಾರೋ","ex.amtest":"🧪 ಕಾರ್ಬಿಲಮೀನ್ ಪರೀಕ್ಷೆ (ಶಿಕ್ಷಕರು ಮಾತ್ರ)","ex.fuel":"⛽ ಪೆಟ್ರೋಲ್‌ಗಾಗಿ ಟೊಲ್ಯೂಯೀನ್ (ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್)","ex.citrus":"🍋 ನಿಂಬೆ, ಕಿತ್ತಳೆ ರಕ್ಷಣೆಗೆ ಬೈಫಿನೈಲ್ (ಮಾರುಕಟ್ಟೆ)","ex.nobel":"🏆 ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕ (ನೊಬೆಲ್ 1912)",
  "rn":"ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್ ಕ್ರಿಯೆ|ಫಿಟ್ಟಿಗ್ ಕ್ರಿಯೆ|ಗ್ರಿಗ್ನಾರ್ಡ್ ಕ್ರಿಯೆ|ರೈಮರ್–ಟೀಮನ್ ಕ್ರಿಯೆ|ಕೋಲ್ಬೆ ಕ್ರಿಯೆ|ಆಲ್ಡಾಲ್ ಸಾಂದ್ರೀಕರಣ|ಕ್ಯಾನಿಜಾರೋ ಕ್ರಿಯೆ|ಗ್ಯಾಬ್ರಿಯಲ್ ಥ್ಯಾಲಿಮೈಡ್ ಸಂಶ್ಲೇಷಣೆ|ಹಾಫ್‌ಮನ್ ಬ್ರೋಮಮೈಡ್ ವಿಘಟನೆ|ಕಾರ್ಬಿಲಮೀನ್ ಕ್ರಿಯೆ",
  "v.rx":"ಕ್ರಿಯೆ","v.r":"ಮುಖ್ಯ ಕ್ರಿಯಾಕಾರಿ","v.p":"ಉತ್ಪನ್ನ","v.n":"ಕ್ರಿಯಾಕಾರಿಯ ಪ್ರಮಾಣ","v.t":"ಸೈದ್ಧಾಂತಿಕ ಇಳುವರಿ","v.a":"ನಿಜವಾದ ಇಳುವರಿ",
  "u.mol":"{n} ಮೋಲ್",
  "k.dry":"ಒಣ ಈಥರ್","k.add":"C=O ಗೆ ಸೇರ್ಪಡೆ","k.water":"ನೀರು, H⁺","k.warm":"ಉಗುರುಬೆಚ್ಚಗೆ, 340 K","k.acid":"ಆಮ್ಲೀಕರಣ, H⁺","k.ko":"400 K, 4–7 ವಾತಾವರಣ","k.dil":"ಸಾರರಹಿತ NaOH","k.heat":"ಬಿಸಿಮಾಡಿ","k.conc":"50 % KOH","k.base":"ಕ್ಷಾರ","k.hyd":"ಜಲವಿಭಜನೆ",
  "s.fuel":"ಪೆಟ್ರೋಲ್ ಬಂಕ್","s.fruit":"ಹಣ್ಣಿನ ಮಾರುಕಟ್ಟೆ","s.res":"ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯ","s.perf":"ಸುಗಂಧ ದ್ರವ್ಯ","s.pharm":"ಔಷಧಾಲಯ","s.kitch":"ಅಡುಗೆಮನೆ ಮಸಾಲೆ","s.paint":"ಬಣ್ಣದ ಕಾರ್ಖಾನೆ","s.test":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ",
  "c.wf":"ಹೊಸ C–C ಬಂಧ: Ar–R","c.fi":"ಎರಡು ಉಂಗುರ ಜೋಡಣೆ: Ar–Ar","c.gr":"R–MgX, C=O ಗೆ ಸೇರುತ್ತದೆ","c.rt":"–CHO ಆರ್ಥೋದಲ್ಲಿ","c.ko":"–COOH ಆರ್ಥೋದಲ್ಲಿ","c.al":"α-ಹೈಡ್ರೋಜನ್ ಬೇಕು","c.ca":"α-H ಇಲ್ಲ: ಅರ್ಧ ಅಪಕರ್ಷಣ, ಅರ್ಧ ಉತ್ಕರ್ಷಣ","c.ga":"ಶುದ್ಧ 1° ಅಮೀನ್","c.ho":"ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ ಅಮೀನ್","c.cb":"1° ಅಮೀನ್ ಪರೀಕ್ಷೆ",
  "c.warn":"⚠ ವಿಷಕಾರಿ, ದುರ್ವಾಸನೆ: ಶಿಕ್ಷಕರು ಮಾತ್ರ, ಧೂಮ ಕಪಾಟಿನಲ್ಲಿ","c.safe":"ಸುರಕ್ಷಾ ಸಾಧನಗಳೊಂದಿಗೆ ಶಿಕ್ಷಕರು ಮಾಡುತ್ತಾರೆ",
  "t1":"{m} g {r} = {n} ಮೋಲ್. ಸಮೀಕರಣದ ಪ್ರಕಾರ ಪ್ರತಿ ಮೋಲ್‌ಗೆ {k} ಮೋಲ್ {p}, ಆದ್ದರಿಂದ ಗರಿಷ್ಠ {g} g ({t} ಮೋಲ್) ಉಂಟಾಗುತ್ತದೆ; {y} % ಇಳುವರಿಯಲ್ಲಿ {a} g ದೊರೆಯುತ್ತದೆ.",
  "t2.wf":"ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್: ಏರೈಲ್ ಹ್ಯಾಲೈಡ್ ಮತ್ತು ಆಲ್ಕೈಲ್ ಹ್ಯಾಲೈಡ್ ಒಣ ಈಥರ್‌ನಲ್ಲಿ ಸೋಡಿಯಂನಿಂದ ಜೋಡಣೆಗೊಂಡು ಹೊಸ C–C ಬಂಧ ರೂಪಿಸುತ್ತವೆ (C₆H₅Br + CH₃Br + 2 Na → C₆H₅CH₃ + 2 NaBr). ಸೋಡಿಯಂ ನೀರಿನೊಂದಿಗೆ ವರ್ತಿಸುವುದರಿಂದ ಈಥರ್ ಒಣಗಿರಬೇಕು.",
  "t2.fi":"ಫಿಟ್ಟಿಗ್: ಎರಡು ಏರೈಲ್ ಹ್ಯಾಲೈಡ್‌ಗಳು ಒಣ ಈಥರ್‌ನಲ್ಲಿ ಸೋಡಿಯಂ ಜೊತೆ ಜೋಡಣೆಗೊಂಡು ಉಂಗುರಗಳನ್ನು ನೇರವಾಗಿ ಸೇರಿಸುತ್ತವೆ (2 C₆H₅Cl + 2 Na → C₆H₅–C₆H₅ + 2 NaCl). ಎರಡು ಮೋಲ್ ಏರೈಲ್ ಹ್ಯಾಲೈಡ್ ಒಂದು ಮೋಲ್ ಬೈಫಿನೈಲ್ ನೀಡುತ್ತದೆ.",
  "t2.gr":"ಗ್ರಿಗ್ನಾರ್ಡ್: ಒಣ ಈಥರ್‌ನಲ್ಲಿ R–X + Mg ನಿಂದ R–MgX ಉಂಟಾಗುತ್ತದೆ, ಅದರ ಕಾರ್ಬನ್ ಕಾರ್ಬ್‌ಆನಯಾನ್‌ನಂತೆ ವರ್ತಿಸುತ್ತದೆ. ಇದು C=O ಗೆ ಸೇರಿ ನಂತರ ನೀರಿನಿಂದ ಆಲ್ಕೋಹಾಲ್ ನೀಡುತ್ತದೆ: ಮೀಥನೇಲ್ → 1°, ಇತರ ಆಲ್ಡಿಹೈಡ್ → 2°, ಕೀಟೋನ್ → 3° (CH₃MgBr + ಪ್ರೊಪನೋನ್ → 2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್-2-ಆಲ್).",
  "t2.rt":"ರೈಮರ್–ಟೀಮನ್: ಫಿನಾಲ್ ಅನ್ನು ಕ್ಲೋರೋಫಾರ್ಮ್ ಮತ್ತು ಜಲೀಯ NaOH ಜೊತೆ ಉಗುರುಬೆಚ್ಚಗೆ ಮಾಡಿ ನಂತರ ಆಮ್ಲೀಕರಿಸಿದರೆ ಆರ್ಥೋ ಸ್ಥಾನದಲ್ಲಿ –CHO ಸೇರುತ್ತದೆ: ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್ (2-ಹೈಡ್ರಾಕ್ಸಿಬೆಂಜಾಲ್ಡಿಹೈಡ್). ಕ್ರಿಯಾಶೀಲ ಮಧ್ಯಂತರ ಡೈಕ್ಲೋರೋಕಾರ್ಬೀನ್, :CCl₂.",
  "t2.ko":"ಕೋಲ್ಬೆ ಕ್ರಿಯೆ: ಸೋಡಿಯಂ ಫಿನಾಕ್ಸೈಡ್ ಅನ್ನು ಸುಮಾರು 400 K, 4–7 ವಾತಾವರಣದಲ್ಲಿ CO₂ ಜೊತೆ ಬಿಸಿಮಾಡಿ ಆಮ್ಲೀಕರಿಸುತ್ತಾರೆ; ಆರ್ಥೋ ಸ್ಥಾನದಲ್ಲಿ –COOH ಸೇರಿ ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ (2-ಹೈಡ್ರಾಕ್ಸಿಬೆಂಜೋಯಿಕ್ ಆಮ್ಲ) ಉಂಟಾಗುತ್ತದೆ.",
  "t2.al":"ಆಲ್ಡಾಲ್ ಸಾಂದ್ರೀಕರಣ: α-ಹೈಡ್ರೋಜನ್ ಇರುವ ಆಲ್ಡಿಹೈಡ್ ಅಥವಾ ಕೀಟೋನ್ ಸಾರರಹಿತ ಕ್ಷಾರದಲ್ಲಿ ಎರಡನೇ ಅಣುವಿಗೆ ಸೇರುತ್ತದೆ (2 CH₃CHO → CH₃CH(OH)CH₂CHO: ಆಲ್ಡಾಲ್ = ಆಲ್ಡಿಹೈಡ್ + ಆಲ್ಕೋಹಾಲ್). ಬಿಸಿಮಾಡಿದರೆ ನೀರು ಕಳೆದುಕೊಂಡು ಬ್ಯೂಟ್-2-ಈನಾಲ್ ನೀಡುತ್ತದೆ.",
  "t2.ca":"ಕ್ಯಾನಿಜಾರೋ: α-ಹೈಡ್ರೋಜನ್ ಇಲ್ಲದ ಆಲ್ಡಿಹೈಡ್ (ಮೀಥನೇಲ್, ಬೆಂಜಾಲ್ಡಿಹೈಡ್) ಸಾರೀಕೃತ ಕ್ಷಾರದಲ್ಲಿ ಅರ್ಧ ಆಲ್ಕೋಹಾಲ್ ಆಗಿ ಅಪಕರ್ಷಣ, ಅರ್ಧ ಕಾರ್ಬಾಕ್ಸಿಲೇಟ್ ಆಗಿ ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ (2 HCHO + KOH → CH₃OH + HCOOK).",
  "t2.ga":"ಗ್ಯಾಬ್ರಿಯಲ್ ಥ್ಯಾಲಿಮೈಡ್ ಸಂಶ್ಲೇಷಣೆ: ಥ್ಯಾಲಿಮೈಡ್ + KOH ಪೊಟ್ಯಾಸಿಯಂ ಥ್ಯಾಲಿಮೈಡ್ ನೀಡುತ್ತದೆ, ಅದು ಆಲ್ಕೈಲ್ ಹ್ಯಾಲೈಡ್ ಜೊತೆ ವರ್ತಿಸುತ್ತದೆ; ನಂತರ ಕ್ಷಾರೀಯ ಜಲವಿಭಜನೆ ಶುದ್ಧ 1° ಅಮೀನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಏರೈಲ್ ಹ್ಯಾಲೈಡ್‌ಗಳು ಹೀಗೆ ಆದೇಶಗೊಳ್ಳದ ಕಾರಣ ಏರೈಲ್ ಅಮೀನ್ ದೊರೆಯುವುದಿಲ್ಲ.",
  "t2.ho":"ಹಾಫ್‌ಮನ್ ಬ್ರೋಮಮೈಡ್ ವಿಘಟನೆ: ಅಮೈಡ್ ಅನ್ನು Br₂, NaOH ಜೊತೆ ಉಗುರುಬೆಚ್ಚಗೆ ಮಾಡಿದರೆ ಅದರ C=O ಕಾರ್ಬನ್ ಕಾರ್ಬೊನೇಟ್ ಆಗಿ ಹೊರಹೋಗಿ ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ 1° ಅಮೀನ್ ದೊರೆಯುತ್ತದೆ (CH₃CONH₂ + Br₂ + 4 NaOH → CH₃NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O).",
  "t2.cb":"ಕಾರ್ಬಿಲಮೀನ್ ಕ್ರಿಯೆ: 1° ಅಮೀನ್ (ಆಲಿಫ್ಯಾಟಿಕ್ ಅಥವಾ ಆರೋಮ್ಯಾಟಿಕ್) ಕ್ಲೋರೋಫಾರ್ಮ್ ಮತ್ತು ಆಲ್ಕೋಹಾಲಿಕ್ KOH ಜೊತೆ ಬಿಸಿಮಾಡಿದರೆ ತುಂಬಾ ದುರ್ವಾಸನೆಯ ಐಸೋಸಯನೈಡ್ R–NC ನೀಡುತ್ತದೆ. 2°, 3° ಅಮೀನ್‌ಗಳು ವರ್ತಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು 1° ಅಮೀನ್ ಪರೀಕ್ಷೆ.",
  "t3":"ಕೇಳಿ: ಈ ಕ್ರಿಯೆ ಯಾವ ಹೊಸ ಬಂಧ ರೂಪಿಸುತ್ತದೆ (C–C, C–O ಅಥವಾ C–N), ಮತ್ತು ಮುಖ್ಯ ಕ್ರಿಯಾಕಾರಿಯಿಂದ ಉತ್ಪನ್ನಕ್ಕೆ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ?",
  "t4.wf":"ಟೊಲ್ಯೂಯೀನ್ (ಮೀಥೈಲ್‌ಬೆಂಜೀನ್) ಆಕ್ಟೇನ್ ಸಂಖ್ಯೆ ಹೆಚ್ಚಿಸಲು ಪೆಟ್ರೋಲ್‌ಗೆ ಬೆರೆಸಲಾಗುತ್ತದೆ, ಇದು ಸಾಮಾನ್ಯ ದ್ರಾವಕವೂ ಹೌದು. ಕೈಗಾರಿಕೆ ಇದನ್ನು ಪೆಟ್ರೋಲಿಯಂನಿಂದ ಪಡೆಯುತ್ತದೆ; ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್ ಪಠ್ಯಪುಸ್ತಕದ ಮಾರ್ಗ.",
  "t4.fi":"ಸಾಗಣೆಯಲ್ಲಿ ನಿಂಬೆ, ಕಿತ್ತಳೆಗೆ ಬೂಷ್ಟು ಹಿಡಿಯದಂತೆ (ಆಹಾರ ಸಂಯೋಜಕ E230), ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಶಾಖ ವರ್ಗಾವಣೆ ದ್ರವವಾಗಿ ಬೈಫಿನೈಲ್ ಬಳಕೆಯಾಗಿದೆ.",
  "t4.gr":"ವಿಕ್ಟರ್ ಗ್ರಿಗ್ನಾರ್ಡ್ ಈ ಕಾರಕಗಳಿಗಾಗಿ 1912 ನೊಬೆಲ್ ಪ್ರಶಸ್ತಿ ಪಡೆದರು. ಇವು ಔಷಧ, ಸುಗಂಧ ದ್ರವ್ಯ, ಪ್ಲಾಸ್ಟಿಕ್‌ಗಳಿಗೆ ಹೊಸ C–C ಬಂಧಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತವೆ; ನೀರು, ಗಾಳಿಯಿಂದ ದೂರ ಇಡಬೇಕು.",
  "t4.rt":"ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್‌ನಿಂದ ಕೂಮರಿನ್ ತಯಾರಿಸಲಾಗುತ್ತದೆ, ಅದು ಹೊಸದಾಗಿ ಕತ್ತರಿಸಿದ ಹುಲ್ಲಿನಂತೆ ವಾಸನೆ ಬೀರುತ್ತದೆ, ಸುಗಂಧ ದ್ರವ್ಯಗಳಲ್ಲಿ ಬಳಕೆ. ಈ ಕ್ರಿಯೆಯ ಇಳುವರಿ ಸಾಧಾರಣ, ಹೆಚ್ಚಾಗಿ 30–50 % ಮಾತ್ರ.",
  "t4.ko":"ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲವನ್ನು ಎಥನೋಯಿಕ್ ಅನ್‌ಹೈಡ್ರೈಡ್‌ನಿಂದ ಅಸಿಟೈಲೀಕರಿಸಿ ಆಸ್ಪಿರಿನ್ (ಅಸಿಟೈಲ್‌ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ) ತಯಾರಿಸಲಾಗುತ್ತದೆ, ಇದು ಅತಿ ಹೆಚ್ಚು ಬಳಸುವ ಔಷಧಗಳಲ್ಲಿ ಒಂದು; ಚರ್ಮ ಆರೈಕೆ ಉತ್ಪನ್ನಗಳಲ್ಲೂ ಬಳಕೆ.",
  "t4.al":"ಬೆಂಜಾಲ್ಡಿಹೈಡ್ ಮತ್ತು ಈಥನೇಲ್‌ನ ಮಿಶ್ರ ಆಲ್ಡಾಲ್ ಸಿನ್ನಮಾಲ್ಡಿಹೈಡ್ ನೀಡುತ್ತದೆ, ಇದೇ ದಾಲ್ಚಿನ್ನಿಯ ರುಚಿ. ಆಲ್ಡಾಲ್ ಕ್ರಿಯೆಗಳು ಅನೇಕ ರುಚಿ, ಸುಗಂಧ, ಔಷಧ ಅಣುಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತವೆ.",
  "t4.ca":"ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಮೀಥನೇಲ್ ಮತ್ತು ಈಥನೇಲ್‌ನಿಂದ ಪೆಂಟಾಎರಿಥ್ರಿಟಾಲ್ ತಯಾರಿಸಲು ಕ್ಯಾನಿಜಾರೋ ಹಂತ ಬಳಸಲಾಗುತ್ತದೆ; ಇದು ಆಲ್ಕಿಡ್ ಬಣ್ಣದ ರಾಳ, ವಾರ್ನಿಷ್‌ಗಳಿಗೆ ಹೋಗುತ್ತದೆ.",
  "t4.ga":"ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ನ ಅಮೋನೋಲಿಸಿಸ್ 1°, 2°, 3° ಅಮೀನ್ ಮಿಶ್ರಣ ನೀಡುತ್ತದೆ; ಗ್ಯಾಬ್ರಿಯಲ್ ವಿಧಾನ 1° ಅಮೀನ್ ಮಾತ್ರ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಔಷಧಗಳಿಗೆ ಶುದ್ಧ ಅಮೀನ್ ತಯಾರಿಸಲು ಉಪಯುಕ್ತ.",
  "t4.ho":"ಇದು ಕಾರ್ಬನ್ ಸರಪಳಿಯನ್ನು ಒಂದು ಪರಮಾಣು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ: ಲಭ್ಯವಿರುವ ಆಮ್ಲ ಅಥವಾ ಅಮೈಡ್‌ಗಿಂತ ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ ಅಮೀನ್ ಬೇಕಾದಾಗ ಉಪಯುಕ್ತ.",
  "t4.cb":"ಇದು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ ಮಾತ್ರ: ಐಸೋಸಯನೈಡ್‌ಗಳು ವಿಷಕಾರಿ, ದುರ್ವಾಸನೆಯವು, ಆದ್ದರಿಂದ ಶಿಕ್ಷಕರು ಬಹಳ ಸ್ವಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ಧೂಮ ಕಪಾಟಿನಲ್ಲಿ ಮಾಡುತ್ತಾರೆ. ವಿದ್ಯಾರ್ಥಿಗಳು ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಪ್ರಯತ್ನಿಸಬಾರದು.",
  "t5":"ಸುರಕ್ಷತೆ: ಈ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಕ್ರಿಯಾಶೀಲ ಅಥವಾ ವಿಷಕಾರಿ ರಾಸಾಯನಿಕಗಳು (ಸೋಡಿಯಂ, ಕ್ಲೋರೋಫಾರ್ಮ್, ಬ್ರೋಮಿನ್, ಬಲವಾದ ಕ್ಷಾರ) ಬಳಕೆಯಾಗುತ್ತವೆ. ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಕನ್ನಡಕ, ಕೈಗವಸು, ಧೂಮ ಕಪಾಟು ಇರುವ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾಡುತ್ತಾರೆ; ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ಪ್ರಯತ್ನಿಸಬೇಡಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {r} ಮೇಲೆ {x} ನಡೆಯುತ್ತದೆ. {y} % ಇಳುವರಿಯಲ್ಲಿ ಎಷ್ಟು {p} ಉಂಟಾಗುತ್ತದೆ?",
  "s1a":"n = {m} ÷ {M} = {n} ಮೋಲ್",
  "s1b":"ಉತ್ಪನ್ನ: {n} × {k} = {t} ಮೋಲ್; × {Mp} ಗ್ರಾಂ/ಮೋಲ್ = {g} g (ಸೈದ್ಧಾಂತಿಕ)",
  "a1":"{a} g {p}",
  "q2":"ಕ್ರಿಯೆಯ ಹೆಸರು ಹೇಳಿ: {e} ({c}).",
  "s2a":"ಏನು ಬದಲಾಗುತ್ತದೆ ನೋಡಿ: {c}.",
  "s2b":"ಇದು {x}.",
  "q3":"ಮುಖ್ಯ ಸಾವಯವ ಉತ್ಪನ್ನ ಊಹಿಸಿ: {e} ({x}).",
  "q4":"ಒಂದು ಪ್ರಯೋಗಾಲಯ {x} ಮೂಲಕ {m} g {r} ನಿಂದ {a} g {p} ಪಡೆಯುತ್ತದೆ. ಶೇಕಡಾ ಇಳುವರಿ ಎಷ್ಟು?",
  "s4a":"ಸೈದ್ಧಾಂತಿಕ: {m} ÷ {M} × {k} × {Mp} = {g} g",
  "q5":"{f} ಕಾರ್ಬಿಲಮೀನ್ ಪರೀಕ್ಷೆ ನೀಡುತ್ತದೆಯೇ (ಶಿಕ್ಷಕರು ಮಾಡುತ್ತಾರೆ)?",
  "s5a":"1° ಅಮೀನ್‌ಗಳು (R–NH₂ ಅಥವಾ Ar–NH₂) ಮಾತ್ರ CHCl₃ ಮತ್ತು ಆಲ್ಕೋಹಾಲಿಕ್ KOH ಜೊತೆ ಐಸೋಸಯನೈಡ್ ನೀಡುತ್ತವೆ.",
  "s5.y":"ಇದು 1° ಅಮೀನ್ (–NH₂), ಆದ್ದರಿಂದ ದುರ್ವಾಸನೆಯ ಐಸೋಸಯನೈಡ್ ಉಂಟಾಗುತ್ತದೆ.",
  "s5.n":"ಇದು 1° ಅಮೀನ್ ಅಲ್ಲ, ಆದ್ದರಿಂದ ಐಸೋಸಯನೈಡ್ ಉಂಟಾಗುವುದಿಲ್ಲ.",
  "a5.y":"ಹೌದು","a5.n":"ಇಲ್ಲ"
 }
}),
kw:{
  en:{law:["named reaction","name reaction","wurtz","fittig","grignard","reimer","tiemann","kolbe","aldol","cannizzaro","gabriel","phthalimide","bromamide","carbylamine","isocyanide"],
    ex:{aspirin:["aspirin","salicylic acid","kolbe","pharmacy","gabriel","phthalimide"],perfume:["perfume","salicylaldehyde","reimer","coumarin"],cinnamon:["cinnamon","flavour","flavor","aldol","ethanal"],paint:["paint","resin","cannizzaro","methanal","formaldehyde"],
      amtest:["carbylamine","isocyanide","amine test","primary amine","hoffmann","hofmann","bromamide","acetamide"],fuel:["petrol","toluene","wurtz","bromobenzene"],citrus:["citrus","biphenyl","lemon","chlorobenzene"],nobel:["grignard","nobel","acetone","magnesium"]},
    gram:["gram"],param:{m:["mass"],y:["yield"]},nrw:["wurtz","fittig","grignard","reimer","kolbe","aldol","cannizzaro","gabriel","bromamide","carbylamine","named reaction"],
    r0:["wurtz"],r1:["fittig"],r2:["grignard"],r3:["reimer","tiemann"],r4:["kolbe"],r5:["aldol"],r6:["cannizzaro"],r7:["gabriel","phthalimide"],r8:["hoffmann","hofmann","bromamide"],r9:["carbylamine","isocyanide"]},
  es:{law:["reacción con nombre","reacciones con nombre","grignard","reimer","kolbe","aldólica","cannizzaro","gabriel","ftalimida","bromamida","carbilamina","isocianuro"],
    ex:{aspirin:["aspirina","ácido salicílico","farmacia"],perfume:["perfume","salicilaldehído"],cinnamon:["canela","sabor","etanal"],paint:["pintura","resina","metanal"],amtest:["carbilamina","isocianuro","prueba de aminas","laboratorio escolar","acetamida"],fuel:["gasolina","tolueno","bromobenceno"],citrus:["cítricos","bifenilo","limón","clorobenceno"],nobel:["nobel","acetona","magnesio"]},
    gram:["gramo"],param:{m:["masa"],y:["rendimiento"]},nrw:["con nombre","aldólica","ftalimida","bromamida","carbilamina"],
    r0:["wurtz"],r1:["fittig"],r2:["grignard"],r3:["reimer","tiemann"],r4:["kolbe"],r5:["aldólica","aldol"],r6:["cannizzaro"],r7:["gabriel","ftalimida"],r8:["hoffmann","hofmann","bromamida"],r9:["carbilamina","isocianuro"]},
  hi:{law:["नामित अभिक्रिया","वुर्ट्ज़","फिटिग","ग्रिन्यार","राइमर","कोल्बे","ऐल्डोल","कैनिज़ारो","गैब्रियल","थैलिमाइड","हॉफ़मान","कार्बिलऐमीन"],
    ex:{aspirin:["ऐस्पिरिन","सैलिसिलिक","औषधालय"],perfume:["इत्र","सैलिसिलैल्डिहाइड"],cinnamon:["दालचीनी","स्वाद"],paint:["पेंट","रेज़िन"],amtest:["कार्बिलऐमीन","परीक्षण","ऐनिलीन"],fuel:["पेट्रोल","टॉलूईन"],citrus:["नींबू","बाइफ़ेनिल"],nobel:["नोबेल","ऐसीटोन"]},
    gram:["ग्राम"],param:{m:["द्रव्यमान"],y:["लब्धि"]},nrw:["वुर्ट्ज़","फिटिग","ग्रिन्यार","राइमर","कोल्बे","ऐल्डोल","कैनिज़ारो","गैब्रियल","हॉफ़मान","कार्बिलऐमीन","नामित अभिक्रिया"],
    r0:["वुर्ट्ज़"],r1:["फिटिग"],r2:["ग्रिन्यार"],r3:["राइमर"],r4:["कोल्बे"],r5:["ऐल्डोल"],r6:["कैनिज़ारो"],r7:["गैब्रियल","थैलिमाइड"],r8:["हॉफ़मान","ब्रोमैमाइड"],r9:["कार्बिलऐमीन"]},
  te:{law:["పేరుగల చర్య","వర్ట్జ్","ఫిట్టిగ్","గ్రిన్యార్డ్","రైమర్","కోల్బే","ఆల్డాల్","కానిజారో","గాబ్రియల్","థాలిమైడ్","హాఫ్‌మన్","కార్బిలమీన్"],
    ex:{aspirin:["ఆస్పిరిన్","సాలిసిలిక్","మందుల దుకాణ"],perfume:["పరిమళ","సాలిసిలాల్డిహైడ్"],cinnamon:["దాల్చిన","రుచి"],paint:["పెయింట్","రెజిన్"],amtest:["కార్బిలమీన్","పరీక్ష","అనిలీన్"],fuel:["పెట్రోల్","టోలీన్"],citrus:["నిమ్మ","బైఫినైల్"],nobel:["నోబెల్","అసిటోన్"]},
    gram:["గ్రా"],param:{m:["ద్రవ్యరాశి"],y:["దిగుబడి"]},nrw:["వర్ట్జ్","ఫిట్టిగ్","గ్రిన్యార్డ్","రైమర్","కోల్బే","ఆల్డాల్","కానిజారో","గాబ్రియల్","హాఫ్‌మన్","కార్బిలమీన్","పేరుగల చర్య"],
    r0:["వర్ట్జ్"],r1:["ఫిట్టిగ్"],r2:["గ్రిన్యార్డ్"],r3:["రైమర్"],r4:["కోల్బే"],r5:["ఆల్డాల్"],r6:["కానిజారో"],r7:["గాబ్రియల్","థాలిమైడ్"],r8:["హాఫ్‌మన్","బ్రోమమైడ్"],r9:["కార్బిలమీన్"]},
  ta:{law:["பெயரிடப்பட்ட வினை","உர்ட்ஸ்","ஃபிட்டிக்","கிரிக்னார்டு","ரைமர்","கோல்பே","ஆல்டால்","கனிசாரோ","காப்ரியல்","தாலிமைடு","ஹாஃப்மன்","கார்பிலமீன்"],
    ex:{aspirin:["ஆஸ்பிரின்","சாலிசிலிக்","மருந்தக","மருந்துக்கான"],perfume:["வாசனைத் திரவிய","சாலிசிலால்டிஹைடு"],cinnamon:["இலவங்கப்பட்டை","சுவை"],paint:["பெயிண்ட்","பிசின்"],amtest:["கார்பிலமீன்","சோதனை","அனிலீன்"],fuel:["பெட்ரோல்","டொலுயீன்"],citrus:["எலுமிச்சை","பைஃபீனைல்"],nobel:["நோபல்","அசிட்டோன்"]},
    gram:["கிராம்","கி."],param:{m:["நிறை"],y:["விளைச்சல்"]},nrw:["உர்ட்ஸ்","ஃபிட்டிக்","கிரிக்னார்டு","ரைமர்","கோல்பே","ஆல்டால்","கனிசாரோ","காப்ரியல்","ஹாஃப்மன்","கார்பிலமீன்","பெயரிடப்பட்ட வினை"],
    r0:["உர்ட்ஸ்"],r1:["ஃபிட்டிக்"],r2:["கிரிக்னார்டு"],r3:["ரைமர்"],r4:["கோல்பே"],r5:["ஆல்டால்"],r6:["கனிசாரோ"],r7:["காப்ரியல்","தாலிமைடு"],r8:["ஹாஃப்மன்","புரோமமைடு"],r9:["கார்பிலமீன்"]},
  kn:{law:["ಹೆಸರಿನ ಕ್ರಿಯೆ","ವರ್ಟ್ಜ್","ಫಿಟ್ಟಿಗ್","ಗ್ರಿಗ್ನಾರ್ಡ್","ರೈಮರ್","ಕೋಲ್ಬೆ","ಆಲ್ಡಾಲ್","ಕ್ಯಾನಿಜಾರೋ","ಗ್ಯಾಬ್ರಿಯಲ್","ಥ್ಯಾಲಿಮೈಡ್","ಹಾಫ್‌ಮನ್","ಕಾರ್ಬಿಲಮೀನ್"],
    ex:{aspirin:["ಆಸ್ಪಿರಿನ್","ಸ್ಯಾಲಿಸಿಲಿಕ್","ಔಷಧಾಲಯ"],perfume:["ಸುಗಂಧ","ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್"],cinnamon:["ದಾಲ್ಚಿನ್ನಿ","ರುಚಿ"],paint:["ಬಣ್ಣದ","ರಾಳ"],amtest:["ಕಾರ್ಬಿಲಮೀನ್","ಪರೀಕ್ಷೆ","ಅನಿಲೀನ್"],fuel:["ಪೆಟ್ರೋಲ್","ಟೊಲ್ಯೂಯೀನ್"],citrus:["ನಿಂಬೆ","ಕಿತ್ತಳೆ ಹಣ್ಣ","ಬೈಫಿನೈಲ್"],nobel:["ನೊಬೆಲ್","ಅಸಿಟೋನ್"]},
    gram:["ಗ್ರಾಂ"],param:{m:["ರಾಶಿ"],y:["ಇಳುವರಿ"]},nrw:["ವರ್ಟ್ಜ್","ಫಿಟ್ಟಿಗ್","ಗ್ರಿಗ್ನಾರ್ಡ್","ರೈಮರ್","ಕೋಲ್ಬೆ","ಆಲ್ಡಾಲ್","ಕ್ಯಾನಿಜಾರೋ","ಗ್ಯಾಬ್ರಿಯಲ್","ಹಾಫ್‌ಮನ್","ಕಾರ್ಬಿಲಮೀನ್","ಹೆಸರಿನ ಕ್ರಿಯೆ"],
    r0:["ವರ್ಟ್ಜ್"],r1:["ಫಿಟ್ಟಿಗ್"],r2:["ಗ್ರಿಗ್ನಾರ್ಡ್"],r3:["ರೈಮರ್"],r4:["ಕೋಲ್ಬೆ"],r5:["ಆಲ್ಡಾಲ್"],r6:["ಕ್ಯಾನಿಜಾರೋ"],r7:["ಗ್ಯಾಬ್ರಿಯಲ್","ಥ್ಯಾಲಿಮೈಡ್"],r8:["ಹಾಫ್‌ಮನ್","ಬ್ರೋಮಮೈಡ್"],r9:["ಕಾರ್ಬಿಲಮೀನ್"]}
}
});
})(window.TB);
