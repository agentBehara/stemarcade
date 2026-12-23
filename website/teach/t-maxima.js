// Maxima & Minima (Optimisation) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='maxima', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const G=9.8, PI=Math.PI;
const U={box:['cm','cm','cm³'],fence:['m','m','m²'],can:['mL','cm','cm²'],ball:['m/s','s','m'],tank:['cm','h','cm']};
// each example: f(x), f′(x), allowed x, best x, and whether the best is a maximum
const M={
  box:{f:(k,x)=>x*(k-2*x)**2, d:(k,x)=>(k-2*x)*(k-6*x), lo:()=>0, hi:k=>k/2, best:k=>k/6, max:true},
  fence:{f:(k,x)=>x*(k-2*x), d:(k,x)=>k-4*x, lo:()=>0, hi:k=>k/2, best:k=>k/4, max:true},
  can:{f:(k,x)=>2*PI*x*x+2*k/x, d:(k,x)=>4*PI*x-2*k/(x*x), lo:()=>0, hi:()=>Infinity, best:k=>Math.cbrt(k/(2*PI)), max:false},
  ball:{f:(k,x)=>k*x-G*x*x/2, d:(k,x)=>k-G*x, lo:()=>0, hi:k=>2*k/G, best:k=>k/G, max:true},
  // tank: h(t) = L₀ + t³ − 9t² + 24t on the closed interval [0, 6]: local max at 2, local min at 4, but the ends win
  tank:{f:(k,x)=>k+x*x*x-9*x*x+24*x, d:(k,x)=>3*(x-2)*(x-4), lo:()=>0, hi:()=>6, best:()=>6, max:true}
};
// second derivatives f″(x), for the second-derivative test
// mode 2 swaps the example for a cubic on a closed interval (a water tank over 6 hours)
const MODE=['f′ = 0','x³: [0, 6]','f′, f″: x³ − 6x² + 9x + 1'], TANK={id:'tank',set:{k:50,x:3}}, EX=(r,ex)=>r.tank?TANK:ex;
const D2={box:(k,x)=>24*x-8*k, fence:()=>-4, can:(k,x)=>4*PI+4*k/(x*x*x), ball:()=>-G, tank:(k,x)=>6*x-18};
// where f rises (f′ > 0) and falls (f′ < 0), as interval text
const IV=(id,k,e)=>{ const a=fmt(e.lo), b=isFinite(e.hi)?fmt(e.hi):'∞', s=fmt(e.xs,3);
  return id==='tank'?{inc:'(0, 2) ∪ (4, 6)',dec:'(2, 4)'}:id==='can'?{inc:`(${s}, ∞)`,dec:`(0, ${s})`}:{inc:`(${a}, ${s})`,dec:`(${s}, ${b})`}; };
const FS={box:'V = x(L − 2x)²',fence:'A = x(P − 2x)',can:'S = 2πr² + 2V ÷ r',ball:'h = ut − ½gt²',tank:'h = L₀ + t³ − 9t² + 24t'};
const DS={box:"V′ = (L − 2x)(L − 6x)",fence:"A′ = P − 4x",can:"S′ = 4πr − 2V ÷ r²",ball:"h′ = u − gt",tank:"h′ = 3(t − 2)(t − 4)"};
const BS={box:'x = L ÷ 6',fence:'x = P ÷ 4',can:'r = ∛(V ÷ 2π)',ball:'t = u ÷ g',tank:'t'};
TB.topic({
id:ID, subj:'math', ord:75, short:"f′(x) = 0",
hint:[],
// "maximise / minimise / largest box / cheapest can / highest point …": optimisation with f′(x) = 0 (beats quadratics, projectiles, derivatives)
route:[{kw:'infw',s:30},{re:'maxim(a\\b|i[sz]|um (volume|area))|minim(a\\b|i[sz])|optimi[sz]|turning point of',kw:'mw',s:13}],
formula:"f′(x) = 0 → largest or smallest f(x)",
params:{ k:{l:'p.k',u:'',min:1,max:1000,step:1}, x:{l:'p.x',u:'',min:0,max:100,step:0.1}, mode:{l:'p.mode',choice:MODE} },
examples:[
  {id:'box',set:{k:30,x:4}},
  {id:'fence',set:{k:100,x:20}},
  {id:'can',set:{k:330,x:3}},
  {id:'ball',set:{k:20,x:1}}
],
calc(p){ return {k:Math.max(+p.k||1,0.001),x:Math.max(+p.x||0,0),tank:p.mode===MODE[1],inf:p.mode===MODE[2],xe:clamp(+p.x||0,0,5)}; },
// concavity mode: f = x³ − 6x² + 9x + 1 on [0, 5]: f′ = 3(x − 1)(x − 3), f″ = 6(x − 2)
fI:x=>x*x*x-6*x*x+9*x+1, dI:x=>3*x*x-12*x+9, d2I:x=>6*x-12,   // the example decides the rule (see M)
vals(p,r,ex){ if(r.inf){ const x=r.xe; return [['f(x)','x³ − 6x² + 9x + 1'],['x',fmt(x)],['f(x)',fmt(this.fI(x),4)],['f′(x)',fmt(this.dI(x),4)],['f″(x)',fmt(this.d2I(x),4)],[tx('v.shape'),tx(this.dI(x)>0?'w.inc':this.dI(x)<0?'w.dec':'w.stat')+', '+tx(this.d2I(x)>0?'w.cu':this.d2I(x)<0?'w.cd':'w.ip')],[tx('v.absI'),'max 21 (x = 5), min 1 (x = 0, 3)'.replace('max',tx('w.max')).replace('min',tx('w.min'))]]; }
  ex=EX(r,ex); const e=this._e(r,ex), u=U[ex.id];
  return [[exT(this,ex,'k'),fmt(r.k)+' '+u[0]],[exT(this,ex,'x'),fmt(r.x)+' '+u[1]],[exT(this,ex,'f'),e.ok?fmt(e.fx)+' '+u[2]:tx('c.no')],
    ['f′',e.ok?fmt(e.dx,3):'—'],[tx(e.max?'v.bmax':'v.bmin'),fmt(e.xs,3)+' '+u[1]+' → '+fmt(e.fs)+' '+u[2]],
    [ex.id==='tank'?'f″(2), f″(4)':'f″('+fmt(e.xs,3)+')',ex.id==='tank'?'−6, +6':fmt(e.d2,3)],[tx('v.inc'),IV(ex.id,r.k,e).inc],[tx('v.dec'),IV(ex.id,r.k,e).dec]]; },
_e(r,ex){ const m=M[ex.id]||M.box, lo=m.lo(r.k), hi=m.hi(r.k), ok=r.x>lo-1e-9&&r.x<=hi+1e-9&&!(ex.id==='can'&&r.x<=0), xs=m.best(r.k);
  return {m,lo,hi,ok,xs,fs:m.f(r.k,xs),fx:ok?m.f(r.k,r.x):NaN,dx:ok?m.d(r.k,r.x):NaN,max:m.max,d2:(D2[ex.id]||D2.box)(r.k,xs)}; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v);
  if(r.inf){ const x=r.xe, d=this.dI(x), d2=this.d2I(x);
    out.push(S('i.q',{x:fmt(x),f:fmt(this.fI(x),3)}));
    out.push(S('i.idea'));
    out.push(S(Math.abs(d)<1e-9?'i.sf':d>0?'i.su':'i.sd',{d:fmt(d,3)})+' '+S(Math.abs(d2)<1e-9?'i.bf':d2>0?'i.bu':'i.bd',{d2:fmt(d2,3)}));
    out.push(S('i.peak'));
    out.push(S('i.try')); return out; }
  const E=EX(r,ex), e=this._e(r,E), u=U[E.id], id=M[E.id]?E.id:'box', k=fmt(r.k), xs=fmt(e.xs,3), xl=exT(this,E,'x'), fl=exT(this,E,'f');
  out.push(S('q.'+id,{k})+' '+(e.ok?S('now',{xl,x:fmt(r.x),u:u[1],fl,f:fmt(e.fx),u2:u[2]}):S(isFinite(e.hi)?'no':'noinf',{xl,x:fmt(r.x),u:u[1],lo:fmt(e.lo),hi:isFinite(e.hi)?fmt(e.hi):''})));
  out.push(S('idea'));
  if(e.ok&&id!=='tank') out.push(S('sl',{d:fmt(e.dx,3).replace(/^-/,'−')})+' '+S(Math.abs(e.dx)<1e-6*Math.max(1,Math.abs(e.fs))?'sl.0':e.dx>0?(e.max?'sl.pmax':'sl.pmin'):(e.max?'sl.nmax':'sl.nmin')));
  out.push(id==='tank'?S('tank',{fs:fmt(e.fs)}):S(e.max?'best.max':'best.min',{xl,xs,u:u[1],fl,fs:fmt(e.fs),u2:u[2]}));
  out.push(S(e.max?'try.max':'try.min',{xl}));
  return out; },
talk(p,r,ex){ if(r.inf){ const x=r.xe, o={x:fmt(x),d:fmt(this.dI(x),3),d2:fmt(this.d2I(x),3),f:fmt(this.fI(x),3)}; return [tx(this.dI(x)>0?'ti1u':this.dI(x)<0?'ti1d':'ti1s',o),tx(this.d2I(x)>0?'ti2u':this.d2I(x)<0?'ti2d':'ti2p',o),tx('ti3'),tx('ti4'),tx('tevt')]; }
  return this.talk0(p,r,ex).concat([tx('tevt')]); },
talk0(p,r,ex){ ex=EX(r,ex); const e=this._e(r,ex), u=U[ex.id], o={xn:exT(this,ex,'x'),fn:exT(this,ex,'f'),x:fmt(r.x)+' '+u[1],f:fmt(e.fx)+' '+u[2],d:fmt(e.dx,3),
    xs:fmt(e.xs,3)+' '+u[1],fs:fmt(e.fs)+' '+u[2],a:fmt(e.lo),b:isFinite(e.hi)?fmt(e.hi):'∞',h:fmt(r.k/(PI*e.xs*e.xs),3),k:fmt(r.k)};
  const sl=Math.abs(e.dx)<1e-6*Math.max(1,Math.abs(e.fs))?'t2c':e.dx>0?'t2a':'t2b';
  const id=M[ex.id]?ex.id:'box', iv=IV(id,r.k,e), m0=M[id], f=v=>fmt(m0.f(r.k,v))+' '+u[2];
  Object.assign(o,{inc:iv.inc,dec:iv.dec,d2:fmt(e.d2,3),fa:f(e.lo),fb:isFinite(e.hi)?f(e.hi):'—',f0:f(0),f2:f(2),f4:f(4),f6:f(6)});
  return [tx(e.ok?'t1':'t1x',o),e.ok?tx(sl,o):tx('t2x',o),tx(id==='tank'?'t3.tank':e.max?'t3max':'t3min',o),tx('t4.'+id,o),
    tx('t5',o),tx(id==='tank'?'t6.tank':e.d2<0?'t6max':'t6min',o),tx(id==='tank'?'t7.tank':id==='can'?'t7.can':'t7',o)]; },
draw(c,W,H,p,r,t,ex){ if(r.inf) return this.drawI(c,W,H,p,r,t); return this.draw0(c,W,H,p,r,t,ex); },
drawI(c,W,H,p,r,t){ const fin=t>=999, xe=fin?r.xe:clamp(r.xe+0*t,0,5), sw=fin?xe:5*((t%8)/8); sky(c,W,H); c.save();
  const x0=70, x1=620, y0=40, y1=330, X=v=>x0+v/5*(x1-x0), Y=v=>y1-(v+1)/(23)*(y1-y0);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); c.moveTo(x0,y0); c.lineTo(x0,y1); c.stroke();
  for(let i=0;i<100;i++){ const a=5*i/100, b=5*(i+1)/100; if(b>sw+1e-9) break; c.strokeStyle=this.d2I((a+b)/2)>0?THEME.good:THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(X(a),Y(this.fI(a))); c.lineTo(X(b),Y(this.fI(b))); c.stroke(); }
  c.strokeStyle=THEME.vel; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); for(let i=0;i<=100;i++){ const a=5*i/100; i?c.lineTo(X(a),Y(this.fI(a))):c.moveTo(X(a),Y(this.fI(a))); } c.stroke(); c.setLineDash([]);
  [[1,THEME.gold],[3,THEME.gold],[2,THEME.ink],[0,THEME.muted],[5,THEME.muted]].forEach(([a,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(X(a),Y(this.fI(a)),6,0,7); c.fill(); });
  label(c,'(1, 5)',X(1),Y(5)-18,THEME.gold,13); label(c,'(3, 1)',X(3),Y(1)+18,THEME.gold,13); label(c,'(2, 3)',X(2)+30,Y(3),THEME.ink,13); label(c,'(5, 21)',X(5)-30,Y(21)+4,THEME.muted,13);
  const s=this.dI(xe)*(y1-y0)/23*5/(x1-x0), L=60/Math.sqrt(1+s*s); c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(xe)-L,Y(this.fI(xe))+L*s); c.lineTo(X(xe)+L,Y(this.fI(xe))-L*s); c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(xe),Y(this.fI(xe)),7,0,7); c.fill();
  const chart=(yy,name,cuts,signs,lab)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x0,yy); c.lineTo(x1,yy); c.stroke(); label(c,name,x0-30,yy,THEME.ink,14);
    const pts=[0,...cuts,5]; for(let i=0;i+1<pts.length;i++){ const a=pts[i], b=pts[i+1]; c.fillStyle=signs[i]>0?THEME.good:THEME.force; c.globalAlpha=0.25; c.fillRect(X(a),yy-14,X(b)-X(a),28); c.globalAlpha=1; label(c,(signs[i]>0?'+ ':'− ')+lab[i],(X(a)+X(b))/2,yy,signs[i]>0?THEME.good:THEME.force,14); }
    cuts.forEach(v=>label(c,fmt(v),X(v),yy+26,THEME.gold,12)); };
  chart(390,'f′',[1,3],[1,-1,1],['↗','↘','↗']); chart(470,'f″',[2],[-1,1],['∩','∪']);
  c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(X(xe),360); c.lineTo(X(xe),490); c.stroke();
  readout(c,['f = x³ − 6x² + 9x + 1,  [0, 5]','x = '+fmt(xe,3)+':  f = '+fmt(this.fI(xe),3),'f′ = '+fmt(this.dI(xe),3)+',  f″ = '+fmt(this.d2I(xe),3),'f′ = 0: x = 1, 3;  f″ = 0: x = 2'],W-320,20);
  c.restore(); },
draw0(c,W,H,p,r,t,ex){ ex=EX(r,ex);
  const e=this._e(r,ex), m=e.m, k=r.k, fin=t>=999, ph=fin?1:(t%8)/8, u=U[ex.id];
  sky(c,W,H);
  // ---- picture (left) ----
  const xv=e.ok?r.x:e.xs;   // an impossible choice still shows the best shape, greyed
  c.save(); if(!e.ok) c.globalAlpha=0.45;
  if(ex.id==='box'){ const S=170, s=S/k, cx=clamp(xv*s,0,S/2), sx=40, sy=150;
    c.fillStyle='#d7ccc8'; c.fillRect(sx,sy,S,S); c.fillStyle=THEME.force; c.globalAlpha*=0.7; [[0,0],[S-cx,0],[0,S-cx],[S-cx,S-cx]].forEach(([a,b])=>c.fillRect(sx+a,sy+b,cx,cx)); c.globalAlpha=e.ok?1:0.45;
    c.strokeStyle='#6d4c41'; c.setLineDash([5,4]); c.lineWidth=1.5; c.strokeRect(sx+cx,sy+cx,S-2*cx,S-2*cx); c.setLineDash([]);
    const fold=fin?1:clamp(ph*2,0,1), b=(k-2*xv)*s*1.15, hh=xv*s*1.15*fold, dd=b*0.42, bx=250, by=420;
    c.fillStyle='#a1887f'; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+b,by); c.lineTo(bx+b+dd,by-dd*0.6); c.lineTo(bx+dd,by-dd*0.6); c.closePath(); c.fill();
    c.fillStyle='#bcaaa4'; c.fillRect(bx,by-hh,b,hh); c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(bx+b,by); c.lineTo(bx+b+dd,by-dd*0.6); c.lineTo(bx+b+dd,by-dd*0.6-hh); c.lineTo(bx+b,by-hh); c.closePath(); c.fill();
    c.strokeStyle='#4e342e'; c.lineWidth=2; c.strokeRect(bx,by-hh,b,hh);
    label(c,'L = '+fmt(k)+' cm',sx+S/2,sy-18,THEME.ink,15); label(c,'x = '+fmt(xv)+' cm',sx+S/2,sy+S+20,THEME.force,15); }
  else if(ex.id==='fence'){ const s=400/k, d=xv*s, w=Math.max((k-2*xv)*s,0), ox=40+(400-w)/2, oy=120;
    c.fillStyle='#8d6e63'; c.fillRect(30,oy-26,420,26); c.strokeStyle='#5d4037'; c.lineWidth=1; for(let i=0;i<14;i++){ c.strokeRect(30+i*30,oy-26,30,13); c.strokeRect(45+i*30,oy-13,30,13); }
    c.fillStyle='#81c784'; c.fillRect(ox,oy,w,d); c.strokeStyle='#ffe082'; c.lineWidth=5; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox,oy+d); c.lineTo(ox+w,oy+d); c.lineTo(ox+w,oy); c.stroke();
    for(let i=0;i<3;i++){ const q=fin?0.5:((t*0.08+i*0.31)%1), sxp=ox+w*(0.15+0.7*q), syp=oy+d*(0.3+0.4*((i*0.37)%1)); if(w>20&&d>20){ c.fillStyle='#fafafa'; c.beginPath(); c.arc(sxp,syp,8,0,7); c.fill(); c.fillStyle='#424242'; c.beginPath(); c.arc(sxp+8,syp-2,4,0,7); c.fill(); } }
    label(c,'x = '+fmt(xv)+' m',ox-8,oy+d/2,THEME.force,15,'right'); label(c,'P − 2x = '+fmt(k-2*xv)+' m',ox+w/2,oy+d+22,THEME.vel,15); }
  else if(ex.id==='can'){ const R=Math.max(xv,1e-6), h=k/(PI*R*R), s=Math.min(130/R,280/h), rw=R*s, hh=h*s, cx=240, base=430, ey=Math.max(rw*0.25,3);
    c.fillStyle='#b0bec5'; c.fillRect(cx-rw,base-hh,2*rw,hh); c.beginPath(); c.ellipse(cx,base,rw,ey,0,0,PI); c.fill();
    const sh=fin?0.3:(t*0.4)%1; c.fillStyle='rgba(255,255,255,0.35)'; c.fillRect(cx-rw+2*rw*sh,base-hh,Math.max(rw*0.15,2),hh);
    c.fillStyle='#e53935'; c.fillRect(cx-rw,base-hh*0.7,2*rw,hh*0.4);
    c.fillStyle='#cfd8dc'; c.beginPath(); c.ellipse(cx,base-hh,rw,ey,0,0,2*PI); c.fill(); c.strokeStyle='#607d8b'; c.lineWidth=2; c.stroke();
    label(c,'r = '+fmt(xv,3)+' cm',cx,base+30,THEME.force,15); label(c,'h = '+fmt(h,3)+' cm',cx+rw+12,base-hh/2,THEME.vel,15,'left'); label(c,'V = '+fmt(k)+' mL',cx,70,THEME.ink,15); }
  else if(ex.id==='tank'){ const tx0=130, tw=220, ty=130, th=300, top=k+40, lv=clamp(m.f(k,xv)/top,0,1), wy=ty+th*(1-lv);
    c.fillStyle='#90a4ae'; c.fillRect(tx0-8,ty-8,tw+16,th+16); c.fillStyle=THEME.panel; c.fillRect(tx0,ty,tw,th);
    c.fillStyle='#4fc3f7'; c.beginPath(); c.moveTo(tx0,ty+th); for(let i=0;i<=22;i++){ const xx=tx0+tw*i/22; c.lineTo(xx,wy+(fin?0:3*Math.sin(i*0.9+t*4))); } c.lineTo(tx0+tw,ty+th); c.closePath(); c.fill();
    c.fillStyle='#78909c'; c.fillRect(60,ty-40,tx0+30-60,14); c.fillRect(tx0+tw-10,ty+th-30,90,14);   // inlet pipe (top) and outlet tap (bottom)
    c.fillStyle='#29b6f6'; for(let i=0;i<4;i++){ const dy=fin?i*18:((t*120+i*30)%Math.max(wy-ty+30,30)); c.beginPath(); c.arc(tx0+22,ty-22+dy,5,0,7); c.fill(); c.beginPath(); c.arc(tx0+tw+72,ty+th-10+(fin?i*12:(t*90+i*25)%60),4,0,7); c.fill(); }
    c.strokeStyle=THEME.force; c.setLineDash([6,4]); c.lineWidth=2; c.beginPath(); c.moveTo(tx0-30,wy); c.lineTo(tx0+tw+20,wy); c.stroke(); c.setLineDash([]);
    label(c,'h = '+fmt(m.f(k,xv))+' cm',tx0+tw/2,ty+th+26,THEME.force,15); label(c,'🕒 t = '+fmt(xv)+' h',tx0+tw/2,80,THEME.ink,15); label(c,'L₀ = '+fmt(k)+' cm',tx0+tw/2,ty+th+52,THEME.muted,14); label(c,tx('ex.tank'),tx0+tw/2,40,THEME.ink,15); }
  else { const T=2*k/G, hs=k*k/(2*G), s=300/Math.max(hs,1e-6), gx=200, gy=460, tau=fin?k/G:ph*T, yb=gy-m.f(k,tau)*s;
    c.fillStyle='#66bb6a'; c.fillRect(20,gy,440,40); c.strokeStyle=THEME.gold; c.setLineDash([7,6]); c.lineWidth=2; c.beginPath(); c.moveTo(60,gy-hs*s); c.lineTo(440,gy-hs*s); c.stroke(); c.setLineDash([]);
    person(c,gx-40,gy,0.9,THEME.ink);
    c.fillStyle='#ff7043'; c.beginPath(); c.arc(gx,Math.min(yb,gy-12),12,0,7); c.fill();
    const yc=gy-Math.max(m.f(k,xv),0)*s; c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.arc(gx+90,yc,10,0,7); c.stroke();
    label(c,'hₘₐₓ = '+fmt(hs)+' m',360,gy-hs*s-16,THEME.gold,15); label(c,'t = '+fmt(xv)+' s → '+fmt(Math.max(m.f(k,xv),0))+' m',gx+110,clamp(yc+(Math.abs(yc-(gy-hs*s))<30?34:0),60,440),THEME.force,15,'left'); label(c,'u = '+fmt(k)+' m/s',gx,gy+22,THEME.ink,15); }
  c.restore();
  if(!e.ok) label(c,'✗ '+tx('c.no')+': '+fmt(r.x)+' '+u[1],240,505,THEME.force,17);
  // ---- graph (right) ----
  const gx0=540, gx1=920, gy0=180, gy1=440;
  let xa=e.lo, xb=e.hi; if(ex.id==='can'){ xa=e.xs*0.25; xb=Math.max(e.xs*3,r.x*1.05); }
  if(!(xb>xa)) xb=xa+1;
  const N=120, ys=[]; for(let i=0;i<=N;i++) ys.push(m.f(k,xa+(xb-xa)*i/N));
  let ya=Math.min(0,...ys), yb=Math.max(...ys); if(ex.id==='can'){ ya=e.fs*0.8; yb=Math.min(Math.max(...ys),e.fs*3); } if(ex.id==='tank'){ ya=k-4; yb=k+40; } if(!(yb>ya)) yb=ya+1;
  const X=v=>gx0+(v-xa)/(xb-xa)*(gx1-gx0), Y=v=>gy1-(clamp(v,ya,yb)-ya)/(yb-ya)*(gy1-gy0);
  c.fillStyle=THEME.panel; rr(c,gx0-50,gy0-40,gx1-gx0+70,gy1-gy0+90,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=3.5; c.beginPath(); ys.forEach((v,i)=>{ const px=gx0+(gx1-gx0)*i/N, py=Y(v); i?c.lineTo(px,py):c.moveTo(px,py); }); c.stroke();
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText(fmt(xa,3),gx0,gy1+18); c.fillText(fmt(xb,3),gx1,gy1+18);
  // best point: f′ = 0, flat tangent
  const bx=X(e.xs), by=Y(e.fs); c.strokeStyle=THEME.good; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(bx,gy1); c.lineTo(bx,by); c.stroke(); c.setLineDash([]);
  if(ex.id==='tank'){ // closed interval: flat tangents at the local max (t = 2) and local min (t = 4); the ends hold the absolute max and min
    [[2,'c.lmax',-1],[4,'c.lmin',1]].forEach(([v,key,sg])=>{ const qx=X(v), qy=Y(m.f(k,v)); c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.moveTo(qx-35,qy); c.lineTo(qx+35,qy); c.stroke();
      c.fillStyle=THEME.vel; c.beginPath(); c.arc(qx,qy,6,0,7); c.fill(); label(c,tx(key),qx,qy+sg*24,THEME.vel,13); });
    const zx=X(0), zy=Y(k); c.fillStyle=THEME.force; c.beginPath(); c.arc(zx,zy,7,0,7); c.fill(); label(c,tx('c.min')+': '+fmt(k)+' cm',clamp(zx+20,600,860),gy1+36,THEME.force,15); }
  else { c.beginPath(); c.moveTo(bx-45,by); c.lineTo(bx+45,by); c.stroke(); }
  c.fillStyle=THEME.good; c.beginPath(); c.arc(bx,by,7,0,7); c.fill();
  label(c,tx(e.max?'c.max':'c.min')+': '+fmt(e.fs)+' '+u[2],clamp(bx,600,860),e.max?gy0-22:gy1+36,THEME.good,15);
  // a searching point slides along the curve with its tangent, then settles on the best point
  const sx=fin?e.xs:xa+(xb-xa)*(0.08+0.84*(0.5-0.5*Math.cos(ph*2*PI))), sy=m.f(k,sx), sd=m.d(k,sx);
  if(isFinite(sy)&&isFinite(sd)){ const ax=(xb-xa)/(gx1-gx0), ay=(yb-ya)/(gy1-gy0), ang=Math.atan2(-sd*ax/ay,1), L=40; const qx=X(sx), qy=Y(sy);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(qx-L*Math.cos(ang),qy-L*Math.sin(ang)); c.lineTo(qx+L*Math.cos(ang),qy+L*Math.sin(ang)); c.stroke(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(qx,qy,5,0,7); c.fill(); }
  if(e.ok){ const px=X(clamp(r.x,xa,xb)), py=Y(e.fx); c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,8,0,7); c.fill(); }
  readout(c,[FS[ex.id]+(e.ok?' = '+fmt(e.fx)+' '+u[2]:''),DS[ex.id]+(e.ok?' = '+fmt(e.dx,3):''),ex.id==='tank'?"h′ = 0 → t = 2 h, 4 h · h″ = 6t − 18":DS[ex.id].split(' = ')[0]+' = 0  →  '+BS[ex.id]+' = '+fmt(e.xs,3)+' '+u[1]],W-420,12);
},
problems(p,r,ex){ const a5=pick([1,2,3,4]), b6=pick([1,2,3]), c7=pick([1,2,3]), d7=c7*3;
  const q5={q:tx('qfd',{aa:3*a5*a5}),steps:[`f′(x) = 3x² − ${3*a5*a5} = 3(x − ${a5})(x + ${a5})`,tx('sfd',{a:a5})],ans:tx('afd',{a:a5,M:fmt(2*a5**3),m:fmt(-2*a5**3)})};
  const q6={q:tx('qinf',{b:3*b6}),steps:[`f′ = 3x² − ${6*b6}x,  f″ = 6x − ${6*b6}`,`f″ = 0 ⇒ x = ${b6}; f″ < 0 (x < ${b6}), f″ > 0 (x > ${b6})`],ans:`(${b6}, ${fmt(-2*b6**3)})`};
  const q7={q:tx('qevt',{c:2*c7,d:d7}),steps:[`f′ = 2x − ${2*c7} = 0 ⇒ x = ${c7}`,`f(0) = 0,  f(${c7}) = ${-c7*c7},  f(${d7}) = ${d7*d7-2*c7*d7}`,tx('sevt')],ans:tx('aevt',{M:d7*d7-2*c7*d7,xm:d7,m:-c7*c7,xn:c7})};
  if(r.inf){ const x=r.xe; const cur={from:true,q:tx('qi1',{x:fmt(x)}),steps:[`f′(${fmt(x)}) = 3(${fmt(x)})² − 12(${fmt(x)}) + 9 = ${fmt(this.dI(x),4)}`,`f″(${fmt(x)}) = 6(${fmt(x)}) − 12 = ${fmt(this.d2I(x),4)}`],ans:`f′ = ${fmt(this.dI(x),4)}, f″ = ${fmt(this.d2I(x),4)}`}; return [cur,q5,q6,q7]; }
  return this.problems0(p,r,ex).concat([q5,q6,q7]); },
problems0(p,r,ex){ ex=EX(r,ex); const e=this._e(r,ex), u=U[ex.id];
  const cur={from:true,q:tx('q1',{kn:exT(this,ex,'k'),k:fmt(r.k)+' '+u[0],xn:exT(this,ex,'x'),fn:exT(this,ex,'f'),x:fmt(r.x)+' '+u[1],mm:tx(e.max?'c.max':'c.min')}),
    steps:[e.ok?`${FS[ex.id].split(' = ')[0]}(${fmt(r.x)}) = ${fmt(e.fx)} ${u[2]}`:tx('t2x',{a:fmt(e.lo),b:isFinite(e.hi)?fmt(e.hi):'∞'}),
      ...(ex.id==='tank'?[`${DS.tank} = 0 → t = 2, 4`,[0,2,4,6].map(v=>`h(${v}) = ${fmt(e.m.f(r.k,v))}`).join(', ')+' → t = 6 h']:[`${DS[ex.id]} = 0`,`${BS[ex.id]} = ${fmt(e.xs,3)} ${u[1]}`])],
    ans:`${fmt(e.xs,3)} ${u[1]} → ${fmt(e.fs)} ${u[2]}`};
  const L=pick([12,18,24,30,36,48]), x2=L/6, V2=x2*(L-2*x2)**2;
  const q2={q:tx('q2',{L}),steps:[`V = x(${L} − 2x)²`,`V′ = (${L} − 2x)(${L} − 6x) = 0  →  x = ${x2}`,`V = ${x2} × ${L-2*x2}² = ${fmt(V2)}`],ans:tx('a2',{x:x2,V:fmt(V2)})};
  const S=pick([20,30,40,50,60]);
  const q3={q:tx('q3',{S}),steps:[`P = x(${S} − x)`,`P′ = ${S} − 2x = 0  →  x = ${S/2}`],ans:tx('a3',{a:S/2,P:S*S/4})};
  const u4=pick([10,15,20,25,30]);
  const q4={q:tx('q4',{u:u4}),steps:[`h = ${u4}t − 5t²`,`h′ = ${u4} − 10t = 0  →  t = ${fmt(u4/10)} s`,`h = ${u4} × ${fmt(u4/10)} − 5 × ${fmt(u4/10)}² = ${fmt(u4*u4/20)}`],ans:`hₘₐₓ = ${fmt(u4*u4/20)} m`};
  // 5–7: a cubic f(x) = x³ − sx² + tx with f′ = 3(x − a)(x − b): rising/falling intervals, second-derivative test, closed interval
  const cub=([a,b])=>{ const s=3*(a+b)/2, t=3*a*b; return {a,b,s,t,f:x=>x*x*x-s*x*x+t*x, tex:`x³ − ${s}x²`+(t?` + ${t}x`:'')}; };
  const P5=cub(pick([[1,3],[2,4],[1,5],[3,5],[2,6],[0,2],[0,4]]));
  const q5={q:tx('q5',{f:P5.tex}),steps:[`f′(x) = 3x² − ${2*P5.s}x`+(P5.t?` + ${P5.t}`:'')+` = 3(x − ${P5.a})(x − ${P5.b})`,`f′ = 0: x = ${P5.a}, ${P5.b}`,tx('s5',{a:P5.a,b:P5.b})],ans:tx('a5',{a:P5.a,b:P5.b})};
  const P6=cub(pick([[1,3],[2,4],[1,5],[3,5],[2,6],[1,7]]));
  const q6={q:tx('q6',{f:P6.tex}),steps:[`f′ = 3(x − ${P6.a})(x − ${P6.b}) = 0: x = ${P6.a}, ${P6.b}`,`f″(x) = 6x − ${2*P6.s}: f″(${P6.a}) = ${6*P6.a-2*P6.s} < 0, f″(${P6.b}) = ${6*P6.b-2*P6.s} > 0`],
    ans:tx('a6',{a:P6.a,fa:fmt(P6.f(P6.a)),b:P6.b,fb:fmt(P6.f(P6.b))})};
  const C7=[]; [[1,3],[2,4],[1,5],[2,6],[1,7]].forEach(ab=>[ab[1]+1,ab[1]+2].forEach(e7=>{ const P=cub(ab), xs=[0,P.a,P.b,e7], fs=xs.map(P.f), M=Math.max(...fs), m=Math.min(...fs);
    if(fs.filter(v=>v===M).length===1&&fs.filter(v=>v===m).length===1) C7.push([P,e7,xs,fs,M,m]); }));
  const [P7,e7,x7,f7,M7,m7]=pick(C7);
  const q7={q:tx('q7',{f:P7.tex,e:e7}),steps:[`f′ = 3(x − ${P7.a})(x − ${P7.b}) = 0: x = ${P7.a}, ${P7.b}`,x7.map((v,i)=>`f(${v}) = ${f7[i]}`).join(', ')],
    ans:tx('a7',{M:M7,xM:x7[f7.indexOf(M7)],m:m7,xm:x7[f7.indexOf(m7)]})};
  if(ex.id==='tank') return [cur,q5,q6,q7];
  return [cur,pick([q2,q5]),pick([q3,q6]),pick([q4,q7])]; },
pickEx(x){ return ((this.KW&&this.KW.tankw)||[]).concat((this.KW&&this.KW.infw)||[]).some(w=>x.q.includes(w))?this.examples[0]:null; },   // the tank mode starts from the first example
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(), K=x.KW, free=nums.filter(n=>n.kind!=='used'&&n.v>=0);
  if(x.has(q,K.tankw)) setP('mode',MODE[1]); else if(x.has(q,K.infw||[])){ setP('mode',MODE[2],tx('u.inf')); const mm=low.match(/x\s*=\s*(\d+(?:\.\d+)?)/); if(mm){ setP('x',+mm[1],'x = '+mm[1]); nums.forEach(n=>{ if(n.v===+mm[1]) n.kind='used'; }); } return; }
  let kx=null, xx=null;
  free.forEach(n=>{ const bef=low.slice(Math.max(0,n.at-22),n.at); if(xx===null&&x.has(bef,K.xw)) xx=n; });
  const rest=free.filter(n=>n!==xx); kx=rest.find(n=>n.kind==='speed'||n.kind==='volume')||rest[0]||null;
  if(xx===null) xx=rest.find(n=>n!==kx)||null;
  if(kx){ setP('k',kx.kind==='speed'?kx.v*kx.f:kx.v); kx.kind='used'; }
  if(xx){ setP('x',xx.v); xx.kind='used'; } },
tests:[
  ["en", "concavity and inflection point with the first derivative test and second derivative test at x = 2.5", "box", {"mode": "f′, f″: x³ − 6x² + 9x + 1", "x": 2.5}],
  ["es", "concavidad y punto de inflexión, x = 1.5", "box", {"mode": "f′, f″: x³ − 6x² + 9x + 1", "x": 1.5}],
  ["hi", "अवतलता और नति परिवर्तन बिंदु, x = 4", "box", {"mode": "f′, f″: x³ − 6x² + 9x + 1", "x": 4}],
  ["te", "పుటాకారత, వక్రత మార్పు బిందువు, x = 2", "box", {"mode": "f′, f″: x³ − 6x² + 9x + 1", "x": 2}],
  ["ta", "குழிவு மற்றும் வளைவு மாற்றப் புள்ளி, x = 3.5", "box", {"mode": "f′, f″: x³ − 6x² + 9x + 1", "x": 3.5}],
  ["kn", "ನಿಮ್ನತೆ ಮತ್ತು ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು, x = 1", "box", {"mode": "f′, f″: x³ − 6x² + 9x + 1", "x": 1}],
  ["en","largest box: square sheet 30 cm, cut 4 cm squares from the corners to maximise volume","box",{"k":30,"x":4}],
  ["en","100 m of fence along a wall: maximise the area, side 20 m","fence",{"k":100,"x":20}],
  ["en","cheapest can: 330 mL drink can, radius 3 cm, minimise the metal","can",{"k":330,"x":3}],
  ["en","ball thrown up at 20 m/s: maximise the height, after 1 s","ball",{"k":20,"x":1}],
  ["es","caja de volumen máximo: hoja cuadrada de 30 cm, corta cuadrados de 4 cm","box",{"k":30,"x":4}],
  ["es","lata más barata: 330 mL, radio 3 cm, minimizar el metal","can",{"k":330,"x":3}],
  ["hi","उच्चिष्ठ: 100 m बाड़ से दीवार के साथ अधिकतम क्षेत्रफल, भुजा 20 m","fence",{"k":100,"x":20}],
  ["hi","सबसे सस्ता डिब्बा: 330 mL, त्रिज्या 3 cm, न्यूनतम धातु","can",{"k":330,"x":3}],
  ["te","గరిష్ఠ ఘనపరిమాణం పెట్టె: 30 cm చతురస్ర రేకు, మూలల నుండి 4 cm కత్తిరించండి","box",{"k":30,"x":4}],
  ["te","బంతిని 20 m/s తో పైకి విసిరారు: అత్యధిక ఎత్తు, 1 s తర్వాత","ball",{"k":20,"x":1}],
  ["ta","பெரும கன அளவு பெட்டி: 30 cm சதுரத் தகடு, மூலைகளில் 4 cm வெட்டு","box",{"k":30,"x":4}],
  ["ta","சிறும உலோகம்: 330 mL டப்பா, ஆரம் 3 cm","can",{"k":330,"x":3}],
  ["kn","ಗರಿಷ್ಠ ವಿಸ್ತೀರ್ಣ: ಗೋಡೆಯ ಪಕ್ಕ 100 m ಬೇಲಿ, ಬಾಹು 20 m","fence",{"k":100,"x":20}],
  ["kn","ಚೆಂಡನ್ನು 20 m/s ನಲ್ಲಿ ಮೇಲೆ ಎಸೆಯಲಾಯಿತು: ಗರಿಷ್ಠ ಎತ್ತರ, 1 s ನಂತರ","ball",{"k":20,"x":1}],
  ["en","absolute maximum and minimum on a closed interval: water tank level starts at 50 cm, check after 3 h","box",{"k":50,"x":3,"mode":"x³: [0, 6]"}],
  ["es","máximo y mínimo absolutos en un intervalo cerrado: nivel del tanque de agua, empieza en 40 cm, después de 2 h","box",{"k":40,"x":2,"mode":"x³: [0, 6]"}],
  ["hi","संवृत अंतराल में निरपेक्ष उच्चिष्ठ: पानी की टंकी का स्तर 60 cm से शुरू, 4 घंटे बाद","box",{"k":60,"x":4,"mode":"x³: [0, 6]"}],
  ["te","సంవృత అంతరంలో పరమ గరిష్ఠం: నీటి ట్యాంకు మట్టం 50 cm తో మొదలు, 3 గంటల తర్వాత","box",{"k":50,"x":3,"mode":"x³: [0, 6]"}],
  ["ta","மூடிய இடைவெளியில் முழுப் பெருமம்: தண்ணீர்த் தொட்டி மட்டம் 50 cm, 5 மணி நேரம் பிறகு","box",{"k":50,"x":5,"mode":"x³: [0, 6]"}],
  ["kn","ಸಂವೃತ ಅಂತರದಲ್ಲಿ ಪರಮ ಗರಿಷ್ಠ: ನೀರಿನ ತೊಟ್ಟಿಯ ಮಟ್ಟ 50 cm, 3 ಗಂಟೆ ನಂತರ","box",{"k":50,"x":3,"mode":"x³: [0, 6]"}]
],
i18n:{
 en:{
   "sw.i.q":"We study the curve f(x) = x³ − 6x² + 9x + 1 for x from 0 to 5. At x = {x}, f = {f}.","sw.i.idea":"The <b>slope</b> (f′) says up or down; the <b>bend</b> (f″) says if the curve curls like a cup (up) or a cap (down).","sw.i.sf":"Slope here: {d}, so the curve is flat (a turning point).","sw.i.su":"Slope here: {d}, so the curve is going up.","sw.i.sd":"Slope here: {d}, so the curve is going down.","sw.i.bf":"Bend: {d2}, so it is switching bend (inflection point).","sw.i.bu":"Bend: {d2}, so it is cup-shaped.","sw.i.bd":"Bend: {d2}, so it is cap-shaped.","sw.i.peak":"It peaks at (1, 5) and dips to (3, 1); the highest value on 0 to 5 is 21, at the end x = 5.","sw.i.try":"Try it: move x to 1, 2 and 3 and watch the slope and bend change sign.","sw.q.box":"From a square sheet {k} cm wide we cut squares of side x from each corner and fold up an open box.","sw.q.fence":"A farmer has {k} m of fence to make a pen against a wall. Each side going out from the wall is x m.","sw.q.can":"A can must hold {k} mL. Its radius is r cm; the height adjusts so the volume stays the same.","sw.q.ball":"A ball is thrown straight up at {k} m/s. Its height changes with time t.","sw.q.tank":"A tank starts at {k} cm of water. Over 6 hours, water flows in and out, so the level h goes up and down.","sw.now":"Now {xl} = {x} {u} gives {fl} = {f} {u2}.","sw.no":"But the {xl} of {x} {u} is not possible here: it must be between {lo} and {hi}.","sw.noinf":"But the {xl} of {x} {u} is not possible here: it must be between {lo} and any size.","sw.idea":"At the <b>best</b> point (highest or lowest) the graph is flat for a moment: its slope (rate of change, f′) is <b>0</b>.","sw.sl":"Slope now: {d}.","sw.sl.0":"It is 0: you are at the best point!","sw.sl.pmax":"Positive, so a bigger value still helps.","sw.sl.pmin":"Positive, so a smaller value is better.","sw.sl.nmax":"Negative, so a smaller value is better.","sw.sl.nmin":"Negative, so a bigger value is better.","sw.tank":"The slope is 0 at t = 2 h (a local high) and t = 4 h (a local low). But check the ends too: at t = 6 h the level is {fs} cm, the highest of all.","sw.best.max":"Slope = 0 at {xl} = <b>{xs} {u}</b>, giving the largest {fl}: <b>{fs} {u2}</b>.","sw.best.min":"Slope = 0 at {xl} = <b>{xs} {u}</b>, giving the smallest {fl}: <b>{fs} {u2}</b>.","sw.try.max":"Try it: move the {xl} slider and watch the dot on the graph move to the top of the curve.","sw.try.min":"Try it: move the {xl} slider and watch the dot on the graph move to the bottom of the curve.",
  "v.shape":"shape at x","v.absI":"on [0, 5]","w.inc":"increasing","w.dec":"decreasing","w.stat":"stationary","w.cu":"concave up","w.cd":"concave down","w.ip":"inflection point","w.max":"max","w.min":"min","u.inf":"concavity and inflection","ti1u":"At x = {x}, f′ = {d} > 0, so f is increasing here.","ti1d":"At x = {x}, f′ = {d} < 0, so f is decreasing here.","ti1s":"At x = {x}, f′ = 0: a stationary point.","ti2u":"f″ = {d2} > 0: concave up (holds water ∪), the tangent lies below the curve.","ti2d":"f″ = {d2} < 0: concave down (∩), the tangent lies above the curve.","ti2p":"f″ = 0 and changes sign here: an inflection point, where the bending switches.","ti3":"First-derivative test: f′ goes + → − at x = 1 (local max 5) and − → + at x = 3 (local min 1). Second-derivative test agrees: f″(1) = −6 < 0, f″(3) = 6 > 0.","ti4":"Concavity changes at x = 2, where f″ = 0 changes sign: the inflection point (2, 3). Ask: is every point with f″ = 0 an inflection point? (No: x⁴ at 0.)","tevt":"Extreme value theorem: a continuous f on a closed interval [a, b] has an absolute max and min. Candidates: the critical points (f′ = 0 or f′ does not exist) and the two endpoints — compare their f values.","qi1":"On the board: f(x) = x³ − 6x² + 9x + 1. Find f′({x}) and f″({x}), and say whether f is increasing or decreasing, concave up or down there.","qfd":"Use the first-derivative test on f(x) = x³ − {aa}x.","sfd":"Sign of f′: + for x < −{a}, − between, + for x > {a}.","afd":"local max {M} at x = −{a}; local min {m} at x = {a}","qinf":"Find the inflection point of f(x) = x³ − {b}x².","qevt":"Find the absolute maximum and minimum of f(x) = x² − {c}x on [0, {d}].","sevt":"Compare the critical point with both endpoints.","aevt":"max {M} at x = {xm}; min {m} at x = {xn}",
  "p.mode":"curve",
  "ex.tank":"💧 Water tank level over 6 hours",
  "tank.k":"starting level L₀",
  "tank.x":"time t",
  "tank.f":"water level h",
  "v.inc":"increasing on (f′ > 0)",
  "v.dec":"decreasing on (f′ < 0)",
  "c.lmax":"local max",
  "c.lmin":"local min",
  "t3.tank":"h′(t) = 0 at t = 2 h (a local maximum, {f2}) and t = 4 h (a local minimum, {f4}).",
  "t4.tank":"Ask: the tap fills the tank and a pump empties it at changing rates. When is the water highest during these 6 hours, and when is it lowest?",
  "t5":"Increasing and decreasing: where f′ > 0 the {fn} rises, where f′ < 0 it falls. Here it rises on {inc} and falls on {dec}; it turns where f′ = 0.",
  "t6max":"Second-derivative test: f″ = {d2} at the turning point is negative (the curve bends down like ∩), so {xs} gives a local maximum.",
  "t6min":"Second-derivative test: f″ = {d2} at the turning point is positive (the curve bends up like ∪), so {xs} gives a local minimum.",
  "t6.tank":"Second-derivative test: h″(t) = 6t − 18, so h″(2) = −6 < 0 (local maximum) and h″(4) = +6 > 0 (local minimum). If f″ = 0 the test says nothing: go back to the sign of f′.",
  "t7":"On a closed interval [{a}, {b}] check the ends too: f({a}) = {fa}, f({b}) = {fb}, and at the turning point {fs}. The largest of these is the absolute maximum, the smallest the absolute minimum.",
  "t7.can":"Here r can be any positive number (no closed interval): S grows without limit as r → 0 or r → ∞, so the single turning point is the absolute minimum.",
  "t7.tank":"Closed interval [0, 6]: h(0) = {f0}, h(2) = {f2}, h(4) = {f4}, h(6) = {f6}. The local maximum at 2 h is not the highest level; the end t = 6 h is. The absolute minimum is the start, t = 0. Always check the end points.",
  "q5":"Find the intervals on which f(x) = {f} is increasing and decreasing.",
  "s5":"f′ > 0 for x < {a} and x > {b}; f′ < 0 between {a} and {b}",
  "a5":"increasing on (−∞, {a}) and ({b}, ∞); decreasing on ({a}, {b})",
  "q6":"Use the second-derivative test to find the local maximum and local minimum of f(x) = {f}.",
  "a6":"local maximum f({a}) = {fa}; local minimum f({b}) = {fb}",
  "q7":"Find the absolute maximum and absolute minimum of f(x) = {f} on the closed interval [0, {e}].",
  "a7":"absolute maximum {M} at x = {xM}; absolute minimum {m} at x = {xm}",
  "name":"Maxima & Minima (Optimisation)",
  "fsub":"at the best point the slope is zero: the tangent is flat",
  "idea":"To make something as large or as small as possible, find where its rate of change f′(x) becomes zero.",
  "p.k":"given amount","p.x":"your choice x",
  "ex.box":"📦 Largest box from a sheet","ex.fence":"🐑 Fence for the biggest pen","ex.can":"🥫 Cheapest drink can","ex.ball":"⚽ Ball's highest point",
  "box.k":"sheet side L","box.x":"cut-out x","box.f":"box volume V",
  "fence.k":"fence length P","fence.x":"side out from the wall x","fence.f":"pen area A",
  "can.k":"can volume V","can.x":"radius r","can.f":"metal area S",
  "ball.k":"throw speed u","ball.x":"time t","ball.f":"height h",
  "v.bmax":"best (largest)","v.bmin":"best (smallest)",
  "t1":"Try {xn} = {x}: the {fn} is {f}.",
  "t1x":"{xn} = {x} is not possible here: it must be between {a} and {b}.",
  "t2a":"The slope here is f′ = {d} (positive): the {fn} still rises as x grows.",
  "t2b":"The slope here is f′ = {d} (negative): the {fn} falls as x grows.",
  "t2c":"The slope here is 0: this is the turning point.",
  "t2x":"Choose x between {a} and {b}",
  "t3max":"Turning point where f′(x) = 0: {xn} = {xs} gives the largest {fn}, {fs}.",
  "t3min":"Turning point where f′(x) = 0: {xn} = {xs} gives the smallest {fn}, {fs}.",
  "t4.box":"Ask: why not cut tiny squares or huge ones? Tiny cuts make a flat tray; huge cuts leave no base. The best cut is always L ÷ 6.",
  "t4.fence":"With a wall as one side, the best pen is twice as wide as it is deep: x = P ÷ 4.",
  "t4.can":"The cheapest closed can has height = diameter (here h = {h} cm). Real cans are taller for rims, labels and an easy grip.",
  "t4.ball":"At the highest point the ball stops for an instant: its velocity, the slope of h(t), is zero.",
  "q1":"On the board: {kn} = {k}. Which {xn} gives the {mm} {fn}, and how big is it? (You tried {x}.)",
  "q2":"Equal squares are cut from the corners of a square sheet of side {L} cm, and the sides are folded up into an open box. What cut gives the largest volume?",
  "a2":"cut x = {x} cm; largest volume {V} cm³",
  "q3":"Two numbers add up to {S}. Find them if their product is as large as possible.",
  "a3":"{a} and {a}; largest product {P}",
  "q4":"A ball is thrown straight up at {u} m/s (take g = 10 m/s²). Find its greatest height.",
  "c.max":"largest","c.min":"smallest","c.no":"not possible"
 },
 es:{
   "sw.i.q":"Estudiamos la curva f(x) = x³ − 6x² + 9x + 1 para x de 0 a 5. En x = {x}, f = {f}.","sw.i.idea":"La <b>pendiente</b> (f′) dice si sube o baja; la <b>curvatura</b> (f″) dice si la curva se dobla como una taza (hacia arriba) o como un gorro (hacia abajo).","sw.i.sf":"Pendiente aquí: {d}, así que la curva está plana (un punto de giro).","sw.i.su":"Pendiente aquí: {d}, así que la curva sube.","sw.i.sd":"Pendiente aquí: {d}, así que la curva baja.","sw.i.bf":"Curvatura: {d2}, así que está cambiando de curvatura (punto de inflexión).","sw.i.bu":"Curvatura: {d2}, así que tiene forma de taza.","sw.i.bd":"Curvatura: {d2}, así que tiene forma de gorro.","sw.i.peak":"Tiene un pico en (1, 5) y baja hasta (3, 1); el valor más alto entre 0 y 5 es 21, en el extremo x = 5.","sw.i.try":"Pruébalo: mueve x a 1, 2 y 3 y mira cómo la pendiente y la curvatura cambian de signo.","sw.q.box":"De una hoja cuadrada de {k} cm de lado cortamos cuadrados de lado x en cada esquina y doblamos una caja abierta.","sw.q.fence":"Un granjero tiene {k} m de cerca para hacer un corral junto a un muro. Cada lado que sale del muro mide x m.","sw.q.can":"Una lata debe contener {k} mL. Su radio es r cm; la altura se ajusta para que el volumen no cambie.","sw.q.ball":"Una pelota se lanza hacia arriba a {k} m/s. Su altura cambia con el tiempo t.","sw.q.tank":"Un tanque empieza con {k} cm de agua. Durante 6 horas el agua entra y sale, así que el nivel h sube y baja.","sw.now":"Ahora {xl} = {x} {u} da {fl} = {f} {u2}.","sw.no":"Pero {xl} = {x} {u} no es posible aquí: debe estar entre {lo} y {hi}.","sw.noinf":"Pero {xl} = {x} {u} no es posible aquí: debe ser mayor que {lo}, de cualquier tamaño.","sw.idea":"En el <b>mejor</b> punto (el más alto o el más bajo) la gráfica queda plana un instante: su pendiente (ritmo de cambio, f′) es <b>0</b>.","sw.sl":"Pendiente ahora: {d}.","sw.sl.0":"Es 0: ¡estás en el mejor punto!","sw.sl.pmax":"Positiva, así que un valor mayor todavía ayuda.","sw.sl.pmin":"Positiva, así que es mejor un valor menor.","sw.sl.nmax":"Negativa, así que es mejor un valor menor.","sw.sl.nmin":"Negativa, así que es mejor un valor mayor.","sw.tank":"La pendiente es 0 en t = 2 h (un máximo local) y en t = 4 h (un mínimo local). Pero revisa también los extremos: en t = 6 h el nivel es {fs} cm, el más alto de todos.","sw.best.max":"Pendiente = 0 en {xl} = <b>{xs} {u}</b>, lo que da el mayor valor de {fl}: <b>{fs} {u2}</b>.","sw.best.min":"Pendiente = 0 en {xl} = <b>{xs} {u}</b>, lo que da el menor valor de {fl}: <b>{fs} {u2}</b>.","sw.try.max":"Pruébalo: mueve el control de {xl} y mira cómo el punto de la gráfica sube a lo más alto de la curva.","sw.try.min":"Pruébalo: mueve el control de {xl} y mira cómo el punto de la gráfica baja a lo más bajo de la curva.",
  "v.shape":"forma en x","v.absI":"en [0, 5]","w.inc":"creciente","w.dec":"decreciente","w.stat":"estacionaria","w.cu":"cóncava hacia arriba","w.cd":"cóncava hacia abajo","w.ip":"punto de inflexión","w.max":"máx","w.min":"mín","u.inf":"concavidad e inflexión","ti1u":"En x = {x}, f′ = {d} > 0, así que f crece aquí.","ti1d":"En x = {x}, f′ = {d} < 0, así que f decrece aquí.","ti1s":"En x = {x}, f′ = 0: un punto estacionario.","ti2u":"f″ = {d2} > 0: cóncava hacia arriba (∪), la tangente queda debajo de la curva.","ti2d":"f″ = {d2} < 0: cóncava hacia abajo (∩), la tangente queda encima de la curva.","ti2p":"f″ = 0 y cambia de signo aquí: un punto de inflexión, donde cambia la curvatura.","ti3":"Criterio de la primera derivada: f′ pasa de + a − en x = 1 (máximo local 5) y de − a + en x = 3 (mínimo local 1). La segunda derivada coincide: f″(1) = −6 < 0, f″(3) = 6 > 0.","ti4":"La concavidad cambia en x = 2, donde f″ = 0 cambia de signo: punto de inflexión (2, 3). Pregunta: ¿todo punto con f″ = 0 es de inflexión? (No: x⁴ en 0.)","tevt":"Teorema del valor extremo: una f continua en un intervalo cerrado [a, b] tiene máximo y mínimo absolutos. Candidatos: los puntos críticos (f′ = 0 o no existe) y los dos extremos; compara sus valores de f.","qi1":"En la pizarra: f(x) = x³ − 6x² + 9x + 1. Halla f′({x}) y f″({x}) y di si f crece o decrece y si es cóncava hacia arriba o hacia abajo ahí.","qfd":"Usa el criterio de la primera derivada en f(x) = x³ − {aa}x.","sfd":"Signo de f′: + si x < −{a}, − entre medio, + si x > {a}.","afd":"máximo local {M} en x = −{a}; mínimo local {m} en x = {a}","qinf":"Halla el punto de inflexión de f(x) = x³ − {b}x².","qevt":"Halla el máximo y el mínimo absolutos de f(x) = x² − {c}x en [0, {d}].","sevt":"Compara el punto crítico con los dos extremos.","aevt":"máx {M} en x = {xm}; mín {m} en x = {xn}",
  "p.mode":"curva",
  "ex.tank":"💧 Nivel de un tanque de agua en 6 horas",
  "tank.k":"nivel inicial L₀",
  "tank.x":"tiempo t",
  "tank.f":"nivel del agua h",
  "v.inc":"creciente en (f′ > 0)",
  "v.dec":"decreciente en (f′ < 0)",
  "c.lmax":"máx. local",
  "c.lmin":"mín. local",
  "t3.tank":"h′(t) = 0 en t = 2 h (un máximo local, {f2}) y en t = 4 h (un mínimo local, {f4}).",
  "t4.tank":"Pregunta: un grifo llena el tanque y una bomba lo vacía a ritmos que cambian. ¿Cuándo está el agua más alta en estas 6 horas, y cuándo más baja?",
  "t5":"Creciente y decreciente: donde f′ > 0 la magnitud «{fn}» sube, donde f′ < 0 baja. Aquí sube en {inc} y baja en {dec}; gira donde f′ = 0.",
  "t6max":"Criterio de la segunda derivada: f″ = {d2} en el punto de giro es negativa (la curva se dobla hacia abajo, ∩), así que {xs} da un máximo local.",
  "t6min":"Criterio de la segunda derivada: f″ = {d2} en el punto de giro es positiva (la curva se dobla hacia arriba, ∪), así que {xs} da un mínimo local.",
  "t6.tank":"Criterio de la segunda derivada: h″(t) = 6t − 18, luego h″(2) = −6 < 0 (máximo local) y h″(4) = +6 > 0 (mínimo local). Si f″ = 0 el criterio no decide: vuelve al signo de f′.",
  "t7":"En un intervalo cerrado [{a}, {b}] revisa también los extremos: f({a}) = {fa}, f({b}) = {fb} y en el punto de giro {fs}. El mayor es el máximo absoluto y el menor, el mínimo absoluto.",
  "t7.can":"Aquí r puede ser cualquier número positivo (no hay intervalo cerrado): S crece sin límite cuando r → 0 o r → ∞, así que el único punto de giro es el mínimo absoluto.",
  "t7.tank":"Intervalo cerrado [0, 6]: h(0) = {f0}, h(2) = {f2}, h(4) = {f4}, h(6) = {f6}. El máximo local a las 2 h no es el nivel más alto; lo es el extremo t = 6 h. El mínimo absoluto es el inicio, t = 0. Revisa siempre los extremos.",
  "q5":"Halla los intervalos donde f(x) = {f} es creciente y decreciente.",
  "s5":"f′ > 0 para x < {a} y x > {b}; f′ < 0 entre {a} y {b}",
  "a5":"creciente en (−∞, {a}) y ({b}, ∞); decreciente en ({a}, {b})",
  "q6":"Usa el criterio de la segunda derivada para hallar el máximo local y el mínimo local de f(x) = {f}.",
  "a6":"máximo local f({a}) = {fa}; mínimo local f({b}) = {fb}",
  "q7":"Halla el máximo y el mínimo absolutos de f(x) = {f} en el intervalo cerrado [0, {e}].",
  "a7":"máximo absoluto {M} en x = {xM}; mínimo absoluto {m} en x = {xm}",
  "name":"Máximos y mínimos (optimización)",
  "fsub":"en el mejor punto la pendiente es cero: la tangente es horizontal",
  "idea":"Para hacer algo lo más grande o lo más pequeño posible, busca dónde su razón de cambio f′(x) se hace cero.",
  "p.k":"cantidad dada","p.x":"tu elección x",
  "ex.box":"📦 La caja más grande de una hoja","ex.fence":"🐑 Cerca para el corral más grande","ex.can":"🥫 La lata más barata","ex.ball":"⚽ Punto más alto de la pelota",
  "box.k":"lado de la hoja L","box.x":"corte x","box.f":"volumen de la caja V",
  "fence.k":"largo de la cerca P","fence.x":"lado desde la pared x","fence.f":"área del corral A",
  "can.k":"volumen de la lata V","can.x":"radio r","can.f":"área de metal S",
  "ball.k":"velocidad de lanzamiento u","ball.x":"tiempo t","ball.f":"altura h",
  "v.bmax":"lo mejor (máximo)","v.bmin":"lo mejor (mínimo)",
  "t1":"Prueba {xn} = {x}: el valor de {fn} es {f}.",
  "t1x":"{xn} = {x} no es posible aquí: debe estar entre {a} y {b}.",
  "t2a":"Aquí la pendiente es f′ = {d} (positiva): {fn} todavía sube al crecer x.",
  "t2b":"Aquí la pendiente es f′ = {d} (negativa): {fn} baja al crecer x.",
  "t2c":"Aquí la pendiente es 0: este es el punto de giro.",
  "t2x":"Elige x entre {a} y {b}",
  "t3max":"Punto de giro donde f′(x) = 0: {xn} = {xs} da el mayor valor de {fn}, {fs}.",
  "t3min":"Punto de giro donde f′(x) = 0: {xn} = {xs} da el menor valor de {fn}, {fs}.",
  "t4.box":"Pregunta: ¿por qué no cortar cuadrados diminutos o enormes? Los diminutos dan una bandeja plana; los enormes no dejan fondo. El mejor corte siempre es L ÷ 6.",
  "t4.fence":"Con una pared como un lado, el mejor corral es el doble de ancho que de fondo: x = P ÷ 4.",
  "t4.can":"La lata cerrada más barata tiene altura = diámetro (aquí h = {h} cm). Las reales son más altas por los bordes, la etiqueta y para agarrarlas bien.",
  "t4.ball":"En el punto más alto la pelota se detiene un instante: su velocidad, la pendiente de h(t), es cero.",
  "q1":"En la pizarra: {kn} = {k}. ¿Qué {xn} da el valor {mm} de {fn}, y cuánto es? (Probaste {x}.)",
  "q2":"De las esquinas de una hoja cuadrada de {L} cm de lado se cortan cuadrados iguales y se doblan los lados para formar una caja abierta. ¿Qué corte da el mayor volumen?",
  "a2":"corte x = {x} cm; volumen máximo {V} cm³",
  "q3":"Dos números suman {S}. Hállalos si su producto debe ser lo más grande posible.",
  "a3":"{a} y {a}; producto máximo {P}",
  "q4":"Una pelota se lanza verticalmente hacia arriba a {u} m/s (usa g = 10 m/s²). Halla su altura máxima.",
  "c.max":"máximo","c.min":"mínimo","c.no":"no es posible"
 },
 hi:{
   "sw.i.q":"हम x = 0 से 5 तक वक्र f(x) = x³ − 6x² + 9x + 1 देखते हैं। x = {x} पर f = {f}।","sw.i.idea":"<b>ढाल</b> (f′) बताती है कि वक्र ऊपर जा रहा है या नीचे; <b>मोड़</b> (f″) बताता है कि वक्र कटोरी (ऊपर) जैसा मुड़ा है या टोपी (नीचे) जैसा।","sw.i.sf":"यहाँ ढाल: {d}, इसलिए वक्र सपाट है (वर्तन बिंदु)।","sw.i.su":"यहाँ ढाल: {d}, इसलिए वक्र ऊपर जा रहा है।","sw.i.sd":"यहाँ ढाल: {d}, इसलिए वक्र नीचे जा रहा है।","sw.i.bf":"मोड़: {d2}, इसलिए यहाँ मोड़ बदल रहा है (नति परिवर्तन बिंदु)।","sw.i.bu":"मोड़: {d2}, इसलिए यह कटोरी जैसा है।","sw.i.bd":"मोड़: {d2}, इसलिए यह टोपी जैसा है।","sw.i.peak":"यह (1, 5) पर शिखर बनाता है और (3, 1) तक गिरता है; 0 से 5 पर सबसे बड़ा मान 21 है, सिरे x = 5 पर।","sw.i.try":"करके देखिए: x को 1, 2 और 3 पर ले जाइए और ढाल व मोड़ का चिह्न बदलते देखिए।","sw.q.box":"{k} cm चौड़ी एक वर्गाकार शीट के हर कोने से x भुजा के वर्ग काटकर हम एक खुला डिब्बा मोड़ते हैं।","sw.q.fence":"एक किसान के पास दीवार के सहारे बाड़ा बनाने के लिए {k} m बाड़ है। दीवार से बाहर जाने वाली हर भुजा x m है।","sw.q.can":"एक डिब्बे में {k} mL आना चाहिए। उसकी त्रिज्या r cm है; ऊँचाई ऐसे बदलती है कि आयतन वही रहे।","sw.q.ball":"एक गेंद {k} m/s से सीधी ऊपर फेंकी जाती है। उसकी ऊँचाई समय t के साथ बदलती है।","sw.q.tank":"एक टंकी में शुरू में {k} cm पानी है। 6 घंटों में पानी आता और जाता है, इसलिए स्तर h ऊपर-नीचे होता है।","sw.now":"अभी {xl} = {x} {u} लेने पर {fl} = {f} {u2}।","sw.no":"पर {xl} = {x} {u} यहाँ संभव नहीं: यह {lo} और {hi} के बीच होना चाहिए।","sw.noinf":"पर {xl} = {x} {u} यहाँ संभव नहीं: यह {lo} से बड़ा होना चाहिए, कितना भी बड़ा।","sw.idea":"<b>सबसे अच्छे</b> बिंदु (सबसे ऊँचे या सबसे नीचे) पर ग्राफ़ एक पल के लिए सपाट होता है: उसकी ढाल (बदलाव की दर, f′) <b>0</b> होती है।","sw.sl":"अभी ढाल: {d}।","sw.sl.0":"यह 0 है: आप सबसे अच्छे बिंदु पर हैं!","sw.sl.pmax":"धनात्मक, इसलिए बड़ा मान अभी भी मदद करता है।","sw.sl.pmin":"धनात्मक, इसलिए छोटा मान बेहतर है।","sw.sl.nmax":"ऋणात्मक, इसलिए छोटा मान बेहतर है।","sw.sl.nmin":"ऋणात्मक, इसलिए बड़ा मान बेहतर है।","sw.tank":"t = 2 h (स्थानीय ऊँचाई) और t = 4 h (स्थानीय निचाई) पर ढाल 0 है। पर सिरों को भी जाँचिए: t = 6 h पर स्तर {fs} cm है, सबसे ऊँचा।","sw.best.max":"ढाल = 0 जब {xl} = <b>{xs} {u}</b>; तब {fl} सबसे बड़ा होता है: <b>{fs} {u2}</b>।","sw.best.min":"ढाल = 0 जब {xl} = <b>{xs} {u}</b>; तब {fl} सबसे छोटा होता है: <b>{fs} {u2}</b>।","sw.try.max":"करके देखिए: स्लाइडर से {xl} बदलिए और ग्राफ़ पर बिंदु को वक्र के सबसे ऊपर जाते देखिए।","sw.try.min":"करके देखिए: स्लाइडर से {xl} बदलिए और ग्राफ़ पर बिंदु को वक्र के सबसे नीचे जाते देखिए।",
  "v.shape":"x पर आकार","v.absI":"[0, 5] पर","w.inc":"वर्धमान","w.dec":"ह्रासमान","w.stat":"स्थिर बिंदु","w.cu":"ऊपर की ओर अवतल","w.cd":"नीचे की ओर अवतल","w.ip":"नति परिवर्तन बिंदु","w.max":"उच्चतम","w.min":"निम्नतम","u.inf":"अवतलता और नति परिवर्तन","ti1u":"x = {x} पर f′ = {d} > 0, इसलिए यहाँ f वर्धमान है।","ti1d":"x = {x} पर f′ = {d} < 0, इसलिए यहाँ f ह्रासमान है।","ti1s":"x = {x} पर f′ = 0: एक स्थिर बिंदु।","ti2u":"f″ = {d2} > 0: ऊपर की ओर अवतल (∪), स्पर्शरेखा वक्र के नीचे है।","ti2d":"f″ = {d2} < 0: नीचे की ओर अवतल (∩), स्पर्शरेखा वक्र के ऊपर है।","ti2p":"f″ = 0 है और यहाँ चिह्न बदलता है: नति परिवर्तन बिंदु, जहाँ मोड़ बदलता है।","ti3":"प्रथम अवकलज परीक्षण: x = 1 पर f′, + से − (स्थानीय उच्चतम 5) और x = 3 पर − से + (स्थानीय निम्नतम 1)। द्वितीय अवकलज परीक्षण भी यही कहता है: f″(1) = −6 < 0, f″(3) = 6 > 0।","ti4":"अवतलता x = 2 पर बदलती है, जहाँ f″ = 0 चिह्न बदलता है: नति परिवर्तन बिंदु (2, 3)। पूछें: क्या f″ = 0 वाला हर बिंदु नति परिवर्तन बिंदु है? (नहीं: 0 पर x⁴।)","tevt":"चरम मान प्रमेय: बंद अंतराल [a, b] पर संतत f का निरपेक्ष उच्चतम और निम्नतम होता है। उम्मीदवार: क्रांतिक बिंदु (f′ = 0 या अपरिभाषित) और दोनों सिरे — उनके f मानों की तुलना करें।","qi1":"बोर्ड पर: f(x) = x³ − 6x² + 9x + 1। f′({x}) और f″({x}) ज्ञात करें, और बताएँ कि वहाँ f वर्धमान है या ह्रासमान, ऊपर या नीचे अवतल।","qfd":"f(x) = x³ − {aa}x पर प्रथम अवकलज परीक्षण लगाएँ।","sfd":"f′ का चिह्न: x < −{a} पर +, बीच में −, x > {a} पर +।","afd":"x = −{a} पर स्थानीय उच्चतम {M}; x = {a} पर स्थानीय निम्नतम {m}","qinf":"f(x) = x³ − {b}x² का नति परिवर्तन बिंदु ज्ञात करें।","qevt":"[0, {d}] पर f(x) = x² − {c}x का निरपेक्ष उच्चतम और निम्नतम ज्ञात करें।","sevt":"क्रांतिक बिंदु की तुलना दोनों सिरों से करें।","aevt":"x = {xm} पर उच्चतम {M}; x = {xn} पर निम्नतम {m}",
  "p.mode":"वक्र",
  "ex.tank":"💧 6 घंटों में पानी की टंकी का स्तर",
  "tank.k":"आरंभिक स्तर L₀",
  "tank.x":"समय t",
  "tank.f":"पानी का स्तर h",
  "v.inc":"वर्धमान (f′ > 0)",
  "v.dec":"ह्रासमान (f′ < 0)",
  "c.lmax":"स्थानीय उच्चिष्ठ",
  "c.lmin":"स्थानीय निम्निष्ठ",
  "t3.tank":"t = 2 घंटे पर h′(t) = 0 (स्थानीय उच्चिष्ठ, {f2}) और t = 4 घंटे पर (स्थानीय निम्निष्ठ, {f4})।",
  "t4.tank":"पूछिए: नल टंकी भरता है और पंप बदलती दर से खाली करता है। इन 6 घंटों में पानी सबसे ऊँचा कब है और सबसे नीचा कब?",
  "t5":"वर्धमान और ह्रासमान: जहाँ f′ > 0 वहाँ {fn} बढ़ता है, जहाँ f′ < 0 वहाँ घटता है। यहाँ यह {inc} पर बढ़ता है और {dec} पर घटता है; f′ = 0 पर मुड़ता है।",
  "t6max":"द्वितीय अवकलज परीक्षण: मोड़ बिंदु पर f″ = {d2} ऋणात्मक है (वक्र ∩ जैसा नीचे मुड़ता है), इसलिए {xs} पर स्थानीय उच्चिष्ठ है।",
  "t6min":"द्वितीय अवकलज परीक्षण: मोड़ बिंदु पर f″ = {d2} धनात्मक है (वक्र ∪ जैसा ऊपर मुड़ता है), इसलिए {xs} पर स्थानीय निम्निष्ठ है।",
  "t6.tank":"द्वितीय अवकलज परीक्षण: h″(t) = 6t − 18, अतः h″(2) = −6 < 0 (स्थानीय उच्चिष्ठ) और h″(4) = +6 > 0 (स्थानीय निम्निष्ठ)। यदि f″ = 0 हो तो परीक्षण कुछ नहीं बताता: f′ का चिह्न देखिए।",
  "t7":"संवृत अंतराल [{a}, {b}] में सिरों को भी जाँचिए: f({a}) = {fa}, f({b}) = {fb}, और मोड़ बिंदु पर {fs}। इनमें सबसे बड़ा निरपेक्ष उच्चिष्ठ है, सबसे छोटा निरपेक्ष निम्निष्ठ।",
  "t7.can":"यहाँ r कोई भी धनात्मक संख्या हो सकती है (संवृत अंतराल नहीं): r → 0 या r → ∞ पर S असीमित बढ़ता है, इसलिए एकमात्र मोड़ बिंदु ही निरपेक्ष निम्निष्ठ है।",
  "t7.tank":"संवृत अंतराल [0, 6]: h(0) = {f0}, h(2) = {f2}, h(4) = {f4}, h(6) = {f6}। 2 घंटे का स्थानीय उच्चिष्ठ सबसे ऊँचा स्तर नहीं है; सिरा t = 6 घंटे है। निरपेक्ष निम्निष्ठ आरंभ t = 0 पर है। सिरों को हमेशा जाँचिए।",
  "q5":"वे अंतराल ज्ञात कीजिए जिनमें f(x) = {f} वर्धमान और ह्रासमान है।",
  "s5":"x < {a} और x > {b} के लिए f′ > 0; {a} और {b} के बीच f′ < 0",
  "a5":"(−∞, {a}) और ({b}, ∞) में वर्धमान; ({a}, {b}) में ह्रासमान",
  "q6":"द्वितीय अवकलज परीक्षण से f(x) = {f} का स्थानीय उच्चिष्ठ और स्थानीय निम्निष्ठ ज्ञात कीजिए।",
  "a6":"स्थानीय उच्चिष्ठ f({a}) = {fa}; स्थानीय निम्निष्ठ f({b}) = {fb}",
  "q7":"संवृत अंतराल [0, {e}] में f(x) = {f} का निरपेक्ष उच्चिष्ठ और निरपेक्ष निम्निष्ठ ज्ञात कीजिए।",
  "a7":"x = {xM} पर निरपेक्ष उच्चिष्ठ {M}; x = {xm} पर निरपेक्ष निम्निष्ठ {m}",
  "name":"उच्चिष्ठ और निम्निष्ठ (इष्टतमीकरण)",
  "fsub":"सबसे अच्छे बिंदु पर ढाल शून्य होती है: स्पर्श रेखा क्षैतिज होती है",
  "idea":"किसी चीज़ को जितना हो सके बड़ा या छोटा बनाने के लिए वह बिंदु खोजिए जहाँ उसकी परिवर्तन दर f′(x) शून्य हो जाती है।",
  "p.k":"दी गई मात्रा","p.x":"आपका चुनाव x",
  "ex.box":"📦 चादर से सबसे बड़ा डिब्बा","ex.fence":"🐑 सबसे बड़े बाड़े के लिए बाड़","ex.can":"🥫 सबसे सस्ता पेय डिब्बा","ex.ball":"⚽ गेंद का सबसे ऊँचा बिंदु",
  "box.k":"चादर की भुजा L","box.x":"कटा भाग x","box.f":"डिब्बे का आयतन V",
  "fence.k":"बाड़ की लंबाई P","fence.x":"दीवार से बाहर की भुजा x","fence.f":"बाड़े का क्षेत्रफल A",
  "can.k":"डिब्बे का आयतन V","can.x":"त्रिज्या r","can.f":"धातु का क्षेत्रफल S",
  "ball.k":"फेंकने की चाल u","ball.x":"समय t","ball.f":"ऊँचाई h",
  "v.bmax":"सबसे अच्छा (अधिकतम)","v.bmin":"सबसे अच्छा (न्यूनतम)",
  "t1":"{xn} = {x} लेकर देखिए: {fn} = {f}।",
  "t1x":"{xn} = {x} यहाँ संभव नहीं: यह {a} और {b} के बीच होना चाहिए।",
  "t2a":"यहाँ ढाल f′ = {d} (धनात्मक) है: x बढ़ने पर {fn} अभी भी बढ़ रहा है।",
  "t2b":"यहाँ ढाल f′ = {d} (ऋणात्मक) है: x बढ़ने पर {fn} घट रहा है।",
  "t2c":"यहाँ ढाल 0 है: यही वर्तन बिंदु है।",
  "t2x":"x को {a} और {b} के बीच चुनिए",
  "t3max":"वर्तन बिंदु जहाँ f′(x) = 0: {xn} = {xs} पर {fn} सबसे बड़ा है, {fs}।",
  "t3min":"वर्तन बिंदु जहाँ f′(x) = 0: {xn} = {xs} पर {fn} सबसे छोटा है, {fs}।",
  "t4.box":"पूछिए: बहुत छोटे या बहुत बड़े वर्ग क्यों न काटें? छोटे कटाव से चपटी ट्रे बनती है, बड़े से तला ही नहीं बचता। सबसे अच्छा कटाव हमेशा L ÷ 6 है।",
  "t4.fence":"एक ओर दीवार हो तो सबसे अच्छा बाड़ा गहराई से दोगुना चौड़ा होता है: x = P ÷ 4।",
  "t4.can":"सबसे सस्ते बंद डिब्बे की ऊँचाई = व्यास होती है (यहाँ h = {h} cm)। असली डिब्बे किनारों, लेबल और पकड़ के लिए लंबे होते हैं।",
  "t4.ball":"सबसे ऊँचे बिंदु पर गेंद एक पल के लिए रुकती है: उसका वेग, यानी h(t) की ढाल, शून्य होता है।",
  "q1":"बोर्ड पर: {kn} = {k}। कौन-सा {xn} {mm} {fn} देगा, और वह कितना है? (आपने {x} लिया।)",
  "q2":"{L} cm भुजा वाली वर्गाकार चादर के कोनों से बराबर वर्ग काटकर किनारे मोड़े जाते हैं और खुला डिब्बा बनता है। किस कटाव से आयतन सबसे अधिक होगा?",
  "a2":"कटाव x = {x} cm; अधिकतम आयतन {V} cm³",
  "q3":"दो संख्याओं का योग {S} है। यदि उनका गुणनफल अधिकतम हो तो संख्याएँ ज्ञात कीजिए।",
  "a3":"{a} और {a}; अधिकतम गुणनफल {P}",
  "q4":"एक गेंद {u} m/s से सीधी ऊपर फेंकी गई (g = 10 m/s² लें)। उसकी अधिकतम ऊँचाई ज्ञात कीजिए।",
  "c.max":"अधिकतम","c.min":"न्यूनतम","c.no":"संभव नहीं"
 },
 te:{
   "sw.i.q":"x = 0 నుండి 5 వరకు వక్రం f(x) = x³ − 6x² + 9x + 1 ను చూద్దాం. x = {x} వద్ద f = {f}.","sw.i.idea":"<b>వాలు</b> (f′) వక్రం పైకి వెళ్తుందా కిందకా చెబుతుంది; <b>వంపు</b> (f″) వక్రం గిన్నెలా (పైకి) వంగిందా టోపీలా (కిందకి) వంగిందా చెబుతుంది.","sw.i.sf":"ఇక్కడ వాలు: {d}, కాబట్టి వక్రం చదునుగా ఉంది (మలుపు బిందువు).","sw.i.su":"ఇక్కడ వాలు: {d}, కాబట్టి వక్రం పైకి వెళ్తోంది.","sw.i.sd":"ఇక్కడ వాలు: {d}, కాబట్టి వక్రం కిందకి వెళ్తోంది.","sw.i.bf":"వంపు: {d2}, కాబట్టి ఇక్కడ వంపు మారుతోంది (వక్రత మార్పు బిందువు).","sw.i.bu":"వంపు: {d2}, కాబట్టి ఇది గిన్నె ఆకారంలో ఉంది.","sw.i.bd":"వంపు: {d2}, కాబట్టి ఇది టోపీ ఆకారంలో ఉంది.","sw.i.peak":"ఇది (1, 5) వద్ద శిఖరం చేరి (3, 1) వరకు దిగుతుంది; 0 నుండి 5 లో అతి పెద్ద విలువ 21, చివర x = 5 వద్ద.","sw.i.try":"ప్రయత్నించండి: x ను 1, 2, 3 కి జరిపి వాలు, వంపు గుర్తులు మారడం చూడండి.","sw.q.box":"{k} cm వెడల్పు ఉన్న చతురస్ర కాగితం ప్రతి మూల నుండి x భుజం గల చతురస్రాలు కోసి, తెరిచిన పెట్టెగా మడుస్తాం.","sw.q.fence":"గోడ పక్కన దొడ్డి కట్టడానికి ఒక రైతు దగ్గర {k} m కంచె ఉంది. గోడ నుండి బయటకు వెళ్ళే ప్రతి భుజం x m.","sw.q.can":"ఒక డబ్బాలో {k} mL పట్టాలి. దాని వ్యాసార్ధం r cm; ఘనపరిమాణం మారకుండా ఎత్తు సర్దుకుంటుంది.","sw.q.ball":"ఒక బంతిని {k} m/s వేగంతో నేరుగా పైకి విసిరారు. దాని ఎత్తు కాలం t తో మారుతుంది.","sw.q.tank":"ఒక ట్యాంకులో మొదట {k} cm నీరు ఉంది. 6 గంటల్లో నీరు లోపలికి, బయటకు ప్రవహిస్తుంది, కాబట్టి మట్టం h పైకీ కిందకీ మారుతుంది.","sw.now":"ఇప్పుడు {xl} = {x} {u} అయితే {fl} = {f} {u2}.","sw.no":"కానీ {xl} = {x} {u} ఇక్కడ సాధ్యం కాదు: ఇది {lo}, {hi} మధ్య ఉండాలి.","sw.noinf":"కానీ {xl} = {x} {u} ఇక్కడ సాధ్యం కాదు: ఇది {lo} కన్నా పెద్దగా, ఎంతైనా ఉండవచ్చు.","sw.idea":"<b>ఉత్తమ</b> బిందువు (అత్యధికం లేదా అత్యల్పం) వద్ద గ్రాఫ్ ఒక క్షణం చదునుగా ఉంటుంది: దాని వాలు (మార్పు రేటు, f′) <b>0</b>.","sw.sl":"ఇప్పటి వాలు: {d}.","sw.sl.0":"ఇది 0: మీరు ఉత్తమ బిందువు వద్ద ఉన్నారు!","sw.sl.pmax":"ధనాత్మకం, కాబట్టి ఇంకా పెద్ద విలువ మేలు చేస్తుంది.","sw.sl.pmin":"ధనాత్మకం, కాబట్టి చిన్న విలువ మంచిది.","sw.sl.nmax":"ఋణాత్మకం, కాబట్టి చిన్న విలువ మంచిది.","sw.sl.nmin":"ఋణాత్మకం, కాబట్టి పెద్ద విలువ మంచిది.","sw.tank":"t = 2 h (స్థానిక గరిష్ఠం), t = 4 h (స్థానిక కనిష్ఠం) వద్ద వాలు 0. కానీ చివరలనూ చూడండి: t = 6 h వద్ద మట్టం {fs} cm, అన్నిటికన్నా ఎక్కువ.","sw.best.max":"{xl} = <b>{xs} {u}</b> అయినప్పుడు వాలు = 0; అప్పుడు {fl} అతి పెద్దది: <b>{fs} {u2}</b>.","sw.best.min":"{xl} = <b>{xs} {u}</b> అయినప్పుడు వాలు = 0; అప్పుడు {fl} అతి చిన్నది: <b>{fs} {u2}</b>.","sw.try.max":"ప్రయత్నించండి: స్లైడర్‌తో {xl} మార్చి, గ్రాఫ్‌పై చుక్క వక్రం పైభాగానికి వెళ్ళడం చూడండి.","sw.try.min":"ప్రయత్నించండి: స్లైడర్‌తో {xl} మార్చి, గ్రాఫ్‌పై చుక్క వక్రం అడుగుభాగానికి వెళ్ళడం చూడండి.",
  "v.shape":"x వద్ద ఆకారం","v.absI":"[0, 5] పై","w.inc":"ఆరోహణ","w.dec":"అవరోహణ","w.stat":"స్థిర బిందువు","w.cu":"పైకి పుటాకారం","w.cd":"కిందకి పుటాకారం","w.ip":"వక్రత మార్పు బిందువు","w.max":"గరిష్ఠం","w.min":"కనిష్ఠం","u.inf":"పుటాకారత, వక్రత మార్పు","ti1u":"x = {x} వద్ద f′ = {d} > 0, కాబట్టి ఇక్కడ f ఆరోహణ.","ti1d":"x = {x} వద్ద f′ = {d} < 0, కాబట్టి ఇక్కడ f అవరోహణ.","ti1s":"x = {x} వద్ద f′ = 0: స్థిర బిందువు.","ti2u":"f″ = {d2} > 0: పైకి పుటాకారం (∪), స్పర్శరేఖ వక్రం కింద ఉంటుంది.","ti2d":"f″ = {d2} < 0: కిందకి పుటాకారం (∩), స్పర్శరేఖ వక్రం పైన ఉంటుంది.","ti2p":"f″ = 0, ఇక్కడ గుర్తు మారుతుంది: వక్రత మార్పు బిందువు, వంపు దిశ మారే చోటు.","ti3":"ప్రథమ అవకలజ పరీక్ష: x = 1 వద్ద f′ + నుంచి − (స్థానిక గరిష్ఠం 5), x = 3 వద్ద − నుంచి + (స్థానిక కనిష్ఠం 1). ద్వితీయ అవకలజ పరీక్ష కూడా అంగీకరిస్తుంది: f″(1) = −6 < 0, f″(3) = 6 > 0.","ti4":"పుటాకారత x = 2 వద్ద మారుతుంది, అక్కడ f″ = 0 గుర్తు మారుతుంది: వక్రత మార్పు బిందువు (2, 3). అడగండి: f″ = 0 ఉన్న ప్రతి బిందువూ వక్రత మార్పు బిందువా? (కాదు: 0 వద్ద x⁴.)","tevt":"అంత్య విలువ సిద్ధాంతం: సంవృత అంతరం [a, b] పై అవిచ్ఛిన్న f కి పరమ గరిష్ఠం, కనిష్ఠం ఉంటాయి. అభ్యర్థులు: సందిగ్ధ బిందువులు (f′ = 0 లేదా నిర్వచించబడని) మరియు రెండు అంత్య బిందువులు — వాటి f విలువలు పోల్చండి.","qi1":"బోర్డుపై: f(x) = x³ − 6x² + 9x + 1. f′({x}), f″({x}) కనుగొని, అక్కడ f ఆరోహణా అవరోహణా, పైకి లేదా కిందకి పుటాకారమా చెప్పండి.","qfd":"f(x) = x³ − {aa}x పై ప్రథమ అవకలజ పరీక్ష వాడండి.","sfd":"f′ గుర్తు: x < −{a} అయితే +, మధ్యలో −, x > {a} అయితే +.","afd":"x = −{a} వద్ద స్థానిక గరిష్ఠం {M}; x = {a} వద్ద స్థానిక కనిష్ఠం {m}","qinf":"f(x) = x³ − {b}x² వక్రత మార్పు బిందువు కనుగొనండి.","qevt":"[0, {d}] పై f(x) = x² − {c}x పరమ గరిష్ఠం, కనిష్ఠం కనుగొనండి.","sevt":"సందిగ్ధ బిందువును రెండు అంత్య బిందువులతో పోల్చండి.","aevt":"x = {xm} వద్ద గరిష్ఠం {M}; x = {xn} వద్ద కనిష్ఠం {m}",
  "p.mode":"వక్రం",
  "ex.tank":"💧 6 గంటల్లో నీటి ట్యాంకు మట్టం",
  "tank.k":"మొదటి మట్టం L₀",
  "tank.x":"కాలం t",
  "tank.f":"నీటి మట్టం h",
  "v.inc":"ఆరోహణం (f′ > 0)",
  "v.dec":"అవరోహణం (f′ < 0)",
  "c.lmax":"స్థానిక గరిష్ఠం",
  "c.lmin":"స్థానిక కనిష్ఠం",
  "t3.tank":"t = 2 గంటల వద్ద h′(t) = 0 (స్థానిక గరిష్ఠం, {f2}), t = 4 గంటల వద్ద కూడా (స్థానిక కనిష్ఠం, {f4}).",
  "t4.tank":"అడగండి: కుళాయి ట్యాంకును నింపుతుంది, పంపు మారే రేటుతో ఖాళీ చేస్తుంది. ఈ 6 గంటల్లో నీరు ఎప్పుడు అత్యధికం, ఎప్పుడు అత్యల్పం?",
  "t5":"ఆరోహణ, అవరోహణ: f′ > 0 అయిన చోట {fn} పెరుగుతుంది, f′ < 0 అయిన చోట తగ్గుతుంది. ఇక్కడ {inc} లో పెరుగుతుంది, {dec} లో తగ్గుతుంది; f′ = 0 వద్ద మలుపు తిరుగుతుంది.",
  "t6max":"రెండో అవకలజ పరీక్ష: మలుపు బిందువు వద్ద f″ = {d2} ఋణాత్మకం (వక్రం ∩ లా కిందికి వంగుతుంది), కాబట్టి {xs} స్థానిక గరిష్ఠాన్ని ఇస్తుంది.",
  "t6min":"రెండో అవకలజ పరీక్ష: మలుపు బిందువు వద్ద f″ = {d2} ధనాత్మకం (వక్రం ∪ లా పైకి వంగుతుంది), కాబట్టి {xs} స్థానిక కనిష్ఠాన్ని ఇస్తుంది.",
  "t6.tank":"రెండో అవకలజ పరీక్ష: h″(t) = 6t − 18, కాబట్టి h″(2) = −6 < 0 (స్థానిక గరిష్ఠం), h″(4) = +6 > 0 (స్థానిక కనిష్ఠం). f″ = 0 అయితే పరీక్ష ఏమీ చెప్పదు: f′ గుర్తును చూడండి.",
  "t7":"సంవృత అంతరం [{a}, {b}] లో అంత్య బిందువులను కూడా చూడండి: f({a}) = {fa}, f({b}) = {fb}, మలుపు బిందువు వద్ద {fs}. వీటిలో పెద్దది పరమ గరిష్ఠం, చిన్నది పరమ కనిష్ఠం.",
  "t7.can":"ఇక్కడ r ఏ ధన సంఖ్య అయినా కావచ్చు (సంవృత అంతరం లేదు): r → 0 లేదా r → ∞ అయితే S అపరిమితంగా పెరుగుతుంది, కాబట్టి ఒకే మలుపు బిందువే పరమ కనిష్ఠం.",
  "t7.tank":"సంవృత అంతరం [0, 6]: h(0) = {f0}, h(2) = {f2}, h(4) = {f4}, h(6) = {f6}. 2 గంటల స్థానిక గరిష్ఠం అత్యధిక మట్టం కాదు; అంత్య బిందువు t = 6 గంటలు. పరమ కనిష్ఠం మొదట t = 0. అంత్య బిందువులను ఎప్పుడూ చూడండి.",
  "q5":"f(x) = {f} ఆరోహణ, అవరోహణ అయ్యే అంతరాలను కనుగొనండి.",
  "s5":"x < {a}, x > {b} లకు f′ > 0; {a}, {b} మధ్య f′ < 0",
  "a5":"(−∞, {a}), ({b}, ∞) లో ఆరోహణం; ({a}, {b}) లో అవరోహణం",
  "q6":"రెండో అవకలజ పరీక్షతో f(x) = {f} యొక్క స్థానిక గరిష్ఠం, స్థానిక కనిష్ఠం కనుగొనండి.",
  "a6":"స్థానిక గరిష్ఠం f({a}) = {fa}; స్థానిక కనిష్ఠం f({b}) = {fb}",
  "q7":"సంవృత అంతరం [0, {e}] లో f(x) = {f} యొక్క పరమ గరిష్ఠం, పరమ కనిష్ఠం కనుగొనండి.",
  "a7":"x = {xM} వద్ద పరమ గరిష్ఠం {M}; x = {xm} వద్ద పరమ కనిష్ఠం {m}",
  "name":"గరిష్ఠాలు, కనిష్ఠాలు (ఇష్టతమీకరణం)",
  "fsub":"ఉత్తమ బిందువు వద్ద వాలు సున్నా: స్పర్శరేఖ సమాంతరంగా ఉంటుంది",
  "idea":"ఏదైనా వీలైనంత పెద్దదిగా లేదా చిన్నదిగా చేయాలంటే, దాని మార్పు రేటు f′(x) సున్నా అయ్యే చోటు కనుగొనండి.",
  "p.k":"ఇచ్చిన పరిమాణం","p.x":"మీ ఎంపిక x",
  "ex.box":"📦 రేకుతో అతి పెద్ద పెట్టె","ex.fence":"🐑 అతి పెద్ద దొడ్డికి కంచె","ex.can":"🥫 చౌకైన పానీయ డబ్బా","ex.ball":"⚽ బంతి అత్యధిక ఎత్తు",
  "box.k":"రేకు భుజం L","box.x":"కత్తిరింపు x","box.f":"పెట్టె ఘనపరిమాణం V",
  "fence.k":"కంచె పొడవు P","fence.x":"గోడ నుండి బయటి భుజం x","fence.f":"దొడ్డి వైశాల్యం A",
  "can.k":"డబ్బా ఘనపరిమాణం V","can.x":"వ్యాసార్ధం r","can.f":"లోహ వైశాల్యం S",
  "ball.k":"విసిరే వేగం u","ball.x":"కాలం t","ball.f":"ఎత్తు h",
  "v.bmax":"ఉత్తమం (గరిష్ఠం)","v.bmin":"ఉత్తమం (కనిష్ఠం)",
  "t1":"{xn} = {x} తీసుకోండి: {fn} = {f}.",
  "t1x":"{xn} = {x} ఇక్కడ సాధ్యం కాదు: ఇది {a}, {b} ల మధ్య ఉండాలి.",
  "t2a":"ఇక్కడ వాలు f′ = {d} (ధనాత్మకం): x పెరిగితే {fn} ఇంకా పెరుగుతోంది.",
  "t2b":"ఇక్కడ వాలు f′ = {d} (ఋణాత్మకం): x పెరిగితే {fn} తగ్గుతోంది.",
  "t2c":"ఇక్కడ వాలు 0: ఇదే మలుపు బిందువు.",
  "t2x":"x ను {a}, {b} ల మధ్య ఎంచుకోండి",
  "t3max":"f′(x) = 0 అయ్యే మలుపు బిందువు: {xn} = {xs} వద్ద {fn} అతి పెద్దది, {fs}.",
  "t3min":"f′(x) = 0 అయ్యే మలుపు బిందువు: {xn} = {xs} వద్ద {fn} అతి చిన్నది, {fs}.",
  "t4.box":"అడగండి: చాలా చిన్న లేదా చాలా పెద్ద చతురస్రాలు ఎందుకు కోయకూడదు? చిన్నవి చదునైన పళ్ళెం ఇస్తాయి; పెద్దవి అడుగే మిగల్చవు. ఉత్తమ కత్తిరింపు ఎప్పుడూ L ÷ 6.",
  "t4.fence":"ఒక వైపు గోడ ఉంటే, ఉత్తమ దొడ్డి లోతుకు రెట్టింపు వెడల్పు ఉంటుంది: x = P ÷ 4.",
  "t4.can":"అతి చౌకైన మూసిన డబ్బా ఎత్తు = వ్యాసం (ఇక్కడ h = {h} cm). నిజమైన డబ్బాలు అంచులు, లేబుల్, పట్టు కోసం పొడవుగా ఉంటాయి.",
  "t4.ball":"అత్యధిక ఎత్తు వద్ద బంతి ఒక్క క్షణం ఆగుతుంది: దాని వేగం, అంటే h(t) వాలు, సున్నా.",
  "q1":"బోర్డుపై: {kn} = {k}. ఏ {xn} {mm} {fn} ఇస్తుంది, అది ఎంత? (మీరు {x} తీసుకున్నారు.)",
  "q2":"{L} cm భుజం గల చతురస్ర రేకు మూలల నుండి సమాన చతురస్రాలు కోసి, అంచులు మడిచి మూత లేని పెట్టె చేస్తారు. ఏ కత్తిరింపుతో ఘనపరిమాణం గరిష్ఠం?",
  "a2":"కత్తిరింపు x = {x} cm; గరిష్ఠ ఘనపరిమాణం {V} cm³",
  "q3":"రెండు సంఖ్యల మొత్తం {S}. వాటి లబ్ధం గరిష్ఠం కావాలంటే ఆ సంఖ్యలు కనుగొనండి.",
  "a3":"{a}, {a}; గరిష్ఠ లబ్ధం {P}",
  "q4":"ఒక బంతిని {u} m/s వేగంతో నిలువుగా పైకి విసిరారు (g = 10 m/s² తీసుకోండి). దాని గరిష్ఠ ఎత్తు కనుగొనండి.",
  "c.max":"గరిష్ఠం","c.min":"కనిష్ఠం","c.no":"సాధ్యం కాదు"
 },
 ta:{
   "sw.i.q":"x = 0 முதல் 5 வரை f(x) = x³ − 6x² + 9x + 1 என்ற வளைவரையைப் பார்க்கிறோம். x = {x} ஆகும்போது f = {f}.","sw.i.idea":"<b>சாய்வு</b> (f′) வளைவரை மேலே போகிறதா கீழே போகிறதா என்று சொல்லும்; <b>வளைவு</b> (f″) அது கிண்ணம் போல (மேலே) வளைகிறதா தொப்பி போல (கீழே) வளைகிறதா என்று சொல்லும்.","sw.i.sf":"இங்கே சாய்வு: {d}, எனவே வளைவரை தட்டையாக உள்ளது (திருப்புப் புள்ளி).","sw.i.su":"இங்கே சாய்வு: {d}, எனவே வளைவரை மேலே போகிறது.","sw.i.sd":"இங்கே சாய்வு: {d}, எனவே வளைவரை கீழே போகிறது.","sw.i.bf":"வளைவு: {d2}, எனவே இங்கே வளைவு மாறுகிறது (வளைவு மாற்றப் புள்ளி).","sw.i.bu":"வளைவு: {d2}, எனவே இது கிண்ண வடிவம்.","sw.i.bd":"வளைவு: {d2}, எனவே இது தொப்பி வடிவம்.","sw.i.peak":"இது (1, 5) என்ற புள்ளியில் உச்சம் அடைந்து (3, 1) வரை இறங்குகிறது; 0 முதல் 5 வரை மிகப்பெரிய மதிப்பு 21, முனை x = 5 ஆகும்போது.","sw.i.try":"செய்து பாருங்கள்: x-ஐ 1, 2, 3 என நகர்த்தி சாய்வும் வளைவும் குறி மாறுவதைப் பாருங்கள்.","sw.q.box":"{k} cm அகலமுள்ள சதுரத் தாளின் ஒவ்வொரு மூலையிலிருந்தும் x பக்கமுள்ள சதுரங்களை வெட்டி, திறந்த பெட்டியாக மடிக்கிறோம்.","sw.q.fence":"சுவரை ஒட்டி ஒரு பட்டி அமைக்க ஒரு விவசாயியிடம் {k} m வேலி உள்ளது. சுவரிலிருந்து வெளியே செல்லும் ஒவ்வொரு பக்கமும் x m.","sw.q.can":"ஒரு டப்பா {k} mL கொள்ள வேண்டும். அதன் ஆரம் r cm; கனஅளவு மாறாமல் இருக்க உயரம் சரிசெய்யப்படுகிறது.","sw.q.ball":"ஒரு பந்து {k} m/s வேகத்தில் நேராக மேலே எறியப்படுகிறது. அதன் உயரம் நேரம் t உடன் மாறுகிறது.","sw.q.tank":"ஒரு தொட்டியில் தொடக்கத்தில் {k} cm நீர் உள்ளது. 6 மணி நேரத்தில் நீர் உள்ளே வந்து வெளியே போகிறது, எனவே மட்டம் h ஏறி இறங்குகிறது.","sw.now":"இப்போது {xl} = {x} {u} என்றால் {fl} = {f} {u2}.","sw.no":"ஆனால் {xl} = {x} {u} இங்கு இயலாது: இது {lo}, {hi} இடையே இருக்க வேண்டும்.","sw.noinf":"ஆனால் {xl} = {x} {u} இங்கு இயலாது: இது {lo} என்பதைவிடப் பெரியதாக, எவ்வளவும் இருக்கலாம்.","sw.idea":"<b>சிறந்த</b> புள்ளியில் (மிக உயர்ந்த அல்லது மிகத் தாழ்ந்த) வரைபடம் ஒரு கணம் தட்டையாக இருக்கும்: அதன் சாய்வு (மாற்ற வீதம், f′) <b>0</b>.","sw.sl":"இப்போதைய சாய்வு: {d}.","sw.sl.0":"இது 0: நீங்கள் சிறந்த புள்ளியில் இருக்கிறீர்கள்!","sw.sl.pmax":"நேர்மம், எனவே பெரிய மதிப்பு இன்னும் உதவும்.","sw.sl.pmin":"நேர்மம், எனவே சிறிய மதிப்பு நல்லது.","sw.sl.nmax":"எதிர்மம், எனவே சிறிய மதிப்பு நல்லது.","sw.sl.nmin":"எதிர்மம், எனவே பெரிய மதிப்பு நல்லது.","sw.tank":"t = 2 h (உள்ளூர் உச்சம்), t = 4 h (உள்ளூர் தாழ்வு) ஆகும்போது சாய்வு 0. ஆனால் முனைகளையும் பாருங்கள்: t = 6 h ஆகும்போது மட்டம் {fs} cm, எல்லாவற்றிலும் உயர்ந்தது.","sw.best.max":"{xl} = <b>{xs} {u}</b> ஆகும்போது சாய்வு = 0; அப்போது {fl} மிகப்பெரியது: <b>{fs} {u2}</b>.","sw.best.min":"{xl} = <b>{xs} {u}</b> ஆகும்போது சாய்வு = 0; அப்போது {fl} மிகச்சிறியது: <b>{fs} {u2}</b>.","sw.try.max":"செய்து பாருங்கள்: நழுவியால் {xl} மாற்றி, வரைபடத்தில் புள்ளி வளைவரையின் உச்சிக்குப் போவதைப் பாருங்கள்.","sw.try.min":"செய்து பாருங்கள்: நழுவியால் {xl} மாற்றி, வரைபடத்தில் புள்ளி வளைவரையின் அடிக்குப் போவதைப் பாருங்கள்.",
  "v.shape":"x இல் வடிவம்","v.absI":"[0, 5] இல்","w.inc":"ஏறுமுகம்","w.dec":"இறங்குமுகம்","w.stat":"நிலைப் புள்ளி","w.cu":"மேல்நோக்கிக் குழிவு","w.cd":"கீழ்நோக்கிக் குழிவு","w.ip":"வளைவு மாற்றப் புள்ளி","w.max":"பெருமம்","w.min":"சிறுமம்","u.inf":"குழிவும் வளைவு மாற்றமும்","ti1u":"x = {x} இல் f′ = {d} > 0, எனவே இங்கே f ஏறுமுகம்.","ti1d":"x = {x} இல் f′ = {d} < 0, எனவே இங்கே f இறங்குமுகம்.","ti1s":"x = {x} இல் f′ = 0: ஒரு நிலைப் புள்ளி.","ti2u":"f″ = {d2} > 0: மேல்நோக்கிக் குழிவு (∪), தொடுகோடு வளைவரைக்குக் கீழே.","ti2d":"f″ = {d2} < 0: கீழ்நோக்கிக் குழிவு (∩), தொடுகோடு வளைவரைக்கு மேலே.","ti2p":"f″ = 0, இங்கே குறி மாறுகிறது: வளைவு மாற்றப் புள்ளி, வளையும் திசை மாறும் இடம்.","ti3":"முதல் வகைக்கெழுச் சோதனை: x = 1 இல் f′ + இலிருந்து − (இடச் சார்பு பெருமம் 5), x = 3 இல் − இலிருந்து + (இடச் சார்பு சிறுமம் 1). இரண்டாம் வகைக்கெழுச் சோதனையும் ஒப்புகிறது: f″(1) = −6 < 0, f″(3) = 6 > 0.","ti4":"குழிவு x = 2 இல் மாறுகிறது, அங்கே f″ = 0 குறி மாறுகிறது: வளைவு மாற்றப் புள்ளி (2, 3). கேளுங்கள்: f″ = 0 உள்ள ஒவ்வொரு புள்ளியும் வளைவு மாற்றப் புள்ளியா? (இல்லை: 0 இல் x⁴.)","tevt":"முனைமதிப்புத் தேற்றம்: மூடிய இடைவெளி [a, b] இல் தொடர்ச்சியான f க்கு முழுப் பெருமமும் சிறுமமும் உண்டு. வேட்பாளர்கள்: மாறுநிலைப் புள்ளிகள் (f′ = 0 அல்லது வரையறுக்கப்படாதவை) மற்றும் இரு முனைகள் — அவற்றின் f மதிப்புகளை ஒப்பிடுக.","qi1":"பலகையில்: f(x) = x³ − 6x² + 9x + 1. f′({x}), f″({x}) காண்க, அங்கே f ஏறுமுகமா இறங்குமுகமா, மேல்நோக்கியா கீழ்நோக்கியா குழிவு என்று சொல்க.","qfd":"f(x) = x³ − {aa}x இல் முதல் வகைக்கெழுச் சோதனையைப் பயன்படுத்துக.","sfd":"f′ இன் குறி: x < −{a} எனில் +, இடையே −, x > {a} எனில் +.","afd":"x = −{a} இல் இடச் சார்பு பெருமம் {M}; x = {a} இல் இடச் சார்பு சிறுமம் {m}","qinf":"f(x) = x³ − {b}x² இன் வளைவு மாற்றப் புள்ளியைக் காண்க.","qevt":"[0, {d}] இல் f(x) = x² − {c}x இன் முழுப் பெருமம், சிறுமம் காண்க.","sevt":"மாறுநிலைப் புள்ளியை இரு முனைகளுடனும் ஒப்பிடுக.","aevt":"x = {xm} இல் பெருமம் {M}; x = {xn} இல் சிறுமம் {m}",
  "p.mode":"வளைவு",
  "ex.tank":"💧 6 மணி நேரத்தில் தண்ணீர்த் தொட்டி மட்டம்",
  "tank.k":"தொடக்க மட்டம் L₀",
  "tank.x":"நேரம் t",
  "tank.f":"நீர் மட்டம் h",
  "v.inc":"ஏறும் (f′ > 0)",
  "v.dec":"இறங்கும் (f′ < 0)",
  "c.lmax":"இடஞ்சார் பெருமம்",
  "c.lmin":"இடஞ்சார் சிறுமம்",
  "t3.tank":"t = 2 மணி இல் h′(t) = 0 (இடஞ்சார் பெருமம், {f2}), t = 4 மணி இலும் (இடஞ்சார் சிறுமம், {f4}).",
  "t4.tank":"கேளுங்கள்: குழாய் தொட்டியை நிரப்புகிறது, பம்ப் மாறும் வீதத்தில் காலி செய்கிறது. இந்த 6 மணி நேரத்தில் நீர் எப்போது அதிக உயரம், எப்போது குறைவு?",
  "t5":"ஏறும், இறங்கும் சார்பு: f′ > 0 உள்ள இடத்தில் {fn} கூடுகிறது, f′ < 0 உள்ள இடத்தில் குறைகிறது. இங்கு {inc} இல் கூடுகிறது, {dec} இல் குறைகிறது; f′ = 0 இல் திரும்புகிறது.",
  "t6max":"இரண்டாம் வகைக்கெழுச் சோதனை: திருப்பப் புள்ளியில் f″ = {d2} குறை (வளைவு ∩ போல கீழே வளைகிறது), எனவே {xs} இடஞ்சார் பெருமம் தருகிறது.",
  "t6min":"இரண்டாம் வகைக்கெழுச் சோதனை: திருப்பப் புள்ளியில் f″ = {d2} மிகை (வளைவு ∪ போல மேலே வளைகிறது), எனவே {xs} இடஞ்சார் சிறுமம் தருகிறது.",
  "t6.tank":"இரண்டாம் வகைக்கெழுச் சோதனை: h″(t) = 6t − 18, எனவே h″(2) = −6 < 0 (இடஞ்சார் பெருமம்), h″(4) = +6 > 0 (இடஞ்சார் சிறுமம்). f″ = 0 எனில் சோதனை முடிவு தராது: f′ இன் குறியைப் பாருங்கள்.",
  "t7":"மூடிய இடைவெளி [{a}, {b}] இல் முனைகளையும் சோதியுங்கள்: f({a}) = {fa}, f({b}) = {fb}, திருப்பப் புள்ளியில் {fs}. இவற்றில் பெரியது முழுப் பெருமம், சிறியது முழுச் சிறுமம்.",
  "t7.can":"இங்கு r எந்த மிகை எண்ணாகவும் இருக்கலாம் (மூடிய இடைவெளி இல்லை): r → 0 அல்லது r → ∞ எனில் S எல்லையின்றிக் கூடும், எனவே ஒரே திருப்பப் புள்ளியே முழுச் சிறுமம்.",
  "t7.tank":"மூடிய இடைவெளி [0, 6]: h(0) = {f0}, h(2) = {f2}, h(4) = {f4}, h(6) = {f6}. 2 மணி இடஞ்சார் பெருமம் அதிக மட்டம் அல்ல; முனை t = 6 மணியே. முழுச் சிறுமம் தொடக்கம் t = 0. முனைகளை எப்போதும் சோதியுங்கள்.",
  "q5":"f(x) = {f} ஏறும், இறங்கும் இடைவெளிகளைக் காண்க.",
  "s5":"x < {a}, x > {b} க்கு f′ > 0; {a}, {b} இடையே f′ < 0",
  "a5":"(−∞, {a}), ({b}, ∞) இல் ஏறும்; ({a}, {b}) இல் இறங்கும்",
  "q6":"இரண்டாம் வகைக்கெழுச் சோதனை மூலம் f(x) = {f} இன் இடஞ்சார் பெருமம், சிறுமம் காண்க.",
  "a6":"இடஞ்சார் பெருமம் f({a}) = {fa}; இடஞ்சார் சிறுமம் f({b}) = {fb}",
  "q7":"மூடிய இடைவெளி [0, {e}] இல் f(x) = {f} இன் முழுப் பெருமம், முழுச் சிறுமம் காண்க.",
  "a7":"x = {xM} இல் முழுப் பெருமம் {M}; x = {xm} இல் முழுச் சிறுமம் {m}",
  "name":"பெருமம் மற்றும் சிறுமம் (உகப்பாக்கம்)",
  "fsub":"சிறந்த புள்ளியில் சாய்வு பூஜ்ஜியம்: தொடுகோடு கிடைமட்டமாக இருக்கும்",
  "idea":"ஒன்றை முடிந்தவரை பெரிதாகவோ சிறிதாகவோ ஆக்க, அதன் மாறுவீதம் f′(x) பூஜ்ஜியமாகும் இடத்தைக் காணுங்கள்.",
  "p.k":"கொடுக்கப்பட்ட அளவு","p.x":"உங்கள் தேர்வு x",
  "ex.box":"📦 தகட்டிலிருந்து மிகப்பெரிய பெட்டி","ex.fence":"🐑 மிகப்பெரிய பட்டிக்கு வேலி","ex.can":"🥫 மலிவான பான டப்பா","ex.ball":"⚽ பந்தின் உயர்ந்த புள்ளி",
  "box.k":"தகட்டின் பக்கம் L","box.x":"வெட்டு x","box.f":"பெட்டியின் கன அளவு V",
  "fence.k":"வேலியின் நீளம் P","fence.x":"சுவரிலிருந்து வெளிப் பக்கம் x","fence.f":"பட்டியின் பரப்பு A",
  "can.k":"டப்பாவின் கன அளவு V","can.x":"ஆரம் r","can.f":"உலோகப் பரப்பு S",
  "ball.k":"எறியும் வேகம் u","ball.x":"நேரம் t","ball.f":"உயரம் h",
  "v.bmax":"சிறந்தது (பெருமம்)","v.bmin":"சிறந்தது (சிறுமம்)",
  "t1":"{xn} = {x} என எடுத்துப் பாருங்கள்: {fn} = {f}.",
  "t1x":"{xn} = {x} இங்கு இயலாது: இது {a}, {b} இடையே இருக்க வேண்டும்.",
  "t2a":"இங்கு சாய்வு f′ = {d} (நேர்மம்): x கூடும்போது {fn} இன்னும் உயர்கிறது.",
  "t2b":"இங்கு சாய்வு f′ = {d} (குறைமம்): x கூடும்போது {fn} குறைகிறது.",
  "t2c":"இங்கு சாய்வு 0: இதுவே திருப்புப் புள்ளி.",
  "t2x":"x-ஐ {a}, {b} இடையே தேர்ந்தெடுக்கவும்",
  "t3max":"f′(x) = 0 ஆகும் திருப்புப் புள்ளி: {xn} = {xs}-இல் {fn} மிகப்பெரியது, {fs}.",
  "t3min":"f′(x) = 0 ஆகும் திருப்புப் புள்ளி: {xn} = {xs}-இல் {fn} மிகச்சிறியது, {fs}.",
  "t4.box":"கேளுங்கள்: மிகச் சிறிய அல்லது மிகப் பெரிய சதுரங்களை ஏன் வெட்டக்கூடாது? சிறியவை தட்டையான தட்டைத் தரும்; பெரியவை அடிப்பகுதியே விடாது. சிறந்த வெட்டு எப்போதும் L ÷ 6.",
  "t4.fence":"ஒரு பக்கம் சுவர் இருந்தால், சிறந்த பட்டி ஆழத்தைப் போல் இரு மடங்கு அகலம்: x = P ÷ 4.",
  "t4.can":"மிக மலிவான மூடிய டப்பாவின் உயரம் = விட்டம் (இங்கு h = {h} cm). உண்மையான டப்பாக்கள் விளிம்பு, சீட்டு, பிடிப்புக்காக உயரமாக இருக்கும்.",
  "t4.ball":"உயர்ந்த புள்ளியில் பந்து ஒரு கணம் நிற்கிறது: அதன் திசைவேகம், அதாவது h(t)-இன் சாய்வு, பூஜ்ஜியம்.",
  "q1":"பலகையில்: {kn} = {k}. எந்த {xn} {mm} {fn}-ஐத் தரும், அது எவ்வளவு? (நீங்கள் {x} எடுத்தீர்கள்.)",
  "q2":"{L} cm பக்கமுள்ள சதுரத் தகட்டின் மூலைகளில் சம சதுரங்களை வெட்டி, ஓரங்களை மடித்துத் திறந்த பெட்டி செய்கிறார்கள். எந்த வெட்டு மிகப்பெரிய கன அளவைத் தரும்?",
  "a2":"வெட்டு x = {x} cm; பெரும கன அளவு {V} cm³",
  "q3":"இரண்டு எண்களின் கூடுதல் {S}. அவற்றின் பெருக்கற்பலன் பெருமமாக இருக்க அந்த எண்களைக் காண்க.",
  "a3":"{a}, {a}; பெரும பெருக்கற்பலன் {P}",
  "q4":"ஒரு பந்து {u} m/s வேகத்தில் நேராக மேலே எறியப்படுகிறது (g = 10 m/s² எடுக்கவும்). அதன் பெரும உயரத்தைக் காண்க.",
  "c.max":"பெருமம்","c.min":"சிறுமம்","c.no":"இயலாது"
 },
 kn:{
   "sw.i.q":"x = 0 ಯಿಂದ 5 ರವರೆಗೆ f(x) = x³ − 6x² + 9x + 1 ವಕ್ರವನ್ನು ನೋಡೋಣ. x = {x} ಆದಾಗ f = {f}.","sw.i.idea":"<b>ಇಳಿಜಾರು</b> (f′) ವಕ್ರ ಮೇಲೆ ಹೋಗುತ್ತಿದೆಯೇ ಕೆಳಗೆಯೇ ಎಂದು ಹೇಳುತ್ತದೆ; <b>ಬಾಗು</b> (f″) ವಕ್ರ ಬಟ್ಟಲಿನಂತೆ (ಮೇಲೆ) ಬಾಗಿದೆಯೇ ಟೋಪಿಯಂತೆ (ಕೆಳಗೆ) ಬಾಗಿದೆಯೇ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.i.sf":"ಇಲ್ಲಿ ಇಳಿಜಾರು: {d}, ಆದ್ದರಿಂದ ವಕ್ರ ಸಮತಟ್ಟಾಗಿದೆ (ತಿರುವು ಬಿಂದು).","sw.i.su":"ಇಲ್ಲಿ ಇಳಿಜಾರು: {d}, ಆದ್ದರಿಂದ ವಕ್ರ ಮೇಲೆ ಹೋಗುತ್ತಿದೆ.","sw.i.sd":"ಇಲ್ಲಿ ಇಳಿಜಾರು: {d}, ಆದ್ದರಿಂದ ವಕ್ರ ಕೆಳಗೆ ಹೋಗುತ್ತಿದೆ.","sw.i.bf":"ಬಾಗು: {d2}, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಬಾಗು ಬದಲಾಗುತ್ತಿದೆ (ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು).","sw.i.bu":"ಬಾಗು: {d2}, ಆದ್ದರಿಂದ ಇದು ಬಟ್ಟಲಿನ ಆಕಾರ.","sw.i.bd":"ಬಾಗು: {d2}, ಆದ್ದರಿಂದ ಇದು ಟೋಪಿಯ ಆಕಾರ.","sw.i.peak":"ಇದು (1, 5) ಬಿಂದುವಿನಲ್ಲಿ ಶಿಖರ ತಲುಪಿ (3, 1) ವರೆಗೆ ಇಳಿಯುತ್ತದೆ; 0 ಯಿಂದ 5 ರಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ 21, ಕೊನೆ x = 5 ಆದಾಗ.","sw.i.try":"ಮಾಡಿ ನೋಡಿ: x ಅನ್ನು 1, 2, 3 ಕ್ಕೆ ಸರಿಸಿ ಇಳಿಜಾರು ಮತ್ತು ಬಾಗಿನ ಚಿಹ್ನೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.q.box":"{k} cm ಅಗಲದ ಚೌಕ ಹಾಳೆಯ ಪ್ರತಿ ಮೂಲೆಯಿಂದ x ಬದಿಯ ಚೌಕಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆರೆದ ಪೆಟ್ಟಿಗೆಯಾಗಿ ಮಡಚುತ್ತೇವೆ.","sw.q.fence":"ಗೋಡೆಗೆ ಒರಗಿ ಒಂದು ದೊಡ್ಡಿ ಕಟ್ಟಲು ರೈತನ ಬಳಿ {k} m ಬೇಲಿ ಇದೆ. ಗೋಡೆಯಿಂದ ಹೊರಗೆ ಹೋಗುವ ಪ್ರತಿ ಬದಿ x m.","sw.q.can":"ಒಂದು ಡಬ್ಬಿಯಲ್ಲಿ {k} mL ಹಿಡಿಸಬೇಕು. ಅದರ ತ್ರಿಜ್ಯ r cm; ಘನಫಲ ಬದಲಾಗದಂತೆ ಎತ್ತರ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.","sw.q.ball":"ಒಂದು ಚೆಂಡನ್ನು {k} m/s ವೇಗದಲ್ಲಿ ನೇರವಾಗಿ ಮೇಲೆ ಎಸೆಯಲಾಗಿದೆ. ಅದರ ಎತ್ತರ ಸಮಯ t ಜೊತೆ ಬದಲಾಗುತ್ತದೆ.","sw.q.tank":"ಒಂದು ತೊಟ್ಟಿಯಲ್ಲಿ ಆರಂಭದಲ್ಲಿ {k} cm ನೀರು ಇದೆ. 6 ಗಂಟೆಗಳಲ್ಲಿ ನೀರು ಒಳಗೆ ಬಂದು ಹೊರಗೆ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಟ್ಟ h ಏರಿಳಿಯುತ್ತದೆ.","sw.now":"ಈಗ {xl} = {x} {u} ಆದರೆ {fl} = {f} {u2}.","sw.no":"ಆದರೆ {xl} = {x} {u} ಇಲ್ಲಿ ಸಾಧ್ಯವಿಲ್ಲ: ಇದು {lo} ಮತ್ತು {hi} ನಡುವೆ ಇರಬೇಕು.","sw.noinf":"ಆದರೆ {xl} = {x} {u} ಇಲ್ಲಿ ಸಾಧ್ಯವಿಲ್ಲ: ಇದು {lo} ಗಿಂತ ದೊಡ್ಡದಾಗಿ, ಎಷ್ಟಾದರೂ ಇರಬಹುದು.","sw.idea":"<b>ಅತ್ಯುತ್ತಮ</b> ಬಿಂದುವಿನಲ್ಲಿ (ಅತಿ ಎತ್ತರ ಅಥವಾ ಅತಿ ತಗ್ಗು) ಗ್ರಾಫ್ ಒಂದು ಕ್ಷಣ ಸಮತಟ್ಟಾಗಿರುತ್ತದೆ: ಅದರ ಇಳಿಜಾರು (ಬದಲಾವಣೆಯ ದರ, f′) <b>0</b>.","sw.sl":"ಈಗಿನ ಇಳಿಜಾರು: {d}.","sw.sl.0":"ಇದು 0: ನೀವು ಅತ್ಯುತ್ತಮ ಬಿಂದುವಿನಲ್ಲಿದ್ದೀರಿ!","sw.sl.pmax":"ಧನಾತ್ಮಕ, ಆದ್ದರಿಂದ ದೊಡ್ಡ ಮೌಲ್ಯ ಇನ್ನೂ ಸಹಾಯ ಮಾಡುತ್ತದೆ.","sw.sl.pmin":"ಧನಾತ್ಮಕ, ಆದ್ದರಿಂದ ಚಿಕ್ಕ ಮೌಲ್ಯ ಉತ್ತಮ.","sw.sl.nmax":"ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ಚಿಕ್ಕ ಮೌಲ್ಯ ಉತ್ತಮ.","sw.sl.nmin":"ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ ದೊಡ್ಡ ಮೌಲ್ಯ ಉತ್ತಮ.","sw.tank":"t = 2 h (ಸ್ಥಳೀಯ ಗರಿಷ್ಠ) ಮತ್ತು t = 4 h (ಸ್ಥಳೀಯ ಕನಿಷ್ಠ) ಆದಾಗ ಇಳಿಜಾರು 0. ಆದರೆ ಕೊನೆಗಳನ್ನೂ ನೋಡಿ: t = 6 h ಆದಾಗ ಮಟ್ಟ {fs} cm, ಎಲ್ಲಕ್ಕಿಂತ ಎತ್ತರ.","sw.best.max":"{xl} = <b>{xs} {u}</b> ಆದಾಗ ಇಳಿಜಾರು = 0; ಆಗ {fl} ಅತಿ ದೊಡ್ಡದು: <b>{fs} {u2}</b>.","sw.best.min":"{xl} = <b>{xs} {u}</b> ಆದಾಗ ಇಳಿಜಾರು = 0; ಆಗ {fl} ಅತಿ ಚಿಕ್ಕದು: <b>{fs} {u2}</b>.","sw.try.max":"ಮಾಡಿ ನೋಡಿ: ಸ್ಲೈಡರ್‌ನಿಂದ {xl} ಬದಲಿಸಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ ಚುಕ್ಕೆ ವಕ್ರದ ತುದಿಗೆ ಹೋಗುವುದನ್ನು ನೋಡಿ.","sw.try.min":"ಮಾಡಿ ನೋಡಿ: ಸ್ಲೈಡರ್‌ನಿಂದ {xl} ಬದಲಿಸಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ ಚುಕ್ಕೆ ವಕ್ರದ ತಳಕ್ಕೆ ಹೋಗುವುದನ್ನು ನೋಡಿ.",
  "v.shape":"x ನಲ್ಲಿ ಆಕಾರ","v.absI":"[0, 5] ಮೇಲೆ","w.inc":"ಏರುತ್ತಿದೆ","w.dec":"ಇಳಿಯುತ್ತಿದೆ","w.stat":"ಸ್ಥಿರ ಬಿಂದು","w.cu":"ಮೇಲ್ಮುಖ ನಿಮ್ನ","w.cd":"ಕೆಳಮುಖ ನಿಮ್ನ","w.ip":"ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು","w.max":"ಗರಿಷ್ಠ","w.min":"ಕನಿಷ್ಠ","u.inf":"ನಿಮ್ನತೆ ಮತ್ತು ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ","ti1u":"x = {x} ನಲ್ಲಿ f′ = {d} > 0, ಆದ್ದರಿಂದ ಇಲ್ಲಿ f ಏರುತ್ತಿದೆ.","ti1d":"x = {x} ನಲ್ಲಿ f′ = {d} < 0, ಆದ್ದರಿಂದ ಇಲ್ಲಿ f ಇಳಿಯುತ್ತಿದೆ.","ti1s":"x = {x} ನಲ್ಲಿ f′ = 0: ಸ್ಥಿರ ಬಿಂದು.","ti2u":"f″ = {d2} > 0: ಮೇಲ್ಮುಖ ನಿಮ್ನ (∪), ಸ್ಪರ್ಶಕ ವಕ್ರದ ಕೆಳಗಿದೆ.","ti2d":"f″ = {d2} < 0: ಕೆಳಮುಖ ನಿಮ್ನ (∩), ಸ್ಪರ್ಶಕ ವಕ್ರದ ಮೇಲಿದೆ.","ti2p":"f″ = 0 ಮತ್ತು ಇಲ್ಲಿ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು.","ti3":"ಮೊದಲ ಅವಕಲಜ ಪರೀಕ್ಷೆ: x = 1 ನಲ್ಲಿ f′ + ನಿಂದ − (ಸ್ಥಳೀಯ ಗರಿಷ್ಠ 5), x = 3 ನಲ್ಲಿ − ನಿಂದ + (ಸ್ಥಳೀಯ ಕನಿಷ್ಠ 1). ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆಯೂ ಒಪ್ಪುತ್ತದೆ: f″(1) = −6 < 0, f″(3) = 6 > 0.","ti4":"ನಿಮ್ನತೆ x = 2 ನಲ್ಲಿ ಬದಲಾಗುತ್ತದೆ, ಅಲ್ಲಿ f″ = 0 ಚಿಹ್ನೆ ಬದಲಿಸುತ್ತದೆ: ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು (2, 3). ಕೇಳಿ: f″ = 0 ಇರುವ ಪ್ರತಿ ಬಿಂದುವೂ ಅಂತಹದೇ? (ಇಲ್ಲ: 0 ನಲ್ಲಿ x⁴.)","tevt":"ಅಂತ್ಯ ಮೌಲ್ಯ ಪ್ರಮೇಯ: ಮುಚ್ಚಿದ ಅಂತರ [a, b] ಮೇಲೆ ನಿರಂತರ f ಗೆ ನಿರಪೇಕ್ಷ ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ ಇರುತ್ತವೆ. ಅಭ್ಯರ್ಥಿಗಳು: ನಿರ್ಣಾಯಕ ಬಿಂದುಗಳು (f′ = 0 ಅಥವಾ ಅನಿರ್ದಿಷ್ಟ) ಮತ್ತು ಎರಡು ತುದಿಗಳು — ಅವುಗಳ f ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಿ.","qi1":"ಫಲಕದಲ್ಲಿ: f(x) = x³ − 6x² + 9x + 1. f′({x}) ಮತ್ತು f″({x}) ಕಂಡುಹಿಡಿದು, ಅಲ್ಲಿ f ಏರುತ್ತಿದೆಯೇ ಇಳಿಯುತ್ತಿದೆಯೇ, ಮೇಲ್ಮುಖ ಅಥವಾ ಕೆಳಮುಖ ನಿಮ್ನವೇ ತಿಳಿಸಿ.","qfd":"f(x) = x³ − {aa}x ಮೇಲೆ ಮೊದಲ ಅವಕಲಜ ಪರೀಕ್ಷೆ ಬಳಸಿ.","sfd":"f′ ಚಿಹ್ನೆ: x < −{a} ಆದರೆ +, ನಡುವೆ −, x > {a} ಆದರೆ +.","afd":"x = −{a} ನಲ್ಲಿ ಸ್ಥಳೀಯ ಗರಿಷ್ಠ {M}; x = {a} ನಲ್ಲಿ ಸ್ಥಳೀಯ ಕನಿಷ್ಠ {m}","qinf":"f(x) = x³ − {b}x² ನ ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ ಬಿಂದು ಕಂಡುಹಿಡಿಯಿರಿ.","qevt":"[0, {d}] ಮೇಲೆ f(x) = x² − {c}x ನ ನಿರಪೇಕ್ಷ ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ ಕಂಡುಹಿಡಿಯಿರಿ.","sevt":"ನಿರ್ಣಾಯಕ ಬಿಂದುವನ್ನು ಎರಡೂ ತುದಿಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ.","aevt":"x = {xm} ನಲ್ಲಿ ಗರಿಷ್ಠ {M}; x = {xn} ನಲ್ಲಿ ಕನಿಷ್ಠ {m}",
  "p.mode":"ವಕ್ರ",
  "ex.tank":"💧 6 ಗಂಟೆಗಳಲ್ಲಿ ನೀರಿನ ತೊಟ್ಟಿಯ ಮಟ್ಟ",
  "tank.k":"ಆರಂಭಿಕ ಮಟ್ಟ L₀",
  "tank.x":"ಸಮಯ t",
  "tank.f":"ನೀರಿನ ಮಟ್ಟ h",
  "v.inc":"ಏರುವ (f′ > 0)",
  "v.dec":"ಇಳಿಯುವ (f′ < 0)",
  "c.lmax":"ಸ್ಥಳೀಯ ಗರಿಷ್ಠ",
  "c.lmin":"ಸ್ಥಳೀಯ ಕನಿಷ್ಠ",
  "t3.tank":"t = 2 ಗಂಟೆಯಲ್ಲಿ h′(t) = 0 (ಸ್ಥಳೀಯ ಗರಿಷ್ಠ, {f2}) ಮತ್ತು t = 4 ಗಂಟೆಯಲ್ಲಿ (ಸ್ಥಳೀಯ ಕನಿಷ್ಠ, {f4}).",
  "t4.tank":"ಕೇಳಿ: ನಲ್ಲಿ ತೊಟ್ಟಿಯನ್ನು ತುಂಬುತ್ತದೆ, ಪಂಪ್ ಬದಲಾಗುವ ದರದಲ್ಲಿ ಖಾಲಿ ಮಾಡುತ್ತದೆ. ಈ 6 ಗಂಟೆಗಳಲ್ಲಿ ನೀರು ಯಾವಾಗ ಅತಿ ಎತ್ತರ, ಯಾವಾಗ ಅತಿ ಕಡಿಮೆ?",
  "t5":"ಏರುವ ಮತ್ತು ಇಳಿಯುವ ಫಲನ: f′ > 0 ಇರುವಲ್ಲಿ {fn} ಹೆಚ್ಚುತ್ತದೆ, f′ < 0 ಇರುವಲ್ಲಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಇಲ್ಲಿ {inc} ನಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ, {dec} ನಲ್ಲಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ; f′ = 0 ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ.",
  "t6max":"ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆ: ತಿರುವು ಬಿಂದುವಿನಲ್ಲಿ f″ = {d2} ಋಣ (ವಕ್ರ ∩ ಹಾಗೆ ಕೆಳಗೆ ಬಾಗುತ್ತದೆ), ಆದ್ದರಿಂದ {xs} ಸ್ಥಳೀಯ ಗರಿಷ್ಠ ನೀಡುತ್ತದೆ.",
  "t6min":"ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆ: ತಿರುವು ಬಿಂದುವಿನಲ್ಲಿ f″ = {d2} ಧನ (ವಕ್ರ ∪ ಹಾಗೆ ಮೇಲೆ ಬಾಗುತ್ತದೆ), ಆದ್ದರಿಂದ {xs} ಸ್ಥಳೀಯ ಕನಿಷ್ಠ ನೀಡುತ್ತದೆ.",
  "t6.tank":"ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆ: h″(t) = 6t − 18, ಆದ್ದರಿಂದ h″(2) = −6 < 0 (ಸ್ಥಳೀಯ ಗರಿಷ್ಠ), h″(4) = +6 > 0 (ಸ್ಥಳೀಯ ಕನಿಷ್ಠ). f″ = 0 ಆದರೆ ಪರೀಕ್ಷೆ ಏನನ್ನೂ ಹೇಳದು: f′ ನ ಚಿಹ್ನೆ ನೋಡಿ.",
  "t7":"ಸಂವೃತ ಅಂತರ [{a}, {b}] ನಲ್ಲಿ ಅಂತ್ಯಗಳನ್ನೂ ಪರೀಕ್ಷಿಸಿ: f({a}) = {fa}, f({b}) = {fb}, ತಿರುವು ಬಿಂದುವಿನಲ್ಲಿ {fs}. ಇವುಗಳಲ್ಲಿ ದೊಡ್ಡದು ಪರಮ ಗರಿಷ್ಠ, ಚಿಕ್ಕದು ಪರಮ ಕನಿಷ್ಠ.",
  "t7.can":"ಇಲ್ಲಿ r ಯಾವುದೇ ಧನ ಸಂಖ್ಯೆ ಆಗಬಹುದು (ಸಂವೃತ ಅಂತರ ಇಲ್ಲ): r → 0 ಅಥವಾ r → ∞ ಆದಾಗ S ಮಿತಿಯಿಲ್ಲದೆ ಬೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಏಕೈಕ ತಿರುವು ಬಿಂದುವೇ ಪರಮ ಕನಿಷ್ಠ.",
  "t7.tank":"ಸಂವೃತ ಅಂತರ [0, 6]: h(0) = {f0}, h(2) = {f2}, h(4) = {f4}, h(6) = {f6}. 2 ಗಂಟೆಯ ಸ್ಥಳೀಯ ಗರಿಷ್ಠ ಅತಿ ಎತ್ತರದ ಮಟ್ಟವಲ್ಲ; ಅಂತ್ಯ t = 6 ಗಂಟೆ. ಪರಮ ಕನಿಷ್ಠ ಆರಂಭ t = 0. ಅಂತ್ಯಗಳನ್ನು ಯಾವಾಗಲೂ ಪರೀಕ್ಷಿಸಿ.",
  "q5":"f(x) = {f} ಏರುವ ಮತ್ತು ಇಳಿಯುವ ಅಂತರಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"x < {a} ಮತ್ತು x > {b} ಗೆ f′ > 0; {a} ಮತ್ತು {b} ನಡುವೆ f′ < 0",
  "a5":"(−∞, {a}) ಮತ್ತು ({b}, ∞) ನಲ್ಲಿ ಏರುವ; ({a}, {b}) ನಲ್ಲಿ ಇಳಿಯುವ",
  "q6":"ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆಯಿಂದ f(x) = {f} ನ ಸ್ಥಳೀಯ ಗರಿಷ್ಠ ಮತ್ತು ಸ್ಥಳೀಯ ಕನಿಷ್ಠ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a6":"ಸ್ಥಳೀಯ ಗರಿಷ್ಠ f({a}) = {fa}; ಸ್ಥಳೀಯ ಕನಿಷ್ಠ f({b}) = {fb}",
  "q7":"ಸಂವೃತ ಅಂತರ [0, {e}] ನಲ್ಲಿ f(x) = {f} ನ ಪರಮ ಗರಿಷ್ಠ ಮತ್ತು ಪರಮ ಕನಿಷ್ಠ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a7":"x = {xM} ನಲ್ಲಿ ಪರಮ ಗರಿಷ್ಠ {M}; x = {xm} ನಲ್ಲಿ ಪರಮ ಕನಿಷ್ಠ {m}",
  "name":"ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ (ಅನುಕೂಲತಮೀಕರಣ)",
  "fsub":"ಅತ್ಯುತ್ತಮ ಬಿಂದುವಿನಲ್ಲಿ ಇಳಿಜಾರು ಸೊನ್ನೆ: ಸ್ಪರ್ಶಕ ಅಡ್ಡವಾಗಿರುತ್ತದೆ",
  "idea":"ಯಾವುದನ್ನಾದರೂ ಸಾಧ್ಯವಾದಷ್ಟು ದೊಡ್ಡದು ಅಥವಾ ಚಿಕ್ಕದು ಮಾಡಲು, ಅದರ ಬದಲಾವಣೆಯ ದರ f′(x) ಸೊನ್ನೆಯಾಗುವ ಜಾಗ ಹುಡುಕಿ.",
  "p.k":"ಕೊಟ್ಟ ಪ್ರಮಾಣ","p.x":"ನಿಮ್ಮ ಆಯ್ಕೆ x",
  "ex.box":"📦 ಹಾಳೆಯಿಂದ ಅತಿದೊಡ್ಡ ಪೆಟ್ಟಿಗೆ","ex.fence":"🐑 ಅತಿದೊಡ್ಡ ದೊಡ್ಡಿಗೆ ಬೇಲಿ","ex.can":"🥫 ಅಗ್ಗದ ಪಾನೀಯ ಡಬ್ಬಿ","ex.ball":"⚽ ಚೆಂಡಿನ ಅತಿ ಎತ್ತರದ ಬಿಂದು",
  "box.k":"ಹಾಳೆಯ ಬಾಹು L","box.x":"ಕತ್ತರಿಸುವ ಅಳತೆ x","box.f":"ಪೆಟ್ಟಿಗೆಯ ಘನಫಲ V",
  "fence.k":"ಬೇಲಿಯ ಉದ್ದ P","fence.x":"ಗೋಡೆಯಿಂದ ಹೊರಗಿನ ಬಾಹು x","fence.f":"ದೊಡ್ಡಿಯ ವಿಸ್ತೀರ್ಣ A",
  "can.k":"ಡಬ್ಬಿಯ ಘನಫಲ V","can.x":"ತ್ರಿಜ್ಯ r","can.f":"ಲೋಹದ ವಿಸ್ತೀರ್ಣ S",
  "ball.k":"ಎಸೆಯುವ ವೇಗ u","ball.x":"ಸಮಯ t","ball.f":"ಎತ್ತರ h",
  "v.bmax":"ಅತ್ಯುತ್ತಮ (ಗರಿಷ್ಠ)","v.bmin":"ಅತ್ಯುತ್ತಮ (ಕನಿಷ್ಠ)",
  "t1":"{xn} = {x} ತೆಗೆದುಕೊಂಡು ನೋಡಿ: {fn} = {f}.",
  "t1x":"{xn} = {x} ಇಲ್ಲಿ ಸಾಧ್ಯವಿಲ್ಲ: ಇದು {a} ಮತ್ತು {b} ನಡುವೆ ಇರಬೇಕು.",
  "t2a":"ಇಲ್ಲಿ ಇಳಿಜಾರು f′ = {d} (ಧನ): x ಹೆಚ್ಚಿದಂತೆ {fn} ಇನ್ನೂ ಏರುತ್ತಿದೆ.",
  "t2b":"ಇಲ್ಲಿ ಇಳಿಜಾರು f′ = {d} (ಋಣ): x ಹೆಚ್ಚಿದಂತೆ {fn} ಇಳಿಯುತ್ತಿದೆ.",
  "t2c":"ಇಲ್ಲಿ ಇಳಿಜಾರು 0: ಇದೇ ತಿರುವು ಬಿಂದು.",
  "t2x":"x ಅನ್ನು {a} ಮತ್ತು {b} ನಡುವೆ ಆರಿಸಿ",
  "t3max":"f′(x) = 0 ಆಗುವ ತಿರುವು ಬಿಂದು: {xn} = {xs} ನಲ್ಲಿ {fn} ಅತಿ ದೊಡ್ಡದು, {fs}.",
  "t3min":"f′(x) = 0 ಆಗುವ ತಿರುವು ಬಿಂದು: {xn} = {xs} ನಲ್ಲಿ {fn} ಅತಿ ಚಿಕ್ಕದು, {fs}.",
  "t4.box":"ಕೇಳಿ: ತುಂಬಾ ಚಿಕ್ಕ ಅಥವಾ ತುಂಬಾ ದೊಡ್ಡ ಚೌಕಗಳನ್ನು ಏಕೆ ಕತ್ತರಿಸಬಾರದು? ಚಿಕ್ಕವು ಚಪ್ಪಟೆ ತಟ್ಟೆ ಕೊಡುತ್ತವೆ; ದೊಡ್ಡವು ತಳವನ್ನೇ ಉಳಿಸುವುದಿಲ್ಲ. ಅತ್ಯುತ್ತಮ ಕತ್ತರಿಕೆ ಯಾವಾಗಲೂ L ÷ 6.",
  "t4.fence":"ಒಂದು ಬದಿಯಲ್ಲಿ ಗೋಡೆ ಇದ್ದರೆ, ಅತ್ಯುತ್ತಮ ದೊಡ್ಡಿ ಆಳದ ಎರಡರಷ್ಟು ಅಗಲ: x = P ÷ 4.",
  "t4.can":"ಅತಿ ಅಗ್ಗದ ಮುಚ್ಚಿದ ಡಬ್ಬಿಯ ಎತ್ತರ = ವ್ಯಾಸ (ಇಲ್ಲಿ h = {h} cm). ನಿಜವಾದ ಡಬ್ಬಿಗಳು ಅಂಚು, ಚೀಟಿ, ಹಿಡಿತಕ್ಕಾಗಿ ಎತ್ತರವಾಗಿರುತ್ತವೆ.",
  "t4.ball":"ಅತಿ ಎತ್ತರದ ಬಿಂದುವಿನಲ್ಲಿ ಚೆಂಡು ಒಂದು ಕ್ಷಣ ನಿಲ್ಲುತ್ತದೆ: ಅದರ ವೇಗ, ಅಂದರೆ h(t) ಯ ಇಳಿಜಾರು, ಸೊನ್ನೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {kn} = {k}. ಯಾವ {xn} {mm} {fn} ಕೊಡುತ್ತದೆ, ಅದು ಎಷ್ಟು? (ನೀವು {x} ತೆಗೆದುಕೊಂಡಿರಿ.)",
  "q2":"{L} cm ಬಾಹುವಿನ ಚೌಕ ಹಾಳೆಯ ಮೂಲೆಗಳಿಂದ ಸಮ ಚೌಕಗಳನ್ನು ಕತ್ತರಿಸಿ, ಅಂಚುಗಳನ್ನು ಮಡಚಿ ತೆರೆದ ಪೆಟ್ಟಿಗೆ ಮಾಡುತ್ತಾರೆ. ಯಾವ ಕತ್ತರಿಕೆ ಗರಿಷ್ಠ ಘನಫಲ ಕೊಡುತ್ತದೆ?",
  "a2":"ಕತ್ತರಿಕೆ x = {x} cm; ಗರಿಷ್ಠ ಘನಫಲ {V} cm³",
  "q3":"ಎರಡು ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ {S}. ಅವುಗಳ ಗುಣಲಬ್ಧ ಗರಿಷ್ಠವಾಗಬೇಕಾದರೆ ಆ ಸಂಖ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a3":"{a} ಮತ್ತು {a}; ಗರಿಷ್ಠ ಗುಣಲಬ್ಧ {P}",
  "q4":"ಒಂದು ಚೆಂಡನ್ನು {u} m/s ವೇಗದಲ್ಲಿ ನೇರವಾಗಿ ಮೇಲೆ ಎಸೆಯಲಾಯಿತು (g = 10 m/s² ತೆಗೆದುಕೊಳ್ಳಿ). ಅದರ ಗರಿಷ್ಠ ಎತ್ತರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.max":"ಗರಿಷ್ಠ","c.min":"ಕನಿಷ್ಠ","c.no":"ಸಾಧ್ಯವಿಲ್ಲ"
 }
},
kw:{
  en:{infw:["inflection", "concavity", "concave up", "second derivative test", "first derivative test"],law:["second derivative test","absolute maximum","absolute minimum","increasing and decreasing","local maximum","local minimum","maxima","minima","maximise","maximize","minimise","minimize","optimisation","optimization","cheapest"],
    tankw:["water tank","tank level","closed interval"],ex:{box:["box","sheet","cut"],fence:["fence","pen","wall"],can:["can","tin","metal"],ball:["ball","thrown up","highest point"]},
    param:{x:["choice"]},
    mw:["absolute maximum","absolute minimum","closed interval","second derivative test","local maximum","local minimum","increasing and decreasing","maxima","minima","maximise","maximize","minimise","minimize","optimis","optimiz","largest box","biggest pen","cheapest can","highest point","maximum volume","maximum area","least metal"],xw:["cut","side","radius","after","x =","r =","t ="]},
  es:{infw:["inflexión", "concavidad", "cóncava"],law:["criterio de la segunda derivada","máximo absoluto","mínimo absoluto","creciente y decreciente","máximos y mínimos","maximizar","minimizar","optimización"],
    tankw:["tanque de agua","nivel del tanque","intervalo cerrado"],ex:{box:["caja","hoja","corta"],fence:["cerca","corral","pared"],can:["lata","metal"],ball:["pelota","balón","punto más alto"]},
    param:{x:["elección"]},
    mw:["máximo absoluto","mínimo absoluto","intervalo cerrado","segunda derivada","máximo local","creciente y decreciente","máximos y mínimos","volumen máximo","área máxima","maximizar","minimizar","optimiza","más barata","punto más alto"],xw:["corta","lado","radio","después"]},
  hi:{infw:["नति परिवर्तन", "अवतलता", "अवतल"],law:["द्वितीय अवकलज परीक्षण","निरपेक्ष उच्चिष्ठ","वर्धमान और ह्रासमान","स्थानीय उच्चिष्ठ","उच्चिष्ठ","निम्निष्ठ"],
    tankw:["पानी की टंकी","टंकी","संवृत अंतराल"],ex:{box:["डिब्बा","चादर","काट"],fence:["बाड़","बाड़ा","दीवार"],can:["सस्ता डिब्बा","धातु","टिन"],ball:["गेंद","सबसे ऊँच"]},
    param:{x:["चुनाव"]},
    mw:["निरपेक्ष उच्चिष्ठ","निरपेक्ष निम्निष्ठ","संवृत अंतराल","द्वितीय अवकलज परीक्षण","स्थानीय उच्चिष्ठ","वर्धमान","उच्चिष्ठ","निम्निष्ठ","अधिकतम आयतन","अधिकतम क्षेत्रफल","न्यूनतम धातु","सबसे सस्ता"],xw:["काट","भुजा","त्रिज्या","बाद"]},
  te:{infw:["వక్రత మార్పు", "పుటాకార"],law:["రెండో అవకలజ పరీక్ష","పరమ గరిష్ఠ","ఆరోహణ అవరోహణ","స్థానిక గరిష్ఠ","గరిష్ఠాలు","కనిష్ఠాలు"],
    tankw:["నీటి ట్యాంకు","ట్యాంకు","సంవృత అంతర"],ex:{box:["పెట్టె","రేకు","కత్తిరించ"],fence:["కంచె","దొడ్డి","గోడ"],can:["డబ్బా","లోహ"],ball:["బంతి","అత్యధిక ఎత్తు"]},
    param:{x:["ఎంపిక"]},
    mw:["పరమ గరిష్ఠ","పరమ కనిష్ఠ","సంవృత అంతర","రెండో అవకలజ పరీక్ష","స్థానిక గరిష్ఠ","ఆరోహణ","గరిష్ఠాలు","కనిష్ఠాలు","గరిష్ఠ ఘనపరిమాణం","గరిష్ఠ వైశాల్యం","కనిష్ఠ లోహ","అత్యధిక ఎత్తు","చౌకైన డబ్బా"],xw:["కత్తిరించ","భుజం","వ్యాసార్ధం","తర్వాత"]},
  ta:{infw:["வளைவு மாற்ற", "குழிவு"],law:["இரண்டாம் வகைக்கெழுச் சோதனை","முழுப் பெருமம்","ஏறும் இறங்கும்","இடஞ்சார் பெருமம்","பெருமம்","சிறுமம்","உகப்பாக்க"],
    tankw:["தண்ணீர்த் தொட்டி","தொட்டி","மூடிய இடைவெளி"],ex:{box:["பெட்டி","தகடு","வெட்டு"],fence:["வேலி","பட்டி","சுவர்"],can:["டப்பா","உலோக"],ball:["பந்து","உயர்ந்த புள்ளி"]},
    param:{x:["தேர்வு"]},
    mw:["முழுப் பெருமம்","முழுச் சிறுமம்","மூடிய இடைவெளி","இரண்டாம் வகைக்கெழுச் சோதனை","இடஞ்சார் பெருமம்","பெருமம்","சிறுமம்","பெரும","சிறும","உகப்பாக்க"],xw:["வெட்டு","பக்கம்","ஆரம்","பிறகு"]},
  kn:{infw:["ಬಾಗುವಿಕೆ ಬದಲಾವಣೆ", "ನಿಮ್ನತೆ"],law:["ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆ","ಪರಮ ಗರಿಷ್ಠ","ಏರುವ ಇಳಿಯುವ","ಸ್ಥಳೀಯ ಗರಿಷ್ಠ","ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ"],
    tankw:["ನೀರಿನ ತೊಟ್ಟಿ","ತೊಟ್ಟಿ","ಸಂವೃತ ಅಂತರ"],ex:{box:["ಪೆಟ್ಟಿಗೆ","ಹಾಳೆ","ಕತ್ತರಿಸ"],fence:["ಬೇಲಿ","ದೊಡ್ಡಿ","ಗೋಡೆ"],can:["ಡಬ್ಬಿ","ಲೋಹ"],ball:["ಚೆಂಡು","ಚೆಂಡನ್ನು"]},
    param:{x:["ಆಯ್ಕೆ"]},
    mw:["ಪರಮ ಗರಿಷ್ಠ","ಪರಮ ಕನಿಷ್ಠ","ಸಂವೃತ ಅಂತರ","ಎರಡನೇ ಅವಕಲಜ ಪರೀಕ್ಷೆ","ಸ್ಥಳೀಯ ಗರಿಷ್ಠ","ಗರಿಷ್ಠ ಘನಫಲ","ಗರಿಷ್ಠ ವಿಸ್ತೀರ್ಣ","ಗರಿಷ್ಠ ಎತ್ತರ","ಕನಿಷ್ಠ ಲೋಹ","ಅಗ್ಗದ ಡಬ್ಬಿ"],xw:["ಕತ್ತರಿಸ","ಬಾಹು","ತ್ರಿಜ್ಯ","ನಂತರ"]}
}
});
})(window.TB);
