// Integration by Partial Fractions — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='partialfrac', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const num=(v,d,lo,hi)=>clamp(isFinite(+v)&&v!==''&&v!=null?+v:d,lo,hi);
const sg=v=>v<0?'−'+fmt(-v):fmt(v), fp=v=>v<0?'('+sg(v)+')':fmt(v);
const lin=(p,q)=>{ let o=''; if(Math.abs(p)>1e-12) o=(p<0?'−':'')+(Math.abs(Math.abs(p)-1)<1e-12?'':fmt(Math.abs(p)))+'x'; if(Math.abs(q)>1e-12||!o) o+=o?(q<0?' − ':' + ')+fmt(Math.abs(q)):sg(q); return o; };
const fac=a=>Math.abs(a)<1e-12?'x':'(x '+(a<0?'− ':'+ ')+fmt(Math.abs(a))+')';
const bare=a=>Math.abs(a)<1e-12?'x':'x '+(a<0?'− ':'+ ')+fmt(Math.abs(a));
const LOOK={split:{ic:'✂️',col:'#42a5f5'},area:{ic:'🌷',col:'#9ccc65'},pond:{ic:'🐟',col:'#26c6da'},tap:{ic:'🚰',col:'#5c6bc0'}};
const idOf=ex=>LOOK[ex&&ex.id]?ex.id:'split';
const units=ex=>{ const id=idOf(ex); return id==='area'?{xu:'m',ru:'m²'}:id==='pond'||id==='tap'?{xu:tx(id+'.xu'),ru:tx(id+'.ru')}:{xu:'',ru:''}; };
const fstr=(P,Q,a,b)=>(Math.abs(P)<1e-12?sg(Q):'('+lin(P,Q)+')')+' ÷ '+(a===b?fac(a)+'²':'('+fac(a)+fac(b)+')');
const two=(A,da,B,db)=>fmt(A)+' ÷ '+da+(B<0?'  −  ':'  +  ')+fmt(Math.abs(B))+' ÷ '+db;
const lnT=(k,v)=>Math.abs(k)<1e-12?0:k*Math.log(Math.abs(v));
// G4 modes: long division of an improper fraction (x² + px + q) ÷ (x + a), and completing the square in 1 ÷ (x² + px + q)
const PM=['(px + q) ÷ ((x + a)(x + b))','(x² + px + q) ÷ (x + a)','1 ÷ (x² + px + q)'], pmOf=p=>Math.max(0,PM.indexOf(p.m));
const quad=(P,Q)=>'x²'+(Math.abs(P)<1e-12?'':(P<0?' − ':' + ')+(Math.abs(Math.abs(P)-1)<1e-12?'':fmt(Math.abs(P)))+'x')+(Math.abs(Q)<1e-12?'':(Q<0?' − ':' + ')+fmt(Math.abs(Q)));
const modeCalc=(mode,P,Q,a,x1,x2)=>{ const lo=Math.min(x1,x2), hi=Math.max(x1,x2); let f,F,poles=[],o={};
  if(mode===1){ const qc=P-a, R=Q-a*qc; f=x=>(x*x+P*x+Q)/(x+a); F=x=>x*x/2+qc*x+lnT(R,x+a); if(Math.abs(R)>1e-12) poles=[-a];
    o={qc,R,lhs:'('+quad(P,Q)+') ÷ '+fac(a),rhs:lin(1,qc)+(R<0?' − ':' + ')+fmt(Math.abs(R))+' ÷ '+fac(a),
      Fs:'x²/2'+(Math.abs(qc)<1e-12?'':(qc<0?' − ':' + ')+(Math.abs(Math.abs(qc)-1)<1e-12?'':fmt(Math.abs(qc)))+'x')+(Math.abs(R)<1e-12?'':(R<0?' − ':' + ')+fmt(Math.abs(R))+' ln|'+bare(a)+'|')}; }
  else { const k=P/2, m2=Q-k*k; f=x=>1/(x*x+P*x+Q); const u=bare(k);
    if(m2>1e-12){ const m=Math.sqrt(m2); F=x=>Math.atan((x+k)/m)/m; o={kind:'atan',Fs:'(1/'+fmt(m,4)+') tan⁻¹(('+u+') ÷ '+fmt(m,4)+')'}; }
    else if(m2<-1e-12){ const sq=Math.sqrt(-m2); F=x=>Math.log(Math.abs((x+k-sq)/(x+k+sq)))/(2*sq); poles=[-k+sq,-k-sq]; o={kind:'ln',Fs:'(1/'+fmt(2*sq,4)+') ln|('+u+' − '+fmt(sq,4)+') ÷ ('+u+' + '+fmt(sq,4)+')|'}; }
    else { F=x=>-1/(x+k); poles=[-k]; o={kind:'sq',Fs:'−1 ÷ '+fac(k)}; }
    Object.assign(o,{k,m2,lhs:'1 ÷ ('+quad(P,Q)+')',rhs:'1 ÷ ('+fac(k)+'²'+(Math.abs(m2)<1e-12?'':(m2<0?' − ':' + ')+fmt(Math.abs(m2),4))+')'}); }
  const bad=poles.find(z=>z>=lo-1e-9&&z<=hi+1e-9), div=bad!=null;
  return Object.assign(o,{mode,P,Q,a,b:a,x1,x2,lo,hi,rep:false,A:NaN,B:NaN,F,f,poles,bad,div,I:div?NaN:F(x2)-F(x1)}); };
TB.topic({
id:ID, subj:'math', ord:107, short:"(px + q)/((x + a)(x + b)) = A/(x + a) + B/(x + b)",
hint:[],
// "partial fractions" (any language) or a fraction over a product of linear factors, e.g. 1/(x(x + 1)) or 6/((x + 1)(x + 3)),
// beats Integrals' "integra" boost, Integration Techniques and Fractions' "a/b" pattern
route:[{re:'^(?=.*(integra|∫|antideriv|समाकल|సమాకల|தொகையீ|ಅನುಕಲನ))(?=.*(long division|improper fraction|complet(e|ing) the square|divisi[oó]n larga|fracci[oó]n impropia|completa(r|ndo) (el )?cuadrado|दीर्घ विभाजन|वर्ग पूरा|దీర్ఘ భాగహార|వర్గాన్ని పూర్తి|వర్గం పూర్తి|நீள் வகுத்தல்|வர்க்கத்தைப் பூர்த்தி|வர்க்கம் நிறை|ದೀರ್ಘ ಭಾಗಾಕಾರ|ವರ್ಗವನ್ನು ಪೂರ್ಣ|ವರ್ಗ ಪೂರ್ಣ))',s:45},{re:'partial fraction|fracci[oó]n(es)? parcial|आंशिक भिन्न|పాక్షిక భిన్న|பகுதிப் பின்ன|ಆಂಶಿಕ ಭಿನ್ನ',s:40},
       {re:'/\\s*\\(\\s*(\\(\\s*\\d*\\.?\\d*\\s*[xt]\\s*([-+−]\\s*\\d+(\\.\\d+)?)?\\s*\\)|[xt])\\s*[·*]?\\s*\\(\\s*(\\d+(\\.\\d+)?\\s*[-+−]\\s*)?\\d*\\.?\\d*\\s*[xt]',s:30}],
formula:'∫ (px + q) ÷ ((x + a)(x + b)) dx = A ln|x + a| + B ln|x + b| + C',
params:{ m:{l:'p.m',choice:PM}, p:{l:'p.p',u:'',min:-20,max:20,step:0.5}, q:{l:'p.q',u:'',min:-50,max:50,step:0.5}, a:{l:'p.a',u:'',min:-10,max:10,step:1}, b:{l:'p.b',u:'',min:-10,max:10,step:1},
         x1:{l:'p.x1',u:'',min:0,max:30,step:0.1}, x2:{l:'p.x2',u:'',min:0,max:30,step:0.1} },
examples:[
  {id:'split',set:{p:0,q:1,a:0,b:1,x1:1,x2:4}},
  {id:'area',set:{p:0,q:6,a:1,b:3,x1:0,x2:3}},
  {id:'pond',set:{p:0,q:-10,a:0,b:-10,x1:1,x2:5}},
  {id:'tap',set:{p:20,q:30,a:1,b:3,x1:0,x2:10}}
],
calc(p){ const P=num(p.p,0,-20,20), Q=num(p.q,1,-50,50), a=Math.round(num(p.a,0,-10,10)), b=Math.round(num(p.b,1,-10,10)), x1=num(p.x1,1,0,30), x2=num(p.x2,2,0,30);
  const mode=pmOf(p); if(mode) return modeCalc(mode,P,Q,a,x1,x2);
  const rep=a===b; let A, B, F;
  if(!rep){ A=(Q-P*a)/(b-a); B=(Q-P*b)/(a-b); F=x=>lnT(A,x+a)+lnT(B,x+b); }
  else { A=P; B=Q-P*a; F=x=>lnT(A,x+a)-(Math.abs(B)<1e-12?0:B/(x+a)); }
  const f=x=>(P*x+Q)/((x+a)*(x+b)), lo=Math.min(x1,x2), hi=Math.max(x1,x2);
  const poles=[]; if(Math.abs(A)>1e-12||rep&&Math.abs(B)>1e-12) poles.push(-a); if(!rep&&Math.abs(B)>1e-12) poles.push(-b);
  const bad=poles.find(z=>z>=lo-1e-9&&z<=hi+1e-9), div=bad!=null;
  const I=div?NaN:F(x2)-F(x1);
  return {P,Q,a,b,x1,x2,lo,hi,rep,A,B,F,f,poles,bad,div,I}; },
vals(p,r,ex){ const u=units(ex);
  if(r.mode){ const lim=[tx('v.lim'),fmt(r.x1)+' → '+fmt(r.x2)], I=[tx('v.I'),r.div?tx('v.div',{z:fmt(r.bad)}):fmt(r.I,4)];
    return r.mode===1?[['f(x)',r.lhs],[tx('v.qr'),r.rhs],[tx('v.quo'),lin(1,r.qc)+',  R = '+fmt(r.R)],['F(x)',r.Fs],lim,I]
      :[['f(x)',r.lhs],[tx('v.csq'),r.rhs],['k = p/2, m² = q − k²',fmt(r.k)+', '+fmt(r.m2,4)],['F(x)',r.Fs],lim,I]; }
  const rows=[['f(x)',fstr(r.P,r.Q,r.a,r.b)],
    [tx('v.split'),r.rep?two(r.A,fac(r.a),r.B,fac(r.a)+'²'):two(r.A,fac(r.a),r.B,fac(r.b))],
    ['A, B',fmt(r.A)+', '+fmt(r.B)],[tx('v.lim'),fmt(r.x1)+' → '+fmt(r.x2)+(u.xu?' '+u.xu:'')]];
  rows.push([tx('v.I'),r.div?tx('v.div',{z:fmt(r.bad)}):fmt(r.I)+(u.ru?' '+u.ru:'')]); return rows; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], M=(v,d)=>fmt(v,d).replace(/^-/,'−'), u=r.mode?{xu:'',ru:''}:units(ex), id=idOf(ex), S=(k,v)=>tx('sw.'+k,v);
  if(r.mode){ out.push(S('m.q',{l:r.lhs,a:fmt(r.x1),b:fmt(r.x2)}));
    out.push(r.mode===1?S('m.div',{l:r.lhs,r:r.rhs}):S('m.sq',{k:fmt(r.k),l:r.lhs,r:r.rhs}));
    out.push(r.div?S('m.inf',{z:fmt(r.bad)}):S('m.area',{I:M(r.I,3)}));
    out.push(S('m.try')); return out; }
  const f=fstr(r.P,r.Q,r.a,r.b);
  out.push(S('q.'+id,{f,a:fmt(r.x1),b:fmt(r.x2)}));
  out.push(S('idea'));
  out.push(r.rep?S('rep',{f,s:two(r.A,fac(r.a),r.B,fac(r.a)+'²')}):S('split',{f,s:two(r.A,fac(r.a),r.B,fac(r.b)),fa:fac(r.a),x:M(-r.a),A:M(r.A)}));
  out.push(r.div?S('inf',{z:fmt(r.bad)}):S('tot',{a:fmt(r.x1),b:fmt(r.x2),I:M(r.I),ru:u.ru?' '+u.ru:''}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(r.mode){ const o={f:r.lhs,g:r.rhs,F:r.Fs,P:fmt(r.P),Q:fmt(r.Q),qc:lin(1,r.qc||0),R:fmt(r.R),a:bare(r.a),k:fmt(r.k),h:fmt(r.P/2),kk:fmt((r.k||0)*(r.k||0),4),m2:fmt(r.m2,4),
      x1:fmt(r.x1),x2:fmt(r.x2),I:fmt(r.I,4),z:fmt(r.bad)};
    const id=r.mode===1?'div':'sq'; return [tx('t1.'+id,o),tx(r.mode===1?'t2.div':'t2.sq.'+r.kind,o),tx('t3.'+id,o),tx(r.div?'t4d':'t4.m',o),tx('tdiv'),tx('tsq')]; }
  return this.talk0(p,r,ex).concat([tx('tdiv'),tx('tsq')]); },
talk0(p,r,ex){ const u=units(ex), id=idOf(ex);
  const o={f:fstr(r.P,r.Q,r.a,r.b),A:fmt(r.A),B:fmt(r.B),da:bare(r.a),db:bare(r.b),r1:sg(-r.a),r2:sg(-r.b),
    nA:fmt(r.Q-r.P*r.a),dA:fmt(r.b-r.a),x1:fmt(r.x1),x2:fmt(r.x2),I:fmt(r.I),z:fmt(r.bad),xu:u.xu,ru:u.ru};
  return [tx(r.rep?'t1r':'t1',o),tx(r.rep?'t2r':'t2',o),tx('t3.'+id,o),tx(r.div?'t4d':r.rep?'t4r':'t4',o)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), L=LOOK[id], fin=t>=999, ph=fin?1:(t%8)/8, u=units(ex);
  sky(c,W,H); c.save();
  // 1) the fraction splits into two simple pieces
  const lhs=r.mode?r.lhs:fstr(r.P,r.Q,r.a,r.b), rhs=r.mode?r.rhs:r.rep?two(r.A,fac(r.a),r.B,fac(r.a)+'²'):two(r.A,fac(r.a),r.B,fac(r.b));
  const sp=fin?1:clamp(ph/0.3,0,1);
  c.fillStyle=THEME.panel; rr(c,30,52,540,118,12); c.fill();
  c.font='800 22px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=THEME.ink; c.fillText(lhs,46,84,508);
  c.globalAlpha=0.25+0.75*sp; c.fillStyle=L.col; c.fillText('= '+rhs,46+30*(1-sp),134,478); c.globalAlpha=1;
  // 2) the graph with the area from x₁ to x₂ filling in
  const PL=60, PR=560, PT=196, PB=500, w=Math.max(r.hi-r.lo,1), xa=Math.max(-12,r.lo-0.25*w-0.5), xb=r.hi+0.25*w+0.5;
  const ys=[]; for(let i=0;i<=200;i++){ const x=xa+(xb-xa)*i/200, y=r.f(x); if(isFinite(y)) ys.push(y); }
  ys.sort((m,n)=>m-n); let y0=Math.min(0,ys.length?ys[Math.floor(ys.length*0.08)]:-1), y1=Math.max(0,ys.length?ys[Math.floor(ys.length*0.92)]:1);
  if(!r.div){ for(let i=0;i<=40;i++){ const y=r.f(r.lo+(r.hi-r.lo)*i/40); if(isFinite(y)){ y0=Math.min(y0,y); y1=Math.max(y1,y); } } }
  if(y1-y0<1e-9){ y0-=1; y1+=1; } const pad=(y1-y0)*0.12; y0-=pad; y1+=pad;
  const X=x=>PL+(x-xa)/(xb-xa)*(PR-PL), Y=y=>PB-(y-y0)/(y1-y0)*(PB-PT);
  c.fillStyle=THEME.panel; rr(c,PL-30,PT-10,PR-PL+40,PB-PT+44,12); c.fill();
  c.save(); c.beginPath(); c.rect(PL,PT,PR-PL,PB-PT); c.clip();
  if(!r.div){ const xs=r.x1+(r.x2-r.x1)*(fin?1:clamp((ph-0.3)/0.45,0,1));
    c.fillStyle=L.col; c.globalAlpha=0.4; c.beginPath(); c.moveTo(X(r.x1),Y(0)); for(let i=0;i<=60;i++){ const x=r.x1+(xs-r.x1)*i/60; c.lineTo(X(x),Y(clamp(r.f(x),y0-1e3,y1+1e3))); } c.lineTo(X(xs),Y(0)); c.closePath(); c.fill(); c.globalAlpha=1; }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(PL,Y(0)); c.lineTo(PR,Y(0)); if(xa<0&&xb>0){ c.moveTo(X(0),PT); c.lineTo(X(0),PB); } c.stroke();
  r.poles.forEach(z=>{ if(z>xa&&z<xb){ c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.moveTo(X(z),PT); c.lineTo(X(z),PB); c.stroke(); c.setLineDash([]); } });
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); let pen=false, py=0;
  for(let i=0;i<=400;i++){ const x=xa+(xb-xa)*i/400, y=r.f(x), sy=Y(clamp(y,y0-(y1-y0),y1+(y1-y0)));
    if(!isFinite(y)||(pen&&Math.abs(sy-py)>(PB-PT)*1.5)){ pen=false; if(!isFinite(y)) continue; }
    pen?c.lineTo(X(x),sy):c.moveTo(X(x),sy); pen=true; py=sy; } c.stroke();
  [r.x1,r.x2].forEach(x=>{ c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(x),PT); c.lineTo(X(x),PB); c.stroke(); });
  c.restore();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(y1),PL-4,PT+8); c.fillText(fmt(y0),PL-4,PB-8);
  label(c,'x₁ = '+fmt(r.x1),clamp(X(r.x1),PL+40,PR-40),PB+20,THEME.gold,13); label(c,'x₂ = '+fmt(r.x2),clamp(X(r.x2),PL+40,PR-40),PB+20+(Math.abs(X(r.x2)-X(r.x1))<110?0:0),THEME.gold,13);
  if(r.div) label(c,'x = '+fmt(r.bad)+':  ∞',clamp(X(r.bad),PL+70,PR-70),PT+24,THEME.force,15);
  // 3) the working
  const lines=r.mode===1?['Q(x) = '+lin(1,r.qc)+',  R = '+fmt(r.R),'f = '+lin(1,r.qc)+(r.R<0?' − ':' + ')+fmt(Math.abs(r.R))+' ÷ '+fac(r.a),'∫ = '+r.Fs]
    :r.mode===2?['k = p ÷ 2 = '+fmt(r.k)+',  k² = '+fmt(r.k*r.k,4),quad(r.P,r.Q)+' = '+fac(r.k)+'² + ('+fmt(r.Q)+' − '+fmt(r.k*r.k,4)+')','∫ = '+r.Fs]
    :r.rep?['A = p = '+fmt(r.A),'B = q − pa = '+fmt(r.B),'∫ = '+fmt(r.A)+' ln|'+bare(r.a)+'| − '+fp(r.B)+' ÷ '+fac(r.a)]
    :['A = ('+fmt(r.Q-r.P*r.a)+') ÷ ('+fmt(r.b-r.a)+') = '+fmt(r.A),'B = ('+fmt(r.Q-r.P*r.b)+') ÷ ('+fmt(r.a-r.b)+') = '+fmt(r.B),'∫ = '+fmt(r.A)+' ln|'+bare(r.a)+'| + '+fp(r.B)+' ln|'+bare(r.b)+'|'];
  lines.push(r.div?'x = '+fmt(r.bad)+' ∈ ['+fmt(r.lo)+', '+fmt(r.hi)+']  ⇒  ∞':'['+fmt(r.x1)+' → '+fmt(r.x2)+']  = '+fmt(r.I)+(u.ru?' '+u.ru:''));
  readout(c,lines,590,56);
  // 4) the example: a meter that fills with the integral so far
  if(r.mode){ c.fillStyle=THEME.panel; rr(c,600,290,330,206,14); c.fill(); const st=fin?9:Math.floor(t%9);
    if(r.mode===1){ // the long division, one line at a time
      const qs=lin(1,r.qc), L=[[qs,THEME.good],[fac(r.a)+' ) '+quad(r.P,r.Q),THEME.ink],['− ('+quad(r.a,0)+')',THEME.muted],[lin(r.qc,r.Q),THEME.ink],['− ('+lin(r.qc,r.a*r.qc)+')',THEME.muted],['R = '+fmt(r.R),THEME.force]];
      c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle';
      L.forEach(([s0,col],i)=>{ if(i>st) return; c.fillStyle=col; c.fillText(s0,i===1?620:700,312+i*28,i===1?300:220); if(i===2||i===4){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(700,326+i*28); c.lineTo(900,326+i*28); c.stroke(); } });
      if(st>=6) label(c,tx('c.qr'),765,484,THEME.gold,13); }
    else { // completing the square as a picture: x² plus two strips kx, missing corner k²
      const k=Math.abs(r.k), s=110, w=clamp(k/Math.max(k,4)*60,6,60), x0=640, y0=310, g=fin?1:clamp((t%6)/3,0,1);
      c.fillStyle='rgba(66,165,245,0.45)'; c.fillRect(x0,y0+w,s,s); c.fillStyle='rgba(156,204,101,0.55)'; c.fillRect(x0+s,y0+w,w*g,s); c.fillRect(x0,y0+w-w*g,s,w*g);
      c.strokeStyle=THEME.force; c.setLineDash([4,4]); c.lineWidth=2; c.strokeRect(x0+s,y0+w-w*g,w*g,w*g); c.setLineDash([]);
      label(c,'x²',x0+s/2,y0+w+s/2,THEME.ink,16); label(c,fmt(k)+'x',x0+s/2,y0+w/2+2,THEME.good,12); label(c,'k²',x0+s+w/2,y0+w/2,THEME.force,12);
      label(c,'k = '+fmt(r.k),x0+s+w+70,y0+30,THEME.gold,14); label(c,'+ k² − k²',x0+s+w+70,y0+62,THEME.force,14);
      label(c,'m² = '+fmt(r.m2,4),x0+s+w+70,y0+96,r.m2>0?THEME.good:THEME.force,14); label(c,tx('c.sq.'+r.kind),765,484,THEME.gold,13); } }
  else if(!r.div){ const xs=r.x1+(r.x2-r.x1)*(fin?1:clamp((ph-0.3)/0.45,0,1)), sofar=r.F(xs)-r.F(r.x1), fr=Math.abs(r.I)>1e-12?clamp(sofar/r.I,0,1):1;
    c.fillStyle=THEME.panel; rr(c,630,300,290,180,14); c.fill();
    c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.ic,690,380);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(750,320,50,140); c.fillStyle=L.col; c.fillRect(752,458-136*fr,46,136*fr);
    label(c,fmt(sofar)+(u.ru?' '+u.ru:''),860,390,L.col,15); label(c,tx('c.'+id),775,500,THEME.muted,14); }
  else label(c,tx('c.div'),775,400,THEME.force,15);
  if(r.mode&&r.div) label(c,tx('c.div'),300,PT+50,THEME.force,15);
  label(c,exName(this,ex),300,24,THEME.ink,16);
  c.restore();
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex);
  if(r.mode===1) P0[0]={from:true,q:tx('q1.div',{f:r.lhs,x1:fmt(r.x1),x2:fmt(r.x2)}),steps:[`${r.lhs} = ${r.rhs}`,`∫ = ${r.Fs}`,r.div?tx('s1d',{z:fmt(r.bad)}):`F(${fmt(r.x2)}) − F(${fmt(r.x1)}) = ${fmt(r.I,4)}`],ans:r.div?'—':fmt(r.I,4)};
  if(r.mode===2) P0[0]={from:true,q:tx('q1.sq',{f:r.lhs,x1:fmt(r.x1),x2:fmt(r.x2)}),steps:[`${quad(r.P,r.Q)} = ${fac(r.k)}² ${r.m2<0?'−':'+'} ${fmt(Math.abs(r.m2),4)}`,`∫ = ${r.Fs}`,r.div?tx('s1d',{z:fmt(r.bad)}):`F(${fmt(r.x2)}) − F(${fmt(r.x1)}) = ${fmt(r.I,4)}`],ans:r.div?'—':fmt(r.I,4)}; const a9=pick([1,2,3,4]), b9=pick([1,2,3,5]); const k9=pick([1,2,3]), m9=pick([2,3,4]); const X=[{q:tx('qdiv',{a:a9,b:b9}),steps:[`(x² + ${b9}) ÷ (x + ${a9}) = x − ${a9} + ${a9*a9+b9} ÷ (x + ${a9})`,`∫ = x²/2 − ${a9}x + ${a9*a9+b9} ln|x + ${a9}| + C`],ans:`x²/2 − ${a9}x + ${a9*a9+b9} ln|x + ${a9}| + C`},{q:tx('qsq',{b:2*k9,c:k9*k9+m9*m9}),steps:[`x² + ${2*k9}x + ${k9*k9+m9*m9} = (x + ${k9})² + ${m9}²`,`∫ dx ÷ ((x + ${k9})² + ${m9}²) = (1/${m9}) tan⁻¹((x + ${k9}) ÷ ${m9}) + C`],ans:`(1/${m9}) tan⁻¹((x + ${k9})/${m9}) + C`}]; return P0.concat(X); },
problems0(p,r,ex){ const u=units(ex), fs=fstr(r.P,r.Q,r.a,r.b);
  let cur;
  if(r.div) cur={steps:[`x = ${fmt(r.bad)} ∈ [${fmt(r.lo)}, ${fmt(r.hi)}]`,tx('s1d',{z:fmt(r.bad)})],ans:'—'};
  else if(r.rep) cur={steps:[`${fs} = ${two(r.A,fac(r.a),r.B,fac(r.a)+'²')}`,`∫ = ${fmt(r.A)} ln|${bare(r.a)}| − ${fp(r.B)} ÷ ${fac(r.a)}`,`F(${fmt(r.x2)}) − F(${fmt(r.x1)}) = ${fmt(r.I)}`],ans:fmt(r.I)+(u.ru?' '+u.ru:'')};
  else cur={steps:[`${fs} = ${two(r.A,fac(r.a),r.B,fac(r.b))}`,`∫ = ${fmt(r.A)} ln|${bare(r.a)}| + ${fp(r.B)} ln|${bare(r.b)}|`,`F(${fmt(r.x2)}) − F(${fmt(r.x1)}) = ${fmt(r.I)}`],ans:fmt(r.I)+(u.ru?' '+u.ru:'')};
  cur.from=true; cur.q=tx('q1',{f:fs,x1:fmt(r.x1),x2:fmt(r.x2)});
  // 2: split with whole-number A and B
  const A2=pick([1,2,3,-1,-2,4,5,-3]), B2=pick([1,2,-1,3,-2,4]), a2=rint(-4,4); let b2=rint(-4,4); if(b2===a2) b2=a2+pick([1,2,3]);
  const p2=A2+B2, q2=A2*b2+B2*a2, f2='('+lin(p2,q2)+') ÷ ('+fac(a2)+fac(b2)+')';
  const q2o={q:tx('q2',{f:f2}),steps:[`${lin(p2,q2)} = A${fac(b2)} + B${fac(a2)}`,`x = ${sg(-a2)}: A = ${fmt(q2-p2*a2)} ÷ ${fmt(b2-a2)} = ${A2};  x = ${sg(-b2)}: B = ${fmt(q2-p2*b2)} ÷ ${fmt(a2-b2)} = ${B2}`],ans:`${A2}/${fac(a2)} + ${B2}/${fac(b2)}`};
  // 3: ∫₁ⁿ dx / (x(x + 1)) = ln(2n/(n + 1))
  const n3=rint(2,9), v3=Math.log(2*n3/(n3+1));
  const q3={q:tx('q3',{n:n3}),steps:['1 ÷ (x(x + 1)) = 1/x − 1/(x + 1)',`[ln x − ln(x + 1)]₁^${n3} = ln(${n3}/${n3+1}) − ln(1/2) = ln(${2*n3}/${n3+1})`],ans:fmt(v3)};
  // 4: the telescoping sum
  const n4=pick([5,9,10,19,24,49,99]);
  const q4={q:tx('q4',{n:n4,m:n4+1}),steps:['1 ÷ (k(k + 1)) = 1/k − 1/(k + 1)',`(1 − 1/2) + (1/2 − 1/3) + … + (1/${n4} − 1/${n4+1}) = 1 − 1/${n4+1}`],ans:`${n4}/${n4+1}`};
  return [cur,q2o,q3,q4]; },
// "1/(x(x + 1))", "6/((x + 1)(x + 3))", "(20t + 30)/((t + 1)(t + 3))", "10/(x(10 − x))" → p, q, a, b; "[1, 4]" or "from 1 to 4" → x₁, x₂
pickEx(x){ return Object.values(this.kw).some(o=>[...(o.divw||[]),...(o.sqw||[])].some(w=>x.q.includes(w)))?this.examples[0]:null; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-').replace(/(^|[^a-z])t(?![a-z])/g,'$1x');
  const K=x.KW||{}, dv=x.has(q,K.divw||[]), cs=x.has(q,K.sqw||[]); let used=null;
  const cf=(s0,d)=>{ if(!s0) return d; const t0=s0.replace(/\s+/g,'').replace(/x$/,''); return t0==='+'||t0===''?1:t0==='-'?-1:+t0; };
  if(dv||cs){ setP('m',PM[dv?1:2],tx(dv?'und.div':'und.sq'));
    const mm=dv?raw.match(/\(\s*x\s*(?:²|\^\s*2)\s*([+-]\s*\d*\.?\d*\s*x)?\s*([+-]\s*\d+(?:\.\d+)?)?\s*\)\s*\/\s*\(\s*x\s*([+-]\s*\d+(?:\.\d+)?)\s*\)/)
      :raw.match(/1\s*\/\s*\(\s*x\s*(?:²|\^\s*2)\s*([+-]\s*\d*\.?\d*\s*x)?\s*([+-]\s*\d+(?:\.\d+)?)?\s*\)/);
    if(mm){ setP('p',cf(mm[1],0),null); setP('q',cf(mm[2],0),null); if(dv) setP('a',cf(mm[3],0),null); used=[mm.index,mm.index+mm[0].length]; } }
  if(!used){
  const linP=s=>{ const o={p:0,q:0}; let any=false; s.replace(/\s+/g,'').replace(/([+-]?)(\d*\.?\d*)(x?)/g,(m,sg2,d,v)=>{ if(!d&&!v) return m; const k=(sg2==='-'?-1:1)*(d===''?1:+d); if(!isFinite(k)) return m; if(v) o.p+=k; else o.q+=k; any=true; return m; }); return any?o:null; };
  const close=(s,i)=>{ let d=0; for(let j=i;j<s.length;j++){ if(s[j]==='(') d++; else if(s[j]===')'){ d--; if(!d) return j; } } return -1; };
  for(let i=raw.indexOf('/');i>=0;i=raw.indexOf('/',i+1)){
    // numerator
    let ns=i, N=null; const before=raw.slice(0,i).replace(/\s+$/,''), bl=before.length;
    if(before.endsWith(')')){ let d=0, j=bl-1; for(;j>=0;j--){ if(before[j]===')') d++; else if(before[j]==='('){ d--; if(!d) break; } } if(j<0) continue; N=linP(before.slice(j+1,bl-1)); ns=j; }
    else { const m=before.match(/(-?\d*\.?\d*x?)$/); if(!m||!m[1]||m[1]==='-') continue; N=linP(m[1]); ns=bl-m[1].length; }
    if(!N) continue;
    // denominator: x, (αx + β), optionally squared, inside an optional outer bracket
    let s=raw.slice(i+1).replace(/^\s+/,''), off=raw.length-s.length, end=0;
    if(s[0]==='('){ const e=close(s,0); if(e<0) continue; const inner=s.slice(1,e); if(/^\s*\(|^\s*x\s*[(·*]|^\s*x\s*\(/.test(inner)||/\)\s*[(·*]?\s*\(/.test(inner)){ s=inner; off+=1; end=e; } }
    const F=[]; let k=0, K=1;
    while(k<s.length&&F.length<2){ while(k<s.length&&/[\s·*]/.test(s[k])) k++; let L=null;
      if(s[k]==='x'){ L={p:1,q:0}; k++; } else if(s[k]==='('){ const e=close(s,k); if(e<0) break; L=linP(s.slice(k+1,e)); k=e+1; } else break;
      if(!L||Math.abs(L.p)<1e-12) break; const sq=/^\s*(\^\s*2|²)/.exec(s.slice(k)); if(sq) k+=sq[0].length;
      K*=L.p; F.push(L.q/L.p); if(sq){ K*=L.p; F.push(L.q/L.p); } }
    if(F.length<2) continue;
    setP('p',N.p/K,null); setP('q',N.q/K,null); setP('a',F[0],null); setP('b',F[1],tx('und',{f:fstr(N.p/K,N.q/K,F[0],F[1])}));
    used=[ns,off+(end||k)+1]; break; }
  }
  if(used) nums.forEach(n=>{ if(n.at>=used[0]-1&&n.at<=used[1]) n.kind='used'; });
  const br=raw.match(/\[\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*\]/); let lo=null, hi=null;
  if(br){ lo=+br[1]; hi=+br[2]; nums.forEach(n=>{ if(n.at>=br.index&&n.at<=br.index+br[0].length) n.kind='used'; }); }
  else { const fr=nums.filter(n=>n.kind!=='used'); if(fr.length>=2){ lo=fr[0].v; hi=fr[1].v; fr[0].kind='used'; fr[1].kind='used'; } }
  if(lo!=null){ setP('x1',lo,null); setP('x2',hi,fmt(lo)+' → '+fmt(hi)); } },
tests:[
  ["en","integration by partial fractions: split 1/(x(x + 1)) and integrate from 1 to 4","split",{"p":0,"q":1,"a":0,"b":1,"x1":1,"x2":4}],
  ["en","garden bed area under y = 6/((x + 1)(x + 3)) from 0 to 3 m, partial fractions","area",{"p":0,"q":6,"a":1,"b":3,"x1":0,"x2":3}],
  ["en","fish pond logistic model: integrate 10/(x(10 − x)) from 1 to 5 thousand fish using partial fractions","pond",{"p":0,"q":-10,"a":0,"b":-10,"x1":1,"x2":5}],
  ["en","tap flow (20t + 30)/((t + 1)(t + 3)) litres per minute, total from 0 to 10 min, partial fractions","tap",{"p":20,"q":30,"a":1,"b":3,"x1":0,"x2":10}],
  ["es","fracciones parciales: integra 1/(x(x + 1)) de 1 a 9","split",{"p":0,"q":1,"a":0,"b":1,"x1":1,"x2":9}],
  ["hi","आंशिक भिन्न: बगीचे की क्यारी 6/((x + 1)(x + 3)), 0 से 3 तक समाकलन","area",{"p":0,"q":6,"a":1,"b":3,"x1":0,"x2":3}],
  ["te","పాక్షిక భిన్నాలు: 1/(x(x + 1)) ను 1 నుండి 4 వరకు సమాకలనం","split",{"p":0,"q":1,"a":0,"b":1,"x1":1,"x2":4}],
  ["ta","பகுதிப் பின்னங்கள்: குழாய் நீர் ஓட்டம் (20t + 30)/((t + 1)(t + 3)), 0 முதல் 10 வரை","tap",{"p":20,"q":30,"a":1,"b":3,"x1":0,"x2":10}],
  ["kn","ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳು: ಮೀನಿನ ಕೊಳ 10/(x(10 − x)), 1 ಇಂದ 5 ವರೆಗೆ","pond",{"p":0,"q":-10,"a":0,"b":-10,"x1":1,"x2":5}],
  ["en","integrate (x² + 3x + 5)/(x + 1) by long division from 0 to 2","split",{"m":"(x² + px + q) ÷ (x + a)","p":3,"q":5,"a":1,"x1":0,"x2":2}],
  ["en","integrate 1/(x² + 4x + 13) by completing the square from 0 to 3","split",{"m":"1 ÷ (x² + px + q)","p":4,"q":13,"x1":0,"x2":3}],
  ["es","integral de (x² + 2x + 3)/(x + 2) por división larga de 0 a 4","split",{"m":"(x² + px + q) ÷ (x + a)","p":2,"q":3,"a":2,"x1":0,"x2":4}],
  ["es","integral de 1/(x² + 2x + 5) completando el cuadrado de 0 a 1","split",{"m":"1 ÷ (x² + px + q)","p":2,"q":5,"x1":0,"x2":1}],
  ["hi","दीर्घ विभाजन से (x² + 3)/(x + 1) का समाकलन, 0 से 2","split",{"m":"(x² + px + q) ÷ (x + a)","p":0,"q":3,"a":1,"x1":0,"x2":2}],
  ["hi","वर्ग पूरा करके 1/(x² + 6x + 10) का समाकलन, 0 से 1","split",{"m":"1 ÷ (x² + px + q)","p":6,"q":10,"x1":0,"x2":1}],
  ["te","దీర్ఘ భాగహారంతో (x² + x + 4)/(x + 3) సమాకలనం, 0 నుంచి 2","split",{"m":"(x² + px + q) ÷ (x + a)","p":1,"q":4,"a":3,"x1":0,"x2":2}],
  ["te","వర్గాన్ని పూర్తి చేసి 1/(x² + 2x + 2) సమాకలనం, 0 నుంచి 1","split",{"m":"1 ÷ (x² + px + q)","p":2,"q":2,"x1":0,"x2":1}],
  ["ta","நீள் வகுத்தல் மூலம் (x² + 5)/(x + 2) தொகையீடு, 0 முதல் 3","split",{"m":"(x² + px + q) ÷ (x + a)","p":0,"q":5,"a":2,"x1":0,"x2":3}],
  ["ta","வர்க்கத்தைப் பூர்த்தி செய்து 1/(x² + 4x + 8) தொகையீடு, 0 முதல் 2","split",{"m":"1 ÷ (x² + px + q)","p":4,"q":8,"x1":0,"x2":2}],
  ["kn","ದೀರ್ಘ ಭಾಗಾಕಾರದಿಂದ (x² + 2x + 7)/(x + 1) ಅನುಕಲನ, 0 ರಿಂದ 2","split",{"m":"(x² + px + q) ÷ (x + a)","p":2,"q":7,"a":1,"x1":0,"x2":2}],
  ["kn","ವರ್ಗವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ 1/(x² + 2x + 10) ಅನುಕಲನ, 0 ರಿಂದ 3","split",{"m":"1 ÷ (x² + px + q)","p":2,"q":10,"x1":0,"x2":3}]
],
i18n:{
 en:{
   "sw.m.q":"We need the area under {l} from x = {a} to x = {b}.","sw.m.div":"The top is \"bigger\" than the bottom (like an improper fraction 7/2), so first <b>divide</b>: {l} = {r}.","sw.m.sq":"The bottom is a quadratic. <b>Complete the square</b>: halve p to get {k}, so {l} = {r}.","sw.m.inf":"But the curve shoots off to infinity at x = {z} inside the range, so there is no finite area.","sw.m.area":"Each piece is now easy to integrate: area = <b>{I}</b>.","sw.m.try":"Try it: change p and watch the rewritten form update.","sw.q.split":"In class we split the fraction {f} into simpler pieces.","sw.q.area":"A garden bed's curved edge is y = {f} m. We want its area from x = {a} to {b} m.","sw.q.pond":"A fish-pond growth model needs the integral of {f} from {a} to {b} thousand fish.","sw.q.tap":"A slowing tap gives water at rate {f} L/min. How much from t = {a} to {b} min?","sw.idea":"<b>Partial fractions</b> undo adding fractions: one fraction with a product on the bottom becomes two simple fractions, each easy to integrate.","sw.rep":"The bottom repeats a factor, so: {f} = {s}.","sw.split":"{f} = {s}. (Quick check: cover up {fa} and put x = {x} into what is left: A = {A}.)","sw.inf":"The curve shoots off to infinity at x = {z}, inside the range, so there is no finite answer.","sw.tot":"Each piece integrates to a log, and the total from {a} to {b} is <b>{I}{ru}</b>.","sw.try":"Try it: change a or b and watch A and B in the split form change.",
  "p.m":"which form","v.qr":"after dividing","v.quo":"quotient, remainder","v.csq":"completed square","t1.div":"{f} is improper: the top has degree 2 and the bottom degree 1. Divide first: {f} = {g}.","t2.div":"Long division: x² ÷ x = x, subtract, then divide what is left by x for the next term. Quotient {qc}, remainder R = {R}. Check: ({a})({qc}) + {R} gives back the top.","t3.div":"Now each piece is easy: ∫ = {F}. From x = {x1} to {x2} the area is {I}.","t1.sq":"{f} has a quadratic bottom. Complete the square: halve p to get k = {h}, then add and take away k² = {kk}: {g}.","t2.sq.atan":"m² = {m2} > 0, so the bottom is never 0 and ∫ du ÷ (u² + m²) = (1/m) tan⁻¹(u/m) applies: ∫ = {F}.","t2.sq.ln":"m² = {m2} < 0, so the bottom has two real roots: it factors, and partial fractions give a logarithm: ∫ = {F}.","t2.sq.sq":"m² = 0, so the bottom is a perfect square (x + k)²: ∫ = {F}.","t3.sq":"Ask: why halve p? (x + k)² = x² + 2kx + k², so 2k must equal p = {P}. The picture shows x² plus two strips kx, with the corner k² missing.","t4.m":"From x = {x1} to {x2}: F(x₂) − F(x₁) = {I}. Change p and q and watch the quotient, remainder or completed square update.","q1.div":"On the board: use long division to find ∫ {f} dx from x = {x1} to {x2}.","q1.sq":"On the board: complete the square to find ∫ {f} dx from x = {x1} to {x2}.","und.div":"long division of an improper fraction","und.sq":"completing the square","c.qr":"quotient + remainder ÷ divisor","c.sq.atan":"m² > 0: tan⁻¹ form","c.sq.ln":"m² < 0: two real roots","c.sq.sq":"m² = 0: perfect square",
  "tdiv":"If the top's degree is not lower than the bottom's (an improper fraction), divide first: (x² + 3) ÷ (x + 1) = x − 1 + 4 ÷ (x + 1). Then integrate the polynomial part and split the remainder into partial fractions.","tsq":"If the bottom is a quadratic with no real roots, complete the square: x² + 4x + 13 = (x + 2)² + 3², and use ∫ dx ÷ (u² + a²) = (1/a) tan⁻¹(u/a).","qdiv":"Use long division to find ∫ (x² + {b}) ÷ (x + {a}) dx.","qsq":"Complete the square to find ∫ dx ÷ (x² + {b}x + {c}).",
  "name":"Integration by Partial Fractions",
  "fsub":"split a proper fraction over linear factors into simple pieces, then each piece integrates to a logarithm: ∫ A ÷ (x + a) dx = A ln|x + a|",
  "idea":"A fraction like 1 ÷ (x(x + 1)) is hard to integrate as it is, but it equals 1/x − 1/(x + 1), and each of those is easy. Find the numerators A and B (cover-up rule), integrate piece by piece, and put in the limits.",
  "p.p":"numerator: p (in px + q)","p.q":"numerator: q","p.a":"factor (x + a): a","p.b":"factor (x + b): b","p.x1":"lower limit x₁","p.x2":"upper limit x₂",
  "ex.split":"✂️ Splitting 1/(x(x + 1)) in class","ex.area":"🌷 Area of a curved garden bed","ex.pond":"🐟 Fish in a pond (logistic model)","ex.tap":"🚰 Water from a slowing tap",
  "pond.xu":"thousand fish","pond.ru":"years","tap.xu":"min","tap.ru":"L",
  "v.split":"partial fractions","v.lim":"limits","v.I":"integral","v.div":"no finite value (x = {z} is inside)",
  "und":"f(x) = {f}",
  "t1":"Split: {f} = {A} ÷ ({da}) + {B} ÷ ({db}).",
  "t2":"Why: cover up the factor ({da}) and put x = {r1}: A = {nA} ÷ {dA} = {A}. Put x = {r2} the same way to get B = {B}.",
  "t1r":"Split: {f} = {A} ÷ ({da}) + {B} ÷ ({da})².",
  "t2r":"Why: with a repeated factor, write px + q = p(x + a) + (q − pa). So A = p = {A} and B = q − pa = {B}.",
  "t3.split":"Ask: what is 1/(1·2) + 1/(2·3) + … + 1/(9·10)? (Each term is 1/k − 1/(k + 1), so nearly everything cancels: 1 − 1/10 = 0.9.)",
  "t3.area":"Ask: the curved edge of a garden bed is y = {f} m. What is its area from x = {x1} m to x = {x2} m? ({I} m².)",
  "t3.pond":"Ask: in the logistic model the time to grow from {x1} to {x2} thousand fish is an integral of a fraction like this. What is it? ({I} years for growth rate 1.)",
  "t3.tap":"Ask: the tap slows down as the tank empties. How much water flows from t = {x1} to t = {x2} min? ({I} L.)",
  "t4":"Each piece gives a logarithm: ∫ = {A} ln|{da}| + {B} ln|{db}|. From {x1} to {x2} the value is {I} {ru}.",
  "t4r":"Here ∫ = {A} ln|{da}| − {B} ÷ ({da}). From {x1} to {x2} the value is {I} {ru}.",
  "t4d":"The interval crosses x = {z}, where the curve shoots off to infinity: there is no finite area. Keep both limits on one side of it.",
  "q1":"On the board: find ∫ {f} dx from x = {x1} to x = {x2}.",
  "s1d":"The integrand is infinite at x = {z}, inside the interval: the integral has no finite value.",
  "q2":"Split into partial fractions: {f}.",
  "q3":"Evaluate ∫ dx ÷ (x(x + 1)) from x = 1 to x = {n}.",
  "q4":"Find 1/(1·2) + 1/(2·3) + … + 1/({n}·{m}).",
  "c.split":"total so far","c.area":"area so far","c.pond":"time so far","c.tap":"water so far","c.div":"no finite area"
 },
 es:{
   "sw.m.q":"Necesitamos el área bajo {l} desde x = {a} hasta x = {b}.","sw.m.div":"El numerador es \"más grande\" que el denominador (como la fracción impropia 7/2), así que primero <b>dividimos</b>: {l} = {r}.","sw.m.sq":"El denominador es cuadrático. <b>Completamos el cuadrado</b>: la mitad de p es {k}, así que {l} = {r}.","sw.m.inf":"Pero la curva se dispara al infinito en x = {z}, dentro del intervalo, así que no hay un área finita.","sw.m.area":"Ahora cada pieza es fácil de integrar: área = <b>{I}</b>.","sw.m.try":"Pruébalo: cambia p y mira cómo se actualiza la forma reescrita.","sw.q.split":"En clase separamos la fracción {f} en piezas más simples.","sw.q.area":"El borde curvo de un cantero es y = {f} m. Queremos su área desde x = {a} hasta {b} m.","sw.q.pond":"Un modelo de crecimiento de un estanque de peces necesita la integral de {f} desde {a} hasta {b} miles de peces.","sw.q.tap":"Un grifo que se va cerrando da agua a un ritmo de {f} L/min. ¿Cuánta sale desde t = {a} hasta {b} min?","sw.idea":"Las <b>fracciones parciales</b> deshacen la suma de fracciones: una fracción con un producto en el denominador se convierte en dos fracciones simples, cada una fácil de integrar.","sw.rep":"El denominador repite un factor, así que: {f} = {s}.","sw.split":"{f} = {s}. (Comprobación rápida: tapa {fa} y pon x = {x} en lo que queda: A = {A}.)","sw.inf":"La curva se dispara al infinito en x = {z}, dentro del intervalo, así que no hay respuesta finita.","sw.tot":"Cada pieza se integra como un logaritmo, y el total desde {a} hasta {b} es <b>{I}{ru}</b>.","sw.try":"Pruébalo: cambia a o b y mira cómo cambian A y B en la forma separada.",
  "p.m":"qué forma","v.qr":"tras dividir","v.quo":"cociente, resto","v.csq":"cuadrado completado","t1.div":"{f} es impropia: el numerador tiene grado 2 y el denominador grado 1. Divide primero: {f} = {g}.","t2.div":"División larga: x² ÷ x = x, resta y divide lo que queda entre x para el siguiente término. Cociente {qc}, resto R = {R}. Comprueba: ({a})({qc}) + {R} devuelve el numerador.","t3.div":"Ahora cada parte es fácil: ∫ = {F}. De x = {x1} a {x2} el área es {I}.","t1.sq":"{f} tiene un denominador cuadrático. Completa el cuadrado: toma la mitad de p, k = {h}, y suma y resta k² = {kk}: {g}.","t2.sq.atan":"m² = {m2} > 0, así que el denominador nunca vale 0 y se usa ∫ du ÷ (u² + m²) = (1/m) tan⁻¹(u/m): ∫ = {F}.","t2.sq.ln":"m² = {m2} < 0, así que el denominador tiene dos raíces reales: se factoriza y las fracciones parciales dan un logaritmo: ∫ = {F}.","t2.sq.sq":"m² = 0, así que el denominador es un cuadrado perfecto (x + k)²: ∫ = {F}.","t3.sq":"Pregunta: ¿por qué la mitad de p? (x + k)² = x² + 2kx + k², así que 2k debe ser p = {P}. El dibujo muestra x² más dos franjas kx, sin la esquina k².","t4.m":"De x = {x1} a {x2}: F(x₂) − F(x₁) = {I}. Cambia p y q y mira cómo se actualizan el cociente, el resto o el cuadrado completado.","q1.div":"En la pizarra: usa la división larga para hallar ∫ {f} dx de x = {x1} a {x2}.","q1.sq":"En la pizarra: completa el cuadrado para hallar ∫ {f} dx de x = {x1} a {x2}.","und.div":"división larga de una fracción impropia","und.sq":"completar el cuadrado","c.qr":"cociente + resto ÷ divisor","c.sq.atan":"m² > 0: forma tan⁻¹","c.sq.ln":"m² < 0: dos raíces reales","c.sq.sq":"m² = 0: cuadrado perfecto",
  "tdiv":"Si el grado del numerador no es menor que el del denominador (fracción impropia), divide primero: (x² + 3) ÷ (x + 1) = x − 1 + 4 ÷ (x + 1). Luego integra la parte polinómica y separa el resto en fracciones parciales.","tsq":"Si el denominador es cuadrático sin raíces reales, completa el cuadrado: x² + 4x + 13 = (x + 2)² + 3², y usa ∫ dx ÷ (u² + a²) = (1/a) tan⁻¹(u/a).","qdiv":"Usa la división larga para hallar ∫ (x² + {b}) ÷ (x + {a}) dx.","qsq":"Completa el cuadrado para hallar ∫ dx ÷ (x² + {b}x + {c}).",
  "name":"Integración por fracciones parciales",
  "fsub":"descompón una fracción propia con factores lineales en partes simples; cada parte se integra como un logaritmo: ∫ A ÷ (x + a) dx = A ln|x + a|",
  "idea":"Una fracción como 1 ÷ (x(x + 1)) es difícil de integrar tal cual, pero es igual a 1/x − 1/(x + 1), y cada una es fácil. Halla los numeradores A y B (regla de tapar), integra parte por parte y aplica los límites.",
  "p.p":"numerador: p (en px + q)","p.q":"numerador: q","p.a":"factor (x + a): a","p.b":"factor (x + b): b","p.x1":"límite inferior x₁","p.x2":"límite superior x₂",
  "ex.split":"✂️ Descomponer 1/(x(x + 1)) en clase","ex.area":"🌷 Área de un parterre curvo","ex.pond":"🐟 Peces en un estanque (modelo logístico)","ex.tap":"🚰 Agua de un grifo que se frena",
  "pond.xu":"miles de peces","pond.ru":"años","tap.xu":"minutos","tap.ru":"L",
  "v.split":"fracciones parciales","v.lim":"límites","v.I":"integral","v.div":"sin valor finito (x = {z} está dentro)",
  "und":"f(x) = {f}",
  "t1":"Descompón: {f} = {A} ÷ ({da}) + {B} ÷ ({db}).",
  "t2":"Por qué: tapa el factor ({da}) y pon x = {r1}: A = {nA} ÷ {dA} = {A}. Pon x = {r2} igual para obtener B = {B}.",
  "t1r":"Descompón: {f} = {A} ÷ ({da}) + {B} ÷ ({da})².",
  "t2r":"Por qué: con un factor repetido, escribe px + q = p(x + a) + (q − pa). Así A = p = {A} y B = q − pa = {B}.",
  "t3.split":"Pregunta: ¿cuánto es 1/(1·2) + 1/(2·3) + … + 1/(9·10)? (Cada término es 1/k − 1/(k + 1), así que casi todo se cancela: 1 − 1/10 = 0,9.)",
  "t3.area":"Pregunta: el borde curvo de un parterre es y = {f} m. ¿Cuál es su área de x = {x1} m a x = {x2} m? ({I} m².)",
  "t3.pond":"Pregunta: en el modelo logístico el tiempo para crecer de {x1} a {x2} miles de peces es la integral de una fracción así. ¿Cuánto es? ({I} años con tasa de crecimiento 1.)",
  "t3.tap":"Pregunta: el grifo se frena al vaciarse el depósito. ¿Cuánta agua sale de t = {x1} a t = {x2} min? ({I} L.)",
  "t4":"Cada parte da un logaritmo: ∫ = {A} ln|{da}| + {B} ln|{db}|. De {x1} a {x2} el valor es {I} {ru}.",
  "t4r":"Aquí ∫ = {A} ln|{da}| − {B} ÷ ({da}). De {x1} a {x2} el valor es {I} {ru}.",
  "t4d":"El intervalo cruza x = {z}, donde la curva se dispara al infinito: no hay área finita. Deja los dos límites a un lado.",
  "q1":"En la pizarra: halla ∫ {f} dx de x = {x1} a x = {x2}.",
  "s1d":"El integrando es infinito en x = {z}, dentro del intervalo: la integral no tiene valor finito.",
  "q2":"Descompón en fracciones parciales: {f}.",
  "q3":"Calcula ∫ dx ÷ (x(x + 1)) de x = 1 a x = {n}.",
  "q4":"Halla 1/(1·2) + 1/(2·3) + … + 1/({n}·{m}).",
  "c.split":"total hasta ahora","c.area":"área hasta ahora","c.pond":"tiempo hasta ahora","c.tap":"agua hasta ahora","c.div":"sin área finita"
 },
 hi:{
   "sw.m.q":"हमें x = {a} से x = {b} तक {l} के नीचे का क्षेत्रफल चाहिए।","sw.m.div":"अंश हर से \"बड़ा\" है (विषम भिन्न 7/2 की तरह), इसलिए पहले <b>भाग दीजिए</b>: {l} = {r}।","sw.m.sq":"हर एक द्विघात है। <b>पूर्ण वर्ग बनाइए</b>: p का आधा {k} है, इसलिए {l} = {r}।","sw.m.inf":"पर सीमा के भीतर x = {z} पर वक्र अनंत तक चला जाता है, इसलिए कोई सीमित क्षेत्रफल नहीं है।","sw.m.area":"अब हर टुकड़े का समाकलन आसान है: क्षेत्रफल = <b>{I}</b>।","sw.m.try":"करके देखिए: p बदलिए और दोबारा लिखे रूप को बदलते देखिए।","sw.q.split":"कक्षा में हम भिन्न {f} को सरल टुकड़ों में तोड़ते हैं।","sw.q.area":"एक क्यारी का घुमावदार किनारा y = {f} m है। हमें x = {a} से {b} m तक उसका क्षेत्रफल चाहिए।","sw.q.pond":"एक मछली-तालाब वृद्धि मॉडल को {a} से {b} हज़ार मछलियों तक {f} का समाकल चाहिए।","sw.q.tap":"धीमा होता नल {f} L/min की दर से पानी देता है। t = {a} से {b} min तक कितना?","sw.idea":"<b>आंशिक भिन्न</b> भिन्नों को जोड़ने का उल्टा करते हैं: हर में गुणनफल वाली एक भिन्न दो सरल भिन्न बन जाती है, जिनका समाकलन आसान है।","sw.rep":"हर में एक गुणनखंड दोहराया गया है, इसलिए: {f} = {s}।","sw.split":"{f} = {s}। (जल्दी जाँच: {fa} को ढकिए और बचे हिस्से में x = {x} रखिए: A = {A}।)","sw.inf":"सीमा के भीतर x = {z} पर वक्र अनंत तक चला जाता है, इसलिए कोई सीमित उत्तर नहीं है।","sw.tot":"हर टुकड़े का समाकल एक लघुगणक है, और {a} से {b} तक कुल <b>{I}{ru}</b> है।","sw.try":"करके देखिए: a या b बदलिए और टूटे रूप में A और B बदलते देखिए।",
  "p.m":"कौन-सा रूप","v.qr":"भाग देने के बाद","v.quo":"भागफल, शेषफल","v.csq":"पूर्ण वर्ग","t1.div":"{f} विषम भिन्न है: अंश की घात 2 और हर की घात 1 है। पहले भाग दें: {f} = {g}।","t2.div":"दीर्घ विभाजन: x² ÷ x = x, घटाएँ, फिर बचे हुए को x से भाग देकर अगला पद पाएँ। भागफल {qc}, शेषफल R = {R}। जाँच: ({a})({qc}) + {R} से अंश वापस मिलता है।","t3.div":"अब हर भाग आसान है: ∫ = {F}। x = {x1} से {x2} तक क्षेत्रफल {I} है।","t1.sq":"{f} का हर द्विघाती है। वर्ग पूरा करें: p का आधा k = {h} लें, फिर k² = {kk} जोड़ें और घटाएँ: {g}।","t2.sq.atan":"m² = {m2} > 0, इसलिए हर कभी 0 नहीं होता और ∫ du ÷ (u² + m²) = (1/m) tan⁻¹(u/m) लगता है: ∫ = {F}।","t2.sq.ln":"m² = {m2} < 0, इसलिए हर के दो वास्तविक मूल हैं: उसके गुणनखंड बनते हैं और आंशिक भिन्न लघुगणक देते हैं: ∫ = {F}।","t2.sq.sq":"m² = 0, इसलिए हर पूर्ण वर्ग (x + k)² है: ∫ = {F}।","t3.sq":"पूछें: p का आधा क्यों? (x + k)² = x² + 2kx + k², इसलिए 2k = p = {P} होना चाहिए। चित्र में x² और kx की दो पट्टियाँ हैं, कोना k² गायब है।","t4.m":"x = {x1} से {x2} तक: F(x₂) − F(x₁) = {I}। p और q बदलें और भागफल, शेषफल या पूर्ण वर्ग को बदलते देखें।","q1.div":"बोर्ड पर: दीर्घ विभाजन से x = {x1} से {x2} तक ∫ {f} dx ज्ञात करें।","q1.sq":"बोर्ड पर: वर्ग पूरा करके x = {x1} से {x2} तक ∫ {f} dx ज्ञात करें।","und.div":"विषम भिन्न का दीर्घ विभाजन","und.sq":"वर्ग पूरा करना","c.qr":"भागफल + शेषफल ÷ भाजक","c.sq.atan":"m² > 0: tan⁻¹ रूप","c.sq.ln":"m² < 0: दो वास्तविक मूल","c.sq.sq":"m² = 0: पूर्ण वर्ग",
  "tdiv":"यदि अंश की घात हर से कम नहीं (विषम भिन्न), तो पहले भाग दें: (x² + 3) ÷ (x + 1) = x − 1 + 4 ÷ (x + 1)। फिर बहुपद भाग का समाकलन करें और शेष को आंशिक भिन्नों में बाँटें।","tsq":"यदि हर बिना वास्तविक मूल वाला द्विघात है, तो पूर्ण वर्ग बनाएँ: x² + 4x + 13 = (x + 2)² + 3², और ∫ dx ÷ (u² + a²) = (1/a) tan⁻¹(u/a) लगाएँ।","qdiv":"लंबे भाग से ∫ (x² + {b}) ÷ (x + {a}) dx ज्ञात करें।","qsq":"पूर्ण वर्ग बनाकर ∫ dx ÷ (x² + {b}x + {c}) ज्ञात करें।",
  "name":"आंशिक भिन्नों द्वारा समाकलन",
  "fsub":"रैखिक गुणनखंडों वाली उचित भिन्न को सरल भागों में तोड़िए; हर भाग का समाकलन एक लघुगणक है: ∫ A ÷ (x + a) dx = A ln|x + a|",
  "idea":"1 ÷ (x(x + 1)) जैसी भिन्न का सीधा समाकलन कठिन है, पर यह 1/x − 1/(x + 1) के बराबर है, और दोनों आसान हैं। अंश A और B ज्ञात कीजिए (ढकने का नियम), भाग-भाग समाकलन कीजिए और सीमाएँ रखिए।",
  "p.p":"अंश: p (px + q में)","p.q":"अंश: q","p.a":"गुणनखंड (x + a): a","p.b":"गुणनखंड (x + b): b","p.x1":"निम्न सीमा x₁","p.x2":"उच्च सीमा x₂",
  "ex.split":"✂️ कक्षा में 1/(x(x + 1)) को तोड़ना","ex.area":"🌷 घुमावदार क्यारी का क्षेत्रफल","ex.pond":"🐟 तालाब में मछलियाँ (लॉजिस्टिक मॉडल)","ex.tap":"🚰 धीमे होते नल का पानी",
  "pond.xu":"हज़ार मछलियाँ","pond.ru":"वर्ष","tap.xu":"मिनट","tap.ru":"लीटर",
  "v.split":"आंशिक भिन्न","v.lim":"सीमाएँ","v.I":"समाकल","v.div":"कोई परिमित मान नहीं (x = {z} अंदर है)",
  "und":"f(x) = {f}",
  "t1":"तोड़िए: {f} = {A} ÷ ({da}) + {B} ÷ ({db})।",
  "t2":"क्यों: गुणनखंड ({da}) को ढकिए और x = {r1} रखिए: A = {nA} ÷ {dA} = {A}। इसी तरह x = {r2} रखकर B = {B}।",
  "t1r":"तोड़िए: {f} = {A} ÷ ({da}) + {B} ÷ ({da})²।",
  "t2r":"क्यों: दोहराए गुणनखंड में px + q = p(x + a) + (q − pa) लिखिए। इसलिए A = p = {A} और B = q − pa = {B}।",
  "t3.split":"पूछिए: 1/(1·2) + 1/(2·3) + … + 1/(9·10) कितना है? (हर पद 1/k − 1/(k + 1) है, इसलिए लगभग सब कट जाता है: 1 − 1/10 = 0.9।)",
  "t3.area":"पूछिए: क्यारी का घुमावदार किनारा y = {f} m है। x = {x1} m से x = {x2} m तक उसका क्षेत्रफल कितना है? ({I} m²।)",
  "t3.pond":"पूछिए: लॉजिस्टिक मॉडल में {x1} से {x2} हज़ार मछलियाँ होने का समय ऐसी ही भिन्न का समाकल है। वह कितना है? (वृद्धि दर 1 पर {I} वर्ष।)",
  "t3.tap":"पूछिए: टंकी खाली होने पर नल धीमा होता है। t = {x1} से t = {x2} मिनट तक कितना पानी बहता है? ({I} लीटर।)",
  "t4":"हर भाग से लघुगणक मिलता है: ∫ = {A} ln|{da}| + {B} ln|{db}|। {x1} से {x2} तक मान {I} {ru} है।",
  "t4r":"यहाँ ∫ = {A} ln|{da}| − {B} ÷ ({da})। {x1} से {x2} तक मान {I} {ru} है।",
  "t4d":"अंतराल x = {z} को पार करता है, जहाँ वक्र अनंत तक जाता है: कोई परिमित क्षेत्रफल नहीं। दोनों सीमाएँ उसके एक ही ओर रखिए।",
  "q1":"बोर्ड पर: x = {x1} से x = {x2} तक ∫ {f} dx ज्ञात कीजिए।",
  "s1d":"x = {z} पर, अंतराल के अंदर, समाकल्य अनंत है: समाकल का कोई परिमित मान नहीं।",
  "q2":"आंशिक भिन्नों में तोड़िए: {f}।",
  "q3":"x = 1 से x = {n} तक ∫ dx ÷ (x(x + 1)) का मान ज्ञात कीजिए।",
  "q4":"1/(1·2) + 1/(2·3) + … + 1/({n}·{m}) ज्ञात कीजिए।",
  "c.split":"अब तक का योग","c.area":"अब तक क्षेत्रफल","c.pond":"अब तक समय","c.tap":"अब तक पानी","c.div":"परिमित क्षेत्रफल नहीं"
 },
 te:{
   "sw.m.q":"x = {a} నుండి x = {b} వరకు {l} కింద వైశాల్యం కావాలి.","sw.m.div":"లవం హారం కన్నా \"పెద్దది\" (అపక్రమ భిన్నం 7/2 లాగా), కాబట్టి ముందు <b>భాగించండి</b>: {l} = {r}.","sw.m.sq":"హారం ఒక వర్గ సమాసం. <b>వర్గాన్ని పూర్తి చేయండి</b>: p లో సగం {k}, కాబట్టి {l} = {r}.","sw.m.inf":"కానీ పరిధి లోపల x = {z} వద్ద వక్రం అనంతానికి దూసుకెళ్తుంది, కాబట్టి పరిమిత వైశాల్యం లేదు.","sw.m.area":"ఇప్పుడు ప్రతి ముక్కనూ సులభంగా సమాకలనం చేయవచ్చు: వైశాల్యం = <b>{I}</b>.","sw.m.try":"ప్రయత్నించండి: p మార్చి, తిరిగి రాసిన రూపం మారడం చూడండి.","sw.q.split":"తరగతిలో భిన్నం {f} ను సరళ ముక్కలుగా విడదీస్తాం.","sw.q.area":"ఒక తోట మడి వంపు అంచు y = {f} m. x = {a} నుండి {b} m వరకు దాని వైశాల్యం కావాలి.","sw.q.pond":"ఒక చేపల చెరువు పెరుగుదల నమూనాకు {a} నుండి {b} వేల చేపల వరకు {f} సమాకలనం కావాలి.","sw.q.tap":"నెమ్మదిస్తున్న కుళాయి {f} L/min రేటుతో నీరు ఇస్తుంది. t = {a} నుండి {b} min వరకు ఎంత?","sw.idea":"<b>పాక్షిక భిన్నాలు</b> భిన్నాల కూడికను వెనక్కి తిప్పుతాయి: హారంలో లబ్ధం ఉన్న ఒక భిన్నం రెండు సరళ భిన్నాలుగా మారుతుంది, ఒక్కొక్కటీ సమాకలనానికి సులభం.","sw.rep":"హారంలో ఒక కారణాంకం పునరావృతమైంది, కాబట్టి: {f} = {s}.","sw.split":"{f} = {s}. (త్వరిత తనిఖీ: {fa} ను కప్పి, మిగిలిన దానిలో x = {x} పెట్టండి: A = {A}.)","sw.inf":"పరిధి లోపల x = {z} వద్ద వక్రం అనంతానికి దూసుకెళ్తుంది, కాబట్టి పరిమిత జవాబు లేదు.","sw.tot":"ప్రతి ముక్క సమాకలనం ఒక సంవర్గమానం, {a} నుండి {b} వరకు మొత్తం <b>{I}{ru}</b>.","sw.try":"ప్రయత్నించండి: a లేదా b మార్చి, విడదీసిన రూపంలో A, B మారడం చూడండి.",
  "p.m":"ఏ రూపం","v.qr":"భాగించిన తర్వాత","v.quo":"భాగఫలం, శేషం","v.csq":"పూర్తి వర్గం","t1.div":"{f} అపక్రమ భిన్నం: లవం పరిమాణం 2, హారం పరిమాణం 1. ముందు భాగించండి: {f} = {g}.","t2.div":"దీర్ఘ భాగహారం: x² ÷ x = x, తీసివేసి, మిగిలిన దాన్ని x తో భాగించి తర్వాతి పదం పొందండి. భాగఫలం {qc}, శేషం R = {R}. సరిచూడండి: ({a})({qc}) + {R} లవాన్ని తిరిగి ఇస్తుంది.","t3.div":"ఇప్పుడు ప్రతి భాగం సులభం: ∫ = {F}. x = {x1} నుంచి {x2} వరకు వైశాల్యం {I}.","t1.sq":"{f} హారం వర్గ బహుపది. వర్గాన్ని పూర్తి చేయండి: p లో సగం k = {h} తీసుకుని, k² = {kk} కలిపి తీసివేయండి: {g}.","t2.sq.atan":"m² = {m2} > 0, కాబట్టి హారం ఎప్పుడూ 0 కాదు, ∫ du ÷ (u² + m²) = (1/m) tan⁻¹(u/m) వర్తిస్తుంది: ∫ = {F}.","t2.sq.ln":"m² = {m2} < 0, కాబట్టి హారానికి రెండు వాస్తవ మూలాలు: కారణాంకాలుగా విడిపోయి, పాక్షిక భిన్నాలు సంవర్గమానం ఇస్తాయి: ∫ = {F}.","t2.sq.sq":"m² = 0, కాబట్టి హారం పరిపూర్ణ వర్గం (x + k)²: ∫ = {F}.","t3.sq":"అడగండి: p లో సగం ఎందుకు? (x + k)² = x² + 2kx + k², కాబట్టి 2k = p = {P} కావాలి. చిత్రంలో x² తో పాటు kx రెండు పట్టీలు, మూల k² లేదు.","t4.m":"x = {x1} నుంచి {x2} వరకు: F(x₂) − F(x₁) = {I}. p, q మార్చి భాగఫలం, శేషం లేదా పూర్తి వర్గం మారడం చూడండి.","q1.div":"బోర్డుపై: దీర్ఘ భాగహారంతో x = {x1} నుంచి {x2} వరకు ∫ {f} dx కనుగొనండి.","q1.sq":"బోర్డుపై: వర్గాన్ని పూర్తి చేసి x = {x1} నుంచి {x2} వరకు ∫ {f} dx కనుగొనండి.","und.div":"అపక్రమ భిన్నం దీర్ఘ భాగహారం","und.sq":"వర్గాన్ని పూర్తి చేయడం","c.qr":"భాగఫలం + శేషం ÷ భాజకం","c.sq.atan":"m² > 0: tan⁻¹ రూపం","c.sq.ln":"m² < 0: రెండు వాస్తవ మూలాలు","c.sq.sq":"m² = 0: పరిపూర్ణ వర్గం",
  "tdiv":"లవం పరిమాణం హారం కంటే తక్కువ కాకపోతే (అపక్రమ భిన్నం), ముందు భాగించండి: (x² + 3) ÷ (x + 1) = x − 1 + 4 ÷ (x + 1). తర్వాత బహుపది భాగాన్ని సమాకలనం చేసి శేషాన్ని పాక్షిక భిన్నాలుగా విడదీయండి.","tsq":"హారం వాస్తవ మూలాలు లేని వర్గ సమాసం అయితే వర్గాన్ని పూర్తి చేయండి: x² + 4x + 13 = (x + 2)² + 3², ∫ dx ÷ (u² + a²) = (1/a) tan⁻¹(u/a) వాడండి.","qdiv":"దీర్ఘ భాగహారంతో ∫ (x² + {b}) ÷ (x + {a}) dx కనుగొనండి.","qsq":"వర్గాన్ని పూర్తి చేసి ∫ dx ÷ (x² + {b}x + {c}) కనుగొనండి.",
  "name":"పాక్షిక భిన్నాల ద్వారా సమాకలనం",
  "fsub":"రేఖీయ కారణాంకాలున్న క్రమ భిన్నాన్ని సరళ భాగాలుగా విడదీయండి; ప్రతి భాగం సమాకలనం ఒక సంవర్గమానం: ∫ A ÷ (x + a) dx = A ln|x + a|",
  "idea":"1 ÷ (x(x + 1)) లాంటి భిన్నాన్ని నేరుగా సమాకలనం చేయడం కష్టం, కానీ అది 1/x − 1/(x + 1) కి సమానం, రెండూ సులభం. లవాలు A, B కనుగొని (కప్పే నియమం), భాగం భాగంగా సమాకలనం చేసి అవధులు ఉంచండి.",
  "p.p":"లవం: p (px + q లో)","p.q":"లవం: q","p.a":"కారణాంకం (x + a): a","p.b":"కారణాంకం (x + b): b","p.x1":"దిగువ అవధి x₁","p.x2":"ఎగువ అవధి x₂",
  "ex.split":"✂️ తరగతిలో 1/(x(x + 1)) ను విడదీయడం","ex.area":"🌷 వంపు తోట మడి వైశాల్యం","ex.pond":"🐟 చెరువులో చేపలు (లాజిస్టిక్ నమూనా)","ex.tap":"🚰 నెమ్మదించే కుళాయి నీరు",
  "pond.xu":"వేల చేపలు","pond.ru":"సంవత్సరాలు","tap.xu":"నిమిషాలు","tap.ru":"లీటర్లు",
  "v.split":"పాక్షిక భిన్నాలు","v.lim":"అవధులు","v.I":"సమాకలనం","v.div":"పరిమిత విలువ లేదు (x = {z} లోపల ఉంది)",
  "und":"f(x) = {f}",
  "t1":"విడదీయండి: {f} = {A} ÷ ({da}) + {B} ÷ ({db}).",
  "t2":"ఎందుకు: కారణాంకం ({da}) ని కప్పి x = {r1} ఉంచండి: A = {nA} ÷ {dA} = {A}. అలాగే x = {r2} ఉంచి B = {B}.",
  "t1r":"విడదీయండి: {f} = {A} ÷ ({da}) + {B} ÷ ({da})².",
  "t2r":"ఎందుకు: పునరావృత కారణాంకంలో px + q = p(x + a) + (q − pa) అని రాయండి. కాబట్టి A = p = {A}, B = q − pa = {B}.",
  "t3.split":"అడగండి: 1/(1·2) + 1/(2·3) + … + 1/(9·10) ఎంత? (ప్రతి పదం 1/k − 1/(k + 1), కాబట్టి దాదాపు అన్నీ రద్దవుతాయి: 1 − 1/10 = 0.9.)",
  "t3.area":"అడగండి: తోట మడి వంపు అంచు y = {f} m. x = {x1} m నుండి x = {x2} m వరకు దాని వైశాల్యం ఎంత? ({I} m².)",
  "t3.pond":"అడగండి: లాజిస్టిక్ నమూనాలో {x1} నుండి {x2} వేల చేపలకు పెరిగే సమయం ఇలాంటి భిన్నపు సమాకలనం. అది ఎంత? (వృద్ధి రేటు 1 కి {I} సంవత్సరాలు.)",
  "t3.tap":"అడగండి: ట్యాంకు ఖాళీ అయ్యే కొద్దీ కుళాయి నెమ్మదిస్తుంది. t = {x1} నుండి t = {x2} నిమిషాల వరకు ఎంత నీరు వస్తుంది? ({I} లీటర్లు.)",
  "t4":"ప్రతి భాగం సంవర్గమానం ఇస్తుంది: ∫ = {A} ln|{da}| + {B} ln|{db}|. {x1} నుండి {x2} వరకు విలువ {I} {ru}.",
  "t4r":"ఇక్కడ ∫ = {A} ln|{da}| − {B} ÷ ({da}). {x1} నుండి {x2} వరకు విలువ {I} {ru}.",
  "t4d":"అంతరం x = {z} ని దాటుతుంది, అక్కడ వక్రం అనంతానికి వెళ్తుంది: పరిమిత వైశాల్యం లేదు. రెండు అవధులనూ దానికి ఒకే వైపు ఉంచండి.",
  "q1":"బోర్డుపై: x = {x1} నుండి x = {x2} వరకు ∫ {f} dx కనుగొనండి.",
  "s1d":"అంతరం లోపల x = {z} వద్ద సమాకల్యం అనంతం: సమాకలనానికి పరిమిత విలువ లేదు.",
  "q2":"పాక్షిక భిన్నాలుగా విడదీయండి: {f}.",
  "q3":"x = 1 నుండి x = {n} వరకు ∫ dx ÷ (x(x + 1)) విలువ కనుగొనండి.",
  "q4":"1/(1·2) + 1/(2·3) + … + 1/({n}·{m}) కనుగొనండి.",
  "c.split":"ఇప్పటి వరకు మొత్తం","c.area":"ఇప్పటి వరకు వైశాల్యం","c.pond":"ఇప్పటి వరకు సమయం","c.tap":"ఇప్పటి వరకు నీరు","c.div":"పరిమిత వైశాల్యం లేదు"
 },
 ta:{
   "sw.m.q":"x = {a} முதல் x = {b} வரை {l} இன் கீழுள்ள பரப்பு தேவை.","sw.m.div":"தொகுதி பகுதியைவிடப் \"பெரியது\" (தகாப் பின்னம் 7/2 போல), எனவே முதலில் <b>வகுக்கவும்</b>: {l} = {r}.","sw.m.sq":"பகுதி ஓர் இருபடிக் கோவை. <b>வர்க்கத்தை நிறைவு செய்யவும்</b>: p இன் பாதி {k}, எனவே {l} = {r}.","sw.m.inf":"ஆனால் வீச்சினுள் x = {z} ஆகும்போது வளைவரை முடிவிலிக்குப் பாய்கிறது, எனவே முடிவுள்ள பரப்பு இல்லை.","sw.m.area":"இப்போது ஒவ்வொரு துண்டையும் எளிதாகத் தொகையிடலாம்: பரப்பு = <b>{I}</b>.","sw.m.try":"செய்து பாருங்கள்: p-ஐ மாற்றி, மீண்டும் எழுதிய வடிவம் மாறுவதைப் பாருங்கள்.","sw.q.split":"வகுப்பில் பின்னம் {f} ஐ எளிய துண்டுகளாகப் பிரிக்கிறோம்.","sw.q.area":"ஒரு தோட்டப் பாத்தியின் வளைந்த ஓரம் y = {f} m. x = {a} முதல் {b} m வரை அதன் பரப்பு தேவை.","sw.q.pond":"ஒரு மீன்குள வளர்ச்சி மாதிரிக்கு {a} முதல் {b} ஆயிரம் மீன்கள் வரை {f} இன் தொகையீடு தேவை.","sw.q.tap":"மெதுவாகும் குழாய் {f} L/min வீதத்தில் நீர் தருகிறது. t = {a} முதல் {b} min வரை எவ்வளவு?","sw.idea":"<b>பகுதிப் பின்னங்கள்</b> பின்னங்களைக் கூட்டுவதைத் திருப்புகின்றன: பகுதியில் பெருக்கற்பலன் உள்ள ஒரு பின்னம் இரண்டு எளிய பின்னங்களாகிறது, ஒவ்வொன்றும் தொகையிட எளிது.","sw.rep":"பகுதியில் ஒரு காரணி மீண்டும் வருகிறது, எனவே: {f} = {s}.","sw.split":"{f} = {s}. (விரைவுச் சோதனை: {fa} ஐ மூடி, மீதியில் x = {x} இடுங்கள்: A = {A}.)","sw.inf":"வீச்சினுள் x = {z} ஆகும்போது வளைவரை முடிவிலிக்குப் பாய்கிறது, எனவே முடிவுள்ள விடை இல்லை.","sw.tot":"ஒவ்வொரு துண்டின் தொகையீடும் ஒரு மடக்கை, {a} முதல் {b} வரை மொத்தம் <b>{I}{ru}</b>.","sw.try":"செய்து பாருங்கள்: a அல்லது b-ஐ மாற்றி, பிரித்த வடிவத்தில் A, B மாறுவதைப் பாருங்கள்.",
  "p.m":"எந்த வடிவம்","v.qr":"வகுத்த பின்","v.quo":"ஈவு, மீதி","v.csq":"நிறைவு செய்த வர்க்கம்","t1.div":"{f} ஒரு தகா பின்னம்: தொகுதியின் படி 2, பகுதியின் படி 1. முதலில் வகுக்கவும்: {f} = {g}.","t2.div":"நீள் வகுத்தல்: x² ÷ x = x, கழித்து, மீதமுள்ளதை x ஆல் வகுத்து அடுத்த உறுப்பைப் பெறுக. ஈவு {qc}, மீதி R = {R}. சரிபார்க்க: ({a})({qc}) + {R} தொகுதியைத் திரும்பத் தரும்.","t3.div":"இப்போது ஒவ்வொரு பகுதியும் எளிது: ∫ = {F}. x = {x1} முதல் {x2} வரை பரப்பு {I}.","t1.sq":"{f} இன் பகுதி இருபடிக் கோவை. வர்க்கத்தைப் பூர்த்தி செய்க: p இன் பாதி k = {h}, பின் k² = {kk} கூட்டிக் கழிக்க: {g}.","t2.sq.atan":"m² = {m2} > 0, எனவே பகுதி ஒருபோதும் 0 ஆகாது, ∫ du ÷ (u² + m²) = (1/m) tan⁻¹(u/m) பொருந்தும்: ∫ = {F}.","t2.sq.ln":"m² = {m2} < 0, எனவே பகுதிக்கு இரண்டு மெய்யான மூலங்கள்: காரணிப்படுத்தி, பகுதிப் பின்னங்கள் மடக்கை தரும்: ∫ = {F}.","t2.sq.sq":"m² = 0, எனவே பகுதி ஒரு முழு வர்க்கம் (x + k)²: ∫ = {F}.","t3.sq":"கேளுங்கள்: p இன் பாதி ஏன்? (x + k)² = x² + 2kx + k², எனவே 2k = p = {P} ஆக வேண்டும். படத்தில் x² உடன் kx இரண்டு பட்டைகள், மூலை k² இல்லை.","t4.m":"x = {x1} முதல் {x2} வரை: F(x₂) − F(x₁) = {I}. p, q ஐ மாற்றி ஈவு, மீதி அல்லது நிறைவு வர்க்கம் மாறுவதைப் பாருங்கள்.","q1.div":"பலகையில்: நீள் வகுத்தல் மூலம் x = {x1} முதல் {x2} வரை ∫ {f} dx காண்க.","q1.sq":"பலகையில்: வர்க்கத்தைப் பூர்த்தி செய்து x = {x1} முதல் {x2} வரை ∫ {f} dx காண்க.","und.div":"தகா பின்னத்தின் நீள் வகுத்தல்","und.sq":"வர்க்கத்தைப் பூர்த்தி செய்தல்","c.qr":"ஈவு + மீதி ÷ வகுத்தி","c.sq.atan":"m² > 0: tan⁻¹ வடிவம்","c.sq.ln":"m² < 0: இரண்டு மெய் மூலங்கள்","c.sq.sq":"m² = 0: முழு வர்க்கம்",
  "tdiv":"தொகுதியின் படி பகுதியைவிடக் குறைவாக இல்லையெனில் (தகா பின்னம்), முதலில் வகுக்கவும்: (x² + 3) ÷ (x + 1) = x − 1 + 4 ÷ (x + 1). பிறகு பல்லுறுப்புப் பகுதியைத் தொகையிட்டு மீதியைப் பகுதிப் பின்னங்களாகப் பிரிக்கவும்.","tsq":"பகுதி மெய் மூலங்கள் இல்லாத இருபடி எனில் வர்க்கத்தை நிறைவு செய்க: x² + 4x + 13 = (x + 2)² + 3², ∫ dx ÷ (u² + a²) = (1/a) tan⁻¹(u/a) ஐப் பயன்படுத்துக.","qdiv":"நீள் வகுத்தலால் ∫ (x² + {b}) ÷ (x + {a}) dx காண்க.","qsq":"வர்க்கத்தை நிறைவு செய்து ∫ dx ÷ (x² + {b}x + {c}) காண்க.",
  "name":"பகுதிப் பின்னங்கள் மூலம் தொகையிடல்",
  "fsub":"நேரியல் காரணிகள் உள்ள தகு பின்னத்தை எளிய பகுதிகளாகப் பிரிக்கவும்; ஒவ்வொரு பகுதியின் தொகையீடும் ஒரு மடக்கை: ∫ A ÷ (x + a) dx = A ln|x + a|",
  "idea":"1 ÷ (x(x + 1)) போன்ற பின்னத்தை நேரடியாகத் தொகையிடுவது கடினம், ஆனால் அது 1/x − 1/(x + 1)-க்குச் சமம், இரண்டும் எளிது. தொகுதிகள் A, B-ஐக் கண்டு (மூடும் விதி), பகுதி பகுதியாகத் தொகையிட்டு எல்லைகளைப் பிரதியிடுக.",
  "p.p":"தொகுதி: p (px + q-இல்)","p.q":"தொகுதி: q","p.a":"காரணி (x + a): a","p.b":"காரணி (x + b): b","p.x1":"கீழ் எல்லை x₁","p.x2":"மேல் எல்லை x₂",
  "ex.split":"✂️ வகுப்பில் 1/(x(x + 1))-ஐப் பிரித்தல்","ex.area":"🌷 வளைந்த தோட்டப் பாத்தியின் பரப்பு","ex.pond":"🐟 குளத்தில் மீன்கள் (லாஜிஸ்டிக் மாதிரி)","ex.tap":"🚰 மெதுவாகும் குழாய் நீர்",
  "pond.xu":"ஆயிரம் மீன்கள்","pond.ru":"ஆண்டுகள்","tap.xu":"நிமிடம்","tap.ru":"லிட்டர்",
  "v.split":"பகுதிப் பின்னங்கள்","v.lim":"எல்லைகள்","v.I":"தொகையீடு","v.div":"முடிவுறு மதிப்பு இல்லை (x = {z} உள்ளே உள்ளது)",
  "und":"f(x) = {f}",
  "t1":"பிரிக்கவும்: {f} = {A} ÷ ({da}) + {B} ÷ ({db}).",
  "t2":"ஏன்: காரணி ({da})-ஐ மூடி x = {r1} என வைக்கவும்: A = {nA} ÷ {dA} = {A}. அதுபோல் x = {r2} வைத்து B = {B}.",
  "t1r":"பிரிக்கவும்: {f} = {A} ÷ ({da}) + {B} ÷ ({da})².",
  "t2r":"ஏன்: மீளும் காரணியில் px + q = p(x + a) + (q − pa) என எழுதுக. எனவே A = p = {A}, B = q − pa = {B}.",
  "t3.split":"கேளுங்கள்: 1/(1·2) + 1/(2·3) + … + 1/(9·10) எவ்வளவு? (ஒவ்வொரு உறுப்பும் 1/k − 1/(k + 1), எனவே கிட்டத்தட்ட எல்லாம் நீங்கும்: 1 − 1/10 = 0.9.)",
  "t3.area":"கேளுங்கள்: பாத்தியின் வளைந்த விளிம்பு y = {f} m. x = {x1} m முதல் x = {x2} m வரை அதன் பரப்பு என்ன? ({I} m².)",
  "t3.pond":"கேளுங்கள்: லாஜிஸ்டிக் மாதிரியில் {x1} முதல் {x2} ஆயிரம் மீன்களாக வளரும் நேரம் இப்படிப்பட்ட பின்னத்தின் தொகையீடு. அது என்ன? (வளர்ச்சி வீதம் 1-க்கு {I} ஆண்டுகள்.)",
  "t3.tap":"கேளுங்கள்: தொட்டி காலியாகும்போது குழாய் மெதுவாகிறது. t = {x1} முதல் t = {x2} நிமிடம் வரை எவ்வளவு நீர் வருகிறது? ({I} லிட்டர்.)",
  "t4":"ஒவ்வொரு பகுதியும் மடக்கை தருகிறது: ∫ = {A} ln|{da}| + {B} ln|{db}|. {x1} முதல் {x2} வரை மதிப்பு {I} {ru}.",
  "t4r":"இங்கு ∫ = {A} ln|{da}| − {B} ÷ ({da}). {x1} முதல் {x2} வரை மதிப்பு {I} {ru}.",
  "t4d":"இடைவெளி x = {z}-ஐக் கடக்கிறது, அங்கு வளைவரை முடிவிலிக்குச் செல்கிறது: முடிவுறு பரப்பு இல்லை. இரு எல்லைகளையும் அதன் ஒரே பக்கத்தில் வைக்கவும்.",
  "q1":"பலகையில்: x = {x1} முதல் x = {x2} வரை ∫ {f} dx காண்க.",
  "s1d":"இடைவெளியின் உள்ளே x = {z}-இல் தொகைச்சார்பு முடிவிலி: தொகையீட்டுக்கு முடிவுறு மதிப்பு இல்லை.",
  "q2":"பகுதிப் பின்னங்களாகப் பிரிக்கவும்: {f}.",
  "q3":"x = 1 முதல் x = {n} வரை ∫ dx ÷ (x(x + 1))-இன் மதிப்பைக் காண்க.",
  "q4":"1/(1·2) + 1/(2·3) + … + 1/({n}·{m}) காண்க.",
  "c.split":"இதுவரை கூடுதல்","c.area":"இதுவரை பரப்பு","c.pond":"இதுவரை நேரம்","c.tap":"இதுவரை நீர்","c.div":"முடிவுறு பரப்பு இல்லை"
 },
 kn:{
   "sw.m.q":"x = {a} ಯಿಂದ x = {b} ವರೆಗೆ {l} ರ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ ಬೇಕು.","sw.m.div":"ಅಂಶ ಛೇದಕ್ಕಿಂತ \"ದೊಡ್ಡದು\" (ಅಪಭಿನ್ನ 7/2 ರಂತೆ), ಆದ್ದರಿಂದ ಮೊದಲು <b>ಭಾಗಿಸಿ</b>: {l} = {r}.","sw.m.sq":"ಛೇದ ಒಂದು ವರ್ಗಸಮೀಕರಣ. <b>ವರ್ಗವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ</b>: p ಯ ಅರ್ಧ {k}, ಆದ್ದರಿಂದ {l} = {r}.","sw.m.inf":"ಆದರೆ ವ್ಯಾಪ್ತಿಯೊಳಗೆ x = {z} ನಲ್ಲಿ ವಕ್ರ ಅನಂತಕ್ಕೆ ಚಿಮ್ಮುತ್ತದೆ, ಆದ್ದರಿಂದ ಪರಿಮಿತ ವಿಸ್ತೀರ್ಣ ಇಲ್ಲ.","sw.m.area":"ಈಗ ಪ್ರತಿ ತುಂಡನ್ನೂ ಸುಲಭವಾಗಿ ಅನುಕಲಿಸಬಹುದು: ವಿಸ್ತೀರ್ಣ = <b>{I}</b>.","sw.m.try":"ಮಾಡಿ ನೋಡಿ: p ಬದಲಿಸಿ, ಮರುಬರೆದ ರೂಪ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.q.split":"ತರಗತಿಯಲ್ಲಿ ಭಿನ್ನರಾಶಿ {f} ಅನ್ನು ಸರಳ ತುಂಡುಗಳಾಗಿ ಒಡೆಯುತ್ತೇವೆ.","sw.q.area":"ಒಂದು ತೋಟದ ಮಡಿಯ ಬಾಗಿದ ಅಂಚು y = {f} m. x = {a} ಯಿಂದ {b} m ವರೆಗೆ ಅದರ ವಿಸ್ತೀರ್ಣ ಬೇಕು.","sw.q.pond":"ಒಂದು ಮೀನುಕೊಳದ ಬೆಳವಣಿಗೆ ಮಾದರಿಗೆ {a} ಯಿಂದ {b} ಸಾವಿರ ಮೀನುಗಳವರೆಗೆ {f} ರ ಅನುಕಲ ಬೇಕು.","sw.q.tap":"ನಿಧಾನವಾಗುವ ನಲ್ಲಿ {f} L/min ದರದಲ್ಲಿ ನೀರು ಕೊಡುತ್ತದೆ. t = {a} ಯಿಂದ {b} min ವರೆಗೆ ಎಷ್ಟು?","sw.idea":"<b>ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳು</b> ಭಿನ್ನರಾಶಿಗಳ ಕೂಡುವಿಕೆಯನ್ನು ಹಿಮ್ಮುಖಗೊಳಿಸುತ್ತವೆ: ಛೇದದಲ್ಲಿ ಗುಣಲಬ್ಧ ಇರುವ ಒಂದು ಭಿನ್ನರಾಶಿ ಎರಡು ಸರಳ ಭಿನ್ನರಾಶಿಗಳಾಗುತ್ತದೆ, ಪ್ರತಿಯೊಂದೂ ಅನುಕಲಿಸಲು ಸುಲಭ.","sw.rep":"ಛೇದದಲ್ಲಿ ಒಂದು ಅಪವರ್ತನ ಪುನರಾವರ್ತಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ: {f} = {s}.","sw.split":"{f} = {s}. (ತ್ವರಿತ ಪರಿಶೀಲನೆ: {fa} ಅನ್ನು ಮುಚ್ಚಿ, ಉಳಿದುದರಲ್ಲಿ x = {x} ಹಾಕಿ: A = {A}.)","sw.inf":"ವ್ಯಾಪ್ತಿಯೊಳಗೆ x = {z} ನಲ್ಲಿ ವಕ್ರ ಅನಂತಕ್ಕೆ ಚಿಮ್ಮುತ್ತದೆ, ಆದ್ದರಿಂದ ಪರಿಮಿತ ಉತ್ತರ ಇಲ್ಲ.","sw.tot":"ಪ್ರತಿ ತುಂಡಿನ ಅನುಕಲ ಒಂದು ಲಘುಗಣಕ, {a} ಯಿಂದ {b} ವರೆಗೆ ಒಟ್ಟು <b>{I}{ru}</b>.","sw.try":"ಮಾಡಿ ನೋಡಿ: a ಅಥವಾ b ಬದಲಿಸಿ, ಒಡೆದ ರೂಪದಲ್ಲಿ A ಮತ್ತು B ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "p.m":"ಯಾವ ರೂಪ","v.qr":"ಭಾಗಿಸಿದ ನಂತರ","v.quo":"ಭಾಗಲಬ್ಧ, ಶೇಷ","v.csq":"ಪೂರ್ಣಗೊಳಿಸಿದ ವರ್ಗ","t1.div":"{f} ಅಪಕ್ರಮ ಭಿನ್ನರಾಶಿ: ಅಂಶದ ಘಾತ 2, ಛೇದದ ಘಾತ 1. ಮೊದಲು ಭಾಗಿಸಿ: {f} = {g}.","t2.div":"ದೀರ್ಘ ಭಾಗಾಕಾರ: x² ÷ x = x, ಕಳೆಯಿರಿ, ಉಳಿದುದನ್ನು x ನಿಂದ ಭಾಗಿಸಿ ಮುಂದಿನ ಪದ ಪಡೆಯಿರಿ. ಭಾಗಲಬ್ಧ {qc}, ಶೇಷ R = {R}. ಪರಿಶೀಲಿಸಿ: ({a})({qc}) + {R} ಅಂಶವನ್ನು ಮರಳಿ ಕೊಡುತ್ತದೆ.","t3.div":"ಈಗ ಪ್ರತಿ ಭಾಗವೂ ಸುಲಭ: ∫ = {F}. x = {x1} ರಿಂದ {x2} ರವರೆಗೆ ವಿಸ್ತೀರ್ಣ {I}.","t1.sq":"{f} ನ ಛೇದ ವರ್ಗ ಬಹುಪದಿ. ವರ್ಗವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ: p ಯ ಅರ್ಧ k = {h}, ನಂತರ k² = {kk} ಸೇರಿಸಿ ಕಳೆಯಿರಿ: {g}.","t2.sq.atan":"m² = {m2} > 0, ಆದ್ದರಿಂದ ಛೇದ ಎಂದಿಗೂ 0 ಆಗದು, ∫ du ÷ (u² + m²) = (1/m) tan⁻¹(u/m) ಅನ್ವಯಿಸುತ್ತದೆ: ∫ = {F}.","t2.sq.ln":"m² = {m2} < 0, ಆದ್ದರಿಂದ ಛೇದಕ್ಕೆ ಎರಡು ವಾಸ್ತವ ಮೂಲಗಳು: ಅಪವರ್ತನಗೊಂಡು, ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳು ಲಘುಗಣಕ ಕೊಡುತ್ತವೆ: ∫ = {F}.","t2.sq.sq":"m² = 0, ಆದ್ದರಿಂದ ಛೇದ ಪೂರ್ಣ ವರ್ಗ (x + k)²: ∫ = {F}.","t3.sq":"ಕೇಳಿ: p ಯ ಅರ್ಧ ಏಕೆ? (x + k)² = x² + 2kx + k², ಆದ್ದರಿಂದ 2k = p = {P} ಆಗಬೇಕು. ಚಿತ್ರದಲ್ಲಿ x² ಜೊತೆ kx ಎರಡು ಪಟ್ಟಿಗಳು, ಮೂಲೆ k² ಇಲ್ಲ.","t4.m":"x = {x1} ರಿಂದ {x2} ರವರೆಗೆ: F(x₂) − F(x₁) = {I}. p, q ಬದಲಿಸಿ ಭಾಗಲಬ್ಧ, ಶೇಷ ಅಥವಾ ಪೂರ್ಣ ವರ್ಗ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","q1.div":"ಫಲಕದಲ್ಲಿ: ದೀರ್ಘ ಭಾಗಾಕಾರದಿಂದ x = {x1} ರಿಂದ {x2} ರವರೆಗೆ ∫ {f} dx ಕಂಡುಹಿಡಿಯಿರಿ.","q1.sq":"ಫಲಕದಲ್ಲಿ: ವರ್ಗವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ x = {x1} ರಿಂದ {x2} ರವರೆಗೆ ∫ {f} dx ಕಂಡುಹಿಡಿಯಿರಿ.","und.div":"ಅಪಕ್ರಮ ಭಿನ್ನರಾಶಿಯ ದೀರ್ಘ ಭಾಗಾಕಾರ","und.sq":"ವರ್ಗವನ್ನು ಪೂರ್ಣಗೊಳಿಸುವುದು","c.qr":"ಭಾಗಲಬ್ಧ + ಶೇಷ ÷ ಭಾಜಕ","c.sq.atan":"m² > 0: tan⁻¹ ರೂಪ","c.sq.ln":"m² < 0: ಎರಡು ವಾಸ್ತವ ಮೂಲಗಳು","c.sq.sq":"m² = 0: ಪೂರ್ಣ ವರ್ಗ",
  "tdiv":"ಅಂಶದ ಡಿಗ್ರಿ ಛೇದಕ್ಕಿಂತ ಕಡಿಮೆ ಇಲ್ಲದಿದ್ದರೆ (ಅಪಕ್ರಮ ಭಿನ್ನರಾಶಿ), ಮೊದಲು ಭಾಗಿಸಿ: (x² + 3) ÷ (x + 1) = x − 1 + 4 ÷ (x + 1). ನಂತರ ಬಹುಪದ ಭಾಗವನ್ನು ಅನುಕಲಿಸಿ ಶೇಷವನ್ನು ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳಾಗಿ ವಿಭಜಿಸಿ.","tsq":"ಛೇದ ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲದ ವರ್ಗ ಸಮೀಕರಣವಾದರೆ ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸಿ: x² + 4x + 13 = (x + 2)² + 3², ∫ dx ÷ (u² + a²) = (1/a) tan⁻¹(u/a) ಬಳಸಿ.","qdiv":"ದೀರ್ಘ ಭಾಗಾಕಾರದಿಂದ ∫ (x² + {b}) ÷ (x + {a}) dx ಕಂಡುಹಿಡಿಯಿರಿ.","qsq":"ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸಿ ∫ dx ÷ (x² + {b}x + {c}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳ ಮೂಲಕ ಅನುಕಲನ",
  "fsub":"ರೇಖೀಯ ಅಪವರ್ತನಗಳಿರುವ ಕ್ರಮ ಭಿನ್ನರಾಶಿಯನ್ನು ಸರಳ ಭಾಗಗಳಾಗಿ ಒಡೆಯಿರಿ; ಪ್ರತಿ ಭಾಗದ ಅನುಕಲನ ಒಂದು ಲಘುಗಣಕ: ∫ A ÷ (x + a) dx = A ln|x + a|",
  "idea":"1 ÷ (x(x + 1)) ನಂತಹ ಭಿನ್ನರಾಶಿಯನ್ನು ನೇರವಾಗಿ ಅನುಕಲಿಸುವುದು ಕಷ್ಟ, ಆದರೆ ಅದು 1/x − 1/(x + 1) ಗೆ ಸಮ, ಎರಡೂ ಸುಲಭ. ಅಂಶಗಳು A, B ಕಂಡುಹಿಡಿದು (ಮುಚ್ಚುವ ನಿಯಮ), ಭಾಗ ಭಾಗವಾಗಿ ಅನುಕಲಿಸಿ ಮಿತಿಗಳನ್ನು ಹಾಕಿ.",
  "p.p":"ಅಂಶ: p (px + q ನಲ್ಲಿ)","p.q":"ಅಂಶ: q","p.a":"ಅಪವರ್ತನ (x + a): a","p.b":"ಅಪವರ್ತನ (x + b): b","p.x1":"ಕೆಳ ಮಿತಿ x₁","p.x2":"ಮೇಲಿನ ಮಿತಿ x₂",
  "ex.split":"✂️ ತರಗತಿಯಲ್ಲಿ 1/(x(x + 1)) ಒಡೆಯುವುದು","ex.area":"🌷 ಬಾಗಿದ ತೋಟದ ಮಡಿಯ ವಿಸ್ತೀರ್ಣ","ex.pond":"🐟 ಕೊಳದಲ್ಲಿ ಮೀನುಗಳು (ಲಾಜಿಸ್ಟಿಕ್ ಮಾದರಿ)","ex.tap":"🚰 ನಿಧಾನವಾಗುವ ನಲ್ಲಿಯ ನೀರು",
  "pond.xu":"ಸಾವಿರ ಮೀನುಗಳು","pond.ru":"ವರ್ಷಗಳು","tap.xu":"ನಿಮಿಷ","tap.ru":"ಲೀಟರ್",
  "v.split":"ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳು","v.lim":"ಮಿತಿಗಳು","v.I":"ಅನುಕಲನ","v.div":"ಪರಿಮಿತ ಬೆಲೆ ಇಲ್ಲ (x = {z} ಒಳಗಿದೆ)",
  "und":"f(x) = {f}",
  "t1":"ಒಡೆಯಿರಿ: {f} = {A} ÷ ({da}) + {B} ÷ ({db}).",
  "t2":"ಏಕೆ: ಅಪವರ್ತನ ({da}) ಮುಚ್ಚಿ x = {r1} ಹಾಕಿ: A = {nA} ÷ {dA} = {A}. ಹಾಗೆಯೇ x = {r2} ಹಾಕಿ B = {B}.",
  "t1r":"ಒಡೆಯಿರಿ: {f} = {A} ÷ ({da}) + {B} ÷ ({da})².",
  "t2r":"ಏಕೆ: ಪುನರಾವರ್ತಿತ ಅಪವರ್ತನದಲ್ಲಿ px + q = p(x + a) + (q − pa) ಎಂದು ಬರೆಯಿರಿ. ಆದ್ದರಿಂದ A = p = {A}, B = q − pa = {B}.",
  "t3.split":"ಕೇಳಿ: 1/(1·2) + 1/(2·3) + … + 1/(9·10) ಎಷ್ಟು? (ಪ್ರತಿ ಪದ 1/k − 1/(k + 1), ಆದ್ದರಿಂದ ಬಹುತೇಕ ಎಲ್ಲವೂ ರದ್ದಾಗುತ್ತದೆ: 1 − 1/10 = 0.9.)",
  "t3.area":"ಕೇಳಿ: ತೋಟದ ಮಡಿಯ ಬಾಗಿದ ಅಂಚು y = {f} m. x = {x1} m ಇಂದ x = {x2} m ವರೆಗೆ ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು? ({I} m².)",
  "t3.pond":"ಕೇಳಿ: ಲಾಜಿಸ್ಟಿಕ್ ಮಾದರಿಯಲ್ಲಿ {x1} ಇಂದ {x2} ಸಾವಿರ ಮೀನುಗಳಾಗಿ ಬೆಳೆಯುವ ಸಮಯ ಇಂತಹ ಭಿನ್ನರಾಶಿಯ ಅನುಕಲನ. ಅದು ಎಷ್ಟು? (ಬೆಳವಣಿಗೆ ದರ 1 ಕ್ಕೆ {I} ವರ್ಷಗಳು.)",
  "t3.tap":"ಕೇಳಿ: ತೊಟ್ಟಿ ಖಾಲಿಯಾದಂತೆ ನಲ್ಲಿ ನಿಧಾನವಾಗುತ್ತದೆ. t = {x1} ಇಂದ t = {x2} ನಿಮಿಷದವರೆಗೆ ಎಷ್ಟು ನೀರು ಬರುತ್ತದೆ? ({I} ಲೀಟರ್.)",
  "t4":"ಪ್ರತಿ ಭಾಗ ಲಘುಗಣಕ ನೀಡುತ್ತದೆ: ∫ = {A} ln|{da}| + {B} ln|{db}|. {x1} ಇಂದ {x2} ವರೆಗೆ ಬೆಲೆ {I} {ru}.",
  "t4r":"ಇಲ್ಲಿ ∫ = {A} ln|{da}| − {B} ÷ ({da}). {x1} ಇಂದ {x2} ವರೆಗೆ ಬೆಲೆ {I} {ru}.",
  "t4d":"ಅಂತರ x = {z} ಅನ್ನು ದಾಟುತ್ತದೆ, ಅಲ್ಲಿ ವಕ್ರ ಅನಂತಕ್ಕೆ ಹೋಗುತ್ತದೆ: ಪರಿಮಿತ ವಿಸ್ತೀರ್ಣ ಇಲ್ಲ. ಎರಡೂ ಮಿತಿಗಳನ್ನು ಅದರ ಒಂದೇ ಬದಿಯಲ್ಲಿಡಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: x = {x1} ಇಂದ x = {x2} ವರೆಗೆ ∫ {f} dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1d":"ಅಂತರದೊಳಗೆ x = {z} ನಲ್ಲಿ ಅನುಕಲ್ಯ ಅನಂತ: ಅನುಕಲನಕ್ಕೆ ಪರಿಮಿತ ಬೆಲೆ ಇಲ್ಲ.",
  "q2":"ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳಾಗಿ ಒಡೆಯಿರಿ: {f}.",
  "q3":"x = 1 ಇಂದ x = {n} ವರೆಗೆ ∫ dx ÷ (x(x + 1)) ನ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"1/(1·2) + 1/(2·3) + … + 1/({n}·{m}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.split":"ಇದುವರೆಗಿನ ಮೊತ್ತ","c.area":"ಇದುವರೆಗಿನ ವಿಸ್ತೀರ್ಣ","c.pond":"ಇದುವರೆಗಿನ ಸಮಯ","c.tap":"ಇದುವರೆಗಿನ ನೀರು","c.div":"ಪರಿಮಿತ ವಿಸ್ತೀರ್ಣ ಇಲ್ಲ"
 }
},
kw:{
  en:{divw:["long division","improper fraction"],sqw:["completing the square","complete the square"],law:["partial fraction","partial fractions","cover-up rule","telescoping"],
    ex:{split:["splitting","telescoping","1/(x(x + 1))"],area:["garden bed","flower bed"],pond:["fish pond","logistic"],tap:["tap flow","slowing tap"]},
    param:{q:["numerator"]}},
  es:{divw:["división larga","fracción impropia"],sqw:["completar el cuadrado","completando el cuadrado"],law:["fracciones parciales","fracción parcial","regla de tapar"],
    ex:{split:["descomponer","telescópica"],area:["parterre"],pond:["estanque","logístico"],tap:["grifo"]},
    param:{q:["numerador"]}},
  hi:{divw:["दीर्घ विभाजन"],sqw:["वर्ग पूरा"],law:["आंशिक भिन्न","आंशिक भिन्नों"],
    ex:{split:["तोड़ना"],area:["क्यारी"],pond:["तालाब"],tap:["नल का पानी","धीमा नल"]},
    param:{q:["अंश"]}},
  te:{divw:["దీర్ఘ భాగహార"],sqw:["వర్గాన్ని పూర్తి","వర్గం పూర్తి"],law:["పాక్షిక భిన్నాలు","పాక్షిక భిన్నాల"],
    ex:{split:["విడదీయ"],area:["తోట మడి"],pond:["చెరువులో చేప"],tap:["కుళాయి నీరు"]},
    param:{q:["లవం"]}},
  ta:{divw:["நீள் வகுத்தல்"],sqw:["வர்க்கத்தைப் பூர்த்தி","வர்க்கம் நிறை"],law:["பகுதிப் பின்னங்கள்","பகுதிப் பின்ன"],
    ex:{split:["பிரித்தல்"],area:["தோட்டப் பாத்தி"],pond:["குளத்தில் மீன்"],tap:["குழாய் நீர்"]},
    param:{q:["தொகுதி"]}},
  kn:{divw:["ದೀರ್ಘ ಭಾಗಾಕಾರ"],sqw:["ವರ್ಗವನ್ನು ಪೂರ್ಣ","ವರ್ಗ ಪೂರ್ಣ"],law:["ಆಂಶಿಕ ಭಿನ್ನರಾಶಿಗಳು","ಆಂಶಿಕ ಭಿನ್ನರಾಶಿ"],
    ex:{split:["ಒಡೆಯುವುದು"],area:["ತೋಟದ ಮಡಿ"],pond:["ಮೀನಿನ ಕೊಳ"],tap:["ನಲ್ಲಿಯ ನೀರು"]},
    param:{q:["ಅಂಶ"]}}
}
});
})(window.TB);
