// Area & Perimeter — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='area', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// small fixed pseudo-random positions (flowers, toppings): no Math.random
const R=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
// fmt, but small numbers (0.0004 m²) keep two significant digits
const fm=(v,d)=>{ const a=Math.abs(v); return (d==null&&a>0&&a<0.01)?fmt(v,Math.min(6,Math.ceil(-Math.log10(a))+1)):fmt(v,d); };
TB.topic({
id:ID, subj:'math', ord:3, short:"A = l × b",
hint:["length"],
route:[{kw:'ab',s:8}],   // area-of-a-shape words beat the quadrilateral-properties topic
formula:'A = l × b,  P = 2(l + b)',
params:{ a:{l:'p.a',u:'m',min:0.05,max:60,step:0.05,kind:'length'}, b:{l:'p.b',u:'m',min:0.05,max:60,step:0.05,kind:'length'},
         x:{l:'p.x',u:'m',min:0.01,max:5,step:0.01,kind:'length'} },
examples:[
  {id:'floor',set:{a:8,b:6,x:0.5}},
  {id:'garden',set:{a:12,b:7,x:1.5}},
  {id:'pizza',set:{a:0.2,b:0.3,x:0.02}},
  {id:'wall',set:{a:5,b:3,x:1.2}},
  {id:'leaf',set:{a:0.12,b:0.07,x:0.01}},
  {id:'para',set:{a:20,b:12,x:5}},
  {id:'trap',set:{a:16,b:6,x:4}},
  {id:'split',set:{a:10,b:8,x:4}}
],
calc(p){ const A=p.a*p.b, P=2*(p.a+p.b), T=p.x*p.x, n=A/T, tiles=Math.ceil(n-1e-9);
  const gate=Math.min(p.x,p.a), F=P-gate, Q=(P/4)*(P/4);
  const Aa=Math.PI*(p.a/2)**2*1e4, Ab=Math.PI*(p.b/2)**2*1e4, ratio=Ab/Aa, rt=Math.max(p.b/2-p.x,0), top=Math.PI*rt*rt*1e4, crust=(Ab-top)/Ab*100;
  const xw=Math.min(p.x,p.a/2.5,p.b*0.8), Wn=2*xw*xw, S=A-Wn, L=S*2/10;
  return {A,P,T,n,tiles,gate,F,Q,Aa,Ab,ratio,top,crust,xw,Wn,S,L}; },
vals(p,r,ex){ if(['leaf','para','trap','split'].includes(ex.id)){ const S=this.shape(p,ex);
    if(ex.id==='leaf') return [[tx('v.cells'),S.full+' + '+S.half],[tx('v.est'),fm(S.est*1e4)+' cm²'],[tx('v.true'),fm(S.exact*1e4)+' cm²']];
    return [['a',fm(p.a)+' m'],['h',fm(p.b)+' m'],[tx('v.area'),fm(S.A)+' m²']]; }
  const la=exT(this,ex,'la'), lb=exT(this,ex,'lb'), lx=exT(this,ex,'lx');
  if(ex.id==='pizza') return [[la+' a',fm(p.a*100)+' cm'],[lb+' b',fm(p.b*100)+' cm'],[lx+' x',fm(p.x*100)+' cm'],[tx('v.small'),fm(r.Aa)+' cm²'],[tx('v.large'),fm(r.Ab)+' cm²'],[tx('v.ratio'),'× '+fm(r.ratio)],[tx('v.crust'),fm(r.crust,0)+' %']];
  const base=[[la+' a',fm(p.a)+' m'],[lb+' b',fm(p.b)+' m']];
  if(ex.id==='floor') return base.concat([[lx+' x',fm(p.x)+' m'],[tx('v.area')+' = a × b',fm(r.A)+' m²'],[tx('v.tile')+' = x²',fm(r.T)+' m²'],[tx('v.tiles'),fm(r.tiles)],[tx('v.per'),fm(r.P)+' m']]);
  if(ex.id==='garden') return base.concat([[lx+' x',fm(r.gate)+' m'],[tx('v.per')+' = 2(a + b)',fm(r.P)+' m'],[tx('v.fence')+' = P − x',fm(r.F)+' m'],[tx('v.area'),fm(r.A)+' m²']]);
  return base.concat([[lx+' x',fm(r.xw)+' m'],[tx('v.area')+' = a × b',fm(r.A)+' m²'],[tx('v.win')+' = 2x²',fm(r.Wn)+' m²'],[tx('v.paint'),fm(r.S)+' m²'],[tx('v.litre'),fm(r.L)+' L']]); },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=ex.id, f=fm, out=[], N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(['leaf','para','trap','split'].includes(id)){ const S=this.shape(p,ex);
    if(id==='leaf'){ const c=f(S.cell*1e4);
      out.push(W('lf0',{a:f(p.a*100),b:f(p.b*100),x:f(p.x*100),c}));
      out.push(W('lf1'));
      out.push(W('lf2',{n:S.full,h:S.half,t:S.full+S.half}));
      out.push(W('lf3',{t:S.full+S.half,c,eq:eq((S.full+S.half)*N(S.cell*1e4),S.est*1e4),e:f(S.est*1e4),x:f(S.exact*1e4)}));
      out.push(W('lfTry')); }
    else if(id==='para'){
      out.push(W('pa0',{a:f(p.a),b:f(p.b)}));
      out.push(W('pa1'));
      out.push(W('pa2',{a:f(p.a),b:f(p.b),eq:eq(N(p.a)*N(p.b),S.A),A:f(S.A)}));
      out.push(W('pa3',{s:f(S.side)}));
      out.push(W('paTry')); }
    else if(id==='trap'){
      out.push(W('tr0',{a:f(p.a),t:f(S.top),b:f(p.b)}));
      out.push(W('tr1'));
      const av=(p.a+S.top)/2; out.push(W('tr2',{a:f(p.a),t:f(S.top),eq:eq((N(p.a)+N(S.top))/2,av),av:f(av)}));
      out.push(W('tr3',{av:f(av),b:f(p.b),eq:eq(N(av)*N(p.b),S.A),A:f(S.A)}));
      out.push(W('trTry')); }
    else {
      out.push(W('sp0',{a:f(p.a),b:f(p.b),x:f(p.x)}));
      out.push(W('sp1'));
      out.push(W('sp2',{a:f(p.a),b:f(p.b),x:f(p.x),e1:eq(N(p.a)*N(p.b),S.rect),R:f(S.rect),e2:eq(N(p.a)*N(p.x)/2,S.roof),T:f(S.roof)}));
      out.push(W('sp3',{R:f(S.rect),T:f(S.roof),eq:eq(N(S.rect)+N(S.roof),S.A),A:f(S.A)}));
      out.push(W('spTry')); }
    return out; }
  if(id==='floor'){
    out.push(W('fl0',{a:f(p.a),b:f(p.b),x:f(p.x)}));
    out.push(W('fl1'));
    out.push(W('fl2',{a:f(p.a),b:f(p.b),e1:eq(N(p.a)*N(p.b),r.A),A:f(r.A),x:f(p.x),e2:eq(N(p.x)**2,r.T),T:f(r.T)}));
    out.push(W('fl3',{A:f(r.A),T:f(r.T),eq:eq(N(r.A)/N(r.T),r.n),n:f(r.n)})+' '+W(Math.abs(r.n-r.tiles)<1e-9?'fl3x':'fl3u',{t:f(r.tiles)}));
    out.push(W('flTry')); }
  else if(id==='garden'){
    out.push(W('ga0',{a:f(p.a),b:f(p.b),g:f(r.gate)}));
    out.push(W('ga1'));
    out.push(W('ga2',{a:f(p.a),b:f(p.b),eq:eq(2*(N(p.a)+N(p.b)),r.P),P:f(r.P)}));
    out.push(W('ga3',{P:f(r.P),g:f(r.gate),eq:eq(N(r.P)-N(r.gate),r.F),F:f(r.F)})+(p.x>p.a?' '+W('ga3x',{a:f(p.a)}):''));
    out.push(W('gaTry')); }
  else if(id==='pizza'){
    out.push(W('pz0',{a:f(p.a*100),b:f(p.b*100)}));
    out.push(W('pz1'));
    out.push(W('pz2',{ra:f(p.a*50),rb:f(p.b*50),Aa:f(r.Aa),Ab:f(r.Ab)}));
    out.push(W('pz3',{Aa:f(r.Aa),Ab:f(r.Ab),k:f(r.ratio)})+' '+(Math.abs(p.a-p.b)<1e-9?W('pzSame'):p.b<p.a?W('pzLess'):W('pzMore',{w:f(p.b/p.a),k:f(r.ratio)})));
    out.push(W('pzTry')); }
  else {
    out.push(W('wa0',{a:f(p.a),b:f(p.b),x:f(r.xw)}));
    out.push(W('wa1'));
    out.push(W('wa2',{a:f(p.a),b:f(p.b),e1:eq(N(p.a)*N(p.b),r.A),A:f(r.A),x:f(r.xw),e2:eq(2*N(r.xw)**2,r.Wn),Wn:f(r.Wn)}));
    out.push(W('wa3',{A:f(r.A),Wn:f(r.Wn),eq:eq(N(r.A)-N(r.Wn),r.S),S:f(r.S),L:f(r.L)})+(r.xw<p.x-1e-9?' '+W('wa3x',{x:f(r.xw)}):''));
    out.push(W('waTry')); }
  return out; },
talk(p,r,ex){ const id=ex.id;
  if(['leaf','para','trap','split'].includes(id)){ const S=this.shape(p,ex), o={a:fm(p.a),h:fm(p.b),x:fm(p.x),A:fm(S.A),t:fm(S.top),f:S.full,hf:S.half,e:fm((S.est||0)*1e4),r:fm((S.exact||0)*1e4),R:fm(S.rect),T:fm(S.roof)};
    return [tx('t1.'+id,o),tx('t2.'+id,o),tx('t5'),tx('t4')]; }
  const t1=id==='floor'?tx('t1.floor',{a:fm(p.a),b:fm(p.b),A:fm(r.A),x:fm(p.x),T:fm(r.T),n:fm(r.n),N:fm(r.tiles)})
    :id==='garden'?tx('t1.garden',{a:fm(p.a),b:fm(p.b),P:fm(r.P),x:fm(r.gate),F:fm(r.F)})
    :id==='pizza'?tx('t1.pizza',{ra:fm(p.a*50),rb:fm(p.b*50),Aa:fm(r.Aa),Ab:fm(r.Ab)})
    :tx('t1.wall',{a:fm(p.a),b:fm(p.b),A:fm(r.A),x:fm(r.xw),Wn:fm(r.Wn),S:fm(r.S)});
  const k=p.b/p.a;
  const t2=id==='floor'?tx('t2.floor',{A:fm(r.A)}):id==='garden'?tx('t2.garden',{A:fm(r.A),P:fm(r.P),Q:fm(r.Q)}):id==='pizza'?tx('t2.pizza',{k:fm(k),k2:fm(k*k)}):tx('t2.wall',{S:fm(r.S),L:fm(r.L)});
  const t3=id==='floor'?tx('t3.floor',{x2:fm(2*p.x),q:fm(Math.ceil(r.n/4-1e-9))}):id==='pizza'?tx('t3.pizza',{two:fm(2*r.Aa),Ab:fm(r.Ab)}):tx('t3.'+id);
  return [t1,t2,t3,tx('t4')]; },
shape(p,ex){ const a=p.a, b=p.b, x=p.x, id=ex.id;
  if(id==='leaf'){ const n=Math.max(1,Math.round(a/x)), m=Math.max(1,Math.round(b/x)); let full=0, half=0; const N=Math.min(n,60), M=Math.min(m,60), cx=a/2, cy=b/2;
    for(let i=0;i<N;i++) for(let j=0;j<M;j++){ let inside=0; for(let s=0;s<4;s++){ const px=(i+(s%2?0.75:0.25))*a/N, py=(j+(s<2?0.25:0.75))*b/M; if(((px-cx)/cx)**2+((py-cy)/cy)**2<=1) inside++; } if(inside===4) full++; else if(inside>=2) half++; }
    const cell=(a/N)*(b/M); return {full,half,est:(full+half)*cell,exact:Math.PI*a*b/4,cell,N,M}; }
  if(id==='para') return {A:a*b,side:Math.hypot(x,b)};
  if(id==='trap'){ const top=Math.max(a-2*x,0.05*a); return {top,A:(a+top)/2*b}; }
  return {rect:a*b,roof:a*x/2,A:a*b+a*x/2}; },
drawShape(c,W,H,p,ex,t){ const S=this.shape(p,ex), fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1), a=p.a, b=p.b, x=p.x, id=ex.id; sky(c,W,H,THEME.sky,THEME.sky); c.save();
  const bx=60, by=80, bw=520, bh=360;
  if(id==='leaf'){ const sc=Math.min(bw/a,bh/b), ox=bx+(bw-a*sc)/2, oy=by+(bh-b*sc)/2, cw=a*sc/S.N, ch=b*sc/S.M, cx=ox+a*sc/2, cy=oy+b*sc/2;
    c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(cx,cy,a*sc/2,b*sc/2,0,0,7); c.fill();
    let cnt=0; const lim=Math.floor(k*S.N*S.M);
    for(let i=0;i<S.N;i++) for(let j=0;j<S.M;j++){ if(cnt++>lim) break; let inside=0; for(let s=0;s<4;s++){ const px=(i+(s%2?0.75:0.25))/S.N*2-1, py=(j+(s<2?0.25:0.75))/S.M*2-1; if(px*px+py*py<=1) inside++; }
      if(inside===4){ c.fillStyle='rgba(255,213,79,0.55)'; c.fillRect(ox+i*cw,oy+j*ch,cw,ch); } else if(inside>=2){ c.fillStyle='rgba(255,138,101,0.5)'; c.fillRect(ox+i*cw,oy+j*ch,cw,ch); } }
    if(S.N<=60){ c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); for(let i=0;i<=S.N;i++){ c.moveTo(ox+i*cw,oy); c.lineTo(ox+i*cw,oy+b*sc); } for(let j=0;j<=S.M;j++){ c.moveTo(ox,oy+j*ch); c.lineTo(ox+a*sc,oy+j*ch); } c.stroke(); }
    readout(c,[tx('c.full',{n:S.full}),tx('c.half',{n:S.half}),'≈ ('+S.full+' + '+S.half+') × '+fm(S.cell*1e4)+' cm² = '+fm(S.est*1e4)+' cm²'],W-360,24); }
  else { const pts=id==='para'?[[0,0],[a,0],[a+x,b],[x,b]]:id==='trap'?[[0,0],[a,0],[(a+S.top)/2,b],[(a-S.top)/2,b]]:[[0,0],[a,0],[a,b],[a/2,b+x],[0,b]];
    const X1=Math.max(...pts.map(q=>q[0])), Y1=Math.max(...pts.map(q=>q[1])), sc=Math.min(bw/X1,bh/Y1), ox=bx+(bw-X1*sc)/2, oy=by+bh-(bh-Y1*sc)/2, P=q=>[ox+q[0]*sc,oy-q[1]*sc];
    const fill=id==='para'?'#a1887f':id==='trap'?'#4fc3f7':'#ffcc80';
    c.fillStyle=fill; c.globalAlpha=0.25+0.5*k; c.beginPath(); pts.map(P).forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    if(id==='para'){ // cut the left triangle and slide it right: a rectangle
      const sh=k*a*sc; c.fillStyle=THEME.gold; c.globalAlpha=0.6; c.beginPath(); c.moveTo(ox+sh,oy); c.lineTo(ox+x*sc+sh,oy-b*sc); c.lineTo(ox+sh,oy-b*sc); c.closePath(); c.fill(); c.globalAlpha=1;
      c.setLineDash([6,5]); c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(ox+x*sc,oy-b*sc); c.lineTo(ox+x*sc,oy); c.stroke(); c.setLineDash([]); }
    if(id==='split'){ c.setLineDash([6,5]); c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.moveTo(...P([0,b])); c.lineTo(...P([a,b])); c.stroke(); c.setLineDash([]); }
    if(id==='trap'){ c.setLineDash([6,5]); c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.moveTo(...P([(a-S.top)/2,b])); c.lineTo(...P([(a-S.top)/2,0])); c.stroke(); c.setLineDash([]); }
    label(c,'a = '+fm(a)+' m',ox+a*sc/2,oy+22,THEME.vel,15); label(c,'h = '+fm(b)+' m',ox-12,oy-b*sc/2,THEME.force,15,'right');
    if(id==='trap') label(c,tx('c.top')+' = '+fm(S.top)+' m',ox+a*sc/2,oy-b*sc-20,THEME.gold,15);
    if(id==='split') label(c,tx('c.roof')+' = '+fm(x)+' m',ox+a*sc/2,oy-(b+x)*sc-18,THEME.gold,15);
    const L=id==='para'?['A = b × h',fm(a)+' × '+fm(b)+' = '+fm(S.A)+' m²']:id==='trap'?['A = ½ (a + b) × h','½ ('+fm(a)+' + '+fm(S.top)+') × '+fm(b)+' = '+fm(S.A)+' m²','½ d₁ d₂ ('+tx('c.rh')+')']:[fm(a)+' × '+fm(b)+' = '+fm(S.rect)+' m²','½ × '+fm(a)+' × '+fm(x)+' = '+fm(S.roof)+' m²',fm(S.rect)+' + '+fm(S.roof)+' = '+fm(S.A)+' m²'];
    readout(c,L,W-340,24); }
  c.restore(); },
draw(c,W,H,p,r,t,ex){
  if(['leaf','para','trap','split'].includes(ex.id)) return this.drawShape(c,W,H,p,ex,t);
  sky(c,W,H,THEME.sky,THEME.sky);
  const ph=(t%8)/8, k=clamp(ph/0.6,0,1), bx=60, by=70, bw=540, bh=370;
  c.save(); c.font='800 15px '+CF;
  if(ex.id==='pizza'){
    const sc=Math.min((bw-50)/(p.a+p.b),bh/Math.max(p.a,p.b)), ra=p.a/2*sc, rb=p.b/2*sc, cy=by+bh/2, cxA=bx+ra, cxB=bx+2*ra+50+rb;
    [[cxA,ra,p.a,r.Aa,tx('c.small'),0],[cxB,rb,p.b,r.Ab,tx('c.large'),1]].forEach(([cx,rad,d,A,nm,j])=>{
      const cr=Math.min(p.x*sc,rad), sw=Math.PI*2*k;
      c.fillStyle='#d9a25f'; c.beginPath(); c.arc(cx,cy,rad,0,7); c.fill();
      c.fillStyle='#ffd65a'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,Math.max(rad-cr,0),-Math.PI/2,-Math.PI/2+sw); c.closePath(); c.fill();
      c.fillStyle='#c0392b'; for(let i=0;i<9;i++){ const an=R(i+j*20)*7, rr0=(rad-cr)*0.75*Math.sqrt(R(i+j*20+5)), px=cx+rr0*Math.cos(an), py=cy+rr0*Math.sin(an);
        let da=Math.atan2(py-cy,px-cx)+Math.PI/2; if(da<0) da+=Math.PI*2; if(da<=sw){ c.beginPath(); c.arc(px,py,Math.max(2,rad*0.09),0,7); c.fill(); } }
      c.strokeStyle=THEME.ink; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(cx-rad,cy); c.lineTo(cx+rad,cy); c.stroke(); c.setLineDash([]);
      label(c,nm+': d = '+fm(d*100)+' cm',cx,Math.min(cy+rad+26,505),j?THEME.force:THEME.vel,16);
      label(c,fm(A*(k>=1?1:k))+' cm²',cx,Math.max(cy-rad-22,24),THEME.gold,16); });
    if(k>=1) label(c,'× '+fm(r.ratio),(cxA+ra+cxB-rb)/2,cy-40,THEME.good,20);
    readout(c,['A = πr²',`π × ${fm(p.a*50)}² ≈ ${fm(r.Aa)} cm²`,`π × ${fm(p.b*50)}² ≈ ${fm(r.Ab)} cm²`,`(${fm(p.b*100)} ÷ ${fm(p.a*100)})² ≈ ${fm(r.ratio)}`],W-310,24);
    c.restore(); return; }
  const sc=Math.min(bw/p.a,bh/p.b), w=p.a*sc, h=p.b*sc, ox=bx+(bw-w)/2, oy=by+(bh-h)/2;
  if(ex.id==='floor'){
    c.fillStyle='#cdb892'; c.fillRect(ox,oy,w,h);
    const m=Math.max(1,Math.ceil(Math.max(p.a,p.b)/p.x/30)), cs=p.x*m*sc, cols=Math.ceil(p.a/(p.x*m)-1e-9), rows=Math.ceil(p.b/(p.x*m)-1e-9), tot=cols*rows, done=Math.floor(k*tot);
    c.save(); c.beginPath(); c.rect(ox,oy,w,h); c.clip();
    for(let i=0;i<done;i++){ const cx=i%cols, ry=Math.floor(i/cols); c.fillStyle=(cx+ry)%2?'#e8eef7':'#9fc3e8'; c.fillRect(ox+cx*cs,oy+ry*cs,cs,cs); }
    c.strokeStyle='rgba(0,0,0,0.25)'; c.lineWidth=1; if(cs>=3){ for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(ox+i*cs,oy); c.lineTo(ox+i*cs,oy+h); c.stroke(); } for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(ox,oy+j*cs); c.lineTo(ox+w,oy+j*cs); c.stroke(); } }
    c.restore();
    label(c,tx('c.tiles',{n:fm(k>=1?r.tiles:Math.round(r.tiles*done/tot))}),ox+w/2,oy+h/2,THEME.ink,20);
    if(m>1) label(c,tx('c.block',{m}),bx+bw/2,by-30,THEME.muted,15);
    readout(c,[`A = ${fm(p.a)} × ${fm(p.b)} = ${fm(r.A)} m²`,`x² = ${fm(p.x)}² = ${fm(r.T)} m²`,`${fm(r.A)} ÷ ${fm(r.T)} = ${fm(r.n)}`,tx('c.tiles',{n:fm(r.tiles)}),`P = 2(a + b) = ${fm(r.P)} m`],W-310,24);
  } else if(ex.id==='garden'){
    c.fillStyle='#6dbb5b'; c.fillRect(ox,oy,w,h);
    for(let i=0;i<24;i++){ const fx=ox+8+(w-16)*R(i), fy=oy+8+(h-16)*R(i+50); c.fillStyle=['#ff6b9a','#ffd84d','#ffffff'][i%3]; c.beginPath(); c.arc(fx,fy,Math.max(2,Math.min(6,w/60)),0,7); c.fill(); }
    // fence traced round the edge, starting after the gate (gate on the bottom edge, at the left end)
    const g=r.gate*sc, path=[[ox+g,oy+h],[ox+w,oy+h],[ox+w,oy],[ox,oy],[ox,oy+h]], segs=[]; let tot=0;
    for(let i=0;i<4;i++){ const L=Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]); segs.push(L); tot+=L; }
    let left=tot*k; c.strokeStyle='#8d5a2b'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(...path[0]); let ex2=path[0];
    for(let i=0;i<4&&left>0;i++){ const f=Math.min(1,left/segs[i]); ex2=[path[i][0]+(path[i+1][0]-path[i][0])*f,path[i][1]+(path[i+1][1]-path[i][1])*f]; c.lineTo(...ex2); left-=segs[i]; }
    c.stroke(); c.lineCap='butt';
    if(k<1){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(ex2[0],ex2[1],9,0,7); c.fill(); }
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([4,4]); c.beginPath(); c.moveTo(ox,oy+h); c.lineTo(ox+g,oy+h); c.stroke(); c.setLineDash([]);
    label(c,tx('c.gate')+' '+fm(r.gate)+' m',ox+g/2,Math.min(oy+h+52,512),THEME.gold,15);
    label(c,tx('c.fence',{d:fm(r.F*k)}),ox+w/2,oy+h/2,THEME.ink,19);
    readout(c,[`P = 2(${fm(p.a)} + ${fm(p.b)}) = ${fm(r.P)} m`,`P − x = ${fm(r.P)} − ${fm(r.gate)} = ${fm(r.F)} m`,`A = a × b = ${fm(r.A)} m²`],W-310,24);
  } else {
    c.fillStyle='#c9765a'; c.fillRect(ox,oy,w,h);
    c.save(); c.beginPath(); c.rect(ox,oy,w*k,h); c.clip(); c.fillStyle='#8fd3c8'; c.fillRect(ox,oy,w,h); c.restore();
    const s=r.xw*sc, wy=oy+(h-s)/2;
    [ox+w/3-s/2,ox+2*w/3-s/2].forEach(wx=>{ c.fillStyle='#bfe6ff'; c.fillRect(wx,wy,s,s); c.strokeStyle='#ffffff'; c.lineWidth=3; c.strokeRect(wx,wy,s,s); c.beginPath(); c.moveTo(wx+s/2,wy); c.lineTo(wx+s/2,wy+s); c.moveTo(wx,wy+s/2); c.lineTo(wx+s,wy+s/2); c.stroke(); });
    if(k<1){ const rx=ox+w*k; c.fillStyle='#555'; c.fillRect(rx-4,oy-14,8,h+28); c.fillStyle='#ffb347'; c.fillRect(rx-10,oy+h+14,20,30); }
    label(c,tx('c.win')+' '+fm(r.xw)+' m',ox+w/3,Math.max(wy-22,24),THEME.vel,15);
    label(c,tx('c.paint',{s:fm(r.S*k)}),ox+w/2,Math.min(oy+h-24,wy+s+30),THEME.ink,18);
    readout(c,[`A = ${fm(p.a)} × ${fm(p.b)} = ${fm(r.A)} m²`,`2 × ${fm(r.xw)}² = ${fm(r.Wn)} m²`,`${fm(r.A)} − ${fm(r.Wn)} = ${fm(r.S)} m²`],W-310,24);
  }
  c.strokeStyle=THEME.ink; c.lineWidth=3; if(ex.id!=='garden') c.strokeRect(ox,oy,w,h);
  label(c,'a = '+fm(p.a)+' m',ox+w/2,Math.min(oy+h+24,512),THEME.vel);
  label(c,'b = '+fm(p.b)+' m',Math.max(ox-12,60),oy+h/2,THEME.force,17,'right');
  c.restore();
},
problems(p,r,ex){ const id=ex.id; let cur;
  if(['leaf','para','trap','split'].includes(id)){ const S=this.shape(p,ex);
    cur=id==='leaf'?{from:true,q:tx('q1.leaf',{f:S.full,h:S.half,c:fm(S.cell*1e4)}),steps:[tx('s.leaf'),'('+S.full+' + '+S.half+') × '+fm(S.cell*1e4)],ans:fm(S.est*1e4)+' cm²'}
      :id==='para'?{from:true,q:tx('q1.para',{a:fm(p.a),h:fm(p.b)}),steps:['A = b × h',fm(p.a)+' × '+fm(p.b)],ans:fm(S.A)+' m²'}
      :id==='trap'?{from:true,q:tx('q1.trap',{a:fm(p.a),t:fm(S.top),h:fm(p.b)}),steps:['A = ½ (a + b) × h','½ ('+fm(p.a)+' + '+fm(S.top)+') × '+fm(p.b)],ans:fm(S.A)+' m²'}
      :{from:true,q:tx('q1.split',{a:fm(p.a),h:fm(p.b),x:fm(p.x)}),steps:[fm(p.a)+' × '+fm(p.b)+' = '+fm(S.rect),'½ × '+fm(p.a)+' × '+fm(p.x)+' = '+fm(S.roof)],ans:fm(S.A)+' m²'}; }
  else {
  if(id==='floor') cur={from:true,q:tx('q1.floor',{a:fm(p.a),b:fm(p.b),x:fm(p.x)}),steps:[`A = ${fm(p.a)} × ${fm(p.b)} = ${fm(r.A)} m²`,`x² = ${fm(p.x)} × ${fm(p.x)} = ${fm(r.T)} m²`,`${fm(r.A)} ÷ ${fm(r.T)} = ${fm(r.n)}`,tx('s.round',{n:fm(r.tiles)})],ans:tx('a.tiles',{n:fm(r.tiles)})};
  else if(id==='garden') cur={from:true,q:tx('q1.garden',{a:fm(p.a),b:fm(p.b),x:fm(r.gate)}),steps:[`P = 2(${fm(p.a)} + ${fm(p.b)}) = ${fm(r.P)} m`,tx('s.gate',{P:fm(r.P),x:fm(r.gate),F:fm(r.F)})],ans:`${fm(r.F)} m`};
  else if(id==='pizza') cur={from:true,q:tx('q1.pizza',{da:fm(p.a*100),db:fm(p.b*100)}),steps:['A = πr²',`π × ${fm(p.a*50)}² ≈ ${fm(r.Aa)} cm²`,`π × ${fm(p.b*50)}² ≈ ${fm(r.Ab)} cm²`,`${fm(r.Ab)} ÷ ${fm(r.Aa)} = (${fm(p.b*100)} ÷ ${fm(p.a*100)})² ≈ ${fm(r.ratio)}`],ans:'× '+fm(r.ratio)};
  else cur={from:true,q:tx('q1.wall',{a:fm(p.a),b:fm(p.b),x:fm(r.xw)}),steps:[`A = ${fm(p.a)} × ${fm(p.b)} = ${fm(r.A)} m²`,tx('s.win',{x:fm(r.xw),W:fm(r.Wn)}),`${fm(r.A)} − ${fm(r.Wn)} = ${fm(r.S)} m²`],ans:`${fm(r.S)} m²`};
  }
  const l=pick([20,25,30,40]), w=pick([12,15,18]);
  const q2={q:tx('q2',{l,w}),steps:[`A = l × b = ${l} × ${w} = ${l*w} m²`,`P = 2(l + b) = 2(${l} + ${w}) = ${2*(l+w)} m`],ans:`A = ${l*w} m², P = ${2*(l+w)} m`};
  const b=pick([6,8,10,12]), h=pick([5,7,9]);
  const q3={q:tx('q3',{b,h}),steps:['A = ½ × b × h',tx('s3',{b,h,r:b*h}),`A = ½ × ${b} × ${h} = ${b*h/2} m²`],ans:`${b*h/2} m²`};
  const rr0=pick([7,14,21]), A4=22/7*rr0*rr0, C4=2*22/7*rr0;
  const q4={q:tx('q4',{r:rr0}),steps:[`A = πr² = 22/7 × ${rr0}² = ${fm(A4)} m²`,`C = 2πr = 2 × 22/7 × ${rr0} = ${fm(C4)} m`],ans:`A = ${fm(A4)} m², C = ${fm(C4)} m`};
  const b5=pick([8,10,12]), h5=pick([5,6,7]); const q5={q:tx('q5',{b:b5,h:h5}),steps:[tx('s5'),`${b5} × ${h5}`],ans:`${b5*h5} m²`};
  const a6=pick([10,12,14]), c6=pick([6,8]), h6=pick([4,5,6]); const q6={q:tx('q6',{a:a6,b:c6,h:h6}),steps:['A = ½ (a + b) × h',`½ (${a6} + ${c6}) × ${h6}`],ans:`${(a6+c6)/2*h6} m²`};
  const d1=pick([6,8,10,12]), d2=pick([4,5,9]); const q7={q:tx('q7',{p:d1,q:d2}),steps:['A = ½ × d₁ × d₂',`½ × ${d1} × ${d2}`],ans:`${d1*d2/2} cm²`};
  return [cur,q2,q3,q4,q5,q6,q7]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase();
  // clause boundaries ("," ";" ":" and the split words), kept at the same string positions
  let s=low.replace(/[,;:]/g,'|'); (K.split||[]).forEach(w=>{ s=s.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  const after=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const f=nums.map(n=>{ if(n.kind==='length') return n.f; if(n.kind) return null; const a=after(n);
    if((K.cm||[]).some(w=>a.startsWith(w))) return 0.01; if((K.inch||[]).some(w=>a.startsWith(w))) return 0.0254; return 0; });
  nums.forEach((n,i)=>{ if(f[i]===0&&/^(x|×|by|por)\s*-?\d/.test(after(n))){ for(let j=i+1;j<nums.length;j++) if(f[j]){ f[i]=f[j]; break; } } });
  const L=[]; nums.forEach((n,i)=>{ if(f[i]){ L.push({v:n.v*f[i],cl:clause(n.at),n}); if(!n.kind) n.kind='used'; } });
  const xs=L.find(o=>x.has(o.cl,K.xw)), rest=L.filter(o=>o!==xs);
  const hi=rest.find(o=>x.has(o.cl,K.hw)), wid=rest.filter(o=>o!==hi);
  let a=null,b=null; if(hi){ b=hi.v; a=wid[0]?wid[0].v:null; } else { a=rest[0]?rest[0].v:null; b=rest[1]?rest[1].v:null; }
  if(ex.id==='pizza'&&a!=null&&b!=null&&a>b){ const tmp=a; a=b; b=tmp; }
  const lab=k=>exT(this,ex,k), un=v=>ex.id==='pizza'?fm(v*100)+' cm':fm(v)+' m';
  if(a!=null) setP('a',a,lab('la')+' = '+un(a)); if(b!=null) setP('b',b,lab('lb')+' = '+un(b)); if(xs) setP('x',xs.v,lab('lx')+' = '+un(xs.v)); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","classroom floor 8 m by 6 m with 0.5 m tiles","floor",{"a":8,"b":6,"x":0.5}],
  ["en","fence a garden 12 m by 7 m with a 1.5 m gate","garden",{"a":12,"b":7,"x":1.5}],
  ["en","pizza: 20 cm vs 30 cm diameter, 2 cm crust","pizza",{"a":0.2,"b":0.3,"x":0.02}],
  ["en","paint a wall 5 m wide, 3 m high, 2 windows of 1.2 m","wall",{"a":5,"b":3,"x":1.2}],
  ["es","piso del aula de 8 m por 6 m, baldosas de 0.5 m","floor",{"a":8,"b":6,"x":0.5}],
  ["es","pizza de 25 cm contra pizza de 35 cm de diámetro","pizza",{"a":0.25,"b":0.35}],
  ["hi","कक्षा का फ़र्श 9 मीटर × 7 मीटर, 0.6 मीटर की टाइलें","floor",{"a":9,"b":7,"x":0.6}],
  ["hi","बगीचे की बाड़: 15 मीटर लंबा, 10 मीटर चौड़ा, गेट 2 मीटर","garden",{"a":15,"b":10,"x":2}],
  ["te","తోట కంచె: పొడవు 12 మీటర్లు, వెడల్పు 8 మీటర్లు, గేటు 1 మీటరు","garden",{"a":12,"b":8,"x":1}],
  ["te","పిజ్జా 20 సెం.మీ, 30 సెం.మీ వ్యాసం","pizza",{"a":0.2,"b":0.3}],
  ["ta","பீட்சா 22 செ.மீ மற்றும் 33 செ.மீ விட்டம், ஓரம் 2 செ.மீ","pizza",{"a":0.22,"b":0.33,"x":0.02}],
  ["ta","சுவருக்கு வண்ணம்: அகலம் 6 மீட்டர், உயரம் 3 மீட்டர், சன்னல் 1 மீட்டர்","wall",{"a":6,"b":3,"x":1}],
  ["kn","ಗೋಡೆಗೆ ಬಣ್ಣ: 5 ಮೀಟರ್ ಅಗಲ, 3 ಮೀಟರ್ ಎತ್ತರ, ಕಿಟಕಿ 1.2 ಮೀಟರ್","wall",{"a":5,"b":3,"x":1.2}],
  ["kn","ತರಗತಿಯ ನೆಲ 10 ಮೀಟರ್ × 6 ಮೀಟರ್, ಟೈಲ್ 0.5 ಮೀಟರ್","floor",{"a":10,"b":6,"x":0.5}],
  ["en","area of a leaf by counting squares on squared paper, 12 cm by 7 cm, 1 cm squares","leaf",{"a":0.12,"b":0.07,"x":0.01}],
  ["en","area of a parallelogram field, base 20 m, height 12 m","para",{"a":20,"b":12}],
  ["en","area of a trapezium canal section","trap",{}],
  ["en","area of a house-shaped plot split into a rectangle and a triangle","split",{}],
  ["es","área de un campo en forma de paralelogramo, base 20 m, altura 12 m","para",{"a":20,"b":12}],
  ["es","área de una hoja contando cuadrados en papel cuadriculado","leaf",{}],
  ["hi","समांतर चतुर्भुज खेत का क्षेत्रफल, आधार 20 मीटर, ऊँचाई 12 मीटर","para",{"a":20,"b":12}],
  ["hi","समलंब का क्षेत्रफल: नहर का खंड","trap",{}],
  ["te","చతురస్రాల కాగితంపై ఆకు వైశాల్యం గళ్లు లెక్కించి","leaf",{}],
  ["te","ఇంటి ఆకారపు స్థలం వైశాల్యం: దీర్ఘచతురస్రం, త్రిభుజంగా విభజించి","split",{}],
  ["ta","சரிவகத்தின் பரப்பு: கால்வாய்ப் பகுதி","trap",{}],
  ["ta","இணைகர வயலின் பரப்பு, அடி 20 மீட்டர், உயரம் 12 மீட்டர்","para",{"a":20,"b":12}],
  ["kn","ವಿಭಜಿಸಿ ವಿಸ್ತೀರ್ಣ: ಮನೆ ಆಕಾರದ ನಿವೇಶನ, ಆಯತ ಮತ್ತು ತ್ರಿಭುಜ","split",{}],
  ["kn","ಚೌಕ ಕಾಗದದಲ್ಲಿ ಎಲೆಯ ವಿಸ್ತೀರ್ಣ ಚೌಕಗಳನ್ನು ಎಣಿಸಿ","leaf",{}]
],
// every string, by language; keys are written without the "area." prefix
i18n:{
 en:{
  "sw.lf0":"A leaf about {a} cm long and {b} cm wide lies on squared paper. Each little square is {x} cm on each side, so it covers {c} cm² (square centimetres).","sw.lf1":"A leaf has a curved edge, so no simple rule fits. Instead we <b>count squares</b>: count the full ones, and count a square as full if half or more of it is covered. Ignore the smaller bits.","sw.lf2":"Here there are {n} full squares and {h} that are half or more covered: {n} + {h} = {t} squares.","sw.lf3":"{t} × {c} {eq} <b>{e} cm²</b>. The true area is about {x} cm², so the count is a good <b>estimate</b> (a careful guess).","sw.lfTry":"Try it: make the square side smaller. The grid gets finer and the estimate gets closer to the true area.","sw.pa0":"A field is a slanted rectangle (a <b>parallelogram</b>: two pairs of parallel sides). Its base is {a} m and its height (the straight-up distance between top and bottom) is {b} m.","sw.pa1":"Cut the triangle off one end and slide it to the other end. Nothing is lost, and the field becomes a <b>rectangle</b>.","sw.pa2":"So area = base × height = {a} × {b} {eq} <b>{A} m² (square metres: squares 1 m on each side)</b>.","sw.pa3":"Use the straight-up height, not the slanting side (that is longer: about {s} m).","sw.paTry":"Try it: move the slant slider. The field leans more, but the area stays the same.","sw.tr0":"A canal has a sloping cross-section (the shape you see if you cut across it). It is a <b>trapezium</b>: the bottom is {a} m, the top edge is {t} m, and it is {b} m from one to the other.","sw.tr1":"A trapezium has two parallel sides of different lengths. Take their <b>average</b> (add them and halve), then treat it like a rectangle that wide.","sw.tr2":"Average: ({a} + {t}) ÷ 2 {eq} {av} m.","sw.tr3":"Area = {av} × {b} {eq} <b>{A} m² (square metres: squares 1 m on each side)</b>.","sw.trTry":"Try it: move the slope slider. The top edge changes, and so does the area.","sw.sp0":"A plot is shaped like a house: a rectangle {a} m wide and {b} m tall, with a triangle \"roof\" {x} m high on top.","sw.sp1":"For an odd shape, <b>split it</b> into simple pieces along the dashed line, find each area, then add.","sw.sp2":"Rectangle: {a} × {b} {e1} {R} m². Triangle: half of {a} × {x} {e2} {T} m² (a triangle is half the box around it).","sw.sp3":"Total: {R} + {T} {eq} <b>{A} m² (square metres: squares 1 m on each side)</b>.","sw.spTry":"Try it: raise the roof slider. Only the triangle part grows.","sw.fl0":"A classroom floor is {a} m long and {b} m wide. We cover it with square tiles {x} m on each side.","sw.fl1":"<b>Area</b> is how many squares cover a flat shape. For a rectangle: length × width.","sw.fl2":"Floor: {a} × {b} {e1} {A} m² (square metres: squares 1 m on each side). One tile: {x} × {x} {e2} {T} m².","sw.fl3":"Tiles: {A} ÷ {T} {eq} {n}.","sw.fl3x":"That is exactly <b>{t} tiles</b>.","sw.fl3u":"Tiles come whole, so round <b>up</b>: <b>{t} tiles</b> (some get cut).","sw.flTry":"Try it: double the tile side. You need about a quarter as many tiles.","sw.ga0":"A garden is {a} m long and {b} m wide. We put a fence round it, but leave a gate {g} m wide.","sw.ga1":"<b>Perimeter</b> is the distance all the way round the edge. It is a length in m, not m².","sw.ga2":"Walk round: {a} + {b} + {a} + {b} {eq} {P} m.","sw.ga3":"Leave out the gate: {P} − {g} {eq} <b>{F} m</b> of fence to buy.","sw.ga3x":"(The gate cannot be wider than the side, so it stops at {a} m.)","sw.gaTry":"Try it: make the garden long and thin. The fence can stay long while the area inside shrinks.","sw.pz0":"Two round pizzas: a small one {a} cm across and a large one {b} cm across.","sw.pz1":"The area of a circle is π × radius × radius. π (pi) is about 3.14, and the radius is half the width across.","sw.pz2":"Small: radius {ra} cm, so 3.14 × {ra} × {ra} ≈ {Aa} cm². Large: radius {rb} cm, so ≈ {Ab} cm².","sw.pz3":"{Ab} ÷ {Aa} ≈ <b>{k}</b>.","sw.pzSame":"Same size, so the same amount of pizza.","sw.pzLess":"Here the \"large\" pizza is really the smaller one, so it has less than the \"small\" one.","sw.pzMore":"The large one is {w} times as wide but {k} times as much pizza, because area grows with width × width.","sw.pzTry":"Try it: make the large pizza twice as wide as the small one. It holds 4 times as much.","sw.wa0":"A wall is {a} m wide and {b} m high. It has 2 square windows, each {x} m on a side. We paint only the wall, not the glass.","sw.wa1":"To find the area to paint, take the whole wall and <b>subtract</b> the parts you skip.","sw.wa2":"Wall: {a} × {b} {e1} {A} m². Windows: 2 × {x} × {x} {e2} {Wn} m².","sw.wa3":"Paint: {A} − {Wn} {eq} <b>{S} m²</b>. One litre covers about 10 m² per coat, so 2 coats need about {L} litres.","sw.wa3x":"(Windows can only be so big on this wall, so the board shrinks them to {x} m.)","sw.waTry":"Try it: make the windows bigger. The painted area shrinks.",
  "name":"Area & Perimeter",
  "fsub":"triangle: A = ½ × base × height;  circle: A = πr², circumference = 2πr",
  "idea":"Area counts the unit squares that cover a shape; perimeter is the length of its boundary.",
  "p.a":"a: length or diameter","p.b":"b: width or 2nd diameter","p.x":"x: tile, gate, window or crust",
  "ex.floor":"🧱 Tiling a classroom floor","ex.garden":"🌻 Fencing a garden","ex.pizza":"🍕 Pizza sizes","ex.wall":"🎨 Painting a wall with windows",
  "floor.la":"length","floor.lb":"width","floor.lx":"tile side",
  "garden.la":"length","garden.lb":"width","garden.lx":"gate width",
  "pizza.la":"small pizza diameter","pizza.lb":"large pizza diameter","pizza.lx":"crust width",
  "wall.la":"wall width","wall.lb":"wall height","wall.lx":"window side",
  "v.area":"area A","v.tile":"one tile","v.tiles":"tiles needed","v.per":"perimeter P","v.fence":"fence to buy","v.small":"small pizza area","v.large":"large pizza area","v.ratio":"large ÷ small","v.crust":"crust share (large)","v.win":"2 windows","v.paint":"area to paint","v.litre":"paint for 2 coats",
  "t1.floor":"Floor: {a} m × {b} m = {A} m². One tile: {x} × {x} = {T} m², so {A} ÷ {T} = {n} → {N} tiles.",
  "t1.garden":"Walk round the garden: {a} + {b} + {a} + {b} = {P} m. Leave {x} m for the gate: buy {F} m of fence.",
  "t1.pizza":"Small pizza: π × {ra}² ≈ {Aa} cm². Large pizza: π × {rb}² ≈ {Ab} cm².",
  "t1.wall":"Wall: {a} × {b} = {A} m². Two windows: 2 × {x}² = {Wn} m². Paint {A} − {Wn} = {S} m².",
  "t2.floor":"Area is in square metres because it counts squares: {A} squares of 1 m × 1 m fit on this floor.",
  "t2.garden":"Perimeter is a length (m); area is in m². This garden holds {A} m², but the same {P} m of fence round a square would hold {Q} m².",
  "t2.pizza":"The diameter is {k} times bigger, but the area is {k}² = {k2} times bigger: area grows with the square of the radius.",
  "t2.wall":"One litre of paint covers about 10 m² per coat, so 2 coats on {S} m² need about {L} litres.",
  "t3.floor":"Ask: if the tile side doubles to {x2} m, how many tiles are needed? (About a quarter: {q}.)",
  "t3.garden":"Ask: with the same fence, which holds more: a long thin garden or a square one? (The square.)",
  "t3.pizza":"Ask: two small pizzas or one large? Two small = {two} cm², one large = {Ab} cm².",
  "t3.wall":"Ask: why do we subtract the windows before buying paint? What else on a wall is not painted?",
  "t4":"A triangle is half of the rectangle around it: A = ½ × base × height. A circle: A = πr², with π ≈ 3.14 or 22/7.",
  "q1.floor":"On the board: a floor {a} m by {b} m is covered with square tiles of side {x} m. How many tiles are needed?",
  "q1.garden":"On the board: a garden {a} m by {b} m is fenced, leaving a gate {x} m wide. How much fence is needed?",
  "q1.pizza":"On the board: pizzas {da} cm and {db} cm across. How many times as much pizza is the large one?",
  "q1.wall":"On the board: a wall {a} m wide and {b} m high has 2 square windows of side {x} m. What area is painted?",
  "s.round":"Tiles come whole: round up to {n}","a.tiles":"{n} tiles",
  "s.gate":"Leave out the gate: {P} − {x} = {F} m","s.win":"Windows: 2 × {x}² = {W} m²",
  "q2":"A rectangular playground is {l} m long and {w} m wide. Find its area and its perimeter.",
  "q3":"A triangular flower bed has a base of {b} m and a height of {h} m. What is its area?",
  "s3":"It is half of the rectangle {b} × {h} = {r} m²",
  "q4":"A round pond has a radius of {r} m. Find its area and the length of the fence around it (π = 22/7).",
  "c.tiles":"{n} tiles","c.block":"□ = {m} × {m} tiles","c.gate":"gate","c.fence":"fence {d} m","c.paint":"paint {s} m²","c.small":"small","c.large":"large","c.win":"window",
  "ex.leaf":"🍃 Leaf on squared paper: count squares",
  "ex.para":"🌾 Parallelogram field: cut and slide",
  "ex.trap":"🌊 Canal section: trapezium",
  "ex.split":"🏠 House-shaped plot: split into pieces",
  "leaf.la":"length",
  "leaf.lb":"width",
  "leaf.lx":"square side",
  "para.la":"base",
  "para.lb":"height",
  "para.lx":"slant offset",
  "trap.la":"bottom side",
  "trap.lb":"height",
  "trap.lx":"slope width",
  "split.la":"width",
  "split.lb":"wall height",
  "split.lx":"roof height",
  "v.cells":"full + half-or-more squares",
  "v.est":"estimated area",
  "v.true":"true area",
  "c.full":"full squares: {n}",
  "c.half":"half or more: {n}",
  "c.top":"top",
  "c.roof":"roof",
  "c.rh":"rhombus",
  "t1.leaf":"Count {f} full squares and {hf} squares that are half or more covered: about {e} cm² (true area ≈ {r} cm²).",
  "t2.leaf":"Smaller squares give a better estimate: that is the idea behind measuring any irregular area.",
  "t1.para":"Cut the triangle off one end and slide it to the other: the parallelogram becomes a rectangle {a} m × {h} m, so A = base × height = {A} m².",
  "t2.para":"The height is the perpendicular distance between the parallel sides, not the slanting side.",
  "t1.trap":"Parallel sides {a} m and {t} m, height {h} m: A = ½ × (sum of parallel sides) × height = {A} m².",
  "t2.trap":"Two copies of a trapezium make a parallelogram with base (a + b), which is why there is a ½. A rhombus is two triangles on one diagonal: A = ½ × d₁ × d₂.",
  "t1.split":"Split the plot along the dashed line: rectangle {R} m² + triangle {T} m² = {A} m².",
  "t2.split":"Any polygon can be split into triangles (and rectangles); add their areas.",
  "t5":"Area formulas all come from the rectangle: parallelogram = base × height, triangle = half of that, trapezium = average of parallel sides × height.",
  "q1.leaf":"On the board: a leaf covers {f} full squares and {h} squares half or more. Each square is {c} cm². Estimate its area.",
  "s.leaf":"Count full squares and those half or more covered; ignore the rest",
  "q1.para":"On the board: a parallelogram has base {a} m and height {h} m. Find its area.",
  "q1.trap":"On the board: a trapezium has parallel sides {a} m and {t} m and height {h} m. Find its area.",
  "q1.split":"On the board: a house-shaped plot is a rectangle {a} m × {h} m with a triangular top of height {x} m. Find its area.",
  "q5":"A parallelogram has base {b} m and height {h} m. Find its area.",
  "s5":"Cut and slide: it becomes a rectangle",
  "q6":"A trapezium has parallel sides {a} m and {b} m and height {h} m. Find its area.",
  "q7":"A rhombus has diagonals {p} cm and {q} cm. Find its area."
 },
 es:{
  "sw.lf0":"Una hoja de unos {a} cm de largo y {b} cm de ancho está sobre papel cuadriculado. Cada cuadrito mide {x} cm de lado, así que cubre {c} cm² (centímetros cuadrados).","sw.lf1":"La hoja tiene el borde curvo, así que ninguna regla sencilla sirve. En su lugar <b>contamos cuadrados</b>: cuenta los enteros, y cuenta como entero un cuadrado si está cubierto en la mitad o más. No cuentes los trocitos más pequeños.","sw.lf2":"Aquí hay {n} cuadrados enteros y {h} cubiertos en la mitad o más: {n} + {h} = {t} cuadrados.","sw.lf3":"{t} × {c} {eq} <b>{e} cm²</b>. El área real es de unos {x} cm², así que el conteo es una buena <b>estimación</b> (una suposición cuidadosa).","sw.lfTry":"Pruébalo: haz más pequeño el lado del cuadrado. La cuadrícula se hace más fina y la estimación se acerca al área real.","sw.pa0":"Un campo es un rectángulo inclinado (un <b>paralelogramo</b>: dos pares de lados paralelos). Su base mide {a} m y su altura (la distancia en vertical entre arriba y abajo) mide {b} m.","sw.pa1":"Corta el triángulo de un extremo y deslízalo al otro extremo. No se pierde nada y el campo se convierte en un <b>rectángulo</b>.","sw.pa2":"Así que área = base × altura = {a} × {b} {eq} <b>{A} m² (metros cuadrados: cuadrados de 1 m de lado)</b>.","sw.pa3":"Usa la altura vertical, no el lado inclinado (ese es más largo: unos {s} m).","sw.paTry":"Pruébalo: mueve el control de inclinación. El campo se inclina más, pero el área sigue igual.","sw.tr0":"Un canal tiene una sección inclinada (la forma que ves si lo cortas de lado a lado). Es un <b>trapecio</b>: el fondo mide {a} m, el borde de arriba {t} m, y hay {b} m de uno a otro.","sw.tr1":"Un trapecio tiene dos lados paralelos de distinta longitud. Saca su <b>promedio</b> (súmalos y divide entre 2) y trátalo como un rectángulo de ese ancho.","sw.tr2":"Promedio: ({a} + {t}) ÷ 2 {eq} {av} m.","sw.tr3":"Área = {av} × {b} {eq} <b>{A} m² (metros cuadrados: cuadrados de 1 m de lado)</b>.","sw.trTry":"Pruébalo: mueve el control de la pendiente. El borde de arriba cambia, y el área también.","sw.sp0":"Un terreno tiene forma de casa: un rectángulo de {a} m de ancho y {b} m de alto, con un \"techo\" triangular de {x} m de alto encima.","sw.sp1":"Para una forma rara, <b>divídela</b> en piezas sencillas por la línea punteada, halla el área de cada una y súmalas.","sw.sp2":"Rectángulo: {a} × {b} {e1} {R} m². Triángulo: la mitad de {a} × {x} {e2} {T} m² (un triángulo es la mitad del rectángulo que lo rodea).","sw.sp3":"Total: {R} + {T} {eq} <b>{A} m² (metros cuadrados: cuadrados de 1 m de lado)</b>.","sw.spTry":"Pruébalo: sube el control del techo. Solo crece la parte del triángulo.","sw.fl0":"El piso de un aula mide {a} m de largo y {b} m de ancho. Lo cubrimos con baldosas cuadradas de {x} m de lado.","sw.fl1":"El <b>área</b> es cuántos cuadrados cubren una figura plana. Para un rectángulo: largo × ancho.","sw.fl2":"Piso: {a} × {b} {e1} {A} m² (metros cuadrados: cuadrados de 1 m de lado). Una baldosa: {x} × {x} {e2} {T} m².","sw.fl3":"Baldosas: {A} ÷ {T} {eq} {n}.","sw.fl3x":"Son exactamente <b>{t} baldosas</b>.","sw.fl3u":"Las baldosas vienen enteras, así que redondea <b>hacia arriba</b>: <b>{t} baldosas</b> (algunas se cortan).","sw.flTry":"Pruébalo: duplica el lado de la baldosa. Necesitas más o menos la cuarta parte de baldosas.","sw.ga0":"Un jardín mide {a} m de largo y {b} m de ancho. Le ponemos una cerca alrededor, pero dejamos una puerta de {g} m de ancho.","sw.ga1":"El <b>perímetro</b> es la distancia de toda la vuelta por el borde. Es una longitud en m, no en m².","sw.ga2":"Da la vuelta: {a} + {b} + {a} + {b} {eq} {P} m.","sw.ga3":"Quita la puerta: {P} − {g} {eq} <b>{F} m</b> de cerca que hay que comprar.","sw.ga3x":"(La puerta no puede ser más ancha que el lado, así que se queda en {a} m.)","sw.gaTry":"Pruébalo: haz el jardín largo y estrecho. La cerca puede seguir siendo larga mientras el área de dentro se achica.","sw.pz0":"Dos pizzas redondas: una pequeña de {a} cm de ancho y una grande de {b} cm de ancho.","sw.pz1":"El área de un círculo es π × radio × radio. π (pi) es más o menos 3.14, y el radio es la mitad del ancho.","sw.pz2":"Pequeña: radio {ra} cm, así que 3.14 × {ra} × {ra} ≈ {Aa} cm². Grande: radio {rb} cm, así que ≈ {Ab} cm².","sw.pz3":"{Ab} ÷ {Aa} ≈ <b>{k}</b>.","sw.pzSame":"Mismo tamaño, así que la misma cantidad de pizza.","sw.pzLess":"Aquí la pizza \"grande\" es en realidad la más pequeña, así que tiene menos que la \"pequeña\".","sw.pzMore":"La grande es {w} veces más ancha pero tiene {k} veces más pizza, porque el área crece con ancho × ancho.","sw.pzTry":"Pruébalo: haz la pizza grande el doble de ancha que la pequeña. Tiene 4 veces más.","sw.wa0":"Una pared mide {a} m de ancho y {b} m de alto. Tiene 2 ventanas cuadradas de {x} m de lado cada una. Pintamos solo la pared, no el vidrio.","sw.wa1":"Para hallar el área que hay que pintar, toma toda la pared y <b>resta</b> las partes que no pintas.","sw.wa2":"Pared: {a} × {b} {e1} {A} m². Ventanas: 2 × {x} × {x} {e2} {Wn} m².","sw.wa3":"Pintura: {A} − {Wn} {eq} <b>{S} m²</b>. Un litro cubre unos 10 m² por mano, así que 2 manos necesitan unos {L} litros.","sw.wa3x":"(Las ventanas no pueden ser tan grandes en esta pared, así que la pizarra las reduce a {x} m.)","sw.waTry":"Pruébalo: haz las ventanas más grandes. El área pintada se achica.",
  "name":"Área y perímetro",
  "fsub":"triángulo: A = ½ × base × altura;  círculo: A = πr², circunferencia = 2πr",
  "idea":"El área cuenta los cuadrados unidad que cubren una figura; el perímetro es la longitud de su borde.",
  "p.a":"a: largo o diámetro","p.b":"b: ancho o 2.º diámetro","p.x":"x: baldosa, puerta, ventana o borde",
  "ex.floor":"🧱 Embaldosar el piso del aula","ex.garden":"🌻 Cercar un jardín","ex.pizza":"🍕 Tamaños de pizza","ex.wall":"🎨 Pintar una pared con ventanas",
  "floor.la":"largo","floor.lb":"ancho","floor.lx":"lado de la baldosa",
  "garden.la":"largo","garden.lb":"ancho","garden.lx":"ancho de la puerta",
  "pizza.la":"diámetro de la pizza chica","pizza.lb":"diámetro de la pizza grande","pizza.lx":"ancho del borde",
  "wall.la":"ancho de la pared","wall.lb":"alto de la pared","wall.lx":"lado de la ventana",
  "v.area":"área A","v.tile":"una baldosa","v.tiles":"baldosas necesarias","v.per":"perímetro P","v.fence":"cerca a comprar","v.small":"área de la pizza chica","v.large":"área de la pizza grande","v.ratio":"grande ÷ chica","v.crust":"parte de borde (grande)","v.win":"2 ventanas","v.paint":"área a pintar","v.litre":"pintura para 2 manos",
  "t1.floor":"Piso: {a} m × {b} m = {A} m². Una baldosa: {x} × {x} = {T} m², así que {A} ÷ {T} = {n} → {N} baldosas.",
  "t1.garden":"Recorre el jardín: {a} + {b} + {a} + {b} = {P} m. Deja {x} m para la puerta: compra {F} m de cerca.",
  "t1.pizza":"Pizza chica: π × {ra}² ≈ {Aa} cm². Pizza grande: π × {rb}² ≈ {Ab} cm².",
  "t1.wall":"Pared: {a} × {b} = {A} m². Dos ventanas: 2 × {x}² = {Wn} m². Se pintan {A} − {Wn} = {S} m².",
  "t2.floor":"El área va en metros cuadrados porque cuenta cuadrados: en este piso caben {A} cuadrados de 1 m × 1 m.",
  "t2.garden":"El perímetro es una longitud (m); el área va en m². Este jardín tiene {A} m², pero los mismos {P} m de cerca alrededor de un cuadrado encierran {Q} m².",
  "t2.pizza":"El diámetro es {k} veces mayor, pero el área es {k}² = {k2} veces mayor: el área crece con el cuadrado del radio.",
  "t2.wall":"Un litro de pintura cubre unos 10 m² por mano, así que 2 manos sobre {S} m² necesitan unos {L} litros.",
  "t3.floor":"Pregunta: si el lado de la baldosa se duplica a {x2} m, ¿cuántas baldosas hacen falta? (Cerca de la cuarta parte: {q}.)",
  "t3.garden":"Pregunta: con la misma cerca, ¿qué encierra más: un jardín largo y angosto o uno cuadrado? (El cuadrado.)",
  "t3.pizza":"Pregunta: ¿dos pizzas chicas o una grande? Dos chicas = {two} cm², una grande = {Ab} cm².",
  "t3.wall":"Pregunta: ¿por qué restamos las ventanas antes de comprar pintura? ¿Qué más no se pinta en una pared?",
  "t4":"Un triángulo es la mitad del rectángulo que lo rodea: A = ½ × base × altura. Un círculo: A = πr², con π ≈ 3.14 o 22/7.",
  "q1.floor":"En la pizarra: un piso de {a} m por {b} m se cubre con baldosas cuadradas de {x} m de lado. ¿Cuántas baldosas se necesitan?",
  "q1.garden":"En la pizarra: se cerca un jardín de {a} m por {b} m dejando una puerta de {x} m. ¿Cuánta cerca se necesita?",
  "q1.pizza":"En la pizarra: pizzas de {da} cm y {db} cm de diámetro. ¿Cuántas veces más pizza tiene la grande?",
  "q1.wall":"En la pizarra: una pared de {a} m de ancho y {b} m de alto tiene 2 ventanas cuadradas de {x} m de lado. ¿Qué área se pinta?",
  "s.round":"Las baldosas van enteras: redondea hacia arriba a {n}","a.tiles":"{n} baldosas",
  "s.gate":"Quita la puerta: {P} − {x} = {F} m","s.win":"Ventanas: 2 × {x}² = {W} m²",
  "q2":"Un patio de juegos rectangular mide {l} m de largo y {w} m de ancho. Halla su área y su perímetro.",
  "q3":"Un cantero triangular tiene una base de {b} m y una altura de {h} m. ¿Cuál es su área?",
  "s3":"Es la mitad del rectángulo {b} × {h} = {r} m²",
  "q4":"Un estanque redondo tiene {r} m de radio. Halla su área y el largo de la cerca que lo rodea (π = 22/7).",
  "c.tiles":"{n} baldosas","c.block":"□ = {m} × {m} baldosas","c.gate":"puerta","c.fence":"cerca {d} m","c.paint":"pintura {s} m²","c.small":"chica","c.large":"grande","c.win":"ventana",
  "ex.leaf":"🍃 Hoja en papel cuadriculado: contar cuadrados",
  "ex.para":"🌾 Campo en paralelogramo: cortar y deslizar",
  "ex.trap":"🌊 Sección de un canal: trapecio",
  "ex.split":"🏠 Terreno con forma de casa: dividir en piezas",
  "leaf.la":"largo",
  "leaf.lb":"ancho",
  "leaf.lx":"lado del cuadrado",
  "para.la":"base",
  "para.lb":"altura",
  "para.lx":"desplazamiento",
  "trap.la":"lado inferior",
  "trap.lb":"altura",
  "trap.lx":"ancho del talud",
  "split.la":"ancho",
  "split.lb":"altura de la pared",
  "split.lx":"altura del techo",
  "v.cells":"cuadrados enteros + medios o más",
  "v.est":"área estimada",
  "v.true":"área real",
  "c.full":"enteros: {n}",
  "c.half":"medio o más: {n}",
  "c.top":"arriba",
  "c.roof":"techo",
  "c.rh":"rombo",
  "t1.leaf":"Cuenta {f} cuadrados enteros y {hf} cubiertos en la mitad o más: unos {e} cm² (área real ≈ {r} cm²).",
  "t2.leaf":"Con cuadrados más pequeños la estimación mejora: así se mide cualquier área irregular.",
  "t1.para":"Corta el triángulo de un extremo y deslízalo al otro: el paralelogramo se vuelve un rectángulo de {a} m × {h} m, así que A = base × altura = {A} m².",
  "t2.para":"La altura es la distancia perpendicular entre los lados paralelos, no el lado inclinado.",
  "t1.trap":"Lados paralelos {a} m y {t} m, altura {h} m: A = ½ × (suma de los lados paralelos) × altura = {A} m².",
  "t2.trap":"Dos copias de un trapecio forman un paralelogramo de base (a + b): por eso aparece ½. Un rombo son dos triángulos sobre una diagonal: A = ½ × d₁ × d₂.",
  "t1.split":"Divide el terreno por la línea punteada: rectángulo {R} m² + triángulo {T} m² = {A} m².",
  "t2.split":"Todo polígono se puede dividir en triángulos (y rectángulos); suma sus áreas.",
  "t5":"Todas las fórmulas de área salen del rectángulo: paralelogramo = base × altura, triángulo = la mitad, trapecio = media de los lados paralelos × altura.",
  "q1.leaf":"En la pizarra: una hoja cubre {f} cuadrados enteros y {h} en la mitad o más. Cada cuadrado mide {c} cm². Estima su área.",
  "s.leaf":"Cuenta los cuadrados enteros y los cubiertos en la mitad o más; ignora el resto",
  "q1.para":"En la pizarra: un paralelogramo tiene base {a} m y altura {h} m. Halla su área.",
  "q1.trap":"En la pizarra: un trapecio tiene lados paralelos {a} m y {t} m y altura {h} m. Halla su área.",
  "q1.split":"En la pizarra: un terreno con forma de casa es un rectángulo de {a} m × {h} m con un techo triangular de {x} m de altura. Halla su área.",
  "q5":"Un paralelogramo tiene base {b} m y altura {h} m. Halla su área.",
  "s5":"Corta y desliza: se vuelve un rectángulo",
  "q6":"Un trapecio tiene lados paralelos {a} m y {b} m y altura {h} m. Halla su área.",
  "q7":"Un rombo tiene diagonales de {p} cm y {q} cm. Halla su área."
 },
 hi:{
  "sw.lf0":"लगभग {a} cm लंबी और {b} cm चौड़ी एक पत्ती वर्गांकित कागज़ पर रखी है। हर छोटा वर्ग {x} cm भुजा का है, इसलिए वह {c} cm² (वर्ग सेंटीमीटर) ढकता है।","sw.lf1":"पत्ती का किनारा घुमावदार है, इसलिए कोई सरल नियम नहीं लगता। इसके बजाय हम <b>वर्ग गिनते हैं</b>: पूरे वर्ग गिनो, और जो वर्ग आधा या उससे ज़्यादा ढका हो उसे भी पूरा गिनो। छोटे टुकड़े छोड़ दो।","sw.lf2":"यहाँ {n} पूरे वर्ग हैं और {h} वर्ग आधे या ज़्यादा ढके हैं: {n} + {h} = {t} वर्ग।","sw.lf3":"{t} × {c} {eq} <b>{e} cm²</b>। असली क्षेत्रफल लगभग {x} cm² है, इसलिए यह गिनती एक अच्छा <b>अनुमान</b> (सोच-समझकर लगाया अंदाज़ा) है।","sw.lfTry":"करके देखो: वर्ग की भुजा छोटी करो। जाली बारीक होती है और अनुमान असली क्षेत्रफल के पास आता है।","sw.pa0":"एक खेत तिरछा आयत है (<b>समांतर चतुर्भुज</b>: समांतर भुजाओं के दो जोड़े)। इसका आधार {a} m है और ऊँचाई (ऊपर और नीचे के बीच की सीधी खड़ी दूरी) {b} m है।","sw.pa1":"एक सिरे से त्रिभुज काटो और उसे दूसरे सिरे पर खिसका दो। कुछ भी कम नहीं होता, और खेत एक <b>आयत</b> बन जाता है।","sw.pa2":"इसलिए क्षेत्रफल = आधार × ऊँचाई = {a} × {b} {eq} <b>{A} m² (वर्ग मीटर: 1 m भुजा वाले वर्ग)</b>।","sw.pa3":"सीधी खड़ी ऊँचाई लो, तिरछी भुजा नहीं (वह लंबी है: लगभग {s} m)।","sw.paTry":"करके देखो: तिरछापन वाला स्लाइडर खिसकाओ। खेत और झुकता है, पर क्षेत्रफल वही रहता है।","sw.tr0":"एक नहर का खंड ढलान वाला है (उसे आर-पार काटने पर दिखने वाला आकार)। यह एक <b>समलंब</b> है: तल {a} m है, ऊपरी किनारा {t} m है, और दोनों के बीच की दूरी {b} m है।","sw.tr1":"समलंब में अलग-अलग लंबाई की दो समांतर भुजाएँ होती हैं। उनका <b>औसत</b> लो (जोड़कर आधा करो), फिर उसे उतनी चौड़ाई का आयत मान लो।","sw.tr2":"औसत: ({a} + {t}) ÷ 2 {eq} {av} m।","sw.tr3":"क्षेत्रफल = {av} × {b} {eq} <b>{A} m² (वर्ग मीटर: 1 m भुजा वाले वर्ग)</b>।","sw.trTry":"करके देखो: ढलान वाला स्लाइडर खिसकाओ। ऊपरी किनारा बदलता है, और क्षेत्रफल भी।","sw.sp0":"एक भूखंड घर के आकार का है: {a} m चौड़ा और {b} m ऊँचा आयत, और उसके ऊपर {x} m ऊँची त्रिभुजाकार \"छत\"।","sw.sp1":"अटपटे आकार को बिंदुदार रेखा के साथ सरल टुकड़ों में <b>बाँटो</b>, हर टुकड़े का क्षेत्रफल निकालो, फिर जोड़ो।","sw.sp2":"आयत: {a} × {b} {e1} {R} m²। त्रिभुज: {a} × {x} का आधा {e2} {T} m² (त्रिभुज अपने चारों ओर के आयत का आधा होता है)।","sw.sp3":"कुल: {R} + {T} {eq} <b>{A} m² (वर्ग मीटर: 1 m भुजा वाले वर्ग)</b>।","sw.spTry":"करके देखो: छत वाला स्लाइडर ऊपर करो। सिर्फ़ त्रिभुज वाला हिस्सा बढ़ता है।","sw.fl0":"एक कक्षा का फ़र्श {a} m लंबा और {b} m चौड़ा है। हम इसे {x} m भुजा वाली वर्गाकार टाइलों से ढकते हैं।","sw.fl1":"<b>क्षेत्रफल</b> का अर्थ है किसी सपाट आकार को कितने वर्ग ढकते हैं। आयत के लिए: लंबाई × चौड़ाई।","sw.fl2":"फ़र्श: {a} × {b} {e1} {A} m² (वर्ग मीटर: 1 m भुजा वाले वर्ग)। एक टाइल: {x} × {x} {e2} {T} m²।","sw.fl3":"टाइलें: {A} ÷ {T} {eq} {n}।","sw.fl3x":"यानी ठीक <b>{t} टाइलें</b>।","sw.fl3u":"टाइलें पूरी आती हैं, इसलिए <b>ऊपर</b> की ओर पूर्णांक बनाओ: <b>{t} टाइलें</b> (कुछ काटनी पड़ेंगी)।","sw.flTry":"करके देखो: टाइल की भुजा दोगुनी करो। लगभग एक-चौथाई टाइलें ही लगेंगी।","sw.ga0":"एक बगीचा {a} m लंबा और {b} m चौड़ा है। हम इसके चारों ओर बाड़ लगाते हैं, पर {g} m चौड़ा एक फाटक छोड़ते हैं।","sw.ga1":"<b>परिमाप</b> किनारे के चारों ओर पूरी दूरी है। यह m में लंबाई है, m² नहीं।","sw.ga2":"चारों ओर चलो: {a} + {b} + {a} + {b} {eq} {P} m।","sw.ga3":"फाटक छोड़ दो: {P} − {g} {eq} <b>{F} m</b> बाड़ खरीदनी है।","sw.ga3x":"(फाटक भुजा से चौड़ा नहीं हो सकता, इसलिए वह {a} m पर रुक जाता है।)","sw.gaTry":"करके देखो: बगीचे को लंबा और पतला बनाओ। बाड़ लंबी रह सकती है जबकि अंदर का क्षेत्रफल घटता है।","sw.pz0":"दो गोल पिज़्ज़ा: एक छोटा जिसकी चौड़ाई {a} cm है और एक बड़ा जिसकी चौड़ाई {b} cm है।","sw.pz1":"वृत्त का क्षेत्रफल π × त्रिज्या × त्रिज्या है। π (पाई) लगभग 3.14 है, और त्रिज्या पूरी चौड़ाई का आधा है।","sw.pz2":"छोटा: त्रिज्या {ra} cm, इसलिए 3.14 × {ra} × {ra} ≈ {Aa} cm²। बड़ा: त्रिज्या {rb} cm, इसलिए ≈ {Ab} cm²।","sw.pz3":"{Ab} ÷ {Aa} ≈ <b>{k}</b>।","sw.pzSame":"दोनों एक ही माप के हैं, इसलिए पिज़्ज़ा भी उतना ही।","sw.pzLess":"यहाँ \"बड़ा\" पिज़्ज़ा असल में छोटा वाला है, इसलिए उसमें \"छोटे\" से कम पिज़्ज़ा है।","sw.pzMore":"बड़ा वाला {w} गुना चौड़ा है पर उसमें {k} गुना पिज़्ज़ा है, क्योंकि क्षेत्रफल चौड़ाई × चौड़ाई के साथ बढ़ता है।","sw.pzTry":"करके देखो: बड़े पिज़्ज़ा को छोटे से दोगुना चौड़ा करो। उसमें 4 गुना पिज़्ज़ा आता है।","sw.wa0":"एक दीवार {a} m चौड़ी और {b} m ऊँची है। इसमें 2 वर्गाकार खिड़कियाँ हैं, हर एक की भुजा {x} m है। हम सिर्फ़ दीवार रंगते हैं, काँच नहीं।","sw.wa1":"रंगने वाला क्षेत्रफल निकालने के लिए पूरी दीवार लो और छोड़े जाने वाले हिस्से <b>घटाओ</b>।","sw.wa2":"दीवार: {a} × {b} {e1} {A} m²। खिड़कियाँ: 2 × {x} × {x} {e2} {Wn} m²।","sw.wa3":"रंग: {A} − {Wn} {eq} <b>{S} m²</b>। एक लीटर एक परत में लगभग 10 m² ढकता है, इसलिए 2 परतों के लिए लगभग {L} लीटर चाहिए।","sw.wa3x":"(इस दीवार पर खिड़कियाँ एक हद तक ही बड़ी हो सकती हैं, इसलिए बोर्ड उन्हें {x} m कर देता है।)","sw.waTry":"करके देखो: खिड़कियाँ बड़ी करो। रंगने वाला क्षेत्रफल घटता है।",
  "name":"क्षेत्रफल और परिमाप",
  "fsub":"त्रिभुज: A = ½ × आधार × ऊँचाई;  वृत्त: A = πr², परिधि = 2πr",
  "idea":"क्षेत्रफल बताता है कि किसी आकृति को कितने इकाई वर्ग ढकते हैं; परिमाप उसकी सीमा की लंबाई है।",
  "p.a":"a: लंबाई या व्यास","p.b":"b: चौड़ाई या दूसरा व्यास","p.x":"x: टाइल, गेट, खिड़की या किनारा",
  "ex.floor":"🧱 कक्षा के फ़र्श पर टाइलें","ex.garden":"🌻 बगीचे की बाड़","ex.pizza":"🍕 पिज़्ज़ा के आकार","ex.wall":"🎨 खिड़कियों वाली दीवार की पुताई",
  "floor.la":"लंबाई","floor.lb":"चौड़ाई","floor.lx":"टाइल की भुजा",
  "garden.la":"लंबाई","garden.lb":"चौड़ाई","garden.lx":"गेट की चौड़ाई",
  "pizza.la":"छोटे पिज़्ज़ा का व्यास","pizza.lb":"बड़े पिज़्ज़ा का व्यास","pizza.lx":"किनारे की चौड़ाई",
  "wall.la":"दीवार की चौड़ाई","wall.lb":"दीवार की ऊँचाई","wall.lx":"खिड़की की भुजा",
  "v.area":"क्षेत्रफल A","v.tile":"एक टाइल","v.tiles":"आवश्यक टाइलें","v.per":"परिमाप P","v.fence":"ख़रीदनी वाली बाड़","v.small":"छोटे पिज़्ज़ा का क्षेत्रफल","v.large":"बड़े पिज़्ज़ा का क्षेत्रफल","v.ratio":"बड़ा ÷ छोटा","v.crust":"किनारे का हिस्सा (बड़ा)","v.win":"2 खिड़कियाँ","v.paint":"पेंट होने वाला क्षेत्रफल","v.litre":"2 परतों के लिए पेंट",
  "t1.floor":"फ़र्श: {a} m × {b} m = {A} m²। एक टाइल: {x} × {x} = {T} m², इसलिए {A} ÷ {T} = {n} → {N} टाइलें।",
  "t1.garden":"बगीचे के चारों ओर चलिए: {a} + {b} + {a} + {b} = {P} m। गेट के लिए {x} m छोड़िए: {F} m बाड़ ख़रीदिए।",
  "t1.pizza":"छोटा पिज़्ज़ा: π × {ra}² ≈ {Aa} cm²। बड़ा पिज़्ज़ा: π × {rb}² ≈ {Ab} cm²।",
  "t1.wall":"दीवार: {a} × {b} = {A} m²। दो खिड़कियाँ: 2 × {x}² = {Wn} m²। पेंट: {A} − {Wn} = {S} m²।",
  "t2.floor":"क्षेत्रफल वर्ग मीटर में होता है क्योंकि यह वर्ग गिनता है: इस फ़र्श पर 1 m × 1 m के {A} वर्ग आते हैं।",
  "t2.garden":"परिमाप एक लंबाई (m) है; क्षेत्रफल m² में होता है। यह बगीचा {A} m² का है, पर यही {P} m बाड़ एक वर्ग के चारों ओर लगे तो {Q} m² घेरेगी।",
  "t2.pizza":"व्यास {k} गुना बड़ा है, पर क्षेत्रफल {k}² = {k2} गुना बड़ा है: क्षेत्रफल त्रिज्या के वर्ग के साथ बढ़ता है।",
  "t2.wall":"एक लीटर पेंट एक परत में लगभग 10 m² ढकता है, इसलिए {S} m² पर 2 परतों के लिए लगभग {L} लीटर चाहिए।",
  "t3.floor":"पूछिए: यदि टाइल की भुजा दोगुनी होकर {x2} m हो जाए, तो कितनी टाइलें लगेंगी? (लगभग एक-चौथाई: {q}।)",
  "t3.garden":"पूछिए: उतनी ही बाड़ से कौन अधिक जगह घेरेगा: लंबा-पतला बगीचा या वर्गाकार? (वर्गाकार।)",
  "t3.pizza":"पूछिए: दो छोटे पिज़्ज़ा या एक बड़ा? दो छोटे = {two} cm², एक बड़ा = {Ab} cm²।",
  "t3.wall":"पूछिए: पेंट ख़रीदने से पहले हम खिड़कियों का क्षेत्रफल क्यों घटाते हैं? दीवार पर और क्या पेंट नहीं होता?",
  "t4":"त्रिभुज अपने चारों ओर के आयत का आधा होता है: A = ½ × आधार × ऊँचाई। वृत्त: A = πr², जहाँ π ≈ 3.14 या 22/7।",
  "q1.floor":"बोर्ड पर: {a} m × {b} m के फ़र्श को {x} m भुजा वाली वर्गाकार टाइलों से ढकना है। कितनी टाइलें लगेंगी?",
  "q1.garden":"बोर्ड पर: {a} m × {b} m के बगीचे पर {x} m चौड़ा गेट छोड़कर बाड़ लगानी है। कितनी बाड़ चाहिए?",
  "q1.pizza":"बोर्ड पर: {da} cm और {db} cm व्यास वाले पिज़्ज़ा। बड़ा पिज़्ज़ा छोटे का कितना गुना है?",
  "q1.wall":"बोर्ड पर: {a} m चौड़ी और {b} m ऊँची दीवार में {x} m भुजा वाली 2 वर्गाकार खिड़कियाँ हैं। कितना क्षेत्रफल पेंट होगा?",
  "s.round":"टाइलें पूरी ही आती हैं: ऊपर की ओर {n} तक पूर्णांकित कीजिए","a.tiles":"{n} टाइलें",
  "s.gate":"गेट घटाइए: {P} − {x} = {F} m","s.win":"खिड़कियाँ: 2 × {x}² = {W} m²",
  "q2":"एक आयताकार खेल का मैदान {l} m लंबा और {w} m चौड़ा है। इसका क्षेत्रफल और परिमाप ज्ञात कीजिए।",
  "q3":"एक त्रिभुजाकार क्यारी का आधार {b} m और ऊँचाई {h} m है। इसका क्षेत्रफल क्या है?",
  "s3":"यह आयत {b} × {h} = {r} m² का आधा है",
  "q4":"एक गोल तालाब की त्रिज्या {r} m है। इसका क्षेत्रफल और इसके चारों ओर की बाड़ की लंबाई ज्ञात कीजिए (π = 22/7)।",
  "c.tiles":"{n} टाइलें","c.block":"□ = {m} × {m} टाइलें","c.gate":"गेट","c.fence":"बाड़ {d} m","c.paint":"पेंट {s} m²","c.small":"छोटा","c.large":"बड़ा","c.win":"खिड़की",
  "ex.leaf":"🍃 वर्गांकित कागज़ पर पत्ती: वर्ग गिनिए",
  "ex.para":"🌾 समांतर चतुर्भुज खेत: काटिए और खिसकाइए",
  "ex.trap":"🌊 नहर का खंड: समलंब",
  "ex.split":"🏠 घर के आकार का भूखंड: टुकड़ों में बाँटिए",
  "leaf.la":"लंबाई",
  "leaf.lb":"चौड़ाई",
  "leaf.lx":"वर्ग की भुजा",
  "para.la":"आधार",
  "para.lb":"ऊँचाई",
  "para.lx":"तिरछा खिसकाव",
  "trap.la":"निचली भुजा",
  "trap.lb":"ऊँचाई",
  "trap.lx":"ढलान की चौड़ाई",
  "split.la":"चौड़ाई",
  "split.lb":"दीवार की ऊँचाई",
  "split.lx":"छत की ऊँचाई",
  "v.cells":"पूरे + आधे या अधिक वर्ग",
  "v.est":"अनुमानित क्षेत्रफल",
  "v.true":"वास्तविक क्षेत्रफल",
  "c.full":"पूरे वर्ग: {n}",
  "c.half":"आधे या अधिक: {n}",
  "c.top":"ऊपर",
  "c.roof":"छत",
  "c.rh":"समचतुर्भुज",
  "t1.leaf":"{f} पूरे वर्ग और {hf} आधे या अधिक ढके वर्ग गिनिए: लगभग {e} cm² (वास्तविक ≈ {r} cm²)।",
  "t2.leaf":"छोटे वर्ग बेहतर अनुमान देते हैं: किसी भी अनियमित क्षेत्रफल को मापने का यही विचार है।",
  "t1.para":"एक सिरे का त्रिभुज काटकर दूसरे सिरे पर खिसकाइए: समांतर चतुर्भुज {a} m × {h} m का आयत बन जाता है, इसलिए A = आधार × ऊँचाई = {A} m²।",
  "t2.para":"ऊँचाई समांतर भुजाओं के बीच की लंब दूरी है, तिरछी भुजा नहीं।",
  "t1.trap":"समांतर भुजाएँ {a} m और {t} m, ऊँचाई {h} m: A = ½ × (समांतर भुजाओं का योग) × ऊँचाई = {A} m²।",
  "t2.trap":"समलंब की दो प्रतियाँ (a + b) आधार का समांतर चतुर्भुज बनाती हैं, इसलिए ½ आता है। समचतुर्भुज एक विकर्ण पर दो त्रिभुज है: A = ½ × d₁ × d₂।",
  "t1.split":"बिंदीदार रेखा पर बाँटिए: आयत {R} m² + त्रिभुज {T} m² = {A} m²।",
  "t2.split":"कोई भी बहुभुज त्रिभुजों (और आयतों) में बाँटा जा सकता है; उनके क्षेत्रफल जोड़िए।",
  "t5":"सभी क्षेत्रफल सूत्र आयत से आते हैं: समांतर चतुर्भुज = आधार × ऊँचाई, त्रिभुज = उसका आधा, समलंब = समांतर भुजाओं का औसत × ऊँचाई।",
  "q1.leaf":"बोर्ड पर: एक पत्ती {f} पूरे वर्ग और {h} आधे या अधिक वर्ग ढकती है। हर वर्ग {c} cm² है। क्षेत्रफल का अनुमान लगाइए।",
  "s.leaf":"पूरे और आधे या अधिक ढके वर्ग गिनिए; बाकी छोड़िए",
  "q1.para":"बोर्ड पर: समांतर चतुर्भुज का आधार {a} m और ऊँचाई {h} m है। क्षेत्रफल ज्ञात कीजिए।",
  "q1.trap":"बोर्ड पर: समलंब की समांतर भुजाएँ {a} m और {t} m, ऊँचाई {h} m है। क्षेत्रफल ज्ञात कीजिए।",
  "q1.split":"बोर्ड पर: घर के आकार का भूखंड {a} m × {h} m का आयत है जिस पर {x} m ऊँचा त्रिभुजाकार हिस्सा है। क्षेत्रफल ज्ञात कीजिए।",
  "q5":"समांतर चतुर्भुज का आधार {b} m और ऊँचाई {h} m है। क्षेत्रफल ज्ञात कीजिए।",
  "s5":"काटिए और खिसकाइए: आयत बन जाता है",
  "q6":"समलंब की समांतर भुजाएँ {a} m और {b} m और ऊँचाई {h} m है। क्षेत्रफल ज्ञात कीजिए।",
  "q7":"समचतुर्भुज के विकर्ण {p} cm और {q} cm हैं। क्षेत्रफल ज्ञात कीजिए।"
 },
 te:{
  "sw.lf0":"సుమారు {a} cm పొడవు, {b} cm వెడల్పు ఉన్న ఒక ఆకు చతురస్రాల కాగితంపై ఉంది. ప్రతి చిన్న గడి భుజం {x} cm, కాబట్టి ఒక్కో గడి కప్పేది {c} cm² (చదరపు సెంటీమీటర్లు).","sw.lf1":"ఆకు అంచు వంపుగా ఉంటుంది, కాబట్టి సులభమైన నియమం సరిపోదు. బదులుగా <b>గళ్లు లెక్కిస్తాం</b>: పూర్తి గళ్లను లెక్కించండి, సగం లేదా అంతకంటే ఎక్కువ కప్పబడిన గడిని కూడా పూర్తిగా లెక్కించండి. చిన్న ముక్కలను వదిలేయండి.","sw.lf2":"ఇక్కడ పూర్తి గళ్లు {n}, సగం లేదా ఎక్కువ కప్పబడినవి {h}: {n} + {h} = {t} గళ్లు.","sw.lf3":"{t} × {c} {eq} <b>{e} cm²</b>. అసలు వైశాల్యం సుమారు {x} cm², కాబట్టి ఈ లెక్క మంచి <b>అంచనా</b> (జాగ్రత్తగా వేసిన ఊహ).","sw.lfTry":"ప్రయత్నించండి: గడి భుజాన్ని చిన్నది చేయండి. గళ్ల జాలీ సన్నగా అవుతుంది, అంచనా అసలు వైశాల్యానికి దగ్గరవుతుంది.","sw.pa0":"ఒక పొలం వాలిన దీర్ఘచతురస్రం (<b>సమాంతర చతుర్భుజం</b>: సమాంతర భుజాల రెండు జతలు). దాని భూమి {a} m, ఎత్తు (పై అంచు, కింది అంచు మధ్య నిలువు దూరం) {b} m.","sw.pa1":"ఒక చివర త్రిభుజాన్ని కత్తిరించి మరో చివరకు జరపండి. ఏమీ పోదు, పొలం <b>దీర్ఘచతురస్రం</b> అవుతుంది.","sw.pa2":"కాబట్టి వైశాల్యం = భూమి × ఎత్తు = {a} × {b} {eq} <b>{A} m² (చదరపు మీటర్లు: 1 m భుజం ఉన్న చతురస్రాలు)</b>.","sw.pa3":"నిలువు ఎత్తునే వాడండి, వాలు భుజాన్ని కాదు (అది పొడవైనది: సుమారు {s} m).","sw.paTry":"ప్రయత్నించండి: వాలు స్లైడర్‌ను కదిలించండి. పొలం ఇంకా వాలుతుంది, కానీ వైశాల్యం మారదు.","sw.tr0":"ఒక కాలువకు వాలు ఉన్న అడ్డుకోత ఉంది (అడ్డంగా కోస్తే కనిపించే ఆకారం). అది ఒక <b>ట్రెపీజియం</b>: అడుగు భాగం {a} m, పై అంచు {t} m, రెండింటి మధ్య దూరం {b} m.","sw.tr1":"ట్రెపీజియంలో వేర్వేరు పొడవులున్న రెండు సమాంతర భుజాలు ఉంటాయి. వాటి <b>సగటు</b> తీసుకోండి (కలిపి సగం చేయండి), తర్వాత అంత వెడల్పు ఉన్న దీర్ఘచతురస్రంలా చూడండి.","sw.tr2":"సగటు: ({a} + {t}) ÷ 2 {eq} {av} m.","sw.tr3":"వైశాల్యం = {av} × {b} {eq} <b>{A} m² (చదరపు మీటర్లు: 1 m భుజం ఉన్న చతురస్రాలు)</b>.","sw.trTry":"ప్రయత్నించండి: వాలు స్లైడర్‌ను కదిలించండి. పై అంచు మారుతుంది, వైశాల్యం కూడా మారుతుంది.","sw.sp0":"ఒక స్థలం ఇంటి ఆకారంలో ఉంది: {a} m వెడల్పు, {b} m ఎత్తు ఉన్న దీర్ఘచతురస్రం, దానిపై {x} m ఎత్తు ఉన్న త్రిభుజాకార \"పైకప్పు\".","sw.sp1":"వింత ఆకారాన్ని చుక్కల గీత వెంట సులభమైన ముక్కలుగా <b>విభజించండి</b>, ప్రతి ముక్క వైశాల్యం కనుగొని, కలపండి.","sw.sp2":"దీర్ఘచతురస్రం: {a} × {b} {e1} {R} m². త్రిభుజం: {a} × {x} లో సగం {e2} {T} m² (త్రిభుజం తన చుట్టూ ఉన్న దీర్ఘచతురస్రంలో సగం).","sw.sp3":"మొత్తం: {R} + {T} {eq} <b>{A} m² (చదరపు మీటర్లు: 1 m భుజం ఉన్న చతురస్రాలు)</b>.","sw.spTry":"ప్రయత్నించండి: పైకప్పు స్లైడర్‌ను పెంచండి. త్రిభుజం భాగం మాత్రమే పెరుగుతుంది.","sw.fl0":"ఒక తరగతి గది నేల పొడవు {a} m, వెడల్పు {b} m. దాన్ని భుజం {x} m ఉన్న చతురస్ర టైల్స్‌తో కప్పుతాం.","sw.fl1":"<b>వైశాల్యం</b> అంటే ఒక చదునైన ఆకారాన్ని ఎన్ని చతురస్రాలు కప్పుతాయో అది. దీర్ఘచతురస్రానికి: పొడవు × వెడల్పు.","sw.fl2":"నేల: {a} × {b} {e1} {A} m² (చదరపు మీటర్లు: 1 m భుజం ఉన్న చతురస్రాలు). ఒక టైల్: {x} × {x} {e2} {T} m².","sw.fl3":"టైల్స్: {A} ÷ {T} {eq} {n}.","sw.fl3x":"అంటే సరిగ్గా <b>{t} టైల్స్</b>.","sw.fl3u":"టైల్స్ పూర్తిగానే వస్తాయి, కాబట్టి <b>పైకి</b> పూర్ణాంకం చేయండి: <b>{t} టైల్స్</b> (కొన్నింటిని కోయాలి).","sw.flTry":"ప్రయత్నించండి: టైల్ భుజాన్ని రెట్టింపు చేయండి. సుమారు నాలుగో వంతు టైల్స్ చాలు.","sw.ga0":"ఒక తోట పొడవు {a} m, వెడల్పు {b} m. దాని చుట్టూ కంచె వేస్తాం, కానీ {g} m వెడల్పు ఉన్న గేటు వదులుతాం.","sw.ga1":"<b>చుట్టుకొలత</b> అంటే అంచు చుట్టూ మొత్తం దూరం. ఇది m లో పొడవు, m² కాదు.","sw.ga2":"చుట్టూ నడవండి: {a} + {b} + {a} + {b} {eq} {P} m.","sw.ga3":"గేటును వదిలేయండి: {P} − {g} {eq} <b>{F} m</b> కంచె కొనాలి.","sw.ga3x":"(గేటు భుజం కంటే వెడల్పుగా ఉండలేదు, కాబట్టి అది {a} m దగ్గర ఆగుతుంది.)","sw.gaTry":"ప్రయత్నించండి: తోటను పొడవుగా, సన్నగా చేయండి. కంచె పొడవుగానే ఉండొచ్చు, లోపలి వైశాల్యం మాత్రం తగ్గుతుంది.","sw.pz0":"రెండు గుండ్రటి పిజ్జాలు: చిన్నదాని వెడల్పు {a} cm, పెద్దదాని వెడల్పు {b} cm.","sw.pz1":"వృత్త వైశాల్యం π × వ్యాసార్థం × వ్యాసార్థం. π (పై) సుమారు 3.14, వ్యాసార్థం అంటే వెడల్పులో సగం.","sw.pz2":"చిన్నది: వ్యాసార్థం {ra} cm, కాబట్టి 3.14 × {ra} × {ra} ≈ {Aa} cm². పెద్దది: వ్యాసార్థం {rb} cm, కాబట్టి ≈ {Ab} cm².","sw.pz3":"{Ab} ÷ {Aa} ≈ <b>{k}</b>.","sw.pzSame":"రెండూ ఒకే పరిమాణం, కాబట్టి పిజ్జా కూడా అంతే.","sw.pzLess":"ఇక్కడ \"పెద్ద\" పిజ్జా నిజానికి చిన్నది, కాబట్టి దానిలో \"చిన్న\" దాని కంటే తక్కువ పిజ్జా ఉంది.","sw.pzMore":"పెద్దది {w} రెట్లు వెడల్పు, కానీ పిజ్జా {k} రెట్లు, ఎందుకంటే వైశాల్యం వెడల్పు × వెడల్పుతో పెరుగుతుంది.","sw.pzTry":"ప్రయత్నించండి: పెద్ద పిజ్జాను చిన్నదాని కంటే రెట్టింపు వెడల్పు చేయండి. దానిలో 4 రెట్లు పిజ్జా ఉంటుంది.","sw.wa0":"ఒక గోడ వెడల్పు {a} m, ఎత్తు {b} m. దానికి 2 చతురస్ర కిటికీలు ఉన్నాయి, ఒక్కోదాని భుజం {x} m. గోడకు మాత్రమే రంగు వేస్తాం, అద్దానికి కాదు.","sw.wa1":"రంగు వేయాల్సిన వైశాల్యం కనుగొనడానికి మొత్తం గోడను తీసుకుని, వదిలేసే భాగాలను <b>తీసివేయండి</b>.","sw.wa2":"గోడ: {a} × {b} {e1} {A} m². కిటికీలు: 2 × {x} × {x} {e2} {Wn} m².","sw.wa3":"రంగు: {A} − {Wn} {eq} <b>{S} m²</b>. ఒక లీటరు ఒక పూతకు సుమారు 10 m² కప్పుతుంది, కాబట్టి 2 పూతలకు సుమారు {L} లీటర్లు కావాలి.","sw.wa3x":"(ఈ గోడపై కిటికీలు కొంత వరకే పెద్దవి కాగలవు, కాబట్టి బోర్డు వాటిని {x} m కి తగ్గిస్తుంది.)","sw.waTry":"ప్రయత్నించండి: కిటికీలను పెద్దవి చేయండి. రంగు వేసే వైశాల్యం తగ్గుతుంది.",
  "name":"వైశాల్యం, చుట్టుకొలత",
  "fsub":"త్రిభుజం: A = ½ × భూమి × ఎత్తు;  వృత్తం: A = πr², పరిధి = 2πr",
  "idea":"ఒక ఆకారాన్ని కప్పే ప్రమాణ చతురస్రాల సంఖ్యే వైశాల్యం; దాని అంచు పొడవే చుట్టుకొలత.",
  "p.a":"a: పొడవు లేదా వ్యాసం","p.b":"b: వెడల్పు లేదా రెండో వ్యాసం","p.x":"x: టైల్, గేటు, కిటికీ లేదా అంచు",
  "ex.floor":"🧱 తరగతి గది నేలకు టైల్స్","ex.garden":"🌻 తోటకు కంచె","ex.pizza":"🍕 పిజ్జా పరిమాణాలు","ex.wall":"🎨 కిటికీలున్న గోడకు రంగు",
  "floor.la":"పొడవు","floor.lb":"వెడల్పు","floor.lx":"టైల్ భుజం",
  "garden.la":"పొడవు","garden.lb":"వెడల్పు","garden.lx":"గేటు వెడల్పు",
  "pizza.la":"చిన్న పిజ్జా వ్యాసం","pizza.lb":"పెద్ద పిజ్జా వ్యాసం","pizza.lx":"అంచు వెడల్పు",
  "wall.la":"గోడ వెడల్పు","wall.lb":"గోడ ఎత్తు","wall.lx":"కిటికీ భుజం",
  "v.area":"వైశాల్యం A","v.tile":"ఒక టైల్","v.tiles":"కావలసిన టైల్స్","v.per":"చుట్టుకొలత P","v.fence":"కొనాల్సిన కంచె","v.small":"చిన్న పిజ్జా వైశాల్యం","v.large":"పెద్ద పిజ్జా వైశాల్యం","v.ratio":"పెద్దది ÷ చిన్నది","v.crust":"అంచు భాగం (పెద్దది)","v.win":"2 కిటికీలు","v.paint":"రంగు వేయాల్సిన వైశాల్యం","v.litre":"2 పూతలకు రంగు",
  "t1.floor":"నేల: {a} m × {b} m = {A} m². ఒక టైల్: {x} × {x} = {T} m², కాబట్టి {A} ÷ {T} = {n} → {N} టైల్స్.",
  "t1.garden":"తోట చుట్టూ నడవండి: {a} + {b} + {a} + {b} = {P} m. గేటుకు {x} m వదలండి: {F} m కంచె కొనండి.",
  "t1.pizza":"చిన్న పిజ్జా: π × {ra}² ≈ {Aa} cm². పెద్ద పిజ్జా: π × {rb}² ≈ {Ab} cm².",
  "t1.wall":"గోడ: {a} × {b} = {A} m². రెండు కిటికీలు: 2 × {x}² = {Wn} m². రంగు: {A} − {Wn} = {S} m².",
  "t2.floor":"వైశాల్యం చతురస్రాలను లెక్కిస్తుంది కాబట్టి చదరపు మీటర్లలో ఉంటుంది: ఈ నేలపై 1 m × 1 m చతురస్రాలు {A} పడతాయి.",
  "t2.garden":"చుట్టుకొలత ఒక పొడవు (m); వైశాల్యం m²లో ఉంటుంది. ఈ తోట {A} m², కానీ అదే {P} m కంచెను చతురస్రంగా వేస్తే {Q} m² వస్తుంది.",
  "t2.pizza":"వ్యాసం {k} రెట్లు పెద్దది, కానీ వైశాల్యం {k}² = {k2} రెట్లు పెద్దది: వైశాల్యం వ్యాసార్ధం వర్గంతో పెరుగుతుంది.",
  "t2.wall":"ఒక లీటరు రంగు ఒక పూతకు సుమారు 10 m² కప్పుతుంది, కాబట్టి {S} m²కు 2 పూతలకు సుమారు {L} లీటర్లు కావాలి.",
  "t3.floor":"అడగండి: టైల్ భుజం రెట్టింపై {x2} m అయితే ఎన్ని టైల్స్ కావాలి? (సుమారు నాలుగో వంతు: {q}.)",
  "t3.garden":"అడగండి: అదే కంచెతో ఏది ఎక్కువ చోటు ఇస్తుంది: పొడవాటి సన్నని తోటా, చతురస్ర తోటా? (చతురస్రం.)",
  "t3.pizza":"అడగండి: రెండు చిన్న పిజ్జాలా, ఒక పెద్దదా? రెండు చిన్నవి = {two} cm², ఒక పెద్దది = {Ab} cm².",
  "t3.wall":"అడగండి: రంగు కొనే ముందు కిటికీల వైశాల్యాన్ని ఎందుకు తీసివేస్తాం? గోడపై ఇంకా వేటికి రంగు వేయరు?",
  "t4":"త్రిభుజం దాని చుట్టూ ఉన్న దీర్ఘచతురస్రంలో సగం: A = ½ × భూమి × ఎత్తు. వృత్తం: A = πr², π ≈ 3.14 లేదా 22/7.",
  "q1.floor":"బోర్డుపై: {a} m × {b} m నేలను {x} m భుజం గల చతురస్ర టైల్స్‌తో కప్పాలి. ఎన్ని టైల్స్ కావాలి?",
  "q1.garden":"బోర్డుపై: {a} m × {b} m తోటకు {x} m వెడల్పు గేటు వదిలి కంచె వేయాలి. ఎంత కంచె కావాలి?",
  "q1.pizza":"బోర్డుపై: {da} cm, {db} cm వ్యాసం గల పిజ్జాలు. పెద్ద పిజ్జా చిన్నదానికి ఎన్ని రెట్లు?",
  "q1.wall":"బోర్డుపై: {a} m వెడల్పు, {b} m ఎత్తు గల గోడలో {x} m భుజం గల 2 చతురస్ర కిటికీలు ఉన్నాయి. ఎంత వైశాల్యానికి రంగు వేయాలి?",
  "s.round":"టైల్స్ పూర్తిగానే వస్తాయి: {n}కు పెంచి పూర్ణాంకం చేయండి","a.tiles":"{n} టైల్స్",
  "s.gate":"గేటును తీసివేయండి: {P} − {x} = {F} m","s.win":"కిటికీలు: 2 × {x}² = {W} m²",
  "q2":"ఒక దీర్ఘచతురస్ర ఆట స్థలం పొడవు {l} m, వెడల్పు {w} m. దాని వైశాల్యం, చుట్టుకొలత కనుగొనండి.",
  "q3":"ఒక త్రిభుజాకార పూలమడి భూమి {b} m, ఎత్తు {h} m. దాని వైశాల్యం ఎంత?",
  "s3":"ఇది {b} × {h} = {r} m² దీర్ఘచతురస్రంలో సగం",
  "q4":"ఒక గుండ్రని చెరువు వ్యాసార్ధం {r} m. దాని వైశాల్యం, దాని చుట్టూ కంచె పొడవు కనుగొనండి (π = 22/7).",
  "c.tiles":"{n} టైల్స్","c.block":"□ = {m} × {m} టైల్స్","c.gate":"గేటు","c.fence":"కంచె {d} m","c.paint":"రంగు {s} m²","c.small":"చిన్నది","c.large":"పెద్దది","c.win":"కిటికీ",
  "ex.leaf":"🍃 చతురస్రాల కాగితంపై ఆకు: గళ్లు లెక్కించండి",
  "ex.para":"🌾 సమాంతర చతుర్భుజ పొలం: కత్తిరించి జరపండి",
  "ex.trap":"🌊 కాలువ ఖండం: ట్రెపీజియం",
  "ex.split":"🏠 ఇంటి ఆకారపు స్థలం: ముక్కలుగా విభజించండి",
  "leaf.la":"పొడవు",
  "leaf.lb":"వెడల్పు",
  "leaf.lx":"గడి భుజం",
  "para.la":"భూమి",
  "para.lb":"ఎత్తు",
  "para.lx":"వాలు జరుగుడు",
  "trap.la":"కింది భుజం",
  "trap.lb":"ఎత్తు",
  "trap.lx":"వాలు వెడల్పు",
  "split.la":"వెడల్పు",
  "split.lb":"గోడ ఎత్తు",
  "split.lx":"పైకప్పు ఎత్తు",
  "v.cells":"పూర్తి + సగం లేదా ఎక్కువ గళ్లు",
  "v.est":"అంచనా వైశాల్యం",
  "v.true":"అసలు వైశాల్యం",
  "c.full":"పూర్తి గళ్లు: {n}",
  "c.half":"సగం లేదా ఎక్కువ: {n}",
  "c.top":"పైన",
  "c.roof":"పైకప్పు",
  "c.rh":"సమచతుర్భుజం",
  "t1.leaf":"{f} పూర్తి గళ్లు, సగం లేదా ఎక్కువ కప్పిన {hf} గళ్లు లెక్కించండి: సుమారు {e} cm² (అసలు ≈ {r} cm²).",
  "t2.leaf":"చిన్న గళ్లు మంచి అంచనా ఇస్తాయి: ఏ క్రమరహిత వైశాల్యాన్నైనా కొలిచే ఆలోచన ఇదే.",
  "t1.para":"ఒక చివరి త్రిభుజాన్ని కత్తిరించి మరో చివరకు జరపండి: సమాంతర చతుర్భుజం {a} m × {h} m దీర్ఘచతురస్రం అవుతుంది, కాబట్టి A = భూమి × ఎత్తు = {A} m².",
  "t2.para":"ఎత్తు అంటే సమాంతర భుజాల మధ్య లంబ దూరం, వాలు భుజం కాదు.",
  "t1.trap":"సమాంతర భుజాలు {a} m, {t} m, ఎత్తు {h} m: A = ½ × (సమాంతర భుజాల మొత్తం) × ఎత్తు = {A} m².",
  "t2.trap":"ట్రెపీజియం రెండు ప్రతులు (a + b) భూమి గల సమాంతర చతుర్భుజం అవుతాయి, అందుకే ½. సమచతుర్భుజం ఒక కర్ణంపై రెండు త్రిభుజాలు: A = ½ × d₁ × d₂.",
  "t1.split":"చుక్కల గీత వెంట విభజించండి: దీర్ఘచతురస్రం {R} m² + త్రిభుజం {T} m² = {A} m².",
  "t2.split":"ఏ బహుభుజినైనా త్రిభుజాలుగా (దీర్ఘచతురస్రాలుగా) విభజించి వైశాల్యాలు కలపవచ్చు.",
  "t5":"అన్ని వైశాల్య సూత్రాలు దీర్ఘచతురస్రం నుండి వస్తాయి: సమాంతర చతుర్భుజం = భూమి × ఎత్తు, త్రిభుజం = దానిలో సగం, ట్రెపీజియం = సమాంతర భుజాల సగటు × ఎత్తు.",
  "q1.leaf":"బోర్డుపై: ఒక ఆకు {f} పూర్తి గళ్లు, సగం లేదా ఎక్కువ {h} గళ్లు కప్పుతుంది. ప్రతి గడి {c} cm². వైశాల్యం అంచనా వేయండి.",
  "s.leaf":"పూర్తి గళ్లు, సగం లేదా ఎక్కువ కప్పినవి లెక్కించండి; మిగతావి వదిలేయండి",
  "q1.para":"బోర్డుపై: సమాంతర చతుర్భుజం భూమి {a} m, ఎత్తు {h} m. వైశాల్యం కనుక్కోండి.",
  "q1.trap":"బోర్డుపై: ట్రెపీజియం సమాంతర భుజాలు {a} m, {t} m, ఎత్తు {h} m. వైశాల్యం కనుక్కోండి.",
  "q1.split":"బోర్డుపై: ఇంటి ఆకారపు స్థలం {a} m × {h} m దీర్ఘచతురస్రం, పైన {x} m ఎత్తు త్రిభుజం. వైశాల్యం కనుక్కోండి.",
  "q5":"సమాంతర చతుర్భుజం భూమి {b} m, ఎత్తు {h} m. వైశాల్యం కనుక్కోండి.",
  "s5":"కత్తిరించి జరపండి: దీర్ఘచతురస్రం అవుతుంది",
  "q6":"ట్రెపీజియం సమాంతర భుజాలు {a} m, {b} m, ఎత్తు {h} m. వైశాల్యం కనుక్కోండి.",
  "q7":"సమచతుర్భుజ కర్ణాలు {p} cm, {q} cm. వైశాల్యం కనుక్కోండి."
 },
 ta:{
  "sw.lf0":"சுமார் {a} cm நீளமும் {b} cm அகலமும் உள்ள ஓர் இலை சதுரக் காகிதத்தின் மேல் உள்ளது. ஒவ்வொரு சிறு சதுரத்தின் பக்கம் {x} cm, எனவே ஒவ்வொன்றும் {c} cm² (சதுர சென்டிமீட்டர்) மூடுகிறது.","sw.lf1":"இலையின் விளிம்பு வளைவாக உள்ளது, எனவே எளிய விதி பொருந்தாது. மாறாக நாம் <b>சதுரங்களை எண்ணுகிறோம்</b>: முழுச் சதுரங்களை எண்ணுங்கள், பாதி அல்லது அதற்கு மேல் மூடப்பட்ட சதுரத்தையும் முழுதாக எண்ணுங்கள். சிறு துண்டுகளை விட்டுவிடுங்கள்.","sw.lf2":"இங்கே முழுச் சதுரங்கள் {n}, பாதி அல்லது அதற்கு மேல் மூடப்பட்டவை {h}: {n} + {h} = {t} சதுரங்கள்.","sw.lf3":"{t} × {c} {eq} <b>{e} cm²</b>. உண்மையான பரப்பளவு சுமார் {x} cm², எனவே இந்த எண்ணிக்கை நல்ல <b>மதிப்பீடு</b> (கவனமான ஊகம்).","sw.lfTry":"முயன்று பாருங்கள்: சதுரத்தின் பக்கத்தைச் சிறிதாக்குங்கள். கட்டம் நுண்மையாகிறது, மதிப்பீடு உண்மையான பரப்பளவுக்கு அருகில் வருகிறது.","sw.pa0":"ஒரு வயல் சாய்ந்த செவ்வகம் (<b>இணைகரம்</b>: இணையான பக்கங்களின் இரண்டு சோடிகள்). அதன் அடிப்பக்கம் {a} m, உயரம் (மேலுக்கும் கீழுக்கும் இடையிலான செங்குத்துத் தொலைவு) {b} m.","sw.pa1":"ஒரு முனையிலிருந்து முக்கோணத்தை வெட்டி மறுமுனைக்கு நகர்த்துங்கள். எதுவும் இழக்கப்படவில்லை, வயல் ஒரு <b>செவ்வகம்</b> ஆகிறது.","sw.pa2":"எனவே பரப்பளவு = அடிப்பக்கம் × உயரம் = {a} × {b} {eq} <b>{A} m² (சதுர மீட்டர்: 1 m பக்கம் உள்ள சதுரங்கள்)</b>.","sw.pa3":"செங்குத்து உயரத்தையே பயன்படுத்துங்கள், சாய்வான பக்கத்தை அல்ல (அது நீளமானது: சுமார் {s} m).","sw.paTry":"முயன்று பாருங்கள்: சாய்வு நகர்த்தியை நகர்த்துங்கள். வயல் இன்னும் சாய்கிறது, ஆனால் பரப்பளவு மாறவில்லை.","sw.tr0":"ஒரு கால்வாய்க்குச் சாய்வான குறுக்குவெட்டு உள்ளது (குறுக்காக வெட்டினால் தெரியும் வடிவம்). அது ஒரு <b>சரிவகம்</b>: அடிப்பகுதி {a} m, மேல் விளிம்பு {t} m, இரண்டுக்கும் இடையிலான தொலைவு {b} m.","sw.tr1":"சரிவகத்துக்கு வெவ்வேறு நீளமுள்ள இரண்டு இணைப் பக்கங்கள் உள்ளன. அவற்றின் <b>சராசரியை</b> எடுங்கள் (கூட்டிப் பாதியாக்குங்கள்), பிறகு அவ்வளவு அகலமுள்ள செவ்வகமாகக் கருதுங்கள்.","sw.tr2":"சராசரி: ({a} + {t}) ÷ 2 {eq} {av} m.","sw.tr3":"பரப்பளவு = {av} × {b} {eq} <b>{A} m² (சதுர மீட்டர்: 1 m பக்கம் உள்ள சதுரங்கள்)</b>.","sw.trTry":"முயன்று பாருங்கள்: சாய்வு நகர்த்தியை நகர்த்துங்கள். மேல் விளிம்பு மாறுகிறது, பரப்பளவும் மாறுகிறது.","sw.sp0":"ஒரு நிலம் வீட்டு வடிவில் உள்ளது: {a} m அகலமும் {b} m உயரமும் உள்ள செவ்வகம், அதன் மேல் {x} m உயர முக்கோண \"கூரை\".","sw.sp1":"விசித்திரமான வடிவத்தைப் புள்ளிக்கோட்டின் வழியே எளிய துண்டுகளாகப் <b>பிரியுங்கள்</b>, ஒவ்வொன்றின் பரப்பளவையும் கண்டு, கூட்டுங்கள்.","sw.sp2":"செவ்வகம்: {a} × {b} {e1} {R} m². முக்கோணம்: {a} × {x} இல் பாதி {e2} {T} m² (முக்கோணம் தன்னைச் சுற்றியுள்ள செவ்வகத்தில் பாதி).","sw.sp3":"மொத்தம்: {R} + {T} {eq} <b>{A} m² (சதுர மீட்டர்: 1 m பக்கம் உள்ள சதுரங்கள்)</b>.","sw.spTry":"முயன்று பாருங்கள்: கூரை நகர்த்தியை உயர்த்துங்கள். முக்கோணப் பகுதி மட்டுமே வளர்கிறது.","sw.fl0":"ஒரு வகுப்பறைத் தரையின் நீளம் {a} m, அகலம் {b} m. அதைப் பக்கம் {x} m உள்ள சதுர ஓடுகளால் மூடுகிறோம்.","sw.fl1":"<b>பரப்பளவு</b> என்பது ஒரு தட்டையான வடிவத்தை எத்தனை சதுரங்கள் மூடுகின்றன என்பது. செவ்வகத்துக்கு: நீளம் × அகலம்.","sw.fl2":"தரை: {a} × {b} {e1} {A} m² (சதுர மீட்டர்: 1 m பக்கம் உள்ள சதுரங்கள்). ஓர் ஓடு: {x} × {x} {e2} {T} m².","sw.fl3":"ஓடுகள்: {A} ÷ {T} {eq} {n}.","sw.fl3x":"அதாவது சரியாக <b>{t} ஓடுகள்</b>.","sw.fl3u":"ஓடுகள் முழுதாகத்தான் வரும், எனவே <b>மேல்நோக்கி</b> முழுமையாக்குங்கள்: <b>{t} ஓடுகள்</b> (சிலவற்றை வெட்ட வேண்டும்).","sw.flTry":"முயன்று பாருங்கள்: ஓட்டின் பக்கத்தை இரட்டிப்பாக்குங்கள். சுமார் நான்கில் ஒரு பங்கு ஓடுகள் போதும்.","sw.ga0":"ஒரு தோட்டத்தின் நீளம் {a} m, அகலம் {b} m. அதைச் சுற்றி வேலி போடுகிறோம், ஆனால் {g} m அகல வாயிலை விடுகிறோம்.","sw.ga1":"<b>சுற்றளவு</b> என்பது விளிம்பைச் சுற்றியுள்ள முழுத் தொலைவு. இது m இல் நீளம், m² அல்ல.","sw.ga2":"சுற்றி நடங்கள்: {a} + {b} + {a} + {b} {eq} {P} m.","sw.ga3":"வாயிலை விட்டுவிடுங்கள்: {P} − {g} {eq} <b>{F} m</b> வேலி வாங்க வேண்டும்.","sw.ga3x":"(வாயில் பக்கத்தை விட அகலமாக இருக்க முடியாது, எனவே அது {a} m இல் நிற்கிறது.)","sw.gaTry":"முயன்று பாருங்கள்: தோட்டத்தை நீளமாகவும் ஒல்லியாகவும் ஆக்குங்கள். வேலி நீளமாகவே இருக்கலாம், ஆனால் உள்ளே உள்ள பரப்பளவு குறைகிறது.","sw.pz0":"இரண்டு வட்டமான பீட்சாக்கள்: சிறியதன் அகலம் {a} cm, பெரியதன் அகலம் {b} cm.","sw.pz1":"வட்டத்தின் பரப்பளவு π × ஆரம் × ஆரம். π (பை) சுமார் 3.14, ஆரம் என்பது அகலத்தில் பாதி.","sw.pz2":"சிறியது: ஆரம் {ra} cm, எனவே 3.14 × {ra} × {ra} ≈ {Aa} cm². பெரியது: ஆரம் {rb} cm, எனவே ≈ {Ab} cm².","sw.pz3":"{Ab} ÷ {Aa} ≈ <b>{k}</b>.","sw.pzSame":"இரண்டும் ஒரே அளவு, எனவே பீட்சாவும் அதே அளவுதான்.","sw.pzLess":"இங்கே \"பெரிய\" பீட்சா உண்மையில் சிறியது, எனவே அதில் \"சிறிய\" பீட்சாவை விடக் குறைவு.","sw.pzMore":"பெரியது {w} மடங்கு அகலம், ஆனால் பீட்சா {k} மடங்கு, ஏனெனில் பரப்பளவு அகலம் × அகலத்தோடு வளர்கிறது.","sw.pzTry":"முயன்று பாருங்கள்: பெரிய பீட்சாவைச் சிறியதை விட இரு மடங்கு அகலமாக்குங்கள். அதில் 4 மடங்கு பீட்சா இருக்கும்.","sw.wa0":"ஒரு சுவரின் அகலம் {a} m, உயரம் {b} m. அதில் 2 சதுரச் சன்னல்கள் உள்ளன, ஒவ்வொன்றின் பக்கம் {x} m. சுவருக்கு மட்டுமே வண்ணம் பூசுகிறோம், கண்ணாடிக்கு அல்ல.","sw.wa1":"வண்ணம் பூச வேண்டிய பரப்பளவைக் காண, முழுச் சுவரையும் எடுத்து, விடும் பகுதிகளைக் <b>கழியுங்கள்</b>.","sw.wa2":"சுவர்: {a} × {b} {e1} {A} m². சன்னல்கள்: 2 × {x} × {x} {e2} {Wn} m².","sw.wa3":"வண்ணம்: {A} − {Wn} {eq} <b>{S} m²</b>. ஒரு லிட்டர் ஒரு பூச்சுக்குச் சுமார் 10 m² மூடும், எனவே 2 பூச்சுகளுக்குச் சுமார் {L} லிட்டர் தேவை.","sw.wa3x":"(இந்தச் சுவரில் சன்னல்கள் ஓர் அளவுக்கு மேல் பெரிதாக முடியாது, எனவே பலகை அவற்றை {x} m ஆகக் குறைக்கிறது.)","sw.waTry":"முயன்று பாருங்கள்: சன்னல்களைப் பெரிதாக்குங்கள். வண்ணம் பூசும் பரப்பளவு குறைகிறது.",
  "name":"பரப்பளவும் சுற்றளவும்",
  "fsub":"முக்கோணம்: A = ½ × அடிப்பக்கம் × உயரம்;  வட்டம்: A = πr², சுற்றளவு = 2πr",
  "idea":"ஒரு வடிவத்தை மூடும் அலகுச் சதுரங்களின் எண்ணிக்கை பரப்பளவு; அதன் எல்லையின் நீளம் சுற்றளவு.",
  "p.a":"a: நீளம் அல்லது விட்டம்","p.b":"b: அகலம் அல்லது 2-ஆம் விட்டம்","p.x":"x: ஓடு, வாயில், சன்னல் அல்லது ஓரம்",
  "ex.floor":"🧱 வகுப்பறைத் தரைக்கு ஓடுகள்","ex.garden":"🌻 தோட்டத்துக்கு வேலி","ex.pizza":"🍕 பீட்சா அளவுகள்","ex.wall":"🎨 சன்னல்கள் உள்ள சுவருக்கு வண்ணம்",
  "floor.la":"நீளம்","floor.lb":"அகலம்","floor.lx":"ஓட்டின் பக்கம்",
  "garden.la":"நீளம்","garden.lb":"அகலம்","garden.lx":"வாயிலின் அகலம்",
  "pizza.la":"சிறிய பீட்சாவின் விட்டம்","pizza.lb":"பெரிய பீட்சாவின் விட்டம்","pizza.lx":"ஓரத்தின் அகலம்",
  "wall.la":"சுவரின் அகலம்","wall.lb":"சுவரின் உயரம்","wall.lx":"சன்னலின் பக்கம்",
  "v.area":"பரப்பளவு A","v.tile":"ஒரு ஓடு","v.tiles":"தேவையான ஓடுகள்","v.per":"சுற்றளவு P","v.fence":"வாங்க வேண்டிய வேலி","v.small":"சிறிய பீட்சாவின் பரப்பளவு","v.large":"பெரிய பீட்சாவின் பரப்பளவு","v.ratio":"பெரியது ÷ சிறியது","v.crust":"ஓரப் பங்கு (பெரியது)","v.win":"2 சன்னல்கள்","v.paint":"வண்ணம் பூசும் பரப்பளவு","v.litre":"2 பூச்சுகளுக்கு வண்ணம்",
  "t1.floor":"தரை: {a} m × {b} m = {A} m². ஒரு ஓடு: {x} × {x} = {T} m², எனவே {A} ÷ {T} = {n} → {N} ஓடுகள்.",
  "t1.garden":"தோட்டத்தைச் சுற்றி நடங்கள்: {a} + {b} + {a} + {b} = {P} m. வாயிலுக்கு {x} m விடுங்கள்: {F} m வேலி வாங்குங்கள்.",
  "t1.pizza":"சிறிய பீட்சா: π × {ra}² ≈ {Aa} cm². பெரிய பீட்சா: π × {rb}² ≈ {Ab} cm².",
  "t1.wall":"சுவர்: {a} × {b} = {A} m². இரண்டு சன்னல்கள்: 2 × {x}² = {Wn} m². வண்ணம்: {A} − {Wn} = {S} m².",
  "t2.floor":"பரப்பளவு சதுரங்களை எண்ணுவதால் சதுர மீட்டரில் உள்ளது: இந்தத் தரையில் 1 m × 1 m சதுரங்கள் {A} அடங்கும்.",
  "t2.garden":"சுற்றளவு ஒரு நீளம் (m); பரப்பளவு m²-இல். இந்தத் தோட்டம் {A} m², ஆனால் அதே {P} m வேலியைச் சதுரமாக அமைத்தால் {Q} m² கிடைக்கும்.",
  "t2.pizza":"விட்டம் {k} மடங்கு பெரியது, ஆனால் பரப்பளவு {k}² = {k2} மடங்கு பெரியது: பரப்பளவு ஆரத்தின் வர்க்கத்துடன் வளர்கிறது.",
  "t2.wall":"ஒரு லிட்டர் வண்ணம் ஒரு பூச்சுக்குச் சுமார் 10 m² மூடும்; எனவே {S} m²-க்கு 2 பூச்சுகளுக்குச் சுமார் {L} லிட்டர் தேவை.",
  "t3.floor":"கேளுங்கள்: ஓட்டின் பக்கம் இருமடங்காகி {x2} m ஆனால் எத்தனை ஓடுகள் தேவை? (சுமார் நான்கில் ஒரு பங்கு: {q}.)",
  "t3.garden":"கேளுங்கள்: அதே வேலியில் எது அதிக இடம் தரும்: நீண்ட குறுகிய தோட்டமா, சதுரத் தோட்டமா? (சதுரம்.)",
  "t3.pizza":"கேளுங்கள்: இரண்டு சிறிய பீட்சாக்களா, ஒரு பெரியதா? இரண்டு சிறியவை = {two} cm², ஒரு பெரியது = {Ab} cm².",
  "t3.wall":"கேளுங்கள்: வண்ணம் வாங்கும் முன் சன்னல்களின் பரப்பளவை ஏன் கழிக்கிறோம்? சுவரில் வேறு எதற்கு வண்ணம் பூசுவதில்லை?",
  "t4":"முக்கோணம் அதைச் சுற்றியுள்ள செவ்வகத்தில் பாதி: A = ½ × அடிப்பக்கம் × உயரம். வட்டம்: A = πr², π ≈ 3.14 அல்லது 22/7.",
  "q1.floor":"பலகையில்: {a} m × {b} m தரையை {x} m பக்கமுள்ள சதுர ஓடுகளால் மூட வேண்டும். எத்தனை ஓடுகள் தேவை?",
  "q1.garden":"பலகையில்: {a} m × {b} m தோட்டத்துக்கு {x} m அகல வாயிலை விட்டு வேலி அமைக்க வேண்டும். எவ்வளவு வேலி தேவை?",
  "q1.pizza":"பலகையில்: {da} cm, {db} cm விட்டமுள்ள பீட்சாக்கள். பெரிய பீட்சா சிறியதைவிட எத்தனை மடங்கு?",
  "q1.wall":"பலகையில்: {a} m அகலம், {b} m உயரமுள்ள சுவரில் {x} m பக்கமுள்ள 2 சதுரச் சன்னல்கள் உள்ளன. எவ்வளவு பரப்புக்கு வண்ணம் பூச வேண்டும்?",
  "s.round":"ஓடுகள் முழுதாகவே வரும்: {n} ஆக மேல்நோக்கி முழுமையாக்குங்கள்","a.tiles":"{n} ஓடுகள்",
  "s.gate":"வாயிலைக் கழியுங்கள்: {P} − {x} = {F} m","s.win":"சன்னல்கள்: 2 × {x}² = {W} m²",
  "q2":"ஒரு செவ்வக விளையாட்டு மைதானம் {l} m நீளம், {w} m அகலம். அதன் பரப்பளவையும் சுற்றளவையும் காண்க.",
  "q3":"ஒரு முக்கோணப் பூப்பாத்தியின் அடிப்பக்கம் {b} m, உயரம் {h} m. அதன் பரப்பளவு என்ன?",
  "s3":"இது {b} × {h} = {r} m² செவ்வகத்தில் பாதி",
  "q4":"ஒரு வட்டக் குளத்தின் ஆரம் {r} m. அதன் பரப்பளவையும் அதைச் சுற்றியுள்ள வேலியின் நீளத்தையும் காண்க (π = 22/7).",
  "c.tiles":"{n} ஓடுகள்","c.block":"□ = {m} × {m} ஓடுகள்","c.gate":"வாயில்","c.fence":"வேலி {d} m","c.paint":"வண்ணம் {s} m²","c.small":"சிறியது","c.large":"பெரியது","c.win":"சன்னல்",
  "ex.leaf":"🍃 சதுரக் காகிதத்தில் இலை: சதுரங்களை எண்ணுக",
  "ex.para":"🌾 இணைகர வயல்: வெட்டி நகர்த்துக",
  "ex.trap":"🌊 கால்வாய்ப் பகுதி: சரிவகம்",
  "ex.split":"🏠 வீட்டு வடிவ நிலம்: துண்டுகளாகப் பிரிக்க",
  "leaf.la":"நீளம்",
  "leaf.lb":"அகலம்",
  "leaf.lx":"சதுரப் பக்கம்",
  "para.la":"அடிப்பக்கம்",
  "para.lb":"உயரம்",
  "para.lx":"சாய்வு நகர்வு",
  "trap.la":"கீழ்ப் பக்கம்",
  "trap.lb":"உயரம்",
  "trap.lx":"சரிவு அகலம்",
  "split.la":"அகலம்",
  "split.lb":"சுவர் உயரம்",
  "split.lx":"கூரை உயரம்",
  "v.cells":"முழு + பாதி அல்லது மேல் சதுரங்கள்",
  "v.est":"மதிப்பிட்ட பரப்பு",
  "v.true":"உண்மைப் பரப்பு",
  "c.full":"முழுச் சதுரங்கள்: {n}",
  "c.half":"பாதி அல்லது மேல்: {n}",
  "c.top":"மேல்",
  "c.roof":"கூரை",
  "c.rh":"சாய்சதுரம்",
  "t1.leaf":"{f} முழுச் சதுரங்களையும் பாதி அல்லது மேல் மூடிய {hf} சதுரங்களையும் எண்ணுக: சுமார் {e} cm² (உண்மை ≈ {r} cm²).",
  "t2.leaf":"சிறிய சதுரங்கள் சிறந்த மதிப்பீடு தரும்: எந்த ஒழுங்கற்ற பரப்பையும் அளக்கும் கருத்து இதுவே.",
  "t1.para":"ஒரு முனையின் முக்கோணத்தை வெட்டி மறுமுனைக்கு நகர்த்துக: இணைகரம் {a} m × {h} m செவ்வகமாகும், எனவே A = அடிப்பக்கம் × உயரம் = {A} m².",
  "t2.para":"உயரம் என்பது இணைப் பக்கங்களுக்கு இடையிலான செங்குத்துத் தொலைவு, சாய்ந்த பக்கம் அல்ல.",
  "t1.trap":"இணைப் பக்கங்கள் {a} m, {t} m, உயரம் {h} m: A = ½ × (இணைப் பக்கங்களின் கூடுதல்) × உயரம் = {A} m².",
  "t2.trap":"சரிவகத்தின் இரண்டு நகல்கள் (a + b) அடிப்பக்க இணைகரம் ஆகும், அதனால் ½. சாய்சதுரம் ஒரு மூலைவிட்டத்தின் மேல் இரண்டு முக்கோணங்கள்: A = ½ × d₁ × d₂.",
  "t1.split":"புள்ளிக் கோட்டில் பிரிக்க: செவ்வகம் {R} m² + முக்கோணம் {T} m² = {A} m².",
  "t2.split":"எந்தப் பலகோணத்தையும் முக்கோணங்களாக (செவ்வகங்களாக) பிரித்து பரப்புகளைக் கூட்டலாம்.",
  "t5":"எல்லாப் பரப்புச் சூத்திரங்களும் செவ்வகத்திலிருந்து வருகின்றன: இணைகரம் = அடிப்பக்கம் × உயரம், முக்கோணம் = அதில் பாதி, சரிவகம் = இணைப் பக்கங்களின் சராசரி × உயரம்.",
  "q1.leaf":"பலகையில்: ஓர் இலை {f} முழுச் சதுரங்களையும் பாதி அல்லது மேலாக {h} சதுரங்களையும் மூடுகிறது. ஒவ்வொரு சதுரமும் {c} cm². பரப்பை மதிப்பிடுக.",
  "s.leaf":"முழுச் சதுரங்களையும் பாதி அல்லது மேல் மூடியவற்றையும் எண்ணுக; மற்றவற்றை விடுக",
  "q1.para":"பலகையில்: இணைகரத்தின் அடிப்பக்கம் {a} m, உயரம் {h} m. பரப்பு காண்க.",
  "q1.trap":"பலகையில்: சரிவகத்தின் இணைப் பக்கங்கள் {a} m, {t} m, உயரம் {h} m. பரப்பு காண்க.",
  "q1.split":"பலகையில்: வீட்டு வடிவ நிலம் {a} m × {h} m செவ்வகமும் மேலே {x} m உயர முக்கோணமும். பரப்பு காண்க.",
  "q5":"இணைகரத்தின் அடிப்பக்கம் {b} m, உயரம் {h} m. பரப்பு காண்க.",
  "s5":"வெட்டி நகர்த்துக: செவ்வகமாகும்",
  "q6":"சரிவகத்தின் இணைப் பக்கங்கள் {a} m, {b} m, உயரம் {h} m. பரப்பு காண்க.",
  "q7":"சாய்சதுரத்தின் மூலைவிட்டங்கள் {p} cm, {q} cm. பரப்பு காண்க."
 },
 kn:{
  "sw.lf0":"ಸುಮಾರು {a} cm ಉದ್ದ ಮತ್ತು {b} cm ಅಗಲದ ಒಂದು ಎಲೆ ಚೌಕ ಕಾಗದದ ಮೇಲಿದೆ. ಪ್ರತಿ ಸಣ್ಣ ಚೌಕದ ಬಾಹು {x} cm, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದೂ {c} cm² (ಚದರ ಸೆಂಟಿಮೀಟರ್) ಮುಚ್ಚುತ್ತದೆ.","sw.lf1":"ಎಲೆಯ ಅಂಚು ಬಾಗಿದೆ, ಆದ್ದರಿಂದ ಯಾವ ಸರಳ ನಿಯಮವೂ ಹೊಂದುವುದಿಲ್ಲ. ಬದಲಿಗೆ ನಾವು <b>ಚೌಕಗಳನ್ನು ಎಣಿಸುತ್ತೇವೆ</b>: ಪೂರ್ಣ ಚೌಕಗಳನ್ನು ಎಣಿಸಿ, ಅರ್ಧ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಮುಚ್ಚಿದ ಚೌಕವನ್ನೂ ಪೂರ್ಣವಾಗಿ ಎಣಿಸಿ. ಸಣ್ಣ ತುಂಡುಗಳನ್ನು ಬಿಡಿ.","sw.lf2":"ಇಲ್ಲಿ ಪೂರ್ಣ ಚೌಕಗಳು {n}, ಅರ್ಧ ಅಥವಾ ಹೆಚ್ಚು ಮುಚ್ಚಿದವು {h}: {n} + {h} = {t} ಚೌಕಗಳು.","sw.lf3":"{t} × {c} {eq} <b>{e} cm²</b>. ನಿಜವಾದ ವಿಸ್ತೀರ್ಣ ಸುಮಾರು {x} cm², ಆದ್ದರಿಂದ ಈ ಎಣಿಕೆ ಒಳ್ಳೆಯ <b>ಅಂದಾಜು</b> (ಎಚ್ಚರಿಕೆಯ ಊಹೆ).","sw.lfTry":"ಪ್ರಯತ್ನಿಸಿ: ಚೌಕದ ಬಾಹುವನ್ನು ಚಿಕ್ಕದು ಮಾಡಿ. ಜಾಲರಿ ಸೂಕ್ಷ್ಮವಾಗುತ್ತದೆ, ಅಂದಾಜು ನಿಜವಾದ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಹತ್ತಿರವಾಗುತ್ತದೆ.","sw.pa0":"ಒಂದು ಹೊಲ ಓರೆಯಾದ ಆಯತ (<b>ಸಮಾಂತರ ಚತುರ್ಭುಜ</b>: ಸಮಾಂತರ ಬಾಹುಗಳ ಎರಡು ಜೋಡಿ). ಅದರ ಪಾದ {a} m, ಎತ್ತರ (ಮೇಲೆ ಮತ್ತು ಕೆಳಗಿನ ನಡುವಿನ ನೇರ ಲಂಬ ದೂರ) {b} m.","sw.pa1":"ಒಂದು ತುದಿಯಿಂದ ತ್ರಿಭುಜವನ್ನು ಕತ್ತರಿಸಿ ಇನ್ನೊಂದು ತುದಿಗೆ ಸರಿಸಿ. ಏನೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ, ಹೊಲ ಒಂದು <b>ಆಯತ</b> ಆಗುತ್ತದೆ.","sw.pa2":"ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ = ಪಾದ × ಎತ್ತರ = {a} × {b} {eq} <b>{A} m² (ಚದರ ಮೀಟರ್: 1 m ಬಾಹುವಿನ ಚೌಕಗಳು)</b>.","sw.pa3":"ನೇರ ಲಂಬ ಎತ್ತರವನ್ನೇ ಬಳಸಿ, ಓರೆ ಬಾಹುವನ್ನಲ್ಲ (ಅದು ಉದ್ದವಾಗಿದೆ: ಸುಮಾರು {s} m).","sw.paTry":"ಪ್ರಯತ್ನಿಸಿ: ಓರೆಯ ಸ್ಲೈಡರ್ ಸರಿಸಿ. ಹೊಲ ಇನ್ನಷ್ಟು ಓರೆಯಾಗುತ್ತದೆ, ಆದರೆ ವಿಸ್ತೀರ್ಣ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.tr0":"ಒಂದು ಕಾಲುವೆಗೆ ಇಳಿಜಾರಿನ ಅಡ್ಡಕೊಯ್ತ ಇದೆ (ಅಡ್ಡಲಾಗಿ ಕತ್ತರಿಸಿದರೆ ಕಾಣುವ ಆಕಾರ). ಅದು ಒಂದು <b>ತ್ರಾಪಿಜ್ಯ</b>: ತಳ {a} m, ಮೇಲಿನ ಅಂಚು {t} m, ಎರಡರ ನಡುವಿನ ದೂರ {b} m.","sw.tr1":"ತ್ರಾಪಿಜ್ಯಕ್ಕೆ ಬೇರೆ ಬೇರೆ ಉದ್ದದ ಎರಡು ಸಮಾಂತರ ಬಾಹುಗಳಿವೆ. ಅವುಗಳ <b>ಸರಾಸರಿ</b> ತೆಗೆದುಕೊಳ್ಳಿ (ಕೂಡಿಸಿ ಅರ್ಧ ಮಾಡಿ), ನಂತರ ಅಷ್ಟು ಅಗಲದ ಆಯತದಂತೆ ನೋಡಿ.","sw.tr2":"ಸರಾಸರಿ: ({a} + {t}) ÷ 2 {eq} {av} m.","sw.tr3":"ವಿಸ್ತೀರ್ಣ = {av} × {b} {eq} <b>{A} m² (ಚದರ ಮೀಟರ್: 1 m ಬಾಹುವಿನ ಚೌಕಗಳು)</b>.","sw.trTry":"ಪ್ರಯತ್ನಿಸಿ: ಇಳಿಜಾರಿನ ಸ್ಲೈಡರ್ ಸರಿಸಿ. ಮೇಲಿನ ಅಂಚು ಬದಲಾಗುತ್ತದೆ, ವಿಸ್ತೀರ್ಣವೂ ಬದಲಾಗುತ್ತದೆ.","sw.sp0":"ಒಂದು ನಿವೇಶನ ಮನೆಯ ಆಕಾರದಲ್ಲಿದೆ: {a} m ಅಗಲ ಮತ್ತು {b} m ಎತ್ತರದ ಆಯತ, ಅದರ ಮೇಲೆ {x} m ಎತ್ತರದ ತ್ರಿಭುಜಾಕಾರದ \"ಚಾವಣಿ\".","sw.sp1":"ವಿಚಿತ್ರ ಆಕಾರವನ್ನು ಚುಕ್ಕೆ ಗೆರೆಯ ಉದ್ದಕ್ಕೂ ಸರಳ ತುಂಡುಗಳಾಗಿ <b>ವಿಭಜಿಸಿ</b>, ಪ್ರತಿಯೊಂದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿದು, ಕೂಡಿಸಿ.","sw.sp2":"ಆಯತ: {a} × {b} {e1} {R} m². ತ್ರಿಭುಜ: {a} × {x} ರ ಅರ್ಧ {e2} {T} m² (ತ್ರಿಭುಜವು ತನ್ನ ಸುತ್ತಲಿನ ಆಯತದ ಅರ್ಧ).","sw.sp3":"ಒಟ್ಟು: {R} + {T} {eq} <b>{A} m² (ಚದರ ಮೀಟರ್: 1 m ಬಾಹುವಿನ ಚೌಕಗಳು)</b>.","sw.spTry":"ಪ್ರಯತ್ನಿಸಿ: ಚಾವಣಿಯ ಸ್ಲೈಡರ್ ಏರಿಸಿ. ತ್ರಿಭುಜದ ಭಾಗ ಮಾತ್ರ ಬೆಳೆಯುತ್ತದೆ.","sw.fl0":"ಒಂದು ತರಗತಿಯ ನೆಲದ ಉದ್ದ {a} m, ಅಗಲ {b} m. ಅದನ್ನು ಬಾಹು {x} m ಇರುವ ಚೌಕ ಟೈಲ್‌ಗಳಿಂದ ಮುಚ್ಚುತ್ತೇವೆ.","sw.fl1":"<b>ವಿಸ್ತೀರ್ಣ</b> ಎಂದರೆ ಒಂದು ಸಮತಟ್ಟಾದ ಆಕಾರವನ್ನು ಎಷ್ಟು ಚೌಕಗಳು ಮುಚ್ಚುತ್ತವೆ ಎಂಬುದು. ಆಯತಕ್ಕೆ: ಉದ್ದ × ಅಗಲ.","sw.fl2":"ನೆಲ: {a} × {b} {e1} {A} m² (ಚದರ ಮೀಟರ್: 1 m ಬಾಹುವಿನ ಚೌಕಗಳು). ಒಂದು ಟೈಲ್: {x} × {x} {e2} {T} m².","sw.fl3":"ಟೈಲ್‌ಗಳು: {A} ÷ {T} {eq} {n}.","sw.fl3x":"ಅಂದರೆ ಸರಿಯಾಗಿ <b>{t} ಟೈಲ್‌ಗಳು</b>.","sw.fl3u":"ಟೈಲ್‌ಗಳು ಪೂರ್ಣವಾಗಿಯೇ ಬರುತ್ತವೆ, ಆದ್ದರಿಂದ <b>ಮೇಲಕ್ಕೆ</b> ಪೂರ್ಣಾಂಕ ಮಾಡಿ: <b>{t} ಟೈಲ್‌ಗಳು</b> (ಕೆಲವನ್ನು ಕತ್ತರಿಸಬೇಕು).","sw.flTry":"ಪ್ರಯತ್ನಿಸಿ: ಟೈಲ್‌ನ ಬಾಹುವನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ. ಸುಮಾರು ನಾಲ್ಕನೇ ಒಂದು ಭಾಗದಷ್ಟು ಟೈಲ್‌ಗಳು ಸಾಕು.","sw.ga0":"ಒಂದು ತೋಟದ ಉದ್ದ {a} m, ಅಗಲ {b} m. ಅದರ ಸುತ್ತ ಬೇಲಿ ಹಾಕುತ್ತೇವೆ, ಆದರೆ {g} m ಅಗಲದ ಗೇಟು ಬಿಡುತ್ತೇವೆ.","sw.ga1":"<b>ಸುತ್ತಳತೆ</b> ಎಂದರೆ ಅಂಚಿನ ಸುತ್ತಲಿನ ಪೂರ್ಣ ದೂರ. ಇದು m ನಲ್ಲಿ ಉದ್ದ, m² ಅಲ್ಲ.","sw.ga2":"ಸುತ್ತ ನಡೆಯಿರಿ: {a} + {b} + {a} + {b} {eq} {P} m.","sw.ga3":"ಗೇಟನ್ನು ಬಿಡಿ: {P} − {g} {eq} <b>{F} m</b> ಬೇಲಿ ಖರೀದಿಸಬೇಕು.","sw.ga3x":"(ಗೇಟು ಬಾಹುವಿಗಿಂತ ಅಗಲವಾಗಿರಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು {a} m ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.)","sw.gaTry":"ಪ್ರಯತ್ನಿಸಿ: ತೋಟವನ್ನು ಉದ್ದ ಮತ್ತು ತೆಳ್ಳಗೆ ಮಾಡಿ. ಬೇಲಿ ಉದ್ದವಾಗಿಯೇ ಇರಬಹುದು, ಆದರೆ ಒಳಗಿನ ವಿಸ್ತೀರ್ಣ ಕುಗ್ಗುತ್ತದೆ.","sw.pz0":"ಎರಡು ದುಂಡಗಿನ ಪಿಜ್ಜಾಗಳು: ಚಿಕ್ಕದರ ಅಗಲ {a} cm, ದೊಡ್ಡದರ ಅಗಲ {b} cm.","sw.pz1":"ವೃತ್ತದ ವಿಸ್ತೀರ್ಣ π × ತ್ರಿಜ್ಯ × ತ್ರಿಜ್ಯ. π (ಪೈ) ಸುಮಾರು 3.14, ತ್ರಿಜ್ಯ ಎಂದರೆ ಅಗಲದ ಅರ್ಧ.","sw.pz2":"ಚಿಕ್ಕದು: ತ್ರಿಜ್ಯ {ra} cm, ಆದ್ದರಿಂದ 3.14 × {ra} × {ra} ≈ {Aa} cm². ದೊಡ್ಡದು: ತ್ರಿಜ್ಯ {rb} cm, ಆದ್ದರಿಂದ ≈ {Ab} cm².","sw.pz3":"{Ab} ÷ {Aa} ≈ <b>{k}</b>.","sw.pzSame":"ಎರಡೂ ಒಂದೇ ಗಾತ್ರ, ಆದ್ದರಿಂದ ಪಿಜ್ಜಾ ಕೂಡ ಅಷ್ಟೇ.","sw.pzLess":"ಇಲ್ಲಿ \"ದೊಡ್ಡ\" ಪಿಜ್ಜಾ ನಿಜವಾಗಿ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ \"ಚಿಕ್ಕ\" ಪಿಜ್ಜಾಕ್ಕಿಂತ ಕಡಿಮೆ ಇದೆ.","sw.pzMore":"ದೊಡ್ಡದು {w} ಪಟ್ಟು ಅಗಲ, ಆದರೆ ಪಿಜ್ಜಾ {k} ಪಟ್ಟು, ಏಕೆಂದರೆ ವಿಸ್ತೀರ್ಣ ಅಗಲ × ಅಗಲದೊಂದಿಗೆ ಬೆಳೆಯುತ್ತದೆ.","sw.pzTry":"ಪ್ರಯತ್ನಿಸಿ: ದೊಡ್ಡ ಪಿಜ್ಜಾವನ್ನು ಚಿಕ್ಕದಕ್ಕಿಂತ ಎರಡು ಪಟ್ಟು ಅಗಲ ಮಾಡಿ. ಅದರಲ್ಲಿ 4 ಪಟ್ಟು ಪಿಜ್ಜಾ ಇರುತ್ತದೆ.","sw.wa0":"ಒಂದು ಗೋಡೆಯ ಅಗಲ {a} m, ಎತ್ತರ {b} m. ಅದರಲ್ಲಿ 2 ಚೌಕ ಕಿಟಕಿಗಳಿವೆ, ಪ್ರತಿಯೊಂದರ ಬಾಹು {x} m. ನಾವು ಗೋಡೆಗೆ ಮಾತ್ರ ಬಣ್ಣ ಹಚ್ಚುತ್ತೇವೆ, ಗಾಜಿಗಲ್ಲ.","sw.wa1":"ಬಣ್ಣ ಹಚ್ಚಬೇಕಾದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಲು, ಇಡೀ ಗೋಡೆಯನ್ನು ತೆಗೆದುಕೊಂಡು ಬಿಡುವ ಭಾಗಗಳನ್ನು <b>ಕಳೆಯಿರಿ</b>.","sw.wa2":"ಗೋಡೆ: {a} × {b} {e1} {A} m². ಕಿಟಕಿಗಳು: 2 × {x} × {x} {e2} {Wn} m².","sw.wa3":"ಬಣ್ಣ: {A} − {Wn} {eq} <b>{S} m²</b>. ಒಂದು ಲೀಟರ್ ಒಂದು ಲೇಪನಕ್ಕೆ ಸುಮಾರು 10 m² ಮುಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ 2 ಲೇಪನಗಳಿಗೆ ಸುಮಾರು {L} ಲೀಟರ್ ಬೇಕು.","sw.wa3x":"(ಈ ಗೋಡೆಯಲ್ಲಿ ಕಿಟಕಿಗಳು ಒಂದು ಮಿತಿಯವರೆಗೆ ಮಾತ್ರ ದೊಡ್ಡದಾಗಬಹುದು, ಆದ್ದರಿಂದ ಫಲಕ ಅವುಗಳನ್ನು {x} m ಗೆ ಇಳಿಸುತ್ತದೆ.)","sw.waTry":"ಪ್ರಯತ್ನಿಸಿ: ಕಿಟಕಿಗಳನ್ನು ದೊಡ್ಡದು ಮಾಡಿ. ಬಣ್ಣ ಹಚ್ಚುವ ವಿಸ್ತೀರ್ಣ ಕುಗ್ಗುತ್ತದೆ.",
  "name":"ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಸುತ್ತಳತೆ",
  "fsub":"ತ್ರಿಭುಜ: A = ½ × ಪಾದ × ಎತ್ತರ;  ವೃತ್ತ: A = πr², ಪರಿಧಿ = 2πr",
  "idea":"ಒಂದು ಆಕೃತಿಯನ್ನು ಮುಚ್ಚುವ ಏಕಮಾನ ಚೌಕಗಳ ಸಂಖ್ಯೆಯೇ ವಿಸ್ತೀರ್ಣ; ಅದರ ಅಂಚಿನ ಉದ್ದವೇ ಸುತ್ತಳತೆ.",
  "p.a":"a: ಉದ್ದ ಅಥವಾ ವ್ಯಾಸ","p.b":"b: ಅಗಲ ಅಥವಾ 2ನೇ ವ್ಯಾಸ","p.x":"x: ಟೈಲ್, ಗೇಟ್, ಕಿಟಕಿ ಅಥವಾ ಅಂಚು",
  "ex.floor":"🧱 ತರಗತಿಯ ನೆಲಕ್ಕೆ ಟೈಲ್ಸ್","ex.garden":"🌻 ತೋಟಕ್ಕೆ ಬೇಲಿ","ex.pizza":"🍕 ಪಿಜ್ಜಾ ಗಾತ್ರಗಳು","ex.wall":"🎨 ಕಿಟಕಿಗಳಿರುವ ಗೋಡೆಗೆ ಬಣ್ಣ",
  "floor.la":"ಉದ್ದ","floor.lb":"ಅಗಲ","floor.lx":"ಟೈಲ್‌ನ ಬಾಹು",
  "garden.la":"ಉದ್ದ","garden.lb":"ಅಗಲ","garden.lx":"ಗೇಟ್‌ನ ಅಗಲ",
  "pizza.la":"ಸಣ್ಣ ಪಿಜ್ಜಾದ ವ್ಯಾಸ","pizza.lb":"ದೊಡ್ಡ ಪಿಜ್ಜಾದ ವ್ಯಾಸ","pizza.lx":"ಅಂಚಿನ ಅಗಲ",
  "wall.la":"ಗೋಡೆಯ ಅಗಲ","wall.lb":"ಗೋಡೆಯ ಎತ್ತರ","wall.lx":"ಕಿಟಕಿಯ ಬಾಹು",
  "v.area":"ವಿಸ್ತೀರ್ಣ A","v.tile":"ಒಂದು ಟೈಲ್","v.tiles":"ಬೇಕಾದ ಟೈಲ್ಸ್","v.per":"ಸುತ್ತಳತೆ P","v.fence":"ಕೊಳ್ಳಬೇಕಾದ ಬೇಲಿ","v.small":"ಸಣ್ಣ ಪಿಜ್ಜಾದ ವಿಸ್ತೀರ್ಣ","v.large":"ದೊಡ್ಡ ಪಿಜ್ಜಾದ ವಿಸ್ತೀರ್ಣ","v.ratio":"ದೊಡ್ಡದು ÷ ಸಣ್ಣದು","v.crust":"ಅಂಚಿನ ಪಾಲು (ದೊಡ್ಡದು)","v.win":"2 ಕಿಟಕಿಗಳು","v.paint":"ಬಣ್ಣ ಹಚ್ಚುವ ವಿಸ್ತೀರ್ಣ","v.litre":"2 ಲೇಪಗಳಿಗೆ ಬಣ್ಣ",
  "t1.floor":"ನೆಲ: {a} m × {b} m = {A} m². ಒಂದು ಟೈಲ್: {x} × {x} = {T} m², ಆದ್ದರಿಂದ {A} ÷ {T} = {n} → {N} ಟೈಲ್ಸ್.",
  "t1.garden":"ತೋಟದ ಸುತ್ತ ನಡೆಯಿರಿ: {a} + {b} + {a} + {b} = {P} m. ಗೇಟ್‌ಗೆ {x} m ಬಿಡಿ: {F} m ಬೇಲಿ ಕೊಳ್ಳಿ.",
  "t1.pizza":"ಸಣ್ಣ ಪಿಜ್ಜಾ: π × {ra}² ≈ {Aa} cm². ದೊಡ್ಡ ಪಿಜ್ಜಾ: π × {rb}² ≈ {Ab} cm².",
  "t1.wall":"ಗೋಡೆ: {a} × {b} = {A} m². ಎರಡು ಕಿಟಕಿಗಳು: 2 × {x}² = {Wn} m². ಬಣ್ಣ: {A} − {Wn} = {S} m².",
  "t2.floor":"ವಿಸ್ತೀರ್ಣ ಚೌಕಗಳನ್ನು ಎಣಿಸುವುದರಿಂದ ಚದರ ಮೀಟರ್‌ಗಳಲ್ಲಿ ಇರುತ್ತದೆ: ಈ ನೆಲದ ಮೇಲೆ 1 m × 1 m ನ {A} ಚೌಕಗಳು ಹಿಡಿಯುತ್ತವೆ.",
  "t2.garden":"ಸುತ್ತಳತೆ ಒಂದು ಉದ್ದ (m); ವಿಸ್ತೀರ್ಣ m² ನಲ್ಲಿ. ಈ ತೋಟ {A} m², ಆದರೆ ಅದೇ {P} m ಬೇಲಿಯನ್ನು ಚೌಕವಾಗಿ ಹಾಕಿದರೆ {Q} m² ಸಿಗುತ್ತದೆ.",
  "t2.pizza":"ವ್ಯಾಸ {k} ಪಟ್ಟು ದೊಡ್ಡದು, ಆದರೆ ವಿಸ್ತೀರ್ಣ {k}² = {k2} ಪಟ್ಟು ದೊಡ್ಡದು: ವಿಸ್ತೀರ್ಣ ತ್ರಿಜ್ಯದ ವರ್ಗದೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ.",
  "t2.wall":"ಒಂದು ಲೀಟರ್ ಬಣ್ಣ ಒಂದು ಲೇಪಕ್ಕೆ ಸುಮಾರು 10 m² ಮುಚ್ಚುತ್ತದೆ; ಆದ್ದರಿಂದ {S} m² ಗೆ 2 ಲೇಪಗಳಿಗೆ ಸುಮಾರು {L} ಲೀಟರ್ ಬೇಕು.",
  "t3.floor":"ಕೇಳಿ: ಟೈಲ್‌ನ ಬಾಹು ದುಪ್ಪಟ್ಟಾಗಿ {x2} m ಆದರೆ ಎಷ್ಟು ಟೈಲ್ಸ್ ಬೇಕು? (ಸುಮಾರು ನಾಲ್ಕನೇ ಒಂದು ಭಾಗ: {q}.)",
  "t3.garden":"ಕೇಳಿ: ಅದೇ ಬೇಲಿಯಿಂದ ಯಾವುದು ಹೆಚ್ಚು ಜಾಗ ಕೊಡುತ್ತದೆ: ಉದ್ದ ಕಿರಿದಾದ ತೋಟವೋ ಚೌಕಾಕಾರದ ತೋಟವೋ? (ಚೌಕ.)",
  "t3.pizza":"ಕೇಳಿ: ಎರಡು ಸಣ್ಣ ಪಿಜ್ಜಾಗಳೋ ಒಂದು ದೊಡ್ಡದೋ? ಎರಡು ಸಣ್ಣವು = {two} cm², ಒಂದು ದೊಡ್ಡದು = {Ab} cm².",
  "t3.wall":"ಕೇಳಿ: ಬಣ್ಣ ಕೊಳ್ಳುವ ಮೊದಲು ಕಿಟಕಿಗಳ ವಿಸ್ತೀರ್ಣವನ್ನು ಏಕೆ ಕಳೆಯುತ್ತೇವೆ? ಗೋಡೆಯ ಮೇಲೆ ಇನ್ನೇನಕ್ಕೆ ಬಣ್ಣ ಹಚ್ಚುವುದಿಲ್ಲ?",
  "t4":"ತ್ರಿಭುಜವು ಅದರ ಸುತ್ತಲಿನ ಆಯತದ ಅರ್ಧ: A = ½ × ಪಾದ × ಎತ್ತರ. ವೃತ್ತ: A = πr², π ≈ 3.14 ಅಥವಾ 22/7.",
  "q1.floor":"ಫಲಕದಲ್ಲಿ: {a} m × {b} m ನೆಲವನ್ನು {x} m ಬಾಹುವಿನ ಚೌಕ ಟೈಲ್ಸ್‌ನಿಂದ ಮುಚ್ಚಬೇಕು. ಎಷ್ಟು ಟೈಲ್ಸ್ ಬೇಕು?",
  "q1.garden":"ಫಲಕದಲ್ಲಿ: {a} m × {b} m ತೋಟಕ್ಕೆ {x} m ಅಗಲದ ಗೇಟ್ ಬಿಟ್ಟು ಬೇಲಿ ಹಾಕಬೇಕು. ಎಷ್ಟು ಬೇಲಿ ಬೇಕು?",
  "q1.pizza":"ಫಲಕದಲ್ಲಿ: {da} cm ಮತ್ತು {db} cm ವ್ಯಾಸದ ಪಿಜ್ಜಾಗಳು. ದೊಡ್ಡ ಪಿಜ್ಜಾ ಸಣ್ಣದರ ಎಷ್ಟು ಪಟ್ಟು?",
  "q1.wall":"ಫಲಕದಲ್ಲಿ: {a} m ಅಗಲ, {b} m ಎತ್ತರದ ಗೋಡೆಯಲ್ಲಿ {x} m ಬಾಹುವಿನ 2 ಚೌಕ ಕಿಟಕಿಗಳಿವೆ. ಎಷ್ಟು ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಬಣ್ಣ ಹಚ್ಚಬೇಕು?",
  "s.round":"ಟೈಲ್ಸ್ ಪೂರ್ತಿಯಾಗಿಯೇ ಬರುತ್ತವೆ: {n} ಗೆ ಮೇಲ್ಮುಖವಾಗಿ ಪೂರ್ಣಾಂಕಗೊಳಿಸಿ","a.tiles":"{n} ಟೈಲ್ಸ್",
  "s.gate":"ಗೇಟ್ ಕಳೆಯಿರಿ: {P} − {x} = {F} m","s.win":"ಕಿಟಕಿಗಳು: 2 × {x}² = {W} m²",
  "q2":"ಒಂದು ಆಯತಾಕಾರದ ಆಟದ ಮೈದಾನ {l} m ಉದ್ದ, {w} m ಅಗಲ. ಅದರ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಸುತ್ತಳತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ತ್ರಿಭುಜಾಕಾರದ ಹೂವಿನ ಮಡಿಯ ಪಾದ {b} m, ಎತ್ತರ {h} m. ಅದರ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?",
  "s3":"ಇದು {b} × {h} = {r} m² ಆಯತದ ಅರ್ಧ",
  "q4":"ಒಂದು ವೃತ್ತಾಕಾರದ ಕೊಳದ ತ್ರಿಜ್ಯ {r} m. ಅದರ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಅದರ ಸುತ್ತಲಿನ ಬೇಲಿಯ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ (π = 22/7).",
  "c.tiles":"{n} ಟೈಲ್ಸ್","c.block":"□ = {m} × {m} ಟೈಲ್ಸ್","c.gate":"ಗೇಟ್","c.fence":"ಬೇಲಿ {d} m","c.paint":"ಬಣ್ಣ {s} m²","c.small":"ಸಣ್ಣದು","c.large":"ದೊಡ್ಡದು","c.win":"ಕಿಟಕಿ",
  "ex.leaf":"🍃 ಚೌಕ ಕಾಗದದ ಮೇಲೆ ಎಲೆ: ಚೌಕಗಳನ್ನು ಎಣಿಸಿ",
  "ex.para":"🌾 ಸಮಾಂತರ ಚತುರ್ಭುಜ ಹೊಲ: ಕತ್ತರಿಸಿ ಸರಿಸಿ",
  "ex.trap":"🌊 ಕಾಲುವೆಯ ಭಾಗ: ತ್ರಾಪಿಜ್ಯ",
  "ex.split":"🏠 ಮನೆ ಆಕಾರದ ನಿವೇಶನ: ತುಂಡುಗಳಾಗಿ ವಿಭಜಿಸಿ",
  "leaf.la":"ಉದ್ದ",
  "leaf.lb":"ಅಗಲ",
  "leaf.lx":"ಚೌಕದ ಬಾಹು",
  "para.la":"ಪಾದ",
  "para.lb":"ಎತ್ತರ",
  "para.lx":"ಓರೆ ಸರಿತ",
  "trap.la":"ಕೆಳಗಿನ ಬಾಹು",
  "trap.lb":"ಎತ್ತರ",
  "trap.lx":"ಇಳಿಜಾರಿನ ಅಗಲ",
  "split.la":"ಅಗಲ",
  "split.lb":"ಗೋಡೆಯ ಎತ್ತರ",
  "split.lx":"ಛಾವಣಿಯ ಎತ್ತರ",
  "v.cells":"ಪೂರ್ಣ + ಅರ್ಧ ಅಥವಾ ಹೆಚ್ಚು ಚೌಕಗಳು",
  "v.est":"ಅಂದಾಜು ವಿಸ್ತೀರ್ಣ",
  "v.true":"ನಿಜ ವಿಸ್ತೀರ್ಣ",
  "c.full":"ಪೂರ್ಣ ಚೌಕಗಳು: {n}",
  "c.half":"ಅರ್ಧ ಅಥವಾ ಹೆಚ್ಚು: {n}",
  "c.top":"ಮೇಲೆ",
  "c.roof":"ಛಾವಣಿ",
  "c.rh":"ವಜ್ರಾಕೃತಿ",
  "t1.leaf":"{f} ಪೂರ್ಣ ಚೌಕಗಳು ಮತ್ತು ಅರ್ಧ ಅಥವಾ ಹೆಚ್ಚು ಮುಚ್ಚಿದ {hf} ಚೌಕಗಳನ್ನು ಎಣಿಸಿ: ಸುಮಾರು {e} cm² (ನಿಜ ≈ {r} cm²).",
  "t2.leaf":"ಚಿಕ್ಕ ಚೌಕಗಳು ಉತ್ತಮ ಅಂದಾಜು ಕೊಡುತ್ತವೆ: ಯಾವುದೇ ಅನಿಯಮಿತ ವಿಸ್ತೀರ್ಣ ಅಳೆಯುವ ಆಲೋಚನೆ ಇದೇ.",
  "t1.para":"ಒಂದು ತುದಿಯ ತ್ರಿಭುಜವನ್ನು ಕತ್ತರಿಸಿ ಇನ್ನೊಂದು ತುದಿಗೆ ಸರಿಸಿ: ಸಮಾಂತರ ಚತುರ್ಭುಜ {a} m × {h} m ಆಯತವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ A = ಪಾದ × ಎತ್ತರ = {A} m².",
  "t2.para":"ಎತ್ತರ ಎಂದರೆ ಸಮಾಂತರ ಬಾಹುಗಳ ನಡುವಿನ ಲಂಬ ದೂರ, ಓರೆ ಬಾಹು ಅಲ್ಲ.",
  "t1.trap":"ಸಮಾಂತರ ಬಾಹುಗಳು {a} m ಮತ್ತು {t} m, ಎತ್ತರ {h} m: A = ½ × (ಸಮಾಂತರ ಬಾಹುಗಳ ಮೊತ್ತ) × ಎತ್ತರ = {A} m².",
  "t2.trap":"ತ್ರಾಪಿಜ್ಯದ ಎರಡು ಪ್ರತಿಗಳು (a + b) ಪಾದದ ಸಮಾಂತರ ಚತುರ್ಭುಜವಾಗುತ್ತವೆ, ಅದಕ್ಕೇ ½. ವಜ್ರಾಕೃತಿ ಒಂದು ಕರ್ಣದ ಮೇಲೆ ಎರಡು ತ್ರಿಭುಜಗಳು: A = ½ × d₁ × d₂.",
  "t1.split":"ಚುಕ್ಕೆ ಗೆರೆಯಲ್ಲಿ ವಿಭಜಿಸಿ: ಆಯತ {R} m² + ತ್ರಿಭುಜ {T} m² = {A} m².",
  "t2.split":"ಯಾವುದೇ ಬಹುಭುಜವನ್ನು ತ್ರಿಭುಜಗಳಾಗಿ (ಆಯತಗಳಾಗಿ) ವಿಭಜಿಸಿ ವಿಸ್ತೀರ್ಣಗಳನ್ನು ಕೂಡಿಸಬಹುದು.",
  "t5":"ಎಲ್ಲಾ ವಿಸ್ತೀರ್ಣ ಸೂತ್ರಗಳು ಆಯತದಿಂದ ಬರುತ್ತವೆ: ಸಮಾಂತರ ಚತುರ್ಭುಜ = ಪಾದ × ಎತ್ತರ, ತ್ರಿಭುಜ = ಅದರ ಅರ್ಧ, ತ್ರಾಪಿಜ್ಯ = ಸಮಾಂತರ ಬಾಹುಗಳ ಸರಾಸರಿ × ಎತ್ತರ.",
  "q1.leaf":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಎಲೆ {f} ಪೂರ್ಣ ಚೌಕಗಳು ಮತ್ತು ಅರ್ಧ ಅಥವಾ ಹೆಚ್ಚು {h} ಚೌಕಗಳನ್ನು ಮುಚ್ಚುತ್ತದೆ. ಪ್ರತಿ ಚೌಕ {c} cm². ವಿಸ್ತೀರ್ಣ ಅಂದಾಜಿಸಿ.",
  "s.leaf":"ಪೂರ್ಣ ಚೌಕಗಳು ಮತ್ತು ಅರ್ಧ ಅಥವಾ ಹೆಚ್ಚು ಮುಚ್ಚಿದವನ್ನು ಎಣಿಸಿ; ಉಳಿದವನ್ನು ಬಿಡಿ",
  "q1.para":"ಫಲಕದಲ್ಲಿ: ಸಮಾಂತರ ಚತುರ್ಭುಜದ ಪಾದ {a} m, ಎತ್ತರ {h} m. ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.trap":"ಫಲಕದಲ್ಲಿ: ತ್ರಾಪಿಜ್ಯದ ಸಮಾಂತರ ಬಾಹುಗಳು {a} m, {t} m, ಎತ್ತರ {h} m. ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.split":"ಫಲಕದಲ್ಲಿ: ಮನೆ ಆಕಾರದ ನಿವೇಶನ {a} m × {h} m ಆಯತ ಮತ್ತು ಮೇಲೆ {x} m ಎತ್ತರದ ತ್ರಿಭುಜ. ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q5":"ಸಮಾಂತರ ಚತುರ್ಭುಜದ ಪಾದ {b} m, ಎತ್ತರ {h} m. ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ಕತ್ತರಿಸಿ ಸರಿಸಿ: ಆಯತವಾಗುತ್ತದೆ",
  "q6":"ತ್ರಾಪಿಜ್ಯದ ಸಮಾಂತರ ಬಾಹುಗಳು {a} m, {b} m, ಎತ್ತರ {h} m. ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"ವಜ್ರಾಕೃತಿಯ ಕರ್ಣಗಳು {p} cm, {q} cm. ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["area","perimeter","square metre","square meter","m²","sq m","tiles","tiling","fencing","paint","pizza","rectangle","circumference"],
    ab:["area of a parallelogram","area of the parallelogram","area of a trapezium","area of a trapezoid","area of a rhombus","parallelogram field","counting squares"],ex:{leaf:["leaf","counting squares","squared paper","graph paper"],para:["parallelogram"],trap:["trapezium","trapezoid","rhombus"],split:["house-shaped","split into","polygon","composite"],floor:["floor","tile","tiling","classroom","carpet"],garden:["garden","fence","fencing","plot","boundary"],pizza:["pizza","roti","chapati","diameter","dosa"],wall:["wall","paint","window","roller"]},
    param:{a:["length"],b:["width","breadth"]},
    cm:["cm","centimet"],inch:["inch"],xw:["tile","gate","window","crust","edge","border"],hw:["high","height","tall"],split:["with","and","vs"]},
  es:{law:["área","perímetro","metros cuadrados","baldosa","cercar","pintar","pizza","rectángulo","circunferencia"],
    ab:["área de un paralelogramo","área de un trapecio","área de un rombo","forma de paralelogramo","contando cuadrados"],ex:{leaf:["hoja","contando cuadrados","papel cuadriculado"],para:["paralelogramo"],trap:["trapecio","rombo"],split:["forma de casa","dividir en","polígono"],floor:["piso","suelo","baldosa","azulejo","aula"],garden:["jardín","cerca","valla","huerto"],pizza:["pizza","diámetro","tortilla"],wall:["pared","pintura","pintar","ventana"]},
    param:{a:["largo"],b:["ancho"]},
    cm:["centímetro"],inch:["pulgada"],xw:["baldosa","azulejo","puerta","portón","ventana","borde","orilla"],hw:["alto","altura"],split:["con","y","contra"]},
  hi:{law:["क्षेत्रफल","परिमाप","वर्ग मीटर","टाइल","बाड़","पेंट","पिज़्ज़ा","पिज्जा","आयत","परिधि"],
    ab:["समांतर चतुर्भुज खेत","समलंब का क्षेत्रफल","समचतुर्भुज का क्षेत्रफल","चतुर्भुज का क्षेत्रफल","वर्ग गिनकर"],ex:{leaf:["पत्ती","वर्ग गिनकर","वर्गांकित"],para:["समांतर चतुर्भुज"],trap:["समलंब","समचतुर्भुज"],split:["घर के आकार","बाँटकर","बहुभुज"],floor:["फ़र्श","फर्श","टाइल","कक्षा"],garden:["बगीचा","बगीचे","बाग","बाड़","क्यारी"],pizza:["पिज़्ज़ा","पिज्जा","व्यास","रोटी","डोसा"],wall:["दीवार","पेंट","पुताई","खिड़की"]},
    param:{a:["लंबाई"],b:["चौड़ाई"]},
    cm:["सेमी","से.मी","सेंटीमीटर"],inch:["इंच"],xw:["टाइल","गेट","दरवाज़","खिड़की","किनारा","किनारे"],hw:["ऊँच","ऊंच"],split:["और"]},
  te:{law:["వైశాల్యం","వైశాల్య","చుట్టుకొలత","చదరపు మీటర్","టైల్","కంచె","రంగు","పిజ్జా","దీర్ఘచతురస్ర","పరిధి"],
    ab:["సమాంతర చతుర్భుజ వైశాల్య","ట్రెపీజియం వైశాల్య","సమచతుర్భుజ వైశాల్య","గళ్లు లెక్కించి"],ex:{leaf:["ఆకు","గళ్లు లెక్కించి","చతురస్రాల కాగితం"],para:["సమాంతర చతుర్భుజ"],trap:["ట్రెపీజియం","సమలంబ","సమచతుర్భుజ"],split:["ఇంటి ఆకార","విభజించి","బహుభుజి"],floor:["నేల","టైల్","తరగతి గది","ఫ్లోరింగ్"],garden:["తోట","కంచె","ప్రహరీ"],pizza:["పిజ్జా","వ్యాసం","వ్యాస","రొట్టె","దోసె"],wall:["గోడ","రంగు","పెయింట్","కిటికీ"]},
    param:{a:["పొడవు"],b:["వెడల్పు"]},
    cm:["సెం.మీ","సెంమీ","సెంటీమీటర్"],inch:["అంగుళ"],xw:["టైల్","గేటు","గేట్","కిటికీ","అంచు"],hw:["ఎత్తు"],split:["మరియు"]},
  ta:{law:["பரப்பளவு","சுற்றளவு","சதுர மீட்டர்","தரை ஓடு","டைல்","வேலி","வண்ணம்","பீட்சா","செவ்வக"],
    ab:["இணைகரத்தின் பரப்பு","இணைகர வயலின் பரப்பு","சரிவகத்தின் பரப்பு","சாய்சதுரத்தின் பரப்பு","சதுரங்களை எண்ணி"],ex:{leaf:["இலை","சதுரங்களை எண்ணி","சதுரக் காகித"],para:["இணைகர"],trap:["சரிவக","சாய்சதுர"],split:["வீட்டு வடிவ","பிரித்து","பலகோண"],floor:["தரை","டைல்","வகுப்பறை","ஓடுகள்"],garden:["தோட்ட","வேலி"],pizza:["பீட்சா","பிட்சா","விட்டம்","விட்ட","தோசை"],wall:["சுவர்","வண்ணம்","பெயிண்ட்","சன்னல்","ஜன்னல்"]},
    param:{a:["நீளம்"],b:["அகலம்"]},
    cm:["செ.மீ","சென்டிமீட்டர்","செ.மீ"],inch:["அங்குல"],xw:["ஓடு","டைல்","வாயில்","கேட்","சன்னல்","ஜன்னல்","ஓரம்","விளிம்பு"],hw:["உயர"],split:["மற்றும்"]},
  kn:{law:["ವಿಸ್ತೀರ್ಣ","ಸುತ್ತಳತೆ","ಚದರ ಮೀಟರ್","ಟೈಲ್","ಬೇಲಿ","ಬಣ್ಣ","ಪಿಜ್ಜಾ","ಆಯತ","ಪರಿಧಿ"],
    ab:["ಸಮಾಂತರ ಚತುರ್ಭುಜದ ವಿಸ್ತೀರ್ಣ","ತ್ರಾಪಿಜ್ಯದ ವಿಸ್ತೀರ್ಣ","ವಜ್ರಾಕೃತಿಯ ವಿಸ್ತೀರ್ಣ","ಚೌಕಗಳನ್ನು ಎಣಿಸಿ"],ex:{leaf:["ಎಲೆ","ಚೌಕಗಳನ್ನು ಎಣಿಸಿ","ಚೌಕ ಕಾಗದ"],para:["ಸಮಾಂತರ ಚತುರ್ಭುಜ"],trap:["ತ್ರಾಪಿಜ್ಯ","ವಜ್ರಾಕೃತಿ"],split:["ಮನೆ ಆಕಾರ","ವಿಭಜಿಸಿ","ಬಹುಭುಜ"],floor:["ನೆಲ","ಟೈಲ್","ತರಗತಿ"],garden:["ತೋಟ","ಬೇಲಿ","ಕೈತೋಟ"],pizza:["ಪಿಜ್ಜಾ","ವ್ಯಾಸ","ರೊಟ್ಟಿ","ದೋಸೆ"],wall:["ಗೋಡೆ","ಬಣ್ಣ","ಕಿಟಕಿ","ಪೇಂಟ್"]},
    param:{a:["ಉದ್ದ"],b:["ಅಗಲ"]},
    cm:["ಸೆಂ.ಮೀ","ಸೆಂಮೀ","ಸೆಂಟಿಮೀಟರ್"],inch:["ಇಂಚ"],xw:["ಟೈಲ್","ಗೇಟ್","ಕಿಟಕಿ","ಅಂಚು"],hw:["ಎತ್ತರ"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
