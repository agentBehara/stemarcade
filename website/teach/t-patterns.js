// Patterns & Sequences (odd, triangular, square, cube numbers, powers of 2, Virahanka–Fibonacci, Sierpinski, Koch, Tower of Hanoi) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='patterns', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// sequence: odd, triangular, square, cube, powers of 2, Virahanka, Sierpinski, Koch, Hanoi (any unknown value → the first)
const P=['1, 3, 5, 7, …','1, 3, 6, 10, …','1, 4, 9, 16, …','1, 8, 27, 64, …','1, 2, 4, 8, …','1, 2, 3, 5, 8, …','△ 1, 3, 9, 27, …','❄ 3, 12, 48, …','🗼 1, 3, 7, 15, …'], mOf=p=>Math.max(0,P.indexOf(p.m));
const KEY=['odd','tri','sq','cube','pow','fib','sier','koch','hanoi'];
const SUB='₀₁₂₃₄₅₆₇₈₉', SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sb=n=>String(n).replace(/\d/g,d=>SUB[d]), sp=n=>String(n).replace(/\d/g,d=>SUP[d]);
const REC=['aₙ = aₙ₋₁ + 2','Tₙ = Tₙ₋₁ + n','Sₙ = Sₙ₋₁ + (2n − 1)','Cₙ = Cₙ₋₁ + 3n² − 3n + 1','Lₙ = 2 × Lₙ₋₁','Vₙ = Vₙ₋₁ + Vₙ₋₂','Nₙ = 3 × Nₙ₋₁','Sₙ = 4 × Sₙ₋₁','Mₙ = 2 × Mₙ₋₁ + 1'];
const EXP=['aₙ = 2n − 1','Tₙ = n(n + 1) ÷ 2','Sₙ = n²','Cₙ = n³','Lₙ = 2ⁿ','Vₙ ≈ 1.618 × Vₙ₋₁','Nₙ = 3ⁿ','Sₙ = 3 × 4ⁿ','Mₙ = 2ⁿ − 1'];
const LET=['a','T','S','C','L','V','N','S','M'];
function term(m,n){ if(m===0) return 2*n-1; if(m===1) return n*(n+1)/2; if(m===2) return n*n; if(m===3) return n*n*n; if(m===4) return 2**n;
  if(m===5){ let a=1,b=2; if(n<=1) return 1; for(let i=2;i<n;i++){ const c=a+b; a=b; b=c; } return b; }
  if(m===6) return 3**n; if(m===7) return 3*4**n; return 2**n-1; }
function work(m,n){ const v=term(m,n), L=LET[m]+sb(n)+' = ';
  if(m===0) return L+'2 × '+n+' − 1 = '+v+';  1 + 3 + … + '+v+' = '+n+'² = '+n*n;
  if(m===1) return L+n+' × '+(n+1)+' ÷ 2 = '+fmt(v);
  if(m===2) return L+n+' × '+n+' = '+fmt(v);
  if(m===3) return L+n+' × '+n+' × '+n+' = '+fmt(v);
  if(m===4) return L+'2'+sp(n)+' = '+fmt(v);
  const list=[]; for(let i=1;i<=n;i++) list.push(fmt(term(m,i)));
  return (list.length>7?list.slice(0,3).concat(['…'],list.slice(-3)):list).join(', ');
}
function rhythms(n,cap){ const out=[]; const go=(left,cur)=>{ if(out.length>=cap) return; if(!left){ out.push(cur.slice()); return; } cur.push(1); go(left-1,cur); cur.pop(); if(left>=2){ cur.push(2); go(left-2,cur); cur.pop(); } }; go(n,[]); return out; }
TB.topic({
id:ID, subj:'math', ord:122, short:"1, 3, 6, 10, …",
hint:[],
route:[{kw:'patw',s:8}],
formula:'next term = rule(previous terms)',
params:{ n:{l:'p.n',u:'',min:1,max:10,step:1}, m:{l:'p.m',choice:P} },
examples:[
  {id:'garden',set:{n:5,m:P[0]},ic:'🌱'},
  {id:'bowling',set:{n:4,m:P[1]},ic:'🎳'},
  {id:'chess',set:{n:8,m:P[2]},ic:'♟️'},
  {id:'sugar',set:{n:3,m:P[3]},ic:'🧊'},
  {id:'paper',set:{n:5,m:P[4]},ic:'📄'},
  {id:'stairs',set:{n:5,m:P[5]},ic:'🪜'},
  {id:'rangoli',set:{n:3,m:P[6]},ic:'🪔'},
  {id:'hanoi',set:{n:4,m:P[8]},ic:'🗼'}
],
calc(p){ const m=mOf(p), n=Math.round(p.n), v=term(m,n), seq=[]; for(let i=1;i<=Math.min(n,5);i++) seq.push(fmt(term(m,i)));
  if(n>5){ seq.length=4; seq.push('…',fmt(v)); }
  return {m,key:KEY[m],n,v,next:term(m,n+1),prev:n>1?term(m,n-1):null,seq:seq.join(', '),rec:REC[m],exp:EXP[m],sq:n*n,
    pc:100*Math.pow(0.75,n)}; },
vals(p,r,ex){ const rows=[[tx('v.seq'),tx('m'+r.m)],['n',String(r.n)],[tx('v.term'),fmt(r.v)],[tx('v.next'),fmt(r.next)],[tx('v.rec'),r.rec],[tx('v.exp'),r.exp]];
  if(r.m===0) rows.push([tx('v.sum'),fmt(r.sq)]); if(r.m===6) rows.push([tx('v.area'),fmt(r.pc,1)+' %']); return rows; },
simple(p,r,ex){ const out=[], m=r.m, n=r.n, v=fmt(r.v), own=['garden','bowling','chess','sugar','paper','stairs','rangoli',null,'hanoi'][m]===ex.id;
  const st=own?{garden:`A square flower bed gets a new L-shaped row of path tiles each time. How many tiles in row ${n}?`,bowling:`Bowling pins stand in a triangle: 1 pin, then 2, then 3… How many pins with ${n} ${n===1?'row':'rows'}?`,chess:`A square board with ${n} rows of ${n} squares. How many squares?`,sugar:`Sugar cubes stacked into a big cube, ${n} on each edge. How many cubes?`,paper:`Fold a sheet of paper in half ${n} ${n===1?'time':'times'}. How many layers?`,stairs:`Climb ${n} ${n===1?'stair':'stairs'}, taking 1 or 2 at a time. How many different ways?`,rangoli:`A rangoli triangle: at each stage every coloured triangle is split into 4 and the middle one is left empty. Stage ${n}?`,hanoi:`Tower of Hanoi: move ${n} ${n===1?'disk':'disks'} to another peg, one at a time, never a big disk on a small one. Fewest moves?`}[ex.id]:`The board now shows "${tx('m'+m)}". Find term ${n} (number ${n} in the list).`;
  out.push(st);
  out.push(`A <b>pattern</b> follows a rule. The list starts: ${r.seq}.`);
  const W=[
    [`Odd numbers go up by 2. Term ${n} = 2 × ${n} − 1 = <b>${v}</b>.`,`Add them all: 1 + 3 + … + ${v} = ${n} × ${n} = ${fmt(r.sq)}. The L-shaped rows always fill a square!`],
    [`Add 1, then 2, then 3… Term ${n} = ${n} × ${n+1} ÷ 2 = <b>${v}</b>.`,`Why ÷ 2: two copies of the triangle make a ${n} by ${n+1} rectangle.`],
    [`A square number is n rows of n: ${n} × ${n} = <b>${v}</b>.`,`To get the next one, add an L-shaped border of ${2*n+1}: ${v} + ${2*n+1} = ${fmt(r.next)}.`],
    [`A cube number is n layers of n × n: ${n} × ${n} × ${n} = <b>${v}</b>.`,`It grows fast because length, width and height all grow.`],
    [`Each fold <b>doubles</b>: 2 × 2 × … (${n} ${n===1?'two':'twos'}) = <b>${v}</b>.`,`One more fold gives ${fmt(r.next)}. That is why folding more than about 7 times is so hard.`],
    [`Each number is the sum of the two before it (Virahanka found this about 1,300 years ago). Term ${n} = <b>${v}</b>.`,`Why: your last move is 1 stair or 2 stairs, so add the ways for ${n-1} and for ${n-2} stairs.`],
    [`Each stage makes <b>3 times</b> as many coloured triangles: 3 × 3 × … (${n} ${n===1?'three':'threes'}) = <b>${v}</b>.`,`Each stage keeps only three quarters of the colour: ${fmt(r.pc,1)}% is left.`],
    [`Each stage turns every side into 4 smaller sides: 3 × 4 × … = <b>${v}</b> sides.`,`The edge gets longer and longer, but the shape never spreads out of its box.`],
    [`Move ${n-1} disks aside, move the biggest, move the ${n-1} back. So each extra disk doubles the moves and adds 1: <b>${v}</b> moves.`,`It equals 2 multiplied ${n} times, minus 1.`]][m];
  if(m===5&&n<3) W[1]=`With so few stairs you can just list them: ${n===1?'only 1 step':'1 + 1, or 2'}.`;
  if(m===8&&n===1) W[0]='One disk: just move it. <b>1</b> move.';
  out.push(W[0]); out.push(W[1]);
  out.push(`Try it: raise n by 1. The next term is ${fmt(r.next)}.`);
  return out; },
talk(p,r,ex){ const K=r.key, o={n:r.n,v:fmt(r.v),n1:r.n+1,sq:fmt(r.sq),v1:fmt(r.v-1),v2:fmt(r.next),v3:fmt(r.next),v4:fmt(r.next),pc:fmt(r.pc,1),rec:r.rec,exp:r.exp};
  return [tx('t1',o),tx(K+'.t2',o),tx(K+'.t3',o),tx(K+'.t4',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%8)/8, pulse=fin?0:0.5+0.5*Math.sin(t*4), n=r.n, m=r.m;
  c.save();
  label(c,(ex.ic||'')+' '+tx('m'+m),30,34,THEME.gold,19,'left');
  const CX=320, CY=285;
  if(m===0||m===2){ const cs=Math.min(40,400/n), x0=CX-n*cs/2, y0=CY-n*cs/2, shown=fin?n:Math.min(n,1+Math.floor(ph*1.3*n));
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){ const k=Math.max(i,j); if(m===0?k>=shown:i>=shown) continue;
      const x=x0+j*cs, y=y0+i*cs;
      if(m===0){ c.fillStyle=k%2?THEME.fric:THEME.vel; c.globalAlpha=k===shown-1?0.65+0.35*pulse:1; c.beginPath(); c.arc(x+cs/2,y+cs/2,cs*0.38,0,7); c.fill(); c.globalAlpha=1; }
      else { c.fillStyle=(i+j)%2?'#5d4037':'#f5e6c8'; c.fillRect(x,y,cs,cs); } }
    if(m===2){ c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x0,y0,n*cs,n*cs); }
    label(c,m===0?'1 + 3 + … + '+r.v+' = '+n+'² = '+r.sq:n+' × '+n+' = '+fmt(r.v),CX,y0+n*cs+28,THEME.gold,19);
    if(m===0) label(c,tx('c.layer',{v:r.v}),CX,y0-22,THEME.fric,16); }
  else if(m===1){ const cs=Math.min(44,420/(n+1)), x0=CX-(n+1)*cs/2, y0=CY-n*cs/2, mv=fin?1:clamp((ph-0.35)/0.35,0,1);
    for(let i=0;i<n;i++) for(let j=0;j<=n;j++){ const own=j<=i, x=x0+j*cs+cs/2, y=y0+i*cs+cs/2;
      if(own){ c.fillStyle='#fafafa'; c.beginPath(); c.arc(x,y,cs*0.36,0,7); c.fill(); c.fillStyle='#e53935'; c.fillRect(x-cs*0.3,y-cs*0.05,cs*0.6,cs*0.1); }
      else if(mv>0){ c.globalAlpha=0.7*mv; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x+(1-mv)*80,y,cs*0.3,0,7); c.fill(); c.globalAlpha=1; } }
    label(c,'1 + 2 + … + '+n+' = '+fmt(r.v),CX,y0+n*cs+26,THEME.gold,19);
    if(mv>0.9) label(c,'2 × '+fmt(r.v)+' = '+n+' × '+(n+1),CX,y0-22,THEME.vel,17); }
  else if(m===3){ const s=Math.min(46,200/n), h=fin?n:Math.min(n,1+Math.floor(ph*1.3*n)), ox=CX, oy=270, cx=s*0.87, cy=s*0.5;
    const P2=(i,j,k)=>[ox+(i-j)*cx,oy+(i+j)*cy-k*s];
    const face=(pts,col)=>{ c.fillStyle=col; c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.stroke(); };
    c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1;
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){ face([P2(i,j,h),P2(i+1,j,h),P2(i+1,j+1,h),P2(i,j+1,h)],'#e3f2fd'); }   // top of the stack
    for(let k=0;k<h;k++) for(let i=0;i<n;i++){ face([P2(i,n,k),P2(i+1,n,k),P2(i+1,n,k+1),P2(i,n,k+1)],'#90caf9'); face([P2(n,i,k),P2(n,i+1,k),P2(n,i+1,k+1),P2(n,i,k+1)],'#64b5f6'); }
    label(c,n+' × '+n+' × '+h+' = '+fmt(n*n*h),CX,oy+n*s+24,THEME.gold,19); }
  else if(m===4){ const d=Math.min(n,7), show=fin?d:Math.min(d,Math.floor(ph*1.3*(d+1))), top=90, gap=360/Math.max(d,1);
    for(let lv=0;lv<=show;lv++){ const cnt=2**lv, y=top+lv*gap, w=520/cnt;
      for(let i=0;i<cnt;i++){ const x=60+w*(i+0.5);
        if(lv<show){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y); c.lineTo(60+w/2*(2*i+0.5),y+gap); c.moveTo(x,y); c.lineTo(60+w/2*(2*i+1.5),y+gap); c.stroke(); }
        c.fillStyle=lv===show?THEME.gold:THEME.vel; c.beginPath(); c.arc(x,y,Math.max(2,Math.min(9,w*0.3)),0,7); c.fill(); }
      label(c,fmt(cnt),590,y,THEME.ink,15); }
    label(c,tx('c.fold',{n,v:fmt(r.v)}),CX,505,THEME.gold,18); }
  else if(m===5){ const steps=n, sw=Math.min(40,250/steps), sh=Math.min(36,300/steps), bx=40, by=470;
    c.fillStyle='#8d6e63'; for(let i=0;i<steps;i++){ c.fillRect(bx+i*sw,by-(i+1)*sh,sw*(steps-i),sh-2); }
    const R=rhythms(n,12), hl=fin?-1:Math.floor(t*1.2)%R.length, u=Math.min(40,240/n);
    R.forEach((rh,i)=>{ const y=82+i*30; let x=340; rh.forEach(b=>{ c.fillStyle=i===hl?THEME.gold:(b===1?THEME.vel:THEME.fric); rr(c,x+2,y,b*u-4,22,6); c.fill(); x+=b*u; }); });
    if(r.v>12) label(c,'⋮',460,82+12*30+4,THEME.muted,18);
    label(c,'● = 1   ▬ = 2',460,52,THEME.muted,14);
    label(c,tx('A.fib',{v:fmt(r.v)}),150,by+24,THEME.gold,18); }
  else if(m===6){ const d=Math.min(n,6), show=fin?d:Math.min(d,Math.floor(ph*1.4*(d+1))), A=[CX,70], B=[CX-250,470], C2=[CX+250,470];
    c.fillStyle=THEME.panel; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C2); c.closePath(); c.fill();
    const tri=(a,b,cc,k)=>{ if(!k){ c.moveTo(...a); c.lineTo(...b); c.lineTo(...cc); c.closePath(); return; }
      const ab=[(a[0]+b[0])/2,(a[1]+b[1])/2], bc=[(b[0]+cc[0])/2,(b[1]+cc[1])/2], ca=[(cc[0]+a[0])/2,(cc[1]+a[1])/2]; tri(a,ab,ca,k-1); tri(ab,b,bc,k-1); tri(ca,bc,cc,k-1); };
    c.fillStyle=ex.id==='rangoli'?'#e91e63':THEME.vel; c.beginPath(); tri(A,B,C2,show); c.fill();
    label(c,show===d?tx('c.stage',{n})+' · '+fmt(r.v):tx('c.stage',{n:show})+' · '+fmt(3**show),CX,505,THEME.gold,18); }
  else if(m===7){ const d=Math.min(n,5), show=fin?d:Math.min(d,Math.floor(ph*1.4*(d+1))), R=190, pts=[];
    for(let i=0;i<3;i++){ const a=-Math.PI/2+i*2*Math.PI/3; pts.push([CX+Math.cos(a)*R,CY+5+Math.sin(a)*R]); }
    const seg=(a,b,k)=>{ if(!k){ c.lineTo(b[0],b[1]); return; } const dx=(b[0]-a[0])/3, dy=(b[1]-a[1])/3, p1=[a[0]+dx,a[1]+dy], p3=[a[0]+2*dx,a[1]+2*dy],
      p2=[p1[0]+dx*0.5-dy*0.866,p1[1]+dy*0.5+dx*0.866]; seg(a,p1,k-1); seg(p1,p2,k-1); seg(p2,p3,k-1); seg(p3,b,k-1); };
    c.beginPath(); c.moveTo(...pts[0]); seg(pts[0],pts[2],show); seg(pts[2],pts[1],show); seg(pts[1],pts[0],show); c.closePath();
    c.fillStyle='rgba(144,202,249,0.35)'; c.fill(); c.strokeStyle=THEME.vel; c.lineWidth=2; c.stroke();
    label(c,show===d?tx('c.stage',{n})+' · '+fmt(r.v):tx('c.stage',{n:show})+' · '+fmt(3*4**show),CX,512,THEME.gold,18); }
  else { const total=r.v, k=fin?total:Math.min(total,Math.floor(clamp(ph/0.85,0,1)*total)), pegX=[130,320,510], base=455, dh=Math.min(22,260/n);
    c.fillStyle='#795548'; c.fillRect(40,base,560,14); pegX.forEach(x=>c.fillRect(x-5,base-dh*n-40,10,dh*n+40));
    const stacks=[[],[],[]]; for(let d=n;d>=1;d--){ const md=Math.floor((k+2**(d-1))/2**d), dir=(n-d)%2===1?1:2; stacks[(md*dir)%3].push(d); }
    stacks.forEach((st,pi)=>st.forEach((d,j)=>{ const w=40+(150-40)*(d-1)/Math.max(1,n-1); c.fillStyle=`hsl(${(d*37)%360},70%,55%)`; rr(c,pegX[pi]-w/2,base-(j+1)*dh,w,dh-2,5); c.fill(); }));
    label(c,tx('c.move',{k:fmt(k),v:fmt(total)}),CX,505,THEME.gold,18); }
  readout(c,[tx('m'+m),r.seq,tx('c.term',{n,v:fmt(r.v)}),r.rec],640,70);
  c.restore();
},
problems(p,r,ex){ const K=r.key, m=r.m;
  const extra=m===0?{sq:fmt(r.sq)}:{};
  const cur={from:true,q:tx('Q.'+K,{n:r.n}),steps:[tx('S.'+K),work(m,r.n)],ans:tx('A.'+K,Object.assign({v:fmt(r.v)},extra))};
  const mx=[12,12,12,10,10,10,7,6,9][m], k=rint(2,mx), v2=term(m,k);
  const q2={q:tx('Q.'+K,{n:k}),steps:[tx('S.'+K),work(m,k)],ans:tx('A.'+K,{v:fmt(v2),sq:fmt(k*k)})};
  const a=rint(2,15), d=rint(2,9);
  const q3={q:tx('q3',{s:[a,a+d,a+2*d,a+3*d].join(', ')}),steps:[tx('s3a',{d}),`${a+3*d} + ${d} = ${a+4*d}`,`a₂₀ = ${a} + 19 × ${d} = ${a+19*d}`],ans:tx('a3',{x:a+4*d,y:a+19*d})};
  const k4=rint(4,15), L4=2*k4-1;
  const q4={q:tx('q4',{L:L4,k:k4}),steps:[tx('s4a',{k:k4}),`${k4}² = ${k4*k4}`],ans:String(k4*k4)};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ let free=nums.filter(n=>!n.kind);
  if(free.length>1){ const big=free.filter(n=>n.v>2); if(big.length) free=big; }   // '2' in 'powers of 2' and '1 or 2 steps' is part of the name
  let m=null; for(let i=0;i<9;i++) if(x.has(q,x.KW['m'+i])){ m=i; break; }
  if(m!==null) setP('m',P[m]);
  if(free[0]){ setP('n',free[0].v); free[0].kind='used'; } },
tests:[
  ["en","odd numbers pattern: 5 L-shaped rows of tiles around a garden bed","garden",{"n":5,"m":P[0]}],
  ["en","triangular numbers with bowling pins, 4 rows","bowling",{"n":4,"m":P[1]}],
  ["en","chessboard number pattern with 8 rows of 8","chess",{"n":8,"m":P[2]}],
  ["en","number pattern of sugar cubes stacked 3 by 3 by 3","sugar",{"n":3,"m":P[3]}],
  ["en","powers of 2: fold a sheet of paper in half 6 times","paper",{"n":6,"m":P[4]}],
  ["en","Virahanka Fibonacci: climb 7 stairs taking 1 or 2 steps","stairs",{"n":7,"m":P[5]}],
  ["en","Sierpinski triangle rangoli, stage 3","rangoli",{"n":3,"m":P[6]}],
  ["en","Tower of Hanoi with 5 disks","hanoi",{"n":5,"m":P[8]}],
  ["en","Koch snowflake stage 2","hanoi",{"n":2,"m":P[7]}],
  ["es","números triangulares con bolos, 5 filas","bowling",{"n":5,"m":P[1]}],
  ["es","torre de Hanói con 6 discos","hanoi",{"n":6,"m":P[8]}],
  ["es","números de Virahanka: subir 6 escalones de 1 o 2 en 2","stairs",{"n":6,"m":P[5]}],
  ["hi","त्रिकोणीय संख्याएँ: बॉलिंग की 4 पंक्तियाँ","bowling",{"n":4,"m":P[1]}],
  ["hi","कागज़ को 5 बार आधा मोड़ो: 2 की घातें","paper",{"n":5,"m":P[4]}],
  ["te","చదరంగం బల్ల సంఖ్యా అమరిక: 6 వరుసలు","chess",{"n":6,"m":P[2]}],
  ["te","హనోయ్ గోపురం 3 పళ్లేలు","hanoi",{"n":3,"m":P[8]}],
  ["ta","சியர்பின்ஸ்கி முக்கோணம் கோலம், நிலை 4","rangoli",{"n":4,"m":P[6]}],
  ["ta","விரகாங்க எண்கள்: 5 படிகள் ஏற 1 அல்லது 2 அடி","stairs",{"n":5,"m":P[5]}],
  ["kn","ಸಕ್ಕರೆ ಘನಗಳ ಸಂಖ್ಯಾ ಮಾದರಿ 4","sugar",{"n":4,"m":P[3]}],
  ["kn","ಬೆಸ ಸಂಖ್ಯೆಗಳ ಮಾದರಿ: ತೋಟದ ಹಾದಿ 6","garden",{"n":6,"m":P[0]}]
],
i18n:{
 en:{
  "name":"Patterns & Sequences: Numbers as Pictures",
  "fsub":"odd, triangular, square and cube numbers, powers of 2, Virahanka–Fibonacci, fractals and the Tower of Hanoi",
  "idea":"A pattern has a rule. Draw the terms as dots, tiles or shapes and the rule becomes visible: step by step (from the previous term) or directly (from n).",
  "p.n":"term or stage n","p.m":"sequence",
  "ex.garden":"🌱 Garden path tiles (odd numbers)","ex.bowling":"🎳 Bowling pins (triangular)","ex.chess":"♟️ Chessboard (square numbers)","ex.sugar":"🧊 Sugar cubes (cube numbers)",
  "ex.paper":"📄 Folding paper (powers of 2)","ex.stairs":"🪜 Climbing stairs (Virahanka)","ex.rangoli":"🪔 Sierpinski rangoli","ex.hanoi":"🗼 Tower of Hanoi",
  "m0":"Odd numbers","m1":"Triangular numbers","m2":"Square numbers","m3":"Cube numbers","m4":"Powers of 2","m5":"Virahanka–Fibonacci numbers","m6":"Sierpinski triangle","m7":"Koch snowflake","m8":"Tower of Hanoi",
  "v.seq":"sequence","v.term":"term n","v.next":"next term","v.rec":"step rule","v.exp":"direct rule","v.sum":"sum so far","v.area":"shaded area left",
  "t1":"Term {n} = {v}. Step rule: {rec}. Direct rule: {exp}.",
  "odd.t2":"Odd numbers go up by 2. Laid as L-shaped layers they always fill a square: 1 + 3 + … + {v} = {sq}.",
  "odd.t3":"Ask: is odd + odd odd or even? (Even.) And odd + even? (Odd.)",
  "odd.t4":"Garden path: each new L-shaped row of tiles around a square bed holds 1, 3, 5, 7 … tiles.",
  "tri.t2":"Triangular numbers add 1, 2, 3, …; two copies make an {n} × {n1} rectangle, so Tₙ = n(n + 1) ÷ 2.",
  "tri.t3":"Ask: add two neighbouring triangular numbers, like 3 + 6 or 6 + 10. What do you get? (A square number.)",
  "tri.t4":"Bowling pins (10 = T₄) and the red balls in snooker (15 = T₅) are triangular numbers.",
  "sq.t2":"A square number is n rows of n. From one square to the next you add an L-shaped border of 2n − 1 tiles.",
  "sq.t3":"Ask: how many squares of all sizes are on a chessboard? (1² + 2² + … + 8² = 204)",
  "sq.t4":"Floors, chessboards and stamp sheets are square arrays: {n} rows of {n} = {v}.",
  "cube.t2":"A cube number is n layers of n × n. 1, 8, 27, 64 … grow fast because all three edges grow.",
  "cube.t3":"Ask: 1³ + 2³ + 3³ = ? (36 = 6²: sums of cubes are squares of triangular numbers.)",
  "cube.t4":"Ramanujan's taxi number: 1729 = 1³ + 12³ = 9³ + 10³, the smallest number that is a sum of two cubes in two ways.",
  "pow.t2":"Each fold doubles the layers: 2, 4, 8, … After {n} folds there are 2ⁿ = {v} layers.",
  "pow.t3":"Ask: 1 + 2 + 4 + … up to the term before 2ⁿ = ? (2ⁿ − 1 = {v1})",
  "pow.t4":"Folding paper: it is very hard to fold a sheet more than 7 times, because 2⁷ = 128 layers.",
  "fib.t2":"Virahanka (about 700 CE) counted poetry rhythms made of short (1 beat) and long (2 beats) syllables: each count is the sum of the two before.",
  "fib.t3":"Ask: in how many ways can you climb {n} stairs taking 1 or 2 steps at a time? ({v})",
  "fib.t4":"These numbers, later called Fibonacci numbers, appear in sunflower seed spirals and pine cones.",
  "sier.t2":"Each stage cuts every shaded triangle into 4 and removes the middle one: 3 times as many triangles, and {pc} % of the area is left.",
  "sier.t3":"Ask: how many shaded triangles at stage {n1}? ({v3})",
  "sier.t4":"Rangoli and quilt designs use this self-repeating fractal: a small part looks like the whole.",
  "koch.t2":"Each stage replaces every side with 4 sides one-third as long: the perimeter grows 4/3 times each stage, but the area stays bounded.",
  "koch.t3":"Ask: how many sides at stage {n1}? ({v4})",
  "koch.t4":"Coastlines and snowflakes are rough like this: zoom in and you see more detail.",
  "hanoi.t2":"To move n disks: move n − 1 disks aside, move the biggest, move the n − 1 back on top. So Mₙ = 2 × Mₙ₋₁ + 1.",
  "hanoi.t3":"Ask: one more disk doubles the moves and adds 1. How many for {n1} disks? ({v2})",
  "hanoi.t4":"Legend: priests moving 64 golden disks would need 2⁶⁴ − 1 moves, far longer than the age of the universe.",
  "Q.odd":"What is odd number number {n}, and what is the sum of the first {n} odd numbers?","S.odd":"odd numbers are 2n − 1; their L-shaped layers fill an n × n square","A.odd":"{v}; sum {sq}",
  "Q.tri":"How many dots are in triangular number {n} (rows of 1, 2, 3, …)?","S.tri":"two copies make a rectangle n × (n + 1)","A.tri":"{v} dots",
  "Q.sq":"How many tiles make square number {n}?","S.sq":"n rows of n tiles","A.sq":"{v} tiles",
  "Q.cube":"How many small cubes build a {n} × {n} × {n} cube?","S.cube":"n layers of n × n cubes","A.cube":"{v} cubes",
  "Q.pow":"A sheet of paper is folded in half {n} times. How many layers thick is it?","S.pow":"each fold doubles the layers","A.pow":"{v} layers",
  "Q.fib":"In how many ways can you climb {n} stairs taking 1 or 2 steps at a time?","S.fib":"the last move is 1 or 2 steps, so ways(n) = ways(n − 1) + ways(n − 2)","A.fib":"{v} ways",
  "Q.sier":"How many shaded triangles are there at stage {n} of the Sierpinski triangle?","S.sier":"each stage triples the shaded triangles","A.sier":"{v} triangles",
  "Q.koch":"How many sides does the Koch snowflake have at stage {n}?","S.koch":"each side becomes 4 sides","A.koch":"{v} sides",
  "Q.hanoi":"What is the least number of moves to solve the Tower of Hanoi with {n} disks?","S.hanoi":"Mₙ = 2 × Mₙ₋₁ + 1, starting at M₁ = 1","A.hanoi":"{v} moves",
  "q3":"A sequence starts {s}, … Find the next term and term number 20.","s3a":"the terms go up by {d} each time","a3":"next {x}; term 20 = {y}",
  "q4":"What is 1 + 3 + 5 + … + {L} (the first {k} odd numbers)?","s4a":"the first {k} odd numbers fill a {k} × {k} square",
  "c.layer":"new layer: {v}","c.fold":"{n} folds → {v} layers","c.stage":"stage {n}","c.move":"move {k} of {v}","c.term":"term {n} = {v}"
 },
 es:{
  "name":"Patrones y sucesiones: números como dibujos",
  "fsub":"números impares, triangulares, cuadrados y cúbicos, potencias de 2, Virahanka–Fibonacci, fractales y la torre de Hanói",
  "idea":"Un patrón tiene una regla. Dibuja los términos como puntos, baldosas o figuras y la regla se ve: paso a paso (desde el término anterior) o directa (desde n).",
  "p.n":"término o etapa n","p.m":"sucesión",
  "ex.garden":"🌱 Baldosas del jardín (impares)","ex.bowling":"🎳 Bolos (triangulares)","ex.chess":"♟️ Tablero de ajedrez (cuadrados)","ex.sugar":"🧊 Terrones de azúcar (cubos)",
  "ex.paper":"📄 Doblar papel (potencias de 2)","ex.stairs":"🪜 Subir escaleras (Virahanka)","ex.rangoli":"🪔 Rangoli de Sierpinski","ex.hanoi":"🗼 Torre de Hanói",
  "m0":"Números impares","m1":"Números triangulares","m2":"Números cuadrados","m3":"Números cúbicos","m4":"Potencias de 2","m5":"Números de Virahanka–Fibonacci","m6":"Triángulo de Sierpinski","m7":"Copo de nieve de Koch","m8":"Torre de Hanói",
  "v.seq":"sucesión","v.term":"término n","v.next":"término siguiente","v.rec":"regla paso a paso","v.exp":"regla directa","v.sum":"suma hasta aquí","v.area":"área sombreada que queda",
  "t1":"Término {n} = {v}. Regla paso a paso: {rec}. Regla directa: {exp}.",
  "odd.t2":"Los impares suben de 2 en 2. Colocados en capas en forma de L siempre llenan un cuadrado: 1 + 3 + … + {v} = {sq}.",
  "odd.t3":"Pregunta: ¿impar + impar es par o impar? (Par.) ¿Y impar + par? (Impar.)",
  "odd.t4":"Camino del jardín: cada nueva fila en L alrededor de un cantero cuadrado lleva 1, 3, 5, 7 … baldosas.",
  "tri.t2":"Los triangulares suman 1, 2, 3, …; dos copias forman un rectángulo de {n} × {n1}, así que Tₙ = n(n + 1) ÷ 2.",
  "tri.t3":"Pregunta: suma dos triangulares vecinos, como 3 + 6 o 6 + 10. ¿Qué sale? (Un número cuadrado.)",
  "tri.t4":"Los bolos (10 = T₄) y las bolas rojas del billar snooker (15 = T₅) son números triangulares.",
  "sq.t2":"Un número cuadrado es n filas de n. De un cuadrado al siguiente se añade un borde en L de 2n − 1 baldosas.",
  "sq.t3":"Pregunta: ¿cuántos cuadrados de todos los tamaños hay en un tablero de ajedrez? (1² + 2² + … + 8² = 204)",
  "sq.t4":"Suelos, tableros y pliegos de sellos son matrices cuadradas: {n} filas de {n} = {v}.",
  "cube.t2":"Un número cúbico es n capas de n × n. 1, 8, 27, 64 … crecen rápido porque crecen las tres aristas.",
  "cube.t3":"Pregunta: 1³ + 2³ + 3³ = ? (36 = 6²: las sumas de cubos son cuadrados de triangulares.)",
  "cube.t4":"El número del taxi de Ramanujan: 1729 = 1³ + 12³ = 9³ + 10³, el menor número que es suma de dos cubos de dos maneras.",
  "pow.t2":"Cada doblez duplica las capas: 2, 4, 8, … Tras {n} dobleces hay 2ⁿ = {v} capas.",
  "pow.t3":"Pregunta: 1 + 2 + 4 + … hasta el término anterior a 2ⁿ = ? (2ⁿ − 1 = {v1})",
  "pow.t4":"Doblar papel: es muy difícil doblar una hoja más de 7 veces, porque 2⁷ = 128 capas.",
  "fib.t2":"Virahanka (hacia el año 700) contó ritmos poéticos de sílabas cortas (1 tiempo) y largas (2 tiempos): cada cuenta es la suma de las dos anteriores.",
  "fib.t3":"Pregunta: ¿de cuántas maneras se suben {n} escalones de 1 en 1 o de 2 en 2? ({v})",
  "fib.t4":"Estos números, llamados después de Fibonacci, aparecen en las espirales del girasol y en las piñas.",
  "sier.t2":"Cada etapa corta cada triángulo sombreado en 4 y quita el del medio: el triple de triángulos, y queda el {pc} % del área.",
  "sier.t3":"Pregunta: ¿cuántos triángulos sombreados hay en la etapa {n1}? ({v3})",
  "sier.t4":"Los rangolis y las colchas usan este fractal que se repite: una parte pequeña se parece al todo.",
  "koch.t2":"Cada etapa cambia cada lado por 4 lados de un tercio de largo: el perímetro crece 4/3 veces en cada etapa, pero el área no pasa de un límite.",
  "koch.t3":"Pregunta: ¿cuántos lados hay en la etapa {n1}? ({v4})",
  "koch.t4":"Las costas y los copos de nieve son así de rugosos: al acercarte ves más detalle.",
  "hanoi.t2":"Para mover n discos: aparta n − 1 discos, mueve el mayor y vuelve a poner los n − 1 encima. Así Mₙ = 2 × Mₙ₋₁ + 1.",
  "hanoi.t3":"Pregunta: un disco más duplica los movimientos y suma 1. ¿Cuántos con {n1} discos? ({v2})",
  "hanoi.t4":"Leyenda: unos sacerdotes que mueven 64 discos de oro necesitarían 2⁶⁴ − 1 movimientos, mucho más que la edad del universo.",
  "Q.odd":"¿Cuál es el impar número {n} y cuánto suman los {n} primeros impares?","S.odd":"los impares son 2n − 1; sus capas en L llenan un cuadrado de n × n","A.odd":"{v}; suma {sq}",
  "Q.tri":"¿Cuántos puntos tiene el número triangular {n} (filas de 1, 2, 3, …)?","S.tri":"dos copias forman un rectángulo n × (n + 1)","A.tri":"{v} puntos",
  "Q.sq":"¿Cuántas baldosas forman el número cuadrado {n}?","S.sq":"n filas de n baldosas","A.sq":"{v} baldosas",
  "Q.cube":"¿Cuántos cubitos forman un cubo de {n} × {n} × {n}?","S.cube":"n capas de n × n cubitos","A.cube":"{v} cubitos",
  "Q.pow":"Una hoja de papel se dobla por la mitad {n} veces. ¿Cuántas capas tiene?","S.pow":"cada doblez duplica las capas","A.pow":"{v} capas",
  "Q.fib":"¿De cuántas maneras se suben {n} escalones de 1 en 1 o de 2 en 2?","S.fib":"el último paso es de 1 o de 2, así que maneras(n) = maneras(n − 1) + maneras(n − 2)","A.fib":"{v} maneras",
  "Q.sier":"¿Cuántos triángulos sombreados hay en la etapa {n} del triángulo de Sierpinski?","S.sier":"cada etapa triplica los triángulos sombreados","A.sier":"{v} triángulos",
  "Q.koch":"¿Cuántos lados tiene el copo de Koch en la etapa {n}?","S.koch":"cada lado se convierte en 4 lados","A.koch":"{v} lados",
  "Q.hanoi":"¿Cuál es el menor número de movimientos para resolver la torre de Hanói con {n} discos?","S.hanoi":"Mₙ = 2 × Mₙ₋₁ + 1, empezando en M₁ = 1","A.hanoi":"{v} movimientos",
  "q3":"Una sucesión empieza {s}, … Halla el término siguiente y el término 20.","s3a":"los términos suben {d} cada vez","a3":"siguiente {x}; término 20 = {y}",
  "q4":"¿Cuánto es 1 + 3 + 5 + … + {L} (los {k} primeros impares)?","s4a":"los {k} primeros impares llenan un cuadrado de {k} × {k}",
  "c.layer":"capa nueva: {v}","c.fold":"{n} dobleces → {v} capas","c.stage":"etapa {n}","c.move":"movimiento {k} de {v}","c.term":"término {n} = {v}"
 },
 hi:{
  "name":"पैटर्न और अनुक्रम: संख्याएँ चित्रों के रूप में",
  "fsub":"विषम, त्रिकोणीय, वर्ग और घन संख्याएँ, 2 की घातें, विरहांक–फ़िबोनाची, भग्नाकृतियाँ और हनोई की मीनार",
  "idea":"हर पैटर्न का एक नियम होता है। पदों को बिंदु, टाइल या आकृतियों से बनाइए तो नियम दिखने लगता है: चरण-दर-चरण (पिछले पद से) या सीधे (n से)।",
  "p.n":"पद या चरण n","p.m":"अनुक्रम",
  "ex.garden":"🌱 बगीचे के रास्ते की टाइलें (विषम संख्याएँ)","ex.bowling":"🎳 बॉलिंग की पिनें (त्रिकोणीय)","ex.chess":"♟️ शतरंज की बिसात (वर्ग संख्याएँ)","ex.sugar":"🧊 चीनी के घन (घन संख्याएँ)",
  "ex.paper":"📄 कागज़ मोड़ना (2 की घातें)","ex.stairs":"🪜 सीढ़ियाँ चढ़ना (विरहांक)","ex.rangoli":"🪔 सियरपिंस्की रंगोली","ex.hanoi":"🗼 हनोई की मीनार",
  "m0":"विषम संख्याएँ","m1":"त्रिकोणीय संख्याएँ","m2":"वर्ग संख्याएँ","m3":"घन संख्याएँ","m4":"2 की घातें","m5":"विरहांक–फ़िबोनाची संख्याएँ","m6":"सियरपिंस्की त्रिभुज","m7":"कॉख हिमकण","m8":"हनोई की मीनार",
  "v.seq":"अनुक्रम","v.term":"पद n","v.next":"अगला पद","v.rec":"चरण नियम","v.exp":"सीधा नियम","v.sum":"अब तक का योग","v.area":"बचा छायांकित क्षेत्रफल",
  "t1":"पद {n} = {v}। चरण नियम: {rec}। सीधा नियम: {exp}।",
  "odd.t2":"विषम संख्याएँ 2-2 बढ़ती हैं। L-आकार की परतों में रखें तो हमेशा वर्ग बनता है: 1 + 3 + … + {v} = {sq}।",
  "odd.t3":"पूछिए: विषम + विषम, सम है या विषम? (सम।) और विषम + सम? (विषम।)",
  "odd.t4":"बगीचे का रास्ता: वर्गाकार क्यारी के चारों ओर हर नई L-आकार पंक्ति में 1, 3, 5, 7 … टाइलें लगती हैं।",
  "tri.t2":"त्रिकोणीय संख्याएँ 1, 2, 3, … जोड़ती हैं; दो प्रतियाँ मिलकर {n} × {n1} आयत बनाती हैं, इसलिए Tₙ = n(n + 1) ÷ 2।",
  "tri.t3":"पूछिए: दो पड़ोसी त्रिकोणीय संख्याएँ जोड़िए, जैसे 3 + 6 या 6 + 10। क्या मिलता है? (एक वर्ग संख्या।)",
  "tri.t4":"बॉलिंग की पिनें (10 = T₄) और स्नूकर की लाल गेंदें (15 = T₅) त्रिकोणीय संख्याएँ हैं।",
  "sq.t2":"वर्ग संख्या में n की n पंक्तियाँ होती हैं। एक वर्ग से अगले तक 2n − 1 टाइलों का L-आकार किनारा जुड़ता है।",
  "sq.t3":"पूछिए: शतरंज की बिसात पर हर आकार के कुल कितने वर्ग हैं? (1² + 2² + … + 8² = 204)",
  "sq.t4":"फ़र्श, शतरंज की बिसात और डाक टिकटों की शीट वर्गाकार सारणियाँ हैं: {n} की {n} पंक्तियाँ = {v}।",
  "cube.t2":"घन संख्या n × n की n परतें है। 1, 8, 27, 64 … तेज़ी से बढ़ती हैं क्योंकि तीनों किनारे बढ़ते हैं।",
  "cube.t3":"पूछिए: 1³ + 2³ + 3³ = ? (36 = 6²: घनों के योग त्रिकोणीय संख्याओं के वर्ग होते हैं।)",
  "cube.t4":"रामानुजन की टैक्सी संख्या: 1729 = 1³ + 12³ = 9³ + 10³, दो घनों के योग के रूप में दो तरह से लिखी जाने वाली सबसे छोटी संख्या।",
  "pow.t2":"हर मोड़ परतें दोगुनी करता है: 2, 4, 8, … {n} मोड़ों के बाद 2ⁿ = {v} परतें होती हैं।",
  "pow.t3":"पूछिए: 1 + 2 + 4 + … (2ⁿ से पिछले पद तक) = ? (2ⁿ − 1 = {v1})",
  "pow.t4":"कागज़ मोड़ना: किसी कागज़ को 7 बार से ज़्यादा मोड़ना बहुत कठिन है, क्योंकि 2⁷ = 128 परतें।",
  "fib.t2":"विरहांक (लगभग 700 ई.) ने लघु (1 मात्रा) और गुरु (2 मात्रा) अक्षरों से बने छंदों की लय गिनी: हर गिनती पिछली दो का योग है।",
  "fib.t3":"पूछिए: एक बार में 1 या 2 सीढ़ी चढ़कर {n} सीढ़ियाँ कितने तरीकों से चढ़ सकते हैं? ({v})",
  "fib.t4":"ये संख्याएँ, जिन्हें बाद में फ़िबोनाची संख्याएँ कहा गया, सूरजमुखी के बीजों की सर्पिल और चीड़ के शंकु में दिखती हैं।",
  "sier.t2":"हर चरण में हर छायांकित त्रिभुज के 4 भाग करके बीच वाला हटाते हैं: त्रिभुज तीन गुने, और {pc} % क्षेत्रफल बचता है।",
  "sier.t3":"पूछिए: चरण {n1} में कितने छायांकित त्रिभुज? ({v3})",
  "sier.t4":"रंगोली और रज़ाई के डिज़ाइन यह स्वयं-दोहराने वाली भग्नाकृति अपनाते हैं: छोटा भाग पूरे जैसा दिखता है।",
  "koch.t2":"हर चरण में हर भुजा की जगह एक-तिहाई लंबाई की 4 भुजाएँ आती हैं: परिमाप हर चरण में 4/3 गुना बढ़ता है, पर क्षेत्रफल सीमित रहता है।",
  "koch.t3":"पूछिए: चरण {n1} में कितनी भुजाएँ? ({v4})",
  "koch.t4":"समुद्र तट और हिमकण ऐसे ही खुरदरे होते हैं: पास से देखें तो और बारीकी दिखती है।",
  "hanoi.t2":"n चकतियाँ खिसकाने के लिए: n − 1 चकतियाँ अलग रखिए, सबसे बड़ी खिसकाइए, फिर n − 1 उसके ऊपर लाइए। इसलिए Mₙ = 2 × Mₙ₋₁ + 1।",
  "hanoi.t3":"पूछिए: एक चकती बढ़ने पर चालें दोगुनी होकर 1 और बढ़ती हैं। {n1} चकतियों के लिए कितनी? ({v2})",
  "hanoi.t4":"किंवदंती: 64 सोने की चकतियाँ खिसकाने में 2⁶⁴ − 1 चालें लगेंगी, ब्रह्मांड की आयु से भी बहुत अधिक।",
  "Q.odd":"{n}वीं विषम संख्या क्या है, और पहली {n} विषम संख्याओं का योग क्या है?","S.odd":"विषम संख्याएँ 2n − 1 हैं; उनकी L-आकार परतें n × n वर्ग भरती हैं","A.odd":"{v}; योग {sq}",
  "Q.tri":"{n}वीं त्रिकोणीय संख्या (1, 2, 3, … की पंक्तियाँ) में कितने बिंदु हैं?","S.tri":"दो प्रतियाँ n × (n + 1) आयत बनाती हैं","A.tri":"{v} बिंदु",
  "Q.sq":"{n}वीं वर्ग संख्या में कितनी टाइलें हैं?","S.sq":"n टाइलों की n पंक्तियाँ","A.sq":"{v} टाइलें",
  "Q.cube":"{n} × {n} × {n} घन बनाने में कितने छोटे घन लगेंगे?","S.cube":"n × n घनों की n परतें","A.cube":"{v} घन",
  "Q.pow":"कागज़ की एक शीट को {n} बार आधा मोड़ा गया। कितनी परतें बनीं?","S.pow":"हर मोड़ परतें दोगुनी करता है","A.pow":"{v} परतें",
  "Q.fib":"एक बार में 1 या 2 सीढ़ी चढ़कर {n} सीढ़ियाँ कितने तरीकों से चढ़ सकते हैं?","S.fib":"आख़िरी कदम 1 या 2 सीढ़ी का है, इसलिए तरीके(n) = तरीके(n − 1) + तरीके(n − 2)","A.fib":"{v} तरीके",
  "Q.sier":"सियरपिंस्की त्रिभुज के चरण {n} में कितने छायांकित त्रिभुज हैं?","S.sier":"हर चरण छायांकित त्रिभुज तीन गुने करता है","A.sier":"{v} त्रिभुज",
  "Q.koch":"चरण {n} में कॉख हिमकण की कितनी भुजाएँ हैं?","S.koch":"हर भुजा 4 भुजाएँ बन जाती है","A.koch":"{v} भुजाएँ",
  "Q.hanoi":"{n} चकतियों वाली हनोई की मीनार हल करने में कम से कम कितनी चालें लगेंगी?","S.hanoi":"Mₙ = 2 × Mₙ₋₁ + 1, M₁ = 1 से शुरू","A.hanoi":"{v} चालें",
  "q3":"एक अनुक्रम {s}, … से शुरू होता है। अगला पद और 20वाँ पद ज्ञात कीजिए।","s3a":"हर बार पद {d} बढ़ते हैं","a3":"अगला {x}; 20वाँ पद = {y}",
  "q4":"1 + 3 + 5 + … + {L} (पहली {k} विषम संख्याएँ) कितना है?","s4a":"पहली {k} विषम संख्याएँ {k} × {k} वर्ग भरती हैं",
  "c.layer":"नई परत: {v}","c.fold":"{n} मोड़ → {v} परतें","c.stage":"चरण {n}","c.move":"चाल {k} / {v}","c.term":"पद {n} = {v}"
 },
 te:{
  "name":"అమరికలు, శ్రేణులు: బొమ్మలుగా సంఖ్యలు",
  "fsub":"బేసి, త్రిభుజ, వర్గ, ఘన సంఖ్యలు, 2 ఘాతాలు, విరహాంక–ఫిబొనాచి, భిన్నాకృతులు, హనోయ్ గోపురం",
  "idea":"ప్రతి అమరికకు ఒక నియమం ఉంటుంది. పదాలను చుక్కలు, టైల్స్ లేదా ఆకారాలుగా గీస్తే నియమం కనిపిస్తుంది: అంచెలంచెలుగా (ముందరి పదం నుంచి) లేదా నేరుగా (n నుంచి).",
  "p.n":"పదం లేదా దశ n","p.m":"శ్రేణి",
  "ex.garden":"🌱 తోట దారి టైల్స్ (బేసి సంఖ్యలు)","ex.bowling":"🎳 బౌలింగ్ పిన్నులు (త్రిభుజ)","ex.chess":"♟️ చదరంగం బల్ల (వర్గ సంఖ్యలు)","ex.sugar":"🧊 చక్కెర ఘనాలు (ఘన సంఖ్యలు)",
  "ex.paper":"📄 కాగితం మడత (2 ఘాతాలు)","ex.stairs":"🪜 మెట్లు ఎక్కడం (విరహాంక)","ex.rangoli":"🪔 సియర్‌పిన్‌స్కీ ముగ్గు","ex.hanoi":"🗼 హనోయ్ గోపురం",
  "m0":"బేసి సంఖ్యలు","m1":"త్రిభుజ సంఖ్యలు","m2":"వర్గ సంఖ్యలు","m3":"ఘన సంఖ్యలు","m4":"2 ఘాతాలు","m5":"విరహాంక–ఫిబొనాచి సంఖ్యలు","m6":"సియర్‌పిన్‌స్కీ త్రిభుజం","m7":"కోఖ్ మంచు ముక్క","m8":"హనోయ్ గోపురం",
  "v.seq":"శ్రేణి","v.term":"పదం n","v.next":"తర్వాతి పదం","v.rec":"అంచె నియమం","v.exp":"నేరు నియమం","v.sum":"ఇప్పటి మొత్తం","v.area":"మిగిలిన షేడ్ వైశాల్యం",
  "t1":"పదం {n} = {v}. అంచె నియమం: {rec}. నేరు నియమం: {exp}.",
  "odd.t2":"బేసి సంఖ్యలు 2 చొప్పున పెరుగుతాయి. L-ఆకార పొరలుగా పేర్చితే ఎప్పుడూ చదరం నిండుతుంది: 1 + 3 + … + {v} = {sq}.",
  "odd.t3":"అడగండి: బేసి + బేసి సరియా బేసియా? (సరి.) బేసి + సరి? (బేసి.)",
  "odd.t4":"తోట దారి: చదరపు మడి చుట్టూ ప్రతి కొత్త L-ఆకార వరుసలో 1, 3, 5, 7 … టైల్స్.",
  "tri.t2":"త్రిభుజ సంఖ్యలు 1, 2, 3, … కలుపుతాయి; రెండు ప్రతులు {n} × {n1} దీర్ఘచతురస్రం చేస్తాయి, కాబట్టి Tₙ = n(n + 1) ÷ 2.",
  "tri.t3":"అడగండి: పక్కపక్క త్రిభుజ సంఖ్యలు, 3 + 6 లేదా 6 + 10 కూడితే ఏమి వస్తుంది? (ఒక వర్గ సంఖ్య.)",
  "tri.t4":"బౌలింగ్ పిన్నులు (10 = T₄), స్నూకర్ ఎర్ర బంతులు (15 = T₅) త్రిభుజ సంఖ్యలు.",
  "sq.t2":"వర్గ సంఖ్య అంటే n చొప్పున n వరుసలు. ఒక వర్గం నుంచి తర్వాతి దానికి 2n − 1 టైల్స్ L-ఆకార అంచు చేరుతుంది.",
  "sq.t3":"అడగండి: చదరంగం బల్లపై అన్ని పరిమాణాల చదరాలు ఎన్ని? (1² + 2² + … + 8² = 204)",
  "sq.t4":"నేలలు, చదరంగం బల్లలు, స్టాంపుల షీట్లు చదరపు అమరికలు: {n} చొప్పున {n} వరుసలు = {v}.",
  "cube.t2":"ఘన సంఖ్య అంటే n × n యొక్క n పొరలు. 1, 8, 27, 64 … వేగంగా పెరుగుతాయి ఎందుకంటే మూడు అంచులూ పెరుగుతాయి.",
  "cube.t3":"అడగండి: 1³ + 2³ + 3³ = ? (36 = 6²: ఘనాల మొత్తాలు త్రిభుజ సంఖ్యల వర్గాలు.)",
  "cube.t4":"రామానుజన్ టాక్సీ సంఖ్య: 1729 = 1³ + 12³ = 9³ + 10³, రెండు ఘనాల మొత్తంగా రెండు విధాలుగా రాయగల అతి చిన్న సంఖ్య.",
  "pow.t2":"ప్రతి మడత పొరలను రెట్టింపు చేస్తుంది: 2, 4, 8, … {n} మడతల తర్వాత 2ⁿ = {v} పొరలు.",
  "pow.t3":"అడగండి: 1 + 2 + 4 + … (2ⁿ ముందు పదం వరకు) = ? (2ⁿ − 1 = {v1})",
  "pow.t4":"కాగితం మడత: ఒక షీటును 7 సార్ల కంటే ఎక్కువ మడవడం చాలా కష్టం, ఎందుకంటే 2⁷ = 128 పొరలు.",
  "fib.t2":"విరహాంకుడు (సుమారు క్రీ.శ. 700) లఘు (1 మాత్ర), గురు (2 మాత్రలు) అక్షరాలతో ఛందస్సు లయలను లెక్కించాడు: ప్రతి లెక్క ముందరి రెండింటి మొత్తం.",
  "fib.t3":"అడగండి: ఒకసారికి 1 లేదా 2 మెట్లు ఎక్కుతూ {n} మెట్లు ఎన్ని విధాలుగా ఎక్కవచ్చు? ({v})",
  "fib.t4":"తర్వాత ఫిబొనాచి సంఖ్యలుగా పిలిచిన ఇవి పొద్దుతిరుగుడు గింజల సర్పిలాల్లో, పైన్ శంకువుల్లో కనిపిస్తాయి.",
  "sier.t2":"ప్రతి దశలో ప్రతి షేడ్ త్రిభుజాన్ని 4 ముక్కలు చేసి మధ్యది తీసేస్తాం: త్రిభుజాలు మూడు రెట్లు, {pc} % వైశాల్యం మిగులుతుంది.",
  "sier.t3":"అడగండి: దశ {n1} లో షేడ్ త్రిభుజాలు ఎన్ని? ({v3})",
  "sier.t4":"ముగ్గులు, బొంత డిజైన్లు ఈ తనను తాను పునరావృతం చేసే భిన్నాకృతిని వాడతాయి: చిన్న భాగం మొత్తంలాగే ఉంటుంది.",
  "koch.t2":"ప్రతి దశలో ప్రతి భుజం స్థానంలో మూడో వంతు పొడవున్న 4 భుజాలు వస్తాయి: చుట్టుకొలత ప్రతి దశకు 4/3 రెట్లు పెరుగుతుంది, కానీ వైశాల్యం పరిమితంగానే ఉంటుంది.",
  "koch.t3":"అడగండి: దశ {n1} లో భుజాలు ఎన్ని? ({v4})",
  "koch.t4":"తీరరేఖలు, మంచు ముక్కలు ఇలాగే గరుకుగా ఉంటాయి: దగ్గరగా చూస్తే ఇంకా వివరం కనిపిస్తుంది.",
  "hanoi.t2":"n పళ్లేలు జరపడానికి: n − 1 పళ్లేలను పక్కకు, పెద్దదాన్ని జరిపి, n − 1 ని దానిపైకి తేవాలి. కాబట్టి Mₙ = 2 × Mₙ₋₁ + 1.",
  "hanoi.t3":"అడగండి: ఒక పళ్లెం పెరిగితే కదలికలు రెట్టింపై 1 పెరుగుతాయి. {n1} పళ్లేలకు ఎన్ని? ({v2})",
  "hanoi.t4":"ఐతిహ్యం: 64 బంగారు పళ్లేలు జరపడానికి 2⁶⁴ − 1 కదలికలు కావాలి, విశ్వం వయసు కంటే ఎంతో ఎక్కువ.",
  "Q.odd":"{n}వ బేసి సంఖ్య ఏది, మొదటి {n} బేసి సంఖ్యల మొత్తం ఎంత?","S.odd":"బేసి సంఖ్యలు 2n − 1; వాటి L-ఆకార పొరలు n × n చదరాన్ని నింపుతాయి","A.odd":"{v}; మొత్తం {sq}",
  "Q.tri":"{n}వ త్రిభుజ సంఖ్య (1, 2, 3, … వరుసలు) లో ఎన్ని చుక్కలు?","S.tri":"రెండు ప్రతులు n × (n + 1) దీర్ఘచతురస్రం చేస్తాయి","A.tri":"{v} చుక్కలు",
  "Q.sq":"{n}వ వర్గ సంఖ్యకు ఎన్ని టైల్స్?","S.sq":"n టైల్స్ చొప్పున n వరుసలు","A.sq":"{v} టైల్స్",
  "Q.cube":"{n} × {n} × {n} ఘనానికి ఎన్ని చిన్న ఘనాలు కావాలి?","S.cube":"n × n ఘనాల n పొరలు","A.cube":"{v} ఘనాలు",
  "Q.pow":"ఒక కాగితాన్ని {n} సార్లు సగానికి మడిచారు. ఎన్ని పొరలు?","S.pow":"ప్రతి మడత పొరలను రెట్టింపు చేస్తుంది","A.pow":"{v} పొరలు",
  "Q.fib":"ఒకసారికి 1 లేదా 2 మెట్లు ఎక్కుతూ {n} మెట్లు ఎన్ని విధాలుగా ఎక్కవచ్చు?","S.fib":"చివరి అడుగు 1 లేదా 2 మెట్లు, కాబట్టి విధాలు(n) = విధాలు(n − 1) + విధాలు(n − 2)","A.fib":"{v} విధాలు",
  "Q.sier":"సియర్‌పిన్‌స్కీ త్రిభుజం దశ {n} లో షేడ్ త్రిభుజాలు ఎన్ని?","S.sier":"ప్రతి దశ షేడ్ త్రిభుజాలను మూడు రెట్లు చేస్తుంది","A.sier":"{v} త్రిభుజాలు",
  "Q.koch":"దశ {n} లో కోఖ్ మంచు ముక్కకు ఎన్ని భుజాలు?","S.koch":"ప్రతి భుజం 4 భుజాలు అవుతుంది","A.koch":"{v} భుజాలు",
  "Q.hanoi":"{n} పళ్లేల హనోయ్ గోపురం పరిష్కరించడానికి కనీసం ఎన్ని కదలికలు?","S.hanoi":"Mₙ = 2 × Mₙ₋₁ + 1, M₁ = 1 నుంచి","A.hanoi":"{v} కదలికలు",
  "q3":"ఒక శ్రేణి {s}, … తో మొదలవుతుంది. తర్వాతి పదం, 20వ పదం కనుగొనండి.","s3a":"ప్రతిసారీ పదాలు {d} పెరుగుతాయి","a3":"తర్వాతిది {x}; 20వ పదం = {y}",
  "q4":"1 + 3 + 5 + … + {L} (మొదటి {k} బేసి సంఖ్యలు) ఎంత?","s4a":"మొదటి {k} బేసి సంఖ్యలు {k} × {k} చదరాన్ని నింపుతాయి",
  "c.layer":"కొత్త పొర: {v}","c.fold":"{n} మడతలు → {v} పొరలు","c.stage":"దశ {n}","c.move":"కదలిక {k} / {v}","c.term":"పదం {n} = {v}"
 },
 ta:{
  "name":"அமைப்புகளும் தொடர்வரிசைகளும்: படங்களாக எண்கள்",
  "fsub":"ஒற்றை, முக்கோண, வர்க்க, கன எண்கள், 2-இன் அடுக்குகள், விரகாங்க–ஃபிபனாச்சி, பின்னவுருக்கள், ஹனோய் கோபுரம்",
  "idea":"ஒவ்வோர் அமைப்புக்கும் ஒரு விதி உண்டு. உறுப்புகளைப் புள்ளிகள், ஓடுகள் அல்லது வடிவங்களாக வரைந்தால் விதி தெரியும்: படிப்படியாக (முந்தைய உறுப்பிலிருந்து) அல்லது நேரடியாக (n இலிருந்து).",
  "p.n":"உறுப்பு அல்லது நிலை n","p.m":"தொடர்வரிசை",
  "ex.garden":"🌱 தோட்டப் பாதை ஓடுகள் (ஒற்றை எண்கள்)","ex.bowling":"🎳 பந்துருட்டு ஊசிகள் (முக்கோண)","ex.chess":"♟️ சதுரங்கப் பலகை (வர்க்க எண்கள்)","ex.sugar":"🧊 சர்க்கரைக் கட்டிகள் (கன எண்கள்)",
  "ex.paper":"📄 காகிதம் மடித்தல் (2-இன் அடுக்குகள்)","ex.stairs":"🪜 படி ஏறுதல் (விரகாங்கர்)","ex.rangoli":"🪔 சியர்பின்ஸ்கி கோலம்","ex.hanoi":"🗼 ஹனோய் கோபுரம்",
  "m0":"ஒற்றை எண்கள்","m1":"முக்கோண எண்கள்","m2":"வர்க்க எண்கள்","m3":"கன எண்கள்","m4":"2-இன் அடுக்குகள்","m5":"விரகாங்க–ஃபிபனாச்சி எண்கள்","m6":"சியர்பின்ஸ்கி முக்கோணம்","m7":"கோக் பனித்துகள்","m8":"ஹனோய் கோபுரம்",
  "v.seq":"தொடர்வரிசை","v.term":"உறுப்பு n","v.next":"அடுத்த உறுப்பு","v.rec":"படி விதி","v.exp":"நேரடி விதி","v.sum":"இதுவரை கூடுதல்","v.area":"மீதமுள்ள நிழல் பரப்பு",
  "t1":"உறுப்பு {n} = {v}. படி விதி: {rec}. நேரடி விதி: {exp}.",
  "odd.t2":"ஒற்றை எண்கள் 2 ஆக உயர்கின்றன. L-வடிவ அடுக்குகளாக வைத்தால் எப்போதும் சதுரம் நிரம்பும்: 1 + 3 + … + {v} = {sq}.",
  "odd.t3":"கேளுங்கள்: ஒற்றை + ஒற்றை இரட்டையா ஒற்றையா? (இரட்டை.) ஒற்றை + இரட்டை? (ஒற்றை.)",
  "odd.t4":"தோட்டப் பாதை: சதுரப் பாத்தியைச் சுற்றி ஒவ்வொரு புதிய L-வடிவ வரிசையிலும் 1, 3, 5, 7 … ஓடுகள்.",
  "tri.t2":"முக்கோண எண்கள் 1, 2, 3, … கூட்டுகின்றன; இரண்டு நகல்கள் {n} × {n1} செவ்வகம் ஆகின்றன, எனவே Tₙ = n(n + 1) ÷ 2.",
  "tri.t3":"கேளுங்கள்: அடுத்தடுத்த இரண்டு முக்கோண எண்களைக் கூட்டுங்கள், 3 + 6 அல்லது 6 + 10. என்ன கிடைக்கும்? (ஒரு வர்க்க எண்.)",
  "tri.t4":"பந்துருட்டு ஊசிகள் (10 = T₄), ஸ்னூக்கர் சிவப்புப் பந்துகள் (15 = T₅) முக்கோண எண்கள்.",
  "sq.t2":"வர்க்க எண் என்பது n உள்ள n வரிசைகள். ஒரு வர்க்கத்திலிருந்து அடுத்ததற்கு 2n − 1 ஓடுகளின் L-வடிவ விளிம்பு சேரும்.",
  "sq.t3":"கேளுங்கள்: சதுரங்கப் பலகையில் எல்லா அளவுச் சதுரங்களும் எத்தனை? (1² + 2² + … + 8² = 204)",
  "sq.t4":"தரைகள், சதுரங்கப் பலகைகள், அஞ்சல்தலைத் தாள்கள் சதுர அணிகள்: {n} உள்ள {n} வரிசைகள் = {v}.",
  "cube.t2":"கன எண் என்பது n × n இன் n அடுக்குகள். 1, 8, 27, 64 … வேகமாக வளரும், ஏனெனில் மூன்று விளிம்புகளும் வளர்கின்றன.",
  "cube.t3":"கேளுங்கள்: 1³ + 2³ + 3³ = ? (36 = 6²: கனங்களின் கூடுதல் முக்கோண எண்களின் வர்க்கம்.)",
  "cube.t4":"ராமானுஜனின் டாக்சி எண்: 1729 = 1³ + 12³ = 9³ + 10³, இரண்டு கனங்களின் கூடுதலாக இரு வழிகளில் எழுதக்கூடிய மிகச் சிறிய எண்.",
  "pow.t2":"ஒவ்வொரு மடிப்பும் அடுக்குகளை இருமடங்காக்கும்: 2, 4, 8, … {n} மடிப்புகளுக்குப் பின் 2ⁿ = {v} அடுக்குகள்.",
  "pow.t3":"கேளுங்கள்: 1 + 2 + 4 + … (2ⁿ-க்கு முந்தைய உறுப்பு வரை) = ? (2ⁿ − 1 = {v1})",
  "pow.t4":"காகிதம் மடித்தல்: ஒரு தாளை 7 முறைக்கு மேல் மடிப்பது மிகக் கடினம், ஏனெனில் 2⁷ = 128 அடுக்குகள்.",
  "fib.t2":"விரகாங்கர் (சுமார் கி.பி. 700) குறில் (1 மாத்திரை), நெடில் (2 மாத்திரை) அசைகளால் ஆன செய்யுள் தாளங்களை எண்ணினார்: ஒவ்வோர் எண்ணிக்கையும் முந்தைய இரண்டின் கூடுதல்.",
  "fib.t3":"கேளுங்கள்: ஒரு முறைக்கு 1 அல்லது 2 படிகள் ஏறி {n} படிகளை எத்தனை வழிகளில் ஏறலாம்? ({v})",
  "fib.t4":"பின்னர் ஃபிபனாச்சி எண்கள் எனப்பட்ட இவை சூரியகாந்தி விதைச் சுருள்களிலும் பைன் கூம்புகளிலும் தோன்றும்.",
  "sier.t2":"ஒவ்வொரு நிலையிலும் ஒவ்வொரு நிழல் முக்கோணத்தையும் 4 ஆக வெட்டி நடுவிலுள்ளதை நீக்குகிறோம்: முக்கோணங்கள் மும்மடங்கு, {pc} % பரப்பு மீதம்.",
  "sier.t3":"கேளுங்கள்: நிலை {n1} இல் எத்தனை நிழல் முக்கோணங்கள்? ({v3})",
  "sier.t4":"கோலங்களும் போர்வை வடிவமைப்புகளும் தன்னைத்தானே திரும்பச் செய்யும் இந்தப் பின்னவுருவைப் பயன்படுத்துகின்றன: சிறு பகுதி முழுமை போலவே தெரியும்.",
  "koch.t2":"ஒவ்வொரு நிலையிலும் ஒவ்வொரு பக்கத்திற்கும் பதிலாக மூன்றில் ஒரு பங்கு நீளமுள்ள 4 பக்கங்கள் வரும்: சுற்றளவு ஒவ்வொரு நிலையிலும் 4/3 மடங்கு வளரும், ஆனால் பரப்பு வரம்புக்குள் இருக்கும்.",
  "koch.t3":"கேளுங்கள்: நிலை {n1} இல் எத்தனை பக்கங்கள்? ({v4})",
  "koch.t4":"கடற்கரைகளும் பனித்துகள்களும் இப்படிச் சொரசொரப்பானவை: அருகில் பார்த்தால் இன்னும் நுணுக்கம் தெரியும்.",
  "hanoi.t2":"n வட்டுகளை நகர்த்த: n − 1 வட்டுகளை ஒதுக்கி, பெரியதை நகர்த்தி, n − 1 ஐ அதன் மேல் கொண்டு வர வேண்டும். எனவே Mₙ = 2 × Mₙ₋₁ + 1.",
  "hanoi.t3":"கேளுங்கள்: ஒரு வட்டு கூடினால் நகர்வுகள் இருமடங்காகி 1 கூடும். {n1} வட்டுகளுக்கு எத்தனை? ({v2})",
  "hanoi.t4":"புராணம்: 64 தங்க வட்டுகளை நகர்த்த 2⁶⁴ − 1 நகர்வுகள் வேண்டும், பிரபஞ்சத்தின் வயதைவிட மிக அதிகம்.",
  "Q.odd":"{n}-ஆம் ஒற்றை எண் எது, முதல் {n} ஒற்றை எண்களின் கூடுதல் என்ன?","S.odd":"ஒற்றை எண்கள் 2n − 1; அவற்றின் L-வடிவ அடுக்குகள் n × n சதுரத்தை நிரப்பும்","A.odd":"{v}; கூடுதல் {sq}",
  "Q.tri":"{n}-ஆம் முக்கோண எண்ணில் (1, 2, 3, … வரிசைகள்) எத்தனை புள்ளிகள்?","S.tri":"இரண்டு நகல்கள் n × (n + 1) செவ்வகம் ஆகும்","A.tri":"{v} புள்ளிகள்",
  "Q.sq":"{n}-ஆம் வர்க்க எண்ணுக்கு எத்தனை ஓடுகள்?","S.sq":"n ஓடுகள் உள்ள n வரிசைகள்","A.sq":"{v} ஓடுகள்",
  "Q.cube":"{n} × {n} × {n} கனத்தை அமைக்க எத்தனை சிறு கனங்கள் வேண்டும்?","S.cube":"n × n கனங்களின் n அடுக்குகள்","A.cube":"{v} கனங்கள்",
  "Q.pow":"ஒரு காகிதத் தாள் {n} முறை பாதியாக மடிக்கப்படுகிறது. எத்தனை அடுக்குகள்?","S.pow":"ஒவ்வொரு மடிப்பும் அடுக்குகளை இருமடங்காக்கும்","A.pow":"{v} அடுக்குகள்",
  "Q.fib":"ஒரு முறைக்கு 1 அல்லது 2 படிகள் ஏறி {n} படிகளை எத்தனை வழிகளில் ஏறலாம்?","S.fib":"கடைசி அடி 1 அல்லது 2 படி, எனவே வழிகள்(n) = வழிகள்(n − 1) + வழிகள்(n − 2)","A.fib":"{v} வழிகள்",
  "Q.sier":"சியர்பின்ஸ்கி முக்கோணத்தின் நிலை {n} இல் எத்தனை நிழல் முக்கோணங்கள்?","S.sier":"ஒவ்வொரு நிலையும் நிழல் முக்கோணங்களை மும்மடங்காக்கும்","A.sier":"{v} முக்கோணங்கள்",
  "Q.koch":"நிலை {n} இல் கோக் பனித்துகளுக்கு எத்தனை பக்கங்கள்?","S.koch":"ஒவ்வொரு பக்கமும் 4 பக்கங்கள் ஆகும்","A.koch":"{v} பக்கங்கள்",
  "Q.hanoi":"{n} வட்டுகள் கொண்ட ஹனோய் கோபுரத்தைத் தீர்க்கக் குறைந்தது எத்தனை நகர்வுகள்?","S.hanoi":"Mₙ = 2 × Mₙ₋₁ + 1, M₁ = 1 இலிருந்து","A.hanoi":"{v} நகர்வுகள்",
  "q3":"ஒரு தொடர்வரிசை {s}, … எனத் தொடங்குகிறது. அடுத்த உறுப்பையும் 20-ஆம் உறுப்பையும் காண்க.","s3a":"ஒவ்வொரு முறையும் உறுப்புகள் {d} உயர்கின்றன","a3":"அடுத்தது {x}; 20-ஆம் உறுப்பு = {y}",
  "q4":"1 + 3 + 5 + … + {L} (முதல் {k} ஒற்றை எண்கள்) எவ்வளவு?","s4a":"முதல் {k} ஒற்றை எண்கள் {k} × {k} சதுரத்தை நிரப்பும்",
  "c.layer":"புதிய அடுக்கு: {v}","c.fold":"{n} மடிப்பு → {v} அடுக்கு","c.stage":"நிலை {n}","c.move":"நகர்வு {k} / {v}","c.term":"உறுப்பு {n} = {v}"
 },
 kn:{
  "name":"ಮಾದರಿಗಳು ಮತ್ತು ಅನುಕ್ರಮಗಳು: ಚಿತ್ರಗಳಾಗಿ ಸಂಖ್ಯೆಗಳು",
  "fsub":"ಬೆಸ, ತ್ರಿಭುಜ, ವರ್ಗ ಮತ್ತು ಘನ ಸಂಖ್ಯೆಗಳು, 2 ರ ಘಾತಗಳು, ವಿರಹಾಂಕ–ಫಿಬೊನಾಚಿ, ಭಿನ್ನಾಕೃತಿಗಳು, ಹನೋಯ್ ಗೋಪುರ",
  "idea":"ಪ್ರತಿ ಮಾದರಿಗೆ ಒಂದು ನಿಯಮವಿದೆ. ಪದಗಳನ್ನು ಚುಕ್ಕೆ, ಹಾಸುಗಲ್ಲು ಅಥವಾ ಆಕೃತಿಗಳಾಗಿ ಚಿತ್ರಿಸಿದರೆ ನಿಯಮ ಕಾಣುತ್ತದೆ: ಹಂತ ಹಂತವಾಗಿ (ಹಿಂದಿನ ಪದದಿಂದ) ಅಥವಾ ನೇರವಾಗಿ (n ಇಂದ).",
  "p.n":"ಪದ ಅಥವಾ ಹಂತ n","p.m":"ಅನುಕ್ರಮ",
  "ex.garden":"🌱 ತೋಟದ ಹಾದಿಯ ಹಾಸುಗಲ್ಲು (ಬೆಸ ಸಂಖ್ಯೆಗಳು)","ex.bowling":"🎳 ಬೌಲಿಂಗ್ ಪಿನ್‌ಗಳು (ತ್ರಿಭುಜ)","ex.chess":"♟️ ಚದುರಂಗದ ಹಲಗೆ (ವರ್ಗ ಸಂಖ್ಯೆಗಳು)","ex.sugar":"🧊 ಸಕ್ಕರೆ ಘನಗಳು (ಘನ ಸಂಖ್ಯೆಗಳು)",
  "ex.paper":"📄 ಕಾಗದ ಮಡಿಸುವುದು (2 ರ ಘಾತಗಳು)","ex.stairs":"🪜 ಮೆಟ್ಟಿಲು ಹತ್ತುವುದು (ವಿರಹಾಂಕ)","ex.rangoli":"🪔 ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ ರಂಗೋಲಿ","ex.hanoi":"🗼 ಹನೋಯ್ ಗೋಪುರ",
  "m0":"ಬೆಸ ಸಂಖ್ಯೆಗಳು","m1":"ತ್ರಿಭುಜ ಸಂಖ್ಯೆಗಳು","m2":"ವರ್ಗ ಸಂಖ್ಯೆಗಳು","m3":"ಘನ ಸಂಖ್ಯೆಗಳು","m4":"2 ರ ಘಾತಗಳು","m5":"ವಿರಹಾಂಕ–ಫಿಬೊನಾಚಿ ಸಂಖ್ಯೆಗಳು","m6":"ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ ತ್ರಿಭುಜ","m7":"ಕೋಖ್ ಹಿಮಕಣ","m8":"ಹನೋಯ್ ಗೋಪುರ",
  "v.seq":"ಅನುಕ್ರಮ","v.term":"ಪದ n","v.next":"ಮುಂದಿನ ಪದ","v.rec":"ಹಂತ ನಿಯಮ","v.exp":"ನೇರ ನಿಯಮ","v.sum":"ಇಲ್ಲಿಯವರೆಗಿನ ಮೊತ್ತ","v.area":"ಉಳಿದ ಛಾಯೆಯ ವಿಸ್ತೀರ್ಣ",
  "t1":"ಪದ {n} = {v}. ಹಂತ ನಿಯಮ: {rec}. ನೇರ ನಿಯಮ: {exp}.",
  "odd.t2":"ಬೆಸ ಸಂಖ್ಯೆಗಳು 2 ರಂತೆ ಏರುತ್ತವೆ. L-ಆಕಾರದ ಪದರಗಳಾಗಿ ಇಟ್ಟರೆ ಯಾವಾಗಲೂ ಚೌಕ ತುಂಬುತ್ತದೆ: 1 + 3 + … + {v} = {sq}.",
  "odd.t3":"ಕೇಳಿ: ಬೆಸ + ಬೆಸ ಸಮವೇ ಬೆಸವೇ? (ಸಮ.) ಬೆಸ + ಸಮ? (ಬೆಸ.)",
  "odd.t4":"ತೋಟದ ಹಾದಿ: ಚೌಕಾಕಾರದ ಮಡಿಯ ಸುತ್ತ ಪ್ರತಿ ಹೊಸ L-ಆಕಾರದ ಸಾಲಿನಲ್ಲಿ 1, 3, 5, 7 … ಹಾಸುಗಲ್ಲುಗಳು.",
  "tri.t2":"ತ್ರಿಭುಜ ಸಂಖ್ಯೆಗಳು 1, 2, 3, … ಕೂಡಿಸುತ್ತವೆ; ಎರಡು ಪ್ರತಿಗಳು {n} × {n1} ಆಯತವಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ Tₙ = n(n + 1) ÷ 2.",
  "tri.t3":"ಕೇಳಿ: ಪಕ್ಕದ ಎರಡು ತ್ರಿಭುಜ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿಸಿ, 3 + 6 ಅಥವಾ 6 + 10. ಏನು ಸಿಗುತ್ತದೆ? (ಒಂದು ವರ್ಗ ಸಂಖ್ಯೆ.)",
  "tri.t4":"ಬೌಲಿಂಗ್ ಪಿನ್‌ಗಳು (10 = T₄) ಮತ್ತು ಸ್ನೂಕರ್‌ನ ಕೆಂಪು ಚೆಂಡುಗಳು (15 = T₅) ತ್ರಿಭುಜ ಸಂಖ್ಯೆಗಳು.",
  "sq.t2":"ವರ್ಗ ಸಂಖ್ಯೆ ಎಂದರೆ n ರ n ಸಾಲುಗಳು. ಒಂದು ವರ್ಗದಿಂದ ಮುಂದಿನದಕ್ಕೆ 2n − 1 ಹಾಸುಗಲ್ಲುಗಳ L-ಆಕಾರದ ಅಂಚು ಸೇರುತ್ತದೆ.",
  "sq.t3":"ಕೇಳಿ: ಚದುರಂಗದ ಹಲಗೆಯಲ್ಲಿ ಎಲ್ಲ ಗಾತ್ರದ ಚೌಕಗಳು ಎಷ್ಟು? (1² + 2² + … + 8² = 204)",
  "sq.t4":"ನೆಲ, ಚದುರಂಗದ ಹಲಗೆ, ಅಂಚೆಚೀಟಿ ಹಾಳೆಗಳು ಚೌಕ ಜೋಡಣೆಗಳು: {n} ರ {n} ಸಾಲುಗಳು = {v}.",
  "cube.t2":"ಘನ ಸಂಖ್ಯೆ ಎಂದರೆ n × n ನ n ಪದರಗಳು. 1, 8, 27, 64 … ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತವೆ ಏಕೆಂದರೆ ಮೂರೂ ಅಂಚುಗಳು ಬೆಳೆಯುತ್ತವೆ.",
  "cube.t3":"ಕೇಳಿ: 1³ + 2³ + 3³ = ? (36 = 6²: ಘನಗಳ ಮೊತ್ತಗಳು ತ್ರಿಭುಜ ಸಂಖ್ಯೆಗಳ ವರ್ಗಗಳು.)",
  "cube.t4":"ರಾಮಾನುಜನ್ ಟ್ಯಾಕ್ಸಿ ಸಂಖ್ಯೆ: 1729 = 1³ + 12³ = 9³ + 10³, ಎರಡು ಘನಗಳ ಮೊತ್ತವಾಗಿ ಎರಡು ರೀತಿಯಲ್ಲಿ ಬರೆಯಬಹುದಾದ ಅತಿ ಚಿಕ್ಕ ಸಂಖ್ಯೆ.",
  "pow.t2":"ಪ್ರತಿ ಮಡಿಕೆ ಪದರಗಳನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ: 2, 4, 8, … {n} ಮಡಿಕೆಗಳ ನಂತರ 2ⁿ = {v} ಪದರಗಳು.",
  "pow.t3":"ಕೇಳಿ: 1 + 2 + 4 + … (2ⁿ ಹಿಂದಿನ ಪದದವರೆಗೆ) = ? (2ⁿ − 1 = {v1})",
  "pow.t4":"ಕಾಗದ ಮಡಿಸುವುದು: ಒಂದು ಹಾಳೆಯನ್ನು 7 ಬಾರಿಗಿಂತ ಹೆಚ್ಚು ಮಡಿಸುವುದು ತುಂಬಾ ಕಷ್ಟ, ಏಕೆಂದರೆ 2⁷ = 128 ಪದರಗಳು.",
  "fib.t2":"ವಿರಹಾಂಕ (ಸುಮಾರು ಕ್ರಿ.ಶ. 700) ಲಘು (1 ಮಾತ್ರೆ) ಮತ್ತು ಗುರು (2 ಮಾತ್ರೆ) ಅಕ್ಷರಗಳಿಂದಾದ ಛಂದಸ್ಸಿನ ಲಯಗಳನ್ನು ಎಣಿಸಿದರು: ಪ್ರತಿ ಎಣಿಕೆ ಹಿಂದಿನ ಎರಡರ ಮೊತ್ತ.",
  "fib.t3":"ಕೇಳಿ: ಒಮ್ಮೆಗೆ 1 ಅಥವಾ 2 ಮೆಟ್ಟಿಲು ಹತ್ತುತ್ತ {n} ಮೆಟ್ಟಿಲುಗಳನ್ನು ಎಷ್ಟು ರೀತಿಯಲ್ಲಿ ಹತ್ತಬಹುದು? ({v})",
  "fib.t4":"ನಂತರ ಫಿಬೊನಾಚಿ ಸಂಖ್ಯೆಗಳೆಂದು ಕರೆದ ಇವು ಸೂರ್ಯಕಾಂತಿ ಬೀಜಗಳ ಸುರುಳಿ ಮತ್ತು ಪೈನ್ ಶಂಕುಗಳಲ್ಲಿ ಕಾಣುತ್ತವೆ.",
  "sier.t2":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಪ್ರತಿ ಛಾಯೆಯ ತ್ರಿಭುಜವನ್ನು 4 ಭಾಗ ಮಾಡಿ ನಡುವಿನದನ್ನು ತೆಗೆಯುತ್ತೇವೆ: ತ್ರಿಭುಜಗಳು ಮೂರರಷ್ಟು, {pc} % ವಿಸ್ತೀರ್ಣ ಉಳಿಯುತ್ತದೆ.",
  "sier.t3":"ಕೇಳಿ: ಹಂತ {n1} ರಲ್ಲಿ ಎಷ್ಟು ಛಾಯೆಯ ತ್ರಿಭುಜಗಳು? ({v3})",
  "sier.t4":"ರಂಗೋಲಿ ಮತ್ತು ಕೌದಿ ವಿನ್ಯಾಸಗಳು ತನ್ನನ್ನೇ ಪುನರಾವರ್ತಿಸುವ ಈ ಭಿನ್ನಾಕೃತಿಯನ್ನು ಬಳಸುತ್ತವೆ: ಸಣ್ಣ ಭಾಗ ಇಡೀ ಚಿತ್ರದಂತೆಯೇ ಕಾಣುತ್ತದೆ.",
  "koch.t2":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಪ್ರತಿ ಬಾಹುವಿನ ಬದಲು ಮೂರನೇ ಒಂದು ಉದ್ದದ 4 ಬಾಹುಗಳು ಬರುತ್ತವೆ: ಸುತ್ತಳತೆ ಪ್ರತಿ ಹಂತದಲ್ಲಿ 4/3 ರಷ್ಟು ಬೆಳೆಯುತ್ತದೆ, ಆದರೆ ವಿಸ್ತೀರ್ಣ ಮಿತಿಯಲ್ಲೇ ಇರುತ್ತದೆ.",
  "koch.t3":"ಕೇಳಿ: ಹಂತ {n1} ರಲ್ಲಿ ಎಷ್ಟು ಬಾಹುಗಳು? ({v4})",
  "koch.t4":"ಕರಾವಳಿಗಳು ಮತ್ತು ಹಿಮಕಣಗಳು ಹೀಗೆಯೇ ಒರಟು: ಹತ್ತಿರದಿಂದ ನೋಡಿದರೆ ಇನ್ನಷ್ಟು ವಿವರ ಕಾಣುತ್ತದೆ.",
  "hanoi.t2":"n ತಟ್ಟೆಗಳನ್ನು ಸರಿಸಲು: n − 1 ತಟ್ಟೆಗಳನ್ನು ಪಕ್ಕಕ್ಕೆ, ದೊಡ್ಡದನ್ನು ಸರಿಸಿ, n − 1 ಅನ್ನು ಅದರ ಮೇಲೆ ತನ್ನಿ. ಆದ್ದರಿಂದ Mₙ = 2 × Mₙ₋₁ + 1.",
  "hanoi.t3":"ಕೇಳಿ: ಒಂದು ತಟ್ಟೆ ಹೆಚ್ಚಾದರೆ ನಡೆಗಳು ಎರಡರಷ್ಟಾಗಿ 1 ಹೆಚ್ಚುತ್ತವೆ. {n1} ತಟ್ಟೆಗಳಿಗೆ ಎಷ್ಟು? ({v2})",
  "hanoi.t4":"ದಂತಕಥೆ: 64 ಚಿನ್ನದ ತಟ್ಟೆಗಳನ್ನು ಸರಿಸಲು 2⁶⁴ − 1 ನಡೆಗಳು ಬೇಕು, ವಿಶ್ವದ ವಯಸ್ಸಿಗಿಂತ ಎಷ್ಟೋ ಹೆಚ್ಚು.",
  "Q.odd":"{n}ನೇ ಬೆಸ ಸಂಖ್ಯೆ ಯಾವುದು, ಮೊದಲ {n} ಬೆಸ ಸಂಖ್ಯೆಗಳ ಮೊತ್ತ ಎಷ್ಟು?","S.odd":"ಬೆಸ ಸಂಖ್ಯೆಗಳು 2n − 1; ಅವುಗಳ L-ಆಕಾರದ ಪದರಗಳು n × n ಚೌಕ ತುಂಬುತ್ತವೆ","A.odd":"{v}; ಮೊತ್ತ {sq}",
  "Q.tri":"{n}ನೇ ತ್ರಿಭುಜ ಸಂಖ್ಯೆಯಲ್ಲಿ (1, 2, 3, … ಸಾಲುಗಳು) ಎಷ್ಟು ಚುಕ್ಕೆಗಳು?","S.tri":"ಎರಡು ಪ್ರತಿಗಳು n × (n + 1) ಆಯತವಾಗುತ್ತವೆ","A.tri":"{v} ಚುಕ್ಕೆಗಳು",
  "Q.sq":"{n}ನೇ ವರ್ಗ ಸಂಖ್ಯೆಗೆ ಎಷ್ಟು ಹಾಸುಗಲ್ಲುಗಳು?","S.sq":"n ಹಾಸುಗಲ್ಲುಗಳ n ಸಾಲುಗಳು","A.sq":"{v} ಹಾಸುಗಲ್ಲುಗಳು",
  "Q.cube":"{n} × {n} × {n} ಘನ ಕಟ್ಟಲು ಎಷ್ಟು ಸಣ್ಣ ಘನಗಳು ಬೇಕು?","S.cube":"n × n ಘನಗಳ n ಪದರಗಳು","A.cube":"{v} ಘನಗಳು",
  "Q.pow":"ಒಂದು ಕಾಗದದ ಹಾಳೆಯನ್ನು {n} ಬಾರಿ ಅರ್ಧಕ್ಕೆ ಮಡಿಸಲಾಗಿದೆ. ಎಷ್ಟು ಪದರಗಳು?","S.pow":"ಪ್ರತಿ ಮಡಿಕೆ ಪದರಗಳನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ","A.pow":"{v} ಪದರಗಳು",
  "Q.fib":"ಒಮ್ಮೆಗೆ 1 ಅಥವಾ 2 ಮೆಟ್ಟಿಲು ಹತ್ತುತ್ತ {n} ಮೆಟ್ಟಿಲುಗಳನ್ನು ಎಷ್ಟು ರೀತಿಯಲ್ಲಿ ಹತ್ತಬಹುದು?","S.fib":"ಕೊನೆಯ ಹೆಜ್ಜೆ 1 ಅಥವಾ 2 ಮೆಟ್ಟಿಲು, ಆದ್ದರಿಂದ ರೀತಿಗಳು(n) = ರೀತಿಗಳು(n − 1) + ರೀತಿಗಳು(n − 2)","A.fib":"{v} ರೀತಿಗಳು",
  "Q.sier":"ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ ತ್ರಿಭುಜದ ಹಂತ {n} ರಲ್ಲಿ ಎಷ್ಟು ಛಾಯೆಯ ತ್ರಿಭುಜಗಳಿವೆ?","S.sier":"ಪ್ರತಿ ಹಂತ ಛಾಯೆಯ ತ್ರಿಭುಜಗಳನ್ನು ಮೂರರಷ್ಟು ಮಾಡುತ್ತದೆ","A.sier":"{v} ತ್ರಿಭುಜಗಳು",
  "Q.koch":"ಹಂತ {n} ರಲ್ಲಿ ಕೋಖ್ ಹಿಮಕಣಕ್ಕೆ ಎಷ್ಟು ಬಾಹುಗಳು?","S.koch":"ಪ್ರತಿ ಬಾಹು 4 ಬಾಹುಗಳಾಗುತ್ತದೆ","A.koch":"{v} ಬಾಹುಗಳು",
  "Q.hanoi":"{n} ತಟ್ಟೆಗಳ ಹನೋಯ್ ಗೋಪುರ ಬಿಡಿಸಲು ಕನಿಷ್ಠ ಎಷ್ಟು ನಡೆಗಳು?","S.hanoi":"Mₙ = 2 × Mₙ₋₁ + 1, M₁ = 1 ರಿಂದ","A.hanoi":"{v} ನಡೆಗಳು",
  "q3":"ಒಂದು ಅನುಕ್ರಮ {s}, … ಎಂದು ಆರಂಭವಾಗುತ್ತದೆ. ಮುಂದಿನ ಪದ ಮತ್ತು 20ನೇ ಪದ ಕಂಡುಹಿಡಿಯಿರಿ.","s3a":"ಪ್ರತಿ ಬಾರಿ ಪದಗಳು {d} ಏರುತ್ತವೆ","a3":"ಮುಂದಿನದು {x}; 20ನೇ ಪದ = {y}",
  "q4":"1 + 3 + 5 + … + {L} (ಮೊದಲ {k} ಬೆಸ ಸಂಖ್ಯೆಗಳು) ಎಷ್ಟು?","s4a":"ಮೊದಲ {k} ಬೆಸ ಸಂಖ್ಯೆಗಳು {k} × {k} ಚೌಕ ತುಂಬುತ್ತವೆ",
  "c.layer":"ಹೊಸ ಪದರ: {v}","c.fold":"{n} ಮಡಿಕೆ → {v} ಪದರ","c.stage":"ಹಂತ {n}","c.move":"ನಡೆ {k} / {v}","c.term":"ಪದ {n} = {v}"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; patw = route boost; m0…m8 = sequence words read by parse
kw:{
  en:{law:["number pattern", "growing pattern", "triangular number", "powers of 2", "virahanka", "fibonacci", "sierpinski", "koch", "snowflake", "tower of hanoi", "fractal", "dot pattern", "next term"],
    ex:{garden:["odd number","garden path","l-shaped"],bowling:["triangular","bowling","pins"],chess:["square number","chessboard","chess"],sugar:["cube number","sugar cube","cubes stacked"],
      paper:["powers of 2","fold","folding paper","doubling"],stairs:["virahanka","fibonacci","stairs","1 or 2 steps"],rangoli:["sierpinski","rangoli","fractal"],hanoi:["hanoi","disks","discs"]},
    param:{n:["stage"]},
    patw:["number pattern", "growing pattern", "triangular number", "powers of 2", "virahanka", "fibonacci", "sierpinski", "koch", "snowflake", "hanoi", "fractal", "odd numbers"],
    m0:["odd number"],m1:["triangular"],m2:["square number","chessboard"],m3:["cube number","sugar cube"],m4:["powers of 2","fold","doubling"],m5:["virahanka","fibonacci","stairs"],m6:["sierpinski","rangoli"],m7:["koch","snowflake"],m8:["hanoi"]},
  es:{law:["patrón numérico", "patrones de números", "número triangular", "números triangulares", "potencias de 2", "virahanka", "fibonacci", "sierpinski", "koch", "copo de nieve", "hanói", "fractal"],
    ex:{garden:["impares","jardín"],bowling:["triangulares","bolos"],chess:["cuadrados","ajedrez"],sugar:["cúbicos","azúcar"],paper:["potencias de 2","doblar","papel"],stairs:["virahanka","fibonacci","escalon","escalera"],rangoli:["sierpinski","rangoli"],hanoi:["hanói","hanoi","discos"]},
    param:{n:["etapa"]},
    patw:["patrón numérico", "patrones de números", "triangulares", "potencias de 2", "virahanka", "sierpinski", "koch", "hanói", "fractal"],
    m0:["impares"],m1:["triangular"],m2:["cuadrados","ajedrez"],m3:["cúbicos","azúcar"],m4:["potencias de 2","doblar"],m5:["virahanka","fibonacci","escalon"],m6:["sierpinski"],m7:["koch","copo de nieve"],m8:["hanói","hanoi"]},
  hi:{law:["संख्या पैटर्न", "त्रिकोणीय संख्या", "2 की घात", "विरहांक", "फ़िबोनाची", "सियरपिंस्की", "कॉख", "हनोई"],
    ex:{garden:["विषम संख्या","बगीच"],bowling:["त्रिकोणीय","बॉलिंग"],chess:["वर्ग संख्या","शतरंज"],sugar:["घन संख्या","चीनी"],paper:["2 की घात","मोड़","कागज़"],stairs:["विरहांक","फ़िबोनाची","सीढ़ि"],rangoli:["सियरपिंस्की","रंगोली"],hanoi:["हनोई","चकति"]},
    param:{n:["चरण"]},
    patw:["संख्या पैटर्न", "त्रिकोणीय", "2 की घात", "विरहांक", "सियरपिंस्की", "कॉख", "हनोई"],
    m0:["विषम संख्या"],m1:["त्रिकोणीय"],m2:["वर्ग संख्या","शतरंज"],m3:["घन संख्या"],m4:["2 की घात","मोड़"],m5:["विरहांक","फ़िबोनाची","सीढ़ि"],m6:["सियरपिंस्की"],m7:["कॉख","हिमकण"],m8:["हनोई"]},
  te:{law:["సంఖ్యా అమరిక", "త్రిభుజ సంఖ్య", "2 ఘాత", "విరహాంక", "ఫిబొనాచి", "సియర్‌పిన్‌స్కీ", "కోఖ్", "హనోయ్"],
    ex:{garden:["బేసి సంఖ్య","తోట"],bowling:["త్రిభుజ సంఖ్య","బౌలింగ్"],chess:["వర్గ సంఖ్య","చదరంగ"],sugar:["ఘన సంఖ్య","చక్కెర"],paper:["2 ఘాత","మడత","కాగిత"],stairs:["విరహాంక","ఫిబొనాచి","మెట్ల"],rangoli:["సియర్‌పిన్‌స్కీ","ముగ్గు"],hanoi:["హనోయ్","పళ్లే"]},
    param:{n:["దశ"]},
    patw:["సంఖ్యా అమరిక", "త్రిభుజ సంఖ్య", "2 ఘాత", "విరహాంక", "సియర్‌పిన్‌స్కీ", "కోఖ్", "హనోయ్"],
    m0:["బేసి సంఖ్య"],m1:["త్రిభుజ సంఖ్య"],m2:["వర్గ సంఖ్య","చదరంగ"],m3:["ఘన సంఖ్య"],m4:["2 ఘాత","మడత"],m5:["విరహాంక","ఫిబొనాచి","మెట్ల"],m6:["సియర్‌పిన్‌స్కీ"],m7:["కోఖ్","మంచు ముక్క"],m8:["హనోయ్"]},
  ta:{law:["எண் அமைப்பு", "முக்கோண எண்", "2-இன் அடுக்கு", "விரகாங்க", "ஃபிபனாச்சி", "சியர்பின்ஸ்கி", "கோக்", "ஹனோய்"],
    ex:{garden:["ஒற்றை எண்","தோட்ட"],bowling:["முக்கோண எண்","பந்துருட்டு"],chess:["வர்க்க எண்","சதுரங்க"],sugar:["கன எண்","சர்க்கரை"],paper:["2-இன் அடுக்கு","மடி","காகித"],stairs:["விரகாங்க","ஃபிபனாச்சி","படிகள் ஏற"],rangoli:["சியர்பின்ஸ்கி","கோலம்"],hanoi:["ஹனோய்","வட்டு"]},
    param:{n:["நிலை"]},
    patw:["எண் அமைப்பு", "முக்கோண எண்", "2-இன் அடுக்கு", "விரகாங்க", "சியர்பின்ஸ்கி", "கோக்", "ஹனோய்"],
    m0:["ஒற்றை எண்"],m1:["முக்கோண எண்"],m2:["வர்க்க எண்","சதுரங்க"],m3:["கன எண்"],m4:["2-இன் அடுக்கு","மடி"],m5:["விரகாங்க","ஃபிபனாச்சி","படிகள் ஏற"],m6:["சியர்பின்ஸ்கி"],m7:["கோக்","பனித்துகள்"],m8:["ஹனோய்"]},
  kn:{law:["ಸಂಖ್ಯಾ ಮಾದರಿ", "ತ್ರಿಭುಜ ಸಂಖ್ಯೆ", "2 ರ ಘಾತ", "ವಿರಹಾಂಕ", "ಫಿಬೊನಾಚಿ", "ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ", "ಕೋಖ್", "ಹನೋಯ್"],
    ex:{garden:["ಬೆಸ ಸಂಖ್ಯೆ","ತೋಟ"],bowling:["ತ್ರಿಭುಜ ಸಂಖ್ಯೆ","ಬೌಲಿಂಗ್"],chess:["ವರ್ಗ ಸಂಖ್ಯೆ","ಚದುರಂಗ"],sugar:["ಘನ ಸಂಖ್ಯೆ","ಸಕ್ಕರೆ"],paper:["2 ರ ಘಾತ","ಮಡಿಸ","ಕಾಗದ"],stairs:["ವಿರಹಾಂಕ","ಫಿಬೊನಾಚಿ","ಮೆಟ್ಟಿಲು"],rangoli:["ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ","ರಂಗೋಲಿ"],hanoi:["ಹನೋಯ್","ತಟ್ಟೆ"]},
    param:{n:["ಹಂತ"]},
    patw:["ಸಂಖ್ಯಾ ಮಾದರಿ", "ತ್ರಿಭುಜ ಸಂಖ್ಯೆ", "2 ರ ಘಾತ", "ವಿರಹಾಂಕ", "ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ", "ಕೋಖ್", "ಹನೋಯ್"],
    m0:["ಬೆಸ ಸಂಖ್ಯೆ"],m1:["ತ್ರಿಭುಜ ಸಂಖ್ಯೆ"],m2:["ವರ್ಗ ಸಂಖ್ಯೆ","ಚದುರಂಗ"],m3:["ಘನ ಸಂಖ್ಯೆ","ಸಕ್ಕರೆ"],m4:["2 ರ ಘಾತ","ಮಡಿಸ"],m5:["ವಿರಹಾಂಕ","ಫಿಬೊನಾಚಿ","ಮೆಟ್ಟಿಲು"],m6:["ಸಿಯರ್‌ಪಿನ್‌ಸ್ಕಿ"],m7:["ಕೋಖ್","ಹಿಮಕಣ"],m8:["ಹನೋಯ್"]}
}
});
})(window.TB);
