// Continuity & Differentiability — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='continuity', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const nice=s=>{ const p=Math.pow(10,Math.floor(Math.log10(s))), m=s/p; return (m<=1?1:m<=2?2:m<=5?5:10)*p; };
const EPS=1e-9, eq=(a,b)=>Math.abs(a-b)<1e-9;
// G4: intermediate value theorem mode. f(x) = (x − 1)(x − 2)(x − 3) + x on [0, 4] (rises from −6 to 10, flat at x = 2), plus a jump J for x > 2
const MC=['f(c⁻) = f(c) = f(c⁺)','f(a) < k < f(b)'], isIVT=p=>p.m===MC[1];
const IA=0, IB=4, IM=2, f0=x=>(x-1)*(x-2)*(x-3)+x;
const ivt=(J,k)=>{ const fa=f0(IA), fb=f0(IB)+J, F=x=>x>IM?f0(x)+J:f0(x), cs=[];
  const root=(lo,hi,off)=>{ for(let i=0;i<60;i++){ const m=(lo+hi)/2; if(f0(m)+off<k) lo=m; else hi=m; } return (lo+hi)/2; };
  if(k>=f0(IA)-EPS&&k<=f0(IM)+EPS) cs.push(root(IA,IM,0));
  if(k>f0(IM)+J+EPS&&k<=f0(IB)+J+EPS&&!(eq(J,0)&&eq(k,f0(IM)))) cs.push(root(IM,IB,J));
  const between=k>=Math.min(fa,fb)-EPS&&k<=Math.max(fa,fb)+EPS, cont=eq(J,0);
  const kind=!between?'out':cont?'ok':cs.length?'luck':'fail';
  return {fa,fb,F,cs,between,cont,kind,k,J}; };
TB.topic({
id:ID, subj:'math', ord:92, short:"f(c⁻) = f(c) = f(c⁺)",
hint:[],
// continuity / differentiability words (any language) beat Derivatives' "differentiat", Limits' "limit of" and Functions' f(x) boosts
route:[{kw:'ivw',s:30},{re:'continuity|discontinu|continuous (at|but|everywhere|function)|not continuous|differentiab|\\|\\s*x\\s*\\|', kw:'cw', s:24}],
formula:'continuous at c ⇔ f(c⁻) = f(c) = f(c⁺)',
params:{ m:{l:'p.m',choice:MC}, J:{l:'p.J',u:'',min:-20,max:20,step:0.5}, h:{l:'p.h',u:'',min:-20,max:20,step:0.5},
         mL:{l:'p.mL',u:'',min:-20,max:20,step:0.05}, mR:{l:'p.mR',u:'',min:-20,max:20,step:0.05}, k:{l:'p.k',u:'',min:-20,max:20,step:0.5} },
examples:[   // c = the point, f0 = f(c⁻), xr = half-width of the graph, kL/kR = curvature of each piece (fixed per example)
  {id:'taxi',set:{J:10,h:0,mL:0,mR:12,k:5},c:2,f0:40,xr:2,kL:0,kR:0,col:'#ffca28'},
  {id:'tax',set:{J:15,h:0,mL:0,mR:0.05,k:5},c:300,f0:0,xr:300,kL:0,kR:0,col:'#66bb6a'},
  {id:'coaster',set:{J:0,h:0,mL:-1,mR:-1,k:5},c:10,f0:20,xr:10,kL:0.12,kR:-0.04,col:'#ef5350'},
  {id:'abs',set:{J:0,h:0,mL:-1,mR:1,k:5},c:0,f0:0,xr:3,kL:0,kR:0,col:'#42a5f5'}
],
calc(p){ const g=(k,df)=>{ const v=+p[k]; return isFinite(v)?clamp(v,-20,20):df; };
  const J=g('J',0), h=g('h',0), mL=g('mL',0), mR=g('mR',0);
  const cont=eq(J,0)&&eq(h,0), diff=cont&&eq(mL,mR), kind=!eq(J,0)?'jump':!eq(h,0)?'hole':!eq(mL,mR)?'corner':'smooth';
  const kk=g('k',5); return {J,h,mL,mR,cont,diff,kind,ivt:isIVT(p),I:ivt(J,kk)}; },
ivals(r){ const I=r.I; return [['[a, b]','['+IA+', '+IB+']'],['f(a)',fmt(I.fa)],['f(b)',fmt(I.fb)],['k',fmt(I.k)],[tx('v.betw'),tx(I.between?'v.yes':'v.no')],
    ['c',I.cs.length?I.cs.map(v=>fmt(v,4)).join(', '):'—'],[tx('v.conti'),tx(I.cont?'v.yes':'v.no')+(I.cont?'':' · '+tx('k.jump'))]]; },
vals(p,r,ex){ if(r.ivt) return this.ivals(r); const e=ex.c!=null?ex:{c:0,f0:0}, L=e.f0, R=e.f0+r.J, F=e.f0+r.h;
  return [['c',fmt(e.c)+' '+exT(this,ex,'xu')],['f(c⁻)',fmt(L)],['f(c)',fmt(F)],['f(c⁺)',fmt(R)],[tx('v.cont'),tx(r.cont?'v.yes':'v.no')+' · '+tx('k.'+r.kind)],
    ['f′(c⁻)',fmt(r.mL)],['f′(c⁺)',fmt(r.mR)],[tx('v.diff'),tx(r.diff?'v.yes':'v.no')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=v=>fmt(v).replace(/^-/,'−'), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(r.ivt){ const I=r.I, xs=I.cs.map(v=>fmt(v,2)).join(' '+S('and')+' ');
    out.push(S('ivt1',{fa:f(I.fa),fb:f(I.fb),k:f(I.k)}));
    out.push(S('ivtIdea'));
    out.push(!I.between?S('notBetween',{k:f(I.k),fa:f(I.fa),fb:f(I.fb)}):I.cont?S('must',{k:f(I.k),xs})
      :I.cs.length?S('luck',{J:f(Math.abs(I.J)),xs}):S('skip',{J:f(Math.abs(I.J)),k:f(I.k)}));
    out.push(S('ivtTry')); return out; }
  const e=ex.c!=null?ex:{c:0,f0:0}, c=fmt(e.c), xu=exT(this,ex,'xu'), L=f(e.f0), R=f(e.f0+r.J), F=f(e.f0+r.h);
  out.push(S(['taxi','tax','coaster','abs'].includes(ex.id)?ex.id:'abs',{c,L,R}));
  out.push(S('defn'));
  out.push(r.kind==='jump'?S('jump',{L,R,J:f(Math.abs(r.J))})
    :r.kind==='hole'?S('hole',{L,F})
    :r.kind==='corner'?S('corner',{L,mL:f(r.mL),mR:f(r.mR)})
    :S('smooth',{L,mL:f(r.mL)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(r.ivt){ const I=r.I, o={fa:fmt(I.fa),fb:fmt(I.fb),k:fmt(I.k),J:fmt(Math.abs(I.J)),c:I.cs.map(v=>fmt(v,4)).join(', ')||'—',lo:fmt(f0(IM)),hi:fmt(f0(IM)+I.J)};
    return [tx('i.t1',o),tx('i.t2.'+I.kind,o),tx('i.t3',o),tx('i.t4',o),tx('tivt')]; }
  return this.talk0(p,r,ex).concat([tx('tivt')]); },
talk0(p,r,ex){ const e=ex.c!=null?ex:{c:0,f0:0}, o={c:fmt(e.c),L:fmt(e.f0),R:fmt(e.f0+r.J),F:fmt(e.f0+r.h),J:fmt(Math.abs(r.J)),h:fmt(Math.abs(r.h)),mL:fmt(r.mL),mR:fmt(r.mR),xu:exT(this,ex,'xu')};
  return [tx('t1.'+r.kind,o),tx('t2',o),tx('t3.'+ex.id,o),tx('t4.'+ex.id,o),tx('t5',o)]; },
drawIVT(c,W,H,p,r,t){
  sky(c,W,H,THEME.sky,THEME.sky2); const I=r.I, fin=t>=999, ph=fin?1:(t%8)/8;
  let ya=Math.min(I.fa,I.fb,I.k,f0(IM)+I.J,0), yb=Math.max(I.fa,I.fb,I.k,f0(IM)+I.J,0); const pad=(yb-ya)*0.1+1; ya-=pad; yb+=pad;
  const PL=80, PR=640, PT=70, PB=470, X=x=>PL+(x-IA+0.3)/(IB-IA+0.6)*(PR-PL), Y=y=>PB-(y-ya)/(yb-ya)*(PB-PT);
  const sy=nice((yb-ya)/6); c.save(); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath();
  for(let gx=0; gx<=IB+EPS; gx+=0.5){ c.moveTo(X(gx),PT); c.lineTo(X(gx),PB); } for(let gy=Math.ceil(ya/sy)*sy; gy<=yb+EPS; gy+=sy){ c.moveTo(PL,Y(gy)); c.lineTo(PR,Y(gy)); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(PL,PT,PR-PL,PB-PT);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let gx=0; gx<=IB+EPS; gx+=1) c.fillText(fmt(gx),X(gx),PB+6);
  c.textAlign='right'; c.textBaseline='middle'; for(let gy=Math.ceil(ya/sy)*sy; gy<=yb+EPS; gy+=sy) c.fillText(fmt(gy),PL-6,Y(gy));
  // the band of heights between f(a) and f(b), and the line y = k
  c.fillStyle=I.between?'rgba(76,175,80,0.12)':'rgba(255,95,168,0.10)'; c.fillRect(PL,Y(Math.max(I.fa,I.fb)),PR-PL,Math.abs(Y(I.fa)-Y(I.fb)));
  c.setLineDash([6,6]); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(PL,Y(I.k)); c.lineTo(PR,Y(I.k)); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.rect(PL,PT,PR-PL,PB-PT); c.save(); c.clip();
  // the curve is drawn from a to b like a pen that may not leave the paper (unless there is a jump)
  const xe=fin?IB:IA+(IB-IA)*clamp(ph/0.6,0,1); c.lineWidth=5; c.lineCap='round'; c.strokeStyle='#42a5f5';
  c.beginPath(); for(let i=0;i<=80;i++){ const x=IA+(Math.min(xe,IM)-IA)*i/80; i?c.lineTo(X(x),Y(f0(x))):c.moveTo(X(x),Y(f0(x))); } c.stroke();
  if(xe>IM){ c.beginPath(); for(let i=0;i<=80;i++){ const x=IM+(xe-IM)*i/80; i?c.lineTo(X(x),Y(I.F(x)+(i?0:0))):c.moveTo(X(x),Y(f0(x)+I.J)); } c.stroke(); }
  c.restore();
  if(!I.cont&&xe>IM){ c.beginPath(); c.arc(X(IM),Y(f0(IM)+I.J),7,0,7); c.fillStyle=THEME.sky; c.fill(); c.strokeStyle='#42a5f5'; c.lineWidth=3; c.stroke();
    c.beginPath(); c.arc(X(IM),Y(f0(IM)),7,0,7); c.fillStyle='#42a5f5'; c.fill(); }
  [[IA,I.fa,'f(a)'],[IB,I.fb,'f(b)']].forEach(([x,y,s],i)=>{ if(i&&xe<IB) return; c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(x),Y(y),7,0,7); c.fill(); label(c,s+' = '+fmt(y),clamp(X(x)+(i?-60:60),PL+50,PR-50),clamp(Y(y)+(y>I.k?-18:18),PT+12,PB-12),THEME.ink,14); });
  // every c with f(c) = k, lit up once the pen has passed it
  I.cs.forEach(cx=>{ if(cx>xe) return; const pu=fin?0:2*Math.sin(t*5); c.strokeStyle=THEME.good; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(cx),Y(I.k)); c.lineTo(X(cx),PB); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.good; c.beginPath(); c.arc(X(cx),Y(I.k),8+pu,0,7); c.fill(); label(c,'c = '+fmt(cx,3),X(cx),PB-16,THEME.good,14); });
  if(!fin&&xe<IB){ const yy=xe>IM?I.F(xe):f0(xe); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(xe),Y(yy),8,0,7); c.fill(); }
  label(c,'y = k = '+fmt(I.k),PR-80,clamp(Y(I.k)-16,PT+12,PB-12),THEME.gold,15);
  label(c,'[a, b] = ['+IA+', '+IB+']',PL+90,PT-16,THEME.muted,14);
  c.restore();
  readout(c,['f = (x − 1)(x − 2)(x − 3) + x'+(I.cont?'':'  (x > 2: + '+fmt(I.J)+')'),'f(a) = '+fmt(I.fa)+',  f(b) = '+fmt(I.fb),'k = '+fmt(I.k)+(I.between?' ∈ ':' ∉ ')+'[f(a), f(b)]','c: '+(I.cs.length?I.cs.map(v=>fmt(v,4)).join(', '):'—')],660,70);
  const okv=I.kind==='ok'||I.kind==='luck';
  label(c,(I.cont?'✓ ':'✗ ')+tx(I.cont?'c.cont':'c.ncont'),800,270,I.cont?THEME.good:THEME.force,17);
  label(c,(okv?'✓ ':'✗ ')+tx('c.i.'+I.kind),800,310,okv?THEME.good:THEME.force,16);
  c.save(); c.font='56px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🖊️',800,430+(fin?0:5*Math.sin(t*2))); c.restore();
},
draw(c,W,H,p,r,t,ex){ if(r.ivt) return this.drawIVT(c,W,H,p,r,t);
  sky(c,W,H,THEME.sky,THEME.sky2); const e=ex.c!=null?ex:{c:0,f0:0,xr:3,kL:0,kR:0,col:'#42a5f5'}, fin=t>=999;
  const cc=e.c, xr=e.xr, L=e.f0, R=e.f0+r.J, F=e.f0+r.h;
  const fL=x=>L+r.mL*(x-cc)+e.kL*(x-cc)*(x-cc), fR=x=>R+r.mR*(x-cc)+e.kR*(x-cc)*(x-cc);
  const sL=x=>r.mL+2*e.kL*(x-cc), sR=x=>r.mR+2*e.kR*(x-cc);
  const xa=cc-xr, xb=cc+xr; let ya=Math.min(L,R,F,0), yb=Math.max(L,R,F,0);
  for(let i=0;i<=40;i++){ const u=xa+(cc-xa)*i/40, v=cc+(xb-cc)*i/40; ya=Math.min(ya,fL(u),fR(v)); yb=Math.max(yb,fL(u),fR(v)); }
  if(yb-ya<1e-6){ yb+=1; ya-=1; } const pad=(yb-ya)*0.12; ya-=pad; yb+=pad;
  const PL=80, PR=640, PT=70, PB=470, X=x=>PL+(x-xa)/(xb-xa)*(PR-PL), Y=y=>PB-(y-ya)/(yb-ya)*(PB-PT);
  // grid, axes and tick numbers
  const sx=nice((xb-xa)/6), sy=nice((yb-ya)/6);
  c.save(); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath();
  for(let gx=Math.ceil(xa/sx)*sx; gx<=xb+EPS; gx+=sx){ c.moveTo(X(gx),PT); c.lineTo(X(gx),PB); }
  for(let gy=Math.ceil(ya/sy)*sy; gy<=yb+EPS; gy+=sy){ c.moveTo(PL,Y(gy)); c.lineTo(PR,Y(gy)); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(PL,PT,PR-PL,PB-PT);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top';
  for(let gx=Math.ceil(xa/sx)*sx; gx<=xb+EPS; gx+=sx) c.fillText(fmt(gx),X(gx),PB+6);
  c.textAlign='right'; c.textBaseline='middle'; for(let gy=Math.ceil(ya/sy)*sy; gy<=yb+EPS; gy+=sy) c.fillText(fmt(gy),PL-6,Y(gy));
  // x = c
  c.setLineDash([6,6]); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(X(cc),PT); c.lineTo(X(cc),PB); c.stroke(); c.setLineDash([]);
  // the two pieces
  c.beginPath(); c.rect(PL,PT,PR-PL,PB-PT); c.save(); c.clip();
  c.lineWidth=5; c.lineCap='round'; c.strokeStyle=e.col;
  c.beginPath(); for(let i=0;i<=60;i++){ const x=xa+(cc-xa)*i/60; i?c.lineTo(X(x),Y(fL(x))):c.moveTo(X(x),Y(fL(x))); } c.stroke();
  c.beginPath(); for(let i=0;i<=60;i++){ const x=cc+(xb-cc)*i/60; i?c.lineTo(X(x),Y(fR(x))):c.moveTo(X(x),Y(fR(x))); } c.stroke();
  // one-sided tangents at c (dashed): slope f′(c⁻) on the left, f′(c⁺) on the right
  const u=fin?1:clamp((t%7)/5,0,1), xd=xa+(xb-xa)*u;
  c.lineWidth=2.5; c.setLineDash([8,6]);
  if(fin||xd>cc-xr*0.05){ c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(X(cc-xr*0.45),Y(L-r.mL*xr*0.45)); c.lineTo(X(cc),Y(L)); c.stroke(); }
  if(fin||xd>cc+xr*0.05){ c.strokeStyle=THEME.force; c.beginPath(); c.moveTo(X(cc),Y(R)); c.lineTo(X(cc+xr*0.45),Y(R+r.mR*xr*0.45)); c.stroke(); }
  c.setLineDash([]);
  // the moving point and its tangent
  const yd=xd<cc?fL(xd):xd>cc?fR(xd):F, sd=xd<cc?sL(xd):sR(xd), kx=(PR-PL)/(xb-xa), ky=(PB-PT)/(yb-ya), dx=kx, dy=-sd*ky, n=Math.hypot(dx,dy)||1;
  if(!fin){ c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X(xd)-dx/n*45,Y(yd)-dy/n*45); c.lineTo(X(xd)+dx/n*45,Y(yd)+dy/n*45); c.stroke();
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(xd),Y(yd),8,0,7); c.fill(); }
  c.restore();
  // open and filled circles at x = c
  const dot=(y,fill)=>{ c.beginPath(); c.arc(X(cc),Y(y),8,0,7); if(fill){ c.fillStyle=e.col; c.fill(); } else { c.fillStyle=THEME.sky; c.fill(); c.strokeStyle=e.col; c.lineWidth=3; c.stroke(); } };
  if(!eq(L,F)) dot(L,false); if(!eq(R,F)) dot(R,false); dot(F,true);
  c.restore();
  label(c,'x = c = '+fmt(cc),X(cc),PT-16,THEME.gold,15);
  label(c,exT(this,ex,'yl'),PL+70,PT-16,THEME.muted,14); label(c,exT(this,ex,'xl'),(PL+PR)/2+150,PB+36,THEME.muted,14);
  // right panel: limits, slopes, verdicts
  readout(c,['f(c⁻) = '+fmt(L),'f(c) = '+fmt(F),'f(c⁺) = '+fmt(R),'f′(c⁻) = '+fmt(r.mL),'f′(c⁺) = '+fmt(r.mR)],680,70);
  label(c,(r.cont?'✓ ':'✗ ')+tx(r.cont?'c.cont':'c.ncont'),800,250,r.cont?THEME.good:THEME.force,17);
  label(c,(r.diff?'✓ ':'✗ ')+tx(r.diff?'c.diff':'c.ndiff'),800,290,r.diff?THEME.good:THEME.force,17);
  label(c,tx('k.'+r.kind),800,330,THEME.gold,17);
  const ic={taxi:'🚕',tax:'🧾',coaster:'🎢',abs:'🏫'}[ex.id]||'📈';
  c.save(); c.font='56px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,800,440+(fin?0:5*Math.sin(t*2))); c.restore();
},
problems(p,r,ex){ const P0=this.problems0(p,r,ex);
  if(r.ivt){ const I=r.I, cs=I.cs.map(v=>fmt(v,4)).join(', ')||'—';
    P0[0]={from:true,q:tx('i.q1',{k:fmt(I.k),J:fmt(I.J)}),steps:[`f(0) = ${fmt(I.fa)}, f(4) = ${fmt(I.fb)}`,`k = ${fmt(I.k)} ${I.between?'∈':'∉'} [${fmt(Math.min(I.fa,I.fb))}, ${fmt(Math.max(I.fa,I.fb))}]`,tx('i.s.'+I.kind,{c:cs})],ans:'c = '+cs}; } const a6=pick([2,3,5,7]); const lo6=Math.floor(Math.cbrt(a6)), X=[{q:tx('qivt',{a:a6}),steps:[`f(x) = x³ − ${a6}: f(${lo6}) = ${lo6**3-a6} < 0, f(${lo6+1}) = ${(lo6+1)**3-a6} > 0`,tx('sivt',{lo:lo6,hi:lo6+1}),`f(${lo6+0.5}) = ${fmt((lo6+0.5)**3-a6,4)} ⇒ ${(lo6+0.5)**3-a6>0?'['+lo6+', '+(lo6+0.5)+']':'['+(lo6+0.5)+', '+(lo6+1)+']'}`],ans:'x ≈ '+fmt(Math.cbrt(a6),4)}]; return P0.concat(X); },
problems0(p,r,ex){ const e=ex.c!=null?ex:{c:0,f0:0}, L=e.f0, R=e.f0+r.J, F=e.f0+r.h;
  const v=tx(r.cont?(r.diff?'a.both':'a.cont'):'a.none');
  const cur={from:true,q:tx('q1',{c:fmt(e.c),L:fmt(L),F:fmt(F),R:fmt(R),mL:fmt(r.mL),mR:fmt(r.mR)}),
    steps:[`f(c⁻) = ${fmt(L)}, f(c) = ${fmt(F)}, f(c⁺) = ${fmt(R)} ⇒ ${tx(r.cont?'s.eq':'s.neq')}`,`f′(c⁻) = ${fmt(r.mL)}, f′(c⁺) = ${fmt(r.mR)} ⇒ ${tx(eq(r.mL,r.mR)?'s.eq':'s.neq')}`],ans:v};
  // 2: k that makes a two-piece function continuous
  const a2=rint(1,4), k2=rint(1,5), b2=a2*a2-k2*a2;
  const q2={q:tx('q2',{a:a2,b:b2<0?'− '+(-b2):'+ '+b2}),steps:[`f(${a2}⁻) = ${a2}k ${b2<0?'− '+(-b2):'+ '+b2}, f(${a2}⁺) = ${a2}² = ${a2*a2}`,`${a2}k = ${a2*a2} ${b2<0?'+ '+(-b2):'− '+b2} = ${k2*a2} ⇒ k = ${k2}`],ans:'k = '+k2};
  // 3: |x − a| has a corner at a
  const a3=rint(1,6), b3=a3+pick([-3,-2,-1,1,2,3]);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[`f′(${a3}⁻) = −1, f′(${a3}⁺) = +1 ⇒ ${tx('s.neq')}`,`x = ${b3} ${b3>a3?'>':'<'} ${a3} ⇒ f′(${b3}) = ${b3>a3?1:-1}`],ans:tx('a3',{a:a3,d:b3>a3?1:-1,b:b3})};
  // 4: a step charge (parking fee) jumps at the limit
  const h4=rint(1,4), p4=rint(2,6)*10, q4v=p4+rint(1,5)*10;
  const q4={q:tx('q4',{p:p4,h:h4,q:q4v}),steps:[`f(${h4}⁻) = ${p4} = f(${h4}), f(${h4}⁺) = ${q4v}`,`${q4v} − ${p4} = ${q4v-p4} ≠ 0 ⇒ ${tx('k.jump')}`],ans:tx('a4',{h:h4,j:q4v-p4})};
  // 5: algebra of continuous functions — a quotient of polynomials (takes turns with problem 4 on "New numbers")
  const a5=rint(1,9), b5=rint(1,6), k5=b5+pick([-2,-1,1,2,3]), v5=(k5*k5+a5)/(k5-b5);
  const q5={q:tx('q5',{a:a5,b:b5,k:k5}),steps:[tx('s5a',{a:a5,b:b5}),tx('s5b',{b:b5}),`h(${k5}) = (${k5*k5} + ${a5}) ÷ (${k5} − ${b5}) = ${fmt(v5,3)}`],ans:tx('a5',{b:b5,k:k5,v:fmt(v5,3)})};
  return [cur,q2,q3,pick([q4,q5])]; },
pickEx(x){ if(Object.values(this.kw).some(o=>(o.ivw||[]).some(w=>x.q.includes(w)))) return this.examples[0]; return /\|\s*x\s*\|/.test(x.q)?this.examples.find(e=>e.id==='abs'):null; },   // "|x|" → the corner example
// "jumps by 10" → J; "12 per km" / "5%" → right slope; "slopes -1 and 1" → both slopes; "hole … 5" → h
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/−/g,'-'), K=x.KW, free=()=>nums.filter(n=>n.kind!=='used');
  const iv=x.has(q,K.ivw||[]); if(iv){ setP('m',MC[1],tx('i.und')); const km=raw.match(/\bk\s*=\s*(-?\d+(?:\.\d+)?)/); if(km){ setP('k',+km[1],'k = '+km[1]); const at=km.index+km[0].lastIndexOf(km[1]); nums.forEach(n=>{ if(Math.abs(n.at-at)<=1) n.kind='used'; }); }
    if(!x.has(q,K.jw||[])) setP('J',0,tx('k.smooth')); }
  else if(x.p.m===MC[1]&&x.has(q,K.cw||[])) setP('m',MC[0],tx('c.cont'));
  const pos=list=>{ let b=-1; (list||[]).forEach(w=>{ const i=raw.indexOf(w); if(i>=0&&(b<0||i<b)) b=i; }); return b; };
  const after=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'');
  const take=(n,k,v,txt)=>{ setP(k,v,txt); n.kind='used'; };
  const near=p0=>{ let b=null; free().forEach(n=>{ if(!b||Math.abs(n.at-p0)<Math.abs(b.at-p0)) b=n; }); return b; };
  // the point itself ("at 2 km", "at the slab 300") is the example's c: not a slider, just read
  if(x.ex&&x.ex.c!=null) nums.forEach(n=>{ if(n.v===x.ex.c&&n.kind!=='used'&&!/^\s*%/.test(after(n))) n.kind='used'; });
  const pc=free().find(n=>/^\s*%/.test(after(n))); if(pc) take(pc,'mR',pc.v/100,'f′(c⁺) = '+fmt(pc.v)+'% = '+fmt(pc.v/100));
  const per=K.pw||[], pp=pos(per);
  if(pp>=0){ const n=free().find(n=>per.some(w=>after(n).trimStart().startsWith(w)))||free().find(n=>n.at>pp&&n.at-pp<24); if(n) take(n,'mR',n.v); }
  const pj=pos(K.jw); if(pj>=0){ const n=near(pj); if(n) take(n,'J',n.v); }
  const ph=pos(K.hw); if(ph>=0){ const n=near(ph); if(n) take(n,'h',n.v); }
  const ps=pos(K.sw); if(ps>=0){ const f=free().filter(n=>n.at>ps);
    if(f.length>=2){ take(f[0],'mL',f[0].v); take(f[1],'mR',f[1].v); }
    else if(f.length===1){ const v=f[0].v; if(x.has(q,K.bw||[])||x.has(q,K.sm||[])){ take(f[0],'mL',v); setP('mR',v); } else if(x.has(q,K.lw||[])&&!x.has(q,K.rw||[])) take(f[0],'mL',v); else take(f[0],'mR',v); } }
  if(x.has(q,K.sm||[])&&pj<0&&ph<0){ setP('J',0); setP('h',0); } },
tests:[
  ["en","taxi meter continuity at 2 km: the fare jumps by 10, then 12 per km","taxi",{"J":10,"mR":12}],
  ["en","step tax slab discontinuity: the tax jumps by 15 at the slab limit, rate 5% above it","tax",{"J":15,"mR":0.05}],
  ["en","smooth roller coaster track, is it differentiable? slope -0.5 on both sides","coaster",{"J":0,"h":0,"mL":-0.5,"mR":-0.5}],
  ["en","|x| corner at the school gate: continuous but not differentiable, slopes -1 and 1","abs",{"mL":-1,"mR":1}],
  ["en","removable discontinuity in the taxi meter graph: a hole, the point moved by 5","taxi",{"h":5}],
  ["es","continuidad del taxímetro: la tarifa salta 8 en 2 km, luego 10 por km","taxi",{"J":8,"mR":10}],
  ["hi","कर स्लैब पर सांतत्य: कर में 20 की छलांग, दर 10%","tax",{"J":20,"mR":0.1}],
  ["te","రోలర్ కోస్టర్ ట్రాక్ అవకలనీయత: రెండు వైపులా వాలు -1","coaster",{"mL":-1,"mR":-1}],
  ["ta","|x| மூலை: தொடர்ச்சியானது, வகையிடத்தக்கதல்ல, சாய்வுகள் -2 மற்றும் 2","abs",{"mL":-2,"mR":2}],
  ["kn","ಟ್ಯಾಕ್ಸಿ ಮೀಟರ್ ಅವಿಚ್ಛಿನ್ನತೆ: ದರದಲ್ಲಿ 15 ಜಿಗಿತ","taxi",{"J":15}],
  ["en","intermediate value theorem on [0, 4] with k = 5","taxi",{"m":"f(a) < k < f(b)","k":5,"J":0}],
  ["en","intermediate value theorem fails: jump of 6, k = 4","taxi",{"m":"f(a) < k < f(b)","k":4,"J":6}],
  ["es","teorema del valor intermedio con k = 3","taxi",{"m":"f(a) < k < f(b)","k":3,"J":0}],
  ["hi","मध्यवर्ती मान प्रमेय, k = 4","taxi",{"m":"f(a) < k < f(b)","k":4,"J":0}],
  ["te","మధ్యంతర విలువ సిద్ధాంతం, k = 2","taxi",{"m":"f(a) < k < f(b)","k":2,"J":0}],
  ["ta","இடைமதிப்புத் தேற்றம், k = 6","taxi",{"m":"f(a) < k < f(b)","k":6,"J":0}],
  ["kn","ಮಧ್ಯಂತರ ಮೌಲ್ಯ ಪ್ರಮೇಯ, k = 1","taxi",{"m":"f(a) < k < f(b)","k":1,"J":0}]
],
i18n:{
 en:{
  "sw.and":"and","sw.ivt1":"A curve starts at height {fa} (at x = 0) and ends at height {fb} (at x = 4). We ask: does it pass height k = {k}?","sw.ivtIdea":"<b>Intermediate value idea</b>: if you draw a curve without lifting the pencil (no jumps), it must cross every height between its start and end.","sw.notBetween":"{k} is not between {fa} and {fb}, so there is no promise.","sw.must":"No jump, and {k} is between the ends, so it <b>must</b> cross: at x = {xs}.","sw.luck":"There is a jump of {J}, so there is no promise, but it happens to cross at x = {xs}.","sw.skip":"There is a jump of {J} at x = 2, and the curve <b>skips</b> height {k}: the promise breaks without continuity.","sw.ivtTry":"Try it: set the jump J to 0 and watch the curve join up and cross the gold line.","sw.taxi":"A taxi meter shows {L} for trips up to {c} km. Just after {c} km it shows {R}.","sw.tax":"A tax rule changes at an income of {c} thousand. Just below it the tax is {L}; just above, {R}.","sw.coaster":"Two pieces of roller-coaster track meet {c} m along. Left piece ends at height {L}, right piece starts at {R}.","sw.abs":"You walk past the school gate. Your distance from it is |x|: it shrinks to 0 at the gate, then grows again.","sw.defn":"A graph is <b>continuous</b> at a point if you can draw through it without lifting your pencil: left height = point height = right height. It is <b>smooth</b> (differentiable) if the slopes also match, with no sharp corner.","sw.jump":"Left {L}, right {R}: a <b>jump</b> of {J}. Not continuous, so not smooth either.","sw.hole":"Both sides head for {L}, but the point itself sits at {F}: a <b>hole</b>. Not continuous.","sw.corner":"Heights match ({L}), so it is continuous. But the slopes differ, {mL} and {mR}: a sharp <b>corner</b>, so not smooth.","sw.smooth":"Heights match ({L}) and slopes match ({mL}): continuous <b>and</b> smooth.","sw.try":"Try it: move the jump J slider to 0, then make the two slopes equal, and watch the join become smooth.",
  "v.conti":"continuous on [a, b]",
  "p.m":"what to show","p.k":"k: target height (intermediate value)","v.betw":"k between f(a) and f(b)","i.t1":"The pen draws f from a = 0 to b = 4: f(a) = {fa}, f(b) = {fb}. The gold line is y = k = {k}.","i.t2.ok":"f is continuous and k = {k} lies between {fa} and {fb}, so the theorem promises some c with f(c) = k: here c = {c}.","i.t2.out":"k = {k} is not between f(a) = {fa} and f(b) = {fb}, so the theorem promises nothing (the curve may or may not reach k: c = {c}).","i.t2.fail":"The jump of {J} at x = 2 skips every height between {lo} and {hi}. k = {k} is between f(a) and f(b), yet no c has f(c) = k: without continuity the theorem fails.","i.t2.luck":"There is a jump of {J} at x = 2, so the theorem promises nothing. A c still exists here (c = {c}), but only by luck: move k into the gap between {lo} and {hi} to see it fail.","i.t3":"Ask: could a continuous curve from {fa} to {fb} miss the height k = {k}? Try drawing one without lifting the pen.","i.t4":"The theorem says some c exists, not how many or where. Bisection finds one: halve [a, b] and keep the half where f − k changes sign.","i.q1":"On the board: f(x) = (x − 1)(x − 2)(x − 3) + x on [0, 4], plus {J} for x > 2 (0 means no jump). Is there a c with f(c) = {k}? Find it.","i.s.ok":"f is continuous and k is between f(a) and f(b) ⇒ a c exists: c = {c}","i.s.out":"k is outside [f(a), f(b)] ⇒ the theorem promises nothing; c: {c}","i.s.fail":"the jump skips k ⇒ no c: the theorem needs continuity","i.s.luck":"not continuous ⇒ no promise, but here c = {c}","i.und":"intermediate value theorem","c.i.ok":"f(c) = k: c found","c.i.out":"k outside [f(a), f(b)]","c.i.fail":"no c: the jump skips k","c.i.luck":"a c exists, by luck",
  "tivt":"Intermediate value theorem: if f is continuous on [a, b] and N lies between f(a) and f(b), then f(c) = N for some c in (a, b). A jump (like the one above) can break this; a continuous graph cannot skip a value. Bisection uses it to trap a root.","qivt":"Show that x³ = {a} has a root, and bracket it with one bisection step.","sivt":"f is continuous and changes sign on [{lo}, {hi}], so by the IVT a root lies between.",
  "t5":"Algebra of continuous functions: if f and g are continuous at x = c, so are f + g, f − g, f · g and f ÷ g (where g(c) ≠ 0). Polynomials, sin x, cos x, eˣ and |x| are continuous everywhere, so sums, products and quotients of them are too. Adding a smooth g never removes a jump: f + g still jumps by {J} at x = {c}.",
  "q5":"Where is h(x) = (x² + {a}) ÷ (x − {b}) continuous? Find h({k}).",
  "s5a":"x² + {a} and x − {b} are polynomials: continuous everywhere",
  "s5b":"a quotient is continuous wherever the denominator is not 0: x ≠ {b}",
  "a5":"continuous for all x ≠ {b}; h({k}) = {v}",
  "name":"Continuity & Differentiability","fsub":"continuous: no jump, no hole; differentiable: also no corner (equal slopes from both sides)",
  "idea":"Walk along the graph towards x = c from the left and from the right. If both walks reach the same height and the point is really there, f is continuous at c. If the two slopes also agree, the graph is smooth there: f is differentiable.",
  "p.J":"jump f(c⁺) − f(c⁻)","p.h":"point moved: f(c) − f(c⁻)","p.mL":"slope from the left f′(c⁻)","p.mR":"slope from the right f′(c⁺)",
  "ex.taxi":"🚕 Taxi meter fare jumps","ex.tax":"🧾 Step tax slab","ex.coaster":"🎢 Smooth roller coaster track","ex.abs":"🏫 |x| corner: distance from the school gate",
  "taxi.xu":"km","taxi.xl":"distance (km)","taxi.yl":"fare",
  "tax.xu":"thousand","tax.xl":"income (thousands)","tax.yl":"tax (thousands)",
  "coaster.xu":"m","coaster.xl":"along the track (m)","coaster.yl":"height (m)",
  "abs.xu":"m","abs.xl":"position x (m)","abs.yl":"distance |x| (m)",
  "v.cont":"continuous at c?","v.diff":"differentiable at c?","v.yes":"yes","v.no":"no",
  "k.jump":"jump discontinuity","k.hole":"removable (a hole)","k.corner":"corner (sharp turn)","k.smooth":"smooth",
  "t1.jump":"From the left f → {L}, from the right f → {R}: a jump of {J}. The two one-sided limits differ, so f is not continuous at x = {c}, and so not differentiable either.",
  "t1.hole":"Both sides approach {L}, but the point sits at {F}: a hole of {h}. Redefine f({c}) = {L} and the discontinuity is removed.",
  "t1.corner":"No jump: f(c⁻) = f(c) = f(c⁺) = {L}, so f is continuous. But the slopes are {mL} and {mR}: a corner, so f is not differentiable at x = {c}.",
  "t1.smooth":"Same height {L} from both sides and the same slope {mL}: f is continuous and differentiable at x = {c}. The tangent passes straight through.",
  "t2":"Test in two steps. Step 1 (continuity): f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R} must all match. Step 2 (differentiability): f′(c⁻) = {mL} and f′(c⁺) = {mR} must match.",
  "t3.taxi":"Ask: the meter shows {L} up to {c} km. What does a passenger pay just after {c} km? Why is that a jump of {J}?",
  "t3.tax":"Ask: if the whole income is taxed once you cross the slab, what happens to someone just above it? Why do real slabs tax only the extra part (no jump, just a corner)?",
  "t3.coaster":"Ask: what would riders feel if the track had a jump, or a corner where the slopes {mL} and {mR} differ?",
  "t3.abs":"Ask: |x| has slope −1 on one side and +1 on the other. Where is the corner, and what is the slope there?",
  "t4.taxi":"Meters, parking fees and postage rates are step functions: continuous between the steps, jumping at each limit.",
  "t4.tax":"With slab rates applied only to the part above each limit, tax is continuous but has corners: the slope (the rate) changes at each limit.",
  "t4.coaster":"Engineers join track pieces with equal height and equal slope (and even equal curvature) so that the ride is smooth.",
  "t4.abs":"Your distance from the gate as you walk past it is |x|: it goes down, touches 0 and goes up again, with a sharp corner at 0.",
  "q1":"On the board, near x = {c}: f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R}; the slopes are f′(c⁻) = {mL} and f′(c⁺) = {mR}. Is f continuous at {c}? Is it differentiable there?",
  "s.eq":"equal","s.neq":"not equal",
  "a.both":"continuous and differentiable","a.cont":"continuous, not differentiable","a.none":"not continuous, so not differentiable",
  "q2":"f(x) = kx {b} for x ≤ {a}, and f(x) = x² for x > {a}. Find k so that f is continuous at x = {a}.",
  "q3":"Is f(x) = |x − {a}| differentiable at x = {a}? Find f′({b}).",
  "a3":"not differentiable at {a}; f′({b}) = {d}",
  "q4":"A parking fee is {p} for up to {h} hours and {q} for longer. Where is the fee discontinuous, and how big is the jump?",
  "a4":"at {h} hours: a jump of {j}",
  "c.cont":"continuous","c.ncont":"not continuous","c.diff":"differentiable","c.ndiff":"not differentiable"
 },
 es:{
  "sw.and":"y","sw.ivt1":"Una curva empieza a la altura {fa} (en x = 0) y termina a la altura {fb} (en x = 4). Preguntamos: ¿pasa por la altura k = {k}?","sw.ivtIdea":"<b>Idea del valor intermedio</b>: si dibujas una curva sin levantar el lápiz (sin saltos), tiene que cruzar todas las alturas entre su inicio y su final.","sw.notBetween":"{k} no está entre {fa} y {fb}, así que no hay ninguna garantía.","sw.must":"No hay salto y {k} está entre los extremos, así que <b>tiene que</b> cruzar: en x = {xs}.","sw.luck":"Hay un salto de {J}, así que no hay garantía, pero da la casualidad de que cruza en x = {xs}.","sw.skip":"Hay un salto de {J} en x = 2, y la curva <b>se salta</b> la altura {k}: sin continuidad la garantía falla.","sw.ivtTry":"Pruébalo: pon el salto J en 0 y mira cómo la curva se une y cruza la línea dorada.","sw.taxi":"Un taxímetro marca {L} para viajes de hasta {c} km. Justo después de {c} km marca {R}.","sw.tax":"Una norma de impuestos cambia con unos ingresos de {c} mil. Justo por debajo el impuesto es {L}; justo por encima, {R}.","sw.coaster":"Dos tramos de vía de montaña rusa se unen a {c} m. El tramo izquierdo acaba a la altura {L} y el derecho empieza a {R}.","sw.abs":"Pasas por delante de la puerta del colegio. Tu distancia a ella es |x|: baja hasta 0 en la puerta y luego vuelve a crecer.","sw.defn":"Una gráfica es <b>continua</b> en un punto si puedes dibujarla por ahí sin levantar el lápiz: altura por la izquierda = altura del punto = altura por la derecha. Es <b>suave</b> (derivable) si además coinciden las pendientes, sin pico.","sw.jump":"Izquierda {L}, derecha {R}: un <b>salto</b> de {J}. No es continua, así que tampoco suave.","sw.hole":"Los dos lados van hacia {L}, pero el punto está en {F}: un <b>agujero</b>. No es continua.","sw.corner":"Las alturas coinciden ({L}), así que es continua. Pero las pendientes son distintas, {mL} y {mR}: un <b>pico</b>, así que no es suave.","sw.smooth":"Las alturas coinciden ({L}) y las pendientes también ({mL}): continua <b>y</b> suave.","sw.try":"Pruébalo: lleva el control del salto J a 0, luego iguala las dos pendientes y mira cómo la unión se vuelve suave.",
  "v.conti":"continua en [a, b]",
  "p.m":"qué mostrar","p.k":"k: altura buscada (valor intermedio)","v.betw":"k entre f(a) y f(b)","i.t1":"La pluma dibuja f de a = 0 a b = 4: f(a) = {fa}, f(b) = {fb}. La línea dorada es y = k = {k}.","i.t2.ok":"f es continua y k = {k} está entre {fa} y {fb}, así que el teorema promete algún c con f(c) = k: aquí c = {c}.","i.t2.out":"k = {k} no está entre f(a) = {fa} y f(b) = {fb}, así que el teorema no promete nada (la curva puede llegar o no a k: c = {c}).","i.t2.fail":"El salto de {J} en x = 2 se salta todas las alturas entre {lo} y {hi}. k = {k} está entre f(a) y f(b), pero ningún c cumple f(c) = k: sin continuidad el teorema falla.","i.t2.luck":"Hay un salto de {J} en x = 2, así que el teorema no promete nada. Aquí sí existe un c (c = {c}), pero por suerte: mueve k al hueco entre {lo} y {hi} para verlo fallar.","i.t3":"Pregunta: ¿podría una curva continua de {fa} a {fb} saltarse la altura k = {k}? Intenta dibujarla sin levantar la pluma.","i.t4":"El teorema dice que existe algún c, no cuántos ni dónde. La bisección encuentra uno: parte [a, b] por la mitad y quédate con la mitad donde f − k cambia de signo.","i.q1":"En la pizarra: f(x) = (x − 1)(x − 2)(x − 3) + x en [0, 4], más {J} para x > 2 (0 = sin salto). ¿Hay un c con f(c) = {k}? Hállalo.","i.s.ok":"f es continua y k está entre f(a) y f(b) ⇒ existe c: c = {c}","i.s.out":"k está fuera de [f(a), f(b)] ⇒ el teorema no promete nada; c: {c}","i.s.fail":"el salto se salta k ⇒ no hay c: el teorema necesita continuidad","i.s.luck":"no es continua ⇒ sin promesa, pero aquí c = {c}","i.und":"teorema del valor intermedio","c.i.ok":"f(c) = k: c encontrado","c.i.out":"k fuera de [f(a), f(b)]","c.i.fail":"no hay c: el salto se salta k","c.i.luck":"hay un c, por suerte",
  "tivt":"Teorema del valor intermedio: si f es continua en [a, b] y N está entre f(a) y f(b), entonces f(c) = N para algún c en (a, b). Un salto (como el de arriba) lo rompe; una gráfica continua no puede saltarse un valor. La bisección lo usa para atrapar una raíz.","qivt":"Demuestra que x³ = {a} tiene una raíz y acótala con un paso de bisección.","sivt":"f es continua y cambia de signo en [{lo}, {hi}], así que por el TVI hay una raíz entre ellos.",
  "t5":"Álgebra de funciones continuas: si f y g son continuas en x = c, también lo son f + g, f − g, f · g y f ÷ g (si g(c) ≠ 0). Los polinomios, sen x, cos x, eˣ y |x| son continuos en todo punto, así que sus sumas, productos y cocientes también. Sumar una g suave no quita un salto: f + g sigue saltando {J} en x = {c}.",
  "q5":"¿Dónde es continua h(x) = (x² + {a}) ÷ (x − {b})? Halla h({k}).",
  "s5a":"x² + {a} y x − {b} son polinomios: continuos en todo punto",
  "s5b":"un cociente es continuo donde el denominador no es 0: x ≠ {b}",
  "a5":"continua para todo x ≠ {b}; h({k}) = {v}",
  "name":"Continuidad y derivabilidad","fsub":"continua: sin salto ni hueco; derivable: además sin esquina (pendientes iguales a ambos lados)",
  "idea":"Recorre la gráfica hacia x = c por la izquierda y por la derecha. Si los dos recorridos llegan a la misma altura y el punto está ahí, f es continua en c. Si además las dos pendientes coinciden, la gráfica es suave: f es derivable.",
  "p.J":"salto f(c⁺) − f(c⁻)","p.h":"punto movido: f(c) − f(c⁻)","p.mL":"pendiente por la izquierda f′(c⁻)","p.mR":"pendiente por la derecha f′(c⁺)",
  "ex.taxi":"🚕 Saltos en la tarifa del taxímetro","ex.tax":"🧾 Tramo de impuestos escalonado","ex.coaster":"🎢 Vía suave de montaña rusa","ex.abs":"🏫 Esquina de |x|: distancia a la puerta del colegio",
  "taxi.xu":"km","taxi.xl":"distancia (km)","taxi.yl":"tarifa",
  "tax.xu":"mil","tax.xl":"ingreso (miles)","tax.yl":"impuesto (miles)",
  "coaster.xu":"m","coaster.xl":"a lo largo de la vía (m)","coaster.yl":"altura (m)",
  "abs.xu":"m","abs.xl":"posición x (m)","abs.yl":"distancia |x| (m)",
  "v.cont":"¿continua en c?","v.diff":"¿derivable en c?","v.yes":"sí","v.no":"no",
  "k.jump":"discontinuidad de salto","k.hole":"evitable (un hueco)","k.corner":"esquina (giro brusco)","k.smooth":"suave",
  "t1.jump":"Por la izquierda f → {L}, por la derecha f → {R}: un salto de {J}. Los límites laterales difieren, así que f no es continua en x = {c}, ni derivable.",
  "t1.hole":"Ambos lados se acercan a {L}, pero el punto está en {F}: un hueco de {h}. Redefine f({c}) = {L} y la discontinuidad desaparece.",
  "t1.corner":"Sin salto: f(c⁻) = f(c) = f(c⁺) = {L}, así que f es continua. Pero las pendientes son {mL} y {mR}: una esquina, y f no es derivable en x = {c}.",
  "t1.smooth":"Misma altura {L} por ambos lados y misma pendiente {mL}: f es continua y derivable en x = {c}. La tangente pasa recta.",
  "t2":"Prueba en dos pasos. Paso 1 (continuidad): f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R} deben coincidir. Paso 2 (derivabilidad): f′(c⁻) = {mL} y f′(c⁺) = {mR} deben coincidir.",
  "t3.taxi":"Pregunta: el taxímetro marca {L} hasta {c} km. ¿Qué paga un pasajero justo después de {c} km? ¿Por qué es un salto de {J}?",
  "t3.tax":"Pregunta: si se grava todo el ingreso al pasar el tramo, ¿qué le pasa a quien queda justo encima? ¿Por qué los tramos reales gravan solo la parte extra (sin salto, solo una esquina)?",
  "t3.coaster":"Pregunta: ¿qué sentirían los pasajeros si la vía tuviera un salto, o una esquina donde las pendientes {mL} y {mR} difieren?",
  "t3.abs":"Pregunta: |x| tiene pendiente −1 a un lado y +1 al otro. ¿Dónde está la esquina y cuál es la pendiente allí?",
  "t4.taxi":"Taxímetros, tarifas de aparcamiento y de correo son funciones escalonadas: continuas entre escalones y con saltos en cada límite.",
  "t4.tax":"Si cada tasa se aplica solo a la parte por encima del límite, el impuesto es continuo pero con esquinas: la pendiente (la tasa) cambia en cada límite.",
  "t4.coaster":"Los ingenieros unen los tramos de vía con igual altura e igual pendiente (e incluso igual curvatura) para que el viaje sea suave.",
  "t4.abs":"Tu distancia a la puerta al pasar junto a ella es |x|: baja, toca 0 y vuelve a subir, con una esquina en 0.",
  "q1":"En la pizarra, cerca de x = {c}: f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R}; las pendientes son f′(c⁻) = {mL} y f′(c⁺) = {mR}. ¿Es f continua en {c}? ¿Es derivable allí?",
  "s.eq":"iguales","s.neq":"distintos",
  "a.both":"continua y derivable","a.cont":"continua, no derivable","a.none":"no continua, por tanto no derivable",
  "q2":"f(x) = kx {b} para x ≤ {a}, y f(x) = x² para x > {a}. Halla k para que f sea continua en x = {a}.",
  "q3":"¿Es f(x) = |x − {a}| derivable en x = {a}? Halla f′({b}).",
  "a3":"no derivable en {a}; f′({b}) = {d}",
  "q4":"Un aparcamiento cobra {p} hasta {h} horas y {q} por más tiempo. ¿Dónde es discontinua la tarifa y de cuánto es el salto?",
  "a4":"a las {h} horas: un salto de {j}",
  "c.cont":"continua","c.ncont":"no continua","c.diff":"derivable","c.ndiff":"no derivable"
 },
 hi:{
  "sw.and":"और","sw.ivt1":"एक वक्र ऊँचाई {fa} (x = 0 पर) से शुरू होकर ऊँचाई {fb} (x = 4 पर) पर खत्म होता है। सवाल: क्या यह ऊँचाई k = {k} से गुज़रता है?","sw.ivtIdea":"<b>मध्यवर्ती मान का विचार</b>: अगर आप पेंसिल उठाए बिना (बिना छलांग) वक्र खींचें, तो वह अपनी शुरुआत और अंत के बीच की हर ऊँचाई को ज़रूर पार करेगा।","sw.notBetween":"{k} मान {fa} और {fb} के बीच नहीं है, इसलिए कोई गारंटी नहीं।","sw.must":"कोई छलांग नहीं, और {k} दोनों सिरों के बीच है, इसलिए यह <b>ज़रूर</b> पार करेगा: x = {xs} पर।","sw.luck":"यहाँ {J} की छलांग है, इसलिए कोई गारंटी नहीं, पर संयोग से यह x = {xs} पर पार करता है।","sw.skip":"x = 2 पर {J} की छलांग है, और वक्र ऊँचाई {k} को <b>छोड़ देता है</b>: सांतत्य के बिना गारंटी टूट जाती है।","sw.ivtTry":"करके देखिए: छलांग J को 0 कीजिए और वक्र को जुड़कर सुनहरी रेखा पार करते देखिए।","sw.taxi":"एक टैक्सी मीटर {c} km तक की यात्रा के लिए {L} दिखाता है। {c} km के ठीक बाद वह {R} दिखाता है।","sw.tax":"एक कर नियम {c} हज़ार की आय पर बदलता है। उससे ठीक नीचे कर {L} है; ठीक ऊपर {R}।","sw.coaster":"रोलर-कोस्टर की पटरी के दो टुकड़े {c} m पर मिलते हैं। बायाँ टुकड़ा ऊँचाई {L} पर खत्म होता है, दायाँ {R} पर शुरू होता है।","sw.abs":"आप स्कूल के गेट के पास से गुज़रते हैं। उससे आपकी दूरी |x| है: गेट पर घटकर 0 हो जाती है, फिर बढ़ने लगती है।","sw.defn":"किसी बिंदु पर आलेख <b>संतत</b> है अगर आप पेंसिल उठाए बिना उसके पार खींच सकें: बाईं ऊँचाई = बिंदु की ऊँचाई = दाईं ऊँचाई। वह <b>चिकना</b> (अवकलनीय) है अगर ढाल भी मिलें, कोई नुकीला कोना न हो।","sw.jump":"बाएँ {L}, दाएँ {R}: {J} की <b>छलांग</b>। संतत नहीं, इसलिए चिकना भी नहीं।","sw.hole":"दोनों ओर से मान {L} की ओर जाता है, पर बिंदु खुद {F} पर है: एक <b>छेद</b>। संतत नहीं।","sw.corner":"ऊँचाइयाँ मिलती हैं ({L}), इसलिए संतत है। पर ढाल अलग हैं, {mL} और {mR}: एक नुकीला <b>कोना</b>, इसलिए चिकना नहीं।","sw.smooth":"ऊँचाइयाँ मिलती हैं ({L}) और ढाल भी मिलते हैं ({mL}): संतत <b>और</b> चिकना।","sw.try":"करके देखिए: छलांग J स्लाइडर को 0 कीजिए, फिर दोनों ढाल बराबर कीजिए, और जोड़ को चिकना होते देखिए।",
  "v.conti":"[a, b] पर संतत",
  "p.m":"क्या दिखाएँ","p.k":"k: लक्ष्य ऊँचाई (मध्यवर्ती मान)","v.betw":"k, f(a) और f(b) के बीच","i.t1":"कलम f को a = 0 से b = 4 तक खींचती है: f(a) = {fa}, f(b) = {fb}। सुनहरी रेखा y = k = {k} है।","i.t2.ok":"f संतत है और k = {k}, {fa} और {fb} के बीच है, इसलिए प्रमेय किसी c का वादा करता है जिसके लिए f(c) = k: यहाँ c = {c}।","i.t2.out":"k = {k}, f(a) = {fa} और f(b) = {fb} के बीच नहीं है, इसलिए प्रमेय कोई वादा नहीं करता (वक्र k तक पहुँचे या न पहुँचे: c = {c})।","i.t2.fail":"x = 2 पर {J} का उछाल {lo} और {hi} के बीच की हर ऊँचाई छोड़ देता है। k = {k}, f(a) और f(b) के बीच है, फिर भी कोई c नहीं जिसके लिए f(c) = k: सांतत्य के बिना प्रमेय विफल।","i.t2.luck":"x = 2 पर {J} का उछाल है, इसलिए प्रमेय कोई वादा नहीं करता। यहाँ फिर भी c है (c = {c}), पर संयोग से: k को {lo} और {hi} के बीच के अंतर में ले जाएँ और विफलता देखें।","i.t3":"पूछें: क्या {fa} से {fb} तक जाने वाला संतत वक्र ऊँचाई k = {k} को छोड़ सकता है? कलम उठाए बिना खींचकर देखें।","i.t4":"प्रमेय बताता है कि कोई c है, यह नहीं कि कितने या कहाँ। द्विभाजन एक ढूँढता है: [a, b] को आधा करें और वह आधा रखें जहाँ f − k का चिह्न बदलता है।","i.q1":"बोर्ड पर: [0, 4] पर f(x) = (x − 1)(x − 2)(x − 3) + x, और x > 2 के लिए {J} जोड़ें (0 = कोई उछाल नहीं)। क्या कोई c है जिसके लिए f(c) = {k}? ज्ञात करें।","i.s.ok":"f संतत है और k, f(a) और f(b) के बीच है ⇒ c है: c = {c}","i.s.out":"k, [f(a), f(b)] के बाहर है ⇒ प्रमेय कोई वादा नहीं करता; c: {c}","i.s.fail":"उछाल k को छोड़ देता है ⇒ कोई c नहीं: प्रमेय को सांतत्य चाहिए","i.s.luck":"संतत नहीं ⇒ कोई वादा नहीं, पर यहाँ c = {c}","i.und":"मध्यवर्ती मान प्रमेय","c.i.ok":"f(c) = k: c मिला","c.i.out":"k, [f(a), f(b)] के बाहर","c.i.fail":"कोई c नहीं: उछाल k छोड़ता है","c.i.luck":"c है, संयोग से",
  "tivt":"मध्यवर्ती मान प्रमेय: यदि f, [a, b] पर संतत है और N, f(a) और f(b) के बीच है, तो (a, b) में किसी c के लिए f(c) = N। एक उछाल (ऊपर जैसा) इसे तोड़ सकता है; संतत आलेख कोई मान नहीं छोड़ सकता। द्विभाजन विधि इसी से मूल को घेरती है।","qivt":"दिखाएँ कि x³ = {a} का एक मूल है, और एक द्विभाजन चरण से उसे घेरें।","sivt":"f संतत है और [{lo}, {hi}] पर चिह्न बदलता है, इसलिए मध्यवर्ती मान प्रमेय से बीच में एक मूल है।",
  "t5":"संतत फलनों का बीजगणित: यदि f और g, x = c पर संतत हैं, तो f + g, f − g, f · g और f ÷ g (जहाँ g(c) ≠ 0) भी संतत हैं। बहुपद, sin x, cos x, eˣ और |x| हर जगह संतत हैं, इसलिए इनके योग, गुणनफल और भागफल भी। सपाट g जोड़ने से उछाल नहीं मिटता: f + g अब भी x = {c} पर {J} उछलता है।",
  "q5":"h(x) = (x² + {a}) ÷ (x − {b}) कहाँ संतत है? h({k}) ज्ञात कीजिए।",
  "s5a":"x² + {a} और x − {b} बहुपद हैं: हर जगह संतत",
  "s5b":"भागफल वहाँ संतत है जहाँ हर 0 नहीं: x ≠ {b}",
  "a5":"सभी x ≠ {b} के लिए संतत; h({k}) = {v}",
  "name":"सांतत्य और अवकलनीयता","fsub":"संतत: न छलांग, न छेद; अवकलनीय: कोई कोना भी नहीं (दोनों ओर से ढाल बराबर)",
  "idea":"आलेख पर x = c की ओर बाएँ से और दाएँ से चलिए। यदि दोनों ओर से एक ही ऊँचाई मिले और बिंदु वहीं हो, तो f, c पर संतत है। यदि दोनों ढाल भी बराबर हों, तो आलेख वहाँ चिकना है: f अवकलनीय है।",
  "p.J":"छलांग f(c⁺) − f(c⁻)","p.h":"बिंदु खिसका: f(c) − f(c⁻)","p.mL":"बाएँ से ढाल f′(c⁻)","p.mR":"दाएँ से ढाल f′(c⁺)",
  "ex.taxi":"🚕 टैक्सी मीटर किराए की छलांग","ex.tax":"🧾 सीढ़ीदार कर स्लैब","ex.coaster":"🎢 रोलर कोस्टर की चिकनी पटरी","ex.abs":"🏫 |x| का कोना: विद्यालय के फाटक से दूरी",
  "taxi.xu":"किमी","taxi.xl":"दूरी (किमी)","taxi.yl":"किराया",
  "tax.xu":"हज़ार","tax.xl":"आय (हज़ार में)","tax.yl":"कर (हज़ार में)",
  "coaster.xu":"m","coaster.xl":"पटरी के साथ (m)","coaster.yl":"ऊँचाई (m)",
  "abs.xu":"m","abs.xl":"स्थिति x (m)","abs.yl":"दूरी |x| (m)",
  "v.cont":"c पर संतत?","v.diff":"c पर अवकलनीय?","v.yes":"हाँ","v.no":"नहीं",
  "k.jump":"छलांग असांतत्य","k.hole":"अपनेय (एक छेद)","k.corner":"कोना (तीखा मोड़)","k.smooth":"चिकना",
  "t1.jump":"बाएँ से f → {L}, दाएँ से f → {R}: {J} की छलांग। एकपक्षीय सीमाएँ अलग हैं, इसलिए f, x = {c} पर संतत नहीं है, और अवकलनीय भी नहीं।",
  "t1.hole":"दोनों ओर से मान {L} की ओर जाता है, पर बिंदु {F} पर है: {h} का छेद। f({c}) = {L} फिर से परिभाषित कीजिए और असांतत्य हट जाता है।",
  "t1.corner":"छलांग नहीं: f(c⁻) = f(c) = f(c⁺) = {L}, इसलिए f संतत है। पर ढाल {mL} और {mR} हैं: एक कोना, इसलिए f, x = {c} पर अवकलनीय नहीं।",
  "t1.smooth":"दोनों ओर से ऊँचाई {L} और ढाल {mL} एक समान: f, x = {c} पर संतत और अवकलनीय है। स्पर्शरेखा सीधी निकल जाती है।",
  "t2":"दो चरणों में जाँचिए। चरण 1 (सांतत्य): f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R} सब बराबर हों। चरण 2 (अवकलनीयता): f′(c⁻) = {mL} और f′(c⁺) = {mR} बराबर हों।",
  "t3.taxi":"पूछिए: मीटर {c} किमी तक {L} दिखाता है। {c} किमी के ठीक बाद यात्री कितना देता है? यह {J} की छलांग क्यों है?",
  "t3.tax":"पूछिए: स्लैब पार करते ही पूरी आय पर कर लगे तो ठीक ऊपर वाले व्यक्ति का क्या होगा? असली स्लैब केवल अतिरिक्त भाग पर कर क्यों लगाते हैं (छलांग नहीं, केवल कोना)?",
  "t3.coaster":"पूछिए: यदि पटरी में छलांग हो, या ऐसा कोना जहाँ ढाल {mL} और {mR} अलग हों, तो सवारों को कैसा लगेगा?",
  "t3.abs":"पूछिए: |x| की ढाल एक ओर −1 और दूसरी ओर +1 है। कोना कहाँ है, और वहाँ ढाल क्या है?",
  "t4.taxi":"मीटर, पार्किंग शुल्क और डाक दरें सीढ़ी फलन हैं: सीढ़ियों के बीच संतत, हर सीमा पर छलांग।",
  "t4.tax":"जब हर दर केवल सीमा से ऊपर वाले भाग पर लगे, तो कर संतत रहता है पर कोने बनते हैं: हर सीमा पर ढाल (दर) बदलती है।",
  "t4.coaster":"इंजीनियर पटरी के टुकड़ों को बराबर ऊँचाई और बराबर ढाल (और बराबर वक्रता) से जोड़ते हैं ताकि सवारी चिकनी हो।",
  "t4.abs":"फाटक के पास से गुज़रते समय उससे आपकी दूरी |x| है: घटती है, 0 छूती है और फिर बढ़ती है, 0 पर तीखे कोने के साथ।",
  "q1":"बोर्ड पर, x = {c} के पास: f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R}; ढाल f′(c⁻) = {mL} और f′(c⁺) = {mR}। क्या f, {c} पर संतत है? क्या वहाँ अवकलनीय है?",
  "s.eq":"बराबर","s.neq":"बराबर नहीं",
  "a.both":"संतत और अवकलनीय","a.cont":"संतत, अवकलनीय नहीं","a.none":"संतत नहीं, इसलिए अवकलनीय भी नहीं",
  "q2":"x ≤ {a} के लिए f(x) = kx {b}, और x > {a} के लिए f(x) = x²। k ज्ञात कीजिए ताकि f, x = {a} पर संतत हो।",
  "q3":"क्या f(x) = |x − {a}|, x = {a} पर अवकलनीय है? f′({b}) ज्ञात कीजिए।",
  "a3":"{a} पर अवकलनीय नहीं; f′({b}) = {d}",
  "q4":"पार्किंग शुल्क {h} घंटे तक {p} और उससे अधिक के लिए {q} है। शुल्क कहाँ असंतत है, और छलांग कितनी है?",
  "a4":"{h} घंटे पर: {j} की छलांग",
  "c.cont":"संतत","c.ncont":"संतत नहीं","c.diff":"अवकलनीय","c.ndiff":"अवकलनीय नहीं"
 },
 te:{
  "sw.and":"మరియు","sw.ivt1":"ఒక వక్రం మొదటి ఎత్తు {fa} (x = 0 వద్ద), చివరి ఎత్తు {fb} (x = 4 వద్ద). ప్రశ్న: అది ఎత్తు k = {k} ను దాటుతుందా?","sw.ivtIdea":"<b>మధ్యంతర విలువ భావన</b>: పెన్సిల్ ఎత్తకుండా (దూకుడు లేకుండా) వక్రం గీస్తే, అది మొదలు, చివర మధ్య ఉన్న ప్రతి ఎత్తునూ తప్పక దాటుతుంది.","sw.notBetween":"విలువ {k}, విలువలు {fa}, {fb} మధ్య లేదు, కాబట్టి ఏ హామీ లేదు.","sw.must":"దూకుడు లేదు, విలువ {k} రెండు చివరల మధ్య ఉంది, కాబట్టి అది <b>తప్పక</b> దాటుతుంది: x = {xs} వద్ద.","sw.luck":"ఇక్కడ దూకుడు పరిమాణం {J}, కాబట్టి హామీ లేదు, కానీ యాదృచ్ఛికంగా అది x = {xs} వద్ద దాటుతుంది.","sw.skip":"x = 2 వద్ద దూకుడు పరిమాణం {J}, వక్రం ఎత్తు {k} ను <b>దాటవేస్తుంది</b>: అవిచ్ఛిన్నత లేకపోతే హామీ విరిగిపోతుంది.","sw.ivtTry":"ప్రయత్నించండి: దూకుడు J ను 0 చేసి, వక్రం కలిసిపోయి బంగారు రేఖను దాటడం చూడండి.","sw.taxi":"ఒక టాక్సీ మీటర్ {c} km వరకు ప్రయాణాలకు {L} చూపుతుంది. {c} km దాటిన వెంటనే {R} చూపుతుంది.","sw.tax":"ఒక పన్ను నియమం {c} వేల ఆదాయం వద్ద మారుతుంది. దానికి కొంచెం కింద పన్ను {L}; కొంచెం పైన {R}.","sw.coaster":"రోలర్-కోస్టర్ పట్టా రెండు ముక్కలు {c} m వద్ద కలుస్తాయి. ఎడమ ముక్క చివరి ఎత్తు {L}, కుడి ముక్క మొదటి ఎత్తు {R}.","sw.abs":"మీరు పాఠశాల గేటు దాటి నడుస్తారు. దాని నుంచి మీ దూరం |x|: గేటు వద్ద 0 కి తగ్గి, తర్వాత మళ్లీ పెరుగుతుంది.","sw.defn":"పెన్సిల్ ఎత్తకుండా ఒక బిందువు గుండా గీయగలిగితే రేఖాచిత్రం అక్కడ <b>అవిచ్ఛిన్నం</b>: ఎడమ ఎత్తు = బిందువు ఎత్తు = కుడి ఎత్తు. వాలులు కూడా సరిపోతే, పదునైన మూల లేకపోతే అది <b>నునుపైనది</b> (అవకలనీయం).","sw.jump":"ఎడమ {L}, కుడి {R}: <b>దూకుడు</b> పరిమాణం {J}. అవిచ్ఛిన్నం కాదు, కాబట్టి నునుపైనదీ కాదు.","sw.hole":"రెండు వైపులా విలువ {L} వైపు వెళ్తుంది, కానీ బిందువు ఎత్తు మాత్రం {F}: ఒక <b>రంధ్రం</b>. అవిచ్ఛిన్నం కాదు.","sw.corner":"ఎత్తులు సరిపోయాయి ({L}), కాబట్టి అవిచ్ఛిన్నం. కానీ వాలులు వేరు, {mL}, {mR}: పదునైన <b>మూల</b>, కాబట్టి నునుపైనది కాదు.","sw.smooth":"ఎత్తులు సరిపోయాయి ({L}), వాలులూ సరిపోయాయి ({mL}): అవిచ్ఛిన్నం <b>మరియు</b> నునుపైనది.","sw.try":"ప్రయత్నించండి: దూకుడు J స్లైడర్‌ను 0 కి జరిపి, తర్వాత రెండు వాలులను సమానం చేసి, కలయిక నునుపుగా మారడం చూడండి.",
  "v.conti":"[a, b] పై అవిచ్ఛిన్నం",
  "p.m":"ఏమి చూపాలి","p.k":"k: లక్ష్య ఎత్తు (మధ్యంతర విలువ)","v.betw":"k, f(a), f(b) మధ్య","i.t1":"కలం f ను a = 0 నుంచి b = 4 వరకు గీస్తుంది: f(a) = {fa}, f(b) = {fb}. బంగారు రేఖ y = k = {k}.","i.t2.ok":"f అవిచ్ఛిన్నం, k = {k} అనేది {fa}, {fb} మధ్య ఉంది, కాబట్టి f(c) = k అయ్యే ఏదో c ఉంటుందని సిద్ధాంతం హామీ ఇస్తుంది: ఇక్కడ c = {c}.","i.t2.out":"k = {k} అనేది f(a) = {fa}, f(b) = {fb} మధ్య లేదు, కాబట్టి సిద్ధాంతం ఏ హామీ ఇవ్వదు (వక్రం k ని చేరవచ్చు, చేరకపోవచ్చు: c = {c}).","i.t2.fail":"x = 2 వద్ద {J} దూకుడు {lo}, {hi} మధ్య ప్రతి ఎత్తునూ దాటవేస్తుంది. k = {k} అనేది f(a), f(b) మధ్య ఉన్నా, f(c) = k అయ్యే c లేదు: అవిచ్ఛిన్నత లేకపోతే సిద్ధాంతం విఫలం.","i.t2.luck":"x = 2 వద్ద {J} దూకుడు ఉంది, కాబట్టి సిద్ధాంతం ఏ హామీ ఇవ్వదు. ఇక్కడ c ఉంది (c = {c}), కానీ అదృష్టవశాత్తు: k ని {lo}, {hi} మధ్య ఖాళీలోకి జరిపి విఫలం చూడండి.","i.t3":"అడగండి: {fa} నుంచి {fb} కి వెళ్ళే అవిచ్ఛిన్న వక్రం k = {k} ఎత్తును దాటవేయగలదా? కలం ఎత్తకుండా గీసి చూడండి.","i.t4":"సిద్ధాంతం ఏదో c ఉందని మాత్రమే చెబుతుంది, ఎన్ని లేదా ఎక్కడ అని కాదు. ద్విఖండన ఒకటి కనుగొంటుంది: [a, b] ని సగం చేసి f − k గుర్తు మారే సగాన్ని ఉంచండి.","i.q1":"బోర్డుపై: [0, 4] పై f(x) = (x − 1)(x − 2)(x − 3) + x, x > 2 కి {J} కలపండి (0 = దూకుడు లేదు). f(c) = {k} అయ్యే c ఉందా? కనుగొనండి.","i.s.ok":"f అవిచ్ఛిన్నం, k అనేది f(a), f(b) మధ్య ⇒ c ఉంది: c = {c}","i.s.out":"k అనేది [f(a), f(b)] బయట ⇒ సిద్ధాంతం హామీ ఇవ్వదు; c: {c}","i.s.fail":"దూకుడు k ని దాటవేస్తుంది ⇒ c లేదు: సిద్ధాంతానికి అవిచ్ఛిన్నత కావాలి","i.s.luck":"అవిచ్ఛిన్నం కాదు ⇒ హామీ లేదు, కానీ ఇక్కడ c = {c}","i.und":"మధ్యంతర విలువ సిద్ధాంతం","c.i.ok":"f(c) = k: c దొరికింది","c.i.out":"k, [f(a), f(b)] బయట","c.i.fail":"c లేదు: దూకుడు k ని దాటింది","c.i.luck":"c ఉంది, అదృష్టవశాత్తు",
  "tivt":"మధ్యంతర విలువ సిద్ధాంతం: f, [a, b] పై అవిచ్ఛిన్నమై N, f(a), f(b) మధ్య ఉంటే, (a, b) లో ఏదో c కి f(c) = N. ఒక దూకుడు (పైన ఉన్నట్లు) దీన్ని భంగపరచగలదు; అవిచ్ఛిన్న గ్రాఫ్ ఏ విలువనూ దాటవేయదు. ద్విఖండన పద్ధతి దీనితో మూలాన్ని పట్టుకుంటుంది.","qivt":"x³ = {a} కి మూలం ఉందని చూపి, ఒక ద్విఖండన అడుగుతో దాన్ని పరిమితం చేయండి.","sivt":"f అవిచ్ఛిన్నం, [{lo}, {hi}] పై గుర్తు మారుతుంది, కాబట్టి మధ్యంతర విలువ సిద్ధాంతం ప్రకారం మధ్యలో మూలం ఉంది.",
  "t5":"అవిచ్ఛిన్న ప్రమేయాల బీజగణితం: x = c వద్ద f, g అవిచ్ఛిన్నమైతే f + g, f − g, f · g, f ÷ g (g(c) ≠ 0 అయితే) కూడా అవిచ్ఛిన్నం. బహుపదులు, sin x, cos x, eˣ, |x| అన్నిచోట్లా అవిచ్ఛిన్నం, కాబట్టి వాటి మొత్తాలు, లబ్ధాలు, భాగఫలాలు కూడా. నునుపైన g ని కలిపినా దూకుడు పోదు: f + g ఇంకా x = {c} వద్ద {J} దూకుతుంది.",
  "q5":"h(x) = (x² + {a}) ÷ (x − {b}) ఎక్కడ అవిచ్ఛిన్నం? h({k}) కనుగొనండి.",
  "s5a":"x² + {a}, x − {b} బహుపదులు: అన్నిచోట్లా అవిచ్ఛిన్నం",
  "s5b":"హారం 0 కాని చోట భాగఫలం అవిచ్ఛిన్నం: x ≠ {b}",
  "a5":"అన్ని x ≠ {b} కి అవిచ్ఛిన్నం; h({k}) = {v}",
  "name":"అవిచ్ఛిన్నత, అవకలనీయత","fsub":"అవిచ్ఛిన్నం: దూకుడు లేదు, రంధ్రం లేదు; అవకలనీయం: మూల కూడా లేదు (రెండు వైపుల వాలు సమానం)",
  "idea":"రేఖాచిత్రంపై x = c వైపు ఎడమ నుండి, కుడి నుండి నడవండి. రెండు నడకలు ఒకే ఎత్తుకు చేరి, బిందువు అక్కడే ఉంటే f, c వద్ద అవిచ్ఛిన్నం. రెండు వాలులు కూడా సమానమైతే రేఖాచిత్రం అక్కడ నునుపుగా ఉంటుంది: f అవకలనీయం.",
  "p.J":"దూకుడు f(c⁺) − f(c⁻)","p.h":"జరిగిన బిందువు: f(c) − f(c⁻)","p.mL":"ఎడమ నుండి వాలు f′(c⁻)","p.mR":"కుడి నుండి వాలు f′(c⁺)",
  "ex.taxi":"🚕 టాక్సీ మీటర్ ఛార్జీ దూకుడు","ex.tax":"🧾 మెట్ల పన్ను స్లాబ్","ex.coaster":"🎢 నునుపైన రోలర్ కోస్టర్ ట్రాక్","ex.abs":"🏫 |x| మూల: పాఠశాల గేటు నుండి దూరం",
  "taxi.xu":"కి.మీ","taxi.xl":"దూరం (కి.మీ)","taxi.yl":"ఛార్జీ",
  "tax.xu":"వేలు","tax.xl":"ఆదాయం (వేలలో)","tax.yl":"పన్ను (వేలలో)",
  "coaster.xu":"m","coaster.xl":"ట్రాక్ వెంబడి (m)","coaster.yl":"ఎత్తు (m)",
  "abs.xu":"m","abs.xl":"స్థానం x (m)","abs.yl":"దూరం |x| (m)",
  "v.cont":"c వద్ద అవిచ్ఛిన్నమా?","v.diff":"c వద్ద అవకలనీయమా?","v.yes":"అవును","v.no":"కాదు",
  "k.jump":"దూకుడు విచ్ఛిన్నత","k.hole":"తొలగించగల (ఒక రంధ్రం)","k.corner":"మూల (పదునైన మలుపు)","k.smooth":"నునుపు",
  "t1.jump":"ఎడమ నుండి f → {L}, కుడి నుండి f → {R}: {J} దూకుడు. ఏకపార్శ్వ అవధులు వేరు, కాబట్టి f, x = {c} వద్ద అవిచ్ఛిన్నం కాదు, అవకలనీయం కూడా కాదు.",
  "t1.hole":"రెండు వైపులా విలువ {L} ని సమీపిస్తుంది, కానీ బిందువు {F} వద్ద ఉంది: {h} రంధ్రం. f({c}) = {L} గా మళ్లీ నిర్వచిస్తే విచ్ఛిన్నత తొలగిపోతుంది.",
  "t1.corner":"దూకుడు లేదు: f(c⁻) = f(c) = f(c⁺) = {L}, కాబట్టి f అవిచ్ఛిన్నం. కానీ వాలులు {mL}, {mR}: ఒక మూల, కాబట్టి f, x = {c} వద్ద అవకలనీయం కాదు.",
  "t1.smooth":"రెండు వైపులా ఒకే ఎత్తు {L}, ఒకే వాలు {mL}: f, x = {c} వద్ద అవిచ్ఛిన్నం, అవకలనీయం. స్పర్శరేఖ నేరుగా వెళ్తుంది.",
  "t2":"రెండు దశల్లో పరీక్షించండి. దశ 1 (అవిచ్ఛిన్నత): f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R} అన్నీ సమానం కావాలి. దశ 2 (అవకలనీయత): f′(c⁻) = {mL}, f′(c⁺) = {mR} సమానం కావాలి.",
  "t3.taxi":"అడగండి: మీటర్ {c} కి.మీ వరకు {L} చూపిస్తుంది. {c} కి.మీ దాటగానే ప్రయాణికుడు ఎంత చెల్లిస్తాడు? అది {J} దూకుడు ఎందుకు?",
  "t3.tax":"అడగండి: స్లాబ్ దాటగానే మొత్తం ఆదాయంపై పన్ను వేస్తే, కొంచెం పైన ఉన్నవారికి ఏమవుతుంది? నిజమైన స్లాబ్‌లు అదనపు భాగంపై మాత్రమే ఎందుకు పన్ను వేస్తాయి (దూకుడు లేదు, మూల మాత్రమే)?",
  "t3.coaster":"అడగండి: ట్రాక్‌లో దూకుడు ఉంటే, లేదా వాలులు {mL}, {mR} వేరైన మూల ఉంటే ప్రయాణికులకు ఎలా అనిపిస్తుంది?",
  "t3.abs":"అడగండి: |x| వాలు ఒక వైపు −1, మరో వైపు +1. మూల ఎక్కడ ఉంది, అక్కడ వాలు ఎంత?",
  "t4.taxi":"మీటర్లు, పార్కింగ్ రుసుము, తపాలా రేట్లు మెట్ల ప్రమేయాలు: మెట్ల మధ్య అవిచ్ఛిన్నం, ప్రతి పరిమితి వద్ద దూకుడు.",
  "t4.tax":"ప్రతి రేటు పరిమితి పైన ఉన్న భాగానికే వర్తిస్తే పన్ను అవిచ్ఛిన్నంగా ఉంటుంది కానీ మూలలు ఉంటాయి: ప్రతి పరిమితి వద్ద వాలు (రేటు) మారుతుంది.",
  "t4.coaster":"ప్రయాణం నునుపుగా ఉండేలా ఇంజనీర్లు ట్రాక్ ముక్కలను సమాన ఎత్తు, సమాన వాలు (సమాన వక్రత కూడా) తో కలుపుతారు.",
  "t4.abs":"గేటు దాటుతూ నడిచేటప్పుడు దాని నుండి మీ దూరం |x|: తగ్గుతుంది, 0 ను తాకుతుంది, మళ్లీ పెరుగుతుంది, 0 వద్ద పదునైన మూలతో.",
  "q1":"బోర్డుపై, x = {c} దగ్గర: f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R}; వాలులు f′(c⁻) = {mL}, f′(c⁺) = {mR}. f, {c} వద్ద అవిచ్ఛిన్నమా? అక్కడ అవకలనీయమా?",
  "s.eq":"సమానం","s.neq":"సమానం కాదు",
  "a.both":"అవిచ్ఛిన్నం, అవకలనీయం","a.cont":"అవిచ్ఛిన్నం, అవకలనీయం కాదు","a.none":"అవిచ్ఛిన్నం కాదు, కాబట్టి అవకలనీయం కాదు",
  "q2":"x ≤ {a} కి f(x) = kx {b}, x > {a} కి f(x) = x². f, x = {a} వద్ద అవిచ్ఛిన్నం అయ్యేలా k కనుగొనండి.",
  "q3":"f(x) = |x − {a}|, x = {a} వద్ద అవకలనీయమా? f′({b}) కనుగొనండి.",
  "a3":"{a} వద్ద అవకలనీయం కాదు; f′({b}) = {d}",
  "q4":"పార్కింగ్ రుసుము {h} గంటల వరకు {p}, అంతకు మించితే {q}. రుసుము ఎక్కడ విచ్ఛిన్నం, దూకుడు ఎంత?",
  "a4":"{h} గంటల వద్ద: {j} దూకుడు",
  "c.cont":"అవిచ్ఛిన్నం","c.ncont":"అవిచ్ఛిన్నం కాదు","c.diff":"అవకలనీయం","c.ndiff":"అవకలనీయం కాదు"
 },
 ta:{
  "sw.and":"மற்றும்","sw.ivt1":"ஒரு வளைவின் தொடக்க உயரம் {fa} (x = 0), முடிவு உயரம் {fb} (x = 4). கேள்வி: அது உயரம் k = {k} ஐக் கடக்கிறதா?","sw.ivtIdea":"<b>இடைமதிப்புக் கருத்து</b>: பென்சிலைத் தூக்காமல் (தாவல் இல்லாமல்) வளைவை வரைந்தால், அது தொடக்கத்துக்கும் முடிவுக்கும் இடையிலான ஒவ்வோர் உயரத்தையும் கட்டாயம் கடக்கும்.","sw.notBetween":"மதிப்பு {k}, மதிப்புகள் {fa}, {fb} இடையே இல்லை, எனவே எந்த உத்தரவாதமும் இல்லை.","sw.must":"தாவல் இல்லை, மதிப்பு {k} இரு முனைகளுக்கும் இடையே உள்ளது, எனவே அது <b>கட்டாயம்</b> கடக்கும்: x = {xs} இல்.","sw.luck":"இங்கே தாவலின் அளவு {J}, எனவே உத்தரவாதம் இல்லை, ஆனால் தற்செயலாக அது x = {xs} இல் கடக்கிறது.","sw.skip":"x = 2 இல் தாவலின் அளவு {J}, வளைவு உயரம் {k} ஐத் <b>தாண்டிவிடுகிறது</b>: தொடர்ச்சி இல்லாவிட்டால் உத்தரவாதம் உடைகிறது.","sw.ivtTry":"முயன்று பாருங்கள்: தாவல் J ஐ 0 ஆக்கி, வளைவு இணைந்து தங்கக் கோட்டைக் கடப்பதைப் பாருங்கள்.","sw.taxi":"ஒரு டாக்சி மீட்டர் {c} km வரையிலான பயணங்களுக்கு {L} காட்டுகிறது. {c} km தாண்டியவுடன் {R} காட்டுகிறது.","sw.tax":"ஒரு வரி விதி {c} ஆயிரம் வருமானத்தில் மாறுகிறது. அதற்குச் சற்றுக் கீழே வரி {L}; சற்று மேலே {R}.","sw.coaster":"ரோலர்-கோஸ்டர் தண்டவாளத்தின் இரண்டு துண்டுகள் {c} m இல் சந்திக்கின்றன. இடது துண்டின் முடிவு உயரம் {L}, வலது துண்டின் தொடக்க உயரம் {R}.","sw.abs":"நீங்கள் பள்ளி வாயிலைக் கடந்து நடக்கிறீர்கள். அதிலிருந்து உங்கள் தூரம் |x|: வாயிலில் 0 ஆகக் குறைந்து, பிறகு மீண்டும் கூடுகிறது.","sw.defn":"பென்சிலைத் தூக்காமல் ஒரு புள்ளி வழியே வரைய முடிந்தால் வரைபடம் அங்கே <b>தொடர்ச்சியானது</b>: இட உயரம் = புள்ளி உயரம் = வல உயரம். சாய்வுகளும் பொருந்தி, கூர்மையான மூலை இல்லையென்றால் அது <b>மென்மையானது</b> (வகையிடத்தக்கது).","sw.jump":"இடது {L}, வலது {R}: <b>தாவலின்</b> அளவு {J}. தொடர்ச்சியற்றது, எனவே மென்மையானதும் அல்ல.","sw.hole":"இரு பக்கமும் மதிப்பு {L} ஐ நோக்கிச் செல்கிறது, ஆனால் புள்ளியின் உயரம் மட்டும் {F}: ஒரு <b>துளை</b>. தொடர்ச்சியற்றது.","sw.corner":"உயரங்கள் பொருந்துகின்றன ({L}), எனவே தொடர்ச்சியானது. ஆனால் சாய்வுகள் வேறு, {mL}, {mR}: கூர்மையான <b>மூலை</b>, எனவே மென்மையானது அல்ல.","sw.smooth":"உயரங்கள் பொருந்துகின்றன ({L}), சாய்வுகளும் பொருந்துகின்றன ({mL}): தொடர்ச்சியானது <b>மற்றும்</b> மென்மையானது.","sw.try":"முயன்று பாருங்கள்: தாவல் J நகர்த்தியை 0 க்கு நகர்த்தி, பிறகு இரண்டு சாய்வுகளையும் சமமாக்கி, இணைப்பு மென்மையாவதைப் பாருங்கள்.",
  "v.conti":"[a, b] இல் தொடர்ச்சியானது",
  "p.m":"எதைக் காட்டுவது","p.k":"k: இலக்கு உயரம் (இடைமதிப்பு)","v.betw":"k, f(a), f(b) க்கு இடையே","i.t1":"பேனா f ஐ a = 0 இலிருந்து b = 4 வரை வரைகிறது: f(a) = {fa}, f(b) = {fb}. தங்கக் கோடு y = k = {k}.","i.t2.ok":"f தொடர்ச்சியானது, k = {k} என்பது {fa}, {fb} க்கு இடையே உள்ளது, எனவே f(c) = k ஆகும் ஏதோ c உண்டு எனத் தேற்றம் உறுதி அளிக்கிறது: இங்கு c = {c}.","i.t2.out":"k = {k} என்பது f(a) = {fa}, f(b) = {fb} க்கு இடையே இல்லை, எனவே தேற்றம் எந்த உறுதியும் தரவில்லை (வளைவரை k ஐ அடையலாம் அல்லது அடையாமல் போகலாம்: c = {c}).","i.t2.fail":"x = 2 இல் {J} தாவல் {lo}, {hi} க்கு இடையிலான எல்லா உயரங்களையும் தாண்டுகிறது. k = {k} என்பது f(a), f(b) க்கு இடையே இருந்தும் f(c) = k ஆகும் c இல்லை: தொடர்ச்சி இல்லாமல் தேற்றம் தோல்வி.","i.t2.luck":"x = 2 இல் {J} தாவல் உள்ளது, எனவே தேற்றம் உறுதி தரவில்லை. இங்கு c உள்ளது (c = {c}), ஆனால் தற்செயலாக: k ஐ {lo}, {hi} இடைவெளிக்குள் நகர்த்தித் தோல்வியைப் பாருங்கள்.","i.t3":"கேளுங்கள்: {fa} இலிருந்து {fb} வரை செல்லும் தொடர்ச்சியான வளைவரை k = {k} உயரத்தைத் தவறவிட முடியுமா? பேனாவைத் தூக்காமல் வரைந்து பாருங்கள்.","i.t4":"ஏதோ c உண்டு என்றுதான் தேற்றம் சொல்கிறது, எத்தனை அல்லது எங்கே என்று அல்ல. இருகூறாக்கல் ஒன்றைக் கண்டுபிடிக்கும்: [a, b] ஐப் பாதியாக்கி f − k குறி மாறும் பாதியை வைத்துக்கொள்ளுங்கள்.","i.q1":"பலகையில்: [0, 4] இல் f(x) = (x − 1)(x − 2)(x − 3) + x, x > 2 க்கு {J} கூட்டுக (0 = தாவல் இல்லை). f(c) = {k} ஆகும் c உண்டா? காண்க.","i.s.ok":"f தொடர்ச்சியானது, k என்பது f(a), f(b) க்கு இடையே ⇒ c உண்டு: c = {c}","i.s.out":"k, [f(a), f(b)] க்கு வெளியே ⇒ தேற்றம் உறுதி தராது; c: {c}","i.s.fail":"தாவல் k ஐத் தாண்டுகிறது ⇒ c இல்லை: தேற்றத்துக்குத் தொடர்ச்சி தேவை","i.s.luck":"தொடர்ச்சியற்றது ⇒ உறுதி இல்லை, ஆனால் இங்கு c = {c}","i.und":"இடைமதிப்புத் தேற்றம்","c.i.ok":"f(c) = k: c கிடைத்தது","c.i.out":"k, [f(a), f(b)] க்கு வெளியே","c.i.fail":"c இல்லை: தாவல் k ஐத் தாண்டியது","c.i.luck":"c உண்டு, தற்செயலாக",
  "tivt":"இடைமதிப்புத் தேற்றம்: f, [a, b] இல் தொடர்ச்சியானது, N, f(a) க்கும் f(b) க்கும் இடையே எனில், (a, b) இல் ஏதோ c க்கு f(c) = N. ஒரு தாவல் (மேலே உள்ளது போல) இதை உடைக்கலாம்; தொடர்ச்சியான வரைபடம் எந்த மதிப்பையும் தாண்ட முடியாது. இருகூறாக்கல் முறை இதைக் கொண்டு மூலத்தைச் சிக்கவைக்கிறது.","qivt":"x³ = {a} க்கு ஒரு மூலம் உண்டு எனக் காட்டி, ஓர் இருகூறாக்கல் படியால் அதை வரம்பிடுக.","sivt":"f தொடர்ச்சியானது, [{lo}, {hi}] இல் குறி மாறுகிறது, எனவே இடைமதிப்புத் தேற்றப்படி இடையே ஒரு மூலம் உண்டு.",
  "t5":"தொடர்ச் சார்புகளின் இயற்கணிதம்: x = c இல் f, g தொடர்ச்சியானவை எனில் f + g, f − g, f · g, f ÷ g (g(c) ≠ 0 எனில்) உம் தொடர்ச்சியானவை. பல்லுறுப்புக் கோவைகள், sin x, cos x, eˣ, |x| எங்கும் தொடர்ச்சியானவை; எனவே அவற்றின் கூட்டல், பெருக்கல், வகுத்தல் உம். மென்மையான g ஐக் கூட்டினாலும் தாவல் மறையாது: f + g இன்னும் x = {c} இல் {J} தாவுகிறது.",
  "q5":"h(x) = (x² + {a}) ÷ (x − {b}) எங்கே தொடர்ச்சியானது? h({k}) காண்க.",
  "s5a":"x² + {a}, x − {b} பல்லுறுப்புக் கோவைகள்: எங்கும் தொடர்ச்சியானவை",
  "s5b":"பகுதி 0 அல்லாத இடத்தில் ஈவு தொடர்ச்சியானது: x ≠ {b}",
  "a5":"எல்லா x ≠ {b} க்கும் தொடர்ச்சியானது; h({k}) = {v}",
  "name":"தொடர்ச்சியும் வகையிடத்தக்க தன்மையும்","fsub":"தொடர்ச்சி: தாவல் இல்லை, துளை இல்லை; வகையிடத்தக்கது: மூலையும் இல்லை (இரு பக்கச் சாய்வுகளும் சமம்)",
  "idea":"வரைபடத்தில் x = c நோக்கி இடப்புறமும் வலப்புறமும் இருந்து நடங்கள். இரு நடைகளும் ஒரே உயரத்தை அடைந்து புள்ளியும் அங்கேயே இருந்தால் f, c-இல் தொடர்ச்சியானது. இரு சாய்வுகளும் சமமானால் வரைபடம் அங்கு மென்மையானது: f வகையிடத்தக்கது.",
  "p.J":"தாவல் f(c⁺) − f(c⁻)","p.h":"நகர்ந்த புள்ளி: f(c) − f(c⁻)","p.mL":"இடப்புறச் சாய்வு f′(c⁻)","p.mR":"வலப்புறச் சாய்வு f′(c⁺)",
  "ex.taxi":"🚕 டாக்சி மீட்டர் கட்டணத் தாவல்","ex.tax":"🧾 படிநிலை வரி அடுக்கு","ex.coaster":"🎢 மென்மையான ரோலர் கோஸ்டர் பாதை","ex.abs":"🏫 |x| மூலை: பள்ளி வாயிலிலிருந்து தூரம்",
  "taxi.xu":"கி.மீ","taxi.xl":"தூரம் (கி.மீ)","taxi.yl":"கட்டணம்",
  "tax.xu":"ஆயிரம்","tax.xl":"வருமானம் (ஆயிரங்களில்)","tax.yl":"வரி (ஆயிரங்களில்)",
  "coaster.xu":"m","coaster.xl":"பாதை வழியே (m)","coaster.yl":"உயரம் (m)",
  "abs.xu":"m","abs.xl":"நிலை x (m)","abs.yl":"தூரம் |x| (m)",
  "v.cont":"c-இல் தொடர்ச்சியா?","v.diff":"c-இல் வகையிடத்தக்கதா?","v.yes":"ஆம்","v.no":"இல்லை",
  "k.jump":"தாவல் தொடர்ச்சியின்மை","k.hole":"நீக்கக்கூடியது (ஒரு துளை)","k.corner":"மூலை (கூர்மையான திருப்பம்)","k.smooth":"மென்மை",
  "t1.jump":"இடப்புறம் f → {L}, வலப்புறம் f → {R}: {J} தாவல். ஒருபக்க எல்லைகள் வேறுபடுவதால் f, x = {c}-இல் தொடர்ச்சியற்றது, வகையிடத்தக்கதும் அல்ல.",
  "t1.hole":"இரு பக்கங்களும் {L}-ஐ நெருங்குகின்றன, ஆனால் புள்ளி {F}-இல் உள்ளது: {h} துளை. f({c}) = {L} என மீண்டும் வரையறுத்தால் தொடர்ச்சியின்மை நீங்கும்.",
  "t1.corner":"தாவல் இல்லை: f(c⁻) = f(c) = f(c⁺) = {L}, எனவே f தொடர்ச்சியானது. ஆனால் சாய்வுகள் {mL}, {mR}: ஒரு மூலை, எனவே f, x = {c}-இல் வகையிடத்தக்கதல்ல.",
  "t1.smooth":"இரு பக்கமும் ஒரே உயரம் {L}, ஒரே சாய்வு {mL}: f, x = {c}-இல் தொடர்ச்சியானது, வகையிடத்தக்கது. தொடுகோடு நேராகச் செல்கிறது.",
  "t2":"இரு படிகளில் சோதியுங்கள். படி 1 (தொடர்ச்சி): f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R} அனைத்தும் சமமாக வேண்டும். படி 2 (வகையிடல்): f′(c⁻) = {mL}, f′(c⁺) = {mR} சமமாக வேண்டும்.",
  "t3.taxi":"கேளுங்கள்: மீட்டர் {c} கி.மீ வரை {L} காட்டுகிறது. {c} கி.மீ தாண்டியவுடன் பயணி எவ்வளவு செலுத்துவார்? அது ஏன் {J} தாவல்?",
  "t3.tax":"கேளுங்கள்: அடுக்கைத் தாண்டியவுடன் முழு வருமானத்திற்கும் வரி என்றால், சற்று மேலே உள்ளவருக்கு என்ன ஆகும்? உண்மையான அடுக்குகள் கூடுதல் பகுதிக்கு மட்டும் ஏன் வரி விதிக்கின்றன (தாவல் இல்லை, மூலை மட்டும்)?",
  "t3.coaster":"கேளுங்கள்: பாதையில் தாவல் இருந்தால், அல்லது சாய்வுகள் {mL}, {mR} வேறுபடும் மூலை இருந்தால் பயணிகள் என்ன உணர்வார்கள்?",
  "t3.abs":"கேளுங்கள்: |x|-இன் சாய்வு ஒரு பக்கம் −1, மறு பக்கம் +1. மூலை எங்கே, அங்கு சாய்வு என்ன?",
  "t4.taxi":"மீட்டர்கள், வாகன நிறுத்தக் கட்டணம், அஞ்சல் கட்டணம் ஆகியவை படிச் சார்புகள்: படிகளுக்கு இடையில் தொடர்ச்சி, ஒவ்வொரு வரம்பிலும் தாவல்.",
  "t4.tax":"ஒவ்வொரு வீதமும் வரம்புக்கு மேலுள்ள பகுதிக்கு மட்டும் என்றால் வரி தொடர்ச்சியானது, ஆனால் மூலைகள் உண்டு: ஒவ்வொரு வரம்பிலும் சாய்வு (வீதம்) மாறுகிறது.",
  "t4.coaster":"பயணம் மென்மையாக இருக்கப் பொறியாளர்கள் பாதைத் துண்டுகளைச் சம உயரம், சம சாய்வு (சம வளைவும்) கொண்டு இணைக்கிறார்கள்.",
  "t4.abs":"வாயிலைக் கடந்து நடக்கும்போது அதிலிருந்து உங்கள் தூரம் |x|: குறைந்து, 0-ஐத் தொட்டு, மீண்டும் கூடுகிறது; 0-இல் கூர்மையான மூலை.",
  "q1":"பலகையில், x = {c} அருகில்: f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R}; சாய்வுகள் f′(c⁻) = {mL}, f′(c⁺) = {mR}. f, {c}-இல் தொடர்ச்சியானதா? அங்கு வகையிடத்தக்கதா?",
  "s.eq":"சமம்","s.neq":"சமமல்ல",
  "a.both":"தொடர்ச்சியானது, வகையிடத்தக்கது","a.cont":"தொடர்ச்சியானது, வகையிடத்தக்கதல்ல","a.none":"தொடர்ச்சியற்றது, எனவே வகையிடத்தக்கதல்ல",
  "q2":"x ≤ {a}-க்கு f(x) = kx {b}, x > {a}-க்கு f(x) = x². f, x = {a}-இல் தொடர்ச்சியாக இருக்க k காண்க.",
  "q3":"f(x) = |x − {a}|, x = {a}-இல் வகையிடத்தக்கதா? f′({b}) காண்க.",
  "a3":"{a}-இல் வகையிடத்தக்கதல்ல; f′({b}) = {d}",
  "q4":"வாகன நிறுத்தக் கட்டணம் {h} மணி நேரம் வரை {p}, அதற்கு மேல் {q}. கட்டணம் எங்கே தொடர்ச்சியற்றது, தாவல் எவ்வளவு?",
  "a4":"{h} மணியில்: {j} தாவல்",
  "c.cont":"தொடர்ச்சியானது","c.ncont":"தொடர்ச்சியற்றது","c.diff":"வகையிடத்தக்கது","c.ndiff":"வகையிடத்தக்கதல்ல"
 },
 kn:{
  "sw.and":"ಮತ್ತು","sw.ivt1":"ಒಂದು ವಕ್ರರೇಖೆಯ ಆರಂಭದ ಎತ್ತರ {fa} (x = 0 ನಲ್ಲಿ), ಕೊನೆಯ ಎತ್ತರ {fb} (x = 4 ನಲ್ಲಿ). ಪ್ರಶ್ನೆ: ಅದು ಎತ್ತರ k = {k} ಅನ್ನು ದಾಟುತ್ತದೆಯೇ?","sw.ivtIdea":"<b>ಮಧ್ಯಂತರ ಮೌಲ್ಯದ ಕಲ್ಪನೆ</b>: ಪೆನ್ಸಿಲ್ ಎತ್ತದೆ (ಜಿಗಿತವಿಲ್ಲದೆ) ವಕ್ರರೇಖೆ ಎಳೆದರೆ, ಅದು ಆರಂಭ ಮತ್ತು ಅಂತ್ಯದ ನಡುವಿನ ಪ್ರತಿ ಎತ್ತರವನ್ನೂ ಖಂಡಿತ ದಾಟುತ್ತದೆ.","sw.notBetween":"ಮೌಲ್ಯ {k}, ಮೌಲ್ಯಗಳು {fa} ಮತ್ತು {fb} ನಡುವೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಯಾವ ಖಾತರಿಯೂ ಇಲ್ಲ.","sw.must":"ಜಿಗಿತವಿಲ್ಲ, ಮೌಲ್ಯ {k} ಎರಡು ತುದಿಗಳ ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ ಅದು <b>ಖಂಡಿತ</b> ದಾಟುತ್ತದೆ: x = {xs} ನಲ್ಲಿ.","sw.luck":"ಇಲ್ಲಿ ಜಿಗಿತದ ಗಾತ್ರ {J}, ಆದ್ದರಿಂದ ಖಾತರಿಯಿಲ್ಲ, ಆದರೆ ಆಕಸ್ಮಿಕವಾಗಿ ಅದು x = {xs} ನಲ್ಲಿ ದಾಟುತ್ತದೆ.","sw.skip":"x = 2 ನಲ್ಲಿ ಜಿಗಿತದ ಗಾತ್ರ {J}, ವಕ್ರರೇಖೆ ಎತ್ತರ {k} ಅನ್ನು <b>ಹಾರಿಬಿಡುತ್ತದೆ</b>: ಅವಿಚ್ಛಿನ್ನತೆ ಇಲ್ಲದಿದ್ದರೆ ಖಾತರಿ ಮುರಿಯುತ್ತದೆ.","sw.ivtTry":"ಪ್ರಯತ್ನಿಸಿ: ಜಿಗಿತ J ಅನ್ನು 0 ಮಾಡಿ, ವಕ್ರರೇಖೆ ಜೋಡಣೆಯಾಗಿ ಚಿನ್ನದ ರೇಖೆಯನ್ನು ದಾಟುವುದನ್ನು ನೋಡಿ.","sw.taxi":"ಒಂದು ಟ್ಯಾಕ್ಸಿ ಮೀಟರ್ {c} km ವರೆಗಿನ ಪ್ರಯಾಣಗಳಿಗೆ {L} ತೋರಿಸುತ್ತದೆ. {c} km ದಾಟಿದ ಕೂಡಲೇ {R} ತೋರಿಸುತ್ತದೆ.","sw.tax":"ಒಂದು ತೆರಿಗೆ ನಿಯಮ {c} ಸಾವಿರ ಆದಾಯದಲ್ಲಿ ಬದಲಾಗುತ್ತದೆ. ಅದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಕೆಳಗೆ ತೆರಿಗೆ {L}; ಸ್ವಲ್ಪ ಮೇಲೆ {R}.","sw.coaster":"ರೋಲರ್-ಕೋಸ್ಟರ್ ಹಳಿಯ ಎರಡು ತುಂಡುಗಳು {c} m ನಲ್ಲಿ ಸೇರುತ್ತವೆ. ಎಡ ತುಂಡಿನ ಕೊನೆಯ ಎತ್ತರ {L}, ಬಲ ತುಂಡಿನ ಆರಂಭದ ಎತ್ತರ {R}.","sw.abs":"ನೀವು ಶಾಲೆಯ ಗೇಟ್ ದಾಟಿ ನಡೆಯುತ್ತೀರಿ. ಅದರಿಂದ ನಿಮ್ಮ ದೂರ |x|: ಗೇಟ್‌ನಲ್ಲಿ 0 ಗೆ ಇಳಿದು, ನಂತರ ಮತ್ತೆ ಹೆಚ್ಚುತ್ತದೆ.","sw.defn":"ಪೆನ್ಸಿಲ್ ಎತ್ತದೆ ಒಂದು ಬಿಂದುವಿನ ಮೂಲಕ ಎಳೆಯಲು ಸಾಧ್ಯವಾದರೆ ನಕ್ಷೆ ಅಲ್ಲಿ <b>ಅವಿಚ್ಛಿನ್ನ</b>: ಎಡ ಎತ್ತರ = ಬಿಂದುವಿನ ಎತ್ತರ = ಬಲ ಎತ್ತರ. ಇಳಿಜಾರುಗಳೂ ಹೊಂದಿಕೆಯಾಗಿ, ಚೂಪಾದ ಮೂಲೆ ಇಲ್ಲದಿದ್ದರೆ ಅದು <b>ನಯವಾದದ್ದು</b> (ಅವಕಲನೀಯ).","sw.jump":"ಎಡ {L}, ಬಲ {R}: <b>ಜಿಗಿತದ</b> ಗಾತ್ರ {J}. ಅವಿಚ್ಛಿನ್ನವಲ್ಲ, ಆದ್ದರಿಂದ ನಯವಾದದ್ದೂ ಅಲ್ಲ.","sw.hole":"ಎರಡೂ ಕಡೆಯಿಂದ ಮೌಲ್ಯ {L} ಕಡೆಗೆ ಹೋಗುತ್ತದೆ, ಆದರೆ ಬಿಂದುವಿನ ಎತ್ತರ ಮಾತ್ರ {F}: ಒಂದು <b>ರಂಧ್ರ</b>. ಅವಿಚ್ಛಿನ್ನವಲ್ಲ.","sw.corner":"ಎತ್ತರಗಳು ಹೊಂದುತ್ತವೆ ({L}), ಆದ್ದರಿಂದ ಅವಿಚ್ಛಿನ್ನ. ಆದರೆ ಇಳಿಜಾರುಗಳು ಬೇರೆ, {mL} ಮತ್ತು {mR}: ಚೂಪಾದ <b>ಮೂಲೆ</b>, ಆದ್ದರಿಂದ ನಯವಾದದ್ದಲ್ಲ.","sw.smooth":"ಎತ್ತರಗಳು ಹೊಂದುತ್ತವೆ ({L}), ಇಳಿಜಾರುಗಳೂ ಹೊಂದುತ್ತವೆ ({mL}): ಅವಿಚ್ಛಿನ್ನ <b>ಮತ್ತು</b> ನಯವಾದದ್ದು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಜಿಗಿತ J ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗೆ ಸರಿಸಿ, ನಂತರ ಎರಡೂ ಇಳಿಜಾರುಗಳನ್ನು ಸಮ ಮಾಡಿ, ಜೋಡಣೆ ನಯವಾಗುವುದನ್ನು ನೋಡಿ.",
  "v.conti":"[a, b] ಮೇಲೆ ನಿರಂತರ",
  "p.m":"ಏನು ತೋರಿಸಬೇಕು","p.k":"k: ಗುರಿ ಎತ್ತರ (ಮಧ್ಯಂತರ ಮೌಲ್ಯ)","v.betw":"k, f(a) ಮತ್ತು f(b) ನಡುವೆ","i.t1":"ಲೇಖನಿ f ಅನ್ನು a = 0 ರಿಂದ b = 4 ರವರೆಗೆ ಎಳೆಯುತ್ತದೆ: f(a) = {fa}, f(b) = {fb}. ಚಿನ್ನದ ರೇಖೆ y = k = {k}.","i.t2.ok":"f ನಿರಂತರವಾಗಿದೆ ಮತ್ತು k = {k}, {fa} ಮತ್ತು {fb} ನಡುವೆ ಇದೆ, ಆದ್ದರಿಂದ f(c) = k ಆಗುವ ಯಾವುದೋ c ಇದೆ ಎಂದು ಪ್ರಮೇಯ ಭರವಸೆ ನೀಡುತ್ತದೆ: ಇಲ್ಲಿ c = {c}.","i.t2.out":"k = {k}, f(a) = {fa} ಮತ್ತು f(b) = {fb} ನಡುವೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಮೇಯ ಯಾವ ಭರವಸೆಯನ್ನೂ ನೀಡದು (ವಕ್ರರೇಖೆ k ತಲುಪಬಹುದು ಅಥವಾ ತಲುಪದಿರಬಹುದು: c = {c}).","i.t2.fail":"x = 2 ನಲ್ಲಿ {J} ಜಿಗಿತವು {lo} ಮತ್ತು {hi} ನಡುವಿನ ಪ್ರತಿ ಎತ್ತರವನ್ನೂ ಬಿಟ್ಟುಬಿಡುತ್ತದೆ. k = {k}, f(a) ಮತ್ತು f(b) ನಡುವೆ ಇದ್ದರೂ f(c) = k ಆಗುವ c ಇಲ್ಲ: ನಿರಂತರತೆ ಇಲ್ಲದೆ ಪ್ರಮೇಯ ವಿಫಲ.","i.t2.luck":"x = 2 ನಲ್ಲಿ {J} ಜಿಗಿತವಿದೆ, ಆದ್ದರಿಂದ ಪ್ರಮೇಯ ಭರವಸೆ ನೀಡದು. ಇಲ್ಲಿ c ಇದೆ (c = {c}), ಆದರೆ ಅದೃಷ್ಟದಿಂದ: k ಅನ್ನು {lo} ಮತ್ತು {hi} ನಡುವಿನ ಅಂತರಕ್ಕೆ ಸರಿಸಿ ವಿಫಲತೆ ನೋಡಿ.","i.t3":"ಕೇಳಿ: {fa} ರಿಂದ {fb} ಗೆ ಹೋಗುವ ನಿರಂತರ ವಕ್ರರೇಖೆ k = {k} ಎತ್ತರವನ್ನು ತಪ್ಪಿಸಬಹುದೇ? ಲೇಖನಿ ಎತ್ತದೆ ಎಳೆದು ನೋಡಿ.","i.t4":"ಯಾವುದೋ c ಇದೆ ಎಂದು ಮಾತ್ರ ಪ್ರಮೇಯ ಹೇಳುತ್ತದೆ, ಎಷ್ಟು ಅಥವಾ ಎಲ್ಲಿ ಎಂದಲ್ಲ. ದ್ವಿಭಾಜನ ಒಂದನ್ನು ಹುಡುಕುತ್ತದೆ: [a, b] ಅನ್ನು ಅರ್ಧ ಮಾಡಿ f − k ಚಿಹ್ನೆ ಬದಲಾಗುವ ಅರ್ಧವನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ.","i.q1":"ಫಲಕದಲ್ಲಿ: [0, 4] ಮೇಲೆ f(x) = (x − 1)(x − 2)(x − 3) + x, x > 2 ಗೆ {J} ಸೇರಿಸಿ (0 = ಜಿಗಿತ ಇಲ್ಲ). f(c) = {k} ಆಗುವ c ಇದೆಯೇ? ಕಂಡುಹಿಡಿಯಿರಿ.","i.s.ok":"f ನಿರಂತರ ಮತ್ತು k, f(a) ಮತ್ತು f(b) ನಡುವೆ ⇒ c ಇದೆ: c = {c}","i.s.out":"k, [f(a), f(b)] ಹೊರಗಿದೆ ⇒ ಪ್ರಮೇಯ ಭರವಸೆ ನೀಡದು; c: {c}","i.s.fail":"ಜಿಗಿತ k ಅನ್ನು ಬಿಟ್ಟುಬಿಡುತ್ತದೆ ⇒ c ಇಲ್ಲ: ಪ್ರಮೇಯಕ್ಕೆ ನಿರಂತರತೆ ಬೇಕು","i.s.luck":"ನಿರಂತರವಲ್ಲ ⇒ ಭರವಸೆ ಇಲ್ಲ, ಆದರೆ ಇಲ್ಲಿ c = {c}","i.und":"ಮಧ್ಯಂತರ ಮೌಲ್ಯ ಪ್ರಮೇಯ","c.i.ok":"f(c) = k: c ಸಿಕ್ಕಿತು","c.i.out":"k, [f(a), f(b)] ಹೊರಗೆ","c.i.fail":"c ಇಲ್ಲ: ಜಿಗಿತ k ಬಿಟ್ಟಿತು","c.i.luck":"c ಇದೆ, ಅದೃಷ್ಟದಿಂದ",
  "tivt":"ಮಧ್ಯಂತರ ಮೌಲ್ಯ ಪ್ರಮೇಯ: f, [a, b] ಮೇಲೆ ನಿರಂತರವಾಗಿದ್ದು N, f(a) ಮತ್ತು f(b) ನಡುವೆ ಇದ್ದರೆ, (a, b) ಯಲ್ಲಿ ಯಾವುದೋ c ಗೆ f(c) = N. ಜಿಗಿತ (ಮೇಲಿನಂತೆ) ಇದನ್ನು ಮುರಿಯಬಹುದು; ನಿರಂತರ ನಕ್ಷೆ ಯಾವ ಬೆಲೆಯನ್ನೂ ಬಿಟ್ಟು ಹೋಗದು. ದ್ವಿಭಾಜನ ವಿಧಾನ ಇದರಿಂದ ಮೂಲವನ್ನು ಹಿಡಿಯುತ್ತದೆ.","qivt":"x³ = {a} ಗೆ ಒಂದು ಮೂಲವಿದೆ ಎಂದು ತೋರಿಸಿ, ಒಂದು ದ್ವಿಭಾಜನ ಹಂತದಿಂದ ಅದನ್ನು ಸುತ್ತುವರಿಯಿರಿ.","sivt":"f ನಿರಂತರ ಮತ್ತು [{lo}, {hi}] ಮೇಲೆ ಚಿಹ್ನೆ ಬದಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಧ್ಯಂತರ ಮೌಲ್ಯ ಪ್ರಮೇಯದಂತೆ ನಡುವೆ ಮೂಲವಿದೆ.",
  "t5":"ಅವಿಚ್ಛಿನ್ನ ಫಲನಗಳ ಬೀಜಗಣಿತ: x = c ನಲ್ಲಿ f ಮತ್ತು g ಅವಿಚ್ಛಿನ್ನವಾಗಿದ್ದರೆ f + g, f − g, f · g ಮತ್ತು f ÷ g (g(c) ≠ 0 ಆದರೆ) ಸಹ ಅವಿಚ್ಛಿನ್ನ. ಬಹುಪದಗಳು, sin x, cos x, eˣ ಮತ್ತು |x| ಎಲ್ಲೆಡೆ ಅವಿಚ್ಛಿನ್ನ, ಆದ್ದರಿಂದ ಅವುಗಳ ಮೊತ್ತ, ಗುಣಲಬ್ಧ, ಭಾಗಲಬ್ಧಗಳೂ ಹಾಗೆಯೇ. ನಯವಾದ g ಸೇರಿಸಿದರೂ ಜಿಗಿತ ಹೋಗುವುದಿಲ್ಲ: f + g ಇನ್ನೂ x = {c} ನಲ್ಲಿ {J} ಜಿಗಿಯುತ್ತದೆ.",
  "q5":"h(x) = (x² + {a}) ÷ (x − {b}) ಎಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನ? h({k}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5a":"x² + {a} ಮತ್ತು x − {b} ಬಹುಪದಗಳು: ಎಲ್ಲೆಡೆ ಅವಿಚ್ಛಿನ್ನ",
  "s5b":"ಛೇದ 0 ಅಲ್ಲದಲ್ಲಿ ಭಾಗಲಬ್ಧ ಅವಿಚ್ಛಿನ್ನ: x ≠ {b}",
  "a5":"ಎಲ್ಲಾ x ≠ {b} ಗೆ ಅವಿಚ್ಛಿನ್ನ; h({k}) = {v}",
  "name":"ಅವಿಚ್ಛಿನ್ನತೆ ಮತ್ತು ಅವಕಲನೀಯತೆ","fsub":"ಅವಿಚ್ಛಿನ್ನ: ಜಿಗಿತವಿಲ್ಲ, ರಂಧ್ರವಿಲ್ಲ; ಅವಕಲನೀಯ: ಮೂಲೆಯೂ ಇಲ್ಲ (ಎರಡೂ ಕಡೆಯ ಇಳಿಜಾರು ಸಮ)",
  "idea":"ನಕ್ಷೆಯ ಮೇಲೆ x = c ಕಡೆಗೆ ಎಡದಿಂದ ಮತ್ತು ಬಲದಿಂದ ನಡೆಯಿರಿ. ಎರಡೂ ನಡಿಗೆಗಳು ಒಂದೇ ಎತ್ತರ ತಲುಪಿ ಬಿಂದುವೂ ಅಲ್ಲೇ ಇದ್ದರೆ f, c ಯಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನ. ಎರಡು ಇಳಿಜಾರುಗಳೂ ಸಮವಾದರೆ ನಕ್ಷೆ ಅಲ್ಲಿ ನಯವಾಗಿದೆ: f ಅವಕಲನೀಯ.",
  "p.J":"ಜಿಗಿತ f(c⁺) − f(c⁻)","p.h":"ಸರಿದ ಬಿಂದು: f(c) − f(c⁻)","p.mL":"ಎಡದಿಂದ ಇಳಿಜಾರು f′(c⁻)","p.mR":"ಬಲದಿಂದ ಇಳಿಜಾರು f′(c⁺)",
  "ex.taxi":"🚕 ಟ್ಯಾಕ್ಸಿ ಮೀಟರ್ ದರದ ಜಿಗಿತ","ex.tax":"🧾 ಮೆಟ್ಟಿಲು ತೆರಿಗೆ ಹಂತ","ex.coaster":"🎢 ನಯವಾದ ರೋಲರ್ ಕೋಸ್ಟರ್ ಹಳಿ","ex.abs":"🏫 |x| ಮೂಲೆ: ಶಾಲೆಯ ಗೇಟಿನಿಂದ ದೂರ",
  "taxi.xu":"ಕಿ.ಮೀ","taxi.xl":"ದೂರ (ಕಿ.ಮೀ)","taxi.yl":"ದರ",
  "tax.xu":"ಸಾವಿರ","tax.xl":"ಆದಾಯ (ಸಾವಿರಗಳಲ್ಲಿ)","tax.yl":"ತೆರಿಗೆ (ಸಾವಿರಗಳಲ್ಲಿ)",
  "coaster.xu":"m","coaster.xl":"ಹಳಿಯ ಉದ್ದಕ್ಕೂ (m)","coaster.yl":"ಎತ್ತರ (m)",
  "abs.xu":"m","abs.xl":"ಸ್ಥಾನ x (m)","abs.yl":"ದೂರ |x| (m)",
  "v.cont":"c ಯಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನವೇ?","v.diff":"c ಯಲ್ಲಿ ಅವಕಲನೀಯವೇ?","v.yes":"ಹೌದು","v.no":"ಇಲ್ಲ",
  "k.jump":"ಜಿಗಿತದ ವಿಚ್ಛಿನ್ನತೆ","k.hole":"ತೆಗೆಯಬಹುದಾದ (ಒಂದು ರಂಧ್ರ)","k.corner":"ಮೂಲೆ (ತೀಕ್ಷ್ಣ ತಿರುವು)","k.smooth":"ನಯ",
  "t1.jump":"ಎಡದಿಂದ f → {L}, ಬಲದಿಂದ f → {R}: {J} ಜಿಗಿತ. ಏಕಪಾರ್ಶ್ವ ಮಿತಿಗಳು ಬೇರೆ, ಆದ್ದರಿಂದ f, x = {c} ಯಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನವಲ್ಲ, ಅವಕಲನೀಯವೂ ಅಲ್ಲ.",
  "t1.hole":"ಎರಡೂ ಕಡೆ ಬೆಲೆ {L} ಅನ್ನು ಸಮೀಪಿಸುತ್ತದೆ, ಆದರೆ ಬಿಂದು {F} ನಲ್ಲಿದೆ: {h} ರಂಧ್ರ. f({c}) = {L} ಎಂದು ಮರು ವ್ಯಾಖ್ಯಾನಿಸಿದರೆ ವಿಚ್ಛಿನ್ನತೆ ಹೋಗುತ್ತದೆ.",
  "t1.corner":"ಜಿಗಿತವಿಲ್ಲ: f(c⁻) = f(c) = f(c⁺) = {L}, ಆದ್ದರಿಂದ f ಅವಿಚ್ಛಿನ್ನ. ಆದರೆ ಇಳಿಜಾರುಗಳು {mL}, {mR}: ಒಂದು ಮೂಲೆ, ಆದ್ದರಿಂದ f, x = {c} ಯಲ್ಲಿ ಅವಕಲನೀಯವಲ್ಲ.",
  "t1.smooth":"ಎರಡೂ ಕಡೆ ಒಂದೇ ಎತ್ತರ {L}, ಒಂದೇ ಇಳಿಜಾರು {mL}: f, x = {c} ಯಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನ ಮತ್ತು ಅವಕಲನೀಯ. ಸ್ಪರ್ಶರೇಖೆ ನೇರವಾಗಿ ಸಾಗುತ್ತದೆ.",
  "t2":"ಎರಡು ಹಂತಗಳಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ. ಹಂತ 1 (ಅವಿಚ್ಛಿನ್ನತೆ): f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R} ಎಲ್ಲವೂ ಸಮವಾಗಬೇಕು. ಹಂತ 2 (ಅವಕಲನೀಯತೆ): f′(c⁻) = {mL}, f′(c⁺) = {mR} ಸಮವಾಗಬೇಕು.",
  "t3.taxi":"ಕೇಳಿ: ಮೀಟರ್ {c} ಕಿ.ಮೀ ವರೆಗೆ {L} ತೋರಿಸುತ್ತದೆ. {c} ಕಿ.ಮೀ ದಾಟಿದ ಕೂಡಲೇ ಪ್ರಯಾಣಿಕ ಎಷ್ಟು ಕೊಡುತ್ತಾನೆ? ಅದು {J} ಜಿಗಿತ ಏಕೆ?",
  "t3.tax":"ಕೇಳಿ: ಹಂತ ದಾಟಿದ ಕೂಡಲೇ ಇಡೀ ಆದಾಯಕ್ಕೆ ತೆರಿಗೆ ಹಾಕಿದರೆ ಸ್ವಲ್ಪ ಮೇಲಿರುವವರಿಗೆ ಏನಾಗುತ್ತದೆ? ನಿಜವಾದ ಹಂತಗಳು ಹೆಚ್ಚುವರಿ ಭಾಗಕ್ಕೆ ಮಾತ್ರ ಏಕೆ ತೆರಿಗೆ ಹಾಕುತ್ತವೆ (ಜಿಗಿತವಿಲ್ಲ, ಮೂಲೆ ಮಾತ್ರ)?",
  "t3.coaster":"ಕೇಳಿ: ಹಳಿಯಲ್ಲಿ ಜಿಗಿತವಿದ್ದರೆ, ಅಥವಾ ಇಳಿಜಾರುಗಳು {mL}, {mR} ಬೇರೆಯಾದ ಮೂಲೆ ಇದ್ದರೆ ಸವಾರರಿಗೆ ಹೇಗನಿಸುತ್ತದೆ?",
  "t3.abs":"ಕೇಳಿ: |x| ನ ಇಳಿಜಾರು ಒಂದು ಕಡೆ −1, ಇನ್ನೊಂದು ಕಡೆ +1. ಮೂಲೆ ಎಲ್ಲಿದೆ, ಅಲ್ಲಿ ಇಳಿಜಾರು ಎಷ್ಟು?",
  "t4.taxi":"ಮೀಟರ್‌ಗಳು, ವಾಹನ ನಿಲುಗಡೆ ಶುಲ್ಕ, ಅಂಚೆ ದರಗಳು ಮೆಟ್ಟಿಲು ಉತ್ಪನ್ನಗಳು: ಮೆಟ್ಟಿಲುಗಳ ನಡುವೆ ಅವಿಚ್ಛಿನ್ನ, ಪ್ರತಿ ಮಿತಿಯಲ್ಲಿ ಜಿಗಿತ.",
  "t4.tax":"ಪ್ರತಿ ದರವೂ ಮಿತಿಯ ಮೇಲಿನ ಭಾಗಕ್ಕೆ ಮಾತ್ರ ಅನ್ವಯಿಸಿದರೆ ತೆರಿಗೆ ಅವಿಚ್ಛಿನ್ನ, ಆದರೆ ಮೂಲೆಗಳಿವೆ: ಪ್ರತಿ ಮಿತಿಯಲ್ಲಿ ಇಳಿಜಾರು (ದರ) ಬದಲಾಗುತ್ತದೆ.",
  "t4.coaster":"ಸವಾರಿ ನಯವಾಗಿರಲು ಎಂಜಿನಿಯರ್‌ಗಳು ಹಳಿಯ ತುಂಡುಗಳನ್ನು ಸಮ ಎತ್ತರ, ಸಮ ಇಳಿಜಾರು (ಸಮ ವಕ್ರತೆಯೂ) ಇಟ್ಟು ಜೋಡಿಸುತ್ತಾರೆ.",
  "t4.abs":"ಗೇಟನ್ನು ದಾಟಿ ನಡೆಯುವಾಗ ಅದರಿಂದ ನಿಮ್ಮ ದೂರ |x|: ಕಡಿಮೆಯಾಗಿ, 0 ಮುಟ್ಟಿ, ಮತ್ತೆ ಹೆಚ್ಚುತ್ತದೆ; 0 ಯಲ್ಲಿ ತೀಕ್ಷ್ಣ ಮೂಲೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ, x = {c} ಬಳಿ: f(c⁻) = {L}, f(c) = {F}, f(c⁺) = {R}; ಇಳಿಜಾರುಗಳು f′(c⁻) = {mL}, f′(c⁺) = {mR}. f, {c} ಯಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನವೇ? ಅಲ್ಲಿ ಅವಕಲನೀಯವೇ?",
  "s.eq":"ಸಮ","s.neq":"ಸಮವಲ್ಲ",
  "a.both":"ಅವಿಚ್ಛಿನ್ನ ಮತ್ತು ಅವಕಲನೀಯ","a.cont":"ಅವಿಚ್ಛಿನ್ನ, ಅವಕಲನೀಯವಲ್ಲ","a.none":"ಅವಿಚ್ಛಿನ್ನವಲ್ಲ, ಆದ್ದರಿಂದ ಅವಕಲನೀಯವಲ್ಲ",
  "q2":"x ≤ {a} ಗೆ f(x) = kx {b}, x > {a} ಗೆ f(x) = x². f, x = {a} ಯಲ್ಲಿ ಅವಿಚ್ಛಿನ್ನವಾಗಲು k ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"f(x) = |x − {a}|, x = {a} ಯಲ್ಲಿ ಅವಕಲನೀಯವೇ? f′({b}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a3":"{a} ಯಲ್ಲಿ ಅವಕಲನೀಯವಲ್ಲ; f′({b}) = {d}",
  "q4":"ವಾಹನ ನಿಲುಗಡೆ ಶುಲ್ಕ {h} ಗಂಟೆಗಳವರೆಗೆ {p}, ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿಗೆ {q}. ಶುಲ್ಕ ಎಲ್ಲಿ ವಿಚ್ಛಿನ್ನ, ಜಿಗಿತ ಎಷ್ಟು?",
  "a4":"{h} ಗಂಟೆಗಳಲ್ಲಿ: {j} ಜಿಗಿತ",
  "c.cont":"ಅವಿಚ್ಛಿನ್ನ","c.ncont":"ಅವಿಚ್ಛಿನ್ನವಲ್ಲ","c.diff":"ಅವಕಲನೀಯ","c.ndiff":"ಅವಕಲನೀಯವಲ್ಲ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; cw = route boost; the other groups are read by parse()
// jw jump · hw hole · sw slope · bw both sides · lw left · rw right · pw "per" · sm smooth
kw:{
  en:{ivw:["intermediate value","ivt"],law:["algebra of continuous functions","sum of continuous functions","continuity","discontinu","differentiab","continuous at","one-sided limit","left-hand limit","right-hand limit"],
    ex:{taxi:["taxi meter","taximeter","fare jumps"],tax:["tax slab","slab","income tax"],coaster:["roller coaster","coaster track"],abs:["school gate","absolute value"]},
    param:{J:["jump"],h:["hole"]},
    cw:["continuity","discontinu","differentiab","continuous at","removable"],
    jw:["jump"],hw:["hole","moved by","removable"],sw:["slope"],bw:["both sides","on both"],lw:["left"],rw:["right"],pw:["per "],sm:["smooth"]},
  es:{ivw:["valor intermedio","bolzano"],law:["álgebra de funciones continuas","continuidad","discontinu","derivabilidad","derivable","continua en","límite lateral"],
    ex:{taxi:["taxímetro","tarifa salta"],tax:["tramo de impuesto","tramo","impuesto"],coaster:["montaña rusa"],abs:["valor absoluto","puerta del colegio"]},
    param:{J:["salto"],h:["hueco"]},
    cw:["continuidad","discontinu","derivabilidad","derivable"],
    jw:["salta","salto"],hw:["hueco","evitable"],sw:["pendiente"],bw:["ambos lados"],lw:["izquierda"],rw:["derecha"],pw:["por km","por "],sm:["suave"]},
  hi:{ivw:["मध्यवर्ती मान"],law:["संतत फलनों का बीजगणित","सांतत्य","संतत फलन","असांतत्य","अवकलनीय","एकपक्षीय सीमा"],
    ex:{taxi:["टैक्सी मीटर","टैक्सी किराय"],tax:["कर स्लैब","स्लैब","आयकर"],coaster:["रोलर कोस्टर"],abs:["फाटक","निरपेक्ष मान"]},
    param:{J:["छलांग"],h:["छेद"]},
    cw:["सांतत्य","संतत फलन","असांतत्य","अवकलनीय"],
    jw:["छलांग"],hw:["छेद"],sw:["ढाल","प्रवणता"],bw:["दोनों ओर","दोनों तरफ"],lw:["बाएँ","बाईं"],rw:["दाएँ","दाईं"],pw:["प्रति"],sm:["चिकन"]},
  te:{ivw:["మధ్యంతర విలువ"],law:["అవిచ్ఛిన్న ప్రమేయాల బీజగణిత","అవిచ్ఛిన్న","విచ్ఛిన్న","అవకలనీయ","ఏకపార్శ్వ అవధి"],
    ex:{taxi:["టాక్సీ మీటర్","టాక్సీ ఛార్జీ"],tax:["పన్ను స్లాబ్","స్లాబ్","ఆదాయపు పన్ను"],coaster:["రోలర్ కోస్టర్"],abs:["గేటు","పరమ విలువ"]},
    param:{J:["దూకుడు"],h:["రంధ్రం"]},
    cw:["అవిచ్ఛిన్న","విచ్ఛిన్న","అవకలనీయ"],
    jw:["దూకుడు","దూకు"],hw:["రంధ్ర"],sw:["వాలు"],bw:["రెండు వైపులా"],lw:["ఎడమ"],rw:["కుడి"],pw:["ప్రతి"],sm:["నునుపు"]},
  ta:{ivw:["இடைமதிப்பு","இடை மதிப்பு"],law:["தொடர்ச் சார்புகளின் இயற்கணித","தொடர்ச்சித் தன்மை","தொடர்ச்சியான","தொடர்ச்சியற்ற","வகையிடத்தக்க","ஒருபக்க எல்லை"],
    ex:{taxi:["டாக்சி மீட்டர்","டாக்சி கட்டண"],tax:["வரி அடுக்கு","அடுக்கு","வருமான வரி"],coaster:["ரோலர் கோஸ்டர்"],abs:["வாயில்","மட்டு மதிப்பு"]},
    param:{J:["தாவல்"],h:["துளை"]},
    cw:["தொடர்ச்சித் தன்மை","தொடர்ச்சியான","தொடர்ச்சியற்ற","வகையிடத்தக்க"],
    jw:["தாவல்"],hw:["துளை"],sw:["சாய்வு"],bw:["இரு பக்கமும்"],lw:["இடது","இடப்புற"],rw:["வலது","வலப்புற"],pw:["ஒவ்வொரு"],sm:["மென்மை"]},
  kn:{ivw:["ಮಧ್ಯಂತರ ಮೌಲ್ಯ"],law:["ಅವಿಚ್ಛಿನ್ನ ಫಲನಗಳ ಬೀಜಗಣಿತ","ಅವಿಚ್ಛಿನ್ನ","ವಿಚ್ಛಿನ್ನ","ಅವಕಲನೀಯ","ಏಕಪಾರ್ಶ್ವ ಮಿತಿ"],
    ex:{taxi:["ಟ್ಯಾಕ್ಸಿ ಮೀಟರ್","ಟ್ಯಾಕ್ಸಿ ದರ"],tax:["ತೆರಿಗೆ ಹಂತ","ತೆರಿಗೆ"],coaster:["ರೋಲರ್ ಕೋಸ್ಟರ್"],abs:["ಗೇಟ್","ನಿರಪೇಕ್ಷ ಬೆಲೆ"]},
    param:{J:["ಜಿಗಿತ"],h:["ರಂಧ್ರ"]},
    cw:["ಅವಿಚ್ಛಿನ್ನ","ವಿಚ್ಛಿನ್ನ","ಅವಕಲನೀಯ"],
    jw:["ಜಿಗಿತ"],hw:["ರಂಧ್ರ"],sw:["ಇಳಿಜಾರು"],bw:["ಎರಡೂ ಕಡೆ"],lw:["ಎಡ"],rw:["ಬಲ"],pw:["ಪ್ರತಿ"],sm:["ನಯ"]}
}
});
})(window.TB);
