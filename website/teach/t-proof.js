// Proof Methods: Deduction, Exhaustion, Counterexample, Contradiction, Contrapositive, Induction — STEM Arcade Teacher Board topic. One file = one topic:
// scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='proof', tx=TB.tr(ID);
const MD=['⇒ 4(n + 1)','n² ÷ 3 → 0, 1','∃ n: n² + n + 41','√2 ∉ ℚ','∞ ℙ','¬Q ⇒ ¬P','Σk = n(n + 1) ÷ 2','5 | 6ⁿ − 1','Aⁿ = [2ⁿ  2ⁿ − 1; 0  1]'];
const MK=['ded','exh','cex','sqrt','prm','ctr','sum','div','mat'], mi=v=>Math.max(0,MD.indexOf(v));
const PR=[2,3,5,7,11,13,17,19];
const isP=v=>{ if(v<2) return false; for(let d=2;d*d<=v;d++) if(v%d===0) return false; return true; };
const fac=v=>{ const f=[]; let x=v; for(let d=2;d*d<=x;d++) while(x%d===0){ f.push(d); x/=d; } if(x>1) f.push(x); return f; };
const sup=s=>String(s).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
TB.topic({
id:ID, subj:'math', ord:171, short:"P(1), P(k) ⇒ P(k + 1)",
hint:[],
route:[{re:'proof by|disproo|by (mathematical )?induction|mathematical induction|contrapositive|infinitely many primes|irrationality of|prove (that )?√|demostraci[oó]n por|por inducci[oó]n|inducci[oó]n matem|contrarrec[ií]proc|infinitos (n[uú]meros )?primos|refutar con',kw:'prw',s:30}],
formula:'P(1) true,  P(k) ⇒ P(k + 1)  ⇒  P(n) for all n ≥ 1',
params:{ md:{l:'p.md',choice:MD}, n:{l:'p.n',u:'',min:0,max:45,step:1} },
examples:[
  {id:'street',set:{md:MD[0],n:6}},
  {id:'tiles',set:{md:MD[1],n:17}},
  {id:'euler',set:{md:MD[2],n:40}},
  {id:'square',set:{md:MD[3],n:12}},
  {id:'crypto',set:{md:MD[4],n:6}},
  {id:'stairs',set:{md:MD[6],n:10}},
  {id:'hanoi',set:{md:MD[8],n:5}}
],
calc(p){ const mo=mi(p.md), n=Math.round(p.n), R={mo,n};
  if(mo===0){ R.a=2*n+1; R.b=2*n+3; R.s=R.a+R.b; }
  else if(mo===1){ R.k=Math.floor(n/3); R.r=n%3; R.sq=n*n; R.rem=R.sq%3; }
  else if(mo===2){ R.v=n*n+n+41; R.pr=isP(R.v); R.f=fac(R.v); let f=0; while(isP(f*f+f+41)) f++; R.first=f; }
  else if(mo===3){ R.q=Math.max(1,n); R.p=Math.round(R.q*Math.SQRT2); R.d=R.p*R.p-2*R.q*R.q; }
  else if(mo===4){ R.k=clamp(n,1,8); R.ps=PR.slice(0,R.k); R.N=R.ps.reduce((a,b)=>a*b,1)+1; R.f=fac(R.N); }
  else if(mo===5){ R.sq=n*n; R.odd=n%2===1; }
  else if(mo===6){ R.m=Math.max(1,n); R.S=R.m*(R.m+1)/2; }
  else if(mo===7){ R.m=clamp(n,1,20); R.v=Math.pow(6,R.m)-1; R.q=R.v/5; }
  else { R.m=clamp(n,1,20); R.a=Math.pow(2,R.m); R.b=R.a-1; }
  return R; },
vals(p,r,ex){ const mo=r.mo;
  if(mo===0) return [['n',String(r.n)],['2n + 1, 2n + 3',r.a+', '+r.b],[tx('v.sum'),r.s+' = 4 × '+(r.n+1)]];
  if(mo===1) return [['n',r.n+' = 3 × '+r.k+' + '+r.r],['n²',String(r.sq)],[tx('v.rem'),String(r.rem)]];
  if(mo===2) return [['n',String(r.n)],['n² + n + 41',String(r.v)],[tx('v.prime'),r.pr?tx('w.yes'):tx('w.no')+' ('+r.f.join(' × ')+')'],[tx('v.first'),'n = '+r.first]];
  if(mo===3) return [['q',String(r.q)],['p ≈ q√2',String(r.p)],['p² − 2q²',String(r.d)]];
  if(mo===4) return [['k',String(r.k)],['N = '+r.ps.join(' × ')+' + 1',String(r.N)],[tx('v.fac'),r.f.join(' × ')]];
  if(mo===5) return [['n',String(r.n)],['n²',String(r.sq)],[tx('v.par'),tx(r.odd?'w.odd':'w.even')]];
  if(mo===6) return [['n',String(r.m)],['1 + 2 + … + n',String(r.S)],['n(n + 1) ÷ 2',String(r.S)]];
  if(mo===7) return [['n',String(r.m)],['6ⁿ − 1',String(r.v)],['÷ 5',String(r.q)]];
  return [['n',String(r.m)],['2ⁿ',String(r.a)],['2ⁿ − 1',String(r.b)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const mo=r.mo, n=r.n, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const L=[
    ()=>[S('m0a',{a:r.a,b:r.b}),S('m0b'),S('m0c',{a:r.a,b:r.b,s:r.s,n1:n+1})],
    ()=>[S('m1a'),S('m1b'),S('m1c',{n,r:r.r,sq:r.sq,rem:r.rem})],
    ()=>[S('m2a'),S('m2b'),r.pr?S('m2p',{n,v:r.v,f1:r.first-1}):S('m2n',{n,v:r.v,f:r.f.join(' × '),first:r.first})],
    ()=>[S('m3a'),S('m3b'),S('m3c',{q:r.q,p:r.p,d:r.d})],
    ()=>[S('m4a'),S('m4b'),S('m4c',{k:r.k,N:r.N,f:r.f.join(' × ')})],
    ()=>[S('m5a'),S('m5b'),S(r.odd?'m5odd':'m5even',{n,sq:r.sq})],
    ()=>[S('m6a',{m:r.m}),S('m6b'),S('m6c',{m:r.m,S:r.S,m1:r.m+1})],
    ()=>[S('m7a'),S('m7b'),S('m7c',{m:r.m,v:fmt(r.v),q:fmt(r.q)})],
    ()=>[S('m8a'),S('m8b'),S('m8c',{m:r.m,a:fmt(r.a),b:fmt(r.b)})]][mo]();
  out.push(...L);
  out.push(S(mo===2?'tryBreak':'try'));
  return out; },
talk(p,r,ex){ const k=MK[r.mo], o={n:r.n,a:r.a,b:r.b,s:r.s,m:r.n+1,r:r.r,sq:r.sq,rem:r.rem,v:r.v,f:r.f?r.f.join(' × '):'',first:r.first,q:r.q,p:r.p,d:r.d,k:r.k,N:r.N,S:r.S,M:r.m};
  return [tx('t1.'+k+(r.mo===2?(r.pr?'p':'c'):r.mo===5?(r.odd?'o':'e'):''),o),tx('t2.'+k,o),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, mo=r.mo, ph=fin?1:clamp((t%8)/5,0,1);
  label(c,{street:'🏘️',tiles:'🧱',euler:'🧮',square:'◻️',crypto:'🔐',stairs:'🪜',hanoi:'🗼'}[ex.id]+' '+tx('c.m.'+MK[mo]),220,30,THEME.gold,17);
  c.font='800 18px '+CF; c.textBaseline='middle';
  if(mo===0){ // two consecutive odd numbers as pairs of dots; the two spare dots join into a pair
    const cols=r.n+1, cw=Math.min(30,820/(cols+1)), rad=Math.max(3,cw*0.3), X0=70;
    [[r.a,140],[r.b,300]].forEach(([v,y0],row)=>{ const pairs=(v-1)/2; for(let j=0;j<pairs;j++){ c.fillStyle=row?THEME.vel:THEME.good; for(let d=0;d<2;d++){ c.beginPath(); c.arc(X0+j*cw,y0+d*cw,rad,0,7); c.fill(); } }
      label(c,String(v)+' = 2 × '+pairs+' + 1',X0+260,y0-40,THEME.ink,15); });
    const sx=X0+(r.n+1)*cw, yA=140+(1-ph)*0, yB=300-ph*(300-140-cw);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(sx,yA,rad,0,7); c.fill(); c.beginPath(); c.arc(sx,yB,rad,0,7); c.fill();
    readout(c,['(2n + 1) + (2n + 3)','= 4n + 4 = 4(n + 1)',`${r.a} + ${r.b} = ${r.s} = 4 × ${r.n+1}`],560,380);
  } else if(mo===1){ const cards=[['n = 3k','n² = 9k²','= 3(3k²) + 0'],['n = 3k + 1','n² = 9k² + 6k + 1','= 3(3k² + 2k) + 1'],['n = 3k + 2','n² = 9k² + 12k + 4','= 3(3k² + 4k + 1) + 1']];
    const hl=fin?r.r:Math.floor(t*0.8)%3;
    cards.forEach((cd,j)=>{ const x=40+j*300, y=80; c.fillStyle=j===hl?'rgba(255,201,77,0.25)':THEME.panel; rr(c,x,y,280,170,14); c.fill(); c.strokeStyle=j===r.r?THEME.gold:THEME.muted; c.lineWidth=j===r.r?4:2; rr(c,x,y,280,170,14); c.stroke();
      c.textAlign='left'; label(c,tx('c.case')+' '+(j+1),x+60,y+24,THEME.ink,14); cd.forEach((s,i)=>{ c.fillStyle=i===0?THEME.gold:THEME.ink; c.font='800 17px '+CF; c.fillText(s,x+16,y+62+i*34,250); }); });
    const X=v=>60+v*28; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),340); c.lineTo(X(30),340); c.stroke();
    for(let v=0;v<=30;v++){ const rm=(v*v)%3; c.fillStyle=rm===0?THEME.vel:THEME.good; c.beginPath(); c.arc(X(v),340,v===r.n?10:6,0,7); c.fill(); if(v%5===0){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(String(v),X(v),362); } }
    label(c,'n² ÷ 3 → '+tx('c.rem')+' 0 / 1, '+tx('c.never')+' 2',300,400,THEME.ink,15);
    readout(c,[`n = ${r.n} = 3 × ${r.k} + ${r.r}`,`n² = ${r.sq} = 3 × ${Math.floor(r.sq/3)} + ${r.rem}`],560,420);
  } else if(mo===2){ const scan=fin?r.n:Math.min(r.n,Math.floor((t%9)*8));
    for(let v=0;v<=45;v++){ const col=v%10, row=Math.floor(v/10), x=30+col*90, y=70+row*76, val=v*v+v+41, pr=isP(val), on=v<=scan;
      c.fillStyle=on?(pr?'rgba(61,220,151,0.35)':'rgba(255,95,168,0.55)'):THEME.panel; rr(c,x,y,82,64,10); c.fill(); if(v===r.n){ c.strokeStyle=THEME.gold; c.lineWidth=4; rr(c,x,y,82,64,10); c.stroke(); }
      c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText('n = '+v,x+6,y+14); c.fillStyle=THEME.ink; c.font='800 17px '+CF; c.fillText(String(val),x+8,y+40); }
    label(c,r.pr?`${r.v}: ${tx('c.prime')}`:`${r.v} = ${r.f.join(' × ')}`,700,30,r.pr?THEME.good:THEME.force,16);
  } else if(mo===3){ const steps=['√2 = p ÷ q  ('+tx('c.lowest')+')','2q² = p²  ⇒  p '+tx('c.even')+', p = 2m','2q² = 4m²  ⇒  q² = 2m²  ⇒  q '+tx('c.even'),'p, q '+tx('c.both')+'  ⇒  '+tx('c.contra')];
    const show=fin?4:Math.min(4,1+Math.floor((t%10)/2));
    steps.slice(0,show).forEach((s,j)=>{ c.fillStyle=j===3?THEME.force:THEME.ink; c.font='800 20px '+CF; c.textAlign='left'; c.fillText(s,40,100+j*56,540); });
    const s0=170, x0=640, y0=110; c.strokeStyle=THEME.vel; c.lineWidth=4; c.strokeRect(x0,y0,s0,s0); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(x0,y0+s0); c.lineTo(x0+s0,y0); c.stroke();
    label(c,'1',x0+s0/2,y0+s0+16,THEME.vel,14); label(c,'√2',x0+s0/2+16,y0+s0/2-14,THEME.gold,16);
    const rows=[]; for(let q=Math.max(1,r.q-2);q<=r.q+2;q++){ const pp=Math.round(q*Math.SQRT2); rows.push(`q = ${q}: p = ${pp}, p² = ${pp*pp}, 2q² = ${2*q*q}`); }
    readout(c,rows,560,330);
  } else if(mo===4){ const ps=r.ps, bw=Math.min(90,700/ps.length);
    ps.forEach((v,j)=>{ const x=40+j*(bw+12); c.fillStyle=THEME.vel; rr(c,x,90,bw,56,10); c.fill(); c.fillStyle='#fff'; c.textAlign='center'; c.font='800 22px '+CF; c.fillText(String(v),x+bw/2,118); if(j<ps.length-1){ c.fillStyle=THEME.ink; c.fillText('×',x+bw+6,118); } });
    const shN=fin||ph>0.3, shF=fin||ph>0.7; c.textAlign='left';
    if(shN) label(c,'N = '+ps.join(' × ')+' + 1 = '+r.N,330,190,THEME.gold,18);
    if(shF){ label(c,'N = '+r.f.join(' × '),330,240,THEME.good,18); r.f.forEach((v,j)=>{ label(c,v+' ∉ ('+ps.join(', ')+')',150+j*260,300,THEME.force,16); }); }
    readout(c,[tx('c.assume'),'N ÷ pᵢ → '+tx('c.rem')+' 1',tx('c.newp')],40,340);
  } else if(mo===5){ const st=[[tx('c.st1'),THEME.vel],[tx('c.st2'),THEME.good]];
    st.forEach(([s,col],j)=>{ const y=90+j*120; c.fillStyle=THEME.panel; rr(c,60,y,620,80,14); c.fill(); c.strokeStyle=col; c.lineWidth=3; rr(c,60,y,620,80,14); c.stroke(); c.fillStyle=THEME.ink; c.font='800 22px '+CF; c.textAlign='center'; c.fillText(s,370,y+40,600); });
    label(c,'⇕ ≡',370,190,THEME.gold,22);
    for(let v=1;v<=Math.max(12,Math.min(45,r.n));v++){ if(v>24) break; const x=40+(v-1)*37, y=390, od=v%2===1; c.fillStyle=od?THEME.good:THEME.vel; c.globalAlpha=v===r.n?1:0.55; rr(c,x,y,32,32,6); c.fill(); c.globalAlpha=1; c.fillStyle='#fff'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(String(v),x+16,y+16); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText(String(v*v),x+16,y+48); }
    readout(c,['(2k + 1)² = 4k² + 4k + 1',`n = ${r.n}: n² = ${r.sq} (${tx(r.odd?'w.odd':'w.even')})`],700,90);
  } else if(mo===6){ const m=r.m, s=Math.min(18,300/(m+1)), X0=80, Y0=470;
    for(let i=1;i<=m;i++) for(let j=0;j<i;j++){ c.fillStyle=THEME.vel; c.fillRect(X0+(i-1)*s,Y0-(j+1)*s,s-1,s-1); }
    const off=(1-ph)*200; for(let i=1;i<=m;i++) for(let j=0;j<=m-i;j++){ c.fillStyle=THEME.gold; c.globalAlpha=0.85; c.fillRect(X0+(i-1)*s,Y0-(m+1)*s+j*s-off,s-1,s-1); c.globalAlpha=1; }
    label(c,'n × (n + 1) = '+m+' × '+(m+1),X0+Math.max(120,m*s/2),Y0+20,THEME.ink,14);
    const nd=Math.min(m,14), fall=fin?nd:Math.floor((t%8)*3); for(let j=0;j<nd;j++){ const x=560+j*26, a=j<fall?0.7:0; c.save(); c.translate(x,360); c.rotate(a); c.fillStyle=j===0?THEME.good:THEME.force; c.fillRect(-6,-60,12,60); c.restore(); }
    label(c,tx('c.base'),570,390,THEME.good,13); label(c,'k ⇒ k + 1',760,390,THEME.force,13);
    readout(c,['1 + 2 + … + k = k(k + 1) ÷ 2','+ (k + 1) = (k + 1)(k + 2) ÷ 2',`n = ${m}: ${r.S}`],560,90);
  } else if(mo===7){ const rows=[]; for(let k=1;k<=Math.min(r.m,7);k++){ const v=Math.pow(6,k)-1; rows.push(`6${sup(k)} − 1 = ${v} = 5 × ${v/5}`); }
    if(r.m>7) rows.push(`6${sup(r.m)} − 1 = ${r.v} = 5 × ${r.q}`);
    const sh=fin?rows.length:Math.min(rows.length,1+Math.floor(t%8)); readout(c,rows.slice(0,sh),40,70);
    readout(c,['6ᵏ⁺¹ − 1 = 6·6ᵏ − 1','= 6(6ᵏ − 1) + 5','= 6 × 5j + 5 = 5(6j + 1)'],560,90);
    label(c,tx('c.base')+': 6 − 1 = 5',700,300,THEME.good,16); label(c,'k ⇒ k + 1 ✓',700,340,THEME.force,16);
  } else { const d=Math.min(r.m,8), pegs=[220,440,660]; c.fillStyle=THEME.muted; c.fillRect(100,440,680,12); pegs.forEach(x=>c.fillRect(x-4,250,8,190));
    const moved=fin?0:Math.floor(t%6>3?1:0); for(let j=0;j<d;j++){ const w=150-j*(120/d), x=pegs[moved&&j===d-1?1:0]; c.fillStyle=['#ff5fa8','#ffb347','#ffc94d','#3ddc97','#39d0ff','#8a7dff','#ff7a7a','#9be15d'][j]; rr(c,x-w/2,422-j*20,w,18,6); c.fill(); }
    readout(c,['A = [2 1; 0 1]',`A${sup(r.m)} = [${r.a}  ${r.b}; 0  1]`,`hₙ₊₁ = 2hₙ + 1 ⇒ h${String(r.m).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d])} = ${r.b}`],560,70);
    label(c,tx('c.moves')+' = 2ⁿ − 1 = '+r.b,440,480,THEME.gold,16); }
  c.restore(); },
problems(p,r,ex){ const mo=r.mo, n=r.n; let cur;
  if(mo===0) cur={from:true,q:tx('q1.ded',{a:r.a,b:r.b}),steps:['(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)',`n = ${n}: ${r.a} + ${r.b} = ${r.s} = 4 × ${n+1}`],ans:'4(n + 1)'};
  else if(mo===1) cur={from:true,q:tx('q1.exh',{n}),steps:[`${n} = 3 × ${r.k} + ${r.r}`,['n² = 3(3k²) + 0','n² = 3(3k² + 2k) + 1','n² = 3(3k² + 4k + 1) + 1'][r.r]],ans:`${r.sq} = 3 × ${Math.floor(r.sq/3)} + ${r.rem}`};
  else if(mo===2) cur={from:true,q:tx('q1.cex',{n}),steps:[`${n}² + ${n} + 41 = ${r.v}`,r.pr?tx('s.prime',{v:r.v}):`${r.v} = ${r.f.join(' × ')}`],ans:r.pr?tx('w.yes'):tx('w.no')};
  else if(mo===3) cur={from:true,q:tx('q1.sqrt',{q:r.q}),steps:[`${r.q}√2 ≈ ${fmt(r.q*Math.SQRT2,4)} ⇒ p = ${r.p}`,`p² = ${r.p*r.p},  2q² = ${2*r.q*r.q}`],ans:`p² − 2q² = ${r.d} ≠ 0`};
  else if(mo===4) cur={from:true,q:tx('q1.prm',{k:r.k}),steps:[`N = ${r.ps.join(' × ')} + 1 = ${r.N}`,`${r.N} = ${r.f.join(' × ')}`],ans:String(r.f[0])};
  else if(mo===5) cur={from:true,q:tx('q1.ctr',{n}),steps:[tx('c.st2'),'(2k + 1)² = 2(2k² + 2k) + 1',`${n}² = ${r.sq}`],ans:tx(r.odd?'w.odd':'w.even')};
  else if(mo===6) cur={from:true,q:tx('q1.sum',{n:r.m}),steps:['n = 1: 1 = 1 × 2 ÷ 2 ✓','k(k + 1) ÷ 2 + (k + 1) = (k + 1)(k + 2) ÷ 2',`${r.m} × ${r.m+1} ÷ 2 = ${r.S}`],ans:String(r.S)};
  else if(mo===7) cur={from:true,q:tx('q1.div',{n:r.m}),steps:['n = 1: 6 − 1 = 5 ✓','6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5',`6${sup(r.m)} − 1 = ${r.v} = 5 × ${r.q}`],ans:`5 × ${r.q}`};
  else cur={from:true,q:tx('q1.mat',{n:r.m}),steps:['n = 1: A¹ = [2 1; 0 1] ✓','Aᵏ⁺¹ = Aᵏ·A = [2ᵏ⁺¹  2·(2ᵏ − 1) + 1; 0  1] = [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0  1]'],ans:`[${r.a}  ${r.b}; 0  1]`};
  const C=pick([['n² − n + 11',x=>x*x-x+11],['n² + n + 17',x=>x*x+x+17],['n² − n + 41',x=>x*x-x+41],['2n² + 29',x=>2*x*x+29]]);
  let f2=0; while(isP(C[1](f2))) f2++; const v2=C[1](f2);
  const q2={q:tx('q2',{e:C[0]}),steps:[tx('s.try'),`n = ${f2}: ${v2} = ${fac(v2).join(' × ')}`],ans:'n = '+f2};
  const k3=pick([3,5,7,11]);
  const q3={q:tx('q3',{p:k3}),steps:[`√${k3} = a ÷ b (${tx('c.lowest')}) ⇒ a² = ${k3}b²`,`${k3} | a² ⇒ ${k3} | a ⇒ a = ${k3}c ⇒ b² = ${k3}c² ⇒ ${k3} | b`,tx('s.contr',{p:k3})],ans:tx('a.irr',{p:k3})};
  const n4=pick([5,8,12,20]), F4=pick([['1 + 3 + 5 + … + (2n − 1) = n²',x=>x*x,'k² + (2k + 1) = (k + 1)²'],['1² + 2² + … + n² = n(n + 1)(2n + 1) ÷ 6',x=>x*(x+1)*(2*x+1)/6,'k(k + 1)(2k + 1) ÷ 6 + (k + 1)² = (k + 1)(k + 2)(2k + 3) ÷ 6']]);
  const q4={q:tx('q4',{e:F4[0],n:n4}),steps:['n = 1 ✓',F4[2],`n = ${n4}: ${F4[1](n4)}`],ans:String(F4[1](n4))};
  const a5=pick([3,4,7,9]), n5=pick([3,4,5]), v5=Math.pow(a5,n5)-1;
  const q5={q:tx('q5',{a:a5,d:a5-1,n:n5}),steps:[`n = 1: ${a5} − 1 = ${a5-1} ✓`,`${a5}ᵏ⁺¹ − 1 = ${a5}(${a5}ᵏ − 1) + ${a5-1}`,`${a5}${sup(n5)} − 1 = ${v5} = ${a5-1} × ${v5/(a5-1)}`],ans:`${v5} = ${a5-1} × ${v5/(a5-1)}`};
  const n6=pick([13,22,37,58]);
  const q6={q:tx('q6',{n:n6}),steps:['n = 4k: n² = 4(4k²) + 0;  n = 4k ± 1: n² = 4(4k² ± 2k) + 1;  n = 4k + 2: n² = 4(4k² + 4k + 1) + 0',`${n6}² = ${n6*n6} = 4 × ${Math.floor(n6*n6/4)} + ${(n6*n6)%4}`],ans:String((n6*n6)%4)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const m=x.raw.match(/\bn\s*=\s*(\d+)/i)||x.raw.match(/(?:first|primeros|पहले|మొదటి|முதல்|ಮೊದಲ)\s*(\d+)/i)||x.raw.match(/(\d+)\s*(?:primes|primos|अभाज्य|ప్రధాన|பகா|ಅವಿಭಾಜ್ಯ)/i);
  if(m){ setP('n',+m[1],'n = '+m[1]); nums.forEach(u=>{ if(u.v===+m[1]) u.kind='used'; }); }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","proof by deduction: two neighbouring odd house numbers on a street add to a multiple of 4, n = 6","street",{"md":MD[0],"n":6}],
  ["en","proof by exhaustion with square floor tiles: n² divided by 3 never leaves remainder 2, n = 17","tiles",{"md":MD[1],"n":17}],
  ["en","disproof by counterexample: is euler's prime formula n² + n + 41 always prime? n = 40","euler",{"md":MD[2],"n":40}],
  ["en","proof by contradiction that √2 is irrational, the diagonal of a square tile, n = 12","square",{"md":MD[3],"n":12}],
  ["en","proof that there are infinitely many primes, internet security, first 6 primes","crypto",{"md":MD[4],"n":6}],
  ["en","proof by induction: stairs of blocks 1 + 2 + ... + n = n(n + 1)/2, n = 10","stairs",{"md":MD[6],"n":10}],
  ["en","proof by induction for matrix powers: tower of hanoi moves, n = 5","hanoi",{"md":MD[8],"n":5}],
  ["es","demostración por inducción: escalera de bloques 1 + 2 + ... + n, n = 8","stairs",{"md":MD[6],"n":8}],
  ["es","demostración por contradicción: √2 es irracional, diagonal de una baldosa cuadrada, n = 7","square",{"md":MD[3],"n":7}],
  ["hi","गणितीय आगमन से प्रमाण: सीढ़ी 1 + 2 + ... + n, n = 12","stairs",{"md":MD[6],"n":12}],
  ["hi","प्रत्युदाहरण से खंडन: ऑयलर का सूत्र n² + n + 41, n = 41","euler",{"md":MD[2],"n":41}],
  ["te","విరోధాభాసం ద్వారా నిరూపణ: అనంతమైన ప్రధాన సంఖ్యలు, అంతర్జాల భద్రత, మొదటి 5 ప్రధాన సంఖ్యలు","crypto",{"md":MD[4],"n":5}],
  ["te","గణితానుగమనం: హనోయ్ గోపురం కదలికలు, n = 6","hanoi",{"md":MD[8],"n":6}],
  ["ta","முரண்பாட்டு நிரூபணம்: √2 விகிதமுறா எண், சதுர ஓடு மூலைவிட்டம், n = 10","square",{"md":MD[3],"n":10}],
  ["ta","கணிதத் தொகுத்தறிதல் நிரூபணம்: ஹனோய் கோபுரம், n = 4","hanoi",{"md":MD[8],"n":4}],
  ["kn","ನಿಗಮನ ಸಾಧನೆ: ಬೀದಿಯ ಪಕ್ಕದ ಬೆಸ ಮನೆ ಸಂಖ್ಯೆಗಳು, n = 9","street",{"md":MD[0],"n":9}],
  ["kn","ಪ್ರಕರಣ ಪರಿಶೀಲನೆ ಸಾಧನೆ: ಚೌಕ ನೆಲಹಾಸು, n = 20","tiles",{"md":MD[1],"n":20}]
],
i18n:{
 en:{
   "sw.m0a":"Odd house numbers next to each other, like {a} and {b}: is their sum always a multiple of 4?","sw.m0b":"<b>Deduction</b>: start from facts everyone agrees on and follow the steps. Any two neighbouring odd numbers are 2n + 1 and 2n + 3.","sw.m0c":"Their sum is 4n + 4 = 4 × (n + 1), so it is <b>always</b> a multiple of 4. Check: {a} + {b} = {s} = 4 × {n1}.","sw.m1a":"Can a square number leave remainder 2 when divided by 3?","sw.m1b":"<b>Proof by exhaustion</b>: split into every possible case and check each one. Every number leaves remainder 0, 1 or 2 when divided by 3.","sw.m1c":"Here n = {n} leaves remainder {r}, and n × n = {sq} leaves remainder <b>{rem}</b>. All three cases give 0 or 1, never 2.","sw.m2a":"Euler noticed n² + n + 41 gives primes again and again. Is it always prime?","sw.m2b":"<b>Counterexample</b>: one single case where a claim fails proves the claim false, however many cases worked.","sw.m2p":"n = {n}: {v} is prime. It works up to n = {f1}, but that is not a proof!","sw.m2n":"n = {n}: {v} = {f}, <b>not prime</b>. So \"always prime\" is false. The first failure is n = {first}.","sw.m3a":"Is the diagonal of a 1-by-1 square, √2, a fraction p ÷ q?","sw.m3b":"<b>Proof by contradiction</b>: assume the opposite and show it leads to nonsense.","sw.m3c":"If √2 = p ÷ q then p × p = 2 × q × q exactly. With q = {q}, the closest p is {p}, and p² − 2q² = {d}: never 0. (The full proof shows it can never be 0.)","sw.m4a":"Online security needs huge primes. Do primes ever run out?","sw.m4b":"<b>Proof by contradiction</b>: suppose there were only a few primes, then build a number they cannot divide.","sw.m4c":"Multiply the first {k} primes and add 1: N = <b>{N}</b>. Each of those primes leaves remainder 1, so N's prime factors ({f}) are new. Primes never run out.","sw.m5a":"If n × n is even, must n be even?","sw.m5b":"<b>Contrapositive</b>: \"if P then Q\" means the same as \"if not Q then not P\". So show: if n is odd, n × n is odd.","sw.m5odd":"n = {n}: n × n = {sq}, which is odd, as promised.","sw.m5even":"n = {n}: n × n = {sq}, which is even, and n is even too.","sw.m6a":"A staircase of blocks: 1 + 2 + … + {m}. Is the total always n × (n + 1) ÷ 2?","sw.m6b":"<b>Induction</b>, like dominoes: show the first case is true, and that each true case makes the next one true. Then all fall.","sw.m6c":"1 + 2 + … + {m} = <b>{S}</b>, and {m} × {m1} ÷ 2 = {S}. Adding the next step, {m1}, keeps the rule true.","sw.m7a":"Is 6ⁿ − 1 always a multiple of 5?","sw.m7b":"<b>Induction</b>: true for n = 1 (6 − 1 = 5); and if it is true for one n, multiplying by 6 keeps it true for the next.","sw.m7c":"n = {m}: 6ⁿ − 1 = {v} = 5 × {q}.","sw.m8a":"The Tower of Hanoi grows like powers of 2. A matrix rule says Aⁿ has 2ⁿ and 2ⁿ − 1 in its top row.","sw.m8b":"<b>Induction</b>: check n = 1, then show that multiplying by A once more keeps the pattern.","sw.m8c":"n = {m}: 2ⁿ = {a} and 2ⁿ − 1 = <b>{b}</b> (the Hanoi moves for {m} disks).","sw.try":"Try it: change n and check the pattern still holds.","sw.tryBreak":"Try it: change n and check the pattern still holds (or find where it breaks).",
  "name":"Proof Methods: Deduction, Contradiction and Induction",
  "fsub":"deduce step by step, check every case, find one counterexample, assume the opposite, or climb from n = 1 to every n",
  "idea":"A proof shows a statement is true in every case, not just the ones you tried. Deduction chains facts; exhaustion checks a finite list of cases; one counterexample disproves a claim; contradiction assumes the opposite and reaches nonsense; the contrapositive proves ‘not Q ⇒ not P’; induction proves P(1) and P(k) ⇒ P(k + 1).",
  "p.md":"method","p.n":"n",
  "ex.street":"🏘️ Odd house numbers on a street (deduction)","ex.tiles":"🧱 Square tiles and remainders (exhaustion)","ex.euler":"🧮 Euler's prime formula (counterexample)","ex.square":"◻️ Diagonal of a square: √2 (contradiction)","ex.crypto":"🔐 Endless primes for security (contradiction)","ex.stairs":"🪜 Stairs of blocks: 1 + 2 + … + n (induction)","ex.hanoi":"🗼 Tower of Hanoi: matrix powers (induction)",
  "v.sum":"sum","v.rem":"remainder of n² ÷ 3","v.prime":"prime?","v.first":"first failure","v.fac":"prime factors","v.par":"n² is",
  "w.yes":"yes, prime","w.no":"no","w.odd":"odd","w.even":"even",
  "c.m.ded":"deduction","c.m.exh":"proof by exhaustion","c.m.cex":"counterexample","c.m.sqrt":"proof by contradiction","c.m.prm":"infinitely many primes","c.m.ctr":"contrapositive","c.m.sum":"induction: sums","c.m.div":"induction: divisibility","c.m.mat":"induction: matrix powers",
  "c.case":"case","c.rem":"remainder","c.never":"never","c.prime":"prime","c.lowest":"lowest terms","c.even":"even","c.both":"both even","c.contra":"contradiction!","c.assume":"assume p₁ … pₖ are all the primes","c.newp":"so a new prime exists","c.st1":"if n² is even, then n is even","c.st2":"if n is odd, then n² is odd","c.base":"base case","c.moves":"moves",
  "t1.ded":"{a} + {b} = {s} = 4 × {m}: the two odd numbers 2n + 1 and 2n + 3 always add to 4(n + 1).","t2.ded":"Deduction uses algebra that works for every n at once, so the check for n = {n} is an example, not the proof.",
  "t1.exh":"Every whole number is 3k, 3k + 1 or 3k + 2. Here n = {n} is in case {r}, and n² = {sq} leaves remainder {rem}.","t2.exh":"Exhaustion works because the cases cover everything: three algebra checks prove it for infinitely many numbers.",
  "t1.cexp":"n = {n}: n² + n + 41 = {v} is prime. It works for n = 0 to {first} − 1 — but that is not a proof!","t1.cexc":"n = {n}: n² + n + 41 = {v} = {f}, not prime. One counterexample disproves ‘always prime’. The first one is n = {first}.","t2.cex":"Forty true cases prove nothing; one false case is enough to disprove a ‘for all’ claim.",
  "t1.sqrt":"With q = {q}, the nearest p is {p}, and p² − 2q² = {d}, never 0: no fraction squares to exactly 2.","t2.sqrt":"Contradiction: assume √2 = p ÷ q in lowest terms; then p and q are both even, which contradicts ‘lowest terms’.",
  "t1.prm":"Multiply the first {k} primes and add 1: N = {N}. Dividing N by any of them leaves remainder 1.","t2.prm":"So N is prime or has a prime factor not in the list ({f}). Any finite list of primes is incomplete: there are infinitely many.",
  "t1.ctro":"n = {n} is odd and n² = {sq} is odd, as the contrapositive says.","t1.ctre":"n = {n} is even and n² = {sq} is even.","t2.ctr":"‘If P then Q’ is equivalent to ‘if not Q then not P’. Proving ‘n odd ⇒ n² odd’ is easier and proves ‘n² even ⇒ n even’.",
  "t1.sum":"1 + 2 + … + {M} = {S} = {M} × ({M} + 1) ÷ 2. Two staircases make an n × (n + 1) rectangle.","t2.sum":"Induction: show the base case n = 1, then show that if it holds for k, adding k + 1 keeps it true. Like dominoes, every case falls.",
  "t1.div":"6ⁿ − 1 for n = {M} is {v}, a multiple of 5.","t2.div":"Inductive step: 6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5. If 6ᵏ − 1 is a multiple of 5, so is the whole right side.",
  "t1.mat":"Aⁿ for n = {M} has top row 2ⁿ = {a} and 2ⁿ − 1 = {b}.","t2.mat":"Multiply Aᵏ by A once: the pattern [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0 1] appears, so induction proves the formula for every n.",
  "t3":"Ask: is this a proof for every case, or only evidence from a few cases? Which method fits best, and why?",
  "t4.street":"House numbers on one side of a street are consecutive odd numbers, so two neighbours always add to a multiple of 4.",
  "t4.tiles":"Remainder checks like this are how puzzle setters and computers rule out impossible answers quickly.",
  "t4.euler":"Euler's formula gives primes for n = 0 to 39 and fails at n = 40: patterns can fool you.",
  "t4.square":"The diagonal of a 1 m square tile is √2 m: no ruler marked in fractions can measure it exactly.",
  "t4.crypto":"Online security keys use huge primes; Euclid's proof guarantees we never run out of them.",
  "t4.stairs":"Builders and game designers use 1 + 2 + … + n to count blocks in a staircase or a triangle of cans.",
  "t4.hanoi":"The Tower of Hanoi with n discs needs 2ⁿ − 1 moves: the matrix power proves it for every n.",
  "q1.ded":"On the board: prove that consecutive odd numbers such as {a} and {b} always add to a multiple of 4.",
  "q1.exh":"On the board: for n = {n}, find which case (3k, 3k + 1 or 3k + 2) it is and the remainder of n² ÷ 3.",
  "q1.cex":"On the board: is n² + n + 41 prime when n = {n}?",
  "q1.sqrt":"On the board: q = {q}. Find the whole number p nearest to q√2 and show p² ≠ 2q².",
  "q1.prm":"On the board: multiply the first {k} primes and add 1. Find the smallest prime factor of the result.",
  "q1.ctr":"On the board: state the contrapositive of ‘if n² is even, then n is even’ and use it for n = {n}. Is n² odd or even?",
  "q1.sum":"On the board: prove by induction that 1 + 2 + … + n = n(n + 1) ÷ 2, then find the sum for n = {n}.",
  "q1.div":"On the board: prove by induction that 6ⁿ − 1 is divisible by 5, and check n = {n}.",
  "q1.mat":"On the board: A = [2 1; 0 1]. Prove by induction that Aⁿ = [2ⁿ  2ⁿ − 1; 0 1] and write Aⁿ for n = {n}.",
  "q2":"Disprove: ‘{e} is prime for every whole number n ≥ 0’. Find the smallest counterexample.",
  "q3":"Prove by contradiction that √{p} is irrational.",
  "q4":"Prove by induction: {e}. Then find the value for n = {n}.",
  "q5":"Prove by induction that {a}ⁿ − 1 is divisible by {d} for all n ≥ 1, and check n = {n}.",
  "q6":"Prove by exhaustion that a square leaves remainder 0 or 1 when divided by 4. What is the remainder for {n}²?",
  "s.prime":"{v} has no factor up to its square root, so it is prime","s.try":"try n = 0, 1, 2, … until the value has a factor",
  "s.contr":"a and b are both multiples of {p}, contradicting lowest terms","a.irr":"√{p} is irrational"
 },
 es:{
   "sw.m0a":"Números de casa impares uno al lado del otro, como {a} y {b}: ¿su suma es siempre múltiplo de 4?","sw.m0b":"<b>Deducción</b>: parte de hechos en los que todos están de acuerdo y sigue los pasos. Dos impares vecinos cualesquiera son 2n + 1 y 2n + 3.","sw.m0c":"Su suma es 4n + 4 = 4 × (n + 1), así que es <b>siempre</b> múltiplo de 4. Comprobación: {a} + {b} = {s} = 4 × {n1}.","sw.m1a":"¿Puede un número al cuadrado dejar resto 2 al dividirlo entre 3?","sw.m1b":"<b>Demostración por agotamiento</b>: separa todos los casos posibles y comprueba cada uno. Todo número deja resto 0, 1 o 2 al dividirlo entre 3.","sw.m1c":"Aquí n = {n} deja resto {r}, y n × n = {sq} deja resto <b>{rem}</b>. Los tres casos dan 0 o 1, nunca 2.","sw.m2a":"Euler notó que n² + n + 41 da primos una y otra vez. ¿Es siempre primo?","sw.m2b":"<b>Contraejemplo</b>: un solo caso en que una afirmación falla demuestra que es falsa, por muchos casos que hayan funcionado.","sw.m2p":"n = {n}: {v} es primo. Funciona hasta n = {f1}, ¡pero eso no es una demostración!","sw.m2n":"n = {n}: {v} = {f}, <b>no es primo</b>. Así que \"siempre primo\" es falso. El primer fallo es n = {first}.","sw.m3a":"¿La diagonal de un cuadrado de 1 por 1, √2, es una fracción p ÷ q?","sw.m3b":"<b>Demostración por contradicción</b>: supón lo contrario y muestra que lleva a un disparate.","sw.m3c":"Si √2 = p ÷ q, entonces p × p = 2 × q × q exactamente. Con q = {q}, el p más cercano es {p}, y p² − 2q² = {d}: nunca 0. (La demostración completa muestra que nunca puede ser 0.)","sw.m4a":"La seguridad en internet necesita primos enormes. ¿Se acaban alguna vez los primos?","sw.m4b":"<b>Demostración por contradicción</b>: supón que solo hubiera unos pocos primos y construye un número que ellos no pueden dividir.","sw.m4c":"Multiplica los primeros {k} primos y suma 1: N = <b>{N}</b>. Cada uno de esos primos deja resto 1, así que los factores primos de N ({f}) son nuevos. Los primos nunca se acaban.","sw.m5a":"Si n × n es par, ¿tiene que ser n par?","sw.m5b":"<b>Contrarrecíproco</b>: \"si P entonces Q\" significa lo mismo que \"si no Q entonces no P\". Así que muestra: si n es impar, n × n es impar.","sw.m5odd":"n = {n}: n × n = {sq}, que es impar, como se prometió.","sw.m5even":"n = {n}: n × n = {sq}, que es par, y n también es par.","sw.m6a":"Una escalera de bloques: 1 + 2 + … + {m}. ¿El total es siempre n × (n + 1) ÷ 2?","sw.m6b":"<b>Inducción</b>, como fichas de dominó: muestra que el primer caso es cierto y que cada caso cierto hace cierto el siguiente. Entonces caen todas.","sw.m6c":"1 + 2 + … + {m} = <b>{S}</b>, y {m} × {m1} ÷ 2 = {S}. Al añadir el siguiente escalón, {m1}, la regla sigue siendo cierta.","sw.m7a":"¿Es 6ⁿ − 1 siempre múltiplo de 5?","sw.m7b":"<b>Inducción</b>: es cierto para n = 1 (6 − 1 = 5); y si es cierto para un n, multiplicar por 6 lo mantiene cierto para el siguiente.","sw.m7c":"n = {m}: 6ⁿ − 1 = {v} = 5 × {q}.","sw.m8a":"La Torre de Hanói crece como las potencias de 2. Una regla de matrices dice que Aⁿ tiene 2ⁿ y 2ⁿ − 1 en su fila de arriba.","sw.m8b":"<b>Inducción</b>: comprueba n = 1 y luego muestra que multiplicar por A una vez más mantiene el patrón.","sw.m8c":"n = {m}: 2ⁿ = {a} y 2ⁿ − 1 = <b>{b}</b> (los movimientos de Hanói para {m} discos).","sw.try":"Pruébalo: cambia n y comprueba que el patrón se sigue cumpliendo.","sw.tryBreak":"Pruébalo: cambia n y comprueba que el patrón se sigue cumpliendo (o encuentra dónde falla).",
  "name":"Métodos de demostración: deducción, contradicción e inducción",
  "fsub":"deduce paso a paso, revisa todos los casos, busca un contraejemplo, supón lo contrario o sube de n = 1 a todo n",
  "idea":"Una demostración prueba que un enunciado es cierto en todos los casos, no solo en los que probaste. La deducción encadena hechos; el agotamiento revisa una lista finita de casos; un contraejemplo refuta una afirmación; la contradicción supone lo contrario y llega a un absurdo; el contrarrecíproco prueba ‘no Q ⇒ no P’; la inducción prueba P(1) y P(k) ⇒ P(k + 1).",
  "p.md":"método","p.n":"n",
  "ex.street":"🏘️ Números impares de casas en una calle (deducción)","ex.tiles":"🧱 Baldosas cuadradas y restos (agotamiento)","ex.euler":"🧮 Fórmula de primos de Euler (contraejemplo)","ex.square":"◻️ Diagonal de un cuadrado: √2 (contradicción)","ex.crypto":"🔐 Primos sin fin para la seguridad (contradicción)","ex.stairs":"🪜 Escalera de bloques: 1 + 2 + … + n (inducción)","ex.hanoi":"🗼 Torre de Hanói: potencias de matrices (inducción)",
  "v.sum":"suma","v.rem":"resto de n² ÷ 3","v.prime":"¿primo?","v.first":"primer fallo","v.fac":"factores primos","v.par":"n² es",
  "w.yes":"sí, primo","w.no":"no","w.odd":"impar","w.even":"par",
  "c.m.ded":"deducción","c.m.exh":"demostración por agotamiento","c.m.cex":"contraejemplo","c.m.sqrt":"demostración por contradicción","c.m.prm":"infinitos números primos","c.m.ctr":"contrarrecíproco","c.m.sum":"inducción: sumas","c.m.div":"inducción: divisibilidad","c.m.mat":"inducción: potencias de matrices",
  "c.case":"caso","c.rem":"resto","c.never":"nunca","c.prime":"primo","c.lowest":"fracción irreducible","c.even":"par","c.both":"ambos pares","c.contra":"¡contradicción!","c.assume":"supón que p₁ … pₖ son todos los primos","c.newp":"entonces existe un primo nuevo","c.st1":"si n² es par, entonces n es par","c.st2":"si n es impar, entonces n² es impar","c.base":"caso base","c.moves":"movimientos",
  "t1.ded":"{a} + {b} = {s} = 4 × {m}: los impares 2n + 1 y 2n + 3 siempre suman 4(n + 1).","t2.ded":"La deducción usa álgebra válida para todo n a la vez; la comprobación con n = {n} es un ejemplo, no la demostración.",
  "t1.exh":"Todo número entero es 3k, 3k + 1 o 3k + 2. Aquí n = {n} está en el caso {r}, y n² = {sq} deja resto {rem}.","t2.exh":"El agotamiento funciona porque los casos lo cubren todo: tres comprobaciones algebraicas lo prueban para infinitos números.",
  "t1.cexp":"n = {n}: n² + n + 41 = {v} es primo. Funciona de n = 0 a {first} − 1, ¡pero eso no es una demostración!","t1.cexc":"n = {n}: n² + n + 41 = {v} = {f}, no es primo. Un contraejemplo refuta ‘siempre primo’. El primero es n = {first}.","t2.cex":"Cuarenta casos ciertos no prueban nada; un caso falso basta para refutar una afirmación ‘para todo’.",
  "t1.sqrt":"Con q = {q}, el p más cercano es {p}, y p² − 2q² = {d}, nunca 0: ninguna fracción al cuadrado da exactamente 2.","t2.sqrt":"Contradicción: supón √2 = p ÷ q irreducible; entonces p y q son ambos pares, lo que contradice que sea irreducible.",
  "t1.prm":"Multiplica los primeros {k} primos y suma 1: N = {N}. Al dividir N entre cualquiera de ellos queda resto 1.","t2.prm":"Así N es primo o tiene un factor primo fuera de la lista ({f}). Toda lista finita de primos está incompleta: hay infinitos.",
  "t1.ctro":"n = {n} es impar y n² = {sq} es impar, como dice el contrarrecíproco.","t1.ctre":"n = {n} es par y n² = {sq} es par.","t2.ctr":"‘Si P entonces Q’ equivale a ‘si no Q entonces no P’. Probar ‘n impar ⇒ n² impar’ es más fácil y prueba ‘n² par ⇒ n par’.",
  "t1.sum":"1 + 2 + … + {M} = {S} = {M} × ({M} + 1) ÷ 2. Dos escaleras forman un rectángulo n × (n + 1).","t2.sum":"Inducción: prueba el caso base n = 1 y luego que si vale para k, al sumar k + 1 sigue valiendo. Como fichas de dominó, caen todos los casos.",
  "t1.div":"6ⁿ − 1 para n = {M} es {v}, múltiplo de 5.","t2.div":"Paso inductivo: 6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5. Si 6ᵏ − 1 es múltiplo de 5, también lo es todo el lado derecho.",
  "t1.mat":"Aⁿ para n = {M} tiene fila superior 2ⁿ = {a} y 2ⁿ − 1 = {b}.","t2.mat":"Multiplica Aᵏ por A una vez: aparece el patrón [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0 1], así que la inducción prueba la fórmula para todo n.",
  "t3":"Pregunta: ¿es una demostración para todos los casos o solo una evidencia de unos pocos? ¿Qué método encaja mejor y por qué?",
  "t4.street":"Los números de un lado de la calle son impares consecutivos, así que dos vecinos siempre suman un múltiplo de 4.",
  "t4.tiles":"Comprobar restos así es como los autores de acertijos y las computadoras descartan rápido respuestas imposibles.",
  "t4.euler":"La fórmula de Euler da primos de n = 0 a 39 y falla en n = 40: los patrones pueden engañar.",
  "t4.square":"La diagonal de una baldosa cuadrada de 1 m mide √2 m: ninguna regla en fracciones la mide exactamente.",
  "t4.crypto":"Las claves de seguridad en internet usan primos enormes; la prueba de Euclides garantiza que nunca se acaban.",
  "t4.stairs":"Constructores y diseñadores de juegos usan 1 + 2 + … + n para contar bloques de una escalera o una pirámide de latas.",
  "t4.hanoi":"La torre de Hanói con n discos necesita 2ⁿ − 1 movimientos: la potencia de la matriz lo prueba para todo n.",
  "q1.ded":"En la pizarra: demuestra que impares consecutivos como {a} y {b} siempre suman un múltiplo de 4.",
  "q1.exh":"En la pizarra: para n = {n}, di en qué caso está (3k, 3k + 1 o 3k + 2) y el resto de n² ÷ 3.",
  "q1.cex":"En la pizarra: ¿es primo n² + n + 41 cuando n = {n}?",
  "q1.sqrt":"En la pizarra: q = {q}. Halla el entero p más cercano a q√2 y muestra que p² ≠ 2q².",
  "q1.prm":"En la pizarra: multiplica los primeros {k} primos y suma 1. Halla el menor factor primo del resultado.",
  "q1.ctr":"En la pizarra: enuncia el contrarrecíproco de ‘si n² es par, entonces n es par’ y úsalo con n = {n}. ¿n² es par o impar?",
  "q1.sum":"En la pizarra: demuestra por inducción que 1 + 2 + … + n = n(n + 1) ÷ 2 y halla la suma para n = {n}.",
  "q1.div":"En la pizarra: demuestra por inducción que 6ⁿ − 1 es divisible entre 5 y comprueba n = {n}.",
  "q1.mat":"En la pizarra: A = [2 1; 0 1]. Demuestra por inducción que Aⁿ = [2ⁿ  2ⁿ − 1; 0 1] y escribe Aⁿ para n = {n}.",
  "q2":"Refuta: ‘{e} es primo para todo entero n ≥ 0’. Halla el menor contraejemplo.",
  "q3":"Demuestra por contradicción que √{p} es irracional.",
  "q4":"Demuestra por inducción: {e}. Luego halla el valor para n = {n}.",
  "q5":"Demuestra por inducción que {a}ⁿ − 1 es divisible entre {d} para todo n ≥ 1 y comprueba n = {n}.",
  "q6":"Demuestra por agotamiento que un cuadrado deja resto 0 o 1 al dividir entre 4. ¿Qué resto deja {n}²?",
  "s.prime":"{v} no tiene divisores hasta su raíz cuadrada, así que es primo","s.try":"prueba n = 0, 1, 2, … hasta que el valor tenga un divisor",
  "s.contr":"a y b son ambos múltiplos de {p}, lo que contradice que la fracción sea irreducible","a.irr":"√{p} es irracional"
 },
 hi:{
   "sw.m0a":"पास-पास के विषम मकान नंबर, जैसे {a} और {b}: क्या उनका योग हमेशा 4 का गुणज होता है?","sw.m0b":"<b>निगमन</b>: उन तथ्यों से शुरू करो जिन पर सब सहमत हैं और कदम दर कदम चलो। कोई भी दो पड़ोसी विषम संख्याएँ 2n + 1 और 2n + 3 होती हैं।","sw.m0c":"उनका योग 4n + 4 = 4 × (n + 1) है, इसलिए वह <b>हमेशा</b> 4 का गुणज है। जाँच: {a} + {b} = {s} = 4 × {n1}।","sw.m1a":"क्या कोई वर्ग संख्या 3 से भाग देने पर शेषफल 2 दे सकती है?","sw.m1b":"<b>समाप्ति द्वारा प्रमाण</b>: हर संभव स्थिति अलग करो और हर एक जाँचो। हर संख्या 3 से भाग देने पर शेषफल 0, 1 या 2 देती है।","sw.m1c":"यहाँ n = {n} शेषफल {r} देता है, और n × n = {sq} शेषफल <b>{rem}</b> देता है। तीनों स्थितियाँ 0 या 1 देती हैं, कभी 2 नहीं।","sw.m2a":"ऑयलर ने देखा कि n² + n + 41 बार-बार अभाज्य संख्याएँ देता है। क्या यह हमेशा अभाज्य है?","sw.m2b":"<b>प्रत्युदाहरण</b>: एक ही स्थिति जहाँ दावा गलत हो, दावे को गलत साबित कर देती है, चाहे कितनी स्थितियाँ सही रही हों।","sw.m2p":"n = {n}: {v} अभाज्य है। यह n = {f1} तक चलता है, पर यह प्रमाण नहीं है!","sw.m2n":"n = {n}: {v} = {f}, <b>अभाज्य नहीं</b>। तो \"हमेशा अभाज्य\" गलत है। पहली विफलता n = {first} पर है।","sw.m3a":"क्या 1 × 1 वर्ग का विकर्ण, √2, एक भिन्न p ÷ q है?","sw.m3b":"<b>विरोधाभास द्वारा प्रमाण</b>: उलटा मान लो और दिखाओ कि वह बेतुकी बात तक ले जाता है।","sw.m3c":"यदि √2 = p ÷ q, तो p × p = 2 × q × q ठीक-ठीक। q = {q} के साथ सबसे पास का p {p} है, और p² − 2q² = {d}: कभी 0 नहीं। (पूरा प्रमाण दिखाता है कि यह कभी 0 नहीं हो सकता।)","sw.m4a":"ऑनलाइन सुरक्षा को बहुत बड़ी अभाज्य संख्याएँ चाहिए। क्या अभाज्य संख्याएँ कभी खत्म होती हैं?","sw.m4b":"<b>विरोधाभास द्वारा प्रमाण</b>: मान लो कि बस कुछ ही अभाज्य संख्याएँ हैं, फिर एक ऐसी संख्या बनाओ जिसे वे भाग न दे सकें।","sw.m4c":"पहली {k} अभाज्य संख्याओं को गुणा करो और 1 जोड़ो: N = <b>{N}</b>। उनमें से हर अभाज्य शेषफल 1 देती है, इसलिए N के अभाज्य गुणनखंड ({f}) नए हैं। अभाज्य संख्याएँ कभी खत्म नहीं होतीं।","sw.m5a":"यदि n × n सम है, तो क्या n सम होना ही चाहिए?","sw.m5b":"<b>प्रतिधनात्मक</b>: \"यदि P तो Q\" का वही अर्थ है जो \"यदि Q नहीं तो P नहीं\" का। तो दिखाओ: यदि n विषम है, तो n × n विषम है।","sw.m5odd":"n = {n}: n × n = {sq}, जो विषम है, जैसा वादा था।","sw.m5even":"n = {n}: n × n = {sq}, जो सम है, और n भी सम है।","sw.m6a":"ब्लॉकों की सीढ़ी: 1 + 2 + … + {m}। क्या कुल हमेशा n × (n + 1) ÷ 2 होता है?","sw.m6b":"<b>गणितीय आगमन</b>, डोमिनो की तरह: दिखाओ कि पहली स्थिति सही है, और हर सही स्थिति अगली को सही बनाती है। तब सब गिर जाते हैं।","sw.m6c":"1 + 2 + … + {m} = <b>{S}</b>, और {m} × {m1} ÷ 2 = {S}। अगली सीढ़ी, {m1}, जोड़ने पर भी नियम सही रहता है।","sw.m7a":"क्या 6ⁿ − 1 हमेशा 5 का गुणज है?","sw.m7b":"<b>गणितीय आगमन</b>: n = 1 के लिए सही (6 − 1 = 5); और यदि एक n के लिए सही है, तो 6 से गुणा करने पर अगले के लिए भी सही रहता है।","sw.m7c":"n = {m}: 6ⁿ − 1 = {v} = 5 × {q}।","sw.m8a":"हनोई की मीनार 2 की घातों की तरह बढ़ती है। एक आव्यूह नियम कहता है कि Aⁿ की ऊपरी पंक्ति में 2ⁿ और 2ⁿ − 1 होते हैं।","sw.m8b":"<b>गणितीय आगमन</b>: n = 1 जाँचो, फिर दिखाओ कि A से एक बार और गुणा करने पर पैटर्न बना रहता है।","sw.m8c":"n = {m}: 2ⁿ = {a} और 2ⁿ − 1 = <b>{b}</b> ({m} चकतियों के लिए हनोई की चालें)।","sw.try":"करके देखो: n बदलो और जाँचो कि पैटर्न अब भी सही है।","sw.tryBreak":"करके देखो: n बदलो और जाँचो कि पैटर्न अब भी सही है (या ढूँढो कि वह कहाँ टूटता है)।",
  "name":"प्रमाण की विधियाँ: निगमन, विरोधाभास और गणितीय आगमन",
  "fsub":"कदम-दर-कदम निगमन करें, हर स्थिति जाँचें, एक प्रत्युदाहरण खोजें, उल्टा मानें, या n = 1 से हर n तक चढ़ें",
  "idea":"प्रमाण दिखाता है कि कथन हर स्थिति में सत्य है, केवल आज़माई स्थितियों में नहीं। निगमन तथ्यों को जोड़ता है; समाप्ति विधि सीमित स्थितियाँ जाँचती है; एक प्रत्युदाहरण दावे का खंडन करता है; विरोधाभास उल्टा मानकर असंगति तक पहुँचता है; प्रतिधनात्मक ‘Q नहीं ⇒ P नहीं’ सिद्ध करता है; आगमन P(1) और P(k) ⇒ P(k + 1) सिद्ध करता है।",
  "p.md":"विधि","p.n":"n",
  "ex.street":"🏘️ गली में विषम मकान संख्याएँ (निगमन)","ex.tiles":"🧱 वर्गाकार टाइलें और शेषफल (समाप्ति विधि)","ex.euler":"🧮 ऑयलर का अभाज्य सूत्र (प्रत्युदाहरण)","ex.square":"◻️ वर्ग का विकर्ण: √2 (विरोधाभास)","ex.crypto":"🔐 सुरक्षा के लिए अनंत अभाज्य (विरोधाभास)","ex.stairs":"🪜 ब्लॉकों की सीढ़ी: 1 + 2 + … + n (आगमन)","ex.hanoi":"🗼 हनोई की मीनार: आव्यूह घातें (आगमन)",
  "v.sum":"योग","v.rem":"n² ÷ 3 का शेषफल","v.prime":"अभाज्य?","v.first":"पहली विफलता","v.fac":"अभाज्य गुणनखंड","v.par":"n² है",
  "w.yes":"हाँ, अभाज्य","w.no":"नहीं","w.odd":"विषम","w.even":"सम",
  "c.m.ded":"निगमन","c.m.exh":"समाप्ति द्वारा प्रमाण","c.m.cex":"प्रत्युदाहरण","c.m.sqrt":"विरोधाभास द्वारा प्रमाण","c.m.prm":"अनंत अभाज्य संख्याएँ","c.m.ctr":"प्रतिधनात्मक","c.m.sum":"आगमन: योग","c.m.div":"आगमन: विभाज्यता","c.m.mat":"आगमन: आव्यूह घातें",
  "c.case":"स्थिति","c.rem":"शेषफल","c.never":"कभी नहीं","c.prime":"अभाज्य","c.lowest":"सरलतम रूप","c.even":"सम","c.both":"दोनों सम","c.contra":"विरोधाभास!","c.assume":"मानें p₁ … pₖ ही सब अभाज्य हैं","c.newp":"तो एक नया अभाज्य है","c.st1":"यदि n² सम है, तो n सम है","c.st2":"यदि n विषम है, तो n² विषम है","c.base":"आधार चरण","c.moves":"चालें",
  "t1.ded":"{a} + {b} = {s} = 4 × {m}: विषम संख्याएँ 2n + 1 और 2n + 3 का योग सदा 4(n + 1) है।","t2.ded":"निगमन ऐसा बीजगणित लेता है जो हर n के लिए एक साथ सही है; n = {n} की जाँच उदाहरण है, प्रमाण नहीं।",
  "t1.exh":"हर पूर्ण संख्या 3k, 3k + 1 या 3k + 2 है। यहाँ n = {n} स्थिति {r} में है, और n² = {sq} का शेषफल {rem} है।","t2.exh":"समाप्ति विधि इसलिए चलती है कि स्थितियाँ सब कुछ ढकती हैं: तीन बीजगणितीय जाँचें अनंत संख्याओं के लिए सिद्ध करती हैं।",
  "t1.cexp":"n = {n}: n² + n + 41 = {v} अभाज्य है। यह n = 0 से {first} − 1 तक चलता है — पर यह प्रमाण नहीं!","t1.cexc":"n = {n}: n² + n + 41 = {v} = {f}, अभाज्य नहीं। एक प्रत्युदाहरण ‘सदा अभाज्य’ का खंडन करता है। पहला n = {first} है।","t2.cex":"चालीस सही स्थितियाँ कुछ सिद्ध नहीं करतीं; ‘सभी के लिए’ दावे के खंडन को एक गलत स्थिति काफ़ी है।",
  "t1.sqrt":"q = {q} पर निकटतम p = {p}, और p² − 2q² = {d}, कभी 0 नहीं: किसी भिन्न का वर्ग ठीक 2 नहीं होता।","t2.sqrt":"विरोधाभास: मानें √2 = p ÷ q सरलतम रूप में; तब p और q दोनों सम निकलते हैं, जो ‘सरलतम’ के विरुद्ध है।",
  "t1.prm":"पहले {k} अभाज्यों का गुणा करके 1 जोड़ें: N = {N}। N को इनमें से किसी से भाग देने पर शेषफल 1 आता है।","t2.prm":"अतः N अभाज्य है या उसका कोई अभाज्य गुणनखंड सूची से बाहर है ({f})। अभाज्यों की कोई भी सीमित सूची अधूरी है: वे अनंत हैं।",
  "t1.ctro":"n = {n} विषम है और n² = {sq} विषम है, जैसा प्रतिधनात्मक कहता है।","t1.ctre":"n = {n} सम है और n² = {sq} सम है।","t2.ctr":"‘यदि P तो Q’, ‘यदि Q नहीं तो P नहीं’ के तुल्य है। ‘n विषम ⇒ n² विषम’ सिद्ध करना आसान है और यही ‘n² सम ⇒ n सम’ सिद्ध करता है।",
  "t1.sum":"1 + 2 + … + {M} = {S} = {M} × ({M} + 1) ÷ 2। दो सीढ़ियाँ मिलकर n × (n + 1) आयत बनाती हैं।","t2.sum":"आगमन: आधार चरण n = 1 दिखाएँ, फिर दिखाएँ कि k पर सही हो तो k + 1 जोड़ने पर भी सही रहे। डोमिनो की तरह हर स्थिति गिरती है।",
  "t1.div":"n = {M} पर 6ⁿ − 1 = {v}, जो 5 का गुणज है।","t2.div":"आगमन चरण: 6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5। यदि 6ᵏ − 1, 5 का गुणज है तो पूरा दायाँ पक्ष भी।",
  "t1.mat":"n = {M} पर Aⁿ की ऊपरी पंक्ति 2ⁿ = {a} और 2ⁿ − 1 = {b} है।","t2.mat":"Aᵏ को एक बार A से गुणा करें: [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0 1] का पैटर्न आता है, इसलिए आगमन हर n के लिए सूत्र सिद्ध करता है।",
  "t3":"पूछें: क्या यह हर स्थिति का प्रमाण है या कुछ स्थितियों का साक्ष्य भर? कौन-सी विधि सबसे उपयुक्त है, और क्यों?",
  "t4.street":"गली के एक ओर मकान संख्याएँ क्रमागत विषम होती हैं, इसलिए दो पड़ोसियों का योग सदा 4 का गुणज होता है।",
  "t4.tiles":"पहेली बनाने वाले और कंप्यूटर ऐसी शेषफल जाँच से असंभव उत्तर जल्दी हटाते हैं।",
  "t4.euler":"ऑयलर का सूत्र n = 0 से 39 तक अभाज्य देता है और n = 40 पर विफल होता है: पैटर्न धोखा दे सकते हैं।",
  "t4.square":"1 m वर्गाकार टाइल का विकर्ण √2 m है: भिन्नों में अंकित कोई पैमाना इसे ठीक-ठीक नहीं माप सकता।",
  "t4.crypto":"ऑनलाइन सुरक्षा कुंजियाँ विशाल अभाज्य लेती हैं; यूक्लिड का प्रमाण बताता है कि वे कभी खत्म नहीं होते।",
  "t4.stairs":"निर्माता और खेल डिज़ाइनर सीढ़ी या डिब्बों के त्रिभुज के ब्लॉक गिनने को 1 + 2 + … + n लेते हैं।",
  "t4.hanoi":"n चकतियों वाली हनोई मीनार में 2ⁿ − 1 चालें लगती हैं: आव्यूह घात इसे हर n के लिए सिद्ध करती है।",
  "q1.ded":"बोर्ड पर: सिद्ध करें कि {a} और {b} जैसी क्रमागत विषम संख्याओं का योग सदा 4 का गुणज है।",
  "q1.exh":"बोर्ड पर: n = {n} किस स्थिति (3k, 3k + 1 या 3k + 2) में है और n² ÷ 3 का शेषफल क्या है?",
  "q1.cex":"बोर्ड पर: n = {n} पर क्या n² + n + 41 अभाज्य है?",
  "q1.sqrt":"बोर्ड पर: q = {q}। q√2 के निकटतम पूर्णांक p ज्ञात करें और दिखाएँ कि p² ≠ 2q²।",
  "q1.prm":"बोर्ड पर: पहले {k} अभाज्यों का गुणा करके 1 जोड़ें। परिणाम का सबसे छोटा अभाज्य गुणनखंड ज्ञात करें।",
  "q1.ctr":"बोर्ड पर: ‘यदि n² सम है, तो n सम है’ का प्रतिधनात्मक लिखें और n = {n} पर लगाएँ। n² सम है या विषम?",
  "q1.sum":"बोर्ड पर: आगमन से सिद्ध करें कि 1 + 2 + … + n = n(n + 1) ÷ 2, फिर n = {n} के लिए योग ज्ञात करें।",
  "q1.div":"बोर्ड पर: आगमन से सिद्ध करें कि 6ⁿ − 1, 5 से विभाज्य है, और n = {n} जाँचें।",
  "q1.mat":"बोर्ड पर: A = [2 1; 0 1]। आगमन से सिद्ध करें कि Aⁿ = [2ⁿ  2ⁿ − 1; 0 1] और n = {n} के लिए Aⁿ लिखें।",
  "q2":"खंडन करें: ‘हर पूर्ण संख्या n ≥ 0 के लिए {e} अभाज्य है’। सबसे छोटा प्रत्युदाहरण ज्ञात करें।",
  "q3":"विरोधाभास द्वारा सिद्ध करें कि √{p} अपरिमेय है।",
  "q4":"आगमन से सिद्ध करें: {e}। फिर n = {n} के लिए मान ज्ञात करें।",
  "q5":"आगमन से सिद्ध करें कि सभी n ≥ 1 के लिए {a}ⁿ − 1, {d} से विभाज्य है, और n = {n} जाँचें।",
  "q6":"समाप्ति विधि से सिद्ध करें कि किसी वर्ग को 4 से भाग देने पर शेषफल 0 या 1 आता है। {n}² का शेषफल क्या है?",
  "s.prime":"{v} का उसके वर्गमूल तक कोई गुणनखंड नहीं, अतः यह अभाज्य है","s.try":"n = 0, 1, 2, … आज़माएँ जब तक मान का कोई गुणनखंड न मिले",
  "s.contr":"a और b दोनों {p} के गुणज हैं, जो सरलतम रूप के विरुद्ध है","a.irr":"√{p} अपरिमेय है"
 },
 te:{
   "sw.m0a":"పక్కపక్కనే ఉన్న బేసి ఇంటి నంబర్లు, {a} మరియు {b} లాంటివి: వాటి మొత్తం ఎప్పుడూ 4 యొక్క గుణిజమేనా?","sw.m0b":"<b>నిగమనం</b>: అందరూ ఒప్పుకునే వాస్తవాల నుంచి మొదలుపెట్టి మెట్లను అనుసరించు. ఏ రెండు పక్కపక్క బేసి సంఖ్యలైనా 2n + 1, 2n + 3.","sw.m0c":"వాటి మొత్తం 4n + 4 = 4 × (n + 1), కాబట్టి అది <b>ఎప్పుడూ</b> 4 యొక్క గుణిజమే. సరిచూడు: {a} + {b} = {s} = 4 × {n1}.","sw.m1a":"ఒక వర్గ సంఖ్యను 3 తో భాగిస్తే శేషం 2 రాగలదా?","sw.m1b":"<b>సందర్భ పరిశీలన నిరూపణ</b>: సాధ్యమైన ప్రతి సందర్భాన్ని విడదీసి ఒక్కొక్కటి సరిచూడు. ప్రతి సంఖ్యను 3 తో భాగిస్తే శేషం 0, 1 లేదా 2.","sw.m1c":"ఇక్కడ n = {n} శేషం {r} ఇస్తుంది, n × n = {sq} శేషం <b>{rem}</b> ఇస్తుంది. మూడు సందర్భాలూ 0 లేదా 1 ఇస్తాయి, ఎప్పుడూ 2 కాదు.","sw.m2a":"n² + n + 41 మళ్లీ మళ్లీ ప్రధాన సంఖ్యలు ఇస్తుందని ఆయిలర్ గమనించాడు. అది ఎప్పుడూ ప్రధానమేనా?","sw.m2b":"<b>ప్రత్యుదాహరణ</b>: ఒక వాదన తప్పయ్యే ఒక్క సందర్భం చాలు, ఎన్ని సందర్భాలు పని చేసినా ఆ వాదన తప్పని నిరూపిస్తుంది.","sw.m2p":"n = {n}: {v} ప్రధాన సంఖ్య. ఇది n = {f1} వరకు పనిచేస్తుంది, కానీ అది నిరూపణ కాదు!","sw.m2n":"n = {n}: {v} = {f}, <b>ప్రధానం కాదు</b>. కాబట్టి \"ఎప్పుడూ ప్రధానం\" తప్పు. మొదటి వైఫల్యం n = {first}.","sw.m3a":"1 × 1 చతురస్రం కర్ణం, √2, ఒక భిన్నం p ÷ q అవుతుందా?","sw.m3b":"<b>విరోధాభాసం ద్వారా నిరూపణ</b>: వ్యతిరేకాన్ని ఊహించి, అది అర్థంలేని దానికి దారితీస్తుందని చూపించు.","sw.m3c":"√2 = p ÷ q అయితే p × p = 2 × q × q సరిగ్గా. q = {q} తో దగ్గరి p విలువ {p}, p² − 2q² = {d}: ఎప్పుడూ 0 కాదు. (పూర్తి నిరూపణ అది ఎప్పటికీ 0 కాదని చూపిస్తుంది.)","sw.m4a":"ఆన్‌లైన్ భద్రతకు చాలా పెద్ద ప్రధాన సంఖ్యలు కావాలి. ప్రధాన సంఖ్యలు ఎప్పుడైనా అయిపోతాయా?","sw.m4b":"<b>విరోధాభాసం ద్వారా నిరూపణ</b>: కొన్ని ప్రధాన సంఖ్యలే ఉన్నాయనుకో, తర్వాత అవి భాగించలేని సంఖ్యను తయారుచేయి.","sw.m4c":"మొదటి {k} ప్రధాన సంఖ్యలను గుణించి 1 కలుపు: N = <b>{N}</b>. ఆ ప్రతి ప్రధాన సంఖ్యా శేషం 1 ఇస్తుంది, కాబట్టి N ప్రధాన కారణాంకాలు ({f}) కొత్తవి. ప్రధాన సంఖ్యలు ఎప్పటికీ అయిపోవు.","sw.m5a":"n × n సరి సంఖ్య అయితే, n సరి సంఖ్యే కావాలా?","sw.m5b":"<b>ప్రతిధనాత్మకం</b>: \"P అయితే Q\" అన్నా \"Q కాకపోతే P కాదు\" అన్నా ఒకటే అర్థం. కాబట్టి చూపించు: n బేసి అయితే, n × n బేసి.","sw.m5odd":"n = {n}: n × n = {sq}, ఇది బేసి, చెప్పినట్లే.","sw.m5even":"n = {n}: n × n = {sq}, ఇది సరి, n కూడా సరి.","sw.m6a":"దిమ్మెల మెట్ల వరుస: 1 + 2 + … + {m}. మొత్తం ఎప్పుడూ n × (n + 1) ÷ 2 అవుతుందా?","sw.m6b":"<b>గణితానుగమనం</b>, డొమినోల లాగా: మొదటి సందర్భం నిజమని, ప్రతి నిజమైన సందర్భం తర్వాతి దాన్ని నిజం చేస్తుందని చూపించు. అప్పుడు అన్నీ పడిపోతాయి.","sw.m6c":"1 + 2 + … + {m} = <b>{S}</b>, మరియు {m} × {m1} ÷ 2 = {S}. తర్వాతి మెట్టు, {m1}, కలిపినా నియమం నిజంగానే ఉంటుంది.","sw.m7a":"6ⁿ − 1 ఎప్పుడూ 5 యొక్క గుణిజమేనా?","sw.m7b":"<b>గణితానుగమనం</b>: n = 1 కి నిజం (6 − 1 = 5); ఒక n కి నిజమైతే, 6 తో గుణించడం తర్వాతి దానికీ నిజంగా ఉంచుతుంది.","sw.m7c":"n = {m}: 6ⁿ − 1 = {v} = 5 × {q}.","sw.m8a":"హనోయ్ గోపురం 2 ఘాతాల్లా పెరుగుతుంది. ఒక మాత్రికా నియమం ప్రకారం Aⁿ పై వరుసలో 2ⁿ, 2ⁿ − 1 ఉంటాయి.","sw.m8b":"<b>గణితానుగమనం</b>: n = 1 సరిచూడు, తర్వాత A తో ఇంకోసారి గుణిస్తే నమూనా అలాగే ఉంటుందని చూపించు.","sw.m8c":"n = {m}: 2ⁿ = {a}, 2ⁿ − 1 = <b>{b}</b> ({m} పళ్లేలకు హనోయ్ కదలికలు).","sw.try":"ప్రయత్నించు: n మార్చి, నమూనా ఇంకా నిజమేనా అని సరిచూడు.","sw.tryBreak":"ప్రయత్నించు: n మార్చి, నమూనా ఇంకా నిజమేనా అని సరిచూడు (లేదా అది ఎక్కడ విఫలమవుతుందో కనుక్కో).",
  "name":"నిరూపణ పద్ధతులు: నిగమనం, విరోధాభాసం, గణితానుగమనం",
  "fsub":"దశలవారీగా నిగమించండి, ప్రతి సందర్భం సరిచూడండి, ఒక ప్రత్యుదాహరణ కనుగొనండి, వ్యతిరేకం ఊహించండి, లేదా n = 1 నుంచి ప్రతి n కి ఎక్కండి",
  "idea":"నిరూపణ ఒక ప్రవచనం మీరు ప్రయత్నించినవే కాక ప్రతి సందర్భంలో సత్యమని చూపుతుంది. నిగమనం వాస్తవాలను కలుపుతుంది; సందర్భ పరిశీలన పరిమిత సందర్భాలను చూస్తుంది; ఒక ప్రత్యుదాహరణ వాదనను ఖండిస్తుంది; విరోధాభాసం వ్యతిరేకం ఊహించి అసంబద్ధతకు చేరుతుంది; ప్రతిధనాత్మకం ‘Q కాదు ⇒ P కాదు’ నిరూపిస్తుంది; అనుగమనం P(1), P(k) ⇒ P(k + 1) నిరూపిస్తుంది.",
  "p.md":"పద్ధతి","p.n":"n",
  "ex.street":"🏘️ వీధిలో బేసి ఇంటి నంబర్లు (నిగమనం)","ex.tiles":"🧱 చతురస్ర టైల్స్, శేషాలు (సందర్భ పరిశీలన)","ex.euler":"🧮 ఆయిలర్ ప్రధాన సంఖ్య సూత్రం (ప్రత్యుదాహరణ)","ex.square":"◻️ చతురస్ర కర్ణం: √2 (విరోధాభాసం)","ex.crypto":"🔐 భద్రతకు అనంత ప్రధాన సంఖ్యలు (విరోధాభాసం)","ex.stairs":"🪜 దిమ్మెల మెట్లు: 1 + 2 + … + n (అనుగమనం)","ex.hanoi":"🗼 హనోయ్ గోపురం: మాత్రిక ఘాతాలు (అనుగమనం)",
  "v.sum":"మొత్తం","v.rem":"n² ÷ 3 శేషం","v.prime":"ప్రధానమా?","v.first":"మొదటి విఫలం","v.fac":"ప్రధాన కారణాంకాలు","v.par":"n²",
  "w.yes":"అవును, ప్రధానం","w.no":"కాదు","w.odd":"బేసి","w.even":"సరి",
  "c.m.ded":"నిగమనం","c.m.exh":"సందర్భ పరిశీలన నిరూపణ","c.m.cex":"ప్రత్యుదాహరణ","c.m.sqrt":"విరోధాభాసం ద్వారా నిరూపణ","c.m.prm":"అనంత ప్రధాన సంఖ్యలు","c.m.ctr":"ప్రతిధనాత్మకం","c.m.sum":"అనుగమనం: మొత్తాలు","c.m.div":"అనుగమనం: భాజనీయత","c.m.mat":"అనుగమనం: మాత్రిక ఘాతాలు",
  "c.case":"సందర్భం","c.rem":"శేషం","c.never":"ఎప్పుడూ కాదు","c.prime":"ప్రధానం","c.lowest":"కనిష్ఠ రూపం","c.even":"సరి","c.both":"రెండూ సరి","c.contra":"విరోధాభాసం!","c.assume":"p₁ … pₖ మాత్రమే ప్రధాన సంఖ్యలని ఊహించండి","c.newp":"కాబట్టి కొత్త ప్రధాన సంఖ్య ఉంది","c.st1":"n² సరి అయితే n సరి","c.st2":"n బేసి అయితే n² బేసి","c.base":"ఆధార సోపానం","c.moves":"కదలికలు",
  "t1.ded":"{a} + {b} = {s} = 4 × {m}: బేసి సంఖ్యలు 2n + 1, 2n + 3 ల మొత్తం ఎప్పుడూ 4(n + 1).","t2.ded":"నిగమనం ప్రతి n కి ఒకేసారి పనిచేసే బీజగణితం వాడుతుంది; n = {n} పరీక్ష ఉదాహరణ మాత్రమే, నిరూపణ కాదు.",
  "t1.exh":"ప్రతి పూర్ణసంఖ్య 3k, 3k + 1 లేదా 3k + 2. ఇక్కడ n = {n} సందర్భం {r} లో ఉంది, n² = {sq} శేషం {rem}.","t2.exh":"సందర్భాలు అన్నింటినీ కవర్ చేస్తాయి కాబట్టి ఇది పనిచేస్తుంది: మూడు బీజగణిత పరీక్షలు అనంత సంఖ్యలకు నిరూపిస్తాయి.",
  "t1.cexp":"n = {n}: n² + n + 41 = {v} ప్రధానం. ఇది n = 0 నుంచి {first} − 1 వరకు పనిచేస్తుంది — కానీ అది నిరూపణ కాదు!","t1.cexc":"n = {n}: n² + n + 41 = {v} = {f}, ప్రధానం కాదు. ఒక ప్రత్యుదాహరణ ‘ఎప్పుడూ ప్రధానం’ ను ఖండిస్తుంది. మొదటిది n = {first}.","t2.cex":"నలభై సరైన సందర్భాలు ఏమీ నిరూపించవు; ‘అన్నింటికీ’ వాదనను ఖండించడానికి ఒక తప్పు సందర్భం చాలు.",
  "t1.sqrt":"q = {q} కి దగ్గరి p = {p}, p² − 2q² = {d}, ఎప్పుడూ 0 కాదు: ఏ భిన్నం వర్గమూ సరిగ్గా 2 కాదు.","t2.sqrt":"విరోధాభాసం: √2 = p ÷ q కనిష్ఠ రూపంలో అని ఊహించండి; అప్పుడు p, q రెండూ సరి అవుతాయి — ఇది ‘కనిష్ఠ రూపం’ కు విరుద్ధం.",
  "t1.prm":"మొదటి {k} ప్రధాన సంఖ్యలను గుణించి 1 కలపండి: N = {N}. వాటిలో దేనితో భాగించినా శేషం 1.","t2.prm":"కాబట్టి N ప్రధానం లేదా జాబితాలో లేని ప్రధాన కారణాంకం ఉంది ({f}). ఏ పరిమిత జాబితా పూర్తి కాదు: ప్రధాన సంఖ్యలు అనంతం.",
  "t1.ctro":"n = {n} బేసి, n² = {sq} బేసి — ప్రతిధనాత్మకం చెప్పినట్లే.","t1.ctre":"n = {n} సరి, n² = {sq} సరి.","t2.ctr":"‘P అయితే Q’, ‘Q కాకపోతే P కాదు’ కు సమానం. ‘n బేసి ⇒ n² బేసి’ నిరూపించడం సులభం, అదే ‘n² సరి ⇒ n సరి’ ని నిరూపిస్తుంది.",
  "t1.sum":"1 + 2 + … + {M} = {S} = {M} × ({M} + 1) ÷ 2. రెండు మెట్ల వరుసలు n × (n + 1) దీర్ఘచతురస్రం అవుతాయి.","t2.sum":"అనుగమనం: ఆధార సోపానం n = 1 చూపండి, తర్వాత k కి సత్యమైతే k + 1 కలిపినా సత్యమని చూపండి. డొమినోల్లా ప్రతి సందర్భం పడుతుంది.",
  "t1.div":"n = {M} కి 6ⁿ − 1 = {v}, ఇది 5 గుణిజం.","t2.div":"అనుగమన సోపానం: 6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5. 6ᵏ − 1, 5 గుణిజమైతే కుడివైపు మొత్తం కూడా.",
  "t1.mat":"n = {M} కి Aⁿ పై వరుస 2ⁿ = {a}, 2ⁿ − 1 = {b}.","t2.mat":"Aᵏ ను ఒకసారి A తో గుణించండి: [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0 1] నమూనా వస్తుంది, కాబట్టి అనుగమనం ప్రతి n కి సూత్రాన్ని నిరూపిస్తుంది.",
  "t3":"అడగండి: ఇది ప్రతి సందర్భానికీ నిరూపణా, లేక కొన్ని సందర్భాల సాక్ష్యం మాత్రమేనా? ఏ పద్ధతి బాగా సరిపోతుంది, ఎందుకు?",
  "t4.street":"వీధికి ఒకవైపు ఇంటి నంబర్లు వరుస బేసి సంఖ్యలు, కాబట్టి ఇద్దరు పొరుగువారి మొత్తం ఎప్పుడూ 4 గుణిజం.",
  "t4.tiles":"పజిల్ రూపకర్తలు, కంప్యూటర్లు ఇలాంటి శేష పరీక్షతో అసాధ్య సమాధానాలను త్వరగా తొలగిస్తారు.",
  "t4.euler":"ఆయిలర్ సూత్రం n = 0 నుంచి 39 వరకు ప్రధాన సంఖ్యలిస్తుంది, n = 40 వద్ద విఫలం: నమూనాలు మోసగించవచ్చు.",
  "t4.square":"1 m చతురస్ర టైల్ కర్ణం √2 m: భిన్నాలతో గుర్తించిన ఏ స్కేలూ దీన్ని సరిగ్గా కొలవలేదు.",
  "t4.crypto":"అంతర్జాల భద్రతా కీలు భారీ ప్రధాన సంఖ్యలు వాడతాయి; యూక్లిడ్ నిరూపణ అవి ఎప్పటికీ అయిపోవని హామీ ఇస్తుంది.",
  "t4.stairs":"నిర్మాతలు, ఆట రూపకర్తలు మెట్లు లేదా డబ్బాల త్రిభుజంలో దిమ్మెలు లెక్కించడానికి 1 + 2 + … + n వాడతారు.",
  "t4.hanoi":"n చక్రాల హనోయ్ గోపురానికి 2ⁿ − 1 కదలికలు: మాత్రిక ఘాతం దీన్ని ప్రతి n కి నిరూపిస్తుంది.",
  "q1.ded":"బోర్డుపై: {a}, {b} లాంటి వరుస బేసి సంఖ్యల మొత్తం ఎప్పుడూ 4 గుణిజమని నిరూపించండి.",
  "q1.exh":"బోర్డుపై: n = {n} ఏ సందర్భం (3k, 3k + 1 లేదా 3k + 2) లో ఉంది, n² ÷ 3 శేషం ఎంత?",
  "q1.cex":"బోర్డుపై: n = {n} అయినప్పుడు n² + n + 41 ప్రధానమా?",
  "q1.sqrt":"బోర్డుపై: q = {q}. q√2 కి దగ్గరి పూర్ణసంఖ్య p కనుగొని p² ≠ 2q² అని చూపండి.",
  "q1.prm":"బోర్డుపై: మొదటి {k} ప్రధాన సంఖ్యలను గుణించి 1 కలపండి. ఫలితపు అతి చిన్న ప్రధాన కారణాంకం కనుగొనండి.",
  "q1.ctr":"బోర్డుపై: ‘n² సరి అయితే n సరి’ యొక్క ప్రతిధనాత్మకం రాసి n = {n} కి వాడండి. n² సరా, బేసా?",
  "q1.sum":"బోర్డుపై: 1 + 2 + … + n = n(n + 1) ÷ 2 అని అనుగమనంతో నిరూపించి n = {n} కి మొత్తం కనుగొనండి.",
  "q1.div":"బోర్డుపై: 6ⁿ − 1, 5 చే భాజ్యమని అనుగమనంతో నిరూపించి n = {n} సరిచూడండి.",
  "q1.mat":"బోర్డుపై: A = [2 1; 0 1]. Aⁿ = [2ⁿ  2ⁿ − 1; 0 1] అని అనుగమనంతో నిరూపించి n = {n} కి Aⁿ రాయండి.",
  "q2":"ఖండించండి: ‘ప్రతి పూర్ణసంఖ్య n ≥ 0 కి {e} ప్రధానం’. అతి చిన్న ప్రత్యుదాహరణ కనుగొనండి.",
  "q3":"√{p} అకరణీయ సంఖ్య అని విరోధాభాసం ద్వారా నిరూపించండి.",
  "q4":"అనుగమనంతో నిరూపించండి: {e}. తర్వాత n = {n} కి విలువ కనుగొనండి.",
  "q5":"అన్ని n ≥ 1 కి {a}ⁿ − 1, {d} చే భాజ్యమని అనుగమనంతో నిరూపించి n = {n} సరిచూడండి.",
  "q6":"ఏ వర్గాన్నైనా 4 తో భాగిస్తే శేషం 0 లేదా 1 అని సందర్భ పరిశీలనతో నిరూపించండి. {n}² శేషం ఎంత?",
  "s.prime":"{v} కి దాని వర్గమూలం వరకు కారణాంకం లేదు, కాబట్టి ప్రధానం","s.try":"విలువకు కారణాంకం వచ్చేవరకు n = 0, 1, 2, … ప్రయత్నించండి",
  "s.contr":"a, b రెండూ {p} గుణిజాలు — కనిష్ఠ రూపానికి విరుద్ధం","a.irr":"√{p} అకరణీయం"
 },
 ta:{
   "sw.m0a":"அடுத்தடுத்த ஒற்றை வீட்டு எண்கள், {a}, {b} போல: அவற்றின் கூட்டுத்தொகை எப்போதும் 4 இன் மடங்கா?","sw.m0b":"<b>உய்த்தறிதல்</b>: எல்லோரும் ஏற்கும் உண்மைகளிலிருந்து தொடங்கிப் படிகளைப் பின்பற்று. அடுத்தடுத்த எந்த இரண்டு ஒற்றை எண்களும் 2n + 1, 2n + 3.","sw.m0c":"அவற்றின் கூட்டுத்தொகை 4n + 4 = 4 × (n + 1), எனவே அது <b>எப்போதும்</b> 4 இன் மடங்கு. சரிபார்: {a} + {b} = {s} = 4 × {n1}.","sw.m1a":"ஒரு வர்க்க எண்ணை 3 ஆல் வகுத்தால் மீதி 2 வருமா?","sw.m1b":"<b>நிலை ஆய்வு நிரூபணம்</b>: இயலும் ஒவ்வொரு நிலையையும் பிரித்து ஒவ்வொன்றையும் சரிபார். ஒவ்வொரு எண்ணையும் 3 ஆல் வகுத்தால் மீதி 0, 1 அல்லது 2.","sw.m1c":"இங்கே n = {n} மீதி {r} தருகிறது, n × n = {sq} மீதி <b>{rem}</b> தருகிறது. மூன்று நிலைகளும் 0 அல்லது 1 தருகின்றன, ஒருபோதும் 2 இல்லை.","sw.m2a":"n² + n + 41 மீண்டும் மீண்டும் பகா எண்களைத் தருவதை ஆய்லர் கவனித்தார். அது எப்போதும் பகா எண்ணா?","sw.m2b":"<b>எதிர் எடுத்துக்காட்டு</b>: ஒரு கூற்று தவறும் ஒரே ஒரு நிலை போதும், எத்தனை நிலைகள் சரியாக இருந்தாலும் அக்கூற்று தவறு என நிரூபிக்கும்.","sw.m2p":"n = {n}: {v} பகா எண். இது n = {f1} வரை வேலை செய்கிறது, ஆனால் அது நிரூபணம் இல்லை!","sw.m2n":"n = {n}: {v} = {f}, <b>பகா எண் இல்லை</b>. எனவே \"எப்போதும் பகா எண்\" தவறு. முதல் தோல்வி n = {first}.","sw.m3a":"1 × 1 சதுரத்தின் மூலைவிட்டம், √2, ஒரு பின்னம் p ÷ q ஆகுமா?","sw.m3b":"<b>முரண்பாட்டு நிரூபணம்</b>: எதிர்மாறாக எடுத்துக்கொண்டு, அது பொருளற்ற முடிவுக்கு இட்டுச் செல்வதைக் காட்டு.","sw.m3c":"√2 = p ÷ q என்றால் p × p = 2 × q × q சரியாக. q = {q} உடன் மிக அருகிலுள்ள p மதிப்பு {p}, p² − 2q² = {d}: ஒருபோதும் 0 இல்லை. (முழு நிரூபணம் அது ஒருபோதும் 0 ஆகாது எனக் காட்டுகிறது.)","sw.m4a":"இணையப் பாதுகாப்புக்கு மிகப் பெரிய பகா எண்கள் தேவை. பகா எண்கள் எப்போதாவது தீர்ந்துவிடுமா?","sw.m4b":"<b>முரண்பாட்டு நிரூபணம்</b>: சில பகா எண்கள் மட்டுமே உள்ளன என்று வைத்துக்கொள், பிறகு அவை வகுக்க முடியாத ஓர் எண்ணை உருவாக்கு.","sw.m4c":"முதல் {k} பகா எண்களைப் பெருக்கி 1 கூட்டு: N = <b>{N}</b>. அந்த ஒவ்வொரு பகா எண்ணும் மீதி 1 தருகிறது, எனவே N இன் பகா காரணிகள் ({f}) புதியவை. பகா எண்கள் ஒருபோதும் தீராது.","sw.m5a":"n × n இரட்டை எண் என்றால், n இரட்டை எண்ணாகத்தான் இருக்க வேண்டுமா?","sw.m5b":"<b>எதிர்நிலை மாற்று</b>: \"P என்றால் Q\" என்பதும் \"Q இல்லை என்றால் P இல்லை\" என்பதும் ஒரே பொருள். எனவே காட்டு: n ஒற்றை என்றால், n × n ஒற்றை.","sw.m5odd":"n = {n}: n × n = {sq}, இது ஒற்றை, சொன்னபடியே.","sw.m5even":"n = {n}: n × n = {sq}, இது இரட்டை, n உம் இரட்டை.","sw.m6a":"கட்டைகளின் படிக்கட்டு: 1 + 2 + … + {m}. மொத்தம் எப்போதும் n × (n + 1) ÷ 2 ஆகுமா?","sw.m6b":"<b>கணிதத் தொகுத்தறிதல்</b>, டோமினோக்கள் போல: முதல் நிலை உண்மை என்றும், ஒவ்வொரு உண்மை நிலையும் அடுத்ததை உண்மையாக்கும் என்றும் காட்டு. அப்போது எல்லாம் விழும்.","sw.m6c":"1 + 2 + … + {m} = <b>{S}</b>, மேலும் {m} × {m1} ÷ 2 = {S}. அடுத்த படி, {m1}, சேர்த்தாலும் விதி உண்மையாகவே இருக்கிறது.","sw.m7a":"6ⁿ − 1 எப்போதும் 5 இன் மடங்கா?","sw.m7b":"<b>கணிதத் தொகுத்தறிதல்</b>: n = 1 க்கு உண்மை (6 − 1 = 5); ஒரு n க்கு உண்மை என்றால், 6 ஆல் பெருக்குவது அடுத்ததற்கும் உண்மையாக வைக்கிறது.","sw.m7c":"n = {m}: 6ⁿ − 1 = {v} = 5 × {q}.","sw.m8a":"ஹனாய் கோபுரம் 2 இன் அடுக்குகள் போல வளர்கிறது. ஓர் அணி விதிப்படி Aⁿ இன் மேல் வரிசையில் 2ⁿ, 2ⁿ − 1 உள்ளன.","sw.m8b":"<b>கணிதத் தொகுத்தறிதல்</b>: n = 1 ஐச் சரிபார், பிறகு A ஆல் இன்னொரு முறை பெருக்கினாலும் வடிவம் மாறாது எனக் காட்டு.","sw.m8c":"n = {m}: 2ⁿ = {a}, 2ⁿ − 1 = <b>{b}</b> ({m} வட்டுகளுக்கான ஹனாய் நகர்வுகள்).","sw.try":"செய்து பார்: n ஐ மாற்றி, வடிவம் இன்னும் உண்மையா எனச் சரிபார்.","sw.tryBreak":"செய்து பார்: n ஐ மாற்றி, வடிவம் இன்னும் உண்மையா எனச் சரிபார் (அல்லது அது எங்கே உடைகிறது எனக் கண்டுபிடி).",
  "name":"நிரூபண முறைகள்: உய்த்தறிதல், முரண்பாடு, கணிதத் தொகுத்தறிதல்",
  "fsub":"படிப்படியாக உய்த்தறியுங்கள், எல்லா நிலைகளையும் சோதியுங்கள், ஓர் எதிர் எடுத்துக்காட்டு காணுங்கள், எதிர்மாறாகக் கருதுங்கள், அல்லது n = 1 இலிருந்து எல்லா n க்கும் ஏறுங்கள்",
  "idea":"நிரூபணம் ஒரு கூற்று நீங்கள் முயன்றவற்றில் மட்டுமல்ல, எல்லா நிலைகளிலும் உண்மை எனக் காட்டுகிறது. உய்த்தறிதல் உண்மைகளைச் சங்கிலியாக்குகிறது; நிலை ஆய்வு வரம்புள்ள நிலைகளைச் சோதிக்கிறது; ஓர் எதிர் எடுத்துக்காட்டு கூற்றை மறுக்கிறது; முரண்பாடு எதிர்மாறைக் கருதி அபத்தத்தை அடைகிறது; எதிர்நிலை மாற்று ‘Q இல்லை ⇒ P இல்லை’ நிரூபிக்கிறது; தொகுத்தறிதல் P(1), P(k) ⇒ P(k + 1) நிரூபிக்கிறது.",
  "p.md":"முறை","p.n":"n",
  "ex.street":"🏘️ தெருவில் ஒற்றை வீட்டு எண்கள் (உய்த்தறிதல்)","ex.tiles":"🧱 சதுர ஓடுகள், மீதிகள் (நிலை ஆய்வு)","ex.euler":"🧮 ஆய்லரின் பகா எண் சூத்திரம் (எதிர் எடுத்துக்காட்டு)","ex.square":"◻️ சதுர மூலைவிட்டம்: √2 (முரண்பாடு)","ex.crypto":"🔐 பாதுகாப்புக்கு முடிவற்ற பகா எண்கள் (முரண்பாடு)","ex.stairs":"🪜 கட்டைகளின் படிக்கட்டு: 1 + 2 + … + n (தொகுத்தறிதல்)","ex.hanoi":"🗼 ஹனோய் கோபுரம்: அணி அடுக்குகள் (தொகுத்தறிதல்)",
  "v.sum":"கூட்டுத்தொகை","v.rem":"n² ÷ 3 மீதி","v.prime":"பகா எண்ணா?","v.first":"முதல் தோல்வி","v.fac":"பகாக் காரணிகள்","v.par":"n²",
  "w.yes":"ஆம், பகா எண்","w.no":"இல்லை","w.odd":"ஒற்றை","w.even":"இரட்டை",
  "c.m.ded":"உய்த்தறிதல்","c.m.exh":"நிலை ஆய்வு நிரூபணம்","c.m.cex":"எதிர் எடுத்துக்காட்டு","c.m.sqrt":"முரண்பாட்டு நிரூபணம்","c.m.prm":"முடிவற்ற பகா எண்கள்","c.m.ctr":"எதிர்நிலை மாற்று","c.m.sum":"தொகுத்தறிதல்: கூட்டுத்தொகை","c.m.div":"தொகுத்தறிதல்: வகுபடுதன்மை","c.m.mat":"தொகுத்தறிதல்: அணி அடுக்குகள்",
  "c.case":"நிலை","c.rem":"மீதி","c.never":"ஒருபோதும் இல்லை","c.prime":"பகா எண்","c.lowest":"சுருங்கிய வடிவம்","c.even":"இரட்டை","c.both":"இரண்டும் இரட்டை","c.contra":"முரண்பாடு!","c.assume":"p₁ … pₖ மட்டுமே பகா எண்கள் எனக் கொள்க","c.newp":"எனவே புதிய பகா எண் உள்ளது","c.st1":"n² இரட்டை எனில் n இரட்டை","c.st2":"n ஒற்றை எனில் n² ஒற்றை","c.base":"அடிப்படை நிலை","c.moves":"நகர்வுகள்",
  "t1.ded":"{a} + {b} = {s} = 4 × {m}: ஒற்றை எண்கள் 2n + 1, 2n + 3 இன் கூடுதல் எப்போதும் 4(n + 1).","t2.ded":"உய்த்தறிதல் எல்லா n க்கும் ஒரே நேரத்தில் பொருந்தும் இயற்கணிதத்தைப் பயன்படுத்துகிறது; n = {n} சோதனை ஓர் எடுத்துக்காட்டு, நிரூபணம் அல்ல.",
  "t1.exh":"ஒவ்வொரு முழு எண்ணும் 3k, 3k + 1 அல்லது 3k + 2. இங்கு n = {n} நிலை {r} இல் உள்ளது, n² = {sq} இன் மீதி {rem}.","t2.exh":"நிலைகள் எல்லாவற்றையும் உள்ளடக்குவதால் இது வேலை செய்கிறது: மூன்று இயற்கணிதச் சோதனைகள் முடிவற்ற எண்களுக்கு நிரூபிக்கின்றன.",
  "t1.cexp":"n = {n}: n² + n + 41 = {v} பகா எண். இது n = 0 முதல் {first} − 1 வரை பொருந்துகிறது — ஆனால் அது நிரூபணம் அல்ல!","t1.cexc":"n = {n}: n² + n + 41 = {v} = {f}, பகா எண் அல்ல. ஓர் எதிர் எடுத்துக்காட்டு ‘எப்போதும் பகா’ என்பதை மறுக்கிறது. முதலாவது n = {first}.","t2.cex":"நாற்பது சரியான நிலைகள் எதையும் நிரூபிக்காது; ‘எல்லாவற்றுக்கும்’ என்ற கூற்றை மறுக்க ஒரு தவறான நிலை போதும்.",
  "t1.sqrt":"q = {q} க்கு அருகிலுள்ள p = {p}, p² − 2q² = {d}, ஒருபோதும் 0 இல்லை: எந்தப் பின்னத்தின் வர்க்கமும் சரியாக 2 ஆகாது.","t2.sqrt":"முரண்பாடு: √2 = p ÷ q சுருங்கிய வடிவில் எனக் கொள்க; அப்போது p, q இரண்டும் இரட்டை — இது ‘சுருங்கிய வடிவம்’ க்கு முரண்.",
  "t1.prm":"முதல் {k} பகா எண்களைப் பெருக்கி 1 கூட்டுக: N = {N}. அவற்றில் எதனால் வகுத்தாலும் மீதி 1.","t2.prm":"எனவே N பகா எண் அல்லது பட்டியலில் இல்லாத பகாக் காரணி உண்டு ({f}). எந்த வரம்புள்ள பட்டியலும் முழுமையல்ல: பகா எண்கள் முடிவற்றவை.",
  "t1.ctro":"n = {n} ஒற்றை, n² = {sq} ஒற்றை — எதிர்நிலை மாற்று சொல்வது போலவே.","t1.ctre":"n = {n} இரட்டை, n² = {sq} இரட்டை.","t2.ctr":"‘P எனில் Q’ என்பது ‘Q இல்லையெனில் P இல்லை’ க்குச் சமம். ‘n ஒற்றை ⇒ n² ஒற்றை’ நிரூபிப்பது எளிது; அதுவே ‘n² இரட்டை ⇒ n இரட்டை’ ஐ நிரூபிக்கிறது.",
  "t1.sum":"1 + 2 + … + {M} = {S} = {M} × ({M} + 1) ÷ 2. இரண்டு படிக்கட்டுகள் n × (n + 1) செவ்வகம் ஆகின்றன.","t2.sum":"தொகுத்தறிதல்: அடிப்படை நிலை n = 1 காட்டுக; பின் k க்கு உண்மையெனில் k + 1 கூட்டினாலும் உண்மை எனக் காட்டுக. டொமினோ போல எல்லா நிலைகளும் விழும்.",
  "t1.div":"n = {M} க்கு 6ⁿ − 1 = {v}, இது 5 இன் மடங்கு.","t2.div":"தொகுத்தறி படி: 6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5. 6ᵏ − 1, 5 இன் மடங்கு எனில் வலப்பக்கம் முழுதும் மடங்கு.",
  "t1.mat":"n = {M} க்கு Aⁿ இன் மேல் வரிசை 2ⁿ = {a}, 2ⁿ − 1 = {b}.","t2.mat":"Aᵏ ஐ ஒருமுறை A ஆல் பெருக்குக: [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0 1] அமைப்பு வருகிறது; எனவே தொகுத்தறிதல் எல்லா n க்கும் சூத்திரத்தை நிரூபிக்கிறது.",
  "t3":"கேளுங்கள்: இது எல்லா நிலைகளுக்குமான நிரூபணமா, சில நிலைகளின் சான்று மட்டுமா? எந்த முறை சிறந்தது, ஏன்?",
  "t4.street":"தெருவின் ஒரு பக்க வீட்டு எண்கள் தொடர்ச்சியான ஒற்றை எண்கள்; எனவே இரண்டு அண்டை வீட்டாரின் கூடுதல் எப்போதும் 4 இன் மடங்கு.",
  "t4.tiles":"புதிர் அமைப்பவர்களும் கணினிகளும் இத்தகைய மீதிச் சோதனையால் இயலாத விடைகளை விரைவில் நீக்குகின்றனர்.",
  "t4.euler":"ஆய்லரின் சூத்திரம் n = 0 முதல் 39 வரை பகா எண்கள் தருகிறது, n = 40 இல் தோற்கிறது: அமைப்புகள் ஏமாற்றலாம்.",
  "t4.square":"1 m சதுர ஓட்டின் மூலைவிட்டம் √2 m: பின்னங்களில் குறித்த எந்த அளவுகோலும் இதைச் சரியாக அளக்காது.",
  "t4.crypto":"இணையப் பாதுகாப்புச் சாவிகள் மிகப் பெரிய பகா எண்களைப் பயன்படுத்துகின்றன; யூக்ளிடின் நிரூபணம் அவை தீராது என உறுதி செய்கிறது.",
  "t4.stairs":"கட்டுநர்களும் விளையாட்டு வடிவமைப்பாளர்களும் படிக்கட்டு அல்லது டப்பா முக்கோணத்தின் கட்டைகளை எண்ண 1 + 2 + … + n பயன்படுத்துகின்றனர்.",
  "t4.hanoi":"n வட்டுகள் கொண்ட ஹனோய் கோபுரத்துக்கு 2ⁿ − 1 நகர்வுகள்: அணி அடுக்கு இதை எல்லா n க்கும் நிரூபிக்கிறது.",
  "q1.ded":"பலகையில்: {a}, {b} போன்ற தொடர்ச்சியான ஒற்றை எண்களின் கூடுதல் எப்போதும் 4 இன் மடங்கு என நிரூபிக்க.",
  "q1.exh":"பலகையில்: n = {n} எந்த நிலையில் (3k, 3k + 1 அல்லது 3k + 2) உள்ளது, n² ÷ 3 இன் மீதி என்ன?",
  "q1.cex":"பலகையில்: n = {n} எனில் n² + n + 41 பகா எண்ணா?",
  "q1.sqrt":"பலகையில்: q = {q}. q√2 க்கு அருகிலுள்ள முழு எண் p காண்க, p² ≠ 2q² எனக் காட்டுக.",
  "q1.prm":"பலகையில்: முதல் {k} பகா எண்களைப் பெருக்கி 1 கூட்டுக. விடையின் மிகச் சிறிய பகாக் காரணியைக் காண்க.",
  "q1.ctr":"பலகையில்: ‘n² இரட்டை எனில் n இரட்டை’ இன் எதிர்நிலை மாற்றை எழுதி n = {n} க்குப் பயன்படுத்துக. n² இரட்டையா ஒற்றையா?",
  "q1.sum":"பலகையில்: 1 + 2 + … + n = n(n + 1) ÷ 2 எனத் தொகுத்தறிதலால் நிரூபித்து n = {n} க்குக் கூடுதல் காண்க.",
  "q1.div":"பலகையில்: 6ⁿ − 1, 5 ஆல் வகுபடும் எனத் தொகுத்தறிதலால் நிரூபித்து n = {n} சோதிக்க.",
  "q1.mat":"பலகையில்: A = [2 1; 0 1]. Aⁿ = [2ⁿ  2ⁿ − 1; 0 1] எனத் தொகுத்தறிதலால் நிரூபித்து n = {n} க்கு Aⁿ எழுதுக.",
  "q2":"மறுக்க: ‘எல்லா முழு எண் n ≥ 0 க்கும் {e} பகா எண்’. மிகச் சிறிய எதிர் எடுத்துக்காட்டைக் காண்க.",
  "q3":"√{p} விகிதமுறா எண் என முரண்பாட்டால் நிரூபிக்க.",
  "q4":"தொகுத்தறிதலால் நிரூபிக்க: {e}. பின் n = {n} க்கு மதிப்பு காண்க.",
  "q5":"எல்லா n ≥ 1 க்கும் {a}ⁿ − 1, {d} ஆல் வகுபடும் எனத் தொகுத்தறிதலால் நிரூபித்து n = {n} சோதிக்க.",
  "q6":"எந்த வர்க்கத்தையும் 4 ஆல் வகுத்தால் மீதி 0 அல்லது 1 என நிலை ஆய்வால் நிரூபிக்க. {n}² இன் மீதி என்ன?",
  "s.prime":"{v} க்கு அதன் வர்க்கமூலம் வரை காரணி இல்லை, எனவே பகா எண்","s.try":"மதிப்புக்குக் காரணி கிடைக்கும் வரை n = 0, 1, 2, … முயல்க",
  "s.contr":"a, b இரண்டும் {p} இன் மடங்குகள் — சுருங்கிய வடிவத்துக்கு முரண்","a.irr":"√{p} விகிதமுறா எண்"
 },
 kn:{
   "sw.m0a":"ಅಕ್ಕಪಕ್ಕದ ಬೆಸ ಮನೆ ಸಂಖ್ಯೆಗಳು, {a} ಮತ್ತು {b} ರಂತೆ: ಅವುಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 4 ರ ಗುಣಕವೇ?","sw.m0b":"<b>ನಿಗಮನ</b>: ಎಲ್ಲರೂ ಒಪ್ಪುವ ಸತ್ಯಗಳಿಂದ ಆರಂಭಿಸಿ ಹಂತಗಳನ್ನು ಅನುಸರಿಸು. ಯಾವುದೇ ಎರಡು ಅಕ್ಕಪಕ್ಕದ ಬೆಸ ಸಂಖ್ಯೆಗಳು 2n + 1 ಮತ್ತು 2n + 3.","sw.m0c":"ಅವುಗಳ ಮೊತ್ತ 4n + 4 = 4 × (n + 1), ಆದ್ದರಿಂದ ಅದು <b>ಯಾವಾಗಲೂ</b> 4 ರ ಗುಣಕ. ಪರಿಶೀಲನೆ: {a} + {b} = {s} = 4 × {n1}.","sw.m1a":"ಒಂದು ವರ್ಗ ಸಂಖ್ಯೆಯನ್ನು 3 ರಿಂದ ಭಾಗಿಸಿದಾಗ ಶೇಷ 2 ಬರಬಹುದೇ?","sw.m1b":"<b>ಪ್ರಕರಣ ಪರಿಶೀಲನೆ ಸಾಧನೆ</b>: ಸಾಧ್ಯವಿರುವ ಪ್ರತಿ ಪ್ರಕರಣವನ್ನು ಬೇರ್ಪಡಿಸಿ ಒಂದೊಂದನ್ನೂ ಪರಿಶೀಲಿಸು. ಪ್ರತಿ ಸಂಖ್ಯೆಯನ್ನು 3 ರಿಂದ ಭಾಗಿಸಿದಾಗ ಶೇಷ 0, 1 ಅಥವಾ 2.","sw.m1c":"ಇಲ್ಲಿ n = {n} ಶೇಷ {r} ಕೊಡುತ್ತದೆ, ಮತ್ತು n × n = {sq} ಶೇಷ <b>{rem}</b> ಕೊಡುತ್ತದೆ. ಮೂರೂ ಪ್ರಕರಣಗಳು 0 ಅಥವಾ 1 ಕೊಡುತ್ತವೆ, ಎಂದಿಗೂ 2 ಅಲ್ಲ.","sw.m2a":"n² + n + 41 ಮತ್ತೆ ಮತ್ತೆ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಕೊಡುವುದನ್ನು ಆಯ್ಲರ್ ಗಮನಿಸಿದರು. ಅದು ಯಾವಾಗಲೂ ಅವಿಭಾಜ್ಯವೇ?","sw.m2b":"<b>ಪ್ರತ್ಯುದಾಹರಣೆ</b>: ಒಂದು ಹೇಳಿಕೆ ತಪ್ಪಾಗುವ ಒಂದೇ ಪ್ರಕರಣ ಸಾಕು, ಎಷ್ಟು ಪ್ರಕರಣಗಳು ಸರಿಯಾಗಿದ್ದರೂ ಆ ಹೇಳಿಕೆ ತಪ್ಪೆಂದು ಸಾಧಿಸುತ್ತದೆ.","sw.m2p":"n = {n}: {v} ಅವಿಭಾಜ್ಯ. ಇದು n = {f1} ವರೆಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆದರೆ ಅದು ಸಾಧನೆ ಅಲ್ಲ!","sw.m2n":"n = {n}: {v} = {f}, <b>ಅವಿಭಾಜ್ಯ ಅಲ್ಲ</b>. ಆದ್ದರಿಂದ \"ಯಾವಾಗಲೂ ಅವಿಭಾಜ್ಯ\" ತಪ್ಪು. ಮೊದಲ ವೈಫಲ್ಯ n = {first}.","sw.m3a":"1 × 1 ಚೌಕದ ಕರ್ಣ, √2, ಒಂದು ಭಿನ್ನರಾಶಿ p ÷ q ಆಗಿದೆಯೇ?","sw.m3b":"<b>ವಿರೋಧಾಭಾಸದ ಸಾಧನೆ</b>: ವಿರುದ್ಧವನ್ನು ಊಹಿಸಿ, ಅದು ಅಸಂಬದ್ಧಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ ಎಂದು ತೋರಿಸು.","sw.m3c":"√2 = p ÷ q ಆದರೆ p × p = 2 × q × q ನಿಖರವಾಗಿ. q = {q} ಇದ್ದಾಗ ಹತ್ತಿರದ p ಮೌಲ್ಯ {p}, ಮತ್ತು p² − 2q² = {d}: ಎಂದಿಗೂ 0 ಅಲ್ಲ. (ಪೂರ್ಣ ಸಾಧನೆ ಅದು ಎಂದಿಗೂ 0 ಆಗದು ಎಂದು ತೋರಿಸುತ್ತದೆ.)","sw.m4a":"ಆನ್‌ಲೈನ್ ಭದ್ರತೆಗೆ ಬಹಳ ದೊಡ್ಡ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳು ಬೇಕು. ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳು ಎಂದಾದರೂ ಮುಗಿಯುತ್ತವೆಯೇ?","sw.m4b":"<b>ವಿರೋಧಾಭಾಸದ ಸಾಧನೆ</b>: ಕೆಲವೇ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳಿವೆ ಎಂದುಕೋ, ನಂತರ ಅವು ಭಾಗಿಸಲಾಗದ ಸಂಖ್ಯೆಯನ್ನು ರಚಿಸು.","sw.m4c":"ಮೊದಲ {k} ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಗುಣಿಸಿ 1 ಕೂಡಿಸು: N = <b>{N}</b>. ಆ ಪ್ರತಿ ಅವಿಭಾಜ್ಯವೂ ಶೇಷ 1 ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ N ನ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು ({f}) ಹೊಸವು. ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳು ಎಂದಿಗೂ ಮುಗಿಯುವುದಿಲ್ಲ.","sw.m5a":"n × n ಸಮ ಸಂಖ್ಯೆಯಾದರೆ, n ಸಮವೇ ಆಗಿರಬೇಕೇ?","sw.m5b":"<b>ಪ್ರತಿಧನಾತ್ಮಕ</b>: \"P ಆದರೆ Q\" ಎಂಬುದು \"Q ಅಲ್ಲದಿದ್ದರೆ P ಅಲ್ಲ\" ಎಂಬುದರ ಅರ್ಥವೇ. ಆದ್ದರಿಂದ ತೋರಿಸು: n ಬೆಸವಾದರೆ, n × n ಬೆಸ.","sw.m5odd":"n = {n}: n × n = {sq}, ಇದು ಬೆಸ, ಹೇಳಿದಂತೆಯೇ.","sw.m5even":"n = {n}: n × n = {sq}, ಇದು ಸಮ, ಮತ್ತು n ಕೂಡ ಸಮ.","sw.m6a":"ಬ್ಲಾಕ್‌ಗಳ ಮೆಟ್ಟಿಲು: 1 + 2 + … + {m}. ಒಟ್ಟು ಯಾವಾಗಲೂ n × (n + 1) ÷ 2 ಆಗುತ್ತದೆಯೇ?","sw.m6b":"<b>ಗಣಿತೀಯ ಅನುಗಮನ</b>, ಡಾಮಿನೊಗಳಂತೆ: ಮೊದಲ ಪ್ರಕರಣ ನಿಜ ಎಂದು, ಮತ್ತು ಪ್ರತಿ ನಿಜ ಪ್ರಕರಣ ಮುಂದಿನದನ್ನು ನಿಜವಾಗಿಸುತ್ತದೆ ಎಂದು ತೋರಿಸು. ಆಗ ಎಲ್ಲವೂ ಬೀಳುತ್ತವೆ.","sw.m6c":"1 + 2 + … + {m} = <b>{S}</b>, ಮತ್ತು {m} × {m1} ÷ 2 = {S}. ಮುಂದಿನ ಮೆಟ್ಟಿಲು, {m1}, ಸೇರಿಸಿದರೂ ನಿಯಮ ನಿಜವಾಗಿಯೇ ಉಳಿಯುತ್ತದೆ.","sw.m7a":"6ⁿ − 1 ಯಾವಾಗಲೂ 5 ರ ಗುಣಕವೇ?","sw.m7b":"<b>ಗಣಿತೀಯ ಅನುಗಮನ</b>: n = 1 ಕ್ಕೆ ನಿಜ (6 − 1 = 5); ಒಂದು n ಗೆ ನಿಜವಾದರೆ, 6 ರಿಂದ ಗುಣಿಸುವುದು ಮುಂದಿನದಕ್ಕೂ ನಿಜವಾಗಿಸುತ್ತದೆ.","sw.m7c":"n = {m}: 6ⁿ − 1 = {v} = 5 × {q}.","sw.m8a":"ಹನೋಯ್ ಗೋಪುರ 2 ರ ಘಾತಗಳಂತೆ ಬೆಳೆಯುತ್ತದೆ. ಒಂದು ಮಾತೃಕೆ ನಿಯಮದ ಪ್ರಕಾರ Aⁿ ನ ಮೇಲಿನ ಸಾಲಿನಲ್ಲಿ 2ⁿ ಮತ್ತು 2ⁿ − 1 ಇರುತ್ತವೆ.","sw.m8b":"<b>ಗಣಿತೀಯ ಅನುಗಮನ</b>: n = 1 ಪರಿಶೀಲಿಸು, ನಂತರ A ಯಿಂದ ಇನ್ನೊಮ್ಮೆ ಗುಣಿಸಿದರೂ ಮಾದರಿ ಉಳಿಯುತ್ತದೆ ಎಂದು ತೋರಿಸು.","sw.m8c":"n = {m}: 2ⁿ = {a} ಮತ್ತು 2ⁿ − 1 = <b>{b}</b> ({m} ತಟ್ಟೆಗಳಿಗೆ ಹನೋಯ್ ಚಲನೆಗಳು).","sw.try":"ಮಾಡಿ ನೋಡು: n ಬದಲಿಸಿ, ಮಾದರಿ ಇನ್ನೂ ನಿಜವೇ ಎಂದು ಪರಿಶೀಲಿಸು.","sw.tryBreak":"ಮಾಡಿ ನೋಡು: n ಬದಲಿಸಿ, ಮಾದರಿ ಇನ್ನೂ ನಿಜವೇ ಎಂದು ಪರಿಶೀಲಿಸು (ಅಥವಾ ಅದು ಎಲ್ಲಿ ಮುರಿಯುತ್ತದೆ ಎಂದು ಹುಡುಕು).",
  "name":"ಸಾಧನೆಯ ವಿಧಾನಗಳು: ನಿಗಮನ, ವಿರೋಧಾಭಾಸ, ಗಣಿತೀಯ ಅನುಗಮನ",
  "fsub":"ಹಂತ ಹಂತವಾಗಿ ನಿಗಮಿಸಿ, ಪ್ರತಿ ಸಂದರ್ಭ ಪರಿಶೀಲಿಸಿ, ಒಂದು ಪ್ರತ್ಯುದಾಹರಣೆ ಹುಡುಕಿ, ವಿರುದ್ಧವನ್ನು ಊಹಿಸಿ, ಅಥವಾ n = 1 ರಿಂದ ಎಲ್ಲ n ಗೆ ಏರಿ",
  "idea":"ಸಾಧನೆ ಒಂದು ಹೇಳಿಕೆ ನೀವು ಪ್ರಯತ್ನಿಸಿದವುಗಳಲ್ಲಷ್ಟೇ ಅಲ್ಲ, ಎಲ್ಲ ಸಂದರ್ಭಗಳಲ್ಲಿ ಸತ್ಯ ಎಂದು ತೋರಿಸುತ್ತದೆ. ನಿಗಮನ ಸತ್ಯಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ; ಪ್ರಕರಣ ಪರಿಶೀಲನೆ ಸೀಮಿತ ಸಂದರ್ಭಗಳನ್ನು ನೋಡುತ್ತದೆ; ಒಂದು ಪ್ರತ್ಯುದಾಹರಣೆ ಹೇಳಿಕೆಯನ್ನು ಖಂಡಿಸುತ್ತದೆ; ವಿರೋಧಾಭಾಸ ವಿರುದ್ಧವನ್ನು ಊಹಿಸಿ ಅಸಂಬದ್ಧತೆ ತಲುಪುತ್ತದೆ; ಪ್ರತಿಧನಾತ್ಮಕ ‘Q ಅಲ್ಲ ⇒ P ಅಲ್ಲ’ ಸಾಧಿಸುತ್ತದೆ; ಅನುಗಮನ P(1), P(k) ⇒ P(k + 1) ಸಾಧಿಸುತ್ತದೆ.",
  "p.md":"ವಿಧಾನ","p.n":"n",
  "ex.street":"🏘️ ಬೀದಿಯಲ್ಲಿ ಬೆಸ ಮನೆ ಸಂಖ್ಯೆಗಳು (ನಿಗಮನ)","ex.tiles":"🧱 ಚೌಕ ಹಾಸುಗಲ್ಲು, ಶೇಷಗಳು (ಪ್ರಕರಣ ಪರಿಶೀಲನೆ)","ex.euler":"🧮 ಆಯ್ಲರ್‌ನ ಅವಿಭಾಜ್ಯ ಸೂತ್ರ (ಪ್ರತ್ಯುದಾಹರಣೆ)","ex.square":"◻️ ಚೌಕದ ಕರ್ಣ: √2 (ವಿರೋಧಾಭಾಸ)","ex.crypto":"🔐 ಭದ್ರತೆಗೆ ಅನಂತ ಅವಿಭಾಜ್ಯಗಳು (ವಿರೋಧಾಭಾಸ)","ex.stairs":"🪜 ಇಟ್ಟಿಗೆ ಮೆಟ್ಟಿಲು: 1 + 2 + … + n (ಅನುಗಮನ)","ex.hanoi":"🗼 ಹನೋಯ್ ಗೋಪುರ: ಮಾತೃಕೆ ಘಾತಗಳು (ಅನುಗಮನ)",
  "v.sum":"ಮೊತ್ತ","v.rem":"n² ÷ 3 ರ ಶೇಷ","v.prime":"ಅವಿಭಾಜ್ಯವೇ?","v.first":"ಮೊದಲ ವೈಫಲ್ಯ","v.fac":"ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು","v.par":"n²",
  "w.yes":"ಹೌದು, ಅವಿಭಾಜ್ಯ","w.no":"ಇಲ್ಲ","w.odd":"ಬೆಸ","w.even":"ಸಮ",
  "c.m.ded":"ನಿಗಮನ","c.m.exh":"ಪ್ರಕರಣ ಪರಿಶೀಲನೆ ಸಾಧನೆ","c.m.cex":"ಪ್ರತ್ಯುದಾಹರಣೆ","c.m.sqrt":"ವಿರೋಧಾಭಾಸದ ಸಾಧನೆ","c.m.prm":"ಅನಂತ ಅವಿಭಾಜ್ಯ ಸಂಖ್ಯೆಗಳು","c.m.ctr":"ಪ್ರತಿಧನಾತ್ಮಕ","c.m.sum":"ಅನುಗಮನ: ಮೊತ್ತಗಳು","c.m.div":"ಅನುಗಮನ: ಭಾಜ್ಯತೆ","c.m.mat":"ಅನುಗಮನ: ಮಾತೃಕೆ ಘಾತಗಳು",
  "c.case":"ಸಂದರ್ಭ","c.rem":"ಶೇಷ","c.never":"ಎಂದಿಗೂ ಇಲ್ಲ","c.prime":"ಅವಿಭಾಜ್ಯ","c.lowest":"ಸರಳತಮ ರೂಪ","c.even":"ಸಮ","c.both":"ಎರಡೂ ಸಮ","c.contra":"ವಿರೋಧಾಭಾಸ!","c.assume":"p₁ … pₖ ಮಾತ್ರ ಅವಿಭಾಜ್ಯಗಳು ಎಂದು ಊಹಿಸಿ","c.newp":"ಆದ್ದರಿಂದ ಹೊಸ ಅವಿಭಾಜ್ಯ ಇದೆ","c.st1":"n² ಸಮವಾದರೆ n ಸಮ","c.st2":"n ಬೆಸವಾದರೆ n² ಬೆಸ","c.base":"ಆಧಾರ ಹಂತ","c.moves":"ಚಲನೆಗಳು",
  "t1.ded":"{a} + {b} = {s} = 4 × {m}: ಬೆಸ ಸಂಖ್ಯೆಗಳು 2n + 1, 2n + 3 ರ ಮೊತ್ತ ಯಾವಾಗಲೂ 4(n + 1).","t2.ded":"ನಿಗಮನ ಎಲ್ಲ n ಗೆ ಒಮ್ಮೆಗೇ ಸರಿಯಾಗುವ ಬೀಜಗಣಿತ ಬಳಸುತ್ತದೆ; n = {n} ಪರೀಕ್ಷೆ ಉದಾಹರಣೆ, ಸಾಧನೆ ಅಲ್ಲ.",
  "t1.exh":"ಪ್ರತಿ ಪೂರ್ಣ ಸಂಖ್ಯೆ 3k, 3k + 1 ಅಥವಾ 3k + 2. ಇಲ್ಲಿ n = {n} ಸಂದರ್ಭ {r} ರಲ್ಲಿದೆ, n² = {sq} ರ ಶೇಷ {rem}.","t2.exh":"ಸಂದರ್ಭಗಳು ಎಲ್ಲವನ್ನೂ ಒಳಗೊಳ್ಳುವುದರಿಂದ ಇದು ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಮೂರು ಬೀಜಗಣಿತ ಪರೀಕ್ಷೆಗಳು ಅನಂತ ಸಂಖ್ಯೆಗಳಿಗೆ ಸಾಧಿಸುತ್ತವೆ.",
  "t1.cexp":"n = {n}: n² + n + 41 = {v} ಅವಿಭಾಜ್ಯ. ಇದು n = 0 ರಿಂದ {first} − 1 ವರೆಗೆ ಸರಿ — ಆದರೆ ಅದು ಸಾಧನೆ ಅಲ್ಲ!","t1.cexc":"n = {n}: n² + n + 41 = {v} = {f}, ಅವಿಭಾಜ್ಯ ಅಲ್ಲ. ಒಂದು ಪ್ರತ್ಯುದಾಹರಣೆ ‘ಯಾವಾಗಲೂ ಅವಿಭಾಜ್ಯ’ ಎಂಬುದನ್ನು ಖಂಡಿಸುತ್ತದೆ. ಮೊದಲನೆಯದು n = {first}.","t2.cex":"ನಲವತ್ತು ಸರಿಯಾದ ಸಂದರ್ಭಗಳು ಏನನ್ನೂ ಸಾಧಿಸುವುದಿಲ್ಲ; ‘ಎಲ್ಲಕ್ಕೂ’ ಎಂಬ ಹೇಳಿಕೆ ಖಂಡಿಸಲು ಒಂದು ತಪ್ಪು ಸಂದರ್ಭ ಸಾಕು.",
  "t1.sqrt":"q = {q} ಗೆ ಹತ್ತಿರದ p = {p}, p² − 2q² = {d}, ಎಂದಿಗೂ 0 ಅಲ್ಲ: ಯಾವ ಭಿನ್ನರಾಶಿಯ ವರ್ಗವೂ ನಿಖರವಾಗಿ 2 ಅಲ್ಲ.","t2.sqrt":"ವಿರೋಧಾಭಾಸ: √2 = p ÷ q ಸರಳತಮ ರೂಪದಲ್ಲಿ ಎಂದು ಊಹಿಸಿ; ಆಗ p, q ಎರಡೂ ಸಮ — ಇದು ‘ಸರಳತಮ’ ಕ್ಕೆ ವಿರುದ್ಧ.",
  "t1.prm":"ಮೊದಲ {k} ಅವಿಭಾಜ್ಯಗಳನ್ನು ಗುಣಿಸಿ 1 ಕೂಡಿಸಿ: N = {N}. ಅವುಗಳಲ್ಲಿ ಯಾವುದರಿಂದ ಭಾಗಿಸಿದರೂ ಶೇಷ 1.","t2.prm":"ಆದ್ದರಿಂದ N ಅವಿಭಾಜ್ಯ ಅಥವಾ ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲದ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ ಇದೆ ({f}). ಯಾವ ಸೀಮಿತ ಪಟ್ಟಿಯೂ ಪೂರ್ಣವಲ್ಲ: ಅವಿಭಾಜ್ಯಗಳು ಅನಂತ.",
  "t1.ctro":"n = {n} ಬೆಸ, n² = {sq} ಬೆಸ — ಪ್ರತಿಧನಾತ್ಮಕ ಹೇಳುವಂತೆ.","t1.ctre":"n = {n} ಸಮ, n² = {sq} ಸಮ.","t2.ctr":"‘P ಆದರೆ Q’ ಎಂಬುದು ‘Q ಅಲ್ಲದಿದ್ದರೆ P ಅಲ್ಲ’ ಕ್ಕೆ ಸಮಾನ. ‘n ಬೆಸ ⇒ n² ಬೆಸ’ ಸಾಧಿಸುವುದು ಸುಲಭ; ಅದೇ ‘n² ಸಮ ⇒ n ಸಮ’ ಸಾಧಿಸುತ್ತದೆ.",
  "t1.sum":"1 + 2 + … + {M} = {S} = {M} × ({M} + 1) ÷ 2. ಎರಡು ಮೆಟ್ಟಿಲುಗಳು n × (n + 1) ಆಯತವಾಗುತ್ತವೆ.","t2.sum":"ಅನುಗಮನ: ಆಧಾರ ಹಂತ n = 1 ತೋರಿಸಿ, ನಂತರ k ಗೆ ಸತ್ಯವಾದರೆ k + 1 ಕೂಡಿಸಿದರೂ ಸತ್ಯ ಎಂದು ತೋರಿಸಿ. ಡೊಮಿನೊಗಳಂತೆ ಎಲ್ಲ ಸಂದರ್ಭಗಳೂ ಬೀಳುತ್ತವೆ.",
  "t1.div":"n = {M} ಗೆ 6ⁿ − 1 = {v}, ಇದು 5 ರ ಅಪವರ್ತ್ಯ.","t2.div":"ಅನುಗಮನ ಹಂತ: 6ᵏ⁺¹ − 1 = 6(6ᵏ − 1) + 5. 6ᵏ − 1, 5 ರ ಅಪವರ್ತ್ಯವಾದರೆ ಬಲಭಾಗ ಪೂರ್ತಿಯೂ.",
  "t1.mat":"n = {M} ಗೆ Aⁿ ನ ಮೇಲಿನ ಸಾಲು 2ⁿ = {a}, 2ⁿ − 1 = {b}.","t2.mat":"Aᵏ ಅನ್ನು ಒಮ್ಮೆ A ಯಿಂದ ಗುಣಿಸಿ: [2ᵏ⁺¹  2ᵏ⁺¹ − 1; 0 1] ಮಾದರಿ ಬರುತ್ತದೆ; ಆದ್ದರಿಂದ ಅನುಗಮನ ಎಲ್ಲ n ಗೆ ಸೂತ್ರ ಸಾಧಿಸುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಇದು ಎಲ್ಲ ಸಂದರ್ಭಗಳ ಸಾಧನೆಯೇ, ಅಥವಾ ಕೆಲವು ಸಂದರ್ಭಗಳ ಪುರಾವೆ ಮಾತ್ರವೇ? ಯಾವ ವಿಧಾನ ಸೂಕ್ತ, ಏಕೆ?",
  "t4.street":"ಬೀದಿಯ ಒಂದು ಬದಿಯ ಮನೆ ಸಂಖ್ಯೆಗಳು ಕ್ರಮಾಗತ ಬೆಸ ಸಂಖ್ಯೆಗಳು; ಆದ್ದರಿಂದ ಇಬ್ಬರು ನೆರೆಯವರ ಮೊತ್ತ ಯಾವಾಗಲೂ 4 ರ ಅಪವರ್ತ್ಯ.",
  "t4.tiles":"ಒಗಟು ರಚಿಸುವವರು ಮತ್ತು ಗಣಕಗಳು ಇಂಥ ಶೇಷ ಪರೀಕ್ಷೆಯಿಂದ ಅಸಾಧ್ಯ ಉತ್ತರಗಳನ್ನು ಬೇಗ ತೆಗೆಯುತ್ತಾರೆ.",
  "t4.euler":"ಆಯ್ಲರ್ ಸೂತ್ರ n = 0 ರಿಂದ 39 ರವರೆಗೆ ಅವಿಭಾಜ್ಯ ಕೊಡುತ್ತದೆ, n = 40 ರಲ್ಲಿ ವಿಫಲ: ಮಾದರಿಗಳು ಮೋಸಗೊಳಿಸಬಹುದು.",
  "t4.square":"1 m ಚೌಕ ಹಾಸುಗಲ್ಲಿನ ಕರ್ಣ √2 m: ಭಿನ್ನರಾಶಿಗಳ ಗುರುತಿನ ಯಾವ ಅಳತೆಪಟ್ಟಿಯೂ ಇದನ್ನು ನಿಖರವಾಗಿ ಅಳೆಯದು.",
  "t4.crypto":"ಅಂತರ್ಜಾಲ ಭದ್ರತಾ ಕೀಲಿಗಳು ಬೃಹತ್ ಅವಿಭಾಜ್ಯಗಳನ್ನು ಬಳಸುತ್ತವೆ; ಯೂಕ್ಲಿಡ್‌ನ ಸಾಧನೆ ಅವು ಎಂದಿಗೂ ಮುಗಿಯವು ಎಂದು ಖಾತರಿ ನೀಡುತ್ತದೆ.",
  "t4.stairs":"ನಿರ್ಮಾಪಕರು, ಆಟ ವಿನ್ಯಾಸಕರು ಮೆಟ್ಟಿಲು ಅಥವಾ ಡಬ್ಬಿಗಳ ತ್ರಿಭುಜದ ಇಟ್ಟಿಗೆ ಎಣಿಸಲು 1 + 2 + … + n ಬಳಸುತ್ತಾರೆ.",
  "t4.hanoi":"n ತಟ್ಟೆಗಳ ಹನೋಯ್ ಗೋಪುರಕ್ಕೆ 2ⁿ − 1 ಚಲನೆಗಳು: ಮಾತೃಕೆ ಘಾತ ಇದನ್ನು ಎಲ್ಲ n ಗೆ ಸಾಧಿಸುತ್ತದೆ.",
  "q1.ded":"ಫಲಕದಲ್ಲಿ: {a}, {b} ನಂತಹ ಕ್ರಮಾಗತ ಬೆಸ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 4 ರ ಅಪವರ್ತ್ಯ ಎಂದು ಸಾಧಿಸಿ.",
  "q1.exh":"ಫಲಕದಲ್ಲಿ: n = {n} ಯಾವ ಸಂದರ್ಭದಲ್ಲಿದೆ (3k, 3k + 1 ಅಥವಾ 3k + 2), n² ÷ 3 ರ ಶೇಷ ಎಷ್ಟು?",
  "q1.cex":"ಫಲಕದಲ್ಲಿ: n = {n} ಆದಾಗ n² + n + 41 ಅವಿಭಾಜ್ಯವೇ?",
  "q1.sqrt":"ಫಲಕದಲ್ಲಿ: q = {q}. q√2 ಗೆ ಹತ್ತಿರದ ಪೂರ್ಣಾಂಕ p ಕಂಡುಹಿಡಿದು p² ≠ 2q² ಎಂದು ತೋರಿಸಿ.",
  "q1.prm":"ಫಲಕದಲ್ಲಿ: ಮೊದಲ {k} ಅವಿಭಾಜ್ಯಗಳನ್ನು ಗುಣಿಸಿ 1 ಕೂಡಿಸಿ. ಫಲಿತಾಂಶದ ಚಿಕ್ಕ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.ctr":"ಫಲಕದಲ್ಲಿ: ‘n² ಸಮವಾದರೆ n ಸಮ’ ದ ಪ್ರತಿಧನಾತ್ಮಕ ಬರೆದು n = {n} ಗೆ ಬಳಸಿ. n² ಸಮವೇ ಬೆಸವೇ?",
  "q1.sum":"ಫಲಕದಲ್ಲಿ: 1 + 2 + … + n = n(n + 1) ÷ 2 ಎಂದು ಅನುಗಮನದಿಂದ ಸಾಧಿಸಿ, n = {n} ಗೆ ಮೊತ್ತ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.div":"ಫಲಕದಲ್ಲಿ: 6ⁿ − 1, 5 ರಿಂದ ಭಾಜ್ಯ ಎಂದು ಅನುಗಮನದಿಂದ ಸಾಧಿಸಿ, n = {n} ಪರೀಕ್ಷಿಸಿ.",
  "q1.mat":"ಫಲಕದಲ್ಲಿ: A = [2 1; 0 1]. Aⁿ = [2ⁿ  2ⁿ − 1; 0 1] ಎಂದು ಅನುಗಮನದಿಂದ ಸಾಧಿಸಿ, n = {n} ಗೆ Aⁿ ಬರೆಯಿರಿ.",
  "q2":"ಖಂಡಿಸಿ: ‘ಪ್ರತಿ ಪೂರ್ಣ ಸಂಖ್ಯೆ n ≥ 0 ಗೆ {e} ಅವಿಭಾಜ್ಯ’. ಅತಿ ಚಿಕ್ಕ ಪ್ರತ್ಯುದಾಹರಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"√{p} ಅಭಾಗಲಬ್ಧ ಎಂದು ವಿರೋಧಾಭಾಸದಿಂದ ಸಾಧಿಸಿ.",
  "q4":"ಅನುಗಮನದಿಂದ ಸಾಧಿಸಿ: {e}. ನಂತರ n = {n} ಗೆ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಎಲ್ಲ n ≥ 1 ಗೆ {a}ⁿ − 1, {d} ಯಿಂದ ಭಾಜ್ಯ ಎಂದು ಅನುಗಮನದಿಂದ ಸಾಧಿಸಿ, n = {n} ಪರೀಕ್ಷಿಸಿ.",
  "q6":"ಯಾವುದೇ ವರ್ಗವನ್ನು 4 ರಿಂದ ಭಾಗಿಸಿದರೆ ಶೇಷ 0 ಅಥವಾ 1 ಎಂದು ಪ್ರಕರಣ ಪರಿಶೀಲನೆಯಿಂದ ಸಾಧಿಸಿ. {n}² ರ ಶೇಷ ಎಷ್ಟು?",
  "s.prime":"{v} ಗೆ ಅದರ ವರ್ಗಮೂಲದವರೆಗೆ ಅಪವರ್ತನ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅವಿಭಾಜ್ಯ","s.try":"ಮೌಲ್ಯಕ್ಕೆ ಅಪವರ್ತನ ಸಿಗುವವರೆಗೆ n = 0, 1, 2, … ಪ್ರಯತ್ನಿಸಿ",
  "s.contr":"a, b ಎರಡೂ {p} ರ ಅಪವರ್ತ್ಯಗಳು — ಸರಳತಮ ರೂಪಕ್ಕೆ ವಿರುದ್ಧ","a.irr":"√{p} ಅಭಾಗಲಬ್ಧ"
 }
},
kw:{
  en:{law:["proof by","disproof","mathematical induction","by induction","proof by contradiction","contrapositive","proof by exhaustion","proof by deduction","infinitely many primes"],
    ex:{street:["odd house numbers","consecutive odd numbers","house numbers"],tiles:["square floor tiles","remainder 2","proof by exhaustion"],euler:["n² + n + 41","euler's prime formula","always prime"],square:["√2 is irrational","root 2 is irrational","square tile"],crypto:["infinitely many primes","internet security","first 6 primes"],stairs:["stairs of blocks","1 + 2 + ... + n","sum of the first n"],hanoi:["tower of hanoi","hanoi","matrix powers"]},
    prw:["proof by","disproof","mathematical induction"],param:{n:["number"]}},
  es:{law:["demostración por","inducción matemática","por inducción","por contradicción","contrarrecíproco","por agotamiento"],
    ex:{street:["números de casas","impares consecutivos"],tiles:["baldosas cuadradas","por agotamiento"],euler:["fórmula de euler","n² + n + 41"],square:["√2 es irracional","baldosa cuadrada"],crypto:["infinitos primos","seguridad en internet"],stairs:["escalera de bloques","1 + 2 + ... + n"],hanoi:["torre de hanói","torre de hanoi"]},
    prw:["demostración por","inducción matemática","por inducción"],param:{n:["número"]}},
  hi:{law:["गणितीय आगमन","विरोधाभास द्वारा","प्रत्युदाहरण","प्रतिधनात्मक","समाप्ति विधि","निगमन"],
    ex:{street:["मकान संख्या","क्रमागत विषम"],tiles:["वर्गाकार टाइल","शेषफल"],euler:["ऑयलर","n² + n + 41"],square:["√2 अपरिमेय","वर्ग का विकर्ण"],crypto:["अनंत अभाज्य","इंटरनेट सुरक्षा"],stairs:["सीढ़ी","1 + 2 + ... + n"],hanoi:["हनोई"]},
    prw:["गणितीय आगमन","विरोधाभास द्वारा प्रमाण","प्रत्युदाहरण से खंडन","समाप्ति द्वारा प्रमाण","निगमन द्वारा प्रमाण"],param:{n:["संख्या"]}},
  te:{law:["గణితానుగమనం","విరోధాభాసం","ప్రతిధనాత్మక","సందర్భ పరిశీలన","నిగమనం"],
    ex:{street:["ఇంటి నంబర్లు","వరుస బేసి"],tiles:["చతురస్ర టైల్","శేషం"],euler:["ఆయిలర్","n² + n + 41"],square:["√2 అకరణీయ","చతురస్ర కర్ణం"],crypto:["అనంతమైన ప్రధాన","అంతర్జాల భద్రత"],stairs:["మెట్లు","1 + 2 + ... + n"],hanoi:["హనోయ్"]},
    prw:["గణితానుగమన","విరోధాభాసం ద్వారా నిరూపణ","ప్రత్యుదాహరణతో ఖండన","సందర్భ పరిశీలన నిరూపణ"],param:{n:["సంఖ్య"]}},
  ta:{law:["கணிதத் தொகுத்தறிதல்","முரண்பாட்டு நிரூபணம்","எதிர்நிலை மாற்று","நிலை ஆய்வு","உய்த்தறிதல்"],
    ex:{street:["வீட்டு எண்கள்","தொடர்ச்சியான ஒற்றை"],tiles:["சதுர ஓடுகள்","மீதி"],euler:["ஆய்லர்","n² + n + 41"],square:["√2 விகிதமுறா","சதுர ஓடு மூலைவிட்டம்"],crypto:["முடிவற்ற பகா","இணையப் பாதுகாப்பு"],stairs:["படிக்கட்டு","1 + 2 + ... + n"],hanoi:["ஹனோய்"]},
    prw:["கணிதத் தொகுத்தறிதல்","முரண்பாட்டு நிரூபணம்","நிலை ஆய்வு நிரூபணம்"],param:{n:["எண்"]}},
  kn:{law:["ಗಣಿತೀಯ ಅನುಗಮನ","ವಿರೋಧಾಭಾಸ","ಪ್ರತ್ಯುದಾಹರಣೆ","ಪ್ರತಿಧನಾತ್ಮಕ","ಪ್ರಕರಣ ಪರಿಶೀಲನೆ","ನಿಗಮನ"],
    ex:{street:["ಮನೆ ಸಂಖ್ಯೆ","ಬೆಸ ಮನೆ"],tiles:["ಚೌಕ ನೆಲಹಾಸು","ಹಾಸುಗಲ್ಲು"],euler:["ಆಯ್ಲರ್","n² + n + 41"],square:["√2 ಅಭಾಗಲಬ್ಧ","ಚೌಕದ ಕರ್ಣ"],crypto:["ಅನಂತ ಅವಿಭಾಜ್ಯ","ಅಂತರ್ಜಾಲ ಭದ್ರತೆ"],stairs:["ಮೆಟ್ಟಿಲು","1 + 2 + ... + n"],hanoi:["ಹನೋಯ್"]},
    prw:["ಗಣಿತೀಯ ಅನುಗಮನ","ನಿಗಮನ ಸಾಧನೆ","ಪ್ರಕರಣ ಪರಿಶೀಲನೆ ಸಾಧನೆ","ವಿರೋಧಾಭಾಸದ ಸಾಧನೆ"],param:{n:["ಸಂಖ್ಯೆ"]}}
}
});
})(window.TB);
