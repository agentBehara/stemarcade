// Alkenes & Alkynes (addition reactions) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='alkenes', tx=TB.tr(ID);
// alkene CₙH₂ₙ (M = 14n), alkyne CₙH₂ₙ₋₂ (M = 14n − 2), C = 12, H = 1; 1 mol of gas at STP (0 °C, 1 atm) = 22.4 L
const BONDS=['C=C','C≡C'], REAG=['H₂','Br₂','H–Br','🔗'], RM=[2,160,81,0], NA=6.022e23;
const SB='₀₁₂₃₄₅₆₇₈₉', sub=n=>n===1?'':String(n).split('').map(d=>SB[+d]).join('');
const fm=(n,h,x)=>'C'+sub(n)+'H'+sub(h)+(x||'');
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sci=x=>{ if(!isFinite(x)||x<=0) return '0'; if(x<1e4) return fmt(x); let e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[+d]).join(''); };
const num=(v,d)=>isFinite(+v)?+v:d;
function info(p){ const n=clamp(Math.round(num(p.n,2)),2,18), tri=p.b==='C≡C', ri=Math.max(0,REAG.indexOf(p.r)), m=clamp(num(p.m,1),0,1000);
  const h=tri?2*n-2:2*n, M=12*n+h, mol=m/M, e=tri?2:1, poly=ri===3, rm=poly?0:mol*e, rg=rm*RM[ri], v=ri===0?rm*22.4:0;
  const pr=ri===0?fm(n,2*n+2):ri===1?fm(n,h,'Br'+sub(2*e)):ri===2?(tri?fm(n,2*n,'Br₂'):fm(n,2*n+1,'Br')):'('+fm(n,h)+')ₓ';
  return {n,tri,ri,m,h,M,mol,e,poly,rm,rg,v,f:fm(n,h),pr,x:REAG[ri],N:mol*NA}; }
const J='⁠', CHO='CH'+J+'O';   // word joiner: CH⁠Br, CH⁠O are formulas, not English words
const PEROX=[['CH₃–CH=CH₂','CH₃–CH'+J+'Br–CH₃','CH₃–CH₂–CH₂Br'],['CH₃CH₂–CH=CH₂','CH₃CH₂–CH'+J+'Br–CH₃','CH₃CH₂–CH₂–CH₂Br'],['(CH₃)₂C=CH₂','(CH₃)₂C'+J+'Br–CH₃','(CH₃)₂CH–CH₂Br']];
const OZO=[['CH₂=CH₂','2 H'+J+CHO],['CH₃CH=CH₂','CH₃'+CHO+' + H'+J+CHO],['CH₃CH=CHCH₃','2 CH₃'+CHO],['(CH₃)₂C=CH₂','(CH₃)₂CO + H'+J+CHO],['(CH₃)₂C=CHCH₃','(CH₃)₂CO + CH₃'+CHO]];
const ACID=[['HC≡CH',1],['CH₃C≡CH',1],['CH₃C≡C'+J+'CH₃',0],['CH₂=CH₂',0],['CH₃CH₂C≡CH',1]];
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:63, short:"C=C + X–Y → X–C–C–Y",
hint:["mass"],
route:[{re:'alkene|alkyne|alqueno|alquino|\\bethene\\b|\\bethylene\\b(?!\\s*glycol)|ethyne|acetylene|\\beteno\\b|etileno|etino|acetileno|propene|propyne|propeno|propino|addition (reaction|polymeri)|reacci[oó]n de adici[oó]n|polimerizaci[oó]n por adici[oó]n|hydrogenat|hidrogenaci|bromine water|agua de bromo|markovnikov|markovn[ií]kov|unsaturat|insaturad|double bond|triple bond|doble enlace|triple enlace|\\bc=c\\b|c≡c', kw:'ak', s:18}],   // beats Polymers (polythene), Isomers (margarine) and Alkanes (ethane)
formula:'CₙH₂ₙ + X–Y → CₙH₂ₙXY · CₙH₂ₙ₋₂ + 2 X–Y',
params:{ n:{l:'p.n',min:2,max:18,step:1}, b:{l:'p.b',choice:BONDS}, r:{l:'p.r',choice:REAG}, m:{l:'p.m',u:'g',min:0.1,max:100,step:0.1} },
examples:[
  {id:'fruit',set:{n:2,b:'C=C',r:'Br₂',m:2.8}},
  {id:'poly',set:{n:2,b:'C=C',r:'🔗',m:28}},
  {id:'weld',set:{n:2,b:'C≡C',r:'H₂',m:2.6}},
  {id:'marg',set:{n:18,b:'C=C',r:'H₂',m:25.2}}
],
calc(p){ return info(p); },
vals(p,r,ex){ const out=[[tx('v.hc'),r.f+' · M = '+r.M],[tx('v.mol'),tx('u.mol',{n:fmt(r.mol)})]];
  if(r.poly) out.push([tx('v.N'),sci(r.N)]); else out.push([tx('v.used'),tx('u.mol',{n:fmt(r.rm)})+' '+r.x+' = '+fmt(r.rg)+' g']);
  if(r.ri===0) out.push([tx('v.vol'),fmt(r.v)+' L']); out.push([tx('v.prod'),r.pr]); return out; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const v={m:fmt(r.m),mol:fmt(r.mol),mm:fmt(r.mol*1000),f:r.f,n:r.n,h:r.h,M:r.M,rn:S('rn'+r.ri),N:sci(r.N),x:r.x,rm:fmt(r.rm),rg:fmt(r.rg),pr:r.pr,v:fmt(r.v)};
  out.push(S(['fruit','poly','weld','marg'].includes(ex.id)?ex.id:'fruit')+' '+S(r.tri?'boardT':'boardD',v));
  out.push(S('hands'));
  out.push(S(r.mol<0.1?'moleMm':'mole',v));
  if(r.poly) out.push(S('poly1',v));
  else { out.push(S(r.e===2?'add2':'add1',v));
    out.push(S(r.ri===0?'h2':r.ri===1?'br2':'hbr',v)); }
  out.push(S(r.poly?'tryPoly':r.tri?'tryTri':'tryDbl'));
  return out; },
talk(p,r,ex){ const v={m:fmt(r.m),f:r.f,M:r.M,mol:fmt(r.mol),k:r.e,e:r.e,x:r.x,rm:fmt(r.rm),rg:fmt(r.rg),p:r.pr,v:fmt(r.v),N:sci(r.N)};
  return [tx(r.poly?'t1p':'t1',v),tx(['t2h','t2b','t2x','t2p'][r.ri],v),tx('t3'),tx('t4.'+ex.id),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting (top right of the left panel)
  const px=545, py=80;
  if(ex.id==='fruit'){ for(let k=0;k<3;k++){ c.strokeStyle='#fbc02d'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.arc(px-10+k*12,py-40,44,0.5*Math.PI+0.2,0.5*Math.PI+0.9); c.stroke(); }
    c.lineCap='butt'; for(let k=0;k<4;k++){ const a=t*1.5+k*1.6, rr2=20+((t*14+k*9)%26); c.fillStyle='rgba(129,199,132,0.7)'; c.beginPath(); c.arc(px+rr2*Math.cos(a),py-10+rr2*Math.sin(a)*0.6,4,0,7); c.fill(); } }
  else if(ex.id==='poly'){ c.fillStyle='#90a4ae'; c.beginPath(); c.arc(px-20,py,26,0,7); c.fill(); c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(px-20,py,10,0,7); c.fill();
    c.fillStyle='rgba(187,222,251,0.8)'; const L=30+12*Math.sin(t*2); c.fillRect(px-20,py+18,L+30,10); }
  else if(ex.id==='weld'){ c.fillStyle='#546e7a'; c.save(); c.translate(px-30,py+10); c.rotate(-0.5); c.fillRect(-6,-40,12,60); c.restore();
    const fl=14+6*Math.sin(t*12); c.fillStyle='#4fc3f7'; c.beginPath(); c.ellipse(px+2,py-14,fl,6,-0.5,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.ellipse(px+6,py-17,fl*0.5,3,-0.5,0,7); c.fill();
    for(let k=0;k<5;k++){ const a=t*7+k*1.3; c.fillStyle='#ffb300'; c.fillRect(px+16+18*Math.cos(a)*((t*3+k)%1),py-6+16*Math.sin(a)*((t*3+k)%1),3,3); } }
  else { c.fillStyle='#fff8e1'; rr(c,px-40,py-20,80,46,8); c.fill(); c.fillStyle='#fdd835'; rr(c,px-34,py-16,68,18,6); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(px-44,py-26,88,8);
    c.fillStyle='#43a047'; c.beginPath(); c.ellipse(px-60,py+8,10,20,0.4+0.1*Math.sin(t),0,7); c.fill(); }
  const atom=(x,y,R,fill,txt,tc)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+Math.round(R*0.8)+'px '+CF; c.fillText(txt,x,y+1,R*2.4); } };
  const line=(x1,y1,x2,y2,col,w)=>{ c.strokeStyle=col; c.lineWidth=w||5; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  const XC=r.ri===1?['#8d2c1f','Br','#8d2c1f','Br']:r.ri===2?['#eceff1','H','#8d2c1f','Br']:['#eceff1','H','#eceff1','H'];
  let cap='';
  if(!r.poly){ // two carbons; the reagent X–Y comes down and adds across the π bond (twice for an alkyne)
    const x1=240, x2=380, y=200, steps=r.e; let bonds=r.tri?3:2;
    const ph=steps===2?[T*2,T*2-1]:[T];
    const added=[]; ph.forEach((q,k)=>{ const a=ease(q/0.45), b=ease((q-0.45)/0.35); if(b>=0.99) bonds--; added.push({a,b,k}); });
    // bonds between the carbons
    for(let j=0;j<Math.max(1,bonds);j++){ const off=(j-(bonds-1)/2)*12; line(x1,y+off,x2,y+off,j===0?THEME.ink:THEME.vel,j===0?6:4); }
    // groups: H on the left carbon, H or R on the right
    const R=r.n>2, ex1=r.tri?[x1-72,y]:[x1-60,y+50], ex2=r.tri?[x2+72,y]:[x2+60,y+50]; line(x1,y,ex1[0],ex1[1],THEME.muted,4); atom(ex1[0],ex1[1],13,'#eceff1','H','#37474f'); line(x2,y,ex2[0],ex2[1],THEME.muted,4);
    if(R) atom(ex2[0]+6,ex2[1]+(r.tri?0:6),22,'#78909c','R'); else atom(ex2[0],ex2[1],13,'#eceff1','H','#37474f');
    if(!r.tri){ line(x1,y,x1-60,y-50,THEME.muted,4); atom(x1-60,y-50,13,'#eceff1','H','#37474f'); line(x2,y,x2+60,y-50,THEME.muted,4); atom(x2+60,y-50,13,'#eceff1','H','#37474f'); }
    added.forEach(({a,b,k})=>{ if(a<=0) return; const yy=k?y+125-80*a:y-130+80*a, s1=-1;
      if(b<0.99){ line(x1+30,yy,x2-30,yy,THEME.muted,4); atom(x1+30,yy,17,XC[0],XC[1],XC[1]==='H'?'#37474f':'#fff'); atom(x2-30,yy,17,XC[2],XC[3],XC[3]==='H'?'#37474f':'#fff'); }
      else { const dy=k?62:-62; line(x1,y,x1+10*s1,y+dy,THEME.muted,4); line(x2,y,x2-10*s1,y+dy,THEME.muted,4); atom(x1+10*s1,y+dy,17,XC[0],XC[1],XC[1]==='H'?'#37474f':'#fff'); atom(x2-10*s1,y+dy,17,XC[2],XC[3],XC[3]==='H'?'#37474f':'#fff'); } });
    atom(x1,y,22,'#37474f','C'); atom(x2,y,22,'#37474f','C');
    if(r.ri===0) label(c,'Ni',90,320,THEME.muted,15);
    cap=T<0.95?tx('c.pi'):tx('c.done');
    if(r.ri===2&&R) label(c,tx('c.mark'),160,80,THEME.gold,15);
  } else { // addition polymerisation: monomers slide together, π bonds open, the chain links up
    const g=ease(T/0.8), y=220;
    for(let k=0;k<5;k++){ const xs=100+k*100+(1-g)*(k-2)*20, x1=xs, x2=xs+56;
      const one=g>0.7; for(let j=0;j<(one?1:(r.tri?3:2));j++){ const off=(j-((one?1:(r.tri?3:2))-1)/2)*12; line(x1,y+off,x2,y+off,j===0?THEME.ink:THEME.vel,j===0?6:4); }
      if(k<4&&g>0.75){ line(x2,y,x2+44,y,THEME.good,6); }
      line(x1,y,x1,y-50,THEME.muted,3); line(x2,y,x2,y-50,THEME.muted,3); atom(x1,y-50,11,'#eceff1','H','#37474f'); atom(x2,y-50,11,'#eceff1','H','#37474f');
      if(!r.tri){ line(x1,y,x1,y+50,THEME.muted,3); line(x2,y,x2,y+50,THEME.muted,3); atom(x1,y+50,11,'#eceff1','H','#37474f'); atom(x2,y+50,11,r.n>2?'#78909c':'#eceff1',r.n>2?'R':'H',r.n>2?'#fff':'#37474f'); }
      atom(x1,y,16,'#37474f','C'); atom(x2,y,16,'#37474f','C'); }
    if(g>0.75){ label(c,'···',62,y+30,THEME.good,16); label(c,'···',596,y+30,THEME.good,16); }
    cap=g<0.75?tx('c.pi'):tx('c.chain');
  }
  label(c,cap,316,36,THEME.ink,16);
  label(c,r.f+(r.poly?'':' + '+(r.e===2?'2 ':'')+r.x)+' → '+r.pr,316,362,THEME.vel,16);
  // right panel: what is used up
  const g2=t>=999?1:clamp((t%6)/4,0,1); label(c,tx(['c.h2','c.br','c.hbr','c.chain'][r.ri]),787,40,THEME.ink,15);
  if(r.ri===1){ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(752,80); c.lineTo(752,280); c.arc(787,280,35,Math.PI,0,true); c.lineTo(822,80); c.stroke();
    c.fillStyle='rgba(230,120,30,'+(0.85*(1-g2)+0.05)+')'; c.beginPath(); c.moveTo(755,150); c.lineTo(755,280); c.arc(787,280,32,Math.PI,0,true); c.lineTo(819,150); c.closePath(); c.fill();
    label(c,fmt(r.rg)+' g Br₂',787,345,THEME.gold,16); }
  else if(r.ri===0){ const R=clamp(18+10*Math.sqrt(r.v),20,95)*(0.4+0.6*(1-g2)); c.fillStyle='rgba(129,212,250,0.55)'; c.beginPath(); c.arc(787,190,R,0,7); c.fill(); c.strokeStyle=THEME.vel; c.lineWidth=3; c.stroke();
    c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.fillText('H₂',787,190); label(c,fmt(r.v)+' L',787,345,THEME.gold,16); }
  else if(r.ri===2){ const h=clamp(20+r.rg*2,24,220); c.fillStyle=THEME.force; c.fillRect(767,300-h*g2,40,h*g2); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(767,300-h,40,h); label(c,fmt(r.rg)+' g',787,345,THEME.gold,16); }
  else { for(let k=0;k<8;k++){ const on=k<Math.round(8*g2); c.fillStyle=on?THEME.good:THEME.grid; rr(c,660+(k%4)*70,90+Math.floor(k/4)*90,54,54,10); c.fill(); if(on){ c.fillStyle='#fff'; c.font='800 13px '+CF; c.fillText(r.f,687+(k%4)*70,117+Math.floor(k/4)*90,50); } }
    label(c,sci(r.N),787,300,THEME.gold,17); }
  // cards
  const cards=[[tx('v.hc'),r.f],[tx('v.mol'),tx('u.mol',{n:fmt(r.mol)})],r.poly?[tx('v.N'),sci(r.N)]:r.ri===0?[tx('v.vol'),fmt(r.v)+' L']:[tx('v.used'),fmt(r.rg)+' g'],[tx('v.prod'),r.pr]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const s1=tx('s.n',{m:fmt(r.m),M:r.M,mol:fmt(r.mol)}), v={m:fmt(r.m),f:r.f};
  const cur=r.ri===0?{from:true,q:tx('q1h',v),steps:[s1,tx('s.h',{e:r.e,mol:fmt(r.mol),rm:fmt(r.rm),v:fmt(r.v)})],ans:tx('a.L',{v:fmt(r.v)})}
    :r.poly?{from:true,q:tx('q1p',v),steps:[s1,tx('s.N',{mol:fmt(r.mol),N:sci(r.N)})],ans:tx('a.N',{N:sci(r.N)})}
    :{from:true,q:tx(r.ri===1?'q1b':'q1x',v),steps:[s1,tx('s.g',{x:r.x,e:r.e,mol:fmt(r.mol),rm:fmt(r.rm),Mr:RM[r.ri],g:fmt(r.rg)})],ans:fmt(r.rg)+' g'};
  const m2=pick([2.1,4.2,8.4,21,10.5]), n2=m2/42;
  const q2={q:tx('q2',{m:m2}),steps:[tx('s.n',{m:m2,M:42,mol:fmt(n2)}),tx('s.g',{x:'Br₂',e:1,mol:fmt(n2),rm:fmt(n2),Mr:160,g:fmt(n2*160)})],ans:fmt(n2*160)+' g'};
  const m3=pick([1.3,2.6,5.2,13,0.65]), n3=m3/26;
  const q3={q:tx('q3',{m:m3}),steps:[tx('s.n',{m:m3,M:26,mol:fmt(n3)}),tx('s.h',{e:2,mol:fmt(n3),rm:fmt(2*n3),v:fmt(2*n3*22.4)})],ans:tx('a.L',{v:fmt(2*n3*22.4)})};
  const n4=pick([0.05,0.1,0.2,0.25]), k4=pick([1,2]), g4=n4*k4*160;
  const q4={q:tx('q4',{n:n4,g:fmt(g4)}),steps:[tx('s4a',{g:fmt(g4),b:fmt(n4*k4),n:n4,k:k4}),tx(k4===1?'s4b':'s4c')],ans:tx(k4===1?'w.alkene':'w.alkyne')};
  const [a5,mk5,ak5]=pick(PEROX), w5=pick([0,1]);
  const q5={q:tx('q5',{a:a5,c:tx(w5?'cd.p':'cd.n')}),steps:[tx(w5?'s5p':'s5n'),w5?ak5:mk5],ans:w5?ak5:mk5};
  const [a6,p6]=pick(OZO);
  const q6={q:tx('q6',{a:a6}),steps:[tx('s6a'),tx('s6b')],ans:p6};
  const [a7,y7]=pick(ACID);
  const q7={q:tx('q7',{a:a7}),steps:[tx('s7a'),tx(y7?'s7y':'s7n')],ans:tx(y7?'a7y':'a7n')};
  const m8=pick([6.4,32,64,128]), n8=m8/64;
  const q8={q:tx('q8',{m:m8,c:'Ca'+J+'C₂'}),steps:['Ca'+J+'C₂ + 2H₂O → C₂H₂ + Ca(OH)₂',`n(C₂H₂) = n(Ca${J}C₂) = ${m8} ÷ 64 = ${fmt(n8)}`,`m = ${fmt(n8)} × 26 = ${fmt(n8*26)} g · V = ${fmt(n8)} × 22.4 = ${fmt(n8*22.4)} L`],ans:fmt(n8*26)+' g · '+fmt(n8*22.4)+' L'};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw.toLowerCase();
  if(x.has(q,KW.rpoly)) setP('r','🔗',tx('p.r')+': 🔗'); else if(x.has(q,KW.rhbr)) setP('r','H–Br',tx('p.r')+': H–Br'); else if(x.has(q,KW.rbr)) setP('r','Br₂',tx('p.r')+': Br₂'); else if(x.has(q,KW.rh2)) setP('r','H₂',tx('p.r')+': H₂');
  let tri=null; if(x.has(q,KW.yne)||/≡/.test(q)) tri=true; else if(x.has(q,KW.ene)||/c=c/.test(q)) tri=false;
  let n=null; for(const k of [2,3,4,5,6]) if(x.has(q,KW['c'+k])){ n=k; break; }
  const f=raw.match(/c(\d{1,2})h(\d{1,2})(?![\d])/); if(f){ n=+f[1]; const h=+f[2]; if(h===2*n) tri=false; else if(h===2*n-2) tri=true; }
  else { const c1=raw.match(/\bc(\d{1,2})\b/); if(c1) n=+c1[1]; }
  nums.forEach(m=>{ const pre=x.raw[m.at-1]||' ', a=after(x,m);
    if(/[a-zऀ-೿]/i.test(pre)||m.v<0){ if(!m.kind) m.kind='used'; return; }
    if(m.kind==='mass') setP('m',m.v*m.f*1000);
    else if(!m.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',m.v); m.kind='used'; }
    else if(!m.kind&&(KW.carb||[]).some(w=>a.startsWith(w))){ n=m.v; m.kind='used'; } });
  if(n!=null) setP('n',n); if(tri!=null) setP('b',tri?'C≡C':'C=C',tx('p.b')+': '+(tri?'C≡C':'C=C')); },
tests:[
  ["en","ripening fruit gives ethene: 2.8 g of ethene decolourises bromine water","fruit",{"n":2,"b":"C=C","r":"Br₂","m":2.8}],
  ["en","making polythene: addition polymerisation of 28 g of ethene","poly",{"n":2,"b":"C=C","r":"🔗","m":28}],
  ["en","welding gas ethyne (acetylene): 2.6 g of alkyne fully hydrogenated","weld",{"n":2,"b":"C≡C","r":"H₂","m":2.6}],
  ["en","margarine: hydrogenation of 25.2 g of vegetable oil with a C18 chain and one C=C","marg",{"n":18,"b":"C=C","r":"H₂","m":25.2}],
  ["en","propene adds H-Br by Markovnikov's rule, 4.2 g, ripening room","fruit",{"n":3,"b":"C=C","r":"H–Br","m":4.2}],
  ["es","maduración de la fruta: 2.8 g de eteno decoloran el agua de bromo","fruit",{"n":2,"b":"C=C","r":"Br₂","m":2.8}],
  ["es","soldadura con etino (acetileno): hidrogenación de 5.2 g","weld",{"n":2,"b":"C≡C","r":"H₂","m":5.2}],
  ["hi","वेल्डिंग में एथाइन: 5.2 ग्राम ऐल्काइन का हाइड्रोजनीकरण","weld",{"n":2,"b":"C≡C","r":"H₂","m":5.2}],
  ["hi","फल पकाने में एथीन: 2.8 ग्राम ऐल्कीन, ब्रोमीन जल","fruit",{"n":2,"b":"C=C","r":"Br₂","m":2.8}],
  ["te","మార్గరిన్ తయారీ: 25.2 గ్రాముల నూనె హైడ్రోజనీకరణం, C18 గొలుసు, ఒక C=C","marg",{"n":18,"b":"C=C","r":"H₂","m":25.2}],
  ["ta","பாலித்தீன் தயாரிப்பு: 56 கிராம் எத்தீன் கூட்டு பலபடியாக்கல்","poly",{"n":2,"b":"C=C","r":"🔗","m":56}],
  ["kn","ಹಣ್ಣು ಮಾಗಿಸಲು ಎಥಿಲೀನ್: 2.8 ಗ್ರಾಂ ಆಲ್ಕೀನ್, ಬ್ರೋಮಿನ್ ನೀರು","fruit",{"n":2,"b":"C=C","r":"Br₂","m":2.8}],
  ["kn","ವೆಲ್ಡಿಂಗ್ ಅನಿಲ ಎಥೈನ್: 2.6 ಗ್ರಾಂ ಆಲ್ಕೈನ್ ಹೈಡ್ರೋಜನೀಕರಣ","weld",{"n":2,"b":"C≡C","r":"H₂","m":2.6}]
],
i18n:{
 en:{
  "sw.fruit":"Ripe fruit gives off ethene gas, which ripens fruit nearby.","sw.poly":"Plastic bags are polythene, made by joining ethene molecules into long chains.","sw.weld":"Welders burn ethyne (acetylene) gas, very hot and handled only by experts.","sw.marg":"Margarine is made by adding hydrogen to vegetable oil.","sw.rn0":"hydrogen gas","sw.rn1":"bromine water (orange-brown)","sw.rn2":"hydrogen bromide","sw.rn3":"other molecules just like it","sw.boardD":"On the board: {m} g of <b>{f}</b>, a chain of {n} carbon atoms with a double bond (C=C), reacts with {rn}.","sw.boardT":"On the board: {m} g of <b>{f}</b>, a chain of {n} carbon atoms with a triple bond (C≡C), reacts with {rn}.","sw.hands":"A double or triple bond is like carbons holding extra hands. In an <b>addition reaction</b> the extra hand lets go and grabs new atoms. A double bond adds once; a triple bond has two extra hands, so it adds twice.","sw.mole":"One mole (a big, fixed pack of molecules) of {f} weighs {n} × 12 + {h} × 1 = {M} g. So {m} g ÷ {M} = <b>{mol} mol</b>.","sw.moleMm":"One mole (a big, fixed pack of molecules) of {f} weighs {n} × 12 + {h} × 1 = {M} g. So {m} g ÷ {M} = <b>{mol} mol</b> (≈ {mm} millimoles).","sw.poly1":"That is about {N} molecules. Their bonds open and they join <b>each other</b> into one long chain (a <b>polymer</b>). Nothing else is added, so the plastic also weighs {m} g.","sw.add1":"Each molecule adds 1 {x}: {rm} mol, which weighs <b>{rg} g</b>. The product is {pr}.","sw.add2":"Each molecule adds 2 {x}: 2 × {mol} = {rm} mol, which weighs <b>{rg} g</b>. The product is {pr}.","sw.h2":"As a gas at 0 °C that hydrogen fills {rm} × 22.4 = <b>{v} L</b>. A nickel catalyst (a helper that speeds it up) is needed.","sw.br2":"The orange colour fades to colourless: that is the school test for a double bond. Bromine is toxic: teacher demo only.","sw.hbr":"Hydrogen bromide is a choking, corrosive gas: this one is for chemists in a lab only.","sw.tryPoly":"Try it: change \"what adds\" to H₂ and see one molecule of hydrogen join each molecule instead.","sw.tryTri":"Try it: switch the bond to C=C and watch the amount added halve.","sw.tryDbl":"Try it: switch the bond to C≡C and watch the amount added double.",
  "name":"Alkenes & Alkynes (addition reactions)",
  "fsub":"a C=C or C≡C bond opens and adds atoms: an alkene CₙH₂ₙ adds 1 X–Y per molecule, an alkyne CₙH₂ₙ₋₂ adds 2",
  "idea":"Alkenes (CₙH₂ₙ) have a C=C double bond and alkynes (CₙH₂ₙ₋₂) a C≡C triple bond. Each extra bond is a π bond: weaker than a σ bond, with its electrons above and below the carbons, so electrophiles attack it. In an addition reaction the π bond breaks and one new atom joins each carbon: H₂ (with a Ni catalyst) gives an alkane, Br₂ gives a dibromide and decolourises bromine water, and H–Br follows Markovnikov's rule. An alkyne has two π bonds, so it adds twice. Alkenes can also add to each other to make addition polymers such as polythene.",
  "p.n":"carbon atoms n","p.b":"multiple bond","p.r":"what adds","p.m":"mass of hydrocarbon",
  "ex.fruit":"🍌 Ripening fruit with ethene","ex.poly":"🛍️ Making polythene","ex.weld":"🔥 Welding gas ethyne","ex.marg":"🧈 Margarine by hydrogenation",
  "v.hc":"hydrocarbon","v.mol":"amount","v.used":"added","v.vol":"H₂ at STP","v.prod":"product","v.N":"monomer molecules",
  "u.mol":"{n} mol","w.alkene":"an alkene: one C=C","w.alkyne":"an alkyne: one C≡C",
  "t1":"{m} g of {f} (M = {M} g/mol) is {mol} mol. Each molecule opens {k} π bond(s) and adds {e} {x}: {rm} mol of {x} ({rg} g) gives {p}.",
  "t1p":"{m} g of {f} is {mol} mol, about {N} molecules. In addition polymerisation their π bonds open and they join each other: nothing else is added, so the polymer also weighs {m} g.",
  "t2h":"Hydrogenation needs a Ni, Pd or Pt catalyst. At STP (0 °C, 1 atm, 22.4 L/mol) this uses {v} L of H₂.",
  "t2b":"Bromine water is orange-brown. The multiple bond adds Br₂ and the colour fades: the school test for unsaturation. Here {rg} g of Br₂ is decolourised.",
  "t2x":"H–Br adds by Markovnikov's rule: H goes to the carbon that already has more H atoms and Br to the other, because that path goes through the more stable carbocation.",
  "t2p":"Each repeat unit has the same atoms as the monomer, so the polymer is written ({f})ₓ. One chain holds many thousands of units.",
  "t3":"Ask: why do alkenes and alkynes add atoms while alkanes do not? (A π bond is weaker and its electrons sit above and below the C–C axis, open to attack by H⁺ or Br⁺. Alkanes have only strong σ bonds, so they substitute instead.)",
  "t4.fruit":"Ripe fruit gives off ethene, a plant hormone that speeds up the ripening of fruit nearby. Ripening rooms use a controlled ethene supply instead of harmful calcium carbide.",
  "t4.poly":"Polythene bags and bottles are made by joining ethene molecules: high pressure gives soft low-density polythene, special catalysts give stiffer high-density polythene.",
  "t4.weld":"Ethyne (acetylene) burns in oxygen at about 3000 °C, hot enough to weld and cut steel. Its triple bond can add two H₂ to become ethane.",
  "t4.marg":"Vegetable oils have C=C bonds in their long chains. Hydrogenation with a Ni catalyst makes them solid like margarine; partial hydrogenation can also form trans fats, so many countries now limit it.",
  "c.pi":"π bond opens","c.done":"addition complete","c.chain":"chain grows","c.mark":"H → C with more H","c.h2":"hydrogen used","c.br":"bromine water","c.hbr":"H–Br used",
  "q1h":"On the board: {m} g of {f} is fully hydrogenated. What volume of H₂ at STP (22.4 L/mol) is needed?",
  "q1b":"On the board: {m} g of {f} reacts fully with bromine water. What mass of Br₂ (M = 160 g/mol) is decolourised?",
  "q1x":"On the board: {m} g of {f} reacts fully with H–Br (M = 81 g/mol). What mass of H–Br adds?",
  "q1p":"On the board: {m} g of {f} forms an addition polymer. How many monomer molecules join?",
  "s.n":"n = {m} ÷ {M} = {mol} mol","s.h":"H₂: {e} × {mol} = {rm} mol → {rm} × 22.4 = {v} L","s.g":"{x}: {e} × {mol} = {rm} mol → {rm} × {Mr} = {g} g","s.N":"{mol} × 6.022 × 10²³ = {N} molecules",
  "a.L":"{v} L of H₂","a.N":"about {N} molecules",
  "q2":"What mass of Br₂ is decolourised by {m} g of propene (C₃H₆, M = 42 g/mol)?",
  "q3":"What volume of H₂ at STP is needed to turn {m} g of ethyne (C₂H₂, M = 26 g/mol) fully into ethane?",
  "q4":"{n} mol of an unknown hydrocarbon decolourises {g} g of Br₂. Does it have a C=C or a C≡C bond?",
  "s4a":"Br₂: {g} ÷ 160 = {b} mol → {b} ÷ {n} = {k} mol of Br₂ per mol","s4b":"1 Br₂ per molecule → one π bond","s4c":"2 Br₂ per molecule → two π bonds",
  "t5":"Peroxide (Kharasch) effect: H–Br with an organic peroxide adds the other way round (anti-Markovnikov): Br goes to the carbon with more H atoms, by a free-radical path. Propene gives 1-bromopropane instead of 2-bromopropane. Only HBr does this, not HCl or HI.",
  "t6":"Ozonolysis: O₃ then Zn + H₂O splits a C=C into two C=O groups, so the aldehydes or ketones formed show where the double bond was. Alkenes are made by dehydrating alcohols with hot conc. H₂SO₄, by removing HX from haloalkanes with alcoholic KOH, or by partly hydrogenating alkynes. A C=C with two different groups on each carbon has cis and trans forms.",
  "t7":"Alkynes: an H on a C≡C carbon is weakly acidic (the sp carbon has 50% s character), so ethyne reacts with sodium or Na⁠NH₂ to give sodium acetylide, but not with NaOH; alkenes and alkanes do not. Ethyne is made from calcium carbide and water (teacher demo, flammable gas) and is burned in oxy-acetylene welding.",
  "q5":"Which product forms when H–Br adds to {a} {c}?",
  "cd.p":"with an organic peroxide",
  "cd.n":"with no peroxide",
  "s5p":"Peroxide effect: free-radical path, Br goes to the carbon with more H atoms (anti-Markovnikov)",
  "s5n":"Markovnikov's rule: H goes to the carbon with more H atoms, Br to the other",
  "q6":"Ozonolysis (O₃, then Zn + H₂O) of {a}: which products form?",
  "s6a":"Cut the C=C in two",
  "s6b":"Put =O on each carbon that was double-bonded",
  "q7":"Does {a} react with sodium (or Na⁠NH₂) to give a sodium salt and hydrogen?",
  "s7a":"Only an H on a C≡C carbon is acidic enough",
  "s7y":"It has a terminal ≡C–H: yes",
  "s7n":"It has no ≡C–H: no",
  "a7y":"yes: a terminal alkyne, weakly acidic",
  "a7n":"no: not acidic enough",
  "q8":"{m} g of calcium carbide ({c}) reacts with excess water. What mass and STP volume of ethyne forms?"
 },
 es:{
  "sw.fruit":"La fruta madura desprende gas eteno, que hace madurar la fruta de al lado.","sw.poly":"Las bolsas de plástico son de polietileno, hecho uniendo moléculas de eteno en cadenas largas.","sw.weld":"Los soldadores queman gas etino (acetileno), muy caliente y que solo manejan expertos.","sw.marg":"La margarina se hace añadiendo hidrógeno al aceite vegetal.","sw.rn0":"gas hidrógeno","sw.rn1":"agua de bromo (naranja pardo)","sw.rn2":"bromuro de hidrógeno","sw.rn3":"otras moléculas iguales a ella","sw.boardD":"En la pizarra: {m} g de <b>{f}</b>, una cadena de {n} átomos de carbono con un enlace doble (C=C), reacciona con {rn}.","sw.boardT":"En la pizarra: {m} g de <b>{f}</b>, una cadena de {n} átomos de carbono con un enlace triple (C≡C), reacciona con {rn}.","sw.hands":"Un enlace doble o triple es como carbonos que se dan manos de más. En una <b>reacción de adición</b> la mano de más se suelta y agarra átomos nuevos. Un enlace doble suma una vez; un enlace triple tiene dos manos de más, así que suma dos veces.","sw.mole":"Un mol (un paquete grande y fijo de moléculas) de {f} pesa {n} × 12 + {h} × 1 = {M} g. Así que {m} g ÷ {M} = <b>{mol} mol</b>.","sw.moleMm":"Un mol (un paquete grande y fijo de moléculas) de {f} pesa {n} × 12 + {h} × 1 = {M} g. Así que {m} g ÷ {M} = <b>{mol} mol</b> (≈ {mm} milimoles).","sw.poly1":"Son unas {N} moléculas. Sus enlaces se abren y se unen <b>entre sí</b> en una sola cadena larga (un <b>polímero</b>). No se añade nada más, así que el plástico también pesa {m} g.","sw.add1":"Cada molécula suma 1 {x}: {rm} mol, que pesan <b>{rg} g</b>. El producto es {pr}.","sw.add2":"Cada molécula suma 2 {x}: 2 × {mol} = {rm} mol, que pesan <b>{rg} g</b>. El producto es {pr}.","sw.h2":"Como gas a 0 °C, ese hidrógeno ocupa {rm} × 22.4 = <b>{v} L</b>. Hace falta un catalizador de níquel (un ayudante que la acelera).","sw.br2":"El color naranja se vuelve incoloro: esa es la prueba escolar del enlace doble. El bromo es tóxico: solo como demostración del profesor.","sw.hbr":"El bromuro de hidrógeno es un gas asfixiante y corrosivo: esto es solo para químicos en un laboratorio.","sw.tryPoly":"Pruébalo: cambia \"qué se suma\" a H₂ y mira cómo una molécula de hidrógeno se une a cada molécula.","sw.tryTri":"Pruébalo: cambia el enlace a C=C y mira cómo la cantidad sumada se reduce a la mitad.","sw.tryDbl":"Pruébalo: cambia el enlace a C≡C y mira cómo la cantidad sumada se duplica.",
  "name":"Alquenos y alquinos (reacciones de adición)",
  "fsub":"un enlace C=C o C≡C se abre y suma átomos: un alqueno CₙH₂ₙ suma 1 X–Y por molécula, un alquino CₙH₂ₙ₋₂ suma 2",
  "idea":"Los alquenos (CₙH₂ₙ) tienen un doble enlace C=C y los alquinos (CₙH₂ₙ₋₂) un triple enlace C≡C. Cada enlace extra es un enlace π: más débil que un σ, con sus electrones arriba y abajo de los carbonos, así que los electrófilos lo atacan. En una reacción de adición el enlace π se rompe y un átomo nuevo se une a cada carbono: H₂ (con catalizador de Ni) da un alcano, Br₂ da un dibromuro y decolora el agua de bromo, y H–Br sigue la regla de Markovnikov. Un alquino tiene dos enlaces π, así que suma dos veces. Los alquenos también se unen entre sí y forman polímeros de adición como el polietileno.",
  "p.n":"átomos de carbono n","p.b":"enlace múltiple","p.r":"qué se suma","p.m":"masa del hidrocarburo",
  "ex.fruit":"🍌 Maduración de fruta con eteno","ex.poly":"🛍️ Fabricar polietileno","ex.weld":"🔥 Gas de soldadura etino","ex.marg":"🧈 Margarina por hidrogenación",
  "v.hc":"hidrocarburo","v.mol":"cantidad","v.used":"sumado","v.vol":"H₂ en CN","v.prod":"producto","v.N":"moléculas de monómero",
  "u.mol":"{n} moles","w.alkene":"un alqueno: un C=C","w.alkyne":"un alquino: un C≡C",
  "t1":"{m} g de {f} (M = {M} g/mol) son {mol} moles. Cada molécula abre {k} enlace(s) π y suma {e} {x}: {rm} moles de {x} ({rg} g) dan {p}.",
  "t1p":"{m} g de {f} son {mol} moles, unas {N} moléculas. En la polimerización por adición sus enlaces π se abren y se unen entre sí: no se suma nada más, así que el polímero también pesa {m} g.",
  "t2h":"La hidrogenación necesita un catalizador de Ni, Pd o Pt. En condiciones normales (0 °C, 1 atm, 22.4 L/mol) se gastan {v} L de H₂.",
  "t2b":"El agua de bromo es pardo-naranja. El enlace múltiple suma Br₂ y el color desaparece: es la prueba escolar de insaturación. Aquí se decoloran {rg} g de Br₂.",
  "t2x":"El H–Br se suma según la regla de Markovnikov: el H va al carbono que ya tiene más H y el Br al otro, porque así se pasa por el carbocatión más estable.",
  "t2p":"Cada unidad repetida tiene los mismos átomos que el monómero, así que el polímero se escribe ({f})ₓ. Una cadena tiene muchos miles de unidades.",
  "t3":"Pregunta: ¿por qué los alquenos y alquinos suman átomos y los alcanos no? (Un enlace π es más débil y sus electrones están arriba y abajo del eje C–C, expuestos al ataque de H⁺ o Br⁺. Los alcanos solo tienen enlaces σ fuertes, así que hacen sustitución.)",
  "t4.fruit":"La fruta madura desprende eteno, una hormona vegetal que acelera la maduración de la fruta cercana. Las cámaras de maduración usan un suministro controlado de eteno en lugar del dañino carburo de calcio.",
  "t4.poly":"Las bolsas y botellas de polietileno se hacen uniendo moléculas de eteno: con alta presión sale el polietileno blando de baja densidad; con catalizadores especiales, el de alta densidad, más rígido.",
  "t4.weld":"El etino (acetileno) arde en oxígeno a unos 3000 °C, suficiente para soldar y cortar acero. Su triple enlace puede sumar dos H₂ y convertirse en etano.",
  "t4.marg":"Los aceites vegetales tienen enlaces C=C en sus cadenas largas. La hidrogenación con Ni los vuelve sólidos como la margarina; la hidrogenación parcial también puede formar grasas trans, por eso muchos países la limitan.",
  "c.pi":"el enlace π se abre","c.done":"adición completa","c.chain":"la cadena crece","c.mark":"H → C con más H","c.h2":"hidrógeno gastado","c.br":"agua de bromo","c.hbr":"H–Br gastado",
  "q1h":"En la pizarra: {m} g de {f} se hidrogenan por completo. ¿Qué volumen de H₂ en condiciones normales (22.4 L/mol) se necesita?",
  "q1b":"En la pizarra: {m} g de {f} reaccionan por completo con agua de bromo. ¿Qué masa de Br₂ (M = 160 g/mol) se decolora?",
  "q1x":"En la pizarra: {m} g de {f} reaccionan por completo con H–Br (M = 81 g/mol). ¿Qué masa de H–Br se suma?",
  "q1p":"En la pizarra: {m} g de {f} forman un polímero de adición. ¿Cuántas moléculas de monómero se unen?",
  "s.n":"n = {m} ÷ {M} = {mol} moles","s.h":"H₂: {e} × {mol} = {rm} moles → {rm} × 22.4 = {v} L","s.g":"{x}: {e} × {mol} = {rm} moles → {rm} × {Mr} = {g} g","s.N":"{mol} × 6.022 × 10²³ = {N} moléculas",
  "a.L":"{v} L de H₂","a.N":"unas {N} moléculas",
  "q2":"¿Qué masa de Br₂ decoloran {m} g de propeno (C₃H₆, M = 42 g/mol)?",
  "q3":"¿Qué volumen de H₂ en condiciones normales hace falta para convertir {m} g de etino (C₂H₂, M = 26 g/mol) por completo en etano?",
  "q4":"{n} moles de un hidrocarburo desconocido decoloran {g} g de Br₂. ¿Tiene un enlace C=C o un C≡C?",
  "s4a":"Br₂: {g} ÷ 160 = {b} moles → {b} ÷ {n} = {k} mol de Br₂ por mol","s4b":"1 Br₂ por molécula → un enlace π","s4c":"2 Br₂ por molécula → dos enlaces π",
  "t5":"Efecto peróxido (Kharasch): el H–Br con un peróxido orgánico se adiciona al revés (anti-Markovnikov): el Br va al carbono con más H, por un camino de radicales libres. El propeno da 1-bromopropano en vez de 2-bromopropano. Solo lo hace el HBr, no el HCl ni el HI.",
  "t6":"Ozonólisis: O₃ y luego Zn + H₂O cortan un C=C en dos grupos C=O, así que los aldehídos o cetonas formados muestran dónde estaba el doble enlace. Los alquenos se obtienen deshidratando alcoholes con H₂SO₄ concentrado caliente, quitando HX a haloalcanos con KOH alcohólico o hidrogenando en parte alquinos. Un C=C con dos grupos distintos en cada carbono tiene formas cis y trans.",
  "t7":"Alquinos: un H en un carbono del C≡C es algo ácido (el carbono sp tiene 50% de carácter s), así que el etino reacciona con sodio o Na⁠NH₂ dando acetiluro de sodio, pero no con NaOH; alquenos y alcanos no. El etino se obtiene de carburo de calcio y agua (demostración del profesor, gas inflamable) y se quema en la soldadura oxiacetilénica.",
  "q5":"¿Qué producto se forma al adicionar H–Br a {a} {c}?",
  "cd.p":"con un peróxido orgánico",
  "cd.n":"sin peróxido",
  "s5p":"Efecto peróxido: radicales libres, el Br va al carbono con más H (anti-Markovnikov)",
  "s5n":"Regla de Markovnikov: el H va al carbono con más H y el Br al otro",
  "q6":"Ozonólisis (O₃ y luego Zn + H₂O) de {a}: ¿qué productos se forman?",
  "s6a":"Corta el C=C en dos",
  "s6b":"Pon =O en cada carbono que tenía el doble enlace",
  "q7":"¿Reacciona {a} con sodio (o Na⁠NH₂) dando una sal de sodio e hidrógeno?",
  "s7a":"Solo un H en un carbono del C≡C es bastante ácido",
  "s7y":"Tiene un ≡C–H terminal: sí",
  "s7n":"No tiene ≡C–H: no",
  "a7y":"sí: alquino terminal, algo ácido",
  "a7n":"no: no es bastante ácido",
  "q8":"{m} g de carburo de calcio ({c}) reaccionan con agua en exceso. ¿Qué masa y qué volumen en CN de etino se forman?"
 },
 hi:{
  "sw.fruit":"पका फल एथीन गैस छोड़ता है, जो पास के फलों को पका देती है।","sw.poly":"प्लास्टिक की थैलियाँ पॉलिथीन की होती हैं, जो एथीन अणुओं को लंबी शृंखलाओं में जोड़कर बनती है।","sw.weld":"वेल्डर एथाइन (ऐसीटिलीन) गैस जलाते हैं, जो बहुत गर्म होती है और जिसे केवल विशेषज्ञ ही संभालते हैं।","sw.marg":"मार्जरीन वनस्पति तेल में हाइड्रोजन जोड़कर बनाया जाता है।","sw.rn0":"हाइड्रोजन गैस","sw.rn1":"ब्रोमीन जल (नारंगी-भूरा)","sw.rn2":"हाइड्रोजन ब्रोमाइड","sw.rn3":"उसी जैसे दूसरे अणु","sw.boardD":"बोर्ड पर: <b>{f}</b> का {m} g, यानी {n} कार्बन परमाणुओं की एक शृंखला जिसमें द्विआबंध (C=C) है। यह इससे अभिक्रिया करता है: {rn}।","sw.boardT":"बोर्ड पर: <b>{f}</b> का {m} g, यानी {n} कार्बन परमाणुओं की एक शृंखला जिसमें त्रिआबंध (C≡C) है। यह इससे अभिक्रिया करता है: {rn}।","sw.hands":"द्विआबंध या त्रिआबंध ऐसा है मानो कार्बन ने अतिरिक्त हाथ पकड़ रखे हों। <b>योगात्मक अभिक्रिया</b> में अतिरिक्त हाथ छूटता है और नए परमाणुओं को पकड़ लेता है। द्विआबंध एक बार जोड़ता है; त्रिआबंध के दो अतिरिक्त हाथ हैं, इसलिए वह दो बार जोड़ता है।","sw.mole":"{f} के एक मोल (अणुओं का एक बड़ा, तय पैकेट) का भार {n} × 12 + {h} × 1 = {M} g है। इसलिए {m} g ÷ {M} = <b>{mol} mol</b>।","sw.moleMm":"{f} के एक मोल (अणुओं का एक बड़ा, तय पैकेट) का भार {n} × 12 + {h} × 1 = {M} g है। इसलिए {m} g ÷ {M} = <b>{mol} mol</b> (≈ {mm} मिलीमोल)।","sw.poly1":"यह लगभग {N} अणु हैं। उनके आबंध खुलते हैं और वे <b>आपस में</b> जुड़कर एक लंबी शृंखला (<b>बहुलक</b>) बनाते हैं। और कुछ नहीं जुड़ता, इसलिए प्लास्टिक का भार भी {m} g है।","sw.add1":"हर अणु 1 {x} जोड़ता है: {rm} mol, जिसका भार <b>{rg} g</b> है। उत्पाद {pr} है।","sw.add2":"हर अणु 2 {x} जोड़ता है: 2 × {mol} = {rm} mol, जिसका भार <b>{rg} g</b> है। उत्पाद {pr} है।","sw.h2":"0 °C पर गैस के रूप में वह हाइड्रोजन {rm} × 22.4 = <b>{v} L</b> जगह घेरती है। निकेल उत्प्रेरक (अभिक्रिया तेज़ करने वाला सहायक) चाहिए।","sw.br2":"नारंगी रंग उड़कर रंगहीन हो जाता है: यही द्विआबंध की स्कूली जाँच है। ब्रोमीन ज़हरीली है: केवल शिक्षक द्वारा प्रदर्शन।","sw.hbr":"हाइड्रोजन ब्रोमाइड दम घोंटने वाली, संक्षारक गैस है: यह केवल प्रयोगशाला में रसायनज्ञों के लिए है।","sw.tryPoly":"करके देखें: \"क्या जुड़ता है\" को H₂ पर बदलें और देखें कि हर अणु से हाइड्रोजन का एक अणु जुड़ता है।","sw.tryTri":"करके देखें: आबंध को C=C पर बदलें और देखें कि जुड़ने वाली मात्रा आधी हो जाती है।","sw.tryDbl":"करके देखें: आबंध को C≡C पर बदलें और देखें कि जुड़ने वाली मात्रा दोगुनी हो जाती है।",
  "name":"ऐल्कीन और ऐल्काइन (योगात्मक अभिक्रियाएँ)",
  "fsub":"C=C या C≡C आबंध खुलकर परमाणु जोड़ता है: ऐल्कीन CₙH₂ₙ प्रति अणु 1 X–Y जोड़ती है, ऐल्काइन CₙH₂ₙ₋₂ दो",
  "idea":"ऐल्कीन (CₙH₂ₙ) में C=C द्विआबंध और ऐल्काइन (CₙH₂ₙ₋₂) में C≡C त्रिआबंध होता है। हर अतिरिक्त आबंध π आबंध है: σ से दुर्बल, जिसके इलेक्ट्रॉन कार्बनों के ऊपर-नीचे रहते हैं, इसलिए इलेक्ट्रॉनरागी उस पर आक्रमण करते हैं। योगात्मक अभिक्रिया में π आबंध टूटता है और हर कार्बन से एक नया परमाणु जुड़ता है: H₂ (Ni उत्प्रेरक के साथ) से ऐल्केन, Br₂ से डाइब्रोमाइड बनता है और ब्रोमीन जल रंगहीन होता है, H–Br मार्कोनीकॉफ़ नियम मानता है। ऐल्काइन में दो π आबंध हैं, इसलिए वह दो बार जोड़ता है। ऐल्कीन आपस में जुड़कर पॉलिथीन जैसे योगात्मक बहुलक भी बनाती हैं।",
  "p.n":"कार्बन परमाणु n","p.b":"बहु-आबंध","p.r":"क्या जुड़ता है","p.m":"हाइड्रोकार्बन का द्रव्यमान",
  "ex.fruit":"🍌 एथीन से फल पकाना","ex.poly":"🛍️ पॉलिथीन बनाना","ex.weld":"🔥 वेल्डिंग गैस एथाइन","ex.marg":"🧈 हाइड्रोजनीकरण से मार्जरीन",
  "v.hc":"हाइड्रोकार्बन","v.mol":"मात्रा","v.used":"जुड़ा","v.vol":"मानक ताप-दाब पर H₂","v.prod":"उत्पाद","v.N":"एकलक अणु",
  "u.mol":"{n} मोल","w.alkene":"ऐल्कीन: एक C=C","w.alkyne":"ऐल्काइन: एक C≡C",
  "t1":"{m} g {f} (M = {M} ग्राम/मोल) = {mol} मोल। हर अणु {k} π आबंध खोलकर {e} {x} जोड़ता है: {rm} मोल {x} ({rg} g) से {p} बनता है।",
  "t1p":"{m} g {f} = {mol} मोल, लगभग {N} अणु। योगात्मक बहुलकीकरण में इनके π आबंध खुलते हैं और ये आपस में जुड़ते हैं: और कुछ नहीं जुड़ता, इसलिए बहुलक का द्रव्यमान भी {m} g है।",
  "t2h":"हाइड्रोजनीकरण के लिए Ni, Pd या Pt उत्प्रेरक चाहिए। मानक ताप-दाब (0 °C, 101 kPa, 22.4 लीटर/मोल) पर इसमें {v} L H₂ लगती है।",
  "t2b":"ब्रोमीन जल नारंगी-भूरा होता है। बहु-आबंध Br₂ जोड़ लेता है और रंग उड़ जाता है: यही असंतृप्तता का विद्यालयी परीक्षण है। यहाँ {rg} g Br₂ रंगहीन होता है।",
  "t2x":"H–Br मार्कोनीकॉफ़ नियम से जुड़ता है: H उस कार्बन पर जाता है जिस पर पहले से अधिक H हैं, Br दूसरे पर, क्योंकि यह मार्ग अधिक स्थायी कार्बधनायन से होकर जाता है।",
  "t2p":"हर पुनरावर्ती इकाई में एकलक जैसे ही परमाणु हैं, इसलिए बहुलक को ({f})ₓ लिखते हैं। एक शृंखला में हज़ारों इकाइयाँ होती हैं।",
  "t3":"पूछिए: ऐल्कीन और ऐल्काइन परमाणु जोड़ते हैं, ऐल्केन क्यों नहीं? (π आबंध दुर्बल है और उसके इलेक्ट्रॉन C–C अक्ष के ऊपर-नीचे खुले रहते हैं, जिन पर H⁺ या Br⁺ आक्रमण करते हैं। ऐल्केन में केवल प्रबल σ आबंध हैं, इसलिए वे प्रतिस्थापन करते हैं।)",
  "t4.fruit":"पके फल एथीन छोड़ते हैं, जो एक पादप हॉर्मोन है और पास के फलों को जल्दी पकाता है। पकाने के कक्षों में हानिकारक कैल्शियम कार्बाइड के बजाय नियंत्रित एथीन दी जाती है।",
  "t4.poly":"पॉलिथीन की थैलियाँ और बोतलें एथीन अणुओं को जोड़कर बनती हैं: उच्च दाब से नरम निम्न-घनत्व पॉलिथीन, विशेष उत्प्रेरकों से कड़ी उच्च-घनत्व पॉलिथीन।",
  "t4.weld":"एथाइन (ऐसीटिलीन) ऑक्सीजन में लगभग 3000 °C पर जलती है, जो इस्पात की वेल्डिंग और कटाई के लिए काफ़ी है। इसका त्रिआबंध दो H₂ जोड़कर एथेन बन सकता है।",
  "t4.marg":"वनस्पति तेलों की लंबी शृंखलाओं में C=C आबंध होते हैं। Ni उत्प्रेरक से हाइड्रोजनीकरण उन्हें मार्जरीन जैसा ठोस बनाता है; आंशिक हाइड्रोजनीकरण से ट्रांस वसा भी बन सकती है, इसलिए कई देश इसे सीमित करते हैं।",
  "c.pi":"π आबंध खुला","c.done":"योग पूरा","c.chain":"शृंखला बढ़ी","c.mark":"H → अधिक H वाला C","c.h2":"लगी हाइड्रोजन","c.br":"ब्रोमीन जल","c.hbr":"लगा H–Br",
  "q1h":"बोर्ड पर: {m} g {f} का पूर्ण हाइड्रोजनीकरण होता है। मानक ताप-दाब पर कितनी H₂ (22.4 लीटर/मोल) चाहिए?",
  "q1b":"बोर्ड पर: {m} g {f} ब्रोमीन जल से पूरी अभिक्रिया करता है। कितना Br₂ (M = 160 ग्राम/मोल) रंगहीन होता है?",
  "q1x":"बोर्ड पर: {m} g {f} H–Br (M = 81 ग्राम/मोल) से पूरी अभिक्रिया करता है। कितना H–Br जुड़ता है?",
  "q1p":"बोर्ड पर: {m} g {f} से योगात्मक बहुलक बनता है। कितने एकलक अणु जुड़ते हैं?",
  "s.n":"n = {m} ÷ {M} = {mol} मोल","s.h":"H₂: {e} × {mol} = {rm} मोल → {rm} × 22.4 = {v} L","s.g":"{x}: {e} × {mol} = {rm} मोल → {rm} × {Mr} = {g} g","s.N":"{mol} × 6.022 × 10²³ = {N} अणु",
  "a.L":"{v} L H₂","a.N":"लगभग {N} अणु",
  "q2":"{m} g प्रोपीन (C₃H₆, M = 42 ग्राम/मोल) कितना Br₂ रंगहीन करेगी?",
  "q3":"{m} g एथाइन (C₂H₂, M = 26 ग्राम/मोल) को पूरी तरह एथेन बनाने के लिए मानक ताप-दाब पर कितनी H₂ चाहिए?",
  "q4":"एक अज्ञात हाइड्रोकार्बन के {n} मोल {g} g Br₂ रंगहीन करते हैं। उसमें C=C है या C≡C?",
  "s4a":"Br₂: {g} ÷ 160 = {b} मोल → {b} ÷ {n} = {k} मोल Br₂ प्रति मोल","s4b":"प्रति अणु 1 Br₂ → एक π आबंध","s4c":"प्रति अणु 2 Br₂ → दो π आबंध",
  "t5":"परॉक्साइड (खराश) प्रभाव: कार्बनिक परॉक्साइड की उपस्थिति में H–Br उलटी दिशा में जुड़ता है (मार्कोनीकॉफ़ के विपरीत): Br अधिक H वाले कार्बन पर जाता है, मुक्त-मूलक मार्ग से। प्रोपीन से 2-ब्रोमोप्रोपेन के स्थान पर 1-ब्रोमोप्रोपेन बनता है। ऐसा केवल H⁠Br करता है, H⁠Cl या HI नहीं।",
  "t6":"ओज़ोनी-अपघटन: O₃ और फिर Zn + H₂O, C=C को दो C=O समूहों में काट देते हैं, इसलिए बने एल्डिहाइड या कीटोन बताते हैं कि द्वि-आबंध कहाँ था। एल्कीन बनाने के लिए ऐल्कोहॉल का गरम सांद्र H₂SO₄ से निर्जलीकरण, हैलोएल्केन से ऐल्कोहॉली K⁠OH द्वारा HX का निष्कासन, या एल्काइन का आंशिक हाइड्रोजनन करते हैं। हर कार्बन पर दो अलग समूहों वाले C=C के सिस और ट्रांस रूप होते हैं।",
  "t7":"एल्काइन: C≡C कार्बन पर लगा H दुर्बल अम्लीय होता है (sp कार्बन में 50% s लक्षण), इसलिए एथाइन सोडियम या Na⁠NH₂ से सोडियम ऐसीटिलाइड देती है, पर Na⁠OH से नहीं; एल्कीन और एल्केन ऐसा नहीं करते। एथाइन कैल्सियम कार्बाइड और जल से बनती है (शिक्षक का प्रदर्शन, ज्वलनशील गैस) और ऑक्सी-ऐसीटिलीन वेल्डिंग में जलाई जाती है।",
  "q5":"{a} में H–Br {c} जुड़ने पर कौन सा उत्पाद बनता है?",
  "cd.p":"कार्बनिक परॉक्साइड के साथ",
  "cd.n":"बिना परॉक्साइड के",
  "s5p":"परॉक्साइड प्रभाव: मुक्त-मूलक मार्ग, Br अधिक H वाले कार्बन पर जाता है (मार्कोनीकॉफ़ के विपरीत)",
  "s5n":"मार्कोनीकॉफ़ नियम: H अधिक H वाले कार्बन पर, Br दूसरे पर",
  "q6":"{a} का ओज़ोनी-अपघटन (O₃, फिर Zn + H₂O): कौन से उत्पाद बनते हैं?",
  "s6a":"C=C को दो भागों में काटिए",
  "s6b":"द्वि-आबंध वाले हर कार्बन पर =O लगाइए",
  "q7":"क्या {a} सोडियम (या Na⁠NH₂) से अभिक्रिया करके सोडियम लवण और हाइड्रोजन देता है?",
  "s7a":"केवल C≡C कार्बन पर लगा H पर्याप्त अम्लीय है",
  "s7y":"इसमें अंतस्थ ≡C–H है: हाँ",
  "s7n":"इसमें ≡C–H नहीं है: नहीं",
  "a7y":"हाँ: अंतस्थ एल्काइन, दुर्बल अम्लीय",
  "a7n":"नहीं: पर्याप्त अम्लीय नहीं",
  "q8":"{m} g कैल्सियम कार्बाइड ({c}) अधिक जल से अभिक्रिया करता है। मानक ताप-दाब पर एथाइन का कितना द्रव्यमान और आयतन बनता है?"
 },
 te:{
  "sw.fruit":"పండిన పండు ఈథీన్ వాయువును విడుదల చేస్తుంది, అది పక్కనున్న పండ్లను పండిస్తుంది.","sw.poly":"ప్లాస్టిక్ సంచులు పాలిథీన్‌తో చేస్తారు, అది ఈథీన్ అణువులను పొడవైన గొలుసులుగా కలిపి తయారవుతుంది.","sw.weld":"వెల్డర్లు ఈథైన్ (ఎసిటిలీన్) వాయువును మండిస్తారు, అది చాలా వేడి, నిపుణులు మాత్రమే దాన్ని వాడతారు.","sw.marg":"వంట నూనెకు హైడ్రోజన్ కలిపి మార్జరిన్ తయారు చేస్తారు.","sw.rn0":"హైడ్రోజన్ వాయువు","sw.rn1":"బ్రోమిన్ నీరు (నారింజ-గోధుమ)","sw.rn2":"హైడ్రోజన్ బ్రోమైడ్","sw.rn3":"దాని లాంటి ఇతర అణువులు","sw.boardD":"బోర్డు మీద: <b>{f}</b> {m} g, అంటే ద్విబంధం (C=C) ఉన్న {n} కార్బన్ పరమాణువుల గొలుసు. ఇది చర్య జరిపే పదార్థం: {rn}.","sw.boardT":"బోర్డు మీద: <b>{f}</b> {m} g, అంటే త్రిబంధం (C≡C) ఉన్న {n} కార్బన్ పరమాణువుల గొలుసు. ఇది చర్య జరిపే పదార్థం: {rn}.","sw.hands":"ద్విబంధం లేదా త్రిబంధం అంటే కార్బన్‌లు అదనపు చేతులు పట్టుకున్నట్లు. <b>సంకలన చర్య</b>లో అదనపు చేయి వదిలి కొత్త పరమాణువులను పట్టుకుంటుంది. ద్విబంధం ఒకసారి కలుపుకుంటుంది; త్రిబంధానికి రెండు అదనపు చేతులు ఉన్నాయి, కాబట్టి అది రెండుసార్లు కలుపుకుంటుంది.","sw.mole":"{f} ఒక మోల్ (అణువుల పెద్ద, నిర్ణీత ప్యాకెట్) బరువు {n} × 12 + {h} × 1 = {M} g. కాబట్టి {m} g ÷ {M} = <b>{mol} mol</b>.","sw.moleMm":"{f} ఒక మోల్ (అణువుల పెద్ద, నిర్ణీత ప్యాకెట్) బరువు {n} × 12 + {h} × 1 = {M} g. కాబట్టి {m} g ÷ {M} = <b>{mol} mol</b> (≈ {mm} మిల్లీమోల్‌లు).","sw.poly1":"అవి దాదాపు {N} అణువులు. వాటి బంధాలు తెరుచుకుని అవి <b>ఒకదానితో ఒకటి</b> కలిసి ఒకే పొడవైన గొలుసు (<b>పాలిమర్</b>) అవుతాయి. ఇంకేమీ కలవదు, కాబట్టి ప్లాస్టిక్ బరువు కూడా {m} g.","sw.add1":"ప్రతి అణువు 1 {x} కలుపుకుంటుంది: {rm} mol, దాని బరువు <b>{rg} g</b>. ఉత్పన్నం {pr}.","sw.add2":"ప్రతి అణువు 2 {x} కలుపుకుంటుంది: 2 × {mol} = {rm} mol, దాని బరువు <b>{rg} g</b>. ఉత్పన్నం {pr}.","sw.h2":"0 °C వద్ద వాయువుగా ఆ హైడ్రోజన్ ఆక్రమించే ఘనపరిమాణం {rm} × 22.4 = <b>{v} L</b>. నికెల్ ఉత్ప్రేరకం (చర్యను వేగవంతం చేసే సహాయకం) కావాలి.","sw.br2":"నారింజ రంగు పోయి రంగులేనిదవుతుంది: ద్విబంధానికి బడిలో చేసే పరీక్ష ఇదే. బ్రోమిన్ విషపూరితం: ఉపాధ్యాయుడు మాత్రమే ప్రదర్శించాలి.","sw.hbr":"హైడ్రోజన్ బ్రోమైడ్ ఊపిరాడనివ్వని, క్షయకారక వాయువు: ఇది ప్రయోగశాలలో రసాయన శాస్త్రవేత్తలకు మాత్రమే.","sw.tryPoly":"ప్రయత్నించండి: \"ఏది కలుస్తుంది\" ని H₂ కి మార్చి, ప్రతి అణువుకు ఒక హైడ్రోజన్ అణువు కలవడం చూడండి.","sw.tryTri":"ప్రయత్నించండి: బంధాన్ని C=C కి మార్చి, కలిసే మొత్తం సగం కావడం చూడండి.","sw.tryDbl":"ప్రయత్నించండి: బంధాన్ని C≡C కి మార్చి, కలిసే మొత్తం రెట్టింపు కావడం చూడండి.",
  "name":"ఆల్కీన్‌లు, ఆల్కైన్‌లు (సంకలన చర్యలు)",
  "fsub":"C=C లేదా C≡C బంధం తెరుచుకుని పరమాణువులను కలుపుకుంటుంది: ఆల్కీన్ CₙH₂ₙ ఒక అణువుకు 1 X–Y, ఆల్కైన్ CₙH₂ₙ₋₂ 2 కలుపుకుంటాయి",
  "idea":"ఆల్కీన్‌లలో (CₙH₂ₙ) C=C ద్విబంధం, ఆల్కైన్‌లలో (CₙH₂ₙ₋₂) C≡C త్రిబంధం ఉంటాయి. ప్రతి అదనపు బంధం π బంధం: σ కంటే బలహీనం, దాని ఎలక్ట్రాన్లు కార్బన్‌ల పైన కింద ఉంటాయి, కాబట్టి ఎలక్ట్రాన్ అభిలాషులు దాడి చేస్తాయి. సంకలన చర్యలో π బంధం తెగి ప్రతి కార్బన్‌కు ఒక కొత్త పరమాణువు కలుస్తుంది: H₂ (Ni ఉత్ప్రేరకంతో) ఆల్కేన్‌ను ఇస్తుంది, Br₂ డైబ్రోమైడ్‌ను ఇచ్చి బ్రోమిన్ నీటిని వివర్ణం చేస్తుంది, H–Br మార్కోనికాఫ్ నియమం పాటిస్తుంది. ఆల్కైన్‌లో రెండు π బంధాలు ఉన్నాయి, కాబట్టి రెండుసార్లు కలుపుకుంటుంది. ఆల్కీన్‌లు ఒకదానికొకటి కలిసి పాలిథీన్ లాంటి సంకలన పాలిమర్‌లను కూడా ఏర్పరుస్తాయి.",
  "p.n":"కార్బన్ పరమాణువులు n","p.b":"బహుబంధం","p.r":"ఏది కలుస్తుంది","p.m":"హైడ్రోకార్బన్ ద్రవ్యరాశి",
  "ex.fruit":"🍌 ఈథీన్‌తో పండ్లు మాగబెట్టడం","ex.poly":"🛍️ పాలిథీన్ తయారీ","ex.weld":"🔥 వెల్డింగ్ వాయువు ఈథైన్","ex.marg":"🧈 హైడ్రోజనీకరణంతో మార్గరిన్",
  "v.hc":"హైడ్రోకార్బన్","v.mol":"పరిమాణం","v.used":"కలిసినది","v.vol":"ప్రమాణ ఉష్ణ పీడనాల వద్ద H₂","v.prod":"ఉత్పన్నం","v.N":"మోనోమర్ అణువులు",
  "u.mol":"{n} మోల్","w.alkene":"ఆల్కీన్: ఒక C=C","w.alkyne":"ఆల్కైన్: ఒక C≡C",
  "t1":"{m} g {f} (M = {M} గ్రా/మోల్) = {mol} మోల్. ప్రతి అణువు {k} π బంధం(లు) తెరిచి {e} {x} కలుపుకుంటుంది: {rm} మోల్ {x} ({rg} g) తో {p} ఏర్పడుతుంది.",
  "t1p":"{m} g {f} = {mol} మోల్, సుమారు {N} అణువులు. సంకలన పాలిమరీకరణంలో వాటి π బంధాలు తెరుచుకుని అవి ఒకదానితో ఒకటి కలుస్తాయి: ఇంకేమీ కలవదు, కాబట్టి పాలిమర్ ద్రవ్యరాశి కూడా {m} g.",
  "t2h":"హైడ్రోజనీకరణానికి Ni, Pd లేదా Pt ఉత్ప్రేరకం కావాలి. ప్రమాణ ఉష్ణ పీడనాల వద్ద (0 °C, 101 kPa, 22.4 లీటర్/మోల్) దీనికి {v} L H₂ పడుతుంది.",
  "t2b":"బ్రోమిన్ నీరు నారింజ-గోధుమ రంగు. బహుబంధం Br₂ ను కలుపుకోగా రంగు పోతుంది: ఇదే అసంతృప్తతకు పాఠశాల పరీక్ష. ఇక్కడ {rg} g Br₂ వివర్ణమవుతుంది.",
  "t2x":"H–Br మార్కోనికాఫ్ నియమం ప్రకారం కలుస్తుంది: ఇప్పటికే ఎక్కువ H ఉన్న కార్బన్‌కు H, మరోదానికి Br చేరుతాయి, ఎందుకంటే ఆ మార్గం ఎక్కువ స్థిరమైన కార్బోకాటయాన్ ద్వారా వెళ్తుంది.",
  "t2p":"ప్రతి పునరావృత యూనిట్‌లో మోనోమర్‌లోని పరమాణువులే ఉంటాయి, కాబట్టి పాలిమర్‌ను ({f})ₓ అని రాస్తాం. ఒక గొలుసులో వేలాది యూనిట్‌లు ఉంటాయి.",
  "t3":"అడగండి: ఆల్కీన్‌లు, ఆల్కైన్‌లు పరమాణువులను కలుపుకుంటాయి, ఆల్కేన్‌లు ఎందుకు కాదు? (π బంధం బలహీనం, దాని ఎలక్ట్రాన్లు C–C అక్షం పైన కింద తెరిచి ఉంటాయి, H⁺ లేదా Br⁺ దాడి చేయగలవు. ఆల్కేన్‌లలో బలమైన σ బంధాలే ఉంటాయి, కాబట్టి అవి ప్రతిక్షేపణ చేస్తాయి.)",
  "t4.fruit":"పండిన పండ్లు ఈథీన్‌ను విడుదల చేస్తాయి; ఇది మొక్కల హార్మోన్, దగ్గరి పండ్లను త్వరగా మాగబెడుతుంది. మాగబెట్టే గదుల్లో హానికరమైన కాల్షియం కార్బైడ్‌కు బదులు నియంత్రిత ఈథీన్ వాడతారు.",
  "t4.poly":"పాలిథీన్ సంచులు, సీసాలు ఈథీన్ అణువులను కలిపి తయారవుతాయి: అధిక పీడనం మెత్తని తక్కువ సాంద్రత పాలిథీన్‌ను, ప్రత్యేక ఉత్ప్రేరకాలు గట్టి అధిక సాంద్రత పాలిథీన్‌ను ఇస్తాయి.",
  "t4.weld":"ఈథైన్ (ఎసిటిలీన్) ఆక్సిజన్‌లో సుమారు 3000 °C వద్ద మండుతుంది, ఉక్కును వెల్డింగ్ చేయడానికి, కోయడానికి సరిపోతుంది. దాని త్రిబంధం రెండు H₂ కలుపుకుని ఈథేన్ అవుతుంది.",
  "t4.marg":"వృక్ష నూనెల పొడవైన గొలుసుల్లో C=C బంధాలు ఉంటాయి. Ni ఉత్ప్రేరకంతో హైడ్రోజనీకరణం వాటిని మార్గరిన్ లాగా ఘనంగా చేస్తుంది; పాక్షిక హైడ్రోజనీకరణం ట్రాన్స్ కొవ్వులను కూడా ఏర్పరచగలదు, అందుకే చాలా దేశాలు దాన్ని పరిమితం చేస్తాయి.",
  "c.pi":"π బంధం తెరుచుకుంది","c.done":"సంకలనం పూర్తి","c.chain":"గొలుసు పెరుగుతోంది","c.mark":"H → ఎక్కువ H ఉన్న C","c.h2":"వాడిన హైడ్రోజన్","c.br":"బ్రోమిన్ నీరు","c.hbr":"వాడిన H–Br",
  "q1h":"బోర్డుపై: {m} g {f} పూర్తిగా హైడ్రోజనీకరణం చెందుతుంది. ప్రమాణ ఉష్ణ పీడనాల వద్ద ఎంత H₂ (22.4 లీటర్/మోల్) కావాలి?",
  "q1b":"బోర్డుపై: {m} g {f} బ్రోమిన్ నీటితో పూర్తిగా చర్య జరుపుతుంది. ఎంత Br₂ (M = 160 గ్రా/మోల్) వివర్ణమవుతుంది?",
  "q1x":"బోర్డుపై: {m} g {f} H–Br (M = 81 గ్రా/మోల్) తో పూర్తిగా చర్య జరుపుతుంది. ఎంత H–Br కలుస్తుంది?",
  "q1p":"బోర్డుపై: {m} g {f} సంకలన పాలిమర్‌ను ఏర్పరుస్తుంది. ఎన్ని మోనోమర్ అణువులు కలుస్తాయి?",
  "s.n":"n = {m} ÷ {M} = {mol} మోల్","s.h":"H₂: {e} × {mol} = {rm} మోల్ → {rm} × 22.4 = {v} L","s.g":"{x}: {e} × {mol} = {rm} మోల్ → {rm} × {Mr} = {g} g","s.N":"{mol} × 6.022 × 10²³ = {N} అణువులు",
  "a.L":"{v} L H₂","a.N":"సుమారు {N} అణువులు",
  "q2":"{m} g ప్రొపీన్ (C₃H₆, M = 42 గ్రా/మోల్) ఎంత Br₂ ను వివర్ణం చేస్తుంది?",
  "q3":"{m} g ఈథైన్‌ను (C₂H₂, M = 26 గ్రా/మోల్) పూర్తిగా ఈథేన్‌గా మార్చడానికి ప్రమాణ ఉష్ణ పీడనాల వద్ద ఎంత H₂ కావాలి?",
  "q4":"తెలియని హైడ్రోకార్బన్ {n} మోల్ {g} g Br₂ ను వివర్ణం చేస్తుంది. దానిలో C=C ఉందా, C≡C ఉందా?",
  "s4a":"Br₂: {g} ÷ 160 = {b} మోల్ → {b} ÷ {n} = మోల్‌కు {k} మోల్ Br₂","s4b":"అణువుకు 1 Br₂ → ఒక π బంధం","s4c":"అణువుకు 2 Br₂ → రెండు π బంధాలు",
  "t5":"పెరాక్సైడ్ (ఖరాష్) ప్రభావం: కర్బన పెరాక్సైడ్ సమక్షంలో H–Br వ్యతిరేక దిశలో చేరుతుంది (మార్కోనికాఫ్ వ్యతిరేకం): Br ఎక్కువ H ఉన్న కార్బన్‌కు వెళ్తుంది, స్వేచ్ఛా ప్రాతిపదిక మార్గంలో. ప్రొపీన్ 2-బ్రోమోప్రొపేన్‌కు బదులు 1-బ్రోమోప్రొపేన్ ఇస్తుంది. ఇది H⁠Br మాత్రమే చేస్తుంది, H⁠Cl లేదా HI కాదు.",
  "t6":"ఓజోనీ విశ్లేషణ: O₃ తర్వాత Zn + H₂O, C=C ను రెండు C=O సమూహాలుగా తెంచుతాయి; ఏర్పడిన ఆల్డిహైడ్‌లు లేదా కీటోన్‌లు ద్విబంధం ఎక్కడ ఉందో చూపుతాయి. ఆల్కీన్‌లను ఆల్కహాల్‌లను వేడి గాఢ H₂SO₄ తో నిర్జలీకరించి, హాలోఆల్కేన్‌ల నుండి ఆల్కహాలిక్ K⁠OH తో HX తొలగించి, లేదా ఆల్కైన్‌లను పాక్షికంగా హైడ్రోజనీకరించి తయారు చేస్తారు. ప్రతి కార్బన్‌పై రెండు వేర్వేరు సమూహాలున్న C=C కి సిస్, ట్రాన్స్ రూపాలు ఉంటాయి.",
  "t7":"ఆల్కైన్‌లు: C≡C కార్బన్‌పై ఉన్న H బలహీన ఆమ్లం (sp కార్బన్‌కు 50% s లక్షణం), కాబట్టి ఈథైన్ సోడియం లేదా Na⁠NH₂ తో సోడియం ఎసిటిలైడ్ ఇస్తుంది, కానీ Na⁠OH తో కాదు; ఆల్కీన్‌లు, ఆల్కేన్‌లు చర్య జరపవు. ఈథైన్‌ను కాల్షియం కార్బైడ్, నీటి నుండి తయారు చేస్తారు (ఉపాధ్యాయుని ప్రదర్శన, మండే వాయువు); ఆక్సీ-ఎసిటిలీన్ వెల్డింగ్‌లో మండిస్తారు.",
  "q5":"{a} కు H–Br {c} చేరితే ఏ ఉత్పన్నం ఏర్పడుతుంది?",
  "cd.p":"కర్బన పెరాక్సైడ్‌తో",
  "cd.n":"పెరాక్సైడ్ లేకుండా",
  "s5p":"పెరాక్సైడ్ ప్రభావం: స్వేచ్ఛా ప్రాతిపదిక మార్గం, Br ఎక్కువ H ఉన్న కార్బన్‌కు (మార్కోనికాఫ్ వ్యతిరేకం)",
  "s5n":"మార్కోనికాఫ్ నియమం: H ఎక్కువ H ఉన్న కార్బన్‌కు, Br మరొకదానికి",
  "q6":"{a} యొక్క ఓజోనీ విశ్లేషణ (O₃, తర్వాత Zn + H₂O): ఏ ఉత్పన్నాలు ఏర్పడతాయి?",
  "s6a":"C=C ని రెండుగా తెంచండి",
  "s6b":"ద్విబంధం ఉన్న ప్రతి కార్బన్‌పై =O పెట్టండి",
  "q7":"{a} సోడియం (లేదా Na⁠NH₂) తో చర్య జరిపి సోడియం లవణం, హైడ్రోజన్ ఇస్తుందా?",
  "s7a":"C≡C కార్బన్‌పై ఉన్న H మాత్రమే తగినంత ఆమ్లం",
  "s7y":"దానికి అంత్య ≡C–H ఉంది: అవును",
  "s7n":"దానికి ≡C–H లేదు: లేదు",
  "a7y":"అవును: అంత్య ఆల్కైన్, బలహీన ఆమ్లం",
  "a7n":"లేదు: తగినంత ఆమ్లం కాదు",
  "q8":"{m} g కాల్షియం కార్బైడ్ ({c}) అధిక నీటితో చర్య జరుపుతుంది. ప్రమాణ ఉష్ణోగ్రత పీడనాల వద్ద ఎంత ద్రవ్యరాశి, ఘనపరిమాణం ఈథైన్ ఏర్పడుతుంది?"
 },
 ta:{
  "sw.fruit":"பழுத்த பழம் ஈத்தீன் வாயுவை வெளியிடுகிறது, அது அருகிலுள்ள பழங்களைப் பழுக்க வைக்கிறது.","sw.poly":"நெகிழிப் பைகள் பாலித்தீனால் ஆனவை; அது ஈத்தீன் மூலக்கூறுகளை நீண்ட சங்கிலிகளாக இணைத்து உருவாகிறது.","sw.weld":"பற்றவைப்பவர்கள் ஈத்தைன் (அசிட்டிலீன்) வாயுவை எரிக்கிறார்கள்; அது மிகச் சூடானது, வல்லுநர்கள் மட்டுமே கையாள்கிறார்கள்.","sw.marg":"தாவர எண்ணெயுடன் ஹைட்ரஜனைச் சேர்த்து மார்கரின் தயாரிக்கப்படுகிறது.","sw.rn0":"ஹைட்ரஜன் வாயு","sw.rn1":"புரோமின் நீர் (ஆரஞ்சு-பழுப்பு)","sw.rn2":"ஹைட்ரஜன் புரோமைடு","sw.rn3":"அதைப் போன்ற மற்ற மூலக்கூறுகள்","sw.boardD":"பலகையில்: <b>{f}</b> {m} g, அதாவது இரட்டைப் பிணைப்பு (C=C) உள்ள {n} கார்பன் அணுக்களின் சங்கிலி. இது வினைபுரியும் பொருள்: {rn}.","sw.boardT":"பலகையில்: <b>{f}</b> {m} g, அதாவது முப்பிணைப்பு (C≡C) உள்ள {n} கார்பன் அணுக்களின் சங்கிலி. இது வினைபுரியும் பொருள்: {rn}.","sw.hands":"இரட்டை அல்லது முப்பிணைப்பு என்பது கார்பன்கள் கூடுதல் கைகளைப் பிடித்திருப்பது போன்றது. <b>சேர்க்கை வினையில்</b> கூடுதல் கை விடுபட்டுப் புதிய அணுக்களைப் பிடிக்கிறது. இரட்டைப் பிணைப்பு ஒருமுறை சேர்க்கிறது; முப்பிணைப்புக்கு இரண்டு கூடுதல் கைகள், எனவே அது இருமுறை சேர்க்கிறது.","sw.mole":"{f} ஒரு மோல் (மூலக்கூறுகளின் பெரிய, நிலையான தொகுப்பு) எடை {n} × 12 + {h} × 1 = {M} g. எனவே {m} g ÷ {M} = <b>{mol} mol</b>.","sw.moleMm":"{f} ஒரு மோல் (மூலக்கூறுகளின் பெரிய, நிலையான தொகுப்பு) எடை {n} × 12 + {h} × 1 = {M} g. எனவே {m} g ÷ {M} = <b>{mol} mol</b> (≈ {mm} மில்லிமோல்).","sw.poly1":"அவை ஏறக்குறைய {N} மூலக்கூறுகள். அவற்றின் பிணைப்புகள் திறந்து அவை <b>ஒன்றோடொன்று</b> இணைந்து ஒரே நீண்ட சங்கிலி (<b>பலபடி</b>) ஆகின்றன. வேறு எதுவும் சேர்வதில்லை, எனவே நெகிழியின் எடையும் {m} g.","sw.add1":"ஒவ்வொரு மூலக்கூறும் 1 {x} சேர்க்கிறது: {rm} mol, அதன் எடை <b>{rg} g</b>. விளைபொருள் {pr}.","sw.add2":"ஒவ்வொரு மூலக்கூறும் 2 {x} சேர்க்கிறது: 2 × {mol} = {rm} mol, அதன் எடை <b>{rg} g</b>. விளைபொருள் {pr}.","sw.h2":"0 °C இல் வாயுவாக அந்த ஹைட்ரஜன் நிரப்பும் கனஅளவு {rm} × 22.4 = <b>{v} L</b>. நிக்கல் வினையூக்கி (வினையை வேகப்படுத்தும் உதவி) தேவை.","sw.br2":"ஆரஞ்சு நிறம் மங்கி நிறமற்றதாகிறது: இரட்டைப் பிணைப்புக்கான பள்ளிச் சோதனை இதுவே. புரோமின் நச்சுத்தன்மை உடையது: ஆசிரியர் செய்துகாட்ட மட்டுமே.","sw.hbr":"ஹைட்ரஜன் புரோமைடு மூச்சுத் திணறவைக்கும், அரிக்கும் வாயு: இது ஆய்வகத்தில் வேதியியலாளர்களுக்கு மட்டுமே.","sw.tryPoly":"முயன்று பாருங்கள்: \"எது சேர்கிறது\" என்பதை H₂ ஆக மாற்றி, ஒவ்வொரு மூலக்கூறுடனும் ஒரு ஹைட்ரஜன் மூலக்கூறு சேர்வதைப் பாருங்கள்.","sw.tryTri":"முயன்று பாருங்கள்: பிணைப்பை C=C ஆக மாற்றி, சேரும் அளவு பாதியாவதைப் பாருங்கள்.","sw.tryDbl":"முயன்று பாருங்கள்: பிணைப்பை C≡C ஆக மாற்றி, சேரும் அளவு இருமடங்காவதைப் பாருங்கள்.",
  "name":"ஆல்கீன்களும் ஆல்கைன்களும் (சேர்க்கை வினைகள்)",
  "fsub":"C=C அல்லது C≡C பிணைப்பு திறந்து அணுக்களைச் சேர்க்கிறது: ஆல்கீன் CₙH₂ₙ ஒரு மூலக்கூறுக்கு 1 X–Y, ஆல்கைன் CₙH₂ₙ₋₂ 2 சேர்க்கின்றன",
  "idea":"ஆல்கீன்களில் (CₙH₂ₙ) C=C இரட்டைப் பிணைப்பும், ஆல்கைன்களில் (CₙH₂ₙ₋₂) C≡C முப்பிணைப்பும் உள்ளன. ஒவ்வொரு கூடுதல் பிணைப்பும் π பிணைப்பு: σ ஐ விட வலிமை குறைந்தது, அதன் எலக்ட்ரான்கள் கார்பன்களுக்கு மேலும் கீழும் உள்ளன, எனவே எலக்ட்ரான் கவர் பொருள்கள் அதைத் தாக்குகின்றன. சேர்க்கை வினையில் π பிணைப்பு உடைந்து ஒவ்வொரு கார்பனுடனும் ஒரு புதிய அணு இணைகிறது: H₂ (Ni வினையூக்கியுடன்) ஆல்கேனைத் தருகிறது, Br₂ டைபுரோமைடைத் தந்து புரோமின் நீரை நிறமற்றதாக்குகிறது, H–Br மார்க்கோனிகாஃப் விதியைப் பின்பற்றுகிறது. ஆல்கைனில் இரண்டு π பிணைப்புகள், எனவே இரண்டு முறை சேர்க்கிறது. ஆல்கீன்கள் ஒன்றோடொன்று இணைந்து பாலித்தீன் போன்ற கூட்டு பலபடிகளையும் உருவாக்குகின்றன.",
  "p.n":"கார்பன் அணுக்கள் n","p.b":"பன்மைப் பிணைப்பு","p.r":"எது சேர்கிறது","p.m":"ஹைட்ரோகார்பன் நிறை",
  "ex.fruit":"🍌 எத்தீனால் பழம் பழுத்தல்","ex.poly":"🛍️ பாலித்தீன் தயாரிப்பு","ex.weld":"🔥 பற்றவைப்பு வாயு எத்தைன்","ex.marg":"🧈 ஹைட்ரஜனேற்றத்தால் மார்கரின்",
  "v.hc":"ஹைட்ரோகார்பன்","v.mol":"அளவு","v.used":"சேர்ந்தது","v.vol":"திட்ட வெப்ப அழுத்தத்தில் H₂","v.prod":"விளைபொருள்","v.N":"ஒருபடி மூலக்கூறுகள்",
  "u.mol":"{n} மோல்","w.alkene":"ஆல்கீன்: ஒரு C=C","w.alkyne":"ஆல்கைன்: ஒரு C≡C",
  "t1":"{m} g {f} (M = {M} கிராம்/மோல்) = {mol} மோல். ஒவ்வொரு மூலக்கூறும் {k} π பிணைப்பைத் திறந்து {e} {x} சேர்க்கிறது: {rm} மோல் {x} ({rg} g) {p} ஐத் தருகிறது.",
  "t1p":"{m} g {f} = {mol} மோல், சுமார் {N} மூலக்கூறுகள். கூட்டு பலபடியாக்கலில் அவற்றின் π பிணைப்புகள் திறந்து ஒன்றோடொன்று இணைகின்றன: வேறு எதுவும் சேர்வதில்லை, எனவே பலபடியின் நிறையும் {m} g.",
  "t2h":"ஹைட்ரஜனேற்றத்திற்கு Ni, Pd அல்லது Pt வினையூக்கி தேவை. திட்ட வெப்ப அழுத்தத்தில் (0 °C, 101 kPa, 22.4 லிட்டர்/மோல்) இதற்கு {v} L H₂ தேவை.",
  "t2b":"புரோமின் நீர் ஆரஞ்சு-பழுப்பு நிறமுடையது. பன்மைப் பிணைப்பு Br₂ ஐச் சேர்க்க நிறம் மறைகிறது: இதுவே நிறைவுறாத் தன்மைக்கான பள்ளிச் சோதனை. இங்கு {rg} g Br₂ நிறமிழக்கிறது.",
  "t2x":"H–Br மார்க்கோனிகாஃப் விதிப்படி சேர்கிறது: ஏற்கனவே அதிக H உள்ள கார்பனுக்கு H, மற்றதற்கு Br, ஏனெனில் அந்த வழி அதிக நிலையான கார்பன் நேர் அயனி வழியாகச் செல்கிறது.",
  "t2p":"ஒவ்வொரு மீள்அலகிலும் ஒருபடியின் அதே அணுக்கள் உள்ளன, எனவே பலபடியை ({f})ₓ என எழுதுகிறோம். ஒரு சங்கிலியில் ஆயிரக்கணக்கான அலகுகள் உள்ளன.",
  "t3":"கேளுங்கள்: ஆல்கீன்களும் ஆல்கைன்களும் அணுக்களைச் சேர்க்கின்றன, ஆல்கேன்கள் ஏன் சேர்ப்பதில்லை? (π பிணைப்பு வலிமை குறைந்தது, அதன் எலக்ட்ரான்கள் C–C அச்சுக்கு மேலும் கீழும் திறந்து இருப்பதால் H⁺ அல்லது Br⁺ தாக்குகின்றன. ஆல்கேன்களில் வலிய σ பிணைப்புகள் மட்டுமே, எனவே அவை பதிலீடு செய்கின்றன.)",
  "t4.fruit":"பழுத்த பழங்கள் எத்தீனை வெளியிடுகின்றன; இது ஒரு தாவர ஹார்மோன், அருகிலுள்ள பழங்களை விரைவாகப் பழுக்க வைக்கிறது. பழுக்க வைக்கும் அறைகளில் தீங்கான கால்சியம் கார்பைடுக்குப் பதிலாகக் கட்டுப்படுத்தப்பட்ட எத்தீன் பயன்படுகிறது.",
  "t4.poly":"பாலித்தீன் பைகளும் புட்டிகளும் எத்தீன் மூலக்கூறுகளை இணைத்துச் செய்யப்படுகின்றன: உயர் அழுத்தம் மென்மையான குறை அடர்த்திப் பாலித்தீனையும், சிறப்பு வினையூக்கிகள் கடினமான உயர் அடர்த்திப் பாலித்தீனையும் தருகின்றன.",
  "t4.weld":"எத்தைன் (அசிட்டிலீன்) ஆக்சிஜனில் சுமார் 3000 °C இல் எரிகிறது, எஃகைப் பற்றவைக்கவும் வெட்டவும் போதுமானது. அதன் முப்பிணைப்பு இரண்டு H₂ ஐச் சேர்த்து ஈத்தேன் ஆகலாம்.",
  "t4.marg":"தாவர எண்ணெய்களின் நீண்ட சங்கிலிகளில் C=C பிணைப்புகள் உள்ளன. Ni வினையூக்கியுடன் ஹைட்ரஜனேற்றம் அவற்றை மார்கரின் போல் திடமாக்குகிறது; பகுதி ஹைட்ரஜனேற்றம் டிரான்ஸ் கொழுப்புகளையும் உருவாக்கலாம், எனவே பல நாடுகள் அதைக் கட்டுப்படுத்துகின்றன.",
  "c.pi":"π பிணைப்பு திறக்கிறது","c.done":"சேர்க்கை முடிந்தது","c.chain":"சங்கிலி வளர்கிறது","c.mark":"H → அதிக H உள்ள C","c.h2":"செலவான ஹைட்ரஜன்","c.br":"புரோமின் நீர்","c.hbr":"செலவான H–Br",
  "q1h":"பலகையில்: {m} g {f} முழுமையாக ஹைட்ரஜனேற்றம் அடைகிறது. திட்ட வெப்ப அழுத்தத்தில் எவ்வளவு H₂ (22.4 லிட்டர்/மோல்) தேவை?",
  "q1b":"பலகையில்: {m} g {f} புரோமின் நீருடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு Br₂ (M = 160 கிராம்/மோல்) நிறமிழக்கிறது?",
  "q1x":"பலகையில்: {m} g {f} H–Br (M = 81 கிராம்/மோல்) உடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு H–Br சேர்கிறது?",
  "q1p":"பலகையில்: {m} g {f} கூட்டு பலபடியை உருவாக்குகிறது. எத்தனை ஒருபடி மூலக்கூறுகள் இணைகின்றன?",
  "s.n":"n = {m} ÷ {M} = {mol} மோல்","s.h":"H₂: {e} × {mol} = {rm} மோல் → {rm} × 22.4 = {v} L","s.g":"{x}: {e} × {mol} = {rm} மோல் → {rm} × {Mr} = {g} g","s.N":"{mol} × 6.022 × 10²³ = {N} மூலக்கூறுகள்",
  "a.L":"{v} L H₂","a.N":"சுமார் {N} மூலக்கூறுகள்",
  "q2":"{m} g புரோப்பீன் (C₃H₆, M = 42 கிராம்/மோல்) எவ்வளவு Br₂ ஐ நிறமிழக்கச் செய்யும்?",
  "q3":"{m} g எத்தைனை (C₂H₂, M = 26 கிராம்/மோல்) முழுமையாக ஈத்தேனாக்க திட்ட வெப்ப அழுத்தத்தில் எவ்வளவு H₂ தேவை?",
  "q4":"அறியப்படாத ஹைட்ரோகார்பனின் {n} மோல் {g} g Br₂ ஐ நிறமிழக்கச் செய்கிறது. அதில் C=C உள்ளதா, C≡C உள்ளதா?",
  "s4a":"Br₂: {g} ÷ 160 = {b} மோல் → {b} ÷ {n} = மோலுக்கு {k} மோல் Br₂","s4b":"மூலக்கூறுக்கு 1 Br₂ → ஒரு π பிணைப்பு","s4c":"மூலக்கூறுக்கு 2 Br₂ → இரண்டு π பிணைப்புகள்",
  "t5":"பெராக்சைடு (கராஷ்) விளைவு: கரிமப் பெராக்சைடு இருக்கும்போது H–Br எதிர் திசையில் சேர்கிறது (மார்கோனிகாஃப் எதிர்): Br அதிக H உள்ள கார்பனுக்குச் செல்கிறது, தனி உறுப்பு வழியில். புரோப்பீன் 2-புரோமோபுரோப்பேனுக்குப் பதில் 1-புரோமோபுரோப்பேன் தருகிறது. இதை H⁠Br மட்டுமே செய்கிறது, H⁠Cl அல்லது HI அல்ல.",
  "t6":"ஓசோனாற்பகுப்பு: O₃ பின் Zn + H₂O, C=C ஐ இரண்டு C=O தொகுதிகளாகப் பிளக்கின்றன; உருவாகும் ஆல்டிஹைடுகள் அல்லது கீட்டோன்கள் இரட்டைப் பிணைப்பு எங்கே இருந்தது எனக் காட்டுகின்றன. ஆல்கீன்கள் ஆல்கஹால்களைச் சூடான அடர் H₂SO₄ உடன் நீர்நீக்கம் செய்து, ஹாலோஆல்கேன்களிலிருந்து ஆல்கஹால் K⁠OH கொண்டு HX நீக்கி, அல்லது ஆல்கைன்களைப் பகுதி ஹைட்ரஜனேற்றம் செய்து தயாரிக்கப்படுகின்றன. ஒவ்வொரு கார்பனிலும் இரு வேறு தொகுதிகள் உள்ள C=C க்குச் சிஸ், டிரான்ஸ் வடிவங்கள் உண்டு.",
  "t7":"ஆல்கைன்கள்: C≡C கார்பனில் உள்ள H வலிமை குறைந்த அமிலம் (sp கார்பனுக்கு 50% s பண்பு); எனவே ஈத்தைன் சோடியம் அல்லது Na⁠NH₂ உடன் சோடியம் அசிட்டிலைடு தருகிறது, ஆனால் Na⁠OH உடன் அல்ல; ஆல்கீன்கள், ஆல்கேன்கள் வினைபுரிவதில்லை. ஈத்தைன் கால்சியம் கார்பைடு, நீரிலிருந்து தயாரிக்கப்படுகிறது (ஆசிரியர் செய்முறை, எரியும் வாயு); ஆக்சி-அசிட்டிலீன் பற்றவைப்பில் எரிக்கப்படுகிறது.",
  "q5":"{a} உடன் H–Br {c} சேரும்போது எந்த விளைபொருள் உருவாகும்?",
  "cd.p":"கரிமப் பெராக்சைடுடன்",
  "cd.n":"பெராக்சைடு இல்லாமல்",
  "s5p":"பெராக்சைடு விளைவு: தனி உறுப்பு வழி, Br அதிக H உள்ள கார்பனுக்கு (மார்கோனிகாஃப் எதிர்)",
  "s5n":"மார்கோனிகாஃப் விதி: H அதிக H உள்ள கார்பனுக்கு, Br மற்றதற்கு",
  "q6":"{a} இன் ஓசோனாற்பகுப்பு (O₃, பின் Zn + H₂O): எந்த விளைபொருள்கள் உருவாகும்?",
  "s6a":"C=C ஐ இரண்டாக வெட்டுக",
  "s6b":"இரட்டைப் பிணைப்பில் இருந்த ஒவ்வொரு கார்பனிலும் =O வையுங்கள்",
  "q7":"{a} சோடியம் (அல்லது Na⁠NH₂) உடன் வினைபுரிந்து சோடியம் உப்பும் ஹைட்ரஜனும் தருமா?",
  "s7a":"C≡C கார்பனில் உள்ள H மட்டுமே போதுமான அமிலத்தன்மை கொண்டது",
  "s7y":"இதில் முனை ≡C–H உள்ளது: ஆம்",
  "s7n":"இதில் ≡C–H இல்லை: இல்லை",
  "a7y":"ஆம்: முனை ஆல்கைன், வலிமை குறைந்த அமிலம்",
  "a7n":"இல்லை: போதுமான அமிலத்தன்மை இல்லை",
  "q8":"{m} g கால்சியம் கார்பைடு ({c}) அதிக நீருடன் வினைபுரிகிறது. திட்ட வெப்ப அழுத்தத்தில் எவ்வளவு நிறையும் கனஅளவும் ஈத்தைன் உருவாகும்?"
 },
 kn:{
  "sw.fruit":"ಮಾಗಿದ ಹಣ್ಣು ಈಥೀನ್ ಅನಿಲವನ್ನು ಬಿಡುತ್ತದೆ, ಅದು ಹತ್ತಿರದ ಹಣ್ಣುಗಳನ್ನು ಮಾಗಿಸುತ್ತದೆ.","sw.poly":"ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲಗಳು ಪಾಲಿಥೀನ್‌ನಿಂದ ಮಾಡಿದವು; ಅದು ಈಥೀನ್ ಅಣುಗಳನ್ನು ಉದ್ದ ಸರಪಳಿಗಳಾಗಿ ಜೋಡಿಸಿ ತಯಾರಾಗುತ್ತದೆ.","sw.weld":"ವೆಲ್ಡರ್‌ಗಳು ಈಥೈನ್ (ಅಸಿಟಿಲೀನ್) ಅನಿಲವನ್ನು ಉರಿಸುತ್ತಾರೆ; ಅದು ತುಂಬಾ ಬಿಸಿ, ಪರಿಣತರು ಮಾತ್ರ ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.marg":"ಸಸ್ಯ ಎಣ್ಣೆಗೆ ಹೈಡ್ರೋಜನ್ ಸೇರಿಸಿ ಮಾರ್ಗರಿನ್ ತಯಾರಿಸಲಾಗುತ್ತದೆ.","sw.rn0":"ಹೈಡ್ರೋಜನ್ ಅನಿಲ","sw.rn1":"ಬ್ರೋಮಿನ್ ನೀರು (ಕಿತ್ತಳೆ-ಕಂದು)","sw.rn2":"ಹೈಡ್ರೋಜನ್ ಬ್ರೋಮೈಡ್","sw.rn3":"ಅದರಂತೆಯೇ ಇರುವ ಇತರ ಅಣುಗಳು","sw.boardD":"ಫಲಕದಲ್ಲಿ: <b>{f}</b> {m} g, ಅಂದರೆ ದ್ವಿಬಂಧ (C=C) ಇರುವ {n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿ. ಇದು ಪ್ರತಿಕ್ರಿಯಿಸುವ ವಸ್ತು: {rn}.","sw.boardT":"ಫಲಕದಲ್ಲಿ: <b>{f}</b> {m} g, ಅಂದರೆ ತ್ರಿಬಂಧ (C≡C) ಇರುವ {n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿ. ಇದು ಪ್ರತಿಕ್ರಿಯಿಸುವ ವಸ್ತು: {rn}.","sw.hands":"ದ್ವಿಬಂಧ ಅಥವಾ ತ್ರಿಬಂಧ ಎಂದರೆ ಕಾರ್ಬನ್‌ಗಳು ಹೆಚ್ಚುವರಿ ಕೈಗಳನ್ನು ಹಿಡಿದಿರುವಂತೆ. <b>ಸಂಕಲನ ಕ್ರಿಯೆ</b>ಯಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಕೈ ಬಿಟ್ಟು ಹೊಸ ಪರಮಾಣುಗಳನ್ನು ಹಿಡಿಯುತ್ತದೆ. ದ್ವಿಬಂಧ ಒಮ್ಮೆ ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ; ತ್ರಿಬಂಧಕ್ಕೆ ಎರಡು ಹೆಚ್ಚುವರಿ ಕೈಗಳಿವೆ, ಆದ್ದರಿಂದ ಅದು ಎರಡು ಬಾರಿ ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ.","sw.mole":"{f} ಒಂದು ಮೋಲ್ (ಅಣುಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ) ತೂಕ {n} × 12 + {h} × 1 = {M} g. ಆದ್ದರಿಂದ {m} g ÷ {M} = <b>{mol} mol</b>.","sw.moleMm":"{f} ಒಂದು ಮೋಲ್ (ಅಣುಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಪೊಟ್ಟಣ) ತೂಕ {n} × 12 + {h} × 1 = {M} g. ಆದ್ದರಿಂದ {m} g ÷ {M} = <b>{mol} mol</b> (≈ {mm} ಮಿಲಿಮೋಲ್).","sw.poly1":"ಅವು ಸುಮಾರು {N} ಅಣುಗಳು. ಅವುಗಳ ಬಂಧಗಳು ತೆರೆದು ಅವು <b>ಒಂದಕ್ಕೊಂದು</b> ಸೇರಿ ಒಂದೇ ಉದ್ದ ಸರಪಳಿ (<b>ಪಾಲಿಮರ್</b>) ಆಗುತ್ತವೆ. ಬೇರೇನೂ ಸೇರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ಲಾಸ್ಟಿಕ್‌ನ ತೂಕವೂ {m} g.","sw.add1":"ಪ್ರತಿ ಅಣು 1 {x} ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ: {rm} mol, ಅದರ ತೂಕ <b>{rg} g</b>. ಉತ್ಪನ್ನ {pr}.","sw.add2":"ಪ್ರತಿ ಅಣು 2 {x} ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ: 2 × {mol} = {rm} mol, ಅದರ ತೂಕ <b>{rg} g</b>. ಉತ್ಪನ್ನ {pr}.","sw.h2":"0 °C ನಲ್ಲಿ ಅನಿಲವಾಗಿ ಆ ಹೈಡ್ರೋಜನ್ ತುಂಬುವ ಗಾತ್ರ {rm} × 22.4 = <b>{v} L</b>. ನಿಕ್ಕಲ್ ವೇಗವರ್ಧಕ (ಕ್ರಿಯೆಯನ್ನು ವೇಗಗೊಳಿಸುವ ಸಹಾಯಕ) ಬೇಕು.","sw.br2":"ಕಿತ್ತಳೆ ಬಣ್ಣ ಮಾಸಿ ಬಣ್ಣರಹಿತವಾಗುತ್ತದೆ: ದ್ವಿಬಂಧಕ್ಕೆ ಶಾಲೆಯ ಪರೀಕ್ಷೆ ಇದೇ. ಬ್ರೋಮಿನ್ ವಿಷಕಾರಿ: ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನಕ್ಕೆ ಮಾತ್ರ.","sw.hbr":"ಹೈಡ್ರೋಜನ್ ಬ್ರೋಮೈಡ್ ಉಸಿರುಗಟ್ಟಿಸುವ, ನಾಶಕಾರಿ ಅನಿಲ: ಇದು ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರಿಗೆ ಮಾತ್ರ.","sw.tryPoly":"ಪ್ರಯತ್ನಿಸಿ: \"ಏನು ಸೇರುತ್ತದೆ\" ಅನ್ನು H₂ ಗೆ ಬದಲಿಸಿ, ಪ್ರತಿ ಅಣುವಿಗೆ ಒಂದು ಹೈಡ್ರೋಜನ್ ಅಣು ಸೇರುವುದನ್ನು ನೋಡಿ.","sw.tryTri":"ಪ್ರಯತ್ನಿಸಿ: ಬಂಧವನ್ನು C=C ಗೆ ಬದಲಿಸಿ, ಸೇರುವ ಪ್ರಮಾಣ ಅರ್ಧವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryDbl":"ಪ್ರಯತ್ನಿಸಿ: ಬಂಧವನ್ನು C≡C ಗೆ ಬದಲಿಸಿ, ಸೇರುವ ಪ್ರಮಾಣ ದ್ವಿಗುಣವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಆಲ್ಕೀನ್‌ಗಳು ಮತ್ತು ಆಲ್ಕೈನ್‌ಗಳು (ಸಂಕಲನ ಕ್ರಿಯೆಗಳು)",
  "fsub":"C=C ಅಥವಾ C≡C ಬಂಧ ತೆರೆದು ಪರಮಾಣುಗಳನ್ನು ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ: ಆಲ್ಕೀನ್ CₙH₂ₙ ಪ್ರತಿ ಅಣುವಿಗೆ 1 X–Y, ಆಲ್ಕೈನ್ CₙH₂ₙ₋₂ 2 ಸೇರಿಸಿಕೊಳ್ಳುತ್ತವೆ",
  "idea":"ಆಲ್ಕೀನ್‌ಗಳಲ್ಲಿ (CₙH₂ₙ) C=C ದ್ವಿಬಂಧ, ಆಲ್ಕೈನ್‌ಗಳಲ್ಲಿ (CₙH₂ₙ₋₂) C≡C ತ್ರಿಬಂಧ ಇರುತ್ತದೆ. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಬಂಧ π ಬಂಧ: σ ಗಿಂತ ದುರ್ಬಲ, ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕಾರ್ಬನ್‌ಗಳ ಮೇಲೆ ಕೆಳಗೆ ಇರುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರೋಫೈಲ್‌ಗಳು ದಾಳಿ ಮಾಡುತ್ತವೆ. ಸಂಕಲನ ಕ್ರಿಯೆಯಲ್ಲಿ π ಬಂಧ ಮುರಿದು ಪ್ರತಿ ಕಾರ್ಬನ್‌ಗೆ ಒಂದು ಹೊಸ ಪರಮಾಣು ಸೇರುತ್ತದೆ: H₂ (Ni ವೇಗವರ್ಧಕದೊಂದಿಗೆ) ಆಲ್ಕೇನ್ ಕೊಡುತ್ತದೆ, Br₂ ಡೈಬ್ರೋಮೈಡ್ ಕೊಟ್ಟು ಬ್ರೋಮಿನ್ ನೀರನ್ನು ಬಣ್ಣರಹಿತಗೊಳಿಸುತ್ತದೆ, H–Br ಮಾರ್ಕೊವ್ನಿಕಾಫ್ ನಿಯಮ ಪಾಲಿಸುತ್ತದೆ. ಆಲ್ಕೈನ್‌ನಲ್ಲಿ ಎರಡು π ಬಂಧಗಳು, ಆದ್ದರಿಂದ ಎರಡು ಬಾರಿ ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ. ಆಲ್ಕೀನ್‌ಗಳು ಪರಸ್ಪರ ಸೇರಿ ಪಾಲಿಥೀನ್‌ನಂತಹ ಸಂಕಲನ ಪಾಲಿಮರ್‌ಗಳನ್ನೂ ಮಾಡುತ್ತವೆ.",
  "p.n":"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು n","p.b":"ಬಹುಬಂಧ","p.r":"ಏನು ಸೇರುತ್ತದೆ","p.m":"ಹೈಡ್ರೋಕಾರ್ಬನ್ ರಾಶಿ",
  "ex.fruit":"🍌 ಎಥಿಲೀನ್‌ನಿಂದ ಹಣ್ಣು ಮಾಗಿಸುವುದು","ex.poly":"🛍️ ಪಾಲಿಥೀನ್ ತಯಾರಿಕೆ","ex.weld":"🔥 ವೆಲ್ಡಿಂಗ್ ಅನಿಲ ಎಥೈನ್","ex.marg":"🧈 ಹೈಡ್ರೋಜನೀಕರಣದಿಂದ ಮಾರ್ಗರಿನ್",
  "v.hc":"ಹೈಡ್ರೋಕಾರ್ಬನ್","v.mol":"ಪ್ರಮಾಣ","v.used":"ಸೇರಿದ್ದು","v.vol":"ಪ್ರಮಾಣಿತ ತಾಪ-ಒತ್ತಡದಲ್ಲಿ H₂","v.prod":"ಉತ್ಪನ್ನ","v.N":"ಮೊನೊಮರ್ ಅಣುಗಳು",
  "u.mol":"{n} ಮೋಲ್","w.alkene":"ಆಲ್ಕೀನ್: ಒಂದು C=C","w.alkyne":"ಆಲ್ಕೈನ್: ಒಂದು C≡C",
  "t1":"{m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) = {mol} ಮೋಲ್. ಪ್ರತಿ ಅಣು {k} π ಬಂಧ ತೆರೆದು {e} {x} ಸೇರಿಸಿಕೊಳ್ಳುತ್ತದೆ: {rm} ಮೋಲ್ {x} ({rg} g) ದಿಂದ {p} ಆಗುತ್ತದೆ.",
  "t1p":"{m} g {f} = {mol} ಮೋಲ್, ಸುಮಾರು {N} ಅಣುಗಳು. ಸಂಕಲನ ಪಾಲಿಮರೀಕರಣದಲ್ಲಿ ಅವುಗಳ π ಬಂಧಗಳು ತೆರೆದು ಪರಸ್ಪರ ಸೇರುತ್ತವೆ: ಬೇರೇನೂ ಸೇರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪಾಲಿಮರ್ ರಾಶಿಯೂ {m} g.",
  "t2h":"ಹೈಡ್ರೋಜನೀಕರಣಕ್ಕೆ Ni, Pd ಅಥವಾ Pt ವೇಗವರ್ಧಕ ಬೇಕು. ಪ್ರಮಾಣಿತ ತಾಪ-ಒತ್ತಡದಲ್ಲಿ (0 °C, 101 kPa, 22.4 ಲೀಟರ್/ಮೋಲ್) ಇದಕ್ಕೆ {v} L H₂ ಬೇಕು.",
  "t2b":"ಬ್ರೋಮಿನ್ ನೀರು ಕಿತ್ತಳೆ-ಕಂದು ಬಣ್ಣದ್ದು. ಬಹುಬಂಧ Br₂ ಸೇರಿಸಿಕೊಂಡಾಗ ಬಣ್ಣ ಮಾಯವಾಗುತ್ತದೆ: ಇದೇ ಅಪರ್ಯಾಪ್ತತೆಯ ಶಾಲಾ ಪರೀಕ್ಷೆ. ಇಲ್ಲಿ {rg} g Br₂ ಬಣ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.",
  "t2x":"H–Br ಮಾರ್ಕೊವ್ನಿಕಾಫ್ ನಿಯಮದಂತೆ ಸೇರುತ್ತದೆ: ಈಗಾಗಲೇ ಹೆಚ್ಚು H ಇರುವ ಕಾರ್ಬನ್‌ಗೆ H, ಇನ್ನೊಂದಕ್ಕೆ Br, ಏಕೆಂದರೆ ಆ ದಾರಿ ಹೆಚ್ಚು ಸ್ಥಿರ ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಮೂಲಕ ಹೋಗುತ್ತದೆ.",
  "t2p":"ಪ್ರತಿ ಪುನರಾವರ್ತಿತ ಘಟಕದಲ್ಲಿ ಮೊನೊಮರ್‌ನ ಅದೇ ಪರಮಾಣುಗಳಿವೆ, ಆದ್ದರಿಂದ ಪಾಲಿಮರ್ ಅನ್ನು ({f})ₓ ಎಂದು ಬರೆಯುತ್ತೇವೆ. ಒಂದು ಸರಪಳಿಯಲ್ಲಿ ಸಾವಿರಾರು ಘಟಕಗಳಿರುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಆಲ್ಕೀನ್ ಮತ್ತು ಆಲ್ಕೈನ್‌ಗಳು ಪರಮಾಣುಗಳನ್ನು ಸೇರಿಸಿಕೊಳ್ಳುತ್ತವೆ, ಆಲ್ಕೇನ್‌ಗಳು ಏಕೆ ಇಲ್ಲ? (π ಬಂಧ ದುರ್ಬಲ, ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು C–C ಅಕ್ಷದ ಮೇಲೆ ಕೆಳಗೆ ತೆರೆದಿರುವುದರಿಂದ H⁺ ಅಥವಾ Br⁺ ದಾಳಿ ಮಾಡುತ್ತವೆ. ಆಲ್ಕೇನ್‌ಗಳಲ್ಲಿ ಬಲವಾದ σ ಬಂಧಗಳು ಮಾತ್ರ, ಆದ್ದರಿಂದ ಅವು ಪ್ರತಿಸ್ಥಾಪನೆ ಮಾಡುತ್ತವೆ.)",
  "t4.fruit":"ಮಾಗಿದ ಹಣ್ಣುಗಳು ಎಥಿಲೀನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ; ಇದು ಸಸ್ಯ ಹಾರ್ಮೋನ್, ಹತ್ತಿರದ ಹಣ್ಣುಗಳನ್ನು ಬೇಗ ಮಾಗಿಸುತ್ತದೆ. ಮಾಗಿಸುವ ಕೋಣೆಗಳಲ್ಲಿ ಹಾನಿಕಾರಕ ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೈಡ್ ಬದಲು ನಿಯಂತ್ರಿತ ಎಥಿಲೀನ್ ಬಳಸುತ್ತಾರೆ.",
  "t4.poly":"ಪಾಲಿಥೀನ್ ಚೀಲಗಳು ಮತ್ತು ಬಾಟಲಿಗಳನ್ನು ಎಥಿಲೀನ್ ಅಣುಗಳನ್ನು ಜೋಡಿಸಿ ಮಾಡುತ್ತಾರೆ: ಅಧಿಕ ಒತ್ತಡ ಮೃದು ಕಡಿಮೆ ಸಾಂದ್ರತೆಯ ಪಾಲಿಥೀನ್, ವಿಶೇಷ ವೇಗವರ್ಧಕಗಳು ಗಟ್ಟಿ ಅಧಿಕ ಸಾಂದ್ರತೆಯ ಪಾಲಿಥೀನ್ ಕೊಡುತ್ತವೆ.",
  "t4.weld":"ಎಥೈನ್ (ಅಸಿಟಿಲೀನ್) ಆಮ್ಲಜನಕದಲ್ಲಿ ಸುಮಾರು 3000 °C ನಲ್ಲಿ ಉರಿಯುತ್ತದೆ, ಉಕ್ಕನ್ನು ವೆಲ್ಡ್ ಮಾಡಲು ಮತ್ತು ಕತ್ತರಿಸಲು ಸಾಕು. ಅದರ ತ್ರಿಬಂಧ ಎರಡು H₂ ಸೇರಿಸಿಕೊಂಡು ಈಥೇನ್ ಆಗಬಹುದು.",
  "t4.marg":"ಸಸ್ಯ ಎಣ್ಣೆಗಳ ಉದ್ದ ಸರಪಳಿಗಳಲ್ಲಿ C=C ಬಂಧಗಳಿವೆ. Ni ವೇಗವರ್ಧಕದೊಂದಿಗೆ ಹೈಡ್ರೋಜನೀಕರಣ ಅವುಗಳನ್ನು ಮಾರ್ಗರಿನ್‌ನಂತೆ ಘನವಾಗಿಸುತ್ತದೆ; ಭಾಗಶಃ ಹೈಡ್ರೋಜನೀಕರಣ ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬುಗಳನ್ನೂ ಮಾಡಬಹುದು, ಆದ್ದರಿಂದ ಹಲವು ದೇಶಗಳು ಅದನ್ನು ಮಿತಿಗೊಳಿಸಿವೆ.",
  "c.pi":"π ಬಂಧ ತೆರೆಯುತ್ತಿದೆ","c.done":"ಸಂಕಲನ ಪೂರ್ಣ","c.chain":"ಸರಪಳಿ ಬೆಳೆಯುತ್ತಿದೆ","c.mark":"H → ಹೆಚ್ಚು H ಇರುವ C","c.h2":"ಬಳಸಿದ ಹೈಡ್ರೋಜನ್","c.br":"ಬ್ರೋಮಿನ್ ನೀರು","c.hbr":"ಬಳಸಿದ H–Br",
  "q1h":"ಫಲಕದಲ್ಲಿ: {m} g {f} ಪೂರ್ಣವಾಗಿ ಹೈಡ್ರೋಜನೀಕರಣಗೊಳ್ಳುತ್ತದೆ. ಪ್ರಮಾಣಿತ ತಾಪ-ಒತ್ತಡದಲ್ಲಿ ಎಷ್ಟು H₂ (22.4 ಲೀಟರ್/ಮೋಲ್) ಬೇಕು?",
  "q1b":"ಫಲಕದಲ್ಲಿ: {m} g {f} ಬ್ರೋಮಿನ್ ನೀರಿನೊಂದಿಗೆ ಪೂರ್ಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಎಷ್ಟು Br₂ (M = 160 ಗ್ರಾಂ/ಮೋಲ್) ಬಣ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "q1x":"ಫಲಕದಲ್ಲಿ: {m} g {f} H–Br (M = 81 ಗ್ರಾಂ/ಮೋಲ್) ಜೊತೆ ಪೂರ್ಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಎಷ್ಟು H–Br ಸೇರುತ್ತದೆ?",
  "q1p":"ಫಲಕದಲ್ಲಿ: {m} g {f} ಸಂಕಲನ ಪಾಲಿಮರ್ ಮಾಡುತ್ತದೆ. ಎಷ್ಟು ಮೊನೊಮರ್ ಅಣುಗಳು ಸೇರುತ್ತವೆ?",
  "s.n":"n = {m} ÷ {M} = {mol} ಮೋಲ್","s.h":"H₂: {e} × {mol} = {rm} ಮೋಲ್ → {rm} × 22.4 = {v} L","s.g":"{x}: {e} × {mol} = {rm} ಮೋಲ್ → {rm} × {Mr} = {g} g","s.N":"{mol} × 6.022 × 10²³ = {N} ಅಣುಗಳು",
  "a.L":"{v} L H₂","a.N":"ಸುಮಾರು {N} ಅಣುಗಳು",
  "q2":"{m} g ಪ್ರೊಪೀನ್ (C₃H₆, M = 42 ಗ್ರಾಂ/ಮೋಲ್) ಎಷ್ಟು Br₂ ಅನ್ನು ಬಣ್ಣರಹಿತಗೊಳಿಸುತ್ತದೆ?",
  "q3":"{m} g ಎಥೈನ್ (C₂H₂, M = 26 ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು ಪೂರ್ಣವಾಗಿ ಈಥೇನ್ ಆಗಿಸಲು ಪ್ರಮಾಣಿತ ತಾಪ-ಒತ್ತಡದಲ್ಲಿ ಎಷ್ಟು H₂ ಬೇಕು?",
  "q4":"ಅಜ್ಞಾತ ಹೈಡ್ರೋಕಾರ್ಬನ್‌ನ {n} ಮೋಲ್ {g} g Br₂ ಅನ್ನು ಬಣ್ಣರಹಿತಗೊಳಿಸುತ್ತದೆ. ಅದರಲ್ಲಿ C=C ಇದೆಯೇ, C≡C ಇದೆಯೇ?",
  "s4a":"Br₂: {g} ÷ 160 = {b} ಮೋಲ್ → {b} ÷ {n} = ಪ್ರತಿ ಮೋಲ್‌ಗೆ {k} ಮೋಲ್ Br₂","s4b":"ಪ್ರತಿ ಅಣುವಿಗೆ 1 Br₂ → ಒಂದು π ಬಂಧ","s4c":"ಪ್ರತಿ ಅಣುವಿಗೆ 2 Br₂ → ಎರಡು π ಬಂಧಗಳು",
  "t5":"ಪೆರಾಕ್ಸೈಡ್ (ಖರಾಶ್) ಪರಿಣಾಮ: ಸಾವಯವ ಪೆರಾಕ್ಸೈಡ್ ಇದ್ದಾಗ H–Br ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಸೇರುತ್ತದೆ (ಮಾರ್ಕೋನಿಕಾಫ್ ವಿರುದ್ಧ): Br ಹೆಚ್ಚು H ಇರುವ ಕಾರ್ಬನ್‌ಗೆ ಹೋಗುತ್ತದೆ, ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್ ಮಾರ್ಗದಲ್ಲಿ. ಪ್ರೊಪೀನ್ 2-ಬ್ರೋಮೋಪ್ರೊಪೇನ್ ಬದಲು 1-ಬ್ರೋಮೋಪ್ರೊಪೇನ್ ಕೊಡುತ್ತದೆ. ಇದನ್ನು H⁠Br ಮಾತ್ರ ಮಾಡುತ್ತದೆ, H⁠Cl ಅಥವಾ HI ಅಲ್ಲ.",
  "t6":"ಓಜೋನ್ ವಿಭಜನೆ: O₃ ನಂತರ Zn + H₂O, C=C ಅನ್ನು ಎರಡು C=O ಗುಂಪುಗಳಾಗಿ ಕತ್ತರಿಸುತ್ತವೆ; ಆದ ಆಲ್ಡಿಹೈಡ್ ಅಥವಾ ಕೀಟೋನ್‌ಗಳು ದ್ವಿಬಂಧ ಎಲ್ಲಿತ್ತು ಎಂದು ತೋರಿಸುತ್ತವೆ. ಆಲ್ಕೀನ್‌ಗಳನ್ನು ಆಲ್ಕೋಹಾಲ್‌ಗಳನ್ನು ಬಿಸಿ ಸಾರೀಕೃತ H₂SO₄ ಜೊತೆ ನಿರ್ಜಲೀಕರಿಸಿ, ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳಿಂದ ಆಲ್ಕೋಹಾಲಿಕ್ K⁠OH ಬಳಸಿ HX ತೆಗೆದು, ಅಥವಾ ಆಲ್ಕೈನ್‌ಗಳನ್ನು ಭಾಗಶಃ ಹೈಡ್ರೋಜನೀಕರಿಸಿ ತಯಾರಿಸುತ್ತಾರೆ. ಪ್ರತಿ ಕಾರ್ಬನ್ ಮೇಲೆ ಎರಡು ಬೇರೆ ಗುಂಪುಗಳಿರುವ C=C ಗೆ ಸಿಸ್ ಮತ್ತು ಟ್ರಾನ್ಸ್ ರೂಪಗಳಿವೆ.",
  "t7":"ಆಲ್ಕೈನ್‌ಗಳು: C≡C ಕಾರ್ಬನ್ ಮೇಲಿನ H ದುರ್ಬಲ ಆಮ್ಲೀಯ (sp ಕಾರ್ಬನ್‌ಗೆ 50% s ಲಕ್ಷಣ); ಆದ್ದರಿಂದ ಈಥೈನ್ ಸೋಡಿಯಂ ಅಥವಾ Na⁠NH₂ ಜೊತೆ ಸೋಡಿಯಂ ಅಸಿಟಿಲೈಡ್ ಕೊಡುತ್ತದೆ, ಆದರೆ Na⁠OH ಜೊತೆ ಅಲ್ಲ; ಆಲ್ಕೀನ್, ಆಲ್ಕೇನ್‌ಗಳು ವರ್ತಿಸುವುದಿಲ್ಲ. ಈಥೈನ್ ಅನ್ನು ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೈಡ್ ಮತ್ತು ನೀರಿನಿಂದ ತಯಾರಿಸುತ್ತಾರೆ (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ, ದಹ್ಯ ಅನಿಲ); ಆಕ್ಸಿ-ಅಸಿಟಿಲೀನ್ ಬೆಸುಗೆಯಲ್ಲಿ ಉರಿಸುತ್ತಾರೆ.",
  "q5":"{a} ಗೆ H–Br {c} ಸೇರಿದಾಗ ಯಾವ ಉತ್ಪನ್ನ ಆಗುತ್ತದೆ?",
  "cd.p":"ಸಾವಯವ ಪೆರಾಕ್ಸೈಡ್ ಜೊತೆ",
  "cd.n":"ಪೆರಾಕ್ಸೈಡ್ ಇಲ್ಲದೆ",
  "s5p":"ಪೆರಾಕ್ಸೈಡ್ ಪರಿಣಾಮ: ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್ ಮಾರ್ಗ, Br ಹೆಚ್ಚು H ಇರುವ ಕಾರ್ಬನ್‌ಗೆ (ಮಾರ್ಕೋನಿಕಾಫ್ ವಿರುದ್ಧ)",
  "s5n":"ಮಾರ್ಕೋನಿಕಾಫ್ ನಿಯಮ: H ಹೆಚ್ಚು H ಇರುವ ಕಾರ್ಬನ್‌ಗೆ, Br ಇನ್ನೊಂದಕ್ಕೆ",
  "q6":"{a} ನ ಓಜೋನ್ ವಿಭಜನೆ (O₃, ನಂತರ Zn + H₂O): ಯಾವ ಉತ್ಪನ್ನಗಳು ಆಗುತ್ತವೆ?",
  "s6a":"C=C ಅನ್ನು ಎರಡಾಗಿ ಕತ್ತರಿಸಿ",
  "s6b":"ದ್ವಿಬಂಧವಿದ್ದ ಪ್ರತಿ ಕಾರ್ಬನ್ ಮೇಲೆ =O ಇಡಿ",
  "q7":"{a} ಸೋಡಿಯಂ (ಅಥವಾ Na⁠NH₂) ಜೊತೆ ವರ್ತಿಸಿ ಸೋಡಿಯಂ ಲವಣ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಕೊಡುತ್ತದೆಯೇ?",
  "s7a":"C≡C ಕಾರ್ಬನ್ ಮೇಲಿನ H ಮಾತ್ರ ಸಾಕಷ್ಟು ಆಮ್ಲೀಯ",
  "s7y":"ಇದಕ್ಕೆ ಅಂತ್ಯ ≡C–H ಇದೆ: ಹೌದು",
  "s7n":"ಇದಕ್ಕೆ ≡C–H ಇಲ್ಲ: ಇಲ್ಲ",
  "a7y":"ಹೌದು: ಅಂತ್ಯ ಆಲ್ಕೈನ್, ದುರ್ಬಲ ಆಮ್ಲೀಯ",
  "a7n":"ಇಲ್ಲ: ಸಾಕಷ್ಟು ಆಮ್ಲೀಯವಲ್ಲ",
  "q8":"{m} g ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೈಡ್ ({c}) ಹೆಚ್ಚು ನೀರಿನೊಂದಿಗೆ ವರ್ತಿಸುತ್ತದೆ. ಪ್ರಮಾಣಿತ ತಾಪ ಒತ್ತಡದಲ್ಲಿ ಎಷ್ಟು ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ಗಾತ್ರದ ಈಥೈನ್ ಆಗುತ್ತದೆ?"
 }
},
kw:{
  en:{gram:["gram"],law:["alkene","alkyne","addition reaction","double bond","triple bond","unsaturated hydrocarbon","hydrogenation","markovnikov","bromine water","peroxide effect","kharasch","anti-markovnikov","ozonolysis","acidic character of alkynes","calcium carbide"],
    ex:{fruit:["ripening","ripen","fruit","banana","mango"],poly:["polythene","polyethylene","addition polymer","carry bag","plastic bag"],weld:["welding","weld","acetylene","ethyne","gas cutting"],marg:["margarine","vegetable oil","vanaspati","hydrogenated oil"]},
    param:{n:["carbons","chain"],m:["mass"]},ak:["alkene","alkyne","addition reaction","hydrogenation","bromine water","markovnikov","unsaturat"],
    rpoly:["polymer","polythene","polyethylene"],rhbr:["h-br","h–br","hbr","hydrogen bromide","markovnikov"],rbr:["bromine","br2"],rh2:["hydrogenat","h2 ","hydrogen","margarine","nickel catalyst"],
    yne:["alkyne","ethyne","acetylene","propyne","triple bond","butyne"],ene:["alkene","ethene","ethylene","propene","propylene","butene","double bond","oil"],
    c2:["ethene","ethylene","ethyne","acetylene"],c3:["propene","propylene","propyne"],c4:["butene","butyne"],c5:["pentene","pentyne"],c6:["hexene","hexyne"],carb:["carbon"]},
  es:{gram:["gramo"],law:["alqueno","alquino","reacción de adición","doble enlace","triple enlace","hidrocarburo insaturado","hidrogenación","markovnikov","agua de bromo","efecto peróxido","antimarkovnikov","ozonólisis","carburo de calcio"],
    ex:{fruit:["maduración","madurar","fruta","plátano","mango"],poly:["polietileno","polímero de adición","bolsa de plástico"],weld:["soldadura","soldar","acetileno","etino","oxicorte"],marg:["margarina","aceite vegetal","aceite hidrogenado"]},
    param:{n:["carbonos"],m:["masa"]},ak:["alqueno","alquino","reacción de adición","hidrogenación","agua de bromo","markovnikov","insaturad"],
    rpoly:["polímero","polietileno"],rhbr:["bromuro de hidrógeno","markovnikov"],rbr:["bromo"],rh2:["hidrogen","margarina"],
    yne:["alquino","etino","acetileno","propino","triple enlace"],ene:["alqueno","eteno","etileno","propeno","doble enlace","aceite"],
    c2:["eteno","etileno","etino","acetileno"],c3:["propeno","propino"],c4:["buteno","butino"],c5:["penteno"],c6:["hexeno"],carb:["carbono"]},
  hi:{gram:["ग्राम"],law:["ऐल्कीन","ऐल्काइन","एल्कीन","एल्काइन","योगात्मक अभिक्रिया","द्विआबंध","त्रिआबंध","हाइड्रोजनीकरण","मार्कोनीकॉफ़","ब्रोमीन जल","परॉक्साइड प्रभाव","ओज़ोनी-अपघटन","कैल्सियम कार्बाइड"],
    ex:{fruit:["फल पकाना","फल पकाने","केला","आम"],poly:["पॉलिथीन","योगात्मक बहुलक","थैली"],weld:["वेल्डिंग","ऐसीटिलीन","एथाइन"],marg:["मार्जरीन","वनस्पति तेल","वनस्पति घी"]},
    param:{n:["कार्बन"],m:["द्रव्यमान"]},ak:["ऐल्कीन","ऐल्काइन","एल्कीन","एल्काइन","योगात्मक","हाइड्रोजनीकरण","ब्रोमीन जल","मार्कोनीकॉफ़"],
    rpoly:["बहुलक","पॉलिथीन"],rhbr:["हाइड्रोजन ब्रोमाइड","मार्कोनीकॉफ़"],rbr:["ब्रोमीन"],rh2:["हाइड्रोजन","मार्जरीन"],
    yne:["ऐल्काइन","एल्काइन","एथाइन","ऐसीटिलीन","त्रिआबंध"],ene:["ऐल्कीन","एल्कीन","एथीन","एथिलीन","प्रोपीन","द्विआबंध","तेल"],
    c2:["एथीन","एथिलीन","एथाइन","ऐसीटिलीन"],c3:["प्रोपीन","प्रोपाइन"],c4:["ब्यूटीन"],c5:["पेंटीन"],c6:["हेक्सीन"],carb:["कार्बन"]},
  te:{gram:["గ్రా"],law:["ఆల్కీన్","ఆల్కైన్","సంకలన చర్య","ద్విబంధం","త్రిబంధం","హైడ్రోజనీకరణ","మార్కోనికాఫ్","బ్రోమిన్ నీరు","పెరాక్సైడ్ ప్రభావం","ఓజోనీ విశ్లేషణ","కాల్షియం కార్బైడ్"],
    ex:{fruit:["పండ్లు మాగ","పండు","అరటి","మామిడి"],poly:["పాలిథీన్","సంకలన పాలిమర్","సంచి"],weld:["వెల్డింగ్","ఎసిటిలీన్","ఈథైన్"],marg:["మార్గరిన్","నూనె","వనస్పతి"]},
    param:{n:["కార్బన్"],m:["ద్రవ్యరాశి"]},ak:["ఆల్కీన్","ఆల్కైన్","సంకలన చర్య","హైడ్రోజనీకరణ","బ్రోమిన్ నీరు","మార్కోనికాఫ్"],
    rpoly:["పాలిమర్","పాలిథీన్"],rhbr:["హైడ్రోజన్ బ్రోమైడ్","మార్కోనికాఫ్"],rbr:["బ్రోమిన్"],rh2:["హైడ్రోజన్","మార్గరిన్"],
    yne:["ఆల్కైన్","ఈథైన్","ఎసిటిలీన్","త్రిబంధం"],ene:["ఆల్కీన్","ఈథీన్","ఇథిలీన్","ప్రొపీన్","ద్విబంధం","నూనె"],
    c2:["ఈథీన్","ఇథిలీన్","ఈథైన్","ఎసిటిలీన్"],c3:["ప్రొపీన్","ప్రొపైన్"],c4:["బ్యూటీన్"],c5:["పెంటీన్"],c6:["హెక్సీన్"],carb:["కార్బన్"]},
  ta:{gram:["கிராம்"],law:["ஆல்கீன்","ஆல்கைன்","சேர்க்கை வினை","இரட்டைப் பிணைப்பு","முப்பிணைப்பு","ஹைட்ரஜனேற்ற","மார்க்கோனிகாஃப்","புரோமின் நீர்","பெராக்சைடு விளைவு","ஓசோனாற்பகுப்பு","கால்சியம் கார்பைடு"],
    ex:{fruit:["பழம் பழுக்க","பழுத்தல்","வாழைப்பழ","மாம்பழ"],poly:["பாலித்தீன்","கூட்டு பலபடி","பை"],weld:["பற்றவைப்பு","அசிட்டிலீன்","எத்தைன்"],marg:["மார்கரின்","தாவர எண்ணெய்","வனஸ்பதி"]},
    param:{n:["கார்பன்"],m:["நிறை"]},ak:["ஆல்கீன்","ஆல்கைன்","சேர்க்கை வினை","கூட்டு பலபடி","ஹைட்ரஜனேற்ற","புரோமின் நீர்","மார்க்கோனிகாஃப்"],
    rpoly:["பலபடி","பாலித்தீன்"],rhbr:["ஹைட்ரஜன் புரோமைடு","மார்க்கோனிகாஃப்"],rbr:["புரோமின்"],rh2:["ஹைட்ரஜன்","மார்கரின்"],
    yne:["ஆல்கைன்","எத்தைன்","அசிட்டிலீன்","முப்பிணைப்பு"],ene:["ஆல்கீன்","எத்தீன்","எத்திலீன்","புரோப்பீன்","இரட்டைப் பிணைப்பு","எண்ணெய்"],
    c2:["எத்தீன்","எத்திலீன்","எத்தைன்","அசிட்டிலீன்"],c3:["புரோப்பீன்","புரோப்பைன்"],c4:["பியூட்டீன்"],c5:["பென்டீன்"],c6:["ஹெக்சீன்"],carb:["கார்பன்"]},
  kn:{gram:["ಗ್ರಾಂ"],law:["ಆಲ್ಕೀನ್","ಆಲ್ಕೈನ್","ಸಂಕಲನ ಕ್ರಿಯೆ","ದ್ವಿಬಂಧ","ತ್ರಿಬಂಧ","ಹೈಡ್ರೋಜನೀಕರಣ","ಮಾರ್ಕೊವ್ನಿಕಾಫ್","ಬ್ರೋಮಿನ್ ನೀರು","ಪೆರಾಕ್ಸೈಡ್ ಪರಿಣಾಮ","ಓಜೋನ್ ವಿಭಜನೆ","ಕ್ಯಾಲ್ಸಿಯಂ ಕಾರ್ಬೈಡ್"],
    ex:{fruit:["ಹಣ್ಣು ಮಾಗಿಸ","ಹಣ್ಣು","ಬಾಳೆ","ಮಾವು"],poly:["ಪಾಲಿಥೀನ್","ಸಂಕಲನ ಪಾಲಿಮರ್","ಚೀಲ"],weld:["ವೆಲ್ಡಿಂಗ್","ಅಸಿಟಿಲೀನ್","ಎಥೈನ್"],marg:["ಮಾರ್ಗರಿನ್","ಸಸ್ಯ ಎಣ್ಣೆ","ವನಸ್ಪತಿ"]},
    param:{n:["ಕಾರ್ಬನ್"],m:["ರಾಶಿ"]},ak:["ಆಲ್ಕೀನ್","ಆಲ್ಕೈನ್","ಸಂಕಲನ ಕ್ರಿಯೆ","ಹೈಡ್ರೋಜನೀಕರಣ","ಬ್ರೋಮಿನ್ ನೀರು","ಮಾರ್ಕೊವ್ನಿಕಾಫ್"],
    rpoly:["ಪಾಲಿಮರ್","ಪಾಲಿಥೀನ್"],rhbr:["ಹೈಡ್ರೋಜನ್ ಬ್ರೋಮೈಡ್","ಮಾರ್ಕೊವ್ನಿಕಾಫ್"],rbr:["ಬ್ರೋಮಿನ್"],rh2:["ಹೈಡ್ರೋಜನ್","ಮಾರ್ಗರಿನ್"],
    yne:["ಆಲ್ಕೈನ್","ಎಥೈನ್","ಅಸಿಟಿಲೀನ್","ತ್ರಿಬಂಧ"],ene:["ಆಲ್ಕೀನ್","ಎಥಿಲೀನ್","ಎಥೀನ್","ಪ್ರೊಪೀನ್","ದ್ವಿಬಂಧ","ಎಣ್ಣೆ"],
    c2:["ಎಥಿಲೀನ್","ಎಥೀನ್","ಎಥೈನ್","ಅಸಿಟಿಲೀನ್"],c3:["ಪ್ರೊಪೀನ್","ಪ್ರೊಪೈನ್"],c4:["ಬ್ಯೂಟೀನ್"],c5:["ಪೆಂಟೀನ್"],c6:["ಹೆಕ್ಸೀನ್"],carb:["ಕಾರ್ಬನ್"]}
}
});
})(window.TB);
