// Vectors (Addition & Magnitude) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const kk=p=>{ const v=+p.k; return isFinite(v)?v:1; };
const ID='vectors', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const GAT=function(p,r,ex){ const k=kk(p); return [tx(k<0?'gk2':k===0?'gk0':'gk1',{k:fmt(k),m:fmt(Math.abs(k)*p.A),x:fmt(k*r.ax),y:fmt(k*r.ay)})]; }, GAP=function(p,r,ex){ const [x,y]=pick([[3,4],[2,-5],[-1,6],[4,1]]), k=pick([2,3,-2,-1.5]);
  return [{q:tx('qk',{x,y,k}),steps:[`kA = (${k} × ${x}, ${k} × ${y}) = (${fmt(k*x)}, ${fmt(k*y)})`,`|kA| = |k| × |A| = ${Math.abs(k)} × √(${x*x+y*y}) = ${fmt(Math.abs(k)*Math.hypot(x,y),3)}`],ans:`kA = (${fmt(k*x)}, ${fmt(k*y)}) · ${tx(k<0?'ak2':'ak1')}`}]; };
const z=v=>Math.abs(v)<1e-9?0:v, par=v=>v<0?'('+fmt(v)+')':fmt(v);
const nice=v=>{ v=Math.max(v,1e-9); const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
const DEG=/(-?\d+(?:\.\d+)?)\s*(°|degrees?\b|deg\b|grados?|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ)?/g;
TB.topic({
id:ID, subj:'math', ord:25, short:"R = A + B",
hint:[],
route:[{re:'\\bvectors?\\b|resultant|head[- ]to[- ]tail', kw:'vb', s:10}],   // vector / resultant / river current / crosswind / tug-of-war / drone words beat motion, buoyancy and Pythagoras
formula:'|R| = √(Rx² + Ry²)',
params:{ A:{l:'p.A',u:'',min:0,max:1000,step:0.5}, thA:{l:'p.thA',u:'°',min:0,max:359,step:1}, B:{l:'p.B',u:'',min:0,max:1000,step:0.5}, thB:{l:'p.thB',u:'°',min:0,max:359,step:1}, k:{l:'p.k',u:'',min:-3,max:3,step:0.5} },
examples:[
  {id:'boat',set:{A:4,thA:90,B:3,thB:0,k:1},u:'m/s',ic:'⛵'},
  {id:'plane',set:{A:500,thA:90,B:100,thB:0,k:1},u:'km/h',ic:'✈️'},
  {id:'tug',set:{A:600,thA:0,B:450,thB:180,k:1},u:'N',ic:'🪢'},
  {id:'drone',set:{A:40,thA:30,B:30,thB:120,k:1},u:'m',ic:'🚁'}
],
calc(p){ const ax=z(p.A*Math.cos(p.thA*RAD)), ay=z(p.A*Math.sin(p.thA*RAD)), bx=z(p.B*Math.cos(p.thB*RAD)), by=z(p.B*Math.sin(p.thB*RAD));
  const rx=z(ax+bx), ry=z(ay+by), R=Math.hypot(rx,ry), th=R<1e-9?0:((Math.atan2(ry,rx)/RAD)+360)%360;
  let d=Math.abs(p.thA-p.thB)%360; if(d>180) d=360-d;
  return {ax,ay,bx,by,rx,ry,R,th,d}; },
vals(p,r,ex){ const u=' '+ex.u;
  return [[tx('v.a',{la:exT(this,ex,'la')}),fmt(p.A)+u+' @ '+fmt(p.thA)+'°'],[tx('v.b',{lb:exT(this,ex,'lb')}),fmt(p.B)+u+' @ '+fmt(p.thB)+'°'],
    ['Rx = Ax + Bx',`${fmt(r.ax)} + ${par(r.bx)} = ${fmt(r.rx)}`],['Ry = Ay + By',`${fmt(r.ay)} + ${par(r.by)} = ${fmt(r.ry)}`],[tx('v.r'),fmt(r.R)+u],[tx('v.dir'),fmt(r.th,1)+'°'],['k A',`(${fmt(kk(p)*r.ax)}, ${fmt(kk(p)*r.ay)}) · |kA| = ${fmt(Math.abs(kk(p))*p.A)}`]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simple(p,r,ex){ const f=v=>fmt(Math.round(v*10)/10), u=' '+ex.u, unit={N:'N (newtons: how hard you pull)','m/s':'m/s (metres every second)','km/h':'km/h',m:'m'}[ex.u]||ex.u;
  const dir=t=>{ t=((t%360)+360)%360; const n=['right (east)','up and right','up (north)','up and left','left (west)','down and left','down (south)','down and right']; return n[Math.round(t/45)%8]; };
  const who={tug:['Team 1','Team 2'],boat:['the boat','the river current'],plane:['the plane','the wind'],drone:['the first leg','the second leg']}[ex.id]||['A','B'];
  const out=[];
  if(ex.id==='tug') out.push(`Two teams pull one rope. ${who[0]} pulls ${dir(p.thA)} with ${f(p.A)} ${unit}. ${who[1]} pulls ${dir(p.thB)} with ${f(p.B)}${u}.`);
  else if(ex.id==='boat') out.push(`The boat drives ${dir(p.thA)} at ${f(p.A)} ${unit}, but the river also carries it ${dir(p.thB)} at ${f(p.B)}${u}. Both happen at the same time.`);
  else if(ex.id==='plane') out.push(`The plane flies ${dir(p.thA)} at ${f(p.A)}${u}, and the wind pushes it ${dir(p.thB)} at ${f(p.B)}${u}. Both happen at the same time.`);
  else out.push(`The drone flies ${f(p.A)}${u} ${dir(p.thA)}, then ${f(p.B)}${u} ${dir(p.thB)}.`);
  out.push('A <b>vector</b> is an arrow: its <b>length</b> says how much, its <b>direction</b> says which way. To add two arrows, draw the second one starting where the first one ends.');
  if(p.A<1e-9||p.B<1e-9){ out.push(`One arrow has length 0, so it adds nothing: the total is just the other arrow, <b>${f(r.R)}${u}</b>, pointing ${dir(r.th)}.`); }
  else if(r.d<1){ out.push(`They point the <b>same way</b>, so they simply add: ${f(p.A)} + ${f(p.B)} = <b>${f(r.R)}${u}</b>.`); }
  else if(Math.abs(r.d-180)<1){ const big=p.A>=p.B?0:1;
    out.push(`They point in <b>opposite directions</b>, so they fight each other. Take the smaller from the bigger: ${f(Math.max(p.A,p.B))} − ${f(Math.min(p.A,p.B))} = <b>${f(r.R)}${u}</b>.`);
    out.push(r.R<1e-9?`The pulls cancel out: the total is 0, so nothing moves.`:(ex.id==='tug'?`That leftover ${f(r.R)}${u} is the <b>resultant</b>: the one pull that does the same job as both teams together. It points ${dir(r.th)}, so the rope slides toward ${who[big]}. If both teams pulled equally hard, the leftover would be 0 and the rope would not move.`:`That leftover ${f(r.R)}${u} is the <b>resultant</b>, pointing ${dir(r.th)}.`)); }
  else if(Math.abs(r.d-90)<1){
    out.push(`They are at a <b>right angle</b> (like the corner of a book), so the total is the long side of a right triangle: √(${f(p.A)}² + ${f(p.B)}²) = <b>${f(r.R)}${u}</b>. That is less than ${f(p.A)} + ${f(p.B)} = ${f(p.A+p.B)}, because the two arrows partly point different ways.`);
    out.push(ex.id==='boat'?`So the boat really moves at ${f(r.R)}${u}, slanted ${dir(r.th)}: it lands downstream of the point straight across.`:ex.id==='plane'?`So the plane really moves at ${f(r.R)}${u} over the ground, pushed off its course toward ${dir(r.th)}.`:`The total arrow points ${dir(r.th)}.`); }
  else { out.push(`They are at an angle of ${f(r.d)}°. Split each arrow into how far it goes <b>right/left</b> and how far <b>up/down</b>, add those, then join them: right ${f(r.rx)}, up ${f(r.ry)} → total <b>${f(r.R)}${u}</b>.`);
    out.push(`The total arrow points ${dir(r.th)}. It is shorter than ${f(p.A+p.B)} because the arrows do not point the same way.`); }
  out.push('Try it: move a slider and watch the green arrow (the total) change.');
  return out; },
talk(p,r,ex){ return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const k={ax:fmt(r.ax),bx:par(r.bx),rx:fmt(r.rx),ay:fmt(r.ay),by:par(r.by),ry:fmt(r.ry),r:fmt(r.R),u:ex.u,th:fmt(r.th,1),a:fmt(p.A),b:fmt(p.B),d:fmt(r.d),lo:fmt(Math.abs(p.A-p.B)),hi:fmt(p.A+p.B),s:fmt(p.A+p.B)};
  k.rx=par(r.rx); k.ry=par(r.ry); const t2=tx('t2',k); k.rx=fmt(r.rx); k.ry=fmt(r.ry);
  const t3=Math.abs(r.d-90)<0.5?'t3.perp':r.d>179.5?'t3.opp':r.d<0.5?'t3.same':'t3.gen';
  // types of vectors: zero / unit / equal / negative / collinear, and the unit vector along A
  const kind=v=>Math.abs(v)<1e-9?'k.zero':Math.abs(v-1)<1e-9?'k.unit':'k.gen', same=r.d<0.5, opp=r.d>179.5, z0=p.A<1e-9||p.B<1e-9;
  const kp=z0?'k.col':same&&Math.abs(p.A-p.B)<1e-9?'k.equal':opp&&Math.abs(p.A-p.B)<1e-9?'k.neg':same||opp?'k.col':'k.non';
  const t5=tx('t5',{ka:tx(kind(p.A)),kb:tx(kind(p.B)),kp:tx(kp)}), t6=p.A<1e-9?tx('t6z'):tx('t6',{t:fmt(p.thA),ux:fmt(r.ax/p.A,3),uy:fmt(r.ay/p.A,3)});
  return [tx('t1',k),t2,tx(t3,k),tx('t4.'+ex.id,k),t5,t6]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, T=7, ph=fin?1:(t%T)/T, u=' '+ex.u;
  const kA=clamp(ph/0.18,0,1), kB=clamp((ph-0.18)/0.18,0,1), kR=clamp((ph-0.36)/0.18,0,1), kO=fin?1:clamp((ph-0.56)/0.34,0,1);
  sky(c,W,H,THEME.sky2,THEME.sky);
  const bx0=20, by0=70, bw=620, bh=460;
  // example background inside the plot box
  c.save(); rr(c,bx0,by0,bw,bh,14); c.clip(); c.fillStyle=THEME.panel; c.fillRect(bx0,by0,bw,bh);
  if(ex.id==='boat'){ c.fillStyle='#3a9d5d'; c.fillRect(bx0,by0,bw,60); c.fillRect(bx0,by0+bh-60,bw,60); c.fillStyle='rgba(40,120,220,0.45)'; c.fillRect(bx0,by0+60,bw,bh-120);
    c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=2; for(let i=0;i<14;i++){ const xx=bx0+((i*97+t*40)%(bw+60))-30, yy=by0+90+(i*53)%(bh-170); c.beginPath(); c.moveTo(xx,yy); c.quadraticCurveTo(xx+12,yy-6,xx+24,yy); c.stroke(); } }
  else if(ex.id==='plane'){ c.fillStyle='rgba(120,180,255,0.18)'; c.fillRect(bx0,by0,bw,bh); c.fillStyle='rgba(255,255,255,0.5)';
    const wx=Math.cos(p.thB*RAD), wy=-Math.sin(p.thB*RAD); for(let i=0;i<6;i++){ const xx=bx0+(((i*131+t*35*wx)%bw)+bw)%bw, yy=by0+(((i*83+40+t*35*wy)%bh)+bh)%bh; c.beginPath(); c.arc(xx,yy,16,0,7); c.arc(xx+18,yy-6,20,0,7); c.arc(xx+38,yy,15,0,7); c.fill(); } }
  else if(ex.id==='tug'){ c.fillStyle='#7cb342'; c.fillRect(bx0,by0+bh-70,bw,70); c.strokeStyle='#c9a46b'; c.lineWidth=6; c.beginPath(); c.moveTo(bx0+90,by0+bh-100); c.lineTo(bx0+bw-90,by0+bh-100); c.stroke();
    const sh=clamp(r.rx/Math.max(p.A,p.B,1e-9),-1,1)*40*kO; c.fillStyle='#e53935'; c.fillRect(bx0+bw/2+sh-3,by0+bh-120,6,40);
    person(c,bx0+bw-60,by0+bh-72,1.1,'#64b5f6','push'); c.save(); c.translate(bx0+120,0); c.scale(-1,1); person(c,60,by0+bh-72,1.1,'#e57373','push'); c.restore(); }
  else { c.fillStyle='rgba(76,175,80,0.22)'; c.fillRect(bx0,by0,bw,bh); c.strokeStyle='rgba(76,175,80,0.35)'; c.lineWidth=3; for(let i=0;i<12;i++){ c.beginPath(); c.moveTo(bx0+i*56,by0); c.lineTo(bx0+i*56-80,by0+bh); c.stroke(); } }
  c.restore();
  // fit O, A, R and B into the box
  const P=[[0,0],[r.ax,r.ay],[r.rx,r.ry],[r.bx,r.by]], M=Math.max(p.A,p.B,r.R,1e-6);
  let x0=Math.min(...P.map(q=>q[0])), x1=Math.max(...P.map(q=>q[0])), y0=Math.min(...P.map(q=>q[1])), y1=Math.max(...P.map(q=>q[1]));
  const wv=Math.max(x1-x0,0.25*M), hv=Math.max(y1-y0,0.25*M), s=Math.min((bw-130)/wv,(bh-140)/hv), ox=bx0+bw/2-s*(x0+x1)/2, oy=by0+bh/2+s*(y0+y1)/2+(ex.id==='tug'?-40:0);
  const X=v=>ox+v*s, Y=v=>oy-v*s;
  c.save(); rr(c,bx0,by0,bw,bh,14); c.clip();
  const g=nice(70/s); c.strokeStyle=THEME.grid; c.lineWidth=1;
  for(let k=Math.ceil((bx0-ox)/s/g);k*g*s+ox<bx0+bw;k++){ c.beginPath(); c.moveTo(X(k*g),by0); c.lineTo(X(k*g),by0+bh); c.stroke(); }
  for(let k=Math.ceil((oy-by0-bh)/s/g);oy-k*g*s>by0;k++){ c.beginPath(); c.moveTo(bx0,Y(k*g)); c.lineTo(bx0+bw,Y(k*g)); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(bx0,oy); c.lineTo(bx0+bw,oy); c.moveTo(ox,by0); c.lineTo(ox,by0+bh); c.stroke(); c.restore();
  // collinear vectors: draw B a little to the side so it does not hide A
  const col=Math.abs(Math.sin((p.thA-p.thB)*RAD))<0.05, nx=col?-Math.sin(p.thB*RAD)*16:0, ny=col?-Math.cos(p.thB*RAD)*16:0;
  c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(r.bx),Y(r.by)); c.lineTo(X(r.rx),Y(r.ry)); c.stroke(); c.setLineDash([]);
  const k=kk(p); if(k!==1&&kA>0){ let ex2=X(r.ax*k*kA), ey2=Y(r.ay*k*kA); const dx=ex2-X(0), dy=ey2-Y(0), lim=Math.max(Math.abs(dx)/(bw/2-20),Math.abs(dy)/(bh/2-20),1); ex2=X(0)+dx/lim; ey2=Y(0)+dy/lim;
    c.save(); c.setLineDash([8,5]); arrow(c,X(0),Y(0),ex2,ey2,THEME.gold,null,4); c.restore(); label(c,'kA (k = '+fmt(k)+')',clamp(ex2+20,bx0+40,bx0+bw-40),clamp(ey2-18,by0+16,by0+bh-16),THEME.gold,14); }
  arrow(c,X(0),Y(0),X(r.ax*kA),Y(r.ay*kA),THEME.vel,null,6);
  if(kB>0) arrow(c,X(r.ax)+nx,Y(r.ay)+ny,X(r.ax+r.bx*kB)+nx,Y(r.ay+r.by*kB)+ny,THEME.force,null,6);
  if(kR>0) arrow(c,X(0),Y(0),X(r.rx*kR),Y(r.ry*kR),THEME.good,null,7);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(0),Y(0),7,0,7); c.fill();
  label(c,'A',X(r.ax/2)-Math.sin(p.thA*RAD)*22,Y(r.ay/2)-Math.cos(p.thA*RAD)*22,THEME.vel,16);
  label(c,'B',X(r.ax+r.bx/2)+nx*2.2-Math.sin(p.thB*RAD)*12,Y(r.ay+r.by/2)+ny*2.2-Math.cos(p.thB*RAD)*12,THEME.force,16);
  const rs=Math.sin(r.th*RAD), rc=Math.cos(r.th*RAD); label(c,'R = '+fmt(r.R)+u,clamp(X(r.rx*0.6)+rs*34,bx0+80,bx0+bw-80),clamp(Y(r.ry*0.6)+rc*34,by0+16,by0+bh-16),THEME.good,16);
  // the object travels along R
  if(ex.id!=='tug'){ c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ex.ic,X(r.rx*kO),Y(r.ry*kO)); }
  // right panel: compass and the numbers
  c.fillStyle=THEME.panel; rr(c,660,70,282,460,14); c.fill();
  const cx=801, cy=178, cr=72; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,cr,0,7); c.stroke();
  c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle';
  [['N',0,-1],['E',1,0],['S',0,1],['W',-1,0]].forEach(([n,dx,dy])=>c.fillText(n,cx+dx*(cr+14),cy+dy*(cr+14)));
  const ray=(th,len,colr,w)=>{ arrow(c,cx,cy,cx+Math.cos(th*RAD)*len,cy-Math.sin(th*RAD)*len,colr,null,w); };
  if(p.A>0) ray(p.thA,cr*0.55,THEME.vel,3); if(p.B>0) ray(p.thB,cr*0.55,THEME.force,3); if(r.R>1e-9) ray(r.th,cr*(0.4+0.5*kR),THEME.good,5);
  const L=[['A = '+fmt(p.A)+u+' @ '+fmt(p.thA)+'°',THEME.vel],['B = '+fmt(p.B)+u+' @ '+fmt(p.thB)+'°',THEME.force],['Rx = '+fmt(r.rx),THEME.ink],['Ry = '+fmt(r.ry),THEME.ink],['|R| = '+fmt(r.R)+u,THEME.good],['θ = '+fmt(r.th,1)+'°',THEME.good]];
  c.font='800 18px '+CF; c.textAlign='left'; L.forEach(([s2,cl],i)=>{ c.fillStyle=cl; c.fillText(s2,676,292+i*36,252); });
  readout(c,[exName(this,ex),'R = A + B'],16,10);
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){ const u=ex.u;
  const cur={from:true,q:tx('q1',{a:fmt(p.A),ta:fmt(p.thA),b:fmt(p.B),tb:fmt(p.thB),u}),
    steps:[`Rx = ${fmt(p.A)}·cos ${fmt(p.thA)}° + ${fmt(p.B)}·cos ${fmt(p.thB)}° = ${fmt(r.rx)}`,`Ry = ${fmt(p.A)}·sin ${fmt(p.thA)}° + ${fmt(p.B)}·sin ${fmt(p.thB)}° = ${fmt(r.ry)}`,
      `|R| = √(${par(r.rx)}² + ${par(r.ry)}²) = ${fmt(r.R)} ${u}`,`θ = ${fmt(r.th,1)}°`],ans:`|R| = ${fmt(r.R)} ${u}, θ = ${fmt(r.th,1)}°`};
  const [a2,b2,c2]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);
  const q2={q:tx('q2',{a:a2,b:b2}),steps:[`v = √(${a2}² + ${b2}²)`,`= √${a2*a2+b2*b2} = ${c2}`],ans:`${c2} m/s`};
  const f1=pick([500,550,600]), f2=pick([380,420,450]);
  const q3={q:tx('q3',{f1,f2}),steps:[`R = ${f1} − ${f2}`,`= ${f1-f2} N`],ans:tx('a3',{r:f1-f2})};
  const v=pick([10,20,40]), th=pick([30,60]), xe=v*Math.cos(th*RAD), yn=v*Math.sin(th*RAD);
  const q4={q:tx('q4',{v,th}),steps:[`x = ${v} · cos ${th}° = ${fmt(xe,2)} m`,`y = ${v} · sin ${th}° = ${fmt(yn,2)} m`],ans:tx('a4',{x:fmt(xe,2),y:fmt(yn,2)})};
  // types of vectors: compare two vectors in component form, then the unit vector along a (shown instead of the tug-of-war problem for half the seeds)
  const T5=pick([[[2,4],[1,2]],[[3,-6],[-1,2]],[[2,3],[2,3]],[[1,2],[2,1]],[[4,-3],[-4,3]],[[6,8],[3,4]]]), [a5,b5]=T5, cr5=a5[0]*b5[1]-a5[1]*b5[0], m5=Math.hypot(...a5);
  const k5=cr5!==0?'k.non':a5[0]===b5[0]&&a5[1]===b5[1]?'k.equal':a5[0]===-b5[0]&&a5[1]===-b5[1]?'k.neg':'k.col';
  const q5={q:tx('q5',{a:`${a5[0]}i ${a5[1]<0?'−':'+'} ${Math.abs(a5[1])}j`,b:`${b5[0]}i ${b5[1]<0?'−':'+'} ${Math.abs(b5[1])}j`}),
    steps:[`a₁b₂ − a₂b₁ = ${a5[0]} × ${par(b5[1])} − ${par(a5[1])} × ${par(b5[0])} = ${cr5}`,`|a| = √(${a5[0]}² + ${par(a5[1])}²) = ${fmt(m5,3)};  â = a ÷ |a|`],
    ans:tx(k5)+';  â = ('+fmt(a5[0]/m5,3)+', '+fmt(a5[1]/m5,3)+')'};
  return [cur,q2,pick([0,1])?q3:q5,q4];
},
parse(q,nums,setP,x){ const K=x.KW, dirs=[['e',0],['n',90],['w',180],['s',270]];
  const parts=q.split(/[,;:،]/).flatMap(s=>{ let a=[s]; K.split.forEach(w=>{ a=a.flatMap(y=>y.split(' '+w+' ')); }); return a; });
  const keys=[['A','thA'],['B','thB']]; let k=0;
  parts.forEach(part=>{ if(k>1) return; const ms=[...part.matchAll(DEG)], mag=ms.find(m=>!m[2]), ang=ms.find(m=>m[2]); if(!mag) return;
    const [mk,ak]=keys[k++]; setP(mk,Math.abs(+mag[1]));
    let th=null; if(ang) th=+ang[1]; else { if(x.has(part,K.across)) th=90; for(const [d,v] of dirs) if(x.has(part,K[d])){ th=v; break; } if(th!=null&&x.has(part,K.from)) th=th+180; }
    if(th!=null) setP(ak,((Math.round(th)%360)+360)%360); });
  if(x.has(q,K.opp)) setP('thB',(x.p.thA+180)%360); else if(x.has(q,K.perp)) setP('thB',(x.p.thA+90)%360);
  nums.forEach(n=>{ n.kind='used'; }); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","boat crossing a river: 4 m/s across, river current 3 m/s","boat",{"A":4,"thA":90,"B":3,"thB":0}],
  ["en","plane flying north at 500 km/h, wind blowing east at 100 km/h","plane",{"A":500,"thA":90,"B":100,"thB":0}],
  ["en","tug of war: one team pulls 600 N, the other team pulls 450 N the opposite way","tug",{"A":600,"thA":0,"B":450,"thB":180}],
  ["en","drone flies 40 m at 30°, then 30 m at 120°","drone",{"A":40,"thA":30,"B":30,"thB":120}],
  ["es","un bote cruza un río: 4 m/s a través, corriente de 3 m/s","boat",{"A":4,"thA":90,"B":3,"thB":0}],
  ["hi","नाव नदी पार करती है: 4 m/s पार, नदी की धारा 3 m/s","boat",{"A":4,"thA":90,"B":3}],
  ["te","విమానం ఉత్తరానికి 500 km/h, గాలి తూర్పుకు 100 km/h","plane",{"A":500,"thA":90,"B":100,"thB":0}],
  ["ta","கயிறு இழுக்கும் போட்டி: ஒரு அணி 600 N இழுக்கிறது, மற்ற அணி 450 N எதிர்த் திசையில்","tug",{"A":600,"B":450,"thB":180}],
  ["kn","ಡ್ರೋನ್ 40 m 30° ದಿಕ್ಕಿನಲ್ಲಿ, ನಂತರ 30 m 120° ದಿಕ್ಕಿನಲ್ಲಿ","drone",{"A":40,"thA":30,"B":30,"thB":120}]
],
// every string, by language; keys are written without the "vectors." prefix
i18n:{
 en:{
  "p.k":"scalar k (for kA)","gk1":"Scalar multiple: kA with k = {k} keeps the direction of A and scales its length to {m}; each component is multiplied by k: ({x}, {y}).","gk2":"Scalar multiple: k = {k} is negative, so kA points the OPPOSITE way to A, with length |k| × |A| = {m}; components ({x}, {y}).","gk0":"k = 0 gives the zero vector: no length and no direction.","qk":"A = ({x}, {y}). Find kA for k = {k}, its magnitude, and say whether it points the same way as A.","ak1":"same direction","ak2":"opposite direction",
  "name":"Vectors (Addition & Magnitude)",
  "fsub":"Add the parts: Rx = A cos θA + B cos θB, Ry = A sin θA + B sin θB. Angles are measured anticlockwise from east.",
  "idea":"A vector has a size and a direction. To add vectors, put them head to tail: the arrow from the start to the end is the resultant.",
  "p.A":"size of A","p.thA":"direction of A","p.B":"size of B","p.thB":"direction of B",
  "ex.boat":"⛵ Boat crossing a river","ex.plane":"✈️ Plane in the wind","ex.tug":"🪢 Tug-of-war","ex.drone":"🚁 Drone flight",
  "boat.la":"boat","boat.lb":"current","plane.la":"plane","plane.lb":"wind","tug.la":"team 1","tug.lb":"team 2","drone.la":"leg 1","drone.lb":"leg 2",
  "v.a":"A ({la})","v.b":"B ({lb})","v.r":"resultant |R|","v.dir":"direction of R",
  "t1":"Head to tail, add the parts: Rx = {ax} + {bx} = {rx} and Ry = {ay} + {by} = {ry}.",
  "t2":"|R| = √({rx}² + {ry}²) = {r} {u}, pointing {th}° anticlockwise from east.",
  "t3.perp":"A and B are at right angles, so this is Pythagoras: √({a}² + {b}²) = {r}.",
  "t3.opp":"A and B point opposite ways, so their sizes subtract: |{a} − {b}| = {r}.",
  "t3.same":"A and B point the same way, so their sizes simply add: {a} + {b} = {r}.",
  "t3.gen":"The angle between A and B is {d}°, so |R| lies between {lo} and {hi}: here it is {r}.",
  "t4.boat":"Ask: to land straight across, which way should the boat point? (a little upstream, into the current)",
  "t4.plane":"Pilots point the nose a little into the wind so the plane stays on course. Ask: what does a headwind do to the speed?",
  "t4.tug":"Ask: if both teams pull equally hard, what is the resultant, and does the rope move?",
  "t4.drone":"The drone flew {s} m in total, but it ends only {r} m from the start. Ask: why is the displacement shorter than the path?",
  "q1":"On the board: A = {a} {u} at {ta}° and B = {b} {u} at {tb}°. Find the size and direction of R = A + B.",
  "q2":"A boat moves across a river at {a} m/s while the current flows at {b} m/s. What is its speed over the ground?",
  "q3":"In a tug-of-war, Team Red pulls with {f1} N and Team Blue pulls with {f2} N the opposite way. What is the resultant force?",
  "a3":"{r} N towards Team Red",
  "q4":"A drone flies {v} m at {th}° from east (anticlockwise). How far east and how far north does it go?",
  "a4":"{x} m east, {y} m north",
  "t5":"Types of vectors: A is {ka}, B is {kb}; A and B are {kp}.","t6":"Unit vector along A: Â = A ÷ |A| = (cos {t}°, sin {t}°) = ({ux}, {uy}). It keeps the direction and has length 1.","t6z":"A is the zero vector: it has length 0 and no direction, so it has no unit vector.",
  "k.zero":"a zero vector (length 0, no direction)","k.unit":"a unit vector (length 1)","k.gen":"neither zero nor a unit vector",
  "k.equal":"equal vectors (same length, same direction)","k.neg":"negatives of each other (B = −A)","k.col":"collinear (parallel or opposite)",
  "k.non":"not collinear","q5":"a = {a} and b = {b}. Are they equal, collinear or neither? Find the unit vector along a."
 },
 es:{
  "p.k":"escalar k (para kA)","gk1":"Múltiplo escalar: kA con k = {k} conserva la dirección de A y cambia su longitud a {m}; cada componente se multiplica por k: ({x}, {y}).","gk2":"Múltiplo escalar: k = {k} es negativo, así que kA apunta en sentido CONTRARIO a A, con longitud |k| × |A| = {m}; componentes ({x}, {y}).","gk0":"k = 0 da el vector cero: sin longitud ni dirección.","qk":"A = ({x}, {y}). Halla kA para k = {k}, su módulo, y di si apunta en el mismo sentido que A.","ak1":"mismo sentido","ak2":"sentido contrario",
  "name":"Vectores (suma y magnitud)",
  "fsub":"Suma las componentes: Rx = A cos θA + B cos θB, Ry = A sin θA + B sin θB. Los ángulos se miden en sentido antihorario desde el este.",
  "idea":"Un vector tiene tamaño y dirección. Para sumar vectores, colócalos punta con cola: la flecha del inicio al final es la resultante.",
  "p.A":"tamaño de A","p.thA":"dirección de A","p.B":"tamaño de B","p.thB":"dirección de B",
  "ex.boat":"⛵ Bote que cruza un río","ex.plane":"✈️ Avión con viento","ex.tug":"🪢 Tira y afloja","ex.drone":"🚁 Vuelo de un dron",
  "boat.la":"bote","boat.lb":"corriente","plane.la":"avión","plane.lb":"viento","tug.la":"equipo 1","tug.lb":"equipo 2","drone.la":"tramo 1","drone.lb":"tramo 2",
  "v.a":"A ({la})","v.b":"B ({lb})","v.r":"resultante |R|","v.dir":"dirección de R",
  "t1":"Punta con cola, suma las componentes: Rx = {ax} + {bx} = {rx} y Ry = {ay} + {by} = {ry}.",
  "t2":"|R| = √({rx}² + {ry}²) = {r} {u}, a {th}° en sentido antihorario desde el este.",
  "t3.perp":"A y B forman un ángulo recto, así que es Pitágoras: √({a}² + {b}²) = {r}.",
  "t3.opp":"A y B apuntan en sentidos opuestos, así que sus tamaños se restan: |{a} − {b}| = {r}.",
  "t3.same":"A y B apuntan en el mismo sentido, así que sus tamaños se suman: {a} + {b} = {r}.",
  "t3.gen":"El ángulo entre A y B es {d}°, así que |R| está entre {lo} y {hi}: aquí vale {r}.",
  "t4.boat":"Pregunta: para llegar justo enfrente, ¿hacia dónde debe apuntar el bote? (un poco río arriba, contra la corriente)",
  "t4.plane":"Los pilotos apuntan la nariz un poco contra el viento para no salirse del rumbo. Pregunta: ¿qué le hace el viento de frente a la rapidez?",
  "t4.tug":"Pregunta: si los dos equipos jalan con la misma fuerza, ¿cuál es la resultante y se mueve la cuerda?",
  "t4.drone":"El dron voló {s} m en total, pero termina a solo {r} m del inicio. Pregunta: ¿por qué el desplazamiento es más corto que el camino?",
  "q1":"En la pizarra: A = {a} {u} a {ta}° y B = {b} {u} a {tb}°. Halla el tamaño y la dirección de R = A + B.",
  "q2":"Un bote cruza un río a {a} m/s mientras la corriente va a {b} m/s. ¿Cuál es su rapidez respecto a la orilla?",
  "q3":"En un tira y afloja, el equipo Rojo jala con {f1} N y el equipo Azul con {f2} N en sentido contrario. ¿Cuál es la fuerza resultante?",
  "a3":"{r} N hacia el equipo Rojo",
  "q4":"Un dron vuela {v} m a {th}° desde el este (sentido antihorario). ¿Cuánto avanza hacia el este y cuánto hacia el norte?",
  "a4":"{x} m al este, {y} m al norte",
  "t5":"Tipos de vectores: A es {ka}, B es {kb}; A y B son {kp}.","t6":"Vector unitario en la dirección de A: Â = A ÷ |A| = (cos {t}°, sen {t}°) = ({ux}, {uy}). Conserva la dirección y mide 1.","t6z":"A es el vector nulo: mide 0 y no tiene dirección, así que no tiene vector unitario.",
  "k.zero":"un vector nulo (longitud 0, sin dirección)","k.unit":"un vector unitario (longitud 1)","k.gen":"ni nulo ni unitario",
  "k.equal":"vectores iguales (misma longitud y dirección)","k.neg":"opuestos (B = −A)","k.col":"colineales (paralelos u opuestos)",
  "k.non":"no colineales","q5":"a = {a} y b = {b}. ¿Son iguales, colineales o ninguna de las dos? Halla el vector unitario en la dirección de a."
 },
 hi:{
  "p.k":"अदिश k (kA के लिए)","gk1":"अदिश गुणज: k = {k} वाला kA, A की दिशा रखता है और लंबाई {m} कर देता है; हर घटक k से गुणा होता है: ({x}, {y})।","gk2":"अदिश गुणज: k = {k} ऋणात्मक है, अतः kA, A की विपरीत दिशा में है, लंबाई |k| × |A| = {m}; घटक ({x}, {y})।","gk0":"k = 0 से शून्य सदिश मिलता है: न लंबाई, न दिशा।","qk":"A = ({x}, {y})। k = {k} के लिए kA, उसका परिमाण ज्ञात कीजिए, और बताइए कि वह A की दिशा में है या नहीं।","ak1":"समान दिशा","ak2":"विपरीत दिशा",
  "name":"सदिश (योग और परिमाण)",
  "fsub":"घटकों को जोड़ें: Rx = A cos θA + B cos θB, Ry = A sin θA + B sin θB। कोण पूर्व से वामावर्त मापे जाते हैं।",
  "idea":"सदिश का परिमाण और दिशा दोनों होते हैं। सदिशों को जोड़ने के लिए उन्हें सिर से पूँछ मिलाकर रखें: आरंभ से अंत तक का तीर परिणामी है।",
  "p.A":"A का परिमाण","p.thA":"A की दिशा","p.B":"B का परिमाण","p.thB":"B की दिशा",
  "ex.boat":"⛵ नदी पार करती नाव","ex.plane":"✈️ हवा में विमान","ex.tug":"🪢 रस्साकशी","ex.drone":"🚁 ड्रोन की उड़ान",
  "boat.la":"नाव","boat.lb":"धारा","plane.la":"विमान","plane.lb":"हवा","tug.la":"टीम 1","tug.lb":"टीम 2","drone.la":"पहला चरण","drone.lb":"दूसरा चरण",
  "v.a":"A ({la})","v.b":"B ({lb})","v.r":"परिणामी |R|","v.dir":"R की दिशा",
  "t1":"सिर से पूँछ मिलाकर घटक जोड़िए: Rx = {ax} + {bx} = {rx} और Ry = {ay} + {by} = {ry}।",
  "t2":"|R| = √({rx}² + {ry}²) = {r} {u}, पूर्व से वामावर्त {th}° की दिशा में।",
  "t3.perp":"A और B समकोण पर हैं, इसलिए यह पाइथागोरस है: √({a}² + {b}²) = {r}।",
  "t3.opp":"A और B विपरीत दिशाओं में हैं, इसलिए परिमाण घटते हैं: |{a} − {b}| = {r}।",
  "t3.same":"A और B एक ही दिशा में हैं, इसलिए परिमाण सीधे जुड़ते हैं: {a} + {b} = {r}।",
  "t3.gen":"A और B के बीच का कोण {d}° है, इसलिए |R| {lo} और {hi} के बीच है: यहाँ यह {r} है।",
  "t4.boat":"पूछिए: ठीक सामने पहुँचने के लिए नाव को किस ओर मोड़ना चाहिए? (थोड़ा ऊपर की ओर, धारा के विरुद्ध)",
  "t4.plane":"पायलट विमान की नाक थोड़ी हवा की ओर रखते हैं ताकि विमान अपने रास्ते पर रहे। पूछिए: सामने की हवा चाल पर क्या असर डालती है?",
  "t4.tug":"पूछिए: अगर दोनों टीमें बराबर ज़ोर से खींचें, तो परिणामी क्या होगा, और क्या रस्सी हिलेगी?",
  "t4.drone":"ड्रोन ने कुल {s} m उड़ान भरी, पर वह शुरुआत से केवल {r} m दूर है। पूछिए: विस्थापन रास्ते से छोटा क्यों है?",
  "q1":"बोर्ड पर: A = {a} {u}, {ta}° पर और B = {b} {u}, {tb}° पर। R = A + B का परिमाण और दिशा ज्ञात कीजिए।",
  "q2":"एक नाव {a} m/s से नदी पार करती है जबकि धारा {b} m/s से बहती है। किनारे के सापेक्ष इसकी चाल क्या है?",
  "q3":"रस्साकशी में लाल टीम {f1} N से और नीली टीम {f2} N से उल्टी दिशा में खींचती है। परिणामी बल क्या है?",
  "a3":"लाल टीम की ओर {r} N",
  "q4":"एक ड्रोन पूर्व से {th}° (वामावर्त) पर {v} m उड़ता है। वह कितना पूर्व और कितना उत्तर जाता है?",
  "a4":"पूर्व में {x} m, उत्तर में {y} m",
  "t5":"सदिशों के प्रकार: A {ka} है, B {kb} है; A और B {kp} हैं।","t6":"A की दिशा में मात्रक सदिश: Â = A ÷ |A| = (cos {t}°, sin {t}°) = ({ux}, {uy})। दिशा वही रहती है और लंबाई 1 होती है।","t6z":"A शून्य सदिश है: इसकी लंबाई 0 है और कोई दिशा नहीं, इसलिए इसका मात्रक सदिश नहीं होता।",
  "k.zero":"शून्य सदिश (लंबाई 0, कोई दिशा नहीं)","k.unit":"मात्रक सदिश (लंबाई 1)","k.gen":"न शून्य, न मात्रक सदिश",
  "k.equal":"समान सदिश (समान लंबाई, समान दिशा)","k.neg":"एक-दूसरे के ऋणात्मक (B = −A)","k.col":"संरेख (समांतर या विपरीत)",
  "k.non":"संरेख नहीं","q5":"a = {a} और b = {b}। क्या ये समान हैं, संरेख हैं या कोई नहीं? a की दिशा में मात्रक सदिश ज्ञात कीजिए।"
 },
 te:{
  "p.k":"అదిశ k (kA కోసం)","gk1":"అదిశ గుణిజం: k = {k} గల kA, A దిశను నిలుపుకుని పొడవును {m} గా మారుస్తుంది; ప్రతి అంశం k తో గుణించబడుతుంది: ({x}, {y}).","gk2":"అదిశ గుణిజం: k = {k} రుణాత్మకం, కాబట్టి kA, A కి వ్యతిరేక దిశలో ఉంటుంది, పొడవు |k| × |A| = {m}; అంశాలు ({x}, {y}).","gk0":"k = 0 శూన్య సదిశను ఇస్తుంది: పొడవు లేదు, దిశ లేదు.","qk":"A = ({x}, {y}). k = {k} కి kA, దాని పరిమాణం కనుగొని, అది A దిశలోనే ఉందా చెప్పండి.","ak1":"అదే దిశ","ak2":"వ్యతిరేక దిశ",
  "name":"సదిశలు (కూడిక, పరిమాణం)",
  "fsub":"అంశాలను కలపండి: Rx = A cos θA + B cos θB, Ry = A sin θA + B sin θB. కోణాలను తూర్పు నుండి అపసవ్య దిశలో కొలుస్తాం.",
  "idea":"సదిశకు పరిమాణం, దిశ రెండూ ఉంటాయి. సదిశలను కలపడానికి వాటిని తల-తోక పద్ధతిలో ఉంచండి: మొదటి నుండి చివరి వరకు ఉన్న బాణమే ఫలిత సదిశ.",
  "p.A":"A పరిమాణం","p.thA":"A దిశ","p.B":"B పరిమాణం","p.thB":"B దిశ",
  "ex.boat":"⛵ నది దాటే పడవ","ex.plane":"✈️ గాలిలో విమానం","ex.tug":"🪢 తాడు లాగుడు పోటీ","ex.drone":"🚁 డ్రోన్ ప్రయాణం",
  "boat.la":"పడవ","boat.lb":"ప్రవాహం","plane.la":"విమానం","plane.lb":"గాలి","tug.la":"జట్టు 1","tug.lb":"జట్టు 2","drone.la":"మొదటి దశ","drone.lb":"రెండో దశ",
  "v.a":"A ({la})","v.b":"B ({lb})","v.r":"ఫలిత |R|","v.dir":"R దిశ",
  "t1":"తల-తోక పద్ధతిలో అంశాలను కలపండి: Rx = {ax} + {bx} = {rx}, Ry = {ay} + {by} = {ry}.",
  "t2":"|R| = √({rx}² + {ry}²) = {r} {u}, తూర్పు నుండి అపసవ్య దిశలో {th}°.",
  "t3.perp":"A, B లంబంగా ఉన్నాయి, కాబట్టి ఇది పైథాగరస్: √({a}² + {b}²) = {r}.",
  "t3.opp":"A, B వ్యతిరేక దిశల్లో ఉన్నాయి, కాబట్టి పరిమాణాలు తీసివేయబడతాయి: |{a} − {b}| = {r}.",
  "t3.same":"A, B ఒకే దిశలో ఉన్నాయి, కాబట్టి పరిమాణాలు నేరుగా కలుస్తాయి: {a} + {b} = {r}.",
  "t3.gen":"A, B మధ్య కోణం {d}°, కాబట్టి |R| విలువ {lo}, {hi} మధ్య ఉంటుంది: ఇక్కడ {r}.",
  "t4.boat":"అడగండి: సరిగ్గా ఎదురుగా చేరాలంటే పడవను ఏ వైపుకు తిప్పాలి? (కొంచెం ఎగువకు, ప్రవాహానికి ఎదురుగా)",
  "t4.plane":"విమానం దారి తప్పకుండా పైలట్లు ముక్కును కొంచెం గాలి వైపు తిప్పుతారు. అడగండి: ఎదురుగాలి వేగాన్ని ఏం చేస్తుంది?",
  "t4.tug":"అడగండి: రెండు జట్లూ సమానంగా లాగితే ఫలిత బలం ఎంత, తాడు కదులుతుందా?",
  "t4.drone":"డ్రోన్ మొత్తం {s} m ప్రయాణించింది, కానీ మొదలైన చోటు నుండి {r} m దూరంలోనే ఉంది. అడగండి: స్థానభ్రంశం దారి కంటే ఎందుకు చిన్నది?",
  "q1":"బోర్డుపై: A = {a} {u}, {ta}° వద్ద; B = {b} {u}, {tb}° వద్ద. R = A + B పరిమాణం, దిశ కనుగొనండి.",
  "q2":"ఒక పడవ {a} m/s తో నదిని దాటుతుంది, ప్రవాహం {b} m/s తో పారుతుంది. ఒడ్డు పరంగా దాని వేగం ఎంత?",
  "q3":"తాడు లాగుడు పోటీలో ఎరుపు జట్టు {f1} N తో, నీలం జట్టు {f2} N తో వ్యతిరేక దిశలో లాగుతాయి. ఫలిత బలం ఎంత?",
  "a3":"ఎరుపు జట్టు వైపు {r} N",
  "q4":"ఒక డ్రోన్ తూర్పు నుండి {th}° (అపసవ్య దిశ) వద్ద {v} m ఎగురుతుంది. అది తూర్పుకు ఎంత, ఉత్తరానికి ఎంత వెళ్తుంది?",
  "a4":"తూర్పుకు {x} m, ఉత్తరానికి {y} m",
  "t5":"సదిశల రకాలు: A {ka}, B {kb}; A, B లు {kp}.","t6":"A దిశలో ఏకాంక సదిశ: Â = A ÷ |A| = (cos {t}°, sin {t}°) = ({ux}, {uy}). దిశ అదే, పొడవు 1.","t6z":"A శూన్య సదిశ: పొడవు 0, దిశ లేదు, కాబట్టి దానికి ఏకాంక సదిశ లేదు.",
  "k.zero":"శూన్య సదిశ (పొడవు 0, దిశ లేదు)","k.unit":"ఏకాంక సదిశ (పొడవు 1)","k.gen":"శూన్యమూ కాదు, ఏకాంకమూ కాదు",
  "k.equal":"సమాన సదిశలు (ఒకే పొడవు, ఒకే దిశ)","k.neg":"ఒకదానికొకటి ఋణాత్మకాలు (B = −A)","k.col":"సరేఖీయాలు (సమాంతరం లేదా వ్యతిరేకం)",
  "k.non":"సరేఖీయాలు కావు","q5":"a = {a}, b = {b}. ఇవి సమానాలా, సరేఖీయాలా, ఏదీ కాదా? a దిశలో ఏకాంక సదిశ కనుగొనండి."
 },
 ta:{
  "p.k":"திசையிலி k (kA க்கு)","gk1":"திசையிலிப் பெருக்கம்: k = {k} உள்ள kA, A இன் திசையைக் காத்து நீளத்தை {m} ஆக்குகிறது; ஒவ்வொரு கூறும் k ஆல் பெருக்கப்படுகிறது: ({x}, {y}).","gk2":"திசையிலிப் பெருக்கம்: k = {k} எதிர்மறை; எனவே kA, A க்கு எதிர்த் திசையில், நீளம் |k| × |A| = {m}; கூறுகள் ({x}, {y}).","gk0":"k = 0 சுழி வெக்டரைத் தருகிறது: நீளமும் இல்லை, திசையும் இல்லை.","qk":"A = ({x}, {y}). k = {k} க்கு kA, அதன் அளவு காண்க; அது A இன் திசையிலா எனக் கூறுக.","ak1":"அதே திசை","ak2":"எதிர்த் திசை",
  "name":"திசையன்கள் (கூட்டல், எண்ணளவு)",
  "fsub":"கூறுகளைக் கூட்டுங்கள்: Rx = A cos θA + B cos θB, Ry = A sin θA + B sin θB. கோணங்கள் கிழக்கிலிருந்து இடஞ்சுழியாக அளக்கப்படுகின்றன.",
  "idea":"திசையனுக்கு எண்ணளவும் திசையும் உண்டு. திசையன்களைக் கூட்ட, அவற்றைத் தலை-வால் முறையில் வையுங்கள்: தொடக்கத்திலிருந்து முடிவு வரை உள்ள அம்பே விளைவுத் திசையன்.",
  "p.A":"A இன் எண்ணளவு","p.thA":"A இன் திசை","p.B":"B இன் எண்ணளவு","p.thB":"B இன் திசை",
  "ex.boat":"⛵ ஆற்றைக் கடக்கும் படகு","ex.plane":"✈️ காற்றில் விமானம்","ex.tug":"🪢 கயிறு இழுக்கும் போட்டி","ex.drone":"🚁 ட்ரோன் பயணம்",
  "boat.la":"படகு","boat.lb":"நீரோட்டம்","plane.la":"விமானம்","plane.lb":"காற்று","tug.la":"அணி 1","tug.lb":"அணி 2","drone.la":"முதல் பகுதி","drone.lb":"இரண்டாம் பகுதி",
  "v.a":"A ({la})","v.b":"B ({lb})","v.r":"விளைவு |R|","v.dir":"R இன் திசை",
  "t1":"தலை-வால் முறையில் கூறுகளைக் கூட்டுங்கள்: Rx = {ax} + {bx} = {rx}, Ry = {ay} + {by} = {ry}.",
  "t2":"|R| = √({rx}² + {ry}²) = {r} {u}, கிழக்கிலிருந்து இடஞ்சுழியாக {th}°.",
  "t3.perp":"A உம் B உம் செங்கோணத்தில் உள்ளன, எனவே இது பித்தாகரஸ்: √({a}² + {b}²) = {r}.",
  "t3.opp":"A உம் B உம் எதிர்த் திசைகளில் உள்ளன, எனவே எண்ணளவுகள் கழிகின்றன: |{a} − {b}| = {r}.",
  "t3.same":"A உம் B உம் ஒரே திசையில் உள்ளன, எனவே எண்ணளவுகள் நேரடியாகக் கூடுகின்றன: {a} + {b} = {r}.",
  "t3.gen":"A க்கும் B க்கும் இடையிலான கோணம் {d}°, எனவே |R| ஆனது {lo} க்கும் {hi} க்கும் இடையே இருக்கும்: இங்கு {r}.",
  "t4.boat":"கேளுங்கள்: நேர் எதிர்க் கரையை அடைய படகை எந்தப் பக்கம் திருப்ப வேண்டும்? (சற்று மேல்நோக்கி, நீரோட்டத்துக்கு எதிராக)",
  "t4.plane":"விமானம் பாதையில் இருக்க விமானிகள் முனையைச் சற்றுக் காற்றை நோக்கித் திருப்புகிறார்கள். கேளுங்கள்: எதிர்க்காற்று வேகத்தை என்ன செய்யும்?",
  "t4.tug":"கேளுங்கள்: இரண்டு அணிகளும் சமமாக இழுத்தால் விளைவு விசை என்ன, கயிறு நகருமா?",
  "t4.drone":"ட்ரோன் மொத்தம் {s} m பறந்தது, ஆனால் தொடக்கத்திலிருந்து {r} m தொலைவில் மட்டுமே உள்ளது. கேளுங்கள்: இடப்பெயர்ச்சி பாதையை விட ஏன் குறைவு?",
  "q1":"பலகையில்: A = {a} {u}, {ta}° இல்; B = {b} {u}, {tb}° இல். R = A + B இன் எண்ணளவையும் திசையையும் காண்க.",
  "q2":"ஒரு படகு {a} m/s வேகத்தில் ஆற்றைக் கடக்கிறது; நீரோட்டம் {b} m/s. கரையைப் பொறுத்து அதன் வேகம் என்ன?",
  "q3":"கயிறு இழுக்கும் போட்டியில் சிவப்பு அணி {f1} N விசையுடனும் நீல அணி {f2} N விசையுடனும் எதிர்த் திசையில் இழுக்கின்றன. விளைவு விசை என்ன?",
  "a3":"சிவப்பு அணியை நோக்கி {r} N",
  "q4":"ஒரு ட்ரோன் கிழக்கிலிருந்து {th}° (இடஞ்சுழி) திசையில் {v} m பறக்கிறது. அது கிழக்கே எவ்வளவு, வடக்கே எவ்வளவு செல்கிறது?",
  "a4":"கிழக்கே {x} m, வடக்கே {y} m",
  "t5":"வெக்டர் வகைகள்: A {ka}, B {kb}; A, B {kp}.","t6":"A திசையில் அலகு வெக்டர்: Â = A ÷ |A| = (cos {t}°, sin {t}°) = ({ux}, {uy}). திசை அதேதான், நீளம் 1.","t6z":"A பூஜ்ய வெக்டர்: நீளம் 0, திசை இல்லை; எனவே அதற்கு அலகு வெக்டர் இல்லை.",
  "k.zero":"பூஜ்ய வெக்டர் (நீளம் 0, திசை இல்லை)","k.unit":"அலகு வெக்டர் (நீளம் 1)","k.gen":"பூஜ்யமும் அல்ல, அலகும் அல்ல",
  "k.equal":"சம வெக்டர்கள் (ஒரே நீளம், ஒரே திசை)","k.neg":"ஒன்றுக்கொன்று எதிர் (B = −A)","k.col":"ஒரே கோட்டு வெக்டர்கள் (இணை அல்லது எதிர்)",
  "k.non":"ஒரே கோட்டில் இல்லை","q5":"a = {a}, b = {b}. இவை சமமானவையா, ஒரே கோட்டிலா, இரண்டுமில்லையா? a திசையில் அலகு வெக்டரைக் காண்க."
 },
 kn:{
  "p.k":"ಅದಿಶ k (kA ಗಾಗಿ)","gk1":"ಅದಿಶ ಗುಣಕ: k = {k} ಇರುವ kA, A ಯ ದಿಕ್ಕನ್ನು ಉಳಿಸಿ ಉದ್ದವನ್ನು {m} ಮಾಡುತ್ತದೆ; ಪ್ರತಿ ಘಟಕ k ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ: ({x}, {y}).","gk2":"ಅದಿಶ ಗುಣಕ: k = {k} ಋಣಾತ್ಮಕ, ಆದ್ದರಿಂದ kA, A ಗೆ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿದೆ, ಉದ್ದ |k| × |A| = {m}; ಘಟಕಗಳು ({x}, {y}).","gk0":"k = 0 ಶೂನ್ಯ ಸದಿಶ ಕೊಡುತ್ತದೆ: ಉದ್ದವೂ ಇಲ್ಲ, ದಿಕ್ಕೂ ಇಲ್ಲ.","qk":"A = ({x}, {y}). k = {k} ಗೆ kA, ಅದರ ಪರಿಮಾಣ ಕಂಡುಹಿಡಿದು, ಅದು A ಯ ದಿಕ್ಕಿನಲ್ಲಿದೆಯೇ ಎಂದು ಹೇಳಿ.","ak1":"ಅದೇ ದಿಕ್ಕು","ak2":"ವಿರುದ್ಧ ದಿಕ್ಕು",
  "name":"ಸದಿಶಗಳು (ಸಂಕಲನ, ಪರಿಮಾಣ)",
  "fsub":"ಘಟಕಗಳನ್ನು ಕೂಡಿಸಿ: Rx = A cos θA + B cos θB, Ry = A sin θA + B sin θB. ಕೋನಗಳನ್ನು ಪೂರ್ವದಿಂದ ಅಪ್ರದಕ್ಷಿಣವಾಗಿ ಅಳೆಯಲಾಗುತ್ತದೆ.",
  "idea":"ಸದಿಶಕ್ಕೆ ಪರಿಮಾಣ ಮತ್ತು ದಿಕ್ಕು ಎರಡೂ ಇರುತ್ತವೆ. ಸದಿಶಗಳನ್ನು ಕೂಡಿಸಲು ಅವನ್ನು ತಲೆ-ಬಾಲ ಕ್ರಮದಲ್ಲಿ ಇಡಿ: ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗಿನ ಬಾಣವೇ ಫಲಿತ ಸದಿಶ.",
  "p.A":"A ಯ ಪರಿಮಾಣ","p.thA":"A ಯ ದಿಕ್ಕು","p.B":"B ಯ ಪರಿಮಾಣ","p.thB":"B ಯ ದಿಕ್ಕು",
  "ex.boat":"⛵ ನದಿ ದಾಟುವ ದೋಣಿ","ex.plane":"✈️ ಗಾಳಿಯಲ್ಲಿ ವಿಮಾನ","ex.tug":"🪢 ಹಗ್ಗಜಗ್ಗಾಟ","ex.drone":"🚁 ಡ್ರೋನ್ ಹಾರಾಟ",
  "boat.la":"ದೋಣಿ","boat.lb":"ಪ್ರವಾಹ","plane.la":"ವಿಮಾನ","plane.lb":"ಗಾಳಿ","tug.la":"ತಂಡ 1","tug.lb":"ತಂಡ 2","drone.la":"ಮೊದಲ ಹಂತ","drone.lb":"ಎರಡನೇ ಹಂತ",
  "v.a":"A ({la})","v.b":"B ({lb})","v.r":"ಫಲಿತ |R|","v.dir":"R ನ ದಿಕ್ಕು",
  "t1":"ತಲೆ-ಬಾಲ ಕ್ರಮದಲ್ಲಿ ಘಟಕಗಳನ್ನು ಕೂಡಿಸಿ: Rx = {ax} + {bx} = {rx}, Ry = {ay} + {by} = {ry}.",
  "t2":"|R| = √({rx}² + {ry}²) = {r} {u}, ಪೂರ್ವದಿಂದ ಅಪ್ರದಕ್ಷಿಣವಾಗಿ {th}°.",
  "t3.perp":"A ಮತ್ತು B ಲಂಬಕೋನದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಇದು ಪೈಥಾಗರಸ್: √({a}² + {b}²) = {r}.",
  "t3.opp":"A ಮತ್ತು B ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಪರಿಮಾಣಗಳು ಕಳೆಯಲ್ಪಡುತ್ತವೆ: |{a} − {b}| = {r}.",
  "t3.same":"A ಮತ್ತು B ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಪರಿಮಾಣಗಳು ನೇರವಾಗಿ ಕೂಡುತ್ತವೆ: {a} + {b} = {r}.",
  "t3.gen":"A ಮತ್ತು B ನಡುವಿನ ಕೋನ {d}°, ಆದ್ದರಿಂದ |R| ಮೌಲ್ಯ {lo} ಮತ್ತು {hi} ನಡುವೆ ಇರುತ್ತದೆ: ಇಲ್ಲಿ {r}.",
  "t4.boat":"ಕೇಳಿ: ನೇರ ಎದುರಿನ ದಡ ತಲುಪಲು ದೋಣಿಯನ್ನು ಯಾವ ಕಡೆ ತಿರುಗಿಸಬೇಕು? (ಸ್ವಲ್ಪ ಮೇಲ್ಮುಖವಾಗಿ, ಪ್ರವಾಹಕ್ಕೆ ಎದುರಾಗಿ)",
  "t4.plane":"ವಿಮಾನ ದಾರಿ ತಪ್ಪದಂತೆ ಪೈಲಟ್‌ಗಳು ಮೂತಿಯನ್ನು ಸ್ವಲ್ಪ ಗಾಳಿಯ ಕಡೆಗೆ ತಿರುಗಿಸುತ್ತಾರೆ. ಕೇಳಿ: ಎದುರುಗಾಳಿ ವೇಗವನ್ನು ಏನು ಮಾಡುತ್ತದೆ?",
  "t4.tug":"ಕೇಳಿ: ಎರಡೂ ತಂಡಗಳು ಸಮಾನವಾಗಿ ಎಳೆದರೆ ಫಲಿತ ಬಲ ಎಷ್ಟು, ಹಗ್ಗ ಚಲಿಸುತ್ತದೆಯೇ?",
  "t4.drone":"ಡ್ರೋನ್ ಒಟ್ಟು {s} m ಹಾರಿತು, ಆದರೆ ಆರಂಭದಿಂದ ಕೇವಲ {r} m ದೂರದಲ್ಲಿದೆ. ಕೇಳಿ: ಸ್ಥಾನಪಲ್ಲಟ ದಾರಿಗಿಂತ ಏಕೆ ಚಿಕ್ಕದು?",
  "q1":"ಫಲಕದಲ್ಲಿ: A = {a} {u}, {ta}° ನಲ್ಲಿ; B = {b} {u}, {tb}° ನಲ್ಲಿ. R = A + B ಯ ಪರಿಮಾಣ ಮತ್ತು ದಿಕ್ಕು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ದೋಣಿ {a} m/s ವೇಗದಲ್ಲಿ ನದಿ ದಾಟುತ್ತದೆ; ಪ್ರವಾಹ {b} m/s. ದಡಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಅದರ ವೇಗ ಎಷ್ಟು?",
  "q3":"ಹಗ್ಗಜಗ್ಗಾಟದಲ್ಲಿ ಕೆಂಪು ತಂಡ {f1} N ಬಲದಿಂದ, ನೀಲಿ ತಂಡ {f2} N ಬಲದಿಂದ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಎಳೆಯುತ್ತವೆ. ಫಲಿತ ಬಲ ಎಷ್ಟು?",
  "a3":"ಕೆಂಪು ತಂಡದ ಕಡೆಗೆ {r} N",
  "q4":"ಒಂದು ಡ್ರೋನ್ ಪೂರ್ವದಿಂದ {th}° (ಅಪ್ರದಕ್ಷಿಣ) ದಿಕ್ಕಿನಲ್ಲಿ {v} m ಹಾರುತ್ತದೆ. ಅದು ಪೂರ್ವಕ್ಕೆ ಎಷ್ಟು, ಉತ್ತರಕ್ಕೆ ಎಷ್ಟು ಹೋಗುತ್ತದೆ?",
  "a4":"ಪೂರ್ವಕ್ಕೆ {x} m, ಉತ್ತರಕ್ಕೆ {y} m",
  "t5":"ಸದಿಶಗಳ ವಿಧಗಳು: A {ka}, B {kb}; A ಮತ್ತು B {kp}.","t6":"A ದಿಕ್ಕಿನ ಏಕಮಾನ ಸದಿಶ: Â = A ÷ |A| = (cos {t}°, sin {t}°) = ({ux}, {uy}). ದಿಕ್ಕು ಅದೇ, ಉದ್ದ 1.","t6z":"A ಶೂನ್ಯ ಸದಿಶ: ಉದ್ದ 0, ದಿಕ್ಕಿಲ್ಲ; ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಏಕಮಾನ ಸದಿಶವಿಲ್ಲ.",
  "k.zero":"ಶೂನ್ಯ ಸದಿಶ (ಉದ್ದ 0, ದಿಕ್ಕಿಲ್ಲ)","k.unit":"ಏಕಮಾನ ಸದಿಶ (ಉದ್ದ 1)","k.gen":"ಶೂನ್ಯವೂ ಅಲ್ಲ, ಏಕಮಾನವೂ ಅಲ್ಲ",
  "k.equal":"ಸಮ ಸದಿಶಗಳು (ಒಂದೇ ಉದ್ದ, ಒಂದೇ ದಿಕ್ಕು)","k.neg":"ಪರಸ್ಪರ ಋಣ (B = −A)","k.col":"ಏಕರೇಖೀಯ (ಸಮಾಂತರ ಅಥವಾ ವಿರುದ್ಧ)",
  "k.non":"ಏಕರೇಖೀಯವಲ್ಲ","q5":"a = {a}, b = {b}. ಇವು ಸಮವೇ, ಏಕರೇಖೀಯವೇ, ಯಾವುದೂ ಅಲ್ಲವೇ? a ದಿಕ್ಕಿನ ಏಕಮಾನ ಸದಿಶ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["vector","resultant","head to tail","head-to-tail","magnitude and direction","north"," east","south"," west"],
    ex:{boat:["boat","river","crossing","ferry"],plane:["plane","aeroplane","airplane","pilot","wind"],tug:["tug","rope","team pulls","pulls"],drone:["drone"]},
    param:{A:["boat","plane"],B:["current","wind"]},
    vb:["vector","resultant","head to tail","head-to-tail","river current","crosswind","wind blow","tug of war","tug-of-war","drone"],
    n:["north"],e:[" east"],s:["south"],w:[" west"],across:["across","straight over"],from:["from the","coming from"],opp:["opposite","against","other way"],perp:["perpendicular","right angle"],split:["and","then"]},
  es:{law:["vector","resultante","punta con cola","magnitud y dirección","norte","al este","al oeste","al sur"],
    ex:{boat:["bote","barca","lancha","cruza un río","río"],plane:["avión","piloto","viento"],tug:["tira y afloja","cuerda","jala"],drone:["dron"]},
    vb:["vector","resultante","punta con cola","corriente del río","corriente de","viento cruzado","tira y afloja","dron"],
    n:["norte"],e:["al este","hacia el este","rumbo al este"],s:["al sur","hacia el sur"],w:["oeste"],across:["a través","de orilla a orilla"],from:["desde el","viene del","del oeste","del este","del norte","del sur"],opp:["opuest","contrari","en contra"],perp:["perpendicular","ángulo recto"],split:["y","luego"]},
  hi:{law:["सदिश","परिणामी","उत्तर दिशा","पूर्व दिशा"],
    ex:{boat:["नाव","नदी","धारा"],plane:["विमान","हवाई जहाज़","पायलट","हवा"],tug:["रस्साकशी","रस्सी"],drone:["ड्रोन"]},
    vb:["सदिश","परिणामी","नदी की धारा","रस्साकशी","ड्रोन"],
    n:["उत्तर"],e:["पूर्व"],s:["दक्षिण"],w:["पश्चिम"],across:["पार"],from:["की ओर से","तरफ़ से"],opp:["विपरीत","उल्टी","उलटी"],perp:["लंबवत","समकोण"],split:["और","फिर"]},
  te:{law:["సదిశ","ఫలిత సదిశ","ఉత్తర దిశ","తూర్పు దిశ"],
    ex:{boat:["పడవ","నది","ప్రవాహ"],plane:["విమాన","పైలట్","గాలి"],tug:["తాడు లాగుడు","తాడు"],drone:["డ్రోన్"]},
    vb:["సదిశ","ఫలిత సదిశ","నది ప్రవాహ","తాడు లాగుడు","డ్రోన్"],
    n:["ఉత్తర"],e:["తూర్పు"],s:["దక్షిణ"],w:["పడమర","పశ్చిమ"],across:["అడ్డంగా"],from:["వైపు నుండి"],opp:["వ్యతిరేక"],perp:["లంబంగా","లంబకోణ"],split:["మరియు","తర్వాత"]},
  ta:{law:["திசையன்","விளைவுத் திசையன்","வடக்கு","கிழக்கு"],
    ex:{boat:["படகு","ஆற்ற","நீரோட்ட"],plane:["விமான","விமானி","காற்று"],tug:["கயிறு இழு","இழுபறி","கயிறு"],drone:["ட்ரோன்"]},
    vb:["திசையன்","விளைவுத் திசையன்","நீரோட்ட","கயிறு இழு","இழுபறி","ட்ரோன்"],
    n:["வடக்கு"],e:["கிழக்கு"],s:["தெற்கு"],w:["மேற்கு"],across:["குறுக்கே"],from:["திசையிலிருந்து"],opp:["எதிர்"],perp:["செங்குத்து","செங்கோண"],split:["மற்றும்","பிறகு"]},
  kn:{law:["ಸದಿಶ","ಫಲಿತ ಸದಿಶ","ಉತ್ತರ ದಿಕ್ಕು","ಪೂರ್ವ ದಿಕ್ಕು"],
    ex:{boat:["ದೋಣಿ","ನದಿ","ಪ್ರವಾಹ"],plane:["ವಿಮಾನ","ಪೈಲಟ್","ಗಾಳಿ"],tug:["ಹಗ್ಗಜಗ್ಗಾಟ","ಹಗ್ಗ"],drone:["ಡ್ರೋನ್"]},
    vb:["ಸದಿಶ","ಫಲಿತ ಸದಿಶ","ನದಿಯ ಪ್ರವಾಹ","ಹಗ್ಗಜಗ್ಗಾಟ","ಡ್ರೋನ್"],
    n:["ಉತ್ತರ"],e:["ಪೂರ್ವ"],s:["ದಕ್ಷಿಣ"],w:["ಪಶ್ಚಿಮ"],across:["ಅಡ್ಡಲಾಗಿ"],from:["ಕಡೆಯಿಂದ"],opp:["ವಿರುದ್ಧ"],perp:["ಲಂಬ"],split:["ಮತ್ತು","ನಂತರ"]}
}
});
})(window.TB);
