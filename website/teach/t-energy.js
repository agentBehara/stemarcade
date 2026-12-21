// Conservation of Energy — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='energy', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
TB.topic({
id:ID, subj:'phy', ord:8, short:"m·g·h = ½mv²",
hint:["mass","length"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
route:[{re:'\\bsled|sledge|trineo|स्लेज|స్లెడ్జ్|பனிச்சறுக்கு வண்டி|ಸ್ಲೆಡ್ಜ್|energy bar|energ(y|ía) lost to friction', s:12}],
formula:'v = √(2gh)',
params:{ m:{l:'p.m',u:'kg',min:0.1,max:20000,step:0.1,kind:'mass'}, h:{l:'p.h',u:'m',min:0.05,max:200,step:0.05,kind:'length'}, g:{l:'p.g',u:'m/s²',min:1,max:25,step:0.01,kind:'g'},
  mu:{l:'p.mu',u:'',min:0,max:1,step:0.01}, dd:{l:'p.dd',u:'m',min:0,max:500,step:0.5} },
examples:[
  {id:'coaster',set:{m:500,h:40,g:9.8,mu:0,dd:20}},
  {id:'slide',set:{m:30,h:2.5,g:9.8,mu:0,dd:20}},
  {id:'dam',set:{m:1000,h:100,g:9.8,mu:0,dd:20}},
  {id:'pendulum',set:{m:0.5,h:0.2,g:9.8,mu:0,dd:20}},
  {id:'bike',set:{m:80,h:5,g:9.8,mu:0,dd:20}},
  {id:'sled',set:{m:40,h:10,g:9.8,mu:0.1,dd:60}}
],
calc(p){ const PE=p.m*p.g*p.h, mu=+p.mu||0, d=+p.dd||0, Wf0=mu*p.m*p.g*d, Wf=Math.min(Wf0,PE), KE=PE-Wf, v=Math.sqrt(2*KE/p.m); return {PE,v,kmh:v*3.6,vh:Math.sqrt(p.g*p.h),mu,Wf,KE,stop:Wf0>=PE&&mu>0,ds:mu>0?p.h/mu:0}; },
vals(p,r,ex){ return [[tx('v.m'),fmt(p.m)+' kg'],[tx('v.h'),fmt(p.h)+' m'],[tx('v.PE'),fmt(r.PE)+' J'],[tx('v.KE'),fmt(r.KE)+' J'],[tx('v.v'),fmt(r.v)+' m/s ('+fmt(r.kmh)+' km/h)'],[tx('v.vh'),fmt(r.vh)+' m/s'],['g',fmt(p.g)+' m/s²']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), h=fmt(p.h), g=fmt(p.g), PE=fmt(r.PE), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m,h,g,PE,dd:fmt(p.dd),mu:fmt(r.mu),Wfr:fmt(r.mu*p.m*p.g*p.dd),ds:fmt(r.ds),Wf:fmt(r.Wf),KE:fmt(r.KE),v:fmt(r.v),kmh:fmt(r.kmh)};
  if(['coaster','slide','dam','pendulum','bike','sled'].includes(ex.id)) out.push(S(ex.id,v)+(p.m>({slide:150,pendulum:50,bike:400,sled:600}[ex.id]||1e9)?' '+S('whatIf'):''));
  out.push(S('idea'));
  out.push(S('pe',v)+(Math.abs(p.g-9.8)>0.05?' '+S('gNote',v):''));
  if(r.mu>0&&p.dd>0){ out.push(S('fric',v));
    out.push(S(r.stop?'stop':'left',v)); }
  else out.push(S(ex.id==='dam'?'nofricDam':'nofric',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(p.m),g:fmt(p.g),h:fmt(p.h),PE:fmt(r.PE)}),tx('t2',{PE:fmt(r.PE),v:fmt(r.v),kmh:fmt(r.kmh)}),tx('t3'),
  tx('t4.'+ex.id,{v:fmt(r.v),m:fmt(p.m),h:fmt(p.h),E:fmt(r.PE/1000)}),tx('t5',{PE:fmt(r.PE),x:fmt(Math.sqrt(2*r.PE/10000),3)})].concat(r.mu>0?[tx(r.stop?'t6s':'t6',{mu:fmt(r.mu),m:fmt(p.m),d:fmt(p.dd),Wf:fmt(r.Wf),KE:fmt(r.KE),v:fmt(r.v),ds:fmt(r.ds),PE:fmt(r.PE)})]:[tx('t6z')]).concat(ex.id==='bike'?[tx('k1',{m:fmt(p.m),v:fmt(r.v),KE:fmt(r.PE),v2:fmt(2*r.v),KE4:fmt(4*r.PE),KE2:fmt(2*r.PE)}),tx('k2')]:[]); },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, id=ex.id, yb=470;
  sky(c,W,H);
  // drawn drop height follows h (square root, so tiny and huge drops both fit)
  const Hp=id==='pendulum'?clamp(160*Math.sqrt(p.h/ex.set.h),40,200):clamp(300*Math.sqrt(p.h/ex.set.h),70,330), top=yb-Hp;
  let f, X, Y;   // f = fraction of the height still left (1 at the top, 0 at the bottom); X,Y = where the object is
  if(id==='pendulum'){ const Lp=330, px=360, py=70, th0=Math.acos(clamp(1-Hp/Lp,-1,1)), th=done?0:th0*Math.cos(2.2*t);
    f=(1-Math.cos(th))/Math.max(1e-9,1-Math.cos(th0)); X=px+Lp*Math.sin(th); Y=py+Lp*Math.cos(th);
    c.fillStyle='#795548'; c.fillRect(px-90,py-12,180,12); c.setLineDash([4,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.arc(px,py,Lp,Math.PI/2-th0,Math.PI/2+th0); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(px,py); c.lineTo(X,Y); c.stroke();
    const rb=clamp(16*Math.cbrt(p.m/0.5),9,30); c.fillStyle='#b0bec5'; c.beginPath(); c.arc(X,Y,rb,0,7); c.fill(); c.strokeStyle='#455a64'; c.lineWidth=3; c.stroke();
    const yl=py+Lp, yt=yl-Hp; c.setLineDash([5,5]); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(80,yl); c.lineTo(620,yl); c.moveTo(80,yt); c.lineTo(620,yt); c.stroke(); c.setLineDash([]);
    arrow(c,70,yl,70,yt,THEME.gold,null,3); label(c,'h = '+fmt(p.h)+' m',80,(yl+yt)/2,THEME.gold,16,'left');
  } else {
    const u=done?1:clamp((t%5)/3,0,1), s=(1-Math.cos(Math.PI*u))/2;
    if(id==='coaster'){ const P=q=>[60+540*q,top+Hp*(0.5-0.5*Math.cos(Math.PI*q))];
      c.fillStyle='#7cb342'; c.fillRect(0,yb,W,H-yb); c.strokeStyle='#8d6e63'; c.lineWidth=4; for(let q=0;q<=1;q+=0.1){ const [x,y]=P(q); c.beginPath(); c.moveTo(x,y); c.lineTo(x,yb); c.stroke(); }
      c.strokeStyle='#e53935'; c.lineWidth=7; c.beginPath(); for(let q=0;q<=1.001;q+=0.02){ const [x,y]=P(q); q?c.lineTo(x,y):c.moveTo(x,y); } c.lineTo(660,yb); c.stroke();
      [X,Y]=P(s); const a=Math.atan2(Hp*0.5*Math.PI*Math.sin(Math.PI*s),540); c.save(); c.translate(X,Y); c.rotate(a); c.fillStyle='#fdd835'; rr(c,-30,-30,60,26,8); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(-18,-3,6,0,7); c.arc(18,-3,6,0,7); c.fill(); person(c,0,-26,0.3,'#1565c0'); c.restore(); f=1-s; }
    else if(id==='slide'){ const x0=240, L=Math.max(240,Hp*1.3), P=q=>[x0+L*q,top+Hp*q];
      c.fillStyle='#c5e1a5'; c.fillRect(0,yb,W,H-yb); c.strokeStyle='#546e7a'; c.lineWidth=5; c.beginPath(); c.moveTo(x0-40,yb); c.lineTo(x0-40,top); c.moveTo(x0-4,yb); c.lineTo(x0-4,top); c.stroke();
      c.lineWidth=3; for(let y=top+18;y<yb;y+=26){ c.beginPath(); c.moveTo(x0-40,y); c.lineTo(x0-4,y); c.stroke(); }
      c.strokeStyle='#ff7043'; c.lineWidth=12; c.beginPath(); c.moveTo(x0-4,top); c.lineTo(x0+L,yb-8); c.lineTo(x0+L+40,yb-8); c.stroke();
      [X,Y]=P(s); person(c,X,Y-8,0.75,'#7e57c2'); f=1-s; }
    else if(id==='sled'){ const x0=60, L=Math.max(260,Hp*1.2), P=q=>[x0+L*q,top+Hp*q], fx=x0+L, run=clamp(620-fx,120,480), sf=r.mu>0&&r.PE>0?clamp(r.Wf/r.PE,0,1):0;
      c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(0,top); c.lineTo(x0,top); c.lineTo(fx,yb); c.lineTo(W,yb); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
      c.fillStyle='#8d6e63'; for(let k=0;k<run;k+=9) c.fillRect(fx+k,yb-3,5,3);
      const s2=done?1:clamp(((t%5)/3)*1.6,0,1.6), onHill=s2<=1, q=onHill?(1-Math.cos(Math.PI*s2))/2:1, xr=onHill?0:clamp((s2-1)/0.6,0,1)*run*(r.stop?Math.min(1,r.ds/Math.max(p.dd,1e-9)):1);
      [X,Y]=onHill?P(q):[fx+xr,yb]; c.fillStyle='#c62828'; rr(c,X-26,Y-14,52,12,4); c.fill(); person(c,X,Y-14,0.6,'#1565c0'); f=onHill?1-q:0;
      label(c,'d = '+fmt(p.dd)+' m, μ = '+fmt(r.mu),fx+run/2,yb+28,THEME.fric,14); }
    else if(id==='bike'){ const x0=80, L=Math.max(300,Hp*1.4), P=q=>[x0+L*q,top+Hp*q], a=Math.atan2(Hp,L);
      c.fillStyle='#8bc34a'; c.beginPath(); c.moveTo(0,top); c.lineTo(x0,top); c.lineTo(x0+L,yb); c.lineTo(W,yb); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.fill();
      c.strokeStyle='#616161'; c.lineWidth=6; c.beginPath(); c.moveTo(0,top); c.lineTo(x0,top); c.lineTo(x0+L,yb); c.lineTo(660,yb); c.stroke();
      [X,Y]=P(s); c.save(); c.translate(X,Y-14); c.rotate(a*(1-clamp((s-0.97)*30,0,1))); const wr=done?0:t*6;
      c.strokeStyle='#212121'; c.lineWidth=3; [-20,20].forEach(dx=>{ c.beginPath(); c.arc(dx,0,13,0,7); c.stroke(); c.beginPath(); c.moveTo(dx,0); c.lineTo(dx+13*Math.cos(wr),13*Math.sin(wr)); c.stroke(); });
      c.strokeStyle='#e53935'; c.beginPath(); c.moveTo(-20,0); c.lineTo(-4,-18); c.lineTo(16,-18); c.lineTo(20,0); c.moveTo(-4,-18); c.lineTo(0,0); c.lineTo(16,-18); c.stroke(); c.restore();
      person(c,X-2,Y-30,0.6,'#3949ab'); f=1-s; }
    else { // hydro dam: water drops through the pipe to the turbine
      const wx=200, P=q=>[wx+70+300*q,top+30+(Hp-60)*q];
      c.fillStyle='#4f8fba'; c.fillRect(0,top,wx,yb-top); c.fillStyle='#9e9e9e'; c.beginPath(); c.moveTo(wx,top-20); c.lineTo(wx+50,top-20); c.lineTo(wx+90,yb); c.lineTo(wx,yb); c.closePath(); c.fill();
      c.fillStyle='#6d9f3a'; c.fillRect(wx+90,yb,W,H-yb); c.fillStyle='#4f8fba'; c.fillRect(0,yb,wx+90,H-yb);
      c.strokeStyle='#607d8b'; c.lineWidth=18; c.beginPath(); c.moveTo(...P(0)); c.lineTo(...P(1)); c.stroke(); c.strokeStyle='#90caf9'; c.lineWidth=8; c.stroke();
      const [tx0,ty0]=P(1), ang=done?0:t*(2+r.v*0.15); c.save(); c.translate(tx0+28,ty0); c.fillStyle='#455a64'; c.beginPath(); c.arc(0,0,30,0,7); c.fill(); c.strokeStyle='#ffca28'; c.lineWidth=5;
      for(let k=0;k<4;k++){ const a=ang+k*Math.PI/2; c.beginPath(); c.moveTo(0,0); c.lineTo(26*Math.cos(a),26*Math.sin(a)); c.stroke(); } c.restore();
      [X,Y]=P(s); c.fillStyle='#e3f2fd'; c.beginPath(); c.arc(X,Y,10,0,7); c.fill(); c.strokeStyle='#1565c0'; c.lineWidth=2; c.stroke(); f=1-s; }
    // the drop height
    arrow(c,40,yb,40,top,THEME.gold,null,3); label(c,'h = '+fmt(p.h)+' m',50,(yb+top)/2,THEME.gold,16,'left');
  }
  // live height and speed of the object
  const hn=p.h*clamp(f,0,1), vn=Math.sqrt(Math.max(0,2*p.g*(p.h-hn)));
  label(c,'v = '+fmt(vn)+' m/s',X,Y-(id==='pendulum'?44:id==='slide'?96:56),THEME.vel,15);
  if(id==='bike'){   // KE = ½mv² against speed: twice the speed → 4 × KE; twice the mass → 2 × KE
    const gx=700, gy=430, gw=220, gh=250, vm=Math.max(2*r.v,1e-6), Em=Math.max(4*r.PE,1e-9), Xv=v=>gx+gw*v/vm, Ye=e=>gy-gh*e/Em;
    c.fillStyle=THEME.panel; rr(c,gx-40,gy-gh-56,gw+64,gh+110,12); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-8); c.lineTo(gx,gy); c.lineTo(gx+gw+8,gy); c.stroke();
    const k=done?1:clamp((t%5)/3,0,1);
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let j=0;j<=40*k;j++){ const v=vm*j/40; j?c.lineTo(Xv(v),Ye(0.5*p.m*v*v)):c.moveTo(Xv(v),Ye(0.5*p.m*v*v)); } c.stroke();
    c.strokeStyle=THEME.fric; c.setLineDash([6,5]); c.beginPath(); for(let j=0;j<=28;j++){ const v=r.v*j/20, e=p.m*v*v; if(e>Em) break; j?c.lineTo(Xv(v),Ye(e)):c.moveTo(Xv(v),Ye(e)); } c.stroke(); c.setLineDash([]);
    [[r.v,r.PE,THEME.gold],[2*r.v,4*r.PE,THEME.force]].forEach(([v,e,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(Xv(v),Ye(e),6,0,7); c.fill(); c.strokeStyle=col; c.setLineDash([3,4]); c.lineWidth=1.5; c.beginPath(); c.moveTo(Xv(v),gy); c.lineTo(Xv(v),Ye(e)); c.lineTo(gx,Ye(e)); c.stroke(); c.setLineDash([]); });
    label(c,'KE',gx-18,gy-gh-24,THEME.ink,13); label(c,'v',gx+gw+14,gy+16,THEME.ink,13);
    label(c,'v → '+fmt(r.PE)+' J',gx+70,Ye(r.PE)-16,THEME.gold,13); label(c,'2v → 4 × KE',gx+110,Ye(4*r.PE)+18,THEME.force,13);
    label(c,'2m',gx+gw*0.55,Ye(Math.min(Em,p.m*(0.55*vm)**2))-14,THEME.fric,13);
    label(c,'KE = ½mv²',gx+gw/2,gy+30,THEME.vel,14);
    readout(c,['m = '+fmt(p.m)+' kg · g = '+fmt(p.g)+' m/s²','v = √(2gh) = '+fmt(r.v)+' m/s','KE = ½mv² = '+fmt(r.PE)+' J'],W-330,14);
    return;
  }
  // energy bars: PE turns into KE, the total stays the same
  const fr=r.mu>0, bx=fr?650:690, by=160, bh=270, PEn=r.PE*clamp(f,0,1), lost=fr?r.Wf*clamp(id==='sled'?(f>0?0:1):1-f,0,1):0, KEn=Math.max(0,r.PE-PEn-lost);
  c.fillStyle=THEME.panel; rr(c,bx-14,by-34,fr?316:268,bh+96,12); c.fill();
  (fr?[[PEn,THEME.force,tx('c.pe')],[KEn,THEME.vel,tx('c.ke')],[lost,THEME.fric,tx('c.heat')],[r.PE,THEME.gold,tx('c.tot')]]:[[PEn,THEME.force,tx('c.pe')],[KEn,THEME.vel,tx('c.ke')],[r.PE,THEME.gold,tx('c.tot')]]).forEach(([v,col,name],i)=>{ const x=bx+i*(fr?74:82), hh=r.PE>0?bh*v/r.PE:0;
    c.fillStyle=THEME.grid; c.fillRect(x,by,58,bh); c.fillStyle=col; c.fillRect(x,by+bh-hh,58,hh);
    label(c,fmt(v)+' J',x+29,by-14,col,13); label(c,name,x+29,by+bh+20,THEME.ink,fr?12:14); });
  readout(c,fr?['PE = m·g·h = '+fmt(r.PE)+' J','W_f = μ m g d = '+fmt(r.Wf)+' J','KE = PE − W_f → v = '+fmt(r.v)+' m/s']:['m = '+fmt(p.m)+' kg · g = '+fmt(p.g)+' m/s²','PE = m·g·h = '+fmt(r.PE)+' J','v = √(2gh) = '+fmt(r.v)+' m/s'],W-330,14);
},
problems(p,r,ex){
  const cur=r.mu>0?{from:true,q:tx('q1f',{m:fmt(p.m),o:tx(ex.id+'.o'),h:fmt(p.h),d:fmt(p.dd),mu:fmt(r.mu)}),
    steps:[`PE = m·g·h = ${fmt(p.m)} × ${fmt(p.g)} × ${fmt(p.h)} = ${fmt(r.PE)} J`,`W_f = μ m g d = ${fmt(r.mu)} × ${fmt(p.m)} × ${fmt(p.g)} × ${fmt(p.dd)} = ${fmt(r.mu*p.m*p.g*p.dd)} J`,`KE = PE − W_f = ${fmt(r.KE)} J → v = √(2 KE ÷ m)`],ans:`v = ${fmt(r.v)} m/s`}:{from:true,q:tx('q1',{m:fmt(p.m),o:tx(ex.id+'.o'),h:fmt(p.h),g:fmt(p.g)}),
    steps:[`PE = m·g·h = ${fmt(p.m)} × ${fmt(p.g)} × ${fmt(p.h)} = ${fmt(r.PE)} J`,tx('s1b'),`v = √(2 × ${fmt(p.g)} × ${fmt(p.h)})`],ans:`v = ${fmt(r.v)} m/s`};
  const m2=pick([2,5,10]), h2=pick([1.5,2,3]);
  const q2={q:tx('q2',{m:m2,h:h2}),steps:['PE = m·g·h',`PE = ${m2} × 9.8 × ${h2}`],ans:`PE = ${fmt(m2*9.8*h2)} J`};
  const h3=pick([5,20,45,80]);
  const q3={q:tx('q3',{h:h3}),steps:['m·g·h = ½mv² → v = √(2gh)',`v = √(2 × 10 × ${h3}) = √${20*h3}`],ans:`v = ${fmt(Math.sqrt(20*h3))} m/s`};
  const v4=pick([4,6,8,10]);
  const q4={q:tx('q4',{v:v4}),steps:['½mv² = m·g·h → h = v² ÷ 2g',`h = ${v4}² ÷ 20 = ${v4*v4} ÷ 20`],ans:`h = ${fmt(v4*v4/20)} m`};
  const k5=pick([200,400,800]), x5=pick([5,10]), g5=pick([10,20,50]), U5=0.5*k5*(x5/100)*(x5/100);
  const q5={q:tx('q5',{k:k5,x:x5,m:g5}),steps:[`U = ½kx² = ½ × ${k5} × ${fmt(x5/100)}² = ${fmt(U5)} J`,tx('s5b'),`v = √(2U ÷ m) = √(2 × ${fmt(U5)} ÷ ${fmt(g5/1000)})`],ans:`U = ${fmt(U5)} J · v = ${fmt(Math.sqrt(2*U5/(g5/1000)))} m/s`};
  const m6=pick([2,4,50,1000]), v6=pick([2,3,5,10]), K6=0.5*m6*v6*v6;
  const q6={q:tx('q6',{m:m6,v:v6}),steps:[`KE = ½mv² = ½ × ${m6} × ${v6}² = ${fmt(K6)} J`,tx('s6b',{v:2*v6}),`KE = ½ × ${m6} × ${2*v6}² = ${fmt(4*K6)} J = 4 × ${fmt(K6)} J`],ans:`${fmt(K6)} J → ${fmt(4*K6)} J`};
  const [h7,d7,mu7]=pick([[10,50,0.1],[20,100,0.15],[5,20,0.2],[8,30,0.1]]), m7=pick([20,40,60]), K7=m7*9.8*(h7-mu7*d7);
  const q7={q:tx('q7',{m:m7,h:h7,d:d7,mu:mu7}),steps:[`PE = ${m7} × 9.8 × ${h7} = ${fmt(m7*9.8*h7)} J`,`W_f = μ m g d = ${mu7} × ${m7} × 9.8 × ${d7} = ${fmt(mu7*m7*9.8*d7)} J`,`KE = ${fmt(K7)} J → v = √(2 × ${fmt(K7)} ÷ ${m7})`],ans:`v = ${fmt(Math.sqrt(2*K7/m7))} m/s`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const ms=x.byKind('mass'), ls=x.byKind('length'), vs=x.byKind('speed');
  const MU=/(?:μ|\bmu\b|coefficient of friction|coeficiente de (?:fricción|rozamiento)|घर्षण गुणांक|ఘర్షణ గుణకం|உராய்வுக் குணகம்|ಘರ್ಷಣಾ ಗುಣಾಂಕ)\s*(?:=|of|is|de|:)?\s*(\d*\.\d+|\d+)/.exec(q);
  if(MU){ setP('mu',+MU[1]); nums.filter(n=>n.v===+MU[1]&&!n.kind).forEach(n=>n.kind='used'); if(ls[1]) setP('dd',ls[1].v*ls[1].f); }
  if(ms[0]) setP('m',ms[0].v*ms[0].f); if(ls[0]) setP('h',ls[0].v*ls[0].f);
  else if(vs[0]){ const v=vs[0].v*vs[0].f, h=v*v/(2*x.p.g); setP('h',h,tx('und.v',{v:fmt(v),h:fmt(h)})); }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en", "a 40 kg sled slides down a 10 m snowy hill, then 60 m across rough snow with μ = 0.1", "sled", {"m": 40, "h": 10, "mu": 0.1, "dd": 60}],
  ["es", "un trineo de 40 kg baja una colina nevada de 10 m y luego recorre 60 m de nieve rugosa con μ = 0.1", "sled", {"m": 40, "h": 10, "mu": 0.1, "dd": 60}],
  ["hi", "40 किलो की स्लेज 10 मीटर बर्फ़ीली ढलान से उतरती है, फिर 60 मीटर खुरदरी बर्फ़ पर, μ = 0.1", "sled", {"m": 40, "h": 10, "mu": 0.1, "dd": 60}],
  ["te", "40 కిలోల స్లెడ్జ్ 10 మీటర్ల మంచు కొండ దిగి, తర్వాత 60 మీటర్ల గరుకు మంచుపై, μ = 0.1", "sled", {"m": 40, "h": 10, "mu": 0.1, "dd": 60}],
  ["ta", "40 கிலோ பனிச்சறுக்கு வண்டி 10 மீட்டர் பனி மலையிலிருந்து இறங்கி, பின் 60 மீட்டர் சொரசொரப்பான பனியில், μ = 0.1", "sled", {"m": 40, "h": 10, "mu": 0.1, "dd": 60}],
  ["kn", "40 ಕಿಲೋ ಸ್ಲೆಡ್ಜ್ 10 ಮೀಟರ್ ಹಿಮದ ಬೆಟ್ಟ ಇಳಿದು, ನಂತರ 60 ಮೀಟರ್ ಒರಟು ಹಿಮದ ಮೇಲೆ, μ = 0.1", "sled", {"m": 40, "h": 10, "mu": 0.1, "dd": 60}],
  ["en","a 500 kg roller coaster car drops from 40 m","coaster",{"m":500,"h":40,"g":9.8}],
  ["en","the same roller coaster on the Moon","coaster",{"m":500,"g":1.62}],
  ["en","cyclist and bike 80 kg freewheel down a 5 m hill: kinetic energy at the bottom","bike",{"m":80,"h":5}],
  ["es","ciclista y bicicleta de 80 kg bajan una cuesta de 5 m: ¿qué energía y rapidez tienen abajo?","bike",{"m":80,"h":5}],
  ["hi","80 किलो साइकिल सवार 5 मीटर ढलान से नीचे, गतिज ऊर्जा","bike",{"m":80,"h":5}],
  ["te","80 కిలోల సైకిల్ ప్రయాణికుడు 5 మీటర్ల వాలు నుండి కిందకు, గతిజ శక్తి","bike",{"m":80,"h":5}],
  ["ta","80 கிலோ மிதிவண்டி ஓட்டுநர் 5 மீட்டர் சரிவில் இறங்குகிறார், இயக்க ஆற்றல்","bike",{"m":80,"h":5}],
  ["kn","80 ಕಿಲೋ ಸೈಕಲ್ ಸವಾರ 5 ಮೀಟರ್ ಇಳಿಜಾರಿನಲ್ಲಿ ಇಳಿಯುತ್ತಾನೆ, ಚಲನ ಶಕ್ತಿ","bike",{"m":80,"h":5}],
  ["en","a 30 kg child on a 2.5 m playground slide","slide",{"m":30,"h":2.5}],
  ["en","hydro dam: 1000 kg of water falls 100 m to the turbine","dam",{"m":1000,"h":100}],
  ["en","a 0.5 kg pendulum bob released 0.2 m above its lowest point","pendulum",{"m":0.5,"h":0.2}],
  ["es","un carrito de montaña rusa de 500 kg cae desde 40 metros","coaster",{"m":500,"h":40}],
  ["hi","खेल के मैदान की फिसलपट्टी पर 30 किलो का बच्चा, ऊँचाई 2.5 मीटर","slide",{"m":30,"h":2.5}],
  ["te","జలవిద్యుత్ ఆనకట్ట: 1000 కిలోల నీరు 100 మీటర్ల ఎత్తు నుండి పడుతుంది","dam",{"m":1000,"h":100}],
  ["ta","0.5 கிலோ ஊசல் குண்டு 0.2 மீட்டர் உயரத்திலிருந்து விடப்படுகிறது","pendulum",{"m":0.5,"h":0.2}],
  ["kn","ರೋಲರ್ ಕೋಸ್ಟರ್ 500 ಕಿಲೋ, 40 ಮೀಟರ್ ಎತ್ತರದಿಂದ ಇಳಿಯುತ್ತದೆ","coaster",{"m":500,"h":40}]
],
// every string, by language; keys are written without the "energy." prefix
i18n:{
 en:{
  "sw.coaster":"A roller-coaster car of {m} kg (kilograms: how heavy it is) waits at the top of a {h} m (metres) high hill.","sw.slide":"A child of {m} kg (kilograms: how heavy) sits at the top of a slide {h} m (metres) high.","sw.dam":"Behind a dam, {m} kg (kilograms) of water is ready to fall {h} m (metres) down to a turbine (a wheel that makes electricity).","sw.pendulum":"A pendulum bob of {m} kg (kilograms) is pulled back so it is {h} m (metres) higher than its lowest point.","sw.bike":"A rider and bike of {m} kg (kilograms) stop pedalling at the top of a hill {h} m (metres) high.","sw.sled":"A sled and rider of {m} kg (kilograms) start at the top of a snowy hill {h} m (metres) high.","sw.whatIf":"(That is far heavier than any real one: just a what-if.)","sw.idea":"Energy is never made or destroyed, it only <b>changes form</b>: height energy (<b>potential</b>) turns into movement energy (<b>kinetic</b>) on the way down.","sw.pe":"Height energy at the top = mass × pull of gravity × height = {m} × {g} × {h} = <b>{PE} J</b> (joules: the unit of energy).","sw.gNote":"Here gravity is {g}, not Earth's 9.8.","sw.fric":"On {dd} m of rough ground, rubbing (<b>friction</b>, strength {mu}) turns energy into heat: {mu} × {m} × {g} × {dd} = {Wfr} J.","sw.stop":"That is more than the {PE} J it has, so friction takes <b>all</b> of it: it stops after {ds} m of rough ground. The energy became heat, it did not vanish.","sw.left":"Left for movement: {PE} − {Wf} = {KE} J, so the speed at the end is <b>{v} m/s</b> (metres each second), about {kmh} km/h.","sw.nofric":"With no friction, all {PE} J becomes movement at the bottom: a speed of <b>{v} m/s</b> (metres each second), about {kmh} km/h. A heavier one gets the same speed: mass does not change it, only height does.","sw.nofricDam":"With no friction, all {PE} J becomes movement at the bottom: a speed of <b>{v} m/s</b> (metres each second), about {kmh} km/h. A heavier load gets the same speed: mass does not change it, only height does.","sw.try":"Try it: watch the pink PE bar shrink while the blue KE bar grows as it goes down. Then raise the height slider.",
  "p.mu":"friction coefficient μ (0 = none)","p.dd":"rough distance d","ex.sled":"🛷 Sled on a snowy hill, then rough ground","sled.o":"sled with its rider","t4.sled":"Down the hill the sled turns height into speed; on the rough stretch friction turns that kinetic energy into heat in the snow and the runners. Waxed runners lower μ.","t6":"Friction does work against the motion: W_f = μ m g d = {mu} × {m} × 9.8 × {d} = {Wf} J, which becomes heat. Of the {PE} J at the top, {KE} J is left as kinetic energy, so v = {v} m/s. Total energy is still conserved.","t6s":"Friction takes all the energy: μ m g d would exceed the {PE} J available, so the object stops after h ÷ μ = {ds} m of rough ground. The energy became heat, it did not vanish.","t6z":"With μ = 0 no energy is lost. Set a friction coefficient and a rough distance to see friction work W_f = μ m g d turn part of the energy into heat (4th bar).","q1f":"On the board: the {o} ({m} kg) starts from rest at a height of {h} m, then crosses {d} m of level rough ground with μ = {mu}. Use energy to find its speed at the end. (g = 9.8 m/s²)","q7":"A {m} kg sled starts from rest at the top of a {h} m hill (no friction on the hill), then slides {d} m over level rough snow with μ = {mu}. Find its speed at the end.","c.heat":"heat (friction)",
  "t5":"Spring potential energy: a spring of stiffness k compressed or stretched by x stores U = ½kx² (the area under its F = kx line). To store the same {PE} J, a 10 000 N/m spring would need x = √(2U ÷ k) = {x} m.",
  "q5":"A toy dart gun has a spring with k = {k} N/m. It is pushed in by {x} cm and fires a {m} g dart. Find the energy stored and the dart's launch speed (no losses).",
  "s5b":"All of it becomes kinetic energy: ½mv² = U",
  "name":"Conservation of Energy",
  "ex.bike":"🚲 Cycling downhill: KE = ½mv²","bike.o":"cyclist and bike","t4.bike":"Rolling downhill, the bike turns height into speed. Braking turns that kinetic energy into heat in the brake pads, so fast bikes need good brakes.","k1":"{m} kg at v = {v} m/s has KE = ½mv² = {KE} J. At twice the speed ({v2} m/s) KE is 4 times as much, {KE4} J; twice the mass gives only 2 times as much, {KE2} J.","k2":"That is why speed matters on the road: a car at 60 km/h has 4 times the kinetic energy of the same car at 30 km/h, and needs about 4 times the braking distance.","q6":"A {m} kg object moves at {v} m/s. Find its kinetic energy. What is it at twice the speed?","s6b":"Twice the speed: v = {v} m/s",
  "fsub":"from m·g·h = ½mv²: the mass cancels (no friction)",
  "idea":"Energy is never made or destroyed, only changed: as something falls, its potential energy turns into kinetic energy and the total stays the same.",
  "p.m":"mass m","p.h":"height h",
  "ex.coaster":"🎢 Roller coaster","ex.slide":"🛝 Playground slide","ex.dam":"💧 Hydro dam","ex.pendulum":"🕰️ Pendulum",
  "coaster.o":"roller-coaster car","slide.o":"child","dam.o":"load of water","pendulum.o":"pendulum bob",
  "v.m":"mass","v.h":"drop height","v.PE":"potential energy at the top (m·g·h)","v.KE":"kinetic energy at the bottom (½mv²)","v.v":"speed at the bottom","v.vh":"speed half-way down",
  "t1":"At the top: PE = m·g·h = {m} × {g} × {h} = {PE} J, and it is not moving yet (KE = 0).",
  "t2":"At the bottom all of it has become kinetic energy: ½mv² = {PE} J, so v = √(2gh) = {v} m/s ({kmh} km/h).",
  "t3":"Ask: does a heavier object reach a higher speed at the bottom? (No: the mass cancels, v = √(2gh) for any mass.)",
  "t4.coaster":"Real coasters lose some energy to friction and air, so every later hill must be lower than the first one.",
  "t4.slide":"A real slide has friction, so the child arrives slower than {v} m/s; the lost energy warms the slide.",
  "t4.dam":"Every {m} kg of water falling {h} m brings {E} kJ to the turbine, which turns it into electricity.",
  "t4.pendulum":"A pendulum swaps PE and KE twice in every swing; air slowly takes energy away, so the swings get smaller.",
  "q1":"On the board: a {m} kg {o} starts from rest {h} m up (g = {g} m/s²). How fast is it moving at the bottom? (ignore friction)",
  "s1b":"All PE becomes KE: ½mv² = m·g·h, so v = √(2gh)",
  "q2":"A {m} kg box is lifted onto a shelf {h} m high. How much potential energy does it gain? (g = 9.8 m/s²)",
  "q3":"A ball is dropped from {h} m. How fast is it going just before it hits the ground? (g = 10 m/s², ignore air)",
  "q4":"A skateboarder rolls at {v} m/s at the bottom of a ramp. How high up the ramp can they roll? (g = 10 m/s², ignore friction)",
  "und.v":"speed {v} m/s at the bottom → h = v² ÷ 2g = {h} m",
  "c.pe":"PE","c.ke":"KE","c.tot":"total"
 },
 es:{
  "sw.coaster":"Un carrito de montaña rusa de {m} kg (kilogramos: cuánto pesa) espera en lo alto de una cuesta de {h} m (metros).","sw.slide":"Un niño de {m} kg (kilogramos: cuánto pesa) está sentado en lo alto de un tobogán de {h} m (metros).","sw.dam":"Detrás de una presa, {m} kg (kilogramos) de agua están listos para caer {h} m (metros) hasta una turbina (una rueda que produce electricidad).","sw.pendulum":"La pesa de un péndulo de {m} kg (kilogramos) se lleva hacia atrás hasta quedar {h} m (metros) más alta que su punto más bajo.","sw.bike":"Un ciclista con su bici, {m} kg (kilogramos) en total, deja de pedalear en lo alto de una cuesta de {h} m (metros).","sw.sled":"Un trineo con su piloto, {m} kg (kilogramos) en total, sale de lo alto de una colina nevada de {h} m (metros).","sw.whatIf":"(Es mucho más pesado que cualquiera real: solo es un «¿y si...?».)","sw.idea":"La energía nunca se crea ni se destruye, solo <b>cambia de forma</b>: la energía de altura (<b>potencial</b>) se convierte en energía de movimiento (<b>cinética</b>) al bajar.","sw.pe":"Energía de altura arriba = masa × tirón de la gravedad × altura = {m} × {g} × {h} = <b>{PE} J</b> (julios: la unidad de energía).","sw.gNote":"Aquí la gravedad es {g}, no el 9,8 de la Tierra.","sw.fric":"En {dd} m de suelo áspero, el roce (<b>fricción</b>, de fuerza {mu}) convierte energía en calor: {mu} × {m} × {g} × {dd} = {Wfr} J.","sw.stop":"Es más que los {PE} J que tiene, así que la fricción se lleva <b>toda</b> la energía: se para después de {ds} m de suelo áspero. La energía se volvió calor, no desapareció.","sw.left":"Queda para el movimiento: {PE} − {Wf} = {KE} J, así que la rapidez al final es <b>{v} m/s</b> (metros cada segundo), unos {kmh} km/h.","sw.nofric":"Sin fricción, los {PE} J se vuelven movimiento abajo: una rapidez de <b>{v} m/s</b> (metros cada segundo), unos {kmh} km/h. Uno más pesado llega a la misma rapidez: la masa no la cambia, solo la altura.","sw.nofricDam":"Sin fricción, los {PE} J se vuelven movimiento abajo: una rapidez de <b>{v} m/s</b> (metros cada segundo), unos {kmh} km/h. Una carga más pesada llega a la misma rapidez: la masa no la cambia, solo la altura.","sw.try":"Pruébalo: mira cómo la barra rosa Ep se encoge mientras la barra azul Ec crece al bajar. Luego sube el control de la altura.",
  "p.mu":"coeficiente de fricción μ (0 = sin fricción)","p.dd":"distancia rugosa d","ex.sled":"🛷 Trineo en una colina nevada y luego en suelo rugoso","sled.o":"trineo con su pasajero","t4.sled":"Colina abajo el trineo cambia altura por rapidez; en el tramo rugoso la fricción convierte esa energía cinética en calor en la nieve y en los patines. Encerar los patines baja μ.","t6":"La fricción hace trabajo contra el movimiento: W_f = μ m g d = {mu} × {m} × 9.8 × {d} = {Wf} J, que se vuelve calor. De los {PE} J de arriba quedan {KE} J como energía cinética, así que v = {v} m/s. La energía total se sigue conservando.","t6s":"La fricción se lleva toda la energía: μ m g d superaría los {PE} J disponibles, así que el objeto se detiene tras h ÷ μ = {ds} m de suelo rugoso. La energía se volvió calor, no desapareció.","t6z":"Con μ = 0 no se pierde energía. Pon un coeficiente de fricción y una distancia rugosa para ver cómo el trabajo de fricción W_f = μ m g d convierte parte de la energía en calor (4.ª barra).","q1f":"En la pizarra: el {o} ({m} kg) parte del reposo a {h} m de altura y luego recorre {d} m de suelo llano rugoso con μ = {mu}. Usa la energía para hallar su rapidez al final. (g = 9.8 m/s²)","q7":"Un trineo de {m} kg parte del reposo en lo alto de una colina de {h} m (sin fricción en la colina) y luego desliza {d} m sobre nieve llana rugosa con μ = {mu}. Halla su rapidez al final.","c.heat":"calor (fricción)",
  "t5":"Energía potencial de un resorte: un resorte de constante k comprimido o estirado x guarda U = ½kx² (el área bajo su recta F = kx). Para guardar los mismos {PE} J, un resorte de 10 000 N/m necesitaría x = √(2U ÷ k) = {x} m.",
  "q5":"Una pistola de dardos de juguete tiene un resorte con k = {k} N/m. Se comprime {x} cm y dispara un dardo de {m} g. Halla la energía guardada y la rapidez de salida del dardo (sin pérdidas).",
  "s5b":"Toda se vuelve energía cinética: ½mv² = U",
  "name":"Conservación de la energía",
  "ex.bike":"🚲 En bici cuesta abajo: EC = ½mv²","bike.o":"ciclista y bicicleta","t4.bike":"Cuesta abajo, la bici convierte altura en rapidez. Al frenar, esa energía cinética se vuelve calor en las pastillas de freno; por eso las bicis rápidas necesitan buenos frenos.","k1":"{m} kg a v = {v} m/s tienen EC = ½mv² = {KE} J. Al doble de rapidez ({v2} m/s) la EC es 4 veces mayor, {KE4} J; el doble de masa da solo el doble, {KE2} J.","k2":"Por eso importa la velocidad en la carretera: un coche a 60 km/h tiene 4 veces la energía cinética del mismo coche a 30 km/h y necesita unas 4 veces la distancia de frenado.","q6":"Un objeto de {m} kg se mueve a {v} m/s. Halla su energía cinética. ¿Cuánta tiene al doble de rapidez?","s6b":"Doble de rapidez: v = {v} m/s",
  "fsub":"de m·g·h = ½mv²: la masa se cancela (sin rozamiento)",
  "idea":"La energía no se crea ni se destruye, solo se transforma: al caer, la energía potencial se convierte en energía cinética y el total no cambia.",
  "p.m":"masa m","p.h":"altura h",
  "ex.coaster":"🎢 Montaña rusa","ex.slide":"🛝 Tobogán del parque","ex.dam":"💧 Presa hidroeléctrica","ex.pendulum":"🕰️ Péndulo",
  "coaster.o":"carrito de montaña rusa","slide.o":"niño","dam.o":"masa de agua","pendulum.o":"péndulo",
  "v.m":"masa","v.h":"altura de caída","v.PE":"energía potencial arriba (m·g·h)","v.KE":"energía cinética abajo (½mv²)","v.v":"rapidez abajo","v.vh":"rapidez a mitad de bajada",
  "t1":"Arriba: Ep = m·g·h = {m} × {g} × {h} = {PE} J, y todavía no se mueve (Ec = 0).",
  "t2":"Abajo toda se ha convertido en energía cinética: ½mv² = {PE} J, así que v = √(2gh) = {v} m/s ({kmh} km/h).",
  "t3":"Pregunta: ¿un objeto más pesado llega abajo más rápido? (No: la masa se cancela, v = √(2gh) para cualquier masa.)",
  "t4.coaster":"Las montañas rusas reales pierden algo de energía por rozamiento y aire, por eso cada subida debe ser más baja que la primera.",
  "t4.slide":"Un tobogán real tiene rozamiento: el niño llega más despacio que {v} m/s y la energía perdida calienta el tobogán.",
  "t4.dam":"Cada {m} kg de agua que cae {h} m lleva {E} kJ a la turbina, que la convierte en electricidad.",
  "t4.pendulum":"Un péndulo intercambia Ep y Ec dos veces en cada oscilación; el aire le quita energía poco a poco y las oscilaciones se achican.",
  "q1":"En la pizarra: un {o} de {m} kg parte del reposo a {h} m de altura (g = {g} m/s²). ¿Con qué rapidez llega abajo? (sin rozamiento)",
  "s1b":"Toda la Ep se vuelve Ec: ½mv² = m·g·h, así que v = √(2gh)",
  "q2":"Se sube una caja de {m} kg a un estante de {h} m de altura. ¿Cuánta energía potencial gana? (g = 9.8 m/s²)",
  "q3":"Se deja caer una pelota desde {h} m. ¿Con qué rapidez va justo antes de tocar el suelo? (g = 10 m/s², sin aire)",
  "q4":"Un patinador va a {v} m/s al pie de una rampa. ¿Hasta qué altura puede subir? (g = 10 m/s², sin rozamiento)",
  "und.v":"rapidez {v} m/s abajo → h = v² ÷ 2g = {h} m",
  "c.pe":"Ep","c.ke":"Ec","c.tot":"total"
 },
 hi:{
  "sw.coaster":"{m} kg (किलोग्राम: वह कितनी भारी है) की रोलर-कोस्टर गाड़ी {h} m (मीटर) ऊँची पहाड़ी की चोटी पर रुकी है।","sw.slide":"{m} kg (किलोग्राम: कितना भारी) का एक बच्चा {h} m (मीटर) ऊँची फिसलपट्टी के ऊपर बैठा है।","sw.dam":"बाँध के पीछे {m} kg (किलोग्राम) पानी {h} m (मीटर) नीचे टरबाइन (बिजली बनाने वाला पहिया) तक गिरने को तैयार है।","sw.pendulum":"{m} kg (किलोग्राम) के लोलक के गोले को पीछे खींचा जाता है ताकि वह अपने सबसे निचले बिंदु से {h} m (मीटर) ऊँचा हो।","sw.bike":"{m} kg (किलोग्राम) के सवार और साइकिल {h} m (मीटर) ऊँची पहाड़ी की चोटी पर पैडल चलाना बंद करते हैं।","sw.sled":"{m} kg (किलोग्राम) की स्लेज और सवार {h} m (मीटर) ऊँची बर्फ़ीली पहाड़ी की चोटी से चलते हैं।","sw.whatIf":"(यह किसी भी असली से बहुत भारी है: बस एक \"अगर ऐसा हो तो\"।)","sw.idea":"ऊर्जा न कभी बनती है न नष्ट होती है, बस <b>रूप बदलती है</b>: नीचे आते समय ऊँचाई की ऊर्जा (<b>स्थितिज</b>) गति की ऊर्जा (<b>गतिज</b>) में बदलती है।","sw.pe":"चोटी पर ऊँचाई की ऊर्जा = द्रव्यमान × गुरुत्व का खिंचाव × ऊँचाई = {m} × {g} × {h} = <b>{PE} J</b> (जूल: ऊर्जा की इकाई)।","sw.gNote":"यहाँ गुरुत्व {g} है, पृथ्वी का 9.8 नहीं।","sw.fric":"{dd} m खुरदरी ज़मीन पर रगड़ (<b>घर्षण</b>, ताकत {mu}) ऊर्जा को ऊष्मा में बदलती है: {mu} × {m} × {g} × {dd} = {Wfr} J।","sw.stop":"यह उसके पास के {PE} J से ज़्यादा है, इसलिए घर्षण <b>सारी</b> ऊर्जा ले लेता है: वह {ds} m खुरदरी ज़मीन के बाद रुक जाती है। ऊर्जा ऊष्मा बन गई, गायब नहीं हुई।","sw.left":"गति के लिए बची: {PE} − {Wf} = {KE} J, इसलिए अंत में चाल <b>{v} m/s</b> (हर सेकंड मीटर) है, लगभग {kmh} km/h।","sw.nofric":"बिना घर्षण के, सारी {PE} J नीचे गति बन जाती है: <b>{v} m/s</b> (हर सेकंड मीटर) की चाल, लगभग {kmh} km/h। भारी चीज़ भी उतनी ही चाल पाती है: द्रव्यमान इसे नहीं बदलता, केवल ऊँचाई बदलती है।","sw.nofricDam":"बिना घर्षण के, सारी {PE} J नीचे गति बन जाती है: <b>{v} m/s</b> (हर सेकंड मीटर) की चाल, लगभग {kmh} km/h। भारी भार भी उतनी ही चाल पाता है: द्रव्यमान इसे नहीं बदलता, केवल ऊँचाई बदलती है।","sw.try":"करके देखिए: नीचे आते समय गुलाबी \"स्थितिज\" पट्टी को घटते और नीली \"गतिज\" पट्टी को बढ़ते देखिए। फिर ऊँचाई का स्लाइडर बढ़ाइए।",
  "p.mu":"घर्षण गुणांक μ (0 = कोई नहीं)","p.dd":"खुरदरी दूरी d","ex.sled":"🛷 बर्फ़ीली ढलान पर स्लेज, फिर खुरदरी ज़मीन","sled.o":"सवार सहित स्लेज","t4.sled":"ढलान पर स्लेज ऊँचाई को चाल में बदलती है; खुरदरे हिस्से पर घर्षण उस गतिज ऊर्जा को बर्फ़ और पटरियों में ऊष्मा बना देता है। पटरियों पर मोम लगाने से μ घटता है।","t6":"घर्षण गति के विरुद्ध कार्य करता है: W_f = μ m g d = {mu} × {m} × 9.8 × {d} = {Wf} J, जो ऊष्मा बनता है। ऊपर के {PE} J में से {KE} J गतिज ऊर्जा बचती है, अतः v = {v} m/s। कुल ऊर्जा फिर भी संरक्षित है।","t6s":"घर्षण सारी ऊर्जा ले लेता है: μ m g d उपलब्ध {PE} J से अधिक होगा, अतः वस्तु h ÷ μ = {ds} m खुरदरी ज़मीन के बाद रुक जाती है। ऊर्जा ऊष्मा बनी, नष्ट नहीं हुई।","t6z":"μ = 0 पर कोई ऊर्जा नहीं खोती। घर्षण गुणांक और खुरदरी दूरी चुनिए, तब घर्षण कार्य W_f = μ m g d ऊर्जा का कुछ भाग ऊष्मा बनाता दिखेगा (चौथा स्तंभ)।","q1f":"बोर्ड पर: {o} ({m} kg) {h} m ऊँचाई से विराम से चलती है, फिर μ = {mu} वाली {d} m समतल खुरदरी ज़मीन पार करती है। ऊर्जा से अंत में उसकी चाल ज्ञात कीजिए। (g = 9.8 m/s²)","q7":"{m} kg की स्लेज {h} m ऊँची ढलान के शीर्ष से विराम से चलती है (ढलान पर घर्षण नहीं), फिर μ = {mu} वाली समतल खुरदरी बर्फ़ पर {d} m फिसलती है। अंत में उसकी चाल ज्ञात कीजिए।","c.heat":"ऊष्मा (घर्षण)",
  "t5":"स्प्रिंग की स्थितिज ऊर्जा: k कठोरता वाली स्प्रिंग को x दबाने या खींचने पर U = ½kx² ऊर्जा संचित होती है (F = kx रेखा के नीचे का क्षेत्रफल)। यही {PE} J संचित करने के लिए 10 000 N/m की स्प्रिंग को x = √(2U ÷ k) = {x} m दबाना होगा।",
  "q5":"खिलौना डार्ट बंदूक की स्प्रिंग का k = {k} N/m है। इसे {x} cm दबाकर {m} ग्राम का डार्ट छोड़ा जाता है। संचित ऊर्जा और डार्ट की प्रक्षेप चाल ज्ञात कीजिए (कोई हानि नहीं)।",
  "s5b":"पूरी ऊर्जा गतिज ऊर्जा बनती है: ½mv² = U",
  "name":"ऊर्जा संरक्षण",
  "ex.bike":"🚲 ढलान पर साइकिल: गतिज ऊर्जा = ½mv²","bike.o":"साइकिल और सवार","t4.bike":"ढलान पर उतरते हुए साइकिल ऊँचाई को चाल में बदलती है। ब्रेक लगाने पर यह गतिज ऊर्जा ब्रेक पैड में ऊष्मा बन जाती है, इसलिए तेज़ साइकिल को अच्छे ब्रेक चाहिए।","k1":"{m} kg, v = {v} m/s पर, गतिज ऊर्जा = ½mv² = {KE} J। दोगुनी चाल ({v2} m/s) पर गतिज ऊर्जा 4 गुना, {KE4} J; दोगुने द्रव्यमान से केवल 2 गुना, {KE2} J।","k2":"इसीलिए सड़क पर चाल मायने रखती है: 60 km/h पर चलती कार में उसी कार की 30 km/h वाली गतिज ऊर्जा की 4 गुनी ऊर्जा होती है, और रुकने के लिए लगभग 4 गुनी दूरी चाहिए।","q6":"{m} kg की एक वस्तु {v} m/s से चल रही है। उसकी गतिज ऊर्जा निकालिए। दोगुनी चाल पर कितनी होगी?","s6b":"दोगुनी चाल: v = {v} m/s",
  "fsub":"m·g·h = ½mv² से: द्रव्यमान कट जाता है (घर्षण नहीं)",
  "idea":"ऊर्जा न बनाई जा सकती है, न नष्ट की जा सकती है, केवल रूप बदलती है: गिरते समय स्थितिज ऊर्जा गतिज ऊर्जा में बदलती है और कुल ऊर्जा वही रहती है।",
  "p.m":"द्रव्यमान m","p.h":"ऊँचाई h",
  "ex.coaster":"🎢 रोलर कोस्टर","ex.slide":"🛝 खेल के मैदान की फिसलपट्टी","ex.dam":"💧 जलविद्युत बाँध","ex.pendulum":"🕰️ लोलक",
  "coaster.o":"रोलर कोस्टर की गाड़ी","slide.o":"बच्चा","dam.o":"पानी","pendulum.o":"लोलक का गोलक",
  "v.m":"द्रव्यमान","v.h":"गिरने की ऊँचाई","v.PE":"ऊपर स्थितिज ऊर्जा (m·g·h)","v.KE":"नीचे गतिज ऊर्जा (½mv²)","v.v":"नीचे चाल","v.vh":"आधे रास्ते पर चाल",
  "t1":"ऊपर: स्थितिज ऊर्जा = m·g·h = {m} × {g} × {h} = {PE} J, और अभी वह चल नहीं रहा (गतिज ऊर्जा = 0)।",
  "t2":"नीचे पूरी ऊर्जा गतिज ऊर्जा बन गई: ½mv² = {PE} J, इसलिए v = √(2gh) = {v} m/s ({kmh} km/h)।",
  "t3":"पूछिए: क्या भारी वस्तु नीचे ज़्यादा चाल से पहुँचती है? (नहीं: द्रव्यमान कट जाता है, किसी भी द्रव्यमान के लिए v = √(2gh)।)",
  "t4.coaster":"असली रोलर कोस्टर घर्षण और हवा में कुछ ऊर्जा खोते हैं, इसलिए हर अगली चढ़ाई पहली से नीची होनी चाहिए।",
  "t4.slide":"असली फिसलपट्टी में घर्षण होता है, इसलिए बच्चा {v} m/s से धीमा पहुँचता है; खोई ऊर्जा फिसलपट्टी को गर्म करती है।",
  "t4.dam":"{h} m गिरने वाला हर {m} kg पानी टरबाइन को {E} kJ देता है, जो उसे बिजली में बदलती है।",
  "t4.pendulum":"लोलक हर दोलन में दो बार स्थितिज और गतिज ऊर्जा बदलता है; हवा धीरे-धीरे ऊर्जा ले लेती है, इसलिए दोलन छोटे होते जाते हैं।",
  "q1":"बोर्ड पर: {m} kg का {o} {h} m की ऊँचाई से विराम से चलना शुरू करता है (g = {g} m/s²)। नीचे उसकी चाल कितनी होगी? (घर्षण नगण्य)",
  "s1b":"पूरी स्थितिज ऊर्जा गतिज बनती है: ½mv² = m·g·h, इसलिए v = √(2gh)",
  "q2":"{m} kg का डिब्बा {h} m ऊँची अलमारी पर रखा गया। उसे कितनी स्थितिज ऊर्जा मिली? (g = 9.8 m/s²)",
  "q3":"एक गेंद {h} m की ऊँचाई से गिराई जाती है। ज़मीन से टकराने से ठीक पहले उसकी चाल कितनी है? (g = 10 m/s², हवा नगण्य)",
  "q4":"एक स्केटबोर्डर रैंप के नीचे {v} m/s से चल रहा है। वह रैंप पर कितनी ऊँचाई तक चढ़ सकता है? (g = 10 m/s², घर्षण नगण्य)",
  "und.v":"नीचे चाल {v} m/s → h = v² ÷ 2g = {h} m",
  "c.pe":"स्थितिज","c.ke":"गतिज","c.tot":"कुल"
 },
 te:{
  "sw.coaster":"{m} kg (కిలోగ్రాములు: అది ఎంత బరువు) రోలర్-కోస్టర్ బండి {h} m (మీటర్లు) ఎత్తైన కొండ పైన ఆగి ఉంది.","sw.slide":"{m} kg (కిలోగ్రాములు: ఎంత బరువు) పిల్లవాడు {h} m (మీటర్లు) ఎత్తైన జారుడు బల్ల పైన కూర్చున్నాడు.","sw.dam":"ఆనకట్ట వెనుక {m} kg (కిలోగ్రాములు) నీరు {h} m (మీటర్లు) కిందికి టర్బైన్ (విద్యుత్ తయారుచేసే చక్రం) వరకు పడటానికి సిద్ధంగా ఉంది.","sw.pendulum":"{m} kg (కిలోగ్రాములు) లోలకం గుండును వెనక్కి లాగుతారు, అది తన అత్యల్ప బిందువు కంటే {h} m (మీటర్లు) ఎత్తులో ఉంటుంది.","sw.bike":"{m} kg (కిలోగ్రాములు) సైకిలిస్టు, సైకిలు {h} m (మీటర్లు) ఎత్తైన కొండ పైన పెడల్ తొక్కడం ఆపుతారు.","sw.sled":"{m} kg (కిలోగ్రాములు) స్లెడ్జ్, దాని నడిపేవారు {h} m (మీటర్లు) ఎత్తైన మంచు కొండ పై నుంచి మొదలవుతారు.","sw.whatIf":"(ఇది ఏ నిజమైనదానికంటే చాలా బరువు: కేవలం \"ఒకవేళ\" ఊహ.)","sw.idea":"శక్తి ఎప్పుడూ పుట్టదు, నశించదు, అది కేవలం <b>రూపం మారుతుంది</b>: కిందికి వచ్చేటప్పుడు ఎత్తు శక్తి (<b>స్థితిజ</b>) చలన శక్తిగా (<b>గతిజ</b>) మారుతుంది.","sw.pe":"పైన ఎత్తు శక్తి = ద్రవ్యరాశి × గురుత్వ లాగుడు × ఎత్తు = {m} × {g} × {h} = <b>{PE} J</b> (జౌల్‌లు: శక్తి ప్రమాణం).","sw.gNote":"ఇక్కడ గురుత్వం {g}, భూమి 9.8 కాదు.","sw.fric":"{dd} m గరుకు నేలపై రాపిడి (<b>ఘర్షణ</b>, బలం {mu}) శక్తిని ఉష్ణంగా మారుస్తుంది: {mu} × {m} × {g} × {dd} = {Wfr} J.","sw.stop":"ఇది దానికి ఉన్న {PE} J కంటే ఎక్కువ, కాబట్టి ఘర్షణ శక్తిని <b>మొత్తం</b> తీసుకుంటుంది: అది {ds} m గరుకు నేల తర్వాత ఆగిపోతుంది. శక్తి ఉష్ణంగా మారింది, మాయం కాలేదు.","sw.left":"చలనానికి మిగిలింది: {PE} − {Wf} = {KE} J, కాబట్టి చివర వడి <b>{v} m/s</b> (ప్రతి సెకనుకు మీటర్లు), సుమారు {kmh} km/h.","sw.nofric":"ఘర్షణ లేకపోతే, మొత్తం {PE} J కింద చలనంగా మారుతుంది: <b>{v} m/s</b> (ప్రతి సెకనుకు మీటర్లు) వడి, సుమారు {kmh} km/h. బరువైనదీ అదే వడి పొందుతుంది: ద్రవ్యరాశి దాన్ని మార్చదు, ఎత్తు మాత్రమే మారుస్తుంది.","sw.nofricDam":"ఘర్షణ లేకపోతే, మొత్తం {PE} J కింద చలనంగా మారుతుంది: <b>{v} m/s</b> (ప్రతి సెకనుకు మీటర్లు) వడి, సుమారు {kmh} km/h. బరువైన భారమూ అదే వడి పొందుతుంది: ద్రవ్యరాశి దాన్ని మార్చదు, ఎత్తు మాత్రమే మారుస్తుంది.","sw.try":"ప్రయత్నించండి: కిందికి వస్తున్నప్పుడు గులాబీ \"స్థితిజ\" పట్టీ తగ్గడం, నీలి \"గతిజ\" పట్టీ పెరగడం చూడండి. తర్వాత ఎత్తు స్లైడర్‌ను పెంచండి.",
  "p.mu":"ఘర్షణ గుణకం μ (0 = లేదు)","p.dd":"గరుకు దూరం d","ex.sled":"🛷 మంచు కొండపై స్లెడ్జ్, తర్వాత గరుకు నేల","sled.o":"ప్రయాణికుడితో స్లెడ్జ్","t4.sled":"కొండ దిగుతూ స్లెడ్జ్ ఎత్తును వేగంగా మారుస్తుంది; గరుకు భాగంలో ఘర్షణ ఆ గతిజ శక్తిని మంచులో, పట్టీలలో ఉష్ణంగా మారుస్తుంది. పట్టీలకు మైనం రాస్తే μ తగ్గుతుంది.","t6":"ఘర్షణ చలనానికి వ్యతిరేకంగా పని చేస్తుంది: W_f = μ m g d = {mu} × {m} × 9.8 × {d} = {Wf} J, ఇది ఉష్ణంగా మారుతుంది. పైనున్న {PE} J లో {KE} J గతిజ శక్తిగా మిగులుతుంది, కాబట్టి v = {v} m/s. మొత్తం శక్తి ఇంకా నిత్యత్వం పాటిస్తుంది.","t6s":"ఘర్షణ మొత్తం శక్తిని తీసుకుంటుంది: μ m g d అందుబాటులోని {PE} J కంటే ఎక్కువ, కాబట్టి వస్తువు h ÷ μ = {ds} m గరుకు నేల తర్వాత ఆగిపోతుంది. శక్తి ఉష్ణమైంది, నశించలేదు.","t6z":"μ = 0 అయితే శక్తి నష్టం లేదు. ఘర్షణ గుణకం, గరుకు దూరం ఎంచుకుంటే ఘర్షణ పని W_f = μ m g d శక్తిలో కొంత భాగాన్ని ఉష్ణంగా మార్చడం కనిపిస్తుంది (నాలుగో పట్టీ).","q1f":"బోర్డుపై: {o} ({m} kg) {h} m ఎత్తు నుంచి నిశ్చల స్థితిలో బయలుదేరి, తర్వాత μ = {mu} గల {d} m సమతల గరుకు నేలను దాటుతుంది. శక్తితో చివరి వేగాన్ని కనుగొనండి. (g = 9.8 m/s²)","q7":"{m} kg స్లెడ్జ్ {h} m కొండ శిఖరం నుంచి నిశ్చల స్థితిలో బయలుదేరుతుంది (కొండపై ఘర్షణ లేదు), తర్వాత μ = {mu} గల సమతల గరుకు మంచుపై {d} m జారుతుంది. చివరి వేగాన్ని కనుగొనండి.","c.heat":"ఉష్ణం (ఘర్షణ)",
  "t5":"స్ప్రింగ్ స్థితిజ శక్తి: k దృఢత్వం గల స్ప్రింగ్‌ను x నొక్కినా లాగినా U = ½kx² శక్తి నిల్వ అవుతుంది (F = kx రేఖ కింది వైశాల్యం). ఇదే {PE} J నిల్వ చేయాలంటే 10 000 N/m స్ప్రింగ్‌ను x = √(2U ÷ k) = {x} m నొక్కాలి.",
  "q5":"బొమ్మ డార్ట్ తుపాకీ స్ప్రింగ్ k = {k} N/m. దాన్ని {x} cm నొక్కి {m} గ్రాముల డార్ట్‌ను వదిలారు. నిల్వ శక్తి, డార్ట్ బయలుదేరే వేగం కనుగొనండి (నష్టాలు లేవు).",
  "s5b":"మొత్తం గతిజ శక్తిగా మారుతుంది: ½mv² = U",
  "name":"శక్తి నిత్యత్వ నియమం",
  "ex.bike":"🚲 వాలులో సైకిల్: గతిజ శక్తి = ½mv²","bike.o":"సైకిల్, సవారీ చేసేవారు","t4.bike":"వాలులో దిగేటప్పుడు సైకిల్ ఎత్తును వడిగా మారుస్తుంది. బ్రేకు వేస్తే ఆ గతిజ శక్తి బ్రేకు ప్యాడ్లలో ఉష్ణంగా మారుతుంది, అందుకే వేగంగా వెళ్ళే సైకిళ్ళకు మంచి బ్రేకులు కావాలి.","k1":"{m} kg, v = {v} m/s వద్ద, గతిజ శక్తి = ½mv² = {KE} J. రెట్టింపు వడి ({v2} m/s) వద్ద గతిజ శక్తి 4 రెట్లు, {KE4} J; రెట్టింపు ద్రవ్యరాశి కేవలం 2 రెట్లు, {KE2} J.","k2":"అందుకే రోడ్డుపై వడి ముఖ్యం: 60 km/h వద్ద కారుకు అదే కారు 30 km/h వద్ద ఉన్న దానికంటే 4 రెట్లు గతిజ శక్తి ఉంటుంది, ఆగడానికి సుమారు 4 రెట్లు దూరం కావాలి.","q6":"{m} kg వస్తువు {v} m/s తో కదులుతోంది. దాని గతిజ శక్తి కనుక్కోండి. రెట్టింపు వడి వద్ద అది ఎంత?","s6b":"రెట్టింపు వడి: v = {v} m/s",
  "fsub":"m·g·h = ½mv² నుండి: ద్రవ్యరాశి రద్దవుతుంది (ఘర్షణ లేదు)",
  "idea":"శక్తిని సృష్టించలేము, నాశనం చేయలేము, ఒక రూపం నుండి మరో రూపానికి మార్చగలం: పడేటప్పుడు స్థితిజ శక్తి గతిజ శక్తిగా మారుతుంది, మొత్తం శక్తి మారదు.",
  "p.m":"ద్రవ్యరాశి m","p.h":"ఎత్తు h",
  "ex.coaster":"🎢 రోలర్ కోస్టర్","ex.slide":"🛝 ఆటస్థలం జారుడు బల్ల","ex.dam":"💧 జలవిద్యుత్ ఆనకట్ట","ex.pendulum":"🕰️ లోలకం",
  "coaster.o":"రోలర్ కోస్టర్ బండి","slide.o":"పిల్లవాడు","dam.o":"నీరు","pendulum.o":"లోలకం గుండు",
  "v.m":"ద్రవ్యరాశి","v.h":"పడే ఎత్తు","v.PE":"పైన స్థితిజ శక్తి (m·g·h)","v.KE":"కింద గతిజ శక్తి (½mv²)","v.v":"కింద వడి","v.vh":"సగం దారిలో వడి",
  "t1":"పైన: స్థితిజ శక్తి = m·g·h = {m} × {g} × {h} = {PE} J, ఇంకా కదలడం లేదు (గతిజ శక్తి = 0).",
  "t2":"కింద మొత్తం గతిజ శక్తిగా మారింది: ½mv² = {PE} J, కాబట్టి v = √(2gh) = {v} m/s ({kmh} km/h).",
  "t3":"అడగండి: బరువైన వస్తువు కిందకు ఎక్కువ వడితో చేరుతుందా? (లేదు: ద్రవ్యరాశి రద్దవుతుంది, ఏ ద్రవ్యరాశికైనా v = √(2gh).)",
  "t4.coaster":"నిజమైన రోలర్ కోస్టర్లు ఘర్షణ, గాలి వల్ల కొంత శక్తి కోల్పోతాయి, కాబట్టి తర్వాతి ప్రతి ఎత్తు మొదటిదాని కంటే తక్కువగా ఉండాలి.",
  "t4.slide":"నిజమైన జారుడు బల్లకు ఘర్షణ ఉంటుంది, కాబట్టి పిల్లవాడు {v} m/s కంటే తక్కువ వడితో చేరుతాడు; కోల్పోయిన శక్తి బల్లను వేడి చేస్తుంది.",
  "t4.dam":"{h} m పడే ప్రతి {m} kg నీరు టర్బైన్‌కు {E} kJ ఇస్తుంది, అది దాన్ని విద్యుత్తుగా మారుస్తుంది.",
  "t4.pendulum":"లోలకం ప్రతి డోలనంలో రెండుసార్లు స్థితిజ, గతిజ శక్తులను మార్చుకుంటుంది; గాలి నెమ్మదిగా శక్తిని తీసుకుంటుంది, కాబట్టి డోలనాలు చిన్నవవుతాయి.",
  "q1":"బోర్డుపై: {m} kg {o} {h} m ఎత్తు నుండి నిశ్చల స్థితిలో బయలుదేరుతుంది (g = {g} m/s²). కింద దాని వడి ఎంత? (ఘర్షణను విస్మరించండి)",
  "s1b":"స్థితిజ శక్తి మొత్తం గతిజ శక్తి అవుతుంది: ½mv² = m·g·h, కాబట్టి v = √(2gh)",
  "q2":"{m} kg పెట్టెను {h} m ఎత్తైన అలమరపై పెట్టారు. దానికి ఎంత స్థితిజ శక్తి వచ్చింది? (g = 9.8 m/s²)",
  "q3":"ఒక బంతిని {h} m ఎత్తు నుండి జారవిడిచారు. నేలను తాకే ముందు దాని వడి ఎంత? (g = 10 m/s², గాలిని విస్మరించండి)",
  "q4":"స్కేట్‌బోర్డర్ ర్యాంప్ అడుగున {v} m/s వడితో ఉన్నారు. ర్యాంప్ పైకి ఎంత ఎత్తు వరకు వెళ్ళగలరు? (g = 10 m/s², ఘర్షణను విస్మరించండి)",
  "und.v":"కింద వడి {v} m/s → h = v² ÷ 2g = {h} m",
  "c.pe":"స్థితిజ","c.ke":"గతిజ","c.tot":"మొత్తం"
 },
 ta:{
  "sw.coaster":"{m} kg (கிலோகிராம்: அது எவ்வளவு கனம்) ரோலர்-கோஸ்டர் வண்டி {h} m (மீட்டர்) உயர மேட்டின் உச்சியில் காத்திருக்கிறது.","sw.slide":"{m} kg (கிலோகிராம்: எவ்வளவு கனம்) குழந்தை {h} m (மீட்டர்) உயரச் சறுக்கு மரத்தின் உச்சியில் அமர்ந்திருக்கிறது.","sw.dam":"அணைக்குப் பின்னால் {m} kg (கிலோகிராம்) நீர் {h} m (மீட்டர்) கீழே ஒரு சுழலி (மின்சாரம் தயாரிக்கும் சக்கரம்) வரை விழத் தயாராக உள்ளது.","sw.pendulum":"{m} kg (கிலோகிராம்) ஊசல் குண்டு பின்னால் இழுக்கப்படுகிறது, அது தன் தாழ்ந்த புள்ளியை விட {h} m (மீட்டர்) உயரத்தில் உள்ளது.","sw.bike":"{m} kg (கிலோகிராம்) ஓட்டுநரும் மிதிவண்டியும் {h} m (மீட்டர்) உயர மேட்டின் உச்சியில் மிதிப்பதை நிறுத்துகின்றனர்.","sw.sled":"{m} kg (கிலோகிராம்) பனிச்சறுக்கு வண்டியும் ஓட்டுநரும் {h} m (மீட்டர்) உயரப் பனி மலையின் உச்சியிலிருந்து தொடங்குகின்றனர்.","sw.whatIf":"(இது எந்த உண்மையானதை விடவும் மிகக் கனமானது: வெறும் \"ஒருவேளை\" கற்பனை.)","sw.idea":"ஆற்றல் ஒருபோதும் உருவாவதோ அழிவதோ இல்லை, அது <b>வடிவம் மட்டுமே மாறுகிறது</b>: கீழே வரும்போது உயரத்தால் வரும் ஆற்றல் (<b>நிலை ஆற்றல்</b>) அசைவின் ஆற்றலாக (<b>இயக்க ஆற்றல்</b>) மாறுகிறது.","sw.pe":"உச்சியில் உயர ஆற்றல் = நிறை × ஈர்ப்பு இழுப்பு × உயரம் = {m} × {g} × {h} = <b>{PE} J</b> (ஜூல்: ஆற்றலின் அலகு).","sw.gNote":"இங்கே ஈர்ப்பு {g}, பூமியின் 9.8 அல்ல.","sw.fric":"{dd} m சொரசொரப்பான தரையில் தேய்வு (<b>உராய்வு</b>, வலிமை {mu}) ஆற்றலை வெப்பமாக மாற்றுகிறது: {mu} × {m} × {g} × {dd} = {Wfr} J.","sw.stop":"இது அதனிடம் உள்ள {PE} J ஐ விட அதிகம், எனவே உராய்வு <b>முழு</b> ஆற்றலையும் எடுத்துக்கொள்கிறது: அது {ds} m சொரசொரப்பான தரைக்குப் பின் நின்றுவிடுகிறது. ஆற்றல் வெப்பமானது, மறைந்துவிடவில்லை.","sw.left":"இயக்கத்துக்கு மீதம்: {PE} − {Wf} = {KE} J, எனவே இறுதியில் வேகம் <b>{v} m/s</b> (ஒவ்வொரு விநாடிக்கும் மீட்டர்), சுமார் {kmh} km/h.","sw.nofric":"உராய்வு இல்லையென்றால், முழு {PE} J உம் கீழே இயக்கமாகிறது: <b>{v} m/s</b> (ஒவ்வொரு விநாடிக்கும் மீட்டர்) வேகம், சுமார் {kmh} km/h. கனமானதும் அதே வேகத்தைப் பெறுகிறது: நிறை அதை மாற்றாது, உயரம் மட்டுமே மாற்றும்.","sw.nofricDam":"உராய்வு இல்லையென்றால், முழு {PE} J உம் கீழே இயக்கமாகிறது: <b>{v} m/s</b> (ஒவ்வொரு விநாடிக்கும் மீட்டர்) வேகம், சுமார் {kmh} km/h. கனமான சுமையும் அதே வேகத்தைப் பெறுகிறது: நிறை அதை மாற்றாது, உயரம் மட்டுமே மாற்றும்.","sw.try":"முயன்று பாருங்கள்: கீழே வரும்போது இளஞ்சிவப்பு \"நிலை\" பட்டை சுருங்குவதையும் நீல \"இயக்க\" பட்டை வளர்வதையும் பாருங்கள். பின் உயர நகர்த்தியை உயர்த்துங்கள்.",
  "p.mu":"உராய்வுக் குணகம் μ (0 = இல்லை)","p.dd":"சொரசொரப்புத் தூரம் d","ex.sled":"🛷 பனி மலையில் சறுக்கு வண்டி, பிறகு சொரசொரப்பான தரை","sled.o":"பயணியுடன் சறுக்கு வண்டி","t4.sled":"மலையிறக்கத்தில் சறுக்கு வண்டி உயரத்தை வேகமாக மாற்றுகிறது; சொரசொரப்பான பகுதியில் உராய்வு அந்த இயக்க ஆற்றலைப் பனியிலும் சறுக்குக் கால்களிலும் வெப்பமாக மாற்றுகிறது. மெழுகு பூசினால் μ குறையும்.","t6":"உராய்வு இயக்கத்துக்கு எதிராக வேலை செய்கிறது: W_f = μ m g d = {mu} × {m} × 9.8 × {d} = {Wf} J, இது வெப்பமாகிறது. மேலிருந்த {PE} J இல் {KE} J இயக்க ஆற்றலாக மீதமுள்ளது; எனவே v = {v} m/s. மொத்த ஆற்றல் இன்னும் மாறாமல் உள்ளது.","t6s":"உராய்வு முழு ஆற்றலையும் எடுக்கிறது: μ m g d கிடைக்கும் {PE} J ஐ விட அதிகம்; எனவே பொருள் h ÷ μ = {ds} m சொரசொரப்பான தரைக்குப் பின் நிற்கிறது. ஆற்றல் வெப்பமானது, அழியவில்லை.","t6z":"μ = 0 என்றால் ஆற்றல் இழப்பு இல்லை. உராய்வுக் குணகமும் சொரசொரப்புத் தூரமும் அமைத்தால் உராய்வு வேலை W_f = μ m g d ஆற்றலின் ஒரு பகுதியை வெப்பமாக்குவது தெரியும் (நான்காம் பட்டை).","q1f":"பலகையில்: {o} ({m} kg) {h} m உயரத்திலிருந்து ஓய்விலிருந்து புறப்பட்டு, பின் μ = {mu} உள்ள {d} m சமதள சொரசொரப்பான தரையைக் கடக்கிறது. ஆற்றலைக் கொண்டு இறுதி வேகத்தைக் காண்க. (g = 9.8 m/s²)","q7":"{m} kg சறுக்கு வண்டி {h} m மலையுச்சியிலிருந்து ஓய்விலிருந்து புறப்படுகிறது (மலையில் உராய்வு இல்லை), பின் μ = {mu} உள்ள சமதள சொரசொரப்பான பனியில் {d} m சறுக்குகிறது. இறுதி வேகத்தைக் காண்க.","c.heat":"வெப்பம் (உராய்வு)",
  "t5":"சுருள்வில் நிலை ஆற்றல்: k விறைப்புள்ள சுருள்வில்லை x அழுத்தினாலோ இழுத்தாலோ U = ½kx² ஆற்றல் சேமிக்கப்படும் (F = kx கோட்டின் கீழ்ப் பரப்பு). இதே {PE} J சேமிக்க 10 000 N/m சுருள்வில்லை x = √(2U ÷ k) = {x} m அழுத்த வேண்டும்.",
  "q5":"பொம்மை அம்புத் துப்பாக்கியின் சுருள்வில் k = {k} N/m. அதை {x} cm அழுத்தி {m} கிராம் அம்பை விடுகிறார்கள். சேமித்த ஆற்றலையும் அம்பின் வெளியேறும் வேகத்தையும் காண்க (இழப்பு இல்லை).",
  "s5b":"முழுதும் இயக்க ஆற்றலாகிறது: ½mv² = U",
  "name":"ஆற்றல் அழியா விதி",
  "ex.bike":"🚲 சரிவில் மிதிவண்டி: இயக்க ஆற்றல் = ½mv²","bike.o":"மிதிவண்டியும் ஓட்டுநரும்","t4.bike":"சரிவில் இறங்கும்போது மிதிவண்டி உயரத்தை வேகமாக மாற்றுகிறது. தடை (பிரேக்) பிடித்தால் அந்த இயக்க ஆற்றல் தடைத் திண்டுகளில் வெப்பமாகிறது; அதனால் வேகமான மிதிவண்டிகளுக்கு நல்ல தடைகள் தேவை.","k1":"{m} kg, v = {v} m/s இல், இயக்க ஆற்றல் = ½mv² = {KE} J. இரு மடங்கு வேகத்தில் ({v2} m/s) இயக்க ஆற்றல் 4 மடங்கு, {KE4} J; இரு மடங்கு நிறை 2 மடங்கு மட்டுமே, {KE2} J.","k2":"அதனால்தான் சாலையில் வேகம் முக்கியம்: 60 km/h இல் செல்லும் காருக்கு அதே கார் 30 km/h இல் உள்ளதை விட 4 மடங்கு இயக்க ஆற்றல் உண்டு; நிற்க சுமார் 4 மடங்கு தொலைவு தேவை.","q6":"{m} kg பொருள் {v} m/s வேகத்தில் நகர்கிறது. அதன் இயக்க ஆற்றலைக் காண்க. இரு மடங்கு வேகத்தில் அது எவ்வளவு?","s6b":"இரு மடங்கு வேகம்: v = {v} m/s",
  "fsub":"m·g·h = ½mv² இலிருந்து: நிறை நீங்கிவிடும் (உராய்வு இல்லை)",
  "idea":"ஆற்றலை ஆக்கவோ அழிக்கவோ முடியாது, ஒரு வடிவத்திலிருந்து மற்றொன்றாக மாற்ற மட்டுமே முடியும்: விழும்போது நிலை ஆற்றல் இயக்க ஆற்றலாக மாறுகிறது, மொத்தம் மாறாது.",
  "p.m":"நிறை m","p.h":"உயரம் h",
  "ex.coaster":"🎢 ரோலர் கோஸ்டர்","ex.slide":"🛝 விளையாட்டுத் திடல் சறுக்குமரம்","ex.dam":"💧 நீர்மின் அணைக்கட்டு","ex.pendulum":"🕰️ தனி ஊசல்",
  "coaster.o":"ரோலர் கோஸ்டர் வண்டி","slide.o":"குழந்தை","dam.o":"நீர்","pendulum.o":"ஊசல் குண்டு",
  "v.m":"நிறை","v.h":"விழும் உயரம்","v.PE":"மேலே நிலை ஆற்றல் (m·g·h)","v.KE":"கீழே இயக்க ஆற்றல் (½mv²)","v.v":"கீழே வேகம்","v.vh":"பாதி வழியில் வேகம்",
  "t1":"மேலே: நிலை ஆற்றல் = m·g·h = {m} × {g} × {h} = {PE} J, இன்னும் நகரவில்லை (இயக்க ஆற்றல் = 0).",
  "t2":"கீழே முழுவதும் இயக்க ஆற்றலாக மாறிவிட்டது: ½mv² = {PE} J, எனவே v = √(2gh) = {v} m/s ({kmh} km/h).",
  "t3":"கேளுங்கள்: கனமான பொருள் கீழே அதிக வேகத்தில் வருமா? (இல்லை: நிறை நீங்கிவிடும், எந்த நிறைக்கும் v = √(2gh).)",
  "t4.coaster":"உண்மையான ரோலர் கோஸ்டர்கள் உராய்வாலும் காற்றாலும் சிறிது ஆற்றலை இழக்கின்றன, எனவே பிந்தைய ஒவ்வொரு மேடும் முதலாவதைவிடத் தாழ்வாக இருக்க வேண்டும்.",
  "t4.slide":"உண்மையான சறுக்குமரத்தில் உராய்வு உண்டு, எனவே குழந்தை {v} m/s ஐவிட மெதுவாக வரும்; இழந்த ஆற்றல் சறுக்குமரத்தைச் சூடாக்குகிறது.",
  "t4.dam":"{h} m விழும் ஒவ்வொரு {m} kg நீரும் விசையாழிக்கு {E} kJ தருகிறது, அது அதை மின்சாரமாக மாற்றுகிறது.",
  "t4.pendulum":"ஊசல் ஒவ்வொரு அலைவிலும் இருமுறை நிலை ஆற்றலையும் இயக்க ஆற்றலையும் மாற்றிக்கொள்கிறது; காற்று மெதுவாக ஆற்றலை எடுப்பதால் அலைவுகள் சிறிதாகின்றன.",
  "q1":"பலகையில்: {m} kg {o} {h} m உயரத்திலிருந்து ஓய்வு நிலையில் தொடங்குகிறது (g = {g} m/s²). கீழே அதன் வேகம் என்ன? (உராய்வைப் புறக்கணிக்க)",
  "s1b":"முழு நிலை ஆற்றலும் இயக்க ஆற்றலாகிறது: ½mv² = m·g·h, எனவே v = √(2gh)",
  "q2":"{m} kg பெட்டி {h} m உயர அலமாரியில் வைக்கப்படுகிறது. அது எவ்வளவு நிலை ஆற்றல் பெறுகிறது? (g = 9.8 m/s²)",
  "q3":"ஒரு பந்து {h} m உயரத்திலிருந்து விடப்படுகிறது. தரையைத் தொடுவதற்குச் சற்று முன் அதன் வேகம் என்ன? (g = 10 m/s², காற்றைப் புறக்கணிக்க)",
  "q4":"ஸ்கேட்போர்டு வீரர் சாய்தளத்தின் அடியில் {v} m/s இல் செல்கிறார். சாய்தளத்தில் எவ்வளவு உயரம் வரை ஏற முடியும்? (g = 10 m/s², உராய்வைப் புறக்கணிக்க)",
  "und.v":"கீழே வேகம் {v} m/s → h = v² ÷ 2g = {h} m",
  "c.pe":"நிலை","c.ke":"இயக்க","c.tot":"மொத்தம்"
 },
 kn:{
  "sw.coaster":"{m} kg (ಕಿಲೋಗ್ರಾಂ: ಅದು ಎಷ್ಟು ಭಾರ) ರೋಲರ್-ಕೋಸ್ಟರ್ ಗಾಡಿ {h} m (ಮೀಟರ್) ಎತ್ತರದ ಬೆಟ್ಟದ ತುದಿಯಲ್ಲಿ ಕಾಯುತ್ತಿದೆ.","sw.slide":"{m} kg (ಕಿಲೋಗ್ರಾಂ: ಎಷ್ಟು ಭಾರ) ಮಗು {h} m (ಮೀಟರ್) ಎತ್ತರದ ಜಾರುಬಂಡೆಯ ತುದಿಯಲ್ಲಿ ಕುಳಿತಿದೆ.","sw.dam":"ಅಣೆಕಟ್ಟಿನ ಹಿಂದೆ {m} kg (ಕಿಲೋಗ್ರಾಂ) ನೀರು {h} m (ಮೀಟರ್) ಕೆಳಗೆ ಟರ್ಬೈನ್ (ವಿದ್ಯುತ್ ಉತ್ಪಾದಿಸುವ ಚಕ್ರ) ವರೆಗೆ ಬೀಳಲು ಸಿದ್ಧವಾಗಿದೆ.","sw.pendulum":"{m} kg (ಕಿಲೋಗ್ರಾಂ) ಲೋಲಕದ ಗುಂಡನ್ನು ಹಿಂದಕ್ಕೆ ಎಳೆಯಲಾಗುತ್ತದೆ, ಅದು ತನ್ನ ಅತಿ ಕೆಳಗಿನ ಬಿಂದುವಿಗಿಂತ {h} m (ಮೀಟರ್) ಎತ್ತರದಲ್ಲಿದೆ.","sw.bike":"{m} kg (ಕಿಲೋಗ್ರಾಂ) ಸವಾರ ಮತ್ತು ಸೈಕಲ್ {h} m (ಮೀಟರ್) ಎತ್ತರದ ಬೆಟ್ಟದ ತುದಿಯಲ್ಲಿ ಪೆಡಲ್ ತುಳಿಯುವುದನ್ನು ನಿಲ್ಲಿಸುತ್ತಾರೆ.","sw.sled":"{m} kg (ಕಿಲೋಗ್ರಾಂ) ಹಿಮಜಾರು ಬಂಡಿ ಮತ್ತು ಸವಾರ {h} m (ಮೀಟರ್) ಎತ್ತರದ ಹಿಮದ ಬೆಟ್ಟದ ತುದಿಯಿಂದ ಹೊರಡುತ್ತಾರೆ.","sw.whatIf":"(ಇದು ಯಾವ ನಿಜವಾದದ್ದಕ್ಕಿಂತಲೂ ತುಂಬಾ ಭಾರ: ಕೇವಲ \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.)","sw.idea":"ಶಕ್ತಿ ಎಂದಿಗೂ ಹುಟ್ಟುವುದಿಲ್ಲ, ನಾಶವಾಗುವುದಿಲ್ಲ, ಅದು <b>ರೂಪ ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ</b>: ಕೆಳಗೆ ಬರುವಾಗ ಎತ್ತರದ ಶಕ್ತಿ (<b>ಸ್ಥಿತಿ ಶಕ್ತಿ</b>) ಚಲನೆಯ ಶಕ್ತಿಯಾಗಿ (<b>ಚಲನ ಶಕ್ತಿ</b>) ಬದಲಾಗುತ್ತದೆ.","sw.pe":"ತುದಿಯಲ್ಲಿ ಎತ್ತರದ ಶಕ್ತಿ = ದ್ರವ್ಯರಾಶಿ × ಗುರುತ್ವದ ಸೆಳೆತ × ಎತ್ತರ = {m} × {g} × {h} = <b>{PE} J</b> (ಜೂಲ್: ಶಕ್ತಿಯ ಏಕಮಾನ).","sw.gNote":"ಇಲ್ಲಿ ಗುರುತ್ವ {g}, ಭೂಮಿಯ 9.8 ಅಲ್ಲ.","sw.fric":"{dd} m ಒರಟು ನೆಲದಲ್ಲಿ ಉಜ್ಜುವಿಕೆ (<b>ಘರ್ಷಣೆ</b>, ಬಲ {mu}) ಶಕ್ತಿಯನ್ನು ಶಾಖವಾಗಿ ಬದಲಿಸುತ್ತದೆ: {mu} × {m} × {g} × {dd} = {Wfr} J.","sw.stop":"ಇದು ಅದರ ಬಳಿಯಿರುವ {PE} J ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ <b>ಎಲ್ಲ</b> ಶಕ್ತಿಯನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಅದು {ds} m ಒರಟು ನೆಲದ ನಂತರ ನಿಲ್ಲುತ್ತದೆ. ಶಕ್ತಿ ಶಾಖವಾಯಿತು, ಮಾಯವಾಗಲಿಲ್ಲ.","sw.left":"ಚಲನೆಗೆ ಉಳಿದದ್ದು: {PE} − {Wf} = {KE} J, ಆದ್ದರಿಂದ ಕೊನೆಯಲ್ಲಿ ಜವ <b>{v} m/s</b> (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್), ಸುಮಾರು {kmh} km/h.","sw.nofric":"ಘರ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ, ಎಲ್ಲ {PE} J ಕೆಳಗೆ ಚಲನೆಯಾಗುತ್ತದೆ: <b>{v} m/s</b> (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ಜವ, ಸುಮಾರು {kmh} km/h. ಭಾರವಾದದ್ದೂ ಅದೇ ಜವ ಪಡೆಯುತ್ತದೆ: ದ್ರವ್ಯರಾಶಿ ಅದನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ, ಎತ್ತರ ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ.","sw.nofricDam":"ಘರ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ, ಎಲ್ಲ {PE} J ಕೆಳಗೆ ಚಲನೆಯಾಗುತ್ತದೆ: <b>{v} m/s</b> (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ಜವ, ಸುಮಾರು {kmh} km/h. ಭಾರವಾದ ಹೊರೆಯೂ ಅದೇ ಜವ ಪಡೆಯುತ್ತದೆ: ದ್ರವ್ಯರಾಶಿ ಅದನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ, ಎತ್ತರ ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕೆಳಗೆ ಬರುವಾಗ ಗುಲಾಬಿ \"ಸ್ಥಿತಿ\" ಪಟ್ಟಿ ಕುಗ್ಗುವುದನ್ನು ಮತ್ತು ನೀಲಿ \"ಚಲನ\" ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ. ನಂತರ ಎತ್ತರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ.",
  "p.mu":"ಘರ್ಷಣಾ ಗುಣಾಂಕ μ (0 = ಇಲ್ಲ)","p.dd":"ಒರಟು ದೂರ d","ex.sled":"🛷 ಹಿಮದ ಬೆಟ್ಟದ ಮೇಲೆ ಸ್ಲೆಡ್ಜ್, ನಂತರ ಒರಟು ನೆಲ","sled.o":"ಸವಾರನೊಂದಿಗೆ ಸ್ಲೆಡ್ಜ್","t4.sled":"ಬೆಟ್ಟ ಇಳಿಯುವಾಗ ಸ್ಲೆಡ್ಜ್ ಎತ್ತರವನ್ನು ವೇಗವಾಗಿ ಬದಲಿಸುತ್ತದೆ; ಒರಟು ಭಾಗದಲ್ಲಿ ಘರ್ಷಣೆ ಆ ಚಲನ ಶಕ್ತಿಯನ್ನು ಹಿಮ ಮತ್ತು ಜಾರುಪಟ್ಟಿಗಳಲ್ಲಿ ಉಷ್ಣವಾಗಿಸುತ್ತದೆ. ಮೇಣ ಹಚ್ಚಿದರೆ μ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","t6":"ಘರ್ಷಣೆ ಚಲನೆಯ ವಿರುದ್ಧ ಕೆಲಸ ಮಾಡುತ್ತದೆ: W_f = μ m g d = {mu} × {m} × 9.8 × {d} = {Wf} J, ಇದು ಉಷ್ಣವಾಗುತ್ತದೆ. ಮೇಲಿನ {PE} J ನಲ್ಲಿ {KE} J ಚಲನ ಶಕ್ತಿಯಾಗಿ ಉಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ v = {v} m/s. ಒಟ್ಟು ಶಕ್ತಿ ಇನ್ನೂ ಸಂರಕ್ಷಿತ.","t6s":"ಘರ್ಷಣೆ ಎಲ್ಲ ಶಕ್ತಿಯನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: μ m g d ಲಭ್ಯವಿರುವ {PE} J ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ವಸ್ತು h ÷ μ = {ds} m ಒರಟು ನೆಲದ ನಂತರ ನಿಲ್ಲುತ್ತದೆ. ಶಕ್ತಿ ಉಷ್ಣವಾಯಿತು, ನಾಶವಾಗಲಿಲ್ಲ.","t6z":"μ = 0 ಆದರೆ ಶಕ್ತಿ ನಷ್ಟವಿಲ್ಲ. ಘರ್ಷಣಾ ಗುಣಾಂಕ ಮತ್ತು ಒರಟು ದೂರ ಆರಿಸಿದರೆ ಘರ್ಷಣಾ ಕೆಲಸ W_f = μ m g d ಶಕ್ತಿಯ ಒಂದು ಭಾಗವನ್ನು ಉಷ್ಣವಾಗಿಸುವುದು ಕಾಣುತ್ತದೆ (ನಾಲ್ಕನೇ ಪಟ್ಟಿ).","q1f":"ಫಲಕದಲ್ಲಿ: {o} ({m} kg) {h} m ಎತ್ತರದಿಂದ ವಿರಾಮದಿಂದ ಹೊರಟು, ನಂತರ μ = {mu} ಇರುವ {d} m ಸಮತಟ್ಟಾದ ಒರಟು ನೆಲವನ್ನು ದಾಟುತ್ತದೆ. ಶಕ್ತಿಯಿಂದ ಕೊನೆಯ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)","q7":"{m} kg ಸ್ಲೆಡ್ಜ್ {h} m ಬೆಟ್ಟದ ತುದಿಯಿಂದ ವಿರಾಮದಿಂದ ಹೊರಡುತ್ತದೆ (ಬೆಟ್ಟದ ಮೇಲೆ ಘರ್ಷಣೆ ಇಲ್ಲ), ನಂತರ μ = {mu} ಇರುವ ಸಮತಟ್ಟಾದ ಒರಟು ಹಿಮದ ಮೇಲೆ {d} m ಜಾರುತ್ತದೆ. ಕೊನೆಯ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.","c.heat":"ಉಷ್ಣ (ಘರ್ಷಣೆ)",
  "t5":"ಸ್ಪ್ರಿಂಗ್‌ನ ಸ್ಥಿತಿ ಶಕ್ತಿ: k ದೃಢತೆಯ ಸ್ಪ್ರಿಂಗ್ ಅನ್ನು x ಒತ್ತಿದರೆ ಅಥವಾ ಎಳೆದರೆ U = ½kx² ಶಕ್ತಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ (F = kx ರೇಖೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ). ಇದೇ {PE} J ಸಂಗ್ರಹಿಸಲು 10 000 N/m ಸ್ಪ್ರಿಂಗ್ ಅನ್ನು x = √(2U ÷ k) = {x} m ಒತ್ತಬೇಕು.",
  "q5":"ಆಟಿಕೆ ಡಾರ್ಟ್ ಬಂದೂಕಿನ ಸ್ಪ್ರಿಂಗ್ k = {k} N/m. ಅದನ್ನು {x} cm ಒತ್ತಿ {m} ಗ್ರಾಂ ಡಾರ್ಟ್ ಹಾರಿಸಲಾಗುತ್ತದೆ. ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಮತ್ತು ಡಾರ್ಟ್‌ನ ಹೊರಡುವ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ (ನಷ್ಟವಿಲ್ಲ).",
  "s5b":"ಸಂಪೂರ್ಣವಾಗಿ ಚಲನ ಶಕ್ತಿಯಾಗುತ್ತದೆ: ½mv² = U",
  "name":"ಶಕ್ತಿ ಸಂರಕ್ಷಣೆ",
  "ex.bike":"🚲 ಇಳಿಜಾರಿನಲ್ಲಿ ಸೈಕಲ್: ಚಲನ ಶಕ್ತಿ = ½mv²","bike.o":"ಸೈಕಲ್ ಮತ್ತು ಸವಾರ","t4.bike":"ಇಳಿಜಾರಿನಲ್ಲಿ ಇಳಿಯುವಾಗ ಸೈಕಲ್ ಎತ್ತರವನ್ನು ಜವವಾಗಿ ಬದಲಿಸುತ್ತದೆ. ಬ್ರೇಕ್ ಹಾಕಿದಾಗ ಆ ಚಲನ ಶಕ್ತಿ ಬ್ರೇಕ್ ಪ್ಯಾಡ್‌ಗಳಲ್ಲಿ ಉಷ್ಣವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವೇಗದ ಸೈಕಲ್‌ಗಳಿಗೆ ಒಳ್ಳೆಯ ಬ್ರೇಕ್ ಬೇಕು.","k1":"{m} kg, v = {v} m/s ನಲ್ಲಿ, ಚಲನ ಶಕ್ತಿ = ½mv² = {KE} J. ಎರಡು ಪಟ್ಟು ಜವದಲ್ಲಿ ({v2} m/s) ಚಲನ ಶಕ್ತಿ 4 ಪಟ್ಟು, {KE4} J; ಎರಡು ಪಟ್ಟು ರಾಶಿ ಕೇವಲ 2 ಪಟ್ಟು, {KE2} J.","k2":"ಅದಕ್ಕೇ ರಸ್ತೆಯಲ್ಲಿ ಜವ ಮುಖ್ಯ: 60 km/h ನಲ್ಲಿ ಹೋಗುವ ಕಾರಿಗೆ ಅದೇ ಕಾರು 30 km/h ನಲ್ಲಿದ್ದಾಗಿನ 4 ಪಟ್ಟು ಚಲನ ಶಕ್ತಿ ಇರುತ್ತದೆ, ನಿಲ್ಲಲು ಸುಮಾರು 4 ಪಟ್ಟು ದೂರ ಬೇಕು.","q6":"{m} kg ವಸ್ತು {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ. ಅದರ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ. ಎರಡು ಪಟ್ಟು ಜವದಲ್ಲಿ ಅದು ಎಷ್ಟು?","s6b":"ಎರಡು ಪಟ್ಟು ಜವ: v = {v} m/s",
  "fsub":"m·g·h = ½mv² ನಿಂದ: ದ್ರವ್ಯರಾಶಿ ರದ್ದಾಗುತ್ತದೆ (ಘರ್ಷಣೆ ಇಲ್ಲ)",
  "idea":"ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಲೂ ನಾಶಪಡಿಸಲೂ ಸಾಧ್ಯವಿಲ್ಲ, ಒಂದು ರೂಪದಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಬದಲಿಸಬಹುದು ಅಷ್ಟೇ: ಬೀಳುವಾಗ ಸ್ಥಿತಿ ಶಕ್ತಿ ಚಲನ ಶಕ್ತಿಯಾಗುತ್ತದೆ, ಒಟ್ಟು ಬದಲಾಗುವುದಿಲ್ಲ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.h":"ಎತ್ತರ h",
  "ex.coaster":"🎢 ರೋಲರ್ ಕೋಸ್ಟರ್","ex.slide":"🛝 ಆಟದ ಮೈದಾನದ ಜಾರುಬಂಡೆ","ex.dam":"💧 ಜಲವಿದ್ಯುತ್ ಅಣೆಕಟ್ಟು","ex.pendulum":"🕰️ ಲೋಲಕ",
  "coaster.o":"ರೋಲರ್ ಕೋಸ್ಟರ್ ಬಂಡಿ","slide.o":"ಮಗು","dam.o":"ನೀರು","pendulum.o":"ಲೋಲಕದ ಗುಂಡು",
  "v.m":"ದ್ರವ್ಯರಾಶಿ","v.h":"ಬೀಳುವ ಎತ್ತರ","v.PE":"ಮೇಲೆ ಸ್ಥಿತಿ ಶಕ್ತಿ (m·g·h)","v.KE":"ಕೆಳಗೆ ಚಲನ ಶಕ್ತಿ (½mv²)","v.v":"ಕೆಳಗೆ ಜವ","v.vh":"ಅರ್ಧ ದಾರಿಯಲ್ಲಿ ಜವ",
  "t1":"ಮೇಲೆ: ಸ್ಥಿತಿ ಶಕ್ತಿ = m·g·h = {m} × {g} × {h} = {PE} J, ಇನ್ನೂ ಚಲಿಸುತ್ತಿಲ್ಲ (ಚಲನ ಶಕ್ತಿ = 0).",
  "t2":"ಕೆಳಗೆ ಎಲ್ಲವೂ ಚಲನ ಶಕ್ತಿಯಾಗಿದೆ: ½mv² = {PE} J, ಆದ್ದರಿಂದ v = √(2gh) = {v} m/s ({kmh} km/h).",
  "t3":"ಕೇಳಿ: ಭಾರವಾದ ವಸ್ತು ಕೆಳಗೆ ಹೆಚ್ಚು ಜವದಿಂದ ತಲುಪುತ್ತದೆಯೇ? (ಇಲ್ಲ: ದ್ರವ್ಯರಾಶಿ ರದ್ದಾಗುತ್ತದೆ, ಯಾವುದೇ ದ್ರವ್ಯರಾಶಿಗೆ v = √(2gh).)",
  "t4.coaster":"ನಿಜವಾದ ರೋಲರ್ ಕೋಸ್ಟರ್‌ಗಳು ಘರ್ಷಣೆ ಮತ್ತು ಗಾಳಿಯಿಂದ ಸ್ವಲ್ಪ ಶಕ್ತಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಆದ್ದರಿಂದ ನಂತರದ ಪ್ರತಿ ಏರು ಮೊದಲನೆಯದಕ್ಕಿಂತ ತಗ್ಗಾಗಿರಬೇಕು.",
  "t4.slide":"ನಿಜವಾದ ಜಾರುಬಂಡೆಯಲ್ಲಿ ಘರ್ಷಣೆ ಇದೆ, ಆದ್ದರಿಂದ ಮಗು {v} m/s ಗಿಂತ ನಿಧಾನವಾಗಿ ತಲುಪುತ್ತದೆ; ಕಳೆದ ಶಕ್ತಿ ಜಾರುಬಂಡೆಯನ್ನು ಬಿಸಿ ಮಾಡುತ್ತದೆ.",
  "t4.dam":"{h} m ಬೀಳುವ ಪ್ರತಿ {m} kg ನೀರು ಟರ್ಬೈನ್‌ಗೆ {E} kJ ನೀಡುತ್ತದೆ, ಅದು ಅದನ್ನು ವಿದ್ಯುತ್ತಾಗಿ ಬದಲಿಸುತ್ತದೆ.",
  "t4.pendulum":"ಲೋಲಕ ಪ್ರತಿ ಆಂದೋಲನದಲ್ಲಿ ಎರಡು ಬಾರಿ ಸ್ಥಿತಿ ಮತ್ತು ಚಲನ ಶಕ್ತಿಗಳನ್ನು ಬದಲಿಸುತ್ತದೆ; ಗಾಳಿ ನಿಧಾನವಾಗಿ ಶಕ್ತಿ ಕಸಿಯುವುದರಿಂದ ಆಂದೋಲನಗಳು ಚಿಕ್ಕದಾಗುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg {o} {h} m ಎತ್ತರದಿಂದ ವಿರಾಮದಿಂದ ಹೊರಡುತ್ತದೆ (g = {g} m/s²). ಕೆಳಗೆ ಅದರ ಜವ ಎಷ್ಟು? (ಘರ್ಷಣೆ ಉಪೇಕ್ಷಿಸಿ)",
  "s1b":"ಸ್ಥಿತಿ ಶಕ್ತಿ ಪೂರ್ತಿ ಚಲನ ಶಕ್ತಿಯಾಗುತ್ತದೆ: ½mv² = m·g·h, ಆದ್ದರಿಂದ v = √(2gh)",
  "q2":"{m} kg ಪೆಟ್ಟಿಗೆಯನ್ನು {h} m ಎತ್ತರದ ಕಪಾಟಿನ ಮೇಲೆ ಇಡಲಾಗಿದೆ. ಅದು ಎಷ್ಟು ಸ್ಥಿತಿ ಶಕ್ತಿ ಪಡೆಯುತ್ತದೆ? (g = 9.8 m/s²)",
  "q3":"ಒಂದು ಚೆಂಡನ್ನು {h} m ಎತ್ತರದಿಂದ ಬೀಳಿಸಲಾಗಿದೆ. ನೆಲ ತಾಗುವ ಸ್ವಲ್ಪ ಮೊದಲು ಅದರ ಜವ ಎಷ್ಟು? (g = 10 m/s², ಗಾಳಿ ಉಪೇಕ್ಷಿಸಿ)",
  "q4":"ಸ್ಕೇಟ್‌ಬೋರ್ಡರ್ ಇಳಿಜಾರಿನ ಬುಡದಲ್ಲಿ {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತಿದ್ದಾರೆ. ಇಳಿಜಾರಿನಲ್ಲಿ ಎಷ್ಟು ಎತ್ತರ ಏರಬಹುದು? (g = 10 m/s², ಘರ್ಷಣೆ ಉಪೇಕ್ಷಿಸಿ)",
  "und.v":"ಕೆಳಗೆ ಜವ {v} m/s → h = v² ÷ 2g = {h} m",
  "c.pe":"ಸ್ಥಿತಿ","c.ke":"ಚಲನ","c.tot":"ಒಟ್ಟು"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words
kw:{
  en:{law:["energy","potential energy","kinetic energy","mgh","½mv","conservation of energy","drops from","dropped from","falls from","released from","speed at the bottom"],
    ex:{sled:["sled", "sledge", "snowy hill"],bike:["cyclist","bicycle","bike","freewheel","downhill"],coaster:["roller coaster","coaster"],slide:["slide","playground"],dam:[" dam ","dam:","dam,","hydro","turbine","waterfall"],pendulum:["pendulum","pendulum bob","swing"]},
    param:{m:["mass"],h:["height","drop"]}},
  es:{law:["energía","energía potencial","energía cinética","conservación de la energía","cae desde"],
    ex:{sled:["trineo", "colina nevada"],bike:["ciclista","bicicleta","cuesta abajo"],coaster:["montaña rusa"],slide:["tobogán","resbaladilla"],dam:["presa","represa","hidroeléctrica","turbina","cascada"],pendulum:["péndulo","columpio"]},
    param:{m:["masa"],h:["altura"]}},
  hi:{law:["ऊर्जा","स्थितिज","गतिज","ऊर्जा संरक्षण"],
    ex:{sled:["स्लेज", "बर्फ़ीली ढलान"],bike:["साइकिल","ढलान"],coaster:["रोलर कोस्टर","कोस्टर"],slide:["फिसलपट्टी","फिसलपट्टि","स्लाइड"],dam:["बाँध","बांध","जलविद्युत","टरबाइन","झरना"],pendulum:["लोलक","दोलक","झूला"]},
    param:{m:["द्रव्यमान"],h:["ऊँचाई","ऊंचाई"]}},
  te:{law:["స్థితిజ శక్తి","గతిజ శక్తి","శక్తి నిత్యత్వ","స్థితిజ","గతిజ"],
    ex:{sled:["స్లెడ్జ్", "మంచు కొండ"],bike:["సైకిల","వాలు నుండి"],coaster:["రోలర్ కోస్టర్","కోస్టర్"],slide:["జారుడు బల్ల","స్లయిడ్"],dam:["ఆనకట్ట","జలవిద్యుత్","టర్బైన్","జలపాతం"],pendulum:["లోలకం","లోలక","ఊయల"]},
    param:{m:["ద్రవ్యరాశి"],h:["ఎత్తు"]}},
  ta:{law:["நிலை ஆற்றல்","இயக்க ஆற்றல்","ஆற்றல் அழியா","ஆற்றல்"],
    ex:{sled:["பனிச்சறுக்கு வண்டி", "சறுக்கு வண்டி", "பனி மலை"],bike:["மிதிவண்டி","சைக்கிள","சரிவில"],coaster:["ரோலர் கோஸ்டர்","கோஸ்டர்"],slide:["சறுக்குமரம்","சறுக்கு மரம்"],dam:["அணைக்கட்டு","நீர்மின்","விசையாழி","நீர்வீழ்ச்சி"],pendulum:["ஊசல்","ஊஞ்சல்"]},
    param:{m:["நிறை"],h:["உயரம்"]}},
  kn:{law:["ಸ್ಥಿತಿ ಶಕ್ತಿ","ಚಲನ ಶಕ್ತಿ","ಶಕ್ತಿ ಸಂರಕ್ಷಣೆ"],
    ex:{sled:["ಸ್ಲೆಡ್ಜ್", "ಹಿಮದ ಬೆಟ್ಟ"],bike:["ಸೈಕಲ","ಇಳಿಜಾರಿನಲ್ಲಿ"],coaster:["ರೋಲರ್ ಕೋಸ್ಟರ್","ಕೋಸ್ಟರ್"],slide:["ಜಾರುಬಂಡೆ","ಜಾರುಬಂಡಿ","ಸ್ಲೈಡ್"],dam:["ಅಣೆಕಟ್ಟು","ಜಲವಿದ್ಯುತ್","ಟರ್ಬೈನ್","ಜಲಪಾತ"],pendulum:["ಲೋಲಕ","ಉಯ್ಯಾಲೆ"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],h:["ಎತ್ತರ"]}}
}
});
})(window.TB);
