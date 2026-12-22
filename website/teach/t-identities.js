// Algebraic Identities — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='identities', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const IDS=['(a + b)²','(a − b)²','a² − b²'];
const FORM=['(a + b)² = a² + 2ab + b²','(a − b)² = a² − 2ab + b²','a² − b² = (a + b)(a − b)'];
const md=v=>Math.max(0,IDS.indexOf(v));   // any unknown choice → (a + b)²
const U=s=>s?' '+s:'';
const PAL={path:['#66bb6a','#bcaaa4','#8d6e63'],mental:['#42a5f5','#7e57c2','#ec407a'],tiles:['#ffcc80','#ef6c00','#bf360c'],fields:['#9ccc65','#fdd835','#8d6e63']};
TB.topic({
id:ID, subj:'math', ord:55, short:"(a + b)² = a² + 2ab + b²",
hint:[],
// identity words, "difference of two squares", "mental maths" (any language) beat Binomial's (a + b) pattern and Squares' "squared"
route:[{re:'^(?!.*(\\b(sin|cos|tan|sec|cosec|cot)\\b|trig|θ)).*\\b(identit|identidad)', kw:'idw', s:20}],   // "identity" without trig words
formula:'(a ± b)² = a² ± 2ab + b²  ·  a² − b² = (a + b)(a − b)',
params:{ a:{l:'p.a',u:'',min:1,max:200,step:0.5}, b:{l:'p.b',u:'',min:0.5,max:100,step:0.5}, id:{l:'p.id',choice:IDS} },
examples:[
  {id:'path',set:{a:10,b:2,id:IDS[0]}},
  {id:'mental',set:{a:100,b:3,id:IDS[0]}},
  {id:'tiles',set:{a:8,b:3,id:IDS[1]}},
  {id:'fields',set:{a:50,b:20,id:IDS[2]}},
  {id:'cube',set:{a:3,b:1,id:IDS[0]}}
],
calc(p){ const a=clamp(+p.a||1,1,200), b=clamp(+p.b||0.5,0.5,100), m=md(p.id), A=a*a, B=b*b, AB=a*b, s=a+b, d=a-b;
  const v=m===0?s*s:m===1?d*d:A-B;
  const lhs=m===0?`(${fmt(a)} + ${fmt(b)})²`:m===1?`(${fmt(a)} − ${fmt(b)})²`:`${fmt(a)}² − ${fmt(b)}²`;
  const rhs=m===0?`${fmt(A)} + ${fmt(2*AB)} + ${fmt(B)}`:m===1?`${fmt(A)} − ${fmt(2*AB)} + ${fmt(B)}`:`${fmt(s)} × ${d<0?'('+fmt(d)+')':fmt(d)}`;
  const chk=m===0?`${fmt(s)}² = ${fmt(v)}`:m===1?`${d<0?'('+fmt(d)+')':fmt(d)}² = ${fmt(v)}`:`${fmt(A)} − ${fmt(B)} = ${fmt(v)}`;
  return {a,b,m,A,B,AB,s,d,v,lhs,rhs,chk}; },
vals(p,r,ex){ if(ex.id==='cube') return [[tx('v.id'),'(a + b)³ = a³ + 3a²b + 3ab² + b³'],['a, b',fmt(r.a)+', '+fmt(r.b)+' cm'],['a³, 3a²b',fmt(r.a**3)+', '+fmt(3*r.A*r.b)],['3ab², b³',fmt(3*r.a*r.B)+', '+fmt(r.b**3)],['(a + b)³',fmt(r.s**3)+' cm³']];
  const u=exT(this,ex,'u');
  return [[tx('v.id'),FORM[r.m]],['a',fmt(r.a)+U(u)],['b',fmt(r.b)+U(u)],['a²',fmt(r.A)],['2ab',fmt(2*r.AB)],['b²',fmt(r.B)],[r.lhs,fmt(r.v)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=x=>{ const y=Math.round(x*100)/100; return y<0?'(−'+fmt(-y,Number.isInteger(y)?0:Number.isInteger(y*10)?1:2)+')':fmt(y,Number.isInteger(y)?0:Number.isInteger(y*10)?1:2); }, a=f(r.a), b=f(r.b), A=f(r.A), B=f(r.B), AB=f(r.AB), AB2=f(2*r.AB), v=f(r.v), u=exT(this,ex,'u')||'', U2=u?' '+u+'²':'', S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const N=x=>Math.round(x*100)/100, Q=(x,y)=>Math.abs(x-N(y))<1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  if(ex.id==='cube'){ const s=f(r.s);
    out.push(S('cube1',{a,b,s}));
    out.push(S('cube2'));
    out.push(S('cube3',{a,b,a3:f(r.a**3),sl:f(3*r.A*r.b),ro:f(3*r.a*r.B),b3:f(r.b**3)}));
    out.push(S('cube4',{v:f(r.s**3),s}));
    out.push(S('cubeTry')); return out; }
  const fl=S('fl.'+ex.id,{a,b}), o={fl,a,b,A,B,AB,AB2,v,U2,s:f(r.s),d:f(r.d)};
  if(r.m===0){
    out.push(S('sq1',o));
    out.push(S('sq2',o));
    out.push(S('sq3',o));
    out.push(S('sq4',Object.assign({q:Q(N(r.s)*N(r.s),r.v)},o))); }
  else if(r.m===1){
    out.push(S('d1',o));
    out.push(S('d2',o));
    out.push(S(r.d<0?'d3neg':'d3',o));
    out.push(S('d4',Object.assign({q:Q(N(r.d)*N(r.d),r.v)},o))); }
  else {
    out.push(S('e1',o));
    out.push(S('e2',o));
    out.push(S(r.d<0?'e3neg':'e3',Object.assign({q:Q(N(r.s)*N(r.d),r.v)},o)));
    out.push(S('e4',o)); }
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={a:fmt(r.a),b:fmt(r.b),A:fmt(r.A),B:fmt(r.B),AB:fmt(r.AB),AB2:fmt(2*r.AB),s:fmt(r.s),d:fmt(r.d),v:fmt(r.v),chk:r.chk,lhs:r.lhs,d2:fmt(r.d*r.d),ds:fmt(r.A-r.B)};
  const t4=ex.id==='tiles'&&r.b>=r.a?'t4.tiles2':ex.id==='fields'&&r.b>=r.a?'t4.fields2':'t4.'+ex.id;
  if(ex.id==='cube') return [tx('t1.cube',{a:o.a,b:o.b,v:fmt(r.s**3),a3:fmt(r.a**3),b3:fmt(r.b**3),m:fmt(3*r.AB*r.s)}),tx('t2.cube'),tx('t5'),tx('t6')];
  return [tx('t1.'+r.m,o),tx('t2',o),tx('t3.'+r.m,o),tx(t4,o),tx('t5'),tx('t6')]; },
drawCube(c,W,H,p,t){ const a=clamp(+p.a||1,1,200), b=clamp(+p.b||0.5,0.5,100), fin=t>=999, ph=fin?1:(t%9)/9, k=fin?8:Math.min(8,Math.floor(ph/0.75*8)+1); sky(c,W,H); c.save();
  const S=300/(a+b), A=a*S, B=b*S, ox=230, oy=440, dx=0.55, dy=0.4;
  const P=(x,y,z)=>[ox+x+y*dx,oy-z-y*dy];
  const box=(x,y,z,w,d,h,col)=>{ const f=(pts,cl)=>{ c.fillStyle=cl; c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.stroke(); };
    f([P(x,y,z),P(x+w,y,z),P(x+w,y,z+h),P(x,y,z+h)],col); f([P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)],col); f([P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)],col); };
  const blocks=[[0,B,0,A,A,A,'#ef5350','a³'],[A,B,0,B,A,A,'#42a5f5','a²b'],[0,0,0,A,B,A,'#42a5f5','a²b'],[0,B,A,A,A,B,'#42a5f5','a²b'],[A,0,0,B,B,A,'#66bb6a','ab²'],[A,B,A,B,A,B,'#66bb6a','ab²'],[0,0,A,A,B,B,'#66bb6a','ab²'],[A,0,A,B,B,B,'#ffca28','b³']];
  // back to front: larger y first, then lower z
  const ord=blocks.map((q,i)=>[q,i]).filter(([q,i])=>i<k).sort((u,v)=>(v[0][1]-u[0][1])||(u[0][2]-v[0][2]));
  ord.forEach(([q])=>box(q[0],q[1],q[2],q[3],q[4],q[5],q[6]));
  label(c,'a = '+fmt(a),ox+A/2,oy+22,THEME.force,15); label(c,'b = '+fmt(b),ox+A+B/2,oy+22,THEME.gold,15);
  readout(c,['(a + b)³ = a³ + 3a²b + 3ab² + b³','('+fmt(a)+' + '+fmt(b)+')³ = '+fmt(a**3)+' + '+fmt(3*a*a*b)+' + '+fmt(3*a*b*b)+' + '+fmt(b**3),'= '+fmt((a+b)**3)],W-470,24);
  c.restore(); },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='cube') return this.drawCube(c,W,H,p,t);
  sky(c,W,H,THEME.sky,THEME.sky);
  const P=PAL[ex.id]||PAL.path, fin=t>=999, ph=fin?1:(t%8)/8, m=r.m, u=exT(this,ex,'u');
  readout(c,[exName(this,ex),FORM[m],`${r.lhs} = ${r.rhs} = ${fmt(r.v)}`],20,12);
  const big=Math.max(r.a,r.b), sm=Math.min(r.a,r.b), X=80, Y=150;
  const box=(x,y,w,h,col,al)=>{ c.globalAlpha=al; c.fillStyle=col; c.fillRect(x,y,w,h); c.globalAlpha=Math.min(1,al*1.5); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x,y,w,h); c.globalAlpha=1; };
  const k=i=>fin?1:clamp((ph-0.08-i*0.17)/0.15,0,1);   // piece i appears
  c.save();
  if(m===0){ const K=320/(r.a+r.b), A=r.a*K, B=r.b*K, off=i=>(1-k(i))*120;
    box(X,Y-off(0),A,A,P[0],k(0)); box(X+A+off(1),Y,B,A,P[1],k(1)); box(X,Y+A+off(2),A,B,P[1],k(2)); box(X+A+off(3),Y+A+off(3),B,B,P[2],k(3));
    c.restore(); c.save();
    label(c,'a² = '+fmt(r.A),X+A/2,Y+A/2,THEME.ink,16); label(c,'ab = '+fmt(r.AB),X+A+B/2,Y+A/2-30,THEME.ink,14); label(c,'ab = '+fmt(r.AB),X+A/2,Y+A+B/2+4,THEME.ink,14); label(c,'b² = '+fmt(r.B),X+A+B/2+30,Y+A+B/2+26,THEME.ink,14);
    label(c,'a = '+fmt(r.a)+U(u),X+A/2,Y-18,THEME.vel,15); label(c,'b = '+fmt(r.b),X+A+B/2+20,Y-18,THEME.force,15);
    label(c,'(a + b)² = '+fmt(r.s)+'² = '+fmt(r.v),X+160,Y+356,THEME.gold,18); }
  else if(m===1){ const K=320/big, S=big*K, D=Math.abs(r.d)*K, Bw=sm*K;
    box(X,Y,S,S,P[0],0.55);
    c.globalAlpha=0.7*k(0); c.fillStyle=P[1]; c.fillRect(X+D,Y,S-D,S); c.globalAlpha=0.7*k(1); c.fillRect(X,Y+D,S,S-D);
    c.globalAlpha=k(2)*(fin?1:0.6+0.4*Math.sin(t*6)); c.fillStyle=P[2]; c.fillRect(X+D,Y+D,S-D,S-D); c.globalAlpha=1;
    c.strokeStyle=THEME.gold; c.lineWidth=5; c.globalAlpha=0.3+0.7*k(3); c.strokeRect(X,Y,D,D); c.globalAlpha=1;
    c.restore(); c.save();
    label(c,'(a − b)² = '+fmt(r.d*r.d),X+Math.max(D,90)/2+10,Y+Math.max(D/2,24),THEME.gold,15,'left');
    label(c,'− ab',X+D+(S-D)/2,Y+Math.min(D/2,S/2),THEME.ink,14); label(c,'− ab',X+Math.min(D/2,S/2),Y+D+(S-D)/2,THEME.ink,14); label(c,'+ b²',X+D+(S-D)/2+24,Y+D+(S-D)/2+20,THEME.ink,14);
    label(c,'a = '+fmt(r.a)+U(u),X+S/2,Y-18,THEME.vel,15); label(c,'b = '+fmt(r.b),X+S+40,Y+D+(S-D)/2,THEME.force,15);
    if(r.b>r.a) label(c,tx('c.sw'),X+160,Y+390,THEME.muted,14);
    label(c,`${fmt(r.A)} − ${fmt(2*r.AB)} + ${fmt(r.B)} = ${fmt(r.v)}`,X+160,Y+356,THEME.gold,18); }
  else { const K=Math.min(320/big,780/(big+sm)), S=big*K, Bw=sm*K, D=S-Bw, mv=fin?1:clamp((ph-0.35)/0.35,0,1);
    box(X,Y,S,D,P[0],0.75);   // top strip: big × (big − small)
    c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.globalAlpha=1-0.7*k(0); c.strokeRect(X+D,Y+D,Bw,Bw); c.globalAlpha=1; c.setLineDash([]);
    // the lower-left piece (big − small) × small slides and turns to the right end of the strip
    const x0=X+D/2, y0=Y+D+Bw/2, x1=X+S+Bw/2, y1=Y+D/2, cx=x0+(x1-x0)*mv, cy=y0+(y1-y0)*mv;
    c.save(); c.translate(cx,cy); c.rotate(-mv*Math.PI/2); c.globalAlpha=0.75; c.fillStyle=P[1]; c.fillRect(-D/2,-Bw/2,D,Bw); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(-D/2,-Bw/2,D,Bw); c.restore();
    if(mv>=1){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.strokeRect(X,Y,S+Bw,D); }
    c.restore(); c.save();
    label(c,'a = '+fmt(r.a)+U(u),X+S/2,Y-18,THEME.vel,15); label(c,'b = '+fmt(r.b),X+D+Bw/2,Y+S+18,THEME.force,15);
    label(c,'(a + b) = '+fmt(r.s),X+(S+Bw)/2,Y+Math.max(D,30)/2,THEME.ink,15);
    label(c,'(a − b) = '+fmt(r.d),X+S+Bw+70,Y+Math.max(D,30)/2,THEME.ink,14);
    if(r.b>=r.a) label(c,tx('c.neg'),X+200,Y+390,THEME.muted,14);
    label(c,`${fmt(r.a)}² − ${fmt(r.b)}² = ${fmt(r.s)} × ${fmt(r.d)} = ${fmt(r.v)}`,X+200,Y+356,THEME.gold,18); }
  c.restore();
  // the example: a small picture in the corner
  const ic={path:'🌿',mental:'🧠',tiles:'🔶',fields:'🌾'}[ex.id]||'🌿';
  c.save(); c.font='44px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic,880,470+(fin?0:6*Math.sin(t*2))); c.restore();
},
problems(p,r,ex){
  let cur={from:true,q:tx('q1',{f:FORM[r.m],l:r.lhs}),steps:[`${r.lhs} = ${r.rhs}`,r.chk],ans:`${r.lhs} = ${fmt(r.v)}`};
  const n2=pick([101,102,103,104,105,51,52,61,71,201,302]), a2=n2>=100?Math.floor(n2/100)*100:Math.floor(n2/10)*10, b2=n2-a2;
  const q2={q:tx('q2',{n:n2}),steps:[`${n2}² = (${a2} + ${b2})²`,`= ${a2*a2} + ${2*a2*b2} + ${b2*b2} = ${n2*n2}`],ans:`${n2}² = ${n2*n2}`};
  const n3=pick([99,98,97,49,48,59,199,29,39,69]), a3=Math.ceil(n3/10)*10, b3=a3-n3;
  const q3={q:tx('q3',{n:n3}),steps:[`${n3}² = (${a3} − ${b3})²`,`= ${a3*a3} − ${2*a3*b3} + ${b3*b3} = ${n3*n3}`],ans:`${n3}² = ${n3*n3}`};
  const P4=pick([[47,53],[48,52],[98,102],[19,21],[29,31],[57,63],[96,104],[37,43]]), a4=(P4[0]+P4[1])/2, b4=(P4[1]-P4[0])/2;
  const q4={q:tx('q4',{p:P4[0],q:P4[1]}),steps:[`${P4[0]} × ${P4[1]} = (${a4} − ${b4})(${a4} + ${b4})`,`= ${a4}² − ${b4}² = ${a4*a4} − ${b4*b4} = ${P4[0]*P4[1]}`],ans:`${P4[0]} × ${P4[1]} = ${P4[0]*P4[1]}`};
  if(ex.id==='cube') cur={from:true,q:tx('q1.cube',{a:fmt(r.a),b:fmt(r.b)}),steps:['(a + b)³ = a³ + 3a²b + 3ab² + b³',fmt(r.a**3)+' + '+fmt(3*r.A*r.b)+' + '+fmt(3*r.a*r.B)+' + '+fmt(r.b**3)],ans:fmt(r.s**3)};
  const n5=pick([101,99,102,98,1001]), d5=n5>1000?1:n5-100, base=n5>1000?1000:100;
  const q5={q:tx('q5',{n:n5}),steps:[`${n5}³ = (${base} ${d5<0?'−':'+'} ${Math.abs(d5)})³`,`= ${base}³ ${d5<0?'−':'+'} 3 × ${base}² × ${Math.abs(d5)} + 3 × ${base} × ${d5*d5} ${d5<0?'−':'+'} ${Math.abs(d5**3)}`],ans:fmt(n5**3)};
  const T=pick([[1,2,3],[2,3,4],[1,3,5]]), s6=T[0]+T[1]+T[2];
  const q6={q:tx('q6',{x:T[0],y:T[1],z:T[2]}),steps:['(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx',`= ${T[0]**2} + ${T[1]**2} + ${T[2]**2} + ${2*T[0]*T[1]} + ${2*T[1]*T[2]} + ${2*T[2]*T[0]}`],ans:`${s6*s6} = ${s6}²`};
  const k7=pick([2,3,4,5,6]);
  const q7={q:tx('q7',{e:`(x² − ${k7*k7}) ÷ (x + ${k7})`}),steps:[`x² − ${k7*k7} = (x + ${k7})(x − ${k7})`,tx('s7')],ans:`x − ${k7}`};
  const a8=pick([2,3,4]), b8=pick([1,2,3]);
  const q8={q:tx('q8',{e:`${a8}³ + ${b8}³`}),steps:['a³ + b³ = (a + b)(a² − ab + b²)',`= ${a8+b8} × (${a8*a8} − ${a8*b8} + ${b8*b8})`],ans:String(a8**3+b8**3)};
  return [cur,q2,q3,q4,q5,q6,q7,q8]; },
// "47 × 53" → a² − b²; "103²" / "98²" → (100 ± b)²; otherwise a, b in order and the identity from its words
parse(q,nums,setP,x){ const K=x.KW, num='(\\d+(?:\\.\\d+)?)';
  const pr=q.match(new RegExp(num+'\\s*x\\s*'+num)), sq=q.match(new RegExp(num+'\\s*(²|\\^\\s*2(?!\\d)|squared|al cuadrado)'));
  const use=vs=>nums.forEach(n=>{ if(vs.includes(n.v)) n.kind='used'; });
  if(pr&&+pr[1]!==+pr[2]){ const P1=+pr[1], P2=+pr[2], a=(P1+P2)/2, b=Math.abs(P1-P2)/2; setP('a',a); setP('b',b); setP('id',IDS[2],`${P1} × ${P2} = ${fmt(a)}² − ${fmt(b)}²`); use([P1,P2]); return; }
  const n0=sq?+sq[1]:pr?+pr[1]:null;
  if(n0!=null&&n0>=2){ let base=n0>=100&&Math.abs(n0-Math.round(n0/100)*100)<=10?Math.round(n0/100)*100:Math.round(n0/10)*10; let d=+(n0-base).toFixed(4);
    if(d===0){ base=n0-1; d=1; }
    setP('a',base); setP('b',Math.abs(d)); setP('id',d>0?IDS[0]:IDS[1],`${fmt(n0)}² = (${fmt(base)} ${d>0?'+':'−'} ${fmt(Math.abs(d))})²`); use([n0]); return; }
  const ns=nums.filter(n=>n.kind!=='used'&&n.v>0); if(ns[0]){ setP('a',ns[0].v); ns[0].kind='used'; } if(ns[1]){ setP('b',ns[1].v); ns[1].kind='used'; }
  if(x.has(q,K.ds||[])) setP('id',IDS[2],FORM[2]); else if(x.has(q,K.im||[])) setP('id',IDS[1],FORM[1]); else if(x.has(q,K.ip||[])) setP('id',IDS[0],FORM[0]); },
tests:[
  ["en","algebraic identity: a square lawn of side 10 m with a 2 m path along two sides, total area (a + b)²","path",{"a":10,"b":2,"id":"(a + b)²"}],
  ["en","mental maths trick: work out 103² with an identity","mental",{"a":100,"b":3,"id":"(a + b)²"}],
  ["en","tile design identity: square tile of side 8 cm with 3 cm strips cut off, (a − b)²","tiles",{"a":8,"b":3,"id":"(a − b)²"}],
  ["en","difference of two squares: a square field of 50 m with a 20 m square corner removed","fields",{"a":50,"b":20,"id":"a² − b²"}],
  ["en","use an identity to find 47 × 53","fields",{"a":50,"b":3,"id":"a² − b²"}],
  ["en","98² using the identity (a − b)²","fields",{"a":100,"b":2,"id":"(a − b)²"}],
  ["es","identidad notable: calcula 103² con cálculo mental","mental",{"a":100,"b":3,"id":"(a + b)²"}],
  ["es","diferencia de cuadrados en un campo: 48 × 52","fields",{"a":50,"b":2,"id":"a² − b²"}],
  ["hi","बीजीय सर्वसमिका से 103² का मान मन में निकालिए","mental",{"a":100,"b":3,"id":"(a + b)²"}],
  ["hi","वर्गों का अंतर: 50 मीटर के वर्गाकार खेत से 20 मीटर का कोना हटाया","fields",{"a":50,"b":20,"id":"a² − b²"}],
  ["te","బీజీయ సర్వసమీకరణం (a − b)²: 8 cm టైల్ నుండి 3 cm పట్టీలు కోశారు","tiles",{"a":8,"b":3,"id":"(a − b)²"}],
  ["ta","இயற்கணித முற்றொருமை: 98 × 102 மனக்கணக்கு","mental",{"a":100,"b":2,"id":"a² − b²"}],
  ["kn","ಬೀಜಗಣಿತದ ನಿತ್ಯಸಮೀಕರಣ (a + b)²: 10 ಮೀಟರ್ ಹುಲ್ಲುಹಾಸಿಗೆ 2 ಮೀಟರ್ ದಾರಿ","path",{"a":10,"b":2,"id":"(a + b)²"}],
  ["en","cube identity (a + b)³ with building blocks a = 3 cm, b = 1 cm","cube",{"a":3,"b":1}],
  ["es","identidad del cubo (a + b)³ con bloques: a = 3, b = 1","cube",{"a":3,"b":1}],
  ["hi","घन सर्वसमिका (a + b)³ ब्लॉकों से: a = 3, b = 1","cube",{"a":3,"b":1}],
  ["te","ఘన సర్వసమీకరణం (a + b)³ దిమ్మెలతో: a = 3, b = 1","cube",{"a":3,"b":1}],
  ["ta","கன முற்றொருமை (a + b)³ கட்டைகளால்: a = 3, b = 1","cube",{"a":3,"b":1}],
  ["kn","ಘನ ನಿತ್ಯಸಮೀಕರಣ (a + b)³ ಬ್ಲಾಕ್‌ಗಳಿಂದ: a = 3, b = 1","cube",{"a":3,"b":1}]
],
i18n:{
 en:{
  "name":"Algebraic Identities ((a + b)², a² − b²)",
  "fsub":"three identities, each one an area picture that is true for every a and b",
  "idea":"Draw it as areas: a square of side a + b is made of a², two a × b rectangles and b². That is why (a + b)² = a² + 2ab + b², not a² + b².",
  "p.a":"a","p.b":"b","p.id":"identity",
  "ex.path":"🌿 Square garden with a path","ex.mental":"🧠 Mental maths tricks","ex.tiles":"🔶 Tile designs","ex.fields":"🌾 Difference of two square fields",
  "path.u":"m","mental.u":"","tiles.u":"cm","fields.u":"m",
  "v.id":"identity",
  "t1.0":"The square of side {a} + {b} = {s} splits into {A} + {AB} + {AB} + {B} = {v}.",
  "t1.1":"From a square of side {a}, cut two {a} × {b} strips ({AB2}) and add back the corner {B}, cut twice: {A} − {AB2} + {B} = {v}.",
  "t1.2":"Remove a {b} × {b} corner from a {a} × {a} square: {A} − {B} = {v}. Move one piece and the L becomes a {s} × {d} rectangle.",
  "t2":"Check it directly: {chk}. The identity gives the same answer with easier numbers.",
  "t3.0":"Ask: why is {lhs} not just {A} + {B}? The two rectangles 2ab = {AB2} are missing.",
  "t3.1":"Ask: why do we add {B} back? The corner square was taken away twice.",
  "t3.2":"Ask: how does this turn {s} × {d} into an easy subtraction in your head?",
  "t4.path":"A path {b} m wide along two sides of a {a} m lawn adds {AB2} + {B} m² of paving: 2ab + b².",
  "t4.mental":"Mental maths: pick a round number a and a small step b, then use the identity instead of long multiplication.",
  "t4.tiles":"Cutting strips {b} wide from a square tile of side {a} leaves a centre square ({a} − {b})² = {d2}.",
  "t4.tiles2":"The strips ({b}) are as wide as the tile ({a}): nothing is left, yet (a − b)² = (b − a)² still holds.",
  "t4.fields":"A farmer sells a {b} m square corner of a {a} m square field: the land left is {ds} m², the same as ({a} + {b}) × ({a} − {b}).",
  "t4.fields2":"The corner ({b}) is as big as the field ({a}): choose b smaller than a for a real field; the algebra still works.",
  "q1":"On the board: use {f} to work out {l}.",
  "q2":"Use (a + b)² to work out {n}² in your head.","q3":"Use (a − b)² to work out {n}² in your head.","q4":"Use a² − b² = (a + b)(a − b) to work out {p} × {q}.",
  "c.sw":"b > a: (a − b)² = (b − a)²","c.neg":"b ≥ a: a² − b² is zero or negative",
  "ex.cube":"🧊 Building blocks: (a + b)³",
  "cube.u":"cm",
  "t1.cube":"A cube of side {a} + {b} splits into 8 blocks: one a³ = {a3}, three a²b, three ab², one b³ = {b3}. Together (a + b)³ = {v}.",
  "t2.cube":"Also (a − b)³ = a³ − 3a²b + 3ab² − b³, and a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²).",
  "t5":"Three terms: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx (a square split into 9 pieces). If x + y + z = 0 then x³ + y³ + z³ = 3xyz.",
  "t6":"Identities simplify fractions too: cancel a common factor, e.g. (x² − 9) ÷ (x + 3) = x − 3 (for x ≠ −3).",
  "q1.cube":"On the board: expand (a + b)³ for a = {a} and b = {b}.",
  "q5":"Use (a ± b)³ to find {n}³ without a calculator.",
  "q6":"Use (x + y + z)² to find ({x} + {y} + {z})².",
  "q7":"Simplify {e}.",
  "s7":"Cancel the common factor",
  "q8":"Use a³ + b³ = (a + b)(a² − ab + b²) to work out {e}.",
  "sw.cube1":"A cube with edges {a} + {b} = {s} cm is cut into 8 blocks. How much space does it fill?",
  "sw.cube2":"Cutting each edge into two parts (a and b) splits the cube into <b>8 blocks</b>: 1 big cube, 3 slabs, 3 rods and 1 small cube.",
  "sw.cube3":"Red big cube: {a} × {a} × {a} = {a3}. Three blue slabs: 3 × {a} × {a} × {b} = {sl}. Three green rods: 3 × {a} × {b} × {b} = {ro}. Yellow small cube: {b3}.",
  "sw.cube4":"Add them: <b>{v} cm³</b>, the same as {s} × {s} × {s}.",
  "sw.cubeTry":"Try it: change b and watch the slabs, rods and small cube grow.",
  "sw.fl.path":"A square garden {a} m on each side, with a {b} m strip added",
  "sw.fl.mental":"Mental maths with {a} and {b}",
  "sw.fl.tiles":"A tile design with sides {a} cm and {b} cm",
  "sw.fl.fields":"Two square fields, {a} m and {b} m on a side",
  "sw.sq1":"{fl}: work out ({a} + {b})², the area of a square with side {a} + {b} = {s}. (² means times itself.)",
  "sw.sq2":"Draw it as <b>areas</b>: the big square splits into a square a × a, a small square b × b, and <b>two</b> rectangles a × b (here a = {a}, b = {b}).",
  "sw.sq3":"{A} + {AB} + {AB} + {B} = <b>{v}</b>{U2}. Easier than {s} × {s} in your head!",
  "sw.sq4":"Check: {s} × {s} {q} {v}. ✓ It is not just {A} + {B}: the two rectangles ({AB2}) would be missing.",
  "sw.d1":"{fl}: work out ({a} − {b})², a square with side {a} − {b} = {d}. (² means times itself.)",
  "sw.d2":"Draw it as <b>areas</b>: start with the square a × a, cut off two strips a × b, then add back the small b × b corner (it was cut twice) (here a = {a}, b = {b}).",
  "sw.d3":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}.",
  "sw.d3neg":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}. Here {a} − {b} is negative, but a number times itself is never negative, so the answer is still positive.",
  "sw.d4":"Check: {d} × {d} {q} {v}. ✓",
  "sw.e1":"{fl}: how much bigger is {a}² than {b}²? (² means times itself.)",
  "sw.e2":"Draw it as <b>areas</b>: cut the small square from a corner of the big one. The L-shape left over can be moved into a <b>rectangle</b> (a + b) by (a − b) (here a = {a}, b = {b}).",
  "sw.e3":"{A} − {B} = <b>{v}</b>{U2}, and {s} × {d} {q} {v} too. ✓",
  "sw.e3neg":"{A} − {B} = <b>{v}</b>{U2}, and {s} × {d} {q} {v} too. ✓ The answer is negative: the \"small\" square is actually the bigger one.",
  "sw.e4":"Mental trick: {a}² − {b}² is quicker as {s} × {d}.",
  "sw.try":"Try it: pick a different identity in the list and watch the coloured area pieces rearrange."
 },
 es:{
  "name":"Identidades notables ((a + b)², a² − b²)",
  "fsub":"tres identidades, cada una un dibujo de áreas que vale para todo a y b",
  "idea":"Dibújalo con áreas: un cuadrado de lado a + b está formado por a², dos rectángulos a × b y b². Por eso (a + b)² = a² + 2ab + b², y no a² + b².",
  "p.a":"a","p.b":"b","p.id":"identidad",
  "ex.path":"🌿 Jardín cuadrado con un camino","ex.mental":"🧠 Trucos de cálculo mental","ex.tiles":"🔶 Diseños con baldosas","ex.fields":"🌾 Diferencia de dos campos cuadrados",
  "path.u":"m","mental.u":"","tiles.u":"cm","fields.u":"m",
  "v.id":"identidad",
  "t1.0":"El cuadrado de lado {a} + {b} = {s} se divide en {A} + {AB} + {AB} + {B} = {v}.",
  "t1.1":"A un cuadrado de lado {a} se le quitan dos tiras {a} × {b} ({AB2}) y se devuelve la esquina {B}, quitada dos veces: {A} − {AB2} + {B} = {v}.",
  "t1.2":"Quita una esquina {b} × {b} a un cuadrado {a} × {a}: {A} − {B} = {v}. Mueve una pieza y la L se vuelve un rectángulo {s} × {d}.",
  "t2":"Compruébalo directamente: {chk}. La identidad da lo mismo con números más fáciles.",
  "t3.0":"Pregunta: ¿por qué {lhs} no es solo {A} + {B}? Faltan los dos rectángulos 2ab = {AB2}.",
  "t3.1":"Pregunta: ¿por qué se suma {B} otra vez? La esquina se quitó dos veces.",
  "t3.2":"Pregunta: ¿cómo convierte esto {s} × {d} en una resta fácil de memoria?",
  "t4.path":"Un camino de {b} m de ancho en dos lados de un césped de {a} m añade {AB2} + {B} m² de pavimento: 2ab + b².",
  "t4.mental":"Cálculo mental: elige un número redondo a y un paso pequeño b, y usa la identidad en vez de multiplicar largo.",
  "t4.tiles":"Al cortar tiras de {b} de ancho a una baldosa cuadrada de lado {a} queda un cuadrado central ({a} − {b})² = {d2}.",
  "t4.tiles2":"Las tiras ({b}) son tan anchas como la baldosa ({a}): no queda nada, pero (a − b)² = (b − a)² sigue valiendo.",
  "t4.fields":"Un agricultor vende una esquina cuadrada de {b} m de un campo cuadrado de {a} m: le quedan {ds} m², igual que ({a} + {b}) × ({a} − {b}).",
  "t4.fields2":"La esquina ({b}) es tan grande como el campo ({a}): elige b menor que a para un campo real; el álgebra sigue funcionando.",
  "q1":"En la pizarra: usa {f} para calcular {l}.",
  "q2":"Usa (a + b)² para calcular {n}² de memoria.","q3":"Usa (a − b)² para calcular {n}² de memoria.","q4":"Usa a² − b² = (a + b)(a − b) para calcular {p} × {q}.",
  "c.sw":"b > a: (a − b)² = (b − a)²","c.neg":"b ≥ a: a² − b² es cero o negativo",
  "ex.cube":"🧊 Bloques: (a + b)³",
  "cube.u":"cm",
  "t1.cube":"Un cubo de lado {a} + {b} se divide en 8 bloques: un a³ = {a3}, tres a²b, tres ab², un b³ = {b3}. Juntos, (a + b)³ = {v}.",
  "t2.cube":"También (a − b)³ = a³ − 3a²b + 3ab² − b³, y a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²).",
  "t5":"Tres términos: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx (un cuadrado dividido en 9 piezas). Si x + y + z = 0 entonces x³ + y³ + z³ = 3xyz.",
  "t6":"Las identidades también simplifican fracciones: cancela un factor común, p. ej. (x² − 9) ÷ (x + 3) = x − 3 (para x ≠ −3).",
  "q1.cube":"En la pizarra: desarrolla (a + b)³ para a = {a} y b = {b}.",
  "q5":"Usa (a ± b)³ para hallar {n}³ sin calculadora.",
  "q6":"Usa (x + y + z)² para hallar ({x} + {y} + {z})².",
  "q7":"Simplifica {e}.",
  "s7":"Cancela el factor común",
  "q8":"Usa a³ + b³ = (a + b)(a² − ab + b²) para calcular {e}.",
  "sw.cube1":"Un cubo con aristas de {a} + {b} = {s} cm se corta en 8 bloques. ¿Cuánto espacio ocupa?",
  "sw.cube2":"Al cortar cada arista en dos partes (a y b), el cubo se divide en <b>8 bloques</b>: 1 cubo grande, 3 placas, 3 barras y 1 cubo pequeño.",
  "sw.cube3":"Cubo grande rojo: {a} × {a} × {a} = {a3}. Tres placas azules: 3 × {a} × {a} × {b} = {sl}. Tres barras verdes: 3 × {a} × {b} × {b} = {ro}. Cubo pequeño amarillo: {b3}.",
  "sw.cube4":"Súmalos: <b>{v} cm³</b>, lo mismo que {s} × {s} × {s}.",
  "sw.cubeTry":"Pruébalo: cambia b y mira cómo crecen las placas, las barras y el cubo pequeño.",
  "sw.fl.path":"Un jardín cuadrado de {a} m de lado al que se añade una franja de {b} m",
  "sw.fl.mental":"Cálculo mental con {a} y {b}",
  "sw.fl.tiles":"Un diseño de baldosas con lados de {a} cm y {b} cm",
  "sw.fl.fields":"Dos campos cuadrados de {a} m y {b} m de lado",
  "sw.sq1":"{fl}: calcula ({a} + {b})², el área de un cuadrado de lado {a} + {b} = {s}. (² significa multiplicar el número por sí mismo.)",
  "sw.sq2":"Dibújalo con <b>áreas</b>: el cuadrado grande se divide en un cuadrado a × a, un cuadrado pequeño b × b y <b>dos</b> rectángulos a × b (aquí a = {a}, b = {b}).",
  "sw.sq3":"{A} + {AB} + {AB} + {B} = <b>{v}</b>{U2}. ¡Más fácil que calcular {s} × {s} de cabeza!",
  "sw.sq4":"Comprueba: {s} × {s} {q} {v}. ✓ No es solo {A} + {B}: faltarían los dos rectángulos ({AB2}).",
  "sw.d1":"{fl}: calcula ({a} − {b})², un cuadrado de lado {a} − {b} = {d}. (² significa multiplicar el número por sí mismo.)",
  "sw.d2":"Dibújalo con <b>áreas</b>: empieza con el cuadrado a × a, quita dos tiras a × b y vuelve a poner la esquina pequeña b × b (se quitó dos veces) (aquí a = {a}, b = {b}).",
  "sw.d3":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}.",
  "sw.d3neg":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}. Aquí {a} − {b} es negativo, pero un número multiplicado por sí mismo nunca es negativo, así que el resultado sigue siendo positivo.",
  "sw.d4":"Comprueba: {d} × {d} {q} {v}. ✓",
  "sw.e1":"{fl}: ¿cuánto mayor es {a}² que {b}²? (² significa multiplicar el número por sí mismo.)",
  "sw.e2":"Dibújalo con <b>áreas</b>: recorta el cuadrado pequeño de una esquina del grande. La forma de L que queda se puede mover para formar un <b>rectángulo</b> de (a + b) por (a − b) (aquí a = {a}, b = {b}).",
  "sw.e3":"{A} − {B} = <b>{v}</b>{U2}, y {s} × {d} {q} {v} también. ✓",
  "sw.e3neg":"{A} − {B} = <b>{v}</b>{U2}, y {s} × {d} {q} {v} también. ✓ El resultado es negativo: el cuadrado «pequeño» es en realidad el más grande.",
  "sw.e4":"Truco mental: {a}² − {b}² se calcula más rápido como {s} × {d}.",
  "sw.try":"Pruébalo: elige otra identidad de la lista y mira cómo se reordenan las piezas de colores."
 },
 hi:{
  "name":"बीजीय सर्वसमिकाएँ ((a + b)², a² − b²)",
  "fsub":"तीन सर्वसमिकाएँ, हर एक क्षेत्रफल का चित्र जो हर a और b के लिए सही है",
  "idea":"इसे क्षेत्रफल से बनाइए: a + b भुजा वाला वर्ग a², दो a × b आयतों और b² से बनता है। इसीलिए (a + b)² = a² + 2ab + b², न कि a² + b²।",
  "p.a":"a","p.b":"b","p.id":"सर्वसमिका",
  "ex.path":"🌿 रास्ते वाला वर्गाकार बगीचा","ex.mental":"🧠 मौखिक गणित की तरकीबें","ex.tiles":"🔶 टाइल के डिज़ाइन","ex.fields":"🌾 दो वर्गाकार खेतों का अंतर",
  "path.u":"m","mental.u":"","tiles.u":"cm","fields.u":"m",
  "v.id":"सर्वसमिका",
  "t1.0":"{a} + {b} = {s} भुजा वाला वर्ग {A} + {AB} + {AB} + {B} = {v} में बँटता है।",
  "t1.1":"{a} भुजा वाले वर्ग से दो {a} × {b} पट्टियाँ ({AB2}) काटिए और दो बार कटा कोना {B} वापस जोड़िए: {A} − {AB2} + {B} = {v}।",
  "t1.2":"{a} × {a} वर्ग से {b} × {b} कोना हटाइए: {A} − {B} = {v}। एक टुकड़ा खिसकाइए तो L आकार {s} × {d} आयत बन जाता है।",
  "t2":"सीधे जाँचिए: {chk}। सर्वसमिका आसान संख्याओं से वही उत्तर देती है।",
  "t3.0":"पूछिए: {lhs} केवल {A} + {B} क्यों नहीं है? दो आयत 2ab = {AB2} छूट गए।",
  "t3.1":"पूछिए: {B} वापस क्यों जोड़ते हैं? कोने का वर्ग दो बार हटाया गया था।",
  "t3.2":"पूछिए: यह {s} × {d} को मन में आसान घटाव कैसे बना देता है?",
  "t4.path":"{a} m के लॉन की दो भुजाओं पर {b} m चौड़ा रास्ता {AB2} + {B} m² फ़र्श जोड़ता है: 2ab + b²।",
  "t4.mental":"मौखिक गणित: एक गोल संख्या a और छोटा अंतर b चुनिए, फिर लंबे गुणा की जगह सर्वसमिका लगाइए।",
  "t4.tiles":"{a} भुजा वाली वर्गाकार टाइल से {b} चौड़ी पट्टियाँ काटने पर बीच का वर्ग ({a} − {b})² = {d2} बचता है।",
  "t4.tiles2":"पट्टियाँ ({b}) टाइल ({a}) जितनी चौड़ी हैं: कुछ नहीं बचता, फिर भी (a − b)² = (b − a)² सही है।",
  "t4.fields":"किसान {a} m वर्गाकार खेत का {b} m वर्गाकार कोना बेचता है: बची ज़मीन {ds} m² है, जो ({a} + {b}) × ({a} − {b}) के बराबर है।",
  "t4.fields2":"कोना ({b}) खेत ({a}) जितना बड़ा है: असली खेत के लिए b को a से छोटा चुनिए; बीजगणित फिर भी सही है।",
  "q1":"बोर्ड पर: {f} से {l} का मान निकालिए।",
  "q2":"(a + b)² से {n}² मन में निकालिए।","q3":"(a − b)² से {n}² मन में निकालिए।","q4":"a² − b² = (a + b)(a − b) से {p} × {q} निकालिए।",
  "c.sw":"b > a: (a − b)² = (b − a)²","c.neg":"b ≥ a: a² − b² शून्य या ऋणात्मक",
  "ex.cube":"🧊 ब्लॉकों से: (a + b)³",
  "cube.u":"cm",
  "t1.cube":"{a} + {b} भुजा का घन 8 ब्लॉकों में बँटता है: एक a³ = {a3}, तीन a²b, तीन ab², एक b³ = {b3}। कुल (a + b)³ = {v}।",
  "t2.cube":"साथ ही (a − b)³ = a³ − 3a²b + 3ab² − b³, और a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²)।",
  "t5":"तीन पद: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx (वर्ग 9 टुकड़ों में)। यदि x + y + z = 0 तो x³ + y³ + z³ = 3 × x × y × z।",
  "t6":"सर्वसमिकाएँ भिन्नों को भी सरल करती हैं: उभयनिष्ठ गुणनखंड काटिए, जैसे (x² − 9) ÷ (x + 3) = x − 3 (x ≠ −3 के लिए)।",
  "q1.cube":"बोर्ड पर: a = {a} और b = {b} के लिए (a + b)³ का प्रसार कीजिए।",
  "q5":"कैलकुलेटर के बिना (a ± b)³ से {n}³ ज्ञात कीजिए।",
  "q6":"(x + y + z)² से ({x} + {y} + {z})² ज्ञात कीजिए।",
  "q7":"सरल कीजिए: {e}।",
  "s7":"उभयनिष्ठ गुणनखंड काटिए",
  "q8":"a³ + b³ = (a + b)(a² − ab + b²) से {e} निकालिए।",
  "sw.cube1":"{a} + {b} = {s} cm किनारे वाले एक घन को 8 ब्लॉकों में काटा जाता है। वह कितनी जगह घेरता है?",
  "sw.cube2":"हर किनारे को दो भागों (a और b) में काटने से घन <b>8 ब्लॉकों</b> में बँट जाता है: 1 बड़ा घन, 3 पटिए, 3 छड़ें और 1 छोटा घन।",
  "sw.cube3":"लाल बड़ा घन: {a} × {a} × {a} = {a3}। तीन नीले पटिए: 3 × {a} × {a} × {b} = {sl}। तीन हरी छड़ें: 3 × {a} × {b} × {b} = {ro}। पीला छोटा घन: {b3}।",
  "sw.cube4":"इन्हें जोड़िए: <b>{v} cm³</b>, उतना ही जितना {s} × {s} × {s}।",
  "sw.cubeTry":"करके देखिए: b बदलिए और पटियों, छड़ों और छोटे घन को बढ़ते देखिए।",
  "sw.fl.path":"हर ओर {a} m का एक वर्गाकार बगीचा, जिसमें {b} m की पट्टी जोड़ी गई है",
  "sw.fl.mental":"{a} और {b} के साथ मौखिक गणित",
  "sw.fl.tiles":"{a} cm और {b} cm भुजाओं वाला एक टाइल डिज़ाइन",
  "sw.fl.fields":"दो वर्गाकार खेत, जिनकी भुजाएँ {a} m और {b} m हैं",
  "sw.sq1":"{fl}: ({a} + {b})² निकालिए, यानी {a} + {b} = {s} भुजा वाले वर्ग का क्षेत्रफल। (² का अर्थ है संख्या को उसी से गुणा करना।)",
  "sw.sq2":"इसे <b>क्षेत्रफलों</b> से बनाइए: बड़ा वर्ग एक a × a वर्ग, एक छोटे b × b वर्ग और <b>दो</b> a × b आयतों में बँटता है (यहाँ a = {a}, b = {b})।",
  "sw.sq3":"{A} + {AB} + {AB} + {B} = <b>{v}</b>{U2}। मन में {s} × {s} करने से आसान!",
  "sw.sq4":"जाँचिए: {s} × {s} {q} {v}। ✓ यह सिर्फ़ {A} + {B} नहीं है: तब दोनों आयत ({AB2}) छूट जाते।",
  "sw.d1":"{fl}: ({a} − {b})² निकालिए, यानी {a} − {b} = {d} भुजा वाला वर्ग। (² का अर्थ है संख्या को उसी से गुणा करना।)",
  "sw.d2":"इसे <b>क्षेत्रफलों</b> से बनाइए: a × a वर्ग से शुरू कीजिए, दो a × b पट्टियाँ काट दीजिए, फिर छोटा b × b कोना वापस जोड़िए (वह दो बार कटा था) (यहाँ a = {a}, b = {b})।",
  "sw.d3":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}।",
  "sw.d3neg":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}। यहाँ {a} − {b} ऋणात्मक है, पर किसी संख्या को उसी से गुणा करने पर उत्तर कभी ऋणात्मक नहीं होता, इसलिए उत्तर फिर भी धनात्मक है।",
  "sw.d4":"जाँचिए: {d} × {d} {q} {v}। ✓",
  "sw.e1":"{fl}: {a}², {b}² से कितना बड़ा है? (² का अर्थ है संख्या को उसी से गुणा करना।)",
  "sw.e2":"इसे <b>क्षेत्रफलों</b> से बनाइए: बड़े वर्ग के एक कोने से छोटा वर्ग काट दीजिए। बचा हुआ L-आकार खिसकाकर (a + b) × (a − b) का एक <b>आयत</b> बनाया जा सकता है (यहाँ a = {a}, b = {b})।",
  "sw.e3":"{A} − {B} = <b>{v}</b>{U2}, और {s} × {d} {q} {v} भी। ✓",
  "sw.e3neg":"{A} − {B} = <b>{v}</b>{U2}, और {s} × {d} {q} {v} भी। ✓ उत्तर ऋणात्मक है: \"छोटा\" वर्ग असल में बड़ा वाला है।",
  "sw.e4":"मौखिक तरकीब: {a}² − {b}² को {s} × {d} से जल्दी निकाला जा सकता है।",
  "sw.try":"करके देखिए: सूची से कोई दूसरी सर्वसमिका चुनिए और रंगीन टुकड़ों को नए ढंग से सजते देखिए।"
 },
 te:{
  "name":"బీజీయ సర్వసమీకరణాలు ((a + b)², a² − b²)",
  "fsub":"మూడు సర్వసమీకరణాలు, ప్రతి ఒక్కటీ ప్రతి a, b కి సరిపోయే వైశాల్య చిత్రం",
  "idea":"వైశాల్యాలుగా గీయండి: a + b భుజం గల చతురస్రం a², రెండు a × b దీర్ఘచతురస్రాలు, b² తో ఏర్పడుతుంది. అందుకే (a + b)² = a² + 2ab + b², a² + b² కాదు.",
  "p.a":"a","p.b":"b","p.id":"సర్వసమీకరణం",
  "ex.path":"🌿 దారి ఉన్న చతురస్రాకార తోట","ex.mental":"🧠 మానసిక గణిత చిట్కాలు","ex.tiles":"🔶 టైల్ డిజైన్లు","ex.fields":"🌾 రెండు చతురస్ర పొలాల భేదం",
  "path.u":"m","mental.u":"","tiles.u":"cm","fields.u":"m",
  "v.id":"సర్వసమీకరణం",
  "t1.0":"{a} + {b} = {s} భుజం గల చతురస్రం {A} + {AB} + {AB} + {B} = {v} గా విడిపోతుంది.",
  "t1.1":"{a} భుజం గల చతురస్రం నుండి రెండు {a} × {b} పట్టీలు ({AB2}) తీసి, రెండుసార్లు తీసిన మూల {B} ని తిరిగి కలపండి: {A} − {AB2} + {B} = {v}.",
  "t1.2":"{a} × {a} చతురస్రం నుండి {b} × {b} మూలను తీసివేయండి: {A} − {B} = {v}. ఒక ముక్కను జరిపితే L ఆకారం {s} × {d} దీర్ఘచతురస్రం అవుతుంది.",
  "t2":"నేరుగా సరిచూడండి: {chk}. సర్వసమీకరణం సులభమైన సంఖ్యలతో అదే జవాబు ఇస్తుంది.",
  "t3.0":"అడగండి: {lhs} ఎందుకు కేవలం {A} + {B} కాదు? రెండు దీర్ఘచతురస్రాలు 2ab = {AB2} తప్పిపోయాయి.",
  "t3.1":"అడగండి: {B} ని తిరిగి ఎందుకు కలుపుతాం? మూల చతురస్రం రెండుసార్లు తీసివేయబడింది.",
  "t3.2":"అడగండి: ఇది {s} × {d} ను మనసులో సులభమైన తీసివేతగా ఎలా మారుస్తుంది?",
  "t4.path":"{a} m పచ్చిక రెండు వైపులా {b} m వెడల్పు దారి {AB2} + {B} m² నేలను కలుపుతుంది: 2ab + b².",
  "t4.mental":"మానసిక గణితం: ఒక రౌండ్ సంఖ్య a, చిన్న తేడా b ఎంచుకొని, పొడవైన గుణకారం బదులు సర్వసమీకరణం వాడండి.",
  "t4.tiles":"{a} భుజం గల చతురస్ర టైల్ నుండి {b} వెడల్పు పట్టీలు కోస్తే మధ్య చతురస్రం ({a} − {b})² = {d2} మిగులుతుంది.",
  "t4.tiles2":"పట్టీలు ({b}) టైల్ ({a}) అంత వెడల్పు: ఏమీ మిగలదు, అయినా (a − b)² = (b − a)² సరైనదే.",
  "t4.fields":"ఒక రైతు {a} m చతురస్ర పొలం నుండి {b} m చతురస్ర మూలను అమ్ముతాడు: మిగిలిన భూమి {ds} m², ఇది ({a} + {b}) × ({a} − {b}) కి సమానం.",
  "t4.fields2":"మూల ({b}) పొలం ({a}) అంత పెద్దది: నిజమైన పొలానికి b ని a కంటే చిన్నదిగా ఎంచుకోండి; బీజగణితం అయినా పనిచేస్తుంది.",
  "q1":"బోర్డుపై: {f} వాడి {l} కనుగొనండి.",
  "q2":"(a + b)² వాడి {n}² ను మనసులో కనుగొనండి.","q3":"(a − b)² వాడి {n}² ను మనసులో కనుగొనండి.","q4":"a² − b² = (a + b)(a − b) వాడి {p} × {q} కనుగొనండి.",
  "c.sw":"b > a: (a − b)² = (b − a)²","c.neg":"b ≥ a: a² − b² సున్నా లేదా రుణాత్మకం",
  "ex.cube":"🧊 దిమ్మెలతో: (a + b)³",
  "cube.u":"cm",
  "t1.cube":"{a} + {b} భుజం గల ఘనం 8 దిమ్మెలుగా విడిపోతుంది: ఒక a³ = {a3}, మూడు a²b, మూడు ab², ఒక b³ = {b3}. మొత్తం (a + b)³ = {v}.",
  "t2.cube":"అలాగే (a − b)³ = a³ − 3a²b + 3ab² − b³, a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²).",
  "t5":"మూడు పదాలు: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx (చతురస్రం 9 ముక్కలుగా). x + y + z = 0 అయితే x³ + y³ + z³ = 3 × x × y × z.",
  "t6":"సర్వసమీకరణాలు భిన్నాలను కూడా సూక్ష్మీకరిస్తాయి: ఉమ్మడి కారణాంకాన్ని కొట్టివేయండి, ఉదా. (x² − 9) ÷ (x + 3) = x − 3 (x ≠ −3 కి).",
  "q1.cube":"బోర్డుపై: a = {a}, b = {b} కి (a + b)³ విస్తరించండి.",
  "q5":"కాలిక్యులేటర్ లేకుండా (a ± b)³ తో {n}³ కనుక్కోండి.",
  "q6":"(x + y + z)² తో ({x} + {y} + {z})² కనుక్కోండి.",
  "q7":"సూక్ష్మీకరించండి: {e}.",
  "s7":"ఉమ్మడి కారణాంకాన్ని కొట్టివేయండి",
  "q8":"a³ + b³ = (a + b)(a² − ab + b²) తో {e} లెక్కించండి.",
  "sw.cube1":"{a} + {b} = {s} cm అంచులు ఉన్న ఒక ఘనాన్ని 8 దిమ్మెలుగా కోస్తారు. అది ఎంత స్థలం ఆక్రమిస్తుంది?",
  "sw.cube2":"ప్రతి అంచునూ రెండు భాగాలుగా (a, b) కోస్తే ఘనం <b>8 దిమ్మెలుగా</b> విడిపోతుంది: 1 పెద్ద ఘనం, 3 పలకలు, 3 కడ్డీలు, 1 చిన్న ఘనం.",
  "sw.cube3":"ఎరుపు పెద్ద ఘనం: {a} × {a} × {a} = {a3}. మూడు నీలి పలకలు: 3 × {a} × {a} × {b} = {sl}. మూడు ఆకుపచ్చ కడ్డీలు: 3 × {a} × {b} × {b} = {ro}. పసుపు చిన్న ఘనం: {b3}.",
  "sw.cube4":"వీటిని కలపండి: <b>{v} cm³</b>; ఇది {s} × {s} × {s} అనే దానికి సమానం.",
  "sw.cubeTry":"ప్రయత్నించండి: b మార్చి, పలకలు, కడ్డీలు, చిన్న ఘనం పెరగడం చూడండి.",
  "sw.fl.path":"ప్రతి వైపు {a} m ఉన్న చతురస్రాకార తోట, దానికి {b} m పట్టీ కలిపారు",
  "sw.fl.mental":"{a}, {b} లతో మానసిక గణితం",
  "sw.fl.tiles":"భుజాలు {a} cm, {b} cm ఉన్న టైల్ డిజైన్",
  "sw.fl.fields":"రెండు చతురస్రాకార పొలాలు, భుజాలు {a} m, {b} m",
  "sw.sq1":"{fl}: ({a} + {b})² కనుగొనండి, అంటే భుజం {a} + {b} = {s} ఉన్న చతురస్రం వైశాల్యం. (² అంటే సంఖ్యను అదే సంఖ్యతో గుణించడం.)",
  "sw.sq2":"దీన్ని <b>వైశాల్యాలుగా</b> గీయండి: పెద్ద చతురస్రం ఒక a × a చతురస్రం, ఒక చిన్న b × b చతురస్రం, <b>రెండు</b> a × b దీర్ఘచతురస్రాలుగా విడిపోతుంది (ఇక్కడ a = {a}, b = {b}).",
  "sw.sq3":"{A} + {AB} + {AB} + {B} = <b>{v}</b>{U2}. మనసులో {s} × {s} చేయడం కంటే ఇది సులభం!",
  "sw.sq4":"సరిచూడండి: {s} × {s} {q} {v}. ✓ ఇది కేవలం {A} + {B} కాదు: అలా అయితే రెండు దీర్ఘచతురస్రాలు ({AB2}) తప్పిపోతాయి.",
  "sw.d1":"{fl}: ({a} − {b})² కనుగొనండి, అంటే భుజం {a} − {b} = {d} ఉన్న చతురస్రం. (² అంటే సంఖ్యను అదే సంఖ్యతో గుణించడం.)",
  "sw.d2":"దీన్ని <b>వైశాల్యాలుగా</b> గీయండి: a × a చతురస్రంతో మొదలుపెట్టి, రెండు a × b పట్టీలు కోసేయండి, తర్వాత చిన్న b × b మూలను తిరిగి కలపండి (అది రెండుసార్లు కోతకు గురైంది) (ఇక్కడ a = {a}, b = {b}).",
  "sw.d3":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}.",
  "sw.d3neg":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}. ఇక్కడ {a} − {b} రుణ సంఖ్య, కానీ ఒక సంఖ్యను అదే సంఖ్యతో గుణిస్తే ఎప్పుడూ రుణం రాదు, కాబట్టి జవాబు ధనాత్మకమే.",
  "sw.d4":"సరిచూడండి: {d} × {d} {q} {v}. ✓",
  "sw.e1":"{fl}: {a}² అనేది {b}² కంటే ఎంత పెద్దది? (² అంటే సంఖ్యను అదే సంఖ్యతో గుణించడం.)",
  "sw.e2":"దీన్ని <b>వైశాల్యాలుగా</b> గీయండి: పెద్ద చతురస్రం ఒక మూల నుంచి చిన్న చతురస్రాన్ని కోసేయండి. మిగిలిన L-ఆకారాన్ని జరిపి (a + b) × (a − b) <b>దీర్ఘచతురస్రంగా</b> మార్చవచ్చు (ఇక్కడ a = {a}, b = {b}).",
  "sw.e3":"{A} − {B} = <b>{v}</b>{U2}; అలాగే {s} × {d} {q} {v} కూడా. ✓",
  "sw.e3neg":"{A} − {B} = <b>{v}</b>{U2}; అలాగే {s} × {d} {q} {v} కూడా. ✓ జవాబు రుణం: \"చిన్న\" చతురస్రం నిజానికి పెద్దది.",
  "sw.e4":"మానసిక చిట్కా: {a}² − {b}² అనే దాన్ని {s} × {d} అని త్వరగా లెక్కించవచ్చు.",
  "sw.try":"ప్రయత్నించండి: జాబితాలో మరో సర్వసమీకరణం ఎంచుకుని, రంగు ముక్కలు ఎలా తిరిగి సర్దుకుంటాయో చూడండి."
 },
 ta:{
  "name":"இயற்கணித முற்றொருமைகள் ((a + b)², a² − b²)",
  "fsub":"மூன்று முற்றொருமைகள், ஒவ்வொன்றும் எல்லா a, b-க்கும் பொருந்தும் பரப்புப் படம்",
  "idea":"பரப்புகளாக வரையுங்கள்: a + b பக்கமுள்ள சதுரம் a², இரண்டு a × b செவ்வகங்கள், b² ஆகியவற்றால் ஆனது. அதனால்தான் (a + b)² = a² + 2ab + b², a² + b² அல்ல.",
  "p.a":"a","p.b":"b","p.id":"முற்றொருமை",
  "ex.path":"🌿 பாதையுள்ள சதுரத் தோட்டம்","ex.mental":"🧠 மனக்கணக்கு உத்திகள்","ex.tiles":"🔶 ஓடு வடிவமைப்புகள்","ex.fields":"🌾 இரு சதுர வயல்களின் வித்தியாசம்",
  "path.u":"m","mental.u":"","tiles.u":"cm","fields.u":"m",
  "v.id":"முற்றொருமை",
  "t1.0":"{a} + {b} = {s} பக்கமுள்ள சதுரம் {A} + {AB} + {AB} + {B} = {v} எனப் பிரிகிறது.",
  "t1.1":"{a} பக்கமுள்ள சதுரத்திலிருந்து இரண்டு {a} × {b} பட்டைகளை ({AB2}) நீக்கி, இருமுறை நீக்கப்பட்ட மூலை {B}-ஐத் திரும்பச் சேர்க்கவும்: {A} − {AB2} + {B} = {v}.",
  "t1.2":"{a} × {a} சதுரத்திலிருந்து {b} × {b} மூலையை நீக்கவும்: {A} − {B} = {v}. ஒரு துண்டை நகர்த்தினால் L வடிவம் {s} × {d} செவ்வகமாகிறது.",
  "t2":"நேரடியாகச் சரிபார்க்கவும்: {chk}. முற்றொருமை எளிய எண்களால் அதே விடையைத் தருகிறது.",
  "t3.0":"கேளுங்கள்: {lhs} ஏன் வெறும் {A} + {B} அல்ல? இரண்டு செவ்வகங்கள் 2ab = {AB2} விடுபட்டுள்ளன.",
  "t3.1":"கேளுங்கள்: {B}-ஐ ஏன் திரும்பச் சேர்க்கிறோம்? மூலைச் சதுரம் இருமுறை நீக்கப்பட்டது.",
  "t3.2":"கேளுங்கள்: இது {s} × {d}-ஐ மனதில் எளிய கழித்தலாக எப்படி மாற்றுகிறது?",
  "t4.path":"{a} m புல்வெளியின் இரு பக்கங்களில் {b} m அகலப் பாதை {AB2} + {B} m² தளத்தைச் சேர்க்கிறது: 2ab + b².",
  "t4.mental":"மனக்கணக்கு: ஒரு முழுமையான எண் a, சிறிய வேறுபாடு b தேர்ந்தெடுத்து, நீண்ட பெருக்கலுக்குப் பதில் முற்றொருமையைப் பயன்படுத்துங்கள்.",
  "t4.tiles":"{a} பக்கமுள்ள சதுர ஓட்டிலிருந்து {b} அகலப் பட்டைகளை வெட்டினால் நடுவில் ({a} − {b})² = {d2} சதுரம் மீதமிருக்கும்.",
  "t4.tiles2":"பட்டைகள் ({b}) ஓடு ({a}) அளவு அகலம்: எதுவும் மீதமில்லை, ஆனாலும் (a − b)² = (b − a)² சரியே.",
  "t4.fields":"ஒரு விவசாயி {a} m சதுர வயலின் {b} m சதுர மூலையை விற்கிறார்: மீதமுள்ள நிலம் {ds} m², இது ({a} + {b}) × ({a} − {b})-க்குச் சமம்.",
  "t4.fields2":"மூலை ({b}) வயல் ({a}) அளவு பெரியது: உண்மையான வயலுக்கு b-ஐ a-ஐ விடச் சிறியதாகத் தேர்ந்தெடுங்கள்; இயற்கணிதம் அப்போதும் சரி.",
  "q1":"பலகையில்: {f} பயன்படுத்தி {l} காண்க.",
  "q2":"(a + b)² பயன்படுத்தி {n}²-ஐ மனதில் காண்க.","q3":"(a − b)² பயன்படுத்தி {n}²-ஐ மனதில் காண்க.","q4":"a² − b² = (a + b)(a − b) பயன்படுத்தி {p} × {q} காண்க.",
  "c.sw":"b > a: (a − b)² = (b − a)²","c.neg":"b ≥ a: a² − b² பூஜ்யம் அல்லது குறை எண்",
  "ex.cube":"🧊 கட்டைகளால்: (a + b)³",
  "cube.u":"cm",
  "t1.cube":"{a} + {b} பக்கமுள்ள கனசதுரம் 8 கட்டைகளாகப் பிரியும்: ஒரு a³ = {a3}, மூன்று a²b, மூன்று ab², ஒரு b³ = {b3}. மொத்தம் (a + b)³ = {v}.",
  "t2.cube":"மேலும் (a − b)³ = a³ − 3a²b + 3ab² − b³, a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²).",
  "t5":"மூன்று உறுப்புகள்: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx (சதுரம் 9 துண்டுகளாக). x + y + z = 0 எனில் x³ + y³ + z³ = 3 × x × y × z.",
  "t6":"முற்றொருமைகள் பின்னங்களையும் சுருக்கும்: பொதுக் காரணியை நீக்குக, எ.கா. (x² − 9) ÷ (x + 3) = x − 3 (x ≠ −3 க்கு).",
  "q1.cube":"பலகையில்: a = {a}, b = {b} க்கு (a + b)³ ஐ விரிக்க.",
  "q5":"கணிப்பான் இல்லாமல் (a ± b)³ கொண்டு {n}³ காண்க.",
  "q6":"(x + y + z)² கொண்டு ({x} + {y} + {z})² காண்க.",
  "q7":"சுருக்குக: {e}.",
  "s7":"பொதுக் காரணியை நீக்குக",
  "q8":"a³ + b³ = (a + b)(a² − ab + b²) கொண்டு {e} கணக்கிடுக.",
  "sw.cube1":"{a} + {b} = {s} cm விளிம்புகள் உள்ள ஒரு கனசதுரம் 8 கட்டைகளாக வெட்டப்படுகிறது. அது எவ்வளவு இடத்தை நிரப்புகிறது?",
  "sw.cube2":"ஒவ்வொரு விளிம்பையும் இரண்டு பகுதிகளாக (a, b) வெட்டினால் கனசதுரம் <b>8 கட்டைகளாகப்</b> பிரிகிறது: 1 பெரிய கனசதுரம், 3 பலகைகள், 3 கம்பிகள், 1 சிறிய கனசதுரம்.",
  "sw.cube3":"சிவப்புப் பெரிய கனசதுரம்: {a} × {a} × {a} = {a3}. மூன்று நீலப் பலகைகள்: 3 × {a} × {a} × {b} = {sl}. மூன்று பச்சைக் கம்பிகள்: 3 × {a} × {b} × {b} = {ro}. மஞ்சள் சிறிய கனசதுரம்: {b3}.",
  "sw.cube4":"இவற்றைக் கூட்டுங்கள்: <b>{v} cm³</b>; இது {s} × {s} × {s} என்பதற்குச் சமம்.",
  "sw.cubeTry":"முயன்று பாருங்கள்: b-ஐ மாற்றி, பலகைகள், கம்பிகள், சிறிய கனசதுரம் வளர்வதைப் பாருங்கள்.",
  "sw.fl.path":"ஒவ்வொரு பக்கமும் {a} m உள்ள ஒரு சதுரத் தோட்டம், அதில் {b} m பட்டை சேர்க்கப்பட்டது",
  "sw.fl.mental":"{a}, {b} கொண்டு மனக்கணக்கு",
  "sw.fl.tiles":"பக்கங்கள் {a} cm, {b} cm உள்ள ஓடு வடிவமைப்பு",
  "sw.fl.fields":"இரண்டு சதுர வயல்கள், பக்கங்கள் {a} m, {b} m",
  "sw.sq1":"{fl}: ({a} + {b})² கணக்கிடுங்கள், அதாவது பக்கம் {a} + {b} = {s} உள்ள சதுரத்தின் பரப்பு. (² என்றால் ஓர் எண்ணை அதே எண்ணால் பெருக்குவது.)",
  "sw.sq2":"இதைப் <b>பரப்புகளாக</b> வரையுங்கள்: பெரிய சதுரம் ஒரு a × a சதுரம், ஒரு சிறிய b × b சதுரம், <b>இரண்டு</b> a × b செவ்வகங்கள் எனப் பிரிகிறது (இங்கே a = {a}, b = {b}).",
  "sw.sq3":"{A} + {AB} + {AB} + {B} = <b>{v}</b>{U2}. மனதில் {s} × {s} செய்வதைவிட எளிது!",
  "sw.sq4":"சரிபாருங்கள்: {s} × {s} {q} {v}. ✓ இது வெறும் {A} + {B} அல்ல: அப்படியானால் இரண்டு செவ்வகங்கள் ({AB2}) விடுபட்டுவிடும்.",
  "sw.d1":"{fl}: ({a} − {b})² கணக்கிடுங்கள், அதாவது பக்கம் {a} − {b} = {d} உள்ள சதுரம். (² என்றால் ஓர் எண்ணை அதே எண்ணால் பெருக்குவது.)",
  "sw.d2":"இதைப் <b>பரப்புகளாக</b> வரையுங்கள்: a × a சதுரத்தில் தொடங்கி, இரண்டு a × b பட்டைகளை வெட்டி எடுங்கள், பிறகு சிறிய b × b மூலையைத் திரும்பச் சேருங்கள் (அது இரண்டு முறை வெட்டப்பட்டது) (இங்கே a = {a}, b = {b}).",
  "sw.d3":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}.",
  "sw.d3neg":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}. இங்கே {a} − {b} குறை எண், ஆனால் ஓர் எண்ணை அதே எண்ணால் பெருக்கினால் விடை ஒருபோதும் குறையாகாது, எனவே விடை இன்னும் நேர்மமே.",
  "sw.d4":"சரிபாருங்கள்: {d} × {d} {q} {v}. ✓",
  "sw.e1":"{fl}: {a}² என்பது {b}² என்பதைவிட எவ்வளவு பெரியது? (² என்றால் ஓர் எண்ணை அதே எண்ணால் பெருக்குவது.)",
  "sw.e2":"இதைப் <b>பரப்புகளாக</b> வரையுங்கள்: பெரிய சதுரத்தின் ஒரு மூலையிலிருந்து சிறிய சதுரத்தை வெட்டுங்கள். மீதமுள்ள L-வடிவத்தை நகர்த்தி (a + b) × (a − b) <b>செவ்வகமாக</b> மாற்றலாம் (இங்கே a = {a}, b = {b}).",
  "sw.e3":"{A} − {B} = <b>{v}</b>{U2}; அதேபோல் {s} × {d} {q} {v} கூட. ✓",
  "sw.e3neg":"{A} − {B} = <b>{v}</b>{U2}; அதேபோல் {s} × {d} {q} {v} கூட. ✓ விடை குறை எண்: \"சிறிய\" சதுரம் உண்மையில் பெரியது.",
  "sw.e4":"மனக்கணக்கு உத்தி: {a}² − {b}² என்பதை {s} × {d} என்று விரைவாகக் கணக்கிடலாம்.",
  "sw.try":"முயன்று பாருங்கள்: பட்டியலில் வேறொரு முற்றொருமையைத் தேர்ந்தெடுத்து, வண்ணத் துண்டுகள் எப்படி மீண்டும் அடுக்கப்படுகின்றன என்று பாருங்கள்."
 },
 kn:{
  "name":"ಬೀಜಗಣಿತದ ನಿತ್ಯಸಮೀಕರಣಗಳು ((a + b)², a² − b²)",
  "fsub":"ಮೂರು ನಿತ್ಯಸಮೀಕರಣಗಳು, ಪ್ರತಿಯೊಂದೂ ಎಲ್ಲಾ a, b ಗೆ ಸರಿಯಾಗುವ ವಿಸ್ತೀರ್ಣದ ಚಿತ್ರ",
  "idea":"ವಿಸ್ತೀರ್ಣಗಳಾಗಿ ಬರೆಯಿರಿ: a + b ಬಾಹುವಿನ ಚೌಕ a², ಎರಡು a × b ಆಯತಗಳು ಮತ್ತು b² ಇಂದ ಆಗಿದೆ. ಆದ್ದರಿಂದ (a + b)² = a² + 2ab + b², a² + b² ಅಲ್ಲ.",
  "p.a":"a","p.b":"b","p.id":"ನಿತ್ಯಸಮೀಕರಣ",
  "ex.path":"🌿 ದಾರಿಯಿರುವ ಚೌಕಾಕಾರದ ತೋಟ","ex.mental":"🧠 ಮಾನಸಿಕ ಗಣಿತದ ತಂತ್ರಗಳು","ex.tiles":"🔶 ಟೈಲ್ ವಿನ್ಯಾಸಗಳು","ex.fields":"🌾 ಎರಡು ಚೌಕ ಹೊಲಗಳ ವ್ಯತ್ಯಾಸ",
  "path.u":"m","mental.u":"","tiles.u":"cm","fields.u":"m",
  "v.id":"ನಿತ್ಯಸಮೀಕರಣ",
  "t1.0":"{a} + {b} = {s} ಬಾಹುವಿನ ಚೌಕ {A} + {AB} + {AB} + {B} = {v} ಆಗಿ ಒಡೆಯುತ್ತದೆ.",
  "t1.1":"{a} ಬಾಹುವಿನ ಚೌಕದಿಂದ ಎರಡು {a} × {b} ಪಟ್ಟಿಗಳನ್ನು ({AB2}) ತೆಗೆದು, ಎರಡು ಬಾರಿ ತೆಗೆದ ಮೂಲೆ {B} ಅನ್ನು ಮತ್ತೆ ಸೇರಿಸಿ: {A} − {AB2} + {B} = {v}.",
  "t1.2":"{a} × {a} ಚೌಕದಿಂದ {b} × {b} ಮೂಲೆಯನ್ನು ತೆಗೆಯಿರಿ: {A} − {B} = {v}. ಒಂದು ತುಂಡನ್ನು ಸರಿಸಿದರೆ L ಆಕಾರ {s} × {d} ಆಯತವಾಗುತ್ತದೆ.",
  "t2":"ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ: {chk}. ನಿತ್ಯಸಮೀಕರಣ ಸುಲಭ ಸಂಖ್ಯೆಗಳಿಂದ ಅದೇ ಉತ್ತರ ಕೊಡುತ್ತದೆ.",
  "t3.0":"ಕೇಳಿ: {lhs} ಏಕೆ ಕೇವಲ {A} + {B} ಅಲ್ಲ? ಎರಡು ಆಯತಗಳು 2ab = {AB2} ಬಿಟ್ಟುಹೋಗಿವೆ.",
  "t3.1":"ಕೇಳಿ: {B} ಅನ್ನು ಮತ್ತೆ ಏಕೆ ಸೇರಿಸುತ್ತೇವೆ? ಮೂಲೆಯ ಚೌಕ ಎರಡು ಬಾರಿ ತೆಗೆಯಲ್ಪಟ್ಟಿತ್ತು.",
  "t3.2":"ಕೇಳಿ: ಇದು {s} × {d} ಅನ್ನು ಮನಸ್ಸಿನಲ್ಲಿ ಸುಲಭ ವ್ಯವಕಲನವಾಗಿ ಹೇಗೆ ಮಾಡುತ್ತದೆ?",
  "t4.path":"{a} m ಹುಲ್ಲುಹಾಸಿನ ಎರಡು ಬದಿಗಳಲ್ಲಿ {b} m ಅಗಲದ ದಾರಿ {AB2} + {B} m² ನೆಲ ಸೇರಿಸುತ್ತದೆ: 2ab + b².",
  "t4.mental":"ಮಾನಸಿಕ ಗಣಿತ: ಒಂದು ಸುತ್ತು ಸಂಖ್ಯೆ a ಮತ್ತು ಸಣ್ಣ ವ್ಯತ್ಯಾಸ b ಆರಿಸಿ, ಉದ್ದದ ಗುಣಾಕಾರದ ಬದಲು ನಿತ್ಯಸಮೀಕರಣ ಬಳಸಿ.",
  "t4.tiles":"{a} ಬಾಹುವಿನ ಚೌಕ ಟೈಲ್‌ನಿಂದ {b} ಅಗಲದ ಪಟ್ಟಿಗಳನ್ನು ಕತ್ತರಿಸಿದರೆ ನಡುವೆ ({a} − {b})² = {d2} ಚೌಕ ಉಳಿಯುತ್ತದೆ.",
  "t4.tiles2":"ಪಟ್ಟಿಗಳು ({b}) ಟೈಲ್ ({a}) ನಷ್ಟು ಅಗಲ: ಏನೂ ಉಳಿಯದು, ಆದರೂ (a − b)² = (b − a)² ಸರಿ.",
  "t4.fields":"ಒಬ್ಬ ರೈತ {a} m ಚೌಕ ಹೊಲದ {b} m ಚೌಕ ಮೂಲೆಯನ್ನು ಮಾರುತ್ತಾನೆ: ಉಳಿದ ಭೂಮಿ {ds} m², ಇದು ({a} + {b}) × ({a} − {b}) ಗೆ ಸಮ.",
  "t4.fields2":"ಮೂಲೆ ({b}) ಹೊಲ ({a}) ದಷ್ಟು ದೊಡ್ಡದು: ನಿಜವಾದ ಹೊಲಕ್ಕೆ b ಯನ್ನು a ಗಿಂತ ಚಿಕ್ಕದಾಗಿ ಆರಿಸಿ; ಬೀಜಗಣಿತ ಆಗಲೂ ಸರಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {f} ಬಳಸಿ {l} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"(a + b)² ಬಳಸಿ {n}² ಅನ್ನು ಮನಸ್ಸಿನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q3":"(a − b)² ಬಳಸಿ {n}² ಅನ್ನು ಮನಸ್ಸಿನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q4":"a² − b² = (a + b)(a − b) ಬಳಸಿ {p} × {q} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.sw":"b > a: (a − b)² = (b − a)²","c.neg":"b ≥ a: a² − b² ಸೊನ್ನೆ ಅಥವಾ ಋಣ",
  "ex.cube":"🧊 ಬ್ಲಾಕ್‌ಗಳಿಂದ: (a + b)³",
  "cube.u":"cm",
  "t1.cube":"{a} + {b} ಬಾಹುವಿನ ಘನ 8 ಬ್ಲಾಕ್‌ಗಳಾಗಿ ವಿಭಾಗವಾಗುತ್ತದೆ: ಒಂದು a³ = {a3}, ಮೂರು a²b, ಮೂರು ab², ಒಂದು b³ = {b3}. ಒಟ್ಟು (a + b)³ = {v}.",
  "t2.cube":"ಹಾಗೆಯೇ (a − b)³ = a³ − 3a²b + 3ab² − b³, a³ + b³ = (a + b)(a² − ab + b²), a³ − b³ = (a − b)(a² + ab + b²).",
  "t5":"ಮೂರು ಪದಗಳು: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx (ಚೌಕ 9 ತುಂಡುಗಳಾಗಿ). x + y + z = 0 ಆದರೆ x³ + y³ + z³ = 3 × x × y × z.",
  "t6":"ನಿತ್ಯಸಮೀಕರಣಗಳು ಭಿನ್ನರಾಶಿಗಳನ್ನೂ ಸುಲಭಗೊಳಿಸುತ್ತವೆ: ಸಾಮಾನ್ಯ ಅಪವರ್ತನವನ್ನು ತೆಗೆಯಿರಿ, ಉದಾ. (x² − 9) ÷ (x + 3) = x − 3 (x ≠ −3 ಗೆ).",
  "q1.cube":"ಫಲಕದಲ್ಲಿ: a = {a}, b = {b} ಗೆ (a + b)³ ವಿಸ್ತರಿಸಿ.",
  "q5":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಇಲ್ಲದೆ (a ± b)³ ಇಂದ {n}³ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"(x + y + z)² ಇಂದ ({x} + {y} + {z})² ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"ಸುಲಭಗೊಳಿಸಿ: {e}.",
  "s7":"ಸಾಮಾನ್ಯ ಅಪವರ್ತನವನ್ನು ತೆಗೆಯಿರಿ",
  "q8":"a³ + b³ = (a + b)(a² − ab + b²) ಬಳಸಿ {e} ಲೆಕ್ಕಿಸಿ.",
  "sw.cube1":"{a} + {b} = {s} cm ಅಂಚುಗಳಿರುವ ಒಂದು ಘನವನ್ನು 8 ಬ್ಲಾಕ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಜಾಗ ತುಂಬುತ್ತದೆ?",
  "sw.cube2":"ಪ್ರತಿ ಅಂಚನ್ನು ಎರಡು ಭಾಗಗಳಾಗಿ (a ಮತ್ತು b) ಕತ್ತರಿಸಿದರೆ ಘನ <b>8 ಬ್ಲಾಕ್‌ಗಳಾಗಿ</b> ಒಡೆಯುತ್ತದೆ: 1 ದೊಡ್ಡ ಘನ, 3 ಹಲಗೆಗಳು, 3 ಕಡ್ಡಿಗಳು ಮತ್ತು 1 ಸಣ್ಣ ಘನ.",
  "sw.cube3":"ಕೆಂಪು ದೊಡ್ಡ ಘನ: {a} × {a} × {a} = {a3}. ಮೂರು ನೀಲಿ ಹಲಗೆಗಳು: 3 × {a} × {a} × {b} = {sl}. ಮೂರು ಹಸಿರು ಕಡ್ಡಿಗಳು: 3 × {a} × {b} × {b} = {ro}. ಹಳದಿ ಸಣ್ಣ ಘನ: {b3}.",
  "sw.cube4":"ಇವನ್ನು ಕೂಡಿಸಿ: <b>{v} cm³</b>; ಇದು {s} × {s} × {s} ಎಂಬುದಕ್ಕೆ ಸಮ.",
  "sw.cubeTry":"ಪ್ರಯತ್ನಿಸಿ: b ಬದಲಿಸಿ, ಹಲಗೆಗಳು, ಕಡ್ಡಿಗಳು ಮತ್ತು ಸಣ್ಣ ಘನ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "sw.fl.path":"ಪ್ರತಿ ಬದಿ {a} m ಇರುವ ಒಂದು ಚೌಕಾಕಾರದ ತೋಟ, ಅದಕ್ಕೆ {b} m ಪಟ್ಟಿ ಸೇರಿಸಲಾಗಿದೆ",
  "sw.fl.mental":"{a} ಮತ್ತು {b} ಬಳಸಿ ಮಾನಸಿಕ ಗಣಿತ",
  "sw.fl.tiles":"ಬಾಹುಗಳು {a} cm ಮತ್ತು {b} cm ಇರುವ ಟೈಲ್ ವಿನ್ಯಾಸ",
  "sw.fl.fields":"ಎರಡು ಚೌಕ ಹೊಲಗಳು, ಬಾಹುಗಳು {a} m ಮತ್ತು {b} m",
  "sw.sq1":"{fl}: ({a} + {b})² ಕಂಡುಹಿಡಿಯಿರಿ, ಅಂದರೆ ಬಾಹು {a} + {b} = {s} ಇರುವ ಚೌಕದ ವಿಸ್ತೀರ್ಣ. (² ಎಂದರೆ ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಅದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸುವುದು.)",
  "sw.sq2":"ಇದನ್ನು <b>ವಿಸ್ತೀರ್ಣಗಳಾಗಿ</b> ಬರೆಯಿರಿ: ದೊಡ್ಡ ಚೌಕ ಒಂದು a × a ಚೌಕ, ಒಂದು ಸಣ್ಣ b × b ಚೌಕ ಮತ್ತು <b>ಎರಡು</b> a × b ಆಯತಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ (ಇಲ್ಲಿ a = {a}, b = {b}).",
  "sw.sq3":"{A} + {AB} + {AB} + {B} = <b>{v}</b>{U2}. ಮನಸ್ಸಿನಲ್ಲಿ {s} × {s} ಮಾಡುವುದಕ್ಕಿಂತ ಸುಲಭ!",
  "sw.sq4":"ಪರಿಶೀಲಿಸಿ: {s} × {s} {q} {v}. ✓ ಇದು ಕೇವಲ {A} + {B} ಅಲ್ಲ: ಹಾಗಾದರೆ ಎರಡು ಆಯತಗಳು ({AB2}) ಬಿಟ್ಟುಹೋಗುತ್ತವೆ.",
  "sw.d1":"{fl}: ({a} − {b})² ಕಂಡುಹಿಡಿಯಿರಿ, ಅಂದರೆ ಬಾಹು {a} − {b} = {d} ಇರುವ ಚೌಕ. (² ಎಂದರೆ ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಅದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸುವುದು.)",
  "sw.d2":"ಇದನ್ನು <b>ವಿಸ್ತೀರ್ಣಗಳಾಗಿ</b> ಬರೆಯಿರಿ: a × a ಚೌಕದಿಂದ ಆರಂಭಿಸಿ, ಎರಡು a × b ಪಟ್ಟಿಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ, ನಂತರ ಸಣ್ಣ b × b ಮೂಲೆಯನ್ನು ಮತ್ತೆ ಸೇರಿಸಿ (ಅದು ಎರಡು ಬಾರಿ ಕತ್ತರಿಸಲ್ಪಟ್ಟಿತ್ತು) (ಇಲ್ಲಿ a = {a}, b = {b}).",
  "sw.d3":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}.",
  "sw.d3neg":"{A} − 2 × {AB} + {B} = <b>{v}</b>{U2}. ಇಲ್ಲಿ {a} − {b} ಋಣ ಸಂಖ್ಯೆ, ಆದರೆ ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಅದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸಿದರೆ ಉತ್ತರ ಎಂದಿಗೂ ಋಣವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಉತ್ತರ ಇನ್ನೂ ಧನವೇ.",
  "sw.d4":"ಪರಿಶೀಲಿಸಿ: {d} × {d} {q} {v}. ✓",
  "sw.e1":"{fl}: {a}² ಎಂಬುದು {b}² ಎಂಬುದಕ್ಕಿಂತ ಎಷ್ಟು ದೊಡ್ಡದು? (² ಎಂದರೆ ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಅದೇ ಸಂಖ್ಯೆಯಿಂದ ಗುಣಿಸುವುದು.)",
  "sw.e2":"ಇದನ್ನು <b>ವಿಸ್ತೀರ್ಣಗಳಾಗಿ</b> ಬರೆಯಿರಿ: ದೊಡ್ಡ ಚೌಕದ ಒಂದು ಮೂಲೆಯಿಂದ ಸಣ್ಣ ಚೌಕವನ್ನು ಕತ್ತರಿಸಿ. ಉಳಿದ L-ಆಕಾರವನ್ನು ಸರಿಸಿ (a + b) × (a − b) <b>ಆಯತವಾಗಿ</b> ಮಾಡಬಹುದು (ಇಲ್ಲಿ a = {a}, b = {b}).",
  "sw.e3":"{A} − {B} = <b>{v}</b>{U2}; ಹಾಗೆಯೇ {s} × {d} {q} {v} ಕೂಡ. ✓",
  "sw.e3neg":"{A} − {B} = <b>{v}</b>{U2}; ಹಾಗೆಯೇ {s} × {d} {q} {v} ಕೂಡ. ✓ ಉತ್ತರ ಋಣ: \"ಸಣ್ಣ\" ಚೌಕ ನಿಜವಾಗಿ ದೊಡ್ಡದು.",
  "sw.e4":"ಮಾನಸಿಕ ತಂತ್ರ: {a}² − {b}² ಎಂಬುದನ್ನು {s} × {d} ಎಂದು ಬೇಗ ಲೆಕ್ಕಹಾಕಬಹುದು.",
  "sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯಲ್ಲಿ ಬೇರೆ ನಿತ್ಯಸಮೀಕರಣ ಆಯ್ಕೆಮಾಡಿ, ಬಣ್ಣದ ತುಂಡುಗಳು ಹೇಗೆ ಮರುಜೋಡಣೆಯಾಗುತ್ತವೆ ಎಂದು ನೋಡಿ."
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; idw = route boost; ip / im / ds = which identity
kw:{
  en:{law:["identity","identities","algebraic identit","(a + b)²","(a+b)²","(a − b)²","(a - b)²","(a-b)²","a² − b²","a² - b²","a^2 - b^2","a^2-b^2","difference of two squares","difference of squares"],
    ex:{cube:["cube identity","(a + b)³","cubed","building blocks"],path:["path","lawn"],mental:["mental math","in your head","trick"],tiles:["tile design","strips"],fields:["field","corner removed","farmer"]},
    param:{b:["step"]},
    idw:["cube identity","algebraic identit","difference of two squares","difference of squares","mental math","(a − b)²","(a - b)²","(a-b)²","a² − b²","a² - b²","a^2 - b^2","a^2-b^2"],
    ip:["(a + b)","(a+b)"],im:["(a − b)","(a - b)","(a-b)"],ds:["a² − b²","a² - b²","a^2 - b^2","a^2-b^2","difference of"]},
  es:{law:["identidad notable","identidades notables","productos notables","diferencia de cuadrados","binomio al cuadrado"],
    ex:{cube:["identidad del cubo","(a + b)³","bloques"],path:["camino","sendero","césped"],mental:["cálculo mental","de memoria","truco"],tiles:["diseño de baldosa","tiras"],fields:["campo","esquina","agricultor"]},
    param:{b:["paso"]},
    idw:["identidad del cubo","identidad notable","identidades notables","productos notables","diferencia de cuadrados","cálculo mental","binomio al cuadrado"],
    ds:["diferencia de cuadrados"]},
  hi:{law:["सर्वसमिका","बीजीय सर्वसमिका","वर्गों का अंतर"],
    ex:{cube:["घन सर्वसमिका","(a + b)³","ब्लॉक"],path:["रास्ता","रास्ते","पगडंडी","लॉन"],mental:["मन में","मौखिक","तरकीब"],tiles:["टाइल डिज़ाइन","पट्टियाँ"],fields:["खेत","कोना","किसान"]},
    param:{b:["अंतर"]},
    idw:["घन सर्वसमिका","बीजीय सर्वसमिका","वर्गों का अंतर"],ds:["वर्गों का अंतर"]},
  te:{law:["సర్వసమీకరణ","బీజీయ సర్వసమీకరణ","వర్గాల భేదం"],
    ex:{cube:["ఘన సర్వసమీకరణ","(a + b)³","దిమ్మె"],path:["దారి","పచ్చిక"],mental:["మనసులో","మానసిక గణిత"],tiles:["టైల్ డిజైన్","పట్టీలు"],fields:["పొలం","మూల","రైతు"]},
    param:{b:["తేడా"]},
    idw:["ఘన సర్వసమీకరణ","బీజీయ సర్వసమీకరణ","వర్గాల భేదం"],ds:["వర్గాల భేదం"]},
  ta:{law:["முற்றொருமை","இயற்கணித முற்றொருமை","வர்க்கங்களின் வித்தியாசம்"],
    ex:{cube:["கன முற்றொருமை","(a + b)³","கட்டை"],path:["பாதை","புல்வெளி"],mental:["மனக்கணக்கு","மனதில்"],tiles:["ஓடு வடிவமைப்பு","பட்டைகள்"],fields:["வயல்","மூலை","விவசாயி"]},
    param:{b:["வேறுபாடு"]},
    idw:["கன முற்றொருமை","இயற்கணித முற்றொருமை","வர்க்கங்களின் வித்தியாசம்"],ds:["வர்க்கங்களின் வித்தியாசம்"]},
  kn:{law:["ನಿತ್ಯಸಮೀಕರಣ","ಬೀಜಗಣಿತದ ನಿತ್ಯಸಮೀಕರಣ","ವರ್ಗಗಳ ವ್ಯತ್ಯಾಸ"],
    ex:{cube:["ಘನ ನಿತ್ಯಸಮೀಕರಣ","(a + b)³","ಬ್ಲಾಕ್"],path:["ದಾರಿ","ಹುಲ್ಲುಹಾಸ"],mental:["ಮನಸ್ಸಿನಲ್ಲಿ","ಮಾನಸಿಕ ಗಣಿತ"],tiles:["ಟೈಲ್ ವಿನ್ಯಾಸ","ಪಟ್ಟಿಗಳು"],fields:["ಹೊಲ","ಮೂಲೆ","ರೈತ"]},
    param:{b:["ವ್ಯತ್ಯಾಸ"]},
    idw:["ಘನ ನಿತ್ಯಸಮೀಕರಣ","ಬೀಜಗಣಿತದ ನಿತ್ಯಸಮೀಕರಣ","ವರ್ಗಗಳ ವ್ಯತ್ಯಾಸ"],ds:["ವರ್ಗಗಳ ವ್ಯತ್ಯಾಸ"]}
}
});
})(window.TB);
