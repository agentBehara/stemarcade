// Transformations (reflection, rotation, translation, enlargement) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='transform', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const OPS=['↔','↕','↻90°','↺90°','↻180°','→','×k'], KEY={'↔':'ry','↕':'rx','↻90°':'r90','↺90°':'r270','↻180°':'r180','→':'t','×k':'e'};
const nz=v=>{ v=Math.round(v*100)/100; return v===0?0:v; };
const F=v=>fmt(nz(v)).replace('-','−');
const P=(x,y)=>`(${F(x)}, ${F(y)})`;
const LBL='ABCDEF';
const OPS2=['—','↔','↕','↻90°','↺90°','↻180°','→'];   // optional second move (a sequence of rigid motions)
// the image of a point, and the in-between move (f = 0 … 1) used by the animation
function img(o,x,y){ switch(o.op){ case '↔': return [-x,y]; case '↕': return [x,-y]; case '↻90°': return [y,-x]; case '↺90°': return [-y,x]; case '↻180°': return [-x,-y];
  case '×k': return [o.k*x,o.k*y]; default: return [x+o.dx,y+o.dy]; } }
function mat(o,f){ // [a,b,c,d,e,f] for (x,y) → (a x + c y + e, b x + d y + f)
  switch(o.op){ case '↔': return [1-2*f,0,0,1,0,0]; case '↕': return [1,0,0,1-2*f,0,0];
    case '↻90°': case '↺90°': case '↻180°': { const a=(o.op==='↻90°'?-90:o.op==='↺90°'?90:-180)*f*RAD, C=Math.cos(a), S=Math.sin(a); return [C,S,-S,C,0,0]; }
    case '×k': { const s=1+(o.k-1)*f; return [s,0,0,s,0,0]; }
    default: return [1,0,0,1,o.dx*f,o.dy*f]; } }
const PTS={kite:[[1,1],[2,3],[1,4],[0,3]],tiles:[[1,1],[3,1],[3,2],[2,2],[2,3],[1,3]],photo:[[1,1],[4,1],[4,3],[1,3]],sofa:[[-4,-3],[-1,-3],[-1,-2],[-4,-2]],stencil:[[1,1],[3,1],[3,2],[2,3],[1,2]]};
TB.topic({
id:ID, subj:'math', ord:64, short:"(x, y) → (x′, y′)",
hint:[],
// transformation words (reflect / rotate / translate / enlarge, x-axis, origin, floor plan …) in a shape-on-a-grid prompt; not light rays, moments or symmetry
route:[{re:'^\\s*(அச்சு|ಅಚ್ಚು):|stencil|plantilla de arte|स्टेंसिल|స్టెన్సిల్',s:24},{re:'^(?!.*(symmetr|simetr|सममित|సౌష్ఠవ|సమరూపత|சமச்சீர்|ಸಮಮಿತ|moment|torque|light|ray |rays|mirror at|lens|sound|echo|graph))(?:.*?)(transformation|transformaci|रूपांतरण|రూపాంతర|உருமாற்ற|ರೂಪಾಂತರ|reflect the|reflect a |reflect p|reflection in|refleja|rotate the|rotate a |rotate p|gira el|gira la|translate|translation|trasla|enlarge the|enlarge a |enlarge p|enlargement|amplía)',s:6},{kw:'trw',s:8}],
formula:'P(x, y) → P′(x′, y′)',
params:{ m:{l:'p.m',choice:OPS}, dx:{l:'p.dx',u:'',min:-5,max:5,step:1}, dy:{l:'p.dy',u:'',min:-5,max:5,step:1}, k:{l:'p.k',u:'',min:0.5,max:2.5,step:0.5}, m2:{l:'p.m2',choice:OPS2} },
examples:[
  {id:'kite',set:{m:'↔',dx:3,dy:-2,k:2,m2:'—'}},
  {id:'tiles',set:{m:'↻90°',dx:2,dy:1,k:2,m2:'—'}},
  {id:'photo',set:{m:'×k',dx:1,dy:1,k:2,m2:'—'}},
  {id:'sofa',set:{m:'→',dx:5,dy:3,k:1.5,m2:'—'}},
  {id:'stencil',set:{m:'↻90°',dx:2,dy:-1,k:1,m2:'↔'}}
],
calc(p){ const op=OPS.includes(p.m)?p.m:'→', dx=clamp(Math.round(+p.dx||0),-5,5), dy=clamp(Math.round(+p.dy||0),-5,5), k=clamp(Math.round((+p.k||1)*2)/2,0.5,2.5), key=KEY[op];
  const rule={ry:'(x, y) → (−x, y)',rx:'(x, y) → (x, −y)',r90:'(x, y) → (y, −x)',r270:'(x, y) → (−y, x)',r180:'(x, y) → (−x, −y)',
    t:`(x, y) → (x ${dx<0?'−':'+'} ${Math.abs(dx)}, y ${dy<0?'−':'+'} ${Math.abs(dy)})`,e:`(x, y) → (${F(k)}x, ${F(k)}y)`}[key];
  const op2=OPS2.includes(p.m2)&&p.m2!=='—'?p.m2:null, r2=op2?{op:op2,dx,dy,k:1,key:KEY[op2]}:null;
  return {op,dx,dy,k,key,rule,rigid:key!=='e',k2:k*k,r2}; },
vals(p,r,ex){ const pts=PTS[ex.id]||PTS.kite, a=pts[0], b=img(r,a[0],a[1]);
  return [[tx('v.m'),tx('m.'+r.key,{dx:F(r.dx),dy:F(r.dy),k:F(r.k)})],[tx('v.rule'),r.rule],['A → A′',P(a[0],a[1])+' → '+P(b[0],b[1])],
    [tx('v.size'),r.rigid?tx('v.cong'):tx('v.sim',{k:F(r.k),k2:F(r.k2)})]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], pts=PTS[ex.id]||PTS.kite, a=pts[0], b=img(r,a[0],a[1]), k=F(r.k);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const mv=(x,y)=>{ if(x===0&&y===0) return S('mvO'); const ax=Math.abs(x), xs=x?S((x<0?'mvL':'mvR')+(ax===1?'1':''),{n:F(ax)}):'', ys=y?S(y<0?'mvD':'mvU',{n:F(Math.abs(y))}):''; return x&&y?S('mvAnd',{a:xs,b:ys}):xs||ys; };
  const id=['kite','tiles','photo','sofa','stencil'].includes(ex.id)?ex.id:'other';
  out.push(S('intro.'+id,{P:P(a[0],a[1]),mv:mv(a[0],a[1])}));
  out.push(r.key==='t'?S('idea.t',{mv:r.dx||r.dy?mv(r.dx,r.dy):S('mv0')}):r.key==='e'?S('idea.e',{k}):S('idea.'+r.key));
  out.push(r.key==='t'&&r.dx===0&&r.dy===0?S('still',{B:P(b[0],b[1])}):S('goes',{A:P(a[0],a[1]),B:P(b[0],b[1])}));
  out.push(r.rigid?S('rigid'):r.k===1?S('k1'):S(r.k<1?'shrink':'grow',{k,k2:F(r.k2)}));
  if(r.r2){ const c2=img(r.r2,b[0],b[1]), n2=r.r2.key==='t'?S('n2.t',{dx:F(r.dx),dy:F(r.dy)}):S('n2.'+r.r2.key);
    out.push(S('second',{n2,B:P(b[0],b[1]),C:P(c2[0],c2[1])})); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const pts=PTS[ex.id]||PTS.kite, a=pts[0], b=img(r,a[0],a[1]);
  const o={name:tx('m.'+r.key,{dx:F(r.dx),dy:F(r.dy),k:F(r.k)}),rule:r.rule,a:P(a[0],a[1]),b:P(b[0],b[1]),k:F(r.k),k2:F(r.k2),dx:F(r.dx),dy:F(r.dy),
    inv:tx('inv.'+r.key,{dx:F(-r.dx),dy:F(-r.dy),k:F(1/r.k)})};
  const T=[tx('t1',o),tx(r.rigid?'t2r':'t2e',o),tx('t3',o),tx('t4.'+ex.id,o)];
  if(r.r2){ const c2=img(r.r2,b[0],b[1]); T.push(tx('t5',{n1:o.name,n2:tx('m.'+r.r2.key,{dx:F(r.dx),dy:F(r.dy),k:'1'}),a:o.a,b:o.b,c:P(c2[0],c2[1]),i1:o.inv,i2:tx('inv.'+r.r2.key,{dx:F(-r.dx),dy:F(-r.dy),k:'1'})})); }
  T.push(tx('t6')); return T; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%6)/6, g=fin?1:clamp((ph-0.15)/0.5,0,1), f=g*g*(3-2*g), ox=245, oy=270, pts=PTS[ex.id]||PTS.kite, im1=pts.map(q=>img(r,q[0],q[1])), im=r.r2?im1.map(q=>img(r.r2,q[0],q[1])):im1;
  const G=Math.max(6,Math.ceil(Math.max(...pts.concat(im).map(q=>Math.max(Math.abs(q[0]),Math.abs(q[1])))))+1), u=210/G, st=G>8?4:2;
  const X=x=>ox+x*u, Y=y=>oy-y*u;
  c.save();
  // the grid, tinted for the example
  c.fillStyle={kite:'rgba(129,212,250,0.18)',tiles:'rgba(255,224,178,0.16)',photo:'rgba(206,147,216,0.14)',sofa:'rgba(255,255,255,0.10)'}[ex.id]||'rgba(255,255,255,0.1)';
  c.fillRect(X(-G),Y(G),2*G*u,2*G*u);
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); for(let i=-G;i<=G;i++){ c.moveTo(X(i),Y(-G)); c.lineTo(X(i),Y(G)); c.moveTo(X(-G),Y(i)); c.lineTo(X(G),Y(i)); } c.stroke();
  if(ex.id==='sofa'){ c.strokeStyle='#8d6e63'; c.lineWidth=8; c.strokeRect(X(-G),Y(G),2*G*u,2*G*u); c.fillStyle=THEME.sky; c.fillRect(X(G-4),Y(G)-4,3*u,8); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(-G),Y(0)); c.lineTo(X(G),Y(0)); c.moveTo(X(0),Y(-G)); c.lineTo(X(0),Y(G)); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top';
  for(let i=-G+1;i<=G-1;i++){ if(i%st) continue; if(!i) continue; c.fillText(String(i).replace('-','−'),X(i),Y(0)+3); c.textAlign='right'; c.textBaseline='middle'; c.fillText(String(i).replace('-','−'),X(0)-4,Y(i)); c.textAlign='center'; c.textBaseline='top'; }
  c.fillText('x',X(G)-8,Y(0)+3); c.textAlign='left'; c.fillText('y',X(0)+5,Y(G)+2);
  // mirror line / centre / vector / rays
  if(r.key==='ry'||r.key==='rx'){ c.strokeStyle=THEME.force; c.lineWidth=5; c.setLineDash([12,7]); c.beginPath(); if(r.key==='ry'){ c.moveTo(X(0),Y(-G)); c.lineTo(X(0),Y(G)); } else { c.moveTo(X(-G),Y(0)); c.lineTo(X(G),Y(0)); } c.stroke(); c.setLineDash([]); }
  // the object, drawn in grid units through a canvas transform
  const shape=(M,al,M2)=>{ c.save(); c.globalAlpha=al; c.translate(ox,oy); c.scale(u,-u); if(M2) c.transform(M2[0],M2[1],M2[2],M2[3],M2[4],M2[5]); c.transform(M[0],M[1],M[2],M[3],M[4],M[5]); c.lineJoin='round';
    const path=()=>{ c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); };
    if(ex.id==='kite'){ path(); c.fillStyle='#e53935'; c.fill(); c.strokeStyle='#ffeb3b'; c.lineWidth=0.08; c.beginPath(); c.moveTo(1,1); c.lineTo(1,4); c.moveTo(0,3); c.lineTo(2,3); c.stroke();
      c.strokeStyle='#ffeb3b'; c.lineWidth=0.06; c.beginPath(); c.moveTo(1,1); c.quadraticCurveTo(1.4,0.4,0.9,-0.2); c.stroke(); c.fillStyle='#43a047'; [[1.25,0.55],[0.95,-0.15]].forEach(([a,b])=>{ c.beginPath(); c.moveTo(a-0.2,b+0.12); c.lineTo(a+0.2,b-0.12); c.lineTo(a+0.2,b+0.12); c.lineTo(a-0.2,b-0.12); c.fill(); }); }
    else if(ex.id==='tiles'){ path(); c.fillStyle='#26a69a'; c.fill(); c.strokeStyle='#004d40'; c.lineWidth=0.06; c.beginPath(); c.moveTo(2,1); c.lineTo(2,2); c.moveTo(1,2); c.lineTo(2,2); c.stroke(); c.fillStyle='#ffca28'; c.beginPath(); c.arc(1.5,1.5,0.18,0,7); c.fill(); }
    else if(ex.id==='photo'){ path(); c.fillStyle='#81d4fa'; c.fill(); c.fillStyle='#fdd835'; c.beginPath(); c.arc(3.3,2.4,0.3,0,7); c.fill(); c.fillStyle='#388e3c'; c.beginPath(); c.moveTo(1,1); c.lineTo(2,2.4); c.lineTo(2.7,1.6); c.lineTo(3.2,2); c.lineTo(4,1); c.closePath(); c.fill(); }
    else if(ex.id==='stencil'){ path(); c.fillStyle='#ab47bc'; c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.arc(2,1.8,0.3,0,7); c.fill(); }
    else { path(); c.fillStyle='#8d6e63'; c.fill(); c.fillStyle='#bcaaa4'; c.fillRect(-3.8,-2.9,1.3,0.6); c.fillRect(-2.4,-2.9,1.2,0.6); c.fillStyle='#5d4037'; c.fillRect(-4,-2.25,3,0.25); }
    path(); c.strokeStyle=THEME.ink; c.lineWidth=0.08; c.stroke(); c.restore(); };
  shape([1,0,0,1,0,0],0.35);
  let M=mat(r,f);
  if(r.r2){ const g2=fin?1:clamp((ph-0.62)/0.3,0,1), f2=g2*g2*(3-2*g2), M1=mat(r,1); if(f>=1){ shape(M1,0.5); M=M1; } shape(M,1,f>=1?mat(r.r2,f2):null); if(f>=1) M=[M1,mat(r.r2,f2)]; }
  else shape(M,1);
  const MM=Array.isArray(M[0])?M:null; if(MM){ const A=MM[0], B=MM[1]; M=[B[0]*A[0]+B[2]*A[1],B[1]*A[0]+B[3]*A[1],B[0]*A[2]+B[2]*A[3],B[1]*A[2]+B[3]*A[3],B[0]*A[4]+B[2]*A[5]+B[4],B[1]*A[4]+B[3]*A[5]+B[5]]; }
  const cur=pts.map(q=>[M[0]*q[0]+M[2]*q[1]+M[4],M[1]*q[0]+M[3]*q[1]+M[5]]);
  if(r.key==='t') arrow(c,X(pts[0][0]),Y(pts[0][1]),X(cur[0][0]),Y(cur[0][1]),THEME.vel,'',4);
  if(r.key==='e'){ c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.setLineDash([5,5]); c.beginPath(); im.forEach(q=>{ c.moveTo(X(0),Y(0)); c.lineTo(X(q[0]),Y(q[1])); }); c.stroke(); c.setLineDash([]); }
  if(r.key[0]==='r'&&r.key!=='rx'&&r.key!=='ry'){ const a0=Math.atan2(pts[0][1],pts[0][0]), R0=Math.hypot(pts[0][0],pts[0][1])*u, sw=(r.key==='r90'?-90:r.key==='r270'?90:-180)*RAD*f;
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(X(0),Y(0),R0,-a0,-(a0+sw),sw>0); c.stroke(); }
  if(r.key[0]==='r'||r.key==='e'){ c.fillStyle=THEME.force; c.beginPath(); c.arc(X(0),Y(0),6,0,7); c.fill(); label(c,'O',X(0)-14,Y(0)+14,THEME.force,14); }
  // vertex names
  pts.forEach((q,i)=>{ c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(LBL[i],clamp(X(q[0])+(q[0]>=0?-10:10),40,450),clamp(Y(q[1])+(q[1]>=0?10:-10),62,478)); });
  if(f>=1){ im.forEach((q,i)=>label(c,LBL[i]+'′',clamp(X(q[0])+12,40,456),clamp(Y(q[1])-12,62,478),THEME.good,13)); }
  // right panel
  const lines=[tx('m.'+r.key,{dx:F(r.dx),dy:F(r.dy),k:F(r.k)})+(r.r2?' → '+tx('m.'+r.r2.key,{dx:F(r.dx),dy:F(r.dy),k:'1'}):''),r.rule]; pts.slice(0,4).forEach((q,i)=>{ const b=im[i]; lines.push(LBL[i]+P(q[0],q[1])+' → '+LBL[i]+'′'+P(b[0],b[1])); });
  lines.push(r.rigid?tx('v.cong'):tx('v.sim',{k:F(r.k),k2:F(r.k2)}));
  readout(c,lines,490,40);
  label(c,tx('ex.'+ex.id),490,330,THEME.gold,17,'left');
  label(c,tx(f>=1?'c.done':'c.move'),490,370,f>=1?THEME.good:THEME.vel,15,'left');
  c.restore();
},
problems(p,r,ex){
  const pts=PTS[ex.id]||PTS.kite, a=pts[0], b=img(r,a[0],a[1]), nm=tx('m.'+r.key,{dx:F(r.dx),dy:F(r.dy),k:F(r.k)});
  const cur={from:true,q:tx('q1',{name:nm,a:P(a[0],a[1])}),steps:[tx('s1a',{rule:r.rule}),`x = ${F(a[0])}, y = ${F(a[1])}  ⇒  A′ = ${P(b[0],b[1])}`],ans:'A′'+P(b[0],b[1])};
  const ax=pick(['x','y']), x2=pick([-6,-5,-4,-3,-2,2,3,4,5,6]), y2=rint(-6,6), b2=ax==='x'?[x2,-y2]:[-x2,y2];
  const q2={q:tx('q2',{ax,p:P(x2,y2)}),steps:[tx('s1a',{rule:ax==='x'?'(x, y) → (x, −y)':'(x, y) → (−x, y)'}),`P′ = ${P(b2[0],b2[1])}`],ans:'P′'+P(b2[0],b2[1])};
  const x3=rint(-5,5), y3=rint(-5,5), a3=pick([-4,-3,-2,2,3,4,5]), c3=pick([-4,-3,-2,-1,1,2,3]);
  const q3={q:tx('q3',{p:P(x3,y3),a:F(a3),b:F(c3)}),steps:[`x′ = ${F(x3)} + (${F(a3)}) = ${F(x3+a3)}`,`y′ = ${F(y3)} + (${F(c3)}) = ${F(y3+c3)}`],ans:'P′'+P(x3+a3,y3+c3)};
  const w=rint(2,8), h=rint(2,6), k=pick([2,3,1.5,0.5,2.5]);
  const q4={q:tx('q4',{w,h,k:F(k)}),steps:[`${w} × ${F(k)} = ${F(w*k)},  ${h} × ${F(k)} = ${F(h*k)}`,tx('s4b',{k:F(k),k2:F(k*k)})],ans:tx('a4',{W:F(w*k),H:F(h*k),k2:F(k*k)})};
  const x5=rint(1,5), y5=rint(1,5), s5=pick([['↔','→'],['↻90°','↕'],['↕','↔'],['↻180°','→']]), A5={op:s5[0],dx:0,dy:0,k:1}, d5=pick([-3,-2,2,3]), B5={op:s5[1],dx:d5,dy:0,k:1}, p1=img(A5,x5,y5), p2=img(B5,p1[0],p1[1]);
  const n5=o=>tx('m.'+KEY[o.op],{dx:F(o.dx),dy:F(o.dy),k:'1'});
  const q5={q:tx('q5',{p:P(x5,y5),a:n5(A5),b:n5(B5)}),steps:[`${P(x5,y5)} → ${P(p1[0],p1[1])}`,`${P(p1[0],p1[1])} → ${P(p2[0],p2[1])}`,tx('s5')],ans:'P″'+P(p2[0],p2[1])};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, raw=x.raw;
  const th=(K.thenw||[]).map(w=>q.indexOf(w)).filter(i=>i>0).sort((a,b)=>a-b)[0];
  if(th>0){ const opOf=str=>{ const h=l=>x.has(str,K[l]); if(h('refl')) return h('xax')&&!h('yax')?'↕':'↔'; if(h('rot')) return /180/.test(str)?'↻180°':h('acw')?'↺90°':'↻90°'; if(h('tr')||h('right')||h('left')||h('up')||h('down')) return '→'; return null; };
    const o1=opOf(q.slice(0,th)), o2=opOf(q.slice(th)); if(o1&&o2&&o1!=='×k'){ setP('m',o1); setP('m2',o2,tx('p.m2')+': '+o2); nums.forEach(n=>{ n.kind='used'; }); return; } }
  const has=l=>x.has(q,K[l]);
  let op=null;
  if(has('refl')){ op=has('xax')&&!has('yax')?'↕':'↔'; }
  else if(has('rot')){ const an=nums.find(n=>n.kind==='angle'||[90,180,270].includes(n.v)); const v=an?an.v:90; if(an) an.kind='used';
    op=Math.abs(v-180)<1?'↻180°':(Math.abs(v-270)<1)!==has('acw')?'↺90°':'↻90°'; }
  else if(has('enl')){ op='×k'; }
  else if(has('tr')||has('right')||has('left')||has('up')||has('down')) op='→';
  if(op) setP('m',op);
  const cur=op||x.p.m;
  if(cur==='×k'){ const m=raw.match(/(?:factor|factor de|×|गुणक|కారకం|காரணி|ಅಂಶ)\s*(\d+(?:\.\d+)?)/i)||raw.match(/(\d+(?:\.\d+)?)\s*(?:times|veces|गुना|రెట్లు|மடங்கு|ಪಟ್ಟು)/i);
    let v=m?+m[1]:null; if(v==null){ const n=nums.find(n=>!n.kind&&n.v>=0.5&&n.v<=2.5); if(n){ v=n.v; n.kind='used'; } } else nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
    if(v!=null) setP('k',v); }
  if(cur==='→'){ const vm=raw.match(/\(\s*([-−]?\d+)\s*,\s*([-−]?\d+)\s*\)/);
    if(vm){ setP('dx',+vm[1].replace('−','-')); setP('dy',+vm[2].replace('−','-')); nums.forEach(n=>{ if(n.at>=vm.index&&n.at<vm.index+vm[0].length) n.kind='used'; }); return; }
    const lw=q, base=raw.toLowerCase();
    nums.forEach(n=>{ if(n.kind==='used') return; const w=' '+base.slice(n.at,n.at+24)+' '; let best=null, bi=99;
      [['right','dx',1],['left','dx',-1],['up','dy',1],['down','dy',-1]].forEach(([g,k,s])=>{ (K[g]||[]).forEach(word=>{ const i=w.indexOf(word); if(i>=0&&i<bi){ bi=i; best=[k,s]; } }); });
      if(best){ n.kind='used'; setP(best[0],best[1]*Math.abs(n.v)); } }); } },
tests:[
  ["en","reflect the kite in the y-axis","kite",{"m":"↔"}],
  ["en","kite design: reflection in the x-axis","kite",{"m":"↕"}],
  ["en","rotate the floor tile 90° clockwise about the origin","tiles",{"m":"↻90°"}],
  ["en","rotate the tile pattern 180° about the origin","tiles",{"m":"↻180°"}],
  ["en","enlarge the photo on the grid by scale factor 2.5 from the origin","photo",{"m":"×k","k":2.5}],
  ["en","floor plan: translate the sofa 4 squares left and 2 up","sofa",{"m":"→","dx":-4,"dy":2}],
  ["en","translation by (3, -2) on the grid, move the sofa","sofa",{"m":"→","dx":3,"dy":-2}],
  ["es","refleja la cometa en el eje y","kite",{"m":"↔"}],
  ["es","plano de la casa: traslada el sofá 3 a la derecha y 1 arriba","sofa",{"m":"→","dx":3,"dy":1}],
  ["hi","पतंग का y-अक्ष में परावर्तन","kite",{"m":"↔"}],
  ["hi","फ़र्श की टाइल को मूल बिंदु के परितः 180° घुमाइए","tiles",{"m":"↻180°"}],
  ["te","ఫోటోను మూలబిందువు నుండి స్కేలు కారకం 2 తో వ్యాకోచం చేయండి","photo",{"m":"×k","k":2}],
  ["ta","தள வரைபடத்தில் சோபாவை 2 அலகுகள் வலப்புறம், 3 அலகுகள் மேலே இடப்பெயர்ச்சி செய்க","sofa",{"m":"→","dx":2,"dy":3}],
  ["kn","ಟೈಲ್ ವಿನ್ಯಾಸವನ್ನು ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ 90° ತಿರುಗಿಸಿ","tiles",{"m":"↻90°"}],
  ["en","art stencil: rotate 90° clockwise about the origin, then reflect in the y-axis","stencil",{"m":"↻90°","m2":"↔"}],
  ["en","kite: reflect in the x-axis and then translate it on the grid","kite",{"m":"↕","m2":"→"}],
  ["es","plantilla de arte: gira 90° alrededor del origen, luego refleja en el eje y","stencil",{"m":"↻90°","m2":"↔"}],
  ["hi","स्टेंसिल: मूलबिंदु के परितः 90° घुमाइए, फिर y-अक्ष में परावर्तन","stencil",{"m":"↻90°","m2":"↔"}],
  ["te","స్టెన్సిల్: మూలబిందువు చుట్టూ 90° భ్రమణం, తర్వాత y-అక్షంలో పరావర్తనం","stencil",{"m":"↻90°","m2":"↔"}],
  ["ta","அச்சு: ஆதியைப் பொறுத்து 90° சுழற்சி, பின்னர் y-அச்சில் எதிரொளிப்பு","stencil",{"m":"↻90°","m2":"↔"}],
  ["kn","ಅಚ್ಚು: ಮೂಲಬಿಂದುವಿನ ಸುತ್ತ 90° ತಿರುಗಿಸಿ, ನಂತರ y-ಅಕ್ಷದಲ್ಲಿ ಪ್ರತಿಫಲನ","stencil",{"m":"↻90°","m2":"↔"}]
],
i18n:{
 en:{
   "sw.mvO":"right on O","sw.mv0":"0 squares","sw.mvL1":"1 square left","sw.mvL":"{n} squares left","sw.mvR1":"1 square right","sw.mvR":"{n} squares right","sw.mvD":"{n} down","sw.mvU":"{n} up","sw.mvAnd":"{a} and {b}","sw.intro.kite":"A kite design is drawn on a grid. Corner A is at {P}: {mv} from the centre point O (a minus sign means left or down).","sw.intro.tiles":"A tile shape is drawn on a grid. Corner A is at {P}: {mv} from the centre point O (a minus sign means left or down).","sw.intro.photo":"A photo is drawn on a grid. Corner A is at {P}: {mv} from the centre point O (a minus sign means left or down).","sw.intro.sofa":"A sofa on a floor plan is drawn on a grid. Corner A is at {P}: {mv} from the centre point O (a minus sign means left or down).","sw.intro.stencil":"An art stencil shape is drawn on a grid. Corner A is at {P}: {mv} from the centre point O (a minus sign means left or down).","sw.intro.other":"A shape is drawn on a grid. Corner A is at {P}: {mv} from the centre point O (a minus sign means left or down).","sw.idea.ry":"<b>Reflect</b> in the up-down line, like a mirror: every point flips to the other side, the same distance away. The across number turns into its opposite.","sw.idea.rx":"<b>Reflect</b> in the left-right line, like a lake mirror: every point flips to the other side, the same distance away. The up number turns into its opposite.","sw.idea.r90":"<b>Rotate</b> a quarter turn clockwise (the way clock hands go) around O: the up number becomes the across number, and the across number becomes the opposite of the up number.","sw.idea.r270":"<b>Rotate</b> a quarter turn anticlockwise (against the clock) around O: the opposite of the up number becomes the across number, and the across number becomes the up number.","sw.idea.r180":"<b>Rotate</b> a half turn around O: both numbers turn into their opposites.","sw.idea.t":"<b>Translate</b> means slide, with no turning: every point moves {mv}.","sw.idea.e":"<b>Enlarge</b> from O: multiply both numbers by the scale factor {k}.","sw.still":"Both slides are 0, so nothing moves: A stays at {B}.","sw.goes":"So A {A} goes to A′ (say \"A dash\", the new A) at <b>{B}</b>. Every other corner follows the same rule.","sw.rigid":"The new shape is the <b>same size and shape</b> (congruent: an exact copy), just moved or turned.","sw.k1":"Scale factor 1 changes nothing: the copy is the same size.","sw.grow":"Every length is multiplied by {k}, so the area is multiplied by {k} × {k} = {k2}. The angles stay the same (a <b>similar</b> shape).","sw.shrink":"Every length is multiplied by {k}, so the area is multiplied by {k} × {k} = {k2}. The angles stay the same (a <b>similar</b> shape); a factor below 1 shrinks it.","sw.n2.ry":"reflect in the up-down line","sw.n2.rx":"reflect in the left-right line","sw.n2.r90":"turn a quarter clockwise","sw.n2.r270":"turn a quarter anticlockwise","sw.n2.r180":"turn a half turn","sw.n2.t":"slide {dx} across, {dy} up","sw.second":"Then the second move ({n2}) takes A′ {B} to A″ {C}. This move keeps size and shape.","sw.try":"Try it: pick another transformation from the list and watch where the green-labelled corners A′, B′ … land.",
  "name":"Transformations: Reflection, Rotation, Translation, Enlargement",
  "fsub":"every point P(x, y) of the shape follows the same rule to its image P′; O = the origin (0, 0); rotations are about O",
  "idea":"A transformation moves every point of a shape by one rule. Reflections, rotations and translations keep the size and shape (congruent); an enlargement multiplies every length by the scale factor (similar).",
  "p.m":"transformation","p.dx":"move across (translation)","p.dy":"move up (translation)","p.k":"scale factor k (enlargement)",
  "ex.kite":"🪁 Kite design","ex.tiles":"🧱 Tile pattern","ex.photo":"🖼️ Photo resize","ex.sofa":"🛋️ Moving furniture plan",
  "m.ry":"reflection in the y-axis","m.rx":"reflection in the x-axis","m.r90":"rotation 90° clockwise about O","m.r270":"rotation 90° anticlockwise about O","m.r180":"rotation 180° about O",
  "m.t":"translation {dx} across, {dy} up","m.e":"enlargement, scale factor {k}, centre O",
  "v.m":"transformation","v.rule":"rule","v.size":"size and shape","v.cong":"same size and shape (congruent)","v.sim":"lengths × {k}, area × {k2} (similar)",
  "inv.ry":"the same reflection again","inv.rx":"the same reflection again","inv.r90":"a 90° turn anticlockwise","inv.r270":"a 90° turn clockwise","inv.r180":"another 180° turn",
  "inv.t":"a translation {dx} across, {dy} up","inv.e":"an enlargement with scale factor {k}",
  "t1":"{name}: every point follows the rule {rule}, so A{a} goes to A′{b}.",
  "t2r":"Lengths and angles do not change: the image is congruent to the shape, just in a new place or facing a new way.",
  "t2e":"Every length is multiplied by {k}, so the area is multiplied by {k2}; the angles stay the same, so the image is similar.",
  "t3":"Ask: which single move takes the image back to the start? ({inv})",
  "t4.kite":"Real life: kite makers draw one half and reflect it, so both sides match and the kite flies straight.",
  "t4.tiles":"Real life: floor patterns repeat one tile by rotations and translations, with no gaps.",
  "t4.photo":"Real life: resizing a photo is an enlargement; width and height must use the same scale factor or the picture stretches.",
  "t4.sofa":"Real life: sliding a sofa on a floor plan is a translation: every corner moves {dx} across and {dy} up.",
  "q1":"On the board: the {name} is applied to A{a}. Where is A′?","s1a":"Rule: {rule}",
  "q2":"Reflect P{p} in the {ax}-axis. Where is P′?",
  "q3":"Translate P{p} by {a} across and {b} up (negative means left or down). Where is P′?",
  "q4":"A photo {w} cm × {h} cm is enlarged with scale factor {k}. What is its new size, and how many times bigger is its area?","s4b":"Area × k² = × {k2}","a4":"{W} cm × {H} cm, area × {k2}",
  "c.move":"▶ moving the shape…","c.done":"✔ image drawn (′)",
  "p.m2":"then a second move","ex.stencil":"🎨 Art stencil: two moves in a row","t4.stencil":"Stencil art repeats a shape by turning and flipping it: each step is a rigid motion, so every copy is congruent.",
  "t5":"Sequence: first {n1}, then {n2}: A {a} → {b} → {c}. Every move is rigid, so the final image is congruent to the start. To undo it, do {i2}, then {i1}.",
  "t6":"Definitions: in a reflection the mirror line is the perpendicular bisector of each segment PP′; a rotation keeps every point the same distance from O and turns it through the same angle; a translation moves every point the same distance in the same direction.",
  "q5":"Point P{p} is moved by {a}, then by {b}. Where does it end up?","s5":"A sequence of rigid moves keeps lengths and angles: the image is congruent"
 },
 es:{
   "sw.mvO":"justo sobre O","sw.mv0":"0 cuadros","sw.mvL1":"1 cuadro a la izquierda","sw.mvL":"{n} cuadros a la izquierda","sw.mvR1":"1 cuadro a la derecha","sw.mvR":"{n} cuadros a la derecha","sw.mvD":"{n} hacia abajo","sw.mvU":"{n} hacia arriba","sw.mvAnd":"{a} y {b}","sw.intro.kite":"Un diseño de cometa está dibujado en una cuadrícula. La esquina A está en {P}: {mv} desde el punto central O (un signo menos significa izquierda o abajo).","sw.intro.tiles":"La forma de una baldosa está dibujada en una cuadrícula. La esquina A está en {P}: {mv} desde el punto central O (un signo menos significa izquierda o abajo).","sw.intro.photo":"Una foto está dibujada en una cuadrícula. La esquina A está en {P}: {mv} desde el punto central O (un signo menos significa izquierda o abajo).","sw.intro.sofa":"Un sofá en un plano de la casa está dibujado en una cuadrícula. La esquina A está en {P}: {mv} desde el punto central O (un signo menos significa izquierda o abajo).","sw.intro.stencil":"La forma de una plantilla de arte está dibujada en una cuadrícula. La esquina A está en {P}: {mv} desde el punto central O (un signo menos significa izquierda o abajo).","sw.intro.other":"Una figura está dibujada en una cuadrícula. La esquina A está en {P}: {mv} desde el punto central O (un signo menos significa izquierda o abajo).","sw.idea.ry":"<b>Refleja</b> en la línea vertical, como en un espejo: cada punto pasa al otro lado, a la misma distancia. El número horizontal se vuelve su opuesto.","sw.idea.rx":"<b>Refleja</b> en la línea horizontal, como en el espejo de un lago: cada punto pasa al otro lado, a la misma distancia. El número vertical se vuelve su opuesto.","sw.idea.r90":"<b>Gira</b> un cuarto de vuelta en sentido horario (como las agujas del reloj) alrededor de O: el número vertical pasa a ser el horizontal, y el horizontal pasa a ser el opuesto del vertical.","sw.idea.r270":"<b>Gira</b> un cuarto de vuelta en sentido antihorario (contra el reloj) alrededor de O: el opuesto del número vertical pasa a ser el horizontal, y el horizontal pasa a ser el vertical.","sw.idea.r180":"<b>Gira</b> media vuelta alrededor de O: los dos números se vuelven sus opuestos.","sw.idea.t":"<b>Trasladar</b> significa deslizar, sin girar: cada punto se mueve {mv}.","sw.idea.e":"<b>Amplía</b> desde O: multiplica los dos números por el factor de escala {k}.","sw.still":"Los dos deslizamientos son 0, así que nada se mueve: A se queda en {B}.","sw.goes":"Así que A {A} va a A′ (se dice \"A prima\", la nueva A) en <b>{B}</b>. Todas las demás esquinas siguen la misma regla.","sw.rigid":"La nueva figura tiene el <b>mismo tamaño y forma</b> (congruente: una copia exacta), solo movida o girada.","sw.k1":"El factor de escala 1 no cambia nada: la copia tiene el mismo tamaño.","sw.grow":"Cada longitud se multiplica por {k}, así que el área se multiplica por {k} × {k} = {k2}. Los ángulos no cambian (una figura <b>semejante</b>).","sw.shrink":"Cada longitud se multiplica por {k}, así que el área se multiplica por {k} × {k} = {k2}. Los ángulos no cambian (una figura <b>semejante</b>); un factor menor que 1 la achica.","sw.n2.ry":"reflejar en la línea vertical","sw.n2.rx":"reflejar en la línea horizontal","sw.n2.r90":"girar un cuarto en sentido horario","sw.n2.r270":"girar un cuarto en sentido antihorario","sw.n2.r180":"girar media vuelta","sw.n2.t":"deslizar {dx} a lo ancho, {dy} hacia arriba","sw.second":"Luego el segundo movimiento ({n2}) lleva A′ {B} a A″ {C}. Este movimiento conserva el tamaño y la forma.","sw.try":"Pruébalo: elige otra transformación de la lista y mira dónde caen las esquinas marcadas en verde A′, B′ …",
  "name":"Transformaciones: simetría axial, giro, traslación y homotecia",
  "fsub":"cada punto P(x, y) de la figura sigue la misma regla hasta su imagen P′; O = el origen (0, 0); los giros son alrededor de O",
  "idea":"Una transformación mueve cada punto de una figura con una misma regla. Reflexiones, giros y traslaciones conservan tamaño y forma (congruentes); una ampliación multiplica cada longitud por el factor de escala (semejantes).",
  "p.m":"transformación","p.dx":"mover a lo ancho (traslación)","p.dy":"mover hacia arriba (traslación)","p.k":"factor de escala k (ampliación)",
  "ex.kite":"🪁 Diseño de cometa","ex.tiles":"🧱 Patrón de baldosas","ex.photo":"🖼️ Cambiar el tamaño de una foto","ex.sofa":"🛋️ Plano para mover muebles",
  "m.ry":"reflexión en el eje y","m.rx":"reflexión en el eje x","m.r90":"giro de 90° horario alrededor de O","m.r270":"giro de 90° antihorario alrededor de O","m.r180":"giro de 180° alrededor de O",
  "m.t":"traslación {dx} a lo ancho, {dy} hacia arriba","m.e":"ampliación, factor de escala {k}, centro O",
  "v.m":"transformación","v.rule":"regla","v.size":"tamaño y forma","v.cong":"mismo tamaño y forma (congruente)","v.sim":"longitudes × {k}, área × {k2} (semejante)",
  "inv.ry":"la misma reflexión otra vez","inv.rx":"la misma reflexión otra vez","inv.r90":"un giro de 90° antihorario","inv.r270":"un giro de 90° horario","inv.r180":"otro giro de 180°",
  "inv.t":"una traslación {dx} a lo ancho, {dy} hacia arriba","inv.e":"una ampliación con factor de escala {k}",
  "t1":"{name}: cada punto sigue la regla {rule}, así que A{a} va a A′{b}.",
  "t2r":"Las longitudes y los ángulos no cambian: la imagen es congruente con la figura, solo está en otro lugar u orientada de otro modo.",
  "t2e":"Cada longitud se multiplica por {k}, así que el área se multiplica por {k2}; los ángulos no cambian, así que la imagen es semejante.",
  "t3":"Pregunta: ¿qué único movimiento devuelve la imagen al inicio? ({inv})",
  "t4.kite":"En la vida real: quien fabrica cometas dibuja una mitad y la refleja, así los dos lados coinciden y la cometa vuela recta.",
  "t4.tiles":"En la vida real: los suelos repiten una baldosa con giros y traslaciones, sin huecos.",
  "t4.photo":"En la vida real: cambiar el tamaño de una foto es una ampliación; ancho y alto deben usar el mismo factor o la imagen se deforma.",
  "t4.sofa":"En la vida real: deslizar un sofá en un plano es una traslación: cada esquina se mueve {dx} a lo ancho y {dy} hacia arriba.",
  "q1":"En la pizarra: se aplica la {name} a A{a}. ¿Dónde queda A′?","s1a":"Regla: {rule}",
  "q2":"Refleja P{p} en el eje {ax}. ¿Dónde queda P′?",
  "q3":"Traslada P{p} {a} a lo ancho y {b} hacia arriba (negativo significa izquierda o abajo). ¿Dónde queda P′?",
  "q4":"Una foto de {w} cm × {h} cm se amplía con factor de escala {k}. ¿Cuál es su nuevo tamaño y cuántas veces mayor es su área?","s4b":"Área × k² = × {k2}","a4":"{W} cm × {H} cm, área × {k2}",
  "c.move":"▶ moviendo la figura…","c.done":"✔ imagen dibujada (′)",
  "p.m2":"luego un segundo movimiento","ex.stencil":"🎨 Plantilla de arte: dos movimientos seguidos","t4.stencil":"El arte con plantillas repite una figura girándola y volteándola: cada paso es un movimiento rígido, así que cada copia es congruente.",
  "t5":"Secuencia: primero {n1}, luego {n2}: A {a} → {b} → {c}. Cada movimiento es rígido, así que la imagen final es congruente con la inicial. Para deshacerla, haz {i2} y luego {i1}.",
  "t6":"Definiciones: en una reflexión el eje es la mediatriz de cada segmento PP′; un giro mantiene cada punto a la misma distancia de O y lo gira el mismo ángulo; una traslación mueve cada punto la misma distancia en la misma dirección.",
  "q5":"El punto P{p} se mueve con {a} y luego con {b}. ¿Dónde termina?","s5":"Una secuencia de movimientos rígidos conserva longitudes y ángulos: la imagen es congruente"
 },
 hi:{
   "sw.mvO":"ठीक O पर","sw.mv0":"0 खाने","sw.mvL1":"1 खाना बाएँ","sw.mvL":"{n} खाने बाएँ","sw.mvR1":"1 खाना दाएँ","sw.mvR":"{n} खाने दाएँ","sw.mvD":"{n} नीचे","sw.mvU":"{n} ऊपर","sw.mvAnd":"{a} और {b}","sw.intro.kite":"ग्रिड पर पतंग का एक डिज़ाइन बना है। कोना A, {P} पर है: केंद्र बिंदु O से {mv} (ऋण चिह्न का मतलब है बाएँ या नीचे)।","sw.intro.tiles":"ग्रिड पर एक टाइल की आकृति बनी है। कोना A, {P} पर है: केंद्र बिंदु O से {mv} (ऋण चिह्न का मतलब है बाएँ या नीचे)।","sw.intro.photo":"ग्रिड पर एक फ़ोटो बनी है। कोना A, {P} पर है: केंद्र बिंदु O से {mv} (ऋण चिह्न का मतलब है बाएँ या नीचे)।","sw.intro.sofa":"ग्रिड पर घर के नक्शे में एक सोफ़ा बना है। कोना A, {P} पर है: केंद्र बिंदु O से {mv} (ऋण चिह्न का मतलब है बाएँ या नीचे)।","sw.intro.stencil":"ग्रिड पर कला स्टेंसिल की एक आकृति बनी है। कोना A, {P} पर है: केंद्र बिंदु O से {mv} (ऋण चिह्न का मतलब है बाएँ या नीचे)।","sw.intro.other":"ग्रिड पर एक आकृति बनी है। कोना A, {P} पर है: केंद्र बिंदु O से {mv} (ऋण चिह्न का मतलब है बाएँ या नीचे)।","sw.idea.ry":"ऊपर-नीचे वाली रेखा में <b>परावर्तन</b> कीजिए, दर्पण की तरह: हर बिंदु उतनी ही दूरी पर दूसरी ओर पलट जाता है। आड़ी संख्या अपनी उलटी बन जाती है।","sw.idea.rx":"बाएँ-दाएँ वाली रेखा में <b>परावर्तन</b> कीजिए, झील के पानी के दर्पण की तरह: हर बिंदु उतनी ही दूरी पर दूसरी ओर पलट जाता है। ऊपर वाली संख्या अपनी उलटी बन जाती है।","sw.idea.r90":"O के चारों ओर चौथाई चक्कर दक्षिणावर्त (घड़ी की सुइयों की दिशा में) <b>घुमाइए</b>: ऊपर वाली संख्या आड़ी संख्या बन जाती है, और आड़ी संख्या ऊपर वाली संख्या की उलटी बन जाती है।","sw.idea.r270":"O के चारों ओर चौथाई चक्कर वामावर्त (घड़ी की उलटी दिशा में) <b>घुमाइए</b>: ऊपर वाली संख्या की उलटी आड़ी संख्या बन जाती है, और आड़ी संख्या ऊपर वाली संख्या बन जाती है।","sw.idea.r180":"O के चारों ओर आधा चक्कर <b>घुमाइए</b>: दोनों संख्याएँ अपनी उलटी बन जाती हैं।","sw.idea.t":"<b>स्थानांतरण</b> का मतलब है बिना घुमाए खिसकाना: हर बिंदु {mv} खिसकता है।","sw.idea.e":"O से <b>आवर्धन</b> कीजिए: दोनों संख्याओं को पैमाना गुणक {k} से गुणा कीजिए।","sw.still":"दोनों खिसकाव 0 हैं, इसलिए कुछ नहीं हिलता: A, {B} पर ही रहता है।","sw.goes":"तो A {A}, A′ (\"ए डैश\" बोलिए, नया A) पर <b>{B}</b> पहुँचता है। बाकी हर कोना भी यही नियम मानता है।","sw.rigid":"नई आकृति का <b>आकार और माप वही</b> है (सर्वांगसम: हूबहू नकल), बस खिसकी या घूमी हुई।","sw.k1":"पैमाना गुणक 1 कुछ नहीं बदलता: नकल उतनी ही बड़ी है।","sw.grow":"हर लंबाई {k} से गुणा होती है, इसलिए क्षेत्रफल {k} × {k} = {k2} से गुणा होता है। कोण वही रहते हैं (एक <b>समरूप</b> आकृति)।","sw.shrink":"हर लंबाई {k} से गुणा होती है, इसलिए क्षेत्रफल {k} × {k} = {k2} से गुणा होता है। कोण वही रहते हैं (एक <b>समरूप</b> आकृति); 1 से कम गुणक इसे छोटा करता है।","sw.n2.ry":"ऊपर-नीचे वाली रेखा में परावर्तन","sw.n2.rx":"बाएँ-दाएँ वाली रेखा में परावर्तन","sw.n2.r90":"चौथाई चक्कर दक्षिणावर्त घुमाना","sw.n2.r270":"चौथाई चक्कर वामावर्त घुमाना","sw.n2.r180":"आधा चक्कर घुमाना","sw.n2.t":"{dx} दाएँ, {dy} ऊपर खिसकाना","sw.second":"फिर दूसरी चाल ({n2}) A′ {B} को A″ {C} पर ले जाती है। यह चाल आकार और माप नहीं बदलती।","sw.try":"करके देखिए: सूची से कोई दूसरा रूपांतरण चुनिए और देखिए कि हरे नाम वाले कोने A′, B′ … कहाँ पहुँचते हैं।",
  "name":"रूपांतरण: परावर्तन, घूर्णन, स्थानांतरण, आवर्धन",
  "fsub":"आकृति का हर बिंदु P(x, y) एक ही नियम से अपने प्रतिबिंब P′ तक जाता है; O = मूल बिंदु (0, 0); घूर्णन O के परितः है",
  "idea":"रूपांतरण आकृति के हर बिंदु को एक ही नियम से हिलाता है। परावर्तन, घूर्णन और स्थानांतरण में आकार और माप नहीं बदलते (सर्वांगसम); आवर्धन हर लंबाई को पैमाना गुणक से गुणा करता है (समरूप)।",
  "p.m":"रूपांतरण","p.dx":"दाएँ खिसकाना (स्थानांतरण)","p.dy":"ऊपर खिसकाना (स्थानांतरण)","p.k":"पैमाना गुणक k (आवर्धन)",
  "ex.kite":"🪁 पतंग का डिज़ाइन","ex.tiles":"🧱 टाइल का पैटर्न","ex.photo":"🖼️ फ़ोटो का आकार बदलना","ex.sofa":"🛋️ फ़र्नीचर खिसकाने की योजना",
  "m.ry":"y-अक्ष में परावर्तन","m.rx":"x-अक्ष में परावर्तन","m.r90":"O के परितः 90° दक्षिणावर्त घूर्णन","m.r270":"O के परितः 90° वामावर्त घूर्णन","m.r180":"O के परितः 180° घूर्णन",
  "m.t":"स्थानांतरण: {dx} दाएँ, {dy} ऊपर","m.e":"आवर्धन, पैमाना गुणक {k}, केंद्र O",
  "v.m":"रूपांतरण","v.rule":"नियम","v.size":"आकार और माप","v.cong":"वही आकार और माप (सर्वांगसम)","v.sim":"लंबाइयाँ × {k}, क्षेत्रफल × {k2} (समरूप)",
  "inv.ry":"वही परावर्तन फिर से","inv.rx":"वही परावर्तन फिर से","inv.r90":"90° वामावर्त घुमाव","inv.r270":"90° दक्षिणावर्त घुमाव","inv.r180":"एक और 180° घुमाव",
  "inv.t":"स्थानांतरण: {dx} दाएँ, {dy} ऊपर","inv.e":"पैमाना गुणक {k} वाला आवर्धन",
  "t1":"{name}: हर बिंदु नियम {rule} मानता है, इसलिए A{a} जाता है A′{b} पर।",
  "t2r":"लंबाइयाँ और कोण नहीं बदलते: प्रतिबिंब आकृति के सर्वांगसम है, बस नई जगह या नई दिशा में है।",
  "t2e":"हर लंबाई {k} से गुणा होती है, इसलिए क्षेत्रफल {k2} से गुणा होता है; कोण वही रहते हैं, इसलिए प्रतिबिंब समरूप है।",
  "t3":"पूछिए: कौन-सी एक चाल प्रतिबिंब को वापस शुरू की जगह ले जाएगी? ({inv})",
  "t4.kite":"वास्तविक जीवन: पतंग बनाने वाले आधा भाग बनाकर उसका परावर्तन करते हैं, ताकि दोनों तरफ़ बराबर हों और पतंग सीधी उड़े।",
  "t4.tiles":"वास्तविक जीवन: फ़र्श के पैटर्न एक ही टाइल को घुमाकर और खिसकाकर बिना खाली जगह के दोहराते हैं।",
  "t4.photo":"वास्तविक जीवन: फ़ोटो का आकार बदलना आवर्धन है; चौड़ाई और ऊँचाई का पैमाना गुणक एक ही हो, नहीं तो चित्र खिंच जाता है।",
  "t4.sofa":"वास्तविक जीवन: नक्शे पर सोफ़ा खिसकाना स्थानांतरण है: हर कोना {dx} दाएँ और {dy} ऊपर जाता है।",
  "q1":"बोर्ड पर: A{a} पर {name} लागू किया गया। A′ कहाँ है?","s1a":"नियम: {rule}",
  "q2":"P{p} का {ax}-अक्ष में परावर्तन कीजिए। P′ कहाँ है?",
  "q3":"P{p} को {a} दाएँ और {b} ऊपर खिसकाइए (ऋणात्मक = बाएँ या नीचे)। P′ कहाँ है?",
  "q4":"{w} cm × {h} cm की फ़ोटो को पैमाना गुणक {k} से बड़ा किया गया। नया आकार क्या है, और क्षेत्रफल कितने गुना है?","s4b":"क्षेत्रफल × k² = × {k2}","a4":"{W} cm × {H} cm, क्षेत्रफल × {k2}",
  "c.move":"▶ आकृति खिसक रही है…","c.done":"✔ प्रतिबिंब बना (′)",
  "p.m2":"फिर दूसरी चाल","ex.stencil":"🎨 कला स्टेंसिल: लगातार दो चालें","t4.stencil":"स्टेंसिल कला एक आकृति को घुमाकर और पलटकर दोहराती है: हर चरण दृढ़ गति है, इसलिए हर प्रति सर्वांगसम है।",
  "t5":"क्रम: पहले {n1}, फिर {n2}: A {a} → {b} → {c}। हर चाल दृढ़ है, इसलिए अंतिम प्रतिबिंब आरंभिक आकृति के सर्वांगसम है। उलटने के लिए पहले {i2}, फिर {i1}।",
  "t6":"परिभाषाएँ: परावर्तन में दर्पण रेखा हर रेखाखंड PP′ का लंब समद्विभाजक है; घूर्णन हर बिंदु को O से उतनी ही दूरी पर रखता है और उसी कोण से घुमाता है; स्थानांतरण हर बिंदु को उतनी ही दूरी उसी दिशा में खिसकाता है।",
  "q5":"बिंदु P{p} को पहले {a}, फिर {b} से खिसकाया जाता है। वह कहाँ पहुँचता है?","s5":"दृढ़ चालों का क्रम लंबाइयाँ और कोण नहीं बदलता: प्रतिबिंब सर्वांगसम है"
 },
 te:{
   "sw.mvO":"సరిగ్గా O మీదే","sw.mv0":"0 గడులు","sw.mvL1":"1 గడి ఎడమకు","sw.mvL":"{n} గడులు ఎడమకు","sw.mvR1":"1 గడి కుడికి","sw.mvR":"{n} గడులు కుడికి","sw.mvD":"{n} కిందికి","sw.mvU":"{n} పైకి","sw.mvAnd":"{a}, {b}","sw.intro.kite":"గడుల కాగితంపై ఒక గాలిపటం డిజైన్ గీశారు. మూల A, {P} వద్ద ఉంది: కేంద్ర బిందువు O నుంచి {mv} (మైనస్ గుర్తు అంటే ఎడమకు లేదా కిందికి).","sw.intro.tiles":"గడుల కాగితంపై ఒక టైల్ ఆకారం గీశారు. మూల A, {P} వద్ద ఉంది: కేంద్ర బిందువు O నుంచి {mv} (మైనస్ గుర్తు అంటే ఎడమకు లేదా కిందికి).","sw.intro.photo":"గడుల కాగితంపై ఒక ఫోటో గీశారు. మూల A, {P} వద్ద ఉంది: కేంద్ర బిందువు O నుంచి {mv} (మైనస్ గుర్తు అంటే ఎడమకు లేదా కిందికి).","sw.intro.sofa":"గడుల కాగితంపై ఇంటి ప్లాన్‌లో ఒక సోఫా గీశారు. మూల A, {P} వద్ద ఉంది: కేంద్ర బిందువు O నుంచి {mv} (మైనస్ గుర్తు అంటే ఎడమకు లేదా కిందికి).","sw.intro.stencil":"గడుల కాగితంపై ఒక కళా స్టెన్సిల్ ఆకారం గీశారు. మూల A, {P} వద్ద ఉంది: కేంద్ర బిందువు O నుంచి {mv} (మైనస్ గుర్తు అంటే ఎడమకు లేదా కిందికి).","sw.intro.other":"గడుల కాగితంపై ఒక ఆకారం గీశారు. మూల A, {P} వద్ద ఉంది: కేంద్ర బిందువు O నుంచి {mv} (మైనస్ గుర్తు అంటే ఎడమకు లేదా కిందికి).","sw.idea.ry":"పైకీ-కిందికీ ఉన్న రేఖలో <b>పరావర్తనం</b> చేయండి, అద్దంలాగా: ప్రతి బిందువు అంతే దూరంలో అవతలి వైపుకు తిరుగుతుంది. అడ్డ సంఖ్య దాని వ్యతిరేకంగా మారుతుంది.","sw.idea.rx":"ఎడమ-కుడి రేఖలో <b>పరావర్తనం</b> చేయండి, చెరువు నీటి అద్దంలాగా: ప్రతి బిందువు అంతే దూరంలో అవతలి వైపుకు తిరుగుతుంది. నిలువు సంఖ్య దాని వ్యతిరేకంగా మారుతుంది.","sw.idea.r90":"O చుట్టూ పావు భ్రమణం సవ్య దిశలో (గడియారం ముళ్ళలాగా) <b>తిప్పండి</b>: నిలువు సంఖ్య అడ్డ సంఖ్య అవుతుంది, అడ్డ సంఖ్య నిలువు సంఖ్యకు వ్యతిరేకం అవుతుంది.","sw.idea.r270":"O చుట్టూ పావు భ్రమణం అపసవ్య దిశలో (గడియారానికి వ్యతిరేకంగా) <b>తిప్పండి</b>: నిలువు సంఖ్య వ్యతిరేకం అడ్డ సంఖ్య అవుతుంది, అడ్డ సంఖ్య నిలువు సంఖ్య అవుతుంది.","sw.idea.r180":"O చుట్టూ అర భ్రమణం <b>తిప్పండి</b>: రెండు సంఖ్యలూ వాటి వ్యతిరేకాలుగా మారతాయి.","sw.idea.t":"<b>స్థానాంతరం</b> అంటే తిప్పకుండా జరపడం: ప్రతి బిందువు {mv} జరుగుతుంది.","sw.idea.e":"O నుంచి <b>వ్యాకోచం</b> చేయండి: రెండు సంఖ్యలనూ స్కేలు కారకం {k} తో గుణించండి.","sw.still":"రెండు జరుపులూ 0, కాబట్టి ఏదీ కదలదు: A, {B} వద్దే ఉంటుంది.","sw.goes":"కాబట్టి A {A}, A′ (\"A డాష్\" అని చదవండి, కొత్త A) గా <b>{B}</b> కి వెళ్తుంది. మిగతా ప్రతి మూలా ఇదే నియమం పాటిస్తుంది.","sw.rigid":"కొత్త ఆకారం <b>అదే పరిమాణం, అదే ఆకారం</b> (సర్వసమానం: సరిగ్గా నకలు), కేవలం జరిగింది లేదా తిరిగింది.","sw.k1":"స్కేలు కారకం 1 ఏమీ మార్చదు: నకలు అదే పరిమాణం.","sw.grow":"ప్రతి పొడవూ {k} తో గుణించబడుతుంది, కాబట్టి వైశాల్యం {k} × {k} = {k2} తో గుణించబడుతుంది. కోణాలు అలాగే ఉంటాయి (ఒక <b>సరూప</b> ఆకారం).","sw.shrink":"ప్రతి పొడవూ {k} తో గుణించబడుతుంది, కాబట్టి వైశాల్యం {k} × {k} = {k2} తో గుణించబడుతుంది. కోణాలు అలాగే ఉంటాయి (ఒక <b>సరూప</b> ఆకారం); 1 కంటే తక్కువ కారకం దాన్ని చిన్నది చేస్తుంది.","sw.n2.ry":"పైకీ-కిందికీ రేఖలో పరావర్తనం","sw.n2.rx":"ఎడమ-కుడి రేఖలో పరావర్తనం","sw.n2.r90":"పావు భ్రమణం సవ్యంగా తిప్పడం","sw.n2.r270":"పావు భ్రమణం అపసవ్యంగా తిప్పడం","sw.n2.r180":"అర భ్రమణం తిప్పడం","sw.n2.t":"{dx} కుడికి, {dy} పైకి జరపడం","sw.second":"తర్వాత రెండో కదలిక ({n2}) A′ {B} ను A″ {C} కి తీసుకెళ్తుంది. ఈ కదలిక పరిమాణం, ఆకారం మార్చదు.","sw.try":"ప్రయత్నించండి: జాబితా నుంచి మరో రూపాంతరం ఎంచుకుని, ఆకుపచ్చ పేర్ల మూలలు A′, B′ … ఎక్కడ పడతాయో చూడండి.",
  "name":"రూపాంతరాలు: పరావర్తనం, భ్రమణం, స్థానాంతరం, వ్యాకోచం",
  "fsub":"పటంలోని ప్రతి బిందువు P(x, y) ఒకే నియమంతో తన ప్రతిబింబం P′ కు వెళ్తుంది; O = మూలబిందువు (0, 0); భ్రమణాలు O చుట్టూ",
  "idea":"రూపాంతరం పటంలోని ప్రతి బిందువును ఒకే నియమంతో కదుపుతుంది. పరావర్తనం, భ్రమణం, స్థానాంతరం పరిమాణం, ఆకారం మార్చవు (సర్వసమానం); వ్యాకోచం ప్రతి పొడవును స్కేలు కారకంతో గుణిస్తుంది (సరూపం).",
  "p.m":"రూపాంతరం","p.dx":"కుడికి జరపడం (స్థానాంతరం)","p.dy":"పైకి జరపడం (స్థానాంతరం)","p.k":"స్కేలు కారకం k (వ్యాకోచం)",
  "ex.kite":"🪁 గాలిపటం డిజైన్","ex.tiles":"🧱 టైల్స్ నమూనా","ex.photo":"🖼️ ఫోటో పరిమాణం మార్చడం","ex.sofa":"🛋️ ఫర్నిచర్ జరిపే ప్లాన్",
  "m.ry":"y-అక్షంలో పరావర్తనం","m.rx":"x-అక్షంలో పరావర్తనం","m.r90":"O చుట్టూ 90° సవ్య భ్రమణం","m.r270":"O చుట్టూ 90° అపసవ్య భ్రమణం","m.r180":"O చుట్టూ 180° భ్రమణం",
  "m.t":"స్థానాంతరం: {dx} కుడికి, {dy} పైకి","m.e":"వ్యాకోచం, స్కేలు కారకం {k}, కేంద్రం O",
  "v.m":"రూపాంతరం","v.rule":"నియమం","v.size":"పరిమాణం, ఆకారం","v.cong":"అదే పరిమాణం, ఆకారం (సర్వసమానం)","v.sim":"పొడవులు × {k}, వైశాల్యం × {k2} (సరూపం)",
  "inv.ry":"అదే పరావర్తనం మళ్ళీ","inv.rx":"అదే పరావర్తనం మళ్ళీ","inv.r90":"90° అపసవ్య భ్రమణం","inv.r270":"90° సవ్య భ్రమణం","inv.r180":"మరో 180° భ్రమణం",
  "inv.t":"స్థానాంతరం: {dx} కుడికి, {dy} పైకి","inv.e":"స్కేలు కారకం {k} తో వ్యాకోచం",
  "t1":"{name}: ప్రతి బిందువు నియమం {rule} పాటిస్తుంది, కాబట్టి A{a} వెళ్తుంది A′{b} కు.",
  "t2r":"పొడవులు, కోణాలు మారవు: ప్రతిబింబం పటానికి సర్వసమానం, కేవలం కొత్త చోట లేదా కొత్త దిశలో ఉంటుంది.",
  "t2e":"ప్రతి పొడవు {k} తో గుణించబడుతుంది, కాబట్టి వైశాల్యం {k2} తో గుణించబడుతుంది; కోణాలు మారవు, కాబట్టి ప్రతిబింబం సరూపం.",
  "t3":"అడగండి: ఏ ఒక్క కదలిక ప్రతిబింబాన్ని మళ్ళీ మొదటి చోటుకు తెస్తుంది? ({inv})",
  "t4.kite":"నిజ జీవితంలో: గాలిపటం చేసేవారు సగం గీసి దాన్ని పరావర్తనం చేస్తారు, అప్పుడు రెండు వైపులా సమానంగా ఉండి గాలిపటం నేరుగా ఎగురుతుంది.",
  "t4.tiles":"నిజ జీవితంలో: నేల నమూనాలు ఒకే టైల్‌ను భ్రమణాలు, స్థానాంతరాలతో ఖాళీ లేకుండా పునరావృతం చేస్తాయి.",
  "t4.photo":"నిజ జీవితంలో: ఫోటో పరిమాణం మార్చడం వ్యాకోచం; వెడల్పు, ఎత్తు రెండింటికీ ఒకే స్కేలు కారకం ఉండాలి, లేకపోతే బొమ్మ సాగుతుంది.",
  "t4.sofa":"నిజ జీవితంలో: ప్లాన్‌పై సోఫా జరపడం స్థానాంతరం: ప్రతి మూల {dx} కుడికి, {dy} పైకి కదులుతుంది.",
  "q1":"బోర్డుపై: A{a} కు {name} చేశారు. A′ ఎక్కడ ఉంది?","s1a":"నియమం: {rule}",
  "q2":"P{p} ను {ax}-అక్షంలో పరావర్తనం చేయండి. P′ ఎక్కడ ఉంది?",
  "q3":"P{p} ను {a} కుడికి, {b} పైకి జరపండి (రుణ సంఖ్య = ఎడమ లేదా కింద). P′ ఎక్కడ ఉంది?",
  "q4":"{w} cm × {h} cm ఫోటోను స్కేలు కారకం {k} తో వ్యాకోచం చేశారు. కొత్త పరిమాణం ఎంత, వైశాల్యం ఎన్ని రెట్లు?","s4b":"వైశాల్యం × k² = × {k2}","a4":"{W} cm × {H} cm, వైశాల్యం × {k2}",
  "c.move":"▶ పటం కదులుతోంది…","c.done":"✔ ప్రతిబింబం గీశాం (′)",
  "p.m2":"తర్వాత రెండో కదలిక","ex.stencil":"🎨 కళా స్టెన్సిల్: వరుసగా రెండు కదలికలు","t4.stencil":"స్టెన్సిల్ కళ ఒక ఆకారాన్ని తిప్పి, తిరగేసి పునరావృతం చేస్తుంది: ప్రతి దశ దృఢ చలనం, కాబట్టి ప్రతి ప్రతీ సర్వసమానం.",
  "t5":"క్రమం: మొదట {n1}, తర్వాత {n2}: A {a} → {b} → {c}. ప్రతి కదలిక దృఢమైనది, కాబట్టి తుది ప్రతిబింబం మొదటి దానికి సర్వసమానం. తిరగదోడడానికి మొదట {i2}, తర్వాత {i1}.",
  "t6":"నిర్వచనాలు: పరావర్తనంలో అద్దపు రేఖ ప్రతి రేఖాఖండం PP′ కి లంబ సమద్విఖండన రేఖ; భ్రమణం ప్రతి బిందువును O నుండి అదే దూరంలో ఉంచి అదే కోణం తిప్పుతుంది; స్థానాంతరణం ప్రతి బిందువును అదే దూరం అదే దిశలో జరుపుతుంది.",
  "q5":"బిందువు P{p} మొదట {a}, తర్వాత {b} ద్వారా కదులుతుంది. అది ఎక్కడికి చేరుతుంది?","s5":"దృఢ కదలికల క్రమం పొడవులు, కోణాలను మార్చదు: ప్రతిబింబం సర్వసమానం"
 },
 ta:{
   "sw.mvO":"சரியாக O மேலேயே","sw.mv0":"0 கட்டங்கள்","sw.mvL1":"1 கட்டம் இடப்புறம்","sw.mvL":"{n} கட்டங்கள் இடப்புறம்","sw.mvR1":"1 கட்டம் வலப்புறம்","sw.mvR":"{n} கட்டங்கள் வலப்புறம்","sw.mvD":"{n} கீழே","sw.mvU":"{n} மேலே","sw.mvAnd":"{a}, {b}","sw.intro.kite":"கட்டத்தாளில் ஒரு பட்ட வடிவமைப்பு வரையப்பட்டுள்ளது. மூலை A, {P} இல் உள்ளது: மையப் புள்ளி O இலிருந்து {mv} (கழித்தல் குறி என்றால் இடப்புறம் அல்லது கீழே).","sw.intro.tiles":"கட்டத்தாளில் ஓர் ஓட்டின் வடிவம் வரையப்பட்டுள்ளது. மூலை A, {P} இல் உள்ளது: மையப் புள்ளி O இலிருந்து {mv} (கழித்தல் குறி என்றால் இடப்புறம் அல்லது கீழே).","sw.intro.photo":"கட்டத்தாளில் ஒரு புகைப்படம் வரையப்பட்டுள்ளது. மூலை A, {P} இல் உள்ளது: மையப் புள்ளி O இலிருந்து {mv} (கழித்தல் குறி என்றால் இடப்புறம் அல்லது கீழே).","sw.intro.sofa":"கட்டத்தாளில் வீட்டு வரைபடத்தில் ஒரு சோஃபா வரையப்பட்டுள்ளது. மூலை A, {P} இல் உள்ளது: மையப் புள்ளி O இலிருந்து {mv} (கழித்தல் குறி என்றால் இடப்புறம் அல்லது கீழே).","sw.intro.stencil":"கட்டத்தாளில் ஒரு கலை அச்சு வடிவம் வரையப்பட்டுள்ளது. மூலை A, {P} இல் உள்ளது: மையப் புள்ளி O இலிருந்து {mv} (கழித்தல் குறி என்றால் இடப்புறம் அல்லது கீழே).","sw.intro.other":"கட்டத்தாளில் ஒரு வடிவம் வரையப்பட்டுள்ளது. மூலை A, {P} இல் உள்ளது: மையப் புள்ளி O இலிருந்து {mv} (கழித்தல் குறி என்றால் இடப்புறம் அல்லது கீழே).","sw.idea.ry":"மேல்-கீழ் கோட்டில் <b>எதிரொளியுங்கள்</b>, கண்ணாடி போல: ஒவ்வொரு புள்ளியும் அதே தூரத்தில் மறுபக்கத்துக்குத் திரும்புகிறது. கிடைமட்ட எண் அதன் எதிர் எண்ணாக மாறுகிறது.","sw.idea.rx":"இடம்-வலம் கோட்டில் <b>எதிரொளியுங்கள்</b>, குளத்து நீர்க் கண்ணாடி போல: ஒவ்வொரு புள்ளியும் அதே தூரத்தில் மறுபக்கத்துக்குத் திரும்புகிறது. செங்குத்து எண் அதன் எதிர் எண்ணாக மாறுகிறது.","sw.idea.r90":"O-வைச் சுற்றிக் கால் சுற்று வலஞ்சுழியாக (கடிகார முள் போல) <b>சுழற்றுங்கள்</b>: செங்குத்து எண் கிடைமட்ட எண்ணாகிறது, கிடைமட்ட எண் செங்குத்து எண்ணின் எதிராகிறது.","sw.idea.r270":"O-வைச் சுற்றிக் கால் சுற்று இடஞ்சுழியாக (கடிகாரத்துக்கு எதிராக) <b>சுழற்றுங்கள்</b>: செங்குத்து எண்ணின் எதிர் கிடைமட்ட எண்ணாகிறது, கிடைமட்ட எண் செங்குத்து எண்ணாகிறது.","sw.idea.r180":"O-வைச் சுற்றி அரைச் சுற்று <b>சுழற்றுங்கள்</b>: இரண்டு எண்களும் அவற்றின் எதிர் எண்களாக மாறுகின்றன.","sw.idea.t":"<b>இடப்பெயர்ச்சி</b> என்றால் சுழற்றாமல் நகர்த்துவது: ஒவ்வொரு புள்ளியும் {mv} நகர்கிறது.","sw.idea.e":"O இலிருந்து <b>விரிவாக்குங்கள்</b>: இரண்டு எண்களையும் அளவுக் காரணி {k} ஆல் பெருக்குங்கள்.","sw.still":"இரண்டு நகர்வுகளும் 0, எனவே எதுவும் நகராது: A, {B} இலேயே இருக்கிறது.","sw.goes":"எனவே A {A}, A′ (\"A டேஷ்\" எனப் படியுங்கள், புதிய A) ஆக <b>{B}</b> க்குச் செல்கிறது. மற்ற ஒவ்வொரு மூலையும் இதே விதியைப் பின்பற்றுகிறது.","sw.rigid":"புதிய வடிவம் <b>அதே அளவும் வடிவமும்</b> கொண்டது (சர்வசமம்: சரியான நகல்), நகர்த்தப்பட்டோ சுழற்றப்பட்டோ மட்டும் உள்ளது.","sw.k1":"அளவுக் காரணி 1 எதையும் மாற்றாது: நகல் அதே அளவு.","sw.grow":"ஒவ்வொரு நீளமும் {k} ஆல் பெருக்கப்படுகிறது, எனவே பரப்பு {k} × {k} = {k2} ஆல் பெருக்கப்படுகிறது. கோணங்கள் மாறாது (ஒரு <b>வடிவொத்த</b> வடிவம்).","sw.shrink":"ஒவ்வொரு நீளமும் {k} ஆல் பெருக்கப்படுகிறது, எனவே பரப்பு {k} × {k} = {k2} ஆல் பெருக்கப்படுகிறது. கோணங்கள் மாறாது (ஒரு <b>வடிவொத்த</b> வடிவம்); 1 ஐ விடக் குறைந்த காரணி அதைச் சிறிதாக்குகிறது.","sw.n2.ry":"மேல்-கீழ் கோட்டில் எதிரொளித்தல்","sw.n2.rx":"இடம்-வலம் கோட்டில் எதிரொளித்தல்","sw.n2.r90":"கால் சுற்று வலஞ்சுழியாகச் சுழற்றுதல்","sw.n2.r270":"கால் சுற்று இடஞ்சுழியாகச் சுழற்றுதல்","sw.n2.r180":"அரைச் சுற்று சுழற்றுதல்","sw.n2.t":"{dx} வலப்புறம், {dy} மேலே நகர்த்துதல்","sw.second":"பிறகு இரண்டாவது நகர்வு ({n2}) A′ {B} ஐ A″ {C} க்குக் கொண்டு செல்கிறது. இந்த நகர்வு அளவையும் வடிவத்தையும் மாற்றாது.","sw.try":"முயன்று பாருங்கள்: பட்டியலிலிருந்து வேறோர் உருமாற்றத்தைத் தேர்ந்து, பச்சைப் பெயருள்ள மூலைகள் A′, B′ … எங்கே விழுகின்றன என்று பாருங்கள்.",
  "name":"உருமாற்றங்கள்: எதிரொளிப்பு, சுழற்சி, இடப்பெயர்ச்சி, விரிவாக்கம்",
  "fsub":"வடிவத்தின் ஒவ்வொரு புள்ளி P(x, y)-யும் ஒரே விதியால் அதன் பிம்பம் P′-க்குச் செல்கிறது; O = ஆதிப்புள்ளி (0, 0); சுழற்சிகள் O-வைச் சுற்றி",
  "idea":"உருமாற்றம் வடிவத்தின் ஒவ்வொரு புள்ளியையும் ஒரே விதியால் நகர்த்துகிறது. எதிரொளிப்பு, சுழற்சி, இடப்பெயர்ச்சி அளவையும் வடிவத்தையும் மாற்றாது (சர்வசமம்); விரிவாக்கம் ஒவ்வொரு நீளத்தையும் அளவுக் காரணியால் பெருக்குகிறது (வடிவொத்தவை).",
  "p.m":"உருமாற்றம்","p.dx":"வலப்புறம் நகர்த்தல் (இடப்பெயர்ச்சி)","p.dy":"மேலே நகர்த்தல் (இடப்பெயர்ச்சி)","p.k":"அளவுக் காரணி k (விரிவாக்கம்)",
  "ex.kite":"🪁 பட்ட வடிவமைப்பு","ex.tiles":"🧱 ஓடு வடிவமைப்பு","ex.photo":"🖼️ புகைப்பட அளவு மாற்றம்","ex.sofa":"🛋️ தளபாடம் நகர்த்தும் திட்டம்",
  "m.ry":"y-அச்சில் எதிரொளிப்பு","m.rx":"x-அச்சில் எதிரொளிப்பு","m.r90":"O-வைச் சுற்றி 90° வலஞ்சுழிச் சுழற்சி","m.r270":"O-வைச் சுற்றி 90° இடஞ்சுழிச் சுழற்சி","m.r180":"O-வைச் சுற்றி 180° சுழற்சி",
  "m.t":"இடப்பெயர்ச்சி: {dx} வலப்புறம், {dy} மேலே","m.e":"விரிவாக்கம், அளவுக் காரணி {k}, மையம் O",
  "v.m":"உருமாற்றம்","v.rule":"விதி","v.size":"அளவும் வடிவமும்","v.cong":"அதே அளவு, வடிவம் (சர்வசமம்)","v.sim":"நீளங்கள் × {k}, பரப்பு × {k2} (வடிவொத்தவை)",
  "inv.ry":"அதே எதிரொளிப்பு மீண்டும்","inv.rx":"அதே எதிரொளிப்பு மீண்டும்","inv.r90":"90° இடஞ்சுழிச் சுழற்சி","inv.r270":"90° வலஞ்சுழிச் சுழற்சி","inv.r180":"இன்னொரு 180° சுழற்சி",
  "inv.t":"இடப்பெயர்ச்சி: {dx} வலப்புறம், {dy} மேலே","inv.e":"அளவுக் காரணி {k} உள்ள விரிவாக்கம்",
  "t1":"{name}: ஒவ்வொரு புள்ளியும் {rule} என்ற விதியைப் பின்பற்றுகிறது, எனவே A{a} செல்வது A′{b}-க்கு.",
  "t2r":"நீளங்களும் கோணங்களும் மாறாது: பிம்பம் வடிவத்துடன் சர்வசமம், புதிய இடத்தில் அல்லது புதிய திசையில் மட்டும் உள்ளது.",
  "t2e":"ஒவ்வொரு நீளமும் {k}-ஆல் பெருக்கப்படுகிறது, எனவே பரப்பு {k2}-ஆல் பெருகுகிறது; கோணங்கள் மாறாது, எனவே பிம்பம் வடிவொத்தது.",
  "t3":"கேளுங்கள்: எந்த ஒரே நகர்வு பிம்பத்தைத் தொடக்க இடத்திற்குத் திருப்பும்? ({inv})",
  "t4.kite":"நிஜ வாழ்வில்: பட்டம் செய்பவர்கள் பாதியை வரைந்து அதை எதிரொளிக்கிறார்கள்; இரு பக்கமும் ஒத்து, பட்டம் நேராகப் பறக்கும்.",
  "t4.tiles":"நிஜ வாழ்வில்: தரை வடிவமைப்புகள் ஒரே ஓட்டைச் சுழற்றியும் நகர்த்தியும் இடைவெளி இல்லாமல் திரும்பத் திரும்ப அமைக்கின்றன.",
  "t4.photo":"நிஜ வாழ்வில்: புகைப்பட அளவு மாற்றம் ஒரு விரிவாக்கம்; அகலத்திற்கும் உயரத்திற்கும் ஒரே அளவுக் காரணி வேண்டும், இல்லையெனில் படம் நீளும்.",
  "t4.sofa":"நிஜ வாழ்வில்: திட்ட வரைபடத்தில் சோபாவை நகர்த்துவது இடப்பெயர்ச்சி: ஒவ்வொரு மூலையும் {dx} வலப்புறம், {dy} மேலே நகரும்.",
  "q1":"பலகையில்: A{a}-க்கு {name} செய்யப்படுகிறது. A′ எங்கே?","s1a":"விதி: {rule}",
  "q2":"P{p}-ஐ {ax}-அச்சில் எதிரொளிக்கவும். P′ எங்கே?",
  "q3":"P{p}-ஐ {a} வலப்புறம், {b} மேலே நகர்த்தவும் (குறை எண் = இடப்புறம் அல்லது கீழே). P′ எங்கே?",
  "q4":"{w} cm × {h} cm புகைப்படம் அளவுக் காரணி {k}-ஆல் விரிவாக்கப்படுகிறது. புதிய அளவு என்ன, பரப்பு எத்தனை மடங்கு?","s4b":"பரப்பு × k² = × {k2}","a4":"{W} cm × {H} cm, பரப்பு × {k2}",
  "c.move":"▶ வடிவம் நகர்கிறது…","c.done":"✔ பிம்பம் வரையப்பட்டது (′)",
  "p.m2":"பின் இரண்டாவது நகர்வு","ex.stencil":"🎨 கலை அச்சு: தொடர்ந்து இரண்டு நகர்வுகள்","t4.stencil":"அச்சுக் கலை ஒரு வடிவத்தைச் சுழற்றியும் கவிழ்த்தும் மீண்டும் வரைகிறது: ஒவ்வொரு படியும் திடமான இயக்கம்; எனவே ஒவ்வொரு படியும் சர்வசமம்.",
  "t5":"வரிசை: முதலில் {n1}, பின் {n2}: A {a} → {b} → {c}. ஒவ்வொரு நகர்வும் திடமானது; எனவே இறுதிப் பிம்பம் தொடக்கத்துடன் சர்வசமம். திருப்ப, முதலில் {i2}, பின் {i1}.",
  "t6":"வரையறைகள்: எதிரொளிப்பில் ஆடிக் கோடு ஒவ்வொரு கோட்டுத்துண்டு PP′ இன் செங்குத்து இருசமவெட்டி; சுழற்சி ஒவ்வொரு புள்ளியையும் O இலிருந்து அதே தொலைவில் வைத்து அதே கோணம் திருப்பும்; இடப்பெயர்ச்சி ஒவ்வொரு புள்ளியையும் அதே தொலைவு அதே திசையில் நகர்த்தும்.",
  "q5":"புள்ளி P{p} முதலில் {a}, பின் {b} மூலம் நகர்கிறது. அது எங்கே சேரும்?","s5":"திடமான நகர்வுகளின் வரிசை நீளங்களையும் கோணங்களையும் மாற்றாது: பிம்பம் சர்வசமம்"
 },
 kn:{
   "sw.mvO":"ಸರಿಯಾಗಿ O ಮೇಲೆಯೇ","sw.mv0":"0 ಚೌಕಗಳು","sw.mvL1":"1 ಚೌಕ ಎಡಕ್ಕೆ","sw.mvL":"{n} ಚೌಕಗಳು ಎಡಕ್ಕೆ","sw.mvR1":"1 ಚೌಕ ಬಲಕ್ಕೆ","sw.mvR":"{n} ಚೌಕಗಳು ಬಲಕ್ಕೆ","sw.mvD":"{n} ಕೆಳಕ್ಕೆ","sw.mvU":"{n} ಮೇಲಕ್ಕೆ","sw.mvAnd":"{a}, {b}","sw.intro.kite":"ಚೌಕಹಾಳೆಯ ಮೇಲೆ ಗಾಳಿಪಟದ ವಿನ್ಯಾಸ ಬರೆಯಲಾಗಿದೆ. ಮೂಲೆ A, {P} ನಲ್ಲಿದೆ: ಕೇಂದ್ರ ಬಿಂದು O ಯಿಂದ {mv} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ).","sw.intro.tiles":"ಚೌಕಹಾಳೆಯ ಮೇಲೆ ಒಂದು ಟೈಲ್ ಆಕಾರ ಬರೆಯಲಾಗಿದೆ. ಮೂಲೆ A, {P} ನಲ್ಲಿದೆ: ಕೇಂದ್ರ ಬಿಂದು O ಯಿಂದ {mv} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ).","sw.intro.photo":"ಚೌಕಹಾಳೆಯ ಮೇಲೆ ಒಂದು ಫೋಟೋ ಬರೆಯಲಾಗಿದೆ. ಮೂಲೆ A, {P} ನಲ್ಲಿದೆ: ಕೇಂದ್ರ ಬಿಂದು O ಯಿಂದ {mv} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ).","sw.intro.sofa":"ಚೌಕಹಾಳೆಯ ಮೇಲೆ ಮನೆಯ ನಕ್ಷೆಯಲ್ಲಿ ಒಂದು ಸೋಫಾ ಬರೆಯಲಾಗಿದೆ. ಮೂಲೆ A, {P} ನಲ್ಲಿದೆ: ಕೇಂದ್ರ ಬಿಂದು O ಯಿಂದ {mv} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ).","sw.intro.stencil":"ಚೌಕಹಾಳೆಯ ಮೇಲೆ ಒಂದು ಕಲಾ ಅಚ್ಚಿನ ಆಕಾರ ಬರೆಯಲಾಗಿದೆ. ಮೂಲೆ A, {P} ನಲ್ಲಿದೆ: ಕೇಂದ್ರ ಬಿಂದು O ಯಿಂದ {mv} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ).","sw.intro.other":"ಚೌಕಹಾಳೆಯ ಮೇಲೆ ಒಂದು ಆಕೃತಿ ಬರೆಯಲಾಗಿದೆ. ಮೂಲೆ A, {P} ನಲ್ಲಿದೆ: ಕೇಂದ್ರ ಬಿಂದು O ಯಿಂದ {mv} (ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ).","sw.idea.ry":"ಮೇಲೆ-ಕೆಳಗಿನ ರೇಖೆಯಲ್ಲಿ <b>ಪ್ರತಿಫಲಿಸಿ</b>, ಕನ್ನಡಿಯಂತೆ: ಪ್ರತಿ ಬಿಂದು ಅಷ್ಟೇ ದೂರದಲ್ಲಿ ಆಚೆ ಬದಿಗೆ ತಿರುಗುತ್ತದೆ. ಅಡ್ಡ ಸಂಖ್ಯೆ ಅದರ ವಿರುದ್ಧ ಸಂಖ್ಯೆಯಾಗುತ್ತದೆ.","sw.idea.rx":"ಎಡ-ಬಲ ರೇಖೆಯಲ್ಲಿ <b>ಪ್ರತಿಫಲಿಸಿ</b>, ಕೆರೆಯ ನೀರಿನ ಕನ್ನಡಿಯಂತೆ: ಪ್ರತಿ ಬಿಂದು ಅಷ್ಟೇ ದೂರದಲ್ಲಿ ಆಚೆ ಬದಿಗೆ ತಿರುಗುತ್ತದೆ. ಲಂಬ ಸಂಖ್ಯೆ ಅದರ ವಿರುದ್ಧ ಸಂಖ್ಯೆಯಾಗುತ್ತದೆ.","sw.idea.r90":"O ಸುತ್ತ ಕಾಲು ಸುತ್ತು ಪ್ರದಕ್ಷಿಣವಾಗಿ (ಗಡಿಯಾರದ ಮುಳ್ಳಿನಂತೆ) <b>ತಿರುಗಿಸಿ</b>: ಲಂಬ ಸಂಖ್ಯೆ ಅಡ್ಡ ಸಂಖ್ಯೆಯಾಗುತ್ತದೆ, ಅಡ್ಡ ಸಂಖ್ಯೆ ಲಂಬ ಸಂಖ್ಯೆಯ ವಿರುದ್ಧವಾಗುತ್ತದೆ.","sw.idea.r270":"O ಸುತ್ತ ಕಾಲು ಸುತ್ತು ಅಪ್ರದಕ್ಷಿಣವಾಗಿ (ಗಡಿಯಾರಕ್ಕೆ ವಿರುದ್ಧ) <b>ತಿರುಗಿಸಿ</b>: ಲಂಬ ಸಂಖ್ಯೆಯ ವಿರುದ್ಧ ಅಡ್ಡ ಸಂಖ್ಯೆಯಾಗುತ್ತದೆ, ಅಡ್ಡ ಸಂಖ್ಯೆ ಲಂಬ ಸಂಖ್ಯೆಯಾಗುತ್ತದೆ.","sw.idea.r180":"O ಸುತ್ತ ಅರ್ಧ ಸುತ್ತು <b>ತಿರುಗಿಸಿ</b>: ಎರಡೂ ಸಂಖ್ಯೆಗಳು ಅವುಗಳ ವಿರುದ್ಧ ಸಂಖ್ಯೆಗಳಾಗುತ್ತವೆ.","sw.idea.t":"<b>ಸ್ಥಾನಾಂತರ</b> ಎಂದರೆ ತಿರುಗಿಸದೆ ಜಾರಿಸುವುದು: ಪ್ರತಿ ಬಿಂದು {mv} ಸರಿಯುತ್ತದೆ.","sw.idea.e":"O ಯಿಂದ <b>ಹಿಗ್ಗಿಸಿ</b>: ಎರಡೂ ಸಂಖ್ಯೆಗಳನ್ನು ಮಾಪನ ಅಂಶ {k} ಯಿಂದ ಗುಣಿಸಿ.","sw.still":"ಎರಡೂ ಜಾರುವಿಕೆಗಳು 0, ಆದ್ದರಿಂದ ಏನೂ ಸರಿಯುವುದಿಲ್ಲ: A, {B} ನಲ್ಲೇ ಇರುತ್ತದೆ.","sw.goes":"ಆದ್ದರಿಂದ A {A}, A′ (\"A ಡ್ಯಾಶ್\" ಎಂದು ಓದಿ, ಹೊಸ A) ಆಗಿ <b>{B}</b> ಗೆ ಹೋಗುತ್ತದೆ. ಉಳಿದ ಪ್ರತಿ ಮೂಲೆಯೂ ಇದೇ ನಿಯಮ ಪಾಲಿಸುತ್ತದೆ.","sw.rigid":"ಹೊಸ ಆಕೃತಿ <b>ಅದೇ ಗಾತ್ರ ಮತ್ತು ಆಕಾರ</b> ಹೊಂದಿದೆ (ಸರ್ವಸಮ: ನಿಖರ ನಕಲು), ಕೇವಲ ಸರಿಸಲಾಗಿದೆ ಅಥವಾ ತಿರುಗಿಸಲಾಗಿದೆ.","sw.k1":"ಮಾಪನ ಅಂಶ 1 ಏನನ್ನೂ ಬದಲಿಸುವುದಿಲ್ಲ: ನಕಲು ಅದೇ ಗಾತ್ರ.","sw.grow":"ಪ್ರತಿ ಉದ್ದವೂ {k} ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ {k} × {k} = {k2} ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ. ಕೋನಗಳು ಬದಲಾಗುವುದಿಲ್ಲ (ಒಂದು <b>ಸಮರೂಪ</b> ಆಕೃತಿ).","sw.shrink":"ಪ್ರತಿ ಉದ್ದವೂ {k} ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ {k} × {k} = {k2} ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ. ಕೋನಗಳು ಬದಲಾಗುವುದಿಲ್ಲ (ಒಂದು <b>ಸಮರೂಪ</b> ಆಕೃತಿ); 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಂಶ ಅದನ್ನು ಚಿಕ್ಕದು ಮಾಡುತ್ತದೆ.","sw.n2.ry":"ಮೇಲೆ-ಕೆಳಗಿನ ರೇಖೆಯಲ್ಲಿ ಪ್ರತಿಫಲನ","sw.n2.rx":"ಎಡ-ಬಲ ರೇಖೆಯಲ್ಲಿ ಪ್ರತಿಫಲನ","sw.n2.r90":"ಕಾಲು ಸುತ್ತು ಪ್ರದಕ್ಷಿಣ ತಿರುಗಿಸುವುದು","sw.n2.r270":"ಕಾಲು ಸುತ್ತು ಅಪ್ರದಕ್ಷಿಣ ತಿರುಗಿಸುವುದು","sw.n2.r180":"ಅರ್ಧ ಸುತ್ತು ತಿರುಗಿಸುವುದು","sw.n2.t":"{dx} ಬಲಕ್ಕೆ, {dy} ಮೇಲಕ್ಕೆ ಜಾರಿಸುವುದು","sw.second":"ನಂತರ ಎರಡನೇ ಚಲನೆ ({n2}) A′ {B} ಅನ್ನು A″ {C} ಗೆ ಒಯ್ಯುತ್ತದೆ. ಈ ಚಲನೆ ಗಾತ್ರ ಮತ್ತು ಆಕಾರವನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯಿಂದ ಬೇರೊಂದು ರೂಪಾಂತರ ಆರಿಸಿ, ಹಸಿರು ಹೆಸರಿನ ಮೂಲೆಗಳು A′, B′ … ಎಲ್ಲಿ ಬೀಳುತ್ತವೆ ನೋಡಿ.",
  "name":"ರೂಪಾಂತರಗಳು: ಪ್ರತಿಫಲನ, ಭ್ರಮಣ, ಸ್ಥಾನಾಂತರ, ಹಿಗ್ಗುವಿಕೆ",
  "fsub":"ಆಕೃತಿಯ ಪ್ರತಿ ಬಿಂದು P(x, y) ಒಂದೇ ನಿಯಮದಿಂದ ತನ್ನ ಪ್ರತಿಬಿಂಬ P′ ಗೆ ಹೋಗುತ್ತದೆ; O = ಮೂಲಬಿಂದು (0, 0); ಭ್ರಮಣಗಳು O ಸುತ್ತ",
  "idea":"ರೂಪಾಂತರವು ಆಕೃತಿಯ ಪ್ರತಿ ಬಿಂದುವನ್ನು ಒಂದೇ ನಿಯಮದಿಂದ ಚಲಿಸುತ್ತದೆ. ಪ್ರತಿಫಲನ, ಭ್ರಮಣ, ಸ್ಥಾನಾಂತರಗಳು ಗಾತ್ರ ಮತ್ತು ಆಕಾರ ಬದಲಿಸುವುದಿಲ್ಲ (ಸರ್ವಸಮ); ಹಿಗ್ಗುವಿಕೆ ಪ್ರತಿ ಉದ್ದವನ್ನು ಮಾಪನ ಅಂಶದಿಂದ ಗುಣಿಸುತ್ತದೆ (ಸಮರೂಪ).",
  "p.m":"ರೂಪಾಂತರ","p.dx":"ಬಲಕ್ಕೆ ಸರಿಸುವುದು (ಸ್ಥಾನಾಂತರ)","p.dy":"ಮೇಲಕ್ಕೆ ಸರಿಸುವುದು (ಸ್ಥಾನಾಂತರ)","p.k":"ಮಾಪನ ಅಂಶ k (ಹಿಗ್ಗುವಿಕೆ)",
  "ex.kite":"🪁 ಗಾಳಿಪಟದ ವಿನ್ಯಾಸ","ex.tiles":"🧱 ಟೈಲ್ ವಿನ್ಯಾಸ","ex.photo":"🖼️ ಫೋಟೋ ಗಾತ್ರ ಬದಲಾವಣೆ","ex.sofa":"🛋️ ಪೀಠೋಪಕರಣ ಸರಿಸುವ ನಕ್ಷೆ",
  "m.ry":"y-ಅಕ್ಷದಲ್ಲಿ ಪ್ರತಿಫಲನ","m.rx":"x-ಅಕ್ಷದಲ್ಲಿ ಪ್ರತಿಫಲನ","m.r90":"O ಸುತ್ತ 90° ಪ್ರದಕ್ಷಿಣ ಭ್ರಮಣ","m.r270":"O ಸುತ್ತ 90° ಅಪ್ರದಕ್ಷಿಣ ಭ್ರಮಣ","m.r180":"O ಸುತ್ತ 180° ಭ್ರಮಣ",
  "m.t":"ಸ್ಥಾನಾಂತರ: {dx} ಬಲಕ್ಕೆ, {dy} ಮೇಲಕ್ಕೆ","m.e":"ಹಿಗ್ಗುವಿಕೆ, ಮಾಪನ ಅಂಶ {k}, ಕೇಂದ್ರ O",
  "v.m":"ರೂಪಾಂತರ","v.rule":"ನಿಯಮ","v.size":"ಗಾತ್ರ ಮತ್ತು ಆಕಾರ","v.cong":"ಅದೇ ಗಾತ್ರ, ಆಕಾರ (ಸರ್ವಸಮ)","v.sim":"ಉದ್ದಗಳು × {k}, ವಿಸ್ತೀರ್ಣ × {k2} (ಸಮರೂಪ)",
  "inv.ry":"ಅದೇ ಪ್ರತಿಫಲನ ಮತ್ತೊಮ್ಮೆ","inv.rx":"ಅದೇ ಪ್ರತಿಫಲನ ಮತ್ತೊಮ್ಮೆ","inv.r90":"90° ಅಪ್ರದಕ್ಷಿಣ ತಿರುವು","inv.r270":"90° ಪ್ರದಕ್ಷಿಣ ತಿರುವು","inv.r180":"ಇನ್ನೊಂದು 180° ತಿರುವು",
  "inv.t":"ಸ್ಥಾನಾಂತರ: {dx} ಬಲಕ್ಕೆ, {dy} ಮೇಲಕ್ಕೆ","inv.e":"ಮಾಪನ ಅಂಶ {k} ಇರುವ ಹಿಗ್ಗುವಿಕೆ",
  "t1":"{name}: ಪ್ರತಿ ಬಿಂದು {rule} ನಿಯಮ ಪಾಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ A{a} ಹೋಗುವುದು A′{b} ಗೆ.",
  "t2r":"ಉದ್ದಗಳು ಮತ್ತು ಕೋನಗಳು ಬದಲಾಗುವುದಿಲ್ಲ: ಪ್ರತಿಬಿಂಬ ಆಕೃತಿಗೆ ಸರ್ವಸಮ, ಹೊಸ ಸ್ಥಳದಲ್ಲಿ ಅಥವಾ ಹೊಸ ದಿಕ್ಕಿನಲ್ಲಿ ಇದೆ ಅಷ್ಟೆ.",
  "t2e":"ಪ್ರತಿ ಉದ್ದವನ್ನು {k} ಇಂದ ಗುಣಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಸ್ತೀರ್ಣ {k2} ಪಟ್ಟು; ಕೋನಗಳು ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರತಿಬಿಂಬ ಸಮರೂಪ.",
  "t3":"ಕೇಳಿ: ಯಾವ ಒಂದು ಚಲನೆ ಪ್ರತಿಬಿಂಬವನ್ನು ಮತ್ತೆ ಆರಂಭದ ಸ್ಥಳಕ್ಕೆ ತರುತ್ತದೆ? ({inv})",
  "t4.kite":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಗಾಳಿಪಟ ಮಾಡುವವರು ಅರ್ಧ ಭಾಗ ಬಿಡಿಸಿ ಅದನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತಾರೆ; ಎರಡೂ ಕಡೆ ಸಮವಾಗಿ ಗಾಳಿಪಟ ನೇರವಾಗಿ ಹಾರುತ್ತದೆ.",
  "t4.tiles":"ನಿಜ ಜೀವನದಲ್ಲಿ: ನೆಲದ ವಿನ್ಯಾಸಗಳು ಒಂದೇ ಟೈಲ್ ಅನ್ನು ತಿರುಗಿಸಿ ಮತ್ತು ಸರಿಸಿ ಖಾಲಿ ಜಾಗವಿಲ್ಲದೆ ಪುನರಾವರ್ತಿಸುತ್ತವೆ.",
  "t4.photo":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಫೋಟೋ ಗಾತ್ರ ಬದಲಿಸುವುದು ಹಿಗ್ಗುವಿಕೆ; ಅಗಲ ಮತ್ತು ಎತ್ತರಕ್ಕೆ ಒಂದೇ ಮಾಪನ ಅಂಶ ಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ ಚಿತ್ರ ಎಳೆದಂತಾಗುತ್ತದೆ.",
  "t4.sofa":"ನಿಜ ಜೀವನದಲ್ಲಿ: ನಕ್ಷೆಯಲ್ಲಿ ಸೋಫಾ ಸರಿಸುವುದು ಸ್ಥಾನಾಂತರ: ಪ್ರತಿ ಮೂಲೆ {dx} ಬಲಕ್ಕೆ, {dy} ಮೇಲಕ್ಕೆ ಚಲಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: A{a} ಗೆ {name} ಮಾಡಲಾಗಿದೆ. A′ ಎಲ್ಲಿದೆ?","s1a":"ನಿಯಮ: {rule}",
  "q2":"P{p} ಅನ್ನು {ax}-ಅಕ್ಷದಲ್ಲಿ ಪ್ರತಿಫಲಿಸಿ. P′ ಎಲ್ಲಿದೆ?",
  "q3":"P{p} ಅನ್ನು {a} ಬಲಕ್ಕೆ, {b} ಮೇಲಕ್ಕೆ ಸರಿಸಿ (ಋಣ ಸಂಖ್ಯೆ = ಎಡಕ್ಕೆ ಅಥವಾ ಕೆಳಕ್ಕೆ). P′ ಎಲ್ಲಿದೆ?",
  "q4":"{w} cm × {h} cm ಫೋಟೋವನ್ನು ಮಾಪನ ಅಂಶ {k} ಇಂದ ಹಿಗ್ಗಿಸಲಾಗಿದೆ. ಹೊಸ ಗಾತ್ರ ಎಷ್ಟು, ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು ಪಟ್ಟು?","s4b":"ವಿಸ್ತೀರ್ಣ × k² = × {k2}","a4":"{W} cm × {H} cm, ವಿಸ್ತೀರ್ಣ × {k2}",
  "c.move":"▶ ಆಕೃತಿ ಚಲಿಸುತ್ತಿದೆ…","c.done":"✔ ಪ್ರತಿಬಿಂಬ ಬಿಡಿಸಲಾಗಿದೆ (′)",
  "p.m2":"ನಂತರ ಎರಡನೇ ಚಲನೆ","ex.stencil":"🎨 ಕಲಾ ಅಚ್ಚು: ಸತತ ಎರಡು ಚಲನೆಗಳು","t4.stencil":"ಅಚ್ಚು ಕಲೆ ಒಂದು ಆಕೃತಿಯನ್ನು ತಿರುಗಿಸಿ, ಮಗುಚಿ ಪುನರಾವರ್ತಿಸುತ್ತದೆ: ಪ್ರತಿ ಹಂತ ದೃಢ ಚಲನೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಪ್ರತಿ ಸರ್ವಸಮ.",
  "t5":"ಅನುಕ್ರಮ: ಮೊದಲು {n1}, ನಂತರ {n2}: A {a} → {b} → {c}. ಪ್ರತಿ ಚಲನೆ ದೃಢ, ಆದ್ದರಿಂದ ಅಂತಿಮ ಪ್ರತಿಬಿಂಬ ಆರಂಭದ ಆಕೃತಿಗೆ ಸರ್ವಸಮ. ಹಿಂತಿರುಗಿಸಲು ಮೊದಲು {i2}, ನಂತರ {i1}.",
  "t6":"ವ್ಯಾಖ್ಯೆಗಳು: ಪ್ರತಿಫಲನದಲ್ಲಿ ಕನ್ನಡಿ ರೇಖೆ ಪ್ರತಿ ರೇಖಾಖಂಡ PP′ ನ ಲಂಬ ದ್ವಿಭಾಜಕ; ಭ್ರಮಣ ಪ್ರತಿ ಬಿಂದುವನ್ನು O ಯಿಂದ ಅದೇ ದೂರದಲ್ಲಿಟ್ಟು ಅದೇ ಕೋನ ತಿರುಗಿಸುತ್ತದೆ; ಸ್ಥಾನಾಂತರ ಪ್ರತಿ ಬಿಂದುವನ್ನು ಅದೇ ದೂರ ಅದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಸರಿಸುತ್ತದೆ.",
  "q5":"ಬಿಂದು P{p} ಅನ್ನು ಮೊದಲು {a}, ನಂತರ {b} ಮೂಲಕ ಸರಿಸಲಾಗುತ್ತದೆ. ಅದು ಎಲ್ಲಿ ತಲುಪುತ್ತದೆ?","s5":"ದೃಢ ಚಲನೆಗಳ ಅನುಕ್ರಮ ಉದ್ದ ಮತ್ತು ಕೋನಗಳನ್ನು ಬದಲಿಸದು: ಪ್ರತಿಬಿಂಬ ಸರ್ವಸಮ"
 }
},
kw:{
  en:{law:["transformation","reflection in","translation","enlarge the","x-axis","y-axis","image of"],
    thenw:[" then "," and then "],ex:{stencil:["stencil","two moves","sequence of"],kite:["kite"],tiles:["tile","tiling pattern"],photo:["photo","picture","resize"],sofa:["sofa","furniture","floor plan","table","bed"]},
    trw:["transformation","x-axis","y-axis","x axis","y axis","the origin","on the grid","floor plan"],
    refl:["reflect","reflection","mirror image"],rot:["rotate","rotation","turn the"],acw:["anticlockwise","anti-clockwise","counterclockwise","counter-clockwise"],tr:["translate","translation","slide","move the"],enl:["enlarge","enlargement","scale factor","resize"],
    xax:["x-axis","x axis"],yax:["y-axis","y axis"],right:["right"],left:["left"],up:["up"],down:["down"]},
  es:{law:["transformación","reflexión en","traslación","eje x","eje y"],
    thenw:[" luego "," y después "],ex:{stencil:["plantilla"],kite:["cometa","papalote"],tiles:["baldosa","azulejo"],photo:["foto","imagen"],sofa:["sofá","mueble","plano de la casa","mesa","cama"]},
    trw:["transformación","eje x","eje y","el origen","en la cuadrícula","plano de la casa"],
    refl:["refleja","reflexión"],rot:["gira","giro","rota"],acw:["antihorario"],tr:["traslada","traslación","mueve","desliza"],enl:["amplía","amplia","ampliación","factor de escala"],
    xax:["eje x","eje de las x"],yax:["eje y","eje de las y"],right:["derecha"],left:["izquierda"],up:["arriba"],down:["abajo"]},
  hi:{law:["रूपांतरण","स्थानांतरण","x-अक्ष","y-अक्ष"],
    thenw:[" फिर "],ex:{stencil:["स्टेंसिल"],kite:["पतंग"],tiles:["टाइल"],photo:["फ़ोटो","फोटो","चित्र"],sofa:["सोफ़ा","सोफा","फ़र्नीचर","नक्शा"]},
    trw:["रूपांतरण","x-अक्ष","y-अक्ष","मूल बिंदु","फ़र्श का नक्शा"],
    refl:["परावर्तन","परावर्तित"],rot:["घुमा","घूर्णन"],acw:["वामावर्त"],tr:["स्थानांतरण","खिसका"],enl:["आवर्धन","पैमाना गुणक","बड़ा कर"],
    xax:["x-अक्ष","x अक्ष"],yax:["y-अक्ष","y अक्ष"],right:["दाएँ","दाईं","दायें"],left:["बाएँ","बाईं","बायें"],up:["ऊपर"],down:["नीचे"]},
  te:{law:["రూపాంతర","స్థానాంతర","x-అక్ష","y-అక్ష"],
    thenw:[" తర్వాత "],ex:{stencil:["స్టెన్సిల్"],kite:["గాలిపటం"],tiles:["టైల్"],photo:["ఫోటో","చిత్రం"],sofa:["సోఫా","ఫర్నిచర్"]},
    trw:["రూపాంతర","x-అక్ష","y-అక్ష","మూలబిందు"],
    refl:["పరావర్తన"],rot:["తిప్ప","భ్రమణ"],acw:["అపసవ్య"],tr:["స్థానాంతర","జరప"],enl:["వ్యాకోచ","స్కేలు కారకం"],
    xax:["x-అక్ష","x అక్ష"],yax:["y-అక్ష","y అక్ష"],right:["కుడి"],left:["ఎడమ"],up:["పైకి","పైన"],down:["కిందికి","క్రిందికి","కింద"]},
  ta:{law:["உருமாற்ற","x-அச்ச","y-அச்ச","தள வரைபட"],
    thenw:[" பின் "," பின்னர் "],ex:{stencil:["அச்சு"],kite:["பட்டம்"],tiles:["ஓடு"],photo:["புகைப்பட","படம்"],sofa:["சோபா","தளபாட"]},
    trw:["உருமாற்ற","x-அச்ச","y-அச்ச","ஆதிப்புள்ளி","தள வரைபட"],
    refl:["எதிரொளி"],rot:["சுழற்று","சுழற்சி"],acw:["இடஞ்சுழி"],tr:["இடப்பெயர்ச்சி","நகர்த்து"],enl:["விரிவாக்க","அளவுக் காரணி","பெரிதாக்க"],
    xax:["x-அச்ச","x அச்ச"],yax:["y-அச்ச","y அச்ச"],right:["வலது","வலப்புற"],left:["இடது","இடப்புற"],up:["மேலே"],down:["கீழே"]},
  kn:{law:["ರೂಪಾಂತರ","x-ಅಕ್ಷ","y-ಅಕ್ಷ"],
    thenw:[" ನಂತರ "],ex:{stencil:["ಅಚ್ಚು"],kite:["ಗಾಳಿಪಟ"],tiles:["ಟೈಲ್"],photo:["ಫೋಟೋ","ಚಿತ್ರ"],sofa:["ಸೋಫಾ","ಪೀಠೋಪಕರಣ"]},
    trw:["ರೂಪಾಂತರ","x-ಅಕ್ಷ","y-ಅಕ್ಷ","ಮೂಲಬಿಂದು"],
    refl:["ಪ್ರತಿಫಲ"],rot:["ತಿರುಗಿಸ","ಭ್ರಮಣ"],acw:["ಅಪ್ರದಕ್ಷಿಣ"],tr:["ಸ್ಥಾನಾಂತರ","ಸರಿಸಿ"],enl:["ಹಿಗ್ಗಿಸ","ಹಿಗ್ಗುವಿಕೆ","ಮಾಪನ ಅಂಶ"],
    xax:["x-ಅಕ್ಷ","x ಅಕ್ಷ"],yax:["y-ಅಕ್ಷ","y ಅಕ್ಷ"],right:["ಬಲಕ್ಕೆ","ಬಲ"],left:["ಎಡಕ್ಕೆ","ಎಡ"],up:["ಮೇಲೆ","ಮೇಲಕ್ಕೆ"],down:["ಕೆಳಗೆ","ಕೆಳಕ್ಕೆ"]}
}
});
})(window.TB);
