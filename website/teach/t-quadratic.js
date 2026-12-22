// Quadratic Equations — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='quadratic', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// a·v² + b·v + c written the school way: "−4.9t² + 20t + 1.5"
const poly=(a,b,c,v)=>{ v=v||'x'; const out=[]; const term=(k,s,first)=>{ if(Math.abs(k)<1e-12) return; const sg=k<0?(first?'−':' − '):(first?'':' + '), m=Math.abs(k);
    out.push(sg+(s&&Math.abs(m-1)<1e-12?'':fmt(m))+s); };
  term(a,v+'²',true); term(b,v,!out.length); term(c,'',!out.length); return out.join('')||'0'; };
const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
const par=v=>v<0?'('+fmt(v)+')':fmt(v);
TB.topic({
id:ID, subj:'math', ord:8, short:"ax² + bx + c = 0",
hint:[],
route:[{kw:'up',s:6},{kw:'qx',s:4},{re:'[a-z]\\s*(²|\\^\\s*2)\\s*[-+−]\\s*\\d*\\s*[a-z]\\b',s:4}],   // "thrown straight up" belongs here (a height–time quadratic), not to projectile range
formula:'x = (−b ± √(b² − 4ac)) ÷ 2a',
params:{ a:{l:'p.a',u:'',min:-10,max:10,step:0.005}, b:{l:'p.b',u:'',min:-100,max:100,step:0.1}, c:{l:'p.c',u:'',min:-1000,max:1000,step:0.5} },
examples:[
  {id:'ball',set:{a:-4.9,b:20,c:1.5},v:'t'},
  {id:'garden',set:{a:1,b:3,c:-40},v:'x'},
  {id:'profit',set:{a:-2,b:80,c:-600},v:'x'},
  {id:'bridge',set:{a:-0.025,b:0,c:10},v:'x'}
],
calc(p){ const a=p.a,b=p.b,c=p.c, lin=Math.abs(a)<1e-9, D=b*b-4*a*c;
  let n,x1,x2; if(lin){ n=Math.abs(b)>1e-12?1:0; x1=x2=n?-c/b:NaN; }
  else { const tol=1e-9*Math.max(1,b*b,Math.abs(4*a*c)); if(D>tol){ n=2; const s=Math.sqrt(D); x1=(-b-s)/(2*a); x2=(-b+s)/(2*a); if(x1>x2){ const t=x1; x1=x2; x2=t; } } else if(D>=-tol){ n=1; x1=x2=-b/(2*a); } else { n=0; x1=x2=NaN; } }
  const xv=lin?NaN:-b/(2*a), yv=lin?NaN:c-b*b/(4*a);
  return {lin,D,n,x1,x2,xv,yv,sD:Math.sqrt(Math.max(D,0))}; },
vals(p,r,ex){ const v=ex.v, rows=[['a',fmt(p.a)],['b',fmt(p.b)],['c',fmt(p.c)],[tx('v.D')+' D = b² − 4ac',fmt(r.D)]];
  rows.push([tx('v.roots'),r.n===2?v+'₁ = '+fmt(r.x1)+', '+v+'₂ = '+fmt(r.x2):r.n===1?v+' = '+fmt(r.x1):tx('c.noroots')]);
  rows.push([tx('v.vertex'),r.lin?'—':'('+fmt(r.xv)+', '+fmt(r.yv)+')']);
  const m=this.mean(p,r,ex); if(m) rows.push([exT(this,ex,'mean'),m.v]); return rows; },
// what the roots mean for this example (null when they mean nothing here)
mean(p,r,ex){ const R=r.n?Math.max(r.x1,r.x2):NaN;
  if(ex.id==='ball') return r.n&&R>0?{v:fmt(R)+' s',k:{t:fmt(R)}}:null;
  if(ex.id==='garden') return r.n&&R>0&&p.c<0?{v:fmt(R)+' m × '+fmt(-p.c/R)+' m',k:{w:fmt(R),L:fmt(-p.c/R),A:fmt(-p.c)}}:null;
  if(ex.id==='profit') return !r.lin&&p.a<0?{v:fmt(r.yv)+' (x = '+fmt(r.xv)+')',k:{x1:fmt(r.x1),x2:fmt(r.x2),xv:fmt(r.xv),yv:fmt(r.yv)}}:null;
  return r.n===2&&!r.lin&&p.a<0?{v:fmt(r.x2-r.x1)+' m',k:{s:fmt(r.x2-r.x1),h:fmt(r.yv),x1:fmt(r.x1),x2:fmt(r.x2)}}:null; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const N=v=>+String(fmt(v)).replace(/,/g,''), out=[], f=v=>String(fmt(v)).replace(/-/g,'−'), v=ex.v, eq=poly(p.a,p.b,p.c,v), m=this.mean(p,r,ex), br=x=>x<0?'('+f(x)+')':f(x), S=(k,o)=>tx('sw.'+k,o);
  const id=['ball','garden','profit','bridge'].includes(ex.id)?ex.id:'ball', o={v,eq,x1:f(r.x1),x2:f(r.x2),xv:f(r.xv),yv:f(r.yv),D:f(r.D),a:br(p.a),b:br(p.b),c:br(p.c)};
  out.push(S(id,o)+' '+S('sq',o));
  out.push(S('idea'));
  if(r.lin) out.push(S(r.n?'lin1':'lin0',o));
  else { o.e=Math.abs(N(p.b)*N(p.b)-4*N(p.a)*N(p.c)-N(r.D))<1e-9*Math.max(1,Math.abs(r.D))?'=':'≈';
    out.push(S('disc',o)+' '+S(r.n===2?'d2':r.n===1?'d1':'d0'));
    out.push((r.n===2?S('r2',o)+' ':r.n===1?S('r1',o)+' ':'')+S(p.a<0?'tpHi':'tpLo',o)); }
  out.push(m?S(id+'M',m.k):S('noSense'));
  out.push(r.n===0?S('try0'):S('try'));
  return out; },
talk(p,r,ex){ const eq=poly(p.a,p.b,p.c,ex.v), nat=tx(r.lin?'nat.lin':r.n===2?'nat.two':r.n===1?'nat.one':'nat.none');
  const t1=tx('t1',{eq,D:fmt(r.D),nat});
  const t2=r.lin?tx('t2.lin'):tx('t2',{xv:fmt(r.xv),yv:fmt(r.yv),mm:tx(p.a<0?'w.max':'w.min')});
  const m=this.mean(p,r,ex), t3=m?tx('t3.'+ex.id,m.k):tx('t3.none');
  const vf=r.lin?null:tx('t5',{a:fmt(p.a),h:fmt(r.xv),k:fmt(r.yv),v:ex.v});
  return vf?[t1,t2,t3,tx('t4.'+ex.id),vf,tx('t6')]:[t1,t2,t3,tx('t4.'+ex.id),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const f=x=>p.a*x*x+p.b*x+p.c, id=ex.id, v=ex.v;
  // x range: roots, vertex and 0 (not for the bridge, which is centred), with a margin
  const xs=[]; if(r.n) xs.push(r.x1,r.x2); if(!r.lin) xs.push(r.xv); if(id!=='bridge'||!xs.length) xs.push(0);
  let x0=Math.min(...xs), x1=Math.max(...xs), sp=x1-x0; if(sp<1e-6) sp=Math.max(1,Math.abs(x0)); x0-=sp*0.18; x1+=sp*0.18;
  const ys=[0]; if(r.lin) ys.push(f(x0),f(x1)); else { ys.push(r.yv); if(x0<0&&x1>0) ys.push(p.c); if(r.n===0) ys.push(f(x0),f(x1)); } let y0=Math.min(...ys), y1=Math.max(...ys); if(y1-y0<1e-9){ y0-=1; y1+=1; } const yp=(y1-y0)*0.15; y0-=yp; y1+=yp;
  const gx=90, gy=40, gw=510, gh=400, X=x=>gx+(x-x0)/(x1-x0)*gw, Y=y=>gy+gh-(y-y0)/(y1-y0)*gh;
  c.save();
  // backgrounds that make each example its own scene
  if(id==='ball'){ c.fillStyle='#6aa84f'; c.fillRect(gx,Y(0),gw,gy+gh-Y(0)); }
  if(id==='bridge'){ c.fillStyle='#3d8fd1'; c.fillRect(gx,Y(0),gw,gy+gh-Y(0)); c.fillStyle='rgba(255,255,255,0.35)'; for(let i=0;i<6;i++){ const wx=gx+((i*97+t*30)%gw); c.fillRect(wx,Y(0)+12+(i%3)*14,26,3); } }
  if(id==='profit'){ c.fillStyle='rgba(61,220,151,0.12)'; c.fillRect(gx,gy,gw,Y(0)-gy); c.fillStyle='rgba(255,95,168,0.10)'; c.fillRect(gx,Y(0),gw,gy+gh-Y(0)); }
  // grid + numbers
  const sx=nice((x1-x0)/6), sy=nice((y1-y0)/6); c.lineWidth=1; c.strokeStyle=THEME.grid; c.fillStyle=THEME.muted; c.font='700 13px '+CF;
  c.textAlign='center'; for(let gx0=Math.ceil(x0/sx)*sx;gx0<=x1;gx0+=sx){ const px=X(gx0); c.beginPath(); c.moveTo(px,gy); c.lineTo(px,gy+gh); c.stroke(); c.fillText(fmt(gx0),px,gy+gh+18); }
  c.textAlign='right'; for(let g=Math.ceil(y0/sy)*sy;g<=y1;g+=sy){ const py=Y(g); c.beginPath(); c.moveTo(gx,py); c.lineTo(gx+gw,py); c.stroke(); c.fillText(fmt(g),gx-6,py+4); }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,Y(0)); c.lineTo(gx+gw,Y(0)); if(x0<0&&x1>0){ c.moveTo(X(0),gy); c.lineTo(X(0),gy+gh); } c.stroke();
  c.fillStyle=THEME.ink; c.textAlign='center'; c.font='800 15px '+CF; c.fillText(exT(this,ex,'xl')+' →',gx+gw/2,gy+gh+42,gw);
  c.save(); c.translate(gx-58,gy+gh/2); c.rotate(-Math.PI/2); c.fillText(exT(this,ex,'yl')+' →',0,0,gh); c.restore();
  // the parabola, traced
  const ph=t>=999?1:(t%8)/8, k=clamp(ph/0.55,0,1), xe=x0+(x1-x0)*k;
  if(id==='bridge'&&r.n===2&&p.a<0){ c.strokeStyle='#9c8f7a'; c.lineWidth=14; c.beginPath(); for(let i=0;i<=80;i++){ const x=r.x1+(r.x2-r.x1)*i/80; i?c.lineTo(X(x),Y(f(x))):c.moveTo(X(x),Y(f(x))); } c.stroke();
    c.fillStyle='#7a6e5d'; c.fillRect(X(r.x1)-30,Y(r.yv)-8,X(r.x2)-X(r.x1)+60,8); }
  c.save(); c.beginPath(); c.rect(gx,gy,gw,gh); c.clip();
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let i=0;i<=160;i++){ const x=x0+(xe-x0)*i/160; i?c.lineTo(X(x),Y(f(x))):c.moveTo(X(x),Y(f(x))); } c.stroke();
  if(k<1){ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(xe),Y(f(xe)),8,0,7); c.fill(); }
  if(id==='bridge'&&r.n===2){ const bx=(r.x1+r.x2)/2+(r.x2-r.x1)*0.3*Math.sin(t*0.8); c.fillStyle='#8d5a2b'; c.beginPath(); c.moveTo(X(bx)-22,Y(0)-2); c.lineTo(X(bx)+22,Y(0)-2); c.lineTo(X(bx)+14,Y(0)+10); c.lineTo(X(bx)-14,Y(0)+10); c.closePath(); c.fill(); }
  c.restore();
  // roots and vertex: always shown
  if(r.n){ const pts=r.n===2?[r.x1,r.x2]:[r.x1]; pts.forEach((x,i)=>{ c.fillStyle=THEME.good; c.beginPath(); c.arc(X(x),Y(0),9,0,7); c.fill();
      const near=r.n===2&&Math.abs(X(r.x2)-X(r.x1))<130, ly=clamp(Y(0)+(i&&near?-30:30),gy+14,gy+gh-14);
      label(c,(r.n===2?v+(i?'₂':'₁'):v)+' = '+fmt(x),clamp(X(x),gx+50,gx+gw-50),ly,THEME.good,15); }); }
  else label(c,tx('c.noroots'),gx+gw/2,gy+24,THEME.force,16);
  if(!r.lin){ const vx=X(r.xv), vy=Y(r.yv); c.fillStyle=THEME.gold; c.beginPath(); c.arc(vx,vy,8,0,7); c.fill();
    label(c,'('+fmt(r.xv)+', '+fmt(r.yv)+')',clamp(vx,gx+60,gx+gw-60),clamp(vy+(p.a<0?-26:26),gy+14,gy+gh-14),THEME.gold,15); }
  // right column: the real object
  readout(c,[poly(p.a,p.b,p.c,v)+' = 0','D = '+fmt(r.D),r.n===2?v+' = '+fmt(r.x1)+', '+fmt(r.x2):r.n===1?v+' = '+fmt(r.x1):tx('c.noroots')].concat(r.lin?[]:['= '+fmt(p.a)+'('+v+' − ('+fmt(r.xv)+'))² + ('+fmt(r.yv)+')',v+' = '+fmt(r.xv)+'  ⟂ ↕']),W-320,24);
  const cx=650, cw=290, top=170, bot=500;
  if(id==='ball'){ c.fillStyle='#6aa84f'; c.fillRect(cx,bot,cw,40); label(c,tx('c.ground'),cx+cw/2,bot+20,THEME.ink,14);
    person(c,cx+70,bot,0.8,'#ffd166');
    const T=r.n&&Math.max(r.x1,r.x2)>0?Math.max(r.x1,r.x2):0, top0=!r.lin&&p.a<0&&r.yv>0?r.yv:Math.max(p.c,1), tt=T>0?(t>=999?r.xv:(t*0.6)%T):0, h=T>0?Math.max(f(tt),0):Math.max(p.c,0);
    const hy=bot-clamp(h/top0,0,1)*(bot-top-30); c.strokeStyle=THEME.path; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.moveTo(cx+170,bot); c.lineTo(cx+170,bot-(bot-top-30)); c.stroke(); c.setLineDash([]);
    c.fillStyle='#ff7043'; c.beginPath(); c.arc(cx+170,hy-10,11,0,7); c.fill();
    label(c,'h = '+fmt(h)+' m',cx+230,clamp(hy-10,top+14,bot-14),THEME.ink,14); label(c,v+' = '+fmt(tt)+' s',cx+230,clamp(hy+16,top+14,bot-14),THEME.muted,13); }
  else if(id==='garden'){ const m=this.mean(p,r,ex);
    if(m){ const w=Math.max(r.x1,r.x2), L=-p.c/w, s=Math.min((cw-60)/Math.max(L,w),(bot-top-60)/Math.min(L,w)), rw=Math.max(L,w)*s, rh=Math.min(L,w)*s, ox=cx+(cw-rw)/2, oy=top+20+(bot-top-60-rh)/2;
      c.fillStyle='#8d6e63'; c.fillRect(ox,oy,rw,rh); c.fillStyle='#6dbb5b'; c.fillRect(ox,oy,rw*k,rh); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(ox,oy,rw,rh);
      label(c,fmt(Math.max(L,w))+' m',ox+rw/2,Math.min(oy+rh+20,bot+10),THEME.vel,15); label(c,fmt(Math.min(L,w))+' m',ox-6,oy+rh/2,THEME.force,15,'right'); label(c,tx('c.area',{A:fmt(-p.c)}),ox+rw/2,oy+rh/2,THEME.ink,15); }
    else label(c,tx('c.nogarden'),cx+cw/2,(top+bot)/2,THEME.force,15); }
  else if(id==='profit'){ const xx=k<1?xe:r.lin?0:r.xv, P=f(xx), mx=Math.max(Math.abs(r.lin?p.c:r.yv),Math.abs(f(x0)),Math.abs(f(x1)),1e-9), base=(top+bot)/2+20, bh=clamp(P/mx,-1,1)*(bot-top-80)/2;
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(cx+20,base); c.lineTo(cx+cw-20,base); c.stroke();
    c.fillStyle=P>=0?THEME.good:THEME.force; c.fillRect(cx+cw/2-45,Math.min(base,base-bh),90,Math.max(2,Math.abs(bh)));
    label(c,'🏪 '+tx(P>=0?'c.profit':'c.loss')+' '+fmt(Math.abs(P)),cx+cw/2,top+8,P>=0?THEME.good:THEME.force,15); label(c,'x = '+fmt(xx),cx+cw/2,base+Math.max(0,-bh)+24,THEME.ink,15); }
  else { const m=this.mean(p,r,ex); label(c,m?tx('c.span',{s:m.k.s}):tx('c.noarch'),cx+cw/2,top+40,m?THEME.good:THEME.force,16); if(m) label(c,tx('c.top',{h:m.k.h}),cx+cw/2,top+80,THEME.gold,16); }
  c.restore();
},
problems(p,r,ex){ const v=ex.v, eq=poly(p.a,p.b,p.c,v); let cur;
  if(r.lin){ cur={from:true,q:tx('q1',{eq}),steps:[tx('s.lin'),r.n?`${v} = −c ÷ b = ${fmt(-p.c)} ÷ ${par(p.b)} = ${fmt(r.x1)}`:tx('nat.none')],ans:r.n?`${v} = ${fmt(r.x1)}`:tx('a.none')}; }
  else { const st=[`D = b² − 4ac = ${par(p.b)}² − 4 × ${par(p.a)} × ${par(p.c)} = ${fmt(r.D)}`];
    if(r.n===0){ st.push(tx('s.neg')); cur={from:true,q:tx('q1',{eq}),steps:st,ans:tx('a.none')}; }
    else { st.push(`${v} = (−b ± √D) ÷ 2a = (${fmt(-p.b)} ± ${fmt(r.sD)}) ÷ ${fmt(2*p.a)}`); const m=this.mean(p,r,ex); if(m) st.push(tx('m.'+ex.id,m.k));
      cur={from:true,q:tx('q1',{eq}),steps:st,ans:r.n===2?`${v} = ${fmt(r.x1)}, ${v} = ${fmt(r.x2)}`:`${v} = ${fmt(r.x1)}`}; } }
  const r1=pick([2,3,4,5,6]), r2=pick([-7,-4,-2,1,8]), S=-(r1+r2), P=r1*r2, e2=poly(1,S,P);
  const q2={q:tx('q2',{eq:e2}),steps:[tx('s2',{p:P,s:S,m:-r1,n:-r2}),`${e2} = (x ${r1<0?'+':'−'} ${Math.abs(r1)})(x ${r2<0?'+':'−'} ${Math.abs(r2)}) = 0`],ans:`x = ${r1}, x = ${r2}`};
  const E=pick([[1,-6,9],[2,4,5],[1,5,6],[3,2,-1],[1,4,4],[2,3,4],[1,-2,-8]]), D3=E[1]*E[1]-4*E[0]*E[2], nk=D3>0?'nat.two':D3===0?'nat.one':'nat.none';
  const q3={q:tx('q3',{eq:poly(E[0],E[1],E[2])}),steps:[`D = ${par(E[1])}² − 4 × ${E[0]} × ${par(E[2])} = ${D3}`,tx(nk)],ans:tx(nk)};
  const n=rint(5,14), N=n*(n+1), s4=2*n+1;
  const q4={q:tx('q4',{N}),steps:[`x(x + 1) = ${N} → x² + x − ${N} = 0`,`D = 1 + 4 × ${N} = ${s4*s4} = ${s4}²`,`x = (−1 + ${s4}) ÷ 2 = ${n}`],ans:tx('a4',{x:n,y:n+1})};
  const h5=pick([1,2,3,4,5]), m5=pick([1,4,9,16]).valueOf(), c5=h5*h5-m5, s5=Math.sqrt(m5);
  const q5={q:tx('q5',{eq:poly(1,2*h5,c5)}),steps:[tx('s5a',{h:h5,h2:h5*h5}),`(x + ${h5})² = ${m5}`,`x + ${h5} = ±${s5}`],ans:`x = ${s5-h5}, x = ${-s5-h5}`};
  const b6=pick([2,4,6,8,-4,-6]), c6=pick([1,3,-5,7]), h6=-b6/2, k6=c6-b6*b6/4;
  const q6={q:tx('q6',{eq:poly(1,b6,c6)}),steps:[tx('s6a',{h:fmt(b6/2)}),`= (x ${b6<0?'−':'+'} ${Math.abs(b6/2)})² ${k6<0?'−':'+'} ${Math.abs(k6)}`],ans:tx('a6',{h:fmt(h6),k:fmt(k6)})};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, raw=x.raw.toLowerCase().replace(/[−–]/g,'-');
  nums.forEach(n=>{ if(!n.kind) n.kind='used'; });
  // 1) an equation: 2x² + 3x − 5 = 0, x^2 - 16 = 0, h = -4.9t² + 20t + 1.5
  const s=raw.replace(/\s+/g,'').replace(/\^2/g,'²');
  const m=s.match(/([-+]?\d*\.?\d*)\*?([xt])²(?:([-+]\d*\.?\d*)\*?\2(?!²))?(?:([-+]\d+(?:\.\d+)?)(?![\d.]*[a-z]))?(?:=([-+]?\d+(?:\.\d+)?))?/);
  const co=(g,d)=>g==null||g===''?d:g==='+'?1:g==='-'?-1:+g;
  if(m){ const a=co(m[1],1), b=m[3]!=null?co(m[3],0):0, c=(m[4]!=null?+m[4]:0)-(m[5]!=null?+m[5]:0);
    setP('a',a,'a = '+fmt(a)); setP('b',b,'b = '+fmt(b)); setP('c',c,'c = '+fmt(c)); return; }
  // 2) a = 2, b = -3, c = 1
  let any=false; ['a','b','c'].forEach(k=>{ const g=raw.match(new RegExp('(?:^|[^a-z])'+k+'\\s*=\\s*([-+]?\\d+(?:\\.\\d+)?)')); if(g){ setP(k,+g[1],k+' = '+g[1]); any=true; } }); if(any) return;
  // 3) the examples in words, any language
  const low=raw; let sp=low.replace(/[,;:]/g,'|'); (K.split||[]).forEach(w=>{ sp=sp.split(' '+w+' ').join(' '+'|'.repeat(w.length)+' '); });
  const clause=at=>{ const a=sp.lastIndexOf('|',at)+1, e=sp.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  if(ex.id==='ball'){ const u=x.byKind('speed')[0], h=x.byKind('length')[0];
    if(u){ const vv=u.v*u.f; setP('a',-4.9,'a = −4.9 (−½g)'); setP('b',vv,tx('und.u',{u:fmt(vv)})); setP('c',h?h.v*h.f:0,tx('und.h',{h:fmt(h?h.v*h.f:0)})); } return; }
  if(ex.id==='bridge'){ let w=null,h=null; x.byKind('length').forEach(n=>{ const cl=clause(n.at); if(x.has(cl,K.high)&&h==null) h=n.v*n.f; else if(x.has(cl,K.wide)&&w==null) w=n.v*n.f; });
    if(w&&h){ const a=-h/((w/2)*(w/2)); setP('a',a,tx('und.arch',{w:fmt(w),h:fmt(h)})); setP('b',0,'b = 0'); setP('c',h,'c = '+fmt(h)); } return; }
  if(ex.id==='garden'){ let A=null,d=null; nums.forEach(n=>{ const cl=clause(n.at), after=low.slice(n.at).replace(/^\d+(?:\.\d+)?\s*/,'');
      if((x.has(cl,K.area)||/^(m²|m2|sq)/.test(after))&&A==null) A=n.v; else if(x.has(cl,K.longer)&&d==null) d=n.v; });
    if(A!=null&&d!=null){ setP('a',1,'a = 1'); setP('b',d,tx('und.longer',{d:fmt(d)})); setP('c',-A,tx('und.area',{A:fmt(A)})); } }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","ball thrown straight up at 20 m/s from 1.5 m: when does it hit the ground?","ball",{"a":-4.9,"b":20,"c":1.5}],
  ["en","garden 3 m longer than its width, area 40 m²: find the width","garden",{"a":1,"b":3,"c":-40}],
  ["en","profit P = -2x² + 80x - 600: break-even and maximum profit","profit",{"a":-2,"b":80,"c":-600}],
  ["en","bridge arch 40 m wide and 10 m high","bridge",{"a":-0.025,"b":0,"c":10}],
  ["en","solve the quadratic 2x^2 + 3x - 5 = 0","bridge",{"a":2,"b":3,"c":-5}],
  ["es","pelota lanzada hacia arriba a 15 m/s desde 2 m","ball",{"a":-4.9,"b":15,"c":2}],
  ["es","ganancia P = -x² + 50x - 400, punto de equilibrio","profit",{"a":-1,"b":50,"c":-400}],
  ["hi","द्विघात समीकरण: बगीचे की लंबाई चौड़ाई से 3 मीटर अधिक है, क्षेत्रफल 40 वर्ग मीटर","garden",{"a":1,"b":3,"c":-40}],
  ["hi","पुल का मेहराब 30 मीटर चौड़ा, 9 मीटर ऊँचा","bridge",{"a":-0.04,"b":0,"c":9}],
  ["te","బంతిని 20 మీ/సె వేగంతో నిలువుగా పైకి విసిరారు, 1.5 మీటర్ల ఎత్తు నుంచి","ball",{"a":-4.9,"b":20,"c":1.5}],
  ["te","వర్గ సమీకరణం x² - 5x + 6 = 0 మూలాలు","ball",{"a":1,"b":-5,"c":6}],
  ["ta","லாபம் P = -2x² + 80x - 600","profit",{"a":-2,"b":80,"c":-600}],
  ["ta","இருபடிச் சமன்பாடு: தோட்டத்தின் நீளம் அகலத்தை விட 2 மீட்டர் அதிகம், பரப்பளவு 24 சதுர மீட்டர்","garden",{"a":1,"b":2,"c":-24}],
  ["kn","ಸೇತುವೆಯ ಕಮಾನು 40 ಮೀಟರ್ ಅಗಲ, 10 ಮೀಟರ್ ಎತ್ತರ","bridge",{"a":-0.025,"b":0,"c":10}],
  ["kn","ಲಾಭ P = -x² + 60x - 500 ವರ್ಗ ಸಮೀಕರಣ","profit",{"a":-1,"b":60,"c":-500}]
],
// every string, by language; keys are written without the "quadratic." prefix
i18n:{
 en:{
  "sw.ball":"A ball is thrown straight up. Its height in metres after {v} seconds is {eq}. When does it land (height 0)?","sw.garden":"A garden's width x (in m) must make {eq} = 0.","sw.profit":"A shop's profit at price x is {eq}. Which prices give zero profit, and which the most?","sw.bridge":"A bridge arch has height {eq} m at x m from its centre. Where does it meet the water (height 0)?","sw.sq":"({v}² means {v} times {v}.)","sw.idea":"A <b>quadratic</b> has a squared term. Its graph is a <b>parabola</b> (a U or upside-down U); its answers, the roots, are where it crosses the zero line.","sw.lin1":"Here a = 0, so there is no squared term: it is a straight line, not a parabola, with one answer {v} = {x1}.","sw.lin0":"Here a = 0, so there is no squared term: it is a straight line, not a parabola, and it never crosses zero.","sw.disc":"Test number (discriminant): b × b − 4 × a × c = {b} × {b} − 4 × {a} × {c} {e} <b>{D}</b>.","sw.d2":"Above zero, so <b>two</b> answers.","sw.d1":"Zero, so <b>one</b> answer: the curve just touches the line.","sw.d0":"Below zero, so <b>no</b> answers: the curve never reaches the zero line.","sw.r2":"Roots: {v} = <b>{x1}</b> and {v} = <b>{x2}</b>.","sw.r1":"Root: {v} = <b>{x1}</b>.","sw.tpHi":"The turning point is at {v} = {xv}, value {yv}: the highest point.","sw.tpLo":"The turning point is at {v} = {xv}, value {yv}: the lowest point.","sw.ballM":"A time cannot be negative, so the ball lands after <b>{t} s</b>.","sw.gardenM":"A width cannot be negative, so the garden is {w} m wide and {L} m long.","sw.profitM":"The best price is {xv}, giving the most profit, {yv}.","sw.bridgeM":"The arch is {s} m wide where it meets the water, and {h} m high.","sw.noSense":"With these numbers the answer makes no sense for this story: try other numbers.","sw.try0":"Try it: change c and watch the curve move until it touches the zero line.","sw.try":"Try it: change c and watch the curve slide up or down, moving where it crosses the zero line.",
  "name":"Quadratic Equations",
  "fsub":"for ax² + bx + c = 0 (a ≠ 0); the discriminant D = b² − 4ac tells how many real roots there are",
  "idea":"A quadratic equation has at most two roots: the points where its parabola y = ax² + bx + c crosses the x-axis.",
  "p.a":"a: coefficient of x²","p.b":"b: coefficient of x","p.c":"c: constant term",
  "ex.ball":"⚾ Ball thrown straight up","ex.garden":"🌻 Garden area problem","ex.profit":"🏪 Maximising profit","ex.bridge":"🌉 Bridge arch",
  "ball.xl":"time t (s)","ball.yl":"height h (m)","ball.mean":"lands after",
  "garden.xl":"width x (m)","garden.yl":"y = ax² + bx + c","garden.mean":"width × length",
  "profit.xl":"price x","profit.yl":"profit P","profit.mean":"highest profit",
  "bridge.xl":"distance from the centre x (m)","bridge.yl":"height y (m)","bridge.mean":"span of the arch",
  "v.D":"discriminant","v.roots":"roots","v.vertex":"vertex (turning point)",
  "nat.two":"D > 0: two different real roots","nat.one":"D = 0: two equal real roots","nat.none":"D < 0: no real roots","nat.lin":"a = 0: this is a linear equation, not a quadratic",
  "w.max":"greatest","w.min":"least",
  "t1":"On the board: {eq} = 0. Discriminant D = b² − 4ac = {D}, so {nat}.",
  "t2":"The graph is a parabola. Its vertex is at x = −b ÷ 2a = {xv}, where y = {yv} is the {mm} value.",
  "t2.lin":"With a = 0 there is no x² term: the graph is a straight line with at most one root.",
  "t3.ball":"The ball is back on the ground when h = 0: t = {t} s. Ask: why do we ignore the negative root?",
  "t3.garden":"The garden is {w} m wide and {L} m long ({A} m²). Ask: why is the negative root not a width?",
  "t3.profit":"Profit is highest at x = {xv}: P = {yv}. Ask: between which prices is there a profit at all?",
  "t3.bridge":"The arch meets the water at x = {x1} m and x = {x2} m: a span of {s} m, {h} m high. Ask: why must a be negative here?",
  "t3.none":"Ask: these numbers give no sensible answer for this example. Which coefficient would you change, and why?",
  "t4.ball":"Height = ut − ½gt² + h₀ with g = 9.8 m/s², so a = −4.9. The graph shows height against time; the ball itself moves straight up and down.",
  "t4.garden":"Area problems like this one were solved on Babylonian clay tablets almost 4000 years ago; al-Khwarizmi explained completing the square in the 9th century.",
  "t4.profit":"Shops and companies model profit with a curve like this: too low a price earns too little on each item, too high a price sells too few.",
  "t4.bridge":"Arches and the cables of suspension bridges are close to parabolas, so engineers use quadratics to find their span and height.",
  "q1":"On the board: solve {eq} = 0.",
  "s.neg":"D < 0, and a square root of a negative number is not real.","s.lin":"a = 0, so this is a linear equation: bx + c = 0.","a.none":"no real roots",
  "m.ball":"Time cannot be negative: the ball lands after t = {t} s.",
  "m.garden":"A width cannot be negative: width = {w} m, length = {A} ÷ {w} = {L} m.",
  "m.profit":"Break-even at x = {x1} and x = {x2}; the highest profit is at x = {xv}: P = {yv}.",
  "m.bridge":"The arch meets the water at x = {x1} and x = {x2}: span = {s} m.",
  "q2":"Solve by factorisation: {eq} = 0.",
  "s2":"Find two numbers whose product is {p} and whose sum is {s}: {m} and {n}.",
  "q3":"Without solving, find the nature of the roots of {eq} = 0.",
  "q4":"The product of two consecutive positive integers is {N}. Find the integers.","a4":"{x} and {y}",
  "und.u":"speed u = {u} m/s → b = {u}","und.h":"start height = {h} m → c = {h}","und.arch":"arch {w} m wide, {h} m high → a = −h ÷ (w/2)²","und.longer":"length = x + {d} → b = {d}","und.area":"area {A} m² → c = −{A}",
  "c.noroots":"no real roots","c.ground":"ground","c.area":"area {A} m²","c.nogarden":"no positive width","c.profit":"profit","c.loss":"loss","c.span":"span {s} m","c.top":"height {h} m","c.noarch":"not an arch",
  "t5":"Completing the square gives the vertex form {a}({v} − ({h}))² + ({k}): the vertex is ({h}, {k}) and the axis of symmetry is the line {v} = {h}.",
  "t6":"The quadratic formula comes from completing the square on ax² + bx + c = 0: divide by a, add (b/2a)² to both sides, take square roots: x = (−b ± √(b² − 4ac)) ÷ 2a.",
  "q5":"Solve {eq} = 0 by completing the square.",
  "s5a":"Add and subtract ({h})² = {h2} to make a perfect square",
  "q6":"Write {eq} in vertex form. Give the vertex and the axis of symmetry.",
  "s6a":"Half the coefficient of x is {h}; square it, add and subtract",
  "a6":"vertex ({h}, {k}), axis x = {h}"
 },
 es:{
  "sw.ball":"Se lanza una pelota hacia arriba. Su altura en metros después de {v} segundos es {eq}. ¿Cuándo cae al suelo (altura 0)?","sw.garden":"El ancho x (en m) de un jardín debe hacer {eq} = 0.","sw.profit":"La ganancia de una tienda con el precio x es {eq}. ¿Qué precios dan ganancia cero y cuál da la mayor?","sw.bridge":"El arco de un puente tiene una altura de {eq} m a x m de su centro. ¿Dónde toca el agua (altura 0)?","sw.sq":"({v}² significa {v} por {v}.)","sw.idea":"Una ecuación <b>cuadrática</b> tiene un término al cuadrado. Su gráfica es una <b>parábola</b> (una U o una U al revés); sus respuestas, las raíces, están donde cruza la línea del cero.","sw.lin1":"Aquí a = 0, así que no hay término al cuadrado: es una línea recta, no una parábola, con una sola respuesta {v} = {x1}.","sw.lin0":"Aquí a = 0, así que no hay término al cuadrado: es una línea recta, no una parábola, y nunca cruza el cero.","sw.disc":"Número de prueba (discriminante): b × b − 4 × a × c = {b} × {b} − 4 × {a} × {c} {e} <b>{D}</b>.","sw.d2":"Es mayor que cero, así que hay <b>dos</b> respuestas.","sw.d1":"Es cero, así que hay <b>una</b> respuesta: la curva solo toca la línea.","sw.d0":"Es menor que cero, así que <b>no</b> hay respuestas: la curva nunca llega a la línea del cero.","sw.r2":"Raíces: {v} = <b>{x1}</b> y {v} = <b>{x2}</b>.","sw.r1":"Raíz: {v} = <b>{x1}</b>.","sw.tpHi":"El punto de giro está en {v} = {xv}, con valor {yv}: el punto más alto.","sw.tpLo":"El punto de giro está en {v} = {xv}, con valor {yv}: el punto más bajo.","sw.ballM":"Un tiempo no puede ser negativo, así que la pelota cae después de <b>{t} s</b>.","sw.gardenM":"Un ancho no puede ser negativo, así que el jardín mide {w} m de ancho y {L} m de largo.","sw.profitM":"El mejor precio es {xv}, que da la mayor ganancia, {yv}.","sw.bridgeM":"El arco mide {s} m de ancho donde toca el agua y {h} m de alto.","sw.noSense":"Con estos números la respuesta no tiene sentido en esta historia: prueba otros números.","sw.try0":"Pruébalo: cambia c y mira cómo se mueve la curva hasta tocar la línea del cero.","sw.try":"Pruébalo: cambia c y mira cómo la curva sube o baja y cambia dónde cruza la línea del cero.",
  "name":"Ecuaciones cuadráticas",
  "fsub":"para ax² + bx + c = 0 (a ≠ 0); el discriminante D = b² − 4ac dice cuántas raíces reales hay",
  "idea":"Una ecuación cuadrática tiene como máximo dos raíces: los puntos donde su parábola y = ax² + bx + c corta el eje x.",
  "p.a":"a: coeficiente de x²","p.b":"b: coeficiente de x","p.c":"c: término independiente",
  "ex.ball":"⚾ Pelota lanzada hacia arriba","ex.garden":"🌻 Problema del área de un jardín","ex.profit":"🏪 Maximizar la ganancia","ex.bridge":"🌉 Arco de un puente",
  "ball.xl":"tiempo t (s)","ball.yl":"altura h (m)","ball.mean":"cae al suelo a los",
  "garden.xl":"ancho x (m)","garden.yl":"y = ax² + bx + c","garden.mean":"ancho × largo",
  "profit.xl":"precio x","profit.yl":"ganancia P","profit.mean":"ganancia máxima",
  "bridge.xl":"distancia al centro x (m)","bridge.yl":"altura y (m)","bridge.mean":"luz del arco",
  "v.D":"discriminante","v.roots":"raíces","v.vertex":"vértice (punto de giro)",
  "nat.two":"D > 0: dos raíces reales distintas","nat.one":"D = 0: dos raíces reales iguales","nat.none":"D < 0: no hay raíces reales","nat.lin":"a = 0: es una ecuación lineal, no cuadrática",
  "w.max":"mayor","w.min":"menor",
  "t1":"En la pizarra: {eq} = 0. Discriminante D = b² − 4ac = {D}, así que {nat}.",
  "t2":"La gráfica es una parábola. Su vértice está en x = −b ÷ 2a = {xv}, donde y = {yv} es el valor {mm}.",
  "t2.lin":"Con a = 0 no hay término en x²: la gráfica es una recta con a lo sumo una raíz.",
  "t3.ball":"La pelota vuelve al suelo cuando h = 0: t = {t} s. Pregunta: ¿por qué descartamos la raíz negativa?",
  "t3.garden":"El jardín mide {w} m de ancho y {L} m de largo ({A} m²). Pregunta: ¿por qué la raíz negativa no es un ancho?",
  "t3.profit":"La ganancia es máxima en x = {xv}: P = {yv}. Pregunta: ¿entre qué precios hay ganancia?",
  "t3.bridge":"El arco toca el agua en x = {x1} m y x = {x2} m: una luz de {s} m y {h} m de alto. Pregunta: ¿por qué a debe ser negativo aquí?",
  "t3.none":"Pregunta: estos números no dan una respuesta con sentido para este ejemplo. ¿Qué coeficiente cambiarías y por qué?",
  "t4.ball":"Altura = ut − ½gt² + h₀ con g = 9.8 m/s², así que a = −4.9. La gráfica muestra la altura frente al tiempo; la pelota sube y baja en línea recta.",
  "t4.garden":"Problemas de área como este ya se resolvían en tablillas de arcilla babilónicas hace casi 4000 años; al-Juarismi explicó cómo completar el cuadrado en el siglo IX.",
  "t4.profit":"Tiendas y empresas modelan la ganancia con una curva así: con un precio muy bajo se gana poco por artículo; con uno muy alto se vende poco.",
  "t4.bridge":"Los arcos y los cables de los puentes colgantes son casi parábolas; por eso los ingenieros usan cuadráticas para hallar su luz y su altura.",
  "q1":"En la pizarra: resuelve {eq} = 0.",
  "s.neg":"D < 0, y la raíz cuadrada de un número negativo no es real.","s.lin":"a = 0, así que es una ecuación lineal: bx + c = 0.","a.none":"no hay raíces reales",
  "m.ball":"El tiempo no puede ser negativo: la pelota cae a los t = {t} s.",
  "m.garden":"Un ancho no puede ser negativo: ancho = {w} m, largo = {A} ÷ {w} = {L} m.",
  "m.profit":"Punto de equilibrio en x = {x1} y x = {x2}; la ganancia máxima está en x = {xv}: P = {yv}.",
  "m.bridge":"El arco toca el agua en x = {x1} y x = {x2}: luz = {s} m.",
  "q2":"Resuelve por factorización: {eq} = 0.",
  "s2":"Busca dos números cuyo producto sea {p} y cuya suma sea {s}: {m} y {n}.",
  "q3":"Sin resolver, halla la naturaleza de las raíces de {eq} = 0.",
  "q4":"El producto de dos enteros positivos consecutivos es {N}. Halla los enteros.","a4":"{x} y {y}",
  "und.u":"rapidez u = {u} m/s → b = {u}","und.h":"altura inicial = {h} m → c = {h}","und.arch":"arco de {w} m de ancho y {h} m de alto → a = −h ÷ (w/2)²","und.longer":"largo = x + {d} → b = {d}","und.area":"área {A} m² → c = −{A}",
  "c.noroots":"sin raíces reales","c.ground":"suelo","c.area":"área {A} m²","c.nogarden":"sin ancho positivo","c.profit":"ganancia","c.loss":"pérdida","c.span":"luz {s} m","c.top":"altura {h} m","c.noarch":"no es un arco",
  "t5":"Completar el cuadrado da la forma vértice {a}({v} − ({h}))² + ({k}): el vértice es ({h}, {k}) y el eje de simetría es la recta {v} = {h}.",
  "t6":"La fórmula general sale de completar el cuadrado en ax² + bx + c = 0: divide entre a, suma (b/2a)² a ambos lados y saca raíces: x = (−b ± √(b² − 4ac)) ÷ 2a.",
  "q5":"Resuelve {eq} = 0 completando el cuadrado.",
  "s5a":"Suma y resta ({h})² = {h2} para formar un cuadrado perfecto",
  "q6":"Escribe {eq} en forma vértice. Da el vértice y el eje de simetría.",
  "s6a":"La mitad del coeficiente de x es {h}; elévalo al cuadrado, súmalo y réstalo",
  "a6":"vértice ({h}, {k}), eje x = {h}"
 },
 hi:{
  "sw.ball":"एक गेंद सीधी ऊपर फेंकी जाती है। {v} सेकंड बाद उसकी ऊँचाई (मीटर में) {eq} है। वह ज़मीन पर कब गिरेगी (ऊँचाई 0)?","sw.garden":"एक बगीचे की चौड़ाई x (m में) ऐसी होनी चाहिए कि {eq} = 0 हो।","sw.profit":"मूल्य x पर एक दुकान का लाभ {eq} है। किन मूल्यों पर लाभ शून्य है, और किस पर सबसे ज़्यादा?","sw.bridge":"पुल के एक मेहराब की ऊँचाई उसके केंद्र से x m पर {eq} m है। वह पानी से कहाँ मिलता है (ऊँचाई 0)?","sw.sq":"({v}² का मतलब {v} गुणा {v}।)","sw.idea":"<b>द्विघात</b> समीकरण में एक वर्ग वाला पद होता है। उसका ग्राफ़ एक <b>परवलय</b> होता है (U या उलटा U); उसके उत्तर, यानी मूल, वहाँ हैं जहाँ वह शून्य रेखा को काटता है।","sw.lin1":"यहाँ a = 0 है, इसलिए कोई वर्ग वाला पद नहीं: यह सीधी रेखा है, परवलय नहीं, और इसका एक ही उत्तर है {v} = {x1}।","sw.lin0":"यहाँ a = 0 है, इसलिए कोई वर्ग वाला पद नहीं: यह सीधी रेखा है, परवलय नहीं, और यह शून्य को कभी नहीं काटती।","sw.disc":"जाँच संख्या (विविक्तकर): b × b − 4 × a × c = {b} × {b} − 4 × {a} × {c} {e} <b>{D}</b>।","sw.d2":"शून्य से ज़्यादा, इसलिए <b>दो</b> उत्तर।","sw.d1":"शून्य, इसलिए <b>एक</b> उत्तर: वक्र रेखा को बस छूता है।","sw.d0":"शून्य से कम, इसलिए <b>कोई</b> उत्तर नहीं: वक्र शून्य रेखा तक कभी नहीं पहुँचता।","sw.r2":"मूल: {v} = <b>{x1}</b> और {v} = <b>{x2}</b>।","sw.r1":"मूल: {v} = <b>{x1}</b>।","sw.tpHi":"मोड़ बिंदु {v} = {xv} पर है, मान {yv}: यह सबसे ऊँचा बिंदु है।","sw.tpLo":"मोड़ बिंदु {v} = {xv} पर है, मान {yv}: यह सबसे नीचा बिंदु है।","sw.ballM":"समय ऋणात्मक नहीं हो सकता, इसलिए गेंद <b>{t} s</b> बाद ज़मीन पर गिरती है।","sw.gardenM":"चौड़ाई ऋणात्मक नहीं हो सकती, इसलिए बगीचा {w} m चौड़ा और {L} m लंबा है।","sw.profitM":"सबसे अच्छा मूल्य {xv} है, जिससे सबसे ज़्यादा लाभ {yv} मिलता है।","sw.bridgeM":"मेहराब पानी के पास {s} m चौड़ा है, और {h} m ऊँचा।","sw.noSense":"इन संख्याओं से उत्तर इस कहानी में अर्थ नहीं रखता: दूसरी संख्याएँ आज़माइए।","sw.try0":"करके देखिए: c बदलिए और वक्र को तब तक खिसकते देखिए जब तक वह शून्य रेखा को न छू ले।","sw.try":"करके देखिए: c बदलिए और वक्र को ऊपर-नीचे खिसकते देखिए; वह शून्य रेखा को कहाँ काटता है, यह भी बदलता है।",
  "name":"द्विघात समीकरण",
  "fsub":"ax² + bx + c = 0 (a ≠ 0) के लिए; विविक्तकर D = b² − 4ac बताता है कि कितने वास्तविक मूल हैं",
  "idea":"द्विघात समीकरण के अधिक से अधिक दो मूल होते हैं: वे बिंदु जहाँ परवलय y = ax² + bx + c, x-अक्ष को काटता है।",
  "p.a":"a: x² का गुणांक","p.b":"b: x का गुणांक","p.c":"c: अचर पद",
  "ex.ball":"⚾ सीधी ऊपर फेंकी गई गेंद","ex.garden":"🌻 बगीचे के क्षेत्रफल का प्रश्न","ex.profit":"🏪 अधिकतम लाभ","ex.bridge":"🌉 पुल का मेहराब",
  "ball.xl":"समय t (s)","ball.yl":"ऊँचाई h (m)","ball.mean":"ज़मीन पर गिरने का समय",
  "garden.xl":"चौड़ाई x (m)","garden.yl":"y = ax² + bx + c","garden.mean":"चौड़ाई × लंबाई",
  "profit.xl":"मूल्य x","profit.yl":"लाभ P","profit.mean":"अधिकतम लाभ",
  "bridge.xl":"केंद्र से दूरी x (m)","bridge.yl":"ऊँचाई y (m)","bridge.mean":"मेहराब का फैलाव",
  "v.D":"विविक्तकर","v.roots":"मूल","v.vertex":"शीर्ष (मोड़ बिंदु)",
  "nat.two":"D > 0: दो भिन्न वास्तविक मूल","nat.one":"D = 0: दो बराबर वास्तविक मूल","nat.none":"D < 0: कोई वास्तविक मूल नहीं","nat.lin":"a = 0: यह रैखिक समीकरण है, द्विघात नहीं",
  "w.max":"अधिकतम","w.min":"न्यूनतम",
  "t1":"बोर्ड पर: {eq} = 0। विविक्तकर D = b² − 4ac = {D}, इसलिए {nat}।",
  "t2":"आलेख एक परवलय है। इसका शीर्ष x = −b ÷ 2a = {xv} पर है, जहाँ y = {yv} {mm} मान है।",
  "t2.lin":"a = 0 होने पर x² वाला पद नहीं रहता: आलेख एक सरल रेखा है जिसका अधिक से अधिक एक मूल है।",
  "t3.ball":"h = 0 होने पर गेंद ज़मीन पर लौटती है: t = {t} s। पूछिए: ऋणात्मक मूल को हम क्यों छोड़ देते हैं?",
  "t3.garden":"बगीचा {w} m चौड़ा और {L} m लंबा है ({A} m²)। पूछिए: ऋणात्मक मूल चौड़ाई क्यों नहीं हो सकता?",
  "t3.profit":"x = {xv} पर लाभ अधिकतम है: P = {yv}। पूछिए: किन मूल्यों के बीच लाभ होता है?",
  "t3.bridge":"मेहराब पानी को x = {x1} m और x = {x2} m पर छूता है: फैलाव {s} m, ऊँचाई {h} m। पूछिए: यहाँ a ऋणात्मक क्यों होना चाहिए?",
  "t3.none":"पूछिए: इन संख्याओं से इस उदाहरण का सार्थक उत्तर नहीं मिलता। आप कौन-सा गुणांक बदलेंगे, और क्यों?",
  "t4.ball":"ऊँचाई = ut − ½gt² + h₀, जहाँ g = 9.8 m/s², इसलिए a = −4.9। आलेख समय के साथ ऊँचाई दिखाता है; गेंद स्वयं सीधी ऊपर-नीचे चलती है।",
  "t4.garden":"ऐसे क्षेत्रफल के प्रश्न लगभग 4000 वर्ष पहले बेबीलोन की मिट्टी की पट्टियों पर हल किए गए थे; अल-ख़्वारिज़्मी ने 9वीं शताब्दी में पूर्ण वर्ग बनाने की विधि समझाई।",
  "t4.profit":"दुकानें और कंपनियाँ लाभ को ऐसे वक्र से समझती हैं: बहुत कम मूल्य पर हर वस्तु पर कम कमाई, बहुत अधिक मूल्य पर कम बिक्री।",
  "t4.bridge":"मेहराब और झूला पुलों के तार लगभग परवलय होते हैं, इसलिए इंजीनियर उनका फैलाव और ऊँचाई द्विघात समीकरणों से निकालते हैं।",
  "q1":"बोर्ड पर: {eq} = 0 को हल कीजिए।",
  "s.neg":"D < 0 है, और ऋणात्मक संख्या का वर्गमूल वास्तविक नहीं होता।","s.lin":"a = 0, इसलिए यह रैखिक समीकरण है: bx + c = 0।","a.none":"कोई वास्तविक मूल नहीं",
  "m.ball":"समय ऋणात्मक नहीं हो सकता: गेंद t = {t} s बाद ज़मीन पर गिरती है।",
  "m.garden":"चौड़ाई ऋणात्मक नहीं हो सकती: चौड़ाई = {w} m, लंबाई = {A} ÷ {w} = {L} m।",
  "m.profit":"x = {x1} और x = {x2} पर न लाभ न हानि; अधिकतम लाभ x = {xv} पर: P = {yv}।",
  "m.bridge":"मेहराब पानी को x = {x1} और x = {x2} पर छूता है: फैलाव = {s} m।",
  "q2":"गुणनखंड विधि से हल कीजिए: {eq} = 0।",
  "s2":"ऐसी दो संख्याएँ ढूँढिए जिनका गुणनफल {p} और योग {s} हो: {m} और {n}।",
  "q3":"हल किए बिना {eq} = 0 के मूलों की प्रकृति ज्ञात कीजिए।",
  "q4":"दो क्रमागत धनात्मक पूर्णांकों का गुणनफल {N} है। पूर्णांक ज्ञात कीजिए।","a4":"{x} और {y}",
  "und.u":"चाल u = {u} m/s → b = {u}","und.h":"आरंभिक ऊँचाई = {h} m → c = {h}","und.arch":"मेहराब {w} m चौड़ा, {h} m ऊँचा → a = −h ÷ (w/2)²","und.longer":"लंबाई = x + {d} → b = {d}","und.area":"क्षेत्रफल {A} m² → c = −{A}",
  "c.noroots":"कोई वास्तविक मूल नहीं","c.ground":"ज़मीन","c.area":"क्षेत्रफल {A} m²","c.nogarden":"धनात्मक चौड़ाई नहीं","c.profit":"लाभ","c.loss":"हानि","c.span":"फैलाव {s} m","c.top":"ऊँचाई {h} m","c.noarch":"मेहराब नहीं",
  "t5":"वर्ग पूरा करने से शीर्ष रूप {a}({v} − ({h}))² + ({k}) मिलता है: शीर्ष ({h}, {k}) है और सममिति अक्ष रेखा {v} = {h} है।",
  "t6":"द्विघाती सूत्र ax² + bx + c = 0 में वर्ग पूरा करने से आता है: a से भाग दीजिए, दोनों ओर (b/2a)² जोड़िए, वर्गमूल लीजिए: x = (−b ± √(b² − 4ac)) ÷ 2a।",
  "q5":"वर्ग पूरा करके {eq} = 0 हल कीजिए।",
  "s5a":"पूर्ण वर्ग बनाने के लिए ({h})² = {h2} जोड़िए और घटाइए",
  "q6":"{eq} को शीर्ष रूप में लिखिए। शीर्ष और सममिति अक्ष बताइए।",
  "s6a":"x के गुणांक का आधा {h} है; उसका वर्ग जोड़िए और घटाइए",
  "a6":"शीर्ष ({h}, {k}), अक्ष x = {h}"
 },
 te:{
  "sw.ball":"ఒక బంతిని నిలువుగా పైకి విసిరారు. {v} సెకన్ల తర్వాత దాని ఎత్తు (మీటర్లలో) {eq}. అది నేలను ఎప్పుడు తాకుతుంది (ఎత్తు 0)?","sw.garden":"ఒక తోట వెడల్పు x (m లో) ఇలా ఉండాలి: {eq} = 0.","sw.profit":"వెల x అయినప్పుడు ఒక దుకాణం లాభం {eq}. ఏ వెలల వద్ద లాభం సున్నా, ఏ వెల వద్ద అత్యధికం?","sw.bridge":"ఒక వంతెన తోరణం ఎత్తు, దాని కేంద్రం నుంచి x m దూరంలో, {eq} m. అది నీటిని ఎక్కడ తాకుతుంది (ఎత్తు 0)?","sw.sq":"({v}² అంటే {v} గుణించు {v}.)","sw.idea":"<b>వర్గ సమీకరణం</b>లో ఒక వర్గ పదం ఉంటుంది. దాని గ్రాఫ్ ఒక <b>పరావలయం</b> (U లేదా తలకిందుల U); దాని జవాబులు, అంటే మూలాలు, అది సున్నా రేఖను దాటే చోట్ల ఉంటాయి.","sw.lin1":"ఇక్కడ a = 0, కాబట్టి వర్గ పదం లేదు: ఇది సరళ రేఖ, పరావలయం కాదు; దీనికి ఒకే జవాబు: {v} = {x1}.","sw.lin0":"ఇక్కడ a = 0, కాబట్టి వర్గ పదం లేదు: ఇది సరళ రేఖ, పరావలయం కాదు; ఇది సున్నాను ఎప్పుడూ దాటదు.","sw.disc":"పరీక్ష సంఖ్య (విచక్షణి): b × b − 4 × a × c = {b} × {b} − 4 × {a} × {c} {e} <b>{D}</b>.","sw.d2":"సున్నా కంటే ఎక్కువ, కాబట్టి <b>రెండు</b> జవాబులు.","sw.d1":"సున్నా, కాబట్టి <b>ఒకే</b> జవాబు: వక్రం రేఖను కేవలం తాకుతుంది.","sw.d0":"సున్నా కంటే తక్కువ, కాబట్టి జవాబులు <b>లేవు</b>: వక్రం సున్నా రేఖను ఎప్పుడూ చేరదు.","sw.r2":"మూలాలు: {v} = <b>{x1}</b>, {v} = <b>{x2}</b>.","sw.r1":"మూలం: {v} = <b>{x1}</b>.","sw.tpHi":"మలుపు బిందువు: {v} = {xv}, విలువ {yv}. ఇది అత్యంత ఎత్తైన బిందువు.","sw.tpLo":"మలుపు బిందువు: {v} = {xv}, విలువ {yv}. ఇది అత్యంత కింది బిందువు.","sw.ballM":"సమయం రుణాత్మకం కాదు, కాబట్టి బంతి నేలను తాకే సమయం <b>{t} s</b>.","sw.gardenM":"వెడల్పు రుణాత్మకం కాదు, కాబట్టి తోట వెడల్పు {w} m, పొడవు {L} m.","sw.profitM":"ఉత్తమ వెల {xv}; అప్పుడు వచ్చే అత్యధిక లాభం {yv}.","sw.bridgeM":"నీటిని తాకే చోట తోరణం వెడల్పు {s} m, ఎత్తు {h} m.","sw.noSense":"ఈ సంఖ్యలతో జవాబు ఈ కథకు అర్థవంతంగా లేదు: వేరే సంఖ్యలు ప్రయత్నించండి.","sw.try0":"ప్రయత్నించండి: c మార్చి, వక్రం సున్నా రేఖను తాకే వరకు కదలడం చూడండి.","sw.try":"ప్రయత్నించండి: c మార్చి, వక్రం పైకి కిందికి జారడం, సున్నా రేఖను దాటే చోటు మారడం చూడండి.",
  "name":"వర్గ సమీకరణాలు",
  "fsub":"ax² + bx + c = 0 (a ≠ 0) కు; విచక్షణి D = b² − 4ac ఎన్ని వాస్తవ మూలాలు ఉన్నాయో చెబుతుంది",
  "idea":"వర్గ సమీకరణానికి గరిష్ఠంగా రెండు మూలాలు ఉంటాయి: పరావలయం y = ax² + bx + c, x-అక్షాన్ని ఖండించే బిందువులు.",
  "p.a":"a: x² గుణకం","p.b":"b: x గుణకం","p.c":"c: స్థిర పదం",
  "ex.ball":"⚾ నిలువుగా పైకి విసిరిన బంతి","ex.garden":"🌻 తోట వైశాల్యం సమస్య","ex.profit":"🏪 గరిష్ఠ లాభం","ex.bridge":"🌉 వంతెన తోరణం",
  "ball.xl":"కాలం t (s)","ball.yl":"ఎత్తు h (m)","ball.mean":"నేలను తాకే సమయం",
  "garden.xl":"వెడల్పు x (m)","garden.yl":"y = ax² + bx + c","garden.mean":"వెడల్పు × పొడవు",
  "profit.xl":"ధర x","profit.yl":"లాభం P","profit.mean":"గరిష్ఠ లాభం",
  "bridge.xl":"కేంద్రం నుండి దూరం x (m)","bridge.yl":"ఎత్తు y (m)","bridge.mean":"తోరణం విస్తృతి",
  "v.D":"విచక్షణి","v.roots":"మూలాలు","v.vertex":"శీర్షం (మలుపు బిందువు)",
  "nat.two":"D > 0: రెండు వేర్వేరు వాస్తవ మూలాలు","nat.one":"D = 0: రెండు సమాన వాస్తవ మూలాలు","nat.none":"D < 0: వాస్తవ మూలాలు లేవు","nat.lin":"a = 0: ఇది రేఖీయ సమీకరణం, వర్గ సమీకరణం కాదు",
  "w.max":"గరిష్ఠ","w.min":"కనిష్ఠ",
  "t1":"బోర్డుపై: {eq} = 0. విచక్షణి D = b² − 4ac = {D}, కాబట్టి {nat}.",
  "t2":"గ్రాఫ్ ఒక పరావలయం. దాని శీర్షం x = −b ÷ 2a = {xv} వద్ద ఉంది; అక్కడ y = {yv} {mm} విలువ.",
  "t2.lin":"a = 0 అయితే x² పదం ఉండదు: గ్రాఫ్ ఒక సరళ రేఖ, గరిష్ఠంగా ఒకే మూలం.",
  "t3.ball":"h = 0 అయినప్పుడు బంతి నేలకు తిరిగి వస్తుంది: t = {t} s. అడగండి: రుణ మూలాన్ని ఎందుకు వదిలేస్తాం?",
  "t3.garden":"తోట వెడల్పు {w} m, పొడవు {L} m ({A} m²). అడగండి: రుణ మూలం వెడల్పు ఎందుకు కాదు?",
  "t3.profit":"x = {xv} వద్ద లాభం గరిష్ఠం: P = {yv}. అడగండి: ఏ ధరల మధ్య లాభం వస్తుంది?",
  "t3.bridge":"తోరణం నీటిని x = {x1} m, x = {x2} m వద్ద తాకుతుంది: విస్తృతి {s} m, ఎత్తు {h} m. అడగండి: ఇక్కడ a ఎందుకు రుణాత్మకం కావాలి?",
  "t3.none":"అడగండి: ఈ సంఖ్యలతో ఈ ఉదాహరణకు అర్థవంతమైన జవాబు రాదు. ఏ గుణకాన్ని మారుస్తారు, ఎందుకు?",
  "t4.ball":"ఎత్తు = ut − ½gt² + h₀, g = 9.8 m/s², కాబట్టి a = −4.9. గ్రాఫ్ కాలంతో ఎత్తును చూపుతుంది; బంతి మాత్రం నిలువుగా పైకి కిందకు కదులుతుంది.",
  "t4.garden":"ఇలాంటి వైశాల్య సమస్యలను సుమారు 4000 ఏళ్ల క్రితమే బాబిలోనియా మట్టి పలకలపై సాధించారు; 9వ శతాబ్దంలో అల్-ఖ్వారిజ్మీ వర్గాన్ని పూర్తి చేసే పద్ధతిని వివరించాడు.",
  "t4.profit":"దుకాణాలు, కంపెనీలు లాభాన్ని ఇలాంటి వక్రంతో అంచనా వేస్తాయి: ధర మరీ తక్కువైతే ఒక్కో వస్తువుపై లాభం తక్కువ, మరీ ఎక్కువైతే అమ్మకాలు తక్కువ.",
  "t4.bridge":"తోరణాలు, వేలాడే వంతెనల తీగలు దాదాపు పరావలయాలు; అందుకే ఇంజనీర్లు వాటి విస్తృతి, ఎత్తును వర్గ సమీకరణాలతో కనుగొంటారు.",
  "q1":"బోర్డుపై: {eq} = 0 ను సాధించండి.",
  "s.neg":"D < 0, రుణ సంఖ్య వర్గమూలం వాస్తవ సంఖ్య కాదు.","s.lin":"a = 0, కాబట్టి ఇది రేఖీయ సమీకరణం: bx + c = 0.","a.none":"వాస్తవ మూలాలు లేవు",
  "m.ball":"కాలం రుణాత్మకం కాదు: బంతి t = {t} s తర్వాత నేలను తాకుతుంది.",
  "m.garden":"వెడల్పు రుణాత్మకం కాదు: వెడల్పు = {w} m, పొడవు = {A} ÷ {w} = {L} m.",
  "m.profit":"x = {x1}, x = {x2} వద్ద లాభనష్టాలు లేవు; గరిష్ఠ లాభం x = {xv} వద్ద: P = {yv}.",
  "m.bridge":"తోరణం నీటిని x = {x1}, x = {x2} వద్ద తాకుతుంది: విస్తృతి = {s} m.",
  "q2":"కారణాంకాల పద్ధతిలో సాధించండి: {eq} = 0.",
  "s2":"లబ్ధం {p}, మొత్తం {s} అయ్యే రెండు సంఖ్యలు కనుగొనండి: {m}, {n}.",
  "q3":"సాధించకుండానే {eq} = 0 మూలాల స్వభావం కనుగొనండి.",
  "q4":"రెండు వరుస ధన పూర్ణాంకాల లబ్ధం {N}. ఆ పూర్ణాంకాలు కనుగొనండి.","a4":"{x}, {y}",
  "und.u":"వేగం u = {u} m/s → b = {u}","und.h":"మొదటి ఎత్తు = {h} m → c = {h}","und.arch":"తోరణం వెడల్పు {w} m, ఎత్తు {h} m → a = −h ÷ (w/2)²","und.longer":"పొడవు = x + {d} → b = {d}","und.area":"వైశాల్యం {A} m² → c = −{A}",
  "c.noroots":"వాస్తవ మూలాలు లేవు","c.ground":"నేల","c.area":"వైశాల్యం {A} m²","c.nogarden":"ధన వెడల్పు లేదు","c.profit":"లాభం","c.loss":"నష్టం","c.span":"విస్తృతి {s} m","c.top":"ఎత్తు {h} m","c.noarch":"తోరణం కాదు",
  "t5":"వర్గాన్ని పూర్తి చేస్తే శీర్ష రూపం {a}({v} − ({h}))² + ({k}) వస్తుంది: శీర్షం ({h}, {k}), సౌష్ఠవ అక్షం రేఖ {v} = {h}.",
  "t6":"వర్గ సూత్రం ax² + bx + c = 0 లో వర్గాన్ని పూర్తి చేయడం నుండి వస్తుంది: a తో భాగించి, రెండు వైపులా (b/2a)² కలిపి, వర్గమూలం తీసుకోండి: x = (−b ± √(b² − 4ac)) ÷ 2a.",
  "q5":"వర్గాన్ని పూర్తి చేసి {eq} = 0 సాధించండి.",
  "s5a":"పూర్ణ వర్గం కోసం ({h})² = {h2} కలిపి తీసివేయండి",
  "q6":"{eq} ను శీర్ష రూపంలో రాయండి. శీర్షం, సౌష్ఠవ అక్షం చెప్పండి.",
  "s6a":"x గుణకంలో సగం {h}; దాని వర్గం కలిపి తీసివేయండి",
  "a6":"శీర్షం ({h}, {k}), అక్షం x = {h}"
 },
 ta:{
  "sw.ball":"ஒரு பந்து நேராக மேலே எறியப்படுகிறது. {v} விநாடிகளுக்குப் பின் அதன் உயரம் (மீட்டரில்) {eq}. அது தரையை எப்போது தொடும் (உயரம் 0)?","sw.garden":"ஒரு தோட்டத்தின் அகலம் x (m இல்) இப்படி இருக்க வேண்டும்: {eq} = 0.","sw.profit":"விலை x ஆக இருக்கும்போது ஒரு கடையின் லாபம் {eq}. எந்த விலைகளில் லாபம் பூஜ்ஜியம், எந்த விலையில் அதிகபட்சம்?","sw.bridge":"ஒரு பால வளைவின் உயரம், அதன் மையத்திலிருந்து x m தொலைவில், {eq} m. அது நீரை எங்கே தொடுகிறது (உயரம் 0)?","sw.sq":"({v}² என்றால் {v} பெருக்கல் {v}.)","sw.idea":"<b>இருபடிச்</b> சமன்பாட்டில் ஒரு வர்க்க உறுப்பு இருக்கும். அதன் வரைபடம் ஒரு <b>பரவளையம்</b> (U அல்லது தலைகீழ் U); அதன் விடைகளான மூலங்கள், அது பூஜ்ஜியக் கோட்டைக் கடக்கும் இடங்களில் உள்ளன.","sw.lin1":"இங்கே a = 0, எனவே வர்க்க உறுப்பு இல்லை: இது நேர்கோடு, பரவளையம் அல்ல; இதற்கு ஒரே விடை: {v} = {x1}.","sw.lin0":"இங்கே a = 0, எனவே வர்க்க உறுப்பு இல்லை: இது நேர்கோடு, பரவளையம் அல்ல; இது பூஜ்ஜியத்தை ஒருபோதும் கடக்காது.","sw.disc":"சோதனை எண் (தன்மைகாட்டி): b × b − 4 × a × c = {b} × {b} − 4 × {a} × {c} {e} <b>{D}</b>.","sw.d2":"பூஜ்ஜியத்தை விட அதிகம், எனவே <b>இரண்டு</b> விடைகள்.","sw.d1":"பூஜ்ஜியம், எனவே <b>ஒரே</b> விடை: வளைவு கோட்டைத் தொட்டு மட்டும் செல்கிறது.","sw.d0":"பூஜ்ஜியத்தை விடக் குறைவு, எனவே விடைகள் <b>இல்லை</b>: வளைவு பூஜ்ஜியக் கோட்டை ஒருபோதும் அடையாது.","sw.r2":"மூலங்கள்: {v} = <b>{x1}</b>, {v} = <b>{x2}</b>.","sw.r1":"மூலம்: {v} = <b>{x1}</b>.","sw.tpHi":"திருப்பப் புள்ளி: {v} = {xv}, மதிப்பு {yv}. இதுவே மிக உயர்ந்த புள்ளி.","sw.tpLo":"திருப்பப் புள்ளி: {v} = {xv}, மதிப்பு {yv}. இதுவே மிகத் தாழ்ந்த புள்ளி.","sw.ballM":"நேரம் எதிர்மறையாக இருக்க முடியாது, எனவே பந்து தரையைத் தொடும் நேரம் <b>{t} s</b>.","sw.gardenM":"அகலம் எதிர்மறையாக இருக்க முடியாது, எனவே தோட்டத்தின் அகலம் {w} m, நீளம் {L} m.","sw.profitM":"சிறந்த விலை {xv}; அப்போது கிடைக்கும் அதிகபட்ச லாபம் {yv}.","sw.bridgeM":"நீரைத் தொடும் இடத்தில் வளைவின் அகலம் {s} m, உயரம் {h} m.","sw.noSense":"இந்த எண்களுடன் விடை இந்தக் கதைக்குப் பொருந்தவில்லை: வேறு எண்களை முயலுங்கள்.","sw.try0":"முயன்று பாருங்கள்: c ஐ மாற்றி, வளைவு பூஜ்ஜியக் கோட்டைத் தொடும் வரை நகர்வதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: c ஐ மாற்றி, வளைவு மேலும் கீழும் நகர்வதையும், பூஜ்ஜியக் கோட்டைக் கடக்கும் இடம் மாறுவதையும் பாருங்கள்.",
  "name":"இருபடிச் சமன்பாடுகள்",
  "fsub":"ax² + bx + c = 0 (a ≠ 0) க்கு; தன்மைகாட்டி D = b² − 4ac எத்தனை மெய் மூலங்கள் என்று சொல்லும்",
  "idea":"ஓர் இருபடிச் சமன்பாட்டுக்கு அதிகபட்சம் இரண்டு மூலங்கள்: பரவளையம் y = ax² + bx + c, x-அச்சை வெட்டும் புள்ளிகள்.",
  "p.a":"a: x² இன் கெழு","p.b":"b: x இன் கெழு","p.c":"c: மாறிலி உறுப்பு",
  "ex.ball":"⚾ நேராக மேலே எறிந்த பந்து","ex.garden":"🌻 தோட்டப் பரப்பளவுக் கணக்கு","ex.profit":"🏪 அதிகபட்ச லாபம்","ex.bridge":"🌉 பால வளைவு",
  "ball.xl":"நேரம் t (s)","ball.yl":"உயரம் h (m)","ball.mean":"தரையைத் தொடும் நேரம்",
  "garden.xl":"அகலம் x (m)","garden.yl":"y = ax² + bx + c","garden.mean":"அகலம் × நீளம்",
  "profit.xl":"விலை x","profit.yl":"லாபம் P","profit.mean":"அதிகபட்ச லாபம்",
  "bridge.xl":"மையத்திலிருந்து தூரம் x (m)","bridge.yl":"உயரம் y (m)","bridge.mean":"வளைவின் அகலம்",
  "v.D":"தன்மைகாட்டி","v.roots":"மூலங்கள்","v.vertex":"முனை (திருப்பப் புள்ளி)",
  "nat.two":"D > 0: இரண்டு வெவ்வேறு மெய் மூலங்கள்","nat.one":"D = 0: இரண்டு சமமான மெய் மூலங்கள்","nat.none":"D < 0: மெய் மூலங்கள் இல்லை","nat.lin":"a = 0: இது நேரியல் சமன்பாடு, இருபடி அல்ல",
  "w.max":"பெரும","w.min":"சிறும",
  "t1":"பலகையில்: {eq} = 0. தன்மைகாட்டி D = b² − 4ac = {D}, எனவே {nat}.",
  "t2":"வரைபடம் ஒரு பரவளையம். அதன் முனை x = −b ÷ 2a = {xv} இல்; அங்கு y = {yv} என்பது {mm} மதிப்பு.",
  "t2.lin":"a = 0 எனில் x² உறுப்பு இல்லை: வரைபடம் ஒரு நேர்கோடு, அதிகபட்சம் ஒரு மூலம்.",
  "t3.ball":"h = 0 ஆகும்போது பந்து தரைக்குத் திரும்பும்: t = {t} s. கேளுங்கள்: குறை மூலத்தை ஏன் விட்டுவிடுகிறோம்?",
  "t3.garden":"தோட்டம் {w} m அகலம், {L} m நீளம் ({A} m²). கேளுங்கள்: குறை மூலம் ஏன் அகலம் ஆகாது?",
  "t3.profit":"x = {xv} இல் லாபம் அதிகம்: P = {yv}. கேளுங்கள்: எந்த விலைகளுக்கு இடையே லாபம் கிடைக்கும்?",
  "t3.bridge":"வளைவு நீரை x = {x1} m, x = {x2} m இல் தொடுகிறது: அகலம் {s} m, உயரம் {h} m. கேளுங்கள்: இங்கு a ஏன் குறை எண்ணாக இருக்க வேண்டும்?",
  "t3.none":"கேளுங்கள்: இந்த எண்கள் இந்த எடுத்துக்காட்டுக்குப் பொருளுள்ள விடை தரவில்லை. எந்தக் கெழுவை மாற்றுவீர்கள், ஏன்?",
  "t4.ball":"உயரம் = ut − ½gt² + h₀, g = 9.8 m/s², எனவே a = −4.9. வரைபடம் நேரத்துடன் உயரத்தைக் காட்டுகிறது; பந்து நேராக மேலும் கீழும் நகர்கிறது.",
  "t4.garden":"இதுபோன்ற பரப்புக் கணக்குகள் ஏறக்குறைய 4000 ஆண்டுகளுக்கு முன்பே பாபிலோனிய களிமண் பலகைகளில் தீர்க்கப்பட்டன; 9ஆம் நூற்றாண்டில் அல்-குவாரிஸ்மி வர்க்கப் பூர்த்தி முறையை விளக்கினார்.",
  "t4.profit":"கடைகளும் நிறுவனங்களும் லாபத்தை இப்படிப்பட்ட வளைவால் கணிக்கின்றன: விலை மிகக் குறைவெனில் ஒவ்வொன்றிலும் வருவாய் குறைவு; மிக அதிகமெனில் விற்பனை குறைவு.",
  "t4.bridge":"வளைவுகளும் தொங்கு பாலக் கம்பிகளும் ஏறக்குறைய பரவளையங்கள்; எனவே பொறியாளர்கள் அவற்றின் அகலம், உயரத்தை இருபடிச் சமன்பாடுகளால் கண்டறிகின்றனர்.",
  "q1":"பலகையில்: {eq} = 0 ஐத் தீர்க்க.",
  "s.neg":"D < 0; குறை எண்ணின் வர்க்கமூலம் மெய் எண் அல்ல.","s.lin":"a = 0, எனவே இது நேரியல் சமன்பாடு: bx + c = 0.","a.none":"மெய் மூலங்கள் இல்லை",
  "m.ball":"நேரம் குறை எண்ணாக இருக்காது: பந்து t = {t} s இல் தரையைத் தொடும்.",
  "m.garden":"அகலம் குறை எண்ணாக இருக்காது: அகலம் = {w} m, நீளம் = {A} ÷ {w} = {L} m.",
  "m.profit":"x = {x1}, x = {x2} இல் லாபமும் இல்லை நட்டமும் இல்லை; அதிகபட்ச லாபம் x = {xv} இல்: P = {yv}.",
  "m.bridge":"வளைவு நீரை x = {x1}, x = {x2} இல் தொடுகிறது: அகலம் = {s} m.",
  "q2":"காரணிப்படுத்தல் முறையில் தீர்க்க: {eq} = 0.",
  "s2":"பெருக்கற்பலன் {p}, கூடுதல் {s} ஆகும் இரண்டு எண்களைக் காண்க: {m}, {n}.",
  "q3":"தீர்க்காமல் {eq} = 0 இன் மூலங்களின் தன்மையைக் காண்க.",
  "q4":"அடுத்தடுத்த இரண்டு மிகை முழுக்களின் பெருக்கற்பலன் {N}. அந்த முழுக்களைக் காண்க.","a4":"{x}, {y}",
  "und.u":"வேகம் u = {u} m/s → b = {u}","und.h":"தொடக்க உயரம் = {h} m → c = {h}","und.arch":"வளைவு {w} m அகலம், {h} m உயரம் → a = −h ÷ (w/2)²","und.longer":"நீளம் = x + {d} → b = {d}","und.area":"பரப்பளவு {A} m² → c = −{A}",
  "c.noroots":"மெய் மூலங்கள் இல்லை","c.ground":"தரை","c.area":"பரப்பளவு {A} m²","c.nogarden":"மிகை அகலம் இல்லை","c.profit":"லாபம்","c.loss":"நட்டம்","c.span":"அகலம் {s} m","c.top":"உயரம் {h} m","c.noarch":"வளைவு அல்ல",
  "t5":"வர்க்கத்தை நிறைவு செய்தால் உச்சி வடிவம் {a}({v} − ({h}))² + ({k}): உச்சி ({h}, {k}), சமச்சீர் அச்சு {v} = {h} என்ற கோடு.",
  "t6":"இருபடிச் சூத்திரம் ax² + bx + c = 0 இல் வர்க்கத்தை நிறைவு செய்வதிலிருந்து வருகிறது: a ஆல் வகுத்து, இருபுறமும் (b/2a)² கூட்டி, வர்க்கமூலம் எடுக்க: x = (−b ± √(b² − 4ac)) ÷ 2a.",
  "q5":"வர்க்கத்தை நிறைவு செய்து {eq} = 0 ஐத் தீர்க்க.",
  "s5a":"முழு வர்க்கம் பெற ({h})² = {h2} ஐக் கூட்டிக் கழிக்க",
  "q6":"{eq} ஐ உச்சி வடிவில் எழுதுக. உச்சியும் சமச்சீர் அச்சும் தருக.",
  "s6a":"x இன் கெழுவின் பாதி {h}; அதன் வர்க்கத்தைக் கூட்டிக் கழிக்க",
  "a6":"உச்சி ({h}, {k}), அச்சு x = {h}"
 },
 kn:{
  "sw.ball":"ಒಂದು ಚೆಂಡನ್ನು ನೇರವಾಗಿ ಮೇಲೆ ಎಸೆಯಲಾಗಿದೆ. {v} ಸೆಕೆಂಡುಗಳ ನಂತರ ಅದರ ಎತ್ತರ (ಮೀಟರ್‌ಗಳಲ್ಲಿ) {eq}. ಅದು ನೆಲವನ್ನು ಯಾವಾಗ ತಲುಪುತ್ತದೆ (ಎತ್ತರ 0)?","sw.garden":"ಒಂದು ತೋಟದ ಅಗಲ x (m ನಲ್ಲಿ) ಹೀಗಿರಬೇಕು: {eq} = 0.","sw.profit":"ಬೆಲೆ x ಇದ್ದಾಗ ಒಂದು ಅಂಗಡಿಯ ಲಾಭ {eq}. ಯಾವ ಬೆಲೆಗಳಲ್ಲಿ ಲಾಭ ಸೊನ್ನೆ, ಯಾವ ಬೆಲೆಯಲ್ಲಿ ಗರಿಷ್ಠ?","sw.bridge":"ಒಂದು ಸೇತುವೆಯ ಕಮಾನಿನ ಎತ್ತರ, ಅದರ ಕೇಂದ್ರದಿಂದ x m ದೂರದಲ್ಲಿ, {eq} m. ಅದು ನೀರನ್ನು ಎಲ್ಲಿ ತಾಕುತ್ತದೆ (ಎತ್ತರ 0)?","sw.sq":"({v}² ಎಂದರೆ {v} ಗುಣಿಸು {v}.)","sw.idea":"<b>ವರ್ಗ ಸಮೀಕರಣದಲ್ಲಿ</b> ಒಂದು ವರ್ಗ ಪದ ಇರುತ್ತದೆ. ಅದರ ಗ್ರಾಫ್ ಒಂದು <b>ಪರವಲಯ</b> (U ಅಥವಾ ತಲೆಕೆಳಗಾದ U); ಅದರ ಉತ್ತರಗಳಾದ ಮೂಲಗಳು, ಅದು ಸೊನ್ನೆ ರೇಖೆಯನ್ನು ದಾಟುವ ಜಾಗಗಳಲ್ಲಿವೆ.","sw.lin1":"ಇಲ್ಲಿ a = 0, ಆದ್ದರಿಂದ ವರ್ಗ ಪದ ಇಲ್ಲ: ಇದು ಸರಳ ರೇಖೆ, ಪರವಲಯವಲ್ಲ; ಇದಕ್ಕೆ ಒಂದೇ ಉತ್ತರ: {v} = {x1}.","sw.lin0":"ಇಲ್ಲಿ a = 0, ಆದ್ದರಿಂದ ವರ್ಗ ಪದ ಇಲ್ಲ: ಇದು ಸರಳ ರೇಖೆ, ಪರವಲಯವಲ್ಲ; ಇದು ಸೊನ್ನೆಯನ್ನು ಎಂದಿಗೂ ದಾಟುವುದಿಲ್ಲ.","sw.disc":"ಪರೀಕ್ಷಾ ಸಂಖ್ಯೆ (ಶೋಧಕ): b × b − 4 × a × c = {b} × {b} − 4 × {a} × {c} {e} <b>{D}</b>.","sw.d2":"ಸೊನ್ನೆಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ <b>ಎರಡು</b> ಉತ್ತರಗಳು.","sw.d1":"ಸೊನ್ನೆ, ಆದ್ದರಿಂದ <b>ಒಂದೇ</b> ಉತ್ತರ: ವಕ್ರರೇಖೆ ರೇಖೆಯನ್ನು ಕೇವಲ ಸ್ಪರ್ಶಿಸುತ್ತದೆ.","sw.d0":"ಸೊನ್ನೆಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಉತ್ತರಗಳು <b>ಇಲ್ಲ</b>: ವಕ್ರರೇಖೆ ಸೊನ್ನೆ ರೇಖೆಯನ್ನು ಎಂದಿಗೂ ತಲುಪುವುದಿಲ್ಲ.","sw.r2":"ಮೂಲಗಳು: {v} = <b>{x1}</b>, {v} = <b>{x2}</b>.","sw.r1":"ಮೂಲ: {v} = <b>{x1}</b>.","sw.tpHi":"ತಿರುವು ಬಿಂದು: {v} = {xv}, ಮೌಲ್ಯ {yv}. ಇದೇ ಅತ್ಯಂತ ಎತ್ತರದ ಬಿಂದು.","sw.tpLo":"ತಿರುವು ಬಿಂದು: {v} = {xv}, ಮೌಲ್ಯ {yv}. ಇದೇ ಅತ್ಯಂತ ಕೆಳಗಿನ ಬಿಂದು.","sw.ballM":"ಸಮಯ ಋಣಾತ್ಮಕವಾಗಿರಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ಚೆಂಡು ನೆಲ ತಲುಪುವ ಸಮಯ <b>{t} s</b>.","sw.gardenM":"ಅಗಲ ಋಣಾತ್ಮಕವಾಗಿರಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ತೋಟದ ಅಗಲ {w} m, ಉದ್ದ {L} m.","sw.profitM":"ಅತ್ಯುತ್ತಮ ಬೆಲೆ {xv}; ಆಗ ಸಿಗುವ ಗರಿಷ್ಠ ಲಾಭ {yv}.","sw.bridgeM":"ನೀರನ್ನು ತಾಕುವಲ್ಲಿ ಕಮಾನಿನ ಅಗಲ {s} m, ಎತ್ತರ {h} m.","sw.noSense":"ಈ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಉತ್ತರ ಈ ಕಥೆಗೆ ಅರ್ಥಪೂರ್ಣವಾಗಿಲ್ಲ: ಬೇರೆ ಸಂಖ್ಯೆಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: c ಬದಲಿಸಿ, ವಕ್ರರೇಖೆ ಸೊನ್ನೆ ರೇಖೆಯನ್ನು ಸ್ಪರ್ಶಿಸುವವರೆಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: c ಬದಲಿಸಿ, ವಕ್ರರೇಖೆ ಮೇಲೆ ಕೆಳಗೆ ಸರಿಯುವುದನ್ನು ಮತ್ತು ಸೊನ್ನೆ ರೇಖೆಯನ್ನು ದಾಟುವ ಜಾಗ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವರ್ಗ ಸಮೀಕರಣಗಳು",
  "fsub":"ax² + bx + c = 0 (a ≠ 0) ಗೆ; ಶೋಧಕ D = b² − 4ac ಎಷ್ಟು ವಾಸ್ತವ ಮೂಲಗಳಿವೆ ಎಂದು ತಿಳಿಸುತ್ತದೆ",
  "idea":"ವರ್ಗ ಸಮೀಕರಣಕ್ಕೆ ಗರಿಷ್ಠ ಎರಡು ಮೂಲಗಳು: ಪರವಲಯ y = ax² + bx + c, x-ಅಕ್ಷವನ್ನು ಛೇದಿಸುವ ಬಿಂದುಗಳು.",
  "p.a":"a: x² ನ ಸಹಗುಣಕ","p.b":"b: x ನ ಸಹಗುಣಕ","p.c":"c: ಸ್ಥಿರ ಪದ",
  "ex.ball":"⚾ ನೇರವಾಗಿ ಮೇಲೆ ಎಸೆದ ಚೆಂಡು","ex.garden":"🌻 ತೋಟದ ವಿಸ್ತೀರ್ಣದ ಸಮಸ್ಯೆ","ex.profit":"🏪 ಗರಿಷ್ಠ ಲಾಭ","ex.bridge":"🌉 ಸೇತುವೆಯ ಕಮಾನು",
  "ball.xl":"ಕಾಲ t (s)","ball.yl":"ಎತ್ತರ h (m)","ball.mean":"ನೆಲ ತಲುಪುವ ಸಮಯ",
  "garden.xl":"ಅಗಲ x (m)","garden.yl":"y = ax² + bx + c","garden.mean":"ಅಗಲ × ಉದ್ದ",
  "profit.xl":"ಬೆಲೆ x","profit.yl":"ಲಾಭ P","profit.mean":"ಗರಿಷ್ಠ ಲಾಭ",
  "bridge.xl":"ಕೇಂದ್ರದಿಂದ ದೂರ x (m)","bridge.yl":"ಎತ್ತರ y (m)","bridge.mean":"ಕಮಾನಿನ ಹರವು",
  "v.D":"ಶೋಧಕ","v.roots":"ಮೂಲಗಳು","v.vertex":"ಶೃಂಗ (ತಿರುವು ಬಿಂದು)",
  "nat.two":"D > 0: ಎರಡು ಭಿನ್ನ ವಾಸ್ತವ ಮೂಲಗಳು","nat.one":"D = 0: ಎರಡು ಸಮಾನ ವಾಸ್ತವ ಮೂಲಗಳು","nat.none":"D < 0: ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲ","nat.lin":"a = 0: ಇದು ರೇಖಾತ್ಮಕ ಸಮೀಕರಣ, ವರ್ಗ ಸಮೀಕರಣವಲ್ಲ",
  "w.max":"ಗರಿಷ್ಠ","w.min":"ಕನಿಷ್ಠ",
  "t1":"ಫಲಕದಲ್ಲಿ: {eq} = 0. ಶೋಧಕ D = b² − 4ac = {D}, ಆದ್ದರಿಂದ {nat}.",
  "t2":"ನಕ್ಷೆ ಒಂದು ಪರವಲಯ. ಅದರ ಶೃಂಗ x = −b ÷ 2a = {xv} ನಲ್ಲಿದೆ; ಅಲ್ಲಿ y = {yv} {mm} ಬೆಲೆ.",
  "t2.lin":"a = 0 ಆದರೆ x² ಪದ ಇರುವುದಿಲ್ಲ: ನಕ್ಷೆ ಒಂದು ಸರಳರೇಖೆ, ಗರಿಷ್ಠ ಒಂದೇ ಮೂಲ.",
  "t3.ball":"h = 0 ಆದಾಗ ಚೆಂಡು ನೆಲಕ್ಕೆ ಮರಳುತ್ತದೆ: t = {t} s. ಕೇಳಿ: ಋಣ ಮೂಲವನ್ನು ಏಕೆ ಬಿಡುತ್ತೇವೆ?",
  "t3.garden":"ತೋಟದ ಅಗಲ {w} m, ಉದ್ದ {L} m ({A} m²). ಕೇಳಿ: ಋಣ ಮೂಲ ಏಕೆ ಅಗಲವಾಗದು?",
  "t3.profit":"x = {xv} ನಲ್ಲಿ ಲಾಭ ಗರಿಷ್ಠ: P = {yv}. ಕೇಳಿ: ಯಾವ ಬೆಲೆಗಳ ನಡುವೆ ಲಾಭ ಬರುತ್ತದೆ?",
  "t3.bridge":"ಕಮಾನು ನೀರನ್ನು x = {x1} m ಮತ್ತು x = {x2} m ನಲ್ಲಿ ಮುಟ್ಟುತ್ತದೆ: ಹರವು {s} m, ಎತ್ತರ {h} m. ಕೇಳಿ: ಇಲ್ಲಿ a ಏಕೆ ಋಣಾತ್ಮಕವಾಗಿರಬೇಕು?",
  "t3.none":"ಕೇಳಿ: ಈ ಸಂಖ್ಯೆಗಳಿಂದ ಈ ಉದಾಹರಣೆಗೆ ಅರ್ಥಪೂರ್ಣ ಉತ್ತರ ಸಿಗುವುದಿಲ್ಲ. ಯಾವ ಸಹಗುಣಕವನ್ನು ಬದಲಿಸುವಿರಿ, ಏಕೆ?",
  "t4.ball":"ಎತ್ತರ = ut − ½gt² + h₀, g = 9.8 m/s², ಆದ್ದರಿಂದ a = −4.9. ನಕ್ಷೆ ಕಾಲದೊಂದಿಗೆ ಎತ್ತರವನ್ನು ತೋರಿಸುತ್ತದೆ; ಚೆಂಡು ಮಾತ್ರ ನೇರವಾಗಿ ಮೇಲೆ ಕೆಳಗೆ ಚಲಿಸುತ್ತದೆ.",
  "t4.garden":"ಇಂತಹ ವಿಸ್ತೀರ್ಣದ ಸಮಸ್ಯೆಗಳನ್ನು ಸುಮಾರು 4000 ವರ್ಷಗಳ ಹಿಂದೆಯೇ ಬ್ಯಾಬಿಲೋನಿಯಾದ ಮಣ್ಣಿನ ಫಲಕಗಳಲ್ಲಿ ಬಿಡಿಸಲಾಗಿತ್ತು; 9ನೇ ಶತಮಾನದಲ್ಲಿ ಅಲ್-ಖ್ವಾರಿಜ್ಮಿ ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸುವ ವಿಧಾನವನ್ನು ವಿವರಿಸಿದನು.",
  "t4.profit":"ಅಂಗಡಿಗಳು ಮತ್ತು ಕಂಪನಿಗಳು ಲಾಭವನ್ನು ಇಂತಹ ವಕ್ರದಿಂದ ಅಂದಾಜಿಸುತ್ತವೆ: ಬೆಲೆ ತುಂಬಾ ಕಡಿಮೆಯಾದರೆ ಪ್ರತಿ ವಸ್ತುವಿಗೆ ಕಡಿಮೆ ಲಾಭ, ತುಂಬಾ ಹೆಚ್ಚಾದರೆ ಮಾರಾಟ ಕಡಿಮೆ.",
  "t4.bridge":"ಕಮಾನುಗಳು ಮತ್ತು ತೂಗು ಸೇತುವೆಗಳ ತಂತಿಗಳು ಸುಮಾರು ಪರವಲಯಗಳು; ಆದ್ದರಿಂದ ಎಂಜಿನಿಯರ್‌ಗಳು ಅವುಗಳ ಹರವು, ಎತ್ತರವನ್ನು ವರ್ಗ ಸಮೀಕರಣಗಳಿಂದ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {eq} = 0 ಅನ್ನು ಬಿಡಿಸಿ.",
  "s.neg":"D < 0; ಋಣ ಸಂಖ್ಯೆಯ ವರ್ಗಮೂಲ ವಾಸ್ತವ ಸಂಖ್ಯೆಯಲ್ಲ.","s.lin":"a = 0, ಆದ್ದರಿಂದ ಇದು ರೇಖಾತ್ಮಕ ಸಮೀಕರಣ: bx + c = 0.","a.none":"ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲ",
  "m.ball":"ಕಾಲ ಋಣಾತ್ಮಕವಾಗದು: ಚೆಂಡು t = {t} s ನಂತರ ನೆಲ ತಲುಪುತ್ತದೆ.",
  "m.garden":"ಅಗಲ ಋಣಾತ್ಮಕವಾಗದು: ಅಗಲ = {w} m, ಉದ್ದ = {A} ÷ {w} = {L} m.",
  "m.profit":"x = {x1} ಮತ್ತು x = {x2} ನಲ್ಲಿ ಲಾಭವೂ ಇಲ್ಲ ನಷ್ಟವೂ ಇಲ್ಲ; ಗರಿಷ್ಠ ಲಾಭ x = {xv} ನಲ್ಲಿ: P = {yv}.",
  "m.bridge":"ಕಮಾನು ನೀರನ್ನು x = {x1} ಮತ್ತು x = {x2} ನಲ್ಲಿ ಮುಟ್ಟುತ್ತದೆ: ಹರವು = {s} m.",
  "q2":"ಅಪವರ್ತನ ವಿಧಾನದಿಂದ ಬಿಡಿಸಿ: {eq} = 0.",
  "s2":"ಗುಣಲಬ್ಧ {p} ಮತ್ತು ಮೊತ್ತ {s} ಆಗುವ ಎರಡು ಸಂಖ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ: {m} ಮತ್ತು {n}.",
  "q3":"ಬಿಡಿಸದೆ {eq} = 0 ನ ಮೂಲಗಳ ಸ್ವಭಾವ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಎರಡು ಕ್ರಮಾಗತ ಧನ ಪೂರ್ಣಾಂಕಗಳ ಗುಣಲಬ್ಧ {N}. ಆ ಪೂರ್ಣಾಂಕಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.","a4":"{x} ಮತ್ತು {y}",
  "und.u":"ವೇಗ u = {u} m/s → b = {u}","und.h":"ಆರಂಭಿಕ ಎತ್ತರ = {h} m → c = {h}","und.arch":"ಕಮಾನು {w} m ಅಗಲ, {h} m ಎತ್ತರ → a = −h ÷ (w/2)²","und.longer":"ಉದ್ದ = x + {d} → b = {d}","und.area":"ವಿಸ್ತೀರ್ಣ {A} m² → c = −{A}",
  "c.noroots":"ವಾಸ್ತವ ಮೂಲಗಳಿಲ್ಲ","c.ground":"ನೆಲ","c.area":"ವಿಸ್ತೀರ್ಣ {A} m²","c.nogarden":"ಧನ ಅಗಲ ಇಲ್ಲ","c.profit":"ಲಾಭ","c.loss":"ನಷ್ಟ","c.span":"ಹರವು {s} m","c.top":"ಎತ್ತರ {h} m","c.noarch":"ಕಮಾನು ಅಲ್ಲ",
  "t5":"ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸಿದರೆ ಶೃಂಗ ರೂಪ {a}({v} − ({h}))² + ({k}): ಶೃಂಗ ({h}, {k}), ಸಮಮಿತಿ ಅಕ್ಷ ರೇಖೆ {v} = {h}.",
  "t6":"ವರ್ಗ ಸೂತ್ರವು ax² + bx + c = 0 ನಲ್ಲಿ ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸುವುದರಿಂದ ಬರುತ್ತದೆ: a ಇಂದ ಭಾಗಿಸಿ, ಎರಡೂ ಕಡೆ (b/2a)² ಕೂಡಿಸಿ, ವರ್ಗಮೂಲ ತೆಗೆಯಿರಿ: x = (−b ± √(b² − 4ac)) ÷ 2a.",
  "q5":"ವರ್ಗ ಪೂರ್ಣಗೊಳಿಸಿ {eq} = 0 ಬಿಡಿಸಿ.",
  "s5a":"ಪೂರ್ಣ ವರ್ಗಕ್ಕಾಗಿ ({h})² = {h2} ಕೂಡಿಸಿ ಕಳೆಯಿರಿ",
  "q6":"{eq} ಅನ್ನು ಶೃಂಗ ರೂಪದಲ್ಲಿ ಬರೆಯಿರಿ. ಶೃಂಗ ಮತ್ತು ಸಮಮಿತಿ ಅಕ್ಷ ತಿಳಿಸಿ.",
  "s6a":"x ನ ಸಹಗುಣಕದ ಅರ್ಧ {h}; ಅದರ ವರ್ಗ ಕೂಡಿಸಿ ಕಳೆಯಿರಿ",
  "a6":"ಶೃಂಗ ({h}, {k}), ಅಕ್ಷ x = {h}"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["quadratic","discriminant","roots of","x²","x^2","b² − 4ac","b^2-4ac","completing the square","factorisation","factorization","turning point","vertex"],
    ex:{ball:["straight up","vertically up","thrown up","hit the ground","hits the ground"],garden:["garden","longer than","wider than","than its width","than the width","find the width"],profit:["profit","break-even","break even","loss"],bridge:["bridge","arch"]},
    param:{a:["a"],b:["b"],c:["c"]},
    up:["straight up","vertically up","thrown up"],qx:["longer than","wider than","than its width","than the width"],area:["area","m²","sq m","square met"],longer:["longer","more than","wider"],high:["high","height","tall"],wide:["wide","width","span","across"],split:["and","with"]},
  es:{law:["cuadrática","cuadratica","segundo grado","discriminante","raíces","vértice","fórmula general"],
    ex:{ball:["lanzada hacia arriba","hacia arriba","verticalmente","toca el suelo"],garden:["jardín","más largo que","que su ancho","que el ancho"],profit:["ganancia","beneficio","utilidad","punto de equilibrio","pérdida"],bridge:["puente","arco del puente"]},
    param:{a:["coeficiente a"]},
    up:["hacia arriba","verticalmente"],qx:["más largo que","que su ancho","que el ancho"],area:["área","metros cuadrados"],longer:["más largo","más que"],high:["alto","altura"],wide:["ancho","luz"],split:["y","con"]},
  hi:{law:["द्विघात","द्विघात समीकरण","विविक्तकर","मूल ज्ञात","शीर्ष"],
    ex:{ball:["ऊपर की ओर","सीधी ऊपर","सीधे ऊपर","सीधा ऊपर","ज़मीन पर","जमीन पर"],garden:["बगीचे","बगीचा","चौड़ाई से"],profit:["लाभ","मुनाफ़ा","मुनाफा","हानि"],bridge:["पुल","मेहराब"]},
    param:{a:["गुणांक a"]},
    up:["ऊपर की ओर","सीधी ऊपर","सीधे ऊपर","सीधा ऊपर"],qx:["चौड़ाई से"],area:["क्षेत्रफल","वर्ग मीटर"],longer:["अधिक","ज़्यादा","ज्यादा"],high:["ऊँच","ऊंच"],wide:["चौड़","फैलाव"],split:["और"]},
  te:{law:["వర్గ సమీకరణ","విచక్షణి","మూలాలు","శీర్షం"],
    ex:{ball:["నిలువుగా","పైకి విసిరి","నేలను తాక"],garden:["తోట","వెడల్పు కంటే"],profit:["లాభం","లాభ","నష్టం"],bridge:["వంతెన","తోరణ"]},
    param:{a:["గుణకం a"]},
    up:["నిలువుగా","పైకి విసిరి"],qx:["వెడల్పు కంటే"],area:["వైశాల్య","చదరపు"],longer:["ఎక్కువ"],high:["ఎత్తు"],wide:["వెడల్పు","విస్తృతి"],split:["మరియు"]},
  ta:{law:["இருபடிச் சமன்பாடு","இருபடி","தன்மைகாட்டி","மூலங்கள்"],
    ex:{ball:["நேராக மேலே","செங்குத்தாக","மேல்நோக்கி","தரையைத் தொ"],garden:["தோட்ட","அகலத்தை விட"],profit:["லாபம்","இலாபம்","நட்டம்"],bridge:["பாலம்","பால வளைவு"]},
    param:{a:["கெழு a"]},
    up:["நேராக மேலே","செங்குத்தாக","மேல்நோக்கி"],qx:["அகலத்தை விட"],area:["பரப்பளவு","சதுர"],longer:["அதிகம்","அதிக"],high:["உயர"],wide:["அகல"],split:["மற்றும்"]},
  kn:{law:["ವರ್ಗ ಸಮೀಕರಣ","ಶೋಧಕ","ಮೂಲಗಳು","ಶೃಂಗ"],
    ex:{ball:["ನೇರವಾಗಿ ಮೇಲೆ","ಲಂಬವಾಗಿ","ಮೇಲಕ್ಕೆ ಎಸೆ","ನೆಲಕ್ಕೆ"],garden:["ತೋಟ","ಅಗಲಕ್ಕಿಂತ"],profit:["ಲಾಭ","ನಷ್ಟ"],bridge:["ಸೇತುವೆ","ಕಮಾನು"]},
    param:{a:["ಸಹಗುಣಕ a"]},
    up:["ನೇರವಾಗಿ ಮೇಲೆ","ಲಂಬವಾಗಿ","ಮೇಲಕ್ಕೆ ಎಸೆ"],qx:["ಅಗಲಕ್ಕಿಂತ"],area:["ವಿಸ್ತೀರ್ಣ","ಚದರ"],longer:["ಹೆಚ್ಚು"],high:["ಎತ್ತರ"],wide:["ಅಗಲ","ಹರವು"],split:["ಮತ್ತು"]}
}
});
})(window.TB);
