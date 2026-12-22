// Hydrocarbons: Alkanes & the Homologous Series — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='alkanes', tx=TB.tr(ID);
// boiling points (°C) of the straight-chain alkanes C1…C30
const BP=[-162,-89,-42,-1,36,69,98,126,151,174,196,216,235,254,270,287,302,317,330,343,357,369,380,391,402,412,422,432,441,450];
const SUB='₀₁₂₃₄₅₆₇₈₉', sub=n=>String(n).split('').map(d=>SUB[+d]).join('');
const fml=n=>'C'+(n>1?sub(n):'')+'H'+sub(2*n+2);
const BONDS=['C–C','C=C','C≡C'];   // single bonds only (alkane), one double bond (alkene), one triple bond (alkyne)
const fmlk=(n,k)=>'C'+(n>1?sub(n):'')+'H'+sub(2*n+2-2*k);
function combk(n,k){ if(!k) return comb(n); const h=2*n+2-2*k, f=fmlk(n,k), o=2*n+h/2; return o%2===0?`${f} + ${o/2}O₂ → ${n}CO₂ + ${h/2}H₂O`:`2${f} + ${o}O₂ → ${2*n}CO₂ + ${h}H₂O`; }
const nm=n=>n<=10?tx('n'+n):tx('nbig',{n});
const st=n=>n<=4?'g':n<=16?'l':'s';
function comb(n){ const f=fml(n), a=3*n+1; return a%2===0?`${f} + ${a/2}O₂ → ${n>1?n:''}CO₂ + ${n+1}H₂O`:`2${f} + ${a}O₂ → ${2*n}CO₂ + ${2*n+2}H₂O`; }
const J='⁠', NA='Na'+J;   // word joiner: Na⁠Br, C⁠OONa are formulas, not English words
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
TB.topic({
id:ID, subj:'chem', ord:24, short:"CₙH₂ₙ₊₂",
hint:[],
route:[{re:'saturated or unsaturated|catenation|saturado o insaturado|concatenaci', kw:'rb', s:14},{re:'conformation|conformaci|newman|sawhorse|संरूपण|न्यूमैन|సంరూప|న్యూమన్|வச அமைப்பு|நியூமன்|ಸಂರೂಪ|ನ್ಯೂಮನ್', s:14}],
formula:'C<sub>n</sub>H<sub>2n+2</sub> · M = 14n + 2',
params:{ n:{l:'p.n',u:'',min:1,max:30,step:1}, m:{l:'p.m',u:'g',min:1,max:2000,step:1,kind:'mass'}, bond:{l:'p.bond',choice:BONDS} },
examples:[
  {id:'lpg',set:{n:4,m:100,bond:BONDS[0]}},
  {id:'cng',set:{n:1,m:1000,bond:BONDS[0]}},
  {id:'petrol',set:{n:8,m:740,bond:BONDS[0]}},
  {id:'candle',set:{n:25,m:20,bond:BONDS[0]}},
  {id:'ethane',set:{n:2,m:30,bond:BONDS[0]}},
  {id:'unsat',set:{n:2,m:28,bond:BONDS[1]}}
],
calc(p){ const k=Math.max(0,BONDS.indexOf(p.bond)); let n=Math.round(p.n); if(k&&n<2) n=2; const h=2*n+2-2*k, M=12*n+h, mol=p.m/M;
  return {n,k,h,M,f:fmlk(n,k),nm:k?tx('nk.'+k,{n}):nm(n),bp:BP[n-1],st:st(n),mol,co2:mol*n*44,h2o:mol*h/2*18,o2:mol*(n+h/4)*32,eq:combk(n,k)}; },
vals(p,r){ return [[tx('v.name'),r.nm],[tx('v.f'),r.f],[tx('v.M'),tx('u.gmol',{M:fmt(r.M)})],[tx('v.bp'),fmt(r.bp)+' °C'],[tx('v.st'),tx('st.'+r.st)],
  [tx('v.o2',{m:fmt(p.m)}),fmt(r.o2)+' g'],[tx('v.co2',{m:fmt(p.m)}),fmt(r.co2)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const v={m:fmt(p.m),nm:r.nm,f:r.f,k2:2*r.k,n:r.n,h:r.h,M:fmt(r.M),bp:fmt(r.bp).replace('-','−'),st:tx('st.'+r.st),o2:fmt(r.o2),co2:fmt(r.co2)};
  out.push(S(['lpg','cng','petrol','candle','ethane','unsat'].includes(ex.id)?ex.id:'unsat')+' '+S('board',v));
  out.push(S('idea'));
  out.push(r.k?S(r.k===1?'dbl':'tri',v):S(r.n>1?'sat':'sat1',v));
  out.push(S('long')+' '+S(r.k?'bpU':'bp',v));
  out.push(S('burn',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{nm:r.nm,f:r.f,n:r.n,h:r.h,M:fmt(r.M)}),tx('t2',{bp:fmt(r.bp),st:tx('st.'+r.st)}),tx('t3',{f:r.f,f2:fmlk(Math.min(r.n+1,31),r.k)}),tx('t4.'+ex.id),tx('t5'),tx('t6'),tx('t7'),tx('t8'),tx(r.k?'tu':'ts',{f:r.f})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const n=r.n, e=t>=999?1:clamp((t%6)/4,0,1), shown=t>=999?n:Math.max(1,Math.ceil(e*n));
  // the chain: carbons in a row, three hydrogens on the end carbons and two on the others
  const sp=Math.min(64,860/(n+1)), rc=clamp(sp*0.3,6,17), rh=rc*0.62, x0=480-sp*(n-1)/2, y=170, dy=Math.max(sp*0.75,rc+rh+6);
  label(c,r.f+' · '+r.nm,480,30,THEME.ink,22);
  label(c,tx('c.state',{st:tx('st.'+r.st),bp:fmt(r.bp)}),480,64,r.st==='g'?THEME.vel:r.st==='l'?THEME.good:THEME.gold,15);
  for(let i=0;i<n;i++){ const x=x0+i*sp, on=i<shown, wob=on?1.5*Math.sin(t*3+i):0; c.globalAlpha=on?1:0.15;
    const Hs=[]; if(!(r.k>=1&&i<=1)) Hs.push([x,y-dy]); if(!(r.k===2&&i<=1)) Hs.push([x,y+dy]); if(i===0) Hs.push([x-dy,y]); if(i===n-1) Hs.push([x+dy,y]);
    c.strokeStyle=THEME.muted; c.lineWidth=Math.max(1.5,rc/5);
    Hs.forEach(([hx,hy])=>{ c.beginPath(); c.moveTo(x,y); c.lineTo(hx,hy+wob); c.stroke(); });
    if(i<n-1){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+sp,y); c.stroke(); if(i===0&&r.k){ c.save(); c.strokeStyle=THEME.force; [-6,6].slice(0,r.k===2?2:1).forEach(o=>{ c.beginPath(); c.moveTo(x,y+(r.k===1?-6:o)); c.lineTo(x+sp,y+(r.k===1?-6:o)); c.stroke(); }); c.restore(); } }
    Hs.forEach(([hx,hy])=>{ c.fillStyle='#e0e0e0'; c.beginPath(); c.arc(hx,hy+wob,rh,0,7); c.fill(); });
    c.fillStyle='#37474f'; c.beginPath(); c.arc(x,y+wob*0.3,rc,0,7); c.fill(); }
  c.globalAlpha=1;
  if(n>1){ const xl=x0+(shown-1)*sp; c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); rr(c,xl-sp/2+2,y-dy-rh-4,sp-4,2*dy+2*rh+8,8); c.stroke(); c.setLineDash([]);
    label(c,'+CH₂ (+14)',clamp(xl,70,890),y+dy+rh+20,THEME.gold,14); }
  // boiling-point bars for C1…C30 with room temperature marked
  const gx=56, gy=300, gw=470, gh=200, lo=-200, hi=470, Y=v=>gy+gh-gh*(v-lo)/(hi-lo), bw=gw/30;
  c.fillStyle=THEME.panel; rr(c,gx-46,gy-30,gw+60,gh+66,12); c.fill();
  for(let i=0;i<30;i++){ const v=BP[i], s=st(i+1), y0=Y(0); c.fillStyle=s==='g'?THEME.vel:s==='l'?THEME.good:THEME.gold; c.globalAlpha=i===n-1?1:0.35;
    const yt=Y(v), top=Math.min(yt,y0), hgt=Math.abs(yt-y0); c.fillRect(gx+i*bw+1,top,bw-2,Math.max(hgt,2)); }
  c.globalAlpha=1;
  { const xm=gx+(n-0.5)*bw, ym=Math.min(Y(BP[n-1]),Y(0))-6-3*Math.abs(Math.sin(t*3)); c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(xm,ym); c.lineTo(xm-7,ym-10); c.lineTo(xm+7,ym-10); c.fill(); }
  const yr=Y(25), xr=gx+gw*((t*0.08)%1); c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([6,4]); c.beginPath(); c.moveTo(gx,yr); c.lineTo(gx+gw,yr); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.force; c.beginPath(); c.arc(xr,yr,4,0,7); c.fill();
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(tx('c.bp'),gx-40,gy-12,gw+50);
  c.textAlign='right'; c.fillText('25 °C',gx+gw+12,yr-6,60); c.fillText(hi+'',gx-4,gy+8,40); c.fillText(lo+'',gx-4,gy+gh,40);
  c.textAlign='center'; c.fillText('1',gx+bw/2,gy+gh+18); c.fillText('30',gx+gw-bw/2,gy+gh+18); c.fillText(tx('c.n'),gx+gw/2,gy+gh+18,gw-80);
  // everyday use (right)
  const vx=560, vy=290;
  c.fillStyle=THEME.panel; rr(c,vx,vy,380,230,14); c.fill();
  if(ex.id==='lpg'){ c.fillStyle='#d32f2f'; rr(c,vx+40,vy+60,90,140,30); c.fill(); c.fillStyle='#616161'; c.fillRect(vx+70,vy+40,30,24);
    for(let i=0;i<4;i++){ const u=(t*0.6+i/4)%1; c.fillStyle='rgba(120,180,255,'+(0.7-0.6*u)+')'; c.beginPath(); c.arc(vx+85+10*Math.sin(t+i),vy+36-u*30,4,0,7); c.fill(); } }
  else if(ex.id==='cng'){ const bx=vx+20+((t*30)%40); c.fillStyle='#2e7d32'; rr(c,bx,vy+90,170,80,12); c.fill(); c.fillStyle='rgba(200,230,255,0.9)'; for(let i=0;i<4;i++) c.fillRect(bx+12+i*38,vy+102,28,24);
    c.fillStyle='#212121'; c.beginPath(); c.arc(bx+40,vy+172,14,0,7); c.arc(bx+130,vy+172,14,0,7); c.fill(); c.fillStyle='#90a4ae'; rr(c,bx+20,vy+76,120,14,6); c.fill(); }
  else if(ex.id==='petrol'){ c.fillStyle='#f9a825'; rr(c,vx+40,vy+50,90,150,10); c.fill(); c.fillStyle='#263238'; c.fillRect(vx+55,vy+70,60,40);
    c.fillStyle=THEME.gold; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(fmt((t*0.7)%10,1),vx+85,vy+97); c.strokeStyle='#263238'; c.lineWidth=4; c.beginPath(); c.moveTo(vx+130,vy+120); c.quadraticCurveTo(vx+170,vy+140,vx+160,vy+190); c.stroke(); }
  else if(ex.id==='candle'){ c.fillStyle='#fff8e1'; c.fillRect(vx+70,vy+90,40,110); c.strokeStyle='#424242'; c.lineWidth=2; c.beginPath(); c.moveTo(vx+90,vy+90); c.lineTo(vx+90,vy+78); c.stroke();
    const fl=1+0.15*Math.sin(t*9); c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(vx+90,vy+62,8*fl,18*fl,0,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.ellipse(vx+90,vy+66,4,9,0,0,7); c.fill(); }
  else if(ex.id==='ethane'){ // Newman projection: the back CH₃ turns about the C–C bond; torsional energy curve beside it
    const th=t>=999?60:(t*40)%360, R=46, nx=vx+80, ny=vy+112, rad=Math.PI/180;
    c.strokeStyle=THEME.ink; c.lineWidth=3; for(let k=0;k<3;k++){ const a=(-90+th+k*120)*rad; c.beginPath(); c.moveTo(nx+R*Math.cos(a),ny+R*Math.sin(a)); c.lineTo(nx+(R+26)*Math.cos(a),ny+(R+26)*Math.sin(a)); c.stroke();
      c.fillStyle='#9e9e9e'; c.beginPath(); c.arc(nx+(R+30)*Math.cos(a),ny+(R+30)*Math.sin(a),7,0,7); c.fill(); }
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(nx,ny,R,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(nx,ny,R,0,7); c.stroke();
    for(let k=0;k<3;k++){ const a=(-90+k*120)*rad; c.beginPath(); c.moveTo(nx,ny); c.lineTo(nx+(R+22)*Math.cos(a),ny+(R+22)*Math.sin(a)); c.stroke(); c.fillStyle='#e0e0e0'; c.beginPath(); c.arc(nx+(R+26)*Math.cos(a),ny+(R+26)*Math.sin(a),7,0,7); c.fill(); }
    const px=vx+180, pw=180, py=vy+40, ph=120, E=a=>6.25*(1+Math.cos(3*a*rad));
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.strokeRect(px,py,pw,ph); c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath();
    for(let a=0;a<=360;a+=6){ const x=px+pw*a/360, y=py+ph-ph*E(a)/14; a?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(px+pw*th/360,py+ph-ph*E(th)/14,6,0,7); c.fill();
    const ecl=Math.abs(((th%120)+120)%120-60)>30; label(c,tx(ecl?'c.ecl':'c.stag'),px+pw/2,vy+22,ecl?THEME.force:THEME.good,14);
    label(c,'≈ '+fmt(E(th),1)+' kJ/m'+J+'ol',px+pw/2,py+ph+18,THEME.ink,13); }
  else if(ex.id==='unsat'){ // bromine water test (teacher demo): an unsaturated compound takes the orange colour away
    const f=t>=999?1:clamp((t%6)/3,0,1), keep=r.k?1-f:1; c.fillStyle='rgba(239,108,0,'+(0.15+0.7*keep)+')'; c.fillRect(vx+60,vy+70,60,110); c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(vx+58,vy+40,64,142);
    for(let i=0;i<4;i++){ const u=(t*0.5+i/4)%1; c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(vx+80+i*8,vy+175-u*100,3,0,7); c.fill(); }
    label(c,tx(r.k?'c.br1':'c.br0'),vx+90,vy+24,r.k?THEME.good:THEME.muted,13); }
  if(ex.id!=='ethane'&&ex.id!=='unsat') readout(c,['M = '+fmt(r.M),fmt(p.m)+' g → CO₂ '+fmt(r.co2)+' g','O₂: '+fmt(r.o2)+' g'],vx+170,vy+24);
  label(c,tx('c.use.'+ex.id),vx+190,vy+200,THEME.gold,14);
},
problems(p,r){
  const cur=r.k?{from:true,q:tx('q1u',{n:r.n,b:BONDS[r.k]}),steps:[tx('s1u'+r.k,{n:r.n,h:r.h}),`M = 12 × ${r.n} + 1 × ${r.h} = ${fmt(r.M)}`],ans:r.f+' · '+tx('u.gmol',{M:fmt(r.M)})}
    :{from:true,q:tx('q1',{n:r.n}),steps:[tx('s1a',{n:r.n,h:r.h}),`M = 12 × ${r.n} + 1 × ${r.h} = ${fmt(r.M)}`],ans:r.f+' · '+tx('u.gmol',{M:fmt(r.M)})};
  const n2=pick([1,2,3,4,5,6,7,8,9,10]), h2=2*n2+2;
  const q2={q:tx('q2',{h:h2}),steps:['2n + 2 = '+h2,`n = (${h2} − 2) ÷ 2 = ${n2}`],ans:fml(n2)+' · '+nm(n2)};
  const n3=pick([1,2,3,4,5,6,7,8]), w3=n3+1;
  const q3={q:tx('q3',{f:fml(n3)}),steps:[tx('s3a',{n:n3,w:w3}),tx('s3b',{o:2*n3+w3,o2:fmt((2*n3+w3)/2)}),(3*n3+1)%2?tx('s3c'):tx('s3d')],ans:comb(n3)};
  const n4=pick([1,3,4,8]), k4=pick([1,2,5,10]), M4=14*n4+2;
  const q4={q:tx('q4',{m:k4*M4,f:fml(n4)}),steps:[tx('s4a',{m:k4*M4,M:M4,k:k4}),tx('s4b',{n:n4,c:k4*n4}),`m(CO₂) = ${k4*n4} × 44 = ${fmt(k4*n4*44)} g`],ans:fmt(k4*n4*44)+' g CO₂'};
  const k5=pick([1,2,3]), R5=fml(k5).replace(/H\S+$/,'H'+sub(2*k5+1));
  const q5={q:tx('q5',{r:R5,na:NA}),steps:[`2${R5}–Br + 2Na → ${R5}–${R5} + 2${NA}Br`,tx('s5b',{k:k5,n:2*k5})],ans:fml(2*k5)+' · '+nm(2*k5)};
  const n6=pick([2,3,4,5,6]), R6=n6===2?'CH₃':'C'+sub(n6-1)+'H'+sub(2*n6-1), salt=R6+'C'+J+'OO'+J+'Na';
  const q6={q:tx('q6',{s:salt}),steps:[`${salt} + ${NA}OH → ${fml(n6-1)} + ${NA}₂CO₃`,tx('s6b',{n:n6,k:n6-1})],ans:fml(n6-1)+' · '+nm(n6-1)};
  const a7=pick([60,120,180,240,300,90,30]), ecl=(a7%120)===60, mid=(a7%60)!==0;
  const q7={q:tx('q7',{a:a7}),steps:[tx('s7a'),`θ = ${(a7+60)%360}°: E = 6.25 × (1 + cos ${3*((a7+60)%360)}°) ≈ ${fmt(6.25*(1+Math.cos(3*(a7+60)*Math.PI/180)),1)} `+tx('s7c')],ans:mid?tx('a7m'):ecl?tx('a7e'):tx('a7s')};
  const [n8,k8]=pick([[1,0],[2,1],[3,0],[2,2],[3,1],[4,0],[4,1]]), f8=fmlk(n8,k8);
  const q8={q:tx('q8',{f:f8}),steps:[tx('s8a',{n:n8,h:2*n8+2}),tx(k8?'s8u':'s8s',{f:f8})],ans:tx(k8?'a8u':'a8s')};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  for(let i=1;i<=10;i++) (KW['a'+i]||[]).forEach(w=>{ if(q.includes(w)&&(!best||w.length>best[1].length)) best=[i,w]; });
  if(best) setP('n',best[0]);
  if(x.has(q,KW.tri||[])) setP('bond',BONDS[2]); else if(x.has(q,KW.dbl||[])) setP('bond',BONDS[1]);
  const fm=x.raw.match(/c\s*(\d+)\s*h\s*(\d+)/i); let fEnd=-1;
  if(fm){ setP('n',+fm[1]); fEnd=fm.index+fm[0].length; }
  nums.forEach(n=>{ const a=after(x,n);
    if(fm&&n.at>=fm.index&&n.at<fEnd){ n.kind='used'; }
    else if(starts(a,KW.carb)){ setP('n',n.v); n.kind='used'; }
    else if(n.kind==='mass'){ setP('m',n.v*n.f*1000); } }); },
tests:[
  ["en","LPG gas is an alkane with 4 carbon atoms, a hydrocarbon","lpg",{"n":4}],
  ["en","CNG is methane, the simplest alkane","cng",{"n":1}],
  ["en","octane in petrol: an alkane with 8 carbons, 740 g","petrol",{"n":8,"m":740}],
  ["en","candle wax: an alkane with 25 carbon atoms","candle",{"n":25}],
  ["es","la gasolina tiene octano, un alcano de 8 carbonos","petrol",{"n":8}],
  ["es","cera de vela: alcano con 25 átomos de carbono","candle",{"n":25}],
  ["hi","सीएनजी में मीथेन, सबसे सरल एल्केन","cng",{"n":1}],
  ["hi","पेट्रोल में ऑक्टेन: 8 कार्बन परमाणुओं वाला एल्केन","petrol",{"n":8}],
  ["te","ఎల్పీజీ వాయువు ఒక ఆల్కేన్ హైడ్రోకార్బన్: 4 కార్బన్ పరమాణువులు","lpg",{"n":4}],
  ["te","సీఎన్జీ లో మీథేన్, అతి సరళమైన ఆల్కేన్","cng",{"n":1}],
  ["ta","மெழுகுவர்த்தி மெழுகு: 25 கார்பன் அணுக்கள் கொண்ட ஆல்கேன்","candle",{"n":25}],
  ["ta","பெட்ரோலில் ஆக்டேன், ஒரு ஆல்கேன்","petrol",{"n":8}],
  ["kn","ಪೆಟ್ರೋಲ್‌ನಲ್ಲಿ ಆಕ್ಟೇನ್, 8 ಕಾರ್ಬನ್ ಪರಮಾಣು ಇರುವ ಆಲ್ಕೇನ್","petrol",{"n":8}],
  ["kn","ಮೇಣದಬತ್ತಿಯ ಮೇಣ: 25 ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಆಲ್ಕೇನ್","candle",{"n":25}],
  ["en","conformations of ethane: staggered and eclipsed, Newman projection","ethane",{"n":2}],
  ["es","conformaciones del etano: alternada y eclipsada","ethane",{"n":2}],
  ["hi","एथेन के संरूपण: सांतरित और ग्रसित","ethane",{"n":2}],
  ["te","ఈథేన్ సంరూపాలు: అస్థిరిత, గ్రస్త రూపాలు","ethane",{"n":2}],
  ["ta","ஈத்தேனின் வச அமைப்புகள்: எதிர்வச, மறைவச","ethane",{"n":2}],
  ["kn","ಈಥೇನ್ ಸಂರೂಪಗಳು: ಸಾಂತರಿತ ಮತ್ತು ಗ್ರಸಿತ","ethane",{"n":2}],
  ["en","saturated or unsaturated? a hydrocarbon with 2 carbons and one C=C bond, catenation","unsat",{"n":2,"bond":"C=C"}],
  ["es","¿saturado o insaturado? hidrocarburo de 2 carbonos con un enlace C=C","unsat",{"n":2,"bond":"C=C"}],
  ["hi","संतृप्त या असंतृप्त: 2 कार्बन और एक C=C वाला हाइड्रोकार्बन, शृंखलन","unsat",{"n":2,"bond":"C=C"}],
  ["te","సంతృప్త లేదా అసంతృప్త: 2 కార్బన్‌లు, ఒక C=C ఉన్న హైడ్రోకార్బన్, శృంఖలనం","unsat",{"n":2,"bond":"C=C"}],
  ["ta","நிறைவுற்றதா நிறைவுறாததா: 2 கார்பன்கள், ஒரு C=C உள்ள ஹைட்ரோகார்பன்","unsat",{"n":2,"bond":"C=C"}],
  ["kn","ಸಂತೃಪ್ತ ಅಥವಾ ಅಸಂತೃಪ್ತ: 2 ಕಾರ್ಬನ್, ಒಂದು C=C ಇರುವ ಹೈಡ್ರೋಕಾರ್ಬನ್, ಸರಪಳೀಕರಣ","unsat",{"n":2,"bond":"C=C"}]
],
i18n:{
 en:{
  "sw.lpg":"Cooking gas (LPG) is mostly butane and propane.","sw.cng":"CNG buses run on methane gas.","sw.petrol":"Petrol is mostly octane and similar fuels.","sw.candle":"Candle wax is made of very long alkanes.","sw.ethane":"Ethane is found in natural gas.","sw.unsat":"A teacher tests a gas with orange bromine water (gloves on).","sw.board":"On the board: <b>{nm}</b>, formula {f}, and {m} g of it is burned.","sw.idea":"<b>Alkanes</b> are chains of carbon atoms joined by single bonds, with hydrogen atoms all around. Each carbon makes 4 bonds, so a chain of n carbons carries 2 × n + 2 hydrogens. Each longer chain adds one CH₂.","sw.dbl":"This one has a double bond, so it is <b>not</b> an alkane: it is <b>unsaturated</b> and has {k2} fewer hydrogens: {n} carbons, {h} hydrogens. It turns orange bromine water colourless; an alkane leaves it orange.","sw.tri":"This one has a triple bond, so it is <b>not</b> an alkane: it is <b>unsaturated</b> and has {k2} fewer hydrogens: {n} carbons, {h} hydrogens. It turns orange bromine water colourless; an alkane leaves it orange.","sw.sat1":"{n} carbon → 2 × {n} + 2 = {h} hydrogens: <b>{f}</b>, weighing 12 × {n} + {h} = {M} g per mole.","sw.sat":"{n} carbons → 2 × {n} + 2 = {h} hydrogens: <b>{f}</b>, weighing 12 × {n} + {h} = {M} g per mole.","sw.long":"Longer chains cling together more, so they boil hotter.","sw.bp":"It boils at {bp} °C, so at room temperature (25 °C) it is a <b>{st}</b>.","sw.bpU":"Its chain boils at about {bp} °C, so at room temperature (25 °C) it is a <b>{st}</b>.","sw.burn":"Burning {m} g uses {o2} g of oxygen and makes <b>{co2} g of carbon dioxide</b>: more than the fuel itself, because the oxygen from the air joins on.","sw.try":"Try it: drag the number of carbon atoms and watch the chain grow and the boiling point climb.",
  "name":"Hydrocarbons: Alkanes & Homologous Series",
  "fsub":"alkanes are chains of carbon atoms joined by single bonds; each next member adds one CH₂ unit",
  "idea":"Alkanes are saturated hydrocarbons: every carbon makes four single bonds, so an alkane with n carbon atoms has 2n + 2 hydrogen atoms. Methane, ethane, propane, butane … form a homologous series: each member differs from the next by CH₂ (14 in molar mass), has similar chemical properties, and shows a steady trend in physical properties. Longer chains attract each other more, so boiling points rise: small alkanes are gases, middle ones are liquids, and long ones are waxy solids. Alkanes burn completely in plenty of air to carbon dioxide and water.",
  "p.n":"number of carbon atoms (n)","p.m":"mass burned",
  "n1":"methane","n2":"ethane","n3":"propane","n4":"butane","n5":"pentane","n6":"hexane","n7":"heptane","n8":"octane","n9":"nonane","n10":"decane","nbig":"alkane with {n} C atoms",
  "ex.lpg":"🔥 LPG: propane and butane","ex.cng":"🚌 CNG: methane for buses","ex.petrol":"⛽ Petrol: octane","ex.candle":"🕯️ Candle wax: long alkanes",
  "st.g":"gas","st.l":"liquid","st.s":"solid",
  "v.name":"name","v.f":"formula","v.M":"molar mass","v.bp":"boiling point","v.st":"state at 25 °C","v.o2":"oxygen to burn {m} g","v.co2":"carbon dioxide from {m} g",
  "u.gmol":"{M} g/mol",
  "t1":"{nm}, {f}: {n} carbon atoms in a chain joined by single bonds, with {h} hydrogen atoms. Molar mass = 12 × {n} + {h} = {M}.",
  "t2":"It boils at {bp} °C, so at room temperature (25 °C) it is a {st}. Each extra CH₂ makes the molecules attract each other more, so the boiling point rises along the series.",
  "t3":"Ask: what is the formula of the next member after {f}? (Add CH₂: {f2}.) Members that differ by CH₂ and react in the same way form a homologous series.",
  "t4.lpg":"LPG is mostly propane and butane. They are gases at room temperature but are kept liquid under pressure in the cylinder. A strong-smelling chemical is added so that a leak is noticed: keep kitchens ventilated.",
  "t4.cng":"CNG is methane, CH₄, the smallest alkane, compressed about 200 times into steel cylinders. Autos and buses running on CNG give out less soot than diesel ones.",
  "t4.petrol":"Petrol is a mixture of alkanes with about 5 to 10 carbon atoms, separated from crude oil by fractional distillation in a refinery. Octane, C₈H₁₈, is used to rate how smoothly petrol burns in an engine.",
  "t4.candle":"Candle wax (paraffin) is a mixture of solid alkanes with about 20 to 40 carbon atoms. The flame melts the wax, the liquid climbs the wick, turns to vapour and burns.",
  "c.state":"{st} at 25 °C · boils at {bp} °C","c.bp":"boiling point (°C)","c.n":"carbon atoms",
  "c.use.lpg":"cooking gas cylinder","c.use.cng":"CNG bus","c.use.petrol":"petrol pump","c.use.candle":"candle",
  "q1":"On the board: the alkane with {n} carbon atoms. Write its formula and find its molar mass. (C = 12, H = 1)",
  "s1a":"CₙH₂ₙ₊₂: hydrogen atoms = 2 × {n} + 2 = {h}",
  "q2":"An alkane has {h} hydrogen atoms. What is its formula and its name?",
  "q3":"Balance the equation for the complete combustion of {f}.",
  "s3a":"{n} carbon atoms make {n} CO₂, and the hydrogen atoms make {w} H₂O",
  "s3b":"oxygen atoms needed on the right = {o}, so {o2} O₂",
  "s3c":"a half O₂ is not allowed, so double everything",
  "s3d":"all the numbers are whole, so the equation is balanced",
  "q4":"{m} g of {f} burns completely. What mass of carbon dioxide forms? (C = 12, H = 1, O = 16)",
  "s4a":"amount of fuel = {m} ÷ {M} = {k} units of 6.02 × 10²³ molecules",
  "s4b":"each molecule gives {n} CO₂, so {c} units of CO₂ form",
  "ex.ethane":"🔄 Ethane: staggered and eclipsed shapes",
  "c.use.ethane":"rotation about C–C",
  "c.ecl":"eclipsed",
  "c.stag":"staggered",
  "t4.ethane":"Ethane (in natural gas) can spin about its C–C bond. The Newman projection looks along that bond: staggered (H atoms 60° apart) is the most stable; eclipsed (H atoms lined up) is about 12.5 kJ/mol higher.",
  "t5":"Making alkanes: add H₂ to an alkene or alkyne over Ni, Pt or Pd (hydrogenation); join two alkyl halides with sodium in dry ether (Wurtz: 2R–X + 2Na → R–R + 2NaX); heat a sodium carboxylate with soda lime (decarboxylation: one carbon fewer); or electrolyse a sodium carboxylate solution (Kolbe).",
  "t6":"Properties: alkanes are non-polar, so they do not mix with water and are fairly unreactive. In sunlight they react with Cl₂ by free-radical substitution; they burn to CO₂ and H₂O; strong heating cracks big alkanes into smaller ones (pyrolysis).",
  "t7":"Conformations: the same molecule in different shapes made by rotating about a C–C single bond. The barrier in ethane is only about 12.5 kJ/mol, so at room temperature the shapes change into each other all the time and cannot be separated.",
  "q5":"Wurtz reaction (teacher demo with sodium in dry ether): two molecules of {r}–Br react with sodium. Which alkane forms?",
  "s5b":"Two {k}-carbon groups join: {n} carbon atoms",
  "q6":"The sodium salt {s} is heated with soda lime. Which alkane forms?",
  "s6b":"Decarboxylation removes CO₂: {n} carbons → {k}",
  "q7":"Ethane starts in the staggered shape and the back CH₃ group turns by {a}°. Is it now staggered, eclipsed or in between?",
  "s7a":"Staggered every 120°; eclipsed halfway between, 60° from staggered",
  "s7c":"kJ/mol",
  "a7s":"staggered (lowest energy)",
  "a7e":"eclipsed (about 12.5 kJ/mol higher)",
  "a7m":"in between (skew)",
  "p.bond":"bond type","nk.1":"alkene with {n} C (one C=C)","nk.2":"alkyne with {n} C (one C≡C)",
  "ex.unsat":"🧪 Bromine water test: saturated or unsaturated?","c.use.unsat":"teacher demo: bromine water","t4.unsat":"Teacher demo with gloves: orange bromine water loses its colour with an unsaturated compound (C=C or C≡C) because bromine adds across the multiple bond; an alkane leaves it orange.",
  "c.br0":"stays orange: saturated","c.br1":"colour fades: unsaturated",
  "t8":"Catenation: carbon atoms join to each other to form long chains, branched chains and rings (cyclohexane C₆H₁₂, benzene C₆H₆), and carbon has valency 4 (tetravalency). Hydrocarbons with only single bonds are saturated (alkanes); those with C=C or C≡C are unsaturated (alkenes, alkynes).",
  "ts":"Reaction of saturated {f}: substitution. In sunlight chlorine replaces hydrogen atoms one by one: CH₄ + Cl₂ → CH₃Cl + HCl. Alkanes also burn with a clean blue flame.",
  "tu":"Reaction of unsaturated {f}: addition. Hydrogen adds across the multiple bond with a nickel catalyst: this is how vegetable oils are hardened into vanaspati ghee. Unsaturated compounds burn with a sooty yellow flame.",
  "q1u":"On the board: a hydrocarbon with {n} carbon atoms and one {b} bond. Write its formula and find its molar mass. (C = 12, H = 1)",
  "s1u1":"CₙH₂ₙ (one C=C): hydrogen atoms = 2 × {n} = {h}","s1u2":"CₙH₂ₙ₋₂ (one C≡C): hydrogen atoms = 2 × {n} − 2 = {h}",
  "q8":"Is {f} saturated or unsaturated? What kind of reaction is typical for it?",
  "s8a":"A saturated hydrocarbon with {n} carbons has 2 × {n} + 2 = {h} hydrogens.","s8s":"{f} has the full number: only single bonds.","s8u":"{f} has fewer: it must have a C=C or C≡C bond.",
  "a8s":"saturated: substitution (and combustion)","a8u":"unsaturated: addition (decolourises bromine water)"
 },
 es:{
  "sw.lpg":"El gas de cocina (GLP) es sobre todo butano y propano.","sw.cng":"Los autobuses de GNC funcionan con gas metano.","sw.petrol":"La gasolina es sobre todo octano y combustibles parecidos.","sw.candle":"La cera de vela está hecha de alcanos muy largos.","sw.ethane":"El etano se encuentra en el gas natural.","sw.unsat":"Un profesor prueba un gas con agua de bromo naranja (con guantes).","sw.board":"En la pizarra: <b>{nm}</b>, fórmula {f}, y se queman {m} g.","sw.idea":"Los <b>alcanos</b> son cadenas de átomos de carbono unidos por enlaces simples, con átomos de hidrógeno alrededor. Cada carbono forma 4 enlaces, así que una cadena de n carbonos lleva 2 × n + 2 hidrógenos. Cada cadena más larga suma un CH₂.","sw.dbl":"Este tiene un enlace doble, así que <b>no</b> es un alcano: es <b>insaturado</b> y tiene {k2} hidrógenos menos: {n} carbonos, {h} hidrógenos. Vuelve incolora el agua de bromo naranja; un alcano la deja naranja.","sw.tri":"Este tiene un enlace triple, así que <b>no</b> es un alcano: es <b>insaturado</b> y tiene {k2} hidrógenos menos: {n} carbonos, {h} hidrógenos. Vuelve incolora el agua de bromo naranja; un alcano la deja naranja.","sw.sat1":"{n} carbono → 2 × {n} + 2 = {h} hidrógenos: <b>{f}</b>, que pesa 12 × {n} + {h} = {M} g por mol.","sw.sat":"{n} carbonos → 2 × {n} + 2 = {h} hidrógenos: <b>{f}</b>, que pesa 12 × {n} + {h} = {M} g por mol.","sw.long":"Las cadenas más largas se pegan más entre sí, así que hierven a más temperatura.","sw.bp":"Hierve a {bp} °C, así que a temperatura ambiente (25 °C) es un <b>{st}</b>.","sw.bpU":"Su cadena hierve a unos {bp} °C, así que a temperatura ambiente (25 °C) es un <b>{st}</b>.","sw.burn":"Quemar {m} g gasta {o2} g de oxígeno y produce <b>{co2} g de dióxido de carbono</b>: más que el propio combustible, porque se le une el oxígeno del aire.","sw.try":"Pruébalo: mueve el número de átomos de carbono y mira cómo crece la cadena y sube el punto de ebullición.",
  "name":"Hidrocarburos: alcanos y series homólogas",
  "fsub":"los alcanos son cadenas de átomos de carbono unidos por enlaces simples; cada miembro siguiente añade una unidad CH₂",
  "idea":"Los alcanos son hidrocarburos saturados: cada carbono forma cuatro enlaces simples, así que un alcano con n átomos de carbono tiene 2n + 2 átomos de hidrógeno. Metano, etano, propano, butano… forman una serie homóloga: cada miembro se diferencia del siguiente en CH₂ (14 de masa molar), tiene propiedades químicas parecidas y muestra una tendencia regular en sus propiedades físicas. Las cadenas largas se atraen más, por eso el punto de ebullición sube: los alcanos pequeños son gases, los medianos líquidos y los largos sólidos cerosos. Los alcanos arden por completo con mucho aire y dan dióxido de carbono y agua.",
  "p.n":"número de átomos de carbono (n)","p.m":"masa quemada",
  "n1":"metano","n2":"etano","n3":"propano","n4":"butano","n5":"pentano","n6":"hexano","n7":"heptano","n8":"octano","n9":"nonano","n10":"decano","nbig":"alcano con {n} átomos de C",
  "ex.lpg":"🔥 GLP: propano y butano","ex.cng":"🚌 GNC: metano para autobuses","ex.petrol":"⛽ Gasolina: octano","ex.candle":"🕯️ Cera de vela: alcanos largos",
  "st.g":"gas","st.l":"líquido","st.s":"sólido",
  "v.name":"nombre","v.f":"fórmula","v.M":"masa molar","v.bp":"punto de ebullición","v.st":"estado a 25 °C","v.o2":"oxígeno para quemar {m} g","v.co2":"dióxido de carbono de {m} g",
  "u.gmol":"{M} g por mol",
  "t1":"{nm}, {f}: {n} átomos de carbono en cadena unidos por enlaces simples, con {h} átomos de hidrógeno. Masa molar = 12 × {n} + {h} = {M}.",
  "t2":"Hierve a {bp} °C, así que a temperatura ambiente (25 °C) es {st}. Cada CH₂ extra hace que las moléculas se atraigan más, por eso el punto de ebullición sube a lo largo de la serie.",
  "t3":"Pregunta: ¿cuál es la fórmula del miembro siguiente a {f}? (Se añade CH₂: {f2}.) Los miembros que se diferencian en CH₂ y reaccionan igual forman una serie homóloga.",
  "t4.lpg":"El GLP es sobre todo propano y butano. Son gases a temperatura ambiente, pero se guardan líquidos a presión en la bombona. Se les añade una sustancia de olor fuerte para notar las fugas: hay que ventilar la cocina.",
  "t4.cng":"El GNC es metano, CH₄, el alcano más pequeño, comprimido unas 200 veces en cilindros de acero. Los autos y autobuses a GNC echan menos hollín que los diésel.",
  "t4.petrol":"La gasolina es una mezcla de alcanos de unos 5 a 10 átomos de carbono, separada del petróleo por destilación fraccionada en una refinería. El octano, C₈H₁₈, sirve para medir lo suave que arde la gasolina en un motor.",
  "t4.candle":"La cera de vela (parafina) es una mezcla de alcanos sólidos de unos 20 a 40 átomos de carbono. La llama funde la cera, el líquido sube por la mecha, se vaporiza y arde.",
  "c.state":"{st} a 25 °C · hierve a {bp} °C","c.bp":"punto de ebullición (°C)","c.n":"átomos de carbono",
  "c.use.lpg":"bombona de gas","c.use.cng":"autobús a GNC","c.use.petrol":"surtidor de gasolina","c.use.candle":"vela",
  "q1":"En la pizarra: el alcano con {n} átomos de carbono. Escribe su fórmula y halla su masa molar. (C = 12, H = 1)",
  "s1a":"CₙH₂ₙ₊₂: átomos de hidrógeno = 2 × {n} + 2 = {h}",
  "q2":"Un alcano tiene {h} átomos de hidrógeno. ¿Cuál es su fórmula y su nombre?",
  "q3":"Ajusta la ecuación de la combustión completa del {f}.",
  "s3a":"{n} átomos de carbono dan {n} CO₂, y los átomos de hidrógeno dan {w} H₂O",
  "s3b":"átomos de oxígeno necesarios a la derecha = {o}, o sea {o2} O₂",
  "s3c":"no vale medio O₂, así que se duplica todo",
  "s3d":"todos los números son enteros: la ecuación está ajustada",
  "q4":"Se quema por completo {m} g de {f}. ¿Qué masa de dióxido de carbono se forma? (C = 12, H = 1, O = 16)",
  "s4a":"cantidad de combustible = {m} ÷ {M} = {k} grupos de 6.02 × 10²³ moléculas",
  "s4b":"cada molécula da {n} CO₂, así que se forman {c} grupos de CO₂",
  "ex.ethane":"🔄 Etano: formas alternada y eclipsada",
  "c.use.ethane":"giro sobre el enlace C–C",
  "c.ecl":"eclipsada",
  "c.stag":"alternada",
  "t4.ethane":"El etano (del gas natural) puede girar sobre su enlace C–C. La proyección de Newman mira a lo largo de ese enlace: la alternada (H a 60°) es la más estable; la eclipsada (H alineados) está unos 12.5 kJ/mol más arriba.",
  "t5":"Obtener alcanos: añadir H₂ a un alqueno o alquino con Ni, Pt o Pd (hidrogenación); unir dos haluros de alquilo con sodio en éter seco (Wurtz: 2R–X + 2Na → R–R + 2NaX); calentar un carboxilato de sodio con cal sodada (descarboxilación: un carbono menos); o electrolizar una disolución de carboxilato de sodio (Kolbe).",
  "t6":"Propiedades: los alcanos son apolares, así que no se mezclan con agua y reaccionan poco. Con luz solar reaccionan con Cl₂ por sustitución de radicales libres; arden dando CO₂ y H₂O; al calentarlos mucho se rompen en alcanos más pequeños (pirólisis o craqueo).",
  "t7":"Conformaciones: la misma molécula en distintas formas al girar sobre un enlace sencillo C–C. La barrera en el etano es solo de unos 12.5 kJ/mol, así que a temperatura ambiente las formas se interconvierten sin parar y no se pueden separar.",
  "q5":"Reacción de Wurtz (demostración del profesor con sodio en éter seco): dos moléculas de {r}–Br reaccionan con sodio. ¿Qué alcano se forma?",
  "s5b":"Se unen dos grupos de {k} carbonos: {n} átomos de carbono",
  "q6":"La sal de sodio {s} se calienta con cal sodada. ¿Qué alcano se forma?",
  "s6b":"La descarboxilación quita CO₂: {n} carbonos → {k}",
  "q7":"El etano empieza en forma alternada y el CH₃ de atrás gira {a}°. ¿Está ahora alternado, eclipsado o en medio?",
  "s7a":"Alternada cada 120°; eclipsada a mitad de camino, a 60° de la alternada",
  "s7c":"kJ por mol",
  "a7s":"alternada (mínima energía)",
  "a7e":"eclipsada (unos 12.5 kJ/mol más)",
  "a7m":"intermedia (sesgada)",
  "p.bond":"tipo de enlace","nk.1":"alqueno con {n} C (un C=C)","nk.2":"alquino con {n} C (un C≡C)",
  "ex.unsat":"🧪 Prueba del agua de bromo: ¿saturado o insaturado?","c.use.unsat":"demostración: agua de bromo","t4.unsat":"Demostración del profesor con guantes: el agua de bromo naranja pierde el color con un compuesto insaturado (C=C o C≡C) porque el bromo se adiciona al enlace múltiple; un alcano la deja naranja.",
  "c.br0":"sigue naranja: saturado","c.br1":"pierde el color: insaturado",
  "t8":"Concatenación: los átomos de carbono se unen entre sí formando cadenas largas, cadenas ramificadas y anillos (ciclohexano C₆H₁₂, benceno C₆H₆), y el carbono tiene valencia 4 (tetravalencia). Los hidrocarburos con solo enlaces simples son saturados (alcanos); los que tienen C=C o C≡C son insaturados (alquenos, alquinos).",
  "ts":"Reacción del {f} saturado: sustitución. Con luz solar el cloro reemplaza los hidrógenos uno a uno: CH₄ + Cl₂ → CH₃Cl + HCl. Los alcanos también arden con llama azul limpia.",
  "tu":"Reacción del {f} insaturado: adición. El hidrógeno se adiciona al enlace múltiple con catalizador de níquel: así se endurecen los aceites vegetales para hacer grasa vegetal. Los compuestos insaturados arden con llama amarilla y con hollín.",
  "q1u":"En la pizarra: un hidrocarburo con {n} átomos de carbono y un enlace {b}. Escribe su fórmula y halla su masa molar. (C = 12, H = 1)",
  "s1u1":"CₙH₂ₙ (un C=C): átomos de hidrógeno = 2 × {n} = {h}","s1u2":"CₙH₂ₙ₋₂ (un C≡C): átomos de hidrógeno = 2 × {n} − 2 = {h}",
  "q8":"¿El {f} es saturado o insaturado? ¿Qué tipo de reacción es típica de él?",
  "s8a":"Un hidrocarburo saturado con {n} carbonos tiene 2 × {n} + 2 = {h} hidrógenos.","s8s":"El {f} tiene el número completo: solo enlaces simples.","s8u":"El {f} tiene menos: debe tener un enlace C=C o C≡C.",
  "a8s":"saturado: sustitución (y combustión)","a8u":"insaturado: adición (decolora el agua de bromo)"
 },
 hi:{
  "sw.lpg":"रसोई गैस (एलपीजी) में ज़्यादातर ब्यूटेन और प्रोपेन होती है।","sw.cng":"सीएनजी बसें मेथेन गैस से चलती हैं।","sw.petrol":"पेट्रोल में ज़्यादातर ऑक्टेन और उस जैसे ईंधन होते हैं।","sw.candle":"मोमबत्ती का मोम बहुत लंबे ऐल्केन से बना होता है।","sw.ethane":"एथेन प्राकृतिक गैस में मिलती है।","sw.unsat":"शिक्षक नारंगी ब्रोमीन जल से एक गैस की जाँच करते हैं (दस्ताने पहनकर)।","sw.board":"बोर्ड पर: <b>{nm}</b>, सूत्र {f}, और इसका {m} g जलाया जाता है।","sw.idea":"<b>ऐल्केन</b> कार्बन परमाणुओं की शृंखलाएँ हैं जो एकल आबंधों से जुड़ी होती हैं, और उनके चारों ओर हाइड्रोजन परमाणु होते हैं। हर कार्बन 4 आबंध बनाता है, इसलिए n कार्बन की शृंखला पर 2 × n + 2 हाइड्रोजन होते हैं। हर अगली लंबी शृंखला में एक CH₂ जुड़ता है।","sw.dbl":"इसमें एक द्विआबंध है, इसलिए यह ऐल्केन <b>नहीं</b> है: यह <b>असंतृप्त</b> है और इसमें {k2} हाइड्रोजन कम हैं: {n} कार्बन, {h} हाइड्रोजन। यह नारंगी ब्रोमीन जल को रंगहीन कर देता है; ऐल्केन उसे नारंगी ही रहने देता है।","sw.tri":"इसमें एक त्रिआबंध है, इसलिए यह ऐल्केन <b>नहीं</b> है: यह <b>असंतृप्त</b> है और इसमें {k2} हाइड्रोजन कम हैं: {n} कार्बन, {h} हाइड्रोजन। यह नारंगी ब्रोमीन जल को रंगहीन कर देता है; ऐल्केन उसे नारंगी ही रहने देता है।","sw.sat1":"{n} कार्बन → 2 × {n} + 2 = {h} हाइड्रोजन: <b>{f}</b>, जिसका भार 12 × {n} + {h} = {M} g प्रति मोल है।","sw.sat":"{n} कार्बन → 2 × {n} + 2 = {h} हाइड्रोजन: <b>{f}</b>, जिसका भार 12 × {n} + {h} = {M} g प्रति मोल है।","sw.long":"लंबी शृंखलाएँ आपस में ज़्यादा चिपकती हैं, इसलिए वे ज़्यादा तापमान पर उबलती हैं।","sw.bp":"यह {bp} °C पर उबलता है, इसलिए कमरे के तापमान (25 °C) पर यह <b>{st}</b> है।","sw.bpU":"इसकी शृंखला लगभग {bp} °C पर उबलती है, इसलिए कमरे के तापमान (25 °C) पर यह <b>{st}</b> है।","sw.burn":"{m} g जलाने में {o2} g ऑक्सीजन लगती है और <b>{co2} g कार्बन डाइऑक्साइड</b> बनती है: ईंधन से भी ज़्यादा, क्योंकि हवा की ऑक्सीजन उसमें जुड़ जाती है।","sw.try":"करके देखें: कार्बन परमाणुओं की संख्या खिसकाएँ और देखें कि शृंखला कैसे बढ़ती है और क्वथनांक ऊपर चढ़ता है।",
  "name":"हाइड्रोकार्बन: ऐल्केन और समजातीय श्रेणी",
  "fsub":"ऐल्केन एकल आबंधों से जुड़े कार्बन परमाणुओं की शृंखलाएँ हैं; हर अगला सदस्य एक CH₂ इकाई जोड़ता है",
  "idea":"ऐल्केन संतृप्त हाइड्रोकार्बन हैं: हर कार्बन चार एकल आबंध बनाता है, इसलिए n कार्बन परमाणुओं वाले ऐल्केन में 2n + 2 हाइड्रोजन परमाणु होते हैं। मेथेन, एथेन, प्रोपेन, ब्यूटेन … एक समजातीय श्रेणी बनाते हैं: हर सदस्य अगले से CH₂ (मोलर द्रव्यमान में 14) से भिन्न होता है, रासायनिक गुण मिलते-जुलते होते हैं और भौतिक गुणों में नियमित क्रम दिखता है। लंबी शृंखलाएँ एक-दूसरे को अधिक आकर्षित करती हैं, इसलिए क्वथनांक बढ़ता है: छोटे ऐल्केन गैस, बीच वाले द्रव और लंबे मोम जैसे ठोस होते हैं। पर्याप्त वायु में ऐल्केन पूरी तरह जलकर कार्बन डाइऑक्साइड और जल बनाते हैं।",
  "p.n":"कार्बन परमाणुओं की संख्या (n)","p.m":"जला द्रव्यमान",
  "n1":"मेथेन","n2":"एथेन","n3":"प्रोपेन","n4":"ब्यूटेन","n5":"पेन्टेन","n6":"हेक्सेन","n7":"हेप्टेन","n8":"ऑक्टेन","n9":"नोनेन","n10":"डेकेन","nbig":"{n} C परमाणुओं वाला ऐल्केन",
  "ex.lpg":"🔥 एलपीजी: प्रोपेन और ब्यूटेन","ex.cng":"🚌 सीएनजी: बसों के लिए मेथेन","ex.petrol":"⛽ पेट्रोल: ऑक्टेन","ex.candle":"🕯️ मोमबत्ती का मोम: लंबे ऐल्केन",
  "st.g":"गैस","st.l":"द्रव","st.s":"ठोस",
  "v.name":"नाम","v.f":"सूत्र","v.M":"मोलर द्रव्यमान","v.bp":"क्वथनांक","v.st":"25 °C पर अवस्था","v.o2":"{m} g जलाने के लिए ऑक्सीजन","v.co2":"{m} g से कार्बन डाइऑक्साइड",
  "u.gmol":"{M} ग्राम/मोल",
  "t1":"{nm}, {f}: एकल आबंधों से जुड़े {n} कार्बन परमाणुओं की शृंखला, {h} हाइड्रोजन परमाणुओं के साथ। मोलर द्रव्यमान = 12 × {n} + {h} = {M}।",
  "t2":"यह {bp} °C पर उबलता है, इसलिए कमरे के ताप (25 °C) पर यह {st} है। हर अतिरिक्त CH₂ से अणु एक-दूसरे को अधिक आकर्षित करते हैं, इसलिए श्रेणी में आगे क्वथनांक बढ़ता है।",
  "t3":"पूछिए: {f} के बाद अगले सदस्य का सूत्र क्या है? (CH₂ जोड़ें: {f2}।) जो सदस्य CH₂ से भिन्न हों और एक जैसी अभिक्रिया करें, वे समजातीय श्रेणी बनाते हैं।",
  "t4.lpg":"एलपीजी मुख्यतः प्रोपेन और ब्यूटेन है। ये कमरे के ताप पर गैस हैं, पर सिलिंडर में दाब से द्रव रखी जाती हैं। रिसाव पता चलने के लिए इसमें तेज़ गंध वाला पदार्थ मिलाया जाता है: रसोई हवादार रखें।",
  "t4.cng":"सीएनजी मेथेन, CH₄, सबसे छोटा ऐल्केन है, जिसे स्टील के सिलिंडरों में लगभग 200 गुना संपीडित किया जाता है। सीएनजी से चलने वाले ऑटो और बसें डीज़ल वालों से कम कालिख छोड़ती हैं।",
  "t4.petrol":"पेट्रोल लगभग 5 से 10 कार्बन परमाणुओं वाले ऐल्केनों का मिश्रण है, जिसे रिफ़ाइनरी में प्रभाजी आसवन से कच्चे तेल से अलग किया जाता है। ऑक्टेन, C₈H₁₈, से मापा जाता है कि पेट्रोल इंजन में कितनी सहजता से जलता है।",
  "t4.candle":"मोमबत्ती का मोम (पैराफ़िन) लगभग 20 से 40 कार्बन परमाणुओं वाले ठोस ऐल्केनों का मिश्रण है। लौ मोम पिघलाती है, द्रव बत्ती पर चढ़ता है, वाष्प बनकर जलता है।",
  "c.state":"25 °C पर {st} · {bp} °C पर उबलता","c.bp":"क्वथनांक (°C)","c.n":"कार्बन परमाणु",
  "c.use.lpg":"रसोई गैस सिलिंडर","c.use.cng":"सीएनजी बस","c.use.petrol":"पेट्रोल पंप","c.use.candle":"मोमबत्ती",
  "q1":"बोर्ड पर: {n} कार्बन परमाणुओं वाला ऐल्केन। उसका सूत्र लिखिए और मोलर द्रव्यमान ज्ञात कीजिए। (C = 12, H = 1)",
  "s1a":"CₙH₂ₙ₊₂: हाइड्रोजन परमाणु = 2 × {n} + 2 = {h}",
  "q2":"एक ऐल्केन में {h} हाइड्रोजन परमाणु हैं। उसका सूत्र और नाम क्या है?",
  "q3":"{f} के पूर्ण दहन का समीकरण संतुलित कीजिए।",
  "s3a":"{n} कार्बन परमाणु {n} CO₂ बनाते हैं, और हाइड्रोजन परमाणु {w} H₂O बनाते हैं",
  "s3b":"दाईं ओर आवश्यक ऑक्सीजन परमाणु = {o}, यानी {o2} O₂",
  "s3c":"आधा O₂ नहीं लिख सकते, इसलिए सबको दोगुना करें",
  "s3d":"सभी संख्याएँ पूर्ण हैं, समीकरण संतुलित है",
  "q4":"{m} g {f} पूरी तरह जलता है। कितनी कार्बन डाइऑक्साइड बनेगी? (C = 12, H = 1, O = 16)",
  "s4a":"ईंधन की मात्रा = {m} ÷ {M} = 6.02 × 10²³ अणुओं के {k} समूह",
  "s4b":"हर अणु {n} CO₂ देता है, इसलिए CO₂ के {c} समूह बनते हैं",
  "ex.ethane":"🔄 एथेन: सांतरित और ग्रसित आकृतियाँ",
  "c.use.ethane":"C–C आबंध पर घूर्णन",
  "c.ecl":"ग्रसित",
  "c.stag":"सांतरित",
  "t4.ethane":"एथेन (प्राकृतिक गैस में) अपने C–C आबंध पर घूम सकती है। न्यूमैन प्रक्षेप उसी आबंध की सीध में देखता है: सांतरित (H परमाणु 60° दूर) सबसे स्थायी है; ग्रसित (H परमाणु एक सीध में) लगभग 12.5 kJ/मोल अधिक ऊर्जा का है।",
  "t5":"एल्केन बनाना: Ni, Pt या Pd पर एल्कीन या एल्काइन में H₂ जोड़ना (हाइड्रोजनन); शुष्क ईथर में सोडियम से दो एल्किल हैलाइड जोड़ना (वुर्ट्ज़: 2R–X + 2Na → R–R + 2Na⁠X); सोडियम कार्बोक्सिलेट को सोडा लाइम के साथ गरम करना (विकार्बोक्सिलन: एक कार्बन कम); या सोडियम कार्बोक्सिलेट विलयन का विद्युत-अपघटन (कोल्बे)।",
  "t6":"गुण: एल्केन अध्रुवीय हैं, इसलिए जल में नहीं मिलते और कम क्रियाशील हैं। सूर्य के प्रकाश में Cl₂ से मुक्त-मूलक प्रतिस्थापन करते हैं; जलकर CO₂ और H₂O देते हैं; तेज़ गरम करने पर बड़े एल्केन छोटे में टूटते हैं (ताप-अपघटन, भंजन)।",
  "t7":"संरूपण: C–C एकल आबंध पर घूमने से एक ही अणु की अलग आकृतियाँ। एथेन में अवरोध केवल लगभग 12.5 kJ/मोल है, इसलिए कमरे के ताप पर आकृतियाँ लगातार बदलती रहती हैं और अलग नहीं की जा सकतीं।",
  "q5":"वुर्ट्ज़ अभिक्रिया (शुष्क ईथर में सोडियम के साथ शिक्षक का प्रदर्शन): {r}–Br के दो अणु सोडियम से अभिक्रिया करते हैं। कौन सा एल्केन बनता है?",
  "s5b":"{k}-कार्बन वाले दो समूह जुड़ते हैं: {n} कार्बन परमाणु",
  "q6":"सोडियम लवण {s} को सोडा लाइम के साथ गरम किया जाता है। कौन सा एल्केन बनता है?",
  "s6b":"विकार्बोक्सिलन CO₂ हटाता है: {n} कार्बन → {k}",
  "q7":"एथेन सांतरित आकृति से शुरू होती है और पीछे का CH₃ समूह {a}° घूमता है। अब यह सांतरित है, ग्रसित है या बीच में?",
  "s7a":"हर 120° पर सांतरित; बीच में, सांतरित से 60° पर ग्रसित",
  "s7c":"kJ/मोल",
  "a7s":"सांतरित (न्यूनतम ऊर्जा)",
  "a7e":"ग्रसित (लगभग 12.5 kJ/मोल अधिक)",
  "a7m":"बीच की (विषमतलीय) आकृति",
  "p.bond":"आबंध का प्रकार","nk.1":"{n} C वाली एल्कीन (एक C=C)","nk.2":"{n} C वाली एल्काइन (एक C≡C)",
  "ex.unsat":"🧪 ब्रोमीन जल परीक्षण: संतृप्त या असंतृप्त?","c.use.unsat":"शिक्षक प्रदर्शन: ब्रोमीन जल","t4.unsat":"दस्तानों के साथ शिक्षक प्रदर्शन: नारंगी ब्रोमीन जल असंतृप्त यौगिक (C=C या C≡C) के साथ रंगहीन हो जाता है क्योंकि ब्रोमीन बहुआबंध पर जुड़ जाती है; एल्केन उसे नारंगी ही छोड़ती है।",
  "c.br0":"नारंगी रहता है: संतृप्त","c.br1":"रंग उड़ता है: असंतृप्त",
  "t8":"शृंखलन: कार्बन परमाणु आपस में जुड़कर लंबी शृंखलाएँ, शाखित शृंखलाएँ और वलय (साइक्लोहेक्सेन C₆H₁₂, बेंज़ीन C₆H₆) बनाते हैं, और कार्बन की संयोजकता 4 है (चतुःसंयोजकता)। केवल एकल आबंध वाले हाइड्रोकार्बन संतृप्त (एल्केन) हैं; C=C या C≡C वाले असंतृप्त (एल्कीन, एल्काइन) हैं।",
  "ts":"संतृप्त {f} की अभिक्रिया: प्रतिस्थापन। धूप में क्लोरीन हाइड्रोजन परमाणुओं को एक-एक करके हटाती है: CH₄ + Cl₂ → CH₃Cl + H⁠Cl। एल्केन स्वच्छ नीली लौ से भी जलती हैं।",
  "tu":"असंतृप्त {f} की अभिक्रिया: संकलन। निकेल उत्प्रेरक के साथ हाइड्रोजन बहुआबंध पर जुड़ती है: इसी से वनस्पति तेल को वनस्पति घी में बदला जाता है। असंतृप्त यौगिक पीली, कालिख वाली लौ से जलते हैं।",
  "q1u":"बोर्ड पर: {n} कार्बन परमाणुओं और एक {b} आबंध वाला हाइड्रोकार्बन। उसका सूत्र लिखिए और मोलर द्रव्यमान ज्ञात कीजिए। (C = 12, H = 1)",
  "s1u1":"CₙH₂ₙ (एक C=C): हाइड्रोजन परमाणु = 2 × {n} = {h}","s1u2":"CₙH₂ₙ₋₂ (एक C≡C): हाइड्रोजन परमाणु = 2 × {n} − 2 = {h}",
  "q8":"{f} संतृप्त है या असंतृप्त? इसकी विशिष्ट अभिक्रिया कौन सी है?",
  "s8a":"{n} कार्बन वाले संतृप्त हाइड्रोकार्बन में 2 × {n} + 2 = {h} हाइड्रोजन होते हैं।","s8s":"{f} में पूरी संख्या है: केवल एकल आबंध।","s8u":"{f} में कम हैं: उसमें C=C या C≡C आबंध होना चाहिए।",
  "a8s":"संतृप्त: प्रतिस्थापन (और दहन)","a8u":"असंतृप्त: संकलन (ब्रोमीन जल रंगहीन करता है)"
 },
 te:{
  "sw.lpg":"వంట గ్యాస్ (ఎల్పీజీ) లో ఎక్కువగా బ్యూటేన్, ప్రొపేన్ ఉంటాయి.","sw.cng":"సీఎన్‌జీ బస్సులు మీథేన్ వాయువుతో నడుస్తాయి.","sw.petrol":"పెట్రోల్‌లో ఎక్కువగా ఆక్టేన్, దాని లాంటి ఇంధనాలు ఉంటాయి.","sw.candle":"కొవ్వొత్తి మైనం చాలా పొడవైన ఆల్కేన్‌లతో తయారవుతుంది.","sw.ethane":"ఈథేన్ సహజ వాయువులో ఉంటుంది.","sw.unsat":"ఉపాధ్యాయుడు నారింజ రంగు బ్రోమిన్ నీటితో ఒక వాయువును పరీక్షిస్తారు (చేతి తొడుగులతో).","sw.board":"బోర్డు మీద: <b>{nm}</b>, సూత్రం {f}, దానిలో {m} g మండిస్తారు.","sw.idea":"<b>ఆల్కేన్‌లు</b> ఏక బంధాలతో కలిసిన కార్బన్ పరమాణువుల గొలుసులు, చుట్టూ హైడ్రోజన్ పరమాణువులు ఉంటాయి. ప్రతి కార్బన్ 4 బంధాలు ఏర్పరుస్తుంది, కాబట్టి n కార్బన్‌ల గొలుసుకు 2 × n + 2 హైడ్రోజన్‌లు ఉంటాయి. ప్రతి పొడవైన గొలుసు ఒక CH₂ ని కలుపుతుంది.","sw.dbl":"దీనిలో ఒక ద్విబంధం ఉంది, కాబట్టి ఇది ఆల్కేన్ <b>కాదు</b>: ఇది <b>అసంతృప్త</b> సమ్మేళనం, దీనిలో {k2} హైడ్రోజన్‌లు తక్కువ: {n} కార్బన్‌లు, {h} హైడ్రోజన్‌లు. ఇది నారింజ బ్రోమిన్ నీటిని రంగులేనిదిగా చేస్తుంది; ఆల్కేన్ దాన్ని నారింజగానే ఉంచుతుంది.","sw.tri":"దీనిలో ఒక త్రిబంధం ఉంది, కాబట్టి ఇది ఆల్కేన్ <b>కాదు</b>: ఇది <b>అసంతృప్త</b> సమ్మేళనం, దీనిలో {k2} హైడ్రోజన్‌లు తక్కువ: {n} కార్బన్‌లు, {h} హైడ్రోజన్‌లు. ఇది నారింజ బ్రోమిన్ నీటిని రంగులేనిదిగా చేస్తుంది; ఆల్కేన్ దాన్ని నారింజగానే ఉంచుతుంది.","sw.sat1":"{n} కార్బన్ → 2 × {n} + 2 = {h} హైడ్రోజన్‌లు: <b>{f}</b>, దీని బరువు 12 × {n} + {h} = {M} g ఒక మోల్‌కు.","sw.sat":"{n} కార్బన్‌లు → 2 × {n} + 2 = {h} హైడ్రోజన్‌లు: <b>{f}</b>, దీని బరువు 12 × {n} + {h} = {M} g ఒక మోల్‌కు.","sw.long":"పొడవైన గొలుసులు ఒకదానికొకటి ఎక్కువగా అంటుకుంటాయి, కాబట్టి అవి ఎక్కువ ఉష్ణోగ్రత వద్ద మరుగుతాయి.","sw.bp":"ఇది {bp} °C వద్ద మరుగుతుంది, కాబట్టి గది ఉష్ణోగ్రత (25 °C) వద్ద ఇది <b>{st}</b>.","sw.bpU":"దీని గొలుసు సుమారు {bp} °C వద్ద మరుగుతుంది, కాబట్టి గది ఉష్ణోగ్రత (25 °C) వద్ద ఇది <b>{st}</b>.","sw.burn":"{m} g మండించడానికి {o2} g ఆక్సిజన్ కావాలి, అది <b>{co2} g కార్బన్ డయాక్సైడ్</b> తయారు చేస్తుంది: ఇంధనం కంటే ఎక్కువ, ఎందుకంటే గాలిలోని ఆక్సిజన్ దానితో కలుస్తుంది.","sw.try":"ప్రయత్నించండి: కార్బన్ పరమాణువుల సంఖ్యను జరపండి, గొలుసు పెరగడం, బాష్పీభవన స్థానం పైకి ఎక్కడం చూడండి.",
  "name":"హైడ్రోకార్బన్‌లు: ఆల్కేన్‌లు, సమజాత శ్రేణి",
  "fsub":"ఆల్కేన్‌లు ఏక బంధాలతో కలిసిన కార్బన్ పరమాణువుల గొలుసులు; ప్రతి తర్వాతి సభ్యుడు ఒక CH₂ ని కలుపుతుంది",
  "idea":"ఆల్కేన్‌లు సంతృప్త హైడ్రోకార్బన్‌లు: ప్రతి కార్బన్ నాలుగు ఏక బంధాలు ఏర్పరుస్తుంది, కాబట్టి n కార్బన్ పరమాణువులున్న ఆల్కేన్‌లో 2n + 2 హైడ్రోజన్ పరమాణువులు ఉంటాయి. మీథేన్, ఈథేన్, ప్రొపేన్, బ్యూటేన్ … సమజాత శ్రేణిని ఏర్పరుస్తాయి: ప్రతి సభ్యుడు తర్వాతిదానికి CH₂ (మోలార్ ద్రవ్యరాశిలో 14) తేడాతో ఉంటుంది, రసాయన ధర్మాలు ఒకేలా ఉంటాయి, భౌతిక ధర్మాల్లో క్రమమైన మార్పు ఉంటుంది. పొడవైన గొలుసులు ఎక్కువగా ఆకర్షించుకుంటాయి, కాబట్టి బాష్పీభవన స్థానం పెరుగుతుంది: చిన్న ఆల్కేన్‌లు వాయువులు, మధ్యవి ద్రవాలు, పొడవైనవి మైనం లాంటి ఘనాలు. తగినంత గాలిలో ఆల్కేన్‌లు పూర్తిగా మండి కార్బన్ డయాక్సైడ్, నీరు ఇస్తాయి.",
  "p.n":"కార్బన్ పరమాణువుల సంఖ్య (n)","p.m":"మండిన ద్రవ్యరాశి",
  "n1":"మీథేన్","n2":"ఈథేన్","n3":"ప్రొపేన్","n4":"బ్యూటేన్","n5":"పెంటేన్","n6":"హెక్సేన్","n7":"హెప్టేన్","n8":"ఆక్టేన్","n9":"నోనేన్","n10":"డెకేన్","nbig":"{n} C పరమాణువుల ఆల్కేన్",
  "ex.lpg":"🔥 ఎల్పీజీ: ప్రొపేన్, బ్యూటేన్","ex.cng":"🚌 సీఎన్జీ: బస్సులకు మీథేన్","ex.petrol":"⛽ పెట్రోల్: ఆక్టేన్","ex.candle":"🕯️ కొవ్వొత్తి మైనం: పొడవైన ఆల్కేన్‌లు",
  "st.g":"వాయువు","st.l":"ద్రవం","st.s":"ఘనం",
  "v.name":"పేరు","v.f":"ఫార్ములా","v.M":"మోలార్ ద్రవ్యరాశి","v.bp":"బాష్పీభవన స్థానం","v.st":"25 °C వద్ద స్థితి","v.o2":"{m} g మండించడానికి ఆక్సిజన్","v.co2":"{m} g నుండి కార్బన్ డయాక్సైడ్",
  "u.gmol":"{M} గ్రా/మోల్",
  "t1":"{nm}, {f}: ఏక బంధాలతో కలిసిన {n} కార్బన్ పరమాణువుల గొలుసు, {h} హైడ్రోజన్ పరమాణువులతో. మోలార్ ద్రవ్యరాశి = 12 × {n} + {h} = {M}.",
  "t2":"ఇది {bp} °C వద్ద మరుగుతుంది, కాబట్టి గది ఉష్ణోగ్రత (25 °C) వద్ద ఇది {st}. ప్రతి అదనపు CH₂ వల్ల అణువులు ఎక్కువగా ఆకర్షించుకుంటాయి, కాబట్టి శ్రేణిలో ముందుకు వెళ్లే కొద్దీ బాష్పీభవన స్థానం పెరుగుతుంది.",
  "t3":"అడగండి: {f} తర్వాతి సభ్యుడి ఫార్ములా ఏమిటి? (CH₂ కలపండి: {f2}.) CH₂ తేడాతో ఉండి ఒకేలా చర్య జరిపే సభ్యులు సమజాత శ్రేణి అవుతాయి.",
  "t4.lpg":"ఎల్పీజీ ముఖ్యంగా ప్రొపేన్, బ్యూటేన్. ఇవి గది ఉష్ణోగ్రత వద్ద వాయువులు, కానీ సిలిండర్‌లో పీడనంతో ద్రవంగా ఉంచుతారు. లీకేజీ తెలిసేలా ఘాటైన వాసన గల పదార్థం కలుపుతారు: వంటగదిలో గాలి ఆడేలా చూడండి.",
  "t4.cng":"సీఎన్జీ అంటే మీథేన్, CH₄, అతి చిన్న ఆల్కేన్, ఉక్కు సిలిండర్లలో సుమారు 200 రెట్లు సంపీడనం చేస్తారు. సీఎన్జీతో నడిచే ఆటోలు, బస్సులు డీజిల్ వాటి కంటే తక్కువ మసి విడుదల చేస్తాయి.",
  "t4.petrol":"పెట్రోల్ సుమారు 5 నుండి 10 కార్బన్ పరమాణువులున్న ఆల్కేన్‌ల మిశ్రమం, రిఫైనరీలో అంశిక స్వేదనంతో ముడి చమురు నుండి వేరుచేస్తారు. పెట్రోల్ ఇంజిన్‌లో ఎంత సాఫీగా మండుతుందో కొలవడానికి ఆక్టేన్, C₈H₁₈ ను వాడతారు.",
  "t4.candle":"కొవ్వొత్తి మైనం (పారాఫిన్) సుమారు 20 నుండి 40 కార్బన్ పరమాణువులున్న ఘన ఆల్కేన్‌ల మిశ్రమం. మంట మైనాన్ని కరిగిస్తుంది, ద్రవం వత్తి మీదకు ఎక్కి ఆవిరై మండుతుంది.",
  "c.state":"25 °C వద్ద {st} · {bp} °C వద్ద మరుగుతుంది","c.bp":"బాష్పీభవన స్థానం (°C)","c.n":"కార్బన్ పరమాణువులు",
  "c.use.lpg":"వంట గ్యాస్ సిలిండర్","c.use.cng":"సీఎన్జీ బస్సు","c.use.petrol":"పెట్రోల్ బంక్","c.use.candle":"కొవ్వొత్తి",
  "q1":"బోర్డుపై: {n} కార్బన్ పరమాణువుల ఆల్కేన్. దాని ఫార్ములా రాసి మోలార్ ద్రవ్యరాశి కనుగొనండి. (C = 12, H = 1)",
  "s1a":"CₙH₂ₙ₊₂: హైడ్రోజన్ పరమాణువులు = 2 × {n} + 2 = {h}",
  "q2":"ఒక ఆల్కేన్‌లో {h} హైడ్రోజన్ పరమాణువులు ఉన్నాయి. దాని ఫార్ములా, పేరు ఏమిటి?",
  "q3":"{f} పూర్తి దహన సమీకరణాన్ని తుల్యం చేయండి.",
  "s3a":"{n} కార్బన్ పరమాణువులు {n} CO₂ ఇస్తాయి, హైడ్రోజన్ పరమాణువులు {w} H₂O ఇస్తాయి",
  "s3b":"కుడివైపు కావలసిన ఆక్సిజన్ పరమాణువులు = {o}, అంటే {o2} O₂",
  "s3c":"సగం O₂ రాయలేం, కాబట్టి అన్నింటినీ రెట్టింపు చేయండి",
  "s3d":"అన్నీ పూర్ణ సంఖ్యలే, సమీకరణం తుల్యమైంది",
  "q4":"{m} g {f} పూర్తిగా మండుతుంది. ఎంత కార్బన్ డయాక్సైడ్ ఏర్పడుతుంది? (C = 12, H = 1, O = 16)",
  "s4a":"ఇంధన పరిమాణం = {m} ÷ {M} = 6.02 × 10²³ అణువుల {k} సమూహాలు",
  "s4b":"ప్రతి అణువు {n} CO₂ ఇస్తుంది, కాబట్టి CO₂ యొక్క {c} సమూహాలు ఏర్పడతాయి",
  "ex.ethane":"🔄 ఈథేన్: అస్థిరిత, గ్రస్త రూపాలు",
  "c.use.ethane":"C–C బంధం చుట్టూ భ్రమణం",
  "c.ecl":"గ్రస్త",
  "c.stag":"అస్థిరిత",
  "t4.ethane":"ఈథేన్ (సహజ వాయువులో) తన C–C బంధం చుట్టూ తిరగగలదు. న్యూమన్ ప్రక్షేపం ఆ బంధం వెంట చూస్తుంది: అస్థిరిత రూపం (H పరమాణువులు 60° దూరం) అత్యంత స్థిరం; గ్రస్త రూపం (H పరమాణువులు ఒకే వరుసలో) సుమారు 12.5 kJ/మోల్ ఎక్కువ.",
  "t5":"ఆల్కేన్‌ల తయారీ: Ni, Pt లేదా Pd పై ఆల్కీన్ లేదా ఆల్కైన్‌కు H₂ కలపడం (హైడ్రోజనీకరణం); పొడి ఈథర్‌లో సోడియంతో రెండు ఆల్కైల్ హాలైడ్‌లను కలపడం (వర్ట్జ్: 2R–X + 2Na → R–R + 2Na⁠X); సోడియం కార్బాక్సిలేట్‌ను సోడా సున్నంతో వేడి చేయడం (డీకార్బాక్సిలీకరణం: ఒక కార్బన్ తక్కువ); లేదా సోడియం కార్బాక్సిలేట్ ద్రావణం విద్యుద్విశ్లేషణ (కోల్బే).",
  "t6":"ధర్మాలు: ఆల్కేన్‌లు అధ్రువం, కాబట్టి నీటిలో కలవవు, తక్కువ చర్యాశీలత. సూర్యకాంతిలో Cl₂ తో స్వేచ్ఛా ప్రాతిపదిక ప్రతిక్షేపణ చేస్తాయి; మండి CO₂, H₂O ఇస్తాయి; బాగా వేడి చేస్తే పెద్ద ఆల్కేన్‌లు చిన్నవిగా విరుగుతాయి (ఉష్ణ విఘటనం).",
  "t7":"సంరూపాలు: C–C ఏకబంధం చుట్టూ తిరగడం వల్ల ఒకే అణువుకు వచ్చే వేర్వేరు ఆకారాలు. ఈథేన్‌లో అవరోధం సుమారు 12.5 kJ/మోల్ మాత్రమే, కాబట్టి గది ఉష్ణోగ్రత వద్ద ఆకారాలు నిరంతరం మారుతుంటాయి, వేరు చేయలేము.",
  "q5":"వర్ట్జ్ చర్య (పొడి ఈథర్‌లో సోడియంతో ఉపాధ్యాయుని ప్రదర్శన): {r}–Br యొక్క రెండు అణువులు సోడియంతో చర్య జరుపుతాయి. ఏ ఆల్కేన్ ఏర్పడుతుంది?",
  "s5b":"{k} కార్బన్‌ల రెండు సమూహాలు కలుస్తాయి: {n} కార్బన్ పరమాణువులు",
  "q6":"సోడియం లవణం {s} ను సోడా సున్నంతో వేడి చేశారు. ఏ ఆల్కేన్ ఏర్పడుతుంది?",
  "s6b":"డీకార్బాక్సిలీకరణం CO₂ ను తొలగిస్తుంది: {n} కార్బన్‌లు → {k}",
  "q7":"ఈథేన్ అస్థిరిత రూపంలో మొదలై వెనుక CH₃ సమూహం {a}° తిరుగుతుంది. ఇప్పుడు అస్థిరితమా, గ్రస్తమా, లేదా మధ్యలోనా?",
  "s7a":"ప్రతి 120° కి అస్థిరిత; మధ్యలో, అస్థిరితం నుండి 60° వద్ద గ్రస్త",
  "s7c":"kJ/మోల్",
  "a7s":"అస్థిరిత (కనిష్ఠ శక్తి)",
  "a7e":"గ్రస్త (సుమారు 12.5 kJ/మోల్ ఎక్కువ)",
  "a7m":"మధ్యస్థ (వక్ర) రూపం",
  "p.bond":"బంధం రకం","nk.1":"{n} C ఆల్కీన్ (ఒక C=C)","nk.2":"{n} C ఆల్కైన్ (ఒక C≡C)",
  "ex.unsat":"🧪 బ్రోమిన్ నీటి పరీక్ష: సంతృప్తమా అసంతృప్తమా?","c.use.unsat":"ఉపాధ్యాయ ప్రదర్శన: బ్రోమిన్ నీరు","t4.unsat":"చేతి తొడుగులతో ఉపాధ్యాయ ప్రదర్శన: నారింజ రంగు బ్రోమిన్ నీరు అసంతృప్త సమ్మేళనంతో (C=C లేదా C≡C) రంగు కోల్పోతుంది, ఎందుకంటే బ్రోమిన్ బహుబంధంపై సంకలనం చెందుతుంది; ఆల్కేన్ దాన్ని నారింజగానే ఉంచుతుంది.",
  "c.br0":"నారింజగానే: సంతృప్తం","c.br1":"రంగు పోతుంది: అసంతృప్తం",
  "t8":"శృంఖలనం: కార్బన్ పరమాణువులు ఒకదానితో ఒకటి కలిసి పొడవైన గొలుసులు, శాఖా గొలుసులు, వలయాలు (సైక్లోహెక్సేన్ C₆H₁₂, బెంజీన్ C₆H₆) ఏర్పరుస్తాయి; కార్బన్ సంయోజకత 4 (చతుస్సంయోజకత). ఏకబంధాలు మాత్రమే ఉన్న హైడ్రోకార్బన్‌లు సంతృప్తాలు (ఆల్కేన్‌లు); C=C లేదా C≡C ఉన్నవి అసంతృప్తాలు (ఆల్కీన్‌లు, ఆల్కైన్‌లు).",
  "ts":"సంతృప్త {f} చర్య: ప్రతిక్షేపణ. ఎండలో క్లోరిన్ హైడ్రోజన్ పరమాణువులను ఒక్కొక్కటిగా ప్రతిక్షేపిస్తుంది: CH₄ + Cl₂ → CH₃Cl + H⁠Cl. ఆల్కేన్‌లు శుభ్రమైన నీలి మంటతో మండుతాయి.",
  "tu":"అసంతృప్త {f} చర్య: సంకలనం. నికెల్ ఉత్ప్రేరకంతో హైడ్రోజన్ బహుబంధంపై చేరుతుంది: ఇలాగే వంట నూనెలను వనస్పతిగా మారుస్తారు. అసంతృప్త సమ్మేళనాలు మసితో పసుపు మంటతో మండుతాయి.",
  "q1u":"బోర్డుపై: {n} కార్బన్ పరమాణువులు, ఒక {b} బంధం ఉన్న హైడ్రోకార్బన్. దాని ఫార్ములా రాసి, మోలార్ ద్రవ్యరాశి కనుగొనండి. (C = 12, H = 1)",
  "s1u1":"CₙH₂ₙ (ఒక C=C): హైడ్రోజన్ పరమాణువులు = 2 × {n} = {h}","s1u2":"CₙH₂ₙ₋₂ (ఒక C≡C): హైడ్రోజన్ పరమాణువులు = 2 × {n} − 2 = {h}",
  "q8":"{f} సంతృప్తమా అసంతృప్తమా? దానికి సాధారణమైన చర్య ఏది?",
  "s8a":"{n} కార్బన్‌ల సంతృప్త హైడ్రోకార్బన్‌లో 2 × {n} + 2 = {h} హైడ్రోజన్‌లు ఉంటాయి.","s8s":"{f} లో పూర్తి సంఖ్య ఉంది: ఏకబంధాలు మాత్రమే.","s8u":"{f} లో తక్కువ ఉన్నాయి: C=C లేదా C≡C బంధం ఉండాలి.",
  "a8s":"సంతృప్తం: ప్రతిక్షేపణ (దహనం కూడా)","a8u":"అసంతృప్తం: సంకలనం (బ్రోమిన్ నీటి రంగు పోగొడుతుంది)"
 },
 ta:{
  "sw.lpg":"சமையல் எரிவாயு (எல்பிஜி) பெரும்பாலும் பியூட்டேனும் புரொப்பேனும் ஆகும்.","sw.cng":"சிஎன்ஜி பேருந்துகள் மீத்தேன் வாயுவில் ஓடுகின்றன.","sw.petrol":"பெட்ரோல் பெரும்பாலும் ஆக்டேனும் அதைப் போன்ற எரிபொருள்களும் ஆகும்.","sw.candle":"மெழுகுவர்த்தி மெழுகு மிக நீண்ட ஆல்கேன்களால் ஆனது.","sw.ethane":"ஈத்தேன் இயற்கை எரிவாயுவில் காணப்படுகிறது.","sw.unsat":"ஆசிரியர் ஆரஞ்சு நிறப் புரோமின் நீரால் ஒரு வாயுவைச் சோதிக்கிறார் (கையுறைகள் அணிந்து).","sw.board":"பலகையில்: <b>{nm}</b>, வாய்பாடு {f}; அதில் {m} g எரிக்கப்படுகிறது.","sw.idea":"<b>ஆல்கேன்கள்</b> ஒற்றைப் பிணைப்புகளால் இணைந்த கார்பன் அணுக்களின் சங்கிலிகள், சுற்றிலும் ஹைட்ரஜன் அணுக்கள் இருக்கும். ஒவ்வொரு கார்பனும் 4 பிணைப்புகளை உருவாக்குகிறது, எனவே n கார்பன்கள் கொண்ட சங்கிலியில் 2 × n + 2 ஹைட்ரஜன்கள் இருக்கும். ஒவ்வொரு நீண்ட சங்கிலியும் ஒரு CH₂ ஐக் கூட்டுகிறது.","sw.dbl":"இதில் ஓர் இரட்டைப் பிணைப்பு உள்ளது, எனவே இது ஆல்கேன் <b>அல்ல</b>: இது <b>நிறைவுறாத</b> சேர்மம், இதில் {k2} ஹைட்ரஜன்கள் குறைவு: {n} கார்பன்கள், {h} ஹைட்ரஜன்கள். இது ஆரஞ்சுப் புரோமின் நீரை நிறமற்றதாக்கும்; ஆல்கேன் அதை ஆரஞ்சாகவே விடும்.","sw.tri":"இதில் ஒரு முப்பிணைப்பு உள்ளது, எனவே இது ஆல்கேன் <b>அல்ல</b>: இது <b>நிறைவுறாத</b> சேர்மம், இதில் {k2} ஹைட்ரஜன்கள் குறைவு: {n} கார்பன்கள், {h} ஹைட்ரஜன்கள். இது ஆரஞ்சுப் புரோமின் நீரை நிறமற்றதாக்கும்; ஆல்கேன் அதை ஆரஞ்சாகவே விடும்.","sw.sat1":"{n} கார்பன் → 2 × {n} + 2 = {h} ஹைட்ரஜன்கள்: <b>{f}</b>, இதன் எடை 12 × {n} + {h} = {M} g ஒரு மோலுக்கு.","sw.sat":"{n} கார்பன்கள் → 2 × {n} + 2 = {h} ஹைட்ரஜன்கள்: <b>{f}</b>, இதன் எடை 12 × {n} + {h} = {M} g ஒரு மோலுக்கு.","sw.long":"நீண்ட சங்கிலிகள் ஒன்றோடொன்று அதிகம் ஒட்டிக்கொள்கின்றன, எனவே அவை அதிக வெப்பநிலையில் கொதிக்கின்றன.","sw.bp":"இது {bp} °C வெப்பநிலையில் கொதிக்கிறது, எனவே அறை வெப்பநிலையில் (25 °C) இது ஒரு <b>{st}</b>.","sw.bpU":"இதன் சங்கிலி ஏறக்குறைய {bp} °C வெப்பநிலையில் கொதிக்கிறது, எனவே அறை வெப்பநிலையில் (25 °C) இது ஒரு <b>{st}</b>.","sw.burn":"{m} g எரிக்க {o2} g ஆக்சிஜன் தேவை; அது <b>{co2} g கார்பன் டை ஆக்சைடு</b> உருவாக்குகிறது: எரிபொருளை விட அதிகம், ஏனெனில் காற்றிலுள்ள ஆக்சிஜன் அதனுடன் சேர்கிறது.","sw.try":"முயன்று பாருங்கள்: கார்பன் அணுக்களின் எண்ணிக்கையை நகர்த்தி, சங்கிலி வளர்வதையும் கொதிநிலை ஏறுவதையும் பாருங்கள்.",
  "name":"ஹைட்ரோகார்பன்கள்: ஆல்கேன்கள், ஒருபடித்தான வரிசை",
  "fsub":"ஆல்கேன்கள் ஒற்றைப் பிணைப்புகளால் இணைந்த கார்பன் அணுக்களின் சங்கிலிகள்; ஒவ்வொரு அடுத்த உறுப்பும் ஒரு CH₂ அலகைச் சேர்க்கிறது",
  "idea":"ஆல்கேன்கள் நிறைவுற்ற ஹைட்ரோகார்பன்கள்: ஒவ்வொரு கார்பனும் நான்கு ஒற்றைப் பிணைப்புகளை உருவாக்குகிறது, எனவே n கார்பன் அணுக்கள் கொண்ட ஆல்கேனில் 2n + 2 ஹைட்ரஜன் அணுக்கள் இருக்கும். மீத்தேன், ஈத்தேன், புரொப்பேன், பியூட்டேன் … ஒருபடித்தான வரிசையை உருவாக்குகின்றன: ஒவ்வொன்றும் அடுத்ததிலிருந்து CH₂ (மோலார் நிறையில் 14) வேறுபடுகிறது, வேதிப் பண்புகள் ஒத்திருக்கும், இயற்பியல் பண்புகளில் சீரான மாற்றம் இருக்கும். நீண்ட சங்கிலிகள் ஒன்றையொன்று அதிகம் ஈர்ப்பதால் கொதிநிலை உயர்கிறது: சிறிய ஆல்கேன்கள் வாயுக்கள், நடுத்தரமானவை திரவங்கள், நீண்டவை மெழுகு போன்ற திண்மங்கள். போதுமான காற்றில் ஆல்கேன்கள் முழுமையாக எரிந்து கார்பன் டை ஆக்சைடும் நீரும் தருகின்றன.",
  "p.n":"கார்பன் அணுக்களின் எண்ணிக்கை (n)","p.m":"எரிந்த நிறை",
  "n1":"மீத்தேன்","n2":"ஈத்தேன்","n3":"புரொப்பேன்","n4":"பியூட்டேன்","n5":"பென்டேன்","n6":"ஹெக்சேன்","n7":"ஹெப்டேன்","n8":"ஆக்டேன்","n9":"நோனேன்","n10":"டெக்கேன்","nbig":"{n} C அணுக்கள் கொண்ட ஆல்கேன்",
  "ex.lpg":"🔥 எல்பிஜி: புரொப்பேன், பியூட்டேன்","ex.cng":"🚌 சிஎன்ஜி: பேருந்துகளுக்கு மீத்தேன்","ex.petrol":"⛽ பெட்ரோல்: ஆக்டேன்","ex.candle":"🕯️ மெழுகுவர்த்தி மெழுகு: நீண்ட ஆல்கேன்கள்",
  "st.g":"வாயு","st.l":"திரவம்","st.s":"திண்மம்",
  "v.name":"பெயர்","v.f":"வாய்பாடு","v.M":"மோலார் நிறை","v.bp":"கொதிநிலை","v.st":"25 °C இல் நிலை","v.o2":"{m} g எரிக்கத் தேவையான ஆக்ஸிஜன்","v.co2":"{m} g இலிருந்து கார்பன் டை ஆக்சைடு",
  "u.gmol":"{M} கி/மோல்",
  "t1":"{nm}, {f}: ஒற்றைப் பிணைப்புகளால் இணைந்த {n} கார்பன் அணுக்களின் சங்கிலி, {h} ஹைட்ரஜன் அணுக்களுடன். மோலார் நிறை = 12 × {n} + {h} = {M}.",
  "t2":"இது {bp} °C இல் கொதிக்கிறது, எனவே அறை வெப்பநிலையில் (25 °C) இது {st}. ஒவ்வொரு கூடுதல் CH₂ உம் மூலக்கூறுகளை அதிகம் ஈர்க்கச் செய்வதால் வரிசையில் கொதிநிலை உயர்கிறது.",
  "t3":"கேளுங்கள்: {f} க்கு அடுத்த உறுப்பின் வாய்பாடு என்ன? (CH₂ சேர்க்கவும்: {f2}.) CH₂ வேறுபாட்டுடன் ஒரே மாதிரி வினைபுரியும் உறுப்புகள் ஒருபடித்தான வரிசையை உருவாக்குகின்றன.",
  "t4.lpg":"எல்பிஜி பெரும்பாலும் புரொப்பேன், பியூட்டேன். இவை அறை வெப்பநிலையில் வாயுக்கள், ஆனால் உருளையில் அழுத்தத்தில் திரவமாக வைக்கப்படுகின்றன. கசிவு தெரிய கடும் மணமுள்ள பொருள் சேர்க்கப்படுகிறது: சமையலறையில் காற்றோட்டம் வேண்டும்.",
  "t4.cng":"சிஎன்ஜி என்பது மீத்தேன், CH₄, மிகச் சிறிய ஆல்கேன், எஃகு உருளைகளில் சுமார் 200 மடங்கு அழுத்தப்படுகிறது. சிஎன்ஜியில் ஓடும் ஆட்டோக்களும் பேருந்துகளும் டீசல் வண்டிகளை விடக் குறைந்த புகைக்கரியை வெளியிடுகின்றன.",
  "t4.petrol":"பெட்ரோல் சுமார் 5 முதல் 10 கார்பன் அணுக்கள் கொண்ட ஆல்கேன்களின் கலவை, சுத்திகரிப்பு ஆலையில் பின்னக் காய்ச்சி வடித்தல் மூலம் கச்சா எண்ணெயிலிருந்து பிரிக்கப்படுகிறது. பெட்ரோல் இயந்திரத்தில் எவ்வளவு சீராக எரிகிறது என்பதை அளக்க ஆக்டேன், C₈H₁₈ பயன்படுகிறது.",
  "t4.candle":"மெழுகுவர்த்தி மெழுகு (பாரஃபின்) சுமார் 20 முதல் 40 கார்பன் அணுக்கள் கொண்ட திண்ம ஆல்கேன்களின் கலவை. சுடர் மெழுகை உருக்குகிறது, திரவம் திரியில் ஏறி ஆவியாகி எரிகிறது.",
  "c.state":"25 °C இல் {st} · {bp} °C இல் கொதிக்கும்","c.bp":"கொதிநிலை (°C)","c.n":"கார்பன் அணுக்கள்",
  "c.use.lpg":"சமையல் எரிவாயு உருளை","c.use.cng":"சிஎன்ஜி பேருந்து","c.use.petrol":"பெட்ரோல் நிலையம்","c.use.candle":"மெழுகுவர்த்தி",
  "q1":"பலகையில்: {n} கார்பன் அணுக்கள் கொண்ட ஆல்கேன். அதன் வாய்பாட்டை எழுதி மோலார் நிறையைக் காண்க. (C = 12, H = 1)",
  "s1a":"CₙH₂ₙ₊₂: ஹைட்ரஜன் அணுக்கள் = 2 × {n} + 2 = {h}",
  "q2":"ஒரு ஆல்கேனில் {h} ஹைட்ரஜன் அணுக்கள் உள்ளன. அதன் வாய்பாடும் பெயரும் என்ன?",
  "q3":"{f} இன் முழு எரிதல் சமன்பாட்டைச் சமன் செய்க.",
  "s3a":"{n} கார்பன் அணுக்கள் {n} CO₂ தருகின்றன, ஹைட்ரஜன் அணுக்கள் {w} H₂O தருகின்றன",
  "s3b":"வலப்பக்கம் தேவையான ஆக்ஸிஜன் அணுக்கள் = {o}, அதாவது {o2} O₂",
  "s3c":"அரை O₂ எழுத முடியாது, எனவே எல்லாவற்றையும் இரட்டிப்பாக்குக",
  "s3d":"எல்லா எண்களும் முழு எண்கள், சமன்பாடு சமன் ஆனது",
  "q4":"{m} g {f} முழுமையாக எரிகிறது. எவ்வளவு கார்பன் டை ஆக்சைடு உருவாகும்? (C = 12, H = 1, O = 16)",
  "s4a":"எரிபொருள் அளவு = {m} ÷ {M} = 6.02 × 10²³ மூலக்கூறுகளின் {k} தொகுதிகள்",
  "s4b":"ஒவ்வொரு மூலக்கூறும் {n} CO₂ தருகிறது, எனவே CO₂ இன் {c} தொகுதிகள் உருவாகின்றன",
  "ex.ethane":"🔄 ஈத்தேன்: எதிர்வச, மறைவச வடிவங்கள்",
  "c.use.ethane":"C–C பிணைப்பைச் சுற்றிச் சுழற்சி",
  "c.ecl":"மறைவச",
  "c.stag":"எதிர்வச",
  "t4.ethane":"ஈத்தேன் (இயற்கை வாயுவில்) தன் C–C பிணைப்பைச் சுற்றிச் சுழலும். நியூமன் வீழ்ப்பு அந்தப் பிணைப்பின் வழியே பார்க்கிறது: எதிர்வச அமைப்பு (H அணுக்கள் 60° இடைவெளி) மிக நிலையானது; மறைவச அமைப்பு (H அணுக்கள் ஒரே நேர்கோட்டில்) சுமார் 12.5 kJ/மோல் அதிகம்.",
  "t5":"ஆல்கேன்கள் தயாரிப்பு: Ni, Pt அல்லது Pd மீது ஆல்கீன் அல்லது ஆல்கைனுடன் H₂ சேர்த்தல் (ஹைட்ரஜனேற்றம்); உலர் ஈதரில் சோடியத்துடன் இரண்டு ஆல்கைல் ஹாலைடுகளை இணைத்தல் (உர்ட்ஸ்: 2R–X + 2Na → R–R + 2Na⁠X); சோடியம் கார்பாக்சிலேட்டைச் சோடா சுண்ணாம்புடன் சூடாக்குதல் (கார்பாக்சில் நீக்கம்: ஒரு கார்பன் குறைவு); அல்லது சோடியம் கார்பாக்சிலேட் கரைசலின் மின்னாற்பகுப்பு (கோல்பே).",
  "t6":"பண்புகள்: ஆல்கேன்கள் முனைவற்றவை; எனவே நீருடன் கலக்காது, குறைந்த வினைத்திறன். சூரிய ஒளியில் Cl₂ உடன் தனி உறுப்பு பதிலீடு செய்கின்றன; எரிந்து CO₂, H₂O தருகின்றன; அதிக வெப்பத்தில் பெரிய ஆல்கேன்கள் சிறியவையாக உடைகின்றன (வெப்பச் சிதைவு).",
  "t7":"வச அமைப்புகள்: C–C ஒற்றைப் பிணைப்பைச் சுற்றிச் சுழல்வதால் ஒரே மூலக்கூறுக்குக் கிடைக்கும் வெவ்வேறு வடிவங்கள். ஈத்தேனில் தடை சுமார் 12.5 kJ/மோல் மட்டுமே; எனவே அறை வெப்பநிலையில் வடிவங்கள் தொடர்ந்து மாறுகின்றன, பிரிக்க முடியாது.",
  "q5":"உர்ட்ஸ் வினை (உலர் ஈதரில் சோடியத்துடன் ஆசிரியர் செய்முறை): {r}–Br இன் இரண்டு மூலக்கூறுகள் சோடியத்துடன் வினைபுரிகின்றன. எந்த ஆல்கேன் உருவாகும்?",
  "s5b":"{k} கார்பன் கொண்ட இரண்டு தொகுதிகள் இணைகின்றன: {n} கார்பன் அணுக்கள்",
  "q6":"சோடியம் உப்பு {s} சோடா சுண்ணாம்புடன் சூடாக்கப்படுகிறது. எந்த ஆல்கேன் உருவாகும்?",
  "s6b":"கார்பாக்சில் நீக்கம் CO₂ ஐ அகற்றுகிறது: {n} கார்பன் → {k}",
  "q7":"ஈத்தேன் எதிர்வச வடிவில் தொடங்கி, பின்புற CH₃ தொகுதி {a}° சுழல்கிறது. இப்போது எதிர்வசமா, மறைவசமா, இடையிலா?",
  "s7a":"ஒவ்வொரு 120° க்கும் எதிர்வச; இடையில், எதிர்வசத்திலிருந்து 60° இல் மறைவச",
  "s7c":"kJ/மோல்",
  "a7s":"எதிர்வச (குறைந்த ஆற்றல்)",
  "a7e":"மறைவச (சுமார் 12.5 kJ/மோல் அதிகம்)",
  "a7m":"இடைப்பட்ட (சாய்வு) வடிவம்",
  "p.bond":"பிணைப்பு வகை","nk.1":"{n} C ஆல்கீன் (ஒரு C=C)","nk.2":"{n} C ஆல்கைன் (ஒரு C≡C)",
  "ex.unsat":"🧪 புரோமின் நீர் சோதனை: நிறைவுற்றதா நிறைவுறாததா?","c.use.unsat":"ஆசிரியர் செய்முறை: புரோமின் நீர்","t4.unsat":"கையுறையுடன் ஆசிரியர் செய்முறை: ஆரஞ்சு நிற புரோமின் நீர் நிறைவுறாத சேர்மத்துடன் (C=C அல்லது C≡C) நிறம் இழக்கிறது, ஏனெனில் புரோமின் பல்பிணைப்பில் சேர்கிறது; ஆல்கேன் அதை ஆரஞ்சாகவே விடுகிறது.",
  "c.br0":"ஆரஞ்சாகவே: நிறைவுற்றது","c.br1":"நிறம் மங்குகிறது: நிறைவுறாதது",
  "t8":"சங்கிலித் தொடராக்கம்: கார்பன் அணுக்கள் ஒன்றோடொன்று இணைந்து நீண்ட சங்கிலிகள், கிளைச் சங்கிலிகள், வளையங்கள் (சைக்ளோஹெக்சேன் C₆H₁₂, பென்சீன் C₆H₆) உருவாக்குகின்றன; கார்பனின் இணைதிறன் 4 (நான்கு இணைதிறன்). ஒற்றைப் பிணைப்புகள் மட்டும் உள்ள ஹைட்ரோகார்பன்கள் நிறைவுற்றவை (ஆல்கேன்கள்); C=C அல்லது C≡C உள்ளவை நிறைவுறாதவை (ஆல்கீன்கள், ஆல்கைன்கள்).",
  "ts":"நிறைவுற்ற {f} இன் வினை: பதிலீடு. சூரிய ஒளியில் குளோரின் ஹைட்ரஜன் அணுக்களை ஒவ்வொன்றாக மாற்றுகிறது: CH₄ + Cl₂ → CH₃Cl + H⁠Cl. ஆல்கேன்கள் தூய நீலச் சுடருடனும் எரிகின்றன.",
  "tu":"நிறைவுறாத {f} இன் வினை: சேர்ப்பு. நிக்கல் வினையூக்கியுடன் ஹைட்ரஜன் பல்பிணைப்பில் சேர்கிறது: இப்படித்தான் தாவர எண்ணெய்கள் வனஸ்பதியாக மாற்றப்படுகின்றன. நிறைவுறாத சேர்மங்கள் கரியுள்ள மஞ்சள் சுடருடன் எரிகின்றன.",
  "q1u":"பலகையில்: {n} கார்பன் அணுக்களும் ஒரு {b} பிணைப்பும் உள்ள ஹைட்ரோகார்பன். அதன் வாய்ப்பாட்டை எழுதி மோலார் நிறையைக் காண்க. (C = 12, H = 1)",
  "s1u1":"CₙH₂ₙ (ஒரு C=C): ஹைட்ரஜன் அணுக்கள் = 2 × {n} = {h}","s1u2":"CₙH₂ₙ₋₂ (ஒரு C≡C): ஹைட்ரஜன் அணுக்கள் = 2 × {n} − 2 = {h}",
  "q8":"{f} நிறைவுற்றதா நிறைவுறாததா? அதற்கு வழக்கமான வினை எது?",
  "s8a":"{n} கார்பன்கள் கொண்ட நிறைவுற்ற ஹைட்ரோகார்பனில் 2 × {n} + 2 = {h} ஹைட்ரஜன்கள் உள்ளன.","s8s":"{f} இல் முழு எண்ணிக்கை உள்ளது: ஒற்றைப் பிணைப்புகள் மட்டும்.","s8u":"{f} இல் குறைவு: அதில் C=C அல்லது C≡C பிணைப்பு இருக்க வேண்டும்.",
  "a8s":"நிறைவுற்றது: பதிலீடு (எரிதலும்)","a8u":"நிறைவுறாதது: சேர்ப்பு (புரோமின் நீரின் நிறத்தை நீக்கும்)"
 },
 kn:{
  "sw.lpg":"ಅಡುಗೆ ಅನಿಲ (ಎಲ್‌ಪಿಜಿ) ಹೆಚ್ಚಾಗಿ ಬ್ಯೂಟೇನ್ ಮತ್ತು ಪ್ರೊಪೇನ್.","sw.cng":"ಸಿಎನ್‌ಜಿ ಬಸ್‌ಗಳು ಮೀಥೇನ್ ಅನಿಲದಿಂದ ಓಡುತ್ತವೆ.","sw.petrol":"ಪೆಟ್ರೋಲ್ ಹೆಚ್ಚಾಗಿ ಆಕ್ಟೇನ್ ಮತ್ತು ಅದರಂತಹ ಇಂಧನಗಳು.","sw.candle":"ಮೇಣದಬತ್ತಿಯ ಮೇಣ ತುಂಬಾ ಉದ್ದದ ಆಲ್ಕೇನ್‌ಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.","sw.ethane":"ಈಥೇನ್ ನೈಸರ್ಗಿಕ ಅನಿಲದಲ್ಲಿ ಸಿಗುತ್ತದೆ.","sw.unsat":"ಶಿಕ್ಷಕರು ಕಿತ್ತಳೆ ಬಣ್ಣದ ಬ್ರೋಮಿನ್ ನೀರಿನಿಂದ ಒಂದು ಅನಿಲವನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ (ಕೈಗವಸು ಹಾಕಿಕೊಂಡು).","sw.board":"ಫಲಕದಲ್ಲಿ: <b>{nm}</b>, ಸೂತ್ರ {f}, ಮತ್ತು ಅದರ {m} g ಉರಿಸಲಾಗುತ್ತದೆ.","sw.idea":"<b>ಆಲ್ಕೇನ್‌ಗಳು</b> ಏಕಬಂಧಗಳಿಂದ ಜೋಡಿಸಲಾದ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿಗಳು, ಸುತ್ತಲೂ ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳಿರುತ್ತವೆ. ಪ್ರತಿ ಕಾರ್ಬನ್ 4 ಬಂಧಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ n ಕಾರ್ಬನ್‌ಗಳ ಸರಪಳಿಯಲ್ಲಿ 2 × n + 2 ಹೈಡ್ರೋಜನ್‌ಗಳಿರುತ್ತವೆ. ಪ್ರತಿ ಉದ್ದದ ಸರಪಳಿ ಒಂದು CH₂ ಸೇರಿಸುತ್ತದೆ.","sw.dbl":"ಇದರಲ್ಲಿ ಒಂದು ದ್ವಿಬಂಧ ಇದೆ, ಆದ್ದರಿಂದ ಇದು ಆಲ್ಕೇನ್ <b>ಅಲ್ಲ</b>: ಇದು <b>ಅಸಂತೃಪ್ತ</b> ಸಂಯುಕ್ತ, ಇದರಲ್ಲಿ {k2} ಹೈಡ್ರೋಜನ್‌ಗಳು ಕಡಿಮೆ: {n} ಕಾರ್ಬನ್‌ಗಳು, {h} ಹೈಡ್ರೋಜನ್‌ಗಳು. ಇದು ಕಿತ್ತಳೆ ಬ್ರೋಮಿನ್ ನೀರನ್ನು ಬಣ್ಣರಹಿತವಾಗಿಸುತ್ತದೆ; ಆಲ್ಕೇನ್ ಅದನ್ನು ಕಿತ್ತಳೆಯಾಗಿಯೇ ಬಿಡುತ್ತದೆ.","sw.tri":"ಇದರಲ್ಲಿ ಒಂದು ತ್ರಿಬಂಧ ಇದೆ, ಆದ್ದರಿಂದ ಇದು ಆಲ್ಕೇನ್ <b>ಅಲ್ಲ</b>: ಇದು <b>ಅಸಂತೃಪ್ತ</b> ಸಂಯುಕ್ತ, ಇದರಲ್ಲಿ {k2} ಹೈಡ್ರೋಜನ್‌ಗಳು ಕಡಿಮೆ: {n} ಕಾರ್ಬನ್‌ಗಳು, {h} ಹೈಡ್ರೋಜನ್‌ಗಳು. ಇದು ಕಿತ್ತಳೆ ಬ್ರೋಮಿನ್ ನೀರನ್ನು ಬಣ್ಣರಹಿತವಾಗಿಸುತ್ತದೆ; ಆಲ್ಕೇನ್ ಅದನ್ನು ಕಿತ್ತಳೆಯಾಗಿಯೇ ಬಿಡುತ್ತದೆ.","sw.sat1":"{n} ಕಾರ್ಬನ್ → 2 × {n} + 2 = {h} ಹೈಡ್ರೋಜನ್‌ಗಳು: <b>{f}</b>, ಇದರ ತೂಕ ಒಂದು ಮೋಲ್‌ಗೆ 12 × {n} + {h} = {M} g.","sw.sat":"{n} ಕಾರ್ಬನ್‌ಗಳು → 2 × {n} + 2 = {h} ಹೈಡ್ರೋಜನ್‌ಗಳು: <b>{f}</b>, ಇದರ ತೂಕ ಒಂದು ಮೋಲ್‌ಗೆ 12 × {n} + {h} = {M} g.","sw.long":"ಉದ್ದದ ಸರಪಳಿಗಳು ಒಂದಕ್ಕೊಂದು ಹೆಚ್ಚು ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವು ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತವೆ.","sw.bp":"ಇದು {bp} °C ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೋಣೆಯ ತಾಪದಲ್ಲಿ (25 °C) ಇದು <b>{st}</b>.","sw.bpU":"ಇದರ ಸರಪಳಿ ಸುಮಾರು {bp} °C ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೋಣೆಯ ತಾಪದಲ್ಲಿ (25 °C) ಇದು <b>{st}</b>.","sw.burn":"{m} g ಉರಿಸಲು {o2} g ಆಮ್ಲಜನಕ ಬೇಕು, ಅದು <b>{co2} g ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್</b> ಮಾಡುತ್ತದೆ: ಇಂಧನಕ್ಕಿಂತಲೂ ಹೆಚ್ಚು, ಏಕೆಂದರೆ ಗಾಳಿಯ ಆಮ್ಲಜನಕ ಅದಕ್ಕೆ ಸೇರುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಎಳೆಯಿರಿ, ಸರಪಳಿ ಬೆಳೆಯುವುದನ್ನೂ ಕುದಿಬಿಂದು ಏರುವುದನ್ನೂ ನೋಡಿ.",
  "name":"ಹೈಡ್ರೋಕಾರ್ಬನ್‌ಗಳು: ಆಲ್ಕೇನ್‌ಗಳು ಮತ್ತು ಸಮರೂಪ ಶ್ರೇಣಿ",
  "fsub":"ಆಲ್ಕೇನ್‌ಗಳು ಏಕಬಂಧಗಳಿಂದ ಜೋಡಿಸಿದ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿಗಳು; ಪ್ರತಿ ಮುಂದಿನ ಸದಸ್ಯ ಒಂದು CH₂ ಘಟಕ ಸೇರಿಸುತ್ತದೆ",
  "idea":"ಆಲ್ಕೇನ್‌ಗಳು ಪರ್ಯಾಪ್ತ ಹೈಡ್ರೋಕಾರ್ಬನ್‌ಗಳು: ಪ್ರತಿ ಕಾರ್ಬನ್ ನಾಲ್ಕು ಏಕಬಂಧಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ n ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳಿರುವ ಆಲ್ಕೇನ್‌ನಲ್ಲಿ 2n + 2 ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳಿರುತ್ತವೆ. ಮೀಥೇನ್, ಈಥೇನ್, ಪ್ರೊಪೇನ್, ಬ್ಯೂಟೇನ್ … ಸಮರೂಪ ಶ್ರೇಣಿಯನ್ನು ರಚಿಸುತ್ತವೆ: ಪ್ರತಿ ಸದಸ್ಯ ಮುಂದಿನದರಿಂದ CH₂ (ಮೋಲಾರ್ ರಾಶಿಯಲ್ಲಿ 14) ವ್ಯತ್ಯಾಸ ಹೊಂದಿದೆ, ರಾಸಾಯನಿಕ ಗುಣಗಳು ಹೋಲುತ್ತವೆ, ಭೌತಿಕ ಗುಣಗಳಲ್ಲಿ ಕ್ರಮಬದ್ಧ ಬದಲಾವಣೆ ಇದೆ. ಉದ್ದದ ಸರಪಳಿಗಳು ಹೆಚ್ಚು ಆಕರ್ಷಿಸುವುದರಿಂದ ಕುದಿಬಿಂದು ಏರುತ್ತದೆ: ಸಣ್ಣ ಆಲ್ಕೇನ್‌ಗಳು ಅನಿಲಗಳು, ಮಧ್ಯದವು ದ್ರವಗಳು, ಉದ್ದವಾದವು ಮೇಣದಂತಹ ಘನಗಳು. ಸಾಕಷ್ಟು ಗಾಳಿಯಲ್ಲಿ ಆಲ್ಕೇನ್‌ಗಳು ಪೂರ್ತಿ ಉರಿದು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರು ನೀಡುತ್ತವೆ.",
  "p.n":"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆ (n)","p.m":"ಉರಿದ ರಾಶಿ",
  "n1":"ಮೀಥೇನ್","n2":"ಈಥೇನ್","n3":"ಪ್ರೊಪೇನ್","n4":"ಬ್ಯೂಟೇನ್","n5":"ಪೆಂಟೇನ್","n6":"ಹೆಕ್ಸೇನ್","n7":"ಹೆಪ್ಟೇನ್","n8":"ಆಕ್ಟೇನ್","n9":"ನೋನೇನ್","n10":"ಡೆಕೇನ್","nbig":"{n} C ಪರಮಾಣುಗಳ ಆಲ್ಕೇನ್",
  "ex.lpg":"🔥 ಎಲ್‌ಪಿಜಿ: ಪ್ರೊಪೇನ್ ಮತ್ತು ಬ್ಯೂಟೇನ್","ex.cng":"🚌 ಸಿಎನ್‌ಜಿ: ಬಸ್‌ಗಳಿಗೆ ಮೀಥೇನ್","ex.petrol":"⛽ ಪೆಟ್ರೋಲ್: ಆಕ್ಟೇನ್","ex.candle":"🕯️ ಮೇಣದಬತ್ತಿಯ ಮೇಣ: ಉದ್ದ ಆಲ್ಕೇನ್‌ಗಳು",
  "st.g":"ಅನಿಲ","st.l":"ದ್ರವ","st.s":"ಘನ",
  "v.name":"ಹೆಸರು","v.f":"ಸೂತ್ರ","v.M":"ಮೋಲಾರ್ ರಾಶಿ","v.bp":"ಕುದಿಬಿಂದು","v.st":"25 °C ನಲ್ಲಿ ಸ್ಥಿತಿ","v.o2":"{m} g ಉರಿಸಲು ಆಕ್ಸಿಜನ್","v.co2":"{m} g ನಿಂದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್",
  "t1":"{nm}, {f}: ಏಕಬಂಧಗಳಿಂದ ಜೋಡಿಸಿದ {n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿ, {h} ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳೊಂದಿಗೆ. ಮೋಲಾರ್ ರಾಶಿ = 12 × {n} + {h} = {M}.",
  "t2":"ಇದು {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೊಠಡಿಯ ತಾಪದಲ್ಲಿ (25 °C) ಇದು {st}. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ CH₂ ಅಣುಗಳನ್ನು ಹೆಚ್ಚು ಆಕರ್ಷಿಸುವಂತೆ ಮಾಡುವುದರಿಂದ ಶ್ರೇಣಿಯಲ್ಲಿ ಕುದಿಬಿಂದು ಏರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: {f} ನಂತರದ ಸದಸ್ಯನ ಸೂತ್ರ ಯಾವುದು? (CH₂ ಸೇರಿಸಿ: {f2}.) CH₂ ವ್ಯತ್ಯಾಸವಿದ್ದು ಒಂದೇ ರೀತಿ ವರ್ತಿಸುವ ಸದಸ್ಯರು ಸಮರೂಪ ಶ್ರೇಣಿ ರಚಿಸುತ್ತಾರೆ.",
  "t4.lpg":"ಎಲ್‌ಪಿಜಿ ಮುಖ್ಯವಾಗಿ ಪ್ರೊಪೇನ್ ಮತ್ತು ಬ್ಯೂಟೇನ್. ಇವು ಕೊಠಡಿಯ ತಾಪದಲ್ಲಿ ಅನಿಲಗಳು, ಆದರೆ ಸಿಲಿಂಡರ್‌ನಲ್ಲಿ ಒತ್ತಡದಿಂದ ದ್ರವವಾಗಿ ಇಡುತ್ತಾರೆ. ಸೋರಿಕೆ ತಿಳಿಯಲು ತೀವ್ರ ವಾಸನೆಯ ವಸ್ತು ಸೇರಿಸುತ್ತಾರೆ: ಅಡುಗೆಮನೆಯಲ್ಲಿ ಗಾಳಿಯಾಡಲಿ.",
  "t4.cng":"ಸಿಎನ್‌ಜಿ ಎಂದರೆ ಮೀಥೇನ್, CH₄, ಅತಿ ಚಿಕ್ಕ ಆಲ್ಕೇನ್, ಉಕ್ಕಿನ ಸಿಲಿಂಡರ್‌ಗಳಲ್ಲಿ ಸುಮಾರು 200 ಪಟ್ಟು ಸಂಕುಚಿಸುತ್ತಾರೆ. ಸಿಎನ್‌ಜಿಯಿಂದ ಓಡುವ ಆಟೋ ಮತ್ತು ಬಸ್‌ಗಳು ಡೀಸೆಲ್ ವಾಹನಗಳಿಗಿಂತ ಕಡಿಮೆ ಮಸಿ ಹೊರಸೂಸುತ್ತವೆ.",
  "t4.petrol":"ಪೆಟ್ರೋಲ್ ಸುಮಾರು 5 ರಿಂದ 10 ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳಿರುವ ಆಲ್ಕೇನ್‌ಗಳ ಮಿಶ್ರಣ, ಸಂಸ್ಕರಣಾಗಾರದಲ್ಲಿ ಭಾಗಶಃ ಆಸವನದಿಂದ ಕಚ್ಚಾ ತೈಲದಿಂದ ಬೇರ್ಪಡಿಸುತ್ತಾರೆ. ಪೆಟ್ರೋಲ್ ಎಂಜಿನ್‌ನಲ್ಲಿ ಎಷ್ಟು ಸರಾಗವಾಗಿ ಉರಿಯುತ್ತದೆ ಎಂದು ಅಳೆಯಲು ಆಕ್ಟೇನ್, C₈H₁₈ ಬಳಸುತ್ತಾರೆ.",
  "t4.candle":"ಮೇಣದಬತ್ತಿಯ ಮೇಣ (ಪ್ಯಾರಾಫಿನ್) ಸುಮಾರು 20 ರಿಂದ 40 ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳಿರುವ ಘನ ಆಲ್ಕೇನ್‌ಗಳ ಮಿಶ್ರಣ. ಜ್ವಾಲೆ ಮೇಣವನ್ನು ಕರಗಿಸುತ್ತದೆ, ದ್ರವ ಬತ್ತಿಯ ಮೇಲೆ ಏರಿ ಆವಿಯಾಗಿ ಉರಿಯುತ್ತದೆ.",
  "c.state":"25 °C ನಲ್ಲಿ {st} · {bp} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ","c.bp":"ಕುದಿಬಿಂದು (°C)","c.n":"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು",
  "c.use.lpg":"ಅಡುಗೆ ಅನಿಲ ಸಿಲಿಂಡರ್","c.use.cng":"ಸಿಎನ್‌ಜಿ ಬಸ್","c.use.petrol":"ಪೆಟ್ರೋಲ್ ಬಂಕ್","c.use.candle":"ಮೇಣದಬತ್ತಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಆಲ್ಕೇನ್. ಅದರ ಸೂತ್ರ ಬರೆದು ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ. (C = 12, H = 1)",
  "s1a":"CₙH₂ₙ₊₂: ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳು = 2 × {n} + 2 = {h}",
  "q2":"ಒಂದು ಆಲ್ಕೇನ್‌ನಲ್ಲಿ {h} ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳಿವೆ. ಅದರ ಸೂತ್ರ ಮತ್ತು ಹೆಸರು ಯಾವುದು?",
  "q3":"{f} ನ ಪೂರ್ಣ ದಹನದ ಸಮೀಕರಣವನ್ನು ಸರಿದೂಗಿಸಿ.",
  "s3a":"{n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು {n} CO₂ ನೀಡುತ್ತವೆ, ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳು {w} H₂O ನೀಡುತ್ತವೆ",
  "s3b":"ಬಲಭಾಗದಲ್ಲಿ ಬೇಕಾದ ಆಕ್ಸಿಜನ್ ಪರಮಾಣುಗಳು = {o}, ಅಂದರೆ {o2} O₂",
  "s3c":"ಅರ್ಧ O₂ ಬರೆಯಲಾಗದು, ಆದ್ದರಿಂದ ಎಲ್ಲವನ್ನೂ ದ್ವಿಗುಣಗೊಳಿಸಿ",
  "s3d":"ಎಲ್ಲ ಸಂಖ್ಯೆಗಳೂ ಪೂರ್ಣಾಂಕಗಳು, ಸಮೀಕರಣ ಸರಿದೂಗಿದೆ",
  "q4":"{m} g {f} ಪೂರ್ತಿ ಉರಿಯುತ್ತದೆ. ಎಷ್ಟು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತದೆ? (C = 12, H = 1, O = 16)",
  "s4a":"ಇಂಧನದ ಪ್ರಮಾಣ = {m} ÷ {M} = 6.02 × 10²³ ಅಣುಗಳ {k} ಗುಂಪುಗಳು",
  "s4b":"ಪ್ರತಿ ಅಣು {n} CO₂ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ CO₂ ನ {c} ಗುಂಪುಗಳು ಉಂಟಾಗುತ್ತವೆ",
  "ex.ethane":"🔄 ಈಥೇನ್: ಸಾಂತರಿತ ಮತ್ತು ಗ್ರಸಿತ ರೂಪಗಳು",
  "c.use.ethane":"C–C ಬಂಧದ ಸುತ್ತ ಭ್ರಮಣ",
  "c.ecl":"ಗ್ರಸಿತ",
  "c.stag":"ಸಾಂತರಿತ",
  "t4.ethane":"ಈಥೇನ್ (ನೈಸರ್ಗಿಕ ಅನಿಲದಲ್ಲಿ) ತನ್ನ C–C ಬಂಧದ ಸುತ್ತ ತಿರುಗಬಲ್ಲದು. ನ್ಯೂಮನ್ ಪ್ರಕ್ಷೇಪ ಆ ಬಂಧದ ಉದ್ದಕ್ಕೆ ನೋಡುತ್ತದೆ: ಸಾಂತರಿತ (H ಪರಮಾಣುಗಳು 60° ಅಂತರ) ಅತ್ಯಂತ ಸ್ಥಿರ; ಗ್ರಸಿತ (H ಪರಮಾಣುಗಳು ಒಂದೇ ಸಾಲಿನಲ್ಲಿ) ಸುಮಾರು 12.5 kJ/ಮೋಲ್ ಹೆಚ್ಚು.",
  "t5":"ಆಲ್ಕೇನ್ ತಯಾರಿಕೆ: Ni, Pt ಅಥವಾ Pd ಮೇಲೆ ಆಲ್ಕೀನ್ ಅಥವಾ ಆಲ್ಕೈನ್‌ಗೆ H₂ ಸೇರಿಸುವುದು (ಹೈಡ್ರೋಜನೀಕರಣ); ಒಣ ಈಥರ್‌ನಲ್ಲಿ ಸೋಡಿಯಂನಿಂದ ಎರಡು ಆಲ್ಕೈಲ್ ಹ್ಯಾಲೈಡ್ ಜೋಡಿಸುವುದು (ವುರ್ಟ್ಜ್: 2R–X + 2Na → R–R + 2Na⁠X); ಸೋಡಿಯಂ ಕಾರ್ಬಾಕ್ಸಿಲೇಟ್ ಅನ್ನು ಸೋಡಾ ಸುಣ್ಣದೊಂದಿಗೆ ಬಿಸಿ ಮಾಡುವುದು (ಡಿಕಾರ್ಬಾಕ್ಸಿಲೀಕರಣ: ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ); ಅಥವಾ ಸೋಡಿಯಂ ಕಾರ್ಬಾಕ್ಸಿಲೇಟ್ ದ್ರಾವಣದ ವಿದ್ಯುದ್ವಿಭಜನೆ (ಕೋಲ್ಬೆ).",
  "t6":"ಗುಣಗಳು: ಆಲ್ಕೇನ್‌ಗಳು ಅಧ್ರುವೀಯ; ಆದ್ದರಿಂದ ನೀರಿನಲ್ಲಿ ಬೆರೆಯುವುದಿಲ್ಲ, ಕಡಿಮೆ ಕ್ರಿಯಾಶೀಲ. ಸೂರ್ಯನ ಬೆಳಕಿನಲ್ಲಿ Cl₂ ಜೊತೆ ಮುಕ್ತ ರ್ಯಾಡಿಕಲ್ ಆದೇಶ ಮಾಡುತ್ತವೆ; ಉರಿದು CO₂, H₂O ಕೊಡುತ್ತವೆ; ಹೆಚ್ಚು ಬಿಸಿ ಮಾಡಿದರೆ ದೊಡ್ಡ ಆಲ್ಕೇನ್‌ಗಳು ಸಣ್ಣವಾಗಿ ಒಡೆಯುತ್ತವೆ (ಉಷ್ಣ ವಿಭಜನೆ).",
  "t7":"ಸಂರೂಪಗಳು: C–C ಏಕಬಂಧದ ಸುತ್ತ ತಿರುಗುವುದರಿಂದ ಒಂದೇ ಅಣುವಿನ ಬೇರೆ ಬೇರೆ ಆಕಾರಗಳು. ಈಥೇನ್‌ನಲ್ಲಿ ಅಡ್ಡಿ ಸುಮಾರು 12.5 kJ/ಮೋಲ್ ಮಾತ್ರ; ಆದ್ದರಿಂದ ಕೊಠಡಿ ತಾಪದಲ್ಲಿ ಆಕಾರಗಳು ನಿರಂತರ ಬದಲಾಗುತ್ತವೆ, ಬೇರ್ಪಡಿಸಲಾಗದು.",
  "q5":"ವುರ್ಟ್ಜ್ ಕ್ರಿಯೆ (ಒಣ ಈಥರ್‌ನಲ್ಲಿ ಸೋಡಿಯಂನೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ): {r}–Br ನ ಎರಡು ಅಣುಗಳು ಸೋಡಿಯಂನೊಂದಿಗೆ ವರ್ತಿಸುತ್ತವೆ. ಯಾವ ಆಲ್ಕೇನ್ ಆಗುತ್ತದೆ?",
  "s5b":"{k} ಕಾರ್ಬನ್‌ನ ಎರಡು ಗುಂಪುಗಳು ಸೇರುತ್ತವೆ: {n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು",
  "q6":"ಸೋಡಿಯಂ ಲವಣ {s} ಅನ್ನು ಸೋಡಾ ಸುಣ್ಣದೊಂದಿಗೆ ಬಿಸಿ ಮಾಡಲಾಗುತ್ತದೆ. ಯಾವ ಆಲ್ಕೇನ್ ಆಗುತ್ತದೆ?",
  "s6b":"ಡಿಕಾರ್ಬಾಕ್ಸಿಲೀಕರಣ CO₂ ತೆಗೆಯುತ್ತದೆ: {n} ಕಾರ್ಬನ್ → {k}",
  "q7":"ಈಥೇನ್ ಸಾಂತರಿತ ರೂಪದಲ್ಲಿ ಆರಂಭಿಸಿ ಹಿಂದಿನ CH₃ ಗುಂಪು {a}° ತಿರುಗುತ್ತದೆ. ಈಗ ಸಾಂತರಿತವೇ, ಗ್ರಸಿತವೇ, ಅಥವಾ ನಡುವೆಯೇ?",
  "s7a":"ಪ್ರತಿ 120° ಗೆ ಸಾಂತರಿತ; ನಡುವೆ, ಸಾಂತರಿತದಿಂದ 60° ನಲ್ಲಿ ಗ್ರಸಿತ",
  "s7c":"kJ/ಮೋಲ್",
  "a7s":"ಸಾಂತರಿತ (ಕನಿಷ್ಠ ಶಕ್ತಿ)",
  "a7e":"ಗ್ರಸಿತ (ಸುಮಾರು 12.5 kJ/ಮೋಲ್ ಹೆಚ್ಚು)",
  "a7m":"ನಡುವಿನ (ಓರೆ) ರೂಪ",
  "p.bond":"ಬಂಧದ ವಿಧ","nk.1":"{n} C ಆಲ್ಕೀನ್ (ಒಂದು C=C)","nk.2":"{n} C ಆಲ್ಕೈನ್ (ಒಂದು C≡C)",
  "ex.unsat":"🧪 ಬ್ರೋಮಿನ್ ನೀರಿನ ಪರೀಕ್ಷೆ: ಸಂತೃಪ್ತವೇ ಅಸಂತೃಪ್ತವೇ?","c.use.unsat":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಬ್ರೋಮಿನ್ ನೀರು","t4.unsat":"ಕೈಗವಸುಗಳೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ: ಕಿತ್ತಳೆ ಬ್ರೋಮಿನ್ ನೀರು ಅಸಂತೃಪ್ತ ಸಂಯುಕ್ತದೊಂದಿಗೆ (C=C ಅಥವಾ C≡C) ಬಣ್ಣ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ, ಏಕೆಂದರೆ ಬ್ರೋಮಿನ್ ಬಹುಬಂಧಕ್ಕೆ ಸೇರುತ್ತದೆ; ಆಲ್ಕೇನ್ ಅದನ್ನು ಕಿತ್ತಳೆಯಾಗಿಯೇ ಬಿಡುತ್ತದೆ.",
  "c.br0":"ಕಿತ್ತಳೆಯಾಗಿಯೇ: ಸಂತೃಪ್ತ","c.br1":"ಬಣ್ಣ ಮಾಸುತ್ತದೆ: ಅಸಂತೃಪ್ತ",
  "t8":"ಸರಪಳೀಕರಣ: ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು ಪರಸ್ಪರ ಸೇರಿ ಉದ್ದ ಸರಪಳಿಗಳು, ಕವಲು ಸರಪಳಿಗಳು ಮತ್ತು ಉಂಗುರಗಳನ್ನು (ಸೈಕ್ಲೋಹೆಕ್ಸೇನ್ C₆H₁₂, ಬೆಂಜೀನ್ C₆H₆) ಮಾಡುತ್ತವೆ; ಕಾರ್ಬನ್‌ನ ವೇಲೆನ್ಸಿ 4 (ಚತುರ್ವೇಲೆನ್ಸಿ). ಏಕಬಂಧಗಳು ಮಾತ್ರ ಇರುವ ಹೈಡ್ರೋಕಾರ್ಬನ್‌ಗಳು ಸಂತೃಪ್ತ (ಆಲ್ಕೇನ್‌ಗಳು); C=C ಅಥವಾ C≡C ಇರುವವು ಅಸಂತೃಪ್ತ (ಆಲ್ಕೀನ್, ಆಲ್ಕೈನ್).",
  "ts":"ಸಂತೃಪ್ತ {f} ನ ಕ್ರಿಯೆ: ಆದೇಶ. ಬಿಸಿಲಿನಲ್ಲಿ ಕ್ಲೋರಿನ್ ಜಲಜನಕ ಪರಮಾಣುಗಳನ್ನು ಒಂದೊಂದಾಗಿ ಬದಲಿಸುತ್ತದೆ: CH₄ + Cl₂ → CH₃Cl + H⁠Cl. ಆಲ್ಕೇನ್‌ಗಳು ಶುದ್ಧ ನೀಲಿ ಜ್ವಾಲೆಯಿಂದಲೂ ಉರಿಯುತ್ತವೆ.",
  "tu":"ಅಸಂತೃಪ್ತ {f} ನ ಕ್ರಿಯೆ: ಸಂಕಲನ. ನಿಕ್ಕಲ್ ವೇಗವರ್ಧಕದೊಂದಿಗೆ ಜಲಜನಕ ಬಹುಬಂಧಕ್ಕೆ ಸೇರುತ್ತದೆ: ಹೀಗೆಯೇ ಸಸ್ಯ ಎಣ್ಣೆಯನ್ನು ವನಸ್ಪತಿಯಾಗಿ ಬದಲಿಸುತ್ತಾರೆ. ಅಸಂತೃಪ್ತ ಸಂಯುಕ್ತಗಳು ಮಸಿಯ ಹಳದಿ ಜ್ವಾಲೆಯಿಂದ ಉರಿಯುತ್ತವೆ.",
  "q1u":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು ಮತ್ತು ಒಂದು {b} ಬಂಧವಿರುವ ಹೈಡ್ರೋಕಾರ್ಬನ್. ಅದರ ಸೂತ್ರ ಬರೆದು ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ. (C = 12, H = 1)",
  "s1u1":"CₙH₂ₙ (ಒಂದು C=C): ಜಲಜನಕ ಪರಮಾಣುಗಳು = 2 × {n} = {h}","s1u2":"CₙH₂ₙ₋₂ (ಒಂದು C≡C): ಜಲಜನಕ ಪರಮಾಣುಗಳು = 2 × {n} − 2 = {h}",
  "q8":"{f} ಸಂತೃಪ್ತವೇ ಅಸಂತೃಪ್ತವೇ? ಅದರ ವಿಶಿಷ್ಟ ಕ್ರಿಯೆ ಯಾವುದು?",
  "s8a":"{n} ಕಾರ್ಬನ್‌ಗಳ ಸಂತೃಪ್ತ ಹೈಡ್ರೋಕಾರ್ಬನ್‌ನಲ್ಲಿ 2 × {n} + 2 = {h} ಜಲಜನಕಗಳಿರುತ್ತವೆ.","s8s":"{f} ನಲ್ಲಿ ಪೂರ್ಣ ಸಂಖ್ಯೆ ಇದೆ: ಏಕಬಂಧಗಳು ಮಾತ್ರ.","s8u":"{f} ನಲ್ಲಿ ಕಡಿಮೆ ಇವೆ: ಅದರಲ್ಲಿ C=C ಅಥವಾ C≡C ಬಂಧ ಇರಬೇಕು.",
  "a8s":"ಸಂತೃಪ್ತ: ಆದೇಶ (ಮತ್ತು ದಹನ)","a8u":"ಅಸಂತೃಪ್ತ: ಸಂಕಲನ (ಬ್ರೋಮಿನ್ ನೀರಿನ ಬಣ್ಣ ತೆಗೆಯುತ್ತದೆ)"
 }
},
kw:{
  en:{rb:[],dbl:["double bond","c=c","alkene","ethene","unsaturated"],tri:["triple bond","c≡c","alkyne","ethyne"],law:["alkane","homologous","hydrocarbon","cnh2n+2","saturated hydrocarbon","carbon chain","conformations of ethane","preparation of alkanes"],
    ex:{lpg:["lpg","liquefied petroleum","propane"],cng:["cng","compressed natural gas","methane"],petrol:["petrol","gasoline","octane"],candle:["candle","wax","paraffin"],ethane:["conformation","staggered","eclipsed","newman","sawhorse"],unsat:["bromine water","saturated or unsaturated","catenation"]},
    param:{n:["carbons","chain"],m:["mass"]},
    carb:["carbon","c atom","c-atom"],
    a1:["methane"],a2:["ethane"],a3:["propane"],a4:["butane"],a5:["pentane"],a6:["hexane"],a7:["heptane"],a8:["octane"],a9:["nonane"],a10:["decane"]},
  es:{rb:["saturado o insaturado"],dbl:["doble enlace","c=c","alqueno","eteno","insaturado"],tri:["triple enlace","c≡c","alquino","etino"],law:["alcano","homóloga","hidrocarburo","conformaciones del etano"],
    ex:{lpg:["glp","gas licuado","propano"],cng:["gnc","gas natural comprimido","metano"],petrol:["gasolina","octano"],candle:["vela","cera","parafina"],ethane:["conformacion","conformación","alternada","eclipsada","newman"],unsat:["agua de bromo","saturado o insaturado","concatenación"]},
    param:{n:["carbonos"],m:["masa"]},
    carb:["carbono","átomos de carbono","átomos de c"],
    a1:["metano"],a2:["etano"],a3:["propano"],a4:["butano"],a5:["pentano"],a6:["hexano"],a7:["heptano"],a8:["octano"],a9:["nonano"],a10:["decano"]},
  hi:{rb:["संतृप्त या असंतृप्त","शृंखलन"],dbl:["द्विबंध","c=c","एल्कीन","एथीन","असंतृप्त"],tri:["त्रिबंध","c≡c","एल्काइन","एथाइन"],law:["ऐल्केन","एल्केन","समजातीय","हाइड्रोकार्बन","एथेन के संरूपण"],
    ex:{lpg:["एलपीजी","द्रवित पेट्रोलियम","प्रोपेन"],cng:["सीएनजी","संपीडित प्राकृतिक गैस","मेथेन","मीथेन"],petrol:["पेट्रोल","ऑक्टेन"],candle:["मोमबत्ती","मोम","पैराफ़िन"],ethane:["संरूपण","सांतरित","ग्रसित","न्यूमैन"],unsat:["ब्रोमीन जल","संतृप्त या असंतृप्त","शृंखलन"]},
    param:{n:["कार्बन परमाणु"],m:["द्रव्यमान"]},
    carb:["कार्बन"],
    a1:["मेथेन","मीथेन"],a2:["एथेन","ईथेन"],a3:["प्रोपेन"],a4:["ब्यूटेन"],a5:["पेन्टेन","पेंटेन"],a6:["हेक्सेन"],a7:["हेप्टेन"],a8:["ऑक्टेन"],a9:["नोनेन"],a10:["डेकेन"]},
  te:{rb:["సంతృప్త లేదా అసంతృప్త","శృంఖలన"],dbl:["ద్విబంధ","c=c","ఆల్కీన్","ఈథీన్","అసంతృప్త"],tri:["త్రిబంధ","c≡c","ఆల్కైన్","ఈథైన్"],law:["ఆల్కేన్","సమజాత","హైడ్రోకార్బన్","ఈథేన్ సంరూప"],
    ex:{lpg:["ఎల్పీజీ","ఎల్‌పీజీ","ప్రొపేన్"],cng:["సీఎన్జీ","సీఎన్‌జీ","మీథేన్"],petrol:["పెట్రోల్","ఆక్టేన్"],candle:["కొవ్వొత్తి","మైనం","పారాఫిన్"],ethane:["సంరూప","అస్థిరిత","గ్రస్త","న్యూమన్"],unsat:["బ్రోమిన్ నీటి","సంతృప్త లేదా అసంతృప్త","శృంఖలన"]},
    param:{n:["కార్బన్ పరమాణు"],m:["ద్రవ్యరాశి"]},
    carb:["కార్బన్"],
    a1:["మీథేన్"],a2:["ఈథేన్"],a3:["ప్రొపేన్"],a4:["బ్యూటేన్"],a5:["పెంటేన్"],a6:["హెక్సేన్"],a7:["హెప్టేన్"],a8:["ఆక్టేన్"],a9:["నోనేన్"],a10:["డెకేన్"]},
  ta:{rb:["நிறைவுற்றதா நிறைவுறாததா","சங்கிலித் தொடராக்கம்"],dbl:["இரட்டைப் பிணைப்பு","c=c","ஆல்கீன்","ஈத்தீன்","நிறைவுறாத"],tri:["முப்பிணைப்பு","c≡c","ஆல்கைன்","ஈத்தைன்"],law:["ஆல்கேன்","ஒருபடித்தான","ஹைட்ரோகார்பன்","ஈத்தேனின் வச அமைப்பு"],
    ex:{lpg:["எல்பிஜி","எல்.பி.ஜி","புரொப்பேன்"],cng:["சிஎன்ஜி","மீத்தேன்"],petrol:["பெட்ரோல்","ஆக்டேன்"],candle:["மெழுகுவர்த்தி","மெழுகு","பாரஃபின்"],ethane:["வச அமைப்பு","எதிர்வச","மறைவச","நியூமன்"],unsat:["புரோமின் நீர்","நிறைவுற்றதா","சங்கிலித் தொடராக்கம்"]},
    param:{n:["கார்பன் அணு"],m:["நிறை"]},
    carb:["கார்பன்"],
    a1:["மீத்தேன்"],a2:["ஈத்தேன்"],a3:["புரொப்பேன்"],a4:["பியூட்டேன்"],a5:["பென்டேன்"],a6:["ஹெக்சேன்"],a7:["ஹெப்டேன்"],a8:["ஆக்டேன்"],a9:["நோனேன்"],a10:["டெக்கேன்"]},
  kn:{rb:["ಸಂತೃಪ್ತ ಅಥವಾ ಅಸಂತೃಪ್ತ","ಸರಪಳೀಕರಣ"],dbl:["ದ್ವಿಬಂಧ","c=c","ಆಲ್ಕೀನ್","ಈಥೀನ್","ಅಸಂತೃಪ್ತ"],tri:["ತ್ರಿಬಂಧ","c≡c","ಆಲ್ಕೈನ್","ಈಥೈನ್"],law:["ಆಲ್ಕೇನ್","ಸಮರೂಪ ಶ್ರೇಣಿ","ಹೈಡ್ರೋಕಾರ್ಬನ್","ಈಥೇನ್ ಸಂರೂಪ"],
    ex:{lpg:["ಎಲ್‌ಪಿಜಿ","ಎಲ್ಪಿಜಿ","ಪ್ರೊಪೇನ್"],cng:["ಸಿಎನ್‌ಜಿ","ಸಿಎನ್ಜಿ","ಮೀಥೇನ್"],petrol:["ಪೆಟ್ರೋಲ್","ಆಕ್ಟೇನ್"],candle:["ಮೇಣದಬತ್ತಿ","ಮೇಣ","ಪ್ಯಾರಾಫಿನ್"],ethane:["ಸಂರೂಪ","ಸಾಂತರಿತ","ಗ್ರಸಿತ","ನ್ಯೂಮನ್"],unsat:["ಬ್ರೋಮಿನ್ ನೀರಿನ","ಸಂತೃಪ್ತ ಅಥವಾ ಅಸಂತೃಪ್ತ","ಸರಪಳೀಕರಣ"]},
    param:{n:["ಕಾರ್ಬನ್ ಪರಮಾಣು"],m:["ರಾಶಿ"]},
    carb:["ಕಾರ್ಬನ್"],
    a1:["ಮೀಥೇನ್"],a2:["ಈಥೇನ್"],a3:["ಪ್ರೊಪೇನ್"],a4:["ಬ್ಯೂಟೇನ್"],a5:["ಪೆಂಟೇನ್"],a6:["ಹೆಕ್ಸೇನ್"],a7:["ಹೆಪ್ಟೇನ್"],a8:["ಆಕ್ಟೇನ್"],a9:["ನೋನೇನ್"],a10:["ಡೆಕೇನ್"]}
}
});
})(window.TB);
