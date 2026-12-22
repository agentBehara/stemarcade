// Random Sampling, Inference & Margin of Error — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='sampling', tx=TB.tr(ID);
const V=['▦','⋮','⚖'];   // one sample, many samples, randomised experiment
const vi=v=>Math.max(0,V.indexOf(v));
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+0.5)*43758.5453);
const NP=1000, ORD=(()=>{ const a=[]; for(let i=0;i<NP;i++) a.push(i); a.sort((x,y)=>hu(x,3)-hu(y,3)); const rk=new Array(NP); a.forEach((v,i)=>{ rk[v]=i; }); return rk; })();
const pickS=(j,n)=>{ const m=new Map(), out=[]; for(let t=0;t<n;t++){ const q=t+Math.floor(hu(j*1009+t*7+1,5)*(NP-t)), A=m.has(t)?m.get(t):t, B=m.has(q)?m.get(q):q; m.set(q,A); out.push(B); } return out; };   // sample j: n different people, every person equally likely (partial shuffle)
const pc=v=>isFinite(v)?fmt(v*100,1)+' %':'—';
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const GR=[[0,30],[30,60],[60,80],[80,100]];   // four grades of a 100-student school (rows of 10 = 10 homerooms)
const MS=(n,meth)=>{ const m=clamp(n,4,100), out=new Set();
  if(meth===0){ pickS(77,m).forEach(i=>out.add(i%100)); let j=0; while(out.size<m&&j<300){ out.add(Math.floor(hu(j++,21)*100)); } }
  else if(meth===1){ GR.forEach(([a,b],g)=>{ const q=Math.max(1,Math.round(m*(b-a)/100)); for(let i=0,c=0;i<200&&c<q;i++){ const x=a+Math.floor(hu(i+g*50,23)*(b-a)); if(!out.has(x)){ out.add(x); c++; } } }); }
  else if(meth===2){ const rows=Math.max(1,Math.round(m/10)), pick=[]; for(let i=0;i<20&&pick.length<rows;i++){ const rr=Math.floor(hu(i,25)*10); if(!pick.includes(rr)) pick.push(rr); } pick.forEach(rr=>{ for(let c=0;c<10;c++) out.add(rr*10+c); }); }
  else { const step=Math.max(1,Math.floor(100/m)), st=Math.floor(hu(3,27)*step); for(let i=st;i<100;i+=step) out.add(i); }
  return out; };
TB.topic({
id:ID, subj:'math', ord:10.8, short:"p̂ ± 2√(p̂(1 − p̂) ÷ n)",
hint:[],
route:[{re:'random sample|sample proportion|margin of error|population (proportion|mean) from a (random )?sample|survey design|randomi[sz]ed (experiment|trial)|observational study|muestra aleatoria|margen de error|experimento aleatorio|यादृच्छिक प्रतिदर्श|యాదృచ్ఛిక నమూనా|சமவாய்ப்பு மாதிரி|பிழை வரம்பு|ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ|ದೋಷದ ಅಂಚು',s:14}],
formula:'p̂ = x ÷ n · ±2√(p̂(1 − p̂) ÷ n)',
params:{ v:{l:'p.v',choice:V}, P:{l:'p.P',u:'%',min:1,max:99,step:1}, n:{l:'p.n',u:'',min:5,max:200,step:1}, k:{l:'p.k',u:'',min:2,max:50,step:1}, e:{l:'p.e',u:'%',min:-40,max:40,step:1} },
examples:[
  {id:'canteen',set:{v:V[0],P:62,n:40,k:20,e:0},N:1200,c1:'#43a047'},
  {id:'fish',set:{v:V[1],P:30,n:50,k:30,e:0},N:800,c1:'#ff7043'},
  {id:'net',set:{v:V[1],P:78,n:100,k:40,e:0},N:5000,c1:'#42a5f5'},
  {id:'seeds',set:{v:V[2],P:60,n:50,k:40,e:16},N:100,c1:'#8bc34a'},
  {id:'methods',set:{v:V[0],P:50,n:20,k:10,e:0},N:100,c1:'#ab47bc'}
],
calc(p){ const P=clamp(Math.round(+p.P||50),1,99), n=clamp(Math.round(+p.n||10),5,200), k=clamp(Math.round(+p.k||2),2,50), e=clamp(Math.round(+p.e||0),-40,40), view=vi(p.v);
  const yes=i=>ORD[i]<P*10;
  const S=[]; for(let j=0;j<k;j++){ const s=pickS(j,n); let x=0; s.forEach(i=>{ if(yes(i)) x++; }); S.push(x/n); }
  const x0=Math.round(S[0]*n), ph=S[0], mean=S.reduce((a,b)=>a+b,0)/k, sd=Math.sqrt(S.reduce((a,b)=>a+(b-mean)*(b-mean),0)/Math.max(1,k-1));
  const moe=2*Math.sqrt(Math.max(ph*(1-ph),0.0025)/n), lo=Math.min(...S), hi=Math.max(...S);
  // randomised experiment: control rate P, treatment rate P + e, n in each group
  const pt=clamp(P+e,0,100)/100, xa=Math.round(n*P/100), xb=Math.round(n*pt), obs=(xb-xa)/n, tot=xa+xb, D=[]; let big=0;
  for(let j=0;j<k;j++){ let rs=tot, rt=2*n, ca=0; for(let i=0;i<n;i++){ if(hu(j*211+i,9)<rs/rt){ ca++; rs--; } rt--; } const d=((tot-ca)-ca)/n; D.push(d); if(Math.abs(d)>=Math.abs(obs)-1e-9) big++; }
  return {P,n,k,e,view,S,x0,ph,mean,sd,moe,lo,hi,xa,xb,obs,D,big,pA:xa/n,pB:xb/n}; },
vals(p,r,ex){ const N=ex.N;
  if(ex.id==='methods'){ const m=clamp(r.n,4,100); return [[tx('v.n'),String(m)],[tx('mt.alloc'),GR.map(([a,b])=>Math.max(1,Math.round(m*(b-a)/100))).join(' + ')],[tx('mt.step'),String(Math.max(1,Math.floor(100/m)))],[tx('mt.rooms'),String(Math.max(1,Math.round(m/10)))]]; }
  if(r.view===2) return [[tx('v.grp'),String(r.n)],[tx('v.ctrl'),r.xa+' ÷ '+r.n+' = '+pc(r.pA)],[tx('v.treat'),r.xb+' ÷ '+r.n+' = '+pc(r.pB)],[tx('v.diff'),pc(r.obs)],[tx('v.shuf'),r.big+' / '+r.k]];
  return [[tx('v.pop'),String(N)],[tx('v.n'),String(r.n)],[tx('v.ph'),r.x0+' ÷ '+r.n+' = '+pc(r.ph)],[tx('v.est'),fmt(r.ph*N)],[tx('v.moe'),'± '+pc(r.moe)],[tx('v.range',{k:r.k}),pc(r.lo)+' – '+pc(r.hi)],[tx('v.true'),r.P+' %']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], N=ex.N, n=r.n, k=r.k, id=ex.id, S=(q,v)=>tx('sw.'+q,v);
  if(id==='methods'){ const m=clamp(n,4,100), al=GR.map(([a,b])=>Math.max(1,Math.round(m*(b-a)/100)));
    const v={m,al:al.join(' + '),c:Math.max(1,Math.round(m/10)),s:Math.max(1,Math.floor(100/m))};
    out.push(S('mIntro',v));
    out.push(S('mIdea'));
    out.push(S(Math.round(m/10)===1?'four1':'fourN',v));
    out.push(S('bias'));
    out.push(S('mTry')); return out; }
  const ids=['canteen','fish','net','seeds'], q=ids.includes(id)?id:'canteen';
  if(r.view===2){ const v={n,xa:r.xa,xb:r.xb,pA:pc(r.pA),pB:pc(r.pB),obs:pc(r.obs),k,big:r.big};
    out.push(S('exp',v));
    out.push(S('expIdea'));
    out.push(S('expRes',v));
    out.push(S(r.big===1?'luck1':'luckN',v)+' '+S(r.big/k<=0.05?'rare':'weak'));
    out.push(S('expTry')); return out; }
  const v={N,n,x0:r.x0,e:Math.abs(r.ph*1000-Math.round(r.ph*1000))<1e-9?'=':'≈',ph:pc(r.ph),est:fmt(r.ph*N),k,lo:pc(r.lo),hi:pc(r.hi),P:r.P,moe:pc(r.moe)};
  out.push(S('q'+q,v));
  out.push(S('idea'));
  out.push(S('res'+q,v));
  out.push(r.view===1?S('range',v):S('moe',v));
  out.push(S('try')); return out; },
talk(p,r,ex){ if(ex.id==='methods'){ const m=clamp(r.n,4,100), o={n:m,a:GR.map(([a,b])=>Math.max(1,Math.round(m*(b-a)/100))).join(', '),s:Math.max(1,Math.floor(100/m)),c:Math.max(1,Math.round(m/10))}; return [tx('t1.methods',o),tx('t2.methods'),tx('t3.methods'),tx('t4.methods'),tx('t5.methods')]; }
  const o={n:r.n,N:ex.N,x:r.x0,ph:pc(r.ph),est:fmt(r.ph*ex.N),P:r.P,k:r.k,lo:pc(r.lo),hi:pc(r.hi),moe:pc(r.moe),sd2:pc(2*r.sd),pa:pc(r.pA),pb:pc(r.pB),d:pc(r.obs),big:r.big};
  const t3=r.view===2?tx(r.big/r.k<=0.05?'t3.2y':'t3.2n',o):tx('t3.'+r.view,o);
  return [tx(r.view===2?'t1e':'t1',o),tx('t2',o),t3,tx('t4.'+ex.id,o),tx('t5',o),tx('t6',o)]; },
draw(c,W,H,p,r,t,ex){ const ph=t>=999?1:(t%9)/9, view=r.view;
  sky(c,W,H); c.save();
  if(ex.id==='methods'){ const meth=t>=999?1:Math.floor(t/2.5)%4, S=MS(r.n,meth), names=['mt.srs','mt.strat','mt.clus','mt.sys'], cols=['#42a5f5','#66bb6a','#ffa726','#ab47bc'];
    label(c,tx('ex.methods'),300,26,THEME.gold,17); label(c,tx(names[meth]),300,62,cols[meth],17);
    for(let i=0;i<100;i++){ const x=90+(i%10)*44, y=100+Math.floor(i/10)*40, g=GR.findIndex(([a,b])=>i>=a&&i<b);
      c.fillStyle=['rgba(66,165,245,0.18)','rgba(102,187,106,0.18)','rgba(255,167,38,0.18)','rgba(171,71,188,0.18)'][g]; c.fillRect(x-20,y-18,42,38);
      c.fillStyle=S.has(i)?cols[meth]:'rgba(150,160,200,0.45)'; c.beginPath(); c.arc(x,y,S.has(i)?11:7,0,7); c.fill(); }
    GR.forEach(([a,b],g)=>txt(c,tx('mt.g'+g),58,100+((a+b)/20-0.5)*40,THEME.muted,12,'right',56));
    txt(c,tx('mt.rows'),300,512,THEME.muted,12,'center',520);
    readout(c,[tx('v.n')+' = '+S.size,tx('mt.d'+meth,{s:String(Math.max(1,Math.floor(100/clamp(r.n,4,100))))})],600,90);
    label(c,tx('mt.goodfor'+meth),770,260,THEME.good,13); c.restore(); return; }
  label(c,exT(this,ex,'what'),30,28,THEME.ink,16,'left'); label(c,tx('c.v'+view),30,60,THEME.gold,15,'left');
  const cur=t>=999?r.k-1:Math.floor(t/1.3)%r.k;
  const grid=(x0,y0,cols,rows,sz,isYes,mark)=>{ for(let i=0;i<cols*rows;i++){ const gx=x0+(i%cols)*sz, gy=y0+Math.floor(i/cols)*sz;
      c.fillStyle=isYes(i)?ex.c1:'rgba(150,160,200,0.35)'; c.beginPath(); c.arc(gx,gy,sz*0.32,0,7); c.fill();
      if(mark&&mark.has(i)){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(gx,gy,sz*0.5,0,7); c.stroke(); } } };
  if(view===0||view===1){ // the population (1000 people) and the current sample
    const s=new Set(pickS(view===0?0:cur,r.n)), sz=view===0?13.5:10.5, x0=view===0?40:30, y0=110;
    grid(x0,y0,40,25,sz,i=>ORD[i]<r.P*10,s);
    label(c,tx('c.pop',{N:ex.N}),x0+20*sz,y0+25*sz+8,THEME.muted,13); }
  if(view===0){ const x=600, y=130; const xp=r.x0, nn=r.n;
    c.fillStyle=THEME.panel; rr(c,x,y,330,220,12); c.fill();
    const kk=clamp(ph*1.5,0,1), sh=Math.round(nn*kk); let yy=0; for(let m=0;m<sh;m++){ const yes=m<xp; c.fillStyle=yes?ex.c1:'rgba(150,160,200,0.6)'; const cx=x+20+(m%20)*15, cy=y+24+Math.floor(m/20)*15; if(cy<y+200){ c.beginPath(); c.arc(cx,cy,5.5,0,7); c.fill(); } }
    label(c,'p̂ = '+xp+' ÷ '+nn+' = '+pc(r.ph),x+165,y+250,THEME.gold,17);
    label(c,tx('c.est',{e:fmt(r.ph*ex.N),N:ex.N}),x+165,y+290,THEME.ink,15);
    label(c,tx('c.moe')+' ± '+pc(r.moe),x+165,y+324,THEME.good,15); }
  if(view===1){ // dot plot of the sample proportions so far
    const X0=490, X1=930, base=440, X=v=>X0+v*(X1-X0);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,base); c.lineTo(X1,base); c.stroke();
    c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='center'; for(let v=0;v<=1.0001;v+=0.1){ c.beginPath(); c.moveTo(X(v),base); c.lineTo(X(v),base+6); c.stroke(); c.fillText(fmt(v*100,0)+'%',X(v),base+20); }
    const seen={}, upto=t>=999?r.k:cur+1; for(let j=0;j<upto;j++){ const v=r.S[j], key=Math.round(v*100), m=seen[key]=(seen[key]||0)+1; c.fillStyle=j===cur?THEME.gold:ex.c1; c.beginPath(); c.arc(X(v),base-8-(m-1)*12,5.5,0,7); c.fill(); }
    c.strokeStyle=THEME.force; c.lineWidth=2.5; c.setLineDash([6,5]); c.beginPath(); c.moveTo(X(r.P/100),base); c.lineTo(X(r.P/100),220); c.stroke(); c.setLineDash([]);
    label(c,tx('c.true',{P:r.P}),X(r.P/100),206,THEME.force,13);
    c.fillStyle='rgba(61,220,151,0.18)'; c.fillRect(X(clamp(r.mean-2*r.sd,0,1)),base-150,X(clamp(r.mean+2*r.sd,0,1))-X(clamp(r.mean-2*r.sd,0,1)),150);
    label(c,tx('c.spread',{m:pc(2*r.sd)}),(X0+X1)/2,base+44,THEME.good,14);
    label(c,tx('c.sample',{j:cur+1,k:r.k})+': p̂ = '+pc(r.S[cur]),(X0+X1)/2,170,THEME.gold,14); }
  if(view===2){ // two groups, then the shuffle test
    const sz=14, cols=10, rows=Math.ceil(r.n/cols), gy=120, gA=40, gB=230;
    for(let i=0;i<r.n;i++){ const cx=gA+(i%cols)*sz+8, cy=gy+Math.floor(i/cols)*sz; c.fillStyle=i<r.xa?ex.c1:'rgba(150,160,200,0.45)'; c.beginPath(); c.arc(cx,cy,5,0,7); c.fill();
      const cx2=gB+(i%cols)*sz+8; c.fillStyle=i<r.xb?THEME.gold:'rgba(150,160,200,0.45)'; c.beginPath(); c.arc(cx2,cy,5,0,7); c.fill(); }
    const yb=gy+Math.min(rows,20)*sz+14; label(c,exT(this,ex,'ga')+' '+pc(r.pA),gA+70,yb,ex.c1,13); label(c,exT(this,ex,'gb')+' '+pc(r.pB),gB+70,yb+28,THEME.gold,13);
    const X0=430, X1=930, base=440, X=v=>X0+(clamp(v,-0.6,0.6)+0.6)/1.2*(X1-X0);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,base); c.lineTo(X1,base); c.stroke();
    c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='center'; for(let v=-0.6;v<=0.6001;v+=0.2){ c.beginPath(); c.moveTo(X(v),base); c.lineTo(X(v),base+6); c.stroke(); c.fillText(fmt(v*100,0)+'%',X(v),base+20); }
    const seen={}, upto=t>=999?r.k:Math.min(r.k,Math.floor(ph*1.3*r.k)+1); for(let j=0;j<upto;j++){ const v=r.D[j], key=Math.round(v*50), m=seen[key]=(seen[key]||0)+1; c.fillStyle=Math.abs(v)>=Math.abs(r.obs)-1e-9?THEME.force:'rgba(150,160,200,0.85)'; c.beginPath(); c.arc(X(v),base-7-(m-1)*11,5,0,7); c.fill(); }
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(X(r.obs),base); c.lineTo(X(r.obs),200); c.stroke();
    label(c,tx('c.obs',{d:pc(r.obs)}),X(r.obs),188,THEME.gold,14);
    label(c,tx('c.shuf',{b:r.big,k:r.k}),(X0+X1)/2,base+46,THEME.force,14); }
  const L=view===2?[tx('c.ctrl')+' '+pc(r.pA),tx('c.treat')+' '+pc(r.pB),tx('c.diff')+' '+pc(r.obs)]:['n = '+r.n,'p̂ = '+pc(view===1?r.S[cur]:r.ph),tx('c.moe')+' ± '+pc(r.moe)];
  readout(c,L,W-250,14);
  c.restore();
},
problems(p,r,ex){ const N=ex.N;
  if(ex.id==='methods'){ const m=clamp(r.n,4,100), al=GR.map(([a,b])=>Math.max(1,Math.round(m*(b-a)/100)));
    const n2=pick([5,10,20,25]), N2=pick([500,1000,2000]);
    return [{from:true,q:tx('q1.methods',{n:m}),steps:['30 % · 30 % · 20 % · 20 %',GR.map(([a,b],i)=>`${m} × ${(b-a)} % = ${al[i]}`).join(';  ')],ans:al.join(' + ')},
      {q:tx('q2.methods',{n:n2*N2/1000*10,N:N2}),steps:[`${N2} ÷ ${n2*N2/1000*10} = ${fmt(N2/(n2*N2/1000*10))}`,tx('s2.methods')],ans:tx('a2.methods',{k:fmt(N2/(n2*N2/1000*10))})},
      {q:tx('q3.methods.'+pick([0,1,2,3])),steps:[tx('s3.methods'),tx('s3b.methods')],ans:tx('a3.methods')},
      {q:tx('q4.methods.'+pick([0,1,2])),steps:[tx('s4.methods'),tx('s4b.methods')],ans:tx('a4.methods')},
      {q:tx('q5.methods'),steps:[tx('s5.methods'),tx('s5b.methods')],ans:tx('a5.methods')}]; }
  const cur=r.view===2?{from:true,q:tx('q1e',{n:r.n,a:r.xa,b:r.xb,k:r.k,big:r.big}),steps:[`${r.xb} ÷ ${r.n} − ${r.xa} ÷ ${r.n} = ${pc(r.obs)}`,tx('s1e',{big:r.big,k:r.k,f:pc(r.big/r.k)})],ans:tx(r.big/r.k<=0.05?'a1y':'a1n',{d:pc(r.obs)})}
    :{from:true,q:tx('q1',{what:exT(this,ex,'what'),n:r.n,x:r.x0,N}),steps:[`p̂ = ${r.x0} ÷ ${r.n} = ${pc(r.ph)}`,tx('s1b',{ph:pc(r.ph),N,e:fmt(r.ph*N)}),`± 2√(${fmt(r.ph,3)} × ${fmt(1-r.ph,3)} ÷ ${r.n}) = ± ${pc(r.moe)}`],ans:tx('a1',{e:fmt(r.ph*N),m:pc(r.moe)})};
  const n2=pick([20,25,40,50]), x2=rint(3,n2-3), N2=pick([400,600,800,1000,1200]);
  const q2={q:tx('q2',{n:n2,x:x2,N:N2}),steps:[`p̂ = ${x2} ÷ ${n2} = ${pc(x2/n2)}`,`${pc(x2/n2)} × ${N2} = ${fmt(x2/n2*N2)}`],ans:tx('a2',{e:fmt(x2/n2*N2)})};
  const n3=pick([100,400,625,2500]);
  const q3={q:tx('q3',{n:n3}),steps:['± 2√(0.5 × 0.5 ÷ n) = ± 1 ÷ √n',`1 ÷ √${n3} = 1 ÷ ${fmt(Math.sqrt(n3))} = ${pc(1/Math.sqrt(n3))}`],ans:'± '+pc(1/Math.sqrt(n3))};
  const k4=pick(['sv','ob','ex']);
  const q4={q:tx('q4.'+k4),steps:[tx('s4.'+k4),tx('s4b')],ans:tx('a4.'+k4)};
  const k5=pick(['team','web','door']);
  const q5={q:tx('q5.'+k5),steps:[tx('s5.'+k5)],ans:tx('a5.'+k5)};
  q5.steps.push(tx('s5b'));
  const a6=rint(20,30), b6=a6+pick([3,5,8,12]), sh=pick([2,4,9,18,30]);
  const q6={q:tx('q6',{a:a6,b:b6,s:sh}),steps:[`${b6} ÷ 50 − ${a6} ÷ 50 = ${pc((b6-a6)/50)}`,tx('s6',{s:sh,f:pc(sh/100)})],ans:tx(sh<=5?'a1y':'a1n',{d:pc((b6-a6)/50)})};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  if(x.has(q,K.vexp)) setP('v',V[2],tx('c.v2')); else if(x.has(q,K.vmany)) setP('v',V[1],tx('c.v1')); else if(x.has(q,K.vone)) setP('v',V[0],tx('c.v0'));
  const last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ const bef=low.slice(Math.max(0,n.at-20),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,16), pct=/^\s*%/.test(aft);
    if(pct){ n.kind='used'; if(last(bef,K.ew)>=0||/^\s*%\s*(more|higher|better|más|अधिक|ఎక్కువ|அதிக|ಹೆಚ್ಚು)/.test(aft)) setP('e',n.v); else setP('P',n.v); return; }
    if(x.has(aft,K.kw2)){ n.kind='used'; setP('k',n.v); return; }
    if(last(bef,K.nw)>=0||x.has(aft,K.countw)){ n.kind='used'; setP('n',n.v); } }); },
tests:[
  ["en","random sample of 40 students about a new canteen menu, 62% of the school want it","canteen",{"v":"▦","n":40,"P":62}],
  ["en","sampling fish in a lake: 30 samples of 50 fish, sample proportion and margin of error","fish",{"v":"⋮","k":30,"n":50}],
  ["en","survey of households with internet: random sample of 100, 78% true proportion, repeated samples","net",{"v":"⋮","n":100,"P":78}],
  ["en","randomised experiment: seeds with fertiliser germinate 16% more, 50 seeds per group","seeds",{"v":"⚖","e":16,"n":50}],
  ["en","margin of error for a school canteen survey of 100 students","canteen",{"n":100}],
  ["es","muestra aleatoria de 40 estudiantes sobre el menú del comedor escolar","canteen",{"n":40}],
  ["es","experimento aleatorio con semillas y abono","seeds",{"v":"⚖"}],
  ["hi","स्कूल कैंटीन के नए मेनू पर 40 विद्यार्थियों का यादृच्छिक प्रतिदर्श","canteen",{"n":40}],
  ["hi","झील की मछलियों का यादृच्छिक प्रतिदर्श, कई प्रतिदर्श","fish",{"v":"⋮"}],
  ["te","ఇంటర్నెట్ ఉన్న ఇళ్ల యాదృచ్ఛిక నమూనా, 100 ఇళ్లు","net",{"n":100}],
  ["te","విత్తనాలు ఎరువు యాదృచ్ఛిక ప్రయోగం","seeds",{"v":"⚖"}],
  ["ta","ஏரி மீன்கள் சமவாய்ப்பு மாதிரி, பிழை வரம்பு","fish",{}],
  ["ta","விதைகள் உரம் சமவாய்ப்புச் சோதனை","seeds",{"v":"⚖"}],
  ["kn","ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಮೆನು ಬಗ್ಗೆ 40 ವಿದ್ಯಾರ್ಥಿಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ","canteen",{"n":40}],
  ["kn","ಇಂಟರ್ನೆಟ್ ಇರುವ ಮನೆಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ, ದೋಷದ ಅಂಚು","net",{}],
  ["en", "sampling methods: simple random, stratified, cluster and systematic sample of 20 students", "methods", {"n": 20}],
  ["es", "métodos de muestreo: estratificado, por conglomerados y sistemático", "methods", {}],
  ["hi", "प्रतिदर्श लेने के तरीके: स्तरित, गुच्छ, क्रमबद्ध", "methods", {}],
  ["te", "నమూనా పద్ధతులు: స్తరిత, గుచ్ఛ, క్రమబద్ధ", "methods", {}],
  ["ta", "மாதிரி எடுக்கும் வழிகள்: அடுக்கு மாதிரி, கொத்து மாதிரி", "methods", {}],
  ["kn", "ಮಾದರಿ ವಿಧಾನ: ಸ್ತರೀಕೃತ, ಗುಚ್ಛ, ವ್ಯವಸ್ಥಿತ", "methods", {}]
],
i18n:{
 en:{
  "sw.mIntro":"A school has 100 students in 4 grades and 10 homerooms (rows of 10). We want to ask {m} of them.","sw.mIdea":"A <b>sample</b> is the small group we ask. A good sample is <b>random</b>: chosen by chance, not by who is easy to reach.","sw.four1":"Four ways: <b>simple random</b> (everyone equally likely); <b>stratified</b> (random within each grade: {al}); <b>cluster</b> ({c} whole homeroom at random); <b>systematic</b> (every {s}th student from a random start).","sw.fourN":"Four ways: <b>simple random</b> (everyone equally likely); <b>stratified</b> (random within each grade: {al}); <b>cluster</b> ({c} whole homerooms at random); <b>systematic</b> (every {s}th student from a random start).","sw.bias":"A bigger sample does not fix <b>bias</b> (a lean in one direction), such as only asking keen students who reply online.","sw.mTry":"Try it: change the sample size and compare the four pictures.","sw.exp":"An experiment: {n} seeds get no fertiliser, {n} other seeds get fertiliser. Which seed goes where is decided at random.","sw.expIdea":"Random groups mean the <b>only</b> planned difference is the fertiliser, so an experiment can show <b>cause</b>.","sw.expRes":"Sprouted: {xa} of {n} without ({pA}), {xb} of {n} with ({pB}). Difference: <b>{obs}</b>.","sw.luck1":"Could luck alone do that? Shuffling the labels {k} times gave a gap this big {big} time.","sw.luckN":"Could luck alone do that? Shuffling the labels {k} times gave a gap this big {big} times.","sw.rare":"That is rare (5 in 100 or fewer), so the fertiliser <b>probably works</b>.","sw.weak":"That is not rare enough (more than 5 in 100), so the evidence is <b>weak</b>.","sw.expTry":"Try it: set the effect to 0. Big gaps become common in the shuffles.","sw.qcanteen":"What share of the {N} students want the new canteen menu? Checking all {N} is too much work, so we pick {n} at random.","sw.qfish":"What share of the {N} fish in the lake are carp? Checking all {N} is too much work, so we pick {n} at random.","sw.qnet":"What share of the {N} homes have internet? Checking all {N} is too much work, so we pick {n} at random.","sw.qseeds":"What share of the {N} seeds sprout? Checking all {N} is too much work, so we pick {n} at random.","sw.idea":"A <b>random sample</b> gives everyone the same chance to be picked, so its share is a fair guess for the whole group.","sw.rescanteen":"{x0} of {n} said yes: {x0} ÷ {n} {e} <b>{ph}</b>. For all {N}: about {est}.","sw.resfish":"{x0} of {n} were carp: {x0} ÷ {n} {e} <b>{ph}</b>. For all {N}: about {est}.","sw.resnet":"{x0} of {n} had internet: {x0} ÷ {n} {e} <b>{ph}</b>. For all {N}: about {est}.","sw.resseeds":"{x0} of {n} sprouted: {x0} ÷ {n} {e} <b>{ph}</b>. For all {N}: about {est}.","sw.range":"Different samples give different answers: over {k} samples it ranged from {lo} to {hi}. The true share is {P}%.","sw.moe":"Another sample would give a slightly different answer. The <b>margin of error</b> is about ± {moe}: the true share (here {P}%) is very likely within that.","sw.try":"Try it: raise the sample size n. Answers spread less; four times the sample halves the margin of error.",
  "name":"Random Sampling, Inference & Margin of Error",
  "fsub":"sample proportion p̂ = x ÷ n;  estimate for the population = p̂ × N;  margin of error ≈ ±2√(p̂(1 − p̂) ÷ n) (about 95 % of samples)",
  "idea":"We cannot ask everyone, so we ask a random sample. Every random sample gives a slightly different answer; how much the answers vary tells us the margin of error. Bigger samples vary less.",
  "p.v":"view","p.P":"true share in the population","p.n":"sample size n","p.k":"number of samples","p.e":"effect of the treatment",
  "ex.canteen":"🍱 School canteen survey","ex.fish":"🐟 Fish in a lake","ex.net":"🏠 Homes with internet","ex.seeds":"🌱 Fertiliser trial on seeds",
  "canteen.what":"🍱 students who want the new canteen menu","fish.what":"🐟 share of fish in a lake that are carp","net.what":"🏠 homes in a town with internet","seeds.what":"🌱 seeds that sprout: fertiliser vs none",
  "canteen.ga":"A","canteen.gb":"B","fish.ga":"A","fish.gb":"B","net.ga":"A","net.gb":"B","seeds.ga":"no fertiliser","seeds.gb":"fertiliser",
  "v.pop":"population size N","v.n":"sample size n","v.ph":"sample proportion p̂","v.est":"estimate for the population","v.moe":"margin of error","v.range":"p̂ over {k} samples","v.true":"true share (unknown in real life)",
  "v.grp":"seeds in each group","v.ctrl":"no fertiliser: sprouted","v.treat":"fertiliser: sprouted","v.diff":"difference","v.shuf":"shuffles with a difference this big",
  "t1":"Sample of {n} from {N}: {x} said yes, so p̂ = {ph}. Estimate for everyone: {ph} × {N} ≈ {est}.",
  "t1e":"Seeds were randomly split into two groups of {n}: {pa} sprouted without fertiliser, {pb} with it — a difference of {d}.",
  "t2":"Random sample: everyone has the same chance of being picked, so p̂ is a fair estimate of the true share ({P} %). Asking only friends would be biased.",
  "t3.0":"Take another sample and p̂ changes a little: that is sampling variation. The margin of error is about ± {moe}.",
  "t3.1":"Over {k} samples p̂ went from {lo} to {hi}. About 95 % of samples fall within ± {sd2} of the centre: the margin of error. Four times the sample size halves it.",
  "t3.2y":"Shuffling the labels at random gave a difference this big in only {big} of {k} shuffles: chance alone rarely does it, so the fertiliser probably works.",
  "t3.2n":"Shuffling the labels at random gave a difference this big in {big} of {k} shuffles: chance alone often does it, so the evidence is weak.",
  "t4.canteen":"Survey design: ask a clear, neutral question ('Do you want the new menu?'), not a leading one ('Don't you love the tasty new menu?').",
  "t4.fish":"Ecologists net fish at random places and depths; netting only near the shore would miss fish that live in deep water.",
  "t4.net":"A phone-only survey misses homes without phones: the way you collect data decides who is in the sample.",
  "t4.seeds":"In an experiment the seeds are randomly assigned to groups, so the only planned difference is the fertiliser. That is why experiments can show cause.",
  "t5":"Three kinds of study: a survey asks people; an observational study watches without changing anything; an experiment randomly assigns a treatment. Only an experiment shows cause and effect.",
  "t6":"When you read a report, ask: Who was sampled? How many? Was it random? What was the margin of error?",
  "q1":"On the board ({what}): in a random sample of {n}, {x} said yes. The population is {N}. Estimate how many in the population say yes, with a margin of error.",
  "s1b":"Estimate = {ph} × {N} = {e}","a1":"about {e} (margin ± {m})",
  "q1e":"On the board: two random groups of {n} seeds. Without fertiliser {a} sprouted, with fertiliser {b}. In {big} of {k} random shuffles the difference was at least as big. Does the fertiliser work?",
  "s1e":"Share of shuffles at least as big: {big} ÷ {k} = {f}","a1y":"difference {d} is unlikely by chance: the treatment likely works","a1n":"difference {d} could easily be chance: no clear effect",
  "q2":"In a random sample of {n} students, {x} walk to school. The school has {N} students. About how many walk?","a2":"about {e} students",
  "q3":"A poll of {n} people finds p̂ close to 50 %. What is the margin of error?",
  "q4.sv":"A class asks 200 shoppers which fruit they buy most. Survey, observational study or experiment?","s4.sv":"People are asked questions; nothing is assigned","a4.sv":"survey",
  "q4.ob":"Researchers record how many hours students sleep and their test scores, without changing anything. What kind of study is it?","s4.ob":"They only watch and record","a4.ob":"observational study",
  "q4.ex":"Volunteers are randomly put into two groups: one drinks water before a run, the other does not, and times are compared. What kind of study is it?","s4.ex":"A treatment is assigned at random","a4.ex":"experiment",
  "s4b":"Only a randomised experiment can show cause and effect",
  "q5.team":"To learn whether students want more sports, a reporter asks only the football team. What is wrong?","s5.team":"The team likes sport more than most students","a5.team":"biased sample: not random",
  "q5.web":"A website poll gets 5000 votes on whether homework should end. Can we trust it for all students?","s5.web":"Only people who chose to vote are counted (voluntary response)","a5.web":"no: voluntary response is biased",
  "q5.door":"A survey about bus use stands at the bus stop and asks the people there. What is the flaw?","s5.door":"People at a bus stop already use the bus","a5.door":"biased sample: the place picks the people",
  "s5b":"A fair sample gives every person the same chance to be chosen",
  "q6":"Two random groups of 50 students: {a} improved with old flash cards, {b} improved with a new app. In {s} of 100 random shuffles the difference was at least as big. Is the app better?",
  "s6":"Share of shuffles: {s} ÷ 100 = {f} (5 % or less counts as unusual)",
  "c.v0":"one random sample","c.v1":"many random samples","c.v2":"randomised experiment","c.pop":"population of {N} (1 dot = 1 or more people)","c.est":"estimate ≈ {e} of {N}","c.moe":"margin of error","c.true":"true {P} %","c.spread":"95 % of samples: ± {m}","c.sample":"sample {j} of {k}",
  "c.obs":"observed {d}","c.shuf":"{b} of {k} shuffles as big","c.ctrl":"control:","c.treat":"treatment:","c.diff":"difference:",
  "ex.methods":"🏫 Four ways to sample a school",
  "methods.what":"students",
  "mt.alloc":"stratified: per grade",
  "mt.step":"systematic: every k-th",
  "mt.rooms":"cluster: homerooms",
  "mt.srs":"simple random sample",
  "mt.strat":"stratified random sample",
  "mt.clus":"cluster sample",
  "mt.sys":"systematic sample",
  "mt.g0":"grade 9",
  "mt.g1":"grade 10",
  "mt.g2":"grade 11",
  "mt.g3":"grade 12",
  "mt.rows":"each row of 10 is one homeroom",
  "mt.d0":"every student equally likely",
  "mt.d1":"random within each grade",
  "mt.d2":"whole homerooms at random",
  "mt.d3":"every {s}-th from a random start",
  "mt.goodfor0":"simple, needs a full list",
  "mt.goodfor1":"every group represented",
  "mt.goodfor2":"cheap when groups are spread out",
  "mt.goodfor3":"easy along a list or a line",
  "t1.methods":"Sample size {n}: stratified takes {a} students from grades 9, 10, 11, 12; systematic takes every {s}-th; cluster takes {c} whole homerooms.",
  "t2.methods":"Bias comes from how data is collected: undercoverage (some people cannot be chosen), nonresponse (chosen people do not answer), voluntary response (only keen people reply) and wording (a leading question). A bigger sample does not fix bias.",
  "t3.methods":"Experiments need: a control group, random assignment, enough subjects (replication), blocking by a known factor such as grade, and blinding (subjects, and if possible judges, do not know the treatment; a placebo can help).",
  "t4.methods":"Ask: a survey about the canteen is posted online and only 40 students answer. Which bias is this? (Voluntary response and nonresponse.)",
  "t5.methods":"Stratify when groups differ in the answer (grades, regions); use clusters when travel or lists are costly; check that each method still gives every member a known chance.",
  "q1.methods":"On the board: a stratified sample of {n} from 100 students (30 % grade 9, 30 % grade 10, 20 % grade 11, 20 % grade 12). How many from each grade?",
  "q2.methods":"A systematic sample of {n} from a list of {N}. What is the step k?",
  "s2.methods":"choose a random start between 1 and k, then every k-th name",
  "a2.methods":"k = {k}",
  "q3.methods.0":"A phone survey only calls landlines. Which bias?",
  "q3.methods.1":"Half the families chosen never return the form. Which bias?",
  "q3.methods.2":"A website asks visitors to vote on homework. Which bias?",
  "q3.methods.3":"\"Don't you agree the canteen is too expensive?\" Which bias?",
  "s3.methods":"Ask who could not be chosen, who did not answer, who chose themselves, and whether the question pushes an answer.",
  "s3b.methods":"Each of these makes the sample unlike the population.",
  "a3.methods":"undercoverage · nonresponse · voluntary response · wording (in the order of the four questions)",
  "q4.methods.0":"Testing a study app, boys and girls may respond differently. How should students be assigned?",
  "q4.methods.1":"Why should students not know whether they got the real app or a fake one?",
  "q4.methods.2":"Why test the app on 100 students instead of 4?",
  "s4.methods":"Design principles: control, random assignment, replication, blocking, blinding.",
  "s4b.methods":"Each removes a source of doubt about the result.",
  "a4.methods":"block by group then randomise · blinding (placebo) · replication (in question order)",
  "q5.methods":"A school picks 3 homerooms at random and surveys everyone in them. Which method is this, and one risk?",
  "s5.methods":"whole groups are chosen at random",
  "s5b.methods":"if homerooms differ a lot, the estimate can be off",
  "a5.methods":"cluster sample; homerooms may not represent the school"
 },
 es:{
  "sw.mIntro":"Una escuela tiene 100 alumnos en 4 cursos y 10 grupos-clase (filas de 10). Queremos preguntar a {m} de ellos.","sw.mIdea":"Una <b>muestra</b> es el grupo pequeño al que preguntamos. Una buena muestra es <b>aleatoria</b>: elegida al azar, no por quién es fácil de encontrar.","sw.four1":"Cuatro formas: <b>aleatoria simple</b> (todos igual de probables); <b>estratificada</b> (al azar dentro de cada curso: {al}); <b>por conglomerados</b> ({c} grupo-clase entero al azar); <b>sistemática</b> (cada {s}-ésimo alumno desde un inicio al azar).","sw.fourN":"Cuatro formas: <b>aleatoria simple</b> (todos igual de probables); <b>estratificada</b> (al azar dentro de cada curso: {al}); <b>por conglomerados</b> ({c} grupos-clase enteros al azar); <b>sistemática</b> (cada {s}-ésimo alumno desde un inicio al azar).","sw.bias":"Una muestra más grande no arregla el <b>sesgo</b> (una inclinación hacia un lado), como preguntar solo a los alumnos interesados que responden en línea.","sw.mTry":"Pruébalo: cambia el tamaño de la muestra y compara los cuatro dibujos.","sw.exp":"Un experimento: {n} semillas no reciben abono y otras {n} semillas sí. Qué semilla va a cada grupo se decide al azar.","sw.expIdea":"Con grupos al azar, la <b>única</b> diferencia planeada es el abono, así que un experimento puede mostrar una <b>causa</b>.","sw.expRes":"Brotaron: {xa} de {n} sin abono ({pA}), {xb} de {n} con abono ({pB}). Diferencia: <b>{obs}</b>.","sw.luck1":"¿Podría ser solo suerte? Al mezclar las etiquetas {k} veces, salió una diferencia así de grande {big} vez.","sw.luckN":"¿Podría ser solo suerte? Al mezclar las etiquetas {k} veces, salió una diferencia así de grande {big} veces.","sw.rare":"Eso es raro (5 de cada 100 o menos), así que el abono <b>probablemente funciona</b>.","sw.weak":"Eso no es lo bastante raro (más de 5 de cada 100), así que la prueba es <b>débil</b>.","sw.expTry":"Pruébalo: pon el efecto en 0. Las diferencias grandes se vuelven comunes en las mezclas.","sw.qcanteen":"¿Qué parte de los {N} alumnos quiere el nuevo menú del comedor? Revisar a los {N} es demasiado trabajo, así que elegimos {n} al azar.","sw.qfish":"¿Qué parte de los {N} peces del lago son carpas? Revisar los {N} es demasiado trabajo, así que elegimos {n} al azar.","sw.qnet":"¿Qué parte de los {N} hogares tiene internet? Revisar los {N} es demasiado trabajo, así que elegimos {n} al azar.","sw.qseeds":"¿Qué parte de las {N} semillas brota? Revisar las {N} es demasiado trabajo, así que elegimos {n} al azar.","sw.idea":"Una <b>muestra aleatoria</b> da a todos la misma probabilidad de ser elegidos, así que su proporción es una estimación justa para todo el grupo.","sw.rescanteen":"{x0} de {n} dijeron que sí: {x0} ÷ {n} {e} <b>{ph}</b>. Para los {N}: unos {est}.","sw.resfish":"{x0} de {n} eran carpas: {x0} ÷ {n} {e} <b>{ph}</b>. Para los {N}: unos {est}.","sw.resnet":"{x0} de {n} tenían internet: {x0} ÷ {n} {e} <b>{ph}</b>. Para los {N}: unos {est}.","sw.resseeds":"{x0} de {n} brotaron: {x0} ÷ {n} {e} <b>{ph}</b>. Para las {N}: unas {est}.","sw.range":"Muestras distintas dan respuestas distintas: en {k} muestras fue de {lo} a {hi}. La proporción real es {P}%.","sw.moe":"Otra muestra daría una respuesta un poco distinta. El <b>margen de error</b> es de unos ± {moe}: es muy probable que la proporción real (aquí {P}%) esté dentro de ese margen.","sw.try":"Pruébalo: sube el tamaño de muestra n. Las respuestas varían menos; una muestra cuatro veces mayor reduce el margen de error a la mitad.",
  "name":"Muestreo aleatorio, inferencia y margen de error",
  "fsub":"proporción muestral p̂ = x ÷ n;  estimación para la población = p̂ × N;  margen de error ≈ ±2√(p̂(1 − p̂) ÷ n) (cerca del 95 % de las muestras)",
  "idea":"No podemos preguntar a todos, así que preguntamos a una muestra aleatoria. Cada muestra da una respuesta un poco distinta; cuánto varían indica el margen de error. Las muestras grandes varían menos.",
  "p.v":"vista","p.P":"proporción real en la población","p.n":"tamaño de muestra n","p.k":"número de muestras","p.e":"efecto del tratamiento",
  "ex.canteen":"🍱 Encuesta del comedor escolar","ex.fish":"🐟 Peces en un lago","ex.net":"🏠 Hogares con internet","ex.seeds":"🌱 Ensayo de abono en semillas",
  "canteen.what":"🍱 estudiantes que quieren el nuevo menú","fish.what":"🐟 parte de los peces del lago que son carpas","net.what":"🏠 hogares de un pueblo con internet","seeds.what":"🌱 semillas que brotan: con abono o sin él",
  "canteen.ga":"A","canteen.gb":"B","fish.ga":"A","fish.gb":"B","net.ga":"A","net.gb":"B","seeds.ga":"sin abono","seeds.gb":"con abono",
  "v.pop":"tamaño de la población N","v.n":"tamaño de muestra n","v.ph":"proporción muestral p̂","v.est":"estimación para la población","v.moe":"margen de error","v.range":"p̂ en {k} muestras","v.true":"proporción real (desconocida en la vida real)",
  "v.grp":"semillas por grupo","v.ctrl":"sin abono: brotaron","v.treat":"con abono: brotaron","v.diff":"diferencia","v.shuf":"mezclas con una diferencia así de grande",
  "t1":"Muestra de {n} entre {N}: {x} dijeron sí, así que p̂ = {ph}. Estimación para todos: {ph} × {N} ≈ {est}.",
  "t1e":"Las semillas se repartieron al azar en dos grupos de {n}: brotaron {pa} sin abono y {pb} con abono, una diferencia de {d}.",
  "t2":"Muestra aleatoria: todos tienen la misma probabilidad de ser elegidos, así p̂ estima con justicia la proporción real ({P} %). Preguntar solo a amigos estaría sesgado.",
  "t3.0":"Toma otra muestra y p̂ cambia un poco: es la variación muestral. El margen de error es de unos ± {moe}.",
  "t3.1":"En {k} muestras p̂ fue de {lo} a {hi}. Cerca del 95 % de las muestras cae a ± {sd2} del centro: el margen de error. Cuadruplicar la muestra lo reduce a la mitad.",
  "t3.2y":"Al mezclar las etiquetas al azar, una diferencia así de grande salió solo en {big} de {k} mezclas: el azar casi nunca lo logra, así que el abono probablemente funciona.",
  "t3.2n":"Al mezclar las etiquetas al azar, una diferencia así de grande salió en {big} de {k} mezclas: el azar lo logra a menudo, así que la evidencia es débil.",
  "t4.canteen":"Diseño de encuestas: haz una pregunta clara y neutral («¿Quieres el nuevo menú?»), no una que induzca («¿Verdad que te encanta el delicioso menú nuevo?»).",
  "t4.fish":"Los ecólogos pescan en lugares y profundidades al azar; pescar solo cerca de la orilla dejaría fuera a los peces de aguas profundas.",
  "t4.net":"Una encuesta solo por teléfono deja fuera los hogares sin teléfono: la forma de recoger datos decide quién entra en la muestra.",
  "t4.seeds":"En un experimento las semillas se asignan al azar a los grupos, así la única diferencia planeada es el abono. Por eso los experimentos pueden mostrar causas.",
  "t5":"Tres tipos de estudio: una encuesta pregunta; un estudio observacional mira sin cambiar nada; un experimento asigna un tratamiento al azar. Solo el experimento muestra causa y efecto.",
  "t6":"Al leer un informe pregunta: ¿a quién se muestreó? ¿A cuántos? ¿Fue al azar? ¿Cuál fue el margen de error?",
  "q1":"En la pizarra ({what}): en una muestra aleatoria de {n}, {x} dijeron sí. La población es {N}. Estima cuántos dicen sí en la población, con margen de error.",
  "s1b":"Estimación = {ph} × {N} = {e}","a1":"unos {e} (margen ± {m})",
  "q1e":"En la pizarra: dos grupos aleatorios de {n} semillas. Sin abono brotaron {a}, con abono {b}. En {big} de {k} mezclas aleatorias la diferencia fue al menos igual. ¿Funciona el abono?",
  "s1e":"Parte de las mezclas al menos igual: {big} ÷ {k} = {f}","a1y":"una diferencia de {d} es poco probable por azar: el tratamiento probablemente funciona","a1n":"una diferencia de {d} puede salir fácilmente por azar: sin efecto claro",
  "q2":"En una muestra aleatoria de {n} estudiantes, {x} van a pie a la escuela. La escuela tiene {N} estudiantes. ¿Unos cuántos van a pie?","a2":"unos {e} estudiantes",
  "q3":"Una encuesta a {n} personas da p̂ cerca del 50 %. ¿Cuál es el margen de error?",
  "q4.sv":"Una clase pregunta a 200 compradores qué fruta compran más. ¿Encuesta, estudio observacional o experimento?","s4.sv":"Se hacen preguntas; no se asigna nada","a4.sv":"encuesta",
  "q4.ob":"Unos investigadores anotan cuántas horas duermen los estudiantes y sus notas, sin cambiar nada. ¿Qué tipo de estudio es?","s4.ob":"Solo observan y anotan","a4.ob":"estudio observacional",
  "q4.ex":"Unos voluntarios se reparten al azar en dos grupos: uno bebe agua antes de correr y el otro no, y se comparan los tiempos. ¿Qué tipo de estudio es?","s4.ex":"Se asigna un tratamiento al azar","a4.ex":"experimento",
  "s4b":"Solo un experimento aleatorio puede mostrar causa y efecto",
  "q5.team":"Para saber si los estudiantes quieren más deporte, un reportero pregunta solo al equipo de fútbol. ¿Qué está mal?","s5.team":"Al equipo le gusta el deporte más que a la mayoría","a5.team":"muestra sesgada: no es aleatoria",
  "q5.web":"Una encuesta en una web recibe 5000 votos sobre si quitar las tareas. ¿Sirve para todos los estudiantes?","s5.web":"Solo cuentan quienes decidieron votar (respuesta voluntaria)","a5.web":"no: la respuesta voluntaria está sesgada",
  "q5.door":"Una encuesta sobre el uso del autobús pregunta a la gente en la parada. ¿Cuál es el fallo?","s5.door":"Quien está en la parada ya usa el autobús","a5.door":"muestra sesgada: el lugar elige a las personas",
  "s5b":"Una muestra justa da a cada persona la misma probabilidad de ser elegida",
  "q6":"Dos grupos aleatorios de 50 estudiantes: {a} mejoraron con tarjetas antiguas y {b} con una aplicación nueva. En {s} de 100 mezclas aleatorias la diferencia fue al menos igual. ¿Es mejor la aplicación?",
  "s6":"Parte de las mezclas: {s} ÷ 100 = {f} (5 % o menos se considera inusual)",
  "c.v0":"una muestra aleatoria","c.v1":"muchas muestras aleatorias","c.v2":"experimento aleatorio","c.pop":"población de {N} (1 punto = 1 o más personas)","c.est":"estimación ≈ {e} de {N}","c.moe":"margen de error","c.true":"real {P} %","c.spread":"95 % de las muestras: ± {m}","c.sample":"muestra {j} de {k}",
  "c.obs":"observada {d}","c.shuf":"{b} de {k} mezclas igual de grandes","c.ctrl":"control:","c.treat":"tratamiento:","c.diff":"diferencia:",
  "ex.methods":"🏫 Cuatro formas de muestrear una escuela",
  "methods.what":"alumnos",
  "mt.alloc":"estratificado: por curso",
  "mt.step":"sistemático: cada k-ésimo",
  "mt.rooms":"por conglomerados: grupos",
  "mt.srs":"muestra aleatoria simple",
  "mt.strat":"muestra aleatoria estratificada",
  "mt.clus":"muestra por conglomerados",
  "mt.sys":"muestra sistemática",
  "mt.g0":"curso 9",
  "mt.g1":"curso 10",
  "mt.g2":"curso 11",
  "mt.g3":"curso 12",
  "mt.rows":"cada fila de 10 es un grupo-clase",
  "mt.d0":"todos con la misma probabilidad",
  "mt.d1":"al azar dentro de cada curso",
  "mt.d2":"grupos enteros al azar",
  "mt.d3":"cada {s}-ésimo desde un inicio al azar",
  "mt.goodfor0":"sencilla, necesita lista completa",
  "mt.goodfor1":"todos los grupos representados",
  "mt.goodfor2":"barata si los grupos están lejos",
  "mt.goodfor3":"fácil a lo largo de una lista",
  "t1.methods":"Tamaño de muestra {n}: el estratificado toma {a} alumnos de los cursos 9, 10, 11, 12; el sistemático toma cada {s}-ésimo; el de conglomerados toma {c} grupos-clase enteros.",
  "t2.methods":"El sesgo viene de cómo se recogen los datos: cobertura insuficiente (algunos no pueden ser elegidos), falta de respuesta (los elegidos no contestan), respuesta voluntaria (solo responden los interesados) y redacción (pregunta que induce). Una muestra mayor no corrige el sesgo.",
  "t3.methods":"Los experimentos necesitan: grupo de control, asignación aleatoria, suficientes sujetos (replicación), bloques por un factor conocido como el curso, y ciego (los sujetos, y si se puede los evaluadores, no saben el tratamiento; un placebo ayuda).",
  "t4.methods":"Pregunta: una encuesta sobre el comedor se publica en línea y solo responden 40 alumnos. ¿Qué sesgo hay? (Respuesta voluntaria y falta de respuesta.)",
  "t5.methods":"Estratifica cuando los grupos responden distinto (cursos, regiones); usa conglomerados cuando viajar o hacer listas es caro; comprueba que cada método da a todos una probabilidad conocida.",
  "q1.methods":"En la pizarra: una muestra estratificada de {n} entre 100 alumnos (30 % curso 9, 30 % curso 10, 20 % curso 11, 20 % curso 12). ¿Cuántos de cada curso?",
  "q2.methods":"Una muestra sistemática de {n} de una lista de {N}. ¿Cuál es el salto k?",
  "s2.methods":"elige un inicio al azar entre 1 y k y luego cada k-ésimo nombre",
  "a2.methods":"k = {k}",
  "q3.methods.0":"Una encuesta telefónica solo llama a teléfonos fijos. ¿Qué sesgo?",
  "q3.methods.1":"La mitad de las familias elegidas nunca devuelve el formulario. ¿Qué sesgo?",
  "q3.methods.2":"Una web pide a los visitantes votar sobre los deberes. ¿Qué sesgo?",
  "q3.methods.3":"«¿No crees que el comedor es demasiado caro?» ¿Qué sesgo?",
  "s3.methods":"Pregunta quién no pudo ser elegido, quién no respondió, quién se eligió a sí mismo y si la pregunta empuja una respuesta.",
  "s3b.methods":"Cada uno hace que la muestra no se parezca a la población.",
  "a3.methods":"cobertura insuficiente · falta de respuesta · respuesta voluntaria · redacción (en el orden de las preguntas)",
  "q4.methods.0":"Al probar una app de estudio, chicos y chicas pueden responder distinto. ¿Cómo asignar a los alumnos?",
  "q4.methods.1":"¿Por qué los alumnos no deben saber si usan la app real o una falsa?",
  "q4.methods.2":"¿Por qué probar la app con 100 alumnos y no con 4?",
  "s4.methods":"Principios: control, asignación aleatoria, replicación, bloques, ciego.",
  "s4b.methods":"Cada uno elimina una fuente de duda sobre el resultado.",
  "a4.methods":"bloques por grupo y luego azar · ciego (placebo) · replicación (en orden)",
  "q5.methods":"Una escuela elige 3 grupos-clase al azar y encuesta a todos sus alumnos. ¿Qué método es y qué riesgo tiene?",
  "s5.methods":"se eligen grupos enteros al azar",
  "s5b.methods":"si los grupos difieren mucho, la estimación puede desviarse",
  "a5.methods":"por conglomerados; los grupos pueden no representar a la escuela"
 },
 hi:{
  "sw.mIntro":"एक स्कूल में 4 कक्षाओं और 10 वर्ग-कक्षों (10-10 की पंक्तियों) में 100 विद्यार्थी हैं। हम उनमें से {m} से पूछना चाहते हैं।","sw.mIdea":"<b>प्रतिदर्श</b> वह छोटा समूह है जिससे हम पूछते हैं। अच्छा प्रतिदर्श <b>यादृच्छिक</b> होता है: संयोग से चुना गया, इस बात से नहीं कि कौन आसानी से मिल जाता है।","sw.four1":"चार तरीके: <b>सरल यादृच्छिक</b> (हर किसी की बराबर संभावना); <b>स्तरित</b> (हर कक्षा के अंदर यादृच्छिक: {al}); <b>गुच्छ</b> (यादृच्छिक रूप से {c} पूरा वर्ग-कक्ष); <b>क्रमबद्ध</b> (यादृच्छिक शुरुआत से हर {s}-वाँ विद्यार्थी)।","sw.fourN":"चार तरीके: <b>सरल यादृच्छिक</b> (हर किसी की बराबर संभावना); <b>स्तरित</b> (हर कक्षा के अंदर यादृच्छिक: {al}); <b>गुच्छ</b> (यादृच्छिक रूप से {c} पूरे वर्ग-कक्ष); <b>क्रमबद्ध</b> (यादृच्छिक शुरुआत से हर {s}-वाँ विद्यार्थी)।","sw.bias":"बड़ा प्रतिदर्श <b>अभिनति</b> (एक ओर का झुकाव) ठीक नहीं करता, जैसे केवल उन उत्साही विद्यार्थियों से पूछना जो ऑनलाइन जवाब देते हैं।","sw.mTry":"करके देखिए: प्रतिदर्श का आकार बदलिए और चारों चित्रों की तुलना कीजिए।","sw.exp":"एक प्रयोग: {n} बीजों को खाद नहीं मिलती, दूसरे {n} बीजों को खाद मिलती है। कौन-सा बीज किस समूह में जाएगा, यह यादृच्छिक रूप से तय होता है।","sw.expIdea":"यादृच्छिक समूहों का मतलब है कि योजना में <b>केवल</b> खाद का अंतर है, इसलिए प्रयोग <b>कारण</b> दिखा सकता है।","sw.expRes":"अंकुरित हुए: बिना खाद {n} में से {xa} ({pA}), खाद के साथ {n} में से {xb} ({pB})। अंतर: <b>{obs}</b>।","sw.luck1":"क्या यह केवल संयोग से हो सकता है? लेबलों को {k} बार फेंटने पर इतना बड़ा अंतर {big} बार आया।","sw.luckN":"क्या यह केवल संयोग से हो सकता है? लेबलों को {k} बार फेंटने पर इतना बड़ा अंतर {big} बार आया।","sw.rare":"यह दुर्लभ है (100 में 5 या कम), इसलिए खाद <b>शायद काम करती है</b>।","sw.weak":"यह इतना दुर्लभ नहीं है (100 में 5 से ज़्यादा), इसलिए सबूत <b>कमज़ोर</b> है।","sw.expTry":"करके देखिए: प्रभाव को 0 कीजिए। फेंटने में बड़े अंतर आम हो जाते हैं।","sw.qcanteen":"{N} विद्यार्थियों में से कितना भाग नया कैंटीन मेन्यू चाहता है? सभी {N} से पूछना बहुत ज़्यादा काम है, इसलिए हम यादृच्छिक रूप से {n} चुनते हैं।","sw.qfish":"झील की {N} मछलियों में से कितना भाग कार्प है? सभी {N} को जाँचना बहुत ज़्यादा काम है, इसलिए हम यादृच्छिक रूप से {n} चुनते हैं।","sw.qnet":"{N} घरों में से कितने भाग में इंटरनेट है? सभी {N} को जाँचना बहुत ज़्यादा काम है, इसलिए हम यादृच्छिक रूप से {n} चुनते हैं।","sw.qseeds":"{N} बीजों में से कितना भाग अंकुरित होता है? सभी {N} को जाँचना बहुत ज़्यादा काम है, इसलिए हम यादृच्छिक रूप से {n} चुनते हैं।","sw.idea":"<b>यादृच्छिक प्रतिदर्श</b> हर किसी को चुने जाने का बराबर मौका देता है, इसलिए उसका भाग पूरे समूह के लिए उचित अनुमान है।","sw.rescanteen":"{n} में से {x0} ने हाँ कहा: {x0} ÷ {n} {e} <b>{ph}</b>। सभी {N} के लिए: लगभग {est}।","sw.resfish":"{n} में से {x0} कार्प थीं: {x0} ÷ {n} {e} <b>{ph}</b>। सभी {N} के लिए: लगभग {est}।","sw.resnet":"{n} में से {x0} घरों में इंटरनेट था: {x0} ÷ {n} {e} <b>{ph}</b>। सभी {N} के लिए: लगभग {est}।","sw.resseeds":"{n} में से {x0} अंकुरित हुए: {x0} ÷ {n} {e} <b>{ph}</b>। सभी {N} के लिए: लगभग {est}।","sw.range":"अलग-अलग प्रतिदर्श अलग-अलग उत्तर देते हैं: {k} प्रतिदर्शों में यह {lo} से {hi} तक रहा। वास्तविक भाग {P}% है।","sw.moe":"दूसरा प्रतिदर्श थोड़ा अलग उत्तर देगा। <b>त्रुटि सीमा</b> लगभग ± {moe} है: वास्तविक भाग (यहाँ {P}%) बहुत संभवतः इसी के भीतर है।","sw.try":"करके देखिए: प्रतिदर्श का आकार n बढ़ाइए। उत्तर कम बिखरते हैं; चार गुना प्रतिदर्श से त्रुटि सीमा आधी हो जाती है।",
  "name":"यादृच्छिक प्रतिदर्श, अनुमान और त्रुटि सीमा",
  "fsub":"प्रतिदर्श अनुपात p̂ = x ÷ n;  समष्टि के लिए अनुमान = p̂ × N;  त्रुटि सीमा ≈ ±2√(p̂(1 − p̂) ÷ n) (लगभग 95 % प्रतिदर्श)",
  "idea":"हम सबसे नहीं पूछ सकते, इसलिए एक यादृच्छिक प्रतिदर्श से पूछते हैं। हर प्रतिदर्श थोड़ा अलग उत्तर देता है; उत्तर कितना बदलते हैं, यही त्रुटि सीमा बताता है। बड़े प्रतिदर्श कम बदलते हैं।",
  "p.v":"दृश्य","p.P":"समष्टि में वास्तविक भाग","p.n":"प्रतिदर्श का आकार n","p.k":"प्रतिदर्शों की संख्या","p.e":"उपचार का प्रभाव",
  "ex.canteen":"🍱 स्कूल कैंटीन सर्वेक्षण","ex.fish":"🐟 झील की मछलियाँ","ex.net":"🏠 इंटरनेट वाले घर","ex.seeds":"🌱 बीजों पर खाद का परीक्षण",
  "canteen.what":"🍱 नया कैंटीन मेनू चाहने वाले विद्यार्थी","fish.what":"🐟 झील की मछलियों में रोहू का भाग","net.what":"🏠 एक कस्बे में इंटरनेट वाले घर","seeds.what":"🌱 अंकुरित बीज: खाद के साथ और बिना",
  "canteen.ga":"A","canteen.gb":"B","fish.ga":"A","fish.gb":"B","net.ga":"A","net.gb":"B","seeds.ga":"बिना खाद","seeds.gb":"खाद के साथ",
  "v.pop":"समष्टि का आकार N","v.n":"प्रतिदर्श का आकार n","v.ph":"प्रतिदर्श अनुपात p̂","v.est":"समष्टि के लिए अनुमान","v.moe":"त्रुटि सीमा","v.range":"{k} प्रतिदर्शों में p̂","v.true":"वास्तविक भाग (असल में अज्ञात)",
  "v.grp":"हर समूह में बीज","v.ctrl":"बिना खाद: अंकुरित","v.treat":"खाद के साथ: अंकुरित","v.diff":"अंतर","v.shuf":"इतने बड़े अंतर वाले फेरबदल",
  "t1":"{N} में से {n} का प्रतिदर्श: {x} ने हाँ कहा, इसलिए p̂ = {ph}। सबके लिए अनुमान: {ph} × {N} ≈ {est}।",
  "t1e":"बीजों को यादृच्छिक रूप से दो समूहों में बाँटा (हर समूह में {n}): बिना खाद {pa} अंकुरित हुए, खाद के साथ {pb} — अंतर {d}।",
  "t2":"यादृच्छिक प्रतिदर्श: हर किसी के चुने जाने की संभावना बराबर है, इसलिए p̂ वास्तविक भाग ({P} %) का उचित अनुमान है। केवल दोस्तों से पूछना पक्षपाती होगा।",
  "t3.0":"दूसरा प्रतिदर्श लीजिए तो p̂ थोड़ा बदलता है: यही प्रतिदर्श विचरण है। त्रुटि सीमा लगभग ± {moe} है।",
  "t3.1":"{k} प्रतिदर्शों में p̂ {lo} से {hi} तक रहा। लगभग 95 % प्रतिदर्श केंद्र से ± {sd2} के भीतर हैं: यही त्रुटि सीमा है। प्रतिदर्श चार गुना करने पर यह आधी हो जाती है।",
  "t3.2y":"नामपट्टियों को यादृच्छिक फेरबदल करने पर इतना बड़ा अंतर {k} में से केवल {big} बार आया: संयोग से ऐसा कम होता है, इसलिए खाद शायद काम करती है।",
  "t3.2n":"नामपट्टियों को यादृच्छिक फेरबदल करने पर इतना बड़ा अंतर {k} में से {big} बार आया: संयोग से ऐसा अक्सर होता है, इसलिए प्रमाण कमज़ोर है।",
  "t4.canteen":"सर्वेक्षण की रचना: साफ़ और निष्पक्ष प्रश्न पूछिए ('क्या आप नया मेनू चाहते हैं?'), झुकाने वाला नहीं ('क्या आपको स्वादिष्ट नया मेनू पसंद नहीं?')।",
  "t4.fish":"पारिस्थितिकीविद यादृच्छिक जगहों और गहराइयों पर जाल डालते हैं; केवल किनारे पर जाल डालने से गहरे पानी की मछलियाँ छूट जाएँगी।",
  "t4.net":"केवल फ़ोन से सर्वेक्षण करने पर बिना फ़ोन वाले घर छूट जाते हैं: आँकड़े इकट्ठा करने का तरीका तय करता है कि प्रतिदर्श में कौन है।",
  "t4.seeds":"प्रयोग में बीजों को यादृच्छिक रूप से समूहों में बाँटा जाता है, इसलिए योजनाबद्ध अंतर केवल खाद है। इसीलिए प्रयोग कारण दिखा सकते हैं।",
  "t5":"तीन तरह के अध्ययन: सर्वेक्षण पूछता है; प्रेक्षण अध्ययन बिना कुछ बदले देखता है; प्रयोग यादृच्छिक रूप से उपचार देता है। केवल प्रयोग कारण और प्रभाव दिखाता है।",
  "t6":"कोई रिपोर्ट पढ़ें तो पूछिए: किससे पूछा गया? कितनों से? क्या यादृच्छिक था? त्रुटि सीमा कितनी थी?",
  "q1":"बोर्ड पर ({what}): {n} के यादृच्छिक प्रतिदर्श में {x} ने हाँ कहा। समष्टि {N} है। समष्टि में कितने हाँ कहेंगे, त्रुटि सीमा सहित अनुमान लगाइए।",
  "s1b":"अनुमान = {ph} × {N} = {e}","a1":"लगभग {e} (सीमा ± {m})",
  "q1e":"बोर्ड पर: बीजों के दो यादृच्छिक समूह, हर एक में {n}। बिना खाद {a} अंकुरित, खाद के साथ {b}। {k} यादृच्छिक फेरबदलों में से {big} में अंतर कम से कम इतना था। क्या खाद काम करती है?",
  "s1e":"कम से कम इतने बड़े फेरबदलों का भाग: {big} ÷ {k} = {f}","a1y":"{d} का अंतर संयोग से कम संभव है: उपचार शायद काम करता है","a1n":"{d} का अंतर आसानी से संयोग हो सकता है: कोई साफ़ प्रभाव नहीं",
  "q2":"{n} विद्यार्थियों के यादृच्छिक प्रतिदर्श में {x} पैदल स्कूल आते हैं। स्कूल में {N} विद्यार्थी हैं। लगभग कितने पैदल आते हैं?","a2":"लगभग {e} विद्यार्थी",
  "q3":"{n} लोगों के सर्वेक्षण में p̂ लगभग 50 % है। त्रुटि सीमा कितनी है?",
  "q4.sv":"एक कक्षा 200 खरीदारों से पूछती है कि वे कौन-सा फल सबसे अधिक खरीदते हैं। सर्वेक्षण, प्रेक्षण अध्ययन या प्रयोग?","s4.sv":"लोगों से प्रश्न पूछे जाते हैं; कुछ दिया नहीं जाता","a4.sv":"सर्वेक्षण",
  "q4.ob":"शोधकर्ता बिना कुछ बदले विद्यार्थियों के सोने के घंटे और अंक लिखते हैं। यह किस तरह का अध्ययन है?","s4.ob":"वे केवल देखते और लिखते हैं","a4.ob":"प्रेक्षण अध्ययन",
  "q4.ex":"स्वयंसेवकों को यादृच्छिक रूप से दो समूहों में बाँटा: एक दौड़ से पहले पानी पीता है, दूसरा नहीं, फिर समय की तुलना होती है। यह किस तरह का अध्ययन है?","s4.ex":"उपचार यादृच्छिक रूप से दिया गया","a4.ex":"प्रयोग",
  "s4b":"केवल यादृच्छिक प्रयोग कारण और प्रभाव दिखा सकता है",
  "q5.team":"विद्यार्थी अधिक खेल चाहते हैं या नहीं, यह जानने के लिए एक संवाददाता केवल फ़ुटबॉल टीम से पूछता है। क्या गलत है?","s5.team":"टीम को ज़्यादातर विद्यार्थियों से अधिक खेल पसंद है","a5.team":"पक्षपाती प्रतिदर्श: यादृच्छिक नहीं",
  "q5.web":"गृहकार्य बंद हो या नहीं, इस पर एक वेबसाइट मतदान को 5000 मत मिले। क्या यह सभी विद्यार्थियों के लिए भरोसेमंद है?","s5.web":"केवल वे गिने गए जिन्होंने ख़ुद मत देना चुना (स्वैच्छिक उत्तर)","a5.web":"नहीं: स्वैच्छिक उत्तर पक्षपाती है",
  "q5.door":"बस के उपयोग का सर्वेक्षण बस अड्डे पर खड़े लोगों से पूछता है। दोष क्या है?","s5.door":"बस अड्डे पर खड़े लोग पहले से बस इस्तेमाल करते हैं","a5.door":"पक्षपाती प्रतिदर्श: जगह ने लोग चुन लिए",
  "s5b":"उचित प्रतिदर्श में हर व्यक्ति के चुने जाने की संभावना बराबर होती है",
  "q6":"50-50 विद्यार्थियों के दो यादृच्छिक समूह: पुराने कार्डों से {a} सुधरे, नए ऐप से {b}। 100 यादृच्छिक फेरबदलों में से {s} में अंतर कम से कम इतना था। क्या ऐप बेहतर है?",
  "s6":"फेरबदलों का भाग: {s} ÷ 100 = {f} (5 % या कम असामान्य माना जाता है)",
  "c.v0":"एक यादृच्छिक प्रतिदर्श","c.v1":"कई यादृच्छिक प्रतिदर्श","c.v2":"यादृच्छिक प्रयोग","c.pop":"{N} की समष्टि (1 बिंदु = 1 या अधिक लोग)","c.est":"अनुमान ≈ {N} में से {e}","c.moe":"त्रुटि सीमा","c.true":"वास्तविक {P} %","c.spread":"95 % प्रतिदर्श: ± {m}","c.sample":"प्रतिदर्श {j} / {k}",
  "c.obs":"देखा गया {d}","c.shuf":"{k} में से {b} फेरबदल इतने बड़े","c.ctrl":"नियंत्रण:","c.treat":"उपचार:","c.diff":"अंतर:",
  "ex.methods":"🏫 स्कूल से प्रतिदर्श लेने के चार तरीके",
  "methods.what":"विद्यार्थी",
  "mt.alloc":"स्तरित: हर कक्षा से",
  "mt.step":"क्रमबद्ध: हर k-वाँ",
  "mt.rooms":"गुच्छ: पूरे वर्ग",
  "mt.srs":"सरल यादृच्छिक प्रतिदर्श",
  "mt.strat":"स्तरित यादृच्छिक प्रतिदर्श",
  "mt.clus":"गुच्छ प्रतिदर्श",
  "mt.sys":"क्रमबद्ध प्रतिदर्श",
  "mt.g0":"कक्षा 9",
  "mt.g1":"कक्षा 10",
  "mt.g2":"कक्षा 11",
  "mt.g3":"कक्षा 12",
  "mt.rows":"10 की हर पंक्ति एक वर्ग-कक्ष है",
  "mt.d0":"हर विद्यार्थी की बराबर संभावना",
  "mt.d1":"हर कक्षा के भीतर यादृच्छिक",
  "mt.d2":"पूरे वर्ग-कक्ष यादृच्छिक",
  "mt.d3":"यादृच्छिक शुरुआत से हर {s}-वाँ",
  "mt.goodfor0":"सरल, पूरी सूची चाहिए",
  "mt.goodfor1":"हर समूह का प्रतिनिधित्व",
  "mt.goodfor2":"समूह दूर हों तो सस्ता",
  "mt.goodfor3":"सूची या पंक्ति में आसान",
  "t1.methods":"प्रतिदर्श आकार {n}: स्तरित कक्षा 9, 10, 11, 12 से {a} विद्यार्थी लेता है; क्रमबद्ध हर {s}-वाँ लेता है; गुच्छ {c} पूरे वर्ग-कक्ष लेता है।",
  "t2.methods":"अभिनति आँकड़े इकट्ठा करने के ढंग से आती है: अधूरा आवरण (कुछ लोग चुने ही नहीं जा सकते), उत्तर न देना (चुने लोग जवाब नहीं देते), स्वैच्छिक उत्तर (केवल उत्सुक लोग जवाब देते हैं) और शब्दों का ढंग (उत्तर सुझाने वाला प्रश्न)। बड़ा प्रतिदर्श अभिनति ठीक नहीं करता।",
  "t3.methods":"प्रयोग में चाहिए: नियंत्रण समूह, यादृच्छिक आवंटन, पर्याप्त प्रतिभागी (पुनरावृत्ति), ज्ञात कारक जैसे कक्षा से खंड बनाना, और अंधता (प्रतिभागी, और हो सके तो जाँचकर्ता, उपचार न जानें; प्रतिरूप दवा मदद करती है)।",
  "t4.methods":"पूछो: कैंटीन पर सर्वे ऑनलाइन डाला गया और केवल 40 विद्यार्थियों ने जवाब दिया। कौन-सी अभिनति है? (स्वैच्छिक उत्तर और उत्तर न देना।)",
  "t5.methods":"समूहों के उत्तर अलग हों (कक्षाएँ, क्षेत्र) तो स्तरित लो; आना-जाना या सूची महँगी हो तो गुच्छ लो; जाँचो कि हर विधि में हर सदस्य की संभावना ज्ञात रहे।",
  "q1.methods":"बोर्ड पर: 100 विद्यार्थियों में से {n} का स्तरित प्रतिदर्श (30 % कक्षा 9, 30 % कक्षा 10, 20 % कक्षा 11, 20 % कक्षा 12)। हर कक्षा से कितने?",
  "q2.methods":"{N} नामों की सूची से {n} का क्रमबद्ध प्रतिदर्श। छलाँग k कितनी है?",
  "s2.methods":"1 और k के बीच यादृच्छिक शुरुआत लो, फिर हर k-वाँ नाम",
  "a2.methods":"k = {k}",
  "q3.methods.0":"एक फ़ोन सर्वे केवल लैंडलाइन पर फ़ोन करता है। कौन-सी अभिनति?",
  "q3.methods.1":"चुने गए आधे परिवार फ़ॉर्म कभी नहीं लौटाते। कौन-सी अभिनति?",
  "q3.methods.2":"एक वेबसाइट आगंतुकों से गृहकार्य पर वोट माँगती है। कौन-सी अभिनति?",
  "q3.methods.3":"\"क्या तुम नहीं मानते कि कैंटीन बहुत महँगी है?\" कौन-सी अभिनति?",
  "s3.methods":"पूछो कौन चुना नहीं जा सकता था, किसने उत्तर नहीं दिया, किसने स्वयं को चुना, और क्या प्रश्न उत्तर सुझाता है।",
  "s3b.methods":"इनमें से हर एक प्रतिदर्श को समष्टि से अलग बना देता है।",
  "a3.methods":"अधूरा आवरण · उत्तर न देना · स्वैच्छिक उत्तर · शब्दों का ढंग (प्रश्नों के क्रम में)",
  "q4.methods.0":"पढ़ाई के ऐप की जाँच में लड़के और लड़कियाँ अलग प्रतिक्रिया दे सकते हैं। विद्यार्थियों को कैसे बाँटें?",
  "q4.methods.1":"विद्यार्थियों को यह क्यों न पता हो कि उन्हें असली ऐप मिला या नक़ली?",
  "q4.methods.2":"ऐप को 4 नहीं, 100 विद्यार्थियों पर क्यों परखें?",
  "s4.methods":"सिद्धांत: नियंत्रण, यादृच्छिक आवंटन, पुनरावृत्ति, खंड, अंधता।",
  "s4b.methods":"हर एक परिणाम पर संदेह का एक स्रोत हटाता है।",
  "a4.methods":"समूह से खंड बनाकर फिर यादृच्छिक · अंधता (प्रतिरूप) · पुनरावृत्ति (क्रम से)",
  "q5.methods":"एक स्कूल यादृच्छिक रूप से 3 वर्ग-कक्ष चुनकर उनके सभी विद्यार्थियों का सर्वे करता है। यह कौन-सी विधि है, और एक जोखिम क्या है?",
  "s5.methods":"पूरे समूह यादृच्छिक चुने जाते हैं",
  "s5b.methods":"वर्ग-कक्ष बहुत अलग हों तो आकलन हट सकता है",
  "a5.methods":"गुच्छ प्रतिदर्श; वर्ग-कक्ष स्कूल का प्रतिनिधित्व न करें"
 },
 te:{
  "sw.mIntro":"ఒక బడిలో 4 తరగతులు, 10 సెక్షన్లు (10 మంది చొప్పున వరుసలు), మొత్తం 100 మంది విద్యార్థులు ఉన్నారు. వారిలో {m} మందిని అడగాలనుకుంటున్నాం.","sw.mIdea":"<b>నమూనా</b> అంటే మనం అడిగే చిన్న గుంపు. మంచి నమూనా <b>యాదృచ్ఛికం</b>: ఎవరు సులభంగా దొరుకుతారో దాన్ని బట్టి కాదు, అదృష్టం ద్వారా ఎంచుకున్నది.","sw.four1":"నాలుగు పద్ధతులు: <b>సరళ యాదృచ్ఛిక</b> (అందరికీ సమాన అవకాశం); <b>స్తరిత</b> (ప్రతి తరగతిలోనూ యాదృచ్ఛికంగా: {al}); <b>గుచ్ఛ</b> (యాదృచ్ఛికంగా మొత్తం సెక్షన్లు: {c}); <b>క్రమబద్ధ</b> (యాదృచ్ఛిక ప్రారంభం నుంచి ప్రతి {s}-వ విద్యార్థి).","sw.fourN":"నాలుగు పద్ధతులు: <b>సరళ యాదృచ్ఛిక</b> (అందరికీ సమాన అవకాశం); <b>స్తరిత</b> (ప్రతి తరగతిలోనూ యాదృచ్ఛికంగా: {al}); <b>గుచ్ఛ</b> (యాదృచ్ఛికంగా మొత్తం సెక్షన్లు: {c}); <b>క్రమబద్ధ</b> (యాదృచ్ఛిక ప్రారంభం నుంచి ప్రతి {s}-వ విద్యార్థి).","sw.bias":"పెద్ద నమూనా <b>పక్షపాతాన్ని</b> (ఒక వైపు మొగ్గు) సరిచేయదు; ఉదాహరణకు ఆన్‌లైన్‌లో జవాబిచ్చే ఉత్సాహవంతులైన విద్యార్థులను మాత్రమే అడగడం.","sw.mTry":"ప్రయత్నించండి: నమూనా పరిమాణాన్ని మార్చి నాలుగు చిత్రాలను పోల్చండి.","sw.exp":"ఒక ప్రయోగం: {n} విత్తనాలకు ఎరువు వేయరు, మరో {n} విత్తనాలకు ఎరువు వేస్తారు. ఏ విత్తనం ఏ గుంపుకు వెళ్తుందో యాదృచ్ఛికంగా నిర్ణయిస్తారు.","sw.expIdea":"యాదృచ్ఛిక గుంపుల వల్ల ప్రణాళికలో ఉన్న <b>ఏకైక</b> తేడా ఎరువు మాత్రమే, కాబట్టి ప్రయోగం <b>కారణాన్ని</b> చూపగలదు.","sw.expRes":"మొలకెత్తినవి: ఎరువు లేని గుంపు: మొత్తం {n}, మొలకెత్తినవి {xa} ({pA}); ఎరువు ఉన్న గుంపు: మొత్తం {n}, మొలకెత్తినవి {xb} ({pB}). తేడా: <b>{obs}</b>.","sw.luck1":"కేవలం అదృష్టం వల్ల ఇలా జరగవచ్చా? లేబుళ్లను {k} సార్లు కలగలిపితే, ఇంత పెద్ద తేడా వచ్చినది {big} సారి.","sw.luckN":"కేవలం అదృష్టం వల్ల ఇలా జరగవచ్చా? లేబుళ్లను {k} సార్లు కలగలిపితే, ఇంత పెద్ద తేడా వచ్చినవి {big} సార్లు.","sw.rare":"ఇది అరుదు (100 లో 5 లేదా అంతకంటే తక్కువ), కాబట్టి ఎరువు <b>బహుశా పనిచేస్తుంది</b>.","sw.weak":"ఇది అంత అరుదు కాదు (100 లో 5 కంటే ఎక్కువ), కాబట్టి ఆధారం <b>బలహీనం</b>.","sw.expTry":"ప్రయత్నించండి: ప్రభావాన్ని 0 చేయండి. కలగలపడంలో పెద్ద తేడాలు సాధారణమవుతాయి.","sw.qcanteen":"మొత్తం విద్యార్థులు {N}. వారిలో ఎంత భాగం కొత్త క్యాంటీన్ మెనూ కావాలంటున్నారు? అందరినీ ({N}) అడగడం చాలా పని, కాబట్టి యాదృచ్ఛికంగా {n} మందిని ఎంచుకుంటాం.","sw.qfish":"చెరువులో మొత్తం చేపలు {N}. వాటిలో ఎంత భాగం కార్ప్ చేపలు? అన్నిటినీ ({N}) చూడటం చాలా పని, కాబట్టి యాదృచ్ఛికంగా {n} ఎంచుకుంటాం.","sw.qnet":"మొత్తం ఇళ్లు {N}. వాటిలో ఎంత భాగంలో ఇంటర్నెట్ ఉంది? అన్నిటినీ ({N}) చూడటం చాలా పని, కాబట్టి యాదృచ్ఛికంగా {n} ఎంచుకుంటాం.","sw.qseeds":"మొత్తం విత్తనాలు {N}. వాటిలో ఎంత భాగం మొలకెత్తుతుంది? అన్నిటినీ ({N}) చూడటం చాలా పని, కాబట్టి యాదృచ్ఛికంగా {n} ఎంచుకుంటాం.","sw.idea":"<b>యాదృచ్ఛిక నమూనా</b> అందరికీ ఎంపికయ్యే సమాన అవకాశం ఇస్తుంది, కాబట్టి దాని భాగం మొత్తం గుంపుకు న్యాయమైన అంచనా.","sw.rescanteen":"{n} మందిలో అవును అన్నవారు {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. మొత్తం {N} మందికి: సుమారు {est}.","sw.resfish":"{n} చేపల్లో కార్ప్‌లు {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. మొత్తం {N} చేపలకు: సుమారు {est}.","sw.resnet":"{n} ఇళ్లలో ఇంటర్నెట్ ఉన్నవి {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. మొత్తం {N} ఇళ్లకు: సుమారు {est}.","sw.resseeds":"{n} విత్తనాల్లో మొలకెత్తినవి {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. మొత్తం {N} విత్తనాలకు: సుమారు {est}.","sw.range":"వేర్వేరు నమూనాలు వేర్వేరు జవాబులు ఇస్తాయి: {k} నమూనాల్లో ఇది {lo} నుంచి {hi} వరకు ఉంది. అసలు భాగం {P}%.","sw.moe":"మరో నమూనా కొంచెం వేరే జవాబు ఇస్తుంది. <b>దోష పరిమితి</b> సుమారు ± {moe}: అసలు భాగం (ఇక్కడ {P}%) చాలా వరకు దీని లోపలే ఉంటుంది.","sw.try":"ప్రయత్నించండి: నమూనా పరిమాణం n పెంచండి. జవాబులు తక్కువగా చెదురుతాయి; నమూనా నాలుగు రెట్లు చేస్తే దోష పరిమితి సగమవుతుంది.",
  "name":"యాదృచ్ఛిక నమూనా, అనుమితి, దోష పరిమితి",
  "fsub":"నమూనా అనుపాతం p̂ = x ÷ n;  జనాభాకు అంచనా = p̂ × N;  దోష పరిమితి ≈ ±2√(p̂(1 − p̂) ÷ n) (దాదాపు 95 % నమూనాలు)",
  "idea":"అందరినీ అడగలేం, కాబట్టి యాదృచ్ఛిక నమూనాను అడుగుతాం. ప్రతి నమూనా కొంచెం వేరే జవాబు ఇస్తుంది; జవాబులు ఎంత మారుతాయో అదే దోష పరిమితి. పెద్ద నమూనాలు తక్కువ మారుతాయి.",
  "p.v":"దృశ్యం","p.P":"జనాభాలో అసలు భాగం","p.n":"నమూనా పరిమాణం n","p.k":"నమూనాల సంఖ్య","p.e":"చికిత్స ప్రభావం",
  "ex.canteen":"🍱 బడి క్యాంటీన్ సర్వే","ex.fish":"🐟 చెరువులో చేపలు","ex.net":"🏠 ఇంటర్నెట్ ఉన్న ఇళ్లు","ex.seeds":"🌱 విత్తనాలపై ఎరువు పరీక్ష",
  "canteen.what":"🍱 కొత్త క్యాంటీన్ మెనూ కోరే విద్యార్థులు","fish.what":"🐟 చెరువు చేపల్లో బొచ్చె చేపల భాగం","net.what":"🏠 ఒక పట్టణంలో ఇంటర్నెట్ ఉన్న ఇళ్లు","seeds.what":"🌱 మొలకెత్తిన విత్తనాలు: ఎరువుతో, ఎరువు లేకుండా",
  "canteen.ga":"A","canteen.gb":"B","fish.ga":"A","fish.gb":"B","net.ga":"A","net.gb":"B","seeds.ga":"ఎరువు లేదు","seeds.gb":"ఎరువుతో",
  "v.pop":"జనాభా పరిమాణం N","v.n":"నమూనా పరిమాణం n","v.ph":"నమూనా అనుపాతం p̂","v.est":"జనాభాకు అంచనా","v.moe":"దోష పరిమితి","v.range":"{k} నమూనాల్లో p̂","v.true":"అసలు భాగం (నిజంగా తెలియదు)",
  "v.grp":"ప్రతి సమూహంలో విత్తనాలు","v.ctrl":"ఎరువు లేకుండా: మొలకెత్తినవి","v.treat":"ఎరువుతో: మొలకెత్తినవి","v.diff":"తేడా","v.shuf":"ఇంత తేడా వచ్చిన కలయికలు",
  "t1":"{N} లో {n} మంది నమూనా: {x} మంది అవును అన్నారు, కాబట్టి p̂ = {ph}. అందరికీ అంచనా: {ph} × {N} ≈ {est}.",
  "t1e":"విత్తనాలను యాదృచ్ఛికంగా {n} చొప్పున రెండు సమూహాలుగా విభజించారు: ఎరువు లేకుండా {pa}, ఎరువుతో {pb} మొలకెత్తాయి — తేడా {d}.",
  "t2":"యాదృచ్ఛిక నమూనా: అందరికీ ఎంపికయ్యే అవకాశం సమానం, కాబట్టి p̂ అసలు భాగానికి ({P} %) న్యాయమైన అంచనా. స్నేహితులనే అడిగితే పక్షపాతం వస్తుంది.",
  "t3.0":"మరో నమూనా తీసుకుంటే p̂ కొంచెం మారుతుంది: అదే నమూనా వైవిధ్యం. దోష పరిమితి దాదాపు ± {moe}.",
  "t3.1":"{k} నమూనాల్లో p̂ {lo} నుండి {hi} వరకు వచ్చింది. దాదాపు 95 % నమూనాలు కేంద్రం నుండి ± {sd2} లోపల: అదే దోష పరిమితి. నమూనాను నాలుగు రెట్లు చేస్తే అది సగమవుతుంది.",
  "t3.2y":"గుర్తులను యాదృచ్ఛికంగా కలిపితే ఇంత తేడా {k} లో కేవలం {big} సార్లు వచ్చింది: యాదృచ్ఛికంగా ఇలా అరుదు, కాబట్టి ఎరువు పనిచేస్తుండవచ్చు.",
  "t3.2n":"గుర్తులను యాదృచ్ఛికంగా కలిపితే ఇంత తేడా {k} లో {big} సార్లు వచ్చింది: యాదృచ్ఛికంగా తరచూ జరుగుతుంది, కాబట్టి ఆధారం బలహీనం.",
  "t4.canteen":"సర్వే రూపకల్పన: స్పష్టమైన, తటస్థ ప్రశ్న అడగండి ('కొత్త మెనూ కావాలా?'), ప్రభావితం చేసే ప్రశ్న కాదు ('రుచికరమైన కొత్త మెనూ నచ్చదా?').",
  "t4.fish":"జీవావరణ శాస్త్రవేత్తలు యాదృచ్ఛిక ప్రదేశాల్లో, లోతుల్లో వల వేస్తారు; ఒడ్డు దగ్గరే వల వేస్తే లోతు నీటి చేపలు తప్పిపోతాయి.",
  "t4.net":"ఫోన్ ద్వారా మాత్రమే సర్వే చేస్తే ఫోన్ లేని ఇళ్లు తప్పిపోతాయి: దత్తాంశం సేకరించే విధానమే నమూనాలో ఎవరుంటారో నిర్ణయిస్తుంది.",
  "t4.seeds":"ప్రయోగంలో విత్తనాలను యాదృచ్ఛికంగా సమూహాలకు కేటాయిస్తారు, కాబట్టి ప్రణాళిక ప్రకారం తేడా ఎరువు మాత్రమే. అందుకే ప్రయోగాలు కారణాన్ని చూపగలవు.",
  "t5":"మూడు రకాల అధ్యయనాలు: సర్వే అడుగుతుంది; పరిశీలన అధ్యయనం ఏమీ మార్చకుండా చూస్తుంది; ప్రయోగం యాదృచ్ఛికంగా చికిత్స ఇస్తుంది. ప్రయోగం మాత్రమే కార్యకారణ సంబంధం చూపుతుంది.",
  "t6":"ఏదైనా నివేదిక చదివినప్పుడు అడగండి: ఎవరిని అడిగారు? ఎంతమందిని? యాదృచ్ఛికంగానా? దోష పరిమితి ఎంత?",
  "q1":"బోర్డుపై ({what}): {n} మంది యాదృచ్ఛిక నమూనాలో {x} మంది అవును అన్నారు. జనాభా {N}. జనాభాలో ఎంతమంది అవును అంటారో దోష పరిమితితో అంచనా వేయండి.",
  "s1b":"అంచనా = {ph} × {N} = {e}","a1":"దాదాపు {e} (పరిమితి ± {m})",
  "q1e":"బోర్డుపై: {n} విత్తనాల చొప్పున రెండు యాదృచ్ఛిక సమూహాలు. ఎరువు లేకుండా {a}, ఎరువుతో {b} మొలకెత్తాయి. {k} యాదృచ్ఛిక కలయికల్లో {big} సార్లు తేడా కనీసం ఇంత వచ్చింది. ఎరువు పనిచేస్తుందా?",
  "s1e":"కనీసం ఇంత వచ్చిన కలయికల భాగం: {big} ÷ {k} = {f}","a1y":"{d} తేడా యాదృచ్ఛికంగా రావడం అరుదు: చికిత్స పనిచేస్తుండవచ్చు","a1n":"{d} తేడా సులభంగా యాదృచ్ఛికంగా రావచ్చు: స్పష్టమైన ప్రభావం లేదు",
  "q2":"{n} మంది విద్యార్థుల యాదృచ్ఛిక నమూనాలో {x} మంది నడిచి బడికి వస్తారు. బడిలో {N} మంది ఉన్నారు. దాదాపు ఎంతమంది నడిచి వస్తారు?","a2":"దాదాపు {e} మంది",
  "q3":"{n} మంది సర్వేలో p̂ దాదాపు 50 %. దోష పరిమితి ఎంత?",
  "q4.sv":"ఒక తరగతి 200 మంది కొనుగోలుదారులను ఏ పండు ఎక్కువ కొంటారో అడుగుతుంది. సర్వేనా, పరిశీలన అధ్యయనమా, ప్రయోగమా?","s4.sv":"ప్రశ్నలు అడుగుతారు; ఏమీ కేటాయించరు","a4.sv":"సర్వే",
  "q4.ob":"పరిశోధకులు ఏమీ మార్చకుండా విద్యార్థుల నిద్ర గంటలు, మార్కులు నమోదు చేస్తారు. ఇది ఏ రకం అధ్యయనం?","s4.ob":"వారు చూసి నమోదు మాత్రమే చేస్తారు","a4.ob":"పరిశీలన అధ్యయనం",
  "q4.ex":"స్వచ్ఛంద సేవకులను యాదృచ్ఛికంగా రెండు సమూహాలు చేశారు: ఒకరు పరుగుకు ముందు నీళ్లు తాగుతారు, మరొకరు తాగరు; సమయాలు పోలుస్తారు. ఇది ఏ రకం అధ్యయనం?","s4.ex":"చికిత్సను యాదృచ్ఛికంగా కేటాయించారు","a4.ex":"ప్రయోగం",
  "s4b":"యాదృచ్ఛిక ప్రయోగం మాత్రమే కార్యకారణ సంబంధం చూపగలదు",
  "q5.team":"విద్యార్థులు ఎక్కువ ఆటలు కోరుకుంటున్నారా అని తెలుసుకోవడానికి ఒక విలేకరి ఫుట్‌బాల్ జట్టునే అడుగుతాడు. తప్పేమిటి?","s5.team":"జట్టుకు చాలామంది విద్యార్థుల కంటే ఆటలు ఎక్కువ ఇష్టం","a5.team":"పక్షపాత నమూనా: యాదృచ్ఛికం కాదు",
  "q5.web":"ఇంటిపని ఆపాలా అని ఒక వెబ్‌సైట్ పోల్‌కు 5000 ఓట్లు వచ్చాయి. అందరు విద్యార్థులకూ ఇది నమ్మదగినదా?","s5.web":"స్వయంగా ఓటు వేయాలనుకున్నవారే లెక్కలో ఉన్నారు (స్వచ్ఛంద జవాబు)","a5.web":"కాదు: స్వచ్ఛంద జవాబు పక్షపాతం",
  "q5.door":"బస్సు వినియోగంపై సర్వే బస్టాప్‌లో ఉన్నవారినే అడుగుతుంది. లోపం ఏమిటి?","s5.door":"బస్టాప్‌లో ఉన్నవారు ఇప్పటికే బస్సు వాడతారు","a5.door":"పక్షపాత నమూనా: ప్రదేశమే వ్యక్తులను ఎంచుకుంది",
  "s5b":"న్యాయమైన నమూనా ప్రతి వ్యక్తికీ ఎంపికయ్యే సమాన అవకాశం ఇస్తుంది",
  "q6":"50 మంది విద్యార్థుల చొప్పున రెండు యాదృచ్ఛిక సమూహాలు: పాత కార్డులతో {a} మంది, కొత్త యాప్‌తో {b} మంది మెరుగుపడ్డారు. 100 యాదృచ్ఛిక కలయికల్లో {s} సార్లు తేడా కనీసం ఇంత వచ్చింది. యాప్ మెరుగా?",
  "s6":"కలయికల భాగం: {s} ÷ 100 = {f} (5 % లేదా తక్కువ అసాధారణం)",
  "c.v0":"ఒక యాదృచ్ఛిక నమూనా","c.v1":"అనేక యాదృచ్ఛిక నమూనాలు","c.v2":"యాదృచ్ఛిక ప్రయోగం","c.pop":"{N} జనాభా (1 బిందువు = 1 లేదా ఎక్కువ మంది)","c.est":"అంచనా ≈ {N} లో {e}","c.moe":"దోష పరిమితి","c.true":"అసలు {P} %","c.spread":"95 % నమూనాలు: ± {m}","c.sample":"నమూనా {j} / {k}",
  "c.obs":"గమనించినది {d}","c.shuf":"{k} లో {b} కలయికలు ఇంత","c.ctrl":"నియంత్రణ:","c.treat":"చికిత్స:","c.diff":"తేడా:",
  "ex.methods":"🏫 పాఠశాల నుంచి నమూనా తీసే నాలుగు పద్ధతులు",
  "methods.what":"విద్యార్థులు",
  "mt.alloc":"స్తరిత: ప్రతి తరగతి నుంచి",
  "mt.step":"క్రమబద్ధ: ప్రతి k-వది",
  "mt.rooms":"గుచ్ఛ: మొత్తం సెక్షన్లు",
  "mt.srs":"సరళ యాదృచ్ఛిక నమూనా",
  "mt.strat":"స్తరిత యాదృచ్ఛిక నమూనా",
  "mt.clus":"గుచ్ఛ నమూనా",
  "mt.sys":"క్రమబద్ధ నమూనా",
  "mt.g0":"9వ తరగతి",
  "mt.g1":"10వ తరగతి",
  "mt.g2":"11వ తరగతి",
  "mt.g3":"12వ తరగతి",
  "mt.rows":"10 మంది ప్రతి వరుస ఒక సెక్షన్",
  "mt.d0":"ప్రతి విద్యార్థికి సమాన అవకాశం",
  "mt.d1":"ప్రతి తరగతి లోపల యాదృచ్ఛికం",
  "mt.d2":"మొత్తం సెక్షన్లు యాదృచ్ఛికంగా",
  "mt.d3":"యాదృచ్ఛిక ప్రారంభం నుంచి ప్రతి {s}-వది",
  "mt.goodfor0":"సులభం, పూర్తి జాబితా కావాలి",
  "mt.goodfor1":"ప్రతి సమూహానికి ప్రాతినిధ్యం",
  "mt.goodfor2":"సమూహాలు దూరంగా ఉంటే చౌక",
  "mt.goodfor3":"జాబితా, వరుసలో సులభం",
  "t1.methods":"నమూనా పరిమాణం {n}: స్తరిత 9, 10, 11, 12 తరగతుల నుంచి {a} విద్యార్థులను తీసుకుంటుంది; క్రమబద్ధ ప్రతి {s}-వారిని; గుచ్ఛ {c} మొత్తం సెక్షన్లను.",
  "t2.methods":"పక్షపాతం దత్తాంశం సేకరించే విధానం నుంచి వస్తుంది: అసంపూర్ణ కవరేజ్ (కొందరిని ఎంచలేం), స్పందన లేమి (ఎంచినవారు జవాబివ్వరు), స్వచ్ఛంద స్పందన (ఆసక్తి ఉన్నవారే జవాబిస్తారు), పద రచన (జవాబు సూచించే ప్రశ్న). పెద్ద నమూనా పక్షపాతాన్ని సరిచేయదు.",
  "t3.methods":"ప్రయోగాలకు కావాలి: నియంత్రణ సమూహం, యాదృచ్ఛిక కేటాయింపు, తగినంత మంది (పునరావృతి), తరగతి వంటి తెలిసిన అంశంతో విభాగాలు, అంధత్వం (పాల్గొనేవారు, వీలైతే పరిశీలకులు కూడా చికిత్స తెలియకూడదు; ప్లాసిబో సహాయపడుతుంది).",
  "t4.methods":"అడుగు: క్యాంటీన్ సర్వే ఆన్‌లైన్‌లో పెట్టారు, 40 మందే జవాబిచ్చారు. ఏ పక్షపాతం? (స్వచ్ఛంద స్పందన, స్పందన లేమి.)",
  "t5.methods":"సమూహాల జవాబులు వేరైతే (తరగతులు, ప్రాంతాలు) స్తరిత వాడు; ప్రయాణం లేదా జాబితా ఖరీదైతే గుచ్ఛ వాడు; ప్రతి పద్ధతిలో ప్రతి సభ్యుడి అవకాశం తెలిసి ఉండేలా చూడు.",
  "q1.methods":"బోర్డుపై: 100 మంది విద్యార్థుల నుంచి {n} స్తరిత నమూనా (30 % 9వ, 30 % 10వ, 20 % 11వ, 20 % 12వ తరగతి). ప్రతి తరగతి నుంచి ఎంత మంది?",
  "q2.methods":"{N} పేర్ల జాబితా నుంచి {n} క్రమబద్ధ నమూనా. ఎగురు k ఎంత?",
  "s2.methods":"1, k మధ్య యాదృచ్ఛిక ప్రారంభం ఎంచి, తర్వాత ప్రతి k-వ పేరు",
  "a2.methods":"k = {k}",
  "q3.methods.0":"ఒక ఫోన్ సర్వే ల్యాండ్‌లైన్లకే కాల్ చేస్తుంది. ఏ పక్షపాతం?",
  "q3.methods.1":"ఎంచిన కుటుంబాల్లో సగం ఫారం తిరిగి ఇవ్వవు. ఏ పక్షపాతం?",
  "q3.methods.2":"ఒక వెబ్‌సైట్ సందర్శకులను హోంవర్క్‌పై ఓటు వేయమంటుంది. ఏ పక్షపాతం?",
  "q3.methods.3":"\"క్యాంటీన్ చాలా ఖరీదని నువ్వు ఒప్పుకోవా?\" ఏ పక్షపాతం?",
  "s3.methods":"ఎవరిని ఎంచలేకపోయారు, ఎవరు జవాబివ్వలేదు, ఎవరు తమను తామే ఎంచుకున్నారు, ప్రశ్న జవాబును నెడుతుందా అడుగు.",
  "s3b.methods":"ఇవన్నీ నమూనాను జనాభాకు భిన్నంగా చేస్తాయి.",
  "a3.methods":"అసంపూర్ణ కవరేజ్ · స్పందన లేమి · స్వచ్ఛంద స్పందన · పద రచన (ప్రశ్నల క్రమంలో)",
  "q4.methods.0":"చదువు యాప్ పరీక్షలో అబ్బాయిలు, అమ్మాయిలు వేరుగా స్పందించవచ్చు. విద్యార్థులను ఎలా కేటాయించాలి?",
  "q4.methods.1":"విద్యార్థులకు నిజ యాప్ వచ్చిందో నకిలీదో ఎందుకు తెలియకూడదు?",
  "q4.methods.2":"యాప్‌ను 4 మందిపై కాకుండా 100 మందిపై ఎందుకు పరీక్షించాలి?",
  "s4.methods":"సూత్రాలు: నియంత్రణ, యాదృచ్ఛిక కేటాయింపు, పునరావృతి, విభాగాలు, అంధత్వం.",
  "s4b.methods":"ప్రతిదీ ఫలితంపై ఒక సందేహ మూలాన్ని తొలగిస్తుంది.",
  "a4.methods":"సమూహంతో విభాగించి తర్వాత యాదృచ్ఛికం · అంధత్వం (ప్లాసిబో) · పునరావృతి (క్రమంలో)",
  "q5.methods":"ఒక పాఠశాల యాదృచ్ఛికంగా 3 సెక్షన్లు ఎంచి వాటిలో అందరినీ సర్వే చేస్తుంది. ఇది ఏ పద్ధతి, ఒక ప్రమాదం ఏమిటి?",
  "s5.methods":"మొత్తం సమూహాలు యాదృచ్ఛికంగా ఎంచబడతాయి",
  "s5b.methods":"సెక్షన్లు బాగా వేరైతే అంచనా తప్పవచ్చు",
  "a5.methods":"గుచ్ఛ నమూనా; సెక్షన్లు పాఠశాలకు ప్రాతినిధ్యం వహించకపోవచ్చు"
 },
 ta:{
  "sw.mIntro":"ஒரு பள்ளியில் 4 வகுப்புகளிலும் 10 பிரிவுகளிலும் (10 பேர் கொண்ட வரிசைகள்) மொத்தம் 100 மாணவர்கள் உள்ளனர். அவர்களில் {m} பேரிடம் கேட்க விரும்புகிறோம்.","sw.mIdea":"<b>மாதிரி</b> என்பது நாம் கேட்கும் சிறிய குழு. நல்ல மாதிரி <b>சமவாய்ப்பு</b> முறையில் இருக்கும்: யார் எளிதாகக் கிடைக்கிறார்கள் என்பதால் அல்ல, வாய்ப்பால் தேர்ந்தெடுக்கப்பட்டது.","sw.four1":"நான்கு வழிகள்: <b>எளிய சமவாய்ப்பு</b> (எல்லோருக்கும் சம வாய்ப்பு); <b>அடுக்கு மாதிரி</b> (ஒவ்வொரு வகுப்புக்குள்ளும் சமவாய்ப்பு: {al}); <b>கொத்து</b> (சமவாய்ப்பில் முழுப் பிரிவுகள்: {c}); <b>முறைசார்</b> (சமவாய்ப்புத் தொடக்கத்திலிருந்து ஒவ்வொரு {s}-வது மாணவர்).","sw.fourN":"நான்கு வழிகள்: <b>எளிய சமவாய்ப்பு</b> (எல்லோருக்கும் சம வாய்ப்பு); <b>அடுக்கு மாதிரி</b> (ஒவ்வொரு வகுப்புக்குள்ளும் சமவாய்ப்பு: {al}); <b>கொத்து</b> (சமவாய்ப்பில் முழுப் பிரிவுகள்: {c}); <b>முறைசார்</b> (சமவாய்ப்புத் தொடக்கத்திலிருந்து ஒவ்வொரு {s}-வது மாணவர்).","sw.bias":"பெரிய மாதிரி <b>பக்கச்சார்பைச்</b> (ஒரு பக்கச் சாய்வு) சரிசெய்யாது; எடுத்துக்காட்டாக இணையத்தில் பதில் தரும் ஆர்வமுள்ள மாணவர்களிடம் மட்டும் கேட்பது.","sw.mTry":"முயன்று பாருங்கள்: மாதிரி அளவை மாற்றி நான்கு படங்களையும் ஒப்பிடுங்கள்.","sw.exp":"ஒரு சோதனை: {n} விதைகளுக்கு உரம் இல்லை, வேறு {n} விதைகளுக்கு உரம் உண்டு. எந்த விதை எந்தக் குழுவுக்கு என்பது சமவாய்ப்பில் முடிவாகிறது.","sw.expIdea":"சமவாய்ப்புக் குழுக்கள் என்றால் திட்டமிட்ட <b>ஒரே</b> வேறுபாடு உரம் மட்டுமே, எனவே சோதனை <b>காரணத்தைக்</b> காட்ட முடியும்.","sw.expRes":"முளைத்தவை: உரம் இல்லாத குழு: மொத்தம் {n}, முளைத்தவை {xa} ({pA}); உரம் உள்ள குழு: மொத்தம் {n}, முளைத்தவை {xb} ({pB}). வேறுபாடு: <b>{obs}</b>.","sw.luck1":"வெறும் அதிர்ஷ்டத்தால் இது நடக்குமா? லேபிள்களை {k} முறை கலக்கியபோது, இவ்வளவு பெரிய இடைவெளி வந்தது {big} முறை.","sw.luckN":"வெறும் அதிர்ஷ்டத்தால் இது நடக்குமா? லேபிள்களை {k} முறை கலக்கியபோது, இவ்வளவு பெரிய இடைவெளி வந்தது {big} முறை.","sw.rare":"இது அரிது (100 இல் 5 அல்லது குறைவு), எனவே உரம் <b>பெரும்பாலும் வேலை செய்கிறது</b>.","sw.weak":"இது போதுமான அளவு அரிதல்ல (100 இல் 5 க்கு மேல்), எனவே சான்று <b>வலுவற்றது</b>.","sw.expTry":"முயன்று பாருங்கள்: விளைவை 0 ஆக்குங்கள். கலக்கல்களில் பெரிய இடைவெளிகள் சாதாரணமாகும்.","sw.qcanteen":"மொத்த மாணவர்கள் {N}. அவர்களில் எவ்வளவு பங்கு புதிய உணவக மெனுவை விரும்புகிறார்கள்? எல்லோரிடமும் ({N}) கேட்பது மிக அதிக வேலை, எனவே சமவாய்ப்பில் {n} பேரைத் தேர்ந்தெடுக்கிறோம்.","sw.qfish":"ஏரியில் மொத்த மீன்கள் {N}. அவற்றில் எவ்வளவு பங்கு கெண்டை மீன்கள்? எல்லாவற்றையும் ({N}) பார்ப்பது மிக அதிக வேலை, எனவே சமவாய்ப்பில் {n} தேர்ந்தெடுக்கிறோம்.","sw.qnet":"மொத்த வீடுகள் {N}. அவற்றில் எவ்வளவு பங்கில் இணைய வசதி உள்ளது? எல்லாவற்றையும் ({N}) பார்ப்பது மிக அதிக வேலை, எனவே சமவாய்ப்பில் {n} தேர்ந்தெடுக்கிறோம்.","sw.qseeds":"மொத்த விதைகள் {N}. அவற்றில் எவ்வளவு பங்கு முளைக்கிறது? எல்லாவற்றையும் ({N}) பார்ப்பது மிக அதிக வேலை, எனவே சமவாய்ப்பில் {n} தேர்ந்தெடுக்கிறோம்.","sw.idea":"<b>சமவாய்ப்பு மாதிரி</b> எல்லோருக்கும் தேர்வாகும் சம வாய்ப்பைத் தருகிறது, எனவே அதன் பங்கு முழுக் குழுவுக்கும் நியாயமான மதிப்பீடு.","sw.rescanteen":"{n} பேரில் ஆம் என்றவர்கள் {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. மொத்தம் {N} பேருக்கு: சுமார் {est}.","sw.resfish":"{n} மீன்களில் கெண்டை {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. மொத்தம் {N} மீன்களுக்கு: சுமார் {est}.","sw.resnet":"{n} வீடுகளில் இணையம் உள்ளவை {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. மொத்தம் {N} வீடுகளுக்கு: சுமார் {est}.","sw.resseeds":"{n} விதைகளில் முளைத்தவை {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. மொத்தம் {N} விதைகளுக்கு: சுமார் {est}.","sw.range":"வெவ்வேறு மாதிரிகள் வெவ்வேறு விடைகள் தருகின்றன: {k} மாதிரிகளில் இது {lo} முதல் {hi} வரை இருந்தது. உண்மைப் பங்கு {P}%.","sw.moe":"இன்னொரு மாதிரி சற்று வேறு விடை தரும். <b>பிழை வரம்பு</b> சுமார் ± {moe}: உண்மைப் பங்கு (இங்கே {P}%) பெரும்பாலும் இதற்குள்ளேயே இருக்கும்.","sw.try":"முயன்று பாருங்கள்: மாதிரி அளவு n ஐக் கூட்டுங்கள். விடைகள் குறைவாகச் சிதறும்; மாதிரியை நான்கு மடங்காக்கினால் பிழை வரம்பு பாதியாகும்.",
  "name":"சமவாய்ப்பு மாதிரி, அனுமானம், பிழை வரம்பு",
  "fsub":"மாதிரி விகிதம் p̂ = x ÷ n;  முழுத்தொகுதிக்கான மதிப்பீடு = p̂ × N;  பிழை வரம்பு ≈ ±2√(p̂(1 − p̂) ÷ n) (சுமார் 95 % மாதிரிகள்)",
  "idea":"எல்லோரிடமும் கேட்க முடியாது, எனவே ஒரு சமவாய்ப்பு மாதிரியிடம் கேட்கிறோம். ஒவ்வொரு மாதிரியும் சற்று வேறு விடை தரும்; விடைகள் எவ்வளவு மாறுகின்றன என்பதே பிழை வரம்பு. பெரிய மாதிரிகள் குறைவாக மாறும்.",
  "p.v":"காட்சி","p.P":"முழுத்தொகுதியில் உண்மைப் பங்கு","p.n":"மாதிரி அளவு n","p.k":"மாதிரிகளின் எண்ணிக்கை","p.e":"சிகிச்சையின் விளைவு",
  "ex.canteen":"🍱 பள்ளி உணவகக் கணக்கெடுப்பு","ex.fish":"🐟 ஏரியில் மீன்கள்","ex.net":"🏠 இணைய வசதியுள்ள வீடுகள்","ex.seeds":"🌱 விதைகளில் உரச் சோதனை",
  "canteen.what":"🍱 புதிய உணவகப் பட்டியலை விரும்பும் மாணவர்கள்","fish.what":"🐟 ஏரி மீன்களில் கெண்டை மீன்களின் பங்கு","net.what":"🏠 ஒரு நகரில் இணைய வசதியுள்ள வீடுகள்","seeds.what":"🌱 முளைத்த விதைகள்: உரத்துடன், உரமின்றி",
  "canteen.ga":"A","canteen.gb":"B","fish.ga":"A","fish.gb":"B","net.ga":"A","net.gb":"B","seeds.ga":"உரமின்றி","seeds.gb":"உரத்துடன்",
  "v.pop":"முழுத்தொகுதி அளவு N","v.n":"மாதிரி அளவு n","v.ph":"மாதிரி விகிதம் p̂","v.est":"முழுத்தொகுதிக்கான மதிப்பீடு","v.moe":"பிழை வரம்பு","v.range":"{k} மாதிரிகளில் p̂","v.true":"உண்மைப் பங்கு (நிஜத்தில் தெரியாது)",
  "v.grp":"ஒவ்வொரு குழுவிலும் விதைகள்","v.ctrl":"உரமின்றி: முளைத்தவை","v.treat":"உரத்துடன்: முளைத்தவை","v.diff":"வேறுபாடு","v.shuf":"இவ்வளவு வேறுபாடு வந்த கலக்கல்கள்",
  "t1":"{N} இல் {n} பேர் மாதிரி: {x} பேர் ஆம் என்றனர், எனவே p̂ = {ph}. அனைவருக்குமான மதிப்பீடு: {ph} × {N} ≈ {est}.",
  "t1e":"விதைகள் சமவாய்ப்பாக {n} வீதம் இரு குழுக்களாகப் பிரிக்கப்பட்டன: உரமின்றி {pa}, உரத்துடன் {pb} முளைத்தன — வேறுபாடு {d}.",
  "t2":"சமவாய்ப்பு மாதிரி: ஒவ்வொருவருக்கும் தேர்வாகும் வாய்ப்பு சமம், எனவே p̂ உண்மைப் பங்கின் ({P} %) நியாயமான மதிப்பீடு. நண்பர்களிடம் மட்டும் கேட்டால் சார்புடையதாகும்.",
  "t3.0":"வேறொரு மாதிரி எடுத்தால் p̂ சற்று மாறும்: இதுவே மாதிரி மாறுபாடு. பிழை வரம்பு சுமார் ± {moe}.",
  "t3.1":"{k} மாதிரிகளில் p̂ {lo} முதல் {hi} வரை இருந்தது. சுமார் 95 % மாதிரிகள் மையத்திலிருந்து ± {sd2} க்குள்: இதுவே பிழை வரம்பு. மாதிரியை நான்கு மடங்காக்கினால் அது பாதியாகும்.",
  "t3.2y":"குறிகளைச் சமவாய்ப்பாகக் கலக்கியபோது இவ்வளவு வேறுபாடு {k} இல் {big} முறை மட்டுமே வந்தது: தற்செயலாக இது அரிது, எனவே உரம் பயனளிக்கலாம்.",
  "t3.2n":"குறிகளைச் சமவாய்ப்பாகக் கலக்கியபோது இவ்வளவு வேறுபாடு {k} இல் {big} முறை வந்தது: தற்செயலாக இது அடிக்கடி நடக்கும், எனவே சான்று வலுவற்றது.",
  "t4.canteen":"கணக்கெடுப்பு வடிவமைப்பு: தெளிவான, நடுநிலைக் கேள்வி கேளுங்கள் ('புதிய பட்டியல் வேண்டுமா?'), தூண்டும் கேள்வி அல்ல ('சுவையான புதிய பட்டியல் பிடிக்கவில்லையா?').",
  "t4.fish":"சூழலியலாளர்கள் சமவாய்ப்பான இடங்களிலும் ஆழங்களிலும் வலை வீசுகிறார்கள்; கரையருகே மட்டும் வீசினால் ஆழ்நீர் மீன்கள் விடுபடும்.",
  "t4.net":"தொலைபேசி வழியாக மட்டும் கணக்கெடுத்தால் தொலைபேசி இல்லாத வீடுகள் விடுபடும்: தரவு சேகரிக்கும் முறையே மாதிரியில் யார் என்பதைத் தீர்மானிக்கிறது.",
  "t4.seeds":"சோதனையில் விதைகள் சமவாய்ப்பாகக் குழுக்களுக்கு ஒதுக்கப்படுகின்றன; எனவே திட்டமிட்ட வேறுபாடு உரம் மட்டுமே. அதனால்தான் சோதனைகள் காரணத்தைக் காட்டும்.",
  "t5":"மூன்று வகை ஆய்வுகள்: கணக்கெடுப்பு கேட்கிறது; உற்றுநோக்கு ஆய்வு எதையும் மாற்றாமல் பார்க்கிறது; சோதனை சமவாய்ப்பாகச் சிகிச்சையை ஒதுக்குகிறது. சோதனை மட்டுமே காரண உறவைக் காட்டும்.",
  "t6":"ஓர் அறிக்கையைப் படிக்கும்போது கேளுங்கள்: யாரிடம் கேட்டார்கள்? எத்தனை பேரிடம்? சமவாய்ப்பா? பிழை வரம்பு என்ன?",
  "q1":"பலகையில் ({what}): {n} பேர் சமவாய்ப்பு மாதிரியில் {x} பேர் ஆம் என்றனர். முழுத்தொகுதி {N}. முழுத்தொகுதியில் எத்தனை பேர் ஆம் என்பர் என்று பிழை வரம்புடன் மதிப்பிடுக.",
  "s1b":"மதிப்பீடு = {ph} × {N} = {e}","a1":"சுமார் {e} (வரம்பு ± {m})",
  "q1e":"பலகையில்: {n} விதைகள் வீதம் இரு சமவாய்ப்புக் குழுக்கள். உரமின்றி {a}, உரத்துடன் {b} முளைத்தன. {k} சமவாய்ப்புக் கலக்கல்களில் {big} முறை வேறுபாடு குறைந்தது இவ்வளவு. உரம் பயனளிக்கிறதா?",
  "s1e":"குறைந்தது இவ்வளவு வந்த கலக்கல்களின் பங்கு: {big} ÷ {k} = {f}","a1y":"{d} வேறுபாடு தற்செயலாக வருவது அரிது: சிகிச்சை பயனளிக்கலாம்","a1n":"{d} வேறுபாடு எளிதில் தற்செயலாக வரலாம்: தெளிவான விளைவு இல்லை",
  "q2":"{n} மாணவர்கள் சமவாய்ப்பு மாதிரியில் {x} பேர் நடந்து பள்ளிக்கு வருகிறார்கள். பள்ளியில் {N} மாணவர்கள். சுமார் எத்தனை பேர் நடந்து வருவர்?","a2":"சுமார் {e} மாணவர்கள்",
  "q3":"{n} பேர் கணக்கெடுப்பில் p̂ சுமார் 50 %. பிழை வரம்பு என்ன?",
  "q4.sv":"ஒரு வகுப்பு 200 வாடிக்கையாளர்களிடம் எந்தப் பழத்தை அதிகம் வாங்குகிறார்கள் எனக் கேட்கிறது. கணக்கெடுப்பா, உற்றுநோக்கு ஆய்வா, சோதனையா?","s4.sv":"கேள்விகள் கேட்கப்படுகின்றன; எதுவும் ஒதுக்கப்படவில்லை","a4.sv":"கணக்கெடுப்பு",
  "q4.ob":"ஆய்வாளர்கள் எதையும் மாற்றாமல் மாணவர்களின் தூக்க நேரத்தையும் மதிப்பெண்ணையும் பதிவுசெய்கிறார்கள். இது எந்த வகை ஆய்வு?","s4.ob":"அவர்கள் பார்த்துப் பதிவுசெய்கிறார்கள் மட்டுமே","a4.ob":"உற்றுநோக்கு ஆய்வு",
  "q4.ex":"தன்னார்வலர்கள் சமவாய்ப்பாக இரு குழுக்களாகப் பிரிக்கப்பட்டனர்: ஒருவர் ஓட்டத்துக்கு முன் நீர் அருந்துகிறார், மற்றவர் இல்லை; நேரங்கள் ஒப்பிடப்படுகின்றன. இது எந்த வகை ஆய்வு?","s4.ex":"சிகிச்சை சமவாய்ப்பாக ஒதுக்கப்பட்டது","a4.ex":"சோதனை",
  "s4b":"சமவாய்ப்புச் சோதனை மட்டுமே காரண உறவைக் காட்டும்",
  "q5.team":"மாணவர்கள் அதிக விளையாட்டை விரும்புகிறார்களா என்றறிய ஒரு செய்தியாளர் கால்பந்து அணியிடம் மட்டும் கேட்கிறார். தவறு என்ன?","s5.team":"அணிக்குப் பெரும்பாலான மாணவர்களைவிட விளையாட்டு அதிகம் பிடிக்கும்","a5.team":"சார்புடைய மாதிரி: சமவாய்ப்பு அல்ல",
  "q5.web":"வீட்டுப்பாடம் நிறுத்தப்பட வேண்டுமா என்ற இணையவழி வாக்கெடுப்பில் 5000 வாக்குகள். இது எல்லா மாணவர்களுக்கும் நம்பகமானதா?","s5.web":"தாமாக வாக்களிக்க விரும்பியவர்கள் மட்டுமே கணக்கில் (விருப்ப விடை)","a5.web":"இல்லை: விருப்ப விடை சார்புடையது",
  "q5.door":"பேருந்துப் பயன்பாடு பற்றிய கணக்கெடுப்பு பேருந்து நிறுத்தத்தில் உள்ளவர்களிடம் கேட்கிறது. குறை என்ன?","s5.door":"நிறுத்தத்தில் உள்ளவர்கள் ஏற்கெனவே பேருந்தைப் பயன்படுத்துகிறார்கள்","a5.door":"சார்புடைய மாதிரி: இடமே ஆட்களைத் தேர்ந்தது",
  "s5b":"நியாயமான மாதிரி ஒவ்வொருவருக்கும் தேர்வாகும் சம வாய்ப்பைத் தரும்",
  "q6":"50 மாணவர்கள் வீதம் இரு சமவாய்ப்புக் குழுக்கள்: பழைய அட்டைகளால் {a} பேர், புதிய செயலியால் {b} பேர் முன்னேறினர். 100 சமவாய்ப்புக் கலக்கல்களில் {s} முறை வேறுபாடு குறைந்தது இவ்வளவு. செயலி சிறந்ததா?",
  "s6":"கலக்கல்களின் பங்கு: {s} ÷ 100 = {f} (5 % அல்லது குறைவு அசாதாரணம்)",
  "c.v0":"ஒரு சமவாய்ப்பு மாதிரி","c.v1":"பல சமவாய்ப்பு மாதிரிகள்","c.v2":"சமவாய்ப்புச் சோதனை","c.pop":"{N} முழுத்தொகுதி (1 புள்ளி = 1 அல்லது அதிகம் பேர்)","c.est":"மதிப்பீடு ≈ {N} இல் {e}","c.moe":"பிழை வரம்பு","c.true":"உண்மை {P} %","c.spread":"95 % மாதிரிகள்: ± {m}","c.sample":"மாதிரி {j} / {k}",
  "c.obs":"கண்டது {d}","c.shuf":"{k} இல் {b} கலக்கல்கள் இவ்வளவு","c.ctrl":"கட்டுப்பாடு:","c.treat":"சிகிச்சை:","c.diff":"வேறுபாடு:",
  "ex.methods":"🏫 பள்ளியில் மாதிரி எடுக்கும் நான்கு வழிகள்",
  "methods.what":"மாணவர்கள்",
  "mt.alloc":"அடுக்கு: ஒவ்வொரு வகுப்பிலிருந்தும்",
  "mt.step":"முறைசார்: ஒவ்வொரு k ஆவது",
  "mt.rooms":"கொத்து: முழுப் பிரிவுகள்",
  "mt.srs":"எளிய சமவாய்ப்பு மாதிரி",
  "mt.strat":"அடுக்குச் சமவாய்ப்பு மாதிரி",
  "mt.clus":"கொத்து மாதிரி",
  "mt.sys":"முறைசார் மாதிரி",
  "mt.g0":"9ஆம் வகுப்பு",
  "mt.g1":"10ஆம் வகுப்பு",
  "mt.g2":"11ஆம் வகுப்பு",
  "mt.g3":"12ஆம் வகுப்பு",
  "mt.rows":"10 பேர் கொண்ட ஒவ்வொரு வரிசையும் ஒரு பிரிவு",
  "mt.d0":"ஒவ்வொருவருக்கும் சம வாய்ப்பு",
  "mt.d1":"ஒவ்வொரு வகுப்புக்குள்ளும் சமவாய்ப்பு",
  "mt.d2":"முழுப் பிரிவுகள் சமவாய்ப்பில்",
  "mt.d3":"சமவாய்ப்புத் தொடக்கத்திலிருந்து ஒவ்வொரு {s} ஆவது",
  "mt.goodfor0":"எளிது, முழுப் பட்டியல் வேண்டும்",
  "mt.goodfor1":"ஒவ்வொரு குழுவும் இடம்பெறும்",
  "mt.goodfor2":"குழுக்கள் தொலைவில் இருந்தால் மலிவு",
  "mt.goodfor3":"பட்டியல், வரிசையில் எளிது",
  "t1.methods":"மாதிரி அளவு {n}: அடுக்கு மாதிரி 9, 10, 11, 12 வகுப்புகளிலிருந்து {a} மாணவர்களை எடுக்கும்; முறைசார் ஒவ்வொரு {s} ஆவது; கொத்து {c} முழுப் பிரிவுகள்.",
  "t2.methods":"பக்கச்சார்பு தரவு சேகரிக்கும் முறையிலிருந்து வருகிறது: குறைவான உள்ளடக்கம் (சிலரைத் தேர்வே செய்ய முடியாது), பதிலின்மை (தேர்ந்தவர் பதில் தருவதில்லை), தன்விருப்பப் பதில் (ஆர்வமுள்ளவர் மட்டும் பதில்), சொல்லமைப்பு (பதிலைத் தூண்டும் கேள்வி). பெரிய மாதிரி பக்கச்சார்பைச் சரிசெய்யாது.",
  "t3.methods":"சோதனைகளுக்குத் தேவை: கட்டுப்பாட்டுக் குழு, சமவாய்ப்பு ஒதுக்கல், போதுமான பங்கேற்பாளர் (மீள்செய்கை), வகுப்பு போன்ற தெரிந்த காரணியால் தொகுதிகள், மறைப்பு (பங்கேற்பாளர், முடிந்தால் மதிப்பீட்டாளரும் சிகிச்சையை அறியக்கூடாது; போலி மருந்து உதவும்).",
  "t4.methods":"கேள்: சிற்றுண்டிச்சாலைக் கணக்கெடுப்பு இணையத்தில் இடப்பட்டு 40 பேர் மட்டும் பதிலளித்தனர். எந்தப் பக்கச்சார்பு? (தன்விருப்பப் பதில், பதிலின்மை.)",
  "t5.methods":"குழுக்களின் பதில்கள் வேறுபட்டால் (வகுப்புகள், பகுதிகள்) அடுக்கு மாதிரி; பயணம் அல்லது பட்டியல் செலவானால் கொத்து; ஒவ்வொரு முறையிலும் ஒவ்வொருவரின் வாய்ப்பு தெரிந்திருக்க வேண்டும்.",
  "q1.methods":"பலகையில்: 100 மாணவர்களிலிருந்து {n} பேர் அடுக்கு மாதிரி (30 % 9ஆம், 30 % 10ஆம், 20 % 11ஆம், 20 % 12ஆம் வகுப்பு). ஒவ்வொரு வகுப்பிலிருந்தும் எத்தனை?",
  "q2.methods":"{N} பெயர்ப் பட்டியலிலிருந்து {n} பேர் முறைசார் மாதிரி. தாவல் k என்ன?",
  "s2.methods":"1 க்கும் k க்கும் இடையே சமவாய்ப்புத் தொடக்கம், பின் ஒவ்வொரு k ஆவது பெயர்",
  "a2.methods":"k = {k}",
  "q3.methods.0":"ஒரு தொலைபேசிக் கணக்கெடுப்பு நிலைத் தொலைபேசிகளை மட்டும் அழைக்கிறது. எந்தப் பக்கச்சார்பு?",
  "q3.methods.1":"தேர்ந்த குடும்பங்களில் பாதி படிவத்தைத் திருப்பவில்லை. எந்தப் பக்கச்சார்பு?",
  "q3.methods.2":"ஓர் இணையதளம் வருகையாளர்களை வீட்டுப்பாடம் பற்றி வாக்களிக்கச் சொல்கிறது. எந்தப் பக்கச்சார்பு?",
  "q3.methods.3":"\"சிற்றுண்டிச்சாலை மிக விலை அதிகம் என்று நீ ஒப்புக்கொள்ளவில்லையா?\" எந்தப் பக்கச்சார்பு?",
  "s3.methods":"யாரைத் தேர்ந்தெடுக்க முடியவில்லை, யார் பதில் தரவில்லை, யார் தாமே தேர்ந்தனர், கேள்வி பதிலைத் தள்ளுகிறதா எனக் கேள்.",
  "s3b.methods":"இவை ஒவ்வொன்றும் மாதிரியை முழுமைத்தொகுதியிலிருந்து வேறுபடுத்தும்.",
  "a3.methods":"குறைவான உள்ளடக்கம் · பதிலின்மை · தன்விருப்பப் பதில் · சொல்லமைப்பு (கேள்விகளின் வரிசையில்)",
  "q4.methods.0":"படிப்புச் செயலிச் சோதனையில் சிறுவரும் சிறுமியரும் வேறுவிதமாகப் பதிலளிக்கலாம். மாணவர்களை எப்படி ஒதுக்குவது?",
  "q4.methods.1":"உண்மைச் செயலியா போலியா என்பது மாணவர்களுக்கு ஏன் தெரியக்கூடாது?",
  "q4.methods.2":"செயலியை 4 பேரில் அல்லாமல் 100 பேரில் ஏன் சோதிக்க வேண்டும்?",
  "s4.methods":"கொள்கைகள்: கட்டுப்பாடு, சமவாய்ப்பு ஒதுக்கல், மீள்செய்கை, தொகுதிகள், மறைப்பு.",
  "s4b.methods":"ஒவ்வொன்றும் விளைவின் மீதான ஐயத்தின் ஒரு மூலத்தை நீக்கும்.",
  "a4.methods":"குழுவாரியாகத் தொகுத்து பின் சமவாய்ப்பு · மறைப்பு (போலி) · மீள்செய்கை (வரிசையில்)",
  "q5.methods":"ஒரு பள்ளி சமவாய்ப்பில் 3 பிரிவுகளைத் தேர்ந்து அவற்றில் எல்லோரையும் கணக்கெடுக்கிறது. இது எந்த முறை, ஓர் இடர் என்ன?",
  "s5.methods":"முழுக் குழுக்கள் சமவாய்ப்பில் தேர்வாகின்றன",
  "s5b.methods":"பிரிவுகள் மிக வேறுபட்டால் மதிப்பீடு விலகலாம்",
  "a5.methods":"கொத்து மாதிரி; பிரிவுகள் பள்ளியை வெளிப்படுத்தாமல் போகலாம்"
 },
 kn:{
  "sw.mIntro":"ಒಂದು ಶಾಲೆಯಲ್ಲಿ 4 ತರಗತಿಗಳು ಮತ್ತು 10 ವಿಭಾಗಗಳಲ್ಲಿ (10 ಜನರ ಸಾಲುಗಳು) ಒಟ್ಟು 100 ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ. ಅವರಲ್ಲಿ {m} ಜನರನ್ನು ಕೇಳಬೇಕೆಂದಿದ್ದೇವೆ.","sw.mIdea":"<b>ಮಾದರಿ</b> ಎಂದರೆ ನಾವು ಕೇಳುವ ಚಿಕ್ಕ ಗುಂಪು. ಒಳ್ಳೆಯ ಮಾದರಿ <b>ಯಾದೃಚ್ಛಿಕ</b>: ಯಾರು ಸುಲಭವಾಗಿ ಸಿಗುತ್ತಾರೆ ಎಂಬುದರಿಂದಲ್ಲ, ಆಕಸ್ಮಿಕವಾಗಿ ಆರಿಸಿದ್ದು.","sw.four1":"ನಾಲ್ಕು ವಿಧಾನಗಳು: <b>ಸರಳ ಯಾದೃಚ್ಛಿಕ</b> (ಎಲ್ಲರಿಗೂ ಸಮಾನ ಅವಕಾಶ); <b>ಸ್ತರೀಕೃತ</b> (ಪ್ರತಿ ತರಗತಿಯೊಳಗೆ ಯಾದೃಚ್ಛಿಕ: {al}); <b>ಗುಚ್ಛ</b> (ಯಾದೃಚ್ಛಿಕವಾಗಿ ಪೂರ್ಣ ವಿಭಾಗಗಳು: {c}); <b>ವ್ಯವಸ್ಥಿತ</b> (ಯಾದೃಚ್ಛಿಕ ಆರಂಭದಿಂದ ಪ್ರತಿ {s}-ನೇ ವಿದ್ಯಾರ್ಥಿ).","sw.fourN":"ನಾಲ್ಕು ವಿಧಾನಗಳು: <b>ಸರಳ ಯಾದೃಚ್ಛಿಕ</b> (ಎಲ್ಲರಿಗೂ ಸಮಾನ ಅವಕಾಶ); <b>ಸ್ತರೀಕೃತ</b> (ಪ್ರತಿ ತರಗತಿಯೊಳಗೆ ಯಾದೃಚ್ಛಿಕ: {al}); <b>ಗುಚ್ಛ</b> (ಯಾದೃಚ್ಛಿಕವಾಗಿ ಪೂರ್ಣ ವಿಭಾಗಗಳು: {c}); <b>ವ್ಯವಸ್ಥಿತ</b> (ಯಾದೃಚ್ಛಿಕ ಆರಂಭದಿಂದ ಪ್ರತಿ {s}-ನೇ ವಿದ್ಯಾರ್ಥಿ).","sw.bias":"ದೊಡ್ಡ ಮಾದರಿ <b>ಪಕ್ಷಪಾತವನ್ನು</b> (ಒಂದು ಕಡೆಗಿನ ವಾಲುವಿಕೆ) ಸರಿಪಡಿಸುವುದಿಲ್ಲ; ಉದಾಹರಣೆಗೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಉತ್ತರಿಸುವ ಉತ್ಸಾಹಿ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಮಾತ್ರ ಕೇಳುವುದು.","sw.mTry":"ಪ್ರಯತ್ನಿಸಿ: ಮಾದರಿ ಗಾತ್ರವನ್ನು ಬದಲಿಸಿ ನಾಲ್ಕು ಚಿತ್ರಗಳನ್ನು ಹೋಲಿಸಿ.","sw.exp":"ಒಂದು ಪ್ರಯೋಗ: {n} ಬೀಜಗಳಿಗೆ ಗೊಬ್ಬರ ಇಲ್ಲ, ಬೇರೆ {n} ಬೀಜಗಳಿಗೆ ಗೊಬ್ಬರ ಇದೆ. ಯಾವ ಬೀಜ ಯಾವ ಗುಂಪಿಗೆ ಎಂಬುದನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.","sw.expIdea":"ಯಾದೃಚ್ಛಿಕ ಗುಂಪುಗಳೆಂದರೆ ಯೋಜಿತ <b>ಏಕೈಕ</b> ವ್ಯತ್ಯಾಸ ಗೊಬ್ಬರ ಮಾತ್ರ, ಆದ್ದರಿಂದ ಪ್ರಯೋಗ <b>ಕಾರಣವನ್ನು</b> ತೋರಿಸಬಲ್ಲದು.","sw.expRes":"ಮೊಳಕೆಯೊಡೆದವು: ಗೊಬ್ಬರ ಇಲ್ಲದ ಗುಂಪು: ಒಟ್ಟು {n}, ಮೊಳಕೆಯೊಡೆದವು {xa} ({pA}); ಗೊಬ್ಬರ ಇರುವ ಗುಂಪು: ಒಟ್ಟು {n}, ಮೊಳಕೆಯೊಡೆದವು {xb} ({pB}). ವ್ಯತ್ಯಾಸ: <b>{obs}</b>.","sw.luck1":"ಕೇವಲ ಅದೃಷ್ಟದಿಂದ ಹೀಗಾಗಬಹುದೇ? ಲೇಬಲ್‌ಗಳನ್ನು {k} ಬಾರಿ ಕಲಸಿದಾಗ, ಇಷ್ಟು ದೊಡ್ಡ ಅಂತರ ಬಂದದ್ದು {big} ಬಾರಿ.","sw.luckN":"ಕೇವಲ ಅದೃಷ್ಟದಿಂದ ಹೀಗಾಗಬಹುದೇ? ಲೇಬಲ್‌ಗಳನ್ನು {k} ಬಾರಿ ಕಲಸಿದಾಗ, ಇಷ್ಟು ದೊಡ್ಡ ಅಂತರ ಬಂದದ್ದು {big} ಬಾರಿ.","sw.rare":"ಇದು ಅಪರೂಪ (100 ರಲ್ಲಿ 5 ಅಥವಾ ಕಡಿಮೆ), ಆದ್ದರಿಂದ ಗೊಬ್ಬರ <b>ಬಹುಶಃ ಕೆಲಸ ಮಾಡುತ್ತದೆ</b>.","sw.weak":"ಇದು ಸಾಕಷ್ಟು ಅಪರೂಪವಲ್ಲ (100 ರಲ್ಲಿ 5 ಕ್ಕಿಂತ ಹೆಚ್ಚು), ಆದ್ದರಿಂದ ಪುರಾವೆ <b>ದುರ್ಬಲ</b>.","sw.expTry":"ಪ್ರಯತ್ನಿಸಿ: ಪರಿಣಾಮವನ್ನು 0 ಮಾಡಿ. ಕಲಸುವಿಕೆಗಳಲ್ಲಿ ದೊಡ್ಡ ಅಂತರಗಳು ಸಾಮಾನ್ಯವಾಗುತ್ತವೆ.","sw.qcanteen":"ಒಟ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು {N}. ಅವರಲ್ಲಿ ಎಷ್ಟು ಪಾಲು ಹೊಸ ಕ್ಯಾಂಟೀನ್ ಮೆನು ಬಯಸುತ್ತಾರೆ? ಎಲ್ಲರನ್ನೂ ({N}) ಕೇಳುವುದು ತುಂಬಾ ಕೆಲಸ, ಆದ್ದರಿಂದ ಯಾದೃಚ್ಛಿಕವಾಗಿ {n} ಜನರನ್ನು ಆರಿಸುತ್ತೇವೆ.","sw.qfish":"ಕೆರೆಯಲ್ಲಿ ಒಟ್ಟು ಮೀನುಗಳು {N}. ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು ಪಾಲು ಕಾರ್ಪ್ ಮೀನುಗಳು? ಎಲ್ಲವನ್ನೂ ({N}) ನೋಡುವುದು ತುಂಬಾ ಕೆಲಸ, ಆದ್ದರಿಂದ ಯಾದೃಚ್ಛಿಕವಾಗಿ {n} ಆರಿಸುತ್ತೇವೆ.","sw.qnet":"ಒಟ್ಟು ಮನೆಗಳು {N}. ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು ಪಾಲಿನಲ್ಲಿ ಇಂಟರ್ನೆಟ್ ಇದೆ? ಎಲ್ಲವನ್ನೂ ({N}) ನೋಡುವುದು ತುಂಬಾ ಕೆಲಸ, ಆದ್ದರಿಂದ ಯಾದೃಚ್ಛಿಕವಾಗಿ {n} ಆರಿಸುತ್ತೇವೆ.","sw.qseeds":"ಒಟ್ಟು ಬೀಜಗಳು {N}. ಅವುಗಳಲ್ಲಿ ಎಷ್ಟು ಪಾಲು ಮೊಳಕೆಯೊಡೆಯುತ್ತದೆ? ಎಲ್ಲವನ್ನೂ ({N}) ನೋಡುವುದು ತುಂಬಾ ಕೆಲಸ, ಆದ್ದರಿಂದ ಯಾದೃಚ್ಛಿಕವಾಗಿ {n} ಆರಿಸುತ್ತೇವೆ.","sw.idea":"<b>ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ</b> ಎಲ್ಲರಿಗೂ ಆಯ್ಕೆಯಾಗುವ ಸಮಾನ ಅವಕಾಶ ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಪಾಲು ಇಡೀ ಗುಂಪಿಗೆ ನ್ಯಾಯಯುತ ಅಂದಾಜು.","sw.rescanteen":"{n} ಜನರಲ್ಲಿ ಹೌದು ಎಂದವರು {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. ಒಟ್ಟು {N} ಜನರಿಗೆ: ಸುಮಾರು {est}.","sw.resfish":"{n} ಮೀನುಗಳಲ್ಲಿ ಕಾರ್ಪ್ {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. ಒಟ್ಟು {N} ಮೀನುಗಳಿಗೆ: ಸುಮಾರು {est}.","sw.resnet":"{n} ಮನೆಗಳಲ್ಲಿ ಇಂಟರ್ನೆಟ್ ಇದ್ದವು {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. ಒಟ್ಟು {N} ಮನೆಗಳಿಗೆ: ಸುಮಾರು {est}.","sw.resseeds":"{n} ಬೀಜಗಳಲ್ಲಿ ಮೊಳಕೆಯೊಡೆದವು {x0}: {x0} ÷ {n} {e} <b>{ph}</b>. ಒಟ್ಟು {N} ಬೀಜಗಳಿಗೆ: ಸುಮಾರು {est}.","sw.range":"ಬೇರೆ ಬೇರೆ ಮಾದರಿಗಳು ಬೇರೆ ಬೇರೆ ಉತ್ತರ ಕೊಡುತ್ತವೆ: {k} ಮಾದರಿಗಳಲ್ಲಿ ಕನಿಷ್ಠ {lo}, ಗರಿಷ್ಠ {hi}. ನಿಜವಾದ ಪಾಲು {P}%.","sw.moe":"ಇನ್ನೊಂದು ಮಾದರಿ ಸ್ವಲ್ಪ ಬೇರೆ ಉತ್ತರ ಕೊಡುತ್ತದೆ. <b>ದೋಷದ ಅಂಚು</b> ಸುಮಾರು ± {moe}: ನಿಜವಾದ ಪಾಲು (ಇಲ್ಲಿ {P}%) ಹೆಚ್ಚಾಗಿ ಇದರೊಳಗೇ ಇರುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಮಾದರಿ ಗಾತ್ರ n ಹೆಚ್ಚಿಸಿ. ಉತ್ತರಗಳು ಕಡಿಮೆ ಚದುರುತ್ತವೆ; ಮಾದರಿಯನ್ನು ನಾಲ್ಕು ಪಟ್ಟು ಮಾಡಿದರೆ ದೋಷದ ಅಂಚು ಅರ್ಧವಾಗುತ್ತದೆ.",
  "name":"ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ, ಅನುಮಾನ ಮತ್ತು ದೋಷದ ಅಂಚು",
  "fsub":"ಮಾದರಿ ಅನುಪಾತ p̂ = x ÷ n;  ಸಮಷ್ಟಿಗೆ ಅಂದಾಜು = p̂ × N;  ದೋಷದ ಅಂಚು ≈ ±2√(p̂(1 − p̂) ÷ n) (ಸುಮಾರು 95 % ಮಾದರಿಗಳು)",
  "idea":"ಎಲ್ಲರನ್ನೂ ಕೇಳಲು ಆಗದು, ಆದ್ದರಿಂದ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯನ್ನು ಕೇಳುತ್ತೇವೆ. ಪ್ರತಿ ಮಾದರಿ ಸ್ವಲ್ಪ ಬೇರೆ ಉತ್ತರ ಕೊಡುತ್ತದೆ; ಉತ್ತರಗಳು ಎಷ್ಟು ಬದಲಾಗುತ್ತವೆ ಎಂಬುದೇ ದೋಷದ ಅಂಚು. ದೊಡ್ಡ ಮಾದರಿಗಳು ಕಡಿಮೆ ಬದಲಾಗುತ್ತವೆ.",
  "p.v":"ನೋಟ","p.P":"ಸಮಷ್ಟಿಯಲ್ಲಿ ನಿಜವಾದ ಪಾಲು","p.n":"ಮಾದರಿ ಗಾತ್ರ n","p.k":"ಮಾದರಿಗಳ ಸಂಖ್ಯೆ","p.e":"ಚಿಕಿತ್ಸೆಯ ಪರಿಣಾಮ",
  "ex.canteen":"🍱 ಶಾಲಾ ಕ್ಯಾಂಟೀನ್ ಸಮೀಕ್ಷೆ","ex.fish":"🐟 ಕೆರೆಯ ಮೀನುಗಳು","ex.net":"🏠 ಇಂಟರ್ನೆಟ್ ಇರುವ ಮನೆಗಳು","ex.seeds":"🌱 ಬೀಜಗಳ ಮೇಲೆ ಗೊಬ್ಬರ ಪರೀಕ್ಷೆ",
  "canteen.what":"🍱 ಹೊಸ ಕ್ಯಾಂಟೀನ್ ಮೆನು ಬಯಸುವ ವಿದ್ಯಾರ್ಥಿಗಳು","fish.what":"🐟 ಕೆರೆಯ ಮೀನುಗಳಲ್ಲಿ ಗೆಂಡೆ ಮೀನಿನ ಪಾಲು","net.what":"🏠 ಒಂದು ಪಟ್ಟಣದಲ್ಲಿ ಇಂಟರ್ನೆಟ್ ಇರುವ ಮನೆಗಳು","seeds.what":"🌱 ಮೊಳಕೆಯೊಡೆದ ಬೀಜಗಳು: ಗೊಬ್ಬರದೊಂದಿಗೆ ಮತ್ತು ಇಲ್ಲದೆ",
  "canteen.ga":"A","canteen.gb":"B","fish.ga":"A","fish.gb":"B","net.ga":"A","net.gb":"B","seeds.ga":"ಗೊಬ್ಬರ ಇಲ್ಲ","seeds.gb":"ಗೊಬ್ಬರದೊಂದಿಗೆ",
  "v.pop":"ಸಮಷ್ಟಿಯ ಗಾತ್ರ N","v.n":"ಮಾದರಿ ಗಾತ್ರ n","v.ph":"ಮಾದರಿ ಅನುಪಾತ p̂","v.est":"ಸಮಷ್ಟಿಗೆ ಅಂದಾಜು","v.moe":"ದೋಷದ ಅಂಚು","v.range":"{k} ಮಾದರಿಗಳಲ್ಲಿ p̂","v.true":"ನಿಜವಾದ ಪಾಲು (ನಿಜದಲ್ಲಿ ಗೊತ್ತಿರದು)",
  "v.grp":"ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ ಬೀಜಗಳು","v.ctrl":"ಗೊಬ್ಬರ ಇಲ್ಲದೆ: ಮೊಳಕೆಯೊಡೆದವು","v.treat":"ಗೊಬ್ಬರದೊಂದಿಗೆ: ಮೊಳಕೆಯೊಡೆದವು","v.diff":"ವ್ಯತ್ಯಾಸ","v.shuf":"ಇಷ್ಟು ವ್ಯತ್ಯಾಸ ಬಂದ ಕಲಸುವಿಕೆಗಳು",
  "t1":"{N} ರಲ್ಲಿ {n} ಜನರ ಮಾದರಿ: {x} ಜನ ಹೌದು ಎಂದರು, ಆದ್ದರಿಂದ p̂ = {ph}. ಎಲ್ಲರಿಗೂ ಅಂದಾಜು: {ph} × {N} ≈ {est}.",
  "t1e":"ಬೀಜಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ತಲಾ {n} ರ ಎರಡು ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸಲಾಯಿತು: ಗೊಬ್ಬರ ಇಲ್ಲದೆ {pa}, ಗೊಬ್ಬರದೊಂದಿಗೆ {pb} ಮೊಳಕೆಯೊಡೆದವು — ವ್ಯತ್ಯಾಸ {d}.",
  "t2":"ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ: ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಆಯ್ಕೆಯಾಗುವ ಅವಕಾಶ ಸಮ, ಆದ್ದರಿಂದ p̂ ನಿಜವಾದ ಪಾಲಿನ ({P} %) ನ್ಯಾಯವಾದ ಅಂದಾಜು. ಗೆಳೆಯರನ್ನು ಮಾತ್ರ ಕೇಳಿದರೆ ಪಕ್ಷಪಾತವಾಗುತ್ತದೆ.",
  "t3.0":"ಇನ್ನೊಂದು ಮಾದರಿ ತೆಗೆದರೆ p̂ ಸ್ವಲ್ಪ ಬದಲಾಗುತ್ತದೆ: ಇದೇ ಮಾದರಿ ವ್ಯತ್ಯಯ. ದೋಷದ ಅಂಚು ಸುಮಾರು ± {moe}.",
  "t3.1":"{k} ಮಾದರಿಗಳಲ್ಲಿ p̂ {lo} ರಿಂದ {hi} ವರೆಗೆ ಇತ್ತು. ಸುಮಾರು 95 % ಮಾದರಿಗಳು ಕೇಂದ್ರದಿಂದ ± {sd2} ಒಳಗೆ: ಇದೇ ದೋಷದ ಅಂಚು. ಮಾದರಿಯನ್ನು ನಾಲ್ಕು ಪಟ್ಟು ಮಾಡಿದರೆ ಅದು ಅರ್ಧವಾಗುತ್ತದೆ.",
  "t3.2y":"ಗುರುತುಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಕಲಸಿದಾಗ ಇಷ್ಟು ವ್ಯತ್ಯಾಸ {k} ರಲ್ಲಿ ಕೇವಲ {big} ಬಾರಿ ಬಂತು: ಆಕಸ್ಮಿಕವಾಗಿ ಇದು ಅಪರೂಪ, ಆದ್ದರಿಂದ ಗೊಬ್ಬರ ಕೆಲಸ ಮಾಡುತ್ತಿರಬಹುದು.",
  "t3.2n":"ಗುರುತುಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಕಲಸಿದಾಗ ಇಷ್ಟು ವ್ಯತ್ಯಾಸ {k} ರಲ್ಲಿ {big} ಬಾರಿ ಬಂತು: ಆಕಸ್ಮಿಕವಾಗಿ ಇದು ಆಗಾಗ ಆಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಾಕ್ಷ್ಯ ದುರ್ಬಲ.",
  "t4.canteen":"ಸಮೀಕ್ಷೆ ವಿನ್ಯಾಸ: ಸ್ಪಷ್ಟ, ತಟಸ್ಥ ಪ್ರಶ್ನೆ ಕೇಳಿ ('ಹೊಸ ಮೆನು ಬೇಕೇ?'), ಪ್ರೇರೇಪಿಸುವ ಪ್ರಶ್ನೆ ಅಲ್ಲ ('ರುಚಿಯಾದ ಹೊಸ ಮೆನು ಇಷ್ಟವಿಲ್ಲವೇ?').",
  "t4.fish":"ಪರಿಸರ ವಿಜ್ಞಾನಿಗಳು ಯಾದೃಚ್ಛಿಕ ಸ್ಥಳ ಮತ್ತು ಆಳಗಳಲ್ಲಿ ಬಲೆ ಹಾಕುತ್ತಾರೆ; ದಡದ ಬಳಿ ಮಾತ್ರ ಹಾಕಿದರೆ ಆಳ ನೀರಿನ ಮೀನುಗಳು ತಪ್ಪಿಹೋಗುತ್ತವೆ.",
  "t4.net":"ಫೋನ್ ಮೂಲಕ ಮಾತ್ರ ಸಮೀಕ್ಷೆ ಮಾಡಿದರೆ ಫೋನ್ ಇಲ್ಲದ ಮನೆಗಳು ತಪ್ಪಿಹೋಗುತ್ತವೆ: ದತ್ತಾಂಶ ಸಂಗ್ರಹಿಸುವ ವಿಧಾನವೇ ಮಾದರಿಯಲ್ಲಿ ಯಾರಿದ್ದಾರೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t4.seeds":"ಪ್ರಯೋಗದಲ್ಲಿ ಬೀಜಗಳನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಗುಂಪುಗಳಿಗೆ ಹಂಚಲಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಯೋಜಿತ ವ್ಯತ್ಯಾಸ ಗೊಬ್ಬರ ಮಾತ್ರ. ಅದಕ್ಕೇ ಪ್ರಯೋಗಗಳು ಕಾರಣವನ್ನು ತೋರಿಸಬಲ್ಲವು.",
  "t5":"ಮೂರು ಬಗೆಯ ಅಧ್ಯಯನಗಳು: ಸಮೀಕ್ಷೆ ಕೇಳುತ್ತದೆ; ವೀಕ್ಷಣಾ ಅಧ್ಯಯನ ಏನನ್ನೂ ಬದಲಿಸದೆ ನೋಡುತ್ತದೆ; ಪ್ರಯೋಗ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಚಿಕಿತ್ಸೆ ಹಂಚುತ್ತದೆ. ಪ್ರಯೋಗ ಮಾತ್ರ ಕಾರಣ ಸಂಬಂಧ ತೋರಿಸುತ್ತದೆ.",
  "t6":"ಯಾವುದೇ ವರದಿ ಓದುವಾಗ ಕೇಳಿ: ಯಾರನ್ನು ಕೇಳಲಾಯಿತು? ಎಷ್ಟು ಜನರನ್ನು? ಯಾದೃಚ್ಛಿಕವೇ? ದೋಷದ ಅಂಚು ಎಷ್ಟು?",
  "q1":"ಫಲಕದಲ್ಲಿ ({what}): {n} ಜನರ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯಲ್ಲಿ {x} ಜನ ಹೌದು ಎಂದರು. ಸಮಷ್ಟಿ {N}. ಸಮಷ್ಟಿಯಲ್ಲಿ ಎಷ್ಟು ಜನ ಹೌದು ಎನ್ನುತ್ತಾರೆ ಎಂದು ದೋಷದ ಅಂಚಿನೊಂದಿಗೆ ಅಂದಾಜಿಸಿ.",
  "s1b":"ಅಂದಾಜು = {ph} × {N} = {e}","a1":"ಸುಮಾರು {e} (ಅಂಚು ± {m})",
  "q1e":"ಫಲಕದಲ್ಲಿ: ತಲಾ {n} ಬೀಜಗಳ ಎರಡು ಯಾದೃಚ್ಛಿಕ ಗುಂಪುಗಳು. ಗೊಬ್ಬರ ಇಲ್ಲದೆ {a}, ಗೊಬ್ಬರದೊಂದಿಗೆ {b} ಮೊಳಕೆಯೊಡೆದವು. {k} ಯಾದೃಚ್ಛಿಕ ಕಲಸುವಿಕೆಗಳಲ್ಲಿ {big} ಬಾರಿ ವ್ಯತ್ಯಾಸ ಕನಿಷ್ಠ ಇಷ್ಟು ಇತ್ತು. ಗೊಬ್ಬರ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ?",
  "s1e":"ಕನಿಷ್ಠ ಇಷ್ಟು ಬಂದ ಕಲಸುವಿಕೆಗಳ ಪಾಲು: {big} ÷ {k} = {f}","a1y":"{d} ವ್ಯತ್ಯಾಸ ಆಕಸ್ಮಿಕವಾಗಿ ಬರುವುದು ಅಪರೂಪ: ಚಿಕಿತ್ಸೆ ಕೆಲಸ ಮಾಡುತ್ತಿರಬಹುದು","a1n":"{d} ವ್ಯತ್ಯಾಸ ಸುಲಭವಾಗಿ ಆಕಸ್ಮಿಕವಾಗಿರಬಹುದು: ಸ್ಪಷ್ಟ ಪರಿಣಾಮವಿಲ್ಲ",
  "q2":"{n} ವಿದ್ಯಾರ್ಥಿಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯಲ್ಲಿ {x} ಜನ ನಡೆದು ಶಾಲೆಗೆ ಬರುತ್ತಾರೆ. ಶಾಲೆಯಲ್ಲಿ {N} ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ. ಸುಮಾರು ಎಷ್ಟು ಜನ ನಡೆದು ಬರುತ್ತಾರೆ?","a2":"ಸುಮಾರು {e} ವಿದ್ಯಾರ್ಥಿಗಳು",
  "q3":"{n} ಜನರ ಸಮೀಕ್ಷೆಯಲ್ಲಿ p̂ ಸುಮಾರು 50 %. ದೋಷದ ಅಂಚು ಎಷ್ಟು?",
  "q4.sv":"ಒಂದು ತರಗತಿ 200 ಗ್ರಾಹಕರನ್ನು ಯಾವ ಹಣ್ಣನ್ನು ಹೆಚ್ಚು ಕೊಳ್ಳುತ್ತಾರೆ ಎಂದು ಕೇಳುತ್ತದೆ. ಸಮೀಕ್ಷೆಯೇ, ವೀಕ್ಷಣಾ ಅಧ್ಯಯನವೇ, ಪ್ರಯೋಗವೇ?","s4.sv":"ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಲಾಗುತ್ತದೆ; ಏನನ್ನೂ ಹಂಚುವುದಿಲ್ಲ","a4.sv":"ಸಮೀಕ್ಷೆ",
  "q4.ob":"ಸಂಶೋಧಕರು ಏನನ್ನೂ ಬದಲಿಸದೆ ವಿದ್ಯಾರ್ಥಿಗಳ ನಿದ್ರೆಯ ಗಂಟೆ ಮತ್ತು ಅಂಕಗಳನ್ನು ದಾಖಲಿಸುತ್ತಾರೆ. ಇದು ಯಾವ ಬಗೆಯ ಅಧ್ಯಯನ?","s4.ob":"ಅವರು ನೋಡಿ ದಾಖಲಿಸುತ್ತಾರೆ ಮಾತ್ರ","a4.ob":"ವೀಕ್ಷಣಾ ಅಧ್ಯಯನ",
  "q4.ex":"ಸ್ವಯಂಸೇವಕರನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಎರಡು ಗುಂಪು ಮಾಡಲಾಯಿತು: ಒಬ್ಬರು ಓಟಕ್ಕೆ ಮೊದಲು ನೀರು ಕುಡಿಯುತ್ತಾರೆ, ಇನ್ನೊಬ್ಬರು ಇಲ್ಲ; ಸಮಯ ಹೋಲಿಸಲಾಗುತ್ತದೆ. ಇದು ಯಾವ ಬಗೆಯ ಅಧ್ಯಯನ?","s4.ex":"ಚಿಕಿತ್ಸೆಯನ್ನು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಹಂಚಲಾಗಿದೆ","a4.ex":"ಪ್ರಯೋಗ",
  "s4b":"ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ ಮಾತ್ರ ಕಾರಣ ಸಂಬಂಧ ತೋರಿಸಬಲ್ಲದು",
  "q5.team":"ವಿದ್ಯಾರ್ಥಿಗಳು ಹೆಚ್ಚು ಕ್ರೀಡೆ ಬಯಸುತ್ತಾರೆಯೇ ಎಂದು ತಿಳಿಯಲು ಒಬ್ಬ ವರದಿಗಾರ ಫುಟ್‌ಬಾಲ್ ತಂಡವನ್ನು ಮಾತ್ರ ಕೇಳುತ್ತಾನೆ. ತಪ್ಪೇನು?","s5.team":"ತಂಡಕ್ಕೆ ಹೆಚ್ಚಿನ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಿಂತ ಕ್ರೀಡೆ ಹೆಚ್ಚು ಇಷ್ಟ","a5.team":"ಪಕ್ಷಪಾತದ ಮಾದರಿ: ಯಾದೃಚ್ಛಿಕವಲ್ಲ",
  "q5.web":"ಮನೆಗೆಲಸ ನಿಲ್ಲಿಸಬೇಕೇ ಎಂಬ ವೆಬ್‌ಸೈಟ್ ಮತದಾನಕ್ಕೆ 5000 ಮತಗಳು ಬಂದವು. ಇದು ಎಲ್ಲ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೂ ನಂಬಲರ್ಹವೇ?","s5.web":"ಸ್ವತಃ ಮತ ಹಾಕಲು ಬಯಸಿದವರು ಮಾತ್ರ ಲೆಕ್ಕದಲ್ಲಿ (ಸ್ವಯಂಪ್ರೇರಿತ ಉತ್ತರ)","a5.web":"ಇಲ್ಲ: ಸ್ವಯಂಪ್ರೇರಿತ ಉತ್ತರ ಪಕ್ಷಪಾತದ್ದು",
  "q5.door":"ಬಸ್ ಬಳಕೆಯ ಸಮೀಕ್ಷೆ ಬಸ್ ನಿಲ್ದಾಣದಲ್ಲಿರುವವರನ್ನು ಕೇಳುತ್ತದೆ. ದೋಷವೇನು?","s5.door":"ನಿಲ್ದಾಣದಲ್ಲಿರುವವರು ಈಗಾಗಲೇ ಬಸ್ ಬಳಸುತ್ತಾರೆ","a5.door":"ಪಕ್ಷಪಾತದ ಮಾದರಿ: ಸ್ಥಳವೇ ಜನರನ್ನು ಆರಿಸಿತು",
  "s5b":"ನ್ಯಾಯವಾದ ಮಾದರಿ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಆಯ್ಕೆಯಾಗುವ ಸಮ ಅವಕಾಶ ಕೊಡುತ್ತದೆ",
  "q6":"ತಲಾ 50 ವಿದ್ಯಾರ್ಥಿಗಳ ಎರಡು ಯಾದೃಚ್ಛಿಕ ಗುಂಪುಗಳು: ಹಳೆಯ ಕಾರ್ಡ್‌ಗಳಿಂದ {a} ಜನ, ಹೊಸ ಆಪ್‌ನಿಂದ {b} ಜನ ಸುಧಾರಿಸಿದರು. 100 ಯಾದೃಚ್ಛಿಕ ಕಲಸುವಿಕೆಗಳಲ್ಲಿ {s} ಬಾರಿ ವ್ಯತ್ಯಾಸ ಕನಿಷ್ಠ ಇಷ್ಟು ಇತ್ತು. ಆಪ್ ಉತ್ತಮವೇ?",
  "s6":"ಕಲಸುವಿಕೆಗಳ ಪಾಲು: {s} ÷ 100 = {f} (5 % ಅಥವಾ ಕಡಿಮೆ ಅಸಾಮಾನ್ಯ)",
  "c.v0":"ಒಂದು ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ","c.v1":"ಹಲವು ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಗಳು","c.v2":"ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ","c.pop":"{N} ಸಮಷ್ಟಿ (1 ಬಿಂದು = 1 ಅಥವಾ ಹೆಚ್ಚು ಜನ)","c.est":"ಅಂದಾಜು ≈ {N} ರಲ್ಲಿ {e}","c.moe":"ದೋಷದ ಅಂಚು","c.true":"ನಿಜ {P} %","c.spread":"95 % ಮಾದರಿಗಳು: ± {m}","c.sample":"ಮಾದರಿ {j} / {k}",
  "c.obs":"ಕಂಡದ್ದು {d}","c.shuf":"{k} ರಲ್ಲಿ {b} ಕಲಸುವಿಕೆ ಇಷ್ಟು","c.ctrl":"ನಿಯಂತ್ರಣ:","c.treat":"ಚಿಕಿತ್ಸೆ:","c.diff":"ವ್ಯತ್ಯಾಸ:",
  "ex.methods":"🏫 ಶಾಲೆಯಿಂದ ಮಾದರಿ ತೆಗೆಯುವ ನಾಲ್ಕು ವಿಧಾನ",
  "methods.what":"ವಿದ್ಯಾರ್ಥಿಗಳು",
  "mt.alloc":"ಸ್ತರೀಕೃತ: ಪ್ರತಿ ತರಗತಿಯಿಂದ",
  "mt.step":"ವ್ಯವಸ್ಥಿತ: ಪ್ರತಿ k ನೇ",
  "mt.rooms":"ಗುಚ್ಛ: ಪೂರ್ಣ ವಿಭಾಗಗಳು",
  "mt.srs":"ಸರಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ",
  "mt.strat":"ಸ್ತರೀಕೃತ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ",
  "mt.clus":"ಗುಚ್ಛ ಮಾದರಿ",
  "mt.sys":"ವ್ಯವಸ್ಥಿತ ಮಾದರಿ",
  "mt.g0":"9ನೇ ತರಗತಿ",
  "mt.g1":"10ನೇ ತರಗತಿ",
  "mt.g2":"11ನೇ ತರಗತಿ",
  "mt.g3":"12ನೇ ತರಗತಿ",
  "mt.rows":"10 ಜನರ ಪ್ರತಿ ಸಾಲು ಒಂದು ವಿಭಾಗ",
  "mt.d0":"ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಸಮ ಅವಕಾಶ",
  "mt.d1":"ಪ್ರತಿ ತರಗತಿಯೊಳಗೆ ಯಾದೃಚ್ಛಿಕ",
  "mt.d2":"ಪೂರ್ಣ ವಿಭಾಗಗಳು ಯಾದೃಚ್ಛಿಕವಾಗಿ",
  "mt.d3":"ಯಾದೃಚ್ಛಿಕ ಆರಂಭದಿಂದ ಪ್ರತಿ {s} ನೇ",
  "mt.goodfor0":"ಸರಳ, ಪೂರ್ಣ ಪಟ್ಟಿ ಬೇಕು",
  "mt.goodfor1":"ಪ್ರತಿ ಗುಂಪಿಗೂ ಪ್ರಾತಿನಿಧ್ಯ",
  "mt.goodfor2":"ಗುಂಪುಗಳು ದೂರವಿದ್ದರೆ ಅಗ್ಗ",
  "mt.goodfor3":"ಪಟ್ಟಿ, ಸಾಲಿನಲ್ಲಿ ಸುಲಭ",
  "t1.methods":"ಮಾದರಿ ಗಾತ್ರ {n}: ಸ್ತರೀಕೃತ 9, 10, 11, 12 ತರಗತಿಗಳಿಂದ {a} ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ತೆಗೆಯುತ್ತದೆ; ವ್ಯವಸ್ಥಿತ ಪ್ರತಿ {s} ನೇಯವರನ್ನು; ಗುಚ್ಛ {c} ಪೂರ್ಣ ವಿಭಾಗಗಳನ್ನು.",
  "t2.methods":"ಪಕ್ಷಪಾತ ದತ್ತಾಂಶ ಸಂಗ್ರಹಿಸುವ ರೀತಿಯಿಂದ ಬರುತ್ತದೆ: ಅಪೂರ್ಣ ವ್ಯಾಪ್ತಿ (ಕೆಲವರನ್ನು ಆರಿಸಲೇ ಆಗದು), ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲದಿರುವುದು (ಆರಿಸಿದವರು ಉತ್ತರಿಸುವುದಿಲ್ಲ), ಸ್ವಯಂಪ್ರೇರಿತ ಉತ್ತರ (ಆಸಕ್ತರು ಮಾತ್ರ ಉತ್ತರಿಸುತ್ತಾರೆ), ಪದರಚನೆ (ಉತ್ತರ ಸೂಚಿಸುವ ಪ್ರಶ್ನೆ). ದೊಡ್ಡ ಮಾದರಿ ಪಕ್ಷಪಾತ ಸರಿಪಡಿಸದು.",
  "t3.methods":"ಪ್ರಯೋಗಗಳಿಗೆ ಬೇಕು: ನಿಯಂತ್ರಣ ಗುಂಪು, ಯಾದೃಚ್ಛಿಕ ಹಂಚಿಕೆ, ಸಾಕಷ್ಟು ಭಾಗಿಗಳು (ಪುನರಾವರ್ತನೆ), ತರಗತಿಯಂತಹ ತಿಳಿದ ಅಂಶದಿಂದ ಖಂಡಗಳು, ಅಂಧತೆ (ಭಾಗಿಗಳು, ಸಾಧ್ಯವಾದರೆ ಪರೀಕ್ಷಕರೂ ಚಿಕಿತ್ಸೆ ತಿಳಿಯಬಾರದು; ಹುಸಿ ಔಷಧ ಸಹಾಯಕ).",
  "t4.methods":"ಕೇಳು: ಕ್ಯಾಂಟೀನ್ ಸಮೀಕ್ಷೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಾಕಿದರು, 40 ಜನ ಮಾತ್ರ ಉತ್ತರಿಸಿದರು. ಯಾವ ಪಕ್ಷಪಾತ? (ಸ್ವಯಂಪ್ರೇರಿತ ಉತ್ತರ, ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲದಿರುವುದು.)",
  "t5.methods":"ಗುಂಪುಗಳ ಉತ್ತರ ಬೇರೆ ಇದ್ದರೆ (ತರಗತಿ, ಪ್ರದೇಶ) ಸ್ತರೀಕೃತ; ಪ್ರಯಾಣ ಅಥವಾ ಪಟ್ಟಿ ದುಬಾರಿಯಾದರೆ ಗುಚ್ಛ; ಪ್ರತಿ ವಿಧಾನದಲ್ಲೂ ಪ್ರತಿ ಸದಸ್ಯನ ಅವಕಾಶ ತಿಳಿದಿರಬೇಕು.",
  "q1.methods":"ಫಲಕದಲ್ಲಿ: 100 ವಿದ್ಯಾರ್ಥಿಗಳಿಂದ {n} ಸ್ತರೀಕೃತ ಮಾದರಿ (30 % 9ನೇ, 30 % 10ನೇ, 20 % 11ನೇ, 20 % 12ನೇ ತರಗತಿ). ಪ್ರತಿ ತರಗತಿಯಿಂದ ಎಷ್ಟು?",
  "q2.methods":"{N} ಹೆಸರುಗಳ ಪಟ್ಟಿಯಿಂದ {n} ವ್ಯವಸ್ಥಿತ ಮಾದರಿ. ಜಿಗಿತ k ಎಷ್ಟು?",
  "s2.methods":"1 ಮತ್ತು k ನಡುವೆ ಯಾದೃಚ್ಛಿಕ ಆರಂಭ, ನಂತರ ಪ್ರತಿ k ನೇ ಹೆಸರು",
  "a2.methods":"k = {k}",
  "q3.methods.0":"ಒಂದು ಫೋನ್ ಸಮೀಕ್ಷೆ ಸ್ಥಿರ ದೂರವಾಣಿಗಳಿಗೆ ಮಾತ್ರ ಕರೆ ಮಾಡುತ್ತದೆ. ಯಾವ ಪಕ್ಷಪಾತ?",
  "q3.methods.1":"ಆರಿಸಿದ ಅರ್ಧ ಕುಟುಂಬಗಳು ನಮೂನೆ ಹಿಂದಿರುಗಿಸುವುದಿಲ್ಲ. ಯಾವ ಪಕ್ಷಪಾತ?",
  "q3.methods.2":"ಒಂದು ಜಾಲತಾಣ ಸಂದರ್ಶಕರಿಗೆ ಮನೆಗೆಲಸದ ಬಗ್ಗೆ ಮತ ಹಾಕಲು ಹೇಳುತ್ತದೆ. ಯಾವ ಪಕ್ಷಪಾತ?",
  "q3.methods.3":"\"ಕ್ಯಾಂಟೀನ್ ತುಂಬಾ ದುಬಾರಿ ಎಂದು ನೀನು ಒಪ್ಪುವುದಿಲ್ಲವೇ?\" ಯಾವ ಪಕ್ಷಪಾತ?",
  "s3.methods":"ಯಾರನ್ನು ಆರಿಸಲಾಗಲಿಲ್ಲ, ಯಾರು ಉತ್ತರಿಸಲಿಲ್ಲ, ಯಾರು ತಾವೇ ಆರಿಸಿಕೊಂಡರು, ಪ್ರಶ್ನೆ ಉತ್ತರ ತಳ್ಳುತ್ತದೆಯೇ ಎಂದು ಕೇಳು.",
  "s3b.methods":"ಇವೆಲ್ಲ ಮಾದರಿಯನ್ನು ಸಮಷ್ಟಿಗಿಂತ ಬೇರೆ ಮಾಡುತ್ತವೆ.",
  "a3.methods":"ಅಪೂರ್ಣ ವ್ಯಾಪ್ತಿ · ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ · ಸ್ವಯಂಪ್ರೇರಿತ ಉತ್ತರ · ಪದರಚನೆ (ಪ್ರಶ್ನೆಗಳ ಕ್ರಮದಲ್ಲಿ)",
  "q4.methods.0":"ಓದಿನ ಆ್ಯಪ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಹುಡುಗರು, ಹುಡುಗಿಯರು ಬೇರೆ ರೀತಿ ಪ್ರತಿಕ್ರಿಯಿಸಬಹುದು. ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಹೇಗೆ ಹಂಚಬೇಕು?",
  "q4.methods.1":"ನಿಜ ಆ್ಯಪ್ ಸಿಕ್ಕಿತೋ ನಕಲಿಯೋ ಎಂದು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಏಕೆ ತಿಳಿಯಬಾರದು?",
  "q4.methods.2":"ಆ್ಯಪ್ ಅನ್ನು 4 ಅಲ್ಲ, 100 ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ ಏಕೆ ಪರೀಕ್ಷಿಸಬೇಕು?",
  "s4.methods":"ತತ್ವಗಳು: ನಿಯಂತ್ರಣ, ಯಾದೃಚ್ಛಿಕ ಹಂಚಿಕೆ, ಪುನರಾವರ್ತನೆ, ಖಂಡಗಳು, ಅಂಧತೆ.",
  "s4b.methods":"ಪ್ರತಿಯೊಂದೂ ಫಲಿತಾಂಶದ ಬಗೆಗಿನ ಒಂದು ಸಂದೇಹದ ಮೂಲ ತೆಗೆಯುತ್ತದೆ.",
  "a4.methods":"ಗುಂಪಿನಿಂದ ಖಂಡ ಮಾಡಿ ನಂತರ ಯಾದೃಚ್ಛಿಕ · ಅಂಧತೆ (ಹುಸಿ) · ಪುನರಾವರ್ತನೆ (ಕ್ರಮದಲ್ಲಿ)",
  "q5.methods":"ಒಂದು ಶಾಲೆ ಯಾದೃಚ್ಛಿಕವಾಗಿ 3 ವಿಭಾಗ ಆರಿಸಿ ಅವುಗಳಲ್ಲಿ ಎಲ್ಲರನ್ನೂ ಸಮೀಕ್ಷೆ ಮಾಡುತ್ತದೆ. ಇದು ಯಾವ ವಿಧಾನ, ಒಂದು ಅಪಾಯ ಏನು?",
  "s5.methods":"ಪೂರ್ಣ ಗುಂಪುಗಳು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆಯ್ಕೆ",
  "s5b.methods":"ವಿಭಾಗಗಳು ತುಂಬಾ ಬೇರೆಯಾದರೆ ಅಂದಾಜು ತಪ್ಪಬಹುದು",
  "a5.methods":"ಗುಚ್ಛ ಮಾದರಿ; ವಿಭಾಗಗಳು ಶಾಲೆಯನ್ನು ಪ್ರತಿನಿಧಿಸದಿರಬಹುದು"
 }
},
kw:{
  en:{law:["random sample","sample proportion","margin of error","survey design","randomised experiment","randomized experiment","observational study","inference"],
    ex:{methods:["stratified", "cluster sample", "systematic sample", "sampling methods", "types of sampling"],canteen:["canteen","cafeteria","menu"],fish:["fish in a lake","carp"],net:["homes with internet","households with internet"],seeds:["seeds with fertiliser","seeds with fertilizer","fertiliser trial"]},
    vone:["one sample","a sample of"],vmany:["repeated samples","many samples","samples of","30 samples"],vexp:["experiment","treatment","randomised","randomized"],
    nw:["sample of","sample size","survey of","n ="],kw2:["samples"],countw:["students","fish","homes","households","seeds","people"],ew:["more","effect"],param:{n:["sample"]}},
  es:{law:["muestra aleatoria","proporción muestral","margen de error","experimento aleatorio","estudio observacional"],
    ex:{methods:["estratificad", "conglomerados", "muestra sistemática", "métodos de muestreo"],canteen:["comedor","menú"],fish:["peces de un lago","peces del lago"],net:["hogares con internet"],seeds:["semillas y abono","ensayo de abono"]},
    vone:["una muestra"],vmany:["muchas muestras"],vexp:["experimento"],nw:["muestra de"],kw2:["muestras"],countw:["estudiantes","peces","hogares","semillas"],ew:["más"],param:{n:["muestra"]}},
  hi:{law:["यादृच्छिक प्रतिदर्श","त्रुटि सीमा","यादृच्छिक प्रयोग"],
    ex:{methods:["स्तरित", "गुच्छ प्रतिदर्श", "क्रमबद्ध प्रतिदर्श", "प्रतिदर्श लेने के तरीके"],canteen:["कैंटीन","मेनू"],fish:["झील की मछलि"],net:["इंटरनेट वाले घर"],seeds:["बीजों पर खाद","खाद का परीक्षण"]},
    vone:["एक प्रतिदर्श"],vmany:["कई प्रतिदर्श"],vexp:["प्रयोग"],nw:[],kw2:["प्रतिदर्शों"],countw:["विद्यार्थियों","विद्यार्थी","घर","बीज"],ew:["अधिक"],param:{n:["प्रतिदर्श"]}},
  te:{law:["యాదృచ్ఛిక నమూనా","దోష పరిమితి","యాదృచ్ఛిక ప్రయోగం"],
    ex:{methods:["స్తరిత", "గుచ్ఛ నమూనా", "క్రమబద్ధ నమూనా", "నమూనా పద్ధతులు"],canteen:["క్యాంటీన్","మెనూ"],fish:["చెరువులో చేప","చెరువు చేప"],net:["ఇంటర్నెట్ ఉన్న ఇళ్ల"],seeds:["విత్తనాలు ఎరువు","ఎరువు పరీక్ష"]},
    vone:["ఒక నమూనా"],vmany:["అనేక నమూనాలు"],vexp:["ప్రయోగం"],nw:[],kw2:["నమూనాలు"],countw:["విద్యార్థులు","ఇళ్లు","విత్తనాలు"],ew:["ఎక్కువ"],param:{n:["నమూనా"]}},
  ta:{law:["சமவாய்ப்பு மாதிரி","பிழை வரம்பு","சமவாய்ப்புச் சோதனை"],
    ex:{methods:["அடுக்கு மாதிரி", "கொத்து மாதிரி", "முறைசார் மாதிரி", "மாதிரி எடுக்கும் வழிகள்"],canteen:["உணவகம்","உணவகப் பட்டியல்"],fish:["ஏரி மீன்"],net:["இணைய வசதியுள்ள வீடு"],seeds:["விதைகள் உரம்","உரச் சோதனை"]},
    vone:["ஒரு மாதிரி"],vmany:["பல மாதிரிகள்"],vexp:["சோதனை"],nw:[],kw2:["மாதிரிகள்"],countw:["மாணவர்கள்","வீடுகள்","விதைகள்"],ew:["அதிக"],param:{n:["மாதிரி"]}},
  kn:{law:["ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ","ದೋಷದ ಅಂಚು","ಯಾದೃಚ್ಛಿಕ ಪ್ರಯೋಗ"],
    ex:{methods:["ಸ್ತರೀಕೃತ", "ಗುಚ್ಛ ಮಾದರಿ", "ವ್ಯವಸ್ಥಿತ ಮಾದರಿ", "ಮಾದರಿ ವಿಧಾನ"],canteen:["ಕ್ಯಾಂಟೀನ್","ಮೆನು"],fish:["ಕೆರೆಯ ಮೀನು"],net:["ಇಂಟರ್ನೆಟ್ ಇರುವ ಮನೆ"],seeds:["ಗೊಬ್ಬರ ಪರೀಕ್ಷೆ","ಬೀಜ ಮತ್ತು ಗೊಬ್ಬರ"]},
    vone:["ಒಂದು ಮಾದರಿ"],vmany:["ಹಲವು ಮಾದರಿ"],vexp:["ಪ್ರಯೋಗ"],nw:[],kw2:["ಮಾದರಿಗಳು"],countw:["ವಿದ್ಯಾರ್ಥಿಗಳ","ವಿದ್ಯಾರ್ಥಿಗಳು","ಮನೆಗಳು","ಬೀಜಗಳು"],ew:["ಹೆಚ್ಚು"],param:{n:["ಮಾದರಿ"]}}
}
});
})(window.TB);
