// Free-Body Diagrams: Tension, Normal Force & Connected Bodies — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='fbd', tx=TB.tr(ID), G=9.8;
const IDS=['pulley','atwood','lift','boxes'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'pulley';
const ease=u=>u*u*(3-2*u);
// one free-body diagram: the body as a box, every force on it as an arrow from the box (dx,dy = direction, F = size in N, o = sideways offset)
function fbdPanel(c,x,y,w,h,title,box,forces,k){
  c.fillStyle=THEME.panel; rr(c,x,y,w,h,12); c.fill();
  label(c,title,x+10,y+16,THEME.ink,13,'left');
  const cx=x+w/2+20, cy=y+h/2+8, big=Math.max(1e-9,...forces.map(f=>f.F)), Lmax=Math.min(w/2,h/2)-44;
  c.fillStyle=box; rr(c,cx-18,cy-18,36,36,6); c.fill();
  forces.forEach(f=>{ if(!(f.F>1e-9)) return; const o=f.o||0, L=(16+(Lmax-16)*f.F/big)*k, sx=cx+f.dx*18+(f.dy?o:0), sy=cy+f.dy*18+(f.dx?o:0);
    arrow(c,sx,sy,sx+f.dx*L,sy+f.dy*L,f.col,null,4);
    label(c,f.s,sx+f.dx*(L+16)+(f.dy?(o<0?-20:20):0),sy+f.dy*(L+12)+(f.dx?(o>0?14:-14):0),f.col,13); });
}
TB.topic({
id:ID, subj:'phy', ord:1.2, short:"ΣF = m·a",
hint:[],
route:[{kw:'fb', s:10}],   // free-body words beat Newton's "mass/force" and Kinematics' "lift"
formula:'ΣF = m·a',
params:{ m1:{l:'p.m1',u:'kg',min:0.5,max:500,step:0.5,kind:'mass'}, m2:{l:'p.m2',u:'kg',min:0.5,max:500,step:0.5,kind:'mass'},
         F:{l:'p.F',u:'N',min:0,max:20000,step:10,kind:'force'}, mu:{l:'p.mu',u:'',min:0,max:0.8,step:0.01} },
examples:[
  {id:'pulley',set:{m1:4,m2:2,F:0,mu:0.2}},
  {id:'atwood',set:{m1:3,m2:5,F:0,mu:0}},
  {id:'lift',set:{m1:60,m2:440,F:5400,mu:0}},
  {id:'boxes',set:{m1:20,m2:10,F:150,mu:0.3}}
],
calc(p){ return {M:(+p.m1||0)+(+p.m2||0)}; },   // the rest depends on the example: see full()
full(p,ex){ const id=idOf(ex), m1=Math.max(+p.m1||0,0.01), m2=Math.max(+p.m2||0,0.01), F=Math.max(+p.F||0,0), mu=clamp(+p.mu||0,0,1), M=m1+m2, W1=m1*G, W2=m2*G;
  const o={id,m1,m2,F,mu,M,W1,W2,a:0,as:0,dir:0,T:0,N1:W1,N2:W2,f1:0,f2:0,fd:-1,P:0,still:false,N:0,kg:0};
  if(id==='pulley'){ const D=W2-F, fm=mu*W1; if(Math.abs(D)<=fm){ o.still=true; o.f1=Math.abs(D); } else { o.dir=Math.sign(D); o.f1=fm; o.a=(Math.abs(D)-fm)/M; }
    o.fd=D>=0?-1:1; o.as=o.dir*o.a; o.T=m2*(G-o.as); }
  else if(id==='atwood'){ o.as=(W2-W1-F)/M; o.a=Math.abs(o.as); o.dir=Math.sign(o.as); o.still=o.a<1e-9; o.T=m2*(G-o.as); }
  else if(id==='lift'){ o.as=F/M-G; o.a=Math.abs(o.as); o.dir=Math.sign(o.as); o.still=o.a<1e-9; o.N=Math.max(0,m1*(G+o.as)); o.kg=o.N/G; o.N1=o.N; o.T=F; }
  else { const fr=mu*M*G; if(F<=fr){ o.still=true; o.f1=Math.min(F,mu*W1); o.P=clamp(F-mu*W1,0,mu*W2); o.f2=o.P; }
    else { o.a=(F-fr)/M; o.as=o.a; o.dir=1; o.f1=mu*W1; o.f2=mu*W2; o.P=m2*F/M; } }
  return o; },
vals(p,r0,ex){ const r=this.full(p,ex), st=[tx('v.state'),tx(r.still?'still':'moves')], a=[tx('v.a'),fmt(r.a)+' m/s²'];
  if(r.id==='pulley') return [a,[tx('v.T'),fmt(r.T)+' N'],[tx('v.f'),fmt(r.f1)+' N'],st];
  if(r.id==='atwood') return [a,[tx('v.T'),fmt(r.T)+' N'],['m₁g · m₂g',fmt(r.W1)+' N · '+fmt(r.W2)+' N'],st];
  if(r.id==='lift') return [[tx('v.a'),fmt(r.as)+' m/s²'],[tx('v.N'),fmt(r.N)+' N'],[tx('v.kg'),fmt(r.kg)+' kg'],['m₁g',fmt(r.W1)+' N']];
  return [a,[tx('v.P'),fmt(r.P)+' N'],[tx('v.f'),fmt(r.f1+r.f2)+' N'],st]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,ex){ const r=this.full(p,ex), id=r.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const m1=fmt(r.m1), m2=fmt(r.m2), F=fmt(r.F), W1=fmt(r.W1), W2=fmt(r.W2), M=fmt(r.M), T=fmt(r.T), a=fmt(r.a), v={m1,m2,F,W1,W2,M,T,a,mu:fmt(r.mu)}, V=o=>Object.assign({},v,o);
  const fbd=S('fbd');
  if(id==='pulley'){ const D=r.W2-r.F, fm=r.mu*r.W1, net=Math.abs(D)-fm, w=V({D:fmt(Math.abs(D)),fm:fmt(fm),net:fmt(net)});
    out.push(S(r.F>0?'p1F':'p1',w));
    out.push(fbd);
    out.push(S(r.F>0?(D<0?'p2Fo':'p2F'):'p2',w));
    out.push(r.still?S('p3still',w)
      :S(r.dir>0?'p3fall':'p3up',V({D:w.D,fm:w.fm,net:w.net,q:eq(pr(fmt(Math.abs(D)))-pr(fmt(fm)),fmt(net)),q2:eq(pr(fmt(net))/r.M,a)})));
    if(r.F>1500) out.push(S('whatif'));
    out.push(S(r.still?'pTryStill':'pTry')); }
  else if(id==='atwood'){ const net=r.W2-r.W1-r.F;
    out.push(S(r.F>0?'a1F':'a1',v));
    out.push(fbd);
    const s1=r.W1+r.F, hi=Math.max(s1,r.W2), lo=Math.min(s1,r.W2), d=fmt(Math.abs(net));
    out.push(S(r.F>0?'a2F':'a2',V({s1:fmt(s1),hi:fmt(hi),lo:fmt(lo),d,q:eq(pr(fmt(hi))-pr(fmt(lo)),d)})));
    out.push(r.still?S('a3still',v)
      :S(r.dir>0?'a3down':'a3up',V({d,q:eq(pr(d)/r.M,a)})));
    if(r.F>1500) out.push(S('whatif'));
    out.push(S(r.still?'aTryStill':'aTry')); }
  else if(id==='lift'){ const W=r.M*9.8, net=r.F-W, as=fmt(Math.abs(r.as)), N=fmt(r.N);
    out.push(S(r.m1<20?'l1bag':'l1person',v));
    out.push(fbd);
    const nt=fmt(Math.abs(net));
    out.push(S('l2',V({W:fmt(W),nt,as,diff:net>=0?S('cmw',{F,W:fmt(W)}):S('wmc',{F,W:fmt(W)}),q:eq(Math.abs(pr(F)-pr(fmt(W))),nt),q2:eq(pr(nt)/r.M,as),dir:r.still?S('lSteady'):r.as>0?S('lUp'):S('lDown')})));
    out.push(r.N<=0?S('l3zero')
      :S(r.still?'l3still':r.as>0?'l3heavy':'l3light',V({s:r.as<0?'−':'+',as,N,kg:fmt(r.kg),q:eq(r.m1*(9.8+(r.as<0?-1:1)*pr(as)),N)})));
    if(r.N>0&&Math.abs(r.as)>5) out.push(S('lGentle'));
    out.push(S('lTry')); }
  else { const fr=r.mu*r.M*9.8, net=r.F-fr, w=V({fr:fmt(fr),net:fmt(net),P:fmt(r.P)});
    out.push(S('b1',w));
    out.push(fbd);
    out.push(S('b2',w));
    out.push(r.still?S('b3still',w)
      :S('b3move',Object.assign(w,{q:eq(pr(F)-pr(fmt(fr)),fmt(net)),q2:eq(pr(fmt(net))/r.M,a)})));
    if(r.F>1500) out.push(S('whatif'));
    out.push(r.still?S('bTryStill',w):S('bTry')); }
  return out; },
talk(p,r0,ex){ const r=this.full(p,ex), o={W1:fmt(r.W1),W2:fmt(r.W2),N1:fmt(r.N1),T:fmt(r.T),f:fmt(r.f1),F:fmt(r.F),N:fmt(r.N),P:fmt(r.P),f1:fmt(r.f1),f2:fmt(r.f2),a:fmt(r.id==='lift'||r.id==='atwood'?r.as:r.a),kg:fmt(r.kg)};
  return [tx('t1.'+r.id,o), (r.still&&(r.id==='pulley'||r.id==='boxes'))?tx('t2still'):tx('t2.'+r.id,o), tx('t3.'+r.id), tx('t4.'+r.id), tx('t5'), tx('t6',{N1:fmt(r.N1)})]; },
draw(c,W,H,p,r0,t,ex){
  const r=this.full(p,ex), id=r.id, done=t>=999, ink=THEME.ink, k=done?1:ease(clamp((t%5)/1.5,0.05,1)), Tm=3, tt=done?Tm:clamp(t%5,0,Tm);
  const sMax=0.5*r.a*Tm*Tm, sc=sMax>1e-9?Math.min(60,110/sMax):0, s=r.dir*0.5*r.a*tt*tt*sc;
  sky(c,W,H);
  const C={W:THEME.force,N:THEME.good,T:THEME.vel,f:THEME.fric,F:THEME.gold,P:THEME.ink};
  let F1=[], F2=[];
  if(id==='pulley'){
    c.fillStyle='#8d6e63'; c.fillRect(40,300,410,16); c.fillRect(60,316,14,184); c.fillRect(410,316,14,184); c.fillStyle=THEME.grid; c.fillRect(0,500,580,40);
    const bw=clamp(46+8*Math.sqrt(r.m1),56,120), bx=150+s, hw=clamp(26+6*Math.sqrt(r.m2),34,80), hy=330+s;
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(bx+bw,272); c.lineTo(452,272); c.moveTo(466,286); c.lineTo(466,hy); c.stroke();
    c.fillStyle='#78909c'; c.fillRect(440,282,24,8); c.fillStyle='#455a64'; c.beginPath(); c.arc(452,286,14,0,7); c.fill(); c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(452,286,4,0,7); c.fill();
    c.fillStyle='#1e88e5'; rr(c,bx,244,bw,56,6); c.fill(); c.fillStyle='#ef6c00'; rr(c,466-hw/2,hy,hw,hw,6); c.fill();
    label(c,'m₁ = '+fmt(r.m1)+' kg',bx+bw/2,228,ink,14); label(c,'m₂ = '+fmt(r.m2)+' kg',clamp(466+hw/2+60,0,560),hy+hw/2,ink,14);
    if(r.F>0){ const hx=Math.max(bx-84,18); arrow(c,bx,272,hx+14,272,C.F,null,4); c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✋',hx,272); }
    F1=[{dx:0,dy:-1,F:r.N1,col:C.N,s:'N'},{dx:0,dy:1,F:r.W1,col:C.W,s:'m₁g'},{dx:1,dy:0,F:r.T,col:C.T,s:'T',o:r.fd>0?-10:0},{dx:r.fd,dy:0,F:r.f1,col:C.f,s:'f',o:r.fd>0?10:-10},{dx:-1,dy:0,F:r.F,col:C.F,s:'F',o:10}];
    F2=[{dx:0,dy:-1,F:r.T,col:C.T,s:'T'},{dx:0,dy:1,F:r.W2,col:C.W,s:'m₂g'}];
  } else if(id==='atwood'){
    c.fillStyle='#6d4c41'; c.fillRect(170,140,220,14); c.fillRect(274,154,12,20); c.fillStyle=THEME.grid; c.fillRect(0,515,580,25);
    c.fillStyle='#455a64'; c.beginPath(); c.arc(280,190,45,0,7); c.fill(); c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(280,190,8,0,7); c.fill();
    const y1=345-0.9*s, y2=345+0.9*s, b=m=>clamp(28+5*Math.sqrt(m),34,64);
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.arc(280,190,45,Math.PI,0); c.moveTo(235,190); c.lineTo(235,y1); c.moveTo(325,190); c.lineTo(325,y2); c.stroke();
    [[235,y1,b(r.m1),'#1e88e5','m₁ = '+fmt(r.m1)+' kg',-1],[325,y2,b(r.m2),'#ef6c00','m₂ = '+fmt(r.m2)+' kg',1]].forEach(([x,y,w,col,txt,sd])=>{
      c.fillStyle=col; c.beginPath(); c.moveTo(x-w/2,y+8); c.lineTo(x+w/2,y+8); c.lineTo(x+w/2-8,y+8+w); c.lineTo(x-w/2+8,y+8+w); c.closePath(); c.fill();
      c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.arc(x,y+8,w/2,Math.PI,0); c.stroke(); label(c,txt,x+sd*(w/2+62),y+20+w/2,ink,14); });
    if(r.F>0){ const yb=y1+8+b(r.m1); arrow(c,235,yb,235,yb+50,C.F,null,4); c.font='24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✋',235,Math.min(yb+66,525)); }
    F1=[{dx:0,dy:-1,F:r.T,col:C.T,s:'T'},{dx:0,dy:1,F:r.W1,col:C.W,s:'m₁g',o:-10},{dx:0,dy:1,F:r.F,col:C.F,s:'F',o:10}];
    F2=[{dx:0,dy:-1,F:r.T,col:C.T,s:'T'},{dx:0,dy:1,F:r.W2,col:C.W,s:'m₂g'}];
  } else if(id==='lift'){
    c.fillStyle=THEME.grid; c.fillRect(226,0,8,H); c.fillRect(516,0,8,H);
    const top=200-s; c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(375,0); c.lineTo(375,top); c.stroke();
    c.fillStyle='#b0bec5'; rr(c,246,top,258,230,8); c.fill(); c.fillStyle='#eceff1'; c.fillRect(256,top+10,238,210);
    c.fillStyle='#546e7a'; rr(c,340,top+204,70,14,4); c.fill(); person(c,375,top+204,1.25,'#6a1b9a');
    c.fillStyle='#263238'; rr(c,262,top+150,68,30,5); c.fill(); c.save(); c.font='700 14px '+CF; c.fillStyle='#69f0ae'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(r.kg)+' kg',296,top+165,62); c.restore();
    label(c,'F = '+fmt(r.F)+' N',375+70,Math.max(top-30,20),C.F,14); label(c,r.as>1e-9?'a ↑':r.as<-1e-9?'a ↓':'a = 0',470,top+40,ink,15);
    F1=[{dx:0,dy:-1,F:r.N,col:C.N,s:'N'},{dx:0,dy:1,F:r.W1,col:C.W,s:'m₁g'}];
    F2=[{dx:0,dy:-1,F:r.F,col:C.F,s:'F'},{dx:0,dy:1,F:r.W2,col:C.W,s:'m₂g',o:-10},{dx:0,dy:1,F:r.N,col:C.N,s:'N',o:10}];
  } else {
    c.fillStyle='#a1887f'; c.fillRect(0,430,580,110); c.fillStyle='rgba(0,0,0,0.12)'; for(let i=0;i<580;i+=48) c.fillRect(i,430,2,110);
    const w1=clamp(48+6*Math.sqrt(r.m1),56,120), w2=clamp(48+6*Math.sqrt(r.m2),56,120), x1=140+s;
    c.fillStyle='#c98b4a'; rr(c,x1,430-w1,w1,w1,6); c.fill(); c.fillStyle='#8d6e63'; rr(c,x1+w1,430-w2,w2,w2,6); c.fill();
    label(c,'m₁',x1+w1/2,430-w1/2,'#fff',16); label(c,'m₂',x1+w1+w2/2,430-w2/2,'#fff',16);
    person(c,x1-30,430,1.15,ink,'push'); arrow(c,x1-6,430-w1-26,x1+60,430-w1-26,C.F,null,4); label(c,'F = '+fmt(r.F)+' N',x1+30,430-w1-48,C.F,14);
    label(c,'m₁ = '+fmt(r.m1)+' kg · m₂ = '+fmt(r.m2)+' kg',290,470,ink,14); label(c,'μ = '+fmt(r.mu),290,500,ink,14);
    F1=[{dx:0,dy:-1,F:r.N1,col:C.N,s:'N₁'},{dx:0,dy:1,F:r.W1,col:C.W,s:'m₁g'},{dx:1,dy:0,F:r.F,col:C.F,s:'F'},{dx:-1,dy:0,F:r.P,col:C.P,s:'P',o:-10},{dx:-1,dy:0,F:r.f1,col:C.f,s:'f₁',o:10}];
    F2=[{dx:0,dy:-1,F:r.N2,col:C.N,s:'N₂'},{dx:0,dy:1,F:r.W2,col:C.W,s:'m₂g'},{dx:1,dy:0,F:r.P,col:C.P,s:'P'},{dx:-1,dy:0,F:r.f2,col:C.f,s:'f₂'}];
  }
  fbdPanel(c,596,96,350,212,tx('b1.'+id),'#1e88e5',F1,k);
  fbdPanel(c,596,318,350,212,tx('b2.'+id),id==='boxes'?'#8d6e63':id==='lift'?'#78909c':'#ef6c00',F2,k);
  label(c,tx('c.fbd'),771,70,THEME.muted,15);
  const L=[id==='lift'?'a = '+fmt(r.as)+' m/s²':'a = '+fmt(r.a)+' m/s²'];
  if(id==='pulley'||id==='atwood') L.push('T = '+fmt(r.T)+' N'); if(id==='lift') L.push('N = '+fmt(r.N)+' N'); if(id==='boxes') L.push('P = '+fmt(r.P)+' N');
  if(r.still&&(id==='pulley'||id==='boxes')) L.push(tx('c.still'));
  readout(c,L,14,12);
},
problems(p,r0,ex){ const r=this.full(p,ex), id=r.id; let cur;
  if(id==='pulley'){ const D=r.W2-r.F, fm=r.mu*r.W1;
    cur={from:true,q:tx('q1.pulley',{m1:fmt(r.m1),m2:fmt(r.m2),mu:fmt(r.mu),F:fmt(r.F)}),steps:[`m₂g − F = ${fmt(r.W2)} − ${fmt(r.F)} = ${fmt(D)} N ;  μm₁g = ${fmt(fm)} N`,
      r.still?tx('s.still'):`a = (${fmt(Math.abs(D))} − ${fmt(fm)}) ÷ (${fmt(r.m1)} + ${fmt(r.m2)}) = ${fmt(r.a)} m/s²`,`T = m₂(g − a) = ${fmt(r.m2)} × (9.8 − (${fmt(r.as)}))`],ans:`a = ${fmt(r.a)} m/s² · T = ${fmt(r.T)} N`}; }
  else if(id==='atwood'){
    cur={from:true,q:tx('q1.atwood',{m1:fmt(r.m1),m2:fmt(r.m2),F:fmt(r.F)}),steps:[`a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = (${fmt(r.W2)} − ${fmt(r.W1)} − ${fmt(r.F)}) ÷ ${fmt(r.M)} = ${fmt(r.as)} m/s²`,
      `T = m₂(g − a) = ${fmt(r.m2)} × (9.8 − (${fmt(r.as)}))`],ans:`a = ${fmt(r.a)} m/s² · T = ${fmt(r.T)} N`}; }
  else if(id==='lift'){
    cur={from:true,q:tx('q1.lift',{m1:fmt(r.m1),m2:fmt(r.m2),F:fmt(r.F)}),steps:[`a = F ÷ (m₁ + m₂) − g = ${fmt(r.F)} ÷ ${fmt(r.M)} − 9.8 = ${fmt(r.as)} m/s²`,
      `N = m₁(g + a) = ${fmt(r.m1)} × ${fmt(G+r.as)} = ${fmt(r.N)} N`,`${fmt(r.N)} ÷ 9.8 = ${fmt(r.kg)} kg`],ans:`a = ${fmt(r.as)} m/s² · N = ${fmt(r.N)} N`}; }
  else { const fr=r.mu*r.M*G;
    cur={from:true,q:tx('q1.boxes',{m1:fmt(r.m1),m2:fmt(r.m2),mu:fmt(r.mu),F:fmt(r.F)}),steps:[`μ(m₁ + m₂)g = ${fmt(r.mu)} × ${fmt(r.M)} × 9.8 = ${fmt(fr)} N`,
      r.still?tx('s.still'):`a = (${fmt(r.F)} − ${fmt(fr)}) ÷ ${fmt(r.M)} = ${fmt(r.a)} m/s²`,r.still?`P = F − μm₁g → ${fmt(r.P)} N`:`P = m₂(a + μg) = ${fmt(r.m2)} × (${fmt(r.a)} + ${fmt(r.mu*G)})`],ans:`a = ${fmt(r.a)} m/s² · P = ${fmt(r.P)} N`}; }
  const m1=pick([2,3,4,6]), m2=pick([1,2,3]), a2=m2*G/(m1+m2);
  const q2={q:tx('q2',{m1,m2}),steps:[`a = m₂g ÷ (m₁ + m₂) = ${fmt(m2*G)} ÷ ${m1+m2} = ${fmt(a2)} m/s²`,`T = m₁a = ${m1} × ${fmt(a2)}`],ans:`a = ${fmt(a2)} m/s² · T = ${fmt(m1*a2)} N`};
  const [x3,y3]=pick([[2,3],[3,5],[4,6],[5,7]]), a3=(y3-x3)*G/(x3+y3);
  const q3={q:tx('q3',{m1:x3,m2:y3}),steps:[`a = (m₂ − m₁)g ÷ (m₁ + m₂) = ${y3-x3} × 9.8 ÷ ${x3+y3} = ${fmt(a3)} m/s²`,`T = 2m₁m₂g ÷ (m₁ + m₂) = 2 × ${x3} × ${y3} × 9.8 ÷ ${x3+y3}`],ans:`a = ${fmt(a3)} m/s² · T = ${fmt(2*x3*y3*G/(x3+y3))} N`};
  const m4=pick([40,50,60]), a4=pick([1,2,2.5]), up=pick([1,-1]), N4=m4*(G+up*a4);
  const q4={q:tx('q4',{m:m4,a:a4,d:tx(up>0?'up':'down')}),steps:[tx('s4a'),`N = m(g ${up>0?'+':'−'} a) = ${m4} × ${fmt(G+up*a4)} = ${fmt(N4)} N`],ans:tx('a4',{N:fmt(N4),kg:fmt(N4/G)})};
  const F5=pick([30,60,90]), b1=pick([2,4,5]), b2=pick([1,2,3]), a5=F5/(b1+b2);
  const q5={q:tx('q5',{F:F5,m1:b1,m2:b2}),steps:[`a = F ÷ (m₁ + m₂) = ${F5} ÷ ${b1+b2} = ${fmt(a5)} m/s²`,`P = m₂a = ${b2} × ${fmt(a5)}`],ans:`a = ${fmt(a5)} m/s² · P = ${fmt(b2*a5)} N`};
  const m6=pick([5,10,20]), th6=pick([20,30,40]);
  const q6={q:tx('q6',{m:m6,th:th6}),steps:[tx('s6a'),`N = ${m6} × 9.8 × cos ${th6}° = ${fmt(m6*G*Math.cos(th6*RAD))} N ;  f = ${m6} × 9.8 × sin ${th6}° = ${fmt(m6*G*Math.sin(th6*RAD))} N`],ans:`N = ${fmt(m6*G*Math.cos(th6*RAD))} N · f = ${fmt(m6*G*Math.sin(th6*RAD))} N`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const ms=x.byKind('mass'), fs=x.byKind('force');
  const ml=ms.map(n=>n.v*n.f); if(x.ex&&x.ex.id==='lift'&&ml.length>1) ml.sort((a,b)=>a-b);   // in a lift the person is lighter than the cabin
  if(ml.length) setP('m1',ml[0]); if(ml.length>1) setP('m2',ml[1]); if(fs[0]) setP('F',fs[0].v*fs[0].f);
  const m=/(?:μ|\bmu\b)\s*=?\s*(\d*\.?\d+)/.exec(q);
  if(m){ const v=+m[1]; setP('mu',v); nums.filter(n=>!n.kind&&Math.abs(n.v-v)<1e-9).forEach(n=>n.kind='used'); }
  else if(x.has(q,x.KW.smooth||[])) setP('mu',0,tx('und.smooth'));
},
tests:[
  ["en","free-body diagram: a 4 kg block on a table tied over a pulley to a 2 kg hanging mass, μ = 0.2","pulley",{"m1":4,"m2":2,"mu":0.2}],
  ["en","atwood machine: buckets of 3 kg and 5 kg over a pulley, find the tension","atwood",{"m1":3,"m2":5}],
  ["en","apparent weight: a 60 kg person on a weighing scale in a 440 kg lift, the cable pulls with 5400 N","lift",{"m1":60,"m2":440,"F":5400}],
  ["en","contact force between two boxes of 20 kg and 10 kg pushed with 150 N, μ = 0.3","boxes",{"m1":20,"m2":10,"F":150,"mu":0.3}],
  ["es","diagrama de cuerpo libre: bloque de 4 kg sobre una mesa unido por una polea a una masa colgante de 2 kg","pulley",{"m1":4,"m2":2}],
  ["es","máquina de atwood con cubos de 3 kg y 5 kg","atwood",{"m1":3,"m2":5}],
  ["hi","मुक्त पिंड आरेख: 440 किलो की लिफ्ट में तौल मशीन पर 60 किलो का व्यक्ति, केबल का बल 5400 न्यूटन","lift",{"m1":60,"m2":440,"F":5400}],
  ["hi","संपर्क बल: 20 किलो और 10 किलो के दो बक्से 150 न्यूटन से धकेले गए","boxes",{"m1":20,"m2":10,"F":150}],
  ["te","స్వేచ్ఛా వస్తు పటం: బల్లపై 4 కిలోల దిమ్మె, కప్పీ మీదుగా వేలాడే 2 కిలోల ద్రవ్యరాశి","pulley",{"m1":4,"m2":2}],
  ["ta","தனித்த பொருள் படம்: கப்பியின் மேல் 3 கிலோ, 5 கிலோ வாளிகள்","atwood",{"m1":3,"m2":5}],
  ["kn","ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರ: 440 ಕಿಲೋ ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರದ ಮೇಲೆ 60 ಕಿಲೋ ವ್ಯಕ್ತಿ","lift",{"m1":60,"m2":440}]
],
i18n:{
 en:{
   "sw.fbd":"A <b>free-body diagram</b> shows one object alone, with every push and pull on it as an arrow. If they do not balance, the leftover force speeds it up: leftover ÷ mass = <b>acceleration</b> (how fast the speed grows, in m/s²).","sw.whatif":"No person can push or pull that hard (the strongest manage about 1,500 N): just a what-if.","sw.p1":"A {m1} kg block sits on a table. A string over a pulley joins it to a {m2} kg mass hanging down. (kg: kilograms; N: newtons, how hard a pull is.)","sw.p1F":"A {m1} kg block sits on a table. A string over a pulley joins it to a {m2} kg mass hanging down, and a hand pulls the block back with {F} N. (kg: kilograms; N: newtons, how hard a pull is.)","sw.p2":"The hanging weight pulls with {m2} × 9.8 = {W2} N. Friction (the table rubbing) can hold back up to {mu} × {W1} = {fm} N.","sw.p2F":"The hanging weight pulls with {m2} × 9.8 = {W2} N; minus the hand's {F} N leaves {D} N. Friction (the table rubbing) can hold back up to {mu} × {W1} = {fm} N.","sw.p2Fo":"The hanging weight pulls with {m2} × 9.8 = {W2} N; minus the hand's {F} N leaves {D} N the other way. Friction (the table rubbing) can hold back up to {mu} × {W1} = {fm} N.","sw.p3still":"{D} N is not more than {fm} N, so <b>nothing moves</b>. The string holds T = {T} N.","sw.p3fall":"Leftover: {D} − {fm} {q} {net} N, shared by both masses: {net} ÷ {M} {q2} <b>{a} m/s²</b>. The string pulls with T = {T} N, less than the hanging weight because that mass is falling.","sw.p3up":"Leftover: {D} − {fm} {q} {net} N, shared by both masses: {net} ÷ {M} {q2} <b>{a} m/s²</b>. The string pulls with T = {T} N, while the hand drags the hanging mass up.","sw.pTryStill":"Try it: lower the friction slider (μ) until the blocks start to move.","sw.pTry":"Try it: raise the friction slider (μ) until the board shows \"at rest\" and the arrows balance.","sw.a1":"Two buckets hang from one rope over a pulley: bucket m₁ is {m1} kg and bucket m₂ is {m2} kg. (kg: kilograms; N: newtons, how hard a pull is.)","sw.a1F":"Two buckets hang from one rope over a pulley: bucket m₁ is {m1} kg and bucket m₂ is {m2} kg, and a hand pulls bucket m₁ down with {F} N. (kg: kilograms; N: newtons, how hard a pull is.)","sw.a2":"Weights: {m1} × 9.8 = {W1} N and {m2} × 9.8 = {W2} N. Difference: {hi} − {lo} {q} {d} N.","sw.a2F":"Weights: {m1} × 9.8 = {W1} N and {m2} × 9.8 = {W2} N. Side m₁ pulls {W1} + {F} = {s1} N. Difference: {hi} − {lo} {q} {d} N.","sw.a3still":"The pulls <b>balance</b>, so nothing speeds up. The rope holds T = {T} N.","sw.a3down":"That {d} N moves both buckets: {d} ÷ {M} {q} <b>{a} m/s²</b>, with bucket m₂ going <b>down</b>. The rope pulls with T = {T} N.","sw.a3up":"That {d} N moves both buckets: {d} ÷ {M} {q} <b>{a} m/s²</b>, with bucket m₂ going <b>up</b>. The rope pulls with T = {T} N.","sw.aTryStill":"Try it: make one bucket heavier and watch the buckets start to move.","sw.aTry":"Try it: make the two masses equal and watch the acceleration become 0.","sw.l1bag":"A {m1} kg bag stands on a weighing scale in a lift. The cabin is {m2} kg and the cable pulls up with {F} N (newtons: how hard a pull is).","sw.l1person":"A {m1} kg person stands on a weighing scale in a lift. The cabin is {m2} kg and the cable pulls up with {F} N (newtons: how hard a pull is).","sw.cmw":"Cable minus weight: {F} − {W}","sw.wmc":"Weight minus cable: {W} − {F}","sw.l2":"Total weight: {M} × 9.8 = {W} N. {diff} {q} {nt} N, so a = {nt} ÷ {M} {q2} <b>{as} m/s²</b> {dir}","sw.lSteady":"(steady speed).","sw.lUp":"pointing <b>up</b>.","sw.lDown":"pointing <b>down</b> (the board shows a minus sign).","sw.l3zero":"The scale reads <b>0</b>: the person and lift fall together, so the person feels weightless. Real lifts have brakes, so this is just a what-if.","sw.l3still":"The scale pushes up with {m1} × (9.8 {s} {as}) {q} {N} N, so it reads <b>{kg} kg</b>, the real mass.","sw.l3heavy":"The scale pushes up with {m1} × (9.8 {s} {as}) {q} {N} N, so it reads <b>{kg} kg</b>: heavier than the real {m1} kg.","sw.l3light":"The scale pushes up with {m1} × (9.8 {s} {as}) {q} {N} N, so it reads <b>{kg} kg</b>: lighter than the real {m1} kg.","sw.lGentle":"Real lifts speed up gently, under about 2 m/s², so this is just a what-if.","sw.lTry":"Try it: lower the cable force F and watch the green N arrow on the person shrink: the scale reads less.","sw.b1":"You push a {m1} kg box (m₁) with {F} N (newtons: how hard you push), and it pushes a {m2} kg box (m₂) in front of it. The floor's grip number is {mu} (0 = ice, 0.8 = very grippy).","sw.b2":"Friction on both boxes together: {mu} × {M} × 9.8 = {fr} N.","sw.b3still":"Your {F} N is not more than {fr} N, so <b>nothing moves</b>.","sw.b3move":"Leftover: {F} − {fr} {q} {net} N, so a = {net} ÷ {M} {q2} <b>{a} m/s²</b>. Box m₁ pushes box m₂ with {P} N.","sw.bTryStill":"Try it: raise the push F above {fr} N and watch the boxes slide.","sw.bTry":"Try it: swap the two masses and watch the contact force P between the boxes change.",
  "name":"Free-Body Diagrams: Tension, Normal Force & Connected Bodies",
  "fsub":"isolate one body, draw every force acting on it (weight mg, normal force N, tension T, friction f, applied force F), then ΣF = m·a for that body",
  "idea":"A free-body diagram shows one body on its own with every force that acts on it. Treat connected bodies one at a time: the string tension or the contact force between them appears in both diagrams, in opposite directions (third law).",
  "p.m1":"mass m₁","p.m2":"mass m₂","p.F":"applied force F","p.mu":"friction coefficient μ",
  "ex.pulley":"🧪 Block on a table pulled by a hanging mass","ex.atwood":"🪣 Two buckets over a pulley","ex.lift":"🛗 Weighing scale in a lift","ex.boxes":"📦 Pushing two boxes in contact",
  "b1.pulley":"block m₁","b2.pulley":"hanging mass m₂","b1.atwood":"bucket m₁","b2.atwood":"bucket m₂","b1.lift":"person m₁","b2.lift":"lift cabin m₂","b1.boxes":"box m₁","b2.boxes":"box m₂",
  "v.a":"acceleration a","v.T":"string tension T","v.f":"friction f","v.N":"normal force on the person N","v.kg":"scale reading","v.P":"contact force P","v.state":"what happens","still":"stays at rest","moves":"moves",
  "t1.pulley":"Block m₁: weight {W1} N down, normal force {N1} N up, tension {T} N towards the pulley, friction {f} N against the motion (and the hand's {F} N back). Hanging mass m₂: weight {W2} N down, tension {T} N up.",
  "t1.atwood":"Bucket m₁: weight {W1} N down, tension {T} N up, plus the hand's {F} N down. Bucket m₂: weight {W2} N down, tension {T} N up. A light string over a smooth pulley has the same tension all along.",
  "t1.lift":"Person: weight {W1} N down and the scale's normal force {N} N up. Cabin: cable pull {F} N up, its own weight {W2} N down and the person's push {N} N down (third law).",
  "t1.boxes":"Box m₁: push {F} N forward, contact force {P} N back from box m₂, friction {f1} N back. Box m₂: contact force {P} N forward, friction {f2} N back. Each box: weight down, normal force up.",
  "t2.pulley":"Both bodies together: a = (net pull − friction) ÷ (m₁ + m₂) = {a} m/s². Then the FBD of m₂ alone (m₂g − T = m₂a) gives T = {T} N.",
  "t2.atwood":"Both buckets together: a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = {a} m/s² (+ when m₂ goes down). The FBD of m₂ alone gives T = m₂(g − a) = {T} N.",
  "t2.lift":"Whole lift: F − (m₁ + m₂)g = (m₁ + m₂)a gives a = {a} m/s² (up is +). Person alone: N − m₁g = m₁a gives N = {N} N, so the scale reads {kg} kg.",
  "t2.boxes":"Both boxes: a = (F − μ(m₁ + m₂)g) ÷ (m₁ + m₂) = {a} m/s². Box m₂ alone: P − μm₂g = m₂a gives P = {P} N.",
  "t2still":"The pull cannot beat the largest static friction, so nothing moves: a = 0 and the forces in every free-body diagram add up to zero.",
  "t3.pulley":"Ask: is the tension equal to the hanging weight m₂g? (Only when nothing accelerates; while m₂ falls, T is smaller.)",
  "t3.atwood":"Ask: why must the tension lie between m₁g and m₂g when the buckets move?",
  "t3.lift":"Ask: when does the scale read less than your real weight? (When the lift accelerates downward.) And if the cable broke? (N = 0: you would feel weightless.)",
  "t3.boxes":"Ask: is the contact force bigger when you push the heavy box into the light one, or the light box into the heavy one?",
  "t4.pulley":"This is the school lab set-up for measuring friction: add slotted masses to m₂ until the block just starts to slide; then μ = m₂ ÷ m₁.",
  "t4.atwood":"At a well or a building site, a counterweight on the other side of the pulley means the worker only has to supply the difference in weight.",
  "t4.lift":"Lifts use a counterweight so the motor lifts only the difference. You feel heavier as the lift starts going up and lighter as it starts going down.",
  "t4.boxes":"Pushing a row of boxes or a train of coaches: each coupling carries only the force needed to accelerate what is behind it.",
  "t5":"How to draw a free-body diagram: pick one body, draw it as a box or dot, and draw every force acting ON it (weight, normal force, tension, friction, applied push). Leave out the forces it exerts on others. Then write ΣF = ma along each direction.",
  "t6":"The normal force is not always mg: it is whatever push the surface must give so that the body does not sink into it. Here the normal force on body 1 is {N1} N; in a lift it is m(g + a).",
  "q1.pulley":"On the board: a {m1} kg block on a table (μ = {mu}) is tied over a pulley to a {m2} kg hanging mass; a hand pulls the block back with {F} N. Find the acceleration and the tension. (g = 9.8 m/s²)",
  "q1.atwood":"On the board: buckets of {m1} kg and {m2} kg hang over a smooth pulley; a hand pulls down on the {m1} kg bucket with {F} N. Find the acceleration and the tension. (g = 9.8 m/s²)",
  "q1.lift":"On the board: a {m1} kg person stands on a scale in a {m2} kg lift; the cable pulls up with {F} N. Find the acceleration and the normal force on the person. (g = 9.8 m/s²)",
  "q1.boxes":"On the board: boxes of {m1} kg and {m2} kg touch on a floor with μ = {mu}; a push of {F} N acts on the first. Find the acceleration and the contact force between them. (g = 9.8 m/s²)",
  "s.still":"The push is not more than the largest friction, so a = 0",
  "q2":"A {m1} kg trolley on a smooth table is tied over a pulley to a {m2} kg hanging mass. Find the acceleration and the string tension. (g = 9.8 m/s²)",
  "q3":"In an Atwood machine, masses of {m1} kg and {m2} kg hang over a light, smooth pulley. Find the acceleration and the tension. (g = 9.8 m/s²)",
  "q4":"A {m} kg student stands on a weighing scale in a lift that accelerates {d} at {a} m/s². What does the scale show? (g = 9.8 m/s²)",
  "up":"upward","down":"downward",
  "s4a":"FBD of the student: N up, mg down; N − mg = m × a (up is +)",
  "a4":"N = {N} N, the scale shows {kg} kg",
  "q5":"A push of {F} N moves blocks of {m1} kg and {m2} kg, touching each other, across a smooth floor. Find the acceleration and the force between the blocks.",
  "q6":"A {m} kg box rests on a slope of {th}° without sliding. Draw its free-body diagram and find the normal force and the friction force. (g = 9.8 m/s²)",
  "s6a":"Along the slope: f = mg sin θ; at right angles to the slope: N = mg cos θ",
  "und.smooth":"smooth: μ = 0",
  "c.fbd":"free-body diagrams","c.still":"at rest"
 },
 es:{
   "sw.fbd":"Un <b>diagrama de cuerpo libre</b> muestra un objeto solo, con cada empuje y tirón sobre él como una flecha. Si no se equilibran, la fuerza que sobra lo acelera: lo que sobra ÷ masa = <b>aceleración</b> (lo rápido que crece la velocidad, en m/s²).","sw.whatif":"Ninguna persona puede empujar o tirar tan fuerte (los más fuertes logran unos 1,500 N): es solo un \"¿y si…?\".","sw.p1":"Un bloque de {m1} kg está sobre una mesa. Una cuerda que pasa por una polea lo une a una masa de {m2} kg que cuelga. (kg: kilogramos; N: newtons, lo fuerte que es un tirón.)","sw.p1F":"Un bloque de {m1} kg está sobre una mesa. Una cuerda que pasa por una polea lo une a una masa de {m2} kg que cuelga, y una mano tira del bloque hacia atrás con {F} N. (kg: kilogramos; N: newtons, lo fuerte que es un tirón.)","sw.p2":"El peso que cuelga tira con {m2} × 9.8 = {W2} N. La fricción (el roce de la mesa) puede frenar hasta {mu} × {W1} = {fm} N.","sw.p2F":"El peso que cuelga tira con {m2} × 9.8 = {W2} N; quitando los {F} N de la mano quedan {D} N. La fricción (el roce de la mesa) puede frenar hasta {mu} × {W1} = {fm} N.","sw.p2Fo":"El peso que cuelga tira con {m2} × 9.8 = {W2} N; quitando los {F} N de la mano quedan {D} N hacia el otro lado. La fricción (el roce de la mesa) puede frenar hasta {mu} × {W1} = {fm} N.","sw.p3still":"{D} N no es más que {fm} N, así que <b>nada se mueve</b>. La cuerda aguanta T = {T} N.","sw.p3fall":"Lo que sobra: {D} − {fm} {q} {net} N, repartido entre las dos masas: {net} ÷ {M} {q2} <b>{a} m/s²</b>. La cuerda tira con T = {T} N, menos que el peso que cuelga porque esa masa está cayendo.","sw.p3up":"Lo que sobra: {D} − {fm} {q} {net} N, repartido entre las dos masas: {net} ÷ {M} {q2} <b>{a} m/s²</b>. La cuerda tira con T = {T} N, mientras la mano sube la masa que cuelga.","sw.pTryStill":"Pruébalo: baja el deslizador de fricción (μ) hasta que los bloques empiecen a moverse.","sw.pTry":"Pruébalo: sube el deslizador de fricción (μ) hasta que el tablero diga \"en reposo\" y las flechas se equilibren.","sw.a1":"Dos cubos cuelgan de una cuerda que pasa por una polea: el cubo m₁ tiene {m1} kg y el cubo m₂ tiene {m2} kg. (kg: kilogramos; N: newtons, lo fuerte que es un tirón.)","sw.a1F":"Dos cubos cuelgan de una cuerda que pasa por una polea: el cubo m₁ tiene {m1} kg y el cubo m₂ tiene {m2} kg, y una mano tira del cubo m₁ hacia abajo con {F} N. (kg: kilogramos; N: newtons, lo fuerte que es un tirón.)","sw.a2":"Pesos: {m1} × 9.8 = {W1} N y {m2} × 9.8 = {W2} N. Diferencia: {hi} − {lo} {q} {d} N.","sw.a2F":"Pesos: {m1} × 9.8 = {W1} N y {m2} × 9.8 = {W2} N. El lado m₁ tira {W1} + {F} = {s1} N. Diferencia: {hi} − {lo} {q} {d} N.","sw.a3still":"Los tirones se <b>equilibran</b>, así que nada se acelera. La cuerda aguanta T = {T} N.","sw.a3down":"Esos {d} N mueven los dos cubos: {d} ÷ {M} {q} <b>{a} m/s²</b>, con el cubo m₂ yendo hacia <b>abajo</b>. La cuerda tira con T = {T} N.","sw.a3up":"Esos {d} N mueven los dos cubos: {d} ÷ {M} {q} <b>{a} m/s²</b>, con el cubo m₂ yendo hacia <b>arriba</b>. La cuerda tira con T = {T} N.","sw.aTryStill":"Pruébalo: haz un cubo más pesado y mira cómo los cubos empiezan a moverse.","sw.aTry":"Pruébalo: iguala las dos masas y mira cómo la aceleración se vuelve 0.","sw.l1bag":"Una bolsa de {m1} kg está sobre una báscula dentro de un ascensor. La cabina tiene {m2} kg y el cable tira hacia arriba con {F} N (newtons: lo fuerte que es un tirón).","sw.l1person":"Una persona de {m1} kg está de pie sobre una báscula dentro de un ascensor. La cabina tiene {m2} kg y el cable tira hacia arriba con {F} N (newtons: lo fuerte que es un tirón).","sw.cmw":"Cable menos peso: {F} − {W}","sw.wmc":"Peso menos cable: {W} − {F}","sw.l2":"Peso total: {M} × 9.8 = {W} N. {diff} {q} {nt} N, así que a = {nt} ÷ {M} {q2} <b>{as} m/s²</b> {dir}","sw.lSteady":"(velocidad constante).","sw.lUp":"hacia <b>arriba</b>.","sw.lDown":"hacia <b>abajo</b> (el tablero muestra un signo menos).","sw.l3zero":"La báscula marca <b>0</b>: la persona y el ascensor caen juntos, así que la persona se siente sin peso. Los ascensores de verdad tienen frenos, así que esto es solo un \"¿y si…?\".","sw.l3still":"La báscula empuja hacia arriba con {m1} × (9.8 {s} {as}) {q} {N} N, así que marca <b>{kg} kg</b>, la masa real.","sw.l3heavy":"La báscula empuja hacia arriba con {m1} × (9.8 {s} {as}) {q} {N} N, así que marca <b>{kg} kg</b>: más que los {m1} kg reales.","sw.l3light":"La báscula empuja hacia arriba con {m1} × (9.8 {s} {as}) {q} {N} N, así que marca <b>{kg} kg</b>: menos que los {m1} kg reales.","sw.lGentle":"Los ascensores de verdad aceleran suavemente, menos de unos 2 m/s², así que esto es solo un \"¿y si…?\".","sw.lTry":"Pruébalo: baja la fuerza del cable F y mira cómo se encoge la flecha verde N sobre la persona: la báscula marca menos.","sw.b1":"Empujas una caja de {m1} kg (m₁) con {F} N (newtons: lo fuerte que empujas), y ella empuja una caja de {m2} kg (m₂) que tiene delante. El número de agarre del suelo es {mu} (0 = hielo, 0.8 = muy agarrado).","sw.b2":"Fricción sobre las dos cajas juntas: {mu} × {M} × 9.8 = {fr} N.","sw.b3still":"Tus {F} N no son más que {fr} N, así que <b>nada se mueve</b>.","sw.b3move":"Lo que sobra: {F} − {fr} {q} {net} N, así que a = {net} ÷ {M} {q2} <b>{a} m/s²</b>. La caja m₁ empuja la caja m₂ con {P} N.","sw.bTryStill":"Pruébalo: sube el empuje F por encima de {fr} N y mira cómo se deslizan las cajas.","sw.bTry":"Pruébalo: intercambia las dos masas y mira cómo cambia la fuerza de contacto P entre las cajas.",
  "name":"Diagramas de cuerpo libre: tensión, fuerza normal y cuerpos unidos",
  "fsub":"aísla un cuerpo, dibuja toda fuerza que actúa sobre él (peso mg, normal N, tensión T, fricción f, fuerza aplicada F) y luego ΣF = m·a para ese cuerpo",
  "idea":"Un diagrama de cuerpo libre muestra un cuerpo solo, con todas las fuerzas que actúan sobre él. Los cuerpos unidos se tratan de uno en uno: la tensión de la cuerda o la fuerza de contacto entre ellos aparece en ambos diagramas, en sentidos opuestos (tercera ley).",
  "p.m1":"masa m₁","p.m2":"masa m₂","p.F":"fuerza aplicada F","p.mu":"coeficiente de fricción μ",
  "ex.pulley":"🧪 Bloque en una mesa tirado por una masa colgante","ex.atwood":"🪣 Dos cubos en una polea","ex.lift":"🛗 Báscula en un ascensor","ex.boxes":"📦 Empujar dos cajas juntas",
  "b1.pulley":"bloque m₁","b2.pulley":"masa colgante m₂","b1.atwood":"cubo m₁","b2.atwood":"cubo m₂","b1.lift":"persona m₁","b2.lift":"cabina m₂","b1.boxes":"caja m₁","b2.boxes":"caja m₂",
  "v.a":"aceleración a","v.T":"tensión de la cuerda T","v.f":"fricción f","v.N":"fuerza normal sobre la persona N","v.kg":"lectura de la báscula","v.P":"fuerza de contacto P","v.state":"qué pasa","still":"sigue en reposo","moves":"se mueve",
  "t1.pulley":"Bloque m₁: peso {W1} N hacia abajo, normal {N1} N hacia arriba, tensión {T} N hacia la polea, fricción {f} N contra el movimiento (y la mano tira {F} N hacia atrás). Masa colgante m₂: peso {W2} N abajo, tensión {T} N arriba.",
  "t1.atwood":"Cubo m₁: peso {W1} N abajo, tensión {T} N arriba, y la mano tira {F} N abajo. Cubo m₂: peso {W2} N abajo, tensión {T} N arriba. Una cuerda ligera en una polea lisa tiene la misma tensión en todo su largo.",
  "t1.lift":"Persona: peso {W1} N abajo y la normal de la báscula {N} N arriba. Cabina: tirón del cable {F} N arriba, su peso {W2} N abajo y el empuje de la persona {N} N abajo (tercera ley).",
  "t1.boxes":"Caja m₁: empuje {F} N adelante, fuerza de contacto {P} N hacia atrás desde la caja m₂, fricción {f1} N atrás. Caja m₂: contacto {P} N adelante, fricción {f2} N atrás. Cada caja: peso abajo, normal arriba.",
  "t2.pulley":"Los dos cuerpos juntos: a = (tirón neto − fricción) ÷ (m₁ + m₂) = {a} m/s². Luego el DCL de m₂ solo (m₂g − T = m₂a) da T = {T} N.",
  "t2.atwood":"Los dos cubos juntos: a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = {a} m/s² (+ cuando m₂ baja). El DCL de m₂ solo da T = m₂(g − a) = {T} N.",
  "t2.lift":"Ascensor entero: F − (m₁ + m₂)g = (m₁ + m₂)a da a = {a} m/s² (arriba es +). Persona sola: N − m₁g = m₁a da N = {N} N, así que la báscula marca {kg} kg.",
  "t2.boxes":"Las dos cajas: a = (F − μ(m₁ + m₂)g) ÷ (m₁ + m₂) = {a} m/s². Caja m₂ sola: P − μm₂g = m₂a da P = {P} N.",
  "t2still":"El tirón no supera la fricción estática máxima, así que nada se mueve: a = 0 y las fuerzas de cada diagrama suman cero.",
  "t3.pulley":"Pregunta: ¿la tensión es igual al peso colgante m₂g? (Solo si nada acelera; mientras m₂ cae, T es menor.)",
  "t3.atwood":"Pregunta: ¿por qué la tensión debe estar entre m₁g y m₂g cuando los cubos se mueven?",
  "t3.lift":"Pregunta: ¿cuándo marca la báscula menos que tu peso real? (Cuando el ascensor acelera hacia abajo.) ¿Y si se rompe el cable? (N = 0: te sentirías ingrávido.)",
  "t3.boxes":"Pregunta: ¿la fuerza de contacto es mayor si empujas la caja pesada contra la ligera, o la ligera contra la pesada?",
  "t4.pulley":"Es el montaje escolar para medir la fricción: se añaden pesas a m₂ hasta que el bloque apenas empieza a deslizar; entonces μ = m₂ ÷ m₁.",
  "t4.atwood":"En un pozo o una obra, un contrapeso al otro lado de la polea hace que el obrero solo tenga que aportar la diferencia de peso.",
  "t4.lift":"Los ascensores usan contrapeso, así el motor solo levanta la diferencia. Te sientes más pesado al arrancar hacia arriba y más ligero al arrancar hacia abajo.",
  "t4.boxes":"Al empujar una fila de cajas o un tren de vagones, cada enganche lleva solo la fuerza necesaria para acelerar lo que va detrás.",
  "t5":"Cómo dibujar un diagrama de cuerpo libre: elige un cuerpo, dibújalo como caja o punto y dibuja toda fuerza que actúa SOBRE él (peso, normal, tensión, fricción, empuje). No dibujes las fuerzas que él hace sobre otros. Después escribe ΣF = ma en cada dirección.",
  "t6":"La fuerza normal no siempre es mg: es el empuje que la superficie debe dar para que el cuerpo no se hunda en ella. Aquí la normal sobre el cuerpo 1 es {N1} N; en un ascensor es m(g + a).",
  "q1.pulley":"En la pizarra: un bloque de {m1} kg en una mesa (μ = {mu}) está unido por una polea a una masa colgante de {m2} kg; una mano tira del bloque hacia atrás con {F} N. Halla la aceleración y la tensión. (g = 9.8 m/s²)",
  "q1.atwood":"En la pizarra: cubos de {m1} kg y {m2} kg cuelgan de una polea lisa; una mano tira hacia abajo del cubo de {m1} kg con {F} N. Halla la aceleración y la tensión. (g = 9.8 m/s²)",
  "q1.lift":"En la pizarra: una persona de {m1} kg está sobre una báscula en un ascensor de {m2} kg; el cable tira hacia arriba con {F} N. Halla la aceleración y la fuerza normal sobre la persona. (g = 9.8 m/s²)",
  "q1.boxes":"En la pizarra: cajas de {m1} kg y {m2} kg se tocan sobre un piso con μ = {mu}; un empuje de {F} N actúa sobre la primera. Halla la aceleración y la fuerza de contacto entre ellas. (g = 9.8 m/s²)",
  "s.still":"El empuje no supera la fricción máxima, así que a = 0",
  "q2":"Un carrito de {m1} kg sobre una mesa lisa está unido por una polea a una masa colgante de {m2} kg. Halla la aceleración y la tensión de la cuerda. (g = 9.8 m/s²)",
  "q3":"En una máquina de Atwood cuelgan masas de {m1} kg y {m2} kg de una polea ligera y lisa. Halla la aceleración y la tensión. (g = 9.8 m/s²)",
  "q4":"Un estudiante de {m} kg está sobre una báscula en un ascensor que acelera {d} a {a} m/s². ¿Qué marca la báscula? (g = 9.8 m/s²)",
  "up":"hacia arriba","down":"hacia abajo",
  "s4a":"DCL del estudiante: N arriba, mg abajo; N − mg = m × a (arriba es +)",
  "a4":"N = {N} N, la báscula marca {kg} kg",
  "q5":"Un empuje de {F} N mueve bloques de {m1} kg y {m2} kg, en contacto, por un piso liso. Halla la aceleración y la fuerza entre los bloques.",
  "q6":"Una caja de {m} kg reposa sin deslizar en una pendiente de {th}°. Dibuja su diagrama de cuerpo libre y halla la fuerza normal y la fricción. (g = 9.8 m/s²)",
  "s6a":"A lo largo de la pendiente: f = mg sen θ; perpendicular a ella: N = mg cos θ",
  "und.smooth":"liso: μ = 0",
  "c.fbd":"diagramas de cuerpo libre","c.still":"en reposo"
 },
 hi:{
   "sw.fbd":"<b>मुक्त पिंड आरेख</b> एक वस्तु को अकेले दिखाता है, उस पर हर धक्का और खिंचाव एक तीर के रूप में। अगर वे संतुलित न हों, तो बचा हुआ बल उसकी चाल बढ़ाता है: बचा बल ÷ द्रव्यमान = <b>त्वरण</b> (चाल कितनी तेज़ी से बढ़ती है, m/s² में)।","sw.whatif":"कोई व्यक्ति इतनी ज़ोर से धकेल या खींच नहीं सकता (सबसे ताक़तवर लगभग 1,500 N तक): यह बस एक \"अगर ऐसा हो तो\" है।","sw.p1":"मेज़ पर {m1} kg का एक गुटका रखा है। घिरनी के ऊपर से जाती डोरी उसे नीचे लटके {m2} kg के द्रव्यमान से जोड़ती है। (kg: किलोग्राम; N: न्यूटन, खिंचाव कितना ज़ोरदार है।)","sw.p1F":"मेज़ पर {m1} kg का एक गुटका रखा है। घिरनी के ऊपर से जाती डोरी उसे नीचे लटके {m2} kg के द्रव्यमान से जोड़ती है, और एक हाथ गुटके को {F} N से पीछे खींचता है। (kg: किलोग्राम; N: न्यूटन, खिंचाव कितना ज़ोरदार है।)","sw.p2":"लटका भार {m2} × 9.8 = {W2} N से खींचता है। घर्षण (मेज़ की रगड़) अधिकतम {mu} × {W1} = {fm} N तक रोक सकता है।","sw.p2F":"लटका भार {m2} × 9.8 = {W2} N से खींचता है; हाथ के {F} N घटाने पर {D} N बचता है। घर्षण (मेज़ की रगड़) अधिकतम {mu} × {W1} = {fm} N तक रोक सकता है।","sw.p2Fo":"लटका भार {m2} × 9.8 = {W2} N से खींचता है; हाथ के {F} N घटाने पर {D} N उल्टी दिशा में बचता है। घर्षण (मेज़ की रगड़) अधिकतम {mu} × {W1} = {fm} N तक रोक सकता है।","sw.p3still":"{D} N, {fm} N से ज़्यादा नहीं है, इसलिए <b>कुछ नहीं हिलता</b>। डोरी T = {T} N थामे रहती है।","sw.p3fall":"बचा बल: {D} − {fm} {q} {net} N, दोनों द्रव्यमानों में बँटा: {net} ÷ {M} {q2} <b>{a} m/s²</b>। डोरी T = {T} N से खींचती है, जो लटके भार से कम है क्योंकि वह द्रव्यमान गिर रहा है।","sw.p3up":"बचा बल: {D} − {fm} {q} {net} N, दोनों द्रव्यमानों में बँटा: {net} ÷ {M} {q2} <b>{a} m/s²</b>। डोरी T = {T} N से खींचती है, जबकि हाथ लटके द्रव्यमान को ऊपर घसीटता है।","sw.pTryStill":"करके देखो: घर्षण स्लाइडर (μ) तब तक घटाओ जब तक गुटके चलने न लगें।","sw.pTry":"करके देखो: घर्षण स्लाइडर (μ) तब तक बढ़ाओ जब तक बोर्ड \"विराम में\" न दिखाए और तीर संतुलित न हो जाएँ।","sw.a1":"घिरनी के ऊपर से जाती एक रस्सी से दो बाल्टियाँ लटकी हैं: बाल्टी m₁ {m1} kg की और बाल्टी m₂ {m2} kg की है। (kg: किलोग्राम; N: न्यूटन, खिंचाव कितना ज़ोरदार है।)","sw.a1F":"घिरनी के ऊपर से जाती एक रस्सी से दो बाल्टियाँ लटकी हैं: बाल्टी m₁ {m1} kg की और बाल्टी m₂ {m2} kg की है, और एक हाथ बाल्टी m₁ को {F} N से नीचे खींचता है। (kg: किलोग्राम; N: न्यूटन, खिंचाव कितना ज़ोरदार है।)","sw.a2":"भार: {m1} × 9.8 = {W1} N और {m2} × 9.8 = {W2} N। अंतर: {hi} − {lo} {q} {d} N।","sw.a2F":"भार: {m1} × 9.8 = {W1} N और {m2} × 9.8 = {W2} N। m₁ वाली तरफ़ {W1} + {F} = {s1} N खींचती है। अंतर: {hi} − {lo} {q} {d} N।","sw.a3still":"खिंचाव <b>संतुलित</b> हैं, इसलिए कुछ भी तेज़ नहीं होता। रस्सी T = {T} N थामे रहती है।","sw.a3down":"वह {d} N दोनों बाल्टियों को चलाता है: {d} ÷ {M} {q} <b>{a} m/s²</b>, बाल्टी m₂ <b>नीचे</b> जाती है। रस्सी T = {T} N से खींचती है।","sw.a3up":"वह {d} N दोनों बाल्टियों को चलाता है: {d} ÷ {M} {q} <b>{a} m/s²</b>, बाल्टी m₂ <b>ऊपर</b> जाती है। रस्सी T = {T} N से खींचती है।","sw.aTryStill":"करके देखो: एक बाल्टी भारी करो और बाल्टियों को चलते देखो।","sw.aTry":"करके देखो: दोनों द्रव्यमान बराबर करो और त्वरण को 0 होते देखो।","sw.l1bag":"लिफ़्ट में तौल मशीन पर {m1} kg का एक थैला रखा है। केबिन {m2} kg का है और केबल {F} N (न्यूटन: खिंचाव कितना ज़ोरदार है) से ऊपर खींचती है।","sw.l1person":"लिफ़्ट में तौल मशीन पर {m1} kg का एक व्यक्ति खड़ा है। केबिन {m2} kg का है और केबल {F} N (न्यूटन: खिंचाव कितना ज़ोरदार है) से ऊपर खींचती है।","sw.cmw":"केबल घटा भार: {F} − {W}","sw.wmc":"भार घटा केबल: {W} − {F}","sw.l2":"कुल भार: {M} × 9.8 = {W} N। {diff} {q} {nt} N, इसलिए a = {nt} ÷ {M} {q2} <b>{as} m/s²</b> {dir}","sw.lSteady":"(स्थिर चाल)।","sw.lUp":"<b>ऊपर</b> की ओर।","sw.lDown":"<b>नीचे</b> की ओर (बोर्ड पर ऋण चिह्न दिखता है)।","sw.l3zero":"तौल मशीन <b>0</b> दिखाती है: व्यक्ति और लिफ़्ट साथ गिरते हैं, इसलिए व्यक्ति भारहीन महसूस करता है। असली लिफ़्ट में ब्रेक होते हैं, इसलिए यह बस एक \"अगर ऐसा हो तो\" है।","sw.l3still":"तौल मशीन {m1} × (9.8 {s} {as}) {q} {N} N से ऊपर धकेलती है, इसलिए वह <b>{kg} kg</b> दिखाती है, असली द्रव्यमान।","sw.l3heavy":"तौल मशीन {m1} × (9.8 {s} {as}) {q} {N} N से ऊपर धकेलती है, इसलिए वह <b>{kg} kg</b> दिखाती है: असली {m1} kg से ज़्यादा।","sw.l3light":"तौल मशीन {m1} × (9.8 {s} {as}) {q} {N} N से ऊपर धकेलती है, इसलिए वह <b>{kg} kg</b> दिखाती है: असली {m1} kg से कम।","sw.lGentle":"असली लिफ़्टें धीरे-धीरे तेज़ होती हैं, लगभग 2 m/s² से कम, इसलिए यह बस एक \"अगर ऐसा हो तो\" है।","sw.lTry":"करके देखो: केबल बल F घटाओ और व्यक्ति पर हरा N तीर छोटा होते देखो: तौल मशीन कम दिखाती है।","sw.b1":"तुम {m1} kg के एक डिब्बे (m₁) को {F} N (न्यूटन: तुम कितनी ज़ोर से धकेलते हो) से धकेलते हो, और वह अपने आगे {m2} kg के डिब्बे (m₂) को धकेलता है। फ़र्श की पकड़ संख्या {mu} है (0 = बर्फ़, 0.8 = बहुत पकड़ वाला)।","sw.b2":"दोनों डिब्बों पर कुल घर्षण: {mu} × {M} × 9.8 = {fr} N।","sw.b3still":"तुम्हारे {F} N, {fr} N से ज़्यादा नहीं हैं, इसलिए <b>कुछ नहीं हिलता</b>।","sw.b3move":"बचा बल: {F} − {fr} {q} {net} N, इसलिए a = {net} ÷ {M} {q2} <b>{a} m/s²</b>। डिब्बा m₁ डिब्बे m₂ को {P} N से धकेलता है।","sw.bTryStill":"करके देखो: धक्का F को {fr} N से ऊपर ले जाओ और डिब्बों को फिसलते देखो।","sw.bTry":"करके देखो: दोनों द्रव्यमान आपस में बदलो और डिब्बों के बीच संपर्क बल P बदलते देखो।",
  "name":"मुक्त पिंड आरेख: तनाव, अभिलंब बल और जुड़े पिंड",
  "fsub":"एक पिंड को अलग करें, उस पर लगने वाला हर बल बनाएँ (भार mg, अभिलंब बल N, तनाव T, घर्षण f, लगाया गया बल F), फिर उस पिंड के लिए ΣF = m·a",
  "idea":"मुक्त पिंड आरेख एक पिंड को अकेले, उस पर लगने वाले सभी बलों के साथ दिखाता है। जुड़े पिंडों को एक-एक करके लें: डोरी का तनाव या उनके बीच का संपर्क बल दोनों आरेखों में विपरीत दिशाओं में आता है (तीसरा नियम)।",
  "p.m1":"द्रव्यमान m₁","p.m2":"द्रव्यमान m₂","p.F":"लगाया गया बल F","p.mu":"घर्षण गुणांक μ",
  "ex.pulley":"🧪 मेज़ पर गुटका, लटकते द्रव्यमान से खिंचता","ex.atwood":"🪣 घिरनी पर दो बाल्टियाँ","ex.lift":"🛗 लिफ्ट में तौल मशीन","ex.boxes":"📦 सटे हुए दो बक्से धकेलना",
  "b1.pulley":"गुटका m₁","b2.pulley":"लटकता द्रव्यमान m₂","b1.atwood":"बाल्टी m₁","b2.atwood":"बाल्टी m₂","b1.lift":"व्यक्ति m₁","b2.lift":"लिफ्ट केबिन m₂","b1.boxes":"बक्सा m₁","b2.boxes":"बक्सा m₂",
  "v.a":"त्वरण a","v.T":"डोरी का तनाव T","v.f":"घर्षण f","v.N":"व्यक्ति पर अभिलंब बल N","v.kg":"तौल मशीन का पाठ्यांक","v.P":"संपर्क बल P","v.state":"क्या होता है","still":"विराम में रहता है","moves":"चलता है",
  "t1.pulley":"गुटका m₁: भार {W1} N नीचे, अभिलंब बल {N1} N ऊपर, तनाव {T} N घिरनी की ओर, घर्षण {f} N गति के विरुद्ध (और हाथ का {F} N पीछे)। लटकता द्रव्यमान m₂: भार {W2} N नीचे, तनाव {T} N ऊपर।",
  "t1.atwood":"बाल्टी m₁: भार {W1} N नीचे, तनाव {T} N ऊपर, और हाथ का {F} N नीचे। बाल्टी m₂: भार {W2} N नीचे, तनाव {T} N ऊपर। चिकनी घिरनी पर हल्की डोरी में तनाव हर जगह समान रहता है।",
  "t1.lift":"व्यक्ति: भार {W1} N नीचे और तौल मशीन का अभिलंब बल {N} N ऊपर। केबिन: केबल का खिंचाव {F} N ऊपर, अपना भार {W2} N नीचे और व्यक्ति का दबाव {N} N नीचे (तीसरा नियम)।",
  "t1.boxes":"बक्सा m₁: धक्का {F} N आगे, बक्से m₂ से संपर्क बल {P} N पीछे, घर्षण {f1} N पीछे। बक्सा m₂: संपर्क बल {P} N आगे, घर्षण {f2} N पीछे। हर बक्से पर भार नीचे, अभिलंब बल ऊपर।",
  "t2.pulley":"दोनों पिंड साथ: a = (कुल खिंचाव − घर्षण) ÷ (m₁ + m₂) = {a} m/s²। फिर केवल m₂ का आरेख (m₂g − T = m₂a) देता है T = {T} N।",
  "t2.atwood":"दोनों बाल्टियाँ साथ: a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = {a} m/s² (+ जब m₂ नीचे जाए)। केवल m₂ का आरेख देता है T = m₂(g − a) = {T} N।",
  "t2.lift":"पूरी लिफ्ट: F − (m₁ + m₂)g = (m₁ + m₂)a से a = {a} m/s² (ऊपर +)। केवल व्यक्ति: N − m₁g = m₁a से N = {N} N, इसलिए मशीन {kg} kg दिखाती है।",
  "t2.boxes":"दोनों बक्से: a = (F − μ(m₁ + m₂)g) ÷ (m₁ + m₂) = {a} m/s²। केवल बक्सा m₂: P − μm₂g = m₂a से P = {P} N।",
  "t2still":"खिंचाव अधिकतम स्थैतिक घर्षण को पार नहीं कर पाता, इसलिए कुछ नहीं चलता: a = 0 और हर आरेख में बलों का योग शून्य है।",
  "t3.pulley":"पूछिए: क्या तनाव लटकते भार m₂g के बराबर है? (केवल तब जब त्वरण न हो; m₂ के गिरते समय T कम होता है।)",
  "t3.atwood":"पूछिए: बाल्टियाँ चलते समय तनाव m₁g और m₂g के बीच क्यों होना चाहिए?",
  "t3.lift":"पूछिए: तौल मशीन आपके असली भार से कम कब दिखाती है? (जब लिफ्ट नीचे की ओर त्वरित हो।) और केबल टूट जाए तो? (N = 0: भारहीनता।)",
  "t3.boxes":"पूछिए: भारी बक्से से हल्के को धकेलने पर संपर्क बल अधिक होगा या हल्के से भारी को?",
  "t4.pulley":"यह घर्षण मापने का स्कूल प्रयोग है: m₂ में बाट जोड़ते जाइए जब तक गुटका फिसलना शुरू न करे; तब μ = m₂ ÷ m₁।",
  "t4.atwood":"कुएँ या निर्माण स्थल पर, घिरनी की दूसरी ओर का प्रतिभार होने से मज़दूर को केवल भारों का अंतर ही लगाना पड़ता है।",
  "t4.lift":"लिफ्ट में प्रतिभार होता है, इसलिए मोटर केवल अंतर उठाती है। ऊपर चलना शुरू करते समय आप भारी और नीचे चलना शुरू करते समय हल्का महसूस करते हैं।",
  "t4.boxes":"बक्सों की कतार या डिब्बों की रेल धकेलते समय हर जोड़ केवल उतना बल उठाता है जितना पीछे वाले भाग को त्वरित करने के लिए चाहिए।",
  "t5":"मुक्त पिंड आरेख कैसे बनाएँ: एक पिंड चुनें, उसे डिब्बे या बिंदु की तरह बनाएँ, और उस पर लगने वाला हर बल बनाएँ (भार, अभिलंब बल, तनाव, घर्षण, धक्का)। वह दूसरों पर जो बल लगाता है, उन्हें छोड़ दें। फिर हर दिशा में ΣF = ma लिखें।",
  "t6":"अभिलंब बल हमेशा mg नहीं होता: यह वह धक्का है जो सतह को देना पड़ता है ताकि पिंड उसमें धँसे नहीं। यहाँ पिंड 1 पर अभिलंब बल {N1} N है; लिफ्ट में यह m(g + a) होता है।",
  "q1.pulley":"बोर्ड पर: मेज़ पर {m1} kg का गुटका (μ = {mu}) घिरनी के ऊपर से {m2} kg के लटकते द्रव्यमान से बँधा है; एक हाथ गुटके को {F} N से पीछे खींचता है। त्वरण और तनाव ज्ञात कीजिए। (g = 9.8 m/s²)",
  "q1.atwood":"बोर्ड पर: {m1} kg और {m2} kg की बाल्टियाँ चिकनी घिरनी पर लटकी हैं; एक हाथ {m1} kg वाली बाल्टी को {F} N से नीचे खींचता है। त्वरण और तनाव ज्ञात कीजिए। (g = 9.8 m/s²)",
  "q1.lift":"बोर्ड पर: {m1} kg का व्यक्ति {m2} kg की लिफ्ट में तौल मशीन पर खड़ा है; केबल {F} N से ऊपर खींचती है। त्वरण और व्यक्ति पर अभिलंब बल ज्ञात कीजिए। (g = 9.8 m/s²)",
  "q1.boxes":"बोर्ड पर: {m1} kg और {m2} kg के बक्से μ = {mu} वाले फ़र्श पर सटे हैं; पहले पर {F} N का धक्का लगता है। त्वरण और उनके बीच संपर्क बल ज्ञात कीजिए। (g = 9.8 m/s²)",
  "s.still":"धक्का अधिकतम घर्षण से अधिक नहीं, इसलिए a = 0",
  "q2":"चिकनी मेज़ पर {m1} kg की ट्रॉली घिरनी के ऊपर से {m2} kg के लटकते द्रव्यमान से बँधी है। त्वरण और डोरी का तनाव ज्ञात कीजिए। (g = 9.8 m/s²)",
  "q3":"एटवुड यंत्र में {m1} kg और {m2} kg के द्रव्यमान हल्की, चिकनी घिरनी पर लटके हैं। त्वरण और तनाव ज्ञात कीजिए। (g = 9.8 m/s²)",
  "q4":"{m} kg का छात्र लिफ्ट में तौल मशीन पर खड़ा है; लिफ्ट {a} m/s² से {d} त्वरित होती है। मशीन क्या दिखाएगी? (g = 9.8 m/s²)",
  "up":"ऊपर की ओर","down":"नीचे की ओर",
  "s4a":"छात्र का आरेख: N ऊपर, mg नीचे; N − mg = m × a (ऊपर +)",
  "a4":"N = {N} N, मशीन {kg} kg दिखाती है",
  "q5":"{F} N का धक्का एक-दूसरे से सटे {m1} kg और {m2} kg के गुटकों को चिकने फ़र्श पर चलाता है। त्वरण और गुटकों के बीच बल ज्ञात कीजिए।",
  "q6":"{m} kg का बक्सा {th}° की ढलान पर बिना फिसले टिका है। उसका मुक्त पिंड आरेख बनाइए और अभिलंब बल तथा घर्षण बल ज्ञात कीजिए। (g = 9.8 m/s²)",
  "s6a":"ढलान के अनुदिश: f = mg sin θ; ढलान के लंबवत: N = mg cos θ",
  "und.smooth":"चिकना: μ = 0",
  "c.fbd":"मुक्त पिंड आरेख","c.still":"विराम में"
 },
 te:{
   "sw.fbd":"<b>స్వేచ్ఛా వస్తు పటం</b> ఒక వస్తువును ఒంటరిగా చూపిస్తుంది, దానిపై ఉన్న ప్రతి నెట్టుడు, లాగుడు ఒక బాణంగా ఉంటాయి. అవి సమతుల్యం కాకపోతే, మిగిలిన బలం దాని వేగాన్ని పెంచుతుంది: మిగిలిన బలం ÷ ద్రవ్యరాశి = <b>త్వరణం</b> (వేగం ఎంత త్వరగా పెరుగుతుంది, m/s² లో).","sw.whatif":"ఏ మనిషీ అంత గట్టిగా నెట్టలేడు లేదా లాగలేడు (అత్యంత బలవంతులు సుమారు 1,500 N వరకు): ఇది కేవలం \"ఇలా అయితే\" అనే ఊహ.","sw.p1":"బల్ల మీద {m1} kg దిమ్మె ఉంది. కప్పీ మీదుగా వెళ్లే దారం దాన్ని కిందకు వేలాడే {m2} kg ద్రవ్యరాశితో కలుపుతుంది. (kg: కిలోగ్రాములు; N: న్యూటన్లు, లాగుడు ఎంత గట్టిది.)","sw.p1F":"బల్ల మీద {m1} kg దిమ్మె ఉంది. కప్పీ మీదుగా వెళ్లే దారం దాన్ని కిందకు వేలాడే {m2} kg ద్రవ్యరాశితో కలుపుతుంది, ఒక చేయి దిమ్మెను {F} N తో వెనక్కి లాగుతుంది. (kg: కిలోగ్రాములు; N: న్యూటన్లు, లాగుడు ఎంత గట్టిది.)","sw.p2":"వేలాడే బరువు లాగే బలం {m2} × 9.8 = {W2} N. ఘర్షణ (బల్ల రాపిడి) గరిష్ఠంగా {mu} × {W1} = {fm} N వరకు ఆపగలదు.","sw.p2F":"వేలాడే బరువు లాగే బలం {m2} × 9.8 = {W2} N; చేతి {F} N తీసేస్తే మిగిలేది {D} N. ఘర్షణ (బల్ల రాపిడి) గరిష్ఠంగా {mu} × {W1} = {fm} N వరకు ఆపగలదు.","sw.p2Fo":"వేలాడే బరువు లాగే బలం {m2} × 9.8 = {W2} N; చేతి {F} N తీసేస్తే మిగిలేది వ్యతిరేక దిశలో {D} N. ఘర్షణ (బల్ల రాపిడి) గరిష్ఠంగా {mu} × {W1} = {fm} N వరకు ఆపగలదు.","sw.p3still":"{D} N అనేది {fm} N కంటే ఎక్కువ కాదు, కాబట్టి <b>ఏదీ కదలదు</b>. దారం T = {T} N ని పట్టి ఉంచుతుంది.","sw.p3fall":"మిగిలిన బలం: {D} − {fm} {q} {net} N, రెండు ద్రవ్యరాశుల మధ్య పంచుకోబడుతుంది: {net} ÷ {M} {q2} <b>{a} m/s²</b>. దారం T = {T} N తో లాగుతుంది; ఆ ద్రవ్యరాశి పడుతున్నందున ఇది వేలాడే బరువు కంటే తక్కువ.","sw.p3up":"మిగిలిన బలం: {D} − {fm} {q} {net} N, రెండు ద్రవ్యరాశుల మధ్య పంచుకోబడుతుంది: {net} ÷ {M} {q2} <b>{a} m/s²</b>. దారం T = {T} N తో లాగుతుంది, చేయి వేలాడే ద్రవ్యరాశిని పైకి ఈడుస్తుంది.","sw.pTryStill":"ప్రయత్నించు: దిమ్మెలు కదలడం మొదలయ్యే వరకు ఘర్షణ స్లైడర్ (μ) తగ్గించు.","sw.pTry":"ప్రయత్నించు: బోర్డు \"నిశ్చలం\" అని చూపి బాణాలు సమతుల్యమయ్యే వరకు ఘర్షణ స్లైడర్ (μ) పెంచు.","sw.a1":"కప్పీ మీదుగా వెళ్లే ఒకే తాడుకు రెండు బకెట్లు వేలాడుతున్నాయి: బకెట్ m₁ బరువు {m1} kg, బకెట్ m₂ బరువు {m2} kg. (kg: కిలోగ్రాములు; N: న్యూటన్లు, లాగుడు ఎంత గట్టిది.)","sw.a1F":"కప్పీ మీదుగా వెళ్లే ఒకే తాడుకు రెండు బకెట్లు వేలాడుతున్నాయి: బకెట్ m₁ బరువు {m1} kg, బకెట్ m₂ బరువు {m2} kg; ఒక చేయి బకెట్ m₁ ని {F} N తో కిందకు లాగుతుంది. (kg: కిలోగ్రాములు; N: న్యూటన్లు, లాగుడు ఎంత గట్టిది.)","sw.a2":"బరువులు: {m1} × 9.8 = {W1} N, {m2} × 9.8 = {W2} N. తేడా: {hi} − {lo} {q} {d} N.","sw.a2F":"బరువులు: {m1} × 9.8 = {W1} N, {m2} × 9.8 = {W2} N. m₁ వైపు లాగేది {W1} + {F} = {s1} N. తేడా: {hi} − {lo} {q} {d} N.","sw.a3still":"లాగుడులు <b>సమతుల్యం</b> అయ్యాయి, కాబట్టి ఏదీ వేగం పుంజుకోదు. తాడు T = {T} N ని పట్టి ఉంచుతుంది.","sw.a3down":"ఆ {d} N రెండు బకెట్లనూ కదిలిస్తుంది: {d} ÷ {M} {q} <b>{a} m/s²</b>, బకెట్ m₂ <b>కిందకు</b> వెళ్తుంది. తాడు T = {T} N తో లాగుతుంది.","sw.a3up":"ఆ {d} N రెండు బకెట్లనూ కదిలిస్తుంది: {d} ÷ {M} {q} <b>{a} m/s²</b>, బకెట్ m₂ <b>పైకి</b> వెళ్తుంది. తాడు T = {T} N తో లాగుతుంది.","sw.aTryStill":"ప్రయత్నించు: ఒక బకెట్‌ను బరువు చేసి, బకెట్లు కదలడం మొదలవ్వడం చూడు.","sw.aTry":"ప్రయత్నించు: రెండు ద్రవ్యరాశులను సమానం చేసి, త్వరణం 0 అవ్వడం చూడు.","sw.l1bag":"లిఫ్టులో తూకం యంత్రం మీద {m1} kg సంచి ఉంది. క్యాబిన్ బరువు {m2} kg, తీగ {F} N (న్యూటన్లు: లాగుడు ఎంత గట్టిది) తో పైకి లాగుతుంది.","sw.l1person":"లిఫ్టులో తూకం యంత్రం మీద {m1} kg వ్యక్తి నిలబడి ఉన్నారు. క్యాబిన్ బరువు {m2} kg, తీగ {F} N (న్యూటన్లు: లాగుడు ఎంత గట్టిది) తో పైకి లాగుతుంది.","sw.cmw":"తీగ బలం మైనస్ బరువు: {F} − {W}","sw.wmc":"బరువు మైనస్ తీగ బలం: {W} − {F}","sw.l2":"మొత్తం బరువు: {M} × 9.8 = {W} N. {diff} {q} {nt} N, కాబట్టి a = {nt} ÷ {M} {q2} <b>{as} m/s²</b> {dir}","sw.lSteady":"(స్థిర వేగం).","sw.lUp":"దిశ <b>పైకి</b>.","sw.lDown":"దిశ <b>కిందకు</b> (బోర్డు మైనస్ గుర్తు చూపిస్తుంది).","sw.l3zero":"తూకం యంత్రం <b>0</b> చూపిస్తుంది: వ్యక్తి, లిఫ్టు కలిసి పడుతున్నారు, కాబట్టి వ్యక్తికి బరువు లేనట్టు అనిపిస్తుంది. నిజమైన లిఫ్టులకు బ్రేకులు ఉంటాయి, కాబట్టి ఇది కేవలం \"ఇలా అయితే\" అనే ఊహ.","sw.l3still":"తూకం యంత్రం పైకి నెట్టే బలం {m1} × (9.8 {s} {as}) {q} {N} N, కాబట్టి అది చూపేది <b>{kg} kg</b>, అసలు ద్రవ్యరాశి.","sw.l3heavy":"తూకం యంత్రం పైకి నెట్టే బలం {m1} × (9.8 {s} {as}) {q} {N} N, కాబట్టి అది చూపేది <b>{kg} kg</b>: అసలు {m1} kg కంటే ఎక్కువ.","sw.l3light":"తూకం యంత్రం పైకి నెట్టే బలం {m1} × (9.8 {s} {as}) {q} {N} N, కాబట్టి అది చూపేది <b>{kg} kg</b>: అసలు {m1} kg కంటే తక్కువ.","sw.lGentle":"నిజమైన లిఫ్టులు మెల్లగా వేగం పుంజుకుంటాయి, సుమారు 2 m/s² కంటే తక్కువ, కాబట్టి ఇది కేవలం \"ఇలా అయితే\" అనే ఊహ.","sw.lTry":"ప్రయత్నించు: తీగ బలం F తగ్గించి, వ్యక్తిపై ఆకుపచ్చ N బాణం చిన్నదవ్వడం చూడు: తూకం యంత్రం తక్కువ చూపిస్తుంది.","sw.b1":"నువ్వు {m1} kg పెట్టెను (m₁) {F} N (న్యూటన్లు: నువ్వు ఎంత గట్టిగా నెడుతున్నావు) తో నెడతావు, అది తన ముందున్న {m2} kg పెట్టెను (m₂) నెడుతుంది. నేల పట్టు సంఖ్య {mu} (0 = మంచు, 0.8 = చాలా పట్టు).","sw.b2":"రెండు పెట్టెల మీద కలిపి ఘర్షణ: {mu} × {M} × 9.8 = {fr} N.","sw.b3still":"నీ {F} N అనేది {fr} N కంటే ఎక్కువ కాదు, కాబట్టి <b>ఏదీ కదలదు</b>.","sw.b3move":"మిగిలిన బలం: {F} − {fr} {q} {net} N, కాబట్టి a = {net} ÷ {M} {q2} <b>{a} m/s²</b>. పెట్టె m₁, పెట్టె m₂ ని {P} N తో నెడుతుంది.","sw.bTryStill":"ప్రయత్నించు: నెట్టే బలం F ని {fr} N కంటే పైకి పెంచి, పెట్టెలు జారడం చూడు.","sw.bTry":"ప్రయత్నించు: రెండు ద్రవ్యరాశులను మార్చి, పెట్టెల మధ్య స్పర్శ బలం P మారడం చూడు.",
  "name":"స్వేచ్ఛా వస్తు పటాలు: తన్యత, అభిలంబ బలం, కలిపిన వస్తువులు",
  "fsub":"ఒక వస్తువును వేరుచేసి దానిపై పనిచేసే ప్రతి బలాన్ని గీయండి (భారం mg, అభిలంబ బలం N, తన్యత T, ఘర్షణ f, ప్రయోగించిన బలం F), తర్వాత ఆ వస్తువుకు ΣF = m·a",
  "idea":"స్వేచ్ఛా వస్తు పటం ఒక వస్తువును ఒంటరిగా, దానిపై పనిచేసే అన్ని బలాలతో చూపిస్తుంది. కలిపిన వస్తువులను ఒక్కొక్కటిగా తీసుకోండి: దారం తన్యత లేదా వాటి మధ్య స్పర్శ బలం రెండు పటాల్లోనూ వ్యతిరేక దిశల్లో వస్తుంది (మూడవ నియమం).",
  "p.m1":"ద్రవ్యరాశి m₁","p.m2":"ద్రవ్యరాశి m₂","p.F":"ప్రయోగించిన బలం F","p.mu":"ఘర్షణ గుణకం μ",
  "ex.pulley":"🧪 వేలాడే ద్రవ్యరాశి లాగే బల్లపై దిమ్మె","ex.atwood":"🪣 కప్పీపై రెండు బకెట్లు","ex.lift":"🛗 లిఫ్ట్‌లో తూకం యంత్రం","ex.boxes":"📦 ఆనుకున్న రెండు పెట్టెలను తోయడం",
  "b1.pulley":"దిమ్మె m₁","b2.pulley":"వేలాడే ద్రవ్యరాశి m₂","b1.atwood":"బకెట్ m₁","b2.atwood":"బకెట్ m₂","b1.lift":"వ్యక్తి m₁","b2.lift":"లిఫ్ట్ గది m₂","b1.boxes":"పెట్టె m₁","b2.boxes":"పెట్టె m₂",
  "v.a":"త్వరణం a","v.T":"దారం తన్యత T","v.f":"ఘర్షణ f","v.N":"వ్యక్తిపై అభిలంబ బలం N","v.kg":"తూకం యంత్రం చూపేది","v.P":"స్పర్శ బలం P","v.state":"ఏం జరుగుతుంది","still":"నిశ్చలంగా ఉంటుంది","moves":"కదులుతుంది",
  "t1.pulley":"దిమ్మె m₁: భారం {W1} N కిందకు, అభిలంబ బలం {N1} N పైకి, తన్యత {T} N కప్పీ వైపు, ఘర్షణ {f} N చలనానికి వ్యతిరేకంగా (చేయి {F} N వెనక్కి). వేలాడే ద్రవ్యరాశి m₂: భారం {W2} N కిందకు, తన్యత {T} N పైకి.",
  "t1.atwood":"బకెట్ m₁: భారం {W1} N కిందకు, తన్యత {T} N పైకి, చేయి {F} N కిందకు. బకెట్ m₂: భారం {W2} N కిందకు, తన్యత {T} N పైకి. నునుపైన కప్పీపై తేలికైన దారంలో తన్యత అంతటా ఒకటే.",
  "t1.lift":"వ్యక్తి: భారం {W1} N కిందకు, తూకం యంత్రం అభిలంబ బలం {N} N పైకి. గది: తాడు లాగుడు {F} N పైకి, దాని భారం {W2} N కిందకు, వ్యక్తి నొక్కుడు {N} N కిందకు (మూడవ నియమం).",
  "t1.boxes":"పెట్టె m₁: తోపు {F} N ముందుకు, పెట్టె m₂ నుండి స్పర్శ బలం {P} N వెనక్కి, ఘర్షణ {f1} N వెనక్కి. పెట్టె m₂: స్పర్శ బలం {P} N ముందుకు, ఘర్షణ {f2} N వెనక్కి. ప్రతి పెట్టెకు భారం కిందకు, అభిలంబ బలం పైకి.",
  "t2.pulley":"రెండు వస్తువులు కలిపి: a = (నికర లాగుడు − ఘర్షణ) ÷ (m₁ + m₂) = {a} m/s². తర్వాత m₂ ఒక్కదాని పటం (m₂g − T = m₂a) నుండి T = {T} N.",
  "t2.atwood":"రెండు బకెట్లు కలిపి: a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = {a} m/s² (m₂ కిందకు వెళ్తే +). m₂ ఒక్కదాని పటం నుండి T = m₂(g − a) = {T} N.",
  "t2.lift":"మొత్తం లిఫ్ట్: F − (m₁ + m₂)g = (m₁ + m₂)a నుండి a = {a} m/s² (పైకి +). వ్యక్తి ఒక్కరే: N − m₁g = m₁a నుండి N = {N} N, కాబట్టి యంత్రం {kg} kg చూపుతుంది.",
  "t2.boxes":"రెండు పెట్టెలు: a = (F − μ(m₁ + m₂)g) ÷ (m₁ + m₂) = {a} m/s². పెట్టె m₂ ఒక్కటే: P − μm₂g = m₂a నుండి P = {P} N.",
  "t2still":"లాగుడు గరిష్ఠ స్థితిక ఘర్షణను దాటలేదు, కాబట్టి ఏదీ కదలదు: a = 0, ప్రతి పటంలో బలాల మొత్తం సున్నా.",
  "t3.pulley":"అడగండి: తన్యత వేలాడే భారం m₂g కి సమానమా? (త్వరణం లేనప్పుడే; m₂ పడుతున్నప్పుడు T తక్కువ.)",
  "t3.atwood":"అడగండి: బకెట్లు కదులుతున్నప్పుడు తన్యత m₁g, m₂g మధ్య ఎందుకు ఉండాలి?",
  "t3.lift":"అడగండి: తూకం యంత్రం మీ నిజమైన భారం కంటే తక్కువ ఎప్పుడు చూపుతుంది? (లిఫ్ట్ కిందకు త్వరణం పొందినప్పుడు.) తాడు తెగితే? (N = 0: భారరహిత స్థితి.)",
  "t3.boxes":"అడగండి: బరువైన పెట్టెతో తేలికైనదాన్ని తోస్తే స్పర్శ బలం ఎక్కువా, తేలికైనదానితో బరువైనదాన్ని తోస్తేనా?",
  "t4.pulley":"ఘర్షణ కొలిచే బడి ప్రయోగం ఇదే: దిమ్మె జారడం మొదలయ్యే వరకు m₂ కి బరువులు కలపండి; అప్పుడు μ = m₂ ÷ m₁.",
  "t4.atwood":"బావి లేదా నిర్మాణ స్థలంలో కప్పీ అవతలి వైపు ప్రతిభారం ఉంటే, పనివారు భారాల తేడాను మాత్రమే ఇవ్వాలి.",
  "t4.lift":"లిఫ్ట్‌లకు ప్రతిభారం ఉంటుంది, కాబట్టి మోటారు తేడాను మాత్రమే ఎత్తుతుంది. పైకి బయలుదేరినప్పుడు బరువుగా, కిందకు బయలుదేరినప్పుడు తేలికగా అనిపిస్తుంది.",
  "t4.boxes":"పెట్టెల వరుసను లేదా రైలు పెట్టెలను తోసేటప్పుడు, ప్రతి కలుపు వెనుక ఉన్నదాన్ని త్వరణపరచడానికి కావలసిన బలాన్నే మోస్తుంది.",
  "t5":"స్వేచ్ఛా వస్తు పటం ఎలా గీయాలి: ఒక వస్తువును ఎంచుకుని పెట్టె లేదా బిందువుగా గీయండి, దానిపై పనిచేసే ప్రతి బలాన్ని గీయండి (భారం, అభిలంబ బలం, తన్యత, ఘర్షణ, తోపు). అది ఇతరులపై కలిగించే బలాలను వదిలేయండి. తర్వాత ప్రతి దిశలో ΣF = ma రాయండి.",
  "t6":"అభిలంబ బలం ఎప్పుడూ mg కాదు: వస్తువు తలంలోకి దిగిపోకుండా తలం ఇవ్వాల్సిన తోపే అది. ఇక్కడ వస్తువు 1 పై అభిలంబ బలం {N1} N; లిఫ్ట్‌లో అది m(g + a).",
  "q1.pulley":"బోర్డుపై: బల్లపై {m1} kg దిమ్మె (μ = {mu}) కప్పీ మీదుగా {m2} kg వేలాడే ద్రవ్యరాశికి కట్టబడింది; చేయి దిమ్మెను {F} N తో వెనక్కి లాగుతోంది. త్వరణం, తన్యత కనుగొనండి. (g = 9.8 m/s²)",
  "q1.atwood":"బోర్డుపై: {m1} kg, {m2} kg బకెట్లు నునుపైన కప్పీపై వేలాడుతున్నాయి; చేయి {m1} kg బకెట్‌ను {F} N తో కిందకు లాగుతోంది. త్వరణం, తన్యత కనుగొనండి. (g = 9.8 m/s²)",
  "q1.lift":"బోర్డుపై: {m1} kg వ్యక్తి {m2} kg లిఫ్ట్‌లో తూకం యంత్రంపై నిలబడ్డాడు; తాడు {F} N తో పైకి లాగుతోంది. త్వరణం, వ్యక్తిపై అభిలంబ బలం కనుగొనండి. (g = 9.8 m/s²)",
  "q1.boxes":"బోర్డుపై: {m1} kg, {m2} kg పెట్టెలు μ = {mu} ఉన్న నేలపై ఆనుకుని ఉన్నాయి; మొదటిదానిపై {F} N తోపు. త్వరణం, వాటి మధ్య స్పర్శ బలం కనుగొనండి. (g = 9.8 m/s²)",
  "s.still":"తోపు గరిష్ఠ ఘర్షణ కంటే ఎక్కువ కాదు, కాబట్టి a = 0",
  "q2":"నునుపైన బల్లపై {m1} kg ట్రాలీ కప్పీ మీదుగా {m2} kg వేలాడే ద్రవ్యరాశికి కట్టబడింది. త్వరణం, దారం తన్యత కనుగొనండి. (g = 9.8 m/s²)",
  "q3":"అట్‌వుడ్ యంత్రంలో {m1} kg, {m2} kg ద్రవ్యరాశులు తేలికైన నునుపైన కప్పీపై వేలాడుతున్నాయి. త్వరణం, తన్యత కనుగొనండి. (g = 9.8 m/s²)",
  "q4":"{m} kg విద్యార్థి లిఫ్ట్‌లో తూకం యంత్రంపై నిలబడ్డాడు; లిఫ్ట్ {a} m/s² తో {d} త్వరణం పొందుతుంది. యంత్రం ఏం చూపుతుంది? (g = 9.8 m/s²)",
  "up":"పైకి","down":"కిందకు",
  "s4a":"విద్యార్థి పటం: N పైకి, mg కిందకు; N − mg = m × a (పైకి +)",
  "a4":"N = {N} N, యంత్రం {kg} kg చూపుతుంది",
  "q5":"{F} N తోపు ఒకదానికొకటి ఆనుకున్న {m1} kg, {m2} kg దిమ్మెలను నునుపైన నేలపై కదిలిస్తుంది. త్వరణం, దిమ్మెల మధ్య బలం కనుగొనండి.",
  "q6":"{m} kg పెట్టె {th}° వాలుపై జారకుండా ఉంది. దాని స్వేచ్ఛా వస్తు పటం గీసి అభిలంబ బలం, ఘర్షణ బలం కనుగొనండి. (g = 9.8 m/s²)",
  "s6a":"వాలు వెంట: f = mg sin θ; వాలుకు లంబంగా: N = mg cos θ",
  "und.smooth":"నునుపైనది: μ = 0",
  "c.fbd":"స్వేచ్ఛా వస్తు పటాలు","c.still":"నిశ్చలం"
 },
 ta:{
   "sw.fbd":"<b>தனித்த பொருள் படம்</b> ஒரு பொருளைத் தனியாகக் காட்டுகிறது; அதன் மீதுள்ள ஒவ்வொரு தள்ளலும் இழுப்பும் ஓர் அம்புக்குறி. அவை சமநிலையில் இல்லையென்றால், மீதமுள்ள விசை அதன் வேகத்தைக் கூட்டுகிறது: மீதி விசை ÷ நிறை = <b>முடுக்கம்</b> (வேகம் எவ்வளவு விரைவாகக் கூடுகிறது, m/s² இல்).","sw.whatif":"எந்த மனிதராலும் அவ்வளவு வலுவாகத் தள்ளவோ இழுக்கவோ முடியாது (மிக வலிமையானவர்கள் சுமார் 1,500 N வரை): இது வெறும் \"இப்படி நடந்தால்\" என்ற கற்பனை.","sw.p1":"மேசை மீது {m1} kg கட்டை உள்ளது. கப்பி மேல் செல்லும் கயிறு அதைக் கீழே தொங்கும் {m2} kg நிறையுடன் இணைக்கிறது. (kg: கிலோகிராம்; N: நியூட்டன், இழுப்பு எவ்வளவு வலுவானது.)","sw.p1F":"மேசை மீது {m1} kg கட்டை உள்ளது. கப்பி மேல் செல்லும் கயிறு அதைக் கீழே தொங்கும் {m2} kg நிறையுடன் இணைக்கிறது; ஒரு கை கட்டையை {F} N விசையால் பின்னால் இழுக்கிறது. (kg: கிலோகிராம்; N: நியூட்டன், இழுப்பு எவ்வளவு வலுவானது.)","sw.p2":"தொங்கும் எடை இழுக்கும் விசை {m2} × 9.8 = {W2} N. உராய்வு (மேசையின் தேய்ப்பு) அதிகபட்சம் {mu} × {W1} = {fm} N வரை தடுக்கலாம்.","sw.p2F":"தொங்கும் எடை இழுக்கும் விசை {m2} × 9.8 = {W2} N; கையின் {F} N-ஐக் கழித்தால் மீதி {D} N. உராய்வு (மேசையின் தேய்ப்பு) அதிகபட்சம் {mu} × {W1} = {fm} N வரை தடுக்கலாம்.","sw.p2Fo":"தொங்கும் எடை இழுக்கும் விசை {m2} × 9.8 = {W2} N; கையின் {F} N-ஐக் கழித்தால் எதிர்த் திசையில் மீதி {D} N. உராய்வு (மேசையின் தேய்ப்பு) அதிகபட்சம் {mu} × {W1} = {fm} N வரை தடுக்கலாம்.","sw.p3still":"{D} N என்பது {fm} N-ஐவிட அதிகமில்லை, எனவே <b>எதுவும் நகராது</b>. கயிறு T = {T} N-ஐத் தாங்குகிறது.","sw.p3fall":"மீதி விசை: {D} − {fm} {q} {net} N, இரு நிறைகளுக்கும் பகிரப்படுகிறது: {net} ÷ {M} {q2} <b>{a} m/s²</b>. கயிறு T = {T} N விசையால் இழுக்கிறது; அந்த நிறை விழுவதால் இது தொங்கும் எடையைவிடக் குறைவு.","sw.p3up":"மீதி விசை: {D} − {fm} {q} {net} N, இரு நிறைகளுக்கும் பகிரப்படுகிறது: {net} ÷ {M} {q2} <b>{a} m/s²</b>. கயிறு T = {T} N விசையால் இழுக்கிறது, கை தொங்கும் நிறையை மேலே இழுக்கிறது.","sw.pTryStill":"முயன்று பார்: கட்டைகள் நகரத் தொடங்கும் வரை உராய்வு நழுவியை (μ) குறை.","sw.pTry":"முயன்று பார்: பலகை \"ஓய்வில்\" எனக் காட்டி அம்புகள் சமநிலை அடையும் வரை உராய்வு நழுவியை (μ) உயர்த்து.","sw.a1":"கப்பி மேல் செல்லும் ஒரே கயிற்றில் இரண்டு வாளிகள் தொங்குகின்றன: வாளி m₁ எடை {m1} kg, வாளி m₂ எடை {m2} kg. (kg: கிலோகிராம்; N: நியூட்டன், இழுப்பு எவ்வளவு வலுவானது.)","sw.a1F":"கப்பி மேல் செல்லும் ஒரே கயிற்றில் இரண்டு வாளிகள் தொங்குகின்றன: வாளி m₁ எடை {m1} kg, வாளி m₂ எடை {m2} kg; ஒரு கை வாளி m₁-ஐ {F} N விசையால் கீழே இழுக்கிறது. (kg: கிலோகிராம்; N: நியூட்டன், இழுப்பு எவ்வளவு வலுவானது.)","sw.a2":"எடைகள்: {m1} × 9.8 = {W1} N, {m2} × 9.8 = {W2} N. வேறுபாடு: {hi} − {lo} {q} {d} N.","sw.a2F":"எடைகள்: {m1} × 9.8 = {W1} N, {m2} × 9.8 = {W2} N. m₁ பக்கம் இழுப்பது {W1} + {F} = {s1} N. வேறுபாடு: {hi} − {lo} {q} {d} N.","sw.a3still":"இழுப்புகள் <b>சமநிலையில்</b> உள்ளன, எனவே எதுவும் வேகம் கூடாது. கயிறு T = {T} N-ஐத் தாங்குகிறது.","sw.a3down":"அந்த {d} N இரு வாளிகளையும் நகர்த்துகிறது: {d} ÷ {M} {q} <b>{a} m/s²</b>, வாளி m₂ <b>கீழே</b> செல்கிறது. கயிறு T = {T} N விசையால் இழுக்கிறது.","sw.a3up":"அந்த {d} N இரு வாளிகளையும் நகர்த்துகிறது: {d} ÷ {M} {q} <b>{a} m/s²</b>, வாளி m₂ <b>மேலே</b> செல்கிறது. கயிறு T = {T} N விசையால் இழுக்கிறது.","sw.aTryStill":"முயன்று பார்: ஒரு வாளியைக் கனமாக்கி, வாளிகள் நகரத் தொடங்குவதைப் பார்.","sw.aTry":"முயன்று பார்: இரு நிறைகளையும் சமமாக்கி, முடுக்கம் 0 ஆவதைப் பார்.","sw.l1bag":"மின்தூக்கியில் எடை அளவி மீது {m1} kg பை உள்ளது. அறையின் எடை {m2} kg, கம்பிவடம் {F} N (நியூட்டன்: இழுப்பு எவ்வளவு வலுவானது) விசையால் மேலே இழுக்கிறது.","sw.l1person":"மின்தூக்கியில் எடை அளவி மீது {m1} kg நபர் நிற்கிறார். அறையின் எடை {m2} kg, கம்பிவடம் {F} N (நியூட்டன்: இழுப்பு எவ்வளவு வலுவானது) விசையால் மேலே இழுக்கிறது.","sw.cmw":"கம்பிவட விசை கழித்தல் எடை: {F} − {W}","sw.wmc":"எடை கழித்தல் கம்பிவட விசை: {W} − {F}","sw.l2":"மொத்த எடை: {M} × 9.8 = {W} N. {diff} {q} {nt} N, எனவே a = {nt} ÷ {M} {q2} <b>{as} m/s²</b> {dir}","sw.lSteady":"(சீரான வேகம்).","sw.lUp":"திசை <b>மேலே</b>.","sw.lDown":"திசை <b>கீழே</b> (பலகை கழித்தல் குறியைக் காட்டுகிறது).","sw.l3zero":"அளவி <b>0</b> காட்டுகிறது: நபரும் மின்தூக்கியும் சேர்ந்து விழுகிறார்கள், எனவே நபர் எடையற்றதாக உணர்கிறார். உண்மையான மின்தூக்கிகளுக்குத் தடுப்பான்கள் உண்டு, எனவே இது வெறும் \"இப்படி நடந்தால்\" என்ற கற்பனை.","sw.l3still":"அளவி மேலே தள்ளும் விசை {m1} × (9.8 {s} {as}) {q} {N} N, எனவே அது காட்டுவது <b>{kg} kg</b>, உண்மையான நிறை.","sw.l3heavy":"அளவி மேலே தள்ளும் விசை {m1} × (9.8 {s} {as}) {q} {N} N, எனவே அது காட்டுவது <b>{kg} kg</b>: உண்மையான {m1} kg-ஐவிட அதிகம்.","sw.l3light":"அளவி மேலே தள்ளும் விசை {m1} × (9.8 {s} {as}) {q} {N} N, எனவே அது காட்டுவது <b>{kg} kg</b>: உண்மையான {m1} kg-ஐவிடக் குறைவு.","sw.lGentle":"உண்மையான மின்தூக்கிகள் மெதுவாக வேகம் கூடுகின்றன, சுமார் 2 m/s²-க்குக் கீழ், எனவே இது வெறும் \"இப்படி நடந்தால்\" என்ற கற்பனை.","sw.lTry":"முயன்று பார்: கம்பிவட விசை F-ஐக் குறைத்து, நபர் மீதுள்ள பச்சை N அம்பு சுருங்குவதைப் பார்: அளவி குறைவாகக் காட்டும்.","sw.b1":"நீ {m1} kg பெட்டியை (m₁) {F} N (நியூட்டன்: நீ எவ்வளவு வலுவாகத் தள்ளுகிறாய்) விசையால் தள்ளுகிறாய்; அது தன் முன்னுள்ள {m2} kg பெட்டியை (m₂) தள்ளுகிறது. தரையின் பிடிப்பு எண் {mu} (0 = பனிக்கட்டி, 0.8 = மிகுந்த பிடிப்பு).","sw.b2":"இரு பெட்டிகள் மீதும் சேர்த்து உராய்வு: {mu} × {M} × 9.8 = {fr} N.","sw.b3still":"உன் {F} N என்பது {fr} N-ஐவிட அதிகமில்லை, எனவே <b>எதுவும் நகராது</b>.","sw.b3move":"மீதி விசை: {F} − {fr} {q} {net} N, எனவே a = {net} ÷ {M} {q2} <b>{a} m/s²</b>. பெட்டி m₁, பெட்டி m₂-ஐ {P} N விசையால் தள்ளுகிறது.","sw.bTryStill":"முயன்று பார்: தள்ளும் விசை F-ஐ {fr} N-க்கு மேல் உயர்த்தி, பெட்டிகள் சறுக்குவதைப் பார்.","sw.bTry":"முயன்று பார்: இரு நிறைகளையும் இடம் மாற்றி, பெட்டிகளுக்கு இடையிலான தொடு விசை P மாறுவதைப் பார்.",
  "name":"தனித்த பொருள் படங்கள்: இழுவிசை, செங்குத்து விசை, இணைந்த பொருள்கள்",
  "fsub":"ஒரு பொருளைத் தனியே எடுத்து அதன் மீது செயல்படும் ஒவ்வொரு விசையையும் வரையுங்கள் (எடை mg, செங்குத்து விசை N, இழுவிசை T, உராய்வு f, செலுத்திய விசை F), பின் அந்தப் பொருளுக்கு ΣF = m·a",
  "idea":"தனித்த பொருள் படம் ஒரு பொருளைத் தனியாக, அதன் மீது செயல்படும் எல்லா விசைகளுடனும் காட்டுகிறது. இணைந்த பொருள்களை ஒவ்வொன்றாக எடுங்கள்: கயிற்றின் இழுவிசை அல்லது அவற்றுக்கிடையான தொடு விசை இரு படங்களிலும் எதிர்த் திசைகளில் வரும் (மூன்றாம் விதி).",
  "p.m1":"நிறை m₁","p.m2":"நிறை m₂","p.F":"செலுத்திய விசை F","p.mu":"உராய்வுக் குணகம் μ",
  "ex.pulley":"🧪 தொங்கும் நிறை இழுக்கும் மேசைக் கட்டை","ex.atwood":"🪣 கப்பியில் இரு வாளிகள்","ex.lift":"🛗 மின்தூக்கியில் எடை அளவி","ex.boxes":"📦 ஒட்டிய இரு பெட்டிகளைத் தள்ளுதல்",
  "b1.pulley":"கட்டை m₁","b2.pulley":"தொங்கும் நிறை m₂","b1.atwood":"வாளி m₁","b2.atwood":"வாளி m₂","b1.lift":"நபர் m₁","b2.lift":"மின்தூக்கி அறை m₂","b1.boxes":"பெட்டி m₁","b2.boxes":"பெட்டி m₂",
  "v.a":"முடுக்கம் a","v.T":"கயிற்று இழுவிசை T","v.f":"உராய்வு f","v.N":"நபர் மீது செங்குத்து விசை N","v.kg":"அளவி காட்டுவது","v.P":"தொடு விசை P","v.state":"என்ன நடக்கும்","still":"ஓய்வில் இருக்கும்","moves":"நகரும்",
  "t1.pulley":"கட்டை m₁: எடை {W1} N கீழே, செங்குத்து விசை {N1} N மேலே, இழுவிசை {T} N கப்பியை நோக்கி, உராய்வு {f} N இயக்கத்துக்கு எதிராக (கை {F} N பின்னே). தொங்கும் நிறை m₂: எடை {W2} N கீழே, இழுவிசை {T} N மேலே.",
  "t1.atwood":"வாளி m₁: எடை {W1} N கீழே, இழுவிசை {T} N மேலே, கை {F} N கீழே. வாளி m₂: எடை {W2} N கீழே, இழுவிசை {T} N மேலே. வழுவழுப்பான கப்பியின் மேல் இலேசான கயிற்றில் இழுவிசை எங்கும் ஒன்றே.",
  "t1.lift":"நபர்: எடை {W1} N கீழே, அளவியின் செங்குத்து விசை {N} N மேலே. அறை: கம்பி இழுப்பு {F} N மேலே, அதன் எடை {W2} N கீழே, நபரின் அழுத்தம் {N} N கீழே (மூன்றாம் விதி).",
  "t1.boxes":"பெட்டி m₁: தள்ளல் {F} N முன்னே, பெட்டி m₂-இலிருந்து தொடு விசை {P} N பின்னே, உராய்வு {f1} N பின்னே. பெட்டி m₂: தொடு விசை {P} N முன்னே, உராய்வு {f2} N பின்னே. ஒவ்வொன்றுக்கும் எடை கீழே, செங்குத்து விசை மேலே.",
  "t2.pulley":"இரு பொருள்களும் சேர்த்து: a = (நிகர இழுப்பு − உராய்வு) ÷ (m₁ + m₂) = {a} m/s². பின் m₂ மட்டும் படம் (m₂g − T = m₂a) T = {T} N தரும்.",
  "t2.atwood":"இரு வாளிகளும் சேர்த்து: a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = {a} m/s² (m₂ கீழிறங்கினால் +). m₂ மட்டும் படம் T = m₂(g − a) = {T} N தரும்.",
  "t2.lift":"முழு மின்தூக்கி: F − (m₁ + m₂)g = (m₁ + m₂)a இலிருந்து a = {a} m/s² (மேலே +). நபர் மட்டும்: N − m₁g = m₁a இலிருந்து N = {N} N, எனவே அளவி {kg} kg காட்டும்.",
  "t2.boxes":"இரு பெட்டிகள்: a = (F − μ(m₁ + m₂)g) ÷ (m₁ + m₂) = {a} m/s². பெட்டி m₂ மட்டும்: P − μm₂g = m₂a இலிருந்து P = {P} N.",
  "t2still":"இழுப்பு பெரும நிலை உராய்வைக் கடக்கவில்லை, எனவே எதுவும் நகராது: a = 0, ஒவ்வொரு படத்திலும் விசைகளின் கூட்டல் சுழி.",
  "t3.pulley":"கேளுங்கள்: இழுவிசை தொங்கும் எடை m₂g-க்குச் சமமா? (முடுக்கம் இல்லாதபோது மட்டும்; m₂ விழும்போது T குறைவு.)",
  "t3.atwood":"கேளுங்கள்: வாளிகள் நகரும்போது இழுவிசை ஏன் m₁g, m₂g இடையே இருக்க வேண்டும்?",
  "t3.lift":"கேளுங்கள்: அளவி உங்கள் உண்மை எடையைவிடக் குறைவாக எப்போது காட்டும்? (மின்தூக்கி கீழ்நோக்கி முடுக்கும்போது.) கம்பி அறுந்தால்? (N = 0: எடையற்ற நிலை.)",
  "t3.boxes":"கேளுங்கள்: கனமான பெட்டியால் இலேசானதைத் தள்ளும்போது தொடு விசை அதிகமா, இலேசானதால் கனமானதைத் தள்ளும்போதா?",
  "t4.pulley":"உராய்வை அளக்கும் பள்ளிச் சோதனை இதுவே: கட்டை சறுக்கத் தொடங்கும் வரை m₂-இல் எடைகளைச் சேருங்கள்; அப்போது μ = m₂ ÷ m₁.",
  "t4.atwood":"கிணற்றிலோ கட்டுமான இடத்திலோ கப்பியின் மறுபுறம் எதிர் எடை இருந்தால், தொழிலாளி எடை வேறுபாட்டை மட்டுமே தர வேண்டும்.",
  "t4.lift":"மின்தூக்கிகளில் எதிர் எடை உண்டு, எனவே மோட்டார் வேறுபாட்டை மட்டுமே தூக்கும். மேலே புறப்படும்போது கனமாகவும் கீழே புறப்படும்போது இலேசாகவும் உணர்வீர்கள்.",
  "t4.boxes":"பெட்டி வரிசையையோ ரயில் பெட்டிகளையோ தள்ளும்போது, ஒவ்வொரு இணைப்பும் பின்னால் உள்ளதை முடுக்கத் தேவையான விசையை மட்டுமே தாங்கும்.",
  "t5":"தனித்த பொருள் படம் வரைவது எப்படி: ஒரு பொருளைத் தேர்ந்து பெட்டி அல்லது புள்ளியாக வரைந்து, அதன் மீது செயல்படும் ஒவ்வொரு விசையையும் வரையுங்கள் (எடை, செங்குத்து விசை, இழுவிசை, உராய்வு, தள்ளல்). அது பிறவற்றின் மீது செலுத்தும் விசைகளை விட்டுவிடுங்கள். பின் ஒவ்வொரு திசையிலும் ΣF = ma எழுதுங்கள்.",
  "t6":"செங்குத்து விசை எப்போதும் mg அல்ல: பொருள் பரப்புக்குள் அமிழாமல் இருக்கப் பரப்பு தர வேண்டிய தள்ளலே அது. இங்கு பொருள் 1 மீது செங்குத்து விசை {N1} N; மின்தூக்கியில் அது m(g + a).",
  "q1.pulley":"பலகையில்: மேசை மீது {m1} kg கட்டை (μ = {mu}) கப்பியின் மேல் {m2} kg தொங்கும் நிறையுடன் கட்டப்பட்டுள்ளது; கை கட்டையை {F} N விசையுடன் பின்னே இழுக்கிறது. முடுக்கம், இழுவிசை காண்க. (g = 9.8 m/s²)",
  "q1.atwood":"பலகையில்: {m1} kg, {m2} kg வாளிகள் வழுவழுப்பான கப்பியில் தொங்குகின்றன; கை {m1} kg வாளியை {F} N விசையுடன் கீழே இழுக்கிறது. முடுக்கம், இழுவிசை காண்க. (g = 9.8 m/s²)",
  "q1.lift":"பலகையில்: {m1} kg நபர் {m2} kg மின்தூக்கியில் எடை அளவி மீது நிற்கிறார்; கம்பி {F} N விசையுடன் மேலே இழுக்கிறது. முடுக்கம், நபர் மீதான செங்குத்து விசை காண்க. (g = 9.8 m/s²)",
  "q1.boxes":"பலகையில்: {m1} kg, {m2} kg பெட்டிகள் μ = {mu} உள்ள தரையில் ஒட்டியுள்ளன; முதலாவதன் மீது {F} N தள்ளல். முடுக்கம், அவற்றுக்கிடையான தொடு விசை காண்க. (g = 9.8 m/s²)",
  "s.still":"தள்ளல் பெரும உராய்வைவிட அதிகமில்லை, எனவே a = 0",
  "q2":"வழுவழுப்பான மேசையில் {m1} kg தள்ளுவண்டி கப்பியின் மேல் {m2} kg தொங்கும் நிறையுடன் கட்டப்பட்டுள்ளது. முடுக்கம், கயிற்று இழுவிசை காண்க. (g = 9.8 m/s²)",
  "q3":"அட்வுட் இயந்திரத்தில் {m1} kg, {m2} kg நிறைகள் இலேசான வழுவழுப்பான கப்பியில் தொங்குகின்றன. முடுக்கம், இழுவிசை காண்க. (g = 9.8 m/s²)",
  "q4":"{m} kg மாணவர் மின்தூக்கியில் எடை அளவி மீது நிற்கிறார்; மின்தூக்கி {a} m/s² முடுக்கத்துடன் {d} செல்கிறது. அளவி என்ன காட்டும்? (g = 9.8 m/s²)",
  "up":"மேல்நோக்கி","down":"கீழ்நோக்கி",
  "s4a":"மாணவரின் படம்: N மேலே, mg கீழே; N − mg = m × a (மேலே +)",
  "a4":"N = {N} N, அளவி {kg} kg காட்டும்",
  "q5":"{F} N தள்ளல் ஒன்றையொன்று தொடும் {m1} kg, {m2} kg கட்டைகளை வழுவழுப்பான தரையில் நகர்த்துகிறது. முடுக்கம், கட்டைகளுக்கிடையான விசை காண்க.",
  "q6":"{m} kg பெட்டி {th}° சரிவில் சறுக்காமல் உள்ளது. அதன் தனித்த பொருள் படத்தை வரைந்து செங்குத்து விசை, உராய்வு விசை காண்க. (g = 9.8 m/s²)",
  "s6a":"சரிவின் வழியே: f = mg sin θ; சரிவுக்குச் செங்குத்தாக: N = mg cos θ",
  "und.smooth":"வழுவழுப்பானது: μ = 0",
  "c.fbd":"தனித்த பொருள் படங்கள்","c.still":"ஓய்வில்"
 },
 kn:{
   "sw.fbd":"<b>ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರ</b> ಒಂದು ವಸ್ತುವನ್ನು ಒಂಟಿಯಾಗಿ ತೋರಿಸುತ್ತದೆ; ಅದರ ಮೇಲಿನ ಪ್ರತಿ ತಳ್ಳುವಿಕೆ ಮತ್ತು ಎಳೆತ ಒಂದು ಬಾಣ. ಅವು ಸಮತೋಲನದಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ, ಉಳಿದ ಬಲ ಅದರ ವೇಗವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ: ಉಳಿದ ಬಲ ÷ ರಾಶಿ = <b>ವೇಗೋತ್ಕರ್ಷ</b> (ವೇಗ ಎಷ್ಟು ಬೇಗ ಹೆಚ್ಚುತ್ತದೆ, m/s² ನಲ್ಲಿ).","sw.whatif":"ಯಾವ ವ್ಯಕ್ತಿಯೂ ಅಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳಲು ಅಥವಾ ಎಳೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ (ಅತ್ಯಂತ ಬಲಶಾಲಿಗಳು ಸುಮಾರು 1,500 N ವರೆಗೆ): ಇದು ಕೇವಲ \"ಹೀಗಾದರೆ\" ಎಂಬ ಊಹೆ.","sw.p1":"ಮೇಜಿನ ಮೇಲೆ {m1} kg ಬ್ಲಾಕ್ ಇದೆ. ರಾಟೆಯ ಮೇಲೆ ಹೋಗುವ ದಾರ ಅದನ್ನು ಕೆಳಗೆ ನೇತಾಡುವ {m2} kg ರಾಶಿಗೆ ಜೋಡಿಸುತ್ತದೆ. (kg: ಕಿಲೋಗ್ರಾಂ; N: ನ್ಯೂಟನ್, ಎಳೆತ ಎಷ್ಟು ಬಲವಾದದ್ದು.)","sw.p1F":"ಮೇಜಿನ ಮೇಲೆ {m1} kg ಬ್ಲಾಕ್ ಇದೆ. ರಾಟೆಯ ಮೇಲೆ ಹೋಗುವ ದಾರ ಅದನ್ನು ಕೆಳಗೆ ನೇತಾಡುವ {m2} kg ರಾಶಿಗೆ ಜೋಡಿಸುತ್ತದೆ; ಒಂದು ಕೈ ಬ್ಲಾಕನ್ನು {F} N ಬಲದಿಂದ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ. (kg: ಕಿಲೋಗ್ರಾಂ; N: ನ್ಯೂಟನ್, ಎಳೆತ ಎಷ್ಟು ಬಲವಾದದ್ದು.)","sw.p2":"ನೇತಾಡುವ ತೂಕ ಎಳೆಯುವ ಬಲ {m2} × 9.8 = {W2} N. ಘರ್ಷಣೆ (ಮೇಜಿನ ಉಜ್ಜುವಿಕೆ) ಗರಿಷ್ಠ {mu} × {W1} = {fm} N ವರೆಗೆ ತಡೆಯಬಲ್ಲದು.","sw.p2F":"ನೇತಾಡುವ ತೂಕ ಎಳೆಯುವ ಬಲ {m2} × 9.8 = {W2} N; ಕೈಯ {F} N ಕಳೆದರೆ ಉಳಿಯುವುದು {D} N. ಘರ್ಷಣೆ (ಮೇಜಿನ ಉಜ್ಜುವಿಕೆ) ಗರಿಷ್ಠ {mu} × {W1} = {fm} N ವರೆಗೆ ತಡೆಯಬಲ್ಲದು.","sw.p2Fo":"ನೇತಾಡುವ ತೂಕ ಎಳೆಯುವ ಬಲ {m2} × 9.8 = {W2} N; ಕೈಯ {F} N ಕಳೆದರೆ ಉಳಿಯುವುದು ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ {D} N. ಘರ್ಷಣೆ (ಮೇಜಿನ ಉಜ್ಜುವಿಕೆ) ಗರಿಷ್ಠ {mu} × {W1} = {fm} N ವರೆಗೆ ತಡೆಯಬಲ್ಲದು.","sw.p3still":"{D} N ಎಂಬುದು {fm} N ಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ <b>ಏನೂ ಚಲಿಸುವುದಿಲ್ಲ</b>. ದಾರ T = {T} N ಹಿಡಿದಿರುತ್ತದೆ.","sw.p3fall":"ಉಳಿದ ಬಲ: {D} − {fm} {q} {net} N, ಎರಡೂ ರಾಶಿಗಳಿಗೆ ಹಂಚಿಕೆ: {net} ÷ {M} {q2} <b>{a} m/s²</b>. ದಾರ T = {T} N ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ; ಆ ರಾಶಿ ಬೀಳುತ್ತಿರುವುದರಿಂದ ಇದು ನೇತಾಡುವ ತೂಕಕ್ಕಿಂತ ಕಡಿಮೆ.","sw.p3up":"ಉಳಿದ ಬಲ: {D} − {fm} {q} {net} N, ಎರಡೂ ರಾಶಿಗಳಿಗೆ ಹಂಚಿಕೆ: {net} ÷ {M} {q2} <b>{a} m/s²</b>. ದಾರ T = {T} N ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ, ಕೈ ನೇತಾಡುವ ರಾಶಿಯನ್ನು ಮೇಲಕ್ಕೆ ಎಳೆಯುತ್ತದೆ.","sw.pTryStill":"ಪ್ರಯತ್ನಿಸು: ಬ್ಲಾಕ್‌ಗಳು ಚಲಿಸಲು ಶುರುವಾಗುವವರೆಗೆ ಘರ್ಷಣೆ ಸ್ಲೈಡರ್ (μ) ಕಡಿಮೆ ಮಾಡು.","sw.pTry":"ಪ್ರಯತ್ನಿಸು: ಬೋರ್ಡ್ \"ವಿರಾಮದಲ್ಲಿ\" ಎಂದು ತೋರಿಸಿ ಬಾಣಗಳು ಸಮತೋಲನಗೊಳ್ಳುವವರೆಗೆ ಘರ್ಷಣೆ ಸ್ಲೈಡರ್ (μ) ಹೆಚ್ಚಿಸು.","sw.a1":"ರಾಟೆಯ ಮೇಲೆ ಹೋಗುವ ಒಂದೇ ಹಗ್ಗಕ್ಕೆ ಎರಡು ಬಕೆಟ್‌ಗಳು ನೇತಾಡುತ್ತಿವೆ: ಬಕೆಟ್ m₁ ತೂಕ {m1} kg, ಬಕೆಟ್ m₂ ತೂಕ {m2} kg. (kg: ಕಿಲೋಗ್ರಾಂ; N: ನ್ಯೂಟನ್, ಎಳೆತ ಎಷ್ಟು ಬಲವಾದದ್ದು.)","sw.a1F":"ರಾಟೆಯ ಮೇಲೆ ಹೋಗುವ ಒಂದೇ ಹಗ್ಗಕ್ಕೆ ಎರಡು ಬಕೆಟ್‌ಗಳು ನೇತಾಡುತ್ತಿವೆ: ಬಕೆಟ್ m₁ ತೂಕ {m1} kg, ಬಕೆಟ್ m₂ ತೂಕ {m2} kg; ಒಂದು ಕೈ ಬಕೆಟ್ m₁ ಅನ್ನು {F} N ಬಲದಿಂದ ಕೆಳಗೆ ಎಳೆಯುತ್ತದೆ. (kg: ಕಿಲೋಗ್ರಾಂ; N: ನ್ಯೂಟನ್, ಎಳೆತ ಎಷ್ಟು ಬಲವಾದದ್ದು.)","sw.a2":"ತೂಕಗಳು: {m1} × 9.8 = {W1} N ಮತ್ತು {m2} × 9.8 = {W2} N. ವ್ಯತ್ಯಾಸ: {hi} − {lo} {q} {d} N.","sw.a2F":"ತೂಕಗಳು: {m1} × 9.8 = {W1} N ಮತ್ತು {m2} × 9.8 = {W2} N. m₁ ಬದಿ ಎಳೆಯುವುದು {W1} + {F} = {s1} N. ವ್ಯತ್ಯಾಸ: {hi} − {lo} {q} {d} N.","sw.a3still":"ಎಳೆತಗಳು <b>ಸಮತೋಲನದಲ್ಲಿವೆ</b>, ಆದ್ದರಿಂದ ಯಾವುದೂ ವೇಗ ಪಡೆಯುವುದಿಲ್ಲ. ಹಗ್ಗ T = {T} N ಹಿಡಿದಿರುತ್ತದೆ.","sw.a3down":"ಆ {d} N ಎರಡೂ ಬಕೆಟ್‌ಗಳನ್ನು ಚಲಿಸುತ್ತದೆ: {d} ÷ {M} {q} <b>{a} m/s²</b>, ಬಕೆಟ್ m₂ <b>ಕೆಳಗೆ</b> ಹೋಗುತ್ತದೆ. ಹಗ್ಗ T = {T} N ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ.","sw.a3up":"ಆ {d} N ಎರಡೂ ಬಕೆಟ್‌ಗಳನ್ನು ಚಲಿಸುತ್ತದೆ: {d} ÷ {M} {q} <b>{a} m/s²</b>, ಬಕೆಟ್ m₂ <b>ಮೇಲೆ</b> ಹೋಗುತ್ತದೆ. ಹಗ್ಗ T = {T} N ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ.","sw.aTryStill":"ಪ್ರಯತ್ನಿಸು: ಒಂದು ಬಕೆಟ್ ಭಾರ ಮಾಡಿ, ಬಕೆಟ್‌ಗಳು ಚಲಿಸಲು ಶುರುವಾಗುವುದನ್ನು ನೋಡು.","sw.aTry":"ಪ್ರಯತ್ನಿಸು: ಎರಡೂ ರಾಶಿಗಳನ್ನು ಸಮ ಮಾಡಿ, ವೇಗೋತ್ಕರ್ಷ 0 ಆಗುವುದನ್ನು ನೋಡು.","sw.l1bag":"ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರದ ಮೇಲೆ {m1} kg ಚೀಲ ಇದೆ. ಕ್ಯಾಬಿನ್ ತೂಕ {m2} kg, ಕೇಬಲ್ {F} N (ನ್ಯೂಟನ್: ಎಳೆತ ಎಷ್ಟು ಬಲವಾದದ್ದು) ಬಲದಿಂದ ಮೇಲಕ್ಕೆ ಎಳೆಯುತ್ತದೆ.","sw.l1person":"ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರದ ಮೇಲೆ {m1} kg ವ್ಯಕ್ತಿ ನಿಂತಿದ್ದಾರೆ. ಕ್ಯಾಬಿನ್ ತೂಕ {m2} kg, ಕೇಬಲ್ {F} N (ನ್ಯೂಟನ್: ಎಳೆತ ಎಷ್ಟು ಬಲವಾದದ್ದು) ಬಲದಿಂದ ಮೇಲಕ್ಕೆ ಎಳೆಯುತ್ತದೆ.","sw.cmw":"ಕೇಬಲ್ ಬಲ ಕಳೆ ತೂಕ: {F} − {W}","sw.wmc":"ತೂಕ ಕಳೆ ಕೇಬಲ್ ಬಲ: {W} − {F}","sw.l2":"ಒಟ್ಟು ತೂಕ: {M} × 9.8 = {W} N. {diff} {q} {nt} N, ಆದ್ದರಿಂದ a = {nt} ÷ {M} {q2} <b>{as} m/s²</b> {dir}","sw.lSteady":"(ಸ್ಥಿರ ವೇಗ).","sw.lUp":"ದಿಕ್ಕು <b>ಮೇಲೆ</b>.","sw.lDown":"ದಿಕ್ಕು <b>ಕೆಳಗೆ</b> (ಬೋರ್ಡ್ ಋಣ ಚಿಹ್ನೆ ತೋರಿಸುತ್ತದೆ).","sw.l3zero":"ತೂಕದ ಯಂತ್ರ <b>0</b> ತೋರಿಸುತ್ತದೆ: ವ್ಯಕ್ತಿ ಮತ್ತು ಲಿಫ್ಟ್ ಒಟ್ಟಿಗೆ ಬೀಳುತ್ತಾರೆ, ಆದ್ದರಿಂದ ವ್ಯಕ್ತಿಗೆ ತೂಕವಿಲ್ಲದಂತೆ ಅನಿಸುತ್ತದೆ. ನಿಜವಾದ ಲಿಫ್ಟ್‌ಗಳಿಗೆ ಬ್ರೇಕ್‌ಗಳಿವೆ, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ \"ಹೀಗಾದರೆ\" ಎಂಬ ಊಹೆ.","sw.l3still":"ತೂಕದ ಯಂತ್ರ ಮೇಲಕ್ಕೆ ತಳ್ಳುವ ಬಲ {m1} × (9.8 {s} {as}) {q} {N} N, ಆದ್ದರಿಂದ ಅದು ತೋರಿಸುವುದು <b>{kg} kg</b>, ನಿಜವಾದ ರಾಶಿ.","sw.l3heavy":"ತೂಕದ ಯಂತ್ರ ಮೇಲಕ್ಕೆ ತಳ್ಳುವ ಬಲ {m1} × (9.8 {s} {as}) {q} {N} N, ಆದ್ದರಿಂದ ಅದು ತೋರಿಸುವುದು <b>{kg} kg</b>: ನಿಜವಾದ {m1} kg ಗಿಂತ ಹೆಚ್ಚು.","sw.l3light":"ತೂಕದ ಯಂತ್ರ ಮೇಲಕ್ಕೆ ತಳ್ಳುವ ಬಲ {m1} × (9.8 {s} {as}) {q} {N} N, ಆದ್ದರಿಂದ ಅದು ತೋರಿಸುವುದು <b>{kg} kg</b>: ನಿಜವಾದ {m1} kg ಗಿಂತ ಕಡಿಮೆ.","sw.lGentle":"ನಿಜವಾದ ಲಿಫ್ಟ್‌ಗಳು ನಿಧಾನವಾಗಿ ವೇಗ ಪಡೆಯುತ್ತವೆ, ಸುಮಾರು 2 m/s² ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇದು ಕೇವಲ \"ಹೀಗಾದರೆ\" ಎಂಬ ಊಹೆ.","sw.lTry":"ಪ್ರಯತ್ನಿಸು: ಕೇಬಲ್ ಬಲ F ಕಡಿಮೆ ಮಾಡಿ, ವ್ಯಕ್ತಿಯ ಮೇಲಿನ ಹಸಿರು N ಬಾಣ ಕುಗ್ಗುವುದನ್ನು ನೋಡು: ತೂಕದ ಯಂತ್ರ ಕಡಿಮೆ ತೋರಿಸುತ್ತದೆ.","sw.b1":"ನೀನು {m1} kg ಪೆಟ್ಟಿಗೆಯನ್ನು (m₁) {F} N (ನ್ಯೂಟನ್: ನೀನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀಯ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀಯ; ಅದು ತನ್ನ ಮುಂದಿನ {m2} kg ಪೆಟ್ಟಿಗೆಯನ್ನು (m₂) ತಳ್ಳುತ್ತದೆ. ನೆಲದ ಹಿಡಿತದ ಸಂಖ್ಯೆ {mu} (0 = ಮಂಜುಗಡ್ಡೆ, 0.8 = ತುಂಬಾ ಹಿಡಿತ).","sw.b2":"ಎರಡೂ ಪೆಟ್ಟಿಗೆಗಳ ಮೇಲೆ ಒಟ್ಟು ಘರ್ಷಣೆ: {mu} × {M} × 9.8 = {fr} N.","sw.b3still":"ನಿನ್ನ {F} N ಎಂಬುದು {fr} N ಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ <b>ಏನೂ ಚಲಿಸುವುದಿಲ್ಲ</b>.","sw.b3move":"ಉಳಿದ ಬಲ: {F} − {fr} {q} {net} N, ಆದ್ದರಿಂದ a = {net} ÷ {M} {q2} <b>{a} m/s²</b>. ಪೆಟ್ಟಿಗೆ m₁, ಪೆಟ್ಟಿಗೆ m₂ ಅನ್ನು {P} N ಬಲದಿಂದ ತಳ್ಳುತ್ತದೆ.","sw.bTryStill":"ಪ್ರಯತ್ನಿಸು: ತಳ್ಳುವ ಬಲ F ಅನ್ನು {fr} N ಗಿಂತ ಮೇಲೆ ಏರಿಸಿ, ಪೆಟ್ಟಿಗೆಗಳು ಜಾರುವುದನ್ನು ನೋಡು.","sw.bTry":"ಪ್ರಯತ್ನಿಸು: ಎರಡೂ ರಾಶಿಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿ, ಪೆಟ್ಟಿಗೆಗಳ ನಡುವಿನ ಸಂಪರ್ಕ ಬಲ P ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರಗಳು: ಕರ್ಷಣ, ಲಂಬ ಪ್ರತಿಕ್ರಿಯಾ ಬಲ ಮತ್ತು ಜೋಡಿಸಿದ ಕಾಯಗಳು",
  "fsub":"ಒಂದು ಕಾಯವನ್ನು ಬೇರ್ಪಡಿಸಿ ಅದರ ಮೇಲೆ ವರ್ತಿಸುವ ಪ್ರತಿ ಬಲವನ್ನೂ ಎಳೆಯಿರಿ (ತೂಕ mg, ಲಂಬ ಬಲ N, ಕರ್ಷಣ T, ಘರ್ಷಣೆ f, ಹಾಕಿದ ಬಲ F), ನಂತರ ಆ ಕಾಯಕ್ಕೆ ΣF = m·a",
  "idea":"ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರ ಒಂದು ಕಾಯವನ್ನು ಒಂಟಿಯಾಗಿ, ಅದರ ಮೇಲೆ ವರ್ತಿಸುವ ಎಲ್ಲ ಬಲಗಳೊಂದಿಗೆ ತೋರಿಸುತ್ತದೆ. ಜೋಡಿಸಿದ ಕಾಯಗಳನ್ನು ಒಂದೊಂದಾಗಿ ತೆಗೆದುಕೊಳ್ಳಿ: ದಾರದ ಕರ್ಷಣ ಅಥವಾ ಅವುಗಳ ನಡುವಿನ ಸಂಪರ್ಕ ಬಲ ಎರಡೂ ಚಿತ್ರಗಳಲ್ಲಿ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ಬರುತ್ತದೆ (ಮೂರನೇ ನಿಯಮ).",
  "p.m1":"ದ್ರವ್ಯರಾಶಿ m₁","p.m2":"ದ್ರವ್ಯರಾಶಿ m₂","p.F":"ಹಾಕಿದ ಬಲ F","p.mu":"ಘರ್ಷಣಾ ಗುಣಾಂಕ μ",
  "ex.pulley":"🧪 ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿ ಎಳೆಯುವ ಮೇಜಿನ ಮೇಲಿನ ಬ್ಲಾಕ್","ex.atwood":"🪣 ರಾಟೆಯ ಮೇಲೆ ಎರಡು ಬಕೆಟ್‌ಗಳು","ex.lift":"🛗 ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರ","ex.boxes":"📦 ತಾಗಿರುವ ಎರಡು ಪೆಟ್ಟಿಗೆಗಳನ್ನು ತಳ್ಳುವುದು",
  "b1.pulley":"ಬ್ಲಾಕ್ m₁","b2.pulley":"ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿ m₂","b1.atwood":"ಬಕೆಟ್ m₁","b2.atwood":"ಬಕೆಟ್ m₂","b1.lift":"ವ್ಯಕ್ತಿ m₁","b2.lift":"ಲಿಫ್ಟ್ ಕೋಣೆ m₂","b1.boxes":"ಪೆಟ್ಟಿಗೆ m₁","b2.boxes":"ಪೆಟ್ಟಿಗೆ m₂",
  "v.a":"ವೇಗೋತ್ಕರ್ಷ a","v.T":"ದಾರದ ಕರ್ಷಣ T","v.f":"ಘರ್ಷಣೆ f","v.N":"ವ್ಯಕ್ತಿಯ ಮೇಲಿನ ಲಂಬ ಬಲ N","v.kg":"ತೂಕದ ಯಂತ್ರದ ಓದು","v.P":"ಸಂಪರ್ಕ ಬಲ P","v.state":"ಏನಾಗುತ್ತದೆ","still":"ವಿರಾಮದಲ್ಲೇ ಇರುತ್ತದೆ","moves":"ಚಲಿಸುತ್ತದೆ",
  "t1.pulley":"ಬ್ಲಾಕ್ m₁: ತೂಕ {W1} N ಕೆಳಗೆ, ಲಂಬ ಬಲ {N1} N ಮೇಲೆ, ಕರ್ಷಣ {T} N ರಾಟೆಯ ಕಡೆಗೆ, ಘರ್ಷಣೆ {f} N ಚಲನೆಯ ವಿರುದ್ಧ (ಕೈ {F} N ಹಿಂದಕ್ಕೆ). ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿ m₂: ತೂಕ {W2} N ಕೆಳಗೆ, ಕರ್ಷಣ {T} N ಮೇಲೆ.",
  "t1.atwood":"ಬಕೆಟ್ m₁: ತೂಕ {W1} N ಕೆಳಗೆ, ಕರ್ಷಣ {T} N ಮೇಲೆ, ಕೈ {F} N ಕೆಳಗೆ. ಬಕೆಟ್ m₂: ತೂಕ {W2} N ಕೆಳಗೆ, ಕರ್ಷಣ {T} N ಮೇಲೆ. ನಯವಾದ ರಾಟೆಯ ಮೇಲಿನ ಹಗುರ ದಾರದಲ್ಲಿ ಕರ್ಷಣ ಎಲ್ಲೆಡೆ ಒಂದೇ.",
  "t1.lift":"ವ್ಯಕ್ತಿ: ತೂಕ {W1} N ಕೆಳಗೆ, ತೂಕದ ಯಂತ್ರದ ಲಂಬ ಬಲ {N} N ಮೇಲೆ. ಕೋಣೆ: ಕೇಬಲ್ ಎಳೆತ {F} N ಮೇಲೆ, ಅದರ ತೂಕ {W2} N ಕೆಳಗೆ, ವ್ಯಕ್ತಿಯ ಒತ್ತಡ {N} N ಕೆಳಗೆ (ಮೂರನೇ ನಿಯಮ).",
  "t1.boxes":"ಪೆಟ್ಟಿಗೆ m₁: ತಳ್ಳುವಿಕೆ {F} N ಮುಂದೆ, ಪೆಟ್ಟಿಗೆ m₂ ನಿಂದ ಸಂಪರ್ಕ ಬಲ {P} N ಹಿಂದೆ, ಘರ್ಷಣೆ {f1} N ಹಿಂದೆ. ಪೆಟ್ಟಿಗೆ m₂: ಸಂಪರ್ಕ ಬಲ {P} N ಮುಂದೆ, ಘರ್ಷಣೆ {f2} N ಹಿಂದೆ. ಪ್ರತಿ ಪೆಟ್ಟಿಗೆಗೂ ತೂಕ ಕೆಳಗೆ, ಲಂಬ ಬಲ ಮೇಲೆ.",
  "t2.pulley":"ಎರಡೂ ಕಾಯಗಳು ಒಟ್ಟಿಗೆ: a = (ನಿವ್ವಳ ಎಳೆತ − ಘರ್ಷಣೆ) ÷ (m₁ + m₂) = {a} m/s². ನಂತರ m₂ ಒಂದರ ಚಿತ್ರ (m₂g − T = m₂a) T = {T} N ನೀಡುತ್ತದೆ.",
  "t2.atwood":"ಎರಡೂ ಬಕೆಟ್‌ಗಳು ಒಟ್ಟಿಗೆ: a = (m₂g − m₁g − F) ÷ (m₁ + m₂) = {a} m/s² (m₂ ಕೆಳಗಿಳಿದರೆ +). m₂ ಒಂದರ ಚಿತ್ರ T = m₂(g − a) = {T} N ನೀಡುತ್ತದೆ.",
  "t2.lift":"ಇಡೀ ಲಿಫ್ಟ್: F − (m₁ + m₂)g = (m₁ + m₂)a ಯಿಂದ a = {a} m/s² (ಮೇಲೆ +). ವ್ಯಕ್ತಿ ಮಾತ್ರ: N − m₁g = m₁a ಯಿಂದ N = {N} N, ಆದ್ದರಿಂದ ಯಂತ್ರ {kg} kg ತೋರಿಸುತ್ತದೆ.",
  "t2.boxes":"ಎರಡೂ ಪೆಟ್ಟಿಗೆಗಳು: a = (F − μ(m₁ + m₂)g) ÷ (m₁ + m₂) = {a} m/s². ಪೆಟ್ಟಿಗೆ m₂ ಮಾತ್ರ: P − μm₂g = m₂a ಯಿಂದ P = {P} N.",
  "t2still":"ಎಳೆತ ಗರಿಷ್ಠ ಸ್ಥಿರ ಘರ್ಷಣೆಯನ್ನು ಮೀರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಏನೂ ಚಲಿಸದು: a = 0, ಪ್ರತಿ ಚಿತ್ರದಲ್ಲೂ ಬಲಗಳ ಮೊತ್ತ ಶೂನ್ಯ.",
  "t3.pulley":"ಕೇಳಿ: ಕರ್ಷಣ ನೇತಾಡುವ ತೂಕ m₂g ಗೆ ಸಮವೇ? (ವೇಗೋತ್ಕರ್ಷ ಇಲ್ಲದಾಗ ಮಾತ್ರ; m₂ ಬೀಳುತ್ತಿರುವಾಗ T ಕಡಿಮೆ.)",
  "t3.atwood":"ಕೇಳಿ: ಬಕೆಟ್‌ಗಳು ಚಲಿಸುವಾಗ ಕರ್ಷಣ m₁g ಮತ್ತು m₂g ನಡುವೆ ಏಕೆ ಇರಬೇಕು?",
  "t3.lift":"ಕೇಳಿ: ತೂಕದ ಯಂತ್ರ ನಿಮ್ಮ ನಿಜ ತೂಕಕ್ಕಿಂತ ಕಡಿಮೆ ಯಾವಾಗ ತೋರಿಸುತ್ತದೆ? (ಲಿಫ್ಟ್ ಕೆಳಮುಖವಾಗಿ ವೇಗೋತ್ಕರ್ಷಿಸಿದಾಗ.) ಕೇಬಲ್ ಕಡಿದರೆ? (N = 0: ತೂಕರಹಿತ ಸ್ಥಿತಿ.)",
  "t3.boxes":"ಕೇಳಿ: ಭಾರದ ಪೆಟ್ಟಿಗೆಯಿಂದ ಹಗುರದ್ದನ್ನು ತಳ್ಳಿದಾಗ ಸಂಪರ್ಕ ಬಲ ಹೆಚ್ಚೋ, ಹಗುರದಿಂದ ಭಾರದ್ದನ್ನು ತಳ್ಳಿದಾಗಲೋ?",
  "t4.pulley":"ಘರ್ಷಣೆ ಅಳೆಯುವ ಶಾಲಾ ಪ್ರಯೋಗ ಇದೇ: ಬ್ಲಾಕ್ ಜಾರಲು ಆರಂಭಿಸುವವರೆಗೆ m₂ ಗೆ ತೂಕಗಳನ್ನು ಸೇರಿಸಿ; ಆಗ μ = m₂ ÷ m₁.",
  "t4.atwood":"ಬಾವಿ ಅಥವಾ ಕಟ್ಟಡ ನಿರ್ಮಾಣದಲ್ಲಿ ರಾಟೆಯ ಆಚೆ ಬದಿಯ ಪ್ರತಿಭಾರ ಇದ್ದರೆ, ಕೆಲಸಗಾರ ತೂಕಗಳ ವ್ಯತ್ಯಾಸವನ್ನು ಮಾತ್ರ ನೀಡಬೇಕು.",
  "t4.lift":"ಲಿಫ್ಟ್‌ಗಳಲ್ಲಿ ಪ್ರತಿಭಾರ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೋಟಾರ್ ವ್ಯತ್ಯಾಸವನ್ನು ಮಾತ್ರ ಎತ್ತುತ್ತದೆ. ಮೇಲೆ ಹೊರಡುವಾಗ ಭಾರವಾಗಿ, ಕೆಳಗೆ ಹೊರಡುವಾಗ ಹಗುರವಾಗಿ ಅನಿಸುತ್ತದೆ.",
  "t4.boxes":"ಪೆಟ್ಟಿಗೆಗಳ ಸಾಲು ಅಥವಾ ರೈಲು ಬೋಗಿಗಳನ್ನು ತಳ್ಳುವಾಗ, ಪ್ರತಿ ಜೋಡಣೆ ಹಿಂದಿರುವುದನ್ನು ವೇಗೋತ್ಕರ್ಷಿಸಲು ಬೇಕಾದ ಬಲವನ್ನು ಮಾತ್ರ ಹೊರುತ್ತದೆ.",
  "t5":"ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರ ಎಳೆಯುವುದು ಹೇಗೆ: ಒಂದು ಕಾಯ ಆರಿಸಿ ಪೆಟ್ಟಿಗೆ ಅಥವಾ ಬಿಂದುವಾಗಿ ಎಳೆಯಿರಿ, ಅದರ ಮೇಲೆ ವರ್ತಿಸುವ ಪ್ರತಿ ಬಲವನ್ನೂ ಎಳೆಯಿರಿ (ತೂಕ, ಲಂಬ ಬಲ, ಕರ್ಷಣ, ಘರ್ಷಣೆ, ತಳ್ಳುವಿಕೆ). ಅದು ಇತರರ ಮೇಲೆ ಹಾಕುವ ಬಲಗಳನ್ನು ಬಿಡಿ. ನಂತರ ಪ್ರತಿ ದಿಕ್ಕಿನಲ್ಲಿ ΣF = ma ಬರೆಯಿರಿ.",
  "t6":"ಲಂಬ ಬಲ ಯಾವಾಗಲೂ mg ಅಲ್ಲ: ಕಾಯ ಮೇಲ್ಮೈಯೊಳಗೆ ಹೂತುಹೋಗದಂತೆ ಮೇಲ್ಮೈ ನೀಡಬೇಕಾದ ತಳ್ಳುವಿಕೆಯೇ ಅದು. ಇಲ್ಲಿ ಕಾಯ 1 ರ ಮೇಲಿನ ಲಂಬ ಬಲ {N1} N; ಲಿಫ್ಟ್‌ನಲ್ಲಿ ಅದು m(g + a).",
  "q1.pulley":"ಫಲಕದಲ್ಲಿ: ಮೇಜಿನ ಮೇಲಿನ {m1} kg ಬ್ಲಾಕ್ (μ = {mu}) ರಾಟೆಯ ಮೇಲಿಂದ {m2} kg ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿಗೆ ಕಟ್ಟಲಾಗಿದೆ; ಕೈ ಬ್ಲಾಕ್ ಅನ್ನು {F} N ನಿಂದ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ಕರ್ಷಣ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q1.atwood":"ಫಲಕದಲ್ಲಿ: {m1} kg ಮತ್ತು {m2} kg ಬಕೆಟ್‌ಗಳು ನಯವಾದ ರಾಟೆಯ ಮೇಲೆ ನೇತಾಡುತ್ತಿವೆ; ಕೈ {m1} kg ಬಕೆಟ್ ಅನ್ನು {F} N ನಿಂದ ಕೆಳಗೆ ಎಳೆಯುತ್ತದೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ಕರ್ಷಣ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q1.lift":"ಫಲಕದಲ್ಲಿ: {m1} kg ವ್ಯಕ್ತಿ {m2} kg ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರದ ಮೇಲೆ ನಿಂತಿದ್ದಾನೆ; ಕೇಬಲ್ {F} N ನಿಂದ ಮೇಲೆ ಎಳೆಯುತ್ತದೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ವ್ಯಕ್ತಿಯ ಮೇಲಿನ ಲಂಬ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q1.boxes":"ಫಲಕದಲ್ಲಿ: {m1} kg ಮತ್ತು {m2} kg ಪೆಟ್ಟಿಗೆಗಳು μ = {mu} ಇರುವ ನೆಲದ ಮೇಲೆ ತಾಗಿಕೊಂಡಿವೆ; ಮೊದಲನೆಯದರ ಮೇಲೆ {F} N ತಳ್ಳುವಿಕೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಸಂಪರ್ಕ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "s.still":"ತಳ್ಳುವಿಕೆ ಗರಿಷ್ಠ ಘರ್ಷಣೆಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ a = 0",
  "q2":"ನಯವಾದ ಮೇಜಿನ ಮೇಲಿನ {m1} kg ಟ್ರಾಲಿ ರಾಟೆಯ ಮೇಲಿಂದ {m2} kg ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿಗೆ ಕಟ್ಟಲಾಗಿದೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ದಾರದ ಕರ್ಷಣ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q3":"ಅಟ್‌ವುಡ್ ಯಂತ್ರದಲ್ಲಿ {m1} kg ಮತ್ತು {m2} kg ದ್ರವ್ಯರಾಶಿಗಳು ಹಗುರ ನಯವಾದ ರಾಟೆಯ ಮೇಲೆ ನೇತಾಡುತ್ತಿವೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ಕರ್ಷಣ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q4":"{m} kg ವಿದ್ಯಾರ್ಥಿ ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತೂಕದ ಯಂತ್ರದ ಮೇಲೆ ನಿಂತಿದ್ದಾನೆ; ಲಿಫ್ಟ್ {a} m/s² ನಿಂದ {d} ವೇಗೋತ್ಕರ್ಷಿಸುತ್ತದೆ. ಯಂತ್ರ ಏನು ತೋರಿಸುತ್ತದೆ? (g = 9.8 m/s²)",
  "up":"ಮೇಲ್ಮುಖವಾಗಿ","down":"ಕೆಳಮುಖವಾಗಿ",
  "s4a":"ವಿದ್ಯಾರ್ಥಿಯ ಚಿತ್ರ: N ಮೇಲೆ, mg ಕೆಳಗೆ; N − mg = m × a (ಮೇಲೆ +)",
  "a4":"N = {N} N, ಯಂತ್ರ {kg} kg ತೋರಿಸುತ್ತದೆ",
  "q5":"{F} N ತಳ್ಳುವಿಕೆ ಒಂದಕ್ಕೊಂದು ತಾಗಿರುವ {m1} kg ಮತ್ತು {m2} kg ಬ್ಲಾಕ್‌ಗಳನ್ನು ನಯವಾದ ನೆಲದ ಮೇಲೆ ಚಲಿಸುತ್ತದೆ. ವೇಗೋತ್ಕರ್ಷ ಮತ್ತು ಬ್ಲಾಕ್‌ಗಳ ನಡುವಿನ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"{m} kg ಪೆಟ್ಟಿಗೆ {th}° ಇಳಿಜಾರಿನಲ್ಲಿ ಜಾರದೆ ನಿಂತಿದೆ. ಅದರ ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರ ಎಳೆದು ಲಂಬ ಬಲ ಮತ್ತು ಘರ್ಷಣಾ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "s6a":"ಇಳಿಜಾರಿನ ಉದ್ದಕ್ಕೂ: f = mg sin θ; ಇಳಿಜಾರಿಗೆ ಲಂಬವಾಗಿ: N = mg cos θ",
  "und.smooth":"ನಯವಾದ: μ = 0",
  "c.fbd":"ಮುಕ್ತ ಕಾಯ ರೇಖಾಚಿತ್ರಗಳು","c.still":"ವಿರಾಮದಲ್ಲಿ"
 }
},
kw:{
  en:{law:["free body","free-body","fbd","connected bodies","normal reaction","normal force","string tension","tension in the string","contact force"],
    ex:{pulley:["block on a table","on a table","hanging mass","over a pulley"],atwood:["atwood","bucket","two masses"],lift:["lift","elevator","weighing scale","apparent weight"],boxes:["two boxes","boxes in contact","contact force","blocks in contact"]},
    param:{m1:["block"],F:["push"],mu:["friction"]},
    fb:["free body","free-body","fbd","atwood","apparent weight","weighing scale","contact force","hanging mass","normal reaction","connected bodies"],smooth:["smooth","frictionless"]},
  es:{law:["cuerpo libre","diagrama de cuerpo libre","fuerza normal","fuerza de contacto","tensión de la cuerda","cuerpos unidos"],
    ex:{pulley:["sobre una mesa","masa colgante","polea"],atwood:["atwood","cubo","dos masas"],lift:["ascensor","báscula","peso aparente"],boxes:["dos cajas","cajas en contacto","fuerza de contacto"]},
    param:{m1:["masa"],F:["fuerza","empuje"],mu:["fricción"]},
    fb:["cuerpo libre","atwood","peso aparente","báscula","fuerza de contacto","masa colgante","cuerpos unidos"],smooth:["liso","lisa","sin fricción"]},
  hi:{law:["मुक्त पिंड","मुक्त-पिंड","अभिलंब बल","अभिलंब प्रतिक्रिया","संपर्क बल","डोरी का तनाव","जुड़े पिंड"],
    ex:{pulley:["मेज़ पर","मेज पर","लटकते द्रव्यमान","लटकता द्रव्यमान","गुटका"],atwood:["एटवुड","बाल्टी","बाल्टियाँ"],lift:["लिफ्ट","तौल मशीन","आभासी भार"],boxes:["दो बक्से","सटे","संपर्क बल"]},
    param:{m1:["द्रव्यमान"],F:["बल"],mu:["घर्षण"]},
    fb:["मुक्त पिंड","एटवुड","आभासी भार","तौल मशीन","संपर्क बल","लटकते द्रव्यमान","अभिलंब प्रतिक्रिया"],smooth:["चिकन","घर्षणरहित"]},
  te:{law:["స్వేచ్ఛా వస్తు","అభిలంబ బలం","స్పర్శ బలం","దారం తన్యత","కలిపిన వస్తువు"],
    ex:{pulley:["బల్లపై","వేలాడే ద్రవ్యరాశి","దిమ్మె"],atwood:["అట్‌వుడ్","బకెట్"],lift:["లిఫ్ట్","తూకం యంత్ర","దృశ్య భారం"],boxes:["రెండు పెట్టెల","ఆనుకున్న","స్పర్శ బలం"]},
    param:{m1:["ద్రవ్యరాశి"],F:["బలం"],mu:["ఘర్షణ"]},
    fb:["స్వేచ్ఛా వస్తు","అట్‌వుడ్","దృశ్య భారం","తూకం యంత్ర","స్పర్శ బలం","వేలాడే ద్రవ్యరాశి"],smooth:["నునుపైన","ఘర్షణ లేని"]},
  ta:{law:["தனித்த பொருள்","செங்குத்து விசை","தொடு விசை","கயிற்று இழுவிசை","இணைந்த பொருள்"],
    ex:{pulley:["மேசை மீது","தொங்கும் நிறை","கட்டை"],atwood:["அட்வுட்","வாளி"],lift:["மின்தூக்கி","எடை அளவி","தோற்ற எடை"],boxes:["இரு பெட்டி","ஒட்டிய","தொடு விசை"]},
    param:{m1:["நிறை"],F:["விசை"],mu:["உராய்வு"]},
    fb:["தனித்த பொருள்","அட்வுட்","தோற்ற எடை","எடை அளவி","தொடு விசை","தொங்கும் நிறை"],smooth:["வழுவழுப்பான","உராய்வற்ற"]},
  kn:{law:["ಮುಕ್ತ ಕಾಯ","ಲಂಬ ಪ್ರತಿಕ್ರಿಯಾ","ಸಂಪರ್ಕ ಬಲ","ದಾರದ ಕರ್ಷಣ","ಜೋಡಿಸಿದ ಕಾಯ"],
    ex:{pulley:["ಮೇಜಿನ ಮೇಲೆ","ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿ","ಬ್ಲಾಕ್"],atwood:["ಅಟ್‌ವುಡ್","ಬಕೆಟ್"],lift:["ಲಿಫ್ಟ್","ತೂಕದ ಯಂತ್ರ","ಆಭಾಸ ತೂಕ"],boxes:["ಎರಡು ಪೆಟ್ಟಿಗೆ","ತಾಗಿರುವ","ಸಂಪರ್ಕ ಬಲ"]},
    param:{m1:["ದ್ರವ್ಯರಾಶಿ"],F:["ಬಲ"],mu:["ಘರ್ಷಣೆ"]},
    fb:["ಮುಕ್ತ ಕಾಯ","ಅಟ್‌ವುಡ್","ಆಭಾಸ ತೂಕ","ತೂಕದ ಯಂತ್ರ","ಸಂಪರ್ಕ ಬಲ","ನೇತಾಡುವ ದ್ರವ್ಯರಾಶಿ"],smooth:["ನಯವಾದ","ಘರ್ಷಣೆರಹಿತ"]}
}
});
})(window.TB);
