// Vector Algebra: Dot & Cross Product (projection, angle, area) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='dotcross', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const U0=['','','',''];
const vs=(a,b,c)=>{ let s=`${a}i ${b<0?'−':'+'} ${Math.abs(b)}j`; if(c!=null) s+=` ${c<0?'−':'+'} ${Math.abs(c)}k`; return s; };
const pr=(a,b)=>`(${fmt(a)}, ${fmt(b)})`;
// modes: the 2D dot and cross products · the scalar triple product [a b c] = a·(b × c) (volume of the box on a, b, c; 0 when coplanar)
const MD=['a·b · a × b','[a b c]'], mdd=v=>Math.max(0,MD.indexOf(v)), C0={m:MD[0],az:0,bz:0,cx:1,cy:2,cz:3};
const tri3=v=>`(${v.map(x=>fmt(x)).join(', ')})`, det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
TB.topic({
id:ID, subj:'math', ord:96, short:"a·b = |a||b| cos θ",
hint:[],
// dot / cross / scalar / vector product, "3i + 4j" vectors and "a·b", "a × b" beat Vectors (vector, resultant), Work Done (force · distance) and Torque
route:[{re:'dot product|scalar product|cross product|vector product|projection of|\\d\\s*i\\s*[-+−]\\s*\\d*\\.?\\d*\\s*j\\b|\\ba\\s*[·•]\\s*b\\b|\\ba\\s*×\\s*b\\b|producto (escalar|vectorial|punto|cruz)|proyecci[oó]n de', kw:'dcb', s:22}],
formula:'a·b = a₁b₁ + a₂b₂ = |a||b| cos θ · a × b = (a₁b₂ − a₂b₁) k, |a × b| = |a||b| sin θ',
params:{ ax:{l:'p.ax',u:'',min:-50,max:50,step:0.05}, ay:{l:'p.ay',u:'',min:-50,max:50,step:0.05},
         bx:{l:'p.bx',u:'',min:-50,max:50,step:0.05}, by:{l:'p.by',u:'',min:-50,max:50,step:0.05},
         m:{l:'p.m',choice:MD}, az:{l:'p.az',u:'',min:-50,max:50,step:0.05}, bz:{l:'p.bz',u:'',min:-50,max:50,step:0.05},
         cx:{l:'p.cx',u:'',min:-50,max:50,step:0.05}, cy:{l:'p.cy',u:'',min:-50,max:50,step:0.05}, cz:{l:'p.cz',u:'',min:-50,max:50,step:0.05} },
examples:[   // U = units of a, b, a·b, a × b; ka/kb = unit kind of a/b in a prompt; flat = the vector laid along x when a prompt gives sizes and an angle
  {id:'mower',set:Object.assign({ax:40,ay:-30,bx:10,by:0},C0),U:['N','m','J','J'],ka:'force',kb:'length',flat:'b'},
  {id:'spanner',set:Object.assign({ax:0.25,ay:0,bx:10,by:40},C0),U:['m','N','N·m','N·m'],ka:'length',kb:'force',flat:'a'},
  {id:'plot',set:Object.assign({ax:12,ay:0,bx:4,by:9},C0,{cx:1,cy:2,cz:0.5}),U:['m','m','m²','m²'],ka:'length',kb:'length',flat:'a'},
  {id:'flight',set:Object.assign({ax:12,ay:5,bx:3,by:4},C0),U:['km','km','km²','km²'],ka:'length',kb:'length',flat:'a'}
],
calc(p){ const g=k=>{ const v=+p[k]; return isFinite(v)?clamp(v,-50,50):0; };
  const ax=g('ax'), ay=g('ay'), bx=g('bx'), by=g('by'), A=Math.hypot(ax,ay), B=Math.hypot(bx,by);
  const dot=ax*bx+ay*by, cr=ax*by-ay*bx, ok=A>1e-9&&B>1e-9, cs=ok?clamp(dot/(A*B),-1,1):NaN;
  const th=ok?Math.acos(cs)/RAD:NaN, pa=A>1e-9?dot/A:NaN, pb=B>1e-9?dot/B:NaN;
  const dir=Math.abs(cr)<1e-9?'par':cr>0?'acw':'cw';
  const az=g('az'), bz=g('bz'), cx=g('cx'), cy=g('cy'), cz=g('cz'), bc=[by*cz-bz*cy,bz*cx-bx*cz,bx*cy-by*cx], tp=ax*bc[0]+ay*bc[1]+az*bc[2];
  return {ax,ay,bx,by,A,B,dot,cr,area:Math.abs(cr),ok,cs,th,pa,pb,dir,mode:mdd(p.m),az,bz,cx,cy,cz,bc,tp,vol:Math.abs(tp)}; },
vals(p,r,ex){ const U=ex.U||U0;
  if(r.mode===1){ const u3=U[0]===U[1]&&U[0]?U[0]+'³':''; return [['a',tri3([r.ax,r.ay,r.az])],['b',tri3([r.bx,r.by,r.bz])],['c',tri3([r.cx,r.cy,r.cz])],['b × c',tri3(r.bc)],
    ['[a b c] = a·(b × c)',fmt(r.tp)],[tx('v.vol'),fmt(r.vol)+(u3?' '+u3:'')],[tx('v.cop'),tx(Math.abs(r.tp)<1e-9?'c.copy':'c.copn')]]; }
  return [['a',pr(r.ax,r.ay)+' '+U[0]],['b',pr(r.bx,r.by)+' '+U[1]],['|a|, |b|',fmt(r.A)+', '+fmt(r.B)],['a·b',fmt(r.dot)+' '+U[2]],
    ['a × b',fmt(r.cr)+' k '+U[3]],[tx('v.th'),r.ok?fmt(r.th)+'°':'—'],[tx('v.proj'),r.ok?fmt(r.pa):'—'],[tx('v.area'),fmt(r.area)+' '+U[3]]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const U=ex.U||U0, M=v=>fmt(v).replace(/^-/,'−'), P=v=>v<0?'('+M(v)+')':M(v), a=`(${M(r.ax)}, ${M(r.ay)})`, b=`(${M(r.bx)}, ${M(r.by)})`, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(r.mode===1){ out.push(S('tp1'), S('tp2'));
    out.push(S('tp3',{tp:M(r.tp),vol:fmt(r.vol)})+(Math.abs(r.tp)<1e-9?' '+S('flat3'):''));
    out.push(S('try3')); return out; }
  const id=['mower','spanner','plot','flight'].includes(ex.id)?ex.id:'plot';
  out.push(S(id,{a,b})+' '+S('arrow'));
  out.push(S('idea'));
  out.push(S(ex.id==='mower'?'dotMower':'dot',{calc:`${P(r.ax)} × ${P(r.bx)} + ${P(r.ay)} × ${P(r.by)}`,d:M(r.dot)})+(r.ok?' '+S('angle',{th:fmt(r.th)}):''));
  out.push(S((ex.id==='mower'?'crossMower':ex.id==='spanner'?'crossTorque':'crossArea')+(r.dir==='par'?'Par':''),{calc:`${P(r.ax)} × ${P(r.by)} − ${P(r.ay)} × ${P(r.bx)}`,c:M(r.cr),s:fmt(r.area),u:U[3]}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const U=ex.U||U0, o={ax:fmt(r.ax),ay:fmt(r.ay),bx:fmt(r.bx),by:fmt(r.by),A:fmt(r.A),B:fmt(r.B),dot:fmt(r.dot),cr:fmt(r.cr),
    area:fmt(r.area),half:fmt(r.area/2),cos:r.ok?fmt(r.cs,3):'—',th:r.ok?fmt(r.th):'—',pf:r.ok?fmt(r.pb):'—',dir:tx('d.'+r.dir)};
  const id=['mower','spanner','plot','flight'].includes(ex.id)?ex.id:'plot';
  if(r.mode===1){ const t3={tp:fmt(r.tp),bc:tri3(r.bc),base:fmt(Math.hypot(r.ay*r.bz-r.az*r.by,r.az*r.bx-r.ax*r.bz,r.ax*r.by-r.ay*r.bx)),vol:fmt(r.vol)};
    return [tx('tp1',t3),tx('tp2',t3),tx('tp3',t3),tx('tp4',t3)]; }
  return [tx('t1',o),tx('t2',o),tx('t3.'+id,o),tx('t4.'+id,o)]; },
draw(c,W,H,p,r,t,ex){
  const id=['mower','spanner','plot','flight'].includes(ex.id)?ex.id:'plot', fin=t>=999, u=fin?1:clamp((t%6)/3.5,0,1), U=ex.U||U0;
  r.U3=U[0]===U[1]&&U[0]?U[0]+'³':'';
  if(r.mode===1){ // the box (parallelepiped) on a, b, c: volume = |a·(b × c)|; the top face rises as c grows
    sky(c,W,H); const a3=[r.ax,r.ay,r.az], b3=[r.bx,r.by,r.bz], c3=[r.cx,r.cy,r.cz], ad=(u,v)=>u.map((x,i)=>x+v[i]), sm=(u,k)=>u.map(x=>x*k);
    const iso=w=>[(w[0]-w[1])*0.866,(w[0]+w[1])*0.5-w[2]], vs8=[[0,0,0],a3,b3,ad(a3,b3)]; const all=vs8.concat(vs8.map(v=>ad(v,c3))).map(iso);
    const mx=[Math.min(...all.map(q=>q[0])),Math.max(...all.map(q=>q[0]))], my=[Math.min(...all.map(q=>q[1])),Math.max(...all.map(q=>q[1]))], s=Math.min(480/Math.max(mx[1]-mx[0],1e-9),400/Math.max(my[1]-my[0],1e-9),60), ext=Math.max(mx[1]-mx[0],my[1]-my[0],1e-9), O=[300-s*(mx[0]+mx[1])/2,290-s*(my[0]+my[1])/2], P2=w=>{ const q=iso(w); return [O[0]+q[0]*s,O[1]+q[1]*s]; };
    [[[1,0,0],'x'],[[0,1,0],'y'],[[0,0,1],'z']].forEach(([w,n])=>{ const iw=iso(w), L=Math.hypot(...iw), B=[clamp(O[0]+iw[0]/L*110,20,580),clamp(O[1]+iw[1]/L*110,20,520)]; arrow(c,O[0],O[1],B[0],B[1],THEME.muted,'',2); label(c,n,clamp(B[0],20,580),clamp(B[1],20,520),THEME.muted,13); });
    const cu=sm(c3,u), face=(pts,col,al)=>{ c.globalAlpha=al; c.fillStyle=col; c.beginPath(); pts.map(P2).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle=col; c.lineWidth=2; c.stroke(); };
    face([[0,0,0],a3,ad(a3,b3),b3],THEME.gold,0.25);
    [[[0,0,0],a3],[a3,ad(a3,b3)],[ad(a3,b3),b3],[b3,[0,0,0]]].forEach(([p0,p1])=>face([p0,p1,ad(p1,cu),ad(p0,cu)],THEME.good,0.12));
    face([cu,ad(a3,cu),ad(ad(a3,b3),cu),ad(b3,cu)],THEME.good,0.3);
    const o=P2([0,0,0]); [[a3,THEME.force,'a'],[b3,THEME.vel,'b'],[c3,THEME.gold,'c']].forEach(([v,col,n])=>{ const q=P2(v); arrow(c,o[0],o[1],q[0],q[1],col,'',4); label(c,n,clamp(q[0]+14,20,580),clamp(q[1]-12,20,520),col,15); });
    c.save(); c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText({mower:'🌱',spanner:'🔧',plot:'🌾',flight:'🛫'}[id],770,450+(fin?0:5*Math.sin(t*2))); c.restore();
    readout(c,['a = '+tri3(a3),'b = '+tri3(b3),'c = '+tri3(c3),'b × c = '+tri3(r.bc),'[a b c] = a·(b × c) = '+fmt(r.tp)],600,24);
    label(c,'V = |[a b c]| = '+fmt(r.vol*u)+(r.U3?' '+r.U3:''),770,250,THEME.gold,18);
    label(c,tx(Math.abs(r.tp)<1e-9?'c.copy':'c.copn'),770,292,Math.abs(r.tp)<1e-9?THEME.force:THEME.muted,15);
    return; }
  if(id==='flight') sky(c,W,H,THEME.sky2,THEME.sky); else sky(c,W,H);
  const PL=30, PR=585, PT=40, PB=520;
  // vectors on screen. Same units (plot, flight): one scale that fits the parallelogram; different units (N and m): each vector 165 px
  const same=U[0]===U[1], xs=[0,r.ax,r.bx,r.ax+r.bx], ys=[0,r.ay,r.by,r.ay+r.by];
  const s=Math.min(470/Math.max(Math.max(...xs)-Math.min(...xs),1e-9),400/Math.max(Math.max(...ys)-Math.min(...ys),1e-9));
  const sc=(x,y,L)=>{ if(L<1e-9) return [0,0]; const d=same?Math.max(L*s,45):165; return [x/L*d,-y/L*d]; };
  const da=sc(r.ax,r.ay,r.A), db=sc(r.bx,r.by,r.B), px=[0,da[0],db[0],da[0]+db[0]], py=[0,da[1],db[1],da[1]+db[1]];
  const O=[(PL+PR)/2-(Math.max(...px)+Math.min(...px))/2,(PT+PB)/2-(Math.max(...py)+Math.min(...py))/2], P=(v,k=1)=>[O[0]+v[0]*k,O[1]+v[1]*k];
  // ground of each setting
  if(id==='mower'){ c.fillStyle='rgba(76,175,80,0.28)'; c.fillRect(PL,PT,PR-PL,PB-PT); c.fillStyle='rgba(56,142,60,0.25)';
    for(let i=0;i<7;i++){ const x=PL+((i*90+(fin?0:t*30))%(PR-PL)); c.fillRect(x,PT,40,PB-PT); } }
  else if(id==='plot'){ c.fillStyle='rgba(141,110,99,0.30)'; c.fillRect(PL,PT,PR-PL,PB-PT); }
  else if(id==='spanner'){ c.fillStyle='rgba(120,144,156,0.22)'; c.fillRect(PL,PT,PR-PL,PB-PT); }
  else { c.fillStyle='rgba(255,255,255,0.55)'; [[120,110],[470,140],[180,440],[500,430]].forEach(([x,y],i)=>{ const dx=fin?0:((t*12+i*40)%60)-30;
    c.beginPath(); c.arc(x+dx,y,22,0,7); c.arc(x+dx+26,y-8,26,0,7); c.arc(x+dx+52,y,20,0,7); c.fill(); }); }
  c.save(); c.beginPath(); c.rect(PL,PT,PR-PL,PB-PT); c.clip();
  // grid
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath();
  for(let x=PL+((O[0]-PL)%40+40)%40;x<=PR;x+=40){ c.moveTo(x,PT); c.lineTo(x,PB); }
  for(let y=PT+((O[1]-PT)%40+40)%40;y<=PB;y+=40){ c.moveTo(PL,y); c.lineTo(PR,y); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(PL,O[1]); c.lineTo(PR,O[1]); c.moveTo(O[0],PT); c.lineTo(O[0],PB); c.stroke();
  // parallelogram (area = |a × b|), filled as u grows
  const S=P([da[0]+db[0],da[1]+db[1]]);
  c.fillStyle=id==='plot'?'rgba(102,187,106,0.55)':'rgba(255,201,77,0.22)';
  c.beginPath(); c.moveTo(...O); c.lineTo(...P(da)); c.lineTo(P(da)[0]+db[0]*u,P(da)[1]+db[1]*u); c.lineTo(...P(db,u)); c.closePath(); c.fill();
  c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.setLineDash([6,5]); c.beginPath(); c.moveTo(...P(da)); c.lineTo(...S); c.lineTo(...P(db)); c.stroke(); c.setLineDash([]);
  if(id==='plot'){ c.fillStyle='#6d4c41'; [O,P(da),S,P(db)].forEach(q=>{ c.fillRect(q[0]-4,q[1]-14,8,18); }); }
  // projection of b on a: foot of the perpendicular from the tip of b to the line of a
  const La=Math.hypot(da[0],da[1]);
  if(La>0&&r.ok){ const ua=[da[0]/La,da[1]/La], k=(db[0]*ua[0]+db[1]*ua[1]), F=[O[0]+ua[0]*k,O[1]+ua[1]*k], tb=P(db);
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(O[0]-ua[0]*240,O[1]-ua[1]*240); c.lineTo(O[0]+ua[0]*240,O[1]+ua[1]*240); c.stroke();
    c.beginPath(); c.moveTo(...tb); c.lineTo(tb[0]+(F[0]-tb[0])*u,tb[1]+(F[1]-tb[1])*u); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.good; c.lineWidth=7; c.globalAlpha=0.8; c.beginPath(); c.moveTo(...O); c.lineTo(O[0]+ua[0]*k*u,O[1]+ua[1]*k*u); c.stroke(); c.globalAlpha=1;
    }
  // angle arc
  if(r.ok){ const a1=Math.atan2(da[1],da[0]), a2=Math.atan2(db[1],db[0]); let d=a2-a1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(O[0],O[1],34,a1,a1+d*u,d<0); c.stroke();
    const am=a1+d/2; label(c,'θ = '+fmt(r.th)+'°',O[0]+Math.cos(am)*62,O[1]+Math.sin(am)*62,THEME.gold,14); }
  // the objects
  if(id==='spanner'){ c.save(); c.strokeStyle='#90a4ae'; c.lineCap='round'; c.lineWidth=16; c.beginPath(); c.moveTo(...O); c.lineTo(...P(da)); c.stroke(); c.restore();
    c.save(); c.translate(...O); c.rotate(fin?0:Math.sin(t*1.5)*0.15*Math.sign(r.cr||1)); c.fillStyle='#607d8b'; c.beginPath();
    for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.lineTo(20*Math.cos(a),20*Math.sin(a)); } c.closePath(); c.fill(); c.restore();
    arrow(c,...P(da),P(da)[0]+db[0]*0.6,P(da)[1]+db[1]*0.6,THEME.force,'',4); }
  if(id==='mower'){ const g=fin?0.55:0.2+0.6*((t*0.2)%1), M=[O[0]+db[0]*g,O[1]+db[1]*g-26]; c.fillStyle='#e53935'; rr(c,M[0]-22,M[1]-12,44,20,6); c.fill(); c.fillStyle='#263238';
    c.beginPath(); c.arc(M[0]-13,M[1]+10,7,0,7); c.arc(M[0]+13,M[1]+10,7,0,7); c.fill(); }
  arrow(c,...O,...P(da),THEME.force,'',5); arrow(c,...O,...P(db),THEME.vel,'',5);
  const lab=(v,txt,col)=>{ const L=Math.hypot(v[0],v[1])||1; label(c,txt,clamp(O[0]+v[0]+v[0]/L*26,70,540),clamp(O[1]+v[1]+v[1]/L*22,PT+12,PB-12),col,14); };
  lab(da,'a: '+exT(this,ex,'a'),THEME.force); lab(db,'b: '+exT(this,ex,'b'),THEME.vel);
  if(id==='flight'){ c.save(); c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; const f=fin?1:(t*0.3)%1;
    [[da,0],[db,0.5]].forEach(([v,o])=>{ const g=fin?1:(f+o)%1; c.fillText('✈️',O[0]+v[0]*g,O[1]+v[1]*g); }); c.restore(); }
  c.restore();
  // right panel
  readout(c,['a = '+pr(r.ax,r.ay)+' '+U[0],'b = '+pr(r.bx,r.by)+' '+U[1],'a·b = '+fmt(r.dot),'a × b = '+fmt(r.cr)+' k','|a| = '+fmt(r.A)+', |b| = '+fmt(r.B),
    'cos θ = '+(r.ok?fmt(r.cs,3):'—'),tx('c.proj')+' = a·b ÷ |a| = '+(r.ok?fmt(r.pa):'—')],600,24);
  const big=id==='mower'?'W = a·b = '+fmt(r.dot)+' J':id==='spanner'?'τ = a × b = '+fmt(r.cr)+' k N·m':id==='flight'?'θ = '+(r.ok?fmt(r.th):'—')+'°':tx('c.area')+' = '+fmt(r.area)+' m²';
  label(c,big,770,270,THEME.gold,19);
  label(c,tx('c.area')+' |a × b| = '+fmt(r.area),770,314,THEME.ink,15);
  label(c,(r.dir==='acw'?'⊙ +k':r.dir==='cw'?'⊗ −k':'∥ 0')+' · '+tx('c.'+r.dir),770,352,r.dir==='par'?THEME.muted:THEME.force,15);
  const ic={mower:'🌱',spanner:'🔧',plot:'🌾',flight:'🛫'}[id];
  c.save(); c.font='54px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,770,440+(fin?0:5*Math.sin(t*2))); c.restore();
},
problems(p,r,ex){
  if(r.mode===1){ const a3=[r.ax,r.ay,r.az], b3=[r.bx,r.by,r.bz], c3=[r.cx,r.cy,r.cz];
    const cur={from:true,q:tx('tq1',{a:tri3(a3),b:tri3(b3),c:tri3(c3)}),steps:[`b × c = ${tri3(r.bc)}`,`a·(b × c) = (${fmt(r.ax)})(${fmt(r.bc[0])}) + (${fmt(r.ay)})(${fmt(r.bc[1])}) + (${fmt(r.az)})(${fmt(r.bc[2])}) = ${fmt(r.tp)}`],ans:`[a b c] = ${fmt(r.tp)}, V = ${fmt(r.vol)}`+(r.U3?' '+r.U3:'')};
    const A2=[rint(1,4),rint(-2,3),rint(0,3)], B2=[rint(-2,3),rint(1,4),rint(-1,2)], C2=[rint(0,3),rint(-1,2),rint(1,5)], d2=det3(A2,B2,C2);
    const q2={q:tx('tq2',{a:vs(...A2),b:vs(...B2),c:vs(...C2)}),steps:[tx('ts2'),`= ${A2[0]}(${B2[1]}·${C2[2]} − ${B2[2]}·${C2[1]}) − ${A2[1]}(${B2[0]}·${C2[2]} − ${B2[2]}·${C2[0]}) + ${A2[2]}(${B2[0]}·${C2[1]} − ${B2[1]}·${C2[0]}) = ${d2}`],ans:`V = ${Math.abs(d2)}`};
    const S=pick([[[1,2,3],[2,1,0],[3,3,3]],[[1,0,1],[0,1,1],[1,1,2]],[[1,2,1],[2,-1,3],[1,1,1]],[[2,1,0],[1,0,1],[0,1,1]],[[1,1,0],[0,1,1],[1,2,1]]]), d3=det3(...S);
    const q3={q:tx('tq3',{a:vs(...S[0]),b:vs(...S[1]),c:vs(...S[2])}),steps:[tx('ts3'),`[a b c] = ${d3}`],ans:tx(d3===0?'c.copy':'c.copn')};
    const k4=rint(1,6);
    const q4={q:tx('tq4',{a:vs(1,2,k4),b:'j + 2k',c:'i + 3j + λk'}),steps:[`[a b c] = 1(λ − 6) − 2(0 − 2) + ${k4}(0 − 1) = λ − ${2+k4}`,tx('ts3')],ans:`λ = ${2+k4}`};
    return [cur,q2,q3,q4]; }
  const cur={from:true,q:tx('q1',{a:pr(r.ax,r.ay),b:pr(r.bx,r.by)}),
    steps:[`a·b = (${fmt(r.ax)})(${fmt(r.bx)}) + (${fmt(r.ay)})(${fmt(r.by)}) = ${fmt(r.dot)}`,
      r.ok?`cos θ = ${fmt(r.dot)} ÷ (${fmt(r.A)} × ${fmt(r.B)}) = ${fmt(r.cs,3)} ⇒ θ = ${fmt(r.th)}°`:tx('s.zero'),
      r.ok?`a·b ÷ |a| = ${fmt(r.dot)} ÷ ${fmt(r.A)} = ${fmt(r.pa)}`:'|a| = 0',
      `a × b = (a₁b₂ − a₂b₁) k = (${fmt(r.ax)} × ${fmt(r.by)} − ${fmt(r.ay)} × ${fmt(r.bx)}) k = ${fmt(r.cr)} k`],
    ans:`a·b = ${fmt(r.dot)}, θ = ${r.ok?fmt(r.th):'—'}°, |a × b| = ${fmt(r.area)}`};
  // 2: work as a dot product
  const f1=rint(2,12)*5, f2=rint(-4,8)*5, d1=rint(2,9), d2=rint(-3,4), w2=f1*d1+f2*d2;
  const q2={q:tx('q2',{F:vs(f1,f2),d:vs(d1,d2)}),steps:['W = F·d = F₁d₁ + F₂d₂',`W = ${f1} × ${d1} + (${f2}) × (${d2}) = ${w2}`],ans:`W = ${w2} J`};
  // 3: projection of b on a
  const [a1,a2,La]=pick([[3,4,5],[4,3,5],[6,8,10],[5,12,13],[12,5,13],[8,6,10]]), b1=rint(-5,9), b2=rint(-4,9), p3=(a1*b1+a2*b2)/La;
  const q3={q:tx('q3',{a:vs(a1,a2),b:vs(b1,b2)}),steps:[`a·b = ${a1} × ${b1} + ${a2} × (${b2}) = ${a1*b1+a2*b2}`,`|a| = √(${a1}² + ${a2}²) = ${La}`,`a·b ÷ |a| = ${a1*b1+a2*b2} ÷ ${La} = ${fmt(p3,3)}`],ans:fmt(p3,3)};
  // 4: area of a triangle from two 3D side vectors
  const u1=rint(1,4), u2=rint(-2,3), u3=rint(0,3), v1=rint(-2,3), v2=rint(1,4), v3=rint(-1,3);
  let c1=u2*v3-u3*v2, c2=u3*v1-u1*v3, c3=u1*v2-u2*v1; const ar=Math.hypot(c1,c2,c3)/2;
  const q4={q:tx('q4',{a:vs(u1,u2,u3),b:vs(v1,v2,v3)}),steps:[`a × b = (${u2}·${v3} − ${u3}·${v2}) i − (${u1}·${v3} − ${u3}·${v1}) j + (${u1}·${v2} − ${u2}·${v1}) k = ${vs(c1,c2,c3)}`,
    `|a × b| = √(${c1}² + ${c2}² + ${c3}²) = ${fmt(2*ar,3)}`,tx('s4',{v:fmt(ar,3)})],ans:fmt(ar,3)+' m²'};
  return [cur,q2,q3,q4]; },
// "(3, 4)" pairs and "3i + 4j" vectors, in order → a then b; otherwise sizes (N, m, km) + an angle → a and b in the example's layout
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase().replace(/[−–]/g,'-').replace(/î/g,'i').replace(/ĵ/g,'j').replace(/k̂/g,'k'), K=x.KW||{}, V=[];
  for(const m of raw.matchAll(/[(⟨<]\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*(?:,\s*(-?\d*\.?\d+)\s*)?[)⟩>]/g)) V.push({at:m.index,end:m.index+m[0].length,v:[+m[1],+m[2],m[3]!=null?+m[3]:0],ok:true});
  let cur=null;
  for(const m of raw.matchAll(/([+-])\s*(\d*\.?\d+)?\s*\*?\s*([ijk])(?![a-z])|(?<![a-z\d.])(\d*\.?\d+)?\s*\*?\s*([ijk])(?![a-z])/g)){
    const sg=m[1]==='-'?-1:1, num=m[1]?m[2]:m[4], ax=m[1]?m[3]:m[5], cf=sg*(num!=null?+num:1), at=m.index;
    if(!(cur&&m[1]&&/^\s*$/.test(raw.slice(cur.end,at)))){ cur={at,end:at,v:[0,0,0],ok:false}; V.push(cur); }
    cur.end=at+m[0].length; if(ax==='i'){ cur.v[0]+=cf; cur.ok=true; } else if(ax==='j'){ cur.v[1]+=cf; if(/=\s*$/.test(raw.slice(Math.max(0,cur.at-4),cur.at))) cur.ok=true; } else if(ax==='k'&&cur.ok) cur.v[2]+=cf; }
  const vec=V.filter(v=>v.ok).sort((a,b)=>a.at-b.at);
  vec.forEach(v=>nums.forEach(n=>{ if(n.at>=v.at&&n.at<v.end) n.kind='used'; }));
  const tm=x.has(q,K.tpw||[]); if(tm&&mdd(x.p.m)!==1) setP('m',MD[1],tx('c.m1'));
  if((tm||mdd(x.p.m)===1)&&vec.length>=3){ ['a','b','c'].forEach((n,i)=>{ setP(n+'x',vec[i].v[0]); setP(n+'y',vec[i].v[1]); setP(n+'z',vec[i].v[2]); }); return; }
  if(vec.length){ setP('ax',vec[0].v[0]); setP('ay',vec[0].v[1]); if(vec[1]){ setP('bx',vec[1].v[0]); setP('by',vec[1].v[1]); } return; }
  const ex=x.ex||{}, ang=nums.find(n=>n.kind==='angle'), free=()=>nums.filter(n=>n.kind!=='used'&&n.kind!=='angle');
  const val=n=>n.u==='km'?n.v:n.v*(n.f||1), take=k=>{ const n=free().find(n=>n.kind===k)||free().find(n=>!n.kind); if(n){ n.kind='used'; return val(n); } return null; };
  let mA=take(ex.ka||'length'), mB=take(ex.kb||'length'); if(mA==null&&mB==null) return;
  const P=x.p||{}, dir=(a,b)=>{ const L=Math.hypot(+a||0,+b||0); return L>1e-9?[a/L,b/L]:[1,0]; };
  if(mA==null) mA=Math.hypot(+P.ax||0,+P.ay||0); if(mB==null) mB=Math.hypot(+P.bx||0,+P.by||0);
  let ua=dir(P.ax,P.ay), ub=dir(P.bx,P.by);
  if(ang){ ang.kind='used'; const th=ang.v*RAD*(x.has(q,K.dn||[])?-1:1), w=[Math.cos(th),Math.sin(th)];
    if(ex.flat==='b'){ ub=[1,0]; ua=w; } else { ua=[1,0]; ub=w; } }
  setP('ax',mA*ua[0]); setP('ay',mA*ua[1]); setP('bx',mB*ub[0]); setP('by',mB*ub[1]); },
tests:[
  ["en","dot product: a lawn mower pushed with force (40, -30) N moves (12, 0) m, find the work","mower",{"ax":40,"ay":-30,"bx":12,"by":0}],
  ["en","torque on a spanner as a cross product: r = 0.3i m, F = 20i + 50j N","spanner",{"ax":0.3,"ay":0,"bx":20,"by":50}],
  ["en","area of a parallelogram plot with sides a = 10i and b = 3i + 8j","plot",{"ax":10,"ay":0,"bx":3,"by":8}],
  ["en","angle between two flight paths a = 12i + 5j and b = 3i + 4j using the dot product","flight",{"ax":12,"ay":5,"bx":3,"by":4}],
  ["en","spanner 0.25 m long, push of 40 N at 60° to the spanner: cross product","spanner",{"ax":0.25,"ay":0,"bx":20,"by":34.641}],
  ["es","producto escalar: cortacésped empujado con fuerza (30, 40) N, desplazamiento (5, 0) m","mower",{"ax":30,"ay":40,"bx":5,"by":0}],
  ["hi","सदिश गुणनफल: खेत का समांतर चतुर्भुज भूखंड, भुजाएँ (8, 0) और (2, 6)","plot",{"ax":8,"ay":0,"bx":2,"by":6}],
  ["te","అదిశ లబ్ధం: రెండు విమాన మార్గాల మధ్య కోణం (4, 3) మరియు (0, 5)","flight",{"ax":4,"ay":3,"bx":0,"by":5}],
  ["ta","வெக்டர் பெருக்கம்: ஸ்பானர் r = (0.2, 0), விசை F = (10, 30)","spanner",{"ax":0.2,"ay":0,"bx":10,"by":30}],
  ["kn","ಅದಿಶ ಗುಣಲಬ್ಧ: ಹುಲ್ಲು ಕತ್ತರಿಸುವ ಯಂತ್ರ ಬಲ (20, -10), ಸ್ಥಾನಪಲ್ಲಟ (6, 0)","mower",{"ax":20,"ay":-10,"bx":6,"by":0}],
  ["en","scalar triple product: soil on a parallelogram plot, a = 12i, b = 4i + 9j, c = i + 2j + 0.5k: volume of the box","plot",{"ax":12,"ay":0,"az":0,"bx":4,"by":9,"bz":0,"cx":1,"cy":2,"cz":0.5,"m":"[a b c]"}],
  ["es","producto triple escalar: tierra sobre la parcela, a = 12i, b = 4i + 9j, c = i + 2j + 0.5k: volumen de la caja","plot",{"ax":12,"ay":0,"az":0,"bx":4,"by":9,"bz":0,"cx":1,"cy":2,"cz":0.5,"m":"[a b c]"}],
  ["hi","अदिश त्रिक गुणनफल: भूखंड पर मिट्टी, a = 12i, b = 4i + 9j, c = i + 2j + 0.5k, षट्फलक का आयतन","plot",{"ax":12,"ay":0,"az":0,"bx":4,"by":9,"bz":0,"cx":1,"cy":2,"cz":0.5,"m":"[a b c]"}],
  ["te","అదిశ త్రిక లబ్ధం: పొలంపై మట్టి, a = 12i, b = 4i + 9j, c = i + 2j + 0.5k, పెట్టె ఘనపరిమాణం","plot",{"ax":12,"ay":0,"az":0,"bx":4,"by":9,"bz":0,"cx":1,"cy":2,"cz":0.5,"m":"[a b c]"}],
  ["ta","திசையிலி முப்பெருக்கம்: வயலின் மேல் மண், a = 12i, b = 4i + 9j, c = i + 2j + 0.5k, பெட்டியின் கனஅளவு","plot",{"ax":12,"ay":0,"az":0,"bx":4,"by":9,"bz":0,"cx":1,"cy":2,"cz":0.5,"m":"[a b c]"}],
  ["kn","ಅದಿಶ ತ್ರಿಗುಣಲಬ್ಧ: ಹೊಲದ ಮೇಲಿನ ಮಣ್ಣು, a = 12i, b = 4i + 9j, c = i + 2j + 0.5k, ಪೆಟ್ಟಿಗೆಯ ಘನಫಲ","plot",{"ax":12,"ay":0,"az":0,"bx":4,"by":9,"bz":0,"cx":1,"cy":2,"cz":0.5,"m":"[a b c]"}]
],
i18n:{
 en:{
  "sw.tp1":"Three arrows a, b and c in 3D make the edges of a slanted box.","sw.tp2":"The <b>triple product</b> a·(b × c) gives the box's volume. If it is 0, the three arrows lie flat in one plane.","sw.tp3":"a·(b × c) = {tp}, so the volume is <b>{vol}</b>.","sw.flat3":"The box is flat: the arrows are in one plane.","sw.try3":"Try it: change c's numbers and watch the gold volume change.","sw.mower":"You push a lawn mower with force a = {a} N, and it moves b = {b} m.","sw.spanner":"A spanner arm a = {a} m is pushed with force b = {b} N.","sw.plot":"A farm plot is a slanted box shape (parallelogram) with sides a = {a} m and b = {b} m.","sw.flight":"Two planes fly along paths a = {a} km and b = {b} km.","sw.arrow":"Each arrow (vector) is written as (across, up).","sw.idea":"Two ways to multiply arrows: the <b>dot product</b> (how much they point the same way) and the <b>cross product</b> (how much they turn, which also gives the area between them).","sw.dot":"Dot: {calc} = <b>{d}</b>.","sw.dotMower":"Dot: {calc} = <b>{d} J</b>. That is the work done.","sw.angle":"The angle between them is {th}°.","sw.crossMower":"Cross: {calc} = <b>{c}</b>. Its size, {s}, comes from the sideways part of the push, which does no work.","sw.crossMowerPar":"Cross: {calc} = <b>{c}</b>. Its size, {s}, comes from the sideways part of the push, which does no work; 0 means the arrows are parallel.","sw.crossTorque":"Cross: {calc} = <b>{c}</b>. Its size, {s} {u}, is the turning effect (torque).","sw.crossTorquePar":"Cross: {calc} = <b>{c}</b>. Its size, {s} {u}, is the turning effect (torque); 0 means the arrows are parallel.","sw.crossArea":"Cross: {calc} = <b>{c}</b>. Its size, {s} {u}, is the area of the parallelogram.","sw.crossAreaPar":"Cross: {calc} = <b>{c}</b>. Its size, {s} {u}, is the area of the parallelogram; 0 means the arrows are parallel.","sw.try":"Try it: make the two arrows point the same way and watch the cross product drop to 0.",
  "name":"Vector Algebra: Dot & Cross Product","fsub":"the dot product is a number (projection, angle, work); the cross product is a vector at right angles to both (area, torque)",
  "idea":"Multiply two vectors in two ways. The dot product a·b = |a||b| cos θ measures how much they point the same way. The cross product a × b has size |a||b| sin θ, the area of the parallelogram they span, and points at right angles to both.",
  "p.ax":"a₁ (x-part of a)","p.ay":"a₂ (y-part of a)","p.bx":"b₁ (x-part of b)","p.by":"b₂ (y-part of b)",
  "ex.mower":"🌱 Pushing a lawn mower at an angle","ex.spanner":"🔧 Turning a bolt with a spanner","ex.plot":"🌾 Area of a parallelogram farm plot","ex.flight":"🛫 Angle between two flight paths",
  "mower.a":"force F","mower.b":"move d","spanner.a":"arm r","spanner.b":"push F","plot.a":"side 1","plot.b":"side 2","flight.a":"path 1","flight.b":"path 2",
  "v.th":"angle θ between a and b","v.proj":"projection of b on a","v.area":"parallelogram area |a × b|",
  "d.acw":"anticlockwise (a × b points out of the page)","d.cw":"clockwise (a × b points into the page)","d.par":"no turn at all: a and b are parallel",
  "t1":"a·b = a₁b₁ + a₂b₂ = ({ax})({bx}) + ({ay})({by}) = {dot}. With |a| = {A} and |b| = {B}, cos θ = a·b ÷ (|a||b|) = {cos}, so θ = {th}°.",
  "t2":"a × b = (a₁b₂ − a₂b₁) k = {cr} k. Its size |a||b| sin θ = {area} is the area of the parallelogram on a and b. Turning from a to b is {dir}.",
  "t3.mower":"Ask: the push is {A} N and the mower moves {B} m, yet the work is only {dot} J. Which part of the push does no work?",
  "t3.spanner":"Ask: why is a push at 90° to the spanner the best? What is r × F if you push along the spanner?",
  "t3.plot":"Ask: the sides are {A} m and {B} m long. Why is the area {area} m² and not simply {A} × {B}?",
  "t3.flight":"Ask: what is the angle between the paths if a·b = 0? What does a negative a·b tell you?",
  "t4.mower":"Work is a dot product: W = F·d. Only the part of the push along the motion, F cos θ = {pf} N, does work; the rest presses the mower into the grass.",
  "t4.spanner":"Torque is a cross product: τ = r × F = {cr} k N·m. A longer spanner gives more torque from the same push.",
  "t4.plot":"Surveyors find a plot's area from two side vectors: area = |a × b|. The triangle on the same two sides has half of it: {half} m².",
  "t4.flight":"Air traffic control finds the angle between paths from the dot product: here {th}°. Paths at 90° have a·b = 0.",
  "q1":"On the board: a = {a} and b = {b}. Find a·b, the angle θ between a and b, the projection of b on a, and a × b.",
  "s.zero":"one vector is zero, so the angle is not defined",
  "q2":"A force F = ({F}) N moves a box through d = ({d}) m. Find the work done W = F·d.",
  "q3":"Find the projection of b = {b} on a = {a}.",
  "q4":"Two sides of a triangular field are a = {a} and b = {b} (in m). Find its area.",
  "s4":"area of the triangle = ½ |a × b| = {v}",
  "c.proj":"projection","c.area":"area","c.acw":"anticlockwise","c.cw":"clockwise","c.par":"parallel",
  "p.m":"product","p.az":"a: z (box)","p.bz":"b: z (box)",
  "p.cx":"c: x (box)","p.cy":"c: y (box)","p.cz":"c: z (box)",
  "v.vol":"volume of the box","v.cop":"a, b, c are","c.copy":"coplanar ([a b c] = 0)",
  "c.copn":"not coplanar","c.m1":"scalar triple product [a b c]","tp1":"Scalar triple product: [a b c] = a·(b × c). Here b × c = {bc}, so [a b c] = {tp}. It equals the determinant with rows a, b, c.",
  "tp2":"|[a b c]| is the volume of the box (parallelepiped) built on a, b, c: base area |a × b| = {base}, and the volume is {vol}.","tp3":"If [a b c] = 0 the box is flat: a, b and c are coplanar. Swapping two vectors flips the sign; cycling them keeps it: [a b c] = [b c a] = [c a b].","tp4":"Ask: slide the top face sideways (change only the parts of c along the base). Why does the volume {vol} not change?",
  "tq1":"On the board: a = {a}, b = {b}, c = {c}. Find [a b c] and the volume of the box on them.","tq2":"Find the volume of the parallelepiped with edges a = {a}, b = {b}, c = {c}.","ts2":"[a b c] = the determinant with rows a, b, c",
  "tq3":"Are the vectors a = {a}, b = {b}, c = {c} coplanar?","ts3":"coplanar exactly when [a b c] = 0","tq4":"Find λ so that a = {a}, b = {b} and c = {c} are coplanar."
 },
 es:{
  "sw.tp1":"Tres flechas a, b y c en 3D forman las aristas de una caja inclinada.","sw.tp2":"El <b>producto mixto</b> a·(b × c) da el volumen de la caja. Si es 0, las tres flechas quedan planas en un mismo plano.","sw.tp3":"a·(b × c) = {tp}, así que el volumen es <b>{vol}</b>.","sw.flat3":"La caja es plana: las flechas están en un mismo plano.","sw.try3":"Pruébalo: cambia los números de c y mira cómo cambia el volumen dorado.","sw.mower":"Empujas un cortacésped con una fuerza a = {a} N, y se mueve b = {b} m.","sw.spanner":"Se empuja el brazo de una llave a = {a} m con una fuerza b = {b} N.","sw.plot":"Una parcela tiene forma de caja inclinada (paralelogramo) con lados a = {a} m y b = {b} m.","sw.flight":"Dos aviones vuelan por las rutas a = {a} km y b = {b} km.","sw.arrow":"Cada flecha (vector) se escribe como (horizontal, vertical).","sw.idea":"Hay dos formas de multiplicar flechas: el <b>producto escalar</b> (cuánto apuntan hacia el mismo lado) y el <b>producto vectorial</b> (cuánto giran, que además da el área entre ellas).","sw.dot":"Escalar: {calc} = <b>{d}</b>.","sw.dotMower":"Escalar: {calc} = <b>{d} J</b>. Ese es el trabajo realizado.","sw.angle":"El ángulo entre ellas es {th}°.","sw.crossMower":"Vectorial: {calc} = <b>{c}</b>. Su tamaño, {s}, viene de la parte lateral del empujón, que no hace trabajo.","sw.crossMowerPar":"Vectorial: {calc} = <b>{c}</b>. Su tamaño, {s}, viene de la parte lateral del empujón, que no hace trabajo; 0 significa que las flechas son paralelas.","sw.crossTorque":"Vectorial: {calc} = <b>{c}</b>. Su tamaño, {s} {u}, es el efecto de giro (momento de fuerza).","sw.crossTorquePar":"Vectorial: {calc} = <b>{c}</b>. Su tamaño, {s} {u}, es el efecto de giro (momento de fuerza); 0 significa que las flechas son paralelas.","sw.crossArea":"Vectorial: {calc} = <b>{c}</b>. Su tamaño, {s} {u}, es el área del paralelogramo.","sw.crossAreaPar":"Vectorial: {calc} = <b>{c}</b>. Su tamaño, {s} {u}, es el área del paralelogramo; 0 significa que las flechas son paralelas.","sw.try":"Pruébalo: haz que las dos flechas apunten hacia el mismo lado y mira cómo el producto vectorial baja a 0.",
  "name":"Álgebra vectorial: producto escalar y vectorial","fsub":"el producto escalar es un número (proyección, ángulo, trabajo); el vectorial es un vector perpendicular a ambos (área, momento)",
  "idea":"Dos vectores se multiplican de dos formas. El producto escalar a·b = |a||b| cos θ mide cuánto apuntan en la misma dirección. El producto vectorial a × b mide |a||b| sen θ, el área del paralelogramo que forman, y es perpendicular a ambos.",
  "p.ax":"a₁ (parte x de a)","p.ay":"a₂ (parte y de a)","p.bx":"b₁ (parte x de b)","p.by":"b₂ (parte y de b)",
  "ex.mower":"🌱 Empujar un cortacésped en ángulo","ex.spanner":"🔧 Girar un perno con una llave","ex.plot":"🌾 Área de una parcela en paralelogramo","ex.flight":"🛫 Ángulo entre dos rutas de vuelo",
  "mower.a":"fuerza F","mower.b":"avance d","spanner.a":"brazo r","spanner.b":"empuje F","plot.a":"lado 1","plot.b":"lado 2","flight.a":"ruta 1","flight.b":"ruta 2",
  "v.th":"ángulo θ entre a y b","v.proj":"proyección de b sobre a","v.area":"área del paralelogramo |a × b|",
  "d.acw":"antihorario (a × b sale de la página)","d.cw":"horario (a × b entra en la página)","d.par":"ningún giro: a y b son paralelos",
  "t1":"a·b = a₁b₁ + a₂b₂ = ({ax})({bx}) + ({ay})({by}) = {dot}. Con |a| = {A} y |b| = {B}, cos θ = a·b ÷ (|a||b|) = {cos}, así que θ = {th}°.",
  "t2":"a × b = (a₁b₂ − a₂b₁) k = {cr} k. Su tamaño |a||b| sen θ = {area} es el área del paralelogramo sobre a y b. El giro de a hacia b es {dir}.",
  "t3.mower":"Pregunta: el empuje es de {A} N y el cortacésped avanza {B} m, pero el trabajo es solo {dot} J. ¿Qué parte del empuje no hace trabajo?",
  "t3.spanner":"Pregunta: ¿por qué empujar a 90° de la llave es lo mejor? ¿Cuánto vale r × F si empujas a lo largo de la llave?",
  "t3.plot":"Pregunta: los lados miden {A} m y {B} m. ¿Por qué el área es {area} m² y no {A} × {B}?",
  "t3.flight":"Pregunta: ¿qué ángulo forman las rutas si a·b = 0? ¿Qué indica un a·b negativo?",
  "t4.mower":"El trabajo es un producto escalar: W = F·d. Solo la parte del empuje en la dirección del avance, F cos θ = {pf} N, hace trabajo; el resto aprieta la máquina contra el césped.",
  "t4.spanner":"El momento de una fuerza es un producto vectorial: τ = r × F = {cr} k N·m. Una llave más larga da más momento con el mismo empuje.",
  "t4.plot":"Los topógrafos hallan el área de una parcela con dos vectores lado: área = |a × b|. El triángulo con esos dos lados tiene la mitad: {half} m².",
  "t4.flight":"El control aéreo halla el ángulo entre rutas con el producto escalar: aquí {th}°. Rutas a 90° tienen a·b = 0.",
  "q1":"En la pizarra: a = {a} y b = {b}. Halla a·b, el ángulo θ entre a y b, la proyección de b sobre a, y a × b.",
  "s.zero":"un vector es nulo, así que el ángulo no está definido",
  "q2":"Una fuerza F = ({F}) N mueve una caja un desplazamiento d = ({d}) m. Halla el trabajo W = F·d.",
  "q3":"Halla la proyección de b = {b} sobre a = {a}.",
  "q4":"Dos lados de un terreno triangular son a = {a} y b = {b} (en m). Halla su área.",
  "s4":"área del triángulo = ½ |a × b| = {v}",
  "c.proj":"proyección","c.area":"área","c.acw":"antihorario","c.cw":"horario","c.par":"paralelos",
  "p.m":"producto","p.az":"a: z (caja)","p.bz":"b: z (caja)",
  "p.cx":"c: x (caja)","p.cy":"c: y (caja)","p.cz":"c: z (caja)",
  "v.vol":"volumen de la caja","v.cop":"a, b, c son","c.copy":"coplanares ([a b c] = 0)",
  "c.copn":"no coplanares","c.m1":"producto triple escalar [a b c]","tp1":"Producto triple escalar: [a b c] = a·(b × c). Aquí b × c = {bc}, así que [a b c] = {tp}. Es igual al determinante con filas a, b, c.",
  "tp2":"|[a b c]| es el volumen de la caja (paralelepípedo) sobre a, b, c: área de la base |a × b| = {base} y volumen {vol}.","tp3":"Si [a b c] = 0 la caja es plana: a, b y c son coplanares. Intercambiar dos vectores cambia el signo; rotarlos lo mantiene: [a b c] = [b c a] = [c a b].","tp4":"Pregunta: desliza la cara de arriba de lado (cambia solo las partes de c a lo largo de la base). ¿Por qué no cambia el volumen {vol}?",
  "tq1":"En la pizarra: a = {a}, b = {b}, c = {c}. Halla [a b c] y el volumen de la caja sobre ellos.","tq2":"Halla el volumen del paralelepípedo con aristas a = {a}, b = {b}, c = {c}.","ts2":"[a b c] = el determinante con filas a, b, c",
  "tq3":"¿Son coplanares los vectores a = {a}, b = {b}, c = {c}?","ts3":"son coplanares justo cuando [a b c] = 0","tq4":"Halla λ para que a = {a}, b = {b} y c = {c} sean coplanares."
 },
 hi:{
  "sw.tp1":"3D में तीन तीर a, b और c एक तिरछे डिब्बे के किनारे बनाते हैं।","sw.tp2":"<b>अदिश त्रिक गुणनफल</b> a·(b × c) डिब्बे का आयतन देता है। अगर यह 0 है, तो तीनों तीर एक ही तल में सपाट पड़े हैं।","sw.tp3":"a·(b × c) = {tp}, इसलिए आयतन <b>{vol}</b> है।","sw.flat3":"डिब्बा सपाट है: तीर एक ही तल में हैं।","sw.try3":"करके देखिए: c की संख्याएँ बदलिए और सुनहरे आयतन को बदलते देखिए।","sw.mower":"आप घास काटने की मशीन को बल a = {a} N से धकेलते हैं, और वह b = {b} m चलती है।","sw.spanner":"स्पैनर की भुजा a = {a} m को बल b = {b} N से धकेला जाता है।","sw.plot":"एक खेत तिरछे डिब्बे के आकार (समांतर चतुर्भुज) का है, भुजाएँ a = {a} m और b = {b} m।","sw.flight":"दो विमान रास्तों a = {a} km और b = {b} km पर उड़ते हैं।","sw.arrow":"हर तीर (सदिश) को (आड़ा, खड़ा) के रूप में लिखा जाता है।","sw.idea":"तीरों को गुणा करने के दो तरीके: <b>अदिश गुणनफल</b> (वे कितना एक ही ओर हैं) और <b>सदिश गुणनफल</b> (वे कितना घूमते हैं, जिससे उनके बीच का क्षेत्रफल भी मिलता है)।","sw.dot":"अदिश: {calc} = <b>{d}</b>।","sw.dotMower":"अदिश: {calc} = <b>{d} J</b>। यही किया गया कार्य है।","sw.angle":"दोनों के बीच का कोण {th}° है।","sw.crossMower":"सदिश: {calc} = <b>{c}</b>। इसका परिमाण {s} धक्के के बग़ल वाले हिस्से से आता है, जो कोई कार्य नहीं करता।","sw.crossMowerPar":"सदिश: {calc} = <b>{c}</b>। इसका परिमाण {s} धक्के के बग़ल वाले हिस्से से आता है, जो कोई कार्य नहीं करता; 0 का अर्थ है कि तीर समांतर हैं।","sw.crossTorque":"सदिश: {calc} = <b>{c}</b>। इसका परिमाण {s} {u} घुमाने वाला प्रभाव (बल आघूर्ण) है।","sw.crossTorquePar":"सदिश: {calc} = <b>{c}</b>। इसका परिमाण {s} {u} घुमाने वाला प्रभाव (बल आघूर्ण) है; 0 का अर्थ है कि तीर समांतर हैं।","sw.crossArea":"सदिश: {calc} = <b>{c}</b>। इसका परिमाण {s} {u} समांतर चतुर्भुज का क्षेत्रफल है।","sw.crossAreaPar":"सदिश: {calc} = <b>{c}</b>। इसका परिमाण {s} {u} समांतर चतुर्भुज का क्षेत्रफल है; 0 का अर्थ है कि तीर समांतर हैं।","sw.try":"करके देखिए: दोनों तीरों को एक ही ओर कीजिए और सदिश गुणनफल को 0 पर गिरते देखिए।",
  "name":"सदिश बीजगणित: अदिश और सदिश गुणनफल","fsub":"अदिश गुणनफल एक संख्या है (प्रक्षेप, कोण, कार्य); सदिश गुणनफल दोनों के लंबवत एक सदिश है (क्षेत्रफल, बल आघूर्ण)",
  "idea":"दो सदिशों को दो तरह से गुणा करते हैं। अदिश गुणनफल a·b = |a||b| cos θ बताता है कि वे कितना एक ही दिशा में हैं। सदिश गुणनफल a × b का परिमाण |a||b| sin θ है, जो उनसे बने समांतर चतुर्भुज का क्षेत्रफल है, और यह दोनों के लंबवत होता है।",
  "p.ax":"a₁ (a का x-भाग)","p.ay":"a₂ (a का y-भाग)","p.bx":"b₁ (b का x-भाग)","p.by":"b₂ (b का y-भाग)",
  "ex.mower":"🌱 घास काटने की मशीन को कोण पर धकेलना","ex.spanner":"🔧 पाने से बोल्ट घुमाना","ex.plot":"🌾 समांतर चतुर्भुज खेत का क्षेत्रफल","ex.flight":"🛫 दो उड़ान पथों के बीच का कोण",
  "mower.a":"बल F","mower.b":"विस्थापन d","spanner.a":"भुजा r","spanner.b":"धक्का F","plot.a":"भुजा 1","plot.b":"भुजा 2","flight.a":"पथ 1","flight.b":"पथ 2",
  "v.th":"a और b के बीच कोण θ","v.proj":"a पर b का प्रक्षेप","v.area":"समांतर चतुर्भुज का क्षेत्रफल |a × b|",
  "d.acw":"वामावर्त (a × b पृष्ठ से बाहर)","d.cw":"दक्षिणावर्त (a × b पृष्ठ के अंदर)","d.par":"कोई घुमाव नहीं: a और b समांतर हैं",
  "t1":"a·b = a₁b₁ + a₂b₂ = ({ax})({bx}) + ({ay})({by}) = {dot}। |a| = {A} और |b| = {B} से cos θ = a·b ÷ (|a||b|) = {cos}, इसलिए θ = {th}°।",
  "t2":"a × b = (a₁b₂ − a₂b₁) k = {cr} k। इसका परिमाण |a||b| sin θ = {area} है, जो a और b पर बने समांतर चतुर्भुज का क्षेत्रफल है। a से b की ओर घुमाव {dir} है।",
  "t3.mower":"पूछिए: धक्का {A} N है और मशीन {B} m चलती है, फिर भी कार्य केवल {dot} J है। धक्के का कौन-सा भाग कोई कार्य नहीं करता?",
  "t3.spanner":"पूछिए: पाने पर 90° पर धक्का सबसे अच्छा क्यों है? पाने की दिशा में ही धकेलें तो r × F क्या होगा?",
  "t3.plot":"पूछिए: भुजाएँ {A} m और {B} m हैं। क्षेत्रफल {area} m² क्यों है, सीधे {A} × {B} क्यों नहीं?",
  "t3.flight":"पूछिए: यदि a·b = 0 हो तो पथों के बीच कोण क्या है? ऋणात्मक a·b क्या बताता है?",
  "t4.mower":"कार्य एक अदिश गुणनफल है: W = F·d। केवल गति की दिशा वाला भाग F cos θ = {pf} N कार्य करता है; बाकी मशीन को घास में दबाता है।",
  "t4.spanner":"बल आघूर्ण एक सदिश गुणनफल है: τ = r × F = {cr} k N·m। लंबा पाना उसी धक्के से अधिक आघूर्ण देता है।",
  "t4.plot":"सर्वेक्षक दो भुजा-सदिशों से खेत का क्षेत्रफल निकालते हैं: क्षेत्रफल = |a × b|। उन्हीं दो भुजाओं वाले त्रिभुज का क्षेत्रफल आधा है: {half} m²।",
  "t4.flight":"वायु यातायात नियंत्रण अदिश गुणनफल से पथों के बीच कोण निकालता है: यहाँ {th}°। 90° वाले पथों में a·b = 0 होता है।",
  "q1":"बोर्ड पर: a = {a} और b = {b}। a·b, a और b के बीच कोण θ, a पर b का प्रक्षेप, और a × b ज्ञात कीजिए।",
  "s.zero":"एक सदिश शून्य है, इसलिए कोण परिभाषित नहीं",
  "q2":"बल F = ({F}) N एक डिब्बे को d = ({d}) m विस्थापित करता है। किया गया कार्य W = F·d ज्ञात कीजिए।",
  "q3":"a = {a} पर b = {b} का प्रक्षेप ज्ञात कीजिए।",
  "q4":"एक त्रिभुजाकार खेत की दो भुजाएँ a = {a} और b = {b} (m में) हैं। इसका क्षेत्रफल ज्ञात कीजिए।",
  "s4":"त्रिभुज का क्षेत्रफल = ½ |a × b| = {v}",
  "c.proj":"प्रक्षेप","c.area":"क्षेत्रफल","c.acw":"वामावर्त","c.cw":"दक्षिणावर्त","c.par":"समांतर",
  "p.m":"गुणनफल","p.az":"a: z (घनाभ)","p.bz":"b: z (घनाभ)",
  "p.cx":"c: x (घनाभ)","p.cy":"c: y (घनाभ)","p.cz":"c: z (घनाभ)",
  "v.vol":"समांतर षट्फलक का आयतन","v.cop":"a, b, c","c.copy":"समतलीय ([a b c] = 0)",
  "c.copn":"समतलीय नहीं","c.m1":"अदिश त्रिक गुणनफल [a b c]","tp1":"अदिश त्रिक गुणनफल: [a b c] = a·(b × c)। यहाँ b × c = {bc}, अतः [a b c] = {tp}। यह पंक्तियों a, b, c वाले सारणिक के बराबर है।",
  "tp2":"|[a b c]| सदिशों a, b, c पर बने समांतर षट्फलक का आयतन है: आधार का क्षेत्रफल |a × b| = {base}, और आयतन {vol} है।","tp3":"यदि [a b c] = 0 हो तो षट्फलक चपटा है: a, b और c समतलीय हैं। दो सदिश आपस में बदलने से चिह्न बदलता है; चक्रीय क्रम में नहीं: [a b c] = [b c a] = [c a b]।","tp4":"पूछिए: ऊपरी फलक को बगल में खिसकाइए (केवल आधार के साथ वाले c के भाग बदलिए)। आयतन {vol} क्यों नहीं बदलता?",
  "tq1":"बोर्ड पर: a = {a}, b = {b}, c = {c}। [a b c] और इन पर बने षट्फलक का आयतन ज्ञात कीजिए।","tq2":"कोरों a = {a}, b = {b}, c = {c} वाले समांतर षट्फलक का आयतन ज्ञात कीजिए।","ts2":"[a b c] = पंक्तियों a, b, c वाला सारणिक",
  "tq3":"क्या सदिश a = {a}, b = {b}, c = {c} समतलीय हैं?","ts3":"ठीक तब समतलीय जब [a b c] = 0","tq4":"λ ज्ञात कीजिए ताकि a = {a}, b = {b} और c = {c} समतलीय हों।"
 },
 te:{
  "sw.tp1":"3D లో మూడు బాణాలు a, b, c ఒక వాలు పెట్టె అంచులను ఏర్పరుస్తాయి.","sw.tp2":"<b>అదిశ త్రిక లబ్ధం</b> a·(b × c) పెట్టె ఘనపరిమాణాన్ని ఇస్తుంది. అది 0 అయితే, మూడు బాణాలు ఒకే తలంలో చదునుగా ఉంటాయి.","sw.tp3":"a·(b × c) = {tp}, కాబట్టి ఘనపరిమాణం <b>{vol}</b>.","sw.flat3":"పెట్టె చదునుగా ఉంది: బాణాలు ఒకే తలంలో ఉన్నాయి.","sw.try3":"ప్రయత్నించండి: c సంఖ్యలను మార్చి, బంగారు ఘనపరిమాణం మారడం చూడండి.","sw.mower":"మీరు గడ్డి కోసే యంత్రాన్ని నెడతారు (బలం a = {a} N), అది b = {b} m కదులుతుంది.","sw.spanner":"స్పానర్ భుజాన్ని (a = {a} m) నెడతారు (బలం b = {b} N).","sw.plot":"ఒక పొలం వాలు పెట్టె ఆకారంలో (సమాంతర చతుర్భుజం) ఉంది, భుజాలు a = {a} m, b = {b} m.","sw.flight":"రెండు విమానాలు మార్గాలు a = {a} km, b = {b} km వెంట ఎగురుతాయి.","sw.arrow":"ప్రతి బాణాన్ని (సదిశను) (అడ్డం, నిలువు) గా రాస్తారు.","sw.idea":"బాణాలను గుణించడానికి రెండు మార్గాలు: <b>అదిశ లబ్ధం</b> (అవి ఎంతవరకు ఒకే వైపు ఉన్నాయి), <b>సదిశ లబ్ధం</b> (అవి ఎంత తిరుగుతాయి; దీంతో వాటి మధ్య వైశాల్యం కూడా వస్తుంది).","sw.dot":"అదిశ: {calc} = <b>{d}</b>.","sw.dotMower":"అదిశ: {calc} = <b>{d} J</b>. అదే చేసిన పని.","sw.angle":"వాటి మధ్య కోణం {th}°.","sw.crossMower":"సదిశ: {calc} = <b>{c}</b>. దాని పరిమాణం {s}; అది నెట్టుడులోని పక్కభాగం నుంచి వస్తుంది, ఆ భాగం పని చేయదు.","sw.crossMowerPar":"సదిశ: {calc} = <b>{c}</b>. దాని పరిమాణం {s}; అది నెట్టుడులోని పక్కభాగం నుంచి వస్తుంది, ఆ భాగం పని చేయదు; 0 అంటే బాణాలు సమాంతరం.","sw.crossTorque":"సదిశ: {calc} = <b>{c}</b>. దాని పరిమాణం {s} {u}, అదే తిప్పే ప్రభావం (టార్క్).","sw.crossTorquePar":"సదిశ: {calc} = <b>{c}</b>. దాని పరిమాణం {s} {u}, అదే తిప్పే ప్రభావం (టార్క్); 0 అంటే బాణాలు సమాంతరం.","sw.crossArea":"సదిశ: {calc} = <b>{c}</b>. దాని పరిమాణం {s} {u}, అదే సమాంతర చతుర్భుజ వైశాల్యం.","sw.crossAreaPar":"సదిశ: {calc} = <b>{c}</b>. దాని పరిమాణం {s} {u}, అదే సమాంతర చతుర్భుజ వైశాల్యం; 0 అంటే బాణాలు సమాంతరం.","sw.try":"ప్రయత్నించండి: రెండు బాణాలను ఒకే వైపు చూపేలా చేసి, సదిశ లబ్ధం 0 కి పడిపోవడం చూడండి.",
  "name":"సదిశ బీజగణితం: అదిశ, సదిశ లబ్ధాలు","fsub":"అదిశ లబ్ధం ఒక సంఖ్య (ప్రక్షేపం, కోణం, పని); సదిశ లబ్ధం రెండింటికీ లంబంగా ఉండే సదిశ (వైశాల్యం, టార్క్)",
  "idea":"రెండు సదిశలను రెండు విధాలుగా గుణిస్తాం. అదిశ లబ్ధం a·b = |a||b| cos θ అవి ఎంతవరకు ఒకే దిశలో ఉన్నాయో చెబుతుంది. సదిశ లబ్ధం a × b పరిమాణం |a||b| sin θ, అంటే అవి ఏర్పరచే సమాంతర చతుర్భుజ వైశాల్యం; ఇది రెండింటికీ లంబంగా ఉంటుంది.",
  "p.ax":"a₁ (a యొక్క x-భాగం)","p.ay":"a₂ (a యొక్క y-భాగం)","p.bx":"b₁ (b యొక్క x-భాగం)","p.by":"b₂ (b యొక్క y-భాగం)",
  "ex.mower":"🌱 గడ్డి కోసే యంత్రాన్ని కోణంలో నెట్టడం","ex.spanner":"🔧 స్పానర్‌తో బోల్టు తిప్పడం","ex.plot":"🌾 సమాంతర చతుర్భుజ పొలం వైశాల్యం","ex.flight":"🛫 రెండు విమాన మార్గాల మధ్య కోణం",
  "mower.a":"బలం F","mower.b":"స్థానభ్రంశం d","spanner.a":"భుజం r","spanner.b":"తోపు F","plot.a":"భుజం 1","plot.b":"భుజం 2","flight.a":"మార్గం 1","flight.b":"మార్గం 2",
  "v.th":"a, b మధ్య కోణం θ","v.proj":"a పై b ప్రక్షేపం","v.area":"సమాంతర చతుర్భుజ వైశాల్యం |a × b|",
  "d.acw":"అపసవ్య దిశ (a × b పేజీ నుండి బయటకు)","d.cw":"సవ్య దిశ (a × b పేజీ లోపలికి)","d.par":"తిరగడం లేదు: a, b సమాంతరాలు",
  "t1":"a·b = a₁b₁ + a₂b₂ = ({ax})({bx}) + ({ay})({by}) = {dot}. |a| = {A}, |b| = {B} కాబట్టి cos θ = a·b ÷ (|a||b|) = {cos}, అంటే θ = {th}°.",
  "t2":"a × b = (a₁b₂ − a₂b₁) k = {cr} k. దీని పరిమాణం |a||b| sin θ = {area}, ఇది a, b పై సమాంతర చతుర్భుజ వైశాల్యం. a నుండి b వైపు తిరగడం {dir}.",
  "t3.mower":"అడగండి: తోపు {A} N, యంత్రం {B} m కదిలింది, అయినా పని {dot} J మాత్రమే. తోపులో ఏ భాగం పని చేయదు?",
  "t3.spanner":"అడగండి: స్పానర్‌కు 90° వద్ద నెట్టడం ఎందుకు ఉత్తమం? స్పానర్ వెంబడే నెడితే r × F ఎంత?",
  "t3.plot":"అడగండి: భుజాలు {A} m, {B} m. వైశాల్యం {area} m² ఎందుకు, నేరుగా {A} × {B} ఎందుకు కాదు?",
  "t3.flight":"అడగండి: a·b = 0 అయితే మార్గాల మధ్య కోణం ఎంత? రుణాత్మక a·b ఏమి చెబుతుంది?",
  "t4.mower":"పని ఒక అదిశ లబ్ధం: W = F·d. కదలిక దిశలోని భాగం F cos θ = {pf} N మాత్రమే పని చేస్తుంది; మిగతాది యంత్రాన్ని గడ్డిలోకి నొక్కుతుంది.",
  "t4.spanner":"టార్క్ ఒక సదిశ లబ్ధం: τ = r × F = {cr} k N·m. పొడవైన స్పానర్ అదే తోపుతో ఎక్కువ టార్క్ ఇస్తుంది.",
  "t4.plot":"సర్వేయర్లు రెండు భుజ సదిశలతో పొలం వైశాల్యం కనుగొంటారు: వైశాల్యం = |a × b|. అవే రెండు భుజాల త్రిభుజానికి సగం: {half} m².",
  "t4.flight":"విమాన రాకపోకల నియంత్రణ అదిశ లబ్ధంతో మార్గాల మధ్య కోణం కనుగొంటుంది: ఇక్కడ {th}°. 90° మార్గాలకు a·b = 0.",
  "q1":"బోర్డుపై: a = {a}, b = {b}. a·b, a, b మధ్య కోణం θ, a పై b ప్రక్షేపం, a × b కనుగొనండి.",
  "s.zero":"ఒక సదిశ శూన్యం, కాబట్టి కోణం నిర్వచించబడదు",
  "q2":"బలం F = ({F}) N ఒక పెట్టెను d = ({d}) m స్థానభ్రంశం చేస్తుంది. చేసిన పని W = F·d కనుగొనండి.",
  "q3":"a = {a} పై b = {b} ప్రక్షేపం కనుగొనండి.",
  "q4":"ఒక త్రిభుజాకార పొలం రెండు భుజాలు a = {a}, b = {b} (m లో). దాని వైశాల్యం కనుగొనండి.",
  "s4":"త్రిభుజ వైశాల్యం = ½ |a × b| = {v}",
  "c.proj":"ప్రక్షేపం","c.area":"వైశాల్యం","c.acw":"అపసవ్య దిశ","c.cw":"సవ్య దిశ","c.par":"సమాంతరం",
  "p.m":"లబ్ధం","p.az":"a: z (పెట్టె)","p.bz":"b: z (పెట్టె)",
  "p.cx":"c: x (పెట్టె)","p.cy":"c: y (పెట్టె)","p.cz":"c: z (పెట్టె)",
  "v.vol":"సమాంతర షడ్ముఖి ఘనపరిమాణం","v.cop":"a, b, c లు","c.copy":"సతలీయాలు ([a b c] = 0)",
  "c.copn":"సతలీయాలు కావు","c.m1":"అదిశ త్రిక లబ్ధం [a b c]","tp1":"అదిశ త్రిక లబ్ధం: [a b c] = a·(b × c). ఇక్కడ b × c = {bc}, కాబట్టి [a b c] = {tp}. ఇది a, b, c వరుసలుగా గల నిర్ధారకానికి సమానం.",
  "tp2":"|[a b c]| అనేది a, b, c లపై నిర్మించిన సమాంతర షడ్ముఖి ఘనపరిమాణం: భూమి వైశాల్యం |a × b| = {base}, ఘనపరిమాణం {vol}.","tp3":"[a b c] = 0 అయితే పెట్టె చదునుగా ఉంటుంది: a, b, c సతలీయాలు. రెండు సదిశలను మార్చితే గుర్తు మారుతుంది; చక్రీయంగా తిప్పితే మారదు: [a b c] = [b c a] = [c a b].","tp4":"అడగండి: పై ముఖాన్ని పక్కకు జరపండి (భూమి వెంబడి ఉండే c భాగాలను మాత్రమే మార్చండి). ఘనపరిమాణం {vol} ఎందుకు మారదు?",
  "tq1":"బోర్డుపై: a = {a}, b = {b}, c = {c}. [a b c] మరియు వాటిపై పెట్టె ఘనపరిమాణం కనుగొనండి.","tq2":"అంచులు a = {a}, b = {b}, c = {c} గల సమాంతర షడ్ముఖి ఘనపరిమాణం కనుగొనండి.","ts2":"[a b c] = a, b, c వరుసలుగా గల నిర్ధారకం",
  "tq3":"సదిశలు a = {a}, b = {b}, c = {c} సతలీయాలా?","ts3":"[a b c] = 0 అయినప్పుడే సతలీయాలు","tq4":"a = {a}, b = {b}, c = {c} సతలీయాలు కావాలంటే λ కనుగొనండి."
 },
 ta:{
  "sw.tp1":"3D இல் மூன்று அம்புகள் a, b, c ஒரு சாய்ந்த பெட்டியின் விளிம்புகளை உருவாக்குகின்றன.","sw.tp2":"<b>முப்பெருக்கல்</b> a·(b × c) பெட்டியின் கனஅளவைத் தருகிறது. அது 0 என்றால், மூன்று அம்புகளும் ஒரே தளத்தில் தட்டையாக இருக்கின்றன.","sw.tp3":"a·(b × c) = {tp}, எனவே கனஅளவு <b>{vol}</b>.","sw.flat3":"பெட்டி தட்டையானது: அம்புகள் ஒரே தளத்தில் உள்ளன.","sw.try3":"முயன்று பாருங்கள்: c இன் எண்களை மாற்றி, தங்கக் கனஅளவு மாறுவதைப் பாருங்கள்.","sw.mower":"நீங்கள் புல்வெட்டும் இயந்திரத்தைத் தள்ளுகிறீர்கள் (விசை a = {a} N), அது b = {b} m நகர்கிறது.","sw.spanner":"ஒரு ஸ்பானர் கை (a = {a} m) தள்ளப்படுகிறது (விசை b = {b} N).","sw.plot":"ஒரு வயல் சாய்ந்த பெட்டி வடிவில் (இணைகரம்) உள்ளது, பக்கங்கள் a = {a} m, b = {b} m.","sw.flight":"இரண்டு விமானங்கள் பாதைகள் a = {a} km, b = {b} km வழியே பறக்கின்றன.","sw.arrow":"ஒவ்வோர் அம்பும் (வெக்டர்) (குறுக்கு, மேல்) என எழுதப்படுகிறது.","sw.idea":"அம்புகளைப் பெருக்க இரண்டு வழிகள்: <b>புள்ளிப் பெருக்கல்</b> (அவை எவ்வளவு ஒரே திசையில் உள்ளன), <b>குறுக்குப் பெருக்கல்</b> (அவை எவ்வளவு திரும்புகின்றன; இது அவற்றுக்கு இடையிலான பரப்பையும் தருகிறது).","sw.dot":"புள்ளி: {calc} = <b>{d}</b>.","sw.dotMower":"புள்ளி: {calc} = <b>{d} J</b>. அதுவே செய்யப்பட்ட வேலை.","sw.angle":"அவற்றுக்கு இடையிலான கோணம் {th}°.","sw.crossMower":"குறுக்கு: {calc} = <b>{c}</b>. அதன் அளவு {s}; அது தள்ளலின் பக்கவாட்டுப் பகுதியிலிருந்து வருகிறது, அந்தப் பகுதி வேலை செய்வதில்லை.","sw.crossMowerPar":"குறுக்கு: {calc} = <b>{c}</b>. அதன் அளவு {s}; அது தள்ளலின் பக்கவாட்டுப் பகுதியிலிருந்து வருகிறது, அந்தப் பகுதி வேலை செய்வதில்லை; 0 என்றால் அம்புகள் இணையானவை.","sw.crossTorque":"குறுக்கு: {calc} = <b>{c}</b>. அதன் அளவு {s} {u}; அதுவே சுழற்று விளைவு (திருப்புத்திறன்).","sw.crossTorquePar":"குறுக்கு: {calc} = <b>{c}</b>. அதன் அளவு {s} {u}; அதுவே சுழற்று விளைவு (திருப்புத்திறன்); 0 என்றால் அம்புகள் இணையானவை.","sw.crossArea":"குறுக்கு: {calc} = <b>{c}</b>. அதன் அளவு {s} {u}; அதுவே இணைகரத்தின் பரப்பு.","sw.crossAreaPar":"குறுக்கு: {calc} = <b>{c}</b>. அதன் அளவு {s} {u}; அதுவே இணைகரத்தின் பரப்பு; 0 என்றால் அம்புகள் இணையானவை.","sw.try":"முயன்று பாருங்கள்: இரண்டு அம்புகளையும் ஒரே திசையில் காட்டச் செய்து, குறுக்குப் பெருக்கல் 0 க்கு இறங்குவதைப் பாருங்கள்.",
  "name":"வெக்டர் இயற்கணிதம்: புள்ளி, குறுக்குப் பெருக்கல்","fsub":"திசையிலிப் பெருக்கல் ஒரு எண் (வீழல், கோணம், வேலை); வெக்டர் பெருக்கல் இரண்டுக்கும் செங்குத்தான வெக்டர் (பரப்பு, திருப்புவிசை)",
  "idea":"இரு வெக்டர்களை இரு வழிகளில் பெருக்கலாம். திசையிலிப் பெருக்கல் a·b = |a||b| cos θ அவை எவ்வளவு ஒரே திசையில் உள்ளன என்பதை அளக்கிறது. வெக்டர் பெருக்கல் a × b-இன் அளவு |a||b| sin θ, அவை அமைக்கும் இணைகரத்தின் பரப்பு; அது இரண்டுக்கும் செங்குத்தானது.",
  "p.ax":"a₁ (a-இன் x-பகுதி)","p.ay":"a₂ (a-இன் y-பகுதி)","p.bx":"b₁ (b-இன் x-பகுதி)","p.by":"b₂ (b-இன் y-பகுதி)",
  "ex.mower":"🌱 புல் வெட்டும் இயந்திரத்தைச் சாய்வாகத் தள்ளுதல்","ex.spanner":"🔧 ஸ்பானரால் போல்ட்டைத் திருப்புதல்","ex.plot":"🌾 இணைகர வயலின் பரப்பு","ex.flight":"🛫 இரு விமானப் பாதைகளுக்கு இடையே கோணம்",
  "mower.a":"விசை F","mower.b":"இடப்பெயர்ச்சி d","spanner.a":"கை r","spanner.b":"தள்ளல் F","plot.a":"பக்கம் 1","plot.b":"பக்கம் 2","flight.a":"பாதை 1","flight.b":"பாதை 2",
  "v.th":"a, b இடையே கோணம் θ","v.proj":"a மீது b-இன் வீழல்","v.area":"இணைகரப் பரப்பு |a × b|",
  "d.acw":"இடஞ்சுழி (a × b பக்கத்திலிருந்து வெளியே)","d.cw":"வலஞ்சுழி (a × b பக்கத்தின் உள்ளே)","d.par":"திருப்பம் இல்லை: a, b இணையானவை",
  "t1":"a·b = a₁b₁ + a₂b₂ = ({ax})({bx}) + ({ay})({by}) = {dot}. |a| = {A}, |b| = {B} என்பதால் cos θ = a·b ÷ (|a||b|) = {cos}, எனவே θ = {th}°.",
  "t2":"a × b = (a₁b₂ − a₂b₁) k = {cr} k. இதன் அளவு |a||b| sin θ = {area}, இது a, b மீதான இணைகரத்தின் பரப்பு. a-இலிருந்து b நோக்கிய திருப்பம் {dir}.",
  "t3.mower":"கேளுங்கள்: தள்ளல் {A} N, இயந்திரம் {B} m நகர்கிறது, ஆனாலும் வேலை {dot} J மட்டுமே. தள்ளலின் எந்தப் பகுதி வேலை செய்யவில்லை?",
  "t3.spanner":"கேளுங்கள்: ஸ்பானருக்கு 90°-இல் தள்ளுவது ஏன் சிறந்தது? ஸ்பானர் வழியே தள்ளினால் r × F என்ன?",
  "t3.plot":"கேளுங்கள்: பக்கங்கள் {A} m, {B} m. பரப்பு ஏன் {area} m², நேரடியாக {A} × {B} ஏன் இல்லை?",
  "t3.flight":"கேளுங்கள்: a·b = 0 எனில் பாதைகளுக்கு இடையே கோணம் என்ன? எதிர்மறை a·b எதைக் காட்டுகிறது?",
  "t4.mower":"வேலை ஒரு திசையிலிப் பெருக்கல்: W = F·d. இயக்கத் திசையிலுள்ள பகுதி F cos θ = {pf} N மட்டுமே வேலை செய்கிறது; மீதி இயந்திரத்தைப் புல்லில் அழுத்துகிறது.",
  "t4.spanner":"திருப்புவிசை ஒரு வெக்டர் பெருக்கல்: τ = r × F = {cr} k N·m. நீளமான ஸ்பானர் அதே தள்ளலில் அதிக திருப்புவிசை தரும்.",
  "t4.plot":"நில அளவையாளர்கள் இரு பக்க வெக்டர்களால் வயலின் பரப்பைக் காண்கின்றனர்: பரப்பு = |a × b|. அதே இரு பக்கங்களின் முக்கோணத்துக்குப் பாதி: {half} m².",
  "t4.flight":"வான் போக்குவரத்துக் கட்டுப்பாடு திசையிலிப் பெருக்கலால் பாதைகளுக்கு இடையே கோணத்தைக் காண்கிறது: இங்கு {th}°. 90° பாதைகளுக்கு a·b = 0.",
  "q1":"பலகையில்: a = {a}, b = {b}. a·b, a, b இடையே கோணம் θ, a மீது b-இன் வீழல், a × b ஆகியவற்றைக் காண்க.",
  "s.zero":"ஒரு வெக்டர் பூஜ்யம், எனவே கோணம் வரையறுக்கப்படவில்லை",
  "q2":"விசை F = ({F}) N ஒரு பெட்டியை d = ({d}) m இடம்பெயர்க்கிறது. செய்த வேலை W = F·d காண்க.",
  "q3":"a = {a} மீது b = {b}-இன் வீழலைக் காண்க.",
  "q4":"ஒரு முக்கோண வயலின் இரு பக்கங்கள் a = {a}, b = {b} (m-இல்). அதன் பரப்பைக் காண்க.",
  "s4":"முக்கோணப் பரப்பு = ½ |a × b| = {v}",
  "c.proj":"வீழல்","c.area":"பரப்பு","c.acw":"இடஞ்சுழி","c.cw":"வலஞ்சுழி","c.par":"இணை",
  "p.m":"பெருக்கம்","p.az":"a: z (பெட்டி)","p.bz":"b: z (பெட்டி)",
  "p.cx":"c: x (பெட்டி)","p.cy":"c: y (பெட்டி)","p.cz":"c: z (பெட்டி)",
  "v.vol":"இணைகரத் திண்மத்தின் கனஅளவு","v.cop":"a, b, c","c.copy":"ஒரே தளத்தில் ([a b c] = 0)",
  "c.copn":"ஒரே தளத்தில் இல்லை","c.m1":"திசையிலி முப்பெருக்கம் [a b c]","tp1":"திசையிலி முப்பெருக்கம்: [a b c] = a·(b × c). இங்கே b × c = {bc}, எனவே [a b c] = {tp}. இது a, b, c நிரைகளாக உள்ள அணிக்கோவைக்குச் சமம்.",
  "tp2":"|[a b c]| என்பது a, b, c மீது அமைந்த இணைகரத் திண்மத்தின் கனஅளவு: அடிப்பரப்பு |a × b| = {base}, கனஅளவு {vol}.","tp3":"[a b c] = 0 எனில் பெட்டி தட்டையானது: a, b, c ஒரே தளத்தில் உள்ளன. இரு வெக்டர்களை இடமாற்றினால் குறி மாறும்; சுழல் வரிசையில் மாறாது: [a b c] = [b c a] = [c a b].","tp4":"கேளுங்கள்: மேல் முகத்தைப் பக்கவாட்டில் நகர்த்துங்கள் (அடிப்பகுதி வழியே உள்ள c இன் கூறுகளை மட்டும் மாற்றுங்கள்). கனஅளவு {vol} ஏன் மாறவில்லை?",
  "tq1":"பலகையில்: a = {a}, b = {b}, c = {c}. [a b c] மற்றும் அவற்றின் மீதான பெட்டியின் கனஅளவைக் காண்க.","tq2":"விளிம்புகள் a = {a}, b = {b}, c = {c} உள்ள இணைகரத் திண்மத்தின் கனஅளவைக் காண்க.","ts2":"[a b c] = a, b, c நிரைகளாக உள்ள அணிக்கோவை",
  "tq3":"வெக்டர்கள் a = {a}, b = {b}, c = {c} ஒரே தளத்தில் உள்ளனவா?","ts3":"[a b c] = 0 ஆகும்போது மட்டுமே ஒரே தளத்தில்","tq4":"a = {a}, b = {b}, c = {c} ஒரே தளத்தில் இருக்க λ ஐக் காண்க."
 },
 kn:{
  "sw.tp1":"3D ಯಲ್ಲಿ ಮೂರು ಬಾಣಗಳು a, b ಮತ್ತು c ಒಂದು ಓರೆ ಪೆಟ್ಟಿಗೆಯ ಅಂಚುಗಳನ್ನು ರಚಿಸುತ್ತವೆ.","sw.tp2":"<b>ಅದಿಶ ತ್ರಿಗುಣಲಬ್ಧ</b> a·(b × c) ಪೆಟ್ಟಿಗೆಯ ಘನಫಲವನ್ನು ಕೊಡುತ್ತದೆ. ಅದು 0 ಆದರೆ, ಮೂರೂ ಬಾಣಗಳು ಒಂದೇ ಸಮತಲದಲ್ಲಿ ಚಪ್ಪಟೆಯಾಗಿರುತ್ತವೆ.","sw.tp3":"a·(b × c) = {tp}, ಆದ್ದರಿಂದ ಘನಫಲ <b>{vol}</b>.","sw.flat3":"ಪೆಟ್ಟಿಗೆ ಚಪ್ಪಟೆಯಾಗಿದೆ: ಬಾಣಗಳು ಒಂದೇ ಸಮತಲದಲ್ಲಿವೆ.","sw.try3":"ಪ್ರಯತ್ನಿಸಿ: c ಯ ಸಂಖ್ಯೆಗಳನ್ನು ಬದಲಿಸಿ, ಚಿನ್ನದ ಘನಫಲ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.mower":"ನೀವು ಹುಲ್ಲು ಕತ್ತರಿಸುವ ಯಂತ್ರವನ್ನು ತಳ್ಳುತ್ತೀರಿ (ಬಲ a = {a} N), ಅದು b = {b} m ಚಲಿಸುತ್ತದೆ.","sw.spanner":"ಸ್ಪ್ಯಾನರ್ ತೋಳನ್ನು (a = {a} m) ತಳ್ಳಲಾಗುತ್ತದೆ (ಬಲ b = {b} N).","sw.plot":"ಒಂದು ಹೊಲ ಓರೆ ಪೆಟ್ಟಿಗೆಯ ಆಕಾರದಲ್ಲಿದೆ (ಸಮಾಂತರ ಚತುರ್ಭುಜ), ಬಾಹುಗಳು a = {a} m ಮತ್ತು b = {b} m.","sw.flight":"ಎರಡು ವಿಮಾನಗಳು ದಾರಿಗಳು a = {a} km ಮತ್ತು b = {b} km ಉದ್ದಕ್ಕೂ ಹಾರುತ್ತವೆ.","sw.arrow":"ಪ್ರತಿ ಬಾಣವನ್ನು (ಸದಿಶವನ್ನು) (ಅಡ್ಡ, ಮೇಲೆ) ಎಂದು ಬರೆಯಲಾಗುತ್ತದೆ.","sw.idea":"ಬಾಣಗಳನ್ನು ಗುಣಿಸಲು ಎರಡು ವಿಧಾನಗಳು: <b>ಅದಿಶ ಗುಣಲಬ್ಧ</b> (ಅವು ಎಷ್ಟು ಒಂದೇ ಕಡೆಗಿವೆ) ಮತ್ತು <b>ಸದಿಶ ಗುಣಲಬ್ಧ</b> (ಅವು ಎಷ್ಟು ತಿರುಗುತ್ತವೆ; ಇದು ಅವುಗಳ ನಡುವಿನ ವಿಸ್ತೀರ್ಣವನ್ನೂ ಕೊಡುತ್ತದೆ).","sw.dot":"ಅದಿಶ: {calc} = <b>{d}</b>.","sw.dotMower":"ಅದಿಶ: {calc} = <b>{d} J</b>. ಅದೇ ಮಾಡಿದ ಕೆಲಸ.","sw.angle":"ಅವುಗಳ ನಡುವಿನ ಕೋನ {th}°.","sw.crossMower":"ಸದಿಶ: {calc} = <b>{c}</b>. ಅದರ ಪರಿಮಾಣ {s}; ಅದು ತಳ್ಳುವಿಕೆಯ ಪಕ್ಕದ ಭಾಗದಿಂದ ಬರುತ್ತದೆ, ಆ ಭಾಗ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.","sw.crossMowerPar":"ಸದಿಶ: {calc} = <b>{c}</b>. ಅದರ ಪರಿಮಾಣ {s}; ಅದು ತಳ್ಳುವಿಕೆಯ ಪಕ್ಕದ ಭಾಗದಿಂದ ಬರುತ್ತದೆ, ಆ ಭಾಗ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ; 0 ಎಂದರೆ ಬಾಣಗಳು ಸಮಾಂತರ.","sw.crossTorque":"ಸದಿಶ: {calc} = <b>{c}</b>. ಅದರ ಪರಿಮಾಣ {s} {u}; ಅದೇ ತಿರುಗಿಸುವ ಪರಿಣಾಮ (ಟಾರ್ಕ್).","sw.crossTorquePar":"ಸದಿಶ: {calc} = <b>{c}</b>. ಅದರ ಪರಿಮಾಣ {s} {u}; ಅದೇ ತಿರುಗಿಸುವ ಪರಿಣಾಮ (ಟಾರ್ಕ್); 0 ಎಂದರೆ ಬಾಣಗಳು ಸಮಾಂತರ.","sw.crossArea":"ಸದಿಶ: {calc} = <b>{c}</b>. ಅದರ ಪರಿಮಾಣ {s} {u}; ಅದೇ ಸಮಾಂತರ ಚತುರ್ಭುಜದ ವಿಸ್ತೀರ್ಣ.","sw.crossAreaPar":"ಸದಿಶ: {calc} = <b>{c}</b>. ಅದರ ಪರಿಮಾಣ {s} {u}; ಅದೇ ಸಮಾಂತರ ಚತುರ್ಭುಜದ ವಿಸ್ತೀರ್ಣ; 0 ಎಂದರೆ ಬಾಣಗಳು ಸಮಾಂತರ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡೂ ಬಾಣಗಳು ಒಂದೇ ಕಡೆ ತೋರುವಂತೆ ಮಾಡಿ, ಸದಿಶ ಗುಣಲಬ್ಧ 0 ಗೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸದಿಶ ಬೀಜಗಣಿತ: ಅದಿಶ ಮತ್ತು ಸದಿಶ ಗುಣಲಬ್ಧ","fsub":"ಅದಿಶ ಗುಣಲಬ್ಧ ಒಂದು ಸಂಖ್ಯೆ (ಪ್ರಕ್ಷೇಪ, ಕೋನ, ಕೆಲಸ); ಸದಿಶ ಗುಣಲಬ್ಧ ಎರಡಕ್ಕೂ ಲಂಬವಾದ ಸದಿಶ (ವಿಸ್ತೀರ್ಣ, ಟಾರ್ಕ್)",
  "idea":"ಎರಡು ಸದಿಶಗಳನ್ನು ಎರಡು ರೀತಿಯಲ್ಲಿ ಗುಣಿಸುತ್ತೇವೆ. ಅದಿಶ ಗುಣಲಬ್ಧ a·b = |a||b| cos θ ಅವು ಎಷ್ಟು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿವೆ ಎಂದು ಅಳೆಯುತ್ತದೆ. ಸದಿಶ ಗುಣಲಬ್ಧ a × b ಯ ಪರಿಮಾಣ |a||b| sin θ, ಅವು ರಚಿಸುವ ಸಮಾಂತರ ಚತುರ್ಭುಜದ ವಿಸ್ತೀರ್ಣ; ಅದು ಎರಡಕ್ಕೂ ಲಂಬವಾಗಿರುತ್ತದೆ.",
  "p.ax":"a₁ (a ಯ x-ಭಾಗ)","p.ay":"a₂ (a ಯ y-ಭಾಗ)","p.bx":"b₁ (b ಯ x-ಭಾಗ)","p.by":"b₂ (b ಯ y-ಭಾಗ)",
  "ex.mower":"🌱 ಹುಲ್ಲು ಕತ್ತರಿಸುವ ಯಂತ್ರವನ್ನು ಓರೆಯಾಗಿ ತಳ್ಳುವುದು","ex.spanner":"🔧 ಸ್ಪ್ಯಾನರ್‌ನಿಂದ ಬೋಲ್ಟ್ ತಿರುಗಿಸುವುದು","ex.plot":"🌾 ಸಮಾಂತರ ಚತುರ್ಭುಜ ಹೊಲದ ವಿಸ್ತೀರ್ಣ","ex.flight":"🛫 ಎರಡು ವಿಮಾನ ಮಾರ್ಗಗಳ ನಡುವಿನ ಕೋನ",
  "mower.a":"ಬಲ F","mower.b":"ಸ್ಥಾನಪಲ್ಲಟ d","spanner.a":"ತೋಳು r","spanner.b":"ತಳ್ಳು F","plot.a":"ಬಾಹು 1","plot.b":"ಬಾಹು 2","flight.a":"ಮಾರ್ಗ 1","flight.b":"ಮಾರ್ಗ 2",
  "v.th":"a ಮತ್ತು b ನಡುವಿನ ಕೋನ θ","v.proj":"a ಮೇಲೆ b ಯ ಪ್ರಕ್ಷೇಪ","v.area":"ಸಮಾಂತರ ಚತುರ್ಭುಜದ ವಿಸ್ತೀರ್ಣ |a × b|",
  "d.acw":"ಅಪ್ರದಕ್ಷಿಣ (a × b ಪುಟದಿಂದ ಹೊರಕ್ಕೆ)","d.cw":"ಪ್ರದಕ್ಷಿಣ (a × b ಪುಟದ ಒಳಕ್ಕೆ)","d.par":"ತಿರುಗುವಿಕೆ ಇಲ್ಲ: a ಮತ್ತು b ಸಮಾಂತರ",
  "t1":"a·b = a₁b₁ + a₂b₂ = ({ax})({bx}) + ({ay})({by}) = {dot}. |a| = {A}, |b| = {B} ಆದ್ದರಿಂದ cos θ = a·b ÷ (|a||b|) = {cos}, ಅಂದರೆ θ = {th}°.",
  "t2":"a × b = (a₁b₂ − a₂b₁) k = {cr} k. ಇದರ ಪರಿಮಾಣ |a||b| sin θ = {area}, ಇದು a ಮತ್ತು b ಮೇಲಿನ ಸಮಾಂತರ ಚತುರ್ಭುಜದ ವಿಸ್ತೀರ್ಣ. a ಯಿಂದ b ಕಡೆಗೆ ತಿರುಗುವಿಕೆ {dir}.",
  "t3.mower":"ಕೇಳಿ: ತಳ್ಳು {A} N, ಯಂತ್ರ {B} m ಚಲಿಸುತ್ತದೆ, ಆದರೂ ಕೆಲಸ {dot} J ಮಾತ್ರ. ತಳ್ಳುವಿಕೆಯ ಯಾವ ಭಾಗ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ?",
  "t3.spanner":"ಕೇಳಿ: ಸ್ಪ್ಯಾನರ್‌ಗೆ 90° ಯಲ್ಲಿ ತಳ್ಳುವುದು ಏಕೆ ಉತ್ತಮ? ಸ್ಪ್ಯಾನರ್ ಉದ್ದಕ್ಕೂ ತಳ್ಳಿದರೆ r × F ಎಷ್ಟು?",
  "t3.plot":"ಕೇಳಿ: ಬಾಹುಗಳು {A} m ಮತ್ತು {B} m. ವಿಸ್ತೀರ್ಣ {area} m² ಏಕೆ, ನೇರವಾಗಿ {A} × {B} ಏಕೆ ಅಲ್ಲ?",
  "t3.flight":"ಕೇಳಿ: a·b = 0 ಆದರೆ ಮಾರ್ಗಗಳ ನಡುವಿನ ಕೋನ ಎಷ್ಟು? ಋಣ a·b ಏನು ಹೇಳುತ್ತದೆ?",
  "t4.mower":"ಕೆಲಸ ಒಂದು ಅದಿಶ ಗುಣಲಬ್ಧ: W = F·d. ಚಲನೆಯ ದಿಕ್ಕಿನ ಭಾಗ F cos θ = {pf} N ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ಉಳಿದದ್ದು ಯಂತ್ರವನ್ನು ಹುಲ್ಲಿಗೆ ಒತ್ತುತ್ತದೆ.",
  "t4.spanner":"ಟಾರ್ಕ್ ಒಂದು ಸದಿಶ ಗುಣಲಬ್ಧ: τ = r × F = {cr} k N·m. ಉದ್ದದ ಸ್ಪ್ಯಾನರ್ ಅದೇ ತಳ್ಳುವಿಕೆಯಿಂದ ಹೆಚ್ಚು ಟಾರ್ಕ್ ಕೊಡುತ್ತದೆ.",
  "t4.plot":"ಸರ್ವೇಯರ್‌ಗಳು ಎರಡು ಬಾಹು ಸದಿಶಗಳಿಂದ ಹೊಲದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ: ವಿಸ್ತೀರ್ಣ = |a × b|. ಅದೇ ಎರಡು ಬಾಹುಗಳ ತ್ರಿಭುಜಕ್ಕೆ ಅರ್ಧ: {half} m².",
  "t4.flight":"ವಿಮಾನ ಸಂಚಾರ ನಿಯಂತ್ರಣ ಅದಿಶ ಗುಣಲಬ್ಧದಿಂದ ಮಾರ್ಗಗಳ ನಡುವಿನ ಕೋನ ಕಂಡುಹಿಡಿಯುತ್ತದೆ: ಇಲ್ಲಿ {th}°. 90° ಮಾರ್ಗಗಳಿಗೆ a·b = 0.",
  "q1":"ಬೋರ್ಡ್ ಮೇಲೆ: a = {a}, b = {b}. a·b, a ಮತ್ತು b ನಡುವಿನ ಕೋನ θ, a ಮೇಲೆ b ಯ ಪ್ರಕ್ಷೇಪ ಮತ್ತು a × b ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.zero":"ಒಂದು ಸದಿಶ ಶೂನ್ಯ, ಆದ್ದರಿಂದ ಕೋನ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗದು",
  "q2":"ಬಲ F = ({F}) N ಒಂದು ಪೆಟ್ಟಿಗೆಯನ್ನು d = ({d}) m ಸ್ಥಾನಪಲ್ಲಟ ಮಾಡುತ್ತದೆ. ಮಾಡಿದ ಕೆಲಸ W = F·d ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"a = {a} ಮೇಲೆ b = {b} ಯ ಪ್ರಕ್ಷೇಪ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ತ್ರಿಭುಜಾಕಾರದ ಹೊಲದ ಎರಡು ಬಾಹುಗಳು a = {a}, b = {b} (m ನಲ್ಲಿ). ಅದರ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ = ½ |a × b| = {v}",
  "c.proj":"ಪ್ರಕ್ಷೇಪ","c.area":"ವಿಸ್ತೀರ್ಣ","c.acw":"ಅಪ್ರದಕ್ಷಿಣ","c.cw":"ಪ್ರದಕ್ಷಿಣ","c.par":"ಸಮಾಂತರ",
  "p.m":"ಗುಣಲಬ್ಧ","p.az":"a: z (ಪೆಟ್ಟಿಗೆ)","p.bz":"b: z (ಪೆಟ್ಟಿಗೆ)",
  "p.cx":"c: x (ಪೆಟ್ಟಿಗೆ)","p.cy":"c: y (ಪೆಟ್ಟಿಗೆ)","p.cz":"c: z (ಪೆಟ್ಟಿಗೆ)",
  "v.vol":"ಸಮಾಂತರ ಷಣ್ಮುಖಿಯ ಘನಫಲ","v.cop":"a, b, c","c.copy":"ಏಕತಲೀಯ ([a b c] = 0)",
  "c.copn":"ಏಕತಲೀಯವಲ್ಲ","c.m1":"ಅದಿಶ ತ್ರಿಗುಣಲಬ್ಧ [a b c]","tp1":"ಅದಿಶ ತ್ರಿಗುಣಲಬ್ಧ: [a b c] = a·(b × c). ಇಲ್ಲಿ b × c = {bc}, ಆದ್ದರಿಂದ [a b c] = {tp}. ಇದು a, b, c ಸಾಲುಗಳಿರುವ ನಿರ್ಧಾರಕಕ್ಕೆ ಸಮ.",
  "tp2":"|[a b c]| ಎಂದರೆ a, b, c ಮೇಲೆ ನಿರ್ಮಿಸಿದ ಸಮಾಂತರ ಷಣ್ಮುಖಿಯ ಘನಫಲ: ಪಾದದ ವಿಸ್ತೀರ್ಣ |a × b| = {base}, ಘನಫಲ {vol}.","tp3":"[a b c] = 0 ಆದರೆ ಪೆಟ್ಟಿಗೆ ಚಪ್ಪಟೆ: a, b, c ಏಕತಲೀಯ. ಎರಡು ಸದಿಶಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿದರೆ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ; ಚಕ್ರೀಯವಾಗಿ ತಿರುಗಿಸಿದರೆ ಬದಲಾಗದು: [a b c] = [b c a] = [c a b].","tp4":"ಕೇಳಿ: ಮೇಲಿನ ಮುಖವನ್ನು ಪಕ್ಕಕ್ಕೆ ಸರಿಸಿ (ಪಾದದುದ್ದಕ್ಕಿನ c ಯ ಭಾಗಗಳನ್ನು ಮಾತ್ರ ಬದಲಿಸಿ). ಘನಫಲ {vol} ಏಕೆ ಬದಲಾಗುವುದಿಲ್ಲ?",
  "tq1":"ಫಲಕದಲ್ಲಿ: a = {a}, b = {b}, c = {c}. [a b c] ಮತ್ತು ಅವುಗಳ ಮೇಲಿನ ಪೆಟ್ಟಿಗೆಯ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.","tq2":"ಅಂಚುಗಳು a = {a}, b = {b}, c = {c} ಇರುವ ಸಮಾಂತರ ಷಣ್ಮುಖಿಯ ಘನಫಲ ಕಂಡುಹಿಡಿಯಿರಿ.","ts2":"[a b c] = a, b, c ಸಾಲುಗಳಿರುವ ನಿರ್ಧಾರಕ",
  "tq3":"ಸದಿಶಗಳು a = {a}, b = {b}, c = {c} ಏಕತಲೀಯವೇ?","ts3":"[a b c] = 0 ಆದಾಗ ಮಾತ್ರ ಏಕತಲೀಯ","tq4":"a = {a}, b = {b}, c = {c} ಏಕತಲೀಯವಾಗಲು λ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; dcb = route boost; dn = "below / downward" (a push angled down)
kw:{
  en:{law:["scalar triple product","triple product","dot product","cross product","scalar product","vector product","projection of","a·b","a × b"],
    ex:{mower:["lawn mower","mower","lawnmower"],spanner:["spanner","wrench","bolt"],plot:["parallelogram plot","farm plot","plot","field"],flight:["flight path","flight","aircraft"]},
    param:{},
    tpw:["triple product","box product","parallelepiped","[a b c]","coplanar"],dcb:["dot product","cross product","scalar product","vector product","projection of"],dn:["below","down"]},
  es:{law:["producto triple","producto escalar","producto vectorial","producto punto","producto cruz","proyección de"],
    ex:{mower:["cortacésped","cortadora de césped","podadora"],spanner:["llave inglesa","llave","perno","tuerca"],plot:["parcela","terreno","paralelogramo"],flight:["ruta de vuelo","rutas de vuelo","vuelo"]},
    param:{},
    tpw:["triple","paralelepípedo","coplanar"],dcb:["producto escalar","producto vectorial","producto punto","producto cruz"],dn:["abajo","debajo"]},
  hi:{law:["अदिश त्रिक गुणनफल","अदिश गुणनफल","सदिश गुणनफल","बिंदु गुणनफल"],
    ex:{mower:["घास काटने","लॉन मोवर"],spanner:["पाना","स्पैनर","बोल्ट"],plot:["भूखंड","समांतर चतुर्भुज","खेत"],flight:["उड़ान","विमान"]},
    param:{},
    tpw:["त्रिक गुणनफल","षट्फलक","समतलीय"],dcb:["अदिश गुणनफल","सदिश गुणनफल","बिंदु गुणनफल"],dn:["नीचे"]},
  te:{law:["అదిశ త్రిక లబ్ధ","అదిశ లబ్ధ","సదిశ లబ్ధ"],
    ex:{mower:["గడ్డి కోసే","లాన్ మూవర్"],spanner:["స్పానర్","బోల్టు"],plot:["పొలం","సమాంతర చతుర్భుజ"],flight:["విమాన మార్గ","విమాన"]},
    param:{},
    tpw:["త్రిక లబ్ధ","షడ్ముఖి","సతలీయ"],dcb:["అదిశ లబ్ధ","సదిశ లబ్ధ"],dn:["కిందికి","క్రిందికి"]},
  ta:{law:["முப்பெருக்க","திசையிலிப் பெருக்க","வெக்டர் பெருக்க","புள்ளிப் பெருக்க","குறுக்குப் பெருக்க","வீழல்"],
    ex:{mower:["புல் வெட்டும்"],spanner:["ஸ்பானர்","போல்ட்"],plot:["இணைகர வயல்","வயல்","இணைகர"],flight:["விமானப் பாதை","விமான"]},
    param:{},
    tpw:["முப்பெருக்க","இணைகரத் திண்ம","ஒரே தளத்தில்"],dcb:["திசையிலிப் பெருக்க","வெக்டர் பெருக்க","புள்ளிப் பெருக்க","குறுக்குப் பெருக்க"],dn:["கீழ்நோக்கி","கீழே"]},
  kn:{law:["ತ್ರಿಗುಣಲಬ್ಧ","ಅದಿಶ ಗುಣಲಬ್ಧ","ಸದಿಶ ಗುಣಲಬ್ಧ"],
    ex:{mower:["ಹುಲ್ಲು ಕತ್ತರಿಸುವ"],spanner:["ಸ್ಪ್ಯಾನರ್","ಬೋಲ್ಟ್"],plot:["ಹೊಲ","ಸಮಾಂತರ ಚತುರ್ಭುಜ"],flight:["ವಿಮಾನ ಮಾರ್ಗ","ವಿಮಾನ"]},
    param:{},
    tpw:["ತ್ರಿಗುಣಲಬ್ಧ","ಷಣ್ಮುಖಿ","ಏಕತಲೀಯ"],dcb:["ಅದಿಶ ಗುಣಲಬ್ಧ","ಸದಿಶ ಗುಣಲಬ್ಧ"],dn:["ಕೆಳಗೆ","ಕೆಳಮುಖ"]}
}
});
})(window.TB);
