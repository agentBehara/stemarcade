// Integration Techniques (substitution, by parts) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='integration', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const SUP={0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'}, sup=n=>String(n).split('').map(d=>SUP[d]||d).join('');
// each example: integrand f, antiderivative F (with k = 1), method (p = by parts, s = substitution), variable, the working lines
const FN={
  metro:{m:'p',v:'t',f:x=>x*Math.exp(-x/20),F:x=>-20*(x+20)*Math.exp(-x/20),fs:k=>`${k}t·e^(−t/20)`,
    st:['u = t,  dv = e^(−t/20) dt','du = dt,  v = −20e^(−t/20)','∫ = −20t·e^(−t/20) + 20∫e^(−t/20) dt','= −20(t + 20)·e^(−t/20)'],
    fin:(k,b)=>`${k} × [−20(t + 20)e^(−t/20)]₀^${b}`,col:'#42a5f5'},
  tank:{m:'s',v:'t',f:x=>x/(1+x*x),F:x=>0.5*Math.log(1+x*x),fs:k=>`${k}t/(1 + t²)`,
    st:['u = 1 + t²,  du = 2t dt','∫ t/(1 + t²) dt = ½∫ du/u','= ½ ln u','= ½ ln(1 + t²)'],fin:(k,b)=>`${k} × ½ ln(1 + ${b}²)`,col:'#26c6da'},
  plot:{m:'p',v:'x',f:x=>Math.log(1+x),F:x=>(1+x)*Math.log(1+x)-x,fs:k=>`${k} ln(1 + x)`,
    st:['u = ln(1 + x),  dv = dx','du = dx/(1 + x),  v = 1 + x','∫ = (1 + x)ln(1 + x) − ∫ dx','= (1 + x)ln(1 + x) − x'],fin:(k,b)=>`${k} × [(1 + ${b})ln(1 + ${b}) − ${b}]`,col:'#9ccc65'},
  work:{m:'s',v:'x',f:x=>x/Math.sqrt(1+x*x),F:x=>Math.sqrt(1+x*x),fs:k=>`${k}x/√(1 + x²)`,
    st:['u = 1 + x²,  du = 2x dx','∫ x/√(1 + x²) dx = ½∫ u^(−½) du','= √u','= √(1 + x²)'],fin:(k,b)=>`${k} × (√(1 + ${b}²) − 1)`,col:'#ff7043'}
};
const fnOf=ex=>FN[ex&&ex.id]||FN.metro;
// G4: improper integrals ∫₁ᵇ dx ÷ xᵖ as b grows: → 1 ÷ (p − 1) for p > 1, → ∞ for p ≤ 1
const IM=['∫₀ᵇ f dx','∫₁ᵇ dx ÷ xᵖ'], isImp=p=>p.m===IM[1];
const Ib=(pw,b)=>Math.abs(pw-1)<1e-9?Math.log(b):(Math.pow(b,1-pw)-1)/(1-pw);
TB.topic({
id:ID, subj:'math', ord:93, short:"∫u dv = uv − ∫v du",
hint:[],
// a technique word together with an integral word (any language), or "by parts" alone, beats Integrals' "integra" boost
// (and keeps Linear Equations' "substitution method" prompts, which have no integral word, where they are)
route:[{re:'^(?=.*(integra|∫|समाकल|సమాకల|தொகையீ|ಅನುಕಲನ))(?=.*(improper|∞|infinity|impropia|infinito|अनुचित|विषम समाकल|अनंत|అనంత|అపక్రమ|முறையற்ற|முடிவிலி|ಅಸಮರ್ಪಕ|ಅನಂತ))',s:40},{re:'^(?=.*(integra|∫|antideriv|समाकलन|సమాకలన|தொகையி|தொகையீ|ಅನುಕಲನ))(?=.*(by parts|substitut|sustituci|por partes|cambio de variable|खंडशः|प्रतिस्थापन|భాగాలుగా|ప్రతిక్షేపణ|பகுதிகளாக|பிரதியிடல்|ಭಾಗಶಃ|ಆದೇಶ))',s:24},{kw:'pw',s:20}],
formula:'∫u dv = uv − ∫v du  ·  ∫f(g(x))g′(x) dx = ∫f(u) du',
params:{ m:{l:'p.m',choice:IM}, k:{l:'p.k',u:'',min:0.5,max:500,step:0.5}, b:{l:'p.b',u:'',min:0.1,max:120,step:0.1}, pw:{l:'p.pw',u:'',min:0.2,max:4,step:0.1} },
examples:[
  {id:'metro',set:{k:2,b:60,pw:2}},
  {id:'tank',set:{k:100,b:10,pw:2}},
  {id:'plot',set:{k:10,b:20,pw:2}},
  {id:'work',set:{k:100,b:3,pw:2}}
],
calc(p){ const k=clamp(isFinite(+p.k)?+p.k:1,0.5,500), b=clamp(isFinite(+p.b)?+p.b:1,0.1,120), pw=clamp(isFinite(+p.pw)?+p.pw:2,0.2,4), B=Math.max(b,1);
  const conv=pw>1+1e-9; return {k,b,pw,B,imp:isImp(p),I:Ib(pw,B),conv,Lim:conv?1/(pw-1):Infinity}; },
ivals(r){ return [[tx('v.meth'),tx('m.imp')],['f(x)','1 ÷ x^'+fmt(r.pw)],[tx('v.lim'),'1 → '+fmt(r.B)+(r.b<1?' ('+tx('v.b1')+')':'')],['∫₁ᵇ',fmt(r.I,4)],
    ['b → ∞',r.conv?'1 ÷ (p − 1) = '+fmt(r.Lim,4):'∞ ('+tx('adiv')+')']]; },
vals(p,r,ex){ if(r.imp) return this.ivals(r); const F=fnOf(ex), R=r.k*(F.F(r.b)-F.F(0));
  return [[tx('v.meth'),tx('m.'+F.m)],[tx('v.f'),'f('+F.v+') = '+F.fs(fmt(r.k))+' '+exT(this,ex,'fu')],[tx('v.lim'),'0 → '+fmt(r.b)+' '+exT(this,ex,'xu')],
    ['F('+F.v+')',F.st[3].replace(/^= /,'')],[exT(this,ex,'res'),fmt(R)+' '+exT(this,ex,'ru')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  if(r.imp){ const v={pw:fmt(r.pw),B:fmt(r.B),I:fmt(r.I,3),L:fmt(r.Lim,3)};
    out.push(S('imp1',v));
    out.push(S('imp2'));
    out.push(S('sofar',v)+' '+S(r.conv?'impC':'impD',v));
    out.push(S('tryImp')); return out; }
  const F=fnOf(ex), R=r.k*(F.F(r.b)-F.F(0)), xu=exT(this,ex,'xu'), ru=exT(this,ex,'ru'), b=fmt(r.b);
  const v={f:F.fs(fmt(r.k)),b,k:fmt(r.k),Fr:F.st[3].replace(/^= /,''),Fb:fmt(F.F(r.b),3).replace(/^-/,'−'),F0:F.F(0)<0?'('+fmt(F.F(0),3).replace(/^-/,'−')+')':fmt(F.F(0),3),R:fmt(R),ru};
  out.push(['metro','tank','plot','work'].includes(ex.id)?S('ex.'+ex.id,v):undefined);
  out.push(S(F.m==='p'?'parts':'subst'));
  out.push(S('rule',v));
  out.push(S('total',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(r.imp){ const o={p:fmt(r.pw),b:fmt(r.B),I:fmt(r.I,4),L:fmt(r.Lim,4),q:fmt(1-r.pw),g:fmt(r.conv?r.Lim-r.I:NaN,4),b2:fmt(Ib(r.pw,1000),4)};
    return [tx('t1.imp',o),tx(r.conv?'t2.imp.c':Math.abs(r.pw-1)<1e-9?'t2.imp.1':'t2.imp.d',o),tx('t3.imp',o),tx('t4.imp',o),tx('timp',{b:fmt(Math.max(r.b,1)),v:fmt(1-1/Math.max(r.b,1),4),w:fmt(Math.log(Math.max(r.b,1)),4)})]; }
  return this.talk0(p,r,ex).concat([tx('timp',{b:fmt(Math.max(r.b,1)),v:fmt(1-1/Math.max(r.b,1),4),w:fmt(Math.log(Math.max(r.b,1)),4)})]); },
talk0(p,r,ex){ const F=fnOf(ex), R=r.k*(F.F(r.b)-F.F(0)), o={k:fmt(r.k),b:fmt(r.b),R:fmt(R),f:F.fs(fmt(r.k)),xu:exT(this,ex,'xu'),ru:exT(this,ex,'ru')};
  const a=Math.max(1,Math.round(Math.sqrt(r.k))), sp=Math.atan(r.b/a)/a;   // a standard form with the board's numbers: ∫₀ᵇ dx/(x² + a²)
  return [tx('t1.'+ex.id,o),tx('t2.'+F.m,o),tx('t3.'+ex.id,o),tx('t4.'+F.m,o),tx('t5'),tx('t6',{a:fmt(a),a2:fmt(a*a),b:fmt(r.b),v:fmt(sp,4)})]; },
drawImp(c,W,H,p,r,t){
  sky(c,W,H,THEME.sky,THEME.sky2); const fin=t>=999, ph=fin?1:(t%8)/8, pw=r.pw, f=x=>Math.pow(x,-pw);
  // b sweeps from 1 to the board's b (on a log clock), the area fills in, and the bar on the right shows ∫₁ᵇ
  const bt=fin?r.B:Math.pow(r.B,clamp(ph/0.7,0,1)), It=Ib(pw,bt), xmax=Math.max(Math.min(r.B*1.08,25),2.2), ymax=1.6;
  const PL=80, PR=560, PT=90, PB=460, X=x=>PL+x/xmax*(PR-PL), Y=y=>PB-Math.min(y,ymax*1.05)/ymax*(PB-PT);
  c.save(); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); for(let i=1;i<=5;i++){ const gy=PB-(PB-PT)*i/5; c.moveTo(PL,gy); c.lineTo(PR,gy); } c.stroke();
  c.fillStyle='#ab47bc'; c.globalAlpha=0.4; c.beginPath(); c.moveTo(X(1),Y(0)); for(let i=0;i<=120;i++){ const x=1+(bt-1)*i/120; c.lineTo(X(x),Y(f(x))); } c.lineTo(X(bt),Y(0)); c.closePath(); c.fill(); c.globalAlpha=1;
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(PL,PB); c.lineTo(PR,PB); c.moveTo(PL,PT-10); c.lineTo(PL,PB); c.stroke();
  c.beginPath(); c.rect(PL,PT-20,PR-PL,PB-PT+20); c.save(); c.clip();
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let i=0;i<=200;i++){ const x=0.15+(xmax-0.15)*i/200; i?c.lineTo(X(x),Y(f(x))):c.moveTo(X(x),Y(f(x))); } c.stroke(); c.restore();
  c.setLineDash([6,6]); c.strokeStyle=THEME.gold; c.lineWidth=2; [1,Math.min(bt,xmax)].forEach(x=>{ c.beginPath(); c.moveTo(X(x),PT); c.lineTo(X(x),PB); c.stroke(); }); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText('0',X(0),PB+6); c.fillText('1',X(1),PB+6); c.fillText(fmt(xmax,3),PR-8,PB+6);
  c.textAlign='right'; c.textBaseline='middle'; c.fillText('1',PL-6,Y(1)); c.fillText('0',PL-6,PB);
  c.restore();
  label(c,'y = 1 ÷ x^'+fmt(pw),PL+120,PT-40,THEME.vel,16); label(c,'b = '+fmt(bt,4)+(bt>xmax?' →':''),clamp(X(Math.min(bt,xmax)),PL+60,PR-50),PT-14,THEME.gold,14);
  label(c,'∫₁ᵇ = '+fmt(It,4),(PL+PR)/2,PB+34,THEME.ink,16);
  // the bar: ∫₁ᵇ against the limit 1 ÷ (p − 1)
  const bx=640, bw=90, by0=470, by1=232, top=Math.max(r.conv?r.Lim:0,Ib(pw,r.B),1e-6)*1.15, BY=v=>by0-clamp(v/top,0,1.05)*(by0-by1);
  c.fillStyle=THEME.panel; rr(c,bx-30,by1-40,330,by0-by1+80,14); c.fill();
  c.fillStyle='#ab47bc'; c.fillRect(bx,BY(It),bw,by0-BY(It)); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,by1-10,bw,by0-by1+10);
  if(r.conv){ c.setLineDash([8,6]); c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(bx-12,BY(r.Lim)); c.lineTo(bx+bw+12,BY(r.Lim)); c.stroke(); c.setLineDash([]);
    label(c,'1 ÷ (p − 1) = '+fmt(r.Lim,4),bx+bw+95,BY(r.Lim),THEME.good,14); }
  else { const yy=by1-24+(fin?0:4*Math.sin(t*4)); c.fillStyle=THEME.force; c.beginPath(); c.moveTo(bx+bw/2,yy-14); c.lineTo(bx+bw/2-12,yy+4); c.lineTo(bx+bw/2+12,yy+4); c.closePath(); c.fill(); label(c,'→ ∞',bx+bw+70,by1+10,THEME.force,16); }
  label(c,fmt(It,4),bx+bw+70,clamp(BY(It)+(r.conv&&Math.abs(BY(It)-BY(r.Lim))<30?30:0),by1+40,by0-10),'#ab47bc',15);
  label(c,tx(r.conv?'c.conv':'c.dv'),bx+120,by0+26,r.conv?THEME.good:THEME.force,15);
  readout(c,['p = '+fmt(pw)+(r.conv?' > 1':' ≤ 1'),'b = 10:  '+fmt(Ib(pw,10),4),'b = 100:  '+fmt(Ib(pw,100),4),'b = 1000:  '+fmt(Ib(pw,1000),4),'b → ∞:  '+(r.conv?fmt(r.Lim,4):'∞')],600,10);
},
draw(c,W,H,p,r,t,ex){ if(r.imp) return this.drawImp(c,W,H,p,r,t);
  sky(c,W,H,THEME.sky,THEME.sky2); const F=fnOf(ex), fin=t>=999, ph=fin?1:(t%8)/8, k=r.k, b=r.b;
  const R=k*(F.F(b)-F.F(0)), xmax=b*1.25;
  let ymax=0, ymin=0; for(let i=0;i<=80;i++){ const y=k*F.f(xmax*i/80); ymax=Math.max(ymax,y); ymin=Math.min(ymin,y); }
  if(ymax-ymin<1e-9) ymax=1; ymax*=1.15;
  const PL=80, PR=560, PT=80, PB=460, X=x=>PL+x/xmax*(PR-PL), Y=y=>PB-(y-ymin)/(ymax-ymin)*(PB-PT);
  const nice=s=>{ const q=Math.pow(10,Math.floor(Math.log10(s))), m=s/q; return (m<=1?1:m<=2?2:m<=5?5:10)*q; }, sx=nice(xmax/5), sy=nice((ymax-ymin)/5);
  c.save(); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath();
  for(let gx=sx; gx<=xmax+1e-9; gx+=sx){ c.moveTo(X(gx),PT); c.lineTo(X(gx),PB); } for(let gy=Math.ceil(ymin/sy)*sy; gy<=ymax+1e-9; gy+=sy){ c.moveTo(PL,Y(gy)); c.lineTo(PR,Y(gy)); } c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top';
  for(let gx=0; gx<=xmax+1e-9; gx+=sx) c.fillText(fmt(gx),X(gx),PB+6);
  c.textAlign='right'; c.textBaseline='middle'; for(let gy=Math.ceil(ymin/sy)*sy; gy<=ymax+1e-9; gy+=sy) c.fillText(fmt(gy),PL-6,Y(gy));
  // the shaded area sweeps from 0 to b, with thin strips
  const xs=fin?b:b*clamp(ph/0.45,0,1), n=24;
  c.fillStyle=F.col; c.globalAlpha=0.35; c.beginPath(); c.moveTo(X(0),Y(0));
  for(let i=0;i<=60;i++){ const x=xs*i/60; c.lineTo(X(x),Y(k*F.f(x))); } c.lineTo(X(xs),Y(0)); c.closePath(); c.fill(); c.globalAlpha=1;
  c.strokeStyle=F.col; c.globalAlpha=0.6; c.lineWidth=1; c.beginPath(); for(let i=1;i<n;i++){ const x=b*i/n; if(x>xs) break; c.moveTo(X(x),Y(0)); c.lineTo(X(x),Y(k*F.f(x))); } c.stroke(); c.globalAlpha=1;
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(PL,Y(0)); c.lineTo(PR,Y(0)); c.moveTo(PL,PT); c.lineTo(PL,PB); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let i=0;i<=120;i++){ const x=xmax*i/120; i?c.lineTo(X(x),Y(k*F.f(x))):c.moveTo(X(x),Y(k*F.f(x))); } c.stroke();
  c.setLineDash([6,6]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(X(b),PT); c.lineTo(X(b),PB); c.stroke(); c.setLineDash([]);
  c.restore();
  label(c,F.v+' = '+fmt(b)+' '+exT(this,ex,'xu'),clamp(X(b),PL+60,PR-40),PT-14,THEME.gold,14);
  label(c,'f('+F.v+') = '+F.fs(fmt(k)),PL+130,PT-44,THEME.vel,16);
  label(c,'∫₀ = '+fmt(k*(F.F(xs)-F.F(0)))+' '+exT(this,ex,'ru'),(PL+PR)/2,PB-30,THEME.ink,16);
  label(c,exT(this,ex,'xl'),(PL+PR)/2+120,PB+34,THEME.muted,14);
  // the working, one line at a time
  const ns=fin?5:1+Math.min(4,Math.floor((t%8)/1.2));
  const lines=[tx('m.'+F.m)+':',...F.st.slice(0,Math.min(4,ns)),...(ns>=5?[F.fin(fmt(k),fmt(b)),'= '+fmt(R)+' '+exT(this,ex,'ru')]:[])];
  readout(c,lines,590,70);
  label(c,F.m==='p'?'∫u dv = uv − ∫v du':'u = g(x),  du = g′(x) dx',760,40,THEME.gold,15);
  const ic={metro:'🚇',tank:'🚰',plot:'🌾',work:'🏋️'}[ex.id]||'∫';
  c.save(); c.font='52px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,880,470+(fin?0:5*Math.sin(t*2))); c.restore();
  label(c,tx('c.'+ex.id),720,470,THEME.muted,15);
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex);
  if(r.imp){ const P=fmt(r.pw), one=Math.abs(r.pw-1)<1e-9;
    P0[0]={from:true,q:tx('q1.imp',{p:P,b:fmt(r.B)}),steps:[one?`∫₁ᵇ dx ÷ x = ln b = ln ${fmt(r.B)} = ${fmt(r.I,4)}`:`∫₁ᵇ x^(−${P}) dx = (b^(1 − ${P}) − 1) ÷ (1 − ${P}) = ${fmt(r.I,4)}`,
      r.conv?`b → ∞: b^(${fmt(1-r.pw)}) → 0 ⇒ 1 ÷ (${P} − 1) = ${fmt(r.Lim,4)}`:`b → ∞: ${one?'ln b':'b^('+fmt(1-r.pw)+')'} → ∞`],ans:fmt(r.I,4)+'; '+(r.conv?fmt(r.Lim,4):tx('adiv'))}; } const p8=pick([2,3,4]); const X=[{q:tx('qimp',{p:p8}),steps:[`∫₁ᵇ x^(−${p8}) dx = [x^(−${p8-1}) ÷ (−${p8-1})] = (1 − b^(−${p8-1})) ÷ ${p8-1}`,`b → ∞: b^(−${p8-1}) → 0`],ans:`1/${p8-1}`},{q:tx('qimp2'),steps:['∫₁ᵇ dx/x = ln b','b → ∞: ln b → ∞'],ans:tx('adiv')}]; return P0.concat(X); },
problems0(p,r,ex){ const F=fnOf(ex), R=r.k*(F.F(r.b)-F.F(0));
  const cur={from:true,q:tx('q1.'+ex.id,{f:F.fs(fmt(r.k)),b:fmt(r.b)}),steps:[F.st[0]+';  '+F.st[1],F.st[2]+' '+F.st[3],F.fin(fmt(r.k),fmt(r.b))+' = '+fmt(R)],ans:fmt(R)+' '+exT(this,ex,'ru')};
  // 2: substitution  ∫₀ᵃ 2x(x² + 1)ⁿ dx
  const a2=pick([1,2,3]), n2=pick([1,2,3]), v2=(Math.pow(a2*a2+1,n2+1)-1)/(n2+1);
  const q2={q:tx('q2',{e:`∫₀^${a2} 2x(x² + 1)${sup(n2)} dx`}),steps:['u = x² + 1,  du = 2x dx;  x: 0 → '+a2+'  ⇒  u: 1 → '+(a2*a2+1),`∫₁^${a2*a2+1} u${sup(n2)} du = [u${sup(n2+1)}/${n2+1}]₁^${a2*a2+1}`,`= (${a2*a2+1}${sup(n2+1)} − 1)/${n2+1} = ${fmt(v2)}`],ans:fmt(v2)};
  // 3: by parts  ∫₀ᵃ x·eˣ dx
  const a3=pick([1,2,3,4]), v3=(a3-1)*Math.exp(a3)+1;
  const q3={q:tx('q3',{e:`∫₀^${a3} x·eˣ dx`}),steps:['u = x,  dv = eˣ dx  ⇒  du = dx,  v = eˣ','∫x·eˣ dx = x·eˣ − eˣ = (x − 1)eˣ',`[(x − 1)eˣ]₀^${a3} = ${a3-1}e${sup(a3)} + 1 = ${fmt(v3)}`],ans:fmt(v3)};
  // 4: substitution with trig  ∫₀^(π/2) sinⁿx cos x dx = 1/(n + 1)
  const n4=pick([1,2,3,4,5]);
  const q4={q:tx('q4',{e:`∫₀^(π/2) sin${sup(n4)}x · cos x dx`}),steps:['u = sin x,  du = cos x dx;  x: 0 → π/2  ⇒  u: 0 → 1',`∫₀¹ u${sup(n4)} du = [u${sup(n4+1)}/${n4+1}]₀¹`],ans:`1/${n4+1} = ${fmt(1/(n4+1))}`};
  // 4 (every other seed): a special standard form, ∫ dx/(x² + a²) or ∫ dx/√(a² − x²)
  const a5=pick([1,2,3,4,5]), f5=pick([0,1,2]), S5=[[`∫₀^${a5} dx/(x² + ${a5*a5})`,`(1/${a5}) tan⁻¹(x/${a5})`,`(1/${a5}) × tan⁻¹(1) = π/${4*a5}`,Math.PI/(4*a5)],
    [`∫₀^${a5} dx/√(${a5*a5} − x²)`,`sin⁻¹(x/${a5})`,'sin⁻¹(1) − sin⁻¹(0) = π/2',Math.PI/2],[`∫₀^(${a5}√3) dx/(x² + ${a5*a5})`,`(1/${a5}) tan⁻¹(x/${a5})`,`(1/${a5}) × tan⁻¹(√3) = π/${3*a5}`,Math.PI/(3*a5)]][f5];
  const q5={q:tx('q5',{e:S5[0]}),steps:[tx('s5',{F:S5[1]}),S5[2]],ans:fmt(S5[3],4)};
  return [cur,q2,q3,pick([0,1])?q4:q5]; },
// "2t·e^(−t/20)", "100x/√(1 + x²)", "10 ln(1 + x)" → k (the number in front of t or x); "from 0 to 60", "10 minutes", "5 मिनट तक" → b
pickEx(x){ return Object.values(this.kw).some(o=>(o.impw||[]).some(w=>x.q.includes(w)))||/∞/.test(x.raw)?this.examples[0]:null; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/−/g,'-'), K=x.KW, after=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''), before=n=>raw.slice(0,n.at);
  if(x.has(q,K.impw||[])||/∞/.test(raw)){ setP('m',IM[1],tx('und.imp')); let pv=null, at=-1;
    const m1=raw.match(/1\s*\/\s*x\s*(?:\^\s*\(?\s*(\d+(?:\.\d+)?)|([²³]))/), m2=raw.match(/x\s*\^\s*\(?\s*-\s*(\d+(?:\.\d+)?)/), m3=raw.match(/\bp\s*=\s*(\d+(?:\.\d+)?)/), m4=raw.match(/1\s*\/\s*√\s*x/), m5=raw.match(/1\s*\/\s*x(?![\s]*[\^²³\d])/);
    if(m3){ pv=+m3[1]; at=m3.index+m3[0].lastIndexOf(m3[1]); } else if(m1){ pv=m1[1]?+m1[1]:m1[2]==='²'?2:3; at=m1.index+m1[0].length-1; } else if(m2){ pv=+m2[1]; at=m2.index+m2[0].length-1; } else if(m4) pv=0.5; else if(m5) pv=1;
    if(pv!=null) setP('pw',pv,'p = '+fmt(pv));
    const free=nums.filter(n=>n.kind!=='used'&&Math.abs(n.at-at)>2&&!(n.v===1)&&!/[\/^]\s*$/.test(before(n)));
    const bn=free.filter(n=>n.v>1).pop(); if(bn) setP('b',bn.v,'b = '+fmt(bn.v)); else setP('b',100,'b = 100');
    nums.forEach(n=>{ n.kind='used'; }); return; }
  if(isImp(x.p)&&x.has(q,K.pw||[])) setP('m',IM[0],tx('m.p'));
  nums.forEach(n=>{ if(/[\/^(+]\s*$/.test(before(n))||n.v===0||n.v===1&&/^\s*[+)]/.test(after(n))) n.kind='used'; });   // numbers inside the formula, and the lower limit 0
  const km=raw.match(/(\d+(?:\.\d+)?)\s*[·*]?\s*(?:[tx](?![a-z])|ln|log)/); if(km){ setP('k',+km[1]); nums.forEach(n=>{ if(n.v===+km[1]&&n.kind!=='used'&&raw.slice(n.at).startsWith(km[1])) n.kind='used'; }); }
  const free=nums.filter(n=>n.kind!=='used'), up=K.uw||[], post=K.ux||[];
  const hit=free.find(n=>up.some(w=>before(n).endsWith(w)||before(n).endsWith(w+' ')))||free.find(n=>post.some(w=>{ const a=after(n), i=a.indexOf(w); return i>=0&&i<14; }));
  const bn=hit||(km?free[free.length-1]:free[1]||null);
  if(bn){ setP('b',bn.v); bn.kind='used'; }
  if(!km&&free[0]&&free[0]!==bn){ setP('k',free[0].v); free[0].kind='used'; } },
tests:[
  ["en","integration by parts: metro train speed v = 2t·e^(−t/20) m/s, distance from 0 to 60 s","metro",{"k":2,"b":60}],
  ["en","integration by substitution: water flows into an overhead tank at 100t/(1 + t²) litres per minute, total in 10 minutes","tank",{"k":100,"b":10}],
  ["en","by parts: area of an irregular plot under the field boundary y = 10 ln(1 + x), from 0 to 20 m","plot",{"k":10,"b":20}],
  ["en","u-substitution: gym cable variable force 100x/√(1 + x²) N, work done from 0 to 3 m","work",{"k":100,"b":3}],
  ["es","integración por partes: metro con v = 3t·e^(−t/20), distancia de 0 a 40 s","metro",{"k":3,"b":40}],
  ["hi","प्रतिस्थापन द्वारा समाकलन: टंकी में पानी 80t/(1 + t²) लीटर प्रति मिनट, 5 मिनट तक","tank",{"k":80,"b":5}],
  ["te","భాగాలుగా సమాకలనం: పొలం సరిహద్దు y = 5 ln(1 + x), 0 నుండి 30 m వరకు","plot",{"k":5,"b":30}],
  ["ta","பிரதியிடல் தொகையீடு: உடற்பயிற்சி கேபிள் மாறும் விசை 50x/√(1 + x²), 0 முதல் 2 m வரை","work",{"k":50,"b":2}],
  ["kn","ಭಾಗಶಃ ಅನುಕಲನ: ಮೆಟ್ರೋ ರೈಲು ವೇಗ 2t·e^(−t/20), 0 ಇಂದ 50 s ವರೆಗೆ","metro",{"k":2,"b":50}],
  ["en","improper integral of 1/x^2 from 1 to infinity, b = 50","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":2,"b":50}],
  ["en","improper integral ∫ from 1 to ∞ of 1/x","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":1,"b":100}],
  ["es","integral impropia de 1/x^3 de 1 a infinito, hasta 20","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":3,"b":20}],
  ["hi","अनुचित समाकल: 1/x^2, 1 से ∞ तक","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":2,"b":100}],
  ["te","అనంత అవధి సమాకలనం: 1/x^1.5, 1 నుంచి 80 వరకు","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":1.5,"b":80}],
  ["ta","முறையற்ற தொகையீடு: p = 0.5, 1 முதல் 40 வரை","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":0.5,"b":40}],
  ["kn","ಅಸಮರ್ಪಕ ಅನುಕಲನ: 1/x^2, 1 ರಿಂದ 60","metro",{"m":"∫₁ᵇ dx ÷ xᵖ","pw":2,"b":60}]
],
i18n:{
 en:{
   "sw.imp1":"We find the area under the curve y = 1 ÷ x^{pw} from x = 1 to x = {B}. The curve gets lower and lower but never reaches 0.","sw.imp2":"An <b>improper integral</b> asks: if we keep going forever, does the area add up to a fixed number, or grow without end?","sw.sofar":"Area so far: <b>{I}</b>.","sw.impC":"Because the power {pw} is more than 1, the curve drops fast enough: the total heads for 1 ÷ ({pw} − 1) = <b>{L}</b>.","sw.impD":"Because the power {pw} is 1 or less, the curve drops too slowly: the area <b>grows forever</b>.","sw.tryImp":"Try it: set the power to exactly 1, then to 1.5, and compare what happens to the total.","sw.ex.metro":"A metro train's speed changes over time: speed = {f} m/s. How far does it go in the first {b} s?","sw.ex.tank":"Water flows into a tank at {f} L/min. How much fills in {b} min?","sw.ex.plot":"A field's curved edge has height {f} m at distance x along the road. What is its area up to {b} m?","sw.ex.work":"A gym cable pulls with force {f} N after x m. How much work (energy, in J) to pull it {b} m?","sw.parts":"The total is the <b>area under the graph</b> (an integral). The rule is tricky, so we use a trick: <b>integration by parts</b>, which splits a product into two easier pieces.","sw.subst":"The total is the <b>area under the graph</b> (an integral). The rule is tricky, so we use a trick: <b>substitution</b>, which renames the messy inside part as one letter u to make it simple.","sw.rule":"The trick gives the area rule F = {Fr}. Then total = {k} × (F at {b} − F at 0).","sw.total":"Total = {k} × ({Fb} − {F0}) = <b>{R} {ru}</b>.","sw.try":"Try it: move the end slider and watch the shaded area and the total grow.",
  "p.m":"what to show","p.pw":"p: power in 1 ÷ xᵖ","m.imp":"improper integral (b → ∞)","v.b1":"b < 1, so b = 1 is used","t1.imp":"Area under y = 1 ÷ x^{p} from 1 to b = {b}: ∫₁ᵇ = {I}. An improper integral asks what happens as b → ∞.","t2.imp.c":"p = {p} > 1: the area is (1 − b^({q})) ÷ ({p} − 1), and b^({q}) → 0, so it converges to 1 ÷ (p − 1) = {L}. Only {g} is still missing at b = {b}.","t2.imp.d":"p = {p} < 1: the area is (b^({q}) − 1) ÷ {q}, and b^({q}) grows without bound, so the integral diverges. At b = 1000 it is already {b2}.","t2.imp.1":"p = 1: ∫₁ᵇ dx ÷ x = ln b = {I}. ln b grows slowly but without bound (at b = 1000 it is {b2}), so the integral diverges.","t3.imp":"Ask: the curve gets closer and closer to 0 for every p, so why do some areas stay finite? (It must fall fast enough: faster than 1 ÷ x.)","t4.imp":"The same test works for series: Σ 1 ÷ nᵖ converges exactly when ∫₁^∞ dx ÷ xᵖ does, so p = 2 converges and p = 1 (the harmonic series) diverges.","q1.imp":"On the board: find ∫₁ᵇ dx ÷ x^{p} with b = {b}, then decide whether ∫₁^∞ dx ÷ x^{p} converges and give its value.","und.imp":"improper integral ∫₁^∞ dx ÷ xᵖ","c.conv":"converges","c.dv":"diverges",
  "timp":"Improper integrals: let the end go to infinity. ∫₁ᵇ dx/x² = 1 − 1/b = {v} (b = {b}) → 1 as b → ∞, so it converges; but ∫₁ᵇ dx/x = ln b = {w} grows without bound, so it diverges. In general ∫₁^∞ dx/xᵖ converges only for p > 1.","qimp":"Evaluate the improper integral ∫ from 1 to ∞ of dx/x^{p}.","qimp2":"Does ∫ from 1 to ∞ of dx/x converge?","adiv":"diverges",
  "name":"Integration Techniques (substitution, by parts)","fsub":"substitution undoes the chain rule; by parts undoes the product rule",
  "idea":"Many integrals are not in the table. Substitution renames the inside of a function (u = g(x)) so the integral becomes a simple one in u. By parts splits a product into u and dv, then swaps it for an easier integral: ∫u dv = uv − ∫v du.",
  "p.k":"coefficient k","p.b":"upper limit b",
  "ex.metro":"🚇 Metro train: distance from speed","ex.tank":"🚰 Overhead tank: water filled","ex.plot":"🌾 Area of an irregular field","ex.work":"🏋️ Gym cable: work by a variable force",
  "metro.xu":"s","metro.fu":"m/s","metro.ru":"m","metro.res":"distance","metro.xl":"time t (s)",
  "tank.xu":"min","tank.fu":"L/min","tank.ru":"L","tank.res":"water filled","tank.xl":"time t (min)",
  "plot.xu":"m","plot.fu":"m","plot.ru":"m²","plot.res":"area","plot.xl":"along the road x (m)",
  "work.xu":"m","work.fu":"N","work.ru":"J","work.res":"work done","work.xl":"pull x (m)",
  "m.p":"by parts","m.s":"substitution","v.meth":"method","v.f":"integrand","v.lim":"limits",
  "t1.metro":"Distance = ∫₀^{b} {f} dt = {R} m: the area under the speed graph. The train speeds up, peaks at t = 20 s and slows down.",
  "t1.tank":"Water = ∫₀^{b} {f} dt = {R} L: the flow rises, peaks after 1 minute, then falls as the tank fills.",
  "t1.plot":"Area = ∫₀^{b} {f} dx = {R} m²: the field is bounded by the road, the side x = {b} m and the curved boundary.",
  "t1.work":"Work = ∫₀^{b} {f} dx = {R} J: the force grows with the pull and levels off near {k} N.",
  "t2.p":"By parts: choose u to be the part that gets simpler when differentiated (t, x, ln) and dv the part that is easy to integrate.",
  "t2.s":"Substitution: spot the inside function u = 1 + t² (or 1 + x²); its derivative is already in the integrand, so du replaces it.",
  "t3.metro":"Ask: what if we chose u = e^(−t/20) and dv = t dt instead? Does the new integral get easier or harder?",
  "t3.tank":"Ask: why does the total keep growing slowly even though the flow rate falls? Is the tank ever full in this model?",
  "t3.plot":"Ask: ln(1 + x) has no product in it. What is the hidden second factor? (1 × ln(1 + x), with dv = dx.)",
  "t3.work":"Ask: for a big pull, √(1 + x²) ≈ x. What does that say about the work for every extra metre?",
  "t4.p":"Check any answer by differentiating it: the product rule must give back the integrand. Order of choice for u: ILATE (inverse, log, algebraic, trig, exponential).",
  "t4.s":"With limits, change them too: when t goes 0 → {b}, u goes 1 → 1 + {b}². Then you never have to switch back.",
  "q1.metro":"On the board: a metro train's speed is v = {f} m/s. Find the distance covered from t = 0 to t = {b} s.",
  "q1.tank":"On the board: water flows into a tank at {f} L/min. How much water enters from t = 0 to t = {b} min?",
  "q1.plot":"On the board: a field's boundary is y = {f} m. Find its area from x = 0 to x = {b} m.",
  "q1.work":"On the board: a cable force is F = {f} N. Find the work done pulling from x = 0 to x = {b} m.",
  "q2":"Use substitution: evaluate {e}.","q3":"Use integration by parts: evaluate {e}.","q4":"Use substitution: evaluate {e}.",
  "c.metro":"metro speed","c.tank":"tank inflow","c.plot":"field boundary","c.work":"cable force",
  "t5":"Standard forms (add + C): ∫xⁿ dx = xⁿ⁺¹/(n + 1), ∫dx/x = ln|x|, ∫eˣ dx = eˣ, ∫sin x dx = −cos x, ∫cos x dx = sin x, ∫dx/cos²x = tan x.","t6":"Special forms: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sin⁻¹(x/a), ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. With a = {a}: ∫ from 0 to {b} of dx/(x² + {a2}) = {v}.","q5":"Evaluate {e} using a standard form.",
  "s5":"standard form: the antiderivative is {F}"
 },
 es:{
   "sw.imp1":"Hallamos el área bajo la curva y = 1 ÷ x^{pw} desde x = 1 hasta x = {B}. La curva baja cada vez más pero nunca llega a 0.","sw.imp2":"Una <b>integral impropia</b> pregunta: si seguimos para siempre, ¿el área suma un número fijo o crece sin fin?","sw.sofar":"Área hasta ahora: <b>{I}</b>.","sw.impC":"Como la potencia {pw} es mayor que 1, la curva baja lo bastante rápido: el total tiende a 1 ÷ ({pw} − 1) = <b>{L}</b>.","sw.impD":"Como la potencia {pw} es 1 o menos, la curva baja demasiado despacio: el área <b>crece para siempre</b>.","sw.tryImp":"Pruébalo: pon la potencia exactamente en 1, luego en 1.5, y compara qué pasa con el total.","sw.ex.metro":"La velocidad de un tren de metro cambia con el tiempo: velocidad = {f} m/s. ¿Cuánto recorre en los primeros {b} s?","sw.ex.tank":"El agua entra en un depósito a {f} L/min. ¿Cuánto se llena en {b} min?","sw.ex.plot":"El borde curvo de un terreno tiene altura {f} m a una distancia x a lo largo de la carretera. ¿Cuál es su área hasta {b} m?","sw.ex.work":"Un cable de gimnasio tira con fuerza {f} N tras x m. ¿Cuánto trabajo (energía, en J) cuesta estirarlo {b} m?","sw.parts":"El total es el <b>área bajo la gráfica</b> (una integral). La regla es difícil, así que usamos un truco: la <b>integración por partes</b>, que divide un producto en dos partes más fáciles.","sw.subst":"El total es el <b>área bajo la gráfica</b> (una integral). La regla es difícil, así que usamos un truco: la <b>sustitución</b>, que llama a la parte interior complicada con una sola letra u para simplificarla.","sw.rule":"El truco da la regla del área F = {Fr}. Entonces total = {k} × (F en {b} − F en 0).","sw.total":"Total = {k} × ({Fb} − {F0}) = <b>{R} {ru}</b>.","sw.try":"Pruébalo: mueve el control del final y mira cómo crecen el área sombreada y el total.",
  "p.m":"qué mostrar","p.pw":"p: potencia en 1 ÷ xᵖ","m.imp":"integral impropia (b → ∞)","v.b1":"b < 1, se usa b = 1","t1.imp":"Área bajo y = 1 ÷ x^{p} de 1 a b = {b}: ∫₁ᵇ = {I}. Una integral impropia pregunta qué pasa cuando b → ∞.","t2.imp.c":"p = {p} > 1: el área es (1 − b^({q})) ÷ ({p} − 1) y b^({q}) → 0, así que converge a 1 ÷ (p − 1) = {L}. En b = {b} solo faltan {g}.","t2.imp.d":"p = {p} < 1: el área es (b^({q}) − 1) ÷ {q} y b^({q}) crece sin límite, así que la integral diverge. En b = 1000 ya vale {b2}.","t2.imp.1":"p = 1: ∫₁ᵇ dx ÷ x = ln b = {I}. ln b crece despacio pero sin límite (en b = 1000 vale {b2}), así que la integral diverge.","t3.imp":"Pregunta: la curva se acerca a 0 para todo p, ¿por qué algunas áreas son finitas? (Debe caer lo bastante rápido: más rápido que 1 ÷ x.)","t4.imp":"La misma prueba sirve para series: Σ 1 ÷ nᵖ converge justo cuando ∫₁^∞ dx ÷ xᵖ converge, así que p = 2 converge y p = 1 (la serie armónica) diverge.","q1.imp":"En la pizarra: halla ∫₁ᵇ dx ÷ x^{p} con b = {b} y decide si ∫₁^∞ dx ÷ x^{p} converge; da su valor.","und.imp":"integral impropia ∫₁^∞ dx ÷ xᵖ","c.conv":"converge","c.dv":"diverge",
  "timp":"Integrales impropias: deja que el extremo vaya al infinito. ∫₁ᵇ dx/x² = 1 − 1/b = {v} (b = {b}) → 1 cuando b → ∞, así que converge; pero ∫₁ᵇ dx/x = ln b = {w} crece sin límite, así que diverge. En general ∫₁^∞ dx/xᵖ converge solo si p > 1.","qimp":"Calcula la integral impropia ∫ de 1 a ∞ de dx/x^{p}.","qimp2":"¿Converge ∫ de 1 a ∞ de dx/x?","adiv":"diverge",
  "name":"Técnicas de integración (sustitución, por partes)","fsub":"la sustitución deshace la regla de la cadena; por partes deshace la regla del producto",
  "idea":"Muchas integrales no están en la tabla. La sustitución renombra el interior de una función (u = g(x)) para que la integral sea sencilla en u. Por partes separa un producto en u y dv, y lo cambia por una integral más fácil: ∫u dv = uv − ∫v du.",
  "p.k":"coeficiente k","p.b":"límite superior b",
  "ex.metro":"🚇 Tren de metro: distancia a partir de la velocidad","ex.tank":"🚰 Depósito elevado: agua llenada","ex.plot":"🌾 Área de un campo irregular","ex.work":"🏋️ Cable de gimnasio: trabajo de una fuerza variable",
  "metro.xu":"s","metro.fu":"m/s","metro.ru":"m","metro.res":"distancia","metro.xl":"tiempo t (s)",
  "tank.xu":"minutos","tank.fu":"L/minuto","tank.ru":"L","tank.res":"agua llenada","tank.xl":"tiempo t (min)",
  "plot.xu":"m","plot.fu":"m","plot.ru":"m²","plot.res":"área","plot.xl":"a lo largo del camino x (m)",
  "work.xu":"m","work.fu":"N","work.ru":"J","work.res":"trabajo","work.xl":"tirón x (m)",
  "m.p":"por partes","m.s":"sustitución","v.meth":"método","v.f":"integrando","v.lim":"límites",
  "t1.metro":"Distancia = ∫₀^{b} {f} dt = {R} m: el área bajo la gráfica de velocidad. El tren acelera, llega al máximo en t = 20 s y frena.",
  "t1.tank":"Agua = ∫₀^{b} {f} dt = {R} L: el caudal sube, llega al máximo al minuto y luego baja mientras el depósito se llena.",
  "t1.plot":"Área = ∫₀^{b} {f} dx = {R} m²: el campo está limitado por el camino, el lado x = {b} m y la linde curva.",
  "t1.work":"Trabajo = ∫₀^{b} {f} dx = {R} J: la fuerza crece con el tirón y se estabiliza cerca de {k} N.",
  "t2.p":"Por partes: elige como u la parte que se simplifica al derivar (t, x, ln) y como dv la parte fácil de integrar.",
  "t2.s":"Sustitución: busca la función interior u = 1 + t² (o 1 + x²); su derivada ya está en el integrando, así que du la reemplaza.",
  "t3.metro":"Pregunta: ¿y si eligiéramos u = e^(−t/20) y dv = t dt? ¿La nueva integral es más fácil o más difícil?",
  "t3.tank":"Pregunta: ¿por qué el total sigue creciendo despacio aunque el caudal baje? ¿Se llena alguna vez el depósito en este modelo?",
  "t3.plot":"Pregunta: ln(1 + x) no tiene ningún producto. ¿Cuál es el segundo factor escondido? (1 × ln(1 + x), con dv = dx.)",
  "t3.work":"Pregunta: para un tirón grande, √(1 + x²) ≈ x. ¿Qué dice eso del trabajo por cada metro extra?",
  "t4.p":"Comprueba cualquier respuesta derivándola: la regla del producto debe devolver el integrando. Orden para elegir u: ILATE (inversas, logaritmos, algebraicas, trigonométricas, exponenciales).",
  "t4.s":"Con límites, cámbialos también: cuando t va de 0 → {b}, u va de 1 → 1 + {b}². Así nunca hay que volver atrás.",
  "q1.metro":"En la pizarra: la velocidad de un metro es v = {f} m/s. Halla la distancia recorrida de t = 0 a t = {b} s.",
  "q1.tank":"En la pizarra: entra agua a un depósito a {f} L/min. ¿Cuánta agua entra de t = 0 a t = {b} min?",
  "q1.plot":"En la pizarra: la linde de un campo es y = {f} m. Halla su área de x = 0 a x = {b} m.",
  "q1.work":"En la pizarra: la fuerza de un cable es F = {f} N. Halla el trabajo al tirar de x = 0 a x = {b} m.",
  "q2":"Usa sustitución: calcula {e}.","q3":"Usa integración por partes: calcula {e}.","q4":"Usa sustitución: calcula {e}.",
  "c.metro":"velocidad del metro","c.tank":"entrada de agua","c.plot":"linde del campo","c.work":"fuerza del cable",
  "t5":"Formas estándar (suma + C): ∫xⁿ dx = xⁿ⁺¹/(n + 1), ∫dx/x = ln|x|, ∫eˣ dx = eˣ, ∫sen x dx = −cos x, ∫cos x dx = sen x, ∫dx/cos²x = tan x.","t6":"Formas especiales: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sen⁻¹(x/a), ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. Con a = {a}: ∫ de 0 a {b} de dx/(x² + {a2}) = {v}.","q5":"Calcula {e} con una forma estándar.",
  "s5":"forma estándar: la antiderivada es {F}"
 },
 hi:{
   "sw.imp1":"हम वक्र y = 1 ÷ x^{pw} के नीचे का क्षेत्रफल x = 1 से x = {B} तक निकालते हैं। वक्र नीचे और नीचे जाता है पर कभी 0 तक नहीं पहुँचता।","sw.imp2":"<b>अनुचित समाकल</b> पूछता है: अगर हम हमेशा चलते रहें, तो क्या क्षेत्रफल एक तय संख्या तक जुड़ता है, या बिना अंत बढ़ता है?","sw.sofar":"अब तक का क्षेत्रफल: <b>{I}</b>।","sw.impC":"क्योंकि घात {pw}, 1 से अधिक है, वक्र काफ़ी तेज़ी से गिरता है: कुल 1 ÷ ({pw} − 1) = <b>{L}</b> की ओर जाता है।","sw.impD":"क्योंकि घात {pw}, 1 या उससे कम है, वक्र बहुत धीरे गिरता है: क्षेत्रफल <b>हमेशा बढ़ता रहता है</b>।","sw.tryImp":"करके देखो: घात को ठीक 1 करो, फिर 1.5, और देखो कुल का क्या होता है।","sw.ex.metro":"मेट्रो ट्रेन की चाल समय के साथ बदलती है: चाल = {f} m/s। पहले {b} s में वह कितनी दूर जाती है?","sw.ex.tank":"टंकी में पानी {f} L/min की दर से आता है। {b} min में कितना भरता है?","sw.ex.plot":"एक खेत के घुमावदार किनारे की ऊँचाई सड़क के साथ दूरी x पर {f} m है। {b} m तक इसका क्षेत्रफल कितना है?","sw.ex.work":"जिम की केबल x m के बाद {f} N बल से खींचती है। इसे {b} m खींचने में कितना कार्य (ऊर्जा, J में) लगता है?","sw.parts":"कुल <b>ग्राफ़ के नीचे का क्षेत्रफल</b> (एक समाकल) है। नियम कठिन है, इसलिए हम एक तरकीब लगाते हैं: <b>खंडशः समाकलन</b>, जो एक गुणनफल को दो आसान टुकड़ों में बाँटता है।","sw.subst":"कुल <b>ग्राफ़ के नीचे का क्षेत्रफल</b> (एक समाकल) है। नियम कठिन है, इसलिए हम एक तरकीब लगाते हैं: <b>प्रतिस्थापन</b>, जो उलझे अंदरूनी भाग को एक अक्षर u नाम देकर सरल बनाता है।","sw.rule":"तरकीब से क्षेत्रफल नियम F = {Fr} मिलता है। फिर कुल = {k} × ({b} पर F − 0 पर F)।","sw.total":"कुल = {k} × ({Fb} − {F0}) = <b>{R} {ru}</b>।","sw.try":"करके देखो: अंत वाला स्लाइडर खिसकाओ और देखो छायांकित क्षेत्र और कुल बढ़ते हैं।",
  "p.m":"क्या दिखाएँ","p.pw":"p: 1 ÷ xᵖ में घात","m.imp":"अनुचित समाकल (b → ∞)","v.b1":"b < 1, इसलिए b = 1 लिया","t1.imp":"y = 1 ÷ x^{p} के नीचे 1 से b = {b} तक का क्षेत्रफल: ∫₁ᵇ = {I}। अनुचित समाकल पूछता है कि b → ∞ पर क्या होता है।","t2.imp.c":"p = {p} > 1: क्षेत्रफल (1 − b^({q})) ÷ ({p} − 1) है और b^({q}) → 0, इसलिए यह 1 ÷ (p − 1) = {L} पर अभिसरित होता है। b = {b} पर केवल {g} बाकी है।","t2.imp.d":"p = {p} < 1: क्षेत्रफल (b^({q}) − 1) ÷ {q} है और b^({q}) बिना सीमा बढ़ता है, इसलिए समाकल अपसरित होता है। b = 1000 पर यह {b2} हो चुका है।","t2.imp.1":"p = 1: ∫₁ᵇ dx ÷ x = ln b = {I}। ln b धीरे पर बिना सीमा बढ़ता है (b = 1000 पर {b2}), इसलिए समाकल अपसरित होता है।","t3.imp":"पूछें: हर p के लिए वक्र 0 के पास पहुँचता है, तो कुछ क्षेत्रफल सीमित क्यों रहते हैं? (उसे पर्याप्त तेज़ी से गिरना चाहिए: 1 ÷ x से तेज़।)","t4.imp":"यही परीक्षण श्रेणियों पर भी: Σ 1 ÷ nᵖ तभी अभिसारी है जब ∫₁^∞ dx ÷ xᵖ है, इसलिए p = 2 अभिसारी और p = 1 (हरात्मक श्रेणी) अपसारी।","q1.imp":"बोर्ड पर: b = {b} लेकर ∫₁ᵇ dx ÷ x^{p} ज्ञात करें, फिर बताएँ कि ∫₁^∞ dx ÷ x^{p} अभिसारी है या नहीं और उसका मान दें।","und.imp":"अनुचित समाकल ∫₁^∞ dx ÷ xᵖ","c.conv":"अभिसारी","c.dv":"अपसारी",
  "timp":"अनुचित समाकल: सीमा को अनंत तक जाने दें। ∫₁ᵇ dx/x² = 1 − 1/b = {v} (b = {b}) → b → ∞ पर 1, इसलिए अभिसारी; पर ∫₁ᵇ dx/x = ln b = {w} बिना सीमा बढ़ता है, इसलिए अपसारी। सामान्यतः ∫₁^∞ dx/xᵖ केवल p > 1 पर अभिसारी है।","qimp":"अनुचित समाकल ∫ 1 से ∞ तक dx/x^{p} का मान ज्ञात करें।","qimp2":"क्या ∫ 1 से ∞ तक dx/x अभिसारी है?","adiv":"अपसारी",
  "name":"समाकलन की विधियाँ (प्रतिस्थापन, खंडशः)","fsub":"प्रतिस्थापन शृंखला नियम को उलटता है; खंडशः समाकलन गुणनफल नियम को उलटता है",
  "idea":"कई समाकल सारणी में नहीं होते। प्रतिस्थापन फलन के भीतरी भाग को नया नाम देता है (u = g(x)) ताकि समाकल u में सरल हो जाए। खंडशः विधि गुणनफल को u और dv में बाँटकर आसान समाकल में बदलती है: ∫u dv = uv − ∫v du।",
  "p.k":"गुणांक k","p.b":"ऊपरी सीमा b",
  "ex.metro":"🚇 मेट्रो ट्रेन: चाल से दूरी","ex.tank":"🚰 छत की टंकी: भरा गया पानी","ex.plot":"🌾 अनियमित खेत का क्षेत्रफल","ex.work":"🏋️ जिम की केबल: परिवर्ती बल द्वारा कार्य",
  "metro.xu":"s","metro.fu":"m/s","metro.ru":"m","metro.res":"दूरी","metro.xl":"समय t (s)",
  "tank.xu":"मिनट","tank.fu":"L/मिनट","tank.ru":"L","tank.res":"भरा पानी","tank.xl":"समय t (मिनट)",
  "plot.xu":"m","plot.fu":"m","plot.ru":"m²","plot.res":"क्षेत्रफल","plot.xl":"सड़क के साथ x (m)",
  "work.xu":"m","work.fu":"N","work.ru":"J","work.res":"किया गया कार्य","work.xl":"खिंचाव x (m)",
  "m.p":"खंडशः","m.s":"प्रतिस्थापन","v.meth":"विधि","v.f":"समाकल्य","v.lim":"सीमाएँ",
  "t1.metro":"दूरी = ∫₀^{b} {f} dt = {R} m: चाल ग्राफ़ के नीचे का क्षेत्रफल। ट्रेन तेज़ होती है, t = 20 s पर अधिकतम, फिर धीमी होती है।",
  "t1.tank":"पानी = ∫₀^{b} {f} dt = {R} L: प्रवाह बढ़ता है, 1 मिनट पर अधिकतम, फिर टंकी भरने के साथ घटता है।",
  "t1.plot":"क्षेत्रफल = ∫₀^{b} {f} dx = {R} m²: खेत सड़क, भुजा x = {b} m और वक्र सीमा से घिरा है।",
  "t1.work":"कार्य = ∫₀^{b} {f} dx = {R} J: बल खिंचाव के साथ बढ़ता है और {k} N के पास स्थिर हो जाता है।",
  "t2.p":"खंडशः: u उस भाग को चुनिए जो अवकलन से सरल हो (t, x, ln) और dv उस भाग को जिसका समाकलन आसान हो।",
  "t2.s":"प्रतिस्थापन: भीतरी फलन u = 1 + t² (या 1 + x²) पहचानिए; इसका अवकलज पहले से समाकल्य में है, इसलिए du उसकी जगह ले लेता है।",
  "t3.metro":"पूछिए: यदि हम u = e^(−t/20) और dv = t dt चुनें तो? नया समाकल आसान होगा या कठिन?",
  "t3.tank":"पूछिए: प्रवाह घटने पर भी कुल पानी धीरे-धीरे क्यों बढ़ता रहता है? क्या इस मॉडल में टंकी कभी पूरी भरती है?",
  "t3.plot":"पूछिए: ln(1 + x) में कोई गुणनफल नहीं है। छिपा हुआ दूसरा गुणनखंड क्या है? (1 × ln(1 + x), dv = dx के साथ।)",
  "t3.work":"पूछिए: बड़े खिंचाव पर √(1 + x²) ≈ x। इससे हर अतिरिक्त मीटर के कार्य के बारे में क्या पता चलता है?",
  "t4.p":"किसी भी उत्तर को अवकलन करके जाँचिए: गुणनफल नियम से समाकल्य वापस मिलना चाहिए। u चुनने का क्रम: प्रतिलोम, लघुगणक, बीजीय, त्रिकोणमितीय, चरघातांकी।",
  "t4.s":"सीमाएँ हों तो उन्हें भी बदलिए: जब t, 0 → {b} चलता है, u, 1 → 1 + {b}² चलता है। तब वापस बदलने की ज़रूरत नहीं।",
  "q1.metro":"बोर्ड पर: मेट्रो ट्रेन की चाल v = {f} m/s है। t = 0 से t = {b} s तक तय दूरी ज्ञात कीजिए।",
  "q1.tank":"बोर्ड पर: टंकी में {f} L/मिनट की दर से पानी आता है। t = 0 से t = {b} मिनट तक कितना पानी आता है?",
  "q1.plot":"बोर्ड पर: खेत की सीमा y = {f} m है। x = 0 से x = {b} m तक इसका क्षेत्रफल ज्ञात कीजिए।",
  "q1.work":"बोर्ड पर: केबल का बल F = {f} N है। x = 0 से x = {b} m तक खींचने में किया गया कार्य ज्ञात कीजिए।",
  "q2":"प्रतिस्थापन से मान निकालिए: {e}।","q3":"खंडशः समाकलन से मान निकालिए: {e}।","q4":"प्रतिस्थापन से मान निकालिए: {e}।",
  "c.metro":"मेट्रो की चाल","c.tank":"टंकी में प्रवाह","c.plot":"खेत की सीमा","c.work":"केबल का बल",
  "t5":"मानक रूप (+ C जोड़िए): ∫xⁿ dx = xⁿ⁺¹/(n + 1), ∫dx/x = ln|x|, ∫eˣ dx = eˣ, ∫sin x dx = −cos x, ∫cos x dx = sin x, ∫dx/cos²x = tan x।","t6":"विशेष रूप: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sin⁻¹(x/a), ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|। a = {a} लेकर: 0 से {b} तक ∫ dx/(x² + {a2}) = {v}।","q5":"मानक रूप से {e} का मान ज्ञात कीजिए।",
  "s5":"मानक रूप: प्रति-अवकलज {F} है"
 },
 te:{
   "sw.imp1":"వక్రం y = 1 ÷ x^{pw} కింది వైశాల్యాన్ని x = 1 నుంచి x = {B} వరకు కనుగొందాం. వక్రం కిందికి, ఇంకా కిందికి వెళ్తుంది కానీ ఎప్పుడూ 0 చేరదు.","sw.imp2":"<b>అపసవ్య సమాకలనం</b> అడుగుతుంది: ఎప్పటికీ కొనసాగితే, వైశాల్యం ఒక స్థిర సంఖ్యకు చేరుతుందా, లేక అంతులేకుండా పెరుగుతుందా?","sw.sofar":"ఇప్పటివరకు వైశాల్యం: <b>{I}</b>.","sw.impC":"ఘాతం {pw}, 1 కంటే ఎక్కువ కాబట్టి, వక్రం తగినంత వేగంగా దిగుతుంది: మొత్తం 1 ÷ ({pw} − 1) = <b>{L}</b> వైపు వెళ్తుంది.","sw.impD":"ఘాతం {pw}, 1 లేదా అంతకంటే తక్కువ కాబట్టి, వక్రం చాలా నెమ్మదిగా దిగుతుంది: వైశాల్యం <b>ఎప్పటికీ పెరుగుతుంది</b>.","sw.tryImp":"ప్రయత్నించు: ఘాతాన్ని సరిగ్గా 1 కి, తర్వాత 1.5 కి పెట్టి, మొత్తానికి ఏమవుతుందో పోల్చు.","sw.ex.metro":"మెట్రో రైలు వేగం కాలంతో మారుతుంది: వేగం = {f} m/s. మొదటి {b} s లో అది ఎంత దూరం వెళ్తుంది?","sw.ex.tank":"ట్యాంకులోకి నీరు {f} L/min రేటుతో వస్తుంది. {b} min లో ఎంత నిండుతుంది?","sw.ex.plot":"ఒక పొలం వంపు అంచు ఎత్తు రోడ్డు వెంట దూరం x వద్ద {f} m. {b} m వరకు దాని వైశాల్యం ఎంత?","sw.ex.work":"జిమ్ కేబుల్ x m తర్వాత {f} N బలంతో లాగుతుంది. దాన్ని {b} m లాగడానికి ఎంత పని (శక్తి, J లో) కావాలి?","sw.parts":"మొత్తం అంటే <b>గ్రాఫ్ కింది వైశాల్యం</b> (ఒక సమాకలనం). నియమం కష్టం, కాబట్టి ఒక ఉపాయం వాడతాం: <b>భాగాలుగా సమాకలనం</b>, ఇది ఒక లబ్ధాన్ని రెండు సులభమైన ముక్కలుగా విడదీస్తుంది.","sw.subst":"మొత్తం అంటే <b>గ్రాఫ్ కింది వైశాల్యం</b> (ఒక సమాకలనం). నియమం కష్టం, కాబట్టి ఒక ఉపాయం వాడతాం: <b>ప్రతిక్షేపణ</b>, ఇది చిక్కుగా ఉన్న లోపలి భాగానికి u అనే ఒక అక్షరం పేరు పెట్టి సులభం చేస్తుంది.","sw.rule":"ఉపాయం వైశాల్య నియమం F = {Fr} ఇస్తుంది. తర్వాత మొత్తం = {k} × ({b} వద్ద F − 0 వద్ద F).","sw.total":"మొత్తం = {k} × ({Fb} − {F0}) = <b>{R} {ru}</b>.","sw.try":"ప్రయత్నించు: చివరి స్లైడర్‌ను కదిలించి, షేడ్ చేసిన వైశాల్యం, మొత్తం పెరగడం చూడు.",
  "p.m":"ఏమి చూపాలి","p.pw":"p: 1 ÷ xᵖ లో ఘాతం","m.imp":"అనంత అవధి సమాకలనం (b → ∞)","v.b1":"b < 1, కాబట్టి b = 1 తీసుకున్నాం","t1.imp":"y = 1 ÷ x^{p} కింద 1 నుంచి b = {b} వరకు వైశాల్యం: ∫₁ᵇ = {I}. b → ∞ అయినప్పుడు ఏమవుతుందో అనంత అవధి సమాకలనం అడుగుతుంది.","t2.imp.c":"p = {p} > 1: వైశాల్యం (1 − b^({q})) ÷ ({p} − 1), b^({q}) → 0, కాబట్టి ఇది 1 ÷ (p − 1) = {L} కి అభిసరిస్తుంది. b = {b} వద్ద ఇంకా {g} మాత్రమే మిగిలింది.","t2.imp.d":"p = {p} < 1: వైశాల్యం (b^({q}) − 1) ÷ {q}, b^({q}) హద్దు లేకుండా పెరుగుతుంది, కాబట్టి సమాకలనం అపసరిస్తుంది. b = 1000 వద్దే ఇది {b2}.","t2.imp.1":"p = 1: ∫₁ᵇ dx ÷ x = ln b = {I}. ln b నెమ్మదిగా కానీ హద్దు లేకుండా పెరుగుతుంది (b = 1000 వద్ద {b2}), కాబట్టి సమాకలనం అపసరిస్తుంది.","t3.imp":"అడగండి: ప్రతి p కీ వక్రం 0 కి దగ్గరవుతుంది, మరి కొన్ని వైశాల్యాలు పరిమితంగా ఎందుకు ఉంటాయి? (అది తగినంత వేగంగా తగ్గాలి: 1 ÷ x కంటే వేగంగా.)","t4.imp":"ఇదే పరీక్ష శ్రేణులకూ: ∫₁^∞ dx ÷ xᵖ అభిసరిస్తేనే Σ 1 ÷ nᵖ అభిసరిస్తుంది, కాబట్టి p = 2 అభిసారి, p = 1 (హరాత్మక శ్రేణి) అపసారి.","q1.imp":"బోర్డుపై: b = {b} తో ∫₁ᵇ dx ÷ x^{p} కనుగొని, ∫₁^∞ dx ÷ x^{p} అభిసరిస్తుందో లేదో చెప్పి దాని విలువ ఇవ్వండి.","und.imp":"అనంత అవధి సమాకలనం ∫₁^∞ dx ÷ xᵖ","c.conv":"అభిసారి","c.dv":"అపసారి",
  "timp":"అనుచిత సమాకలనాలు: అంచును అనంతానికి పంపండి. ∫₁ᵇ dx/x² = 1 − 1/b = {v} (b = {b}) → b → ∞ అయితే 1, కాబట్టి అభిసరిస్తుంది; కానీ ∫₁ᵇ dx/x = ln b = {w} హద్దు లేకుండా పెరుగుతుంది, కాబట్టి అపసరిస్తుంది. సాధారణంగా ∫₁^∞ dx/xᵖ, p > 1 అయితేనే అభిసరిస్తుంది.","qimp":"అనుచిత సమాకలనం ∫ 1 నుంచి ∞ వరకు dx/x^{p} విలువ కనుగొనండి.","qimp2":"∫ 1 నుంచి ∞ వరకు dx/x అభిసరిస్తుందా?","adiv":"అపసరిస్తుంది",
  "name":"సమాకలన పద్ధతులు (ప్రతిక్షేపణ, భాగాలుగా)","fsub":"ప్రతిక్షేపణ గొలుసు నియమాన్ని తిప్పుతుంది; భాగాలుగా సమాకలనం లబ్ధ నియమాన్ని తిప్పుతుంది",
  "idea":"చాలా సమాకలనాలు పట్టికలో ఉండవు. ప్రతిక్షేపణ ప్రమేయం లోపలి భాగానికి కొత్త పేరు ఇస్తుంది (u = g(x)), అప్పుడు సమాకలనం u లో సులభమవుతుంది. భాగాలుగా పద్ధతి లబ్ధాన్ని u, dv గా విడదీసి సులభమైన సమాకలనంగా మారుస్తుంది: ∫u dv = uv − ∫v du.",
  "p.k":"గుణకం k","p.b":"ఎగువ అవధి b",
  "ex.metro":"🚇 మెట్రో రైలు: వేగం నుండి దూరం","ex.tank":"🚰 పైకప్పు ట్యాంకు: నింపిన నీరు","ex.plot":"🌾 క్రమరహిత పొలం వైశాల్యం","ex.work":"🏋️ జిమ్ కేబుల్: చర బలం చేసిన పని",
  "metro.xu":"s","metro.fu":"m/s","metro.ru":"m","metro.res":"దూరం","metro.xl":"కాలం t (s)",
  "tank.xu":"నిమి","tank.fu":"L/నిమి","tank.ru":"L","tank.res":"నింపిన నీరు","tank.xl":"కాలం t (నిమి)",
  "plot.xu":"m","plot.fu":"m","plot.ru":"m²","plot.res":"వైశాల్యం","plot.xl":"రోడ్డు వెంబడి x (m)",
  "work.xu":"m","work.fu":"N","work.ru":"J","work.res":"చేసిన పని","work.xl":"లాగుడు x (m)",
  "m.p":"భాగాలుగా","m.s":"ప్రతిక్షేపణ","v.meth":"పద్ధతి","v.f":"సమాకల్యం","v.lim":"అవధులు",
  "t1.metro":"దూరం = ∫₀^{b} {f} dt = {R} m: వేగ గ్రాఫ్ కింది వైశాల్యం. రైలు వేగం పెరిగి, t = 20 s వద్ద గరిష్ఠమై, తర్వాత తగ్గుతుంది.",
  "t1.tank":"నీరు = ∫₀^{b} {f} dt = {R} L: ప్రవాహం పెరిగి, 1 నిమిషం వద్ద గరిష్ఠమై, ట్యాంకు నిండుతున్న కొద్దీ తగ్గుతుంది.",
  "t1.plot":"వైశాల్యం = ∫₀^{b} {f} dx = {R} m²: పొలం రోడ్డు, భుజం x = {b} m, వంపు సరిహద్దులతో చుట్టబడి ఉంది.",
  "t1.work":"పని = ∫₀^{b} {f} dx = {R} J: బలం లాగుడుతో పెరిగి {k} N దగ్గర స్థిరపడుతుంది.",
  "t2.p":"భాగాలుగా: అవకలనంతో సులభమయ్యే భాగాన్ని (t, x, ln) u గా, సమాకలనం సులభమైన భాగాన్ని dv గా ఎంచుకోండి.",
  "t2.s":"ప్రతిక్షేపణ: లోపలి ప్రమేయం u = 1 + t² (లేదా 1 + x²) గుర్తించండి; దాని అవకలజం సమాకల్యంలోనే ఉంది, కాబట్టి du దాని స్థానాన్ని తీసుకుంటుంది.",
  "t3.metro":"అడగండి: u = e^(−t/20), dv = t dt గా ఎంచుకుంటే? కొత్త సమాకలనం సులభమా కష్టమా?",
  "t3.tank":"అడగండి: ప్రవాహం తగ్గుతున్నా మొత్తం నీరు నెమ్మదిగా ఎందుకు పెరుగుతూనే ఉంటుంది? ఈ నమూనాలో ట్యాంకు ఎప్పుడైనా నిండుతుందా?",
  "t3.plot":"అడగండి: ln(1 + x) లో లబ్ధం లేదు. దాగి ఉన్న రెండో కారణాంకం ఏది? (1 × ln(1 + x), dv = dx తో.)",
  "t3.work":"అడగండి: పెద్ద లాగుడుకు √(1 + x²) ≈ x. ప్రతి అదనపు మీటరు పని గురించి ఇది ఏమి చెబుతుంది?",
  "t4.p":"ఏ జవాబునైనా అవకలనం చేసి సరిచూడండి: లబ్ధ నియమం సమాకల్యాన్ని తిరిగి ఇవ్వాలి. u ఎంపిక క్రమం: విలోమ, సంవర్గమాన, బీజీయ, త్రికోణమితీయ, ఘాతీయ.",
  "t4.s":"అవధులు ఉంటే వాటినీ మార్చండి: t, 0 → {b} వెళ్తే u, 1 → 1 + {b}² వెళ్తుంది. అప్పుడు తిరిగి మార్చాల్సిన పని లేదు.",
  "q1.metro":"బోర్డుపై: మెట్రో రైలు వేగం v = {f} m/s. t = 0 నుండి t = {b} s వరకు ప్రయాణించిన దూరం కనుగొనండి.",
  "q1.tank":"బోర్డుపై: ట్యాంకులోకి {f} L/నిమి రేటుతో నీరు వస్తుంది. t = 0 నుండి t = {b} నిమి వరకు ఎంత నీరు వస్తుంది?",
  "q1.plot":"బోర్డుపై: పొలం సరిహద్దు y = {f} m. x = 0 నుండి x = {b} m వరకు దాని వైశాల్యం కనుగొనండి.",
  "q1.work":"బోర్డుపై: కేబుల్ బలం F = {f} N. x = 0 నుండి x = {b} m వరకు లాగడానికి చేసిన పని కనుగొనండి.",
  "q2":"ప్రతిక్షేపణతో విలువ కనుగొనండి: {e}.","q3":"భాగాలుగా సమాకలనంతో విలువ కనుగొనండి: {e}.","q4":"ప్రతిక్షేపణతో విలువ కనుగొనండి: {e}.",
  "c.metro":"మెట్రో వేగం","c.tank":"ట్యాంకు ప్రవాహం","c.plot":"పొలం సరిహద్దు","c.work":"కేబుల్ బలం",
  "t5":"ప్రామాణిక రూపాలు (+ C కలపండి): ∫xⁿ dx = xⁿ⁺¹/(n + 1), ∫dx/x = ln|x|, ∫eˣ dx = eˣ, ∫sin x dx = −cos x, ∫cos x dx = sin x, ∫dx/cos²x = tan x.","t6":"ప్రత్యేక రూపాలు: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sin⁻¹(x/a), ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. a = {a} తో: 0 నుండి {b} వరకు ∫ dx/(x² + {a2}) = {v}.","q5":"ప్రామాణిక రూపంతో {e} విలువ కనుగొనండి.",
  "s5":"ప్రామాణిక రూపం: ప్రతి-అవకలజం {F}"
 },
 ta:{
   "sw.imp1":"வளைவு y = 1 ÷ x^{pw} இன் கீழ் உள்ள பரப்பை x = 1 முதல் x = {B} வரை காண்போம். வளைவு கீழே கீழே செல்கிறது, ஆனால் ஒருபோதும் 0 ஐ அடைவதில்லை.","sw.imp2":"<b>முறையற்ற தொகையீடு</b> கேட்கிறது: என்றென்றும் தொடர்ந்தால், பரப்பு ஒரு நிலையான எண்ணாகக் கூடுமா, அல்லது முடிவின்றி வளருமா?","sw.sofar":"இதுவரை பரப்பு: <b>{I}</b>.","sw.impC":"அடுக்கு {pw}, 1 ஐ விட அதிகம் என்பதால், வளைவு போதுமான வேகத்தில் இறங்குகிறது: மொத்தம் 1 ÷ ({pw} − 1) = <b>{L}</b> நோக்கிச் செல்கிறது.","sw.impD":"அடுக்கு {pw}, 1 அல்லது அதற்குக் குறைவு என்பதால், வளைவு மிக மெதுவாக இறங்குகிறது: பரப்பு <b>என்றென்றும் வளர்கிறது</b>.","sw.tryImp":"முயன்று பார்: அடுக்கைச் சரியாக 1 ஆக, பிறகு 1.5 ஆக வைத்து, மொத்தத்துக்கு என்ன ஆகிறது என்று ஒப்பிடு.","sw.ex.metro":"ஒரு மெட்ரோ ரயிலின் வேகம் நேரத்தோடு மாறுகிறது: வேகம் = {f} m/s. முதல் {b} s இல் அது எவ்வளவு தூரம் செல்கிறது?","sw.ex.tank":"ஒரு தொட்டியில் நீர் {f} L/min வீதத்தில் வருகிறது. {b} min இல் எவ்வளவு நிரம்பும்?","sw.ex.plot":"ஒரு நிலத்தின் வளைந்த விளிம்பின் உயரம் சாலை வழியே தொலைவு x இல் {f} m. {b} m வரை அதன் பரப்பு என்ன?","sw.ex.work":"ஒரு உடற்பயிற்சிக் கம்பி x m க்குப் பிறகு {f} N விசையுடன் இழுக்கிறது. அதை {b} m இழுக்க எவ்வளவு வேலை (ஆற்றல், J இல்) தேவை?","sw.parts":"மொத்தம் என்பது <b>வரைபடத்தின் கீழ் உள்ள பரப்பு</b> (ஒரு தொகையீடு). விதி கடினமானது, எனவே ஒரு உத்தியைப் பயன்படுத்துகிறோம்: <b>பகுதித் தொகையீடு</b>, இது ஒரு பெருக்கலை இரண்டு எளிய துண்டுகளாகப் பிரிக்கிறது.","sw.subst":"மொத்தம் என்பது <b>வரைபடத்தின் கீழ் உள்ள பரப்பு</b> (ஒரு தொகையீடு). விதி கடினமானது, எனவே ஒரு உத்தியைப் பயன்படுத்துகிறோம்: <b>பிரதியிடல்</b>, இது சிக்கலான உள் பகுதிக்கு u என்ற ஒரே எழுத்தைப் பெயராக்கி எளிதாக்குகிறது.","sw.rule":"உத்தி பரப்பு விதி F = {Fr} ஐத் தருகிறது. பிறகு மொத்தம் = {k} × ({b} இல் F − 0 இல் F).","sw.total":"மொத்தம் = {k} × ({Fb} − {F0}) = <b>{R} {ru}</b>.","sw.try":"முயன்று பார்: இறுதி நகர்த்தியை நகர்த்தி, நிழலிட்ட பரப்பும் மொத்தமும் வளர்வதைப் பார்.",
  "p.m":"எதைக் காட்டுவது","p.pw":"p: 1 ÷ xᵖ இல் அடுக்கு","m.imp":"முறையற்ற தொகையீடு (b → ∞)","v.b1":"b < 1, எனவே b = 1 எடுக்கப்பட்டது","t1.imp":"y = 1 ÷ x^{p} இன் கீழ் 1 முதல் b = {b} வரை பரப்பு: ∫₁ᵇ = {I}. b → ∞ ஆகும்போது என்ன ஆகும் என்று முறையற்ற தொகையீடு கேட்கிறது.","t2.imp.c":"p = {p} > 1: பரப்பு (1 − b^({q})) ÷ ({p} − 1), b^({q}) → 0, எனவே இது 1 ÷ (p − 1) = {L} க்கு ஒருங்குகிறது. b = {b} இல் இன்னும் {g} மட்டுமே குறைவு.","t2.imp.d":"p = {p} < 1: பரப்பு (b^({q}) − 1) ÷ {q}, b^({q}) வரம்பின்றி வளர்கிறது, எனவே தொகையீடு விரிகிறது. b = 1000 இலேயே இது {b2}.","t2.imp.1":"p = 1: ∫₁ᵇ dx ÷ x = ln b = {I}. ln b மெதுவாக ஆனால் வரம்பின்றி வளர்கிறது (b = 1000 இல் {b2}), எனவே தொகையீடு விரிகிறது.","t3.imp":"கேளுங்கள்: ஒவ்வொரு p க்கும் வளைவரை 0 ஐ நெருங்குகிறது, பின் சில பரப்புகள் ஏன் முடிவுள்ளவை? (அது போதுமான வேகத்தில் இறங்க வேண்டும்: 1 ÷ x ஐ விட வேகமாக.)","t4.imp":"இதே சோதனை தொடர்களுக்கும்: ∫₁^∞ dx ÷ xᵖ ஒருங்கினால் மட்டுமே Σ 1 ÷ nᵖ ஒருங்கும், எனவே p = 2 ஒருங்கும், p = 1 (இசைத் தொடர்) விரியும்.","q1.imp":"பலகையில்: b = {b} எனக் கொண்டு ∫₁ᵇ dx ÷ x^{p} காண்க, பின் ∫₁^∞ dx ÷ x^{p} ஒருங்குமா எனக் கூறி அதன் மதிப்பைத் தருக.","und.imp":"முறையற்ற தொகையீடு ∫₁^∞ dx ÷ xᵖ","c.conv":"ஒருங்கும்","c.dv":"விரியும்",
  "timp":"முறையற்ற தொகையீடுகள்: முனையை முடிவிலிக்குச் செல்லவிடுக. ∫₁ᵇ dx/x² = 1 − 1/b = {v} (b = {b}) → b → ∞ ஆகும்போது 1, எனவே ஒருங்குகிறது; ஆனால் ∫₁ᵇ dx/x = ln b = {w} எல்லையின்றி வளர்கிறது, எனவே விரிகிறது. பொதுவாக ∫₁^∞ dx/xᵖ, p > 1 எனில் மட்டுமே ஒருங்கும்.","qimp":"முறையற்ற தொகையீடு ∫ 1 முதல் ∞ வரை dx/x^{p} இன் மதிப்பு காண்க.","qimp2":"∫ 1 முதல் ∞ வரை dx/x ஒருங்குமா?","adiv":"விரிகிறது",
  "name":"தொகையிடல் முறைகள் (பிரதியிடல், பகுதிகளாக)","fsub":"பிரதியிடல் சங்கிலி விதியைத் திருப்புகிறது; பகுதிகளாகத் தொகையிடல் பெருக்கல் விதியைத் திருப்புகிறது",
  "idea":"பல தொகையீடுகள் அட்டவணையில் இல்லை. பிரதியிடல் சார்பின் உள்பகுதிக்குப் புதிய பெயர் தருகிறது (u = g(x)), அப்போது தொகையீடு u-இல் எளிதாகிறது. பகுதிகளாக முறை பெருக்கலை u, dv எனப் பிரித்து எளிய தொகையீடாக மாற்றுகிறது: ∫u dv = uv − ∫v du.",
  "p.k":"கெழு k","p.b":"மேல் எல்லை b",
  "ex.metro":"🚇 மெட்ரோ ரயில்: வேகத்திலிருந்து தூரம்","ex.tank":"🚰 மேல்நிலைத் தொட்டி: நிரம்பிய நீர்","ex.plot":"🌾 ஒழுங்கற்ற வயலின் பரப்பு","ex.work":"🏋️ உடற்பயிற்சி கேபிள்: மாறும் விசையின் வேலை",
  "metro.xu":"s","metro.fu":"m/s","metro.ru":"m","metro.res":"தூரம்","metro.xl":"நேரம் t (s)",
  "tank.xu":"நிமி","tank.fu":"L/நிமி","tank.ru":"L","tank.res":"நிரம்பிய நீர்","tank.xl":"நேரம் t (நிமி)",
  "plot.xu":"m","plot.fu":"m","plot.ru":"m²","plot.res":"பரப்பு","plot.xl":"சாலை வழியே x (m)",
  "work.xu":"m","work.fu":"N","work.ru":"J","work.res":"செய்த வேலை","work.xl":"இழுப்பு x (m)",
  "m.p":"பகுதிகளாக","m.s":"பிரதியிடல்","v.meth":"முறை","v.f":"தொகைச் சார்பு","v.lim":"எல்லைகள்",
  "t1.metro":"தூரம் = ∫₀^{b} {f} dt = {R} m: வேக வரைபடத்தின் கீழ் உள்ள பரப்பு. ரயில் வேகமெடுத்து, t = 20 s-இல் உச்சமடைந்து, பின் மெதுவாகிறது.",
  "t1.tank":"நீர் = ∫₀^{b} {f} dt = {R} L: ஓட்டம் கூடி, 1 நிமிடத்தில் உச்சமடைந்து, தொட்டி நிரம்ப நிரம்பக் குறைகிறது.",
  "t1.plot":"பரப்பு = ∫₀^{b} {f} dx = {R} m²: வயல் சாலை, பக்கம் x = {b} m, வளைந்த எல்லை ஆகியவற்றால் சூழப்பட்டுள்ளது.",
  "t1.work":"வேலை = ∫₀^{b} {f} dx = {R} J: விசை இழுப்புடன் கூடி {k} N அருகில் நிலைபெறுகிறது.",
  "t2.p":"பகுதிகளாக: வகையிட்டால் எளிதாகும் பகுதியை (t, x, ln) u எனவும், தொகையிட எளிய பகுதியை dv எனவும் தேர்ந்தெடுங்கள்.",
  "t2.s":"பிரதியிடல்: உள் சார்பு u = 1 + t² (அல்லது 1 + x²) ஐக் கண்டறியுங்கள்; அதன் வகைக்கெழு ஏற்கனவே தொகைச் சார்பில் உள்ளது, எனவே du அதன் இடத்தைப் பெறுகிறது.",
  "t3.metro":"கேளுங்கள்: u = e^(−t/20), dv = t dt எனத் தேர்ந்தால்? புதிய தொகையீடு எளிதா கடினமா?",
  "t3.tank":"கேளுங்கள்: ஓட்டம் குறைந்தாலும் மொத்த நீர் ஏன் மெதுவாகக் கூடிக்கொண்டே இருக்கிறது? இந்த மாதிரியில் தொட்டி எப்போதாவது நிரம்புமா?",
  "t3.plot":"கேளுங்கள்: ln(1 + x)-இல் பெருக்கல் இல்லை. மறைந்துள்ள இரண்டாம் காரணி எது? (1 × ln(1 + x), dv = dx உடன்.)",
  "t3.work":"கேளுங்கள்: பெரிய இழுப்புக்கு √(1 + x²) ≈ x. ஒவ்வொரு கூடுதல் மீட்டர் வேலை பற்றி இது என்ன சொல்கிறது?",
  "t4.p":"எந்த விடையையும் வகையிட்டுச் சரிபாருங்கள்: பெருக்கல் விதி தொகைச் சார்பைத் திரும்பத் தர வேண்டும். u தேர்வு வரிசை: நேர்மாறு, மடக்கை, இயற்கணிதம், திரிகோணமிதி, அடுக்கு.",
  "t4.s":"எல்லைகள் இருந்தால் அவற்றையும் மாற்றுங்கள்: t, 0 → {b} செல்லும்போது u, 1 → 1 + {b}² செல்கிறது. பின் திரும்ப மாற்றத் தேவையில்லை.",
  "q1.metro":"பலகையில்: மெட்ரோ ரயிலின் வேகம் v = {f} m/s. t = 0 முதல் t = {b} s வரை கடந்த தூரம் காண்க.",
  "q1.tank":"பலகையில்: தொட்டியில் {f} L/நிமி வீதத்தில் நீர் வருகிறது. t = 0 முதல் t = {b} நிமி வரை எவ்வளவு நீர் வரும்?",
  "q1.plot":"பலகையில்: வயலின் எல்லை y = {f} m. x = 0 முதல் x = {b} m வரை அதன் பரப்பு காண்க.",
  "q1.work":"பலகையில்: கேபிள் விசை F = {f} N. x = 0 முதல் x = {b} m வரை இழுக்கச் செய்த வேலை காண்க.",
  "q2":"பிரதியிடல் மூலம் மதிப்பு காண்க: {e}.","q3":"பகுதிகளாகத் தொகையிட்டு மதிப்பு காண்க: {e}.","q4":"பிரதியிடல் மூலம் மதிப்பு காண்க: {e}.",
  "c.metro":"மெட்ரோ வேகம்","c.tank":"தொட்டி ஓட்டம்","c.plot":"வயல் எல்லை","c.work":"கேபிள் விசை",
  "t5":"திட்ட வடிவங்கள் (+ C சேர்க்க): ∫xⁿ dx = xⁿ⁺¹/(n + 1), ∫dx/x = ln|x|, ∫eˣ dx = eˣ, ∫sin x dx = −cos x, ∫cos x dx = sin x, ∫dx/cos²x = tan x.","t6":"சிறப்பு வடிவங்கள்: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sin⁻¹(x/a), ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. a = {a} எனில்: 0 முதல் {b} வரை ∫ dx/(x² + {a2}) = {v}.","q5":"திட்ட வடிவத்தைப் பயன்படுத்தி {e} ஐ மதிப்பிடுக.",
  "s5":"திட்ட வடிவம்: எதிர்வகைக்கெழு {F}"
 },
 kn:{
   "sw.imp1":"ವಕ್ರ y = 1 ÷ x^{pw} ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣವನ್ನು x = 1 ರಿಂದ x = {B} ವರೆಗೆ ಕಂಡುಹಿಡಿಯೋಣ. ವಕ್ರ ಕೆಳಗೆ ಕೆಳಗೆ ಹೋಗುತ್ತದೆ ಆದರೆ ಎಂದಿಗೂ 0 ತಲುಪುವುದಿಲ್ಲ.","sw.imp2":"<b>ಅನುಚಿತ ಅನುಕಲ</b> ಕೇಳುತ್ತದೆ: ಎಂದೆಂದಿಗೂ ಮುಂದುವರಿದರೆ, ವಿಸ್ತೀರ್ಣ ಒಂದು ನಿಗದಿತ ಸಂಖ್ಯೆಗೆ ಕೂಡುತ್ತದೆಯೇ, ಅಥವಾ ಕೊನೆಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತದೆಯೇ?","sw.sofar":"ಇಲ್ಲಿಯವರೆಗಿನ ವಿಸ್ತೀರ್ಣ: <b>{I}</b>.","sw.impC":"ಘಾತ {pw}, 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಆದ್ದರಿಂದ, ವಕ್ರ ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ಇಳಿಯುತ್ತದೆ: ಮೊತ್ತ 1 ÷ ({pw} − 1) = <b>{L}</b> ಕಡೆಗೆ ಹೋಗುತ್ತದೆ.","sw.impD":"ಘಾತ {pw}, 1 ಅಥವಾ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಆದ್ದರಿಂದ, ವಕ್ರ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಇಳಿಯುತ್ತದೆ: ವಿಸ್ತೀರ್ಣ <b>ಎಂದೆಂದಿಗೂ ಬೆಳೆಯುತ್ತದೆ</b>.","sw.tryImp":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತವನ್ನು ನಿಖರವಾಗಿ 1, ನಂತರ 1.5 ಮಾಡಿ, ಮೊತ್ತಕ್ಕೆ ಏನಾಗುತ್ತದೆ ಎಂದು ಹೋಲಿಸಿ.","sw.ex.metro":"ಮೆಟ್ರೋ ರೈಲಿನ ವೇಗ ಕಾಲದೊಂದಿಗೆ ಬದಲಾಗುತ್ತದೆ: ವೇಗ = {f} m/s. ಮೊದಲ {b} s ನಲ್ಲಿ ಅದು ಎಷ್ಟು ದೂರ ಹೋಗುತ್ತದೆ?","sw.ex.tank":"ಟ್ಯಾಂಕ್‌ಗೆ ನೀರು {f} L/min ದರದಲ್ಲಿ ಬರುತ್ತದೆ. {b} min ನಲ್ಲಿ ಎಷ್ಟು ತುಂಬುತ್ತದೆ?","sw.ex.plot":"ಒಂದು ಹೊಲದ ಬಾಗಿದ ಅಂಚಿನ ಎತ್ತರ ರಸ್ತೆಯ ಉದ್ದಕ್ಕೂ ದೂರ x ನಲ್ಲಿ {f} m. {b} m ವರೆಗೆ ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?","sw.ex.work":"ಜಿಮ್ ಕೇಬಲ್ x m ನಂತರ {f} N ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ. ಅದನ್ನು {b} m ಎಳೆಯಲು ಎಷ್ಟು ಕೆಲಸ (ಶಕ್ತಿ, J ನಲ್ಲಿ) ಬೇಕು?","sw.parts":"ಮೊತ್ತ ಎಂದರೆ <b>ಗ್ರಾಫ್‌ನ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ</b> (ಒಂದು ಅನುಕಲ). ನಿಯಮ ಕಷ್ಟ, ಆದ್ದರಿಂದ ಒಂದು ಉಪಾಯ ಬಳಸುತ್ತೇವೆ: <b>ಭಾಗಶಃ ಅನುಕಲನ</b>, ಇದು ಗುಣಲಬ್ಧವನ್ನು ಎರಡು ಸುಲಭ ತುಂಡುಗಳಾಗಿ ವಿಭಜಿಸುತ್ತದೆ.","sw.subst":"ಮೊತ್ತ ಎಂದರೆ <b>ಗ್ರಾಫ್‌ನ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ</b> (ಒಂದು ಅನುಕಲ). ನಿಯಮ ಕಷ್ಟ, ಆದ್ದರಿಂದ ಒಂದು ಉಪಾಯ ಬಳಸುತ್ತೇವೆ: <b>ಆದೇಶ</b>, ಇದು ಗೊಂದಲದ ಒಳಭಾಗಕ್ಕೆ u ಎಂಬ ಒಂದೇ ಅಕ್ಷರದ ಹೆಸರು ಕೊಟ್ಟು ಸರಳಗೊಳಿಸುತ್ತದೆ.","sw.rule":"ಉಪಾಯ ವಿಸ್ತೀರ್ಣ ನಿಯಮ F = {Fr} ಕೊಡುತ್ತದೆ. ನಂತರ ಮೊತ್ತ = {k} × ({b} ನಲ್ಲಿ F − 0 ನಲ್ಲಿ F).","sw.total":"ಮೊತ್ತ = {k} × ({Fb} − {F0}) = <b>{R} {ru}</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕೊನೆಯ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ನೆರಳಿನ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಮೊತ್ತ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.pw":"p: 1 ÷ xᵖ ನಲ್ಲಿ ಘಾತ","m.imp":"ಅಸಮರ್ಪಕ ಅನುಕಲನ (b → ∞)","v.b1":"b < 1, ಆದ್ದರಿಂದ b = 1 ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ","t1.imp":"y = 1 ÷ x^{p} ಕೆಳಗೆ 1 ರಿಂದ b = {b} ರವರೆಗಿನ ವಿಸ್ತೀರ್ಣ: ∫₁ᵇ = {I}. b → ∞ ಆದಾಗ ಏನಾಗುತ್ತದೆ ಎಂದು ಅಸಮರ್ಪಕ ಅನುಕಲನ ಕೇಳುತ್ತದೆ.","t2.imp.c":"p = {p} > 1: ವಿಸ್ತೀರ್ಣ (1 − b^({q})) ÷ ({p} − 1), b^({q}) → 0, ಆದ್ದರಿಂದ ಇದು 1 ÷ (p − 1) = {L} ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ. b = {b} ನಲ್ಲಿ ಇನ್ನೂ {g} ಮಾತ್ರ ಬಾಕಿ.","t2.imp.d":"p = {p} < 1: ವಿಸ್ತೀರ್ಣ (b^({q}) − 1) ÷ {q}, b^({q}) ಮಿತಿಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅನುಕಲನ ಅಪಸರಿಸುತ್ತದೆ. b = 1000 ನಲ್ಲೇ ಇದು {b2}.","t2.imp.1":"p = 1: ∫₁ᵇ dx ÷ x = ln b = {I}. ln b ನಿಧಾನವಾಗಿ ಆದರೆ ಮಿತಿಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತದೆ (b = 1000 ನಲ್ಲಿ {b2}), ಆದ್ದರಿಂದ ಅನುಕಲನ ಅಪಸರಿಸುತ್ತದೆ.","t3.imp":"ಕೇಳಿ: ಪ್ರತಿ p ಗೂ ವಕ್ರರೇಖೆ 0 ಸಮೀಪಿಸುತ್ತದೆ, ಹಾಗಾದರೆ ಕೆಲವು ವಿಸ್ತೀರ್ಣಗಳು ಏಕೆ ಪರಿಮಿತ? (ಅದು ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ಇಳಿಯಬೇಕು: 1 ÷ x ಗಿಂತ ವೇಗವಾಗಿ.)","t4.imp":"ಇದೇ ಪರೀಕ್ಷೆ ಶ್ರೇಣಿಗಳಿಗೂ: ∫₁^∞ dx ÷ xᵖ ಅಭಿಸರಿಸಿದಾಗ ಮಾತ್ರ Σ 1 ÷ nᵖ ಅಭಿಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ p = 2 ಅಭಿಸಾರಿ, p = 1 (ಹರಾತ್ಮಕ ಶ್ರೇಣಿ) ಅಪಸಾರಿ.","q1.imp":"ಫಲಕದಲ್ಲಿ: b = {b} ಎಂದು ∫₁ᵇ dx ÷ x^{p} ಕಂಡುಹಿಡಿದು, ∫₁^∞ dx ÷ x^{p} ಅಭಿಸರಿಸುತ್ತದೆಯೇ ಎಂದು ತಿಳಿಸಿ ಅದರ ಬೆಲೆ ನೀಡಿ.","und.imp":"ಅಸಮರ್ಪಕ ಅನುಕಲನ ∫₁^∞ dx ÷ xᵖ","c.conv":"ಅಭಿಸಾರಿ","c.dv":"ಅಪಸಾರಿ",
  "timp":"ಅನುಚಿತ ಅನುಕಲನಗಳು: ತುದಿಯನ್ನು ಅನಂತಕ್ಕೆ ಕಳುಹಿಸಿ. ∫₁ᵇ dx/x² = 1 − 1/b = {v} (b = {b}) → b → ∞ ಆದಾಗ 1, ಆದ್ದರಿಂದ ಅಭಿಸರಿಸುತ್ತದೆ; ಆದರೆ ∫₁ᵇ dx/x = ln b = {w} ಮಿತಿಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಪಸರಿಸುತ್ತದೆ. ಸಾಮಾನ್ಯವಾಗಿ ∫₁^∞ dx/xᵖ, p > 1 ಆದಾಗ ಮಾತ್ರ ಅಭಿಸರಿಸುತ್ತದೆ.","qimp":"ಅನುಚಿತ ಅನುಕಲನ ∫ 1 ರಿಂದ ∞ ವರೆಗೆ dx/x^{p} ನ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.","qimp2":"∫ 1 ರಿಂದ ∞ ವರೆಗೆ dx/x ಅಭಿಸರಿಸುತ್ತದೆಯೇ?","adiv":"ಅಪಸರಿಸುತ್ತದೆ",
  "name":"ಅನುಕಲನ ವಿಧಾನಗಳು (ಆದೇಶ, ಭಾಗಶಃ)","fsub":"ಆದೇಶ ವಿಧಾನ ಸರಪಳಿ ನಿಯಮವನ್ನು ತಿರುಗಿಸುತ್ತದೆ; ಭಾಗಶಃ ಅನುಕಲನ ಗುಣಲಬ್ಧ ನಿಯಮವನ್ನು ತಿರುಗಿಸುತ್ತದೆ",
  "idea":"ಅನೇಕ ಅನುಕಲನಗಳು ಕೋಷ್ಟಕದಲ್ಲಿಲ್ಲ. ಆದೇಶ ವಿಧಾನ ಉತ್ಪನ್ನದ ಒಳಭಾಗಕ್ಕೆ ಹೊಸ ಹೆಸರು ಕೊಡುತ್ತದೆ (u = g(x)), ಆಗ ಅನುಕಲನ u ನಲ್ಲಿ ಸರಳವಾಗುತ್ತದೆ. ಭಾಗಶಃ ವಿಧಾನ ಗುಣಲಬ್ಧವನ್ನು u, dv ಎಂದು ವಿಭಜಿಸಿ ಸುಲಭ ಅನುಕಲನವಾಗಿಸುತ್ತದೆ: ∫u dv = uv − ∫v du.",
  "p.k":"ಗುಣಾಂಕ k","p.b":"ಮೇಲಿನ ಮಿತಿ b",
  "ex.metro":"🚇 ಮೆಟ್ರೋ ರೈಲು: ವೇಗದಿಂದ ದೂರ","ex.tank":"🚰 ಮೇಲಿನ ತೊಟ್ಟಿ: ತುಂಬಿದ ನೀರು","ex.plot":"🌾 ಅನಿಯಮಿತ ಹೊಲದ ವಿಸ್ತೀರ್ಣ","ex.work":"🏋️ ಜಿಮ್ ಕೇಬಲ್: ಬದಲಾಗುವ ಬಲದ ಕೆಲಸ",
  "metro.xu":"s","metro.fu":"m/s","metro.ru":"m","metro.res":"ದೂರ","metro.xl":"ಕಾಲ t (s)",
  "tank.xu":"ನಿಮಿ","tank.fu":"L/ನಿಮಿ","tank.ru":"L","tank.res":"ತುಂಬಿದ ನೀರು","tank.xl":"ಕಾಲ t (ನಿಮಿ)",
  "plot.xu":"m","plot.fu":"m","plot.ru":"m²","plot.res":"ವಿಸ್ತೀರ್ಣ","plot.xl":"ರಸ್ತೆಯ ಉದ್ದಕ್ಕೂ x (m)",
  "work.xu":"m","work.fu":"N","work.ru":"J","work.res":"ಮಾಡಿದ ಕೆಲಸ","work.xl":"ಎಳೆತ x (m)",
  "m.p":"ಭಾಗಶಃ","m.s":"ಆದೇಶ","v.meth":"ವಿಧಾನ","v.f":"ಅನುಕಲ್ಯ","v.lim":"ಮಿತಿಗಳು",
  "t1.metro":"ದೂರ = ∫₀^{b} {f} dt = {R} m: ವೇಗ ನಕ್ಷೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ. ರೈಲು ವೇಗ ಹೆಚ್ಚಿಸಿ, t = 20 s ನಲ್ಲಿ ಗರಿಷ್ಠ, ನಂತರ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "t1.tank":"ನೀರು = ∫₀^{b} {f} dt = {R} L: ಹರಿವು ಹೆಚ್ಚಿ, 1 ನಿಮಿಷದಲ್ಲಿ ಗರಿಷ್ಠವಾಗಿ, ತೊಟ್ಟಿ ತುಂಬಿದಂತೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t1.plot":"ವಿಸ್ತೀರ್ಣ = ∫₀^{b} {f} dx = {R} m²: ಹೊಲವು ರಸ್ತೆ, ಬದಿ x = {b} m ಮತ್ತು ಬಾಗಿದ ಗಡಿಯಿಂದ ಸುತ್ತುವರಿದಿದೆ.",
  "t1.work":"ಕೆಲಸ = ∫₀^{b} {f} dx = {R} J: ಬಲವು ಎಳೆತದೊಂದಿಗೆ ಹೆಚ್ಚಿ {k} N ಬಳಿ ಸ್ಥಿರವಾಗುತ್ತದೆ.",
  "t2.p":"ಭಾಗಶಃ: ಅವಕಲನದಿಂದ ಸರಳವಾಗುವ ಭಾಗವನ್ನು (t, x, ln) u ಆಗಿ, ಅನುಕಲನ ಸುಲಭವಾದ ಭಾಗವನ್ನು dv ಆಗಿ ಆರಿಸಿ.",
  "t2.s":"ಆದೇಶ: ಒಳಗಿನ ಉತ್ಪನ್ನ u = 1 + t² (ಅಥವಾ 1 + x²) ಗುರುತಿಸಿ; ಅದರ ಅವಕಲಜ ಈಗಾಗಲೇ ಅನುಕಲ್ಯದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ du ಅದರ ಸ್ಥಾನ ಪಡೆಯುತ್ತದೆ.",
  "t3.metro":"ಕೇಳಿ: u = e^(−t/20), dv = t dt ಎಂದು ಆರಿಸಿದರೆ? ಹೊಸ ಅನುಕಲನ ಸುಲಭವೇ ಕಠಿಣವೇ?",
  "t3.tank":"ಕೇಳಿ: ಹರಿವು ಕಡಿಮೆಯಾದರೂ ಒಟ್ಟು ನೀರು ನಿಧಾನವಾಗಿ ಏಕೆ ಹೆಚ್ಚುತ್ತಲೇ ಇರುತ್ತದೆ? ಈ ಮಾದರಿಯಲ್ಲಿ ತೊಟ್ಟಿ ಎಂದಾದರೂ ತುಂಬುತ್ತದೆಯೇ?",
  "t3.plot":"ಕೇಳಿ: ln(1 + x) ನಲ್ಲಿ ಗುಣಲಬ್ಧವಿಲ್ಲ. ಅಡಗಿರುವ ಎರಡನೇ ಅಪವರ್ತನ ಯಾವುದು? (1 × ln(1 + x), dv = dx ಜೊತೆ.)",
  "t3.work":"ಕೇಳಿ: ದೊಡ್ಡ ಎಳೆತಕ್ಕೆ √(1 + x²) ≈ x. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಮೀಟರಿನ ಕೆಲಸದ ಬಗ್ಗೆ ಇದು ಏನು ಹೇಳುತ್ತದೆ?",
  "t4.p":"ಯಾವುದೇ ಉತ್ತರವನ್ನು ಅವಕಲಿಸಿ ಪರಿಶೀಲಿಸಿ: ಗುಣಲಬ್ಧ ನಿಯಮ ಅನುಕಲ್ಯವನ್ನು ಮರಳಿ ಕೊಡಬೇಕು. u ಆಯ್ಕೆಯ ಕ್ರಮ: ವಿಲೋಮ, ಲಘುಗಣಕ, ಬೀಜೀಯ, ತ್ರಿಕೋನಮಿತೀಯ, ಘಾತೀಯ.",
  "t4.s":"ಮಿತಿಗಳಿದ್ದರೆ ಅವನ್ನೂ ಬದಲಿಸಿ: t, 0 → {b} ಹೋದಾಗ u, 1 → 1 + {b}² ಹೋಗುತ್ತದೆ. ಆಗ ಮತ್ತೆ ಬದಲಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.",
  "q1.metro":"ಫಲಕದಲ್ಲಿ: ಮೆಟ್ರೋ ರೈಲಿನ ವೇಗ v = {f} m/s. t = 0 ಇಂದ t = {b} s ವರೆಗೆ ಕ್ರಮಿಸಿದ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.tank":"ಫಲಕದಲ್ಲಿ: ತೊಟ್ಟಿಗೆ {f} L/ನಿಮಿ ದರದಲ್ಲಿ ನೀರು ಬರುತ್ತದೆ. t = 0 ಇಂದ t = {b} ನಿಮಿ ವರೆಗೆ ಎಷ್ಟು ನೀರು ಬರುತ್ತದೆ?",
  "q1.plot":"ಫಲಕದಲ್ಲಿ: ಹೊಲದ ಗಡಿ y = {f} m. x = 0 ಇಂದ x = {b} m ವರೆಗೆ ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.work":"ಫಲಕದಲ್ಲಿ: ಕೇಬಲ್ ಬಲ F = {f} N. x = 0 ಇಂದ x = {b} m ವರೆಗೆ ಎಳೆಯಲು ಮಾಡಿದ ಕೆಲಸ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಆದೇಶ ವಿಧಾನದಿಂದ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ: {e}.","q3":"ಭಾಗಶಃ ಅನುಕಲನದಿಂದ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ: {e}.","q4":"ಆದೇಶ ವಿಧಾನದಿಂದ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ: {e}.",
  "c.metro":"ಮೆಟ್ರೋ ವೇಗ","c.tank":"ತೊಟ್ಟಿಯ ಹರಿವು","c.plot":"ಹೊಲದ ಗಡಿ","c.work":"ಕೇಬಲ್ ಬಲ",
  "t5":"ಪ್ರಮಾಣಿತ ರೂಪಗಳು (+ C ಸೇರಿಸಿ): ∫xⁿ dx = xⁿ⁺¹/(n + 1), ∫dx/x = ln|x|, ∫eˣ dx = eˣ, ∫sin x dx = −cos x, ∫cos x dx = sin x, ∫dx/cos²x = tan x.","t6":"ವಿಶೇಷ ರೂಪಗಳು: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a), ∫dx/√(a² − x²) = sin⁻¹(x/a), ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. a = {a} ಆದಾಗ: 0 ಇಂದ {b} ವರೆಗೆ ∫ dx/(x² + {a2}) = {v}.","q5":"ಪ್ರಮಾಣಿತ ರೂಪ ಬಳಸಿ {e} ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ಪ್ರಮಾಣಿತ ರೂಪ: ಪ್ರತಿ-ಅವಕಲಜ {F}"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; pw = route boost; uw = "up to" words before b, ux = words after b (read by parse)
kw:{
  en:{impw:["improper integral","improper"],law:["integration by parts","integration by substitution","u-substitution","by parts","integration technique"],
    ex:{metro:["metro"],tank:["overhead tank","water tank","inflow"],plot:["irregular plot","irregular field","field boundary"],work:["gym cable","cable machine","variable force"]},
    param:{b:["limit"]},
    pw:["by parts","u-substitution"],uw:["to","for","in","until","up to","upto"],ux:["minutes","seconds"]},
  es:{impw:["integral impropia","impropia"],law:["integración por partes","por partes","integración por sustitución","cambio de variable"],
    ex:{metro:["metro"],tank:["depósito elevado","tanque de agua","depósito"],plot:["campo irregular","parcela irregular","linde"],work:["cable del gimnasio","fuerza variable"]},
    param:{b:["límite"]},
    pw:["por partes"],uw:["a","hasta","durante","en"],ux:["minutos","segundos"]},
  hi:{impw:["अनुचित समाकल","विषम समाकल"],law:["खंडशः समाकलन","खंडशः","प्रतिस्थापन द्वारा समाकलन","प्रतिस्थापन से समाकलन"],
    ex:{metro:["मेट्रो"],tank:["टंकी"],plot:["अनियमित खेत","खेत की सीमा"],work:["जिम","परिवर्ती बल"]},
    param:{b:["ऊपरी सीमा"]},
    pw:["खंडशः"],uw:["से"],ux:["तक"]},
  te:{impw:["అనంత అవధి సమాకల","అపక్రమ సమాకల"],law:["భాగాలుగా సమాకలన","ప్రతిక్షేపణ సమాకలన","ప్రతిక్షేపణ పద్ధతిలో సమాకలన"],
    ex:{metro:["మెట్రో"],tank:["ట్యాంకు","నీటి ట్యాంక్"],plot:["క్రమరహిత పొల","పొలం సరిహద్దు"],work:["జిమ్","చర బలం"]},
    param:{b:["ఎగువ అవధి"]},
    pw:["భాగాలుగా సమాకలన"],uw:["నుండి"],ux:["వరకు"]},
  ta:{impw:["முறையற்ற தொகையீடு","முறையற்ற"],law:["பகுதிகளாகத் தொகையிடல்","பகுதித் தொகையிடல்","பிரதியிடல் தொகையீடு","பிரதியிடல் முறை தொகையீடு"],
    ex:{metro:["மெட்ரோ"],tank:["தொட்டி"],plot:["ஒழுங்கற்ற வயல்","வயல் எல்லை"],work:["உடற்பயிற்சி கேபிள்","மாறும் விசை"]},
    param:{b:["மேல் எல்லை"]},
    pw:["பகுதிகளாகத் தொகையி"],uw:["முதல்"],ux:["வரை"]},
  kn:{impw:["ಅಸಮರ್ಪಕ ಅನುಕಲನ","ಅಸಮರ್ಪಕ"],law:["ಭಾಗಶಃ ಅನುಕಲನ","ಆದೇಶ ವಿಧಾನದ ಅನುಕಲನ","ಆದೇಶದಿಂದ ಅನುಕಲನ"],
    ex:{metro:["ಮೆಟ್ರೋ"],tank:["ತೊಟ್ಟಿ","ನೀರಿನ ಟ್ಯಾಂಕ್"],plot:["ಅನಿಯಮಿತ ಹೊಲ","ಹೊಲದ ಗಡಿ"],work:["ಜಿಮ್","ಬದಲಾಗುವ ಬಲ"]},
    param:{b:["ಮೇಲಿನ ಮಿತಿ"]},
    pw:["ಭಾಗಶಃ ಅನುಕಲನ"],uw:["ಇಂದ"],ux:["ವರೆಗೆ"]}
}
});
})(window.TB);
