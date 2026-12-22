// Linear Equations in Two Variables — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='simul', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const par=v=>v<0?'('+fmt(v)+')':fmt(v);
// a·x + b·y = c written the school way: "2x + 3y = 130", "x − 3y = 0"
const lin=(a,b,c)=>{ const out=[]; const term=(k,s)=>{ if(Math.abs(k)<1e-12) return; const m=Math.abs(k), first=!out.length;
    out.push((k<0?(first?'−':' − '):(first?'':' + '))+(Math.abs(m-1)<1e-12?'':fmt(m))+s); };
  term(a,'x'); term(b,'y'); return (out.join('')||'0')+' = '+fmt(c); };
const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
// the pair solved: kind one / none (parallel) / many (same line)
const solve=(a1,b1,c1,a2,b2,c2)=>{ const D=a1*b2-a2*b1, sc=Math.max(1,Math.abs(a1*b2),Math.abs(a2*b1));
  if(Math.abs(D)>1e-9*sc) return {k:'one',D,x:(c1*b2-c2*b1)/D,y:(a1*c2-a2*c1)/D};
  const e=1e-9*Math.max(1,Math.abs(a1*c2),Math.abs(a2*c1),Math.abs(b1*c2),Math.abs(b2*c1));
  const z1=Math.abs(a1)<1e-12&&Math.abs(b1)<1e-12, z2=Math.abs(a2)<1e-12&&Math.abs(b2)<1e-12;
  if((z1&&Math.abs(c1)>1e-12)||(z2&&Math.abs(c2)>1e-12)) return {k:'none',D:0,x:NaN,y:NaN};
  return {k:Math.abs(a1*c2-a2*c1)<=e&&Math.abs(b1*c2-b2*c1)<=e?'many':'none',D:0,x:NaN,y:NaN}; };
// elimination steps (pure maths lines, the same in every language)
const elim=(a1,b1,c1,a2,b2,c2,s)=>{ const st=[];
  if(Math.abs(a1)<1e-12){ st.push(`(1): ${fmt(b1)}y = ${fmt(c1)} → y = ${fmt(s.y)}`); st.push(`(2): ${fmt(a2)}x = ${fmt(c2)} − ${par(b2)} × ${par(s.y)} → x = ${fmt(s.x)}`); return st; }
  if(Math.abs(a2)<1e-12){ st.push(`(2): ${fmt(b2)}y = ${fmt(c2)} → y = ${fmt(s.y)}`); st.push(`(1): ${fmt(a1)}x = ${fmt(c1)} − ${par(b1)} × ${par(s.y)} → x = ${fmt(s.x)}`); return st; }
  const same=Math.abs(a1-a2)<1e-12, m1=same?1:a2, m2=same?1:a1;
  if(!same){ st.push(`(1) × ${par(m1)}: ${lin(a1*m1,b1*m1,c1*m1)}`); st.push(`(2) × ${par(m2)}: ${lin(a2*m2,b2*m2,c2*m2)}`); }
  st.push(`(1) − (2): ${fmt(b1*m1-b2*m2)}y = ${fmt(c1*m1-c2*m2)} → y = ${fmt(s.y)}`);
  st.push(`(1): ${fmt(a1)}x = ${fmt(c1)} − ${par(b1)} × ${par(s.y)} = ${fmt(c1-b1*s.y)} → x = ${fmt(s.x)}`);
  return st; };
TB.topic({
id:ID, subj:'math', ord:13, short:"a₁x + b₁y = c₁, a₂x + b₂y = c₂",
hint:[],
route:[{re:'\\d?\\s*x\\s*[-+−]\\s*\\d*\\.?\\d*\\s*y\\s*=',s:8},{re:'\\d\\s*%[^%]*\\d\\s*%[^%]*\\d\\s*%',s:8},{kw:'two',s:8},{kw:'lq',s:8}],   // an equation with x and y, a mix with three percentages, or "two taxi plans / same fare" belongs here (not to y = mx + c)
formula:'a₁x + b₁y = c₁  ·  a₂x + b₂y = c₂',
params:{ a1:{l:'p.a1',u:'',min:-20,max:100,step:0.5}, b1:{l:'p.b1',u:'',min:-20,max:100,step:0.5}, c1:{l:'p.c1',u:'',min:-200,max:1000,step:1},
         a2:{l:'p.a2',u:'',min:-20,max:100,step:0.5}, b2:{l:'p.b2',u:'',min:-20,max:100,step:0.5}, c2:{l:'p.c2',u:'',min:-200,max:1000,step:1} },
examples:[
  {id:'pens',set:{a1:2,b1:3,c1:130,a2:3,b2:2,c2:120}},
  {id:'ages',set:{a1:1,b1:1,c1:48,a2:1,b2:-3,c2:0}},
  {id:'juice',set:{a1:1,b1:1,c1:12,a2:20,b2:50,c2:360}},
  {id:'cabs',set:{a1:-12,b1:1,c1:40,a2:-8,b2:1,c2:100}},
  {id:'hoop',set:{a1:1,b1:0,c1:1,a2:-1,b2:6,c2:0}}
],
calc(p){ return solve(p.a1,p.b1,p.c1,p.a2,p.b2,p.c2); },
vals(p,r,ex){ if(ex.id==='hoop'){ const Q=this.lq(p); return [[tx('v.par'),'y = '+fmt(p.a2)+'x² + ('+fmt(p.b2)+')x + ('+fmt(p.c2)+')'],[tx('v.line'),'y = '+fmt(p.a1)+'x + ('+fmt(p.c1)+')'],['D',fmt(Q.D)],[tx('v.sol'),Q.pts.length?Q.pts.map(q=>'('+fmt(q[0])+', '+fmt(q[1])+')').join(', '):tx('c.none')]]; }
  const one=r.k==='one', xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu');
  return [['(1)',lin(p.a1,p.b1,p.c1)],['(2)',lin(p.a2,p.b2,p.c2)],['a₁b₂ − a₂b₁',fmt(p.a1*p.b2-p.a2*p.b1)],
    [tx('v.sol'),one?`x = ${fmt(r.x)}, y = ${fmt(r.y)}`:tx(r.k==='none'?'c.none':'c.many')],
    [exT(this,ex,'xn'),one?fmt(r.x)+(xu?' '+xu:''):'—'],[exT(this,ex,'yn'),one?fmt(r.y)+(yu?' '+yu:''):'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=v=>String(fmt(v)).replace(/-/g,'−'), br=v=>v<0?'('+f(v)+')':f(v), e1=lin(p.a1,p.b1,p.c1).replace(/-/g,'−'), e2=lin(p.a2,p.b2,p.c2).replace(/-/g,'−'), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex.id==='hoop'){ const Q=this.lq(p), n=Q.pts.length, pt=q=>`(${f(q[0])}, ${f(q[1])})`;
    out.push(S('hoop'));
    out.push(S('hoopIdea'));
    out.push(S(n===2?'disc2':n===1?'disc1':'disc0',{D:f(Q.D)}));
    if(n) out.push(n>1?S('pts2',{p:pt(Q.pts[0]),q:pt(Q.pts[1])}):S('pts1',{p:pt(Q.pts[0])}));
    out.push(S('hoopTry')); return out; }
  const xn=exT(this,ex,'xn'), yn=exT(this,ex,'yn'), xu=exT(this,ex,'xu'), yu=exT(this,ex,'yu');
  out.push(S('facts.'+ex.id,{e1,e2,xn,yn}));
  out.push(S('idea'));
  if(r.k==='one'){
    out.push(S('solve',{x:f(r.x),y:f(r.y)}));
    out.push(S('check',{a:br(p.a1),x:br(r.x),b:br(p.b1),y:br(r.y),e:Math.abs(p.a1*+fmt(r.x)+p.b1*+fmt(r.y)-p.c1)<1e-9?'=':'≈',c:f(p.c1)})+(Math.min(r.x,r.y)<0&&ex.id!=='cabs'||(ex.id==='cabs'&&r.x<0)?' '+S('neg'):''));
    out.push(S('ans.'+ex.id,{x:f(r.x),y:f(r.y)})); }
  else out.push(S(r.k==='none'?'none':'many'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='hoop'){ const Q=this.lq(p); return [tx('t1.hoop',{n:Q.pts.length,D:fmt(Q.D)}),tx('t2.hoop'),tx('t3.hoop'),tx('t6')]; }
  const one=r.k==='one';
  const t1=one?tx('t1',{x:fmt(r.x),y:fmt(r.y)}):tx('t1.'+r.k);
  const t2=tx('t2',{r1:fmt(p.a1/p.a2),r2:fmt(p.b1/p.b2)});
  const t3=one?tx('t3',{a:par(p.a1),x:par(r.x),b:par(p.b1),y:par(r.y),c:fmt(p.c1)}):tx('t3.no');
  const sb=one&&Math.abs(p.b1)>1e-12?tx('t5',{e:'y = ('+fmt(p.c1)+' − '+par(p.a1)+'x) ÷ '+par(p.b1),x:fmt(r.x),y:fmt(r.y)}):tx('t6');
  return [t1,t2,t3,tx('t4.'+ex.id),sb,tx('t6')]; },
lq(p){ const A=p.a2, B=p.b2-p.a1, C=p.c2-p.c1; let xs=[];
  if(Math.abs(A)<1e-12){ if(Math.abs(B)>1e-12) xs=[-C/B]; } else { const Dd=B*B-4*A*C; if(Dd>1e-9){ const s=Math.sqrt(Dd); xs=[(-B-s)/(2*A),(-B+s)/(2*A)].sort((u,v)=>u-v); } else if(Dd>=-1e-9) xs=[-B/(2*A)]; }
  return {A,B,C,D:B*B-4*A*C,pts:xs.map(x=>[x,p.a1*x+p.c1])}; },
drawLQ(c,W,H,p,t){ sky(c,W,H,THEME.sky,THEME.sky); const Q=this.lq(p), fin=t>=999, ph=fin?1:clamp(((t%7)/7)/0.6,0,1);
  const xv=Math.abs(p.a2)>1e-9?-p.b2/(2*p.a2):0, xs=[0,xv].concat(Q.pts.map(q=>q[0])); let X0=Math.min(...xs)-3, X1=Math.max(...xs)+3;
  const f=x=>p.a2*x*x+p.b2*x+p.c2, g=x=>p.a1*x+p.c1; let Y0=0,Y1=0; for(let i=0;i<=40;i++){ const x=X0+(X1-X0)*i/40; [f(x),g(x)].forEach(y=>{ Y0=Math.min(Y0,y); Y1=Math.max(Y1,y); }); }
  if(Y1-Y0<1e-6){ Y0-=1; Y1+=1; } const py=(Y1-Y0)*0.08; Y0-=py; Y1+=py;
  const gx=50, gy=30, gw=540, gh=470, X=x=>gx+(x-X0)/(X1-X0)*gw, Y=y=>gy+gh-(y-Y0)/(Y1-Y0)*gh; c.save();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,Y(0)); c.lineTo(gx+gw,Y(0)); c.moveTo(X(0),gy); c.lineTo(X(0),gy+gh); c.stroke();
  const N=Math.round(80*ph); c.lineWidth=4; [[f,'#ff7043'],[g,THEME.vel]].forEach(([h,col])=>{ c.strokeStyle=col; c.beginPath(); for(let i=0;i<=N;i++){ const x=X0+(X1-X0)*i/80; i?c.lineTo(X(x),Y(h(x))):c.moveTo(X(x),Y(h(x))); } c.stroke(); });
  if(ph>=1) Q.pts.forEach(([x,y],i)=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(x),Y(y),8,0,7); c.fill(); label(c,'('+fmt(x)+', '+fmt(y)+')',X(x),Y(y)-(i?24:-24),THEME.gold,14); });
  c.restore();
  readout(c,['y = '+fmt(p.a2)+'x² + ('+fmt(p.b2)+')x + ('+fmt(p.c2)+')','y = '+fmt(p.a1)+'x + ('+fmt(p.c1)+')',fmt(Q.A)+'x² + ('+fmt(Q.B)+')x + ('+fmt(Q.C)+') = 0','D = '+fmt(Q.D)+' → '+tx('c.pts',{n:Q.pts.length})],W-360,24); },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='hoop') return this.drawLQ(c,W,H,p,t);
  sky(c,W,H,THEME.sky,THEME.sky);
  const id=ex.id, one=r.k==='one', L=[[p.a1,p.b1,p.c1],[p.a2,p.b2,p.c2]], col=[THEME.vel,THEME.force];
  // window: the meeting point and the origin, or both lines near the origin
  let X0,X1,Y0,Y1;
  if(one){ const sx=Math.max(Math.abs(r.x),1), sy=Math.max(Math.abs(r.y),1); X0=Math.min(0,r.x)-0.3*sx; X1=Math.max(0,r.x)+0.5*sx; Y0=Math.min(0,r.y)-0.3*sy; Y1=Math.max(0,r.y)+0.5*sy; }
  else { let m=10; L.forEach(([a,b,cc])=>{ if(Math.abs(a)>1e-9) m=Math.max(m,Math.min(1e6,Math.abs(cc/a)*1.3)); }); X0=-0.1*m; X1=m; Y0=0; Y1=0;
    L.forEach(([a,b,cc])=>{ if(Math.abs(b)>1e-9){ [X0,X1].forEach(xx=>{ const yy=(cc-a*xx)/b; Y0=Math.min(Y0,yy); Y1=Math.max(Y1,yy); }); } });
    if(Y1-Y0<1e-9){ Y0=-1; Y1=10; } const py=(Y1-Y0)*0.1; Y0-=py; Y1+=py; }
  const gx=78, gy=30, gw=510, gh=430, X=x=>gx+(x-X0)/(X1-X0)*gw, Y=y=>gy+gh-(y-Y0)/(Y1-Y0)*gh;
  c.save();
  // grid and numbers
  const sx=nice((X1-X0)/6), sy=nice((Y1-Y0)/6); c.lineWidth=1; c.strokeStyle=THEME.grid; c.fillStyle=THEME.muted; c.font='700 13px '+CF;
  c.textAlign='center'; for(let v=Math.ceil(X0/sx)*sx;v<=X1+1e-9;v+=sx){ const px=X(v); c.beginPath(); c.moveTo(px,gy); c.lineTo(px,gy+gh); c.stroke(); c.fillText(fmt(v),px,gy+gh+18); }
  c.textAlign='right'; for(let v=Math.ceil(Y0/sy)*sy;v<=Y1+1e-9;v+=sy){ const py=Y(v); c.beginPath(); c.moveTo(gx,py); c.lineTo(gx+gw,py); c.stroke(); c.fillText(fmt(v),gx-6,py+4); }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,Y(0)); c.lineTo(gx+gw,Y(0)); c.moveTo(X(0),gy); c.lineTo(X(0),gy+gh); c.stroke();
  c.fillStyle=THEME.ink; c.textAlign='center'; c.font='800 15px '+CF; c.fillText('x: '+exT(this,ex,'xn')+' →',gx+gw/2,gy+gh+42,gw);
  c.save(); c.translate(gx-58,gy+gh/2); c.rotate(-Math.PI/2); c.fillText('y: '+exT(this,ex,'yn')+' →',0,0,gh); c.restore();
  // the two lines, always whole; a dot runs along each one to the meeting point
  const ph=t>=999?1:clamp(((t%8)/8)/0.6,0,1);
  c.save(); c.beginPath(); c.rect(gx,gy,gw,gh); c.clip();
  L.forEach(([a,b,cc],i)=>{ c.strokeStyle=col[i]; c.lineWidth=4; if(i&&r.k==='many') c.setLineDash([14,10]); c.beginPath();
    if(Math.abs(b)>1e-9){ c.moveTo(X(X0),Y((cc-a*X0)/b)); c.lineTo(X(X1),Y((cc-a*X1)/b)); } else if(Math.abs(a)>1e-9){ c.moveTo(X(cc/a),gy); c.lineTo(X(cc/a),gy+gh); }
    c.stroke(); c.setLineDash([]);
    if(one&&ph<1){ let px,py; if(Math.abs(b)>1e-9){ const xx=X0+(r.x-X0)*ph; px=X(xx); py=Y((cc-a*xx)/b); } else { px=X(r.x); py=Y(Y0+(r.y-Y0)*ph); } c.fillStyle=col[i]; c.beginPath(); c.arc(px,py,7,0,7); c.fill(); } });
  c.restore();
  // line names (1) and (2) at the right edge of each line
  L.forEach(([a,b,cc],i)=>{ let lx,ly; if(Math.abs(b)>1e-9){ lx=X0+(X1-X0)*(i?0.1:0.92); ly=(cc-a*lx)/b; } else if(Math.abs(a)>1e-9){ lx=cc/a; ly=Y0+(Y1-Y0)*(i?0.1:0.92); } else return;
    label(c,'('+(i+1)+')',clamp(X(lx)+18,gx+20,gx+gw-20),clamp(Y(ly)-18,gy+14,gy+gh-14),col[i],15); });
  if(one){ const px=X(r.x), py=Y(r.y); c.setLineDash([5,5]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(px,Y(0)); c.lineTo(px,py); c.lineTo(X(0),py); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,8+(ph>=1&&t<999?3*Math.abs(Math.sin(t*3)):0),0,7); c.fill();
    label(c,'('+fmt(r.x)+', '+fmt(r.y)+')',clamp(px,gx+70,gx+gw-70),clamp(py-28,gy+14,gy+gh-14),THEME.gold,17); }
  else label(c,tx(r.k==='none'?'c.none':'c.many'),gx+gw/2,gy+22,THEME.force,16);
  // right column: the pair, the elimination steps, the real objects
  const cx=612, cw=W-cx-12;
  readout(c,['(1) '+lin(p.a1,p.b1,p.c1),'(2) '+lin(p.a2,p.b2,p.c2),one?`x = ${fmt(r.x)}, y = ${fmt(r.y)}`:tx(r.k==='none'?'c.none':'c.many')],cx,20);
  const st=one?elim(p.a1,p.b1,p.c1,p.a2,p.b2,p.c2,r):[`a₁b₂ − a₂b₁ = ${fmt(p.a1*p.b2-p.a2*p.b1)}`];
  const hi=t>=999?-1:Math.floor(t/1.4)%st.length;
  label(c,tx('c.elim'),cx+cw/2,128,THEME.muted,14);
  st.forEach((s,i)=>{ const y=158+i*28; if(i===hi) label(c,s,cx+cw/2,y,THEME.gold,13); else { c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,cx+cw/2,y,cw); } });
  c.textBaseline='alphabetic';
  const top=330, bot=525, ok=one&&r.x>=0&&r.y>=0, q=v=>one?fmt(v):'?';
  if(id==='pens'){ const wob=t>=999?0:Math.sin(t*2)*0.12;
    c.save(); c.translate(cx+70,top+90); c.rotate(-0.6+wob); c.fillStyle='#1e88e5'; c.fillRect(-60,-7,110,14); c.fillStyle='#f4c27a'; c.beginPath(); c.moveTo(50,-7); c.lineTo(70,0); c.lineTo(50,7); c.fill(); c.fillStyle='#0d47a1'; c.fillRect(-60,-7,18,14); c.restore();
    const nx=cx+175, ny=top+30; c.fillStyle='#ef6c00'; c.fillRect(nx,ny,105,120); c.fillStyle='#fff3e0'; c.fillRect(nx+12,ny+10,85,100); c.strokeStyle='#90a4ae'; c.lineWidth=1.5; for(let i=1;i<7;i++){ c.beginPath(); c.moveTo(nx+18,ny+10+i*14); c.lineTo(nx+92,ny+10+i*14); c.stroke(); }
    label(c,'✏️ x = '+q(r.x),cx+80,bot-22,THEME.vel,16); label(c,'📓 y = '+q(r.y),cx+230,bot-22,THEME.force,16); }
  else if(id==='ages'){ const bob=t>=999?0:Math.abs(Math.sin(t*3))*6, sA=one?clamp(r.x/40,0.45,1.5):1, sB=one?clamp(r.y/40,0.45,1.5):0.6;
    person(c,cx+90,bot-30,sA,'#ab47bc'); person(c,cx+230,bot-30-bob,sB,'#26a69a');
    label(c,'x = '+q(r.x),cx+90,top+8,THEME.vel,16); label(c,'y = '+q(r.y),cx+230,top+8,THEME.force,16);
    if(one&&!ok) label(c,tx('c.neg'),cx+cw/2,bot-10,THEME.force,14); }
  else if(id==='juice'){ const jug=(x0,y0,w,h,fill,colr)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.strokeRect(x0,y0,w,h); c.fillStyle=colr; const f=clamp(fill,0,1); c.fillRect(x0+2,y0+h-(h-4)*f-2,w-4,(h-4)*f); };
    const tot=one?Math.abs(r.x)+Math.abs(r.y):1, fa=one?Math.abs(r.x)/tot:0.5;
    jug(cx+20,top+10,70,80,1-0.5*ph,'#ffb74d'); jug(cx+cw-90,top+10,70,80,1-0.5*ph,'#e65100');
    label(c,'A: '+fmt(p.a2)+'%',cx+55,top+108,THEME.ink,14); label(c,'B: '+fmt(p.b2)+'%',cx+cw-55,top+108,THEME.ink,14);
    const mx=cx+cw/2-45, my=top+70, mh=110; c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.strokeRect(mx,my,90,mh);
    c.fillStyle='#ffb74d'; c.fillRect(mx+2,my+mh-2-(mh-4)*fa*ph,86,(mh-4)*fa*ph); c.fillStyle='#e65100'; c.fillRect(mx+2,my+mh-2-(mh-4)*ph,86,(mh-4)*(1-fa)*ph);
    label(c,'x = '+q(r.x)+' L',cx+55,bot-28,THEME.vel,15); label(c,'y = '+q(r.y)+' L',cx+cw-55,bot-28,THEME.force,15);
    if(one&&!ok) label(c,tx('c.neg'),cx+cw/2,bot-4,THEME.force,13); }
  else { const road=bot-40; c.fillStyle='#555'; c.fillRect(cx,road,cw,26); c.strokeStyle='#ffd54f'; c.setLineDash([12,10]); c.lineWidth=2; c.beginPath(); c.moveTo(cx,road+13); c.lineTo(cx+cw,road+13); c.stroke(); c.setLineDash([]);
    const dm=one&&r.x>0?r.x:10, d=dm*ph, fare=i=>{ const [a,b,cc]=L[i]; return Math.abs(b)>1e-9?(cc-a*d)/b:NaN; };
    [0,1].forEach(i=>{ const tx0=cx+10+(cw-80)*ph, ty=road-(i?62:30); c.fillStyle='#fdd835'; rr(c,tx0,ty,60,24,6); c.fill(); c.fillStyle='#222'; c.beginPath(); c.arc(tx0+14,ty+24,6,0,7); c.arc(tx0+46,ty+24,6,0,7); c.fill();
      label(c,(i?'B':'A')+': '+fmt(fare(i)),cx+(i?cw-70:70),top+(i?50:20),col[i],15); });
    label(c,'x = '+fmt(d)+' km',cx+cw/2,top+90,THEME.gold,15); }
  c.restore();
},
problems(p,r,ex){ if(ex.id==='hoop') return this.probLQ(p);
  const e1=lin(p.a1,p.b1,p.c1), e2=lin(p.a2,p.b2,p.c2); let cur;
  if(r.k==='one'){ const st=elim(p.a1,p.b1,p.c1,p.a2,p.b2,p.c2,r); st.push(`(2): ${par(p.a2)} × ${par(r.x)} + ${par(p.b2)} × ${par(r.y)} = ${fmt(p.c2)} ✓`);
    cur={from:true,q:tx('q1',{e1,e2}),steps:st,ans:`x = ${fmt(r.x)}, y = ${fmt(r.y)}`}; }
  else cur={from:true,q:tx('q1',{e1,e2}),steps:[`a₁b₂ − a₂b₁ = ${par(p.a1)} × ${par(p.b2)} − ${par(p.a2)} × ${par(p.b1)} = 0`,tx('s1.'+r.k)],ans:tx('a1.'+r.k)};
  // pens and notebooks with whole prices
  const px=pick([5,10,12,15,20]), ny=pick([25,30,35,40,45]), P=pick([[2,3,3,2],[3,1,1,2],[4,2,3,5],[2,5,3,4],[5,2,1,3]]);
  const s2=solve(P[0],P[1],P[0]*px+P[1]*ny,P[2],P[3],P[2]*px+P[3]*ny);
  const q2={q:tx('q2',{a1:P[0],b1:P[1],c1:P[0]*px+P[1]*ny,a2:P[2],b2:P[3],c2:P[2]*px+P[3]*ny}),steps:[tx('s2a',{e1:lin(P[0],P[1],P[0]*px+P[1]*ny),e2:lin(P[2],P[3],P[2]*px+P[3]*ny)}),...elim(P[0],P[1],P[0]*px+P[1]*ny,P[2],P[3],P[2]*px+P[3]*ny,s2)],ans:tx('a2',{x:px,y:ny})};
  const d=rint(6,15), k=pick([3,4,5]), s=d*(k+1);
  const q3={q:tx('q3',{s,k}),steps:[tx('s3a',{s,k}),`${k}y + y = ${s} → ${k+1}y = ${s} → y = ${d}`,`x = ${k} × ${d} = ${k*d}`],ans:tx('a3',{m:k*d,d})};
  const m1=pick([12,14,15,16]), m2=m1-pick([2,4,5]), dk=pick([10,15,20,25]), f1=pick([20,30,40,50]), f2=f1+(m1-m2)*dk, F=f1+m1*dk;
  const q4={q:tx('q4',{f1,m1,f2,m2}),steps:[tx('s4a',{f1,m1,f2,m2}),`${f1} + ${m1}x = ${f2} + ${m2}x → ${m1-m2}x = ${f2-f1} → x = ${dk}`,`${f1} + ${m1} × ${dk} = ${F}`],ans:tx('a4',{d:dk,F})};
  return [cur,q2,q3,q4,this.q5(),this.q6()]; },
q5(){ const x=rint(1,6), y=rint(1,6), a=pick([1,2,3]), b=pick([1,2]), c2=pick([2,3,4]), d2=pick([-1,1,3]);
  return {q:tx('q5',{e1:lin(1,a,x+a*y),e2:lin(c2,d2,c2*x+d2*y)}),steps:[`(1): x = ${x+a*y} − ${a}y`,`(2): ${c2}(${x+a*y} − ${a}y) ${d2<0?'−':'+'} ${Math.abs(d2)}y = ${c2*x+d2*y} → y = ${y}`,`x = ${x+a*y} − ${a} × ${y} = ${x}`],ans:`x = ${x}, y = ${y}`}; },
q6(){ const k=pick([1,2,3,4]), m=pick([1,2,3]);
  return {q:tx('q6',{k,m}),steps:[`x² = ${m}x + ${k*k-m*k}`,`x² − ${m}x − ${k*k-m*k} = 0 → (x − ${k})(x + ${k-m}) = 0`],ans:`x = ${k}, x = ${m-k}`}; },
probLQ(p){ const Q=this.lq(p);
  const cur={from:true,q:tx('q1.hoop',{f:fmt(p.a2)+'x² + ('+fmt(p.b2)+')x + ('+fmt(p.c2)+')',g:fmt(p.a1)+'x + ('+fmt(p.c1)+')'}),steps:[tx('s1.hoop'),fmt(Q.A)+'x² + ('+fmt(Q.B)+')x + ('+fmt(Q.C)+') = 0','D = '+fmt(Q.D)],ans:Q.pts.length?Q.pts.map(q=>'('+fmt(q[0])+', '+fmt(q[1])+')').join(', '):tx('c.none')};
  return [cur,this.q6(),this.q5(),{q:tx('q7'),steps:[tx('s7a'),tx('s7b')],ans:tx('a7',{n:pick([0,1,2])})}]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, law=this, low=x.raw.toLowerCase().replace(/[−–]/g,'-');
  const put=(k,v)=>{ const d=law.params[k]; x.p[k]=clamp(+(+v).toFixed(4),d.min,d.max); };
  const show=()=>{ const P=x.p; setP('a1',P.a1,'(1) '+lin(P.a1,P.b1,P.c1)); setP('a2',P.a2,'(2) '+lin(P.a2,P.b2,P.c2)); };
  nums.forEach(n=>{ if(!n.kind) n.kind='used'; });
  // 1) two equations typed out: 2x + 3y = 130, 3x + 2y = 120
  const s=low.replace(/\s+/g,''), co=(g,dflt)=>g==null||g===''?dflt:g==='+'?1:g==='-'?-1:+g;
  const eqs=[...s.matchAll(/([-+]?\d*\.?\d*)x([-+]\d*\.?\d*)y=([-+]?\d+(?:\.\d+)?)/g)];
  if(eqs.length>=2){ [0,1].forEach(i=>{ const m=eqs[i]; put('a'+(i+1),co(m[1],1)); put('b'+(i+1),co(m[2],1)); put('c'+(i+1),+m[3]); }); show(); return; }
  const bare=nums.filter(n=>n.kind==='used'||n.kind==null), pct=n=>/^-?\d+(?:\.\d+)?\s*%/.test(low.slice(n.at));
  const near=(n,list)=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').slice(0,14); return x.has(a,list); };
  if(ex.id==='pens'){ const v=nums.map(n=>n.v); if(v.length>=6){ ['a1','b1','c1','a2','b2','c2'].forEach((k,i)=>put(k,v[i])); show(); } return; }
  if(ex.id==='ages'){ let S=null,k=null; nums.forEach(n=>{ if(near(n,K.times)&&k==null) k=n.v; else if(S==null) S=n.v; });
    if(S!=null&&k!=null){ put('a1',1); put('b1',1); put('c1',S); put('a2',1); put('b2',-k); put('c2',0); setP('a1',1,'x + y = '+fmt(S)); setP('a2',1,'x = '+fmt(k)+'y'); } return; }
  if(ex.id==='juice'){ const P=nums.filter(pct).map(n=>n.v).sort((a,b)=>a-b), T=nums.find(n=>!pct(n));
    if(P.length>=3&&T){ const tv=T.kind==='volume'?T.v*T.f/1000:T.v; put('a1',1); put('b1',1); put('c1',tv); put('a2',P[0]); put('b2',P[2]); put('c2',P[1]*tv); show(); } return; }
  if(ex.id==='cabs'){ const v=nums.map(n=>n.v); if(v.length>=4){ const f1=Math.max(v[0],v[1]), m1=Math.min(v[0],v[1]), f2=Math.max(v[2],v[3]), m2=Math.min(v[2],v[3]);
      put('a1',-m1); put('b1',1); put('c1',f1); put('a2',-m2); put('b2',1); put('c2',f2); setP('a1',-m1,tx('und.cab',{n:'A',f:fmt(f1),m:fmt(m1)})); setP('a2',-m2,tx('und.cab',{n:'B',f:fmt(f2),m:fmt(m2)})); } } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","solve 2x + 3y = 130 and 3x + 2y = 120","pens",{"a1":2,"b1":3,"c1":130,"a2":3,"b2":2,"c2":120}],
  ["en","2 pens and 3 notebooks cost 130, 3 pens and 2 notebooks cost 120","pens",{"a1":2,"b1":3,"c1":130,"a2":3,"b2":2,"c2":120}],
  ["en","mother and daughter: sum of their ages is 48, the mother is 3 times as old","ages",{"a1":1,"b1":1,"c1":48,"a2":1,"b2":-3,"c2":0}],
  ["en","mix 20% and 50% sugar juices to make 12 litres at 30%","juice",{"a1":1,"b1":1,"c1":12,"a2":20,"b2":50,"c2":360}],
  ["en","two taxi plans: 40 + 12 per km or 100 + 8 per km, when is the fare the same?","cabs",{"a1":-12,"b1":1,"c1":40,"a2":-8,"b2":1,"c2":100}],
  ["es","edades de madre e hija: suman 48 y la madre tiene 3 veces la edad de la hija","ages",{"a1":1,"b1":1,"c1":48,"a2":1,"b2":-3,"c2":0}],
  ["es","dos taxis: 40 + 12 por km o 100 + 8 por km, ¿cuándo cuestan lo mismo?","cabs",{"a1":-12,"b1":1,"c1":40,"a2":-8,"b2":1,"c2":100}],
  ["hi","2 पेन और 3 कॉपियाँ 130 में, 3 पेन और 2 कॉपियाँ 120 में","pens",{"a1":2,"b1":3,"c1":130,"a2":3,"b2":2,"c2":120}],
  ["hi","20% और 50% चीनी वाले जूस का मिश्रण, 30% वाला 12 लीटर","juice",{"a1":1,"b1":1,"c1":12,"a2":20,"b2":50,"c2":360}],
  ["te","2 పెన్నులు, 3 నోట్‌బుక్‌లు 130; 3 పెన్నులు, 2 నోట్‌బుక్‌లు 120","pens",{"a1":2,"b1":3,"c1":130,"a2":3,"b2":2,"c2":120}],
  ["te","రెండు టాక్సీ ప్లాన్‌లు: 40 + ప్రతి కి.మీ.కు 12, 100 + ప్రతి కి.మీ.కు 8","cabs",{"a1":-12,"b1":1,"c1":40,"a2":-8,"b2":1,"c2":100}],
  ["ta","அம்மா, மகள் வயதுகளின் கூடுதல் 48, அம்மாவின் வயது மகளின் வயதைப் போல 3 மடங்கு","ages",{"a1":1,"b1":1,"c1":48,"a2":1,"b2":-3,"c2":0}],
  ["ta","இரண்டு டாக்ஸி திட்டங்கள்: 40 + ஒவ்வொரு கி.மீ.க்கும் 12, 100 + ஒவ்வொரு கி.மீ.க்கும் 8","cabs",{"a1":-12,"b1":1,"c1":40,"a2":-8,"b2":1,"c2":100}],
  ["kn","20% ಮತ್ತು 50% ಸಕ್ಕರೆಯ ಜ್ಯೂಸ್ ಮಿಶ್ರಣ ಮಾಡಿ 30% ನ 12 ಲೀಟರ್","juice",{"a1":1,"b1":1,"c1":12,"a2":20,"b2":50,"c2":360}],
  ["kn","ತಾಯಿ ಮತ್ತು ಮಗಳ ವಯಸ್ಸುಗಳ ಮೊತ್ತ 48, ತಾಯಿಯ ವಯಸ್ಸು ಮಗಳ ವಯಸ್ಸಿನ 3 ಪಟ್ಟು","ages",{"a1":1,"b1":1,"c1":48,"a2":1,"b2":-3,"c2":0}],
  ["en","linear-quadratic system: ball path y = -x² + 6x meets a ramp line y = x + 1","hoop",{}],
  ["es","sistema lineal y cuadrático: trayectoria de un balón y una rampa, recta y parábola","hoop",{}],
  ["hi","रेखा और परवलय का निकाय: गेंद का पथ और ढलान","hoop",{}],
  ["te","సరళరేఖ, పరావలయ వ్యవస్థ: బంతి మార్గం, వాలు","hoop",{}],
  ["ta","நேர்கோடும் பரவளையமும்: பந்தின் பாதை, சாய்தளம்","hoop",{}],
  ["kn","ರೇಖೆ ಮತ್ತು ಪರವಲಯ ವ್ಯವಸ್ಥೆ: ಚೆಂಡಿನ ಪಥ, ಇಳಿಜಾರು","hoop",{}]
],
// every string, by language; keys are written without the "simul." prefix
i18n:{
 en:{
   "sw.hoop":"A ball flies along a curved path (a parabola) and a ramp is a straight line. Do they meet, and where?","sw.hoopIdea":"Where two graphs meet, they have the <b>same y</b> for the same x. So set the two rules equal: that gives a squared (quadratic) equation in x.","sw.disc2":"Its test number (discriminant) is {D}: above zero, so <b>two</b> meeting points.","sw.disc1":"Its test number (discriminant) is {D}: zero, so the ramp just <b>touches</b> the path at one point.","sw.disc0":"Its test number (discriminant) is {D}: below zero, so they <b>never meet</b>.","sw.pts1":"Meeting point: {p}.","sw.pts2":"Meeting points: {p} and {q}.","sw.hoopTry":"Try it: change the line sliders and watch the number of crossing points change from 2 to 1 to 0.","sw.facts.pens":"Two shop bills: <b>{e1}</b> and <b>{e2}</b>, where x = {xn} and y = {yn}. (A number before x means times x.)","sw.facts.ages":"Two facts about ages: <b>{e1}</b> and <b>{e2}</b>, where x = {xn} and y = {yn}. (A number before x means times x.)","sw.facts.juice":"Two facts about a juice mix: <b>{e1}</b> and <b>{e2}</b>, where x = {xn} and y = {yn}. (A number before x means times x.)","sw.facts.cabs":"Two taxi plans: <b>{e1}</b> and <b>{e2}</b>, where x = {xn} and y = {yn}. (A number before x means times x.)","sw.idea":"With <b>two unknowns</b> you need <b>two facts</b>. Each equation draws a straight line; the answer is the point where the two lines <b>cross</b>.","sw.solve":"Multiply the equations so the x parts match, then subtract them: x disappears and y = <b>{y}</b>. Put that back into the first equation: x = <b>{x}</b>.","sw.check":"Check: {a} × {x} + {b} × {y} {e} {c}. ✓","sw.neg":"But a <b>negative</b> answer is impossible in this story: change the numbers.","sw.ans.pens":"So 1 pen costs {x} and 1 notebook costs {y}.","sw.ans.ages":"So the mother is {x} years old and the daughter {y}.","sw.ans.juice":"So mix {x} L of juice A with {y} L of juice B.","sw.ans.cabs":"At {x} km both taxis charge {y}: shorter trips favour the lower start fare, longer ones the lower rate per km.","sw.none":"The two lines are <b>parallel</b> (same steepness, different place): they never cross, so there is <b>no answer</b>.","sw.many":"Both equations draw the <b>same line</b>, so every point on it works: endless answers. You need a truly different second fact.","sw.try":"Try it: change a number in equation 2 and watch where the two lines cross move.",
  "name":"Linear Equations in Two Variables",
  "fsub":"two unknowns x and y need two equations; the solution is the point where the two lines meet",
  "idea":"Each equation is a straight line. The pair (x, y) that makes both true is where the lines cross.",
  "p.a1":"a₁ (x in equation 1)","p.b1":"b₁ (y in equation 1)","p.c1":"c₁ (total, equation 1)","p.a2":"a₂ (x in equation 2)","p.b2":"b₂ (y in equation 2)","p.c2":"c₂ (total, equation 2)",
  "ex.pens":"✏️ Pens and notebooks","ex.ages":"👩‍👧 Ages of mother and daughter","ex.juice":"🧃 Mixing two juices","ex.cabs":"🚕 Two taxi plans",
  "pens.xn":"price of 1 pen","pens.yn":"price of 1 notebook","pens.xu":"","pens.yu":"",
  "ages.xn":"mother's age","ages.yn":"daughter's age","ages.xu":"years","ages.yu":"years",
  "juice.xn":"juice A (litres)","juice.yn":"juice B (litres)","juice.xu":"L","juice.yu":"L",
  "cabs.xn":"distance (km)","cabs.yn":"fare","cabs.xu":"km","cabs.yu":"",
  "v.sol":"solution",
  "t1":"Line (1) and line (2) meet at ({x}, {y}): it is the only pair that makes both equations true.",
  "t1.none":"The lines are parallel (a₁b₂ − a₂b₁ = 0): they never meet, so there is no solution.",
  "t1.many":"Both equations draw the same line: every point on it fits, so there are infinitely many solutions.",
  "t2":"Compare a₁/a₂ = {r1} with b₁/b₂ = {r2}: different ratios give one meeting point; equal ratios give parallel lines or the same line.",
  "t3":"Check in equation (1): {a} × {x} + {b} × {y} = {c}. Elimination makes one unknown vanish, so one equation with one unknown is left.",
  "t3.no":"Change one coefficient a little and watch the two lines start to cross at one point.",
  "t4.pens":"Ask: one bill alone fits many pairs of prices. Why does a second bill fix both prices?",
  "t4.ages":"Ask: what will their ages add up to in 5 years? Write the new equation and solve again.",
  "t4.juice":"Kitchens and shops mix two strengths to get a third one; the target must lie between the two strengths.",
  "t4.cabs":"Before the crossing point the plan with the lower start is cheaper; after it, the plan with the lower rate per km wins.",
  "c.elim":"Elimination","c.none":"Parallel: no solution","c.many":"Same line: infinitely many","c.neg":"negative: not possible here",
  "q1":"On the board: solve (1) {e1} and (2) {e2}.",
  "s1.none":"The x and y coefficients are in the same ratio but the totals are not: the lines are parallel.",
  "s1.many":"All three numbers are in the same ratio: both equations are the same line.",
  "a1.none":"No solution (parallel lines)","a1.many":"Infinitely many solutions (the same line)",
  "q2":"{a1} pens and {b1} notebooks cost {c1}. {a2} pens and {b2} notebooks cost {c2}. Find the price of one pen and one notebook.",
  "s2a":"Let a pen cost x and a notebook cost y: (1) {e1}, (2) {e2}",
  "a2":"pen = {x}, notebook = {y}",
  "q3":"The ages of a mother and her daughter add up to {s} years. The mother is {k} times as old as the daughter. Find both ages.",
  "s3a":"Mother x, daughter y: x + y = {s} and x = {k}y",
  "a3":"mother {m} years, daughter {d} years",
  "q4":"Taxi A charges {f1} to start plus {m1} per km. Taxi B charges {f2} plus {m2} per km. For what distance do they cost the same, and what is that fare?",
  "s4a":"Fare A = {f1} + {m1}x, fare B = {f2} + {m2}x; make them equal",
  "a4":"{d} km, fare {F}",
  "und.cab":"taxi {n}: {f} + {m} per km",
  "ex.hoop":"🏀 Ball path and a ramp: line meets parabola",
  "hoop.xn":"x",
  "hoop.yn":"y",
  "hoop.xu":"",
  "hoop.yu":"",
  "v.par":"parabola",
  "v.line":"line",
  "c.pts":"{n} point(s)",
  "t1.hoop":"Set the two expressions for y equal: a quadratic equation with discriminant D = {D}, so the line meets the parabola at {n} point(s).",
  "t2.hoop":"D > 0: two crossing points; D = 0: the line just touches (a tangent); D < 0: they never meet.",
  "t3.hoop":"Graphs solve f(x) = g(x): read the x of each meeting point; a table of values or zooming in (successive approximation) gives more decimals.",
  "t5":"Substitution: make y the subject of (1): {e}, put it into (2), solve for x = {x}, then y = {y}.",
  "t6":"Elimination and substitution give the same answer; substitution is quickest when one variable already has coefficient 1.",
  "q1.hoop":"On the board: where does the line y = {g} meet y = {f}?",
  "s1.hoop":"Put the line into the quadratic and collect terms",
  "q5":"Solve by substitution: {e1} and {e2}.",
  "q6":"Where does the line y = {m}x + {k}² − {m}·{k} meet y = x²? (k = {k}, m = {m})",
  "q7":"How many points can a line and a parabola share?",
  "s7a":"Substituting gives a quadratic equation",
  "s7b":"A quadratic has 0, 1 or 2 real roots",
  "a7":"0, 1 or 2 (for example {n})"
 },
 es:{
   "sw.hoop":"Un balón vuela por un camino curvo (una parábola) y una rampa es una línea recta. ¿Se encuentran? ¿Dónde?","sw.hoopIdea":"Donde dos gráficas se encuentran, tienen la <b>misma y</b> para la misma x. Así que iguala las dos reglas: eso da una ecuación al cuadrado (cuadrática) en x.","sw.disc2":"Su número de prueba (discriminante) es {D}: mayor que cero, así que hay <b>dos</b> puntos de encuentro.","sw.disc1":"Su número de prueba (discriminante) es {D}: cero, así que la rampa solo <b>toca</b> el camino en un punto.","sw.disc0":"Su número de prueba (discriminante) es {D}: menor que cero, así que <b>nunca se encuentran</b>.","sw.pts1":"Punto de encuentro: {p}.","sw.pts2":"Puntos de encuentro: {p} y {q}.","sw.hoopTry":"Pruébalo: cambia los controles de la recta y mira cómo el número de cortes pasa de 2 a 1 a 0.","sw.facts.pens":"Dos cuentas de la tienda: <b>{e1}</b> y <b>{e2}</b>, donde x = {xn} e y = {yn}. (Un número delante de x significa «veces x».)","sw.facts.ages":"Dos datos sobre edades: <b>{e1}</b> y <b>{e2}</b>, donde x = {xn} e y = {yn}. (Un número delante de x significa «veces x».)","sw.facts.juice":"Dos datos sobre una mezcla de jugos: <b>{e1}</b> y <b>{e2}</b>, donde x = {xn} e y = {yn}. (Un número delante de x significa «veces x».)","sw.facts.cabs":"Dos tarifas de taxi: <b>{e1}</b> y <b>{e2}</b>, donde x = {xn} e y = {yn}. (Un número delante de x significa «veces x».)","sw.idea":"Con <b>dos incógnitas</b> necesitas <b>dos datos</b>. Cada ecuación dibuja una línea recta; la respuesta es el punto donde las dos rectas <b>se cruzan</b>.","sw.solve":"Multiplica las ecuaciones para que las partes con x coincidan y luego réstalas: la x desaparece e y = <b>{y}</b>. Pon ese valor en la primera ecuación: x = <b>{x}</b>.","sw.check":"Comprueba: {a} × {x} + {b} × {y} {e} {c}. ✓","sw.neg":"Pero una respuesta <b>negativa</b> es imposible en esta historia: cambia los números.","sw.ans.pens":"Así que 1 bolígrafo cuesta {x} y 1 cuaderno cuesta {y}.","sw.ans.ages":"Así que la madre tiene {x} años y la hija {y}.","sw.ans.juice":"Así que mezcla {x} L del jugo A con {y} L del jugo B.","sw.ans.cabs":"A {x} km los dos taxis cobran {y}: en viajes más cortos conviene la bajada de bandera más baja; en los más largos, la tarifa por km más baja.","sw.none":"Las dos rectas son <b>paralelas</b> (misma inclinación, distinto lugar): nunca se cruzan, así que <b>no hay respuesta</b>.","sw.many":"Las dos ecuaciones dibujan la <b>misma recta</b>, así que sirve cualquier punto de ella: respuestas sin fin. Necesitas un segundo dato realmente distinto.","sw.try":"Pruébalo: cambia un número de la ecuación 2 y mira cómo se mueve el punto donde se cruzan las rectas.",
  "name":"Ecuaciones lineales con dos incógnitas",
  "fsub":"dos incógnitas x e y necesitan dos ecuaciones; la solución es el punto donde se cortan las dos rectas",
  "idea":"Cada ecuación es una recta. El par (x, y) que cumple las dos está donde las rectas se cruzan.",
  "p.a1":"a₁ (x en la ecuación 1)","p.b1":"b₁ (y en la ecuación 1)","p.c1":"c₁ (total, ecuación 1)","p.a2":"a₂ (x en la ecuación 2)","p.b2":"b₂ (y en la ecuación 2)","p.c2":"c₂ (total, ecuación 2)",
  "ex.pens":"✏️ Bolígrafos y cuadernos","ex.ages":"👩‍👧 Edades de madre e hija","ex.juice":"🧃 Mezcla de dos jugos","ex.cabs":"🚕 Dos tarifas de taxi",
  "pens.xn":"precio de 1 bolígrafo","pens.yn":"precio de 1 cuaderno","pens.xu":"","pens.yu":"",
  "ages.xn":"edad de la madre","ages.yn":"edad de la hija","ages.xu":"años","ages.yu":"años",
  "juice.xn":"jugo A (litros)","juice.yn":"jugo B (litros)","juice.xu":"L","juice.yu":"L",
  "cabs.xn":"distancia (km)","cabs.yn":"tarifa","cabs.xu":"km","cabs.yu":"",
  "v.sol":"solución",
  "t1":"La recta (1) y la recta (2) se cortan en ({x}, {y}): es el único par que cumple las dos ecuaciones.",
  "t1.none":"Las rectas son paralelas (a₁b₂ − a₂b₁ = 0): nunca se cortan, así que no hay solución.",
  "t1.many":"Las dos ecuaciones dan la misma recta: todos sus puntos cumplen, así que hay infinitas soluciones.",
  "t2":"Compara a₁/a₂ = {r1} con b₁/b₂ = {r2}: razones distintas dan un punto de corte; razones iguales dan rectas paralelas o la misma recta.",
  "t3":"Comprueba en la ecuación (1): {a} × {x} + {b} × {y} = {c}. La eliminación hace desaparecer una incógnita y queda una ecuación con una sola incógnita.",
  "t3.no":"Cambia un poco un coeficiente y mira cómo las dos rectas empiezan a cortarse en un punto.",
  "t4.pens":"Pregunta: una sola cuenta admite muchos pares de precios. ¿Por qué una segunda cuenta fija los dos precios?",
  "t4.ages":"Pregunta: ¿cuánto sumarán sus edades dentro de 5 años? Escribe la nueva ecuación y resuelve otra vez.",
  "t4.juice":"En cocinas y tiendas se mezclan dos concentraciones para obtener una tercera; la buscada debe quedar entre las dos.",
  "t4.cabs":"Antes del punto de corte es más barato el plan con menor bajada de bandera; después, gana el de menor precio por km.",
  "c.elim":"Eliminación","c.none":"Paralelas: sin solución","c.many":"Misma recta: infinitas","c.neg":"negativo: imposible aquí",
  "q1":"En la pizarra: resuelve (1) {e1} y (2) {e2}.",
  "s1.none":"Los coeficientes de x e y están en la misma razón, pero los totales no: las rectas son paralelas.",
  "s1.many":"Los tres números están en la misma razón: las dos ecuaciones son la misma recta.",
  "a1.none":"Sin solución (rectas paralelas)","a1.many":"Infinitas soluciones (la misma recta)",
  "q2":"{a1} bolígrafos y {b1} cuadernos cuestan {c1}. {a2} bolígrafos y {b2} cuadernos cuestan {c2}. Halla el precio de un bolígrafo y de un cuaderno.",
  "s2a":"Sea x el precio de un bolígrafo e y el de un cuaderno: (1) {e1}, (2) {e2}",
  "a2":"bolígrafo = {x}, cuaderno = {y}",
  "q3":"Las edades de una madre y su hija suman {s} años. La madre tiene {k} veces la edad de la hija. Halla las dos edades.",
  "s3a":"Madre x, hija y: x + y = {s} y x = {k}y",
  "a3":"madre {m} años, hija {d} años",
  "q4":"El taxi A cobra {f1} al subir más {m1} por km. El taxi B cobra {f2} más {m2} por km. ¿Para qué distancia cuestan lo mismo y cuál es esa tarifa?",
  "s4a":"Tarifa A = {f1} + {m1}x, tarifa B = {f2} + {m2}x; iguálalas",
  "a4":"{d} km, tarifa {F}",
  "und.cab":"taxi {n}: {f} + {m} por km",
  "ex.hoop":"🏀 Trayectoria de un balón y una rampa: recta y parábola",
  "hoop.xn":"x",
  "hoop.yn":"y",
  "hoop.xu":"",
  "hoop.yu":"",
  "v.par":"parábola",
  "v.line":"recta",
  "c.pts":"{n} punto(s)",
  "t1.hoop":"Iguala las dos expresiones de y: una ecuación cuadrática con discriminante D = {D}, así que la recta corta la parábola en {n} punto(s).",
  "t2.hoop":"D > 0: dos puntos de corte; D = 0: la recta solo toca (tangente); D < 0: no se cortan.",
  "t3.hoop":"Las gráficas resuelven f(x) = g(x): lee la x de cada punto de corte; una tabla de valores o acercar la imagen (aproximaciones sucesivas) da más decimales.",
  "t5":"Sustitución: despeja y en (1): {e}, ponla en (2), resuelve x = {x} y luego y = {y}.",
  "t6":"Reducción y sustitución dan la misma respuesta; la sustitución es más rápida cuando una incógnita ya tiene coeficiente 1.",
  "q1.hoop":"En la pizarra: ¿dónde corta la recta y = {g} a y = {f}?",
  "s1.hoop":"Sustituye la recta en la cuadrática y agrupa términos",
  "q5":"Resuelve por sustitución: {e1} y {e2}.",
  "q6":"¿Dónde corta la recta y = {m}x + {k}² − {m}·{k} a y = x²? (k = {k}, m = {m})",
  "q7":"¿Cuántos puntos pueden compartir una recta y una parábola?",
  "s7a":"Al sustituir sale una ecuación cuadrática",
  "s7b":"Una cuadrática tiene 0, 1 o 2 raíces reales",
  "a7":"0, 1 o 2 (por ejemplo {n})"
 },
 hi:{
   "sw.hoop":"एक गेंद घुमावदार रास्ते (परवलय) पर उड़ती है और एक ढलान सीधी रेखा है। क्या वे मिलते हैं, और कहाँ?","sw.hoopIdea":"जहाँ दो ग्राफ़ मिलते हैं, वहाँ एक ही x के लिए उनका <b>y भी एक ही</b> होता है। इसलिए दोनों नियम बराबर रखिए: इससे x में एक वर्ग वाला (द्विघात) समीकरण बनता है।","sw.disc2":"इसकी जाँच संख्या (विविक्तकर) {D} है: यह शून्य से अधिक है, इसलिए मिलने के <b>दो</b> बिंदु हैं।","sw.disc1":"इसकी जाँच संख्या (विविक्तकर) {D} है: यह शून्य है, इसलिए ढलान रास्ते को बस एक बिंदु पर <b>छूती</b> है।","sw.disc0":"इसकी जाँच संख्या (विविक्तकर) {D} है: यह शून्य से कम है, इसलिए वे <b>कभी नहीं मिलते</b>।","sw.pts1":"मिलने का बिंदु: {p}।","sw.pts2":"मिलने के बिंदु: {p} और {q}।","sw.hoopTry":"करके देखिए: रेखा वाले स्लाइडर बदलिए और कटान बिंदुओं की संख्या को 2 से 1 और फिर 0 होते देखिए।","sw.facts.pens":"दुकान के दो बिल: <b>{e1}</b> और <b>{e2}</b>, जहाँ x = {xn} और y = {yn}। (x से पहले लिखी संख्या का मतलब है उतने गुना x।)","sw.facts.ages":"आयु के बारे में दो बातें: <b>{e1}</b> और <b>{e2}</b>, जहाँ x = {xn} और y = {yn}। (x से पहले लिखी संख्या का मतलब है उतने गुना x।)","sw.facts.juice":"जूस के मिश्रण के बारे में दो बातें: <b>{e1}</b> और <b>{e2}</b>, जहाँ x = {xn} और y = {yn}। (x से पहले लिखी संख्या का मतलब है उतने गुना x।)","sw.facts.cabs":"टैक्सी के दो प्लान: <b>{e1}</b> और <b>{e2}</b>, जहाँ x = {xn} और y = {yn}। (x से पहले लिखी संख्या का मतलब है उतने गुना x।)","sw.idea":"<b>दो अज्ञात</b> हों तो <b>दो जानकारियाँ</b> चाहिए। हर समीकरण एक सीधी रेखा बनाता है; उत्तर वह बिंदु है जहाँ दोनों रेखाएँ <b>काटती</b> हैं।","sw.solve":"समीकरणों को ऐसे गुणा कीजिए कि x वाले भाग बराबर हो जाएँ, फिर उन्हें घटाइए: x हट जाता है और y = <b>{y}</b>। इसे पहले समीकरण में रखिए: x = <b>{x}</b>।","sw.check":"जाँच: {a} × {x} + {b} × {y} {e} {c}। ✓","sw.neg":"पर इस कहानी में <b>ऋणात्मक</b> उत्तर असंभव है: संख्याएँ बदलिए।","sw.ans.pens":"तो 1 पेन का दाम {x} है और 1 कॉपी का दाम {y} है।","sw.ans.ages":"तो माँ की आयु {x} वर्ष है और बेटी की {y} वर्ष।","sw.ans.juice":"तो जूस A के {x} L को जूस B के {y} L के साथ मिलाइए।","sw.ans.cabs":"{x} km पर दोनों टैक्सियाँ {y} लेती हैं: छोटी यात्राओं में कम शुरुआती किराए वाली सस्ती पड़ती है, लंबी यात्राओं में प्रति km कम दर वाली।","sw.none":"दोनों रेखाएँ <b>समांतर</b> हैं (ढलान एक जैसी, जगह अलग): वे कभी नहीं काटतीं, इसलिए <b>कोई उत्तर नहीं</b> है।","sw.many":"दोनों समीकरण <b>एक ही रेखा</b> बनाते हैं, इसलिए उस पर हर बिंदु सही है: अनगिनत उत्तर। आपको सच में अलग दूसरी जानकारी चाहिए।","sw.try":"करके देखिए: समीकरण 2 की कोई संख्या बदलिए और देखिए कि दोनों रेखाओं के कटने का बिंदु कैसे खिसकता है।",
  "name":"दो चरों वाले रैखिक समीकरण",
  "fsub":"दो अज्ञात x और y के लिए दो समीकरण चाहिए; हल वह बिंदु है जहाँ दोनों रेखाएँ मिलती हैं",
  "idea":"हर समीकरण एक सरल रेखा है। जो युग्म (x, y) दोनों को सत्य करता है, वह रेखाओं का प्रतिच्छेद बिंदु है।",
  "p.a1":"a₁ (समीकरण 1 में x)","p.b1":"b₁ (समीकरण 1 में y)","p.c1":"c₁ (कुल, समीकरण 1)","p.a2":"a₂ (समीकरण 2 में x)","p.b2":"b₂ (समीकरण 2 में y)","p.c2":"c₂ (कुल, समीकरण 2)",
  "ex.pens":"✏️ पेन और कॉपियाँ","ex.ages":"👩‍👧 माँ और बेटी की आयु","ex.juice":"🧃 दो जूस का मिश्रण","ex.cabs":"🚕 टैक्सी के दो प्लान",
  "pens.xn":"1 पेन का मूल्य","pens.yn":"1 कॉपी का मूल्य","pens.xu":"","pens.yu":"",
  "ages.xn":"माँ की आयु","ages.yn":"बेटी की आयु","ages.xu":"वर्ष","ages.yu":"वर्ष",
  "juice.xn":"जूस A (लीटर)","juice.yn":"जूस B (लीटर)","juice.xu":"L","juice.yu":"L",
  "cabs.xn":"दूरी (km)","cabs.yn":"किराया","cabs.xu":"km","cabs.yu":"",
  "v.sol":"हल",
  "t1":"रेखा (1) और रेखा (2) बिंदु ({x}, {y}) पर मिलती हैं: यही एकमात्र युग्म है जो दोनों समीकरणों को सत्य करता है।",
  "t1.none":"रेखाएँ समांतर हैं (a₁b₂ − a₂b₁ = 0): वे कभी नहीं मिलतीं, इसलिए कोई हल नहीं है।",
  "t1.many":"दोनों समीकरण एक ही रेखा बनाते हैं (संपाती रेखाएँ): उस पर हर बिंदु हल है, यानी अपरिमित रूप से अनेक हल।",
  "t2":"a₁/a₂ = {r1} और b₁/b₂ = {r2} की तुलना कीजिए: अनुपात अलग हों तो एक प्रतिच्छेद बिंदु; बराबर हों तो समांतर या संपाती रेखाएँ।",
  "t3":"समीकरण (1) में जाँचिए: {a} × {x} + {b} × {y} = {c}। विलोपन विधि एक अज्ञात को हटा देती है, फिर एक अज्ञात वाला एक समीकरण बचता है।",
  "t3.no":"किसी एक गुणांक को थोड़ा बदलिए और देखिए कि दोनों रेखाएँ एक बिंदु पर काटने लगती हैं।",
  "t4.pens":"पूछिए: अकेले एक बिल से मूल्यों के कई युग्म बनते हैं। दूसरा बिल दोनों मूल्य कैसे तय कर देता है?",
  "t4.ages":"पूछिए: 5 वर्ष बाद उनकी आयु का योग कितना होगा? नया समीकरण लिखकर फिर हल कीजिए।",
  "t4.juice":"रसोई और दुकानों में दो सांद्रताओं को मिलाकर तीसरी बनाई जाती है; चाही गई सांद्रता दोनों के बीच होनी चाहिए।",
  "t4.cabs":"प्रतिच्छेद बिंदु से पहले कम शुरुआती किराए वाला प्लान सस्ता है; उसके बाद प्रति km कम दर वाला।",
  "c.elim":"विलोपन विधि","c.none":"समांतर: कोई हल नहीं","c.many":"संपाती: अनेक हल","c.neg":"ऋणात्मक: यहाँ संभव नहीं",
  "q1":"बोर्ड पर: (1) {e1} और (2) {e2} को हल कीजिए।",
  "s1.none":"x और y के गुणांक एक ही अनुपात में हैं, पर अचर पद नहीं: रेखाएँ समांतर हैं।",
  "s1.many":"तीनों संख्याएँ एक ही अनुपात में हैं: दोनों समीकरण एक ही रेखा हैं।",
  "a1.none":"कोई हल नहीं (समांतर रेखाएँ)","a1.many":"अपरिमित रूप से अनेक हल (संपाती रेखाएँ)",
  "q2":"{a1} पेन और {b1} कॉपियों का मूल्य {c1} है। {a2} पेन और {b2} कॉपियों का मूल्य {c2} है। एक पेन और एक कॉपी का मूल्य ज्ञात कीजिए।",
  "s2a":"माना एक पेन का मूल्य x और एक कॉपी का y है: (1) {e1}, (2) {e2}",
  "a2":"पेन = {x}, कॉपी = {y}",
  "q3":"एक माँ और उसकी बेटी की आयु का योग {s} वर्ष है। माँ की आयु बेटी की आयु की {k} गुनी है। दोनों की आयु ज्ञात कीजिए।",
  "s3a":"माँ x, बेटी y: x + y = {s} तथा x = {k}y",
  "a3":"माँ {m} वर्ष, बेटी {d} वर्ष",
  "q4":"टैक्सी A शुरू में {f1} और फिर प्रति km {m1} लेती है। टैक्सी B {f2} और प्रति km {m2} लेती है। कितनी दूरी पर दोनों का किराया बराबर होगा, और वह किराया कितना है?",
  "s4a":"किराया A = {f1} + {m1}x, किराया B = {f2} + {m2}x; दोनों को बराबर रखिए",
  "a4":"{d} km, किराया {F}",
  "und.cab":"टैक्सी {n}: {f} + प्रति km {m}",
  "ex.hoop":"🏀 गेंद का पथ और ढलान: रेखा और परवलय",
  "hoop.xn":"x",
  "hoop.yn":"y",
  "hoop.xu":"",
  "hoop.yu":"",
  "v.par":"परवलय",
  "v.line":"रेखा",
  "c.pts":"{n} बिंदु",
  "t1.hoop":"y के दोनों व्यंजक बराबर रखिए: विविक्तकर D = {D} वाला द्विघात समीकरण, इसलिए रेखा परवलय को {n} बिंदु पर मिलती है।",
  "t2.hoop":"D > 0: दो कटान बिंदु; D = 0: रेखा केवल छूती है (स्पर्श रेखा); D < 0: वे नहीं मिलते।",
  "t3.hoop":"ग्राफ़ f(x) = g(x) हल करते हैं: हर मिलन बिंदु का x पढ़िए; मानों की सारणी या पास से देखना (क्रमिक सन्निकटन) अधिक दशमलव देता है।",
  "t5":"प्रतिस्थापन: (1) से y निकालिए: {e}, उसे (2) में रखिए, x = {x} हल कीजिए, फिर y = {y}।",
  "t6":"विलोपन और प्रतिस्थापन एक ही उत्तर देते हैं; जब किसी चर का गुणांक पहले से 1 हो, प्रतिस्थापन सबसे तेज़ है।",
  "q1.hoop":"बोर्ड पर: रेखा y = {g}, वक्र y = {f} से कहाँ मिलती है?",
  "s1.hoop":"रेखा को द्विघात में रखिए और पद मिलाइए",
  "q5":"प्रतिस्थापन से हल कीजिए: {e1} और {e2}।",
  "q6":"रेखा y = {m}x + {k}² − {m}·{k}, y = x² से कहाँ मिलती है? (k = {k}, m = {m})",
  "q7":"एक रेखा और परवलय के कितने उभयनिष्ठ बिंदु हो सकते हैं?",
  "s7a":"प्रतिस्थापन से द्विघात समीकरण मिलता है",
  "s7b":"द्विघात के 0, 1 या 2 वास्तविक मूल होते हैं",
  "a7":"0, 1 या 2 (उदाहरण {n})"
 },
 te:{
   "sw.hoop":"ఒక బంతి వంపు మార్గంలో (పరావలయం) ఎగురుతుంది, ఒక వాలు సరళరేఖ. అవి కలుస్తాయా? ఎక్కడ?","sw.hoopIdea":"రెండు గ్రాఫ్‌లు కలిసే చోట ఒకే x కి వాటి <b>y కూడా ఒకటే</b>. కాబట్టి రెండు నియమాలను సమానం చేయండి: అప్పుడు x లో ఒక వర్గ సమీకరణం వస్తుంది.","sw.disc2":"దాని పరీక్ష సంఖ్య (విచక్షణి) {D}: ఇది సున్నా కంటే ఎక్కువ, కాబట్టి <b>రెండు</b> కలిసే బిందువులు ఉన్నాయి.","sw.disc1":"దాని పరీక్ష సంఖ్య (విచక్షణి) {D}: ఇది సున్నా, కాబట్టి వాలు మార్గాన్ని ఒకే బిందువు వద్ద <b>తాకుతుంది</b> మాత్రమే.","sw.disc0":"దాని పరీక్ష సంఖ్య (విచక్షణి) {D}: ఇది సున్నా కంటే తక్కువ, కాబట్టి అవి <b>ఎప్పుడూ కలవవు</b>.","sw.pts1":"కలిసే బిందువు: {p}.","sw.pts2":"కలిసే బిందువులు: {p}, {q}.","sw.hoopTry":"ప్రయత్నించండి: రేఖ స్లైడర్‌లను మార్చి, ఖండన బిందువుల సంఖ్య 2 నుంచి 1 కి, తర్వాత 0 కి మారడం చూడండి.","sw.facts.pens":"రెండు దుకాణం బిల్లులు: <b>{e1}</b>, <b>{e2}</b>; ఇక్కడ x = {xn}, y = {yn}. (x ముందు ఉన్న సంఖ్య అంటే అన్ని రెట్లు x.)","sw.facts.ages":"వయస్సుల గురించి రెండు విషయాలు: <b>{e1}</b>, <b>{e2}</b>; ఇక్కడ x = {xn}, y = {yn}. (x ముందు ఉన్న సంఖ్య అంటే అన్ని రెట్లు x.)","sw.facts.juice":"జ్యూస్ మిశ్రమం గురించి రెండు విషయాలు: <b>{e1}</b>, <b>{e2}</b>; ఇక్కడ x = {xn}, y = {yn}. (x ముందు ఉన్న సంఖ్య అంటే అన్ని రెట్లు x.)","sw.facts.cabs":"రెండు టాక్సీ ప్లాన్‌లు: <b>{e1}</b>, <b>{e2}</b>; ఇక్కడ x = {xn}, y = {yn}. (x ముందు ఉన్న సంఖ్య అంటే అన్ని రెట్లు x.)","sw.idea":"<b>రెండు తెలియని విలువలు</b> ఉంటే <b>రెండు విషయాలు</b> కావాలి. ప్రతి సమీకరణం ఒక సరళరేఖను గీస్తుంది; రెండు రేఖలు <b>ఖండించుకునే</b> బిందువే సమాధానం.","sw.solve":"x భాగాలు సమానమయ్యేలా సమీకరణాలను గుణించి, తర్వాత తీసివేయండి: x పోతుంది, y = <b>{y}</b>. దీన్ని మొదటి సమీకరణంలో పెట్టండి: x = <b>{x}</b>.","sw.check":"సరిచూడండి: {a} × {x} + {b} × {y} {e} {c}. ✓","sw.neg":"కానీ ఈ కథలో <b>రుణ</b> సమాధానం అసాధ్యం: సంఖ్యలను మార్చండి.","sw.ans.pens":"కాబట్టి 1 పెన్ను ధర {x}, 1 నోట్‌బుక్ ధర {y}.","sw.ans.ages":"కాబట్టి తల్లి వయస్సు {x} సంవత్సరాలు, కూతురి వయస్సు {y} సంవత్సరాలు.","sw.ans.juice":"కాబట్టి జ్యూస్ A ను {x} L, జ్యూస్ B ను {y} L కలపండి.","sw.ans.cabs":"{x} km వద్ద రెండు టాక్సీలూ {y} తీసుకుంటాయి: చిన్న ప్రయాణాలకు తక్కువ మొదటి ఛార్జీ ఉన్నది లాభం, పెద్ద ప్రయాణాలకు km కి తక్కువ రేటు ఉన్నది లాభం.","sw.none":"రెండు రేఖలు <b>సమాంతరం</b> (ఒకే వాలు, వేరే చోటు): అవి ఎప్పుడూ ఖండించుకోవు, కాబట్టి <b>సమాధానం లేదు</b>.","sw.many":"రెండు సమీకరణాలూ <b>ఒకే రేఖను</b> గీస్తాయి, కాబట్టి దానిపై ప్రతి బిందువూ సరిపోతుంది: అంతులేని సమాధానాలు. నిజంగా వేరైన రెండో విషయం కావాలి.","sw.try":"ప్రయత్నించండి: సమీకరణం 2 లో ఒక సంఖ్యను మార్చి, రెండు రేఖలు ఖండించుకునే చోటు ఎలా కదులుతుందో చూడండి.",
  "name":"రెండు చరరాశులలో రేఖీయ సమీకరణాలు",
  "fsub":"x, y అనే రెండు తెలియని విలువలకు రెండు సమీకరణాలు కావాలి; రెండు రేఖలు కలిసే బిందువే సాధన",
  "idea":"ప్రతి సమీకరణం ఒక సరళరేఖ. రెండింటినీ సత్యం చేసే జత (x, y) రేఖల ఖండన బిందువు.",
  "p.a1":"a₁ (సమీకరణం 1 లో x)","p.b1":"b₁ (సమీకరణం 1 లో y)","p.c1":"c₁ (మొత్తం, సమీకరణం 1)","p.a2":"a₂ (సమీకరణం 2 లో x)","p.b2":"b₂ (సమీకరణం 2 లో y)","p.c2":"c₂ (మొత్తం, సమీకరణం 2)",
  "ex.pens":"✏️ పెన్నులు, నోట్‌బుక్‌లు","ex.ages":"👩‍👧 తల్లి, కూతురి వయస్సులు","ex.juice":"🧃 రెండు జ్యూస్‌ల మిశ్రమం","ex.cabs":"🚕 రెండు టాక్సీ ప్లాన్‌లు",
  "pens.xn":"1 పెన్ను ధర","pens.yn":"1 నోట్‌బుక్ ధర","pens.xu":"","pens.yu":"",
  "ages.xn":"తల్లి వయస్సు","ages.yn":"కూతురి వయస్సు","ages.xu":"సంవత్సరాలు","ages.yu":"సంవత్సరాలు",
  "juice.xn":"జ్యూస్ A (లీటర్లు)","juice.yn":"జ్యూస్ B (లీటర్లు)","juice.xu":"L","juice.yu":"L",
  "cabs.xn":"దూరం (km)","cabs.yn":"ఛార్జీ","cabs.xu":"km","cabs.yu":"",
  "v.sol":"సాధన",
  "t1":"రేఖ (1), రేఖ (2) బిందువు ({x}, {y}) వద్ద కలుస్తాయి: రెండు సమీకరణాలనూ సత్యం చేసే ఏకైక జత ఇదే.",
  "t1.none":"రేఖలు సమాంతరం (a₁b₂ − a₂b₁ = 0): అవి ఎప్పుడూ కలవవు, కాబట్టి సాధన లేదు.",
  "t1.many":"రెండు సమీకరణాలూ ఒకే రేఖను ఇస్తాయి (ఏకీభవించే రేఖలు): దానిపై ప్రతి బిందువూ సాధనే, అంటే అనంతమైన సాధనలు.",
  "t2":"a₁/a₂ = {r1}, b₁/b₂ = {r2} లను పోల్చండి: నిష్పత్తులు వేరైతే ఒకే ఖండన బిందువు; సమానమైతే సమాంతర లేదా ఏకీభవించే రేఖలు.",
  "t3":"సమీకరణం (1) లో సరిచూడండి: {a} × {x} + {b} × {y} = {c}. చరరాశి తొలగింపు పద్ధతి ఒక తెలియని విలువను తొలగిస్తుంది, ఒకే చరరాశి ఉన్న సమీకరణం మిగులుతుంది.",
  "t3.no":"ఒక గుణకాన్ని కొంచెం మార్చి, రెండు రేఖలు ఒక బిందువు వద్ద ఖండించుకోవడం గమనించండి.",
  "t4.pens":"అడగండి: ఒక్క బిల్లుకే చాలా ధరల జతలు సరిపోతాయి. రెండో బిల్లు రెండు ధరలనూ ఎలా నిర్ణయిస్తుంది?",
  "t4.ages":"అడగండి: 5 సంవత్సరాల తర్వాత వారి వయస్సుల మొత్తం ఎంత? కొత్త సమీకరణం రాసి మళ్లీ సాధించండి.",
  "t4.juice":"వంటగదుల్లో, దుకాణాల్లో రెండు గాఢతలను కలిపి మూడోది తయారుచేస్తారు; కావలసిన గాఢత ఆ రెండింటి మధ్యే ఉండాలి.",
  "t4.cabs":"ఖండన బిందువుకు ముందు తక్కువ ప్రారంభ ఛార్జీ ఉన్న ప్లాన్ చౌక; తర్వాత ప్రతి km కు తక్కువ రేటు ఉన్నది.",
  "c.elim":"తొలగింపు పద్ధతి","c.none":"సమాంతరం: సాధన లేదు","c.many":"ఒకే రేఖ: అనంత సాధనలు","c.neg":"రుణాత్మకం: ఇక్కడ అసాధ్యం",
  "q1":"బోర్డుపై: (1) {e1}, (2) {e2} లను సాధించండి.",
  "s1.none":"x, y గుణకాలు ఒకే నిష్పత్తిలో ఉన్నాయి కానీ స్థిరపదాలు కావు: రేఖలు సమాంతరం.",
  "s1.many":"మూడు సంఖ్యలూ ఒకే నిష్పత్తిలో ఉన్నాయి: రెండు సమీకరణాలూ ఒకే రేఖ.",
  "a1.none":"సాధన లేదు (సమాంతర రేఖలు)","a1.many":"అనంతమైన సాధనలు (ఒకే రేఖ)",
  "q2":"{a1} పెన్నులు, {b1} నోట్‌బుక్‌ల ధర {c1}. {a2} పెన్నులు, {b2} నోట్‌బుక్‌ల ధర {c2}. ఒక పెన్ను, ఒక నోట్‌బుక్ ధర కనుగొనండి.",
  "s2a":"ఒక పెన్ను ధర x, ఒక నోట్‌బుక్ ధర y అనుకుందాం: (1) {e1}, (2) {e2}",
  "a2":"పెన్ను = {x}, నోట్‌బుక్ = {y}",
  "q3":"ఒక తల్లి, ఆమె కూతురి వయస్సుల మొత్తం {s} సంవత్సరాలు. తల్లి వయస్సు కూతురి వయస్సుకు {k} రెట్లు. ఇద్దరి వయస్సులు కనుగొనండి.",
  "s3a":"తల్లి x, కూతురు y: x + y = {s}, x = {k}y",
  "a3":"తల్లి {m} సంవత్సరాలు, కూతురు {d} సంవత్సరాలు",
  "q4":"టాక్సీ A మొదట {f1}, తర్వాత ప్రతి km కు {m1} తీసుకుంటుంది. టాక్సీ B {f2}, ప్రతి km కు {m2} తీసుకుంటుంది. ఎంత దూరానికి రెండింటి ఛార్జీ సమానం, ఆ ఛార్జీ ఎంత?",
  "s4a":"ఛార్జీ A = {f1} + {m1}x, ఛార్జీ B = {f2} + {m2}x; రెండింటినీ సమానం చేయండి",
  "a4":"{d} km, ఛార్జీ {F}",
  "und.cab":"టాక్సీ {n}: {f} + ప్రతి km కు {m}",
  "ex.hoop":"🏀 బంతి మార్గం, వాలు: సరళరేఖ, పరావలయం",
  "hoop.xn":"x",
  "hoop.yn":"y",
  "hoop.xu":"",
  "hoop.yu":"",
  "v.par":"పరావలయం",
  "v.line":"సరళరేఖ",
  "c.pts":"{n} బిందువులు",
  "t1.hoop":"y యొక్క రెండు సమాసాలను సమానం చేయండి: విచక్షణి D = {D} గల వర్గ సమీకరణం, కాబట్టి రేఖ పరావలయాన్ని {n} బిందువుల వద్ద కలుస్తుంది.",
  "t2.hoop":"D > 0: రెండు ఖండన బిందువులు; D = 0: రేఖ తాకుతుంది మాత్రమే (స్పర్శరేఖ); D < 0: కలవవు.",
  "t3.hoop":"గ్రాఫ్‌లు f(x) = g(x) ను సాధిస్తాయి: ప్రతి కలిసే బిందువు x చదవండి; విలువల పట్టిక లేదా దగ్గరగా చూడటం (క్రమ ఉజ్జాయింపు) ఎక్కువ దశాంశాలు ఇస్తుంది.",
  "t5":"ప్రతిక్షేపణ: (1) నుండి y ని వేరు చేయండి: {e}, దానిని (2) లో ఉంచి x = {x} సాధించి, తర్వాత y = {y}.",
  "t6":"చరరాశి తొలగింపు, ప్రతిక్షేపణ ఒకే జవాబు ఇస్తాయి; ఒక చరరాశి గుణకం ఇప్పటికే 1 అయితే ప్రతిక్షేపణ వేగం.",
  "q1.hoop":"బోర్డుపై: రేఖ y = {g}, y = {f} ను ఎక్కడ కలుస్తుంది?",
  "s1.hoop":"రేఖను వర్గ సమీకరణంలో ఉంచి పదాలను కలపండి",
  "q5":"ప్రతిక్షేపణతో సాధించండి: {e1}, {e2}.",
  "q6":"రేఖ y = {m}x + {k}² − {m}·{k}, y = x² ను ఎక్కడ కలుస్తుంది? (k = {k}, m = {m})",
  "q7":"ఒక రేఖ, పరావలయానికి ఎన్ని ఉమ్మడి బిందువులు ఉండవచ్చు?",
  "s7a":"ప్రతిక్షేపిస్తే వర్గ సమీకరణం వస్తుంది",
  "s7b":"వర్గ సమీకరణానికి 0, 1 లేదా 2 వాస్తవ మూలాలు",
  "a7":"0, 1 లేదా 2 (ఉదా. {n})"
 },
 ta:{
   "sw.hoop":"ஒரு பந்து வளைந்த பாதையில் (பரவளையம்) பறக்கிறது, ஒரு சாய்தளம் நேர்கோடு. அவை சந்திக்குமா? எங்கே?","sw.hoopIdea":"இரண்டு வரைபடங்கள் சந்திக்கும் இடத்தில் ஒரே x க்கு அவற்றின் <b>y உம் ஒன்றே</b>. எனவே இரண்டு விதிகளையும் சமப்படுத்துங்கள்: x இல் ஓர் இருபடிச் சமன்பாடு கிடைக்கும்.","sw.disc2":"அதன் சோதனை எண் (தன்மைகாட்டி) {D}: இது பூஜ்ஜியத்தை விட அதிகம், எனவே சந்திக்கும் புள்ளிகள் <b>இரண்டு</b>.","sw.disc1":"அதன் சோதனை எண் (தன்மைகாட்டி) {D}: இது பூஜ்ஜியம், எனவே சாய்தளம் பாதையை ஒரே புள்ளியில் <b>தொடுகிறது</b> மட்டும்.","sw.disc0":"அதன் சோதனை எண் (தன்மைகாட்டி) {D}: இது பூஜ்ஜியத்தை விடக் குறைவு, எனவே அவை <b>ஒருபோதும் சந்திக்காது</b>.","sw.pts1":"சந்திக்கும் புள்ளி: {p}.","sw.pts2":"சந்திக்கும் புள்ளிகள்: {p}, {q}.","sw.hoopTry":"முயன்று பாருங்கள்: கோட்டின் நகர்த்திகளை மாற்றி, வெட்டுப்புள்ளிகளின் எண்ணிக்கை 2 இலிருந்து 1, பிறகு 0 ஆக மாறுவதைப் பாருங்கள்.","sw.facts.pens":"இரண்டு கடை ரசீதுகள்: <b>{e1}</b>, <b>{e2}</b>; இங்கே x = {xn}, y = {yn}. (x க்கு முன் உள்ள எண் என்றால் அத்தனை மடங்கு x.)","sw.facts.ages":"வயதுகள் பற்றி இரண்டு தகவல்கள்: <b>{e1}</b>, <b>{e2}</b>; இங்கே x = {xn}, y = {yn}. (x க்கு முன் உள்ள எண் என்றால் அத்தனை மடங்கு x.)","sw.facts.juice":"பழச்சாறு கலவை பற்றி இரண்டு தகவல்கள்: <b>{e1}</b>, <b>{e2}</b>; இங்கே x = {xn}, y = {yn}. (x க்கு முன் உள்ள எண் என்றால் அத்தனை மடங்கு x.)","sw.facts.cabs":"இரண்டு டாக்ஸி திட்டங்கள்: <b>{e1}</b>, <b>{e2}</b>; இங்கே x = {xn}, y = {yn}. (x க்கு முன் உள்ள எண் என்றால் அத்தனை மடங்கு x.)","sw.idea":"<b>இரண்டு தெரியாத மதிப்புகள்</b> இருந்தால் <b>இரண்டு தகவல்கள்</b> தேவை. ஒவ்வொரு சமன்பாடும் ஒரு நேர்கோட்டை வரைகிறது; இரண்டு கோடுகளும் <b>வெட்டும்</b> புள்ளியே விடை.","sw.solve":"x பகுதிகள் சமமாகும்படி சமன்பாடுகளைப் பெருக்கி, பிறகு கழியுங்கள்: x மறைகிறது, y = <b>{y}</b>. அதை முதல் சமன்பாட்டில் பிரதியிடுங்கள்: x = <b>{x}</b>.","sw.check":"சரிபார்ப்பு: {a} × {x} + {b} × {y} {e} {c}. ✓","sw.neg":"ஆனால் இந்தக் கதையில் <b>குறை</b> விடை இயலாது: எண்களை மாற்றுங்கள்.","sw.ans.pens":"எனவே 1 பேனாவின் விலை {x}, 1 நோட்டுப்புத்தகத்தின் விலை {y}.","sw.ans.ages":"எனவே தாயின் வயது {x} ஆண்டுகள், மகளின் வயது {y} ஆண்டுகள்.","sw.ans.juice":"எனவே பழச்சாறு A இல் {x} L ஐப் பழச்சாறு B இல் {y} L உடன் கலக்குங்கள்.","sw.ans.cabs":"{x} km இல் இரண்டு டாக்ஸிகளும் {y} வசூலிக்கின்றன: குறுகிய பயணங்களுக்குக் குறைந்த தொடக்கக் கட்டணம் உள்ளது நல்லது, நீண்ட பயணங்களுக்கு km க்குக் குறைந்த விலை உள்ளது நல்லது.","sw.none":"இரண்டு கோடுகளும் <b>இணை</b> (ஒரே சாய்வு, வேறு இடம்): அவை ஒருபோதும் வெட்டாது, எனவே <b>விடை இல்லை</b>.","sw.many":"இரண்டு சமன்பாடுகளும் <b>ஒரே கோட்டை</b> வரைகின்றன, எனவே அதிலுள்ள ஒவ்வொரு புள்ளியும் பொருந்தும்: முடிவில்லாத விடைகள். உண்மையிலேயே வேறுபட்ட இரண்டாவது தகவல் தேவை.","sw.try":"முயன்று பாருங்கள்: சமன்பாடு 2 இல் ஓர் எண்ணை மாற்றி, இரண்டு கோடுகளும் வெட்டும் இடம் நகர்வதைப் பாருங்கள்.",
  "name":"இரு மாறிகளில் அமைந்த நேரியச் சமன்பாடுகள்",
  "fsub":"x, y என்ற இரண்டு தெரியாத மதிப்புகளுக்கு இரண்டு சமன்பாடுகள் தேவை; இரு கோடுகள் சந்திக்கும் புள்ளியே தீர்வு",
  "idea":"ஒவ்வொரு சமன்பாடும் ஒரு நேர்க்கோடு. இரண்டையும் உண்மையாக்கும் சோடி (x, y) கோடுகள் வெட்டும் புள்ளி.",
  "p.a1":"a₁ (சமன்பாடு 1 இல் x)","p.b1":"b₁ (சமன்பாடு 1 இல் y)","p.c1":"c₁ (மொத்தம், சமன்பாடு 1)","p.a2":"a₂ (சமன்பாடு 2 இல் x)","p.b2":"b₂ (சமன்பாடு 2 இல் y)","p.c2":"c₂ (மொத்தம், சமன்பாடு 2)",
  "ex.pens":"✏️ பேனாக்களும் நோட்டுப்புத்தகங்களும்","ex.ages":"👩‍👧 தாய், மகள் வயது","ex.juice":"🧃 இரண்டு பழச்சாறு கலவை","ex.cabs":"🚕 இரண்டு டாக்ஸி திட்டங்கள்",
  "pens.xn":"1 பேனாவின் விலை","pens.yn":"1 நோட்டுப்புத்தகத்தின் விலை","pens.xu":"","pens.yu":"",
  "ages.xn":"தாயின் வயது","ages.yn":"மகளின் வயது","ages.xu":"ஆண்டுகள்","ages.yu":"ஆண்டுகள்",
  "juice.xn":"பழச்சாறு A (லிட்டர்)","juice.yn":"பழச்சாறு B (லிட்டர்)","juice.xu":"L","juice.yu":"L",
  "cabs.xn":"தொலைவு (km)","cabs.yn":"கட்டணம்","cabs.xu":"km","cabs.yu":"",
  "v.sol":"தீர்வு",
  "t1":"கோடு (1), கோடு (2) புள்ளி ({x}, {y}) இல் சந்திக்கின்றன: இரண்டு சமன்பாடுகளையும் உண்மையாக்கும் ஒரே சோடி இதுதான்.",
  "t1.none":"கோடுகள் இணையானவை (a₁b₂ − a₂b₁ = 0): அவை ஒருபோதும் சந்திக்காது, எனவே தீர்வு இல்லை.",
  "t1.many":"இரண்டு சமன்பாடுகளும் ஒரே கோட்டைத் தருகின்றன (ஒன்றின் மேல் ஒன்று பொருந்தும் கோடுகள்): அதன் ஒவ்வொரு புள்ளியும் தீர்வு, அதாவது எண்ணற்ற தீர்வுகள்.",
  "t2":"a₁/a₂ = {r1}, b₁/b₂ = {r2} ஐ ஒப்பிடுங்கள்: விகிதங்கள் வேறுபட்டால் ஒரே வெட்டும் புள்ளி; சமமானால் இணைகோடுகள் அல்லது ஒரே கோடு.",
  "t3":"சமன்பாடு (1) இல் சரிபாருங்கள்: {a} × {x} + {b} × {y} = {c}. நீக்கல் முறை ஒரு மாறியை நீக்குகிறது, ஒரு மாறி மட்டும் உள்ள சமன்பாடு மிஞ்சுகிறது.",
  "t3.no":"ஒரு கெழுவைச் சற்று மாற்றி, இரு கோடுகளும் ஒரு புள்ளியில் வெட்டத் தொடங்குவதைப் பாருங்கள்.",
  "t4.pens":"கேளுங்கள்: ஒரு பில் மட்டும் இருந்தால் பல விலைச் சோடிகள் பொருந்தும். இரண்டாவது பில் இரண்டு விலைகளையும் எப்படி உறுதிசெய்கிறது?",
  "t4.ages":"கேளுங்கள்: 5 ஆண்டுகளுக்குப் பிறகு அவர்களின் வயதுகளின் கூடுதல் என்ன? புதிய சமன்பாட்டை எழுதி மீண்டும் தீர்க்கவும்.",
  "t4.juice":"சமையலறைகளிலும் கடைகளிலும் இரண்டு செறிவுகளைக் கலந்து மூன்றாவது செறிவு பெறப்படுகிறது; தேவையான செறிவு அந்த இரண்டுக்கும் இடையில் இருக்க வேண்டும்.",
  "t4.cabs":"வெட்டும் புள்ளிக்கு முன் குறைந்த தொடக்கக் கட்டணத் திட்டம் மலிவு; அதன் பின் ஒவ்வொரு km க்கும் குறைந்த வீதம் உள்ளது மலிவு.",
  "c.elim":"நீக்கல் முறை","c.none":"இணைகோடுகள்: தீர்வு இல்லை","c.many":"ஒரே கோடு: எண்ணற்ற தீர்வுகள்","c.neg":"குறை எண்: இங்கு இயலாது",
  "q1":"பலகையில்: (1) {e1}, (2) {e2} ஐத் தீர்க்கவும்.",
  "s1.none":"x, y கெழுக்கள் ஒரே விகிதத்தில் உள்ளன, ஆனால் மாறிலிகள் இல்லை: கோடுகள் இணையானவை.",
  "s1.many":"மூன்று எண்களும் ஒரே விகிதத்தில் உள்ளன: இரண்டு சமன்பாடுகளும் ஒரே கோடு.",
  "a1.none":"தீர்வு இல்லை (இணைகோடுகள்)","a1.many":"எண்ணற்ற தீர்வுகள் (ஒரே கோடு)",
  "q2":"{a1} பேனாக்கள், {b1} நோட்டுப்புத்தகங்களின் விலை {c1}. {a2} பேனாக்கள், {b2} நோட்டுப்புத்தகங்களின் விலை {c2}. ஒரு பேனா, ஒரு நோட்டுப்புத்தகத்தின் விலையைக் காண்க.",
  "s2a":"ஒரு பேனாவின் விலை x, ஒரு நோட்டுப்புத்தகத்தின் விலை y என்க: (1) {e1}, (2) {e2}",
  "a2":"பேனா = {x}, நோட்டுப்புத்தகம் = {y}",
  "q3":"ஒரு தாய், அவரது மகள் ஆகியோரின் வயதுகளின் கூடுதல் {s} ஆண்டுகள். தாயின் வயது மகளின் வயதைப் போல {k} மடங்கு. இருவரின் வயதையும் காண்க.",
  "s3a":"தாய் x, மகள் y: x + y = {s}, x = {k}y",
  "a3":"தாய் {m} ஆண்டுகள், மகள் {d} ஆண்டுகள்",
  "q4":"டாக்ஸி A தொடக்கத்தில் {f1}, பிறகு ஒவ்வொரு km க்கும் {m1} வசூலிக்கிறது. டாக்ஸி B {f2}, ஒவ்வொரு km க்கும் {m2} வசூலிக்கிறது. எந்தத் தொலைவில் இரண்டின் கட்டணமும் சமம், அந்தக் கட்டணம் என்ன?",
  "s4a":"கட்டணம் A = {f1} + {m1}x, கட்டணம் B = {f2} + {m2}x; இரண்டையும் சமமாக்குக",
  "a4":"{d} km, கட்டணம் {F}",
  "und.cab":"டாக்ஸி {n}: {f} + ஒவ்வொரு km க்கும் {m}",
  "ex.hoop":"🏀 பந்தின் பாதையும் சாய்தளமும்: நேர்கோடும் பரவளையமும்",
  "hoop.xn":"x",
  "hoop.yn":"y",
  "hoop.xu":"",
  "hoop.yu":"",
  "v.par":"பரவளையம்",
  "v.line":"நேர்கோடு",
  "c.pts":"{n} புள்ளிகள்",
  "t1.hoop":"y இன் இரண்டு கோவைகளையும் சமப்படுத்துக: தன்மைகாட்டி D = {D} உள்ள இருபடிச் சமன்பாடு, எனவே கோடு பரவளையத்தை {n} புள்ளிகளில் சந்திக்கும்.",
  "t2.hoop":"D > 0: இரண்டு வெட்டுப்புள்ளிகள்; D = 0: கோடு தொடும் மட்டும் (தொடுகோடு); D < 0: சந்திக்காது.",
  "t3.hoop":"வரைபடங்கள் f(x) = g(x) ஐத் தீர்க்கும்: ஒவ்வொரு சந்திப்புப் புள்ளியின் x ஐப் படிக்க; மதிப்பு அட்டவணை அல்லது அருகே பெரிதாக்கல் (தொடர் தோராயம்) மேலும் தசமங்களைத் தரும்.",
  "t5":"பிரதியிடல்: (1) இலிருந்து y ஐத் தனிமைப்படுத்துக: {e}, அதை (2) இல் இட்டு x = {x} காண்க, பிறகு y = {y}.",
  "t6":"நீக்கல் முறையும் பிரதியிடல் முறையும் ஒரே விடை தரும்; ஒரு மாறியின் கெழு ஏற்கெனவே 1 எனில் பிரதியிடல் விரைவு.",
  "q1.hoop":"பலகையில்: கோடு y = {g}, y = {f} ஐ எங்கே சந்திக்கும்?",
  "s1.hoop":"கோட்டை இருபடியில் இட்டு உறுப்புகளைச் சேர்க்க",
  "q5":"பிரதியிடல் முறையில் தீர்க்க: {e1}, {e2}.",
  "q6":"கோடு y = {m}x + {k}² − {m}·{k}, y = x² ஐ எங்கே சந்திக்கும்? (k = {k}, m = {m})",
  "q7":"ஒரு கோடும் பரவளையமும் எத்தனை பொதுப் புள்ளிகளைக் கொண்டிருக்கலாம்?",
  "s7a":"பிரதியிட்டால் இருபடிச் சமன்பாடு வரும்",
  "s7b":"இருபடிக்கு 0, 1 அல்லது 2 மெய் மூலங்கள்",
  "a7":"0, 1 அல்லது 2 (எ.கா. {n})"
 },
 kn:{
   "sw.hoop":"ಒಂದು ಚೆಂಡು ಬಾಗಿದ ಪಥದಲ್ಲಿ (ಪರವಲಯ) ಹಾರುತ್ತದೆ, ಒಂದು ಇಳಿಜಾರು ನೇರ ರೇಖೆ. ಅವು ಸಂಧಿಸುತ್ತವೆಯೇ? ಎಲ್ಲಿ?","sw.hoopIdea":"ಎರಡು ಗ್ರಾಫ್‌ಗಳು ಸಂಧಿಸುವಲ್ಲಿ ಒಂದೇ x ಗೆ ಅವುಗಳ <b>y ಕೂಡ ಒಂದೇ</b>. ಆದ್ದರಿಂದ ಎರಡು ನಿಯಮಗಳನ್ನು ಸಮಮಾಡಿ: ಆಗ x ನಲ್ಲಿ ಒಂದು ವರ್ಗ ಸಮೀಕರಣ ಸಿಗುತ್ತದೆ.","sw.disc2":"ಅದರ ಪರೀಕ್ಷಾ ಸಂಖ್ಯೆ (ಶೋಧಕ) {D}: ಇದು ಸೊನ್ನೆಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಸಂಧಿಸುವ ಬಿಂದುಗಳು <b>ಎರಡು</b>.","sw.disc1":"ಅದರ ಪರೀಕ್ಷಾ ಸಂಖ್ಯೆ (ಶೋಧಕ) {D}: ಇದು ಸೊನ್ನೆ, ಆದ್ದರಿಂದ ಇಳಿಜಾರು ಪಥವನ್ನು ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ <b>ಮುಟ್ಟುತ್ತದೆ</b> ಮಾತ್ರ.","sw.disc0":"ಅದರ ಪರೀಕ್ಷಾ ಸಂಖ್ಯೆ (ಶೋಧಕ) {D}: ಇದು ಸೊನ್ನೆಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅವು <b>ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ</b>.","sw.pts1":"ಸಂಧಿಸುವ ಬಿಂದು: {p}.","sw.pts2":"ಸಂಧಿಸುವ ಬಿಂದುಗಳು: {p}, {q}.","sw.hoopTry":"ಪ್ರಯತ್ನಿಸಿ: ರೇಖೆಯ ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಬದಲಿಸಿ, ಛೇದನ ಬಿಂದುಗಳ ಸಂಖ್ಯೆ 2 ರಿಂದ 1, ನಂತರ 0 ಆಗುವುದನ್ನು ನೋಡಿ.","sw.facts.pens":"ಅಂಗಡಿಯ ಎರಡು ಬಿಲ್‌ಗಳು: <b>{e1}</b>, <b>{e2}</b>; ಇಲ್ಲಿ x = {xn}, y = {yn}. (x ಮುಂದಿನ ಸಂಖ್ಯೆ ಎಂದರೆ ಅಷ್ಟು ಪಟ್ಟು x.)","sw.facts.ages":"ವಯಸ್ಸುಗಳ ಬಗ್ಗೆ ಎರಡು ಮಾಹಿತಿಗಳು: <b>{e1}</b>, <b>{e2}</b>; ಇಲ್ಲಿ x = {xn}, y = {yn}. (x ಮುಂದಿನ ಸಂಖ್ಯೆ ಎಂದರೆ ಅಷ್ಟು ಪಟ್ಟು x.)","sw.facts.juice":"ಜ್ಯೂಸ್ ಮಿಶ್ರಣದ ಬಗ್ಗೆ ಎರಡು ಮಾಹಿತಿಗಳು: <b>{e1}</b>, <b>{e2}</b>; ಇಲ್ಲಿ x = {xn}, y = {yn}. (x ಮುಂದಿನ ಸಂಖ್ಯೆ ಎಂದರೆ ಅಷ್ಟು ಪಟ್ಟು x.)","sw.facts.cabs":"ಎರಡು ಟ್ಯಾಕ್ಸಿ ಯೋಜನೆಗಳು: <b>{e1}</b>, <b>{e2}</b>; ಇಲ್ಲಿ x = {xn}, y = {yn}. (x ಮುಂದಿನ ಸಂಖ್ಯೆ ಎಂದರೆ ಅಷ್ಟು ಪಟ್ಟು x.)","sw.idea":"<b>ಎರಡು ಗೊತ್ತಿಲ್ಲದ ಸಂಖ್ಯೆಗಳು</b> ಇದ್ದರೆ <b>ಎರಡು ಮಾಹಿತಿಗಳು</b> ಬೇಕು. ಪ್ರತಿ ಸಮೀಕರಣ ಒಂದು ನೇರ ರೇಖೆ ಎಳೆಯುತ್ತದೆ; ಎರಡು ರೇಖೆಗಳು <b>ಛೇದಿಸುವ</b> ಬಿಂದುವೇ ಉತ್ತರ.","sw.solve":"x ಭಾಗಗಳು ಸಮವಾಗುವಂತೆ ಸಮೀಕರಣಗಳನ್ನು ಗುಣಿಸಿ, ನಂತರ ಕಳೆಯಿರಿ: x ಹೋಗುತ್ತದೆ, y = <b>{y}</b>. ಅದನ್ನು ಮೊದಲ ಸಮೀಕರಣದಲ್ಲಿ ಇಡಿ: x = <b>{x}</b>.","sw.check":"ಪರಿಶೀಲನೆ: {a} × {x} + {b} × {y} {e} {c}. ✓","sw.neg":"ಆದರೆ ಈ ಕತೆಯಲ್ಲಿ <b>ಋಣ</b> ಉತ್ತರ ಅಸಾಧ್ಯ: ಸಂಖ್ಯೆಗಳನ್ನು ಬದಲಿಸಿ.","sw.ans.pens":"ಆದ್ದರಿಂದ 1 ಪೆನ್ನಿನ ಬೆಲೆ {x}, 1 ನೋಟ್‌ಬುಕ್‌ನ ಬೆಲೆ {y}.","sw.ans.ages":"ಆದ್ದರಿಂದ ತಾಯಿಯ ವಯಸ್ಸು {x} ವರ್ಷ, ಮಗಳ ವಯಸ್ಸು {y} ವರ್ಷ.","sw.ans.juice":"ಆದ್ದರಿಂದ ಜ್ಯೂಸ್ A ಯ {x} L ಅನ್ನು ಜ್ಯೂಸ್ B ಯ {y} L ಜೊತೆ ಬೆರೆಸಿ.","sw.ans.cabs":"{x} km ನಲ್ಲಿ ಎರಡೂ ಟ್ಯಾಕ್ಸಿಗಳು {y} ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ: ಚಿಕ್ಕ ಪ್ರಯಾಣಕ್ಕೆ ಕಡಿಮೆ ಆರಂಭಿಕ ದರದ್ದು ಲಾಭ, ದೀರ್ಘ ಪ್ರಯಾಣಕ್ಕೆ ಪ್ರತಿ km ಗೆ ಕಡಿಮೆ ದರದ್ದು ಲಾಭ.","sw.none":"ಎರಡು ರೇಖೆಗಳು <b>ಸಮಾಂತರ</b> (ಒಂದೇ ಇಳಿಜಾರು, ಬೇರೆ ಸ್ಥಳ): ಅವು ಎಂದೂ ಛೇದಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ <b>ಉತ್ತರವಿಲ್ಲ</b>.","sw.many":"ಎರಡೂ ಸಮೀಕರಣಗಳು <b>ಒಂದೇ ರೇಖೆಯನ್ನು</b> ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದರ ಮೇಲಿನ ಪ್ರತಿ ಬಿಂದುವೂ ಸರಿ: ಅಂತ್ಯವಿಲ್ಲದ ಉತ್ತರಗಳು. ನಿಜವಾಗಿಯೂ ಬೇರೆಯಾದ ಎರಡನೇ ಮಾಹಿತಿ ಬೇಕು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮೀಕರಣ 2 ರಲ್ಲಿ ಒಂದು ಸಂಖ್ಯೆ ಬದಲಿಸಿ, ಎರಡು ರೇಖೆಗಳು ಛೇದಿಸುವ ಸ್ಥಳ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಎರಡು ಚರಾಕ್ಷರಗಳುಳ್ಳ ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳು",
  "fsub":"x, y ಎಂಬ ಎರಡು ಅಜ್ಞಾತಗಳಿಗೆ ಎರಡು ಸಮೀಕರಣಗಳು ಬೇಕು; ಎರಡು ರೇಖೆಗಳು ಸಂಧಿಸುವ ಬಿಂದುವೇ ಪರಿಹಾರ",
  "idea":"ಪ್ರತಿ ಸಮೀಕರಣವೂ ಒಂದು ಸರಳರೇಖೆ. ಎರಡನ್ನೂ ಸತ್ಯವಾಗಿಸುವ ಜೋಡಿ (x, y) ರೇಖೆಗಳ ಛೇದಕ ಬಿಂದು.",
  "p.a1":"a₁ (ಸಮೀಕರಣ 1 ರಲ್ಲಿ x)","p.b1":"b₁ (ಸಮೀಕರಣ 1 ರಲ್ಲಿ y)","p.c1":"c₁ (ಒಟ್ಟು, ಸಮೀಕರಣ 1)","p.a2":"a₂ (ಸಮೀಕರಣ 2 ರಲ್ಲಿ x)","p.b2":"b₂ (ಸಮೀಕರಣ 2 ರಲ್ಲಿ y)","p.c2":"c₂ (ಒಟ್ಟು, ಸಮೀಕರಣ 2)",
  "ex.pens":"✏️ ಪೆನ್ನುಗಳು ಮತ್ತು ನೋಟ್‌ಬುಕ್‌ಗಳು","ex.ages":"👩‍👧 ತಾಯಿ ಮತ್ತು ಮಗಳ ವಯಸ್ಸು","ex.juice":"🧃 ಎರಡು ಜ್ಯೂಸ್‌ಗಳ ಮಿಶ್ರಣ","ex.cabs":"🚕 ಎರಡು ಟ್ಯಾಕ್ಸಿ ಯೋಜನೆಗಳು",
  "pens.xn":"1 ಪೆನ್ನಿನ ಬೆಲೆ","pens.yn":"1 ನೋಟ್‌ಬುಕ್‌ನ ಬೆಲೆ","pens.xu":"","pens.yu":"",
  "ages.xn":"ತಾಯಿಯ ವಯಸ್ಸು","ages.yn":"ಮಗಳ ವಯಸ್ಸು","ages.xu":"ವರ್ಷ","ages.yu":"ವರ್ಷ",
  "juice.xn":"ಜ್ಯೂಸ್ A (ಲೀಟರ್)","juice.yn":"ಜ್ಯೂಸ್ B (ಲೀಟರ್)","juice.xu":"L","juice.yu":"L",
  "cabs.xn":"ದೂರ (km)","cabs.yn":"ಶುಲ್ಕ","cabs.xu":"km","cabs.yu":"",
  "v.sol":"ಪರಿಹಾರ",
  "t1":"ರೇಖೆ (1) ಮತ್ತು ರೇಖೆ (2) ಬಿಂದು ({x}, {y}) ನಲ್ಲಿ ಸಂಧಿಸುತ್ತವೆ: ಎರಡೂ ಸಮೀಕರಣಗಳನ್ನು ಸತ್ಯವಾಗಿಸುವ ಏಕೈಕ ಜೋಡಿ ಇದು.",
  "t1.none":"ರೇಖೆಗಳು ಸಮಾಂತರ (a₁b₂ − a₂b₁ = 0): ಅವು ಎಂದೂ ಸಂಧಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪರಿಹಾರವಿಲ್ಲ.",
  "t1.many":"ಎರಡೂ ಸಮೀಕರಣಗಳು ಒಂದೇ ರೇಖೆಯನ್ನು ನೀಡುತ್ತವೆ (ಐಕ್ಯಗೊಳ್ಳುವ ರೇಖೆಗಳು): ಅದರ ಪ್ರತಿ ಬಿಂದುವೂ ಪರಿಹಾರ, ಅಂದರೆ ಅಪರಿಮಿತ ಪರಿಹಾರಗಳು.",
  "t2":"a₁/a₂ = {r1} ಮತ್ತು b₁/b₂ = {r2} ಹೋಲಿಸಿ: ಅನುಪಾತಗಳು ಬೇರೆಯಾದರೆ ಒಂದೇ ಛೇದಕ ಬಿಂದು; ಸಮವಾದರೆ ಸಮಾಂತರ ಅಥವಾ ಐಕ್ಯಗೊಳ್ಳುವ ರೇಖೆಗಳು.",
  "t3":"ಸಮೀಕರಣ (1) ರಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ: {a} × {x} + {b} × {y} = {c}. ಹೊರತುಪಡಿಸುವ ವಿಧಾನ ಒಂದು ಅಜ್ಞಾತವನ್ನು ತೆಗೆಯುತ್ತದೆ, ಒಂದೇ ಅಜ್ಞಾತದ ಸಮೀಕರಣ ಉಳಿಯುತ್ತದೆ.",
  "t3.no":"ಒಂದು ಸಹಗುಣಕವನ್ನು ಸ್ವಲ್ಪ ಬದಲಿಸಿ, ಎರಡೂ ರೇಖೆಗಳು ಒಂದು ಬಿಂದುವಿನಲ್ಲಿ ಛೇದಿಸಲು ಆರಂಭಿಸುವುದನ್ನು ನೋಡಿ.",
  "t4.pens":"ಕೇಳಿ: ಒಂದೇ ಬಿಲ್‌ಗೆ ಹಲವು ಬೆಲೆಗಳ ಜೋಡಿಗಳು ಹೊಂದುತ್ತವೆ. ಎರಡನೇ ಬಿಲ್ ಎರಡೂ ಬೆಲೆಗಳನ್ನು ಹೇಗೆ ನಿರ್ಧರಿಸುತ್ತದೆ?",
  "t4.ages":"ಕೇಳಿ: 5 ವರ್ಷಗಳ ನಂತರ ಅವರ ವಯಸ್ಸುಗಳ ಮೊತ್ತ ಎಷ್ಟು? ಹೊಸ ಸಮೀಕರಣ ಬರೆದು ಮತ್ತೆ ಬಿಡಿಸಿ.",
  "t4.juice":"ಅಡುಗೆಮನೆ ಮತ್ತು ಅಂಗಡಿಗಳಲ್ಲಿ ಎರಡು ಸಾರತೆಗಳನ್ನು ಬೆರೆಸಿ ಮೂರನೆಯದನ್ನು ಪಡೆಯುತ್ತಾರೆ; ಬೇಕಾದ ಸಾರತೆ ಆ ಎರಡರ ನಡುವೆ ಇರಬೇಕು.",
  "t4.cabs":"ಛೇದಕ ಬಿಂದುವಿಗಿಂತ ಮೊದಲು ಕಡಿಮೆ ಆರಂಭಿಕ ಶುಲ್ಕದ ಯೋಜನೆ ಅಗ್ಗ; ನಂತರ ಪ್ರತಿ km ಗೆ ಕಡಿಮೆ ದರದ ಯೋಜನೆ ಅಗ್ಗ.",
  "c.elim":"ಹೊರತುಪಡಿಸುವ ವಿಧಾನ","c.none":"ಸಮಾಂತರ: ಪರಿಹಾರವಿಲ್ಲ","c.many":"ಒಂದೇ ರೇಖೆ: ಅಪರಿಮಿತ","c.neg":"ಋಣಾತ್ಮಕ: ಇಲ್ಲಿ ಅಸಾಧ್ಯ",
  "q1":"ಫಲಕದಲ್ಲಿ: (1) {e1} ಮತ್ತು (2) {e2} ಬಿಡಿಸಿ.",
  "s1.none":"x, y ಸಹಗುಣಕಗಳು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿವೆ, ಆದರೆ ಸ್ಥಿರಾಂಕಗಳು ಅಲ್ಲ: ರೇಖೆಗಳು ಸಮಾಂತರ.",
  "s1.many":"ಮೂರೂ ಸಂಖ್ಯೆಗಳು ಒಂದೇ ಅನುಪಾತದಲ್ಲಿವೆ: ಎರಡೂ ಸಮೀಕರಣಗಳು ಒಂದೇ ರೇಖೆ.",
  "a1.none":"ಪರಿಹಾರವಿಲ್ಲ (ಸಮಾಂತರ ರೇಖೆಗಳು)","a1.many":"ಅಪರಿಮಿತ ಪರಿಹಾರಗಳು (ಒಂದೇ ರೇಖೆ)",
  "q2":"{a1} ಪೆನ್ನುಗಳು ಮತ್ತು {b1} ನೋಟ್‌ಬುಕ್‌ಗಳ ಬೆಲೆ {c1}. {a2} ಪೆನ್ನುಗಳು ಮತ್ತು {b2} ನೋಟ್‌ಬುಕ್‌ಗಳ ಬೆಲೆ {c2}. ಒಂದು ಪೆನ್ನು ಮತ್ತು ಒಂದು ನೋಟ್‌ಬುಕ್‌ನ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"ಒಂದು ಪೆನ್ನಿನ ಬೆಲೆ x, ಒಂದು ನೋಟ್‌ಬುಕ್‌ನ ಬೆಲೆ y ಎನ್ನಿ: (1) {e1}, (2) {e2}",
  "a2":"ಪೆನ್ನು = {x}, ನೋಟ್‌ಬುಕ್ = {y}",
  "q3":"ತಾಯಿ ಮತ್ತು ಮಗಳ ವಯಸ್ಸುಗಳ ಮೊತ್ತ {s} ವರ್ಷ. ತಾಯಿಯ ವಯಸ್ಸು ಮಗಳ ವಯಸ್ಸಿನ {k} ಪಟ್ಟು. ಇಬ್ಬರ ವಯಸ್ಸನ್ನೂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ತಾಯಿ x, ಮಗಳು y: x + y = {s} ಮತ್ತು x = {k}y",
  "a3":"ತಾಯಿ {m} ವರ್ಷ, ಮಗಳು {d} ವರ್ಷ",
  "q4":"ಟ್ಯಾಕ್ಸಿ A ಆರಂಭದಲ್ಲಿ {f1}, ನಂತರ ಪ್ರತಿ km ಗೆ {m1} ಪಡೆಯುತ್ತದೆ. ಟ್ಯಾಕ್ಸಿ B {f2} ಮತ್ತು ಪ್ರತಿ km ಗೆ {m2} ಪಡೆಯುತ್ತದೆ. ಎಷ್ಟು ದೂರಕ್ಕೆ ಎರಡರ ಶುಲ್ಕವೂ ಸಮ, ಆ ಶುಲ್ಕ ಎಷ್ಟು?",
  "s4a":"ಶುಲ್ಕ A = {f1} + {m1}x, ಶುಲ್ಕ B = {f2} + {m2}x; ಎರಡನ್ನೂ ಸಮಗೊಳಿಸಿ",
  "a4":"{d} km, ಶುಲ್ಕ {F}",
  "und.cab":"ಟ್ಯಾಕ್ಸಿ {n}: {f} + ಪ್ರತಿ km ಗೆ {m}",
  "ex.hoop":"🏀 ಚೆಂಡಿನ ಪಥ ಮತ್ತು ಇಳಿಜಾರು: ರೇಖೆ ಮತ್ತು ಪರವಲಯ",
  "hoop.xn":"x",
  "hoop.yn":"y",
  "hoop.xu":"",
  "hoop.yu":"",
  "v.par":"ಪರವಲಯ",
  "v.line":"ರೇಖೆ",
  "c.pts":"{n} ಬಿಂದುಗಳು",
  "t1.hoop":"y ಯ ಎರಡು ಅಭಿವ್ಯಕ್ತಿಗಳನ್ನು ಸಮಮಾಡಿ: ಶೋಧಕ D = {D} ಇರುವ ವರ್ಗ ಸಮೀಕರಣ, ಆದ್ದರಿಂದ ರೇಖೆ ಪರವಲಯವನ್ನು {n} ಬಿಂದುಗಳಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ.",
  "t2.hoop":"D > 0: ಎರಡು ಛೇದನ ಬಿಂದುಗಳು; D = 0: ರೇಖೆ ಮುಟ್ಟುತ್ತದೆ ಮಾತ್ರ (ಸ್ಪರ್ಶಕ); D < 0: ಸಂಧಿಸುವುದಿಲ್ಲ.",
  "t3.hoop":"ನಕ್ಷೆಗಳು f(x) = g(x) ಬಿಡಿಸುತ್ತವೆ: ಪ್ರತಿ ಸಂಧಿಬಿಂದುವಿನ x ಓದಿ; ಬೆಲೆಗಳ ಕೋಷ್ಟಕ ಅಥವಾ ಹತ್ತಿರದಿಂದ ನೋಡುವುದು (ಕ್ರಮ ಅಂದಾಜು) ಹೆಚ್ಚು ದಶಮಾಂಶ ಕೊಡುತ್ತದೆ.",
  "t5":"ಆದೇಶ ವಿಧಾನ: (1) ರಿಂದ y ಬೇರ್ಪಡಿಸಿ: {e}, ಅದನ್ನು (2) ರಲ್ಲಿ ಇಟ್ಟು x = {x} ಬಿಡಿಸಿ, ನಂತರ y = {y}.",
  "t6":"ನಿರಸನ ಮತ್ತು ಆದೇಶ ವಿಧಾನಗಳು ಒಂದೇ ಉತ್ತರ ಕೊಡುತ್ತವೆ; ಒಂದು ಚರದ ಸಹಗುಣಕ ಈಗಾಗಲೇ 1 ಆಗಿದ್ದರೆ ಆದೇಶ ವಿಧಾನ ವೇಗ.",
  "q1.hoop":"ಫಲಕದಲ್ಲಿ: ರೇಖೆ y = {g}, y = {f} ಅನ್ನು ಎಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ?",
  "s1.hoop":"ರೇಖೆಯನ್ನು ವರ್ಗ ಸಮೀಕರಣದಲ್ಲಿ ಇಟ್ಟು ಪದಗಳನ್ನು ಸೇರಿಸಿ",
  "q5":"ಆದೇಶ ವಿಧಾನದಿಂದ ಬಿಡಿಸಿ: {e1} ಮತ್ತು {e2}.",
  "q6":"ರೇಖೆ y = {m}x + {k}² − {m}·{k}, y = x² ಅನ್ನು ಎಲ್ಲಿ ಸಂಧಿಸುತ್ತದೆ? (k = {k}, m = {m})",
  "q7":"ಒಂದು ರೇಖೆ ಮತ್ತು ಪರವಲಯಕ್ಕೆ ಎಷ್ಟು ಸಾಮಾನ್ಯ ಬಿಂದುಗಳಿರಬಹುದು?",
  "s7a":"ಆದೇಶಿಸಿದರೆ ವರ್ಗ ಸಮೀಕರಣ ಸಿಗುತ್ತದೆ",
  "s7b":"ವರ್ಗ ಸಮೀಕರಣಕ್ಕೆ 0, 1 ಅಥವಾ 2 ವಾಸ್ತವ ಮೂಲಗಳು",
  "a7":"0, 1 ಅಥವಾ 2 (ಉದಾ. {n})"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, times = "3 times as old", two = route boost
kw:{
  en:{law:["linear-quadratic","simultaneous","two variables","pair of linear","pair of equations","linear equations in two","elimination method","substitution method","cross-multiplication","two unknowns","solve for x and y"],
    lq:["linear-quadratic","line meets parabola","parabola and a line"],ex:{hoop:["linear-quadratic","line meets parabola","parabola and a line","ramp line"],pens:["pens","pen ","notebook"],ages:["ages"," age ","years old","mother","father","daughter"," son ","times as old"],juice:["juices","fruit juice","juice mix","mix two"],cabs:["two taxi","two cab","taxi plans","same fare","fare the same","cost the same"]},
    param:{c1:["total"]},
    times:["times","x as old"],
    two:["two taxi","two cab","both taxis","taxi plans","same fare","fare the same","cost the same","costs the same","break-even","break even"]},
  es:{law:["recta y parábola","ecuaciones simultáneas","sistema de ecuaciones","dos incógnitas","método de eliminación","método de sustitución","reducción","igualación","ecuaciones lineales con dos"],
    lq:["lineal y cuadrático","recta y parábola"],ex:{hoop:["lineal y cuadrático","recta y parábola","rampa"],pens:["bolígrafo","lapicero","cuaderno"],ages:["edad","madre","padre","hija","hijo"],juice:["jugo","zumo","mezcla"],cabs:["dos taxis","dos tarifas","misma tarifa","cuestan lo mismo","cuesta lo mismo"]},
    param:{c1:["total"]},
    times:["veces"],
    two:["dos taxis","dos tarifas","misma tarifa","cuestan lo mismo","cuesta lo mismo"]},
  hi:{law:["रेखा और परवलय","युगपत","दो चरों","रैखिक समीकरण युग्म","समीकरण युग्म","विलोपन","प्रतिस्थापन विधि","वज्र-गुणन","दो अज्ञात"],
    lq:["रेखा और परवलय"],ex:{hoop:["रेखा और परवलय","परवलय","ढलान"],pens:["पेन","कलम","कॉपी","कापी","नोटबुक"],ages:["आयु","उम्र","माँ","पिता","बेटी","बेटा"],juice:["जूस","मिश्रण","शरबत"],cabs:["दो टैक्सी","दोनों टैक्सी","बराबर किराया","समान किराया","किराया बराबर"]},
    param:{c1:["कुल"]},
    times:["गुना","गुनी"],
    two:["दो टैक्सी","दोनों टैक्सी","बराबर किराया","समान किराया","किराया बराबर"]},
  te:{law:["సరళరేఖ, పరావలయ","రెండు చరరాశుల","సమీకరణాల జత","రేఖీయ సమీకరణాల జత","తొలగింపు పద్ధతి","ప్రతిక్షేపణ పద్ధతి","వజ్ర గుణకార","ఏకకాల సమీకరణ"],
    lq:["సరళరేఖ, పరావలయ"],ex:{hoop:["సరళరేఖ, పరావలయ","పరావలయ","వాలు"],pens:["పెన్ను","పెన్నులు","నోట్‌బుక్","నోటుపుస్తక"],ages:["వయస్సు","వయసు","తల్లి","తండ్రి","కూతురు","కొడుకు"],juice:["జ్యూస్","మిశ్రమ","రసం"],cabs:["రెండు టాక్సీ","టాక్సీ ప్లాన్","సమాన ఛార్జీ","ఒకే ఛార్జీ"]},
    param:{c1:["మొత్తం"]},
    times:["రెట్లు","రెట్టు"],
    two:["రెండు టాక్సీ","టాక్సీ ప్లాన్","సమాన ఛార్జీ","ఒకే ఛార్జీ"]},
  ta:{law:["நேர்கோடும் பரவளையமும்","இரு மாறிகளில்","நேரியச் சமன்பாடுகளின் சோடி","சமன்பாடுகளின் சோடி","நீக்கல் முறை","பிரதியிடல் முறை","குறுக்குப் பெருக்கல்","ஒருங்கமைந்த சமன்பாடு"],
    lq:["நேர்கோடும் பரவளையமும்"],ex:{hoop:["நேர்கோடும் பரவளையமும்","பரவளைய","சாய்தளம்"],pens:["பேனா","நோட்டுப்புத்தக","நோட்டு"],ages:["வயது","அம்மா","தாய்","தந்தை","அப்பா","மகள்","மகன்"],juice:["பழச்சாறு","ஜூஸ்","கலவை","கலக்க"],cabs:["இரண்டு டாக்ஸி","இரு டாக்ஸி","டாக்ஸி திட்ட","சம கட்டண","ஒரே கட்டண"]},
    param:{c1:["மொத்த"]},
    times:["மடங்கு"],
    two:["இரண்டு டாக்ஸி","இரு டாக்ஸி","டாக்ஸி திட்ட","சம கட்டண","ஒரே கட்டண"]},
  kn:{law:["ರೇಖೆ ಮತ್ತು ಪರವಲಯ","ಎರಡು ಚರಾಕ್ಷರ","ಸಮೀಕರಣಗಳ ಜೋಡಿ","ರೇಖಾತ್ಮಕ ಸಮೀಕರಣಗಳ ಜೋಡಿ","ಹೊರತುಪಡಿಸುವ ವಿಧಾನ","ಆದೇಶ ವಿಧಾನ","ಅಡ್ಡ ಗುಣಾಕಾರ","ಏಕಕಾಲಿಕ ಸಮೀಕರಣ"],
    lq:["ರೇಖೆ ಮತ್ತು ಪರವಲಯ"],ex:{hoop:["ರೇಖೆ ಮತ್ತು ಪರವಲಯ","ಪರವಲಯ","ಇಳಿಜಾರು"],pens:["ಪೆನ್ನು","ಪೆನ್","ನೋಟ್‌ಬುಕ್","ಲೇಖನಿ"],ages:["ವಯಸ್ಸು","ತಾಯಿ","ತಂದೆ","ಮಗಳ","ಮಗನ"],juice:["ಜ್ಯೂಸ್","ಮಿಶ್ರಣ","ಹಣ್ಣಿನ ರಸ"],cabs:["ಎರಡು ಟ್ಯಾಕ್ಸಿ","ಟ್ಯಾಕ್ಸಿ ಯೋಜನೆ","ಸಮಾನ ಶುಲ್ಕ","ಒಂದೇ ಶುಲ್ಕ"]},
    param:{c1:["ಒಟ್ಟು"]},
    times:["ಪಟ್ಟು"],
    two:["ಎರಡು ಟ್ಯಾಕ್ಸಿ","ಟ್ಯಾಕ್ಸಿ ಯೋಜನೆ","ಸಮಾನ ಶುಲ್ಕ","ಒಂದೇ ಶುಲ್ಕ"]}
}
});
})(window.TB);
