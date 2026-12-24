// Linear Programming — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='lp', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// the rules of each example: a·x + b·y ≤ c (or ≥ c when ge); the first rule's c is the slider L
const rules=(p,ex)=>ex.R.map((r,i)=>({a:r[0],b:r[1],c:i?r[2]:p.L,ge:!!r[3]}));
const ok=(R,x,y)=>x>=-1e-9&&y>=-1e-9&&R.every(r=>r.ge?r.a*x+r.b*y>=r.c-1e-7:r.a*x+r.b*y<=r.c+1e-7);
const rs=r=>`${r.a===1?'':r.a}x + ${r.b===1?'':r.b}y ${r.ge?'≥':'≤'} ${fmt(r.c)}`;
const pt=(x,y)=>`(${fmt(x)}, ${fmt(y)})`;
// feasible region = the view box cut by every rule (polygon clipping); its corners away from the box edges are the true corners
function solve(p,ex){ const R=rules(p,ex); let Xb=1, Yb=1;
  R.forEach(r=>{ if(r.a>0) Xb=Math.max(Xb,r.c/r.a); if(r.b>0) Yb=Math.max(Yb,r.c/r.b); }); Xb*=1.15; Yb*=1.15;
  let P=[[0,0],[Xb,0],[Xb,Yb],[0,Yb]];
  R.forEach(r=>{ const f=q=>(r.ge?1:-1)*(r.a*q[0]+r.b*q[1]-r.c); const out=[];
    P.forEach((A,i)=>{ const B=P[(i+1)%P.length], fa=f(A), fb=f(B); if(fa>=-1e-9) out.push(A); if((fa>=-1e-9)!==(fb>=-1e-9)){ const s=fa/(fa-fb); out.push([A[0]+(B[0]-A[0])*s,A[1]+(B[1]-A[1])*s]); } });
    P=out; });
  const C=[]; P.forEach(q=>{ if(q[0]<Xb*0.999&&q[1]<Yb*0.999&&!C.some(o=>Math.abs(o[0]-q[0])<1e-6&&Math.abs(o[1]-q[1])<1e-6)) C.push([Math.max(0,q[0]),Math.max(0,q[1])]); });
  const Z=q=>p.p*q[0]+p.q*q[1]; let best=null; C.forEach(q=>{ if(!best||(ex.goal==='max'?Z(q)>Z(best)+1e-9:Z(q)<Z(best)-1e-9)) best=q; });
  // the kind of region: empty (infeasible), running off the graph (unbounded) or a closed polygon (bounded)
  const kind=!C.length?'inf':P.some(q=>q[0]>=Xb*0.999||q[1]>=Yb*0.999)?'unb':'bnd';
  return {R,P,C,best,Zb:best?Z(best):NaN,Xb,Yb,Z,kind}; }
TB.topic({
id:ID, subj:'math', ord:84, short:"Z = px + qy",
hint:[],
route:[{kw:'lpw',s:16},{re:'\\d*\\.?\\d*\\s*x\\s*\\+\\s*\\d*\\.?\\d*\\s*y\\s*(≤|≥|<=|>=)',s:14}],   // LP words, or a rule in two variables (2x + y ≤ 40): beats Inequalities' ≤ and Maxima's "maximise"
formula:'Z = px + qy, rules ≤ / ≥',
params:{ p:{l:'p.p',u:'',min:1,max:100,step:1}, q:{l:'p.q',u:'',min:1,max:100,step:1}, L:{l:'p.L',u:'',min:1,max:120,step:1} },
examples:[
  {id:'factory',set:{p:30,q:20,L:40},goal:'max',R:[[2,1,40],[1,3,45]]},
  {id:'diet',set:{p:5,q:4,L:24},goal:'min',R:[[3,1,24,1],[1,2,18,1]]},
  {id:'transport',set:{p:20,q:60,L:60},goal:'min',R:[[4,10,60,1],[1,1,12]]},
  {id:'farm',set:{p:40,q:70,L:50},goal:'max',R:[[1,1,50],[2,5,160]]}
],
calc(p){ return {}; },
vals(p,r,ex){ const S=solve(p,ex);
  return [['Z',`${fmt(p.p)}x + ${fmt(p.q)}y (${tx('c.'+ex.goal)})`],[exT(this,ex,'r1'),rs(S.R[0])],[exT(this,ex,'r2'),rs(S.R[1])],
    [tx('v.corners'),S.C.length?S.C.map(q=>pt(...q)).join(' '):'—'],[tx('v.best'),S.best?pt(...S.best):'—'],['Z '+tx('c.'+ex.goal),fmt(S.Zb)],
    [exT(this,ex,'lx')+' x · '+exT(this,ex,'ly')+' y',S.best?fmt(S.best[0])+' · '+fmt(S.best[1]):'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=solve(p,ex), P=fmt(p.p), Q=fmt(p.q), L=fmt(p.L), id=['factory','diet','transport','farm'].includes(ex.id)?ex.id:'factory', mx=ex.goal==='max', W=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); the nouns of each example are inside its own keys (xy_*, amt_*, try_*).
  out.push(W('in_'+id,{p:P,q:Q,l:L}));
  out.push(W('idea'));
  if(S.kind==='inf'){ out.push(W('inf'));
    out.push(W('tryInf')); return out; }
  const Z=q=>fmt(S.Z(q)), list=S.C.slice(0,5).map(q=>W('gives',{pt:pt(...q),z:Z(q)})).join('; ');
  out.push(W('check',{xy:W('xy_'+id),list}));
  const b=S.best, whole=b&&Number.isInteger(+fmt(b[0]))&&Number.isInteger(+fmt(b[1]))&&Math.abs(b[0]-Math.round(b[0]))<1e-6&&Math.abs(b[1]-Math.round(b[1]))<1e-6;
  const tie=b&&S.C.filter(q=>q!==b&&Math.abs(S.Z(q)-S.Zb)<1e-9).map(q=>pt(...q))[0];
  if(S.kind==='unb'&&mx) out.push(W('unb'));
  else out.push(W(mx?'big':'small',{z:fmt(S.Zb),pt:pt(...b),amt:W('amt_'+id,{a:fmt(b[0]),b:fmt(b[1])})})+(whole?'':' '+W('whole'))+(tie?' '+W('tie',{t:tie}):''));
  out.push(W('try_'+id));
  return out; },
talk(p,r,ex){ const S=solve(p,ex), b=S.best||[NaN,NaN], u1=S.R[0].a*b[0]+S.R[0].b*b[1];
  const v={corners:S.C.length?S.C.map(q=>pt(...q)).join(', '):'—',Z:fmt(S.Zb),x:fmt(b[0]),y:fmt(b[1]),goal:tx('c.'+ex.goal),u1:fmt(u1),L:fmt(p.L),p:fmt(p.p),q:fmt(p.q)};
  return [tx('t1',v),tx('t2',v),tx('t3.'+ex.id,v),tx('t4'),tx(S.kind==='unb'?(ex.goal==='max'?'f.unbx':'f.unb'):'f.'+S.kind,v),tx('f.sol')]; },
draw(c,W,H,p,r,t,ex){
  const S=solve(p,ex), ph=t>=999?1:(t%8)/8, k=clamp((ph-0.1)/0.5,0,1), id=ex.id;
  sky(c,W,H,THEME.sky,THEME.sky); c.save();
  const gx=80, gy=470, gw=470, gh=400, X=v=>gx+gw*v/S.Xb, Y=v=>gy-gh*v/S.Yb;
  // grid with a few round ticks
  const nice=m=>{ const s=Math.pow(10,Math.floor(Math.log10(m/4))), f=m/4/s; return s*(f<1.5?1:f<3?2:f<7?5:10); };
  const sxs=nice(S.Xb), sys=nice(S.Yb); c.font='800 13px '+CF; c.textBaseline='middle'; c.lineWidth=1;
  for(let v=0;v<=S.Xb;v+=sxs){ c.strokeStyle=THEME.grid; c.beginPath(); c.moveTo(X(v),gy); c.lineTo(X(v),gy-gh); c.stroke(); c.fillStyle=THEME.muted; c.textAlign='center'; c.fillText(fmt(v),X(v),gy+14); }
  for(let v=sys;v<=S.Yb;v+=sys){ c.strokeStyle=THEME.grid; c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.textAlign='right'; c.fillText(fmt(v),gx-6,Y(v)); }
  // feasible region
  if(S.P.length>2){ c.fillStyle=THEME.good; c.globalAlpha=0.28+0.1*Math.sin(t*2); c.beginPath(); S.P.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1]))); c.closePath(); c.fill(); c.globalAlpha=1; }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-6); c.lineTo(gx,gy); c.lineTo(gx+gw+6,gy); c.stroke();
  label(c,'x: '+exT(this,ex,'lx'),gx+gw-40,gy+40,THEME.muted,14); label(c,'y: '+exT(this,ex,'ly'),gx+70,gy-gh-20,THEME.muted,14);
  // the two rules as lines across the box
  const line=(a,b,cc,col,w,dash)=>{ const P=[]; if(b) [0,S.Xb].forEach(x=>{ const y=(cc-a*x)/b; if(y>=-1e-9&&y<=S.Yb+1e-9) P.push([x,y]); });
    if(a) [0,S.Yb].forEach(y=>{ const x=(cc-b*y)/a; if(x>=-1e-9&&x<=S.Xb+1e-9) P.push([x,y]); });
    if(P.length<2) return null; c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash||[]); c.beginPath(); c.moveTo(X(P[0][0]),Y(P[0][1])); c.lineTo(X(P[1][0]),Y(P[1][1])); c.stroke(); c.setLineDash([]); return P; };
  const cols=[THEME.vel,THEME.fric];
  S.R.forEach((rr0,i)=>{ const P=line(rr0.a,rr0.b,rr0.c,cols[i],3); if(P){ const m=P[0][1]>P[1][1]?P[0]:P[1]; label(c,rs(rr0),clamp(X(m[0])+60,140,560),clamp(Y(m[1])+(i?36:14),30,gy-14),cols[i],14); } });
  // the objective line px + qy = Z sliding towards the best corner
  if(S.best){ const Z0=S.Zb*(ex.goal==='max'?k:2-k); line(p.p,p.q,Z0,THEME.force,3,[10,7]); }
  S.C.forEach(q=>{ c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(q[0]),Y(q[1]),6,0,7); c.fill(); });
  if(S.best){ const bx=X(S.best[0]), by=Y(S.best[1]), g=8+3*Math.sin(t*4); c.fillStyle=THEME.gold; c.beginPath(); c.arc(bx,by,g,0,7); c.fill();
    label(c,pt(...S.best)+' → Z = '+fmt(S.Zb),clamp(bx+20,100,560),clamp(by-26,24,gy-30),THEME.gold,16,'left'); }
  readout(c,[`Z = ${fmt(p.p)}x + ${fmt(p.q)}y → ${tx('c.'+ex.goal)}`,rs(S.R[0]),rs(S.R[1]),'x ≥ 0,  y ≥ 0',...S.C.slice(0,5).map(q=>`${pt(...q)}: Z = ${fmt(S.Z(q))}`)],W-330,20);
  label(c,tx('c.'+S.kind),W-170,300,S.kind==='bnd'?THEME.good:S.kind==='unb'?THEME.gold:THEME.force,15);
  // the two choices of the example
  const cx=780, cy=470, bob=Math.sin(t*2)*3;
  if(id==='factory'){ c.fillStyle='#8d6e63'; c.fillRect(cx-110,cy-40+bob,70,10); c.fillRect(cx-104,cy-30+bob,6,30); c.fillRect(cx-52,cy-30+bob,6,30);
    c.fillStyle='#a1887f'; c.fillRect(cx+40,cy-30-bob,30,6); c.fillRect(cx+40,cy-60-bob,6,60); c.fillRect(cx+64,cy-30-bob,6,30); c.fillRect(cx+40,cy-30-bob,6,30); }
  else if(id==='farm'){ for(let i=0;i<6;i++){ const sx=cx-120+i*14+Math.sin(t*2+i)*2; c.strokeStyle='#c9a227'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-120+i*14,cy); c.lineTo(sx,cy-50); c.stroke(); c.fillStyle='#e0b84a'; c.beginPath(); c.ellipse(sx,cy-56,4,10,0,0,7); c.fill(); }
    for(let i=0;i<6;i++){ c.strokeStyle='#43a047'; c.lineWidth=3; c.beginPath(); c.moveTo(cx+30+i*14,cy); c.quadraticCurveTo(cx+30+i*14,cy-30,cx+38+i*14+Math.sin(t*2+i)*3,cy-46); c.stroke(); } }
  else if(id==='diet'){ [[cx-80,'#ff8a65'],[cx+60,'#9ccc65']].forEach(([x0,col],i)=>{ c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(x0,cy-14,42,14,0,0,Math.PI); c.fill(); c.fillStyle=col; c.beginPath(); c.arc(x0,cy-18+(i?-bob:bob),24,Math.PI,0); c.fill(); }); }
  else { [[cx-110,40,'#29b6f6'],[cx+10,80,'#ef6c00']].forEach(([x0,w,col],i)=>{ const dx=((t*20+i*40)%30); c.fillStyle=col; c.fillRect(x0+dx,cy-44,w,30); c.fillStyle='#455a64'; c.fillRect(x0+dx+w,cy-34,22,20); c.fillStyle='#212121'; [x0+dx+10,x0+dx+w+8].forEach(wx=>{ c.beginPath(); c.arc(wx,cy-12,8,0,7); c.fill(); }); }); }
  label(c,'x: '+exT(this,ex,'lx'),cx-80,cy+28,THEME.vel,13); label(c,'y: '+exT(this,ex,'ly'),cx+70,cy+28,THEME.fric,13);
  c.restore();
},
problems(p,r,ex){ const S=solve(p,ex), g=tx('c.'+ex.goal);
  const cur={from:true,q:tx('q1.'+ex.id,{p:fmt(p.p),q:fmt(p.q),L:fmt(p.L),r1:rs(S.R[0]),r2:rs(S.R[1])}),
    steps:[tx('s1a',{c:S.C.length?S.C.map(q=>pt(...q)).join(', '):'—'}),S.C.map(q=>`Z${pt(...q)} = ${fmt(S.Z(q))}`).join(';  ')||'—',`${g}: Z = ${fmt(S.Zb)}`],
    ans:S.best?`x = ${fmt(S.best[0])}, y = ${fmt(S.best[1])}, Z = ${fmt(S.Zb)}`:'—'};
  const a2=pick([3,4,5,6]), b2=pick([2,4,7]), n2=pick([8,10,12]), m2=pick([4,5,6]), C2=[[0,0],[m2,0],[m2,n2-m2],[0,n2]], Z2=C2.map(q=>a2*q[0]+b2*q[1]), i2=Z2.indexOf(Math.max(...Z2));
  const q2={q:tx('q2',{a:a2,b:b2,n:n2,m:m2}),steps:[tx('s1a',{c:C2.map(q=>pt(...q)).join(', ')}),C2.map((q,i)=>`Z${pt(...q)} = ${Z2[i]}`).join(';  ')],ans:`x = ${C2[i2][0]}, y = ${C2[i2][1]}, Z = ${Z2[i2]}`};
  const a3=pick([2,3,4,5]), b3=pick([2,3,5]), n3=pick([6,8,10]), d3=pick([1,2,3]), m3=n3+2*d3, C3=[[m3,0],[n3-d3,d3],[0,n3]], Z3=C3.map(q=>a3*q[0]+b3*q[1]), i3=Z3.indexOf(Math.min(...Z3));
  const q3={q:tx('q3',{a:a3,b:b3,n:n3,m:m3}),steps:[`x + y = ${n3}, x + 3y = ${m3}  →  2y = ${m3-n3}  →  ${pt(n3-d3,d3)}`,tx('s1a',{c:C3.map(q=>pt(...q)).join(', ')}),C3.map((q,i)=>`Z${pt(...q)} = ${Z3[i]}`).join(';  ')],ans:`x = ${C3[i3][0]}, y = ${C3[i3][1]}, Z = ${Z3[i3]}`};
  const [x4,y4]=pick([[2,3],[4,3],[3,5],[1,6],[5,1]]), c1=2*x4+y4, c2=x4+y4, in4=c1<=10&&c2<=7;
  const q4={q:tx('q4',{x:x4,y:y4}),steps:[`2 × ${x4} + ${y4} = ${c1} ${c1<=10?'≤':'>'} 10 ${c1<=10?'✓':'✗'}`,`${x4} + ${y4} = ${c2} ${c2<=7?'≤':'>'} 7 ${c2<=7?'✓':'✗'}`],ans:tx(in4?'a4y':'a4n')};
  // every other seed: a rule set with an empty region (infeasible) or an open one (unbounded)
  const a5=pick([4,5,6]), b5=a5+pick([2,3,4]), u5=pick([0,1]), p5=pick([2,3,5]), q5v=pick([1,4,7]);
  const q5=u5?{q:tx('q5u',{p:p5,q:q5v,a:a5}),steps:[tx('s5u',{a:a5}),tx('s5u2',{p:p5})],ans:tx('a5u')}:{q:tx('q5i',{a:a5,b:b5}),steps:[`x + y ≤ ${a5}  ${tx('s5i')}  x + y ≥ ${b5}`,`${a5} < ${b5}`],ans:tx('a5i')};
  return [cur,q2,pick([0,1])?q3:q5,q4]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), used=[];
  const z=raw.match(/(\d+(?:\.\d+)?)\s*x\s*\+\s*(\d+(?:\.\d+)?)\s*y(?!\s*(?:≤|≥|<=|>=|<|>))/);
  if(z){ setP('p',+z[1],'Z = '+z[1]+'x + '+z[2]+'y'); setP('q',+z[2]); used.push([z.index,z.index+z[0].length]); }
  else { const per=nums.filter(n=>/^\s*(per|por|each|cada)\b/.test(raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,''))); if(per[0]) setP('p',per[0].v); if(per[1]) setP('q',per[1].v); per.slice(0,2).forEach(n=>n.kind='used'); }
  const re=/(\d*\.?\d*)\s*x\s*\+\s*(\d*\.?\d*)\s*y\s*(≤|≥|<=|>=)\s*(\d+(?:\.\d+)?)/g; let m, first=true;
  while((m=re.exec(raw))){ if(first){ setP('L',+m[4],tx('p.L')+' = '+m[4]); first=false; } used.push([m.index,m.index+m[0].length]); }
  nums.forEach(n=>{ if(used.some(([a,b])=>n.at>=a&&n.at<b)) n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","factory makes tables and chairs: maximise z = 30x + 20y with 2x + y ≤ 40 hours, linear programming","factory",{"p":30,"q":20,"L":40}],
  ["en","farm planting two crops, wheat and rice: profit 40 per acre and 70 per acre, land x + y ≤ 50, linear programming","farm",{"p":40,"q":70,"L":50}],
  ["en","diet planning with two foods: minimise cost z = 5x + 4y, nutrient 3x + y ≥ 24, feasible region","diet",{"p":5,"q":4,"L":24}],
  ["en","transport with small and large trucks: minimise cost 20x + 60y, load 4x + 10y ≥ 60, linear programming","transport",{"p":20,"q":60,"L":60}],
  ["es","fábrica de mesas y sillas: maximizar z = 25x + 20y con 2x + y ≤ 36, programación lineal","factory",{"p":25,"q":20,"L":36}],
  ["hi","खेत में दो फसलें: z = 40x + 70y अधिकतम, x + y ≤ 50, रैखिक प्रोग्रामन","farm",{"p":40,"q":70,"L":50}],
  ["te","రవాణా: చిన్న, పెద్ద లారీలు, z = 20x + 60y కనిష్ఠం, 4x + 10y ≥ 60, రేఖీయ ప్రోగ్రామింగ్","transport",{"p":20,"q":60,"L":60}],
  ["ta","உணவுத் திட்டம்: z = 5x + 4y மீச்சிறு, 3x + y ≥ 24, நேரியல் திட்டமிடல்","diet",{"p":5,"q":4,"L":24}],
  ["kn","ಕಾರ್ಖಾನೆ ಮೇಜು ಕುರ್ಚಿ: z = 30x + 20y ಗರಿಷ್ಠ, 2x + y ≤ 40, ರೇಖೀಯ ಪ್ರೋಗ್ರಾಮಿಂಗ್","factory",{"p":30,"q":20,"L":40}]
],
i18n:{
 en:{
   "sw.in_factory":"A workshop makes tables and chairs. A table earns {p}, a chair {q}. Limits: 2 × tables + chairs ≤ {l} carpentry hours, and tables + 3 × chairs ≤ 45 finishing hours. Most money?","sw.in_diet":"A diet uses two foods. A serving of X costs {p}, of Y {q}. Needs: 3 × X + Y ≥ {l} of nutrient A, and X + 2 × Y ≥ 18 of nutrient B. Cheapest plan?","sw.in_transport":"Small trucks cost {p} each, large ones {q}. Limits: 4 × small + 10 × large ≥ {l} tonnes carried, and small + large ≤ 12 drivers. Cheapest plan?","sw.in_farm":"A farm grows wheat and rice. A hectare of wheat earns {p}, of rice {q}. Limits: wheat + rice ≤ {l} hectares of land, and 2 × wheat + 5 × rice ≤ 160 water units. Most money?","sw.idea":"Each limit cuts the graph in two. The points that obey <b>all</b> limits form the shaded <b>feasible region</b>: the allowed plans. The best plan always sits at a <b>corner</b> of it.","sw.inf":"Here no point obeys every limit at once, so there is no shaded region and <b>no plan works</b>.","sw.tryInf":"Try it: change the limit L. The shaded region comes back.","sw.gives":"{pt} gives {z}","sw.check":"Check the total at each corner ({xy}): {list}.","sw.xy_factory":"x = tables, y = chairs","sw.xy_diet":"x = servings of food X, y = servings of food Y","sw.xy_transport":"x = small trucks, y = large trucks","sw.xy_farm":"x = hectares of wheat, y = hectares of rice","sw.amt_factory":"{a} tables and {b} chairs","sw.amt_diet":"{a} servings of food X and {b} servings of food Y","sw.amt_transport":"{a} small trucks and {b} large trucks","sw.amt_farm":"{a} hectares of wheat and {b} hectares of rice","sw.unb":"The region runs off the graph, so the total can keep growing: there is <b>no largest</b> value.","sw.big":"The largest is <b>{z}</b> at {pt}: {amt}.","sw.small":"The smallest is <b>{z}</b> at {pt}: {amt}.","sw.whole":"Real plans need whole numbers, so check the whole-number points nearby.","sw.tie":"{t} gives the same, so both corners (and the edge between them) are best.","sw.try_factory":"Try it: change p (what one table earns). The best corner (gold) can jump to another corner.","sw.try_diet":"Try it: change p (what one serving of food X costs). The best corner (gold) can jump to another corner.","sw.try_transport":"Try it: change p (what one small truck costs). The best corner (gold) can jump to another corner.","sw.try_farm":"Try it: change p (what one hectare of wheat earns). The best corner (gold) can jump to another corner.",
  "name":"Linear Programming","fsub":"rules (linear inequalities) cut out a feasible region; the best value of Z = px + qy is at one of its corners",
  "idea":"Write the goal as Z = px + qy and every limit as an inequality. The points that obey all the limits form the feasible region, and the best plan is always at a corner of it.",
  "p.p":"p: Z per unit of x","p.q":"q: Z per unit of y","p.L":"L: limit in the first rule",
  "ex.factory":"🏭 Factory: tables and chairs","ex.diet":"🥗 Diet plan with two foods","ex.transport":"🚚 Transport with two truck sizes","ex.farm":"🌾 Farm with two crops",
  "factory.lx":"tables","factory.ly":"chairs","factory.r1":"carpentry hours","factory.r2":"finishing hours",
  "diet.lx":"servings of food X","diet.ly":"servings of food Y","diet.r1":"nutrient A (at least)","diet.r2":"nutrient B (at least)",
  "transport.lx":"small trucks","transport.ly":"large trucks","transport.r1":"tonnes carried (at least)","transport.r2":"drivers available",
  "farm.lx":"hectares of wheat","farm.ly":"hectares of rice","farm.r1":"land","farm.r2":"water units",
  "v.corners":"corners","v.best":"best corner",
  "c.max":"maximum","c.min":"minimum",
  "t1":"The shaded feasible region holds every plan that obeys all the rules. Its corners: {corners}.",
  "t2":"Check Z at each corner: the {goal} is Z = {Z} at x = {x}, y = {y}. The best value of a straight-line goal is always at a corner.",
  "t3.factory":"Ask: make a table earn more (raise p = {p}). When does the best plan switch to fewer chairs? Watch the gold corner jump.",
  "t3.diet":"Ask: the cheapest diet that still meets both minimums sits where the rules are just met. Why is buying more than needed never cheaper here?",
  "t3.transport":"Ask: trucks come in whole numbers. If the best corner is not whole, check the whole-number points next to it.",
  "t3.farm":"Ask: at the best corner, {u1} of the {L} hectares are used. Is land the limiting rule, or water?",
  "t4":"Picture the dashed line px + qy = Z sliding: it keeps its slope, and the last corner it touches (or the first, for a minimum) is the best plan.",
  "q1.factory":"On the board: tables earn {p} and chairs earn {q}. Rules: {r1} and {r2}, x, y ≥ 0. How many of each give the most?",
  "q1.diet":"On the board: food X costs {p} and food Y costs {q} per serving. Rules: {r1} and {r2}. Which mix is cheapest?",
  "q1.transport":"On the board: a small truck costs {p} per trip and a large one {q}. Rules: {r1} and {r2}. Which mix is cheapest?",
  "q1.farm":"On the board: wheat earns {p} and rice earns {q} per hectare. Rules: {r1} and {r2}. How much of each crop gives the most?",
  "s1a":"Corners of the feasible region: {c}.",
  "q2":"Maximise Z = {a}x + {b}y subject to x + y ≤ {n}, x ≤ {m}, x ≥ 0, y ≥ 0.",
  "q3":"Minimise Z = {a}x + {b}y subject to x + y ≥ {n}, x + 3y ≥ {m}, x ≥ 0, y ≥ 0.",
  "q4":"Is the point ({x}, {y}) inside the feasible region of 2x + y ≤ 10, x + y ≤ 7, x ≥ 0, y ≥ 0?",
  "a4y":"yes, it obeys every rule","a4n":"no, it breaks a rule",
  "f.bnd":"The feasible region is bounded (a closed polygon), so Z has both a largest and a smallest value, each at a corner.","f.unb":"The feasible region is unbounded: it runs off the graph. The {goal} still exists here (Z = {Z}), but Z has no maximum: it keeps growing as you move out.","f.unbx":"The feasible region is unbounded and Z keeps growing as you move out, so Z has no maximum.",
  "f.inf":"No point satisfies every rule: the feasible region is empty, so the problem is infeasible and has no solution.","f.sol":"Every point in the shaded region is a feasible solution; a point outside it breaks at least one rule, so it is an infeasible solution.","c.bnd":"bounded region",
  "c.unb":"unbounded region","c.inf":"no feasible region","q5i":"Rules: x + y ≤ {a}, x + y ≥ {b}, x ≥ 0, y ≥ 0. Is there a feasible region?",
  "s5i":"and","a5i":"no: the rules contradict each other, the problem is infeasible","q5u":"Maximise Z = {p}x + {q}y subject to x + y ≥ {a}, x ≥ 0, y ≥ 0.",
  "s5u":"the region x + y ≥ {a} goes on without end (unbounded)","s5u2":"along the x-axis Z = {p}x grows past any number","a5u":"no maximum: Z is unbounded"
 },
 es:{
   "sw.in_factory":"Un taller hace mesas y sillas. Una mesa da {p}, una silla {q}. Límites: 2 × mesas + sillas ≤ {l} horas de carpintería, y mesas + 3 × sillas ≤ 45 horas de acabado. ¿Cómo ganar más dinero?","sw.in_diet":"Una dieta usa dos alimentos. Una ración de X cuesta {p}, una de Y {q}. Necesidades: 3 × X + Y ≥ {l} del nutriente A, y X + 2 × Y ≥ 18 del nutriente B. ¿El plan más barato?","sw.in_transport":"Los camiones pequeños cuestan {p} cada uno, los grandes {q}. Límites: 4 × pequeños + 10 × grandes ≥ {l} toneladas transportadas, y pequeños + grandes ≤ 12 conductores. ¿El plan más barato?","sw.in_farm":"Una granja cultiva trigo y arroz. Una hectárea de trigo da {p}, una de arroz {q}. Límites: trigo + arroz ≤ {l} hectáreas de tierra, y 2 × trigo + 5 × arroz ≤ 160 unidades de agua. ¿Cómo ganar más dinero?","sw.idea":"Cada límite corta la gráfica en dos. Los puntos que cumplen <b>todos</b> los límites forman la <b>región factible</b> sombreada: los planes permitidos. El mejor plan siempre está en una <b>esquina</b> de ella.","sw.inf":"Aquí ningún punto cumple todos los límites a la vez, así que no hay región sombreada y <b>ningún plan funciona</b>.","sw.tryInf":"Pruébalo: cambia el límite L. La región sombreada vuelve a aparecer.","sw.gives":"{pt} da {z}","sw.check":"Comprueba el total en cada esquina ({xy}): {list}.","sw.xy_factory":"x = mesas, y = sillas","sw.xy_diet":"x = raciones del alimento X, y = raciones del alimento Y","sw.xy_transport":"x = camiones pequeños, y = camiones grandes","sw.xy_farm":"x = hectáreas de trigo, y = hectáreas de arroz","sw.amt_factory":"{a} mesas y {b} sillas","sw.amt_diet":"{a} raciones del alimento X y {b} raciones del alimento Y","sw.amt_transport":"{a} camiones pequeños y {b} camiones grandes","sw.amt_farm":"{a} hectáreas de trigo y {b} hectáreas de arroz","sw.unb":"La región se sale de la gráfica, así que el total puede seguir creciendo: <b>no hay valor máximo</b>.","sw.big":"El máximo es <b>{z}</b> en {pt}: {amt}.","sw.small":"El mínimo es <b>{z}</b> en {pt}: {amt}.","sw.whole":"Los planes reales necesitan números enteros, así que comprueba los puntos enteros cercanos.","sw.tie":"{t} da lo mismo, así que las dos esquinas (y el borde entre ellas) son las mejores.","sw.try_factory":"Pruébalo: cambia p (lo que gana una mesa). La mejor esquina (dorada) puede saltar a otra esquina.","sw.try_diet":"Pruébalo: cambia p (lo que cuesta una ración del alimento X). La mejor esquina (dorada) puede saltar a otra esquina.","sw.try_transport":"Pruébalo: cambia p (lo que cuesta un camión pequeño). La mejor esquina (dorada) puede saltar a otra esquina.","sw.try_farm":"Pruébalo: cambia p (lo que gana una hectárea de trigo). La mejor esquina (dorada) puede saltar a otra esquina.",
  "name":"Programación lineal","fsub":"las reglas (inecuaciones lineales) recortan una región factible; el mejor valor de Z = px + qy está en uno de sus vértices",
  "idea":"Escribe el objetivo como Z = px + qy y cada límite como una inecuación. Los puntos que cumplen todos los límites forman la región factible, y el mejor plan siempre está en un vértice.",
  "p.p":"p: Z por unidad de x","p.q":"q: Z por unidad de y","p.L":"L: límite de la primera regla",
  "ex.factory":"🏭 Fábrica: mesas y sillas","ex.diet":"🥗 Dieta con dos alimentos","ex.transport":"🚚 Transporte con dos tamaños de camión","ex.farm":"🌾 Granja con dos cultivos",
  "factory.lx":"mesas","factory.ly":"sillas","factory.r1":"horas de carpintería","factory.r2":"horas de acabado",
  "diet.lx":"raciones del alimento X","diet.ly":"raciones del alimento Y","diet.r1":"nutriente A (mínimo)","diet.r2":"nutriente B (mínimo)",
  "transport.lx":"camiones pequeños","transport.ly":"camiones grandes","transport.r1":"toneladas llevadas (mínimo)","transport.r2":"conductores disponibles",
  "farm.lx":"hectáreas de trigo","farm.ly":"hectáreas de arroz","farm.r1":"tierra","farm.r2":"unidades de agua",
  "v.corners":"vértices","v.best":"mejor vértice",
  "c.max":"máximo","c.min":"mínimo",
  "t1":"La región factible sombreada contiene todos los planes que cumplen todas las reglas. Sus vértices: {corners}.",
  "t2":"Evalúa Z en cada vértice: el {goal} es Z = {Z} en x = {x}, y = {y}. El mejor valor de un objetivo lineal siempre está en un vértice.",
  "t3.factory":"Pregunta: haz que una mesa rinda más (sube p = {p}). ¿Cuándo cambia el mejor plan a menos sillas? Mira cómo salta el vértice dorado.",
  "t3.diet":"Pregunta: la dieta más barata que cumple ambos mínimos está donde las reglas se cumplen justo. ¿Por qué comprar de más nunca sale más barato aquí?",
  "t3.transport":"Pregunta: los camiones van en números enteros. Si el mejor vértice no es entero, revisa los puntos enteros cercanos.",
  "t3.farm":"Pregunta: en el mejor vértice se usan {u1} de las {L} hectáreas. ¿La regla que limita es la tierra o el agua?",
  "t4":"Imagina la recta discontinua px + qy = Z deslizándose: mantiene su pendiente, y el último vértice que toca (o el primero, para un mínimo) es el mejor plan.",
  "q1.factory":"En la pizarra: cada mesa rinde {p} y cada silla {q}. Reglas: {r1} y {r2}, x, y ≥ 0. ¿Cuántas de cada una dan el máximo?",
  "q1.diet":"En la pizarra: el alimento X cuesta {p} y el Y cuesta {q} por ración. Reglas: {r1} y {r2}. ¿Qué mezcla es la más barata?",
  "q1.transport":"En la pizarra: un camión pequeño cuesta {p} por viaje y uno grande {q}. Reglas: {r1} y {r2}. ¿Qué combinación es la más barata?",
  "q1.farm":"En la pizarra: el trigo rinde {p} y el arroz {q} por hectárea. Reglas: {r1} y {r2}. ¿Cuánto de cada cultivo da el máximo?",
  "s1a":"Vértices de la región factible: {c}.",
  "q2":"Maximiza Z = {a}x + {b}y sujeto a x + y ≤ {n}, x ≤ {m}, x ≥ 0, y ≥ 0.",
  "q3":"Minimiza Z = {a}x + {b}y sujeto a x + y ≥ {n}, x + 3y ≥ {m}, x ≥ 0, y ≥ 0.",
  "q4":"¿Está el punto ({x}, {y}) dentro de la región factible de 2x + y ≤ 10, x + y ≤ 7, x ≥ 0, y ≥ 0?",
  "a4y":"sí, cumple todas las reglas","a4n":"no, incumple una regla",
  "f.bnd":"La región factible está acotada (un polígono cerrado), así que Z tiene un valor mayor y uno menor, cada uno en un vértice.","f.unb":"La región factible no está acotada: se sale de la gráfica. Aquí el {goal} sí existe (Z = {Z}), pero Z no tiene máximo: sigue creciendo al alejarse.","f.unbx":"La región factible no está acotada y Z sigue creciendo al alejarse, así que Z no tiene máximo.",
  "f.inf":"Ningún punto cumple todas las reglas: la región factible está vacía, el problema es infactible y no tiene solución.","f.sol":"Cada punto de la región sombreada es una solución factible; un punto fuera de ella rompe al menos una regla: es una solución infactible.","c.bnd":"región acotada",
  "c.unb":"región no acotada","c.inf":"sin región factible","q5i":"Reglas: x + y ≤ {a}, x + y ≥ {b}, x ≥ 0, y ≥ 0. ¿Hay región factible?",
  "s5i":"y","a5i":"no: las reglas se contradicen, el problema es infactible","q5u":"Maximiza Z = {p}x + {q}y sujeto a x + y ≥ {a}, x ≥ 0, y ≥ 0.",
  "s5u":"la región x + y ≥ {a} sigue sin fin (no acotada)","s5u2":"sobre el eje x, Z = {p}x supera cualquier número","a5u":"no hay máximo: Z no está acotada"
 },
 hi:{
   "sw.in_factory":"एक कारखाना मेज़ और कुर्सियाँ बनाता है। एक मेज़ से {p} की कमाई, एक कुर्सी से {q}। सीमाएँ: 2 × मेज़ + कुर्सियाँ ≤ {l} बढ़ईगिरी घंटे, और मेज़ + 3 × कुर्सियाँ ≤ 45 फ़िनिशिंग घंटे। सबसे ज़्यादा कमाई कैसे?","sw.in_diet":"एक आहार में दो खाद्य हैं। X की एक खुराक {p} की, Y की {q} की। ज़रूरतें: 3 × X + Y ≥ {l} पोषक A, और X + 2 × Y ≥ 18 पोषक B। सबसे सस्ती योजना?","sw.in_transport":"छोटे ट्रक {p} प्रति ट्रक, बड़े {q}। सीमाएँ: 4 × छोटे + 10 × बड़े ≥ {l} टन ढुलाई, और छोटे + बड़े ≤ 12 चालक। सबसे सस्ती योजना?","sw.in_farm":"एक खेत में गेहूँ और धान उगते हैं। एक हेक्टेयर गेहूँ से {p} की कमाई, धान से {q}। सीमाएँ: गेहूँ + धान ≤ {l} हेक्टेयर ज़मीन, और 2 × गेहूँ + 5 × धान ≤ 160 पानी की इकाइयाँ। सबसे ज़्यादा कमाई कैसे?","sw.idea":"हर सीमा ग्राफ़ को दो भागों में काटती है। जो बिंदु <b>सभी</b> सीमाएँ मानते हैं, वे छायांकित <b>सुसंगत क्षेत्र</b> बनाते हैं: अनुमत योजनाएँ। सबसे अच्छी योजना हमेशा इसके किसी <b>कोने</b> पर होती है।","sw.inf":"यहाँ कोई भी बिंदु एक साथ सभी सीमाएँ नहीं मानता, इसलिए कोई छायांकित क्षेत्र नहीं और <b>कोई योजना काम नहीं करती</b>।","sw.tryInf":"करके देखो: सीमा L बदलो। छायांकित क्षेत्र वापस आ जाता है।","sw.gives":"{pt} से {z}","sw.check":"हर कोने पर कुल जाँचो ({xy}): {list}।","sw.xy_factory":"x = मेज़, y = कुर्सियाँ","sw.xy_diet":"x = खाद्य X की खुराकें, y = खाद्य Y की खुराकें","sw.xy_transport":"x = छोटे ट्रक, y = बड़े ट्रक","sw.xy_farm":"x = गेहूँ के हेक्टेयर, y = धान के हेक्टेयर","sw.amt_factory":"{a} मेज़ और {b} कुर्सियाँ","sw.amt_diet":"खाद्य X की {a} खुराकें और खाद्य Y की {b} खुराकें","sw.amt_transport":"{a} छोटे ट्रक और {b} बड़े ट्रक","sw.amt_farm":"{a} हेक्टेयर गेहूँ और {b} हेक्टेयर धान","sw.unb":"क्षेत्र ग्राफ़ से बाहर तक फैला है, इसलिए कुल बढ़ता ही रह सकता है: <b>कोई सबसे बड़ा</b> मान नहीं।","sw.big":"सबसे बड़ा <b>{z}</b> है, {pt} पर: {amt}।","sw.small":"सबसे छोटा <b>{z}</b> है, {pt} पर: {amt}।","sw.whole":"असली योजनाओं में पूर्ण संख्याएँ चाहिए, इसलिए पास के पूर्ण-संख्या बिंदु जाँचो।","sw.tie":"{t} भी उतना ही देता है, इसलिए दोनों कोने (और उनके बीच की भुजा) सबसे अच्छे हैं।","sw.try_factory":"करके देखो: p बदलो (एक मेज़ की कमाई)। सबसे अच्छा कोना (सुनहरा) दूसरे कोने पर कूद सकता है।","sw.try_diet":"करके देखो: p बदलो (खाद्य X की एक खुराक की कीमत)। सबसे अच्छा कोना (सुनहरा) दूसरे कोने पर कूद सकता है।","sw.try_transport":"करके देखो: p बदलो (एक छोटे ट्रक की कीमत)। सबसे अच्छा कोना (सुनहरा) दूसरे कोने पर कूद सकता है।","sw.try_farm":"करके देखो: p बदलो (एक हेक्टेयर गेहूँ की कमाई)। सबसे अच्छा कोना (सुनहरा) दूसरे कोने पर कूद सकता है।",
  "name":"रैखिक प्रोग्रामन","fsub":"नियम (रैखिक असमिकाएँ) एक सुसंगत क्षेत्र बनाते हैं; Z = px + qy का सर्वोत्तम मान उसके किसी कोने पर होता है",
  "idea":"लक्ष्य को Z = px + qy और हर सीमा को एक असमिका के रूप में लिखिए। सभी सीमाएँ मानने वाले बिंदु सुसंगत क्षेत्र बनाते हैं, और सबसे अच्छी योजना हमेशा उसके किसी कोने पर होती है।",
  "p.p":"p: x की प्रति इकाई Z","p.q":"q: y की प्रति इकाई Z","p.L":"L: पहले नियम की सीमा",
  "ex.factory":"🏭 कारखाना: मेज़ और कुर्सियाँ","ex.diet":"🥗 दो खाद्य पदार्थों से आहार योजना","ex.transport":"🚚 दो आकार के ट्रकों से परिवहन","ex.farm":"🌾 दो फसलों वाला खेत",
  "factory.lx":"मेज़","factory.ly":"कुर्सियाँ","factory.r1":"बढ़ईगिरी के घंटे","factory.r2":"फिनिशिंग के घंटे",
  "diet.lx":"खाद्य X की मात्राएँ","diet.ly":"खाद्य Y की मात्राएँ","diet.r1":"पोषक तत्व A (कम से कम)","diet.r2":"पोषक तत्व B (कम से कम)",
  "transport.lx":"छोटे ट्रक","transport.ly":"बड़े ट्रक","transport.r1":"ढोया गया टन (कम से कम)","transport.r2":"उपलब्ध चालक",
  "farm.lx":"गेहूँ के हेक्टेयर","farm.ly":"धान के हेक्टेयर","farm.r1":"भूमि","farm.r2":"पानी की इकाइयाँ",
  "v.corners":"कोने","v.best":"सर्वोत्तम कोना",
  "c.max":"अधिकतम","c.min":"न्यूनतम",
  "t1":"छायांकित सुसंगत क्षेत्र में वे सभी योजनाएँ हैं जो हर नियम मानती हैं। इसके कोने: {corners}।",
  "t2":"हर कोने पर Z जाँचिए: {goal} Z = {Z} है, x = {x}, y = {y} पर। सीधी रेखा वाले लक्ष्य का सर्वोत्तम मान हमेशा किसी कोने पर होता है।",
  "t3.factory":"पूछिए: मेज़ से अधिक कमाई हो (p = {p} बढ़ाइए)। सबसे अच्छी योजना कब कम कुर्सियों की ओर बदलती है? सुनहरे कोने को कूदते देखिए।",
  "t3.diet":"पूछिए: दोनों न्यूनतम पूरे करने वाला सबसे सस्ता आहार वहाँ है जहाँ नियम ठीक-ठीक पूरे होते हैं। यहाँ ज़रूरत से ज़्यादा खरीदना कभी सस्ता क्यों नहीं?",
  "t3.transport":"पूछिए: ट्रक पूरी संख्या में ही होते हैं। सर्वोत्तम कोना पूर्णांक न हो तो उसके पास के पूर्णांक बिंदु जाँचिए।",
  "t3.farm":"पूछिए: सर्वोत्तम कोने पर {L} में से {u1} हेक्टेयर उपयोग में हैं। सीमित करने वाला नियम भूमि है या पानी?",
  "t4":"धराशायी रेखा px + qy = Z को खिसकते सोचिए: उसका ढाल वही रहता है, और वह जिस अंतिम कोने को छूती है (न्यूनतम के लिए पहले) वही सर्वोत्तम योजना है।",
  "q1.factory":"बोर्ड पर: एक मेज़ से {p} और एक कुर्सी से {q} की कमाई। नियम: {r1} और {r2}, x, y ≥ 0। कितनी-कितनी बनाने पर सबसे अधिक कमाई होगी?",
  "q1.diet":"बोर्ड पर: खाद्य X की एक मात्रा {p} की और खाद्य Y की {q} की। नियम: {r1} और {r2}। कौन-सा मिश्रण सबसे सस्ता है?",
  "q1.transport":"बोर्ड पर: छोटे ट्रक का एक चक्कर {p} का और बड़े का {q} का। नियम: {r1} और {r2}। कौन-सा मेल सबसे सस्ता है?",
  "q1.farm":"बोर्ड पर: गेहूँ से प्रति हेक्टेयर {p} और धान से {q} की कमाई। नियम: {r1} और {r2}। कितनी-कितनी फसल से सबसे अधिक कमाई होगी?",
  "s1a":"सुसंगत क्षेत्र के कोने: {c}।",
  "q2":"x + y ≤ {n}, x ≤ {m}, x ≥ 0, y ≥ 0 के अंतर्गत Z = {a}x + {b}y का अधिकतमीकरण कीजिए।",
  "q3":"x + y ≥ {n}, x + 3y ≥ {m}, x ≥ 0, y ≥ 0 के अंतर्गत Z = {a}x + {b}y का न्यूनतमीकरण कीजिए।",
  "q4":"क्या बिंदु ({x}, {y}) 2x + y ≤ 10, x + y ≤ 7, x ≥ 0, y ≥ 0 के सुसंगत क्षेत्र के अंदर है?",
  "a4y":"हाँ, यह हर नियम मानता है","a4n":"नहीं, यह एक नियम तोड़ता है",
  "f.bnd":"सुसंगत क्षेत्र परिबद्ध है (बंद बहुभुज), अतः Z का अधिकतम और न्यूनतम दोनों मान होते हैं, दोनों किसी कोने पर।","f.unb":"सुसंगत क्षेत्र अपरिबद्ध है: वह ग्राफ़ से बाहर तक फैला है। यहाँ {goal} फिर भी है (Z = {Z}), पर Z का अधिकतम नहीं है: बाहर जाने पर Z बढ़ता ही जाता है।","f.unbx":"सुसंगत क्षेत्र अपरिबद्ध है और बाहर जाने पर Z बढ़ता ही जाता है, अतः Z का अधिकतम नहीं है।",
  "f.inf":"कोई भी बिंदु सभी नियम पूरे नहीं करता: सुसंगत क्षेत्र खाली है, अतः समस्या असुसंगत है और इसका कोई हल नहीं।","f.sol":"छायांकित क्षेत्र का हर बिंदु एक सुसंगत हल है; इसके बाहर का बिंदु कम से कम एक नियम तोड़ता है, अतः वह असुसंगत हल है।","c.bnd":"परिबद्ध क्षेत्र",
  "c.unb":"अपरिबद्ध क्षेत्र","c.inf":"कोई सुसंगत क्षेत्र नहीं","q5i":"नियम: x + y ≤ {a}, x + y ≥ {b}, x ≥ 0, y ≥ 0। क्या कोई सुसंगत क्षेत्र है?",
  "s5i":"और","a5i":"नहीं: नियम आपस में विरोधी हैं, समस्या असुसंगत है","q5u":"x + y ≥ {a}, x ≥ 0, y ≥ 0 के अंतर्गत Z = {p}x + {q}y का अधिकतमीकरण कीजिए।",
  "s5u":"क्षेत्र x + y ≥ {a} बिना अंत के फैला है (अपरिबद्ध)","s5u2":"x-अक्ष के साथ Z = {p}x हर संख्या से आगे बढ़ जाता है","a5u":"कोई अधिकतम नहीं: Z अपरिबद्ध है"
 },
 te:{
   "sw.in_factory":"ఒక కర్మాగారం బల్లలు, కుర్చీలు తయారుచేస్తుంది. ఒక బల్లకు {p} లాభం, కుర్చీకి {q}. పరిమితులు: 2 × బల్లలు + కుర్చీలు ≤ {l} వడ్రంగి గంటలు, బల్లలు + 3 × కుర్చీలు ≤ 45 మెరుగు పని గంటలు. ఎక్కువ డబ్బు ఎలా?","sw.in_diet":"ఒక ఆహార ప్రణాళికలో రెండు ఆహారాలు. X ఒక వడ్డన ధర {p}, Y ది {q}. అవసరాలు: 3 × X + Y ≥ {l} పోషకం A, X + 2 × Y ≥ 18 పోషకం B. చౌకైన ప్రణాళిక?","sw.in_transport":"చిన్న లారీ ఒక్కోదానికి {p}, పెద్దదానికి {q}. పరిమితులు: 4 × చిన్నవి + 10 × పెద్దవి ≥ {l} టన్నుల రవాణా, చిన్నవి + పెద్దవి ≤ 12 డ్రైవర్లు. చౌకైన ప్రణాళిక?","sw.in_farm":"ఒక పొలంలో గోధుమ, వరి పండిస్తారు. ఒక హెక్టారు గోధుమకు {p} ఆదాయం, వరికి {q}. పరిమితులు: గోధుమ + వరి ≤ {l} హెక్టార్ల భూమి, 2 × గోధుమ + 5 × వరి ≤ 160 నీటి యూనిట్లు. ఎక్కువ డబ్బు ఎలా?","sw.idea":"ప్రతి పరిమితి గ్రాఫ్‌ను రెండుగా కోస్తుంది. <b>అన్ని</b> పరిమితులను పాటించే బిందువులు నీడ వేసిన <b>సాధ్య ప్రాంతం</b>గా ఏర్పడతాయి: అనుమతించిన ప్రణాళికలు. ఉత్తమ ప్రణాళిక ఎప్పుడూ దాని ఒక <b>మూల</b>లో ఉంటుంది.","sw.inf":"ఇక్కడ ఏ బిందువూ ఒకేసారి అన్ని పరిమితులను పాటించదు, కాబట్టి నీడ ప్రాంతం లేదు, <b>ఏ ప్రణాళికా పనిచేయదు</b>.","sw.tryInf":"ప్రయత్నించు: పరిమితి L మార్చు. నీడ ప్రాంతం మళ్లీ వస్తుంది.","sw.gives":"{pt} → {z}","sw.check":"ప్రతి మూలలో మొత్తాన్ని పరీక్షించు ({xy}): {list}.","sw.xy_factory":"x = బల్లలు, y = కుర్చీలు","sw.xy_diet":"x = ఆహారం X వడ్డనలు, y = ఆహారం Y వడ్డనలు","sw.xy_transport":"x = చిన్న లారీలు, y = పెద్ద లారీలు","sw.xy_farm":"x = గోధుమ హెక్టార్లు, y = వరి హెక్టార్లు","sw.amt_factory":"{a} బల్లలు, {b} కుర్చీలు","sw.amt_diet":"ఆహారం X {a} వడ్డనలు, ఆహారం Y {b} వడ్డనలు","sw.amt_transport":"{a} చిన్న లారీలు, {b} పెద్ద లారీలు","sw.amt_farm":"{a} హెక్టార్ల గోధుమ, {b} హెక్టార్ల వరి","sw.unb":"ప్రాంతం గ్రాఫ్ బయటికి సాగుతుంది, కాబట్టి మొత్తం పెరుగుతూనే ఉండవచ్చు: <b>అత్యధిక</b> విలువ లేదు.","sw.big":"అత్యధికం <b>{z}</b>, {pt} వద్ద: {amt}.","sw.small":"అత్యల్పం <b>{z}</b>, {pt} వద్ద: {amt}.","sw.whole":"నిజమైన ప్రణాళికలకు పూర్ణ సంఖ్యలు కావాలి, కాబట్టి దగ్గర్లోని పూర్ణ సంఖ్య బిందువులను పరీక్షించు.","sw.tie":"{t} కూడా అంతే ఇస్తుంది, కాబట్టి రెండు మూలలూ (వాటి మధ్య అంచు కూడా) ఉత్తమం.","sw.try_factory":"ప్రయత్నించు: p మార్చు (ఒక బల్ల ఆదాయం). ఉత్తమ మూల (బంగారు రంగు) మరో మూలకు దూకవచ్చు.","sw.try_diet":"ప్రయత్నించు: p మార్చు (ఆహారం X ఒక వడ్డన ధర). ఉత్తమ మూల (బంగారు రంగు) మరో మూలకు దూకవచ్చు.","sw.try_transport":"ప్రయత్నించు: p మార్చు (ఒక చిన్న లారీ ఖర్చు). ఉత్తమ మూల (బంగారు రంగు) మరో మూలకు దూకవచ్చు.","sw.try_farm":"ప్రయత్నించు: p మార్చు (ఒక హెక్టారు గోధుమ ఆదాయం). ఉత్తమ మూల (బంగారు రంగు) మరో మూలకు దూకవచ్చు.",
  "name":"రేఖీయ ప్రోగ్రామింగ్","fsub":"నియమాలు (రేఖీయ అసమానతలు) సాధ్య ప్రాంతాన్ని ఏర్పరుస్తాయి; Z = px + qy ఉత్తమ విలువ దాని ఒక మూలలో ఉంటుంది",
  "idea":"లక్ష్యాన్ని Z = px + qy గా, ప్రతి పరిమితిని ఒక అసమానతగా రాయండి. అన్ని పరిమితులను పాటించే బిందువులు సాధ్య ప్రాంతం; ఉత్తమ ప్రణాళిక ఎప్పుడూ దాని ఒక మూలలో ఉంటుంది.",
  "p.p":"p: x ఒక్కో యూనిట్‌కు Z","p.q":"q: y ఒక్కో యూనిట్‌కు Z","p.L":"L: మొదటి నియమ పరిమితి",
  "ex.factory":"🏭 కర్మాగారం: బల్లలు, కుర్చీలు","ex.diet":"🥗 రెండు ఆహారాలతో ఆహార ప్రణాళిక","ex.transport":"🚚 రెండు రకాల లారీలతో రవాణా","ex.farm":"🌾 రెండు పంటల పొలం",
  "factory.lx":"బల్లలు","factory.ly":"కుర్చీలు","factory.r1":"వడ్రంగి గంటలు","factory.r2":"మెరుగు పని గంటలు",
  "diet.lx":"ఆహారం X వడ్డనలు","diet.ly":"ఆహారం Y వడ్డనలు","diet.r1":"పోషకం A (కనీసం)","diet.r2":"పోషకం B (కనీసం)",
  "transport.lx":"చిన్న లారీలు","transport.ly":"పెద్ద లారీలు","transport.r1":"మోసిన టన్నులు (కనీసం)","transport.r2":"అందుబాటులో డ్రైవర్లు",
  "farm.lx":"గోధుమ హెక్టార్లు","farm.ly":"వరి హెక్టార్లు","farm.r1":"భూమి","farm.r2":"నీటి యూనిట్లు",
  "v.corners":"మూలలు","v.best":"ఉత్తమ మూల",
  "c.max":"గరిష్ఠం","c.min":"కనిష్ఠం",
  "t1":"నీడ వేసిన సాధ్య ప్రాంతంలో అన్ని నియమాలను పాటించే ప్రణాళికలన్నీ ఉన్నాయి. దాని మూలలు: {corners}.",
  "t2":"ప్రతి మూల వద్ద Z చూడండి: {goal} Z = {Z}, x = {x}, y = {y} వద్ద. సరళరేఖ లక్ష్యానికి ఉత్తమ విలువ ఎప్పుడూ ఒక మూలలో ఉంటుంది.",
  "t3.factory":"అడగండి: బల్లపై ఆదాయం పెంచండి (p = {p} పెంచండి). ఉత్తమ ప్రణాళిక ఎప్పుడు తక్కువ కుర్చీల వైపు మారుతుంది? బంగారు మూల దూకడం చూడండి.",
  "t3.diet":"అడగండి: రెండు కనీసాలను తీర్చే చౌకైన ఆహారం నియమాలు సరిగ్గా తీరే చోట ఉంటుంది. ఇక్కడ అవసరానికి మించి కొనడం ఎప్పుడూ చౌక కాదు, ఎందుకు?",
  "t3.transport":"అడగండి: లారీలు పూర్ణ సంఖ్యల్లోనే ఉంటాయి. ఉత్తమ మూల పూర్ణ సంఖ్య కాకపోతే దాని దగ్గరి పూర్ణ బిందువులను చూడండి.",
  "t3.farm":"అడగండి: ఉత్తమ మూల వద్ద {L} హెక్టార్లలో {u1} వాడుకలో ఉన్నాయి. పరిమితం చేసే నియమం భూమా, నీరా?",
  "t4":"చుక్కల రేఖ px + qy = Z జారుతున్నట్లు ఊహించండి: దాని వాలు మారదు; అది తాకే చివరి మూల (కనిష్ఠానికి మొదటి మూల) ఉత్తమ ప్రణాళిక.",
  "q1.factory":"బోర్డుపై: ఒక బల్లకు {p}, ఒక కుర్చీకి {q} ఆదాయం. నియమాలు: {r1}, {r2}, x, y ≥ 0. ఒక్కొక్కటి ఎన్ని చేస్తే గరిష్ఠ ఆదాయం?",
  "q1.diet":"బోర్డుపై: ఆహారం X ఒక వడ్డన {p}, ఆహారం Y {q}. నియమాలు: {r1}, {r2}. ఏ మిశ్రమం చౌకైనది?",
  "q1.transport":"బోర్డుపై: చిన్న లారీ ఒక ట్రిప్పుకు {p}, పెద్దది {q}. నియమాలు: {r1}, {r2}. ఏ కలయిక చౌకైనది?",
  "q1.farm":"బోర్డుపై: హెక్టారుకు గోధుమ {p}, వరి {q} ఆదాయం. నియమాలు: {r1}, {r2}. ఒక్కో పంట ఎంత వేస్తే గరిష్ఠ ఆదాయం?",
  "s1a":"సాధ్య ప్రాంతం మూలలు: {c}.",
  "q2":"x + y ≤ {n}, x ≤ {m}, x ≥ 0, y ≥ 0 అనే నియమాలతో Z = {a}x + {b}y ని గరిష్ఠం చేయండి.",
  "q3":"x + y ≥ {n}, x + 3y ≥ {m}, x ≥ 0, y ≥ 0 అనే నియమాలతో Z = {a}x + {b}y ని కనిష్ఠం చేయండి.",
  "q4":"బిందువు ({x}, {y}), 2x + y ≤ 10, x + y ≤ 7, x ≥ 0, y ≥ 0 సాధ్య ప్రాంతం లోపల ఉందా?",
  "a4y":"అవును, అది అన్ని నియమాలను పాటిస్తుంది","a4n":"లేదు, అది ఒక నియమాన్ని ఉల్లంఘిస్తుంది",
  "f.bnd":"సాధ్య ప్రాంతం పరిబద్ధం (మూసిన బహుభుజి), కాబట్టి Z కు గరిష్ఠ, కనిష్ఠ విలువలు రెండూ ఉంటాయి, ప్రతిదీ ఒక శీర్షం వద్ద.","f.unb":"సాధ్య ప్రాంతం అపరిబద్ధం: అది గ్రాఫ్ బయటికి సాగుతుంది. ఇక్కడ {goal} ఇంకా ఉంది (Z = {Z}), కానీ Z కు గరిష్ఠం లేదు: బయటికి వెళ్లే కొద్దీ Z పెరుగుతూనే ఉంటుంది.","f.unbx":"సాధ్య ప్రాంతం అపరిబద్ధం, బయటికి వెళ్లే కొద్దీ Z పెరుగుతుంది, కాబట్టి Z కు గరిష్ఠం లేదు.",
  "f.inf":"ఏ బిందువూ అన్ని నియమాలను తృప్తిపరచదు: సాధ్య ప్రాంతం ఖాళీ, కాబట్టి సమస్య అసాధ్యం, సాధన లేదు.","f.sol":"నీడ ప్రాంతంలోని ప్రతి బిందువు ఒక సాధ్య సాధన; దాని బయటి బిందువు కనీసం ఒక నియమాన్ని ఉల్లంఘిస్తుంది, అది అసాధ్య సాధన.","c.bnd":"పరిబద్ధ ప్రాంతం",
  "c.unb":"అపరిబద్ధ ప్రాంతం","c.inf":"సాధ్య ప్రాంతం లేదు","q5i":"నియమాలు: x + y ≤ {a}, x + y ≥ {b}, x ≥ 0, y ≥ 0. సాధ్య ప్రాంతం ఉందా?",
  "s5i":"మరియు","a5i":"లేదు: నియమాలు పరస్పర విరుద్ధం, సమస్య అసాధ్యం","q5u":"x + y ≥ {a}, x ≥ 0, y ≥ 0 నిబంధనలతో Z = {p}x + {q}y ను గరిష్ఠీకరించండి.",
  "s5u":"ప్రాంతం x + y ≥ {a} అంతం లేకుండా సాగుతుంది (అపరిబద్ధం)","s5u2":"x-అక్షం వెంబడి Z = {p}x ఏ సంఖ్యనైనా దాటుతుంది","a5u":"గరిష్ఠం లేదు: Z అపరిబద్ధం"
 },
 ta:{
   "sw.in_factory":"ஒரு தொழிற்சாலை மேசைகளும் நாற்காலிகளும் செய்கிறது. ஒரு மேசைக்கு {p} வருமானம், ஒரு நாற்காலிக்கு {q}. வரம்புகள்: 2 × மேசைகள் + நாற்காலிகள் ≤ {l} தச்சு மணி நேரம், மேசைகள் + 3 × நாற்காலிகள் ≤ 45 மெருகு மணி நேரம். அதிகப் பணம் எப்படி?","sw.in_diet":"ஓர் உணவுத் திட்டம் இரண்டு உணவுகளைப் பயன்படுத்துகிறது. X ஒரு பரிமாறல் விலை {p}, Y இன் விலை {q}. தேவைகள்: 3 × X + Y ≥ {l} ஊட்டச்சத்து A, X + 2 × Y ≥ 18 ஊட்டச்சத்து B. மலிவான திட்டம்?","sw.in_transport":"சிறிய லாரி ஒவ்வொன்றுக்கும் {p}, பெரியதுக்கு {q}. வரம்புகள்: 4 × சிறியவை + 10 × பெரியவை ≥ {l} டன் சுமை, சிறியவை + பெரியவை ≤ 12 ஓட்டுநர்கள். மலிவான திட்டம்?","sw.in_farm":"ஒரு பண்ணையில் கோதுமையும் நெல்லும் விளைகின்றன. ஒரு ஹெக்டேர் கோதுமைக்கு {p} வருமானம், நெல்லுக்கு {q}. வரம்புகள்: கோதுமை + நெல் ≤ {l} ஹெக்டேர் நிலம், 2 × கோதுமை + 5 × நெல் ≤ 160 நீர் அலகுகள். அதிகப் பணம் எப்படி?","sw.idea":"ஒவ்வொரு வரம்பும் வரைபடத்தை இரண்டாக வெட்டுகிறது. <b>எல்லா</b> வரம்புகளுக்கும் கட்டுப்படும் புள்ளிகள் நிழலிட்ட <b>சாத்தியமான பகுதி</b>யை உருவாக்குகின்றன: அனுமதிக்கப்பட்ட திட்டங்கள். சிறந்த திட்டம் எப்போதும் அதன் ஒரு <b>மூலை</b>யில் இருக்கும்.","sw.inf":"இங்கே எந்தப் புள்ளியும் ஒரே நேரத்தில் எல்லா வரம்புகளுக்கும் கட்டுப்படுவதில்லை, எனவே நிழல் பகுதி இல்லை, <b>எந்தத் திட்டமும் பலிக்காது</b>.","sw.tryInf":"செய்து பார்: L என்ற வரம்பை மாற்று. நிழல் பகுதி மீண்டும் வருகிறது.","sw.gives":"{pt} → {z}","sw.check":"ஒவ்வொரு மூலையிலும் மொத்தத்தைச் சரிபார் ({xy}): {list}.","sw.xy_factory":"x = மேசைகள், y = நாற்காலிகள்","sw.xy_diet":"x = உணவு X பரிமாறல்கள், y = உணவு Y பரிமாறல்கள்","sw.xy_transport":"x = சிறிய லாரிகள், y = பெரிய லாரிகள்","sw.xy_farm":"x = கோதுமை ஹெக்டேர், y = நெல் ஹெக்டேர்","sw.amt_factory":"{a} மேசைகள், {b} நாற்காலிகள்","sw.amt_diet":"உணவு X {a} பரிமாறல்கள், உணவு Y {b} பரிமாறல்கள்","sw.amt_transport":"{a} சிறிய லாரிகள், {b} பெரிய லாரிகள்","sw.amt_farm":"{a} ஹெக்டேர் கோதுமை, {b} ஹெக்டேர் நெல்","sw.unb":"பகுதி வரைபடத்துக்கு வெளியே நீள்கிறது, எனவே மொத்தம் வளர்ந்துகொண்டே போகலாம்: <b>பெரும</b> மதிப்பு இல்லை.","sw.big":"பெருமம் <b>{z}</b>, {pt} என்ற மூலையில்: {amt}.","sw.small":"சிறுமம் <b>{z}</b>, {pt} என்ற மூலையில்: {amt}.","sw.whole":"உண்மையான திட்டங்களுக்கு முழு எண்கள் தேவை, எனவே அருகிலுள்ள முழு எண் புள்ளிகளைச் சரிபார்.","sw.tie":"{t} என்ற மூலையும் அதையே தருகிறது, எனவே இரண்டு மூலைகளும் (அவற்றுக்கு இடையிலான விளிம்பும்) சிறந்தவை.","sw.try_factory":"செய்து பார்: p என்ற எண்ணை மாற்று (ஒரு மேசையின் வருமானம்). சிறந்த மூலை (பொன்னிறம்) வேறு மூலைக்குத் தாவலாம்.","sw.try_diet":"செய்து பார்: p என்ற எண்ணை மாற்று (உணவு X ஒரு பரிமாறலின் விலை). சிறந்த மூலை (பொன்னிறம்) வேறு மூலைக்குத் தாவலாம்.","sw.try_transport":"செய்து பார்: p என்ற எண்ணை மாற்று (ஒரு சிறிய லாரியின் செலவு). சிறந்த மூலை (பொன்னிறம்) வேறு மூலைக்குத் தாவலாம்.","sw.try_farm":"செய்து பார்: p என்ற எண்ணை மாற்று (ஒரு ஹெக்டேர் கோதுமையின் வருமானம்). சிறந்த மூலை (பொன்னிறம்) வேறு மூலைக்குத் தாவலாம்.",
  "name":"நேரியல் திட்டமிடல்","fsub":"விதிகள் (நேரியல் அசமன்பாடுகள்) ஓர் ஏற்புடைய பகுதியை உருவாக்குகின்றன; Z = px + qy-இன் சிறந்த மதிப்பு அதன் ஒரு மூலையில் உள்ளது",
  "idea":"இலக்கை Z = px + qy என்றும் ஒவ்வொரு வரம்பையும் ஓர் அசமன்பாடாகவும் எழுதுங்கள். எல்லா வரம்புகளையும் மதிக்கும் புள்ளிகள் ஏற்புடைய பகுதி; சிறந்த திட்டம் எப்போதும் அதன் ஒரு மூலையில் இருக்கும்.",
  "p.p":"p: x-இன் ஓர் அலகுக்கு Z","p.q":"q: y-இன் ஓர் அலகுக்கு Z","p.L":"L: முதல் விதியின் வரம்பு",
  "ex.factory":"🏭 தொழிற்சாலை: மேசைகளும் நாற்காலிகளும்","ex.diet":"🥗 இரு உணவுகளுடன் உணவுத் திட்டம்","ex.transport":"🚚 இரு அளவு லாரிகளுடன் போக்குவரத்து","ex.farm":"🌾 இரு பயிர்கள் உள்ள பண்ணை",
  "factory.lx":"மேசைகள்","factory.ly":"நாற்காலிகள்","factory.r1":"தச்சு வேலை மணி","factory.r2":"மெருகு வேலை மணி",
  "diet.lx":"உணவு X பரிமாறல்கள்","diet.ly":"உணவு Y பரிமாறல்கள்","diet.r1":"ஊட்டச்சத்து A (குறைந்தது)","diet.r2":"ஊட்டச்சத்து B (குறைந்தது)",
  "transport.lx":"சிறிய லாரிகள்","transport.ly":"பெரிய லாரிகள்","transport.r1":"ஏற்றிய டன் (குறைந்தது)","transport.r2":"இருக்கும் ஓட்டுநர்கள்",
  "farm.lx":"கோதுமை ஹெக்டேர்","farm.ly":"நெல் ஹெக்டேர்","farm.r1":"நிலம்","farm.r2":"நீர் அலகுகள்",
  "v.corners":"மூலைகள்","v.best":"சிறந்த மூலை",
  "c.max":"பெருமம்","c.min":"சிறுமம்",
  "t1":"நிழலிட்ட ஏற்புடைய பகுதியில் எல்லா விதிகளையும் மதிக்கும் திட்டங்கள் அனைத்தும் உள்ளன. அதன் மூலைகள்: {corners}.",
  "t2":"ஒவ்வொரு மூலையிலும் Z பாருங்கள்: {goal} Z = {Z}, x = {x}, y = {y}-இல். நேர்கோட்டு இலக்கின் சிறந்த மதிப்பு எப்போதும் ஒரு மூலையில் இருக்கும்.",
  "t3.factory":"கேளுங்கள்: மேசையின் வருமானத்தைக் கூட்டுங்கள் (p = {p} உயர்த்துங்கள்). சிறந்த திட்டம் எப்போது குறைவான நாற்காலிகளுக்கு மாறுகிறது? தங்க மூலை தாவுவதைப் பாருங்கள்.",
  "t3.diet":"கேளுங்கள்: இரு குறைந்தபட்சங்களையும் நிறைவேற்றும் மலிவான உணவு, விதிகள் சரியாக நிறைவேறும் இடத்தில் உள்ளது. இங்கே தேவைக்கு மேல் வாங்குவது ஏன் ஒருபோதும் மலிவாகாது?",
  "t3.transport":"கேளுங்கள்: லாரிகள் முழு எண்ணிக்கையில்தான் இருக்கும். சிறந்த மூலை முழு எண் இல்லையெனில் அருகிலுள்ள முழு எண் புள்ளிகளைச் சரிபாருங்கள்.",
  "t3.farm":"கேளுங்கள்: சிறந்த மூலையில் {L} ஹெக்டேரில் {u1} பயன்பாட்டில் உள்ளது. கட்டுப்படுத்தும் விதி நிலமா, நீரா?",
  "t4":"புள்ளிக்கோடு px + qy = Z நகர்வதாகக் கற்பனை செய்யுங்கள்: அதன் சாய்வு மாறாது; அது தொடும் கடைசி மூலை (சிறுமத்துக்கு முதல் மூலை) சிறந்த திட்டம்.",
  "q1.factory":"பலகையில்: ஒரு மேசைக்கு {p}, ஒரு நாற்காலிக்கு {q} வருமானம். விதிகள்: {r1}, {r2}, x, y ≥ 0. ஒவ்வொன்றும் எத்தனை செய்தால் அதிக வருமானம்?",
  "q1.diet":"பலகையில்: உணவு X ஒரு பரிமாறல் {p}, உணவு Y {q}. விதிகள்: {r1}, {r2}. எந்தக் கலவை மலிவானது?",
  "q1.transport":"பலகையில்: சிறிய லாரி ஒரு பயணத்துக்கு {p}, பெரியது {q}. விதிகள்: {r1}, {r2}. எந்தச் சேர்க்கை மலிவானது?",
  "q1.farm":"பலகையில்: ஹெக்டேருக்கு கோதுமை {p}, நெல் {q} வருமானம். விதிகள்: {r1}, {r2}. ஒவ்வொரு பயிரும் எவ்வளவு பயிரிட்டால் அதிக வருமானம்?",
  "s1a":"ஏற்புடைய பகுதியின் மூலைகள்: {c}.",
  "q2":"x + y ≤ {n}, x ≤ {m}, x ≥ 0, y ≥ 0 என்ற நிபந்தனைகளுடன் Z = {a}x + {b}y-ஐப் பெருமமாக்குக.",
  "q3":"x + y ≥ {n}, x + 3y ≥ {m}, x ≥ 0, y ≥ 0 என்ற நிபந்தனைகளுடன் Z = {a}x + {b}y-ஐச் சிறுமமாக்குக.",
  "q4":"புள்ளி ({x}, {y}), 2x + y ≤ 10, x + y ≤ 7, x ≥ 0, y ≥ 0 என்பதன் ஏற்புடைய பகுதிக்குள் உள்ளதா?",
  "a4y":"ஆம், அது எல்லா விதிகளையும் மதிக்கிறது","a4n":"இல்லை, அது ஒரு விதியை மீறுகிறது",
  "f.bnd":"சாத்தியமான பகுதி வரம்புள்ளது (மூடிய பலகோணம்), எனவே Z க்கு மிகப்பெரிய, மிகச்சிறிய மதிப்புகள் இரண்டும் உண்டு, ஒவ்வொன்றும் ஒரு முனையில்.","f.unb":"சாத்தியமான பகுதி வரம்பற்றது: அது வரைபடத்தைத் தாண்டிச் செல்கிறது. இங்கே {goal} இன்னும் உள்ளது (Z = {Z}), ஆனால் Z க்கு பெருமம் இல்லை: வெளியே செல்லச் செல்ல Z கூடிக்கொண்டே போகும்.","f.unbx":"சாத்தியமான பகுதி வரம்பற்றது, வெளியே செல்லச் செல்ல Z கூடுகிறது, எனவே Z க்கு பெருமம் இல்லை.",
  "f.inf":"எந்தப் புள்ளியும் எல்லா விதிகளையும் நிறைவு செய்யவில்லை: சாத்தியமான பகுதி வெற்று, எனவே கணக்கு சாத்தியமற்றது, தீர்வு இல்லை.","f.sol":"நிழலிட்ட பகுதியின் ஒவ்வொரு புள்ளியும் சாத்தியமான தீர்வு; அதற்கு வெளியே உள்ள புள்ளி குறைந்தது ஒரு விதியை மீறுகிறது, அது சாத்தியமற்ற தீர்வு.","c.bnd":"வரம்புள்ள பகுதி",
  "c.unb":"வரம்பற்ற பகுதி","c.inf":"சாத்தியமான பகுதி இல்லை","q5i":"விதிகள்: x + y ≤ {a}, x + y ≥ {b}, x ≥ 0, y ≥ 0. சாத்தியமான பகுதி உள்ளதா?",
  "s5i":"மற்றும்","a5i":"இல்லை: விதிகள் ஒன்றுக்கொன்று முரண், கணக்கு சாத்தியமற்றது","q5u":"x + y ≥ {a}, x ≥ 0, y ≥ 0 என்ற நிபந்தனைகளுடன் Z = {p}x + {q}y ஐப் பெருமமாக்குக.",
  "s5u":"பகுதி x + y ≥ {a} முடிவில்லாமல் நீள்கிறது (வரம்பற்றது)","s5u2":"x-அச்சு வழியே Z = {p}x எந்த எண்ணையும் தாண்டுகிறது","a5u":"பெருமம் இல்லை: Z வரம்பற்றது"
 },
 kn:{
   "sw.in_factory":"ಒಂದು ಕಾರ್ಖಾನೆ ಮೇಜು ಮತ್ತು ಕುರ್ಚಿಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಒಂದು ಮೇಜಿಗೆ {p} ಗಳಿಕೆ, ಕುರ್ಚಿಗೆ {q}. ಮಿತಿಗಳು: 2 × ಮೇಜುಗಳು + ಕುರ್ಚಿಗಳು ≤ {l} ಬಡಗಿ ಗಂಟೆಗಳು, ಮೇಜುಗಳು + 3 × ಕುರ್ಚಿಗಳು ≤ 45 ಅಂತಿಮ ಕೆಲಸದ ಗಂಟೆಗಳು. ಹೆಚ್ಚು ಹಣ ಹೇಗೆ?","sw.in_diet":"ಒಂದು ಆಹಾರ ಯೋಜನೆ ಎರಡು ಆಹಾರಗಳನ್ನು ಬಳಸುತ್ತದೆ. X ಒಂದು ಪಾಲಿನ ಬೆಲೆ {p}, Y ಯದು {q}. ಅಗತ್ಯಗಳು: 3 × X + Y ≥ {l} ಪೋಷಕಾಂಶ A, X + 2 × Y ≥ 18 ಪೋಷಕಾಂಶ B. ಅಗ್ಗದ ಯೋಜನೆ?","sw.in_transport":"ಚಿಕ್ಕ ಲಾರಿ ಒಂದಕ್ಕೆ {p}, ದೊಡ್ಡದಕ್ಕೆ {q}. ಮಿತಿಗಳು: 4 × ಚಿಕ್ಕವು + 10 × ದೊಡ್ಡವು ≥ {l} ಟನ್ ಸಾಗಣೆ, ಚಿಕ್ಕವು + ದೊಡ್ಡವು ≤ 12 ಚಾಲಕರು. ಅಗ್ಗದ ಯೋಜನೆ?","sw.in_farm":"ಒಂದು ಹೊಲದಲ್ಲಿ ಗೋಧಿ ಮತ್ತು ಭತ್ತ ಬೆಳೆಯುತ್ತಾರೆ. ಒಂದು ಹೆಕ್ಟೇರ್ ಗೋಧಿಗೆ {p} ಗಳಿಕೆ, ಭತ್ತಕ್ಕೆ {q}. ಮಿತಿಗಳು: ಗೋಧಿ + ಭತ್ತ ≤ {l} ಹೆಕ್ಟೇರ್ ಜಮೀನು, 2 × ಗೋಧಿ + 5 × ಭತ್ತ ≤ 160 ನೀರಿನ ಘಟಕಗಳು. ಹೆಚ್ಚು ಹಣ ಹೇಗೆ?","sw.idea":"ಪ್ರತಿ ಮಿತಿ ನಕ್ಷೆಯನ್ನು ಎರಡಾಗಿ ಕತ್ತರಿಸುತ್ತದೆ. <b>ಎಲ್ಲ</b> ಮಿತಿಗಳನ್ನು ಪಾಲಿಸುವ ಬಿಂದುಗಳು ನೆರಳಿನ <b>ಸಾಧ್ಯ ಪ್ರದೇಶ</b>ವನ್ನು ರೂಪಿಸುತ್ತವೆ: ಅನುಮತಿಸಿದ ಯೋಜನೆಗಳು. ಉತ್ತಮ ಯೋಜನೆ ಯಾವಾಗಲೂ ಅದರ ಒಂದು <b>ಮೂಲೆ</b>ಯಲ್ಲಿರುತ್ತದೆ.","sw.inf":"ಇಲ್ಲಿ ಯಾವ ಬಿಂದುವೂ ಏಕಕಾಲದಲ್ಲಿ ಎಲ್ಲ ಮಿತಿಗಳನ್ನು ಪಾಲಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ನೆರಳಿನ ಪ್ರದೇಶವಿಲ್ಲ, <b>ಯಾವ ಯೋಜನೆಯೂ ನಡೆಯುವುದಿಲ್ಲ</b>.","sw.tryInf":"ಮಾಡಿ ನೋಡು: ಮಿತಿ L ಬದಲಿಸು. ನೆರಳಿನ ಪ್ರದೇಶ ಮತ್ತೆ ಬರುತ್ತದೆ.","sw.gives":"{pt} → {z}","sw.check":"ಪ್ರತಿ ಮೂಲೆಯಲ್ಲಿ ಒಟ್ಟನ್ನು ಪರೀಕ್ಷಿಸು ({xy}): {list}.","sw.xy_factory":"x = ಮೇಜುಗಳು, y = ಕುರ್ಚಿಗಳು","sw.xy_diet":"x = ಆಹಾರ X ಪಾಲುಗಳು, y = ಆಹಾರ Y ಪಾಲುಗಳು","sw.xy_transport":"x = ಚಿಕ್ಕ ಲಾರಿಗಳು, y = ದೊಡ್ಡ ಲಾರಿಗಳು","sw.xy_farm":"x = ಗೋಧಿ ಹೆಕ್ಟೇರ್, y = ಭತ್ತ ಹೆಕ್ಟೇರ್","sw.amt_factory":"{a} ಮೇಜುಗಳು ಮತ್ತು {b} ಕುರ್ಚಿಗಳು","sw.amt_diet":"ಆಹಾರ X {a} ಪಾಲುಗಳು ಮತ್ತು ಆಹಾರ Y {b} ಪಾಲುಗಳು","sw.amt_transport":"{a} ಚಿಕ್ಕ ಲಾರಿಗಳು ಮತ್ತು {b} ದೊಡ್ಡ ಲಾರಿಗಳು","sw.amt_farm":"{a} ಹೆಕ್ಟೇರ್ ಗೋಧಿ ಮತ್ತು {b} ಹೆಕ್ಟೇರ್ ಭತ್ತ","sw.unb":"ಪ್ರದೇಶ ನಕ್ಷೆಯ ಹೊರಗೆ ಚಾಚುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಟ್ಟು ಬೆಳೆಯುತ್ತಲೇ ಇರಬಹುದು: <b>ಗರಿಷ್ಠ</b> ಮೌಲ್ಯ ಇಲ್ಲ.","sw.big":"ಗರಿಷ್ಠ <b>{z}</b>, {pt} ಎಂಬಲ್ಲಿ: {amt}.","sw.small":"ಕನಿಷ್ಠ <b>{z}</b>, {pt} ಎಂಬಲ್ಲಿ: {amt}.","sw.whole":"ನಿಜವಾದ ಯೋಜನೆಗಳಿಗೆ ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳು ಬೇಕು, ಆದ್ದರಿಂದ ಹತ್ತಿರದ ಪೂರ್ಣ ಸಂಖ್ಯೆಯ ಬಿಂದುಗಳನ್ನು ಪರೀಕ್ಷಿಸು.","sw.tie":"{t} ಕೂಡ ಅಷ್ಟೇ ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಮೂಲೆಗಳು (ಮತ್ತು ಅವುಗಳ ನಡುವಿನ ಅಂಚು) ಉತ್ತಮ.","sw.try_factory":"ಮಾಡಿ ನೋಡು: p ಬದಲಿಸು (ಒಂದು ಮೇಜಿನ ಗಳಿಕೆ). ಉತ್ತಮ ಮೂಲೆ (ಚಿನ್ನದ ಬಣ್ಣ) ಬೇರೆ ಮೂಲೆಗೆ ಜಿಗಿಯಬಹುದು.","sw.try_diet":"ಮಾಡಿ ನೋಡು: p ಬದಲಿಸು (ಆಹಾರ X ಒಂದು ಪಾಲಿನ ಬೆಲೆ). ಉತ್ತಮ ಮೂಲೆ (ಚಿನ್ನದ ಬಣ್ಣ) ಬೇರೆ ಮೂಲೆಗೆ ಜಿಗಿಯಬಹುದು.","sw.try_transport":"ಮಾಡಿ ನೋಡು: p ಬದಲಿಸು (ಒಂದು ಚಿಕ್ಕ ಲಾರಿಯ ವೆಚ್ಚ). ಉತ್ತಮ ಮೂಲೆ (ಚಿನ್ನದ ಬಣ್ಣ) ಬೇರೆ ಮೂಲೆಗೆ ಜಿಗಿಯಬಹುದು.","sw.try_farm":"ಮಾಡಿ ನೋಡು: p ಬದಲಿಸು (ಒಂದು ಹೆಕ್ಟೇರ್ ಗೋಧಿಯ ಗಳಿಕೆ). ಉತ್ತಮ ಮೂಲೆ (ಚಿನ್ನದ ಬಣ್ಣ) ಬೇರೆ ಮೂಲೆಗೆ ಜಿಗಿಯಬಹುದು.",
  "name":"ರೇಖೀಯ ಪ್ರೋಗ್ರಾಮಿಂಗ್","fsub":"ನಿಯಮಗಳು (ರೇಖೀಯ ಅಸಮತೆಗಳು) ಸಾಧ್ಯ ಪ್ರದೇಶವನ್ನು ರೂಪಿಸುತ್ತವೆ; Z = px + qy ಯ ಉತ್ತಮ ಮೌಲ್ಯ ಅದರ ಒಂದು ಮೂಲೆಯಲ್ಲಿರುತ್ತದೆ",
  "idea":"ಗುರಿಯನ್ನು Z = px + qy ಎಂದೂ ಪ್ರತಿ ಮಿತಿಯನ್ನು ಒಂದು ಅಸಮತೆಯಾಗಿಯೂ ಬರೆಯಿರಿ. ಎಲ್ಲ ಮಿತಿಗಳನ್ನು ಪಾಲಿಸುವ ಬಿಂದುಗಳು ಸಾಧ್ಯ ಪ್ರದೇಶ; ಉತ್ತಮ ಯೋಜನೆ ಯಾವಾಗಲೂ ಅದರ ಒಂದು ಮೂಲೆಯಲ್ಲಿರುತ್ತದೆ.",
  "p.p":"p: x ನ ಪ್ರತಿ ಘಟಕಕ್ಕೆ Z","p.q":"q: y ನ ಪ್ರತಿ ಘಟಕಕ್ಕೆ Z","p.L":"L: ಮೊದಲ ನಿಯಮದ ಮಿತಿ",
  "ex.factory":"🏭 ಕಾರ್ಖಾನೆ: ಮೇಜುಗಳು ಮತ್ತು ಕುರ್ಚಿಗಳು","ex.diet":"🥗 ಎರಡು ಆಹಾರಗಳ ಆಹಾರ ಯೋಜನೆ","ex.transport":"🚚 ಎರಡು ಗಾತ್ರದ ಲಾರಿಗಳ ಸಾರಿಗೆ","ex.farm":"🌾 ಎರಡು ಬೆಳೆಗಳ ಹೊಲ",
  "factory.lx":"ಮೇಜುಗಳು","factory.ly":"ಕುರ್ಚಿಗಳು","factory.r1":"ಬಡಗಿ ಕೆಲಸದ ಗಂಟೆಗಳು","factory.r2":"ಅಂತಿಮ ಕೆಲಸದ ಗಂಟೆಗಳು",
  "diet.lx":"ಆಹಾರ X ಭಾಗಗಳು","diet.ly":"ಆಹಾರ Y ಭಾಗಗಳು","diet.r1":"ಪೋಷಕಾಂಶ A (ಕನಿಷ್ಠ)","diet.r2":"ಪೋಷಕಾಂಶ B (ಕನಿಷ್ಠ)",
  "transport.lx":"ಸಣ್ಣ ಲಾರಿಗಳು","transport.ly":"ದೊಡ್ಡ ಲಾರಿಗಳು","transport.r1":"ಸಾಗಿಸಿದ ಟನ್ (ಕನಿಷ್ಠ)","transport.r2":"ಲಭ್ಯ ಚಾಲಕರು",
  "farm.lx":"ಗೋಧಿ ಹೆಕ್ಟೇರ್","farm.ly":"ಭತ್ತ ಹೆಕ್ಟೇರ್","farm.r1":"ಭೂಮಿ","farm.r2":"ನೀರಿನ ಘಟಕಗಳು",
  "v.corners":"ಮೂಲೆಗಳು","v.best":"ಉತ್ತಮ ಮೂಲೆ",
  "c.max":"ಗರಿಷ್ಠ","c.min":"ಕನಿಷ್ಠ",
  "t1":"ನೆರಳಿನ ಸಾಧ್ಯ ಪ್ರದೇಶದಲ್ಲಿ ಎಲ್ಲ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುವ ಎಲ್ಲ ಯೋಜನೆಗಳಿವೆ. ಅದರ ಮೂಲೆಗಳು: {corners}.",
  "t2":"ಪ್ರತಿ ಮೂಲೆಯಲ್ಲಿ Z ನೋಡಿ: {goal} Z = {Z}, x = {x}, y = {y} ನಲ್ಲಿ. ಸರಳರೇಖೆಯ ಗುರಿಯ ಉತ್ತಮ ಮೌಲ್ಯ ಯಾವಾಗಲೂ ಒಂದು ಮೂಲೆಯಲ್ಲಿರುತ್ತದೆ.",
  "t3.factory":"ಕೇಳಿ: ಮೇಜಿನ ಆದಾಯ ಹೆಚ್ಚಿಸಿ (p = {p} ಹೆಚ್ಚಿಸಿ). ಉತ್ತಮ ಯೋಜನೆ ಯಾವಾಗ ಕಡಿಮೆ ಕುರ್ಚಿಗಳತ್ತ ಬದಲಾಗುತ್ತದೆ? ಚಿನ್ನದ ಮೂಲೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.",
  "t3.diet":"ಕೇಳಿ: ಎರಡೂ ಕನಿಷ್ಠಗಳನ್ನು ಪೂರೈಸುವ ಅಗ್ಗದ ಆಹಾರ ನಿಯಮಗಳು ಸರಿಯಾಗಿ ಪೂರೈಸುವಲ್ಲಿದೆ. ಇಲ್ಲಿ ಅಗತ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೊಳ್ಳುವುದು ಎಂದಿಗೂ ಅಗ್ಗವಲ್ಲ, ಏಕೆ?",
  "t3.transport":"ಕೇಳಿ: ಲಾರಿಗಳು ಪೂರ್ಣ ಸಂಖ್ಯೆಯಲ್ಲೇ ಇರುತ್ತವೆ. ಉತ್ತಮ ಮೂಲೆ ಪೂರ್ಣಾಂಕವಲ್ಲದಿದ್ದರೆ ಹತ್ತಿರದ ಪೂರ್ಣಾಂಕ ಬಿಂದುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "t3.farm":"ಕೇಳಿ: ಉತ್ತಮ ಮೂಲೆಯಲ್ಲಿ {L} ಹೆಕ್ಟೇರ್‌ನಲ್ಲಿ {u1} ಬಳಕೆಯಲ್ಲಿದೆ. ಮಿತಿಗೊಳಿಸುವ ನಿಯಮ ಭೂಮಿಯೇ, ನೀರೇ?",
  "t4":"ಚುಕ್ಕೆ ರೇಖೆ px + qy = Z ಜಾರುತ್ತಿದೆ ಎಂದು ಕಲ್ಪಿಸಿ: ಅದರ ಇಳಿಜಾರು ಬದಲಾಗುವುದಿಲ್ಲ; ಅದು ಮುಟ್ಟುವ ಕೊನೆಯ ಮೂಲೆ (ಕನಿಷ್ಠಕ್ಕೆ ಮೊದಲ ಮೂಲೆ) ಉತ್ತಮ ಯೋಜನೆ.",
  "q1.factory":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಮೇಜಿಗೆ {p}, ಒಂದು ಕುರ್ಚಿಗೆ {q} ಆದಾಯ. ನಿಯಮಗಳು: {r1}, {r2}, x, y ≥ 0. ಪ್ರತಿಯೊಂದನ್ನು ಎಷ್ಟು ಮಾಡಿದರೆ ಗರಿಷ್ಠ ಆದಾಯ?",
  "q1.diet":"ಫಲಕದಲ್ಲಿ: ಆಹಾರ X ಒಂದು ಭಾಗ {p}, ಆಹಾರ Y {q}. ನಿಯಮಗಳು: {r1}, {r2}. ಯಾವ ಮಿಶ್ರಣ ಅಗ್ಗ?",
  "q1.transport":"ಫಲಕದಲ್ಲಿ: ಸಣ್ಣ ಲಾರಿ ಒಂದು ಸಲಕ್ಕೆ {p}, ದೊಡ್ಡದು {q}. ನಿಯಮಗಳು: {r1}, {r2}. ಯಾವ ಸಂಯೋಜನೆ ಅಗ್ಗ?",
  "q1.farm":"ಫಲಕದಲ್ಲಿ: ಹೆಕ್ಟೇರಿಗೆ ಗೋಧಿ {p}, ಭತ್ತ {q} ಆದಾಯ. ನಿಯಮಗಳು: {r1}, {r2}. ಪ್ರತಿ ಬೆಳೆ ಎಷ್ಟು ಬೆಳೆದರೆ ಗರಿಷ್ಠ ಆದಾಯ?",
  "s1a":"ಸಾಧ್ಯ ಪ್ರದೇಶದ ಮೂಲೆಗಳು: {c}.",
  "q2":"x + y ≤ {n}, x ≤ {m}, x ≥ 0, y ≥ 0 ನಿಯಮಗಳೊಂದಿಗೆ Z = {a}x + {b}y ಅನ್ನು ಗರಿಷ್ಠಗೊಳಿಸಿ.",
  "q3":"x + y ≥ {n}, x + 3y ≥ {m}, x ≥ 0, y ≥ 0 ನಿಯಮಗಳೊಂದಿಗೆ Z = {a}x + {b}y ಅನ್ನು ಕನಿಷ್ಠಗೊಳಿಸಿ.",
  "q4":"ಬಿಂದು ({x}, {y}), 2x + y ≤ 10, x + y ≤ 7, x ≥ 0, y ≥ 0 ರ ಸಾಧ್ಯ ಪ್ರದೇಶದೊಳಗಿದೆಯೇ?",
  "a4y":"ಹೌದು, ಅದು ಎಲ್ಲ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುತ್ತದೆ","a4n":"ಇಲ್ಲ, ಅದು ಒಂದು ನಿಯಮ ಮೀರುತ್ತದೆ",
  "f.bnd":"ಸಾಧ್ಯ ಪ್ರದೇಶ ಪರಿಬದ್ಧ (ಮುಚ್ಚಿದ ಬಹುಭುಜ), ಆದ್ದರಿಂದ Z ಗೆ ಗರಿಷ್ಠ ಮತ್ತು ಕನಿಷ್ಠ ಎರಡೂ ಬೆಲೆಗಳಿವೆ, ಪ್ರತಿಯೊಂದೂ ಒಂದು ಶೃಂಗದಲ್ಲಿ.","f.unb":"ಸಾಧ್ಯ ಪ್ರದೇಶ ಅಪರಿಬದ್ಧ: ಅದು ನಕ್ಷೆಯಿಂದಾಚೆ ಸಾಗುತ್ತದೆ. ಇಲ್ಲಿ {goal} ಇನ್ನೂ ಇದೆ (Z = {Z}), ಆದರೆ Z ಗೆ ಗರಿಷ್ಠವಿಲ್ಲ: ಹೊರಗೆ ಹೋದಂತೆ Z ಹೆಚ್ಚುತ್ತಲೇ ಇರುತ್ತದೆ.","f.unbx":"ಸಾಧ್ಯ ಪ್ರದೇಶ ಅಪರಿಬದ್ಧ ಮತ್ತು ಹೊರಗೆ ಹೋದಂತೆ Z ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ Z ಗೆ ಗರಿಷ್ಠವಿಲ್ಲ.",
  "f.inf":"ಯಾವ ಬಿಂದುವೂ ಎಲ್ಲಾ ನಿಯಮಗಳನ್ನು ಪೂರೈಸುವುದಿಲ್ಲ: ಸಾಧ್ಯ ಪ್ರದೇಶ ಖಾಲಿ, ಆದ್ದರಿಂದ ಸಮಸ್ಯೆ ಅಸಾಧ್ಯ, ಪರಿಹಾರವಿಲ್ಲ.","f.sol":"ಛಾಯೆಯ ಪ್ರದೇಶದ ಪ್ರತಿ ಬಿಂದು ಒಂದು ಸಾಧ್ಯ ಪರಿಹಾರ; ಅದರ ಹೊರಗಿನ ಬಿಂದು ಕನಿಷ್ಠ ಒಂದು ನಿಯಮ ಮುರಿಯುತ್ತದೆ, ಅದು ಅಸಾಧ್ಯ ಪರಿಹಾರ.","c.bnd":"ಪರಿಬದ್ಧ ಪ್ರದೇಶ",
  "c.unb":"ಅಪರಿಬದ್ಧ ಪ್ರದೇಶ","c.inf":"ಸಾಧ್ಯ ಪ್ರದೇಶವಿಲ್ಲ","q5i":"ನಿಯಮಗಳು: x + y ≤ {a}, x + y ≥ {b}, x ≥ 0, y ≥ 0. ಸಾಧ್ಯ ಪ್ರದೇಶವಿದೆಯೇ?",
  "s5i":"ಮತ್ತು","a5i":"ಇಲ್ಲ: ನಿಯಮಗಳು ಪರಸ್ಪರ ವಿರುದ್ಧ, ಸಮಸ್ಯೆ ಅಸಾಧ್ಯ","q5u":"x + y ≥ {a}, x ≥ 0, y ≥ 0 ನಿರ್ಬಂಧಗಳೊಂದಿಗೆ Z = {p}x + {q}y ಅನ್ನು ಗರಿಷ್ಠಗೊಳಿಸಿ.",
  "s5u":"ಪ್ರದೇಶ x + y ≥ {a} ಅಂತ್ಯವಿಲ್ಲದೆ ಸಾಗುತ್ತದೆ (ಅಪರಿಬದ್ಧ)","s5u2":"x-ಅಕ್ಷದುದ್ದಕ್ಕೂ Z = {p}x ಯಾವುದೇ ಸಂಖ್ಯೆಯನ್ನು ಮೀರುತ್ತದೆ","a5u":"ಗರಿಷ್ಠವಿಲ್ಲ: Z ಅಪರಿಬದ್ಧ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, lpw = route-boost words
kw:{
  en:{law:["linear programming","linear programme","feasible region","objective function","corner point","constraints"],
    ex:{factory:["factory","tables","chairs","two products"],diet:["diet","nutrient","two foods"],transport:["transport","trucks","lorries","lorry"],farm:["farm","crops","wheat","acre","hectare"]},
    param:{p:["profit"],L:["limit"]},
    lpw:["linear programming","linear programme","feasible region","objective function","corner point","two products","two crops","two foods"]},
  es:{law:["programación lineal","región factible","función objetivo","restricciones"],
    ex:{factory:["fábrica","mesas","sillas","dos productos"],diet:["dieta","nutriente","dos alimentos"],transport:["transporte","camiones","camión"],farm:["granja","cultivos","trigo","hectárea"]},
    param:{p:["ganancia"],L:["límite"]},
    lpw:["programación lineal","región factible","función objetivo","dos productos","dos cultivos","dos alimentos"]},
  hi:{law:["रैखिक प्रोग्रामन","रैखिक प्रोग्रामिंग","सुसंगत क्षेत्र","उद्देश्य फलन","व्यवरोध"],
    ex:{factory:["कारखाना","कारखाने","मेज़","कुर्सी"],diet:["आहार","पोषक"],transport:["परिवहन","ट्रक"],farm:["खेत","फसल","गेहूँ","धान"]},
    param:{p:["लाभ"],L:["सीमा"]},
    lpw:["रैखिक प्रोग्रामन","रैखिक प्रोग्रामिंग","सुसंगत क्षेत्र","उद्देश्य फलन"]},
  te:{law:["రేఖీయ ప్రోగ్రామింగ్","సాధ్య ప్రాంతం","లక్ష్య ప్రమేయం","పరిమితులు"],
    ex:{factory:["కర్మాగార","ఫ్యాక్టరీ","బల్ల","కుర్చీ"],diet:["ఆహార ప్రణాళిక","పోషక"],transport:["రవాణా","లారీ","ట్రక్"],farm:["పొలం","పంట","గోధుమ","వరి"]},
    param:{p:["లాభం"],L:["పరిమితి"]},
    lpw:["రేఖీయ ప్రోగ్రామింగ్","సాధ్య ప్రాంతం","లక్ష్య ప్రమేయం"]},
  ta:{law:["நேரியல் திட்டமிடல்","ஏற்புடைய பகுதி","நோக்குச் சார்பு","கட்டுப்பாடுகள்"],
    ex:{factory:["தொழிற்சாலை","மேசை","நாற்காலி"],diet:["உணவுத் திட்ட","ஊட்டச்சத்து"],transport:["போக்குவரத்து","லாரி"],farm:["பண்ணை","பயிர்","கோதுமை","நெல்"]},
    param:{p:["லாபம்"],L:["வரம்பு"]},
    lpw:["நேரியல் திட்டமிடல்","ஏற்புடைய பகுதி","நோக்குச் சார்பு"]},
  kn:{law:["ರೇಖೀಯ ಪ್ರೋಗ್ರಾಮಿಂಗ್","ಸಾಧ್ಯ ಪ್ರದೇಶ","ಉದ್ದೇಶ ಫಲನ","ನಿರ್ಬಂಧಗಳು"],
    ex:{factory:["ಕಾರ್ಖಾನೆ","ಮೇಜು","ಕುರ್ಚಿ"],diet:["ಆಹಾರ ಯೋಜನೆ","ಪೋಷಕಾಂಶ"],transport:["ಸಾರಿಗೆ","ಲಾರಿ"],farm:["ಹೊಲ","ಬೆಳೆ","ಗೋಧಿ","ಭತ್ತ"]},
    param:{p:["ಲಾಭ"],L:["ಮಿತಿ"]},
    lpw:["ರೇಖೀಯ ಪ್ರೋಗ್ರಾಮಿಂಗ್","ಸಾಧ್ಯ ಪ್ರದೇಶ","ಉದ್ದೇಶ ಫಲನ"]}
}
});
})(window.TB);
