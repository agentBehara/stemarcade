// Decimals & Place Value — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='decimals', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const PL=[100000,10000,1000,100,10,1];            // place of each column in hundredths: 1000, 100, 10, 1, 0.1, 0.01
const HEAD=['1000','100','10','1','0.1','0.01'];
const d2=x=>isFinite(x)?(Math.round(x*100)/100).toFixed(2):'—';  // money-style: always two decimal places
const dig=N=>PL.map(q=>Math.floor(N/q)%10);
const pv=N=>{ const d=dig(N), v=['1000','100','10','1','0.1','0.01'], o=[]; d.forEach((k,i)=>{ if(k) o.push(k+'×'+v[i]); }); return o.length?o.join(' + '):'0'; };
const UNIT={receipt:'',race:'s',rain:'mm',height:'m',cloth:'',share:'',jug:''};
// a/b as a decimal by long division: digits, remainders and the repeating block (marked with an overline)
const longdiv=(n,d)=>{ const q0=Math.floor(n/d); let r=n%d; const digs=[], rems=[], seen={}; let rep=-1;
  while(r&&digs.length<12){ if(seen[r]!=null){ rep=seen[r]; break; } seen[r]=digs.length; rems.push(r); r*=10; digs.push(Math.floor(r/d)); r%=d; }
  const ds=digs.map(String); let str=String(q0)+(ds.length?'.':'');
  str+=rep<0?ds.join(''):ds.slice(0,rep).join('')+ds.slice(rep).map(x=>x+'\u0305').join('');
  return {str,term:rep<0&&r===0,rems,q0}; };
// long division, the standard algorithm: N (text, may have a point) ÷ whole D; up to 3 decimal places
const LD=(Ns,D,md=3)=>{ const [ip,fp='']=Ns.split('.'), il=ip.length, dg=(ip+fp).split('').map(Number), st=[], qd=[]; let cur=0, started=false;
  for(let i=0;i<14;i++){ if(i>=dg.length){ if(cur===0||i-il>=md) break; dg.push(0); }
    cur=cur*10+dg[i]; const q=Math.floor(cur/D); if(q>0||started||i>=il-1){ started=true; st.push({i,cur,q,sub:q*D,rem:cur-q*D}); } qd.push(q); cur-=q*D; }
  let qs=qd.slice(0,il).join('').replace(/^0+(?=\d)/,''); if(qd.length>il) qs+='.'+qd.slice(il).join('');
  return {dg,il,st,qs,rem:cur}; };
const nd=X=>X%10?2:X%100?1:0;   // decimal places of a number stored in hundredths
const wu=(x,ex)=>x+(UNIT[ex.id]?' '+UNIT[ex.id]:'');
function extra(p,A,B){ const op=p.op; if(op==='+'||op==='−'||!op) return {std:true};
  const a=A/100, b=B/100, o={std:false,op,ea:Math.round(a),eb:Math.round(b)};
  if(op==='×'){ const da=nd(A), db=nd(B), ia=A/Math.pow(10,2-da), ib=B/Math.pow(10,2-db), pr=ia*ib, pl=da+db; Object.assign(o,{da,db,ia,ib,pr,pl,res:fmt(pr/Math.pow(10,pl),pl),v:pr/Math.pow(10,pl),est:fmt(o.ea*o.eb)}); }
  else if(op==='÷'){ const k=nd(B), Nn=Math.round(A*Math.pow(10,k))/100, Dd=Math.round(B*Math.pow(10,k))/100; Object.assign(o,{k,Nn:fmt(Nn,2),Dd:fmt(Dd,2),LDV:B>0&&Number.isInteger(Math.round(Dd*100)/100)?LD(String(+Nn.toFixed(2)),Math.round(Dd)):null,ok:B>0,v:B>0?a/b:NaN,res:B>0?fmt(Math.round(a/b*1000)/1000,3):'—',est:o.eb>0?fmt(o.ea/o.eb,1):'—'}); }
  else { const n=Math.round(a), d=Math.max(1,Math.round(b)), L=longdiv(n,d); Object.assign(o,{n,d,L,res:L.str,v:n/d,ok:true}); }
  return o; }
TB.topic({
id:ID, subj:'math', ord:61, short:"0.1, 0.01",
hint:[],
// the words decimal / place value / tenths / hundredths (any language) put a prompt here, not on rainfall averages or speed
route:[{kw:'decw',s:9}],
formula:'0.1 = 1/10,  0.01 = 1/100',
params:{ a:{l:'p.a',u:'',min:0,max:999.99,step:0.01}, b:{l:'p.b',u:'',min:0,max:999.99,step:0.01}, op:{l:'p.op',choice:['+','−','×','÷','a/b']} },
examples:[
  {id:'receipt',set:{a:45.75,b:12.5,op:'+'}},
  {id:'race',set:{a:12.85,b:12.9,op:'−'}},
  {id:'rain',set:{a:23.4,b:8.75,op:'+'}},
  {id:'height',set:{a:1.6,b:1.52,op:'−'}},
  {id:'cloth',set:{a:2.5,b:120.5,op:'×'}},
  {id:'share',set:{a:45.6,b:4,op:'÷'}},
  {id:'jug',set:{a:1,b:3,op:'a/b'}},
  {id:'pack',set:{a:936,b:24,op:'÷'},ld:true}
],
calc(p){ const A=Math.round(clamp(+p.a||0,0,999.99)*100), B=Math.round(clamp(+p.b||0,0,999.99)*100), plus=p.op!=='−';
  const X=plus?A:Math.max(A,B), Y=plus?B:Math.min(A,B), R=plus?X+Y:X-Y;
  const dx=dig(X), dy=dig(Y), dr=dig(R), carry=[0,0,0,0,0,0]; let k=0;
  for(let i=5;i>=0;i--){ if(plus){ const s=dx[i]+dy[i]+k; k=s>=10?1:0; if(i>0) carry[i-1]=k; } else { const s=dx[i]-dy[i]-k; k=s<0?1:0; if(i>0) carry[i-1]=k; } }
  return {A,B,X,Y,R,dx,dy,dr,carry,plus,o:plus?'+':'−',a:d2(A/100),b:d2(B/100),x:d2(X/100),y:d2(Y/100),r:d2(R/100),
    a1:fmt(Math.round(A/10)/10,1),a0:String(Math.round(A/100)),r1:fmt(Math.round(R/10)/10,1),r0:String(Math.round(R/100)),cmp:A>B?'>':A<B?'<':'=',pva:pv(A),...extra(p,A,B)}; },
vals(p,r,ex){ if(!r.std){ const rows=[[tx(ex.id+'.a'),r.a],[tx(ex.id+'.b'),r.b]];
    if(r.op==='×') rows.push([tx('v.prod'),r.res],[tx('v.places'),String(r.pl)],[tx('v.est'),r.est]);
    else if(r.op==='÷') rows.push([tx('v.quot'),r.res],[tx('v.est'),r.est]);
    else rows.push(['a/b',r.n+'/'+r.d],[tx('v.dec'),r.res],[tx('v.kind'),tx(r.L.term?'c.term':'c.rep')]);
    return rows; }
  return [[tx(ex.id+'.a'),wu(r.a,ex)],[tx(ex.id+'.b'),wu(r.b,ex)],[tx(r.plus?'v.sum':'v.diff'),wu(r.r,ex)],[tx('v.pv'),r.pva],
  [tx('v.r1'),r.a1],[tx('v.r0'),r.a0],[tx('v.cmp'),`${r.a} ${r.cmp} ${r.b}`]]; },
simple(p,r,ex){ const out=[], id=ex.id, op=p.op, la=tx(id+'.a'), lb=tx(id+'.b');
  const own={cloth:'×',share:'÷',pack:'÷',jug:'a/b'}[id]||(id==='race'||id==='height'?'−':'+'), me=own===op;
  if(r.std){ const plus=r.plus;
    out.push(me?{receipt:`A receipt: rice ${r.a} and vegetables ${r.b}. What is the total?`,race:`Runner 1 finishes in ${r.a} s (seconds), runner 2 in ${r.b} s. How big is the gap?`,rain:`It rained ${r.a} mm (millimetres) on Monday and ${r.b} mm on Tuesday. How much in all?`,height:`Student 1 is ${r.a} m tall, student 2 is ${r.b} m. How much taller is one?`}[id]||`${plus?'Add':'Subtract'} ${r.a} and ${r.b}.`:`${plus?'Add':'Find the difference between'} ${r.a} and ${r.b}.`);
    out.push('The <b>decimal point</b> splits whole ones from parts: the 1st digit after it counts <b>tenths</b> (1/10), the 2nd counts <b>hundredths</b> (1/100). Line up the points so tenths sit under tenths.');
    out.push(plus?`Add column by column from the right; 10 hundredths carry over as 1 tenth: ${r.x} + ${r.y} = <b>${wu(r.r,ex)}</b>.`:`Take the smaller from the bigger; borrow 1 tenth as 10 hundredths if needed: ${r.x} − ${r.y} = <b>${wu(r.r,ex)}</b>.${r.A<r.B?' (We swapped them so the bigger comes first.)':''}`);
    out.push(id==='race'&&me?(r.cmp==='='?'A dead heat: same time.':`The smaller time wins: ${r.A<r.B?'runner 1':'runner 2'}.`):id==='height'&&me?`1 m = 100 cm, so that is ${fmt(R100(r.R),0)} cm.`:`Rounded: ${r.r} is about ${r.r1} (1 decimal place) or ${r.r0} (nearest whole).`);
    out.push('Try it: move a slider by 0.01 and watch only the hundredths column change.'); return out; }
  if(op==='×'){
    out.push(me?`Cloth costs ${r.b} per metre. You buy ${r.a} m. What is the cost?`:`Multiply ${r.a} × ${r.b}.`);
    out.push('To multiply decimals: ignore the points, multiply as whole numbers, then put back as many <b>decimal places</b> (digits after the point) as both numbers have together.');
    out.push(`${fmt(r.ia)} × ${fmt(r.ib)} = ${fmt(r.pr)}. Decimal places: ${r.da} + ${r.db} = ${r.pl}, so the answer is <b>${r.res}</b>.`);
    out.push(`Rough check: round each number first, ${r.ea} × ${r.eb} = ${r.est}. The exact answer should be in the same range.${me?` So the cloth costs <b>${r.res}</b>.`:''}`);
    out.push('Try it: make the length 1. The cost equals the price of one metre.'); return out; }
  if(op==='÷'){
    if(!r.ok){ out.push(`${r.a} ÷ 0: share among nobody?`); out.push('You <b>cannot divide by zero</b>: no number times 0 gives '+r.a+'.'); out.push('Try it: make the second number bigger than 0.'); return out; }
    out.push(me&&id==='pack'?`${fmt(p.a)} eggs go into trays of ${fmt(p.b)}. How many trays?`:me?`${r.a} is shared equally by ${fmt(p.b)} ${p.b===1?'person':'people'}.`:`Divide ${r.a} ÷ ${r.b}.`);
    out.push(r.k?`Dividing by a decimal is awkward, so multiply <b>both</b> numbers by ${r.k===1?10:100} to make the divisor whole: ${r.a} ÷ ${r.b} becomes ${r.Nn} ÷ ${r.Dd}. The answer does not change.`:'<b>Long division</b> repeats: divide, multiply, subtract, bring down the next digit. Past the point, keep going with zeros.');
    const ex2=Math.abs(Math.round(r.v*1000)/1000-r.v)<1e-9?'=':'≈';
    out.push(`${r.Nn} ÷ ${r.Dd} ${ex2} <b>${r.res}</b>.${id==='share'&&me?` Each person gets <b>${r.res}</b>.`:''}${id==='pack'&&me?(Number.isInteger(r.v)?` Exactly ${r.res} full trays.`:` So ${Math.floor(r.v)} full trays and one part-filled tray.`):''}`);
    if(r.est!=='0'&&r.est!=='—') out.push(`Check with an estimate: ${r.ea} ÷ ${r.eb} ≈ ${r.est}.`);
    out.push('Try it: divide by 10 or 100. The point just moves 1 or 2 places left.'); return out; }
  out.push(me?`A jug holds ${r.n}/${r.d} of a litre. What is that as a decimal?`:`Write the fraction ${r.n}/${r.d} as a decimal (the board uses the nearest whole numbers).`);
  out.push(`A fraction is a division: ${r.n}/${r.d} means ${r.n} ÷ ${r.d}. Do long division and keep adding zeros after the point.`);
  out.push(r.L.term?`${r.n} ÷ ${r.d} = <b>${r.res}</b>. The remainder reaches 0, so the decimal <b>stops</b> (terminating).`:!r.res.includes('\u0305')?`${r.n} ÷ ${r.d} ≈ <b>${r.res}</b>, and the digits keep going. The repeating block is longer than the 12 digits shown.`:`${r.n} ÷ ${r.d} = <b>${r.res}</b>. A remainder comes back, so the digits <b>repeat for ever</b>; a bar over a digit marks the repeating part.`);
  out.push('Decimals stop only when the bottom number is made of 2s and 5s (like 4, 8, 10, 20).');
  out.push('Try it: set the bottom to 3, then to 8. One repeats, one stops.'); return out; },
talk(p,r,ex){ const o={a:r.a,b:r.b,x:r.x,y:r.y,r:r.r,pv:r.pva,t:r.dx[4],c:r.cmp,r1:r.r1,r0:r.r0,cm:fmt(R100(r.R),0)};
  if(!r.std){ Object.assign(o,{res:r.res,est:r.est||'',pl:r.pl,ia:r.ia,ib:r.ib,pr:r.pr,k:r.k,N:r.Nn,D:r.Dd,n:r.n,d:r.d});
    const t4=tx('t4.'+({'×':'cloth','÷':'share','a/b':'jug'}[r.op]===ex.id?ex.id:'gen'),o);
    if(r.op==='×') return [tx('t1x',o),tx('t2x',o),tx('t3x',o),t4];
    if(r.op==='÷'){ const L=r.LDV, s0=L&&L.st[0]; const o5={c:s0?s0.cur:0,d:r.Dd,q:s0?s0.q:0,m:s0?s0.sub:0,r:s0?s0.rem:0};
      return [tx(r.ok?'t1d':'t1z',o),tx('t2d',o),tx('t3d',o),t4].concat(s0?[tx('t5ld',o5)]:[]); }
    return [tx('t1f',o),tx(r.L.term?'t2f':'t2r',o),tx('t3f',o),t4]; }
  return [tx('t1',o),tx(r.plus?'t2p':'t2m',o),tx('t3',o),tx('t4.'+(['cloth','share','jug','pack'].includes(ex.id)?'gen':ex.id),o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%8)/8, inA=fin?1:clamp(ph/0.18,0,1), col=fin?6:clamp(Math.floor((ph-0.25)/0.08),0,6), pulse=fin?0:0.5+0.5*Math.sin(t*5);
  c.save();
  if(!r.std){ const L=[]; if(r.op==='×') L.push(r.a+' × '+r.b,r.ia+' × '+r.ib+' = '+r.pr,tx('c.places',{n:r.pl}),'= '+r.res,tx('c.est',{e:r.est}));
      else if(r.op==='÷') L.push(r.a+' ÷ '+r.b,r.k?tx('c.shift',{k:Math.pow(10,r.k),N:r.Nn,D:r.Dd}):r.Nn+' ÷ '+r.Dd,'= '+r.res,tx('c.est',{e:r.est}),r.ok?r.res+' × '+r.b+' ≈ '+r.a:tx('c.zero'));
      else L.push(r.n+'/'+r.d+' = '+r.n+' ÷ '+r.d,tx('c.rems',{l:r.L.rems.slice(0,8).join(', ')+(r.L.rems.length>8?' …':'')}),'= '+r.res,tx(r.L.term?'c.term':'c.rep'));
      const sh=fin?L.length:Math.min(L.length,1+Math.floor(ph*1.4*L.length)), LDV=r.op==='÷'&&r.ok&&(ex.ld||ex.id==='share')?r.LDV:null;
      c.fillStyle=THEME.panel; rr(c,30,40,560,440,14); c.fill();
      if(LDV){ this.drawLD(c,LDV,r.Dd,fin?1:clamp(ph*1.3,0,1));
        L.forEach((s2,i)=>{ if(i>=sh) return; c.font='800 '+(i===0?22:17)+'px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=i===L.length-1?THEME.gold:i===0?THEME.ink:THEME.vel; c.fillText(s2,392,80+i*52,188); }); }
      else L.forEach((s2,i)=>{ if(i>=sh) return; c.font='800 '+(i===0?34:24)+'px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillStyle=i===L.length-1?THEME.gold:i===0?THEME.ink:THEME.vel; c.fillText(s2,50,90+i*80,520); });
      if(r.op==='÷'&&r.ok&&!LDV){ const n0=Math.min(12,Math.floor(r.v)), w=Math.min(40,500/Math.max(1,n0)); for(let i=0;i<n0;i++){ c.fillStyle='#ffb74d'; rr(c,50+i*w,450,w-4,16,4); c.fill(); } } }
  else {
  // the place-value chart: 6 columns + the point
  const X0=40, CW=64, PW=26, xs=[0,1,2,3,4,5].map(i=>X0+i*CW+(i>=4?PW:0)), ptx=X0+4*CW+PW/2, rows=[118,178,262], top=50;
  c.fillStyle=THEME.panel; rr(c,X0-10,top-14,6*CW+PW+20,262+46-top+14,12); c.fill();
  c.font='800 16px '+CF; c.textAlign='center'; c.textBaseline='middle';
  HEAD.forEach((h,i)=>{ c.fillStyle=i>=4?THEME.vel:THEME.gold; c.fillText(h,xs[i]+CW/2,top+8); });
  c.strokeStyle=THEME.grid; c.lineWidth=2; xs.forEach(x=>{ c.beginPath(); c.moveTo(x,top+24); c.lineTo(x,308); c.stroke(); });
  const lead=(d,i)=>{ if(d[i]) return false; for(let j=0;j<i;j++) if(d[j]) return false; return i<3; };   // hide leading zeros before the ones column
  const row=(d,y,slide,colr,upto)=>{ c.font='800 34px '+CF; d.forEach((k,i)=>{ if(lead(d,i)) return; if(upto!=null&&i<upto) return; c.fillStyle=colr; c.fillText(String(k),xs[i]+CW/2+(1-slide)*300,y); }); };
  row(r.dx,rows[0],inA,THEME.ink); row(r.dy,rows[1],inA,THEME.ink);
  c.fillStyle=THEME.force; c.font='800 34px '+CF; c.fillText(r.o,X0+6,rows[1]);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0+20,rows[1]+36); c.lineTo(xs[5]+CW-6,rows[1]+36); c.stroke();
  // the result, column by column from the right; carries / borrows above
  const shown=6-col; row(r.dr,rows[2],1,THEME.good,shown);
  c.font='800 16px '+CF; c.fillStyle=THEME.force; for(let i=0;i<6;i++) if(r.carry[i]&&i>=shown-1&&col>0) c.fillText(r.plus?'+1':'−1',xs[i]+CW/2,rows[0]-34);
  if(col<6&&col>0){ const i=6-col; c.strokeStyle=THEME.gold; c.lineWidth=3+2*pulse; c.strokeRect(xs[i]+4,top+26,CW-8,262+34-top-26); }
  // the decimal point column
  [rows[0],rows[1],rows[2]].forEach(y=>{ c.fillStyle=THEME.force; c.beginPath(); c.arc(ptx,y+12,5,0,7); c.fill(); });
  readout(c,[`${r.x} ${r.o} ${r.y} = ${r.r}`,tx('c.r1',{x:r.a,r:r.a1}),tx('c.r0',{x:r.a,r:r.a0}),`${r.a} ${r.cmp} ${r.b}`],X0-10,330); }
  // the example picture (right)
  const cx=770, mov=fin?0:t;
  if(ex.id==='receipt'){ const x0=640, y0=50, w=260, h=330; c.fillStyle='#fdfdf7'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+w,y0); c.lineTo(x0+w,y0+h);
      for(let i=10;i>=0;i--) c.lineTo(x0+i*w/10,y0+h+(i%2?10:0)); c.closePath(); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=1; c.stroke();
      c.fillStyle='#37474f'; c.font='800 18px '+CF; c.textAlign='center'; c.fillText('🧾',x0+w/2,y0+28);
      const ln=(a,b,y,col)=>{ c.fillStyle=col; c.font='700 17px '+CF; c.textAlign='left'; c.fillText(a,x0+16,y,150); c.textAlign='right'; c.fillText(b,x0+w-16,y); };
      ln(tx('receipt.a'),r.a,y0+80,'#37474f'); ln(tx('receipt.b'),r.b,y0+120,'#37474f');
      c.strokeStyle='#37474f'; c.setLineDash([4,4]); c.beginPath(); c.moveTo(x0+16,y0+150); c.lineTo(x0+w-16,y0+150); c.stroke(); c.setLineDash([]);
      ln(tx(r.plus?'v.sum':'v.diff'),col>=6?r.r:'…',y0+185,'#1b5e20'); ln('≈',r.r0,y0+225,'#6d4c41'); }
  else if(ex.id==='race'){ const cy=190, R=100, ang=-Math.PI/2+(mov%3)/3*2*Math.PI;
      c.fillStyle='#cfd8dc'; c.fillRect(cx-16,cy-R-30,32,20); c.fillStyle='#eceff1'; c.beginPath(); c.arc(cx,cy,R+10,0,7); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
      c.strokeStyle='#eceff1'; c.lineWidth=2; c.beginPath(); for(let i=0;i<60;i++){ const a=i*6*RAD, r0=i%5?R-8:R-16; c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0); c.lineTo(cx+Math.cos(a)*(R-3),cy+Math.sin(a)*(R-3)); } c.stroke();
      c.strokeStyle='#ff7043'; c.lineWidth=4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(ang)*(R-14),cy+Math.sin(ang)*(R-14)); c.stroke();
      label(c,'🏃 '+r.a+' s',cx,cy+R+40,THEME.vel,18); label(c,'🏃 '+r.b+' s',cx,cy+R+76,THEME.fric,18);
      label(c,r.cmp==='='?'=':'🏆 '+(r.A<r.B?r.a:r.b)+' s',cx,cy+R+112,THEME.good,18); }
  else if(ex.id==='rain'){ const x0=cx-50, yb=400, hh=300, top2=Math.max(10,Math.ceil((r.A+r.B)/100/10)*10), lv=clamp(r.R/100/top2,0,1);
      for(let i=0;i<14;i++){ const xx=640+((i*53)%300), yy=(30+((i*71+mov*160)%120)); c.strokeStyle='#64b5f6'; c.lineWidth=2; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-3,yy+10); c.stroke(); }
      c.fillStyle='rgba(255,255,255,0.25)'; c.fillRect(x0,yb-hh,100,hh); c.fillStyle='#42a5f5'; c.fillRect(x0,yb-hh*lv*(col>=6?1:0.3+0.7*col/6),100,hh*lv*(col>=6?1:0.3+0.7*col/6));
      c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x0,yb-hh,100,hh); c.beginPath(); c.moveTo(x0-20,yb-hh); c.lineTo(x0+50,yb-hh-40); c.lineTo(x0+120,yb-hh); c.stroke();
      c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; c.textBaseline='middle'; for(let j=0;j<=5;j++){ const yy=yb-hh*j/5; c.fillText(fmt(top2*j/5),x0-6,yy); c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(x0,yy); c.lineTo(x0+14,yy); c.stroke(); }
      label(c,r.r+' mm',x0+50,yb+30,THEME.vel,18); }
  else if(ex.id==='cloth'){ c.fillStyle='#ab47bc'; rr(c,640,120,270,90,10); c.fill(); c.fillStyle='#ce93d8'; c.beginPath(); c.ellipse(640,165,20,45,0,0,7); c.fill();
      label(c,'🧵 '+r.a+' m',775,250,THEME.ink,18); label(c,'× '+r.b,775,290,THEME.vel,18); label(c,'= '+(r.std?r.r:r.res),775,340,THEME.gold,20); }
  else if(ex.id==='share'){ const n=clamp(Math.round(r.B/100)||1,1,8); for(let i=0;i<n;i++) person(c,650+i*36,420,0.7,THEME.ink); label(c,'🪙 '+r.a,780,120,THEME.ink,20); label(c,'÷ '+r.b+' = '+(r.std?r.r:r.res),780,170,THEME.gold,18); }
  else if(ex.id==='pack'){ const q=r.ok?Math.floor(r.v+1e-9):0, n=Math.min(q,40), cols=8, tw=32, th=26;
      for(let i=0;i<n;i++){ const xx=640+(i%cols)*(tw+3), yy=70+Math.floor(i/cols)*(th+6); c.fillStyle='#d7ccc8'; rr(c,xx,yy,tw,th,4); c.fill(); c.fillStyle='#fff8e1'; for(let j=0;j<6;j++){ c.beginPath(); c.arc(xx+6+(j%3)*10,yy+8+Math.floor(j/3)*10,3.5,0,7); c.fill(); } }
      label(c,'🥚 '+r.a+' ÷ '+r.b,780,300,THEME.ink,18); label(c,'= '+(r.ok?r.res:'—'),780,340,THEME.gold,20); if(q>40) label(c,tx('c.more',{n:q}),780,380,THEME.muted,15); }
  else if(ex.id==='jug'){ const x0=700, yb=420, hh=300, v=clamp(r.std?r.R/100/100:r.v,0,1); c.fillStyle='rgba(255,255,255,0.25)'; c.fillRect(x0,yb-hh,140,hh); c.fillStyle='#4fc3f7'; c.fillRect(x0,yb-hh*v*(fin?1:clamp(ph*1.5,0,1)),140,hh*v*(fin?1:clamp(ph*1.5,0,1)));
      c.strokeStyle=THEME.ink; c.lineWidth=3; c.strokeRect(x0,yb-hh,140,hh); c.lineWidth=1.5; c.beginPath(); for(let j=1;j<10;j++){ c.moveTo(x0,yb-hh*j/10); c.lineTo(x0+18,yb-hh*j/10); } c.stroke();
      label(c,(r.std?r.r:r.op==='a/b'?r.n+'/'+r.d+' = '+r.res:r.res),x0+70,yb+30,THEME.gold,18); }
  else { const yb=430, top2=Math.max(1,Math.ceil(Math.max(r.A,r.B)/100)), sc=320/top2, x0=650;
      c.fillStyle='#fff3e0'; c.fillRect(x0,yb-330,40,330); c.font='700 13px '+CF; c.fillStyle='#5d4037'; c.textAlign='left'; c.textBaseline='middle';
      const st=top2>10?Math.ceil(top2/10):1; for(let j=0;j<=top2;j+=st){ const yy=yb-j*sc; c.fillText(j+' m',x0+4,yy); }
      c.strokeStyle='#5d4037'; c.lineWidth=1; c.beginPath(); for(let j=0;j<=top2*10;j++){ const yy=yb-j*sc/10; c.moveTo(x0+40,yy); c.lineTo(x0+(j%10?32:24),yy); } c.stroke();
      [[r.A,780,THEME.vel,r.a],[r.B,880,THEME.fric,r.b]].forEach(([N,x,colr,s])=>{ const hpx=Math.max(8,N/100*sc), s2=hpx/100; person(c,x,yb,s2,colr);
        c.strokeStyle=colr; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x0+40,yb-hpx); c.lineTo(x+20,yb-hpx); c.stroke(); c.setLineDash([]); label(c,s+' m',x,Math.max(20,yb-hpx-18),colr,15); });
      c.fillStyle='#8d6e63'; c.fillRect(620,yb,320,8); }
  c.restore();
},
// the long-division layout: divisor ) dividend, quotient on top, then subtract and bring down, step by step
drawLD(c,L,Ds,k){ const D=String(Ds), cw=23, x0=50+D.length*15+24, y0=110, pw=8, X=i=>x0+i*cw+(i>=L.il?pw:0)+cw/2, ns=Math.min(L.st.length,5), show=Math.round(k*ns);
  c.font='800 26px '+CF; c.textBaseline='middle'; c.textAlign='right'; c.fillStyle=THEME.vel; c.fillText(D,x0-14,y0);
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(x0-8,y0+16); c.quadraticCurveTo(x0,y0,x0-8,y0-18); c.lineTo(X(L.dg.length-1)+cw/2+6,y0-18); c.stroke();
  c.textAlign='center'; c.fillStyle=THEME.ink; L.dg.forEach((d,i)=>c.fillText(String(d),X(i),y0)); if(L.dg.length>L.il) c.fillText('.',x0+L.il*cw+pw/2,y0+4);
  // quotient digits above their columns
  c.fillStyle=THEME.gold; for(let j=0;j<show;j++){ const s=L.st[j]; c.fillText(String(s.q),X(s.i),y0-38); } if(show&&L.dg.length>L.il&&L.st.slice(0,show).some(s=>s.i>=L.il)) c.fillText('.',x0+L.il*cw+pw/2,y0-34);
  const right=(n,i,y,col)=>{ const sx=String(n); c.fillStyle=col; for(let j=0;j<sx.length;j++) c.fillText(sx[sx.length-1-j],X(i-j),y); };
  for(let j=0;j<show;j++){ const s=L.st[j], y=y0+30+j*62; right(s.sub,s.i,y,THEME.force); c.fillStyle=THEME.force; c.fillText('−',X(s.i-String(s.sub).length+1)-cw,y);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(s.i-String(s.sub).length+1)-cw/2,y+14); c.lineTo(X(s.i)+cw/2,y+14); c.stroke();
    const nx=L.st[j+1]; if(nx&&j<ns-1) right(nx.cur,nx.i,y+31,THEME.vel); else right(s.rem,s.i,y+31,j===L.st.length-1?THEME.good:THEME.vel); }
  if(L.st.length>5&&show===ns){ c.fillStyle=THEME.muted; c.fillText('⋮',X(L.st[4].i),y0+30+5*62-8); } },
problems(p,r,ex){
  const u=UNIT[ex.id]?' '+UNIT[ex.id]:'';
  let cur={from:true,q:tx('q1',{a:r.x,o:r.o,b:r.y}),steps:[tx('s1a',{a:r.x,b:r.y}),`${r.X} ${r.o} ${r.Y} = ${r.R} (${tx('s1h')})`,tx('s1c',{r:r.r})],ans:r.r+u};
  const N2=rint(101,9999); const x2=d2(N2/100), h=N2%10, t1=Math.floor(N2/10)%10;
  const q2={q:tx('q2',{x:x2}),steps:[tx('s2a',{h,r:fmt(Math.round(N2/10)/10,1)}),tx('s2b',{t:t1,r:String(Math.round(N2/100))})],ans:fmt(Math.round(N2/10)/10,1)+' ; '+Math.round(N2/100)};
  const ds=[]; while(ds.length<4){ const k=rint(1,9); if(!ds.includes(k)) ds.push(k); } const N3=ds[0]*1000+ds[1]*100+ds[2]*10+ds[3], pos=rint(0,3), val=ds[pos]*[10,1,0.1,0.01][pos];
  const q3={q:tx('q3',{x:d2(N3/100),d:ds[pos]}),steps:[`${d2(N3/100)} = ${pv(N3)}`,tx('s3b',{d:ds[pos],pl:tx('pl.'+pos)})],ans:fmt(val,2)};
  const P=pick([[0.5,0.45],[2.3,2.25],[0.7,0.07],[1.09,1.9],[3.4,3.35],[0.8,0.79],[6.05,6.5],[4.1,4.09]]), A4=Math.round(P[0]*100), B4=Math.round(P[1]*100), c4=A4>B4?'>':'<';
  const q4={q:tx('q4',{x:fmt(P[0],2),y:fmt(P[1],2)}),steps:[tx('s4a',{x:d2(P[0]),y:d2(P[1])}),tx('s4b',{X:A4,Y:B4,c:c4,x:fmt(P[0],2),y:fmt(P[1],2)})],ans:tx('a4',{z:fmt(Math.max(P[0],P[1]),2)})};
  if(!r.std){ if(r.op==='×') cur={from:true,q:tx('q1x',{a:r.a,b:r.b}),steps:[tx('s1x',{ia:r.ia,ib:r.ib,pr:r.pr}),tx('c.places',{n:r.pl}),tx('c.est',{e:r.est})],ans:r.res};
    else if(r.op==='÷') cur=r.ok?{from:true,q:tx('q1d',{a:r.a,b:r.b}),steps:[r.k?tx('c.shift',{k:Math.pow(10,r.k),N:r.Nn,D:r.Dd}):r.Nn+' ÷ '+r.Dd,'= '+r.res,tx('c.est',{e:r.est})],ans:r.res}:{from:true,q:tx('q1d',{a:r.a,b:r.b}),steps:[tx('c.zero'),'÷ 0'],ans:'—'};
    else cur={from:true,q:tx('q1f',{f:r.n+'/'+r.d}),steps:[r.n+' ÷ '+r.d,tx('c.rems',{l:r.L.rems.slice(0,8).join(', ')||'0'}),tx(r.L.term?'c.term':'c.rep')],ans:r.res}; }
  const N5=rint(1001,99999)/100, sh=pick([10,100,1000]);
  const q5={q:tx('q5',{x:fmt(N5,2),s:sh}),steps:[tx('s5a',{k:String(sh).length-1}),fmt(N5,2)+' ÷ '+sh+' = '+fmt(N5/sh,5)],ans:fmt(N5/sh,5)};
  const pc=pick([24.5,18.75,32.25,12.5,45.5]), qn=rint(2,6), pe=pick([12.75,8.5,15.25,9.75]);
  const q6={q:tx('q6',{n:qn,p:d2(pc),e:d2(pe)}),steps:[qn+' × '+d2(pc)+' = '+d2(qn*pc),d2(qn*pc)+' + '+d2(pe)+' = '+d2(qn*pc+pe)],ans:d2(qn*pc+pe)};
  const F=pick([[1,3],[2,3],[1,6],[5,6],[1,9],[4,11],[7,12],[3,8],[5,16]]), LF=longdiv(F[0],F[1]);
  const q7={q:tx('q1f',{f:F[0]+'/'+F[1]}),steps:[F[0]+' ÷ '+F[1],tx('c.rems',{l:LF.rems.slice(0,8).join(', ')}),tx(LF.term?'c.term':'c.rep')],ans:LF.str};
  // long division of whole numbers, the standard algorithm, with a remainder
  const D8=pick([12,15,24,32,48,25]), Q8=rint(105,399), R8=rint(0,D8-1), N8=D8*Q8+R8, L8=LD(String(N8),D8,0);
  const q8={q:tx('q8',{n:N8,d:D8}),steps:L8.st.map(s2=>`${s2.cur} ÷ ${D8} = ${s2.q};  ${s2.cur} − ${s2.sub} = ${s2.rem}`).slice(0,4).concat([`${Q8} × ${D8} + ${R8} = ${N8}`]),ans:tx('a8',{q:Q8,r:R8})};
  return [cur,q2,q3,q4,q5,q6,q7,q8]; },
parse(q,nums,setP,x){ const K=x.KW, ok=nums.filter(n=>isFinite(n.v)&&n.v>=0&&n.v<1000);
  if(ok[0]){ setP('a',ok[0].v); ok[0].kind='used'; } if(ok[1]){ setP('b',ok[1].v); ok[1].kind='used'; }
  const fm=x.raw.match(/(\d+)\s*\/\s*(\d+)/); if(fm){ setP('a',+fm[1]); setP('b',+fm[2]); setP('op','a/b'); return; }
  if(/×|\s[x*]\s/.test(x.raw)||x.has(q,K.times)){ setP('op','×'); return; } if(/÷/.test(x.raw)||x.has(q,K.divide)){ setP('op','÷'); return; }
  const mi=x.has(q,K.minus), pl=x.has(q,K.plus); if(mi&&!pl) setP('op','−'); else if(pl&&!mi) setP('op','+'); },
tests:[
  ["en","936 eggs packed in egg trays of 24: how many trays?","pack",{"a":936,"b":24,"op":"÷"}],
  ["es","672 huevos en bandejas de 32: ¿cuántas bandejas?","pack",{"a":672,"b":32,"op":"÷"}],
  ["hi","936 अंडे, 24 वाली ट्रे में: कितनी ट्रे?","pack",{"a":936,"b":24,"op":"÷"}],
  ["te","936 గుడ్లు, 24 పట్టే ట్రేలలో: ఎన్ని ట్రేలు?","pack",{"a":936,"b":24,"op":"÷"}],
  ["ta","936 முட்டைகள், 24 கொள்ளும் தட்டுகளில்: எத்தனை தட்டுகள்?","pack",{"a":936,"b":24,"op":"÷"}],
  ["kn","936 ಮೊಟ್ಟೆಗಳು, 24 ಹಿಡಿಸುವ ತಟ್ಟೆಗಳಲ್ಲಿ: ಎಷ್ಟು ತಟ್ಟೆಗಳು?","pack",{"a":936,"b":24,"op":"÷"}],
  ["en","shop receipt with decimals: 45.75 and 12.50, what is the total?","receipt",{"a":45.75,"b":12.5,"op":"+"}],
  ["en","add the decimals 3.07 + 0.95","receipt",{"a":3.07,"b":0.95,"op":"+"}],
  ["en","race times 12.85 s and 12.9 s: find the difference using decimals","race",{"a":12.85,"b":12.9,"op":"−"}],
  ["en","rain gauge: 23.4 mm on Monday and 8.75 mm on Tuesday, add the decimals","rain",{"a":23.4,"b":8.75,"op":"+"}],
  ["en","place value: two students' height 1.6 m and 1.52 m, how much taller?","height",{"a":1.6,"b":1.52,"op":"−"}],
  ["es","recibo de la tienda con decimales: 45.75 y 12.50, ¿cuál es el total?","receipt",{"a":45.75,"b":12.5,"op":"+"}],
  ["es","pluviómetro: 23.4 mm y 8.75 mm, suma los decimales","rain",{"a":23.4,"b":8.75,"op":"+"}],
  ["hi","दशमलव: दुकान की रसीद में 45.75 और 12.50, कुल कितना?","receipt",{"a":45.75,"b":12.5,"op":"+"}],
  ["hi","दौड़ का समय 12.85 s और 12.9 s, दशमलव में अंतर","race",{"a":12.85,"b":12.9,"op":"−"}],
  ["te","దశాంశాలు: వర్షమాపకం 23.4 mm, 8.75 mm మొత్తం","rain",{"a":23.4,"b":8.75,"op":"+"}],
  ["ta","தசமம்: இரண்டு மாணவர்களின் உயரம் 1.6 m, 1.52 m, வித்தியாசம்","height",{"a":1.6,"b":1.52,"op":"−"}],
  ["kn","ದಶಮಾಂಶ: ಓಟದ ಸಮಯ 12.85 s ಮತ್ತು 12.9 s ವ್ಯತ್ಯಾಸ","race",{"a":12.85,"b":12.9,"op":"−"}],
  ["en", "cloth: 2.5 m at 120.50 per metre, multiply decimals", "cloth", {"a": 2.5, "b": 120.5, "op": "×"}],
  ["en", "45.6 shared equally by 4: divide decimals", "share", {"a": 45.6, "b": 4, "op": "÷"}],
  ["en", "fraction to decimal: write 1/3 as a repeating decimal", "jug", {"a": 1, "b": 3, "op": "a/b"}],
  ["es", "tela: 2.5 m a 120.50 por metro, multiplicar decimales", "cloth", {"a": 2.5, "b": 120.5, "op": "×"}],
  ["es", "45.6 se reparte entre 4: dividir decimales", "share", {"a": 45.6, "b": 4, "op": "÷"}],
  ["es", "fracción a decimal: 1/3 como decimal periódico", "jug", {"a": 1, "b": 3, "op": "a/b"}],
  ["hi", "कपड़ा: 2.5 m, 120.50 प्रति मीटर, दशमलव का गुणा", "cloth", {"a": 2.5, "b": 120.5, "op": "×"}],
  ["hi", "45.6 को 4 में बराबर बाँटिए: दशमलव का भाग", "share", {"a": 45.6, "b": 4, "op": "÷"}],
  ["hi", "भिन्न से दशमलव: 1/3 आवर्ती दशमलव", "jug", {"a": 1, "b": 3, "op": "a/b"}],
  ["te", "బట్ట: 2.5 m, మీటరుకు 120.50, దశాంశాల గుణకారం", "cloth", {"a": 2.5, "b": 120.5, "op": "×"}],
  ["te", "45.6 ను 4 కి సమానంగా పంచండి: దశాంశాల భాగహారం", "share", {"a": 45.6, "b": 4, "op": "÷"}],
  ["te", "భిన్నం నుంచి దశాంశం: 1/3 ఆవర్తన దశాంశం", "jug", {"a": 1, "b": 3, "op": "a/b"}],
  ["ta", "துணி: 2.5 m, மீட்டருக்கு 120.50, தசமங்களைப் பெருக்கு", "cloth", {"a": 2.5, "b": 120.5, "op": "×"}],
  ["ta", "45.6 ஐ 4 பேருக்குச் சமமாகப் பகிர்: தசமங்களை வகு", "share", {"a": 45.6, "b": 4, "op": "÷"}],
  ["ta", "பின்னத்தைத் தசமமாக: 1/3 சுழல் தசமம்", "jug", {"a": 1, "b": 3, "op": "a/b"}],
  ["kn", "ಬಟ್ಟೆ: 2.5 m, ಪ್ರತಿ ಮೀಟರ್ 120.50, ದಶಮಾಂಶಗಳ ಗುಣಾಕಾರ", "cloth", {"a": 2.5, "b": 120.5, "op": "×"}],
  ["kn", "45.6 ಅನ್ನು 4 ಜನರಿಗೆ ಸಮವಾಗಿ ಹಂಚಿ: ದಶಮಾಂಶಗಳ ಭಾಗಾಕಾರ", "share", {"a": 45.6, "b": 4, "op": "÷"}],
  ["kn", "ಭಿನ್ನರಾಶಿಯಿಂದ ದಶಮಾಂಶ: 1/3 ಆವರ್ತ ದಶಮಾಂಶ", "jug", {"a": 1, "b": 3, "op": "a/b"}]
],
i18n:{
 en:{
  "ex.pack":"🥚 Packing eggs in trays (long division)",
  "pack.a":"eggs",
  "pack.b":"eggs per tray",
  "t5ld":"Long division repeats four moves: divide, multiply, subtract, bring down the next digit. First step here: {c} ÷ {d} = {q}, {q} × {d} = {m}, {c} − {m} = {r}.",
  "c.more":"{n} trays in all",
  "q8":"Use long division: {n} ÷ {d}. Give the quotient and the remainder.",
  "a8":"quotient {q}, remainder {r}",
  "name":"Decimals & Place Value",
  "fsub":"each place is 10 times the place to its right: … 100, 10, 1 . 0.1 (tenths), 0.01 (hundredths)",
  "idea":"A decimal point separates whole ones from parts of one. To add or subtract decimals, line up the points so that tenths sit under tenths and hundredths under hundredths.",
  "p.a":"first number a","p.b":"second number b","p.op":"add or subtract",
  "ex.receipt":"🧾 Shop receipt","ex.race":"⏱️ Running times","ex.rain":"🌧️ Rainfall in mm","ex.height":"📏 Measuring height",
  "receipt.a":"rice","receipt.b":"vegetables","race.a":"runner 1","race.b":"runner 2","rain.a":"Monday","rain.b":"Tuesday","height.a":"student 1","height.b":"student 2",
  "v.sum":"total","v.diff":"difference","v.pv":"place values of a","v.r1":"a to 1 decimal place","v.r0":"a to the nearest whole","v.cmp":"which is bigger",
  "t1":"Place value: {a} = {pv}. The first digit after the point counts tenths, the second counts hundredths.",
  "t2p":"Line up the decimal points and add column by column from the right, carrying 10 hundredths as 1 tenth: {x} + {y} = {r}.",
  "t2m":"Line up the decimal points and take the smaller from the bigger, borrowing 1 tenth as 10 hundredths: {x} − {y} = {r}.",
  "t3":"Ask: which is bigger, {a} or {b}? Compare the whole parts first, then tenths, then hundredths: {a} {c} {b}.",
  "t4.receipt":"Real life: a bill adds decimals; the total {r} is about {r0} to the nearest whole.",
  "t4.race":"Real life: races are timed to hundredths of a second, and the smaller time wins. Here the gap is {r} s.",
  "t4.rain":"Ask: rain gauges read to tenths of a mm. What is {r} mm to one decimal place? ({r1} mm)",
  "t4.height":"Real life: 1 m = 100 cm, so a difference of {r} m is {cm} cm.",
  "q1":"On the board: work out {a} {o} {b}.",
  "s1a":"Line up the points: {a} and {b} (both with 2 decimal places)","s1h":"in hundredths","s1c":"Put the point back under the other points: {r}",
  "q2":"Round {x} to one decimal place and to the nearest whole number.",
  "s2a":"Hundredths digit {h}: 5 or more rounds up, less than 5 stays → {r}","s2b":"Tenths digit {t}: 5 or more rounds up → {r}",
  "q3":"In the number {x}, what is the value of the digit {d}?","s3b":"{d} is in the {pl} place",
  "pl.0":"tens","pl.1":"ones","pl.2":"tenths","pl.3":"hundredths",
  "q4":"Which is bigger: {x} or {y}?","s4a":"Write both with 2 decimal places: {x} and {y}","s4b":"{X} hundredths {c} {Y} hundredths, so {x} {c} {y}","a4":"{z} is bigger",
  "c.r1":"{x} ≈ {r} (1 decimal place)","c.r0":"{x} ≈ {r} (nearest whole)",
  "p.op":"operation",
  "ex.cloth":"🧵 Buying cloth (multiply)",
  "ex.share":"🪙 Sharing equally (divide)",
  "ex.jug":"🥛 Measuring jug (fraction → decimal)",
  "cloth.a":"metres",
  "cloth.b":"price per metre",
  "share.a":"amount",
  "share.b":"people",
  "jug.a":"numerator",
  "jug.b":"denominator",
  "v.prod":"product",
  "v.places":"decimal places",
  "v.est":"estimate",
  "v.quot":"quotient",
  "v.dec":"as a decimal",
  "v.kind":"kind of decimal",
  "c.term":"terminating decimal",
  "c.rep":"repeating decimal",
  "t1x":"{a} × {b}: multiply as whole numbers, {ia} × {ib} = {pr}, then give the answer {pl} decimal places: {res}.",
  "t2x":"The product has as many decimal places as the two numbers together ({pl}), because tenths × tenths = hundredths.",
  "t3x":"Estimate first: about {est}. The exact answer {res} should be close to it.",
  "t1d":"{a} ÷ {b} = {res}.",
  "t1z":"{a} ÷ 0 has no answer: you cannot divide by zero.",
  "t2d":"To divide by a decimal, multiply both numbers by the same power of 10 until the divisor is whole: {N} ÷ {D}.",
  "t3d":"Estimate: about {est}. Dividing by 10, 100 or 1000 just moves the point 1, 2 or 3 places to the left.",
  "t1f":"{n}/{d} = {n} ÷ {d} = {res}.",
  "t2f":"The long division ends with remainder 0, so this is a terminating decimal: the denominator's only prime factors are 2 and 5.",
  "t2r":"A remainder comes back, so the digits repeat for ever: a repeating (recurring) decimal, shown with a bar over the repeating part.",
  "t3f":"Ask: which fractions give terminating decimals? (Those whose denominators are made only of 2s and 5s, like 8 = 2³.)",
  "t4.cloth":"{a} m of cloth at {b} per metre costs {res}; rounding first gives about {est}.",
  "t4.share":"{a} shared by {b} people is {res} each.",
  "t4.jug":"Measuring jug: {n}/{d} of a litre is {res} L.",
  "t4.gen":"Estimate before you calculate, then check that the answer is close.",
  "c.places":"decimal places: {n}",
  "c.est":"estimate ≈ {e}",
  "c.shift":"× {k}: {N} ÷ {D}",
  "c.zero":"cannot divide by 0",
  "c.rems":"remainders: {l}",
  "q1x":"On the board: work out {a} × {b}.",
  "s1x":"ignore the points: {ia} × {ib} = {pr}",
  "q1d":"On the board: work out {a} ÷ {b} (to 3 decimal places), estimating first.",
  "q1f":"Write {f} as a decimal.",
  "q5":"Work out {x} ÷ {s}.",
  "s5a":"dividing by a power of 10 moves the point {k} place(s) to the left",
  "q6":"{n} notebooks at {p} each and a pen at {e}: what is the total?"
 },
 es:{
  "ex.pack":"🥚 Huevos en bandejas (división larga)",
  "pack.a":"huevos",
  "pack.b":"huevos por bandeja",
  "t5ld":"La división larga repite cuatro pasos: dividir, multiplicar, restar y bajar la siguiente cifra. Primer paso aquí: {c} ÷ {d} = {q}, {q} × {d} = {m}, {c} − {m} = {r}.",
  "c.more":"{n} bandejas en total",
  "q8":"Usa la división larga: {n} ÷ {d}. Da el cociente y el resto.",
  "a8":"cociente {q}, resto {r}",
  "name":"Decimales y valor posicional",
  "fsub":"cada lugar vale 10 veces el de su derecha: … 100, 10, 1 . 0.1 (décimas), 0.01 (centésimas)",
  "idea":"La coma o punto decimal separa las unidades enteras de las partes de una unidad. Para sumar o restar decimales se alinean los puntos: décimas bajo décimas y centésimas bajo centésimas.",
  "p.a":"primer número a","p.b":"segundo número b","p.op":"sumar o restar",
  "ex.receipt":"🧾 Recibo de la tienda","ex.race":"⏱️ Tiempos de carrera","ex.rain":"🌧️ Lluvia en mm","ex.height":"📏 Medir la estatura",
  "receipt.a":"arroz","receipt.b":"verduras","race.a":"corredor 1","race.b":"corredor 2","rain.a":"lunes","rain.b":"martes","height.a":"alumno 1","height.b":"alumno 2",
  "v.sum":"total","v.diff":"diferencia","v.pv":"valores posicionales de a","v.r1":"a con 1 decimal","v.r0":"a al entero más próximo","v.cmp":"cuál es mayor",
  "t1":"Valor posicional: {a} = {pv}. La primera cifra tras el punto cuenta décimas y la segunda, centésimas.",
  "t2p":"Se alinean los puntos y se suma columna a columna desde la derecha; 10 centésimas se llevan como 1 décima: {x} + {y} = {r}.",
  "t2m":"Se alinean los puntos y se resta el menor del mayor; 1 décima se cambia por 10 centésimas: {x} − {y} = {r}.",
  "t3":"Pregunta: ¿cuál es mayor, {a} o {b}? Primero la parte entera, luego las décimas y después las centésimas: {a} {c} {b}.",
  "t4.receipt":"En la vida real: una cuenta suma decimales; el total {r} es unos {r0} al entero más próximo.",
  "t4.race":"En la vida real: las carreras se cronometran en centésimas de segundo y gana el menor tiempo. Aquí la diferencia es {r} s.",
  "t4.rain":"Pregunta: los pluviómetros miden décimas de mm. ¿Cuánto es {r} mm con un decimal? ({r1} mm)",
  "t4.height":"En la vida real: 1 m = 100 cm, así que una diferencia de {r} m son {cm} cm.",
  "q1":"En la pizarra: calcula {a} {o} {b}.",
  "s1a":"Se alinean los puntos: {a} y {b} (ambos con 2 decimales)","s1h":"en centésimas","s1c":"Se pone el punto bajo los otros puntos: {r}",
  "q2":"Redondea {x} a un decimal y al número entero más próximo.",
  "s2a":"Cifra de las centésimas {h}: 5 o más sube, menos de 5 se queda → {r}","s2b":"Cifra de las décimas {t}: 5 o más sube → {r}",
  "q3":"En el número {x}, ¿cuánto vale la cifra {d}?","s3b":"{d} está en el lugar de las {pl}",
  "pl.0":"decenas","pl.1":"unidades","pl.2":"décimas","pl.3":"centésimas",
  "q4":"¿Cuál es mayor: {x} o {y}?","s4a":"Se escriben ambos con 2 decimales: {x} y {y}","s4b":"{X} centésimas {c} {Y} centésimas, así que {x} {c} {y}","a4":"{z} es mayor",
  "c.r1":"{x} ≈ {r} (1 decimal)","c.r0":"{x} ≈ {r} (entero más próximo)",
  "p.op":"operación",
  "ex.cloth":"🧵 Comprar tela (multiplicar)",
  "ex.share":"🪙 Repartir por igual (dividir)",
  "ex.jug":"🥛 Jarra medidora (fracción → decimal)",
  "cloth.a":"metros",
  "cloth.b":"precio por metro",
  "share.a":"cantidad",
  "share.b":"personas",
  "jug.a":"numerador",
  "jug.b":"denominador",
  "v.prod":"producto",
  "v.places":"cifras decimales",
  "v.est":"estimación",
  "v.quot":"cociente",
  "v.dec":"en decimal",
  "v.kind":"tipo de decimal",
  "c.term":"decimal exacto",
  "c.rep":"decimal periódico",
  "t1x":"{a} × {b}: multiplica como enteros, {ia} × {ib} = {pr}, y da al resultado {pl} cifras decimales: {res}.",
  "t2x":"El producto tiene tantas cifras decimales como los dos números juntos ({pl}), porque décimas × décimas = centésimas.",
  "t3x":"Estima primero: unos {est}. El resultado exacto {res} debe estar cerca.",
  "t1d":"{a} ÷ {b} = {res}.",
  "t1z":"{a} ÷ 0 no tiene resultado: no se puede dividir entre cero.",
  "t2d":"Para dividir entre un decimal, multiplica los dos números por la misma potencia de 10 hasta que el divisor sea entero: {N} ÷ {D}.",
  "t3d":"Estimación: unos {est}. Dividir entre 10, 100 o 1000 solo mueve la coma 1, 2 o 3 lugares a la izquierda.",
  "t1f":"{n}/{d} = {n} ÷ {d} = {res}.",
  "t2f":"La división termina con resto 0, así que es un decimal exacto: los únicos factores primos del denominador son 2 y 5.",
  "t2r":"Un resto se repite, así que las cifras se repiten sin fin: un decimal periódico, con una barra sobre la parte que se repite.",
  "t3f":"Pregunta: ¿qué fracciones dan decimales exactos? (Las de denominador hecho solo de 2 y 5, como 8 = 2³.)",
  "t4.cloth":"{a} m de tela a {b} el metro cuesta {res}; redondeando antes, unos {est}.",
  "t4.share":"{a} repartido entre {b} personas da {res} a cada una.",
  "t4.jug":"Jarra medidora: {n}/{d} de litro son {res} L.",
  "t4.gen":"Estima antes de calcular y comprueba que el resultado se acerca.",
  "c.places":"cifras decimales: {n}",
  "c.est":"estimación ≈ {e}",
  "c.shift":"× {k}: {N} ÷ {D}",
  "c.zero":"no se divide entre 0",
  "c.rems":"restos: {l}",
  "q1x":"En la pizarra: calcula {a} × {b}.",
  "s1x":"sin las comas: {ia} × {ib} = {pr}",
  "q1d":"En la pizarra: calcula {a} ÷ {b} (con 3 decimales), estimando primero.",
  "q1f":"Escribe {f} como decimal.",
  "q5":"Calcula {x} ÷ {s}.",
  "s5a":"dividir entre una potencia de 10 mueve la coma {k} lugar(es) a la izquierda",
  "q6":"{n} cuadernos a {p} cada uno y un bolígrafo a {e}: ¿cuál es el total?"
 },
 hi:{
  "ex.pack":"🥚 अंडों को ट्रे में भरना (लंबा भाग)",
  "pack.a":"अंडे",
  "pack.b":"हर ट्रे में अंडे",
  "t5ld":"लंबा भाग चार कदम दोहराता है: भाग, गुणा, घटाना, अगला अंक नीचे उतारना। यहाँ पहला कदम: {c} ÷ {d} = {q}, {q} × {d} = {m}, {c} − {m} = {r}।",
  "c.more":"कुल {n} ट्रे",
  "q8":"लंबी भाग विधि से हल कीजिए: {n} ÷ {d}। भागफल और शेषफल बताइए।",
  "a8":"भागफल {q}, शेषफल {r}",
  "name":"दशमलव और स्थानीय मान",
  "fsub":"हर स्थान अपने दाएँ वाले स्थान का 10 गुना है: … 100, 10, 1 . 0.1 (दसवाँ भाग), 0.01 (सौवाँ भाग)",
  "idea":"दशमलव बिंदु पूरी इकाइयों को इकाई के भागों से अलग करता है। दशमलव जोड़ने या घटाने के लिए बिंदुओं को एक सीध में रखिए: दसवें के नीचे दसवें और सौवें के नीचे सौवें।",
  "p.a":"पहली संख्या a","p.b":"दूसरी संख्या b","p.op":"जोड़ या घटाव",
  "ex.receipt":"🧾 दुकान की रसीद","ex.race":"⏱️ दौड़ का समय","ex.rain":"🌧️ वर्षा mm में","ex.height":"📏 ऊँचाई मापना",
  "receipt.a":"चावल","receipt.b":"सब्ज़ियाँ","race.a":"धावक 1","race.b":"धावक 2","rain.a":"सोमवार","rain.b":"मंगलवार","height.a":"छात्र 1","height.b":"छात्र 2",
  "v.sum":"कुल","v.diff":"अंतर","v.pv":"a के स्थानीय मान","v.r1":"a, 1 दशमलव स्थान तक","v.r0":"a, निकटतम पूर्ण संख्या","v.cmp":"कौन बड़ा",
  "t1":"स्थानीय मान: {a} = {pv}। बिंदु के बाद पहला अंक दसवें भाग गिनता है, दूसरा सौवें भाग।",
  "t2p":"दशमलव बिंदु एक सीध में रखकर दाएँ से हर स्तंभ जोड़िए; 10 सौवें भाग = 1 दसवाँ भाग हासिल: {x} + {y} = {r}।",
  "t2m":"दशमलव बिंदु एक सीध में रखकर बड़ी संख्या में से छोटी घटाइए; 1 दसवाँ भाग = 10 सौवें भाग उधार: {x} − {y} = {r}।",
  "t3":"पूछिए: {a} और {b} में कौन बड़ा है? पहले पूर्ण भाग, फिर दसवें, फिर सौवें भाग की तुलना: {a} {c} {b}।",
  "t4.receipt":"वास्तविक जीवन: बिल में दशमलव जुड़ते हैं; कुल {r} निकटतम पूर्ण संख्या में लगभग {r0} है।",
  "t4.race":"वास्तविक जीवन: दौड़ का समय सेकंड के सौवें भाग तक मापा जाता है और कम समय वाला जीतता है। यहाँ अंतर {r} s है।",
  "t4.rain":"पूछिए: वर्षामापी mm के दसवें भाग तक पढ़ता है। {r} mm को एक दशमलव स्थान तक लिखिए। ({r1} mm)",
  "t4.height":"वास्तविक जीवन: 1 m = 100 cm, इसलिए {r} m का अंतर {cm} cm है।",
  "q1":"बोर्ड पर: {a} {o} {b} ज्ञात कीजिए।",
  "s1a":"बिंदु एक सीध में: {a} और {b} (दोनों 2 दशमलव स्थान तक)","s1h":"सौवें भागों में","s1c":"बिंदु बाकी बिंदुओं के नीचे लगाइए: {r}",
  "q2":"{x} को एक दशमलव स्थान तक और निकटतम पूर्ण संख्या तक पूर्णांकित कीजिए।",
  "s2a":"सौवें का अंक {h}: 5 या अधिक हो तो ऊपर, 5 से कम हो तो वैसा ही → {r}","s2b":"दसवें का अंक {t}: 5 या अधिक हो तो ऊपर → {r}",
  "q3":"संख्या {x} में अंक {d} का मान क्या है?","s3b":"{d} {pl} के स्थान पर है",
  "pl.0":"दहाई","pl.1":"इकाई","pl.2":"दसवें भाग","pl.3":"सौवें भाग",
  "q4":"कौन बड़ा है: {x} या {y}?","s4a":"दोनों को 2 दशमलव स्थान तक लिखिए: {x} और {y}","s4b":"{X} सौवें {c} {Y} सौवें, इसलिए {x} {c} {y}","a4":"{z} बड़ा है",
  "c.r1":"{x} ≈ {r} (1 दशमलव स्थान)","c.r0":"{x} ≈ {r} (निकटतम पूर्ण)",
  "p.op":"संक्रिया",
  "ex.cloth":"🧵 कपड़ा ख़रीदना (गुणा)",
  "ex.share":"🪙 बराबर बाँटना (भाग)",
  "ex.jug":"🥛 मापने का जग (भिन्न → दशमलव)",
  "cloth.a":"मीटर",
  "cloth.b":"प्रति मीटर दाम",
  "share.a":"राशि",
  "share.b":"लोग",
  "jug.a":"अंश",
  "jug.b":"हर",
  "v.prod":"गुणनफल",
  "v.places":"दशमलव स्थान",
  "v.est":"अनुमान",
  "v.quot":"भागफल",
  "v.dec":"दशमलव में",
  "v.kind":"दशमलव का प्रकार",
  "c.term":"सांत दशमलव",
  "c.rep":"आवर्ती दशमलव",
  "t1x":"{a} × {b}: पूर्ण संख्याओं की तरह गुणा कीजिए, {ia} × {ib} = {pr}, फिर उत्तर में {pl} दशमलव स्थान दीजिए: {res}।",
  "t2x":"गुणनफल में उतने दशमलव स्थान होते हैं जितने दोनों संख्याओं में मिलाकर ({pl}), क्योंकि दसवाँ × दसवाँ = सौवाँ।",
  "t3x":"पहले अनुमान: लगभग {est}। सटीक उत्तर {res} इसके पास होना चाहिए।",
  "t1d":"{a} ÷ {b} = {res}।",
  "t1z":"{a} ÷ 0 का उत्तर नहीं: शून्य से भाग नहीं दे सकते।",
  "t2d":"दशमलव से भाग देने के लिए दोनों संख्याओं को 10 की एक ही घात से गुणा कीजिए ताकि भाजक पूर्ण हो: {N} ÷ {D}।",
  "t3d":"अनुमान: लगभग {est}। 10, 100 या 1000 से भाग देने पर दशमलव बिंदु 1, 2 या 3 स्थान बाएँ खिसकता है।",
  "t1f":"{n}/{d} = {n} ÷ {d} = {res}।",
  "t2f":"भाग शेषफल 0 पर रुक जाता है, इसलिए यह सांत दशमलव है: हर के अभाज्य गुणनखंड केवल 2 और 5 हैं।",
  "t2r":"एक शेषफल लौट आता है, इसलिए अंक हमेशा दोहराते हैं: आवर्ती दशमलव, दोहराने वाले भाग पर रेखा।",
  "t3f":"पूछिए: कौन सी भिन्नें सांत दशमलव देती हैं? (जिनके हर में केवल 2 और 5 हों, जैसे 8 = 2³।)",
  "t4.cloth":"{b} प्रति मीटर की दर से {a} m कपड़ा {res} का; पहले पूर्णांक बनाकर लगभग {est}।",
  "t4.share":"{a} को {b} लोगों में बाँटने पर हर एक को {res}।",
  "t4.jug":"मापने का जग: एक लीटर का {n}/{d} = {res} L।",
  "t4.gen":"गणना से पहले अनुमान लगाइए, फिर जाँचिए कि उत्तर पास है।",
  "c.places":"दशमलव स्थान: {n}",
  "c.est":"अनुमान ≈ {e}",
  "c.shift":"× {k}: {N} ÷ {D}",
  "c.zero":"0 से भाग नहीं",
  "c.rems":"शेषफल: {l}",
  "q1x":"बोर्ड पर: {a} × {b} निकालिए।",
  "s1x":"बिंदु छोड़कर: {ia} × {ib} = {pr}",
  "q1d":"बोर्ड पर: पहले अनुमान लगाकर {a} ÷ {b} (3 दशमलव स्थान तक) निकालिए।",
  "q1f":"{f} को दशमलव में लिखिए।",
  "q5":"{x} ÷ {s} निकालिए।",
  "s5a":"10 की घात से भाग देने पर बिंदु {k} स्थान बाएँ खिसकता है",
  "q6":"{p} की दर से {n} कॉपियाँ और {e} का एक पेन: कुल कितना?"
 },
 te:{
  "ex.pack":"🥚 గుడ్లను ట్రేలలో నింపడం (దీర్ఘ భాగహారం)",
  "pack.a":"గుడ్లు",
  "pack.b":"ఒక్కో ట్రేలో గుడ్లు",
  "t5ld":"దీర్ఘ భాగహారం నాలుగు పనులు మళ్లీ మళ్లీ చేస్తుంది: భాగించు, గుణించు, తీసివేయి, తర్వాతి అంకెను దించు. ఇక్కడ మొదటి అడుగు: {c} ÷ {d} = {q}, {q} × {d} = {m}, {c} − {m} = {r}.",
  "c.more":"మొత్తం {n} ట్రేలు",
  "q8":"దీర్ఘ భాగహారంతో: {n} ÷ {d}. భాగఫలం, శేషం ఇవ్వండి.",
  "a8":"భాగఫలం {q}, శేషం {r}",
  "name":"దశాంశాలు, స్థాన విలువ",
  "fsub":"ప్రతి స్థానం దాని కుడి స్థానానికి 10 రెట్లు: … 100, 10, 1 . 0.1 (పదో వంతు), 0.01 (వందో వంతు)",
  "idea":"దశాంశ బిందువు పూర్ణ ఒకట్లను ఒకటిలోని భాగాల నుండి వేరు చేస్తుంది. దశాంశాలను కూడేటప్పుడు లేదా తీసివేసేటప్పుడు బిందువులను ఒకే వరుసలో ఉంచాలి: పదో వంతుల కింద పదో వంతులు, వందో వంతుల కింద వందో వంతులు.",
  "p.a":"మొదటి సంఖ్య a","p.b":"రెండో సంఖ్య b","p.op":"కూడిక లేదా తీసివేత",
  "ex.receipt":"🧾 దుకాణం రసీదు","ex.race":"⏱️ పరుగు సమయాలు","ex.rain":"🌧️ వర్షపాతం mm లో","ex.height":"📏 ఎత్తు కొలవడం",
  "receipt.a":"బియ్యం","receipt.b":"కూరగాయలు","race.a":"పరుగెత్తేవారు 1","race.b":"పరుగెత్తేవారు 2","rain.a":"సోమవారం","rain.b":"మంగళవారం","height.a":"విద్యార్థి 1","height.b":"విద్యార్థి 2",
  "v.sum":"మొత్తం","v.diff":"తేడా","v.pv":"a స్థాన విలువలు","v.r1":"a, 1 దశాంశ స్థానానికి","v.r0":"a, దగ్గరి పూర్ణసంఖ్య","v.cmp":"ఏది పెద్దది",
  "t1":"స్థాన విలువ: {a} = {pv}. బిందువు తర్వాత మొదటి అంకె పదో వంతులను, రెండోది వందో వంతులను లెక్కిస్తుంది.",
  "t2p":"దశాంశ బిందువులను ఒకే వరుసలో ఉంచి కుడి నుండి ఒక్కో నిలువు వరుస కూడండి; 10 వందో వంతులు = 1 పదో వంతు బదిలీ: {x} + {y} = {r}.",
  "t2m":"దశాంశ బిందువులను ఒకే వరుసలో ఉంచి పెద్దదాని నుండి చిన్నది తీసివేయండి; 1 పదో వంతు = 10 వందో వంతులు అప్పు: {x} − {y} = {r}.",
  "t3":"అడగండి: {a}, {b} లలో ఏది పెద్దది? ముందు పూర్ణ భాగం, తర్వాత పదో వంతులు, తర్వాత వందో వంతులు పోల్చండి: {a} {c} {b}.",
  "t4.receipt":"నిజ జీవితంలో: బిల్లులో దశాంశాలు కూడుతాం; మొత్తం {r} దగ్గరి పూర్ణసంఖ్యకు సుమారు {r0}.",
  "t4.race":"నిజ జీవితంలో: పరుగు పందెంలో సెకనులో వందో వంతు వరకు సమయం కొలుస్తారు, తక్కువ సమయం ఉన్నవారు గెలుస్తారు. ఇక్కడ తేడా {r} s.",
  "t4.rain":"అడగండి: వర్షమాపకం mm లో పదో వంతు వరకు చూపుతుంది. {r} mm ను ఒక దశాంశ స్థానానికి రాయండి. ({r1} mm)",
  "t4.height":"నిజ జీవితంలో: 1 m = 100 cm, కాబట్టి {r} m తేడా అంటే {cm} cm.",
  "q1":"బోర్డుపై: {a} {o} {b} కనుగొనండి.",
  "s1a":"బిందువులను ఒకే వరుసలో ఉంచండి: {a}, {b} (రెండూ 2 దశాంశ స్థానాలతో)","s1h":"వందో వంతులలో","s1c":"మిగతా బిందువుల కిందే బిందువు పెట్టండి: {r}",
  "q2":"{x} ను ఒక దశాంశ స్థానానికి, దగ్గరి పూర్ణసంఖ్యకు సవరించండి.",
  "s2a":"వందో వంతు అంకె {h}: 5 లేదా ఎక్కువైతే పెంచాలి, 5 కంటే తక్కువైతే అలాగే → {r}","s2b":"పదో వంతు అంకె {t}: 5 లేదా ఎక్కువైతే పెంచాలి → {r}",
  "q3":"{x} సంఖ్యలో {d} అంకె విలువ ఎంత?","s3b":"{d} {pl} స్థానంలో ఉంది",
  "pl.0":"పదులు","pl.1":"ఒకట్లు","pl.2":"పదో వంతుల","pl.3":"వందో వంతుల",
  "q4":"ఏది పెద్దది: {x} లేదా {y}?","s4a":"రెండింటినీ 2 దశాంశ స్థానాలతో రాయండి: {x}, {y}","s4b":"{X} వందో వంతులు {c} {Y} వందో వంతులు, కాబట్టి {x} {c} {y}","a4":"{z} పెద్దది",
  "c.r1":"{x} ≈ {r} (1 దశాంశ స్థానం)","c.r0":"{x} ≈ {r} (దగ్గరి పూర్ణసంఖ్య)",
  "p.op":"ప్రక్రియ",
  "ex.cloth":"🧵 బట్ట కొనడం (గుణకారం)",
  "ex.share":"🪙 సమానంగా పంచడం (భాగహారం)",
  "ex.jug":"🥛 కొలత జగ్గు (భిన్నం → దశాంశం)",
  "cloth.a":"మీటర్లు",
  "cloth.b":"మీటరుకు ధర",
  "share.a":"మొత్తం",
  "share.b":"వ్యక్తులు",
  "jug.a":"లవం",
  "jug.b":"హారం",
  "v.prod":"లబ్ధం",
  "v.places":"దశాంశ స్థానాలు",
  "v.est":"అంచనా",
  "v.quot":"భాగఫలం",
  "v.dec":"దశాంశంలో",
  "v.kind":"దశాంశ రకం",
  "c.term":"అంతమయ్యే దశాంశం",
  "c.rep":"ఆవర్తన దశాంశం",
  "t1x":"{a} × {b}: పూర్ణ సంఖ్యల్లా గుణించండి, {ia} × {ib} = {pr}, తర్వాత జవాబుకు {pl} దశాంశ స్థానాలు ఇవ్వండి: {res}.",
  "t2x":"లబ్ధంలో రెండు సంఖ్యల దశాంశ స్థానాలు కలిపినన్ని ఉంటాయి ({pl}), ఎందుకంటే పదోవంతు × పదోవంతు = వందోవంతు.",
  "t3x":"ముందు అంచనా: సుమారు {est}. ఖచ్చిత జవాబు {res} దానికి దగ్గరగా ఉండాలి.",
  "t1d":"{a} ÷ {b} = {res}.",
  "t1z":"{a} ÷ 0 కి జవాబు లేదు: సున్నాతో భాగించలేం.",
  "t2d":"దశాంశంతో భాగించడానికి భాజకం పూర్ణం అయ్యే వరకు రెండు సంఖ్యలనూ 10 యొక్క ఒకే ఘాతంతో గుణించండి: {N} ÷ {D}.",
  "t3d":"అంచనా: సుమారు {est}. 10, 100, 1000 తో భాగిస్తే దశాంశ బిందువు 1, 2, 3 స్థానాలు ఎడమకు జరుగుతుంది.",
  "t1f":"{n}/{d} = {n} ÷ {d} = {res}.",
  "t2f":"భాగహారం శేషం 0 తో ముగుస్తుంది, కాబట్టి ఇది అంతమయ్యే దశాంశం: హారం ప్రధాన కారణాంకాలు 2, 5 మాత్రమే.",
  "t2r":"ఒక శేషం మళ్లీ వస్తుంది, కాబట్టి అంకెలు ఎప్పటికీ పునరావృతమవుతాయి: ఆవర్తన దశాంశం, పునరావృత భాగంపై గీత.",
  "t3f":"అడగండి: ఏ భిన్నాలు అంతమయ్యే దశాంశాలు ఇస్తాయి? (హారంలో 2, 5 మాత్రమే ఉన్నవి, 8 = 2³ లాగా.)",
  "t4.cloth":"మీటరుకు {b} చొప్పున {a} m బట్ట ధర {res}; ముందు సవరిస్తే సుమారు {est}.",
  "t4.share":"{a} ను {b} మందికి పంచితే ఒక్కొక్కరికి {res}.",
  "t4.jug":"కొలత జగ్గు: లీటరులో {n}/{d} = {res} L.",
  "t4.gen":"లెక్కించే ముందు అంచనా వేసి, జవాబు దగ్గరగా ఉందో చూడండి.",
  "c.places":"దశాంశ స్థానాలు: {n}",
  "c.est":"అంచనా ≈ {e}",
  "c.shift":"× {k}: {N} ÷ {D}",
  "c.zero":"0 తో భాగించలేం",
  "c.rems":"శేషాలు: {l}",
  "q1x":"బోర్డుపై: {a} × {b} లెక్కించండి.",
  "s1x":"బిందువులు వదిలి: {ia} × {ib} = {pr}",
  "q1d":"బోర్డుపై: ముందు అంచనా వేసి {a} ÷ {b} (3 దశాంశ స్థానాల వరకు) లెక్కించండి.",
  "q1f":"{f} ను దశాంశంగా రాయండి.",
  "q5":"{x} ÷ {s} లెక్కించండి.",
  "s5a":"10 ఘాతంతో భాగిస్తే బిందువు {k} స్థానాలు ఎడమకు జరుగుతుంది",
  "q6":"ఒక్కొక్కటి {p} చొప్పున {n} పుస్తకాలు, {e} కి ఒక పెన్ను: మొత్తం ఎంత?"
 },
 ta:{
  "ex.pack":"🥚 முட்டைகளைத் தட்டுகளில் அடுக்குதல் (நீள் வகுத்தல்)",
  "pack.a":"முட்டைகள்",
  "pack.b":"ஒரு தட்டில் முட்டைகள்",
  "t5ld":"நீள் வகுத்தல் நான்கு செயல்களைத் திரும்பச் செய்கிறது: வகு, பெருக்கு, கழி, அடுத்த இலக்கத்தை இறக்கு. இங்கே முதல் படி: {c} ÷ {d} = {q}, {q} × {d} = {m}, {c} − {m} = {r}.",
  "c.more":"மொத்தம் {n} தட்டுகள்",
  "q8":"நீள் வகுத்தல் முறையில்: {n} ÷ {d}. ஈவு, மீதி தருக.",
  "a8":"ஈவு {q}, மீதி {r}",
  "name":"தசமங்களும் இடமதிப்பும்",
  "fsub":"ஒவ்வொரு இடமும் அதன் வலப்பக்க இடத்தின் 10 மடங்கு: … 100, 10, 1 . 0.1 (பத்தில் ஒன்று), 0.01 (நூறில் ஒன்று)",
  "idea":"தசமப் புள்ளி முழு ஒன்றுகளையும் ஒன்றின் பாகங்களையும் பிரிக்கிறது. தசமங்களைக் கூட்டும்போதும் கழிக்கும்போதும் புள்ளிகளை நேர்வரிசையில் வைக்கவும்: பத்தில் ஒன்றின் கீழ் பத்தில் ஒன்று, நூறில் ஒன்றின் கீழ் நூறில் ஒன்று.",
  "p.a":"முதல் எண் a","p.b":"இரண்டாம் எண் b","p.op":"கூட்டல் அல்லது கழித்தல்",
  "ex.receipt":"🧾 கடை ரசீது","ex.race":"⏱️ ஓட்ட நேரங்கள்","ex.rain":"🌧️ மழையளவு mm-இல்","ex.height":"📏 உயரம் அளத்தல்",
  "receipt.a":"அரிசி","receipt.b":"காய்கறிகள்","race.a":"ஓட்டக்காரர் 1","race.b":"ஓட்டக்காரர் 2","rain.a":"திங்கள்","rain.b":"செவ்வாய்","height.a":"மாணவர் 1","height.b":"மாணவர் 2",
  "v.sum":"மொத்தம்","v.diff":"வித்தியாசம்","v.pv":"a-யின் இடமதிப்புகள்","v.r1":"a, 1 தசம இடத்திற்கு","v.r0":"a, அருகிலுள்ள முழு எண்","v.cmp":"எது பெரியது",
  "t1":"இடமதிப்பு: {a} = {pv}. புள்ளிக்குப் பின் முதல் இலக்கம் பத்தில் ஒன்றுகளையும், இரண்டாவது நூறில் ஒன்றுகளையும் எண்ணுகிறது.",
  "t2p":"தசமப் புள்ளிகளை நேர்வரிசையில் வைத்து வலமிருந்து ஒவ்வொரு நிரலாகக் கூட்டுக; 10 நூறில் ஒன்று = 1 பத்தில் ஒன்று (கொண்டுசெல்): {x} + {y} = {r}.",
  "t2m":"தசமப் புள்ளிகளை நேர்வரிசையில் வைத்து பெரியதிலிருந்து சிறியதைக் கழிக்கவும்; 1 பத்தில் ஒன்று = 10 நூறில் ஒன்று (கடன்): {x} − {y} = {r}.",
  "t3":"கேளுங்கள்: {a}, {b} இவற்றில் எது பெரியது? முதலில் முழுப் பகுதி, பிறகு பத்தில் ஒன்று, பிறகு நூறில் ஒன்று ஒப்பிடுக: {a} {c} {b}.",
  "t4.receipt":"நிஜ வாழ்வில்: பில்லில் தசமங்கள் கூட்டப்படுகின்றன; மொத்தம் {r} அருகிலுள்ள முழு எண்ணுக்கு சுமார் {r0}.",
  "t4.race":"நிஜ வாழ்வில்: ஓட்டப் பந்தய நேரம் வினாடியின் நூறில் ஒன்று வரை அளக்கப்படுகிறது; குறைந்த நேரம் வெல்லும். இங்கே வித்தியாசம் {r} s.",
  "t4.rain":"கேளுங்கள்: மழைமானி mm-இன் பத்தில் ஒன்று வரை காட்டும். {r} mm-ஐ ஒரு தசம இடத்திற்கு எழுதுக. ({r1} mm)",
  "t4.height":"நிஜ வாழ்வில்: 1 m = 100 cm, எனவே {r} m வித்தியாசம் என்பது {cm} cm.",
  "q1":"பலகையில்: {a} {o} {b} கண்டுபிடிக்கவும்.",
  "s1a":"புள்ளிகளை நேர்வரிசையில் வைக்கவும்: {a}, {b} (இரண்டும் 2 தசம இடங்களுடன்)","s1h":"நூறில் ஒன்றுகளாக","s1c":"மற்ற புள்ளிகளின் கீழேயே புள்ளியை இடவும்: {r}",
  "q2":"{x}-ஐ ஒரு தசம இடத்திற்கும், அருகிலுள்ள முழு எண்ணுக்கும் முழுமையாக்குக.",
  "s2a":"நூறில் ஒன்று இலக்கம் {h}: 5 அல்லது அதற்கு மேல் என்றால் கூட்டு, 5-க்குக் கீழ் என்றால் அப்படியே → {r}","s2b":"பத்தில் ஒன்று இலக்கம் {t}: 5 அல்லது அதற்கு மேல் என்றால் கூட்டு → {r}",
  "q3":"{x} என்ற எண்ணில் {d} என்ற இலக்கத்தின் மதிப்பு என்ன?","s3b":"{d} {pl} இடத்தில் உள்ளது",
  "pl.0":"பத்துகள்","pl.1":"ஒன்றுகள்","pl.2":"பத்தில் ஒன்று","pl.3":"நூறில் ஒன்று",
  "q4":"எது பெரியது: {x} அல்லது {y}?","s4a":"இரண்டையும் 2 தசம இடங்களுடன் எழுதுக: {x}, {y}","s4b":"{X} நூறில் ஒன்றுகள் {c} {Y} நூறில் ஒன்றுகள், எனவே {x} {c} {y}","a4":"{z} பெரியது",
  "c.r1":"{x} ≈ {r} (1 தசம இடம்)","c.r0":"{x} ≈ {r} (அருகிலுள்ள முழு எண்)",
  "p.op":"செயல்",
  "ex.cloth":"🧵 துணி வாங்குதல் (பெருக்கல்)",
  "ex.share":"🪙 சமமாகப் பகிர்தல் (வகுத்தல்)",
  "ex.jug":"🥛 அளவைக் குடுவை (பின்னம் → தசமம்)",
  "cloth.a":"மீட்டர்",
  "cloth.b":"மீட்டருக்கு விலை",
  "share.a":"தொகை",
  "share.b":"நபர்கள்",
  "jug.a":"தொகுதி",
  "jug.b":"பகுதி",
  "v.prod":"பெருக்கற்பலன்",
  "v.places":"தசம இடங்கள்",
  "v.est":"மதிப்பீடு",
  "v.quot":"ஈவு",
  "v.dec":"தசமத்தில்",
  "v.kind":"தசம வகை",
  "c.term":"முடிவுறு தசமம்",
  "c.rep":"சுழல் தசமம்",
  "t1x":"{a} × {b}: முழு எண்களாகப் பெருக்குக, {ia} × {ib} = {pr}; பிறகு விடைக்கு {pl} தசம இடங்கள் தருக: {res}.",
  "t2x":"பெருக்கற்பலனில் இரு எண்களின் தசம இடங்களின் கூடுதல் அளவு ({pl}) இடங்கள், ஏனெனில் பத்தில் ஒன்று × பத்தில் ஒன்று = நூறில் ஒன்று.",
  "t3x":"முதலில் மதிப்பிடுக: ஏறத்தாழ {est}. சரியான விடை {res} அதற்கு அருகில் இருக்க வேண்டும்.",
  "t1d":"{a} ÷ {b} = {res}.",
  "t1z":"{a} ÷ 0 க்கு விடை இல்லை: பூஜ்ஜியத்தால் வகுக்க முடியாது.",
  "t2d":"தசமத்தால் வகுக்க, வகுத்தி முழு எண் ஆகும்வரை இரு எண்களையும் 10-இன் ஒரே அடுக்கால் பெருக்குக: {N} ÷ {D}.",
  "t3d":"மதிப்பீடு: ஏறத்தாழ {est}. 10, 100, 1000 ஆல் வகுத்தால் தசமப் புள்ளி 1, 2, 3 இடங்கள் இடப்புறம் நகரும்.",
  "t1f":"{n}/{d} = {n} ÷ {d} = {res}.",
  "t2f":"வகுத்தல் மீதி 0 இல் முடிகிறது; எனவே இது முடிவுறு தசமம்: பகுதியின் பகாக் காரணிகள் 2, 5 மட்டுமே.",
  "t2r":"ஒரு மீதி மீண்டும் வருகிறது; எனவே இலக்கங்கள் முடிவின்றிச் சுழல்கின்றன: சுழல் தசமம், சுழலும் பகுதி மேல் கோடு.",
  "t3f":"கேளுங்கள்: எந்தப் பின்னங்கள் முடிவுறு தசமம் தரும்? (பகுதியில் 2, 5 மட்டும் உள்ளவை, 8 = 2³ போல.)",
  "t4.cloth":"மீட்டருக்கு {b} வீதம் {a} m துணியின் விலை {res}; முதலில் முழுமையாக்கினால் ஏறத்தாழ {est}.",
  "t4.share":"{a} ஐ {b} பேர் பகிர்ந்தால் ஒவ்வொருவருக்கும் {res}.",
  "t4.jug":"அளவைக் குடுவை: ஒரு லிட்டரின் {n}/{d} = {res} L.",
  "t4.gen":"கணக்கிடும் முன் மதிப்பிட்டு, விடை அருகில் உள்ளதா எனச் சரிபாருங்கள்.",
  "c.places":"தசம இடங்கள்: {n}",
  "c.est":"மதிப்பீடு ≈ {e}",
  "c.shift":"× {k}: {N} ÷ {D}",
  "c.zero":"0 ஆல் வகுக்க முடியாது",
  "c.rems":"மீதிகள்: {l}",
  "q1x":"பலகையில்: {a} × {b} ஐக் கணக்கிடுக.",
  "s1x":"புள்ளிகளை விட்டு: {ia} × {ib} = {pr}",
  "q1d":"பலகையில்: முதலில் மதிப்பிட்டு {a} ÷ {b} ஐ (3 தசம இடங்கள் வரை) கணக்கிடுக.",
  "q1f":"{f} ஐத் தசமமாக எழுதுக.",
  "q5":"{x} ÷ {s} ஐக் கணக்கிடுக.",
  "s5a":"10-இன் அடுக்கால் வகுத்தால் புள்ளி {k} இடம் இடப்புறம் நகரும்",
  "q6":"ஒன்று {p} வீதம் {n} நோட்டுகள், {e} க்கு ஒரு பேனா: மொத்தம் எவ்வளவு?"
 },
 kn:{
  "ex.pack":"🥚 ಮೊಟ್ಟೆಗಳನ್ನು ತಟ್ಟೆಗಳಲ್ಲಿ ತುಂಬುವುದು (ದೀರ್ಘ ಭಾಗಾಕಾರ)",
  "pack.a":"ಮೊಟ್ಟೆಗಳು",
  "pack.b":"ಪ್ರತಿ ತಟ್ಟೆಯಲ್ಲಿ ಮೊಟ್ಟೆಗಳು",
  "t5ld":"ದೀರ್ಘ ಭಾಗಾಕಾರ ನಾಲ್ಕು ಕೆಲಸಗಳನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತದೆ: ಭಾಗಿಸು, ಗುಣಿಸು, ಕಳೆ, ಮುಂದಿನ ಅಂಕಿಯನ್ನು ಇಳಿಸು. ಇಲ್ಲಿ ಮೊದಲ ಹೆಜ್ಜೆ: {c} ÷ {d} = {q}, {q} × {d} = {m}, {c} − {m} = {r}.",
  "c.more":"ಒಟ್ಟು {n} ತಟ್ಟೆಗಳು",
  "q8":"ದೀರ್ಘ ಭಾಗಾಕಾರದಿಂದ: {n} ÷ {d}. ಭಾಗಲಬ್ಧ ಮತ್ತು ಶೇಷ ಕೊಡಿ.",
  "a8":"ಭಾಗಲಬ್ಧ {q}, ಶೇಷ {r}",
  "name":"ದಶಮಾಂಶಗಳು ಮತ್ತು ಸ್ಥಾನಬೆಲೆ",
  "fsub":"ಪ್ರತಿ ಸ್ಥಾನವು ತನ್ನ ಬಲಗಡೆಯ ಸ್ಥಾನದ 10 ಪಟ್ಟು: … 100, 10, 1 . 0.1 (ಹತ್ತನೇ ಭಾಗ), 0.01 (ನೂರನೇ ಭಾಗ)",
  "idea":"ದಶಮಾಂಶ ಬಿಂದುವು ಪೂರ್ಣ ಬಿಡಿಗಳನ್ನು ಒಂದರ ಭಾಗಗಳಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ. ದಶಮಾಂಶಗಳನ್ನು ಕೂಡಿಸುವಾಗ ಅಥವಾ ಕಳೆಯುವಾಗ ಬಿಂದುಗಳನ್ನು ಒಂದೇ ಸಾಲಿನಲ್ಲಿಡಿ: ಹತ್ತನೇ ಭಾಗಗಳ ಕೆಳಗೆ ಹತ್ತನೇ ಭಾಗಗಳು, ನೂರನೇ ಭಾಗಗಳ ಕೆಳಗೆ ನೂರನೇ ಭಾಗಗಳು.",
  "p.a":"ಮೊದಲ ಸಂಖ್ಯೆ a","p.b":"ಎರಡನೇ ಸಂಖ್ಯೆ b","p.op":"ಕೂಡಿಸು ಅಥವಾ ಕಳೆ",
  "ex.receipt":"🧾 ಅಂಗಡಿ ರಸೀದಿ","ex.race":"⏱️ ಓಟದ ಸಮಯಗಳು","ex.rain":"🌧️ ಮಳೆ mm ನಲ್ಲಿ","ex.height":"📏 ಎತ್ತರ ಅಳೆಯುವುದು",
  "receipt.a":"ಅಕ್ಕಿ","receipt.b":"ತರಕಾರಿ","race.a":"ಓಟಗಾರ 1","race.b":"ಓಟಗಾರ 2","rain.a":"ಸೋಮವಾರ","rain.b":"ಮಂಗಳವಾರ","height.a":"ವಿದ್ಯಾರ್ಥಿ 1","height.b":"ವಿದ್ಯಾರ್ಥಿ 2",
  "v.sum":"ಒಟ್ಟು","v.diff":"ವ್ಯತ್ಯಾಸ","v.pv":"a ಯ ಸ್ಥಾನಬೆಲೆಗಳು","v.r1":"a, 1 ದಶಮಾಂಶ ಸ್ಥಾನಕ್ಕೆ","v.r0":"a, ಹತ್ತಿರದ ಪೂರ್ಣಸಂಖ್ಯೆ","v.cmp":"ಯಾವುದು ದೊಡ್ಡದು",
  "t1":"ಸ್ಥಾನಬೆಲೆ: {a} = {pv}. ಬಿಂದುವಿನ ನಂತರದ ಮೊದಲ ಅಂಕೆ ಹತ್ತನೇ ಭಾಗಗಳನ್ನು, ಎರಡನೆಯದು ನೂರನೇ ಭಾಗಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.",
  "t2p":"ದಶಮಾಂಶ ಬಿಂದುಗಳನ್ನು ಒಂದೇ ಸಾಲಿನಲ್ಲಿಟ್ಟು ಬಲದಿಂದ ಪ್ರತಿ ಕಾಲಂ ಕೂಡಿಸಿ; 10 ನೂರನೇ ಭಾಗ = 1 ಹತ್ತನೇ ಭಾಗ ದಾಟಿಸಿ: {x} + {y} = {r}.",
  "t2m":"ದಶಮಾಂಶ ಬಿಂದುಗಳನ್ನು ಒಂದೇ ಸಾಲಿನಲ್ಲಿಟ್ಟು ದೊಡ್ಡದರಿಂದ ಚಿಕ್ಕದನ್ನು ಕಳೆಯಿರಿ; 1 ಹತ್ತನೇ ಭಾಗ = 10 ನೂರನೇ ಭಾಗ ಎರವಲು: {x} − {y} = {r}.",
  "t3":"ಕೇಳಿ: {a} ಮತ್ತು {b} ಯಲ್ಲಿ ಯಾವುದು ದೊಡ್ಡದು? ಮೊದಲು ಪೂರ್ಣ ಭಾಗ, ನಂತರ ಹತ್ತನೇ, ನಂತರ ನೂರನೇ ಭಾಗ ಹೋಲಿಸಿ: {a} {c} {b}.",
  "t4.receipt":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಬಿಲ್‌ನಲ್ಲಿ ದಶಮಾಂಶಗಳನ್ನು ಕೂಡಿಸುತ್ತೇವೆ; ಒಟ್ಟು {r} ಹತ್ತಿರದ ಪೂರ್ಣಸಂಖ್ಯೆಗೆ ಸುಮಾರು {r0}.",
  "t4.race":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಓಟದ ಸಮಯವನ್ನು ಸೆಕೆಂಡಿನ ನೂರನೇ ಭಾಗದವರೆಗೆ ಅಳೆಯುತ್ತಾರೆ; ಕಡಿಮೆ ಸಮಯದವರು ಗೆಲ್ಲುತ್ತಾರೆ. ಇಲ್ಲಿ ವ್ಯತ್ಯಾಸ {r} s.",
  "t4.rain":"ಕೇಳಿ: ಮಳೆಮಾಪಕವು mm ನ ಹತ್ತನೇ ಭಾಗದವರೆಗೆ ತೋರಿಸುತ್ತದೆ. {r} mm ಅನ್ನು ಒಂದು ದಶಮಾಂಶ ಸ್ಥಾನಕ್ಕೆ ಬರೆಯಿರಿ. ({r1} mm)",
  "t4.height":"ನಿಜ ಜೀವನದಲ್ಲಿ: 1 m = 100 cm, ಆದ್ದರಿಂದ {r} m ವ್ಯತ್ಯಾಸ ಎಂದರೆ {cm} cm.",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} {o} {b} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಬಿಂದುಗಳನ್ನು ಒಂದೇ ಸಾಲಿನಲ್ಲಿಡಿ: {a} ಮತ್ತು {b} (ಎರಡೂ 2 ದಶಮಾಂಶ ಸ್ಥಾನಗಳೊಂದಿಗೆ)","s1h":"ನೂರನೇ ಭಾಗಗಳಲ್ಲಿ","s1c":"ಉಳಿದ ಬಿಂದುಗಳ ಕೆಳಗೇ ಬಿಂದು ಇಡಿ: {r}",
  "q2":"{x} ಅನ್ನು ಒಂದು ದಶಮಾಂಶ ಸ್ಥಾನಕ್ಕೆ ಮತ್ತು ಹತ್ತಿರದ ಪೂರ್ಣಸಂಖ್ಯೆಗೆ ಸರಿಹೊಂದಿಸಿ.",
  "s2a":"ನೂರನೇ ಸ್ಥಾನದ ಅಂಕೆ {h}: 5 ಅಥವಾ ಹೆಚ್ಚು ಇದ್ದರೆ ಹೆಚ್ಚಿಸಿ, 5 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ಹಾಗೇ → {r}","s2b":"ಹತ್ತನೇ ಸ್ಥಾನದ ಅಂಕೆ {t}: 5 ಅಥವಾ ಹೆಚ್ಚು ಇದ್ದರೆ ಹೆಚ್ಚಿಸಿ → {r}",
  "q3":"{x} ಸಂಖ್ಯೆಯಲ್ಲಿ {d} ಅಂಕೆಯ ಬೆಲೆ ಎಷ್ಟು?","s3b":"{d} {pl} ಸ್ಥಾನದಲ್ಲಿದೆ",
  "pl.0":"ಹತ್ತರ","pl.1":"ಬಿಡಿ","pl.2":"ಹತ್ತನೇ ಭಾಗದ","pl.3":"ನೂರನೇ ಭಾಗದ",
  "q4":"ಯಾವುದು ದೊಡ್ಡದು: {x} ಅಥವಾ {y}?","s4a":"ಎರಡನ್ನೂ 2 ದಶಮಾಂಶ ಸ್ಥಾನಗಳೊಂದಿಗೆ ಬರೆಯಿರಿ: {x}, {y}","s4b":"{X} ನೂರನೇ ಭಾಗ {c} {Y} ನೂರನೇ ಭಾಗ, ಆದ್ದರಿಂದ {x} {c} {y}","a4":"{z} ದೊಡ್ಡದು",
  "c.r1":"{x} ≈ {r} (1 ದಶಮಾಂಶ ಸ್ಥಾನ)","c.r0":"{x} ≈ {r} (ಹತ್ತಿರದ ಪೂರ್ಣಸಂಖ್ಯೆ)",
  "p.op":"ಕ್ರಿಯೆ",
  "ex.cloth":"🧵 ಬಟ್ಟೆ ಖರೀದಿ (ಗುಣಾಕಾರ)",
  "ex.share":"🪙 ಸಮವಾಗಿ ಹಂಚಿಕೆ (ಭಾಗಾಕಾರ)",
  "ex.jug":"🥛 ಅಳತೆ ಜಗ್ (ಭಿನ್ನರಾಶಿ → ದಶಮಾಂಶ)",
  "cloth.a":"ಮೀಟರ್",
  "cloth.b":"ಪ್ರತಿ ಮೀಟರ್ ಬೆಲೆ",
  "share.a":"ಮೊತ್ತ",
  "share.b":"ಜನರು",
  "jug.a":"ಅಂಶ",
  "jug.b":"ಛೇದ",
  "v.prod":"ಗುಣಲಬ್ಧ",
  "v.places":"ದಶಮಾಂಶ ಸ್ಥಾನಗಳು",
  "v.est":"ಅಂದಾಜು",
  "v.quot":"ಭಾಗಲಬ್ಧ",
  "v.dec":"ದಶಮಾಂಶದಲ್ಲಿ",
  "v.kind":"ದಶಮಾಂಶದ ಬಗೆ",
  "c.term":"ಅಂತ್ಯಗೊಳ್ಳುವ ದಶಮಾಂಶ",
  "c.rep":"ಆವರ್ತ ದಶಮಾಂಶ",
  "t1x":"{a} × {b}: ಪೂರ್ಣ ಸಂಖ್ಯೆಗಳಂತೆ ಗುಣಿಸಿ, {ia} × {ib} = {pr}, ನಂತರ ಉತ್ತರಕ್ಕೆ {pl} ದಶಮಾಂಶ ಸ್ಥಾನ ಕೊಡಿ: {res}.",
  "t2x":"ಗುಣಲಬ್ಧದಲ್ಲಿ ಎರಡೂ ಸಂಖ್ಯೆಗಳ ದಶಮಾಂಶ ಸ್ಥಾನಗಳು ಸೇರಿದಷ್ಟು ({pl}) ಇರುತ್ತವೆ, ಏಕೆಂದರೆ ಹತ್ತನೇ × ಹತ್ತನೇ = ನೂರನೇ.",
  "t3x":"ಮೊದಲು ಅಂದಾಜು: ಸುಮಾರು {est}. ನಿಖರ ಉತ್ತರ {res} ಅದರ ಹತ್ತಿರವಿರಬೇಕು.",
  "t1d":"{a} ÷ {b} = {res}.",
  "t1z":"{a} ÷ 0 ಗೆ ಉತ್ತರವಿಲ್ಲ: ಸೊನ್ನೆಯಿಂದ ಭಾಗಿಸಲಾಗದು.",
  "t2d":"ದಶಮಾಂಶದಿಂದ ಭಾಗಿಸಲು, ಭಾಜಕ ಪೂರ್ಣವಾಗುವವರೆಗೆ ಎರಡೂ ಸಂಖ್ಯೆಗಳನ್ನು 10 ರ ಒಂದೇ ಘಾತದಿಂದ ಗುಣಿಸಿ: {N} ÷ {D}.",
  "t3d":"ಅಂದಾಜು: ಸುಮಾರು {est}. 10, 100, 1000 ರಿಂದ ಭಾಗಿಸಿದರೆ ದಶಮಾಂಶ ಬಿಂದು 1, 2, 3 ಸ್ಥಾನ ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "t1f":"{n}/{d} = {n} ÷ {d} = {res}.",
  "t2f":"ಭಾಗಾಕಾರ ಶೇಷ 0 ಯಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಅಂತ್ಯಗೊಳ್ಳುವ ದಶಮಾಂಶ: ಛೇದದ ಅವಿಭಾಜ್ಯ ಅಪವರ್ತನಗಳು 2 ಮತ್ತು 5 ಮಾತ್ರ.",
  "t2r":"ಒಂದು ಶೇಷ ಮತ್ತೆ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಂಕಿಗಳು ಸದಾ ಪುನರಾವರ್ತಿಸುತ್ತವೆ: ಆವರ್ತ ದಶಮಾಂಶ, ಪುನರಾವರ್ತಿಸುವ ಭಾಗದ ಮೇಲೆ ಗೆರೆ.",
  "t3f":"ಕೇಳಿ: ಯಾವ ಭಿನ್ನರಾಶಿಗಳು ಅಂತ್ಯಗೊಳ್ಳುವ ದಶಮಾಂಶ ಕೊಡುತ್ತವೆ? (ಛೇದದಲ್ಲಿ 2 ಮತ್ತು 5 ಮಾತ್ರ ಇರುವವು, 8 = 2³ ನಂತೆ.)",
  "t4.cloth":"ಪ್ರತಿ ಮೀಟರ್‌ಗೆ {b} ರಂತೆ {a} m ಬಟ್ಟೆಯ ಬೆಲೆ {res}; ಮೊದಲು ಪೂರ್ಣಾಂಕಗೊಳಿಸಿದರೆ ಸುಮಾರು {est}.",
  "t4.share":"{a} ಅನ್ನು {b} ಜನರು ಹಂಚಿದರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {res}.",
  "t4.jug":"ಅಳತೆ ಜಗ್: ಒಂದು ಲೀಟರ್‌ನ {n}/{d} = {res} L.",
  "t4.gen":"ಲೆಕ್ಕಿಸುವ ಮೊದಲು ಅಂದಾಜಿಸಿ, ಉತ್ತರ ಹತ್ತಿರವಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.",
  "c.places":"ದಶಮಾಂಶ ಸ್ಥಾನಗಳು: {n}",
  "c.est":"ಅಂದಾಜು ≈ {e}",
  "c.shift":"× {k}: {N} ÷ {D}",
  "c.zero":"0 ಇಂದ ಭಾಗಿಸಲಾಗದು",
  "c.rems":"ಶೇಷಗಳು: {l}",
  "q1x":"ಫಲಕದಲ್ಲಿ: {a} × {b} ಲೆಕ್ಕಿಸಿ.",
  "s1x":"ಬಿಂದುಗಳನ್ನು ಬಿಟ್ಟು: {ia} × {ib} = {pr}",
  "q1d":"ಫಲಕದಲ್ಲಿ: ಮೊದಲು ಅಂದಾಜಿಸಿ {a} ÷ {b} (3 ದಶಮಾಂಶ ಸ್ಥಾನದವರೆಗೆ) ಲೆಕ್ಕಿಸಿ.",
  "q1f":"{f} ಅನ್ನು ದಶಮಾಂಶದಲ್ಲಿ ಬರೆಯಿರಿ.",
  "q5":"{x} ÷ {s} ಲೆಕ್ಕಿಸಿ.",
  "s5a":"10 ರ ಘಾತದಿಂದ ಭಾಗಿಸಿದರೆ ಬಿಂದು {k} ಸ್ಥಾನ ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ",
  "q6":"ತಲಾ {p} ರಂತೆ {n} ಪುಸ್ತಕಗಳು ಮತ್ತು {e} ಗೆ ಒಂದು ಪೆನ್: ಒಟ್ಟು ಎಷ್ಟು?"
 }
},
kw:{
  en:{law:["decimal","place value","tenths","hundredths","decimal point","decimal place"],
    ex:{receipt:["receipt","shop bill","grocery bill"],race:["race time","race times","stopwatch","running time","sprint"],rain:["rain gauge","mm of rain","rainfall"],height:["height","taller","shorter"],cloth:["cloth", "per metre", "multiply decimals"],share:["shared equally", "divide decimals", "long division"],pack:["eggs packed", "egg trays", "trays of", "eggs in trays"],jug:["fraction to decimal", "repeating decimal", "recurring"]},
    decw:["decimal","place value","tenths","hundredths","multiply decimals","divide decimals","repeating decimal","recurring decimal","fraction to decimal","long division"],
    minus:["difference","minus","subtract","how much more","how much taller","faster by","taller by"," - "," − "],plus:["total","add ","plus","sum","altogether"," + "],times:["multiply decimals", "per metre"],divide:["divide decimals", "shared equally", "long division"]},
  es:{law:["decimal","valor posicional","décimas","centésimas","punto decimal","coma decimal"],
    ex:{receipt:["recibo","ticket de compra","cuenta de la tienda"],race:["carrera","cronómetro","tiempo de carrera"],rain:["pluviómetro","lluvia"],height:["estatura","altura","más alto"],cloth:["tela", "por metro", "multiplicar decimales"],share:["se reparte", "dividir decimales", "división larga"],pack:["huevos", "bandejas de"],jug:["fracción a decimal", "decimal periódico"]},
    decw:["decimal","valor posicional","décimas","centésimas","decimal periódico","fracción a decimal","dividir decimales"],
    minus:["diferencia","menos","restar","resta","cuánto más"],plus:["total","suma","sumar","más ","en total"],times:["multiplicar decimales", "por metro"],divide:["dividir decimales", "se reparte"]},
  hi:{law:["दशमलव","स्थानीय मान","दसवाँ","सौवाँ"],
    ex:{receipt:["रसीद","बिल","दुकान"],race:["दौड़","स्टॉपवॉच","धावक"],rain:["वर्षामापी","वर्षा","बारिश"],height:["ऊँचाई","लंबाई","लंबा"],cloth:["कपड़", "प्रति मीटर", "दशमलव का गुणा"],share:["बराबर बाँट", "दशमलव का भाग", "लंबा भाग"],pack:["अंडे", "ट्रे में"],jug:["भिन्न से दशमलव", "आवर्ती दशमलव"]},
    decw:["दशमलव","स्थानीय मान","आवर्ती दशमलव","भिन्न से दशमलव","दशमलव का भाग"],
    minus:["अंतर","घटा","कितना अधिक"],plus:["कुल","जोड़","मिलाकर"],times:["दशमलव का गुणा", "प्रति मीटर"],divide:["दशमलव का भाग", "बराबर बाँट"]},
  te:{law:["దశాంశ","స్థాన విలువ","పదో వంతు","వందో వంతు"],
    ex:{receipt:["రసీదు","బిల్లు","దుకాణ"],race:["పరుగు","స్టాప్‌వాచ్","పందెం"],rain:["వర్షమాపక","వర్షపాత","వర్షం"],height:["ఎత్తు","పొడవు"],cloth:["బట్ట", "మీటరుకు", "దశాంశాల గుణకార"],share:["సమానంగా పంచ", "దశాంశాల భాగహార", "దీర్ఘ భాగహార"],pack:["గుడ్లు", "ట్రేలలో"],jug:["భిన్నం నుంచి దశాంశ", "ఆవర్తన దశాంశ"]},
    decw:["దశాంశ","స్థాన విలువ","ఆవర్తన దశాంశ","దశాంశాల భాగహార"],
    minus:["తేడా","తీసివే","ఎంత ఎక్కువ"],plus:["మొత్తం","కూడ","కలిపి"],times:["దశాంశాల గుణకార", "మీటరుకు"],divide:["దశాంశాల భాగహార", "సమానంగా పంచ"]},
  ta:{law:["தசம","இடமதிப்பு","பத்தில் ஒன்று","நூறில் ஒன்று"],
    ex:{receipt:["ரசீது","பில்","கடை"],race:["ஓட்ட","நிறுத்துக் கடிகார","பந்தய"],rain:["மழைமானி","மழையளவு","மழை"],height:["உயரம்","உயரமான"],cloth:["துணி", "மீட்டருக்கு", "தசமங்களைப் பெருக்க"],share:["சமமாகப் பகிர", "தசமங்களை வகு", "நீள் வகுத்தல்"],pack:["முட்டை", "தட்டுகளில்"],jug:["பின்னத்தைத் தசமமாக", "சுழல் தசம"]},
    decw:["தசம","இடமதிப்பு","சுழல் தசம","தசமங்களை வகு"],
    minus:["வித்தியாச","கழி","எவ்வளவு அதிக"],plus:["மொத்த","கூட்டு","சேர்த்து"],times:["தசமங்களைப் பெருக்க", "மீட்டருக்கு"],divide:["தசமங்களை வகு", "சமமாகப் பகிர"]},
  kn:{law:["ದಶಮಾಂಶ","ಸ್ಥಾನಬೆಲೆ","ಸ್ಥಾನ ಬೆಲೆ","ಹತ್ತನೇ ಭಾಗ","ನೂರನೇ ಭಾಗ"],
    ex:{receipt:["ರಸೀದಿ","ಬಿಲ್","ಅಂಗಡಿ"],race:["ಓಟ","ನಿಲುಗಡಿಯಾರ","ಸ್ಪರ್ಧೆ"],rain:["ಮಳೆಮಾಪಕ","ಮಳೆ"],height:["ಎತ್ತರ"],cloth:["ಬಟ್ಟೆ", "ಪ್ರತಿ ಮೀಟರ್", "ದಶಮಾಂಶಗಳ ಗುಣಾಕಾರ"],share:["ಸಮವಾಗಿ ಹಂಚ", "ದಶಮಾಂಶಗಳ ಭಾಗಾಕಾರ", "ದೀರ್ಘ ಭಾಗಾಕಾರ"],pack:["ಮೊಟ್ಟೆ", "ತಟ್ಟೆಗಳಲ್ಲಿ"],jug:["ಭಿನ್ನರಾಶಿಯಿಂದ ದಶಮಾಂಶ", "ಆವರ್ತ ದಶಮಾಂಶ"]},
    decw:["ದಶಮಾಂಶ","ಸ್ಥಾನಬೆಲೆ","ಸ್ಥಾನ ಬೆಲೆ","ಆವರ್ತ ದಶಮಾಂಶ","ದಶಮಾಂಶಗಳ ಭಾಗಾಕಾರ"],
    minus:["ವ್ಯತ್ಯಾಸ","ಕಳೆ","ಎಷ್ಟು ಹೆಚ್ಚು"],plus:["ಒಟ್ಟು","ಕೂಡಿಸ","ಸೇರಿಸ"],times:["ದಶಮಾಂಶಗಳ ಗುಣಾಕಾರ", "ಪ್ರತಿ ಮೀಟರ್"],divide:["ದಶಮಾಂಶಗಳ ಭಾಗಾಕಾರ", "ಸಮವಾಗಿ ಹಂಚ"]}
}
});
function R100(N){ return N; }   // hundredths of a metre = centimetres
})(window.TB);
