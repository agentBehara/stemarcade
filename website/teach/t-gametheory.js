// Game Theory: Zero-Sum Pay-off Matrices, Dominance, Play-Safe, Saddle Points and Mixed Strategies — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
// Contexts are sports and business only (no betting).
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='gametheory', tx=TB.tr(ID), J='⁠';
const MD=['A ≥ A′ ⇒ ✗','ma'+J+'x mi'+J+'n = mi'+J+'n ma'+J+'x ?','p, 1 − p'], MK=['dom','safe','mix'], mi=v=>Math.max(0,MD.indexOf(v));
const MAT={penalty:[[55,95],[90,60]],tennis:[[30,80],[70,40]],shops:[[2,5],[3,4],[-1,6]],cricket:[[3,1,4],[2,0,3],[5,-1,2]],ads:[[4,-2],[-1,3],[1,-3]]};
const sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
// play-safe, dominance and the 2 × n graphical method
const solve=(M,p)=>{ const m=M.length, n=M[0].length, rmin=M.map(r=>Math.min(...r)), cmax=M[0].map((_,j)=>Math.max(...M.map(r=>r[j])));
  const lo=Math.max(...rmin), hi=Math.min(...cmax), ri=rmin.indexOf(lo), cj=cmax.indexOf(hi), saddle=lo===hi;
  let R=[...Array(m).keys()], C=[...Array(n).keys()]; const steps=[]; let ch=true;
  while(ch){ ch=false;
    for(const i of R) for(const k of R) if(i!==k&&C.every(j=>M[i][j]<=M[k][j])&&C.some(j=>M[i][j]<M[k][j])){ steps.push(['r',i,k]); R=R.filter(x=>x!==i); ch=true; break; }
    if(ch) continue;
    for(const j of C) for(const k of C) if(j!==k&&R.every(i=>M[i][j]>=M[i][k])&&R.some(i=>M[i][j]>M[i][k])){ steps.push(['c',j,k]); C=C.filter(x=>x!==j); ch=true; break; } }
  const out={rmin,cmax,lo,hi,ri,cj,saddle,steps,R,C};
  if(R.length===2&&C.length>=2&&!saddle){ const [i1,i2]=R, L=C.map(j=>[M[i1][j],M[i2][j]]), env=q=>Math.min(...L.map(([a,b])=>a*q+b*(1-q)));
    const cand=[0,1]; for(let x=0;x<L.length;x++) for(let y=x+1;y<L.length;y++){ const d=(L[x][0]-L[x][1])-(L[y][0]-L[y][1]); if(Math.abs(d)>1e-12){ const q=(L[y][1]-L[x][1])/d; if(q>0&&q<1) cand.push(q); } }
    let bq=0, bv=-Infinity; cand.forEach(q=>{ const v=env(q); if(v>bv+1e-12){ bv=v; bq=q; } });
    Object.assign(out,{mixed:true,i1,i2,L,ps:bq,V:bv,Ep:env(p)});
    if(C.length===2){ const [a,b]=L[0], [c,d]=L[1]; const den=(a-c)-(b-d); out.qs=Math.abs(den)>1e-12?(b-d)/(b-d-(a-c)):NaN; } }
  else out.mixed=false;
  return out; };
TB.topic({
id:ID, subj:'math', ord:176, short:"ma⁠x mi⁠n = mi⁠n ma⁠x",
hint:[],
route:[{re:'game theory|pay-?off matrix|zero[- ]sum|saddle point|play[- ]safe|mixed strateg|dominated strateg|value of the game|teor[ií]a de juegos|matriz de pagos|suma cero|punto de silla|estrategia mixta|estrategia dominada|valor del juego',kw:'gmw',s:30}],
formula:'ma⁠x mi⁠n aᵢⱼ ≤ V ≤ mi⁠n ma⁠x aᵢⱼ,  p·a₁ⱼ + (1 − p)·a₂ⱼ ≥ V',
params:{ md:{l:'p.md',choice:MD}, v:{l:'p.v',u:'',min:-10,max:100,step:1}, p:{l:'p.p',u:'',min:0,max:1,step:0.05} },
examples:[
  {id:'penalty',set:{md:MD[2],v:55,p:0.5}},
  {id:'tennis',set:{md:MD[2],v:30,p:0.5}},
  {id:'shops',set:{md:MD[1],v:2,p:0.5}},
  {id:'cricket',set:{md:MD[0],v:3,p:0.5}},
  {id:'ads',set:{md:MD[0],v:4,p:0.5}}
],
calc(p){ const mo=mi(p.md); return {mo,p:p.p}; },
vals(p,r0,e){ const r=this.ex(p,e), S=r.S, L=this.lab(e);
  const a=[[tx('v.maximin'),String(S.lo)+' ('+L.R[S.ri]+')'],[tx('v.minimax'),String(S.hi)+' ('+L.C[S.cj]+')'],[tx('v.saddle'),S.saddle?tx('w.yes')+', V = '+S.lo:tx('w.no')]];
  if(S.steps.length) a.push([tx('v.removed'),S.steps.map(x=>x[0]==='r'?L.R[x[1]]:L.C[x[1]]).join(', ')]);
  if(S.mixed) a.push(['p*',fmt(S.ps,4)],['V',fmt(S.V,3)],['E(p = '+fmt(p.p)+')',fmt(S.Ep,3)]);
  return a; },
ex(p,e){ const M=(MAT[e.id]||MAT.penalty).map(r=>r.slice()); M[0][0]=Math.round(p.v); return {M,S:solve(M,p.p)}; },
lab(e){ const M=MAT[e.id]||MAT.penalty; return {R:M.map((_,i)=>tx('l.'+e.id+'.r'+i)),C:M[0].map((_,j)=>tx('l.'+e.id+'.c'+j))}; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,e){ const r=this.ex(p,e), S=r.S, L=this.lab(e), mo=mi(p.md), f3=v=>fmt(v,3).replace(/^-/,'−'), out=[], W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and labels are filled in with {placeholders}.
  out.push((['penalty','tennis','shops','cricket','ads'].includes(e.id)?W('st_'+e.id):'')+' '+W('zero'));
  if(mo===0){ out.push(W('dom'));
    out.push(S.steps.length?W('crossed',{l:S.steps.map(x=>x[0]==='r'?L.R[x[1]]:L.C[x[1]]).join(', ')}):W('noCross')); }
  else if(mo===1||!S.mixed){ out.push(W('safe',{lo:S.lo,r:L.R[S.ri],hi:S.hi,c:L.C[S.cj]}));
    out.push(W(S.saddle?'saddle':'noSaddle',{lo:S.lo,hi:S.hi})); }
  else { out.push(W('mix'));
    out.push(W('best',{r1:L.R[S.i1],p1:fmt(S.ps*100,1),r2:L.R[S.i2],p2:fmt((1-S.ps)*100,1),V:f3(S.V),p:fmt(p.p),Ep:f3(S.Ep)})); }
  out.push(W('try'));
  return out; },
talk(p,r0,e){ const r=this.ex(p,e), S=r.S, L=this.lab(e), mo=mi(p.md);
  const o={lo:S.lo,hi:S.hi,R:L.R[S.ri],C:L.C[S.cj],seq:S.steps.map(x=>x[0]==='r'?L.R[x[1]]+' ≤ '+L.R[x[2]]:L.C[x[1]]+' ≥ '+L.C[x[2]]).join('; ')||'—',
    ps:fmt(S.ps,4),qs:fmt(1-S.ps,4),V:fmt(S.V,3),pp:fmt(p.p),E:fmt(S.Ep,3),a:Math.round(p.v),R1:S.mixed?L.R[S.i1]:'',R2:S.mixed?L.R[S.i2]:''};
  const k1=mo===0?(S.steps.length?'t1.dom':'t1.domN'):mo===1?(S.saddle?'t1.safe':'t1.safeN'):(S.mixed?'t1.mix':'t1.mixN');
  return [tx(k1,o),tx('t2.'+MK[mo],o),tx('t3'),tx('t4.'+e.id)]; },
draw(c,W,H,p,r0,t,e){
  sky(c,W,H); c.save(); const fin=t>=999, mo=mi(p.md), r=this.ex(p,e), M=r.M, S=r.S, L=this.lab(e), m=M.length, n=M[0].length;
  label(c,{penalty:'⚽',tennis:'🎾',shops:'🏪',cricket:'🏏',ads:'📺'}[e.id]+' '+tx('c.m.'+MK[mo]),220,28,THEME.gold,17);
  const x0=40, y0=110, cw=Math.min(120,(mo===2?420:560)/(n+2)), ch=56, lw=150;
  label(c,tx('c.A'),x0+70,y0-46,THEME.vel,14); label(c,tx('c.B'),x0+lw+cw*n/2,y0-46,THEME.force,14);
  const nSteps=fin?S.steps.length:Math.min(S.steps.length,Math.floor((t%(S.steps.length*1.5+3))/1.5));
  const goneR=new Set(), goneC=new Set(); S.steps.slice(0,nSteps).forEach(x=>(x[0]==='r'?goneR:goneC).add(x[1]));
  c.font='800 15px '+CF; c.textBaseline='middle';
  for(let j=0;j<n;j++){ c.fillStyle=THEME.force; c.textAlign='center'; c.fillText(L.C[j],x0+lw+cw*j+cw/2,y0-16,cw-6); }
  for(let i=0;i<m;i++){ const y=y0+ch*i; c.font='800 15px '+CF; c.fillStyle=THEME.vel; c.textAlign='right'; c.fillText(L.R[i],x0+lw-10,y+ch/2,lw-14);
    for(let j=0;j<n;j++){ const x=x0+lw+cw*j, gone=mo===0&&(goneR.has(i)||goneC.has(j)), sad=mo===1&&S.saddle&&i===S.ri&&j===S.cj&&(fin||Math.floor(t*2)%2===0);
      c.fillStyle=sad?'rgba(255,201,77,0.45)':THEME.panel; rr(c,x+3,y+3,cw-6,ch-6,8); c.fill(); c.globalAlpha=gone?0.3:1; c.fillStyle=i===0&&j===0?THEME.gold:THEME.ink; c.textAlign='center'; c.font='800 20px '+CF; c.fillText(String(M[i][j]),x+cw/2,y+ch/2); c.globalAlpha=1; } }
  if(mo===0){ goneR.forEach(i=>{ c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(x0+lw,y0+ch*i+ch/2); c.lineTo(x0+lw+cw*n,y0+ch*i+ch/2); c.stroke(); }); goneC.forEach(j=>{ c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(x0+lw+cw*j+cw/2,y0); c.lineTo(x0+lw+cw*j+cw/2,y0+ch*m); c.stroke(); }); }
  if(mo===1){ c.font='800 16px '+CF; c.textAlign='center'; label(c,tx('c.rmin'),x0+lw+cw*n+cw/2,y0-16,THEME.good,13); for(let i=0;i<m;i++){ c.fillStyle=i===S.ri?THEME.good:THEME.muted; c.fillText(String(S.rmin[i]),x0+lw+cw*n+cw/2,y0+ch*i+ch/2); }
    label(c,tx('c.cmax'),x0+70,y0+ch*m+ch/2,THEME.fric,13); for(let j=0;j<n;j++){ c.fillStyle=j===S.cj?THEME.fric:THEME.muted; c.fillText(String(S.cmax[j]),x0+lw+cw*j+cw/2,y0+ch*m+ch/2); } }
  if(mo===2&&S.mixed){ const gx0=560, gx1=920, gy0=110, gy1=430, vals=S.L.flat(), lo=Math.min(...vals), hi=Math.max(...vals), pad=(hi-lo)*0.1||1, Y=v=>gy1-(v-lo+pad)/(hi-lo+2*pad)*(gy1-gy0), X=q=>gx0+q*(gx1-gx0);
    c.fillStyle=THEME.panel; c.fillRect(gx0,gy0,gx1-gx0,gy1-gy0); const cols=[THEME.force,THEME.vel,THEME.fric,THEME.good];
    S.L.forEach(([a,b],k)=>{ c.strokeStyle=cols[k%4]; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(b)); c.lineTo(X(1),Y(a)); c.stroke(); label(c,L.C[S.C[k]],gx1-40,Y(a)-12-k*4,cols[k%4],12); });
    c.strokeStyle=THEME.gold; c.lineWidth=5; c.beginPath(); for(let i=0;i<=100;i++){ const q=i/100, v=Math.min(...S.L.map(([a,b])=>a*q+b*(1-q))); i?c.lineTo(X(q),Y(v)):c.moveTo(X(q),Y(v)); } c.stroke();
    const qa=fin?p.p:(Math.sin(t*0.9)*0.5+0.5); c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(qa),Y(Math.min(...S.L.map(([a,b])=>a*qa+b*(1-qa)))),7,0,7); c.fill();
    c.strokeStyle=THEME.good; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(X(S.ps),gy0); c.lineTo(X(S.ps),gy1); c.stroke(); c.setLineDash([]);
    label(c,'p* = '+fmt(S.ps,3)+', V = '+fmt(S.V,3),X(S.ps),gy0-14,THEME.good,14); c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.fillText('p = 0',gx0+20,gy1+16); c.fillText('p = 1',gx1-20,gy1+16);
    label(c,'p → '+L.R[S.i1]+', 1 − p → '+L.R[S.i2],(gx0+gx1)/2,gy1+40,THEME.vel,13); }
  const Lr=mo===0?[tx('c.dom'),...S.steps.slice(0,Math.max(1,nSteps)).map(x=>x[0]==='r'?`✗ ${L.R[x[1]]} ≤ ${L.R[x[2]]}`:`✗ ${L.C[x[1]]} ≥ ${L.C[x[2]]}`)]
    :mo===1?[`${tx('v.maximin')}: ${S.lo}`,`${tx('v.minimax')}: ${S.hi}`,S.saddle?`${tx('v.saddle')}: V = ${S.lo}`:`${S.lo} < V < ${S.hi}`]
    :S.mixed?[`p = ${fmt(p.p)}: E = ${fmt(S.Ep,3)}`,`p* = ${fmt(S.ps,4)}, V = ${fmt(S.V,3)}`]:[tx('c.nomix')];
  if(mo!==2||!S.mixed) readout(c,Lr,600,110); else readout(c,Lr,40,y0+ch*m+30);
  c.restore(); },
problems(p,r0,e){ const r=this.ex(p,e), S=r.S, L=this.lab(e), mo=mi(p.md), M=r.M; let cur;
  const rows=M.map((row,i)=>L.R[i]+': '+row.join(', ')).join(' | ');
  if(mo===0) cur={from:true,q:tx('q1.dom',{a:Math.round(p.v)}),steps:[rows,S.steps.length?S.steps.map(x=>x[0]==='r'?`✗ ${L.R[x[1]]} (≤ ${L.R[x[2]]})`:`✗ ${L.C[x[1]]} (≥ ${L.C[x[2]]})`).join(', '):tx('s.nodom')],ans:S.R.map(i=>L.R[i]).join(', ')+' × '+S.C.map(j=>L.C[j]).join(', ')};
  else if(mo===1) cur={from:true,q:tx('q1.safe',{a:Math.round(p.v)}),steps:[tx('c.rmin')+': '+S.rmin.join(', ')+' → '+S.lo,tx('c.cmax')+': '+S.cmax.join(', ')+' → '+S.hi],ans:S.saddle?tx('w.yes')+', V = '+S.lo:tx('w.no')+' ('+S.lo+' ≠ '+S.hi+')'};
  else cur=S.mixed?{from:true,q:tx('q1.mix',{a:Math.round(p.v)}),steps:[S.L.map(([a,b],k)=>`${L.C[S.C[k]]}: E = ${a}p + ${b}(1 − p)`).join(';  '),`p* = ${fmt(S.ps,4)},  V = ${fmt(S.V,3)}`],ans:`p = ${fmt(S.ps,4)}, V = ${fmt(S.V,3)}`}
    :{from:true,q:tx('q1.mix',{a:Math.round(p.v)}),steps:[tx('c.rmin')+': '+S.rmin.join(', ')+' → '+S.lo,tx('c.cmax')+': '+S.cmax.join(', ')+' → '+S.hi],ans:tx('c.nomix')};
  const M2=[[rint(-3,6),rint(-3,6),rint(-3,6)],[rint(-3,6),rint(-3,6),rint(-3,6)]], S2=solve(M2,0.5);
  const q2={q:tx('q2',{m:M2.map(x=>'['+x.join(', ')+']').join(' ')}),steps:[tx('c.rmin')+': '+S2.rmin.join(', ')+' → '+S2.lo,tx('c.cmax')+': '+S2.cmax.join(', ')+' → '+S2.hi],ans:S2.saddle?tx('w.yes')+', V = '+S2.lo:tx('w.no')};
  const a3=[rint(2,7),rint(-2,4)], k3=rint(1,3), M3=[a3,[rint(-3,5),rint(-3,5)],[a3[0]-k3,a3[1]-rint(0,2)]];
  const q3={q:tx('q3',{m:M3.map(x=>'['+x.join(', ')+']').join(' ')}),steps:[`(${M3[2].join(', ')}) ≤ (${M3[0].join(', ')})`,tx('s.r3')],ans:'3'};
  const a=rint(3,6), b=rint(-3,0), c4=rint(-2,1), d=rint(2,5), den=a-b-c4+d, p4=(d-c4)/den, V4=(a*d-b*c4)/den;
  const q4={q:tx('q4',{a,b,c:c4,d}),steps:[`${a}p + ${c4}(1 − p) = ${b}p + ${d}(1 − p)`,`p = (${d} − (${c4})) ÷ ${den} = ${fmt(p4,4)}`,`V = (${a} × ${d} − (${b}) × (${c4})) ÷ ${den} = ${fmt(V4,3)}`],ans:`p = ${fmt(p4,4)}, V = ${fmt(V4,3)}`};
  const M5=[[rint(1,8),rint(1,8)],[rint(1,8),rint(1,8)],[rint(1,8),rint(1,8)]], S5=solve(M5,0.5);
  const q5={q:tx('q5',{m:M5.map(x=>'['+x.join(', ')+']').join(' ')}),steps:[tx('c.cmax')+': '+S5.cmax.join(', '),'→ '+S5.hi+' (B'+sub(S5.cj+1)+')'],ans:'B'+sub(S5.cj+1)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase();
  let m=raw.match(/\b(?:v|a11|a₁₁)\s*=\s*(-?\d+)/); if(m){ setP('v',+m[1],'a₁₁ = '+m[1]); }
  m=raw.match(/\bp\s*=\s*(\d*\.?\d+)/); if(m){ setP('p',+m[1],'p = '+m[1]); }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","game theory: penalty kick pay-off matrix, kicker aims left or right, mixed strategy, v = 55","penalty",{"md":MD[2],"v":55}],
  ["en","mixed strategy for a tennis serve: zero-sum game, v = 30, p = 0.4","tennis",{"md":MD[2],"v":30,"p":0.4}],
  ["en","play-safe strategies and saddle point for two shops setting prices, v = 2","shops",{"md":MD[1],"v":2}],
  ["en","dominated strategies in a cricket pay-off matrix: batting against bowling, v = 3","cricket",{"md":MD[0],"v":3}],
  ["en","zero-sum game between two companies advertising, dominated strategy, v = 4","ads",{"md":MD[0],"v":4}],
  ["es","teoría de juegos: penalti, estrategia mixta, v = 60","penalty",{"md":MD[2],"v":60}],
  ["es","punto de silla: dos tiendas fijan precios, v = 1","shops",{"md":MD[1],"v":1}],
  ["hi","खेल सिद्धांत: पेनल्टी किक, मिश्रित रणनीति, v = 50","penalty",{"md":MD[2],"v":50}],
  ["hi","खेल सिद्धांत: दो दुकानें कीमत तय करती हैं, पल्याण बिंदु, v = 2","shops",{"md":MD[1],"v":2}],
  ["te","ఆట సిద్ధాంతం: టెన్నిస్ సర్వ్, మిశ్రమ వ్యూహం, v = 35","tennis",{"md":MD[2],"v":35}],
  ["te","ఆట సిద్ధాంతం: క్రికెట్ లాభ మాత్రిక, ఆధిపత్య వ్యూహాలు, v = 3","cricket",{"md":MD[0],"v":3}],
  ["ta","விளையாட்டுக் கோட்பாடு: இரு நிறுவனங்களின் விளம்பரம், பூஜ்ய-கூட்டு, v = 4","ads",{"md":MD[0],"v":4}],
  ["ta","விளையாட்டுக் கோட்பாடு: பெனால்டி உதை, கலப்பு உத்தி, v = 55","penalty",{"md":MD[2],"v":55}],
  ["kn","ಆಟದ ಸಿದ್ಧಾಂತ: ಎರಡು ಅಂಗಡಿಗಳ ಬೆಲೆ, ಜೀನು ಬಿಂದು, v = 3","shops",{"md":MD[1],"v":3}],
  ["kn","ಆಟದ ಸಿದ್ಧಾಂತ: ಟೆನಿಸ್ ಸರ್ವ್, ಮಿಶ್ರ ತಂತ್ರ, v = 30","tennis",{"md":MD[2],"v":30}]
],
i18n:{
 en:{
   "sw.st_penalty":"A penalty kick: the striker (A) aims left or right; the goalkeeper (B) dives left or right. The table shows A's chance of scoring, in %.","sw.st_tennis":"A tennis serve: the server (A) serves wide or at the body; the receiver (B) guesses. The table shows A's points won, in %.","sw.st_shops":"Two shops set prices. The table shows how much market share shop A wins.","sw.st_cricket":"A batting plan (A) against a bowling plan (B). The table shows runs A gains.","sw.st_ads":"Two companies choose adverts. The table shows customers company A wins from B.","sw.zero":"One side's gain is the other's loss (a <b>zero-sum game</b>).","sw.dom":"<b>Dominance</b>: if one choice is worse than another in every case, nobody sensible picks it, so cross it out.","sw.crossed":"Crossed out: {l}. That makes the table smaller and easier to solve.","sw.noCross":"No choice is worse in every case here, so nothing can be crossed out.","sw.safe":"<b>Play safe</b>: A picks the row whose worst result is best ({lo}, \"{r}\"). B picks the column whose worst result for B is least bad ({hi}, \"{c}\").","sw.saddle":"They match ({lo}): a <b>saddle point</b>. Neither side wants to switch; the game's value is {lo}.","sw.noSaddle":"They don't match ({lo} ≠ {hi}), so there's no safe single choice: each side should <b>mix</b> its choices at random.","sw.mix":"No single choice is safe, so A should <b>mix</b>: choose at random, in the best proportions, so B can't guess.","sw.best":"Best mix: \"{r1}\" {p1} % of the time and \"{r2}\" {p2} %. Then A is sure of at least <b>{V}</b> on average, whatever B does. Right now (p = {p}) A is sure of only {Ep}.","sw.try":"Try it: change the top-left number and see whether the best choice changes.",
  "name":"Game Theory: Pay-off Matrices, Saddle Points and Mixed Strategies",
  "fsub":"in a zero-sum game one player's gain is the other's loss; play-safe compares the best worst case for each side",
  "idea":"A zero-sum pay-off matrix lists what player A (rows) gains for each pair of choices; player B (columns) loses the same amount. Remove dominated strategies first. Play-safe: A picks the row with the largest minimum, B the column with the smallest maximum. If these are equal there is a saddle point and the game has a stable value. If not, each player mixes strategies at random in the best proportions (found by the graphical method).",
  "p.md":"method","p.v":"top-left pay-off a₁₁","p.p":"probability p of A's first strategy",
  "ex.penalty":"⚽ Penalty kick: aim left or right","ex.tennis":"🎾 Tennis serve: wide or at the body","ex.shops":"🏪 Two shops setting prices (market share)","ex.cricket":"🏏 Batting plan against bowling plan","ex.ads":"📺 Two companies choosing adverts",
  "l.penalty.r0":"aim left","l.penalty.r1":"aim right","l.penalty.c0":"dive left","l.penalty.c1":"dive right",
  "l.tennis.r0":"serve wide","l.tennis.r1":"serve at body","l.tennis.c0":"expect wide","l.tennis.c1":"expect body",
  "l.shops.r0":"low price","l.shops.r1":"medium price","l.shops.r2":"high price","l.shops.c0":"low price","l.shops.c1":"high price",
  "l.cricket.r0":"attack","l.cricket.r1":"rotate strike","l.cricket.r2":"defend","l.cricket.c0":"pace","l.cricket.c1":"spin","l.cricket.c2":"short ball",
  "l.ads.r0":"TV","l.ads.r1":"online","l.ads.r2":"posters","l.ads.c0":"TV","l.ads.c1":"online",
  "v.maximin":"row maximin (A)","v.minimax":"column minimax (B)","v.saddle":"saddle point?","v.removed":"removed by dominance",
  "w.yes":"yes","w.no":"no",
  "c.m.dom":"dominance","c.m.safe":"play-safe and saddle point","c.m.mix":"mixed strategy (graphical method)","c.A":"player A (rows)","c.B":"player B (columns)","c.rmin":"row minimum","c.cmax":"column maximum","c.dom":"dominated strategies","c.nomix":"saddle point: no mixing needed",
  "t1.dom":"Dominance removes: {seq}. A never plays a row that is worse in every column; B never plays a column that gives A more in every row.",
  "t1.domN":"No strategy is dominated here: every row and column wins somewhere, so all must stay.",
  "t2.dom":"Removing dominated strategies first makes the matrix smaller, often down to 2 rows, ready for the graphical method.",
  "t1.safe":"Maximin {lo} ({R}) equals minimax {hi} ({C}): a saddle point. The value of the game is {lo} and neither player wants to change.",
  "t1.safeN":"Maximin {lo} ({R}) is less than minimax {hi} ({C}): no saddle point, so the value lies between {lo} and {hi} and players should mix.",
  "t2.safe":"Play-safe means planning for the worst case: A looks at each row's minimum, B at each column's maximum.",
  "t1.mix":"A should play {R1} with probability {ps} and {R2} with {qs}; the value of the game is {V}. At p = {pp} A is guaranteed only {E}.",
  "t1.mixN":"There is a saddle point (maximin = minimax = {lo}), so a single pure strategy is best: no mixing needed.",
  "t2.mix":"Each line is A's expected pay-off against one of B's columns. B will pick the lowest line, so A chooses p at the highest point of the lower boundary.",
  "t3":"Ask: is a predictable player easy to beat? Why can random choices, in the right proportions, be the safest plan?",
  "t4.penalty":"Penalty takers and goalkeepers in top leagues mix sides at close to the game-theory proportions.",
  "t4.tennis":"Coaches study serve directions: a server who always goes wide is easy to read, so the best servers vary.",
  "t4.shops":"Shops watching each other's prices often settle at a stable choice, like a saddle point.",
  "t4.cricket":"Captains and analysts weigh batting plans against bowling plans to see which options can be dropped.",
  "t4.ads":"Companies use pay-off tables to compare advert choices against what a rival might do.",
  "q1.dom":"On the board (a₁₁ = {a}): remove dominated strategies one at a time. Which strategies are left?",
  "q1.safe":"On the board (a₁₁ = {a}): find the play-safe strategies for A and B. Is there a saddle point?",
  "q1.mix":"On the board (a₁₁ = {a}): use the graphical method to find A's best mixed strategy and the value of the game.",
  "q2":"Rows for A: {m}. Does this zero-sum game have a saddle point? If so, give its value.",
  "q3":"Rows for A: {m}. Which row is dominated and can be removed?",
  "q4":"A's pay-off matrix is [{a}, {b}] / [{c}, {d}]. Find the probability p of playing row 1 and the value of the game.",
  "q5":"Rows for A: {m}. Which column should B choose to play safe?",
  "s.nodom":"no row or column is dominated","s.r3":"every entry of row 3 is at most the entry above in row 1, so row 3 is dominated"
 },
 es:{
   "sw.st_penalty":"Un penalti: el delantero (A) apunta a la izquierda o a la derecha; el portero (B) se lanza a la izquierda o a la derecha. La tabla muestra la probabilidad de gol de A, en %.","sw.st_tennis":"Un saque de tenis: el que saca (A) saca abierto o al cuerpo; el que resta (B) adivina. La tabla muestra los puntos que gana A, en %.","sw.st_shops":"Dos tiendas ponen precios. La tabla muestra cuánta cuota de mercado gana la tienda A.","sw.st_cricket":"Un plan de bateo (A) contra un plan de lanzamiento (B). La tabla muestra las carreras que gana A.","sw.st_ads":"Dos empresas eligen anuncios. La tabla muestra los clientes que la empresa A le gana a B.","sw.zero":"Lo que gana un lado lo pierde el otro (un <b>juego de suma cero</b>).","sw.dom":"<b>Dominancia</b>: si una opción es peor que otra en todos los casos, nadie sensato la elige, así que se tacha.","sw.crossed":"Tachadas: {l}. Eso hace la tabla más pequeña y más fácil de resolver.","sw.noCross":"Aquí ninguna opción es peor en todos los casos, así que no se puede tachar nada.","sw.safe":"<b>Jugar seguro</b>: A elige la fila cuyo peor resultado es el mejor ({lo}, \"{r}\"). B elige la columna cuyo peor resultado para B es el menos malo ({hi}, \"{c}\").","sw.saddle":"Coinciden ({lo}): un <b>punto de silla</b>. Ningún lado quiere cambiar; el valor del juego es {lo}.","sw.noSaddle":"No coinciden ({lo} ≠ {hi}), así que no hay una sola opción segura: cada lado debe <b>mezclar</b> sus opciones al azar.","sw.mix":"Ninguna opción sola es segura, así que A debe <b>mezclar</b>: elegir al azar, en las mejores proporciones, para que B no pueda adivinar.","sw.best":"Mejor mezcla: \"{r1}\" el {p1} % de las veces y \"{r2}\" el {p2} %. Así A se asegura al menos <b>{V}</b> de media, haga lo que haga B. Ahora mismo (p = {p}) A se asegura solo {Ep}.","sw.try":"Pruébalo: cambia el número de arriba a la izquierda y mira si cambia la mejor opción.",
  "name":"Teoría de juegos: matrices de pagos, puntos de silla y estrategias mixtas",
  "fsub":"en un juego de suma cero lo que gana un jugador lo pierde el otro; jugar seguro compara el mejor de los peores casos de cada lado",
  "idea":"Una matriz de pagos de suma cero indica lo que gana el jugador A (filas) para cada par de elecciones; el jugador B (columnas) pierde lo mismo. Primero se eliminan las estrategias dominadas. Jugar seguro: A elige la fila con el mayor mínimo y B la columna con el menor máximo. Si coinciden hay un punto de silla y el juego tiene un valor estable. Si no, cada jugador mezcla sus estrategias al azar en las mejores proporciones (método gráfico).",
  "p.md":"método","p.v":"pago superior izquierdo a₁₁","p.p":"probabilidad p de la primera estrategia de A",
  "ex.penalty":"⚽ Penalti: tirar a la izquierda o a la derecha","ex.tennis":"🎾 Saque de tenis: abierto o al cuerpo","ex.shops":"🏪 Dos tiendas fijan precios (cuota de mercado)","ex.cricket":"🏏 Plan de bateo contra plan de lanzamiento","ex.ads":"📺 Dos empresas eligen anuncios",
  "l.penalty.r0":"tira a la izquierda","l.penalty.r1":"tira a la derecha","l.penalty.c0":"se lanza a la izquierda","l.penalty.c1":"se lanza a la derecha",
  "l.tennis.r0":"saque abierto","l.tennis.r1":"saque al cuerpo","l.tennis.c0":"espera abierto","l.tennis.c1":"espera al cuerpo",
  "l.shops.r0":"precio bajo","l.shops.r1":"precio medio","l.shops.r2":"precio alto","l.shops.c0":"precio bajo","l.shops.c1":"precio alto",
  "l.cricket.r0":"atacar","l.cricket.r1":"rotar","l.cricket.r2":"defender","l.cricket.c0":"rápido","l.cricket.c1":"efecto","l.cricket.c2":"bola corta",
  "l.ads.r0":"televisión","l.ads.r1":"internet","l.ads.r2":"carteles","l.ads.c0":"televisión","l.ads.c1":"internet",
  "v.maximin":"maximín de filas (A)","v.minimax":"minimax de columnas (B)","v.saddle":"¿punto de silla?","v.removed":"eliminadas por dominancia",
  "w.yes":"sí","w.no":"no",
  "c.m.dom":"dominancia","c.m.safe":"jugar seguro y punto de silla","c.m.mix":"estrategia mixta (método gráfico)","c.A":"jugador A (filas)","c.B":"jugador B (columnas)","c.rmin":"mínimo de fila","c.cmax":"máximo de columna","c.dom":"estrategias dominadas","c.nomix":"punto de silla: no hace falta mezclar",
  "t1.dom":"La dominancia elimina: {seq}. A nunca juega una fila peor en todas las columnas; B nunca juega una columna que da más a A en todas las filas.",
  "t1.domN":"Aquí ninguna estrategia está dominada: cada fila y columna gana en algún caso, así que todas se quedan.",
  "t2.dom":"Eliminar primero las estrategias dominadas achica la matriz, a menudo hasta 2 filas, lista para el método gráfico.",
  "t1.safe":"El maximín {lo} ({R}) es igual al minimax {hi} ({C}): punto de silla. El valor del juego es {lo} y ningún jugador quiere cambiar.",
  "t1.safeN":"El maximín {lo} ({R}) es menor que el minimax {hi} ({C}): no hay punto de silla, el valor está entre {lo} y {hi} y conviene mezclar.",
  "t2.safe":"Jugar seguro es planificar para el peor caso: A mira el mínimo de cada fila y B el máximo de cada columna.",
  "t1.mix":"A debe jugar {R1} con probabilidad {ps} y {R2} con {qs}; el valor del juego es {V}. Con p = {pp}, A solo tiene asegurado {E}.",
  "t1.mixN":"Hay punto de silla (maximín = minimax = {lo}), así que basta una estrategia pura: no hace falta mezclar.",
  "t2.mix":"Cada recta es el pago esperado de A contra una columna de B. B elegirá la recta más baja, así que A elige p en el punto más alto del borde inferior.",
  "t3":"Pregunta: ¿es fácil ganar a un jugador predecible? ¿Por qué elegir al azar, en las proporciones justas, puede ser el plan más seguro?",
  "t4.penalty":"En las grandes ligas, lanzadores y porteros reparten sus lados en proporciones cercanas a las de la teoría de juegos.",
  "t4.tennis":"Los entrenadores estudian la dirección del saque: quien siempre saca abierto es fácil de leer, por eso los mejores varían.",
  "t4.shops":"Las tiendas que vigilan los precios de la competencia suelen asentarse en una elección estable, como un punto de silla.",
  "t4.cricket":"Capitanes y analistas comparan planes de bateo y de lanzamiento para ver qué opciones pueden descartarse.",
  "t4.ads":"Las empresas usan tablas de pagos para comparar sus anuncios frente a lo que podría hacer un rival.",
  "q1.dom":"En la pizarra (a₁₁ = {a}): elimina una a una las estrategias dominadas. ¿Qué estrategias quedan?",
  "q1.safe":"En la pizarra (a₁₁ = {a}): halla las estrategias de jugar seguro de A y B. ¿Hay punto de silla?",
  "q1.mix":"En la pizarra (a₁₁ = {a}): usa el método gráfico para hallar la mejor estrategia mixta de A y el valor del juego.",
  "q2":"Filas de A: {m}. ¿Tiene este juego de suma cero un punto de silla? Si lo tiene, da su valor.",
  "q3":"Filas de A: {m}. ¿Qué fila está dominada y puede eliminarse?",
  "q4":"La matriz de pagos de A es [{a}, {b}] / [{c}, {d}]. Halla la probabilidad p de jugar la fila 1 y el valor del juego.",
  "q5":"Filas de A: {m}. ¿Qué columna debe elegir B para jugar seguro?",
  "s.nodom":"ninguna fila ni columna está dominada","s.r3":"cada valor de la fila 3 es como mucho el de la fila 1, así que la fila 3 está dominada"
 },
 hi:{
   "sw.st_penalty":"पेनल्टी किक: स्ट्राइकर (A) बाएँ या दाएँ निशाना लगाता है; गोलकीपर (B) बाएँ या दाएँ कूदता है। सारणी A के गोल करने की संभावना % में दिखाती है।","sw.st_tennis":"टेनिस सर्व: सर्व करने वाला (A) चौड़ा या शरीर पर सर्व करता है; रिसीवर (B) अनुमान लगाता है। सारणी A के जीते अंक % में दिखाती है।","sw.st_shops":"दो दुकानें दाम तय करती हैं। सारणी दिखाती है कि दुकान A बाज़ार का कितना हिस्सा जीतती है।","sw.st_cricket":"एक बल्लेबाज़ी योजना (A) बनाम एक गेंदबाज़ी योजना (B)। सारणी A को मिले रन दिखाती है।","sw.st_ads":"दो कंपनियाँ विज्ञापन चुनती हैं। सारणी दिखाती है कि कंपनी A, B से कितने ग्राहक जीतती है।","sw.zero":"एक पक्ष का लाभ दूसरे की हानि है (एक <b>शून्य-योग खेल</b>)।","sw.dom":"<b>प्रभुत्व</b>: अगर कोई विकल्प हर हाल में दूसरे से बुरा है, तो कोई समझदार उसे नहीं चुनता, इसलिए उसे काट दो।","sw.crossed":"काटे गए: {l}। इससे सारणी छोटी और हल करने में आसान हो जाती है।","sw.noCross":"यहाँ कोई विकल्प हर हाल में बुरा नहीं है, इसलिए कुछ नहीं काटा जा सकता।","sw.safe":"<b>सुरक्षित खेलो</b>: A वह पंक्ति चुनता है जिसका सबसे बुरा परिणाम सबसे अच्छा हो ({lo}, \"{r}\")। B वह स्तंभ चुनता है जिसका B के लिए सबसे बुरा परिणाम सबसे कम बुरा हो ({hi}, \"{c}\")।","sw.saddle":"ये मेल खाते हैं ({lo}): एक <b>पल्याण बिंदु</b>। कोई पक्ष बदलना नहीं चाहता; खेल का मान {lo} है।","sw.noSaddle":"ये मेल नहीं खाते ({lo} ≠ {hi}), इसलिए कोई एक सुरक्षित विकल्प नहीं: हर पक्ष को अपने विकल्प यादृच्छिक रूप से <b>मिलाने</b> चाहिए।","sw.mix":"कोई एक विकल्प सुरक्षित नहीं, इसलिए A को <b>मिलाना</b> चाहिए: सबसे अच्छे अनुपात में यादृच्छिक रूप से चुनो, ताकि B अनुमान न लगा सके।","sw.best":"सबसे अच्छा मिश्रण: \"{r1}\" {p1} % बार और \"{r2}\" {p2} % बार। तब B कुछ भी करे, A को औसतन कम से कम <b>{V}</b> पक्का मिलता है। अभी (p = {p}) A को केवल {Ep} पक्का मिलता है।","sw.try":"करके देखो: ऊपर-बाएँ की संख्या बदलो और देखो कि सबसे अच्छा विकल्प बदलता है या नहीं।",
  "name":"खेल सिद्धांत: भुगतान आव्यूह, पल्याण बिंदु और मिश्रित रणनीति",
  "fsub":"शून्य-योग खेल में एक खिलाड़ी का लाभ दूसरे की हानि है; सुरक्षित खेल हर पक्ष की सबसे अच्छी बुरी स्थिति की तुलना करता है",
  "idea":"शून्य-योग भुगतान आव्यूह बताता है कि हर चुनाव-जोड़ी पर खिलाड़ी A (पंक्तियाँ) कितना पाता है; खिलाड़ी B (स्तंभ) उतना ही खोता है। पहले प्रभावित (दबी) रणनीतियाँ हटाएँ। सुरक्षित खेल: A सबसे बड़े न्यूनतम वाली पंक्ति, B सबसे छोटे अधिकतम वाला स्तंभ चुनता है। दोनों बराबर हों तो पल्याण बिंदु है और खेल का मान स्थिर है। नहीं तो हर खिलाड़ी सर्वोत्तम अनुपात में यादृच्छिक मिश्रण करता है (आलेखी विधि)।",
  "p.md":"विधि","p.v":"ऊपरी-बाएँ भुगतान a₁₁","p.p":"A की पहली रणनीति की प्रायिकता p",
  "ex.penalty":"⚽ पेनल्टी किक: बाएँ या दाएँ निशाना","ex.tennis":"🎾 टेनिस सर्व: चौड़ी या शरीर पर","ex.shops":"🏪 दो दुकानें कीमत तय करती हैं (बाज़ार हिस्सा)","ex.cricket":"🏏 बल्लेबाज़ी योजना बनाम गेंदबाज़ी योजना","ex.ads":"📺 दो कंपनियाँ विज्ञापन चुनती हैं",
  "l.penalty.r0":"बाएँ मारे","l.penalty.r1":"दाएँ मारे","l.penalty.c0":"बाएँ कूदे","l.penalty.c1":"दाएँ कूदे",
  "l.tennis.r0":"चौड़ी सर्व","l.tennis.r1":"शरीर पर सर्व","l.tennis.c0":"चौड़ी की आशा","l.tennis.c1":"शरीर की आशा",
  "l.shops.r0":"कम कीमत","l.shops.r1":"मध्यम कीमत","l.shops.r2":"ऊँची कीमत","l.shops.c0":"कम कीमत","l.shops.c1":"ऊँची कीमत",
  "l.cricket.r0":"आक्रमण","l.cricket.r1":"स्ट्राइक बदलें","l.cricket.r2":"रक्षा","l.cricket.c0":"तेज़","l.cricket.c1":"फिरकी","l.cricket.c2":"बाउंसर",
  "l.ads.r0":"टीवी","l.ads.r1":"ऑनलाइन","l.ads.r2":"पोस्टर","l.ads.c0":"टीवी","l.ads.c1":"ऑनलाइन",
  "v.maximin":"पंक्ति अधिकतम-न्यूनतम (A)","v.minimax":"स्तंभ न्यूनतम-अधिकतम (B)","v.saddle":"पल्याण बिंदु?","v.removed":"प्रभाविता से हटाई",
  "w.yes":"हाँ","w.no":"नहीं",
  "c.m.dom":"प्रभाविता","c.m.safe":"सुरक्षित खेल और पल्याण बिंदु","c.m.mix":"मिश्रित रणनीति (आलेखी विधि)","c.A":"खिलाड़ी A (पंक्तियाँ)","c.B":"खिलाड़ी B (स्तंभ)","c.rmin":"पंक्ति न्यूनतम","c.cmax":"स्तंभ अधिकतम","c.dom":"प्रभावित रणनीतियाँ","c.nomix":"पल्याण बिंदु: मिश्रण की ज़रूरत नहीं",
  "t1.dom":"प्रभाविता से हटीं: {seq}। A कभी वह पंक्ति नहीं खेलता जो हर स्तंभ में बदतर हो; B कभी वह स्तंभ नहीं खेलता जो हर पंक्ति में A को अधिक दे।",
  "t1.domN":"यहाँ कोई रणनीति प्रभावित नहीं: हर पंक्ति और स्तंभ कहीं न कहीं जीतता है, इसलिए सब रहेंगे।",
  "t2.dom":"पहले प्रभावित रणनीतियाँ हटाने से आव्यूह छोटा होता है, अक्सर 2 पंक्तियों तक, आलेखी विधि के लिए तैयार।",
  "t1.safe":"अधिकतम-न्यूनतम {lo} ({R}) = न्यूनतम-अधिकतम {hi} ({C}): पल्याण बिंदु। खेल का मान {lo} है और कोई खिलाड़ी बदलना नहीं चाहता।",
  "t1.safeN":"अधिकतम-न्यूनतम {lo} ({R}) न्यूनतम-अधिकतम {hi} ({C}) से कम है: पल्याण बिंदु नहीं, मान {lo} और {hi} के बीच है और खिलाड़ियों को मिश्रण करना चाहिए।",
  "t2.safe":"सुरक्षित खेल का अर्थ है सबसे बुरी स्थिति की योजना: A हर पंक्ति का न्यूनतम, B हर स्तंभ का अधिकतम देखता है।",
  "t1.mix":"A को {R1} प्रायिकता {ps} से और {R2} प्रायिकता {qs} से खेलना चाहिए; खेल का मान {V} है। p = {pp} पर A को केवल {E} निश्चित है।",
  "t1.mixN":"पल्याण बिंदु है (अधिकतम-न्यूनतम = न्यूनतम-अधिकतम = {lo}), इसलिए एक शुद्ध रणनीति सर्वोत्तम है: मिश्रण की ज़रूरत नहीं।",
  "t2.mix":"हर रेखा B के एक स्तंभ के विरुद्ध A का अपेक्षित भुगतान है। B सबसे नीची रेखा चुनेगा, इसलिए A निचली सीमा के सबसे ऊँचे बिंदु पर p चुनता है।",
  "t3":"पूछें: क्या अनुमान लगाने योग्य खिलाड़ी को हराना आसान है? सही अनुपात में यादृच्छिक चुनाव सबसे सुरक्षित योजना क्यों हो सकता है?",
  "t4.penalty":"शीर्ष लीगों में पेनल्टी लेने वाले और गोलकीपर खेल सिद्धांत के अनुपात के क़रीब दिशाएँ बदलते हैं।",
  "t4.tennis":"कोच सर्व की दिशा का अध्ययन करते हैं: जो हमेशा चौड़ी सर्व करे वह आसानी से पढ़ा जाता है, इसलिए श्रेष्ठ सर्वर बदलते रहते हैं।",
  "t4.shops":"एक-दूसरे की कीमतें देखने वाली दुकानें प्रायः एक स्थिर चुनाव पर टिकती हैं, पल्याण बिंदु की तरह।",
  "t4.cricket":"कप्तान और विश्लेषक बल्लेबाज़ी योजनाओं को गेंदबाज़ी योजनाओं से तौलते हैं कि कौन-से विकल्प छोड़े जा सकते हैं।",
  "t4.ads":"कंपनियाँ प्रतिद्वंद्वी की संभावित चाल के विरुद्ध विज्ञापन विकल्पों की तुलना भुगतान सारणी से करती हैं।",
  "q1.dom":"बोर्ड पर (a₁₁ = {a}): प्रभावित रणनीतियाँ एक-एक करके हटाएँ। कौन-सी रणनीतियाँ बचती हैं?",
  "q1.safe":"बोर्ड पर (a₁₁ = {a}): A और B की सुरक्षित रणनीतियाँ ज्ञात करें। क्या पल्याण बिंदु है?",
  "q1.mix":"बोर्ड पर (a₁₁ = {a}): आलेखी विधि से A की सर्वोत्तम मिश्रित रणनीति और खेल का मान ज्ञात करें।",
  "q2":"A की पंक्तियाँ: {m}। क्या इस शून्य-योग खेल में पल्याण बिंदु है? हो तो उसका मान बताएँ।",
  "q3":"A की पंक्तियाँ: {m}। कौन-सी पंक्ति प्रभावित है और हटाई जा सकती है?",
  "q4":"A का भुगतान आव्यूह [{a}, {b}] / [{c}, {d}] है। पंक्ति 1 खेलने की प्रायिकता p और खेल का मान ज्ञात करें।",
  "q5":"A की पंक्तियाँ: {m}। सुरक्षित खेलने के लिए B को कौन-सा स्तंभ चुनना चाहिए?",
  "s.nodom":"कोई पंक्ति या स्तंभ प्रभावित नहीं","s.r3":"पंक्ति 3 का हर मान पंक्ति 1 के मान से अधिक नहीं, इसलिए पंक्ति 3 प्रभावित है"
 },
 te:{
   "sw.st_penalty":"పెనాల్టీ కిక్: స్ట్రైకర్ (A) ఎడమకు లేదా కుడికి గురి పెడతాడు; గోల్‌కీపర్ (B) ఎడమకు లేదా కుడికి దూకుతాడు. పట్టిక A గోల్ కొట్టే అవకాశాన్ని % లో చూపిస్తుంది.","sw.st_tennis":"టెన్నిస్ సర్వ్: సర్వ్ చేసేవారు (A) దూరంగా లేదా శరీరం వైపు సర్వ్ చేస్తారు; అందుకునేవారు (B) ఊహిస్తారు. పట్టిక A గెలిచే పాయింట్లను % లో చూపిస్తుంది.","sw.st_shops":"రెండు దుకాణాలు ధరలు నిర్ణయిస్తాయి. దుకాణం A ఎంత మార్కెట్ వాటా గెలుస్తుందో పట్టిక చూపిస్తుంది.","sw.st_cricket":"ఒక బ్యాటింగ్ ప్రణాళిక (A), ఒక బౌలింగ్ ప్రణాళిక (B) తో తలపడుతుంది. A కు వచ్చే పరుగులను పట్టిక చూపిస్తుంది.","sw.st_ads":"రెండు కంపెనీలు ప్రకటనలు ఎంచుకుంటాయి. కంపెనీ A, B నుంచి గెలుచుకునే వినియోగదారులను పట్టిక చూపిస్తుంది.","sw.zero":"ఒక పక్షం లాభం మరో పక్షం నష్టం (ఒక <b>శూన్య-మొత్తం ఆట</b>).","sw.dom":"<b>ఆధిక్యం</b>: ఒక ఎంపిక ప్రతి సందర్భంలో మరో ఎంపిక కంటే చెడ్డదైతే, తెలివైన ఎవరూ దాన్ని ఎంచుకోరు, కాబట్టి దాన్ని కొట్టేయి.","sw.crossed":"కొట్టేసినవి: {l}. దీనివల్ల పట్టిక చిన్నదై, పరిష్కరించడం సులభమవుతుంది.","sw.noCross":"ఇక్కడ ఏ ఎంపికా ప్రతి సందర్భంలో చెడ్డది కాదు, కాబట్టి దేన్నీ కొట్టేయలేం.","sw.safe":"<b>సురక్షితంగా ఆడు</b>: అతి చెడ్డ ఫలితం అన్నిటికంటే మంచిగా ఉన్న అడ్డువరుసను A ఎంచుకుంటాడు ({lo}, \"{r}\"). B కి అతి చెడ్డ ఫలితం అతి తక్కువ చెడ్డగా ఉన్న నిలువు వరుసను B ఎంచుకుంటాడు ({hi}, \"{c}\").","sw.saddle":"అవి సరిపోయాయి ({lo}): ఒక <b>జీను బిందువు</b>. ఏ పక్షమూ మారాలనుకోదు; ఆట విలువ {lo}.","sw.noSaddle":"అవి సరిపోలవు ({lo} ≠ {hi}), కాబట్టి సురక్షితమైన ఒకే ఎంపిక లేదు: ప్రతి పక్షం తన ఎంపికలను యాదృచ్ఛికంగా <b>కలపాలి</b>.","sw.mix":"ఏ ఒక్క ఎంపికా సురక్షితం కాదు, కాబట్టి A <b>కలపాలి</b>: ఉత్తమ నిష్పత్తులలో యాదృచ్ఛికంగా ఎంచుకోవాలి, అప్పుడు B ఊహించలేడు.","sw.best":"ఉత్తమ కలయిక: \"{r1}\" {p1} % సార్లు, \"{r2}\" {p2} % సార్లు. అప్పుడు B ఏం చేసినా A కు సగటున కనీసం <b>{V}</b> ఖచ్చితం. ఇప్పుడు (p = {p}) A కు ఖచ్చితమైనది కేవలం {Ep}.","sw.try":"ప్రయత్నించు: పై-ఎడమ సంఖ్యను మార్చి, ఉత్తమ ఎంపిక మారుతుందో లేదో చూడు.",
  "name":"ఆట సిద్ధాంతం: లాభ మాత్రికలు, జీను బిందువులు, మిశ్రమ వ్యూహాలు",
  "fsub":"శూన్య-మొత్తం ఆటలో ఒకరి లాభం మరొకరి నష్టం; సురక్షిత ఆట ప్రతి పక్షపు అత్యుత్తమ చెత్త సందర్భాన్ని పోలుస్తుంది",
  "idea":"శూన్య-మొత్తం లాభ మాత్రిక ప్రతి ఎంపిక జతకు ఆటగాడు A (వరుసలు) ఎంత పొందుతాడో చెబుతుంది; ఆటగాడు B (నిలువు వరుసలు) అంతే కోల్పోతాడు. ముందుగా అధీన వ్యూహాలను తొలగించండి. సురక్షిత ఆట: A అతిపెద్ద కనిష్ఠం ఉన్న వరుసను, B అతిచిన్న గరిష్ఠం ఉన్న నిలువు వరుసను ఎంచుకుంటారు. రెండూ సమానమైతే జీను బిందువు, ఆటకు స్థిర విలువ. లేకపోతే ప్రతి ఆటగాడు ఉత్తమ నిష్పత్తుల్లో యాదృచ్ఛికంగా కలుపుతాడు (రేఖాచిత్ర పద్ధతి).",
  "p.md":"పద్ధతి","p.v":"ఎడమ-పై లాభం a₁₁","p.p":"A మొదటి వ్యూహపు సంభావ్యత p",
  "ex.penalty":"⚽ పెనాల్టీ కిక్: ఎడమ లేదా కుడి గురి","ex.tennis":"🎾 టెన్నిస్ సర్వ్: వెడల్పుగా లేదా శరీరంపై","ex.shops":"🏪 రెండు దుకాణాలు ధరలు నిర్ణయిస్తాయి (మార్కెట్ వాటా)","ex.cricket":"🏏 బ్యాటింగ్ ప్రణాళిక vs బౌలింగ్ ప్రణాళిక","ex.ads":"📺 రెండు సంస్థలు ప్రకటనలు ఎంచుకుంటాయి",
  "l.penalty.r0":"ఎడమ గురి","l.penalty.r1":"కుడి గురి","l.penalty.c0":"ఎడమ దూకు","l.penalty.c1":"కుడి దూకు",
  "l.tennis.r0":"వెడల్పు సర్వ్","l.tennis.r1":"శరీరంపై సర్వ్","l.tennis.c0":"వెడల్పు ఊహ","l.tennis.c1":"శరీరం ఊహ",
  "l.shops.r0":"తక్కువ ధర","l.shops.r1":"మధ్యమ ధర","l.shops.r2":"ఎక్కువ ధర","l.shops.c0":"తక్కువ ధర","l.shops.c1":"ఎక్కువ ధర",
  "l.cricket.r0":"దాడి","l.cricket.r1":"స్ట్రైక్ మార్పు","l.cricket.r2":"రక్షణ","l.cricket.c0":"వేగం","l.cricket.c1":"స్పిన్","l.cricket.c2":"బౌన్సర్",
  "l.ads.r0":"టీవీ","l.ads.r1":"ఆన్‌లైన్","l.ads.r2":"పోస్టర్లు","l.ads.c0":"టీవీ","l.ads.c1":"ఆన్‌లైన్",
  "v.maximin":"వరుస గరిష్ఠ-కనిష్ఠం (A)","v.minimax":"నిలువు కనిష్ఠ-గరిష్ఠం (B)","v.saddle":"జీను బిందువా?","v.removed":"ఆధిపత్యంతో తొలగించినవి",
  "w.yes":"అవును","w.no":"లేదు",
  "c.m.dom":"ఆధిపత్యం","c.m.safe":"సురక్షిత ఆట, జీను బిందువు","c.m.mix":"మిశ్రమ వ్యూహం (రేఖాచిత్ర పద్ధతి)","c.A":"ఆటగాడు A (వరుసలు)","c.B":"ఆటగాడు B (నిలువు వరుసలు)","c.rmin":"వరుస కనిష్ఠం","c.cmax":"నిలువు గరిష్ఠం","c.dom":"అధీన వ్యూహాలు","c.nomix":"జీను బిందువు: కలపాల్సిన అవసరం లేదు",
  "t1.dom":"ఆధిపత్యం తొలగించినవి: {seq}. ప్రతి నిలువు వరుసలో చెడ్డదైన వరుసను A ఆడడు; ప్రతి వరుసలో A కి ఎక్కువ ఇచ్చే నిలువు వరుసను B ఆడడు.",
  "t1.domN":"ఇక్కడ ఏ వ్యూహమూ అధీనం కాదు: ప్రతి వరుస, నిలువు వరుస ఎక్కడో గెలుస్తుంది, కాబట్టి అన్నీ ఉంటాయి.",
  "t2.dom":"ముందుగా అధీన వ్యూహాలను తొలగిస్తే మాత్రిక చిన్నదవుతుంది, తరచూ 2 వరుసలకు, రేఖాచిత్ర పద్ధతికి సిద్ధం.",
  "t1.safe":"గరిష్ఠ-కనిష్ఠం {lo} ({R}) = కనిష్ఠ-గరిష్ఠం {hi} ({C}): జీను బిందువు. ఆట విలువ {lo}, ఏ ఆటగాడూ మారాలనుకోడు.",
  "t1.safeN":"గరిష్ఠ-కనిష్ఠం {lo} ({R}) కనిష్ఠ-గరిష్ఠం {hi} ({C}) కంటే తక్కువ: జీను బిందువు లేదు, విలువ {lo}, {hi} మధ్య ఉంటుంది, ఆటగాళ్లు కలపాలి.",
  "t2.safe":"సురక్షిత ఆట అంటే చెత్త సందర్భానికి ప్రణాళిక: A ప్రతి వరుస కనిష్ఠం, B ప్రతి నిలువు వరుస గరిష్ఠం చూస్తారు.",
  "t1.mix":"A, {R1} ని {ps} సంభావ్యతతో, {R2} ని {qs} తో ఆడాలి; ఆట విలువ {V}. p = {pp} వద్ద A కి కేవలం {E} మాత్రమే ఖాయం.",
  "t1.mixN":"జీను బిందువు ఉంది (గరిష్ఠ-కనిష్ఠం = కనిష్ఠ-గరిష్ఠం = {lo}), కాబట్టి ఒకే శుద్ధ వ్యూహం ఉత్తమం: కలపాల్సిన అవసరం లేదు.",
  "t2.mix":"ప్రతి రేఖ B యొక్క ఒక నిలువు వరుసకు వ్యతిరేకంగా A ఆశించిన లాభం. B అతి కింది రేఖను ఎంచుకుంటాడు, కాబట్టి A దిగువ సరిహద్దు అత్యున్నత బిందువు వద్ద p ఎంచుకుంటాడు.",
  "t3":"అడగండి: ఊహించదగిన ఆటగాడిని ఓడించడం సులభమా? సరైన నిష్పత్తుల్లో యాదృచ్ఛిక ఎంపికలు ఎందుకు సురక్షిత ప్రణాళిక కావచ్చు?",
  "t4.penalty":"ఉన్నత లీగుల్లో పెనాల్టీ కొట్టేవారు, గోల్‌కీపర్లు ఆట సిద్ధాంత నిష్పత్తులకు దగ్గరగా వైపులు మారుస్తారు.",
  "t4.tennis":"కోచ్‌లు సర్వ్ దిశలను అధ్యయనం చేస్తారు: ఎప్పుడూ వెడల్పుగా సర్వ్ చేసేవాడిని సులభంగా చదవవచ్చు, కాబట్టి ఉత్తమ సర్వర్లు మారుస్తారు.",
  "t4.shops":"ఒకరి ధరలు మరొకరు గమనించే దుకాణాలు తరచూ జీను బిందువులా స్థిర ఎంపికపై నిలుస్తాయి.",
  "t4.cricket":"కెప్టెన్లు, విశ్లేషకులు బ్యాటింగ్ ప్రణాళికలను బౌలింగ్ ప్రణాళికలతో తూచి ఏ ఎంపికలు వదలవచ్చో చూస్తారు.",
  "t4.ads":"ప్రత్యర్థి ఏమి చేయవచ్చో దానికి వ్యతిరేకంగా ప్రకటన ఎంపికలను సంస్థలు లాభ పట్టికలతో పోలుస్తాయి.",
  "q1.dom":"బోర్డుపై (a₁₁ = {a}): అధీన వ్యూహాలను ఒక్కొక్కటిగా తొలగించండి. ఏ వ్యూహాలు మిగులుతాయి?",
  "q1.safe":"బోర్డుపై (a₁₁ = {a}): A, B సురక్షిత వ్యూహాలు కనుగొనండి. జీను బిందువు ఉందా?",
  "q1.mix":"బోర్డుపై (a₁₁ = {a}): రేఖాచిత్ర పద్ధతితో A ఉత్తమ మిశ్రమ వ్యూహం, ఆట విలువ కనుగొనండి.",
  "q2":"A వరుసలు: {m}. ఈ శూన్య-మొత్తం ఆటకు జీను బిందువు ఉందా? ఉంటే దాని విలువ చెప్పండి.",
  "q3":"A వరుసలు: {m}. ఏ వరుస అధీనం, తొలగించవచ్చు?",
  "q4":"A లాభ మాత్రిక [{a}, {b}] / [{c}, {d}]. వరుస 1 ఆడే సంభావ్యత p, ఆట విలువ కనుగొనండి.",
  "q5":"A వరుసలు: {m}. సురక్షితంగా ఆడటానికి B ఏ నిలువు వరుస ఎంచుకోవాలి?",
  "s.nodom":"ఏ వరుస, నిలువు వరుసా అధీనం కాదు","s.r3":"వరుస 3 లో ప్రతి విలువ వరుస 1 విలువను మించదు, కాబట్టి వరుస 3 అధీనం"
 },
 ta:{
   "sw.st_penalty":"பெனால்டி உதை: தாக்குபவர் (A) இடது அல்லது வலது பக்கம் குறி வைக்கிறார்; கோல்கீப்பர் (B) இடது அல்லது வலது பக்கம் பாய்கிறார். அட்டவணை A கோல் அடிக்கும் வாய்ப்பை % இல் காட்டுகிறது.","sw.st_tennis":"டென்னிஸ் சர்வ்: சர்வ் செய்பவர் (A) அகலமாக அல்லது உடலை நோக்கி சர்வ் செய்கிறார்; பெறுபவர் (B) ஊகிக்கிறார். அட்டவணை A வெல்லும் புள்ளிகளை % இல் காட்டுகிறது.","sw.st_shops":"இரண்டு கடைகள் விலைகளை நிர்ணயிக்கின்றன. கடை A எவ்வளவு சந்தைப் பங்கை வெல்கிறது என்பதை அட்டவணை காட்டுகிறது.","sw.st_cricket":"ஒரு மட்டைவீச்சுத் திட்டம் (A) ஒரு பந்துவீச்சுத் திட்டத்துடன் (B) மோதுகிறது. A பெறும் ஓட்டங்களை அட்டவணை காட்டுகிறது.","sw.st_ads":"இரண்டு நிறுவனங்கள் விளம்பரங்களைத் தேர்ந்தெடுக்கின்றன. நிறுவனம் A, B-இடமிருந்து வெல்லும் வாடிக்கையாளர்களை அட்டவணை காட்டுகிறது.","sw.zero":"ஒரு பக்கத்தின் ஆதாயம் மற்றொன்றின் இழப்பு (ஒரு <b>பூஜ்ய-கூட்டு ஆட்டம்</b>).","sw.dom":"<b>மேலாதிக்கம்</b>: ஒரு தேர்வு எல்லா நிலைகளிலும் இன்னொன்றைவிட மோசமென்றால், அறிவுள்ள யாரும் அதைத் தேர்ந்தெடுக்க மாட்டார்கள், எனவே அதை அடித்துவிடு.","sw.crossed":"அடிக்கப்பட்டவை: {l}. இதனால் அட்டவணை சிறியதாகி, தீர்க்க எளிதாகிறது.","sw.noCross":"இங்கே எந்தத் தேர்வும் எல்லா நிலைகளிலும் மோசமில்லை, எனவே எதையும் அடிக்க முடியாது.","sw.safe":"<b>பாதுகாப்பாக ஆடு</b>: மிக மோசமான முடிவு மிகச் சிறந்ததாக உள்ள கிடை வரிசையை A தேர்ந்தெடுக்கிறார் ({lo}, \"{r}\"). B-க்கு மிக மோசமான முடிவு மிகக் குறைந்த மோசமாக உள்ள நெடுவரிசையை B தேர்ந்தெடுக்கிறார் ({hi}, \"{c}\").","sw.saddle":"அவை பொருந்துகின்றன ({lo}): ஒரு <b>சேணப்புள்ளி</b>. எந்தப் பக்கமும் மாற விரும்பாது; ஆட்டத்தின் மதிப்பு {lo}.","sw.noSaddle":"அவை பொருந்தவில்லை ({lo} ≠ {hi}), எனவே பாதுகாப்பான ஒற்றைத் தேர்வு இல்லை: ஒவ்வொரு பக்கமும் தன் தேர்வுகளைச் சீரற்ற முறையில் <b>கலக்க</b> வேண்டும்.","sw.mix":"எந்த ஒற்றைத் தேர்வும் பாதுகாப்பில்லை, எனவே A <b>கலக்க</b> வேண்டும்: சிறந்த விகிதங்களில் சீரற்ற முறையில் தேர்ந்தெடுக்க வேண்டும், அப்போது B ஊகிக்க முடியாது.","sw.best":"சிறந்த கலவை: \"{r1}\" {p1} % முறை, \"{r2}\" {p2} % முறை. அப்போது B என்ன செய்தாலும் A-க்குச் சராசரியாகக் குறைந்தது <b>{V}</b> உறுதி. இப்போது (p = {p}) A-க்கு உறுதியானது வெறும் {Ep}.","sw.try":"முயன்று பார்: மேல்-இடது எண்ணை மாற்றி, சிறந்த தேர்வு மாறுகிறதா என்று பார்.",
  "name":"விளையாட்டுக் கோட்பாடு: பலன் அணிகள், சேணப்புள்ளிகள், கலப்பு உத்திகள்",
  "fsub":"பூஜ்ய-கூட்டு ஆட்டத்தில் ஒருவரின் ஆதாயம் மற்றவரின் இழப்பு; பாதுகாப்பான ஆட்டம் ஒவ்வொரு பக்கத்தின் சிறந்த மோசமான நிலையை ஒப்பிடுகிறது",
  "idea":"பூஜ்ய-கூட்டுப் பலன் அணி ஒவ்வொரு தேர்வு இணைக்கும் ஆட்டக்காரர் A (நிரைகள்) எவ்வளவு பெறுகிறார் எனக் காட்டுகிறது; ஆட்டக்காரர் B (நிரல்கள்) அதே அளவு இழக்கிறார். முதலில் ஆதிக்கம் செய்யப்பட்ட உத்திகளை நீக்குக. பாதுகாப்பான ஆட்டம்: A மிகப் பெரிய சிறுமம் கொண்ட நிரையை, B மிகச் சிறிய பெருமம் கொண்ட நிரலைத் தேர்வர். இரண்டும் சமமானால் சேணப்புள்ளி; ஆட்டத்துக்கு நிலையான மதிப்பு. இல்லையெனில் ஒவ்வொருவரும் சிறந்த விகிதங்களில் சமவாய்ப்பாகக் கலப்பர் (வரைபட முறை).",
  "p.md":"முறை","p.v":"இடது-மேல் பலன் a₁₁","p.p":"A இன் முதல் உத்தியின் நிகழ்தகவு p",
  "ex.penalty":"⚽ பெனால்டி உதை: இடம் அல்லது வலம் குறி","ex.tennis":"🎾 டென்னிஸ் சர்வ்: அகலமாக அல்லது உடலை நோக்கி","ex.shops":"🏪 இரு கடைகள் விலை நிர்ணயம் (சந்தைப் பங்கு)","ex.cricket":"🏏 மட்டைவீச்சுத் திட்டம் எதிர் பந்துவீச்சுத் திட்டம்","ex.ads":"📺 இரு நிறுவனங்கள் விளம்பரம் தேர்வு",
  "l.penalty.r0":"இடம் குறி","l.penalty.r1":"வலம் குறி","l.penalty.c0":"இடம் பாய்","l.penalty.c1":"வலம் பாய்",
  "l.tennis.r0":"அகல சர்வ்","l.tennis.r1":"உடல் சர்வ்","l.tennis.c0":"அகலம் எதிர்பார்","l.tennis.c1":"உடல் எதிர்பார்",
  "l.shops.r0":"குறைந்த விலை","l.shops.r1":"நடுத்தர விலை","l.shops.r2":"அதிக விலை","l.shops.c0":"குறைந்த விலை","l.shops.c1":"அதிக விலை",
  "l.cricket.r0":"தாக்குதல்","l.cricket.r1":"ஓட்டம் மாற்று","l.cricket.r2":"தற்காப்பு","l.cricket.c0":"வேகம்","l.cricket.c1":"சுழல்","l.cricket.c2":"குறும்பந்து",
  "l.ads.r0":"தொலைக்காட்சி","l.ads.r1":"இணையம்","l.ads.r2":"சுவரொட்டி","l.ads.c0":"தொலைக்காட்சி","l.ads.c1":"இணையம்",
  "v.maximin":"நிரை பெரும-சிறுமம் (A)","v.minimax":"நிரல் சிறும-பெருமம் (B)","v.saddle":"சேணப்புள்ளியா?","v.removed":"ஆதிக்கத்தால் நீக்கியவை",
  "w.yes":"ஆம்","w.no":"இல்லை",
  "c.m.dom":"ஆதிக்கம்","c.m.safe":"பாதுகாப்பான ஆட்டம், சேணப்புள்ளி","c.m.mix":"கலப்பு உத்தி (வரைபட முறை)","c.A":"ஆட்டக்காரர் A (நிரைகள்)","c.B":"ஆட்டக்காரர் B (நிரல்கள்)","c.rmin":"நிரைச் சிறுமம்","c.cmax":"நிரல் பெருமம்","c.dom":"ஆதிக்கம் செய்யப்பட்ட உத்திகள்","c.nomix":"சேணப்புள்ளி: கலக்கத் தேவையில்லை",
  "t1.dom":"ஆதிக்கத்தால் நீக்கியவை: {seq}. ஒவ்வொரு நிரலிலும் மோசமான நிரையை A ஆடமாட்டார்; ஒவ்வொரு நிரையிலும் A க்கு அதிகம் தரும் நிரலை B ஆடமாட்டார்.",
  "t1.domN":"இங்கு எந்த உத்தியும் ஆதிக்கம் செய்யப்படவில்லை: ஒவ்வொரு நிரையும் நிரலும் எங்கோ வெல்கின்றன; எனவே எல்லாம் இருக்கும்.",
  "t2.dom":"முதலில் ஆதிக்கம் செய்யப்பட்ட உத்திகளை நீக்கினால் அணி சிறிதாகும், பெரும்பாலும் 2 நிரைகள் வரை, வரைபட முறைக்குத் தயார்.",
  "t1.safe":"பெரும-சிறுமம் {lo} ({R}) = சிறும-பெருமம் {hi} ({C}): சேணப்புள்ளி. ஆட்டத்தின் மதிப்பு {lo}; எந்த ஆட்டக்காரரும் மாற விரும்பார்.",
  "t1.safeN":"பெரும-சிறுமம் {lo} ({R}) சிறும-பெருமம் {hi} ({C}) ஐ விடக் குறைவு: சேணப்புள்ளி இல்லை; மதிப்பு {lo}, {hi} இடையே; ஆட்டக்காரர்கள் கலக்க வேண்டும்.",
  "t2.safe":"பாதுகாப்பான ஆட்டம் என்றால் மோசமான நிலைக்குத் திட்டமிடுதல்: A ஒவ்வொரு நிரையின் சிறுமத்தையும், B ஒவ்வொரு நிரலின் பெருமத்தையும் பார்க்கின்றனர்.",
  "t1.mix":"A, {R1} ஐ {ps} நிகழ்தகவிலும் {R2} ஐ {qs} இலும் ஆட வேண்டும்; ஆட்டத்தின் மதிப்பு {V}. p = {pp} இல் A க்கு {E} மட்டுமே உறுதி.",
  "t1.mixN":"சேணப்புள்ளி உள்ளது (பெரும-சிறுமம் = சிறும-பெருமம் = {lo}); எனவே ஒரே தூய உத்தி சிறந்தது: கலக்கத் தேவையில்லை.",
  "t2.mix":"ஒவ்வொரு கோடும் B இன் ஒரு நிரலுக்கு எதிராக A இன் எதிர்பார்க்கும் பலன். B மிகத் தாழ்ந்த கோட்டைத் தேர்வார்; எனவே A கீழ் எல்லையின் மிக உயர்ந்த புள்ளியில் p ஐத் தேர்கிறார்.",
  "t3":"கேளுங்கள்: கணிக்கக்கூடிய ஆட்டக்காரரை வெல்வது எளிதா? சரியான விகிதங்களில் சமவாய்ப்புத் தேர்வுகள் ஏன் பாதுகாப்பான திட்டமாக இருக்கலாம்?",
  "t4.penalty":"உயர்நிலைப் போட்டிகளில் பெனால்டி உதைப்பவர்களும் கோல் காப்பாளர்களும் விளையாட்டுக் கோட்பாட்டு விகிதங்களுக்கு அருகில் பக்கங்களை மாற்றுகின்றனர்.",
  "t4.tennis":"பயிற்சியாளர்கள் சர்வ் திசைகளை ஆய்கின்றனர்: எப்போதும் அகலமாக சர்வ் செய்பவரை எளிதில் கணிக்கலாம்; எனவே சிறந்தவர்கள் மாற்றுகின்றனர்.",
  "t4.shops":"ஒருவர் விலையை மற்றவர் கவனிக்கும் கடைகள் பெரும்பாலும் சேணப்புள்ளி போன்ற நிலையான தேர்வில் நிலைக்கின்றன.",
  "t4.cricket":"தலைவர்களும் பகுப்பாய்வாளர்களும் மட்டைவீச்சுத் திட்டங்களைப் பந்துவீச்சுத் திட்டங்களுடன் எடைபோட்டு எவற்றை விடலாம் எனப் பார்க்கின்றனர்.",
  "t4.ads":"போட்டியாளர் என்ன செய்யக்கூடும் என்பதற்கு எதிராக விளம்பரத் தேர்வுகளை நிறுவனங்கள் பலன் அட்டவணைகளால் ஒப்பிடுகின்றன.",
  "q1.dom":"பலகையில் (a₁₁ = {a}): ஆதிக்கம் செய்யப்பட்ட உத்திகளை ஒவ்வொன்றாக நீக்குக. எந்த உத்திகள் மிஞ்சுகின்றன?",
  "q1.safe":"பலகையில் (a₁₁ = {a}): A, B இன் பாதுகாப்பான உத்திகளைக் காண்க. சேணப்புள்ளி உள்ளதா?",
  "q1.mix":"பலகையில் (a₁₁ = {a}): வரைபட முறையால் A இன் சிறந்த கலப்பு உத்தியையும் ஆட்டத்தின் மதிப்பையும் காண்க.",
  "q2":"A இன் நிரைகள்: {m}. இந்தப் பூஜ்ய-கூட்டு ஆட்டத்துக்குச் சேணப்புள்ளி உண்டா? இருந்தால் அதன் மதிப்பைத் தருக.",
  "q3":"A இன் நிரைகள்: {m}. எந்த நிரை ஆதிக்கம் செய்யப்பட்டது, நீக்கலாம்?",
  "q4":"A இன் பலன் அணி [{a}, {b}] / [{c}, {d}]. நிரை 1 ஐ ஆடும் நிகழ்தகவு p, ஆட்டத்தின் மதிப்பைக் காண்க.",
  "q5":"A இன் நிரைகள்: {m}. பாதுகாப்பாக ஆட B எந்த நிரலைத் தேர்வு செய்ய வேண்டும்?",
  "s.nodom":"எந்த நிரையும் நிரலும் ஆதிக்கம் செய்யப்படவில்லை","s.r3":"நிரை 3 இன் ஒவ்வொரு மதிப்பும் நிரை 1 இன் மதிப்பை மீறவில்லை; எனவே நிரை 3 ஆதிக்கம் செய்யப்பட்டது"
 },
 kn:{
   "sw.st_penalty":"ಪೆನಾಲ್ಟಿ ಕಿಕ್: ಸ್ಟ್ರೈಕರ್ (A) ಎಡಕ್ಕೆ ಅಥವಾ ಬಲಕ್ಕೆ ಗುರಿ ಇಡುತ್ತಾನೆ; ಗೋಲ್‌ಕೀಪರ್ (B) ಎಡಕ್ಕೆ ಅಥವಾ ಬಲಕ್ಕೆ ಜಿಗಿಯುತ್ತಾನೆ. ಕೋಷ್ಟಕ A ಗೋಲು ಹೊಡೆಯುವ ಸಾಧ್ಯತೆಯನ್ನು % ನಲ್ಲಿ ತೋರಿಸುತ್ತದೆ.","sw.st_tennis":"ಟೆನಿಸ್ ಸರ್ವ್: ಸರ್ವ್ ಮಾಡುವವರು (A) ಅಗಲವಾಗಿ ಅಥವಾ ದೇಹದತ್ತ ಸರ್ವ್ ಮಾಡುತ್ತಾರೆ; ಸ್ವೀಕರಿಸುವವರು (B) ಊಹಿಸುತ್ತಾರೆ. ಕೋಷ್ಟಕ A ಗೆಲ್ಲುವ ಅಂಕಗಳನ್ನು % ನಲ್ಲಿ ತೋರಿಸುತ್ತದೆ.","sw.st_shops":"ಎರಡು ಅಂಗಡಿಗಳು ಬೆಲೆ ನಿಗದಿಪಡಿಸುತ್ತವೆ. ಅಂಗಡಿ A ಎಷ್ಟು ಮಾರುಕಟ್ಟೆ ಪಾಲು ಗೆಲ್ಲುತ್ತದೆ ಎಂದು ಕೋಷ್ಟಕ ತೋರಿಸುತ್ತದೆ.","sw.st_cricket":"ಒಂದು ಬ್ಯಾಟಿಂಗ್ ಯೋಜನೆ (A) ಒಂದು ಬೌಲಿಂಗ್ ಯೋಜನೆಯ (B) ವಿರುದ್ಧ. A ಪಡೆಯುವ ರನ್‌ಗಳನ್ನು ಕೋಷ್ಟಕ ತೋರಿಸುತ್ತದೆ.","sw.st_ads":"ಎರಡು ಕಂಪನಿಗಳು ಜಾಹೀರಾತು ಆರಿಸುತ್ತವೆ. ಕಂಪನಿ A, B ಯಿಂದ ಗೆಲ್ಲುವ ಗ್ರಾಹಕರನ್ನು ಕೋಷ್ಟಕ ತೋರಿಸುತ್ತದೆ.","sw.zero":"ಒಂದು ಪಕ್ಷದ ಲಾಭ ಇನ್ನೊಂದರ ನಷ್ಟ (ಒಂದು <b>ಶೂನ್ಯ-ಮೊತ್ತ ಆಟ</b>).","sw.dom":"<b>ಪ್ರಾಬಲ್ಯ</b>: ಒಂದು ಆಯ್ಕೆ ಎಲ್ಲ ಸಂದರ್ಭಗಳಲ್ಲಿ ಇನ್ನೊಂದಕ್ಕಿಂತ ಕೆಟ್ಟದಾದರೆ, ಬುದ್ಧಿವಂತರು ಯಾರೂ ಅದನ್ನು ಆರಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದನ್ನು ಹೊಡೆದುಹಾಕು.","sw.crossed":"ಹೊಡೆದುಹಾಕಿದವು: {l}. ಇದರಿಂದ ಕೋಷ್ಟಕ ಚಿಕ್ಕದಾಗಿ, ಬಿಡಿಸಲು ಸುಲಭವಾಗುತ್ತದೆ.","sw.noCross":"ಇಲ್ಲಿ ಯಾವ ಆಯ್ಕೆಯೂ ಎಲ್ಲ ಸಂದರ್ಭಗಳಲ್ಲಿ ಕೆಟ್ಟದಲ್ಲ, ಆದ್ದರಿಂದ ಯಾವುದನ್ನೂ ಹೊಡೆದುಹಾಕಲಾಗದು.","sw.safe":"<b>ಸುರಕ್ಷಿತವಾಗಿ ಆಡು</b>: ಅತಿ ಕೆಟ್ಟ ಫಲಿತಾಂಶ ಅತ್ಯುತ್ತಮವಾಗಿರುವ ಅಡ್ಡಸಾಲನ್ನು A ಆರಿಸುತ್ತಾನೆ ({lo}, \"{r}\"). B ಗೆ ಅತಿ ಕೆಟ್ಟ ಫಲಿತಾಂಶ ಅತಿ ಕಡಿಮೆ ಕೆಟ್ಟದಾಗಿರುವ ಕಂಬಸಾಲನ್ನು B ಆರಿಸುತ್ತಾನೆ ({hi}, \"{c}\").","sw.saddle":"ಅವು ಹೊಂದುತ್ತವೆ ({lo}): ಒಂದು <b>ಜೀನು ಬಿಂದು</b>. ಯಾವ ಪಕ್ಷವೂ ಬದಲಾಯಿಸಲು ಬಯಸುವುದಿಲ್ಲ; ಆಟದ ಮೌಲ್ಯ {lo}.","sw.noSaddle":"ಅವು ಹೊಂದುವುದಿಲ್ಲ ({lo} ≠ {hi}), ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತ ಒಂದೇ ಆಯ್ಕೆ ಇಲ್ಲ: ಪ್ರತಿ ಪಕ್ಷವೂ ತನ್ನ ಆಯ್ಕೆಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ <b>ಬೆರೆಸಬೇಕು</b>.","sw.mix":"ಯಾವ ಒಂದೇ ಆಯ್ಕೆಯೂ ಸುರಕ್ಷಿತವಲ್ಲ, ಆದ್ದರಿಂದ A <b>ಬೆರೆಸಬೇಕು</b>: ಅತ್ಯುತ್ತಮ ಅನುಪಾತದಲ್ಲಿ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಬೇಕು, ಆಗ B ಊಹಿಸಲಾರ.","sw.best":"ಅತ್ಯುತ್ತಮ ಮಿಶ್ರಣ: \"{r1}\" {p1} % ಬಾರಿ ಮತ್ತು \"{r2}\" {p2} % ಬಾರಿ. ಆಗ B ಏನೇ ಮಾಡಿದರೂ A ಗೆ ಸರಾಸರಿ ಕನಿಷ್ಠ <b>{V}</b> ಖಚಿತ. ಈಗ (p = {p}) A ಗೆ ಖಚಿತವಾದದ್ದು ಕೇವಲ {Ep}.","sw.try":"ಪ್ರಯತ್ನಿಸು: ಮೇಲಿನ-ಎಡದ ಸಂಖ್ಯೆಯನ್ನು ಬದಲಿಸಿ, ಅತ್ಯುತ್ತಮ ಆಯ್ಕೆ ಬದಲಾಗುತ್ತದೆಯೇ ನೋಡು.",
  "name":"ಆಟದ ಸಿದ್ಧಾಂತ: ಪ್ರತಿಫಲ ಮಾತೃಕೆ, ಜೀನು ಬಿಂದು, ಮಿಶ್ರ ತಂತ್ರ",
  "fsub":"ಶೂನ್ಯ-ಮೊತ್ತ ಆಟದಲ್ಲಿ ಒಬ್ಬರ ಲಾಭ ಇನ್ನೊಬ್ಬರ ನಷ್ಟ; ಸುರಕ್ಷಿತ ಆಟ ಪ್ರತಿ ಪಕ್ಷದ ಉತ್ತಮ ಕೆಟ್ಟ ಸ್ಥಿತಿಯನ್ನು ಹೋಲಿಸುತ್ತದೆ",
  "idea":"ಶೂನ್ಯ-ಮೊತ್ತ ಪ್ರತಿಫಲ ಮಾತೃಕೆ ಪ್ರತಿ ಆಯ್ಕೆ ಜೋಡಿಗೆ ಆಟಗಾರ A (ಸಾಲುಗಳು) ಎಷ್ಟು ಪಡೆಯುತ್ತಾನೆ ಎಂದು ತೋರಿಸುತ್ತದೆ; ಆಟಗಾರ B (ಕಾಲಮ್‌ಗಳು) ಅಷ್ಟೇ ಕಳೆದುಕೊಳ್ಳುತ್ತಾನೆ. ಮೊದಲು ಅಧೀನ ತಂತ್ರಗಳನ್ನು ತೆಗೆಯಿರಿ. ಸುರಕ್ಷಿತ ಆಟ: A ದೊಡ್ಡ ಕನಿಷ್ಠವಿರುವ ಸಾಲನ್ನು, B ಚಿಕ್ಕ ಗರಿಷ್ಠವಿರುವ ಕಾಲಮ್ ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ. ಎರಡೂ ಸಮವಾದರೆ ಜೀನು ಬಿಂದು, ಆಟಕ್ಕೆ ಸ್ಥಿರ ಮೌಲ್ಯ. ಇಲ್ಲದಿದ್ದರೆ ಪ್ರತಿ ಆಟಗಾರ ಉತ್ತಮ ಅನುಪಾತದಲ್ಲಿ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಮಿಶ್ರಿಸುತ್ತಾನೆ (ನಕ್ಷಾ ವಿಧಾನ).",
  "p.md":"ವಿಧಾನ","p.v":"ಮೇಲಿನ-ಎಡ ಪ್ರತಿಫಲ a₁₁","p.p":"A ಮೊದಲ ತಂತ್ರದ ಸಂಭವನೀಯತೆ p",
  "ex.penalty":"⚽ ಪೆನಾಲ್ಟಿ ಕಿಕ್: ಎಡ ಅಥವಾ ಬಲ ಗುರಿ","ex.tennis":"🎾 ಟೆನಿಸ್ ಸರ್ವ್: ಅಗಲ ಅಥವಾ ದೇಹಕ್ಕೆ","ex.shops":"🏪 ಎರಡು ಅಂಗಡಿಗಳ ಬೆಲೆ ನಿಗದಿ (ಮಾರುಕಟ್ಟೆ ಪಾಲು)","ex.cricket":"🏏 ಬ್ಯಾಟಿಂಗ್ ಯೋಜನೆ ವಿರುದ್ಧ ಬೌಲಿಂಗ್ ಯೋಜನೆ","ex.ads":"📺 ಎರಡು ಸಂಸ್ಥೆಗಳು ಜಾಹೀರಾತು ಆಯ್ಕೆ",
  "l.penalty.r0":"ಎಡ ಗುರಿ","l.penalty.r1":"ಬಲ ಗುರಿ","l.penalty.c0":"ಎಡಕ್ಕೆ ಜಿಗಿ","l.penalty.c1":"ಬಲಕ್ಕೆ ಜಿಗಿ",
  "l.tennis.r0":"ಅಗಲ ಸರ್ವ್","l.tennis.r1":"ದೇಹಕ್ಕೆ ಸರ್ವ್","l.tennis.c0":"ಅಗಲ ನಿರೀಕ್ಷೆ","l.tennis.c1":"ದೇಹ ನಿರೀಕ್ಷೆ",
  "l.shops.r0":"ಕಡಿಮೆ ಬೆಲೆ","l.shops.r1":"ಮಧ್ಯಮ ಬೆಲೆ","l.shops.r2":"ಹೆಚ್ಚು ಬೆಲೆ","l.shops.c0":"ಕಡಿಮೆ ಬೆಲೆ","l.shops.c1":"ಹೆಚ್ಚು ಬೆಲೆ",
  "l.cricket.r0":"ದಾಳಿ","l.cricket.r1":"ಸ್ಟ್ರೈಕ್ ಬದಲಿಸು","l.cricket.r2":"ರಕ್ಷಣೆ","l.cricket.c0":"ವೇಗ","l.cricket.c1":"ಸ್ಪಿನ್","l.cricket.c2":"ಬೌನ್ಸರ್",
  "l.ads.r0":"ಟಿವಿ","l.ads.r1":"ಆನ್‌ಲೈನ್","l.ads.r2":"ಪೋಸ್ಟರ್","l.ads.c0":"ಟಿವಿ","l.ads.c1":"ಆನ್‌ಲೈನ್",
  "v.maximin":"ಸಾಲು ಗರಿಷ್ಠ-ಕನಿಷ್ಠ (A)","v.minimax":"ಕಾಲಮ್ ಕನಿಷ್ಠ-ಗರಿಷ್ಠ (B)","v.saddle":"ಜೀನು ಬಿಂದುವೇ?","v.removed":"ಪ್ರಾಬಲ್ಯದಿಂದ ತೆಗೆದವು",
  "w.yes":"ಹೌದು","w.no":"ಇಲ್ಲ",
  "c.m.dom":"ಪ್ರಾಬಲ್ಯ","c.m.safe":"ಸುರಕ್ಷಿತ ಆಟ, ಜೀನು ಬಿಂದು","c.m.mix":"ಮಿಶ್ರ ತಂತ್ರ (ನಕ್ಷಾ ವಿಧಾನ)","c.A":"ಆಟಗಾರ A (ಸಾಲುಗಳು)","c.B":"ಆಟಗಾರ B (ಕಾಲಮ್‌ಗಳು)","c.rmin":"ಸಾಲು ಕನಿಷ್ಠ","c.cmax":"ಕಾಲಮ್ ಗರಿಷ್ಠ","c.dom":"ಅಧೀನ ತಂತ್ರಗಳು","c.nomix":"ಜೀನು ಬಿಂದು: ಮಿಶ್ರಣ ಬೇಡ",
  "t1.dom":"ಪ್ರಾಬಲ್ಯದಿಂದ ತೆಗೆದವು: {seq}. ಪ್ರತಿ ಕಾಲಮ್‌ನಲ್ಲಿ ಕೆಟ್ಟದಾದ ಸಾಲನ್ನು A ಆಡುವುದಿಲ್ಲ; ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ A ಗೆ ಹೆಚ್ಚು ಕೊಡುವ ಕಾಲಮ್ ಅನ್ನು B ಆಡುವುದಿಲ್ಲ.",
  "t1.domN":"ಇಲ್ಲಿ ಯಾವ ತಂತ್ರವೂ ಅಧೀನವಲ್ಲ: ಪ್ರತಿ ಸಾಲು, ಕಾಲಮ್ ಎಲ್ಲೋ ಗೆಲ್ಲುತ್ತದೆ; ಆದ್ದರಿಂದ ಎಲ್ಲವೂ ಉಳಿಯುತ್ತವೆ.",
  "t2.dom":"ಮೊದಲು ಅಧೀನ ತಂತ್ರಗಳನ್ನು ತೆಗೆದರೆ ಮಾತೃಕೆ ಚಿಕ್ಕದಾಗುತ್ತದೆ, ಹೆಚ್ಚಾಗಿ 2 ಸಾಲುಗಳವರೆಗೆ, ನಕ್ಷಾ ವಿಧಾನಕ್ಕೆ ಸಿದ್ಧ.",
  "t1.safe":"ಗರಿಷ್ಠ-ಕನಿಷ್ಠ {lo} ({R}) = ಕನಿಷ್ಠ-ಗರಿಷ್ಠ {hi} ({C}): ಜೀನು ಬಿಂದು. ಆಟದ ಮೌಲ್ಯ {lo}; ಯಾವ ಆಟಗಾರನೂ ಬದಲಿಸಲು ಬಯಸನು.",
  "t1.safeN":"ಗರಿಷ್ಠ-ಕನಿಷ್ಠ {lo} ({R}) ಕನಿಷ್ಠ-ಗರಿಷ್ಠ {hi} ({C}) ಗಿಂತ ಕಡಿಮೆ: ಜೀನು ಬಿಂದು ಇಲ್ಲ; ಮೌಲ್ಯ {lo}, {hi} ನಡುವೆ; ಆಟಗಾರರು ಮಿಶ್ರಿಸಬೇಕು.",
  "t2.safe":"ಸುರಕ್ಷಿತ ಆಟ ಎಂದರೆ ಕೆಟ್ಟ ಸ್ಥಿತಿಗೆ ಯೋಜನೆ: A ಪ್ರತಿ ಸಾಲಿನ ಕನಿಷ್ಠ, B ಪ್ರತಿ ಕಾಲಮ್‌ನ ಗರಿಷ್ಠ ನೋಡುತ್ತಾರೆ.",
  "t1.mix":"A, {R1} ಅನ್ನು {ps} ಸಂಭವನೀಯತೆಯಿಂದ, {R2} ಅನ್ನು {qs} ಇಂದ ಆಡಬೇಕು; ಆಟದ ಮೌಲ್ಯ {V}. p = {pp} ನಲ್ಲಿ A ಗೆ {E} ಮಾತ್ರ ಖಚಿತ.",
  "t1.mixN":"ಜೀನು ಬಿಂದು ಇದೆ (ಗರಿಷ್ಠ-ಕನಿಷ್ಠ = ಕನಿಷ್ಠ-ಗರಿಷ್ಠ = {lo}); ಆದ್ದರಿಂದ ಒಂದೇ ಶುದ್ಧ ತಂತ್ರ ಉತ್ತಮ: ಮಿಶ್ರಣ ಬೇಡ.",
  "t2.mix":"ಪ್ರತಿ ರೇಖೆ B ಯ ಒಂದು ಕಾಲಮ್ ವಿರುದ್ಧ A ಯ ನಿರೀಕ್ಷಿತ ಪ್ರತಿಫಲ. B ಅತಿ ಕೆಳಗಿನ ರೇಖೆ ಆರಿಸುತ್ತಾನೆ; ಆದ್ದರಿಂದ A ಕೆಳಗಿನ ಗಡಿಯ ಅತ್ಯುನ್ನತ ಬಿಂದುವಿನಲ್ಲಿ p ಆರಿಸುತ್ತಾನೆ.",
  "t3":"ಕೇಳಿ: ಊಹಿಸಬಹುದಾದ ಆಟಗಾರನನ್ನು ಸೋಲಿಸುವುದು ಸುಲಭವೇ? ಸರಿಯಾದ ಅನುಪಾತದಲ್ಲಿ ಯಾದೃಚ್ಛಿಕ ಆಯ್ಕೆಗಳು ಏಕೆ ಸುರಕ್ಷಿತ ಯೋಜನೆ ಆಗಬಹುದು?",
  "t4.penalty":"ಉನ್ನತ ಲೀಗ್‌ಗಳಲ್ಲಿ ಪೆನಾಲ್ಟಿ ಒದೆಯುವವರು, ಗೋಲ್‌ಕೀಪರ್‌ಗಳು ಆಟದ ಸಿದ್ಧಾಂತದ ಅನುಪಾತಕ್ಕೆ ಹತ್ತಿರ ಬದಿ ಬದಲಿಸುತ್ತಾರೆ.",
  "t4.tennis":"ತರಬೇತುದಾರರು ಸರ್ವ್ ದಿಕ್ಕು ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ: ಯಾವಾಗಲೂ ಅಗಲ ಸರ್ವ್ ಮಾಡುವವನನ್ನು ಸುಲಭವಾಗಿ ಊಹಿಸಬಹುದು; ಆದ್ದರಿಂದ ಉತ್ತಮರು ಬದಲಿಸುತ್ತಾರೆ.",
  "t4.shops":"ಪರಸ್ಪರ ಬೆಲೆ ಗಮನಿಸುವ ಅಂಗಡಿಗಳು ಹೆಚ್ಚಾಗಿ ಜೀನು ಬಿಂದುವಿನಂತಹ ಸ್ಥಿರ ಆಯ್ಕೆಯಲ್ಲಿ ನೆಲೆಸುತ್ತವೆ.",
  "t4.cricket":"ನಾಯಕರು, ವಿಶ್ಲೇಷಕರು ಬ್ಯಾಟಿಂಗ್ ಯೋಜನೆಗಳನ್ನು ಬೌಲಿಂಗ್ ಯೋಜನೆಗಳೊಂದಿಗೆ ತೂಗಿ ಯಾವ ಆಯ್ಕೆ ಬಿಡಬಹುದು ಎಂದು ನೋಡುತ್ತಾರೆ.",
  "t4.ads":"ಪ್ರತಿಸ್ಪರ್ಧಿ ಏನು ಮಾಡಬಹುದು ಎಂಬುದರ ವಿರುದ್ಧ ಜಾಹೀರಾತು ಆಯ್ಕೆಗಳನ್ನು ಸಂಸ್ಥೆಗಳು ಪ್ರತಿಫಲ ಕೋಷ್ಟಕಗಳಿಂದ ಹೋಲಿಸುತ್ತವೆ.",
  "q1.dom":"ಫಲಕದಲ್ಲಿ (a₁₁ = {a}): ಅಧೀನ ತಂತ್ರಗಳನ್ನು ಒಂದೊಂದಾಗಿ ತೆಗೆಯಿರಿ. ಯಾವ ತಂತ್ರಗಳು ಉಳಿಯುತ್ತವೆ?",
  "q1.safe":"ಫಲಕದಲ್ಲಿ (a₁₁ = {a}): A, B ಯ ಸುರಕ್ಷಿತ ತಂತ್ರಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. ಜೀನು ಬಿಂದು ಇದೆಯೇ?",
  "q1.mix":"ಫಲಕದಲ್ಲಿ (a₁₁ = {a}): ನಕ್ಷಾ ವಿಧಾನದಿಂದ A ಯ ಉತ್ತಮ ಮಿಶ್ರ ತಂತ್ರ ಮತ್ತು ಆಟದ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"A ಯ ಸಾಲುಗಳು: {m}. ಈ ಶೂನ್ಯ-ಮೊತ್ತ ಆಟಕ್ಕೆ ಜೀನು ಬಿಂದು ಇದೆಯೇ? ಇದ್ದರೆ ಅದರ ಮೌಲ್ಯ ಕೊಡಿ.",
  "q3":"A ಯ ಸಾಲುಗಳು: {m}. ಯಾವ ಸಾಲು ಅಧೀನ, ತೆಗೆಯಬಹುದು?",
  "q4":"A ಯ ಪ್ರತಿಫಲ ಮಾತೃಕೆ [{a}, {b}] / [{c}, {d}]. ಸಾಲು 1 ಆಡುವ ಸಂಭವನೀಯತೆ p ಮತ್ತು ಆಟದ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"A ಯ ಸಾಲುಗಳು: {m}. ಸುರಕ್ಷಿತವಾಗಿ ಆಡಲು B ಯಾವ ಕಾಲಮ್ ಆರಿಸಬೇಕು?",
  "s.nodom":"ಯಾವ ಸಾಲು ಅಥವಾ ಕಾಲಮ್ ಅಧೀನವಲ್ಲ","s.r3":"ಸಾಲು 3 ರ ಪ್ರತಿ ಮೌಲ್ಯ ಸಾಲು 1 ರ ಮೌಲ್ಯವನ್ನು ಮೀರದು; ಆದ್ದರಿಂದ ಸಾಲು 3 ಅಧೀನ"
 }
},
kw:{
  en:{law:["game theory","pay-off matrix","payoff matrix","zero-sum","saddle point","play-safe","play safe","mixed strategy","dominated strateg","value of the game"],
    ex:{penalty:["kicker aims","penalty kick pay-off"],tennis:["tennis serve"],shops:["two shops setting prices","shops setting prices"],cricket:["cricket pay-off","batting against bowling"],ads:["companies advertising","choosing adverts"]},
    gmw:["game theory","pay-off matrix","saddle point","mixed strategy"],param:{v:["entry"],p:["probability"]}},
  es:{law:["teoría de juegos","matriz de pagos","suma cero","punto de silla","jugar seguro","estrategia mixta","estrategia dominada","valor del juego"],
    ex:{penalty:["penalti"],tennis:["saque de tenis"],shops:["dos tiendas"],cricket:["críquet"],ads:["dos empresas","anuncios"]},
    gmw:["teoría de juegos","matriz de pagos","punto de silla","estrategia mixta"],param:{p:["probabilidad"]}},
  hi:{law:["खेल सिद्धांत","भुगतान आव्यूह","शून्य-योग","पल्याण बिंदु","सुरक्षित खेल","मिश्रित रणनीति","खेल का मान"],
    ex:{penalty:["पेनल्टी किक"],tennis:["टेनिस सर्व"],shops:["दो दुकानें"],cricket:["क्रिकेट भुगतान"],ads:["विज्ञापन"]},
    gmw:["खेल सिद्धांत","भुगतान आव्यूह","पल्याण बिंदु","मिश्रित रणनीति"],param:{p:["प्रायिकता"]}},
  te:{law:["ఆట సిద్ధాంతం","లాభ మాత్రిక","శూన్య-మొత్తం","జీను బిందువు","సురక్షిత ఆట","మిశ్రమ వ్యూహం","ఆట విలువ"],
    ex:{penalty:["పెనాల్టీ కిక్"],tennis:["టెన్నిస్ సర్వ్"],shops:["రెండు దుకాణాలు"],cricket:["క్రికెట్ లాభ మాత్రిక"],ads:["ప్రకటనలు"]},
    gmw:["ఆట సిద్ధాంతం","లాభ మాత్రిక","జీను బిందువు","మిశ్రమ వ్యూహం"],param:{p:["సంభావ్యత"]}},
  ta:{law:["விளையாட்டுக் கோட்பாடு","பலன் அணி","பூஜ்ய-கூட்டு","சேணப்புள்ளி","பாதுகாப்பான ஆட்டம்","கலப்பு உத்தி","ஆட்டத்தின் மதிப்பு"],
    ex:{penalty:["பெனால்டி உதை"],tennis:["டென்னிஸ் சர்வ்"],shops:["இரு கடைகள்"],cricket:["கிரிக்கெட் பலன்"],ads:["விளம்பரம்"]},
    gmw:["விளையாட்டுக் கோட்பாடு","பலன் அணி","சேணப்புள்ளி","கலப்பு உத்தி"],param:{p:["நிகழ்தகவு"]}},
  kn:{law:["ಆಟದ ಸಿದ್ಧಾಂತ","ಪ್ರತಿಫಲ ಮಾತೃಕೆ","ಶೂನ್ಯ-ಮೊತ್ತ","ಜೀನು ಬಿಂದು","ಸುರಕ್ಷಿತ ಆಟ","ಮಿಶ್ರ ತಂತ್ರ","ಆಟದ ಮೌಲ್ಯ"],
    ex:{penalty:["ಪೆನಾಲ್ಟಿ ಕಿಕ್"],tennis:["ಟೆನಿಸ್ ಸರ್ವ್"],shops:["ಎರಡು ಅಂಗಡಿಗಳ"],cricket:["ಕ್ರಿಕೆಟ್ ಪ್ರತಿಫಲ"],ads:["ಜಾಹೀರಾತು"]},
    gmw:["ಆಟದ ಸಿದ್ಧಾಂತ","ಪ್ರತಿಫಲ ಮಾತೃಕೆ","ಜೀನು ಬಿಂದು","ಮಿಶ್ರ ತಂತ್ರ"],param:{p:["ಸಂಭವನೀಯತೆ"]}}
}
});
})(window.TB);
