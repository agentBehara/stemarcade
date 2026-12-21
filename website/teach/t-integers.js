// Integers on a Number Line — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='integers', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const sn=v=>(v<0?'−':'')+fmt(Math.abs(v));            // −3 with a real minus sign
const sg=v=>(v>0?'+':v<0?'−':'')+fmt(Math.abs(v));      // +8 / −6
const nice=x=>{ const p=Math.pow(10,Math.floor(Math.log10(x))), m=x/p; return Math.max(1,(m<=1?1:m<=2?2:m<=5?5:10)*p); };
TB.topic({
id:ID, subj:'math', ord:42, short:"a + (−b) = a − b",
hint:[],
// number-line words (below zero, basement, sea level, overdrawn …): this topic, not temperature or lift physics
route:[{kw:'inw',s:8},{re:'\\(\\s*[-−]\\s*\\d+\\s*\\)\\s*[×x÷*/]|[×÷]\\s*\\(\\s*[-−]\\s*\\d+\\s*\\)',s:14}],
formula:'end = start + change',
params:{ s:{l:'p.s',u:'',min:-500,max:500,step:1}, j:{l:'p.j',u:'',min:-500,max:500,step:1}, op:{l:'p.op',choice:['+','×','÷']} },
examples:[
  {id:'temp',set:{s:-3,j:8,op:'+'},u:' °C'},
  {id:'lift',set:{s:4,j:-6,op:'+'},u:''},
  {id:'bank',set:{s:200,j:-350,op:'+'},u:''},
  {id:'sea',set:{s:-40,j:25,op:'+'},u:' m'},
  {id:'tokens',set:{s:5,j:-8,op:'+'},u:''},
  {id:'dive',set:{s:-3,j:4,op:'×'},u:' m'},
  {id:'share',set:{s:-120,j:4,op:'÷'},u:''}
],
calc(p){ const op=p.op||'+', md=op!=='+', ok=!(op==='÷'&&p.j===0), e=op==='×'?p.s*p.j:op==='÷'?(ok?p.s/p.j:0):p.s+p.j;
  return {e,n:Math.abs(p.j),ab:Math.abs(e),up:p.j>=0,op,md,ok,neg:(p.s<0)!==(p.j<0)&&p.s!==0&&p.j!==0}; },
vals(p,r,ex){ const u=ex.u;
  if(r.md) return [[exT(this,ex,'ls'),sn(p.s)+u],[exT(this,ex,'lj'),sn(p.j)],[exT(this,ex,'le'),r.ok?sn(r.e)+u:'—'],[tx('v.ab'),r.ok?fmt(r.ab)+u:'—'],[tx('v.sign'),r.ok?tx(r.e===0?'zero':r.neg?'negs':'poss'):'—']];
  return [[exT(this,ex,'ls'),sn(p.s)+u],[exT(this,ex,'lj'),sg(p.j)+u],[exT(this,ex,'le'),sn(r.e)+u],[tx('v.ab'),fmt(r.ab)+u],[tx('v.opp'),sn(-r.e)],[tx('v.back'),sg(-p.j)]]; },
simple(p,r,ex){ const out=[], pn=v=>v<0?'('+sn(v)+')':sn(v), u=ex.u, s=p.s, j=p.j, e=r.e, id=ex.id, n=r.n, st=n===1?'step':'steps';
  const own={dive:'×',share:'÷'}[id]||'+';
  if(r.op==='+'){
    out.push(own!=='+'?`Start at ${sn(s)} and add ${sg(j)}.`:{temp:`At night it is ${sn(s)} °C (degrees Celsius). By noon it ${j>=0?'warms up':'cools down'} by ${fmt(n)} degrees.`,lift:`You are on floor ${sn(s)} (0 is the ground floor; minus floors are basements). The lift goes ${j>=0?'up':'down'} ${fmt(n)} ${n===1?'floor':'floors'}.`,bank:`Your bank balance is ${sn(s)}. You ${j>=0?'put in':'take out'} ${fmt(n)}.`,sea:`You are at ${sn(s)} m (0 m is sea level; minus is under water). You ${j>=0?'go up':'go down'} ${fmt(n)} m.`,tokens:`Start with ${sn(s)} as tokens (green = +1, red = −1) and add ${sg(j)}.`}[id]);
    out.push(id==='tokens'?'A green and a red token together make <b>0</b> (a zero pair), so they cancel out.':'Picture a <b>number line</b>: zero in the middle, positive numbers above it, negative numbers below. Adding a positive moves up; adding a negative moves down.');
    out.push(j===0?`A change of 0 means no move: you stay at ${sn(s)}${u}.`:`${sn(s)} + (${sg(j)}) ${j<0?`= ${sn(s)} − ${fmt(n)} `:''}= <b>${sn(e)}${u}</b>: ${fmt(n)} ${st} ${j>0?'up':'down'}${(s<0&&e>0)||(s>0&&e<0)?', crossing zero on the way':''}.`);
    out.push(id==='bank'&&e<0?`Below zero means you <b>owe</b> the bank ${fmt(r.ab)}.`:id==='lift'&&e<0?`Floor ${sn(e)} is basement ${fmt(r.ab)}.`:id==='sea'&&e<0?`That is ${fmt(r.ab)} m under the water.`:`${sn(e)} is ${fmt(r.ab)} away from zero. To get back to ${sn(s)}, change by ${sg(-j)}.`);
    out.push('Try it: drag the change slider below zero and watch the arrow turn round.'); return out; }
  if(r.op==='×'){
    out.push(own==='×'?`A diver goes ${sn(s)} m every second (minus means down) for ${sn(j)} seconds.`:`Multiply: ${sn(s)} × ${pn(j)}.`);
    out.push('Multiplying is repeated adding. The size comes from the numbers; the <b>sign</b> follows a rule: <b>same signs</b> give plus, <b>different signs</b> give minus.');
    out.push(`${fmt(Math.abs(s))} × ${fmt(Math.abs(j))} = ${fmt(r.ab)}. ${e===0?'One number is 0, so the answer is 0.':`Signs ${(s<0)===(j<0)?'are the same':'are different'}, so ${sn(s)} × ${pn(j)} = <b>${sn(e)}${own==='×'?u:''}</b>.`}`);
    if(own==='×'&&e<0) out.push(`So the diver is ${fmt(r.ab)} m below the surface.`); else if(own==='×'&&j<0) out.push('Negative seconds would mean going back in time: the diver was higher before.');
    out.push('Try it: flip the sign of one slider. The answer flips sign too.'); return out; }
  if(!r.ok){ out.push(`${sn(s)} ÷ 0: share among 0 ${own==='÷'?'friends':'groups'}?`); out.push('You <b>cannot divide by zero</b>: no number times 0 gives '+sn(s)+'.'); out.push('Try it: move the second slider away from 0.'); return out; }
  out.push(own==='÷'?`A debt of ${fmt(Math.abs(s))} (written ${sn(s)}) is shared by ${sn(j)} friends.`:`Divide: ${sn(s)} ÷ ${pn(j)}.`);
  out.push('Dividing uses the same <b>sign rule</b> as multiplying: same signs give plus, different signs give minus.');
  const ex2=Math.abs(+fmt(r.ab).replace(/,/g,'')-r.ab)<1e-9?'=':'≈';
  out.push(`${fmt(Math.abs(s))} ÷ ${fmt(Math.abs(j))} ${ex2} ${fmt(r.ab)}, so ${sn(s)} ÷ ${pn(j)} ${ex2} <b>${sn(e)}</b>. Check: ${sn(e)} × ${pn(j)} ${ex2} ${sn(s)}.`);
  if(own==='÷') out.push(j<0?'Minus friends makes no real sense; the maths still works, but the story breaks.':e<0?`Each friend owes ${fmt(r.ab)}.`:'A positive share here means each gets money back.');
  out.push('Try it: make both numbers negative. The answer turns positive.'); return out; },
talk(p,r,ex){ const o={s:sn(p.s),j:sg(p.j),e:sn(r.e),n:fmt(r.n),ab:fmt(r.ab),u:ex.u,bj:sg(-p.j)};
  if(r.op==='×'){ Object.assign(o,{j:sn(p.j),e:sn(r.e),d:sn(p.s)}); return [tx('t1m',o),tx('t2m',o),tx('t3m',o),tx('t4.'+(ex.id==='dive'?'dive':'mul'),o)]; }
  if(r.op==='÷'){ Object.assign(o,{j:sn(p.j),e:r.ok?sn(r.e):'—'}); return [tx(r.ok?'t1v':'t1z',o),tx('t2v',o),tx('t3v',o),tx('t4.'+(ex.id==='share'?'share':'div'),o)]; }
  if(ex.id==='tokens') return [tx('t1k',o),tx('t2k',o),tx('t3k',o),tx('t4.tokens',o)];
  return [tx(r.up?'t1u':'t1d',o),tx(r.up?'t2u':'t2d',o),tx('t3',o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, ph=fin?1:(t%7)/7, k=fin?1:clamp((ph-0.15)/0.5,0,1), ps=r.md?0:p.s, pj=r.md?r.e:p.j, cur=ps+pj*k, done=k>=1;
  sky(c,W,H);
  const lo=Math.min(0,ps,r.e), hi=Math.max(0,ps,r.e), st=nice((hi-lo||1)/8), L0=Math.floor(lo/st)*st-st, L1=Math.ceil(hi/st)*st+st;
  const X=430, Y0=478, Y1=62, Y=v=>Y0-(v-L0)/(L1-L0)*(Y0-Y1), y0=Y(0);
  c.save();
  // context (left side)
  if(ex.id==='temp'){ c.fillStyle='#5c6bc0'; c.beginPath(); c.moveTo(20,y0+40); c.lineTo(120,y0-110); c.lineTo(200,y0+10); c.lineTo(290,y0-80); c.lineTo(380,y0+40); c.closePath(); c.fill();
    c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(100,y0-80); c.lineTo(120,y0-110); c.lineTo(140,y0-80); c.closePath(); c.fill();
    label(c,k<0.5?'🌙':'☀️',90,90,THEME.ink,26);
    const tx0=300; c.fillStyle='rgba(255,255,255,0.85)'; rr(c,tx0-14,Y1-12,28,Y0-Y1+24,14); c.fill(); c.beginPath(); c.arc(tx0,Y0+30,22,0,7); c.fill();
    c.fillStyle='#e53935'; c.beginPath(); c.arc(tx0,Y0+30,16,0,7); c.fill(); c.fillRect(tx0-7,Y(cur),14,Y0+30-Y(cur)); }
  else if(ex.id==='lift'){ const bx=170, bw=200; c.fillStyle='rgba(176,190,197,0.55)'; c.fillRect(bx,Y1-10,bw,y0-Y1+10); c.fillStyle='rgba(121,85,72,0.6)'; c.fillRect(bx,y0,bw,Y0+12-y0);
    c.fillStyle='#7cb342'; c.fillRect(20,y0-4,bx-20,8); c.fillRect(bx+bw,y0-4,380-bx-bw+20,8);
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); const fs=(L1-L0)<=30?1:st; for(let v=L0;v<=L1;v+=fs){ c.moveTo(bx,Y(v)); c.lineTo(bx+bw,Y(v)); } c.stroke();
    c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(bx+bw/2-22,Y1-10,44,Y0+12-Y1+10); const ch=clamp((Y0-Y1)/(L1-L0)*0.8,16,40);
    c.fillStyle='#ffca28'; c.fillRect(bx+bw/2-18,Y(cur)-ch/2,36,ch); c.strokeStyle='#5d4037'; c.lineWidth=2; c.strokeRect(bx+bw/2-18,Y(cur)-ch/2,36,ch); }
  else if(ex.id==='bank'){ const bx=230; label(c,'🏦',110,Y1+30,THEME.ink,30);
    c.fillStyle=cur>=0?THEME.good:THEME.force; const yy=Y(cur); c.fillRect(bx,Math.min(yy,y0),90,Math.abs(yy-y0)); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,Math.min(yy,y0),90,Math.abs(yy-y0));
    for(let i=0;i<4;i++){ c.fillStyle='#ffc107'; c.beginPath(); c.ellipse(110,Y0-10-i*9,26,8,0,0,7); c.fill(); c.strokeStyle='#b8860b'; c.stroke(); } }
  else if(ex.id==='tokens'){ // positive and negative tokens; each + cancels a − (a zero pair)
    const tok=(x,y,pos,gone)=>{ c.globalAlpha=gone?0.25:1; c.fillStyle=pos?'#43a047':'#e53935'; c.beginPath(); c.arc(x,y,14,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(pos?'+':'−',x,y+1); c.globalAlpha=1; };
    const A=Math.min(Math.abs(p.s),20), B=Math.min(Math.abs(p.j),20), pa=p.s>=0, pb=p.j>=0, pairs=pa!==pb?Math.min(A,B):0, kk=fin?1:clamp((ph-0.45)/0.3,0,1);
    for(let i=0;i<A;i++) tok(40+(i%10)*34,110+Math.floor(i/10)*34,pa,kk>0.5&&i<pairs);
    for(let i=0;i<B;i++) tok(40+(i%10)*34,230+Math.floor(i/10)*34,pb,kk>0.5&&i<pairs);
    if(kk>0.5&&pairs) label(c,tx('c.pairs',{n:pairs}),200,330,THEME.gold,16);
    if(Math.abs(p.s)>20||Math.abs(p.j)>20) label(c,'… ×20+',200,370,THEME.muted,14);
    label(c,sg(p.s),370,125,pa?THEME.good:THEME.force,16); label(c,sg(p.j),370,245,pb?THEME.good:THEME.force,16); }
  else if(ex.id==='share'){ const n=clamp(Math.abs(p.j),1,10); for(let i=0;i<n;i++){ const x=40+i*36; person(c,x,Y0-10,0.6,THEME.ink); label(c,r.ok?sn(r.e):'—',x,Y0-80-(i%2)*24,r.e<0?THEME.force:THEME.good,13); }
    label(c,'🪙 '+sn(p.s),150,Y1+30,THEME.ink,18); }
  else { const g=c.createLinearGradient(0,y0,0,Y0+40); g.addColorStop(0,'#29b6f6'); g.addColorStop(1,'#01579b'); c.fillStyle=g; c.fillRect(0,y0,X-40,H-y0);
    c.strokeStyle='#e1f5fe'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=X-40;x+=10) c.lineTo(x,y0+4*Math.sin(x/18+t*2)); c.stroke();
    const sy=Y(cur); if(ex.id==='dive') label(c,'🤿',230,sy,THEME.ink,30); else { c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(230,sy,62,20,0,0,7); c.fill(); c.fillRect(214,sy-34,30,18); c.fillStyle='#37474f'; [200,230,260].forEach(x=>{ c.beginPath(); c.arc(x,sy,5,0,7); c.fill(); }); }
    c.fillStyle='rgba(255,255,255,0.7)'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(300+i*12,sy-12-((t*30+i*15)%40),3+i,0,7); c.fill(); } }
  // zero line
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([8,6]); c.beginPath(); c.moveTo(20,y0); c.lineTo(X+20,y0); c.stroke(); c.setLineDash([]);
  label(c,exT(this,ex,'z'),24,y0-18,THEME.gold,15,'left');
  // the number line (upright)
  arrow(c,X,Y0+14,X,Y1-26,THEME.ink,null,3); c.strokeStyle=THEME.ink; c.lineWidth=2; c.font='700 15px '+CF; c.textAlign='right'; c.textBaseline='middle';
  for(let v=L0;v<=L1+1e-9;v+=st){ const yy=Y(v); c.beginPath(); c.moveTo(X-8,yy); c.lineTo(X+8,yy); c.stroke(); c.fillStyle=v===0?THEME.gold:v<0?THEME.vel:THEME.ink; c.fillText(sn(v),X-14,yy); }
  // the jump
  const col=r.up?THEME.good:THEME.force;
  if(pj!==0&&k>0) arrow(c,X+30,Y(ps),X+30,Y(cur),col,null,5);
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X,Y(ps),9,0,7); c.fill();
  c.fillStyle=col; c.beginPath(); c.arc(X,Y(cur),7+2*Math.sin(t*6),0,7); c.fill();
  label(c,tx('c.start')+' '+sn(ps)+ex.u,X+48,Y(ps),THEME.vel,15,'left');
  if(done) label(c,tx('c.end')+' '+(r.ok?sn(r.e):'—')+ex.u,X+48,Y(r.e)+(Math.abs(Y(r.e)-Y(ps))<30?(Y(r.e)<Y(ps)?-26:26):0),THEME.gold,15,'left');
  if(r.md){ const pat=[]; if(r.op==='×'){ for(let d=2;d>=-2;d--){ const m=p.j+d; pat.push(`${sn(p.s)} × ${sn(m)} = ${sn(p.s*m)}`); } }
    readout(c,(r.op==='×'?[tx('c.pattern',{d:sn(p.s)})].concat(pat):[`${sn(p.s)} ÷ ${sn(p.j)} = ${done&&r.ok?sn(r.e):r.ok?'?':'—'}`,r.ok?`${sn(r.e)} × ${sn(p.j)} = ${sn(p.s)}`:tx('c.zero')]).concat([tx('c.signs')]),640,30); }
  else readout(c,[`${sn(p.s)} + (${sg(p.j)}) = ${done?sn(r.e):'?'}`,tx(r.up?'c.up':'c.down',{n:fmt(r.n)}),done?`|${sn(r.e)}| = ${fmt(r.ab)}`:'| ? | = …',tx('c.rule')],690,30);
  c.restore();
},
problems(p,r,ex){
  let cur={from:true,q:tx('q1',{s:sn(p.s),j:sg(p.j)}),steps:[`${sn(p.s)} + (${sg(p.j)}) = ${sn(r.e)}`,tx('s1b',{e:sn(r.e),ab:fmt(r.ab)})],ans:tx('a1',{e:sn(r.e),ab:fmt(r.ab)})};
  if(r.op==='×') cur={from:true,q:tx('q1m',{s:sn(p.s),j:sn(p.j)}),steps:[tx('s1m'),`${sn(p.s)} × ${sn(p.j)} = ${sn(r.e)}`],ans:sn(r.e)};
  else if(r.op==='÷') cur=r.ok?{from:true,q:tx('q1v',{s:sn(p.s),j:sn(p.j)}),steps:[tx('s1m'),`${sn(p.s)} ÷ ${sn(p.j)} = ${sn(r.e)}`,`${sn(r.e)} × ${sn(p.j)} = ${sn(p.s)}`],ans:sn(r.e)}:{from:true,q:tx('q1v',{s:sn(p.s),j:'0'}),steps:[tx('s1z'),'÷ 0'],ans:tx('a1z')};
  else if(ex.id==='tokens') cur.steps.unshift(tx('s1k',{n:Math.min(Math.abs(p.s),Math.abs(p.j))}));
  const lo=-rint(2,12), hi2=rint(3,20);
  const q2={q:tx('q2',{lo:sn(lo),hi:hi2}),steps:[`${hi2} − (${sn(lo)}) = ${hi2} + ${-lo} = ${hi2-lo}`,tx('s2b')],ans:`${hi2-lo} °C`};
  const a=rint(3,15), b=rint(2,12), cc=pick([-9,-7,-5,-4,3,6,8]), x3=-a+b, y3=x3+cc;
  const q3={q:tx('q3',{e:`(−${a}) − (−${b}) + (${sg(cc)})`}),steps:[`−${a} − (−${b}) = −${a} + ${b} = ${sn(x3)}`,`${sn(x3)} + (${sg(cc)}) = ${sn(y3)}`],ans:'= '+sn(y3)};
  const m=rint(2,9), n=rint(2,9);
  const q4={q:tx('q4',{m,n}),steps:[tx('s4a',{m,n,v:sn(-m*n)}),tx('s4b',{m,n,v:m*n})],ans:`(−${m}) × ${n} = ${sn(-m*n)};  (−${m}) × (−${n}) = ${m*n}`};
  const L5=[rint(-15,-1),rint(-9,9),rint(1,15),-rint(16,30),rint(0,4)].filter((v,i,a)=>a.indexOf(v)===i), S5=L5.slice().sort((a,b)=>a-b);
  const q5={q:tx('q5',{l:L5.map(sn).join(', ')}),steps:[tx('s5a'),S5.map(sn).join(' < ')],ans:S5.map(sn).join(', ')};
  const dv=rint(2,9), qq=rint(2,15), sgn=pick([-1,1]);
  const q6={q:tx('q6',{a:sn(-dv*qq*sgn),b:sn(dv*sgn)}),steps:[tx('s6a',{a:sn(-dv*qq*sgn),b:sn(dv*sgn)}),`${sn(-qq)} × ${sn(dv*sgn)} = ${sn(-dv*qq*sgn)}`],ans:sn(-qq)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), K=x.KW, ns=nums.filter(n=>n.kind!=='used');
  const mm=raw.replace(/−/g,'-').match(/\(?\s*(-?\d+)\s*\)?\s*([×x*÷\/])\s*\(?\s*(-?\d+)\s*\)?/);
  if(mm){ setP('s',+mm[1]); setP('j',+mm[3]); setP('op',/[÷\/]/.test(mm[2])?'÷':'×'); ns.forEach(n=>{ if(n.at>=mm.index-1&&n.at<mm.index+mm[0].length+1) n.kind='used'; }); return; }
  if(x.p.op&&x.p.op!=='+'&&!x.has(q,K.tok)) setP('op','+');
  const win=(a,b)=>raw.slice(Math.max(0,a),Math.max(0,b));
  const nextAt=i=>ns[i+1]?ns[i+1].at:raw.length;
  if(ns[0]){ const n0=ns[0]; let v=n0.v; const around=win(n0.at-14,n0.at)+' '+win(n0.at,Math.min(nextAt(0),n0.at+30));
    if(v>0&&x.has(around,K.below)) v=-v; n0.kind='used'; setP('s',v); }
  if(ns[1]){ const n1=ns[1]; let v=n1.v; const mid=win(ns[0].at+String(ns[0].v).length,n1.at), after=win(n1.at,Math.min(nextAt(1),n1.at+20)), bare=mid.replace(/[\s()]/g,'');
    if(/^[-−]$/.test(bare.slice(-1))&&!/\d/.test(bare)) v=-v;          // 5 − (−3) or 4 − 6
    else if(bare.slice(-1)==='+') v=+v;
    else { const dir=z=>x.has(z,K.down)?-1:x.has(z,K.up)?1:0; let d=dir(after.slice(String(n1.v).length)); if(!d) d=dir(mid.split(/[,;:]/).pop()); if(d) v=d*Math.abs(v); }
    n1.kind='used'; setP('j',v); } },
tests:[
  ["en","temperature 3 below zero at night, rises by 8 by noon","temp",{"s":-3,"j":8}],
  ["en","lift on floor 4 goes down 6 floors to the basement","lift",{"s":4,"j":-6}],
  ["en","bank balance 200, withdraw 350: is the account overdrawn?","bank",{"s":200,"j":-350}],
  ["en","submarine 40 m below sea level rises 25 m","sea",{"s":-40,"j":25}],
  ["en","integers: -5 - (-3)","sea",{"s":-5,"j":3}],
  ["es","temperatura de 3 bajo cero por la noche, sube 8 al mediodía","temp",{"s":-3,"j":8}],
  ["es","ascensor en el piso 4 baja 6 pisos hasta el sótano","lift",{"s":4,"j":-6}],
  ["hi","लिफ्ट मंज़िल 4 से 6 मंज़िल नीचे तहखाने में जाती है","lift",{"s":4,"j":-6}],
  ["hi","पनडुब्बी समुद्र तल से 40 m नीचे है, 25 m ऊपर आती है","sea",{"s":-40,"j":25}],
  ["te","రాత్రి ఉష్ణోగ్రత సున్నా కంటే 3 తక్కువ, మధ్యాహ్నానికి 8 పెరిగింది","temp",{"s":-3,"j":8}],
  ["te","బ్యాంకు నిల్వ 200, 350 విత్‌డ్రా చేశారు: పూర్ణాంకాలు","bank",{"s":200,"j":-350}],
  ["ta","கடல் மட்டத்திற்குக் கீழே 40 m இல் நீர்மூழ்கிக் கப்பல் 25 m மேலே வருகிறது","sea",{"s":-40,"j":25}],
  ["kn","ಲಿಫ್ಟ್ 4ನೇ ಮಹಡಿಯಿಂದ 6 ಮಹಡಿ ಕೆಳಗೆ ನೆಲಮಾಳಿಗೆಗೆ ಹೋಗುತ್ತದೆ","lift",{"s":4,"j":-6}],
  ["kn","ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ 200, 350 ಹಿಂಪಡೆದರು: ಪೂರ್ಣಾಂಕಗಳು","bank",{"s":200,"j":-350}],
  ["en", "positive and negative tokens: start with 5, add −8, cancel zero pairs", "tokens", {"s": 5, "j": -8, "op": "+"}],
  ["en", "diver: (−3) × 4, 3 m down each second for 4 seconds, multiply integers", "dive", {"s": -3, "j": 4, "op": "×"}],
  ["en", "a debt shared equally: (−120) ÷ 4 friends, divide integers", "share", {"s": -120, "j": 4, "op": "÷"}],
  ["es", "fichas positivas y negativas: empieza con 5, suma −8, quita cada par cero", "tokens", {"s": 5, "j": -8, "op": "+"}],
  ["es", "buzo: (−3) × 4, baja 3 m cada segundo durante 4 segundos", "dive", {"s": -3, "j": 4, "op": "×"}],
  ["es", "una deuda que se reparten por igual: (−120) ÷ 4 amigos", "share", {"s": -120, "j": 4, "op": "÷"}],
  ["hi", "टोकन: 5 से शुरू, −8 जोड़िए, शून्य युग्म हटाइए", "tokens", {"s": 5, "j": -8, "op": "+"}],
  ["hi", "पूर्णांकों का गुणा: (−3) × 4, हर सेकंड 3 m नीचे", "dive", {"s": -3, "j": 4, "op": "×"}],
  ["hi", "कर्ज बराबर बाँटना: (−120) ÷ 4 दोस्त", "share", {"s": -120, "j": 4, "op": "÷"}],
  ["te", "టోకెన్లు: 5 తో మొదలు, −8 కలపండి, సున్నా జతలు తీసేయండి", "tokens", {"s": 5, "j": -8, "op": "+"}],
  ["te", "డైవర్: (−3) × 4, ప్రతి సెకను 3 m కిందికి", "dive", {"s": -3, "j": 4, "op": "×"}],
  ["te", "అప్పు సమానంగా పంచడం: (−120) ÷ 4 స్నేహితులు", "share", {"s": -120, "j": 4, "op": "÷"}],
  ["ta", "வில்லைகள்: 5 இல் தொடங்கி −8 சேர், பூஜ்ஜிய ஜோடிகளை நீக்கு", "tokens", {"s": 5, "j": -8, "op": "+"}],
  ["ta", "மூழ்காளர்: (−3) × 4, ஒவ்வொரு வினாடியும் 3 m கீழே", "dive", {"s": -3, "j": 4, "op": "×"}],
  ["ta", "கடனைச் சமமாகப் பகிர்தல்: (−120) ÷ 4 நண்பர்கள்", "share", {"s": -120, "j": 4, "op": "÷"}],
  ["kn", "ಟೋಕನ್‌ಗಳು: 5 ಇಂದ ಆರಂಭ, −8 ಕೂಡಿಸಿ, ಶೂನ್ಯ ಜೋಡಿ ತೆಗೆಯಿರಿ", "tokens", {"s": 5, "j": -8, "op": "+"}],
  ["kn", "ಮುಳುಗುಗಾರ: (−3) × 4, ಪ್ರತಿ ಸೆಕೆಂಡ್ 3 m ಕೆಳಗೆ", "dive", {"s": -3, "j": 4, "op": "×"}],
  ["kn", "ಸಾಲವನ್ನು ಸಮವಾಗಿ ಹಂಚುವುದು: (−120) ÷ 4 ಗೆಳೆಯರು", "share", {"s": -120, "j": 4, "op": "÷"}]
],
i18n:{
 en:{
  "name":"Integers on a Number Line",
  "fsub":"a positive change moves up the line, a negative change moves down; subtracting a number = adding its opposite",
  "idea":"Zero is the reference point (0 °C, ground floor, zero balance, sea level). Numbers below it are negative, and every change is a jump along the line.",
  "p.s":"start","p.j":"change (+ up, − down)",
  "ex.temp":"🌡️ Night and noon temperature","ex.lift":"🛗 Lift to the basement","ex.bank":"🏦 Bank deposits and withdrawals","ex.sea":"🌊 Above and below sea level",
  "temp.ls":"temperature at night","temp.lj":"rise by noon","temp.le":"temperature at noon","temp.z":"0 °C: water freezes",
  "lift.ls":"starting floor","lift.lj":"floors moved","lift.le":"floor reached","lift.z":"0: ground floor",
  "bank.ls":"balance before","bank.lj":"deposit (+) or withdrawal (−)","bank.le":"balance after","bank.z":"zero balance",
  "sea.ls":"starting height","sea.lj":"climb (+) or dive (−)","sea.le":"height at the end","sea.z":"0 m: sea level",
  "v.ab":"distance from zero","v.opp":"opposite of the end","v.back":"change that goes back",
  "t1u":"Start at {s}{u}. A change of {j} means {n} steps up the line.",
  "t1d":"Start at {s}{u}. A change of {j} means {n} steps down the line.",
  "t2u":"{s} + {n} = {e}. Adding a positive number moves up; it may cross zero on the way.",
  "t2d":"{s} + ({j}) = {s} − {n} = {e}. Adding a negative number is the same as subtracting.",
  "t3":"Ask: what change brings {e} back to {s}? ({bj}) And how far is {e} from zero? ({ab})",
  "t4.temp":"Real life: weather reports use negative temperatures; a rise from {s} °C to {e} °C is {n} degrees.",
  "t4.lift":"Real life: lift buttons often show basements as −1, −2: the same number line, standing upright.",
  "t4.bank":"Real life: a balance below zero means money is owed to the bank. Here the balance ends at {e}.",
  "t4.sea":"Real life: maps give heights above sea level as positive and depths below it as negative. The end point is {e} m.",
  "q1":"On the board: start at {s} and make a change of {j}. Where do you end, and how far is that from zero?",
  "s1b":"Distance from zero = |{e}| = {ab}","a1":"End at {e}; {ab} from zero",
  "q2":"At night a hill town was at {lo} °C. By noon it was {hi} °C. By how many degrees did it rise?",
  "s2b":"Subtracting a negative number is the same as adding its opposite.",
  "q3":"Work out {e}.",
  "q4":"Work out (−{m}) × {n} and (−{m}) × (−{n}).",
  "s4a":"Negative × positive = negative: (−{m}) × {n} = {v}","s4b":"Negative × negative = positive: (−{m}) × (−{n}) = {v}",
  "c.start":"start","c.end":"end","c.up":"{n} steps up","c.down":"{n} steps down","c.rule":"a − b = a + (−b)",
  "ex.tokens":"🔴🟢 Positive and negative tokens",
  "ex.dive":"🤿 Diver going down (multiply)",
  "ex.share":"🪙 Sharing a debt (divide)",
  "tokens.ls":"first number",
  "tokens.lj":"number added",
  "tokens.le":"total",
  "tokens.z":"0: zero pairs cancel",
  "dive.ls":"metres each second",
  "dive.lj":"seconds",
  "dive.le":"depth reached",
  "dive.z":"0 m: surface",
  "share.ls":"debt",
  "share.lj":"friends",
  "share.le":"each share",
  "share.z":"zero balance",
  "p.op":"operation",
  "v.sign":"sign of the answer",
  "zero":"zero",
  "negs":"negative",
  "poss":"positive",
  "t1m":"{s} × {j} = {e}. Same signs give a positive product; different signs give a negative one.",
  "t2m":"Pattern: each step down in the multiplier changes the product by {d}. Carrying the pattern past zero gives the sign rules: (−) × (+) = (−) and (−) × (−) = (+).",
  "t3m":"Properties still hold with negatives: a × b = b × a, and a × (b + c) = a × b + a × c.",
  "t4.dive":"Diver: going {s} m each second for {j} seconds puts the diver at {e} m.",
  "t4.mul":"Real life: losing the same amount every day for several days is a negative number times a positive one: {e}.",
  "t1v":"{s} ÷ {j} = {e}. Division follows the same sign rules as multiplication.",
  "t1z":"{s} ÷ 0 has no answer: no number times 0 gives {s}.",
  "t2v":"Check by multiplying back: {e} × {j} = {s}. Division undoes multiplication.",
  "t3v":"Ask: why is (−20) ÷ (−4) positive? (Because 5 × (−4) = −20.)",
  "t4.share":"Debt: {s} shared by {j} friends is {e} each.",
  "t4.div":"Real life: an average loss per day is a negative number divided by the number of days: {e}.",
  "t1k":"Start with {s} as tokens and add {j}. Each green + token cancels a red − token (a zero pair), leaving {e}.",
  "t2k":"Brahmagupta (628 CE) wrote rules for fortunes (positive) and debts (negative), such as: a debt minus zero is a debt; zero minus a debt is a fortune.",
  "t3k":"Absolute value: {e} is {ab} away from zero. Order on the line: further left is smaller, so −7 < −3.",
  "t4.tokens":"Tokens make the rule visible: adding a negative is taking away; the result here is {e}.",
  "q1m":"On the board: work out {s} × {j}.",
  "s1m":"the signs: same → positive, different → negative",
  "q1v":"On the board: work out {s} ÷ {j} and check by multiplying.",
  "s1z":"division by zero is not defined",
  "a1z":"not defined",
  "s1k":"{n} zero pairs cancel",
  "q5":"Put in order from smallest to largest: {l}.",
  "s5a":"on the number line, further left means smaller",
  "q6":"Work out {a} ÷ {b}.",
  "s6a":"find the number that multiplies {b} to give {a}; check with ×",
  "c.pairs":"{n} zero pairs cancel",
  "c.pattern":"pattern: the product changes by {d}",
  "c.zero":"cannot divide by 0",
  "c.signs":"same signs → +   different signs → −"
 },
 es:{
  "name":"Números enteros en la recta numérica",
  "fsub":"un cambio positivo sube por la recta, uno negativo baja; restar un número = sumar su opuesto",
  "idea":"El cero es el punto de referencia (0 °C, planta baja, saldo cero, nivel del mar). Los números por debajo son negativos y cada cambio es un salto en la recta.",
  "p.s":"inicio","p.j":"cambio (+ sube, − baja)",
  "ex.temp":"🌡️ Temperatura de noche y al mediodía","ex.lift":"🛗 Ascensor al sótano","ex.bank":"🏦 Depósitos y retiros en el banco","ex.sea":"🌊 Sobre y bajo el nivel del mar",
  "temp.ls":"temperatura de noche","temp.lj":"subida hasta el mediodía","temp.le":"temperatura al mediodía","temp.z":"0 °C: el agua se congela",
  "lift.ls":"piso de salida","lift.lj":"pisos recorridos","lift.le":"piso de llegada","lift.z":"0: planta baja",
  "bank.ls":"saldo antes","bank.lj":"depósito (+) o retiro (−)","bank.le":"saldo después","bank.z":"saldo cero",
  "sea.ls":"altura inicial","sea.lj":"subida (+) o inmersión (−)","sea.le":"altura final","sea.z":"0 m: nivel del mar",
  "v.ab":"distancia al cero","v.opp":"opuesto del final","v.back":"cambio para volver",
  "t1u":"Empieza en {s}{u}. Un cambio de {j} son {n} pasos hacia arriba en la recta.",
  "t1d":"Empieza en {s}{u}. Un cambio de {j} son {n} pasos hacia abajo en la recta.",
  "t2u":"{s} + {n} = {e}. Sumar un número positivo sube; puede cruzar el cero en el camino.",
  "t2d":"{s} + ({j}) = {s} − {n} = {e}. Sumar un número negativo es lo mismo que restar.",
  "t3":"Pregunta: ¿qué cambio devuelve {e} a {s}? ({bj}) ¿Y a qué distancia del cero está {e}? ({ab})",
  "t4.temp":"En la vida real: el parte del tiempo usa temperaturas negativas; subir de {s} °C a {e} °C son {n} grados.",
  "t4.lift":"En la vida real: los botones del ascensor muestran los sótanos como −1, −2: la misma recta numérica, de pie.",
  "t4.bank":"En la vida real: un saldo bajo cero significa que se le debe dinero al banco. Aquí el saldo termina en {e}.",
  "t4.sea":"En la vida real: los mapas dan las alturas sobre el nivel del mar como positivas y las profundidades como negativas. El final está en {e} m.",
  "q1":"En la pizarra: empieza en {s} y haz un cambio de {j}. ¿Dónde terminas y a qué distancia del cero?",
  "s1b":"Distancia al cero = |{e}| = {ab}","a1":"Termina en {e}; a {ab} del cero",
  "q2":"De noche un pueblo de montaña estaba a {lo} °C. Al mediodía estaba a {hi} °C. ¿Cuántos grados subió?",
  "s2b":"Restar un número negativo es lo mismo que sumar su opuesto.",
  "q3":"Calcula {e}.",
  "q4":"Calcula (−{m}) × {n} y (−{m}) × (−{n}).",
  "s4a":"Negativo × positivo = negativo: (−{m}) × {n} = {v}","s4b":"Negativo × negativo = positivo: (−{m}) × (−{n}) = {v}",
  "c.start":"inicio","c.end":"final","c.up":"{n} pasos arriba","c.down":"{n} pasos abajo","c.rule":"a − b = a + (−b)",
  "ex.tokens":"🔴🟢 Fichas positivas y negativas",
  "ex.dive":"🤿 Buzo que baja (multiplicar)",
  "ex.share":"🪙 Repartir una deuda (dividir)",
  "tokens.ls":"primer número",
  "tokens.lj":"número sumado",
  "tokens.le":"total",
  "tokens.z":"0: los pares cero se anulan",
  "dive.ls":"metros por segundo",
  "dive.lj":"segundos",
  "dive.le":"profundidad alcanzada",
  "dive.z":"0 m: superficie",
  "share.ls":"deuda",
  "share.lj":"amigos",
  "share.le":"cada parte",
  "share.z":"saldo cero",
  "p.op":"operación",
  "v.sign":"signo del resultado",
  "zero":"cero",
  "negs":"negativo",
  "poss":"positivo",
  "t1m":"{s} × {j} = {e}. Signos iguales dan producto positivo; signos distintos, negativo.",
  "t2m":"Patrón: cada paso hacia abajo en el multiplicador cambia el producto en {d}. Siguiendo el patrón más allá del cero salen las reglas: (−) × (+) = (−) y (−) × (−) = (+).",
  "t3m":"Las propiedades valen con negativos: a × b = b × a, y a × (b + c) = a × b + a × c.",
  "t4.dive":"Buzo: bajando {s} m cada segundo durante {j} segundos, el buzo llega a {e} m.",
  "t4.mul":"En la vida real: perder lo mismo cada día durante varios días es un negativo por un positivo: {e}.",
  "t1v":"{s} ÷ {j} = {e}. La división sigue las mismas reglas de signos que la multiplicación.",
  "t1z":"{s} ÷ 0 no tiene resultado: ningún número por 0 da {s}.",
  "t2v":"Comprueba multiplicando: {e} × {j} = {s}. La división deshace la multiplicación.",
  "t3v":"Pregunta: ¿por qué (−20) ÷ (−4) es positivo? (Porque 5 × (−4) = −20.)",
  "t4.share":"Deuda: {s} repartido entre {j} amigos es {e} cada uno.",
  "t4.div":"En la vida real: la pérdida media por día es un negativo dividido entre el número de días: {e}.",
  "t1k":"Empieza con {s} en fichas y añade {j}. Cada ficha verde + anula una roja − (un par cero) y quedan {e}.",
  "t2k":"Brahmagupta (628) escribió reglas para fortunas (positivos) y deudas (negativos), como: una deuda menos cero es una deuda; cero menos una deuda es una fortuna.",
  "t3k":"Valor absoluto: {e} está a {ab} del cero. Orden en la recta: más a la izquierda es menor, así que −7 < −3.",
  "t4.tokens":"Las fichas hacen visible la regla: sumar un negativo es quitar; aquí el resultado es {e}.",
  "q1m":"En la pizarra: calcula {s} × {j}.",
  "s1m":"los signos: iguales → positivo, distintos → negativo",
  "q1v":"En la pizarra: calcula {s} ÷ {j} y compruébalo multiplicando.",
  "s1z":"dividir entre cero no está definido",
  "a1z":"no está definido",
  "s1k":"se anulan {n} pares cero",
  "q5":"Ordena de menor a mayor: {l}.",
  "s5a":"en la recta numérica, más a la izquierda es menor",
  "q6":"Calcula {a} ÷ {b}.",
  "s6a":"busca el número que multiplicado por {b} da {a}; compruébalo con ×",
  "c.pairs":"se anulan {n} pares cero",
  "c.pattern":"patrón: el producto cambia en {d}",
  "c.zero":"no se divide entre 0",
  "c.signs":"signos iguales → +   distintos → −"
 },
 hi:{
  "name":"संख्या रेखा पर पूर्णांक",
  "fsub":"धनात्मक बदलाव रेखा पर ऊपर ले जाता है, ऋणात्मक बदलाव नीचे; किसी संख्या को घटाना = उसका विलोम जोड़ना",
  "idea":"शून्य संदर्भ बिंदु है (0 °C, भूतल, शून्य शेष, समुद्र तल)। उसके नीचे की संख्याएँ ऋणात्मक हैं, और हर बदलाव रेखा पर एक छलाँग है।",
  "p.s":"आरंभ","p.j":"बदलाव (+ ऊपर, − नीचे)",
  "ex.temp":"🌡️ रात और दोपहर का तापमान","ex.lift":"🛗 तहखाने तक लिफ्ट","ex.bank":"🏦 बैंक में जमा और निकासी","ex.sea":"🌊 समुद्र तल से ऊपर और नीचे",
  "temp.ls":"रात का तापमान","temp.lj":"दोपहर तक वृद्धि","temp.le":"दोपहर का तापमान","temp.z":"0 °C: पानी जमता है",
  "lift.ls":"आरंभिक मंज़िल","lift.lj":"कितनी मंज़िल चली","lift.le":"पहुँची मंज़िल","lift.z":"0: भूतल",
  "bank.ls":"पहले का शेष","bank.lj":"जमा (+) या निकासी (−)","bank.le":"बाद का शेष","bank.z":"शून्य शेष",
  "sea.ls":"आरंभिक ऊँचाई","sea.lj":"ऊपर (+) या गोता (−)","sea.le":"अंत की ऊँचाई","sea.z":"0 m: समुद्र तल",
  "v.ab":"शून्य से दूरी","v.opp":"अंत का विलोम","v.back":"वापस लाने वाला बदलाव",
  "t1u":"{s}{u} से शुरू कीजिए। {j} का बदलाव यानी रेखा पर {n} कदम ऊपर।",
  "t1d":"{s}{u} से शुरू कीजिए। {j} का बदलाव यानी रेखा पर {n} कदम नीचे।",
  "t2u":"{s} + {n} = {e}। धनात्मक संख्या जोड़ने पर ऊपर जाते हैं; रास्ते में शून्य पार हो सकता है।",
  "t2d":"{s} + ({j}) = {s} − {n} = {e}। ऋणात्मक संख्या जोड़ना घटाने के बराबर है।",
  "t3":"पूछिए: कौन सा बदलाव {e} को वापस {s} पर लाएगा? ({bj}) और {e} शून्य से कितनी दूर है? ({ab})",
  "t4.temp":"वास्तविक जीवन: मौसम समाचार में ऋणात्मक तापमान आते हैं; {s} °C से {e} °C तक बढ़ना {n} डिग्री है।",
  "t4.lift":"वास्तविक जीवन: लिफ्ट के बटन तहखानों को −1, −2 दिखाते हैं: वही संख्या रेखा, खड़ी हुई।",
  "t4.bank":"वास्तविक जीवन: शून्य से कम शेष का अर्थ है बैंक का पैसा बकाया है। यहाँ शेष {e} पर समाप्त होता है।",
  "t4.sea":"वास्तविक जीवन: नक्शे समुद्र तल से ऊँचाई को धनात्मक और गहराई को ऋणात्मक लिखते हैं। अंत बिंदु {e} m है।",
  "q1":"बोर्ड पर: {s} से शुरू करके {j} का बदलाव कीजिए। आप कहाँ पहुँचते हैं और वह शून्य से कितनी दूर है?",
  "s1b":"शून्य से दूरी = |{e}| = {ab}","a1":"अंत {e} पर; शून्य से {ab}",
  "q2":"रात में एक पहाड़ी कस्बे का तापमान {lo} °C था। दोपहर तक {hi} °C हो गया। तापमान कितने डिग्री बढ़ा?",
  "s2b":"ऋणात्मक संख्या घटाना उसके विलोम को जोड़ने के बराबर है।",
  "q3":"{e} का मान ज्ञात कीजिए।",
  "q4":"(−{m}) × {n} और (−{m}) × (−{n}) ज्ञात कीजिए।",
  "s4a":"ऋणात्मक × धनात्मक = ऋणात्मक: (−{m}) × {n} = {v}","s4b":"ऋणात्मक × ऋणात्मक = धनात्मक: (−{m}) × (−{n}) = {v}",
  "c.start":"आरंभ","c.end":"अंत","c.up":"{n} कदम ऊपर","c.down":"{n} कदम नीचे","c.rule":"a − b = a + (−b)",
  "ex.tokens":"🔴🟢 धनात्मक और ऋणात्मक टोकन",
  "ex.dive":"🤿 नीचे जाता गोताखोर (गुणा)",
  "ex.share":"🪙 कर्ज बाँटना (भाग)",
  "tokens.ls":"पहली संख्या",
  "tokens.lj":"जोड़ी गई संख्या",
  "tokens.le":"कुल",
  "tokens.z":"0: शून्य युग्म कट जाते हैं",
  "dive.ls":"हर सेकंड मीटर",
  "dive.lj":"सेकंड",
  "dive.le":"पहुँची गहराई",
  "dive.z":"0 m: सतह",
  "share.ls":"कर्ज",
  "share.lj":"दोस्त",
  "share.le":"हर हिस्सा",
  "share.z":"शून्य शेष",
  "p.op":"संक्रिया",
  "v.sign":"उत्तर का चिह्न",
  "zero":"शून्य",
  "negs":"ऋणात्मक",
  "poss":"धनात्मक",
  "t1m":"{s} × {j} = {e}। समान चिह्न से गुणनफल धनात्मक, भिन्न चिह्न से ऋणात्मक।",
  "t2m":"पैटर्न: गुणक में हर कदम नीचे जाने पर गुणनफल {d} बदलता है। पैटर्न को शून्य के पार बढ़ाने पर चिह्न नियम मिलते हैं: (−) × (+) = (−) और (−) × (−) = (+)।",
  "t3m":"ऋणात्मक संख्याओं के साथ भी गुण लागू: a × b = b × a, और a × (b + c) = a × b + a × c।",
  "t4.dive":"गोताखोर: हर सेकंड {s} m, {j} सेकंड तक, तो गोताखोर {e} m पर पहुँचता है।",
  "t4.mul":"वास्तविक जीवन: कई दिनों तक रोज़ बराबर घाटा ऋणात्मक × धनात्मक है: {e}।",
  "t1v":"{s} ÷ {j} = {e}। भाग में भी गुणा वाले चिह्न नियम लगते हैं।",
  "t1z":"{s} ÷ 0 का कोई उत्तर नहीं: किसी संख्या × 0 से {s} नहीं मिलता।",
  "t2v":"गुणा करके जाँचिए: {e} × {j} = {s}। भाग गुणा को उलट देता है।",
  "t3v":"पूछिए: (−20) ÷ (−4) धनात्मक क्यों है? (क्योंकि 5 × (−4) = −20।)",
  "t4.share":"कर्ज: {s} को {j} दोस्तों में बाँटने पर हर एक का {e}।",
  "t4.div":"वास्तविक जीवन: प्रतिदिन का औसत घाटा ऋणात्मक संख्या ÷ दिनों की संख्या है: {e}।",
  "t1k":"{s} को टोकनों में लेकर {j} जोड़िए। हर हरा + टोकन एक लाल − टोकन को काट देता है (शून्य युग्म), बचता है {e}।",
  "t2k":"ब्रह्मगुप्त (628 ई.) ने धन (धनात्मक) और ऋण (ऋणात्मक) के नियम लिखे, जैसे: ऋण में से शून्य घटाने पर ऋण; शून्य में से ऋण घटाने पर धन।",
  "t3k":"निरपेक्ष मान: {e} शून्य से {ab} दूर है। रेखा पर क्रम: जितना बाएँ, उतना छोटा, इसलिए −7 < −3।",
  "t4.tokens":"टोकन नियम को दिखाते हैं: ऋणात्मक जोड़ना घटाना है; यहाँ उत्तर {e} है।",
  "q1m":"बोर्ड पर: {s} × {j} निकालिए।",
  "s1m":"चिह्न: समान → धनात्मक, भिन्न → ऋणात्मक",
  "q1v":"बोर्ड पर: {s} ÷ {j} निकालिए और गुणा करके जाँचिए।",
  "s1z":"शून्य से भाग परिभाषित नहीं",
  "a1z":"परिभाषित नहीं",
  "s1k":"{n} शून्य युग्म कटते हैं",
  "q5":"छोटे से बड़े क्रम में लिखिए: {l}।",
  "s5a":"संख्या रेखा पर जितना बाएँ, उतना छोटा",
  "q6":"{a} ÷ {b} निकालिए।",
  "s6a":"वह संख्या खोजिए जिसे {b} से गुणा करने पर {a} मिले; × से जाँचिए",
  "c.pairs":"{n} शून्य युग्म कटे",
  "c.pattern":"पैटर्न: गुणनफल {d} बदलता है",
  "c.zero":"0 से भाग नहीं",
  "c.signs":"समान चिह्न → +   भिन्न चिह्न → −"
 },
 te:{
  "name":"సంఖ్యా రేఖపై పూర్ణాంకాలు",
  "fsub":"ధన మార్పు రేఖపై పైకి, ఋణ మార్పు కిందికి తీసుకెళ్తుంది; ఒక సంఖ్యను తీసివేయడం = దాని వ్యతిరేక సంఖ్యను కూడటం",
  "idea":"సున్నా ఆధార బిందువు (0 °C, నేల అంతస్తు, సున్నా నిల్వ, సముద్ర మట్టం). దాని కింది సంఖ్యలు ఋణాత్మకం, ప్రతి మార్పు రేఖపై ఒక దూకుడు.",
  "p.s":"ప్రారంభం","p.j":"మార్పు (+ పైకి, − కిందికి)",
  "ex.temp":"🌡️ రాత్రి, మధ్యాహ్నం ఉష్ణోగ్రత","ex.lift":"🛗 సెల్లార్‌కు లిఫ్ట్","ex.bank":"🏦 బ్యాంకులో జమ, ఉపసంహరణ","ex.sea":"🌊 సముద్ర మట్టానికి పైన, కింద",
  "temp.ls":"రాత్రి ఉష్ణోగ్రత","temp.lj":"మధ్యాహ్నానికి పెరుగుదల","temp.le":"మధ్యాహ్నం ఉష్ణోగ్రత","temp.z":"0 °C: నీరు గడ్డకడుతుంది",
  "lift.ls":"మొదటి అంతస్తు","lift.lj":"కదిలిన అంతస్తులు","lift.le":"చేరిన అంతస్తు","lift.z":"0: నేల అంతస్తు",
  "bank.ls":"ముందు నిల్వ","bank.lj":"జమ (+) లేదా ఉపసంహరణ (−)","bank.le":"తర్వాత నిల్వ","bank.z":"సున్నా నిల్వ",
  "sea.ls":"మొదటి ఎత్తు","sea.lj":"పైకి (+) లేదా మునక (−)","sea.le":"చివరి ఎత్తు","sea.z":"0 m: సముద్ర మట్టం",
  "v.ab":"సున్నా నుండి దూరం","v.opp":"చివరి సంఖ్యకు వ్యతిరేకం","v.back":"వెనక్కి తెచ్చే మార్పు",
  "t1u":"{s}{u} వద్ద మొదలుపెట్టండి. {j} మార్పు అంటే రేఖపై {n} అడుగులు పైకి.",
  "t1d":"{s}{u} వద్ద మొదలుపెట్టండి. {j} మార్పు అంటే రేఖపై {n} అడుగులు కిందికి.",
  "t2u":"{s} + {n} = {e}. ధన సంఖ్యను కూడితే పైకి వెళ్తాం; దారిలో సున్నాను దాటవచ్చు.",
  "t2d":"{s} + ({j}) = {s} − {n} = {e}. ఋణ సంఖ్యను కూడటం తీసివేయడంతో సమానం.",
  "t3":"అడగండి: ఏ మార్పు {e}ని తిరిగి {s}కు తెస్తుంది? ({bj}) {e} సున్నా నుండి ఎంత దూరం? ({ab})",
  "t4.temp":"నిజ జీవితంలో: వాతావరణ వార్తల్లో ఋణ ఉష్ణోగ్రతలు వస్తాయి; {s} °C నుండి {e} °C కు పెరగడం {n} డిగ్రీలు.",
  "t4.lift":"నిజ జీవితంలో: లిఫ్ట్ బటన్లు సెల్లార్లను −1, −2 గా చూపిస్తాయి: నిలువుగా నిలబడిన అదే సంఖ్యా రేఖ.",
  "t4.bank":"నిజ జీవితంలో: సున్నా కంటే తక్కువ నిల్వ అంటే బ్యాంకుకు డబ్బు బాకీ ఉంది. ఇక్కడ నిల్వ {e} వద్ద ముగుస్తుంది.",
  "t4.sea":"నిజ జీవితంలో: పటాల్లో సముద్ర మట్టానికి పైన ఎత్తు ధనాత్మకం, కింద లోతు ఋణాత్మకం. చివరి బిందువు {e} m.",
  "q1":"బోర్డుపై: {s} వద్ద మొదలుపెట్టి {j} మార్పు చేయండి. ఎక్కడ ఆగుతారు, అది సున్నా నుండి ఎంత దూరం?",
  "s1b":"సున్నా నుండి దూరం = |{e}| = {ab}","a1":"చివర {e}; సున్నా నుండి {ab}",
  "q2":"రాత్రి ఒక కొండ పట్టణం ఉష్ణోగ్రత {lo} °C. మధ్యాహ్నానికి {hi} °C అయింది. ఎన్ని డిగ్రీలు పెరిగింది?",
  "s2b":"ఋణ సంఖ్యను తీసివేయడం దాని వ్యతిరేక సంఖ్యను కూడటంతో సమానం.",
  "q3":"{e} విలువ కనుగొనండి.",
  "q4":"(−{m}) × {n}, (−{m}) × (−{n}) కనుగొనండి.",
  "s4a":"ఋణ × ధన = ఋణ: (−{m}) × {n} = {v}","s4b":"ఋణ × ఋణ = ధన: (−{m}) × (−{n}) = {v}",
  "c.start":"ప్రారంభం","c.end":"ముగింపు","c.up":"{n} అడుగులు పైకి","c.down":"{n} అడుగులు కిందికి","c.rule":"a − b = a + (−b)",
  "ex.tokens":"🔴🟢 ధన, ఋణ టోకెన్లు",
  "ex.dive":"🤿 కిందికి వెళ్తున్న డైవర్ (గుణకారం)",
  "ex.share":"🪙 అప్పు పంచడం (భాగహారం)",
  "tokens.ls":"మొదటి సంఖ్య",
  "tokens.lj":"కలిపిన సంఖ్య",
  "tokens.le":"మొత్తం",
  "tokens.z":"0: సున్నా జతలు రద్దవుతాయి",
  "dive.ls":"ప్రతి సెకను మీటర్లు",
  "dive.lj":"సెకన్లు",
  "dive.le":"చేరిన లోతు",
  "dive.z":"0 m: ఉపరితలం",
  "share.ls":"అప్పు",
  "share.lj":"స్నేహితులు",
  "share.le":"ఒక్కొక్కరి వాటా",
  "share.z":"సున్నా నిల్వ",
  "p.op":"ప్రక్రియ",
  "v.sign":"జవాబు గుర్తు",
  "zero":"సున్నా",
  "negs":"ఋణం",
  "poss":"ధనం",
  "t1m":"{s} × {j} = {e}. ఒకే గుర్తులు ధన లబ్ధం, వేర్వేరు గుర్తులు ఋణ లబ్ధం ఇస్తాయి.",
  "t2m":"అమరిక: గుణకంలో ప్రతి అడుగు తగ్గితే లబ్ధం {d} మారుతుంది. సున్నా దాటి కొనసాగిస్తే గుర్తు నియమాలు వస్తాయి: (−) × (+) = (−), (−) × (−) = (+).",
  "t3m":"ఋణ సంఖ్యలతోనూ ధర్మాలు వర్తిస్తాయి: a × b = b × a, a × (b + c) = a × b + a × c.",
  "t4.dive":"డైవర్: ప్రతి సెకను {s} m చొప్పున {j} సెకన్లు, డైవర్ {e} m వద్ద ఉంటాడు.",
  "t4.mul":"నిజ జీవితంలో: చాలా రోజులు రోజూ ఒకే నష్టం అంటే ఋణం × ధనం: {e}.",
  "t1v":"{s} ÷ {j} = {e}. భాగహారం కూడా గుణకారం గుర్తు నియమాలనే పాటిస్తుంది.",
  "t1z":"{s} ÷ 0 కి జవాబు లేదు: ఏ సంఖ్య × 0 అయినా {s} రాదు.",
  "t2v":"గుణించి సరిచూడండి: {e} × {j} = {s}. భాగహారం గుణకారాన్ని తిరగదోడుతుంది.",
  "t3v":"అడగండి: (−20) ÷ (−4) ఎందుకు ధనం? (ఎందుకంటే 5 × (−4) = −20.)",
  "t4.share":"అప్పు: {s} ను {j} మంది స్నేహితులకు పంచితే ఒక్కొక్కరికి {e}.",
  "t4.div":"నిజ జీవితంలో: రోజుకు సగటు నష్టం = ఋణ సంఖ్య ÷ రోజుల సంఖ్య: {e}.",
  "t1k":"{s} ను టోకెన్లుగా తీసుకొని {j} కలపండి. ప్రతి ఆకుపచ్చ + టోకెన్ ఒక ఎరుపు − టోకెన్‌ను రద్దు చేస్తుంది (సున్నా జత), మిగిలేది {e}.",
  "t2k":"బ్రహ్మగుప్తుడు (క్రీ.శ. 628) ధనం (ధన సంఖ్యలు), ఋణం (ఋణ సంఖ్యలు) కోసం నియమాలు రాశాడు: ఋణం నుంచి సున్నా తీస్తే ఋణం; సున్నా నుంచి ఋణం తీస్తే ధనం.",
  "t3k":"పరమ మూల్యం: {e} సున్నా నుంచి {ab} దూరం. రేఖపై క్రమం: ఎంత ఎడమైతే అంత చిన్నది, కాబట్టి −7 < −3.",
  "t4.tokens":"టోకెన్లు నియమాన్ని కనిపించేలా చేస్తాయి: ఋణం కలపడం అంటే తీసివేయడం; ఇక్కడ జవాబు {e}.",
  "q1m":"బోర్డుపై: {s} × {j} లెక్కించండి.",
  "s1m":"గుర్తులు: ఒకటే → ధనం, వేరు → ఋణం",
  "q1v":"బోర్డుపై: {s} ÷ {j} లెక్కించి, గుణించి సరిచూడండి.",
  "s1z":"సున్నాతో భాగహారం నిర్వచించబడలేదు",
  "a1z":"నిర్వచించబడలేదు",
  "s1k":"{n} సున్నా జతలు రద్దవుతాయి",
  "q5":"చిన్నది నుంచి పెద్దది క్రమంలో రాయండి: {l}.",
  "s5a":"సంఖ్యా రేఖపై ఎంత ఎడమైతే అంత చిన్నది",
  "q6":"{a} ÷ {b} లెక్కించండి.",
  "s6a":"{b} తో గుణిస్తే {a} వచ్చే సంఖ్య కనుగొనండి; × తో సరిచూడండి",
  "c.pairs":"{n} సున్నా జతలు రద్దు",
  "c.pattern":"అమరిక: లబ్ధం {d} మారుతుంది",
  "c.zero":"0 తో భాగించలేం",
  "c.signs":"ఒకే గుర్తులు → +   వేరు గుర్తులు → −"
 },
 ta:{
  "name":"எண் கோட்டில் முழுக்கள்",
  "fsub":"நேர் மாற்றம் கோட்டில் மேலே, குறை மாற்றம் கீழே நகர்த்தும்; ஒரு எண்ணைக் கழிப்பது = அதன் எதிர் எண்ணைக் கூட்டுவது",
  "idea":"பூஜ்ஜியமே குறிப்புப் புள்ளி (0 °C, தரைத் தளம், பூஜ்ஜிய இருப்பு, கடல் மட்டம்). அதற்குக் கீழுள்ள எண்கள் குறை எண்கள்; ஒவ்வொரு மாற்றமும் கோட்டில் ஒரு தாவல்.",
  "p.s":"தொடக்கம்","p.j":"மாற்றம் (+ மேலே, − கீழே)",
  "ex.temp":"🌡️ இரவு, நண்பகல் வெப்பநிலை","ex.lift":"🛗 அடித்தளத்திற்கு மின்தூக்கி","ex.bank":"🏦 வங்கியில் வைப்பு, எடுப்பு","ex.sea":"🌊 கடல் மட்டத்திற்கு மேலும் கீழும்",
  "temp.ls":"இரவு வெப்பநிலை","temp.lj":"நண்பகல் வரை உயர்வு","temp.le":"நண்பகல் வெப்பநிலை","temp.z":"0 °C: நீர் உறைகிறது",
  "lift.ls":"தொடக்கத் தளம்","lift.lj":"நகர்ந்த தளங்கள்","lift.le":"சேர்ந்த தளம்","lift.z":"0: தரைத் தளம்",
  "bank.ls":"முன் இருப்பு","bank.lj":"வைப்பு (+) அல்லது எடுப்பு (−)","bank.le":"பின் இருப்பு","bank.z":"பூஜ்ஜிய இருப்பு",
  "sea.ls":"தொடக்க உயரம்","sea.lj":"ஏற்றம் (+) அல்லது மூழ்கல் (−)","sea.le":"இறுதி உயரம்","sea.z":"0 m: கடல் மட்டம்",
  "v.ab":"பூஜ்ஜியத்திலிருந்து தொலைவு","v.opp":"இறுதி எண்ணின் எதிர்","v.back":"திரும்பக் கொண்டுவரும் மாற்றம்",
  "t1u":"{s}{u}-இல் தொடங்குக. {j} மாற்றம் என்றால் கோட்டில் {n} படிகள் மேலே.",
  "t1d":"{s}{u}-இல் தொடங்குக. {j} மாற்றம் என்றால் கோட்டில் {n} படிகள் கீழே.",
  "t2u":"{s} + {n} = {e}. நேர் எண்ணைக் கூட்டினால் மேலே செல்கிறோம்; வழியில் பூஜ்ஜியத்தைக் கடக்கலாம்.",
  "t2d":"{s} + ({j}) = {s} − {n} = {e}. குறை எண்ணைக் கூட்டுவது கழிப்பதற்குச் சமம்.",
  "t3":"கேளுங்கள்: எந்த மாற்றம் {e}-ஐ மீண்டும் {s}-க்குக் கொண்டுவரும்? ({bj}) {e} பூஜ்ஜியத்திலிருந்து எவ்வளவு தொலைவு? ({ab})",
  "t4.temp":"நிஜ வாழ்வில்: வானிலை அறிக்கைகளில் குறை வெப்பநிலைகள் வரும்; {s} °C-இலிருந்து {e} °C-க்கு உயர்வது {n} டிகிரி.",
  "t4.lift":"நிஜ வாழ்வில்: மின்தூக்கிப் பொத்தான்கள் அடித்தளங்களை −1, −2 எனக் காட்டுகின்றன: நிமிர்ந்து நிற்கும் அதே எண் கோடு.",
  "t4.bank":"நிஜ வாழ்வில்: பூஜ்ஜியத்திற்குக் கீழ் இருப்பு என்றால் வங்கிக்குப் பணம் கடன். இங்கே இருப்பு {e}-இல் முடிகிறது.",
  "t4.sea":"நிஜ வாழ்வில்: வரைபடங்கள் கடல் மட்டத்திற்கு மேல் உயரத்தை நேர் எண்ணாகவும் கீழ் ஆழத்தைக் குறை எண்ணாகவும் தருகின்றன. இறுதிப் புள்ளி {e} m.",
  "q1":"பலகையில்: {s}-இல் தொடங்கி {j} மாற்றம் செய்க. எங்கே முடிகிறீர்கள், அது பூஜ்ஜியத்திலிருந்து எவ்வளவு தொலைவு?",
  "s1b":"பூஜ்ஜியத்திலிருந்து தொலைவு = |{e}| = {ab}","a1":"முடிவு {e}; பூஜ்ஜியத்திலிருந்து {ab}",
  "q2":"இரவில் ஒரு மலை ஊரின் வெப்பநிலை {lo} °C. நண்பகலில் {hi} °C ஆனது. எத்தனை டிகிரி உயர்ந்தது?",
  "s2b":"குறை எண்ணைக் கழிப்பது அதன் எதிர் எண்ணைக் கூட்டுவதற்குச் சமம்.",
  "q3":"{e} மதிப்பைக் காண்க.",
  "q4":"(−{m}) × {n}, (−{m}) × (−{n}) காண்க.",
  "s4a":"குறை × நேர் = குறை: (−{m}) × {n} = {v}","s4b":"குறை × குறை = நேர்: (−{m}) × (−{n}) = {v}",
  "c.start":"தொடக்கம்","c.end":"முடிவு","c.up":"{n} படிகள் மேலே","c.down":"{n} படிகள் கீழே","c.rule":"a − b = a + (−b)",
  "ex.tokens":"🔴🟢 நேர், குறை வில்லைகள்",
  "ex.dive":"🤿 கீழே இறங்கும் மூழ்காளர் (பெருக்கல்)",
  "ex.share":"🪙 கடனைப் பகிர்தல் (வகுத்தல்)",
  "tokens.ls":"முதல் எண்",
  "tokens.lj":"சேர்த்த எண்",
  "tokens.le":"மொத்தம்",
  "tokens.z":"0: பூஜ்ஜிய ஜோடிகள் நீங்கும்",
  "dive.ls":"ஒவ்வொரு வினாடியும் மீட்டர்",
  "dive.lj":"வினாடிகள்",
  "dive.le":"அடைந்த ஆழம்",
  "dive.z":"0 m: மேற்பரப்பு",
  "share.ls":"கடன்",
  "share.lj":"நண்பர்கள்",
  "share.le":"ஒவ்வொருவர் பங்கு",
  "share.z":"பூஜ்ஜிய இருப்பு",
  "p.op":"செயல்",
  "v.sign":"விடையின் குறி",
  "zero":"பூஜ்ஜியம்",
  "negs":"குறை",
  "poss":"நேர்",
  "t1m":"{s} × {j} = {e}. ஒரே குறிகள் நேர் பெருக்கற்பலன், வேறு குறிகள் குறைப் பெருக்கற்பலன் தரும்.",
  "t2m":"அமைப்பு: பெருக்கியில் ஒவ்வொரு படி குறையும்போதும் பெருக்கற்பலன் {d} மாறுகிறது. பூஜ்ஜியத்தைத் தாண்டித் தொடர்ந்தால் குறி விதிகள் கிடைக்கும்: (−) × (+) = (−), (−) × (−) = (+).",
  "t3m":"குறை எண்களுக்கும் பண்புகள் பொருந்தும்: a × b = b × a, a × (b + c) = a × b + a × c.",
  "t4.dive":"மூழ்காளர்: ஒவ்வொரு வினாடியும் {s} m வீதம் {j} வினாடிகள், மூழ்காளர் {e} m இல் இருப்பார்.",
  "t4.mul":"நிஜ வாழ்வில்: பல நாள்கள் தினமும் ஒரே இழப்பு என்பது குறை × நேர்: {e}.",
  "t1v":"{s} ÷ {j} = {e}. வகுத்தலும் பெருக்கலின் குறி விதிகளையே பின்பற்றுகிறது.",
  "t1z":"{s} ÷ 0 க்கு விடை இல்லை: எந்த எண் × 0 உம் {s} தராது.",
  "t2v":"பெருக்கிச் சரிபாருங்கள்: {e} × {j} = {s}. வகுத்தல் பெருக்கலைத் திருப்புகிறது.",
  "t3v":"கேளுங்கள்: (−20) ÷ (−4) ஏன் நேர்? (ஏனெனில் 5 × (−4) = −20.)",
  "t4.share":"கடன்: {s} ஐ {j} நண்பர்கள் பகிர்ந்தால் ஒவ்வொருவருக்கும் {e}.",
  "t4.div":"நிஜ வாழ்வில்: நாள் சராசரி இழப்பு = குறை எண் ÷ நாள்களின் எண்ணிக்கை: {e}.",
  "t1k":"{s} ஐ வில்லைகளாக எடுத்து {j} சேருங்கள். ஒவ்வொரு பச்சை + வில்லையும் ஒரு சிவப்பு − வில்லையை நீக்குகிறது (பூஜ்ஜிய ஜோடி); மீதம் {e}.",
  "t2k":"பிரம்மகுப்தர் (கி.பி. 628) செல்வம் (நேர்), கடன் (குறை) ஆகியவற்றுக்கு விதிகள் எழுதினார்: கடனிலிருந்து பூஜ்ஜியம் கழித்தால் கடன்; பூஜ்ஜியத்திலிருந்து கடன் கழித்தால் செல்வம்.",
  "t3k":"தனி மதிப்பு: {e} பூஜ்ஜியத்திலிருந்து {ab} தொலைவு. கோட்டில் வரிசை: இடப்புறம் போகப் போகச் சிறியது, எனவே −7 < −3.",
  "t4.tokens":"வில்லைகள் விதியைக் காட்டுகின்றன: குறை எண்ணைக் கூட்டுவது கழிப்பதே; இங்கே விடை {e}.",
  "q1m":"பலகையில்: {s} × {j} ஐக் கணக்கிடுக.",
  "s1m":"குறிகள்: ஒன்றே → நேர், வேறு → குறை",
  "q1v":"பலகையில்: {s} ÷ {j} ஐக் கணக்கிட்டுப் பெருக்கிச் சரிபார்க்கவும்.",
  "s1z":"பூஜ்ஜியத்தால் வகுத்தல் வரையறுக்கப்படவில்லை",
  "a1z":"வரையறுக்கப்படவில்லை",
  "s1k":"{n} பூஜ்ஜிய ஜோடிகள் நீங்கும்",
  "q5":"சிறியதிலிருந்து பெரியது வரை வரிசைப்படுத்துக: {l}.",
  "s5a":"எண்கோட்டில் இடப்புறம் போகப் போகச் சிறியது",
  "q6":"{a} ÷ {b} ஐக் கணக்கிடுக.",
  "s6a":"{b} ஆல் பெருக்கினால் {a} தரும் எண்ணைக் காண்க; × கொண்டு சரிபார்",
  "c.pairs":"{n} பூஜ்ஜிய ஜோடிகள் நீங்கின",
  "c.pattern":"அமைப்பு: பெருக்கற்பலன் {d} மாறுகிறது",
  "c.zero":"0 ஆல் வகுக்க முடியாது",
  "c.signs":"ஒரே குறி → +   வேறு குறி → −"
 },
 kn:{
  "name":"ಸಂಖ್ಯಾ ರೇಖೆಯ ಮೇಲೆ ಪೂರ್ಣಾಂಕಗಳು",
  "fsub":"ಧನ ಬದಲಾವಣೆ ರೇಖೆಯಲ್ಲಿ ಮೇಲೆ, ಋಣ ಬದಲಾವಣೆ ಕೆಳಗೆ ಒಯ್ಯುತ್ತದೆ; ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ಕಳೆಯುವುದು = ಅದರ ವಿರುದ್ಧ ಸಂಖ್ಯೆಯನ್ನು ಕೂಡಿಸುವುದು",
  "idea":"ಸೊನ್ನೆಯೇ ಆಧಾರ ಬಿಂದು (0 °C, ನೆಲ ಮಹಡಿ, ಸೊನ್ನೆ ಶಿಲ್ಕು, ಸಮುದ್ರ ಮಟ್ಟ). ಅದರ ಕೆಳಗಿನ ಸಂಖ್ಯೆಗಳು ಋಣ; ಪ್ರತಿ ಬದಲಾವಣೆ ರೇಖೆಯ ಮೇಲೆ ಒಂದು ಜಿಗಿತ.",
  "p.s":"ಆರಂಭ","p.j":"ಬದಲಾವಣೆ (+ ಮೇಲೆ, − ಕೆಳಗೆ)",
  "ex.temp":"🌡️ ರಾತ್ರಿ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ತಾಪಮಾನ","ex.lift":"🛗 ನೆಲಮಾಳಿಗೆಗೆ ಲಿಫ್ಟ್","ex.bank":"🏦 ಬ್ಯಾಂಕ್ ಜಮೆ ಮತ್ತು ಹಿಂಪಡೆತ","ex.sea":"🌊 ಸಮುದ್ರ ಮಟ್ಟದ ಮೇಲೆ ಮತ್ತು ಕೆಳಗೆ",
  "temp.ls":"ರಾತ್ರಿಯ ತಾಪಮಾನ","temp.lj":"ಮಧ್ಯಾಹ್ನದವರೆಗೆ ಏರಿಕೆ","temp.le":"ಮಧ್ಯಾಹ್ನದ ತಾಪಮಾನ","temp.z":"0 °C: ನೀರು ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ",
  "lift.ls":"ಆರಂಭದ ಮಹಡಿ","lift.lj":"ಚಲಿಸಿದ ಮಹಡಿಗಳು","lift.le":"ತಲುಪಿದ ಮಹಡಿ","lift.z":"0: ನೆಲ ಮಹಡಿ",
  "bank.ls":"ಮೊದಲಿನ ಶಿಲ್ಕು","bank.lj":"ಜಮೆ (+) ಅಥವಾ ಹಿಂಪಡೆತ (−)","bank.le":"ನಂತರದ ಶಿಲ್ಕು","bank.z":"ಸೊನ್ನೆ ಶಿಲ್ಕು",
  "sea.ls":"ಆರಂಭದ ಎತ್ತರ","sea.lj":"ಏರಿಕೆ (+) ಅಥವಾ ಮುಳುಗು (−)","sea.le":"ಕೊನೆಯ ಎತ್ತರ","sea.z":"0 m: ಸಮುದ್ರ ಮಟ್ಟ",
  "v.ab":"ಸೊನ್ನೆಯಿಂದ ದೂರ","v.opp":"ಕೊನೆಯ ಸಂಖ್ಯೆಯ ವಿರುದ್ಧ","v.back":"ಹಿಂದಕ್ಕೆ ತರುವ ಬದಲಾವಣೆ",
  "t1u":"{s}{u} ನಿಂದ ಆರಂಭಿಸಿ. {j} ಬದಲಾವಣೆ ಎಂದರೆ ರೇಖೆಯಲ್ಲಿ {n} ಹೆಜ್ಜೆ ಮೇಲೆ.",
  "t1d":"{s}{u} ನಿಂದ ಆರಂಭಿಸಿ. {j} ಬದಲಾವಣೆ ಎಂದರೆ ರೇಖೆಯಲ್ಲಿ {n} ಹೆಜ್ಜೆ ಕೆಳಗೆ.",
  "t2u":"{s} + {n} = {e}. ಧನ ಸಂಖ್ಯೆ ಕೂಡಿಸಿದರೆ ಮೇಲೆ ಹೋಗುತ್ತೇವೆ; ದಾರಿಯಲ್ಲಿ ಸೊನ್ನೆಯನ್ನು ದಾಟಬಹುದು.",
  "t2d":"{s} + ({j}) = {s} − {n} = {e}. ಋಣ ಸಂಖ್ಯೆ ಕೂಡಿಸುವುದು ಕಳೆಯುವುದಕ್ಕೆ ಸಮ.",
  "t3":"ಕೇಳಿ: ಯಾವ ಬದಲಾವಣೆ {e} ಅನ್ನು ಮತ್ತೆ {s} ಗೆ ತರುತ್ತದೆ? ({bj}) {e} ಸೊನ್ನೆಯಿಂದ ಎಷ್ಟು ದೂರ? ({ab})",
  "t4.temp":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಹವಾಮಾನ ವರದಿಗಳಲ್ಲಿ ಋಣ ತಾಪಮಾನಗಳು ಬರುತ್ತವೆ; {s} °C ನಿಂದ {e} °C ಗೆ ಏರಿಕೆ {n} ಡಿಗ್ರಿ.",
  "t4.lift":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಲಿಫ್ಟ್ ಗುಂಡಿಗಳು ನೆಲಮಾಳಿಗೆಗಳನ್ನು −1, −2 ಎಂದು ತೋರಿಸುತ್ತವೆ: ನಿಂತಿರುವ ಅದೇ ಸಂಖ್ಯಾ ರೇಖೆ.",
  "t4.bank":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಸೊನ್ನೆಗಿಂತ ಕಡಿಮೆ ಶಿಲ್ಕು ಎಂದರೆ ಬ್ಯಾಂಕಿಗೆ ಹಣ ಬಾಕಿ ಇದೆ. ಇಲ್ಲಿ ಶಿಲ್ಕು {e} ನಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.",
  "t4.sea":"ನಿಜ ಜೀವನದಲ್ಲಿ: ನಕ್ಷೆಗಳು ಸಮುದ್ರ ಮಟ್ಟದ ಮೇಲಿನ ಎತ್ತರವನ್ನು ಧನ ಮತ್ತು ಕೆಳಗಿನ ಆಳವನ್ನು ಋಣ ಎಂದು ಕೊಡುತ್ತವೆ. ಕೊನೆಯ ಬಿಂದು {e} m.",
  "q1":"ಫಲಕದಲ್ಲಿ: {s} ನಿಂದ ಆರಂಭಿಸಿ {j} ಬದಲಾವಣೆ ಮಾಡಿ. ಎಲ್ಲಿ ತಲುಪುತ್ತೀರಿ, ಅದು ಸೊನ್ನೆಯಿಂದ ಎಷ್ಟು ದೂರ?",
  "s1b":"ಸೊನ್ನೆಯಿಂದ ದೂರ = |{e}| = {ab}","a1":"ಕೊನೆ {e}; ಸೊನ್ನೆಯಿಂದ {ab}",
  "q2":"ರಾತ್ರಿ ಒಂದು ಗುಡ್ಡದ ಊರಿನ ತಾಪಮಾನ {lo} °C. ಮಧ್ಯಾಹ್ನಕ್ಕೆ {hi} °C ಆಯಿತು. ಎಷ್ಟು ಡಿಗ್ರಿ ಏರಿತು?",
  "s2b":"ಋಣ ಸಂಖ್ಯೆಯನ್ನು ಕಳೆಯುವುದು ಅದರ ವಿರುದ್ಧ ಸಂಖ್ಯೆಯನ್ನು ಕೂಡಿಸುವುದಕ್ಕೆ ಸಮ.",
  "q3":"{e} ಬೆಲೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"(−{m}) × {n} ಮತ್ತು (−{m}) × (−{n}) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"ಋಣ × ಧನ = ಋಣ: (−{m}) × {n} = {v}","s4b":"ಋಣ × ಋಣ = ಧನ: (−{m}) × (−{n}) = {v}",
  "c.start":"ಆರಂಭ","c.end":"ಕೊನೆ","c.up":"{n} ಹೆಜ್ಜೆ ಮೇಲೆ","c.down":"{n} ಹೆಜ್ಜೆ ಕೆಳಗೆ","c.rule":"a − b = a + (−b)",
  "ex.tokens":"🔴🟢 ಧನ ಮತ್ತು ಋಣ ಟೋಕನ್‌ಗಳು",
  "ex.dive":"🤿 ಕೆಳಗೆ ಇಳಿಯುವ ಮುಳುಗುಗಾರ (ಗುಣಾಕಾರ)",
  "ex.share":"🪙 ಸಾಲ ಹಂಚಿಕೆ (ಭಾಗಾಕಾರ)",
  "tokens.ls":"ಮೊದಲ ಸಂಖ್ಯೆ",
  "tokens.lj":"ಕೂಡಿಸಿದ ಸಂಖ್ಯೆ",
  "tokens.le":"ಒಟ್ಟು",
  "tokens.z":"0: ಶೂನ್ಯ ಜೋಡಿಗಳು ರದ್ದಾಗುತ್ತವೆ",
  "dive.ls":"ಪ್ರತಿ ಸೆಕೆಂಡ್ ಮೀಟರ್",
  "dive.lj":"ಸೆಕೆಂಡುಗಳು",
  "dive.le":"ತಲುಪಿದ ಆಳ",
  "dive.z":"0 m: ಮೇಲ್ಮೈ",
  "share.ls":"ಸಾಲ",
  "share.lj":"ಗೆಳೆಯರು",
  "share.le":"ಪ್ರತಿ ಪಾಲು",
  "share.z":"ಶೂನ್ಯ ಬಾಕಿ",
  "p.op":"ಕ್ರಿಯೆ",
  "v.sign":"ಉತ್ತರದ ಚಿಹ್ನೆ",
  "zero":"ಸೊನ್ನೆ",
  "negs":"ಋಣ",
  "poss":"ಧನ",
  "t1m":"{s} × {j} = {e}. ಒಂದೇ ಚಿಹ್ನೆಗಳು ಧನ ಗುಣಲಬ್ಧ, ಬೇರೆ ಚಿಹ್ನೆಗಳು ಋಣ ಗುಣಲಬ್ಧ ಕೊಡುತ್ತವೆ.",
  "t2m":"ಮಾದರಿ: ಗುಣಕದಲ್ಲಿ ಪ್ರತಿ ಹೆಜ್ಜೆ ಕಡಿಮೆಯಾದಾಗ ಗುಣಲಬ್ಧ {d} ಬದಲಾಗುತ್ತದೆ. ಸೊನ್ನೆ ದಾಟಿ ಮುಂದುವರಿಸಿದರೆ ಚಿಹ್ನೆ ನಿಯಮಗಳು ಸಿಗುತ್ತವೆ: (−) × (+) = (−), (−) × (−) = (+).",
  "t3m":"ಋಣ ಸಂಖ್ಯೆಗಳಿಗೂ ಗುಣಗಳು ಅನ್ವಯ: a × b = b × a, a × (b + c) = a × b + a × c.",
  "t4.dive":"ಮುಳುಗುಗಾರ: ಪ್ರತಿ ಸೆಕೆಂಡ್ {s} m ನಂತೆ {j} ಸೆಕೆಂಡು, ಮುಳುಗುಗಾರ {e} m ನಲ್ಲಿರುತ್ತಾನೆ.",
  "t4.mul":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಹಲವು ದಿನ ದಿನವೂ ಒಂದೇ ನಷ್ಟ ಎಂದರೆ ಋಣ × ಧನ: {e}.",
  "t1v":"{s} ÷ {j} = {e}. ಭಾಗಾಕಾರವೂ ಗುಣಾಕಾರದ ಚಿಹ್ನೆ ನಿಯಮಗಳನ್ನೇ ಪಾಲಿಸುತ್ತದೆ.",
  "t1z":"{s} ÷ 0 ಗೆ ಉತ್ತರವಿಲ್ಲ: ಯಾವ ಸಂಖ್ಯೆ × 0 ಕೂಡ {s} ಕೊಡುವುದಿಲ್ಲ.",
  "t2v":"ಗುಣಿಸಿ ಪರಿಶೀಲಿಸಿ: {e} × {j} = {s}. ಭಾಗಾಕಾರ ಗುಣಾಕಾರವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.",
  "t3v":"ಕೇಳಿ: (−20) ÷ (−4) ಏಕೆ ಧನ? (ಏಕೆಂದರೆ 5 × (−4) = −20.)",
  "t4.share":"ಸಾಲ: {s} ಅನ್ನು {j} ಗೆಳೆಯರು ಹಂಚಿದರೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {e}.",
  "t4.div":"ನಿಜ ಜೀವನದಲ್ಲಿ: ದಿನದ ಸರಾಸರಿ ನಷ್ಟ = ಋಣ ಸಂಖ್ಯೆ ÷ ದಿನಗಳ ಸಂಖ್ಯೆ: {e}.",
  "t1k":"{s} ಅನ್ನು ಟೋಕನ್‌ಗಳಾಗಿ ತೆಗೆದು {j} ಕೂಡಿಸಿ. ಪ್ರತಿ ಹಸಿರು + ಟೋಕನ್ ಒಂದು ಕೆಂಪು − ಟೋಕನ್ ಅನ್ನು ರದ್ದು ಮಾಡುತ್ತದೆ (ಶೂನ್ಯ ಜೋಡಿ); ಉಳಿಯುವುದು {e}.",
  "t2k":"ಬ್ರಹ್ಮಗುಪ್ತ (ಕ್ರಿ.ಶ. 628) ಧನ (ಧನ ಸಂಖ್ಯೆ) ಮತ್ತು ಋಣ (ಋಣ ಸಂಖ್ಯೆ) ನಿಯಮಗಳನ್ನು ಬರೆದರು: ಋಣದಿಂದ ಸೊನ್ನೆ ಕಳೆದರೆ ಋಣ; ಸೊನ್ನೆಯಿಂದ ಋಣ ಕಳೆದರೆ ಧನ.",
  "t3k":"ನಿರಪೇಕ್ಷ ಬೆಲೆ: {e} ಸೊನ್ನೆಯಿಂದ {ab} ದೂರ. ರೇಖೆಯಲ್ಲಿ ಕ್ರಮ: ಹೆಚ್ಚು ಎಡಕ್ಕೆ ಹೋದಷ್ಟೂ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ −7 < −3.",
  "t4.tokens":"ಟೋಕನ್‌ಗಳು ನಿಯಮವನ್ನು ಕಾಣುವಂತೆ ಮಾಡುತ್ತವೆ: ಋಣ ಕೂಡಿಸುವುದು ಕಳೆಯುವುದೇ; ಇಲ್ಲಿ ಉತ್ತರ {e}.",
  "q1m":"ಫಲಕದಲ್ಲಿ: {s} × {j} ಲೆಕ್ಕಿಸಿ.",
  "s1m":"ಚಿಹ್ನೆಗಳು: ಒಂದೇ → ಧನ, ಬೇರೆ → ಋಣ",
  "q1v":"ಫಲಕದಲ್ಲಿ: {s} ÷ {j} ಲೆಕ್ಕಿಸಿ, ಗುಣಿಸಿ ಪರಿಶೀಲಿಸಿ.",
  "s1z":"ಸೊನ್ನೆಯಿಂದ ಭಾಗಾಕಾರ ವ್ಯಾಖ್ಯಾನಿತವಲ್ಲ",
  "a1z":"ವ್ಯಾಖ್ಯಾನಿತವಲ್ಲ",
  "s1k":"{n} ಶೂನ್ಯ ಜೋಡಿಗಳು ರದ್ದಾಗುತ್ತವೆ",
  "q5":"ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದರ ಕ್ರಮದಲ್ಲಿ ಬರೆಯಿರಿ: {l}.",
  "s5a":"ಸಂಖ್ಯಾರೇಖೆಯಲ್ಲಿ ಹೆಚ್ಚು ಎಡಕ್ಕೆ ಹೋದಷ್ಟೂ ಚಿಕ್ಕದು",
  "q6":"{a} ÷ {b} ಲೆಕ್ಕಿಸಿ.",
  "s6a":"{b} ಇಂದ ಗುಣಿಸಿದರೆ {a} ಕೊಡುವ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ; × ಇಂದ ಪರಿಶೀಲಿಸಿ",
  "c.pairs":"{n} ಶೂನ್ಯ ಜೋಡಿ ರದ್ದು",
  "c.pattern":"ಮಾದರಿ: ಗುಣಲಬ್ಧ {d} ಬದಲಾಗುತ್ತದೆ",
  "c.zero":"0 ಇಂದ ಭಾಗಿಸಲಾಗದು",
  "c.signs":"ಒಂದೇ ಚಿಹ್ನೆ → +   ಬೇರೆ ಚಿಹ್ನೆ → −"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; inw = route boost; below/up/down = signs, read by parse()
kw:{
  en:{law:["integer","number line","negative number","positive number","below zero","opposite number"],
    ex:{temp:["temperature","below zero","°c","night","freez"],lift:["lift","elevator","basement","floor"],bank:["bank","balance","withdraw","deposit","overdrawn"],sea:["sea level","submarine","depth","dive","mountain"],tokens:["tokens", "zero pair", "positive and negative tokens"],dive:["diver", "each second", "multiply integers"],share:["shared equally", "debt", "divide integers"]},
    param:{s:["start"],j:["change"]},
    inw:["integer","below zero","basement","sea level","overdrawn","negative number","zero pair","multiply integers","divide integers","brahmagupta"],
    below:["below","minus","basement","overdrawn","under","owe"],down:["down","fall","drop","withdraw","dive","sink","cool","lower","spend"],up:["up","rise","deposit","climb","warm","higher","pay in"],tok:["tokens"]},
  es:{law:["entero","enteros","recta numérica","número negativo","bajo cero"],
    ex:{temp:["temperatura","bajo cero","noche","helad"],lift:["ascensor","sótano","piso","planta"],bank:["banco","saldo","retir","depósito","deposit"],sea:["nivel del mar","submarino","profundidad","bucea"],tokens:["fichas", "par cero"],dive:["buzo", "cada segundo", "multiplicar enteros"],share:["reparten", "deuda", "dividir enteros"]},
    param:{s:["inicio"],j:["cambio"]},
    inw:["entero","bajo cero","sótano","nivel del mar","números negativos","par cero","multiplicar enteros","dividir enteros"],
    below:["bajo","menos","sótano","debajo","debe"],down:["baja","bajó","cae","retir","sumerg","desciende","gasta"],up:["sube","subió","deposit","asciende","calienta"],tok:["fichas"]},
  hi:{law:["पूर्णांक","संख्या रेखा","ऋणात्मक","धनात्मक","शून्य से नीचे"],
    ex:{temp:["तापमान","रात","ठंड"],lift:["लिफ्ट","मंज़िल","मंजिल","तहखान"],bank:["बैंक","शेष","निकासी","निकाल","जमा"],sea:["समुद्र तल","पनडुब्बी","गहराई","गोता"],tokens:["टोकन", "शून्य युग्म"],dive:["गोताखोर", "हर सेकंड", "पूर्णांकों का गुणा"],share:["बराबर बाँट", "कर्ज", "पूर्णांकों का भाग"]},
    param:{s:["आरंभ"],j:["बदलाव"]},
    inw:["पूर्णांक","शून्य से नीचे","तहखान","समुद्र तल","ऋणात्मक संख्या","शून्य युग्म","पूर्णांकों का गुणा","पूर्णांकों का भाग"],
    below:["नीचे","माइनस","ऋण","तहखान"],down:["नीचे","घट","गिर","निकाल","निकासी","गोता"],up:["ऊपर","बढ़","जमा","चढ़"],tok:["टोकन"]},
  te:{law:["పూర్ణాంక","సంఖ్యా రేఖ","ఋణ సంఖ్య","ధన సంఖ్య"],
    ex:{temp:["ఉష్ణోగ్రత","రాత్రి","చలి"],lift:["లిఫ్ట్","అంతస్తు","సెల్లార్"],bank:["బ్యాంకు","బ్యాంక్","నిల్వ","విత్‌డ్రా","ఉపసంహర","జమ"],sea:["సముద్ర మట్ట","జలాంతర్గామి","లోతు","మునక"],tokens:["టోకెన్", "సున్నా జత"],dive:["డైవర్", "ప్రతి సెకను", "పూర్ణసంఖ్యల గుణకార"],share:["సమానంగా పంచ", "అప్పు", "పూర్ణసంఖ్యల భాగహార"]},
    param:{s:["ప్రారంభ"],j:["మార్పు"]},
    inw:["పూర్ణాంక","సున్నా కంటే","సెల్లార్","సముద్ర మట్ట","ఋణ సంఖ్య","సున్నా జత","పూర్ణసంఖ్యల గుణకార","పూర్ణసంఖ్యల భాగహార"],
    below:["సున్నా కంటే","తక్కువ","కింద","మైనస్","ఋణ"],down:["కిందికి","తగ్గ","పడి","విత్‌డ్రా","ఉపసంహర","మునిగ"],up:["పైకి","పెరిగ","జమ","ఎక్క"],tok:["టోకెన్"]},
  ta:{law:["முழுக்க","முழு எண்","எண் கோடு","குறை எண்","நேர் எண்"],
    ex:{temp:["வெப்பநிலை","இரவு","குளிர்"],lift:["மின்தூக்கி","லிஃப்ட்","தளம்","அடித்தள"],bank:["வங்கி","இருப்பு","எடு","வைப்பு"],sea:["கடல் மட்ட","நீர்மூழ்கி","ஆழம்","மூழ்க"],tokens:["வில்லை", "பூஜ்ஜிய ஜோடி"],dive:["மூழ்காளர்", "ஒவ்வொரு வினாடி", "முழுக்களைப் பெருக்க"],share:["சமமாகப் பகிர", "கடன்", "முழுக்களை வகு"]},
    param:{s:["தொடக்க"],j:["மாற்ற"]},
    inw:["முழுக்க","பூஜ்ஜியத்திற்குக் கீழ்","அடித்தள","கடல் மட்ட","குறை எண்","பூஜ்ஜிய ஜோடி","முழுக்களைப் பெருக்க","முழுக்களை வகு"],
    below:["கீழே","கீழ்","மைனஸ்","குறை"],down:["கீழே","குறை","இறங்","எடுத்","மூழ்"],up:["மேலே","உயர்","ஏறு","வைப்பு"],tok:["வில்லை"]},
  kn:{law:["ಪೂರ್ಣಾಂಕ","ಸಂಖ್ಯಾ ರೇಖೆ","ಋಣ ಸಂಖ್ಯೆ","ಧನ ಸಂಖ್ಯೆ"],
    ex:{temp:["ತಾಪಮಾನ","ರಾತ್ರಿ","ಚಳಿ"],lift:["ಲಿಫ್ಟ್","ಮಹಡಿ","ನೆಲಮಾಳಿಗೆ"],bank:["ಬ್ಯಾಂಕ್","ಶಿಲ್ಕು","ಖಾತೆ","ಹಿಂಪಡೆ","ಜಮೆ"],sea:["ಸಮುದ್ರ ಮಟ್ಟ","ಜಲಾಂತರ್ಗಾಮಿ","ಆಳ","ಮುಳುಗ"],tokens:["ಟೋಕನ್", "ಶೂನ್ಯ ಜೋಡಿ"],dive:["ಮುಳುಗುಗಾರ", "ಪ್ರತಿ ಸೆಕೆಂಡ್", "ಪೂರ್ಣಾಂಕಗಳ ಗುಣಾಕಾರ"],share:["ಸಮವಾಗಿ ಹಂಚ", "ಸಾಲ", "ಪೂರ್ಣಾಂಕಗಳ ಭಾಗಾಕಾರ"]},
    param:{s:["ಆರಂಭ"],j:["ಬದಲಾವಣೆ"]},
    inw:["ಪೂರ್ಣಾಂಕ","ಸೊನ್ನೆಗಿಂತ","ನೆಲಮಾಳಿಗೆ","ಸಮುದ್ರ ಮಟ್ಟ","ಋಣ ಸಂಖ್ಯೆ","ಶೂನ್ಯ ಜೋಡಿ","ಪೂರ್ಣಾಂಕಗಳ ಗುಣಾಕಾರ","ಪೂರ್ಣಾಂಕಗಳ ಭಾಗಾಕಾರ"],
    below:["ಕೆಳಗೆ","ಮೈನಸ್","ಋಣ"],down:["ಕೆಳಗೆ","ಇಳಿ","ಕಡಿಮೆ","ಹಿಂಪಡೆ","ಮುಳುಗ"],up:["ಮೇಲೆ","ಏರ","ಹೆಚ್ಚ","ಜಮೆ"],tok:["ಟೋಕನ್"]}
}
});
})(window.TB);
