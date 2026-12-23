// Surds & Irrational Numbers — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='surds', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const U={tile:'cm',paper:'cm',gate:'m',numline:''};
const S=(c,r)=>r===1?fmt(c):c===1?'√'+r:fmt(c)+'√'+r;   // c√r, written the short way
const split=n=>{ let k=1; for(let i=Math.floor(Math.sqrt(n));i>1;i--) if(n%(i*i)===0){ k=i; break; } return {k,r:n/(k*k)}; };
const factors=n=>{ const f=[]; let x=n; for(let d=2;d*d<=x;d++) while(x%d===0){ f.push(d); x/=d; } if(x>1) f.push(x); return f; };
const legs=n=>{ for(let a=1;2*a*a<=n;a++){ const b=Math.round(Math.sqrt(n-a*a)); if(b>0&&a*a+b*b===n) return [a,b,true]; } return [1,Math.sqrt(Math.max(n-1,0)),false]; };
// decimal expansion of m/n by long division: digits, where the repeat starts, and its length (0 = terminates)
const DEC=(m,n)=>{ m=Math.max(0,Math.round(m)); n=Math.max(1,Math.round(n)); const ip=Math.floor(m/n); let rem=m%n; const seen={}, dg=[]; let i=0;
  while(rem&&!(rem in seen)&&i<60){ seen[rem]=i; rem*=10; dg.push(Math.floor(rem/n)); rem%=n; i++; }
  const st=rem?seen[rem]:-1; return {ip,dg,st,len:st>=0?dg.length-st:0,term:!rem}; };
const DTXT=d=>d.ip+(d.dg.length?'.'+(d.st<0?d.dg.join(''):d.dg.slice(0,d.st).join('')+d.dg.slice(d.st).map(x=>x+'\u0305').join('')):'');
TB.topic({
id:ID, subj:'math', ord:72, short:"√(k²r) = k√r",
hint:[],
// "surd / irrational / √ / square root / rationalise …": simplifying roots and placing them on the number line
route:[{re:'√|\\bsurds?\\b|irrational|rationali[sz]',kw:'sw',s:10}],
formula:'√(k² × r) = k√r',
params:{ n:{l:'p.n',u:'',min:2,max:300,step:1}, m:{l:'p.m',u:'',min:1,max:100,step:1} },
examples:[
  {id:'tile',set:{n:2,m:30}},
  {id:'paper',set:{n:2,m:21}},
  {id:'gate',set:{n:20,m:1}},
  {id:'numline',set:{n:5,m:1}},
  {id:'share',set:{n:3,m:1}},
  {id:'family',set:{n:7,m:3}}
],
calc(p){ const n=clamp(Math.round(+p.n||2),1,100000), m=Math.max(+p.m||1,0.0001), {k,r}=split(n), L=legs(n);
  return {n,m,k,r,v:m*Math.sqrt(n),sq:r===1,c:m*k,f:factors(n),a:L[0],b:L[1],intLegs:L[2]}; },
vals(p,r,ex){ if(ex.id==='share'||ex.id==='family'){ const m=Math.max(1,Math.round(+p.m||1)), d=DEC(m,r.n); return [[tx('v.frac'),m+'/'+r.n],[tx('v.dec'),DTXT(d)],[tx('v.kind'),tx(d.term?'c.term':'c.rec',{k:d.len})],['√'+r.n,(r.sq?tx('v.rat'):tx('v.irr'))+' = '+r.n+'^(1/2)']]; }
  const u=U[ex.id]?' '+U[ex.id]:'';
  return [[tx('p.n'),fmt(r.n)],[tx('p.m'),fmt(r.m)],[tx('v.sq'),fmt(r.k*r.k)],[tx('v.simp'),S(r.m,r.n)===S(r.c,r.r)?S(r.c,r.r):S(r.m,r.n)+' = '+S(r.c,r.r)],['≈',fmt(r.v,4)+u],[tx('v.type'),tx(r.sq?'v.rat':'v.irr')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], n=r.n, M=Math.max(1,Math.round(+p.m||1)), W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and surds are filled in with {placeholders}.
  if(ex.id==='share'){ const d=DEC(M,n), long=d.dg.length>14, dt=long?d.ip+'.'+d.dg.slice(0,12).join('')+'…':DTXT(d);
    out.push(W(M===1?'sh1':'shN',{M,n}));
    out.push(W('shIdea'));
    out.push(d.term?W('term',{M,n,d:dt}):d.len>0?W(d.len===1?'rep1':'repN',{M,n,d:dt,l:d.len}):W('long',{M,n,d:dt}));
    out.push(W('every'));
    out.push(W('shTry')); return out; }
  if(ex.id==='family'){ const whole=Number.isInteger(M/n), q=fmt((2*M+1)/(2*n),4);
    out.push(W('fam',{M,n}));
    out.push(W('famIdea'));
    out.push(W('fA',{M})+' '+W(whole?'fBw':'fB',{M,n,w:M/n})+' '+W(r.sq?'fCs':'fCi',{n,k:r.k}));
    out.push(W('between',{M,n,M1:M+1,q}));
    out.push(W('famTry')); return out; }
  const u=U[ex.id]?' '+U[ex.id]:'', E=S(r.m,r.n), sE=S(r.c,r.r), A=fmt(r.m*r.a,3), B=fmt(r.m*r.b,3);
  out.push(W('ex_'+(['tile','paper','gate','numline'].includes(ex.id)?ex.id:'numline'),{A,B,E,s:fmt(r.m)}));
  out.push(W('idea'));
  out.push(r.sq?W('sq',{n,k:r.k}):r.k>1?W(r.m===1?'out1':'outM',{n,k2:r.k*r.k,r:r.r,k:r.k,E,sE}):W('simple',{n,E}));
  out.push(r.sq?W('lenSq',{v:fmt(r.v,3),u}):W('dec',{sE,v:fmt(r.v,3),u}));
  out.push(W(ex.id==='numline'?'tryNum':'trySq'));
  return out; },
talk(p,r,ex){ const T5=tx('t5'), T6=tx('t6',{n:r.n,v:fmt(Math.sqrt(r.n),4)});
  if(ex.id==='share'){ const m=Math.max(1,Math.round(+p.m||1)), d=DEC(m,r.n); return [tx(d.term?'t1.term':'t1.rec',{m,n:r.n,d:DTXT(d),k:d.len}),tx('t2.share'),T5,T6]; }
  if(ex.id==='family'){ const m=Math.max(1,Math.round(+p.m||1)); return [tx('t1.fam',{m,n:r.n,q:fmt((2*m+1)/(2*r.n),4)}),tx('t2.fam'),T5,T6]; }
  const u=U[ex.id]?' '+U[ex.id]:'', o={n:r.n,k:r.k,k2:r.k*r.k,r:r.r,e:S(r.m,r.n),s:S(r.m,r.n)===S(r.c,r.r)?S(r.c,r.r):S(r.m,r.n)+' = '+S(r.c,r.r),v:fmt(r.v,4)+u,m:fmt(r.m),d:fmt(r.m*Math.SQRT2,3),
    A:fmt(r.m*r.a,3),B:fmt(r.m*r.b,3)};
  return [tx(r.sq?'t1s':r.k>1?'t1':'t1p',o),tx(r.sq?'t2r':'t2',o),tx('t3.'+ex.id,o),tx('t4'),T5,T6]; },
drawNew(c,W,H,p,r,t,ex){ const fin=t>=999, ph=fin?1:(t%8)/8, k=clamp(ph/0.6,0,1), m=Math.max(1,Math.round(+p.m||1)), n=r.n; sky(c,W,H); c.save();
  if(ex.id==='share'){ const d=DEC(m,n), show=fin?d.dg.length:Math.ceil(k*Math.min(d.dg.length,24));
    // cake cut into n slices (capped at 24 drawn)
    const cs=Math.min(n,24), cx=160, cy=200, R=110; for(let i=0;i<cs;i++){ c.fillStyle=i<Math.min(m,cs)*(cs/Math.min(n,24))?'#f8bbd0':'#fff3e0'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,i/cs*6.283,(i+1)/cs*6.283); c.closePath(); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=1.5; c.stroke(); }
    label(c,m+' ÷ '+n,cx,cy+R+30,THEME.ink,18);
    // digits of the long division
    const x0=330, y0=150; c.font='800 34px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText(d.ip+'.',x0,y0);
    const w=Math.min(26,560/Math.max(1,Math.min(d.dg.length,22))); for(let i=0;i<Math.min(show,22);i++){ const rep=d.st>=0&&i>=d.st; c.fillStyle=rep?THEME.gold:THEME.vel; c.fillText(String(d.dg[i]),x0+44+i*w,y0); if(rep){ c.fillRect(x0+44+i*w,y0-26,w-4,3); } }
    if(d.dg.length>22) { c.fillStyle=THEME.muted; c.fillText('…',x0+44+22*w,y0); }
    label(c,tx(d.term?'c.term':'c.rec',{k:d.len}),560,240,d.term?THEME.good:THEME.gold,17);
    readout(c,[m+'/'+n+' = '+DTXT(d),tx('c.why')],W-470,360);
  } else { // number family: nested boxes N ⊂ W ⊂ Z ⊂ Q ⊂ R
    const sets=[['ℝ',tx('c.R')],['ℚ',tx('c.Q')],['ℤ',tx('c.Z')],['𝕎',tx('c.W')],['ℕ',tx('c.N')]], cols=['#90caf9','#a5d6a7','#ffe082','#ffcc80','#ef9a9a'];
    sets.forEach(([s,nm],i)=>{ const x=40+i*58, y=30+i*48, w=880-i*116, h=480-i*96; c.fillStyle=cols[i]; c.globalAlpha=0.22; rr(c,x,y,w,h,14); c.fill(); c.globalAlpha=1; c.strokeStyle=cols[i]; c.lineWidth=2; rr(c,x,y,w,h,14); c.stroke(); label(c,s+' '+nm,x+70,y+18,THEME.ink,13,'left'); });
    const nums=[[String(m),4],['0',3],['−'+m,2],[m+'/'+n,Number.isInteger(m/n)?4:1],[S(1,r.n),r.sq?4:0],['π',0],[fmt((m/n+(m+1)/n)/2,4),1]];
    const pos=[[470,330],[300,300],[230,250],[700,190],[820,110],[120,120],[640,140]];
    nums.forEach(([v,lev],i)=>{ if(i/nums.length>k&&!fin) return; const P=pos[i]; label(c,v,P[0],P[1]+(lev===4?40:0),[THEME.force,THEME.vel,THEME.good,THEME.gold,THEME.ink][lev]||THEME.ink,16); });
    readout(c,[m+'/'+n+' < '+fmt((2*m+1)/(2*n),4)+' < '+(m+1)+'/'+n,tx('c.dense')],W-380,470);
  }
  c.restore(); },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='share'||ex.id==='family') return this.drawNew(c,W,H,p,r,t,ex);
  const fin=t>=999, ph=fin?1:(t%7)/7, k=clamp(ph*1.8,0,1), u=U[ex.id], uu=u?' '+u:'', E=S(r.m,r.n), v=r.v;
  sky(c,W,H);
  const A=r.m*r.a, B=r.m*r.b;   // the right triangle with legs A, B has hypotenuse m√n
  // ---- number line (bottom) ----
  const X0=60, LY=448; let N=Math.max(2,Math.ceil(v)+1), sx=840/N;
  if(ex.id==='numline') sx=Math.min(sx,350/Math.max(B,1e-6));
  const span=840/sx, steps=[0.5,1,2,5,10,20,50,100,200,500,1000], st=steps.find(s=>span/s<=12)||2000;
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0-20,LY); c.lineTo(X0+850,LY); c.stroke();
  c.font='700 14px '+CF; c.textAlign='center'; c.fillStyle=THEME.muted;
  for(let i=0;i*st<=span+1e-9;i++){ const xx=X0+i*st*sx; c.beginPath(); c.moveTo(xx,LY-7); c.lineTo(xx,LY+7); c.stroke(); c.fillText(fmt(i*st),xx,LY+24); }
  const vx=X0+v*sx;
  // ---- the picture ----
  if(ex.id==='numline'){ const ax=X0+A*sx, ty=LY-B*sx, th0=Math.atan2(B,A), th=th0*(1-k);
    c.fillStyle='rgba(57,208,255,0.16)'; c.beginPath(); c.moveTo(X0,LY); c.lineTo(ax,LY); c.lineTo(ax,ty); c.closePath(); c.fill();
    c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.moveTo(ax,LY); c.lineTo(ax,ty); c.stroke(); c.strokeRect(ax-14,LY-14,14,14);
    c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(X0,LY); c.lineTo(ax,ty); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.arc(X0,LY,v*sx,-th0,-th,false); c.stroke(); c.setLineDash([]);
    const px=X0+v*sx*Math.cos(th), py=LY-v*sx*Math.sin(th); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X0,LY); c.lineTo(px,py); c.stroke(); c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7,0,7); c.fill();
    label(c,fmt(A,3),(X0+ax)/2,LY-18,THEME.vel,15); label(c,fmt(B,3),ax+12+String(fmt(B,3)).length*5,(LY+ty)/2,THEME.good,15);
    label(c,E,(X0+ax)/2-30,(LY+ty)/2-14,THEME.gold,17); }
  else { const bx=40, by=50, bw=420, bh=290;
    if(ex.id==='tile'){ const w0=A, h0=B, s=Math.min(bw/(3*w0),bh/(2*h0)), tw=w0*s, th=h0*s, ox=bx+(bw-3*tw)/2, oy=by+(bh-2*th)/2;
      for(let i=0;i<3;i++) for(let j=0;j<2;j++){ c.fillStyle=(i+j)%2?'#e0e0e0':'#bcaaa4'; c.fillRect(ox+i*tw,oy+j*th,tw,th); c.strokeStyle='#757575'; c.lineWidth=2; c.strokeRect(ox+i*tw,oy+j*th,tw,th); }
      const x1=ox+tw, y1=oy+th; c.strokeStyle=THEME.force; c.lineWidth=5; c.beginPath(); c.moveTo(x1,y1+th); c.lineTo(x1+tw*k,y1+th-th*k); c.stroke();
      c.fillStyle='#5d4037'; c.beginPath(); c.arc(x1+tw*k,y1+th-th*k,6,0,7); c.fill();
      label(c,fmt(A,3)+uu,x1+tw/2,y1+th+16,THEME.vel,15); label(c,fmt(B,3)+uu,x1+tw+8,y1+th/2,THEME.good,15,'left'); label(c,E+uu,x1+tw/2,y1+th/2-20,THEME.force,17); }
    else if(ex.id==='paper'){ const L=v, s=Math.min(bh/L,bw/(r.m*1.6)), pw=r.m*s, phh=L*s, ox=bx+60, oy=by+bh-phh;
      c.fillStyle='#fafafa'; c.fillRect(ox,oy,pw,phh); c.strokeStyle='#9e9e9e'; c.lineWidth=2; c.strokeRect(ox,oy,pw,phh);
      c.strokeStyle='#b0bec5'; c.lineWidth=1; for(let y=oy+16;y<oy+phh-6;y+=14){ c.beginPath(); c.moveTo(ox+8,y); c.lineTo(ox+pw-8,y); c.stroke(); }
      // fold the square's diagonal up the long edge: it reaches the top only when n = 2
      const R=r.m*Math.SQRT2*s, a0=Math.PI/4+k*Math.PI/4; c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(ox+pw,oy+phh); c.lineTo(ox+pw-R*Math.cos(a0),oy+phh-R*Math.sin(a0)); c.stroke();
      c.setLineDash([6,5]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(ox,oy+phh-pw,pw,pw); c.beginPath(); c.arc(ox+pw,oy+phh,R,-Math.PI*3/4,-Math.PI/2); c.stroke(); c.setLineDash([]);
      label(c,fmt(r.m)+uu,ox+pw/2,oy+phh+16,THEME.vel,15); label(c,E+' ≈ '+fmt(v,3)+uu,ox+pw+14,oy+phh/2,THEME.good,15,'left'); if(r.n!==2) label(c,fmt(r.m)+'√2 ≈ '+fmt(r.m*Math.SQRT2,3)+uu,ox+pw+14,oy+phh/2+34,THEME.force,15,'left'); }
    else { const gw=Math.max(A,B), gh=Math.min(A,B), s=Math.min(bw/gw,(bh-40)/gh), w=gw*s, h=gh*s, ox=bx+(bw-w)/2, oy=by+20+(bh-40-h)/2;
      c.fillStyle='#7cb342'; c.fillRect(0,oy+h,480,24);
      c.fillStyle='#6d4c41'; c.fillRect(ox-12,oy-16,12,h+40); c.fillRect(ox+w,oy-16,12,h+40);
      c.strokeStyle='#a1887f'; c.lineWidth=8; [0,0.5,1].forEach(f=>{ c.beginPath(); c.moveTo(ox,oy+h*f); c.lineTo(ox+w,oy+h*f); c.stroke(); });
      c.strokeStyle=THEME.force; c.lineWidth=7; c.beginPath(); c.moveTo(ox,oy+h); c.lineTo(ox+w*k,oy+h-h*k); c.stroke();
      if(!fin){ const sw=Math.sin(t*3)*4; c.fillStyle=THEME.gold; c.beginPath(); c.arc(ox+w*k,oy+h-h*k+sw*0,5,0,7); c.fill(); }
      label(c,fmt(gw,3)+uu,ox+w/2,oy+h+14,THEME.vel,15); label(c,fmt(gh,3)+uu,ox+w+18,oy+h/2,THEME.good,15,'left'); label(c,E+uu,ox+w/2,oy+h/2-22,THEME.force,17); } }
  // marker on the number line, zooming in one decimal place at a time
  c.fillStyle=THEME.force; c.beginPath(); c.moveTo(vx,LY-4); c.lineTo(vx-8,LY-20); c.lineTo(vx+8,LY-20); c.closePath(); c.fill();
  label(c,E+' ≈ '+fmt(v,3),vx,LY-36,THEME.force,16);
  const lev=fin?3:Math.min(3,1+Math.floor(ph*4)), sc=Math.pow(10,lev), lo=Math.floor(v*sc)/sc, hi=lo+1/sc;
  const zl=r.sq?E+' = '+fmt(v,4)+'  ✓ '+tx('c.rat'):lo.toFixed(lev)+' < '+E+' < '+hi.toFixed(lev)+'  · '+tx('c.irr');
  label(c,zl,X0+420,512,r.sq?THEME.good:THEME.gold,16);
  // ---- simplifier ----
  const lines=r.f.length>1?[r.n+' = '+r.f.join(' × ')]:[];
  if(r.sq) lines.push('√'+r.n+' = '+fmt(r.k)); else if(r.k>1) lines.push('√'+r.n+' = √('+r.k*r.k+' × '+r.r+') = '+r.k+'√'+r.r); else lines.push('k² = 1  →  √'+r.n);
  if(r.m!==1) lines.push(fmt(r.m)+' × '+S(r.k,r.r)+' = '+S(r.c,r.r));
  lines.push('≈ '+fmt(v,4)+uu); readout(c,lines,W-340,20);
},
problems(p,r,ex){ const u=U[ex.id]?' '+U[ex.id]:'';
  if(ex.id==='share'||ex.id==='family') return this.probNew(p,r,ex);
  const st=[r.sq?`√${r.n} = ${r.k}`:r.k>1?`√${r.n} = √(${r.k*r.k} × ${r.r}) = ${S(r.k,r.r)}`:`k² = 1  →  √${r.n}`]; if(r.m!==1) st.push(`${fmt(r.m)} × ${S(r.k,r.r)} = ${S(r.c,r.r)}`); st.push(`≈ ${fmt(r.v,3)}${u}`);
  const cur={from:true,q:tx('q1',{w:exT(this,ex,'w'),e:S(r.m,r.n)}),steps:st,ans:`${S(r.c,r.r)} ≈ ${fmt(r.v,3)}${u}`};
  const n2=pick([12,18,20,27,28,32,45,48,50,63,72,75,98,108,128,200]), s2=split(n2);
  const q2={q:tx('q2',{n:n2}),steps:[tx('s2a',{n:n2,k2:s2.k*s2.k,r:s2.r}),`√${n2} = √${s2.k*s2.k} × √${s2.r} = ${S(s2.k,s2.r)}`],ans:S(s2.k,s2.r)};
  const P3=pick([[8,18],[12,27],[20,45],[50,32],[75,12],[28,63],[18,50]]), a3=split(P3[0]), b3=split(P3[1]);
  const q3={q:tx('q3',{a:P3[0],b:P3[1]}),steps:[`√${P3[0]} = ${S(a3.k,a3.r)},  √${P3[1]} = ${S(b3.k,b3.r)}`,`${S(a3.k,a3.r)} + ${S(b3.k,b3.r)} = ${S(a3.k+b3.k,a3.r)}`],ans:S(a3.k+b3.k,a3.r)};
  const P4=pick([[6,3],[10,2],[10,5],[14,7],[12,3],[8,2],[15,5],[21,7]]);
  const q4={q:tx('q4',{p:P4[0],r:P4[1]}),steps:[tx('s4a',{r:P4[1]}),`${P4[0]}√${P4[1]} ÷ ${P4[1]} = ${S(P4[0]/P4[1],P4[1])}`],ans:S(P4[0]/P4[1],P4[1])};
  return [cur,q2,q3,q4,this.q5(),this.q6(),this.q7()]; },
q5(){ const a=pick([[3,'0.3̅','1/3'],[27,'0.2̅7̅','27/99 = 3/11'],[6,'0.6̅','6/9 = 2/3'],[45,'0.4̅5̅','45/99 = 5/11'],[81,'0.8̅1̅','81/99 = 9/11']]), two=a[0]>9;
  return {q:tx('q5',{d:a[1]}),steps:[tx(two?'s5b':'s5a',{x:a[1]}),two?`99x = ${a[0]}`:`9x = ${a[0]}`],ans:'x = '+a[2]}; },
q6(){ const a=pick([[1,3,1,2],[2,5,3,5],[1,4,1,3],[3,7,4,7]]), lo=a[0]/a[1], hi=a[2]/a[3];
  return {q:tx('q6',{a:a[0]+'/'+a[1],b:a[2]+'/'+a[3]}),steps:[tx('s6'),`(${fmt(lo,4)} + ${fmt(hi,4)}) ÷ 2 = ${fmt((lo+hi)/2,4)}`],ans:fmt((lo+hi)/2,4)}; },
q7(){ const n=pick([5,7,10,12]), k=pick([2,3]);
  return {q:tx('q7',{e:(k===2?'√':'∛')+n}),steps:[tx('s7',{k}),`${k===2?'√':'∛'}${n} = ${n}^(1/${k})`],ans:`${n}^(1/${k}) ≈ ${fmt(Math.pow(n,1/k),3)}`}; },
probNew(p,r,ex){ const m=Math.max(1,Math.round(+p.m||1)), d=DEC(m,r.n), f=factors(r.n).filter(x=>x!==2&&x!==5);
  const cur=ex.id==='share'?{from:true,q:tx('q1.share',{m,n:r.n}),steps:[tx('s1.share',{f:factors(r.n).join(' × ')||'1'}),tx(f.length?'s1.rec':'s1.term'),m+'/'+r.n+' = '+DTXT(d)],ans:DTXT(d)}
    :{from:true,q:tx('q1.fam',{m,n:r.n}),steps:[tx('s6'),`(${m}/${r.n} + ${m+1}/${r.n}) ÷ 2 = ${2*m+1}/${2*r.n}`],ans:`${2*m+1}/${2*r.n} ≈ ${fmt((2*m+1)/(2*r.n),4)}`};
  return [cur,this.q5(),this.q6(),this.q7()]; },
parse(q,nums,setP,x){ const raw=x.raw;
  if(x.ex&&(x.ex.id==='share'||x.ex.id==='family')){ const fr=raw.match(/(\d+)\s*\/\s*(\d+)/); nums.forEach(n=>n.kind='used'); if(fr){ setP('m',+fr[1]); setP('n',+fr[2]); } return; }
  nums.forEach(n=>{ if(n.at>0&&/[a-z]/i.test(raw[n.at-1])) n.kind='used'; });   // "A4" is a paper size, not a number to read
  const m=raw.match(/(\d+(?:\.\d+)?)?\s*[×x*·]?\s*√\s*\(?\s*(\d+)/);
  if(m){ const at=m.index; nums.forEach(n=>{ if(n.at>=at&&n.at<at+m[0].length) n.kind='used'; }); setP('n',+m[2]); setP('m',m[1]?+m[1]:1); return; }
  const free=nums.filter(n=>n.kind!=='used'&&(!n.kind||n.kind==='length'));
  if(x.has(q,x.KW.rootw)&&free.length){ const last=free[free.length-1]; setP('n',Math.round(last.v)); last.kind='used';
    if(free.length>1){ setP('m',free[0].v); free[0].kind='used'; } else setP('m',1); return; }
  if(free.length>=2&&Number.isInteger(free[0].v)&&Number.isInteger(free[1].v)&&x.ex.id==='gate'){ const n2=free[0].v**2+free[1].v**2; setP('n',n2,'√('+free[0].v+'² + '+free[1].v+'²) = √'+n2); setP('m',1); free[0].kind=free[1].kind='used'; return; }
  if(free.length){ setP('m',free[0].v); free[0].kind='used'; } },
tests:[
  ["en","surd: diagonal of a square floor tile with side 30 cm","tile",{"n":2,"m":30}],
  ["en","A4 paper: short side 21 cm, long side 21√2 — why irrational?","paper",{"n":2,"m":21}],
  ["en","simplify the surd √20: diagonal brace of a farm gate","gate",{"n":20,"m":1}],
  ["en","locate √5 on the number line with a compass","numline",{"n":5,"m":1}],
  ["en","farm gate 2 m wide and 4 m high: irrational diagonal brace in surd form","gate",{"n":20,"m":1}],
  ["es","simplifica el radical √20: tirante diagonal de una puerta de granja","gate",{"n":20,"m":1}],
  ["es","ubica √5 en la recta numérica con compás","numline",{"n":5,"m":1}],
  ["hi","संख्या रेखा पर √5 का स्थान दिखाइए","numline",{"n":5,"m":1}],
  ["hi","करणी: 30 सेमी भुजा वाली वर्गाकार टाइल का विकर्ण 30√2","tile",{"n":2,"m":30}],
  ["te","కరణి: 30 సెం.మీ భుజం గల చతురస్ర టైలు కర్ణం 30√2","tile",{"n":2,"m":30}],
  ["te","సంఖ్యా రేఖపై √5 ను గుర్తించండి","numline",{"n":5,"m":1}],
  ["ta","முறுடு: A4 காகிதம் 21√2 நீளம்","paper",{"n":2,"m":21}],
  ["ta","எண் கோட்டில் √5 ஐக் குறிக்கவும்","numline",{"n":5,"m":1}],
  ["kn","ಕರಣಿ √20 ಸರಳಗೊಳಿಸಿ: ಹೊಲದ ಗೇಟಿನ ಕರ್ಣ ಪಟ್ಟಿ","gate",{"n":20,"m":1}],
  ["kn","ಸಂಖ್ಯಾ ರೇಖೆಯ ಮೇಲೆ √5 ಗುರುತಿಸಿ","numline",{"n":5,"m":1}],
  ["en","share 1 cake among 3: decimal expansion of 1/3, recurring or terminating","share",{"m":1,"n":3}],
  ["en","number family: natural, whole, integers, rational, irrational and real numbers, 3/7","family",{"m":3,"n":7}],
  ["es","repartir 1 pastel entre 3: expansión decimal de 1/3, periódica","share",{"m":1,"n":3}],
  ["hi","1/7 का दशमलव प्रसार: सांत या अनवसानी आवर्ती","share",{"m":1,"n":7}],
  ["te","సంఖ్యా కుటుంబం: సహజ, పూర్ణ, అకరణీయ, వాస్తవ సంఖ్యలు, 3/7","family",{"m":3,"n":7}],
  ["ta","1/3 இன் தசம விரிவு: முடிவுறு அல்லது சுழல் தசமம்","share",{"m":1,"n":3}],
  ["kn","ಸಂಖ್ಯಾ ಕುಟುಂಬ: ನೈಸರ್ಗಿಕ, ಪೂರ್ಣ, ಭಾಗಲಬ್ಧ, ವಾಸ್ತವ ಸಂಖ್ಯೆಗಳು, 3/7","family",{"m":3,"n":7}]
],
i18n:{
 en:{
   "sw.sh1":"{M} cake is shared equally by {n} people. Each person gets {M} ÷ {n}.","sw.shN":"{M} cakes are shared equally by {n} people. Each person gets {M} ÷ {n}.","sw.shIdea":"Dividing always gives a decimal that either <b>stops</b> or <b>repeats</b> a block of digits forever.","sw.term":"{M} ÷ {n} = <b>{d}</b>. It stops, because {n} is built only from 2s and 5s when you split it into factors.","sw.rep1":"{M} ÷ {n} = <b>{d}</b>. The remainders start coming back, so a block of {l} digit (gold, with a line on top) repeats forever.","sw.repN":"{M} ÷ {n} = <b>{d}</b>. The remainders start coming back, so a block of {l} digits (gold, with a line on top) repeats forever.","sw.long":"{M} ÷ {n} = <b>{d}</b>. It never stops; its repeating block is so long that it does not fit on the board.","sw.every":"Every fraction stops or repeats. A decimal that never stops and never repeats, like √2 (square root of 2) or π, is <b>irrational</b>: not a fraction.","sw.shTry":"Try it: set n to 8, then to 7. 1 ÷ 8 stops; 1 ÷ 7 repeats.","sw.fam":"Where do these numbers belong: {M}, 0, −{M}, {M}/{n}, √{n} (square root of {n}) and π? The boxes inside boxes are number families.","sw.famIdea":"<b>Natural</b> numbers count: 1, 2, 3… Add 0 to get <b>whole</b> numbers. Add negatives to get <b>integers</b>. Add fractions to get <b>rational</b> numbers. Add the rest, like π, to get <b>real</b> numbers.","sw.fA":"{M} is in every box. −{M} is an integer but not a whole number.","sw.fB":"{M}/{n} is rational.","sw.fBw":"{M}/{n} is rational (it equals {w}, a whole number).","sw.fCs":"√{n} is {k}, a whole number.","sw.fCi":"√{n} is irrational: no fraction equals it exactly.","sw.between":"Between {M}/{n} and {M1}/{n} sits {q}. There is always another fraction in between, no matter how close two fractions are.","sw.famTry":"Try it: set n to a square number like 9. √n moves into the inner boxes.","sw.ex_tile":"A floor tile is {A} cm by {B} cm (cm = centimetres). Its diagonal (corner to corner) is {E} cm.","sw.ex_paper":"A sheet of paper has a short side of {s} cm (centimetres). Its long side is {E} cm.","sw.ex_gate":"A farm gate is {A} m by {B} m (m = metres). The diagonal brace that keeps it from sagging is {E} m long.","sw.ex_numline":"We want to mark {E} exactly on the number line, using a right-angled triangle with sides {A} and {B}.","sw.idea":"√ means <b>square root</b>: the number that times itself gives the number inside. A <b>surd</b> is a square root that is not a whole number or fraction.","sw.sq":"{n} = {k} × {k}, so √{n} = {k}: a whole number, <b>not a surd</b>.","sw.out1":"Find the biggest square number inside {n}: {n} = {k2} × {r}. Take its root out front: √{n} = <b>{k}√{r}</b>.","sw.outM":"Find the biggest square number inside {n}: {n} = {k2} × {r}. Take its root out front: √{n} = {k}√{r}, so {E} = <b>{sE}</b>.","sw.simple":"{n} has no square number inside it (other than 1), so {E} is already as simple as it gets.","sw.lenSq":"So the length is exactly <b>{v}{u}</b>.","sw.dec":"As a decimal, {sE} ≈ <b>{v}{u}</b>. The digits never end and never repeat, so a ruler can only get close.","sw.tryNum":"Try it: watch the dashed arc swing the gold line down onto the number line. Then set n to 16: it lands on a whole number.","sw.trySq":"Try it: set n to a square number like 16. The root comes out whole.",
  "name":"Surds & Irrational Numbers",
  "fsub":"take the biggest square factor k² out of the root",
  "idea":"A surd is a root that never comes out as a whole number or fraction: its decimals go on forever without repeating.",
  "p.n":"number under the root n","p.m":"number in front m",
  "ex.tile":"🔲 Diagonal of a floor tile","ex.paper":"📄 A4 paper (√2 shape)","ex.gate":"🚪 Farm gate brace","ex.numline":"📏 √n on the number line",
  "tile.w":"the diagonal of a tile","paper.w":"the long side of the sheet","gate.w":"the diagonal brace","numline.w":"the point on the number line",
  "v.sq":"biggest square factor k²","v.simp":"simplest form","v.type":"type of number","v.irr":"irrational (a surd)","v.rat":"rational (not a surd)",
  "t1":"Find the biggest square inside {n}: {n} = {k2} × {r}, so √{n} = {k}√{r}.",
  "t1p":"{n} has no square factor bigger than 1, so √{n} is already in its simplest form.",
  "t1s":"{n} = {k} × {k} is a perfect square, so √{n} = {k}: a whole number, not a surd.",
  "t2":"{s} ≈ {v}. Its decimals never end and never repeat, so it is irrational.",
  "t2r":"{s} = {v} exactly: a rational number.",
  "t3.tile":"A square tile's diagonal is always side × √2: a {m} cm tile has a diagonal of {d} cm, never a whole number of cm.",
  "t3.paper":"A-size paper has long side = short side × √2, so a sheet cut in half keeps the same shape: short side {m} cm → long side {d} cm.",
  "t3.gate":"Ask: a gate {A} m by {B} m needs a brace of √({A}² + {B}²) = {e}. Why do carpenters cut it at about {v}?",
  "t3.numline":"Stand a line {B} long at {A} on the number line, join it to 0, and swing that slanted line down with a compass: it lands exactly on {e}.",
  "t4":"The Sulba Sutras of ancient India gave √2 ≈ 577 ÷ 408 = 1.414216, correct to 5 decimal places.",
  "q1":"On the board: {w} is {e}. Write it in simplest form and find its value to 3 decimal places.",
  "q2":"Simplify √{n}.",
  "s2a":"Biggest square factor of {n} is {k2}: {n} = {k2} × {r}",
  "q3":"Simplify √{a} + √{b}.",
  "q4":"Rationalise the denominator: {p} ÷ √{r}.",
  "s4a":"Multiply top and bottom by √{r}: √{r} × √{r} = {r}",
  "c.rat":"rational","c.irr":"irrational",
  "ex.share":"🍰 Sharing a cake: decimal expansions",
  "ex.family":"🪜 Number family: ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ",
  "share.w":"fraction",
  "family.w":"number",
  "v.frac":"fraction m/n",
  "v.dec":"decimal",
  "v.kind":"type of decimal",
  "c.term":"terminating",
  "c.rec":"recurring: block of {k}",
  "c.why":"only 2s and 5s in n → terminates",
  "c.R":"real",
  "c.Q":"rational",
  "c.Z":"integers",
  "c.W":"whole",
  "c.N":"natural",
  "c.dense":"a rational between two rationals",
  "t1.term":"{m}/{n} = {d}: the division stops, because {n} has no prime factors other than 2 and 5.",
  "t1.rec":"{m}/{n} = {d}: the remainders must repeat, so a block of {k} digit(s) repeats for ever.",
  "t2.share":"Every fraction gives a terminating or a recurring decimal; a decimal that never ends and never repeats (like √2 or π) is irrational.",
  "t1.fam":"{m} is natural, whole, an integer, rational and real; −{m} is an integer; {m}/{n} is rational; √{n} is rational only if {n} is a perfect square. Between {m}/{n} and the next fraction lies {q}: the rationals are dense.",
  "t2.fam":"Numbers grew with need: counting (ℕ), zero (𝕎), debts (ℤ), sharing (ℚ), and lengths like the diagonal of a square (ℝ).",
  "t5":"Why √2 is irrational: suppose √2 = p/q in lowest terms. Then p² = 2q², so p is even, p = 2k, so q² = 2k² and q is even too: a contradiction. The same argument works for √3.",
  "t6":"Roots as powers: √{n} = {n}^(1/2) ≈ {v}. A rational plus an irrational is irrational, but two irrationals can give a rational: √2 × √2 = 2.",
  "q1.share":"On the board: write {m}/{n} as a decimal. Does it terminate or recur?",
  "s1.share":"Prime factors of the denominator: {f}",
  "s1.term":"Only 2s and 5s: it terminates",
  "s1.rec":"Another prime factor: it recurs",
  "q1.fam":"On the board: find a rational number between {m}/{n} and the next fraction with the same denominator.",
  "q5":"Write the recurring decimal {d} as a fraction.",
  "s5a":"Let x = {x}; multiply by 10 and subtract x",
  "s5b":"Let x = {x}; multiply by 100 and subtract x",
  "q6":"Find a rational number between {a} and {b}.",
  "s6":"The average of two rationals is rational and lies between them",
  "q7":"Write {e} as a power of the number.",
  "s7":"The k-th root is the power 1/k"
 },
 es:{
   "sw.sh1":"{M} pastel se reparte a partes iguales entre {n} personas. Cada persona recibe {M} ÷ {n}.","sw.shN":"{M} pasteles se reparten a partes iguales entre {n} personas. Cada persona recibe {M} ÷ {n}.","sw.shIdea":"Dividir siempre da un decimal que o bien <b>termina</b> o bien <b>repite</b> un bloque de cifras para siempre.","sw.term":"{M} ÷ {n} = <b>{d}</b>. Termina, porque {n} está hecho solo de doses y cincos cuando lo descompones en factores.","sw.rep1":"{M} ÷ {n} = <b>{d}</b>. Los restos empiezan a repetirse, así que un bloque de {l} cifra (dorado, con una raya encima) se repite para siempre.","sw.repN":"{M} ÷ {n} = <b>{d}</b>. Los restos empiezan a repetirse, así que un bloque de {l} cifras (dorado, con una raya encima) se repite para siempre.","sw.long":"{M} ÷ {n} = <b>{d}</b>. Nunca termina; su bloque que se repite es tan largo que no cabe en la pizarra.","sw.every":"Toda fracción termina o se repite. Un decimal que nunca termina y nunca se repite, como √2 (raíz cuadrada de 2) o π, es <b>irracional</b>: no es una fracción.","sw.shTry":"Pruébalo: pon n en 8 y luego en 7. 1 ÷ 8 termina; 1 ÷ 7 se repite.","sw.fam":"¿Dónde va cada uno de estos números: {M}, 0, −{M}, {M}/{n}, √{n} (raíz cuadrada de {n}) y π? Las cajas dentro de cajas son familias de números.","sw.famIdea":"Los números <b>naturales</b> cuentan: 1, 2, 3… Añade el 0 y tienes los <b>cardinales</b>. Añade los negativos y tienes los <b>enteros</b>. Añade las fracciones y tienes los <b>racionales</b>. Añade el resto, como π, y tienes los <b>reales</b>.","sw.fA":"{M} está en todas las cajas. −{M} es un entero pero no un cardinal.","sw.fB":"{M}/{n} es racional.","sw.fBw":"{M}/{n} es racional (es igual a {w}, un cardinal).","sw.fCs":"√{n} es {k}, un cardinal.","sw.fCi":"√{n} es irracional: ninguna fracción es exactamente igual a él.","sw.between":"Entre {M}/{n} y {M1}/{n} está {q}. Siempre hay otra fracción en medio, por muy cerca que estén dos fracciones.","sw.famTry":"Pruébalo: pon n en un cuadrado perfecto como 9. √n pasa a las cajas interiores.","sw.ex_tile":"Una baldosa mide {A} cm por {B} cm (cm = centímetros). Su diagonal (de esquina a esquina) mide {E} cm.","sw.ex_paper":"Una hoja de papel tiene un lado corto de {s} cm (centímetros). Su lado largo mide {E} cm.","sw.ex_gate":"Una puerta de granja mide {A} m por {B} m (m = metros). El tirante diagonal que evita que se combe mide {E} m.","sw.ex_numline":"Queremos marcar {E} exactamente en la recta numérica, usando un triángulo rectángulo de lados {A} y {B}.","sw.idea":"√ significa <b>raíz cuadrada</b>: el número que multiplicado por sí mismo da el número de dentro. Un <b>radical</b> irracional es una raíz cuadrada que no es un número entero ni una fracción.","sw.sq":"{n} = {k} × {k}, así que √{n} = {k}: un número entero, <b>no es un radical</b> irracional.","sw.out1":"Busca el mayor cuadrado perfecto dentro de {n}: {n} = {k2} × {r}. Saca su raíz delante: √{n} = <b>{k}√{r}</b>.","sw.outM":"Busca el mayor cuadrado perfecto dentro de {n}: {n} = {k2} × {r}. Saca su raíz delante: √{n} = {k}√{r}, así que {E} = <b>{sE}</b>.","sw.simple":"{n} no tiene ningún cuadrado perfecto dentro (aparte del 1), así que {E} ya está lo más simple posible.","sw.lenSq":"Así que la longitud es exactamente <b>{v}{u}</b>.","sw.dec":"Como decimal, {sE} ≈ <b>{v}{u}</b>. Las cifras nunca terminan ni se repiten, así que una regla solo puede acercarse.","sw.tryNum":"Pruébalo: mira cómo el arco discontinuo lleva la línea dorada hasta la recta numérica. Luego pon n en 16: cae en un número entero.","sw.trySq":"Pruébalo: pon n en un cuadrado perfecto como 16. La raíz sale entera.",
  "name":"Radicales y números irracionales",
  "fsub":"saca de la raíz el mayor factor cuadrado k²",
  "idea":"Un radical irracional es una raíz que nunca da un número entero ni una fracción: sus decimales siguen sin fin y sin repetirse.",
  "p.n":"número bajo la raíz n","p.m":"número delante m",
  "ex.tile":"🔲 Diagonal de una baldosa","ex.paper":"📄 Papel A4 (forma √2)","ex.gate":"🚪 Tirante de una puerta de granja","ex.numline":"📏 √n en la recta numérica",
  "tile.w":"la diagonal de una baldosa","paper.w":"el lado largo de la hoja","gate.w":"el tirante diagonal","numline.w":"el punto de la recta numérica",
  "v.sq":"mayor factor cuadrado k²","v.simp":"forma más simple","v.type":"tipo de número","v.irr":"irracional (radical)","v.rat":"racional (no es radical)",
  "t1":"Busca el mayor cuadrado dentro de {n}: {n} = {k2} × {r}, así que √{n} = {k}√{r}.",
  "t1p":"{n} no tiene factores cuadrados mayores que 1, así que √{n} ya está en su forma más simple.",
  "t1s":"{n} = {k} × {k} es un cuadrado perfecto, así que √{n} = {k}: un número entero, no un radical.",
  "t2":"{s} ≈ {v}. Sus decimales nunca terminan ni se repiten: es irracional.",
  "t2r":"{s} = {v} exacto: un número racional.",
  "t3.tile":"La diagonal de una baldosa cuadrada siempre es lado × √2: una baldosa de {m} cm tiene una diagonal de {d} cm, nunca un número entero de cm.",
  "t3.paper":"El papel de la serie A tiene lado largo = lado corto × √2, así que al cortar la hoja por la mitad conserva su forma: lado corto {m} cm → lado largo {d} cm.",
  "t3.gate":"Pregunta: una puerta de {A} m por {B} m necesita un tirante de √({A}² + {B}²) = {e}. ¿Por qué el carpintero lo corta a unos {v}?",
  "t3.numline":"Levanta una línea de {B} en el punto {A} de la recta, únela con 0 y gira esa línea inclinada con un compás: cae justo en {e}.",
  "t4":"Los Sulba Sutras de la antigua India daban √2 ≈ 577 ÷ 408 = 1.414216, exacto hasta 5 decimales.",
  "q1":"En la pizarra: {w} mide {e}. Escríbelo en su forma más simple y halla su valor con 3 decimales.",
  "q2":"Simplifica √{n}.",
  "s2a":"El mayor factor cuadrado de {n} es {k2}: {n} = {k2} × {r}",
  "q3":"Simplifica √{a} + √{b}.",
  "q4":"Racionaliza el denominador: {p} ÷ √{r}.",
  "s4a":"Multiplica arriba y abajo por √{r}: √{r} × √{r} = {r}",
  "c.rat":"racional","c.irr":"irracional",
  "ex.share":"🍰 Repartir un pastel: expansiones decimales",
  "ex.family":"🪜 Familia de números: ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ",
  "share.w":"fracción",
  "family.w":"número",
  "v.frac":"fracción m/n",
  "v.dec":"decimal",
  "v.kind":"tipo de decimal",
  "c.term":"exacto",
  "c.rec":"periódico: bloque de {k}",
  "c.why":"solo 2 y 5 en n → es exacto",
  "c.R":"reales",
  "c.Q":"racionales",
  "c.Z":"enteros",
  "c.W":"cardinales",
  "c.N":"naturales",
  "c.dense":"un racional entre dos racionales",
  "t1.term":"{m}/{n} = {d}: la división termina, porque {n} solo tiene factores primos 2 y 5.",
  "t1.rec":"{m}/{n} = {d}: los restos tienen que repetirse, así que un bloque de {k} cifra(s) se repite sin fin.",
  "t2.share":"Toda fracción da un decimal exacto o periódico; un decimal que nunca termina ni se repite (como √2 o π) es irracional.",
  "t1.fam":"{m} es natural, cardinal, entero, racional y real; −{m} es entero; {m}/{n} es racional; √{n} solo es racional si {n} es un cuadrado perfecto. Entre {m}/{n} y la fracción siguiente está {q}: los racionales son densos.",
  "t2.fam":"Los números crecieron por necesidad: contar (ℕ), el cero (𝕎), las deudas (ℤ), repartir (ℚ) y longitudes como la diagonal de un cuadrado (ℝ).",
  "t5":"Por qué √2 es irracional: supón √2 = p/q irreducible. Entonces p² = 2q², así que p es par, p = 2k, luego q² = 2k² y q también es par: contradicción. Lo mismo sirve para √3.",
  "t6":"Raíces como potencias: √{n} = {n}^(1/2) ≈ {v}. Un racional más un irracional es irracional, pero dos irracionales pueden dar un racional: √2 × √2 = 2.",
  "q1.share":"En la pizarra: escribe {m}/{n} como decimal. ¿Es exacto o periódico?",
  "s1.share":"Factores primos del denominador: {f}",
  "s1.term":"Solo 2 y 5: es exacto",
  "s1.rec":"Hay otro factor primo: es periódico",
  "q1.fam":"En la pizarra: halla un número racional entre {m}/{n} y la fracción siguiente con el mismo denominador.",
  "q5":"Escribe el decimal periódico {d} como fracción.",
  "s5a":"Sea x = {x}; multiplica por 10 y resta x",
  "s5b":"Sea x = {x}; multiplica por 100 y resta x",
  "q6":"Halla un número racional entre {a} y {b}.",
  "s6":"La media de dos racionales es racional y está entre ellos",
  "q7":"Escribe {e} como potencia del número.",
  "s7":"La raíz k-ésima es la potencia 1/k"
 },
 hi:{
   "sw.sh1":"{M} केक {n} लोगों में बराबर बाँटा जाता है। हर व्यक्ति को {M} ÷ {n} मिलता है।","sw.shN":"{M} केक {n} लोगों में बराबर बाँटे जाते हैं। हर व्यक्ति को {M} ÷ {n} मिलता है।","sw.shIdea":"भाग देने पर हमेशा ऐसा दशमलव मिलता है जो या तो <b>रुक जाता</b> है या अंकों का एक खंड हमेशा <b>दोहराता</b> है।","sw.term":"{M} ÷ {n} = <b>{d}</b>। यह रुक जाता है, क्योंकि गुणनखंड करने पर {n} केवल 2 और 5 से बना है।","sw.rep1":"{M} ÷ {n} = <b>{d}</b>। शेषफल लौटने लगते हैं, इसलिए {l} अंक का खंड (सुनहरा, ऊपर रेखा के साथ) हमेशा दोहराता है।","sw.repN":"{M} ÷ {n} = <b>{d}</b>। शेषफल लौटने लगते हैं, इसलिए {l} अंकों का खंड (सुनहरा, ऊपर रेखा के साथ) हमेशा दोहराता है।","sw.long":"{M} ÷ {n} = <b>{d}</b>। यह कभी नहीं रुकता; इसका दोहराने वाला खंड इतना लंबा है कि बोर्ड पर नहीं समाता।","sw.every":"हर भिन्न या तो रुकती है या दोहराती है। जो दशमलव न कभी रुके न दोहराए, जैसे √2 (2 का वर्गमूल) या π, वह <b>अपरिमेय</b> है: भिन्न नहीं।","sw.shTry":"करके देखो: n को 8, फिर 7 करो। 1 ÷ 8 रुकता है; 1 ÷ 7 दोहराता है।","sw.fam":"ये संख्याएँ कहाँ आती हैं: {M}, 0, −{M}, {M}/{n}, √{n} ({n} का वर्गमूल) और π? डिब्बों के अंदर डिब्बे संख्याओं के परिवार हैं।","sw.famIdea":"<b>प्राकृत</b> संख्याएँ गिनती करती हैं: 1, 2, 3… 0 जोड़ो तो <b>पूर्ण</b> संख्याएँ। ऋणात्मक जोड़ो तो <b>पूर्णांक</b>। भिन्न जोड़ो तो <b>परिमेय</b> संख्याएँ। बाकी, जैसे π, जोड़ो तो <b>वास्तविक</b> संख्याएँ।","sw.fA":"{M} हर डिब्बे में है। −{M} पूर्णांक है पर पूर्ण संख्या नहीं।","sw.fB":"{M}/{n} परिमेय है।","sw.fBw":"{M}/{n} परिमेय है (यह {w} के बराबर है, एक पूर्ण संख्या)।","sw.fCs":"√{n} = {k}, एक पूर्ण संख्या।","sw.fCi":"√{n} अपरिमेय है: कोई भिन्न इसके ठीक बराबर नहीं।","sw.between":"{M}/{n} और {M1}/{n} के बीच {q} है। दो भिन्न कितनी भी पास हों, बीच में हमेशा एक और भिन्न होती है।","sw.famTry":"करके देखो: n को 9 जैसी वर्ग संख्या करो। √n अंदर के डिब्बों में चला जाता है।","sw.ex_tile":"फ़र्श की एक टाइल {A} cm × {B} cm है (cm = सेंटीमीटर)। उसका विकर्ण (कोने से कोने तक) {E} cm है।","sw.ex_paper":"काग़ज़ की एक शीट की छोटी भुजा {s} cm (सेंटीमीटर) है। उसकी लंबी भुजा {E} cm है।","sw.ex_gate":"खेत का एक फाटक {A} m × {B} m है (m = मीटर)। उसे झुकने से रोकने वाली तिरछी पट्टी {E} m लंबी है।","sw.ex_numline":"हम {A} और {B} भुजाओं वाले समकोण त्रिभुज से संख्या रेखा पर {E} को ठीक-ठीक अंकित करना चाहते हैं।","sw.idea":"√ का अर्थ है <b>वर्गमूल</b>: वह संख्या जिसे उसी से गुणा करने पर अंदर की संख्या मिले। <b>करणी</b> ऐसा वर्गमूल है जो पूर्ण संख्या या भिन्न नहीं है।","sw.sq":"{n} = {k} × {k}, इसलिए √{n} = {k}: एक पूर्ण संख्या, <b>करणी नहीं</b>।","sw.out1":"{n} के अंदर सबसे बड़ी वर्ग संख्या ढूँढो: {n} = {k2} × {r}। उसका मूल आगे निकालो: √{n} = <b>{k}√{r}</b>।","sw.outM":"{n} के अंदर सबसे बड़ी वर्ग संख्या ढूँढो: {n} = {k2} × {r}। उसका मूल आगे निकालो: √{n} = {k}√{r}, इसलिए {E} = <b>{sE}</b>।","sw.simple":"{n} के अंदर (1 के सिवा) कोई वर्ग संख्या नहीं, इसलिए {E} पहले से ही सबसे सरल रूप में है।","sw.lenSq":"तो लंबाई ठीक <b>{v}{u}</b> है।","sw.dec":"दशमलव में {sE} ≈ <b>{v}{u}</b>। अंक न कभी ख़त्म होते हैं न दोहराते हैं, इसलिए पैमाना बस पास तक पहुँच सकता है।","sw.tryNum":"करके देखो: टूटी रेखा वाले चाप को सुनहरी रेखा को संख्या रेखा पर घुमाकर लाते देखो। फिर n को 16 करो: यह पूर्ण संख्या पर आता है।","sw.trySq":"करके देखो: n को 16 जैसी वर्ग संख्या करो। मूल पूरा निकलता है।",
  "name":"करणी और अपरिमेय संख्याएँ",
  "fsub":"मूल के अंदर से सबसे बड़ा वर्ग गुणनखंड k² बाहर निकालिए",
  "idea":"करणी ऐसा मूल है जो कभी पूर्ण संख्या या भिन्न नहीं बनता: उसके दशमलव अंक बिना दोहराए अनंत तक चलते हैं।",
  "p.n":"मूल के अंदर की संख्या n","p.m":"आगे की संख्या m",
  "ex.tile":"🔲 फ़र्श की टाइल का विकर्ण","ex.paper":"📄 A4 कागज़ (√2 आकार)","ex.gate":"🚪 खेत के फाटक की तिरछी पट्टी","ex.numline":"📏 संख्या रेखा पर √n",
  "tile.w":"टाइल का विकर्ण","paper.w":"कागज़ की लंबी भुजा","gate.w":"तिरछी पट्टी","numline.w":"संख्या रेखा पर बिंदु",
  "v.sq":"सबसे बड़ा वर्ग गुणनखंड k²","v.simp":"सरलतम रूप","v.type":"संख्या का प्रकार","v.irr":"अपरिमेय (करणी)","v.rat":"परिमेय (करणी नहीं)",
  "t1":"{n} के अंदर सबसे बड़ा वर्ग खोजिए: {n} = {k2} × {r}, इसलिए √{n} = {k}√{r}।",
  "t1p":"{n} में 1 से बड़ा कोई वर्ग गुणनखंड नहीं है, इसलिए √{n} पहले से सरलतम रूप में है।",
  "t1s":"{n} = {k} × {k} पूर्ण वर्ग है, इसलिए √{n} = {k}: पूर्ण संख्या, करणी नहीं।",
  "t2":"{s} ≈ {v}। इसके दशमलव न कभी खत्म होते हैं, न दोहराते हैं, इसलिए यह अपरिमेय है।",
  "t2r":"{s} = {v} ठीक-ठीक: एक परिमेय संख्या।",
  "t3.tile":"वर्गाकार टाइल का विकर्ण हमेशा भुजा × √2 होता है: {m} cm की टाइल का विकर्ण {d} cm है, कभी पूरे cm नहीं।",
  "t3.paper":"A श्रेणी के कागज़ में लंबी भुजा = छोटी भुजा × √2, इसलिए आधा काटने पर भी आकार वही रहता है: छोटी भुजा {m} cm → लंबी भुजा {d} cm।",
  "t3.gate":"पूछिए: {A} m × {B} m के फाटक को √({A}² + {B}²) = {e} की पट्टी चाहिए। बढ़ई इसे लगभग {v} पर क्यों काटता है?",
  "t3.numline":"संख्या रेखा पर {A} पर {B} लंबी लंब रेखा खड़ी कीजिए, उसे 0 से जोड़िए और परकार से उस तिरछी रेखा को नीचे घुमाइए: वह ठीक {e} पर गिरती है।",
  "t4":"प्राचीन भारत के शुल्ब सूत्रों में √2 ≈ 577 ÷ 408 = 1.414216 दिया गया है, जो दशमलव के 5 अंकों तक सही है।",
  "q1":"बोर्ड पर: {w} = {e} है। इसे सरलतम रूप में लिखिए और दशमलव के 3 अंकों तक मान ज्ञात कीजिए।",
  "q2":"√{n} को सरल कीजिए।",
  "s2a":"{n} का सबसे बड़ा वर्ग गुणनखंड {k2} है: {n} = {k2} × {r}",
  "q3":"√{a} + √{b} को सरल कीजिए।",
  "q4":"हर का परिमेयकरण कीजिए: {p} ÷ √{r}।",
  "s4a":"अंश और हर दोनों को √{r} से गुणा कीजिए: √{r} × √{r} = {r}",
  "c.rat":"परिमेय","c.irr":"अपरिमेय",
  "ex.share":"🍰 केक बाँटना: दशमलव प्रसार",
  "ex.family":"🪜 संख्या परिवार: ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ",
  "share.w":"भिन्न",
  "family.w":"संख्या",
  "v.frac":"भिन्न m/n",
  "v.dec":"दशमलव",
  "v.kind":"दशमलव का प्रकार",
  "c.term":"सांत",
  "c.rec":"आवर्ती: {k} अंकों का खंड",
  "c.why":"n में केवल 2 और 5 → सांत",
  "c.R":"वास्तविक",
  "c.Q":"परिमेय",
  "c.Z":"पूर्णांक",
  "c.W":"पूर्ण",
  "c.N":"प्राकृत",
  "c.dense":"दो परिमेयों के बीच एक परिमेय",
  "t1.term":"{m}/{n} = {d}: भाग रुक जाता है, क्योंकि {n} के अभाज्य गुणनखंड केवल 2 और 5 हैं।",
  "t1.rec":"{m}/{n} = {d}: शेषफल दोहराने ही होंगे, इसलिए {k} अंकों का खंड हमेशा दोहराता है।",
  "t2.share":"हर भिन्न सांत या अनवसानी आवर्ती दशमलव देती है; जो दशमलव न रुके, न दोहराए (जैसे √2 या π), वह अपरिमेय है।",
  "t1.fam":"{m} प्राकृत, पूर्ण, पूर्णांक, परिमेय और वास्तविक है; −{m} पूर्णांक है; {m}/{n} परिमेय है; √{n} तभी परिमेय है जब {n} पूर्ण वर्ग हो। {m}/{n} और अगली भिन्न के बीच {q} है: परिमेय संख्याएँ सघन हैं।",
  "t2.fam":"संख्याएँ ज़रूरत से बढ़ीं: गिनना (ℕ), शून्य (𝕎), कर्ज़ (ℤ), बाँटना (ℚ), और वर्ग के विकर्ण जैसी लंबाइयाँ (ℝ)।",
  "t5":"√2 अपरिमेय क्यों: मान लीजिए √2 = p/q निम्नतम रूप में। तब p² = 2q², अतः p सम है, p = 2k, अतः q² = 2k² और q भी सम: विरोधाभास। यही तर्क √3 के लिए भी।",
  "t6":"मूल घात के रूप में: √{n} = {n}^(1/2) ≈ {v}। परिमेय + अपरिमेय = अपरिमेय, पर दो अपरिमेय परिमेय दे सकते हैं: √2 × √2 = 2।",
  "q1.share":"बोर्ड पर: {m}/{n} को दशमलव में लिखिए। वह सांत है या आवर्ती?",
  "s1.share":"हर के अभाज्य गुणनखंड: {f}",
  "s1.term":"केवल 2 और 5: सांत",
  "s1.rec":"कोई और अभाज्य गुणनखंड: आवर्ती",
  "q1.fam":"बोर्ड पर: {m}/{n} और उसी हर वाली अगली भिन्न के बीच एक परिमेय संख्या ज्ञात कीजिए।",
  "q5":"आवर्ती दशमलव {d} को भिन्न में लिखिए।",
  "s5a":"x = {x} लीजिए; 10 से गुणा करके x घटाइए",
  "s5b":"x = {x} लीजिए; 100 से गुणा करके x घटाइए",
  "q6":"{a} और {b} के बीच एक परिमेय संख्या ज्ञात कीजिए।",
  "s6":"दो परिमेयों का औसत परिमेय है और उनके बीच है",
  "q7":"{e} को संख्या की घात के रूप में लिखिए।",
  "s7":"k-वाँ मूल 1/k घात है"
 },
 te:{
   "sw.sh1":"{M} కేకును {n} మంది సమానంగా పంచుకుంటారు. ఒక్కొక్కరికి {M} ÷ {n} వస్తుంది.","sw.shN":"{M} కేకులను {n} మంది సమానంగా పంచుకుంటారు. ఒక్కొక్కరికి {M} ÷ {n} వస్తుంది.","sw.shIdea":"భాగించడం ఎప్పుడూ ఒక దశాంశాన్ని ఇస్తుంది, అది <b>ఆగిపోతుంది</b> లేదా అంకెల గుంపును ఎప్పటికీ <b>పునరావృతం</b> చేస్తుంది.","sw.term":"{M} ÷ {n} = <b>{d}</b>. ఇది ఆగిపోతుంది, ఎందుకంటే కారణాంకాలుగా విడదీస్తే {n} కేవలం 2, 5 లతోనే తయారైంది.","sw.rep1":"{M} ÷ {n} = <b>{d}</b>. శేషాలు తిరిగి రావడం మొదలవుతుంది, కాబట్టి {l} అంకె గుంపు (బంగారు రంగు, పైన గీతతో) ఎప్పటికీ పునరావృతమవుతుంది.","sw.repN":"{M} ÷ {n} = <b>{d}</b>. శేషాలు తిరిగి రావడం మొదలవుతుంది, కాబట్టి {l} అంకెల గుంపు (బంగారు రంగు, పైన గీతతో) ఎప్పటికీ పునరావృతమవుతుంది.","sw.long":"{M} ÷ {n} = <b>{d}</b>. ఇది ఎప్పటికీ ఆగదు; దాని పునరావృత గుంపు బోర్డుపై పట్టనంత పొడవైనది.","sw.every":"ప్రతి భిన్నం ఆగుతుంది లేదా పునరావృతమవుతుంది. ఎప్పటికీ ఆగని, పునరావృతం కాని దశాంశం, √2 (2 వర్గమూలం) లేదా π లాంటిది, <b>కరణీయం</b>: అది భిన్నం కాదు.","sw.shTry":"ప్రయత్నించు: n ను 8 కి, తర్వాత 7 కి పెట్టు. 1 ÷ 8 ఆగుతుంది; 1 ÷ 7 పునరావృతమవుతుంది.","sw.fam":"ఈ సంఖ్యలు ఎక్కడికి చెందుతాయి: {M}, 0, −{M}, {M}/{n}, √{n} ({n} వర్గమూలం), π? పెట్టెల్లోని పెట్టెలు సంఖ్యల కుటుంబాలు.","sw.famIdea":"<b>సహజ</b> సంఖ్యలు లెక్కిస్తాయి: 1, 2, 3… 0 కలిపితే <b>పూర్ణ</b> సంఖ్యలు. రుణ సంఖ్యలు కలిపితే <b>పూర్ణాంకాలు</b>. భిన్నాలు కలిపితే <b>అకరణీయ</b> సంఖ్యలు. మిగతావి, π లాంటివి, కలిపితే <b>వాస్తవ</b> సంఖ్యలు.","sw.fA":"{M} ప్రతి పెట్టెలో ఉంది. −{M} పూర్ణాంకం, కానీ పూర్ణ సంఖ్య కాదు.","sw.fB":"{M}/{n} అకరణీయం.","sw.fBw":"{M}/{n} అకరణీయం (ఇది {w} కి సమానం, ఒక పూర్ణ సంఖ్య).","sw.fCs":"√{n} = {k}, ఒక పూర్ణ సంఖ్య.","sw.fCi":"√{n} కరణీయం: ఏ భిన్నమూ దానికి సరిగ్గా సమానం కాదు.","sw.between":"{M}/{n}, {M1}/{n} ల మధ్య {q} ఉంది. రెండు భిన్నాలు ఎంత దగ్గరగా ఉన్నా, మధ్యలో ఎప్పుడూ మరో భిన్నం ఉంటుంది.","sw.famTry":"ప్రయత్నించు: n ను 9 లాంటి వర్గ సంఖ్యకు పెట్టు. √n లోపలి పెట్టెల్లోకి వెళ్తుంది.","sw.ex_tile":"నేల టైల్ {A} cm × {B} cm (cm = సెంటీమీటర్లు). దాని కర్ణం (మూల నుంచి మూల వరకు) {E} cm.","sw.ex_paper":"ఒక కాగితం షీటు చిన్న భుజం {s} cm (సెంటీమీటర్లు). దాని పొడవైన భుజం {E} cm.","sw.ex_gate":"పొలం గేటు {A} m × {B} m (m = మీటర్లు). అది వాలకుండా ఆపే ఏటవాలు పట్టీ {E} m పొడవు.","sw.ex_numline":"{A}, {B} భుజాలు గల లంబకోణ త్రిభుజంతో సంఖ్యారేఖపై {E} ని ఖచ్చితంగా గుర్తించాలి.","sw.idea":"√ అంటే <b>వర్గమూలం</b>: తనతో తాను గుణిస్తే లోపలి సంఖ్యను ఇచ్చే సంఖ్య. <b>కరణి</b> అంటే పూర్ణ సంఖ్య గానీ భిన్నం గానీ కాని వర్గమూలం.","sw.sq":"{n} = {k} × {k}, కాబట్టి √{n} = {k}: ఒక పూర్ణ సంఖ్య, <b>కరణి కాదు</b>.","sw.out1":"{n} లోపల అతి పెద్ద వర్గ సంఖ్యను కనుగొను: {n} = {k2} × {r}. దాని మూలాన్ని ముందుకు తీయి: √{n} = <b>{k}√{r}</b>.","sw.outM":"{n} లోపల అతి పెద్ద వర్గ సంఖ్యను కనుగొను: {n} = {k2} × {r}. దాని మూలాన్ని ముందుకు తీయి: √{n} = {k}√{r}, కాబట్టి {E} = <b>{sE}</b>.","sw.simple":"{n} లోపల (1 తప్ప) ఏ వర్గ సంఖ్యా లేదు, కాబట్టి {E} ఇప్పటికే అతి సూక్ష్మ రూపంలో ఉంది.","sw.lenSq":"కాబట్టి పొడవు సరిగ్గా <b>{v}{u}</b>.","sw.dec":"దశాంశంగా {sE} ≈ <b>{v}{u}</b>. అంకెలు ఎప్పటికీ ముగియవు, పునరావృతం కావు, కాబట్టి స్కేలు దగ్గరగా మాత్రమే రాగలదు.","sw.tryNum":"ప్రయత్నించు: చుక్కల చాపం బంగారు గీతను సంఖ్యారేఖపైకి తిప్పడం చూడు. తర్వాత n ను 16 కి పెట్టు: అది పూర్ణ సంఖ్యపై పడుతుంది.","sw.trySq":"ప్రయత్నించు: n ను 16 లాంటి వర్గ సంఖ్యకు పెట్టు. మూలం పూర్ణంగా వస్తుంది.",
  "name":"కరణులు, కరణీయ సంఖ్యలు",
  "fsub":"వర్గమూలం లోపలి నుండి అతిపెద్ద వర్గ కారణాంకం k² ను బయటికి తీయండి",
  "idea":"కరణి అంటే ఎప్పటికీ పూర్ణసంఖ్య లేదా భిన్నం కాని మూలం: దాని దశాంశాలు పునరావృతం కాకుండా అనంతంగా సాగుతాయి.",
  "p.n":"మూలం లోపలి సంఖ్య n","p.m":"ముందున్న సంఖ్య m",
  "ex.tile":"🔲 నేల టైలు కర్ణం","ex.paper":"📄 A4 కాగితం (√2 ఆకారం)","ex.gate":"🚪 పొలం గేటు ఏటవాలు పట్టీ","ex.numline":"📏 సంఖ్యా రేఖపై √n",
  "tile.w":"టైలు కర్ణం","paper.w":"కాగితం పొడవైన భుజం","gate.w":"ఏటవాలు పట్టీ","numline.w":"సంఖ్యా రేఖపై బిందువు",
  "v.sq":"అతిపెద్ద వర్గ కారణాంకం k²","v.simp":"సూక్ష్మ రూపం","v.type":"సంఖ్య రకం","v.irr":"కరణీయ సంఖ్య (కరణి)","v.rat":"అకరణీయ సంఖ్య (కరణి కాదు)",
  "t1":"{n} లోపల అతిపెద్ద వర్గం కనుగొనండి: {n} = {k2} × {r}, కాబట్టి √{n} = {k}√{r}.",
  "t1p":"{n} లో 1 కంటే పెద్ద వర్గ కారణాంకం లేదు, కాబట్టి √{n} ఇప్పటికే సూక్ష్మ రూపంలో ఉంది.",
  "t1s":"{n} = {k} × {k} పరిపూర్ణ వర్గం, కాబట్టి √{n} = {k}: పూర్ణసంఖ్య, కరణి కాదు.",
  "t2":"{s} ≈ {v}. దీని దశాంశాలు అంతం కావు, పునరావృతం కావు, కాబట్టి ఇది కరణీయ సంఖ్య.",
  "t2r":"{s} = {v} సరిగ్గా: అకరణీయ సంఖ్య.",
  "t3.tile":"చతురస్ర టైలు కర్ణం ఎప్పుడూ భుజం × √2: {m} cm టైలు కర్ణం {d} cm, ఎప్పటికీ పూర్తి cm కాదు.",
  "t3.paper":"A శ్రేణి కాగితంలో పొడవైన భుజం = చిన్న భుజం × √2, అందుకే సగానికి కోసినా ఆకారం మారదు: చిన్న భుజం {m} cm → పొడవైన భుజం {d} cm.",
  "t3.gate":"అడగండి: {A} m × {B} m గేటుకు √({A}² + {B}²) = {e} పట్టీ కావాలి. వడ్రంగి దాన్ని సుమారు {v} వద్ద ఎందుకు కోస్తాడు?",
  "t3.numline":"సంఖ్యా రేఖపై {A} వద్ద {B} పొడవు లంబ రేఖ నిలబెట్టి, దాన్ని 0 కి కలిపి, వృత్తలేఖినితో ఆ ఏటవాలు రేఖను కిందికి తిప్పండి: అది సరిగ్గా {e} వద్ద పడుతుంది.",
  "t4":"ప్రాచీన భారతదేశపు శుల్బ సూత్రాలు √2 ≈ 577 ÷ 408 = 1.414216 అని ఇచ్చాయి, ఇది 5 దశాంశ స్థానాల వరకు సరైనది.",
  "q1":"బోర్డుపై: {w} = {e}. దీన్ని సూక్ష్మ రూపంలో రాసి, 3 దశాంశ స్థానాల వరకు విలువ కనుగొనండి.",
  "q2":"√{n} ను సూక్ష్మీకరించండి.",
  "s2a":"{n} యొక్క అతిపెద్ద వర్గ కారణాంకం {k2}: {n} = {k2} × {r}",
  "q3":"√{a} + √{b} ను సూక్ష్మీకరించండి.",
  "q4":"హారాన్ని అకరణీయం చేయండి: {p} ÷ √{r}.",
  "s4a":"లవం, హారం రెండింటినీ √{r} తో గుణించండి: √{r} × √{r} = {r}",
  "c.rat":"అకరణీయం","c.irr":"కరణీయం",
  "ex.share":"🍰 కేకు పంచడం: దశాంశ విస్తరణలు",
  "ex.family":"🪜 సంఖ్యా కుటుంబం: ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ",
  "share.w":"భిన్నం",
  "family.w":"సంఖ్య",
  "v.frac":"భిన్నం m/n",
  "v.dec":"దశాంశం",
  "v.kind":"దశాంశ రకం",
  "c.term":"అంతమయ్యేది",
  "c.rec":"ఆవర్తనం: {k} అంకెల ఖండం",
  "c.why":"n లో 2, 5 మాత్రమే → అంతమవుతుంది",
  "c.R":"వాస్తవ",
  "c.Q":"అకరణీయ",
  "c.Z":"పూర్ణాంకాలు",
  "c.W":"పూర్ణ",
  "c.N":"సహజ",
  "c.dense":"రెండు అకరణీయాల మధ్య ఒక అకరణీయం",
  "t1.term":"{m}/{n} = {d}: భాగహారం ఆగుతుంది, ఎందుకంటే {n} కి 2, 5 తప్ప వేరే ప్రధాన కారణాంకాలు లేవు.",
  "t1.rec":"{m}/{n} = {d}: శేషాలు పునరావృతం కావాలి, కాబట్టి {k} అంకెల ఖండం ఎప్పటికీ పునరావృతమవుతుంది.",
  "t2.share":"ప్రతి భిన్నం అంతమయ్యే లేదా ఆవర్తన దశాంశం ఇస్తుంది; అంతం లేని, పునరావృతం కాని దశాంశం (√2, π లాగా) కరణీయ సంఖ్య.",
  "t1.fam":"{m} సహజ, పూర్ణ, పూర్ణాంకం, అకరణీయ, వాస్తవ సంఖ్య; −{m} పూర్ణాంకం; {m}/{n} అకరణీయం; {n} పూర్ణ వర్గమైతేనే √{n} అకరణీయం. {m}/{n}, తర్వాతి భిన్నం మధ్య {q} ఉంది: అకరణీయాలు సాంద్రం.",
  "t2.fam":"సంఖ్యలు అవసరంతో పెరిగాయి: లెక్కింపు (ℕ), సున్నా (𝕎), అప్పులు (ℤ), పంచుకోవడం (ℚ), చతురస్ర కర్ణం వంటి పొడవులు (ℝ).",
  "t5":"√2 ఎందుకు కరణీయం: √2 = p/q కనిష్ఠ రూపంలో అనుకోండి. అప్పుడు p² = 2q², కాబట్టి p సరి, p = 2k, కాబట్టి q² = 2k², q కూడా సరి: వైరుధ్యం. ఇదే వాదన √3 కి కూడా.",
  "t6":"మూలాలు ఘాతాలుగా: √{n} = {n}^(1/2) ≈ {v}. అకరణీయం + కరణీయం = కరణీయం, కానీ రెండు కరణీయాలు అకరణీయం ఇవ్వవచ్చు: √2 × √2 = 2.",
  "q1.share":"బోర్డుపై: {m}/{n} ను దశాంశంగా రాయండి. అది అంతమవుతుందా, ఆవర్తనమా?",
  "s1.share":"హారం ప్రధాన కారణాంకాలు: {f}",
  "s1.term":"2, 5 మాత్రమే: అంతమవుతుంది",
  "s1.rec":"వేరే ప్రధాన కారణాంకం: ఆవర్తనం",
  "q1.fam":"బోర్డుపై: {m}/{n}, అదే హారం గల తర్వాతి భిన్నం మధ్య ఒక అకరణీయ సంఖ్య కనుక్కోండి.",
  "q5":"ఆవర్తన దశాంశం {d} ను భిన్నంగా రాయండి.",
  "s5a":"x = {x} అనుకోండి; 10 తో గుణించి x తీసివేయండి",
  "s5b":"x = {x} అనుకోండి; 100 తో గుణించి x తీసివేయండి",
  "q6":"{a}, {b} మధ్య ఒక అకరణీయ సంఖ్య కనుక్కోండి.",
  "s6":"రెండు అకరణీయాల సగటు అకరణీయం, అది వాటి మధ్య ఉంటుంది",
  "q7":"{e} ను సంఖ్య ఘాతంగా రాయండి.",
  "s7":"k-వ మూలం అంటే 1/k ఘాతం"
 },
 ta:{
   "sw.sh1":"{M} கேக் {n} பேருக்குச் சமமாகப் பகிரப்படுகிறது. ஒவ்வொருவருக்கும் {M} ÷ {n} கிடைக்கிறது.","sw.shN":"{M} கேக்குகள் {n} பேருக்குச் சமமாகப் பகிரப்படுகின்றன. ஒவ்வொருவருக்கும் {M} ÷ {n} கிடைக்கிறது.","sw.shIdea":"வகுத்தல் எப்போதும் ஒரு தசம எண்ணைத் தருகிறது, அது <b>முடிகிறது</b> அல்லது இலக்கத் தொகுதியை என்றென்றும் <b>திரும்பச் செய்கிறது</b>.","sw.term":"{M} ÷ {n} = <b>{d}</b>. இது முடிகிறது, ஏனெனில் காரணிகளாகப் பிரித்தால் {n} வெறும் 2, 5 களால் ஆனது.","sw.rep1":"{M} ÷ {n} = <b>{d}</b>. மீதிகள் திரும்ப வரத் தொடங்குகின்றன, எனவே {l} இலக்கம் கொண்ட தொகுதி (பொன்னிறம், மேலே கோட்டுடன்) என்றென்றும் திரும்ப வருகிறது.","sw.repN":"{M} ÷ {n} = <b>{d}</b>. மீதிகள் திரும்ப வரத் தொடங்குகின்றன, எனவே {l} இலக்கங்கள் கொண்ட தொகுதி (பொன்னிறம், மேலே கோட்டுடன்) என்றென்றும் திரும்ப வருகிறது.","sw.long":"{M} ÷ {n} = <b>{d}</b>. இது ஒருபோதும் முடிவதில்லை; அதன் திரும்ப வரும் தொகுதி பலகையில் அடங்காத அளவு நீளமானது.","sw.every":"ஒவ்வொரு பின்னமும் முடிகிறது அல்லது திரும்ப வருகிறது. ஒருபோதும் முடியாத, திரும்பாத தசம எண், √2 (2 இன் வர்க்கமூலம்) அல்லது π போல, <b>விகிதமுறா</b> எண்: பின்னம் அல்ல.","sw.shTry":"செய்து பார்: n ஐ 8, பிறகு 7 ஆக வை. 1 ÷ 8 முடிகிறது; 1 ÷ 7 திரும்ப வருகிறது.","sw.fam":"இந்த எண்கள் எங்கே சேரும்: {M}, 0, −{M}, {M}/{n}, √{n} ({n} இன் வர்க்கமூலம்), π? பெட்டிகளுக்குள் உள்ள பெட்டிகள் எண் குடும்பங்கள்.","sw.famIdea":"<b>இயல்</b> எண்கள் எண்ணுகின்றன: 1, 2, 3… 0 சேர்த்தால் <b>முழு</b> எண்கள். எதிர்ம எண்களைச் சேர்த்தால் <b>முழுக்கள்</b>. பின்னங்களைச் சேர்த்தால் <b>விகிதமுறு</b> எண்கள். மீதியை, π போல, சேர்த்தால் <b>மெய்</b> எண்கள்.","sw.fA":"{M} ஒவ்வொரு பெட்டியிலும் உள்ளது. −{M} ஒரு முழு, ஆனால் முழு எண் அல்ல.","sw.fB":"{M}/{n} விகிதமுறு எண்.","sw.fBw":"{M}/{n} விகிதமுறு எண் (இது {w} க்குச் சமம், ஒரு முழு எண்).","sw.fCs":"√{n} = {k}, ஒரு முழு எண்.","sw.fCi":"√{n} விகிதமுறா எண்: எந்தப் பின்னமும் அதற்குச் சரியாகச் சமமில்லை.","sw.between":"{M}/{n}, {M1}/{n} இடையே {q} உள்ளது. இரண்டு பின்னங்கள் எவ்வளவு நெருக்கமாக இருந்தாலும் இடையில் எப்போதும் இன்னொரு பின்னம் உண்டு.","sw.famTry":"செய்து பார்: n ஐ 9 போன்ற வர்க்க எண்ணாக வை. √n உள் பெட்டிகளுக்குள் நகர்கிறது.","sw.ex_tile":"ஒரு தரை ஓடு {A} cm × {B} cm (cm = சென்டிமீட்டர்). அதன் மூலைவிட்டம் (மூலையிலிருந்து மூலை) {E} cm.","sw.ex_paper":"ஒரு தாளின் குறுகிய பக்கம் {s} cm (சென்டிமீட்டர்). அதன் நீண்ட பக்கம் {E} cm.","sw.ex_gate":"ஒரு பண்ணை வாயில் {A} m × {B} m (m = மீட்டர்). அது தொய்யாமல் காக்கும் சாய்வுப் பட்டை {E} m நீளம்.","sw.ex_numline":"{A}, {B} பக்கங்கள் கொண்ட செங்கோண முக்கோணத்தைப் பயன்படுத்தி எண்கோட்டில் {E} ஐச் சரியாகக் குறிக்க வேண்டும்.","sw.idea":"√ என்றால் <b>வர்க்கமூலம்</b>: தன்னைத் தானே பெருக்கினால் உள்ளே உள்ள எண்ணைத் தரும் எண். <b>முறுடு</b> என்பது முழு எண்ணோ பின்னமோ அல்லாத வர்க்கமூலம்.","sw.sq":"{n} = {k} × {k}, எனவே √{n} = {k}: ஒரு முழு எண், <b>முறுடு அல்ல</b>.","sw.out1":"{n} க்குள் உள்ள மிகப் பெரிய வர்க்க எண்ணைக் காண்: {n} = {k2} × {r}. அதன் மூலத்தை முன்னே எடு: √{n} = <b>{k}√{r}</b>.","sw.outM":"{n} க்குள் உள்ள மிகப் பெரிய வர்க்க எண்ணைக் காண்: {n} = {k2} × {r}. அதன் மூலத்தை முன்னே எடு: √{n} = {k}√{r}, எனவே {E} = <b>{sE}</b>.","sw.simple":"{n} க்குள் (1 தவிர) எந்த வர்க்க எண்ணும் இல்லை, எனவே {E} ஏற்கெனவே மிக எளிய வடிவில் உள்ளது.","sw.lenSq":"எனவே நீளம் சரியாக <b>{v}{u}</b>.","sw.dec":"தசம எண்ணாக {sE} ≈ <b>{v}{u}</b>. இலக்கங்கள் ஒருபோதும் முடிவதில்லை, திரும்புவதில்லை, எனவே அளவுகோல் நெருங்க மட்டுமே முடியும்.","sw.tryNum":"செய்து பார்: புள்ளிக்கோட்டு வில் பொன்னிறக் கோட்டை எண்கோட்டின் மேல் சுழற்றி இறக்குவதைப் பார். பிறகு n ஐ 16 ஆக வை: அது ஒரு முழு எண்ணில் விழுகிறது.","sw.trySq":"செய்து பார்: n ஐ 16 போன்ற வர்க்க எண்ணாக வை. மூலம் முழுதாக வருகிறது.",
  "name":"முறுடுகளும் விகிதமுறா எண்களும்",
  "fsub":"மூலத்தின் உள்ளே உள்ள மிகப்பெரிய வர்க்கக் காரணி k²-ஐ வெளியே எடுக்கவும்",
  "idea":"முறுடு என்பது முழு எண்ணாகவோ பின்னமாகவோ ஒருபோதும் வராத மூலம்: அதன் தசம இலக்கங்கள் திரும்பாமல் முடிவில்லாமல் தொடரும்.",
  "p.n":"மூலத்தின் உள்ளே உள்ள எண் n","p.m":"முன்னால் உள்ள எண் m",
  "ex.tile":"🔲 தரை ஓட்டின் மூலைவிட்டம்","ex.paper":"📄 A4 காகிதம் (√2 வடிவம்)","ex.gate":"🚪 வயல் வாயிலின் சாய்வுப் பட்டை","ex.numline":"📏 எண் கோட்டில் √n",
  "tile.w":"ஓட்டின் மூலைவிட்டம்","paper.w":"தாளின் நீளமான பக்கம்","gate.w":"சாய்வுப் பட்டை","numline.w":"எண் கோட்டில் உள்ள புள்ளி",
  "v.sq":"மிகப்பெரிய வர்க்கக் காரணி k²","v.simp":"எளிய வடிவம்","v.type":"எண்ணின் வகை","v.irr":"விகிதமுறா எண் (முறுடு)","v.rat":"விகிதமுறு எண் (முறுடு அல்ல)",
  "t1":"{n}-இன் உள்ளே மிகப்பெரிய வர்க்கத்தைக் காண்க: {n} = {k2} × {r}, எனவே √{n} = {k}√{r}.",
  "t1p":"{n}-இல் 1-ஐ விடப் பெரிய வர்க்கக் காரணி இல்லை, எனவே √{n} ஏற்கனவே எளிய வடிவில் உள்ளது.",
  "t1s":"{n} = {k} × {k} ஒரு முழு வர்க்கம், எனவே √{n} = {k}: முழு எண், முறுடு அல்ல.",
  "t2":"{s} ≈ {v}. இதன் தசமங்கள் முடிவதுமில்லை, திரும்புவதுமில்லை; எனவே இது விகிதமுறா எண்.",
  "t2r":"{s} = {v} சரியாக: விகிதமுறு எண்.",
  "t3.tile":"சதுர ஓட்டின் மூலைவிட்டம் எப்போதும் பக்கம் × √2: {m} cm ஓட்டின் மூலைவிட்டம் {d} cm, ஒருபோதும் முழு cm அல்ல.",
  "t3.paper":"A வரிசைக் காகிதத்தில் நீளப் பக்கம் = குறுகிய பக்கம் × √2; அதனால் பாதியாக வெட்டினாலும் வடிவம் மாறாது: குறுகிய பக்கம் {m} cm → நீளப் பக்கம் {d} cm.",
  "t3.gate":"கேளுங்கள்: {A} m × {B} m வாயிலுக்கு √({A}² + {B}²) = {e} நீளப் பட்டை தேவை. தச்சர் அதை ஏன் சுமார் {v}-இல் வெட்டுகிறார்?",
  "t3.numline":"எண் கோட்டில் {A}-இல் {B} நீளச் செங்குத்துக் கோடு வரைந்து, அதை 0 உடன் இணைத்து, கவராயத்தால் அந்தச் சாய்ந்த கோட்டைக் கீழே சுழற்றுக: அது சரியாக {e}-இல் விழும்.",
  "t4":"பண்டைய இந்தியாவின் சுல்ப சூத்திரங்கள் √2 ≈ 577 ÷ 408 = 1.414216 எனக் கொடுத்தன; இது 5 தசம இடங்கள் வரை சரியானது.",
  "q1":"பலகையில்: {w} = {e}. இதை எளிய வடிவில் எழுதி, 3 தசம இடங்கள் வரை மதிப்பைக் காண்க.",
  "q2":"√{n}-ஐச் சுருக்குக.",
  "s2a":"{n}-இன் மிகப்பெரிய வர்க்கக் காரணி {k2}: {n} = {k2} × {r}",
  "q3":"√{a} + √{b}-ஐச் சுருக்குக.",
  "q4":"பகுதியை விகிதப்படுத்துக: {p} ÷ √{r}.",
  "s4a":"தொகுதியையும் பகுதியையும் √{r} ஆல் பெருக்குக: √{r} × √{r} = {r}",
  "c.rat":"விகிதமுறு","c.irr":"விகிதமுறா",
  "ex.share":"🍰 கேக்கைப் பகிர்தல்: தசம விரிவுகள்",
  "ex.family":"🪜 எண் குடும்பம்: ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ",
  "share.w":"பின்னம்",
  "family.w":"எண்",
  "v.frac":"பின்னம் m/n",
  "v.dec":"தசமம்",
  "v.kind":"தசம வகை",
  "c.term":"முடிவுறு",
  "c.rec":"சுழல்: {k} இலக்கத் தொகுதி",
  "c.why":"n இல் 2, 5 மட்டும் → முடிவுறும்",
  "c.R":"மெய்",
  "c.Q":"விகிதமுறு",
  "c.Z":"முழுக்கள்",
  "c.W":"முழு",
  "c.N":"இயல்",
  "c.dense":"இரண்டு விகிதமுறுகளுக்கு இடையே ஒரு விகிதமுறு",
  "t1.term":"{m}/{n} = {d}: வகுத்தல் நிற்கும், ஏனெனில் {n} க்கு 2, 5 தவிர வேறு பகாக் காரணிகள் இல்லை.",
  "t1.rec":"{m}/{n} = {d}: மீதிகள் மீண்டும் வர வேண்டும், எனவே {k} இலக்கத் தொகுதி முடிவில்லாமல் சுழலும்.",
  "t2.share":"ஒவ்வொரு பின்னமும் முடிவுறு அல்லது சுழல் தசமம் தரும்; முடியாமலும் சுழலாமலும் தொடரும் தசமம் (√2, π போல) விகிதமுறா எண்.",
  "t1.fam":"{m} இயல், முழு, முழுக்கள், விகிதமுறு, மெய் எண்; −{m} முழுக்கள்; {m}/{n} விகிதமுறு; {n} முழு வர்க்கமானால் மட்டுமே √{n} விகிதமுறு. {m}/{n} க்கும் அடுத்த பின்னத்துக்கும் இடையே {q}: விகிதமுறு எண்கள் அடர்த்தியானவை.",
  "t2.fam":"எண்கள் தேவையால் வளர்ந்தன: எண்ணுதல் (ℕ), பூஜ்ஜியம் (𝕎), கடன்கள் (ℤ), பகிர்தல் (ℚ), சதுர மூலைவிட்டம் போன்ற நீளங்கள் (ℝ).",
  "t5":"√2 ஏன் விகிதமுறா எண்: √2 = p/q மிகச் சுருங்கிய வடிவில் என்க. அப்போது p² = 2q², எனவே p இரட்டை, p = 2k, எனவே q² = 2k², q உம் இரட்டை: முரண்பாடு. இதே வாதம் √3 க்கும் பொருந்தும்.",
  "t6":"மூலங்கள் அடுக்குகளாக: √{n} = {n}^(1/2) ≈ {v}. விகிதமுறு + விகிதமுறா = விகிதமுறா, ஆனால் இரண்டு விகிதமுறாக்கள் விகிதமுறு தரலாம்: √2 × √2 = 2.",
  "q1.share":"பலகையில்: {m}/{n} ஐத் தசமமாக எழுதுக. அது முடிவுறுமா, சுழலுமா?",
  "s1.share":"பகுதியின் பகாக் காரணிகள்: {f}",
  "s1.term":"2, 5 மட்டும்: முடிவுறும்",
  "s1.rec":"வேறு பகாக் காரணி: சுழலும்",
  "q1.fam":"பலகையில்: {m}/{n} க்கும் அதே பகுதியுள்ள அடுத்த பின்னத்துக்கும் இடையே ஒரு விகிதமுறு எண் காண்க.",
  "q5":"சுழல் தசமம் {d} ஐப் பின்னமாக எழுதுக.",
  "s5a":"x = {x} என்க; 10 ஆல் பெருக்கி x ஐக் கழிக்க",
  "s5b":"x = {x} என்க; 100 ஆல் பெருக்கி x ஐக் கழிக்க",
  "q6":"{a}, {b} க்கு இடையே ஒரு விகிதமுறு எண் காண்க.",
  "s6":"இரண்டு விகிதமுறுகளின் சராசரி விகிதமுறு, அவற்றுக்கு இடையே இருக்கும்",
  "q7":"{e} ஐ எண்ணின் அடுக்காக எழுதுக.",
  "s7":"k-ஆம் மூலம் என்பது 1/k அடுக்கு"
 },
 kn:{
   "sw.sh1":"{M} ಕೇಕ್ ಅನ್ನು {n} ಜನರು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ. ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {M} ÷ {n} ಸಿಗುತ್ತದೆ.","sw.shN":"{M} ಕೇಕ್‌ಗಳನ್ನು {n} ಜನರು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ. ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {M} ÷ {n} ಸಿಗುತ್ತದೆ.","sw.shIdea":"ಭಾಗಿಸಿದರೆ ಯಾವಾಗಲೂ ದಶಮಾಂಶ ಸಿಗುತ್ತದೆ, ಅದು <b>ನಿಲ್ಲುತ್ತದೆ</b> ಅಥವಾ ಅಂಕಿಗಳ ಗುಂಪನ್ನು ಸದಾ <b>ಪುನರಾವರ್ತಿಸುತ್ತದೆ</b>.","sw.term":"{M} ÷ {n} = <b>{d}</b>. ಇದು ನಿಲ್ಲುತ್ತದೆ, ಏಕೆಂದರೆ ಅಪವರ್ತನಗಳಾಗಿ ಬಿಡಿಸಿದರೆ {n} ಕೇವಲ 2 ಮತ್ತು 5 ಗಳಿಂದ ಆಗಿದೆ.","sw.rep1":"{M} ÷ {n} = <b>{d}</b>. ಶೇಷಗಳು ಮರಳಿ ಬರತೊಡಗುತ್ತವೆ, ಆದ್ದರಿಂದ {l} ಅಂಕಿ ಗುಂಪು (ಚಿನ್ನದ ಬಣ್ಣ, ಮೇಲೆ ಗೆರೆಯೊಂದಿಗೆ) ಸದಾ ಪುನರಾವರ್ತಿಸುತ್ತದೆ.","sw.repN":"{M} ÷ {n} = <b>{d}</b>. ಶೇಷಗಳು ಮರಳಿ ಬರತೊಡಗುತ್ತವೆ, ಆದ್ದರಿಂದ {l} ಅಂಕಿಗಳ ಗುಂಪು (ಚಿನ್ನದ ಬಣ್ಣ, ಮೇಲೆ ಗೆರೆಯೊಂದಿಗೆ) ಸದಾ ಪುನರಾವರ್ತಿಸುತ್ತದೆ.","sw.long":"{M} ÷ {n} = <b>{d}</b>. ಇದು ಎಂದಿಗೂ ನಿಲ್ಲುವುದಿಲ್ಲ; ಅದರ ಪುನರಾವರ್ತಿತ ಗುಂಪು ಫಲಕದಲ್ಲಿ ಹಿಡಿಸದಷ್ಟು ಉದ್ದ.","sw.every":"ಪ್ರತಿ ಭಿನ್ನರಾಶಿ ನಿಲ್ಲುತ್ತದೆ ಅಥವಾ ಪುನರಾವರ್ತಿಸುತ್ತದೆ. ಎಂದಿಗೂ ನಿಲ್ಲದ, ಪುನರಾವರ್ತಿಸದ ದಶಮಾಂಶ, √2 (2 ರ ವರ್ಗಮೂಲ) ಅಥವಾ π ನಂತೆ, <b>ಅಭಾಗಲಬ್ಧ</b>: ಭಿನ್ನರಾಶಿ ಅಲ್ಲ.","sw.shTry":"ಮಾಡಿ ನೋಡು: n ಅನ್ನು 8, ನಂತರ 7 ಮಾಡು. 1 ÷ 8 ನಿಲ್ಲುತ್ತದೆ; 1 ÷ 7 ಪುನರಾವರ್ತಿಸುತ್ತದೆ.","sw.fam":"ಈ ಸಂಖ್ಯೆಗಳು ಎಲ್ಲಿ ಸೇರುತ್ತವೆ: {M}, 0, −{M}, {M}/{n}, √{n} ({n} ರ ವರ್ಗಮೂಲ) ಮತ್ತು π? ಪೆಟ್ಟಿಗೆಗಳೊಳಗಿನ ಪೆಟ್ಟಿಗೆಗಳು ಸಂಖ್ಯೆಗಳ ಕುಟುಂಬಗಳು.","sw.famIdea":"<b>ನೈಸರ್ಗಿಕ</b> ಸಂಖ್ಯೆಗಳು ಎಣಿಸುತ್ತವೆ: 1, 2, 3… 0 ಸೇರಿಸಿದರೆ <b>ಪೂರ್ಣ</b> ಸಂಖ್ಯೆಗಳು. ಋಣ ಸಂಖ್ಯೆಗಳನ್ನು ಸೇರಿಸಿದರೆ <b>ಪೂರ್ಣಾಂಕಗಳು</b>. ಭಿನ್ನರಾಶಿಗಳನ್ನು ಸೇರಿಸಿದರೆ <b>ಭಾಗಲಬ್ಧ</b> ಸಂಖ್ಯೆಗಳು. ಉಳಿದವನ್ನು, π ನಂತೆ, ಸೇರಿಸಿದರೆ <b>ವಾಸ್ತವ</b> ಸಂಖ್ಯೆಗಳು.","sw.fA":"{M} ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲೂ ಇದೆ. −{M} ಪೂರ್ಣಾಂಕ, ಆದರೆ ಪೂರ್ಣ ಸಂಖ್ಯೆ ಅಲ್ಲ.","sw.fB":"{M}/{n} ಭಾಗಲಬ್ಧ.","sw.fBw":"{M}/{n} ಭಾಗಲಬ್ಧ (ಇದು {w} ಗೆ ಸಮ, ಒಂದು ಪೂರ್ಣ ಸಂಖ್ಯೆ).","sw.fCs":"√{n} = {k}, ಒಂದು ಪೂರ್ಣ ಸಂಖ್ಯೆ.","sw.fCi":"√{n} ಅಭಾಗಲಬ್ಧ: ಯಾವ ಭಿನ್ನರಾಶಿಯೂ ಅದಕ್ಕೆ ನಿಖರವಾಗಿ ಸಮವಲ್ಲ.","sw.between":"{M}/{n} ಮತ್ತು {M1}/{n} ನಡುವೆ {q} ಇದೆ. ಎರಡು ಭಿನ್ನರಾಶಿಗಳು ಎಷ್ಟೇ ಹತ್ತಿರವಿದ್ದರೂ ನಡುವೆ ಯಾವಾಗಲೂ ಇನ್ನೊಂದು ಭಿನ್ನರಾಶಿ ಇರುತ್ತದೆ.","sw.famTry":"ಮಾಡಿ ನೋಡು: n ಅನ್ನು 9 ರಂತಹ ವರ್ಗ ಸಂಖ್ಯೆ ಮಾಡು. √n ಒಳಗಿನ ಪೆಟ್ಟಿಗೆಗಳಿಗೆ ಸರಿಯುತ್ತದೆ.","sw.ex_tile":"ನೆಲದ ಟೈಲ್ {A} cm × {B} cm (cm = ಸೆಂಟಿಮೀಟರ್). ಅದರ ಕರ್ಣ (ಮೂಲೆಯಿಂದ ಮೂಲೆಗೆ) {E} cm.","sw.ex_paper":"ಒಂದು ಕಾಗದದ ಹಾಳೆಯ ಚಿಕ್ಕ ಬಾಹು {s} cm (ಸೆಂಟಿಮೀಟರ್). ಅದರ ಉದ್ದದ ಬಾಹು {E} cm.","sw.ex_gate":"ಹೊಲದ ಗೇಟು {A} m × {B} m (m = ಮೀಟರ್). ಅದು ಜೋತುಬೀಳದಂತೆ ತಡೆಯುವ ಕರ್ಣ ಪಟ್ಟಿ {E} m ಉದ್ದ.","sw.ex_numline":"{A} ಮತ್ತು {B} ಬಾಹುಗಳ ಲಂಬಕೋನ ತ್ರಿಕೋನ ಬಳಸಿ ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ {E} ಅನ್ನು ನಿಖರವಾಗಿ ಗುರುತಿಸಬೇಕು.","sw.idea":"√ ಎಂದರೆ <b>ವರ್ಗಮೂಲ</b>: ತನ್ನನ್ನು ತಾನೇ ಗುಣಿಸಿದರೆ ಒಳಗಿನ ಸಂಖ್ಯೆ ಕೊಡುವ ಸಂಖ್ಯೆ. <b>ಕರಣಿ</b> ಎಂದರೆ ಪೂರ್ಣ ಸಂಖ್ಯೆಯೂ ಭಿನ್ನರಾಶಿಯೂ ಅಲ್ಲದ ವರ್ಗಮೂಲ.","sw.sq":"{n} = {k} × {k}, ಆದ್ದರಿಂದ √{n} = {k}: ಒಂದು ಪೂರ್ಣ ಸಂಖ್ಯೆ, <b>ಕರಣಿ ಅಲ್ಲ</b>.","sw.out1":"{n} ಒಳಗಿನ ಅತಿ ದೊಡ್ಡ ವರ್ಗ ಸಂಖ್ಯೆ ಹುಡುಕು: {n} = {k2} × {r}. ಅದರ ಮೂಲವನ್ನು ಮುಂದೆ ತೆಗೆ: √{n} = <b>{k}√{r}</b>.","sw.outM":"{n} ಒಳಗಿನ ಅತಿ ದೊಡ್ಡ ವರ್ಗ ಸಂಖ್ಯೆ ಹುಡುಕು: {n} = {k2} × {r}. ಅದರ ಮೂಲವನ್ನು ಮುಂದೆ ತೆಗೆ: √{n} = {k}√{r}, ಆದ್ದರಿಂದ {E} = <b>{sE}</b>.","sw.simple":"{n} ಒಳಗೆ (1 ಬಿಟ್ಟು) ಯಾವ ವರ್ಗ ಸಂಖ್ಯೆಯೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ {E} ಈಗಾಗಲೇ ಅತಿ ಸರಳ ರೂಪದಲ್ಲಿದೆ.","sw.lenSq":"ಆದ್ದರಿಂದ ಉದ್ದ ನಿಖರವಾಗಿ <b>{v}{u}</b>.","sw.dec":"ದಶಮಾಂಶವಾಗಿ {sE} ≈ <b>{v}{u}</b>. ಅಂಕಿಗಳು ಎಂದಿಗೂ ಮುಗಿಯುವುದಿಲ್ಲ, ಪುನರಾವರ್ತಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅಳತೆಪಟ್ಟಿ ಹತ್ತಿರ ಮಾತ್ರ ತಲುಪಬಲ್ಲದು.","sw.tryNum":"ಮಾಡಿ ನೋಡು: ಚುಕ್ಕೆ ಕಮಾನು ಚಿನ್ನದ ಗೆರೆಯನ್ನು ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ತಿರುಗಿಸಿ ಇಳಿಸುವುದನ್ನು ನೋಡು. ನಂತರ n ಅನ್ನು 16 ಮಾಡು: ಅದು ಪೂರ್ಣ ಸಂಖ್ಯೆಯ ಮೇಲೆ ಬೀಳುತ್ತದೆ.","sw.trySq":"ಮಾಡಿ ನೋಡು: n ಅನ್ನು 16 ರಂತಹ ವರ್ಗ ಸಂಖ್ಯೆ ಮಾಡು. ಮೂಲ ಪೂರ್ಣವಾಗಿ ಬರುತ್ತದೆ.",
  "name":"ಕರಣಿಗಳು ಮತ್ತು ಅಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆಗಳು",
  "fsub":"ಮೂಲದ ಒಳಗಿನಿಂದ ಅತಿದೊಡ್ಡ ವರ್ಗ ಅಪವರ್ತನ k² ಅನ್ನು ಹೊರಗೆ ತೆಗೆಯಿರಿ",
  "idea":"ಕರಣಿ ಎಂದರೆ ಎಂದಿಗೂ ಪೂರ್ಣಾಂಕ ಅಥವಾ ಭಿನ್ನರಾಶಿ ಆಗದ ಮೂಲ: ಅದರ ದಶಮಾಂಶಗಳು ಪುನರಾವರ್ತನೆ ಇಲ್ಲದೆ ಅನಂತವಾಗಿ ಸಾಗುತ್ತವೆ.",
  "p.n":"ಮೂಲದೊಳಗಿನ ಸಂಖ್ಯೆ n","p.m":"ಮುಂದಿನ ಸಂಖ್ಯೆ m",
  "ex.tile":"🔲 ನೆಲದ ಟೈಲ್‌ನ ಕರ್ಣ","ex.paper":"📄 A4 ಕಾಗದ (√2 ಆಕಾರ)","ex.gate":"🚪 ಹೊಲದ ಗೇಟಿನ ಕರ್ಣ ಪಟ್ಟಿ","ex.numline":"📏 ಸಂಖ್ಯಾ ರೇಖೆಯ ಮೇಲೆ √n",
  "tile.w":"ಟೈಲ್‌ನ ಕರ್ಣ","paper.w":"ಹಾಳೆಯ ಉದ್ದದ ಬಾಹು","gate.w":"ಕರ್ಣ ಪಟ್ಟಿ","numline.w":"ಸಂಖ್ಯಾ ರೇಖೆಯ ಮೇಲಿನ ಬಿಂದು",
  "v.sq":"ಅತಿದೊಡ್ಡ ವರ್ಗ ಅಪವರ್ತನ k²","v.simp":"ಸರಳ ರೂಪ","v.type":"ಸಂಖ್ಯೆಯ ಬಗೆ","v.irr":"ಅಭಾಗಲಬ್ಧ (ಕರಣಿ)","v.rat":"ಭಾಗಲಬ್ಧ (ಕರಣಿ ಅಲ್ಲ)",
  "t1":"{n} ಒಳಗಿನ ಅತಿದೊಡ್ಡ ವರ್ಗ ಹುಡುಕಿ: {n} = {k2} × {r}, ಆದ್ದರಿಂದ √{n} = {k}√{r}.",
  "t1p":"{n} ನಲ್ಲಿ 1 ಕ್ಕಿಂತ ದೊಡ್ಡ ವರ್ಗ ಅಪವರ್ತನ ಇಲ್ಲ, ಆದ್ದರಿಂದ √{n} ಈಗಾಗಲೇ ಸರಳ ರೂಪದಲ್ಲಿದೆ.",
  "t1s":"{n} = {k} × {k} ಪೂರ್ಣ ವರ್ಗ, ಆದ್ದರಿಂದ √{n} = {k}: ಪೂರ್ಣಾಂಕ, ಕರಣಿ ಅಲ್ಲ.",
  "t2":"{s} ≈ {v}. ಇದರ ದಶಮಾಂಶಗಳು ಮುಗಿಯುವುದೂ ಇಲ್ಲ, ಪುನರಾವರ್ತಿಸುವುದೂ ಇಲ್ಲ; ಆದ್ದರಿಂದ ಇದು ಅಭಾಗಲಬ್ಧ.",
  "t2r":"{s} = {v} ನಿಖರವಾಗಿ: ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ.",
  "t3.tile":"ಚೌಕ ಟೈಲ್‌ನ ಕರ್ಣ ಯಾವಾಗಲೂ ಬಾಹು × √2: {m} cm ಟೈಲ್‌ನ ಕರ್ಣ {d} cm, ಎಂದಿಗೂ ಪೂರ್ಣ cm ಅಲ್ಲ.",
  "t3.paper":"A ಸರಣಿಯ ಕಾಗದದಲ್ಲಿ ಉದ್ದ ಬಾಹು = ಚಿಕ್ಕ ಬಾಹು × √2, ಅದಕ್ಕೇ ಅರ್ಧಕ್ಕೆ ಕತ್ತರಿಸಿದರೂ ಆಕಾರ ಬದಲಾಗದು: ಚಿಕ್ಕ ಬಾಹು {m} cm → ಉದ್ದ ಬಾಹು {d} cm.",
  "t3.gate":"ಕೇಳಿ: {A} m × {B} m ಗೇಟಿಗೆ √({A}² + {B}²) = {e} ಉದ್ದದ ಪಟ್ಟಿ ಬೇಕು. ಬಡಗಿ ಅದನ್ನು ಸುಮಾರು {v} ಗೆ ಏಕೆ ಕತ್ತರಿಸುತ್ತಾನೆ?",
  "t3.numline":"ಸಂಖ್ಯಾ ರೇಖೆಯ {A} ಬಿಂದುವಿನಲ್ಲಿ {B} ಉದ್ದದ ಲಂಬ ರೇಖೆ ನಿಲ್ಲಿಸಿ, ಅದನ್ನು 0 ಗೆ ಸೇರಿಸಿ, ಕೈವಾರದಿಂದ ಆ ಓರೆ ರೇಖೆಯನ್ನು ಕೆಳಗೆ ತಿರುಗಿಸಿ: ಅದು ಸರಿಯಾಗಿ {e} ಮೇಲೆ ಬೀಳುತ್ತದೆ.",
  "t4":"ಪ್ರಾಚೀನ ಭಾರತದ ಶುಲ್ಬ ಸೂತ್ರಗಳು √2 ≈ 577 ÷ 408 = 1.414216 ಎಂದು ನೀಡಿವೆ; ಇದು 5 ದಶಮಾಂಶ ಸ್ಥಾನಗಳವರೆಗೆ ಸರಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {w} = {e}. ಇದನ್ನು ಸರಳ ರೂಪದಲ್ಲಿ ಬರೆದು, 3 ದಶಮಾಂಶ ಸ್ಥಾನಗಳವರೆಗೆ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"√{n} ಅನ್ನು ಸರಳಗೊಳಿಸಿ.",
  "s2a":"{n} ನ ಅತಿದೊಡ್ಡ ವರ್ಗ ಅಪವರ್ತನ {k2}: {n} = {k2} × {r}",
  "q3":"√{a} + √{b} ಅನ್ನು ಸರಳಗೊಳಿಸಿ.",
  "q4":"ಛೇದವನ್ನು ಭಾಗಲಬ್ಧಗೊಳಿಸಿ: {p} ÷ √{r}.",
  "s4a":"ಅಂಶ ಮತ್ತು ಛೇದ ಎರಡನ್ನೂ √{r} ಇಂದ ಗುಣಿಸಿ: √{r} × √{r} = {r}",
  "c.rat":"ಭಾಗಲಬ್ಧ","c.irr":"ಅಭಾಗಲಬ್ಧ",
  "ex.share":"🍰 ಕೇಕ್ ಹಂಚುವುದು: ದಶಮಾಂಶ ವಿಸ್ತರಣೆಗಳು",
  "ex.family":"🪜 ಸಂಖ್ಯಾ ಕುಟುಂಬ: ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ",
  "share.w":"ಭಿನ್ನರಾಶಿ",
  "family.w":"ಸಂಖ್ಯೆ",
  "v.frac":"ಭಿನ್ನರಾಶಿ m/n",
  "v.dec":"ದಶಮಾಂಶ",
  "v.kind":"ದಶಮಾಂಶದ ಬಗೆ",
  "c.term":"ಅಂತ್ಯಗೊಳ್ಳುವ",
  "c.rec":"ಆವರ್ತ: {k} ಅಂಕಿಗಳ ಖಂಡ",
  "c.why":"n ನಲ್ಲಿ 2, 5 ಮಾತ್ರ → ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ",
  "c.R":"ವಾಸ್ತವ",
  "c.Q":"ಭಾಗಲಬ್ಧ",
  "c.Z":"ಪೂರ್ಣಾಂಕಗಳು",
  "c.W":"ಪೂರ್ಣ",
  "c.N":"ನೈಸರ್ಗಿಕ",
  "c.dense":"ಎರಡು ಭಾಗಲಬ್ಧಗಳ ನಡುವೆ ಒಂದು ಭಾಗಲಬ್ಧ",
  "t1.term":"{m}/{n} = {d}: ಭಾಗಾಕಾರ ನಿಲ್ಲುತ್ತದೆ, ಏಕೆಂದರೆ {n} ಗೆ 2 ಮತ್ತು 5 ಬಿಟ್ಟು ಬೇರೆ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳಿಲ್ಲ.",
  "t1.rec":"{m}/{n} = {d}: ಶೇಷಗಳು ಪುನರಾವರ್ತಿಸಲೇಬೇಕು, ಆದ್ದರಿಂದ {k} ಅಂಕಿಗಳ ಖಂಡ ಎಂದೆಂದಿಗೂ ಪುನರಾವರ್ತಿಸುತ್ತದೆ.",
  "t2.share":"ಪ್ರತಿ ಭಿನ್ನರಾಶಿಯೂ ಅಂತ್ಯಗೊಳ್ಳುವ ಅಥವಾ ಆವರ್ತ ದಶಮಾಂಶ ಕೊಡುತ್ತದೆ; ಮುಗಿಯದ, ಪುನರಾವರ್ತಿಸದ ದಶಮಾಂಶ (√2, π ನಂತೆ) ಅಭಾಗಲಬ್ಧ.",
  "t1.fam":"{m} ನೈಸರ್ಗಿಕ, ಪೂರ್ಣ, ಪೂರ್ಣಾಂಕ, ಭಾಗಲಬ್ಧ, ವಾಸ್ತವ ಸಂಖ್ಯೆ; −{m} ಪೂರ್ಣಾಂಕ; {m}/{n} ಭಾಗಲಬ್ಧ; {n} ಪೂರ್ಣ ವರ್ಗವಾದರೆ ಮಾತ್ರ √{n} ಭಾಗಲಬ್ಧ. {m}/{n} ಮತ್ತು ಮುಂದಿನ ಭಿನ್ನರಾಶಿಯ ನಡುವೆ {q} ಇದೆ: ಭಾಗಲಬ್ಧಗಳು ಸಾಂದ್ರ.",
  "t2.fam":"ಸಂಖ್ಯೆಗಳು ಅಗತ್ಯದಿಂದ ಬೆಳೆದವು: ಎಣಿಕೆ (ℕ), ಸೊನ್ನೆ (𝕎), ಸಾಲಗಳು (ℤ), ಹಂಚಿಕೆ (ℚ), ಚೌಕದ ಕರ್ಣದಂತಹ ಉದ್ದಗಳು (ℝ).",
  "t5":"√2 ಏಕೆ ಅಭಾಗಲಬ್ಧ: √2 = p/q ಕನಿಷ್ಠ ರೂಪದಲ್ಲಿ ಎಂದುಕೊಳ್ಳಿ. ಆಗ p² = 2q², ಆದ್ದರಿಂದ p ಸರಿ, p = 2k, ಆದ್ದರಿಂದ q² = 2k², q ಕೂಡ ಸರಿ: ವಿರೋಧಾಭಾಸ. ಇದೇ ವಾದ √3 ಗೂ ಅನ್ವಯಿಸುತ್ತದೆ.",
  "t6":"ಮೂಲಗಳು ಘಾತಗಳಾಗಿ: √{n} = {n}^(1/2) ≈ {v}. ಭಾಗಲಬ್ಧ + ಅಭಾಗಲಬ್ಧ = ಅಭಾಗಲಬ್ಧ, ಆದರೆ ಎರಡು ಅಭಾಗಲಬ್ಧಗಳು ಭಾಗಲಬ್ಧ ಕೊಡಬಹುದು: √2 × √2 = 2.",
  "q1.share":"ಫಲಕದಲ್ಲಿ: {m}/{n} ಅನ್ನು ದಶಮಾಂಶದಲ್ಲಿ ಬರೆಯಿರಿ. ಅದು ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆಯೇ, ಆವರ್ತವೇ?",
  "s1.share":"ಛೇದದ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು: {f}",
  "s1.term":"2 ಮತ್ತು 5 ಮಾತ್ರ: ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ",
  "s1.rec":"ಬೇರೆ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ: ಆವರ್ತ",
  "q1.fam":"ಫಲಕದಲ್ಲಿ: {m}/{n} ಮತ್ತು ಅದೇ ಛೇದದ ಮುಂದಿನ ಭಿನ್ನರಾಶಿಯ ನಡುವೆ ಒಂದು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಆವರ್ತ ದಶಮಾಂಶ {d} ಅನ್ನು ಭಿನ್ನರಾಶಿಯಾಗಿ ಬರೆಯಿರಿ.",
  "s5a":"x = {x} ಎನ್ನಿ; 10 ಇಂದ ಗುಣಿಸಿ x ಕಳೆಯಿರಿ",
  "s5b":"x = {x} ಎನ್ನಿ; 100 ಇಂದ ಗುಣಿಸಿ x ಕಳೆಯಿರಿ",
  "q6":"{a} ಮತ್ತು {b} ನಡುವೆ ಒಂದು ಭಾಗಲಬ್ಧ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6":"ಎರಡು ಭಾಗಲಬ್ಧಗಳ ಸರಾಸರಿ ಭಾಗಲಬ್ಧ ಮತ್ತು ಅವುಗಳ ನಡುವೆ ಇದೆ",
  "q7":"{e} ಅನ್ನು ಸಂಖ್ಯೆಯ ಘಾತವಾಗಿ ಬರೆಯಿರಿ.",
  "s7":"k-ನೇ ಮೂಲ ಎಂದರೆ 1/k ಘಾತ"
 }
},
kw:{
  en:{law:["surd","irrational","rationalise","rationalize","square root","simplify √"],
    ex:{share:["decimal expansion","recurring","terminating","repeating decimal","share 1 cake"],family:["number family","natural, whole","real numbers","rational and irrational","number system"],tile:["tile","floor"],paper:["a4","paper","sheet"],gate:["gate","brace"],numline:["number line","compass","locate"]},
    param:{n:["root"],m:["multiplier"]},
    sw:["decimal expansion","recurring decimal","number family","surd","irrational","rationalise","rationalize","rationalising","rationalizing"],rootw:["square root","root of","root "]},
  es:{law:["radical","irracional","racionaliza","raíz cuadrada"],
    ex:{share:["expansión decimal","periódica","decimal exacto","repartir"],family:["familia de números","números reales","racionales e irracionales"],tile:["baldosa","azulejo","suelo"],paper:["a4","papel","hoja"],gate:["puerta de granja","tirante","portón"],numline:["recta numérica","compás","ubica"]},
    param:{n:["raíz"]},
    sw:["expansión decimal","periódica","familia de números","radical","irracional","racionaliza"],rootw:["raíz cuadrada","raíz de"]},
  hi:{law:["करणी","अपरिमेय","परिमेयकरण","वर्गमूल"],
    ex:{share:["दशमलव प्रसार","आवर्ती","सांत"],family:["संख्या परिवार","वास्तविक संख्या","परिमेय और अपरिमेय"],tile:["टाइल","फ़र्श","फर्श"],paper:["कागज़","कागज","पन्ना"],gate:["फाटक","गेट","पट्टी"],numline:["संख्या रेखा","परकार"]},
    param:{n:["वर्गमूल"]},
    sw:["दशमलव प्रसार","आवर्ती","संख्या परिवार","करणी","अपरिमेय","परिमेयकरण"],rootw:["वर्गमूल"]},
  te:{law:["కరణి","కరణీయ","అకరణీయం చేయ","వర్గమూల"],
    ex:{share:["దశాంశ విస్తరణ","ఆవర్తన","అంతమయ్యే"],family:["సంఖ్యా కుటుంబం","వాస్తవ సంఖ్య","సహజ, పూర్ణ"],tile:["టైలు","టైల్","నేల"],paper:["కాగితం","కాగితపు"],gate:["గేటు","గేట్","పట్టీ"],numline:["సంఖ్యా రేఖ","వృత్తలేఖిని"]},
    param:{n:["వర్గమూల"]},
    sw:["దశాంశ విస్తరణ","ఆవర్తన","సంఖ్యా కుటుంబం","కరణి","కరణీయ","అకరణీయం చేయ"],rootw:["వర్గమూల"]},
  ta:{law:["முறுடு","விகிதமுறா","விகிதப்படுத்த","வர்க்கமூல"],
    ex:{share:["தசம விரிவு","சுழல் தசம","முடிவுறு"],family:["எண் குடும்பம்","மெய்யெண்","இயல், முழு"],tile:["ஓடு","தரை"],paper:["காகிதம்","தாள்"],gate:["வாயில்","கதவு","பட்டை"],numline:["எண் கோடு","எண் கோட்டில்","கவராய"]},
    param:{n:["வர்க்கமூல"]},
    sw:["தசம விரிவு","சுழல் தசம","எண் குடும்பம்","முறுடு","விகிதமுறா","விகிதப்படுத்த"],rootw:["வர்க்கமூல"]},
  kn:{law:["ಕರಣಿ","ಅಭಾಗಲಬ್ಧ","ಭಾಗಲಬ್ಧಗೊಳಿಸ","ವರ್ಗಮೂಲ"],
    ex:{share:["ದಶಮಾಂಶ ವಿಸ್ತರಣೆ","ಆವರ್ತ","ಅಂತ್ಯಗೊಳ್ಳುವ"],family:["ಸಂಖ್ಯಾ ಕುಟುಂಬ","ವಾಸ್ತವ ಸಂಖ್ಯೆ","ನೈಸರ್ಗಿಕ, ಪೂರ್ಣ"],tile:["ಟೈಲ್","ನೆಲ"],paper:["ಕಾಗದ","ಹಾಳೆ"],gate:["ಗೇಟ್","ಗೇಟಿನ","ಪಟ್ಟಿ"],numline:["ಸಂಖ್ಯಾ ರೇಖೆ","ಕೈವಾರ"]},
    param:{n:["ವರ್ಗಮೂಲ"]},
    sw:["ದಶಮಾಂಶ ವಿಸ್ತರಣೆ","ಆವರ್ತ","ಸಂಖ್ಯಾ ಕುಟುಂಬ","ಕರಣಿ","ಅಭಾಗಲಬ್ಧ","ಭಾಗಲಬ್ಧಗೊಳಿಸ"],rootw:["ವರ್ಗಮೂಲ"]}
}
});
})(window.TB);
