// IUPAC Nomenclature of Organic Compounds (name builder) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='iupac', tx=TB.tr(ID);
const J='⁠';
// principal group: 0 none (alkane) · 1 C=C (-ene) · 2 –OH (-ol) · 3 –CHO (-al) · 4 >C=O (-one) · 5 –COOH (-oic acid) · 6 –Cl (prefix chloro- only)
const G=['C–C','C=C','–OH','–C'+J+'HO','>C=O','–CO'+J+'OH','–Cl'];
const PRI=[5,3,4,2,1,6];  // priority order for the right panel (6 = prefixes only)
const SUB='₀₁₂₃₄₅₆₇₈₉', sub=n=>n>1?String(n).replace(/\d/g,d=>SUB[d]):'';
const num=(v,d)=>isFinite(+v)?+v:d;
function sane(p){ let gi=G.indexOf(p.g); if(gi<0) gi=0; let N=clamp(Math.round(num(p.n,4)),1,10); const need=gi===1?2:gi===4?3:1, up=N<need; N=Math.max(N,need);
  let k=Math.round(num(p.k,1)); k=gi===0?0:gi===1?clamp(k,1,N-1):gi===3||gi===5?1:gi===4?clamp(k,2,N-1):clamp(k,1,N);
  let b=Math.round(num(p.b,0)), nob=false;
  if(b>0){ if(N<3){ b=0; nob=true; } else { b=clamp(b,2,N-1); if(gi===4&&b===k){ if(k+1<=N-1) b=k+1; else if(k-1>=2) b=k-1; else { b=0; nob=true; } } } } else b=0;
  return {gi,N,k,b,up,nob}; }
// numbering direction (1 = from C1 as set, −1 = from the other end) and the locants
function number(s){ const {gi,N,k,b}=s; const Pf=k, Pr=gi===1?N-k:N+1-k, Bf=b, Br=b?N+1-b:0; let dir=1;
  if(gi===3||gi===5) dir=1;
  else if(gi===1||gi===2||gi===4){ dir=Pr<Pf||(Pr===Pf&&b&&Br<Bf)?-1:1; }
  else if(gi===6){ const f=[Pf,Bf].filter(x=>x).sort((a,c)=>a-c), r=[Pr,Br].filter(x=>x).sort((a,c)=>a-c); let d=0; for(let i=0;i<f.length&&!d;i++) d=r[i]-f[i]; dir=d<0?-1:d>0?1:(Pr<Pf?-1:1); }
  else dir=b&&Br<Bf?-1:1;
  return {dir,P:gi===0?0:dir>0?Pf:Pr,B:b?(dir>0?Bf:Br):0}; }
function nameOf(s,dir){ const {gi,N,b}=s, nb=number(s), d=dir||nb.dir, P=gi===0?0:(d>0?s.k:(gi===1?N-s.k:N+1-s.k)), B=b?(d>0?b:N+1-b):0;
  const parts=[]; if(gi===6) parts.push([N>2?P:0,tx('w.chloro')]); if(b) parts.push([B,tx('w.methyl')]);
  const pre=parts.map(([l,w])=>(l?l+'-':'')+w).join('-');
  const key=gi===0||gi===6?'n.ane':gi===1?(N<=3?'n.ene0':'n.eneN'):gi===2?(N<=2?'n.ol0':'n.olN'):gi===3?'n.al':gi===4?(N<=4&&!b?'n.one0':'n.oneN'):'n.oic';
  let out=tx(key,{p:pre,s:tx('s'+N),b:tx('b'+N),n:P}); if(pre) out=out.split(pre+P+'-').join(pre+'-'+P+'-'); return out; }
function formula(s){ const {gi,N,b}=s, C=N+(b?1:0); let H=2*C+2, O=0, X=0;
  if(gi===1) H-=2; else if(gi===2) O=1; else if(gi===3||gi===4){ H-=2; O=1; } else if(gi===5){ H-=2; O=2; } else if(gi===6){ H-=1; X=1; }
  return {C,H,O,X,M:12*C+H+16*O+35.5*X,mf:'C'+sub(C)+'H'+sub(H)+(X?'Cl':'')+(O?'O'+sub(O):'')}; }
// condensed formula, written in display order (aldehydes and acids are drawn with C1 on the right)
function condensed(s){ const {gi,N,k,b}=s, rev=gi===3||gi===5, U=[];
  for(let i=1;i<=N;i++){ const nb=N===1?0:(i===1||i===N?1:2), dbl=gi===1&&(i===k||i===k+1)?1:0, me=i===b, oh=gi===2&&i===k, cl=gi===6&&i===k, on=gi===4&&i===k;
    if((gi===3||gi===5)&&i===1){ U.push(gi===3?(N===1?'H–C'+J+'HO':'C'+J+'HO'):(N===1?'H–CO'+J+'OH':'CO'+J+'OH')); continue; }
    const h=4-nb-dbl-(me?1:0)-(oh?1:0)-(cl?1:0)-(on?2:0); let u='C'+(on?'O':'')+(h>0?'H'+sub(h):'')+(me?'(CH₃)':'');
    const first=rev?i===N:i===1, last=rev?i===1:i===N, X=oh?'OH':cl?'Cl':'';
    if(X){ if(N===1||(last&&!first)) u=u+'–'+X; else if(first) u=(X==='OH'?'HO':'Cl')+'–'+u; else u=u+'('+X+')'; }
    U.push(u); }
  const bond=i=>gi===1&&i===k?'=':'–'; let out='';
  if(!rev){ for(let i=1;i<=N;i++) out+=(i>1?bond(i-1):'')+U[i-1]; } else { for(let i=N;i>=1;i--) out+=U[i-1]+(i>1?bond(i-1):''); }
  return out; }
function info(p){ const s=sane(p), nb=number(s), f=formula(s); return Object.assign({},s,nb,f,{cf:condensed(s),rev:s.gi===3||s.gi===5}); }
const sideOf=r=>(r.dir>0)!==r.rev?'w.L':'w.R';
const locs=r=>{ const a=[]; if(r.gi>=1&&r.gi!==6) a.push(r.P); if(r.gi===6) a.push(r.P); if(r.B) a.push(r.B); return a.length?a.join(', '):'—'; };
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
TB.topic({
id:ID, subj:'chem', ord:72,
hint:[],
route:[{re:'iupac|organic nomenclature|nomenclature of organic|nomenclatura (iupac|org[aá]nica)|naming (of )?(organic|alkanes?|alcohols?|compounds?)|name (of )?(this|the) (compound|alcohol|alkane|molecule)|lowest locants?|\\blocants?\\b|parent chain|longest (carbon )?chain|cadena (principal|m[aá]s larga)|nombre iupac|nombrar (el|este) compuesto|(functional[- ]group|grupos? funcional(es)?) priority|prioridad de (los )?grupos', kw:'iu', s:20}],   // beats Alkanes (propane, butane), Isomers (methylpropane) and Functional Groups
formula:'locant-prefix + root (chain length) + suffix (principal group)',
params:{ n:{l:'p.n',min:1,max:10,step:1}, g:{l:'p.g',choice:G}, k:{l:'p.k',min:1,max:10,step:1}, b:{l:'p.b',min:0,max:9,step:1} },
examples:[
  {id:'fuel',set:{n:3,g:'C–C',k:1,b:2}},
  {id:'alcohol',set:{n:3,g:'–OH',k:2,b:0}},
  {id:'branch',set:{n:4,g:'C–C',k:1,b:2}},
  {id:'priority',set:{n:5,g:'>C=O',k:2,b:4}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.name'),nameOf(r)],[tx('v.mf'),r.mf],['M',tx('u.gmol',{m:fmt(r.M)})],[tx('v.par'),tx('n.ane',{p:'',s:tx('s'+r.N)})],[tx('v.grp'),r.gi===0||r.gi===6?tx('w.none'):G[r.gi]],[tx('v.dir'),tx(sideOf(r))+' · '+locs(r)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], nm=nameOf(r), gi=r.gi, kIn=Math.round(num(p.k,1)), bIn=Math.round(num(p.b,0)), side=tx(sideOf(r)), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names, numbers and groups are filled in with {placeholders}.
  const st=['fuel','alcohol','branch','priority'].includes(ex.id)?S('st.'+ex.id):'', v={N:r.N,G:G[gi],k:r.k,kIn,b:r.b,bIn,B:r.B,P:r.P,side,nm,mf:r.mf,root:tx('b'+r.N),sx:tx('sx.'+gi),n:gi===1?2:3};
  out.push(st+' '+S('intro'+(r.N>1?'N':'1')+(gi===0?'0':'g')+(r.b?'b':'0'),v));
  const fix=[]; if(r.up) fix.push(S('fixUp',v));
  if([1,2,4,6].includes(gi)&&kIn!==r.k) fix.push(S(kIn>r.N?(r.N>1?'fixOnlyN':'fixOnly1'):gi===4?'fixCho':gi===1?'fixDbl':'fixNot',v));
  if(r.nob&&bIn>0) fix.push(S('fixNob'));
  else if(bIn>0&&bIn!==r.b) fix.push(S(bIn<=1||bIn>=r.N?'fixLong':'fixCO',v));
  if(fix.length) out.push(S('note',{list:fix.join('; ')}));
  out.push(S(gi===0?'parts0':gi===6?'parts6':'partsG',v));
  out.push(r.rev?S('rev',v)+(r.B?' '+S('revB',v):'')
    :gi===0&&!r.B?S('none')
    :S(gi===0?'numB':r.B?'numGB':'numG',v));
  const wrong=nameOf(r,-r.dir);
  out.push(S('name',v)+(wrong!==nm?' '+S('wrong',{wrong}):''));
  out.push(S(gi===0?'try0':'try'));
  return out; },
talk(p,r,ex){ const nm=nameOf(r), v={name:nm,N:r.N,par:tx('n.ane',{p:'',s:tx('s'+r.N)}),mf:r.mf,M:fmt(r.M),side:tx(sideOf(r)),L:r.P,B:r.B,grp:G[r.gi]};
  const k2=r.gi===0?(r.b?'t2.0b':'t2.0'):r.gi===6?'t2.cl':r.rev?'t2.end':'t2.g';
  const wrong=nameOf(r,-r.dir); return [tx('t1',v),tx(k2,v),wrong!==nm?tx('t3w',{w:wrong,name:nm}):tx('t3p'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5, nm=nameOf(r);
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const atom=(x,y,R,fill,txt,tc,fs)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+(fs||Math.round(Math.min(R*0.8,16)))+'px '+CF; c.fillText(txt,x,y+1,R*2.4); } };
  const line=(x1,y1,x2,y2,col,w)=>{ c.strokeStyle=col; c.lineWidth=w||4; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  // the everyday setting (top left)
  const ix=52, iy=80;
  if(ex.id==='fuel'){ c.fillStyle='#e53935'; rr(c,ix-12,iy-8,24,44,6); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(ix-10,iy-18,20,10); const f=0.8+0.2*Math.sin(t*9);
    c.fillStyle='#ffb300'; c.beginPath(); c.moveTo(ix-6,iy-20); c.quadraticCurveTo(ix,iy-20-26*f,ix+6,iy-20); c.fill(); }
  else if(ex.id==='alcohol'){ c.fillStyle='#e3f2fd'; rr(c,ix-16,iy-14,32,50,8); c.fill(); c.fillStyle='#1e88e5'; c.fillRect(ix-16,iy+4,32,10); c.fillStyle='#e53935'; c.fillRect(ix-3,iy-10,6,12); c.fillRect(ix-7,iy-6,14,4); }
  else if(ex.id==='branch'){ c.fillStyle='#43a047'; rr(c,ix-16,iy-20,32,56,6); c.fill(); c.fillStyle='#c8e6c9'; c.fillRect(ix-10,iy-14,20,14); c.strokeStyle='#212121'; c.lineWidth=3; c.beginPath(); c.moveTo(ix+16,iy); c.quadraticCurveTo(ix+30,iy+4,ix+26,iy+24+3*Math.sin(t*3)); c.stroke(); }
  else { c.fillStyle='#8d6e63'; rr(c,ix-20,iy-6,40,40,6); c.fill(); c.fillStyle='#ffd54f'; c.fillRect(ix-20,iy-6,40,8); c.fillStyle='#5c6bc0'; c.beginPath(); c.ellipse(ix+20,iy-18,8,4,0.6+0.2*Math.sin(t*2),0,7); c.fill(); c.fillStyle='#6d4c41'; c.fillRect(ix+18,iy-40,4,22); }
  // the chain, drawn in display order (j = 0 … N−1); forward carbon i sits at j = i−1, or j = N−i when C1 is drawn on the right
  const N=r.N, sp=N>1?Math.min(56,420/(N-1)):0, x0=330-(N-1)*sp/2, Y0=196, zz=N>1?22:0;
  const jOf=i=>r.rev?N-i:i-1, X=i=>x0+jOf(i)*sp, Yc=i=>Y0+(jOf(i)%2?zz:-zz), up=i=>jOf(i)%2===0;
  for(let i=1;i<N;i++){ const x1=X(i),y1=Yc(i),x2=X(i+1),y2=Yc(i+1); if(r.gi===1&&i===r.k){ const dx=y2-y1, dy=x1-x2, L=Math.hypot(dx,dy)||1, ox=dx/L*5, oy=dy/L*5; line(x1+ox,y1+oy,x2+ox,y2+oy,THEME.gold,4); line(x1-ox,y1-oy,x2-ox,y2-oy,THEME.gold,4); } else line(x1,y1,x2,y2,THEME.muted,4); }
  const pulse=0.5+0.5*Math.sin(t*3);
  // branch and group
  if(r.b){ const i=r.b, dy=up(i)?1:-1, gx=X(i), gy=Yc(i)+dy*58; line(gx,Yc(i),gx,gy,THEME.muted,4); atom(gx,gy,19,'#78909c','CH₃','#fff',13); }
  if(r.gi===2||r.gi===6||r.gi===4){ const i=r.k, dy=up(i)?-1:1, gx=X(i), gy=Yc(i)+dy*60, col=r.gi===6?'#43a047':'#e53935';
    if(r.gi===4){ line(gx-4,Yc(i),gx-4,gy,THEME.ink,4); line(gx+4,Yc(i),gx+4,gy,THEME.ink,4); }
    else line(gx,Yc(i),gx,gy,THEME.muted,4);
    atom(gx,gy,19+2*pulse,col,r.gi===2?'OH':r.gi===6?'Cl':'O','#fff',14); }
  if(r.gi===3||r.gi===5){ const gx=X(1), gy=Yc(1), dy=up(1)?-1:1; line(gx-4,gy,gx-4,gy+dy*56,THEME.ink,4); line(gx+4,gy,gx+4,gy+dy*56,THEME.ink,4); atom(gx,gy+dy*60,18+2*pulse,'#e53935','O','#fff',14);
    line(gx,gy,gx+44,gy-dy*20,THEME.muted,4); atom(gx+50,gy-dy*22,r.gi===3?13:19,r.gi===3?'#eceff1':'#e53935',r.gi===3?'H':'OH',r.gi===3?'#37474f':'#fff',13); }
  for(let i=1;i<=N;i++){ const isP=r.gi>0&&r.gi!==6&&i===r.k; atom(X(i),Yc(i),16,isP?'#5d4037':'#37474f','C','#fff',14); }
  // numbering, revealed one carbon at a time from the chosen end
  const shown=t>=999?N:clamp(Math.floor(T*1.4*N)+1,1,N), ny=300;
  c.fillStyle=THEME.grid; rr(c,x0-26,ny-18,(N-1)*sp+52,36,10); c.fill();
  for(let i=1;i<=N;i++){ const lab=r.dir>0?i:N+1-i; if(lab>shown) continue; const hot=lab===r.P&&r.gi>0||lab===r.B;
    c.fillStyle=hot?THEME.gold:THEME.ink; c.font=(hot?'900 ':'700 ')+'18px '+CF; c.fillText(String(lab),X(i),ny); }
  const lx=X(r.dir>0?1:N), rx2=X(r.dir>0?N:1); if(N>1){ c.strokeStyle=THEME.vel; c.fillStyle=THEME.vel; c.lineWidth=3; const ya=ny+26, xe=lx+(rx2-lx)*ease(T*1.2);
    c.beginPath(); c.moveTo(lx,ya); c.lineTo(xe,ya); c.stroke(); const s2=Math.sign(rx2-lx)||1; c.beginPath(); c.moveTo(xe+8*s2,ya); c.lineTo(xe-4*s2,ya-7); c.lineTo(xe-4*s2,ya+7); c.closePath(); c.fill(); }
  label(c,nm,320,40,THEME.gold,22);
  label(c,r.cf,320,354,THEME.vel,15);
  if(r.up) label(c,tx('c.need',{n:r.N}),520,90,THEME.fric,13); else if(r.nob) label(c,tx('c.nob'),520,90,THEME.fric,13);
  // right panel: which group gives the suffix
  label(c,tx('c.pri'),787,40,THEME.ink,14);
  PRI.forEach((g,j)=>{ const y=84+j*46, on=g===r.gi||(g===6&&(r.gi===0||r.gi===6)); c.fillStyle=on?'rgba(255,201,77,0.18)':THEME.grid; rr(c,646,y-18,282,36,8); c.fill();
    c.textAlign='left'; c.fillStyle=on?THEME.gold:THEME.ink; c.font='900 15px '+CF; c.fillText(g===6?'–Cl · –CH₃':G[g],656,y,96); c.font='700 14px '+CF; c.fillStyle=on?THEME.gold:THEME.muted; c.fillText(tx('sx.'+g),756,y,166); });
  c.textAlign='center'; label(c,tx('c.high'),787,362,THEME.good,13);
  // cards
  const cards=[[tx('v.name'),nm,454],[tx('v.mf'),r.mf,221],['M',tx('u.gmol',{m:fmt(r.M)}),221]]; let cx=16;
  cards.forEach(([a2,b2,w],i)=>{ c.fillStyle=THEME.panel; rr(c,cx,400,w,124,12); c.fill(); c.textAlign='center'; c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,cx+w/2,430,w-16);
    c.fillStyle=i===0?THEME.gold:THEME.ink; c.font='900 '+(i===0?26:24)+'px '+CF; c.fillText(b2,cx+w/2,478,w-16); cx+=w+12; });
},
problems(p,r,ex){
  const nm=nameOf(r), par=tx('n.ane',{p:'',s:tx('s'+r.N)});
  const cur={from:true,q:tx('q1',{cf:r.cf}),steps:[tx('s.chain',{N:r.N,par}),tx('s.num',{side:tx(sideOf(r)),loc:locs(r)}),tx('s.m',{mf:r.mf,M:fmt(r.M)})],ans:nm+' · '+tx('u.gmol',{m:fmt(r.M)})};
  const mk=s=>{ const q=Object.assign(sane(s)); const o=Object.assign({},q,number(q),formula(q),{rev:q.gi===3||q.gi===5}); o.cf=condensed(q); o.nm=nameOf(q); return o; };
  const N2=pick([4,5,6,7]), a=mk({n:N2,g:'–OH',k:pick([1,2,N2-1,N2]),b:0});
  const q2={q:tx('q2',{cf:a.cf}),steps:[tx('s.chain',{N:a.N,par:tx('n.ane',{p:'',s:tx('s'+a.N)})}),tx('s.num',{side:tx(sideOf(a)),loc:locs(a)})],ans:tx('u.nm',{n:a.nm})};
  const N3=pick([4,5,6,7]), bb=mk({n:N3,g:'C–C',k:1,b:pick([2,3,N3-1])});
  const q3={q:tx('q3',{cf:bb.cf}),steps:[tx('s.chain',{N:bb.N,par:tx('n.ane',{p:'',s:tx('s'+bb.N)})}),tx('s.num',{side:tx(sideOf(bb)),loc:locs(bb)})],ans:tx('u.nm',{n:bb.nm})};
  const N4=pick([3,4,5,6,7]), kk=mk({n:N4,g:'>C=O',k:2,b:0});
  const q4={q:tx('q4',{name:kk.nm}),steps:[tx('s.mf',{mf:kk.mf}),`12 × ${kk.C} + 1 × ${kk.H} + 16 = ${fmt(kk.M)}`],ans:tx('u.gmol',{m:fmt(kk.M)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw.toLowerCase(), me=KW.me||[], cl=KW.cl||[];
  let gi=null, N=null, k=null, b=null, named=false, q2=q, hasCl=false;
  for(const w of me) q2=q2.split(w).join(' # ');
  for(const w of cl) if(q2.includes(w)){ hasCl=true; q2=q2.split(w).join(' % '); }
  const R=['meth','eth','prop','but','pent','hex','hept','oct','non','dec'];
  const m=q2.match(/(meth|met|eth|et|prop|but|pent|hex|hept|oct|non|dec)(an|en)?(?:-\d+-)?(oico|oic|ol|al|one|ona|ene|eno|e|o)(?![a-zá-ú])/);
  if(m){ named=true; N=R.indexOf(m[1]==='met'?'meth':m[1]==='et'?'eth':m[1])+1; const tl=m[3];
    gi=tl==='ol'?2:tl==='al'?3:tl==='one'||tl==='ona'?4:tl==='oic'||tl==='oico'?5:tl==='ene'||tl==='eno'||m[2]==='en'?1:0; }
  else { for(const i of [8,7,6,5,4,3,10,2,1,9]) if(x.has(q2,KW['r'+i]||[])){ N=i; named=true; break; }
    if(named){ gi=0; for(const g of [5,3,4,2,1]) if(x.has(q2,KW['g'+g]||[])){ gi=g; break; } } }
  if(gi===null) for(const g of [5,3,4,2,1,0]) if(x.has(q2,KW['g'+g]||[])){ gi=g; break; }
  if(hasCl&&(gi===null||gi===0)){ gi=6; named=true; }
  nums.forEach(n=>{ const aft=raw.slice(n.at).replace(/^\d+(?:\.\d+)?/,''), pre=raw[n.at-1]||' ';
    if(/^\s*-\s*\S/.test(aft)){ const rest=aft.replace(/^\s*-\s*/,''); if(me.some(w=>rest.startsWith(w))) b=Math.abs(n.v); else k=Math.abs(n.v); n.kind='used'; }
    else if(pre==='-'||n.v<0){ k=Math.abs(n.v); n.kind='used'; }
    else if((KW.cw||[]).some(w=>aft.trim().startsWith(w))){ N=n.v; n.kind='used'; } });
  if(N!==null) setP('n',N,tx('p.n')+' = '+N);
  if(gi!==null) setP('g',G[gi],tx('p.g')+': '+G[gi]);
  if(k===null&&named) k=gi===4?2:1;
  if(k!==null) setP('k',k,tx('p.k')+' = '+k);
  if(b!==null||named) setP('b',b||0,tx('p.b')+' = '+(b||0)); },
tests:[
  ["en","IUPAC name of 2-methylpropane, the lighter gas","fuel",{"n":3,"g":"C–C","b":2}],
  ["en","IUPAC name for rubbing alcohol: propan-2-ol","alcohol",{"n":3,"g":"–OH","k":2,"b":0}],
  ["en","petrol: name 2-methylbutane by IUPAC rules","branch",{"n":4,"g":"C–C","b":2}],
  ["en","functional group priority: IUPAC name 4-methylpentan-2-one, a paint solvent","priority",{"n":5,"g":">C=O","k":2,"b":4}],
  ["en","IUPAC nomenclature: but-2-ene","priority",{"n":4,"g":"C=C","k":2,"b":0}],
  ["es","nombre IUPAC del propan-2-ol, el alcohol de friegas","alcohol",{"n":3,"g":"–OH","k":2,"b":0}],
  ["es","nomenclatura IUPAC: ácido etanoico","alcohol",{"n":2,"g":"–CO⁠OH","b":0}],
  ["hi","आईयूपीएसी नाम: 2-मेथिलब्यूटेन, पेट्रोल","branch",{"n":4,"g":"C–C","b":2}],
  ["te","ఐయూపీఏసీ నామకరణం: ప్రొపేన్-2-ఆల్, ఆసుపత్రి ఆల్కహాల్","alcohol",{"n":3,"g":"–OH","k":2,"b":0}],
  ["ta","IUPAC பெயரிடல்: 2-மெத்தில்புரொப்பேன், லைட்டர் வாயு","fuel",{"n":3,"g":"C–C","b":2}],
  ["kn","ಐಯುಪಿಎಸಿ ಹೆಸರು: 4-ಮೀಥೈಲ್ಪೆಂಟೇನ್-2-ಓನ್, ಬಣ್ಣದ ದ್ರಾವಕ","priority",{"n":5,"g":">C=O","k":2,"b":4}]
],
i18n:{
 en:{
   "sw.st.fuel":"Lighter gas is made of small fuel molecules.","sw.st.alcohol":"Hospitals clean skin with rubbing alcohol.","sw.st.branch":"Petrol is a mix of chain-shaped molecules, some with side branches.","sw.st.priority":"Paint thinner contains a solvent molecule with two features.","sw.fixUp":"this group needs at least {n} carbons, so the board uses {N}","sw.fixOnly1":"the chain has only {N} carbon, so the board puts the group on carbon {k}","sw.fixOnlyN":"the chain has only {N} carbons, so the board puts the group on carbon {k}","sw.fixCho":"a >C=O at the end of a chain would be a –CHO group instead, so the board puts the group on carbon {k}","sw.fixDbl":"a double bond needs a next carbon to join, so the board puts the group on carbon {k}","sw.fixNot":"carbon {kIn} is not possible, so the board puts the group on carbon {k}","sw.fixNob":"the chain is too short for a branch, so the board drops it","sw.fixLong":"a branch on carbon {bIn} would just make the chain longer, so the board puts it on carbon {b}","sw.fixCO":"the C=O carbon has no room for a branch, so the board puts it on carbon {b}","sw.note":"Note: {list}.","sw.parts0":"A name has parts: the <b>root</b> counts carbons in the main chain ({N} → \"{root}\"), and the <b>ending</b> names the main group (none → \"-ane\").","sw.parts6":"A name has parts: the <b>root</b> counts carbons in the main chain ({N} → \"{root}\"), and the <b>ending</b> names the main group (none → \"-ane\"; Cl only adds the front word \"chloro\").","sw.partsG":"A name has parts: the <b>root</b> counts carbons in the main chain ({N} → \"{root}\"), and the <b>ending</b> names the main group ({G} → \"{sx}\").","sw.rev":"The {G} carbon is always carbon 1, at the end of the chain, so it needs no number.","sw.revB":"Counting from it, the branch is on carbon {B}.","sw.none":"There is no group and no branch, so no numbers are needed.","sw.numB":"Number the carbons from the end that gives the branch the <b>smallest number</b>: from the {side}, the branch is on carbon {B}.","sw.numG":"Number the carbons from the end that gives the group the <b>smallest number</b>: from the {side}, the group is on carbon {P}.","sw.numGB":"Number the carbons from the end that gives the group the <b>smallest number</b>: from the {side}, the group is on carbon {P} and the branch on carbon {B}.","sw.name":"So the name is <b>{nm}</b> (formula {mf}).","sw.wrong":"Counting from the other end would give \"{wrong}\", which is wrong.","sw.try0":"Try it: choose –OH as the group and watch the ending change to \"-ol\".","sw.try":"Try it: move the group along the chain and watch the number in the name change.","sw.intro100":"Every molecule gets one exact name. Here: a chain of {N} carbon.","sw.intro10b":"Every molecule gets one exact name. Here: a chain of {N} carbon and a small CH₃ side branch (methyl).","sw.intro1g0":"Every molecule gets one exact name. Here: a chain of {N} carbon with a {G} group.","sw.intro1gb":"Every molecule gets one exact name. Here: a chain of {N} carbon with a {G} group and a small CH₃ side branch (methyl).","sw.introN00":"Every molecule gets one exact name. Here: a chain of {N} carbons.","sw.introN0b":"Every molecule gets one exact name. Here: a chain of {N} carbons and a small CH₃ side branch (methyl).","sw.introNg0":"Every molecule gets one exact name. Here: a chain of {N} carbons with a {G} group.","sw.introNgb":"Every molecule gets one exact name. Here: a chain of {N} carbons with a {G} group and a small CH₃ side branch (methyl).",
  "short":"prefix + root + suffix","name":"IUPAC Nomenclature of Organic Compounds",
  "fsub":"find the longest chain with the principal group, number it from the end that gives that group (then the branches) the lowest locants, then write prefixes + root + suffix",
  "idea":"An IUPAC name is built in three parts. The root tells the number of carbons in the longest chain that contains the principal group: meth 1, eth 2, prop 3, but 4, pent 5, hex 6, hept 7, oct 8, non 9, dec 10. The suffix tells the principal group, chosen by priority: –COOH (-oic acid) > –CHO (-al) > >C=O (-one) > –OH (-ol) > C=C (-ene); single bonds only give -ane. Number the chain from the end that gives the principal group the lowest locant; if that ties, give the branches the lowest locants. Halogens (chloro-) and alkyl branches (methyl-) are only prefixes, listed in alphabetical order with their locants. –CHO and –COOH are always on C1, so they need no number.",
  "p.n":"carbons in the chain","p.g":"principal group","p.k":"group on carbon (from left)","p.b":"methyl branch on carbon (0 = none)",
  "ex.fuel":"🔥 Lighter gas (isobutane)","ex.alcohol":"🏥 Rubbing alcohol","ex.branch":"⛽ Petrol (branched alkane)","ex.priority":"🎨 Paint solvent (group priority)",
  "v.name":"IUPAC name","v.mf":"molecular formula","v.par":"parent chain","v.grp":"principal group","v.dir":"numbered from",
  "u.nm":"{n}","u.gmol":"{m} g/mol","w.none":"none (prefixes only)","w.L":"left end","w.R":"right end","w.chloro":"chloro","w.methyl":"methyl",
  "s1":"methan","s2":"ethan","s3":"propan","s4":"butan","s5":"pentan","s6":"hexan","s7":"heptan","s8":"octan","s9":"nonan","s10":"decan",
  "b1":"meth","b2":"eth","b3":"prop","b4":"but","b5":"pent","b6":"hex","b7":"hept","b8":"oct","b9":"non","b10":"dec",
  "n.ane":"{p}{s}e","n.ene0":"{p}{b}ene","n.eneN":"{p}{b}-{n}-ene","n.ol0":"{p}{s}ol","n.olN":"{p}{s}-{n}-ol","n.al":"{p}{s}al","n.one0":"{p}{s}one","n.oneN":"{p}{s}-{n}-one","n.oic":"{p}{s}oic acid",
  "sx.5":"-oic acid","sx.3":"-al","sx.4":"-one","sx.2":"-ol","sx.1":"-ene","sx.6":"prefix only (-ane)",
  "t1":"{name}: the longest chain has {N} carbon atoms, so the parent is {par}. Molecular formula {mf}, M = {M} g/mol.",
  "t2.0":"An unbranched alkane needs no numbers: the root for the chain length plus -ane.",
  "t2.0b":"The methyl branch is only a prefix. Number from the end nearer to it: from the {side} it sits on C{B}.",
  "t2.g":"{grp} is the principal group, so it gives the suffix. Number from the {side} so that it gets the lowest locant: C{L}.",
  "t2.end":"The {grp} carbon is always C1, at the end of the chain, so its locant is not written; branches are numbered from it.",
  "t2.cl":"Cl is written only as the prefix chloro-. Number so the prefixes get the lowest locants (first point of difference; if tied, chloro comes first in the alphabet): here from the {side}.",
  "t3w":"Ask: is \"{w}\" correct? (No: that numbers the chain from the wrong end. The correct name is {name}.)",
  "t3p":"Ask: a molecule has both –OH and –COOH. Which one gives the suffix? (–COOH, so it is named as an acid and the –OH becomes the prefix hydroxy-.)",
  "t4.fuel":"Lighter gas and LPG contain butane and 2-methylpropane (isobutane): the same formula C₄H₁₀, but different chains, so different names.",
  "t4.alcohol":"Rubbing alcohol in hospitals is propan-2-ol (isopropyl alcohol). The 2 says the –OH is on the middle carbon; propan-1-ol is a different compound.",
  "t4.branch":"Petrol contains branched alkanes such as 2-methylbutane. Branched chains burn more smoothly in engines (higher octane number) than straight chains.",
  "t4.priority":"4-Methylpentan-2-one is a solvent in paints and varnishes. The ketone is the principal group, so it takes the suffix -one and the lowest number; the methyl is only a prefix.",
  "c.need":"needs at least {n} C","c.nob":"no room for a branch","c.pri":"which group names the suffix?","c.high":"top row = highest priority",
  "q1":"On the board: {cf}. Give its IUPAC name and molar mass.",
  "s.chain":"longest chain: {N} C → {par}","s.num":"number from the {side}: locants {loc}","s.m":"M({mf}) = {M} g/mol","s.mf":"molecular formula {mf}",
  "q2":"Give the IUPAC name of this alcohol: {cf}",
  "q3":"Give the IUPAC name of this branched alkane: {cf}",
  "q4":"Find the molar mass of {name} (C = 12, H = 1, O = 16)."
 },
 es:{
   "sw.st.fuel":"El gas de los mecheros está hecho de pequeñas moléculas de combustible.","sw.st.alcohol":"En los hospitales limpian la piel con alcohol de frotar.","sw.st.branch":"La gasolina es una mezcla de moléculas en forma de cadena, algunas con ramas laterales.","sw.st.priority":"El disolvente de pintura contiene una molécula con dos rasgos.","sw.fixUp":"este grupo necesita al menos {n} carbonos, así que el tablero usa {N}","sw.fixOnly1":"la cadena solo tiene {N} carbono, así que el tablero pone el grupo en el carbono {k}","sw.fixOnlyN":"la cadena solo tiene {N} carbonos, así que el tablero pone el grupo en el carbono {k}","sw.fixCho":"un >C=O al final de una cadena sería en realidad un grupo –CHO, así que el tablero pone el grupo en el carbono {k}","sw.fixDbl":"un enlace doble necesita un carbono siguiente al que unirse, así que el tablero pone el grupo en el carbono {k}","sw.fixNot":"el carbono {kIn} no es posible, así que el tablero pone el grupo en el carbono {k}","sw.fixNob":"la cadena es demasiado corta para una rama, así que el tablero la quita","sw.fixLong":"una rama en el carbono {bIn} solo alargaría la cadena, así que el tablero la pone en el carbono {b}","sw.fixCO":"el carbono del C=O no tiene sitio para una rama, así que el tablero la pone en el carbono {b}","sw.note":"Nota: {list}.","sw.parts0":"Un nombre tiene partes: la <b>raíz</b> cuenta los carbonos de la cadena principal ({N} → \"{root}\"), y la <b>terminación</b> nombra el grupo principal (ninguno → \"-ano\").","sw.parts6":"Un nombre tiene partes: la <b>raíz</b> cuenta los carbonos de la cadena principal ({N} → \"{root}\"), y la <b>terminación</b> nombra el grupo principal (ninguno → \"-ano\"; el Cl solo añade delante la palabra \"cloro\").","sw.partsG":"Un nombre tiene partes: la <b>raíz</b> cuenta los carbonos de la cadena principal ({N} → \"{root}\"), y la <b>terminación</b> nombra el grupo principal ({G} → \"{sx}\").","sw.rev":"El carbono del {G} es siempre el carbono 1, al final de la cadena, así que no necesita número.","sw.revB":"Contando desde él, la rama está en el carbono {B}.","sw.none":"No hay grupo ni rama, así que no hacen falta números.","sw.numB":"Numera los carbonos desde el extremo que da a la rama el <b>número más pequeño</b>: desde el {side}, la rama está en el carbono {B}.","sw.numG":"Numera los carbonos desde el extremo que da al grupo el <b>número más pequeño</b>: desde el {side}, el grupo está en el carbono {P}.","sw.numGB":"Numera los carbonos desde el extremo que da al grupo el <b>número más pequeño</b>: desde el {side}, el grupo está en el carbono {P} y la rama en el carbono {B}.","sw.name":"Así que el nombre es <b>{nm}</b> (fórmula {mf}).","sw.wrong":"Contar desde el otro extremo daría \"{wrong}\", que es incorrecto.","sw.try0":"Pruébalo: elige –OH como grupo y mira cómo la terminación cambia a \"-ol\".","sw.try":"Pruébalo: mueve el grupo a lo largo de la cadena y mira cómo cambia el número del nombre.","sw.intro100":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbono.","sw.intro10b":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbono y una pequeña rama lateral CH₃ (metilo).","sw.intro1g0":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbono con un grupo {G}.","sw.intro1gb":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbono con un grupo {G} y una pequeña rama lateral CH₃ (metilo).","sw.introN00":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbonos.","sw.introN0b":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbonos y una pequeña rama lateral CH₃ (metilo).","sw.introNg0":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbonos con un grupo {G}.","sw.introNgb":"Cada molécula recibe un nombre exacto. Aquí: una cadena de {N} carbonos con un grupo {G} y una pequeña rama lateral CH₃ (metilo).",
  "short":"prefijo + raíz + sufijo","name":"Nomenclatura IUPAC de compuestos orgánicos",
  "fsub":"busca la cadena más larga con el grupo principal, numérala desde el extremo que da a ese grupo (y luego a las ramas) los localizadores más bajos, y escribe prefijos + raíz + sufijo",
  "idea":"Un nombre IUPAC tiene tres partes. La raíz indica cuántos carbonos tiene la cadena más larga que contiene el grupo principal: met 1, et 2, prop 3, but 4, pent 5, hex 6, hept 7, oct 8, non 9, dec 10. El sufijo indica el grupo principal, elegido por prioridad: –COOH (ácido -oico) > –CHO (-al) > >C=O (-ona) > –OH (-ol) > C=C (-eno); con solo enlaces simples, -ano. Se numera la cadena desde el extremo que da al grupo principal el localizador más bajo; si hay empate, se da el más bajo a las ramas. Los halógenos (cloro-) y las ramas alquilo (metil-) son solo prefijos y se escriben en orden alfabético con sus localizadores. –CHO y –COOH están siempre en el C1, así que no llevan número.",
  "p.n":"carbonos de la cadena","p.g":"grupo principal","p.k":"grupo en el carbono (desde la izquierda)","p.b":"rama metilo en el carbono (0 = ninguna)",
  "ex.fuel":"🔥 Gas de encendedor (isobutano)","ex.alcohol":"🏥 Alcohol de friegas","ex.branch":"⛽ Gasolina (alcano ramificado)","ex.priority":"🎨 Disolvente de pintura (prioridad)",
  "v.name":"nombre IUPAC","v.mf":"fórmula molecular","v.par":"cadena principal","v.grp":"grupo principal","v.dir":"numerada desde",
  "u.nm":"se llama {n}","u.gmol":"{m} g·mol⁻¹","w.none":"ninguno (solo prefijos)","w.L":"extremo izquierdo","w.R":"extremo derecho","w.chloro":"cloro","w.methyl":"metil",
  "s1":"metan","s2":"etan","s3":"propan","s4":"butan","s5":"pentan","s6":"hexan","s7":"heptan","s8":"octan","s9":"nonan","s10":"decan",
  "b1":"met","b2":"et","b3":"prop","b4":"but","b5":"pent","b6":"hex","b7":"hept","b8":"oct","b9":"non","b10":"dec",
  "n.ane":"{p}{s}o","n.ene0":"{p}{b}eno","n.eneN":"{p}{b}-{n}-eno","n.ol0":"{p}{s}ol","n.olN":"{p}{s}-{n}-ol","n.al":"{p}{s}al","n.one0":"{p}{s}ona","n.oneN":"{p}{s}-{n}-ona","n.oic":"ácido {p}{s}oico",
  "sx.5":"ácido -oico","sx.3":"-al","sx.4":"-ona","sx.2":"-ol","sx.1":"-eno","sx.6":"solo prefijo (-ano)",
  "t1":"{name}: la cadena más larga tiene {N} átomos de carbono, así que la cadena principal es {par}. Fórmula molecular {mf}, M = {M} g/mol.",
  "t2.0":"Un alcano sin ramas no necesita números: la raíz según la longitud de la cadena más -ano.",
  "t2.0b":"La rama metilo es solo un prefijo. Se numera desde el extremo más cercano a ella: desde el {side} queda en el C{B}.",
  "t2.g":"{grp} es el grupo principal, así que da el sufijo. Se numera desde el {side} para que tenga el localizador más bajo: C{L}.",
  "t2.end":"El carbono de {grp} es siempre el C1, al final de la cadena, así que su localizador no se escribe; las ramas se numeran desde él.",
  "t2.cl":"El Cl se escribe solo como prefijo cloro-. Se numera para que los prefijos tengan los localizadores más bajos (primer punto de diferencia; si empatan, cloro va primero por orden alfabético): aquí desde el {side}.",
  "t3w":"Pregunta: ¿es correcto \"{w}\"? (No: así se numera la cadena desde el extremo equivocado. El nombre correcto es {name}.)",
  "t3p":"Pregunta: una molécula tiene –OH y –COOH. ¿Cuál da el sufijo? (El –COOH: se nombra como ácido y el –OH pasa a ser el prefijo hidroxi-.)",
  "t4.fuel":"El gas de los encendedores y el GLP contienen butano y 2-metilpropano (isobutano): la misma fórmula C₄H₁₀, pero cadenas distintas, así que nombres distintos.",
  "t4.alcohol":"El alcohol de friegas de los hospitales es propan-2-ol (alcohol isopropílico). El 2 indica que el –OH está en el carbono central; el propan-1-ol es otro compuesto.",
  "t4.branch":"La gasolina contiene alcanos ramificados como el 2-metilbutano. Las cadenas ramificadas arden de forma más suave en el motor (mayor octanaje) que las lineales.",
  "t4.priority":"La 4-metilpentan-2-ona es un disolvente de pinturas y barnices. La cetona es el grupo principal, así que lleva el sufijo -ona y el número más bajo; el metilo es solo un prefijo.",
  "c.need":"necesita al menos {n} C","c.nob":"no cabe una rama","c.pri":"¿qué grupo da el sufijo?","c.high":"fila de arriba = mayor prioridad",
  "q1":"En la pizarra: {cf}. Da su nombre IUPAC y su masa molar.",
  "s.chain":"cadena más larga: {N} C → {par}","s.num":"numerar desde el {side}: localizadores {loc}","s.m":"masa molar de {mf} = {M} g·mol⁻¹","s.mf":"fórmula molecular {mf}",
  "q2":"Da el nombre IUPAC de este alcohol: {cf}",
  "q3":"Da el nombre IUPAC de este alcano ramificado: {cf}",
  "q4":"Calcula la masa molar de {name} (C = 12, H = 1, O = 16)."
 },
 hi:{
   "sw.st.fuel":"लाइटर की गैस छोटे ईंधन अणुओं से बनी है।","sw.st.alcohol":"अस्पताल त्वचा को रबिंग अल्कोहल से साफ़ करते हैं।","sw.st.branch":"पेट्रोल शृंखला जैसे अणुओं का मिश्रण है, कुछ में पार्श्व शाखाएँ होती हैं।","sw.st.priority":"पेंट थिनर में दो विशेषताओं वाला एक विलायक अणु होता है।","sw.fixUp":"इस समूह को कम से कम {n} कार्बन चाहिए, इसलिए बोर्ड {N} लेता है","sw.fixOnly1":"शृंखला में केवल {N} कार्बन है, इसलिए बोर्ड समूह को कार्बन {k} पर रखता है","sw.fixOnlyN":"शृंखला में केवल {N} कार्बन हैं, इसलिए बोर्ड समूह को कार्बन {k} पर रखता है","sw.fixCho":"शृंखला के सिरे पर >C=O असल में –CHO समूह होगा, इसलिए बोर्ड समूह को कार्बन {k} पर रखता है","sw.fixDbl":"द्वि-आबंध को जुड़ने के लिए अगला कार्बन चाहिए, इसलिए बोर्ड समूह को कार्बन {k} पर रखता है","sw.fixNot":"कार्बन {kIn} संभव नहीं है, इसलिए बोर्ड समूह को कार्बन {k} पर रखता है","sw.fixNob":"शाखा के लिए शृंखला बहुत छोटी है, इसलिए बोर्ड उसे हटा देता है","sw.fixLong":"कार्बन {bIn} पर शाखा बस शृंखला को लंबा कर देगी, इसलिए बोर्ड उसे कार्बन {b} पर रखता है","sw.fixCO":"C=O वाले कार्बन पर शाखा की जगह नहीं है, इसलिए बोर्ड उसे कार्बन {b} पर रखता है","sw.note":"ध्यान दें: {list}।","sw.parts0":"नाम के भाग होते हैं: <b>मूल</b> मुख्य शृंखला के कार्बन गिनता है ({N} → \"{root}\"), और <b>अंत</b> मुख्य समूह बताता है (कोई नहीं → \"-एन\")।","sw.parts6":"नाम के भाग होते हैं: <b>मूल</b> मुख्य शृंखला के कार्बन गिनता है ({N} → \"{root}\"), और <b>अंत</b> मुख्य समूह बताता है (कोई नहीं → \"-एन\"; Cl केवल आगे \"क्लोरो\" शब्द जोड़ता है)।","sw.partsG":"नाम के भाग होते हैं: <b>मूल</b> मुख्य शृंखला के कार्बन गिनता है ({N} → \"{root}\"), और <b>अंत</b> मुख्य समूह बताता है ({G} → जैसे \"{sx}\")।","sw.rev":"{G} वाला कार्बन हमेशा कार्बन 1 होता है, शृंखला के सिरे पर, इसलिए उसे संख्या नहीं चाहिए।","sw.revB":"उससे गिनने पर शाखा कार्बन {B} पर है।","sw.none":"न कोई समूह है न शाखा, इसलिए संख्याओं की ज़रूरत नहीं।","sw.numB":"कार्बनों को उस सिरे से गिनो जो शाखा को <b>सबसे छोटी संख्या</b> दे: {side} से, शाखा कार्बन {B} पर है।","sw.numG":"कार्बनों को उस सिरे से गिनो जो समूह को <b>सबसे छोटी संख्या</b> दे: {side} से, समूह कार्बन {P} पर है।","sw.numGB":"कार्बनों को उस सिरे से गिनो जो समूह को <b>सबसे छोटी संख्या</b> दे: {side} से, समूह कार्बन {P} पर और शाखा कार्बन {B} पर है।","sw.name":"तो नाम है <b>{nm}</b> (सूत्र {mf})।","sw.wrong":"दूसरे सिरे से गिनने पर \"{wrong}\" मिलेगा, जो गलत है।","sw.try0":"करके देखो: समूह के रूप में –OH चुनो और देखो अंत \"-ॉल\" में बदल जाता है।","sw.try":"करके देखो: समूह को शृंखला पर खिसकाओ और देखो नाम में संख्या बदलती है।","sw.intro100":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बन की एक शृंखला।","sw.intro10b":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बन की एक शृंखला, और एक छोटी CH₃ पार्श्व शाखा (मेथिल)।","sw.intro1g0":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बन की एक शृंखला, जिस पर {G} समूह है।","sw.intro1gb":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बन की एक शृंखला, जिस पर {G} समूह है, और एक छोटी CH₃ पार्श्व शाखा (मेथिल)।","sw.introN00":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बनों की एक शृंखला।","sw.introN0b":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बनों की एक शृंखला, और एक छोटी CH₃ पार्श्व शाखा (मेथिल)।","sw.introNg0":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बनों की एक शृंखला, जिस पर {G} समूह है।","sw.introNgb":"हर अणु को एक सटीक नाम मिलता है। यहाँ: {N} कार्बनों की एक शृंखला, जिस पर {G} समूह है, और एक छोटी CH₃ पार्श्व शाखा (मेथिल)।",
  "short":"पूर्वलग्न + मूल + अनुलग्न","name":"कार्बनिक यौगिकों का आईयूपीएसी नामकरण",
  "fsub":"मुख्य समूह वाली सबसे लंबी शृंखला चुनो, उसे उस सिरे से क्रमांकित करो जिससे उस समूह (फिर शाखाओं) को सबसे छोटे स्थान-अंक मिलें, फिर लिखो पूर्वलग्न + मूल + अनुलग्न",
  "idea":"आईयूपीएसी नाम के तीन भाग होते हैं। मूल शब्द मुख्य समूह वाली सबसे लंबी शृंखला के कार्बन बताता है: मेथ 1, एथ 2, प्रोप 3, ब्यूट 4, पेन्ट 5, हेक्स 6, हेप्ट 7, ऑक्ट 8, नोन 9, डेक 10। अनुलग्न मुख्य समूह बताता है, जो वरीयता से चुना जाता है: –CO⁠OH (जैसे एथेनॉइक अम्ल) > –C⁠HO (एथेनैल) > >C=O (प्रोपेनोन) > –OH (एथेनॉल) > C=C (एथीन); केवल एकल बंध हों तो एथेन जैसा नाम। शृंखला को उस सिरे से क्रमांकित करो जिससे मुख्य समूह को सबसे छोटा स्थान-अंक मिले; बराबरी हो तो शाखाओं को सबसे छोटे अंक दो। हैलोजन (क्लोरो) और ऐल्किल शाखाएँ (मेथिल) केवल पूर्वलग्न हैं, जो स्थान-अंकों के साथ वर्णक्रम में लिखे जाते हैं। –C⁠HO और –CO⁠OH हमेशा C1 पर होते हैं, इसलिए उनका अंक नहीं लिखा जाता।",
  "p.n":"शृंखला में कार्बन","p.g":"मुख्य समूह","p.k":"समूह वाला कार्बन (बाएँ से)","p.b":"मेथिल शाखा वाला कार्बन (0 = कोई नहीं)",
  "ex.fuel":"🔥 लाइटर गैस (आइसोब्यूटेन)","ex.alcohol":"🏥 अस्पताल का ऐल्कोहॉल","ex.branch":"⛽ पेट्रोल (शाखित ऐल्केन)","ex.priority":"🎨 पेंट विलायक (समूह वरीयता)",
  "v.name":"आईयूपीएसी नाम","v.mf":"अणुसूत्र","v.par":"जनक शृंखला","v.grp":"मुख्य समूह","v.dir":"क्रमांकन",
  "u.nm":"{n}","u.gmol":"{m} ग्राम/मोल","w.none":"कोई नहीं (केवल पूर्वलग्न)","w.L":"बाएँ सिरे","w.R":"दाएँ सिरे","w.chloro":"क्लोरो","w.methyl":"मेथिल",
  "s1":"मेथेन","s2":"एथेन","s3":"प्रोपेन","s4":"ब्यूटेन","s5":"पेन्टेन","s6":"हेक्सेन","s7":"हेप्टेन","s8":"ऑक्टेन","s9":"नोनेन","s10":"डेकेन",
  "b1":"मेथ","b2":"एथ","b3":"प्रोप","b4":"ब्यूट","b5":"पेन्ट","b6":"हेक्स","b7":"हेप्ट","b8":"ऑक्ट","b9":"नोन","b10":"डेक",
  "n.ane":"{p}{s}","n.ene0":"{p}{b}ीन","n.eneN":"{p}{b}-{n}-ईन","n.ol0":"{p}{s}ॉल","n.olN":"{p}{s}-{n}-ऑल","n.al":"{p}{s}ैल","n.one0":"{p}{s}ोन","n.oneN":"{p}{s}-{n}-ओन","n.oic":"{p}{s}ॉइक अम्ल",
  "sx.5":"एथेनॉइक अम्ल","sx.3":"एथेनैल","sx.4":"प्रोपेनोन","sx.2":"एथेनॉल","sx.1":"एथीन","sx.6":"क्लोरो-, मेथिल- (एथेन)",
  "t1":"{name}: सबसे लंबी शृंखला में {N} कार्बन परमाणु हैं, इसलिए जनक {par} है। अणुसूत्र {mf}, M = {M} ग्राम/मोल।",
  "t2.0":"अशाखित ऐल्केन को अंकों की ज़रूरत नहीं: शृंखला की लंबाई का मूल शब्द ही नाम है, जैसे ब्यूटेन।",
  "t2.0b":"मेथिल शाखा केवल पूर्वलग्न है। उसके पास वाले सिरे से क्रमांकन करो: {side} से गिनने पर वह C{B} पर है।",
  "t2.g":"{grp} मुख्य समूह है, इसलिए अनुलग्न वही देता है। {side} से क्रमांकन करो ताकि उसे सबसे छोटा स्थान-अंक मिले: C{L}।",
  "t2.end":"{grp} वाला कार्बन हमेशा शृंखला के सिरे पर C1 होता है, इसलिए उसका स्थान-अंक नहीं लिखा जाता; शाखाएँ उसी से गिनी जाती हैं।",
  "t2.cl":"Cl केवल पूर्वलग्न क्लोरो के रूप में लिखा जाता है। ऐसे क्रमांकन करो कि पूर्वलग्नों को सबसे छोटे अंक मिलें (पहला अंतर देखो; बराबरी हो तो वर्णक्रम में क्लोरो पहले): यहाँ {side} से।",
  "t3w":"पूछिए: क्या \"{w}\" सही है? (नहीं: इसमें शृंखला गलत सिरे से गिनी गई है। सही नाम {name} है।)",
  "t3p":"पूछिए: एक अणु में –OH और –CO⁠OH दोनों हैं। अनुलग्न कौन देगा? (–CO⁠OH: इसे अम्ल के रूप में नाम दिया जाता है और –OH पूर्वलग्न हाइड्रॉक्सी बन जाता है।)",
  "t4.fuel":"लाइटर गैस और एलपीजी में ब्यूटेन और 2-मेथिलप्रोपेन (आइसोब्यूटेन) होते हैं: अणुसूत्र एक ही C₄H₁₀, पर शृंखलाएँ अलग, इसलिए नाम अलग।",
  "t4.alcohol":"अस्पतालों का ऐल्कोहॉल प्रोपेन-2-ऑल (आइसोप्रोपिल ऐल्कोहॉल) है। 2 बताता है कि –OH बीच वाले कार्बन पर है; प्रोपेन-1-ऑल अलग यौगिक है।",
  "t4.branch":"पेट्रोल में 2-मेथिलब्यूटेन जैसे शाखित ऐल्केन होते हैं। शाखित शृंखलाएँ इंजन में सीधी शृंखलाओं से अधिक सहजता से जलती हैं (ऊँची ऑक्टेन संख्या)।",
  "t4.priority":"4-मेथिलपेन्टेन-2-ओन पेंट और वार्निश का विलायक है। कीटोन मुख्य समूह है, इसलिए उसे अनुलग्न ओन और सबसे छोटा अंक मिलता है; मेथिल केवल पूर्वलग्न है।",
  "c.need":"कम से कम {n} C चाहिए","c.nob":"शाखा की जगह नहीं","c.pri":"अनुलग्न कौन-सा समूह देगा?","c.high":"ऊपर की पंक्ति = सबसे अधिक वरीयता",
  "q1":"बोर्ड पर: {cf}। इसका आईयूपीएसी नाम और मोलर द्रव्यमान बताओ।",
  "s.chain":"सबसे लंबी शृंखला: {N} C → {par}","s.num":"{side} से क्रमांकन: स्थान-अंक {loc}","s.m":"M({mf}) = {M} ग्राम/मोल","s.mf":"अणुसूत्र {mf}",
  "q2":"इस ऐल्कोहॉल का आईयूपीएसी नाम बताओ: {cf}",
  "q3":"इस शाखित ऐल्केन का आईयूपीएसी नाम बताओ: {cf}",
  "q4":"{name} का मोलर द्रव्यमान ज्ञात करो (C = 12, H = 1, O = 16)।"
 },
 te:{
   "sw.st.fuel":"లైటర్ వాయువు చిన్న ఇంధన అణువులతో తయారైంది.","sw.st.alcohol":"ఆసుపత్రుల్లో చర్మాన్ని రబ్బింగ్ ఆల్కహాల్‌తో శుభ్రం చేస్తారు.","sw.st.branch":"పెట్రోల్ గొలుసు ఆకార అణువుల మిశ్రమం, కొన్నింటికి పక్క శాఖలు ఉంటాయి.","sw.st.priority":"పెయింట్ థిన్నర్‌లో రెండు లక్షణాలు ఉన్న ఒక ద్రావణి అణువు ఉంటుంది.","sw.fixUp":"ఈ సమూహానికి కనీసం {n} కార్బన్లు కావాలి, కాబట్టి బోర్డు {N} వాడుతుంది","sw.fixOnly1":"గొలుసులో {N} కార్బన్ మాత్రమే ఉంది, కాబట్టి బోర్డు సమూహాన్ని కార్బన్ {k} పై ఉంచుతుంది","sw.fixOnlyN":"గొలుసులో {N} కార్బన్లు మాత్రమే ఉన్నాయి, కాబట్టి బోర్డు సమూహాన్ని కార్బన్ {k} పై ఉంచుతుంది","sw.fixCho":"గొలుసు చివర >C=O నిజానికి –CHO సమూహం అవుతుంది, కాబట్టి బోర్డు సమూహాన్ని కార్బన్ {k} పై ఉంచుతుంది","sw.fixDbl":"ద్విబంధానికి కలవడానికి తర్వాతి కార్బన్ కావాలి, కాబట్టి బోర్డు సమూహాన్ని కార్బన్ {k} పై ఉంచుతుంది","sw.fixNot":"కార్బన్ {kIn} సాధ్యం కాదు, కాబట్టి బోర్డు సమూహాన్ని కార్బన్ {k} పై ఉంచుతుంది","sw.fixNob":"శాఖకు గొలుసు చాలా చిన్నది, కాబట్టి బోర్డు దాన్ని తీసేస్తుంది","sw.fixLong":"కార్బన్ {bIn} పై శాఖ గొలుసును పొడవు చేస్తుంది అంతే, కాబట్టి బోర్డు దాన్ని కార్బన్ {b} పై ఉంచుతుంది","sw.fixCO":"C=O కార్బన్‌పై శాఖకు చోటు లేదు, కాబట్టి బోర్డు దాన్ని కార్బన్ {b} పై ఉంచుతుంది","sw.note":"గమనిక: {list}.","sw.parts0":"పేరుకు భాగాలు ఉంటాయి: <b>మూలం</b> ప్రధాన గొలుసులోని కార్బన్లను లెక్కిస్తుంది ({N} → \"{root}\"), <b>అంత్యం</b> ప్రధాన సమూహాన్ని చెబుతుంది (ఏదీ లేదు → \"-ఏన్\").","sw.parts6":"పేరుకు భాగాలు ఉంటాయి: <b>మూలం</b> ప్రధాన గొలుసులోని కార్బన్లను లెక్కిస్తుంది ({N} → \"{root}\"), <b>అంత్యం</b> ప్రధాన సమూహాన్ని చెబుతుంది (ఏదీ లేదు → \"-ఏన్\"; Cl ముందు \"క్లోరో\" అనే పదాన్ని మాత్రమే కలుపుతుంది).","sw.partsG":"పేరుకు భాగాలు ఉంటాయి: <b>మూలం</b> ప్రధాన గొలుసులోని కార్బన్లను లెక్కిస్తుంది ({N} → \"{root}\"), <b>అంత్యం</b> ప్రధాన సమూహాన్ని చెబుతుంది ({G} → ఉదా. \"{sx}\").","sw.rev":"{G} కార్బన్ ఎప్పుడూ కార్బన్ 1, గొలుసు చివర, కాబట్టి దానికి సంఖ్య అవసరం లేదు.","sw.revB":"దాని నుంచి లెక్కిస్తే, శాఖ కార్బన్ {B} పై ఉంది.","sw.none":"సమూహం గానీ శాఖ గానీ లేవు, కాబట్టి సంఖ్యలు అవసరం లేదు.","sw.numB":"శాఖకు <b>అతి చిన్న సంఖ్య</b> ఇచ్చే చివర నుంచి కార్బన్లకు సంఖ్యలు ఇవ్వు: {side} నుంచి, శాఖ కార్బన్ {B} పై ఉంది.","sw.numG":"సమూహానికి <b>అతి చిన్న సంఖ్య</b> ఇచ్చే చివర నుంచి కార్బన్లకు సంఖ్యలు ఇవ్వు: {side} నుంచి, సమూహం కార్బన్ {P} పై ఉంది.","sw.numGB":"సమూహానికి <b>అతి చిన్న సంఖ్య</b> ఇచ్చే చివర నుంచి కార్బన్లకు సంఖ్యలు ఇవ్వు: {side} నుంచి, సమూహం కార్బన్ {P} పై, శాఖ కార్బన్ {B} పై ఉన్నాయి.","sw.name":"కాబట్టి పేరు <b>{nm}</b> (ఫార్ములా {mf}).","sw.wrong":"మరో చివర నుంచి లెక్కిస్తే \"{wrong}\" వస్తుంది, అది తప్పు.","sw.try0":"ప్రయత్నించు: సమూహంగా –OH ఎంచుకుని అంత్యం \"-ఆల్\" గా మారడం చూడు.","sw.try":"ప్రయత్నించు: సమూహాన్ని గొలుసు వెంట కదిలించి పేరులో సంఖ్య మారడం చూడు.","sw.intro100":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్ ఉన్న ఒక గొలుసు.","sw.intro10b":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్ ఉన్న ఒక గొలుసు, ఒక చిన్న CH₃ పక్క శాఖ (మిథైల్).","sw.intro1g0":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్ ఉన్న ఒక గొలుసు, దానిపై {G} సమూహం.","sw.intro1gb":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్ ఉన్న ఒక గొలుసు, దానిపై {G} సమూహం, ఒక చిన్న CH₃ పక్క శాఖ (మిథైల్).","sw.introN00":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్లు ఉన్న ఒక గొలుసు.","sw.introN0b":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్లు ఉన్న ఒక గొలుసు, ఒక చిన్న CH₃ పక్క శాఖ (మిథైల్).","sw.introNg0":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్లు ఉన్న ఒక గొలుసు, దానిపై {G} సమూహం.","sw.introNgb":"ప్రతి అణువుకు ఒక ఖచ్చితమైన పేరు ఉంటుంది. ఇక్కడ: {N} కార్బన్లు ఉన్న ఒక గొలుసు, దానిపై {G} సమూహం, ఒక చిన్న CH₃ పక్క శాఖ (మిథైల్).",
  "short":"పూర్వప్రత్యయం + మూలం + ప్రత్యయం","name":"కర్బన సమ్మేళనాల ఐయూపీఏసీ నామకరణం",
  "fsub":"ప్రధాన సమూహం ఉన్న పొడవైన గొలుసును ఎంచుకోండి, ఆ సమూహానికి (తర్వాత శాఖలకు) అతి చిన్న స్థాన సంఖ్యలు వచ్చే చివరి నుంచి సంఖ్యలు వేయండి, తర్వాత పూర్వప్రత్యయం + మూలం + ప్రత్యయం రాయండి",
  "idea":"ఐయూపీఏసీ పేరుకు మూడు భాగాలు. మూల పదం ప్రధాన సమూహం ఉన్న పొడవైన గొలుసులోని కార్బన్‌ల సంఖ్య చెబుతుంది: మీథ్ 1, ఈథ్ 2, ప్రొప్ 3, బ్యూట్ 4, పెంట్ 5, హెక్స్ 6, హెప్ట్ 7, ఆక్ట్ 8, నోన్ 9, డెక్ 10. ప్రత్యయం ప్రధాన సమూహాన్ని చెబుతుంది, ప్రాధాన్యత ప్రకారం: –CO⁠OH (ఉదా. ఈథేనోయిక్ ఆమ్లం) > –C⁠HO (ఈథేనైల్) > >C=O (ప్రొపేనోన్) > –OH (ఈథేనాల్) > C=C (ఈథీన్); ఏక బంధాలే ఉంటే ఈథేన్ లాంటి పేరు. ప్రధాన సమూహానికి అతి చిన్న స్థాన సంఖ్య వచ్చే చివరి నుంచి గొలుసుకు సంఖ్యలు వేయండి; సమానమైతే శాఖలకు చిన్న సంఖ్యలు ఇవ్వండి. హాలోజన్‌లు (క్లోరో), ఆల్కైల్ శాఖలు (మిథైల్) పూర్వప్రత్యయాలు మాత్రమే, స్థాన సంఖ్యలతో అక్షర క్రమంలో రాస్తారు. –C⁠HO, –CO⁠OH ఎప్పుడూ C1 పైనే ఉంటాయి, కాబట్టి వాటికి సంఖ్య రాయరు.",
  "p.n":"గొలుసులో కార్బన్‌లు","p.g":"ప్రధాన సమూహం","p.k":"సమూహం ఉన్న కార్బన్ (ఎడమ నుంచి)","p.b":"మిథైల్ శాఖ ఉన్న కార్బన్ (0 = లేదు)",
  "ex.fuel":"🔥 లైటర్ వాయువు (ఐసోబ్యూటేన్)","ex.alcohol":"🏥 ఆసుపత్రి ఆల్కహాల్","ex.branch":"⛽ పెట్రోల్ (శాఖా ఆల్కేన్)","ex.priority":"🎨 పెయింట్ ద్రావణి (సమూహ ప్రాధాన్యత)",
  "v.name":"ఐయూపీఏసీ పేరు","v.mf":"అణు ఫార్ములా","v.par":"మాతృ గొలుసు","v.grp":"ప్రధాన సమూహం","v.dir":"సంఖ్యలు",
  "u.nm":"{n}","u.gmol":"{m} గ్రా/మోల్","w.none":"లేదు (పూర్వప్రత్యయాలే)","w.L":"ఎడమ చివరి","w.R":"కుడి చివరి","w.chloro":"క్లోరో","w.methyl":"మిథైల్",
  "s1":"మీథేన","s2":"ఈథేన","s3":"ప్రొపేన","s4":"బ్యూటేన","s5":"పెంటేన","s6":"హెక్సేన","s7":"హెప్టేన","s8":"ఆక్టేన","s9":"నోనేన","s10":"డెకేన",
  "b1":"మీథ","b2":"ఈథ","b3":"ప్రొప","b4":"బ్యూట","b5":"పెంట","b6":"హెక్స","b7":"హెప్ట","b8":"ఆక్ట","b9":"నోన","b10":"డెక",
  "n.ane":"{p}{s}్","n.ene0":"{p}{b}ీన్","n.eneN":"{p}{b}్-{n}-ఈన్","n.ol0":"{p}{s}ాల్","n.olN":"{p}{s}్-{n}-ఆల్","n.al":"{p}{s}ైల్","n.one0":"{p}{s}ోన్","n.oneN":"{p}{s}్-{n}-ఓన్","n.oic":"{p}{s}ోయిక్ ఆమ్లం",
  "sx.5":"ఈథేనోయిక్ ఆమ్లం","sx.3":"ఈథేనైల్","sx.4":"ప్రొపేనోన్","sx.2":"ఈథేనాల్","sx.1":"ఈథీన్","sx.6":"క్లోరో-, మిథైల్- (ఈథేన్)",
  "t1":"{name}: పొడవైన గొలుసులో {N} కార్బన్ పరమాణువులు, కాబట్టి మాతృ సమ్మేళనం {par}. అణు ఫార్ములా {mf}, M = {M} గ్రా/మోల్.",
  "t2.0":"శాఖలు లేని ఆల్కేన్‌కు సంఖ్యలు అక్కర్లేదు: గొలుసు పొడవు మూల పదమే పేరు, ఉదా. బ్యూటేన్.",
  "t2.0b":"మిథైల్ శాఖ పూర్వప్రత్యయం మాత్రమే. దానికి దగ్గరి చివరి నుంచి సంఖ్యలు వేయండి: {side} నుంచి అది C{B} పై ఉంది.",
  "t2.g":"{grp} ప్రధాన సమూహం, కాబట్టి ప్రత్యయం అదే ఇస్తుంది. దానికి అతి చిన్న స్థాన సంఖ్య రావడానికి {side} నుంచి సంఖ్యలు వేయండి: C{L}.",
  "t2.end":"{grp} కార్బన్ ఎప్పుడూ గొలుసు చివర C1, కాబట్టి దాని స్థాన సంఖ్య రాయరు; శాఖలను దాని నుంచే లెక్కిస్తారు.",
  "t2.cl":"Cl ను క్లోరో అనే పూర్వప్రత్యయంగానే రాస్తారు. పూర్వప్రత్యయాలకు అతి చిన్న సంఖ్యలు వచ్చేలా సంఖ్యలు వేయండి (మొదటి తేడా చూడండి; సమానమైతే అక్షర క్రమంలో క్లోరో ముందు): ఇక్కడ {side} నుంచి.",
  "t3w":"అడగండి: \"{w}\" సరైనదా? (కాదు: అది గొలుసును తప్పు చివరి నుంచి లెక్కిస్తుంది. సరైన పేరు {name}.)",
  "t3p":"అడగండి: ఒక అణువులో –OH, –CO⁠OH రెండూ ఉన్నాయి. ప్రత్యయం ఏది ఇస్తుంది? (–CO⁠OH: దాన్ని ఆమ్లంగా పిలుస్తారు, –OH హైడ్రాక్సీ పూర్వప్రత్యయం అవుతుంది.)",
  "t4.fuel":"లైటర్ వాయువు, ఎల్‌పీజీలో బ్యూటేన్, 2-మిథైల్‌ప్రొపేన్ (ఐసోబ్యూటేన్) ఉంటాయి: అణు ఫార్ములా ఒకటే C₄H₁₀, కానీ గొలుసులు వేరు, కాబట్టి పేర్లు వేరు.",
  "t4.alcohol":"ఆసుపత్రుల ఆల్కహాల్ ప్రొపేన్-2-ఆల్ (ఐసోప్రొపైల్ ఆల్కహాల్). 2 అంటే –OH మధ్య కార్బన్‌పై ఉంది; ప్రొపేన్-1-ఆల్ వేరే సమ్మేళనం.",
  "t4.branch":"పెట్రోల్‌లో 2-మిథైల్‌బ్యూటేన్ లాంటి శాఖా ఆల్కేన్‌లు ఉంటాయి. శాఖా గొలుసులు ఇంజిన్‌లో తిన్నని గొలుసుల కంటే సాఫీగా మండుతాయి (ఎక్కువ ఆక్టేన్ సంఖ్య).",
  "t4.priority":"4-మిథైల్‌పెంటేన్-2-ఓన్ పెయింట్, వార్నిష్‌ల ద్రావణి. కీటోన్ ప్రధాన సమూహం, కాబట్టి దానికి ఓన్ ప్రత్యయం, అతి చిన్న సంఖ్య; మిథైల్ పూర్వప్రత్యయం మాత్రమే.",
  "c.need":"కనీసం {n} C కావాలి","c.nob":"శాఖకు చోటు లేదు","c.pri":"ప్రత్యయం ఏ సమూహం ఇస్తుంది?","c.high":"పై వరుస = అత్యధిక ప్రాధాన్యత",
  "q1":"బోర్డుపై: {cf}. దాని ఐయూపీఏసీ పేరు, మోలార్ ద్రవ్యరాశి చెప్పండి.",
  "s.chain":"పొడవైన గొలుసు: {N} C → {par}","s.num":"{side} నుంచి సంఖ్యలు: స్థాన సంఖ్యలు {loc}","s.m":"M({mf}) = {M} గ్రా/మోల్","s.mf":"అణు ఫార్ములా {mf}",
  "q2":"ఈ ఆల్కహాల్ ఐయూపీఏసీ పేరు చెప్పండి: {cf}",
  "q3":"ఈ శాఖా ఆల్కేన్ ఐయూపీఏసీ పేరు చెప్పండి: {cf}",
  "q4":"{name} మోలార్ ద్రవ్యరాశి కనుగొనండి (C = 12, H = 1, O = 16)."
 },
 ta:{
   "sw.st.fuel":"லைட்டர் வாயு சிறிய எரிபொருள் மூலக்கூறுகளால் ஆனது.","sw.st.alcohol":"மருத்துவமனைகள் தோலை ரப்பிங் ஆல்கஹாலால் சுத்தம் செய்கின்றன.","sw.st.branch":"பெட்ரோல் சங்கிலி வடிவ மூலக்கூறுகளின் கலவை, சிலவற்றுக்குப் பக்கக் கிளைகள் உண்டு.","sw.st.priority":"பெயிண்ட் தின்னரில் இரண்டு அம்சங்கள் கொண்ட ஒரு கரைப்பான் மூலக்கூறு உள்ளது.","sw.fixUp":"இந்தத் தொகுதிக்குக் குறைந்தது {n} கார்பன்கள் தேவை, எனவே பலகை {N} ஐப் பயன்படுத்துகிறது","sw.fixOnly1":"சங்கிலியில் {N} கார்பன் மட்டுமே உள்ளது, எனவே பலகை தொகுதியைக் கார்பன் {k} இல் வைக்கிறது","sw.fixOnlyN":"சங்கிலியில் {N} கார்பன்கள் மட்டுமே உள்ளன, எனவே பலகை தொகுதியைக் கார்பன் {k} இல் வைக்கிறது","sw.fixCho":"சங்கிலியின் முனையில் >C=O உண்மையில் –CHO தொகுதி ஆகும், எனவே பலகை தொகுதியைக் கார்பன் {k} இல் வைக்கிறது","sw.fixDbl":"இரட்டைப் பிணைப்புக்கு இணைய அடுத்த கார்பன் தேவை, எனவே பலகை தொகுதியைக் கார்பன் {k} இல் வைக்கிறது","sw.fixNot":"கார்பன் {kIn} சாத்தியமில்லை, எனவே பலகை தொகுதியைக் கார்பன் {k} இல் வைக்கிறது","sw.fixNob":"கிளைக்குச் சங்கிலி மிகக் குட்டை, எனவே பலகை அதை நீக்குகிறது","sw.fixLong":"கார்பன் {bIn} இல் கிளை சங்கிலியை நீளமாக்கும் அவ்வளவே, எனவே பலகை அதைக் கார்பன் {b} இல் வைக்கிறது","sw.fixCO":"C=O கார்பனில் கிளைக்கு இடமில்லை, எனவே பலகை அதைக் கார்பன் {b} இல் வைக்கிறது","sw.note":"குறிப்பு: {list}.","sw.parts0":"பெயருக்குப் பகுதிகள் உண்டு: <b>வேர்</b> முதன்மைச் சங்கிலியின் கார்பன்களை எண்ணுகிறது ({N} → \"{root}\"), <b>முடிவு</b> முதன்மைத் தொகுதியைச் சொல்கிறது (எதுவும் இல்லை → \"-ஏன்\").","sw.parts6":"பெயருக்குப் பகுதிகள் உண்டு: <b>வேர்</b> முதன்மைச் சங்கிலியின் கார்பன்களை எண்ணுகிறது ({N} → \"{root}\"), <b>முடிவு</b> முதன்மைத் தொகுதியைச் சொல்கிறது (எதுவும் இல்லை → \"-ஏன்\"; Cl முன்னால் \"குளோரோ\" என்ற சொல்லை மட்டும் சேர்க்கிறது).","sw.partsG":"பெயருக்குப் பகுதிகள் உண்டு: <b>வேர்</b> முதன்மைச் சங்கிலியின் கார்பன்களை எண்ணுகிறது ({N} → \"{root}\"), <b>முடிவு</b> முதன்மைத் தொகுதியைச் சொல்கிறது ({G} → எ.கா. \"{sx}\").","sw.rev":"{G} கார்பன் எப்போதும் கார்பன் 1, சங்கிலியின் முனையில், எனவே அதற்கு எண் தேவையில்லை.","sw.revB":"அதிலிருந்து எண்ணினால், கிளை கார்பன் {B} இல் உள்ளது.","sw.none":"தொகுதியும் இல்லை, கிளையும் இல்லை, எனவே எண்கள் தேவையில்லை.","sw.numB":"கிளைக்கு <b>மிகச் சிறிய எண்</b> தரும் முனையிலிருந்து கார்பன்களுக்கு எண்ணிடு: {side} பக்கமிருந்து, கிளை கார்பன் {B} இல் உள்ளது.","sw.numG":"தொகுதிக்கு <b>மிகச் சிறிய எண்</b> தரும் முனையிலிருந்து கார்பன்களுக்கு எண்ணிடு: {side} பக்கமிருந்து, தொகுதி கார்பன் {P} இல் உள்ளது.","sw.numGB":"தொகுதிக்கு <b>மிகச் சிறிய எண்</b> தரும் முனையிலிருந்து கார்பன்களுக்கு எண்ணிடு: {side} பக்கமிருந்து, தொகுதி கார்பன் {P} இலும் கிளை கார்பன் {B} இலும் உள்ளன.","sw.name":"எனவே பெயர் <b>{nm}</b> (வாய்பாடு {mf}).","sw.wrong":"மறு முனையிலிருந்து எண்ணினால் \"{wrong}\" கிடைக்கும், அது தவறு.","sw.try0":"முயன்று பார்: தொகுதியாக –OH ஐத் தேர்ந்தெடுத்து முடிவு \"-ஆல்\" ஆக மாறுவதைப் பார்.","sw.try":"முயன்று பார்: தொகுதியைச் சங்கிலி வழியே நகர்த்தி, பெயரிலுள்ள எண் மாறுவதைப் பார்.","sw.intro100":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன் கொண்ட ஒரு சங்கிலி.","sw.intro10b":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன் கொண்ட ஒரு சங்கிலி, ஒரு சிறிய CH₃ பக்கக் கிளை (மெத்தில்).","sw.intro1g0":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன் கொண்ட ஒரு சங்கிலி, அதில் {G} தொகுதி.","sw.intro1gb":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன் கொண்ட ஒரு சங்கிலி, அதில் {G} தொகுதி, ஒரு சிறிய CH₃ பக்கக் கிளை (மெத்தில்).","sw.introN00":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன்கள் கொண்ட ஒரு சங்கிலி.","sw.introN0b":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன்கள் கொண்ட ஒரு சங்கிலி, ஒரு சிறிய CH₃ பக்கக் கிளை (மெத்தில்).","sw.introNg0":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன்கள் கொண்ட ஒரு சங்கிலி, அதில் {G} தொகுதி.","sw.introNgb":"ஒவ்வொரு மூலக்கூறுக்கும் ஒரு துல்லியமான பெயர் உண்டு. இங்கு: {N} கார்பன்கள் கொண்ட ஒரு சங்கிலி, அதில் {G} தொகுதி, ஒரு சிறிய CH₃ பக்கக் கிளை (மெத்தில்).",
  "short":"முன்னொட்டு + வேர் + பின்னொட்டு","name":"கரிமச் சேர்மங்களின் ஐயூபிஏசி பெயரிடல்",
  "fsub":"முதன்மைத் தொகுதி உள்ள நீளமான சங்கிலியைத் தேர்ந்தெடு, அத்தொகுதிக்கு (பின் கிளைகளுக்கு) மிகச் சிறிய இட எண்கள் கிடைக்கும் முனையிலிருந்து எண்ணிடு, பின் முன்னொட்டு + வேர் + பின்னொட்டு எழுது",
  "idea":"ஐயூபிஏசி பெயருக்கு மூன்று பகுதிகள். வேர்ச்சொல் முதன்மைத் தொகுதி உள்ள நீளமான சங்கிலியின் கார்பன் எண்ணிக்கையைச் சொல்கிறது: மீத் 1, ஈத் 2, புரொப் 3, பியூட் 4, பென்ட் 5, ஹெக்ஸ் 6, ஹெப்ட் 7, ஆக்ட் 8, நோன் 9, டெக் 10. பின்னொட்டு முதன்மைத் தொகுதியைச் சொல்கிறது, முன்னுரிமைப்படி: –CO⁠OH (எ.கா. ஈத்தேனாயிக் அமிலம்) > –C⁠HO (ஈத்தேனைல்) > >C=O (புரொப்பேனோன்) > –OH (ஈத்தேனால்) > C=C (ஈத்தீன்); ஒற்றைப் பிணைப்புகள் மட்டும் என்றால் ஈத்தேன் போன்ற பெயர். முதன்மைத் தொகுதிக்கு மிகச் சிறிய இட எண் கிடைக்கும் முனையிலிருந்து சங்கிலிக்கு எண்ணிடு; சமமானால் கிளைகளுக்குச் சிறிய எண்கள் கொடு. ஹாலஜன்கள் (குளோரோ), ஆல்கைல் கிளைகள் (மெத்தில்) முன்னொட்டுகள் மட்டுமே, இட எண்களுடன் அகர வரிசையில் எழுதப்படுகின்றன. –C⁠HO, –CO⁠OH எப்போதும் C1 இல் இருப்பதால் அவற்றுக்கு எண் எழுதுவதில்லை.",
  "p.n":"சங்கிலியில் கார்பன்கள்","p.g":"முதன்மைத் தொகுதி","p.k":"தொகுதி உள்ள கார்பன் (இடமிருந்து)","p.b":"மெத்தில் கிளை உள்ள கார்பன் (0 = இல்லை)",
  "ex.fuel":"🔥 லைட்டர் வாயு (ஐசோபியூட்டேன்)","ex.alcohol":"🏥 மருத்துவமனை ஆல்கஹால்","ex.branch":"⛽ பெட்ரோல் (கிளை ஆல்கேன்)","ex.priority":"🎨 பெயிண்ட் கரைப்பான் (தொகுதி முன்னுரிமை)",
  "v.name":"ஐயூபிஏசி பெயர்","v.mf":"மூலக்கூறு வாய்பாடு","v.par":"தாய்ச் சங்கிலி","v.grp":"முதன்மைத் தொகுதி","v.dir":"எண்ணிடல்",
  "u.nm":"{n}","u.gmol":"{m} கி/மோல்","w.none":"இல்லை (முன்னொட்டுகள் மட்டும்)","w.L":"இடது முனை","w.R":"வலது முனை","w.chloro":"குளோரோ","w.methyl":"மெத்தில்",
  "s1":"மீத்தேன","s2":"ஈத்தேன","s3":"புரொப்பேன","s4":"பியூட்டேன","s5":"பென்டேன","s6":"ஹெக்சேன","s7":"ஹெப்டேன","s8":"ஆக்டேன","s9":"நோனேன","s10":"டெக்கேன",
  "b1":"மீத்த","b2":"ஈத்த","b3":"புரொப்ப","b4":"பியூட்ட","b5":"பென்ட","b6":"ஹெக்ஸ","b7":"ஹெப்ட","b8":"ஆக்ட","b9":"நோன","b10":"டெக்க",
  "n.ane":"{p}{s}்","n.ene0":"{p}{b}ீன்","n.eneN":"{p}{n}-{b}ீன்","n.ol0":"{p}{s}ால்","n.olN":"{p}{s}்-{n}-ஆல்","n.al":"{p}{s}ைல்","n.one0":"{p}{s}ோன்","n.oneN":"{p}{s}்-{n}-ஓன்","n.oic":"{p}{s}ாயிக் அமிலம்",
  "sx.5":"ஈத்தேனாயிக் அமிலம்","sx.3":"ஈத்தேனைல்","sx.4":"புரொப்பேனோன்","sx.2":"ஈத்தேனால்","sx.1":"ஈத்தீன்","sx.6":"குளோரோ-, மெத்தில்- (ஈத்தேன்)",
  "t1":"{name}: நீளமான சங்கிலியில் {N} கார்பன் அணுக்கள், எனவே தாய்ச் சேர்மம் {par}. மூலக்கூறு வாய்பாடு {mf}, M = {M} கி/மோல்.",
  "t2.0":"கிளையில்லா ஆல்கேனுக்கு எண்கள் தேவையில்லை: சங்கிலி நீளத்தின் வேர்ச்சொல்லே பெயர், எ.கா. பியூட்டேன்.",
  "t2.0b":"மெத்தில் கிளை முன்னொட்டு மட்டுமே. அதற்கு அருகிலுள்ள முனையிலிருந்து எண்ணிடு: {side} இலிருந்து அது C{B} இல் உள்ளது.",
  "t2.g":"{grp} முதன்மைத் தொகுதி, எனவே பின்னொட்டை அதுவே தருகிறது. அதற்கு மிகச் சிறிய இட எண் கிடைக்க {side} இலிருந்து எண்ணிடு: C{L}.",
  "t2.end":"{grp} கார்பன் எப்போதும் சங்கிலியின் முனையில் C1, எனவே அதன் இட எண் எழுதப்படுவதில்லை; கிளைகள் அதிலிருந்தே எண்ணப்படுகின்றன.",
  "t2.cl":"Cl குளோரோ என்ற முன்னொட்டாக மட்டுமே எழுதப்படுகிறது. முன்னொட்டுகளுக்கு மிகச் சிறிய எண்கள் கிடைக்கும்படி எண்ணிடு (முதல் வேறுபாட்டைப் பார்; சமமானால் அகர வரிசையில் குளோரோ முதலில்): இங்கே {side} இலிருந்து.",
  "t3w":"கேளுங்கள்: \"{w}\" சரியா? (இல்லை: அது சங்கிலியைத் தவறான முனையிலிருந்து எண்ணுகிறது. சரியான பெயர் {name}.)",
  "t3p":"கேளுங்கள்: ஒரு மூலக்கூறில் –OH, –CO⁠OH இரண்டும் உள்ளன. பின்னொட்டை எது தரும்? (–CO⁠OH: அது அமிலமாகப் பெயரிடப்படுகிறது, –OH ஹைட்ராக்சி என்ற முன்னொட்டாகிறது.)",
  "t4.fuel":"லைட்டர் வாயுவிலும் எல்பிஜியிலும் பியூட்டேன், 2-மெத்தில்புரொப்பேன் (ஐசோபியூட்டேன்) உள்ளன: வாய்பாடு ஒன்றே C₄H₁₀, ஆனால் சங்கிலிகள் வேறு, எனவே பெயர்கள் வேறு.",
  "t4.alcohol":"மருத்துவமனை ஆல்கஹால் புரொப்பேன்-2-ஆல் (ஐசோபுரோப்பைல் ஆல்கஹால்). 2 என்பது –OH நடுக் கார்பனில் உள்ளது என்கிறது; புரொப்பேன்-1-ஆல் வேறு சேர்மம்.",
  "t4.branch":"பெட்ரோலில் 2-மெத்தில்பியூட்டேன் போன்ற கிளை ஆல்கேன்கள் உள்ளன. கிளைச் சங்கிலிகள் நேர்ச் சங்கிலிகளைவிட இயந்திரத்தில் சீராக எரிகின்றன (அதிக ஆக்டேன் எண்).",
  "t4.priority":"4-மெத்தில்பென்டேன்-2-ஓன் பெயிண்ட், வார்னிஷ் கரைப்பான். கீட்டோன் முதன்மைத் தொகுதி, எனவே அதற்கு ஓன் பின்னொட்டும் மிகச் சிறிய எண்ணும்; மெத்தில் முன்னொட்டு மட்டுமே.",
  "c.need":"குறைந்தது {n} C தேவை","c.nob":"கிளைக்கு இடமில்லை","c.pri":"பின்னொட்டை எந்தத் தொகுதி தரும்?","c.high":"மேல் வரிசை = அதிக முன்னுரிமை",
  "q1":"பலகையில்: {cf}. அதன் ஐயூபிஏசி பெயரையும் மோலார் நிறையையும் தருக.",
  "s.chain":"நீளமான சங்கிலி: {N} C → {par}","s.num":"{side} இலிருந்து எண்ணிடல்: இட எண்கள் {loc}","s.m":"M({mf}) = {M} கி/மோல்","s.mf":"மூலக்கூறு வாய்பாடு {mf}",
  "q2":"இந்த ஆல்கஹாலின் ஐயூபிஏசி பெயரைத் தருக: {cf}",
  "q3":"இந்தக் கிளை ஆல்கேனின் ஐயூபிஏசி பெயரைத் தருக: {cf}",
  "q4":"{name} இன் மோலார் நிறையைக் காண்க (C = 12, H = 1, O = 16)."
 },
 kn:{
   "sw.st.fuel":"ಲೈಟರ್ ಅನಿಲ ಸಣ್ಣ ಇಂಧನ ಅಣುಗಳಿಂದ ಆಗಿದೆ.","sw.st.alcohol":"ಆಸ್ಪತ್ರೆಗಳು ಚರ್ಮವನ್ನು ರಬ್ಬಿಂಗ್ ಆಲ್ಕೋಹಾಲ್‌ನಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸುತ್ತವೆ.","sw.st.branch":"ಪೆಟ್ರೋಲ್ ಸರಪಳಿ ಆಕಾರದ ಅಣುಗಳ ಮಿಶ್ರಣ, ಕೆಲವಕ್ಕೆ ಪಕ್ಕದ ಶಾಖೆಗಳಿವೆ.","sw.st.priority":"ಪೇಂಟ್ ಥಿನ್ನರ್‌ನಲ್ಲಿ ಎರಡು ಲಕ್ಷಣಗಳಿರುವ ಒಂದು ದ್ರಾವಕ ಅಣು ಇದೆ.","sw.fixUp":"ಈ ಗುಂಪಿಗೆ ಕನಿಷ್ಠ {n} ಕಾರ್ಬನ್‌ಗಳು ಬೇಕು, ಆದ್ದರಿಂದ ಫಲಕ {N} ಬಳಸುತ್ತದೆ","sw.fixOnly1":"ಸರಪಳಿಯಲ್ಲಿ {N} ಕಾರ್ಬನ್ ಮಾತ್ರ ಇದೆ, ಆದ್ದರಿಂದ ಫಲಕ ಗುಂಪನ್ನು ಕಾರ್ಬನ್ {k} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.fixOnlyN":"ಸರಪಳಿಯಲ್ಲಿ {N} ಕಾರ್ಬನ್‌ಗಳು ಮಾತ್ರ ಇವೆ, ಆದ್ದರಿಂದ ಫಲಕ ಗುಂಪನ್ನು ಕಾರ್ಬನ್ {k} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.fixCho":"ಸರಪಳಿಯ ತುದಿಯಲ್ಲಿ >C=O ನಿಜವಾಗಿ –CHO ಗುಂಪು ಆಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಫಲಕ ಗುಂಪನ್ನು ಕಾರ್ಬನ್ {k} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.fixDbl":"ದ್ವಿಬಂಧಕ್ಕೆ ಸೇರಲು ಮುಂದಿನ ಕಾರ್ಬನ್ ಬೇಕು, ಆದ್ದರಿಂದ ಫಲಕ ಗುಂಪನ್ನು ಕಾರ್ಬನ್ {k} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.fixNot":"ಕಾರ್ಬನ್ {kIn} ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಫಲಕ ಗುಂಪನ್ನು ಕಾರ್ಬನ್ {k} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.fixNob":"ಶಾಖೆಗೆ ಸರಪಳಿ ತುಂಬಾ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಫಲಕ ಅದನ್ನು ತೆಗೆಯುತ್ತದೆ","sw.fixLong":"ಕಾರ್ಬನ್ {bIn} ಮೇಲಿನ ಶಾಖೆ ಸರಪಳಿಯನ್ನು ಉದ್ದ ಮಾಡುತ್ತದೆ ಅಷ್ಟೇ, ಆದ್ದರಿಂದ ಫಲಕ ಅದನ್ನು ಕಾರ್ಬನ್ {b} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.fixCO":"C=O ಕಾರ್ಬನ್ ಮೇಲೆ ಶಾಖೆಗೆ ಜಾಗವಿಲ್ಲ, ಆದ್ದರಿಂದ ಫಲಕ ಅದನ್ನು ಕಾರ್ಬನ್ {b} ಮೇಲೆ ಇಡುತ್ತದೆ","sw.note":"ಗಮನಿಸಿ: {list}.","sw.parts0":"ಹೆಸರಿಗೆ ಭಾಗಗಳಿವೆ: <b>ಮೂಲ</b> ಮುಖ್ಯ ಸರಪಳಿಯ ಕಾರ್ಬನ್‌ಗಳನ್ನು ಎಣಿಸುತ್ತದೆ ({N} → \"{root}\"), <b>ಅಂತ್ಯ</b> ಮುಖ್ಯ ಗುಂಪನ್ನು ಹೇಳುತ್ತದೆ (ಯಾವುದೂ ಇಲ್ಲ → \"-ಏನ್\").","sw.parts6":"ಹೆಸರಿಗೆ ಭಾಗಗಳಿವೆ: <b>ಮೂಲ</b> ಮುಖ್ಯ ಸರಪಳಿಯ ಕಾರ್ಬನ್‌ಗಳನ್ನು ಎಣಿಸುತ್ತದೆ ({N} → \"{root}\"), <b>ಅಂತ್ಯ</b> ಮುಖ್ಯ ಗುಂಪನ್ನು ಹೇಳುತ್ತದೆ (ಯಾವುದೂ ಇಲ್ಲ → \"-ಏನ್\"; Cl ಮುಂದೆ \"ಕ್ಲೋರೋ\" ಎಂಬ ಪದವನ್ನು ಮಾತ್ರ ಸೇರಿಸುತ್ತದೆ).","sw.partsG":"ಹೆಸರಿಗೆ ಭಾಗಗಳಿವೆ: <b>ಮೂಲ</b> ಮುಖ್ಯ ಸರಪಳಿಯ ಕಾರ್ಬನ್‌ಗಳನ್ನು ಎಣಿಸುತ್ತದೆ ({N} → \"{root}\"), <b>ಅಂತ್ಯ</b> ಮುಖ್ಯ ಗುಂಪನ್ನು ಹೇಳುತ್ತದೆ ({G} → ಉದಾ. \"{sx}\").","sw.rev":"{G} ಕಾರ್ಬನ್ ಯಾವಾಗಲೂ ಕಾರ್ಬನ್ 1, ಸರಪಳಿಯ ತುದಿಯಲ್ಲಿ, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಸಂಖ್ಯೆ ಬೇಡ.","sw.revB":"ಅದರಿಂದ ಎಣಿಸಿದರೆ, ಶಾಖೆ ಕಾರ್ಬನ್ {B} ಮೇಲಿದೆ.","sw.none":"ಗುಂಪೂ ಇಲ್ಲ, ಶಾಖೆಯೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸಂಖ್ಯೆಗಳು ಬೇಕಿಲ್ಲ.","sw.numB":"ಶಾಖೆಗೆ <b>ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ</b> ಕೊಡುವ ತುದಿಯಿಂದ ಕಾರ್ಬನ್‌ಗಳಿಗೆ ಸಂಖ್ಯೆ ಕೊಡಿ: {side} ಕಡೆಯಿಂದ, ಶಾಖೆ ಕಾರ್ಬನ್ {B} ಮೇಲಿದೆ.","sw.numG":"ಗುಂಪಿಗೆ <b>ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ</b> ಕೊಡುವ ತುದಿಯಿಂದ ಕಾರ್ಬನ್‌ಗಳಿಗೆ ಸಂಖ್ಯೆ ಕೊಡಿ: {side} ಕಡೆಯಿಂದ, ಗುಂಪು ಕಾರ್ಬನ್ {P} ಮೇಲಿದೆ.","sw.numGB":"ಗುಂಪಿಗೆ <b>ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ</b> ಕೊಡುವ ತುದಿಯಿಂದ ಕಾರ್ಬನ್‌ಗಳಿಗೆ ಸಂಖ್ಯೆ ಕೊಡಿ: {side} ಕಡೆಯಿಂದ, ಗುಂಪು ಕಾರ್ಬನ್ {P} ಮೇಲೆ ಮತ್ತು ಶಾಖೆ ಕಾರ್ಬನ್ {B} ಮೇಲಿದೆ.","sw.name":"ಆದ್ದರಿಂದ ಹೆಸರು <b>{nm}</b> (ಸೂತ್ರ {mf}).","sw.wrong":"ಇನ್ನೊಂದು ತುದಿಯಿಂದ ಎಣಿಸಿದರೆ \"{wrong}\" ಸಿಗುತ್ತದೆ, ಅದು ತಪ್ಪು.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: ಗುಂಪಾಗಿ –OH ಆರಿಸಿ, ಅಂತ್ಯ \"-ಆಲ್\" ಆಗಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಗುಂಪನ್ನು ಸರಪಳಿಯ ಉದ್ದಕ್ಕೂ ಸರಿಸಿ, ಹೆಸರಿನ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.intro100":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ನ ಒಂದು ಸರಪಳಿ.","sw.intro10b":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ನ ಒಂದು ಸರಪಳಿ, ಮತ್ತು ಒಂದು ಸಣ್ಣ CH₃ ಪಕ್ಕದ ಶಾಖೆ (ಮೀಥೈಲ್).","sw.intro1g0":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ನ ಒಂದು ಸರಪಳಿ, ಅದರ ಮೇಲೆ {G} ಗುಂಪು.","sw.intro1gb":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ನ ಒಂದು ಸರಪಳಿ, ಅದರ ಮೇಲೆ {G} ಗುಂಪು, ಮತ್ತು ಒಂದು ಸಣ್ಣ CH₃ ಪಕ್ಕದ ಶಾಖೆ (ಮೀಥೈಲ್).","sw.introN00":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ಗಳ ಒಂದು ಸರಪಳಿ.","sw.introN0b":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ಗಳ ಒಂದು ಸರಪಳಿ, ಮತ್ತು ಒಂದು ಸಣ್ಣ CH₃ ಪಕ್ಕದ ಶಾಖೆ (ಮೀಥೈಲ್).","sw.introNg0":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ಗಳ ಒಂದು ಸರಪಳಿ, ಅದರ ಮೇಲೆ {G} ಗುಂಪು.","sw.introNgb":"ಪ್ರತಿ ಅಣುವಿಗೂ ಒಂದು ನಿಖರ ಹೆಸರು ಸಿಗುತ್ತದೆ. ಇಲ್ಲಿ: {N} ಕಾರ್ಬನ್‌ಗಳ ಒಂದು ಸರಪಳಿ, ಅದರ ಮೇಲೆ {G} ಗುಂಪು, ಮತ್ತು ಒಂದು ಸಣ್ಣ CH₃ ಪಕ್ಕದ ಶಾಖೆ (ಮೀಥೈಲ್).",
  "short":"ಪೂರ್ವಪ್ರತ್ಯಯ + ಮೂಲ + ಪ್ರತ್ಯಯ","name":"ಸಾವಯವ ಸಂಯುಕ್ತಗಳ ಐಯುಪಿಎಸಿ ನಾಮಕರಣ",
  "fsub":"ಮುಖ್ಯ ಗುಂಪು ಇರುವ ಅತಿ ಉದ್ದದ ಸರಪಳಿಯನ್ನು ಆರಿಸಿ, ಆ ಗುಂಪಿಗೆ (ನಂತರ ಕವಲುಗಳಿಗೆ) ಅತಿ ಚಿಕ್ಕ ಸ್ಥಾನ ಸಂಖ್ಯೆ ಸಿಗುವ ತುದಿಯಿಂದ ಸಂಖ್ಯೆ ನೀಡಿ, ನಂತರ ಪೂರ್ವಪ್ರತ್ಯಯ + ಮೂಲ + ಪ್ರತ್ಯಯ ಬರೆಯಿರಿ",
  "idea":"ಐಯುಪಿಎಸಿ ಹೆಸರಿಗೆ ಮೂರು ಭಾಗಗಳು. ಮೂಲ ಪದ ಮುಖ್ಯ ಗುಂಪು ಇರುವ ಅತಿ ಉದ್ದದ ಸರಪಳಿಯ ಕಾರ್ಬನ್ ಸಂಖ್ಯೆ ಹೇಳುತ್ತದೆ: ಮೀಥ್ 1, ಈಥ್ 2, ಪ್ರೊಪ್ 3, ಬ್ಯೂಟ್ 4, ಪೆಂಟ್ 5, ಹೆಕ್ಸ್ 6, ಹೆಪ್ಟ್ 7, ಆಕ್ಟ್ 8, ನೋನ್ 9, ಡೆಕ್ 10. ಪ್ರತ್ಯಯ ಮುಖ್ಯ ಗುಂಪನ್ನು ಹೇಳುತ್ತದೆ, ಆದ್ಯತೆಯಂತೆ: –CO⁠OH (ಉದಾ. ಈಥೇನೋಯಿಕ್ ಆಮ್ಲ) > –C⁠HO (ಈಥೇನೈಲ್) > >C=O (ಪ್ರೊಪೇನೋನ್) > –OH (ಈಥೇನಾಲ್) > C=C (ಈಥೀನ್); ಏಕ ಬಂಧಗಳು ಮಾತ್ರ ಇದ್ದರೆ ಈಥೇನ್ ನಂತಹ ಹೆಸರು. ಮುಖ್ಯ ಗುಂಪಿಗೆ ಅತಿ ಚಿಕ್ಕ ಸ್ಥಾನ ಸಂಖ್ಯೆ ಸಿಗುವ ತುದಿಯಿಂದ ಸರಪಳಿಗೆ ಸಂಖ್ಯೆ ನೀಡಿ; ಸಮವಾದರೆ ಕವಲುಗಳಿಗೆ ಚಿಕ್ಕ ಸಂಖ್ಯೆ ಕೊಡಿ. ಹ್ಯಾಲೊಜನ್‌ಗಳು (ಕ್ಲೋರೋ) ಮತ್ತು ಆಲ್ಕೈಲ್ ಕವಲುಗಳು (ಮೀಥೈಲ್) ಪೂರ್ವಪ್ರತ್ಯಯಗಳು ಮಾತ್ರ, ಸ್ಥಾನ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಅಕ್ಷರ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಲಾಗುತ್ತದೆ. –C⁠HO ಮತ್ತು –CO⁠OH ಯಾವಾಗಲೂ C1 ಮೇಲೆ ಇರುವುದರಿಂದ ಅವಕ್ಕೆ ಸಂಖ್ಯೆ ಬರೆಯುವುದಿಲ್ಲ.",
  "p.n":"ಸರಪಳಿಯಲ್ಲಿ ಕಾರ್ಬನ್‌ಗಳು","p.g":"ಮುಖ್ಯ ಗುಂಪು","p.k":"ಗುಂಪು ಇರುವ ಕಾರ್ಬನ್ (ಎಡದಿಂದ)","p.b":"ಮೀಥೈಲ್ ಕವಲು ಇರುವ ಕಾರ್ಬನ್ (0 = ಇಲ್ಲ)",
  "ex.fuel":"🔥 ಲೈಟರ್ ಅನಿಲ (ಐಸೋಬ್ಯೂಟೇನ್)","ex.alcohol":"🏥 ಆಸ್ಪತ್ರೆಯ ಆಲ್ಕೋಹಾಲ್","ex.branch":"⛽ ಪೆಟ್ರೋಲ್ (ಕವಲು ಆಲ್ಕೇನ್)","ex.priority":"🎨 ಬಣ್ಣದ ದ್ರಾವಕ (ಗುಂಪಿನ ಆದ್ಯತೆ)",
  "v.name":"ಐಯುಪಿಎಸಿ ಹೆಸರು","v.mf":"ಅಣುಸೂತ್ರ","v.par":"ಮಾತೃ ಸರಪಳಿ","v.grp":"ಮುಖ್ಯ ಗುಂಪು","v.dir":"ಸಂಖ್ಯೆ ನೀಡಿಕೆ",
  "u.nm":"{n}","u.gmol":"{m} ಗ್ರಾಂ/ಮೋಲ್","w.none":"ಇಲ್ಲ (ಪೂರ್ವಪ್ರತ್ಯಯ ಮಾತ್ರ)","w.L":"ಎಡ ತುದಿ","w.R":"ಬಲ ತುದಿ","w.chloro":"ಕ್ಲೋರೋ","w.methyl":"ಮೀಥೈಲ್",
  "s1":"ಮೀಥೇನ","s2":"ಈಥೇನ","s3":"ಪ್ರೊಪೇನ","s4":"ಬ್ಯೂಟೇನ","s5":"ಪೆಂಟೇನ","s6":"ಹೆಕ್ಸೇನ","s7":"ಹೆಪ್ಟೇನ","s8":"ಆಕ್ಟೇನ","s9":"ನೋನೇನ","s10":"ಡೆಕೇನ",
  "b1":"ಮೀಥ","b2":"ಈಥ","b3":"ಪ್ರೊಪ","b4":"ಬ್ಯೂಟ","b5":"ಪೆಂಟ","b6":"ಹೆಕ್ಸ","b7":"ಹೆಪ್ಟ","b8":"ಆಕ್ಟ","b9":"ನೋನ","b10":"ಡೆಕ",
  "n.ane":"{p}{s}್","n.ene0":"{p}{b}ೀನ್","n.eneN":"{p}{b}್-{n}-ಈನ್","n.ol0":"{p}{s}ಾಲ್","n.olN":"{p}{s}್-{n}-ಆಲ್","n.al":"{p}{s}ೈಲ್","n.one0":"{p}{s}ೋನ್","n.oneN":"{p}{s}್-{n}-ಓನ್","n.oic":"{p}{s}ೋಯಿಕ್ ಆಮ್ಲ",
  "sx.5":"ಈಥೇನೋಯಿಕ್ ಆಮ್ಲ","sx.3":"ಈಥೇನೈಲ್","sx.4":"ಪ್ರೊಪೇನೋನ್","sx.2":"ಈಥೇನಾಲ್","sx.1":"ಈಥೀನ್","sx.6":"ಕ್ಲೋರೋ-, ಮೀಥೈಲ್- (ಈಥೇನ್)",
  "t1":"{name}: ಅತಿ ಉದ್ದದ ಸರಪಳಿಯಲ್ಲಿ {N} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು, ಆದ್ದರಿಂದ ಮಾತೃ ಸಂಯುಕ್ತ {par}. ಅಣುಸೂತ್ರ {mf}, M = {M} ಗ್ರಾಂ/ಮೋಲ್.",
  "t2.0":"ಕವಲಿಲ್ಲದ ಆಲ್ಕೇನ್‌ಗೆ ಸಂಖ್ಯೆಗಳು ಬೇಕಿಲ್ಲ: ಸರಪಳಿಯ ಉದ್ದದ ಮೂಲ ಪದವೇ ಹೆಸರು, ಉದಾ. ಬ್ಯೂಟೇನ್.",
  "t2.0b":"ಮೀಥೈಲ್ ಕವಲು ಪೂರ್ವಪ್ರತ್ಯಯ ಮಾತ್ರ. ಅದಕ್ಕೆ ಹತ್ತಿರದ ತುದಿಯಿಂದ ಸಂಖ್ಯೆ ನೀಡಿ: {side}ಯಿಂದ ಅದು C{B} ಮೇಲೆ ಇದೆ.",
  "t2.g":"{grp} ಮುಖ್ಯ ಗುಂಪು, ಆದ್ದರಿಂದ ಪ್ರತ್ಯಯವನ್ನು ಅದೇ ಕೊಡುತ್ತದೆ. ಅದಕ್ಕೆ ಅತಿ ಚಿಕ್ಕ ಸ್ಥಾನ ಸಂಖ್ಯೆ ಸಿಗಲು {side}ಯಿಂದ ಸಂಖ್ಯೆ ನೀಡಿ: C{L}.",
  "t2.end":"{grp} ಕಾರ್ಬನ್ ಯಾವಾಗಲೂ ಸರಪಳಿಯ ತುದಿಯ C1, ಆದ್ದರಿಂದ ಅದರ ಸ್ಥಾನ ಸಂಖ್ಯೆ ಬರೆಯುವುದಿಲ್ಲ; ಕವಲುಗಳನ್ನು ಅದರಿಂದಲೇ ಎಣಿಸಲಾಗುತ್ತದೆ.",
  "t2.cl":"Cl ಅನ್ನು ಕ್ಲೋರೋ ಎಂಬ ಪೂರ್ವಪ್ರತ್ಯಯವಾಗಿ ಮಾತ್ರ ಬರೆಯಲಾಗುತ್ತದೆ. ಪೂರ್ವಪ್ರತ್ಯಯಗಳಿಗೆ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆಗಳು ಸಿಗುವಂತೆ ಸಂಖ್ಯೆ ನೀಡಿ (ಮೊದಲ ವ್ಯತ್ಯಾಸ ನೋಡಿ; ಸಮವಾದರೆ ಅಕ್ಷರ ಕ್ರಮದಲ್ಲಿ ಕ್ಲೋರೋ ಮೊದಲು): ಇಲ್ಲಿ {side}ಯಿಂದ.",
  "t3w":"ಕೇಳಿ: \"{w}\" ಸರಿಯೇ? (ಇಲ್ಲ: ಅದು ಸರಪಳಿಯನ್ನು ತಪ್ಪು ತುದಿಯಿಂದ ಎಣಿಸುತ್ತದೆ. ಸರಿಯಾದ ಹೆಸರು {name}.)",
  "t3p":"ಕೇಳಿ: ಒಂದು ಅಣುವಿನಲ್ಲಿ –OH ಮತ್ತು –CO⁠OH ಎರಡೂ ಇವೆ. ಪ್ರತ್ಯಯವನ್ನು ಯಾವುದು ಕೊಡುತ್ತದೆ? (–CO⁠OH: ಅದನ್ನು ಆಮ್ಲವೆಂದು ಹೆಸರಿಸಲಾಗುತ್ತದೆ, –OH ಹೈಡ್ರಾಕ್ಸಿ ಪೂರ್ವಪ್ರತ್ಯಯವಾಗುತ್ತದೆ.)",
  "t4.fuel":"ಲೈಟರ್ ಅನಿಲ ಮತ್ತು ಎಲ್‌ಪಿಜಿಯಲ್ಲಿ ಬ್ಯೂಟೇನ್ ಮತ್ತು 2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್ (ಐಸೋಬ್ಯೂಟೇನ್) ಇವೆ: ಅಣುಸೂತ್ರ ಒಂದೇ C₄H₁₀, ಆದರೆ ಸರಪಳಿಗಳು ಬೇರೆ, ಆದ್ದರಿಂದ ಹೆಸರುಗಳು ಬೇರೆ.",
  "t4.alcohol":"ಆಸ್ಪತ್ರೆಯ ಆಲ್ಕೋಹಾಲ್ ಪ್ರೊಪೇನ್-2-ಆಲ್ (ಐಸೋಪ್ರೊಪೈಲ್ ಆಲ್ಕೋಹಾಲ್). 2 ಎಂದರೆ –OH ಮಧ್ಯದ ಕಾರ್ಬನ್ ಮೇಲೆ ಇದೆ; ಪ್ರೊಪೇನ್-1-ಆಲ್ ಬೇರೆ ಸಂಯುಕ್ತ.",
  "t4.branch":"ಪೆಟ್ರೋಲ್‌ನಲ್ಲಿ 2-ಮೀಥೈಲ್‌ಬ್ಯೂಟೇನ್ ನಂತಹ ಕವಲು ಆಲ್ಕೇನ್‌ಗಳಿವೆ. ಕವಲು ಸರಪಳಿಗಳು ನೇರ ಸರಪಳಿಗಳಿಗಿಂತ ಎಂಜಿನ್‌ನಲ್ಲಿ ಸರಾಗವಾಗಿ ಉರಿಯುತ್ತವೆ (ಹೆಚ್ಚು ಆಕ್ಟೇನ್ ಸಂಖ್ಯೆ).",
  "t4.priority":"4-ಮೀಥೈಲ್‌ಪೆಂಟೇನ್-2-ಓನ್ ಬಣ್ಣ ಮತ್ತು ವಾರ್ನಿಷ್‌ಗಳ ದ್ರಾವಕ. ಕೀಟೋನ್ ಮುಖ್ಯ ಗುಂಪು, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಓನ್ ಪ್ರತ್ಯಯ ಮತ್ತು ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ; ಮೀಥೈಲ್ ಪೂರ್ವಪ್ರತ್ಯಯ ಮಾತ್ರ.",
  "c.need":"ಕನಿಷ್ಠ {n} C ಬೇಕು","c.nob":"ಕವಲಿಗೆ ಜಾಗವಿಲ್ಲ","c.pri":"ಪ್ರತ್ಯಯವನ್ನು ಯಾವ ಗುಂಪು ಕೊಡುತ್ತದೆ?","c.high":"ಮೇಲಿನ ಸಾಲು = ಅತಿ ಹೆಚ್ಚು ಆದ್ಯತೆ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {cf}. ಅದರ ಐಯುಪಿಎಸಿ ಹೆಸರು ಮತ್ತು ಮೋಲಾರ್ ರಾಶಿ ತಿಳಿಸಿ.",
  "s.chain":"ಅತಿ ಉದ್ದದ ಸರಪಳಿ: {N} C → {par}","s.num":"{side}ಯಿಂದ ಸಂಖ್ಯೆ: ಸ್ಥಾನ ಸಂಖ್ಯೆಗಳು {loc}","s.m":"M({mf}) = {M} ಗ್ರಾಂ/ಮೋಲ್","s.mf":"ಅಣುಸೂತ್ರ {mf}",
  "q2":"ಈ ಆಲ್ಕೋಹಾಲ್‌ನ ಐಯುಪಿಎಸಿ ಹೆಸರು ತಿಳಿಸಿ: {cf}",
  "q3":"ಈ ಕವಲು ಆಲ್ಕೇನ್‌ನ ಐಯುಪಿಎಸಿ ಹೆಸರು ತಿಳಿಸಿ: {cf}",
  "q4":"{name} ನ ಮೋಲಾರ್ ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ (C = 12, H = 1, O = 16)."
 }
},
kw:{
  en:{law:["iupac","organic nomenclature","locant","parent chain","longest chain","functional group priority"],
    ex:{fuel:["lighter","isobutane","lpg","methylpropane"],alcohol:["rubbing alcohol","isopropyl","propan-2-ol"],branch:["petrol","gasoline","methylbutane","octane number"],priority:["priority","paint","solvent","pentan-2-one"]},
    param:{n:["chain"],k:["locant"],b:["branch"]},iu:["iupac","locant"],
    cw:["carbon","c atoms"],me:["methyl"],cl:["chloro"],g0:["alkane"],g1:["alkene","double bond"],g2:["alcohol"],g3:["aldehyde"],g4:["ketone"],g5:["carboxylic","oic acid"]},
  es:{law:["iupac","localizador","cadena principal","cadena más larga"],
    ex:{fuel:["encendedor","isobutano","glp","metilpropano"],alcohol:["alcohol de friegas","isopropílico","propan-2-ol"],branch:["gasolina","metilbutano","octanaje"],priority:["prioridad","pintura","disolvente","pentan-2-ona"]},
    param:{n:["cadena"],b:["rama"]},iu:["iupac","localizador"],
    cw:["carbono"],me:["metil"],cl:["cloro"],g0:["alcano"],g1:["alqueno","doble enlace"],g2:["alcohol"],g3:["aldehído"],g4:["cetona"],g5:["carboxílico","ácido"]},
  hi:{law:["आईयूपीएसी","स्थान-अंक","जनक शृंखला"],
    ex:{fuel:["लाइटर","आइसोब्यूटेन","एलपीजी","मेथिलप्रोपेन"],alcohol:["अस्पताल","आइसोप्रोपिल","प्रोपेन-2-ऑल"],branch:["पेट्रोल","मेथिलब्यूटेन","ऑक्टेन संख्या"],priority:["वरीयता","पेंट","विलायक"]},
    param:{n:["शृंखला"],b:["शाखा"]},iu:["आईयूपीएसी","स्थान-अंक"],
    cw:["कार्बन"],me:["मेथिल"],cl:["क्लोरो"],g0:["ऐल्केन"],g1:["एथीन","प्रोपीन","-ईन","ऐल्कीन"],g2:["ेनॉल","-ऑल","ऐल्कोहॉल"],g3:["ेनैल","ऐल्डिहाइड"],g4:["ेनोन","-ओन","कीटोन"],g5:["ॉइक","कार्बोक्सिलिक"],
    r1:["मेथ"],r2:["एथ"],r3:["प्रोप"],r4:["ब्यूट"],r5:["पेन्ट","पेंट"],r6:["हेक्स"],r7:["हेप्ट"],r8:["ऑक्ट"],r9:["नोन"],r10:["डेक"]},
  te:{law:["ఐయూపీఏసీ","స్థాన సంఖ్య","మాతృ గొలుసు"],
    ex:{fuel:["లైటర్","ఐసోబ్యూటేన్","ఎల్‌పీజీ","మిథైల్‌ప్రొపేన్"],alcohol:["ఆసుపత్రి","ఐసోప్రొపైల్","ప్రొపేన్-2-ఆల్"],branch:["పెట్రోల్","మిథైల్‌బ్యూటేన్","ఆక్టేన్ సంఖ్య"],priority:["ప్రాధాన్యత","పెయింట్","ద్రావణి"]},
    param:{n:["గొలుసు"],b:["శాఖ"]},iu:["ఐయూపీఏసీ","స్థాన సంఖ్య"],
    cw:["కార్బన్"],me:["మిథైల్"],cl:["క్లోరో"],g0:["ఆల్కేన్"],g1:["ఈథీన్","ప్రొపీన్","-ఈన్","ఆల్కీన్"],g2:["ేనాల్","-ఆల్","ఆల్కహాల్"],g3:["ేనైల్","ఆల్డిహైడ్"],g4:["ేనోన్","-ఓన్","కీటోన్"],g5:["ోయిక్","కార్బాక్సిలిక్"],
    r1:["మీథ","మిథ"],r2:["ఈథ","ఇథ"],r3:["ప్రొప","ప్రోప"],r4:["బ్యూట"],r5:["పెంట"],r6:["హెక్స"],r7:["హెప్ట"],r8:["ఆక్ట"],r9:["నోన"],r10:["డెక"]},
  ta:{law:["ஐயூபிஏசி","பெயரிடல்","இட எண்","தாய்ச் சங்கிலி"],
    ex:{fuel:["லைட்டர்","ஐசோபியூட்டேன்","எல்பிஜி","மெத்தில்புரொப்பேன்"],alcohol:["மருத்துவமனை","ஐசோபுரோப்பைல்","புரொப்பேன்-2-ஆல்"],branch:["பெட்ரோல்","மெத்தில்பியூட்டேன்","ஆக்டேன் எண்"],priority:["முன்னுரிமை","பெயிண்ட்","கரைப்பான்"]},
    param:{n:["சங்கிலி"],b:["கிளை"]},iu:["ஐயூபிஏசி","பெயரிடல்","இட எண்"],
    cw:["கார்பன்"],me:["மெத்தில்"],cl:["குளோரோ"],g0:["ஆல்கேன்"],g1:["ஈத்தீன்","புரொப்பீன்","ீன்","ஆல்கீன்"],g2:["ேனால்","-ஆல்","ஆல்கஹால்"],g3:["ேனைல்","ஆல்டிஹைடு"],g4:["ேனோன்","-ஓன்","கீட்டோன்"],g5:["ாயிக்","கார்பாக்சிலிக்"],
    r1:["மீத்த","மெத்த"],r2:["ஈத்த","எத்த"],r3:["புரொப்ப","புரோப்ப"],r4:["பியூட்ட","பியூட"],r5:["பென்ட"],r6:["ஹெக்ச","ஹெக்ஸ"],r7:["ஹெப்ட"],r8:["ஆக்ட"],r9:["நோன"],r10:["டெக்க"]},
  kn:{law:["ಐಯುಪಿಎಸಿ","ಸ್ಥಾನ ಸಂಖ್ಯೆ","ಮಾತೃ ಸರಪಳಿ"],
    ex:{fuel:["ಲೈಟರ್","ಐಸೋಬ್ಯೂಟೇನ್","ಎಲ್‌ಪಿಜಿ","ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್"],alcohol:["ಆಸ್ಪತ್ರೆ","ಐಸೋಪ್ರೊಪೈಲ್","ಪ್ರೊಪೇನ್-2-ಆಲ್"],branch:["ಪೆಟ್ರೋಲ್","ಮೀಥೈಲ್‌ಬ್ಯೂಟೇನ್","ಆಕ್ಟೇನ್ ಸಂಖ್ಯೆ"],priority:["ಆದ್ಯತೆ","ಬಣ್ಣದ","ದ್ರಾವಕ"]},
    param:{n:["ಸರಪಳಿ"],b:["ಕವಲು"]},iu:["ಐಯುಪಿಎಸಿ","ಸ್ಥಾನ ಸಂಖ್ಯೆ"],
    cw:["ಕಾರ್ಬನ್"],me:["ಮೀಥೈಲ್"],cl:["ಕ್ಲೋರೋ"],g0:["ಆಲ್ಕೇನ್"],g1:["ಈಥೀನ್","ಪ್ರೊಪೀನ್","-ಈನ್","ಆಲ್ಕೀನ್"],g2:["ೇನಾಲ್","-ಆಲ್","ಆಲ್ಕೋಹಾಲ್"],g3:["ೇನೈಲ್","ಆಲ್ಡಿಹೈಡ್"],g4:["ೇನೋನ್","-ಓನ್","ಕೀಟೋನ್"],g5:["ೋಯಿಕ್","ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್"],
    r1:["ಮೀಥ","ಮೆಥ"],r2:["ಈಥ","ಎಥ"],r3:["ಪ್ರೊಪ","ಪ್ರೋಪ"],r4:["ಬ್ಯೂಟ"],r5:["ಪೆಂಟ"],r6:["ಹೆಕ್ಸ"],r7:["ಹೆಪ್ಟ"],r8:["ಆಕ್ಟ"],r9:["ನೋನ"],r10:["ಡೆಕ"]}
}
});
})(window.TB);
