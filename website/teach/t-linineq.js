// Linear Inequalities — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='linineq', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const nice=v=>{ v=Math.max(v,1e-9); const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
const VV=['x','x, y'];   // one variable: b + a·x ≤ L (default); two variables: a·x + b·y ≤ L (any unknown value → one variable)
// the part of the window [x0,x1]×[y0,y1] where a·x + b·y (≤ or ≥) L: one half-plane cut from a rectangle
const halfPoly=(a,b,L,le,x0,x1,y0,y1)=>{ const f=(x,y)=>a*x+b*y-L, ok=(x,y)=>le?f(x,y)<=1e-9:f(x,y)>=-1e-9, V=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]], out=[];
  for(let i=0;i<4;i++){ const P=V[i], Q=V[(i+1)%4]; if(ok(...P)) out.push(P); if(ok(...P)!==ok(...Q)){ const fp=f(...P), fq=f(...Q), u=fp/(fp-fq); out.push([P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u]); } }
  return out; };
const LOOK={data:{ic:'📱',col:'#7c5cff'},snacks:{ic:'🎉',col:'#ff8a3d'},speed:{ic:'🚌',col:'#f2b705'},marks:{ic:'📝',col:'#2fb5a3'}};
TB.topic({
id:ID, subj:'math', ord:23, short:"b + a·x ≤ L",
hint:[],
route:[{re:'≤|≥|<=|>=|\\blimits?\\b',s:10},{kw:'iq',s:10}],   // inequality words (at most / at least / limit / budget, any language) beat y = mx + c and motion words
formula:'b + a·x ≤ L  →  x ≤ (L − b) ÷ a',
params:{ a:{l:'p.a',u:'',min:0.5,max:500,step:0.5}, b:{l:'p.b',u:'',min:0,max:5000,step:1}, L:{l:'p.L',u:'',min:1,max:10000,step:1}, op:{l:'p.op',choice:['≤','≥','<','>']}, v:{l:'p.v',choice:VV} },
examples:[
  {id:'data',set:{a:1.5,b:8,L:50,op:'≤',v:'x'},yu:' GB'},
  {id:'snacks',set:{a:40,b:300,L:1000,op:'≤',v:'x'},yu:''},
  {id:'speed',set:{a:2,b:10,L:40,op:'≤',v:'x'},yu:' km/h'},
  {id:'marks',set:{a:4,b:12,L:60,op:'≥',v:'x'},yu:''}
],
calc(p){ const st=p.op==='<'||p.op==='>', le=!(p.op==='≥'||p.op==='>'), op=st?(le?'<':'>'):(le?'≤':'≥'), d=p.L-p.b, xb=d/p.a;   // st: strict (< or >), open circle
  const w=le?(st?(Math.ceil(xb-1e-9)-1<0?null:Math.ceil(xb-1e-9)-1):(xb<0?null:Math.floor(xb+1e-9))):Math.max(0,st?Math.floor(xb+1e-9)+1:Math.ceil(xb-1e-9));
  const two=p.v===VV[1], xi=p.L/p.a, yi=p.b>0?p.L/p.b:Infinity;
  // whole-number pairs x, y ≥ 0 with a·x + b·y ≤ L (bounded case only)
  let np=null, ex1=null; if(two&&le&&p.b>0){ np=0; for(let x=0;x<=Math.floor(xi+1e-9)&&np<=1e6;x++){ const k=Math.floor((p.L-p.a*x)/p.b+1e-9)+1; np+=k; if(x===Math.floor(xi/2)) ex1=[x,k-1]; } }
  return {le,st,op,d,xb,w,two,xi,yi,np,ex1}; },
vals(p,r,ex){ const xl=exT(this,ex,'xl');
  if(r.two) return [[tx('v.ineq'),`${fmt(p.a)}x + ${fmt(p.b)}y ${r.op} ${fmt(p.L)}`],[tx('v.bnd'),`(${fmt(r.xi)}, 0), (0, ${isFinite(r.yi)?fmt(r.yi):'—'})`],
    [tx('v.org'),`0 ${r.op} ${fmt(p.L)}: ${tx(r.le?'c.yes':'c.no2')}`],[tx('v.np'),r.np==null?'∞':fmt(r.np)]];
  return [[tx('v.ineq'),`${fmt(p.b)} + ${fmt(p.a)}x ${r.op} ${fmt(p.L)}`],[tx('v.step'),`${fmt(p.a)}x ${r.op} ${fmt(r.d)}`],[tx('v.sol'),`x ${r.op} ${fmt(r.xb)}`],
    [tx(r.le?'v.max':'v.min'),r.w==null?tx('v.none'):fmt(r.w)+' '+xl]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, a=f(p.a), b=f(p.b), L=f(p.L), op=r.op, xl=exT(this,ex,'xl'), S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const K={'≤':'le','<':'lt','≥':'ge','>':'gt'}[op], sym=S('sym.'+K);
  const N=v=>+String(fmt(v)).replace(/,/g,''), Q=(x,y)=>Math.abs(x-N(y))<1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const o={a,b,L,op,sym,xl,WL:S('W.'+K,{L})};
  if(r.two){
    out.push(S('two1',o));
    out.push(S('two2'));
    out.push(isFinite(r.yi)?S('axes',{xi:f(r.xi),yi:f(r.yi)}):S('vert',{xi:f(r.xi)}));
    out.push(S(r.le?'testT':'testF',o));
    out.push(r.np==null?S('endless'):S('count',{np:f(r.np)}));
    out.push(S('try2')); return out; }
  out.push(S('ex.'+ex.id,o));
  out.push(S('so',o));
  out.push(S('take',Object.assign({d:f(r.d),q:Q(N(r.d)/N(p.a),r.xb),xb:f(r.xb)},o)));
  out.push(r.le?(r.w==null?S('imp',o):S(ex.id==='snacks'?'mostSnacks':'most',Object.assign({w:f(r.w)},o)))
    :(r.xb<=0?S('enough0',o):S('fewest',Object.assign({w:f(r.w)},o))));
  out.push(S(r.st?'open':'filled',{xb:f(r.xb)}));
  out.push(S(r.st?'tryOpen':'tryFilled'));
  return out; },
talk(p,r,ex){ const xl=exT(this,ex,'xl'), k={b:fmt(p.b),a:fmt(p.a),op:r.op,L:fmt(p.L),d:fmt(r.d),xb:fmt(r.xb),w:r.w==null?'—':fmt(r.w),xl};
  if(r.two){ Object.assign(k,{xi:fmt(r.xi),yi:isFinite(r.yi)?fmt(r.yi):'—',n:r.np==null?'∞':fmt(r.np),px:r.ex1?r.ex1[0]:0,py:r.ex1?r.ex1[1]:0});
    return [tx(isFinite(r.yi)?'t2v1':'t2v1v',k),tx(r.le?'t2v2in':'t2v2out',k),tx('t2v3'),tx(r.np==null?'t2v4u':'t2v4',k)]; }
  const t3=r.le?(r.w==null?'t3.none':'t3.le'):(r.xb<=0?'t3.any':'t3.ge');
  return [tx('t1',k),tx('t2',k),tx(t3,k),tx('t4.'+ex.id),tx(r.st?'t5o':'t5c',k)]; },
draw(c,W,H,p,r,t,ex){
  if(r.two) return this.draw2(c,W,H,p,r,t,ex);
  const LK=LOOK[ex.id]||LOOK.data, le=r.le, T=7, fin=t>=999, ph=fin?1:(t%T)/T;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- graph: y = b + a·x against the limit L
  const gx=96, gy=306, gw=480, gh=190;
  const xs=nice(Math.max(Math.abs(r.xb)*1.5,4)/5), xmax=xs*5;
  const ytop0=Math.max(p.L,p.b+p.a*xmax,1), ys=nice(ytop0/5), ytop=ys*Math.ceil(ytop0/ys+1e-9);
  const X=x=>gx+gw*x/xmax, Y=y=>gy-gh*y/ytop;
  c.fillStyle=THEME.panel; rr(c,20,78,590,272,14); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=5;i++){ c.beginPath(); c.moveTo(X(xs*i),gy); c.lineTo(X(xs*i),gy-gh); c.stroke(); }
  for(let v=ys;v<=ytop+1e-9;v+=ys){ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='alphabetic';
  for(let i=0;i<=5;i++) c.fillText(fmt(xs*i),X(xs*i),gy+18);
  c.textAlign='right'; for(let v=0;v<=ytop+1e-9;v+=ys) c.fillText(fmt(v),gx-6,Y(v)+4);
  c.textAlign='center'; c.font='800 14px '+CF; c.fillStyle=THEME.ink; c.fillText('x = '+exT(this,ex,'xl')+' →',gx+gw/2,gy+38,gw);
  label(c,exT(this,ex,'yl'),gx+70,92,THEME.muted,13);
  // the line: green where the rule holds, pink where it breaks
  const xc=clamp(r.xb,0,xmax), seg=(a,b2,col)=>{ if(b2-a<1e-9) return; c.strokeStyle=col; c.lineWidth=5; c.beginPath(); c.moveTo(X(a),Y(p.b+p.a*a)); c.lineTo(X(b2),Y(p.b+p.a*b2)); c.stroke(); };
  c.save(); c.beginPath(); c.rect(gx,gy-gh-4,gw+2,gh+6); c.clip();
  if(le){ seg(0,xc,THEME.good); seg(xc,xmax,THEME.force); } else { seg(0,xc,THEME.force); seg(xc,xmax,THEME.good); }
  c.restore();
  c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.setLineDash([8,6]); c.beginPath(); c.moveTo(gx,Y(p.L)); c.lineTo(gx+gw,Y(p.L)); c.stroke(); c.setLineDash([]);
  label(c,tx('c.lim',{L:fmt(p.L)+ex.yu}),gx+gw-70,Y(p.L)-(Y(p.L)<gy-gh+30?-16:16),THEME.gold,14);
  // moving test point
  const xd=fin?xc:xmax*ph, yd=p.b+p.a*xd, ok=r.st?(le?yd<p.L-1e-9:yd>p.L+1e-9):(le?yd<=p.L+1e-9:yd>=p.L-1e-9);
  c.fillStyle=ok?THEME.good:THEME.force; c.beginPath(); c.arc(X(xd),Math.max(gy-gh,Y(yd)),8,0,7); c.fill();
  label(c,`x = ${fmt(xd,1)}  ${tx(ok?'c.ok':'c.no')}`,clamp(X(xd),gx+60,gx+gw-40),Math.max(gy-gh,Y(yd))-22<100?Math.max(gy-gh,Y(yd))+24:Math.max(gy-gh,Y(yd))-22,ok?THEME.good:THEME.force,14);
  // ---- the object (right panel)
  const px=628, py=78, pw=312, phh=272; c.fillStyle=THEME.panel; rr(c,px,py,pw,phh,14); c.fill();
  c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LK.ic,px+44,py+42);
  const top=Math.max(p.L,yd,1)*1.15;
  if(ex.id==='data'){ // phone with a data bar
    const bx=px+120, by=py+30, bw=90, bh=200; c.strokeStyle=THEME.ink; c.lineWidth=4; rr(c,bx,by,bw,bh,16); c.stroke();
    const fh=(bh-24)*clamp(yd/top,0,1); c.fillStyle=ok?LK.col:THEME.force; rr(c,bx+10,by+bh-12-fh,bw-20,Math.max(fh,2),6); c.fill();
    const ly=by+bh-12-(bh-24)*p.L/top; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(bx-8,ly); c.lineTo(bx+bw+8,ly); c.stroke();
    label(c,fmt(yd,1)+' GB',px+262,py+110,ok?THEME.ink:THEME.force,15); label(c,r.op+' '+fmt(p.L)+' GB',px+262,ly,THEME.gold,13);
  } else if(ex.id==='snacks'){ // packets on a table
    const n=Math.min(Math.floor(xd+1e-9),42); c.fillStyle='#c98b4a'; rr(c,px+20,py+232,pw-40,12,4); c.fill();
    for(let i=0;i<n;i++){ const col=i%7, row=Math.floor(i/7); c.fillStyle=i%2?LK.col:'#ffcf4a'; rr(c,px+40+col*30,py+204-row*30,24,26,4); c.fill(); }
    c.fillStyle='#ff6f91'; rr(c,px+250,py+188,46,42,8); c.fill(); c.font='24px '+CF; c.fillText('🎂',px+273,py+170);
    label(c,fmt(yd)+' / '+fmt(p.L),px+200,py+40,ok?THEME.ink:THEME.force,16);
  } else if(ex.id==='speed'){ // speedometer
    const cx=px+170, cy=py+190, R=110, vmax=Math.max(p.L*1.5,yd*1.1,1), ang=v=>Math.PI+Math.PI*clamp(v/vmax,0,1);
    c.lineWidth=16; c.strokeStyle=THEME.good; c.beginPath(); c.arc(cx,cy,R,Math.PI,ang(p.L)); c.stroke(); c.strokeStyle=THEME.force; c.beginPath(); c.arc(cx,cy,R,ang(p.L),2*Math.PI); c.stroke();
    const a=ang(yd); c.strokeStyle=THEME.ink; c.lineWidth=5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+(R-14)*Math.cos(a),cy+(R-14)*Math.sin(a)); c.stroke();
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,cy,8,0,7); c.fill();
    label(c,fmt(yd,1)+' km/h',cx,cy+36,ok?THEME.ink:THEME.force,16); label(c,r.op+' '+fmt(p.L),cx+R*Math.cos(ang(p.L))*1.12,cy+R*Math.sin(ang(p.L))*1.12-8,THEME.gold,13);
  } else { // marks bar with a pass line
    const bx=px+30, by=py+140, bw=pw-60, bh=40, f=clamp(yd/top,0,1); c.fillStyle=THEME.grid; rr(c,bx,by,bw,bh,10); c.fill();
    c.fillStyle=ok?LK.col:THEME.force; rr(c,bx,by,Math.max(bw*f,4),bh,10); c.fill();
    const lx=bx+bw*p.L/top; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(lx,by-14); c.lineTo(lx,by+bh+14); c.stroke();
    label(c,r.op+' '+fmt(p.L),lx,by+bh+30,THEME.gold,14); label(c,fmt(yd),bx+Math.max(bw*f,4),by-24,ok?THEME.ink:THEME.force,16);
  }
  // ---- number line with the solution set shaded
  const nx0=60, nx1=900, ny=470; c.fillStyle=THEME.panel; rr(c,20,370,920,158,14); c.fill();
  const span=Math.max(Math.abs(r.xb),2), lo=Math.min(0,r.xb-0.6*span), hi=Math.max(r.xb+0.6*span,1), st=nice((hi-lo)/8);
  const lo2=Math.floor(lo/st)*st, hi2=Math.ceil(hi/st)*st, N=x=>nx0+(nx1-nx0)*(x-lo2)/(hi2-lo2);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(nx0-14,ny); c.lineTo(nx1+14,ny); c.stroke();
  c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='alphabetic';
  for(let v=lo2;v<=hi2+1e-9;v+=st){ c.beginPath(); c.moveTo(N(v),ny-7); c.lineTo(N(v),ny+7); c.stroke(); c.fillText(fmt(v),N(v),ny+28); }
  const k=fin?1:clamp(ph*1.7,0,1), xe=le?r.xb-(r.xb-lo2)*k:r.xb+(hi2-r.xb)*k;
  c.globalAlpha=0.85; arrow(c,N(r.xb),ny,N(xe)+(le?-12:12)*(k>0.98?1:0),ny,THEME.good,null,12); c.globalAlpha=1;
  c.fillStyle=r.st?THEME.panel:THEME.gold; c.strokeStyle=r.st?THEME.gold:THEME.ink; c.lineWidth=r.st?4:2; c.beginPath(); c.arc(N(r.xb),ny,10,0,7); c.fill(); c.stroke();
  label(c,tx(r.st?'c.open':'c.closed'),clamp(N(r.xb)+(le?110:-110),110,850),ny-36,r.st?THEME.gold:THEME.ink,13);
  label(c,`x ${r.op} ${fmt(r.xb)}`,N(r.xb),ny-36,THEME.good,18);
  if(r.w!=null&&Math.abs(r.w-r.xb)>1e-9){ const wx=N(clamp(r.w,lo2,hi2)); c.fillStyle=THEME.ink; c.beginPath(); c.arc(wx,ny,5,0,7); c.fill(); label(c,(r.st?'x → ':r.le?'⌊x⌋ = ':'⌈x⌉ = ')+fmt(r.w),wx,ny+50,THEME.ink,14); }
  readout(c,[exName(this,ex),`${fmt(p.b)} + ${fmt(p.a)}x ${r.op} ${fmt(p.L)}`],16,10);
},
draw2(c,W,H,p,r,t,ex){ // two variables: the half-plane a·x + b·y ≤ L (or ≥) on an x–y graph
  const LK=LOOK[ex.id]||LOOK.data, fin=t>=999, ph=fin?1:(t%7)/7;
  sky(c,W,H,THEME.sky2,THEME.sky);
  const gx=90, gy=480, gw=480, gh=340, xm=nice(Math.max(r.xi,1)*1.3/5)*5, ym=nice((isFinite(r.yi)?Math.max(r.yi,1):10)*1.3/5)*5, x0=-xm*0.12, y0=-ym*0.12;
  const X=x=>gx+gw*(x-x0)/(xm-x0), Y=y=>gy-gh*(y-y0)/(ym-y0);
  c.fillStyle=THEME.panel; rr(c,20,78,590,450,14); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=5;i++){ c.beginPath(); c.moveTo(X(xm*i/5),Y(y0)); c.lineTo(X(xm*i/5),Y(ym)); c.stroke(); c.beginPath(); c.moveTo(X(x0),Y(ym*i/5)); c.lineTo(X(xm),Y(ym*i/5)); c.stroke(); }
  // shaded half-plane (fades in), the boundary line, whole-number solutions
  const poly=halfPoly(p.a,p.b,p.L,r.le,x0,xm,y0,ym); c.globalAlpha=0.12+0.22*(fin?1:clamp(ph*2,0,1)); c.fillStyle=THEME.good; c.beginPath(); poly.forEach(([x,y],i)=>i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y))); c.closePath(); c.fill(); c.globalAlpha=1;
  if(r.le&&r.np!=null&&xm<=30&&ym<=30){ c.fillStyle=THEME.good; for(let x=0;x<=xm;x++) for(let y=0;y<=ym;y++) if(p.a*x+p.b*y<=p.L+1e-9){ c.beginPath(); c.arc(X(x),Y(y),2.6,0,7); c.fill(); } }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(x0),Y(0)); c.lineTo(X(xm),Y(0)); c.moveTo(X(0),Y(y0)); c.lineTo(X(0),Y(ym)); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='alphabetic'; for(let i=1;i<=5;i++) c.fillText(fmt(xm*i/5),X(xm*i/5),Y(0)+18);
  c.textAlign='right'; for(let i=1;i<=5;i++) c.fillText(fmt(ym*i/5),X(0)-6,Y(ym*i/5)+4);
  c.save(); c.beginPath(); c.rect(X(x0),Y(ym),X(xm)-X(x0),Y(y0)-Y(ym)); c.clip();
  const P1=isFinite(r.yi)?[x0,(p.L-p.a*x0)/p.b]:[r.xi,y0], P2=isFinite(r.yi)?[xm,(p.L-p.a*xm)/p.b]:[r.xi,ym];
  c.strokeStyle=THEME.gold; c.lineWidth=4; if(r.st) c.setLineDash([12,8]); c.beginPath(); c.moveTo(X(P1[0]),Y(P1[1])); c.lineTo(X(P2[0]),Y(P2[1])); c.stroke(); c.setLineDash([]); c.restore();
  label(c,'x',X(xm)-6,Y(0)-16,THEME.ink,14); label(c,'y',X(0)+16,Y(ym)+4,THEME.ink,14);
  label(c,`${fmt(p.a)}x + ${fmt(p.b)}y = ${fmt(p.L)}`,clamp(X(r.xi*0.55),150,480),clamp(Y(isFinite(r.yi)?r.yi*0.45:ym*0.8)-22,100,450),THEME.gold,15);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(r.xi),Y(0),6,0,7); c.fill(); label(c,`(${fmt(r.xi)}, 0)`,clamp(X(r.xi),60,560),Y(0)+38,THEME.gold,13);
  if(isFinite(r.yi)){ c.beginPath(); c.arc(X(0),Y(r.yi),6,0,7); c.fill(); label(c,`(0, ${fmt(r.yi)})`,X(0)+50,clamp(Y(r.yi),96,500),THEME.gold,13); }
  // a test point wanders; at the end it sits on the origin (the usual test)
  const tp=fin?[0,0]:[xm*(0.5+0.45*Math.cos(t*0.9)),ym*(0.5+0.45*Math.sin(t*1.3))], val=p.a*tp[0]+p.b*tp[1], ok=r.le?val<=p.L+1e-9:val>=p.L-1e-9;
  c.fillStyle=ok?THEME.good:THEME.force; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(X(tp[0]),Y(tp[1]),8,0,7); c.fill(); c.stroke();
  label(c,`(${fmt(tp[0],1)}, ${fmt(tp[1],1)}) ${tx(ok?'c.ok':'c.no')}`,clamp(X(tp[0]),110,520),clamp(Y(tp[1])-24,100,505),ok?THEME.good:THEME.force,13);
  // right panel: the object and the test
  const px=628, py=78; c.fillStyle=THEME.panel; rr(c,px,py,312,450,14); c.fill();
  c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LK.ic,px+156,py+60);
  label(c,`${fmt(p.a)}x + ${fmt(p.b)}y ${r.op} ${fmt(p.L)}`,px+156,py+140,THEME.ink,17);
  label(c,`(0, 0): 0 ${r.op} ${fmt(p.L)} ${r.le?'✓':'✗'}`,px+156,py+200,r.le?THEME.good:THEME.force,16);
  label(c,tx(r.le?'c.shin':'c.shout'),px+156,py+250,THEME.good,15);
  if(r.np!=null) label(c,tx('c.np',{n:fmt(r.np)}),px+156,py+310,THEME.ink,15);
  readout(c,[exName(this,ex),`${fmt(p.a)}x + ${fmt(p.b)}y ${r.op} ${fmt(p.L)}`],16,10);
},
problems(p,r,ex){
  const cur={from:true,q:tx(r.le?'q1.le':'q1.ge',{b:fmt(p.b),a:fmt(p.a),L:fmt(p.L)}),
    steps:[`${fmt(p.a)}x ${r.op} ${fmt(p.L)} − ${fmt(p.b)} = ${fmt(r.d)}`,`x ${r.op} ${fmt(r.d)} ÷ ${fmt(p.a)} = ${fmt(r.xb)}`],ans:r.w==null?tx('a.none'):'x = '+fmt(r.w)};
  const B=pick([500,600,800,1000]), f=pick([100,150,200]), e=pick([30,40,60]), n2=Math.floor((B-f)/e+1e-9);
  const q2={q:tx('q2',{B,f,e}),steps:[`${f} + ${e}x ≤ ${B}`,`${e}x ≤ ${B-f}`,`x ≤ ${fmt((B-f)/e)}`],ans:tx('a2',{n:n2})};
  const e3=pick([2,4,5]), h=pick([10,15,20]), n3=pick([40,50,60,75]), k3=Math.max(0,Math.ceil((n3-h)/e3-1e-9));
  const q3={q:tx('q3',{e:e3,h,n:n3}),steps:[`${h} + ${e3}x ≥ ${n3}`,`${e3}x ≥ ${n3-h}`,`x ≥ ${fmt((n3-h)/e3)}`],ans:tx('a3',{k:k3})};
  const k4=pick([2,3,4]), s4=pick([4,5,6]), c4=pick([20,30,40]), d4=c4-k4*s4;
  const q4={q:tx('q4',{c:c4,k:k4,d:d4}),steps:[`−${k4}x ≥ ${d4} − ${c4} = ${d4-c4}`,tx('s4'),`x ≤ ${d4-c4} ÷ (−${k4}) = ${s4}`],ans:`x ≤ ${s4}`};
  const pp=pick([5,10,15]), nn=pick([20,25,40]), BB=pick([100,150,200]), x5=rint(2,6), y5=rint(1,4), t5=pp*x5+nn*y5, ok5=t5<=BB;
  const q5={q:tx('q5',{p:pp,n:nn,B:BB,x:x5,y:y5}),steps:[`${pp}x + ${nn}y ≤ ${BB}`,`${pp} × ${x5} + ${nn} × ${y5} = ${t5}`,`${t5} ${ok5?'≤':'>'} ${BB}`],ans:tx(ok5?'a5y':'a5n',{t:t5})};
  // one variable on a number line: open circle for < and >, closed dot for ≤ and ≥
  const c6=rint(-5,9), op6=pick(['<','>','≤','≥']), L6=[c6-3,c6-1,c6,c6+2], T6=v=>op6==='<'?v<c6:op6==='>'?v>c6:op6==='≤'?v<=c6:v>=c6, st6=op6==='<'||op6==='>';
  const q6={q:tx('q6',{l:L6.join(', '),op:op6,c:c6}),steps:[L6.map(v=>`${v} ${op6} ${c6} ${T6(v)?'✓':'✗'}`).join('  ·  '),tx(st6?'s6o':'s6c',{c:c6})],ans:L6.filter(T6).join(', ')+'  ·  '+tx(st6?'c.open':'c.closed')};
  if(r.two){ const yi=isFinite(r.yi)?fmt(r.yi):'—';
    const cur2={from:true,q:tx('q1v',{a:fmt(p.a),b:fmt(p.b),op:r.op,L:fmt(p.L)}),steps:[`y = 0 → x = ${fmt(p.L)} ÷ ${fmt(p.a)} = ${fmt(r.xi)}`,isFinite(r.yi)?`x = 0 → y = ${fmt(p.L)} ÷ ${fmt(p.b)} = ${yi}`:tx('s1vv',{xi:fmt(r.xi)}),`(0, 0): 0 ${r.op} ${fmt(p.L)} → ${tx(r.le?'c.yes':'c.no2')}`],
      ans:`(${fmt(r.xi)}, 0)`+(isFinite(r.yi)?`, (0, ${yi})`:'')+' · '+tx(r.le?'c.shin':'c.shout')};
    return [cur2,q2,q3,q5,q6]; }
  return [cur,q2,q3,pick([q4,q5]),q6];
},
parse(q,nums,setP,x){ const got={};
  { const m=x.raw.replace(/−/g,'-').match(/(\d+(?:\.\d+)?)?\s*x\s*\+\s*(\d+(?:\.\d+)?)?\s*y\s*(≤|≥|<=|>=|<|>)\s*(\d+(?:\.\d+)?)/i);
    if(m){ setP('v',VV[1]); setP('a',m[1]?+m[1]:1); setP('b',m[2]?+m[2]:1); setP('op',m[3]==='<'||m[3]==='>'?m[3]:/≥|>/.test(m[3])?'≥':'≤'); setP('L',+m[4]); nums.forEach(n=>{ n.kind='used'; }); return; }
    if(x.has(q,x.KW.twov)) setP('v',VV[1]); else if(x.p.v===VV[1]) setP('v',VV[0]); }
  // strict words (under / more than …) win over 'limit', unless an 'or equal / no more than' phrase is there
  const sx=!x.has(q,x.KW.nstr)&&!/≤|≥|<=|>=/.test(q);
  if(sx&&(x.has(q,x.KW.lt)||/<(?!=)/.test(q))) setP('op','<'); else if(sx&&(x.has(q,x.KW.gt)||/>(?!=)/.test(q))) setP('op','>');
  else if(x.has(q,x.KW.least)||/≥|>=/.test(q)) setP('op','≥'); else if(x.has(q,x.KW.most)||/≤|<=/.test(q)) setP('op','≤');
  // read each clause ("limit 50 GB", "already 8 GB", "1.5 GB per day") by its words
  const parts=q.split(/[,;:،?]/).flatMap(s=>{ let a=[s]; x.KW.split.forEach(w=>{ a=a.flatMap(y=>y.split(' '+w+' ')); }); return a; });
  parts.forEach(part=>{ const nm=part.match(/\d+(?:\.\d+)?/); if(!nm) return; const v=+nm[0];
    if(x.has(part,x.KW.lim)||x.has(part,x.KW.lt)||x.has(part,x.KW.gt)||/[≤≥<>]/.test(part)){ if(!got.L){ setP('L',v,tx('und.L',{v:nm[0]})); got.L=1; } }
    else if(x.has(part,x.KW.start)){ if(!got.b){ setP('b',v,tx('und.b',{v:nm[0]})); got.b=1; } }
    else if(x.has(part,x.KW.per)){ if(!got.a){ setP('a',v,tx('und.a',{v:nm[0]})); got.a=1; } } });
  nums.forEach(n=>{ n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","bus starts at 10 km/h and speeds up 2 km/h every second; speed limit: must stay under 40 km/h","speed",{"b":10,"a":2,"L":40,"op":"<"}],
  ["en","inequality on a number line: 12 marks already, 4 marks per correct answer, need more than 60 marks","marks",{"b":12,"a":4,"L":60,"op":">"}],
  ["es","autobús: empieza a 10 km/h, aumenta 2 km/h cada segundo; límite: menos de 40 km/h","speed",{"b":10,"a":2,"L":40,"op":"<"}],
  ["hi","बस की शुरुआती गति 10 km/h, हर सेकंड 2 km/h बढ़ती है, गति सीमा: 40 km/h से कम","speed",{"b":10,"a":2,"L":40,"op":"<"}],
  ["te","బస్సు వేగం మొదట 10 km/h, ప్రతి సెకనుకు 2 km/h పెరుగుతుంది, వేగ పరిమితి: 40 km/h కంటే తక్కువ","speed",{"b":10,"a":2,"L":40,"op":"<"}],
  ["ta","பேருந்து வேகம் தொடக்கத்தில் 10 km/h, ஒவ்வொரு வினாடியும் 2 km/h கூடுகிறது, வேக வரம்பு: 40 km/h ஐ விடக் குறைவு","speed",{"b":10,"a":2,"L":40,"op":"<"}],
  ["kn","ಬಸ್ಸಿನ ವೇಗ ಆರಂಭದಲ್ಲಿ 10 km/h, ಪ್ರತಿ ಸೆಕೆಂಡ್ 2 km/h ಹೆಚ್ಚು, ವೇಗ ಮಿತಿ: 40 km/h ಕ್ಕಿಂತ ಕಡಿಮೆ","speed",{"b":10,"a":2,"L":40,"op":"<"}],
  ["en","data plan limit 50 GB, already used 8 GB, 1.5 GB per day: at most how many days?","data",{"L":50,"b":8,"a":1.5,"op":"≤"}],
  ["en","party snack budget 1000, cake 300, chips 40 each","snacks",{"L":1000,"b":300,"a":40,"op":"≤"}],
  ["en","bus starts at 10 km/h and speeds up 2 km/h every second, speed limit 40 km/h","speed",{"b":10,"a":2,"L":40}],
  ["en","each correct answer gives 4 marks, 12 marks already, at least 60 marks to pass","marks",{"a":4,"b":12,"L":60,"op":"≥"}],
  ["es","plan de datos: límite 50 GB, ya usó 8 GB, 1.5 GB por día; ¿como máximo cuántos días?","data",{"L":50,"b":8,"a":1.5,"op":"≤"}],
  ["es","cada respuesta correcta da 4 puntos, ya tiene 12 puntos, necesita al menos 60 para aprobar","marks",{"a":4,"b":12,"L":60,"op":"≥"}],
  ["hi","डेटा प्लान की सीमा 50 GB, पहले से 8 GB इस्तेमाल, प्रति दिन 1.5 GB","data",{"L":50,"b":8,"a":1.5,"op":"≤"}],
  ["hi","पार्टी के नाश्ते का बजट 1000, केक 300, हर पैकेट 40","snacks",{"L":1000,"b":300,"a":40}],
  ["te","డేటా ప్లాన్ పరిమితి 50 GB, ఇప్పటికే 8 GB వాడేశారు, ప్రతి రోజు 1.5 GB","data",{"L":50,"b":8,"a":1.5}],
  ["te","ప్రతి సరైన జవాబుకు 4 మార్కులు, ఇప్పటికే 12 మార్కులు, పాస్ కావాలంటే కనీసం 60 మార్కులు","marks",{"a":4,"b":12,"L":60,"op":"≥"}],
  ["ta","பேருந்து தொடக்க வேகம் 10 km/h, ஒவ்வொரு வினாடியும் 2 km/h கூடுகிறது, வேக வரம்பு 40 km/h","speed",{"b":10,"a":2,"L":40,"op":"≤"}],
  ["kn","ಪಾರ್ಟಿ ತಿಂಡಿಯ ಬಜೆಟ್ 1000, ಕೇಕ್ 300, ಪ್ರತಿ ಪ್ಯಾಕೆಟ್ 40","snacks",{"L":1000,"b":300,"a":40,"op":"≤"}],
  ["kn","ಪ್ರತಿ ಸರಿಯಾದ ಉತ್ತರಕ್ಕೆ 4 ಅಂಕ, ಈಗಾಗಲೇ 12 ಅಂಕ, ಉತ್ತೀರ್ಣರಾಗಲು ಕನಿಷ್ಠ 60 ಅಂಕ","marks",{"a":4,"b":12,"L":60,"op":"≥"}],
  ["en","party snacks in two variables: 40x + 30y ≤ 1000","snacks",{"v":"x, y","a":40,"b":30,"L":1000,"op":"≤"}],
  ["en","pass marks in two variables: 4x + 2y ≥ 60","marks",{"v":"x, y","a":4,"b":2,"L":60,"op":"≥"}],
  ["es","fiesta, semiplano de dos variables: 40x + 30y ≤ 1000","snacks",{"v":"x, y","a":40,"b":30,"L":1000,"op":"≤"}],
  ["hi","पार्टी का नाश्ता, दो चर: 40x + 30y ≤ 1000","snacks",{"v":"x, y","a":40,"b":30,"L":1000,"op":"≤"}],
  ["te","పార్టీ చిరుతిండి, రెండు చరరాశులు: 40x + 30y ≤ 1000","snacks",{"v":"x, y","a":40,"b":30,"L":1000,"op":"≤"}],
  ["ta","தேர்ச்சி மதிப்பெண், இரு மாறிகள்: 4x + 2y ≥ 60","marks",{"v":"x, y","a":4,"b":2,"L":60,"op":"≥"}],
  ["kn","ಪಾರ್ಟಿ ತಿಂಡಿ, ಎರಡು ಚರಾಕ್ಷರಗಳು: 40x + 30y ≤ 1000","snacks",{"v":"x, y","a":40,"b":30,"L":1000,"op":"≤"}]
],
// every string, by language; keys are written without the "linineq." prefix
i18n:{
 en:{
  "t5c":"On the number line: a closed dot ● at {xb} means {xb} itself is allowed (≤ or ≥). With < or > it would be an open circle ○.",
  "t5o":"On the number line: an open circle ○ at {xb} means {xb} itself is not allowed (< or >); the arrow covers every number that works. With ≤ or ≥ the dot would be filled ●.",
  "c.open":"open ○: not included",
  "c.closed":"closed ●: included",
  "q6":"Which of {l} are solutions of x {op} {c}? On a number line, is the dot at {c} open or closed?",
  "s6o":"x = {c} does not make it true, so draw an open circle ○ at {c} and shade the side that works.",
  "s6c":"x = {c} makes it true, so draw a closed dot ● at {c} and shade the side that works.",
  "p.v":"variables",
  "v.bnd":"boundary meets the axes at",
  "v.org":"is (0, 0) a solution?",
  "v.np":"whole-number pairs (x, y ≥ 0)",
  "c.yes":"true",
  "c.no2":"false",
  "c.shin":"shade the side with (0, 0)",
  "c.shout":"shade the side away from (0, 0)",
  "c.np":"{n} whole-number pairs",
  "t2v1":"Two variables: {a}x + {b}y {op} {L}. The boundary line {a}x + {b}y = {L} meets the x-axis at ({xi}, 0) and the y-axis at (0, {yi}).",
  "t2v1v":"Two variables: {a}x + {b}y {op} {L}. With b = 0 the boundary is the vertical line x = {xi}.",
  "t2v2in":"Test the origin: {a}·0 + {b}·0 = 0 {op} {L} is true, so shade the half-plane that contains (0, 0). Every point there is a solution.",
  "t2v2out":"Test the origin: 0 {op} {L} is false, so shade the half-plane away from (0, 0). Every point there is a solution.",
  "t2v3":"The line is solid because ≤ and ≥ include the points on it; for < or > it is drawn dashed. An inequality in two variables has a whole region of solutions, not one number.",
  "t2v4":"Whole-number answers with x, y ≥ 0: {n} pairs, for example ({px}, {py}).",
  "t2v4u":"With ≥ the shaded region is unbounded: there are infinitely many whole-number pairs beyond the line.",
  "q1v":"On the board: {a}x + {b}y {op} {L}. Where does the boundary line cut the axes? Is (0, 0) a solution, and which side do you shade?",
  "s1vv":"b = 0: the boundary is the vertical line x = {xi}",
  "q5":"Pens cost {p} each and notebooks {n} each. Asha has {B}. Write an inequality for x pens and y notebooks. Can she buy {x} pens and {y} notebooks?",
  "a5y":"Yes: {t} is within the budget",
  "a5n":"No: {t} is more than the budget",
  "name":"Linear Inequalities",
  "fsub":"a = amount per step, b = starting amount, L = limit. Solve it like an equation; ≥ works the same way. Dividing by a negative number flips the sign.",
  "idea":"An inequality has a range of answers, not just one: every number on the shaded part of the number line works.",
  "p.a":"per step a","p.b":"start b","p.L":"limit L","p.op":"sign",
  "ex.data":"📱 Data plan limit","ex.snacks":"🎉 Party snack budget","ex.speed":"🚌 Bus speed limit","ex.marks":"📝 Marks to pass",
  "data.xl":"days","data.yl":"data used (GB)","snacks.xl":"packets","snacks.yl":"total cost","speed.xl":"seconds","speed.yl":"speed (km/h)","marks.xl":"correct answers","marks.yl":"total marks",
  "v.ineq":"inequality","v.step":"take b from both sides","v.sol":"solution","v.max":"largest whole x","v.min":"smallest whole x","v.none":"no whole number works",
  "t1":"Write the rule: {b} + {a}·x {op} {L}, where x = {xl}.",
  "t2":"Take {b} from both sides: {a}·x {op} {d}. Divide by {a}, a positive number, so the sign stays: x {op} {xb}.",
  "t3.le":"Every x up to {xb} works, so the largest whole number is {w} {xl}.",
  "t3.ge":"x must be at least {xb}, so the smallest whole number is {w} {xl}.",
  "t3.none":"Even x = 0 breaks the limit, because {b} is already more than {L}.",
  "t3.any":"Even x = 0 is enough, because {b} already reaches {L}.",
  "t4.data":"Phones warn you before the data runs out. Ask: if the daily use doubles, does the number of days halve?",
  "t4.snacks":"Ask: why do we round down for a budget? Half a packet cannot be bought, and the total must not go over the budget.",
  "t4.speed":"Road signs near schools are inequalities: speed ≤ 40 km/h. Ask: why is the dot on the number line filled in?",
  "t4.marks":"Ask: why do we round up for 'at least'? With fewer answers the total stays below the pass mark.",
  "c.lim":"limit {L}","c.ok":"✓ works","c.no":"✗ fails",
  "q1.le":"On the board: {b} + {a}x ≤ {L}. Solve it. What is the largest whole number x?",
  "q1.ge":"On the board: {b} + {a}x ≥ {L}. Solve it. What is the smallest whole number x?",
  "a.none":"no whole number x ≥ 0 works",
  "q2":"Ravi has {B} for a class party. The cake costs {f} and each bottle of juice costs {e}. At most how many bottles can he buy?",
  "a2":"{n} bottles",
  "q3":"Each correct answer earns {e} marks. Meena already has {h} marks from projects. She needs at least {n} marks to pass. At least how many correct answers does she need?",
  "a3":"{k} correct answers",
  "q4":"Solve {c} − {k}x ≥ {d}.",
  "s4":"Dividing by a negative number flips the sign",
  "und.a":"per step = {v}","und.b":"start = {v}","und.L":"limit = {v}",
  "sw.W.le":"at most {L}",
  "sw.W.lt":"less than {L}",
  "sw.W.ge":"at least {L}",
  "sw.W.gt":"more than {L}",
  "sw.sym.le":"≤ means \"at most\"",
  "sw.sym.lt":"< means \"less than\"",
  "sw.sym.ge":"≥ means \"at least\"",
  "sw.sym.gt":"> means \"more than\"",
  "sw.two1":"Two unknowns: {a} × x + {b} × y {op} {L} ({sym}). Many pairs (x, y) can work, not just one.",
  "sw.two2":"An <b>inequality</b> in two unknowns has a whole <b>region</b> of answers. Draw the boundary line (where both sides are equal), then shade the side that works.",
  "sw.axes":"The boundary line crosses the across-axis at x = {xi} and the up-axis at y = {yi}.",
  "sw.vert":"With 0 in front of y, the boundary is a straight up-and-down line at x = {xi}.",
  "sw.testT":"Test the corner point (0, 0): 0 {op} {L} is true, so shade the side <b>with</b> (0, 0).",
  "sw.testF":"Test the corner point (0, 0): 0 {op} {L} is false, so shade the side <b>away from</b> (0, 0).",
  "sw.endless":"The shaded side goes on for ever, so there are endless whole-number answers.",
  "sw.count":"Counting whole numbers 0 or more, there are <b>{np}</b> pairs that work.",
  "sw.try2":"Try it: change the limit L and watch the boundary line slide, making the shaded region bigger or smaller.",
  "sw.ex.data":"You have already used {b} GB of data and use {a} GB each day. The plan allows {WL} GB. For how many days (x)?",
  "sw.ex.snacks":"A party has already cost {b}, and each snack packet costs {a}. The budget is {WL}. How many packets (x)?",
  "sw.ex.speed":"A bus goes {b} km/h and speeds up by {a} km/h each second. Its speed must stay {WL} km/h. For how many seconds (x)?",
  "sw.ex.marks":"You already have {b} marks, and each correct answer gives {a} more. You need {WL} to pass. How many correct answers (x)?",
  "sw.so":"So {b} + {a} × x {op} {L} ({sym}). An <b>inequality</b> is solved like an equation, but the answer is a <b>range</b> of numbers, not just one.",
  "sw.take":"Take {b} from both sides: {a} × x {op} {d}. Divide both sides by {a}: {d} ÷ {a} {q} {xb}, so <b>x {op} {xb}</b>.",
  "sw.imp":"Impossible: even x = 0 breaks the limit, because {b} is already over {L}.",
  "sw.most":"Counting whole {xl}, the most is <b>{w}</b>.",
  "sw.mostSnacks":"Counting whole {xl}, the most is <b>{w}</b> (round down: half a packet cannot be bought).",
  "sw.enough0":"Even x = 0 is enough, because {b} already reaches {L}.",
  "sw.fewest":"Counting whole {xl}, the fewest is <b>{w}</b> (round up: fewer would not reach {L}).",
  "sw.open":"On the number line the dot at {xb} is an <b>open</b> circle: that number itself is not allowed.",
  "sw.filled":"On the number line the dot at {xb} is <b>filled in</b>: that number itself is allowed.",
  "sw.tryOpen":"Try it: pick ≤ or ≥ in the list and watch the dot become filled.",
  "sw.tryFilled":"Try it: pick < or > in the list and watch the dot become an open circle."
 },
 es:{
  "t5c":"En la recta numérica: un punto relleno ● en {xb} significa que {xb} también vale (≤ o ≥). Con < o > sería un círculo vacío ○.",
  "t5o":"En la recta numérica: un círculo vacío ○ en {xb} significa que {xb} no vale (< o >); la flecha cubre todos los números que sí valen. Con ≤ o ≥ el punto iría relleno ●.",
  "c.open":"vacío ○: no incluido",
  "c.closed":"relleno ●: incluido",
  "q6":"¿Cuáles de {l} son soluciones de x {op} {c}? En la recta numérica, ¿el punto en {c} va vacío o relleno?",
  "s6o":"x = {c} no la cumple: se dibuja un círculo vacío ○ en {c} y se sombrea el lado que funciona.",
  "s6c":"x = {c} la cumple: se dibuja un punto relleno ● en {c} y se sombrea el lado que funciona.",
  "p.v":"variables",
  "v.bnd":"la frontera corta los ejes en",
  "v.org":"¿(0, 0) es solución?",
  "v.np":"pares de números enteros (x, y ≥ 0)",
  "c.yes":"verdadero",
  "c.no2":"falso",
  "c.shin":"sombrea el lado de (0, 0)",
  "c.shout":"sombrea el lado opuesto a (0, 0)",
  "c.np":"{n} pares de enteros",
  "t2v1":"Dos variables: {a}x + {b}y {op} {L}. La recta frontera {a}x + {b}y = {L} corta el eje x en ({xi}, 0) y el eje y en (0, {yi}).",
  "t2v1v":"Dos variables: {a}x + {b}y {op} {L}. Con b = 0 la frontera es la recta vertical x = {xi}.",
  "t2v2in":"Prueba el origen: {a}·0 + {b}·0 = 0 {op} {L} es verdadero, así que se sombrea el semiplano que contiene a (0, 0). Todo punto de él es solución.",
  "t2v2out":"Prueba el origen: 0 {op} {L} es falso, así que se sombrea el semiplano opuesto a (0, 0). Todo punto de él es solución.",
  "t2v3":"La recta es continua porque ≤ y ≥ incluyen sus puntos; con < o > se dibuja a trazos. Una inecuación con dos variables tiene toda una región de soluciones, no un solo número.",
  "t2v4":"Soluciones enteras con x, y ≥ 0: {n} pares, por ejemplo ({px}, {py}).",
  "t2v4u":"Con ≥ la región sombreada no está acotada: hay infinitos pares de enteros más allá de la recta.",
  "q1v":"En la pizarra: {a}x + {b}y {op} {L}. ¿Dónde corta la recta frontera a los ejes? ¿(0, 0) es solución y qué lado se sombrea?",
  "s1vv":"b = 0: la frontera es la recta vertical x = {xi}",
  "q5":"Los bolígrafos cuestan {p} cada uno y los cuadernos {n}. Asha tiene {B}. Escribe una inecuación para x bolígrafos e y cuadernos. ¿Puede comprar {x} bolígrafos y {y} cuadernos?",
  "a5y":"Sí: {t} entra en el presupuesto",
  "a5n":"No: {t} supera el presupuesto",
  "name":"Inecuaciones lineales",
  "fsub":"a = cantidad por paso, b = cantidad inicial, L = límite. Se resuelve como una ecuación; con ≥ es igual. Al dividir entre un número negativo, el signo se invierte.",
  "idea":"Una inecuación tiene un rango de respuestas, no una sola: sirve cada número de la parte sombreada de la recta numérica.",
  "p.a":"por paso a","p.b":"inicio b","p.L":"límite L","p.op":"signo",
  "ex.data":"📱 Límite del plan de datos","ex.snacks":"🎉 Presupuesto de bocadillos","ex.speed":"🚌 Límite de velocidad del autobús","ex.marks":"📝 Puntos para aprobar",
  "data.xl":"días","data.yl":"datos usados (GB)","snacks.xl":"paquetes","snacks.yl":"costo total","speed.xl":"segundos","speed.yl":"velocidad (km/h)","marks.xl":"respuestas correctas","marks.yl":"puntos totales",
  "v.ineq":"inecuación","v.step":"restar b en ambos lados","v.sol":"solución","v.max":"mayor x entero","v.min":"menor x entero","v.none":"ningún entero sirve",
  "t1":"Escribe la regla: {b} + {a}·x {op} {L}, donde x = {xl}.",
  "t2":"Resta {b} en ambos lados: {a}·x {op} {d}. Divide entre {a}, que es positivo, así que el signo no cambia: x {op} {xb}.",
  "t3.le":"Sirve todo x hasta {xb}, así que el mayor número entero es {w} {xl}.",
  "t3.ge":"x debe ser al menos {xb}, así que el menor número entero es {w} {xl}.",
  "t3.none":"Ni siquiera x = 0 cumple el límite, porque {b} ya es más que {L}.",
  "t3.any":"Incluso x = 0 basta, porque {b} ya llega a {L}.",
  "t4.data":"Los celulares avisan antes de que se acaben los datos. Pregunta: si el uso diario se duplica, ¿los días se reducen a la mitad?",
  "t4.snacks":"Pregunta: ¿por qué redondeamos hacia abajo con un presupuesto? No se compra medio paquete y el total no puede pasar del presupuesto.",
  "t4.speed":"Las señales cerca de las escuelas son inecuaciones: velocidad ≤ 40 km/h. Pregunta: ¿por qué el punto de la recta numérica está relleno?",
  "t4.marks":"Pregunta: ¿por qué redondeamos hacia arriba con «al menos»? Con menos respuestas el total queda por debajo de lo necesario para aprobar.",
  "c.lim":"límite {L}","c.ok":"✓ sirve","c.no":"✗ no sirve",
  "q1.le":"En la pizarra: {b} + {a}x ≤ {L}. Resuélvela. ¿Cuál es el mayor número entero x?",
  "q1.ge":"En la pizarra: {b} + {a}x ≥ {L}. Resuélvela. ¿Cuál es el menor número entero x?",
  "a.none":"ningún entero x ≥ 0 sirve",
  "q2":"Ravi tiene {B} para una fiesta de clase. El pastel cuesta {f} y cada botella de jugo cuesta {e}. ¿Cuántas botellas puede comprar como máximo?",
  "a2":"{n} botellas",
  "q3":"Cada respuesta correcta da {e} puntos. Meena ya tiene {h} puntos por proyectos. Necesita al menos {n} puntos para aprobar. ¿Cuántas respuestas correctas necesita como mínimo?",
  "a3":"{k} respuestas correctas",
  "q4":"Resuelve {c} − {k}x ≥ {d}.",
  "s4":"Al dividir entre un número negativo, el signo se invierte",
  "und.a":"por paso = {v}","und.b":"inicio = {v}","und.L":"límite = {v}",
  "sw.W.le":"como máximo {L}",
  "sw.W.lt":"menos de {L}",
  "sw.W.ge":"como mínimo {L}",
  "sw.W.gt":"más de {L}",
  "sw.sym.le":"≤ significa «como máximo»",
  "sw.sym.lt":"< significa «menos que»",
  "sw.sym.ge":"≥ significa «como mínimo»",
  "sw.sym.gt":"> significa «más que»",
  "sw.two1":"Dos incógnitas: {a} × x + {b} × y {op} {L} ({sym}). Pueden servir muchos pares (x, y), no solo uno.",
  "sw.two2":"Una <b>inecuación</b> con dos incógnitas tiene toda una <b>región</b> de respuestas. Dibuja la recta frontera (donde los dos lados son iguales) y sombrea el lado que funciona.",
  "sw.axes":"La recta frontera corta el eje horizontal en x = {xi} y el eje vertical en y = {yi}.",
  "sw.vert":"Con 0 delante de y, la frontera es una recta vertical en x = {xi}.",
  "sw.testT":"Prueba el punto de la esquina (0, 0): 0 {op} {L} es verdadero, así que sombrea el lado <b>con</b> (0, 0).",
  "sw.testF":"Prueba el punto de la esquina (0, 0): 0 {op} {L} es falso, así que sombrea el lado <b>sin</b> (0, 0).",
  "sw.endless":"El lado sombreado sigue sin fin, así que hay infinitas respuestas con números enteros.",
  "sw.count":"Contando números enteros desde 0, hay <b>{np}</b> pares que funcionan.",
  "sw.try2":"Pruébalo: cambia el límite L y mira cómo se desliza la recta frontera y la región sombreada crece o se encoge.",
  "sw.ex.data":"Ya has usado {b} GB de datos y usas {a} GB cada día. El plan permite {WL} GB. ¿Durante cuántos días (x)?",
  "sw.ex.snacks":"Una fiesta ya ha costado {b}, y cada paquete de bocadillos cuesta {a}. El presupuesto es {WL}. ¿Cuántos paquetes (x)?",
  "sw.ex.speed":"Un autobús va a {b} km/h y acelera {a} km/h cada segundo. Su velocidad debe ser {WL} km/h. ¿Durante cuántos segundos (x)?",
  "sw.ex.marks":"Ya tienes {b} puntos, y cada respuesta correcta da {a} más. Necesitas {WL} para aprobar. ¿Cuántas respuestas correctas (x)?",
  "sw.so":"Entonces {b} + {a} × x {op} {L} ({sym}). Una <b>inecuación</b> se resuelve como una ecuación, pero la respuesta es un <b>rango</b> de números, no uno solo.",
  "sw.take":"Resta {b} a los dos lados: {a} × x {op} {d}. Divide los dos lados entre {a}: {d} ÷ {a} {q} {xb}, así que <b>x {op} {xb}</b>.",
  "sw.imp":"Imposible: incluso x = 0 rompe el límite, porque {b} ya pasa de {L}.",
  "sw.most":"Contando {xl} enteros, el máximo es <b>{w}</b>.",
  "sw.mostSnacks":"Contando {xl} enteros, el máximo es <b>{w}</b> (redondea hacia abajo: no se puede comprar medio paquete).",
  "sw.enough0":"Incluso x = 0 basta, porque {b} ya llega a {L}.",
  "sw.fewest":"Contando {xl} enteros, el mínimo es <b>{w}</b> (redondea hacia arriba: con menos no se llegaría a {L}).",
  "sw.open":"En la recta numérica el punto en {xb} es un círculo <b>abierto</b>: ese número no está permitido.",
  "sw.filled":"En la recta numérica el punto en {xb} está <b>relleno</b>: ese número sí está permitido.",
  "sw.tryOpen":"Pruébalo: elige ≤ o ≥ en la lista y mira cómo el punto se rellena.",
  "sw.tryFilled":"Pruébalo: elige < o > en la lista y mira cómo el punto se convierte en un círculo abierto."
 },
 hi:{
  "t5c":"संख्या रेखा पर: {xb} पर भरा बिंदु ● का अर्थ है कि {xb} स्वयं भी मान्य है (≤ या ≥)। < या > में यह खाली वृत्त ○ होता।",
  "t5o":"संख्या रेखा पर: {xb} पर खाली वृत्त ○ का अर्थ है कि {xb} स्वयं मान्य नहीं है (< या >); तीर उन सभी संख्याओं को ढकता है जो सही हैं। ≤ या ≥ में बिंदु भरा ● होता।",
  "c.open":"खाली ○: शामिल नहीं",
  "c.closed":"भरा ●: शामिल",
  "q6":"{l} में से कौन-सी संख्याएँ x {op} {c} के हल हैं? संख्या रेखा पर {c} पर बिंदु खाली होगा या भरा?",
  "s6o":"x = {c} इसे सत्य नहीं करता, इसलिए {c} पर खाली वृत्त ○ बनाइए और सही ओर छायांकित कीजिए।",
  "s6c":"x = {c} इसे सत्य करता है, इसलिए {c} पर भरा बिंदु ● बनाइए और सही ओर छायांकित कीजिए।",
  "p.v":"चर",
  "v.bnd":"सीमा-रेखा अक्षों को काटती है",
  "v.org":"क्या (0, 0) हल है?",
  "v.np":"पूर्ण संख्या युग्म (x, y ≥ 0)",
  "c.yes":"सत्य",
  "c.no2":"असत्य",
  "c.shin":"(0, 0) वाली ओर छायांकित करें",
  "c.shout":"(0, 0) से दूर वाली ओर छायांकित करें",
  "c.np":"{n} पूर्ण संख्या युग्म",
  "t2v1":"दो चर: {a}x + {b}y {op} {L}। सीमा-रेखा {a}x + {b}y = {L}, x-अक्ष को ({xi}, 0) पर और y-अक्ष को (0, {yi}) पर काटती है।",
  "t2v1v":"दो चर: {a}x + {b}y {op} {L}। b = 0 होने पर सीमा-रेखा ऊर्ध्वाधर रेखा x = {xi} है।",
  "t2v2in":"मूलबिंदु जाँचिए: {a}·0 + {b}·0 = 0 {op} {L} सत्य है, इसलिए (0, 0) वाला अर्धतल छायांकित कीजिए। उसका हर बिंदु हल है।",
  "t2v2out":"मूलबिंदु जाँचिए: 0 {op} {L} असत्य है, इसलिए (0, 0) से दूर वाला अर्धतल छायांकित कीजिए। उसका हर बिंदु हल है।",
  "t2v3":"रेखा ठोस है क्योंकि ≤ और ≥ में रेखा के बिंदु भी शामिल हैं; < या > के लिए इसे टूटी रेखा से खींचते हैं। दो चरों वाली असमिका का हल एक पूरा क्षेत्र होता है, एक संख्या नहीं।",
  "t2v4":"x, y ≥ 0 वाले पूर्ण संख्या हल: {n} युग्म, जैसे ({px}, {py})।",
  "t2v4u":"≥ के साथ छायांकित क्षेत्र अपरिबद्ध है: रेखा के पार अनगिनत पूर्ण संख्या युग्म हैं।",
  "q1v":"बोर्ड पर: {a}x + {b}y {op} {L}। सीमा-रेखा अक्षों को कहाँ काटती है? क्या (0, 0) हल है, और किस ओर छायांकन करेंगे?",
  "s1vv":"b = 0: सीमा-रेखा ऊर्ध्वाधर रेखा x = {xi} है",
  "q5":"एक पेन {p} का और एक कॉपी {n} की है। आशा के पास {B} हैं। x पेन और y कॉपियों के लिए असमिका लिखिए। क्या वह {x} पेन और {y} कॉपियाँ खरीद सकती है?",
  "a5y":"हाँ: {t} बजट के भीतर है",
  "a5n":"नहीं: {t} बजट से अधिक है",
  "name":"रैखिक असमिकाएँ",
  "fsub":"a = हर कदम की मात्रा, b = शुरुआती मात्रा, L = सीमा। इसे समीकरण की तरह हल करें; ≥ के साथ भी ऐसा ही। ऋणात्मक संख्या से भाग देने पर चिह्न उलट जाता है।",
  "idea":"असमिका का एक नहीं, कई उत्तर होते हैं: संख्या रेखा के छायांकित भाग की हर संख्या सही है।",
  "p.a":"प्रति कदम a","p.b":"शुरुआत b","p.L":"सीमा L","p.op":"चिह्न",
  "ex.data":"📱 डेटा प्लान की सीमा","ex.snacks":"🎉 पार्टी के नाश्ते का बजट","ex.speed":"🚌 बस की गति सीमा","ex.marks":"📝 पास होने के अंक",
  "data.xl":"दिन","data.yl":"उपयोग किया डेटा (GB)","snacks.xl":"पैकेट","snacks.yl":"कुल खर्च","speed.xl":"सेकंड","speed.yl":"गति (km/h)","marks.xl":"सही उत्तर","marks.yl":"कुल अंक",
  "v.ineq":"असमिका","v.step":"दोनों ओर से b घटाएँ","v.sol":"हल","v.max":"सबसे बड़ा पूर्ण x","v.min":"सबसे छोटा पूर्ण x","v.none":"कोई पूर्ण संख्या सही नहीं",
  "t1":"नियम लिखिए: {b} + {a}·x {op} {L}, जहाँ x = {xl}।",
  "t2":"दोनों ओर से {b} घटाइए: {a}·x {op} {d}। {a} से भाग दीजिए; यह धनात्मक है, इसलिए चिह्न वही रहता है: x {op} {xb}।",
  "t3.le":"{xb} तक का हर x सही है, इसलिए सबसे बड़ी पूर्ण संख्या {w} {xl} है।",
  "t3.ge":"x कम से कम {xb} होना चाहिए, इसलिए सबसे छोटी पूर्ण संख्या {w} {xl} है।",
  "t3.none":"x = 0 पर भी सीमा टूटती है, क्योंकि {b} पहले से ही {L} से अधिक है।",
  "t3.any":"x = 0 भी काफ़ी है, क्योंकि {b} पहले से ही {L} तक पहुँचता है।",
  "t4.data":"डेटा ख़त्म होने से पहले फ़ोन चेतावनी देता है। पूछिए: अगर रोज़ का उपयोग दोगुना हो जाए, तो क्या दिन आधे रह जाएँगे?",
  "t4.snacks":"पूछिए: बजट में हम नीचे की ओर पूर्णांक क्यों लेते हैं? आधा पैकेट नहीं ख़रीदा जा सकता और कुल खर्च बजट से ऊपर नहीं जा सकता।",
  "t4.speed":"स्कूलों के पास लगे बोर्ड असमिकाएँ हैं: गति ≤ 40 km/h। पूछिए: संख्या रेखा पर बिंदु भरा हुआ क्यों है?",
  "t4.marks":"पूछिए: 'कम से कम' में हम ऊपर की ओर पूर्णांक क्यों लेते हैं? कम उत्तरों से कुल अंक पास होने के अंकों से नीचे रह जाते हैं।",
  "c.lim":"सीमा {L}","c.ok":"✓ सही","c.no":"✗ गलत",
  "q1.le":"बोर्ड पर: {b} + {a}x ≤ {L}। इसे हल कीजिए। सबसे बड़ी पूर्ण संख्या x क्या है?",
  "q1.ge":"बोर्ड पर: {b} + {a}x ≥ {L}। इसे हल कीजिए। सबसे छोटी पूर्ण संख्या x क्या है?",
  "a.none":"कोई पूर्ण संख्या x ≥ 0 सही नहीं",
  "q2":"रवि के पास कक्षा की पार्टी के लिए {B} हैं। केक {f} का है और जूस की हर बोतल {e} की है। वह अधिक से अधिक कितनी बोतलें ख़रीद सकता है?",
  "a2":"{n} बोतलें",
  "q3":"हर सही उत्तर पर {e} अंक मिलते हैं। मीना के पास प्रोजेक्ट से पहले ही {h} अंक हैं। पास होने के लिए उसे कम से कम {n} अंक चाहिए। उसे कम से कम कितने सही उत्तर चाहिए?",
  "a3":"{k} सही उत्तर",
  "q4":"हल कीजिए: {c} − {k}x ≥ {d}।",
  "s4":"ऋणात्मक संख्या से भाग देने पर चिह्न उलट जाता है",
  "und.a":"प्रति कदम = {v}","und.b":"शुरुआत = {v}","und.L":"सीमा = {v}",
  "sw.W.le":"अधिक से अधिक {L}",
  "sw.W.lt":"{L} से कम",
  "sw.W.ge":"कम से कम {L}",
  "sw.W.gt":"{L} से ज़्यादा",
  "sw.sym.le":"≤ का मतलब \"अधिक से अधिक\"",
  "sw.sym.lt":"< का मतलब \"से कम\"",
  "sw.sym.ge":"≥ का मतलब \"कम से कम\"",
  "sw.sym.gt":"> का मतलब \"से ज़्यादा\"",
  "sw.two1":"दो अज्ञात: {a} × x + {b} × y {op} {L} ({sym})। सिर्फ़ एक नहीं, कई जोड़े (x, y) सही हो सकते हैं।",
  "sw.two2":"दो अज्ञात वाली <b>असमिका</b> के उत्तरों का पूरा एक <b>क्षेत्र</b> होता है। सीमा रेखा खींचिए (जहाँ दोनों पक्ष बराबर हों), फिर सही वाली ओर छायांकित कीजिए।",
  "sw.axes":"सीमा रेखा आड़े अक्ष को x = {xi} पर और खड़े अक्ष को y = {yi} पर काटती है।",
  "sw.vert":"y के आगे 0 है, इसलिए सीमा x = {xi} पर एक सीधी खड़ी रेखा है।",
  "sw.testT":"कोने के बिंदु (0, 0) से जाँचिए: 0 {op} {L} सही है, इसलिए (0, 0) <b>वाली</b> ओर छायांकित कीजिए।",
  "sw.testF":"कोने के बिंदु (0, 0) से जाँचिए: 0 {op} {L} गलत है, इसलिए (0, 0) <b>से दूर</b> वाली ओर छायांकित कीजिए।",
  "sw.endless":"छायांकित भाग अनंत तक जाता है, इसलिए पूर्ण संख्याओं वाले उत्तर अनगिनत हैं।",
  "sw.count":"0 या उससे बड़ी पूर्ण संख्याएँ गिनें तो <b>{np}</b> जोड़े सही हैं।",
  "sw.try2":"करके देखिए: सीमा L बदलिए और सीमा रेखा को खिसकते देखिए, जिससे छायांकित क्षेत्र बड़ा या छोटा होता है।",
  "sw.ex.data":"आप पहले ही {b} GB डेटा इस्तेमाल कर चुके हैं और हर दिन {a} GB इस्तेमाल करते हैं। प्लान की सीमा: कुल {WL} GB। कितने दिन (x) तक?",
  "sw.ex.snacks":"पार्टी का खर्च पहले ही {b} हो चुका है, और नाश्ते का हर पैकेट {a} का है। बजट: {WL}। कितने पैकेट (x)?",
  "sw.ex.speed":"एक बस {b} km/h से चल रही है और हर सेकंड {a} km/h तेज़ होती है। उसकी गति की सीमा: {WL} km/h। कितने सेकंड (x) तक?",
  "sw.ex.marks":"आपके पास पहले से {b} अंक हैं, और हर सही उत्तर से {a} और मिलते हैं। पास होने के लिए चाहिए: {WL}। कितने सही उत्तर (x)?",
  "sw.so":"तो {b} + {a} × x {op} {L} ({sym})। <b>असमिका</b> समीकरण की तरह हल होती है, पर उत्तर एक संख्या नहीं, संख्याओं की एक <b>सीमा</b> (रेंज) होती है।",
  "sw.take":"दोनों ओर से {b} घटाइए: {a} × x {op} {d}। दोनों ओर को {a} से भाग दीजिए: {d} ÷ {a} {q} {xb}, इसलिए <b>x {op} {xb}</b>।",
  "sw.imp":"असंभव: x = 0 पर भी सीमा टूट जाती है, क्योंकि {b} पहले ही {L} से ज़्यादा है।",
  "sw.most":"पूरे {xl} गिनें तो अधिक से अधिक <b>{w}</b>।",
  "sw.mostSnacks":"पूरे {xl} गिनें तो अधिक से अधिक <b>{w}</b> (नीचे की ओर पूर्णांक बनाइए: आधा पैकेट नहीं खरीदा जा सकता)।",
  "sw.enough0":"x = 0 भी काफ़ी है, क्योंकि {b} पहले ही {L} तक पहुँच जाता है।",
  "sw.fewest":"पूरे {xl} गिनें तो कम से कम <b>{w}</b> (ऊपर की ओर पूर्णांक बनाइए: इससे कम पर {L} तक नहीं पहुँचेंगे)।",
  "sw.open":"संख्या रेखा पर {xb} वाला बिंदु <b>खुला</b> वृत्त है: वह संख्या खुद शामिल नहीं है।",
  "sw.filled":"संख्या रेखा पर {xb} वाला बिंदु <b>भरा हुआ</b> है: वह संख्या खुद शामिल है।",
  "sw.tryOpen":"करके देखिए: सूची में ≤ या ≥ चुनिए और बिंदु को भरते देखिए।",
  "sw.tryFilled":"करके देखिए: सूची में < या > चुनिए और बिंदु को खुला वृत्त बनते देखिए।"
 },
 te:{
  "t5c":"సంఖ్యారేఖపై: {xb} వద్ద నిండు చుక్క ● అంటే {xb} కూడా అనుమతించబడుతుంది (≤ లేదా ≥). < లేదా > అయితే అది ఖాళీ వృత్తం ○ అవుతుంది.",
  "t5o":"సంఖ్యారేఖపై: {xb} వద్ద ఖాళీ వృత్తం ○ అంటే {xb} అనుమతించబడదు (< లేదా >); బాణం సరిపోయే అన్ని సంఖ్యలను చూపుతుంది. ≤ లేదా ≥ అయితే చుక్క నిండుగా ● ఉంటుంది.",
  "c.open":"ఖాళీ ○: చేరదు",
  "c.closed":"నిండు ●: చేరుతుంది",
  "q6":"{l} లో ఏవి x {op} {c} కి సాధనలు? సంఖ్యారేఖపై {c} వద్ద చుక్క ఖాళీనా, నిండుగానా?",
  "s6o":"x = {c} దాన్ని సత్యం చేయదు, కాబట్టి {c} వద్ద ఖాళీ వృత్తం ○ గీసి సరిపోయే వైపు షేడ్ చేయండి.",
  "s6c":"x = {c} దాన్ని సత్యం చేస్తుంది, కాబట్టి {c} వద్ద నిండు చుక్క ● గీసి సరిపోయే వైపు షేడ్ చేయండి.",
  "p.v":"చరరాశులు",
  "v.bnd":"సరిహద్దు రేఖ అక్షాలను ఖండించే బిందువులు",
  "v.org":"(0, 0) సాధనా?",
  "v.np":"పూర్ణ సంఖ్యా జతలు (x, y ≥ 0)",
  "c.yes":"సత్యం",
  "c.no2":"అసత్యం",
  "c.shin":"(0, 0) ఉన్న వైపు షేడ్ చేయండి",
  "c.shout":"(0, 0) కి అవతలి వైపు షేడ్ చేయండి",
  "c.np":"{n} పూర్ణ సంఖ్యా జతలు",
  "t2v1":"రెండు చరరాశులు: {a}x + {b}y {op} {L}. సరిహద్దు రేఖ {a}x + {b}y = {L}, x-అక్షాన్ని ({xi}, 0) వద్ద, y-అక్షాన్ని (0, {yi}) వద్ద ఖండిస్తుంది.",
  "t2v1v":"రెండు చరరాశులు: {a}x + {b}y {op} {L}. b = 0 అయితే సరిహద్దు నిలువు రేఖ x = {xi}.",
  "t2v2in":"మూలబిందువును పరీక్షించండి: {a}·0 + {b}·0 = 0 {op} {L} సత్యం, కాబట్టి (0, 0) ఉన్న అర్ధతలాన్ని షేడ్ చేయండి. అందులోని ప్రతి బిందువూ సాధనే.",
  "t2v2out":"మూలబిందువును పరీక్షించండి: 0 {op} {L} అసత్యం, కాబట్టి (0, 0) కి అవతలి అర్ధతలాన్ని షేడ్ చేయండి. అందులోని ప్రతి బిందువూ సాధనే.",
  "t2v3":"≤, ≥ రేఖపై బిందువులను కూడా కలుపుతాయి కాబట్టి రేఖ నిండుగా గీస్తాం; <, > కి చుక్కల రేఖ. రెండు చరరాశుల అసమానతకు ఒక సంఖ్య కాదు, ఒక పూర్తి ప్రాంతం సాధన.",
  "t2v4":"x, y ≥ 0 తో పూర్ణ సంఖ్యా సాధనలు: {n} జతలు, ఉదాహరణకు ({px}, {py}).",
  "t2v4u":"≥ తో షేడ్ చేసిన ప్రాంతం అపరిబద్ధం: రేఖకు అవతల అనంతమైన పూర్ణ సంఖ్యా జతలు ఉన్నాయి.",
  "q1v":"బోర్డుపై: {a}x + {b}y {op} {L}. సరిహద్దు రేఖ అక్షాలను ఎక్కడ ఖండిస్తుంది? (0, 0) సాధనా, ఏ వైపు షేడ్ చేయాలి?",
  "s1vv":"b = 0: సరిహద్దు నిలువు రేఖ x = {xi}",
  "q5":"ఒక పెన్ను {p}, ఒక నోట్‌పుస్తకం {n}. ఆశ దగ్గర {B} ఉంది. x పెన్నులు, y పుస్తకాలకు అసమానత రాయండి. ఆమె {x} పెన్నులు, {y} పుస్తకాలు కొనగలదా?",
  "a5y":"అవును: {t} బడ్జెట్ లోపే",
  "a5n":"లేదు: {t} బడ్జెట్ కంటే ఎక్కువ",
  "name":"రేఖీయ అసమానతలు",
  "fsub":"a = ప్రతి అడుగుకు మొత్తం, b = ప్రారంభ మొత్తం, L = పరిమితి. సమీకరణంలాగే సాధించండి; ≥ కూడా అంతే. రుణ సంఖ్యతో భాగిస్తే గుర్తు తిరగబడుతుంది.",
  "idea":"అసమానతకు ఒక్కటే కాదు, ఎన్నో సమాధానాలు ఉంటాయి: సంఖ్యారేఖపై నీడ వేసిన భాగంలోని ప్రతి సంఖ్యా సరైనదే.",
  "p.a":"ప్రతి అడుగుకు a","p.b":"ప్రారంభం b","p.L":"పరిమితి L","p.op":"గుర్తు",
  "ex.data":"📱 డేటా ప్లాన్ పరిమితి","ex.snacks":"🎉 పార్టీ చిరుతిండి బడ్జెట్","ex.speed":"🚌 బస్సు వేగ పరిమితి","ex.marks":"📝 పాస్ మార్కులు",
  "data.xl":"రోజులు","data.yl":"వాడిన డేటా (GB)","snacks.xl":"ప్యాకెట్లు","snacks.yl":"మొత్తం ఖర్చు","speed.xl":"సెకన్లు","speed.yl":"వేగం (km/h)","marks.xl":"సరైన జవాబులు","marks.yl":"మొత్తం మార్కులు",
  "v.ineq":"అసమానత","v.step":"రెండు వైపులా b తీసివేయండి","v.sol":"సాధన","v.max":"అతిపెద్ద పూర్ణ x","v.min":"అతిచిన్న పూర్ణ x","v.none":"ఏ పూర్ణసంఖ్యా సరిపోదు",
  "t1":"నియమం రాయండి: {b} + {a}·x {op} {L}, ఇక్కడ x = {xl}.",
  "t2":"రెండు వైపులా {b} తీసివేయండి: {a}·x {op} {d}. {a} తో భాగించండి; అది ధనసంఖ్య కాబట్టి గుర్తు మారదు: x {op} {xb}.",
  "t3.le":"{xb} వరకు ప్రతి x సరిపోతుంది, కాబట్టి అతిపెద్ద పూర్ణసంఖ్య {w} {xl}.",
  "t3.ge":"x కనీసం {xb} ఉండాలి, కాబట్టి అతిచిన్న పూర్ణసంఖ్య {w} {xl}.",
  "t3.none":"x = 0 వద్ద కూడా పరిమితి దాటుతుంది, ఎందుకంటే {b} ఇప్పటికే {L} కంటే ఎక్కువ.",
  "t3.any":"x = 0 కూడా సరిపోతుంది, ఎందుకంటే {b} ఇప్పటికే {L} ని చేరుతుంది.",
  "t4.data":"డేటా అయిపోకముందే ఫోన్ హెచ్చరిస్తుంది. అడగండి: రోజువారీ వాడకం రెట్టింపైతే, రోజులు సగం అవుతాయా?",
  "t4.snacks":"అడగండి: బడ్జెట్‌లో ఎందుకు కిందికి పూర్ణాంకం తీసుకుంటాం? సగం ప్యాకెట్ కొనలేం, మొత్తం బడ్జెట్ దాటకూడదు.",
  "t4.speed":"పాఠశాలల దగ్గరి బోర్డులు అసమానతలే: వేగం ≤ 40 km/h. అడగండి: సంఖ్యారేఖపై చుక్క ఎందుకు నిండుగా ఉంది?",
  "t4.marks":"అడగండి: 'కనీసం' అన్నప్పుడు ఎందుకు పైకి పూర్ణాంకం తీసుకుంటాం? తక్కువ జవాబులతో మొత్తం పాస్ మార్కు కంటే తక్కువ అవుతుంది.",
  "c.lim":"పరిమితి {L}","c.ok":"✓ సరిపోతుంది","c.no":"✗ సరిపోదు",
  "q1.le":"బోర్డుపై: {b} + {a}x ≤ {L}. దీనిని సాధించండి. అతిపెద్ద పూర్ణసంఖ్య x ఏది?",
  "q1.ge":"బోర్డుపై: {b} + {a}x ≥ {L}. దీనిని సాధించండి. అతిచిన్న పూర్ణసంఖ్య x ఏది?",
  "a.none":"x ≥ 0 అయిన ఏ పూర్ణసంఖ్యా సరిపోదు",
  "q2":"రవి దగ్గర తరగతి పార్టీ కోసం {B} ఉన్నాయి. కేక్ ధర {f}, ఒక్కో జ్యూస్ సీసా ధర {e}. అతను గరిష్ఠంగా ఎన్ని సీసాలు కొనగలడు?",
  "a2":"{n} సీసాలు",
  "q3":"ప్రతి సరైన జవాబుకు {e} మార్కులు. మీనాకు ప్రాజెక్టుల ద్వారా ఇప్పటికే {h} మార్కులు ఉన్నాయి. పాస్ కావాలంటే కనీసం {n} మార్కులు కావాలి. ఆమెకు కనీసం ఎన్ని సరైన జవాబులు కావాలి?",
  "a3":"{k} సరైన జవాబులు",
  "q4":"సాధించండి: {c} − {k}x ≥ {d}.",
  "s4":"రుణ సంఖ్యతో భాగిస్తే గుర్తు తిరగబడుతుంది",
  "und.a":"ప్రతి అడుగుకు = {v}","und.b":"ప్రారంభం = {v}","und.L":"పరిమితి = {v}",
  "sw.W.le":"గరిష్ఠంగా {L}",
  "sw.W.lt":"{L} కంటే తక్కువ",
  "sw.W.ge":"కనీసం {L}",
  "sw.W.gt":"{L} కంటే ఎక్కువ",
  "sw.sym.le":"≤ అంటే \"గరిష్ఠంగా\"",
  "sw.sym.lt":"< అంటే \"కంటే తక్కువ\"",
  "sw.sym.ge":"≥ అంటే \"కనీసం\"",
  "sw.sym.gt":"> అంటే \"కంటే ఎక్కువ\"",
  "sw.two1":"రెండు తెలియనివి: {a} × x + {b} × y {op} {L} ({sym}). ఒక్కటే కాదు, ఎన్నో జతలు (x, y) పని చేస్తాయి.",
  "sw.two2":"రెండు తెలియనివి ఉన్న <b>అసమానతకు</b> సమాధానాల మొత్తం ఒక <b>ప్రాంతం</b> ఉంటుంది. సరిహద్దు రేఖ గీయండి (రెండు వైపులా సమానమయ్యే చోటు), తర్వాత పని చేసే వైపు నీడ వేయండి.",
  "sw.axes":"సరిహద్దు రేఖ అడ్డ అక్షాన్ని x = {xi} వద్ద, నిలువు అక్షాన్ని y = {yi} వద్ద ఖండిస్తుంది.",
  "sw.vert":"y ముందు 0 ఉంది, కాబట్టి సరిహద్దు x = {xi} వద్ద నిటారుగా ఉండే రేఖ.",
  "sw.testT":"మూల బిందువు (0, 0) తో పరీక్షించండి: 0 {op} {L} నిజం, కాబట్టి (0, 0) <b>ఉన్న</b> వైపు నీడ వేయండి.",
  "sw.testF":"మూల బిందువు (0, 0) తో పరీక్షించండి: 0 {op} {L} తప్పు, కాబట్టి (0, 0) <b>లేని</b> వైపు నీడ వేయండి.",
  "sw.endless":"నీడ వేసిన వైపు అంతులేకుండా కొనసాగుతుంది, కాబట్టి పూర్ణ సంఖ్య సమాధానాలు అనంతం.",
  "sw.count":"0 లేదా అంతకంటే పెద్ద పూర్ణ సంఖ్యలను లెక్కిస్తే, పని చేసే జతలు <b>{np}</b>.",
  "sw.try2":"ప్రయత్నించండి: పరిమితి L మార్చి, సరిహద్దు రేఖ జరగడం, నీడ ప్రాంతం పెద్దది లేదా చిన్నది కావడం చూడండి.",
  "sw.ex.data":"మీరు ఇప్పటికే {b} GB డేటా వాడారు, ప్రతి రోజు {a} GB వాడతారు. ప్లాన్ పరిమితి: మొత్తం {WL} GB. ఎన్ని రోజులు (x)?",
  "sw.ex.snacks":"పార్టీకి ఇప్పటికే అయిన ఖర్చు {b}, ప్రతి చిరుతిండి ప్యాకెట్ ధర {a}. బడ్జెట్: {WL}. ఎన్ని ప్యాకెట్లు (x)?",
  "sw.ex.speed":"ఒక బస్సు వేగం {b} km/h, ప్రతి సెకనుకు {a} km/h పెరుగుతుంది. దాని వేగ పరిమితి: {WL} km/h. ఎన్ని సెకన్లు (x)?",
  "sw.ex.marks":"మీ దగ్గర ఇప్పటికే {b} మార్కులు ఉన్నాయి, ప్రతి సరైన జవాబుకు ఇంకా {a}. ఉత్తీర్ణతకు కావలసింది: {WL}. ఎన్ని సరైన జవాబులు (x)?",
  "sw.so":"కాబట్టి {b} + {a} × x {op} {L} ({sym}). <b>అసమానతను</b> సమీకరణంలాగే సాధిస్తాం, కానీ జవాబు ఒక్క సంఖ్య కాదు, సంఖ్యల <b>శ్రేణి</b> (పరిధి).",
  "sw.take":"రెండు వైపుల నుంచి {b} తీసివేయండి: {a} × x {op} {d}. రెండు వైపులనూ {a} అనే సంఖ్యతో భాగించండి: {d} ÷ {a} {q} {xb}, కాబట్టి <b>x {op} {xb}</b>.",
  "sw.imp":"అసాధ్యం: x = 0 అయినా పరిమితి దాటుతుంది, ఎందుకంటే {b} ఇప్పటికే {L} కంటే ఎక్కువ.",
  "sw.most":"పూర్తి {xl} లెక్కిస్తే, గరిష్ఠం <b>{w}</b>.",
  "sw.mostSnacks":"పూర్తి {xl} లెక్కిస్తే, గరిష్ఠం <b>{w}</b> (కిందికి సరిచేయండి: సగం ప్యాకెట్ కొనలేం).",
  "sw.enough0":"x = 0 అయినా సరిపోతుంది, ఎందుకంటే {b} ఇప్పటికే {L} చేరింది.",
  "sw.fewest":"పూర్తి {xl} లెక్కిస్తే, కనీసం <b>{w}</b> (పైకి సరిచేయండి: అంతకంటే తక్కువైతే {L} చేరదు).",
  "sw.open":"సంఖ్యా రేఖపై {xb} వద్ద ఉన్న చుక్క <b>ఖాళీ</b> వృత్తం: ఆ సంఖ్యకు మాత్రం అనుమతి లేదు.",
  "sw.filled":"సంఖ్యా రేఖపై {xb} వద్ద ఉన్న చుక్క <b>నిండిన</b> వృత్తం: ఆ సంఖ్యకూ అనుమతి ఉంది.",
  "sw.tryOpen":"ప్రయత్నించండి: జాబితాలో ≤ లేదా ≥ ఎంచుకుని, చుక్క నిండడం చూడండి.",
  "sw.tryFilled":"ప్రయత్నించండి: జాబితాలో < లేదా > ఎంచుకుని, చుక్క ఖాళీ వృత్తంగా మారడం చూడండి."
 },
 ta:{
  "t5c":"எண்கோட்டில்: {xb} இல் நிரம்பிய புள்ளி ● என்றால் {xb} உம் அனுமதிக்கப்படும் (≤ அல்லது ≥). < அல்லது > என்றால் அது வெற்று வட்டம் ○ ஆகும்.",
  "t5o":"எண்கோட்டில்: {xb} இல் வெற்று வட்டம் ○ என்றால் {xb} அனுமதிக்கப்படாது (< அல்லது >); அம்பு பொருந்தும் எல்லா எண்களையும் காட்டுகிறது. ≤ அல்லது ≥ என்றால் புள்ளி நிரம்பியிருக்கும் ●.",
  "c.open":"வெற்று ○: சேராது",
  "c.closed":"நிரம்பிய ●: சேரும்",
  "q6":"{l} இல் எவை x {op} {c} இன் தீர்வுகள்? எண்கோட்டில் {c} இல் புள்ளி வெற்றா, நிரம்பியதா?",
  "s6o":"x = {c} அதை உண்மையாக்காது; எனவே {c} இல் வெற்று வட்டம் ○ வரைந்து பொருந்தும் பக்கத்தை நிழலிடுக.",
  "s6c":"x = {c} அதை உண்மையாக்கும்; எனவே {c} இல் நிரம்பிய புள்ளி ● வரைந்து பொருந்தும் பக்கத்தை நிழலிடுக.",
  "p.v":"மாறிகள்",
  "v.bnd":"எல்லைக்கோடு அச்சுகளை வெட்டும் புள்ளிகள்",
  "v.org":"(0, 0) ஒரு தீர்வா?",
  "v.np":"முழு எண் சோடிகள் (x, y ≥ 0)",
  "c.yes":"உண்மை",
  "c.no2":"தவறு",
  "c.shin":"(0, 0) உள்ள பக்கத்தை நிழலிடுக",
  "c.shout":"(0, 0)-க்கு எதிர்ப் பக்கத்தை நிழலிடுக",
  "c.np":"{n} முழு எண் சோடிகள்",
  "t2v1":"இரு மாறிகள்: {a}x + {b}y {op} {L}. எல்லைக்கோடு {a}x + {b}y = {L}, x-அச்சை ({xi}, 0) இலும் y-அச்சை (0, {yi}) இலும் வெட்டுகிறது.",
  "t2v1v":"இரு மாறிகள்: {a}x + {b}y {op} {L}. b = 0 எனில் எல்லை செங்குத்துக் கோடு x = {xi}.",
  "t2v2in":"ஆதிப் புள்ளியைச் சோதி: {a}·0 + {b}·0 = 0 {op} {L} உண்மை, எனவே (0, 0) உள்ள அரைத்தளத்தை நிழலிடுக. அதிலுள்ள ஒவ்வொரு புள்ளியும் தீர்வு.",
  "t2v2out":"ஆதிப் புள்ளியைச் சோதி: 0 {op} {L} தவறு, எனவே (0, 0)-க்கு எதிர் அரைத்தளத்தை நிழலிடுக. அதிலுள்ள ஒவ்வொரு புள்ளியும் தீர்வு.",
  "t2v3":"≤, ≥ கோட்டின் மேலுள்ள புள்ளிகளையும் சேர்ப்பதால் கோடு முழுக்கோடாக வரையப்படுகிறது; <, > எனில் புள்ளிக்கோடு. இரு மாறி அசமன்பாட்டின் தீர்வு ஒரு எண் அல்ல, ஒரு முழுப் பகுதி.",
  "t2v4":"x, y ≥ 0 உடன் முழு எண் தீர்வுகள்: {n} சோடிகள், எடுத்துக்காட்டாக ({px}, {py}).",
  "t2v4u":"≥ உடன் நிழலிட்ட பகுதி வரம்பற்றது: கோட்டுக்கு அப்பால் எண்ணற்ற முழு எண் சோடிகள் உள்ளன.",
  "q1v":"பலகையில்: {a}x + {b}y {op} {L}. எல்லைக்கோடு அச்சுகளை எங்கே வெட்டுகிறது? (0, 0) தீர்வா, எந்தப் பக்கத்தை நிழலிட வேண்டும்?",
  "s1vv":"b = 0: எல்லை செங்குத்துக் கோடு x = {xi}",
  "q5":"ஒரு பேனா {p}, ஒரு நோட்டுப் புத்தகம் {n}. ஆஷாவிடம் {B} உள்ளது. x பேனாக்கள், y நோட்டுகளுக்கு ஓர் அசமன்பாடு எழுதுக. அவள் {x} பேனாக்கள், {y} நோட்டுகள் வாங்க முடியுமா?",
  "a5y":"ஆம்: {t} வரவுசெலவுக்குள் உள்ளது",
  "a5n":"இல்லை: {t} வரவுசெலவை விட அதிகம்",
  "name":"நேரியல் அசமன்பாடுகள்",
  "fsub":"a = ஒவ்வொரு படிக்குமான அளவு, b = தொடக்க அளவு, L = வரம்பு. சமன்பாடு போலவே தீர்க்கவும்; ≥ உம் அப்படியே. குறை எண்ணால் வகுத்தால் குறி திரும்பும்.",
  "idea":"அசமன்பாட்டிற்கு ஒரே விடை அல்ல, பல விடைகள் உண்டு: எண்கோட்டில் நிழலிட்ட பகுதியில் உள்ள ஒவ்வொரு எண்ணும் பொருந்தும்.",
  "p.a":"ஒவ்வொரு படிக்கும் a","p.b":"தொடக்கம் b","p.L":"வரம்பு L","p.op":"குறி",
  "ex.data":"📱 டேட்டா திட்ட வரம்பு","ex.snacks":"🎉 விருந்துச் சிற்றுண்டி வரவுசெலவு","ex.speed":"🚌 பேருந்து வேக வரம்பு","ex.marks":"📝 தேர்ச்சி மதிப்பெண்",
  "data.xl":"நாட்கள்","data.yl":"பயன்படுத்திய டேட்டா (GB)","snacks.xl":"பொட்டலங்கள்","snacks.yl":"மொத்தச் செலவு","speed.xl":"வினாடிகள்","speed.yl":"வேகம் (km/h)","marks.xl":"சரியான விடைகள்","marks.yl":"மொத்த மதிப்பெண்",
  "v.ineq":"அசமன்பாடு","v.step":"இருபுறமும் b ஐக் கழி","v.sol":"தீர்வு","v.max":"மிகப்பெரிய முழு x","v.min":"மிகச்சிறிய முழு x","v.none":"எந்த முழு எண்ணும் பொருந்தாது",
  "t1":"விதியை எழுதுங்கள்: {b} + {a}·x {op} {L}, இங்கு x = {xl}.",
  "t2":"இருபுறமும் {b} ஐக் கழியுங்கள்: {a}·x {op} {d}. {a} ஆல் வகுங்கள்; அது நேர் எண், எனவே குறி மாறாது: x {op} {xb}.",
  "t3.le":"{xb} வரை உள்ள ஒவ்வொரு x உம் பொருந்தும்; எனவே மிகப்பெரிய முழு எண் {w} {xl}.",
  "t3.ge":"x குறைந்தது {xb} ஆக இருக்க வேண்டும்; எனவே மிகச்சிறிய முழு எண் {w} {xl}.",
  "t3.none":"x = 0 இலும் வரம்பு மீறுகிறது, ஏனெனில் {b} ஏற்கெனவே {L} ஐ விட அதிகம்.",
  "t3.any":"x = 0 கூடப் போதும், ஏனெனில் {b} ஏற்கெனவே {L} ஐ அடைகிறது.",
  "t4.data":"டேட்டா தீரும் முன் கைப்பேசி எச்சரிக்கிறது. கேளுங்கள்: தினசரி பயன்பாடு இரு மடங்கானால், நாட்கள் பாதியாகுமா?",
  "t4.snacks":"கேளுங்கள்: வரவுசெலவில் ஏன் கீழ்நோக்கி முழு எண் எடுக்கிறோம்? அரைப் பொட்டலம் வாங்க முடியாது, மொத்தம் வரவுசெலவைத் தாண்டக் கூடாது.",
  "t4.speed":"பள்ளிகளுக்கு அருகிலுள்ள பலகைகள் அசமன்பாடுகளே: வேகம் ≤ 40 km/h. கேளுங்கள்: எண்கோட்டில் புள்ளி ஏன் நிரப்பப்பட்டுள்ளது?",
  "t4.marks":"கேளுங்கள்: 'குறைந்தது' என்றால் ஏன் மேல்நோக்கி முழு எண் எடுக்கிறோம்? குறைவான விடைகளால் மொத்தம் தேர்ச்சி மதிப்பெண்ணுக்குக் கீழே இருக்கும்.",
  "c.lim":"வரம்பு {L}","c.ok":"✓ பொருந்தும்","c.no":"✗ பொருந்தாது",
  "q1.le":"பலகையில்: {b} + {a}x ≤ {L}. இதைத் தீர்க்கவும். மிகப்பெரிய முழு எண் x எது?",
  "q1.ge":"பலகையில்: {b} + {a}x ≥ {L}. இதைத் தீர்க்கவும். மிகச்சிறிய முழு எண் x எது?",
  "a.none":"x ≥ 0 ஆன எந்த முழு எண்ணும் பொருந்தாது",
  "q2":"ரவியிடம் வகுப்பு விருந்துக்கு {B} உள்ளது. கேக் விலை {f}, ஒவ்வொரு பழச்சாறு பாட்டிலும் {e}. அவர் அதிகபட்சம் எத்தனை பாட்டில்கள் வாங்கலாம்?",
  "a2":"{n} பாட்டில்கள்",
  "q3":"ஒவ்வொரு சரியான விடைக்கும் {e} மதிப்பெண். மீனாவிடம் திட்டப்பணிகளால் ஏற்கெனவே {h} மதிப்பெண் உள்ளது. தேர்ச்சிக்குக் குறைந்தது {n} மதிப்பெண் வேண்டும். அவருக்குக் குறைந்தது எத்தனை சரியான விடைகள் வேண்டும்?",
  "a3":"{k} சரியான விடைகள்",
  "q4":"தீர்க்கவும்: {c} − {k}x ≥ {d}.",
  "s4":"குறை எண்ணால் வகுத்தால் குறி திரும்பும்",
  "und.a":"ஒவ்வொரு படிக்கும் = {v}","und.b":"தொடக்கம் = {v}","und.L":"வரம்பு = {v}",
  "sw.W.le":"அதிகபட்சம் {L}",
  "sw.W.lt":"{L} எட்டாத அளவு",
  "sw.W.ge":"குறைந்தபட்சம் {L}",
  "sw.W.gt":"{L} தாண்டிய அளவு",
  "sw.sym.le":"≤ என்றால் \"அதிகபட்சம்\"",
  "sw.sym.lt":"< என்றால் \"விடக் குறைவு\"",
  "sw.sym.ge":"≥ என்றால் \"குறைந்தபட்சம்\"",
  "sw.sym.gt":"> என்றால் \"விட அதிகம்\"",
  "sw.two1":"இரண்டு தெரியாதவை: {a} × x + {b} × y {op} {L} ({sym}). ஒன்று மட்டுமல்ல, பல ஜோடிகள் (x, y) பொருந்தும்.",
  "sw.two2":"இரண்டு தெரியாதவை உள்ள <b>அசமன்பாட்டுக்கு</b> விடைகளின் ஒரு முழுப் <b>பகுதி</b> உண்டு. எல்லைக் கோட்டை வரையுங்கள் (இரு பக்கமும் சமமாகும் இடம்), பிறகு பொருந்தும் பக்கத்தை நிழலிடுங்கள்.",
  "sw.axes":"எல்லைக் கோடு கிடை அச்சை x = {xi} ஆகும் இடத்திலும், நிலை அச்சை y = {yi} ஆகும் இடத்திலும் வெட்டுகிறது.",
  "sw.vert":"y-க்கு முன் 0 உள்ளது, எனவே எல்லை x = {xi} ஆகும் இடத்தில் நேராக நிற்கும் கோடு.",
  "sw.testT":"மூலைப் புள்ளி (0, 0) கொண்டு சோதியுங்கள்: 0 {op} {L} உண்மை, எனவே (0, 0) <b>உள்ள</b> பக்கத்தை நிழலிடுங்கள்.",
  "sw.testF":"மூலைப் புள்ளி (0, 0) கொண்டு சோதியுங்கள்: 0 {op} {L} தவறு, எனவே (0, 0) <b>இல்லாத</b> பக்கத்தை நிழலிடுங்கள்.",
  "sw.endless":"நிழலிட்ட பக்கம் முடிவில்லாமல் தொடர்கிறது, எனவே முழு எண் விடைகள் எண்ணற்றவை.",
  "sw.count":"0 அல்லது அதற்கு மேலான முழு எண்களை எண்ணினால், பொருந்தும் ஜோடிகள் <b>{np}</b>.",
  "sw.try2":"முயன்று பாருங்கள்: வரம்பு L-ஐ மாற்றி, எல்லைக் கோடு நகர்வதையும் நிழல் பகுதி பெரிதாவதையோ சிறிதாவதையோ பாருங்கள்.",
  "sw.ex.data":"நீங்கள் ஏற்கெனவே {b} GB தரவு பயன்படுத்திவிட்டீர்கள், ஒவ்வொரு நாளும் {a} GB பயன்படுத்துகிறீர்கள். திட்ட வரம்பு: மொத்தம் {WL} GB. எத்தனை நாட்கள் (x)?",
  "sw.ex.snacks":"விருந்துக்கு ஏற்கெனவே ஆன செலவு {b}, ஒவ்வொரு சிற்றுண்டிப் பொட்டலத்தின் விலை {a}. வரவுசெலவு: {WL}. எத்தனை பொட்டலங்கள் (x)?",
  "sw.ex.speed":"ஒரு பேருந்தின் வேகம் {b} km/h, ஒவ்வொரு வினாடியும் {a} km/h கூடுகிறது. அதன் வேக வரம்பு: {WL} km/h. எத்தனை வினாடிகள் (x)?",
  "sw.ex.marks":"உங்களிடம் ஏற்கெனவே {b} மதிப்பெண்கள் உள்ளன, ஒவ்வொரு சரியான விடைக்கும் இன்னும் {a}. தேர்ச்சிக்குத் தேவை: {WL}. எத்தனை சரியான விடைகள் (x)?",
  "sw.so":"எனவே {b} + {a} × x {op} {L} ({sym}). <b>அசமன்பாடு</b> சமன்பாடு போலவே தீர்க்கப்படுகிறது, ஆனால் விடை ஒரே எண் அல்ல, எண்களின் ஒரு <b>வீச்சு</b>.",
  "sw.take":"இரு பக்கத்திலிருந்தும் {b} கழியுங்கள்: {a} × x {op} {d}. இரு பக்கத்தையும் {a} என்ற எண்ணால் வகுங்கள்: {d} ÷ {a} {q} {xb}, எனவே <b>x {op} {xb}</b>.",
  "sw.imp":"இயலாது: x = 0 ஆனாலும் வரம்பு மீறப்படுகிறது, ஏனெனில் {b} ஏற்கெனவே {L} தாண்டிவிட்டது.",
  "sw.most":"முழு {xl} எண்ணினால், அதிகபட்சம் <b>{w}</b>.",
  "sw.mostSnacks":"முழு {xl} எண்ணினால், அதிகபட்சம் <b>{w}</b> (கீழ்நோக்கி முழுமையாக்குங்கள்: அரைப் பொட்டலம் வாங்க முடியாது).",
  "sw.enough0":"x = 0 கூடப் போதும், ஏனெனில் {b} ஏற்கெனவே {L} எட்டிவிட்டது.",
  "sw.fewest":"முழு {xl} எண்ணினால், குறைந்தபட்சம் <b>{w}</b> (மேல்நோக்கி முழுமையாக்குங்கள்: குறைவானால் {L} எட்டாது).",
  "sw.open":"எண் கோட்டில் {xb} என்ற இடத்தில் உள்ள புள்ளி <b>திறந்த</b> வட்டம்: அந்த எண் மட்டும் அனுமதிக்கப்படவில்லை.",
  "sw.filled":"எண் கோட்டில் {xb} என்ற இடத்தில் உள்ள புள்ளி <b>நிரப்பப்பட்டது</b>: அந்த எண்ணும் அனுமதிக்கப்படுகிறது.",
  "sw.tryOpen":"முயன்று பாருங்கள்: பட்டியலில் ≤ அல்லது ≥ தேர்ந்தெடுத்து, புள்ளி நிரம்புவதைப் பாருங்கள்.",
  "sw.tryFilled":"முயன்று பாருங்கள்: பட்டியலில் < அல்லது > தேர்ந்தெடுத்து, புள்ளி திறந்த வட்டமாவதைப் பாருங்கள்."
 },
 kn:{
  "t5c":"ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ: {xb} ನಲ್ಲಿ ತುಂಬಿದ ಚುಕ್ಕೆ ● ಎಂದರೆ {xb} ಕೂಡ ಅನುಮತಿಸಲ್ಪಡುತ್ತದೆ (≤ ಅಥವಾ ≥). < ಅಥವಾ > ಆದರೆ ಅದು ಖಾಲಿ ವೃತ್ತ ○ ಆಗುತ್ತದೆ.",
  "t5o":"ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ: {xb} ನಲ್ಲಿ ಖಾಲಿ ವೃತ್ತ ○ ಎಂದರೆ {xb} ಅನುಮತಿಸಲ್ಪಡುವುದಿಲ್ಲ (< ಅಥವಾ >); ಬಾಣವು ಸರಿಹೊಂದುವ ಎಲ್ಲಾ ಸಂಖ್ಯೆಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ≤ ಅಥವಾ ≥ ಆದರೆ ಚುಕ್ಕೆ ತುಂಬಿರುತ್ತದೆ ●.",
  "c.open":"ಖಾಲಿ ○: ಸೇರುವುದಿಲ್ಲ",
  "c.closed":"ತುಂಬಿದ ●: ಸೇರುತ್ತದೆ",
  "q6":"{l} ಇವುಗಳಲ್ಲಿ ಯಾವುವು x {op} {c} ನ ಪರಿಹಾರಗಳು? ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ {c} ನಲ್ಲಿ ಚುಕ್ಕೆ ಖಾಲಿಯೇ, ತುಂಬಿದ್ದೇ?",
  "s6o":"x = {c} ಅದನ್ನು ಸತ್ಯವಾಗಿಸುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ {c} ನಲ್ಲಿ ಖಾಲಿ ವೃತ್ತ ○ ಎಳೆದು ಸರಿಹೊಂದುವ ಬದಿಯನ್ನು ಛಾಯೆ ಮಾಡಿ.",
  "s6c":"x = {c} ಅದನ್ನು ಸತ್ಯವಾಗಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ {c} ನಲ್ಲಿ ತುಂಬಿದ ಚುಕ್ಕೆ ● ಎಳೆದು ಸರಿಹೊಂದುವ ಬದಿಯನ್ನು ಛಾಯೆ ಮಾಡಿ.",
  "p.v":"ಚರಾಕ್ಷರಗಳು",
  "v.bnd":"ಗಡಿರೇಖೆ ಅಕ್ಷಗಳನ್ನು ಛೇದಿಸುವ ಬಿಂದುಗಳು",
  "v.org":"(0, 0) ಪರಿಹಾರವೇ?",
  "v.np":"ಪೂರ್ಣಾಂಕ ಜೋಡಿಗಳು (x, y ≥ 0)",
  "c.yes":"ಸತ್ಯ",
  "c.no2":"ಅಸತ್ಯ",
  "c.shin":"(0, 0) ಇರುವ ಬದಿಗೆ ಛಾಯೆ",
  "c.shout":"(0, 0) ಯಿಂದ ಆಚೆ ಬದಿಗೆ ಛಾಯೆ",
  "c.np":"{n} ಪೂರ್ಣಾಂಕ ಜೋಡಿಗಳು",
  "t2v1":"ಎರಡು ಚರಾಕ್ಷರಗಳು: {a}x + {b}y {op} {L}. ಗಡಿರೇಖೆ {a}x + {b}y = {L}, x-ಅಕ್ಷವನ್ನು ({xi}, 0) ನಲ್ಲಿ ಮತ್ತು y-ಅಕ್ಷವನ್ನು (0, {yi}) ನಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.",
  "t2v1v":"ಎರಡು ಚರಾಕ್ಷರಗಳು: {a}x + {b}y {op} {L}. b = 0 ಆದರೆ ಗಡಿ ಲಂಬ ರೇಖೆ x = {xi}.",
  "t2v2in":"ಮೂಲಬಿಂದುವನ್ನು ಪರೀಕ್ಷಿಸಿ: {a}·0 + {b}·0 = 0 {op} {L} ಸತ್ಯ, ಆದ್ದರಿಂದ (0, 0) ಇರುವ ಅರ್ಧತಲಕ್ಕೆ ಛಾಯೆ ಹಾಕಿ. ಅಲ್ಲಿನ ಪ್ರತಿಯೊಂದು ಬಿಂದುವೂ ಪರಿಹಾರ.",
  "t2v2out":"ಮೂಲಬಿಂದುವನ್ನು ಪರೀಕ್ಷಿಸಿ: 0 {op} {L} ಅಸತ್ಯ, ಆದ್ದರಿಂದ (0, 0) ಯಿಂದ ಆಚೆಯ ಅರ್ಧತಲಕ್ಕೆ ಛಾಯೆ ಹಾಕಿ. ಅಲ್ಲಿನ ಪ್ರತಿಯೊಂದು ಬಿಂದುವೂ ಪರಿಹಾರ.",
  "t2v3":"≤ ಮತ್ತು ≥ ರೇಖೆಯ ಮೇಲಿನ ಬಿಂದುಗಳನ್ನೂ ಒಳಗೊಳ್ಳುವುದರಿಂದ ರೇಖೆ ಪೂರ್ಣ ರೇಖೆ; < ಅಥವಾ > ಗೆ ಚುಕ್ಕಿ ರೇಖೆ. ಎರಡು ಚರಾಕ್ಷರಗಳ ಅಸಮತೆಗೆ ಒಂದು ಸಂಖ್ಯೆಯಲ್ಲ, ಇಡೀ ಪ್ರದೇಶವೇ ಪರಿಹಾರ.",
  "t2v4":"x, y ≥ 0 ಇರುವ ಪೂರ್ಣಾಂಕ ಪರಿಹಾರಗಳು: {n} ಜೋಡಿಗಳು, ಉದಾಹರಣೆಗೆ ({px}, {py}).",
  "t2v4u":"≥ ಇದ್ದಾಗ ಛಾಯೆಯ ಪ್ರದೇಶ ಅಪರಿಮಿತ: ರೇಖೆಯ ಆಚೆ ಅನಂತ ಪೂರ್ಣಾಂಕ ಜೋಡಿಗಳಿವೆ.",
  "q1v":"ಫಲಕದಲ್ಲಿ: {a}x + {b}y {op} {L}. ಗಡಿರೇಖೆ ಅಕ್ಷಗಳನ್ನು ಎಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ? (0, 0) ಪರಿಹಾರವೇ, ಯಾವ ಬದಿಗೆ ಛಾಯೆ ಹಾಕಬೇಕು?",
  "s1vv":"b = 0: ಗಡಿ ಲಂಬ ರೇಖೆ x = {xi}",
  "q5":"ಒಂದು ಪೆನ್ {p}, ಒಂದು ನೋಟ್‌ಪುಸ್ತಕ {n}. ಆಶಾ ಬಳಿ {B} ಇದೆ. x ಪೆನ್ನುಗಳು ಮತ್ತು y ಪುಸ್ತಕಗಳಿಗೆ ಅಸಮತೆ ಬರೆಯಿರಿ. ಅವಳು {x} ಪೆನ್ನುಗಳು ಮತ್ತು {y} ಪುಸ್ತಕಗಳನ್ನು ಕೊಳ್ಳಬಹುದೇ?",
  "a5y":"ಹೌದು: {t} ಬಜೆಟ್ ಒಳಗಿದೆ",
  "a5n":"ಇಲ್ಲ: {t} ಬಜೆಟ್‌ಗಿಂತ ಹೆಚ್ಚು",
  "name":"ರೇಖಾತ್ಮಕ ಅಸಮತೆಗಳು",
  "fsub":"a = ಪ್ರತಿ ಹಂತದ ಪ್ರಮಾಣ, b = ಆರಂಭಿಕ ಪ್ರಮಾಣ, L = ಮಿತಿ. ಸಮೀಕರಣದಂತೆಯೇ ಬಿಡಿಸಿ; ≥ ಕೂಡ ಹಾಗೆಯೇ. ಋಣ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿದರೆ ಚಿಹ್ನೆ ತಿರುಗುತ್ತದೆ.",
  "idea":"ಅಸಮತೆಗೆ ಒಂದೇ ಉತ್ತರವಲ್ಲ, ಹಲವು ಉತ್ತರಗಳಿವೆ: ಸಂಖ್ಯಾರೇಖೆಯ ನೆರಳಿನ ಭಾಗದ ಪ್ರತಿ ಸಂಖ್ಯೆಯೂ ಸರಿ.",
  "p.a":"ಪ್ರತಿ ಹಂತಕ್ಕೆ a","p.b":"ಆರಂಭ b","p.L":"ಮಿತಿ L","p.op":"ಚಿಹ್ನೆ",
  "ex.data":"📱 ಡೇಟಾ ಯೋಜನೆಯ ಮಿತಿ","ex.snacks":"🎉 ಪಾರ್ಟಿ ತಿಂಡಿಯ ಬಜೆಟ್","ex.speed":"🚌 ಬಸ್ಸಿನ ವೇಗ ಮಿತಿ","ex.marks":"📝 ಉತ್ತೀರ್ಣ ಅಂಕಗಳು",
  "data.xl":"ದಿನಗಳು","data.yl":"ಬಳಸಿದ ಡೇಟಾ (GB)","snacks.xl":"ಪ್ಯಾಕೆಟ್‌ಗಳು","snacks.yl":"ಒಟ್ಟು ಖರ್ಚು","speed.xl":"ಸೆಕೆಂಡುಗಳು","speed.yl":"ವೇಗ (km/h)","marks.xl":"ಸರಿಯಾದ ಉತ್ತರಗಳು","marks.yl":"ಒಟ್ಟು ಅಂಕಗಳು",
  "v.ineq":"ಅಸಮತೆ","v.step":"ಎರಡೂ ಕಡೆ b ಕಳೆಯಿರಿ","v.sol":"ಪರಿಹಾರ","v.max":"ಅತಿದೊಡ್ಡ ಪೂರ್ಣ x","v.min":"ಅತಿಚಿಕ್ಕ ಪೂರ್ಣ x","v.none":"ಯಾವ ಪೂರ್ಣಸಂಖ್ಯೆಯೂ ಸರಿಯಾಗದು",
  "t1":"ನಿಯಮ ಬರೆಯಿರಿ: {b} + {a}·x {op} {L}, ಇಲ್ಲಿ x = {xl}.",
  "t2":"ಎರಡೂ ಕಡೆ {b} ಕಳೆಯಿರಿ: {a}·x {op} {d}. {a} ಇಂದ ಭಾಗಿಸಿ; ಅದು ಧನ ಸಂಖ್ಯೆ, ಆದ್ದರಿಂದ ಚಿಹ್ನೆ ಬದಲಾಗದು: x {op} {xb}.",
  "t3.le":"{xb} ವರೆಗಿನ ಪ್ರತಿ x ಸರಿ; ಆದ್ದರಿಂದ ಅತಿದೊಡ್ಡ ಪೂರ್ಣಸಂಖ್ಯೆ {w} {xl}.",
  "t3.ge":"x ಕನಿಷ್ಠ {xb} ಇರಬೇಕು; ಆದ್ದರಿಂದ ಅತಿಚಿಕ್ಕ ಪೂರ್ಣಸಂಖ್ಯೆ {w} {xl}.",
  "t3.none":"x = 0 ಆದಾಗಲೂ ಮಿತಿ ಮೀರುತ್ತದೆ, ಏಕೆಂದರೆ {b} ಈಗಾಗಲೇ {L} ಗಿಂತ ಹೆಚ್ಚು.",
  "t3.any":"x = 0 ಕೂಡ ಸಾಕು, ಏಕೆಂದರೆ {b} ಈಗಾಗಲೇ {L} ತಲುಪುತ್ತದೆ.",
  "t4.data":"ಡೇಟಾ ಮುಗಿಯುವ ಮೊದಲೇ ಫೋನ್ ಎಚ್ಚರಿಸುತ್ತದೆ. ಕೇಳಿ: ದಿನದ ಬಳಕೆ ಎರಡರಷ್ಟಾದರೆ, ದಿನಗಳು ಅರ್ಧವಾಗುತ್ತವೆಯೇ?",
  "t4.snacks":"ಕೇಳಿ: ಬಜೆಟ್‌ನಲ್ಲಿ ಏಕೆ ಕೆಳಕ್ಕೆ ಪೂರ್ಣಾಂಕ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ? ಅರ್ಧ ಪ್ಯಾಕೆಟ್ ಕೊಳ್ಳಲಾಗದು, ಒಟ್ಟು ಖರ್ಚು ಬಜೆಟ್ ಮೀರಬಾರದು.",
  "t4.speed":"ಶಾಲೆಗಳ ಬಳಿಯ ಫಲಕಗಳು ಅಸಮತೆಗಳೇ: ವೇಗ ≤ 40 km/h. ಕೇಳಿ: ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲಿನ ಚುಕ್ಕೆ ಏಕೆ ತುಂಬಿದೆ?",
  "t4.marks":"ಕೇಳಿ: 'ಕನಿಷ್ಠ' ಎಂದಾಗ ಏಕೆ ಮೇಲಕ್ಕೆ ಪೂರ್ಣಾಂಕ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ? ಕಡಿಮೆ ಉತ್ತರಗಳಿಂದ ಒಟ್ಟು ಅಂಕ ಉತ್ತೀರ್ಣ ಅಂಕಕ್ಕಿಂತ ಕೆಳಗಿರುತ್ತದೆ.",
  "c.lim":"ಮಿತಿ {L}","c.ok":"✓ ಸರಿ","c.no":"✗ ಸರಿಯಲ್ಲ",
  "q1.le":"ಫಲಕದಲ್ಲಿ: {b} + {a}x ≤ {L}. ಇದನ್ನು ಬಿಡಿಸಿ. ಅತಿದೊಡ್ಡ ಪೂರ್ಣಸಂಖ್ಯೆ x ಯಾವುದು?",
  "q1.ge":"ಫಲಕದಲ್ಲಿ: {b} + {a}x ≥ {L}. ಇದನ್ನು ಬಿಡಿಸಿ. ಅತಿಚಿಕ್ಕ ಪೂರ್ಣಸಂಖ್ಯೆ x ಯಾವುದು?",
  "a.none":"x ≥ 0 ಆದ ಯಾವ ಪೂರ್ಣಸಂಖ್ಯೆಯೂ ಸರಿಯಾಗದು",
  "q2":"ರವಿಯ ಬಳಿ ತರಗತಿ ಪಾರ್ಟಿಗಾಗಿ {B} ಇದೆ. ಕೇಕ್ ಬೆಲೆ {f}, ಪ್ರತಿ ಜ್ಯೂಸ್ ಬಾಟಲಿಯ ಬೆಲೆ {e}. ಅವನು ಗರಿಷ್ಠ ಎಷ್ಟು ಬಾಟಲಿಗಳನ್ನು ಕೊಳ್ಳಬಹುದು?",
  "a2":"{n} ಬಾಟಲಿಗಳು",
  "q3":"ಪ್ರತಿ ಸರಿಯಾದ ಉತ್ತರಕ್ಕೆ {e} ಅಂಕ. ಮೀನಾಳ ಬಳಿ ಯೋಜನೆಗಳಿಂದ ಈಗಾಗಲೇ {h} ಅಂಕಗಳಿವೆ. ಉತ್ತೀರ್ಣಳಾಗಲು ಕನಿಷ್ಠ {n} ಅಂಕ ಬೇಕು. ಅವಳಿಗೆ ಕನಿಷ್ಠ ಎಷ್ಟು ಸರಿಯಾದ ಉತ್ತರಗಳು ಬೇಕು?",
  "a3":"{k} ಸರಿಯಾದ ಉತ್ತರಗಳು",
  "q4":"ಬಿಡಿಸಿ: {c} − {k}x ≥ {d}.",
  "s4":"ಋಣ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿದರೆ ಚಿಹ್ನೆ ತಿರುಗುತ್ತದೆ",
  "und.a":"ಪ್ರತಿ ಹಂತಕ್ಕೆ = {v}","und.b":"ಆರಂಭ = {v}","und.L":"ಮಿತಿ = {v}",
  "sw.W.le":"ಗರಿಷ್ಠ {L}",
  "sw.W.lt":"{L} ಮುಟ್ಟದಷ್ಟು",
  "sw.W.ge":"ಕನಿಷ್ಠ {L}",
  "sw.W.gt":"{L} ಮೀರುವಷ್ಟು",
  "sw.sym.le":"≤ ಎಂದರೆ \"ಗರಿಷ್ಠ\"",
  "sw.sym.lt":"< ಎಂದರೆ \"ಕ್ಕಿಂತ ಕಡಿಮೆ\"",
  "sw.sym.ge":"≥ ಎಂದರೆ \"ಕನಿಷ್ಠ\"",
  "sw.sym.gt":"> ಎಂದರೆ \"ಕ್ಕಿಂತ ಹೆಚ್ಚು\"",
  "sw.two1":"ಎರಡು ತಿಳಿಯದವು: {a} × x + {b} × y {op} {L} ({sym}). ಒಂದೇ ಅಲ್ಲ, ಹಲವು ಜೋಡಿಗಳು (x, y) ಸರಿಹೊಂದಬಹುದು.",
  "sw.two2":"ಎರಡು ತಿಳಿಯದವು ಇರುವ <b>ಅಸಮತೆಗೆ</b> ಉತ್ತರಗಳ ಒಂದು ಪೂರ್ಣ <b>ಪ್ರದೇಶ</b> ಇರುತ್ತದೆ. ಗಡಿ ರೇಖೆ ಎಳೆಯಿರಿ (ಎರಡೂ ಕಡೆ ಸಮವಾಗುವಲ್ಲಿ), ನಂತರ ಸರಿಹೊಂದುವ ಕಡೆಗೆ ನೆರಳು ಹಾಕಿ.",
  "sw.axes":"ಗಡಿ ರೇಖೆ ಅಡ್ಡ ಅಕ್ಷವನ್ನು x = {xi} ಆಗುವಲ್ಲಿ ಮತ್ತು ಲಂಬ ಅಕ್ಷವನ್ನು y = {yi} ಆಗುವಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.",
  "sw.vert":"y ಮುಂದೆ 0 ಇದೆ, ಆದ್ದರಿಂದ ಗಡಿ x = {xi} ಆಗುವಲ್ಲಿ ನೇರವಾಗಿ ನಿಂತ ರೇಖೆ.",
  "sw.testT":"ಮೂಲೆಯ ಬಿಂದು (0, 0) ಬಳಸಿ ಪರೀಕ್ಷಿಸಿ: 0 {op} {L} ಸತ್ಯ, ಆದ್ದರಿಂದ (0, 0) <b>ಇರುವ</b> ಕಡೆಗೆ ನೆರಳು ಹಾಕಿ.",
  "sw.testF":"ಮೂಲೆಯ ಬಿಂದು (0, 0) ಬಳಸಿ ಪರೀಕ್ಷಿಸಿ: 0 {op} {L} ಸುಳ್ಳು, ಆದ್ದರಿಂದ (0, 0) <b>ಇಲ್ಲದ</b> ಕಡೆಗೆ ನೆರಳು ಹಾಕಿ.",
  "sw.endless":"ನೆರಳಿನ ಕಡೆ ಕೊನೆಯಿಲ್ಲದೆ ಮುಂದುವರಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಪೂರ್ಣ ಸಂಖ್ಯೆಯ ಉತ್ತರಗಳು ಅನಂತ.",
  "sw.count":"0 ಅಥವಾ ಅದಕ್ಕಿಂತ ದೊಡ್ಡ ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳನ್ನು ಎಣಿಸಿದರೆ, ಸರಿಹೊಂದುವ ಜೋಡಿಗಳು <b>{np}</b>.",
  "sw.try2":"ಪ್ರಯತ್ನಿಸಿ: ಮಿತಿ L ಬದಲಿಸಿ, ಗಡಿ ರೇಖೆ ಸರಿಯುವುದನ್ನು ಮತ್ತು ನೆರಳಿನ ಪ್ರದೇಶ ದೊಡ್ಡದಾಗುವುದನ್ನು ಅಥವಾ ಚಿಕ್ಕದಾಗುವುದನ್ನು ನೋಡಿ.",
  "sw.ex.data":"ನೀವು ಈಗಾಗಲೇ {b} GB ಡೇಟಾ ಬಳಸಿದ್ದೀರಿ, ಪ್ರತಿದಿನ {a} GB ಬಳಸುತ್ತೀರಿ. ಯೋಜನೆಯ ಮಿತಿ: ಒಟ್ಟು {WL} GB. ಎಷ್ಟು ದಿನ (x)?",
  "sw.ex.snacks":"ಪಾರ್ಟಿಗೆ ಈಗಾಗಲೇ ಆದ ಖರ್ಚು {b}, ಪ್ರತಿ ತಿಂಡಿ ಪ್ಯಾಕೆಟ್‌ನ ಬೆಲೆ {a}. ಬಜೆಟ್: {WL}. ಎಷ್ಟು ಪ್ಯಾಕೆಟ್‌ಗಳು (x)?",
  "sw.ex.speed":"ಒಂದು ಬಸ್ಸಿನ ವೇಗ {b} km/h, ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {a} km/h ಹೆಚ್ಚುತ್ತದೆ. ಅದರ ವೇಗ ಮಿತಿ: {WL} km/h. ಎಷ್ಟು ಸೆಕೆಂಡುಗಳು (x)?",
  "sw.ex.marks":"ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ {b} ಅಂಕಗಳಿವೆ, ಪ್ರತಿ ಸರಿಯಾದ ಉತ್ತರಕ್ಕೆ ಇನ್ನೂ {a}. ಉತ್ತೀರ್ಣರಾಗಲು ಬೇಕು: {WL}. ಎಷ್ಟು ಸರಿಯಾದ ಉತ್ತರಗಳು (x)?",
  "sw.so":"ಆದ್ದರಿಂದ {b} + {a} × x {op} {L} ({sym}). <b>ಅಸಮತೆಯನ್ನು</b> ಸಮೀಕರಣದಂತೆಯೇ ಬಿಡಿಸುತ್ತೇವೆ, ಆದರೆ ಉತ್ತರ ಒಂದೇ ಸಂಖ್ಯೆಯಲ್ಲ, ಸಂಖ್ಯೆಗಳ ಒಂದು <b>ವ್ಯಾಪ್ತಿ</b>.",
  "sw.take":"ಎರಡೂ ಕಡೆಯಿಂದ {b} ಕಳೆಯಿರಿ: {a} × x {op} {d}. ಎರಡೂ ಕಡೆಯನ್ನು {a} ಎಂಬ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ: {d} ÷ {a} {q} {xb}, ಆದ್ದರಿಂದ <b>x {op} {xb}</b>.",
  "sw.imp":"ಅಸಾಧ್ಯ: x = 0 ಆದರೂ ಮಿತಿ ಮೀರುತ್ತದೆ, ಏಕೆಂದರೆ {b} ಈಗಾಗಲೇ {L} ಮೀರಿದೆ.",
  "sw.most":"ಪೂರ್ಣ {xl} ಎಣಿಸಿದರೆ, ಗರಿಷ್ಠ <b>{w}</b>.",
  "sw.mostSnacks":"ಪೂರ್ಣ {xl} ಎಣಿಸಿದರೆ, ಗರಿಷ್ಠ <b>{w}</b> (ಕೆಳಗೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ: ಅರ್ಧ ಪ್ಯಾಕೆಟ್ ಕೊಳ್ಳಲಾಗದು).",
  "sw.enough0":"x = 0 ಕೂಡ ಸಾಕು, ಏಕೆಂದರೆ {b} ಈಗಾಗಲೇ {L} ತಲುಪಿದೆ.",
  "sw.fewest":"ಪೂರ್ಣ {xl} ಎಣಿಸಿದರೆ, ಕನಿಷ್ಠ <b>{w}</b> (ಮೇಲೆ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ: ಕಡಿಮೆಯಾದರೆ {L} ತಲುಪುವುದಿಲ್ಲ).",
  "sw.open":"ಸಂಖ್ಯಾ ರೇಖೆಯಲ್ಲಿ {xb} ಆಗುವಲ್ಲಿನ ಚುಕ್ಕೆ <b>ತೆರೆದ</b> ವೃತ್ತ: ಆ ಸಂಖ್ಯೆಗೆ ಮಾತ್ರ ಅನುಮತಿ ಇಲ್ಲ.",
  "sw.filled":"ಸಂಖ್ಯಾ ರೇಖೆಯಲ್ಲಿ {xb} ಆಗುವಲ್ಲಿನ ಚುಕ್ಕೆ <b>ತುಂಬಿದ</b> ವೃತ್ತ: ಆ ಸಂಖ್ಯೆಗೂ ಅನುಮತಿ ಇದೆ.",
  "sw.tryOpen":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯಲ್ಲಿ ≤ ಅಥವಾ ≥ ಆರಿಸಿ, ಚುಕ್ಕೆ ತುಂಬುವುದನ್ನು ನೋಡಿ.",
  "sw.tryFilled":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯಲ್ಲಿ < ಅಥವಾ > ಆರಿಸಿ, ಚುಕ್ಕೆ ತೆರೆದ ವೃತ್ತವಾಗುವುದನ್ನು ನೋಡಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["half-plane","inequalit","at most","at least","no more than","not more than","no less than","number line","less than or equal","greater than or equal"],
    twov:["two variables","2 variables","half-plane","half plane"],
    ex:{data:["data plan","data limit","mobile data","gb per day","gb a day"],snacks:["snack","party","chips","packet"],speed:["speed limit","speeds up","bus speed"],marks:["to pass","pass mark","correct answer","marks"]},
    param:{a:["rate"],b:["start"],L:["limit","budget"]},
    iq:["inequalit","at most","at least","no more than","not more than","no less than","budget","pass mark"],
    per:["per ","each","every"],start:["already","used","fixed","start","spent","scored","cake"],lim:["limit","budget","at most","at least","up to","no more than","not more than","maximum","minimum","need","pass"],
    nstr:["or equal", "no more than", "not more than", "no less than", "not less than", "or more", "or less"],lt:["less than", "fewer than", "under ", "below"],gt:["more than", "greater than", "over ", "above", "exceeds"],least:["at least","minimum","no less than","or more","to pass","greater than or equal"],most:["at most","maximum","no more than","not more than","up to","limit","budget","or less","less than or equal"],split:["and"]},
  es:{law:["semiplano","inecuaci","desigualdad","como máximo","como mínimo","al menos","por lo menos","no más de","recta numérica"],
    twov:["dos variables","semiplano"],
    ex:{data:["plan de datos","datos móviles","gb por día","datos"],snacks:["bocadillo","botana","fiesta","paquete"],speed:["límite de velocidad","velocidad máxima","autobús"],marks:["aprobar","respuesta correcta","puntos"]},
    param:{a:["por paso"],b:["inicio"],L:["límite","presupuesto"]},
    iq:["inecuaci","desigualdad","como máximo","como mínimo","al menos","por lo menos","no más de","presupuesto","límite","aprobar"],
    per:["por ","cada"],start:["ya ","usado","usó","fijo","inicial","empieza","arranca","tiene","pastel"],lim:["límite","presupuesto","como máximo","como mínimo","al menos","por lo menos","no más de","máximo","mínimo","aprobar","necesita"],
    nstr:["o igual", "no más de", "no menos de"],lt:["menos de", "menor que", "por debajo de"],gt:["más de", "mayor que", "por encima de"],least:["al menos","por lo menos","como mínimo","mínimo","aprobar"],most:["como máximo","máximo","no más de","límite","presupuesto"],split:["y"]},
  hi:{law:["अर्धतल","असमिका","असमता","अधिक से अधिक","कम से कम","संख्या रेखा"],
    twov:["दो चर","अर्धतल"],
    ex:{data:["डेटा"],snacks:["नाश्त","पार्टी","पैकेट"],speed:["गति सीमा","गति-सीमा","बस की गति","बस की शुरुआती गति"],marks:["पास होने","सही उत्तर"]},
    param:{a:["प्रति कदम"],b:["शुरुआत"],L:["सीमा","बजट"]},
    iq:["असमिका","अधिक से अधिक","कम से कम","सीमा","बजट","पास होने"],
    per:["प्रति","हर "],start:["पहले से","पहले ही","इस्तेमाल","उपयोग","शुरुआत","शुरू","तय","केक"],lim:["सीमा","बजट","अधिक से अधिक","कम से कम","चाहिए","पास"],
    nstr:["या बराबर", "से अधिक नहीं", "से कम नहीं"],lt:["से कम", "से नीचे"],gt:["से अधिक", "से ज़्यादा", "से ज्यादा", "से ऊपर"],least:["कम से कम","पास होने"],most:["अधिक से अधिक","सीमा","बजट"],split:["और"]},
  te:{law:["అర్ధతల","అసమానత","గరిష్ఠంగా","కనీసం","సంఖ్యారేఖ"],
    twov:["రెండు చరరాశ","అర్ధతల"],
    ex:{data:["డేటా"],snacks:["చిరుతిండి","పార్టీ","ప్యాకెట్"],speed:["వేగ పరిమితి","బస్సు వేగం"],marks:["పాస్","సరైన జవాబు"]},
    param:{a:["ప్రతి అడుగు"],b:["ప్రారంభం"],L:["పరిమితి","బడ్జెట్"]},
    iq:["అసమానత","గరిష్ఠంగా","కనీసం","పరిమితి","బడ్జెట్","పాస్ కావా"],
    per:["ప్రతి","ఒక్కో"],start:["ఇప్పటికే","వాడిన","వాడేశా","ప్రారంభ","మొదట","స్థిర","కేక్"],lim:["పరిమితి","బడ్జెట్","గరిష్ఠ","కనీసం","కావాలి","పాస్"],
    nstr:["లేదా సమాన"],lt:["కంటే తక్కువ"],gt:["కంటే ఎక్కువ"],least:["కనీసం","పాస్"],most:["గరిష్ఠ","పరిమితి","బడ్జెట్"],split:["మరియు"]},
  ta:{law:["அரைத்தள","அசமன்பாடு","அதிகபட்சம்","குறைந்தது","எண்கோடு"],
    twov:["இரு மாறி","இரண்டு மாறி","அரைத்தள"],
    ex:{data:["டேட்டா"],snacks:["சிற்றுண்டி","விருந்து","பொட்டல"],speed:["வேக வரம்பு","பேருந்து வேகம்","பேருந்து"],marks:["தேர்ச்சி","சரியான விடை"]},
    param:{a:["ஒவ்வொரு படி"],b:["தொடக்கம்"],L:["வரம்பு","வரவுசெலவு"]},
    iq:["அசமன்பாடு","அதிகபட்சம்","குறைந்தது","வரம்பு","வரவுசெலவு","பட்ஜெட்","தேர்ச்சி"],
    per:["ஒவ்வொரு","தலா"],start:["ஏற்கெனவே","ஏற்கனவே","பயன்படுத்","தொடக்க","முதலில்","நிலையான","கேக்"],lim:["வரம்பு","வரவுசெலவு","பட்ஜெட்","அதிகபட்சம்","குறைந்தது","வேண்டும்","தேர்ச்சி"],
    nstr:["அல்லது சம"],lt:["விடக் குறைவ", "விட குறைவ"],gt:["விட அதிக", "விடக் கூடுதல"],least:["குறைந்தது","தேர்ச்சி"],most:["அதிகபட்சம்","வரம்பு","வரவுசெலவு","பட்ஜெட்"],split:["மற்றும்"]},
  kn:{law:["ಅರ್ಧತಲ","ಅಸಮತೆ","ಗರಿಷ್ಠ","ಕನಿಷ್ಠ","ಸಂಖ್ಯಾರೇಖೆ"],
    twov:["ಎರಡು ಚರ","ಅರ್ಧತಲ"],
    ex:{data:["ಡೇಟಾ"],snacks:["ತಿಂಡಿ","ಪಾರ್ಟಿ","ಪ್ಯಾಕೆಟ್"],speed:["ವೇಗ ಮಿತಿ","ಬಸ್ಸಿನ ವೇಗ"],marks:["ಉತ್ತೀರ್ಣ","ಸರಿಯಾದ ಉತ್ತರ"]},
    param:{a:["ಪ್ರತಿ ಹಂತ"],b:["ಆರಂಭ"],L:["ಮಿತಿ","ಬಜೆಟ್"]},
    iq:["ಅಸಮತೆ","ಗರಿಷ್ಠ","ಕನಿಷ್ಠ","ಮಿತಿ","ಬಜೆಟ್","ಉತ್ತೀರ್ಣ"],
    per:["ಪ್ರತಿ"],start:["ಈಗಾಗಲೇ","ಬಳಸಿ","ಆರಂಭ","ಮೊದಲು","ಸ್ಥಿರ","ಕೇಕ್"],lim:["ಮಿತಿ","ಬಜೆಟ್","ಗರಿಷ್ಠ","ಕನಿಷ್ಠ","ಬೇಕು","ಉತ್ತೀರ್ಣ"],
    nstr:["ಅಥವಾ ಸಮ"],lt:["ಕ್ಕಿಂತ ಕಡಿಮೆ"],gt:["ಕ್ಕಿಂತ ಹೆಚ್ಚು"],least:["ಕನಿಷ್ಠ","ಉತ್ತೀರ್ಣ"],most:["ಗರಿಷ್ಠ","ಮಿತಿ","ಬಜೆಟ್"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
