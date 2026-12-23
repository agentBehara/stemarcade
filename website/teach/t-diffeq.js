// Differential Equations: growth and decay — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='diffeq', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
// numbers that can grow huge (e^(kt)) are shown as 2.7 × 10⁴³ instead of 44 digits
const sf=(x,d)=>{ if(!isFinite(x)) return '—'; const a=Math.abs(x); if(a<1e6) return fmt(x,d); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e);
  return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[+ch]).join(''); };
// the model of each example: grow (dy/dt = ky), decay (dy/dt = −ky), cool (dT/dt = −k(T − Ts))
const val=(ex,y0,k,t)=>ex.m==='grow'?y0*Math.exp(k*t):ex.m==='decay'?y0*Math.exp(-k*t):ex.Ts+(y0-ex.Ts)*Math.exp(-k*t);
const rate=(ex,k,y)=>ex.m==='grow'?k*y:ex.m==='decay'?-k*y:-k*(y-ex.Ts);
const deq=(ex,k)=>ex.m==='grow'?`dy/dt = ${fmt(k)}y`:ex.m==='decay'?`dy/dt = −${fmt(k)}y`:`dT/dt = −${fmt(k)}(T − ${ex.Ts})`;
const solS=(ex,y0,k)=>ex.m==='grow'?`y = ${sf(y0)}e^(${fmt(k)}t)`:ex.m==='decay'?`y = ${sf(y0)}e^(−${fmt(k)}t)`:`T = ${ex.Ts} + ${fmt(y0-ex.Ts)}e^(−${fmt(k)}t)`;
const TIMEW=/^\s*(min|minute|hr|hour|h\b|year|yr|day|años?|año|minutos?|horas?|días?|मिनट|घंट|साल|वर्ष|दिन|నిమిష|గంట|సంవత్సర|ఏళ్|రోజు|நிமிட|மணி|ஆண்டு|வருட|நாள|ನಿಮಿಷ|ಗಂಟೆ|ವರ್ಷ|ದಿನ)/;
const PCTW=/^\s*(%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)/;
// modes: the example's own equation · general vs particular solution (family of curves, formation, order/degree, separation) ·
// linear dy/dt + Py = Q (integrating factor) · homogeneous dy/dx = F(y/x) (substitution y = vx)
const M=['dy/dt = ky','y = Ce^(kt)','dy/dt + Py = Q','dy/dx = F(y/x)','yₙ₊₁ = yₙ + h·f(tₙ, yₙ)','dP/dt = kP(1 − P/K)'], md=v=>Math.max(0,M.indexOf(v)), H0={m:M[0],hb:1,hy:0,hx:5,es:5};
// Euler steps on the example's own equation; logistic P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt))
const euler=(ex,p,n)=>{ const T=+p.t||0, h=n>0?T/n:0, pts=[[0,p.y0]]; let y=p.y0; for(let i=0;i<n;i++){ y=y+h*rate(ex,p.k,y); pts.push([(i+1)*h,y]); } return {h,pts,y}; };
const logi=(P0,k,K,t)=>K/(1+((K-P0)/P0)*Math.exp(-k*t));
const pP=(ex,p)=>(ex.m==='grow'?-1:1)*p.k;   // linear mode: P = −k for growth, +k for decay and cooling
const mv=(ex,p,r,t)=>{ if(r.mode!==2) return val(ex,p.y0,p.k,t); const P=pP(ex,p), e=r.q/P; return e+(p.y0-e)*Math.exp(-P*t); };
const nf=v=>(v<0?'−':'')+fmt(Math.abs(v)), sg=v=>(v<0?'− ':'+ ')+fmt(Math.abs(v)), tm=(v,s)=>Math.abs(v)<1e-9?'':(v<0?' − ':' + ')+(Math.abs(Math.abs(v)-1)<1e-9?'':fmt(Math.abs(v)))+s;
const lde=(ex,p,r)=>`dy/dt ${sg(pP(ex,p))}y = ${fmt(r.q)}`;
const lsolS=(ex,p,r)=>{ const P=pP(ex,p), e=r.q/P, d=p.y0-e; return `y = ${sf(e,1)} ${d<0?'−':'+'} ${sf(Math.abs(d),1)}e^(${nf(-P)}t)`; };
const genS=(ex,p)=>ex.m==='grow'?`y = Ce^(${fmt(p.k)}t)`:ex.m==='decay'?`y = Ce^(−${fmt(p.k)}t)`:`T = ${ex.Ts} + Ce^(−${fmt(p.k)}t)`;
const sepS=(ex,p)=>ex.m==='grow'?`dy/y = ${fmt(p.k)} dt`:ex.m==='decay'?`dy/y = −${fmt(p.k)} dt`:`dT/(T − ${ex.Ts}) = −${fmt(p.k)} dt`;
// homogeneous dy/dx = (x + by)/x through (1, y1): y = vx gives x dv/dx = 1 + (b − 1)v
const hsol=(b,y1,x)=>{ const c=b-1; if(Math.abs(c)<1e-9) return x*Math.log(x)+y1*x; const A=1+c*y1; return x*(A*Math.pow(x,c)-1)/c; };
const hde=b=>`dy/dx = (x${tm(b,'y')})/x`;
const hsolS=(b,y1)=>{ const c=b-1; if(Math.abs(c)<1e-9) return `y = x ln x${tm(y1,'x')}`; return `y = x(${nf(1+c*y1)}x^(${nf(c)}) − 1)/(${nf(c)})`; };
TB.topic({
id:ID, subj:'math', ord:83, short:"dy/dt = ky",
hint:[],
route:[{kw:'euw',s:30},{kw:'lgw',s:24},{re:'d\\s*([a-z])\\s*/\\s*d\\s*t\\s*=\\s*[-−]?\\s*(k|\\d*\\.?\\d*)\\s*\\(?\\s*\\1',kw:'dew',s:16},   // dy/dt = 0.05y, dT/dt = −k(T − 25): a differential equation, not a derivative to evaluate
  {re:'^(?=[\\s\\S]*(differential|diferencial|अवकल|అవకలన|வகைக்கெழு|ಅವಕಲ|ce\\^))(?=[\\s\\S]*(general|particular|family|homogen|linear|order|व्यापक|विशिष्ट|సాధారణ|ప్రత్యేక|பொதுத்|சிறப்புத்|ಸಾಮಾನ್ಯ|ವಿಶಿಷ್ಟ))',s:14},   // general/particular solution of a differential equation beats Trig Equations
  {re:'\\bcool[\\s\\S]*\\b(room|habitaci)|\\b(room|habitaci)[\\s\\S]*\\bcool|enfr[ií][\\s\\S]*habitaci|habitaci[\\s\\S]*enfr[ií]',s:8}],   // tea cooling in a room
formula:'dy/dt = ky  →  y = y₀e^(kt)',
params:{ y0:{l:'p.y0',u:'',min:1,max:10000,step:1}, k:{l:'p.k',u:'',min:0.01,max:1,step:0.01}, t:{l:'p.t',u:'',min:0,max:100,step:0.5},
  m:{l:'p.m',choice:M}, q:{l:'p.q',u:'',min:-500,max:2000,step:0.1}, hb:{l:'p.hb',u:'',min:-2,max:3,step:0.1}, hy:{l:'p.hy',u:'',min:-5,max:5,step:0.1}, hx:{l:'p.hx',u:'',min:1,max:10,step:0.5}, K:{l:'p.K',u:'',min:1,max:20000,step:1}, es:{l:'p.es',u:'',min:1,max:40,step:1} },
examples:[
  {id:'tea',set:Object.assign({y0:90,k:0.1,t:10,q:2.5},H0,{K:100}),m:'cool',Ts:25},
  {id:'town',set:Object.assign({y0:5000,k:0.02,t:20,q:100},H0,{K:20000}),m:'grow'},
  {id:'medicine',set:Object.assign({y0:500,k:0.2,t:6,q:50},H0,{K:1000}),m:'decay'},
  {id:'savings',set:Object.assign({y0:1000,k:0.05,t:10,q:100},H0,{K:5000}),m:'grow'}
],
calc(p){ const n=(k,d)=>{ const v=+p[k]; return isFinite(v)?v:d; }, k=clamp(n('k',0.1),0.01,1), hb=n('hb',1), hy=n('hy',0), hx=clamp(n('hx',5),1,10);
  return {ln2k:Math.LN2/k,mode:md(p.m),q:n('q',0),hb,hy,hx,hyx:hsol(hb,hy,hx)}; },
vals(p,r,ex){ const yu=exT(this,ex,'yu'), tu=exT(this,ex,'tu');
  if(r.mode===4){ const E=euler(ex,p,Math.round(+p.es||5)), y=val(ex,p.y0,p.k,p.t); return [[tx('v.de'),deq(ex,p.k)],['h',fmt(E.h,4)+' '+tu],[tx('v.eu'),sf(E.y,3)+' '+yu],[tx('v.ex'),sf(y,3)+' '+yu],[tx('v.er'),sf(Math.abs(y-E.y),3)+' '+yu]]; }
  if(r.mode===5){ const K=+p.K||1000, P=logi(p.y0,p.k,K,p.t); return [['dP/dt','= '+fmt(p.k)+'P(1 − P/'+fmt(K)+')'],['P₀',sf(p.y0)+' '+yu],['K',sf(K)+' '+yu],['P('+fmt(p.t)+')',sf(P,3)+' '+yu],['dP/dt',sf(p.k*P*(1-P/K),3)+' '+yu+' / '+tu],[tx('v.infl'),'P = K/2 = '+sf(K/2)]]; }
  if(r.mode===3) return [[tx('v.de'),hde(r.hb)],[tx('v.hom'),'F(λx, λy) = F(x, y)'],['y = vx','x dv/dx = 1'+tm(r.hb-1,'v')],['y(1)',fmt(r.hy)],[tx('v.sol'),hsolS(r.hb,r.hy)],['y('+fmt(r.hx)+')',sf(r.hyx,3)]];
  const y=mv(ex,p,r,p.t);
  if(r.mode===2){ const P=pP(ex,p), eq=Math.abs(P)>1e-9?r.q/P:NaN;
    return [[tx('v.de'),lde(ex,p,r)],['P , Q',nf(P)+' , '+fmt(r.q)],[tx('v.if'),'e^('+nf(P)+'t)'],[tx('v.sol'),lsolS(ex,p,r)],[exT(this,ex,'ly')+' (t = '+fmt(p.t)+')',sf(y,1)+' '+yu],[tx(P>0?'v.ss':'v.nss'),P>0?sf(eq,1)+' '+yu:'—']]; }
  if(r.mode===1) return [[tx('v.gen'),genS(ex,p)],[tx('v.part'),solS(ex,p.y0,p.k)],['C',sf(ex.m==='cool'?p.y0-ex.Ts:p.y0)],[tx('v.od'),tx('c.od',{o:1,d:1})],[tx('v.sep'),sepS(ex,p)],[exT(this,ex,'ly')+' (t = '+fmt(p.t)+')',sf(y,ex.m==='cool'?1:undefined)+' '+yu]];
  return [[tx('v.de'),deq(ex,p.k)],[exT(this,ex,'ly')+' (t = 0)',sf(p.y0)+' '+yu],['k',fmt(p.k)+' / '+tu],[tx('p.t')+' t',fmt(p.t)+' '+tu],
    [exT(this,ex,'ly')+' (t = '+fmt(p.t)+')',sf(y,ex.m==='cool'?1:undefined)+' '+yu],[tx('v.rate'),sf(rate(ex,p.k,y))+' '+yu+' / '+tu],[tx(ex.m==='grow'?'v.dbl':'v.half'),fmt(r.ln2k)+' '+tu]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), known=['tea','town','medicine','savings'].includes(ex.id), yu=exT(this,ex,'yu'), tu=exT(this,ex,'tu'), ly=exT(this,ex,'ly'), t=fmt(p.t), k=fmt(p.k), out=[], cool=ex.m==='cool', y=mv(ex,p,r,p.t);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the example's own words are filled in with {placeholders}.
  const Y=v=>Math.abs(v)<0.001&&!cool?S('almost0',{yu}):ex.id==='town'?(Math.round(v)===1?S('person1'):S('personN',{n:sf(Math.round(v))})):sf(v,cool?1:undefined)+' '+yu, t1=known?S('per_'+ex.id):tu.replace(/s$/,'');
  out.push(S(known?ex.id:'tea',{y0:ex.id==='town'?Y(p.y0):ex.id==='tea'?fmt(p.y0):sf(p.y0),Ts:ex.Ts,k:fmt(p.k*100)}));
  if(r.mode===4){ const n=Math.round(+p.es||5), E=euler(ex,p,n), yv=val(ex,p.y0,p.k,p.t);
    out.push(S('euler1'));
    out.push(S(n===1?'euler2one':'euler2',{n,h:fmt(E.h,4),tu,Y:Y(E.y),t,Ye:Y(yv)}));
    out.push(S('tryE')); return out; }
  if(r.mode===5){ const K=+p.K||1000, P=logi(p.y0,p.k,K,p.t);
    out.push(S('logi1',{K:sf(K),yu}));
    out.push(S('logi2',{t,tu,Y:Y(P)}));
    out.push(S('tryL')); return out; }
  if(r.mode===3){ out.push(S('homo1',{tm:tm(r.hb,'y')}));
    out.push(S('homo2',{hy:fmt(r.hy),v:sf(r.hyx,3),x:fmt(r.hx)}));
    out.push(S('tryH')); return out; }
  out.push(S(cool?'deCool':ex.m==='grow'?'deGrow':'deDecay'));
  if(r.mode===2) out.push(S(r.q<0?'extraLoss':'extraIn',{q:fmt(Math.abs(r.q)),yu,t1,t,tu,Y:Y(y)}));
  else { out.push(S(cool?'kCool':'kPct',{k,pc:fmt(p.k*100),t1,t,tu,ly,Y:Y(y)}));
    out.push(cool?(Math.abs(y-ex.Ts)<0.05?S('atRoom',{Ts:ex.Ts}):p.y0<ex.Ts?S('warm',{Ts:ex.Ts}):p.t>0?S('slower',{g:fmt(y-ex.Ts,1)}):S('fast',{g:fmt(y-ex.Ts,1)})):S(ex.m==='grow'?'dbl':'half',{n:fmt(r.ln2k),tu})); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const yu=exT(this,ex,'yu'), tu=exT(this,ex,'tu');
  if(r.mode===4){ const n=Math.round(+p.es||5), E=euler(ex,p,n), y=val(ex,p.y0,p.k,p.t), o={n,h:fmt(E.h,4),E:sf(E.y,3),Y:sf(y,3),e:sf(Math.abs(y-E.y),3),yu,tu,t:fmt(p.t)}; return [tx('te1',o),tx('te2'),tx('te3'),tx('te4',o)]; }
  if(r.mode===5){ const K=+p.K||1000, P=logi(p.y0,p.k,K,p.t), o={K:sf(K),K2:sf(K/2),P:sf(P,3),t:fmt(p.t),k:fmt(p.k),R:sf(p.k*K/4,3),yu,tu,tm:p.y0<K?fmt(Math.log((K-p.y0)/p.y0)/p.k,3):'—'}; return [tx('tl1',o),tx('tl2'),tx(p.y0<K/2?'tl3':'tl3b',o),tx('tl4')]; }
  if(r.mode===3){ const h={b:fmt(r.hb),rhs:'1'+tm(r.hb-1,'v'),y1:fmt(r.hy),x:fmt(r.hx),y:sf(r.hyx,3),sol:hsolS(r.hb,r.hy),de:hde(r.hb)};
    return [tx('h1',h),tx('h2',h),tx('h3',h),tx('h4',h)]; }
  const y=mv(ex,p,r,p.t);
  const v={de:deq(ex,p.k),y0:sf(p.y0),yu,tu,s0:sf(rate(ex,p.k,p.y0)),s1:sf(rate(ex,p.k,y)),t:fmt(p.t),y:sf(y,ex.m==='cool'||r.mode===2?1:undefined),sol:solS(ex,p.y0,p.k),
    gap:fmt(y-ex.Ts,1),dbl:fmt(r.ln2k),r70:fmt(70/(p.k*100)),gen:genS(ex,p),sep:sepS(ex,p)};
  if(r.mode===2){ const P=pP(ex,p); Object.assign(v,{P:nf(P),Q:fmt(r.q),lde:lde(ex,p,r),lsol:lsolS(ex,p,r),eq:Math.abs(P)>1e-9?sf(r.q/P,1):'—'});
    return [tx('l1',v),tx('l2',v),tx('l3',v),tx('l4.'+ex.id,v)]; }
  if(r.mode===1) return [tx('f1',v),tx('f2',v),tx('f3',v),tx('f4',v)];
  return [tx('t1',v),tx('t2',v),tx('t3.'+ex.id,v),tx('t4'),tx('f4',v)]; },
draw(c,W,H,p,r,t,ex){ if(r.mode>=4) return this.drawX(c,W,H,p,r,t,ex); return this.draw0(c,W,H,p,r,t,ex); },
drawX(c,W,H,p,r,t,ex){ const fin=t>=999, T=Math.max(+p.t||0,1), yu=exT(this,ex,'yu'), K=+p.K||1000, n=Math.round(+p.es||5), logis=r.mode===5;
  const F=logis?(tt,y)=>p.k*y*(1-y/K):(tt,y)=>rate(ex,p.k,y), ex_=logis?tt=>logi(p.y0,p.k,K,tt):tt=>val(ex,p.y0,p.k,tt), E=euler(ex,p,n);
  let mn=Infinity, mx=-Infinity; for(let i=0;i<=60;i++){ const v=ex_(T*i/60); mn=Math.min(mn,v); mx=Math.max(mx,v); } if(!logis) E.pts.forEach(q=>{ mn=Math.min(mn,q[1]); mx=Math.max(mx,q[1]); }); else { mn=Math.min(mn,0); mx=Math.max(mx,K*1.05); }
  if(!isFinite(mn)||!isFinite(mx)||mx-mn<1e-9){ mn=0; mx=1; } const pad=(mx-mn)*0.08; mn-=pad; mx+=pad;
  sky(c,W,H); c.save(); const x0=70, x1=620, y0=50, y1=470, X=v=>x0+v/T*(x1-x0), Y=v=>y1-(v-mn)/(mx-mn)*(y1-y0);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0,y1); c.lineTo(x1,y1); c.stroke();
  // slope field
  c.strokeStyle=THEME.grid.replace('0.06','0.45'); c.lineWidth=1.5; for(let i=0;i<=14;i++) for(let j=0;j<=10;j++){ const tt=T*i/14, yy=mn+(mx-mn)*j/10, s=F(tt,yy)*(y1-y0)/(mx-mn)*T/(x1-x0), L=12/Math.sqrt(1+s*s); c.beginPath(); c.moveTo(X(tt)-L,Y(yy)+L*s); c.lineTo(X(tt)+L,Y(yy)-L*s); c.stroke(); }
  if(logis){ c.setLineDash([8,6]); c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(x0,Y(K)); c.lineTo(x1,Y(K)); c.stroke(); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(x0,Y(K/2)); c.lineTo(x1,Y(K/2)); c.stroke(); c.setLineDash([]); label(c,'K = '+sf(K),x1-50,Y(K)-14,THEME.good,13); label(c,'K/2',x1-30,Y(K/2)-14,THEME.gold,13); }
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=100;i++){ const tt=T*i/100; i?c.lineTo(X(tt),Y(ex_(tt))):c.moveTo(X(tt),Y(ex_(tt))); } c.stroke();
  if(!logis){ const k=fin?n:Math.min(n,Math.floor((t%(0.6*(n+2)))/0.6)); c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=k;i++){ const q=E.pts[i]; i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])); } c.stroke();
    for(let i=0;i<=k;i++){ const q=E.pts[i]; c.fillStyle=THEME.force; c.beginPath(); c.arc(X(q[0]),Y(q[1]),4,0,7); c.fill(); } }
  else { const tt=fin?Math.min(+p.t||0,T):T*((t%6)/6), v=ex_(tt); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(tt),Y(v),7,0,7); c.fill(); }
  label(c,'t',x1+12,y1,THEME.muted,13); label(c,sf(p.y0),x0-30,Y(p.y0),THEME.muted,12);
  const Pt=ex_(+p.t||0); readout(c,logis?[M[5],'P('+fmt(p.t)+') = '+sf(Pt,3)+' '+yu,'dP/dt = '+sf(p.k*Pt*(1-Pt/K),3),'P = K/2: dP/dt = kK/4 = '+sf(p.k*K/4,3)]:[M[4],'h = '+fmt(E.h,4)+',  n = '+n,'Euler: '.replace('Euler: ','y'+n+' = ')+sf(E.y,3)+' '+yu,'y('+fmt(p.t)+') = '+sf(ex_(+p.t||0),3)+' '+yu],W-330,20);
  c.restore(); },
draw0(c,W,H,p,r,t,ex){
  const ph=t>=999?1:(t%9)/9, k=clamp((ph-0.05)/0.6,0,1), id=ex.id, yu=exT(this,ex,'yu'), tu=exT(this,ex,'tu');
  sky(c,W,H,THEME.sky,THEME.sky); c.save();
  if(r.mode===3){ // homogeneous: x–y plane, slopes equal along every ray through the origin
    const F=(x,y)=>1+r.hb*y/x, xm=Math.max(r.hx*1.15,2); let lo=-1, hi=1; for(let i=1;i<=40;i++){ const yy=hsol(r.hb,r.hy,0.15+(xm-0.15)*i/40); if(isFinite(yy)){ lo=Math.min(lo,yy); hi=Math.max(hi,yy); } }
    lo=Math.max(lo,-60); hi=Math.min(hi,60); const pad=(hi-lo)*0.1||1; lo-=pad; hi+=pad;
    const gx=70, gy=470, gw=560, gh=400, X=x=>gx+gw*x/xm, Y=y=>gy-gh*(y-lo)/(hi-lo);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.moveTo(gx,clamp(Y(0),gy-gh,gy)); c.lineTo(gx+gw,clamp(Y(0),gy-gh,gy)); c.stroke();
    c.font='800 14px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(xm),gx+gw,gy+16); c.textAlign='right'; c.fillText(fmt(hi,1),gx-6,gy-gh); c.fillText(fmt(lo,1),gx-6,gy);
    label(c,'x',gx+gw-10,clamp(Y(0),gy-gh,gy)-16,THEME.muted,14); label(c,'y',gx+16,gy-gh-14,THEME.muted,14);
    c.save(); c.beginPath(); c.rect(gx,gy-gh,gw,gh); c.clip();
    const rays=[-3,-1.5,-0.5,0.5,1.5,3]; c.setLineDash([3,6]); c.strokeStyle=THEME.muted; c.lineWidth=1; rays.forEach(v=>{ c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(xm),Y(v*xm)); c.stroke(); }); c.setLineDash([]);
    c.strokeStyle=THEME.path; c.lineWidth=2; const sx=gw/xm, sy=gh/(hi-lo);
    for(let i=1;i<=12;i++) for(let j=0;j<=8;j++){ const x=xm*i/12.5, y=lo+(hi-lo)*(j+0.5)/9, m=F(x,y), L=Math.hypot(sx,m*sy)||1, ux=sx/L*10, uy=m*sy/L*10; c.beginPath(); c.moveTo(X(x)-ux,Y(y)+uy); c.lineTo(X(x)+ux,Y(y)-uy); c.stroke(); }
    const xe=0.15+(r.hx-0.15)*k; c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); for(let i=0;i<=100;i++){ const x=0.15+(xe-0.15)*i/100, yy=hsol(r.hb,r.hy,x); i?c.lineTo(X(x),Y(yy)):c.moveTo(X(x),Y(yy)); } c.stroke();
    c.restore();
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(1),clamp(Y(r.hy),gy-gh,gy),7,0,7); c.fill(); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(xe),clamp(Y(hsol(r.hb,r.hy,xe)),gy-gh,gy),7,0,7); c.fill();
    label(c,'(1, '+fmt(r.hy)+')',clamp(X(1)+40,110,600),clamp(Y(r.hy)-22,40,gy-10),THEME.gold,14);
    label(c,'x = '+fmt(r.hx)+' → y = '+sf(r.hyx,3),clamp(X(r.hx)-40,150,560),clamp(Y(r.hyx)-24,40,gy-10),THEME.force,14);
    readout(c,[hde(r.hb),'y = vx  →  x dv/dx = 1'+tm(r.hb-1,'v'),hsolS(r.hb,r.hy)],640,40);
    label(c,tx('c.ray'),800,250,THEME.gold,14); label(c,tx('c.hom'),800,290,THEME.muted,14);
    c.restore(); return; }
  const V=tt=>mv(ex,p,r,tt), RT=y=>r.mode===2?r.q-pP(ex,p)*y:rate(ex,p.k,y);
  const Tm=Math.max(p.t*1.25,4*Math.min(r.ln2k,25),1), y1=V(p.t); let Ymax=Math.max(p.y0,V(Tm),ex.m==='cool'?ex.Ts:0,r.mode===1?(ex.m==='cool'?ex.Ts+2*(p.y0-ex.Ts):2*p.y0):0);
  if(r.mode===2) for(let i=0;i<=20;i++) Ymax=Math.max(Ymax,V(Tm*i/20)); Ymax=Ymax*1.12||1; if(!isFinite(Ymax)) Ymax=1e9;
  const gx=90, gy=455, gw=540, gh=360, X=tt=>gx+gw*tt/Tm, Y=v=>gy-gh*clamp(v/Ymax,-0.05,1.05);
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=4;i++){ c.beginPath(); c.moveTo(gx,gy-gh*i/4); c.lineTo(gx+gw,gy-gh*i/4); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-10); c.lineTo(gx,gy); c.lineTo(gx+gw+10,gy); c.stroke();
  c.font='800 14px '+CF; c.fillStyle=THEME.muted; c.textBaseline='middle'; c.textAlign='right'; c.fillText(sf(Ymax),gx-6,gy-gh); c.fillText('0',gx-6,gy);
  c.textAlign='center'; c.fillText(fmt(Tm),gx+gw,gy+16); c.fillText('0',gx,gy+16);
  label(c,'t ('+tu+')',gx+gw/2,gy+40,THEME.muted,14); label(c,exT(this,ex,'ly')+' ('+yu+')',gx+150,gy-gh-22,THEME.muted,14);
  if(ex.m==='cool'&&r.mode!==2){ c.strokeStyle=THEME.fric; c.setLineDash([6,6]); c.beginPath(); c.moveTo(gx,Y(ex.Ts)); c.lineTo(gx+gw,Y(ex.Ts)); c.stroke(); c.setLineDash([]); label(c,tx('c.room')+' '+ex.Ts+' '+yu,gx+gw-80,Y(ex.Ts)-16,THEME.fric,13); }
  if(r.mode===2){ const P=pP(ex,p); if(P>0&&r.q/P>0&&r.q/P<Ymax){ c.strokeStyle=THEME.fric; c.setLineDash([6,6]); c.beginPath(); c.moveTo(gx,Y(r.q/P)); c.lineTo(gx+gw,Y(r.q/P)); c.stroke(); c.setLineDash([]); label(c,'Q/P = '+sf(r.q/P,1),gx+gw-80,Y(r.q/P)-16,THEME.fric,13); } }
  c.strokeStyle=THEME.path; c.lineWidth=2;
  for(let i=0;i<=13;i++) for(let j=0;j<=7;j++){ const tt=Tm*(i+0.5)/14, yy=Ymax*(j+0.5)/8, m=RT(yy);
    const dx=gw/Tm, dy=m*gh/Ymax, L=Math.hypot(dx,dy)||1, ux=dx/L*11, uy=dy/L*11, px=X(tt), py=Y(yy); c.beginPath(); c.moveTo(px-ux,py+uy); c.lineTo(px+ux,py-uy); c.stroke(); }
  if(r.mode===1){ // the family: one curve for each C, the particular one in colour
    c.save(); c.beginPath(); c.rect(gx,gy-gh,gw+10,gh); c.clip(); c.strokeStyle=THEME.muted; c.lineWidth=2; [0.25,0.5,1.5,2].forEach(s=>{ const s0=ex.m==='cool'?ex.Ts+(p.y0-ex.Ts)*s:p.y0*s; c.beginPath(); for(let i=0;i<=80;i++){ const tt=Tm*i/80, px=X(tt), py=Y(val(ex,s0,p.k,tt)); i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); }); c.restore();
    label(c,tx('c.fam'),gx+gw-90,gy-gh+14,THEME.muted,13); }
  const tEnd=Tm*k; c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath();
  for(let i=0;i<=120;i++){ const tt=tEnd*i/120, px=X(tt), py=Y(V(tt)); i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
  const yd=V(tEnd); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(tEnd),Y(yd),7,0,7); c.fill();
  const bx=X(p.t), by=Y(y1); c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.moveTo(bx,gy); c.lineTo(bx,by); c.stroke(); c.setLineDash([]);
  const m1=RT(y1), dx=gw/Tm, dy=m1*gh/Ymax, L=Math.hypot(dx,dy)||1; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(bx-dx/L*50,by+dy/L*50); c.lineTo(bx+dx/L*50,by-dy/L*50); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(bx,by,7,0,7); c.fill();
  const yS=sf(y1,ex.m==='cool'||r.mode===2?1:undefined);
  label(c,'t = '+fmt(p.t)+' → '+yS+' '+yu,clamp(bx,150,560),clamp(by-28,30,gy-20),THEME.gold,15);
  const P=pP(ex,p);
  readout(c,r.mode===2?[lde(ex,p,r),'IF = e^('+nf(P)+'t)',lsolS(ex,p,r),`t = ${fmt(p.t)} ${tu}: ${yS} ${yu}`]:r.mode===1?[tx('v.gen')+': '+genS(ex,p),'y(0) = '+sf(p.y0)+' → '+solS(ex,p.y0,p.k),sepS(ex,p)]:
    [deq(ex,p.k),solS(ex,p.y0,p.k),`t = ${fmt(p.t)} ${tu}: ${yS} ${yu}`,`dy/dt = ${sf(m1)} ${yu} / ${tu}`],W-310,20);
  // the example's picture
  const cx=800, cy=360;
  if(id==='tea'){ const hot=clamp((y1-ex.Ts)/70,0,1); c.fillStyle='#eeeeee'; rr(c,cx-50,cy-30,100,80,14); c.fill(); c.strokeStyle='#eeeeee'; c.lineWidth=8; c.beginPath(); c.arc(cx+56,cy+8,18,-1.3,1.3); c.stroke();
    c.fillStyle='#8d5524'; c.fillRect(cx-42,cy-24,84,12);
    c.strokeStyle='rgba(200,200,220,'+(0.2+0.6*hot)+')'; c.lineWidth=3; for(let i=0;i<3;i++){ c.beginPath(); for(let s=0;s<=10;s++){ const yy=cy-36-s*6; c.lineTo(cx-20+i*20+6*Math.sin(s*0.8+t*3+i),yy); } c.stroke(); } }
  else if(id==='town'){ const n=clamp(Math.round(3+Math.log10(Math.max(y1,1))*2),3,14); for(let i=0;i<n;i++){ const hx=cx-110+(i%5)*46, hy=cy+40-Math.floor(i/5)*50;
      c.fillStyle=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc'][i%5]; c.fillRect(hx,hy-26,36,26); c.fillStyle='#6d4c41'; c.beginPath(); c.moveTo(hx-4,hy-26); c.lineTo(hx+18,hy-44); c.lineTo(hx+40,hy-26); c.fill(); }
    person(c,cx-130+((t*30)%260),cy+80,0.4,'#ffd166'); }
  else if(id==='medicine'){ const f=clamp(y1/p.y0,0,1); c.fillStyle=THEME.muted; c.beginPath(); c.arc(cx,cy-70,22,0,7); c.fill(); rr(c,cx-34,cy-44,68,120,20); c.fill();
    c.fillStyle='rgba(229,57,53,'+(0.15+0.8*f)+')'; rr(c,cx-26,cy-36,52,104,16); c.fill();
    c.fillStyle='#fff'; rr(c,cx-90,cy+60,40,18,9); c.fill(); c.fillStyle='#e53935'; c.fillRect(cx-70,cy+60,20,18);
    for(let i=0;i<4;i++){ const a=((t*0.4+i/4)%1); c.fillStyle='rgba(229,57,53,'+(1-a)+')'; c.beginPath(); c.arc(cx+40+a*60,cy+10-a*20,4,0,7); c.fill(); } }
  else { const n=clamp(Math.round(4+Math.log2(Math.max(y1/p.y0,1))*3),4,22); c.strokeStyle=THEME.ink; c.lineWidth=3; rr(c,cx-60,cy-70,120,150,16); c.stroke();
    for(let i=0;i<n;i++){ const ox=cx-36+(i%4)*24, oy=cy+64-Math.floor(i/4)*14-(i===n-1?6*Math.abs(Math.sin(t*3)):0); c.fillStyle='#fbc02d'; c.beginPath(); c.ellipse(ox,oy,11,5,0,0,7); c.fill(); c.strokeStyle='#f57f17'; c.lineWidth=1.5; c.stroke(); } }
  label(c,exName(this,ex),cx,cy+120,THEME.ink,15);
  c.restore();
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex), yu=exT(this,ex,'yu'), tu=exT(this,ex,'tu');
  if(r.mode===4){ const n=Math.round(+p.es||5), E=euler(ex,p,n), y1=E.pts[1]; P0[0]={from:true,q:tx('qe1',{n,t:fmt(p.t),de:deq(ex,p.k),y0:sf(p.y0)}),steps:[`h = ${fmt(p.t)} ÷ ${n} = ${fmt(E.h,4)}`,`y₁ = ${sf(p.y0)} + ${fmt(E.h,4)} × (${sf(rate(ex,p.k,p.y0),4)}) = ${sf(y1[1],4)}`,`… y${n} = ${sf(E.y,4)}`],ans:sf(E.y,4)+' '+yu}; }
  if(r.mode===5){ const K=+p.K||1000, P=logi(p.y0,p.k,K,p.t); P0[0]={from:true,q:tx('ql1',{k:fmt(p.k),K:sf(K),P0:sf(p.y0),t:fmt(p.t)}),steps:[`P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt))`,`= ${sf(K)} ÷ (1 + ${fmt((K-p.y0)/p.y0,4)}e^(−${fmt(p.k*p.t,4)}))`],ans:sf(P,3)+' '+yu}; }
  const h5=pick([0.1,0.2,0.5]), y5=pick([1,2,3]); let ya=y5; ya=ya+h5*ya; const ya1=ya; ya=ya+h5*ya;
  const qE={q:tx('qE',{h:h5,y:y5}),steps:[`y₁ = ${y5} + ${h5} × ${y5} = ${fmt(ya1,4)}`,`y₂ = ${fmt(ya1,4)} + ${h5} × ${fmt(ya1,4)} = ${fmt(ya,4)}`,tx('sE',{e:fmt(y5*Math.exp(2*h5),4)})],ans:fmt(ya,4)};
  const K6=pick([100,500,1000]), k6=pick([0.2,0.5,1]);
  const qL={q:tx('qL',{K:K6,k:k6}),steps:[tx('sL1',{K:K6}),`dP/dt = ${k6} × ${K6/2} × (1 − ½) = ${fmt(k6*K6/4)}`],ans:`P = ${K6/2}; ${fmt(k6*K6/4)}`};
  return P0.concat([qE,qL]); },
problems0(p,r,ex){ const yu=exT(this,ex,'yu'), tu=exT(this,ex,'tu');
  if(r.mode===1){ const C=ex.m==='cool'?p.y0-ex.Ts:p.y0;
    const cur={from:true,q:tx('fq1',{gen:genS(ex,p),y0:sf(p.y0)}),steps:[tx('v.gen')+': '+genS(ex,p),'t = 0: '+(ex.m==='cool'?`${sf(p.y0)} = ${ex.Ts} + C`:`${sf(p.y0)} = C × e⁰ = C`)+'  →  C = '+sf(C)],ans:solS(ex,p.y0,p.k)};
    const D=pick([['d²y/dx² + 3(dy/dx)² = x',2,1],['(dy/dx)³ + y = 0',1,3],['(d²y/dx²)² + dy/dx = 0',2,2],['d³y/dx³ + y = sin x',3,1],['(d²y/dx²)³ + (dy/dx)⁴ + y = 0',2,3],['y″ + 5y′ + 6y = 0',2,1]]);
    const q2={q:tx('fq2',{de:D[0]}),steps:[tx('fs2a',{o:D[1]}),tx('fs2b',{d:D[2]})],ans:tx('c.od',{o:D[1],d:D[2]})};
    const m3=pick([2,3,5]), F3=pick([0,1,2,3]);
    const fam=[[`y = Ae^(${m3}x)`,`dy/dx = ${m3}Ae^(${m3}x)`,`dy/dx = ${m3}y`,1],[`y = Ax^${m3}`,`dy/dx = ${m3}Ax^${m3-1}`,`x dy/dx = ${m3}y`,1],
      [`y = Ax + ${m3}B`,`dy/dx = A,  d²y/dx² = 0`,'d²y/dx² = 0',2],[`y = A sin ${m3}x + B cos ${m3}x`,`d²y/dx² = −${m3*m3}(A sin ${m3}x + B cos ${m3}x)`,`d²y/dx² + ${m3*m3}y = 0`,2]][F3];
    const q3={q:tx('fq3',{f:fam[0]}),steps:[tx('fs3',{n:fam[3]}),fam[1]],ans:fam[2]};
    const a4=pick([1,2,3]), b4=pick([1,2,3]);
    const q4={q:tx('fq4',{a:a4,b:b4}),steps:[`y dy = ${a4}x dx`,`y²/2 = ${a4}x²/2 + C;  y(0) = ${b4} → C = ${b4*b4}/2`],ans:`y² = ${a4}x² + ${b4*b4}`};
    return [cur,q2,q3,q4]; }
  if(r.mode===2){ const P=pP(ex,p), e=r.q/P, y=mv(ex,p,r,p.t);
    const cur={from:true,q:tx('lq1',{de:lde(ex,p,r),y0:sf(p.y0),t:fmt(p.t),tu}),steps:['IF = e^(∫P dt) = e^('+nf(P)+'t)',`d/dt (y e^(${nf(P)}t)) = ${fmt(r.q)}e^(${nf(P)}t)  →  y = ${sf(e,1)} + Ce^(${nf(-P)}t)`,`y(0) = ${sf(p.y0)} → ${lsolS(ex,p,r)}`],ans:sf(y,1)+' '+yu};
    const p2=pick([1,2,4]), q2v=pick([4,8,12]);
    const q2={q:tx('lq2',{p:p2,q:q2v}),steps:[`IF = e^(${p2}x);  y e^(${p2}x) = ${fmt(q2v/p2)}e^(${p2}x) + C`,`y(0) = 0 → C = −${fmt(q2v/p2)}`],ans:`y = ${fmt(q2v/p2)}(1 − e^(−${p2}x))`};
    const a3=pick([3,6,9]);
    const q3={q:tx('lq3',{a:a3}),steps:['P = 1/x → IF = e^(ln x) = x',`d/dx (xy) = ${a3}x²  →  xy = ${a3/3}x³ + C`],ans:`y = ${a3/3}x² + C/x`};
    const p4=pick([1,2,3]);
    const q4={q:tx('lq4',{p:p4}),steps:[`IF = e^(${p4}x)`,`d/dx (y e^(${p4}x)) = 1  →  y e^(${p4}x) = x + C`],ans:`y = (x + C)e^(−${p4}x)`};
    return [cur,q2,q3,q4]; }
  if(r.mode===3){ const c1=r.hb-1;
    const cur={from:true,q:tx('hq1',{de:hde(r.hb),y1:fmt(r.hy),x:fmt(r.hx)}),steps:['y = vx:  v + x dv/dx = 1'+tm(r.hb,'v')+'  →  x dv/dx = 1'+tm(c1,'v'),Math.abs(c1)<1e-9?'dv = dx/x  →  v = ln x + C':`dv/(1${tm(c1,'v')}) = dx/x  →  1${tm(c1,'v')} = Ax^(${nf(c1)})`,hsolS(r.hb,r.hy)],ans:'y = '+sf(r.hyx,3)};
    const H2=pick([['(x² + y²)/(xy)',1],['(x + y)/x',1],['(x² + y)/x',0],['(y² − x²)/(2xy)',1],['x + y²',0],['(x³ + y³)/(xy²)',1]]);
    const q2={q:tx('hq2',{f:H2[0]}),steps:[tx('hs2'),tx(H2[1]?'hs2y':'hs2n')],ans:tx(H2[1]?'c.homy':'c.homn')};
    const a3=pick([1,2,3,4]);
    const q3={q:tx('hq3',{a:a3}),steps:[`y = vx:  v + x dv/dx = v + ${a3}`,`dv = ${a3} dx/x  →  v = ${a3} ln x + C`],ans:`y = ${a3}x ln x + Cx`};
    const a4=pick([1,2,3]);
    const q4={q:tx('hq4',{a:a4}),steps:[`y = vx:  x dv/dx = ${a4}v²`,`dv/v² = ${a4} dx/x  →  −1/v = ${a4} ln x + C`],ans:`y = −x/(${a4} ln x + C)`};
    return [cur,q2,q3,q4]; }
  const y=val(ex,p.y0,p.k,p.t), e=ex.m==='cool'?Math.exp(-p.k*p.t):Math.exp((ex.m==='grow'?1:-1)*p.k*p.t);
  const cur={from:true,q:tx('q1.'+ex.id,{y0:sf(p.y0),k:fmt(p.k),t:fmt(p.t),de:deq(ex,p.k),yu,tu}),
    steps:[deq(ex,p.k)+'  →  '+solS(ex,p.y0,p.k),ex.m==='cool'?`T = ${ex.Ts} + ${fmt(p.y0-ex.Ts)} × e^(−${fmt(p.k)} × ${fmt(p.t)}) = ${ex.Ts} + ${fmt(p.y0-ex.Ts)} × ${fmt(e,4)}`:`y = ${sf(p.y0)} × e^(${ex.m==='grow'?'':'−'}${fmt(p.k)} × ${fmt(p.t)}) = ${sf(p.y0)} × ${sf(e,4)}`,`= ${sf(y,ex.m==='cool'?1:undefined)} ${yu}`],
    ans:`${sf(y,ex.m==='cool'?1:undefined)} ${yu}`};
  const A2=pick([100,200,400,800]), k2=pick([0.05,0.1,0.2]), T2=pick([5,10]), y2=A2*Math.exp(-k2*T2);
  const q2={q:tx('q2',{A:A2,k:k2,T:T2}),steps:[`y = ${A2}e^(−${k2}t)`,`y(${T2}) = ${A2} × e^(−${fmt(k2*T2)}) = ${A2} × ${fmt(Math.exp(-k2*T2),4)}`,`y ≈ ${fmt(y2)}`],ans:`y ≈ ${fmt(y2)}`};
  const k3=pick([0.02,0.04,0.05,0.07,0.1]);
  const q3={q:tx('q3',{k:k3}),steps:[tx('s3a'),`e^(${k3}T) = 2  →  T = ln 2 ÷ ${k3} = 0.693 ÷ ${k3}`,`T ≈ ${fmt(Math.LN2/k3)}`],ans:`T ≈ ${fmt(Math.LN2/k3)}`};
  const T0=pick([80,90,95]), Ts=pick([20,25,30]), k4=pick([0.05,0.1]), t4=pick([5,10,20]), y4=Ts+(T0-Ts)*Math.exp(-k4*t4);
  const q4={q:tx('q4',{T0,Ts,k:k4,t:t4}),steps:[`T = Ts + (T₀ − Ts)e^(−kt) = ${Ts} + ${T0-Ts}e^(−${k4}t)`,`T(${t4}) = ${Ts} + ${T0-Ts} × ${fmt(Math.exp(-k4*t4),4)}`,`T ≈ ${fmt(y4,1)} °C`],ans:`T ≈ ${fmt(y4,1)} °C`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const K=x.KW||{}, low=x.raw.toLowerCase();
  const st=low.match(/(\d+)\s*(?:steps|pasos|चरण|అడుగులు|దశలు|படிகள்|படிகளில்|ಹಂತಗಳು|ಹೆಜ್ಜೆ)/); if(st){ setP('es',+st[1],'n = '+st[1]); nums.forEach(n=>{ if(n.v===+st[1]) n.kind='used'; }); }
  const cap=low.match(/(?:carrying capacity|capacidad de carga|वहन क्षमता|వహన సామర్థ్యం|தாங்கு திறன்|ಧಾರಣ ಸಾಮರ್ಥ್ಯ|k\s*=)\D{0,4}(\d+)/); if(cap&&x.has(q,K.lgw||[])){ setP('K',+cap[1],'K = '+cap[1]); nums.forEach(n=>{ if(n.v===+cap[1]) n.kind='used'; }); }
  this.parse0(q,nums,setP,x);
  if(x.has(q,K.euw||[])) setP('m',M[4],tx('c.m4')); else if(x.has(q,K.lgw||[])) setP('m',M[5],tx('c.m5')); },
parse0(q,nums,setP,x){ const raw=x.raw, after=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'');
  const K=x.KW||{}; let mode=null; if(x.has(q,K.hom||[])) mode=3; else if(x.has(q,K.lin||[])) mode=2; else if(x.has(q,K.fam||[])) mode=1;
  if(mode!=null&&md(x.p.m)!==mode) setP('m',M[mode],tx('c.m'+mode));
  if(mode===3){ const qq=q.replace(/−/g,'-'), b=qq.match(/\(\s*x\s*([+-])\s*(\d*\.?\d*)\s*y\s*\)\s*\/\s*x/), y1=qq.match(/y\s*\(\s*1\s*\)\s*=\s*(-?\d*\.?\d+)/), xe=qq.match(/(?:^|[^a-z/(])x\s*=\s*(\d*\.?\d+)/);
    if(b) setP('hb',(b[1]==='-'?-1:1)*(b[2]===''?1:+b[2])); if(y1) setP('hy',+y1[1],'y(1) = '+y1[1]); if(xe) setP('hx',+xe[1],'x = '+xe[1]);
    nums.forEach(n=>{ n.kind='used'; }); return; }
  const qm=q.match(/(?:^|[^a-z])q\s*=\s*(-?\d*\.?\d+)/); if(qm){ setP('q',+qm[1],'Q = '+qm[1]); nums.forEach(n=>{ if(n.v===Math.abs(+qm[1])) n.kind='used'; }); }
  const free=nums.filter(n=>n.kind!=='used');
  // rate: "k = 0.1", "dy/dt = −0.2y", or a percentage ("2% per year" → k = 0.02)
  let km=q.match(/\bk\s*=\s*(\d*\.?\d+)/)||q.match(/d\s*[a-z]\s*\/\s*d\s*t\s*=\s*[-−]?\s*(\d*\.?\d+)\s*\(?\s*[a-z]/);
  if(km){ setP('k',+km[1],'k = '+fmt(+km[1])); free.forEach(n=>{ if(n.v===+km[1]) n.kind='used'; }); }
  else { const pc=free.find(n=>PCTW.test(after(n))); if(pc){ setP('k',pc.v/100,pc.v+'% → k = '+fmt(pc.v/100)); pc.kind='used'; } }
  const tm=nums.find(n=>n.kind!=='used'&&TIMEW.test(after(n).toLowerCase())); if(tm){ setP('t',tm.v,tx('p.t')+' = '+fmt(tm.v)+' '+exT(this,x.ex,'tu')); tm.kind='used'; }
  const st=nums.find(n=>n.kind!=='used'&&!PCTW.test(after(n))); if(st){ setP('y0',st.v,exT(this,x.ex,'ly')+' = '+fmt(st.v)+' '+exT(this,x.ex,'yu')); st.kind='used'; } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en", "Euler's method for a cooling cup of tea with 8 steps on the slope field", "tea", {"m": "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "es": 8}],
  ["es", "método de Euler para el ahorro con 4 pasos", "savings", {"m": "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "es": 4}],
  ["hi", "ऑयलर विधि: दवा का क्षय, 10 चरण", "medicine", {"m": "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "es": 10}],
  ["te", "ఆయిలర్ పద్ధతి: టీ చల్లబడటం, 6 అడుగులు", "tea", {"m": "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "es": 6}],
  ["ta", "ஆய்லர் முறை: நகர மக்கள்தொகை, 12 படிகள்", "town", {"m": "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "es": 12}],
  ["kn", "ಆಯ್ಲರ್ ವಿಧಾನ: ಉಳಿತಾಯ, 5 ಹಂತಗಳು", "savings", {"m": "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "es": 5}],
  ["en", "logistic model of a town population with carrying capacity 30000", "town", {"m": "dP/dt = kP(1 − P/K)"}],
  ["es", "modelo logístico de la población de un pueblo, capacidad de carga", "town", {"m": "dP/dt = kP(1 − P/K)"}],
  ["hi", "लॉजिस्टिक मॉडल: कस्बे की जनसंख्या, वहन क्षमता", "town", {"m": "dP/dt = kP(1 − P/K)"}],
  ["te", "లాజిస్టిక్ నమూనా: పట్టణ జనాభా, వహన సామర్థ్యం", "town", {"m": "dP/dt = kP(1 − P/K)"}],
  ["ta", "லாஜிஸ்டிக் மாதிரி: நகர மக்கள்தொகை, தாங்கு திறன்", "town", {"m": "dP/dt = kP(1 − P/K)"}],
  ["kn", "ಲಾಜಿಸ್ಟಿಕ್ ಮಾದರಿ: ಪಟ್ಟಣದ ಜನಸಂಖ್ಯೆ, ಧಾರಣ ಸಾಮರ್ಥ್ಯ", "town", {"m": "dP/dt = kP(1 − P/K)"}],
  ["en","cup of tea at 90 °C cools in a room at 25 °C, k = 0.1, after 10 minutes: newton's law of cooling","tea",{"y0":90,"k":0.1,"t":10}],
  ["en","a town of 5000 people grows at 2% per year: differential equation, population after 20 years","town",{"y0":5000,"k":0.02,"t":20}],
  ["en","500 mg of medicine leaves the body, dy/dt = −0.2y, how much after 6 hours?","medicine",{"y0":500,"k":0.2,"t":6}],
  ["en","savings of 1000 grow continuously at 5% a year for 10 years","savings",{"y0":1000,"k":0.05,"t":10}],
  ["es","té a 80 °C se enfría en una habitación a 25 °C, k = 0.05, después de 20 minutos: ley de enfriamiento de Newton","tea",{"y0":80,"k":0.05,"t":20}],
  ["hi","दवा 400 mg शरीर से निकलती है, अवकल समीकरण dy/dt = −0.3y, 5 घंटे बाद","medicine",{"y0":400,"k":0.3,"t":5}],
  ["te","పట్టణ జనాభా 8000, ఏటా 3% పెరుగుదల, అవకలన సమీకరణం, 15 సంవత్సరాల తర్వాత","town",{"y0":8000,"k":0.03,"t":15}],
  ["ta","தேநீர் 90 °C, அறை 25 °C, k = 0.1, 10 நிமிடம் கழித்து: நியூட்டனின் குளிர்வு விதி","tea",{"y0":90,"k":0.1,"t":10}],
  ["kn","ಉಳಿತಾಯ 2000 ನಿರಂತರವಾಗಿ ವರ್ಷಕ್ಕೆ 4% ಬೆಳೆಯುತ್ತದೆ, 12 ವರ್ಷಗಳ ನಂತರ, ಅವಕಲ ಸಮೀಕರಣ","savings",{"y0":2000,"k":0.04,"t":12}],
  ["en","general solution y = Ce^(kt) and the particular solution for a town of 5000 people, k = 0.02, after 20 years: family of curves of a differential equation","town",{"y0":5000,"k":0.02,"t":20,"m":"y = Ce^(kt)"}],
  ["en","linear differential equation dy/dt + Py = Q: medicine 500 mg, k = 0.2, IV drip q = 50 mg per hour, after 6 hours, integrating factor","medicine",{"y0":500,"k":0.2,"t":6,"q":50,"m":"dy/dt + Py = Q"}],
  ["en","homogeneous differential equation dy/dx = (x + y)/x with y(1) = 0: find y at x = 5","medicine",{"hb":1,"hy":0,"hx":5,"m":"dy/dx = F(y/x)"}],
  ["es","solución general y = Ce^(kt) y solución particular para un pueblo de 5000 personas, k = 0.02, después de 20 años: familia de curvas, ecuación diferencial","town",{"y0":5000,"k":0.02,"t":20,"m":"y = Ce^(kt)"}],
  ["es","ecuación diferencial lineal dy/dt + Py = Q: medicamento 500 mg, k = 0.2, goteo q = 50 mg por hora, después de 6 horas, factor integrante","medicine",{"y0":500,"k":0.2,"t":6,"q":50,"m":"dy/dt + Py = Q"}],
  ["es","ecuación diferencial homogénea dy/dx = (x + y)/x con y(1) = 0: halla y en x = 5","medicine",{"hb":1,"hy":0,"hx":5,"m":"dy/dx = F(y/x)"}],
  ["hi","व्यापक हल y = Ce^(kt) और विशिष्ट हल: कस्बे की जनसंख्या 5000, k = 0.02, 20 साल बाद, अवकल समीकरण","town",{"y0":5000,"k":0.02,"t":20,"m":"y = Ce^(kt)"}],
  ["hi","रैखिक अवकल समीकरण dy/dt + Py = Q: दवा 500 mg, k = 0.2, ड्रिप q = 50 mg प्रति घंटा, 6 घंटे बाद, समाकलन गुणक","medicine",{"y0":500,"k":0.2,"t":6,"q":50,"m":"dy/dt + Py = Q"}],
  ["hi","समघात अवकल समीकरण dy/dx = (x + y)/x, y(1) = 0, x = 5 पर y ज्ञात कीजिए","medicine",{"hb":1,"hy":0,"hx":5,"m":"dy/dx = F(y/x)"}],
  ["te","సాధారణ సాధన y = Ce^(kt), ప్రత్యేక సాధన: పట్టణ జనాభా 5000, k = 0.02, 20 సంవత్సరాల తర్వాత, అవకలన సమీకరణం","town",{"y0":5000,"k":0.02,"t":20,"m":"y = Ce^(kt)"}],
  ["te","రేఖీయ అవకలన సమీకరణం dy/dt + Py = Q: మందు 500 mg, k = 0.2, డ్రిప్ q = 50 mg గంటకు, 6 గంటల తర్వాత, సమాకలన గుణకం","medicine",{"y0":500,"k":0.2,"t":6,"q":50,"m":"dy/dt + Py = Q"}],
  ["te","సమఘాత అవకలన సమీకరణం dy/dx = (x + y)/x, y(1) = 0, x = 5 వద్ద y కనుగొనండి","medicine",{"hb":1,"hy":0,"hx":5,"m":"dy/dx = F(y/x)"}],
  ["ta","பொதுத் தீர்வு y = Ce^(kt), சிறப்புத் தீர்வு: நகர மக்கள்தொகை 5000, k = 0.02, 20 ஆண்டுகள் கழித்து, வகைக்கெழுச் சமன்பாடு","town",{"y0":5000,"k":0.02,"t":20,"m":"y = Ce^(kt)"}],
  ["ta","நேரியல் வகைக்கெழுச் சமன்பாடு dy/dt + Py = Q: மருந்து 500 mg, k = 0.2, சொட்டு q = 50 mg மணிக்கு, 6 மணி நேரம் கழித்து, தொகையிடும் காரணி","medicine",{"y0":500,"k":0.2,"t":6,"q":50,"m":"dy/dt + Py = Q"}],
  ["ta","சமபடித்தான வகைக்கெழுச் சமன்பாடு dy/dx = (x + y)/x, y(1) = 0, x = 5 இல் y காண்க","medicine",{"hb":1,"hy":0,"hx":5,"m":"dy/dx = F(y/x)"}],
  ["kn","ಸಾಮಾನ್ಯ ಪರಿಹಾರ y = Ce^(kt), ವಿಶಿಷ್ಟ ಪರಿಹಾರ: ಪಟ್ಟಣದ ಜನಸಂಖ್ಯೆ 5000, k = 0.02, 20 ವರ್ಷಗಳ ನಂತರ, ಅವಕಲ ಸಮೀಕರಣ","town",{"y0":5000,"k":0.02,"t":20,"m":"y = Ce^(kt)"}],
  ["kn","ರೇಖೀಯ ಅವಕಲ ಸಮೀಕರಣ dy/dt + Py = Q: ಔಷಧ 500 mg, k = 0.2, ಡ್ರಿಪ್ q = 50 mg ಗಂಟೆಗೆ, 6 ಗಂಟೆಗಳ ನಂತರ, ಅನುಕಲನ ಅಪವರ್ತನ","medicine",{"y0":500,"k":0.2,"t":6,"q":50,"m":"dy/dt + Py = Q"}],
  ["kn","ಏಕರೂಪ ಅವಕಲ ಸಮೀಕರಣ dy/dx = (x + y)/x, y(1) = 0, x = 5 ಆದಾಗ y ಕಂಡುಹಿಡಿಯಿರಿ","medicine",{"hb":1,"hy":0,"hx":5,"m":"dy/dx = F(y/x)"}]
],
i18n:{
 en:{
  "sw.almost0":"almost 0 {yu}","sw.person1":"1 person","sw.personN":"{n} people","sw.per_tea":"min","sw.per_town":"year","sw.per_medicine":"h","sw.per_savings":"year","sw.tea":"A cup of tea at {y0} °C cools in a {Ts} °C room.","sw.town":"A town has {y0} and grows by about {k} % a year.","sw.medicine":"A patient has {y0} mg of a medicine in the body; it leaves at a rate of {k} % per hour. (General science only: always follow the doctor.)","sw.savings":"Savings of {y0} units grow by {k} % a year, added all the time.","sw.euler1":"A <b>differential equation</b> tells how fast something changes. <b>Euler's method</b> walks forward in small steps: new value = old value + step × rate.","sw.euler2one":"With {n} step of {h} {tu} we reach {Y} at t = {t}. The exact answer is {Ye}.","sw.euler2":"With {n} steps of {h} {tu} we reach {Y} at t = {t}. The exact answer is {Ye}.","sw.tryE":"Try it: use more steps and watch the step path hug the true curve.","sw.logi1":"Real growth slows down when space or food runs short. The most the place can hold is K = {K} {yu}.","sw.logi2":"Growth is fast at first, slowest near the limit: after {t} {tu} we have about <b>{Y}</b>.","sw.tryL":"Try it: change K and watch the S-shaped curve flatten at a new height.","sw.homo1":"This mode studies a different kind of rule, dy/dx = (x{tm}) ÷ x, solved by writing y = v × x.","sw.homo2":"Starting from y = {hy} at x = 1, the solution gives y = <b>{v}</b> at x = {x}.","sw.tryH":"Try it: change the starting value and watch the curve move.","sw.deCool":"A <b>differential equation</b> is a rule for how fast something changes. Here: the rate depends on the gap between the tea and the room. Bigger gap, faster cooling.","sw.deGrow":"A <b>differential equation</b> is a rule for how fast something changes. Here: the rate depends on how much there is now. More now means faster growth.","sw.deDecay":"A <b>differential equation</b> is a rule for how fast something changes. Here: the rate depends on how much there is now. More now means faster loss.","sw.extraLoss":"An extra steady loss of {q} {yu} per {t1} is added. After {t} {tu}: <b>{Y}</b>.","sw.extraIn":"An extra steady input of {q} {yu} per {t1} is added. After {t} {tu}: <b>{Y}</b>.","sw.kCool":"The rate number is k = {k} per {t1}. After {t} {tu} the {ly} is <b>{Y}</b>.","sw.kPct":"The rate number is k = {k} ({pc} %) per {t1}. After {t} {tu} the {ly} is <b>{Y}</b>.","sw.atRoom":"The tea has reached room temperature, {Ts} °C: no gap, no more change.","sw.warm":"The tea starts colder than the room, so it <b>warms up</b> toward {Ts} °C, fast at first and then slowly.","sw.slower":"Now the gap to the room is {g} °C, so it cools more slowly than at first.","sw.fast":"The gap to the room is {g} °C now, so it starts cooling fast.","sw.dbl":"It doubles every {n} {tu}, whatever the starting amount.","sw.half":"It halves every {n} {tu}, whatever the starting amount.","sw.try":"Try it: move the time slider and watch the dot slide along the curve.",
  "p.K":"K: carrying capacity (logistic)","p.es":"Euler steps n","c.m4":"Euler's method","c.m5":"logistic model","v.eu":"Euler estimate","v.ex":"exact value","v.er":"error","v.infl":"fastest growth at","te1":"Euler's method with n = {n} steps of h = {h} {tu}: the estimate at t = {t} is {E} {yu}; the exact solution gives {Y} {yu} (error {e}).","te2":"Each step follows the slope field: yₙ₊₁ = yₙ + h·f(tₙ, yₙ). It walks along tangent lines, so it drifts when the curve bends.","te3":"Ask: what happens to the error if you halve h? (It roughly halves: Euler's method is first order.)","te4":"Euler's method is how computers and calculators solve equations they cannot solve by formula — weather, orbits, epidemics — with very small steps.","tl1":"Logistic growth: dP/dt = {k}P(1 − P/{K}). Growth is nearly exponential while P is small, then slows as P nears the carrying capacity K = {K}. Now P({t}) = {P} {yu}.","tl2":"Separating variables and using partial fractions gives P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt)). As t → ∞, P → K whatever P₀ > 0 is.","tl3":"The growth rate is greatest when P = K/2 = {K2} (the inflection point), reached at t = {tm} {tu}; the maximum rate is kK/4 = {R} {yu}/{tu}.","tl3b":"Here P₀ is already above K/2, so the curve has no inflection ahead: it bends towards K at once. The fastest possible rate would be kK/4 = {R}.","tl4":"Ask: if P₀ > K, what does the slope field say? (dP/dt < 0: the population falls back to K.)","qe1":"On the board: {de}, y(0) = {y0}. Use Euler's method with {n} steps to estimate y at t = {t}.","ql1":"On the board: dP/dt = {k}P(1 − P/{K}), P(0) = {P0}. Find P({t}).","qE":"dy/dt = y, y(0) = {y}. Use two Euler steps of h = {h} to estimate y({h}·2).","sE":"Exact: {e} — Euler underestimates because y is curving up.","qL":"dP/dt = {k}P(1 − P/{K}). At what population is the growth fastest, and what is that rate?","sL1":"dP/dt = kP − kP²/K is a downward parabola in P with its top at P = K/2 = {K}/2.",
  "name":"Differential Equations: Growth & Decay","fsub":"the rate of change is proportional to the amount: grows if k > 0 · decay: dy/dt = −ky · cooling: dT/dt = −k(T − Ts)",
  "idea":"When something changes at a rate proportional to how much there is, it grows or shrinks exponentially. The slope field shows the rate everywhere; the solution curve follows it.",
  "p.y0":"start amount y₀","p.k":"k: rate constant","p.t":"time",
  "ex.tea":"🍵 Tea cooling in a room","ex.town":"🏘️ Town population","ex.medicine":"💊 Medicine leaving the body","ex.savings":"🏦 Savings growing",
  "tea.ly":"tea temperature","tea.yu":"°C","tea.tu":"min",
  "town.ly":"population","town.yu":"people","town.tu":"years",
  "medicine.ly":"medicine left","medicine.yu":"mg","medicine.tu":"h",
  "savings.ly":"savings","savings.yu":"units","savings.tu":"years",
  "v.de":"equation","v.rate":"rate now (slope)","v.dbl":"doubling time","v.half":"halving time",
  "c.room":"room",
  "t1":"{de}: the rate depends on the amount now. At the start ({y0} {yu}) it changes by {s0} {yu} per {tu}; at t = {t} {tu} by {s1} {yu} per {tu}.",
  "t2":"Solving the equation gives {sol}. After {t} {tu}: {y} {yu}.",
  "t3.tea":"Ask: why does the tea cool fast at first and slowly later? (The rate depends on the gap to the room, now {gap} °C, and the gap keeps shrinking.)",
  "t3.town":"Ask: how long does the town take to double? (ln 2 ÷ k = {dbl} years, whatever the start.) Real towns slow down when space and water run short.",
  "t3.medicine":"Ask: the amount halves every {dbl} h. Why are doses spaced out in time? (In general terms only: always follow the doctor's instructions.)",
  "t3.savings":"Ask: the rule of 70 says the doubling time ≈ 70 ÷ (rate in %) = {r70} years. How close is it to ln 2 ÷ k = {dbl} years?",
  "t4":"Each short line in the slope field shows the slope dy/dt at that point. The solution curve follows the lines, like a leaf carried along a stream.",
  "q1.tea":"On the board: {de}, tea starts at {y0} °C in a room at 25 °C. What is its temperature after {t} min?",
  "q1.town":"On the board: {de}, a town starts with {y0} people. What is its population after {t} years?",
  "q1.medicine":"On the board: {de}, a dose of {y0} mg is in the body. How much is left after {t} h?",
  "q1.savings":"On the board: {de}, savings of {y0} units grow continuously. How much are they after {t} years?",
  "q2":"dy/dt = −{k}y and y = {A} at t = 0. Find y when t = {T}.",
  "q3":"An amount grows with dy/dt = {k}y. How long does it take to double?",
  "s3a":"Doubling means y = 2y₀, so 2y₀ = y₀e^(kT).",
  "q4":"A drink at {T0} °C is left in a room at {Ts} °C, with dT/dt = −{k}(T − {Ts}) per minute. Find its temperature after {t} min.",
  "p.m":"equation type","p.q":"Q (linear form)","p.hb":"b in (x + by)/x",
  "p.hy":"y at x = 1","p.hx":"x at the end","v.hom":"homogeneous test",
  "v.sol":"solution","v.if":"integrating factor","v.ss":"steady state Q/P",
  "v.nss":"steady state","v.gen":"general solution","v.part":"particular solution",
  "v.od":"order, degree","v.sep":"variables separated","c.od":"order {o}, degree {d}",
  "c.m1":"general and particular solutions","c.m2":"linear form, integrating factor","c.m3":"homogeneous: put y = vx",
  "c.fam":"one curve for each C","c.ray":"same slope along each ray","c.hom":"F(λx, λy) = F(x, y)",
  "f1":"General solution {gen}: one curve for every constant C. The start value ({y0} {yu} at t = 0) picks one curve, the particular solution {sol}.","f2":"Formation: differentiate the family {gen} once and eliminate C; you get back {de}. One arbitrary constant gives a first-order equation, two constants a second-order one.","f3":"Order = the highest derivative in the equation (here 1). Degree = the power of that highest derivative once the equation is a polynomial in derivatives (here 1).",
  "f4":"Variables separable: {sep}. Integrate both sides (a logarithm on the left), add one constant, then solve: {gen}.","l1":"Linear form: {lde}, so P = {P} and Q = {Q} (in general P and Q can be functions of t).","l2":"Integrating factor IF = e^(∫P dt) = e^({P}t). Multiplying by it turns the left side into one derivative: d/dt (y × IF) = Q × IF.",
  "l3":"Integrate and use the start value: {lsol}. At t = {t} {tu}: {y} {yu}.","l4.tea":"Q = k × room temperature gives back Newton's cooling; a bigger Q is like a warmer keeping the cup hot. The curve settles at Q/P = {eq} {yu}.","l4.town":"Q is the number of people moving in each year: migration adds a steady push on top of the growth.",
  "l4.medicine":"Q is an IV drip in mg per hour: the level settles at the steady state Q/P = {eq} {yu}, where the drip balances what the body removes.","l4.savings":"Q is the money added each year: interest (the Py term) and deposits (Q) build the balance together.","h1":"{de}: the right side depends only on y/x, so the equation is homogeneous: F(λx, λy) = F(x, y).",
  "h2":"Put y = vx, so dy/dx = v + x dv/dx. Then x dv/dx = {rhs}, and the variables separate.","h3":"The solution through (1, {y1}) is {sol}. At x = {x}, y = {y}.","h4":"Look at the slope field: along every straight line through the origin the slopes are equal. That is the mark of a homogeneous equation.",
  "fq1":"On the board: the general solution is {gen}. Find C and the particular solution when the value at t = 0 is {y0}.","fq2":"Find the order and the degree of {de}.","fs2a":"highest derivative → order {o}",
  "fs2b":"power of that derivative → degree {d}","fq3":"Form the differential equation of the family {f} (A and B are arbitrary constants).","fs3":"{n} arbitrary constant(s): differentiate {n} time(s), then eliminate them",
  "fq4":"Solve dy/dx = {a}x/y with y(0) = {b} by separating the variables.","lq1":"On the board: {de} with the value {y0} at t = 0. Use the integrating factor to find the value at t = {t} {tu}.","lq2":"Solve dy/dx + {p}y = {q} with y(0) = 0.",
  "lq3":"Solve dy/dx + y/x = {a}x for x > 0.","lq4":"Solve dy/dx + {p}y = e^(−{p}x).","hq1":"On the board: {de} with y(1) = {y1}. Find y at x = {x}.",
  "hq2":"Is dy/dx = {f} a homogeneous equation?","hs2":"Replace x by λx and y by λy","hs2y":"λ cancels: F(λx, λy) = F(x, y)",
  "hs2n":"λ does not cancel: F(λx, λy) ≠ F(x, y)","c.homy":"yes, homogeneous","c.homn":"no, not homogeneous",
  "hq3":"Solve the homogeneous equation dy/dx = y/x + {a} for x > 0.","hq4":"Solve the homogeneous equation dy/dx = y/x + {a}(y/x)² for x > 0."
 },
 es:{
  "sw.almost0":"casi 0 {yu}","sw.person1":"1 persona","sw.personN":"{n} personas","sw.per_tea":"min","sw.per_town":"año","sw.per_medicine":"h","sw.per_savings":"año","sw.tea":"Una taza de té a {y0} °C se enfría en una habitación a {Ts} °C.","sw.town":"Un pueblo tiene {y0} y crece alrededor de un {k} % al año.","sw.medicine":"Un paciente tiene {y0} mg de un medicamento en el cuerpo; sale a un ritmo del {k} % por hora. (Solo ciencia general: sigue siempre al médico.)","sw.savings":"Unos ahorros de {y0} unidades crecen un {k} % al año, sumado de forma continua.","sw.euler1":"Una <b>ecuación diferencial</b> dice lo rápido que cambia algo. El <b>método de Euler</b> avanza a pasos pequeños: valor nuevo = valor viejo + paso × ritmo.","sw.euler2one":"Con {n} paso de {h} {tu} llegamos a {Y} en t = {t}. La respuesta exacta es {Ye}.","sw.euler2":"Con {n} pasos de {h} {tu} llegamos a {Y} en t = {t}. La respuesta exacta es {Ye}.","sw.tryE":"Pruébalo: usa más pasos y mira cómo el camino de pasos se pega a la curva verdadera.","sw.logi1":"El crecimiento real se frena cuando falta espacio o comida. Lo máximo que cabe en el lugar es K = {K} {yu}.","sw.logi2":"El crecimiento es rápido al principio y más lento cerca del límite: tras {t} {tu} tenemos unas <b>{Y}</b>.","sw.tryL":"Pruébalo: cambia K y mira cómo la curva en forma de S se aplana a una nueva altura.","sw.homo1":"Este modo estudia otro tipo de regla, dy/dx = (x{tm}) ÷ x, que se resuelve escribiendo y = v × x.","sw.homo2":"Empezando en y = {hy} en x = 1, la solución da y = <b>{v}</b> en x = {x}.","sw.tryH":"Pruébalo: cambia el valor inicial y mira cómo se mueve la curva.","sw.deCool":"Una <b>ecuación diferencial</b> es una regla de lo rápido que cambia algo. Aquí el ritmo depende de la diferencia entre el té y la habitación. Más diferencia, enfriamiento más rápido.","sw.deGrow":"Una <b>ecuación diferencial</b> es una regla de lo rápido que cambia algo. Aquí el ritmo depende de cuánto hay ahora. Más ahora significa crecer más rápido.","sw.deDecay":"Una <b>ecuación diferencial</b> es una regla de lo rápido que cambia algo. Aquí el ritmo depende de cuánto hay ahora. Más ahora significa perder más rápido.","sw.extraLoss":"Se añade una pérdida fija extra de {q} {yu} por {t1}. Tras {t} {tu}: <b>{Y}</b>.","sw.extraIn":"Se añade un aporte fijo extra de {q} {yu} por {t1}. Tras {t} {tu}: <b>{Y}</b>.","sw.kCool":"El número del ritmo es k = {k} por {t1}. Tras {t} {tu}, el valor de {ly} es <b>{Y}</b>.","sw.kPct":"El número del ritmo es k = {k} ({pc} %) por {t1}. Tras {t} {tu}, el valor de {ly} es <b>{Y}</b>.","sw.atRoom":"El té ha llegado a la temperatura de la habitación, {Ts} °C: sin diferencia ya no cambia.","sw.warm":"El té empieza más frío que la habitación, así que se <b>calienta</b> hacia {Ts} °C, rápido al principio y luego despacio.","sw.slower":"Ahora la diferencia con la habitación es de {g} °C, así que se enfría más despacio que al principio.","sw.fast":"La diferencia con la habitación es ahora de {g} °C, así que empieza a enfriarse rápido.","sw.dbl":"Se duplica cada {n} {tu}, sea cual sea la cantidad inicial.","sw.half":"Se reduce a la mitad cada {n} {tu}, sea cual sea la cantidad inicial.","sw.try":"Pruébalo: mueve el control del tiempo y mira cómo el punto se desliza por la curva.",
  "p.K":"K: capacidad de carga (logística)","p.es":"pasos de Euler n","c.m4":"método de Euler","c.m5":"modelo logístico","v.eu":"estimación de Euler","v.ex":"valor exacto","v.er":"error","v.infl":"crecimiento más rápido en","te1":"Método de Euler con n = {n} pasos de h = {h} {tu}: la estimación en t = {t} es {E} {yu}; la solución exacta da {Y} {yu} (error {e}).","te2":"Cada paso sigue el campo de pendientes: yₙ₊₁ = yₙ + h·f(tₙ, yₙ). Avanza por rectas tangentes, así que se desvía cuando la curva se dobla.","te3":"Pregunta: ¿qué pasa con el error si reduces h a la mitad? (Se reduce más o menos a la mitad: Euler es de primer orden.)","te4":"Con el método de Euler las computadoras resuelven ecuaciones sin fórmula —clima, órbitas, epidemias— usando pasos muy pequeños.","tl1":"Crecimiento logístico: dP/dt = {k}P(1 − P/{K}). Con P pequeño crece casi exponencialmente; luego se frena al acercarse a la capacidad de carga K = {K}. Ahora P({t}) = {P} {yu}.","tl2":"Separando variables y con fracciones parciales: P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt)). Cuando t → ∞, P → K para cualquier P₀ > 0.","tl3":"La rapidez de crecimiento es máxima cuando P = K/2 = {K2} (punto de inflexión), en t = {tm} {tu}; el máximo es kK/4 = {R} {yu}/{tu}.","tl3b":"Aquí P₀ ya supera K/2, así que no hay inflexión por delante: la curva se dobla hacia K enseguida. La rapidez máxima posible sería kK/4 = {R}.","tl4":"Pregunta: si P₀ > K, ¿qué dice el campo de pendientes? (dP/dt < 0: la población baja hasta K.)","qe1":"En la pizarra: {de}, y(0) = {y0}. Usa el método de Euler con {n} pasos para estimar y en t = {t}.","ql1":"En la pizarra: dP/dt = {k}P(1 − P/{K}), P(0) = {P0}. Halla P({t}).","qE":"dy/dt = y, y(0) = {y}. Usa dos pasos de Euler con h = {h} para estimar y({h}·2).","sE":"Exacto: {e}; Euler se queda corto porque y se curva hacia arriba.","qL":"dP/dt = {k}P(1 − P/{K}). ¿Con qué población el crecimiento es más rápido y cuál es esa rapidez?","sL1":"dP/dt = kP − kP²/K es una parábola hacia abajo en P con su máximo en P = K/2 = {K}/2.",
  "name":"Ecuaciones diferenciales: crecimiento y decaimiento","fsub":"la tasa de cambio es proporcional a la cantidad: crece si k > 0 · decaimiento: dy/dt = −ky · enfriamiento: dT/dt = −k(T − Ts)",
  "idea":"Cuando algo cambia a un ritmo proporcional a la cantidad que hay, crece o disminuye de forma exponencial. El campo de pendientes muestra el ritmo en cada punto; la curva solución lo sigue.",
  "p.y0":"cantidad inicial y₀","p.k":"k: constante de tasa","p.t":"tiempo",
  "ex.tea":"🍵 Té que se enfría","ex.town":"🏘️ Población de un pueblo","ex.medicine":"💊 Medicamento que sale del cuerpo","ex.savings":"🏦 Ahorros que crecen",
  "tea.ly":"temperatura del té","tea.yu":"°C","tea.tu":"min",
  "town.ly":"población","town.yu":"personas","town.tu":"años",
  "medicine.ly":"medicamento restante","medicine.yu":"mg","medicine.tu":"h",
  "savings.ly":"ahorros","savings.yu":"unidades","savings.tu":"años",
  "v.de":"ecuación","v.rate":"ritmo ahora (pendiente)","v.dbl":"tiempo de duplicación","v.half":"tiempo de reducción a la mitad",
  "c.room":"habitación",
  "t1":"{de}: el ritmo depende de la cantidad actual. Al inicio ({y0} {yu}) cambia {s0} {yu} por {tu}; en t = {t} {tu}, {s1} {yu} por {tu}.",
  "t2":"Al resolver la ecuación se obtiene {sol}. Después de {t} {tu}: {y} {yu}.",
  "t3.tea":"Pregunta: ¿por qué el té se enfría rápido al principio y despacio después? (El ritmo depende de la diferencia con la habitación, ahora {gap} °C, y esa diferencia se achica.)",
  "t3.town":"Pregunta: ¿cuánto tarda el pueblo en duplicarse? (ln 2 ÷ k = {dbl} años, sea cual sea el inicio.) Los pueblos reales frenan cuando falta espacio o agua.",
  "t3.medicine":"Pregunta: la cantidad se reduce a la mitad cada {dbl} h. ¿Por qué las dosis se espacian en el tiempo? (Solo en general: sigue siempre las indicaciones del médico.)",
  "t3.savings":"Pregunta: la regla del 70 dice que el tiempo de duplicación ≈ 70 ÷ (tasa en %) = {r70} años. ¿Qué tan cerca está de ln 2 ÷ k = {dbl} años?",
  "t4":"Cada segmento del campo de pendientes muestra la pendiente dy/dt en ese punto. La curva solución sigue los segmentos, como una hoja llevada por un arroyo.",
  "q1.tea":"En la pizarra: {de}, el té empieza a {y0} °C en una habitación a 25 °C. ¿Qué temperatura tiene después de {t} min?",
  "q1.town":"En la pizarra: {de}, un pueblo empieza con {y0} personas. ¿Cuál es su población después de {t} años?",
  "q1.medicine":"En la pizarra: {de}, hay una dosis de {y0} mg en el cuerpo. ¿Cuánto queda después de {t} h?",
  "q1.savings":"En la pizarra: {de}, unos ahorros de {y0} unidades crecen de forma continua. ¿Cuánto hay después de {t} años?",
  "q2":"dy/dt = −{k}y e y = {A} en t = 0. Halla y cuando t = {T}.",
  "q3":"Una cantidad crece según dy/dt = {k}y. ¿Cuánto tarda en duplicarse?",
  "s3a":"Duplicarse significa y = 2y₀, así que 2y₀ = y₀e^(kT).",
  "q4":"Una bebida a {T0} °C se deja en una habitación a {Ts} °C, con dT/dt = −{k}(T − {Ts}) por minuto. Halla su temperatura después de {t} min.",
  "p.m":"tipo de ecuación","p.q":"Q (forma lineal)","p.hb":"b en (x + by)/x",
  "p.hy":"y en x = 1","p.hx":"x final","v.hom":"prueba de homogeneidad",
  "v.sol":"solución","v.if":"factor integrante","v.ss":"estado estable Q/P",
  "v.nss":"estado estable","v.gen":"solución general","v.part":"solución particular",
  "v.od":"orden, grado","v.sep":"variables separadas","c.od":"orden {o}, grado {d}",
  "c.m1":"soluciones general y particular","c.m2":"forma lineal, factor integrante","c.m3":"homogénea: y = vx",
  "c.fam":"una curva por cada C","c.ray":"misma pendiente en cada rayo","c.hom":"F(λx, λy) = F(x, y)",
  "f1":"Solución general {gen}: una curva por cada constante C. El valor inicial ({y0} {yu} en t = 0) elige una curva, la solución particular {sol}.","f2":"Formación: deriva la familia {gen} una vez y elimina C; vuelves a {de}. Una constante arbitraria da una ecuación de primer orden; dos constantes, una de segundo orden.","f3":"Orden = la derivada más alta de la ecuación (aquí 1). Grado = la potencia de esa derivada cuando la ecuación es un polinomio en las derivadas (aquí 1).",
  "f4":"Variables separables: {sep}. Integra ambos lados (un logaritmo a la izquierda), suma una constante y despeja: {gen}.","l1":"Forma lineal: {lde}, así que P = {P} y Q = {Q} (en general P y Q pueden ser funciones de t).","l2":"Factor integrante FI = e^(∫P dt) = e^({P}t). Al multiplicar, el lado izquierdo es una sola derivada: d/dt (y × FI) = Q × FI.",
  "l3":"Integra y usa el valor inicial: {lsol}. En t = {t} {tu}: {y} {yu}.","l4.tea":"Q = k × temperatura del cuarto devuelve el enfriamiento de Newton; un Q mayor es como un calentador que mantiene la taza caliente. La curva se estabiliza en Q/P = {eq} {yu}.","l4.town":"Q es la gente que llega cada año: la migración suma un empuje constante al crecimiento.",
  "l4.medicine":"Q es un goteo intravenoso en mg por hora: el nivel se estabiliza en Q/P = {eq} {yu}, donde el goteo iguala lo que el cuerpo elimina.","l4.savings":"Q es el dinero que se añade cada año: el interés (el término Py) y los depósitos (Q) hacen crecer el saldo juntos.","h1":"{de}: el lado derecho depende solo de y/x, así que la ecuación es homogénea: F(λx, λy) = F(x, y).",
  "h2":"Pon y = vx, entonces dy/dx = v + x dv/dx. Queda x dv/dx = {rhs} y las variables se separan.","h3":"La solución que pasa por (1, {y1}) es {sol}. En x = {x}, y = {y}.","h4":"Mira el campo de pendientes: en cada recta que pasa por el origen las pendientes son iguales. Esa es la marca de una ecuación homogénea.",
  "fq1":"En la pizarra: la solución general es {gen}. Halla C y la solución particular si el valor en t = 0 es {y0}.","fq2":"Halla el orden y el grado de {de}.","fs2a":"derivada más alta → orden {o}",
  "fs2b":"potencia de esa derivada → grado {d}","fq3":"Forma la ecuación diferencial de la familia {f} (A y B son constantes arbitrarias).","fs3":"{n} constante(s) arbitraria(s): deriva {n} vez (veces) y elimínalas",
  "fq4":"Resuelve dy/dx = {a}x/y con y(0) = {b} separando variables.","lq1":"En la pizarra: {de} con valor {y0} en t = 0. Usa el factor integrante para hallar el valor en t = {t} {tu}.","lq2":"Resuelve dy/dx + {p}y = {q} con y(0) = 0.",
  "lq3":"Resuelve dy/dx + y/x = {a}x para x > 0.","lq4":"Resuelve dy/dx + {p}y = e^(−{p}x).","hq1":"En la pizarra: {de} con y(1) = {y1}. Halla y en x = {x}.",
  "hq2":"¿Es dy/dx = {f} una ecuación homogénea?","hs2":"Cambia x por λx e y por λy","hs2y":"λ se cancela: F(λx, λy) = F(x, y)",
  "hs2n":"λ no se cancela: F(λx, λy) ≠ F(x, y)","c.homy":"sí, homogénea","c.homn":"no, no es homogénea",
  "hq3":"Resuelve la ecuación homogénea dy/dx = y/x + {a} para x > 0.","hq4":"Resuelve la ecuación homogénea dy/dx = y/x + {a}(y/x)² para x > 0."
 },
 hi:{
  "sw.almost0":"लगभग 0 {yu}","sw.person1":"1 व्यक्ति","sw.personN":"{n} लोग","sw.per_tea":"हर मिनट","sw.per_town":"हर साल","sw.per_medicine":"हर घंटे","sw.per_savings":"हर साल","sw.tea":"{y0} °C की चाय का एक कप {Ts} °C वाले कमरे में ठंडा होता है।","sw.town":"एक कस्बे की आबादी {y0} है और यह हर साल लगभग {k} % बढ़ती है।","sw.medicine":"एक मरीज़ के शरीर में किसी दवा की {y0} mg मात्रा है; यह हर घंटे {k} % की दर से निकलती है। (केवल सामान्य विज्ञान: हमेशा डॉक्टर की सलाह मानें।)","sw.savings":"{y0} इकाई की बचत हर साल {k} % बढ़ती है, जो लगातार जुड़ता रहता है।","sw.euler1":"<b>अवकल समीकरण</b> बताता है कि कोई चीज़ कितनी तेज़ी से बदलती है। <b>यूलर विधि</b> छोटे-छोटे कदमों में आगे बढ़ती है: नया मान = पुराना मान + कदम × दर।","sw.euler2one":"{n} कदम ({h} {tu} का) से हम t = {t} पर {Y} तक पहुँचते हैं। सटीक उत्तर {Ye} है।","sw.euler2":"{n} कदमों ({h} {tu} वाले) से हम t = {t} पर {Y} तक पहुँचते हैं। सटीक उत्तर {Ye} है।","sw.tryE":"करके देखिए: ज़्यादा कदम लीजिए और कदमों के रास्ते को असली वक्र से सटते देखिए।","sw.logi1":"जगह या भोजन कम पड़ने पर असली वृद्धि धीमी हो जाती है। वह जगह ज़्यादा से ज़्यादा इतना समा सकती है: K = {K} {yu}।","sw.logi2":"वृद्धि शुरू में तेज़ और सीमा के पास सबसे धीमी होती है: {t} {tu} बाद लगभग <b>{Y}</b>।","sw.tryL":"करके देखिए: K बदलिए और S-आकार के वक्र को नई ऊँचाई पर सपाट होते देखिए।","sw.homo1":"यह मोड एक अलग तरह के नियम को देखता है, dy/dx = (x{tm}) ÷ x, जिसे y = v × x लिखकर हल करते हैं।","sw.homo2":"x = 1 पर y = {hy} से शुरू करके, हल x = {x} पर y = <b>{v}</b> देता है।","sw.tryH":"करके देखिए: शुरुआती मान बदलिए और वक्र को खिसकते देखिए।","sw.deCool":"<b>अवकल समीकरण</b> इस बात का नियम है कि कोई चीज़ कितनी तेज़ी से बदलती है। यहाँ दर चाय और कमरे के तापमान के अंतर पर निर्भर है। जितना बड़ा अंतर, उतनी तेज़ ठंडक।","sw.deGrow":"<b>अवकल समीकरण</b> इस बात का नियम है कि कोई चीज़ कितनी तेज़ी से बदलती है। यहाँ दर इस पर निर्भर है कि अभी कितना है। अभी ज़्यादा है तो वृद्धि भी तेज़।","sw.deDecay":"<b>अवकल समीकरण</b> इस बात का नियम है कि कोई चीज़ कितनी तेज़ी से बदलती है। यहाँ दर इस पर निर्भर है कि अभी कितना है। अभी ज़्यादा है तो कमी भी तेज़।","sw.extraLoss":"{t1} {q} {yu} की एक अतिरिक्त स्थिर कमी जोड़ी गई है। {t} {tu} बाद: <b>{Y}</b>।","sw.extraIn":"{t1} {q} {yu} की एक अतिरिक्त स्थिर आवक जोड़ी गई है। {t} {tu} बाद: <b>{Y}</b>।","sw.kCool":"दर की संख्या k = {k} है, {t1}। {t} {tu} बाद यह राशि ({ly}) है: <b>{Y}</b>।","sw.kPct":"दर की संख्या k = {k} ({pc} %) है, {t1}। {t} {tu} बाद यह राशि ({ly}) है: <b>{Y}</b>।","sw.atRoom":"चाय कमरे के तापमान {Ts} °C तक पहुँच गई है: कोई अंतर नहीं, अब कोई बदलाव नहीं।","sw.warm":"चाय कमरे से ठंडी शुरू होती है, इसलिए वह {Ts} °C की ओर <b>गरम होती है</b>, पहले तेज़ी से, फिर धीरे।","sw.slower":"अब कमरे से अंतर {g} °C है, इसलिए वह शुरुआत से धीमे ठंडी होती है।","sw.fast":"अभी कमरे से अंतर {g} °C है, इसलिए वह तेज़ी से ठंडी होना शुरू करती है।","sw.dbl":"यह हर {n} {tu} में दुगुना हो जाता है, शुरुआती मात्रा कुछ भी हो।","sw.half":"यह हर {n} {tu} में आधा हो जाता है, शुरुआती मात्रा कुछ भी हो।","sw.try":"करके देखिए: समय का स्लाइडर खिसकाइए और बिंदु को वक्र पर फिसलते देखिए।",
  "p.K":"K: वहन क्षमता (लॉजिस्टिक)","p.es":"ऑयलर चरण n","c.m4":"ऑयलर विधि","c.m5":"लॉजिस्टिक मॉडल","v.eu":"ऑयलर अनुमान","v.ex":"सटीक मान","v.er":"त्रुटि","v.infl":"सबसे तेज़ वृद्धि","te1":"h = {h} {tu} के n = {n} चरणों वाली ऑयलर विधि: t = {t} पर अनुमान {E} {yu} है; सटीक हल {Y} {yu} देता है (त्रुटि {e})।","te2":"हर चरण प्रवणता क्षेत्र के साथ चलता है: yₙ₊₁ = yₙ + h·f(tₙ, yₙ)। यह स्पर्शरेखाओं पर चलता है, इसलिए वक्र मुड़ने पर भटकता है।","te3":"पूछें: h आधा करने पर त्रुटि का क्या होता है? (लगभग आधी: ऑयलर विधि प्रथम कोटि की है।)","te4":"जिन समीकरणों का सूत्र से हल नहीं निकलता — मौसम, कक्षाएँ, महामारी — कंप्यूटर उन्हें बहुत छोटे चरणों वाली ऑयलर विधि से हल करते हैं।","tl1":"लॉजिस्टिक वृद्धि: dP/dt = {k}P(1 − P/{K})। P छोटा हो तो वृद्धि लगभग चरघातांकी, फिर वहन क्षमता K = {K} के पास धीमी। अभी P({t}) = {P} {yu}।","tl2":"चर अलग करके और आंशिक भिन्नों से: P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt))। t → ∞ पर किसी भी P₀ > 0 के लिए P → K।","tl3":"वृद्धि दर P = K/2 = {K2} (नति परिवर्तन बिंदु) पर सबसे अधिक है, जो t = {tm} {tu} पर आता है; अधिकतम दर kK/4 = {R} {yu}/{tu}।","tl3b":"यहाँ P₀ पहले ही K/2 से ऊपर है, इसलिए आगे कोई नति परिवर्तन नहीं: वक्र तुरंत K की ओर मुड़ता है। सबसे बड़ी संभव दर kK/4 = {R} होती।","tl4":"पूछें: P₀ > K हो तो प्रवणता क्षेत्र क्या कहता है? (dP/dt < 0: जनसंख्या घटकर K पर आती है।)","qe1":"बोर्ड पर: {de}, y(0) = {y0}। {n} चरणों वाली ऑयलर विधि से t = {t} पर y का अनुमान लगाएँ।","ql1":"बोर्ड पर: dP/dt = {k}P(1 − P/{K}), P(0) = {P0}। P({t}) ज्ञात करें।","qE":"dy/dt = y, y(0) = {y}। h = {h} के दो ऑयलर चरणों से y({h}·2) का अनुमान लगाएँ।","sE":"सटीक: {e} — y ऊपर मुड़ रहा है, इसलिए ऑयलर कम अनुमान देता है।","qL":"dP/dt = {k}P(1 − P/{K})। किस जनसंख्या पर वृद्धि सबसे तेज़ है और वह दर क्या है?","sL1":"dP/dt = kP − kP²/K, P में नीचे खुलने वाला परवलय है जिसका शिखर P = K/2 = {K}/2 पर है।",
  "name":"अवकल समीकरण: वृद्धि और क्षय","fsub":"परिवर्तन की दर मात्रा के समानुपाती: k > 0 हो तो वृद्धि · क्षय: dy/dt = −ky · ठंडा होना: dT/dt = −k(T − Ts)",
  "idea":"जब कोई चीज़ अपनी वर्तमान मात्रा के समानुपाती दर से बदलती है, तो वह चरघातांकी रूप से बढ़ती या घटती है। ढाल क्षेत्र हर बिंदु पर दर दिखाता है; हल वक्र उसका अनुसरण करता है।",
  "p.y0":"आरंभिक मात्रा y₀","p.k":"k: दर स्थिरांक","p.t":"समय",
  "ex.tea":"🍵 कमरे में ठंडी होती चाय","ex.town":"🏘️ कस्बे की जनसंख्या","ex.medicine":"💊 शरीर से निकलती दवा","ex.savings":"🏦 बढ़ती बचत",
  "tea.ly":"चाय का तापमान","tea.yu":"°C","tea.tu":"मिनट",
  "town.ly":"जनसंख्या","town.yu":"लोग","town.tu":"वर्ष",
  "medicine.ly":"बची दवा","medicine.yu":"मिग्रा","medicine.tu":"घंटे",
  "savings.ly":"बचत","savings.yu":"इकाई","savings.tu":"वर्ष",
  "v.de":"समीकरण","v.rate":"अभी की दर (ढाल)","v.dbl":"दोगुना होने का समय","v.half":"आधा होने का समय",
  "c.room":"कमरा",
  "t1":"{de}: दर अभी की मात्रा पर निर्भर है। शुरू में ({y0} {yu}) यह प्रति {tu} {s0} {yu} बदलती है; t = {t} {tu} पर प्रति {tu} {s1} {yu}।",
  "t2":"समीकरण हल करने पर {sol}। {t} {tu} बाद: {y} {yu}।",
  "t3.tea":"पूछिए: चाय पहले तेज़ी से और बाद में धीरे क्यों ठंडी होती है? (दर कमरे से अंतर पर निर्भर है, अभी {gap} °C, और यह अंतर घटता जाता है।)",
  "t3.town":"पूछिए: कस्बे को दोगुना होने में कितना समय लगेगा? (ln 2 ÷ k = {dbl} वर्ष, शुरुआत कुछ भी हो।) असली कस्बों में जगह और पानी कम पड़ने पर वृद्धि धीमी होती है।",
  "t3.medicine":"पूछिए: मात्रा हर {dbl} घंटे में आधी होती है। खुराकें समय के अंतराल पर क्यों दी जाती हैं? (केवल सामान्य जानकारी: हमेशा डॉक्टर के निर्देश मानें।)",
  "t3.savings":"पूछिए: 70 का नियम कहता है कि दोगुना होने का समय ≈ 70 ÷ (दर %) = {r70} वर्ष। यह ln 2 ÷ k = {dbl} वर्ष के कितना पास है?",
  "t4":"ढाल क्षेत्र की हर छोटी रेखा उस बिंदु पर ढाल dy/dt दिखाती है। हल वक्र इन रेखाओं के साथ चलता है, जैसे धारा में बहता पत्ता।",
  "q1.tea":"बोर्ड पर: {de}, चाय {y0} °C से शुरू होती है, कमरा 25 °C पर है। {t} मिनट बाद उसका तापमान क्या होगा?",
  "q1.town":"बोर्ड पर: {de}, कस्बे में शुरू में {y0} लोग हैं। {t} वर्ष बाद जनसंख्या कितनी होगी?",
  "q1.medicine":"बोर्ड पर: {de}, शरीर में {y0} मिग्रा की खुराक है। {t} घंटे बाद कितनी बचेगी?",
  "q1.savings":"बोर्ड पर: {de}, {y0} इकाई की बचत लगातार बढ़ती है। {t} वर्ष बाद कितनी होगी?",
  "q2":"dy/dt = −{k}y और t = 0 पर y = {A}। t = {T} पर y ज्ञात कीजिए।",
  "q3":"एक मात्रा dy/dt = {k}y के अनुसार बढ़ती है। उसे दोगुना होने में कितना समय लगेगा?",
  "s3a":"दोगुना होने का अर्थ y = 2y₀, अतः 2y₀ = y₀e^(kT)।",
  "q4":"{T0} °C का एक पेय {Ts} °C वाले कमरे में रखा है, dT/dt = −{k}(T − {Ts}) प्रति मिनट। {t} मिनट बाद उसका तापमान ज्ञात कीजिए।",
  "p.m":"समीकरण का प्रकार","p.q":"Q (रैखिक रूप)","p.hb":"(x + by)/x में b",
  "p.hy":"x = 1 पर y","p.hx":"अंतिम x","v.hom":"समघात जाँच",
  "v.sol":"हल","v.if":"समाकलन गुणक","v.ss":"स्थिर अवस्था Q/P",
  "v.nss":"स्थिर अवस्था","v.gen":"व्यापक हल","v.part":"विशिष्ट हल",
  "v.od":"कोटि, घात","v.sep":"चर पृथक","c.od":"कोटि {o}, घात {d}",
  "c.m1":"व्यापक और विशिष्ट हल","c.m2":"रैखिक रूप, समाकलन गुणक","c.m3":"समघात: y = vx रखिए",
  "c.fam":"हर C के लिए एक वक्र","c.ray":"हर किरण पर समान ढाल","c.hom":"F(λx, λy) = F(x, y)",
  "f1":"व्यापक हल {gen}: हर अचर C के लिए एक वक्र। आरंभिक मान (t = 0 पर {y0} {yu}) एक वक्र चुनता है, यही विशिष्ट हल {sol} है।","f2":"निर्माण: वक्र-कुल {gen} का एक बार अवकलन कीजिए और C का विलोपन कीजिए; फिर से {de} मिलता है। एक स्वेच्छ अचर से प्रथम कोटि का समीकरण, दो अचरों से द्वितीय कोटि का।","f3":"कोटि = समीकरण में उच्चतम अवकलज (यहाँ 1)। घात = जब समीकरण अवकलजों में बहुपद हो, तब उस उच्चतम अवकलज की घात (यहाँ 1)।",
  "f4":"चर पृथक्करणीय: {sep}। दोनों पक्षों का समाकलन कीजिए (बाईं ओर लघुगणक), एक अचर जोड़िए, फिर हल कीजिए: {gen}।","l1":"रैखिक रूप: {lde}, अतः P = {P} और Q = {Q} (सामान्यतः P और Q, t के फलन भी हो सकते हैं)।","l2":"समाकलन गुणक = e^(∫P dt) = e^({P}t)। इससे गुणा करने पर बायाँ पक्ष एक ही अवकलज बन जाता है: d/dt (y × गुणक) = Q × गुणक।",
  "l3":"समाकलन कीजिए और आरंभिक मान लगाइए: {lsol}। t = {t} {tu} पर: {y} {yu}।","l4.tea":"Q = k × कमरे का ताप रखने पर न्यूटन का शीतलन नियम ही मिलता है; बड़ा Q कप को गरम रखने वाले हीटर जैसा है। वक्र Q/P = {eq} {yu} पर स्थिर होता है।","l4.town":"Q हर साल आकर बसने वाले लोग हैं: प्रवास वृद्धि में एक स्थिर बढ़ोतरी जोड़ता है।",
  "l4.medicine":"Q ड्रिप से मिलने वाली दवा (mg प्रति घंटा) है: स्तर Q/P = {eq} {yu} पर स्थिर होता है, जहाँ ड्रिप और शरीर से निकलने वाली दवा बराबर होती हैं।","l4.savings":"Q हर साल जोड़ी गई राशि है: ब्याज (Py पद) और जमा (Q) मिलकर शेष राशि बढ़ाते हैं।","h1":"{de}: दायाँ पक्ष केवल y/x पर निर्भर है, अतः समीकरण समघात है: F(λx, λy) = F(x, y)।",
  "h2":"y = vx रखिए, तब dy/dx = v + x dv/dx। अब x dv/dx = {rhs}, और चर अलग हो जाते हैं।","h3":"(1, {y1}) से जाने वाला हल {sol} है। x = {x} पर y = {y}।","h4":"ढाल क्षेत्र देखिए: मूल बिंदु से जाने वाली हर सीधी रेखा पर ढाल समान हैं। यही समघात समीकरण की पहचान है।",
  "fq1":"बोर्ड पर: व्यापक हल {gen} है। यदि t = 0 पर मान {y0} है, तो C और विशिष्ट हल ज्ञात कीजिए।","fq2":"{de} की कोटि और घात ज्ञात कीजिए।","fs2a":"उच्चतम अवकलज → कोटि {o}",
  "fs2b":"उस अवकलज की घात → घात {d}","fq3":"वक्र-कुल {f} का अवकल समीकरण बनाइए (A और B स्वेच्छ अचर हैं)।","fs3":"{n} स्वेच्छ अचर: {n} बार अवकलन कीजिए, फिर उनका विलोपन कीजिए",
  "fq4":"चरों को अलग करके dy/dx = {a}x/y, y(0) = {b} हल कीजिए।","lq1":"बोर्ड पर: {de}, t = 0 पर मान {y0}। समाकलन गुणक से t = {t} {tu} पर मान ज्ञात कीजिए।","lq2":"dy/dx + {p}y = {q}, y(0) = 0 हल कीजिए।",
  "lq3":"x > 0 के लिए dy/dx + y/x = {a}x हल कीजिए।","lq4":"dy/dx + {p}y = e^(−{p}x) हल कीजिए।","hq1":"बोर्ड पर: {de}, y(1) = {y1}। x = {x} पर y ज्ञात कीजिए।",
  "hq2":"क्या dy/dx = {f} समघात समीकरण है?","hs2":"x के स्थान पर λx और y के स्थान पर λy रखिए","hs2y":"λ कट जाता है: F(λx, λy) = F(x, y)",
  "hs2n":"λ नहीं कटता: F(λx, λy) ≠ F(x, y)","c.homy":"हाँ, समघात","c.homn":"नहीं, समघात नहीं",
  "hq3":"x > 0 के लिए समघात समीकरण dy/dx = y/x + {a} हल कीजिए।","hq4":"x > 0 के लिए समघात समीकरण dy/dx = y/x + {a}(y/x)² हल कीजिए।"
 },
 te:{
  "sw.almost0":"దాదాపు 0 {yu}","sw.person1":"1 వ్యక్తి","sw.personN":"{n} మంది","sw.per_tea":"ప్రతి నిమిషానికి","sw.per_town":"ప్రతి సంవత్సరానికి","sw.per_medicine":"ప్రతి గంటకు","sw.per_savings":"ప్రతి సంవత్సరానికి","sw.tea":"{y0} °C వద్ద ఉన్న ఒక కప్పు టీ {Ts} °C గదిలో చల్లబడుతుంది.","sw.town":"ఒక పట్టణ జనాభా {y0}, అది ఏటా సుమారు {k} % పెరుగుతుంది.","sw.medicine":"ఒక రోగి శరీరంలో ఒక మందు {y0} mg ఉంది; అది గంటకు {k} % రేటుతో బయటకు వెళ్తుంది. (సాధారణ శాస్త్రం మాత్రమే: ఎప్పుడూ వైద్యుల సలహా పాటించండి.)","sw.savings":"{y0} యూనిట్ల పొదుపు ఏటా {k} % పెరుగుతుంది, నిరంతరం కలుస్తూ.","sw.euler1":"<b>అవకలన సమీకరణం</b> ఏదైనా ఎంత వేగంగా మారుతుందో చెబుతుంది. <b>ఆయిలర్ పద్ధతి</b> చిన్న అడుగులతో ముందుకు నడుస్తుంది: కొత్త విలువ = పాత విలువ + అడుగు × రేటు.","sw.euler2one":"{n} అడుగుతో (ఒక్కోటి {h} {tu}) t = {t} వద్ద చేరే విలువ {Y}. ఖచ్చితమైన జవాబు {Ye}.","sw.euler2":"{n} అడుగులతో (ఒక్కోటి {h} {tu}) t = {t} వద్ద చేరే విలువ {Y}. ఖచ్చితమైన జవాబు {Ye}.","sw.tryE":"ప్రయత్నించండి: ఎక్కువ అడుగులు వాడి, అడుగుల దారి నిజమైన వక్రానికి అతుక్కుపోవడం చూడండి.","sw.logi1":"స్థలం లేదా ఆహారం తక్కువైనప్పుడు నిజమైన పెరుగుదల నెమ్మదిస్తుంది. ఆ స్థలం గరిష్ఠంగా పట్టేది: K = {K} {yu}.","sw.logi2":"పెరుగుదల మొదట వేగంగా, పరిమితి దగ్గర అతి నెమ్మదిగా ఉంటుంది: {t} {tu} తర్వాత సుమారు <b>{Y}</b>.","sw.tryL":"ప్రయత్నించండి: K ని మార్చి, S ఆకార వక్రం కొత్త ఎత్తు వద్ద చదునవడం చూడండి.","sw.homo1":"ఈ మోడ్ వేరే రకం నియమాన్ని చూస్తుంది, dy/dx = (x{tm}) ÷ x; దీన్ని y = v × x అని రాసి సాధిస్తారు.","sw.homo2":"x = 1 వద్ద మొదటి విలువ y = {hy} అయితే, సాధన x = {x} వద్ద y = <b>{v}</b> ఇస్తుంది.","sw.tryH":"ప్రయత్నించండి: మొదటి విలువను మార్చి, వక్రం కదలడం చూడండి.","sw.deCool":"<b>అవకలన సమీకరణం</b> అంటే ఏదైనా ఎంత వేగంగా మారుతుందో చెప్పే నియమం. ఇక్కడ రేటు టీకి, గదికి మధ్య ఉష్ణోగ్రత తేడాపై ఆధారపడుతుంది. తేడా ఎక్కువైతే, వేగంగా చల్లబడుతుంది.","sw.deGrow":"<b>అవకలన సమీకరణం</b> అంటే ఏదైనా ఎంత వేగంగా మారుతుందో చెప్పే నియమం. ఇక్కడ రేటు ఇప్పుడు ఎంత ఉందో దానిపై ఆధారపడుతుంది. ఇప్పుడు ఎక్కువ ఉంటే, వేగంగా పెరుగుతుంది.","sw.deDecay":"<b>అవకలన సమీకరణం</b> అంటే ఏదైనా ఎంత వేగంగా మారుతుందో చెప్పే నియమం. ఇక్కడ రేటు ఇప్పుడు ఎంత ఉందో దానిపై ఆధారపడుతుంది. ఇప్పుడు ఎక్కువ ఉంటే, వేగంగా తగ్గుతుంది.","sw.extraLoss":"{t1} {q} {yu} అదనపు స్థిర నష్టం కలుపుతారు. {t} {tu} తర్వాత: <b>{Y}</b>.","sw.extraIn":"{t1} {q} {yu} అదనపు స్థిర చేరిక కలుపుతారు. {t} {tu} తర్వాత: <b>{Y}</b>.","sw.kCool":"రేటు సంఖ్య k = {k}, {t1}. {t} {tu} తర్వాత ఈ రాశి ({ly}) విలువ: <b>{Y}</b>.","sw.kPct":"రేటు సంఖ్య k = {k} ({pc} %), {t1}. {t} {tu} తర్వాత ఈ రాశి ({ly}) విలువ: <b>{Y}</b>.","sw.atRoom":"టీ గది ఉష్ణోగ్రత {Ts} °C చేరుకుంది: తేడా లేదు, ఇక మార్పు లేదు.","sw.warm":"టీ గది కంటే చల్లగా మొదలవుతుంది, కాబట్టి అది {Ts} °C వైపు <b>వేడెక్కుతుంది</b>, మొదట వేగంగా, తర్వాత నెమ్మదిగా.","sw.slower":"ఇప్పుడు గదితో తేడా {g} °C, కాబట్టి మొదటి కంటే నెమ్మదిగా చల్లబడుతుంది.","sw.fast":"ఇప్పుడు గదితో తేడా {g} °C, కాబట్టి అది వేగంగా చల్లబడడం మొదలుపెడుతుంది.","sw.dbl":"మొదటి మొత్తం ఏదైనా, అది రెట్టింపు కావడానికి పట్టే సమయం {n} {tu}.","sw.half":"మొదటి మొత్తం ఏదైనా, అది సగం కావడానికి పట్టే సమయం {n} {tu}.","sw.try":"ప్రయత్నించండి: సమయం స్లైడర్‌ను కదిలించి, బిందువు వక్రంపై జారడం చూడండి.",
  "p.K":"K: వహన సామర్థ్యం (లాజిస్టిక్)","p.es":"ఆయిలర్ అడుగులు n","c.m4":"ఆయిలర్ పద్ధతి","c.m5":"లాజిస్టిక్ నమూనా","v.eu":"ఆయిలర్ అంచనా","v.ex":"ఖచ్చిత విలువ","v.er":"దోషం","v.infl":"వేగవంతమైన పెరుగుదల","te1":"h = {h} {tu} ఉన్న n = {n} అడుగుల ఆయిలర్ పద్ధతి: t = {t} వద్ద అంచనా {E} {yu}; ఖచ్చిత సాధన {Y} {yu} ఇస్తుంది (దోషం {e}).","te2":"ప్రతి అడుగు వాలు క్షేత్రాన్ని అనుసరిస్తుంది: yₙ₊₁ = yₙ + h·f(tₙ, yₙ). ఇది స్పర్శరేఖలపై నడుస్తుంది, కాబట్టి వక్రం వంగినప్పుడు పక్కకు జరుగుతుంది.","te3":"అడగండి: h సగం చేస్తే దోషం ఏమవుతుంది? (సుమారు సగం: ఆయిలర్ పద్ధతి ప్రథమ క్రమం.)","te4":"సూత్రంతో సాధించలేని సమీకరణాలను — వాతావరణం, కక్ష్యలు, అంటువ్యాధులు — కంప్యూటర్లు చాలా చిన్న అడుగుల ఆయిలర్ పద్ధతితో సాధిస్తాయి.","tl1":"లాజిస్టిక్ పెరుగుదల: dP/dt = {k}P(1 − P/{K}). P చిన్నగా ఉంటే దాదాపు ఘాతీయంగా, తర్వాత వహన సామర్థ్యం K = {K} దగ్గర నెమ్మదిస్తుంది. ఇప్పుడు P({t}) = {P} {yu}.","tl2":"చరరాశులను వేరుచేసి పాక్షిక భిన్నాలతో: P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt)). t → ∞ అయితే ఏ P₀ > 0 కైనా P → K.","tl3":"పెరుగుదల రేటు P = K/2 = {K2} (వక్రత మార్పు బిందువు) వద్ద గరిష్ఠం, t = {tm} {tu} వద్ద వస్తుంది; గరిష్ఠ రేటు kK/4 = {R} {yu}/{tu}.","tl3b":"ఇక్కడ P₀ ఇప్పటికే K/2 పైన ఉంది, కాబట్టి ముందు వక్రత మార్పు లేదు: వక్రం వెంటనే K వైపు వంగుతుంది. గరిష్ఠ సాధ్య రేటు kK/4 = {R}.","tl4":"అడగండి: P₀ > K అయితే వాలు క్షేత్రం ఏం చెబుతుంది? (dP/dt < 0: జనాభా K కి తగ్గుతుంది.)","qe1":"బోర్డుపై: {de}, y(0) = {y0}. {n} అడుగుల ఆయిలర్ పద్ధతితో t = {t} వద్ద y ని అంచనా వేయండి.","ql1":"బోర్డుపై: dP/dt = {k}P(1 − P/{K}), P(0) = {P0}. P({t}) కనుగొనండి.","qE":"dy/dt = y, y(0) = {y}. h = {h} తో రెండు ఆయిలర్ అడుగులతో y({h}·2) అంచనా వేయండి.","sE":"ఖచ్చితం: {e} — y పైకి వంగుతున్నందున ఆయిలర్ తక్కువ అంచనా ఇస్తుంది.","qL":"dP/dt = {k}P(1 − P/{K}). ఏ జనాభా వద్ద పెరుగుదల వేగంగా ఉంటుంది, ఆ రేటు ఎంత?","sL1":"dP/dt = kP − kP²/K, P లో కిందకు తెరుచుకునే పరావలయం; దాని శిఖరం P = K/2 = {K}/2 వద్ద.",
  "name":"అవకలన సమీకరణాలు: వృద్ధి, క్షయం","fsub":"మార్పు రేటు పరిమాణానికి అనులోమానుపాతం: k > 0 అయితే వృద్ధి · క్షయం: dy/dt = −ky · చల్లబడటం: dT/dt = −k(T − Ts)",
  "idea":"ఏదైనా తన ప్రస్తుత పరిమాణానికి అనులోమానుపాత రేటుతో మారితే, అది ఘాతీయంగా పెరుగుతుంది లేదా తగ్గుతుంది. వాలు క్షేత్రం ప్రతి బిందువు వద్ద రేటును చూపుతుంది; సాధన వక్రం దాన్ని అనుసరిస్తుంది.",
  "p.y0":"ప్రారంభ పరిమాణం y₀","p.k":"k: రేటు స్థిరాంకం","p.t":"కాలం",
  "ex.tea":"🍵 గదిలో చల్లబడుతున్న టీ","ex.town":"🏘️ పట్టణ జనాభా","ex.medicine":"💊 శరీరం నుండి వెళ్ళే మందు","ex.savings":"🏦 పెరుగుతున్న పొదుపు",
  "tea.ly":"టీ ఉష్ణోగ్రత","tea.yu":"°C","tea.tu":"నిమిషాలు",
  "town.ly":"జనాభా","town.yu":"మంది","town.tu":"సంవత్సరాలు",
  "medicine.ly":"మిగిలిన మందు","medicine.yu":"మి.గ్రా","medicine.tu":"గంటలు",
  "savings.ly":"పొదుపు","savings.yu":"యూనిట్లు","savings.tu":"సంవత్సరాలు",
  "v.de":"సమీకరణం","v.rate":"ఇప్పటి రేటు (వాలు)","v.dbl":"రెట్టింపు కాలం","v.half":"సగమయ్యే కాలం",
  "c.room":"గది",
  "t1":"{de}: రేటు ఇప్పటి పరిమాణంపై ఆధారపడుతుంది. మొదట్లో ({y0} {yu}) ఇది ఒక్కో {tu}కి {s0} {yu} మారుతుంది; t = {t} {tu} వద్ద ఒక్కో {tu}కి {s1} {yu}.",
  "t2":"సమీకరణాన్ని సాధిస్తే {sol}. {t} {tu} తర్వాత: {y} {yu}.",
  "t3.tea":"అడగండి: టీ మొదట వేగంగా, తర్వాత నెమ్మదిగా ఎందుకు చల్లబడుతుంది? (రేటు గదితో తేడాపై ఆధారపడుతుంది, ఇప్పుడు {gap} °C, ఆ తేడా తగ్గుతూ ఉంటుంది.)",
  "t3.town":"అడగండి: పట్టణం రెట్టింపు కావడానికి ఎంత కాలం? (ln 2 ÷ k = {dbl} సంవత్సరాలు, ప్రారంభం ఏదైనా.) నిజమైన పట్టణాల్లో స్థలం, నీరు తగ్గితే వృద్ధి నెమ్మదిస్తుంది.",
  "t3.medicine":"అడగండి: పరిమాణం ప్రతి {dbl} గంటలకు సగమవుతుంది. మోతాదులను సమయ వ్యవధితో ఎందుకు ఇస్తారు? (సాధారణ సమాచారం మాత్రమే: ఎప్పుడూ డాక్టర్ సూచనలు పాటించండి.)",
  "t3.savings":"అడగండి: 70 నియమం ప్రకారం రెట్టింపు కాలం ≈ 70 ÷ (రేటు %) = {r70} సంవత్సరాలు. ఇది ln 2 ÷ k = {dbl} సంవత్సరాలకు ఎంత దగ్గరగా ఉంది?",
  "t4":"వాలు క్షేత్రంలో ప్రతి చిన్న గీత ఆ బిందువు వద్ద వాలు dy/dt ని చూపుతుంది. సాధన వక్రం ఆ గీతల వెంట సాగుతుంది, ప్రవాహంలో కొట్టుకుపోయే ఆకులా.",
  "q1.tea":"బోర్డుపై: {de}, టీ {y0} °C వద్ద మొదలవుతుంది, గది 25 °C. {t} నిమిషాల తర్వాత దాని ఉష్ణోగ్రత ఎంత?",
  "q1.town":"బోర్డుపై: {de}, పట్టణంలో మొదట {y0} మంది ఉన్నారు. {t} సంవత్సరాల తర్వాత జనాభా ఎంత?",
  "q1.medicine":"బోర్డుపై: {de}, శరీరంలో {y0} మి.గ్రా మోతాదు ఉంది. {t} గంటల తర్వాత ఎంత మిగులుతుంది?",
  "q1.savings":"బోర్డుపై: {de}, {y0} యూనిట్ల పొదుపు నిరంతరం పెరుగుతుంది. {t} సంవత్సరాల తర్వాత ఎంత అవుతుంది?",
  "q2":"dy/dt = −{k}y, t = 0 వద్ద y = {A}. t = {T} అయినప్పుడు y కనుగొనండి.",
  "q3":"ఒక పరిమాణం dy/dt = {k}y ప్రకారం పెరుగుతుంది. అది రెట్టింపు కావడానికి ఎంత కాలం పడుతుంది?",
  "s3a":"రెట్టింపు అంటే y = 2y₀, కాబట్టి 2y₀ = y₀e^(kT).",
  "q4":"{T0} °C వద్ద ఉన్న ఒక పానీయాన్ని {Ts} °C గదిలో ఉంచారు, ప్రతి నిమిషానికి dT/dt = −{k}(T − {Ts}). {t} నిమిషాల తర్వాత దాని ఉష్ణోగ్రత కనుగొనండి.",
  "p.m":"సమీకరణ రకం","p.q":"Q (రేఖీయ రూపం)","p.hb":"(x + by)/x లో b",
  "p.hy":"x = 1 వద్ద y","p.hx":"చివరి x","v.hom":"సమఘాత పరీక్ష",
  "v.sol":"సాధన","v.if":"సమాకలన గుణకం","v.ss":"స్థిర స్థితి Q/P",
  "v.nss":"స్థిర స్థితి","v.gen":"సాధారణ సాధన","v.part":"ప్రత్యేక సాధన",
  "v.od":"క్రమం, ఘాతం","v.sep":"చరరాశులు వేరు","c.od":"క్రమం {o}, ఘాతం {d}",
  "c.m1":"సాధారణ, ప్రత్యేక సాధనలు","c.m2":"రేఖీయ రూపం, సమాకలన గుణకం","c.m3":"సమఘాతం: y = vx",
  "c.fam":"ప్రతి C కి ఒక వక్రం","c.ray":"ప్రతి కిరణంపై ఒకే వాలు","c.hom":"F(λx, λy) = F(x, y)",
  "f1":"సాధారణ సాధన {gen}: ప్రతి స్థిరాంకం C కి ఒక వక్రం. ప్రారంభ విలువ (t = 0 వద్ద {y0} {yu}) ఒక వక్రాన్ని ఎంచుకుంటుంది, అదే ప్రత్యేక సాధన {sol}.","f2":"ఏర్పరచడం: వక్రాల కుటుంబం {gen} ను ఒకసారి అవకలనం చేసి C ని తొలగించండి; మళ్లీ {de} వస్తుంది. ఒక ఏకపక్ష స్థిరాంకం మొదటి క్రమ సమీకరణాన్ని, రెండు స్థిరాంకాలు రెండవ క్రమ సమీకరణాన్ని ఇస్తాయి.","f3":"క్రమం = సమీకరణంలోని అత్యధిక అవకలజం (ఇక్కడ 1). ఘాతం = సమీకరణం అవకలజాలలో బహుపదిగా ఉన్నప్పుడు ఆ అత్యధిక అవకలజం ఘాతం (ఇక్కడ 1).",
  "f4":"చరరాశులు వేరు చేయగలిగినవి: {sep}. రెండు వైపులా సమాకలనం చేయండి (ఎడమవైపు సంవర్గమానం), ఒక స్థిరాంకం కలిపి సాధించండి: {gen}.","l1":"రేఖీయ రూపం: {lde}, కాబట్టి P = {P}, Q = {Q} (సాధారణంగా P, Q లు t ప్రమేయాలు కూడా కావచ్చు).","l2":"సమాకలన గుణకం = e^(∫P dt) = e^({P}t). దానితో గుణిస్తే ఎడమవైపు ఒకే అవకలజం అవుతుంది: d/dt (y × గుణకం) = Q × గుణకం.",
  "l3":"సమాకలనం చేసి ప్రారంభ విలువ వాడండి: {lsol}. t = {t} {tu} వద్ద: {y} {yu}.","l4.tea":"Q = k × గది ఉష్ణోగ్రత అయితే న్యూటన్ శీతలీకరణ నియమమే వస్తుంది; పెద్ద Q కప్పును వేడిగా ఉంచే హీటర్ లాంటిది. వక్రం Q/P = {eq} {yu} వద్ద స్థిరపడుతుంది.","l4.town":"Q అంటే ప్రతి ఏటా వచ్చి స్థిరపడే ప్రజలు: వలస పెరుగుదలకు స్థిరమైన తోడ్పాటు ఇస్తుంది.",
  "l4.medicine":"Q అంటే డ్రిప్ ద్వారా వచ్చే మందు (గంటకు mg): స్థాయి Q/P = {eq} {yu} వద్ద స్థిరపడుతుంది, అక్కడ డ్రిప్, శరీరం తొలగించేది సమానం.","l4.savings":"Q అంటే ప్రతి ఏటా జమ చేసే డబ్బు: వడ్డీ (Py పదం), జమలు (Q) కలిసి నిల్వను పెంచుతాయి.","h1":"{de}: కుడివైపు y/x పై మాత్రమే ఆధారపడుతుంది, కాబట్టి సమీకరణం సమఘాతం: F(λx, λy) = F(x, y).",
  "h2":"y = vx అనుకోండి, అప్పుడు dy/dx = v + x dv/dx. అప్పుడు x dv/dx = {rhs}, చరరాశులు వేరవుతాయి.","h3":"(1, {y1}) గుండా వెళ్లే సాధన {sol}. x = {x} వద్ద y = {y}.","h4":"వాలు క్షేత్రం చూడండి: మూలబిందువు గుండా వెళ్లే ప్రతి సరళరేఖపై వాలులు సమానం. ఇదే సమఘాత సమీకరణం గుర్తు.",
  "fq1":"బోర్డుపై: సాధారణ సాధన {gen}. t = 0 వద్ద విలువ {y0} అయితే C, ప్రత్యేక సాధన కనుగొనండి.","fq2":"{de} యొక్క క్రమం, ఘాతం కనుగొనండి.","fs2a":"అత్యధిక అవకలజం → క్రమం {o}",
  "fs2b":"ఆ అవకలజం ఘాతం → ఘాతం {d}","fq3":"వక్రాల కుటుంబం {f} యొక్క అవకలన సమీకరణాన్ని ఏర్పరచండి (A, B ఏకపక్ష స్థిరాంకాలు).","fs3":"{n} ఏకపక్ష స్థిరాంకం(లు): {n} సార్లు అవకలనం చేసి వాటిని తొలగించండి",
  "fq4":"చరరాశులను వేరు చేసి dy/dx = {a}x/y, y(0) = {b} సాధించండి.","lq1":"బోర్డుపై: {de}, t = 0 వద్ద విలువ {y0}. సమాకలన గుణకంతో t = {t} {tu} వద్ద విలువ కనుగొనండి.","lq2":"dy/dx + {p}y = {q}, y(0) = 0 సాధించండి.",
  "lq3":"x > 0 కి dy/dx + y/x = {a}x సాధించండి.","lq4":"dy/dx + {p}y = e^(−{p}x) సాధించండి.","hq1":"బోర్డుపై: {de}, y(1) = {y1}. x = {x} వద్ద y కనుగొనండి.",
  "hq2":"dy/dx = {f} సమఘాత సమీకరణమా?","hs2":"x బదులు λx, y బదులు λy ఉంచండి","hs2y":"λ రద్దవుతుంది: F(λx, λy) = F(x, y)",
  "hs2n":"λ రద్దు కాదు: F(λx, λy) ≠ F(x, y)","c.homy":"అవును, సమఘాతం","c.homn":"కాదు, సమఘాతం కాదు",
  "hq3":"x > 0 కి సమఘాత సమీకరణం dy/dx = y/x + {a} సాధించండి.","hq4":"x > 0 కి సమఘాత సమీకరణం dy/dx = y/x + {a}(y/x)² సాధించండి."
 },
 ta:{
  "sw.almost0":"கிட்டத்தட்ட 0 {yu}","sw.person1":"1 நபர்","sw.personN":"{n} பேர்","sw.per_tea":"ஒவ்வொரு நிமிடத்துக்கும்","sw.per_town":"ஒவ்வோர் ஆண்டுக்கும்","sw.per_medicine":"ஒவ்வொரு மணி நேரத்துக்கும்","sw.per_savings":"ஒவ்வோர் ஆண்டுக்கும்","sw.tea":"{y0} °C இல் உள்ள ஒரு கோப்பைத் தேநீர் {Ts} °C அறையில் ஆறுகிறது.","sw.town":"ஒரு நகரத்தின் மக்கள்தொகை {y0}; அது ஆண்டுக்குச் சுமார் {k} % வளர்கிறது.","sw.medicine":"ஒரு நோயாளியின் உடலில் ஒரு மருந்து {y0} mg உள்ளது; அது மணிக்கு {k} % வீதத்தில் வெளியேறுகிறது. (பொது அறிவியல் மட்டுமே: எப்போதும் மருத்துவர் சொல்வதைப் பின்பற்றுங்கள்.)","sw.savings":"{y0} அலகுச் சேமிப்பு ஆண்டுக்கு {k} % வளர்கிறது, தொடர்ந்து சேர்க்கப்படுகிறது.","sw.euler1":"<b>வகைக்கெழுச் சமன்பாடு</b> ஒன்று எவ்வளவு வேகமாக மாறுகிறது என்று சொல்கிறது. <b>ஆய்லர் முறை</b> சிறிய அடிகளாக முன்னேறுகிறது: புதிய மதிப்பு = பழைய மதிப்பு + அடி × வீதம்.","sw.euler2one":"{n} அடியில் (ஒவ்வொன்றும் {h} {tu}) t = {t} இல் அடையும் மதிப்பு {Y}. சரியான விடை {Ye}.","sw.euler2":"{n} அடிகளில் (ஒவ்வொன்றும் {h} {tu}) t = {t} இல் அடையும் மதிப்பு {Y}. சரியான விடை {Ye}.","sw.tryE":"முயன்று பாருங்கள்: அதிக அடிகளைப் பயன்படுத்தி, அடிப் பாதை உண்மை வளைவோடு ஒட்டுவதைப் பாருங்கள்.","sw.logi1":"இடமோ உணவோ குறையும்போது உண்மையான வளர்ச்சி மெதுவாகிறது. அந்த இடம் அதிகபட்சம் தாங்குவது: K = {K} {yu}.","sw.logi2":"வளர்ச்சி முதலில் வேகமாகவும், எல்லைக்கு அருகில் மிக மெதுவாகவும் இருக்கும்: {t} {tu} கழித்துச் சுமார் <b>{Y}</b>.","sw.tryL":"முயன்று பாருங்கள்: K ஐ மாற்றி, S வடிவ வளைவு புதிய உயரத்தில் தட்டையாவதைப் பாருங்கள்.","sw.homo1":"இந்த முறை வேறு வகை விதியைப் பார்க்கிறது, dy/dx = (x{tm}) ÷ x; இதை y = v × x என எழுதித் தீர்க்கிறோம்.","sw.homo2":"x = 1 இல் தொடக்க மதிப்பு y = {hy} என்றால், தீர்வு x = {x} இல் y = <b>{v}</b> தருகிறது.","sw.tryH":"முயன்று பாருங்கள்: தொடக்க மதிப்பை மாற்றி, வளைவு நகர்வதைப் பாருங்கள்.","sw.deCool":"<b>வகைக்கெழுச் சமன்பாடு</b> என்பது ஒன்று எவ்வளவு வேகமாக மாறுகிறது என்பதற்கான விதி. இங்கே வீதம் தேநீருக்கும் அறைக்கும் இடையிலான வெப்பநிலை வேறுபாட்டைப் பொறுத்தது. வேறுபாடு பெரிதானால், வேகமாக ஆறும்.","sw.deGrow":"<b>வகைக்கெழுச் சமன்பாடு</b> என்பது ஒன்று எவ்வளவு வேகமாக மாறுகிறது என்பதற்கான விதி. இங்கே வீதம் இப்போது எவ்வளவு உள்ளது என்பதைப் பொறுத்தது. இப்போது அதிகம் இருந்தால், வேகமாக வளரும்.","sw.deDecay":"<b>வகைக்கெழுச் சமன்பாடு</b> என்பது ஒன்று எவ்வளவு வேகமாக மாறுகிறது என்பதற்கான விதி. இங்கே வீதம் இப்போது எவ்வளவு உள்ளது என்பதைப் பொறுத்தது. இப்போது அதிகம் இருந்தால், வேகமாகக் குறையும்.","sw.extraLoss":"{t1} {q} {yu} கூடுதல் நிலையான இழப்பு சேர்க்கப்படுகிறது. {t} {tu} கழித்து: <b>{Y}</b>.","sw.extraIn":"{t1} {q} {yu} கூடுதல் நிலையான வரவு சேர்க்கப்படுகிறது. {t} {tu} கழித்து: <b>{Y}</b>.","sw.kCool":"வீத எண் k = {k}, {t1}. {t} {tu} கழித்து இந்த அளவின் ({ly}) மதிப்பு: <b>{Y}</b>.","sw.kPct":"வீத எண் k = {k} ({pc} %), {t1}. {t} {tu} கழித்து இந்த அளவின் ({ly}) மதிப்பு: <b>{Y}</b>.","sw.atRoom":"தேநீர் அறை வெப்பநிலையான {Ts} °C ஐ அடைந்துவிட்டது: வேறுபாடு இல்லை, இனி மாற்றம் இல்லை.","sw.warm":"தேநீர் அறையை விடக் குளிராகத் தொடங்குகிறது, எனவே அது {Ts} °C நோக்கி <b>சூடாகிறது</b>, முதலில் வேகமாக, பிறகு மெதுவாக.","sw.slower":"இப்போது அறையுடன் வேறுபாடு {g} °C, எனவே தொடக்கத்தை விட மெதுவாக ஆறுகிறது.","sw.fast":"இப்போது அறையுடன் வேறுபாடு {g} °C, எனவே அது வேகமாக ஆறத் தொடங்குகிறது.","sw.dbl":"தொடக்க அளவு எதுவானாலும், அது இரட்டிப்பாக ஆகும் நேரம் {n} {tu}.","sw.half":"தொடக்க அளவு எதுவானாலும், அது பாதியாக ஆகும் நேரம் {n} {tu}.","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை நகர்த்தி, புள்ளி வளைவின் மேல் நழுவுவதைப் பாருங்கள்.",
  "p.K":"K: தாங்கு திறன் (லாஜிஸ்டிக்)","p.es":"ஆய்லர் படிகள் n","c.m4":"ஆய்லர் முறை","c.m5":"லாஜிஸ்டிக் மாதிரி","v.eu":"ஆய்லர் மதிப்பீடு","v.ex":"துல்லிய மதிப்பு","v.er":"பிழை","v.infl":"வேகமான வளர்ச்சி","te1":"h = {h} {tu} கொண்ட n = {n} படிகளின் ஆய்லர் முறை: t = {t} இல் மதிப்பீடு {E} {yu}; துல்லியத் தீர்வு {Y} {yu} தருகிறது (பிழை {e}).","te2":"ஒவ்வொரு படியும் சாய்வுப் புலத்தைப் பின்பற்றுகிறது: yₙ₊₁ = yₙ + h·f(tₙ, yₙ). இது தொடுகோடுகளில் நடப்பதால் வளைவரை வளையும்போது விலகுகிறது.","te3":"கேளுங்கள்: h ஐப் பாதியாக்கினால் பிழை என்னவாகும்? (ஏறக்குறையப் பாதி: ஆய்லர் முறை முதல் வரிசை.)","te4":"சூத்திரத்தால் தீர்க்க முடியாத சமன்பாடுகளை — வானிலை, சுற்றுப்பாதைகள், கொள்ளைநோய்கள் — கணினிகள் மிகச் சிறிய படிகளுடன் ஆய்லர் முறையால் தீர்க்கின்றன.","tl1":"லாஜிஸ்டிக் வளர்ச்சி: dP/dt = {k}P(1 − P/{K}). P சிறியதாக இருக்கும்போது கிட்டத்தட்ட அடுக்குக்குறி வளர்ச்சி, பிறகு தாங்கு திறன் K = {K} அருகே மெதுவாகிறது. இப்போது P({t}) = {P} {yu}.","tl2":"மாறிகளைப் பிரித்து பகுதிப் பின்னங்களால்: P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt)). t → ∞ எனில் எந்த P₀ > 0 க்கும் P → K.","tl3":"வளர்ச்சி வீதம் P = K/2 = {K2} (வளைவு மாற்றப் புள்ளி) இல் மிக அதிகம், t = {tm} {tu} இல் வருகிறது; பெரும வீதம் kK/4 = {R} {yu}/{tu}.","tl3b":"இங்கே P₀ ஏற்கனவே K/2 க்கு மேல், எனவே முன்னால் வளைவு மாற்றம் இல்லை: வளைவரை உடனே K நோக்கி வளைகிறது. இயலும் பெரும வீதம் kK/4 = {R}.","tl4":"கேளுங்கள்: P₀ > K எனில் சாய்வுப் புலம் என்ன சொல்கிறது? (dP/dt < 0: மக்கள்தொகை K க்குக் குறைகிறது.)","qe1":"பலகையில்: {de}, y(0) = {y0}. {n} படிகளுடன் ஆய்லர் முறையால் t = {t} இல் y ஐ மதிப்பிடுக.","ql1":"பலகையில்: dP/dt = {k}P(1 − P/{K}), P(0) = {P0}. P({t}) காண்க.","qE":"dy/dt = y, y(0) = {y}. h = {h} உடன் இரண்டு ஆய்லர் படிகளால் y({h}·2) ஐ மதிப்பிடுக.","sE":"துல்லியம்: {e} — y மேல்நோக்கி வளைவதால் ஆய்லர் குறைவாக மதிப்பிடுகிறது.","qL":"dP/dt = {k}P(1 − P/{K}). எந்த மக்கள்தொகையில் வளர்ச்சி மிக வேகம், அந்த வீதம் என்ன?","sL1":"dP/dt = kP − kP²/K என்பது P இல் கீழ்நோக்கித் திறக்கும் பரவளையம்; அதன் உச்சி P = K/2 = {K}/2 இல்.",
  "name":"வகைக்கெழுச் சமன்பாடுகள்: வளர்ச்சியும் தேய்வும்","fsub":"மாற்ற வீதம் அளவுக்கு நேர்விகிதம்: k > 0 எனில் வளர்ச்சி · தேய்வு: dy/dt = −ky · குளிர்தல்: dT/dt = −k(T − Ts)",
  "idea":"ஒன்று தன் தற்போதைய அளவுக்கு நேர்விகித வீதத்தில் மாறினால், அது அடுக்குக்குறி முறையில் வளரும் அல்லது குறையும். சாய்வுப் புலம் ஒவ்வொரு புள்ளியிலும் வீதத்தைக் காட்டுகிறது; தீர்வு வளைவு அதைப் பின்பற்றுகிறது.",
  "p.y0":"தொடக்க அளவு y₀","p.k":"k: வீத மாறிலி","p.t":"நேரம்",
  "ex.tea":"🍵 அறையில் குளிரும் தேநீர்","ex.town":"🏘️ நகர மக்கள்தொகை","ex.medicine":"💊 உடலிலிருந்து வெளியேறும் மருந்து","ex.savings":"🏦 வளரும் சேமிப்பு",
  "tea.ly":"தேநீர் வெப்பநிலை","tea.yu":"°C","tea.tu":"நிமிடம்",
  "town.ly":"மக்கள்தொகை","town.yu":"பேர்","town.tu":"ஆண்டுகள்",
  "medicine.ly":"மீதமுள்ள மருந்து","medicine.yu":"மி.கி","medicine.tu":"மணி",
  "savings.ly":"சேமிப்பு","savings.yu":"அலகுகள்","savings.tu":"ஆண்டுகள்",
  "v.de":"சமன்பாடு","v.rate":"இப்போதைய வீதம் (சாய்வு)","v.dbl":"இருமடங்காகும் நேரம்","v.half":"பாதியாகும் நேரம்",
  "c.room":"அறை",
  "t1":"{de}: வீதம் இப்போதைய அளவைப் பொறுத்தது. தொடக்கத்தில் ({y0} {yu}) ஒவ்வொரு {tu}-க்கும் {s0} {yu} மாறுகிறது; t = {t} {tu}-இல் ஒவ்வொரு {tu}-க்கும் {s1} {yu}.",
  "t2":"சமன்பாட்டைத் தீர்த்தால் {sol}. {t} {tu} கழித்து: {y} {yu}.",
  "t3.tea":"கேளுங்கள்: தேநீர் முதலில் வேகமாகவும் பின்னர் மெதுவாகவும் ஏன் குளிர்கிறது? (வீதம் அறையுடனான வேறுபாட்டைப் பொறுத்தது, இப்போது {gap} °C, அந்த வேறுபாடு குறைந்துகொண்டே போகிறது.)",
  "t3.town":"கேளுங்கள்: நகரம் இருமடங்காக எவ்வளவு காலம் ஆகும்? (ln 2 ÷ k = {dbl} ஆண்டுகள், தொடக்கம் எதுவானாலும்.) உண்மையான நகரங்களில் இடமும் நீரும் குறைந்தால் வளர்ச்சி மெதுவாகும்.",
  "t3.medicine":"கேளுங்கள்: அளவு ஒவ்வொரு {dbl} மணிக்கும் பாதியாகிறது. மருந்து அளவுகள் ஏன் நேர இடைவெளியில் கொடுக்கப்படுகின்றன? (பொதுவான தகவல் மட்டுமே: எப்போதும் மருத்துவரின் அறிவுரையைப் பின்பற்றுங்கள்.)",
  "t3.savings":"கேளுங்கள்: 70 விதிப்படி இருமடங்காகும் நேரம் ≈ 70 ÷ (வீதம் %) = {r70} ஆண்டுகள். இது ln 2 ÷ k = {dbl} ஆண்டுகளுக்கு எவ்வளவு அருகில் உள்ளது?",
  "t4":"சாய்வுப் புலத்தின் ஒவ்வொரு சிறு கோடும் அந்தப் புள்ளியில் சாய்வு dy/dt-ஐக் காட்டுகிறது. தீர்வு வளைவு அந்தக் கோடுகளைப் பின்பற்றுகிறது, ஓடையில் மிதக்கும் இலை போல.",
  "q1.tea":"பலகையில்: {de}, தேநீர் {y0} °C-இல் தொடங்குகிறது, அறை 25 °C. {t} நிமிடம் கழித்து அதன் வெப்பநிலை என்ன?",
  "q1.town":"பலகையில்: {de}, நகரத்தில் தொடக்கத்தில் {y0} பேர். {t} ஆண்டுகள் கழித்து மக்கள்தொகை என்ன?",
  "q1.medicine":"பலகையில்: {de}, உடலில் {y0} மி.கி மருந்து உள்ளது. {t} மணி கழித்து எவ்வளவு மீதம்?",
  "q1.savings":"பலகையில்: {de}, {y0} அலகு சேமிப்பு தொடர்ந்து வளர்கிறது. {t} ஆண்டுகள் கழித்து எவ்வளவு?",
  "q2":"dy/dt = −{k}y, t = 0-இல் y = {A}. t = {T} எனும்போது y காண்க.",
  "q3":"ஓர் அளவு dy/dt = {k}y படி வளர்கிறது. அது இருமடங்காக எவ்வளவு நேரம் ஆகும்?",
  "s3a":"இருமடங்கு என்றால் y = 2y₀, எனவே 2y₀ = y₀e^(kT).",
  "q4":"{T0} °C பானம் {Ts} °C அறையில் வைக்கப்பட்டுள்ளது, நிமிடத்துக்கு dT/dt = −{k}(T − {Ts}). {t} நிமிடம் கழித்து அதன் வெப்பநிலை காண்க.",
  "p.m":"சமன்பாட்டின் வகை","p.q":"Q (நேரியல் வடிவம்)","p.hb":"(x + by)/x இல் b",
  "p.hy":"x = 1 இல் y","p.hx":"இறுதி x","v.hom":"சமபடித்தான சோதனை",
  "v.sol":"தீர்வு","v.if":"தொகையிடும் காரணி","v.ss":"நிலைத்த நிலை Q/P",
  "v.nss":"நிலைத்த நிலை","v.gen":"பொதுத் தீர்வு","v.part":"சிறப்புத் தீர்வு",
  "v.od":"வரிசை, படி","v.sep":"மாறிகள் பிரிக்கப்பட்டன","c.od":"வரிசை {o}, படி {d}",
  "c.m1":"பொது, சிறப்புத் தீர்வுகள்","c.m2":"நேரியல் வடிவம், தொகையிடும் காரணி","c.m3":"சமபடித்தானது: y = vx",
  "c.fam":"ஒவ்வொரு C க்கும் ஒரு வளைவரை","c.ray":"ஒவ்வொரு கதிரிலும் ஒரே சாய்வு","c.hom":"F(λx, λy) = F(x, y)",
  "f1":"பொதுத் தீர்வு {gen}: ஒவ்வொரு மாறிலி C க்கும் ஒரு வளைவரை. தொடக்க மதிப்பு (t = 0 இல் {y0} {yu}) ஒரு வளைவரையைத் தேர்கிறது; அதுவே சிறப்புத் தீர்வு {sol}.","f2":"அமைத்தல்: வளைவரைக் குடும்பம் {gen} ஐ ஒருமுறை வகையிட்டு C ஐ நீக்குக; மீண்டும் {de} கிடைக்கும். ஒரு மாறத்தக்க மாறிலி முதல் வரிசைச் சமன்பாட்டையும், இரண்டு மாறிலிகள் இரண்டாம் வரிசைச் சமன்பாட்டையும் தரும்.","f3":"வரிசை = சமன்பாட்டில் உள்ள மிக உயர்ந்த வகைக்கெழு (இங்கே 1). படி = சமன்பாடு வகைக்கெழுக்களில் பல்லுறுப்பாக்கியாக இருக்கும்போது அந்த உயர் வகைக்கெழுவின் அடுக்கு (இங்கே 1).",
  "f4":"மாறிகளைப் பிரிக்கலாம்: {sep}. இருபுறமும் தொகையிடுக (இடப்புறம் மடக்கை), ஒரு மாறிலியைச் சேர்த்து தீர்க்க: {gen}.","l1":"நேரியல் வடிவம்: {lde}, எனவே P = {P}, Q = {Q} (பொதுவாக P, Q ஆகியவை t இன் சார்புகளாகவும் இருக்கலாம்).","l2":"தொகையிடும் காரணி = e^(∫P dt) = e^({P}t). அதனால் பெருக்கினால் இடப்புறம் ஒரே வகைக்கெழு ஆகிறது: d/dt (y × காரணி) = Q × காரணி.",
  "l3":"தொகையிட்டு தொடக்க மதிப்பைப் பயன்படுத்துக: {lsol}. t = {t} {tu} இல்: {y} {yu}.","l4.tea":"Q = k × அறை வெப்பநிலை எனில் நியூட்டனின் குளிர்வு விதியே கிடைக்கும்; பெரிய Q கோப்பையைச் சூடாக வைக்கும் வெப்பமூட்டி போன்றது. வளைவரை Q/P = {eq} {yu} இல் நிலைபெறுகிறது.","l4.town":"Q என்பது ஒவ்வோர் ஆண்டும் குடியேறும் மக்கள்: இடம்பெயர்வு வளர்ச்சிக்கு நிலையான கூடுதல் தருகிறது.",
  "l4.medicine":"Q என்பது சொட்டு மூலம் வரும் மருந்து (மணிக்கு mg): அளவு Q/P = {eq} {yu} இல் நிலைபெறுகிறது; அங்கே சொட்டும் உடல் நீக்குவதும் சமம்.","l4.savings":"Q என்பது ஒவ்வோர் ஆண்டும் சேர்க்கும் பணம்: வட்டி (Py உறுப்பு), வைப்புகள் (Q) சேர்ந்து இருப்பைப் பெருக்குகின்றன.","h1":"{de}: வலப்புறம் y/x ஐ மட்டுமே சார்ந்துள்ளது, எனவே சமன்பாடு சமபடித்தானது: F(λx, λy) = F(x, y).",
  "h2":"y = vx எனப் பிரதியிடுக; அப்போது dy/dx = v + x dv/dx. எனவே x dv/dx = {rhs}, மாறிகள் பிரிகின்றன.","h3":"(1, {y1}) வழியே செல்லும் தீர்வு {sol}. x = {x} இல் y = {y}.","h4":"சாய்வுப் புலத்தைப் பாருங்கள்: ஆதிப்புள்ளி வழியே செல்லும் ஒவ்வொரு நேர்கோட்டிலும் சாய்வுகள் சமம். இதுவே சமபடித்தான சமன்பாட்டின் அடையாளம்.",
  "fq1":"பலகையில்: பொதுத் தீர்வு {gen}. t = 0 இல் மதிப்பு {y0} எனில் C, சிறப்புத் தீர்வைக் காண்க.","fq2":"{de} இன் வரிசை, படியைக் காண்க.","fs2a":"மிக உயர்ந்த வகைக்கெழு → வரிசை {o}",
  "fs2b":"அதன் அடுக்கு → படி {d}","fq3":"வளைவரைக் குடும்பம் {f} இன் வகைக்கெழுச் சமன்பாட்டை அமைக்க (A, B மாறத்தக்க மாறிலிகள்).","fs3":"{n} மாறத்தக்க மாறிலி(கள்): {n} முறை வகையிட்டு அவற்றை நீக்குக",
  "fq4":"மாறிகளைப் பிரித்து dy/dx = {a}x/y, y(0) = {b} ஐத் தீர்க்க.","lq1":"பலகையில்: {de}, t = 0 இல் மதிப்பு {y0}. தொகையிடும் காரணி மூலம் t = {t} {tu} இல் மதிப்பைக் காண்க.","lq2":"dy/dx + {p}y = {q}, y(0) = 0 ஐத் தீர்க்க.",
  "lq3":"x > 0 க்கு dy/dx + y/x = {a}x ஐத் தீர்க்க.","lq4":"dy/dx + {p}y = e^(−{p}x) ஐத் தீர்க்க.","hq1":"பலகையில்: {de}, y(1) = {y1}. x = {x} இல் y ஐக் காண்க.",
  "hq2":"dy/dx = {f} சமபடித்தான சமன்பாடா?","hs2":"x க்குப் பதில் λx, y க்குப் பதில் λy வைக்க","hs2y":"λ நீங்குகிறது: F(λx, λy) = F(x, y)",
  "hs2n":"λ நீங்கவில்லை: F(λx, λy) ≠ F(x, y)","c.homy":"ஆம், சமபடித்தானது","c.homn":"இல்லை, சமபடித்தானது அல்ல",
  "hq3":"x > 0 க்கு சமபடித்தான சமன்பாடு dy/dx = y/x + {a} ஐத் தீர்க்க.","hq4":"x > 0 க்கு சமபடித்தான சமன்பாடு dy/dx = y/x + {a}(y/x)² ஐத் தீர்க்க."
 },
 kn:{
  "sw.almost0":"ಬಹುತೇಕ 0 {yu}","sw.person1":"1 ವ್ಯಕ್ತಿ","sw.personN":"{n} ಜನ","sw.per_tea":"ಪ್ರತಿ ನಿಮಿಷಕ್ಕೆ","sw.per_town":"ಪ್ರತಿ ವರ್ಷಕ್ಕೆ","sw.per_medicine":"ಪ್ರತಿ ಗಂಟೆಗೆ","sw.per_savings":"ಪ್ರತಿ ವರ್ಷಕ್ಕೆ","sw.tea":"{y0} °C ನಲ್ಲಿರುವ ಒಂದು ಕಪ್ ಚಹಾ {Ts} °C ಕೋಣೆಯಲ್ಲಿ ತಣ್ಣಗಾಗುತ್ತದೆ.","sw.town":"ಒಂದು ಪಟ್ಟಣದ ಜನಸಂಖ್ಯೆ {y0}; ಅದು ವರ್ಷಕ್ಕೆ ಸುಮಾರು {k} % ಬೆಳೆಯುತ್ತದೆ.","sw.medicine":"ಒಬ್ಬ ರೋಗಿಯ ದೇಹದಲ್ಲಿ ಒಂದು ಔಷಧಿ {y0} mg ಇದೆ; ಅದು ಗಂಟೆಗೆ {k} % ದರದಲ್ಲಿ ಹೊರಹೋಗುತ್ತದೆ. (ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ: ಯಾವಾಗಲೂ ವೈದ್ಯರ ಸಲಹೆ ಪಾಲಿಸಿ.)","sw.savings":"{y0} ಏಕಮಾನಗಳ ಉಳಿತಾಯ ವರ್ಷಕ್ಕೆ {k} % ಬೆಳೆಯುತ್ತದೆ, ನಿರಂತರವಾಗಿ ಸೇರುತ್ತಾ.","sw.euler1":"<b>ಅವಕಲನ ಸಮೀಕರಣ</b> ಯಾವುದೋ ಒಂದು ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ. <b>ಆಯ್ಲರ್ ವಿಧಾನ</b> ಚಿಕ್ಕ ಹೆಜ್ಜೆಗಳಲ್ಲಿ ಮುಂದೆ ಸಾಗುತ್ತದೆ: ಹೊಸ ಮೌಲ್ಯ = ಹಳೆಯ ಮೌಲ್ಯ + ಹೆಜ್ಜೆ × ದರ.","sw.euler2one":"{n} ಹೆಜ್ಜೆಯಲ್ಲಿ (ಪ್ರತಿಯೊಂದೂ {h} {tu}) t = {t} ನಲ್ಲಿ ತಲುಪುವ ಮೌಲ್ಯ {Y}. ನಿಖರ ಉತ್ತರ {Ye}.","sw.euler2":"{n} ಹೆಜ್ಜೆಗಳಲ್ಲಿ (ಪ್ರತಿಯೊಂದೂ {h} {tu}) t = {t} ನಲ್ಲಿ ತಲುಪುವ ಮೌಲ್ಯ {Y}. ನಿಖರ ಉತ್ತರ {Ye}.","sw.tryE":"ಪ್ರಯತ್ನಿಸಿ: ಹೆಚ್ಚು ಹೆಜ್ಜೆಗಳನ್ನು ಬಳಸಿ, ಹೆಜ್ಜೆಗಳ ದಾರಿ ನಿಜವಾದ ವಕ್ರರೇಖೆಗೆ ಅಂಟಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.logi1":"ಜಾಗ ಅಥವಾ ಆಹಾರ ಕಡಿಮೆಯಾದಾಗ ನಿಜವಾದ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ. ಆ ಜಾಗ ಗರಿಷ್ಠ ಹಿಡಿಯುವುದು: K = {K} {yu}.","sw.logi2":"ಬೆಳವಣಿಗೆ ಮೊದಲು ವೇಗ, ಮಿತಿಯ ಹತ್ತಿರ ಅತಿ ನಿಧಾನ: {t} {tu} ನಂತರ ಸುಮಾರು <b>{Y}</b>.","sw.tryL":"ಪ್ರಯತ್ನಿಸಿ: K ಬದಲಿಸಿ, S ಆಕಾರದ ವಕ್ರರೇಖೆ ಹೊಸ ಎತ್ತರದಲ್ಲಿ ಚಪ್ಪಟೆಯಾಗುವುದನ್ನು ನೋಡಿ.","sw.homo1":"ಈ ಮೋಡ್ ಬೇರೆ ರೀತಿಯ ನಿಯಮವನ್ನು ನೋಡುತ್ತದೆ, dy/dx = (x{tm}) ÷ x; ಇದನ್ನು y = v × x ಎಂದು ಬರೆದು ಬಿಡಿಸಲಾಗುತ್ತದೆ.","sw.homo2":"x = 1 ನಲ್ಲಿ ಆರಂಭದ ಮೌಲ್ಯ y = {hy} ಆದರೆ, ಪರಿಹಾರ x = {x} ನಲ್ಲಿ y = <b>{v}</b> ಕೊಡುತ್ತದೆ.","sw.tryH":"ಪ್ರಯತ್ನಿಸಿ: ಆರಂಭದ ಮೌಲ್ಯ ಬದಲಿಸಿ, ವಕ್ರರೇಖೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.deCool":"<b>ಅವಕಲನ ಸಮೀಕರಣ</b> ಎಂದರೆ ಯಾವುದೋ ಒಂದು ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ ಎಂಬುದರ ನಿಯಮ. ಇಲ್ಲಿ ದರ ಚಹಾ ಮತ್ತು ಕೋಣೆಯ ತಾಪದ ವ್ಯತ್ಯಾಸವನ್ನು ಅವಲಂಬಿಸಿದೆ. ವ್ಯತ್ಯಾಸ ಹೆಚ್ಚಾದರೆ, ವೇಗವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ.","sw.deGrow":"<b>ಅವಕಲನ ಸಮೀಕರಣ</b> ಎಂದರೆ ಯಾವುದೋ ಒಂದು ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ ಎಂಬುದರ ನಿಯಮ. ಇಲ್ಲಿ ದರ ಈಗ ಎಷ್ಟಿದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ. ಈಗ ಹೆಚ್ಚಿದ್ದರೆ, ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.","sw.deDecay":"<b>ಅವಕಲನ ಸಮೀಕರಣ</b> ಎಂದರೆ ಯಾವುದೋ ಒಂದು ಎಷ್ಟು ವೇಗವಾಗಿ ಬದಲಾಗುತ್ತದೆ ಎಂಬುದರ ನಿಯಮ. ಇಲ್ಲಿ ದರ ಈಗ ಎಷ್ಟಿದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ. ಈಗ ಹೆಚ್ಚಿದ್ದರೆ, ವೇಗವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.extraLoss":"{t1} {q} {yu} ಹೆಚ್ಚುವರಿ ಸ್ಥಿರ ನಷ್ಟ ಸೇರಿಸಲಾಗಿದೆ. {t} {tu} ನಂತರ: <b>{Y}</b>.","sw.extraIn":"{t1} {q} {yu} ಹೆಚ್ಚುವರಿ ಸ್ಥಿರ ಸೇರ್ಪಡೆ ಸೇರಿಸಲಾಗಿದೆ. {t} {tu} ನಂತರ: <b>{Y}</b>.","sw.kCool":"ದರದ ಸಂಖ್ಯೆ k = {k}, {t1}. {t} {tu} ನಂತರ ಈ ಪರಿಮಾಣದ ({ly}) ಮೌಲ್ಯ: <b>{Y}</b>.","sw.kPct":"ದರದ ಸಂಖ್ಯೆ k = {k} ({pc} %), {t1}. {t} {tu} ನಂತರ ಈ ಪರಿಮಾಣದ ({ly}) ಮೌಲ್ಯ: <b>{Y}</b>.","sw.atRoom":"ಚಹಾ ಕೋಣೆಯ ತಾಪ {Ts} °C ತಲುಪಿದೆ: ವ್ಯತ್ಯಾಸವಿಲ್ಲ, ಇನ್ನು ಬದಲಾವಣೆಯಿಲ್ಲ.","sw.warm":"ಚಹಾ ಕೋಣೆಗಿಂತ ತಣ್ಣಗೆ ಆರಂಭವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು {Ts} °C ಕಡೆಗೆ <b>ಬಿಸಿಯಾಗುತ್ತದೆ</b>, ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ.","sw.slower":"ಈಗ ಕೋಣೆಯೊಂದಿಗೆ ವ್ಯತ್ಯಾಸ {g} °C, ಆದ್ದರಿಂದ ಆರಂಭಕ್ಕಿಂತ ನಿಧಾನವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ.","sw.fast":"ಈಗ ಕೋಣೆಯೊಂದಿಗೆ ವ್ಯತ್ಯಾಸ {g} °C, ಆದ್ದರಿಂದ ಅದು ವೇಗವಾಗಿ ತಣ್ಣಗಾಗಲು ಆರಂಭಿಸುತ್ತದೆ.","sw.dbl":"ಆರಂಭದ ಮೊತ್ತ ಎಷ್ಟೇ ಇರಲಿ, ಅದು ಎರಡರಷ್ಟಾಗಲು ಬೇಕಾಗುವ ಸಮಯ {n} {tu}.","sw.half":"ಆರಂಭದ ಮೊತ್ತ ಎಷ್ಟೇ ಇರಲಿ, ಅದು ಅರ್ಧವಾಗಲು ಬೇಕಾಗುವ ಸಮಯ {n} {tu}.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚುಕ್ಕೆ ವಕ್ರರೇಖೆಯ ಮೇಲೆ ಜಾರುವುದನ್ನು ನೋಡಿ.",
  "p.K":"K: ಧಾರಣ ಸಾಮರ್ಥ್ಯ (ಲಾಜಿಸ್ಟಿಕ್)","p.es":"ಆಯ್ಲರ್ ಹಂತಗಳು n","c.m4":"ಆಯ್ಲರ್ ವಿಧಾನ","c.m5":"ಲಾಜಿಸ್ಟಿಕ್ ಮಾದರಿ","v.eu":"ಆಯ್ಲರ್ ಅಂದಾಜು","v.ex":"ನಿಖರ ಬೆಲೆ","v.er":"ದೋಷ","v.infl":"ಅತಿ ವೇಗದ ಬೆಳವಣಿಗೆ","te1":"h = {h} {tu} ಇರುವ n = {n} ಹಂತಗಳ ಆಯ್ಲರ್ ವಿಧಾನ: t = {t} ನಲ್ಲಿ ಅಂದಾಜು {E} {yu}; ನಿಖರ ಪರಿಹಾರ {Y} {yu} ಕೊಡುತ್ತದೆ (ದೋಷ {e}).","te2":"ಪ್ರತಿ ಹಂತ ಇಳಿಜಾರು ಕ್ಷೇತ್ರವನ್ನು ಅನುಸರಿಸುತ್ತದೆ: yₙ₊₁ = yₙ + h·f(tₙ, yₙ). ಇದು ಸ್ಪರ್ಶಕಗಳ ಮೇಲೆ ನಡೆಯುವುದರಿಂದ ವಕ್ರ ಬಾಗಿದಾಗ ಪಕ್ಕಕ್ಕೆ ಸರಿಯುತ್ತದೆ.","te3":"ಕೇಳಿ: h ಅರ್ಧ ಮಾಡಿದರೆ ದೋಷ ಏನಾಗುತ್ತದೆ? (ಸುಮಾರು ಅರ್ಧ: ಆಯ್ಲರ್ ವಿಧಾನ ಮೊದಲ ಕ್ರಮದ್ದು.)","te4":"ಸೂತ್ರದಿಂದ ಬಿಡಿಸಲಾಗದ ಸಮೀಕರಣಗಳನ್ನು — ಹವಾಮಾನ, ಕಕ್ಷೆಗಳು, ಸಾಂಕ್ರಾಮಿಕಗಳು — ಕಂಪ್ಯೂಟರ್‌ಗಳು ತುಂಬಾ ಚಿಕ್ಕ ಹಂತಗಳ ಆಯ್ಲರ್ ವಿಧಾನದಿಂದ ಬಿಡಿಸುತ್ತವೆ.","tl1":"ಲಾಜಿಸ್ಟಿಕ್ ಬೆಳವಣಿಗೆ: dP/dt = {k}P(1 − P/{K}). P ಚಿಕ್ಕದಿದ್ದಾಗ ಬಹುತೇಕ ಘಾತೀಯ, ನಂತರ ಧಾರಣ ಸಾಮರ್ಥ್ಯ K = {K} ಹತ್ತಿರ ನಿಧಾನ. ಈಗ P({t}) = {P} {yu}.","tl2":"ಚರಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳಿಂದ: P(t) = K ÷ (1 + ((K − P₀) ÷ P₀)e^(−kt)). t → ∞ ಆದಾಗ ಯಾವುದೇ P₀ > 0 ಗೆ P → K.","tl3":"ಬೆಳವಣಿಗೆಯ ದರ P = K/2 = {K2} (ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು) ನಲ್ಲಿ ಗರಿಷ್ಠ, t = {tm} {tu} ನಲ್ಲಿ ತಲುಪುತ್ತದೆ; ಗರಿಷ್ಠ ದರ kK/4 = {R} {yu}/{tu}.","tl3b":"ಇಲ್ಲಿ P₀ ಈಗಾಗಲೇ K/2 ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಮುಂದೆ ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಇಲ್ಲ: ವಕ್ರ ತಕ್ಷಣ K ಕಡೆ ಬಾಗುತ್ತದೆ. ಸಾಧ್ಯವಾದ ಗರಿಷ್ಠ ದರ kK/4 = {R}.","tl4":"ಕೇಳಿ: P₀ > K ಆದರೆ ಇಳಿಜಾರು ಕ್ಷೇತ್ರ ಏನು ಹೇಳುತ್ತದೆ? (dP/dt < 0: ಜನಸಂಖ್ಯೆ K ಗೆ ಇಳಿಯುತ್ತದೆ.)","qe1":"ಫಲಕದಲ್ಲಿ: {de}, y(0) = {y0}. {n} ಹಂತಗಳ ಆಯ್ಲರ್ ವಿಧಾನದಿಂದ t = {t} ನಲ್ಲಿ y ಅಂದಾಜಿಸಿ.","ql1":"ಫಲಕದಲ್ಲಿ: dP/dt = {k}P(1 − P/{K}), P(0) = {P0}. P({t}) ಕಂಡುಹಿಡಿಯಿರಿ.","qE":"dy/dt = y, y(0) = {y}. h = {h} ಇರುವ ಎರಡು ಆಯ್ಲರ್ ಹಂತಗಳಿಂದ y({h}·2) ಅಂದಾಜಿಸಿ.","sE":"ನಿಖರ: {e} — y ಮೇಲಕ್ಕೆ ಬಾಗುತ್ತಿರುವುದರಿಂದ ಆಯ್ಲರ್ ಕಡಿಮೆ ಅಂದಾಜು ಕೊಡುತ್ತದೆ.","qL":"dP/dt = {k}P(1 − P/{K}). ಯಾವ ಜನಸಂಖ್ಯೆಯಲ್ಲಿ ಬೆಳವಣಿಗೆ ಅತಿ ವೇಗ, ಆ ದರ ಎಷ್ಟು?","sL1":"dP/dt = kP − kP²/K, P ಯಲ್ಲಿ ಕೆಳಮುಖ ಪರವಲಯ; ಅದರ ಶಿಖರ P = K/2 = {K}/2 ನಲ್ಲಿ.",
  "name":"ಅವಕಲ ಸಮೀಕರಣಗಳು: ಬೆಳವಣಿಗೆ ಮತ್ತು ಕ್ಷಯ","fsub":"ಬದಲಾವಣೆಯ ದರ ಪ್ರಮಾಣಕ್ಕೆ ಅನುಲೋಮಾನುಪಾತ: k > 0 ಆದರೆ ಬೆಳವಣಿಗೆ · ಕ್ಷಯ: dy/dt = −ky · ತಣ್ಣಗಾಗುವಿಕೆ: dT/dt = −k(T − Ts)",
  "idea":"ಯಾವುದೇ ವಸ್ತು ತನ್ನ ಈಗಿನ ಪ್ರಮಾಣಕ್ಕೆ ಅನುಲೋಮಾನುಪಾತದ ದರದಲ್ಲಿ ಬದಲಾದರೆ, ಅದು ಘಾತೀಯವಾಗಿ ಬೆಳೆಯುತ್ತದೆ ಅಥವಾ ಕುಗ್ಗುತ್ತದೆ. ಇಳಿಜಾರು ಕ್ಷೇತ್ರ ಪ್ರತಿ ಬಿಂದುವಿನಲ್ಲಿ ದರ ತೋರಿಸುತ್ತದೆ; ಪರಿಹಾರ ವಕ್ರ ಅದನ್ನು ಅನುಸರಿಸುತ್ತದೆ.",
  "p.y0":"ಆರಂಭಿಕ ಪ್ರಮಾಣ y₀","p.k":"k: ದರ ಸ್ಥಿರಾಂಕ","p.t":"ಸಮಯ",
  "ex.tea":"🍵 ಕೋಣೆಯಲ್ಲಿ ತಣ್ಣಗಾಗುವ ಚಹಾ","ex.town":"🏘️ ಪಟ್ಟಣದ ಜನಸಂಖ್ಯೆ","ex.medicine":"💊 ದೇಹದಿಂದ ಹೊರಹೋಗುವ ಔಷಧ","ex.savings":"🏦 ಬೆಳೆಯುವ ಉಳಿತಾಯ",
  "tea.ly":"ಚಹಾದ ತಾಪಮಾನ","tea.yu":"°C","tea.tu":"ನಿಮಿಷ",
  "town.ly":"ಜನಸಂಖ್ಯೆ","town.yu":"ಜನ","town.tu":"ವರ್ಷ",
  "medicine.ly":"ಉಳಿದ ಔಷಧ","medicine.yu":"ಮಿ.ಗ್ರಾಂ","medicine.tu":"ಗಂಟೆ",
  "savings.ly":"ಉಳಿತಾಯ","savings.yu":"ಘಟಕಗಳು","savings.tu":"ವರ್ಷ",
  "v.de":"ಸಮೀಕರಣ","v.rate":"ಈಗಿನ ದರ (ಇಳಿಜಾರು)","v.dbl":"ದ್ವಿಗುಣಗೊಳ್ಳುವ ಸಮಯ","v.half":"ಅರ್ಧವಾಗುವ ಸಮಯ",
  "c.room":"ಕೋಣೆ",
  "t1":"{de}: ದರ ಈಗಿನ ಪ್ರಮಾಣವನ್ನು ಅವಲಂಬಿಸಿದೆ. ಆರಂಭದಲ್ಲಿ ({y0} {yu}) ಪ್ರತಿ {tu}ಗೆ {s0} {yu} ಬದಲಾಗುತ್ತದೆ; t = {t} {tu} ನಲ್ಲಿ ಪ್ರತಿ {tu}ಗೆ {s1} {yu}.",
  "t2":"ಸಮೀಕರಣ ಬಿಡಿಸಿದರೆ {sol}. {t} {tu} ನಂತರ: {y} {yu}.",
  "t3.tea":"ಕೇಳಿ: ಚಹಾ ಮೊದಲು ಬೇಗ, ನಂತರ ನಿಧಾನವಾಗಿ ಏಕೆ ತಣ್ಣಗಾಗುತ್ತದೆ? (ದರ ಕೋಣೆಯೊಂದಿಗಿನ ವ್ಯತ್ಯಾಸವನ್ನು ಅವಲಂಬಿಸಿದೆ, ಈಗ {gap} °C, ಆ ವ್ಯತ್ಯಾಸ ಕಡಿಮೆಯಾಗುತ್ತ ಹೋಗುತ್ತದೆ.)",
  "t3.town":"ಕೇಳಿ: ಪಟ್ಟಣ ದ್ವಿಗುಣಗೊಳ್ಳಲು ಎಷ್ಟು ಕಾಲ ಬೇಕು? (ln 2 ÷ k = {dbl} ವರ್ಷ, ಆರಂಭ ಏನೇ ಇರಲಿ.) ನಿಜವಾದ ಪಟ್ಟಣಗಳಲ್ಲಿ ಜಾಗ ಮತ್ತು ನೀರು ಕಡಿಮೆಯಾದಾಗ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "t3.medicine":"ಕೇಳಿ: ಪ್ರಮಾಣ ಪ್ರತಿ {dbl} ಗಂಟೆಗೆ ಅರ್ಧವಾಗುತ್ತದೆ. ಡೋಸ್‌ಗಳನ್ನು ಸಮಯದ ಅಂತರದಲ್ಲಿ ಏಕೆ ಕೊಡುತ್ತಾರೆ? (ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ: ಯಾವಾಗಲೂ ವೈದ್ಯರ ಸೂಚನೆ ಪಾಲಿಸಿ.)",
  "t3.savings":"ಕೇಳಿ: 70ರ ನಿಯಮದ ಪ್ರಕಾರ ದ್ವಿಗುಣ ಸಮಯ ≈ 70 ÷ (ದರ %) = {r70} ವರ್ಷ. ಇದು ln 2 ÷ k = {dbl} ವರ್ಷಕ್ಕೆ ಎಷ್ಟು ಹತ್ತಿರವಿದೆ?",
  "t4":"ಇಳಿಜಾರು ಕ್ಷೇತ್ರದ ಪ್ರತಿ ಚಿಕ್ಕ ಗೆರೆ ಆ ಬಿಂದುವಿನಲ್ಲಿ ಇಳಿಜಾರು dy/dt ತೋರಿಸುತ್ತದೆ. ಪರಿಹಾರ ವಕ್ರ ಆ ಗೆರೆಗಳನ್ನು ಅನುಸರಿಸುತ್ತದೆ, ಹೊಳೆಯಲ್ಲಿ ತೇಲುವ ಎಲೆಯಂತೆ.",
  "q1.tea":"ಫಲಕದಲ್ಲಿ: {de}, ಚಹಾ {y0} °C ನಿಂದ ಆರಂಭ, ಕೋಣೆ 25 °C. {t} ನಿಮಿಷದ ನಂತರ ಅದರ ತಾಪಮಾನ ಎಷ್ಟು?",
  "q1.town":"ಫಲಕದಲ್ಲಿ: {de}, ಪಟ್ಟಣದಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {y0} ಜನ. {t} ವರ್ಷದ ನಂತರ ಜನಸಂಖ್ಯೆ ಎಷ್ಟು?",
  "q1.medicine":"ಫಲಕದಲ್ಲಿ: {de}, ದೇಹದಲ್ಲಿ {y0} ಮಿ.ಗ್ರಾಂ ಔಷಧವಿದೆ. {t} ಗಂಟೆಯ ನಂತರ ಎಷ್ಟು ಉಳಿಯುತ್ತದೆ?",
  "q1.savings":"ಫಲಕದಲ್ಲಿ: {de}, {y0} ಘಟಕ ಉಳಿತಾಯ ನಿರಂತರವಾಗಿ ಬೆಳೆಯುತ್ತದೆ. {t} ವರ್ಷದ ನಂತರ ಎಷ್ಟು?",
  "q2":"dy/dt = −{k}y, t = 0 ನಲ್ಲಿ y = {A}. t = {T} ಆದಾಗ y ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಪ್ರಮಾಣ dy/dt = {k}y ಪ್ರಕಾರ ಬೆಳೆಯುತ್ತದೆ. ಅದು ದ್ವಿಗುಣಗೊಳ್ಳಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s3a":"ದ್ವಿಗುಣ ಎಂದರೆ y = 2y₀, ಆದ್ದರಿಂದ 2y₀ = y₀e^(kT).",
  "q4":"{T0} °C ಪಾನೀಯವನ್ನು {Ts} °C ಕೋಣೆಯಲ್ಲಿ ಇಡಲಾಗಿದೆ, ಪ್ರತಿ ನಿಮಿಷಕ್ಕೆ dT/dt = −{k}(T − {Ts}). {t} ನಿಮಿಷದ ನಂತರ ಅದರ ತಾಪಮಾನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "p.m":"ಸಮೀಕರಣದ ಪ್ರಕಾರ","p.q":"Q (ರೇಖೀಯ ರೂಪ)","p.hb":"(x + by)/x ನಲ್ಲಿ b",
  "p.hy":"x = 1 ಆದಾಗ y","p.hx":"ಕೊನೆಯ x","v.hom":"ಏಕರೂಪ ಪರೀಕ್ಷೆ",
  "v.sol":"ಪರಿಹಾರ","v.if":"ಅನುಕಲನ ಅಪವರ್ತನ","v.ss":"ಸ್ಥಿರ ಸ್ಥಿತಿ Q/P",
  "v.nss":"ಸ್ಥಿರ ಸ್ಥಿತಿ","v.gen":"ಸಾಮಾನ್ಯ ಪರಿಹಾರ","v.part":"ವಿಶಿಷ್ಟ ಪರಿಹಾರ",
  "v.od":"ಕ್ರಮ, ಘಾತ","v.sep":"ಚರಾಕ್ಷರಗಳು ಬೇರ್ಪಟ್ಟಿವೆ","c.od":"ಕ್ರಮ {o}, ಘಾತ {d}",
  "c.m1":"ಸಾಮಾನ್ಯ ಮತ್ತು ವಿಶಿಷ್ಟ ಪರಿಹಾರ","c.m2":"ರೇಖೀಯ ರೂಪ, ಅನುಕಲನ ಅಪವರ್ತನ","c.m3":"ಏಕರೂಪ: y = vx",
  "c.fam":"ಪ್ರತಿ C ಗೆ ಒಂದು ವಕ್ರ","c.ray":"ಪ್ರತಿ ಕಿರಣದ ಮೇಲೆ ಒಂದೇ ಇಳಿಜಾರು","c.hom":"F(λx, λy) = F(x, y)",
  "f1":"ಸಾಮಾನ್ಯ ಪರಿಹಾರ {gen}: ಪ್ರತಿ ಸ್ಥಿರಾಂಕ C ಗೆ ಒಂದು ವಕ್ರ. ಆರಂಭಿಕ ಮೌಲ್ಯ (t = 0 ನಲ್ಲಿ {y0} {yu}) ಒಂದು ವಕ್ರವನ್ನು ಆರಿಸುತ್ತದೆ; ಅದೇ ವಿಶಿಷ್ಟ ಪರಿಹಾರ {sol}.","f2":"ರಚನೆ: ವಕ್ರಗಳ ಕುಟುಂಬ {gen} ಅನ್ನು ಒಮ್ಮೆ ಅವಕಲಿಸಿ C ಯನ್ನು ನಿವಾರಿಸಿ; ಮತ್ತೆ {de} ಸಿಗುತ್ತದೆ. ಒಂದು ಯಾದೃಚ್ಛಿಕ ಸ್ಥಿರಾಂಕ ಮೊದಲ ಕ್ರಮದ ಸಮೀಕರಣ, ಎರಡು ಸ್ಥಿರಾಂಕಗಳು ಎರಡನೇ ಕ್ರಮದ ಸಮೀಕರಣ ಕೊಡುತ್ತವೆ.","f3":"ಕ್ರಮ = ಸಮೀಕರಣದಲ್ಲಿನ ಅತ್ಯುನ್ನತ ಅವಕಲಜ (ಇಲ್ಲಿ 1). ಘಾತ = ಸಮೀಕರಣವು ಅವಕಲಜಗಳಲ್ಲಿ ಬಹುಪದಿಯಾಗಿರುವಾಗ ಆ ಅತ್ಯುನ್ನತ ಅವಕಲಜದ ಘಾತ (ಇಲ್ಲಿ 1).",
  "f4":"ಚರಾಕ್ಷರಗಳನ್ನು ಬೇರ್ಪಡಿಸಬಹುದು: {sep}. ಎರಡೂ ಬದಿ ಅನುಕಲಿಸಿ (ಎಡಕ್ಕೆ ಲಘುಗಣಕ), ಒಂದು ಸ್ಥಿರಾಂಕ ಸೇರಿಸಿ ಬಿಡಿಸಿ: {gen}.","l1":"ರೇಖೀಯ ರೂಪ: {lde}, ಆದ್ದರಿಂದ P = {P}, Q = {Q} (ಸಾಮಾನ್ಯವಾಗಿ P, Q ಗಳು t ಯ ಉತ್ಪನ್ನಗಳೂ ಆಗಿರಬಹುದು).","l2":"ಅನುಕಲನ ಅಪವರ್ತನ = e^(∫P dt) = e^({P}t). ಅದರಿಂದ ಗುಣಿಸಿದರೆ ಎಡಭಾಗ ಒಂದೇ ಅವಕಲಜವಾಗುತ್ತದೆ: d/dt (y × ಅಪವರ್ತನ) = Q × ಅಪವರ್ತನ.",
  "l3":"ಅನುಕಲಿಸಿ, ಆರಂಭಿಕ ಮೌಲ್ಯ ಬಳಸಿ: {lsol}. t = {t} {tu} ನಲ್ಲಿ: {y} {yu}.","l4.tea":"Q = k × ಕೋಣೆಯ ತಾಪ ಆದರೆ ನ್ಯೂಟನ್‌ನ ತಂಪಾಗುವಿಕೆಯ ನಿಯಮವೇ ಸಿಗುತ್ತದೆ; ದೊಡ್ಡ Q ಕಪ್ಪನ್ನು ಬಿಸಿಯಾಗಿಡುವ ಹೀಟರ್‌ನಂತೆ. ವಕ್ರ Q/P = {eq} {yu} ನಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತದೆ.","l4.town":"Q ಎಂದರೆ ಪ್ರತಿ ವರ್ಷ ಬಂದು ನೆಲೆಸುವ ಜನರು: ವಲಸೆ ಬೆಳವಣಿಗೆಗೆ ಸ್ಥಿರ ಸೇರ್ಪಡೆ ನೀಡುತ್ತದೆ.",
  "l4.medicine":"Q ಎಂದರೆ ಡ್ರಿಪ್ ಮೂಲಕ ಬರುವ ಔಷಧ (ಗಂಟೆಗೆ mg): ಮಟ್ಟ Q/P = {eq} {yu} ನಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತದೆ; ಅಲ್ಲಿ ಡ್ರಿಪ್ ಮತ್ತು ದೇಹ ಹೊರಹಾಕುವುದು ಸಮ.","l4.savings":"Q ಎಂದರೆ ಪ್ರತಿ ವರ್ಷ ಸೇರಿಸುವ ಹಣ: ಬಡ್ಡಿ (Py ಪದ) ಮತ್ತು ಠೇವಣಿ (Q) ಒಟ್ಟಾಗಿ ಮೊತ್ತವನ್ನು ಬೆಳೆಸುತ್ತವೆ.","h1":"{de}: ಬಲಭಾಗ y/x ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿತ, ಆದ್ದರಿಂದ ಸಮೀಕರಣ ಏಕರೂಪ: F(λx, λy) = F(x, y).",
  "h2":"y = vx ಎಂದಿಡಿ, ಆಗ dy/dx = v + x dv/dx. ಆಗ x dv/dx = {rhs}, ಚರಾಕ್ಷರಗಳು ಬೇರ್ಪಡುತ್ತವೆ.","h3":"(1, {y1}) ಮೂಲಕ ಹೋಗುವ ಪರಿಹಾರ {sol}. x = {x} ಆದಾಗ y = {y}.","h4":"ಇಳಿಜಾರು ಕ್ಷೇತ್ರ ನೋಡಿ: ಮೂಲಬಿಂದುವಿನ ಮೂಲಕ ಹೋಗುವ ಪ್ರತಿ ಸರಳರೇಖೆಯ ಮೇಲೆ ಇಳಿಜಾರುಗಳು ಸಮ. ಇದೇ ಏಕರೂಪ ಸಮೀಕರಣದ ಗುರುತು.",
  "fq1":"ಫಲಕದಲ್ಲಿ: ಸಾಮಾನ್ಯ ಪರಿಹಾರ {gen}. t = 0 ನಲ್ಲಿ ಮೌಲ್ಯ {y0} ಆದರೆ C ಮತ್ತು ವಿಶಿಷ್ಟ ಪರಿಹಾರ ಕಂಡುಹಿಡಿಯಿರಿ.","fq2":"{de} ಯ ಕ್ರಮ ಮತ್ತು ಘಾತ ಕಂಡುಹಿಡಿಯಿರಿ.","fs2a":"ಅತ್ಯುನ್ನತ ಅವಕಲಜ → ಕ್ರಮ {o}",
  "fs2b":"ಆ ಅವಕಲಜದ ಘಾತ → ಘಾತ {d}","fq3":"ವಕ್ರಗಳ ಕುಟುಂಬ {f} ಯ ಅವಕಲ ಸಮೀಕರಣ ರಚಿಸಿ (A, B ಯಾದೃಚ್ಛಿಕ ಸ್ಥಿರಾಂಕಗಳು).","fs3":"{n} ಯಾದೃಚ್ಛಿಕ ಸ್ಥಿರಾಂಕ(ಗಳು): {n} ಬಾರಿ ಅವಕಲಿಸಿ ಅವುಗಳನ್ನು ನಿವಾರಿಸಿ",
  "fq4":"ಚರಾಕ್ಷರಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ dy/dx = {a}x/y, y(0) = {b} ಬಿಡಿಸಿ.","lq1":"ಫಲಕದಲ್ಲಿ: {de}, t = 0 ನಲ್ಲಿ ಮೌಲ್ಯ {y0}. ಅನುಕಲನ ಅಪವರ್ತನದಿಂದ t = {t} {tu} ನಲ್ಲಿ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","lq2":"dy/dx + {p}y = {q}, y(0) = 0 ಬಿಡಿಸಿ.",
  "lq3":"x > 0 ಗೆ dy/dx + y/x = {a}x ಬಿಡಿಸಿ.","lq4":"dy/dx + {p}y = e^(−{p}x) ಬಿಡಿಸಿ.","hq1":"ಫಲಕದಲ್ಲಿ: {de}, y(1) = {y1}. x = {x} ಆದಾಗ y ಕಂಡುಹಿಡಿಯಿರಿ.",
  "hq2":"dy/dx = {f} ಏಕರೂಪ ಸಮೀಕರಣವೇ?","hs2":"x ಬದಲು λx, y ಬದಲು λy ಇಡಿ","hs2y":"λ ರದ್ದಾಗುತ್ತದೆ: F(λx, λy) = F(x, y)",
  "hs2n":"λ ರದ್ದಾಗುವುದಿಲ್ಲ: F(λx, λy) ≠ F(x, y)","c.homy":"ಹೌದು, ಏಕರೂಪ","c.homn":"ಇಲ್ಲ, ಏಕರೂಪವಲ್ಲ",
  "hq3":"x > 0 ಗೆ ಏಕರೂಪ ಸಮೀಕರಣ dy/dx = y/x + {a} ಬಿಡಿಸಿ.","hq4":"x > 0 ಗೆ ಏಕರೂಪ ಸಮೀಕರಣ dy/dx = y/x + {a}(y/x)² ಬಿಡಿಸಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, dew = route-boost words
kw:{
  en:{euw:["euler's method", "euler method", "euler step"],lgw:["logistic model","logistic differential","dp/dt = kp"],law:["differential equation","slope field","direction field","law of cooling","proportional to the amount","exponential growth and decay"],
    ex:{tea:["tea","coffee","cooling","cools"],town:["population","people","town"],medicine:["medicine","dose","bloodstream","mg "],savings:["savings","grow continuously","grows continuously","continuously"]},
    param:{y0:["amount"],k:["rate"],t:["time"]},
    fam:["general solution","particular solution","family of curves","order and degree","degree of","formation of","form the differential","arbitrary constant","variables separable","separate the variables"],lin:["linear differential","integrating factor","dy/dt + py","dy/dx + py"],hom:["homogeneous"],
    dew:["differential equation","slope field","direction field","law of cooling","continuously","continuous growth"]},
  es:{euw:["método de euler"],lgw:["modelo logístico"],law:["ecuación diferencial","ecuaciones diferenciales","campo de pendientes","ley de enfriamiento"],
    ex:{tea:["té ","café","se enfría","enfriamiento"],town:["población","personas","pueblo"],medicine:["medicamento","dosis","fármaco"],savings:["ahorro","de forma continua","continuamente"]},
    param:{y0:["cantidad"],k:["tasa"],t:["tiempo"]},
    fam:["solución general","solución particular","familia de curvas","orden y grado","formación de","constante arbitraria","variables separables"],lin:["diferencial lineal","factor integrante"],hom:["homogénea","homogenea"],
    dew:["ecuación diferencial","ecuaciones diferenciales","campo de pendientes","ley de enfriamiento","continuamente","de forma continua"]},
  hi:{euw:["ऑयलर विधि"],lgw:["लॉजिस्टिक मॉडल"],law:["अवकल समीकरण","ढाल क्षेत्र","शीतलन नियम"],
    ex:{tea:["चाय","कॉफ़ी","ठंडी"],town:["जनसंख्या","आबादी","कस्बे"],medicine:["दवा","खुराक","औषधि"],savings:["बचत","लगातार बढ़"]},
    param:{y0:["मात्रा"],k:["दर"],t:["समय"]},
    fam:["व्यापक हल","विशिष्ट हल","वक्र-कुल","कोटि और घात","स्वेच्छ अचर","चरों को अलग","चर पृथक"],lin:["रैखिक अवकल","समाकलन गुणक"],hom:["समघात","समांगी"],
    dew:["अवकल समीकरण","ढाल क्षेत्र","शीतलन नियम"]},
  te:{euw:["ఆయిలర్ పద్ధతి"],lgw:["లాజిస్టిక్ నమూనా"],law:["అవకలన సమీకరణ","వాలు క్షేత్రం","శీతలీకరణ నియమం"],
    ex:{tea:["టీ","కాఫీ","చల్లబడ"],town:["జనాభా","పట్టణ"],medicine:["మందు","మోతాదు","ఔషధ"],savings:["పొదుపు","నిరంతరం పెరుగు"]},
    param:{y0:["పరిమాణం"],k:["రేటు"],t:["కాలం"]},
    fam:["సాధారణ సాధన","ప్రత్యేక సాధన","వక్రాల కుటుంబ","క్రమం, ఘాతం","క్రమం మరియు ఘాతం","ఏకపక్ష స్థిరాంక","చరరాశులను వేరు"],lin:["రేఖీయ అవకలన","సమాకలన గుణక"],hom:["సమఘాత","సజాతీయ"],
    dew:["అవకలన సమీకరణ","వాలు క్షేత్రం","శీతలీకరణ నియమం"]},
  ta:{euw:["ஆய்லர் முறை"],lgw:["லாஜிஸ்டிக் மாதிரி"],law:["வகைக்கெழுச் சமன்பாடு","வகைக்கெழு சமன்பாடு","சாய்வுப் புலம்","குளிர்வு விதி"],
    ex:{tea:["தேநீர்","காபி","குளிர"],town:["மக்கள்தொகை","நகர"],medicine:["மருந்து","மாத்திரை"],savings:["சேமிப்பு","தொடர்ந்து வளர"]},
    param:{y0:["அளவு"],k:["வீதம்"],t:["நேரம்"]},
    fam:["பொதுத் தீர்வு","சிறப்புத் தீர்வு","வளைவரைக் குடும்ப","வரிசை, படி","வரிசை மற்றும் படி","மாறிகளைப் பிரி"],lin:["நேரியல் வகைக்கெழு","தொகையிடும் காரணி"],hom:["சமபடித்தான","சமப்படித்தான"],
    dew:["வகைக்கெழுச் சமன்பாடு","வகைக்கெழு சமன்பாடு","சாய்வுப் புலம்","குளிர்வு விதி"]},
  kn:{euw:["ಆಯ್ಲರ್ ವಿಧಾನ"],lgw:["ಲಾಜಿಸ್ಟಿಕ್ ಮಾದರಿ"],law:["ಅವಕಲ ಸಮೀಕರಣ","ಇಳಿಜಾರು ಕ್ಷೇತ್ರ","ತಂಪಾಗುವಿಕೆಯ ನಿಯಮ"],
    ex:{tea:["ಚಹಾ","ಕಾಫಿ","ತಣ್ಣಗಾ"],town:["ಜನಸಂಖ್ಯೆ","ಪಟ್ಟಣ"],medicine:["ಔಷಧ","ಮಾತ್ರೆ","ಡೋಸ್"],savings:["ಉಳಿತಾಯ","ನಿರಂತರವಾಗಿ"]},
    param:{y0:["ಪ್ರಮಾಣ"],k:["ದರ"],t:["ಸಮಯ"]},
    fam:["ಸಾಮಾನ್ಯ ಪರಿಹಾರ","ವಿಶಿಷ್ಟ ಪರಿಹಾರ","ವಕ್ರಗಳ ಕುಟುಂಬ","ಕ್ರಮ ಮತ್ತು ಘಾತ","ಚರಾಕ್ಷರಗಳನ್ನು ಬೇರ್ಪಡಿಸ"],lin:["ರೇಖೀಯ ಅವಕಲ","ಅನುಕಲನ ಅಪವರ್ತನ"],hom:["ಏಕರೂಪ ಅವಕಲ","ಸಮಘಾತ"],
    dew:["ಅವಕಲ ಸಮೀಕರಣ","ಇಳಿಜಾರು ಕ್ಷೇತ್ರ","ತಂಪಾಗುವಿಕೆಯ ನಿಯಮ","ನಿರಂತರವಾಗಿ"]}
}
});
})(window.TB);
