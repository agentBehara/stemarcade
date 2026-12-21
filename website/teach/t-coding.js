// Coding: variables, loops, conditions, procedures, lists, events, testing — STEM Arcade Teacher Board topic. Tiny programs shown as
// pseudo-code in the board's language and stepped through line by line (nothing typed is ever run). How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='coding', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const marks=(n,k)=>{ const a=[]; for(let i=0;i<n;i++) a.push((k*7+i*23+11)%61+40); return a; };
const PASS=40;
const sid=(n,k)=>'2026-'+String(n).padStart(2,'0')+'-'+String(k).padStart(3,'0');
// a step-by-step trace: [line, variables shown]
function trace(id,r){ const S=[], n=r.n, k=r.k, cap=60;
  if(id==='bill'){ let tot=0; S.push([0,{t:0}]); for(let i=1;i<=n&&S.length<cap;i++){ S.push([1,{i,t:tot}]); tot+=k; S.push([2,{i,t:tot}]); } S.push([3,{t:tot}]); }
  else if(id==='grid'){ let cnt=0; S.push([0,{c:0}]); for(let i=1;i<=n;i++){ S.push([1,{i,c:cnt}]); for(let j=1;j<=n;j++){ const ok=i*j<=k&&i!==j; if(S.length<cap) S.push([3,{i,j,c:cnt}]); if(ok){ cnt++; if(S.length<cap) S.push([4,{i,j,c:cnt}]); } } } S.push([5,{c:cnt}]); }
  else if(id==='func'){ S.push([2,{}]); S.push([0,{w:n,h:k}]); S.push([1,{w:n,h:k}]); S.push([2,{a:n*k}]); S.push([3,{a:n*k,p:2*(n+k)}]); S.push([4,{a:n*k,p:2*(n+k)}]); }
  else if(id==='list'){ const M=r.M; let best=M[0], sum=0; S.push([0,{}]); S.push([1,{b:best,s:0}]); M.forEach((m,i)=>{ S.push([2,{m,b:best,s:sum}]); if(m>best){ best=m; S.push([3,{m,b:best,s:sum}]); } sum+=m; S.push([4,{m,b:best,s:sum}]); }); S.push([5,{b:best,s:sum,a:sum/M.length}]); }
  else if(id==='event'){ let cnt=0; for(let p=1;p<=Math.min(k,30);p++){ S.push([0,{c:cnt}]); cnt++; S.push([1,{c:cnt}]); S.push([2,{c:cnt}]); if(cnt===n){ S.push([3,{c:cnt}]); S.push([4,{c:cnt}]); } } if(!S.length) S.push([0,{c:0}]); }
  else if(id==='text'){ const d=sid(n,k); S.push([0,{y:'2026'}]); S.push([1,{y:'2026',d}]); S.push([2,{d,l:d.length}]); S.push([3,{d,l:d.length,r:d.slice(8,11)}]); }
  else { [0,PASS-1,PASS,PASS+1,100,k].forEach(m=>{ S.push([1,{m}]); S.push([m>PASS?2:3,{m}]); }); }
  return S; }
TB.topic({
id:ID, subj:'math', ord:121, short:'x ← x + 1',
hint:[],
route:[{kw:'cd',s:10}],
formula:'x ← x + k   (×n)   ·   f(a, b)   ·   [ a, b, c … ]',
params:{ n:{l:'p.n',u:'',min:1,max:12,step:1}, k:{l:'p.k',u:'',min:0,max:100,step:1} },
examples:[
  {id:'bill',set:{n:4,k:25}},
  {id:'grid',set:{n:6,k:12}},
  {id:'func',set:{n:8,k:5}},
  {id:'list',set:{n:6,k:3}},
  {id:'event',set:{n:5,k:7}},
  {id:'test',set:{n:3,k:40}},
  {id:'text',set:{n:9,k:25}}
],
calc(p){ const n=Math.round(clamp(+p.n||1,1,12)), k=Math.round(clamp(+p.k||0,0,100)), M=marks(n,k), sum=M.reduce((a,b)=>a+b,0);
  let g=0; for(let i=1;i<=n;i++) for(let j=1;j<=n;j++) if(i*j<=k&&i!==j) g++;
  return {n,k,tot:n*k,g,area:n*k,per:2*(n+k),M,best:Math.max(...M),avg:sum/n,sum,tune:k>=n,pass:k>=PASS,bug:k>PASS}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='bill') return [[tx('p.n'),fmt(r.n)],[tx('v.price'),fmt(r.k)],[tx('c.total'),fmt(r.tot)]];
  if(id==='grid') return [['n',fmt(r.n)],[tx('v.limit'),fmt(r.k)],[tx('c.count'),fmt(r.g)]];
  if(id==='func') return [['w',fmt(r.n)+' m'],['h',fmt(r.k)+' m'],[tx('c.area'),fmt(r.area)+' m²'],[tx('c.per'),fmt(r.per)+' m']];
  if(id==='list') return [[tx('v.len'),fmt(r.n)],[tx('c.marks'),r.M.join(', ')],[tx('c.best'),fmt(r.best)],[tx('c.avg'),fmt(r.avg,1)]];
  if(id==='text'){ const d=sid(r.n,r.k); return [[tx('vn.d'),d],[tx('vn.l'),fmt(d.length)],[tx('vn.r'),d.slice(8,11)]]; }
  if(id==='event') return [[tx('v.goal'),fmt(r.n)],[tx('v.presses'),fmt(r.k)],[tx('v.tune'),tx(r.tune?'yes':'no')]];
  return [[tx('v.mark'),fmt(r.k)],[tx('v.right'),tx(r.pass?'pass':'fail')],[tx('v.buggy'),tx(r.bug?'pass':'fail')]]; },
simple(p,r,ex){ const out=[], f=fmt, id=ex.id, n=r.n, k=r.k, it=(x,a,b)=>`${f(x)} ${x===1?a:b}`;
  const arrowW='In the code, "←" means "put this value into the box".';
  if(id==='bill'){
    out.push(`A shop bill: ${it(n,'item','items')}, each costing ${f(k)}. The program adds them up.`);
    out.push(`A <b>variable</b> is a named box that holds a number; here the box is called total. A <b>loop</b> repeats lines. ${arrowW}`);
    out.push(`total starts at 0. The loop runs ${it(n,'time','times')}, adding ${f(k)} each time: ${Array(Math.min(n,4)).fill(f(k)).join(' + ')}${n>4?' + …':''} = <b>${f(r.tot)}</b>.${k===0?' (Free items: the total stays 0.)':''}`);
    out.push('If we forgot "total ← 0", the box would keep an old value and the bill would be wrong.');
    out.push('Try it: change the count n. Watch the variables table: total grows one step per loop.'); return out; }
  if(id==='grid'){
    out.push(`A ${n} × ${n} multiplication grid. Colour a square only if row × column is at most ${f(k)} and row is not the same as column.`);
    out.push('<b>Nested loops</b>: a loop inside a loop. The outer one picks a row; the inner one visits every column of that row.');
    out.push(`That is ${n} × ${n} = ${n*n} checks. The test uses <b>and</b>: both parts must be true.`);
    out.push(`<b>${it(r.g,'square passes','squares pass')}</b> and ${r.g===1?'gets':'get'} coloured.${r.g===0?' (The limit is too small for any pair.)':''}`);
    out.push('Try it: raise the limit k. More squares pass the test.'); return out; }
  if(id==='func'){
    out.push(`A garden is ${f(n)} m wide and ${f(k)} m long. We want its area and the fence around it.`);
    out.push('A <b>procedure</b> is a named set of steps we write once and use many times. Its inputs (here width and height) are called <b>parameters</b>.');
    out.push(`area(${f(n)}, ${f(k)}) does ${f(n)} × ${f(k)} = <b>${f(r.area)} m²</b>. perimeter(${f(n)}, ${f(k)}) does 2 × (${f(n)} + ${f(k)}) = <b>${f(r.per)} m</b>.${k===0?' (A height of 0 is a line, not a garden: area 0.)':''}`);
    out.push('Any other garden needs only new inputs, not new code.');
    out.push('Try it: change w or h. The same procedure gives new answers.'); return out; }
  if(id==='list'){
    out.push(`A <b>list</b> holds ${it(n,'mark','marks')} in one variable: ${r.M.join(', ')}.`);
    out.push('One loop visits each mark in turn. It keeps the highest so far ("best") and a running total ("sum").');
    out.push(`Highest: <b>${f(r.best)}</b>. Sum: ${f(r.sum)}. Average: ${f(r.sum)} ÷ ${n} ${Math.abs(r.avg*10-Math.round(r.avg*10))<1e-9?'=':'≈'} <b>${f(r.avg,1)}</b>.`);
    out.push('The same loop works for 5 marks or 5,000: no new variables needed.');
    out.push('Try it: change the length n. The list grows, and the loop simply runs more times.'); return out; }
  if(id==='event'){
    out.push(`A button counts presses. When the count reaches ${f(n)}, a tune plays. It has been pressed ${it(k,'time','times')}.`);
    out.push('An <b>event</b> is something that happens, like a press. The program waits, and each event runs a few lines: count ← count + 1 (add 1 to the count).');
    out.push(k>=n?`The count reached ${f(n)}, so <b>the tune plays</b>.`:`The count is only ${f(k)}, less than ${f(n)}, so <b>no tune yet</b>: ${it(n-k,'more press','more presses')} needed.`);
    out.push('Phones, games and smoke alarms all work like this: they react when something happens.');
    out.push('Try it: set the presses equal to the goal. The tune plays exactly then.'); return out; }
  if(id==='test'){
    out.push(`A program says "pass" or "fail" for a test mark. The pass mark is 40 (40 or more passes). The mark here is ${f(k)}.`);
    out.push('A <b>bug</b> is a mistake in code. The program checks "mark > 40" (more than 40), but it should check "mark ≥ 40" (40 or more).');
    out.push(`Correct answer: <b>${r.pass?'pass':'fail'}</b>. The buggy program says: <b>${r.bug?'pass':'fail'}</b>. ${r.pass===r.bug?'They agree here, so this test does not catch the bug.':'They disagree: this test <b>catches the bug</b>!'}`);
    out.push('Good testing tries the edges (39, 40, 41) and extremes (0, 100), not just easy values.');
    out.push(k===40?'Try it: set the mark to 41. Both say pass, so that test would hide the bug.':'Try it: set the mark to exactly 40. That edge case shows the bug.'); return out; }
  const d=sid(n,k);
  out.push(`A school builds a student ID from the year, class ${n} and roll number ${k}: <b>${d}</b>.`);
  out.push('Text in code is called a <b>string</b>. Joining strings with + glues them end to end; class and roll are padded with zeros so every ID has the same length.');
  out.push(`The ID has <b>${d.length} characters</b> (letters, digits and dashes). Characters 9 to 11 give the roll part: <b>${d.slice(8,11)}</b>.`);
  out.push('Taking part of a string like this is called a substring.');
  out.push('Try it: change the roll number. Only the last part of the ID changes.'); return out; },
talk(p,r,ex){ const id=ex.id, o={n:fmt(r.n),k:fmt(r.k),t:fmt(r.tot),g:fmt(r.g),a:fmt(r.area),p:fmt(r.per),b:fmt(r.best),v:fmt(r.avg,1),r:tx(r.pass?'pass':'fail'),w:tx(r.bug?'pass':'fail'),u:tx(r.tune?'yes':'no')};
  if(id==='text'){ const d=sid(r.n,r.k); o.d=d; o.l=fmt(d.length); o.r=d.slice(8,11); }
  return [tx('t1.'+id,o),tx('t2.'+id,o),tx('t3.'+id),tx('t4'),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, T=done?0:t;
  sky(c,W,H);
  label(c,tx('ex.'+id),480,26,THEME.gold,17);
  const S=trace(id,r), si=done?S.length-1:Math.floor(T*1.6)%(S.length+3), st=S[Math.min(si,S.length-1)], ln=st[0], v=st[1];
  // the program
  const L=tx('code.'+id,{n:fmt(r.n),k:fmt(r.k),P:PASS}).split('|');
  c.fillStyle=THEME.panel; rr(c,20,52,450,40+L.length*36,14); c.fill();
  txt(c,tx('c.prog'),40,72,THEME.muted,13,'left');
  L.forEach((s,i)=>{ const y=104+i*36, on=i===ln; if(on){ c.fillStyle='rgba(255,201,77,0.22)'; rr(c,30,y-16,430,32,6); c.fill(); txt(c,'▶',38,y,THEME.gold,14); }
    txt(c,(i+1)+'',62,y,THEME.muted,13,'right'); txt(c,s,74,y,on?THEME.gold:ink,16,'left',380); });
  // variables window
  const vs=Object.entries(v).map(([a,b])=>tx('vn.'+a)+' = '+(typeof b==='number'?fmt(b,b%1?1:0):b));
  readout(c,[tx('c.vars')].concat(vs.length?vs:['—']),490,52);
  const ox=490, oy=250;
  if(id==='bill'){ c.fillStyle='#fffde7'; rr(c,ox,oy,200,270,8); c.fill(); const it=v.i||0, shown=ln===3||done?r.n:it;
    for(let i=0;i<Math.min(shown,8);i++) txt(c,'🛒 '+fmt(r.k),ox+20,oy+24+i*26,'#1e2240',15,'left');
    if(shown>8) txt(c,'…',ox+20,oy+24+8*26,'#1e2240',15,'left');
    c.fillStyle='#1e2240'; c.fillRect(ox+14,oy+236,172,2); txt(c,tx('c.total')+' = '+fmt(v.t),ox+100,oy+254,'#1e2240',16,'center',180); }
  else if(id==='grid'){ const n=r.n, cs=Math.min(36,260/n);
    for(let i=1;i<=n;i++) for(let j=1;j<=n;j++){ const ok=i*j<=r.k&&i!==j, x=ox+(j-1)*cs, y=oy+(i-1)*cs, seen=done||ln===5||(v.i>i)||(v.i===i&&v.j>=j);
      c.fillStyle=ok&&seen?THEME.good:THEME.grid; c.fillRect(x,y,cs-2,cs-2); if(cs>22) txt(c,String(i*j),x+cs/2-1,y+cs/2-1,ok&&seen?'#1e2240':THEME.muted,Math.min(14,cs*0.45)); }
    if(v.i&&v.j&&!done){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.strokeRect(ox+(v.j-1)*cs,oy+(v.i-1)*cs,cs-2,cs-2); } }
  else if(id==='func'){ const sc=Math.min(250/Math.max(1,r.n),200/Math.max(1,r.k),20), w=Math.max(4,r.n*sc), h=Math.max(4,r.k*sc);
    c.fillStyle='#66bb6a'; c.fillRect(ox+10,oy+10,w,h); c.strokeStyle='#8d6e63'; c.lineWidth=4; c.strokeRect(ox+10,oy+10,w,h);
    label(c,'w = '+fmt(r.n)+' m',ox+10+w/2,oy+h+36,ink,14); label(c,'h = '+fmt(r.k)+' m',Math.min(ox+w+60,940),oy+10+h/2,ink,14,'left');
    c.fillStyle=THEME.panel; rr(c,780,oy,170,110,12); c.fill(); txt(c,'📦 '+tx('c.area'),865,oy+24,THEME.vel,14,'center',160); txt(c,'(w, h) → w × h',865,oy+56,ink,14); txt(c,'= '+fmt(r.area),865,oy+86,THEME.good,16); }
  else if(id==='list'){ const bw=Math.min(50,420/r.n);
    r.M.forEach((m,i)=>{ const x=ox+i*bw, hh=m*2, cur=v.m===m&&!done&&ln>=2&&ln<=4; c.fillStyle=m===r.best&&(done||ln===5)?THEME.good:cur?THEME.gold:THEME.vel; c.fillRect(x,oy+240-hh,bw-6,hh); txt(c,String(m),x+bw/2-3,oy+228-hh,ink,13); });
    c.strokeStyle=THEME.force; c.setLineDash([6,6]); c.lineWidth=2; const ya=oy+240-r.avg*2; c.beginPath(); c.moveTo(ox,ya); c.lineTo(ox+r.n*bw,ya); c.stroke(); c.setLineDash([]); label(c,tx('c.avg')+' '+fmt(r.avg,1),Math.min(ox+r.n*bw+50,900),ya,THEME.force,13,'left'); }
  else if(id==='event'){ const pr=!done&&(ln===0||ln===1)&&(Math.floor(T*1.6)%2===0);
    c.fillStyle='#455a64'; rr(c,ox+10,oy+40,120,120,16); c.fill(); c.fillStyle=pr?'#ef5350':'#e57373'; c.beginPath(); c.arc(ox+70,oy+100+(pr?4:0),38,0,7); c.fill(); txt(c,'👆',ox+70,oy+100,'#fff',30);
    c.fillStyle=THEME.panel; rr(c,ox+170,oy+40,150,120,14); c.fill(); txt(c,tx('vn.c'),ox+245,oy+66,THEME.muted,14,'center',140); txt(c,fmt(v.c||0),ox+245,oy+116,THEME.gold,44);
    if(r.tune&&(done||ln>=3)){ const b=done?0:Math.sin(T*6)*6; txt(c,'🎵 🎶',ox+410,oy+90+b,THEME.good,40); } label(c,tx('c.events'),ox+170,oy+200,THEME.muted,13); }
  else if(id==='text'){ const d=sid(r.n,r.k), ch=[...d], show=ln>=1?ch.length:0;
    ch.forEach((q,i)=>{ const x=ox+i*38, y=oy+30, sub=ln>=3&&i>=8&&i<=10; c.fillStyle=sub?THEME.good:i<show?THEME.panel:'rgba(0,0,0,0)'; rr(c,x,y,34,44,6); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1; rr(c,x,y,34,44,6); c.stroke();
      if(i<show) txt(c,q,x+17,y+22,sub?'#1e2240':ink,20); txt(c,String(i+1),x+17,y+60,THEME.muted,11); });
    if(ln>=2) label(c,tx('vn.l')+' = '+d.length,ox+200,oy+120,THEME.vel,15);
    if(ln>=3) label(c,'[9 … 11] → '+d.slice(8,11),ox+8*38+57,oy+160,THEME.good,15);
    txt(c,'"2026" + "-" + "'+String(r.n).padStart(2,'0')+'" + "-" + "'+String(r.k).padStart(3,'0')+'"',ox,oy+220,THEME.gold,15,'left',450); }
  else { const rows=[0,PASS-1,PASS,PASS+1,100,r.k], cx=[ox+10,ox+110,ox+250,ox+390];
    [tx('v.mark'),tx('c.expect'),tx('c.got'),''].forEach((h,i)=>txt(c,h,cx[i],oy-6,THEME.muted,13,'left',130));
    rows.forEach((m,i)=>{ const y=oy+22+i*34, e=m>=PASS, g=m>PASS, bad=e!==g, cur=v.m===m&&!done;
      if(bad){ c.fillStyle='rgba(255,95,168,0.18)'; c.fillRect(ox,y-15,450,30); } if(cur){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(ox,y-15,450,30); }
      txt(c,String(m),cx[0],y,ink,15,'left'); txt(c,tx(e?'pass':'fail'),cx[1],y,ink,15,'left',130); txt(c,tx(g?'pass':'fail'),cx[2],y,bad?THEME.force:ink,15,'left',130); txt(c,bad?'✘ '+tx('c.bug'):'✔',cx[3],y,bad?THEME.force:THEME.good,15,'left',80); }); }
},
problems(p,r,ex){
  const id=ex.id, o={n:fmt(r.n),k:fmt(r.k)}; let cur;
  if(id==='bill') cur={from:true,q:tx('q1.bill',o),steps:[tx('s1.bill',o),`${fmt(r.n)} × ${fmt(r.k)} = ${fmt(r.tot)}`],ans:tx('a1.bill',{t:fmt(r.tot)})};
  else if(id==='grid') cur={from:true,q:tx('q1.grid',o),steps:[tx('s1.grid',o),tx('s1.grid2',{g:fmt(r.g)})],ans:tx('c.count')+' = '+fmt(r.g)};
  else if(id==='func') cur={from:true,q:tx('q1.func',o),steps:[`w = ${fmt(r.n)}, h = ${fmt(r.k)}`,`${fmt(r.n)} × ${fmt(r.k)} = ${fmt(r.area)} ; 2 × (${fmt(r.n)} + ${fmt(r.k)}) = ${fmt(r.per)}`],ans:tx('a1.func',{a:fmt(r.area),p:fmt(r.per)})};
  else if(id==='list') cur={from:true,q:tx('q1.list',{l:r.M.join(', ')}),steps:[tx('s1.list'),`${r.M.join(' + ')} = ${fmt(r.sum)} ; ${fmt(r.sum)} ÷ ${fmt(r.n)} = ${fmt(r.avg,1)}`],ans:tx('a1.list',{b:fmt(r.best),v:fmt(r.avg,1)})};
  else if(id==='text'){ const d=sid(r.n,r.k); cur={from:true,q:tx('q1.text',{n:fmt(r.n),k:fmt(r.k)}),steps:['"2026" + "-" + "'+String(r.n).padStart(2,'0')+'" + "-" + "'+String(r.k).padStart(3,'0')+'" = "'+d+'"',tx('s1.text',{l:fmt(d.length)}),tx('s2.text',{r:d.slice(8,11)})],ans:tx('a1.text',{d,l:fmt(d.length),r:d.slice(8,11)})}; }
  else if(id==='event') cur={from:true,q:tx('q1.event',o),steps:[tx('s1.event',o),r.tune?`${fmt(r.k)} ≥ ${fmt(r.n)}`:`${fmt(r.k)} < ${fmt(r.n)}`],ans:tx(r.tune?'a1.yes':'a1.no',{n:fmt(r.n)})};
  else cur={from:true,q:tx('q1.test',{k:fmt(r.k),P:PASS}),steps:[`${fmt(r.k)} ≥ ${PASS} ? ${r.pass?'✔':'✘'}`,`${fmt(r.k)} > ${PASS} ? ${r.bug?'✔':'✘'}`],ans:tx('a1.test',{r:tx(r.pass?'pass':'fail'),w:tx(r.bug?'pass':'fail')})};
  const x2=pick([2,5,10]), d2=pick([3,4,7]), r2=pick([3,4,5]), tr=[x2]; for(let i=0;i<r2;i++) tr.push(tr[i]+d2);
  const q2={q:tx('q2',{x:x2,d:d2,r:r2}),steps:[tr.join(' → '),tx('s2',{r:r2})],ans:'x = '+tr[r2]};
  const a3=pick([3,4,5]), b3=pick([2,6,7]);
  const q3={q:tx('q3',{a:a3,b:b3}),steps:[tx('s3',{a:a3,b:b3}),`${a3} × ${b3} = ${a3*b3}`],ans:tx('a3',{s:a3*b3})};
  const lo=pick([10,20]), hi=lo+pick([15,25]), xs=[lo-5,lo,lo+5,hi,hi+5], yes=xs.filter(x=>x>lo&&x<hi);
  const q4={q:tx('q4',{a:lo,b:hi,l:xs.join(', ')}),steps:xs.map(x=>`${x}: ${x>lo?'✔':'✘'} · ${x<hi?'✔':'✘'}`),ans:yes.join(', ')};
  const a5=pick([3,4,6]), b5=pick([5,7,10]);
  const q5={q:tx('q5',{a:a5,b:b5}),steps:[`p = ${a5}, q = ${b5}`,`2 × ${a5} + ${b5} = ${2*a5+b5}`],ans:String(2*a5+b5)};
  const l6=pick([6,11,13]), h6=l6+pick([4,6,9]);
  const q6={q:tx('q6',{a:l6,b:h6}),steps:[tx('s6'),`${l6-1}, ${l6}, ${h6}, ${h6+1}`],ans:tx('a6',{a:l6-1,b:l6,c:h6,d:h6+1})};
  // a team project across iterations: parts, roles, documentation, version history
  const pj=pick(['quiz','canteen','library']), n7=pick([3,4]);
  const q7={q:tx('q7.'+pj,{n:n7}),steps:[tx('s7a.'+pj),tx('s7b',{n:n7}),tx('s7c')],ans:tx('a7')};
  const a8=pick([17,23,38,45,100]), b8=pick([2,3,5,7]);
  const q8={q:tx('q8',{a:a8,b:b8}),steps:[`${a8} = ${Math.floor(a8/b8)} × ${b8} + ${a8%b8}`,tx('s8')],ans:`${a8} ${tx('op')} ${b8} = ${a8%b8}`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  setP('n',bare[0].v); if(bare[1]) setP('k',bare[1].v); bare.slice(0,2).forEach(n=>{ n.kind='used'; }); },
tests:[
  ["en","coding a shopping bill: a loop adds 4 items of 25 to the total variable","bill",{"n":4,"k":25}],
  ["en","nested loops: multiplication grid of size 6, compound condition product at most 12","grid",{"n":6,"k":12}],
  ["en","procedure with parameters: area of a garden 8 m by 5 m in code","func",{"n":8,"k":5}],
  ["en","coding a list of marks: 6 marks, find the highest and the average, seed 3","list",{"n":6,"k":3}],
  ["en","event-driven program: when the button is pressed, tune at 5 presses, pressed 7 times","event",{"n":5,"k":7}],
  ["en","testing and debugging a program: test cases, edge case, test 3 cases with mark 40","test",{"n":3,"k":40}],
  ["es","programación: factura de compras, un bucle suma 4 artículos de 25 a la variable total","bill",{"n":4,"k":25}],
  ["es","procedimiento con parámetros: área de un jardín 8 por 5 en código","func",{"n":8,"k":5}],
  ["hi","प्रोग्रामिंग: खरीदारी का बिल, लूप 4 चीज़ें 25 रुपये, चर कुल","bill",{"n":4,"k":25}],
  ["hi","प्रोग्राम का परीक्षण और त्रुटि सुधार: 3 परीक्षण, अंक 40","test",{"n":3,"k":40}],
  ["te","ప్రోగ్రామింగ్ మార్కుల జాబితా: 6, అత్యధికం, సగటు, 3","list",{"n":6,"k":3}],
  ["te","ప్రోగ్రామింగ్ గూడు లూప్‌లు: గుణకార పట్టిక 6, 12","grid",{"n":6,"k":12}],
  ["ta","நிரலாக்கம் நிகழ்வு: பொத்தான் அழுத்தியபோது, 5, 7","event",{"n":5,"k":7}],
  ["ta","நிரலாக்கம் செயல்முறை அளபுருக்கள்: தோட்டப் பரப்பு 8, 5","func",{"n":8,"k":5}],
  ["kn","ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಖರೀದಿ ಬಿಲ್: ಲೂಪ್ 4 ವಸ್ತು 25","bill",{"n":4,"k":25}],
  ["kn","ಪ್ರೋಗ್ರಾಂ ಪರೀಕ್ಷೆ ಮತ್ತು ದೋಷ ಸರಿಪಡಿಸುವಿಕೆ: 3, ಅಂಕ 40","test",{"n":3,"k":40}],
  ["en", "strings in coding: concatenation and substring for a student ID, class 9 roll 25", "text", {"n": 9, "k": 25}],
  ["es", "cadenas: concatenar y subcadena del código de un alumno", "text", {}],
  ["hi", "स्ट्रिंग जोड़ना और उपस्ट्रिंग: विद्यार्थी पहचान कोड", "text", {}],
  ["te", "స్ట్రింగ్ కలపడం, ఉపస్ట్రింగ్: విద్యార్థి గుర్తింపు కోడ్", "text", {}],
  ["ta", "சரங்கள் இணைப்பு, உட்சரம்: மாணவர் அடையாளக் குறியீடு", "text", {}],
  ["kn", "ಸ್ಟ್ರಿಂಗ್ ಜೋಡಣೆ, ಉಪಸ್ಟ್ರಿಂಗ್: ವಿದ್ಯಾರ್ಥಿ ಗುರುತಿನ ಕೋಡ್", "text", {}]
],
i18n:{
 en:{
  "t6":"A bigger project is built by a team over several versions: split it into parts (input, logic, display), give each person a role, write a short README and comments, and keep a version history (v1, v2, v3) that says what changed and why.",
  "q7.quiz":"Your team of {n} will build a class quiz app. Plan it: which parts, who does what, and how will you document and track versions?",
  "q7.canteen":"Your team of {n} will build a canteen order and bill program. Plan it: which parts, who does what, and how will you document and track versions?",
  "q7.library":"Your team of {n} will build a library book-lending program. Plan it: which parts, who does what, and how will you document and track versions?",
  "s7a.quiz":"Parts: question list (data), ask-and-check procedure, score display",
  "s7a.canteen":"Parts: menu list (data), order-and-total procedure, bill display",
  "s7a.library":"Parts: book list (data), lend-and-return procedure, due-date display",
  "s7b":"Roles for {n} people: each part has an owner, one person tests and keeps the README",
  "s7c":"Version history: v1 works for one case, v2 adds checks after testing, v3 adds user feedback; each change is written in the log",
  "a7":"Separate parts with owners, a README and comments, and a dated version log",
  "name":"Coding: Variables, Loops, Conditions & Procedures",
  "fsub":"a variable is a named box that holds a value; ← puts a new value in it; a loop repeats lines; 'if' chooses; a procedure is a named set of steps that takes inputs (parameters)",
  "idea":"A program is an algorithm written so a computer can run it. It keeps values in variables, repeats work with loops, makes choices with conditions, groups steps into procedures that take parameters, stores many values in lists, and reacts to events. Good programmers test with many cases, fix bugs, write comments and ask users for feedback.",
  "p.n":"count n","p.k":"value k",
  "ex.bill":"🛒 Shopping bill: a variable and a loop","ex.grid":"✖️ Multiplication grid: nested loops","ex.func":"📦 A procedure with parameters: garden area","ex.list":"📋 A list of test marks","ex.event":"🔔 Events: when the button is pressed","ex.test":"🧪 Testing and debugging a grade checker",
  "code.bill":"total ← 0|repeat {n} times:|    total ← total + {k}|show total",
  "code.grid":"count ← 0|for i from 1 to {n}:|    for j from 1 to {n}:|        if i × j ≤ {k} and i ≠ j:|            colour square; count ← count + 1|show count",
  "code.func":"define area(w, h): return w × h|define perimeter(w, h): return 2 × (w + h)|a ← area({n}, {k})|p ← perimeter({n}, {k})|show a, p",
  "code.list":"marks ← the list on the right|best ← first mark; sum ← 0|for each m in marks:|    if m > best: best ← m|    sum ← sum + m|average ← sum ÷ {n}",
  "code.event":"when button pressed:|    count ← count + 1|    show count|when count = {n}:|    play a tune",
  "code.test":"define result(mark):|    if mark > {P}: return pass   # bug?|    else: return fail|# should be: mark ≥ {P}",
  "vn.t":"total","vn.i":"i","vn.j":"j","vn.c":"count","vn.w":"w","vn.h":"h","vn.a":"a","vn.p":"p","vn.m":"m","vn.b":"best","vn.s":"sum",
  "v.price":"price of each item","v.limit":"largest product allowed","v.len":"length of the list","v.goal":"presses for the tune","v.presses":"times pressed","v.tune":"tune plays?","v.mark":"mark","v.right":"correct result","v.buggy":"buggy program says",
  "yes":"yes","no":"no","pass":"pass","fail":"fail",
  "t1.bill":"The variable total starts at 0; the loop runs {n} times and adds {k} each time, so total = {t}.",
  "t2.bill":"Give variables clear names (total, price) and the right type: numbers can be added, text is joined. A loop saves writing the same line {n} times.",
  "t3.bill":"Ask: what goes wrong if we forget 'total ← 0' at the start? (The old value is carried over.)",
  "t1.grid":"The outer loop runs {n} times and the inner loop {n} times for each, so {n} × {n} checks. {g} squares pass the test 'i × j ≤ {k} and i ≠ j'.",
  "t2.grid":"'and' needs both parts true, 'or' needs at least one, 'not' flips: the same rules as AND, OR and NOT logic gates.",
  "t3.grid":"Ask: change 'and' to 'or' — will more or fewer squares be coloured? Why?",
  "t1.func":"area(w, h) is written once and called with the inputs {n} and {k}: area = {a} m², perimeter = {p} m.",
  "t2.func":"Procedures break a big program into small named parts (decomposition). Each part can be tested alone and reused in other programs.",
  "t3.func":"Ask: what other procedures could a garden-planning program need? (cost(area, price), seeds(area) …)",
  "t1.list":"The list holds {n} marks. One loop visits each mark: the highest is {b} and the average is {v}.",
  "t2.list":"A list lets one program handle 5 marks or 5000 without new variables. The same loop works for any length.",
  "t3.list":"Ask: how would you count how many marks are above the average?",
  "t1.event":"The program waits; every press is an event that runs 'count ← count + 1'. After {k} presses, does the tune for {n} play? {u}.",
  "t2.event":"Event-driven programs react to input when it happens: a button, a sensor, a timer or a message. Phones, games and smart homes work this way.",
  "t3.event":"Ask: what event could a step counter, a smoke alarm or a school bell use?",
  "t1.test":"For mark {k}, the correct result is '{r}' but the buggy program says '{w}'.",
  "t2.test":"Test normal values, the edges (39, 40, 41) and extremes (0, 100). The bug only shows at exactly 40 — an edge case. Change one thing, test again.",
  "t3.test":"Ask: why write a comment like '# pass mark is 40'? (Others, and you later, can follow, test and fix the program.) Ask a classmate to review your code and try it as a user.",
  "t4":"Programs are built from a few ideas: variables, sequence, selection (if), repetition (loops), procedures, lists and events. Reading a program line by line with a variable table is called tracing.",
  "t5":"Work like a team: plan in pseudo-code, split the program into procedures, write comments, test with many cases, and ask users for feedback before the final version.",
  "q1.bill":"On the board: total starts at 0, and a loop runs {n} times adding {k} each time. What is total at the end?",
  "s1.bill":"each pass adds {k}; the loop runs {n} times",
  "a1.bill":"total = {t}",
  "q1.grid":"On the board: for i and j from 1 to {n}, a square is coloured when i × j ≤ {k} and i ≠ j. How many squares are coloured?",
  "s1.grid":"check every pair (i, j): {n} × {n} pairs",
  "s1.grid2":"pairs that pass both tests: {g}",
  "q1.func":"On the board: area(w, h) returns w × h and perimeter(w, h) returns 2 × (w + h). What do area({n}, {k}) and perimeter({n}, {k}) return?",
  "a1.func":"area = {a} m², perimeter = {p} m",
  "q1.list":"On the board: marks = [{l}]. Trace the loop: what are the highest mark and the average?",
  "s1.list":"keep the biggest value seen so far, and add every mark to sum",
  "a1.list":"highest = {b}; average = {v}",
  "q1.event":"On the board: the tune plays when count reaches {n}. The button is pressed {k} times. Does the tune play?",
  "s1.event":"each press adds 1 to count; compare with {n}",
  "a1.yes":"yes: count reached {n}","a1.no":"no: count never reaches {n}",
  "q1.test":"On the board: a mark of {k} with pass mark {P}. What should the program say, and what does the buggy line 'if mark > {P}' say?",
  "a1.test":"should say '{r}'; buggy program says '{w}'",
  "q2":"Trace: x ← {x}; repeat {r} times: x ← x + {d}. What is x at the end?",
  "s2":"the loop body runs {r} times",
  "q3":"How many stars are printed? for i from 1 to {a}: for j from 1 to {b}: print ★",
  "s3":"the inner loop runs {b} times for each of the {a} outer passes",
  "a3":"{s} stars",
  "q4":"Which of these values make 'x > {a} and x < {b}' true? {l}",
  "q5":"define f(p, q): return 2 × p + q. What does f({a}, {b}) return?",
  "q6":"A program must accept ages from {a} to {b}. Which four test values check the edges?",
  "s6":"test just outside and just inside each end:",
  "a6":"{a} (reject), {b} (accept), {c} (accept), {d} (reject)",
  "c.prog":"program (pseudo-code)","c.vars":"variables","c.total":"total","c.count":"count","c.area":"area","c.per":"perimeter","c.marks":"marks","c.best":"highest","c.avg":"average","c.events":"waiting for events…","c.expect":"should be","c.got":"program says","c.bug":"bug",
  "ex.text":"🪪 Strings: building a student ID code",
  "code.text":"year ← \"2026\"|id ← year + \"-\" + class + \"-\" + roll|len ← length(id)|part ← substring(id, 9, 3)",
  "vn.y":"year",
  "vn.d":"id",
  "vn.l":"length",
  "vn.r":"part",
  "t1.text":"Joining strings with + (concatenation) builds the code {d} from the year, class {n} and roll number {k}. It has {l} characters.",
  "t2.text":"A substring takes part of a string: characters 9 to 11 of {d} give {r}, the roll number. Positions start at 1 here; many languages start at 0.",
  "t3.text":"Ask: what goes wrong if the roll number is not padded with zeros (25 instead of 025)?",
  "t7":"MOD gives the remainder: 17 MOD 5 = 2. Use it to test even or odd (n MOD 2), to wrap clock hours (h MOD 12) and to pick every 3rd item.",
  "t8":"A procedure can return a value to the line that called it: area(w, h) returns w × h. Errors come in three kinds: syntax (breaks the rules, will not run), runtime (crashes while running) and logic (runs but gives a wrong answer).",
  "q1.text":"On the board: the ID joins \"2026\", the class {n} (2 digits) and roll {k} (3 digits) with \"-\". What is the ID, its length, and substring(ID, 9, 3)?",
  "s1.text":"length = {l} characters",
  "s2.text":"characters 9 to 11 → {r}",
  "a1.text":"{d}, length {l}, part {r}",
  "q8":"Work out {a} MOD {b}.",
  "s8":"MOD keeps only the remainder after division",
  "op":"MOD"
 },
 es:{
  "t6":"Un proyecto grande lo construye un equipo en varias versiones: divídelo en partes (entrada, lógica, pantalla), da un papel a cada persona, escribe un LÉAME corto y comentarios, y lleva un historial de versiones (v1, v2, v3) que diga qué cambió y por qué.",
  "q7.quiz":"Tu equipo de {n} hará una app de preguntas para la clase. Planifícala: qué partes, quién hace qué y cómo documentaréis y seguiréis las versiones.",
  "q7.canteen":"Tu equipo de {n} hará un programa de pedidos y cuentas de la cafetería. Planifícalo: qué partes, quién hace qué y cómo documentaréis y seguiréis las versiones.",
  "q7.library":"Tu equipo de {n} hará un programa de préstamo de libros de la biblioteca. Planifícalo: qué partes, quién hace qué y cómo documentaréis y seguiréis las versiones.",
  "s7a.quiz":"Partes: lista de preguntas (datos), procedimiento preguntar y comprobar, pantalla de puntos",
  "s7a.canteen":"Partes: lista del menú (datos), procedimiento pedido y total, pantalla de la cuenta",
  "s7a.library":"Partes: lista de libros (datos), procedimiento prestar y devolver, pantalla de fechas",
  "s7b":"Papeles para {n} personas: cada parte tiene un responsable; una persona prueba y cuida el LÉAME",
  "s7c":"Historial: v1 funciona en un caso, v2 añade comprobaciones tras las pruebas, v3 añade la opinión de los usuarios; cada cambio se anota en el registro",
  "a7":"Partes separadas con responsables, un LÉAME y comentarios, y un registro de versiones con fechas",
  "name":"Programación: variables, bucles, condiciones y procedimientos",
  "fsub":"una variable es una caja con nombre que guarda un valor; ← le pone un valor nuevo; un bucle repite líneas; «si» elige; un procedimiento es un grupo de pasos con nombre que recibe entradas (parámetros)",
  "idea":"Un programa es un algoritmo escrito para que una computadora lo ejecute. Guarda valores en variables, repite trabajo con bucles, decide con condiciones, agrupa pasos en procedimientos con parámetros, guarda muchos valores en listas y reacciona a eventos. Los buenos programadores prueban muchos casos, corrigen errores, escriben comentarios y piden opinión a los usuarios.",
  "p.n":"cantidad n","p.k":"valor k",
  "ex.bill":"🛒 Cuenta de compras: una variable y un bucle","ex.grid":"✖️ Tabla de multiplicar: bucles anidados","ex.func":"📦 Procedimiento con parámetros: área del jardín","ex.list":"📋 Una lista de notas","ex.event":"🔔 Eventos: al pulsar el botón","ex.test":"🧪 Probar y depurar un verificador de notas",
  "code.bill":"total ← 0|repetir {n} veces:|    total ← total + {k}|mostrar total",
  "code.grid":"cuenta ← 0|para i de 1 a {n}:|    para j de 1 a {n}:|        si i × j ≤ {k} y i ≠ j:|            pintar cuadro; cuenta ← cuenta + 1|mostrar cuenta",
  "code.func":"definir área(w, h): devolver w × h|definir perímetro(w, h): devolver 2 × (w + h)|a ← área({n}, {k})|p ← perímetro({n}, {k})|mostrar a, p",
  "code.list":"notas ← la lista de la derecha|mejor ← primera nota; suma ← 0|para cada m en notas:|    si m > mejor: mejor ← m|    suma ← suma + m|promedio ← suma ÷ {n}",
  "code.event":"al pulsar el botón:|    cuenta ← cuenta + 1|    mostrar cuenta|cuando cuenta = {n}:|    tocar una melodía",
  "code.test":"definir resultado(nota):|    si nota > {P}: devolver aprobado   # ¿error?|    si no: devolver reprobado|# debería ser: nota ≥ {P}",
  "vn.t":"total","vn.i":"i","vn.j":"j","vn.c":"cuenta","vn.w":"w","vn.h":"h","vn.a":"a","vn.p":"p","vn.m":"m","vn.b":"mejor","vn.s":"suma",
  "v.price":"precio de cada artículo","v.limit":"producto máximo permitido","v.len":"longitud de la lista","v.goal":"pulsaciones para la melodía","v.presses":"veces pulsado","v.tune":"¿suena la melodía?","v.mark":"nota","v.right":"resultado correcto","v.buggy":"el programa con error dice",
  "yes":"sí","no":"no","pass":"aprobado","fail":"reprobado",
  "t1.bill":"La variable total empieza en 0; el bucle se repite {n} veces y suma {k} cada vez, así que total = {t}.",
  "t2.bill":"Da a las variables nombres claros (total, precio) y el tipo correcto: los números se suman, los textos se unen. Un bucle evita escribir la misma línea {n} veces.",
  "t3.bill":"Pregunta: ¿qué falla si olvidamos «total ← 0» al principio? (Se arrastra el valor anterior.)",
  "t1.grid":"El bucle exterior se repite {n} veces y el interior {n} veces por cada una: {n} × {n} comprobaciones. {g} cuadros cumplen «i × j ≤ {k} y i ≠ j».",
  "t2.grid":"«y» necesita que ambas partes sean verdaderas, «o» al menos una, «no» invierte: las mismas reglas que las puertas lógicas AND, OR y NOT.",
  "t3.grid":"Pregunta: si cambias «y» por «o», ¿se pintan más o menos cuadros? ¿Por qué?",
  "t1.func":"área(w, h) se escribe una vez y se llama con las entradas {n} y {k}: área = {a} m², perímetro = {p} m.",
  "t2.func":"Los procedimientos dividen un programa grande en partes pequeñas con nombre (descomposición). Cada parte se prueba sola y se reutiliza en otros programas.",
  "t3.func":"Pregunta: ¿qué otros procedimientos necesitaría un programa para planear un jardín? (costo(área, precio), semillas(área) …)",
  "t1.list":"La lista tiene {n} notas. Un bucle visita cada nota: la más alta es {b} y el promedio es {v}.",
  "t2.list":"Una lista permite que un programa maneje 5 notas o 5000 sin variables nuevas. El mismo bucle sirve para cualquier longitud.",
  "t3.list":"Pregunta: ¿cómo contarías cuántas notas están por encima del promedio?",
  "t1.event":"El programa espera; cada pulsación es un evento que ejecuta «cuenta ← cuenta + 1». Tras {k} pulsaciones, ¿suena la melodía de {n}? {u}.",
  "t2.event":"Los programas por eventos reaccionan cuando algo ocurre: un botón, un sensor, un temporizador o un mensaje. Teléfonos, juegos y casas inteligentes funcionan así.",
  "t3.event":"Pregunta: ¿qué evento podría usar un podómetro, una alarma de humo o un timbre escolar?",
  "t1.test":"Para la nota {k}, el resultado correcto es «{r}» pero el programa con error dice «{w}».",
  "t2.test":"Prueba valores normales, los bordes (39, 40, 41) y los extremos (0, 100). El error solo aparece justo en 40: un caso límite. Cambia una cosa y vuelve a probar.",
  "t3.test":"Pregunta: ¿para qué escribir un comentario como «# la nota para aprobar es 40»? (Otros, y tú más tarde, pueden seguir, probar y corregir el programa.) Pide a un compañero que revise tu código y lo use.",
  "t4":"Los programas se construyen con pocas ideas: variables, secuencia, selección (si), repetición (bucles), procedimientos, listas y eventos. Leer un programa línea a línea con una tabla de variables se llama rastrear.",
  "t5":"Trabaja en equipo: planifica en pseudocódigo, divide el programa en procedimientos, escribe comentarios, prueba muchos casos y pide la opinión de los usuarios antes de la versión final.",
  "q1.bill":"En la pizarra: total empieza en 0 y un bucle se repite {n} veces sumando {k} cada vez. ¿Cuánto vale total al final?",
  "s1.bill":"cada vuelta suma {k}; el bucle se repite {n} veces",
  "a1.bill":"el total vale {t}",
  "q1.grid":"En la pizarra: para i y j de 1 a {n}, se pinta un cuadro cuando i × j ≤ {k} y i ≠ j. ¿Cuántos cuadros se pintan?",
  "s1.grid":"revisa cada par (i, j): {n} × {n} pares",
  "s1.grid2":"pares que cumplen las dos condiciones: {g}",
  "q1.func":"En la pizarra: área(w, h) devuelve w × h y perímetro(w, h) devuelve 2 × (w + h). ¿Qué devuelven área({n}, {k}) y perímetro({n}, {k})?",
  "a1.func":"área = {a} m², perímetro = {p} m",
  "q1.list":"En la pizarra: notas = [{l}]. Rastrea el bucle: ¿cuál es la nota más alta y el promedio?",
  "s1.list":"guarda el mayor valor visto hasta ahora y suma cada nota",
  "a1.list":"más alta = {b}; promedio = {v}",
  "q1.event":"En la pizarra: la melodía suena cuando cuenta llega a {n}. El botón se pulsa {k} veces. ¿Suena la melodía?",
  "s1.event":"cada pulsación suma 1 a cuenta; compara con {n}",
  "a1.yes":"sí: cuenta llegó a {n}","a1.no":"no: cuenta nunca llega a {n}",
  "q1.test":"En la pizarra: una nota de {k} con aprobado desde {P}. ¿Qué debería decir el programa y qué dice la línea con error «si nota > {P}»?",
  "a1.test":"debería decir «{r}»; el programa con error dice «{w}»",
  "q2":"Rastrea: x ← {x}; repetir {r} veces: x ← x + {d}. ¿Cuánto vale x al final?",
  "s2":"el cuerpo del bucle se ejecuta {r} veces",
  "q3":"¿Cuántas estrellas se imprimen? para i de 1 a {a}: para j de 1 a {b}: imprimir ★",
  "s3":"el bucle interior se repite {b} veces en cada una de las {a} vueltas exteriores",
  "a3":"{s} estrellas",
  "q4":"¿Cuáles de estos valores hacen verdadera «x > {a} y x < {b}»? {l}",
  "q5":"definir f(p, q): devolver 2 × p + q. ¿Qué devuelve f({a}, {b})?",
  "q6":"Un programa debe aceptar edades de {a} a {b}. ¿Qué cuatro valores de prueba revisan los bordes?",
  "s6":"prueba justo fuera y justo dentro de cada extremo:",
  "a6":"{a} (rechazar), {b} (aceptar), {c} (aceptar), {d} (rechazar)",
  "c.prog":"programa (pseudocódigo)","c.vars":"variables","c.total":"total","c.count":"cuenta","c.area":"área","c.per":"perímetro","c.marks":"notas","c.best":"más alta","c.avg":"promedio","c.events":"esperando eventos…","c.expect":"debería ser","c.got":"el programa dice","c.bug":"error",
  "ex.text":"🪪 Cadenas: crear el código de un alumno",
  "code.text":"año ← \"2026\"|cod ← año + \"-\" + curso + \"-\" + lista|lon ← longitud(cod)|parte ← subcadena(cod, 9, 3)",
  "vn.y":"año",
  "vn.d":"cod",
  "vn.l":"longitud",
  "vn.r":"parte",
  "t1.text":"Unir cadenas con + (concatenación) forma el código {d} con el año, el curso {n} y el número de lista {k}. Tiene {l} caracteres.",
  "t2.text":"Una subcadena toma parte de una cadena: los caracteres 9 a 11 de {d} dan {r}, el número de lista. Aquí las posiciones empiezan en 1; muchos lenguajes empiezan en 0.",
  "t3.text":"Pregunta: ¿qué falla si el número de lista no se rellena con ceros (25 en vez de 025)?",
  "t7":"RESTO da el resto: 17 RESTO 5 = 2. Sirve para saber si es par o impar (n RESTO 2), para dar la vuelta a las horas (h RESTO 12) y para elegir cada 3.er elemento.",
  "t8":"Un procedimiento puede devolver un valor a la línea que lo llamó: área(a, h) devuelve a × h. Hay tres tipos de errores: de sintaxis (rompe las reglas, no arranca), de ejecución (se bloquea al correr) y lógicos (corre pero da una respuesta errónea).",
  "q1.text":"En la pizarra: el código une \"2026\", el curso {n} (2 cifras) y la lista {k} (3 cifras) con \"-\". ¿Cuál es el código, su longitud y subcadena(código, 9, 3)?",
  "s1.text":"longitud = {l} caracteres",
  "s2.text":"caracteres 9 a 11 → {r}",
  "a1.text":"{d}, longitud {l}, parte {r}",
  "q8":"Calcula {a} RESTO {b}.",
  "s8":"RESTO guarda solo el resto de la división",
  "op":"RESTO"
 },
 hi:{
  "t6":"बड़ा प्रोजेक्ट एक टीम कई संस्करणों में बनाती है: उसे हिस्सों (इनपुट, तर्क, प्रदर्शन) में बाँटो, हर व्यक्ति को भूमिका दो, छोटा परिचय-पत्र और टिप्पणियाँ लिखो, और संस्करण इतिहास (v1, v2, v3) रखो जिसमें लिखा हो कि क्या और क्यों बदला।",
  "q7.quiz":"तुम्हारी {n} लोगों की टीम कक्षा के लिए प्रश्नोत्तरी ऐप बनाएगी। योजना बनाओ: कौन-से हिस्से, कौन क्या करेगा, और दस्तावेज़ व संस्करण कैसे रखोगे?",
  "q7.canteen":"तुम्हारी {n} लोगों की टीम कैंटीन के ऑर्डर और बिल का प्रोग्राम बनाएगी। योजना बनाओ: कौन-से हिस्से, कौन क्या करेगा, और दस्तावेज़ व संस्करण कैसे रखोगे?",
  "q7.library":"तुम्हारी {n} लोगों की टीम पुस्तकालय में किताबें देने का प्रोग्राम बनाएगी। योजना बनाओ: कौन-से हिस्से, कौन क्या करेगा, और दस्तावेज़ व संस्करण कैसे रखोगे?",
  "s7a.quiz":"हिस्से: प्रश्नों की सूची (डेटा), पूछो-और-जाँचो प्रक्रिया, अंक प्रदर्शन",
  "s7a.canteen":"हिस्से: मेन्यू सूची (डेटा), ऑर्डर-और-कुल प्रक्रिया, बिल प्रदर्शन",
  "s7a.library":"हिस्से: किताबों की सूची (डेटा), देना-और-लौटाना प्रक्रिया, तारीख प्रदर्शन",
  "s7b":"{n} लोगों की भूमिकाएँ: हर हिस्से का एक ज़िम्मेदार, एक व्यक्ति जाँच करे और परिचय-पत्र सँभाले",
  "s7c":"संस्करण इतिहास: v1 एक स्थिति में चले, v2 जाँच के बाद सुधार जोड़े, v3 उपयोगकर्ताओं की राय जोड़े; हर बदलाव लॉग में लिखा जाए",
  "a7":"ज़िम्मेदारों वाले अलग हिस्से, परिचय-पत्र और टिप्पणियाँ, और तारीख वाला संस्करण लॉग",
  "name":"प्रोग्रामिंग: चर, लूप, शर्तें और प्रक्रियाएँ",
  "fsub":"चर एक नाम वाला डिब्बा है जिसमें मान रहता है; ← उसमें नया मान रखता है; लूप पंक्तियाँ दोहराता है; 'यदि' चुनता है; प्रक्रिया नाम वाले चरणों का समूह है जो इनपुट (प्राचल) लेता है",
  "idea":"प्रोग्राम ऐसा एल्गोरिदम है जिसे कंप्यूटर चला सके। यह मान चरों में रखता है, लूप से काम दोहराता है, शर्तों से चुनता है, चरणों को प्राचल लेने वाली प्रक्रियाओं में बाँटता है, कई मान सूचियों में रखता है और घटनाओं पर प्रतिक्रिया करता है। अच्छे प्रोग्रामर कई स्थितियों से परखते हैं, त्रुटियाँ सुधारते हैं, टिप्पणियाँ लिखते हैं और उपयोगकर्ताओं से राय लेते हैं।",
  "p.n":"गिनती n","p.k":"मान k",
  "ex.bill":"🛒 खरीदारी का बिल: एक चर और एक लूप","ex.grid":"✖️ गुणन ग्रिड: लूप के अंदर लूप","ex.func":"📦 प्राचल वाली प्रक्रिया: बगीचे का क्षेत्रफल","ex.list":"📋 परीक्षा अंकों की सूची","ex.event":"🔔 घटनाएँ: जब बटन दबे","ex.test":"🧪 अंक जाँचने वाले प्रोग्राम का परीक्षण और त्रुटि सुधार",
  "code.bill":"कुल ← 0|{n} बार दोहराओ:|    कुल ← कुल + {k}|कुल दिखाओ",
  "code.grid":"गिनती ← 0|i = 1 से {n} तक:|    j = 1 से {n} तक:|        यदि i × j ≤ {k} और i ≠ j:|            खाना रँगो; गिनती ← गिनती + 1|गिनती दिखाओ",
  "code.func":"परिभाषा क्षेत्रफल(w, h): लौटाओ w × h|परिभाषा परिमाप(w, h): लौटाओ 2 × (w + h)|a ← क्षेत्रफल({n}, {k})|p ← परिमाप({n}, {k})|a, p दिखाओ",
  "code.list":"अंक ← दाईं ओर की सूची|सबसे_बड़ा ← पहला अंक; योग ← 0|अंकों में हर m के लिए:|    यदि m > सबसे_बड़ा: सबसे_बड़ा ← m|    योग ← योग + m|औसत ← योग ÷ {n}",
  "code.event":"जब बटन दबे:|    गिनती ← गिनती + 1|    गिनती दिखाओ|जब गिनती = {n}:|    धुन बजाओ",
  "code.test":"परिभाषा परिणाम(अंक):|    यदि अंक > {P}: लौटाओ उत्तीर्ण   # त्रुटि?|    वरना: लौटाओ अनुत्तीर्ण|# होना चाहिए: अंक ≥ {P}",
  "vn.t":"कुल","vn.i":"i","vn.j":"j","vn.c":"गिनती","vn.w":"w","vn.h":"h","vn.a":"a","vn.p":"p","vn.m":"m","vn.b":"सबसे बड़ा","vn.s":"योग",
  "v.price":"हर चीज़ का दाम","v.limit":"अधिकतम गुणनफल","v.len":"सूची की लंबाई","v.goal":"धुन के लिए दबाव","v.presses":"कितनी बार दबा","v.tune":"धुन बजेगी?","v.mark":"अंक","v.right":"सही परिणाम","v.buggy":"त्रुटि वाला प्रोग्राम कहता है",
  "yes":"हाँ","no":"नहीं","pass":"उत्तीर्ण","fail":"अनुत्तीर्ण",
  "t1.bill":"चर कुल 0 से शुरू होता है; लूप {n} बार चलता है और हर बार {k} जोड़ता है, इसलिए कुल = {t}।",
  "t2.bill":"चरों को साफ़ नाम दो (कुल, दाम) और सही प्रकार: संख्याएँ जुड़ती हैं, पाठ आपस में जुड़ता है। लूप से एक ही पंक्ति {n} बार लिखनी नहीं पड़ती।",
  "t3.bill":"पूछो: शुरू में 'कुल ← 0' भूल जाएँ तो क्या गड़बड़ होगी? (पुराना मान साथ आ जाएगा।)",
  "t1.grid":"बाहरी लूप {n} बार और भीतरी लूप हर बार {n} बार चलता है: {n} × {n} जाँचें। {g} खाने 'i × j ≤ {k} और i ≠ j' पर खरे उतरते हैं।",
  "t2.grid":"'और' में दोनों भाग सही चाहिए, 'या' में कम से कम एक, 'नहीं' उलट देता है: वही नियम जो तर्क द्वार एंड, ऑर, नॉट के हैं।",
  "t3.grid":"पूछो: 'और' को 'या' कर दें तो ज़्यादा खाने रँगेंगे या कम? क्यों?",
  "t1.func":"क्षेत्रफल(w, h) एक बार लिखा और इनपुट {n} और {k} से बुलाया: क्षेत्रफल = {a} m², परिमाप = {p} m।",
  "t2.func":"प्रक्रियाएँ बड़े प्रोग्राम को नाम वाले छोटे भागों में बाँटती हैं (विघटन)। हर भाग अलग से परखा जा सकता है और दूसरे प्रोग्रामों में फिर इस्तेमाल हो सकता है।",
  "t3.func":"पूछो: बगीचे की योजना वाले प्रोग्राम को और कौन-सी प्रक्रियाएँ चाहिए? (लागत(क्षेत्रफल, दाम), बीज(क्षेत्रफल) …)",
  "t1.list":"सूची में {n} अंक हैं। एक लूप हर अंक पर जाता है: सबसे बड़ा {b} और औसत {v} है।",
  "t2.list":"सूची से एक ही प्रोग्राम 5 अंक या 5000 अंक बिना नए चरों के सँभाल लेता है। वही लूप किसी भी लंबाई पर चलता है।",
  "t3.list":"पूछो: औसत से ऊपर कितने अंक हैं, यह कैसे गिनोगे?",
  "t1.event":"प्रोग्राम प्रतीक्षा करता है; हर दबाव एक घटना है जो 'गिनती ← गिनती + 1' चलाती है। {k} दबाव के बाद, क्या {n} वाली धुन बजेगी? {u}।",
  "t2.event":"घटना-चालित प्रोग्राम तब प्रतिक्रिया करते हैं जब कुछ होता है: बटन, संवेदक, टाइमर या संदेश। फ़ोन, खेल और स्मार्ट घर ऐसे ही चलते हैं।",
  "t3.event":"पूछो: कदम गिनने वाला यंत्र, धुएँ का अलार्म या विद्यालय की घंटी कौन-सी घटना इस्तेमाल कर सकते हैं?",
  "t1.test":"अंक {k} के लिए सही परिणाम '{r}' है, पर त्रुटि वाला प्रोग्राम '{w}' कहता है।",
  "t2.test":"सामान्य मान, किनारे (39, 40, 41) और चरम (0, 100) परखो। त्रुटि ठीक 40 पर ही दिखती है — किनारे का मामला। एक चीज़ बदलो, फिर परखो।",
  "t3.test":"पूछो: '# उत्तीर्ण अंक 40 है' जैसी टिप्पणी क्यों लिखें? (दूसरे, और बाद में तुम खुद, प्रोग्राम समझ, परख और सुधार सकें।) किसी सहपाठी से कोड जँचवाओ और उपयोगकर्ता की तरह चलवाओ।",
  "t4":"प्रोग्राम कुछ ही विचारों से बनते हैं: चर, अनुक्रम, चयन (यदि), दोहराव (लूप), प्रक्रियाएँ, सूचियाँ और घटनाएँ। चर-तालिका के साथ प्रोग्राम को पंक्ति-दर-पंक्ति पढ़ना अनुरेखण कहलाता है।",
  "t5":"टीम की तरह काम करो: छद्म कोड में योजना बनाओ, प्रोग्राम को प्रक्रियाओं में बाँटो, टिप्पणियाँ लिखो, कई स्थितियों से परखो, और अंतिम रूप से पहले उपयोगकर्ताओं की राय लो।",
  "q1.bill":"बोर्ड पर: कुल 0 से शुरू होता है, और लूप {n} बार चलकर हर बार {k} जोड़ता है। अंत में कुल कितना है?",
  "s1.bill":"हर चक्कर {k} जोड़ता है; लूप {n} बार चलता है",
  "a1.bill":"कुल = {t}",
  "q1.grid":"बोर्ड पर: i और j को 1 से {n} तक लेकर, जब i × j ≤ {k} और i ≠ j हो तब खाना रँगा जाता है। कितने खाने रँगे जाएँगे?",
  "s1.grid":"हर जोड़ी (i, j) जाँचो: {n} × {n} जोड़ियाँ",
  "s1.grid2":"दोनों शर्तें मानने वाली जोड़ियाँ: {g}",
  "q1.func":"बोर्ड पर: क्षेत्रफल(w, h) लौटाता है w × h और परिमाप(w, h) लौटाता है 2 × (w + h)। क्षेत्रफल({n}, {k}) और परिमाप({n}, {k}) क्या लौटाएँगे?",
  "a1.func":"क्षेत्रफल = {a} m², परिमाप = {p} m",
  "q1.list":"बोर्ड पर: अंक = [{l}]। लूप का अनुरेखण करो: सबसे बड़ा अंक और औसत क्या हैं?",
  "s1.list":"अब तक का सबसे बड़ा मान याद रखो, और हर अंक योग में जोड़ो",
  "a1.list":"सबसे बड़ा = {b}; औसत = {v}",
  "q1.event":"बोर्ड पर: गिनती {n} पहुँचने पर धुन बजती है। बटन {k} बार दबाया गया। क्या धुन बजेगी?",
  "s1.event":"हर दबाव गिनती में 1 जोड़ता है; {n} से तुलना करो",
  "a1.yes":"हाँ: गिनती {n} पहुँची","a1.no":"नहीं: गिनती {n} तक नहीं पहुँचती",
  "q1.test":"बोर्ड पर: अंक {k}, उत्तीर्ण अंक {P}। प्रोग्राम को क्या कहना चाहिए, और त्रुटि वाली पंक्ति 'यदि अंक > {P}' क्या कहती है?",
  "a1.test":"कहना चाहिए '{r}'; त्रुटि वाला प्रोग्राम कहता है '{w}'",
  "q2":"अनुरेखण करो: x ← {x}; {r} बार दोहराओ: x ← x + {d}। अंत में x कितना है?",
  "s2":"लूप का भीतरी भाग {r} बार चलता है",
  "q3":"कितने तारे छपेंगे? i = 1 से {a} तक: j = 1 से {b} तक: ★ छापो",
  "s3":"भीतरी लूप बाहरी लूप के {a} चक्करों में से हर एक में {b} बार चलता है",
  "a3":"{s} तारे",
  "q4":"इनमें से कौन-से मान 'x > {a} और x < {b}' को सही बनाते हैं? {l}",
  "q5":"परिभाषा f(p, q): लौटाओ 2 × p + q। f({a}, {b}) क्या लौटाएगा?",
  "q6":"एक प्रोग्राम को {a} से {b} वर्ष तक की आयु स्वीकार करनी है। कौन-से चार परीक्षण मान किनारों को जाँचेंगे?",
  "s6":"हर छोर के ठीक बाहर और ठीक अंदर परखो:",
  "a6":"{a} (अस्वीकार), {b} (स्वीकार), {c} (स्वीकार), {d} (अस्वीकार)",
  "c.prog":"प्रोग्राम (छद्म कोड)","c.vars":"चर","c.total":"कुल","c.count":"गिनती","c.area":"क्षेत्रफल","c.per":"परिमाप","c.marks":"अंक","c.best":"सबसे बड़ा","c.avg":"औसत","c.events":"घटनाओं की प्रतीक्षा…","c.expect":"होना चाहिए","c.got":"प्रोग्राम कहता है","c.bug":"त्रुटि",
  "ex.text":"🪪 स्ट्रिंग: विद्यार्थी पहचान कोड बनाना",
  "code.text":"वर्ष ← \"2026\"|कोड ← वर्ष + \"-\" + कक्षा + \"-\" + क्रमांक|लं ← लंबाई(कोड)|भाग ← उपस्ट्रिंग(कोड, 9, 3)",
  "vn.y":"वर्ष",
  "vn.d":"कोड",
  "vn.l":"लंबाई",
  "vn.r":"भाग",
  "t1.text":"+ से स्ट्रिंग जोड़ना (संयोजन) वर्ष, कक्षा {n} और क्रमांक {k} से कोड {d} बनाता है। इसमें {l} अक्षर हैं।",
  "t2.text":"उपस्ट्रिंग स्ट्रिंग का एक भाग लेती है: {d} के अक्षर 9 से 11 क्रमांक {r} देते हैं। यहाँ स्थान 1 से गिने हैं; कई भाषाएँ 0 से गिनती हैं।",
  "t3.text":"पूछो: यदि क्रमांक के आगे शून्य न लगाएँ (025 की जगह 25) तो क्या गड़बड़ होगी?",
  "t7":"शेष शेषफल देता है: 17 शेष 5 = 2। इससे सम-विषम (n शेष 2), घड़ी के घंटे (h शेष 12) और हर तीसरी वस्तु चुनना होता है।",
  "t8":"प्रक्रिया बुलाने वाली पंक्ति को मान लौटा सकती है: क्षेत्रफल(चौ, ऊँ) चौ × ऊँ लौटाता है। त्रुटियाँ तीन तरह की: वाक्य-रचना (नियम टूटे, चलता नहीं), चलते समय (बीच में रुकता है) और तर्क (चलता है पर उत्तर ग़लत)।",
  "q1.text":"बोर्ड पर: कोड \"2026\", कक्षा {n} (2 अंक) और क्रमांक {k} (3 अंक) को \"-\" से जोड़ता है। कोड क्या है, उसकी लंबाई और उपस्ट्रिंग(कोड, 9, 3) क्या है?",
  "s1.text":"लंबाई = {l} अक्षर",
  "s2.text":"अक्षर 9 से 11 → {r}",
  "a1.text":"{d}, लंबाई {l}, भाग {r}",
  "q8":"{a} शेष {b} निकालो।",
  "s8":"शेष भाग के बाद केवल शेषफल रखता है",
  "op":"शेष"
 },
 te:{
  "t6":"పెద్ద ప్రాజెక్టును ఒక జట్టు అనేక సంస్కరణల్లో తయారుచేస్తుంది: దాన్ని భాగాలుగా (ఇన్‌పుట్, తర్కం, ప్రదర్శన) విభజించండి, ప్రతి ఒక్కరికీ పాత్ర ఇవ్వండి, చిన్న పరిచయ పత్రం, వ్యాఖ్యలు రాయండి, ఏమి ఎందుకు మారిందో చెప్పే సంస్కరణ చరిత్ర (v1, v2, v3) ఉంచండి.",
  "q7.quiz":"మీ {n} మంది జట్టు తరగతి క్విజ్ యాప్ తయారుచేస్తుంది. ప్రణాళిక వేయండి: ఏ భాగాలు, ఎవరు ఏమి చేస్తారు, పత్రాలు, సంస్కరణలు ఎలా ఉంచుతారు?",
  "q7.canteen":"మీ {n} మంది జట్టు క్యాంటీన్ ఆర్డర్, బిల్లు ప్రోగ్రామ్ తయారుచేస్తుంది. ప్రణాళిక వేయండి: ఏ భాగాలు, ఎవరు ఏమి చేస్తారు, పత్రాలు, సంస్కరణలు ఎలా ఉంచుతారు?",
  "q7.library":"మీ {n} మంది జట్టు గ్రంథాలయ పుస్తకాల ఇచ్చిపుచ్చుకునే ప్రోగ్రామ్ తయారుచేస్తుంది. ప్రణాళిక వేయండి: ఏ భాగాలు, ఎవరు ఏమి చేస్తారు, పత్రాలు, సంస్కరణలు ఎలా ఉంచుతారు?",
  "s7a.quiz":"భాగాలు: ప్రశ్నల జాబితా (దత్తాంశం), అడిగి-సరిచూసే విధానం, మార్కుల ప్రదర్శన",
  "s7a.canteen":"భాగాలు: మెనూ జాబితా (దత్తాంశం), ఆర్డర్-మొత్తం విధానం, బిల్లు ప్రదర్శన",
  "s7a.library":"భాగాలు: పుస్తకాల జాబితా (దత్తాంశం), ఇచ్చి-తిరిగి తీసుకునే విధానం, తేదీ ప్రదర్శన",
  "s7b":"{n} మందికి పాత్రలు: ప్రతి భాగానికి ఒక బాధ్యుడు, ఒకరు పరీక్షించి పరిచయ పత్రం చూసుకుంటారు",
  "s7c":"సంస్కరణ చరిత్ర: v1 ఒక సందర్భంలో పనిచేస్తుంది, v2 పరీక్షల తర్వాత తనిఖీలు చేరుస్తుంది, v3 వాడుకరుల అభిప్రాయం చేరుస్తుంది; ప్రతి మార్పు చిట్టాలో రాయాలి",
  "a7":"బాధ్యులతో వేర్వేరు భాగాలు, పరిచయ పత్రం, వ్యాఖ్యలు, తేదీలతో సంస్కరణ చిట్టా",
  "name":"ప్రోగ్రామింగ్: చరరాశులు, లూప్‌లు, షరతులు, విధానాలు",
  "fsub":"చరరాశి అంటే విలువను ఉంచే పేరున్న పెట్టె; ← దానిలో కొత్త విలువ పెడుతుంది; లూప్ పంక్తులను పునరావృతం చేస్తుంది; 'అయితే' ఎంచుకుంటుంది; విధానం అంటే ఇన్‌పుట్‌లు (పరామితులు) తీసుకునే పేరున్న దశల సమూహం",
  "idea":"ప్రోగ్రామ్ అంటే కంప్యూటర్ నడపగలిగేలా రాసిన అల్గారిథం. ఇది విలువలను చరరాశుల్లో ఉంచుతుంది, లూప్‌లతో పనిని పునరావృతం చేస్తుంది, షరతులతో ఎంచుకుంటుంది, దశలను పరామితులు తీసుకునే విధానాలుగా కూర్చుతుంది, చాలా విలువలను జాబితాల్లో ఉంచుతుంది, సంఘటనలకు స్పందిస్తుంది. మంచి ప్రోగ్రామర్లు చాలా సందర్భాలతో పరీక్షిస్తారు, దోషాలు సరిచేస్తారు, వ్యాఖ్యలు రాస్తారు, వాడుకదారుల అభిప్రాయం అడుగుతారు.",
  "p.n":"లెక్క n","p.k":"విలువ k",
  "ex.bill":"🛒 కొనుగోలు బిల్లు: ఒక చరరాశి, ఒక లూప్","ex.grid":"✖️ గుణకార పట్టిక: గూడు లూప్‌లు","ex.func":"📦 పరామితులతో విధానం: తోట వైశాల్యం","ex.list":"📋 పరీక్ష మార్కుల జాబితా","ex.event":"🔔 సంఘటనలు: బటన్ నొక్కినప్పుడు","ex.test":"🧪 మార్కుల తనిఖీ ప్రోగ్రామ్ పరీక్ష, దోష సవరణ",
  "code.bill":"మొత్తం ← 0|{n} సార్లు పునరావృతం:|    మొత్తం ← మొత్తం + {k}|మొత్తం చూపు",
  "code.grid":"లెక్క ← 0|i = 1 నుంచి {n} వరకు:|    j = 1 నుంచి {n} వరకు:|        i × j ≤ {k} మరియు i ≠ j అయితే:|            గడికి రంగు; లెక్క ← లెక్క + 1|లెక్క చూపు",
  "code.func":"నిర్వచనం వైశాల్యం(w, h): ఇవ్వు w × h|నిర్వచనం చుట్టుకొలత(w, h): ఇవ్వు 2 × (w + h)|a ← వైశాల్యం({n}, {k})|p ← చుట్టుకొలత({n}, {k})|a, p చూపు",
  "code.list":"మార్కులు ← కుడివైపు జాబితా|అత్యధికం ← మొదటి మార్కు; మొత్తం ← 0|మార్కుల్లో ప్రతి m కి:|    m > అత్యధికం అయితే: అత్యధికం ← m|    మొత్తం ← మొత్తం + m|సగటు ← మొత్తం ÷ {n}",
  "code.event":"బటన్ నొక్కినప్పుడు:|    లెక్క ← లెక్క + 1|    లెక్క చూపు|లెక్క = {n} అయినప్పుడు:|    రాగం వినిపించు",
  "code.test":"నిర్వచనం ఫలితం(మార్కు):|    మార్కు > {P} అయితే: ఉత్తీర్ణం   # దోషమా?|    లేకపోతే: అనుత్తీర్ణం|# ఉండాల్సింది: మార్కు ≥ {P}",
  "vn.t":"మొత్తం","vn.i":"i","vn.j":"j","vn.c":"లెక్క","vn.w":"w","vn.h":"h","vn.a":"a","vn.p":"p","vn.m":"m","vn.b":"అత్యధికం","vn.s":"మొత్తం",
  "v.price":"ఒక్కో వస్తువు ధర","v.limit":"అనుమతించిన గరిష్ఠ లబ్ధం","v.len":"జాబితా పొడవు","v.goal":"రాగానికి నొక్కులు","v.presses":"నొక్కిన సార్లు","v.tune":"రాగం వస్తుందా?","v.mark":"మార్కు","v.right":"సరైన ఫలితం","v.buggy":"దోష ప్రోగ్రామ్ చెప్పేది",
  "yes":"అవును","no":"కాదు","pass":"ఉత్తీర్ణం","fail":"అనుత్తీర్ణం",
  "t1.bill":"చరరాశి మొత్తం 0 తో మొదలవుతుంది; లూప్ {n} సార్లు నడిచి ప్రతిసారీ {k} కలుపుతుంది, కాబట్టి మొత్తం = {t}.",
  "t2.bill":"చరరాశులకు స్పష్టమైన పేర్లు (మొత్తం, ధర), సరైన రకం ఇవ్వండి: సంఖ్యలు కూడతాయి, పాఠ్యం జోడించబడుతుంది. లూప్ వల్ల ఒకే పంక్తిని {n} సార్లు రాయనవసరం లేదు.",
  "t3.bill":"అడగండి: మొదట్లో 'మొత్తం ← 0' మరిస్తే ఏం తప్పు జరుగుతుంది? (పాత విలువ కొనసాగుతుంది.)",
  "t1.grid":"బయటి లూప్ {n} సార్లు, లోపలి లూప్ ప్రతిసారీ {n} సార్లు: {n} × {n} తనిఖీలు. {g} గడులు 'i × j ≤ {k} మరియు i ≠ j' ని తృప్తిపరుస్తాయి.",
  "t2.grid":"'మరియు' కి రెండూ నిజం కావాలి, 'లేదా' కి కనీసం ఒకటి, 'కాదు' తిప్పుతుంది: తర్క ద్వారాలు ఆండ్, ఆర్, నాట్ నియమాలే.",
  "t3.grid":"అడగండి: 'మరియు' ని 'లేదా' గా మారిస్తే ఎక్కువ గడులకు రంగు వస్తుందా, తక్కువకా? ఎందుకు?",
  "t1.func":"వైశాల్యం(w, h) ఒకసారి రాసి, ఇన్‌పుట్‌లు {n}, {k} తో పిలిచారు: వైశాల్యం = {a} m², చుట్టుకొలత = {p} m.",
  "t2.func":"విధానాలు పెద్ద ప్రోగ్రామ్‌ను పేరున్న చిన్న భాగాలుగా విడగొడతాయి (విభజన). ప్రతి భాగాన్ని విడిగా పరీక్షించవచ్చు, ఇతర ప్రోగ్రాముల్లో మళ్ళీ వాడవచ్చు.",
  "t3.func":"అడగండి: తోట ప్రణాళిక ప్రోగ్రామ్‌కు ఇంకా ఏ విధానాలు కావాలి? (ఖర్చు(వైశాల్యం, ధర), విత్తనాలు(వైశాల్యం) …)",
  "t1.list":"జాబితాలో {n} మార్కులు. ఒక లూప్ ప్రతి మార్కును చూస్తుంది: అత్యధికం {b}, సగటు {v}.",
  "t2.list":"జాబితా వల్ల ఒకే ప్రోగ్రామ్ 5 మార్కులైనా 5000 అయినా కొత్త చరరాశులు లేకుండా నిర్వహిస్తుంది. అదే లూప్ ఏ పొడవుకైనా పనిచేస్తుంది.",
  "t3.list":"అడగండి: సగటు కంటే ఎక్కువ మార్కులు ఎన్నో ఎలా లెక్కిస్తారు?",
  "t1.event":"ప్రోగ్రామ్ ఎదురుచూస్తుంది; ప్రతి నొక్కు 'లెక్క ← లెక్క + 1' ని నడిపే సంఘటన. {k} నొక్కుల తర్వాత {n} వద్ద రాగం వస్తుందా? {u}.",
  "t2.event":"సంఘటన-ఆధారిత ప్రోగ్రాములు ఏదైనా జరిగినప్పుడు స్పందిస్తాయి: బటన్, సెన్సార్, టైమర్, సందేశం. ఫోన్లు, ఆటలు, స్మార్ట్ ఇళ్లు ఇలాగే పనిచేస్తాయి.",
  "t3.event":"అడగండి: అడుగుల లెక్కింపు పరికరం, పొగ అలారం, బడి గంట ఏ సంఘటనను వాడవచ్చు?",
  "t1.test":"మార్కు {k} కి సరైన ఫలితం '{r}', కానీ దోష ప్రోగ్రామ్ '{w}' అంటుంది.",
  "t2.test":"సాధారణ విలువలు, అంచులు (39, 40, 41), తీవ్ర విలువలు (0, 100) పరీక్షించండి. దోషం సరిగ్గా 40 వద్దే కనిపిస్తుంది — అంచు సందర్భం. ఒక్కటి మార్చి, మళ్ళీ పరీక్షించండి.",
  "t3.test":"అడగండి: '# ఉత్తీర్ణ మార్కు 40' వంటి వ్యాఖ్య ఎందుకు రాయాలి? (ఇతరులు, తర్వాత మీరూ, ప్రోగ్రామ్‌ను అర్థం చేసుకుని, పరీక్షించి, సరిచేయగలరు.) సహపాఠితో మీ కోడ్ సమీక్షించుకుని, వాడుకదారుగా వాడించండి.",
  "t4":"ప్రోగ్రాములు కొన్ని ఆలోచనలతో తయారవుతాయి: చరరాశులు, క్రమం, ఎంపిక (అయితే), పునరావృతం (లూప్‌లు), విధానాలు, జాబితాలు, సంఘటనలు. చరరాశుల పట్టికతో ప్రోగ్రామ్‌ను పంక్తి పంక్తిగా చదవడాన్ని అనుసరణ అంటారు.",
  "t5":"జట్టుగా పనిచేయండి: మారుకోడ్‌లో ప్రణాళిక వేయండి, ప్రోగ్రామ్‌ను విధానాలుగా విడగొట్టండి, వ్యాఖ్యలు రాయండి, చాలా సందర్భాలతో పరీక్షించండి, చివరి రూపానికి ముందు వాడుకదారుల అభిప్రాయం అడగండి.",
  "q1.bill":"బోర్డుపై: మొత్తం 0 తో మొదలు, లూప్ {n} సార్లు నడిచి ప్రతిసారీ {k} కలుపుతుంది. చివరికి మొత్తం ఎంత?",
  "s1.bill":"ప్రతి విడత {k} కలుపుతుంది; లూప్ {n} సార్లు నడుస్తుంది",
  "a1.bill":"మొత్తం = {t}",
  "q1.grid":"బోర్డుపై: i, j లు 1 నుంచి {n} వరకు; i × j ≤ {k} మరియు i ≠ j అయితే గడికి రంగు. ఎన్ని గడులకు రంగు వస్తుంది?",
  "s1.grid":"ప్రతి జంట (i, j) తనిఖీ: {n} × {n} జంటలు",
  "s1.grid2":"రెండు షరతులూ నెరవేర్చిన జంటలు: {g}",
  "q1.func":"బోర్డుపై: వైశాల్యం(w, h) w × h ఇస్తుంది, చుట్టుకొలత(w, h) 2 × (w + h) ఇస్తుంది. వైశాల్యం({n}, {k}), చుట్టుకొలత({n}, {k}) ఏమిస్తాయి?",
  "a1.func":"వైశాల్యం = {a} m², చుట్టుకొలత = {p} m",
  "q1.list":"బోర్డుపై: మార్కులు = [{l}]. లూప్‌ను అనుసరించండి: అత్యధిక మార్కు, సగటు ఎంత?",
  "s1.list":"ఇప్పటి వరకు చూసిన అతి పెద్ద విలువ గుర్తుంచుకోండి, ప్రతి మార్కును మొత్తానికి కలపండి",
  "a1.list":"అత్యధికం = {b}; సగటు = {v}",
  "q1.event":"బోర్డుపై: లెక్క {n} చేరినప్పుడు రాగం వస్తుంది. బటన్‌ను {k} సార్లు నొక్కారు. రాగం వస్తుందా?",
  "s1.event":"ప్రతి నొక్కు లెక్కకు 1 కలుపుతుంది; {n} తో పోల్చండి",
  "a1.yes":"అవును: లెక్క {n} చేరింది","a1.no":"కాదు: లెక్క {n} చేరదు",
  "q1.test":"బోర్డుపై: మార్కు {k}, ఉత్తీర్ణ మార్కు {P}. ప్రోగ్రామ్ ఏం చెప్పాలి, దోష పంక్తి 'మార్కు > {P} అయితే' ఏం చెబుతుంది?",
  "a1.test":"చెప్పాల్సింది '{r}'; దోష ప్రోగ్రామ్ చెప్పేది '{w}'",
  "q2":"అనుసరించండి: x ← {x}; {r} సార్లు పునరావృతం: x ← x + {d}. చివరికి x ఎంత?",
  "s2":"లూప్ లోపలి భాగం {r} సార్లు నడుస్తుంది",
  "q3":"ఎన్ని నక్షత్రాలు ముద్రించబడతాయి? i = 1 నుంచి {a} వరకు: j = 1 నుంచి {b} వరకు: ★ ముద్రించు",
  "s3":"బయటి {a} విడతల్లో ప్రతిదానికి లోపలి లూప్ {b} సార్లు నడుస్తుంది",
  "a3":"{s} నక్షత్రాలు",
  "q4":"వీటిలో ఏ విలువలు 'x > {a} మరియు x < {b}' ని నిజం చేస్తాయి? {l}",
  "q5":"నిర్వచనం f(p, q): ఇవ్వు 2 × p + q. f({a}, {b}) ఏమిస్తుంది?",
  "q6":"ఒక ప్రోగ్రామ్ {a} నుంచి {b} ఏళ్ల వయసును అంగీకరించాలి. అంచులను తనిఖీ చేసే నాలుగు పరీక్ష విలువలు ఏవి?",
  "s6":"ప్రతి అంచుకు కొంచెం బయట, కొంచెం లోపల పరీక్షించండి:",
  "a6":"{a} (తిరస్కరించు), {b} (అంగీకరించు), {c} (అంగీకరించు), {d} (తిరస్కరించు)",
  "c.prog":"ప్రోగ్రామ్ (మారుకోడ్)","c.vars":"చరరాశులు","c.total":"మొత్తం","c.count":"లెక్క","c.area":"వైశాల్యం","c.per":"చుట్టుకొలత","c.marks":"మార్కులు","c.best":"అత్యధికం","c.avg":"సగటు","c.events":"సంఘటనల కోసం ఎదురుచూపు…","c.expect":"ఉండాల్సింది","c.got":"ప్రోగ్రామ్ చెప్పేది","c.bug":"దోషం",
  "ex.text":"🪪 స్ట్రింగ్‌లు: విద్యార్థి గుర్తింపు కోడ్",
  "code.text":"సంవత్సరం ← \"2026\"|కోడ్ ← సంవత్సరం + \"-\" + తరగతి + \"-\" + క్రమసంఖ్య|పొ ← పొడవు(కోడ్)|భాగం ← ఉపస్ట్రింగ్(కోడ్, 9, 3)",
  "vn.y":"సంవత్సరం",
  "vn.d":"కోడ్",
  "vn.l":"పొడవు",
  "vn.r":"భాగం",
  "t1.text":"+ తో స్ట్రింగ్‌లు కలపడం (సంయోజనం) సంవత్సరం, తరగతి {n}, క్రమసంఖ్య {k} తో కోడ్ {d} చేస్తుంది. దానిలో {l} అక్షరాలు.",
  "t2.text":"ఉపస్ట్రింగ్ స్ట్రింగ్‌లో ఒక భాగం తీసుకుంటుంది: {d} లో 9 నుంచి 11 అక్షరాలు క్రమసంఖ్య {r} ఇస్తాయి. ఇక్కడ స్థానాలు 1 నుంచి; చాలా భాషలు 0 నుంచి లెక్కిస్తాయి.",
  "t3.text":"అడుగు: క్రమసంఖ్య ముందు సున్నాలు పెట్టకపోతే (025 బదులు 25) ఏం తప్పు జరుగుతుంది?",
  "t7":"శేషం శేషం ఇస్తుంది: 17 శేషం 5 = 2. సరి-బేసి (n శేషం 2), గడియారపు గంటలు (h శేషం 12), ప్రతి 3వ అంశం ఎంచుకోవడానికి వాడతాం.",
  "t8":"విధానం తనను పిలిచిన వరుసకు విలువ తిరిగి ఇవ్వగలదు: వైశాల్యం(వె, ఎ) వె × ఎ ఇస్తుంది. దోషాలు మూడు రకాలు: వాక్య నిర్మాణం (నియమాలు తప్పు, నడవదు), నడిచేటప్పుడు (మధ్యలో ఆగుతుంది), తర్కం (నడుస్తుంది కానీ జవాబు తప్పు).",
  "q1.text":"బోర్డుపై: కోడ్ \"2026\", తరగతి {n} (2 అంకెలు), క్రమసంఖ్య {k} (3 అంకెలు) ను \"-\" తో కలుపుతుంది. కోడ్ ఏమిటి, దాని పొడవు, ఉపస్ట్రింగ్(కోడ్, 9, 3) ఏమిటి?",
  "s1.text":"పొడవు = {l} అక్షరాలు",
  "s2.text":"అక్షరాలు 9 నుంచి 11 → {r}",
  "a1.text":"{d}, పొడవు {l}, భాగం {r}",
  "q8":"{a} శేషం {b} కనుగొను.",
  "s8":"శేషం భాగహారం తర్వాత శేషాన్ని మాత్రమే ఉంచుతుంది",
  "op":"శేషం"
 },
 ta:{
  "t6":"பெரிய திட்டத்தை ஒரு குழு பல பதிப்புகளில் உருவாக்குகிறது: அதைப் பகுதிகளாக (உள்ளீடு, தர்க்கம், காட்சி) பிரியுங்கள், ஒவ்வொருவருக்கும் பங்கு கொடுங்கள், சிறு அறிமுகக் குறிப்பும் விளக்கக் குறிப்புகளும் எழுதுங்கள், என்ன ஏன் மாறியது எனச் சொல்லும் பதிப்பு வரலாறு (v1, v2, v3) வையுங்கள்.",
  "q7.quiz":"உங்கள் {n} பேர் குழு வகுப்பு வினாடி வினா செயலியை உருவாக்கும். திட்டமிடுங்கள்: எந்தப் பகுதிகள், யார் என்ன செய்வார், ஆவணங்களையும் பதிப்புகளையும் எப்படி வைப்பீர்கள்?",
  "q7.canteen":"உங்கள் {n} பேர் குழு உணவக ஆர்டர், பில் நிரலை உருவாக்கும். திட்டமிடுங்கள்: எந்தப் பகுதிகள், யார் என்ன செய்வார், ஆவணங்களையும் பதிப்புகளையும் எப்படி வைப்பீர்கள்?",
  "q7.library":"உங்கள் {n} பேர் குழு நூலக நூல் வழங்கும் நிரலை உருவாக்கும். திட்டமிடுங்கள்: எந்தப் பகுதிகள், யார் என்ன செய்வார், ஆவணங்களையும் பதிப்புகளையும் எப்படி வைப்பீர்கள்?",
  "s7a.quiz":"பகுதிகள்: கேள்விப் பட்டியல் (தரவு), கேட்டுச் சரிபார்க்கும் செயல்முறை, மதிப்பெண் காட்சி",
  "s7a.canteen":"பகுதிகள்: உணவுப் பட்டியல் (தரவு), ஆர்டர்-மொத்தம் செயல்முறை, பில் காட்சி",
  "s7a.library":"பகுதிகள்: நூல் பட்டியல் (தரவு), வழங்கித் திரும்பப் பெறும் செயல்முறை, தேதி காட்சி",
  "s7b":"{n} பேருக்குப் பங்குகள்: ஒவ்வொரு பகுதிக்கும் ஒரு பொறுப்பாளர், ஒருவர் சோதித்து அறிமுகக் குறிப்பைப் பராமரிப்பார்",
  "s7c":"பதிப்பு வரலாறு: v1 ஒரு நிலையில் வேலை செய்யும், v2 சோதனைக்குப் பின் சரிபார்ப்புகளைச் சேர்க்கும், v3 பயனர் கருத்தைச் சேர்க்கும்; ஒவ்வொரு மாற்றமும் பதிவேட்டில் எழுதப்படும்",
  "a7":"பொறுப்பாளர்களுடன் தனிப் பகுதிகள், அறிமுகக் குறிப்பும் விளக்கங்களும், தேதியிட்ட பதிப்புப் பதிவேடு",
  "name":"நிரலாக்கம்: மாறிகள், சுழற்சிகள், நிபந்தனைகள், செயல்முறைகள்",
  "fsub":"மாறி என்பது மதிப்பை வைத்திருக்கும் பெயருள்ள பெட்டி; ← அதில் புதிய மதிப்பை வைக்கும்; சுழற்சி வரிகளை மீண்டும் செய்யும்; 'என்றால்' தேர்ந்தெடுக்கும்; செயல்முறை என்பது உள்ளீடுகளை (அளபுருக்கள்) பெறும் பெயருள்ள படிகளின் தொகுப்பு",
  "idea":"நிரல் என்பது கணினி இயக்கக்கூடிய வகையில் எழுதிய அல்காரிதம். அது மதிப்புகளை மாறிகளில் வைக்கிறது, சுழற்சிகளால் வேலையை மீண்டும் செய்கிறது, நிபந்தனைகளால் தேர்கிறது, படிகளை அளபுருக்கள் பெறும் செயல்முறைகளாகத் தொகுக்கிறது, பல மதிப்புகளைப் பட்டியல்களில் வைக்கிறது, நிகழ்வுகளுக்கு எதிர்வினை செய்கிறது. நல்ல நிரலாளர்கள் பல சூழல்களில் சோதிக்கிறார்கள், பிழைகளைத் திருத்துகிறார்கள், குறிப்புரைகள் எழுதுகிறார்கள், பயனர்களின் கருத்தைக் கேட்கிறார்கள்.",
  "p.n":"எண்ணிக்கை n","p.k":"மதிப்பு k",
  "ex.bill":"🛒 கடை விலைச்சீட்டு: ஒரு மாறி, ஒரு சுழற்சி","ex.grid":"✖️ பெருக்கல் கட்டம்: உட்சுழற்சிகள்","ex.func":"📦 அளபுருக்கள் கொண்ட செயல்முறை: தோட்டப் பரப்பு","ex.list":"📋 தேர்வு மதிப்பெண் பட்டியல்","ex.event":"🔔 நிகழ்வுகள்: பொத்தான் அழுத்தியபோது","ex.test":"🧪 மதிப்பெண் சோதிப்பு நிரலைச் சோதித்தல், பிழை திருத்தல்",
  "code.bill":"மொத்தம் ← 0|{n} முறை மீண்டும்:|    மொத்தம் ← மொத்தம் + {k}|மொத்தம் காட்டு",
  "code.grid":"எண்ணிக்கை ← 0|i = 1 முதல் {n} வரை:|    j = 1 முதல் {n} வரை:|        i × j ≤ {k} மற்றும் i ≠ j என்றால்:|            கட்டத்துக்கு வண்ணம்; எண்ணிக்கை ← எண்ணிக்கை + 1|எண்ணிக்கை காட்டு",
  "code.func":"வரையறு பரப்பு(w, h): திருப்பு w × h|வரையறு சுற்றளவு(w, h): திருப்பு 2 × (w + h)|a ← பரப்பு({n}, {k})|p ← சுற்றளவு({n}, {k})|a, p காட்டு",
  "code.list":"மதிப்பெண்கள் ← வலப்புறப் பட்டியல்|உயர்ந்தது ← முதல் மதிப்பெண்; கூடுதல் ← 0|மதிப்பெண்களில் ஒவ்வொரு m க்கும்:|    m > உயர்ந்தது என்றால்: உயர்ந்தது ← m|    கூடுதல் ← கூடுதல் + m|சராசரி ← கூடுதல் ÷ {n}",
  "code.event":"பொத்தான் அழுத்தியபோது:|    எண்ணிக்கை ← எண்ணிக்கை + 1|    எண்ணிக்கை காட்டு|எண்ணிக்கை = {n} ஆனபோது:|    இசை ஒலிக்கச் செய்",
  "code.test":"வரையறு முடிவு(மதிப்பெண்):|    மதிப்பெண் > {P} என்றால்: தேர்ச்சி   # பிழையா?|    இல்லையெனில்: தோல்வி|# இருக்க வேண்டியது: மதிப்பெண் ≥ {P}",
  "vn.t":"மொத்தம்","vn.i":"i","vn.j":"j","vn.c":"எண்ணிக்கை","vn.w":"w","vn.h":"h","vn.a":"a","vn.p":"p","vn.m":"m","vn.b":"உயர்ந்தது","vn.s":"கூடுதல்",
  "v.price":"ஒவ்வொரு பொருளின் விலை","v.limit":"அனுமதித்த பெரிய பெருக்கற்பலன்","v.len":"பட்டியல் நீளம்","v.goal":"இசைக்கு அழுத்தங்கள்","v.presses":"அழுத்திய முறைகள்","v.tune":"இசை ஒலிக்குமா?","v.mark":"மதிப்பெண்","v.right":"சரியான முடிவு","v.buggy":"பிழை நிரல் சொல்வது",
  "yes":"ஆம்","no":"இல்லை","pass":"தேர்ச்சி","fail":"தோல்வி",
  "t1.bill":"மாறி மொத்தம் 0 இல் தொடங்குகிறது; சுழற்சி {n} முறை ஓடி ஒவ்வொரு முறையும் {k} கூட்டுகிறது, எனவே மொத்தம் = {t}.",
  "t2.bill":"மாறிகளுக்குத் தெளிவான பெயர்களும் (மொத்தம், விலை) சரியான வகையும் கொடுங்கள்: எண்கள் கூட்டப்படும், உரை இணைக்கப்படும். சுழற்சியால் ஒரே வரியை {n} முறை எழுத வேண்டியதில்லை.",
  "t3.bill":"கேளுங்கள்: தொடக்கத்தில் 'மொத்தம் ← 0' மறந்தால் என்ன தவறு நடக்கும்? (பழைய மதிப்பு தொடரும்.)",
  "t1.grid":"வெளிச் சுழற்சி {n} முறை, உட்சுழற்சி ஒவ்வொரு முறைக்கும் {n} முறை: {n} × {n} சோதனைகள். {g} கட்டங்கள் 'i × j ≤ {k} மற்றும் i ≠ j' ஐ நிறைவேற்றுகின்றன.",
  "t2.grid":"'மற்றும்' க்கு இரண்டும் உண்மை வேண்டும், 'அல்லது' க்குக் குறைந்தது ஒன்று, 'இல்லை' மாற்றும்: தர்க்க வாயில்கள் ஆண்ட், ஆர், நாட் விதிகளே.",
  "t3.grid":"கேளுங்கள்: 'மற்றும்' ஐ 'அல்லது' ஆக மாற்றினால் அதிகக் கட்டங்களுக்கு வண்ணம் வருமா, குறைவாகவா? ஏன்?",
  "t1.func":"பரப்பு(w, h) ஒருமுறை எழுதப்பட்டு உள்ளீடுகள் {n}, {k} உடன் அழைக்கப்படுகிறது: பரப்பு = {a} m², சுற்றளவு = {p} m.",
  "t2.func":"செயல்முறைகள் பெரிய நிரலைப் பெயருள்ள சிறு பகுதிகளாகப் பிரிக்கின்றன (பிரித்தல்). ஒவ்வொரு பகுதியையும் தனியாகச் சோதித்து, பிற நிரல்களில் மீண்டும் பயன்படுத்தலாம்.",
  "t3.func":"கேளுங்கள்: தோட்டத் திட்டமிடல் நிரலுக்கு வேறு என்ன செயல்முறைகள் தேவை? (செலவு(பரப்பு, விலை), விதைகள்(பரப்பு) …)",
  "t1.list":"பட்டியலில் {n} மதிப்பெண்கள். ஒரு சுழற்சி ஒவ்வொன்றையும் பார்க்கிறது: உயர்ந்தது {b}, சராசரி {v}.",
  "t2.list":"பட்டியலால் ஒரே நிரல் 5 மதிப்பெண்களையோ 5000 ஐயோ புதிய மாறிகள் இன்றிக் கையாளும். அதே சுழற்சி எந்த நீளத்துக்கும் வேலை செய்யும்.",
  "t3.list":"கேளுங்கள்: சராசரியை விட அதிகமான மதிப்பெண்கள் எத்தனை என எப்படி எண்ணுவீர்கள்?",
  "t1.event":"நிரல் காத்திருக்கிறது; ஒவ்வொரு அழுத்தமும் 'எண்ணிக்கை ← எண்ணிக்கை + 1' ஐ இயக்கும் நிகழ்வு. {k} அழுத்தங்களுக்குப் பின் {n} இல் இசை ஒலிக்குமா? {u}.",
  "t2.event":"நிகழ்வு-சார் நிரல்கள் ஏதாவது நடக்கும்போது எதிர்வினை செய்கின்றன: பொத்தான், உணரி, நேரங்காட்டி, செய்தி. கைபேசிகள், விளையாட்டுகள், திறன் வீடுகள் இப்படியே இயங்குகின்றன.",
  "t3.event":"கேளுங்கள்: காலடி எண்ணி, புகை எச்சரிக்கை, பள்ளி மணி எந்த நிகழ்வைப் பயன்படுத்தலாம்?",
  "t1.test":"மதிப்பெண் {k} க்குச் சரியான முடிவு '{r}', ஆனால் பிழை நிரல் '{w}' என்கிறது.",
  "t2.test":"இயல்பு மதிப்புகள், விளிம்புகள் (39, 40, 41), எல்லைகள் (0, 100) ஆகியவற்றைச் சோதியுங்கள். பிழை சரியாக 40 இல் மட்டுமே தெரிகிறது — விளிம்புச் சூழல். ஒன்றை மாற்றி, மீண்டும் சோதியுங்கள்.",
  "t3.test":"கேளுங்கள்: '# தேர்ச்சி மதிப்பெண் 40' போன்ற குறிப்புரை ஏன் எழுத வேண்டும்? (பிறரும், பின்னால் நீங்களும், நிரலைப் புரிந்து, சோதித்து, திருத்தலாம்.) சக மாணவரிடம் உங்கள் குறிமுறையை மதிப்பாய்வு செய்து பயனராகப் பயன்படுத்தச் சொல்லுங்கள்.",
  "t4":"நிரல்கள் சில கருத்துகளால் ஆனவை: மாறிகள், தொடர், தேர்வு (என்றால்), மீண்டும் செய்தல் (சுழற்சிகள்), செயல்முறைகள், பட்டியல்கள், நிகழ்வுகள். மாறி அட்டவணையுடன் நிரலை வரி வரியாகப் படிப்பது பின்தொடர்தல் எனப்படும்.",
  "t5":"அணியாக வேலை செய்யுங்கள்: போலிக் குறிமுறையில் திட்டமிடுங்கள், நிரலைச் செயல்முறைகளாகப் பிரியுங்கள், குறிப்புரைகள் எழுதுங்கள், பல சூழல்களில் சோதியுங்கள், இறுதிப் பதிப்புக்கு முன் பயனர்களின் கருத்தைக் கேளுங்கள்.",
  "q1.bill":"பலகையில்: மொத்தம் 0 இல் தொடங்குகிறது, சுழற்சி {n} முறை ஓடி ஒவ்வொரு முறையும் {k} கூட்டுகிறது. இறுதியில் மொத்தம் என்ன?",
  "s1.bill":"ஒவ்வொரு சுற்றும் {k} கூட்டும்; சுழற்சி {n} முறை ஓடும்",
  "a1.bill":"மொத்தம் = {t}",
  "q1.grid":"பலகையில்: i, j 1 முதல் {n} வரை; i × j ≤ {k} மற்றும் i ≠ j என்றால் கட்டத்துக்கு வண்ணம். எத்தனை கட்டங்களுக்கு வண்ணம்?",
  "s1.grid":"ஒவ்வொரு இணையையும் (i, j) சோதி: {n} × {n} இணைகள்",
  "s1.grid2":"இரண்டு நிபந்தனைகளையும் நிறைவேற்றும் இணைகள்: {g}",
  "q1.func":"பலகையில்: பரப்பு(w, h) w × h ஐத் திருப்பும், சுற்றளவு(w, h) 2 × (w + h) ஐத் திருப்பும். பரப்பு({n}, {k}), சுற்றளவு({n}, {k}) என்ன திருப்பும்?",
  "a1.func":"பரப்பு = {a} m², சுற்றளவு = {p} m",
  "q1.list":"பலகையில்: மதிப்பெண்கள் = [{l}]. சுழற்சியைப் பின்தொடர்க: உயர்ந்த மதிப்பெண்ணும் சராசரியும் என்ன?",
  "s1.list":"இதுவரை கண்ட மிகப் பெரிய மதிப்பை நினைவில் வை, ஒவ்வொரு மதிப்பெண்ணையும் கூடுதலில் சேர்",
  "a1.list":"உயர்ந்தது = {b}; சராசரி = {v}",
  "q1.event":"பலகையில்: எண்ணிக்கை {n} ஐ அடையும்போது இசை ஒலிக்கும். பொத்தான் {k} முறை அழுத்தப்பட்டது. இசை ஒலிக்குமா?",
  "s1.event":"ஒவ்வொரு அழுத்தமும் எண்ணிக்கையில் 1 சேர்க்கும்; {n} உடன் ஒப்பிடு",
  "a1.yes":"ஆம்: எண்ணிக்கை {n} ஐ அடைந்தது","a1.no":"இல்லை: எண்ணிக்கை {n} ஐ அடையாது",
  "q1.test":"பலகையில்: மதிப்பெண் {k}, தேர்ச்சி மதிப்பெண் {P}. நிரல் என்ன சொல்ல வேண்டும், பிழையான வரி 'மதிப்பெண் > {P} என்றால்' என்ன சொல்கிறது?",
  "a1.test":"சொல்ல வேண்டியது '{r}'; பிழை நிரல் சொல்வது '{w}'",
  "q2":"பின்தொடர்க: x ← {x}; {r} முறை மீண்டும்: x ← x + {d}. இறுதியில் x என்ன?",
  "s2":"சுழற்சியின் உட்பகுதி {r} முறை ஓடும்",
  "q3":"எத்தனை நட்சத்திரங்கள் அச்சாகும்? i = 1 முதல் {a} வரை: j = 1 முதல் {b} வரை: ★ அச்சிடு",
  "s3":"வெளிச் சுழற்சியின் {a} சுற்றுகள் ஒவ்வொன்றிலும் உட்சுழற்சி {b} முறை ஓடும்",
  "a3":"{s} நட்சத்திரங்கள்",
  "q4":"இவற்றில் எந்த மதிப்புகள் 'x > {a} மற்றும் x < {b}' ஐ உண்மையாக்கும்? {l}",
  "q5":"வரையறு f(p, q): திருப்பு 2 × p + q. f({a}, {b}) என்ன திருப்பும்?",
  "q6":"ஒரு நிரல் {a} முதல் {b} வயது வரை ஏற்க வேண்டும். விளிம்புகளைச் சோதிக்கும் நான்கு சோதனை மதிப்புகள் எவை?",
  "s6":"ஒவ்வொரு முனைக்கும் சற்று வெளியேயும் சற்று உள்ளேயும் சோதி:",
  "a6":"{a} (மறு), {b} (ஏல்), {c} (ஏல்), {d} (மறு)",
  "c.prog":"நிரல் (போலிக் குறிமுறை)","c.vars":"மாறிகள்","c.total":"மொத்தம்","c.count":"எண்ணிக்கை","c.area":"பரப்பு","c.per":"சுற்றளவு","c.marks":"மதிப்பெண்கள்","c.best":"உயர்ந்தது","c.avg":"சராசரி","c.events":"நிகழ்வுகளுக்குக் காத்திருப்பு…","c.expect":"இருக்க வேண்டியது","c.got":"நிரல் சொல்வது","c.bug":"பிழை",
  "ex.text":"🪪 சரங்கள்: மாணவர் அடையாளக் குறியீடு",
  "code.text":"ஆண்டு ← \"2026\"|குறி ← ஆண்டு + \"-\" + வகுப்பு + \"-\" + வரிசை|நீ ← நீளம்(குறி)|பகுதி ← உட்சரம்(குறி, 9, 3)",
  "vn.y":"ஆண்டு",
  "vn.d":"குறி",
  "vn.l":"நீளம்",
  "vn.r":"பகுதி",
  "t1.text":"+ கொண்டு சரங்களை இணைத்தல் (இணைப்பு) ஆண்டு, வகுப்பு {n}, வரிசை எண் {k} இலிருந்து குறியீடு {d} ஐ உருவாக்கும். அதில் {l} எழுத்துகள்.",
  "t2.text":"உட்சரம் ஒரு சரத்தின் பகுதியை எடுக்கும்: {d} இன் 9 முதல் 11 எழுத்துகள் வரிசை எண் {r} ஐத் தரும். இங்கே நிலைகள் 1 இலிருந்து; பல மொழிகள் 0 இலிருந்து எண்ணும்.",
  "t3.text":"கேள்: வரிசை எண்ணுக்கு முன் பூஜ்யங்கள் சேர்க்காவிட்டால் (025 க்குப் பதில் 25) என்ன தவறு நடக்கும்?",
  "t7":"மீதி மீதியைத் தரும்: 17 மீதி 5 = 2. இரட்டை, ஒற்றை அறிய (n மீதி 2), கடிகார மணிக்கு (h மீதி 12), ஒவ்வொரு 3ஆவது உருப்படியைத் தேர இது பயன்படும்.",
  "t8":"செயல்முறை தன்னை அழைத்த வரிக்கு மதிப்பைத் திருப்பலாம்: பரப்பு(அ, உ) அ × உ ஐத் திருப்பும். பிழைகள் மூன்று வகை: தொடரியல் (விதி மீறல், இயங்காது), இயக்கநேரம் (இடையில் நிற்கும்), தர்க்கம் (இயங்கும், ஆனால் தவறான விடை).",
  "q1.text":"பலகையில்: குறியீடு \"2026\", வகுப்பு {n} (2 இலக்கம்), வரிசை {k} (3 இலக்கம்) ஆகியவற்றை \"-\" ஆல் இணைக்கும். குறியீடு என்ன, அதன் நீளம், உட்சரம்(குறி, 9, 3) என்ன?",
  "s1.text":"நீளம் = {l} எழுத்துகள்",
  "s2.text":"எழுத்துகள் 9 முதல் 11 → {r}",
  "a1.text":"{d}, நீளம் {l}, பகுதி {r}",
  "q8":"{a} மீதி {b} காண்க.",
  "s8":"மீதி வகுத்தலுக்குப் பின் மீதியை மட்டும் வைக்கும்",
  "op":"மீதி"
 },
 kn:{
  "t6":"ದೊಡ್ಡ ಯೋಜನೆಯನ್ನು ಒಂದು ತಂಡ ಹಲವು ಆವೃತ್ತಿಗಳಲ್ಲಿ ರಚಿಸುತ್ತದೆ: ಅದನ್ನು ಭಾಗಗಳಾಗಿ (ಒಳಹರಿವು, ತರ್ಕ, ಪ್ರದರ್ಶನ) ವಿಭಜಿಸಿ, ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಪಾತ್ರ ಕೊಡಿ, ಚಿಕ್ಕ ಪರಿಚಯ ಪತ್ರ ಮತ್ತು ಟಿಪ್ಪಣಿಗಳನ್ನು ಬರೆಯಿರಿ, ಏನು ಏಕೆ ಬದಲಾಯಿತು ಎಂದು ಹೇಳುವ ಆವೃತ್ತಿ ಇತಿಹಾಸ (v1, v2, v3) ಇಡಿ.",
  "q7.quiz":"ನಿಮ್ಮ {n} ಜನರ ತಂಡ ತರಗತಿ ರಸಪ್ರಶ್ನೆ ಆ್ಯಪ್ ರಚಿಸುತ್ತದೆ. ಯೋಜಿಸಿ: ಯಾವ ಭಾಗಗಳು, ಯಾರು ಏನು ಮಾಡುತ್ತಾರೆ, ದಾಖಲೆ ಮತ್ತು ಆವೃತ್ತಿಗಳನ್ನು ಹೇಗೆ ಇಡುತ್ತೀರಿ?",
  "q7.canteen":"ನಿಮ್ಮ {n} ಜನರ ತಂಡ ಕ್ಯಾಂಟೀನ್ ಆರ್ಡರ್ ಮತ್ತು ಬಿಲ್ ಪ್ರೋಗ್ರಾಂ ರಚಿಸುತ್ತದೆ. ಯೋಜಿಸಿ: ಯಾವ ಭಾಗಗಳು, ಯಾರು ಏನು ಮಾಡುತ್ತಾರೆ, ದಾಖಲೆ ಮತ್ತು ಆವೃತ್ತಿಗಳನ್ನು ಹೇಗೆ ಇಡುತ್ತೀರಿ?",
  "q7.library":"ನಿಮ್ಮ {n} ಜನರ ತಂಡ ಗ್ರಂಥಾಲಯ ಪುಸ್ತಕ ಎರವಲು ಪ್ರೋಗ್ರಾಂ ರಚಿಸುತ್ತದೆ. ಯೋಜಿಸಿ: ಯಾವ ಭಾಗಗಳು, ಯಾರು ಏನು ಮಾಡುತ್ತಾರೆ, ದಾಖಲೆ ಮತ್ತು ಆವೃತ್ತಿಗಳನ್ನು ಹೇಗೆ ಇಡುತ್ತೀರಿ?",
  "s7a.quiz":"ಭಾಗಗಳು: ಪ್ರಶ್ನೆಗಳ ಪಟ್ಟಿ (ದತ್ತಾಂಶ), ಕೇಳಿ-ಪರಿಶೀಲಿಸುವ ವಿಧಾನ, ಅಂಕ ಪ್ರದರ್ಶನ",
  "s7a.canteen":"ಭಾಗಗಳು: ಮೆನು ಪಟ್ಟಿ (ದತ್ತಾಂಶ), ಆರ್ಡರ್-ಒಟ್ಟು ವಿಧಾನ, ಬಿಲ್ ಪ್ರದರ್ಶನ",
  "s7a.library":"ಭಾಗಗಳು: ಪುಸ್ತಕ ಪಟ್ಟಿ (ದತ್ತಾಂಶ), ಎರವಲು-ಹಿಂತಿರುಗಿಸುವ ವಿಧಾನ, ದಿನಾಂಕ ಪ್ರದರ್ಶನ",
  "s7b":"{n} ಜನರಿಗೆ ಪಾತ್ರಗಳು: ಪ್ರತಿ ಭಾಗಕ್ಕೆ ಒಬ್ಬ ಹೊಣೆಗಾರ, ಒಬ್ಬರು ಪರೀಕ್ಷಿಸಿ ಪರಿಚಯ ಪತ್ರ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ",
  "s7c":"ಆವೃತ್ತಿ ಇತಿಹಾಸ: v1 ಒಂದು ಸಂದರ್ಭದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, v2 ಪರೀಕ್ಷೆಯ ನಂತರ ತಪಾಸಣೆ ಸೇರಿಸುತ್ತದೆ, v3 ಬಳಕೆದಾರರ ಅಭಿಪ್ರಾಯ ಸೇರಿಸುತ್ತದೆ; ಪ್ರತಿ ಬದಲಾವಣೆ ದಾಖಲೆಯಲ್ಲಿ ಬರೆಯಲ್ಪಡುತ್ತದೆ",
  "a7":"ಹೊಣೆಗಾರರೊಂದಿಗೆ ಪ್ರತ್ಯೇಕ ಭಾಗಗಳು, ಪರಿಚಯ ಪತ್ರ ಮತ್ತು ಟಿಪ್ಪಣಿಗಳು, ದಿನಾಂಕದ ಆವೃತ್ತಿ ದಾಖಲೆ",
  "name":"ಪ್ರೋಗ್ರಾಮಿಂಗ್: ಚರಗಳು, ಲೂಪ್, ಷರತ್ತುಗಳು, ಕಾರ್ಯವಿಧಾನಗಳು",
  "fsub":"ಚರ ಎಂದರೆ ಮೌಲ್ಯವನ್ನು ಹಿಡಿಯುವ ಹೆಸರಿನ ಪೆಟ್ಟಿಗೆ; ← ಅದರಲ್ಲಿ ಹೊಸ ಮೌಲ್ಯ ಇಡುತ್ತದೆ; ಲೂಪ್ ಸಾಲುಗಳನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತದೆ; 'ಆದರೆ' ಆರಿಸುತ್ತದೆ; ಕಾರ್ಯವಿಧಾನ ಎಂದರೆ ಇನ್‌ಪುಟ್ (ನಿಯತಾಂಕ) ತೆಗೆದುಕೊಳ್ಳುವ ಹೆಸರಿನ ಹಂತಗಳ ಗುಂಪು",
  "idea":"ಪ್ರೋಗ್ರಾಂ ಎಂದರೆ ಕಂಪ್ಯೂಟರ್ ನಡೆಸುವಂತೆ ಬರೆದ ಅಲ್ಗಾರಿದಮ್. ಅದು ಮೌಲ್ಯಗಳನ್ನು ಚರಗಳಲ್ಲಿ ಇಡುತ್ತದೆ, ಲೂಪ್‌ನಿಂದ ಕೆಲಸ ಪುನರಾವರ್ತಿಸುತ್ತದೆ, ಷರತ್ತುಗಳಿಂದ ಆರಿಸುತ್ತದೆ, ಹಂತಗಳನ್ನು ನಿಯತಾಂಕ ಪಡೆಯುವ ಕಾರ್ಯವಿಧಾನಗಳಾಗಿ ಜೋಡಿಸುತ್ತದೆ, ಅನೇಕ ಮೌಲ್ಯಗಳನ್ನು ಪಟ್ಟಿಗಳಲ್ಲಿ ಇಡುತ್ತದೆ, ಘಟನೆಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ. ಒಳ್ಳೆಯ ಪ್ರೋಗ್ರಾಮರ್‌ಗಳು ಅನೇಕ ಸಂದರ್ಭಗಳಿಂದ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ, ದೋಷ ಸರಿಪಡಿಸುತ್ತಾರೆ, ಟಿಪ್ಪಣಿ ಬರೆಯುತ್ತಾರೆ, ಬಳಕೆದಾರರ ಅಭಿಪ್ರಾಯ ಕೇಳುತ್ತಾರೆ.",
  "p.n":"ಎಣಿಕೆ n","p.k":"ಮೌಲ್ಯ k",
  "ex.bill":"🛒 ಖರೀದಿ ಬಿಲ್: ಒಂದು ಚರ, ಒಂದು ಲೂಪ್","ex.grid":"✖️ ಗುಣಾಕಾರ ಕೋಷ್ಟಕ: ಗೂಡು ಲೂಪ್","ex.func":"📦 ನಿಯತಾಂಕಗಳ ಕಾರ್ಯವಿಧಾನ: ತೋಟದ ವಿಸ್ತೀರ್ಣ","ex.list":"📋 ಪರೀಕ್ಷೆ ಅಂಕಗಳ ಪಟ್ಟಿ","ex.event":"🔔 ಘಟನೆಗಳು: ಗುಂಡಿ ಒತ್ತಿದಾಗ","ex.test":"🧪 ಅಂಕ ಪರಿಶೀಲನಾ ಪ್ರೋಗ್ರಾಂ ಪರೀಕ್ಷೆ, ದೋಷ ಸರಿಪಡಿಸುವಿಕೆ",
  "code.bill":"ಮೊತ್ತ ← 0|{n} ಬಾರಿ ಪುನರಾವರ್ತಿಸಿ:|    ಮೊತ್ತ ← ಮೊತ್ತ + {k}|ಮೊತ್ತ ತೋರಿಸಿ",
  "code.grid":"ಎಣಿಕೆ ← 0|i = 1 ರಿಂದ {n} ವರೆಗೆ:|    j = 1 ರಿಂದ {n} ವರೆಗೆ:|        i × j ≤ {k} ಮತ್ತು i ≠ j ಆದರೆ:|            ಚೌಕಕ್ಕೆ ಬಣ್ಣ; ಎಣಿಕೆ ← ಎಣಿಕೆ + 1|ಎಣಿಕೆ ತೋರಿಸಿ",
  "code.func":"ವ್ಯಾಖ್ಯೆ ವಿಸ್ತೀರ್ಣ(w, h): ಹಿಂದಿರುಗಿಸಿ w × h|ವ್ಯಾಖ್ಯೆ ಸುತ್ತಳತೆ(w, h): ಹಿಂದಿರುಗಿಸಿ 2 × (w + h)|a ← ವಿಸ್ತೀರ್ಣ({n}, {k})|p ← ಸುತ್ತಳತೆ({n}, {k})|a, p ತೋರಿಸಿ",
  "code.list":"ಅಂಕಗಳು ← ಬಲಗಡೆಯ ಪಟ್ಟಿ|ಅತಿಹೆಚ್ಚು ← ಮೊದಲ ಅಂಕ; ಮೊತ್ತ ← 0|ಅಂಕಗಳಲ್ಲಿ ಪ್ರತಿ m ಗೆ:|    m > ಅತಿಹೆಚ್ಚು ಆದರೆ: ಅತಿಹೆಚ್ಚು ← m|    ಮೊತ್ತ ← ಮೊತ್ತ + m|ಸರಾಸರಿ ← ಮೊತ್ತ ÷ {n}",
  "code.event":"ಗುಂಡಿ ಒತ್ತಿದಾಗ:|    ಎಣಿಕೆ ← ಎಣಿಕೆ + 1|    ಎಣಿಕೆ ತೋರಿಸಿ|ಎಣಿಕೆ = {n} ಆದಾಗ:|    ರಾಗ ನುಡಿಸಿ",
  "code.test":"ವ್ಯಾಖ್ಯೆ ಫಲಿತಾಂಶ(ಅಂಕ):|    ಅಂಕ > {P} ಆದರೆ: ಉತ್ತೀರ್ಣ   # ದೋಷವೇ?|    ಇಲ್ಲದಿದ್ದರೆ: ಅನುತ್ತೀರ್ಣ|# ಇರಬೇಕಾದ್ದು: ಅಂಕ ≥ {P}",
  "vn.t":"ಮೊತ್ತ","vn.i":"i","vn.j":"j","vn.c":"ಎಣಿಕೆ","vn.w":"w","vn.h":"h","vn.a":"a","vn.p":"p","vn.m":"m","vn.b":"ಅತಿಹೆಚ್ಚು","vn.s":"ಮೊತ್ತ",
  "v.price":"ಪ್ರತಿ ವಸ್ತುವಿನ ಬೆಲೆ","v.limit":"ಅನುಮತಿಸಿದ ಗರಿಷ್ಠ ಗುಣಲಬ್ಧ","v.len":"ಪಟ್ಟಿಯ ಉದ್ದ","v.goal":"ರಾಗಕ್ಕೆ ಒತ್ತುಗಳು","v.presses":"ಒತ್ತಿದ ಬಾರಿ","v.tune":"ರಾಗ ನುಡಿಯುವುದೇ?","v.mark":"ಅಂಕ","v.right":"ಸರಿಯಾದ ಫಲಿತಾಂಶ","v.buggy":"ದೋಷದ ಪ್ರೋಗ್ರಾಂ ಹೇಳುವುದು",
  "yes":"ಹೌದು","no":"ಇಲ್ಲ","pass":"ಉತ್ತೀರ್ಣ","fail":"ಅನುತ್ತೀರ್ಣ",
  "t1.bill":"ಚರ ಮೊತ್ತ 0 ಇಂದ ಆರಂಭ; ಲೂಪ್ {n} ಬಾರಿ ಓಡಿ ಪ್ರತಿ ಬಾರಿ {k} ಸೇರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೊತ್ತ = {t}.",
  "t2.bill":"ಚರಗಳಿಗೆ ಸ್ಪಷ್ಟ ಹೆಸರು (ಮೊತ್ತ, ಬೆಲೆ) ಮತ್ತು ಸರಿಯಾದ ಬಗೆ ಕೊಡಿ: ಸಂಖ್ಯೆಗಳು ಕೂಡುತ್ತವೆ, ಪಠ್ಯ ಜೋಡಣೆಯಾಗುತ್ತದೆ. ಲೂಪ್‌ನಿಂದ ಒಂದೇ ಸಾಲನ್ನು {n} ಬಾರಿ ಬರೆಯಬೇಕಿಲ್ಲ.",
  "t3.bill":"ಕೇಳಿ: ಆರಂಭದಲ್ಲಿ 'ಮೊತ್ತ ← 0' ಮರೆತರೆ ಏನು ತಪ್ಪಾಗುತ್ತದೆ? (ಹಳೆಯ ಮೌಲ್ಯ ಮುಂದುವರಿಯುತ್ತದೆ.)",
  "t1.grid":"ಹೊರ ಲೂಪ್ {n} ಬಾರಿ, ಒಳ ಲೂಪ್ ಪ್ರತಿಯೊಂದಕ್ಕೆ {n} ಬಾರಿ: {n} × {n} ಪರಿಶೀಲನೆ. {g} ಚೌಕಗಳು 'i × j ≤ {k} ಮತ್ತು i ≠ j' ಪೂರೈಸುತ್ತವೆ.",
  "t2.grid":"'ಮತ್ತು' ಗೆ ಎರಡೂ ನಿಜ ಬೇಕು, 'ಅಥವಾ' ಗೆ ಕನಿಷ್ಠ ಒಂದು, 'ಅಲ್ಲ' ತಿರುಗಿಸುತ್ತದೆ: ತರ್ಕ ದ್ವಾರಗಳ ಆಂಡ್, ಆರ್, ನಾಟ್ ನಿಯಮಗಳೇ.",
  "t3.grid":"ಕೇಳಿ: 'ಮತ್ತು' ಅನ್ನು 'ಅಥವಾ' ಮಾಡಿದರೆ ಹೆಚ್ಚು ಚೌಕಗಳಿಗೆ ಬಣ್ಣ ಬರುತ್ತದೆಯೇ, ಕಡಿಮೆಯೇ? ಏಕೆ?",
  "t1.func":"ವಿಸ್ತೀರ್ಣ(w, h) ಒಮ್ಮೆ ಬರೆದು ಇನ್‌ಪುಟ್ {n}, {k} ಯೊಂದಿಗೆ ಕರೆಯಲಾಗಿದೆ: ವಿಸ್ತೀರ್ಣ = {a} m², ಸುತ್ತಳತೆ = {p} m.",
  "t2.func":"ಕಾರ್ಯವಿಧಾನಗಳು ದೊಡ್ಡ ಪ್ರೋಗ್ರಾಂ ಅನ್ನು ಹೆಸರಿನ ಸಣ್ಣ ಭಾಗಗಳಾಗಿ ಒಡೆಯುತ್ತವೆ (ವಿಭಜನೆ). ಪ್ರತಿ ಭಾಗವನ್ನು ಬೇರೆಯಾಗಿ ಪರೀಕ್ಷಿಸಿ ಬೇರೆ ಪ್ರೋಗ್ರಾಂಗಳಲ್ಲಿ ಮತ್ತೆ ಬಳಸಬಹುದು.",
  "t3.func":"ಕೇಳಿ: ತೋಟ ಯೋಜನೆ ಪ್ರೋಗ್ರಾಂಗೆ ಇನ್ನೂ ಯಾವ ಕಾರ್ಯವಿಧಾನ ಬೇಕು? (ವೆಚ್ಚ(ವಿಸ್ತೀರ್ಣ, ಬೆಲೆ), ಬೀಜ(ವಿಸ್ತೀರ್ಣ) …)",
  "t1.list":"ಪಟ್ಟಿಯಲ್ಲಿ {n} ಅಂಕಗಳು. ಒಂದು ಲೂಪ್ ಪ್ರತಿ ಅಂಕ ನೋಡುತ್ತದೆ: ಅತಿಹೆಚ್ಚು {b}, ಸರಾಸರಿ {v}.",
  "t2.list":"ಪಟ್ಟಿಯಿಂದ ಒಂದೇ ಪ್ರೋಗ್ರಾಂ 5 ಅಂಕವಾಗಲಿ 5000 ಆಗಲಿ ಹೊಸ ಚರಗಳಿಲ್ಲದೆ ನಿಭಾಯಿಸುತ್ತದೆ. ಅದೇ ಲೂಪ್ ಯಾವ ಉದ್ದಕ್ಕೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t3.list":"ಕೇಳಿ: ಸರಾಸರಿಗಿಂತ ಹೆಚ್ಚಿನ ಅಂಕಗಳು ಎಷ್ಟು ಎಂದು ಹೇಗೆ ಎಣಿಸುತ್ತೀರಿ?",
  "t1.event":"ಪ್ರೋಗ್ರಾಂ ಕಾಯುತ್ತದೆ; ಪ್ರತಿ ಒತ್ತು 'ಎಣಿಕೆ ← ಎಣಿಕೆ + 1' ನಡೆಸುವ ಘಟನೆ. {k} ಒತ್ತುಗಳ ನಂತರ {n} ರಲ್ಲಿ ರಾಗ ನುಡಿಯುವುದೇ? {u}.",
  "t2.event":"ಘಟನೆ-ಆಧಾರಿತ ಪ್ರೋಗ್ರಾಂಗಳು ಏನಾದರೂ ಸಂಭವಿಸಿದಾಗ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ: ಗುಂಡಿ, ಸಂವೇದಕ, ಟೈಮರ್, ಸಂದೇಶ. ಫೋನ್, ಆಟ, ಸ್ಮಾರ್ಟ್ ಮನೆಗಳು ಹೀಗೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "t3.event":"ಕೇಳಿ: ಹೆಜ್ಜೆ ಎಣಿಕೆ ಸಾಧನ, ಹೊಗೆ ಎಚ್ಚರಿಕೆ, ಶಾಲೆಯ ಗಂಟೆ ಯಾವ ಘಟನೆ ಬಳಸಬಹುದು?",
  "t1.test":"ಅಂಕ {k} ಗೆ ಸರಿಯಾದ ಫಲಿತಾಂಶ '{r}', ಆದರೆ ದೋಷದ ಪ್ರೋಗ್ರಾಂ '{w}' ಎನ್ನುತ್ತದೆ.",
  "t2.test":"ಸಾಮಾನ್ಯ ಮೌಲ್ಯ, ಅಂಚುಗಳು (39, 40, 41), ತೀವ್ರ ಮೌಲ್ಯ (0, 100) ಪರೀಕ್ಷಿಸಿ. ದೋಷ ಸರಿಯಾಗಿ 40 ರಲ್ಲಿ ಮಾತ್ರ ಕಾಣುತ್ತದೆ — ಅಂಚಿನ ಸಂದರ್ಭ. ಒಂದನ್ನು ಬದಲಿಸಿ, ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ.",
  "t3.test":"ಕೇಳಿ: '# ಉತ್ತೀರ್ಣ ಅಂಕ 40' ನಂತಹ ಟಿಪ್ಪಣಿ ಏಕೆ ಬರೆಯಬೇಕು? (ಇತರರು, ನಂತರ ನೀವೂ, ಪ್ರೋಗ್ರಾಂ ಅರ್ಥಮಾಡಿ, ಪರೀಕ್ಷಿಸಿ, ಸರಿಪಡಿಸಬಹುದು.) ಸಹಪಾಠಿಯಿಂದ ನಿಮ್ಮ ಕೋಡ್ ಪರಿಶೀಲಿಸಿ ಬಳಕೆದಾರರಂತೆ ಬಳಸಿಸಿ.",
  "t4":"ಪ್ರೋಗ್ರಾಂಗಳು ಕೆಲವೇ ವಿಚಾರಗಳಿಂದ ಆಗುತ್ತವೆ: ಚರಗಳು, ಅನುಕ್ರಮ, ಆಯ್ಕೆ (ಆದರೆ), ಪುನರಾವರ್ತನೆ (ಲೂಪ್), ಕಾರ್ಯವಿಧಾನ, ಪಟ್ಟಿ, ಘಟನೆ. ಚರ ಕೋಷ್ಟಕದೊಂದಿಗೆ ಪ್ರೋಗ್ರಾಂ ಅನ್ನು ಸಾಲು ಸಾಲಾಗಿ ಓದುವುದನ್ನು ಅನುರೇಖನ ಎನ್ನುತ್ತಾರೆ.",
  "t5":"ತಂಡವಾಗಿ ಕೆಲಸ ಮಾಡಿ: ಹುಸಿಸಂಕೇತದಲ್ಲಿ ಯೋಜಿಸಿ, ಪ್ರೋಗ್ರಾಂ ಅನ್ನು ಕಾರ್ಯವಿಧಾನಗಳಾಗಿ ಒಡೆಯಿರಿ, ಟಿಪ್ಪಣಿ ಬರೆಯಿರಿ, ಅನೇಕ ಸಂದರ್ಭಗಳಿಂದ ಪರೀಕ್ಷಿಸಿ, ಅಂತಿಮ ಆವೃತ್ತಿಗೆ ಮೊದಲು ಬಳಕೆದಾರರ ಅಭಿಪ್ರಾಯ ಕೇಳಿ.",
  "q1.bill":"ಫಲಕದಲ್ಲಿ: ಮೊತ್ತ 0 ಇಂದ ಆರಂಭ, ಲೂಪ್ {n} ಬಾರಿ ಓಡಿ ಪ್ರತಿ ಬಾರಿ {k} ಸೇರಿಸುತ್ತದೆ. ಕೊನೆಗೆ ಮೊತ್ತ ಎಷ್ಟು?",
  "s1.bill":"ಪ್ರತಿ ಸುತ್ತು {k} ಸೇರಿಸುತ್ತದೆ; ಲೂಪ್ {n} ಬಾರಿ ಓಡುತ್ತದೆ",
  "a1.bill":"ಮೊತ್ತ = {t}",
  "q1.grid":"ಫಲಕದಲ್ಲಿ: i, j 1 ರಿಂದ {n} ವರೆಗೆ; i × j ≤ {k} ಮತ್ತು i ≠ j ಆದರೆ ಚೌಕಕ್ಕೆ ಬಣ್ಣ. ಎಷ್ಟು ಚೌಕಗಳಿಗೆ ಬಣ್ಣ?",
  "s1.grid":"ಪ್ರತಿ ಜೋಡಿ (i, j) ಪರಿಶೀಲಿಸಿ: {n} × {n} ಜೋಡಿಗಳು",
  "s1.grid2":"ಎರಡೂ ಷರತ್ತು ಪೂರೈಸಿದ ಜೋಡಿಗಳು: {g}",
  "q1.func":"ಫಲಕದಲ್ಲಿ: ವಿಸ್ತೀರ್ಣ(w, h) w × h ಹಿಂದಿರುಗಿಸುತ್ತದೆ, ಸುತ್ತಳತೆ(w, h) 2 × (w + h) ಹಿಂದಿರುಗಿಸುತ್ತದೆ. ವಿಸ್ತೀರ್ಣ({n}, {k}), ಸುತ್ತಳತೆ({n}, {k}) ಏನು ಕೊಡುತ್ತವೆ?",
  "a1.func":"ವಿಸ್ತೀರ್ಣ = {a} m², ಸುತ್ತಳತೆ = {p} m",
  "q1.list":"ಫಲಕದಲ್ಲಿ: ಅಂಕಗಳು = [{l}]. ಲೂಪ್ ಅನುರೇಖಿಸಿ: ಅತಿಹೆಚ್ಚು ಅಂಕ ಮತ್ತು ಸರಾಸರಿ ಎಷ್ಟು?",
  "s1.list":"ಇದುವರೆಗಿನ ಅತಿ ದೊಡ್ಡ ಮೌಲ್ಯ ನೆನಪಿಡಿ, ಪ್ರತಿ ಅಂಕವನ್ನು ಮೊತ್ತಕ್ಕೆ ಸೇರಿಸಿ",
  "a1.list":"ಅತಿಹೆಚ್ಚು = {b}; ಸರಾಸರಿ = {v}",
  "q1.event":"ಫಲಕದಲ್ಲಿ: ಎಣಿಕೆ {n} ತಲುಪಿದಾಗ ರಾಗ ನುಡಿಯುತ್ತದೆ. ಗುಂಡಿಯನ್ನು {k} ಬಾರಿ ಒತ್ತಲಾಯಿತು. ರಾಗ ನುಡಿಯುತ್ತದೆಯೇ?",
  "s1.event":"ಪ್ರತಿ ಒತ್ತು ಎಣಿಕೆಗೆ 1 ಸೇರಿಸುತ್ತದೆ; {n} ಜೊತೆ ಹೋಲಿಸಿ",
  "a1.yes":"ಹೌದು: ಎಣಿಕೆ {n} ತಲುಪಿತು","a1.no":"ಇಲ್ಲ: ಎಣಿಕೆ {n} ತಲುಪುವುದಿಲ್ಲ",
  "q1.test":"ಫಲಕದಲ್ಲಿ: ಅಂಕ {k}, ಉತ್ತೀರ್ಣ ಅಂಕ {P}. ಪ್ರೋಗ್ರಾಂ ಏನು ಹೇಳಬೇಕು, ದೋಷದ ಸಾಲು 'ಅಂಕ > {P} ಆದರೆ' ಏನು ಹೇಳುತ್ತದೆ?",
  "a1.test":"ಹೇಳಬೇಕಾದ್ದು '{r}'; ದೋಷದ ಪ್ರೋಗ್ರಾಂ ಹೇಳುವುದು '{w}'",
  "q2":"ಅನುರೇಖಿಸಿ: x ← {x}; {r} ಬಾರಿ ಪುನರಾವರ್ತಿಸಿ: x ← x + {d}. ಕೊನೆಗೆ x ಎಷ್ಟು?",
  "s2":"ಲೂಪ್‌ನ ಒಳಭಾಗ {r} ಬಾರಿ ಓಡುತ್ತದೆ",
  "q3":"ಎಷ್ಟು ನಕ್ಷತ್ರ ಮುದ್ರಣವಾಗುತ್ತವೆ? i = 1 ರಿಂದ {a} ವರೆಗೆ: j = 1 ರಿಂದ {b} ವರೆಗೆ: ★ ಮುದ್ರಿಸಿ",
  "s3":"ಹೊರ ಲೂಪ್‌ನ {a} ಸುತ್ತುಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೆ ಒಳ ಲೂಪ್ {b} ಬಾರಿ ಓಡುತ್ತದೆ",
  "a3":"{s} ನಕ್ಷತ್ರಗಳು",
  "q4":"ಇವುಗಳಲ್ಲಿ ಯಾವ ಮೌಲ್ಯಗಳು 'x > {a} ಮತ್ತು x < {b}' ಅನ್ನು ನಿಜವಾಗಿಸುತ್ತವೆ? {l}",
  "q5":"ವ್ಯಾಖ್ಯೆ f(p, q): ಹಿಂದಿರುಗಿಸಿ 2 × p + q. f({a}, {b}) ಏನು ಕೊಡುತ್ತದೆ?",
  "q6":"ಒಂದು ಪ್ರೋಗ್ರಾಂ {a} ರಿಂದ {b} ವರ್ಷದ ವಯಸ್ಸನ್ನು ಸ್ವೀಕರಿಸಬೇಕು. ಅಂಚುಗಳನ್ನು ಪರೀಕ್ಷಿಸುವ ನಾಲ್ಕು ಮೌಲ್ಯಗಳು ಯಾವುವು?",
  "s6":"ಪ್ರತಿ ತುದಿಯ ಸ್ವಲ್ಪ ಹೊರಗೆ ಮತ್ತು ಸ್ವಲ್ಪ ಒಳಗೆ ಪರೀಕ್ಷಿಸಿ:",
  "a6":"{a} (ತಿರಸ್ಕರಿಸು), {b} (ಸ್ವೀಕರಿಸು), {c} (ಸ್ವೀಕರಿಸು), {d} (ತಿರಸ್ಕರಿಸು)",
  "c.prog":"ಪ್ರೋಗ್ರಾಂ (ಹುಸಿಸಂಕೇತ)","c.vars":"ಚರಗಳು","c.total":"ಮೊತ್ತ","c.count":"ಎಣಿಕೆ","c.area":"ವಿಸ್ತೀರ್ಣ","c.per":"ಸುತ್ತಳತೆ","c.marks":"ಅಂಕಗಳು","c.best":"ಅತಿಹೆಚ್ಚು","c.avg":"ಸರಾಸರಿ","c.events":"ಘಟನೆಗಳಿಗೆ ಕಾಯುತ್ತಿದೆ…","c.expect":"ಇರಬೇಕಾದ್ದು","c.got":"ಪ್ರೋಗ್ರಾಂ ಹೇಳುವುದು","c.bug":"ದೋಷ",
  "ex.text":"🪪 ಸ್ಟ್ರಿಂಗ್‌ಗಳು: ವಿದ್ಯಾರ್ಥಿ ಗುರುತಿನ ಕೋಡ್",
  "code.text":"ವರ್ಷ ← \"2026\"|ಕೋಡ್ ← ವರ್ಷ + \"-\" + ತರಗತಿ + \"-\" + ಹಾಜರಿ|ಉ ← ಉದ್ದ(ಕೋಡ್)|ಭಾಗ ← ಉಪಸ್ಟ್ರಿಂಗ್(ಕೋಡ್, 9, 3)",
  "vn.y":"ವರ್ಷ",
  "vn.d":"ಕೋಡ್",
  "vn.l":"ಉದ್ದ",
  "vn.r":"ಭಾಗ",
  "t1.text":"+ ನಿಂದ ಸ್ಟ್ರಿಂಗ್ ಜೋಡಣೆ (ಸಂಯೋಜನೆ) ವರ್ಷ, ತರಗತಿ {n}, ಹಾಜರಿ ಸಂಖ್ಯೆ {k} ಯಿಂದ ಕೋಡ್ {d} ಮಾಡುತ್ತದೆ. ಅದರಲ್ಲಿ {l} ಅಕ್ಷರಗಳು.",
  "t2.text":"ಉಪಸ್ಟ್ರಿಂಗ್ ಸ್ಟ್ರಿಂಗ್‌ನ ಒಂದು ಭಾಗ ತೆಗೆಯುತ್ತದೆ: {d} ಯ 9 ರಿಂದ 11 ಅಕ್ಷರಗಳು ಹಾಜರಿ ಸಂಖ್ಯೆ {r} ಕೊಡುತ್ತವೆ. ಇಲ್ಲಿ ಸ್ಥಾನ 1 ರಿಂದ; ಅನೇಕ ಭಾಷೆಗಳು 0 ರಿಂದ ಎಣಿಸುತ್ತವೆ.",
  "t3.text":"ಕೇಳು: ಹಾಜರಿ ಸಂಖ್ಯೆಗೆ ಮುಂದೆ ಸೊನ್ನೆ ಹಾಕದಿದ್ದರೆ (025 ಬದಲು 25) ಏನು ತಪ್ಪಾಗುತ್ತದೆ?",
  "t7":"ಶೇಷ ಶೇಷ ಕೊಡುತ್ತದೆ: 17 ಶೇಷ 5 = 2. ಸಮ-ಬೆಸ (n ಶೇಷ 2), ಗಡಿಯಾರದ ಗಂಟೆ (h ಶೇಷ 12), ಪ್ರತಿ 3ನೇ ವಸ್ತು ಆರಿಸಲು ಬಳಸುತ್ತೇವೆ.",
  "t8":"ಕಾರ್ಯವಿಧಾನ ತನ್ನನ್ನು ಕರೆದ ಸಾಲಿಗೆ ಮೌಲ್ಯ ಹಿಂದಿರುಗಿಸಬಹುದು: ವಿಸ್ತೀರ್ಣ(ಅ, ಎ) ಅ × ಎ ಹಿಂದಿರುಗಿಸುತ್ತದೆ. ದೋಷಗಳು ಮೂರು ಬಗೆ: ವಾಕ್ಯರಚನೆ (ನಿಯಮ ಮುರಿದಿದೆ, ನಡೆಯದು), ಚಾಲನೆ ವೇಳೆ (ನಡುವೆ ನಿಲ್ಲುತ್ತದೆ), ತರ್ಕ (ನಡೆಯುತ್ತದೆ ಆದರೆ ತಪ್ಪು ಉತ್ತರ).",
  "q1.text":"ಫಲಕದಲ್ಲಿ: ಕೋಡ್ \"2026\", ತರಗತಿ {n} (2 ಅಂಕಿ), ಹಾಜರಿ {k} (3 ಅಂಕಿ) ಯನ್ನು \"-\" ನಿಂದ ಜೋಡಿಸುತ್ತದೆ. ಕೋಡ್ ಏನು, ಅದರ ಉದ್ದ, ಉಪಸ್ಟ್ರಿಂಗ್(ಕೋಡ್, 9, 3) ಏನು?",
  "s1.text":"ಉದ್ದ = {l} ಅಕ್ಷರ",
  "s2.text":"ಅಕ್ಷರ 9 ರಿಂದ 11 → {r}",
  "a1.text":"{d}, ಉದ್ದ {l}, ಭಾಗ {r}",
  "q8":"{a} ಶೇಷ {b} ಕಂಡುಹಿಡಿ.",
  "s8":"ಶೇಷ ಭಾಗಾಕಾರದ ನಂತರ ಶೇಷವನ್ನು ಮಾತ್ರ ಇಡುತ್ತದೆ",
  "op":"ಶೇಷ"
 }
},
kw:{
  en:{law:["coding","programming","variable","nested loop","procedure","debug","test case","event-driven","in code"],
    ex:{text:["string", "concatenat", "substring", "id code"],bill:["shopping bill","total variable","variable total"],grid:["nested loop","multiplication grid","compound condition"],func:["procedure","parameters"],list:["list of marks","list of test marks","array"],event:["event-driven","button is pressed","when the button"],test:["debugging","test cases","edge case","testing a program"]},
    cd:["coding","programming","variable","nested loop","procedure with","debugging","event-driven","test cases"],
    param:{n:["count"],k:["value"]}},
  es:{law:["programación","variable","bucle","procedimiento","depurar","casos de prueba"],
    ex:{text:["cadena", "concatenar", "subcadena"],bill:["factura de compras","variable total"],grid:["bucles anidados","tabla de multiplicar"],func:["procedimiento","parámetros"],list:["lista de notas"],event:["al pulsar","programa por eventos"],test:["depurar","caso límite","casos de prueba"]},
    cd:["programación","bucle","procedimiento con","depurar","variable total"],
    param:{n:["cantidad"],k:["valor"]}},
  hi:{law:["प्रोग्रामिंग","प्रोग्राम","लूप","प्रक्रिया","त्रुटि सुधार","कोडिंग"],
    ex:{text:["स्ट्रिंग", "उपस्ट्रिंग", "पहचान कोड"],bill:["खरीदारी का बिल"],grid:["लूप के अंदर लूप","गुणन ग्रिड"],func:["प्राचल","क्षेत्रफल प्रक्रिया"],list:["अंकों की सूची"],event:["बटन दबे","जब बटन"],test:["प्रोग्राम का परीक्षण","त्रुटि सुधार"]},
    cd:["प्रोग्रामिंग","प्रोग्राम","कोडिंग"],
    param:{n:["गिनती"],k:["मान"]}},
  te:{law:["ప్రోగ్రామింగ్","ప్రోగ్రామ్","చరరాశి","లూప్","దోష సవరణ","కోడింగ్"],
    ex:{text:["స్ట్రింగ్", "ఉపస్ట్రింగ్", "గుర్తింపు కోడ్"],bill:["కొనుగోలు బిల్లు"],grid:["గూడు లూప్","గుణకార పట్టిక"],func:["పరామితి","తోట వైశాల్యం"],list:["మార్కుల జాబితా"],event:["బటన్ నొక్క"],test:["ప్రోగ్రామ్ పరీక్ష","దోష సవరణ"]},
    cd:["ప్రోగ్రామింగ్","ప్రోగ్రామ్","కోడింగ్"],
    param:{n:["లెక్క"],k:["విలువ"]}},
  ta:{law:["நிரலாக்கம்","நிரல்","சுழற்சி","செயல்முறை அளபுரு","பிழை திருத்த","குறிமுறை"],
    ex:{text:["சரங்கள்", "உட்சரம்", "அடையாளக் குறியீடு"],bill:["விலைச்சீட்டு"],grid:["உட்சுழற்சி","பெருக்கல் கட்டம்"],func:["அளபுரு","தோட்டப் பரப்பு"],list:["மதிப்பெண் பட்டியல்"],event:["பொத்தான் அழுத்தி"],test:["நிரலைச் சோதி","பிழை திருத்த"]},
    cd:["நிரலாக்கம்","நிரல்"],
    param:{n:["எண்ணிக்கை"],k:["மதிப்பு"]}},
  kn:{law:["ಪ್ರೋಗ್ರಾಮಿಂಗ್","ಪ್ರೋಗ್ರಾಂ","ಲೂಪ್","ಕಾರ್ಯವಿಧಾನ","ದೋಷ ಸರಿಪಡಿ","ಕೋಡಿಂಗ್"],
    ex:{text:["ಸ್ಟ್ರಿಂಗ್", "ಉಪಸ್ಟ್ರಿಂಗ್", "ಗುರುತಿನ ಕೋಡ್"],bill:["ಖರೀದಿ ಬಿಲ್"],grid:["ಗೂಡು ಲೂಪ್","ಗುಣಾಕಾರ ಕೋಷ್ಟಕ"],func:["ನಿಯತಾಂಕ","ತೋಟದ ವಿಸ್ತೀರ್ಣ"],list:["ಅಂಕಗಳ ಪಟ್ಟಿ"],event:["ಗುಂಡಿ ಒತ್ತಿ"],test:["ಪ್ರೋಗ್ರಾಂ ಪರೀಕ್ಷೆ","ದೋಷ ಸರಿಪಡಿ"]},
    cd:["ಪ್ರೋಗ್ರಾಮಿಂಗ್","ಪ್ರೋಗ್ರಾಂ","ಕೋಡಿಂಗ್"],
    param:{n:["ಎಣಿಕೆ"],k:["ಮೌಲ್ಯ"]}}
}
});
})(window.TB);
