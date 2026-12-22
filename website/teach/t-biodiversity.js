// Biodiversity & Simpson's Index — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='biodiversity', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.x1'),tx('gb.x2')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return []; }
// Simpson's index of diversity: D = 1 − Σn(n−1) ÷ N(N−1) = the chance that two organisms picked at random belong to different species.
const H=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const KEYS=['a','b','c','d'];
const COL={garden:['#ff9800','#e91e63','#2e7d32','#fdd835'],reef:['#ff7043','#00897b','#fdd835','#6d4c41'],farm:['#e0b84c','#7cb342','#c0ca33','#ab47bc'],wetland:['#ffffff','#795548','#90a4ae','#1e88e5']};
const SHP={garden:['flower','flower','leaf','flower'],reef:['fish','fish','fish','turtle'],farm:['stalk','grass','flower','flower'],wetland:['bird','bird','bird','bird']};
const BG={garden:'#6d8b3a',reef:'#1565c0',farm:'#a1887f',wetland:'#4e8f9c'};
const simp=L=>{ const N=L.reduce((a,b)=>a+b,0), S=L.reduce((a,n)=>a+n*(n-1),0), den=N*(N-1); return {N,S,den,D:den>0?1-S/den:0}; };
// mitigation simulation (HS-LS4-6, HS-LS2-7): 10 years after land is cleared (🚜) or cleared with a wildlife corridor and protected patch kept (🌳)
const PLAN=(n,pl)=>{ if(pl!=='🚜'&&pl!=='🌳') return n.slice(); const mx=n.indexOf(Math.max(...n)); return n.map((x,j)=>{ if(pl==='🚜'){ const y=Math.round(x*(j===mx?0.8:0.35)); return x<=3?0:y; } return Math.max(Math.min(x,2),Math.round(x*(j===mx?0.9:0.8))); }); };
const lev=D=>D>=0.7?'w.hi':D>=0.4?'w.mid':'w.lo';
TB.topic({
id:ID, subj:'bio', ord:37, short:'D = 1 − Σn(n−1) ÷ N(N−1)',
hint:[],
route:[{kw:'bd',s:8}],
formula:'D = 1 − Σn(n−1) ÷ N(N−1)',
params:{ a:{l:'p.a',u:'',min:0,max:60,step:1}, b:{l:'p.b',u:'',min:0,max:60,step:1}, c:{l:'p.c',u:'',min:0,max:60,step:1}, d:{l:'p.d',u:'',min:0,max:60,step:1}, plan:{l:'p.plan',choice:['—','🚜','🌳']} },
examples:[
  {id:'garden',set:{a:15,b:8,c:10,d:6,plan:'—'}},
  {id:'reef',set:{a:12,b:11,c:10,d:5,plan:'—'}},
  {id:'farm',set:{a:56,b:2,c:1,d:1,plan:'—'}},
  {id:'wetland',set:{a:12,b:18,c:5,d:3,plan:'—'}}
],
calc(p){ const n=KEYS.map(k=>Math.max(0,Math.round(+p[k]||0))), s=simp(n), R=n.filter(x=>x>0).length;
  const pl=p.plan==='🚜'||p.plan==='🌳'?p.plan:null, n2=PLAN(n,pl), s2=simp(n2);
  return {n,N:s.N,S:s.S,den:s.den,D:s.D,P:s.den>0?1-s.D:1,R,pl,n2,D2:s2.D,R2:n2.filter(x=>x>0).length}; },
vals(p,r,ex){ const nm=j=>tx(ex.id+'.s'+(j+1));
  return [...r.n.map((x,j)=>[nm(j),fmt(x)]),[tx('v.N'),fmt(r.N)],[tx('v.R'),fmt(r.R)],[tx('v.S'),fmt(r.S)],[tx('v.D'),fmt(r.D,2)+' ('+tx(lev(r.D))+')'],[tx('v.P'),fmt(r.P*100,0)+' %']].concat(r.pl?[[tx('v.D2',{p:r.pl}),fmt(r.D2,2)+' · '+r.n2.join(', ')]]:[]); },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const nm=j=>tx(ex.id+'.s'+(j+1)), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and species names are filled in with {placeholders}.
  out.push(S('cnt.'+(['garden','reef','farm','wetland'].includes(ex.id)?ex.id:'any'),{list:r.n.map((x,j)=>nm(j)+' '+fmt(x)).join(', ')})+' '+S(r.R===1?'tot1':'tot',{N:fmt(r.N),R:fmt(r.R)}));
  out.push(S('idea'));
  if(r.N<2){ out.push(S('few')); }
  else { const used=r.n.map((x,j)=>[x,j]).filter(([x])=>x>0);
    out.push(S('pairs',{terms:used.map(([x])=>`${fmt(x)}×${fmt(x-1)}`).join(' + '),S:fmt(r.S),N:fmt(r.N),N1:fmt(r.N-1),den:fmt(r.den)}));
    out.push(S('score',{S:fmt(r.S),den:fmt(r.den),D:fmt(r.D,2),pc:fmt(r.D*100,0),lev:tx(lev(r.D))})); }
  if(r.pl) out.push(S(r.pl==='🚜'?'clear':'corr',{cnt:r.n2.join(', '),D:fmt(r.D,2),D2:fmt(r.D2,2)}));
  out.push(S(ex.id==='farm'?'tryF':'try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const T=this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2'),tx('g1t3'),tx('g1t4')]); if(r.pl) T.unshift(tx(r.pl==='🚜'?'tp.cut':'tp.cor',{D:fmt(r.D,2),D2:fmt(r.D2,2),n:r.n2.join(', '),R:fmt(r.R),R2:fmt(r.R2)})); else T.push(tx('tp.ask')); return T; },
_talkG1(p,r,ex){ return [tx('t1',{N:fmt(r.N),R:fmt(r.R),S:fmt(r.S),den:fmt(r.den)}),
  r.N>=2?tx('t2',{S:fmt(r.S),den:fmt(r.den),D:fmt(r.D,2),pc:fmt(r.D*100,0)}):tx('t2z'),tx('t3.'+ex.id),tx('t4'),tx('t5',{R:fmt(r.R)}),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, col=COL[id], shp=SHP[id];
  sky(c,W,H0);
  const fx=20, fy=60, fw=580, fh=460;
  c.save(); rr(c,fx,fy,fw,fh,14); c.clip();
  c.fillStyle=BG[id]; c.fillRect(fx,fy,fw,fh);
  if(id==='reef'){ c.fillStyle='#0d47a1'; c.fillRect(fx,fy+fh-90,fw,90); for(let i=0;i<9;i++){ const x=fx+30+i*65, h=40+H(i)*50; c.fillStyle=['#ef5350','#ff8a65','#ba68c8'][i%3]; rr(c,x,fy+fh-90-h,18,h+10,8); c.fill(); rr(c,x+16,fy+fh-90-h*0.6,12,h*0.6,6); c.fill(); }
    c.strokeStyle='rgba(255,255,255,0.25)'; c.lineWidth=2; for(let i=0;i<6;i++){ const y=fy+12+((t*20+i*80)%(fh-100)); c.beginPath(); c.arc(fx+60+i*90,y,4,0,7); c.stroke(); } }
  else if(id==='farm'){ c.strokeStyle='#8d6e63'; c.lineWidth=8; for(let y=fy+20;y<fy+fh;y+=40){ c.beginPath(); c.moveTo(fx,y); c.lineTo(fx+fw,y); c.stroke(); } }
  else if(id==='wetland'){ c.fillStyle='#5d9b4c'; c.fillRect(fx,fy,fw,70); c.strokeStyle='#33691e'; c.lineWidth=3; for(let i=0;i<30;i++){ const x=fx+i*20+5, s=fin?0:Math.sin(t*1.5+i)*3; c.beginPath(); c.moveTo(x,fy+70); c.lineTo(x+s,fy+30+H(i)*20); c.stroke(); }
    c.strokeStyle='rgba(255,255,255,0.3)'; c.lineWidth=2; for(let i=0;i<5;i++){ const y=fy+130+i*80, o=(t*15)%60; c.beginPath(); c.moveTo(fx+o,y); c.lineTo(fx+o+50,y); c.moveTo(fx+o+300,y+30); c.lineTo(fx+o+360,y+30); c.stroke(); } }
  else { c.fillStyle='#5d4037'; for(let i=0;i<3;i++){ rr(c,fx+20,fy+20+i*150,fw-40,120,12); c.fill(); } }
  const tot=r.N, sz=clamp(1.7-tot/180,0.8,1.7);
  const pos=(j,i)=>{ const k=j*61+i; let x=fx+16+H(k)*(fw-32), y=fy+(id==='wetland'?90:20)+H(k+500)*(fh-(id==='wetland'?110:50));
    if(!fin){ if(shp[j]==='fish'||shp[j]==='turtle') x=fx+16+((x-fx-16+t*(12+H(k+9)*20))%(fw-32)); else if(shp[j]==='bird') y+=Math.sin(t*2+k)*2; }
    return [x,y]; };
  const org=(j,x,y,s,i)=>{ const k=shp[j], cl=col[j]; c.fillStyle=cl; c.strokeStyle=cl;
    if(k==='flower'){ c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y+4*s); c.lineTo(x,y+12*s); c.stroke(); c.fillStyle=cl; for(let q=0;q<5;q++){ c.beginPath(); c.arc(x+Math.cos(q*1.26)*4*s,y+Math.sin(q*1.26)*4*s,3*s,0,7); c.fill(); } c.fillStyle='#5d4037'; c.beginPath(); c.arc(x,y,2*s,0,7); c.fill(); }
    else if(k==='leaf'){ for(const sg of [-1,1]){ c.beginPath(); c.ellipse(x+sg*4*s,y,6*s,3*s,sg*0.5,0,7); c.fill(); } }
    else if(k==='fish'){ c.beginPath(); c.ellipse(x,y,8*s,4.5*s,0,0,7); c.fill(); c.beginPath(); c.moveTo(x-7*s,y); c.lineTo(x-13*s,y-5*s); c.lineTo(x-13*s,y+5*s); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(x+4*s,y-1*s,1.2*s,0,7); c.fill(); }
    else if(k==='turtle'){ c.fillStyle='#a5d6a7'; c.beginPath(); c.arc(x+9*s,y,3*s,0,7); c.fill(); c.fillStyle=cl; c.beginPath(); c.ellipse(x,y,9*s,6*s,0,0,7); c.fill(); }
    else if(k==='stalk'){ const w=fin?0:Math.sin(t*2+i)*2; c.lineWidth=2; c.beginPath(); c.moveTo(x,y+10*s); c.lineTo(x+w,y-4*s); c.stroke(); c.beginPath(); c.ellipse(x+w,y-7*s,2.5*s,5*s,0,0,7); c.fill(); }
    else if(k==='grass'){ c.lineWidth=2; c.beginPath(); for(let q=-1;q<=1;q++){ c.moveTo(x,y+8*s); c.lineTo(x+q*5*s,y-6*s); } c.stroke(); }
    else { c.beginPath(); c.ellipse(x,y,8*s,5*s,0,0,7); c.fill(); c.beginPath(); c.arc(x+8*s,y-5*s,3.5*s,0,7); c.fill(); c.fillStyle='#ffb300'; c.beginPath(); c.moveTo(x+11*s,y-6*s); c.lineTo(x+17*s,y-5*s); c.lineTo(x+11*s,y-3*s); c.fill(); } };
  for(let j=0;j<4;j++) for(let i=0;i<r.n[j];i++){ const [x,y]=pos(j,i); org(j,x,y,sz,i); }
  c.restore();
  // pick two at random every 2.2 s: same species or different?
  if(tot>=2&&!fin){ const k=Math.floor(t/2.2), g1=Math.floor(H(k*3+1)*tot); let g2=Math.floor(H(k*3+2)*tot); if(g2===g1) g2=(g1+1)%tot;
    const at=g=>{ let j=0; while(g>=r.n[j]){ g-=r.n[j]; j++; } return [j,g]; }, A=at(g1), B=at(g2), pa=pos(A[0],A[1]), pb=pos(B[0],B[1]), same=A[0]===B[0];
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(pa[0],pa[1]); c.lineTo(pb[0],pb[1]); c.stroke(); c.setLineDash([]);
    [pa,pb].forEach(q=>{ c.beginPath(); c.arc(q[0],q[1],15,0,7); c.stroke(); });
    label(c,tx(same?'c.same':'c.diff'),fx+fw/2,fy+fh-22,same?THEME.fric:THEME.good,15); }
  label(c,tx('c.ex.'+id),fx+fw/2,32,THEME.ink,16);
  // right: readout, bars of each species, D gauge
  readout(c,['D = 1 − Σn(n−1) ÷ N(N−1)',tx('c.N',{N:fmt(r.N),R:fmt(r.R)}),'D = '+fmt(r.D,2)+(r.pl?' → '+fmt(r.D2,2)+' '+r.pl:'')],620,12);
  const bx=615, by=110, bw=335, bh=420, base=by+bh-120, top=by+50, mx=Math.max(1,...r.n), grow=fin?1:clamp((t%8)/2,0,1);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.title'),bx+bw/2,by+24,bw-20);
  for(let j=0;j<4;j++){ const x=bx+22+j*78, h=Math.max(2,(base-top)*r.n[j]/mx*grow), bw2=r.pl?27:56;
    c.fillStyle=col[j]; rr(c,x,base-h,bw2,h,6); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1; c.stroke();
    if(r.pl){ const h2=Math.max(2,(base-top)*r.n2[j]/mx*grow); c.globalAlpha=0.55; c.fillStyle=col[j]; rr(c,x+29,base-h2,27,h2,6); c.fill(); c.globalAlpha=1; c.strokeStyle=r.pl==='🚜'?THEME.fric:THEME.good; c.lineWidth=2; c.stroke(); c.fillStyle=r.pl==='🚜'?THEME.fric:THEME.good; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(fmt(r.n2[j]),x+42,base-h2-8,30); }
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(fmt(r.n[j]),r.pl?x+13:x+28,base-h-8,70);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx(id+'.s'+(j+1)),x+28,base+18,74); }
  const gx=bx+24, gw=bw-48, gy=by+bh-62;
  c.fillStyle=THEME.grid; rr(c,gx,gy,gw,18,9); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1; c.stroke();
  c.fillStyle=r.D>=0.7?THEME.good:r.D>=0.4?THEME.gold:THEME.fric; rr(c,gx,gy,Math.max(4,gw*clamp(r.D,0,1)*grow),18,9); c.fill();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(tx('c.lo'),gx,gy+36,gw/2-10); c.textAlign='right'; c.fillText(tx('c.hi'),gx+gw,gy+36,gw/2-10);
  c.textAlign='center'; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.fillText(r.pl?tx('c.after',{p:r.pl,D:fmt(r.D,2),D2:fmt(r.D2,2)}):'D = '+fmt(r.D,2)+' · '+tx(lev(r.D)),bx+bw/2,gy-12,bw-30);
},
problems(p,r,ex){
  const nm=j=>tx(ex.id+'.s'+(j+1));
  const list=r.n.map((x,j)=>x+' '+nm(j)).join(', ');
  const cur={from:true,q:tx('q1',{list}),steps:[`N = ${r.n.join(' + ')} = ${r.N}`,`Σn(n−1) = ${r.n.map(x=>x+'×'+Math.max(0,x-1)).join(' + ')} = ${r.S}`,
    r.N>=2?`D = 1 − ${r.S} ÷ (${r.N}×${r.N-1}) = 1 − ${r.S} ÷ ${r.den} = ${fmt(r.D,2)}`:tx('s1z')],ans:tx('a1',{D:fmt(r.D,2),w:tx(lev(r.D))})};
  const L2=pick([[5,5,5],[10,3,2],[6,6,3],[8,1,1],[4,4,2]]), s2=simp(L2);
  const q2={q:tx('q2',{c:L2.join(', ')}),steps:[`N = ${L2.join(' + ')} = ${s2.N}`,`Σn(n−1) = ${L2.map(x=>x+'×'+(x-1)).join(' + ')} = ${s2.S}`,`D = 1 − ${s2.S} ÷ ${s2.den} = ${fmt(s2.D,2)}`],ans:tx('a2',{D:fmt(s2.D,2)})};
  const F=pick([[10,10,10],[8,7,5],[9,6,5],[7,7,6]]), P=pick([[28,1,1],[25,3,2],[18,1,1]]), sf=simp(F), sp=simp(P);
  const q3={q:tx('q3',{f:F.join(', '),p:P.join(', ')}),steps:[tx('s3a',{D:fmt(sf.D,2),S:sf.S,den:sf.den}),tx('s3b',{D:fmt(sp.D,2),S:sp.S,den:sp.den})],ans:tx('a3',{f:fmt(sf.D,2),p:fmt(sp.D,2)})};
  const Q=pick([[6,4],[8,2],[5,5],[7,3],[9,1]]), s4=simp(Q);
  const q4={q:tx('q4',{x:Q[0],y:Q[1]}),steps:[`N = ${Q[0]} + ${Q[1]} = ${s4.N}`,`P = (${Q[0]}×${Q[0]-1} + ${Q[1]}×${Q[1]-1}) ÷ (${s4.N}×${s4.N-1}) = ${s4.S} ÷ ${s4.den} = ${fmt(1-s4.D,2)}`],ans:tx('a4',{P:fmt(1-s4.D,2),D:fmt(s4.D,2)})};
  const C5=pick([2,3,5,10]), Z5=pick([0.1,0.2]), k5=pick([2,3,4,5]), S5=C5*Math.pow(10,Z5*k5), A5=Math.pow(10,k5);
  const q5={q:tx('q5',{C:C5,Z:fmt(Z5,1),A:fmt(A5,0)}),steps:[tx('s5a'),`log S = log ${C5} + ${fmt(Z5,1)} × ${k5} = ${fmt(Math.log10(C5),3)} + ${fmt(Z5*k5,1)}`,`S = ${C5} × 10^${fmt(Z5*k5,1)} = ${fmt(S5,0)}`],ans:tx('a5',{S:fmt(S5,0)})};
  const P6=pick([['col',1400,'ny',105],['col',1400,'grl',56],['ind',1200,'ny',105],['ind',1200,'grl',56]]), k6=P6[1]/P6[3];
  const q6={q:tx('q6',{p1:tx('pl.'+P6[0]),n1:P6[1],p2:tx('pl.'+P6[2]),n2:P6[3]}),steps:[tx('s6a',{n1:P6[1],n2:P6[3]}),`= ${fmt(k6,1)}`],ans:tx('a6',{k:fmt(k6,0)})};
  const c7=pick(['np','sg','br','zoo','sb','bg','cryo']), k7=['np','sg','br'].includes(c7)?'in':'ex', x7=tx('cs.'+c7);
  const q7={q:tx('q7',{x:x7}),steps:[tx('s7a'),tx('s7b',{x:x7,k:tx('k.'+k7)})],ans:tx('k.'+k7)};
  const e8=pick(['perch','pigeon','forest','para']), x8=tx('eq.'+e8);
  const q8={q:tx('q8',{x:x8}),steps:[tx('s8a'),tx('s8b',{x:x8,k:tx('ca.'+e8)})],ans:tx('ca.'+e8)};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
// counts with no unit, in the order typed: 1st → species A, 2nd → B … (only when at least two counts are given)
parse(q,nums,setP,x){
  const bare=nums.filter(n=>!n.kind&&n.v>=0&&Number.isInteger(n.v));
  if(x.has(q,x.KW.plcor)) setP('plan','🌳',tx('p.plan')+': 🌳'); else if(x.has(q,x.KW.plcut)) setP('plan','🚜',tx('p.plan')+': 🚜');
  if(bare.length<2) return;
  bare.slice(0,4).forEach((n,j)=>{ setP(KEYS[j],n.v,x.ex?tx(x.ex.id+'.s'+(j+1))+' = '+fmt(clamp(n.v,0,60)):undefined); n.kind='used'; }); },
tests:[
  ["en","Simpson's diversity index for a school garden: 15 marigolds, 8 roses, 10 basil plants, 6 sunflowers","garden",{"a":15,"b":8,"c":10,"d":6}],
  ["en","biodiversity on a coral reef: 12 clownfish, 11 parrotfish, 10 angelfish, 5 sea turtles","reef",{"a":12,"b":11,"c":10,"d":5}],
  ["en","forest vs farm field biodiversity: wheat 56, wild grass 2, mustard 1, wildflower 1","farm",{"a":56,"b":2,"c":1,"d":1}],
  ["en","wetland birds diversity index: 12 egrets, 18 ducks, 5 herons, 3 kingfishers","wetland",{"a":12,"b":18,"c":5,"d":3}],
  ["es","índice de diversidad de Simpson en un humedal: 20 garcetas, 10 patos, 6 garzas, 4 martines pescadores","wetland",{"a":20,"b":10,"c":6,"d":4}],
  ["hi","स्कूल के बगीचे की जैव विविधता: 15 गेंदा, 8 गुलाब, 10 तुलसी, 6 सूरजमुखी","garden",{"a":15,"b":8,"c":10,"d":6}],
  ["te","పగడాల దిబ్బలో జీవ వైవిధ్యం: 12, 11, 10, 5 చేపలు, సింప్సన్ సూచిక","reef",{"a":12,"b":11,"c":10,"d":5}],
  ["ta","கோதுமை வயலில் பல்லுயிர்: 50 கோதுமை, 4 காட்டுப் புல், 2 கடுகு, 1 காட்டுப் பூ","farm",{"a":50,"b":4,"c":2,"d":1}],
  ["kn","ಜೌಗು ಪ್ರದೇಶದ ಹಕ್ಕಿಗಳ ಜೀವ ವೈವಿಧ್ಯ: 12 ಬೆಳ್ಳಕ್ಕಿ, 18 ಬಾತುಕೋಳಿ, 5 ಬೂದು ಬಕ, 3 ಮಿಂಚುಳ್ಳಿ","wetland",{"a":12,"b":18,"c":5,"d":3}],
  ["en","biodiversity simulation: a new road clears the garden but a wildlife corridor is kept; 15 marigolds, 8 roses, 10 basil plants, 6 sunflowers","garden",{"a":15,"b":8,"c":10,"d":6,"plan":"🌳"}],
  ["en","biodiversity on a coral reef after the habitat is cleared: 12 clownfish, 11 parrotfish, 10 angelfish, 5 sea turtles","reef",{"a":12,"b":11,"c":10,"d":5,"plan":"🚜"}],
  ["es","biodiversidad en un humedal con corredor biológico: 12 garzas, 18 patos, 5 grullas, 3 martines pescadores","wetland",{"a":12,"b":18,"c":5,"d":3,"plan":"🌳"}],
  ["hi","जैव विविधता: नई सड़क से आवास का नाश, सिम्पसन सूचकांक, 15, 8, 10, 6","garden",{"a":15,"b":8,"c":10,"d":6,"plan":"🚜"}],
  ["te","జీవవైవిధ్యం: వన్యప్రాణి మార్గం ఉంచిన బడి తోట, సింప్సన్ సూచిక, 15, 8, 10, 6","garden",{"a":15,"b":8,"c":10,"d":6,"plan":"🌳"}],
  ["ta","பல்லுயிர்: புதிய சாலையால் அழிக்கப்பட்ட பள்ளித் தோட்டம், சிம்சன் குறியீடு, 15, 8, 10, 6","garden",{"a":15,"b":8,"c":10,"d":6,"plan":"🚜"}],
  ["kn","ಜೀವವೈವಿಧ್ಯ: ವನ್ಯಜೀವಿ ಹಾದಿ ಉಳಿಸಿದ ಶಾಲಾ ತೋಟ, ಸಿಂಪ್ಸನ್ ಸೂಚ್ಯಂಕ, 15, 8, 10, 6","garden",{"a":15,"b":8,"c":10,"d":6,"plan":"🌳"}]
],
i18n:{
 en:{
  "sw.cnt.garden":"In the school garden we count the plants: {list}.","sw.cnt.reef":"On a coral reef divers count the animals: {list}.","sw.cnt.farm":"In a farm field we count the plants: {list}.","sw.cnt.wetland":"At a wetland we count the birds: {list}.","sw.cnt.any":"We count living things: {list}.","sw.tot1":"That is {N} in all, of {R} kind (species).","sw.tot":"That is {N} in all, of {R} kinds (species).","sw.idea":"<b>Biodiversity</b> means many different kinds of living things, well mixed. A quick test: pick two at random. If they are usually <b>different</b> kinds, diversity is high.","sw.few":"With fewer than two living things you cannot even pick a pair, so the diversity score is 0.","sw.pairs":"Same-kind pairs: for each kind, count × (count − 1): {terms} = {S}. All pairs: {N} × {N1} = {den}.","sw.score":"Score D = 1 − {S} ÷ {den} = <b>{D}</b> (0 = all one kind, 1 = very mixed). So about {pc} % of random pairs are different kinds: <b>{lev}</b>.","sw.clear":"After 10 years of clearing the land with no protection, the counts become {cnt}: D goes from {D} to <b>{D2}</b>.","sw.corr":"After 10 years of clearing but keeping a wildlife corridor and a protected patch, the counts become {cnt}: D goes from {D} to <b>{D2}</b>.","sw.tryF":"Try it: raise the three small counts and watch the score move from \"0 low\" towards \"1 high\".","sw.try":"Try it: push one count up to 60 and watch the score slide towards \"0 low\": one kind takes over.",
  "gb.x1":"Variation and extinction: a population with many different alleles is more likely to hold some individuals that survive a new disease or climate. Small, inbred populations (cheetahs) and species squeezed by habitat loss lose that variation and face a higher risk of extinction.",
  "gb.x2":"Invasive species: a newcomer with no local predators (water hyacinth in Indian lakes, kudzu in the US South, cane toads in Australia) can spread fast, crowd out native species and lower diversity; human impact and climate change add further disruption.",
  "g1t1":"Why conserve biodiversity? Many species give us food, medicines, wood and clean air and water; each species depends on others; once a species is extinct it is gone for ever.","g1t2":"Protected areas (national parks, wildlife sanctuaries, biosphere reserves) and laws protect habitats. When forests shrink, elephants and leopards enter farms and villages: human–wildlife conflict. Corridors, early warnings, fences and fair compensation help both sides.","g1t3":"Biodiversity hotspots are regions very rich in species found nowhere else, and under threat. India has parts of four: the Himalaya, the Western Ghats with Sri Lanka, Indo-Burma, and Sundaland (the Nicobar Islands).","g1t4":"Compare designs with the index: for two land-use plans, count the species each would keep. A plan that keeps a forest corridor linking two patches keeps more species (a higher Simpson's index) than one that clears it, and keeps services such as pollination, clean water and flood control.",
  "t5":"Biodiversity has three levels: genetic (India has over 50,000 rice strains and 1,000 mango varieties), species (this patch has {R} species; the Western Ghats have more amphibian species than the Eastern Ghats) and ecological (India's deserts, rain forests, mangroves, coral reefs, wetlands and alpine meadows). About 1.5 million species are described; Robert May estimated about 7 million in all. India has 2.4 % of the world's land but about 8.1 % of its species.",
  "t6":"Patterns: diversity rises towards the equator (latitudinal gradient) — Colombia has about 1,400 bird species, India over 1,200, New York 105 and Greenland 56 — as the tropics had fewer ice-age disturbances, steadier seasons and more solar energy. Alexander von Humboldt found that species rise with area: log S = log C + Z log A, with Z about 0.1–0.2 for regions and 0.6–1.2 for whole continents.",
  "t7":"Why diversity matters: in David Tilman's outdoor plots, those with more species had more total biomass and varied less from year to year. Paul Ehrlich's rivet popper hypothesis: species are like the rivets of an aeroplane (the ecosystem) — losing a few may not matter, but losing many, or a key one, brings it down.",
  "t8":"The 'Evil Quartet' of extinction: habitat loss and fragmentation (the biggest cause), over-exploitation (Steller's sea cow, passenger pigeon), alien species invasions (the Nile perch wiped out over 200 cichlid fish species in Lake Victoria; Parthenium, Lantana, water hyacinth) and co-extinction (a host's parasites vanish with it). Conservation: in situ — hotspots, national parks, sanctuaries, biosphere reserves, sacred groves; ex situ — zoos, botanical gardens, seed banks, cryopreservation at −196 °C.",
  "p.plan":"10-year plan to test","v.D2":"D after 10 years ({p}) · counts","c.after":"D now {D} → after 10 years {p} {D2}","tp.cut":"Simulation, 10 years after the land is cleared with no protection: counts become {n}. Species present fall from {R} to {R2} and D falls from {D} to {D2}: the rare species vanish first.","tp.cor":"Simulation, 10 years after the same project but keeping a wildlife corridor and a protected patch: counts become {n}. Species present: {R} → {R2}; D only moves from {D} to {D2}. Compare with 🚜 to judge which solution reduces the human threat better, then consider its cost and who it affects.","tp.ask":"Test solutions: choose 🚜 (land cleared, no action) or 🌳 (corridor and protected patch kept) under '10-year plan' to simulate the counts and D after 10 years, and compare the plans with numbers.",
  "q5":"For a region the species–area constants are C = {C} and Z = {Z}. How many species would you expect in an area of {A} km²?",
  "s5a":"log S = log C + Z log A, so S = C × A^Z",
  "a5":"about {S} species",
  "q6":"{p1} has about {n1} bird species and {p2} about {n2}. How many times richer is the place nearer the equator, and what is this pattern called?",
  "pl.col":"Colombia",
  "pl.ind":"India",
  "pl.ny":"New York",
  "pl.grl":"Greenland",
  "s6a":"Ratio = {n1} ÷ {n2}",
  "a6":"about {k} times — the latitudinal gradient",
  "q7":"Is this in situ or ex situ conservation: {x}?",
  "cs.np":"a national park for tigers",
  "cs.sg":"a sacred grove in the Khasi hills",
  "cs.br":"a biosphere reserve",
  "cs.zoo":"a zoo breeding rare deer",
  "cs.sb":"a seed bank",
  "cs.bg":"a botanical garden",
  "cs.cryo":"sperm frozen in liquid nitrogen at −196 °C",
  "s7a":"In situ = protected in its natural home; ex situ = taken out and protected somewhere else.",
  "s7b":"{x} → {k}",
  "k.in":"in situ",
  "k.ex":"ex situ",
  "q8":"Which cause of the Evil Quartet is this: {x}?",
  "eq.perch":"Nile perch released into Lake Victoria eats out native cichlids",
  "eq.pigeon":"passenger pigeons hunted until none were left",
  "eq.forest":"a rain forest cut up into small patches for farms",
  "eq.para":"a parasite dies out when its only host fish goes extinct",
  "s8a":"The four causes: habitat loss, over-exploitation, alien species invasion and co-extinction.",
  "s8b":"{x} → {k}",
  "ca.perch":"alien species invasion",
  "ca.pigeon":"over-exploitation",
  "ca.forest":"habitat loss and fragmentation",
  "ca.para":"co-extinction",
  "name":"Biodiversity & Simpson's Index",
  "fsub":"n = number of each species, N = total number of organisms, D = 0 (no diversity) to almost 1 (very diverse)",
  "idea":"Biodiversity is the variety of living things in a place. Simpson's index D is the chance that two organisms picked at random belong to different species: it rises with more species and with more even numbers.",
  "p.a":"species A count","p.b":"species B count","p.c":"species C count","p.d":"species D count",
  "ex.garden":"🌼 School garden survey","ex.reef":"🐠 Coral reef fish","ex.farm":"🌾 Farm field vs forest","ex.wetland":"🦆 Wetland birds",
  "garden.s1":"marigold","garden.s2":"rose","garden.s3":"basil","garden.s4":"sunflower",
  "reef.s1":"clownfish","reef.s2":"parrotfish","reef.s3":"angelfish","reef.s4":"sea turtle",
  "farm.s1":"wheat","farm.s2":"wild grass","farm.s3":"mustard","farm.s4":"wildflower",
  "wetland.s1":"egret","wetland.s2":"duck","wetland.s3":"heron","wetland.s4":"kingfisher",
  "v.N":"total organisms N","v.R":"number of species","v.S":"Σn(n−1)","v.D":"Simpson's index D","v.P":"chance two are the same species",
  "w.hi":"high diversity","w.mid":"medium diversity","w.lo":"low diversity",
  "c.ex.garden":"school garden","c.ex.reef":"coral reef","c.ex.farm":"wheat field","c.ex.wetland":"wetland lake",
  "c.N":"N = {N}, {R} species","c.same":"same species","c.diff":"different species","c.lo":"0 low","c.hi":"1 high","c.title":"number of each species",
  "t1":"There are {N} organisms of {R} species. Σn(n−1) = {S} and N(N−1) = {den}.",
  "t2":"D = 1 − {S} ÷ {den} = {D}. So two organisms picked at random are different species about {pc} % of the time.",
  "t2z":"With fewer than two organisms you cannot pick a pair, so D = 0.",
  "t3.garden":"A class survey of the school garden counts each kind of plant. Planting many kinds, not one, gives food and shelter to more insects and birds.",
  "t3.reef":"Coral reefs cover a tiny part of the sea but hold about a quarter of its fish species. Warmer water bleaches corals and lowers diversity.",
  "t3.farm":"A field of one crop (a monoculture) has low D. A forest patch with 15 trees of each of 4 kinds would have D ≈ 0.76. Mixed crops and hedges raise farm diversity.",
  "t3.wetland":"Lakes and marshes feed many bird species, and migrating birds visit in winter. Counting birds each year shows whether a wetland is healthy.",
  "t4":"Ask: what raises D more, adding a new species or making the counts more even? Make one species very common and watch D fall.",
  "q1":"On the board: {list}. Find Simpson's index of diversity D.",
  "s1z":"Fewer than two organisms: no pair can be picked, so D = 0.",
  "a1":"D ≈ {D} ({w})",
  "q2":"A school garden survey finds three kinds of butterfly with counts {c}. Find Simpson's index D.",
  "a2":"D ≈ {D}",
  "q3":"A forest has three tree species with counts {f}; a plantation has {p}. Find D for each. Which is more diverse?",
  "s3a":"forest: D = 1 − {S} ÷ {den} = {D}",
  "s3b":"plantation: D = 1 − {S} ÷ {den} = {D}",
  "a3":"the forest (D = {f}) is more diverse than the plantation (D = {p})",
  "q4":"A pond net catches {x} tadpoles and {y} water beetles. Two animals are picked at random. What is the chance that both are the same species?",
  "a4":"P ≈ {P}, so D = 1 − P ≈ {D}"
 },
 es:{
  "sw.cnt.garden":"En el huerto escolar contamos las plantas: {list}.","sw.cnt.reef":"En un arrecife de coral, unos buzos cuentan los animales: {list}.","sw.cnt.farm":"En un campo de cultivo contamos las plantas: {list}.","sw.cnt.wetland":"En un humedal contamos las aves: {list}.","sw.cnt.any":"Contamos seres vivos: {list}.","sw.tot1":"En total son {N}, de {R} clase (especie).","sw.tot":"En total son {N}, de {R} clases (especies).","sw.idea":"<b>Biodiversidad</b> significa muchas clases distintas de seres vivos, bien mezcladas. Una prueba rápida: elige dos al azar. Si casi siempre son de clases <b>distintas</b>, la diversidad es alta.","sw.few":"Con menos de dos seres vivos ni siquiera se puede elegir una pareja, así que la puntuación de diversidad es 0.","sw.pairs":"Parejas de la misma clase: para cada clase, cantidad × (cantidad − 1): {terms} = {S}. Todas las parejas: {N} × {N1} = {den}.","sw.score":"Puntuación D = 1 − {S} ÷ {den} = <b>{D}</b> (0 = todo de una clase, 1 = muy mezclado). Así que cerca del {pc} % de las parejas al azar son de clases distintas: <b>{lev}</b>.","sw.clear":"Tras 10 años talando el terreno sin protección, las cantidades pasan a ser {cnt}: D pasa de {D} a <b>{D2}</b>.","sw.corr":"Tras 10 años talando, pero dejando un corredor para la fauna y una zona protegida, las cantidades pasan a ser {cnt}: D pasa de {D} a <b>{D2}</b>.","sw.tryF":"Pruébalo: sube las tres cantidades pequeñas y mira cómo la puntuación va de \"0 baja\" hacia \"1 alta\".","sw.try":"Pruébalo: sube una cantidad hasta 60 y mira cómo la puntuación baja hacia \"0 baja\": una clase lo invade todo.",
  "gb.x1":"Variación y extinción: una población con muchos alelos distintos tiene más probabilidad de que algunos individuos sobrevivan a una nueva enfermedad o a un clima distinto. Las poblaciones pequeñas y consanguíneas (guepardos) y las especies que pierden hábitat pierden esa variación y corren más riesgo de extinguirse.",
  "gb.x2":"Especies invasoras: un recién llegado sin depredadores locales (el jacinto de agua en lagos de la India, el kudzu en el sur de EE. UU., el sapo de caña en Australia) puede extenderse rápido, desplazar a las especies nativas y reducir la diversidad; el impacto humano y el cambio climático añaden más alteración.",
  "g1t1":"¿Por qué conservar la biodiversidad? Muchas especies nos dan alimento, medicinas, madera y aire y agua limpios; cada especie depende de otras; cuando una especie se extingue, desaparece para siempre.","g1t2":"Las áreas protegidas (parques nacionales, santuarios de fauna, reservas de la biosfera) y las leyes protegen los hábitats. Cuando el bosque se reduce, elefantes y leopardos entran en granjas y pueblos: conflicto entre personas y fauna. Corredores, alertas tempranas, cercas y compensaciones justas ayudan a ambos lados.","g1t3":"Los puntos calientes de biodiversidad son regiones muy ricas en especies que no existen en otro lugar y que están amenazadas. La India tiene partes de cuatro: el Himalaya, los Ghats occidentales con Sri Lanka, Indo-Birmania y Sondalandia (islas Nicobar).","g1t4":"Compara diseños con el índice: para dos planes de uso del suelo, cuenta las especies que conservaría cada uno. Un plan que mantiene un corredor forestal entre dos manchas conserva más especies (mayor índice de Simpson) que uno que lo tala, y mantiene servicios como la polinización, el agua limpia y el control de inundaciones.",
  "t5":"La biodiversidad tiene tres niveles: genético (la India tiene más de 50 000 variedades de arroz y 1000 de mango), de especies (este terreno tiene {R} especies; los Ghats occidentales tienen más especies de anfibios que los orientales) y ecológico (desiertos, selvas, manglares, arrecifes, humedales y prados alpinos de la India). Se han descrito unos 1,5 millones de especies; Robert May estimó unos 7 millones en total. La India tiene el 2,4 % de la tierra del mundo pero cerca del 8,1 % de sus especies.",
  "t6":"Patrones: la diversidad aumenta hacia el ecuador (gradiente latitudinal): Colombia tiene unas 1400 especies de aves, la India más de 1200, Nueva York 105 y Groenlandia 56, porque los trópicos sufrieron menos glaciaciones, tienen estaciones más estables y más energía solar. Alexander von Humboldt vio que las especies aumentan con el área: log S = log C + Z log A, con Z de 0,1–0,2 para regiones y 0,6–1,2 para continentes enteros.",
  "t7":"Por qué importa la diversidad: en las parcelas al aire libre de David Tilman, las que tenían más especies daban más biomasa total y variaban menos de un año a otro. Hipótesis del remachador de Paul Ehrlich: las especies son como los remaches de un avión (el ecosistema): perder unos pocos quizá no importe, pero perder muchos, o uno clave, lo hace caer.",
  "t8":"El 'cuarteto maligno' de la extinción: pérdida y fragmentación del hábitat (la causa mayor), sobreexplotación (vaca marina de Steller, paloma migratoria), invasión de especies exóticas (la perca del Nilo eliminó más de 200 especies de cíclidos del lago Victoria; Parthenium, Lantana, jacinto de agua) y coextinción (los parásitos de un huésped desaparecen con él). Conservación: in situ — puntos calientes, parques nacionales, santuarios, reservas de la biosfera, bosques sagrados; ex situ — zoológicos, jardines botánicos, bancos de semillas, criopreservación a −196 °C.",
  "p.plan":"plan a 10 años para probar","v.D2":"D tras 10 años ({p}) · cantidades","c.after":"D ahora {D} → tras 10 años {p} {D2}","tp.cut":"Simulación, 10 años después de desmontar el terreno sin protección: las cantidades pasan a {n}. Las especies presentes bajan de {R} a {R2} y D baja de {D} a {D2}: las especies raras desaparecen primero.","tp.cor":"Simulación, 10 años después del mismo proyecto pero conservando un corredor biológico y una zona protegida: las cantidades pasan a {n}. Especies presentes: {R} → {R2}; D solo pasa de {D} a {D2}. Compara con 🚜 para juzgar qué solución reduce mejor la amenaza humana, y luego piensa en su costo y a quién afecta.","tp.ask":"Prueba soluciones: elige 🚜 (terreno desmontado, sin medidas) o 🌳 (corredor y zona protegida) en «plan a 10 años» para simular las cantidades y D tras 10 años, y compara los planes con números.",
  "q5":"Para una región, las constantes especies–área son C = {C} y Z = {Z}. ¿Cuántas especies esperarías en un área de {A} km²?",
  "s5a":"log S = log C + Z log A, así que S = C × A^Z",
  "a5":"unas {S} especies",
  "q6":"{p1} tiene unas {n1} especies de aves y {p2} unas {n2}. ¿Cuántas veces más rico es el lugar más cercano al ecuador y cómo se llama este patrón?",
  "pl.col":"Colombia",
  "pl.ind":"La India",
  "pl.ny":"Nueva York",
  "pl.grl":"Groenlandia",
  "s6a":"Razón = {n1} ÷ {n2}",
  "a6":"unas {k} veces: el gradiente latitudinal",
  "q7":"¿Es conservación in situ o ex situ: {x}?",
  "cs.np":"un parque nacional para tigres",
  "cs.sg":"un bosque sagrado en las colinas Khasi",
  "cs.br":"una reserva de la biosfera",
  "cs.zoo":"un zoológico que cría ciervos raros",
  "cs.sb":"un banco de semillas",
  "cs.bg":"un jardín botánico",
  "cs.cryo":"esperma congelado en nitrógeno líquido a −196 °C",
  "s7a":"In situ = protegido en su hogar natural; ex situ = sacado de él y protegido en otro lugar.",
  "s7b":"{x} → {k}",
  "k.in":"in situ (en su lugar)",
  "k.ex":"ex situ (fuera de su lugar)",
  "q8":"¿Qué causa del cuarteto maligno es esta: {x}?",
  "eq.perch":"la perca del Nilo, soltada en el lago Victoria, acaba con los cíclidos nativos",
  "eq.pigeon":"palomas migratorias cazadas hasta que no quedó ninguna",
  "eq.forest":"una selva cortada en pequeñas parcelas para cultivos",
  "eq.para":"un parásito desaparece cuando se extingue el único pez que lo hospedaba",
  "s8a":"Las cuatro causas: pérdida del hábitat, sobreexplotación, invasión de especies exóticas y coextinción.",
  "s8b":"{x} → {k}",
  "ca.perch":"invasión de especies exóticas",
  "ca.pigeon":"sobreexplotación",
  "ca.forest":"pérdida y fragmentación del hábitat",
  "ca.para":"coextinción",
  "name":"Biodiversidad e índice de Simpson",
  "fsub":"n = número de cada especie, N = número total de organismos, D = 0 (sin diversidad) a casi 1 (muy diverso)",
  "idea":"La biodiversidad es la variedad de seres vivos de un lugar. El índice de Simpson D es la probabilidad de que dos organismos tomados al azar sean de especies distintas: sube con más especies y con cantidades más parejas.",
  "p.a":"cantidad de la especie A","p.b":"cantidad de la especie B","p.c":"cantidad de la especie C","p.d":"cantidad de la especie D",
  "ex.garden":"🌼 Censo del huerto escolar","ex.reef":"🐠 Peces de un arrecife de coral","ex.farm":"🌾 Campo de cultivo frente a bosque","ex.wetland":"🦆 Aves de un humedal",
  "garden.s1":"caléndula","garden.s2":"rosa","garden.s3":"albahaca","garden.s4":"girasol",
  "reef.s1":"pez payaso","reef.s2":"pez loro","reef.s3":"pez ángel","reef.s4":"tortuga marina",
  "farm.s1":"trigo","farm.s2":"hierba silvestre","farm.s3":"mostaza","farm.s4":"flor silvestre",
  "wetland.s1":"garceta","wetland.s2":"pato","wetland.s3":"garza","wetland.s4":"martín pescador",
  "v.N":"organismos en total N","v.R":"número de especies","v.S":"Σn(n−1)","v.D":"índice de Simpson D","v.P":"probabilidad de misma especie",
  "w.hi":"diversidad alta","w.mid":"diversidad media","w.lo":"diversidad baja",
  "c.ex.garden":"huerto escolar","c.ex.reef":"arrecife de coral","c.ex.farm":"campo de trigo","c.ex.wetland":"lago del humedal",
  "c.N":"N = {N}, {R} especies","c.same":"misma especie","c.diff":"especies distintas","c.lo":"0 baja","c.hi":"1 alta","c.title":"cantidad de cada especie",
  "t1":"Hay {N} organismos de {R} especies. Σn(n−1) = {S} y N(N−1) = {den}.",
  "t2":"D = 1 − {S} ÷ {den} = {D}. Así, dos organismos tomados al azar son de especies distintas cerca del {pc} % de las veces.",
  "t2z":"Con menos de dos organismos no se puede tomar una pareja, así que D = 0.",
  "t3.garden":"Un censo de la clase en el huerto escolar cuenta cada tipo de planta. Sembrar muchos tipos, no uno, da alimento y refugio a más insectos y aves.",
  "t3.reef":"Los arrecifes de coral ocupan una parte mínima del mar pero albergan cerca de un cuarto de sus especies de peces. El agua más cálida blanquea los corales y baja la diversidad.",
  "t3.farm":"Un campo de un solo cultivo (monocultivo) tiene D bajo. Un bosque con 15 árboles de cada uno de 4 tipos tendría D ≈ 0,76. Los cultivos mixtos y los setos suben la diversidad.",
  "t3.wetland":"Lagos y marismas alimentan a muchas especies de aves, y las aves migratorias llegan en invierno. Contarlas cada año muestra si el humedal está sano.",
  "t4":"Pregunta: ¿qué sube más D, añadir una especie nueva o igualar las cantidades? Haz muy común una especie y mira cómo baja D.",
  "q1":"En la pizarra: {list}. Halla el índice de diversidad de Simpson D.",
  "s1z":"Menos de dos organismos: no se puede tomar una pareja, así que D = 0.",
  "a1":"D ≈ {D} ({w})",
  "q2":"Un censo del huerto escolar halla tres tipos de mariposa con cantidades {c}. Halla el índice de Simpson D.",
  "a2":"D ≈ {D}",
  "q3":"Un bosque tiene tres especies de árbol con cantidades {f}; una plantación tiene {p}. Halla D de cada uno. ¿Cuál es más diverso?",
  "s3a":"bosque: D = 1 − {S} ÷ {den} = {D}",
  "s3b":"plantación: D = 1 − {S} ÷ {den} = {D}",
  "a3":"el bosque (D = {f}) es más diverso que la plantación (D = {p})",
  "q4":"Una red en un estanque atrapa {x} renacuajos y {y} escarabajos de agua. Se toman dos animales al azar. ¿Qué probabilidad hay de que sean de la misma especie?",
  "a4":"P ≈ {P}, así que D = 1 − P ≈ {D}"
 },
 hi:{
  "sw.cnt.garden":"स्कूल के बगीचे में हम पौधे गिनते हैं: {list}।","sw.cnt.reef":"प्रवाल भित्ति पर गोताखोर जंतु गिनते हैं: {list}।","sw.cnt.farm":"एक खेत में हम पौधे गिनते हैं: {list}।","sw.cnt.wetland":"एक आर्द्रभूमि पर हम पक्षी गिनते हैं: {list}।","sw.cnt.any":"हम जीव गिनते हैं: {list}।","sw.tot1":"कुल मिलाकर {N} जीव हैं, {R} प्रकार (प्रजाति) के।","sw.tot":"कुल मिलाकर {N} जीव हैं, {R} प्रकारों (प्रजातियों) के।","sw.idea":"<b>जैव विविधता</b> का अर्थ है अनेक अलग-अलग प्रकार के जीव, अच्छी तरह मिले हुए। एक आसान जाँच: बिना देखे कोई दो जीव चुनिए। अगर वे आमतौर पर <b>अलग</b> प्रकार के हों, तो विविधता अधिक है।","sw.few":"दो से कम जीव हों तो जोड़ा चुनना ही संभव नहीं, इसलिए विविधता अंक 0 है।","sw.pairs":"एक ही प्रकार के जोड़े: हर प्रकार के लिए संख्या × (संख्या − 1): {terms} = {S}। सभी जोड़े: {N} × {N1} = {den}।","sw.score":"अंक D = 1 − {S} ÷ {den} = <b>{D}</b> (0 = सब एक ही प्रकार, 1 = बहुत मिला-जुला)। यानी बिना देखे चुने गए लगभग {pc} % जोड़े अलग प्रकार के हैं: <b>{lev}</b>।","sw.clear":"बिना किसी सुरक्षा के 10 वर्ष तक ज़मीन साफ़ करने के बाद संख्याएँ {cnt} हो जाती हैं: D {D} से बदलकर <b>{D2}</b> हो जाता है।","sw.corr":"10 वर्ष तक ज़मीन साफ़ करने पर भी, वन्यजीव गलियारा और एक संरक्षित टुकड़ा बचाए रखने से संख्याएँ {cnt} हो जाती हैं: D {D} से बदलकर <b>{D2}</b> हो जाता है।","sw.tryF":"करके देखिए: तीनों छोटी संख्याएँ बढ़ाइए और अंक को \"0 कम\" से \"1 अधिक\" की ओर जाते देखिए।","sw.try":"करके देखिए: किसी एक संख्या को 60 तक बढ़ाइए और अंक को \"0 कम\" की ओर खिसकते देखिए: एक ही प्रकार छा जाता है।",
  "gb.x1":"विभिन्नता और विलुप्ति: जिस समष्टि में कई अलग युग्मविकल्पी हों, उसमें नए रोग या जलवायु से बचने वाले कुछ जीव होने की संभावना अधिक होती है। छोटी, अंतःप्रजनित समष्टियाँ (चीता) और आवास खोती जातियाँ यह विभिन्नता खो देती हैं और विलुप्ति का खतरा बढ़ता है।",
  "gb.x2":"आक्रामक जातियाँ: बिना स्थानीय शिकारियों वाला नया जीव (भारतीय झीलों में जलकुंभी, अमेरिका के दक्षिण में कुडज़ू, ऑस्ट्रेलिया में केन टोड) तेज़ी से फैलकर स्थानीय जातियों को हटा सकता है और विविधता घटा सकता है; मानव प्रभाव और जलवायु परिवर्तन व्यवधान और बढ़ाते हैं।",
  "g1t1":"जैव विविधता का संरक्षण क्यों? कई जातियाँ हमें भोजन, औषधि, लकड़ी, साफ़ हवा और पानी देती हैं; हर जाति दूसरों पर निर्भर है; कोई जाति विलुप्त हो जाए तो हमेशा के लिए खो जाती है।","g1t2":"संरक्षित क्षेत्र (राष्ट्रीय उद्यान, वन्यजीव अभयारण्य, जैवमंडल आरक्षित क्षेत्र) और क़ानून आवासों की रक्षा करते हैं। जंगल घटने पर हाथी और तेंदुए खेतों और गाँवों में आते हैं: मानव-वन्यजीव संघर्ष। गलियारे, पूर्व चेतावनी, बाड़ और उचित मुआवज़ा दोनों पक्षों की मदद करते हैं।","g1t3":"जैव विविधता हॉटस्पॉट ऐसे क्षेत्र हैं जहाँ कहीं और न मिलने वाली बहुत-सी जातियाँ हैं और जो संकट में हैं। भारत में चार के भाग हैं: हिमालय, पश्चिमी घाट और श्रीलंका, इंडो-बर्मा, और सुंडालैंड (निकोबार द्वीप)।","g1t4":"सूचकांक से योजनाओं की तुलना करो: भूमि उपयोग की दो योजनाओं में हर एक कितनी जातियाँ बचाएगी, गिनो। दो वन खंडों को जोड़ने वाला गलियारा बचाने वाली योजना उसे काटने वाली योजना से अधिक जातियाँ (अधिक सिम्पसन सूचकांक) बचाती है, और परागण, साफ़ पानी, बाढ़ नियंत्रण जैसी सेवाएँ भी।",
  "t5":"जैव विविधता के तीन स्तर हैं: आनुवंशिक (भारत में धान की 50,000 से अधिक और आम की 1,000 किस्में), जातीय (इस क्षेत्र में {R} जातियाँ; पश्चिमी घाट में पूर्वी घाट से अधिक उभयचर जातियाँ) और पारिस्थितिक (भारत के मरुस्थल, वर्षा वन, मैंग्रोव, प्रवाल भित्तियाँ, आर्द्रभूमियाँ और अल्पाइन घास के मैदान)। लगभग 15 लाख जातियाँ वर्णित हैं; रॉबर्ट मे के अनुसार कुल लगभग 70 लाख। भारत के पास विश्व की 2.4 % भूमि पर लगभग 8.1 % जातियाँ हैं।",
  "t6":"प्रतिरूप: भूमध्य रेखा की ओर विविधता बढ़ती है (अक्षांशीय प्रवणता) — कोलंबिया में लगभग 1,400 पक्षी जातियाँ, भारत में 1,200 से अधिक, न्यूयॉर्क में 105 और ग्रीनलैंड में 56 — क्योंकि उष्णकटिबंध हिमयुगों से कम विक्षुब्ध हुए, ऋतुएँ स्थिर हैं और सौर ऊर्जा अधिक है। अलेक्ज़ेंडर वॉन हम्बोल्ट ने पाया कि क्षेत्रफल के साथ जातियाँ बढ़ती हैं: log S = log C + Z log A, क्षेत्रों के लिए Z लगभग 0.1–0.2 और पूरे महाद्वीपों के लिए 0.6–1.2।",
  "t7":"विविधता क्यों ज़रूरी है: डेविड टिलमैन के खुले भूखंडों में अधिक जातियों वाले भूखंडों का कुल जैवभार अधिक था और साल-दर-साल कम बदला। पॉल एर्लिच की 'रिवेट पॉपर' परिकल्पना: जातियाँ हवाई जहाज़ (पारितंत्र) की रिवेटों जैसी हैं — कुछ निकलें तो शायद फ़र्क न पड़े, पर बहुत सी या कोई मुख्य निकले तो वह गिर जाता है।",
  "t8":"विलोपन की 'दुष्ट चौकड़ी': आवासीय क्षति और विखंडन (सबसे बड़ा कारण), अतिदोहन (स्टेलर समुद्री गाय, यात्री कबूतर), विदेशी जातियों का आक्रमण (विक्टोरिया झील में नील पर्च ने सिक्लिड मछलियों की 200 से अधिक जातियाँ मिटा दीं; गाजर घास, लैंटाना, जलकुंभी) और सहविलोपन (परपोषी के साथ उसके परजीवी भी मिट जाते हैं)। संरक्षण: स्वस्थाने — तप्त स्थल, राष्ट्रीय उद्यान, अभयारण्य, जैवमंडल आरक्षित क्षेत्र, पवित्र उपवन; बाह्यस्थाने — चिड़ियाघर, वानस्पतिक उद्यान, बीज बैंक, −196 °C पर निम्नताप परिरक्षण।",
  "p.plan":"10 वर्ष की योजना का परीक्षण","v.D2":"10 वर्ष बाद D ({p}) · संख्याएँ","c.after":"अभी D {D} → 10 वर्ष बाद {p} {D2}","tp.cut":"अनुकरण, बिना सुरक्षा के ज़मीन साफ़ करने के 10 वर्ष बाद: संख्याएँ {n} हो जाती हैं। उपस्थित प्रजातियाँ {R} से घटकर {R2} और D {D} से घटकर {D2} हो जाता है: दुर्लभ प्रजातियाँ सबसे पहले मिटती हैं।","tp.cor":"अनुकरण, उसी परियोजना के 10 वर्ष बाद, पर वन्यजीव गलियारा और संरक्षित क्षेत्र बचाकर: संख्याएँ {n} हो जाती हैं। उपस्थित प्रजातियाँ: {R} → {R2}; D केवल {D} से {D2} होता है। 🚜 से तुलना करके तय कीजिए कि कौन-सा उपाय मानवीय ख़तरे को बेहतर घटाता है, फिर उसकी लागत और प्रभावित लोगों पर सोचिए।","tp.ask":"उपाय परखिए: '10 वर्ष की योजना' में 🚜 (ज़मीन साफ़, कोई उपाय नहीं) या 🌳 (गलियारा और संरक्षित क्षेत्र) चुनकर 10 वर्ष बाद की संख्याएँ और D का अनुकरण कीजिए, और योजनाओं की संख्याओं से तुलना कीजिए।",
  "q5":"किसी क्षेत्र के लिए जाति-क्षेत्रफल स्थिरांक C = {C} और Z = {Z} हैं। {A} km² क्षेत्र में कितनी जातियों की अपेक्षा होगी?",
  "s5a":"log S = log C + Z log A, अतः S = C × A^Z",
  "a5":"लगभग {S} जातियाँ",
  "q6":"{p1} में लगभग {n1} पक्षी जातियाँ हैं और {p2} में लगभग {n2}। भूमध्य रेखा के पास वाला स्थान कितने गुना समृद्ध है, और इस प्रतिरूप को क्या कहते हैं?",
  "pl.col":"कोलंबिया",
  "pl.ind":"भारत",
  "pl.ny":"न्यूयॉर्क",
  "pl.grl":"ग्रीनलैंड",
  "s6a":"अनुपात = {n1} ÷ {n2}",
  "a6":"लगभग {k} गुना — अक्षांशीय प्रवणता",
  "q7":"यह स्वस्थाने संरक्षण है या बाह्यस्थाने: {x}?",
  "cs.np":"बाघों के लिए राष्ट्रीय उद्यान",
  "cs.sg":"खासी पहाड़ियों का पवित्र उपवन",
  "cs.br":"जैवमंडल आरक्षित क्षेत्र",
  "cs.zoo":"दुर्लभ हिरणों का प्रजनन कराता चिड़ियाघर",
  "cs.sb":"बीज बैंक",
  "cs.bg":"वानस्पतिक उद्यान",
  "cs.cryo":"−196 °C पर द्रव नाइट्रोजन में जमाए गए शुक्राणु",
  "s7a":"स्वस्थाने = अपने प्राकृतिक आवास में सुरक्षित; बाह्यस्थाने = वहाँ से हटाकर कहीं और सुरक्षित।",
  "s7b":"{x} → {k}",
  "k.in":"स्वस्थाने",
  "k.ex":"बाह्यस्थाने",
  "q8":"यह दुष्ट चौकड़ी का कौन सा कारण है: {x}?",
  "eq.perch":"विक्टोरिया झील में छोड़ी गई नील पर्च स्थानीय सिक्लिड खा जाती है",
  "eq.pigeon":"यात्री कबूतरों का तब तक शिकार हुआ जब तक कोई न बचा",
  "eq.forest":"खेतों के लिए वर्षा वन छोटे टुकड़ों में काटा गया",
  "eq.para":"एक परजीवी मिट जाता है जब उसकी एकमात्र परपोषी मछली विलुप्त होती है",
  "s8a":"चार कारण: आवासीय क्षति, अतिदोहन, विदेशी जातियों का आक्रमण और सहविलोपन।",
  "s8b":"{x} → {k}",
  "ca.perch":"विदेशी जातियों का आक्रमण",
  "ca.pigeon":"अतिदोहन",
  "ca.forest":"आवासीय क्षति और विखंडन",
  "ca.para":"सहविलोपन",
  "name":"जैव विविधता और सिम्पसन सूचकांक",
  "fsub":"n = हर प्रजाति की संख्या, N = जीवों की कुल संख्या, D = 0 (कोई विविधता नहीं) से लगभग 1 (बहुत विविध)",
  "idea":"जैव विविधता किसी स्थान पर जीवों की विभिन्नता है। सिम्पसन सूचकांक D वह संभावना है कि यादृच्छिक रूप से चुने दो जीव अलग-अलग प्रजातियों के हों: यह अधिक प्रजातियों और अधिक समान संख्याओं से बढ़ता है।",
  "p.a":"प्रजाति A की संख्या","p.b":"प्रजाति B की संख्या","p.c":"प्रजाति C की संख्या","p.d":"प्रजाति D की संख्या",
  "ex.garden":"🌼 स्कूल के बगीचे का सर्वेक्षण","ex.reef":"🐠 प्रवाल भित्ति की मछलियाँ","ex.farm":"🌾 खेत बनाम जंगल","ex.wetland":"🦆 आर्द्रभूमि के पक्षी",
  "garden.s1":"गेंदा","garden.s2":"गुलाब","garden.s3":"तुलसी","garden.s4":"सूरजमुखी",
  "reef.s1":"जोकर मछली","reef.s2":"तोता मछली","reef.s3":"परी मछली","reef.s4":"समुद्री कछुआ",
  "farm.s1":"गेहूँ","farm.s2":"जंगली घास","farm.s3":"सरसों","farm.s4":"जंगली फूल",
  "wetland.s1":"बगुला","wetland.s2":"बत्तख","wetland.s3":"अंजन","wetland.s4":"किलकिला",
  "v.N":"कुल जीव N","v.R":"प्रजातियों की संख्या","v.S":"Σn(n−1)","v.D":"सिम्पसन सूचकांक D","v.P":"दोनों एक ही प्रजाति के होने की संभावना",
  "w.hi":"उच्च विविधता","w.mid":"मध्यम विविधता","w.lo":"कम विविधता",
  "c.ex.garden":"स्कूल का बगीचा","c.ex.reef":"प्रवाल भित्ति","c.ex.farm":"गेहूँ का खेत","c.ex.wetland":"आर्द्रभूमि की झील",
  "c.N":"N = {N}, {R} प्रजातियाँ","c.same":"एक ही प्रजाति","c.diff":"अलग प्रजातियाँ","c.lo":"0 कम","c.hi":"1 अधिक","c.title":"हर प्रजाति की संख्या",
  "t1":"{R} प्रजातियों के {N} जीव हैं। Σn(n−1) = {S} और N(N−1) = {den}।",
  "t2":"D = 1 − {S} ÷ {den} = {D}। यानी यादृच्छिक रूप से चुने दो जीव लगभग {pc} % बार अलग प्रजातियों के होते हैं।",
  "t2z":"दो से कम जीव हों तो जोड़ा नहीं चुना जा सकता, इसलिए D = 0।",
  "t3.garden":"कक्षा स्कूल के बगीचे में हर तरह का पौधा गिनती है। एक नहीं, कई तरह के पौधे लगाने से अधिक कीटों और पक्षियों को भोजन और आश्रय मिलता है।",
  "t3.reef":"प्रवाल भित्तियाँ समुद्र का बहुत छोटा भाग घेरती हैं, पर उसकी लगभग एक चौथाई मछली प्रजातियाँ यहीं रहती हैं। गर्म पानी प्रवाल को सफ़ेद कर देता है और विविधता घटाता है।",
  "t3.farm":"एक ही फसल वाले खेत (एकल फसल) में D कम होता है। 4 तरह के 15-15 पेड़ों वाले जंगल में D ≈ 0.76 होगा। मिश्रित फसलें और मेड़ की झाड़ियाँ खेत की विविधता बढ़ाती हैं।",
  "t3.wetland":"झीलें और दलदल कई पक्षी प्रजातियों को भोजन देते हैं, और सर्दी में प्रवासी पक्षी आते हैं। हर साल पक्षियों की गिनती बताती है कि आर्द्रभूमि स्वस्थ है या नहीं।",
  "t4":"पूछिए: D अधिक किससे बढ़ता है, नई प्रजाति जोड़ने से या संख्याएँ बराबर करने से? एक प्रजाति को बहुत अधिक करके D घटता देखिए।",
  "q1":"बोर्ड पर: {list}। सिम्पसन विविधता सूचकांक D ज्ञात कीजिए।",
  "s1z":"दो से कम जीव: जोड़ा नहीं चुना जा सकता, इसलिए D = 0।",
  "a1":"D ≈ {D} ({w})",
  "q2":"स्कूल के बगीचे के सर्वेक्षण में तीन तरह की तितलियाँ मिलीं, संख्याएँ {c}। सिम्पसन सूचकांक D ज्ञात कीजिए।",
  "a2":"D ≈ {D}",
  "q3":"एक जंगल में तीन पेड़ प्रजातियों की संख्याएँ {f} हैं; एक बागान में {p}। दोनों का D ज्ञात कीजिए। कौन अधिक विविध है?",
  "s3a":"जंगल: D = 1 − {S} ÷ {den} = {D}",
  "s3b":"बागान: D = 1 − {S} ÷ {den} = {D}",
  "a3":"जंगल (D = {f}) बागान (D = {p}) से अधिक विविध है",
  "q4":"तालाब के जाल में {x} टैडपोल और {y} जल भृंग आते हैं। दो जीव यादृच्छिक रूप से चुने जाते हैं। दोनों के एक ही प्रजाति के होने की संभावना क्या है?",
  "a4":"P ≈ {P}, इसलिए D = 1 − P ≈ {D}"
 },
 te:{
  "sw.cnt.garden":"బడి తోటలో మనం మొక్కలను లెక్కిస్తాం: {list}.","sw.cnt.reef":"పగడపు దిబ్బపై డైవర్లు జంతువులను లెక్కిస్తారు: {list}.","sw.cnt.farm":"ఒక పొలంలో మనం మొక్కలను లెక్కిస్తాం: {list}.","sw.cnt.wetland":"ఒక చిత్తడి నేలలో మనం పక్షులను లెక్కిస్తాం: {list}.","sw.cnt.any":"మనం జీవులను లెక్కిస్తాం: {list}.","sw.tot1":"మొత్తం జీవులు {N}; జాతులు (రకాలు) {R}.","sw.tot":"మొత్తం జీవులు {N}; జాతులు (రకాలు) {R}.","sw.idea":"<b>జీవ వైవిధ్యం</b> అంటే ఎన్నో రకాల జీవులు బాగా కలిసి ఉండటం. ఒక చిన్న పరీక్ష: యాదృచ్ఛికంగా రెండింటిని ఎంచుకోండి. అవి ఎక్కువగా <b>వేర్వేరు</b> రకాలైతే వైవిధ్యం ఎక్కువ.","sw.few":"రెండు కంటే తక్కువ జీవులు ఉంటే జంటను ఎంచుకోవడమే వీలుకాదు, కాబట్టి వైవిధ్య స్కోరు 0.","sw.pairs":"ఒకే రకం జంటలు: ప్రతి రకానికి సంఖ్య × (సంఖ్య − 1): {terms} = {S}. అన్ని జంటలు: {N} × {N1} = {den}.","sw.score":"స్కోరు D = 1 − {S} ÷ {den} = <b>{D}</b> (0 = అన్నీ ఒకే రకం, 1 = బాగా కలగలుపు). అంటే యాదృచ్ఛిక జంటల్లో దాదాపు {pc} % వేర్వేరు రకాలు: <b>{lev}</b>.","sw.clear":"ఎలాంటి రక్షణ లేకుండా 10 ఏళ్లు భూమిని చదును చేసిన తర్వాత సంఖ్యలు {cnt} అవుతాయి: D విలువ {D} నుంచి <b>{D2}</b> కి మారుతుంది.","sw.corr":"10 ఏళ్లు భూమిని చదును చేసినా, వన్యప్రాణుల దారి, ఒక సంరక్షిత ప్రాంతం ఉంచితే సంఖ్యలు {cnt} అవుతాయి: D విలువ {D} నుంచి <b>{D2}</b> కి మారుతుంది.","sw.tryF":"ప్రయత్నించండి: మూడు చిన్న సంఖ్యలను పెంచి, స్కోరు \"0 తక్కువ\" నుంచి \"1 ఎక్కువ\" వైపు కదలడం చూడండి.","sw.try":"ప్రయత్నించండి: ఒక సంఖ్యను 60 వరకు పెంచి, స్కోరు \"0 తక్కువ\" వైపు జారడం చూడండి: ఒకే రకం అంతటా ఆక్రమిస్తుంది.",
  "gb.x1":"వైవిధ్యం, విలుప్తి: ఎన్నో వేర్వేరు యుగ్మ వికల్పాలు ఉన్న జనాభాలో కొత్త వ్యాధి లేదా వాతావరణాన్ని తట్టుకునే జీవులు ఉండే అవకాశం ఎక్కువ. చిన్న, అంతఃప్రజనన జనాభాలు (చీతాలు), ఆవాసం కోల్పోతున్న జాతులు ఆ వైవిధ్యాన్ని కోల్పోయి విలుప్తి ప్రమాదం ఎదుర్కొంటాయి.",
  "gb.x2":"ఆక్రమణ జాతులు: స్థానిక భక్షకాలు లేని కొత్త జీవి (భారత సరస్సుల్లో గుర్రపుడెక్క, అమెరికా దక్షిణంలో కుడ్జు, ఆస్ట్రేలియాలో కేన్ టోడ్) వేగంగా వ్యాపించి స్థానిక జాతులను తోసివేసి వైవిధ్యాన్ని తగ్గిస్తుంది; మానవ ప్రభావం, వాతావరణ మార్పు మరింత అంతరాయం కలిగిస్తాయి.",
  "g1t1":"జీవవైవిధ్యాన్ని ఎందుకు సంరక్షించాలి? చాలా జాతులు మనకు ఆహారం, మందులు, కలప, శుభ్రమైన గాలి, నీరు ఇస్తాయి; ప్రతి జాతి ఇతరులపై ఆధారపడుతుంది; ఒక జాతి అంతరిస్తే శాశ్వతంగా పోతుంది.","g1t2":"సంరక్షిత ప్రాంతాలు (జాతీయ ఉద్యానవనాలు, వన్యప్రాణి అభయారణ్యాలు, జీవావరణ రిజర్వులు), చట్టాలు ఆవాసాలను కాపాడుతాయి. అడవులు తగ్గితే ఏనుగులు, చిరుతలు పొలాలు, గ్రామాల్లోకి వస్తాయి: మనిషి-వన్యప్రాణి సంఘర్షణ. కారిడార్లు, ముందస్తు హెచ్చరికలు, కంచెలు, న్యాయమైన పరిహారం ఇరువైపులా సహాయపడతాయి.","g1t3":"జీవవైవిధ్య హాట్‌స్పాట్‌లు మరెక్కడా లేని జాతులు ఎక్కువగా ఉండి ముప్పులో ఉన్న ప్రాంతాలు. భారతదేశంలో నాలుగింటి భాగాలు ఉన్నాయి: హిమాలయాలు, పశ్చిమ కనుమలు-శ్రీలంక, ఇండో-బర్మా, సుండాలాండ్ (నికోబార్ దీవులు).","g1t4":"సూచికతో ప్రణాళికలను పోల్చండి: రెండు భూవినియోగ ప్రణాళికల్లో ఒక్కొక్కటి ఎన్ని జాతులను కాపాడుతుందో లెక్కించండి. రెండు అటవీ ముక్కలను కలిపే కారిడార్‌ను ఉంచే ప్రణాళిక దాన్ని నరికే దానికంటే ఎక్కువ జాతులను (ఎక్కువ సింప్సన్ సూచిక), పరాగసంపర్కం, శుభ్రమైన నీరు, వరద నియంత్రణ వంటి సేవలను కాపాడుతుంది.",
  "t5":"జీవవైవిధ్యానికి మూడు స్థాయిలు: జన్యు (భారత్‌లో 50,000కు పైగా వరి రకాలు, 1,000 మామిడి రకాలు), జాతి (ఈ ప్రాంతంలో {R} జాతులు; తూర్పు కనుమల కంటే పశ్చిమ కనుమల్లో ఎక్కువ ఉభయచర జాతులు), పర్యావరణ (భారత్ ఎడారులు, వర్షారణ్యాలు, మడ అడవులు, పగడపు దిబ్బలు, చిత్తడి నేలలు, ఆల్పైన్ పచ్చిక బయళ్ళు). సుమారు 15 లక్షల జాతులు వర్ణించబడ్డాయి; రాబర్ట్ మే అంచనా మొత్తం సుమారు 70 లక్షలు. ప్రపంచ భూమిలో 2.4 % ఉన్న భారత్‌లో సుమారు 8.1 % జాతులు ఉన్నాయి.",
  "t6":"నమూనాలు: భూమధ్యరేఖ వైపు వైవిధ్యం పెరుగుతుంది (అక్షాంశ ప్రవణత) — కొలంబియాలో సుమారు 1,400 పక్షి జాతులు, భారత్‌లో 1,200కు పైగా, న్యూయార్క్‌లో 105, గ్రీన్‌లాండ్‌లో 56 — ఎందుకంటే ఉష్ణమండలాలకు హిమయుగ అంతరాయాలు తక్కువ, రుతువులు స్థిరం, సౌరశక్తి ఎక్కువ. అలెగ్జాండర్ వాన్ హంబోల్ట్ వైశాల్యంతో జాతులు పెరుగుతాయని కనుగొన్నాడు: log S = log C + Z log A, ప్రాంతాలకు Z సుమారు 0.1–0.2, మొత్తం ఖండాలకు 0.6–1.2.",
  "t7":"వైవిధ్యం ఎందుకు ముఖ్యం: డేవిడ్ టిల్‌మన్ బహిరంగ ప్లాట్లలో ఎక్కువ జాతులున్న వాటిలో మొత్తం జీవద్రవ్యరాశి ఎక్కువ, ఏటా మార్పు తక్కువ. పాల్ ఎర్లిక్ 'రివెట్ పాపర్' పరికల్పన: జాతులు విమానం (పర్యావరణ వ్యవస్థ) రివెట్ల వంటివి — కొన్ని ఊడితే పెద్ద తేడా ఉండకపోవచ్చు, కానీ చాలా లేదా ముఖ్యమైనది ఊడితే అది కూలిపోతుంది.",
  "t8":"అంతరించిపోవడానికి 'దుష్ట చతుష్టయం': ఆవాస నష్టం, విచ్ఛిన్నం (అతి పెద్ద కారణం), అతి వినియోగం (స్టెల్లర్ సముద్ర ఆవు, ప్రయాణీకుల పావురం), విదేశీ జాతుల దాడి (విక్టోరియా సరస్సులో నైలు పెర్చ్ 200కు పైగా సిక్లిడ్ చేప జాతులను నాశనం చేసింది; వయ్యారిభామ, లాంటానా, గుర్రపుడెక్క) మరియు సహ-విలుప్తి (ఆతిథేయితో పాటు దాని పరాన్నజీవులూ అంతరిస్తాయి). సంరక్షణ: స్వస్థానే — హాట్‌స్పాట్‌లు, జాతీయ ఉద్యానవనాలు, అభయారణ్యాలు, జీవావరణ రిజర్వులు, పవిత్ర వనాలు; పరస్థానే — జంతు ప్రదర్శనశాలలు, వృక్షశాస్త్ర ఉద్యానవనాలు, విత్తన బ్యాంకులు, −196 °C వద్ద శీతల సంరక్షణ.",
  "p.plan":"పరీక్షించే 10 ఏళ్ల ప్రణాళిక","v.D2":"10 ఏళ్ల తర్వాత D ({p}) · సంఖ్యలు","c.after":"ఇప్పుడు D {D} → 10 ఏళ్ల తర్వాత {p} {D2}","tp.cut":"అనుకరణ, రక్షణ లేకుండా భూమిని నరికిన 10 ఏళ్ల తర్వాత: సంఖ్యలు {n} అవుతాయి. ఉన్న జాతులు {R} నుండి {R2} కు, D {D} నుండి {D2} కు తగ్గుతాయి: అరుదైన జాతులు ముందుగా మాయమవుతాయి.","tp.cor":"అనుకరణ, అదే ప్రాజెక్టు 10 ఏళ్ల తర్వాత, కానీ వన్యప్రాణి మార్గం, సంరక్షిత ప్రాంతం ఉంచితే: సంఖ్యలు {n} అవుతాయి. ఉన్న జాతులు: {R} → {R2}; D {D} నుండి {D2} కు మాత్రమే మారుతుంది. 🚜 తో పోల్చి ఏ పరిష్కారం మానవ ముప్పును బాగా తగ్గిస్తుందో నిర్ణయించండి, తర్వాత దాని ఖర్చు, ఎవరిపై ప్రభావం అని ఆలోచించండి.","tp.ask":"పరిష్కారాలను పరీక్షించండి: '10 ఏళ్ల ప్రణాళిక' లో 🚜 (భూమి నరికారు, చర్య లేదు) లేదా 🌳 (మార్గం, సంరక్షిత ప్రాంతం ఉంచారు) ఎంచుకుని 10 ఏళ్ల తర్వాతి సంఖ్యలు, D ను అనుకరించి, ప్రణాళికలను సంఖ్యలతో పోల్చండి.",
  "q5":"ఒక ప్రాంతానికి జాతి-వైశాల్య స్థిరాంకాలు C = {C}, Z = {Z}. {A} km² వైశాల్యంలో ఎన్ని జాతులను ఆశించవచ్చు?",
  "s5a":"log S = log C + Z log A, కాబట్టి S = C × A^Z",
  "a5":"సుమారు {S} జాతులు",
  "q6":"{p1} లో సుమారు {n1} పక్షి జాతులు, {p2} లో సుమారు {n2}. భూమధ్యరేఖకు దగ్గరి ప్రదేశం ఎన్ని రెట్లు సంపన్నం, ఈ నమూనాను ఏమంటారు?",
  "pl.col":"కొలంబియా",
  "pl.ind":"భారత్",
  "pl.ny":"న్యూయార్క్",
  "pl.grl":"గ్రీన్‌లాండ్",
  "s6a":"నిష్పత్తి = {n1} ÷ {n2}",
  "a6":"సుమారు {k} రెట్లు — అక్షాంశ ప్రవణత",
  "q7":"ఇది స్వస్థానే సంరక్షణా, పరస్థానే సంరక్షణా: {x}?",
  "cs.np":"పులుల కోసం జాతీయ ఉద్యానవనం",
  "cs.sg":"ఖాసీ కొండల్లో పవిత్ర వనం",
  "cs.br":"జీవావరణ రిజర్వు",
  "cs.zoo":"అరుదైన జింకలను పెంచే జంతు ప్రదర్శనశాల",
  "cs.sb":"విత్తన బ్యాంకు",
  "cs.bg":"వృక్షశాస్త్ర ఉద్యానవనం",
  "cs.cryo":"−196 °C ద్రవ నైట్రోజన్‌లో గడ్డకట్టించిన శుక్రకణాలు",
  "s7a":"స్వస్థానే = సహజ ఆవాసంలోనే రక్షణ; పరస్థానే = అక్కడి నుండి తీసి వేరే చోట రక్షణ.",
  "s7b":"{x} → {k}",
  "k.in":"స్వస్థానే",
  "k.ex":"పరస్థానే",
  "q8":"ఇది దుష్ట చతుష్టయంలో ఏ కారణం: {x}?",
  "eq.perch":"విక్టోరియా సరస్సులో వదిలిన నైలు పెర్చ్ స్థానిక సిక్లిడ్‌లను తినేస్తుంది",
  "eq.pigeon":"ఒక్కటీ మిగలనంత వరకు ప్రయాణీకుల పావురాలను వేటాడారు",
  "eq.forest":"పొలాల కోసం వర్షారణ్యాన్ని చిన్న ముక్కలుగా నరికారు",
  "eq.para":"దాని ఏకైక ఆతిథేయి చేప అంతరించగానే ఒక పరాన్నజీవి అంతరిస్తుంది",
  "s8a":"నాలుగు కారణాలు: ఆవాస నష్టం, అతి వినియోగం, విదేశీ జాతుల దాడి, సహ-విలుప్తి.",
  "s8b":"{x} → {k}",
  "ca.perch":"విదేశీ జాతుల దాడి",
  "ca.pigeon":"అతి వినియోగం",
  "ca.forest":"ఆవాస నష్టం, విచ్ఛిన్నం",
  "ca.para":"సహ-విలుప్తి",
  "name":"జీవ వైవిధ్యం, సింప్సన్ సూచిక",
  "fsub":"n = ఒక్కో జాతి సంఖ్య, N = మొత్తం జీవుల సంఖ్య, D = 0 (వైవిధ్యం లేదు) నుండి దాదాపు 1 (చాలా వైవిధ్యం)",
  "idea":"ఒక ప్రదేశంలోని జీవుల రకాల వైవిధ్యమే జీవ వైవిధ్యం. యాదృచ్ఛికంగా ఎంచుకున్న రెండు జీవులు వేర్వేరు జాతులవి అయ్యే సంభావ్యతే సింప్సన్ సూచిక D: ఎక్కువ జాతులు, సమాన సంఖ్యలు ఉంటే అది పెరుగుతుంది.",
  "p.a":"జాతి A సంఖ్య","p.b":"జాతి B సంఖ్య","p.c":"జాతి C సంఖ్య","p.d":"జాతి D సంఖ్య",
  "ex.garden":"🌼 బడి తోట సర్వే","ex.reef":"🐠 పగడపు దిబ్బ చేపలు","ex.farm":"🌾 పొలం, అడవి పోలిక","ex.wetland":"🦆 చిత్తడి నేల పక్షులు",
  "garden.s1":"బంతి పూలు","garden.s2":"గులాబీ","garden.s3":"తులసి","garden.s4":"పొద్దుతిరుగుడు",
  "reef.s1":"విదూషక చేప","reef.s2":"చిలుక చేప","reef.s3":"దేవత చేప","reef.s4":"సముద్ర తాబేలు",
  "farm.s1":"గోధుమ","farm.s2":"అడవి గడ్డి","farm.s3":"ఆవాల మొక్క","farm.s4":"అడవి పువ్వు",
  "wetland.s1":"తెల్ల కొంగ","wetland.s2":"బాతు","wetland.s3":"బూడిద కొంగ","wetland.s4":"లకుముకి పిట్ట",
  "v.N":"మొత్తం జీవులు N","v.R":"జాతుల సంఖ్య","v.S":"Σn(n−1)","v.D":"సింప్సన్ సూచిక D","v.P":"రెండూ ఒకే జాతి అయ్యే సంభావ్యత",
  "w.hi":"ఎక్కువ వైవిధ్యం","w.mid":"మధ్యస్థ వైవిధ్యం","w.lo":"తక్కువ వైవిధ్యం",
  "c.ex.garden":"బడి తోట","c.ex.reef":"పగడపు దిబ్బ","c.ex.farm":"గోధుమ పొలం","c.ex.wetland":"చిత్తడి సరస్సు",
  "c.N":"N = {N}, {R} జాతులు","c.same":"ఒకే జాతి","c.diff":"వేర్వేరు జాతులు","c.lo":"0 తక్కువ","c.hi":"1 ఎక్కువ","c.title":"ఒక్కో జాతి సంఖ్య",
  "t1":"{R} జాతులకు చెందిన {N} జీవులు ఉన్నాయి. Σn(n−1) = {S}, N(N−1) = {den}.",
  "t2":"D = 1 − {S} ÷ {den} = {D}. అంటే యాదృచ్ఛికంగా ఎంచుకున్న రెండు జీవులు దాదాపు {pc} % సార్లు వేర్వేరు జాతులవి.",
  "t2z":"రెండు కంటే తక్కువ జీవులు ఉంటే జంటను ఎంచుకోలేం, కాబట్టి D = 0.",
  "t3.garden":"తరగతి విద్యార్థులు బడి తోటలో ప్రతి రకం మొక్కను లెక్కిస్తారు. ఒకే రకం కాకుండా చాలా రకాలు నాటితే ఎక్కువ కీటకాలకు, పక్షులకు ఆహారం, ఆశ్రయం దొరుకుతాయి.",
  "t3.reef":"పగడపు దిబ్బలు సముద్రంలో చాలా చిన్న భాగమే, కానీ దాదాపు నాలుగో వంతు చేప జాతులు అక్కడే ఉంటాయి. వేడెక్కిన నీరు పగడాలను తెల్లబరుస్తుంది, వైవిధ్యం తగ్గుతుంది.",
  "t3.farm":"ఒకే పంట ఉన్న పొలంలో (ఏక పంట) D తక్కువ. 4 రకాల చెట్లు ఒక్కొక్కటి 15 ఉన్న అడవిలో D ≈ 0.76. మిశ్రమ పంటలు, గట్ల పొదలు పొలం వైవిధ్యాన్ని పెంచుతాయి.",
  "t3.wetland":"సరస్సులు, చిత్తడి నేలలు ఎన్నో పక్షి జాతులకు ఆహారం ఇస్తాయి; చలికాలంలో వలస పక్షులు వస్తాయి. ఏటా పక్షులను లెక్కిస్తే చిత్తడి నేల ఆరోగ్యం తెలుస్తుంది.",
  "t4":"అడగండి: D ఎక్కువగా దేనితో పెరుగుతుంది, కొత్త జాతిని చేర్చడమా లేక సంఖ్యలను సమానం చేయడమా? ఒక జాతిని చాలా ఎక్కువ చేసి D తగ్గడం చూడండి.",
  "q1":"బోర్డుపై: {list}. సింప్సన్ వైవిధ్య సూచిక D కనుగొనండి.",
  "s1z":"రెండు కంటే తక్కువ జీవులు: జంటను ఎంచుకోలేం, కాబట్టి D = 0.",
  "a1":"D ≈ {D} ({w})",
  "q2":"బడి తోట సర్వేలో మూడు రకాల సీతాకోకచిలుకలు దొరికాయి, సంఖ్యలు {c}. సింప్సన్ సూచిక D కనుగొనండి.",
  "a2":"D ≈ {D}",
  "q3":"ఒక అడవిలో మూడు చెట్ల జాతుల సంఖ్యలు {f}; ఒక తోటల పెంపకంలో {p}. రెండింటి D కనుగొనండి. ఏది ఎక్కువ వైవిధ్యం గలది?",
  "s3a":"అడవి: D = 1 − {S} ÷ {den} = {D}",
  "s3b":"తోటల పెంపకం: D = 1 − {S} ÷ {den} = {D}",
  "a3":"అడవి (D = {f}) తోటల పెంపకం (D = {p}) కంటే ఎక్కువ వైవిధ్యం గలది",
  "q4":"చెరువులో వల {x} కప్ప పిల్లలను, {y} నీటి పురుగులను పట్టింది. యాదృచ్ఛికంగా రెండు జీవులను తీస్తే, రెండూ ఒకే జాతివి అయ్యే సంభావ్యత ఎంత?",
  "a4":"P ≈ {P}, కాబట్టి D = 1 − P ≈ {D}"
 },
 ta:{
  "sw.cnt.garden":"பள்ளித் தோட்டத்தில் தாவரங்களை எண்ணுகிறோம்: {list}.","sw.cnt.reef":"பவளப்பாறையில் நீச்சல் வீரர்கள் விலங்குகளை எண்ணுகிறார்கள்: {list}.","sw.cnt.farm":"ஒரு வயலில் தாவரங்களை எண்ணுகிறோம்: {list}.","sw.cnt.wetland":"ஓர் ஈரநிலத்தில் பறவைகளை எண்ணுகிறோம்: {list}.","sw.cnt.any":"உயிரினங்களை எண்ணுகிறோம்: {list}.","sw.tot1":"மொத்த உயிரினங்கள்: {N}; சிற்றினங்கள் (வகைகள்): {R}.","sw.tot":"மொத்த உயிரினங்கள்: {N}; சிற்றினங்கள் (வகைகள்): {R}.","sw.idea":"<b>பல்லுயிர் பெருக்கம்</b> என்றால் பல்வேறு வகை உயிரினங்கள் நன்கு கலந்திருப்பது. ஓர் எளிய சோதனை: தற்செயலாக இரண்டைத் தேர்ந்தெடுங்கள். அவை பெரும்பாலும் <b>வெவ்வேறு</b> வகையாக இருந்தால், பல்வகைமை அதிகம்.","sw.few":"இரண்டுக்கும் குறைவான உயிரினங்கள் இருந்தால் ஒரு இணையைக் கூடத் தேர்ந்தெடுக்க முடியாது, எனவே பல்வகைமை மதிப்பெண் 0.","sw.pairs":"ஒரே வகை இணைகள்: ஒவ்வொரு வகைக்கும் எண்ணிக்கை × (எண்ணிக்கை − 1): {terms} = {S}. எல்லா இணைகளும்: {N} × {N1} = {den}.","sw.score":"மதிப்பெண் D = 1 − {S} ÷ {den} = <b>{D}</b> (0 = எல்லாம் ஒரே வகை, 1 = நன்கு கலந்தது). அதாவது தற்செயல் இணைகளில் சுமார் {pc} % வெவ்வேறு வகை: <b>{lev}</b>.","sw.clear":"எந்தப் பாதுகாப்பும் இல்லாமல் 10 ஆண்டுகள் நிலத்தைத் திருத்திய பின் எண்ணிக்கைகள் {cnt} ஆகின்றன: D மதிப்பு {D} இலிருந்து <b>{D2}</b> ஆகிறது.","sw.corr":"10 ஆண்டுகள் நிலத்தைத் திருத்தினாலும், வனவிலங்கு வழித்தடத்தையும் ஒரு பாதுகாக்கப்பட்ட பகுதியையும் விட்டுவைத்தால் எண்ணிக்கைகள் {cnt} ஆகின்றன: D மதிப்பு {D} இலிருந்து <b>{D2}</b> ஆகிறது.","sw.tryF":"முயன்று பாருங்கள்: மூன்று சிறிய எண்ணிக்கைகளையும் உயர்த்தி, மதிப்பெண் \"0 குறைவு\" இலிருந்து \"1 அதிகம்\" நோக்கி நகர்வதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: ஓர் எண்ணிக்கையை 60 வரை உயர்த்தி, மதிப்பெண் \"0 குறைவு\" நோக்கிச் சரிவதைப் பாருங்கள்: ஒரே வகை எல்லா இடத்தையும் பிடித்துக்கொள்கிறது.",
  "gb.x1":"வேறுபாடும் அழிவும்: பல வேறுபட்ட அல்லீல்கள் உள்ள தொகையில் புதிய நோய் அல்லது காலநிலையைத் தாங்கும் சில உயிரிகள் இருக்க வாய்ப்பு அதிகம். சிறிய, உள்இனப்பெருக்கத் தொகைகள் (சிவிங்கிப் புலிகள்) மற்றும் வாழிடம் இழக்கும் சிற்றினங்கள் அந்த வேறுபாட்டை இழந்து அழிவு அபாயத்தை எதிர்கொள்கின்றன.",
  "gb.x2":"ஊடுருவும் சிற்றினங்கள்: உள்ளூர் கொன்றுண்ணிகள் இல்லாத புதிய உயிரி (இந்திய ஏரிகளில் ஆகாயத் தாமரை, அமெரிக்கத் தெற்கில் குட்சு, ஆஸ்திரேலியாவில் கரும்புத் தேரை) விரைவாகப் பரவி உள்ளூர் சிற்றினங்களை வெளியேற்றிப் பல்வகைமையைக் குறைக்கலாம்; மனிதத் தாக்கமும் காலநிலை மாற்றமும் மேலும் குழப்பம் சேர்க்கின்றன.",
  "g1t1":"பல்லுயிர்ப் பெருக்கத்தை ஏன் பாதுகாக்க வேண்டும்? பல சிற்றினங்கள் நமக்கு உணவு, மருந்து, மரம், தூய காற்று, நீர் தருகின்றன; ஒவ்வொரு சிற்றினமும் மற்றவற்றைச் சார்ந்துள்ளது; ஒரு சிற்றினம் அழிந்தால் என்றென்றும் இழக்கப்படும்.","g1t2":"பாதுகாக்கப்பட்ட பகுதிகள் (தேசியப் பூங்காக்கள், வனவிலங்குச் சரணாலயங்கள், உயிர்க்கோளக் காப்பகங்கள்) மற்றும் சட்டங்கள் வாழிடங்களைக் காக்கின்றன. காடுகள் சுருங்கும்போது யானைகளும் சிறுத்தைகளும் வயல்கள், கிராமங்களுக்குள் வருகின்றன: மனித-வனவிலங்கு மோதல். வழித்தடங்கள், முன்னெச்சரிக்கை, வேலிகள், நியாயமான இழப்பீடு இருதரப்புக்கும் உதவுகின்றன.","g1t3":"பல்லுயிர் வெப்பப் பகுதிகள் வேறெங்கும் இல்லாத சிற்றினங்கள் மிக அதிகம் உள்ள, அச்சுறுத்தலில் உள்ள பகுதிகள். இந்தியாவில் நான்கின் பகுதிகள் உள்ளன: இமயமலை, மேற்குத் தொடர்ச்சி மலை-இலங்கை, இந்தோ-பர்மா, சுந்தாலாந்து (நிக்கோபார் தீவுகள்).","g1t4":"குறியீட்டால் திட்டங்களை ஒப்பிடுங்கள்: இரண்டு நிலப் பயன்பாட்டுத் திட்டங்களில் ஒவ்வொன்றும் எத்தனை சிற்றினங்களைக் காக்கும் என்று எண்ணுங்கள். இரு காட்டுப் பகுதிகளை இணைக்கும் வழித்தடத்தை வைத்திருக்கும் திட்டம் அதை அழிப்பதை விட அதிகச் சிற்றினங்களையும் (அதிக சிம்சன் குறியீடு) மகரந்தச் சேர்க்கை, தூய நீர், வெள்ளக் கட்டுப்பாடு போன்ற சேவைகளையும் காக்கும்.",
  "t5":"பல்லுயிர்த்தன்மைக்கு மூன்று நிலைகள்: மரபியல் (இந்தியாவில் 50,000க்கும் மேற்பட்ட நெல் வகைகள், 1,000 மாம்பழ வகைகள்), சிற்றினம் (இந்தப் பகுதியில் {R} சிற்றினங்கள்; கிழக்குத் தொடர்ச்சி மலைகளை விட மேற்குத் தொடர்ச்சி மலைகளில் அதிக இருவாழ்வி சிற்றினங்கள்), சூழலியல் (இந்தியாவின் பாலைவனங்கள், மழைக்காடுகள், சதுப்புநிலக் காடுகள், பவளப்பாறைகள், ஈரநிலங்கள், அல்பைன் புல்வெளிகள்). சுமார் 15 லட்சம் சிற்றினங்கள் விவரிக்கப்பட்டுள்ளன; ராபர்ட் மே மொத்தம் சுமார் 70 லட்சம் என மதிப்பிட்டார். உலக நிலப்பரப்பில் 2.4 % கொண்ட இந்தியாவில் சுமார் 8.1 % சிற்றினங்கள் உள்ளன.",
  "t6":"அமைப்புகள்: நிலநடுக்கோட்டை நோக்கிப் பல்வகைமை அதிகரிக்கிறது (அட்சரேகைச் சரிவு) — கொலம்பியாவில் சுமார் 1,400 பறவைச் சிற்றினங்கள், இந்தியாவில் 1,200க்கும் மேல், நியூயார்க்கில் 105, கிரீன்லாந்தில் 56 — ஏனெனில் வெப்பமண்டலங்களில் பனியுகத் தொந்தரவு குறைவு, பருவங்கள் நிலையானவை, சூரிய ஆற்றல் அதிகம். அலெக்சாண்டர் வான் ஹம்போல்ட் பரப்புடன் சிற்றினங்கள் அதிகரிப்பதைக் கண்டார்: log S = log C + Z log A, பகுதிகளுக்கு Z சுமார் 0.1–0.2, முழுக் கண்டங்களுக்கு 0.6–1.2.",
  "t7":"பல்வகைமை ஏன் முக்கியம்: டேவிட் டில்மனின் திறந்தவெளி நிலப்பகுதிகளில் அதிகச் சிற்றினங்கள் உள்ளவற்றில் மொத்த உயிர்த்திரள் அதிகம், ஆண்டுதோறும் மாற்றம் குறைவு. பால் எர்லிக்கின் 'ரிவெட் பாப்பர்' கருதுகோள்: சிற்றினங்கள் விமானத்தின் (சூழல்மண்டலத்தின்) ரிவெட்டுகள் போன்றவை — சில கழன்றால் பாதிப்பு இல்லாமல் இருக்கலாம், ஆனால் பல அல்லது முக்கியமான ஒன்று கழன்றால் அது விழுந்துவிடும்.",
  "t8":"அழிவின் 'தீய நால்வர்': வாழிட இழப்பும் துண்டாக்கமும் (மிகப் பெரிய காரணம்), மிகை சுரண்டல் (ஸ்டெல்லர் கடல் பசு, பயணப் புறா), அயல் சிற்றின ஊடுருவல் (விக்டோரியா ஏரியில் நைல் பெர்ச் 200க்கும் மேற்பட்ட சிக்லிட் மீன் சிற்றினங்களை அழித்தது; பார்த்தீனியம், உண்ணிச்செடி, ஆகாயத்தாமரை) மற்றும் இணை அழிவு (விருந்தோம்பியுடன் அதன் ஒட்டுண்ணிகளும் அழிகின்றன). பாதுகாப்பு: வாழிடப் பாதுகாப்பு — வெப்பப் பகுதிகள், தேசியப் பூங்காக்கள், சரணாலயங்கள், உயிர்க்கோளக் காப்பகங்கள், புனிதத் தோப்புகள்; வாழிடம் வெளிப் பாதுகாப்பு — விலங்குக் காட்சிசாலைகள், தாவரவியல் பூங்காக்கள், விதை வங்கிகள், −196 °C உறைபதனப் பாதுகாப்பு.",
  "p.plan":"சோதிக்கும் 10 ஆண்டுத் திட்டம்","v.D2":"10 ஆண்டுக்குப் பின் D ({p}) · எண்ணிக்கை","c.after":"இப்போது D {D} → 10 ஆண்டுக்குப் பின் {p} {D2}","tp.cut":"உருவகப்படுத்தல், பாதுகாப்பு இன்றி நிலம் அழிக்கப்பட்டு 10 ஆண்டுகள் கழித்து: எண்ணிக்கைகள் {n} ஆகின்றன. உள்ள இனங்கள் {R} இலிருந்து {R2} ஆகவும், D {D} இலிருந்து {D2} ஆகவும் குறைகின்றன: அரிய இனங்கள் முதலில் மறைகின்றன.","tp.cor":"உருவகப்படுத்தல், அதே திட்டம் 10 ஆண்டுகள் கழித்து, ஆனால் வனவிலங்கு வழித்தடமும் பாதுகாக்கப்பட்ட பகுதியும் வைத்தால்: எண்ணிக்கைகள் {n} ஆகின்றன. உள்ள இனங்கள்: {R} → {R2}; D {D} இலிருந்து {D2} ஆக மட்டுமே மாறுகிறது. 🚜 உடன் ஒப்பிட்டு எந்தத் தீர்வு மனித அச்சுறுத்தலை நன்றாகக் குறைக்கிறது என்று முடிவு செய்து, பின் அதன் செலவையும் யாரைப் பாதிக்கும் என்பதையும் சிந்தியுங்கள்.","tp.ask":"தீர்வுகளைச் சோதியுங்கள்: '10 ஆண்டுத் திட்டம்' இல் 🚜 (நிலம் அழிப்பு, நடவடிக்கை இல்லை) அல்லது 🌳 (வழித்தடம், பாதுகாக்கப்பட்ட பகுதி) தேர்ந்தெடுத்து 10 ஆண்டுக்குப் பின் எண்ணிக்கைகளையும் D ஐயும் உருவகப்படுத்தி, திட்டங்களை எண்களால் ஒப்பிடுங்கள்.",
  "q5":"ஒரு பகுதிக்குச் சிற்றின-பரப்பு மாறிலிகள் C = {C}, Z = {Z}. {A} km² பரப்பில் எத்தனை சிற்றினங்களை எதிர்பார்க்கலாம்?",
  "s5a":"log S = log C + Z log A, எனவே S = C × A^Z",
  "a5":"சுமார் {S} சிற்றினங்கள்",
  "q6":"{p1} இல் சுமார் {n1} பறவைச் சிற்றினங்கள், {p2} இல் சுமார் {n2}. நிலநடுக்கோட்டுக்கு அருகில் உள்ள இடம் எத்தனை மடங்கு வளமானது, இந்த அமைப்பின் பெயர் என்ன?",
  "pl.col":"கொலம்பியா",
  "pl.ind":"இந்தியா",
  "pl.ny":"நியூயார்க்",
  "pl.grl":"கிரீன்லாந்து",
  "s6a":"விகிதம் = {n1} ÷ {n2}",
  "a6":"சுமார் {k} மடங்கு — அட்சரேகைச் சரிவு",
  "q7":"இது வாழிடப் பாதுகாப்பா, வாழிடம் வெளிப் பாதுகாப்பா: {x}?",
  "cs.np":"புலிகளுக்கான தேசியப் பூங்கா",
  "cs.sg":"காசி மலைகளில் ஒரு புனிதத் தோப்பு",
  "cs.br":"ஒரு உயிர்க்கோளக் காப்பகம்",
  "cs.zoo":"அரிய மான்களை இனப்பெருக்கம் செய்யும் விலங்குக் காட்சிசாலை",
  "cs.sb":"ஒரு விதை வங்கி",
  "cs.bg":"ஒரு தாவரவியல் பூங்கா",
  "cs.cryo":"−196 °C திரவ நைட்ரஜனில் உறையவைத்த விந்தணுக்கள்",
  "s7a":"வாழிடப் பாதுகாப்பு = இயற்கை வாழிடத்திலேயே பாதுகாத்தல்; வெளிப் பாதுகாப்பு = அங்கிருந்து எடுத்து வேறிடத்தில் பாதுகாத்தல்.",
  "s7b":"{x} → {k}",
  "k.in":"வாழிடப் பாதுகாப்பு",
  "k.ex":"வாழிடம் வெளிப் பாதுகாப்பு",
  "q8":"இது தீய நால்வரில் எந்தக் காரணம்: {x}?",
  "eq.perch":"விக்டோரியா ஏரியில் விடப்பட்ட நைல் பெர்ச் உள்ளூர் சிக்லிட்களைத் தின்று தீர்க்கிறது",
  "eq.pigeon":"ஒன்றுகூட மிஞ்சாத வரை பயணப் புறாக்கள் வேட்டையாடப்பட்டன",
  "eq.forest":"வயல்களுக்காக மழைக்காடு சிறு துண்டுகளாக வெட்டப்பட்டது",
  "eq.para":"அதன் ஒரே விருந்தோம்பி மீன் அழிந்ததும் ஒரு ஒட்டுண்ணி அழிகிறது",
  "s8a":"நான்கு காரணங்கள்: வாழிட இழப்பு, மிகை சுரண்டல், அயல் சிற்றின ஊடுருவல், இணை அழிவு.",
  "s8b":"{x} → {k}",
  "ca.perch":"அயல் சிற்றின ஊடுருவல்",
  "ca.pigeon":"மிகை சுரண்டல்",
  "ca.forest":"வாழிட இழப்பும் துண்டாக்கமும்",
  "ca.para":"இணை அழிவு",
  "name":"பல்லுயிர் பெருக்கம், சிம்ப்சன் குறியீடு",
  "fsub":"n = ஒவ்வொரு சிற்றினத்தின் எண்ணிக்கை, N = மொத்த உயிரினங்கள், D = 0 (பன்முகத்தன்மை இல்லை) முதல் ஏறக்குறைய 1 (மிகுந்த பன்முகத்தன்மை)",
  "idea":"ஓர் இடத்தில் உள்ள உயிரினங்களின் வகைப்பாடே பல்லுயிர் பெருக்கம். தற்செயலாக எடுத்த இரண்டு உயிரினங்கள் வெவ்வேறு சிற்றினங்களாக இருக்கும் வாய்ப்பே சிம்ப்சன் குறியீடு D: அதிக சிற்றினங்களும் சமமான எண்ணிக்கைகளும் இருந்தால் அது உயரும்.",
  "p.a":"சிற்றினம் A எண்ணிக்கை","p.b":"சிற்றினம் B எண்ணிக்கை","p.c":"சிற்றினம் C எண்ணிக்கை","p.d":"சிற்றினம் D எண்ணிக்கை",
  "ex.garden":"🌼 பள்ளித் தோட்டக் கணக்கெடுப்பு","ex.reef":"🐠 பவளப்பாறை மீன்கள்","ex.farm":"🌾 வயலும் காடும்","ex.wetland":"🦆 ஈரநிலப் பறவைகள்",
  "garden.s1":"சாமந்தி","garden.s2":"ரோஜா","garden.s3":"துளசி","garden.s4":"சூரியகாந்தி",
  "reef.s1":"கோமாளி மீன்","reef.s2":"கிளி மீன்","reef.s3":"தேவதை மீன்","reef.s4":"கடல் ஆமை",
  "farm.s1":"கோதுமை","farm.s2":"காட்டுப் புல்","farm.s3":"கடுகுச் செடி","farm.s4":"காட்டுப் பூ",
  "wetland.s1":"வெள்ளைக் கொக்கு","wetland.s2":"வாத்து","wetland.s3":"சாம்பல் நாரை","wetland.s4":"மீன்கொத்தி",
  "v.N":"மொத்த உயிரினங்கள் N","v.R":"சிற்றினங்களின் எண்ணிக்கை","v.S":"Σn(n−1)","v.D":"சிம்ப்சன் குறியீடு D","v.P":"இரண்டும் ஒரே சிற்றினமாகும் வாய்ப்பு",
  "w.hi":"அதிக பன்முகத்தன்மை","w.mid":"நடுத்தர பன்முகத்தன்மை","w.lo":"குறைந்த பன்முகத்தன்மை",
  "c.ex.garden":"பள்ளித் தோட்டம்","c.ex.reef":"பவளப்பாறை","c.ex.farm":"கோதுமை வயல்","c.ex.wetland":"ஈரநில ஏரி",
  "c.N":"N = {N}, {R} சிற்றினங்கள்","c.same":"ஒரே சிற்றினம்","c.diff":"வெவ்வேறு சிற்றினம்","c.lo":"0 குறைவு","c.hi":"1 அதிகம்","c.title":"ஒவ்வொரு சிற்றினத்தின் எண்ணிக்கை",
  "t1":"{R} சிற்றினங்களைச் சேர்ந்த {N} உயிரினங்கள் உள்ளன. Σn(n−1) = {S}, N(N−1) = {den}.",
  "t2":"D = 1 − {S} ÷ {den} = {D}. அதாவது தற்செயலாக எடுத்த இரண்டு உயிரினங்கள் ஏறக்குறைய {pc} % முறை வெவ்வேறு சிற்றினங்கள்.",
  "t2z":"இரண்டுக்கும் குறைவான உயிரினங்கள் இருந்தால் ஜோடி எடுக்க முடியாது, எனவே D = 0.",
  "t3.garden":"வகுப்பு மாணவர்கள் பள்ளித் தோட்டத்தில் ஒவ்வொரு வகைச் செடியையும் எண்ணுகிறார்கள். ஒரே வகை அல்லாமல் பல வகைகளை நட்டால் அதிகப் பூச்சிகளுக்கும் பறவைகளுக்கும் உணவும் இருப்பிடமும் கிடைக்கும்.",
  "t3.reef":"பவளப்பாறைகள் கடலின் மிகச் சிறிய பகுதியே, ஆனால் ஏறக்குறைய கால் பங்கு மீன் சிற்றினங்கள் அங்கே வாழ்கின்றன. வெப்பமான நீர் பவளங்களை வெளுக்கச் செய்து பன்முகத்தன்மையைக் குறைக்கிறது.",
  "t3.farm":"ஒரே பயிர் உள்ள வயலில் (ஒற்றைப் பயிர்) D குறைவு. 4 வகை மரங்கள் ஒவ்வொன்றும் 15 உள்ள காட்டில் D ≈ 0.76. கலப்புப் பயிர்களும் வரப்புப் புதர்களும் வயலின் பன்முகத்தன்மையை உயர்த்தும்.",
  "t3.wetland":"ஏரிகளும் சதுப்பு நிலங்களும் பல பறவைச் சிற்றினங்களுக்கு உணவளிக்கின்றன; குளிர்காலத்தில் வலசைப் பறவைகள் வருகின்றன. ஆண்டுதோறும் பறவைகளை எண்ணுவது ஈரநிலத்தின் நலத்தைக் காட்டும்.",
  "t4":"கேளுங்கள்: D எதனால் அதிகம் உயரும், புதிய சிற்றினத்தைச் சேர்ப்பதாலா, எண்ணிக்கைகளைச் சமமாக்குவதாலா? ஒரு சிற்றினத்தை மிக அதிகமாக்கி D குறைவதைப் பாருங்கள்.",
  "q1":"பலகையில்: {list}. சிம்ப்சன் பன்முகத்தன்மைக் குறியீடு D காண்க.",
  "s1z":"இரண்டுக்கும் குறைவான உயிரினங்கள்: ஜோடி எடுக்க முடியாது, எனவே D = 0.",
  "a1":"D ≈ {D} ({w})",
  "q2":"பள்ளித் தோட்டக் கணக்கெடுப்பில் மூன்று வகை வண்ணத்துப்பூச்சிகள் கிடைத்தன, எண்ணிக்கைகள் {c}. சிம்ப்சன் குறியீடு D காண்க.",
  "a2":"D ≈ {D}",
  "q3":"ஒரு காட்டில் மூன்று மரச் சிற்றினங்களின் எண்ணிக்கைகள் {f}; ஒரு தோப்பில் {p}. இரண்டின் D காண்க. எது அதிக பன்முகத்தன்மை கொண்டது?",
  "s3a":"காடு: D = 1 − {S} ÷ {den} = {D}",
  "s3b":"தோப்பு: D = 1 − {S} ÷ {den} = {D}",
  "a3":"காடு (D = {f}) தோப்பை (D = {p}) விட அதிக பன்முகத்தன்மை கொண்டது",
  "q4":"குளத்தில் வலை {x} தலைப்பிரட்டைகளையும் {y} நீர் வண்டுகளையும் பிடிக்கிறது. தற்செயலாக இரண்டு உயிரினங்களை எடுத்தால் இரண்டும் ஒரே சிற்றினமாக இருக்கும் வாய்ப்பு என்ன?",
  "a4":"P ≈ {P}, எனவே D = 1 − P ≈ {D}"
 },
 kn:{
  "sw.cnt.garden":"ಶಾಲಾ ತೋಟದಲ್ಲಿ ನಾವು ಸಸ್ಯಗಳನ್ನು ಎಣಿಸುತ್ತೇವೆ: {list}.","sw.cnt.reef":"ಹವಳದ ದಿಬ್ಬದಲ್ಲಿ ಮುಳುಗುಗಾರರು ಪ್ರಾಣಿಗಳನ್ನು ಎಣಿಸುತ್ತಾರೆ: {list}.","sw.cnt.farm":"ಒಂದು ಹೊಲದಲ್ಲಿ ನಾವು ಸಸ್ಯಗಳನ್ನು ಎಣಿಸುತ್ತೇವೆ: {list}.","sw.cnt.wetland":"ಒಂದು ಜೌಗು ಪ್ರದೇಶದಲ್ಲಿ ನಾವು ಹಕ್ಕಿಗಳನ್ನು ಎಣಿಸುತ್ತೇವೆ: {list}.","sw.cnt.any":"ನಾವು ಜೀವಿಗಳನ್ನು ಎಣಿಸುತ್ತೇವೆ: {list}.","sw.tot1":"ಒಟ್ಟು ಜೀವಿಗಳು: {N}; ಪ್ರಭೇದಗಳು (ಬಗೆಗಳು): {R}.","sw.tot":"ಒಟ್ಟು ಜೀವಿಗಳು: {N}; ಪ್ರಭೇದಗಳು (ಬಗೆಗಳು): {R}.","sw.idea":"<b>ಜೀವ ವೈವಿಧ್ಯ</b> ಎಂದರೆ ಅನೇಕ ಬಗೆಯ ಜೀವಿಗಳು ಚೆನ್ನಾಗಿ ಬೆರೆತಿರುವುದು. ಒಂದು ಸುಲಭ ಪರೀಕ್ಷೆ: ಯಾದೃಚ್ಛಿಕವಾಗಿ ಎರಡನ್ನು ಆರಿಸಿ. ಅವು ಹೆಚ್ಚಾಗಿ <b>ಬೇರೆ ಬೇರೆ</b> ಬಗೆಯವಾದರೆ ವೈವಿಧ್ಯ ಹೆಚ್ಚು.","sw.few":"ಎರಡಕ್ಕಿಂತ ಕಡಿಮೆ ಜೀವಿಗಳಿದ್ದರೆ ಜೋಡಿಯನ್ನೇ ಆರಿಸಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ವೈವಿಧ್ಯದ ಅಂಕ 0.","sw.pairs":"ಒಂದೇ ಬಗೆಯ ಜೋಡಿಗಳು: ಪ್ರತಿ ಬಗೆಗೆ ಸಂಖ್ಯೆ × (ಸಂಖ್ಯೆ − 1): {terms} = {S}. ಎಲ್ಲ ಜೋಡಿಗಳು: {N} × {N1} = {den}.","sw.score":"ಅಂಕ D = 1 − {S} ÷ {den} = <b>{D}</b> (0 = ಎಲ್ಲವೂ ಒಂದೇ ಬಗೆ, 1 = ಚೆನ್ನಾಗಿ ಬೆರೆತಿದೆ). ಅಂದರೆ ಯಾದೃಚ್ಛಿಕ ಜೋಡಿಗಳಲ್ಲಿ ಸುಮಾರು {pc} % ಬೇರೆ ಬಗೆಯವು: <b>{lev}</b>.","sw.clear":"ಯಾವುದೇ ರಕ್ಷಣೆಯಿಲ್ಲದೆ 10 ವರ್ಷ ಭೂಮಿಯನ್ನು ತೆರವುಗೊಳಿಸಿದ ನಂತರ ಸಂಖ್ಯೆಗಳು {cnt} ಆಗುತ್ತವೆ: D ಮೌಲ್ಯ {D} ಇಂದ <b>{D2}</b> ಆಗುತ್ತದೆ.","sw.corr":"10 ವರ್ಷ ಭೂಮಿ ತೆರವುಗೊಳಿಸಿದರೂ, ವನ್ಯಜೀವಿ ಕಾರಿಡಾರ್ ಮತ್ತು ಒಂದು ಸಂರಕ್ಷಿತ ತುಂಡನ್ನು ಉಳಿಸಿದರೆ ಸಂಖ್ಯೆಗಳು {cnt} ಆಗುತ್ತವೆ: D ಮೌಲ್ಯ {D} ಇಂದ <b>{D2}</b> ಆಗುತ್ತದೆ.","sw.tryF":"ಪ್ರಯತ್ನಿಸಿ: ಮೂರು ಸಣ್ಣ ಸಂಖ್ಯೆಗಳನ್ನು ಹೆಚ್ಚಿಸಿ, ಅಂಕ \"0 ಕಡಿಮೆ\" ಇಂದ \"1 ಹೆಚ್ಚು\" ಕಡೆಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಸಂಖ್ಯೆಯನ್ನು 60 ವರೆಗೆ ಹೆಚ್ಚಿಸಿ, ಅಂಕ \"0 ಕಡಿಮೆ\" ಕಡೆಗೆ ಜಾರುವುದನ್ನು ನೋಡಿ: ಒಂದೇ ಬಗೆ ಎಲ್ಲೆಡೆ ಆವರಿಸುತ್ತದೆ.",
  "gb.x1":"ವ್ಯತ್ಯಾಸ ಮತ್ತು ಅಳಿವು: ಅನೇಕ ಬೇರೆ ಆಲೀಲ್‌ಗಳಿರುವ ಸಮುದಾಯದಲ್ಲಿ ಹೊಸ ರೋಗ ಅಥವಾ ಹವಾಮಾನ ತಾಳುವ ಕೆಲವು ಜೀವಿಗಳಿರುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು. ಸಣ್ಣ, ಒಳಸಂತಾನದ ಸಮುದಾಯಗಳು (ಚೀತಾಗಳು) ಮತ್ತು ಆವಾಸ ಕಳೆದುಕೊಳ್ಳುತ್ತಿರುವ ಪ್ರಭೇದಗಳು ಆ ವ್ಯತ್ಯಾಸ ಕಳೆದುಕೊಂಡು ಅಳಿವಿನ ಅಪಾಯ ಎದುರಿಸುತ್ತವೆ.",
  "gb.x2":"ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದಗಳು: ಸ್ಥಳೀಯ ಪರಭಕ್ಷಕಗಳಿಲ್ಲದ ಹೊಸ ಜೀವಿ (ಭಾರತದ ಕೆರೆಗಳಲ್ಲಿ ಅಂತರಗಂಗೆ, ಅಮೆರಿಕದ ದಕ್ಷಿಣದಲ್ಲಿ ಕುಡ್ಜು, ಆಸ್ಟ್ರೇಲಿಯಾದಲ್ಲಿ ಕಬ್ಬಿನ ನೆಲಗಪ್ಪೆ) ವೇಗವಾಗಿ ಹರಡಿ ಸ್ಥಳೀಯ ಪ್ರಭೇದಗಳನ್ನು ಹೊರದಬ್ಬಿ ವೈವಿಧ್ಯ ಇಳಿಸಬಹುದು; ಮಾನವ ಪ್ರಭಾವ ಮತ್ತು ಹವಾಮಾನ ಬದಲಾವಣೆ ಇನ್ನಷ್ಟು ಅಡಚಣೆ ತರುತ್ತವೆ.",
  "g1t1":"ಜೀವವೈವಿಧ್ಯ ಏಕೆ ಸಂರಕ್ಷಿಸಬೇಕು? ಅನೇಕ ಪ್ರಭೇದಗಳು ನಮಗೆ ಆಹಾರ, ಔಷಧಿ, ಮರ, ಶುದ್ಧ ಗಾಳಿ ಮತ್ತು ನೀರು ಕೊಡುತ್ತವೆ; ಪ್ರತಿ ಪ್ರಭೇದ ಇತರರನ್ನು ಅವಲಂಬಿಸಿದೆ; ಒಂದು ಪ್ರಭೇದ ಅಳಿದರೆ ಶಾಶ್ವತವಾಗಿ ಕಳೆದುಹೋಗುತ್ತದೆ.","g1t2":"ಸಂರಕ್ಷಿತ ಪ್ರದೇಶಗಳು (ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನ, ವನ್ಯಜೀವಿ ಅಭಯಾರಣ್ಯ, ಜೀವಗೋಳ ಮೀಸಲು) ಮತ್ತು ಕಾನೂನುಗಳು ಆವಾಸಗಳನ್ನು ರಕ್ಷಿಸುತ್ತವೆ. ಕಾಡು ಕುಗ್ಗಿದಾಗ ಆನೆ, ಚಿರತೆಗಳು ಹೊಲ, ಹಳ್ಳಿಗಳಿಗೆ ಬರುತ್ತವೆ: ಮಾನವ-ವನ್ಯಜೀವಿ ಸಂಘರ್ಷ. ಕಾರಿಡಾರ್, ಮುನ್ನೆಚ್ಚರಿಕೆ, ಬೇಲಿ, ನ್ಯಾಯಯುತ ಪರಿಹಾರ ಎರಡೂ ಕಡೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.","g1t3":"ಜೀವವೈವಿಧ್ಯ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು ಬೇರೆಲ್ಲೂ ಇಲ್ಲದ ಪ್ರಭೇದಗಳು ಹೆಚ್ಚಿರುವ, ಅಪಾಯದಲ್ಲಿರುವ ಪ್ರದೇಶಗಳು. ಭಾರತದಲ್ಲಿ ನಾಲ್ಕರ ಭಾಗಗಳಿವೆ: ಹಿಮಾಲಯ, ಪಶ್ಚಿಮ ಘಟ್ಟ-ಶ್ರೀಲಂಕಾ, ಇಂಡೋ-ಬರ್ಮಾ, ಸುಂದಾಲ್ಯಾಂಡ್ (ನಿಕೋಬಾರ್ ದ್ವೀಪಗಳು).","g1t4":"ಸೂಚ್ಯಂಕದಿಂದ ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಿ: ಎರಡು ಭೂಬಳಕೆ ಯೋಜನೆಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಎಷ್ಟು ಪ್ರಭೇದಗಳನ್ನು ಉಳಿಸುತ್ತದೆ ಎಣಿಸಿ. ಎರಡು ಅರಣ್ಯ ತುಂಡುಗಳನ್ನು ಜೋಡಿಸುವ ಕಾರಿಡಾರ್ ಉಳಿಸುವ ಯೋಜನೆ ಅದನ್ನು ಕಡಿಯುವದಕ್ಕಿಂತ ಹೆಚ್ಚು ಪ್ರಭೇದಗಳನ್ನು (ಹೆಚ್ಚು ಸಿಂಪ್ಸನ್ ಸೂಚ್ಯಂಕ) ಮತ್ತು ಪರಾಗಸ್ಪರ್ಶ, ಶುದ್ಧ ನೀರು, ಪ್ರವಾಹ ನಿಯಂತ್ರಣದಂತಹ ಸೇವೆಗಳನ್ನು ಉಳಿಸುತ್ತದೆ.",
  "t5":"ಜೀವವೈವಿಧ್ಯಕ್ಕೆ ಮೂರು ಹಂತಗಳು: ಆನುವಂಶಿಕ (ಭಾರತದಲ್ಲಿ 50,000ಕ್ಕೂ ಹೆಚ್ಚು ಭತ್ತದ ತಳಿಗಳು, 1,000 ಮಾವಿನ ತಳಿಗಳು), ಪ್ರಭೇದ (ಈ ಪ್ರದೇಶದಲ್ಲಿ {R} ಪ್ರಭೇದಗಳು; ಪೂರ್ವ ಘಟ್ಟಗಳಿಗಿಂತ ಪಶ್ಚಿಮ ಘಟ್ಟಗಳಲ್ಲಿ ಹೆಚ್ಚು ಉಭಯವಾಸಿ ಪ್ರಭೇದಗಳು), ಪರಿಸರೀಯ (ಭಾರತದ ಮರುಭೂಮಿಗಳು, ಮಳೆಕಾಡುಗಳು, ಕಾಂಡ್ಲಾ ಕಾಡುಗಳು, ಹವಳದ ದಿಬ್ಬಗಳು, ಜೌಗು ಪ್ರದೇಶಗಳು, ಆಲ್ಪೈನ್ ಹುಲ್ಲುಗಾವಲುಗಳು). ಸುಮಾರು 15 ಲಕ್ಷ ಪ್ರಭೇದಗಳು ವಿವರಿಸಲ್ಪಟ್ಟಿವೆ; ರಾಬರ್ಟ್ ಮೇ ಒಟ್ಟು ಸುಮಾರು 70 ಲಕ್ಷ ಎಂದು ಅಂದಾಜಿಸಿದರು. ವಿಶ್ವದ ಭೂಮಿಯ 2.4 % ಇರುವ ಭಾರತದಲ್ಲಿ ಸುಮಾರು 8.1 % ಪ್ರಭೇದಗಳಿವೆ.",
  "t6":"ಮಾದರಿಗಳು: ಸಮಭಾಜಕದ ಕಡೆ ವೈವಿಧ್ಯ ಹೆಚ್ಚುತ್ತದೆ (ಅಕ್ಷಾಂಶ ಇಳಿಜಾರು) — ಕೊಲಂಬಿಯಾದಲ್ಲಿ ಸುಮಾರು 1,400 ಪಕ್ಷಿ ಪ್ರಭೇದಗಳು, ಭಾರತದಲ್ಲಿ 1,200ಕ್ಕೂ ಹೆಚ್ಚು, ನ್ಯೂಯಾರ್ಕ್‌ನಲ್ಲಿ 105, ಗ್ರೀನ್‌ಲ್ಯಾಂಡ್‌ನಲ್ಲಿ 56 — ಏಕೆಂದರೆ ಉಷ್ಣವಲಯಗಳಲ್ಲಿ ಹಿಮಯುಗದ ತೊಂದರೆ ಕಡಿಮೆ, ಋತುಗಳು ಸ್ಥಿರ, ಸೌರಶಕ್ತಿ ಹೆಚ್ಚು. ಅಲೆಕ್ಸಾಂಡರ್ ವಾನ್ ಹಂಬೋಲ್ಟ್ ವಿಸ್ತೀರ್ಣದೊಂದಿಗೆ ಪ್ರಭೇದಗಳು ಹೆಚ್ಚುತ್ತವೆ ಎಂದು ಕಂಡ: log S = log C + Z log A, ಪ್ರದೇಶಗಳಿಗೆ Z ಸುಮಾರು 0.1–0.2, ಇಡೀ ಖಂಡಗಳಿಗೆ 0.6–1.2.",
  "t7":"ವೈವಿಧ್ಯ ಏಕೆ ಮುಖ್ಯ: ಡೇವಿಡ್ ಟಿಲ್ಮನ್‌ನ ಹೊರಾಂಗಣ ಕಥಾವಳಿಗಳಲ್ಲಿ ಹೆಚ್ಚು ಪ್ರಭೇದಗಳಿದ್ದವುಗಳಲ್ಲಿ ಒಟ್ಟು ಜೀವರಾಶಿ ಹೆಚ್ಚು, ವರ್ಷದಿಂದ ವರ್ಷಕ್ಕೆ ಏರಿಳಿತ ಕಡಿಮೆ. ಪಾಲ್ ಎರ್ಲಿಕ್‌ನ 'ರಿವೆಟ್ ಪಾಪರ್' ಊಹೆ: ಪ್ರಭೇದಗಳು ವಿಮಾನದ (ಪರಿಸರ ವ್ಯವಸ್ಥೆಯ) ರಿವೆಟ್‌ಗಳಂತೆ — ಕೆಲವು ಕಳಚಿದರೆ ತೊಂದರೆ ಆಗದಿರಬಹುದು, ಆದರೆ ಹಲವು ಅಥವಾ ಮುಖ್ಯವಾದದ್ದು ಕಳಚಿದರೆ ಅದು ಉರುಳುತ್ತದೆ.",
  "t8":"ಅಳಿವಿನ 'ದುಷ್ಟ ಚತುಷ್ಟಯ': ಆವಾಸ ನಾಶ ಮತ್ತು ತುಂಡಾಗುವಿಕೆ (ಅತಿ ದೊಡ್ಡ ಕಾರಣ), ಅತಿಶೋಷಣೆ (ಸ್ಟೆಲ್ಲರ್ ಸಮುದ್ರ ಹಸು, ಪ್ರಯಾಣಿಕ ಪಾರಿವಾಳ), ಅನ್ಯ ಪ್ರಭೇದಗಳ ಆಕ್ರಮಣ (ವಿಕ್ಟೋರಿಯಾ ಸರೋವರದಲ್ಲಿ ನೈಲ್ ಪರ್ಚ್ 200ಕ್ಕೂ ಹೆಚ್ಚು ಸಿಕ್ಲಿಡ್ ಮೀನು ಪ್ರಭೇದಗಳನ್ನು ಅಳಿಸಿತು; ಪಾರ್ಥೇನಿಯಂ, ಲಂಟಾನಾ, ಅಂತರಗಂಗೆ) ಮತ್ತು ಸಹ-ಅಳಿವು (ಆತಿಥೇಯನೊಂದಿಗೆ ಅದರ ಪರಾವಲಂಬಿಗಳೂ ಅಳಿಯುತ್ತವೆ). ಸಂರಕ್ಷಣೆ: ಸ್ವಸ್ಥಾನ — ಜೀವವೈವಿಧ್ಯ ತಾಣಗಳು, ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನಗಳು, ಅಭಯಾರಣ್ಯಗಳು, ಜೀವಗೋಳ ಮೀಸಲುಗಳು, ದೇವರ ಕಾಡುಗಳು; ಪರಸ್ಥಾನ — ಮೃಗಾಲಯಗಳು, ಸಸ್ಯೋದ್ಯಾನಗಳು, ಬೀಜ ಬ್ಯಾಂಕುಗಳು, −196 °C ಶೀತ ಸಂರಕ್ಷಣೆ.",
  "p.plan":"ಪರೀಕ್ಷಿಸುವ 10 ವರ್ಷದ ಯೋಜನೆ","v.D2":"10 ವರ್ಷದ ನಂತರ D ({p}) · ಸಂಖ್ಯೆಗಳು","c.after":"ಈಗ D {D} → 10 ವರ್ಷದ ನಂತರ {p} {D2}","tp.cut":"ಅನುಕರಣೆ, ರಕ್ಷಣೆ ಇಲ್ಲದೆ ಭೂಮಿ ಕಡಿದ 10 ವರ್ಷಗಳ ನಂತರ: ಸಂಖ್ಯೆಗಳು {n} ಆಗುತ್ತವೆ. ಇರುವ ಪ್ರಭೇದಗಳು {R} ರಿಂದ {R2} ಕ್ಕೆ, D {D} ರಿಂದ {D2} ಕ್ಕೆ ಇಳಿಯುತ್ತವೆ: ಅಪರೂಪದ ಪ್ರಭೇದಗಳು ಮೊದಲು ಮಾಯವಾಗುತ್ತವೆ.","tp.cor":"ಅನುಕರಣೆ, ಅದೇ ಯೋಜನೆಯ 10 ವರ್ಷಗಳ ನಂತರ, ಆದರೆ ವನ್ಯಜೀವಿ ಹಾದಿ ಮತ್ತು ಸಂರಕ್ಷಿತ ಪ್ರದೇಶ ಉಳಿಸಿದರೆ: ಸಂಖ್ಯೆಗಳು {n} ಆಗುತ್ತವೆ. ಇರುವ ಪ್ರಭೇದಗಳು: {R} → {R2}; D ಕೇವಲ {D} ರಿಂದ {D2} ಆಗುತ್ತದೆ. 🚜 ಜೊತೆ ಹೋಲಿಸಿ ಯಾವ ಪರಿಹಾರ ಮಾನವ ಬೆದರಿಕೆಯನ್ನು ಚೆನ್ನಾಗಿ ತಗ್ಗಿಸುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸಿ, ನಂತರ ಅದರ ವೆಚ್ಚ ಮತ್ತು ಯಾರ ಮೇಲೆ ಪರಿಣಾಮ ಎಂದು ಯೋಚಿಸಿ.","tp.ask":"ಪರಿಹಾರಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ: '10 ವರ್ಷದ ಯೋಜನೆ' ಯಲ್ಲಿ 🚜 (ಭೂಮಿ ಕಡಿದು, ಕ್ರಮವಿಲ್ಲ) ಅಥವಾ 🌳 (ಹಾದಿ ಮತ್ತು ಸಂರಕ್ಷಿತ ಪ್ರದೇಶ ಉಳಿಸಿ) ಆರಿಸಿ 10 ವರ್ಷದ ನಂತರದ ಸಂಖ್ಯೆಗಳು ಮತ್ತು D ಅನ್ನು ಅನುಕರಿಸಿ, ಯೋಜನೆಗಳನ್ನು ಸಂಖ್ಯೆಗಳಿಂದ ಹೋಲಿಸಿ.",
  "q5":"ಒಂದು ಪ್ರದೇಶಕ್ಕೆ ಪ್ರಭೇದ-ವಿಸ್ತೀರ್ಣ ಸ್ಥಿರಾಂಕಗಳು C = {C}, Z = {Z}. {A} km² ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಎಷ್ಟು ಪ್ರಭೇದಗಳನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು?",
  "s5a":"log S = log C + Z log A, ಆದ್ದರಿಂದ S = C × A^Z",
  "a5":"ಸುಮಾರು {S} ಪ್ರಭೇದಗಳು",
  "q6":"{p1} ದಲ್ಲಿ ಸುಮಾರು {n1} ಪಕ್ಷಿ ಪ್ರಭೇದಗಳು, {p2} ದಲ್ಲಿ ಸುಮಾರು {n2}. ಸಮಭಾಜಕಕ್ಕೆ ಹತ್ತಿರದ ಸ್ಥಳ ಎಷ್ಟು ಪಟ್ಟು ಸಮೃದ್ಧ, ಈ ಮಾದರಿಯ ಹೆಸರೇನು?",
  "pl.col":"ಕೊಲಂಬಿಯಾ",
  "pl.ind":"ಭಾರತ",
  "pl.ny":"ನ್ಯೂಯಾರ್ಕ್",
  "pl.grl":"ಗ್ರೀನ್‌ಲ್ಯಾಂಡ್",
  "s6a":"ಅನುಪಾತ = {n1} ÷ {n2}",
  "a6":"ಸುಮಾರು {k} ಪಟ್ಟು — ಅಕ್ಷಾಂಶ ಇಳಿಜಾರು",
  "q7":"ಇದು ಸ್ವಸ್ಥಾನ ಸಂರಕ್ಷಣೆಯೋ ಪರಸ್ಥಾನ ಸಂರಕ್ಷಣೆಯೋ: {x}?",
  "cs.np":"ಹುಲಿಗಳಿಗಾಗಿ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನ",
  "cs.sg":"ಖಾಸಿ ಬೆಟ್ಟಗಳಲ್ಲಿನ ದೇವರ ಕಾಡು",
  "cs.br":"ಜೀವಗೋಳ ಮೀಸಲು",
  "cs.zoo":"ಅಪರೂಪದ ಜಿಂಕೆಗಳನ್ನು ತಳಿ ಮಾಡುವ ಮೃಗಾಲಯ",
  "cs.sb":"ಬೀಜ ಬ್ಯಾಂಕ್",
  "cs.bg":"ಸಸ್ಯೋದ್ಯಾನ",
  "cs.cryo":"−196 °C ದ್ರವ ಸಾರಜನಕದಲ್ಲಿ ಹೆಪ್ಪುಗಟ್ಟಿಸಿದ ವೀರ್ಯಾಣುಗಳು",
  "s7a":"ಸ್ವಸ್ಥಾನ = ತನ್ನ ಸಹಜ ಆವಾಸದಲ್ಲೇ ರಕ್ಷಣೆ; ಪರಸ್ಥಾನ = ಅಲ್ಲಿಂದ ತೆಗೆದು ಬೇರೆಡೆ ರಕ್ಷಣೆ.",
  "s7b":"{x} → {k}",
  "k.in":"ಸ್ವಸ್ಥಾನ",
  "k.ex":"ಪರಸ್ಥಾನ",
  "q8":"ಇದು ದುಷ್ಟ ಚತುಷ್ಟಯದ ಯಾವ ಕಾರಣ: {x}?",
  "eq.perch":"ವಿಕ್ಟೋರಿಯಾ ಸರೋವರಕ್ಕೆ ಬಿಟ್ಟ ನೈಲ್ ಪರ್ಚ್ ಸ್ಥಳೀಯ ಸಿಕ್ಲಿಡ್‌ಗಳನ್ನು ತಿಂದು ಮುಗಿಸುತ್ತದೆ",
  "eq.pigeon":"ಒಂದೂ ಉಳಿಯದಂತೆ ಪ್ರಯಾಣಿಕ ಪಾರಿವಾಳಗಳ ಬೇಟೆ",
  "eq.forest":"ಹೊಲಗಳಿಗಾಗಿ ಮಳೆಕಾಡನ್ನು ಸಣ್ಣ ತುಂಡುಗಳಾಗಿ ಕಡಿಯಲಾಯಿತು",
  "eq.para":"ತನ್ನ ಏಕೈಕ ಆತಿಥೇಯ ಮೀನು ಅಳಿದಾಗ ಒಂದು ಪರಾವಲಂಬಿ ಅಳಿಯುತ್ತದೆ",
  "s8a":"ನಾಲ್ಕು ಕಾರಣಗಳು: ಆವಾಸ ನಾಶ, ಅತಿಶೋಷಣೆ, ಅನ್ಯ ಪ್ರಭೇದ ಆಕ್ರಮಣ, ಸಹ-ಅಳಿವು.",
  "s8b":"{x} → {k}",
  "ca.perch":"ಅನ್ಯ ಪ್ರಭೇದಗಳ ಆಕ್ರಮಣ",
  "ca.pigeon":"ಅತಿಶೋಷಣೆ",
  "ca.forest":"ಆವಾಸ ನಾಶ ಮತ್ತು ತುಂಡಾಗುವಿಕೆ",
  "ca.para":"ಸಹ-ಅಳಿವು",
  "name":"ಜೀವ ವೈವಿಧ್ಯ ಮತ್ತು ಸಿಂಪ್ಸನ್ ಸೂಚ್ಯಂಕ",
  "fsub":"n = ಪ್ರತಿ ಪ್ರಭೇದದ ಸಂಖ್ಯೆ, N = ಒಟ್ಟು ಜೀವಿಗಳು, D = 0 (ವೈವಿಧ್ಯವಿಲ್ಲ) ಇಂದ ಸುಮಾರು 1 (ಬಹಳ ವೈವಿಧ್ಯ)",
  "idea":"ಒಂದು ಸ್ಥಳದ ಜೀವಿಗಳ ವಿಧಗಳ ವೈವಿಧ್ಯವೇ ಜೀವ ವೈವಿಧ್ಯ. ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಿದ ಎರಡು ಜೀವಿಗಳು ಬೇರೆ ಬೇರೆ ಪ್ರಭೇದಗಳದ್ದಾಗುವ ಸಂಭವನೀಯತೆಯೇ ಸಿಂಪ್ಸನ್ ಸೂಚ್ಯಂಕ D: ಹೆಚ್ಚು ಪ್ರಭೇದಗಳು ಮತ್ತು ಸಮಾನ ಸಂಖ್ಯೆಗಳಿದ್ದರೆ ಅದು ಹೆಚ್ಚುತ್ತದೆ.",
  "p.a":"ಪ್ರಭೇದ A ಸಂಖ್ಯೆ","p.b":"ಪ್ರಭೇದ B ಸಂಖ್ಯೆ","p.c":"ಪ್ರಭೇದ C ಸಂಖ್ಯೆ","p.d":"ಪ್ರಭೇದ D ಸಂಖ್ಯೆ",
  "ex.garden":"🌼 ಶಾಲಾ ತೋಟದ ಸಮೀಕ್ಷೆ","ex.reef":"🐠 ಹವಳದ ದಿಬ್ಬದ ಮೀನುಗಳು","ex.farm":"🌾 ಹೊಲ ಮತ್ತು ಕಾಡು","ex.wetland":"🦆 ಜೌಗು ಪ್ರದೇಶದ ಹಕ್ಕಿಗಳು",
  "garden.s1":"ಚೆಂಡು ಹೂ","garden.s2":"ಗುಲಾಬಿ","garden.s3":"ತುಳಸಿ","garden.s4":"ಸೂರ್ಯಕಾಂತಿ",
  "reef.s1":"ಕೋಡಂಗಿ ಮೀನು","reef.s2":"ಗಿಣಿ ಮೀನು","reef.s3":"ದೇವತೆ ಮೀನು","reef.s4":"ಕಡಲಾಮೆ",
  "farm.s1":"ಗೋಧಿ","farm.s2":"ಕಾಡು ಹುಲ್ಲು","farm.s3":"ಸಾಸಿವೆ ಗಿಡ","farm.s4":"ಕಾಡು ಹೂ",
  "wetland.s1":"ಬೆಳ್ಳಕ್ಕಿ","wetland.s2":"ಬಾತುಕೋಳಿ","wetland.s3":"ಬೂದು ಬಕ","wetland.s4":"ಮಿಂಚುಳ್ಳಿ",
  "v.N":"ಒಟ್ಟು ಜೀವಿಗಳು N","v.R":"ಪ್ರಭೇದಗಳ ಸಂಖ್ಯೆ","v.S":"Σn(n−1)","v.D":"ಸಿಂಪ್ಸನ್ ಸೂಚ್ಯಂಕ D","v.P":"ಎರಡೂ ಒಂದೇ ಪ್ರಭೇದವಾಗುವ ಸಂಭವನೀಯತೆ",
  "w.hi":"ಹೆಚ್ಚು ವೈವಿಧ್ಯ","w.mid":"ಮಧ್ಯಮ ವೈವಿಧ್ಯ","w.lo":"ಕಡಿಮೆ ವೈವಿಧ್ಯ",
  "c.ex.garden":"ಶಾಲಾ ತೋಟ","c.ex.reef":"ಹವಳದ ದಿಬ್ಬ","c.ex.farm":"ಗೋಧಿ ಹೊಲ","c.ex.wetland":"ಜೌಗು ಕೆರೆ",
  "c.N":"N = {N}, {R} ಪ್ರಭೇದಗಳು","c.same":"ಒಂದೇ ಪ್ರಭೇದ","c.diff":"ಬೇರೆ ಪ್ರಭೇದ","c.lo":"0 ಕಡಿಮೆ","c.hi":"1 ಹೆಚ್ಚು","c.title":"ಪ್ರತಿ ಪ್ರಭೇದದ ಸಂಖ್ಯೆ",
  "t1":"{R} ಪ್ರಭೇದಗಳ {N} ಜೀವಿಗಳಿವೆ. Σn(n−1) = {S} ಮತ್ತು N(N−1) = {den}.",
  "t2":"D = 1 − {S} ÷ {den} = {D}. ಅಂದರೆ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಿದ ಎರಡು ಜೀವಿಗಳು ಸುಮಾರು {pc} % ಬಾರಿ ಬೇರೆ ಪ್ರಭೇದಗಳದ್ದು.",
  "t2z":"ಎರಡಕ್ಕಿಂತ ಕಡಿಮೆ ಜೀವಿಗಳಿದ್ದರೆ ಜೋಡಿ ಆರಿಸಲಾಗದು, ಆದ್ದರಿಂದ D = 0.",
  "t3.garden":"ತರಗತಿಯು ಶಾಲಾ ತೋಟದಲ್ಲಿ ಪ್ರತಿ ಬಗೆಯ ಗಿಡವನ್ನು ಎಣಿಸುತ್ತದೆ. ಒಂದೇ ಬಗೆ ಅಲ್ಲ, ಹಲವು ಬಗೆ ನೆಟ್ಟರೆ ಹೆಚ್ಚು ಕೀಟಗಳಿಗೆ ಮತ್ತು ಹಕ್ಕಿಗಳಿಗೆ ಆಹಾರ ಮತ್ತು ಆಶ್ರಯ ಸಿಗುತ್ತದೆ.",
  "t3.reef":"ಹವಳದ ದಿಬ್ಬಗಳು ಸಮುದ್ರದ ಬಹಳ ಸಣ್ಣ ಭಾಗ, ಆದರೆ ಸುಮಾರು ಕಾಲು ಭಾಗ ಮೀನು ಪ್ರಭೇದಗಳು ಅಲ್ಲಿ ವಾಸಿಸುತ್ತವೆ. ಬಿಸಿಯಾದ ನೀರು ಹವಳಗಳನ್ನು ಬಿಳಿಚಿಸಿ ವೈವಿಧ್ಯ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.",
  "t3.farm":"ಒಂದೇ ಬೆಳೆಯ ಹೊಲದಲ್ಲಿ (ಏಕ ಬೆಳೆ) D ಕಡಿಮೆ. 4 ಬಗೆಯ ಮರಗಳು ತಲಾ 15 ಇರುವ ಕಾಡಿನಲ್ಲಿ D ≈ 0.76. ಮಿಶ್ರ ಬೆಳೆಗಳು ಮತ್ತು ಬದುವಿನ ಪೊದೆಗಳು ಹೊಲದ ವೈವಿಧ್ಯ ಹೆಚ್ಚಿಸುತ್ತವೆ.",
  "t3.wetland":"ಕೆರೆಗಳು ಮತ್ತು ಜೌಗು ಪ್ರದೇಶಗಳು ಹಲವು ಹಕ್ಕಿ ಪ್ರಭೇದಗಳಿಗೆ ಆಹಾರ ನೀಡುತ್ತವೆ; ಚಳಿಗಾಲದಲ್ಲಿ ವಲಸೆ ಹಕ್ಕಿಗಳು ಬರುತ್ತವೆ. ಪ್ರತಿ ವರ್ಷ ಹಕ್ಕಿಗಳನ್ನು ಎಣಿಸಿದರೆ ಜೌಗು ಪ್ರದೇಶದ ಆರೋಗ್ಯ ತಿಳಿಯುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: D ಯಾವುದರಿಂದ ಹೆಚ್ಚು ಏರುತ್ತದೆ, ಹೊಸ ಪ್ರಭೇದ ಸೇರಿಸುವುದರಿಂದಲೋ ಅಥವಾ ಸಂಖ್ಯೆಗಳನ್ನು ಸಮ ಮಾಡುವುದರಿಂದಲೋ? ಒಂದು ಪ್ರಭೇದವನ್ನು ಬಹಳ ಹೆಚ್ಚು ಮಾಡಿ D ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: {list}. ಸಿಂಪ್ಸನ್ ವೈವಿಧ್ಯ ಸೂಚ್ಯಂಕ D ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1z":"ಎರಡಕ್ಕಿಂತ ಕಡಿಮೆ ಜೀವಿಗಳು: ಜೋಡಿ ಆರಿಸಲಾಗದು, ಆದ್ದರಿಂದ D = 0.",
  "a1":"D ≈ {D} ({w})",
  "q2":"ಶಾಲಾ ತೋಟದ ಸಮೀಕ್ಷೆಯಲ್ಲಿ ಮೂರು ಬಗೆಯ ಚಿಟ್ಟೆಗಳು ಸಿಕ್ಕವು, ಸಂಖ್ಯೆಗಳು {c}. ಸಿಂಪ್ಸನ್ ಸೂಚ್ಯಂಕ D ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a2":"D ≈ {D}",
  "q3":"ಒಂದು ಕಾಡಿನಲ್ಲಿ ಮೂರು ಮರ ಪ್ರಭೇದಗಳ ಸಂಖ್ಯೆಗಳು {f}; ಒಂದು ನೆಡುತೋಪಿನಲ್ಲಿ {p}. ಎರಡರ D ಕಂಡುಹಿಡಿಯಿರಿ. ಯಾವುದು ಹೆಚ್ಚು ವೈವಿಧ್ಯಮಯ?",
  "s3a":"ಕಾಡು: D = 1 − {S} ÷ {den} = {D}",
  "s3b":"ನೆಡುತೋಪು: D = 1 − {S} ÷ {den} = {D}",
  "a3":"ಕಾಡು (D = {f}) ನೆಡುತೋಪಿಗಿಂತ (D = {p}) ಹೆಚ್ಚು ವೈವಿಧ್ಯಮಯ",
  "q4":"ಕೊಳದ ಬಲೆಗೆ {x} ಗೊದಮೊಟ್ಟೆಗಳು ಮತ್ತು {y} ನೀರಿನ ದುಂಬಿಗಳು ಸಿಕ್ಕವು. ಯಾದೃಚ್ಛಿಕವಾಗಿ ಎರಡು ಜೀವಿಗಳನ್ನು ಆರಿಸಿದರೆ ಎರಡೂ ಒಂದೇ ಪ್ರಭೇದದ್ದಾಗುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
  "a4":"P ≈ {P}, ಆದ್ದರಿಂದ D = 1 − P ≈ {D}"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, bd = route-boost words (diversity words beat garden/pond/heron words of other topics)
kw:{
  en:{law:["biodiversity","simpson","diversity index","index of diversity","species diversity","species richness"],
    ex:{garden:["school garden","marigold","sunflower","basil"],reef:["coral","reef","clownfish","parrotfish","angelfish"],farm:["monoculture","wheat field","forest vs farm","farm field","plantation"],wetland:["wetland","egret","heron","kingfisher","ducks","marsh"]},
    param:{},
    plcor:["wildlife corridor","corridor","protected area","protected patch","mitigat"],plcut:["cleared","clearing","new road","deforest","habitat loss","land is cut"],bd:["biodiversity","simpson","diversity index","index of diversity","species diversity","species richness"]},
  es:{law:["biodiversidad","simpson","índice de diversidad","diversidad de especies","riqueza de especies"],
    ex:{garden:["huerto escolar","jardín escolar","caléndula","girasol","albahaca"],reef:["coral","arrecife","pez payaso","pez loro"],farm:["monocultivo","campo de trigo","bosque y campo","plantación"],wetland:["humedal","garceta","garza","martín pescador","martines pescadores","patos"]},
    param:{},
    plcor:["corredor","área protegida","mitigar","mitigación"],plcut:["desmonte","talado","talan","nueva carretera","deforesta","pérdida de hábitat"],bd:["biodiversidad","índice de diversidad","diversidad de especies","riqueza de especies"]},
  hi:{law:["जैव विविधता","सिम्पसन","विविधता सूचकांक","प्रजाति विविधता"],
    ex:{garden:["स्कूल के बगीचे","स्कूल का बगीचा","गेंदा","सूरजमुखी","तुलसी"],reef:["प्रवाल","मूंगा","जोकर मछली"],farm:["एकल फसल","गेहूँ का खेत","जंगल और खेत","बागान"],wetland:["आर्द्रभूमि","बगुला","किलकिला","बत्तख","दलदल"]},
    param:{},
    plcor:["गलियारा","गलियारे","संरक्षित क्षेत्र"],plcut:["साफ़ किया","कटाई","नई सड़क","वनों की कटाई","आवास का नाश"],bd:["जैव विविधता","सिम्पसन","विविधता सूचकांक"]},
  te:{law:["జీవ వైవిధ్యం","సింప్సన్","వైవిధ్య సూచిక","జాతుల వైవిధ్యం"],
    ex:{garden:["బడి తోట","పాఠశాల తోట","బంతి పూ","పొద్దుతిరుగుడు","తులసి"],reef:["పగడపు","పగడాల","విదూషక చేప"],farm:["ఏక పంట","గోధుమ పొలం","అడవి, పొలం","తోటల పెంపకం"],wetland:["చిత్తడి","కొంగ","లకుముకి","బాతు"]},
    param:{},
    plcor:["కారిడార్","వన్యప్రాణి మార్గ","సంరక్షిత ప్రాంత"],plcut:["నరికి","నరకడం","కొత్త రోడ్డు","అటవీ నిర్మూలన","ఆవాస నష్ట"],bd:["జీవ వైవిధ్య","సింప్సన్","వైవిధ్య సూచిక"]},
  ta:{law:["பல்லுயிர்","பன்முகத்தன்மை","சிம்ப்சன்","சிம்சன்"],
    ex:{garden:["பள்ளித் தோட்ட","சாமந்தி","சூரியகாந்தி","துளசி"],reef:["பவளப்பாறை","பவள","கோமாளி மீன்"],farm:["ஒற்றைப் பயிர்","கோதுமை வயல்","காடும் வயலும்","தோப்பு"],wetland:["ஈரநில","கொக்கு","நாரை","மீன்கொத்தி","வாத்து"]},
    param:{},
    plcor:["வழித்தட","பாதுகாக்கப்பட்ட பகுதி"],plcut:["அழிக்கப்பட","புதிய சாலை","காடழிப்பு","வாழிட இழப்பு"],bd:["பல்லுயிர்","பன்முகத்தன்மை","சிம்ப்சன்"]},
  kn:{law:["ಜೀವ ವೈವಿಧ್ಯ","ಸಿಂಪ್ಸನ್","ವೈವಿಧ್ಯ ಸೂಚ್ಯಂಕ","ಪ್ರಭೇದ ವೈವಿಧ್ಯ"],
    ex:{garden:["ಶಾಲಾ ತೋಟ","ಚೆಂಡು ಹೂ","ಸೂರ್ಯಕಾಂತಿ","ತುಳಸಿ"],reef:["ಹವಳ","ಕೋಡಂಗಿ ಮೀನು"],farm:["ಏಕ ಬೆಳೆ","ಗೋಧಿ ಹೊಲ","ಕಾಡು ಮತ್ತು ಹೊಲ","ನೆಡುತೋಪು"],wetland:["ಜೌಗು","ಬೆಳ್ಳಕ್ಕಿ","ಮಿಂಚುಳ್ಳಿ","ಬಾತು"]},
    param:{},
    plcor:["ಕಾರಿಡಾರ್","ವನ್ಯಜೀವಿ ಹಾದಿ","ಸಂರಕ್ಷಿತ ಪ್ರದೇಶ"],plcut:["ಕಡಿದು","ಹೊಸ ರಸ್ತೆ","ಅರಣ್ಯನಾಶ","ಆವಾಸ ನಷ್ಟ"],bd:["ಜೀವ ವೈವಿಧ್ಯ","ಸಿಂಪ್ಸನ್","ವೈವಿಧ್ಯ ಸೂಚ್ಯಂಕ"]}
}
});
})(window.TB);
