// Ratio & Proportion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='ratio', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const MODES=['a : b','y ∝ x','y ∝ 1/x','a : b : c','y = kx'];   // sharing in a ratio, direct proportion, inverse proportion
const md=k=>k===MODES[0]?'share':k===MODES[1]?'dir':k===MODES[3]?'tri':k===MODES[4]?'gr':'inv';
const gcd=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a; };
// simplest form of a : b (halves allowed)
const simp=(a,b)=>{ let m=1; while(m<100&&(Math.abs(a*m-Math.round(a*m))>1e-9||Math.abs(b*m-Math.round(b*m))>1e-9)) m*=2; const A=Math.round(a*m), B=Math.round(b*m), g=gcd(A,B)||1; return fmt(A/g)+' : '+fmt(B/g); };
const U=s=>s?' '+s:'';
TB.topic({
id:ID, subj:'math', ord:14, short:"a : b = c : d",
hint:[],
route:[{kw:'prop',s:6}],   // proportion / "how many days" / "same distance" words: a ratio question, not a speed or mass law
formula:'a : b · y = kx · x × y = k',
params:{ a:{l:'p.a',u:'',min:0.5,max:200,step:0.5}, b:{l:'p.b',u:'',min:0.5,max:200,step:0.5}, n:{l:'p.n',u:'',min:0.5,max:10000,step:0.5}, c:{l:'p.c',u:'',min:0.5,max:200,step:0.5}, k:{l:'p.k',choice:MODES} },
examples:[
  {id:'share',set:{a:2,b:3,n:500,c:1,k:MODES[0]},ic:'🪙',ic2:['👧','👦'],col:'#f9a825',col2:'#43a047'},
  {id:'recipe',set:{a:4,b:10,n:300,c:1,k:MODES[1]},ic:'🍽️',col:'#ffe0b2',col2:'#ffb74d'},
  {id:'workers',set:{a:6,b:15,n:10,c:1,k:MODES[2]},ic:'👷',col:'#c62828',col2:'#ef5350'},
  {id:'speed',set:{a:60,b:90,n:3,c:1,k:MODES[2]},ic:'🚗',col:'#1e88e5',col2:'#64b5f6'},
  {id:'concrete',set:{a:1,b:2,c:4,n:350,k:MODES[3]},ic:'🧱',col:'#9e9e9e',col2:'#ffcc80',col3:'#8d6e63'},
  {id:'water',set:{a:2,b:7,n:30,c:1,k:MODES[4]},ic:'🚰',col:'#4fc3f7',col2:'#0288d1'},
  {id:'units',set:{a:8,b:20,n:5,c:1,k:MODES[1]},ic:'🛣️',col:'#aed581',col2:'#558b2f'}
],
calc(p){ const m=md(p.k), tp=p.a+p.b+(m==='tri'?p.c:0), part=p.n/tp;
  return {m,tp,part,s3:(p.c||0)*part,s1:p.a*part,s2:p.b*part,f:p.b/p.a,k:p.n/p.a,P:p.a*p.n,y:m==='share'?p.b*part:(m==='dir'||m==='gr')?p.n*p.b/p.a:p.n*p.a/p.b}; },
vals(p,r,ex){ const ua=exT(this,ex,'ua'), un=exT(this,ex,'un'), rows=[[tx('v.mode'),tx('m.'+r.m)]];
  if(r.m==='tri') return rows.concat([[tx('v.ratio'),fmt(p.a)+' : '+fmt(p.b)+' : '+fmt(p.c)],[tx('v.part'),fmt(r.part)+U(un)],[tx('v.s1'),fmt(r.s1)+U(un)],[tx('v.s2'),fmt(r.s2)+U(un)],[tx('v.s3'),fmt(r.s3)+U(un)]]);
  if(r.m==='gr') return rows.concat([[tx('v.eq'),'y = '+fmt(r.k)+'x'],[tx('v.pt'),'(1, '+fmt(r.k)+')'],[tx('v.ans'),fmt(p.b)+U(ua)+' ↔ '+fmt(r.y)+U(un)]]);
  if(r.m==='share') return rows.concat([[tx('v.ratio'),simp(p.a,p.b)],[tx('v.part'),fmt(r.part)+U(un)],[tx('v.s1'),fmt(r.s1)+U(un)],[tx('v.s2'),fmt(r.s2)+U(un)]]);
  return rows.concat([[tx('v.pair'),fmt(p.a)+U(ua)+' ↔ '+fmt(p.n)+U(un)],r.m==='dir'?[tx('v.unit'),fmt(r.k)+U(un)]:[tx('v.prod'),fmt(r.P)],[tx('v.ans'),fmt(p.b)+U(ua)+' ↔ '+fmt(r.y)+U(un)]]); },
simple(p,r,ex){ const f=fmt, out=[], ua=exT(this,ex,'ua'), un=exT(this,ex,'un'), A=U(ua), A1=U({people:'person',minutes:'minute',workers:'worker',parts:'part'}[ua]||ua), Nn=U(un), N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const own={share:'share',recipe:'dir',workers:'inv',speed:'inv',concrete:'tri',water:'gr',units:'dir'}[ex.id]===r.m, m=r.m;
  if(m==='share'||m==='tri'){ const tri=m==='tri', rat=tri?`${f(p.a)} : ${f(p.b)} : ${f(p.c)}`:`${f(p.a)} : ${f(p.b)}`;
    out.push(own&&ex.id==='share'?`Asha and Ravi share ${f(p.n)} in the ratio ${f(p.a)} : ${f(p.b)}: for every ${f(p.a)} Asha gets, Ravi gets ${f(p.b)}.`:own?`Builders mix ${f(p.n)} kg of concrete as cement : sand : gravel = ${rat}: ${f(p.a)} scoop of cement for every ${f(p.b)} of sand and ${f(p.c)} of gravel.`:`We share ${f(p.n)}${Nn} in the ratio ${rat} (read "${rat.replace(/ : /g,' to ')}").`);
    out.push('A <b>ratio</b> splits a total into equal <b>parts</b>. First count the parts, then find what one part is worth.');
    out.push(`Parts: ${tri?`${f(p.a)} + ${f(p.b)} + ${f(p.c)}`:`${f(p.a)} + ${f(p.b)}`} = ${f(r.tp)}. One part: ${f(p.n)} ÷ ${f(r.tp)} ${eq(N(p.n)/N(r.tp),r.part)} <b>${f(r.part)}${Nn}</b>.`);
    const nm=own&&ex.id==='share'?['Asha','Ravi']:own?['cement','sand','gravel']:['first','second','third'];
    out.push(`Shares: ${nm[0]} ${f(p.a)} × ${f(r.part)} ${eq(N(p.a)*N(r.part),r.s1)} <b>${f(r.s1)}${Nn}</b>, ${nm[1]} ${f(p.b)} × ${f(r.part)} ${eq(N(p.b)*N(r.part),r.s2)} <b>${f(r.s2)}${Nn}</b>${tri?`, ${nm[2]} ${f(p.c)} × ${f(r.part)} ${eq(N(p.c)*N(r.part),r.s3)} <b>${f(r.s3)}${Nn}</b>`:''}. ${Math.abs(p.a-p.b)<1e-9&&!tri?'Equal parts, so equal shares.':'Check: the shares add back to '+f(p.n)+'.'}`);
    out.push(`Try it: raise the total. Every share grows, but the ratio stays ${rat}.`); return out; }
  if(m==='gr'){ const yb=r.k*p.b;
    out.push(own?`A steady tap fills ${f(p.n)} L of water in ${f(p.a)} minutes. How much is in the tank after ${f(p.b)} minutes?`:`${f(p.a)}${A} goes with ${f(p.n)}${Nn}. We draw this as a graph.`);
    out.push('When two amounts are <b>proportional</b>, one is always the same number of times the other. On a graph the points make a <b>straight line through 0</b>: nothing goes with nothing.');
    out.push(`For each 1${A1}: ${f(p.n)} ÷ ${f(p.a)} ${eq(N(p.n)/N(p.a),r.k)} <b>${f(r.k)}${Nn}</b>. That is the point (1, ${f(r.k)}) on the line (1 across, ${f(r.k)} up).`);
    out.push(`For ${f(p.b)}${A}: ${f(r.k)} × ${f(p.b)} ${eq(N(r.k)*N(p.b),yb)} <b>${f(yb)}${Nn}</b>.`);
    out.push('Try it: raise the known amount. The line gets steeper, but it still starts at 0.'); return out; }
  const dir=m==='dir';
  const st={recipe:`A recipe uses ${f(p.n)} g of rice for ${f(p.a)} people. How much for ${f(p.b)} people?`,units:`${f(p.a)} km is the same as ${f(p.n)} miles. How many miles is ${f(p.b)} km?`,workers:`${f(p.a)} workers finish a wall in ${f(p.n)} days. How long would ${f(p.b)} workers take?`,speed:`A car at ${f(p.a)} km/h takes ${f(p.n)} hours for a trip. How long at ${f(p.b)} km/h?`}[ex.id];
  out.push(own?st:`${f(p.a)}${A} goes with ${f(p.n)}${Nn}. What goes with ${f(p.b)}${A}?`);
  out.push(dir?'In <b>direct proportion</b> both grow together: twice as much of one means twice as much of the other.':'In <b>inverse proportion</b> one grows while the other shrinks: twice as many means half as long. Their product (one times the other) stays the same.');
  if(dir){ out.push(`For 1${A1}: ${f(p.n)} ÷ ${f(p.a)} ${eq(N(p.n)/N(p.a),r.k)} ${f(r.k)}${Nn} (the <b>unitary method</b>: find the value for one first).`);
    out.push(`For ${f(p.b)}${A}: ${f(r.k)} × ${f(p.b)} ${eq(N(r.k)*N(p.b),r.y)} <b>${f(r.y)}${Nn}</b>.`); }
  else { out.push(`Fixed product: ${f(p.a)} × ${f(p.n)} = ${f(r.P)}${ex.id==='workers'&&own?' worker-days (the size of the job)':ex.id==='speed'&&own?' km (the trip length)':''}.`);
    out.push(`So ${f(r.P)} ÷ ${f(p.b)} ${eq(N(r.P)/N(p.b),r.y)} <b>${f(r.y)}${Nn}</b>. ${p.b>p.a?'More, so it takes less.':p.b<p.a?'Fewer, so it takes more.':'Same number, same answer.'}`); }
  out.push(`Try it: double the second quantity b. The answer ${dir?'doubles':'halves'}.`);
  return out; },
talk(p,r,ex){ const v={a:fmt(p.a),b:fmt(p.b),n:fmt(p.n),tp:fmt(r.tp),p:fmt(r.part),s1:fmt(r.s1),s2:fmt(r.s2),f:fmt(r.f),y:fmt(r.y),k:fmt(r.k),P:fmt(r.P)};
  Object.assign(v,{c:fmt(p.c||0),s3:fmt(r.s3)});
  return [tx('t1.'+r.m,v),tx('t2.'+r.m,v),tx('t3.'+r.m,v),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const id=ex.id, ua=exT(this,ex,'ua'), un=exT(this,ex,'un'), ph=t>=999?1:clamp(((t%6)/6)/0.6,0,1);
  const rel=r.m==='tri'?`${fmt(p.a)} : ${fmt(p.b)} : ${fmt(p.c)} → ${fmt(r.s1)} : ${fmt(r.s2)} : ${fmt(r.s3)}`:r.m==='gr'?`y = ${fmt(r.k)}x`:r.m==='share'?`${fmt(p.a)} : ${fmt(p.b)} → ${fmt(r.s1)} : ${fmt(r.s2)}`:r.m==='dir'?`${fmt(p.n)} ÷ ${fmt(p.a)} = ${fmt(r.y)} ÷ ${fmt(p.b)}`:`${fmt(p.a)} × ${fmt(p.n)} = ${fmt(p.b)} × ${fmt(r.y)}`;
  readout(c,[exName(this,ex),tx('m.'+r.m)+': '+rel],20,18);
  const BX=330, BW=490, R1=190, R2=320, BH=46;
  // icons for a and b (how many people / workers), a moving car for speed, coins for money
  const icons=(n,ic,x,y)=>{ c.font='26px '+CF; c.textAlign='left'; c.textBaseline='middle'; const k=Math.min(Math.round(n),8); for(let i=0;i<k;i++) c.fillText(ic,x+i*30,y);
    if(Math.round(n)>8){ c.font='800 16px '+CF; c.fillStyle=THEME.ink; c.fillText('+'+fmt(n-8),x+8*30+2,y); } c.textBaseline='alphabetic'; };
  const road=(v,y)=>{ c.fillStyle='#555'; c.fillRect(30,y+4,270,20); c.strokeStyle='#ffd54f'; c.setLineDash([10,8]); c.lineWidth=2; c.beginPath(); c.moveTo(30,y+14); c.lineTo(300,y+14); c.stroke(); c.setLineDash([]);
    const cx=30+((t>=999?0.5:(t*v*0.012)%1))*240; c.font='26px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText('🚗',cx,y-8); c.textBaseline='alphabetic'; };
  const bar=(x,y,w,fill,col)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2; c.setLineDash([6,5]); c.strokeRect(x,y-BH/2,Math.max(w,2),BH); c.setLineDash([]); c.fillStyle=col; c.fillRect(x,y-BH/2,Math.max(w*fill,0),BH); };
  if(r.m==='tri'){ const tp=r.tp, parts=[[p.a,r.s1,ex.col,'a'],[p.b,r.s2,ex.col2||ex.col,'b'],[p.c,r.s3,ex.col3||THEME.vel,'c']], g=30*ph; let x=BX;
    label(c,tx('c.total')+' = '+fmt(p.n)+U(un),190,R1,THEME.ink,16); bar(BX,R1,BW-2*30,1,ex.col);
    parts.forEach(([q,v,col,nm],i)=>{ const w=(BW-60)*q/tp; bar(x+i*g,R2,w,1,col); label(c,nm+' = '+fmt(q)+' → '+fmt(v)+U(un),clamp(x+i*g+w/2,BX+60,BX+BW-60),R2+(i%2?1:-1)*(BH/2+20),i===0?THEME.gold:i===1?THEME.good:THEME.vel,15); x+=w; });
    c.font='30px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(ex.ic,40,R2); c.textBaseline='alphabetic';
    label(c,tx('c.part',{p:fmt(r.part)+U(un)}),W/2,450,THEME.ink,18); }
  else if(r.m==='gr'){ // ratio table and the graph of y = kx through the origin, with the unit-rate point (1, k)
    const xs=[0,1,p.a,p.b], X0=360, Y0=470, GW=540, GH=330, mx=Math.max(p.b,p.a,1)*1.1, my=Math.max(r.k*mx,1e-9), X=v=>X0+GW*v/mx, Y=v=>Y0-GH*v/my, show=t>=999?4:Math.min(4,1+Math.floor(ph*4));
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y0-GH-10); c.lineTo(X0,Y0); c.lineTo(X0+GW,Y0); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(mx),Y(r.k*mx)); c.stroke();
    xs.slice(0,show).forEach((v,i)=>{ c.fillStyle=i===1?THEME.force:THEME.gold; c.beginPath(); c.arc(X(v),Y(r.k*v),7,0,7); c.fill(); });
    label(c,'(1, '+fmt(r.k)+')',X(1)+50,Y(r.k)-14,THEME.force,14); label(c,'y = '+fmt(r.k)+'x',X(mx)-60,Y(r.k*mx)+24,THEME.vel,17);
    label(c,ua||'x',X0+GW-20,Y0+20,THEME.muted,13); label(c,un||'y',X0-10,Y0-GH-20,THEME.muted,13);
    c.fillStyle=THEME.panel; rr(c,30,120,250,40*5+10,10); c.fill(); c.font='800 17px '+CF; c.textAlign='center'; c.textBaseline='middle';
    [['x','y']].concat(xs.map(v=>[fmt(v),fmt(r.k*v)])).forEach(([a1,b1],i)=>{ c.fillStyle=i===0?THEME.gold:i-1<show?THEME.ink:THEME.muted; c.fillText(a1,95,140+i*40); c.fillText(b1,215,140+i*40); });
    label(c,tx('c.table'),155,100,THEME.gold,15); }
  else if(r.m==='share'){ const tp=r.tp, wA=BW*p.a/tp, wB=BW*p.b/tp, g=36*ph;
    c.font='30px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(id==='share'?'💰':ex.ic,40,R1); c.textBaseline='alphabetic';
    label(c,tx('c.total')+' = '+fmt(p.n)+U(un),190,R1,THEME.ink,16);
    bar(BX,R1,BW,1,ex.col);
    const whole=Math.abs(tp-Math.round(tp))<1e-9&&Math.abs(p.a-Math.round(p.a))<1e-9&&tp<=40;
    if(whole){ c.strokeStyle=THEME.panel; c.lineWidth=2; for(let i=1;i<tp;i++){ const x=BX+BW*i/tp; c.beginPath(); c.moveTo(x,R1-BH/2); c.lineTo(x,R1+BH/2); c.stroke(); } }
    bar(BX,R2,wA,1,ex.col); bar(BX+wA+g,R2,wB,1,ex.col2);
    const ic2=ex.ic2||['A','B']; c.font='28px '+CF; c.textBaseline='middle'; c.fillText(ic2[0],40,R2); c.fillText(ic2[1],80,R2); c.textBaseline='alphabetic';
    label(c,'a = '+fmt(p.a)+' → '+fmt(r.s1)+U(un),clamp(BX+wA/2,BX+60,BX+BW-60),R2-BH/2-20,THEME.gold,15);
    label(c,'b = '+fmt(p.b)+' → '+fmt(r.s2)+U(un),clamp(BX+wA+g+wB/2,BX+60,BX+BW-60),R2+BH/2+20,THEME.good,15);
    label(c,tx('c.part',{p:fmt(r.part)+U(un)}),W/2,450,THEME.ink,18); }
  else { const mx=Math.max(p.n,r.y,1e-9), w1=BW*p.n/mx, w2=BW*r.y/mx;
    [[p.a,R1,p.n,w1,1,ex.col],[p.b,R2,r.y,w2,ph,ex.col2]].forEach(([q,R,v,w,f,col],i)=>{
      if(id==='speed') road(q,R-14); else icons(q,ex.ic,30,R-8);
      label(c,(i?'b':'a')+' = '+fmt(q)+U(ua),165,R+34,THEME.ink,15);
      bar(BX,R,w,f,col); label(c,fmt(v)+U(un),clamp(BX+w+10,BX+40,BX+BW),R,i?THEME.gold:THEME.ink,17,'left'); });
    arrow(c,BX-18,R1+BH/2+6,BX-18,R2-BH/2-6,THEME.muted,null,3);
    label(c,r.m==='dir'?'× '+fmt(r.f):'÷ '+fmt(r.f),BX-18,(R1+R2)/2,THEME.force,15);
    label(c,r.m==='dir'?tx('c.per',{k:fmt(r.k)+U(un)}):tx('c.prod',{P:fmt(r.P)}),W/2,440,THEME.ink,18);
    if(id==='workers'){ const bricks=Math.round(12*ph); c.fillStyle='#b71c1c'; for(let i=0;i<bricks;i++){ c.fillRect(380+(i%6)*34+(Math.floor(i/6)%2)*17,505-Math.floor(i/6)*16,30,13); } }
    if(id==='recipe'){ c.fillStyle='#fff8e1'; c.beginPath(); c.ellipse(480,500,40+60*ph*Math.min(r.f,2)/2,14+8*ph,0,0,7); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=3; c.stroke(); } }
},
problems(p,r,ex){ const ua=exT(this,ex,'ua'), un=exT(this,ex,'un'); let cur;
  if(r.m==='tri') cur={from:true,q:tx('q1t',{n:fmt(p.n),a:fmt(p.a),b:fmt(p.b),c:fmt(p.c)}),steps:[tx('s.parts3',{a:fmt(p.a),b:fmt(p.b),c:fmt(p.c),t:fmt(r.tp)}),tx('c.part',{p:`${fmt(p.n)} ÷ ${fmt(r.tp)} = ${fmt(r.part)}`}),`${fmt(r.s1)}, ${fmt(r.s2)}, ${fmt(r.s3)}`],ans:`${fmt(r.s1)} : ${fmt(r.s2)} : ${fmt(r.s3)}`+U(un)};
  else if(r.m==='gr') cur={from:true,q:tx('q1g',{a:fmt(p.a),ua,n:fmt(p.n),un,b:fmt(p.b)}),steps:[tx('s.gr',{n:fmt(p.n),a:fmt(p.a),k:fmt(r.k)}),`y = ${fmt(r.k)}x`,`y = ${fmt(r.k)} × ${fmt(p.b)} = ${fmt(r.y)}`],ans:'y = '+fmt(r.k)+'x; '+fmt(r.y)+U(un)};
  else if(r.m==='share') cur={from:true,q:tx('q1s',{n:fmt(p.n),a:fmt(p.a),b:fmt(p.b)}),steps:[tx('s.parts',{a:fmt(p.a),b:fmt(p.b),t:fmt(r.tp)}),tx('c.part',{p:`${fmt(p.n)} ÷ ${fmt(r.tp)} = ${fmt(r.part)}`}),`${fmt(p.a)} × ${fmt(r.part)} = ${fmt(r.s1)},  ${fmt(p.b)} × ${fmt(r.part)} = ${fmt(r.s2)}`],ans:tx('a.share',{s1:fmt(r.s1)+U(un),s2:fmt(r.s2)+U(un)})};
  else { const q=tx('q1',{a:fmt(p.a),ua,n:fmt(p.n),un,b:fmt(p.b)}).replace(/\s+([.,?।])/g,'$1').replace(/\s{2,}/g,' ');
    cur=r.m==='dir'?{from:true,q,steps:[tx('s.dir',{n:fmt(p.n),a:fmt(p.a),k:fmt(r.k)}),`${fmt(p.b)} × ${fmt(r.k)} = ${fmt(r.y)}`],ans:fmt(r.y)+U(un)}
      :{from:true,q,steps:[tx('s.inv',{a:fmt(p.a),n:fmt(p.n),P:fmt(r.P)}),`${fmt(r.P)} ÷ ${fmt(p.b)} = ${fmt(r.y)}`],ans:fmt(r.y)+U(un)}; }
  const R=pick([[2,3],[3,5],[1,4],[4,5],[3,7],[5,3]]), t2=R[0]+R[1], T=t2*pick([20,25,40,50,100]), pt=T/t2;
  const q2={q:tx('q2',{T,a:R[0],b:R[1]}),steps:[tx('s.parts',{a:R[0],b:R[1],t:t2}),tx('c.part',{p:`${T} ÷ ${t2} = ${pt}`}),`${R[0]} × ${pt} = ${R[0]*pt},  ${R[1]} × ${pt} = ${R[1]*pt}`],ans:tx('a2',{x:R[0]*pt,y:R[1]*pt})};
  const p1=pick([2,4,5]), per=pick([50,60,75,80,100]), g=p1*per, p2=pick([3,6,8,12,15].filter(v=>v!==p1));
  const q3={q:tx('q3',{p1,g,p2}),steps:[tx('s.dir',{n:g,a:p1,k:per}),`${p2} × ${per} = ${p2*per}`],ans:tx('a3',{y:p2*per})};
  const w1=pick([4,6,8,12]), d1=pick([6,10,12,15]), P=w1*d1, cand=[3,4,5,6,8,10,12,15,20,24,30].filter(v=>v!==w1&&P%v===0), w2=pick(cand);
  const q4={q:tx('q4',{w1,d1,w2}),steps:[tx('s.inv',{a:w1,n:d1,P}),`${P} ÷ ${w2} = ${P/w2}`],ans:tx('a4',{d:P/w2})};
  const UC=pick([[1,2.54,'in','cm'],[1,1000,'L','mL'],[8,5,'km','mi'],[1,100,'m','cm'],[1,60,'h','min']]), kq=rint(2,12);
  const q5={q:tx('q5',{a:UC[0],ua:UC[2],b:UC[1],ub:UC[3],k:kq*UC[0]}),steps:[tx('s5',{k:fmt(UC[1]/UC[0])}),`${kq*UC[0]} × ${fmt(UC[1]/UC[0])} = ${fmt(kq*UC[1])}`],ans:fmt(kq*UC[1])+' '+UC[3]};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase();
  const r3=low.match(/(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/);
  if(r3){ setP('a',+r3[1]); setP('b',+r3[2]); setP('c',+r3[3]); setP('k',MODES[3]); const at=r3.index, L=at+r3[0].length; nums.forEach(n=>{ n.kind='used'; }); const rest=nums.filter(n=>n.at<at||n.at>=L); if(rest.length) setP('n',rest[0].v*(n=>n.f||1)(rest[0])); return; }
  if(ex.id==='water'||ex.id==='units'){ const vm=nums.find(n=>n.kind==='volume'), o=nums.filter(n=>n!==vm); nums.forEach(n=>{ n.kind='used'; });
    if(vm&&o.length>=2){ setP('a',o[0].v); setP('n',vm.v); setP('b',o[1].v); } else if(nums.length>=3){ setP('a',nums[0].v); setP('n',nums[1].v); setP('b',nums[2].v); } return; }
  nums.forEach(n=>{ if(!n.kind||n.kind==='speed'||n.kind==='mass') n.kind='used'; });
  const after=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const starts=(s,list)=>(list||[]).some(w=>s.startsWith(w));
  // a ratio written a : b
  const rm=low.match(/(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/);
  if(ex.id==='share'||rm){ if(rm){ setP('a',+rm[1],tx('und.ratio',{a:rm[1],b:rm[2]})); x.p.b=clamp(+rm[2],0.5,200); const at=low.indexOf(rm[0]), L=at+rm[0].length;
      const rest=nums.filter(n=>n.at<at||n.at>=L); if(rest.length) setP('n',rest[0].v); } return; }
  if(ex.id==='recipe'){ const m=nums.find(n=>n.u&&/^(g|grams?|kgs?|kilograms?)$/.test(n.u)); const o=nums.filter(n=>n!==m);
    if(m&&o.length>=2){ setP('a',o[0].v); setP('n',m.v*m.f*1000); setP('b',o[1].v); } else if(nums.length>=3){ setP('a',nums[0].v); setP('n',nums[1].v); setP('b',nums[2].v); } return; }
  // workers (days) and speed (hours): the number with a day/hour word after it is the known amount, the others are a then b
  const W=ex.id==='speed'?K.hour:K.day, m=nums.find(n=>starts(after(n),W)), o=nums.filter(n=>n!==m);
  if(m&&o.length>=2){ setP('a',o[0].v); setP('n',m.v); setP('b',o[1].v); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","share 500 between two children in the ratio 2:3","share",{"a":2,"b":3,"n":500,"k":"a : b"}],
  ["en","a recipe for 4 people needs 300 g of rice, how much for 10 people?","recipe",{"a":4,"b":10,"n":300,"k":"y ∝ x"}],
  ["en","6 workers build a wall in 10 days, how many days for 15 workers?","workers",{"a":6,"b":15,"n":10,"k":"y ∝ 1/x"}],
  ["en","a journey takes 3 hours at 60 km/h, how long at 90 km/h?","speed",{"a":60,"b":90,"n":3,"k":"y ∝ 1/x"}],
  ["es","receta para 4 personas con 300 g de arroz, ¿cuánto para 10 personas?","recipe",{"a":4,"b":10,"n":300}],
  ["es","reparte 700 en la razón 3:4","share",{"a":3,"b":4,"n":700}],
  ["hi","500 को 2:3 के अनुपात में बाँटो","share",{"a":2,"b":3,"n":500}],
  ["hi","60 किमी/घंटा की रफ़्तार से 3 घंटे लगते हैं, 90 किमी/घंटा की रफ़्तार से कितना समय?","speed",{"a":60,"b":90,"n":3}],
  ["te","6 కూలీలు ఒక గోడను 10 రోజుల్లో కడతారు, 15 కూలీలకు ఎన్ని రోజులు?","workers",{"a":6,"b":15,"n":10}],
  ["te","4 మందికి వంటకం: 300 g బియ్యం, 10 మందికి ఎంత?","recipe",{"a":4,"b":10,"n":300}],
  ["ta","4 பேருக்கான சமையல் குறிப்பில் 300 g அரிசி, 10 பேருக்கு எவ்வளவு?","recipe",{"a":4,"b":10,"n":300}],
  ["ta","60 கி.மீ/மணி வேகத்தில் 3 மணி நேரம் ஆகிறது, 90 கி.மீ/மணி வேகத்தில் எவ்வளவு நேரம்?","speed",{"a":60,"b":90,"n":3}],
  ["kn","6 ಕಾರ್ಮಿಕರು ಗೋಡೆಯನ್ನು 10 ದಿನಗಳಲ್ಲಿ ಕಟ್ಟುತ್ತಾರೆ, 15 ಕಾರ್ಮಿಕರಿಗೆ ಎಷ್ಟು ದಿನ?","workers",{"a":6,"b":15,"n":10}],
  ["kn","600 ಅನ್ನು 1:2 ಅನುಪಾತದಲ್ಲಿ ಹಂಚಿ","share",{"a":1,"b":2,"n":600}],
  ["en", "concrete mix cement : sand : gravel = 1 : 2 : 4, share 350 kg in three parts", "concrete", {"a": 1, "b": 2, "c": 4, "n": 350, "k": "a : b : c"}],
  ["en", "ratio table and graph y = kx: a tap fills 30 L in 2 minutes, how much in 7 minutes?", "water", {"a": 2, "n": 30, "b": 7}],
  ["en", "proportion: 8 km is 5 miles, how many miles is 20 km?", "units", {"a": 8, "n": 5, "b": 20}],
  ["es", "hormigón cemento : arena : grava = 1 : 2 : 4, reparte 350 kg en tres partes", "concrete", {"a": 1, "b": 2, "c": 4, "n": 350, "k": "a : b : c"}],
  ["es", "tabla de razones: un grifo llena 30 L en 2 minutos, ¿cuánto en 7 minutos?", "water", {"a": 2, "n": 30, "b": 7}],
  ["es", "proporción: 8 km son 5 millas, ¿cuántas millas son 20 km?", "units", {"a": 8, "n": 5, "b": 20}],
  ["hi", "कंक्रीट सीमेंट : रेत : गिट्टी = 1 : 2 : 4, 350 kg को तीन भाग में बाँटिए", "concrete", {"a": 1, "b": 2, "c": 4, "n": 350, "k": "a : b : c"}],
  ["hi", "अनुपात सारणी: नल 2 मिनट में 30 L भरता है, 7 मिनट में कितना?", "water", {"a": 2, "n": 30, "b": 7}],
  ["hi", "मात्रक बदलना: 8 km = 5 मील, 20 km को मील में बदलिए", "units", {"a": 8, "n": 5, "b": 20}],
  ["te", "కాంక్రీట్ సిమెంట్ : ఇసుక : కంకర = 1 : 2 : 4, 350 kg మూడు భాగాలుగా", "concrete", {"a": 1, "b": 2, "c": 4, "n": 350, "k": "a : b : c"}],
  ["te", "నిష్పత్తి పట్టిక: కుళాయి 2 నిమిషాల్లో 30 L నింపుతుంది, 7 నిమిషాల్లో ఎంత?", "water", {"a": 2, "n": 30, "b": 7}],
  ["te", "ప్రమాణాల మార్పు: 8 km = 5 మైళ్లు, 20 km ని మార్చండి", "units", {"a": 8, "n": 5, "b": 20}],
  ["ta", "கான்கிரீட் சிமெண்ட் : மணல் : சல்லி = 1 : 2 : 4, 350 kg மூன்று பங்காக", "concrete", {"a": 1, "b": 2, "c": 4, "n": 350, "k": "a : b : c"}],
  ["ta", "விகித அட்டவணை: குழாய் 2 நிமிடத்தில் 30 L நிரப்புகிறது, 7 நிமிடத்தில் எவ்வளவு?", "water", {"a": 2, "n": 30, "b": 7}],
  ["ta", "கிலோமீட்டரை மைலாக: 8 km = 5 மைல், 20 km எத்தனை மைல்?", "units", {"a": 8, "n": 5, "b": 20}],
  ["kn", "ಕಾಂಕ್ರೀಟ್ ಸಿಮೆಂಟ್ : ಮರಳು : ಜಲ್ಲಿ = 1 : 2 : 4, 350 kg ಮೂರು ಭಾಗ", "concrete", {"a": 1, "b": 2, "c": 4, "n": 350, "k": "a : b : c"}],
  ["kn", "ಅನುಪಾತ ಕೋಷ್ಟಕ: ನಲ್ಲಿ 2 ನಿಮಿಷದಲ್ಲಿ 30 L ತುಂಬುತ್ತದೆ, 7 ನಿಮಿಷದಲ್ಲಿ ಎಷ್ಟು?", "water", {"a": 2, "n": 30, "b": 7}],
  ["kn", "ಅನುಪಾತ: 8 km = 5 ಮೈಲಿ, 20 km ಎಷ್ಟು ಮೈಲಿ?", "units", {"a": 8, "n": 5, "b": 20}]
],
// every string, by language; keys are written without the "ratio." prefix
i18n:{
 en:{
  "name":"Ratio & Proportion",
  "fsub":"sharing: one part = total ÷ (a + b);  direct: y ÷ x stays the same;  inverse: x × y stays the same",
  "idea":"In direct proportion two quantities grow by the same factor; in inverse proportion one grows as the other shrinks.",
  "p.a":"first quantity a","p.b":"second quantity b","p.n":"known amount n","p.k":"type",
  "ex.share":"💰 Sharing money in a ratio","ex.recipe":"🍚 Scaling a recipe","ex.workers":"👷 Workers and days","ex.speed":"🚗 Speed and travel time",
  "share.ua":"parts","share.un":"","recipe.ua":"people","recipe.un":"g","workers.ua":"workers","workers.un":"days","speed.ua":"km/h","speed.un":"h",
  "m.share":"Sharing in a ratio","m.dir":"Direct proportion","m.inv":"Inverse proportion",
  "v.mode":"type","v.ratio":"ratio in simplest form","v.part":"one part","v.s1":"share for a","v.s2":"share for b","v.pair":"known pair","v.unit":"value for 1","v.prod":"a × n (stays the same)","v.ans":"answer for b",
  "t1.share":"Total parts = {a} + {b} = {tp}; one part = {n} ÷ {tp} = {p}.",
  "t2.share":"Shares: {a} × {p} = {s1} and {b} × {p} = {s2}; together they make {n} again.",
  "t3.share":"Ask: if the ratio were turned round to {b} : {a}, who gets more, and how much more?",
  "t1.dir":"Direct proportion: {b} is {f} times {a}, so the amount is also {f} times: {n} × {f} = {y}.",
  "t2.dir":"The ratio never changes: {n} ÷ {a} = {y} ÷ {b} = {k} for each one (the unitary method).",
  "t3.dir":"Ask: if a doubles, what happens to the amount? Does the graph of the amount against a pass through 0?",
  "t1.inv":"Inverse proportion: {b} is {f} times {a}, so the amount is divided by {f}: {n} ÷ {f} = {y}.",
  "t2.inv":"The product never changes: {a} × {n} = {b} × {y} = {P}.",
  "t3.inv":"Ask: if b doubles, what happens to the amount? Can it ever reach 0?",
  "t4.share":"Partners share a profit in the ratio of the money they put in; prize money is shared the same way.",
  "t4.recipe":"Cooks scale every ingredient by the same factor; the cooking time does not scale so simply.",
  "t4.workers":"Builders count worker-days: the same job needs the same workers × days, if everyone works at the same rate.",
  "t4.speed":"For the same distance, faster means less time: speed × time = distance stays fixed.",
  "c.total":"total","c.part":"1 part = {p}","c.per":"for each 1: {k}","c.prod":"a × n = b × y = {P}",
  "q1s":"On the board: share {n} in the ratio {a} : {b}.",
  "s.parts":"Total parts = {a} + {b} = {t}",
  "a.share":"{s1} and {s2}",
  "q1":"On the board: {a} {ua} ↔ {n} {un}. Find the value for {b} {ua}.",
  "s.dir":"Direct proportion: first find the value for 1: {n} ÷ {a} = {k}",
  "s.inv":"Inverse proportion: the product stays the same: {a} × {n} = {P}",
  "q2":"Share {T} between Asha and Ravi in the ratio {a} : {b}. How much does each get?",
  "a2":"Asha {x}, Ravi {y}",
  "q3":"A recipe for {p1} people needs {g} g of rice. How much rice is needed for {p2} people?",
  "a3":"{y} g of rice",
  "q4":"{w1} workers build a wall in {d1} days. How many days will {w2} workers take, working at the same rate?",
  "a4":"{d} days",
  "und.ratio":"ratio {a} : {b}",
  "p.c":"third part c (a : b : c)",
  "ex.concrete":"🧱 Concrete mix (three parts)",
  "ex.water":"🚰 Filling a tank (ratio table, y = kx)",
  "ex.units":"🛣️ Converting km to miles",
  "concrete.ua":"parts",
  "concrete.un":"kg",
  "water.ua":"minutes",
  "water.un":"L",
  "units.ua":"km",
  "units.un":"miles",
  "m.tri":"sharing in three parts",
  "m.gr":"proportional graph y = kx",
  "t1.tri":"Add the parts: {a} + {b} + {c} = {tp}. One part = {n} ÷ {tp} = {p}.",
  "t2.tri":"Shares: {a} × {p} = {s1}, {b} × {p} = {s2}, {c} × {p} = {s3}; together they make {n}.",
  "t3.tri":"Ask: if the total doubles, what happens to each share? (Each doubles; the ratio stays {a} : {b} : {c}.)",
  "t1.gr":"Every row of the ratio table has y ÷ x = {k}, so the points lie on the straight line y = {k}x through (0, 0).",
  "t2.gr":"The point (1, {k}) shows the unit rate: {k} for each 1. A point (x, y) on the line means x of the first quantity goes with y of the second.",
  "t3.gr":"Ask: why must a proportional graph pass through (0, 0)? (Zero of one quantity goes with zero of the other.)",
  "t4.concrete":"Builders mix concrete as cement : sand : gravel = 1 : 2 : 4; the same ratio works for a bucket or a truckload.",
  "t4.water":"A steady tap: the litres are proportional to the minutes, so the graph is a straight line from the origin.",
  "t4.units":"Unit conversion is a proportion: 8 km = 5 miles, so multiply kilometres by 5/8 to get miles.",
  "v.s3":"third share",
  "v.eq":"equation",
  "v.pt":"unit-rate point",
  "q1t":"On the board: share {n} in the ratio {a} : {b} : {c}.",
  "s.parts3":"total parts = {a} + {b} + {c} = {t}",
  "q1g":"On the board: {a} {ua} go with {n} {un}. Write y = kx and find y for {b} {ua}.",
  "s.gr":"k = {n} ÷ {a} = {k}",
  "q5":"{a} {ua} = {b} {ub}. Convert {k} {ua}.",
  "s5":"multiply by {k} for each 1",
  "c.table":"ratio table"
 },
 es:{
  "name":"Razones y proporciones",
  "fsub":"reparto: una parte = total ÷ (a + b);  directa: y ÷ x no cambia;  inversa: x × y no cambia",
  "idea":"En la proporción directa dos cantidades crecen por el mismo factor; en la inversa una crece cuando la otra disminuye.",
  "p.a":"primera cantidad a","p.b":"segunda cantidad b","p.n":"cantidad conocida n","p.k":"tipo",
  "ex.share":"💰 Repartir dinero en una razón","ex.recipe":"🍚 Ajustar una receta","ex.workers":"👷 Obreros y días","ex.speed":"🚗 Velocidad y tiempo de viaje",
  "share.ua":"partes","share.un":"","recipe.ua":"personas","recipe.un":"g","workers.ua":"obreros","workers.un":"días","speed.ua":"km/h","speed.un":"h",
  "m.share":"Reparto proporcional","m.dir":"Proporción directa","m.inv":"Proporción inversa",
  "v.mode":"tipo","v.ratio":"razón simplificada","v.part":"una parte","v.s1":"parte de a","v.s2":"parte de b","v.pair":"par conocido","v.unit":"valor para 1","v.prod":"a × n (no cambia)","v.ans":"respuesta para b",
  "t1.share":"Partes en total = {a} + {b} = {tp}; una parte = {n} ÷ {tp} = {p}.",
  "t2.share":"Repartos: {a} × {p} = {s1} y {b} × {p} = {s2}; juntos vuelven a sumar {n}.",
  "t3.share":"Pregunta: si la razón fuera al revés, {b} : {a}, ¿quién recibe más y cuánto más?",
  "t1.dir":"Proporción directa: {b} es {f} veces {a}, así que la cantidad también es {f} veces: {n} × {f} = {y}.",
  "t2.dir":"La razón no cambia: {n} ÷ {a} = {y} ÷ {b} = {k} por cada uno (reducción a la unidad).",
  "t3.dir":"Pregunta: si a se duplica, ¿qué pasa con la cantidad? ¿La gráfica de la cantidad frente a a pasa por 0?",
  "t1.inv":"Proporción inversa: {b} es {f} veces {a}, así que la cantidad se divide entre {f}: {n} ÷ {f} = {y}.",
  "t2.inv":"El producto no cambia: {a} × {n} = {b} × {y} = {P}.",
  "t3.inv":"Pregunta: si b se duplica, ¿qué pasa con la cantidad? ¿Puede llegar a 0?",
  "t4.share":"Los socios reparten la ganancia en la razón del dinero que aportó cada uno; los premios se reparten igual.",
  "t4.recipe":"Los cocineros multiplican todos los ingredientes por el mismo factor; el tiempo de cocción no cambia tan sencillo.",
  "t4.workers":"En obra se cuentan jornadas: el mismo trabajo necesita el mismo producto obreros × días, si todos rinden igual.",
  "t4.speed":"Para la misma distancia, más rápido es menos tiempo: velocidad × tiempo = distancia no cambia.",
  "c.total":"total","c.part":"1 parte = {p}","c.per":"por cada 1: {k}","c.prod":"a × n = b × y = {P}",
  "q1s":"En la pizarra: reparte {n} en la razón {a} : {b}.",
  "s.parts":"Partes en total = {a} + {b} = {t}",
  "a.share":"{s1} y {s2}",
  "q1":"En la pizarra: {a} {ua} ↔ {n} {un}. Halla el valor para {b} {ua}.",
  "s.dir":"Proporción directa: primero el valor para 1: {n} ÷ {a} = {k}",
  "s.inv":"Proporción inversa: el producto no cambia: {a} × {n} = {P}",
  "q2":"Reparte {T} entre Ana y Raúl en la razón {a} : {b}. ¿Cuánto recibe cada uno?",
  "a2":"Ana {x}, Raúl {y}",
  "q3":"Una receta para {p1} personas lleva {g} g de arroz. ¿Cuánto arroz hace falta para {p2} personas?",
  "a3":"{y} g de arroz",
  "q4":"{w1} obreros levantan un muro en {d1} días. ¿Cuántos días tardarán {w2} obreros al mismo ritmo?",
  "a4":"{d} días",
  "und.ratio":"razón {a} : {b}",
  "p.c":"tercera parte c (a : b : c)",
  "ex.concrete":"🧱 Mezcla de hormigón (tres partes)",
  "ex.water":"🚰 Llenar un depósito (tabla, y = kx)",
  "ex.units":"🛣️ Pasar de km a millas",
  "concrete.ua":"partes",
  "concrete.un":"kg",
  "water.ua":"minutos",
  "water.un":"L",
  "units.ua":"km",
  "units.un":"millas",
  "m.tri":"reparto en tres partes",
  "m.gr":"gráfica proporcional y = kx",
  "t1.tri":"Suma las partes: {a} + {b} + {c} = {tp}. Una parte = {n} ÷ {tp} = {p}.",
  "t2.tri":"Partes: {a} × {p} = {s1}, {b} × {p} = {s2}, {c} × {p} = {s3}; juntas suman {n}.",
  "t3.tri":"Pregunta: si el total se duplica, ¿qué pasa con cada parte? (Cada una se duplica; la razón sigue siendo {a} : {b} : {c}.)",
  "t1.gr":"En cada fila de la tabla y ÷ x = {k}, así que los puntos están en la recta y = {k}x que pasa por (0, 0).",
  "t2.gr":"El punto (1, {k}) muestra la tasa unitaria: {k} por cada 1. Un punto (x, y) de la recta significa que x de una cantidad va con y de la otra.",
  "t3.gr":"Pregunta: ¿por qué una gráfica proporcional pasa por (0, 0)? (Cero de una cantidad va con cero de la otra.)",
  "t4.concrete":"Los albañiles mezclan el hormigón como cemento : arena : grava = 1 : 2 : 4; la misma razón vale para un cubo o un camión.",
  "t4.water":"Un grifo constante: los litros son proporcionales a los minutos, así que la gráfica es una recta desde el origen.",
  "t4.units":"Convertir unidades es una proporción: 8 km = 5 millas, así que se multiplican los km por 5/8.",
  "v.s3":"tercera parte",
  "v.eq":"ecuación",
  "v.pt":"punto de tasa unitaria",
  "q1t":"En la pizarra: reparte {n} en la razón {a} : {b} : {c}.",
  "s.parts3":"partes en total = {a} + {b} + {c} = {t}",
  "q1g":"En la pizarra: {a} {ua} van con {n} {un}. Escribe y = kx y halla y para {b} {ua}.",
  "s.gr":"k = {n} ÷ {a} = {k}",
  "q5":"{a} {ua} = {b} {ub}. Convierte {k} {ua}.",
  "s5":"multiplica por {k} por cada 1",
  "c.table":"tabla de razones"
 },
 hi:{
  "name":"अनुपात और समानुपात",
  "fsub":"बँटवारा: एक भाग = कुल ÷ (a + b);  सीधा समानुपात: y ÷ x स्थिर;  प्रतिलोम समानुपात: x × y स्थिर",
  "idea":"सीधे समानुपात में दोनों राशियाँ एक ही गुणक से बढ़ती हैं; प्रतिलोम समानुपात में एक बढ़ती है तो दूसरी घटती है।",
  "p.a":"पहली राशि a","p.b":"दूसरी राशि b","p.n":"ज्ञात मात्रा n","p.k":"प्रकार",
  "ex.share":"💰 अनुपात में धन बाँटना","ex.recipe":"🍚 व्यंजन की मात्रा बदलना","ex.workers":"👷 मज़दूर और दिन","ex.speed":"🚗 चाल और यात्रा का समय",
  "share.ua":"भाग","share.un":"","recipe.ua":"लोग","recipe.un":"g","workers.ua":"मज़दूर","workers.un":"दिन","speed.ua":"km/h","speed.un":"घंटे",
  "m.share":"अनुपात में बँटवारा","m.dir":"सीधा समानुपात","m.inv":"प्रतिलोम समानुपात",
  "v.mode":"प्रकार","v.ratio":"सरलतम रूप में अनुपात","v.part":"एक भाग","v.s1":"a का हिस्सा","v.s2":"b का हिस्सा","v.pair":"ज्ञात युग्म","v.unit":"1 के लिए मान","v.prod":"a × n (स्थिर)","v.ans":"b के लिए उत्तर",
  "t1.share":"कुल भाग = {a} + {b} = {tp}; एक भाग = {n} ÷ {tp} = {p}।",
  "t2.share":"हिस्से: {a} × {p} = {s1} और {b} × {p} = {s2}; दोनों मिलकर फिर {n} बनते हैं।",
  "t3.share":"पूछिए: अगर अनुपात उलटकर {b} : {a} हो जाए, तो किसे ज़्यादा मिलेगा, और कितना ज़्यादा?",
  "t1.dir":"सीधा समानुपात: {b}, {a} का {f} गुना है, इसलिए मात्रा भी {f} गुनी होगी: {n} × {f} = {y}।",
  "t2.dir":"अनुपात नहीं बदलता: {n} ÷ {a} = {y} ÷ {b} = {k} हर एक के लिए (ऐकिक नियम)।",
  "t3.dir":"पूछिए: a दोगुना हो जाए तो मात्रा का क्या होगा? क्या a के सापेक्ष मात्रा का ग्राफ़ 0 से होकर जाता है?",
  "t1.inv":"प्रतिलोम समानुपात: {b}, {a} का {f} गुना है, इसलिए मात्रा {f} से भाग हो जाती है: {n} ÷ {f} = {y}।",
  "t2.inv":"गुणनफल नहीं बदलता: {a} × {n} = {b} × {y} = {P}।",
  "t3.inv":"पूछिए: b दोगुना हो जाए तो मात्रा का क्या होगा? क्या यह कभी 0 हो सकती है?",
  "t4.share":"साझेदार लाभ को लगाई गई पूँजी के अनुपात में बाँटते हैं; इनाम की राशि भी ऐसे ही बँटती है।",
  "t4.recipe":"रसोइए हर सामग्री को एक ही गुणक से बढ़ाते हैं; पकाने का समय इतनी आसानी से नहीं बदलता।",
  "t4.workers":"निर्माण में मज़दूर × दिन गिने जाते हैं: एक ही काम के लिए यह गुणनफल समान रहता है, अगर सब एक ही दर से काम करें।",
  "t4.speed":"समान दूरी के लिए तेज़ चाल का अर्थ है कम समय: चाल × समय = दूरी स्थिर रहती है।",
  "c.total":"कुल","c.part":"1 भाग = {p}","c.per":"हर 1 के लिए: {k}","c.prod":"a × n = b × y = {P}",
  "q1s":"बोर्ड पर: {n} को {a} : {b} के अनुपात में बाँटिए।",
  "s.parts":"कुल भाग = {a} + {b} = {t}",
  "a.share":"{s1} और {s2}",
  "q1":"बोर्ड पर: {a} {ua} ↔ {n} {un}। {b} {ua} के लिए मान ज्ञात कीजिए।",
  "s.dir":"सीधा समानुपात: पहले 1 के लिए मान: {n} ÷ {a} = {k}",
  "s.inv":"प्रतिलोम समानुपात: गुणनफल स्थिर है: {a} × {n} = {P}",
  "q2":"{T} को आशा और रवि में {a} : {b} के अनुपात में बाँटिए। हर एक को कितना मिलेगा?",
  "a2":"आशा {x}, रवि {y}",
  "q3":"{p1} लोगों के व्यंजन में {g} g चावल लगते हैं। {p2} लोगों के लिए कितना चावल चाहिए?",
  "a3":"{y} g चावल",
  "q4":"{w1} मज़दूर एक दीवार {d1} दिनों में बनाते हैं। उसी दर से {w2} मज़दूर कितने दिन लेंगे?",
  "a4":"{d} दिन",
  "und.ratio":"अनुपात {a} : {b}",
  "p.c":"तीसरा भाग c (a : b : c)",
  "ex.concrete":"🧱 कंक्रीट मिश्रण (तीन भाग)",
  "ex.water":"🚰 टंकी भरना (अनुपात सारणी, y = kx)",
  "ex.units":"🛣️ किलोमीटर से मील",
  "concrete.ua":"भाग",
  "concrete.un":"kg",
  "water.ua":"मिनट",
  "water.un":"L",
  "units.ua":"km",
  "units.un":"मील",
  "m.tri":"तीन भागों में बाँटना",
  "m.gr":"समानुपाती ग्राफ़ y = kx",
  "t1.tri":"भाग जोड़िए: {a} + {b} + {c} = {tp}। एक भाग = {n} ÷ {tp} = {p}।",
  "t2.tri":"हिस्से: {a} × {p} = {s1}, {b} × {p} = {s2}, {c} × {p} = {s3}; मिलकर {n}।",
  "t3.tri":"पूछिए: कुल दोगुना हो तो हर हिस्से का क्या होगा? (हर हिस्सा दोगुना; अनुपात {a} : {b} : {c} ही रहता है।)",
  "t1.gr":"सारणी की हर पंक्ति में y ÷ x = {k}, इसलिए बिंदु (0, 0) से जाने वाली सीधी रेखा y = {k}x पर हैं।",
  "t2.gr":"बिंदु (1, {k}) इकाई दर दिखाता है: हर 1 के लिए {k}। रेखा का बिंदु (x, y) बताता है कि पहली राशि के x के साथ दूसरी के y।",
  "t3.gr":"पूछिए: समानुपाती ग्राफ़ (0, 0) से क्यों गुज़रता है? (एक राशि शून्य हो तो दूसरी भी शून्य।)",
  "t4.concrete":"मिस्त्री कंक्रीट सीमेंट : रेत : गिट्टी = 1 : 2 : 4 में मिलाते हैं; वही अनुपात बाल्टी या ट्रक दोनों पर चलता है।",
  "t4.water":"एक समान नल: लीटर मिनटों के समानुपाती हैं, इसलिए ग्राफ़ मूल बिंदु से सीधी रेखा है।",
  "t4.units":"मात्रक बदलना एक समानुपात है: 8 km = 5 मील, इसलिए किलोमीटर को 5/8 से गुणा करके मील मिलते हैं।",
  "v.s3":"तीसरा हिस्सा",
  "v.eq":"समीकरण",
  "v.pt":"इकाई दर बिंदु",
  "q1t":"बोर्ड पर: {n} को {a} : {b} : {c} के अनुपात में बाँटिए।",
  "s.parts3":"कुल भाग = {a} + {b} + {c} = {t}",
  "q1g":"बोर्ड पर: {a} {ua} के साथ {n} {un}। y = kx लिखिए और {b} {ua} के लिए y निकालिए।",
  "s.gr":"k = {n} ÷ {a} = {k}",
  "q5":"{a} {ua} = {b} {ub}। {k} {ua} को बदलिए।",
  "s5":"हर 1 के लिए {k} से गुणा",
  "c.table":"अनुपात सारणी"
 },
 te:{
  "name":"నిష్పత్తి, అనుపాతం",
  "fsub":"పంపకం: ఒక భాగం = మొత్తం ÷ (a + b);  అనులోమానుపాతం: y ÷ x స్థిరం;  విలోమానుపాతం: x × y స్థిరం",
  "idea":"అనులోమానుపాతంలో రెండు రాశులు ఒకే గుణకంతో పెరుగుతాయి; విలోమానుపాతంలో ఒకటి పెరిగితే మరొకటి తగ్గుతుంది.",
  "p.a":"మొదటి రాశి a","p.b":"రెండో రాశి b","p.n":"తెలిసిన మొత్తం n","p.k":"రకం",
  "ex.share":"💰 డబ్బును నిష్పత్తిలో పంచడం","ex.recipe":"🍚 వంటకం పరిమాణం మార్చడం","ex.workers":"👷 కూలీలు, రోజులు","ex.speed":"🚗 వేగం, ప్రయాణ కాలం",
  "share.ua":"భాగాలు","share.un":"","recipe.ua":"మంది","recipe.un":"g","workers.ua":"కూలీలు","workers.un":"రోజులు","speed.ua":"km/h","speed.un":"గంటలు",
  "m.share":"నిష్పత్తిలో పంపకం","m.dir":"అనులోమానుపాతం","m.inv":"విలోమానుపాతం",
  "v.mode":"రకం","v.ratio":"కనిష్ఠ రూపంలో నిష్పత్తి","v.part":"ఒక భాగం","v.s1":"a వాటా","v.s2":"b వాటా","v.pair":"తెలిసిన జత","v.unit":"1 కి విలువ","v.prod":"a × n (స్థిరం)","v.ans":"b కి సమాధానం",
  "t1.share":"మొత్తం భాగాలు = {a} + {b} = {tp}; ఒక భాగం = {n} ÷ {tp} = {p}.",
  "t2.share":"వాటాలు: {a} × {p} = {s1}, {b} × {p} = {s2}; రెండూ కలిపితే మళ్లీ {n}.",
  "t3.share":"అడగండి: నిష్పత్తి తిరగబడి {b} : {a} అయితే ఎవరికి ఎక్కువ వస్తుంది, ఎంత ఎక్కువ?",
  "t1.dir":"అనులోమానుపాతం: {b} అనేది {a} కి {f} రెట్లు, కాబట్టి మొత్తం కూడా {f} రెట్లు: {n} × {f} = {y}.",
  "t2.dir":"నిష్పత్తి మారదు: {n} ÷ {a} = {y} ÷ {b} = ఒక్కోదానికి {k} (ఏకవస్తు పద్ధతి).",
  "t3.dir":"అడగండి: a రెట్టింపైతే మొత్తం ఏమవుతుంది? a కి మొత్తానికి గ్రాఫ్ 0 గుండా వెళ్తుందా?",
  "t1.inv":"విలోమానుపాతం: {b} అనేది {a} కి {f} రెట్లు, కాబట్టి మొత్తం {f} తో భాగించబడుతుంది: {n} ÷ {f} = {y}.",
  "t2.inv":"లబ్ధం మారదు: {a} × {n} = {b} × {y} = {P}.",
  "t3.inv":"అడగండి: b రెట్టింపైతే మొత్తం ఏమవుతుంది? అది ఎప్పుడైనా 0 అవుతుందా?",
  "t4.share":"భాగస్వాములు పెట్టిన పెట్టుబడి నిష్పత్తిలో లాభం పంచుకుంటారు; బహుమతి డబ్బు కూడా ఇలాగే పంచుతారు.",
  "t4.recipe":"వంటవాళ్లు ప్రతి పదార్థాన్నీ ఒకే గుణకంతో పెంచుతారు; వండే సమయం మాత్రం అంత సులభంగా మారదు.",
  "t4.workers":"నిర్మాణంలో కూలీలు × రోజులు లెక్కిస్తారు: అందరూ ఒకే వేగంతో పనిచేస్తే ఒకే పనికి ఈ లబ్ధం స్థిరం.",
  "t4.speed":"అదే దూరానికి ఎక్కువ వేగం అంటే తక్కువ కాలం: వేగం × కాలం = దూరం స్థిరం.",
  "c.total":"మొత్తం","c.part":"1 భాగం = {p}","c.per":"ఒక్కోదానికి: {k}","c.prod":"a × n = b × y = {P}",
  "q1s":"బోర్డుపై: {n} ను {a} : {b} నిష్పత్తిలో పంచండి.",
  "s.parts":"మొత్తం భాగాలు = {a} + {b} = {t}",
  "a.share":"{s1}, {s2}",
  "q1":"బోర్డుపై: {a} {ua} ↔ {n} {un}. {b} {ua} కి విలువ కనుగొనండి.",
  "s.dir":"అనులోమానుపాతం: ముందు 1 కి విలువ: {n} ÷ {a} = {k}",
  "s.inv":"విలోమానుపాతం: లబ్ధం స్థిరం: {a} × {n} = {P}",
  "q2":"{T} ను ఆశా, రవిల మధ్య {a} : {b} నిష్పత్తిలో పంచండి. ఒక్కొక్కరికి ఎంత వస్తుంది?",
  "a2":"ఆశా {x}, రవి {y}",
  "q3":"{p1} మందికి వంటకానికి {g} g బియ్యం కావాలి. {p2} మందికి ఎంత బియ్యం కావాలి?",
  "a3":"{y} g బియ్యం",
  "q4":"{w1} మంది కూలీలు ఒక గోడను {d1} రోజుల్లో కడతారు. అదే వేగంతో {w2} మంది కూలీలకు ఎన్ని రోజులు పడుతుంది?",
  "a4":"{d} రోజులు",
  "und.ratio":"నిష్పత్తి {a} : {b}",
  "p.c":"మూడో భాగం c (a : b : c)",
  "ex.concrete":"🧱 కాంక్రీట్ మిశ్రమం (మూడు భాగాలు)",
  "ex.water":"🚰 ట్యాంకు నింపడం (నిష్పత్తి పట్టిక, y = kx)",
  "ex.units":"🛣️ కిలోమీటర్ల నుంచి మైళ్లు",
  "concrete.ua":"భాగాలు",
  "concrete.un":"kg",
  "water.ua":"నిమిషాలు",
  "water.un":"L",
  "units.ua":"km",
  "units.un":"మైళ్లు",
  "m.tri":"మూడు భాగాలుగా పంపకం",
  "m.gr":"అనుపాత గ్రాఫ్ y = kx",
  "t1.tri":"భాగాలు కూడండి: {a} + {b} + {c} = {tp}. ఒక భాగం = {n} ÷ {tp} = {p}.",
  "t2.tri":"వాటాలు: {a} × {p} = {s1}, {b} × {p} = {s2}, {c} × {p} = {s3}; కలిపి {n}.",
  "t3.tri":"అడగండి: మొత్తం రెట్టింపైతే ప్రతి వాటా ఏమవుతుంది? (ప్రతిదీ రెట్టింపు; నిష్పత్తి {a} : {b} : {c} గానే ఉంటుంది.)",
  "t1.gr":"పట్టికలోని ప్రతి వరుసలో y ÷ x = {k}, కాబట్టి బిందువులు (0, 0) గుండా పోయే సరళరేఖ y = {k}x పై ఉంటాయి.",
  "t2.gr":"బిందువు (1, {k}) ఏకాంక రేటు చూపిస్తుంది: ప్రతి 1 కి {k}. రేఖపై బిందువు (x, y) అంటే మొదటి రాశి x కి రెండో రాశి y.",
  "t3.gr":"అడగండి: అనుపాత గ్రాఫ్ (0, 0) గుండా ఎందుకు పోతుంది? (ఒక రాశి సున్నా అయితే మరొకటీ సున్నా.)",
  "t4.concrete":"మేస్త్రీలు కాంక్రీట్‌ను సిమెంట్ : ఇసుక : కంకర = 1 : 2 : 4 లో కలుపుతారు; అదే నిష్పత్తి బకెట్‌కైనా లారీకైనా.",
  "t4.water":"స్థిరంగా పడే కుళాయి: లీటర్లు నిమిషాలకు అనుపాతం, కాబట్టి గ్రాఫ్ మూలబిందువు నుంచి సరళరేఖ.",
  "t4.units":"ప్రమాణాల మార్పు ఒక అనుపాతం: 8 km = 5 మైళ్లు, కాబట్టి కిలోమీటర్లను 5/8 తో గుణిస్తే మైళ్లు.",
  "v.s3":"మూడో వాటా",
  "v.eq":"సమీకరణం",
  "v.pt":"ఏకాంక రేటు బిందువు",
  "q1t":"బోర్డుపై: {n} ని {a} : {b} : {c} నిష్పత్తిలో పంచండి.",
  "s.parts3":"మొత్తం భాగాలు = {a} + {b} + {c} = {t}",
  "q1g":"బోర్డుపై: {a} {ua} కి {n} {un}. y = kx రాసి {b} {ua} కి y కనుగొనండి.",
  "s.gr":"k = {n} ÷ {a} = {k}",
  "q5":"{a} {ua} = {b} {ub}. {k} {ua} ని మార్చండి.",
  "s5":"ప్రతి 1 కి {k} తో గుణించండి",
  "c.table":"నిష్పత్తి పట్టిక"
 },
 ta:{
  "name":"விகிதம் மற்றும் விகிதசமம்",
  "fsub":"பங்கீடு: ஒரு பங்கு = மொத்தம் ÷ (a + b);  நேர் விகிதம்: y ÷ x மாறாது;  எதிர் விகிதம்: x × y மாறாது",
  "idea":"நேர் விகிதத்தில் இரண்டு அளவுகளும் ஒரே காரணியால் பெருகும்; எதிர் விகிதத்தில் ஒன்று பெருகும்போது மற்றொன்று குறையும்.",
  "p.a":"முதல் அளவு a","p.b":"இரண்டாம் அளவு b","p.n":"தெரிந்த அளவு n","p.k":"வகை",
  "ex.share":"💰 பணத்தை விகிதத்தில் பங்கிடுதல்","ex.recipe":"🍚 சமையல் அளவை மாற்றுதல்","ex.workers":"👷 தொழிலாளர்களும் நாட்களும்","ex.speed":"🚗 வேகமும் பயண நேரமும்",
  "share.ua":"பங்குகள்","share.un":"","recipe.ua":"பேர்","recipe.un":"g","workers.ua":"தொழிலாளர்கள்","workers.un":"நாட்கள்","speed.ua":"km/h","speed.un":"மணி",
  "m.share":"விகிதத்தில் பங்கீடு","m.dir":"நேர் விகிதம்","m.inv":"எதிர் விகிதம்",
  "v.mode":"வகை","v.ratio":"எளிய வடிவில் விகிதம்","v.part":"ஒரு பங்கு","v.s1":"a இன் பங்கு","v.s2":"b இன் பங்கு","v.pair":"தெரிந்த சோடி","v.unit":"1 க்கான மதிப்பு","v.prod":"a × n (மாறாது)","v.ans":"b க்கான விடை",
  "t1.share":"மொத்தப் பங்குகள் = {a} + {b} = {tp}; ஒரு பங்கு = {n} ÷ {tp} = {p}.",
  "t2.share":"பங்குகள்: {a} × {p} = {s1}, {b} × {p} = {s2}; இரண்டும் சேர்ந்து மீண்டும் {n}.",
  "t3.share":"கேளுங்கள்: விகிதம் மாறி {b} : {a} ஆனால் யாருக்கு அதிகம் கிடைக்கும், எவ்வளவு அதிகம்?",
  "t1.dir":"நேர் விகிதம்: {b} என்பது {a} இன் {f} மடங்கு, எனவே அளவும் {f} மடங்கு: {n} × {f} = {y}.",
  "t2.dir":"விகிதம் மாறாது: {n} ÷ {a} = {y} ÷ {b} = ஒவ்வொன்றுக்கும் {k} (ஓரலகு முறை).",
  "t3.dir":"கேளுங்கள்: a இரு மடங்கானால் அளவு என்ன ஆகும்? a க்கு எதிரான அளவின் வரைபடம் 0 வழியாகச் செல்கிறதா?",
  "t1.inv":"எதிர் விகிதம்: {b} என்பது {a} இன் {f} மடங்கு, எனவே அளவு {f} ஆல் வகுபடும்: {n} ÷ {f} = {y}.",
  "t2.inv":"பெருக்கற்பலன் மாறாது: {a} × {n} = {b} × {y} = {P}.",
  "t3.inv":"கேளுங்கள்: b இரு மடங்கானால் அளவு என்ன ஆகும்? அது எப்போதாவது 0 ஆகுமா?",
  "t4.share":"கூட்டாளிகள் போட்ட முதலீட்டின் விகிதத்தில் இலாபத்தைப் பங்கிடுவர்; பரிசுத் தொகையும் இப்படியே பங்கிடப்படும்.",
  "t4.recipe":"சமையலர்கள் ஒவ்வொரு பொருளையும் ஒரே காரணியால் பெருக்குவர்; சமைக்கும் நேரம் அவ்வளவு எளிதாக மாறாது.",
  "t4.workers":"கட்டுமானத்தில் தொழிலாளர் × நாட்கள் கணக்கிடப்படும்: அனைவரும் ஒரே வேகத்தில் வேலை செய்தால் ஒரே வேலைக்கு இந்தப் பெருக்கற்பலன் மாறாது.",
  "t4.speed":"அதே தொலைவுக்கு அதிக வேகம் என்றால் குறைந்த நேரம்: வேகம் × நேரம் = தொலைவு மாறாது.",
  "c.total":"மொத்தம்","c.part":"1 பங்கு = {p}","c.per":"ஒவ்வொன்றுக்கும்: {k}","c.prod":"a × n = b × y = {P}",
  "q1s":"பலகையில்: {n} ஐ {a} : {b} என்ற விகிதத்தில் பங்கிடுக.",
  "s.parts":"மொத்தப் பங்குகள் = {a} + {b} = {t}",
  "a.share":"{s1}, {s2}",
  "q1":"பலகையில்: {a} {ua} ↔ {n} {un}. {b} {ua} க்கான மதிப்பைக் காண்க.",
  "s.dir":"நேர் விகிதம்: முதலில் 1 க்கான மதிப்பு: {n} ÷ {a} = {k}",
  "s.inv":"எதிர் விகிதம்: பெருக்கற்பலன் மாறாது: {a} × {n} = {P}",
  "q2":"{T} ஐ ஆஷா, ரவி இருவருக்கும் {a} : {b} என்ற விகிதத்தில் பங்கிடுக. ஒவ்வொருவருக்கும் எவ்வளவு?",
  "a2":"ஆஷா {x}, ரவி {y}",
  "q3":"{p1} பேருக்கான சமையலுக்கு {g} g அரிசி தேவை. {p2} பேருக்கு எவ்வளவு அரிசி தேவை?",
  "a3":"{y} g அரிசி",
  "q4":"{w1} தொழிலாளர்கள் ஒரு சுவரை {d1} நாட்களில் கட்டுகின்றனர். அதே வேகத்தில் {w2} தொழிலாளர்களுக்கு எத்தனை நாட்கள் ஆகும்?",
  "a4":"{d} நாட்கள்",
  "und.ratio":"விகிதம் {a} : {b}",
  "p.c":"மூன்றாம் பங்கு c (a : b : c)",
  "ex.concrete":"🧱 கான்கிரீட் கலவை (மூன்று பங்கு)",
  "ex.water":"🚰 தொட்டியை நிரப்புதல் (விகித அட்டவணை, y = kx)",
  "ex.units":"🛣️ கிலோமீட்டரை மைலாக",
  "concrete.ua":"பங்குகள்",
  "concrete.un":"kg",
  "water.ua":"நிமிடங்கள்",
  "water.un":"L",
  "units.ua":"km",
  "units.un":"மைல்",
  "m.tri":"மூன்று பங்காகப் பிரித்தல்",
  "m.gr":"விகிதசம வரைபடம் y = kx",
  "t1.tri":"பங்குகளைக் கூட்டுக: {a} + {b} + {c} = {tp}. ஒரு பங்கு = {n} ÷ {tp} = {p}.",
  "t2.tri":"பங்குகள்: {a} × {p} = {s1}, {b} × {p} = {s2}, {c} × {p} = {s3}; சேர்ந்து {n}.",
  "t3.tri":"கேளுங்கள்: மொத்தம் இருமடங்கானால் ஒவ்வொரு பங்கும் என்ன ஆகும்? (ஒவ்வொன்றும் இருமடங்கு; விகிதம் {a} : {b} : {c} ஆகவே இருக்கும்.)",
  "t1.gr":"அட்டவணையின் ஒவ்வொரு வரிசையிலும் y ÷ x = {k}; எனவே புள்ளிகள் (0, 0) வழியே செல்லும் நேர்கோடு y = {k}x மீது உள்ளன.",
  "t2.gr":"புள்ளி (1, {k}) அலகு வீதத்தைக் காட்டுகிறது: ஒவ்வொரு 1-க்கும் {k}. கோட்டின் புள்ளி (x, y) என்பது முதல் அளவின் x உடன் இரண்டாவதின் y.",
  "t3.gr":"கேளுங்கள்: விகிதசம வரைபடம் ஏன் (0, 0) வழியே செல்கிறது? (ஓர் அளவு பூஜ்ஜியமானால் மற்றதும் பூஜ்ஜியம்.)",
  "t4.concrete":"கட்டடத் தொழிலாளர்கள் கான்கிரீட்டை சிமெண்ட் : மணல் : சல்லி = 1 : 2 : 4 இல் கலக்கின்றனர்; அதே விகிதம் வாளிக்கும் லாரிக்கும் பொருந்தும்.",
  "t4.water":"சீராக ஓடும் குழாய்: லிட்டர்கள் நிமிடங்களுக்கு விகிதசமம்; எனவே வரைபடம் ஆதியிலிருந்து நேர்கோடு.",
  "t4.units":"அலகு மாற்றம் ஒரு விகிதசமம்: 8 km = 5 மைல்; எனவே கிலோமீட்டரை 5/8 ஆல் பெருக்கினால் மைல்.",
  "v.s3":"மூன்றாம் பங்கு",
  "v.eq":"சமன்பாடு",
  "v.pt":"அலகு வீதப் புள்ளி",
  "q1t":"பலகையில்: {n} ஐ {a} : {b} : {c} விகிதத்தில் பிரிக்கவும்.",
  "s.parts3":"மொத்தப் பங்குகள் = {a} + {b} + {c} = {t}",
  "q1g":"பலகையில்: {a} {ua} உடன் {n} {un}. y = kx எழுதி {b} {ua} க்கு y காண்க.",
  "s.gr":"k = {n} ÷ {a} = {k}",
  "q5":"{a} {ua} = {b} {ub}. {k} {ua} ஐ மாற்றுக.",
  "s5":"ஒவ்வொரு 1-க்கும் {k} ஆல் பெருக்கு",
  "c.table":"விகித அட்டவணை"
 },
 kn:{
  "name":"ಅನುಪಾತ ಮತ್ತು ಸಮಾನುಪಾತ",
  "fsub":"ಹಂಚಿಕೆ: ಒಂದು ಭಾಗ = ಒಟ್ಟು ÷ (a + b);  ನೇರ ಸಮಾನುಪಾತ: y ÷ x ಸ್ಥಿರ;  ವಿಲೋಮ ಸಮಾನುಪಾತ: x × y ಸ್ಥಿರ",
  "idea":"ನೇರ ಸಮಾನುಪಾತದಲ್ಲಿ ಎರಡು ಪರಿಮಾಣಗಳು ಒಂದೇ ಅಪವರ್ತನದಿಂದ ಹೆಚ್ಚುತ್ತವೆ; ವಿಲೋಮ ಸಮಾನುಪಾತದಲ್ಲಿ ಒಂದು ಹೆಚ್ಚಿದರೆ ಇನ್ನೊಂದು ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "p.a":"ಮೊದಲ ಪರಿಮಾಣ a","p.b":"ಎರಡನೇ ಪರಿಮಾಣ b","p.n":"ತಿಳಿದ ಮೊತ್ತ n","p.k":"ಬಗೆ",
  "ex.share":"💰 ಹಣವನ್ನು ಅನುಪಾತದಲ್ಲಿ ಹಂಚುವುದು","ex.recipe":"🍚 ಅಡುಗೆಯ ಪ್ರಮಾಣ ಬದಲಿಸುವುದು","ex.workers":"👷 ಕಾರ್ಮಿಕರು ಮತ್ತು ದಿನಗಳು","ex.speed":"🚗 ವೇಗ ಮತ್ತು ಪ್ರಯಾಣದ ಸಮಯ",
  "share.ua":"ಭಾಗಗಳು","share.un":"","recipe.ua":"ಜನ","recipe.un":"g","workers.ua":"ಕಾರ್ಮಿಕರು","workers.un":"ದಿನಗಳು","speed.ua":"km/h","speed.un":"ಗಂಟೆ",
  "m.share":"ಅನುಪಾತದಲ್ಲಿ ಹಂಚಿಕೆ","m.dir":"ನೇರ ಸಮಾನುಪಾತ","m.inv":"ವಿಲೋಮ ಸಮಾನುಪಾತ",
  "v.mode":"ಬಗೆ","v.ratio":"ಸರಳ ರೂಪದಲ್ಲಿ ಅನುಪಾತ","v.part":"ಒಂದು ಭಾಗ","v.s1":"a ಯ ಪಾಲು","v.s2":"b ಯ ಪಾಲು","v.pair":"ತಿಳಿದ ಜೋಡಿ","v.unit":"1 ಕ್ಕೆ ಬೆಲೆ","v.prod":"a × n (ಸ್ಥಿರ)","v.ans":"b ಗೆ ಉತ್ತರ",
  "t1.share":"ಒಟ್ಟು ಭಾಗಗಳು = {a} + {b} = {tp}; ಒಂದು ಭಾಗ = {n} ÷ {tp} = {p}.",
  "t2.share":"ಪಾಲುಗಳು: {a} × {p} = {s1} ಮತ್ತು {b} × {p} = {s2}; ಎರಡೂ ಸೇರಿ ಮತ್ತೆ {n}.",
  "t3.share":"ಕೇಳಿ: ಅನುಪಾತ ತಿರುಗಿ {b} : {a} ಆದರೆ ಯಾರಿಗೆ ಹೆಚ್ಚು ಸಿಗುತ್ತದೆ, ಎಷ್ಟು ಹೆಚ್ಚು?",
  "t1.dir":"ನೇರ ಸಮಾನುಪಾತ: {b} ಎಂಬುದು {a} ಯ {f} ಪಟ್ಟು, ಆದ್ದರಿಂದ ಮೊತ್ತವೂ {f} ಪಟ್ಟು: {n} × {f} = {y}.",
  "t2.dir":"ಅನುಪಾತ ಬದಲಾಗುವುದಿಲ್ಲ: {n} ÷ {a} = {y} ÷ {b} = ಪ್ರತಿಯೊಂದಕ್ಕೆ {k} (ಏಕಮಾನ ವಿಧಾನ).",
  "t3.dir":"ಕೇಳಿ: a ಎರಡರಷ್ಟಾದರೆ ಮೊತ್ತಕ್ಕೆ ಏನಾಗುತ್ತದೆ? a ಗೆ ಮೊತ್ತದ ನಕ್ಷೆ 0 ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆಯೇ?",
  "t1.inv":"ವಿಲೋಮ ಸಮಾನುಪಾತ: {b} ಎಂಬುದು {a} ಯ {f} ಪಟ್ಟು, ಆದ್ದರಿಂದ ಮೊತ್ತ {f} ರಿಂದ ಭಾಗವಾಗುತ್ತದೆ: {n} ÷ {f} = {y}.",
  "t2.inv":"ಗುಣಲಬ್ಧ ಬದಲಾಗುವುದಿಲ್ಲ: {a} × {n} = {b} × {y} = {P}.",
  "t3.inv":"ಕೇಳಿ: b ಎರಡರಷ್ಟಾದರೆ ಮೊತ್ತಕ್ಕೆ ಏನಾಗುತ್ತದೆ? ಅದು ಎಂದಾದರೂ 0 ಆಗಬಹುದೇ?",
  "t4.share":"ಪಾಲುದಾರರು ಹೂಡಿದ ಬಂಡವಾಳದ ಅನುಪಾತದಲ್ಲಿ ಲಾಭ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ; ಬಹುಮಾನದ ಹಣವೂ ಹೀಗೆಯೇ ಹಂಚಲಾಗುತ್ತದೆ.",
  "t4.recipe":"ಅಡುಗೆಯವರು ಪ್ರತಿ ಸಾಮಗ್ರಿಯನ್ನೂ ಒಂದೇ ಅಪವರ್ತನದಿಂದ ಹೆಚ್ಚಿಸುತ್ತಾರೆ; ಬೇಯಿಸುವ ಸಮಯ ಅಷ್ಟು ಸುಲಭವಾಗಿ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t4.workers":"ನಿರ್ಮಾಣದಲ್ಲಿ ಕಾರ್ಮಿಕರು × ದಿನಗಳನ್ನು ಎಣಿಸುತ್ತಾರೆ: ಎಲ್ಲರೂ ಒಂದೇ ದರದಲ್ಲಿ ಕೆಲಸ ಮಾಡಿದರೆ ಒಂದೇ ಕೆಲಸಕ್ಕೆ ಈ ಗುಣಲಬ್ಧ ಸ್ಥಿರ.",
  "t4.speed":"ಅದೇ ದೂರಕ್ಕೆ ಹೆಚ್ಚು ವೇಗ ಎಂದರೆ ಕಡಿಮೆ ಸಮಯ: ವೇಗ × ಸಮಯ = ದೂರ ಸ್ಥಿರ.",
  "c.total":"ಒಟ್ಟು","c.part":"1 ಭಾಗ = {p}","c.per":"ಪ್ರತಿ 1 ಕ್ಕೆ: {k}","c.prod":"a × n = b × y = {P}",
  "q1s":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು {a} : {b} ಅನುಪಾತದಲ್ಲಿ ಹಂಚಿ.",
  "s.parts":"ಒಟ್ಟು ಭಾಗಗಳು = {a} + {b} = {t}",
  "a.share":"{s1} ಮತ್ತು {s2}",
  "q1":"ಫಲಕದಲ್ಲಿ: {a} {ua} ↔ {n} {un}. {b} {ua} ಗೆ ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.dir":"ನೇರ ಸಮಾನುಪಾತ: ಮೊದಲು 1 ಕ್ಕೆ ಬೆಲೆ: {n} ÷ {a} = {k}",
  "s.inv":"ವಿಲೋಮ ಸಮಾನುಪಾತ: ಗುಣಲಬ್ಧ ಸ್ಥಿರ: {a} × {n} = {P}",
  "q2":"{T} ಅನ್ನು ಆಶಾ ಮತ್ತು ರವಿ ನಡುವೆ {a} : {b} ಅನುಪಾತದಲ್ಲಿ ಹಂಚಿ. ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಎಷ್ಟು?",
  "a2":"ಆಶಾ {x}, ರವಿ {y}",
  "q3":"{p1} ಜನರ ಅಡುಗೆಗೆ {g} g ಅಕ್ಕಿ ಬೇಕು. {p2} ಜನರಿಗೆ ಎಷ್ಟು ಅಕ್ಕಿ ಬೇಕು?",
  "a3":"{y} g ಅಕ್ಕಿ",
  "q4":"{w1} ಕಾರ್ಮಿಕರು ಒಂದು ಗೋಡೆಯನ್ನು {d1} ದಿನಗಳಲ್ಲಿ ಕಟ್ಟುತ್ತಾರೆ. ಅದೇ ದರದಲ್ಲಿ {w2} ಕಾರ್ಮಿಕರಿಗೆ ಎಷ್ಟು ದಿನ ಬೇಕು?",
  "a4":"{d} ದಿನಗಳು",
  "und.ratio":"ಅನುಪಾತ {a} : {b}",
  "p.c":"ಮೂರನೇ ಭಾಗ c (a : b : c)",
  "ex.concrete":"🧱 ಕಾಂಕ್ರೀಟ್ ಮಿಶ್ರಣ (ಮೂರು ಭಾಗ)",
  "ex.water":"🚰 ಟ್ಯಾಂಕ್ ತುಂಬುವುದು (ಅನುಪಾತ ಕೋಷ್ಟಕ, y = kx)",
  "ex.units":"🛣️ ಕಿಲೋಮೀಟರ್‌ನಿಂದ ಮೈಲಿ",
  "concrete.ua":"ಭಾಗಗಳು",
  "concrete.un":"kg",
  "water.ua":"ನಿಮಿಷಗಳು",
  "water.un":"L",
  "units.ua":"km",
  "units.un":"ಮೈಲಿ",
  "m.tri":"ಮೂರು ಭಾಗಗಳಾಗಿ ಹಂಚಿಕೆ",
  "m.gr":"ಅನುಪಾತೀಯ ನಕ್ಷೆ y = kx",
  "t1.tri":"ಭಾಗಗಳನ್ನು ಕೂಡಿಸಿ: {a} + {b} + {c} = {tp}. ಒಂದು ಭಾಗ = {n} ÷ {tp} = {p}.",
  "t2.tri":"ಪಾಲುಗಳು: {a} × {p} = {s1}, {b} × {p} = {s2}, {c} × {p} = {s3}; ಒಟ್ಟು {n}.",
  "t3.tri":"ಕೇಳಿ: ಒಟ್ಟು ಎರಡರಷ್ಟಾದರೆ ಪ್ರತಿ ಪಾಲು ಏನಾಗುತ್ತದೆ? (ಪ್ರತಿಯೊಂದೂ ಎರಡರಷ್ಟು; ಅನುಪಾತ {a} : {b} : {c} ಆಗಿಯೇ ಇರುತ್ತದೆ.)",
  "t1.gr":"ಕೋಷ್ಟಕದ ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ y ÷ x = {k}, ಆದ್ದರಿಂದ ಬಿಂದುಗಳು (0, 0) ಮೂಲಕ ಹೋಗುವ ಸರಳರೇಖೆ y = {k}x ಮೇಲಿವೆ.",
  "t2.gr":"ಬಿಂದು (1, {k}) ಏಕಮಾನ ದರ ತೋರಿಸುತ್ತದೆ: ಪ್ರತಿ 1 ಕ್ಕೆ {k}. ರೇಖೆಯ ಬಿಂದು (x, y) ಎಂದರೆ ಮೊದಲ ಪರಿಮಾಣದ x ಜೊತೆ ಎರಡನೆಯದರ y.",
  "t3.gr":"ಕೇಳಿ: ಅನುಪಾತೀಯ ನಕ್ಷೆ (0, 0) ಮೂಲಕ ಏಕೆ ಹೋಗುತ್ತದೆ? (ಒಂದು ಪರಿಮಾಣ ಸೊನ್ನೆಯಾದರೆ ಇನ್ನೊಂದೂ ಸೊನ್ನೆ.)",
  "t4.concrete":"ಕಟ್ಟಡ ಕೆಲಸಗಾರರು ಕಾಂಕ್ರೀಟ್ ಅನ್ನು ಸಿಮೆಂಟ್ : ಮರಳು : ಜಲ್ಲಿ = 1 : 2 : 4 ರಲ್ಲಿ ಮಿಶ್ರಣ ಮಾಡುತ್ತಾರೆ; ಅದೇ ಅನುಪಾತ ಬಕೆಟ್‌ಗೂ ಲಾರಿಗೂ.",
  "t4.water":"ಸ್ಥಿರ ನಲ್ಲಿ: ಲೀಟರ್‌ಗಳು ನಿಮಿಷಗಳಿಗೆ ಅನುಪಾತೀಯ, ಆದ್ದರಿಂದ ನಕ್ಷೆ ಮೂಲಬಿಂದುವಿನಿಂದ ಸರಳರೇಖೆ.",
  "t4.units":"ಏಕಮಾನ ಪರಿವರ್ತನೆ ಒಂದು ಅನುಪಾತ: 8 km = 5 ಮೈಲಿ, ಆದ್ದರಿಂದ ಕಿಲೋಮೀಟರ್ ಅನ್ನು 5/8 ಇಂದ ಗುಣಿಸಿದರೆ ಮೈಲಿ.",
  "v.s3":"ಮೂರನೇ ಪಾಲು",
  "v.eq":"ಸಮೀಕರಣ",
  "v.pt":"ಏಕಮಾನ ದರ ಬಿಂದು",
  "q1t":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು {a} : {b} : {c} ಅನುಪಾತದಲ್ಲಿ ಹಂಚಿ.",
  "s.parts3":"ಒಟ್ಟು ಭಾಗಗಳು = {a} + {b} + {c} = {t}",
  "q1g":"ಫಲಕದಲ್ಲಿ: {a} {ua} ಜೊತೆ {n} {un}. y = kx ಬರೆದು {b} {ua} ಗೆ y ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.gr":"k = {n} ÷ {a} = {k}",
  "q5":"{a} {ua} = {b} {ub}. {k} {ua} ಪರಿವರ್ತಿಸಿ.",
  "s5":"ಪ್ರತಿ 1 ಕ್ಕೆ {k} ಇಂದ ಗುಣಿಸಿ",
  "c.table":"ಅನುಪಾತ ಕೋಷ್ಟಕ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words; day/hour = words after the known amount; prop = route boost
kw:{
  en:{law:["ratio","proportion","proportional","direct proportion","inverse proportion","inversely","unitary method","in the ratio"],
    ex:{share:["share","shared","split","prize money","inheritance"],recipe:["recipe","servings","serves","cooking for","rice for","guests"],workers:["workers","worker","labourers","build a wall","finish the work","complete the work"],speed:["journey","how long","same distance","same trip","drive at","hours at"],concrete:["concrete", "cement", "three parts", "a : b : c"],water:["ratio table", "tap", "y = kx", "unit rate"],units:["convert", "km to miles", "miles", "miles"]},
    param:{n:["amount"]},
    day:["day"],hour:["hour","hr","h "],
    prop:["proportion","inversely","in the ratio","unitary","how many days","how long at","same distance","same trip","how much for","ratio table","unit rate","y = kx","three parts","unit conversion","miles"]},
  es:{law:["razón","proporción","proporcional","inversa","inversamente","regla de tres","reparto"],
    ex:{share:["repartir","reparte","dividir","premio","herencia"],recipe:["receta","personas","porciones","arroz","invitados"],workers:["obreros","trabajadores","albañiles","muro","pared"],speed:["viaje","misma distancia","cuánto tarda","cuánto tiempo"],concrete:["hormigón", "cemento", "tres partes"],water:["tabla de razones", "grifo", "tasa unitaria"],units:["convertir", "kilómetros a millas", "conversión de unidades", "millas"]},
    param:{n:["cantidad"]},
    day:["día"],hour:["hora","h "],
    prop:["proporción","inversamente","regla de tres","en la razón","cuántos días","misma distancia","cuánto para","tabla de razones","tasa unitaria","tres partes","millas"]},
  hi:{law:["अनुपात","समानुपात","प्रतिलोम","सीधा समानुपात","ऐकिक नियम","ऐकिक विधि"],
    ex:{share:["बाँट","बांट","हिस्सा","बँटवारा","इनाम"],recipe:["व्यंजन","रेसिपी","लोगों के लिए","चावल","मेहमान"],workers:["मज़दूर","मजदूर","कारीगर","दीवार","काम पूरा"],speed:["रफ़्तार","रफ्तार","वही दूरी","कितना समय"],concrete:["कंक्रीट", "सीमेंट", "तीन भाग"],water:["अनुपात सारणी", "नल", "इकाई दर"],units:["बदलिए", "किलोमीटर से मील", "मात्रक बदल", "मील"]},
    param:{n:["मात्रा"]},
    day:["दिन"],hour:["घंट"],
    prop:["समानुपात","प्रतिलोम","ऐकिक","कितने दिन","कितना समय","वही दूरी","के अनुपात में","अनुपात सारणी","इकाई दर","तीन भाग","मील"]},
  te:{law:["నిష్పత్తి","అనుపాత","అనులోమానుపాత","విలోమానుపాత","ఏకవస్తు పద్ధతి"],
    ex:{share:["పంచ","పంపకం","వాటా","బహుమతి"],recipe:["వంటకం","రెసిపీ","మందికి","బియ్యం","అతిథులు"],workers:["కూలీలు","కార్మికులు","పనివారు","గోడ","పని పూర్తి"],speed:["వేగంతో","అదే దూరం","ఎంత సమయం","ఎంత కాలం"],concrete:["కాంక్రీట్", "సిమెంట్", "మూడు భాగాల"],water:["నిష్పత్తి పట్టిక", "కుళాయి", "ఏకాంక రేటు"],units:["మార్చండి", "కిలోమీటర్ల నుంచి మైళ్ల", "ప్రమాణాల మార్పు", "మైళ్ల"]},
    param:{n:["మొత్తం"]},
    day:["రోజు"],hour:["గంట"],
    prop:["అనుపాత","నిష్పత్తిలో","ఎన్ని రోజులు","ఎంత సమయం","అదే దూరం","నిష్పత్తి పట్టిక","ఏకాంక రేటు","మూడు భాగాల","మైళ్ల"]},
  ta:{law:["விகிதம்","விகிதசமம்","நேர் விகிதம்","எதிர் விகிதம்","ஓரலகு முறை"],
    ex:{share:["பங்கிட","பகிர்","பங்கு","பரிசுத் தொகை"],recipe:["சமையல் குறிப்பு","பேருக்கு","அரிசி","விருந்தினர்"],workers:["தொழிலாளர்","வேலையாட்கள்","சுவர்","வேலையை முடிக்க"],speed:["வேகத்தில்","அதே தொலைவு","எவ்வளவு நேரம்"],concrete:["கான்கிரீட்", "சிமெண்ட்", "மூன்று பங்கு"],water:["விகித அட்டவணை", "குழாய்", "அலகு வீதம்"],units:["மாற்றுக", "கிலோமீட்டரை மைல்", "அலகு மாற்ற", " மைல்", "கிலோமீட்டர்"]},
    param:{n:["அளவு"]},
    day:["நாள்","நாட்க"],hour:["மணி"],
    prop:["விகிதசம","எதிர் விகித","எத்தனை நாட்கள்","எவ்வளவு நேரம்","அதே தொலைவு","விகிதத்தில்","விகித அட்டவணை","அலகு வீதம்","மூன்று பங்கு"," மைல்"]},
  kn:{law:["ಅನುಪಾತ","ಸಮಾನುಪಾತ","ನೇರ ಸಮಾನುಪಾತ","ವಿಲೋಮ ಸಮಾನುಪಾತ","ಏಕಮಾನ ವಿಧಾನ"],
    ex:{share:["ಹಂಚ","ಪಾಲು","ಬಹುಮಾನ"],recipe:["ಅಡುಗೆ","ಜನರಿಗೆ","ಅಕ್ಕಿ","ಅತಿಥಿ"],workers:["ಕಾರ್ಮಿಕ","ಕೆಲಸಗಾರ","ಗೋಡೆ","ಕೆಲಸ ಮುಗಿಸ"],speed:["ವೇಗದಲ್ಲಿ","ಅದೇ ದೂರ","ಎಷ್ಟು ಸಮಯ"],concrete:["ಕಾಂಕ್ರೀಟ್", "ಸಿಮೆಂಟ್", "ಮೂರು ಭಾಗ"],water:["ಅನುಪಾತ ಕೋಷ್ಟಕ", "ನಲ್ಲಿ", "ಏಕಮಾನ ದರ"],units:["ಪರಿವರ್ತಿಸಿ", "ಕಿಲೋಮೀಟರ್‌ನಿಂದ ಮೈಲಿ", "ಏಕಮಾನ ಪರಿವರ್ತನೆ", "ಮೈಲಿ"]},
    param:{n:["ಮೊತ್ತ"]},
    day:["ದಿನ"],hour:["ಗಂಟೆ"],
    prop:["ಸಮಾನುಪಾತ","ಅನುಪಾತದಲ್ಲಿ","ಎಷ್ಟು ದಿನ","ಎಷ್ಟು ಸಮಯ","ಅದೇ ದೂರ","ಅನುಪಾತ ಕೋಷ್ಟಕ","ಏಕಮಾನ ದರ","ಮೂರು ಭಾಗ","ಮೈಲಿ"]}
}
});
})(window.TB);
