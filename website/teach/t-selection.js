// Natural Selection & Adaptation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='selection', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// two inherited forms, A (better suited) and B. Each generation: A share p → p·sA ÷ (p·sA + q·sB); so the ratio A : B is multiplied by sA ÷ sB.
const after=(p0,sA,sB,k)=>{ const o=p0/(100-p0)*Math.pow(sA/sB,k); return isFinite(o)?o/(1+o)*100:100; };
// type of selection (a mode, language-neutral options): directional, stabilising, disruptive. The trait curve after k generations is the
// starting bell curve × fitness(x)^(k·s), where s = (sA − sB) ÷ sA is how strongly the better-suited form is favoured (a teaching model).
const TY=['➡','⇥●⇤','⇤●⇥'], TK=['dir','stab','disr'];
const fixT=p=>{ if(!TY.includes(p.ty)) p.ty=TY[0]; return TK[TY.indexOf(p.ty)]; };
const fit=(tk,x)=>tk==='dir'?Math.exp(0.8*x):tk==='stab'?Math.exp(-x*x/2):1-0.85*Math.exp(-x*x/0.5);
function curve(tk,e){ const a=[]; let m=0; for(let i=0;i<=60;i++){ const x=-3+i*0.1, v=Math.exp(-x*x/2)*Math.pow(fit(tk,x),e); a.push(v); if(v>m) m=v; } return a.map(v=>m>0?v/m:0); }
const NI=24, ORD=[...Array(NI).keys()].sort((a,b)=>((a*17)%NI)-((b*17)%NI));   // mixes the two forms in the crowd
TB.topic({
id:ID, subj:'bio', ord:11, short:'p′ = p·sA ÷ (p·sA + q·sB)',
hint:[],
route:[{kw:'pm',s:8},{kw:'ts',s:12}],   // + types of selection / birth weight / seedcracker words   // peppered moths with three percentages belong here, not to simultaneous-equation mixes
formula:'p′ = p·s<sub>A</sub> ÷ (p·s<sub>A</sub> + q·s<sub>B</sub>)',
params:{ p0:{l:'p.p0',u:'%',min:1,max:99,step:1}, sA:{l:'p.sA',u:'%',min:1,max:100,step:1}, sB:{l:'p.sB',u:'%',min:1,max:100,step:1}, n:{l:'p.n',u:'',min:1,max:40,step:1}, ty:{l:'p.ty',choice:TY} },
examples:[
  {id:'moths',set:{p0:2,sA:60,sB:30,n:10,ty:'➡'}},
  {id:'giraffe',set:{p0:10,sA:70,sB:50,n:20,ty:'➡'}},
  {id:'bacteria',set:{p0:1,sA:90,sB:5,n:3,ty:'➡'}},
  {id:'finches',set:{p0:30,sA:50,sB:25,n:4,ty:'➡'}},
  {id:'birth',set:{p0:40,sA:90,sB:60,n:6,ty:'⇥●⇤'}},
  {id:'seed',set:{p0:50,sA:60,sB:30,n:6,ty:'⇤●⇥'}}
],
calc(p){ const tk=fixT(p), w=p.sA/p.sB, p1=after(p.p0,p.sA,p.sB,1), pn=after(p.p0,p.sA,p.sB,p.n), a=10*p.p0*p.sA/100, b=10*(100-p.p0)*p.sB/100;
  const k90=p.p0>=90?0:w>1?Math.ceil(Math.log(9/(p.p0/(100-p.p0)))/Math.log(w)-1e-9):Infinity;
  return {w,p1,pn,a,b,k90,tk,st:Math.max(0,(p.sA-p.sB)/Math.max(1,p.sA))}; },
vals(p,r,ex){ const A=tx('a.'+ex.id); return [[tx('v.start',{A}),fmt(p.p0)+' %'],[tx('v.p1',{A}),fmt(r.p1,1)+' %'],[tx('v.pn',{A,n:p.n}),fmt(r.pn,1)+' %'],[tx('v.w'),'× '+fmt(r.w,2)],[tx('v.k90'),isFinite(r.k90)?fmt(r.k90):'—'],[tx('v.surv'),fmt(r.a,0)+' + '+fmt(r.b,0)],[tx('p.ty'),tx('ty.'+r.tk)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], A=tx('a.'+ex.id), B=tx('b.'+ex.id), nA=Math.round(10*p.p0), id=ex.id, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the two forms are filled in with {placeholders}.
  const v={A,B,p0:fmt(p.p0),nA:fmt(nA),nB:fmt(1000-nA),sA:fmt(p.sA),sB:fmt(p.sB),a:fmt(r.a,0),b:fmt(r.b,0),ab:fmt(r.a+r.b,0),p1:fmt(r.p1,1),n:fmt(p.n),pn:fmt(r.pn,1),k:fmt(r.k90),ty:tx('ty.'+r.tk)};
  out.push(S('i.'+id)+' '+S('start',v));
  out.push(S('idea'));
  out.push(S('take',v));
  const dir=p.sA>p.sB?(isFinite(r.k90)&&r.k90>0?(r.k90===1?'gt90one':'gt90'):'gt'):p.sA<p.sB?'lt':'eq';
  out.push(S(p.n===1?'rep1':'rep',v)+' '+S(dir,v));
  out.push(S('e.'+id,v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2')]); },
_talkG1(p,r,ex){ const A=tx('a.'+ex.id), B=tx('b.'+ex.id);
  return [tx('t1',{A,B,p:fmt(p.p0),sA:fmt(p.sA),sB:fmt(p.sB),p1:fmt(r.p1,1),n:p.n,pn:fmt(r.pn,1)}),tx('t2',{A,B,w:fmt(r.w,2),sA:fmt(p.sA),sB:fmt(p.sB)}),tx('t3.'+ex.id),tx('t4'),tx('t5.'+r.tk,{n:p.n}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, k=fin?p.n:Math.floor(t*1.2)%(p.n+1), pk=after(p.p0,p.sA,p.sB,k), nA=Math.round(NI*pk/100);
  const A=tx('a.'+id), B=tx('b.'+id), colA=THEME.gold, colB=THEME.muted;
  // ---- left: the population in its home; the share of A follows the generation shown
  c.save(); rr(c,10,10,440,520,16); c.clip();
  if(id==='moths'){ c.fillStyle='#4a433c'; c.fillRect(10,10,440,520); c.strokeStyle='#2c2622'; c.lineWidth=6; for(let x=30;x<450;x+=46){ c.beginPath(); c.moveTo(x,10); c.bezierCurveTo(x+12,150,x-12,350,x+6,530); c.stroke(); }
    const bx=((t*120)%640)-100; c.fillStyle='#6d4c41'; c.beginPath(); c.ellipse(bx,120,22,10,0,0,7); c.fill(); c.beginPath(); c.moveTo(bx-6,118); c.lineTo(bx-26,98+Math.sin(t*12)*8); c.lineTo(bx+8,116); c.fill(); c.fillStyle='#ffb300'; c.beginPath(); c.moveTo(bx+20,118); c.lineTo(bx+32,121); c.lineTo(bx+20,124); c.fill(); }
  else if(id==='giraffe'){ c.fillStyle='#e6c77a'; c.fillRect(10,330,440,200); c.fillStyle='#6d4c41'; c.fillRect(220,90,14,240); c.fillStyle='#558b2f'; c.beginPath(); c.ellipse(227,95,150,28,0,0,7); c.fill(); }
  else if(id==='bacteria'){ c.fillStyle='#fff8e1'; c.beginPath(); c.arc(230,290,200,0,7); c.fill(); c.strokeStyle='#b0bec5'; c.lineWidth=5; c.stroke();
    c.fillStyle='rgba(255,255,255,0.95)'; c.beginPath(); c.arc(230,290,24,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); c.setLineDash([5,5]); c.beginPath(); c.arc(230,290,60+6*Math.sin(t*2),0,7); c.stroke(); c.setLineDash([]); }
  else if(id==='birth'){ c.fillStyle='#e3f2fd'; c.fillRect(10,10,440,520); c.fillStyle='#bbdefb'; for(let y=40;y<530;y+=80) c.fillRect(10,y,440,4); c.fillStyle='#ef5350'; c.fillRect(380,30,40,12); c.fillRect(394,16,12,40); }
  else if(id==='seed'){ c.fillStyle='#aed581'; c.fillRect(10,10,440,520); c.fillStyle='#8d6e63'; for(let i=0;i<40;i++){ const big=i%2; c.beginPath(); c.ellipse(30+(i*53)%410,440+(i*17)%80,big?7:3,big?5:2,0,0,7); c.fill(); } }
  else { c.fillStyle='#4fc3f7'; c.fillRect(10,10,440,520); c.fillStyle='#d7b46a'; c.beginPath(); c.ellipse(230,420,260,150,0,0,7); c.fill(); c.fillStyle='#8d6e63'; for(let i=0;i<30;i++){ c.beginPath(); c.arc(60+(i*61)%340,330+(i*29)%150,3+(i%3),0,7); c.fill(); } }
  for(let j=0;j<NI;j++){ const i=ORD[j], isA=j<nA, col=i%6, row=Math.floor(i/6), x=60+col*68+Math.sin(t*1.5+i)*4, y=id==='giraffe'?440+row*22-(col%2)*8:200+row*80+Math.cos(t*1.3+i)*4;
    if(id==='moths'){ c.fillStyle=isA?'#1a1a1a':'#e8e0c8'; c.beginPath(); c.moveTo(x,y); c.lineTo(x-20,y-10); c.lineTo(x-16,y+12); c.closePath(); c.moveTo(x,y); c.lineTo(x+20,y-10); c.lineTo(x+16,y+12); c.closePath(); c.fill(); c.fillStyle='#5d4037'; c.fillRect(x-2,y-8,4,18); }
    else if(id==='giraffe'){ const gc=i%8, gr=Math.floor(i/8), gx=50+gc*50+(gr%2)*22, gy=330+gr*60, nh=isA?92:44; c.fillStyle='#e0a040'; c.fillRect(gx-12,gy-26,26,14); c.fillRect(gx-10,gy-12,4,12); c.fillRect(gx+8,gy-12,4,12);
      c.save(); c.translate(gx+10,gy-22); c.rotate(-0.3); c.fillRect(-3,-nh,7,nh); c.fillRect(-3,-nh-5,13,7); c.restore(); c.fillStyle='#8d5524'; c.beginPath(); c.arc(gx-3,gy-20,2.5,0,7); c.arc(gx+6,gy-17,2.5,0,7); c.fill(); }
    else if(id==='bacteria'){ const a=i*2.4, rr0=80+(i*37)%110, bx=230+Math.cos(a)*rr0, by=290+Math.sin(a)*rr0*0.95; c.save(); c.translate(bx,by); c.rotate(a+t*0.2); c.fillStyle=isA?'#8e24aa':'#66bb6a'; rr(c,-14,-6,28,12,6); c.fill(); c.restore(); }
    else if(id==='birth'){ const s=isA?11:(i%2?7:15); c.fillStyle='#90a4ae'; rr(c,x-24,y+8,48,10,4); c.fill(); c.fillStyle='#ffcc9a'; c.beginPath(); c.arc(x,y-s*0.6,s*0.7,0,7); c.fill(); c.fillStyle=isA?'#fff176':'#f8bbd0'; c.beginPath(); c.ellipse(x,y+s*0.5,s,s*0.7,0,0,7); c.fill(); }
    else if(id==='seed'){ const bk=isA?(i%2?16:6):11; c.fillStyle='#37474f'; c.beginPath(); c.ellipse(x,y,15,10,0,0,7); c.fill(); c.fillStyle='#d32f2f'; c.beginPath(); c.arc(x+12,y-8,7,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.beginPath(); c.moveTo(x+17,y-12); c.lineTo(x+17+bk,y-8); c.lineTo(x+17,y-3); c.fill(); }
    else { c.fillStyle=isA?'#795548':'#a1887f'; c.beginPath(); c.ellipse(x,y,16,11,0,0,7); c.fill(); c.beginPath(); c.arc(x+12,y-9,8,0,7); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(x+14,y-11,1.8,0,7); c.fill();
      c.fillStyle='#ffb300'; c.beginPath(); if(isA){ c.moveTo(x+18,y-15); c.lineTo(x+32,y-8); c.lineTo(x+18,y-1); } else { c.moveTo(x+19,y-11); c.lineTo(x+31,y-9); c.lineTo(x+19,y-6); } c.fill(); } }
  c.restore();
  if(id==='giraffe'){ label(c,tx('c.dar'),230,148,THEME.good,14); label(c,tx('c.lam'),230,176,'#ef5350',14); }
  label(c,tx('c.gen',{k}),120,34,THEME.ink,15);
  label(c,'■ '+A+'  '+fmt(pk,1)+' %',230,482,colA,15);
  label(c,'■ '+B+'  '+fmt(100-pk,1)+' %',230,512,THEME.ink,15);
  // ---- right: share of A in each generation
  readout(c,['p′ = p·sA ÷ (p·sA + q·sB)',`${fmt(p.p0)} % → ${fmt(r.p1,1)} % → … → ${fmt(r.pn,1)} %`],466,14);
  const md=r.tk!=='dir', gx=520, gw=416, gb=md?262:420, gh=md?140:280, bw=gw/(p.n+1);
  c.fillStyle=THEME.panel; rr(c,462,100,488,360,12); c.fill();
  if(md){ // the trait curve: the starting population (dashed) and after k generations of this kind of selection
    const cy0=300, cy1=438, X=i=>gx+gw*i/60, c0=curve(r.tk,0), ck=curve(r.tk,k*r.st);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c0.forEach((v,i)=>{ const y=cy1-(cy1-cy0)*v; i?c.lineTo(X(i),y):c.moveTo(X(i),y); }); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); ck.forEach((v,i)=>{ const y=cy1-(cy1-cy0)*v; i?c.lineTo(X(i),y):c.moveTo(X(i),y); }); c.stroke();
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,cy1); c.lineTo(gx+gw,cy1); c.stroke();
    label(c,tx('ty.'+r.tk)+' · '+tx('c.gen',{k}),gx+gw/2,cy0-12,THEME.gold,13); label(c,tx('c.trait'),gx+gw/2,cy1+12,THEME.muted,11); }
  for(let j=0;j<=p.n;j++){ const v=after(p.p0,p.sA,p.sB,j), x=gx+j*bw, h=gh*v/100;
    c.fillStyle=THEME.grid; c.fillRect(x+1,gb-gh,Math.max(1,bw-2),gh); c.fillStyle=j===k?THEME.gold:THEME.vel; c.fillRect(x+1,gb-h,Math.max(1,bw-2),h); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gb-gh); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; [0,50,100].forEach(v=>c.fillText(v+' %',gx-6,gb-gh*v/100+4));
  c.textAlign='center'; c.fillText('0',gx+bw/2,gb+15); c.fillText(String(p.n),gx+p.n*bw+bw/2,gb+15);
  if(!md){ c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(tx('c.axis',{A}),gx+gw/2,gb+34,gw); }
  label(c,fmt(r.pn,1)+' %',Math.min(gx+p.n*bw+bw/2,900),Math.max(gb-gh*r.pn/100-14,118),THEME.gold,14);
  label(c,tx('c.surv',{a:fmt(r.a,0),b:fmt(r.b,0)}),706,500,THEME.ink,14);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const m=pick([14,15,16,18]), s=m+pick([4,6,8]), R=0.5*(s-m), N=pick([800,1000,2000]), p=pick([10,20,30]), N3=N*Math.pow(1-p/100,3); return [{q:tx('g1q',{m,s}),steps:[tx('g1s1',{d:s-m}),`R = 0.5 × ${s-m} = ${fmt(R)} cm`],ans:tx('g1a',{x:fmt(m+R)})},{q:tx('g2q',{N,p}),steps:[`${N} × (1 − ${fmt(p/100,2)})³`,`= ${fmt(N3,0)}`],ans:tx('g2a',{n:fmt(N3,0)})}]; })()); },
_probG1(p,r,ex){
  const A=tx('a.'+ex.id), B=tx('b.'+ex.id);
  const cur={from:true,q:tx('q1',{A,B,p:fmt(p.p0),sA:fmt(p.sA),sB:fmt(p.sB)}),steps:[tx('s1a',{A,B,p:fmt(p.p0),q:fmt(100-p.p0),sA:fmt(p.sA),sB:fmt(p.sB),a:fmt(r.a,1),b:fmt(r.b,1)}),`${fmt(r.a,1)} ÷ (${fmt(r.a,1)} + ${fmt(r.b,1)}) × 100 = ${fmt(r.p1,1)} %`],ans:tx('a1',{A,p1:fmt(r.p1,1),n:p.n,pn:fmt(r.pn,1)})};
  const x2=pick([10,20,25,50]), a2=pick([60,80]), b2=pick([20,30,40]), d2=10*x2*a2/100, l2=10*(100-x2)*b2/100;
  const q2={q:tx('q2',{x:x2,a:a2,b:b2}),steps:[tx('s2a',{x:x2,a:a2,d:d2,y:100-x2,b:b2,l:l2}),`${d2} ÷ (${d2} + ${l2}) × 100 = ${fmt(d2/(d2+l2)*100,1)} %`],ans:fmt(d2/(d2+l2)*100,1)+' %'};
  const r3=pick([100,1000,10000]), s3=(1000000-r3)/100;
  const q3={q:tx('q3',{r:fmt(r3)}),steps:[tx('s3a',{r:fmt(r3),s:fmt(s3)}),`${fmt(r3)} ÷ (${fmt(r3)} + ${fmt(s3)}) × 100 = ${fmt(r3/(r3+s3)*100,1)} %`],ans:fmt(r3/(r3+s3)*100,1)+' %'};
  const n4=pick([2,3,4,5]), m4=Math.pow(2,n4);
  const q4={q:tx('q4',{n:n4}),steps:[tx('s4a',{n:n4,m:m4}),`${m4} ÷ (${m4} + 1) × 100 = ${fmt(m4/(m4+1)*100,1)} %`],ans:fmt(m4/(m4+1)*100,1)+' %'};
  const sc=pick([0,1,2,3,4,5]), ty5=['dir','dir','stab','stab','disr','disr'][sc];
  const q5={q:tx('q5',{s:tx('sc.'+sc)}),steps:[tx('s5a'),tx('s5.'+ty5)],ans:tx('ty.'+ty5)};
  const [a6,b6]=pick([[30,40],[25,50],[20,60],[35,30]]), [sx,sm]=pick([[50,90],[40,80],[60,90],[30,60]]), c6=100-a6-b6, top=b6*sm/100, all=(a6+c6)*sx/100+top;
  const q6={q:tx('q6',{a:a6,b:b6,c:c6,x:sx,m:sm}),steps:[`${a6} × ${sx/100} + ${b6} × ${sm/100} + ${c6} × ${sx/100} = ${fmt(all,1)}`,`${fmt(top,1)} ÷ ${fmt(all,1)} × 100 = ${fmt(top/all*100,1)} %`,tx('s6c')],ans:fmt(top/all*100,1)+' %'};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW, aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase().slice(0,16), order=['p0','sA','sB']; let i=0;
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(a[0]==='%'||x.has(a,K.pct)){ if(i<3){ setP(order[i++],n.v); n.kind='used'; } }
    else if(x.has(a,K.gen)){ setP('n',n.v); n.kind='used'; } });
  const tw=[['tstab',1],['tdisr',2],['tdir',0]].find(([k])=>x.has(q,K[k]||[])); if(tw) setP('ty',TY[tw[1]],tx('und.ty',{t:tx('ty.'+TK[tw[1]])})); },
tests:[
  ["en","peppered moths: 2% dark at the start, dark moths survive 60%, pale ones 30%, over 10 generations","moths",{"p0":2,"sA":60,"sB":30,"n":10}],
  ["en","giraffe necks, Darwin vs Lamarck: 10% long necks, survival 70% and 50%, 20 generations","giraffe",{"p0":10,"sA":70,"sB":50,"n":20}],
  ["en","antibiotic resistance in a hospital: 1% resistant bacteria, 90% of them survive the antibiotic but only 5% of the others, 3 generations","bacteria",{"p0":1,"sA":90,"sB":5,"n":3}],
  ["en","Darwin's finches in a drought: 30% deep beaks, survival 50% vs 25%, 4 generations","finches",{"p0":30,"sA":50,"sB":25,"n":4}],
  ["es","bacterias resistentes a los antibióticos en un hospital: 1 % resistentes, sobreviven 90 % y 5 %, 3 generaciones","bacteria",{"p0":1,"sA":90,"sB":5,"n":3}],
  ["hi","पेपर्ड मॉथ पतंगे: शुरू में 2 % काले, जीवित रहना 60 % और 30 %, 10 पीढ़ियाँ","moths",{"p0":2,"sA":60,"sB":30,"n":10}],
  ["te","డార్విన్ ఫించ్ పక్షులు, కరువు: 30 % లోతైన ముక్కులు, బతికేవి 50 %, 25 %, 4 తరాలు","finches",{"p0":30,"sA":50,"sB":25,"n":4}],
  ["ta","ஒட்டகச்சிவிங்கி கழுத்து, லாமார்க், டார்வின்: 10 % நீண்ட கழுத்து, 70 % மற்றும் 50 % பிழைப்பு, 20 தலைமுறைகள்","giraffe",{"p0":10,"sA":70,"sB":50,"n":20}],
  ["kn","ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಪ್ರತಿಜೀವಕ ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ: 1 % ನಿರೋಧಕ, 90 % ಮತ್ತು 5 % ಬದುಕುಳಿಯುತ್ತವೆ, 3 ತಲೆಮಾರುಗಳು","bacteria",{"p0":1,"sA":90,"sB":5,"n":3}],
  ["en","stabilising selection: birth weight of babies in a hospital, 40% medium weight, survival 90% and 60%, 6 generations","birth",{"p0":40,"sA":90,"sB":60,"n":6,"ty":"⇥●⇤"}],
  ["en","disruptive selection in African seedcracker birds: 50% small or large beaks, survival 60% vs 30%, 6 generations","seed",{"p0":50,"sA":60,"sB":30,"n":6,"ty":"⇤●⇥"}],
  ["es","selección estabilizadora: peso al nacer de bebés en un hospital, 40 % peso medio, supervivencia 90 % y 60 %, 6 generaciones","birth",{"p0":40,"sA":90,"sB":60,"n":6,"ty":"⇥●⇤"}],
  ["es","selección disruptiva en aves rompesemillas: 50 % picos pequeños o grandes, sobreviven 60 % y 30 %, 6 generaciones","seed",{"p0":50,"sA":60,"sB":30,"n":6,"ty":"⇤●⇥"}],
  ["hi","स्थायीकारी वरण: अस्पताल में शिशुओं का जन्म के समय भार, 40 % मध्यम भार, जीवित रहना 90 % और 60 %, 6 पीढ़ियाँ","birth",{"p0":40,"sA":90,"sB":60,"n":6,"ty":"⇥●⇤"}],
  ["hi","विदारक वरण: बीज तोड़ने वाले पक्षी, 50 % छोटी या बड़ी चोंच, जीवित रहना 60 % और 30 %, 6 पीढ़ियाँ","seed",{"p0":50,"sA":60,"sB":30,"n":6,"ty":"⇤●⇥"}],
  ["te","స్థిరీకరణ వరణం: ఆసుపత్రిలో శిశువుల పుట్టినప్పుడు బరువు, 40 % మధ్యస్థ బరువు, బతికేవి 90 %, 60 %, 6 తరాలు","birth",{"p0":40,"sA":90,"sB":60,"n":6,"ty":"⇥●⇤"}],
  ["te","విదారక వరణం: విత్తనాలు పగలగొట్టే పక్షులు, 50 % చిన్న లేదా పెద్ద ముక్కులు, బతికేవి 60 %, 30 %, 6 తరాలు","seed",{"p0":50,"sA":60,"sB":30,"n":6,"ty":"⇤●⇥"}],
  ["ta","நிலைப்படுத்தும் தேர்வு: மருத்துவமனையில் குழந்தைகளின் பிறப்பு எடை, 40 % நடுத்தர எடை, பிழைப்பு 90 % மற்றும் 60 %, 6 தலைமுறைகள்","birth",{"p0":40,"sA":90,"sB":60,"n":6,"ty":"⇥●⇤"}],
  ["ta","பிளவுபடுத்தும் தேர்வு: விதை உடைக்கும் பறவைகள், 50 % சிறிய அல்லது பெரிய அலகு, பிழைப்பு 60 % மற்றும் 30 %, 6 தலைமுறைகள்","seed",{"p0":50,"sA":60,"sB":30,"n":6,"ty":"⇤●⇥"}],
  ["kn","ಸ್ಥಿರೀಕರಣ ಆಯ್ಕೆ: ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಶಿಶುಗಳ ಜನನ ತೂಕ, 40 % ಮಧ್ಯಮ ತೂಕ, ಬದುಕುಳಿಯುವಿಕೆ 90 % ಮತ್ತು 60 %, 6 ತಲೆಮಾರುಗಳು","birth",{"p0":40,"sA":90,"sB":60,"n":6,"ty":"⇥●⇤"}],
  ["kn","ವಿಚ್ಛೇದಕ ಆಯ್ಕೆ: ಬೀಜ ಒಡೆಯುವ ಹಕ್ಕಿಗಳು, 50 % ಸಣ್ಣ ಅಥವಾ ದೊಡ್ಡ ಕೊಕ್ಕು, ಬದುಕುಳಿಯುವಿಕೆ 60 % ಮತ್ತು 30 %, 6 ತಲೆಮಾರುಗಳು","seed",{"p0":50,"sA":60,"sB":30,"n":6,"ty":"⇤●⇥"}]
],
i18n:{
 en:{
  "sw.i.moths":"Factory soot has turned the tree bark dark. Birds hunt the moths that are easy to see.","sw.i.giraffe":"Giraffes eat leaves from tall trees. In a dry year, the low leaves are gone.","sw.i.bacteria":"In a hospital, a patient takes an antibiotic (a medicine that kills bacteria).","sw.i.finches":"On a dry island, only big, hard seeds are left for the finches (small birds) to eat.","sw.i.birth":"In a hospital, doctors look at how heavy babies are when they are born.","sw.i.seed":"Seedcracker birds eat soft small seeds and hard large seeds, but few medium ones.","sw.start":"At the start, {A} are {p0} % of the group; the rest are {B}.","sw.idea":"<b>Natural selection</b>: living things differ, and many differences are passed to their young. The ones better suited to their home survive and have more young, so their kind becomes more common.","sw.take":"Take 1000 young: {nA} {A} and {nB} {B}. {sA} % of {A} survive = {a}; {sB} % of {B} survive = {b}. So next time {A} are {a} ÷ {ab} = <b>{p1} %</b>.","sw.rep1":"Repeat this {n} time (generations): {A} become <b>{pn} %</b>.","sw.rep":"Repeat this {n} times (generations): {A} become <b>{pn} %</b>.","sw.gt90one":"Since {sA} % beats {sB} %, they keep <b>growing</b>, reaching 90 % after {k} generation.","sw.gt90":"Since {sA} % beats {sB} %, they keep <b>growing</b>, reaching 90 % after {k} generations.","sw.gt":"Since {sA} % beats {sB} %, they keep <b>growing</b>.","sw.lt":"Since {sA} % is less than {sB} %, they <b>shrink</b>, because they survive less.","sw.eq":"Since {sA} % equals {sB} %, they <b>stay the same</b>, because both survive equally.","sw.e.moths":"Dark moths hide on dark bark; pale ones get eaten.","sw.e.giraffe":"Giraffes already had different necks; stretching does not pass on (Lamarck was wrong, Darwin was right).","sw.e.bacteria":"The medicine does not create resistance; it leaves the resistant few to multiply. Always finish the full course your doctor gives.","sw.e.finches":"Deep beaks crack hard seeds, so their young inherit deep beaks.","sw.e.birth":"With \"{ty}\" selection the middle wins: the average stays the same and the extremes get rarer.","sw.e.seed":"With \"{ty}\" selection both ends win, so the group can split into two peaks.","sw.try":"Try it: change the \"survival of form B\" slider and watch the gold % label above the generation bars.",
  "g1t1":"Artificial selection: people choose which plants or animals breed. Choosing the longest cobs or the cows that give the most milk in every generation shifts the average trait; wild mustard became cabbage, cauliflower and broccoli this way.","g1t2":"When a population is split (by a river, mountains or sea) and the two parts face different conditions, they change separately and may become two species. If the environment changes faster than a species can adapt, its numbers fall and it may go extinct.","g1q":"A farmer's maize cobs average {m} cm long. He plants seeds only from cobs averaging {s} cm. About half of the difference is passed on to the next crop. What average length can he expect next year?","g1s1":"Selection difference: {d} cm","g1a":"about {x} cm","g2q":"A population of {N} animals falls by {p} % each year as its habitat shrinks. About how many are left after 3 years?","g2a":"about {n}: without habitat protection it heads towards extinction",
  "name":"Natural Selection & Adaptation",
  "fsub":"p = share of the better-suited form A, sA and sB = survival of A and B; each generation A : B is multiplied by sA ÷ sB",
  "idea":"Individuals vary, and many variations are inherited. Those better suited to their surroundings survive and reproduce more, so their inherited features become more common, generation after generation.",
  "p.p0":"form A at the start","p.sA":"survival of form A","p.sB":"survival of form B","p.n":"generations",
  "ex.moths":"🦋 Peppered moths on sooty trees","ex.giraffe":"🦒 Giraffe necks: Lamarck vs Darwin","ex.bacteria":"💊 Antibiotic resistance in a hospital","ex.finches":"🐦 Darwin's finches in a drought",
  "a.moths":"dark moths","b.moths":"pale moths","a.giraffe":"long necks","b.giraffe":"short necks","a.bacteria":"resistant bacteria","b.bacteria":"other bacteria","a.finches":"deep beaks","b.finches":"thin beaks",
  "v.start":"{A} at the start","v.p1":"{A} after 1 generation","v.pn":"{A} after {n} generations","v.w":"ratio change each generation","v.k90":"generations to reach 90 %","v.surv":"survivors of 1000 (A + B)",
  "c.gen":"generation {k}","c.axis":"% of {A} in each generation","c.surv":"of 1000: {a} A and {b} B survive","c.dar":"Darwin: variation + selection ✓","c.lam":"Lamarck: stretching is passed on ✗",
  "t1":"{A} start at {p} %. They survive {sA} % of the time, {B} only {sB} %: after 1 generation {A} are {p1} %, after {n} generations {pn} %.",
  "t2":"Each generation the ratio {A} : {B} is multiplied by {sA} ÷ {sB} = {w}.",
  "t3.moths":"Soot darkened the tree bark, so birds spotted pale moths more easily; dark moths survived and became common. Cleaner air reversed it.",
  "t3.giraffe":"Lamarck thought stretching made necks longer and was passed on; Darwin explained it better: giraffes already varied, and longer-necked ones reached more food and left more young.",
  "t3.bacteria":"The antibiotic does not create resistance; it kills the others and leaves the few resistant bacteria to multiply. Ask: why should a full course of medicine be finished?",
  "t3.finches":"In a drought only big, hard seeds were left; finches with deeper beaks could crack them, so the next generation had deeper beaks.",
  "t4":"Selection only works on variation that is already there and is inherited; the environment decides which variation is useful.",
  "q1":"On the board: {A} start at {p} %. {A} survive {sA} % of the time and {B} {sB} %. What share are {A} after one generation?",
  "s1a":"Out of 1000: {A} = 1000 × {p} % × {sA} % = {a}; {B} = 1000 × {q} % × {sB} % = {b}",
  "a1":"{A}: {p1} % after 1 generation ({pn} % after {n})",
  "q2":"In 1000 moths, {x} % are dark. Birds leave {a} % of the dark moths and {b} % of the pale ones alive. What percentage of the survivors are dark?",
  "s2a":"Dark: 1000 × {x} % × {a} % = {d}; pale: 1000 × {y} % × {b} % = {l}",
  "q3":"Of 1 000 000 bacteria, {r} are resistant. An antibiotic kills 99 % of the others and none of the resistant ones. What percentage of the survivors are resistant?",
  "s3a":"Survivors: {r} resistant + 1 % of the others = {s}",
  "q4":"Two forms start 1 : 1. Form A is twice as likely to survive. What percentage is form A after {n} generations?",
  "s4a":"Each generation the ratio doubles: 2ⁿ : 1 with n = {n} → {m} : 1",
  "p.ty":"type of selection","ty.dir":"directional",
  "ty.stab":"stabilising","ty.disr":"disruptive",
  "ex.birth":"👶 Birth weight in a hospital","ex.seed":"🐦 Seedcracker beaks and seeds",
  "a.birth":"medium-weight babies","b.birth":"very light or very heavy babies",
  "a.seed":"small or large beaks","b.seed":"medium beaks",
  "t3.birth":"Stabilising selection: babies of medium birth weight have the best chance of survival, so the average stays the same while the extremes become rarer. Modern medical care has made this selection much weaker.","t3.seed":"Disruptive selection: small beaks handle soft seeds and large beaks crack hard seeds, but medium beaks do neither well, so both extremes increase and the population can split into two peaks.",
  "t5.dir":"Directional selection: one extreme is favoured, so the whole curve shifts to one side over {n} generations (dark moths, resistant bacteria).","t5.stab":"Stabilising selection: the middle value is favoured, so after {n} generations the curve is taller and narrower with the same average.",
  "t5.disr":"Disruptive selection: both extremes are favoured, so after {n} generations the curve sinks in the middle and two peaks form.","t6":"Hugo de Vries, working on the evening primrose, proposed the mutation theory: new species can arise by large, sudden changes in a single step (saltation). Darwin saw evolution as gradual, through small variations; de Vries said mutations are random and directionless.",
  "t7":"Adaptive radiation: one ancestor spreads into many habitats and evolves into many forms. Darwin's finches arose from seed-eating finches on the Galapagos Islands; Australian marsupials radiated from one ancestral stock and resemble placental mammals of other continents (convergent evolution).","c.trait":"trait value →",
  "q5":"Which type of natural selection is this? {s}","s5a":"Ask which values of the trait survive best: one extreme, the middle, or both extremes.",
  "s5.dir":"One extreme is favoured, so the curve shifts to one side: directional.","s5.stab":"The middle is favoured and the extremes are removed: stabilising.",
  "s5.disr":"Both extremes are favoured over the middle: disruptive.","sc.0":"After tree bark near factories turned dark with soot, dark peppered moths became common.",
  "sc.1":"After years of spraying the same insecticide, most mosquitoes in a town are resistant.","sc.2":"Babies of medium birth weight survive better than very light or very heavy babies.",
  "sc.3":"Lizards of medium body size survive best; very small and very large ones die more often.","sc.4":"Seedcracker birds with small or large beaks feed well; birds with medium beaks go hungry.",
  "sc.5":"On a shore of pale sand and dark rocks, pale and dark snails stay hidden, but medium-coloured snails are eaten.","q6":"Stabilising selection: a population is {a} % small, {b} % medium and {c} % large. Small and large ones survive {x} %, medium ones {m} %. What share of the survivors is medium?",
  "s6c":"The middle form's share rises: selection keeps the average and removes the extremes.","und.ty":"selection: {t}"
 },
 es:{
  "sw.i.moths":"El hollín de las fábricas ha oscurecido la corteza de los árboles. Los pájaros cazan las polillas que se ven fácilmente.","sw.i.giraffe":"Las jirafas comen hojas de árboles altos. En un año seco, las hojas bajas se han acabado.","sw.i.bacteria":"En un hospital, un paciente toma un antibiótico (un medicamento que mata bacterias).","sw.i.finches":"En una isla seca, a los pinzones (pájaros pequeños) solo les quedan semillas grandes y duras para comer.","sw.i.birth":"En un hospital, los médicos miran cuánto pesan los bebés al nacer.","sw.i.seed":"Las aves rompesemillas comen semillas pequeñas y blandas y semillas grandes y duras, pero pocas medianas.","sw.start":"Al principio, el {p0} % del grupo son {A}; el resto son {B}.","sw.idea":"<b>Selección natural</b>: los seres vivos son distintos entre sí, y muchas diferencias pasan a sus crías. Los que se adaptan mejor a su hogar sobreviven y tienen más crías, así que los de su tipo se vuelven más comunes.","sw.take":"Toma 1000 crías: {nA} {A} y {nB} {B}. Sobrevive el {sA} % de {A} = {a}; sobrevive el {sB} % de {B} = {b}. Así que la próxima vez {A} son {a} ÷ {ab} = <b>{p1} %</b>.","sw.rep1":"Repítelo {n} vez (generaciones): {A} llegan al <b>{pn} %</b>.","sw.rep":"Repítelo {n} veces (generaciones): {A} llegan al <b>{pn} %</b>.","sw.gt90one":"Como {sA} % es más que {sB} %, siguen <b>aumentando</b> y llegan al 90 % después de {k} generación.","sw.gt90":"Como {sA} % es más que {sB} %, siguen <b>aumentando</b> y llegan al 90 % después de {k} generaciones.","sw.gt":"Como {sA} % es más que {sB} %, siguen <b>aumentando</b>.","sw.lt":"Como {sA} % es menos que {sB} %, <b>disminuyen</b>, porque sobreviven menos.","sw.eq":"Como {sA} % es igual a {sB} %, se <b>mantienen igual</b>, porque los dos sobreviven por igual.","sw.e.moths":"Las polillas oscuras se esconden en la corteza oscura; las claras son devoradas.","sw.e.giraffe":"Las jirafas ya tenían cuellos distintos; estirarse no se hereda (Lamarck se equivocó, Darwin acertó).","sw.e.bacteria":"El medicamento no crea la resistencia; deja que las pocas bacterias resistentes se multipliquen. Termina siempre el tratamiento completo que te da el médico.","sw.e.finches":"Los picos gruesos rompen las semillas duras, así que sus crías heredan picos gruesos.","sw.e.birth":"Con la selección \"{ty}\" gana el centro: el promedio se mantiene y los extremos se vuelven más raros.","sw.e.seed":"Con la selección \"{ty}\" ganan los dos extremos, así que el grupo puede dividirse en dos picos.","sw.try":"Pruébalo: cambia el control \"supervivencia de la forma B\" y mira la etiqueta dorada de % sobre las barras de generaciones.",
  "g1t1":"Selección artificial: las personas eligen qué plantas o animales se reproducen. Elegir en cada generación las mazorcas más largas o las vacas que dan más leche desplaza el rasgo medio; así la mostaza silvestre dio la col, la coliflor y el brócoli.","g1t2":"Cuando una población se divide (por un río, montañas o el mar) y las dos partes viven condiciones distintas, cambian por separado y pueden llegar a ser dos especies. Si el ambiente cambia más rápido de lo que una especie se adapta, su número baja y puede extinguirse.","g1q":"Las mazorcas de un agricultor miden en promedio {m} cm. Siembra solo semillas de mazorcas de {s} cm de media. Más o menos la mitad de la diferencia pasa a la siguiente cosecha. ¿Qué longitud media puede esperar el año próximo?","g1s1":"Diferencia de selección: {d} cm","g1a":"unos {x} cm","g2q":"Una población de {N} animales baja un {p} % cada año porque su hábitat se reduce. ¿Cuántos quedan aproximadamente tras 3 años?","g2a":"unos {n}: sin protección del hábitat va hacia la extinción",
  "name":"Selección natural y adaptación",
  "fsub":"p = proporción de la forma mejor adaptada A, sA y sB = supervivencia de A y B; en cada generación A : B se multiplica por sA ÷ sB",
  "idea":"Los individuos varían y muchas variaciones se heredan. Los mejor adaptados a su entorno sobreviven y se reproducen más, así que sus rasgos heredados se vuelven más comunes generación tras generación.",
  "p.p0":"forma A al inicio","p.sA":"supervivencia de la forma A","p.sB":"supervivencia de la forma B","p.n":"generaciones",
  "ex.moths":"🦋 Polillas moteadas en árboles con hollín","ex.giraffe":"🦒 Cuello de la jirafa: Lamarck frente a Darwin","ex.bacteria":"💊 Resistencia a antibióticos en un hospital","ex.finches":"🐦 Pinzones de Darwin en una sequía",
  "a.moths":"polillas oscuras","b.moths":"polillas claras","a.giraffe":"cuellos largos","b.giraffe":"cuellos cortos","a.bacteria":"bacterias resistentes","b.bacteria":"otras bacterias","a.finches":"picos gruesos","b.finches":"picos finos",
  "v.start":"{A} al inicio","v.p1":"{A} tras 1 generación","v.pn":"{A} tras {n} generaciones","v.w":"cambio de la razón por generación","v.k90":"generaciones hasta el 90 %","v.surv":"supervivientes de 1000 (A + B)",
  "c.gen":"generación {k}","c.axis":"% de {A} en cada generación","c.surv":"de 1000: sobreviven {a} A y {b} B","c.dar":"Darwin: variación + selección ✓","c.lam":"Lamarck: estirarse se hereda ✗",
  "t1":"Forma A ({A}): empieza en el {p} % y sobrevive el {sA} % de las veces; forma B ({B}): solo el {sB} %. Tras 1 generación, {A} = {p1} %; tras {n} generaciones, {pn} %.",
  "t2":"En cada generación la razón {A} : {B} se multiplica por {sA} ÷ {sB} = {w}.",
  "t3.moths":"El hollín oscureció la corteza, así que las aves veían mejor a las polillas claras; las oscuras sobrevivieron y se hicieron comunes. Con aire más limpio ocurrió lo contrario.",
  "t3.giraffe":"Lamarck pensaba que estirarse alargaba el cuello y se heredaba; Darwin lo explicó mejor: las jirafas ya variaban y las de cuello más largo alcanzaban más comida y dejaban más crías.",
  "t3.bacteria":"El antibiótico no crea la resistencia: mata a las demás y deja que las pocas resistentes se multipliquen. Pregunta: ¿por qué hay que terminar todo el tratamiento?",
  "t3.finches":"En una sequía solo quedaban semillas grandes y duras; los pinzones de pico más grueso podían romperlas, y la siguiente generación tuvo picos más gruesos.",
  "t4":"La selección solo actúa sobre variaciones que ya existen y se heredan; el ambiente decide qué variación es útil.",
  "q1":"En la pizarra: {A} al inicio = {p} %. Supervivencia: {A} {sA} %, {B} {sB} %. ¿Qué proporción de {A} hay tras una generación?",
  "s1a":"De 1000: {A} = 1000 × {p} % × {sA} % = {a}; {B} = 1000 × {q} % × {sB} % = {b}",
  "a1":"{A}: {p1} % tras 1 generación ({pn} % tras {n})",
  "q2":"De 1000 polillas, el {x} % son oscuras. Las aves dejan vivas el {a} % de las oscuras y el {b} % de las claras. ¿Qué porcentaje de las supervivientes son oscuras?",
  "s2a":"Oscuras: 1000 × {x} % × {a} % = {d}; claras: 1000 × {y} % × {b} % = {l}",
  "q3":"De 1 000 000 bacterias, {r} son resistentes. Un antibiótico mata el 99 % de las demás y ninguna resistente. ¿Qué porcentaje de las supervivientes son resistentes?",
  "s3a":"Supervivientes: {r} resistentes + el 1 % de las demás = {s}",
  "q4":"Dos formas empiezan 1 : 1. La forma A tiene el doble de probabilidad de sobrevivir. ¿Qué porcentaje es la forma A tras {n} generaciones?",
  "s4a":"Cada generación la razón se duplica: 2ⁿ : 1 con n = {n} → {m} : 1",
  "p.ty":"tipo de selección","ty.dir":"direccional",
  "ty.stab":"estabilizadora","ty.disr":"disruptiva",
  "ex.birth":"👶 Peso al nacer en un hospital","ex.seed":"🐦 Picos de aves rompesemillas",
  "a.birth":"bebés de peso medio","b.birth":"bebés muy ligeros o muy pesados",
  "a.seed":"picos pequeños o grandes","b.seed":"picos medianos",
  "t3.birth":"Selección estabilizadora: los bebés de peso medio al nacer tienen más probabilidad de sobrevivir, así que la media se mantiene y los extremos se vuelven más raros. La atención médica moderna ha debilitado mucho esta selección.","t3.seed":"Selección disruptiva: los picos pequeños manejan semillas blandas y los grandes rompen semillas duras, pero los medianos no hacen bien ninguna de las dos cosas, así que aumentan ambos extremos y la población puede dividirse en dos picos.",
  "t5.dir":"Selección direccional: se favorece un extremo, así que toda la curva se desplaza hacia un lado en {n} generaciones (polillas oscuras, bacterias resistentes).","t5.stab":"Selección estabilizadora: se favorece el valor medio, así que tras {n} generaciones la curva es más alta y estrecha con la misma media.",
  "t5.disr":"Selección disruptiva: se favorecen ambos extremos, así que tras {n} generaciones la curva se hunde en el centro y se forman dos picos.","t6":"Hugo de Vries, estudiando la onagra, propuso la teoría de la mutación: pueden surgir especies nuevas por cambios grandes y repentinos en un solo paso (saltación). Darwin veía la evolución como gradual, por pequeñas variaciones; de Vries dijo que las mutaciones son al azar y sin dirección.",
  "t7":"Radiación adaptativa: un antepasado se extiende a muchos hábitats y evoluciona en muchas formas. Los pinzones de Darwin surgieron de pinzones comedores de semillas en las islas Galápagos; los marsupiales australianos se diversificaron desde un tronco común y se parecen a mamíferos placentarios de otros continentes (evolución convergente).","c.trait":"valor del rasgo →",
  "q5":"¿Qué tipo de selección natural es este? {s}","s5a":"Pregunta qué valores del rasgo sobreviven mejor: un extremo, el centro o ambos extremos.",
  "s5.dir":"Se favorece un extremo, así que la curva se desplaza hacia un lado: direccional.","s5.stab":"Se favorece el centro y se eliminan los extremos: estabilizadora.",
  "s5.disr":"Se favorecen ambos extremos frente al centro: disruptiva.","sc.0":"Cuando la corteza de los árboles cerca de las fábricas se oscureció por el hollín, las polillas moteadas oscuras se hicieron comunes.",
  "sc.1":"Tras años rociando el mismo insecticida, la mayoría de los mosquitos de una ciudad son resistentes.","sc.2":"Los bebés de peso medio al nacer sobreviven mejor que los muy ligeros o muy pesados.",
  "sc.3":"Las lagartijas de tamaño medio sobreviven mejor; las muy pequeñas y las muy grandes mueren más.","sc.4":"Las aves rompesemillas con picos pequeños o grandes se alimentan bien; las de pico mediano pasan hambre.",
  "sc.5":"En una costa de arena clara y rocas oscuras, los caracoles claros y los oscuros se esconden bien, pero los de color medio son devorados.","q6":"Selección estabilizadora: una población es {a} % pequeña, {b} % mediana y {c} % grande. Las pequeñas y grandes sobreviven un {x} %, las medianas un {m} %. ¿Qué fracción de los supervivientes es mediana?",
  "s6c":"Sube la fracción de la forma media: la selección mantiene la media y elimina los extremos.","und.ty":"selección: {t}"
 },
 hi:{
  "sw.i.moths":"कारखानों की कालिख ने पेड़ों की छाल को काला कर दिया है। पक्षी उन पतंगों का शिकार करते हैं जो आसानी से दिखते हैं।","sw.i.giraffe":"जिराफ़ ऊँचे पेड़ों की पत्तियाँ खाते हैं। सूखे साल में नीचे की पत्तियाँ खत्म हो जाती हैं।","sw.i.bacteria":"अस्पताल में एक रोगी प्रतिजैविक (जीवाणुओं को मारने वाली दवा) लेता है।","sw.i.finches":"एक सूखे द्वीप पर फिंच (छोटे पक्षियों) के खाने के लिए केवल बड़े, कठोर बीज बचे हैं।","sw.i.birth":"अस्पताल में डॉक्टर देखते हैं कि जन्म के समय शिशुओं का भार कितना है।","sw.i.seed":"बीज तोड़ने वाले पक्षी छोटे नरम बीज और बड़े कठोर बीज खाते हैं, पर मध्यम बीज कम।","sw.start":"शुरू में समूह का {p0} % हिस्सा {A} है; बाकी {B} हैं।","sw.idea":"<b>प्राकृतिक वरण</b>: जीव एक-दूसरे से अलग होते हैं, और कई अंतर उनकी संतानों में जाते हैं। जो अपने घर के लिए बेहतर अनुकूल होते हैं, वे बचते हैं और ज़्यादा संतानें पैदा करते हैं, इसलिए उनका प्रकार ज़्यादा आम हो जाता है।","sw.take":"1000 संतानें लीजिए: {A} {nA} और {B} {nB}। {A} में से {sA} % बचते हैं = {a}; {B} में से {sB} % बचते हैं = {b}। इसलिए अगली बार {A} का हिस्सा {a} ÷ {ab} = <b>{p1} %</b> है।","sw.rep1":"इसे {n} बार दोहराइए (पीढ़ियाँ): {A} का हिस्सा <b>{pn} %</b> हो जाता है।","sw.rep":"इसे {n} बार दोहराइए (पीढ़ियाँ): {A} का हिस्सा <b>{pn} %</b> हो जाता है।","sw.gt90one":"चूँकि {sA} % का मान {sB} % से ज़्यादा है, उनका हिस्सा <b>बढ़ता</b> रहता है और {k} पीढ़ी बाद 90 % तक पहुँच जाता है।","sw.gt90":"चूँकि {sA} % का मान {sB} % से ज़्यादा है, उनका हिस्सा <b>बढ़ता</b> रहता है और {k} पीढ़ियों बाद 90 % तक पहुँच जाता है।","sw.gt":"चूँकि {sA} % का मान {sB} % से ज़्यादा है, उनका हिस्सा <b>बढ़ता</b> रहता है।","sw.lt":"चूँकि {sA} % का मान {sB} % से कम है, उनका हिस्सा <b>घटता</b> है, क्योंकि वे कम बचते हैं।","sw.eq":"चूँकि {sA} % और {sB} % बराबर हैं, उनका हिस्सा <b>उतना ही रहता है</b>, क्योंकि दोनों बराबर बचते हैं।","sw.e.moths":"काले पतंगे काली छाल पर छिप जाते हैं; हल्के रंग वाले खा लिए जाते हैं।","sw.e.giraffe":"जिराफ़ों की गर्दनें पहले से अलग-अलग थीं; खिंचाव संतानों में नहीं जाता (लैमार्क गलत थे, डार्विन सही थे)।","sw.e.bacteria":"दवा प्रतिरोध पैदा नहीं करती; वह बस थोड़े-से प्रतिरोधी जीवाणुओं को बढ़ने के लिए छोड़ देती है। डॉक्टर की दी हुई दवा का पूरा कोर्स हमेशा पूरा कीजिए।","sw.e.finches":"मोटी चोंच कठोर बीज तोड़ लेती है, इसलिए उनकी संतानों को मोटी चोंच विरासत में मिलती है।","sw.e.birth":"\"{ty}\" वरण में बीच वाले जीतते हैं: औसत वैसा ही रहता है और दोनों छोर दुर्लभ होते जाते हैं।","sw.e.seed":"\"{ty}\" वरण में दोनों छोर जीतते हैं, इसलिए समूह दो शिखरों में बँट सकता है।","sw.try":"करके देखिए: \"रूप B की उत्तरजीविता\" स्लाइडर बदलिए और पीढ़ियों की पट्टियों के ऊपर सुनहरा % लेबल देखिए।",
  "g1t1":"कृत्रिम चयन: मनुष्य चुनते हैं कि कौन-से पौधे या जंतु जनन करें। हर पीढ़ी में सबसे लंबे भुट्टे या सबसे अधिक दूध देने वाली गायें चुनने से औसत गुण बदल जाता है; इसी तरह जंगली सरसों से पत्तागोभी, फूलगोभी और ब्रोकली बनीं।","g1t2":"जब कोई समष्टि (नदी, पहाड़ या समुद्र से) बँट जाती है और दोनों भाग अलग परिस्थितियों में रहते हैं, तो वे अलग-अलग बदलते हैं और दो जातियाँ बन सकते हैं। पर्यावरण यदि जाति के अनुकूलन से तेज़ बदले, तो उसकी संख्या घटती है और वह विलुप्त हो सकती है।","g1q":"एक किसान के मक्के के भुट्टों की औसत लंबाई {m} cm है। वह केवल {s} cm औसत वाले भुट्टों के बीज बोता है। अंतर का लगभग आधा अगली फसल में जाता है। अगले वर्ष कितनी औसत लंबाई की आशा करे?","g1s1":"चयन अंतर: {d} cm","g1a":"लगभग {x} cm","g2q":"आवास घटने से {N} जंतुओं की एक समष्टि हर वर्ष {p} % घटती है। 3 वर्ष बाद लगभग कितने बचेंगे?","g2a":"लगभग {n}: आवास की रक्षा के बिना यह विलुप्ति की ओर है",
  "name":"प्राकृतिक वरण और अनुकूलन",
  "fsub":"p = बेहतर अनुकूलित रूप A का हिस्सा, sA और sB = A और B की उत्तरजीविता; हर पीढ़ी में A : B, sA ÷ sB से गुणा होता है",
  "idea":"जीवों में विभिन्नताएँ होती हैं और कई विभिन्नताएँ वंशागत होती हैं। अपने परिवेश के लिए बेहतर अनुकूलित जीव अधिक जीवित रहते हैं और अधिक संतान छोड़ते हैं, इसलिए उनके वंशागत लक्षण पीढ़ी-दर-पीढ़ी आम होते जाते हैं।",
  "p.p0":"शुरू में रूप A","p.sA":"रूप A की उत्तरजीविता","p.sB":"रूप B की उत्तरजीविता","p.n":"पीढ़ियाँ",
  "ex.moths":"🦋 कालिख वाले पेड़ों पर पेपर्ड मॉथ","ex.giraffe":"🦒 जिराफ़ की गर्दन: लैमार्क बनाम डार्विन","ex.bacteria":"💊 अस्पताल में प्रतिजैविक प्रतिरोध","ex.finches":"🐦 सूखे में डार्विन की फिंच",
  "a.moths":"काले पतंगे","b.moths":"हल्के पतंगे","a.giraffe":"लंबी गर्दन","b.giraffe":"छोटी गर्दन","a.bacteria":"प्रतिरोधी जीवाणु","b.bacteria":"अन्य जीवाणु","a.finches":"मोटी चोंच","b.finches":"पतली चोंच",
  "v.start":"शुरू में {A}","v.p1":"1 पीढ़ी बाद {A}","v.pn":"{n} पीढ़ियों बाद {A}","v.w":"हर पीढ़ी अनुपात में बदलाव","v.k90":"90 % तक पहुँचने में पीढ़ियाँ","v.surv":"1000 में से जीवित (A + B)",
  "c.gen":"पीढ़ी {k}","c.axis":"हर पीढ़ी में {A} का %","c.surv":"1000 में से: {a} A और {b} B जीवित","c.dar":"डार्विन: विभिन्नता + वरण ✓","c.lam":"लैमार्क: खिंचाव वंशागत ✗",
  "t1":"{A} शुरू में {p} % हैं। वे {sA} % बार जीवित रहते हैं, {B} केवल {sB} %: 1 पीढ़ी बाद {A} {p1} % और {n} पीढ़ियों बाद {pn} % हो जाते हैं।",
  "t2":"हर पीढ़ी में {A} : {B} का अनुपात {sA} ÷ {sB} = {w} से गुणा होता है।",
  "t3.moths":"कालिख से पेड़ों की छाल काली हो गई, इसलिए पक्षियों को हल्के पतंगे आसानी से दिखे; काले पतंगे बचे और आम हो गए। हवा साफ़ होने पर उल्टा हुआ।",
  "t3.giraffe":"लैमार्क मानते थे कि खिंचने से गर्दन लंबी हुई और यह संतान को मिला; डार्विन ने बेहतर समझाया: जिराफ़ों में पहले से विभिन्नता थी, लंबी गर्दन वालों को अधिक भोजन मिला और उन्होंने अधिक संतानें छोड़ीं।",
  "t3.bacteria":"प्रतिजैविक प्रतिरोध पैदा नहीं करता; वह बाकी जीवाणुओं को मारता है और कुछ प्रतिरोधी जीवाणु बढ़ जाते हैं। पूछिए: दवा का पूरा कोर्स क्यों पूरा करना चाहिए?",
  "t3.finches":"सूखे में केवल बड़े, कठोर बीज बचे; मोटी चोंच वाली फिंच उन्हें तोड़ सकीं, इसलिए अगली पीढ़ी में चोंचें मोटी हो गईं।",
  "t4":"वरण केवल उन्हीं विभिन्नताओं पर काम करता है जो पहले से हैं और वंशागत हैं; पर्यावरण तय करता है कौन-सी विभिन्नता उपयोगी है।",
  "q1":"बोर्ड पर: {A} शुरू में {p} % हैं। {A} {sA} % बार और {B} {sB} % बार जीवित रहते हैं। एक पीढ़ी बाद {A} का हिस्सा कितना होगा?",
  "s1a":"1000 में से: {A} = 1000 × {p} % × {sA} % = {a}; {B} = 1000 × {q} % × {sB} % = {b}",
  "a1":"{A}: 1 पीढ़ी बाद {p1} % ({n} बाद {pn} %)",
  "q2":"1000 पतंगों में {x} % काले हैं। पक्षी काले पतंगों में से {a} % और हल्कों में से {b} % को जीवित छोड़ते हैं। बचे हुओं में कितने प्रतिशत काले हैं?",
  "s2a":"काले: 1000 × {x} % × {a} % = {d}; हल्के: 1000 × {y} % × {b} % = {l}",
  "q3":"10,00,000 जीवाणुओं में {r} प्रतिरोधी हैं। प्रतिजैविक बाकी के 99 % को मारता है और प्रतिरोधी किसी को नहीं। बचे हुओं में कितने प्रतिशत प्रतिरोधी हैं?",
  "s3a":"बचे: {r} प्रतिरोधी + बाकी का 1 % = {s}",
  "q4":"दो रूप 1 : 1 से शुरू होते हैं। रूप A के जीवित रहने की संभावना दोगुनी है। {n} पीढ़ियों बाद रूप A कितने प्रतिशत होगा?",
  "s4a":"हर पीढ़ी अनुपात दोगुना होता है: 2ⁿ : 1, n = {n} → {m} : 1",
  "p.ty":"वरण का प्रकार","ty.dir":"दिशात्मक",
  "ty.stab":"स्थायीकारी","ty.disr":"विदारक",
  "ex.birth":"👶 अस्पताल में जन्म के समय भार","ex.seed":"🐦 बीज तोड़ने वाले पक्षियों की चोंच",
  "a.birth":"मध्यम भार वाले शिशु","b.birth":"बहुत हल्के या बहुत भारी शिशु",
  "a.seed":"छोटी या बड़ी चोंच","b.seed":"मध्यम चोंच",
  "t3.birth":"स्थायीकारी वरण: जन्म के समय मध्यम भार वाले शिशुओं के जीवित रहने की संभावना सबसे अधिक होती है, इसलिए औसत वही रहता है और दोनों छोर दुर्लभ होते जाते हैं। आधुनिक चिकित्सा ने यह वरण बहुत कमज़ोर कर दिया है।","t3.seed":"विदारक वरण: छोटी चोंच मुलायम बीज संभालती है और बड़ी चोंच कठोर बीज तोड़ती है, पर मध्यम चोंच दोनों काम ठीक से नहीं कर पाती, इसलिए दोनों छोर बढ़ते हैं और समष्टि दो शिखरों में बँट सकती है।",
  "t5.dir":"दिशात्मक वरण: एक छोर को लाभ मिलता है, इसलिए {n} पीढ़ियों में पूरा वक्र एक ओर खिसक जाता है (काले पतंगे, प्रतिरोधी जीवाणु)।","t5.stab":"स्थायीकारी वरण: बीच वाले मान को लाभ मिलता है, इसलिए {n} पीढ़ियों बाद वक्र उसी औसत के साथ ऊँचा और सँकरा हो जाता है।",
  "t5.disr":"विदारक वरण: दोनों छोरों को लाभ मिलता है, इसलिए {n} पीढ़ियों बाद वक्र बीच में दब जाता है और दो शिखर बनते हैं।","t6":"ह्यूगो डी व्रीज़ ने इवनिंग प्राइमरोज़ पर काम करके उत्परिवर्तन सिद्धांत दिया: नई जातियाँ एक ही चरण में बड़े, अचानक परिवर्तनों (साल्टेशन) से बन सकती हैं। डार्विन विकास को छोटी विविधताओं से होने वाला क्रमिक परिवर्तन मानते थे; डी व्रीज़ के अनुसार उत्परिवर्तन यादृच्छिक और दिशाहीन होते हैं।",
  "t7":"अनुकूली विकिरण: एक पूर्वज कई आवासों में फैलकर कई रूपों में विकसित होता है। डार्विन की फिंच गैलापैगोस द्वीपों पर बीज खाने वाली फिंच से बनीं; ऑस्ट्रेलियाई शिशुधानी प्राणी एक ही पूर्वज वंश से विकिरित हुए और दूसरे महाद्वीपों के अपरा स्तनधारियों जैसे दिखते हैं (अभिसारी विकास)।","c.trait":"लक्षण का मान →",
  "q5":"यह किस प्रकार का प्राकृतिक वरण है? {s}","s5a":"पूछिए कि लक्षण के कौन से मान सबसे अच्छे से जीवित रहते हैं: एक छोर, बीच का, या दोनों छोर।",
  "s5.dir":"एक छोर को लाभ मिलता है, इसलिए वक्र एक ओर खिसकता है: दिशात्मक।","s5.stab":"बीच वाले को लाभ और दोनों छोर हटते हैं: स्थायीकारी।",
  "s5.disr":"बीच की तुलना में दोनों छोरों को लाभ: विदारक।","sc.0":"कारखानों के पास पेड़ों की छाल कालिख से काली होने के बाद काले पेपर्ड पतंगे आम हो गए।",
  "sc.1":"वर्षों तक एक ही कीटनाशक छिड़कने के बाद एक शहर के अधिकतर मच्छर प्रतिरोधी हो गए।","sc.2":"जन्म के समय मध्यम भार वाले शिशु बहुत हल्के या बहुत भारी शिशुओं से बेहतर जीवित रहते हैं।",
  "sc.3":"मध्यम आकार की छिपकलियाँ सबसे अच्छे से जीवित रहती हैं; बहुत छोटी और बहुत बड़ी अधिक मरती हैं।","sc.4":"छोटी या बड़ी चोंच वाले बीज तोड़ने वाले पक्षी अच्छी तरह खाते हैं; मध्यम चोंच वाले भूखे रहते हैं।",
  "sc.5":"हल्की रेत और गहरी चट्टानों वाले तट पर हल्के और गहरे घोंघे छिप जाते हैं, पर मध्यम रंग वाले खा लिए जाते हैं।","q6":"स्थायीकारी वरण: एक समष्टि में {a} % छोटे, {b} % मध्यम और {c} % बड़े सदस्य हैं। छोटे और बड़े {x} % जीवित रहते हैं, मध्यम {m} %। जीवितों में मध्यम का हिस्सा कितना है?",
  "s6c":"बीच वाले रूप का हिस्सा बढ़ता है: वरण औसत को बनाए रखता है और छोरों को हटाता है।","und.ty":"वरण: {t}"
 },
 te:{
  "sw.i.moths":"ఫ్యాక్టరీల మసి చెట్ల బెరడును నల్లగా మార్చింది. పక్షులు సులభంగా కనిపించే చిమ్మటలను వేటాడతాయి.","sw.i.giraffe":"జిరాఫీలు ఎత్తైన చెట్ల ఆకులు తింటాయి. కరువు సంవత్సరంలో కింది ఆకులు అయిపోతాయి.","sw.i.bacteria":"ఆసుపత్రిలో ఒక రోగి యాంటీబయోటిక్ (బ్యాక్టీరియాను చంపే మందు) తీసుకుంటాడు.","sw.i.finches":"ఒక ఎండిన దీవిలో ఫించ్‌లకు (చిన్న పక్షులు) తినడానికి పెద్ద, గట్టి విత్తనాలు మాత్రమే మిగిలాయి.","sw.i.birth":"ఆసుపత్రిలో వైద్యులు పుట్టినప్పుడు శిశువుల బరువు ఎంత ఉందో చూస్తారు.","sw.i.seed":"విత్తనాలు పగలగొట్టే పక్షులు మెత్తని చిన్న విత్తనాలు, గట్టి పెద్ద విత్తనాలు తింటాయి, కానీ మధ్యస్థ విత్తనాలు తక్కువ.","sw.start":"మొదట్లో గుంపులో {p0} % {A}; మిగతావి {B}.","sw.idea":"<b>ప్రకృతి వరణం</b>: జీవులు ఒకదానికొకటి భిన్నంగా ఉంటాయి, చాలా తేడాలు వాటి పిల్లలకు అందుతాయి. తమ నివాసానికి బాగా సరిపోయేవి బతికి ఎక్కువ పిల్లలను కంటాయి, కాబట్టి వాటి రకం ఎక్కువగా కనిపిస్తుంది.","sw.take":"1000 పిల్లలను తీసుకోండి: {A}: {nA}, {B}: {nB}. బతికేవి: {A}: {nA} × {sA} % = {a}; {B}: {nB} × {sB} % = {b}. కాబట్టి తర్వాతి తరంలో {A} వాటా {a} ÷ {ab} = <b>{p1} %</b>.","sw.rep1":"దీన్ని {n} సారి చేయండి (తరాలు): {A} వాటా <b>{pn} %</b> అవుతుంది.","sw.rep":"దీన్ని {n} సార్లు చేయండి (తరాలు): {A} వాటా <b>{pn} %</b> అవుతుంది.","sw.gt90one":"{sA} % విలువ {sB} % కంటే ఎక్కువ కాబట్టి వాటి వాటా <b>పెరుగుతూనే</b> ఉంటుంది; {k} తరం తర్వాత 90 % చేరుతుంది.","sw.gt90":"{sA} % విలువ {sB} % కంటే ఎక్కువ కాబట్టి వాటి వాటా <b>పెరుగుతూనే</b> ఉంటుంది; {k} తరాల తర్వాత 90 % చేరుతుంది.","sw.gt":"{sA} % విలువ {sB} % కంటే ఎక్కువ కాబట్టి వాటి వాటా <b>పెరుగుతూనే</b> ఉంటుంది.","sw.lt":"{sA} % విలువ {sB} % కంటే తక్కువ కాబట్టి వాటి వాటా <b>తగ్గుతుంది</b>, ఎందుకంటే అవి తక్కువగా బతుకుతాయి.","sw.eq":"{sA} %, {sB} % సమానం కాబట్టి వాటి వాటా <b>అలాగే ఉంటుంది</b>, ఎందుకంటే రెండూ సమానంగా బతుకుతాయి.","sw.e.moths":"నల్ల చిమ్మటలు నల్లని బెరడుపై దాక్కుంటాయి; లేత రంగువి తినబడతాయి.","sw.e.giraffe":"జిరాఫీలకు ముందే వేర్వేరు మెడలు ఉన్నాయి; సాగదీయడం పిల్లలకు అందదు (లామార్క్ తప్పు, డార్విన్ సరైనవారు).","sw.e.bacteria":"మందు నిరోధకతను సృష్టించదు; అది కొద్దిగా ఉన్న నిరోధక బ్యాక్టీరియా పెరగడానికి వదిలేస్తుంది. వైద్యుడు ఇచ్చిన మందుల కోర్సును ఎప్పుడూ పూర్తి చేయండి.","sw.e.finches":"లోతైన ముక్కులు గట్టి విత్తనాలను పగలగొడతాయి, కాబట్టి వాటి పిల్లలకు లోతైన ముక్కులు వారసత్వంగా వస్తాయి.","sw.e.birth":"\"{ty}\" వరణంలో మధ్యలో ఉన్నవి గెలుస్తాయి: సగటు అలాగే ఉంటుంది, రెండు అంచులూ అరుదవుతాయి.","sw.e.seed":"\"{ty}\" వరణంలో రెండు అంచులూ గెలుస్తాయి, కాబట్టి గుంపు రెండు శిఖరాలుగా విడిపోవచ్చు.","sw.try":"ప్రయత్నించండి: \"రూపం B మనుగడ\" స్లైడర్‌ను మార్చి, తరాల పట్టీల పైన బంగారు రంగు % గుర్తును చూడండి.",
  "g1t1":"కృత్రిమ ఎంపిక: ఏ మొక్కలు లేదా జంతువులు సంతానం ఇవ్వాలో మనుషులు ఎంచుకుంటారు. ప్రతి తరంలో పొడవైన కంకులు లేదా ఎక్కువ పాలిచ్చే ఆవులను ఎంచుకుంటే సగటు లక్షణం మారుతుంది; ఇలాగే అడవి ఆవాల మొక్క నుంచి క్యాబేజీ, కాలీఫ్లవర్, బ్రోకలీ వచ్చాయి.","g1t2":"ఒక జనాభా (నది, పర్వతాలు లేదా సముద్రంతో) విడిపోయి రెండు భాగాలు వేరు పరిస్థితుల్లో జీవిస్తే అవి విడివిడిగా మారి రెండు జాతులుగా అవ్వవచ్చు. పర్యావరణం జాతి అనుకూలన కంటే వేగంగా మారితే దాని సంఖ్య తగ్గి అంతరించిపోవచ్చు.","g1q":"ఒక రైతు మొక్కజొన్న కంకుల సగటు పొడవు {m} cm. అతను {s} cm సగటు ఉన్న కంకుల విత్తనాలనే నాటుతాడు. తేడాలో సుమారు సగం తర్వాతి పంటకు వస్తుంది. వచ్చే ఏడాది ఎంత సగటు పొడవు ఆశించవచ్చు?","g1s1":"ఎంపిక తేడా: {d} cm","g1a":"సుమారు {x} cm","g2q":"ఆవాసం తగ్గడం వల్ల {N} జంతువుల జనాభా ప్రతి ఏడాది {p} % తగ్గుతుంది. 3 ఏళ్ల తర్వాత సుమారు ఎన్ని మిగులుతాయి?","g2a":"సుమారు {n}: ఆవాస రక్షణ లేకపోతే అంతరించే దిశలో ఉంది",
  "name":"ప్రకృతి వరణం, అనుకూలనం",
  "fsub":"p = బాగా అనుకూలించిన రూపం A వాటా, sA, sB = A, B మనుగడ; ప్రతి తరంలో A : B, sA ÷ sB తో గుణించబడుతుంది",
  "idea":"జీవుల్లో వైవిధ్యాలు ఉంటాయి, చాలా వైవిధ్యాలు వారసత్వంగా వస్తాయి. పరిసరాలకు బాగా అనుకూలించినవి ఎక్కువగా మనుగడ సాగించి ఎక్కువ సంతానాన్ని ఇస్తాయి, కాబట్టి వాటి లక్షణాలు తరతరాలుగా సాధారణమవుతాయి.",
  "p.p0":"మొదట్లో రూపం A","p.sA":"రూపం A మనుగడ","p.sB":"రూపం B మనుగడ","p.n":"తరాలు",
  "ex.moths":"🦋 మసి చెట్లపై పెప్పర్డ్ చిమ్మటలు","ex.giraffe":"🦒 జిరాఫీ మెడ: లామార్క్, డార్విన్","ex.bacteria":"💊 ఆసుపత్రిలో యాంటీబయోటిక్ నిరోధకత","ex.finches":"🐦 కరువులో డార్విన్ ఫించ్‌లు",
  "a.moths":"నల్ల చిమ్మటలు","b.moths":"లేత చిమ్మటలు","a.giraffe":"పొడవాటి మెడలు","b.giraffe":"పొట్టి మెడలు","a.bacteria":"నిరోధక బ్యాక్టీరియా","b.bacteria":"ఇతర బ్యాక్టీరియా","a.finches":"లోతైన ముక్కులు","b.finches":"సన్నని ముక్కులు",
  "v.start":"మొదట్లో {A}","v.p1":"1 తరం తర్వాత {A}","v.pn":"{n} తరాల తర్వాత {A}","v.w":"ప్రతి తరం నిష్పత్తి మార్పు","v.k90":"90 % చేరడానికి తరాలు","v.surv":"1000 లో బతికినవి (A + B)",
  "c.gen":"తరం {k}","c.axis":"ప్రతి తరంలో {A} %","c.surv":"1000 లో: {a} A, {b} B బతుకుతాయి","c.dar":"డార్విన్: వైవిధ్యం + వరణం ✓","c.lam":"లామార్క్: సాగదీత వారసత్వం ✗",
  "t1":"{A} మొదట్లో {p} %. అవి {sA} % సార్లు బతుకుతాయి, {B} {sB} % మాత్రమే: 1 తరం తర్వాత {A} {p1} %, {n} తరాల తర్వాత {pn} %.",
  "t2":"ప్రతి తరంలో {A} : {B} నిష్పత్తి {sA} ÷ {sB} = {w} తో గుణించబడుతుంది.",
  "t3.moths":"మసితో చెట్ల బెరడు నల్లబడింది, కాబట్టి పక్షులకు లేత చిమ్మటలు సులభంగా కనిపించాయి; నల్లవి బతికి సాధారణమయ్యాయి. గాలి శుభ్రమయ్యాక ఇది తిరగబడింది.",
  "t3.giraffe":"సాగదీయడం వల్ల మెడ పొడవై అది వారసత్వంగా వచ్చిందని లామార్క్ అనుకున్నాడు; డార్విన్ బాగా వివరించాడు: జిరాఫీల్లో ముందే వైవిధ్యం ఉంది, పొడవాటి మెడవాటికి ఎక్కువ ఆహారం దొరికి ఎక్కువ పిల్లలు కలిగాయి.",
  "t3.bacteria":"యాంటీబయోటిక్ నిరోధకతను సృష్టించదు; ఇతరవాటిని చంపి, కొన్ని నిరోధక బ్యాక్టీరియా పెరగడానికి వదులుతుంది. అడగండి: మందుల కోర్సు ఎందుకు పూర్తి చేయాలి?",
  "t3.finches":"కరువులో పెద్ద, గట్టి గింజలే మిగిలాయి; లోతైన ముక్కుల ఫించ్‌లు వాటిని పగలగొట్టగలిగాయి, కాబట్టి తర్వాతి తరానికి లోతైన ముక్కులు వచ్చాయి.",
  "t4":"వరణం ఇప్పటికే ఉన్న, వారసత్వంగా వచ్చే వైవిధ్యాలపైనే పనిచేస్తుంది; ఏ వైవిధ్యం ఉపయోగకరమో పరిసరాలు నిర్ణయిస్తాయి.",
  "q1":"బోర్డుపై: {A} మొదట్లో {p} %. {A} {sA} % సార్లు, {B} {sB} % సార్లు బతుకుతాయి. ఒక తరం తర్వాత {A} వాటా ఎంత?",
  "s1a":"1000 లో: {A} = 1000 × {p} % × {sA} % = {a}; {B} = 1000 × {q} % × {sB} % = {b}",
  "a1":"{A}: 1 తరం తర్వాత {p1} % ({n} తర్వాత {pn} %)",
  "q2":"1000 చిమ్మటల్లో {x} % నల్లవి. పక్షులు నల్లవాటిలో {a} %, లేతవాటిలో {b} % ను బతకనిస్తాయి. బతికినవాటిలో ఎంత శాతం నల్లవి?",
  "s2a":"నల్లవి: 1000 × {x} % × {a} % = {d}; లేతవి: 1000 × {y} % × {b} % = {l}",
  "q3":"10,00,000 బ్యాక్టీరియాలో {r} నిరోధకమైనవి. యాంటీబయోటిక్ ఇతరవాటిలో 99 % ను చంపుతుంది, నిరోధకమైనవాటిని చంపదు. బతికినవాటిలో ఎంత శాతం నిరోధకమైనవి?",
  "s3a":"బతికినవి: {r} నిరోధక + ఇతరవాటిలో 1 % = {s}",
  "q4":"రెండు రూపాలు 1 : 1 తో మొదలవుతాయి. రూపం A బతికే అవకాశం రెట్టింపు. {n} తరాల తర్వాత రూపం A ఎంత శాతం?",
  "s4a":"ప్రతి తరం నిష్పత్తి రెట్టింపవుతుంది: 2ⁿ : 1, n = {n} → {m} : 1",
  "p.ty":"వరణం రకం","ty.dir":"దిశాత్మక",
  "ty.stab":"స్థిరీకరణ","ty.disr":"విదారక",
  "ex.birth":"👶 ఆసుపత్రిలో పుట్టినప్పుడు బరువు","ex.seed":"🐦 విత్తనాలు పగలగొట్టే పక్షుల ముక్కులు",
  "a.birth":"మధ్యస్థ బరువు శిశువులు","b.birth":"చాలా తేలిక లేదా చాలా బరువైన శిశువులు",
  "a.seed":"చిన్న లేదా పెద్ద ముక్కులు","b.seed":"మధ్యస్థ ముక్కులు",
  "t3.birth":"స్థిరీకరణ వరణం: పుట్టినప్పుడు మధ్యస్థ బరువున్న శిశువులు బతికే అవకాశం ఎక్కువ, కాబట్టి సగటు అలాగే ఉంటుంది, రెండు అంచులు అరుదవుతాయి. ఆధునిక వైద్యం ఈ వరణాన్ని చాలా బలహీనపరిచింది.","t3.seed":"విదారక వరణం: చిన్న ముక్కులు మెత్తని విత్తనాలను, పెద్ద ముక్కులు గట్టి విత్తనాలను పగలగొడతాయి, కానీ మధ్యస్థ ముక్కులు రెండూ సరిగా చేయలేవు; కాబట్టి రెండు అంచులు పెరుగుతాయి, జనాభా రెండు శిఖరాలుగా విడిపోవచ్చు.",
  "t5.dir":"దిశాత్మక వరణం: ఒక అంచుకు ప్రయోజనం, కాబట్టి {n} తరాల్లో వక్రం మొత్తం ఒక వైపుకు జరుగుతుంది (నల్ల చిమ్మటలు, నిరోధక బ్యాక్టీరియా).","t5.stab":"స్థిరీకరణ వరణం: మధ్య విలువకు ప్రయోజనం, కాబట్టి {n} తరాల తర్వాత అదే సగటుతో వక్రం ఎత్తుగా, ఇరుకుగా అవుతుంది.",
  "t5.disr":"విదారక వరణం: రెండు అంచులకు ప్రయోజనం, కాబట్టి {n} తరాల తర్వాత వక్రం మధ్యలో కుంగి రెండు శిఖరాలు ఏర్పడతాయి.","t6":"హ్యూగో డి వ్రీస్ ఈవినింగ్ ప్రైమ్‌రోజ్ మొక్కపై పరిశోధించి ఉత్పరివర్తన సిద్ధాంతం ప్రతిపాదించారు: ఒకే అడుగులో పెద్ద, ఆకస్మిక మార్పుల (సాల్టేషన్) ద్వారా కొత్త జాతులు ఏర్పడవచ్చు. డార్విన్ పరిణామాన్ని చిన్న వైవిధ్యాల ద్వారా క్రమంగా జరిగేదిగా చూశారు; ఉత్పరివర్తనాలు యాదృచ్ఛికం, దిశ లేనివి అని డి వ్రీస్ అన్నారు.",
  "t7":"అనుకూల వికిరణం: ఒక పూర్వీకుడు అనేక ఆవాసాలకు విస్తరించి అనేక రూపాలుగా పరిణామం చెందుతాడు. డార్విన్ ఫించ్ పక్షులు గాలపగోస్ దీవుల్లో విత్తనాలు తినే ఫించ్‌ల నుంచి ఏర్పడ్డాయి; ఆస్ట్రేలియా శిశుకోశ క్షీరదాలు ఒకే పూర్వీక వంశం నుంచి వికిరణం చెంది, ఇతర ఖండాల జరాయు క్షీరదాల్లా కనిపిస్తాయి (అభిసరణ పరిణామం).","c.trait":"లక్షణం విలువ →",
  "q5":"ఇది ఏ రకమైన ప్రకృతి వరణం? {s}","s5a":"లక్షణం యొక్క ఏ విలువలు బాగా బతుకుతాయో అడగండి: ఒక అంచు, మధ్య, లేదా రెండు అంచులు.",
  "s5.dir":"ఒక అంచుకు ప్రయోజనం, కాబట్టి వక్రం ఒక వైపుకు జరుగుతుంది: దిశాత్మక.","s5.stab":"మధ్యకు ప్రయోజనం, అంచులు తొలగుతాయి: స్థిరీకరణ.",
  "s5.disr":"మధ్య కంటే రెండు అంచులకు ప్రయోజనం: విదారక.","sc.0":"కర్మాగారాల దగ్గర చెట్ల బెరడు మసితో నల్లబడిన తర్వాత నల్ల పెప్పర్డ్ చిమ్మటలు ఎక్కువయ్యాయి.",
  "sc.1":"ఏళ్ల తరబడి ఒకే కీటకనాశినిని చల్లిన తర్వాత ఒక పట్టణంలోని దోమల్లో ఎక్కువ భాగం నిరోధకమయ్యాయి.","sc.2":"పుట్టినప్పుడు మధ్యస్థ బరువున్న శిశువులు చాలా తేలిక లేదా చాలా బరువైన శిశువుల కంటే బాగా బతుకుతారు.",
  "sc.3":"మధ్యస్థ పరిమాణం ఉన్న బల్లులు బాగా బతుకుతాయి; చాలా చిన్నవి, చాలా పెద్దవి ఎక్కువగా చనిపోతాయి.","sc.4":"చిన్న లేదా పెద్ద ముక్కులున్న విత్తనాలు పగలగొట్టే పక్షులు బాగా తింటాయి; మధ్యస్థ ముక్కులవి ఆకలితో ఉంటాయి.",
  "sc.5":"లేత ఇసుక, ముదురు రాళ్లున్న తీరంలో లేత, ముదురు నత్తలు దాగుతాయి, కానీ మధ్యస్థ రంగు నత్తలను తినేస్తారు.","q6":"స్థిరీకరణ వరణం: ఒక జనాభాలో {a} % చిన్నవి, {b} % మధ్యస్థం, {c} % పెద్దవి. చిన్నవి, పెద్దవి {x} %, మధ్యస్థం {m} % బతుకుతాయి. బతికిన వాటిలో మధ్యస్థం వాటా ఎంత?",
  "s6c":"మధ్య రూపం వాటా పెరుగుతుంది: వరణం సగటును ఉంచి అంచులను తొలగిస్తుంది.","und.ty":"వరణం: {t}"
 },
 ta:{
  "sw.i.moths":"தொழிற்சாலைப் புகைக்கரி மரப்பட்டையைக் கருப்பாக்கிவிட்டது. எளிதில் தெரியும் அந்துப்பூச்சிகளைப் பறவைகள் வேட்டையாடுகின்றன.","sw.i.giraffe":"ஒட்டகச்சிவிங்கிகள் உயரமான மரங்களின் இலைகளை உண்கின்றன. வறண்ட ஆண்டில் தாழ்வான இலைகள் தீர்ந்துவிடுகின்றன.","sw.i.bacteria":"மருத்துவமனையில் ஒரு நோயாளி நுண்ணுயிர் எதிர்ப்பி (பாக்டீரியாவைக் கொல்லும் மருந்து) எடுத்துக்கொள்கிறார்.","sw.i.finches":"ஒரு வறண்ட தீவில் பிஞ்ச் குருவிகள் (சிறு பறவைகள்) உண்ணப் பெரிய, கடினமான விதைகள் மட்டுமே மீதமுள்ளன.","sw.i.birth":"மருத்துவமனையில் பிறக்கும்போது குழந்தைகளின் எடை எவ்வளவு என்று மருத்துவர்கள் பார்க்கிறார்கள்.","sw.i.seed":"விதை உடைக்கும் பறவைகள் மென்மையான சிறிய விதைகளையும் கடினமான பெரிய விதைகளையும் உண்கின்றன, ஆனால் நடுத்தர விதைகள் குறைவு.","sw.start":"தொடக்கத்தில் கூட்டத்தில் {p0} %: {A}; மீதமுள்ளவை: {B}.","sw.idea":"<b>இயற்கைத் தேர்வு</b>: உயிரினங்கள் ஒன்றுக்கொன்று வேறுபடுகின்றன, பல வேறுபாடுகள் அவற்றின் குட்டிகளுக்குச் செல்கின்றன. தங்கள் வாழிடத்துக்கு நன்கு பொருந்துபவை பிழைத்து அதிகக் குட்டிகளை ஈனுகின்றன, எனவே அவற்றின் வகை அதிகமாகிறது.","sw.take":"1000 குட்டிகளை எடுத்துக்கொள்ளுங்கள்: {A}: {nA}, {B}: {nB}. பிழைப்பவை: {A}: {nA} × {sA} % = {a}; {B}: {nB} × {sB} % = {b}. எனவே அடுத்த முறை {A} பங்கு: {a} ÷ {ab} = <b>{p1} %</b>.","sw.rep1":"இதை {n} முறை செய்யுங்கள் (தலைமுறைகள்): {A} பங்கு <b>{pn} %</b> ஆகிறது.","sw.rep":"இதை {n} முறை செய்யுங்கள் (தலைமுறைகள்): {A} பங்கு <b>{pn} %</b> ஆகிறது.","sw.gt90one":"{sA} % என்பது {sB} % ஐ விட அதிகம், எனவே அவற்றின் பங்கு <b>வளர்ந்துகொண்டே</b> இருக்கிறது; {k} தலைமுறைக்குப் பின் 90 % ஐ அடைகிறது.","sw.gt90":"{sA} % என்பது {sB} % ஐ விட அதிகம், எனவே அவற்றின் பங்கு <b>வளர்ந்துகொண்டே</b> இருக்கிறது; {k} தலைமுறைகளுக்குப் பின் 90 % ஐ அடைகிறது.","sw.gt":"{sA} % என்பது {sB} % ஐ விட அதிகம், எனவே அவற்றின் பங்கு <b>வளர்ந்துகொண்டே</b> இருக்கிறது.","sw.lt":"{sA} % என்பது {sB} % ஐ விடக் குறைவு, எனவே அவற்றின் பங்கு <b>சுருங்குகிறது</b>, ஏனெனில் அவை குறைவாகப் பிழைக்கின்றன.","sw.eq":"{sA} %, {sB} % இரண்டும் சமம், எனவே அவற்றின் பங்கு <b>மாறாமல் இருக்கிறது</b>, ஏனெனில் இரண்டும் சமமாகப் பிழைக்கின்றன.","sw.e.moths":"கருமை அந்துப்பூச்சிகள் கருப்புப் பட்டையில் மறைகின்றன; வெளிர் நிறமானவை உண்ணப்படுகின்றன.","sw.e.giraffe":"ஒட்டகச்சிவிங்கிகளுக்கு ஏற்கெனவே வெவ்வேறு கழுத்துகள் இருந்தன; நீட்டுவது குட்டிகளுக்குக் கடத்தப்படுவதில்லை (லாமார்க் தவறு, டார்வின் சரி).","sw.e.bacteria":"மருந்து எதிர்ப்புத் திறனை உருவாக்குவதில்லை; எதிர்ப்புள்ள சில பாக்டீரியாக்கள் பெருக அது விட்டுவிடுகிறது. மருத்துவர் தரும் மருந்தை எப்போதும் முழுமையாக முடியுங்கள்.","sw.e.finches":"தடித்த அலகுகள் கடினமான விதைகளை உடைக்கின்றன, எனவே அவற்றின் குட்டிகள் தடித்த அலகுகளை மரபுரிமையாகப் பெறுகின்றன.","sw.e.birth":"\"{ty}\" தேர்வில் நடுவில் உள்ளவை வெல்கின்றன: சராசரி மாறாது, இரு முனைகளும் அரிதாகின்றன.","sw.e.seed":"\"{ty}\" தேர்வில் இரு முனைகளும் வெல்கின்றன, எனவே கூட்டம் இரண்டு உச்சங்களாகப் பிரியலாம்.","sw.try":"முயன்று பாருங்கள்: \"வடிவம் B பிழைப்பு\" நகர்த்தியை மாற்றி, தலைமுறைப் பட்டைகளுக்கு மேலே உள்ள தங்க நிற % குறியைப் பாருங்கள்.",
  "g1t1":"செயற்கைத் தேர்வு: எந்தத் தாவரங்கள் அல்லது விலங்குகள் இனப்பெருக்கம் செய்யலாம் என்று மனிதர்கள் தேர்கிறார்கள். ஒவ்வொரு தலைமுறையிலும் நீளமான கதிர்களையோ அதிகம் பால் தரும் பசுக்களையோ தேர்ந்தால் சராசரிப் பண்பு மாறுகிறது; இப்படித்தான் காட்டுக் கடுகிலிருந்து முட்டைக்கோஸ், காலிஃபிளவர், புரோக்கோலி உருவாயின.","g1t2":"ஒரு கூட்டம் (ஆறு, மலைகள் அல்லது கடலால்) பிரிக்கப்பட்டு இரு பகுதிகளும் வேறு சூழலில் வாழ்ந்தால், அவை தனித்தனியே மாறி இரண்டு சிற்றினங்களாகலாம். சூழல் ஒரு சிற்றினம் தகவமைவதை விட வேகமாக மாறினால், அதன் எண்ணிக்கை குறைந்து அது அழியலாம்.","g1q":"ஒரு உழவரின் மக்காச்சோளக் கதிர்களின் சராசரி நீளம் {m} cm. அவர் {s} cm சராசரி உள்ள கதிர்களின் விதைகளை மட்டும் விதைக்கிறார். வேறுபாட்டில் சுமார் பாதி அடுத்த பயிருக்குச் செல்கிறது. அடுத்த ஆண்டு என்ன சராசரி நீளம் எதிர்பார்க்கலாம்?","g1s1":"தேர்வு வேறுபாடு: {d} cm","g1a":"சுமார் {x} cm","g2q":"வாழிடம் சுருங்குவதால் {N} விலங்குகளின் கூட்டம் ஒவ்வொரு ஆண்டும் {p} % குறைகிறது. 3 ஆண்டுகளுக்குப் பின் சுமார் எத்தனை மீதமிருக்கும்?","g2a":"சுமார் {n}: வாழிடப் பாதுகாப்பு இல்லையெனில் அழிவை நோக்கிச் செல்கிறது",
  "name":"இயற்கைத் தேர்வு மற்றும் தகவமைப்பு",
  "fsub":"p = நன்கு தகவமைந்த வடிவம் A யின் பங்கு, sA, sB = A, B பிழைக்கும் விகிதம்; ஒவ்வொரு தலைமுறையிலும் A : B, sA ÷ sB ஆல் பெருக்கப்படுகிறது",
  "idea":"உயிரினங்களில் வேறுபாடுகள் உள்ளன; பல வேறுபாடுகள் மரபு வழியாகக் கடத்தப்படுகின்றன. சூழலுக்கு நன்கு தகவமைந்தவை அதிகம் பிழைத்து அதிக சந்ததிகளை விடுகின்றன; எனவே அவற்றின் பண்புகள் தலைமுறை தலைமுறையாகப் பொதுவாகின்றன.",
  "p.p0":"தொடக்கத்தில் வடிவம் A","p.sA":"வடிவம் A பிழைப்பு","p.sB":"வடிவம் B பிழைப்பு","p.n":"தலைமுறைகள்",
  "ex.moths":"🦋 புகைக்கரி மரங்களில் அந்துப்பூச்சிகள்","ex.giraffe":"🦒 ஒட்டகச்சிவிங்கி கழுத்து: லாமார்க், டார்வின்","ex.bacteria":"💊 மருத்துவமனையில் நுண்ணுயிர் எதிர்ப்பி எதிர்ப்பு","ex.finches":"🐦 வறட்சியில் டார்வின் பிஞ்ச் குருவிகள்",
  "a.moths":"கருமை அந்துப்பூச்சிகள்","b.moths":"வெளிர் அந்துப்பூச்சிகள்","a.giraffe":"நீண்ட கழுத்துகள்","b.giraffe":"குட்டைக் கழுத்துகள்","a.bacteria":"எதிர்ப்புள்ள பாக்டீரியா","b.bacteria":"மற்ற பாக்டீரியா","a.finches":"தடித்த அலகுகள்","b.finches":"மெல்லிய அலகுகள்",
  "v.start":"தொடக்கத்தில் {A}","v.p1":"1 தலைமுறைக்குப் பின் {A}","v.pn":"{n} தலைமுறைகளுக்குப் பின் {A}","v.w":"ஒவ்வொரு தலைமுறையும் விகித மாற்றம்","v.k90":"90 % அடையத் தலைமுறைகள்","v.surv":"1000 இல் பிழைத்தவை (A + B)",
  "c.gen":"தலைமுறை {k}","c.axis":"ஒவ்வொரு தலைமுறையிலும் {A} %","c.surv":"1000 இல்: {a} A, {b} B பிழைக்கின்றன","c.dar":"டார்வின்: வேறுபாடு + தேர்வு ✓","c.lam":"லாமார்க்: நீட்சி கடத்தப்படும் ✗",
  "t1":"{A} தொடக்கத்தில் {p} %. அவை {sA} % பிழைக்கின்றன, {B} {sB} % மட்டுமே: 1 தலைமுறைக்குப் பின் {A} {p1} %, {n} தலைமுறைகளுக்குப் பின் {pn} %.",
  "t2":"ஒவ்வொரு தலைமுறையிலும் {A} : {B} விகிதம் {sA} ÷ {sB} = {w} ஆல் பெருக்கப்படுகிறது.",
  "t3.moths":"புகைக்கரியால் மரப்பட்டை கருத்தது; எனவே பறவைகளுக்கு வெளிர் அந்துப்பூச்சிகள் எளிதாகத் தெரிந்தன; கருமையானவை பிழைத்துப் பெருகின. காற்று தூய்மையானதும் இது மாறியது.",
  "t3.giraffe":"நீட்டுவதால் கழுத்து நீண்டு அது சந்ததிக்குக் கடத்தப்பட்டது என்று லாமார்க் நினைத்தார்; டார்வின் சிறப்பாக விளக்கினார்: ஒட்டகச்சிவிங்கிகளில் ஏற்கெனவே வேறுபாடு இருந்தது; நீண்ட கழுத்துடையவை அதிக உணவு பெற்று அதிக குட்டிகளை விட்டன.",
  "t3.bacteria":"நுண்ணுயிர் எதிர்ப்பி எதிர்ப்புத்திறனை உருவாக்குவதில்லை; மற்றவற்றைக் கொன்று, சில எதிர்ப்புள்ள பாக்டீரியாக்கள் பெருக விடுகிறது. கேளுங்கள்: மருந்தை ஏன் முழுமையாக உட்கொள்ள வேண்டும்?",
  "t3.finches":"வறட்சியில் பெரிய, கடினமான விதைகளே மிஞ்சின; தடித்த அலகுள்ள பிஞ்ச் குருவிகள் அவற்றை உடைக்க முடிந்தது; அடுத்த தலைமுறைக்குத் தடித்த அலகுகள் வந்தன.",
  "t4":"ஏற்கெனவே உள்ள, மரபு வழியாகக் கடத்தப்படும் வேறுபாடுகளின் மீது மட்டுமே தேர்வு செயல்படுகிறது; எந்த வேறுபாடு பயனுள்ளது என்பதைச் சூழல் முடிவு செய்கிறது.",
  "q1":"பலகையில்: {A} தொடக்கத்தில் {p} %. {A} {sA} %, {B} {sB} % பிழைக்கின்றன. ஒரு தலைமுறைக்குப் பின் {A} பங்கு எவ்வளவு?",
  "s1a":"1000 இல்: {A} = 1000 × {p} % × {sA} % = {a}; {B} = 1000 × {q} % × {sB} % = {b}",
  "a1":"{A}: 1 தலைமுறைக்குப் பின் {p1} % ({n} க்குப் பின் {pn} %)",
  "q2":"1000 அந்துப்பூச்சிகளில் {x} % கருமையானவை. பறவைகள் கருமையானவற்றில் {a} %, வெளிர்களில் {b} % ஐ உயிருடன் விடுகின்றன. பிழைத்தவற்றில் எத்தனை சதவீதம் கருமையானவை?",
  "s2a":"கருமை: 1000 × {x} % × {a} % = {d}; வெளிர்: 1000 × {y} % × {b} % = {l}",
  "q3":"10,00,000 பாக்டீரியாக்களில் {r} எதிர்ப்புள்ளவை. நுண்ணுயிர் எதிர்ப்பி மற்றவற்றில் 99 % ஐக் கொல்கிறது, எதிர்ப்புள்ளவற்றைக் கொல்வதில்லை. பிழைத்தவற்றில் எத்தனை சதவீதம் எதிர்ப்புள்ளவை?",
  "s3a":"பிழைத்தவை: {r} எதிர்ப்புள்ளவை + மற்றவற்றில் 1 % = {s}",
  "q4":"இரண்டு வடிவங்கள் 1 : 1 என்று தொடங்குகின்றன. வடிவம் A பிழைக்கும் வாய்ப்பு இரு மடங்கு. {n} தலைமுறைகளுக்குப் பின் வடிவம் A எத்தனை சதவீதம்?",
  "s4a":"ஒவ்வொரு தலைமுறையிலும் விகிதம் இரு மடங்காகிறது: 2ⁿ : 1, n = {n} → {m} : 1",
  "p.ty":"தேர்வின் வகை","ty.dir":"திசை சார்",
  "ty.stab":"நிலைப்படுத்தும்","ty.disr":"பிளவுபடுத்தும்",
  "ex.birth":"👶 மருத்துவமனையில் பிறப்பு எடை","ex.seed":"🐦 விதை உடைக்கும் பறவைகளின் அலகுகள்",
  "a.birth":"நடுத்தர எடைக் குழந்தைகள்","b.birth":"மிகக் குறைந்த அல்லது மிக அதிக எடைக் குழந்தைகள்",
  "a.seed":"சிறிய அல்லது பெரிய அலகுகள்","b.seed":"நடுத்தர அலகுகள்",
  "t3.birth":"நிலைப்படுத்தும் தேர்வு: நடுத்தரப் பிறப்பு எடைக் குழந்தைகள் பிழைக்கும் வாய்ப்பு அதிகம், எனவே சராசரி மாறாமல் இருக்க இரு முனைகளும் அரிதாகின்றன. நவீன மருத்துவம் இந்தத் தேர்வை மிகவும் பலவீனமாக்கியுள்ளது.","t3.seed":"பிளவுபடுத்தும் தேர்வு: சிறிய அலகுகள் மென்மையான விதைகளையும் பெரிய அலகுகள் கடின விதைகளையும் கையாளுகின்றன, நடுத்தர அலகுகள் இரண்டையும் சரியாகச் செய்ய முடியாது; எனவே இரு முனைகளும் அதிகரித்து இனத்தொகை இரு உச்சங்களாகப் பிரியலாம்.",
  "t5.dir":"திசை சார் தேர்வு: ஒரு முனைக்கு நன்மை, எனவே {n} தலைமுறைகளில் வளைவு முழுவதும் ஒரு பக்கம் நகர்கிறது (கருப்பு அந்துப்பூச்சிகள், எதிர்ப்புத்திறன் பாக்டீரியா).","t5.stab":"நிலைப்படுத்தும் தேர்வு: நடு மதிப்புக்கு நன்மை, எனவே {n} தலைமுறைகளுக்குப் பின் அதே சராசரியுடன் வளைவு உயரமாகவும் குறுகலாகவும் ஆகிறது.",
  "t5.disr":"பிளவுபடுத்தும் தேர்வு: இரு முனைகளுக்கும் நன்மை, எனவே {n} தலைமுறைகளுக்குப் பின் வளைவு நடுவில் தாழ்ந்து இரண்டு உச்சங்கள் உருவாகின்றன.","t6":"ஹியூகோ டி விரிஸ் ஈவினிங் ப்ரிம்ரோஸ் தாவரத்தை ஆராய்ந்து சடுதிமாற்றக் கொள்கையை முன்வைத்தார்: ஒரே படியில் பெரிய, திடீர் மாற்றங்களால் (சால்டேஷன்) புதிய சிற்றினங்கள் தோன்றலாம். டார்வின் பரிணாமத்தைச் சிறிய வேறுபாடுகளால் படிப்படியாக நிகழ்வதாகக் கண்டார்; சடுதிமாற்றங்கள் தற்செயலானவை, திசையற்றவை என்றார் டி விரிஸ்.",
  "t7":"தகவமைப்புப் பரவல்: ஒரு மூதாதை பல வாழிடங்களுக்குப் பரவிப் பல வடிவங்களாகப் பரிணமிக்கிறது. டார்வின் குருவிகள் கலபகோஸ் தீவுகளில் விதை உண்ணும் குருவிகளிலிருந்து தோன்றின; ஆஸ்திரேலியப் பை பாலூட்டிகள் ஒரே மூதாதை வழியிலிருந்து பரவி, பிற கண்டங்களின் நஞ்சுக்கொடிப் பாலூட்டிகளைப் போலத் தோன்றுகின்றன (குவிப் பரிணாமம்).","c.trait":"பண்பின் மதிப்பு →",
  "q5":"இது எந்த வகை இயற்கைத் தேர்வு? {s}","s5a":"பண்பின் எந்த மதிப்புகள் நன்றாகப் பிழைக்கின்றன எனக் கேளுங்கள்: ஒரு முனை, நடு, அல்லது இரு முனைகள்.",
  "s5.dir":"ஒரு முனைக்கு நன்மை, எனவே வளைவு ஒரு பக்கம் நகர்கிறது: திசை சார்.","s5.stab":"நடுவுக்கு நன்மை, முனைகள் நீக்கப்படுகின்றன: நிலைப்படுத்தும்.",
  "s5.disr":"நடுவை விட இரு முனைகளுக்கும் நன்மை: பிளவுபடுத்தும்.","sc.0":"தொழிற்சாலைகள் அருகே மரப்பட்டைகள் புகைக்கரியால் கருத்த பின், கருப்பு அந்துப்பூச்சிகள் பெருகின.",
  "sc.1":"ஆண்டுக்கணக்கில் ஒரே பூச்சிக்கொல்லியைத் தெளித்த பின், ஒரு நகரின் பெரும்பாலான கொசுக்கள் எதிர்ப்புத்திறன் பெற்றன.","sc.2":"நடுத்தரப் பிறப்பு எடைக் குழந்தைகள் மிகக் குறைந்த அல்லது மிக அதிக எடைக் குழந்தைகளை விட நன்றாகப் பிழைக்கின்றனர்.",
  "sc.3":"நடுத்தர அளவுப் பல்லிகள் நன்றாகப் பிழைக்கின்றன; மிகச் சிறியவையும் மிகப் பெரியவையும் அதிகம் இறக்கின்றன.","sc.4":"சிறிய அல்லது பெரிய அலகு கொண்ட விதை உடைக்கும் பறவைகள் நன்கு உண்கின்றன; நடுத்தர அலகு கொண்டவை பசியில் வாடுகின்றன.",
  "sc.5":"வெளிர் மணலும் இருண்ட பாறைகளும் உள்ள கரையில் வெளிர், இருண்ட நத்தைகள் மறைந்திருக்கின்றன, ஆனால் நடுத்தர நிற நத்தைகள் உண்ணப்படுகின்றன.","q6":"நிலைப்படுத்தும் தேர்வு: ஒரு இனத்தொகையில் {a} % சிறியவை, {b} % நடுத்தரம், {c} % பெரியவை. சிறியவையும் பெரியவையும் {x} %, நடுத்தரம் {m} % பிழைக்கின்றன. பிழைத்தவற்றில் நடுத்தரத்தின் பங்கு என்ன?",
  "s6c":"நடு வடிவத்தின் பங்கு உயர்கிறது: தேர்வு சராசரியைக் காத்து முனைகளை நீக்குகிறது.","und.ty":"தேர்வு: {t}"
 },
 kn:{
  "sw.i.moths":"ಕಾರ್ಖಾನೆಗಳ ಮಸಿ ಮರದ ತೊಗಟೆಯನ್ನು ಕಪ್ಪಾಗಿಸಿದೆ. ಸುಲಭವಾಗಿ ಕಾಣುವ ಪತಂಗಗಳನ್ನು ಹಕ್ಕಿಗಳು ಬೇಟೆಯಾಡುತ್ತವೆ.","sw.i.giraffe":"ಜಿರಾಫೆಗಳು ಎತ್ತರದ ಮರಗಳ ಎಲೆಗಳನ್ನು ತಿನ್ನುತ್ತವೆ. ಬರಗಾಲದ ವರ್ಷದಲ್ಲಿ ಕೆಳಗಿನ ಎಲೆಗಳು ಮುಗಿದುಹೋಗುತ್ತವೆ.","sw.i.bacteria":"ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಒಬ್ಬ ರೋಗಿ ಪ್ರತಿಜೀವಕ (ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುವ ಔಷಧ) ತೆಗೆದುಕೊಳ್ಳುತ್ತಾನೆ.","sw.i.finches":"ಒಂದು ಒಣ ದ್ವೀಪದಲ್ಲಿ ಫಿಂಚ್‌ಗಳಿಗೆ (ಪುಟ್ಟ ಹಕ್ಕಿಗಳು) ತಿನ್ನಲು ದೊಡ್ಡ, ಗಟ್ಟಿ ಬೀಜಗಳು ಮಾತ್ರ ಉಳಿದಿವೆ.","sw.i.birth":"ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಹುಟ್ಟುವಾಗ ಶಿಶುಗಳ ತೂಕ ಎಷ್ಟು ಎಂದು ವೈದ್ಯರು ನೋಡುತ್ತಾರೆ.","sw.i.seed":"ಬೀಜ ಒಡೆಯುವ ಹಕ್ಕಿಗಳು ಮೃದುವಾದ ಸಣ್ಣ ಬೀಜಗಳನ್ನು ಮತ್ತು ಗಟ್ಟಿಯಾದ ದೊಡ್ಡ ಬೀಜಗಳನ್ನು ತಿನ್ನುತ್ತವೆ, ಆದರೆ ಮಧ್ಯಮ ಬೀಜಗಳು ಕಡಿಮೆ.","sw.start":"ಆರಂಭದಲ್ಲಿ ಗುಂಪಿನಲ್ಲಿ {p0} %: {A}; ಉಳಿದವು: {B}.","sw.idea":"<b>ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ</b>: ಜೀವಿಗಳು ಒಂದಕ್ಕೊಂದು ಭಿನ್ನವಾಗಿರುತ್ತವೆ, ಅನೇಕ ವ್ಯತ್ಯಾಸಗಳು ಅವುಗಳ ಮರಿಗಳಿಗೆ ಸಾಗುತ್ತವೆ. ತಮ್ಮ ನೆಲೆಗೆ ಚೆನ್ನಾಗಿ ಹೊಂದುವವು ಉಳಿದು ಹೆಚ್ಚು ಮರಿಗಳನ್ನು ಪಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವುಗಳ ಬಗೆ ಹೆಚ್ಚು ಸಾಮಾನ್ಯವಾಗುತ್ತದೆ.","sw.take":"1000 ಮರಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ: {A}: {nA}, {B}: {nB}. ಉಳಿಯುವವು: {A}: {nA} × {sA} % = {a}; {B}: {nB} × {sB} % = {b}. ಆದ್ದರಿಂದ ಮುಂದಿನ ಸಲ {A} ಪಾಲು: {a} ÷ {ab} = <b>{p1} %</b>.","sw.rep1":"ಇದನ್ನು {n} ಬಾರಿ ಮಾಡಿ (ತಲೆಮಾರುಗಳು): {A} ಪಾಲು <b>{pn} %</b> ಆಗುತ್ತದೆ.","sw.rep":"ಇದನ್ನು {n} ಬಾರಿ ಮಾಡಿ (ತಲೆಮಾರುಗಳು): {A} ಪಾಲು <b>{pn} %</b> ಆಗುತ್ತದೆ.","sw.gt90one":"{sA} % ಎಂಬುದು {sB} % ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅವುಗಳ ಪಾಲು <b>ಬೆಳೆಯುತ್ತಲೇ</b> ಇರುತ್ತದೆ; {k} ತಲೆಮಾರಿನ ನಂತರ 90 % ತಲುಪುತ್ತದೆ.","sw.gt90":"{sA} % ಎಂಬುದು {sB} % ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅವುಗಳ ಪಾಲು <b>ಬೆಳೆಯುತ್ತಲೇ</b> ಇರುತ್ತದೆ; {k} ತಲೆಮಾರುಗಳ ನಂತರ 90 % ತಲುಪುತ್ತದೆ.","sw.gt":"{sA} % ಎಂಬುದು {sB} % ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅವುಗಳ ಪಾಲು <b>ಬೆಳೆಯುತ್ತಲೇ</b> ಇರುತ್ತದೆ.","sw.lt":"{sA} % ಎಂಬುದು {sB} % ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅವುಗಳ ಪಾಲು <b>ಕುಗ್ಗುತ್ತದೆ</b>, ಏಕೆಂದರೆ ಅವು ಕಡಿಮೆ ಉಳಿಯುತ್ತವೆ.","sw.eq":"{sA} % ಮತ್ತು {sB} % ಸಮ, ಆದ್ದರಿಂದ ಅವುಗಳ ಪಾಲು <b>ಹಾಗೆಯೇ ಇರುತ್ತದೆ</b>, ಏಕೆಂದರೆ ಎರಡೂ ಸಮವಾಗಿ ಉಳಿಯುತ್ತವೆ.","sw.e.moths":"ಕಪ್ಪು ಪತಂಗಗಳು ಕಪ್ಪು ತೊಗಟೆಯ ಮೇಲೆ ಅಡಗುತ್ತವೆ; ತಿಳಿ ಬಣ್ಣದವು ತಿನ್ನಲ್ಪಡುತ್ತವೆ.","sw.e.giraffe":"ಜಿರಾಫೆಗಳಿಗೆ ಮೊದಲೇ ಬೇರೆ ಬೇರೆ ಕುತ್ತಿಗೆಗಳಿದ್ದವು; ಚಾಚುವುದು ಮರಿಗಳಿಗೆ ಸಾಗುವುದಿಲ್ಲ (ಲಾಮಾರ್ಕ್ ತಪ್ಪು, ಡಾರ್ವಿನ್ ಸರಿ).","sw.e.bacteria":"ಔಷಧ ನಿರೋಧಕತೆಯನ್ನು ಸೃಷ್ಟಿಸುವುದಿಲ್ಲ; ಕೆಲವೇ ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹೆಚ್ಚಲು ಅದು ಬಿಟ್ಟುಬಿಡುತ್ತದೆ. ವೈದ್ಯರು ಕೊಡುವ ಔಷಧದ ಪೂರ್ಣ ಅವಧಿಯನ್ನು ಯಾವಾಗಲೂ ಮುಗಿಸಿ.","sw.e.finches":"ದಪ್ಪ ಕೊಕ್ಕುಗಳು ಗಟ್ಟಿ ಬೀಜಗಳನ್ನು ಒಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವುಗಳ ಮರಿಗಳಿಗೆ ದಪ್ಪ ಕೊಕ್ಕುಗಳು ಆನುವಂಶಿಕವಾಗಿ ಬರುತ್ತವೆ.","sw.e.birth":"\"{ty}\" ಆಯ್ಕೆಯಲ್ಲಿ ಮಧ್ಯದವು ಗೆಲ್ಲುತ್ತವೆ: ಸರಾಸರಿ ಹಾಗೆಯೇ ಇರುತ್ತದೆ, ಎರಡೂ ಅಂಚುಗಳು ಅಪರೂಪವಾಗುತ್ತವೆ.","sw.e.seed":"\"{ty}\" ಆಯ್ಕೆಯಲ್ಲಿ ಎರಡೂ ಅಂಚುಗಳು ಗೆಲ್ಲುತ್ತವೆ, ಆದ್ದರಿಂದ ಗುಂಪು ಎರಡು ಶಿಖರಗಳಾಗಿ ಒಡೆಯಬಹುದು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ರೂಪ B ಉಳಿವು\" ಸ್ಲೈಡರ್ ಬದಲಿಸಿ, ತಲೆಮಾರಿನ ಪಟ್ಟಿಗಳ ಮೇಲಿನ ಚಿನ್ನದ ಬಣ್ಣದ % ಗುರುತನ್ನು ನೋಡಿ.",
  "g1t1":"ಕೃತಕ ಆಯ್ಕೆ: ಯಾವ ಸಸ್ಯ ಅಥವಾ ಪ್ರಾಣಿ ಸಂತಾನ ಮಾಡಬೇಕು ಎಂದು ಮನುಷ್ಯರು ಆರಿಸುತ್ತಾರೆ. ಪ್ರತಿ ಪೀಳಿಗೆಯಲ್ಲಿ ಉದ್ದದ ತೆನೆಗಳು ಅಥವಾ ಹೆಚ್ಚು ಹಾಲು ಕೊಡುವ ಹಸುಗಳನ್ನು ಆರಿಸಿದರೆ ಸರಾಸರಿ ಲಕ್ಷಣ ಬದಲಾಗುತ್ತದೆ; ಹೀಗೆಯೇ ಕಾಡು ಸಾಸಿವೆಯಿಂದ ಎಲೆಕೋಸು, ಹೂಕೋಸು, ಬ್ರೊಕೊಲಿ ಬಂದವು.","g1t2":"ಒಂದು ಸಮೂಹ (ನದಿ, ಪರ್ವತ ಅಥವಾ ಸಮುದ್ರದಿಂದ) ಬೇರ್ಪಟ್ಟು ಎರಡು ಭಾಗಗಳು ಬೇರೆ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿದ್ದರೆ, ಅವು ಪ್ರತ್ಯೇಕವಾಗಿ ಬದಲಾಗಿ ಎರಡು ಪ್ರಭೇದಗಳಾಗಬಹುದು. ಪರಿಸರ ಪ್ರಭೇದದ ಹೊಂದಾಣಿಕೆಗಿಂತ ವೇಗವಾಗಿ ಬದಲಾದರೆ ಅದರ ಸಂಖ್ಯೆ ಕುಸಿದು ಅಳಿಯಬಹುದು.","g1q":"ಒಬ್ಬ ರೈತನ ಮೆಕ್ಕೆಜೋಳದ ತೆನೆಗಳ ಸರಾಸರಿ ಉದ್ದ {m} cm. ಅವನು {s} cm ಸರಾಸರಿ ತೆನೆಗಳ ಬೀಜಗಳನ್ನು ಮಾತ್ರ ಬಿತ್ತುತ್ತಾನೆ. ವ್ಯತ್ಯಾಸದ ಸುಮಾರು ಅರ್ಧ ಮುಂದಿನ ಬೆಳೆಗೆ ಹೋಗುತ್ತದೆ. ಮುಂದಿನ ವರ್ಷ ಎಷ್ಟು ಸರಾಸರಿ ಉದ್ದ ನಿರೀಕ್ಷಿಸಬಹುದು?","g1s1":"ಆಯ್ಕೆ ವ್ಯತ್ಯಾಸ: {d} cm","g1a":"ಸುಮಾರು {x} cm","g2q":"ಆವಾಸ ಕುಗ್ಗುವುದರಿಂದ {N} ಪ್ರಾಣಿಗಳ ಸಮೂಹ ಪ್ರತಿ ವರ್ಷ {p} % ಕಡಿಮೆಯಾಗುತ್ತದೆ. 3 ವರ್ಷಗಳ ನಂತರ ಸುಮಾರು ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?","g2a":"ಸುಮಾರು {n}: ಆವಾಸ ರಕ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ ಅಳಿವಿನತ್ತ ಸಾಗುತ್ತದೆ",
  "name":"ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ ಮತ್ತು ಹೊಂದಾಣಿಕೆ",
  "fsub":"p = ಉತ್ತಮವಾಗಿ ಹೊಂದಿಕೊಂಡ ರೂಪ A ಯ ಪಾಲು, sA, sB = A, B ಉಳಿವು; ಪ್ರತಿ ತಲೆಮಾರಿನಲ್ಲಿ A : B, sA ÷ sB ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ",
  "idea":"ಜೀವಿಗಳಲ್ಲಿ ವ್ಯತ್ಯಾಸಗಳಿವೆ, ಅನೇಕ ವ್ಯತ್ಯಾಸಗಳು ಆನುವಂಶಿಕವಾಗಿ ಬರುತ್ತವೆ. ಪರಿಸರಕ್ಕೆ ಉತ್ತಮವಾಗಿ ಹೊಂದಿಕೊಂಡವು ಹೆಚ್ಚು ಬದುಕುಳಿದು ಹೆಚ್ಚು ಸಂತಾನ ಬಿಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಅವುಗಳ ಲಕ್ಷಣಗಳು ತಲೆಮಾರಿನಿಂದ ತಲೆಮಾರಿಗೆ ಸಾಮಾನ್ಯವಾಗುತ್ತವೆ.",
  "p.p0":"ಆರಂಭದಲ್ಲಿ ರೂಪ A","p.sA":"ರೂಪ A ಉಳಿವು","p.sB":"ರೂಪ B ಉಳಿವು","p.n":"ತಲೆಮಾರುಗಳು",
  "ex.moths":"🦋 ಮಸಿ ಮರಗಳ ಮೇಲೆ ಪತಂಗಗಳು","ex.giraffe":"🦒 ಜಿರಾಫೆಯ ಕುತ್ತಿಗೆ: ಲಾಮಾರ್ಕ್, ಡಾರ್ವಿನ್","ex.bacteria":"💊 ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಪ್ರತಿಜೀವಕ ನಿರೋಧಕತೆ","ex.finches":"🐦 ಬರಗಾಲದಲ್ಲಿ ಡಾರ್ವಿನ್ ಫಿಂಚ್‌ಗಳು",
  "a.moths":"ಕಪ್ಪು ಪತಂಗಗಳು","b.moths":"ತಿಳಿ ಪತಂಗಗಳು","a.giraffe":"ಉದ್ದ ಕುತ್ತಿಗೆಗಳು","b.giraffe":"ಗಿಡ್ಡ ಕುತ್ತಿಗೆಗಳು","a.bacteria":"ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ","b.bacteria":"ಇತರ ಬ್ಯಾಕ್ಟೀರಿಯಾ","a.finches":"ದಪ್ಪ ಕೊಕ್ಕುಗಳು","b.finches":"ತೆಳು ಕೊಕ್ಕುಗಳು",
  "v.start":"ಆರಂಭದಲ್ಲಿ {A}","v.p1":"1 ತಲೆಮಾರಿನ ನಂತರ {A}","v.pn":"{n} ತಲೆಮಾರುಗಳ ನಂತರ {A}","v.w":"ಪ್ರತಿ ತಲೆಮಾರಿನ ಅನುಪಾತ ಬದಲಾವಣೆ","v.k90":"90 % ತಲುಪಲು ತಲೆಮಾರುಗಳು","v.surv":"1000 ರಲ್ಲಿ ಉಳಿದವು (A + B)",
  "c.gen":"ತಲೆಮಾರು {k}","c.axis":"ಪ್ರತಿ ತಲೆಮಾರಿನಲ್ಲಿ {A} %","c.surv":"1000 ರಲ್ಲಿ: {a} A, {b} B ಉಳಿಯುತ್ತವೆ","c.dar":"ಡಾರ್ವಿನ್: ವ್ಯತ್ಯಾಸ + ಆಯ್ಕೆ ✓","c.lam":"ಲಾಮಾರ್ಕ್: ಚಾಚುವಿಕೆ ಆನುವಂಶಿಕ ✗",
  "t1":"{A} ಆರಂಭದಲ್ಲಿ {p} %. ಅವು {sA} % ಉಳಿಯುತ್ತವೆ, {B} {sB} % ಮಾತ್ರ: 1 ತಲೆಮಾರಿನ ನಂತರ {A} {p1} %, {n} ತಲೆಮಾರುಗಳ ನಂತರ {pn} %.",
  "t2":"ಪ್ರತಿ ತಲೆಮಾರಿನಲ್ಲಿ {A} : {B} ಅನುಪಾತ {sA} ÷ {sB} = {w} ಯಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ.",
  "t3.moths":"ಮಸಿಯಿಂದ ಮರದ ತೊಗಟೆ ಕಪ್ಪಾಯಿತು; ಹಕ್ಕಿಗಳಿಗೆ ತಿಳಿ ಪತಂಗಗಳು ಸುಲಭವಾಗಿ ಕಂಡವು; ಕಪ್ಪು ಪತಂಗಗಳು ಉಳಿದು ಸಾಮಾನ್ಯವಾದವು. ಗಾಳಿ ಶುದ್ಧವಾದ ಮೇಲೆ ಇದು ತಿರುಗಿತು.",
  "t3.giraffe":"ಚಾಚುವುದರಿಂದ ಕುತ್ತಿಗೆ ಉದ್ದವಾಗಿ ಅದು ಮರಿಗಳಿಗೆ ಬರುತ್ತದೆ ಎಂದು ಲಾಮಾರ್ಕ್ ತಿಳಿದಿದ್ದರು; ಡಾರ್ವಿನ್ ಉತ್ತಮವಾಗಿ ವಿವರಿಸಿದರು: ಜಿರಾಫೆಗಳಲ್ಲಿ ಮೊದಲೇ ವ್ಯತ್ಯಾಸವಿತ್ತು, ಉದ್ದ ಕುತ್ತಿಗೆಯವಕ್ಕೆ ಹೆಚ್ಚು ಆಹಾರ ಸಿಕ್ಕಿ ಹೆಚ್ಚು ಮರಿಗಳಾದವು.",
  "t3.bacteria":"ಪ್ರತಿಜೀವಕ ನಿರೋಧಕತೆಯನ್ನು ಸೃಷ್ಟಿಸುವುದಿಲ್ಲ; ಇತರವನ್ನು ಕೊಂದು, ಕೆಲವು ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹೆಚ್ಚಲು ಬಿಡುತ್ತದೆ. ಕೇಳಿ: ಔಷಧದ ಪೂರ್ಣ ಅವಧಿಯನ್ನು ಏಕೆ ಮುಗಿಸಬೇಕು?",
  "t3.finches":"ಬರಗಾಲದಲ್ಲಿ ದೊಡ್ಡ, ಗಟ್ಟಿ ಬೀಜಗಳು ಮಾತ್ರ ಉಳಿದವು; ದಪ್ಪ ಕೊಕ್ಕಿನ ಫಿಂಚ್‌ಗಳು ಅವನ್ನು ಒಡೆಯಬಲ್ಲವಾಗಿದ್ದವು; ಮುಂದಿನ ತಲೆಮಾರಿಗೆ ದಪ್ಪ ಕೊಕ್ಕುಗಳು ಬಂದವು.",
  "t4":"ಈಗಾಗಲೇ ಇರುವ, ಆನುವಂಶಿಕವಾಗಿ ಬರುವ ವ್ಯತ್ಯಾಸಗಳ ಮೇಲೆ ಮಾತ್ರ ಆಯ್ಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ಯಾವ ವ್ಯತ್ಯಾಸ ಉಪಯುಕ್ತ ಎಂದು ಪರಿಸರ ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {A} ಆರಂಭದಲ್ಲಿ {p} %. {A} {sA} %, {B} {sB} % ಉಳಿಯುತ್ತವೆ. ಒಂದು ತಲೆಮಾರಿನ ನಂತರ {A} ಪಾಲು ಎಷ್ಟು?",
  "s1a":"1000 ರಲ್ಲಿ: {A} = 1000 × {p} % × {sA} % = {a}; {B} = 1000 × {q} % × {sB} % = {b}",
  "a1":"{A}: 1 ತಲೆಮಾರಿನ ನಂತರ {p1} % ({n} ನಂತರ {pn} %)",
  "q2":"1000 ಪತಂಗಗಳಲ್ಲಿ {x} % ಕಪ್ಪು. ಹಕ್ಕಿಗಳು ಕಪ್ಪುಗಳಲ್ಲಿ {a} %, ತಿಳಿಯವುಗಳಲ್ಲಿ {b} % ಅನ್ನು ಬದುಕಲು ಬಿಡುತ್ತವೆ. ಉಳಿದವುಗಳಲ್ಲಿ ಶೇಕಡ ಎಷ್ಟು ಕಪ್ಪು?",
  "s2a":"ಕಪ್ಪು: 1000 × {x} % × {a} % = {d}; ತಿಳಿ: 1000 × {y} % × {b} % = {l}",
  "q3":"10,00,000 ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳಲ್ಲಿ {r} ನಿರೋಧಕ. ಪ್ರತಿಜೀವಕ ಇತರವುಗಳಲ್ಲಿ 99 % ಅನ್ನು ಕೊಲ್ಲುತ್ತದೆ, ನಿರೋಧಕವನ್ನು ಕೊಲ್ಲುವುದಿಲ್ಲ. ಉಳಿದವುಗಳಲ್ಲಿ ಶೇಕಡ ಎಷ್ಟು ನಿರೋಧಕ?",
  "s3a":"ಉಳಿದವು: {r} ನಿರೋಧಕ + ಇತರವುಗಳ 1 % = {s}",
  "q4":"ಎರಡು ರೂಪಗಳು 1 : 1 ರಿಂದ ಆರಂಭವಾಗುತ್ತವೆ. ರೂಪ A ಉಳಿಯುವ ಸಾಧ್ಯತೆ ಎರಡರಷ್ಟು. {n} ತಲೆಮಾರುಗಳ ನಂತರ ರೂಪ A ಶೇಕಡ ಎಷ್ಟು?",
  "s4a":"ಪ್ರತಿ ತಲೆಮಾರಿನಲ್ಲಿ ಅನುಪಾತ ಎರಡರಷ್ಟಾಗುತ್ತದೆ: 2ⁿ : 1, n = {n} → {m} : 1",
  "p.ty":"ಆಯ್ಕೆಯ ಪ್ರಕಾರ","ty.dir":"ದಿಕ್ಕಿನ",
  "ty.stab":"ಸ್ಥಿರೀಕರಣ","ty.disr":"ವಿಚ್ಛೇದಕ",
  "ex.birth":"👶 ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಜನನ ತೂಕ","ex.seed":"🐦 ಬೀಜ ಒಡೆಯುವ ಹಕ್ಕಿಗಳ ಕೊಕ್ಕು",
  "a.birth":"ಮಧ್ಯಮ ತೂಕದ ಶಿಶುಗಳು","b.birth":"ತುಂಬಾ ಹಗುರ ಅಥವಾ ತುಂಬಾ ಭಾರದ ಶಿಶುಗಳು",
  "a.seed":"ಸಣ್ಣ ಅಥವಾ ದೊಡ್ಡ ಕೊಕ್ಕು","b.seed":"ಮಧ್ಯಮ ಕೊಕ್ಕು",
  "t3.birth":"ಸ್ಥಿರೀಕರಣ ಆಯ್ಕೆ: ಮಧ್ಯಮ ಜನನ ತೂಕದ ಶಿಶುಗಳು ಬದುಕುಳಿಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಸರಾಸರಿ ಹಾಗೆಯೇ ಇರುತ್ತದೆ ಮತ್ತು ಎರಡೂ ತುದಿಗಳು ಅಪರೂಪವಾಗುತ್ತವೆ. ಆಧುನಿಕ ವೈದ್ಯಕೀಯ ಈ ಆಯ್ಕೆಯನ್ನು ತುಂಬಾ ದುರ್ಬಲಗೊಳಿಸಿದೆ.","t3.seed":"ವಿಚ್ಛೇದಕ ಆಯ್ಕೆ: ಸಣ್ಣ ಕೊಕ್ಕು ಮೃದು ಬೀಜಗಳನ್ನು, ದೊಡ್ಡ ಕೊಕ್ಕು ಗಟ್ಟಿ ಬೀಜಗಳನ್ನು ನಿಭಾಯಿಸುತ್ತವೆ, ಆದರೆ ಮಧ್ಯಮ ಕೊಕ್ಕು ಎರಡನ್ನೂ ಚೆನ್ನಾಗಿ ಮಾಡಲಾರದು; ಆದ್ದರಿಂದ ಎರಡೂ ತುದಿಗಳು ಹೆಚ್ಚುತ್ತವೆ ಮತ್ತು ಜನಸಂಖ್ಯೆ ಎರಡು ಶಿಖರಗಳಾಗಿ ಒಡೆಯಬಹುದು.",
  "t5.dir":"ದಿಕ್ಕಿನ ಆಯ್ಕೆ: ಒಂದು ತುದಿಗೆ ಅನುಕೂಲ, ಆದ್ದರಿಂದ {n} ಪೀಳಿಗೆಗಳಲ್ಲಿ ಇಡೀ ವಕ್ರ ಒಂದು ಕಡೆಗೆ ಸರಿಯುತ್ತದೆ (ಕಪ್ಪು ಪತಂಗಗಳು, ನಿರೋಧಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ).","t5.stab":"ಸ್ಥಿರೀಕರಣ ಆಯ್ಕೆ: ಮಧ್ಯದ ಮೌಲ್ಯಕ್ಕೆ ಅನುಕೂಲ, ಆದ್ದರಿಂದ {n} ಪೀಳಿಗೆಗಳ ನಂತರ ಅದೇ ಸರಾಸರಿಯೊಂದಿಗೆ ವಕ್ರ ಎತ್ತರ ಮತ್ತು ಕಿರಿದಾಗುತ್ತದೆ.",
  "t5.disr":"ವಿಚ್ಛೇದಕ ಆಯ್ಕೆ: ಎರಡೂ ತುದಿಗಳಿಗೆ ಅನುಕೂಲ, ಆದ್ದರಿಂದ {n} ಪೀಳಿಗೆಗಳ ನಂತರ ವಕ್ರ ಮಧ್ಯದಲ್ಲಿ ತಗ್ಗಿ ಎರಡು ಶಿಖರಗಳು ಮೂಡುತ್ತವೆ.","t6":"ಹ್ಯೂಗೋ ಡಿ ವ್ರೀಸ್ ಈವ್ನಿಂಗ್ ಪ್ರಿಮ್‌ರೋಸ್ ಸಸ್ಯದ ಮೇಲೆ ಸಂಶೋಧನೆ ಮಾಡಿ ಉತ್ಪರಿವರ್ತನೆ ಸಿದ್ಧಾಂತ ಮಂಡಿಸಿದರು: ಒಂದೇ ಹೆಜ್ಜೆಯಲ್ಲಿ ದೊಡ್ಡ, ಹಠಾತ್ ಬದಲಾವಣೆಗಳಿಂದ (ಸಾಲ್ಟೇಶನ್) ಹೊಸ ಪ್ರಭೇದಗಳು ಹುಟ್ಟಬಹುದು. ಡಾರ್ವಿನ್ ವಿಕಾಸವನ್ನು ಸಣ್ಣ ವ್ಯತ್ಯಾಸಗಳಿಂದ ಕ್ರಮೇಣ ಆಗುವುದೆಂದು ಕಂಡರು; ಉತ್ಪರಿವರ್ತನೆಗಳು ಯಾದೃಚ್ಛಿಕ ಮತ್ತು ದಿಕ್ಕಿಲ್ಲದವು ಎಂದು ಡಿ ವ್ರೀಸ್ ಹೇಳಿದರು.",
  "t7":"ಹೊಂದಾಣಿಕೆಯ ವಿಕಿರಣ: ಒಬ್ಬ ಪೂರ್ವಜ ಹಲವು ಆವಾಸಗಳಿಗೆ ಹರಡಿ ಹಲವು ರೂಪಗಳಾಗಿ ವಿಕಾಸಗೊಳ್ಳುತ್ತಾನೆ. ಡಾರ್ವಿನ್‌ನ ಫಿಂಚ್‌ಗಳು ಗ್ಯಾಲಪಗೋಸ್ ದ್ವೀಪಗಳಲ್ಲಿ ಬೀಜ ತಿನ್ನುವ ಫಿಂಚ್‌ಗಳಿಂದ ಹುಟ್ಟಿದವು; ಆಸ್ಟ್ರೇಲಿಯಾದ ಚೀಲ ಸಸ್ತನಿಗಳು ಒಂದೇ ಪೂರ್ವಜ ವಂಶದಿಂದ ವಿಕಿರಣಗೊಂಡು ಇತರ ಖಂಡಗಳ ಜರಾಯು ಸಸ್ತನಿಗಳಂತೆ ಕಾಣುತ್ತವೆ (ಅಭಿಸರಣ ವಿಕಾಸ).","c.trait":"ಲಕ್ಷಣದ ಮೌಲ್ಯ →",
  "q5":"ಇದು ಯಾವ ಪ್ರಕಾರದ ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ? {s}","s5a":"ಲಕ್ಷಣದ ಯಾವ ಮೌಲ್ಯಗಳು ಚೆನ್ನಾಗಿ ಬದುಕುತ್ತವೆ ಎಂದು ಕೇಳಿ: ಒಂದು ತುದಿ, ಮಧ್ಯ, ಅಥವಾ ಎರಡೂ ತುದಿಗಳು.",
  "s5.dir":"ಒಂದು ತುದಿಗೆ ಅನುಕೂಲ, ಆದ್ದರಿಂದ ವಕ್ರ ಒಂದು ಕಡೆಗೆ ಸರಿಯುತ್ತದೆ: ದಿಕ್ಕಿನ.","s5.stab":"ಮಧ್ಯಕ್ಕೆ ಅನುಕೂಲ, ತುದಿಗಳು ತೆಗೆಯಲ್ಪಡುತ್ತವೆ: ಸ್ಥಿರೀಕರಣ.",
  "s5.disr":"ಮಧ್ಯಕ್ಕಿಂತ ಎರಡೂ ತುದಿಗಳಿಗೆ ಅನುಕೂಲ: ವಿಚ್ಛೇದಕ.","sc.0":"ಕಾರ್ಖಾನೆಗಳ ಬಳಿ ಮರದ ತೊಗಟೆ ಮಸಿಯಿಂದ ಕಪ್ಪಾದ ನಂತರ ಕಪ್ಪು ಪೆಪ್ಪರ್ಡ್ ಪತಂಗಗಳು ಸಾಮಾನ್ಯವಾದವು.",
  "sc.1":"ವರ್ಷಗಳ ಕಾಲ ಒಂದೇ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿದ ನಂತರ ಪಟ್ಟಣದ ಹೆಚ್ಚಿನ ಸೊಳ್ಳೆಗಳು ನಿರೋಧಕವಾದವು.","sc.2":"ಮಧ್ಯಮ ಜನನ ತೂಕದ ಶಿಶುಗಳು ತುಂಬಾ ಹಗುರ ಅಥವಾ ತುಂಬಾ ಭಾರದ ಶಿಶುಗಳಿಗಿಂತ ಚೆನ್ನಾಗಿ ಬದುಕುತ್ತವೆ.",
  "sc.3":"ಮಧ್ಯಮ ಗಾತ್ರದ ಹಲ್ಲಿಗಳು ಚೆನ್ನಾಗಿ ಬದುಕುತ್ತವೆ; ತುಂಬಾ ಸಣ್ಣ ಮತ್ತು ತುಂಬಾ ದೊಡ್ಡವು ಹೆಚ್ಚಾಗಿ ಸಾಯುತ್ತವೆ.","sc.4":"ಸಣ್ಣ ಅಥವಾ ದೊಡ್ಡ ಕೊಕ್ಕಿನ ಬೀಜ ಒಡೆಯುವ ಹಕ್ಕಿಗಳು ಚೆನ್ನಾಗಿ ತಿನ್ನುತ್ತವೆ; ಮಧ್ಯಮ ಕೊಕ್ಕಿನವು ಹಸಿದಿರುತ್ತವೆ.",
  "sc.5":"ತಿಳಿ ಮರಳು ಮತ್ತು ಕಪ್ಪು ಬಂಡೆಗಳ ತೀರದಲ್ಲಿ ತಿಳಿ ಮತ್ತು ಗಾಢ ಬಸವನಹುಳುಗಳು ಅಡಗುತ್ತವೆ, ಆದರೆ ಮಧ್ಯಮ ಬಣ್ಣದವು ತಿನ್ನಲ್ಪಡುತ್ತವೆ.","q6":"ಸ್ಥಿರೀಕರಣ ಆಯ್ಕೆ: ಒಂದು ಜನಸಂಖ್ಯೆಯಲ್ಲಿ {a} % ಸಣ್ಣ, {b} % ಮಧ್ಯಮ, {c} % ದೊಡ್ಡವು. ಸಣ್ಣ ಮತ್ತು ದೊಡ್ಡವು {x} %, ಮಧ್ಯಮವು {m} % ಬದುಕುತ್ತವೆ. ಬದುಕುಳಿದವರಲ್ಲಿ ಮಧ್ಯಮದ ಪಾಲು ಎಷ್ಟು?",
  "s6c":"ಮಧ್ಯದ ರೂಪದ ಪಾಲು ಏರುತ್ತದೆ: ಆಯ್ಕೆ ಸರಾಸರಿಯನ್ನು ಉಳಿಸಿ ತುದಿಗಳನ್ನು ತೆಗೆಯುತ್ತದೆ.","und.ty":"ಆಯ್ಕೆ: {t}"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["natural selection","selection","adaptation","adapted","evolution","survival of the fittest","darwin","lamarck","generations","variation"],
    ex:{moths:["moth","peppered","soot","pollution"],giraffe:["giraffe","neck","lamarck"],bacteria:["antibiotic","resistan","bacteria","superbug"],finches:["finch","beak","galapagos","galápagos","drought"],birth:["birth weight","newborn","babies"],seed:["seedcracker","small or large beak","hard and soft seeds","hard seeds"]},
    param:{n:["generations"]},
    pct:["percent","per cent"],gen:["generation"],pm:["peppered","moth"],tstab:["stabilising","stabilizing"],tdisr:["disruptive"],tdir:["directional"],ts:["stabilising selection","stabilizing selection","disruptive selection","directional selection","seedcracker","birth weight"]},
  es:{law:["selección natural","adaptación","evolución","supervivencia del más apto","darwin","lamarck","generaciones","variación"],
    ex:{moths:["polilla","hollín","contaminación"],giraffe:["jirafa","cuello"],bacteria:["antibiótico","resistente","bacteria"],finches:["pinzón","pinzones","pico","sequía"],birth:["peso al nacer","recién nacido","bebés"],seed:["rompesemillas","picos pequeños o grandes","semillas duras y blandas"]},
    pct:["por ciento"],gen:["generacion","generación"],pm:["polilla","biston"],tstab:["estabilizadora"],tdisr:["disruptiva"],tdir:["direccional"],ts:["selección estabilizadora","selección disruptiva","selección direccional","rompesemillas","peso al nacer"]},
  hi:{law:["प्राकृतिक वरण","प्राकृतिक चयन","अनुकूलन","जैव विकास","डार्विन","लैमार्क","पीढ़ी","विभिन्नता"],
    ex:{moths:["मॉथ","पतंग","कालिख","प्रदूषण"],giraffe:["जिराफ़","जिराफ","गर्दन"],bacteria:["प्रतिजैविक","एंटीबायोटिक","प्रतिरोध","जीवाणु"],finches:["फिंच","चोंच","सूखा","सूखे"],birth:["जन्म के समय भार","नवजात","शिशुओं"],seed:["बीज तोड़ने वाले","छोटी या बड़ी चोंच","कठोर और मुलायम बीज"]},
    pct:["प्रतिशत"],gen:["पीढ़ी","पीढ़ियों","पीढ़ियाँ"],pm:["पेपर्ड","मॉथ"],tstab:["स्थायीकारी"],tdisr:["विदारक","विघटनकारी"],tdir:["दिशात्मक"],ts:["स्थायीकारी वरण","विदारक वरण","दिशात्मक वरण","बीज तोड़ने वाले","जन्म के समय भार"]},
  te:{law:["ప్రకృతి వరణం","సహజ ఎంపిక","అనుకూలన","పరిణామం","డార్విన్","లామార్క్","తరాల","వైవిధ్య"],
    ex:{moths:["చిమ్మట","పెప్పర్డ్","మసి","కాలుష్య"],giraffe:["జిరాఫీ","మెడ"],bacteria:["యాంటీబయోటిక్","నిరోధక","బ్యాక్టీరియా","ఆసుపత్రి"],finches:["ఫించ్","ముక్కు","కరువు"],birth:["పుట్టినప్పుడు బరువు","నవజాత","శిశువుల"],seed:["విత్తనాలు పగలగొట్టే","చిన్న లేదా పెద్ద ముక్కు","గట్టి, మెత్తని విత్తన"]},
    pct:["శాతం"],gen:["తరం","తరాల","తరాలు"],pm:["పెప్పర్డ్","చిమ్మట"],tstab:["స్థిరీకరణ"],tdisr:["విదారక"],tdir:["దిశాత్మక"],ts:["స్థిరీకరణ వరణ","విదారక వరణ","దిశాత్మక వరణ","విత్తనాలు పగలగొట్టే","పుట్టినప్పుడు బరువు"]},
  ta:{law:["இயற்கைத் தேர்வு","இயற்கை தேர்வு","தகவமைப்பு","பரிணாம","டார்வின்","லாமார்க்","தலைமுறை"],
    ex:{moths:["அந்துப்பூச்சி","புகைக்கரி","மாசு"],giraffe:["ஒட்டகச்சிவிங்கி","கழுத்து"],bacteria:["நுண்ணுயிர் எதிர்ப்பி","எதிர்ப்புத்திறன்","எதிர்ப்புள்ள","பாக்டீரியா"],finches:["பிஞ்ச்","அலகு","வறட்சி"],birth:["பிறப்பு எடை","புதிதாகப் பிறந்த","குழந்தைகள"],seed:["விதை உடைக்கும்","சிறிய அல்லது பெரிய அலகு","கடின, மென் விதை"]},
    pct:["சதவீத","விழுக்காடு"],gen:["தலைமுறை"],pm:["அந்துப்பூச்சி","பெப்பர்டு"],tstab:["நிலைப்படுத்து"],tdisr:["பிளவுபடுத்து"],tdir:["திசை சார்"],ts:["நிலைப்படுத்தும் தேர்வு","பிளவுபடுத்தும் தேர்வு","திசை சார் தேர்வு","விதை உடைக்கும்","பிறப்பு எடை"]},
  kn:{law:["ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ","ಹೊಂದಾಣಿಕೆ","ವಿಕಾಸ","ಡಾರ್ವಿನ್","ಲಾಮಾರ್ಕ್","ತಲೆಮಾರು","ವ್ಯತ್ಯಾಸ"],
    ex:{moths:["ಪತಂಗ","ಮಸಿ","ಮಾಲಿನ್ಯ"],giraffe:["ಜಿರಾಫೆ","ಕುತ್ತಿಗೆ"],bacteria:["ಪ್ರತಿಜೀವಕ","ನಿರೋಧಕ","ಬ್ಯಾಕ್ಟೀರಿಯಾ","ಆಸ್ಪತ್ರೆ"],finches:["ಫಿಂಚ್","ಕೊಕ್ಕು","ಬರಗಾಲ"],birth:["ಜನನ ತೂಕ","ನವಜಾತ","ಶಿಶುಗಳ"],seed:["ಬೀಜ ಒಡೆಯುವ","ಸಣ್ಣ ಅಥವಾ ದೊಡ್ಡ ಕೊಕ್ಕು","ಗಟ್ಟಿ ಮತ್ತು ಮೃದು ಬೀಜ"]},
    pct:["ಶೇಕಡ"],gen:["ತಲೆಮಾರು","ಪೀಳಿಗೆ"],pm:["ಪತಂಗ","ಪೆಪ್ಪರ್ಡ್"],tstab:["ಸ್ಥಿರೀಕರಣ"],tdisr:["ವಿಚ್ಛೇದಕ"],tdir:["ದಿಕ್ಕಿನ"],ts:["ಸ್ಥಿರೀಕರಣ ಆಯ್ಕೆ","ವಿಚ್ಛೇದಕ ಆಯ್ಕೆ","ದಿಕ್ಕಿನ ಆಯ್ಕೆ","ಬೀಜ ಒಡೆಯುವ","ಜನನ ತೂಕ"]}
}
});
})(window.TB);
