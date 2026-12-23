// Continuous Random Variables, Rectangular, Exponential and Poisson Distributions — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='contdist', tx=TB.tr(ID);
const MD=['f(x) = 12x²(b − x) ÷ b⁴','X ~ U(a, b)','X ~ Ex⁠p(λ)','X ~ Po(λ)','B(n, λ ÷ n) ≈ Po(λ) ≈ N(λ, λ)'];
const MK=['pdf','rect','exp','pois','apx'], mi=v=>Math.max(0,MD.indexOf(v));
const lf=n=>{ let s=0; for(let i=2;i<=n;i++) s+=Math.log(i); return s; };
const po=(L,r)=>Math.exp(-L+r*Math.log(L)-lf(r));
const bi=(n,p,r)=>r>n?0:Math.exp(lf(n)-lf(r)-lf(n-r)+r*Math.log(p)+(n-r)*Math.log(1-p));
const Phi=z=>{ const t=1/(1+0.2316419*Math.abs(z)), d=0.3989423*Math.exp(-z*z/2), q=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274)))); return z>0?1-q:q; };
const sub=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
TB.topic({
id:ID, subj:'math', ord:174, short:"P(a < X < b) = ∫ f(x) dx",
hint:[],
route:[{re:'probability density|density function|\\bpdf\\b|cumulative distribution|\\bcdf\\b|continuous random|exponential distribution|uniform distribution|rectangular distribution|poisson (distribution|approx|model|probabilit|variable)|funci[oó]n de densidad|distribuci[oó]n (exponencial|uniforme|rectangular|de poisson)|variable aleatoria continua|aproximaci[oó]n de poisson',kw:'cdw',s:30}],
formula:'P(a < X < b) = ∫ₐᵇ f(x) dx,  F(x) = P(X ≤ x),  Po(λ): P(X = r) = e^(−λ) λʳ ÷ r!',
params:{ md:{l:'p.md',choice:MD}, L:{l:'p.L',u:'',min:0.2,max:12,step:0.1}, a:{l:'p.a',u:'',min:0,max:10,step:0.5}, b:{l:'p.b',u:'',min:1,max:20,step:0.5}, x:{l:'p.x',u:'',min:0,max:20,step:0.1}, n:{l:'p.n',u:'',min:10,max:200,step:5} },
examples:[
  {id:'rain',set:{md:MD[0],L:2,a:0,b:10,x:6,n:50}},
  {id:'bus',set:{md:MD[1],L:2,a:0,b:12,x:5,n:50}},
  {id:'calls',set:{md:MD[2],L:0.5,a:0,b:10,x:3,n:50}},
  {id:'goals',set:{md:MD[3],L:2.5,a:0,b:10,x:3,n:50}},
  {id:'factory',set:{md:MD[4],L:3,a:0,b:10,x:2,n:100}}
],
calc(p){ const mo=mi(p.md), L=p.L, x=p.x, R={mo,L,x};
  if(mo===0){ const b=p.b, f=t=>t<0||t>b?0:12*t*t*(b-t)/Math.pow(b,4), F=t=>{ const u=clamp(t/b,0,1); return 4*u*u*u-3*u*u*u*u; };
    let lo=0, hi=1; for(let i=0;i<50;i++){ const m=(lo+hi)/2; (4*m*m*m-3*m*m*m*m<0.5)?lo=m:hi=m; }
    Object.assign(R,{b,f,F,lo:0,hi:b,mean:3*b/5,mode:2*b/3,med:lo*b,vr:b*b/25,P:F(x)}); }
  else if(mo===1){ const a=p.a, b=p.b>a?p.b:a+1, h=1/(b-a); Object.assign(R,{a,b,h,f:t=>t<a||t>b?0:h,F:t=>clamp((t-a)/(b-a),0,1),lo:0,hi:Math.max(b+1,x+0.5),mean:(a+b)/2,med:(a+b)/2,vr:(b-a)*(b-a)/12}); R.P=R.F(x); }
  else if(mo===2){ Object.assign(R,{f:t=>t<0?0:L*Math.exp(-L*t),F:t=>t<0?0:1-Math.exp(-L*t),lo:0,hi:Math.max(5/L,x*1.1,1),mean:1/L,med:Math.log(2)/L,mode:0,vr:1/(L*L)}); R.P=R.F(x); }
  else { const r=Math.floor(x), rmax=Math.max(12,Math.ceil(L+4*Math.sqrt(L)+2),r+2); R.r=r; R.rmax=rmax; R.pr=[]; let c=0; for(let k=0;k<=rmax;k++){ const v=po(L,k); R.pr.push(v); if(k<=r) c+=v; } R.P=c; R.pe=po(L,r); R.mean=L; R.vr=L;
    if(mo===4){ const n=Math.max(Math.round(p.n),Math.ceil(L)+1), q=L/n; R.n=n; R.p=q; R.br=[]; let cb=0; for(let k=0;k<=rmax;k++){ const v=bi(n,q,k); R.br.push(v); if(k<=r) cb+=v; } R.Pb=cb; R.Pn=Phi((r+0.5-L)/Math.sqrt(L)); R.vb=n*q*(1-q); } }
  return R; },
vals(p,r,e){ const mo=r.mo, f=v=>fmt(v,4);
  if(mo<3){ const a=[['E(X)',f(r.mean)],['Va⁠r(X)',f(r.vr)],[tx('v.med'),f(r.med)]]; if(mo===0) a.push([tx('v.mode'),f(r.mode)]); a.push(['P(X ≤ '+fmt(p.x)+')',f(r.P)]); return a; }
  const a=[['λ',fmt(p.L)],['E(X) = Va⁠r(X)',fmt(p.L)],['P(X = '+r.r+')',f(r.pe)],['P(X ≤ '+r.r+')',f(r.P)]];
  if(mo===4) a.push(['n, p',r.n+', '+fmt(r.p,4)],['B: P(X ≤ '+r.r+')',f(r.Pb)],['N: P(X ≤ '+r.r+'.5)',f(r.Pn)]); return a; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,e){ const mo=r.mo, x=fmt(p.x), P=v=>fmt(v,3), pc=v=>fmt(v*100,1)+' %', L=fmt(p.L), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(mo===0){ out.push(S('rain1',{b:fmt(r.b)}), S('rain2'), S('rain3',{x,P:P(r.P),pc:pc(r.P),mode:fmt(r.mode,2),med:fmt(r.med,2)}), S('rainTry')); return out; }
  if(mo===1){ out.push(S('bus1',{a:fmt(r.a),b:fmt(r.b)}), S('bus2',{w:fmt(r.b-r.a)}), S('bus3',{x,P:P(r.P),pc:pc(r.P),mean:fmt(r.mean,2)}), S('busTry')); return out; }
  if(mo===2){ out.push(S('call1',{L}), S('call2'), S('call3',{x,P:P(r.P),pc:pc(r.P),L,mean:fmt(r.mean,2)}), S('callTry')); return out; }
  out.push(mo===3?S('goals',{L,r:r.r}):S('fault',{n:r.n,p:fmt(r.p,3),L}));
  out.push(S('poisson'));
  out.push(mo===3?S('goalsC',{r:r.r,pe:P(r.pe),pc:pc(r.pe),P:P(r.P)}):S('faultC',{r:r.r,Pb:P(r.Pb),P:P(r.P),Pn:P(r.Pn)}));
  out.push(S('tryL'));
  return out; },
talk(p,r,e){ const f=v=>fmt(v,4), o={x:fmt(p.x),P:f(r.P),mean:f(r.mean),med:f(r.med),mode:f(r.mode),vr:f(r.vr),a:fmt(r.a),b:fmt(r.b),h:f(r.h),L:fmt(p.L),r:r.r,pe:f(r.pe),n:r.n,p:fmt(r.p,4),Pb:f(r.Pb),Pn:f(r.Pn),vb:f(r.vb)};
  return [tx('t1.'+MK[r.mo],o),tx('t2.'+MK[r.mo],o),tx('t3'),tx('t4.'+e.id)]; },
draw(c,W,H,p,r,t,e){
  sky(c,W,H); c.save(); const fin=t>=999, mo=r.mo, x0=60, x1=600, y0=70, y1=470;
  label(c,{rain:'🌧️',bus:'🚌',calls:'📞',goals:'⚽',factory:'🏭'}[e.id]+' '+tx('c.m.'+MK[mo]),220,30,THEME.gold,17);
  c.fillStyle=THEME.panel; c.fillRect(x0,y0,x1-x0,y1-y0);
  if(mo<3){ const XL=r.lo, XR=r.hi; let ym=0; for(let i=0;i<=200;i++) ym=Math.max(ym,r.f(XL+(XR-XL)*i/200)); ym*=1.2;
    const X=v=>x0+(v-XL)/(XR-XL)*(x1-x0), Y=v=>y1-v/ym*(y1-y0); const xs=fin?p.x:XL+(Math.min(p.x,XR)-XL)*clamp((t%6)/4,0,1);
    c.fillStyle='rgba(57,208,255,0.3)'; c.beginPath(); c.moveTo(X(XL),Y(0)); for(let i=0;i<=200;i++){ const v=XL+(Math.min(xs,XR)-XL)*i/200; c.lineTo(X(v),Y(r.f(v))); } c.lineTo(X(Math.min(xs,XR)),Y(0)); c.closePath(); c.fill();
    c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=300;i++){ const v=XL+(XR-XL)*i/300; i?c.lineTo(X(v),Y(r.f(v))):c.moveTo(X(v),Y(r.f(v))); } c.stroke();
    const mk=[[r.med,THEME.gold,tx('c.med')],[r.mean,THEME.good,'E(X)']]; if(mo===0) mk.push([r.mode,THEME.force,tx('c.mode')]);
    mk.forEach(([v,col,s],i)=>{ c.setLineDash([6,5]); c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(X(v),y1); c.lineTo(X(v),y0+20); c.stroke(); c.setLineDash([]); label(c,s,clamp(X(v),x0+30,x1-30),y0+14+i*24,col,13); });
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; for(let i=0;i<=5;i++){ const v=XL+(XR-XL)*i/5; c.fillText(fmt(v,2),X(v),y1+16); }
    label(c,'P(X ≤ '+fmt(p.x)+') = '+fmt(r.P,4),X(Math.min(xs,XR)),y1-30,THEME.vel,15);
    // cdf panel
    const cx0=650, cx1=930, cy0=300, cy1=470; c.fillStyle=THEME.panel; c.fillRect(cx0,cy0,cx1-cx0,cy1-cy0); const CX=v=>cx0+(v-XL)/(XR-XL)*(cx1-cx0), CY=v=>cy1-v*(cy1-cy0-10);
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let i=0;i<=120;i++){ const v=XL+(XR-XL)*i/120; i?c.lineTo(CX(v),CY(r.F(v))):c.moveTo(CX(v),CY(r.F(v))); } c.stroke();
    c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.beginPath(); c.moveTo(cx0,CY(0.5)); c.lineTo(cx1,CY(0.5)); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(CX(Math.min(xs,XR)),CY(r.F(xs)),6,0,7); c.fill(); label(c,'F(x)',cx0+40,cy0+16,THEME.gold,13); label(c,'0.5',cx1-20,CY(0.5)-12,THEME.muted,12);
    const L=mo===0?[`f(x) = 12x²(${fmt(r.b)} − x) ÷ ${fmt(r.b)}⁴`,`F(x) = 4u³ − 3u⁴,  u = x ÷ ${fmt(r.b)}`,`E(X) = 3b ÷ 5 = ${fmt(r.mean,3)}`,`${tx('c.mode')} = 2b ÷ 3 = ${fmt(r.mode,3)}`,`F(m) = 0.5 ⇒ m = ${fmt(r.med,3)}`]
      :mo===1?[`f(x) = 1 ÷ (${fmt(r.b)} − ${fmt(r.a)}) = ${fmt(r.h,4)}`,`E(X) = (a + b) ÷ 2 = ${fmt(r.mean,3)}`,`Va⁠r(X) = (b − a)² ÷ 12 = ${fmt(r.vr,3)}`]
      :[`f(x) = λe^(−λx) = ${fmt(p.L)}e^(−${fmt(p.L)}x)`,`F(x) = 1 − e^(−λx)`,`E(X) = 1 ÷ λ = ${fmt(r.mean,3)}`,`${tx('c.med')} = ln 2 ÷ λ = ${fmt(r.med,3)}`];
    readout(c,L,630,60);
  } else { const n=r.rmax+1, bw=(x1-x0)/n, ym=Math.max(...r.pr,...(r.br||[0]))*1.2, Y=v=>y1-v/ym*(y1-y0), grow=fin?1:clamp((t%6)/3,0,1);
    for(let k=0;k<n;k++){ const xx=x0+k*bw; c.fillStyle=k<=r.r?THEME.vel:THEME.muted; c.globalAlpha=k===r.r?1:0.75;
      if(mo===4){ c.fillRect(xx+bw*0.1,Y(r.pr[k]*grow),bw*0.38,y1-Y(r.pr[k]*grow)); c.fillStyle=THEME.fric; c.fillRect(xx+bw*0.52,Y(r.br[k]*grow),bw*0.38,y1-Y(r.br[k]*grow)); }
      else c.fillRect(xx+bw*0.15,Y(r.pr[k]*grow),bw*0.7,y1-Y(r.pr[k]*grow)); c.globalAlpha=1;
      if(n<=26||k%2===0){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(String(k),xx+bw/2,y1+16); } }
    if(mo===4&&p.L>=4){ const s=Math.sqrt(p.L); c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); for(let i=0;i<=200;i++){ const v=-0.5+(n)*i/200, d=Math.exp(-(v-p.L)*(v-p.L)/(2*p.L))/(s*Math.sqrt(2*Math.PI)); i?c.lineTo(x0+(v+0.5)*bw,Y(d)):c.moveTo(x0+(v+0.5)*bw,Y(d)); } c.stroke(); }
    c.strokeStyle=THEME.good; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(x0+(p.L+0.5)*bw,y1); c.lineTo(x0+(p.L+0.5)*bw,y0+10); c.stroke(); c.setLineDash([]); label(c,'λ = '+fmt(p.L),clamp(x0+(p.L+0.5)*bw,x0+40,x1-40),y0+14,THEME.good,13);
    if(mo===4){ label(c,'▮ Po('+fmt(p.L)+')',x0+90,y1+40,THEME.vel,13); label(c,'▮ B('+r.n+', '+fmt(r.p,3)+')',x0+260,y1+40,THEME.fric,13); if(p.L>=4) label(c,'— N('+fmt(p.L)+', '+fmt(p.L)+')',x0+430,y1+40,THEME.good,13); }
    const L=[`P(X = r) = e^(−λ) λʳ ÷ r!`,`P(X = ${r.r}) = ${fmt(r.pe,4)}`,`P(X ≤ ${r.r}) = ${fmt(r.P,4)}`,`E(X) = Va⁠r(X) = ${fmt(p.L)}`];
    if(mo===4) L.push(`B(${r.n}, ${fmt(r.p,4)}): P(X ≤ ${r.r}) = ${fmt(r.Pb,4)}`,`N: P(X < ${r.r}.5) = ${fmt(r.Pn,4)}`);
    readout(c,L,630,60); }
  c.restore(); },
problems(p,r,e){ const mo=r.mo, f=v=>fmt(v,4); let cur;
  if(mo===0) cur={from:true,q:tx('q1.pdf',{b:fmt(r.b),x:fmt(p.x)}),steps:[`F(x) = 4(x ÷ ${fmt(r.b)})³ − 3(x ÷ ${fmt(r.b)})⁴`,`F(${fmt(p.x)}) = ${f(r.P)}`,`E(X) = ${f(r.mean)},  ${tx('c.mode')} = ${f(r.mode)},  ${tx('c.med')} = ${f(r.med)}`],ans:f(r.P)};
  else if(mo===1) cur={from:true,q:tx('q1.rect',{a:fmt(r.a),b:fmt(r.b),x:fmt(p.x)}),steps:[`f(x) = 1 ÷ ${fmt(r.b-r.a)}`,`P(X ≤ ${fmt(p.x)}) = (${fmt(p.x)} − ${fmt(r.a)}) ÷ ${fmt(r.b-r.a)} = ${f(r.P)}`,`E(X) = ${f(r.mean)},  Va⁠r(X) = ${f(r.vr)}`],ans:f(r.P)};
  else if(mo===2) cur={from:true,q:tx('q1.exp',{L:fmt(p.L),x:fmt(p.x)}),steps:[`P(X ≤ ${fmt(p.x)}) = 1 − e^(−${fmt(p.L)} × ${fmt(p.x)}) = ${f(r.P)}`,`${tx('c.med')} = ln 2 ÷ ${fmt(p.L)} = ${f(r.med)}`],ans:`${f(r.P)}; ${f(r.med)}`};
  else if(mo===3) cur={from:true,q:tx('q1.pois',{L:fmt(p.L),r:r.r}),steps:[`P(X = ${r.r}) = e^(−${fmt(p.L)}) × ${fmt(p.L)}^${r.r} ÷ ${r.r}! = ${f(r.pe)}`,`P(X ≤ ${r.r}) = ${f(r.P)}`],ans:`${f(r.pe)}; ${f(r.P)}`};
  else cur={from:true,q:tx('q1.apx',{n:r.n,p:fmt(r.p,4),r:r.r}),steps:[`λ = np = ${r.n} × ${fmt(r.p,4)} = ${fmt(p.L)}`,`Po: P(X ≤ ${r.r}) = ${f(r.P)}`,`B: ${f(r.Pb)}`],ans:f(r.P)};
  const a2=pick([0,2,5]), w2=pick([10,20]), c2=a2+pick([1,2,3]), d2=c2+pick([2,4,5]);
  const q2={q:tx('q2',{a:a2,b:a2+w2,c:c2,d:d2}),steps:[`f(x) = 1 ÷ ${w2}`,`P = (${d2} − ${c2}) ÷ ${w2} = ${fmt((d2-c2)/w2,4)}`],ans:fmt((d2-c2)/w2,4)};
  const L3=pick([0.2,0.25,0.5]), t3=pick([2,4,6]);
  const q3={q:tx('q3',{L:L3,t:t3}),steps:[`P(X > ${t3}) = e^(−${L3} × ${t3})`,`= ${fmt(Math.exp(-L3*t3),4)}`],ans:fmt(Math.exp(-L3*t3),4)};
  const L4=pick([1.5,2,3.5]), r4=pick([0,2,3]);
  const q4={q:tx('q4',{L:L4,r:r4}),steps:[`P(X = ${r4}) = e^(−${L4}) × ${L4}^${r4} ÷ ${r4}!`,`= ${fmt(po(L4,r4),4)}`],ans:fmt(po(L4,r4),4)};
  const n5=pick([200,500]), p5=pick([0.01,0.005]), L5=n5*p5;
  const q5={q:tx('q5',{n:n5,p:p5}),steps:[`λ = ${n5} × ${p5} = ${fmt(L5)}`,`P(X = 0) = e^(−${fmt(L5)}) = ${fmt(Math.exp(-L5),4)}`],ans:fmt(Math.exp(-L5),4)};
  const c6=pick([2,4,5]);
  const q6={q:tx('q6',{c:c6}),steps:[`∫₀^${c6} kx dx = k × ${c6}² ÷ 2 = 1 ⇒ k = ${fmt(2/(c6*c6),4)}`,`F(m) = m² ÷ ${c6*c6} = 0.5 ⇒ m = ${c6} ÷ √2 = ${fmt(c6/Math.SQRT2,4)}`],ans:`k = ${fmt(2/(c6*c6),4)}, m = ${fmt(c6/Math.SQRT2,4)}`};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), used=v=>nums.forEach(u=>{ if(Math.abs(u.v-v)<1e-9) u.kind='used'; });
  let m=raw.match(/(?:λ|lambda)\s*=\s*(\d+(?:\.\d+)?)/); if(m){ setP('L',+m[1],'λ = '+m[1]); used(+m[1]); }
  m=raw.match(/u\s*\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*\)/); if(m){ setP('a',+m[1],'a = '+m[1]); setP('b',+m[2],'b = '+m[2]); used(+m[1]); used(+m[2]); }
  m=raw.match(/\bb\s*=\s*(\d+(?:\.\d+)?)/); if(m){ setP('b',+m[1],'b = '+m[1]); used(+m[1]); }
  m=raw.match(/\bx\s*=\s*(\d+(?:\.\d+)?)/)||raw.match(/x\s*[≤<]=?\s*(\d+(?:\.\d+)?)/)||raw.match(/\br\s*=\s*(\d+)/); if(m){ setP('x',+m[1],'x = '+m[1]); used(+m[1]); }
  m=raw.match(/\bn\s*=\s*(\d+)/); const n=m?+m[1]:0; if(m){ setP('n',n,'n = '+n); used(n); }
  m=raw.match(/(\d+(?:\.\d+)?)\s*%/); if(m&&n){ const L=n*(+m[1])/100; setP('L',L,'λ = np = '+fmt(L)); used(+m[1]); }
  nums.forEach(u=>{ if(!u.kind) u.kind='used'; }); },
tests:[
  ["en","probability density function for daily rainfall, b = 10, x = 6: median and mode","rain",{"md":MD[0],"b":10,"x":6}],
  ["en","rectangular distribution: waiting for a bus that comes every 12 minutes, U(0, 12), x = 5","bus",{"md":MD[1],"a":0,"b":12,"x":5}],
  ["en","exponential distribution of time between calls at a helpline, λ = 0.5, x = 3","calls",{"md":MD[2],"L":0.5,"x":3}],
  ["en","poisson distribution of goals in a football match, λ = 2.5, P(X ≤ 3)","goals",{"md":MD[3],"L":2.5,"x":3}],
  ["en","poisson approximation to the binomial: factory items, n = 100, 3% defective, x = 2","factory",{"md":MD[4],"n":100,"L":3,"x":2}],
  ["es","distribución de poisson: goles en un partido de fútbol, λ = 1.8, x = 2","goals",{"md":MD[3],"L":1.8,"x":2}],
  ["es","distribución uniforme: esperar el autobús, U(0, 15), x = 6","bus",{"md":MD[1],"a":0,"b":15,"x":6}],
  ["hi","प्वासों बंटन: फ़ुटबॉल मैच में गोल, λ = 3, x = 4","goals",{"md":MD[3],"L":3,"x":4}],
  ["hi","चरघातांकी बंटन: हेल्पलाइन पर कॉल के बीच समय, λ = 0.4, x = 5","calls",{"md":MD[2],"L":0.4,"x":5}],
  ["te","పాయిజాన్ ఉజ్జాయింపు: కర్మాగారంలో లోపభూయిష్ట వస్తువులు, n = 200, 2%, x = 3","factory",{"md":MD[4],"n":200,"L":4,"x":3}],
  ["te","సంభావ్యతా సాంద్రతా ప్రమేయం: రోజువారీ వర్షపాతం, b = 8, x = 4","rain",{"md":MD[0],"b":8,"x":4}],
  ["ta","சீரான பரவல்: பேருந்துக்குக் காத்திருத்தல், U(0, 10), x = 4","bus",{"md":MD[1],"a":0,"b":10,"x":4}],
  ["ta","பாய்சான் பரவல்: கால்பந்துப் போட்டியில் கோல்கள், λ = 2, x = 1","goals",{"md":MD[3],"L":2,"x":1}],
  ["kn","ಘಾತೀಯ ವಿತರಣೆ: ಸಹಾಯವಾಣಿ ಕರೆಗಳ ನಡುವಿನ ಸಮಯ, λ = 1, x = 2","calls",{"md":MD[2],"L":1,"x":2}],
  ["kn","ಸಂಭವನೀಯತಾ ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನ: ದೈನಿಕ ಮಳೆ, b = 12, x = 7","rain",{"md":MD[0],"b":12,"x":7}]
],
i18n:{
 en:{
  "sw.rain1":"Daily rainfall can be any amount from 0 to {b} mm, with a curve showing which amounts are common.","sw.rain2":"For a measured (continuous) quantity, chance = <b>area under the curve</b>. The whole area is 1 (100 %).","sw.rain3":"Chance of at most {x} mm = shaded area = <b>{P}</b> ({pc}). The most likely amount (peak) is {mode} mm; the middle value (median) is {med} mm.","sw.rainTry":"Try it: move x and watch the shaded area and the S-shaped total curve climb toward 1.","sw.bus1":"You arrive at a bus stop at a random time, so your wait is anywhere from {a} to {b} minutes.","sw.bus2":"Every wait is equally likely: the curve is a flat <b>rectangle</b>, {w} wide and 1 ÷ {w} high (area 1).","sw.bus3":"Chance of waiting at most {x} min = width × height = <b>{P}</b> ({pc}). The average wait is {mean} min.","sw.busTry":"Try it: move x and watch the shaded part of the rectangle grow.","sw.call1":"Calls arrive at a helpline at random, about {L} each minute on average.","sw.call2":"Waiting times follow an <b>exponential</b> curve: short waits are common, long ones rare. Chance of waiting at most x = 1 − e^(−rate × x).","sw.call3":"Chance the next call comes within {x} min = <b>{P}</b> ({pc}). Average wait: 1 ÷ {L} = {mean} min.","sw.callTry":"Try it: raise the rate λ and watch the curve get steeper.","sw.goals":"A team scores {L} goals per match on average. How likely are exactly {r}?","sw.fault":"A machine makes {n} items; each has a small chance ({p}) of a fault, so about {L} faulty on average.","sw.poisson":"Counts of random, independent events follow the <b>Poisson</b> rule: chance of exactly r = e^(−λ) × λʳ ÷ r!, where λ is the average.","sw.goalsC":"Exactly {r}: <b>{pe}</b> ({pc}). At most {r}: {P}.","sw.faultC":"At most {r} faulty: exact (binomial) {Pb}, Poisson shortcut {P}, bell-curve shortcut {Pn}. The shortcuts are close when n is large and faults are rare.","sw.tryL":"Try it: change λ and watch the tallest bar move to about λ.",
  "name":"Continuous Random Variables, Exponential and Poisson Distributions",
  "fsub":"for a continuous X, probability is area under the pdf; the cdf F(x) = P(X ≤ x) climbs from 0 to 1",
  "idea":"A continuous random variable takes any value in a range; its probability density function f(x) ≥ 0 has total area 1, and P(a < X < b) is the area between a and b. The cdf F(x) = P(X ≤ x) gives the median where F(m) = 0.5; the mode is where f is highest. The rectangular (uniform) and exponential distributions are simple continuous models; the Poisson distribution counts random events, with mean = variance = λ.",
  "p.md":"distribution","p.L":"rate λ","p.a":"lower end a","p.b":"upper end b","p.x":"value x (or r)","p.n":"trials n",
  "ex.rain":"🌧️ Daily rainfall (a pdf: median and mode)","ex.bus":"🚌 Waiting for a bus (rectangular)","ex.calls":"📞 Time between calls at a helpline (exponential)","ex.goals":"⚽ Goals in a football match (Poisson)","ex.factory":"🏭 Defective items: binomial ≈ Poisson",
  "v.med":"median","v.mode":"mode",
  "c.m.pdf":"probability density function","c.m.rect":"rectangular distribution","c.m.exp":"exponential distribution","c.m.pois":"Poisson distribution","c.m.apx":"Poisson approximation","c.med":"median","c.mode":"mode",
  "t1.pdf":"P(X ≤ {x}) = {P} is the shaded area. E(X) = {mean}, Va⁠r(X) = {vr}; the mode {mode} is the peak and the median {med} splits the area in half.",
  "t2.pdf":"For any pdf: f(x) ≥ 0, ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx, and F′(x) = f(x). Also E(aX + b) = aE(X) + b and Va⁠r(aX + b) = a²Va⁠r(X).",
  "t1.rect":"X ~ U({a}, {b}) has constant height {h}. P(X ≤ {x}) = {P}; mean = median = {mean}, variance (b − a)² ÷ 12 = {vr}.",
  "t2.rect":"Every interval of the same length inside [a, b] is equally likely, so probabilities are just lengths × height.",
  "t1.exp":"With λ = {L}, P(X ≤ {x}) = 1 − e^(−λx) = {P}. Mean waiting time 1 ÷ λ = {mean}, median ln 2 ÷ λ = {med}.",
  "t2.exp":"The exponential is memoryless: having waited already does not change the chance of waiting longer. It models the time between Poisson events.",
  "t1.pois":"Po({L}): P(X = {r}) = {pe} and P(X ≤ {r}) = {P}. The mean and the variance are both {L}.",
  "t2.pois":"Poisson fits counts of events that happen singly, independently and at a constant average rate λ per interval. Rates add: Po(λ) + Po(μ) = Po(λ + μ).",
  "t1.apx":"B({n}, {p}) gives P(X ≤ {r}) = {Pb}; the Poisson Po({L}) gives {P}. With continuity correction, N({L}, {L}) gives {Pn}.",
  "t2.apx":"Use Po(np) for B(n, p) when n is large and p small (np ≤ 10 or so). For large λ, Po(λ) ≈ N(λ, λ) with a continuity correction.",
  "t3":"Ask: is this quantity measured (continuous) or counted (discrete)? Which model fits, and what assumption could fail?",
  "t4.rain":"Hydrologists fit pdfs to rainfall records to plan drains and reservoirs for heavy-rain days.",
  "t4.bus":"If buses come every few minutes and you arrive at a random time, your wait is rectangular: on average half the gap.",
  "t4.calls":"Call centres and hospital emergency rooms model gaps between arrivals with the exponential distribution to plan staff.",
  "t4.goals":"Sports analysts model goals per match with a Poisson distribution to compare teams' attacking strength.",
  "t4.factory":"Quality-control engineers use the Poisson approximation to estimate how many faulty items a large batch will have.",
  "q1.pdf":"On the board: f(x) = 12x²({b} − x) ÷ {b}⁴ for 0 ≤ x ≤ {b}. Find P(X ≤ {x}), the mean, the mode and the median.",
  "q1.rect":"On the board: X ~ U({a}, {b}). Find P(X ≤ {x}), E(X) and Va⁠r(X).",
  "q1.exp":"On the board: X ~ Ex⁠p({L}). Find P(X ≤ {x}) and the median.",
  "q1.pois":"On the board: X ~ Po({L}). Find P(X = {r}) and P(X ≤ {r}).",
  "q1.apx":"On the board: X ~ B({n}, {p}). Use a Poisson approximation to estimate P(X ≤ {r}).",
  "q2":"X ~ U({a}, {b}). Find P({c} < X < {d}).",
  "q3":"Gaps between arrivals follow Ex⁠p({L}) (per minute). Find the probability of waiting more than {t} minutes.",
  "q4":"Emails arrive at an average rate of {L} per hour. Find P(exactly {r} emails in an hour).",
  "q5":"An item is faulty with probability {p}. In a batch of {n}, use a Poisson approximation to find P(no faulty items).",
  "q6":"f(x) = kx for 0 ≤ x ≤ {c} and 0 otherwise. Find k and the median."
 },
 es:{
  "sw.rain1":"La lluvia de un día puede ser cualquier cantidad de 0 a {b} mm, con una curva que muestra qué cantidades son frecuentes.","sw.rain2":"Para una cantidad medida (continua), probabilidad = <b>área bajo la curva</b>. El área total es 1 (100 %).","sw.rain3":"Probabilidad de como mucho {x} mm = área sombreada = <b>{P}</b> ({pc}). La cantidad más probable (pico) es {mode} mm; el valor del medio (mediana) es {med} mm.","sw.rainTry":"Pruébalo: mueve x y mira cómo el área sombreada y la curva total en forma de S suben hacia 1.","sw.bus1":"Llegas a una parada de autobús en un momento al azar, así que tu espera puede ser cualquiera entre {a} y {b} minutos.","sw.bus2":"Todas las esperas son igual de probables: la curva es un <b>rectángulo</b> plano, de {w} de ancho y 1 ÷ {w} de alto (área 1).","sw.bus3":"Probabilidad de esperar como mucho {x} min = ancho × alto = <b>{P}</b> ({pc}). La espera media es {mean} min.","sw.busTry":"Pruébalo: mueve x y mira cómo crece la parte sombreada del rectángulo.","sw.call1":"Las llamadas llegan a una línea de ayuda al azar, unas {L} por minuto de media.","sw.call2":"Los tiempos de espera siguen una curva <b>exponencial</b>: las esperas cortas son frecuentes y las largas raras. Probabilidad de esperar como mucho x = 1 − e^(−tasa × x).","sw.call3":"Probabilidad de que la siguiente llamada llegue en {x} min o menos = <b>{P}</b> ({pc}). Espera media: 1 ÷ {L} = {mean} min.","sw.callTry":"Pruébalo: sube la tasa λ y mira cómo la curva se hace más empinada.","sw.goals":"Un equipo marca de media {L} goles por partido. ¿Qué probabilidad hay de exactamente {r}?","sw.fault":"Una máquina fabrica {n} piezas; cada una tiene una pequeña probabilidad ({p}) de salir defectuosa, así que de media unas {L} defectuosas.","sw.poisson":"Los recuentos de sucesos aleatorios e independientes siguen la regla de <b>Poisson</b>: probabilidad de exactamente r = e^(−λ) × λʳ ÷ r!, donde λ es la media.","sw.goalsC":"Exactamente {r}: <b>{pe}</b> ({pc}). Como mucho {r}: {P}.","sw.faultC":"Como mucho {r} defectuosas: exacto (binomial) {Pb}, atajo de Poisson {P}, atajo de la campana {Pn}. Los atajos se acercan cuando n es grande y los defectos son raros.","sw.tryL":"Pruébalo: cambia λ y mira cómo la barra más alta se mueve hasta cerca de λ.",
  "name":"Variables aleatorias continuas, distribuciones exponencial y de Poisson",
  "fsub":"para una X continua, la probabilidad es el área bajo la función de densidad; la función de distribución F(x) = P(X ≤ x) sube de 0 a 1",
  "idea":"Una variable aleatoria continua toma cualquier valor de un intervalo; su función de densidad f(x) ≥ 0 tiene área total 1, y P(a < X < b) es el área entre a y b. La función de distribución F(x) = P(X ≤ x) da la mediana donde F(m) = 0.5; la moda es donde f es máxima. Las distribuciones rectangular (uniforme) y exponencial son modelos continuos sencillos; la de Poisson cuenta sucesos aleatorios, con media = varianza = λ.",
  "p.md":"distribución","p.L":"tasa λ","p.a":"extremo inferior a","p.b":"extremo superior b","p.x":"valor x (o r)","p.n":"ensayos n",
  "ex.rain":"🌧️ Lluvia diaria (densidad: mediana y moda)","ex.bus":"🚌 Esperar el autobús (rectangular)","ex.calls":"📞 Tiempo entre llamadas a una línea de ayuda (exponencial)","ex.goals":"⚽ Goles en un partido de fútbol (Poisson)","ex.factory":"🏭 Piezas defectuosas: binomial ≈ Poisson",
  "v.med":"mediana","v.mode":"moda",
  "c.m.pdf":"función de densidad","c.m.rect":"distribución rectangular","c.m.exp":"distribución exponencial","c.m.pois":"distribución de Poisson","c.m.apx":"aproximación de Poisson","c.med":"mediana","c.mode":"moda",
  "t1.pdf":"P(X ≤ {x}) = {P} es el área sombreada. E(X) = {mean}, Va⁠r(X) = {vr}; la moda {mode} es el pico y la mediana {med} divide el área a la mitad.",
  "t2.pdf":"Para toda densidad: f(x) ≥ 0, ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx y F′(x) = f(x). Además E(aX + b) = aE(X) + b y Va⁠r(aX + b) = a²Va⁠r(X).",
  "t1.rect":"X ~ U({a}, {b}) tiene altura constante {h}. P(X ≤ {x}) = {P}; media = mediana = {mean}, varianza (b − a)² ÷ 12 = {vr}.",
  "t2.rect":"Todos los intervalos de igual longitud dentro de [a, b] son igual de probables, así que las probabilidades son longitud × altura.",
  "t1.exp":"Con λ = {L}, P(X ≤ {x}) = 1 − e^(−λx) = {P}. Espera media 1 ÷ λ = {mean}, mediana ln 2 ÷ λ = {med}.",
  "t2.exp":"La exponencial no tiene memoria: haber esperado ya no cambia la probabilidad de esperar más. Modela el tiempo entre sucesos de Poisson.",
  "t1.pois":"Po({L}): P(X = {r}) = {pe} y P(X ≤ {r}) = {P}. La media y la varianza valen ambas {L}.",
  "t2.pois":"Poisson sirve para contar sucesos que ocurren de uno en uno, de forma independiente y a una tasa media constante λ por intervalo. Las tasas se suman: Po(λ) + Po(μ) = Po(λ + μ).",
  "t1.apx":"B({n}, {p}) da P(X ≤ {r}) = {Pb}; la Poisson Po({L}) da {P}. Con corrección por continuidad, N({L}, {L}) da {Pn}.",
  "t2.apx":"Usa Po(np) para B(n, p) cuando n es grande y p pequeño (np ≤ 10 aprox.). Para λ grande, Po(λ) ≈ N(λ, λ) con corrección por continuidad.",
  "t3":"Pregunta: ¿esta cantidad se mide (continua) o se cuenta (discreta)? ¿Qué modelo encaja y qué supuesto podría fallar?",
  "t4.rain":"Los hidrólogos ajustan densidades a registros de lluvia para diseñar desagües y embalses para días de lluvia intensa.",
  "t4.bus":"Si los autobuses pasan cada pocos minutos y llegas en un momento al azar, tu espera es rectangular: en promedio, la mitad del intervalo.",
  "t4.calls":"Los centros de llamadas y las urgencias modelan el tiempo entre llegadas con la exponencial para organizar el personal.",
  "t4.goals":"Los analistas deportivos modelan los goles por partido con una Poisson para comparar la fuerza ofensiva de los equipos.",
  "t4.factory":"Los ingenieros de control de calidad usan la aproximación de Poisson para estimar cuántas piezas defectuosas tendrá un lote grande.",
  "q1.pdf":"En la pizarra: f(x) = 12x²({b} − x) ÷ {b}⁴ para 0 ≤ x ≤ {b}. Halla P(X ≤ {x}), la media, la moda y la mediana.",
  "q1.rect":"En la pizarra: X ~ U({a}, {b}). Halla P(X ≤ {x}), E(X) y Va⁠r(X).",
  "q1.exp":"En la pizarra: X ~ Ex⁠p({L}). Halla P(X ≤ {x}) y la mediana.",
  "q1.pois":"En la pizarra: X ~ Po({L}). Halla P(X = {r}) y P(X ≤ {r}).",
  "q1.apx":"En la pizarra: X ~ B({n}, {p}). Usa una aproximación de Poisson para estimar P(X ≤ {r}).",
  "q2":"X ~ U({a}, {b}). Halla P({c} < X < {d}).",
  "q3":"El tiempo entre llegadas sigue Ex⁠p({L}) (por minuto). Halla la probabilidad de esperar más de {t} minutos.",
  "q4":"Llegan correos a una tasa media de {L} por hora. Halla P(exactamente {r} correos en una hora).",
  "q5":"Una pieza es defectuosa con probabilidad {p}. En un lote de {n}, usa una aproximación de Poisson para hallar P(ninguna defectuosa).",
  "q6":"f(x) = kx para 0 ≤ x ≤ {c} y 0 en otro caso. Halla k y la mediana."
 },
 hi:{
  "sw.rain1":"एक दिन की बारिश 0 से {b} mm तक कितनी भी हो सकती है; एक वक्र दिखाता है कि कौन-सी मात्राएँ आम हैं।","sw.rain2":"मापी जाने वाली (संतत) राशि के लिए प्रायिकता = <b>वक्र के नीचे का क्षेत्रफल</b>। पूरा क्षेत्रफल 1 (100 %) है।","sw.rain3":"अधिकतम {x} mm की प्रायिकता = छायांकित क्षेत्रफल = <b>{P}</b> ({pc})। सबसे संभावित मात्रा (शिखर) {mode} mm है; बीच का मान (माध्यिका) {med} mm है।","sw.rainTry":"करके देखिए: x खिसकाइए और छायांकित क्षेत्रफल व S-आकार के कुल वक्र को 1 की ओर चढ़ते देखिए।","sw.bus1":"आप किसी भी समय बस स्टॉप पर पहुँचते हैं, इसलिए आपका इंतज़ार {a} से {b} मिनट के बीच कुछ भी हो सकता है।","sw.bus2":"हर इंतज़ार बराबर संभावित है: वक्र एक सपाट <b>आयत</b> है, चौड़ाई {w} और ऊँचाई 1 ÷ {w} (क्षेत्रफल 1)।","sw.bus3":"अधिकतम {x} मिनट इंतज़ार की प्रायिकता = चौड़ाई × ऊँचाई = <b>{P}</b> ({pc})। औसत इंतज़ार {mean} मिनट है।","sw.busTry":"करके देखिए: x खिसकाइए और आयत के छायांकित भाग को बढ़ते देखिए।","sw.call1":"एक हेल्पलाइन पर कॉल यादृच्छिक रूप से आती हैं, औसतन हर मिनट लगभग {L}।","sw.call2":"इंतज़ार का समय <b>चरघातांकी</b> वक्र पर चलता है: छोटे इंतज़ार आम हैं, लंबे दुर्लभ। अधिकतम x इंतज़ार की प्रायिकता = 1 − e^(−दर × x)।","sw.call3":"अगली कॉल {x} मिनट के भीतर आने की प्रायिकता = <b>{P}</b> ({pc})। औसत इंतज़ार: 1 ÷ {L} = {mean} मिनट।","sw.callTry":"करके देखिए: दर λ बढ़ाइए और वक्र को और खड़ा होते देखिए।","sw.goals":"एक टीम औसतन हर मैच में {L} गोल करती है। ठीक {r} गोल की प्रायिकता कितनी है?","sw.fault":"एक मशीन {n} वस्तुएँ बनाती है; हर एक में ख़राबी की थोड़ी प्रायिकता ({p}) है, इसलिए औसतन लगभग {L} ख़राब।","sw.poisson":"यादृच्छिक, स्वतंत्र घटनाओं की गिनती <b>प्वासों</b> नियम पर चलती है: ठीक r की प्रायिकता = e^(−λ) × λʳ ÷ r!, जहाँ λ औसत है।","sw.goalsC":"ठीक {r}: <b>{pe}</b> ({pc})। अधिकतम {r}: {P}।","sw.faultC":"अधिकतम {r} ख़राब: सटीक (द्विपद) {Pb}, प्वासों वाला छोटा रास्ता {P}, घंटी-वक्र वाला छोटा रास्ता {Pn}। जब n बड़ा हो और ख़राबी दुर्लभ हो, तो छोटे रास्ते पास-पास आते हैं।","sw.tryL":"करके देखिए: λ बदलिए और सबसे ऊँची पट्टी को लगभग λ तक खिसकते देखिए।",
  "name":"संतत यादृच्छिक चर, चरघातांकी और प्वासों बंटन",
  "fsub":"संतत X के लिए प्रायिकता घनत्व फलन के नीचे का क्षेत्रफल प्रायिकता है; संचयी बंटन फलन F(x) = P(X ≤ x) 0 से 1 तक बढ़ता है",
  "idea":"संतत यादृच्छिक चर किसी परिसर में कोई भी मान ले सकता है; उसका प्रायिकता घनत्व फलन f(x) ≥ 0 है, कुल क्षेत्रफल 1 है, और P(a < X < b), a और b के बीच का क्षेत्रफल है। संचयी फलन F(x) = P(X ≤ x) से माध्यिका मिलती है जहाँ F(m) = 0.5; बहुलक वहाँ है जहाँ f सबसे ऊँचा हो। आयताकार (एकसमान) और चरघातांकी बंटन सरल संतत मॉडल हैं; प्वासों बंटन यादृच्छिक घटनाएँ गिनता है, माध्य = प्रसरण = λ।",
  "p.md":"बंटन","p.L":"दर λ","p.a":"निम्न सिरा a","p.b":"ऊपरी सिरा b","p.x":"मान x (या r)","p.n":"प्रयास n",
  "ex.rain":"🌧️ दैनिक वर्षा (घनत्व फलन: माध्यिका और बहुलक)","ex.bus":"🚌 बस की प्रतीक्षा (आयताकार)","ex.calls":"📞 हेल्पलाइन पर कॉल के बीच समय (चरघातांकी)","ex.goals":"⚽ फ़ुटबॉल मैच में गोल (प्वासों)","ex.factory":"🏭 दोषपूर्ण वस्तुएँ: द्विपद ≈ प्वासों",
  "v.med":"माध्यिका","v.mode":"बहुलक",
  "c.m.pdf":"प्रायिकता घनत्व फलन","c.m.rect":"आयताकार बंटन","c.m.exp":"चरघातांकी बंटन","c.m.pois":"प्वासों बंटन","c.m.apx":"प्वासों सन्निकटन","c.med":"माध्यिका","c.mode":"बहुलक",
  "t1.pdf":"P(X ≤ {x}) = {P} छायांकित क्षेत्रफल है। E(X) = {mean}, Va⁠r(X) = {vr}; बहुलक {mode} शिखर है और माध्यिका {med} क्षेत्रफल को आधा बाँटती है।",
  "t2.pdf":"हर घनत्व फलन के लिए: f(x) ≥ 0, ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx, और F′(x) = f(x)। साथ ही E(aX + b) = aE(X) + b और Va⁠r(aX + b) = a²Va⁠r(X)।",
  "t1.rect":"X ~ U({a}, {b}) की ऊँचाई स्थिर {h} है। P(X ≤ {x}) = {P}; माध्य = माध्यिका = {mean}, प्रसरण (b − a)² ÷ 12 = {vr}।",
  "t2.rect":"[a, b] के भीतर समान लंबाई का हर अंतराल समान रूप से संभावित है, इसलिए प्रायिकता = लंबाई × ऊँचाई।",
  "t1.exp":"λ = {L} पर P(X ≤ {x}) = 1 − e^(−λx) = {P}। औसत प्रतीक्षा 1 ÷ λ = {mean}, माध्यिका ln 2 ÷ λ = {med}।",
  "t2.exp":"चरघातांकी बंटन स्मृतिहीन है: पहले की प्रतीक्षा आगे और प्रतीक्षा की प्रायिकता नहीं बदलती। यह प्वासों घटनाओं के बीच के समय का मॉडल है।",
  "t1.pois":"Po({L}): P(X = {r}) = {pe} और P(X ≤ {r}) = {P}। माध्य और प्रसरण दोनों {L} हैं।",
  "t2.pois":"प्वासों उन घटनाओं की गिनती पर लागू है जो एक-एक करके, स्वतंत्र रूप से, प्रति अंतराल स्थिर औसत दर λ से होती हैं। दरें जुड़ती हैं: Po(λ) + Po(μ) = Po(λ + μ)।",
  "t1.apx":"B({n}, {p}) से P(X ≤ {r}) = {Pb}; प्वासों Po({L}) से {P}। सांतत्य संशोधन के साथ N({L}, {L}) से {Pn}।",
  "t2.apx":"जब n बड़ा और p छोटा हो (np लगभग ≤ 10) तो B(n, p) के लिए Po(np) लें। बड़े λ पर, सांतत्य संशोधन के साथ Po(λ) ≈ N(λ, λ)।",
  "t3":"पूछें: यह राशि मापी जाती है (संतत) या गिनी जाती है (असंतत)? कौन-सा मॉडल उपयुक्त है, और कौन-सी मान्यता टूट सकती है?",
  "t4.rain":"जल विज्ञानी वर्षा के अभिलेखों पर घनत्व फलन बैठाकर भारी वर्षा के दिनों के लिए नालियाँ और जलाशय बनाते हैं।",
  "t4.bus":"अगर बसें हर कुछ मिनट में आती हैं और आप यादृच्छिक समय पहुँचते हैं, तो प्रतीक्षा आयताकार है: औसतन अंतराल का आधा।",
  "t4.calls":"कॉल केंद्र और अस्पताल के आपात कक्ष आगमनों के बीच के समय को चरघातांकी बंटन से आँककर कर्मचारी तय करते हैं।",
  "t4.goals":"खेल विश्लेषक प्रति मैच गोलों को प्वासों बंटन से आँककर टीमों की आक्रमण क्षमता की तुलना करते हैं।",
  "t4.factory":"गुणवत्ता नियंत्रण अभियंता प्वासों सन्निकटन से अनुमान लगाते हैं कि बड़े खेप में कितनी वस्तुएँ दोषपूर्ण होंगी।",
  "q1.pdf":"बोर्ड पर: 0 ≤ x ≤ {b} के लिए f(x) = 12x²({b} − x) ÷ {b}⁴। P(X ≤ {x}), माध्य, बहुलक और माध्यिका ज्ञात करें।",
  "q1.rect":"बोर्ड पर: X ~ U({a}, {b})। P(X ≤ {x}), E(X) और Va⁠r(X) ज्ञात करें।",
  "q1.exp":"बोर्ड पर: X ~ Ex⁠p({L})। P(X ≤ {x}) और माध्यिका ज्ञात करें।",
  "q1.pois":"बोर्ड पर: X ~ Po({L})। P(X = {r}) और P(X ≤ {r}) ज्ञात करें।",
  "q1.apx":"बोर्ड पर: X ~ B({n}, {p})। प्वासों सन्निकटन से P(X ≤ {r}) का अनुमान लगाएँ।",
  "q2":"X ~ U({a}, {b})। P({c} < X < {d}) ज्ञात करें।",
  "q3":"आगमनों के बीच का समय Ex⁠p({L}) (प्रति मिनट) है। {t} मिनट से अधिक प्रतीक्षा की प्रायिकता ज्ञात करें।",
  "q4":"ईमेल औसतन {L} प्रति घंटा आते हैं। एक घंटे में ठीक {r} ईमेल की प्रायिकता ज्ञात करें।",
  "q5":"एक वस्तु {p} प्रायिकता से दोषपूर्ण है। {n} की खेप में प्वासों सन्निकटन से P(कोई दोषपूर्ण नहीं) ज्ञात करें।",
  "q6":"0 ≤ x ≤ {c} के लिए f(x) = kx, अन्यथा 0। k और माध्यिका ज्ञात करें।"
 },
 te:{
  "sw.rain1":"ఒక రోజు వర్షపాతం 0 నుంచి {b} mm వరకు ఎంతైనా కావచ్చు; ఏ మొత్తాలు సాధారణమో ఒక వక్రం చూపుతుంది.","sw.rain2":"కొలిచే (అవిచ్ఛిన్న) రాశికి సంభావ్యత = <b>వక్రం కింద వైశాల్యం</b>. మొత్తం వైశాల్యం 1 (100 %).","sw.rain3":"గరిష్ఠంగా {x} mm సంభావ్యత = షేడ్ చేసిన వైశాల్యం = <b>{P}</b> ({pc}). అత్యంత సంభావ్యమైన మొత్తం (శిఖరం) {mode} mm; మధ్య విలువ (మధ్యగతం) {med} mm.","sw.rainTry":"ప్రయత్నించండి: x ను జరిపి, షేడ్ చేసిన వైశాల్యం, S ఆకారపు మొత్తం వక్రం 1 వైపు ఎక్కడం చూడండి.","sw.bus1":"మీరు యాదృచ్ఛిక సమయంలో బస్ స్టాప్‌కు చేరుకుంటారు, కాబట్టి మీ ఎదురుచూపు {a} నుంచి {b} నిమిషాల మధ్య ఎంతైనా కావచ్చు.","sw.bus2":"ప్రతి ఎదురుచూపూ సమాన సంభావ్యం: వక్రం ఒక చదునైన <b>దీర్ఘచతురస్రం</b>, వెడల్పు {w}, ఎత్తు 1 ÷ {w} (వైశాల్యం 1).","sw.bus3":"గరిష్ఠంగా {x} నిమిషాలు ఎదురుచూసే సంభావ్యత = వెడల్పు × ఎత్తు = <b>{P}</b> ({pc}). సగటు ఎదురుచూపు {mean} నిమిషాలు.","sw.busTry":"ప్రయత్నించండి: x ను జరిపి, దీర్ఘచతురస్రంలో షేడ్ చేసిన భాగం పెరగడం చూడండి.","sw.call1":"ఒక హెల్ప్‌లైన్‌కు కాల్స్ యాదృచ్ఛికంగా వస్తాయి, సగటున నిమిషానికి సుమారు {L}.","sw.call2":"ఎదురుచూపు సమయాలు <b>ఘాతీయ</b> వక్రాన్ని అనుసరిస్తాయి: చిన్న ఎదురుచూపులు సాధారణం, పొడవైనవి అరుదు. గరిష్ఠంగా x ఎదురుచూసే సంభావ్యత = 1 − e^(−రేటు × x).","sw.call3":"తర్వాతి కాల్ {x} నిమిషాల్లోపు వచ్చే సంభావ్యత = <b>{P}</b> ({pc}). సగటు ఎదురుచూపు: 1 ÷ {L} = {mean} నిమిషాలు.","sw.callTry":"ప్రయత్నించండి: రేటు λ ను పెంచి, వక్రం నిటారుగా మారడం చూడండి.","sw.goals":"ఒక జట్టు సగటున ఒక్కో మ్యాచ్‌లో {L} గోల్స్ చేస్తుంది. సరిగ్గా {r} గోల్స్ సంభావ్యత ఎంత?","sw.fault":"ఒక యంత్రం {n} వస్తువులు తయారుచేస్తుంది; ప్రతిదానికీ లోపం వచ్చే చిన్న సంభావ్యత ({p}) ఉంది, కాబట్టి సగటున సుమారు {L} లోపభూయిష్టం.","sw.poisson":"యాదృచ్ఛిక, స్వతంత్ర ఘటనల లెక్కలు <b>పాయిజాన్</b> నియమాన్ని అనుసరిస్తాయి: సరిగ్గా r సంభావ్యత = e^(−λ) × λʳ ÷ r!, ఇక్కడ λ సగటు.","sw.goalsC":"సరిగ్గా {r}: <b>{pe}</b> ({pc}). గరిష్ఠంగా {r}: {P}.","sw.faultC":"గరిష్ఠంగా {r} లోపభూయిష్టం: ఖచ్చితం (ద్విపద) {Pb}, పాయిజాన్ అడ్డదారి {P}, గంట వక్రం అడ్డదారి {Pn}. n పెద్దదిగా, లోపాలు అరుదుగా ఉన్నప్పుడు అడ్డదారులు దగ్గరగా ఉంటాయి.","sw.tryL":"ప్రయత్నించండి: λ ను మార్చి, అతి ఎత్తైన కడ్డీ సుమారు λ వద్దకు జరగడం చూడండి.",
  "name":"అవిచ్ఛిన్న యాదృచ్ఛిక చలరాశులు, ఘాతీయ, పాయిజాన్ విభాజనాలు",
  "fsub":"అవిచ్ఛిన్న X కి సంభావ్యతా సాంద్రతా ప్రమేయం కింది వైశాల్యమే సంభావ్యత; సంచిత విభాజన ప్రమేయం F(x) = P(X ≤ x) 0 నుంచి 1 కి పెరుగుతుంది",
  "idea":"అవిచ్ఛిన్న యాదృచ్ఛిక చలరాశి ఒక వ్యాప్తిలో ఏ విలువైనా తీసుకుంటుంది; దాని సాంద్రతా ప్రమేయం f(x) ≥ 0, మొత్తం వైశాల్యం 1, P(a < X < b) అనేది a, b మధ్య వైశాల్యం. సంచిత ప్రమేయం F(x) = P(X ≤ x) నుంచి F(m) = 0.5 వద్ద మధ్యగతం వస్తుంది; f అత్యధికంగా ఉన్న చోట బహుళకం. దీర్ఘచతురస్ర (ఏకరీతి), ఘాతీయ విభాజనాలు సరళ అవిచ్ఛిన్న నమూనాలు; పాయిజాన్ విభాజనం యాదృచ్ఛిక సంఘటనలను లెక్కిస్తుంది, సగటు = విస్తృతి = λ.",
  "p.md":"విభాజనం","p.L":"రేటు λ","p.a":"దిగువ కొన a","p.b":"ఎగువ కొన b","p.x":"విలువ x (లేదా r)","p.n":"ప్రయత్నాలు n",
  "ex.rain":"🌧️ రోజువారీ వర్షపాతం (సాంద్రతా ప్రమేయం: మధ్యగతం, బహుళకం)","ex.bus":"🚌 బస్సు కోసం ఎదురుచూపు (దీర్ఘచతురస్ర)","ex.calls":"📞 సహాయ కేంద్రంలో కాల్‌ల మధ్య సమయం (ఘాతీయ)","ex.goals":"⚽ ఫుట్‌బాల్ మ్యాచ్‌లో గోల్స్ (పాయిజాన్)","ex.factory":"🏭 లోపభూయిష్ట వస్తువులు: ద్విపద ≈ పాయిజాన్",
  "v.med":"మధ్యగతం","v.mode":"బహుళకం",
  "c.m.pdf":"సంభావ్యతా సాంద్రతా ప్రమేయం","c.m.rect":"దీర్ఘచతురస్ర విభాజనం","c.m.exp":"ఘాతీయ విభాజనం","c.m.pois":"పాయిజాన్ విభాజనం","c.m.apx":"పాయిజాన్ ఉజ్జాయింపు","c.med":"మధ్యగతం","c.mode":"బహుళకం",
  "t1.pdf":"P(X ≤ {x}) = {P} నీడ వేసిన వైశాల్యం. E(X) = {mean}, Va⁠r(X) = {vr}; బహుళకం {mode} శిఖరం, మధ్యగతం {med} వైశాల్యాన్ని సగానికి విభజిస్తుంది.",
  "t2.pdf":"ప్రతి సాంద్రతా ప్రమేయానికి: f(x) ≥ 0, ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx, F′(x) = f(x). అలాగే E(aX + b) = aE(X) + b, Va⁠r(aX + b) = a²Va⁠r(X).",
  "t1.rect":"X ~ U({a}, {b}) స్థిర ఎత్తు {h}. P(X ≤ {x}) = {P}; సగటు = మధ్యగతం = {mean}, విస్తృతి (b − a)² ÷ 12 = {vr}.",
  "t2.rect":"[a, b] లోపల ఒకే పొడవు గల ప్రతి అంతరం సమాన సంభావ్యత కలది, కాబట్టి సంభావ్యత = పొడవు × ఎత్తు.",
  "t1.exp":"λ = {L} తో P(X ≤ {x}) = 1 − e^(−λx) = {P}. సగటు నిరీక్షణ 1 ÷ λ = {mean}, మధ్యగతం ln 2 ÷ λ = {med}.",
  "t2.exp":"ఘాతీయ విభాజనానికి జ్ఞాపకం లేదు: ఇప్పటికే ఎదురుచూసినా ఇంకా ఎదురుచూసే అవకాశం మారదు. ఇది పాయిజాన్ సంఘటనల మధ్య సమయానికి నమూనా.",
  "t1.pois":"Po({L}): P(X = {r}) = {pe}, P(X ≤ {r}) = {P}. సగటు, విస్తృతి రెండూ {L}.",
  "t2.pois":"ఒక్కొక్కటిగా, స్వతంత్రంగా, ప్రతి అంతరానికి స్థిర సగటు రేటు λ తో జరిగే సంఘటనల లెక్కకు పాయిజాన్ సరిపోతుంది. రేట్లు కలుస్తాయి: Po(λ) + Po(μ) = Po(λ + μ).",
  "t1.apx":"B({n}, {p}) P(X ≤ {r}) = {Pb} ఇస్తుంది; పాయిజాన్ Po({L}) {P} ఇస్తుంది. అవిచ్ఛిన్నతా సవరణతో N({L}, {L}) {Pn} ఇస్తుంది.",
  "t2.apx":"n పెద్దది, p చిన్నది (np ≈ ≤ 10) అయితే B(n, p) కి Po(np) వాడండి. పెద్ద λ కి అవిచ్ఛిన్నతా సవరణతో Po(λ) ≈ N(λ, λ).",
  "t3":"అడగండి: ఈ రాశిని కొలుస్తామా (అవిచ్ఛిన్నం) లేక లెక్కిస్తామా (విచ్ఛిన్నం)? ఏ నమూనా సరిపోతుంది, ఏ ఊహ తప్పవచ్చు?",
  "t4.rain":"భారీ వర్షాల రోజులకు కాలువలు, జలాశయాలు రూపొందించడానికి జల శాస్త్రవేత్తలు వర్షపాత రికార్డులకు సాంద్రతా ప్రమేయాలను అమరుస్తారు.",
  "t4.bus":"బస్సులు కొన్ని నిమిషాలకు ఒకటి వస్తే, మీరు యాదృచ్ఛిక సమయంలో వెళ్తే మీ నిరీక్షణ దీర్ఘచతురస్రం: సగటున అంతరంలో సగం.",
  "t4.calls":"కాల్ కేంద్రాలు, ఆసుపత్రి అత్యవసర విభాగాలు రాకల మధ్య సమయాన్ని ఘాతీయ విభాజనంతో అంచనా వేసి సిబ్బందిని నిర్ణయిస్తాయి.",
  "t4.goals":"క్రీడా విశ్లేషకులు మ్యాచ్‌కు గోల్స్‌ను పాయిజాన్‌తో అంచనా వేసి జట్ల దాడి బలాన్ని పోలుస్తారు.",
  "t4.factory":"నాణ్యతా నియంత్రణ ఇంజినీర్లు పెద్ద సరుకులో ఎన్ని లోపభూయిష్ట వస్తువులు ఉంటాయో పాయిజాన్ ఉజ్జాయింపుతో అంచనా వేస్తారు.",
  "q1.pdf":"బోర్డుపై: 0 ≤ x ≤ {b} కి f(x) = 12x²({b} − x) ÷ {b}⁴. P(X ≤ {x}), సగటు, బహుళకం, మధ్యగతం కనుగొనండి.",
  "q1.rect":"బోర్డుపై: X ~ U({a}, {b}). P(X ≤ {x}), E(X), Va⁠r(X) కనుగొనండి.",
  "q1.exp":"బోర్డుపై: X ~ Ex⁠p({L}). P(X ≤ {x}), మధ్యగతం కనుగొనండి.",
  "q1.pois":"బోర్డుపై: X ~ Po({L}). P(X = {r}), P(X ≤ {r}) కనుగొనండి.",
  "q1.apx":"బోర్డుపై: X ~ B({n}, {p}). పాయిజాన్ ఉజ్జాయింపుతో P(X ≤ {r}) అంచనా వేయండి.",
  "q2":"X ~ U({a}, {b}). P({c} < X < {d}) కనుగొనండి.",
  "q3":"రాకల మధ్య సమయం Ex⁠p({L}) (నిమిషానికి). {t} నిమిషాల కంటే ఎక్కువ నిరీక్షణ సంభావ్యత కనుగొనండి.",
  "q4":"ఈమెయిల్స్ గంటకు సగటున {L} వస్తాయి. ఒక గంటలో సరిగ్గా {r} ఈమెయిల్స్ సంభావ్యత కనుగొనండి.",
  "q5":"ఒక వస్తువు లోపభూయిష్టం అయ్యే సంభావ్యత {p}. {n} వస్తువుల సరుకులో పాయిజాన్ ఉజ్జాయింపుతో P(ఏదీ లోపభూయిష్టం కాదు) కనుగొనండి.",
  "q6":"0 ≤ x ≤ {c} కి f(x) = kx, లేకపోతే 0. k, మధ్యగతం కనుగొనండి."
 },
 ta:{
  "sw.rain1":"ஒரு நாளின் மழையளவு 0 முதல் {b} mm வரை எதுவாகவும் இருக்கலாம்; எந்த அளவுகள் பொதுவானவை என்று ஒரு வளைவு காட்டுகிறது.","sw.rain2":"அளக்கப்படும் (தொடர்) அளவுக்கு, நிகழ்தகவு = <b>வளைவின் கீழ் உள்ள பரப்பு</b>. முழுப் பரப்பு 1 (100 %).","sw.rain3":"அதிகபட்சம் {x} mm நிகழ்தகவு = நிழலிட்ட பரப்பு = <b>{P}</b> ({pc}). மிக அதிக வாய்ப்புள்ள அளவு (உச்சம்) {mode} mm; நடு மதிப்பு (இடைநிலை) {med} mm.","sw.rainTry":"முயன்று பாருங்கள்: x ஐ நகர்த்தி, நிழலிட்ட பரப்பும் S வடிவ மொத்த வளைவும் 1 ஐ நோக்கி ஏறுவதைப் பாருங்கள்.","sw.bus1":"நீங்கள் ஏதோ ஒரு நேரத்தில் பேருந்து நிறுத்தத்துக்கு வருகிறீர்கள், எனவே உங்கள் காத்திருப்பு {a} முதல் {b} நிமிடம் வரை எதுவாகவும் இருக்கலாம்.","sw.bus2":"ஒவ்வொரு காத்திருப்பும் சம வாய்ப்பு: வளைவு ஒரு தட்டையான <b>செவ்வகம்</b>, அகலம் {w}, உயரம் 1 ÷ {w} (பரப்பு 1).","sw.bus3":"அதிகபட்சம் {x} நிமிடம் காத்திருக்கும் நிகழ்தகவு = அகலம் × உயரம் = <b>{P}</b> ({pc}). சராசரிக் காத்திருப்பு {mean} நிமிடம்.","sw.busTry":"முயன்று பாருங்கள்: x ஐ நகர்த்தி, செவ்வகத்தின் நிழலிட்ட பகுதி வளர்வதைப் பாருங்கள்.","sw.call1":"ஓர் உதவி எண்ணுக்கு அழைப்புகள் சமவாய்ப்பாக வருகின்றன, சராசரியாக நிமிடத்துக்குச் சுமார் {L}.","sw.call2":"காத்திருப்பு நேரங்கள் <b>அடுக்குக்குறி</b> வளைவைப் பின்பற்றுகின்றன: குறுகிய காத்திருப்புகள் பொதுவானவை, நீண்டவை அரிது. அதிகபட்சம் x காத்திருக்கும் நிகழ்தகவு = 1 − e^(−வீதம் × x).","sw.call3":"அடுத்த அழைப்பு {x} நிமிடத்துக்குள் வரும் நிகழ்தகவு = <b>{P}</b> ({pc}). சராசரிக் காத்திருப்பு: 1 ÷ {L} = {mean} நிமிடம்.","sw.callTry":"முயன்று பாருங்கள்: வீதம் λ ஐ உயர்த்தி, வளைவு செங்குத்தாவதைப் பாருங்கள்.","sw.goals":"ஓர் அணி சராசரியாக ஒவ்வொரு போட்டியிலும் {L} கோல்கள் அடிக்கிறது. சரியாக {r} கோல்கள் அடிக்கும் நிகழ்தகவு என்ன?","sw.fault":"ஓர் இயந்திரம் {n} பொருள்களைச் செய்கிறது; ஒவ்வொன்றுக்கும் குறைபாடு வர ஒரு சிறிய நிகழ்தகவு ({p}) உண்டு, எனவே சராசரியாகச் சுமார் {L} குறைபாடுள்ளவை.","sw.poisson":"சமவாய்ப்பான, சார்பற்ற நிகழ்வுகளின் எண்ணிக்கை <b>பாய்சான்</b> விதியைப் பின்பற்றுகிறது: சரியாக r நிகழ்தகவு = e^(−λ) × λʳ ÷ r!, இங்கே λ சராசரி.","sw.goalsC":"சரியாக {r}: <b>{pe}</b> ({pc}). அதிகபட்சம் {r}: {P}.","sw.faultC":"அதிகபட்சம் {r} குறைபாடுள்ளவை: சரியானது (ஈருறுப்பு) {Pb}, பாய்சான் குறுக்குவழி {P}, மணி வளைவுக் குறுக்குவழி {Pn}. n பெரியதாகவும் குறைபாடுகள் அரிதாகவும் இருக்கும்போது குறுக்குவழிகள் நெருக்கமாக இருக்கின்றன.","sw.tryL":"முயன்று பாருங்கள்: λ ஐ மாற்றி, மிக உயரமான பட்டை சுமார் λ க்கு நகர்வதைப் பாருங்கள்.",
  "name":"தொடர் சமவாய்ப்பு மாறிகள், அடுக்குக்குறி, பாய்சான் பரவல்கள்",
  "fsub":"தொடர் X க்கு நிகழ்தகவு அடர்த்திச் சார்பின் கீழ்ப் பரப்பே நிகழ்தகவு; திரள் பரவல் சார்பு F(x) = P(X ≤ x) 0 இலிருந்து 1 வரை ஏறுகிறது",
  "idea":"தொடர் சமவாய்ப்பு மாறி ஒரு வீச்சில் எந்த மதிப்பையும் எடுக்கும்; அதன் அடர்த்திச் சார்பு f(x) ≥ 0, மொத்தப் பரப்பு 1, P(a < X < b) என்பது a, b இடையிலான பரப்பு. திரள் சார்பு F(x) = P(X ≤ x) இல் F(m) = 0.5 ஆகுமிடம் இடைநிலை; f உச்சமாகுமிடம் முகடு. செவ்வக (சீரான), அடுக்குக்குறிப் பரவல்கள் எளிய தொடர் மாதிரிகள்; பாய்சான் பரவல் சமவாய்ப்பு நிகழ்வுகளை எண்ணுகிறது, சராசரி = பரவற்படி = λ.",
  "p.md":"பரவல்","p.L":"வீதம் λ","p.a":"கீழ் முனை a","p.b":"மேல் முனை b","p.x":"மதிப்பு x (அல்லது r)","p.n":"முயற்சிகள் n",
  "ex.rain":"🌧️ நாள் மழையளவு (அடர்த்திச் சார்பு: இடைநிலை, முகடு)","ex.bus":"🚌 பேருந்துக்குக் காத்திருத்தல் (செவ்வகம்)","ex.calls":"📞 உதவி மையத்தில் அழைப்புகளுக்கு இடையே நேரம் (அடுக்குக்குறி)","ex.goals":"⚽ கால்பந்துப் போட்டியில் கோல்கள் (பாய்சான்)","ex.factory":"🏭 குறைபாடுள்ள பொருள்கள்: ஈருறுப்பு ≈ பாய்சான்",
  "v.med":"இடைநிலை","v.mode":"முகடு",
  "c.m.pdf":"நிகழ்தகவு அடர்த்திச் சார்பு","c.m.rect":"செவ்வகப் பரவல்","c.m.exp":"அடுக்குக்குறிப் பரவல்","c.m.pois":"பாய்சான் பரவல்","c.m.apx":"பாய்சான் தோராயம்","c.med":"இடைநிலை","c.mode":"முகடு",
  "t1.pdf":"P(X ≤ {x}) = {P} நிழலிட்ட பரப்பு. E(X) = {mean}, Va⁠r(X) = {vr}; முகடு {mode} உச்சி, இடைநிலை {med} பரப்பை இரண்டாகப் பிரிக்கிறது.",
  "t2.pdf":"எந்த அடர்த்திச் சார்புக்கும்: f(x) ≥ 0, ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx, F′(x) = f(x). மேலும் E(aX + b) = aE(X) + b, Va⁠r(aX + b) = a²Va⁠r(X).",
  "t1.rect":"X ~ U({a}, {b}) க்கு மாறா உயரம் {h}. P(X ≤ {x}) = {P}; சராசரி = இடைநிலை = {mean}, பரவற்படி (b − a)² ÷ 12 = {vr}.",
  "t2.rect":"[a, b] க்குள் சம நீளமுள்ள ஒவ்வொரு இடைவெளியும் சம வாய்ப்புடையது; எனவே நிகழ்தகவு = நீளம் × உயரம்.",
  "t1.exp":"λ = {L} உடன் P(X ≤ {x}) = 1 − e^(−λx) = {P}. சராசரிக் காத்திருப்பு 1 ÷ λ = {mean}, இடைநிலை ln 2 ÷ λ = {med}.",
  "t2.exp":"அடுக்குக்குறிப் பரவலுக்கு நினைவில்லை: ஏற்கெனவே காத்திருந்தது மேலும் காத்திருக்கும் வாய்ப்பை மாற்றாது. இது பாய்சான் நிகழ்வுகளுக்கு இடையிலான நேர மாதிரி.",
  "t1.pois":"Po({L}): P(X = {r}) = {pe}, P(X ≤ {r}) = {P}. சராசரியும் பரவற்படியும் இரண்டும் {L}.",
  "t2.pois":"ஒவ்வொன்றாக, சாராமல், ஒரு இடைவெளிக்கு மாறாச் சராசரி வீதம் λ இல் நிகழும் நிகழ்வுகளை எண்ணப் பாய்சான் பொருந்தும். வீதங்கள் கூடும்: Po(λ) + Po(μ) = Po(λ + μ).",
  "t1.apx":"B({n}, {p}) தரும் P(X ≤ {r}) = {Pb}; பாய்சான் Po({L}) தருவது {P}. தொடர்ச்சித் திருத்தத்துடன் N({L}, {L}) தருவது {Pn}.",
  "t2.apx":"n பெரிதாகவும் p சிறிதாகவும் (np ≈ ≤ 10) இருந்தால் B(n, p) க்கு Po(np) பயன்படுத்துக. பெரிய λ க்கு, தொடர்ச்சித் திருத்தத்துடன் Po(λ) ≈ N(λ, λ).",
  "t3":"கேளுங்கள்: இந்த அளவு அளக்கப்படுகிறதா (தொடர்) அல்லது எண்ணப்படுகிறதா (தனித்த)? எந்த மாதிரி பொருந்தும், எந்த அனுமானம் தவறலாம்?",
  "t4.rain":"பெருமழை நாள்களுக்கு வடிகால்களும் நீர்த்தேக்கங்களும் வடிவமைக்க நீரியலாளர்கள் மழைப் பதிவுகளுக்கு அடர்த்திச் சார்புகளைப் பொருத்துகின்றனர்.",
  "t4.bus":"பேருந்துகள் சில நிமிடங்களுக்கு ஒருமுறை வந்து, நீங்கள் சமவாய்ப்பு நேரத்தில் சென்றால் உங்கள் காத்திருப்பு செவ்வகப் பரவல்: சராசரியாக இடைவெளியில் பாதி.",
  "t4.calls":"அழைப்பு மையங்களும் மருத்துவமனை அவசரப் பிரிவுகளும் வருகைகளுக்கு இடையிலான நேரத்தை அடுக்குக்குறிப் பரவலால் மதிப்பிட்டுப் பணியாளர்களைத் திட்டமிடுகின்றன.",
  "t4.goals":"விளையாட்டுப் பகுப்பாய்வாளர்கள் போட்டிக்கு கோல்களைப் பாய்சான் பரவலால் மதிப்பிட்டு அணிகளின் தாக்குதல் வலிமையை ஒப்பிடுகின்றனர்.",
  "t4.factory":"தரக் கட்டுப்பாட்டுப் பொறியாளர்கள் பெரிய தொகுதியில் எத்தனை குறைபாடுள்ள பொருள்கள் இருக்கும் எனப் பாய்சான் தோராயத்தால் மதிப்பிடுகின்றனர்.",
  "q1.pdf":"பலகையில்: 0 ≤ x ≤ {b} க்கு f(x) = 12x²({b} − x) ÷ {b}⁴. P(X ≤ {x}), சராசரி, முகடு, இடைநிலை காண்க.",
  "q1.rect":"பலகையில்: X ~ U({a}, {b}). P(X ≤ {x}), E(X), Va⁠r(X) காண்க.",
  "q1.exp":"பலகையில்: X ~ Ex⁠p({L}). P(X ≤ {x}), இடைநிலை காண்க.",
  "q1.pois":"பலகையில்: X ~ Po({L}). P(X = {r}), P(X ≤ {r}) காண்க.",
  "q1.apx":"பலகையில்: X ~ B({n}, {p}). பாய்சான் தோராயத்தால் P(X ≤ {r}) மதிப்பிடுக.",
  "q2":"X ~ U({a}, {b}). P({c} < X < {d}) காண்க.",
  "q3":"வருகைகளுக்கு இடையிலான நேரம் Ex⁠p({L}) (நிமிடத்துக்கு). {t} நிமிடத்துக்கு மேல் காத்திருக்கும் நிகழ்தகவைக் காண்க.",
  "q4":"மின்னஞ்சல்கள் மணிக்குச் சராசரியாக {L} வருகின்றன. ஒரு மணியில் சரியாக {r} மின்னஞ்சல்களின் நிகழ்தகவைக் காண்க.",
  "q5":"ஒரு பொருள் குறைபாடுடையதாக இருக்கும் நிகழ்தகவு {p}. {n} பொருள் தொகுதியில் பாய்சான் தோராயத்தால் P(ஒன்றும் குறைபாடில்லை) காண்க.",
  "q6":"0 ≤ x ≤ {c} க்கு f(x) = kx, மற்றபடி 0. k, இடைநிலை காண்க."
 },
 kn:{
  "sw.rain1":"ಒಂದು ದಿನದ ಮಳೆ 0 ಯಿಂದ {b} mm ವರೆಗೆ ಎಷ್ಟಾದರೂ ಆಗಬಹುದು; ಯಾವ ಪ್ರಮಾಣಗಳು ಸಾಮಾನ್ಯ ಎಂದು ಒಂದು ವಕ್ರರೇಖೆ ತೋರಿಸುತ್ತದೆ.","sw.rain2":"ಅಳೆಯುವ (ನಿರಂತರ) ಪರಿಮಾಣಕ್ಕೆ ಸಂಭವನೀಯತೆ = <b>ವಕ್ರರೇಖೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ</b>. ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ 1 (100 %).","sw.rain3":"ಗರಿಷ್ಠ {x} mm ಸಂಭವನೀಯತೆ = ಛಾಯೆ ಹಾಕಿದ ವಿಸ್ತೀರ್ಣ = <b>{P}</b> ({pc}). ಅತಿ ಸಂಭವನೀಯ ಪ್ರಮಾಣ (ಶಿಖರ) {mode} mm; ಮಧ್ಯದ ಮೌಲ್ಯ (ಮಧ್ಯಾಂಕ) {med} mm.","sw.rainTry":"ಪ್ರಯತ್ನಿಸಿ: x ಸರಿಸಿ, ಛಾಯೆಯ ವಿಸ್ತೀರ್ಣ ಮತ್ತು S ಆಕಾರದ ಒಟ್ಟು ವಕ್ರರೇಖೆ 1 ರ ಕಡೆಗೆ ಏರುವುದನ್ನು ನೋಡಿ.","sw.bus1":"ನೀವು ಯಾವುದೋ ಸಮಯದಲ್ಲಿ ಬಸ್ ನಿಲ್ದಾಣಕ್ಕೆ ಬರುತ್ತೀರಿ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಕಾಯುವಿಕೆ {a} ಮತ್ತು {b} ನಿಮಿಷಗಳ ನಡುವೆ ಎಷ್ಟಾದರೂ ಆಗಬಹುದು.","sw.bus2":"ಪ್ರತಿ ಕಾಯುವಿಕೆಯೂ ಸಮ ಸಂಭವನೀಯ: ವಕ್ರರೇಖೆ ಒಂದು ಚಪ್ಪಟೆ <b>ಆಯತ</b>, ಅಗಲ {w}, ಎತ್ತರ 1 ÷ {w} (ವಿಸ್ತೀರ್ಣ 1).","sw.bus3":"ಗರಿಷ್ಠ {x} ನಿಮಿಷ ಕಾಯುವ ಸಂಭವನೀಯತೆ = ಅಗಲ × ಎತ್ತರ = <b>{P}</b> ({pc}). ಸರಾಸರಿ ಕಾಯುವಿಕೆ {mean} ನಿಮಿಷ.","sw.busTry":"ಪ್ರಯತ್ನಿಸಿ: x ಸರಿಸಿ, ಆಯತದ ಛಾಯೆಯ ಭಾಗ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.call1":"ಒಂದು ಸಹಾಯವಾಣಿಗೆ ಕರೆಗಳು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಬರುತ್ತವೆ, ಸರಾಸರಿ ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು {L}.","sw.call2":"ಕಾಯುವ ಸಮಯಗಳು <b>ಘಾತೀಯ</b> ವಕ್ರರೇಖೆಯನ್ನು ಅನುಸರಿಸುತ್ತವೆ: ಕಡಿಮೆ ಕಾಯುವಿಕೆ ಸಾಮಾನ್ಯ, ದೀರ್ಘವಾದವು ಅಪರೂಪ. ಗರಿಷ್ಠ x ಕಾಯುವ ಸಂಭವನೀಯತೆ = 1 − e^(−ದರ × x).","sw.call3":"ಮುಂದಿನ ಕರೆ {x} ನಿಮಿಷದೊಳಗೆ ಬರುವ ಸಂಭವನೀಯತೆ = <b>{P}</b> ({pc}). ಸರಾಸರಿ ಕಾಯುವಿಕೆ: 1 ÷ {L} = {mean} ನಿಮಿಷ.","sw.callTry":"ಪ್ರಯತ್ನಿಸಿ: ದರ λ ಹೆಚ್ಚಿಸಿ, ವಕ್ರರೇಖೆ ಕಡಿದಾಗುವುದನ್ನು ನೋಡಿ.","sw.goals":"ಒಂದು ತಂಡ ಸರಾಸರಿ ಪ್ರತಿ ಪಂದ್ಯದಲ್ಲಿ {L} ಗೋಲು ಹೊಡೆಯುತ್ತದೆ. ನಿಖರವಾಗಿ {r} ಗೋಲುಗಳ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?","sw.fault":"ಒಂದು ಯಂತ್ರ {n} ವಸ್ತುಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ; ಪ್ರತಿಯೊಂದಕ್ಕೂ ದೋಷ ಬರುವ ಸಣ್ಣ ಸಂಭವನೀಯತೆ ({p}) ಇದೆ, ಆದ್ದರಿಂದ ಸರಾಸರಿ ಸುಮಾರು {L} ದೋಷಪೂರಿತ.","sw.poisson":"ಯಾದೃಚ್ಛಿಕ, ಸ್ವತಂತ್ರ ಘಟನೆಗಳ ಎಣಿಕೆ <b>ಪಾಯಿಸನ್</b> ನಿಯಮವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: ನಿಖರವಾಗಿ r ಸಂಭವನೀಯತೆ = e^(−λ) × λʳ ÷ r!, ಇಲ್ಲಿ λ ಸರಾಸರಿ.","sw.goalsC":"ನಿಖರವಾಗಿ {r}: <b>{pe}</b> ({pc}). ಗರಿಷ್ಠ {r}: {P}.","sw.faultC":"ಗರಿಷ್ಠ {r} ದೋಷಪೂರಿತ: ನಿಖರ (ದ್ವಿಪದ) {Pb}, ಪಾಯಿಸನ್ ಅಡ್ಡದಾರಿ {P}, ಗಂಟೆ ವಕ್ರ ಅಡ್ಡದಾರಿ {Pn}. n ದೊಡ್ಡದಾಗಿ, ದೋಷಗಳು ಅಪರೂಪವಾಗಿದ್ದಾಗ ಅಡ್ಡದಾರಿಗಳು ಹತ್ತಿರವಾಗಿರುತ್ತವೆ.","sw.tryL":"ಪ್ರಯತ್ನಿಸಿ: λ ಬದಲಾಯಿಸಿ, ಅತಿ ಎತ್ತರದ ಪಟ್ಟಿ ಸುಮಾರು λ ಕಡೆಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ನಿರಂತರ ಯಾದೃಚ್ಛಿಕ ಚರಗಳು, ಘಾತೀಯ ಮತ್ತು ಪಾಯಿಸನ್ ವಿತರಣೆಗಳು",
  "fsub":"ನಿರಂತರ X ಗೆ ಸಂಭವನೀಯತಾ ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನದ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣವೇ ಸಂಭವನೀಯತೆ; ಸಂಚಿತ ವಿತರಣಾ ಉತ್ಪನ್ನ F(x) = P(X ≤ x) 0 ಯಿಂದ 1 ಕ್ಕೆ ಏರುತ್ತದೆ",
  "idea":"ನಿರಂತರ ಯಾದೃಚ್ಛಿಕ ಚರ ಒಂದು ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ಮೌಲ್ಯ ಪಡೆಯಬಹುದು; ಅದರ ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನ f(x) ≥ 0, ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ 1, P(a < X < b) ಎಂದರೆ a, b ನಡುವಿನ ವಿಸ್ತೀರ್ಣ. ಸಂಚಿತ ಉತ್ಪನ್ನ F(x) = P(X ≤ x) ನಲ್ಲಿ F(m) = 0.5 ಆದಲ್ಲಿ ಮಧ್ಯಾಂಕ; f ಗರಿಷ್ಠವಾದಲ್ಲಿ ಬಹುಲಕ. ಆಯತ (ಏಕರೂಪ), ಘಾತೀಯ ವಿತರಣೆಗಳು ಸರಳ ನಿರಂತರ ಮಾದರಿಗಳು; ಪಾಯಿಸನ್ ವಿತರಣೆ ಯಾದೃಚ್ಛಿಕ ಘಟನೆಗಳನ್ನು ಎಣಿಸುತ್ತದೆ, ಸರಾಸರಿ = ಚದುರಿಕೆ = λ.",
  "p.md":"ವಿತರಣೆ","p.L":"ದರ λ","p.a":"ಕೆಳ ತುದಿ a","p.b":"ಮೇಲಿನ ತುದಿ b","p.x":"ಮೌಲ್ಯ x (ಅಥವಾ r)","p.n":"ಪ್ರಯತ್ನಗಳು n",
  "ex.rain":"🌧️ ದೈನಿಕ ಮಳೆ (ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನ: ಮಧ್ಯಾಂಕ, ಬಹುಲಕ)","ex.bus":"🚌 ಬಸ್‌ಗಾಗಿ ಕಾಯುವಿಕೆ (ಆಯತ)","ex.calls":"📞 ಸಹಾಯವಾಣಿ ಕರೆಗಳ ನಡುವಿನ ಸಮಯ (ಘಾತೀಯ)","ex.goals":"⚽ ಫುಟ್‌ಬಾಲ್ ಪಂದ್ಯದಲ್ಲಿ ಗೋಲುಗಳು (ಪಾಯಿಸನ್)","ex.factory":"🏭 ದೋಷಯುಕ್ತ ವಸ್ತುಗಳು: ದ್ವಿಪದ ≈ ಪಾಯಿಸನ್",
  "v.med":"ಮಧ್ಯಾಂಕ","v.mode":"ಬಹುಲಕ",
  "c.m.pdf":"ಸಂಭವನೀಯತಾ ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನ","c.m.rect":"ಆಯತ ವಿತರಣೆ","c.m.exp":"ಘಾತೀಯ ವಿತರಣೆ","c.m.pois":"ಪಾಯಿಸನ್ ವಿತರಣೆ","c.m.apx":"ಪಾಯಿಸನ್ ಅಂದಾಜು","c.med":"ಮಧ್ಯಾಂಕ","c.mode":"ಬಹುಲಕ",
  "t1.pdf":"P(X ≤ {x}) = {P} ನೆರಳಿನ ವಿಸ್ತೀರ್ಣ. E(X) = {mean}, Va⁠r(X) = {vr}; ಬಹುಲಕ {mode} ಶಿಖರ, ಮಧ್ಯಾಂಕ {med} ವಿಸ್ತೀರ್ಣವನ್ನು ಅರ್ಧಕ್ಕೆ ಭಾಗಿಸುತ್ತದೆ.",
  "t2.pdf":"ಪ್ರತಿ ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನಕ್ಕೆ: f(x) ≥ 0, ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx, F′(x) = f(x). ಹಾಗೆಯೇ E(aX + b) = aE(X) + b, Va⁠r(aX + b) = a²Va⁠r(X).",
  "t1.rect":"X ~ U({a}, {b}) ಗೆ ಸ್ಥಿರ ಎತ್ತರ {h}. P(X ≤ {x}) = {P}; ಸರಾಸರಿ = ಮಧ್ಯಾಂಕ = {mean}, ಚದುರಿಕೆ (b − a)² ÷ 12 = {vr}.",
  "t2.rect":"[a, b] ಒಳಗೆ ಸಮ ಉದ್ದದ ಪ್ರತಿ ಅಂತರವೂ ಸಮಾನ ಸಂಭವನೀಯ; ಆದ್ದರಿಂದ ಸಂಭವನೀಯತೆ = ಉದ್ದ × ಎತ್ತರ.",
  "t1.exp":"λ = {L} ನೊಂದಿಗೆ P(X ≤ {x}) = 1 − e^(−λx) = {P}. ಸರಾಸರಿ ಕಾಯುವಿಕೆ 1 ÷ λ = {mean}, ಮಧ್ಯಾಂಕ ln 2 ÷ λ = {med}.",
  "t2.exp":"ಘಾತೀಯ ವಿತರಣೆಗೆ ನೆನಪಿಲ್ಲ: ಈಗಾಗಲೇ ಕಾದಿರುವುದು ಇನ್ನಷ್ಟು ಕಾಯುವ ಸಂಭವವನ್ನು ಬದಲಿಸದು. ಇದು ಪಾಯಿಸನ್ ಘಟನೆಗಳ ನಡುವಿನ ಸಮಯದ ಮಾದರಿ.",
  "t1.pois":"Po({L}): P(X = {r}) = {pe}, P(X ≤ {r}) = {P}. ಸರಾಸರಿ ಮತ್ತು ಚದುರಿಕೆ ಎರಡೂ {L}.",
  "t2.pois":"ಒಂದೊಂದಾಗಿ, ಸ್ವತಂತ್ರವಾಗಿ, ಪ್ರತಿ ಅಂತರಕ್ಕೆ ಸ್ಥಿರ ಸರಾಸರಿ ದರ λ ದಲ್ಲಿ ಸಂಭವಿಸುವ ಘಟನೆಗಳ ಎಣಿಕೆಗೆ ಪಾಯಿಸನ್ ಸೂಕ್ತ. ದರಗಳು ಕೂಡುತ್ತವೆ: Po(λ) + Po(μ) = Po(λ + μ).",
  "t1.apx":"B({n}, {p}) ಕೊಡುವ P(X ≤ {r}) = {Pb}; ಪಾಯಿಸನ್ Po({L}) ಕೊಡುವುದು {P}. ನಿರಂತರತೆಯ ತಿದ್ದುಪಡಿಯೊಂದಿಗೆ N({L}, {L}) ಕೊಡುವುದು {Pn}.",
  "t2.apx":"n ದೊಡ್ಡದು, p ಚಿಕ್ಕದು (np ≈ ≤ 10) ಆದಾಗ B(n, p) ಗೆ Po(np) ಬಳಸಿ. ದೊಡ್ಡ λ ಗೆ ನಿರಂತರತೆಯ ತಿದ್ದುಪಡಿಯೊಂದಿಗೆ Po(λ) ≈ N(λ, λ).",
  "t3":"ಕೇಳಿ: ಈ ಪ್ರಮಾಣವನ್ನು ಅಳೆಯಲಾಗುತ್ತದೆಯೇ (ನಿರಂತರ) ಅಥವಾ ಎಣಿಸಲಾಗುತ್ತದೆಯೇ (ವಿಚ್ಛಿನ್ನ)? ಯಾವ ಮಾದರಿ ಸೂಕ್ತ, ಯಾವ ಊಹೆ ತಪ್ಪಬಹುದು?",
  "t4.rain":"ಭಾರೀ ಮಳೆಯ ದಿನಗಳಿಗೆ ಚರಂಡಿ, ಜಲಾಶಯ ವಿನ್ಯಾಸಕ್ಕೆ ಜಲಶಾಸ್ತ್ರಜ್ಞರು ಮಳೆ ದಾಖಲೆಗಳಿಗೆ ಸಾಂದ್ರತಾ ಉತ್ಪನ್ನಗಳನ್ನು ಹೊಂದಿಸುತ್ತಾರೆ.",
  "t4.bus":"ಬಸ್‌ಗಳು ಕೆಲವು ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಬಂದು, ನೀವು ಯಾದೃಚ್ಛಿಕ ಸಮಯಕ್ಕೆ ಹೋದರೆ ನಿಮ್ಮ ಕಾಯುವಿಕೆ ಆಯತ ವಿತರಣೆ: ಸರಾಸರಿ ಅಂತರದ ಅರ್ಧ.",
  "t4.calls":"ಕರೆ ಕೇಂದ್ರಗಳು, ಆಸ್ಪತ್ರೆ ತುರ್ತು ವಿಭಾಗಗಳು ಆಗಮನಗಳ ನಡುವಿನ ಸಮಯವನ್ನು ಘಾತೀಯ ವಿತರಣೆಯಿಂದ ಅಂದಾಜಿಸಿ ಸಿಬ್ಬಂದಿ ಯೋಜಿಸುತ್ತವೆ.",
  "t4.goals":"ಕ್ರೀಡಾ ವಿಶ್ಲೇಷಕರು ಪಂದ್ಯಕ್ಕೆ ಗೋಲುಗಳನ್ನು ಪಾಯಿಸನ್ ವಿತರಣೆಯಿಂದ ಅಂದಾಜಿಸಿ ತಂಡಗಳ ದಾಳಿ ಬಲ ಹೋಲಿಸುತ್ತಾರೆ.",
  "t4.factory":"ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ ಎಂಜಿನಿಯರ್‌ಗಳು ದೊಡ್ಡ ಸರಕಿನಲ್ಲಿ ಎಷ್ಟು ದೋಷಯುಕ್ತ ವಸ್ತುಗಳಿರುತ್ತವೆ ಎಂದು ಪಾಯಿಸನ್ ಅಂದಾಜಿನಿಂದ ಊಹಿಸುತ್ತಾರೆ.",
  "q1.pdf":"ಫಲಕದಲ್ಲಿ: 0 ≤ x ≤ {b} ಗೆ f(x) = 12x²({b} − x) ÷ {b}⁴. P(X ≤ {x}), ಸರಾಸರಿ, ಬಹುಲಕ, ಮಧ್ಯಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.rect":"ಫಲಕದಲ್ಲಿ: X ~ U({a}, {b}). P(X ≤ {x}), E(X), Va⁠r(X) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.exp":"ಫಲಕದಲ್ಲಿ: X ~ Ex⁠p({L}). P(X ≤ {x}) ಮತ್ತು ಮಧ್ಯಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.pois":"ಫಲಕದಲ್ಲಿ: X ~ Po({L}). P(X = {r}), P(X ≤ {r}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.apx":"ಫಲಕದಲ್ಲಿ: X ~ B({n}, {p}). ಪಾಯಿಸನ್ ಅಂದಾಜಿನಿಂದ P(X ≤ {r}) ಊಹಿಸಿ.",
  "q2":"X ~ U({a}, {b}). P({c} < X < {d}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಆಗಮನಗಳ ನಡುವಿನ ಸಮಯ Ex⁠p({L}) (ನಿಮಿಷಕ್ಕೆ). {t} ನಿಮಿಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಾಯುವ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಇಮೇಲ್‌ಗಳು ಗಂಟೆಗೆ ಸರಾಸರಿ {L} ಬರುತ್ತವೆ. ಒಂದು ಗಂಟೆಯಲ್ಲಿ ನಿಖರವಾಗಿ {r} ಇಮೇಲ್‌ಗಳ ಸಂಭವನೀಯತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಒಂದು ವಸ್ತು ದೋಷಯುಕ್ತವಾಗುವ ಸಂಭವನೀಯತೆ {p}. {n} ವಸ್ತುಗಳ ಸರಕಿನಲ್ಲಿ ಪಾಯಿಸನ್ ಅಂದಾಜಿನಿಂದ P(ಯಾವುದೂ ದೋಷಯುಕ್ತವಲ್ಲ) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"0 ≤ x ≤ {c} ಗೆ f(x) = kx, ಇಲ್ಲದಿದ್ದರೆ 0. k ಮತ್ತು ಮಧ್ಯಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["probability density","density function","cumulative distribution","continuous random variable","exponential distribution","rectangular distribution","uniform distribution","poisson distribution","poisson approximation"],
    ex:{rain:["daily rainfall"],bus:["waiting for a bus","bus that comes every"],calls:["time between calls"],goals:["goals in a football match","goals per match"],factory:["factory items","defective items"]},
    cdw:["probability density","poisson distribution","exponential distribution","rectangular distribution"],param:{L:["rate"],b:["upper"]}},
  es:{law:["función de densidad","función de distribución","variable aleatoria continua","distribución exponencial","distribución uniforme","distribución rectangular","distribución de poisson","aproximación de poisson"],
    ex:{rain:["lluvia diaria"],bus:["esperar el autobús"],calls:["tiempo entre llamadas"],goals:["goles en un partido"],factory:["piezas defectuosas"]},
    cdw:["función de densidad","distribución de poisson","distribución exponencial","distribución uniforme"],param:{L:["tasa"]}},
  hi:{law:["प्रायिकता घनत्व","संचयी बंटन","संतत यादृच्छिक चर","चरघातांकी बंटन","आयताकार बंटन","एकसमान बंटन","प्वासों बंटन","प्वासों सन्निकटन"],
    ex:{rain:["दैनिक वर्षा"],bus:["बस की प्रतीक्षा"],calls:["कॉल के बीच"],goals:["फ़ुटबॉल मैच में गोल"],factory:["दोषपूर्ण वस्तु"]},
    cdw:["प्रायिकता घनत्व","प्वासों बंटन","प्वासों सन्निकटन","चरघातांकी बंटन","आयताकार बंटन"],param:{L:["दर"]}},
  te:{law:["సంభావ్యతా సాంద్రత","సంచిత విభాజన","అవిచ్ఛిన్న యాదృచ్ఛిక","ఘాతీయ విభాజనం","దీర్ఘచతురస్ర విభాజనం","ఏకరీతి విభాజనం","పాయిజాన్ విభాజన","పాయిజాన్ ఉజ్జాయింపు"],
    ex:{rain:["రోజువారీ వర్షపాతం"],bus:["బస్సు కోసం"],calls:["కాల్‌ల మధ్య"],goals:["ఫుట్‌బాల్ మ్యాచ్"],factory:["లోపభూయిష్ట"]},
    cdw:["సంభావ్యతా సాంద్రత","పాయిజాన్ విభాజన","పాయిజాన్ ఉజ్జాయింపు","ఘాతీయ విభాజనం"],param:{L:["రేటు"]}},
  ta:{law:["நிகழ்தகவு அடர்த்தி","திரள் பரவல்","தொடர் சமவாய்ப்பு","அடுக்குக்குறிப் பரவல்","செவ்வகப் பரவல்","சீரான பரவல்","பாய்சான் பரவல்","பாய்சான் தோராய"],
    ex:{rain:["நாள் மழையளவு"],bus:["பேருந்துக்குக் காத்திரு"],calls:["அழைப்புகளுக்கு இடையே"],goals:["கால்பந்துப் போட்டியில் கோல்"],factory:["குறைபாடுள்ள பொருள்"]},
    cdw:["நிகழ்தகவு அடர்த்தி","பாய்சான் பரவல்","பாய்சான் தோராய","அடுக்குக்குறிப் பரவல்","சீரான பரவல்"],param:{L:["வீதம்"]}},
  kn:{law:["ಸಂಭವನೀಯತಾ ಸಾಂದ್ರತ","ಸಂಚಿತ ವಿತರಣ","ನಿರಂತರ ಯಾದೃಚ್ಛಿಕ","ಘಾತೀಯ ವಿತರಣೆ","ಆಯತ ವಿತರಣೆ","ಏಕರೂಪ ವಿತರಣೆ","ಪಾಯಿಸನ್ ವಿತರಣೆ","ಪಾಯಿಸನ್ ಅಂದಾಜು"],
    ex:{rain:["ದೈನಿಕ ಮಳೆ"],bus:["ಬಸ್‌ಗಾಗಿ"],calls:["ಕರೆಗಳ ನಡುವಿನ"],goals:["ಫುಟ್‌ಬಾಲ್ ಪಂದ್ಯ"],factory:["ದೋಷಯುಕ್ತ ವಸ್ತು"]},
    cdw:["ಸಂಭವನೀಯತಾ ಸಾಂದ್ರತ","ಪಾಯಿಸನ್ ವಿತರಣೆ","ಪಾಯಿಸನ್ ಅಂದಾಜು","ಘಾತೀಯ ವಿತರಣೆ"],param:{L:["ದರ"]}}
}
});
})(window.TB);
