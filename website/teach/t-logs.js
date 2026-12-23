// Logarithms — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='logs', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GAT=function(p,r,ex){ return [tx('g1'),tx('g2')]; }, GAP=function(p,r,ex){ const b=pick([2,3,5]), k=pick([3,4,5]), x=Math.pow(b,k);
  const qa={q:tx('ql1',{b,x}),steps:['logᵦ x = log x ÷ log b',`log ${x} ÷ log ${b} = ${fmt(Math.log10(x),4)} ÷ ${fmt(Math.log10(b),4)}`],ans:`log₍${b}₎ ${x} = ${k}`};
  const [a2,b2]=pick([[3,2],[5,3],[2,10],[4,2]]), ys=[0,1,2,3].map(n=>a2*Math.pow(b2,n));
  const qb={q:tx('ql2',{y:ys.join(', ')}),steps:[`log y = ${ys.map(v=>fmt(Math.log10(v),3)).join(', ')}`,tx('sl2',{s:fmt(Math.log10(b2),3),c:fmt(Math.log10(a2),3)})],ans:`y = ${a2} × ${b2}ˣ`};
  return [qa,qb]; };
const sup=s=>String(s).replace(/[-\d]/g,d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const sub=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
const isInt=v=>Math.abs(v-Math.round(v))<1e-9;
const pw=(b,k)=>isInt(k)?b+sup(Math.round(k)):b+'^'+fmt(k,2);                       // 10⁶, 2^2.5
const num=x=>{ if(!isFinite(x)) return '—'; if(x>=1e7||(x>0&&x<0.001)){ const e=Math.floor(Math.log10(x)+1e-9), m=x/Math.pow(10,e); return (Math.abs(m-1)<1e-6?'':fmt(m,2)+' × ')+'10'+sup(e); } return fmt(x,x<1?4:2); };
const lg=b=>b==='e'?'ln':'log'+sub(b);
const OWN={quake:'10',sound:'10',ph:'10',growth:'2'};                               // the base each example's story needs
// view 2 (US AP Precalculus): semi-log plot of data y = 3·bˣ — ordinary axes beside log y axes; the slider y is x here  SEMILOG_DONE
const LV=['📏 log','📈 log y = log a + x log b'], vOf=p=>Math.max(0,LV.indexOf(p.v)), A0=3;
function drawSemi(c,W,H,p,r,t){
  sky(c,W,H); c.save();
  const fin=t>=999, B=r.B, bs=p.b==='e'?'e':p.b, xv=p.y, x0=Math.min(0,Math.floor(xv)), x1=Math.max(5,Math.ceil(xv)), Yf=x=>A0*Math.pow(B,x);
  const nd=fin?99:Math.floor((t%8)/8*(x1-x0+3)), PT=70, PB=390, ph=PB-PT;
  const axes=(L,R,ttl,col)=>{ c.fillStyle=THEME.panel; rr(c,L-50,PT-44,R-L+66,ph+80,12); c.fill(); label(c,ttl,(L+R)/2,PT-24,col,15);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(L,PT); c.lineTo(L,PB); c.lineTo(R,PB); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; for(let k=x0;k<=x1;k++){ const X=L+(k-x0)/(x1-x0)*(R-L); c.fillRect(X,PB,1.5,6); c.fillText(String(k),X,PB+8); } c.fillText('x',R+10,PB-4); };
  // left: ordinary axes — the points bend up
  const L1=80, R1=420, Ymax=Yf(x1), X1=x=>L1+(x-x0)/(x1-x0)*(R1-L1), Y1=y=>PB-y/Ymax*ph;
  axes(L1,R1,tx('c.lin2'),THEME.vel);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText('0',L1-6,PB); c.fillText(num(Ymax),L1-6,PT);
  c.strokeStyle=THEME.vel; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=120;i++){ const x=x0+(x1-x0)*i/120; i?c.lineTo(X1(x),Y1(Yf(x))):c.moveTo(X1(x),Y1(Yf(x))); } c.stroke();
  for(let k=x0;k<=x1&&k-x0<nd;k++){ c.fillStyle=THEME.vel; c.beginPath(); c.arc(X1(k),Y1(Yf(k)),5,0,7); c.fill(); }
  // right: semi-log axes — the same points on a straight line
  const L2=560, R2=900, l0=Math.floor(Math.log10(Yf(x0))), l1=Math.max(l0+1,Math.ceil(Math.log10(Yf(x1)))), X2=x=>L2+(x-x0)/(x1-x0)*(R2-L2), Y2=y=>PB-(Math.log10(y)-l0)/(l1-l0)*ph;
  axes(L2,R2,tx('c.semi'),THEME.good);
  const step=Math.max(1,Math.ceil((l1-l0)/8)); c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle';
  for(let k=l0;k<=l1;k+=step){ const yy=PB-(k-l0)/(l1-l0)*ph; c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(L2,yy); c.lineTo(R2,yy); c.stroke(); c.fillStyle=THEME.muted; c.fillText(k>=0&&k<=3?String(Math.pow(10,k)):'10'+sup(k),L2-6,yy); }
  c.strokeStyle=THEME.good; c.lineWidth=2.5; c.beginPath(); c.moveTo(X2(x0),Y2(Yf(x0))); c.lineTo(X2(x1),Y2(Yf(x1))); c.stroke();
  for(let k=x0;k<=x1&&k-x0<nd;k++){ c.fillStyle=THEME.good; c.beginPath(); c.arc(X2(k),Y2(Yf(k)),5,0,7); c.fill(); }
  // slope triangle from x = 0 to x = 1 (rise = log b) and the intercept log a at x = 0
  const pa=[X2(0),Y2(Yf(0))], pb=[X2(1),Y2(Yf(1))], pu=fin?1:0.5+0.5*Math.sin(t*3);
  c.strokeStyle=THEME.gold; c.lineWidth=2+pu; c.setLineDash([5,4]); c.beginPath(); c.moveTo(pa[0],pa[1]); c.lineTo(pb[0],pa[1]); c.lineTo(pb[0],pb[1]); c.stroke(); c.setLineDash([]);
  label(c,'Δx = 1',(pa[0]+pb[0])/2,pa[1]+16,THEME.gold,12); label(c,'Δ log y = '+fmt(r.lb,3),pb[0]+8,(pa[1]+pb[1])/2,THEME.gold,13,'left');
  c.fillStyle=THEME.force; c.beginPath(); c.arc(pa[0],pa[1],6,0,7); c.fill(); label(c,'log a = '+fmt(Math.log10(A0),3),pa[0]-8,pa[1]+(x0<0?-24:22),THEME.force,13,'right');
  // live marker at x
  [[X1,Y1],[X2,Y2]].forEach(([X,Y])=>{ const px=X(xv), py=Y(Yf(xv)); c.strokeStyle=THEME.force; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(px,PB); c.lineTo(px,py); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,7+(fin?0:2*Math.sin(t*4)),0,7); c.fill(); });
  readout(c,['y = '+A0+' · '+bs+'ˣ   ⇒   log y = log '+A0+' + x · log '+bs,'x = '+fmt(xv,2)+':  y = '+num(r.Y)+',  log y = '+fmt(r.ly,3),tx('v.sl')+' = log '+bs+' = '+fmt(r.lb,3)+'  ·  '+tx('v.ic')+' = log '+A0+' = '+fmt(Math.log10(A0),3)],60,436);
  c.restore(); }
TB.topic({
id:ID, subj:'math', ord:34, short:"log_b x = y ⇔ bʸ = x",
hint:[],
// "log 1000 / logarithm / log base 2 / ln": the inverse of a power (not exponents/scientific notation, pH or decibels topics)
route:[{re:'\\blog(arithm|aritmo|arithmic|aritmic)?s?\\b|\\blog\\s*(\\d|[₀-₉_(])|\\bln\\s*\\(?\\d',kw:'logw',s:10}],
formula:'y = log<sub>b</sub> x ⇔ b<sup>y</sup> = x',
params:{ b:{l:'p.b',choice:['10','2','e']}, y:{l:'p.y',u:'',min:-8,max:10,step:0.1}, v:{l:'p.v',choice:LV} },
examples:[
  {id:'quake',set:{b:'10',y:6}},
  {id:'sound',set:{b:'10',y:8}},
  {id:'ph',set:{b:'10',y:-3}},
  {id:'growth',set:{b:'2',y:5}}
],
calc(p){ const B=p.b==='e'?Math.E:+p.b, x=Math.pow(B,p.y); const Y=A0*Math.pow(B,p.y); return {B,x,x1:x*B,y1:p.y+1,vi:vOf(p),Y,ly:Math.log10(Y),lb:Math.log10(B)}; },
vals(p,r,ex){ if(r.vi===1){ const bs=p.b==='e'?'e':p.b; return [['y = a · bˣ',A0+' · '+bs+'ˣ'],['x',fmt(p.y,2)],['y',num(r.Y)],['log y',fmt(r.ly,3)],[tx('v.sl')+' = log b',fmt(r.lb,3)],[tx('v.ic')+' = log a',fmt(Math.log10(A0),3)]]; }
  const o=[[tx('p.b'),p.b],[tx('p.y'),fmt(p.y,2)],['x = '+pw(p.b,p.y),num(r.x)]];
  if(p.b===OWN[ex.id]){ if(ex.id==='quake') o.push([tx('v.mag'),fmt(p.y,2)]); else if(ex.id==='sound') o.push([tx('v.db'),fmt(p.y*10,1)+' dB']);
    else if(ex.id==='ph') o.push(['pH',fmt(-p.y,2)]); else o.push([tx('v.dbl'),fmt(p.y,2)],[tx('v.yrs'),fmt(p.y*Math.log(2)/Math.log(1.1),1)]); }
  o.push([tx('v.slope'),num(1/(r.x*Math.log(r.B)))]); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], m=s=>String(s).replace('-','−'), bs=p.b==='e'?'e':p.b, y=m(fmt(p.y,2)), own=p.b===OWN[ex.id], S=(k,v)=>tx('sw.'+k,v);
  const exact=p.b!=='e'&&isInt(p.y)&&(p.b==='10'||isInt(r.x*1e4)&&r.x<1e7), eqA=p.b!=='e'&&isInt(p.y)?'=':'≈', eq=exact?'=':'≈', X=num(r.x);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const base=p.b==='e'?S('baseE'):bs;
  if(r.vi===1){ const xv=m(fmt(p.y,2));
    out.push(S('v1',{base,bs}));
    out.push(S('v2'));
    out.push(S('v3',{xv,q:isInt(p.y)&&p.b!=='e'?'=':'≈',Y:num(r.Y),ly:m(fmt(r.ly,3))}));
    out.push(S('v4',{bs,q:p.b==='10'?'=':'≈',lb:fmt(r.lb,3)}));
    out.push(S('v5')); return out; }
  const st=ex.id==='quake'?S('st_quake',{y}):ex.id==='sound'?S('st_sound',{db:m(fmt(p.y*10,1))}):ex.id==='ph'?S('st_ph',{ph:m(fmt(-p.y,2))})
    :ex.id==='growth'?(p.y<0?S(p.y===-1?'st_half1':'st_halfN',{h:fmt(-p.y,2),y}):S(p.y===1?'st_grow1':'st_growN',{y})):undefined;
  out.push(own?st:S('other',{base,bs}));
  out.push(S('idea'));
  out.push(p.y<0?S('neg',{bs,y,eqA,inv:num(1/r.x),eq,X})
    :p.y===0?S('zero')
    :isInt(p.y)&&p.y<=6&&p.b!=='e'&&p.y>1?S('posP',{bs,y,eq,X,prod:Array(p.y).fill(bs).join(' × ')}):S('pos',{bs,y,eq,X}));
  if(own){ const ph=-p.y;
    out.push(ex.id==='quake'?S('o_quake',{y,X})
      :ex.id==='sound'?S('o_sound',{db:m(fmt(p.y*10,1)),X})+(p.y<0?' '+S('soundLow'):p.y>=8.5?' '+S('soundLoud'):'')
      :ex.id==='ph'?S(ph<7?'o_acid':ph>7?'o_base':'o_neutral',{ph:m(fmt(ph,2))})+(ph<0||ph>14?' '+S('phRange'):'')+' '+S('phSafe')
      :S(p.y<0?'o_growSmall':'o_grow',{y,X})); }
  else out.push(S('step',{X,bs,q:exact?'=':'≈',x1:num(r.x1),y1:m(fmt(r.y1,2))}));
  out.push(S('try',{bs})); return out; },
talk(p,r,ex){ if(r.vi===1){ const o={b:p.b==='e'?'e':p.b,x:fmt(p.y,2),Y:num(r.Y),ly:fmt(r.ly,3),lb:fmt(r.lb,3)}; return [tx('sl.t1',o),tx('sl.t2',o),tx('sl.t3',o)].concat(GAT.call(this,p,r,ex),this.talkB(p,r,ex).slice(0,1)); }
  return this.talkB(p,r,ex).concat(GAT.call(this,p,r,ex)); },
talkB(p,r,ex){ const o={b:p.b,y:fmt(p.y,2),x:num(r.x),x1:num(r.x1),y1:fmt(r.y1,2),db:fmt(p.y*10,1),ph:fmt(-p.y,2),yr:fmt(p.y*Math.log(2)/Math.log(1.1),1)};
  o.s=num(1/(r.x*Math.log(r.B)));   // slope of y = log_b x at x: 1/(x ln b)
  return [tx('t1',o),tx('t2',o),tx('t3',o),tx(p.b===OWN[ex.id]?'t4.'+ex.id:'t4g',o),tx('t5',o),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  if(r.vi===1) return drawSemi(c,W,H,p,r,t);
  sky(c,W,H);
  const y=p.y, b=p.b, B=r.B, ph=t>=999?1:(t%8)/8; c.save();
  // ---- example picture (top left) ----
  if(ex.id==='quake'){ c.fillStyle='#8d6e63'; c.fillRect(20,205,170,20); const sh=Math.sin(t*25)*clamp(y,0,10)*0.5;
    c.fillStyle='#ffcc80'; c.fillRect(55+sh,140,80,65); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(45+sh,140); c.lineTo(95+sh,105); c.lineTo(145+sh,140); c.closePath(); c.fill();
    c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); const A=6+8.5*clamp(y,0,10);
    for(let xx=200;xx<=560;xx+=3){ const u=(xx-200)/360, env=Math.exp(-Math.pow((u-(t>=999?0.5:(t*0.18)%1))*5,2)); c.lineTo(xx,125+A*env*Math.sin(xx*0.35)+2*Math.sin(xx*1.3)); } c.stroke();
    label(c,'M = '+fmt(y,1),110,70,THEME.force,17); }
  else if(ex.id==='sound'){ c.fillStyle='#455a64'; rr(c,40,90,70,90,10); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.arc(75,135,24,0,7); c.fill();
    const n=clamp(Math.round(y),1,12); c.strokeStyle=THEME.vel; c.lineWidth=3;
    for(let i=0;i<n;i++){ const rad=30+((i*30+(t>=999?0:t*60))%(n*30)); c.globalAlpha=clamp(1-rad/(n*30+40),0.15,1); c.beginPath(); c.arc(110,135,rad,-0.6,0.6); c.stroke(); } c.globalAlpha=1;
    label(c,fmt(y*10,1)+' dB',300,70,THEME.vel,18); }
  else if(ex.id==='ph'){ const pH=clamp(-y,0,14), hue=pH<7?pH/7*120:120+(pH-7)/7*160;
    c.fillStyle=`hsl(${hue},70%,55%)`; c.fillRect(70,120+(t>=999?0:3*Math.sin(t*3)),130,95); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(65,70); c.lineTo(65,220); c.lineTo(205,220); c.lineTo(205,70); c.stroke();
    for(let i=0;i<5;i++){ const bx=85+i*25, by=210-((t*40+i*37)%85); c.fillStyle='rgba(255,255,255,0.6)'; c.beginPath(); c.arc(bx,by,4,0,7); c.fill(); }
    const g=c.createLinearGradient(250,0,560,0); g.addColorStop(0,'hsl(0,70%,55%)'); g.addColorStop(0.5,'hsl(120,70%,55%)'); g.addColorStop(1,'hsl(280,70%,55%)'); c.fillStyle=g; c.fillRect(250,190,310,18);
    const mx=250+pH/14*310; c.fillStyle=THEME.ink; c.beginPath(); c.moveTo(mx,186); c.lineTo(mx-7,174); c.lineTo(mx+7,174); c.closePath(); c.fill();
    label(c,'pH '+fmt(-y,1),mx,150,THEME.ink,17); label(c,'[H⁺] = '+num(r.x),400,95,THEME.gold,16); }
  else { const kk=clamp(Math.floor(y),0,8), top=Math.pow(2,kk), grow=t>=999?1:clamp(ph*1.4,0,1), sh=Math.max(1,Math.ceil(grow*(kk+1)));
    for(let k=0;k<sh;k++){ const h=Math.max(3,Math.pow(2,k)/top*150); c.fillStyle=k%2?'#43a047':'#66bb6a'; c.fillRect(40+k*52,215-h,40,h); if(k>0) label(c,'×2',40+k*52+20,Math.min(215-h-14,200),THEME.good,13); }
    label(c,'× '+num(r.x),400,70,THEME.good,18); }
  // ---- scales ----
  let kmin=Math.min(0,Math.floor(y)), kmax=Math.max(1,Math.ceil(y)); if(kmax-kmin<2) kmax=kmin+2;
  const X0=60, X1=900, L=X1-X0, bs=b==='e'?'e':b;
  // linear scale: the powers crowd at the left end
  const Xmax=Math.pow(B,Math.max(1,Math.ceil(y))), ly=320;
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,ly); c.lineTo(X1,ly); c.stroke();
  for(let k=kmin;k<=Math.max(1,Math.ceil(y));k++){ const xx=X0+Math.pow(B,k)/Xmax*L; c.beginPath(); c.moveTo(xx,ly-7); c.lineTo(xx,ly+7); c.stroke(); }
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.fillText('0',X0,ly+22); c.fillText(pw(bs,Math.max(1,Math.ceil(y))),X1-14,ly+22);
  const lx=X0+clamp(r.x/Xmax,0,1)*L; c.fillStyle=THEME.gold; c.beginPath(); c.arc(lx,ly,7+(t>=999?0:2*Math.sin(t*4)),0,7); c.fill();
  label(c,tx('c.lin'),X0+70,ly-30,THEME.muted,14); label(c,'x = '+num(r.x),clamp(lx,140,820),ly-30,THEME.gold,15);
  // log scale: equal steps, each one × b
  const gy=455, st=L/(kmax-kmin), px=k=>X0+(k-kmin)*st;
  c.strokeStyle=THEME.ink; c.beginPath(); c.moveTo(X0,gy); c.lineTo(X1,gy); c.stroke();
  c.font='700 13px '+CF; c.fillStyle=THEME.ink;
  for(let k=kmin;k<=kmax;k++){ c.beginPath(); c.moveTo(px(k),gy-7); c.lineTo(px(k),gy+7); c.stroke(); c.fillText(pw(bs,k),clamp(px(k),16,944),gy+24); }
  const hops=Math.floor(y+1e-9)-kmin, nh=t>=999?hops:Math.min(hops,Math.floor(ph/0.7*(hops+1)));
  c.strokeStyle=THEME.vel; c.lineWidth=2.5;
  for(let i=0;i<nh;i++){ const a=px(kmin+i), e=px(kmin+i+1); c.beginPath(); c.moveTo(a,gy-8); c.quadraticCurveTo((a+e)/2,gy-8-Math.min(40,st*0.6),e,gy-8); c.stroke();
    if(st>34){ c.fillStyle=THEME.vel; c.fillText('×'+bs,(a+e)/2,gy-14-Math.min(40,st*0.6)/2); } }
  const my=px(y); c.fillStyle=THEME.force; c.beginPath(); c.arc(my,gy,8,0,7); c.fill();
  label(c,tx('c.log'),X0+70,gy-62,THEME.muted,14); label(c,'y = '+fmt(y,2),clamp(my,120,840),gy+48,THEME.force,15);
  // ---- readout ----
  const R=[`${lg(p.b)}(${num(r.x)}) = ${fmt(y,2)}`,`${pw(bs,y)} = ${num(r.x)}`,'log(a × b) = log a + log b'];
  if(p.b===OWN[ex.id]) R.push(ex.id==='quake'?`M = log₁₀(A ÷ A₀) = ${fmt(y,2)}`:ex.id==='sound'?`L = 10 log₁₀(I ÷ I₀) = ${fmt(y*10,1)} dB`:ex.id==='ph'?`pH = −log₁₀[H⁺] = ${fmt(-y,2)}`:`n = log₂(${num(r.x)}) = ${fmt(y,2)}`);
  readout(c,R,W-340,24);
  c.restore();
},
problems(p,r,ex){ return this.problemsB(p,r,ex).concat(GAP.call(this,p,r,ex)); },
problemsB(p,r,ex){
  const B=r.B, x=r.x, cb=p.b==='10'?[`y = log₁₀(${num(x)})`]:[`y = log(${num(x)}) ÷ log(${p.b==='e'?'e':p.b})`];
  const cur={from:true,q:tx('q1',{b:p.b,x:num(x)}),steps:[`${p.b}ʸ = ${num(x)}  ⇔  y = ${lg(p.b)}(${num(x)})`,...cb,`y = ${fmt(p.y,3)}`],ans:`y = ${fmt(p.y,3)}`};
  const b2=pick([2,3,5,10]), k2=b2===10?rint(2,6):rint(3,6), x2=Math.pow(b2,k2);
  const q2={q:tx('q2',{b:sub(b2),x:fmt(x2)}),steps:[`${fmt(x2)} = ${b2}${sup(k2)}`,`log${sub(b2)}(${b2}${sup(k2)}) = ${k2}`],ans:`${k2}`};
  const F=pick([[6,1,1],[8,3,0],[12,2,1],[18,1,2],[24,3,1],[36,2,2],[54,1,3],[72,3,2]]), v3=F[1]*0.301+F[2]*0.477;
  const fac=[F[1]?'2'+(F[1]>1?sup(F[1]):''):'',F[2]?'3'+(F[2]>1?sup(F[2]):''):''].filter(Boolean).join(' × ');
  const q3={q:tx('q3',{n:F[0]}),steps:[`${F[0]} = ${fac}`,`log ${F[0]} = ${F[1]} × 0.301 + ${F[2]} × 0.477 = ${fmt(v3,3)}`],ans:`log ${F[0]} ≈ ${fmt(v3,3)}`};
  const m1=pick([3,4,5]), d4=pick([1,2,3]), m2=m1+d4;
  const q4={q:tx('q4',{m1,m2}),steps:[tx('s4a',{d:d4}),`10${sup(d4)} = ${fmt(Math.pow(10,d4))}`],ans:`${fmt(Math.pow(10,d4))} ×`};
  // 5: derivatives of ln x and eˣ (takes turns with problem 4 on "New numbers")
  const a5=rint(1,9), k5=rint(1,5), x5=pick([1,2]), v5=a5/x5+k5*Math.exp(x5);
  const q5={q:tx('q5',{a:a5,k:k5,x:x5}),steps:[`dy/dx = ${a5} · (1/x) + ${k5} · eˣ`,`x = ${x5}: ${a5}/${x5} + ${k5} × ${fmt(Math.exp(x5),3)} = ${fmt(v5,3)}`],ans:`dy/dx = ${fmt(v5,3)}`};
  // exponential equations a·b^(ct) = d: divide by a, take logs, divide by c·log b
  const [a6,b6,c6,u6]=pick([[500,2,0.5,'h'],[200,3,0.25,'h'],[1000,1.5,1,'d'],[50,2,2,'s'],[400,10,0.5,'d']]), m6=pick([5,8,12,20,50]), d6=a6*m6, t6=Math.log10(m6)/(c6*Math.log10(b6));
  const q6={q:tx('q6',{a:a6,b:b6,c:c6,d:d6,u:u6}),steps:[`${b6}^(${c6}t) = ${d6} ÷ ${a6} = ${m6}`,`${c6}t × log ${b6} = log ${m6}`,`t = log ${m6} ÷ (${c6} × log ${b6}) = ${fmt(Math.log10(m6),4)} ÷ ${fmt(c6*Math.log10(b6),4)} ≈ ${fmt(t6,3)}`],ans:`t ≈ ${fmt(t6,3)} ${u6}`};
  if(r.vi===1){ const bs=p.b==='e'?'e':p.b, o={b:bs,x:fmt(p.y,2),ly:fmt(r.ly,3),lb:fmt(r.lb,3)};
    const c1={from:true,q:tx('sl.q1',o),steps:[`log y = log ${A0} + x · log ${bs}`,`log y = ${fmt(Math.log10(A0),3)} + ${fmt(p.y,2)} × ${fmt(r.lb,3)} = ${fmt(r.ly,3)}`,`m = log ${bs} = ${fmt(r.lb,3)},  c = log ${A0} = ${fmt(Math.log10(A0),3)}`],ans:tx('sl.a1',o)};
    return [c1,q6,q2,q3]; }
  return [cur,q2,q3,pick([q4,q5]),q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), used=new Set(), ex=x.ex;
  let base=null;
  if(/\bln\b|natural log|logaritmo natural|base e\b|logₑ/.test(low)) base='e';
  const m=low.match(/log\s*_?\s*(₁₀|₂|10|2)(?![\d.])/)||low.match(/(?:base|आधार|ఆధారం|ఆధారము|அடிமான[ம்]*|ಆಧಾರ)\s*(10|2)(?![\d.])/);
  if(!base&&m){ base=m[1]==='₁₀'?'10':m[1]==='₂'?'2':m[1]; const at=m.index+m[0].lastIndexOf(m[1]); nums.forEach(n=>{ if(n.at===at){ n.kind='used'; used.add(n); } }); }
  const logOf=/(log|ln|लघुगणक|సంవర్గమాన|மடக்கை|ಲಘುಗಣಕ)/.test(low);
  if(!base&&logOf&&!(ex&&ex.id==='growth'&&!/log\s*(of\s*)?\d/.test(low))) base='10';
  if(base) setP('b',base,tx('und.b',{b:base}));
  if(x.has(q,K.slw)){ setP('v',LV[1]); const xm=low.match(/x\s*=\s*(-?\d+(?:\.\d+)?)/);
    if(xm){ nums.forEach(n=>{ if(n.at>=xm.index&&n.at<xm.index+xm[0].length) n.kind='used'; }); setP('y',+xm[1],'x = '+xm[1]); } return; }
  const Bn=(base||x.p.b)==='e'?Math.E:+(base||x.p.b);
  const ten=low.match(/10\s*\^\s*(-?\d+(?:\.\d+)?)/);
  if(ten){ nums.forEach(n=>{ if(n.at>=ten.index&&n.at<ten.index+ten[0].length){ n.kind='used'; used.add(n); } }); setP('y',(+ten[1])/Math.log10(Bn),tx('und.x',{x:'10'+sup(ten[1])})); return; }
  const free=nums.filter(n=>!used.has(n)&&n.kind!=='used');
  for(const n of free){ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart(), bef=low.slice(Math.max(0,n.at-24),n.at);
    if(x.has(aft.slice(0,14),K.dbw)){ n.kind='used'; setP('b','10'); setP('y',n.v/10,tx('und.db',{d:fmt(n.v)})); return; }
    if(/ph\s*(=|of|de|का|)\s*$/.test(bef)||/^ph\b/.test(aft)){ n.kind='used'; setP('b','10'); setP('y',-n.v,'pH = '+fmt(n.v)); return; }
    if(x.has(bef,K.magw)||x.has(aft.slice(0,16),K.magw)){ n.kind='used'; setP('b','10'); setP('y',n.v,tx('und.m',{m:fmt(n.v)})); return; }
    if(x.has(aft.slice(0,18),K.dblw)){ n.kind='used'; setP('y',n.v); return; }
    if(n.v>0){ n.kind='used'; setP('y',Math.log(n.v)/Math.log(Bn),tx('und.x',{x:fmt(n.v)})); return; } } },
tests:[
  ["en","find log 1000","quake",{"b":"10","y":3}],
  ["en","logarithm: earthquake of magnitude 7 on the Richter scale","quake",{"b":"10","y":7}],
  ["en","log scale of sound: 90 dB, how many times the faintest sound?","sound",{"b":"10","y":9}],
  ["en","logarithm and pH: lemon juice with pH 2","ph",{"b":"10","y":-2}],
  ["en","log base 2: savings grow 64 times, how many doublings?","growth",{"b":"2","y":6}],
  ["es","logaritmo: terremoto de magnitud 6 en la escala de Richter","quake",{"b":"10","y":6}],
  ["es","logaritmo en base 2: el dinero crece 32 veces, ¿cuántas duplicaciones?","growth",{"b":"2","y":5}],
  ["hi","लघुगणक: 8 तीव्रता का भूकंप, रिक्टर पैमाना","quake",{"b":"10","y":8}],
  ["hi","लघुगणक: नींबू के रस का pH 2","ph",{"b":"10","y":-2}],
  ["te","సంవర్గమానం: 70 డెసిబెల్ శబ్దం","sound",{"b":"10","y":7}],
  ["ta","மடக்கை அடிமானம் 2: பணம் 32 மடங்கு வளர எத்தனை இரட்டிப்புகள்","growth",{"b":"2","y":5}],
  ["ta","மடக்கை: நிலநடுக்கம் ரிக்டர் அளவு 5","quake",{"b":"10","y":5}],
  ["kn","ಲಘುಗಣಕ: ಭೂಕಂಪದ ತೀವ್ರತೆ 5 ರಿಕ್ಟರ್","quake",{"b":"10","y":5}],
  ["en","semi-log plot of doublings: log base 2, x = 5","growth",{"b":"2","y":5,"v":"📈 log y = log a + x log b"}],
  ["es","gráfico semilogarítmico de duplicaciones: logaritmo en base 2, x = 5","growth",{"b":"2","y":5,"v":"📈 log y = log a + x log b"}],
  ["hi","अर्ध-लघुगणकीय ग्राफ़: लघुगणक आधार 2, कितनी बार दोगुना, x = 5","growth",{"b":"2","y":5,"v":"📈 log y = log a + x log b"}],
  ["te","అర్ధ సంవర్గమాన గ్రాఫ్: సంవర్గమాన ఆధారం 2, రెట్టింపులు, x = 5","growth",{"b":"2","y":5,"v":"📈 log y = log a + x log b"}],
  ["ta","அரை மடக்கை வரைபடம்: மடக்கை அடிமானம் 2, இரட்டிப்புகள், x = 5","growth",{"b":"2","y":5,"v":"📈 log y = log a + x log b"}],
  ["kn","ಅರೆ ಲಘುಗಣಕ ನಕ್ಷೆ: ಲಘುಗಣಕ ಆಧಾರ 2, ದ್ವಿಗುಣಗಳು, x = 5","growth",{"b":"2","y":5,"v":"📈 log y = log a + x log b"}],
  ["kn","ಲಘುಗಣಕ: 60 ಡೆಸಿಬೆಲ್ ಶಬ್ದ","sound",{"b":"10","y":6}]
],
i18n:{
 en:{
   "sw.baseE":"e (a special number, about 2.718)","sw.v1":"Scientists measure something that grows: it starts at 3 and is multiplied by {base} for each step of x. So y = 3 × {bs} × {bs} × … (x times).","sw.v2":"A <b>logarithm</b> (log) is the opposite of a power: log 1,000 = 3 because 10 × 10 × 10 = 1,000. Taking the log of y turns \"multiply each step\" into \"add each step\".","sw.v3":"At x = {xv}: y {q} {Y}, and log y ≈ {ly}.","sw.v4":"Left graph: the points curve up steeply. Right graph (it plots log y): the same points lie on a <b>straight line</b> that rises log {bs} {q} {lb} for every step of 1 in x.","sw.v5":"Try it: change the base. The right-hand line gets steeper or flatter, but it stays straight.","sw.st_quake":"An earthquake has magnitude {y} on the Richter scale. Each step of 1 means 10 times more shaking.","sw.st_sound":"A sound is {db} dB (decibels: how loud a sound is). Each extra 10 dB means 10 times more sound energy.","sw.st_ph":"A liquid has pH {ph} (pH tells how acidic it is). Each step of 1 means 10 times more or less acid.","sw.st_half1":"An amount of bacteria or money halves {h} time (that is {y} doublings). How big does it get?","sw.st_halfN":"An amount of bacteria or money halves {h} times (that is {y} doublings). How big does it get?","sw.st_grow1":"An amount of bacteria or money doubles {y} time. How many times bigger does it get?","sw.st_growN":"An amount of bacteria or money doubles {y} times. How many times bigger does it get?","sw.other":"The base is now {base}. The board asks: what power of {bs} gives the number on the scale?","sw.idea":"A <b>logarithm</b> (log) is the opposite of a power. It asks: how many times must you multiply the base by itself to reach a number?","sw.neg":"A negative power means divide: {bs} to the power {y} {eqA} 1 ÷ {inv} {eq} <b>{X}</b>. So the log of {X} is {y}.","sw.zero":"Any base to the power 0 is 1, so the log of <b>1</b> is 0.","sw.pos":"{bs} to the power {y} {eq} <b>{X}</b>. So the log of {X} in base {bs} is {y}.","sw.posP":"{bs} to the power {y} {eq} <b>{X}</b> ({prod}). So the log of {X} in base {bs} is {y}.","sw.o_quake":"So magnitude {y} shakes {X} times as much as a tiny reference wave. Going up 1 means 10 times more shaking.","sw.o_sound":"So {db} dB is {X} times the energy of the faintest sound we can hear.","sw.soundLow":"Below 0 dB we cannot hear it at all.","sw.soundLoud":"Sounds this loud damage hearing: use ear protection.","sw.o_acid":"pH {ph} is an <b>acid</b>.","sw.o_base":"pH {ph} is a <b>base</b> (alkaline).","sw.o_neutral":"pH {ph} is <b>neutral</b>, like pure water.","sw.phRange":"(Real liquids are almost always between pH 0 and 14.)","sw.phSafe":"Never taste or test unknown liquids at home.","sw.o_grow":"So {y} doublings make it {X} times as big. The log counts the doublings.","sw.o_growSmall":"So {y} doublings make it {X} times as big (smaller than at the start). The log counts the doublings.","sw.step":"One more step up the log scale multiplies by {bs}: {X} × {bs} {q} {x1}, and the log becomes {y1}.","sw.try":"Try it: raise y by 1. The number gets {bs} times bigger.",
  "p.v":"scene",
  "v.sl":"slope",
  "v.ic":"intercept",
  "c.lin2":"ordinary axes",
  "c.semi":"semi-log axes (log y)",
  "sl.t1":"Data y = 3 · {b}ˣ: at x = {x}, y = {Y} and log y = {ly}. On ordinary axes the points curve up steeply; on semi-log axes (log y against x) they lie on a straight line.",
  "sl.t2":"Why straight: log y = log 3 + x · log {b}. That is a line Y = c + m·x with slope m = log {b} = {lb} and intercept c = log 3 = 0.477.",
  "sl.t3":"Going back: read the slope m and the intercept c from a semi-log line, then b = 10ᵐ and a = 10ᶜ. Scientists use this to test whether data (bacteria, radioactive counts, savings) really grow exponentially.",
  "sl.q1":"On the board y = 3 · {b}ˣ is plotted on semi-log axes. Find log y at x = {x}, and the slope and intercept of the straight line.",
  "sl.a1":"log y = {ly}; slope = log {b} = {lb}; intercept = log 3 = 0.477",
  "g1":"Log rules: log(MN) = log M + log N, log(M ÷ N) = log M − log N, log(Mᵏ) = k log M. Change of base: log_b x = log x ÷ log b, so a calculator with only log or ln can find any base (log₂ 8 = log 8 ÷ log 2 = 3).","g2":"Semi-log plot: plot log y against x. Exponential data y = a·bˣ becomes a straight line, log y = log a + x log b, with slope log b and intercept log a. Scientists use it for bacteria, radioactivity and epidemics.","ql1":"Use the change-of-base rule with common logs to find log₍{b}₎ {x}.","ql2":"Data at x = 0, 1, 2, 3: y = {y}. Take log y, check that the points lie on a line, and find the model y = a·bˣ.","sl2":"The log values rise by {s} each step (slope = log b), starting at {c} (= log a)",
  "t6":"Solving a·b^(ct) = d: divide both sides by a, take logs of both sides, then c·t·log b = log(d ÷ a), so t = log(d ÷ a) ÷ (c·log b). Logs bring the unknown down from the exponent.",
  "q6":"A quantity grows as {a} × {b}^({c}t), with t in {u}. When does it reach {d}? Solve {a} × {b}^({c}t) = {d} with logarithms.",
  "t5":"Derivatives: d/dx(eˣ) = eˣ and d/dx(ln x) = 1/x, so d/dx(log_b x) = 1/(x · ln b). At x = {x} the curve y = log x in base {b} rises {s} for each unit of x: the bigger x, the flatter the log curve.",
  "v.slope":"slope d/dx(log_b x)",
  "q5":"Differentiate y = {a} ln x + {k} eˣ and find dy/dx at x = {x}.",
  "name":"Logarithms",
  "fsub":"log tells you the power: log₁₀ 1000 = 3 because 10³ = 1000; ln uses base e ≈ 2.718; log(a × b) = log a + log b",
  "idea":"A logarithm is the opposite of a power: it asks how many times you multiply the base to reach a number. Equal steps on a log scale mean equal multiplications, so huge ranges fit on one line.",
  "p.b":"b: base","p.y":"y: the log (power)",
  "ex.quake":"🌋 Earthquake (Richter scale)","ex.sound":"🔊 Sound levels (decibels)","ex.ph":"🧪 pH of a liquid","ex.growth":"📈 Growth: how many doublings?",
  "v.mag":"magnitude M","v.db":"sound level","v.dbl":"number of doublings","v.yrs":"years at 10 % a year",
  "t1":"The log asks: what power of {b} gives {x}? Here {b} to the power {y} = {x}, so the log is {y}.",
  "t2":"Each step of 1 on the log scale multiplies by {b}. On a straight (linear) scale the same steps get longer and longer, and the small numbers crowd at 0.",
  "t3":"Multiplying adds logs: {x} × {b} = {x1}, and its log is {y} + 1 = {y1}.",
  "t4.quake":"Magnitude {y}: the ground shakes {x} times more than the tiny reference wave. One step up = 10 × the shaking and about 32 × the energy.",
  "t4.sound":"{db} dB is {x} times the faintest sound we can hear. Each +10 dB is 10 × the intensity. Ask: why must noisy workers wear ear protection?",
  "t4.ph":"pH = −log[H⁺] = {ph}. One pH step is 10 × more or fewer hydrogen ions. Ask: how much more acidic is pH 3 than pH 5?",
  "t4.growth":"{y} doublings make the amount {x} times bigger. At 10 % a year money doubles every log 2 ÷ log 1.1 ≈ 7.3 years, so this takes about {yr} years.",
  "t4g":"Ask: which is bigger, log {x} in base {b} or the same number in base 10? A bigger base needs a smaller power.",
  "q1":"On the board: base {b} and x = {x}. Find y, the power that {b} must be raised to.",
  "q2":"Find log{b} {x}.",
  "q3":"Given log 2 = 0.301 and log 3 = 0.477, find log {n}.",
  "q4":"An earthquake of magnitude {m2} and one of magnitude {m1}: how many times bigger is the shaking (amplitude) of the first?",
  "s4a":"The magnitudes differ by {d}, and each step is × 10",
  "und.b":"base {b}","und.x":"x = {x}","und.db":"{d} dB","und.m":"magnitude {m}",
  "c.lin":"linear scale","c.log":"log scale"
 },
 es:{
   "sw.baseE":"e (un número especial, de unos 2.718)","sw.v1":"Los científicos miden algo que crece: empieza en 3 y se multiplica por {base} en cada paso de x. Así que y = 3 × {bs} × {bs} × … (x veces).","sw.v2":"Un <b>logaritmo</b> (log) es lo contrario de una potencia: log 1,000 = 3 porque 10 × 10 × 10 = 1,000. Tomar el log de y convierte \"multiplicar en cada paso\" en \"sumar en cada paso\".","sw.v3":"En x = {xv}: y {q} {Y}, y log y ≈ {ly}.","sw.v4":"Gráfica izquierda: los puntos se curvan hacia arriba con fuerza. Gráfica derecha (dibuja log y): los mismos puntos están en una <b>recta</b> que sube log {bs} {q} {lb} por cada paso de 1 en x.","sw.v5":"Pruébalo: cambia la base. La recta de la derecha se hace más empinada o más plana, pero sigue recta.","sw.st_quake":"Un terremoto tiene magnitud {y} en la escala de Richter. Cada paso de 1 significa 10 veces más sacudida.","sw.st_sound":"Un sonido es de {db} dB (decibelios: qué tan fuerte es un sonido). Cada 10 dB más significa 10 veces más energía sonora.","sw.st_ph":"Un líquido tiene pH {ph} (el pH dice qué tan ácido es). Cada paso de 1 significa 10 veces más o menos ácido.","sw.st_half1":"Una cantidad de bacterias o de dinero se reduce a la mitad {h} vez (eso son {y} duplicaciones). ¿Qué tamaño alcanza?","sw.st_halfN":"Una cantidad de bacterias o de dinero se reduce a la mitad {h} veces (eso son {y} duplicaciones). ¿Qué tamaño alcanza?","sw.st_grow1":"Una cantidad de bacterias o de dinero se duplica {y} vez. ¿Cuántas veces más grande se hace?","sw.st_growN":"Una cantidad de bacterias o de dinero se duplica {y} veces. ¿Cuántas veces más grande se hace?","sw.other":"Ahora la base es {base}. La pizarra pregunta: ¿qué potencia de {bs} da el número de la escala?","sw.idea":"Un <b>logaritmo</b> (log) es lo contrario de una potencia. Pregunta: ¿cuántas veces hay que multiplicar la base por sí misma para llegar a un número?","sw.neg":"Una potencia negativa significa dividir: {bs} elevado a {y} {eqA} 1 ÷ {inv} {eq} <b>{X}</b>. Así que el log de {X} es {y}.","sw.zero":"Cualquier base elevada a 0 es 1, así que el log de <b>1</b> es 0.","sw.pos":"{bs} elevado a {y} {eq} <b>{X}</b>. Así que el log de {X} en base {bs} es {y}.","sw.posP":"{bs} elevado a {y} {eq} <b>{X}</b> ({prod}). Así que el log de {X} en base {bs} es {y}.","sw.o_quake":"Así que la magnitud {y} sacude {X} veces más que una onda de referencia diminuta. Subir 1 significa 10 veces más sacudida.","sw.o_sound":"Así que {db} dB es {X} veces la energía del sonido más débil que podemos oír.","sw.soundLow":"Por debajo de 0 dB no lo oímos en absoluto.","sw.soundLoud":"Sonidos tan fuertes dañan el oído: usa protección para los oídos.","sw.o_acid":"pH {ph} es un <b>ácido</b>.","sw.o_base":"pH {ph} es una <b>base</b> (alcalina).","sw.o_neutral":"pH {ph} es <b>neutro</b>, como el agua pura.","sw.phRange":"(Los líquidos reales casi siempre están entre pH 0 y 14.)","sw.phSafe":"Nunca pruebes ni analices líquidos desconocidos en casa.","sw.o_grow":"Así que {y} duplicaciones lo hacen {X} veces más grande. El log cuenta las duplicaciones.","sw.o_growSmall":"Así que {y} duplicaciones lo hacen {X} veces más grande (más pequeño que al principio). El log cuenta las duplicaciones.","sw.step":"Un paso más arriba en la escala logarítmica multiplica por {bs}: {X} × {bs} {q} {x1}, y el log pasa a ser {y1}.","sw.try":"Pruébalo: sube y en 1. El número se hace {bs} veces más grande.",
  "p.v":"vista",
  "v.sl":"pendiente",
  "v.ic":"ordenada en el origen",
  "c.lin2":"ejes ordinarios",
  "c.semi":"ejes semilogarítmicos (log y)",
  "sl.t1":"Datos y = 3 · {b}ˣ: en x = {x}, y = {Y} y log y = {ly}. En ejes ordinarios los puntos se curvan hacia arriba; en ejes semilogarítmicos (log y frente a x) quedan sobre una recta.",
  "sl.t2":"Por qué es recta: log y = log 3 + x · log {b}. Es una recta Y = c + m·x con pendiente m = log {b} = {lb} y ordenada en el origen c = log 3 = 0.477.",
  "sl.t3":"Al revés: de la recta semilogarítmica se leen la pendiente m y la ordenada c; entonces b = 10ᵐ y a = 10ᶜ. Así se comprueba si unos datos (bacterias, conteos radiactivos, ahorros) crecen de forma exponencial.",
  "sl.q1":"En la pizarra se representa y = 3 · {b}ˣ en ejes semilogarítmicos. Halla log y en x = {x}, y la pendiente y la ordenada en el origen de la recta.",
  "sl.a1":"log y = {ly}; pendiente = log {b} = {lb}; ordenada = log 3 = 0.477",
  "g1":"Reglas de logaritmos: log(MN) = log M + log N, log(M ÷ N) = log M − log N, log(Mᵏ) = k log M. Cambio de base: log_b x = log x ÷ log b, así una calculadora con solo log o ln halla cualquier base (log₂ 8 = log 8 ÷ log 2 = 3).","g2":"Gráfica semilogarítmica: representa log y frente a x. Los datos exponenciales y = a·bˣ se vuelven una recta, log y = log a + x log b, de pendiente log b y ordenada al origen log a. Se usa para bacterias, radiactividad y epidemias.","ql1":"Usa el cambio de base con logaritmos decimales para hallar log₍{b}₎ {x}.","ql2":"Datos en x = 0, 1, 2, 3: y = {y}. Calcula log y, comprueba que los puntos están en una recta y halla el modelo y = a·bˣ.","sl2":"Los valores de log suben {s} en cada paso (pendiente = log b), empezando en {c} (= log a)",
  "t6":"Para resolver a·b^(ct) = d: divide entre a, aplica logaritmos a ambos lados y queda c·t·log b = log(d ÷ a), así que t = log(d ÷ a) ÷ (c·log b). El logaritmo baja la incógnita del exponente.",
  "q6":"Una cantidad crece como {a} × {b}^({c}t), con t en {u}. ¿Cuándo llega a {d}? Resuelve {a} × {b}^({c}t) = {d} con logaritmos.",
  "t5":"Derivadas: d/dx(eˣ) = eˣ y d/dx(ln x) = 1/x, así que d/dx(log_b x) = 1/(x · ln b). En x = {x} la curva y = log x en base {b} sube {s} por cada unidad de x: cuanto mayor es x, más plana es la curva.",
  "v.slope":"pendiente d/dx(log_b x)",
  "q5":"Deriva y = {a} ln x + {k} eˣ y halla dy/dx en x = {x}.",
  "name":"Logaritmos",
  "fsub":"el log da la potencia: log₁₀ 1000 = 3 porque 10³ = 1000; ln usa la base e ≈ 2,718; log(a × b) = log a + log b",
  "idea":"Un logaritmo es lo contrario de una potencia: pregunta cuántas veces hay que multiplicar la base para llegar a un número. Pasos iguales en una escala logarítmica son multiplicaciones iguales, así caben rangos enormes en una línea.",
  "p.b":"b: base","p.y":"y: el logaritmo (potencia)",
  "ex.quake":"🌋 Terremoto (escala de Richter)","ex.sound":"🔊 Niveles de sonido (decibelios)","ex.ph":"🧪 pH de un líquido","ex.growth":"📈 Crecimiento: ¿cuántas duplicaciones?",
  "v.mag":"magnitud M","v.db":"nivel sonoro","v.dbl":"número de duplicaciones","v.yrs":"años al 10 % anual",
  "t1":"El logaritmo pregunta: ¿a qué potencia hay que elevar {b} para obtener {x}? Aquí {b} elevado a {y} = {x}, así que el logaritmo es {y}.",
  "t2":"Cada paso de 1 en la escala logarítmica multiplica por {b}. En una escala lineal los mismos pasos son cada vez más largos y los números pequeños se amontonan junto al 0.",
  "t3":"Multiplicar suma logaritmos: {x} × {b} = {x1}, y su logaritmo es {y} + 1 = {y1}.",
  "t4.quake":"Magnitud {y}: el suelo se mueve {x} veces más que la onda de referencia. Un punto más = 10 × la sacudida y unas 32 × la energía.",
  "t4.sound":"{db} dB es {x} veces el sonido más débil que oímos. Cada +10 dB es 10 × la intensidad. Pregunta: ¿por qué los trabajadores en lugares ruidosos usan protectores?",
  "t4.ph":"pH = −log[H⁺] = {ph}. Un paso de pH es 10 × más o menos iones hidrógeno. Pregunta: ¿cuánto más ácido es pH 3 que pH 5?",
  "t4.growth":"{y} duplicaciones hacen la cantidad {x} veces mayor. Al 10 % anual el dinero se duplica cada log 2 ÷ log 1,1 ≈ 7,3 años: esto tarda unos {yr} años.",
  "t4g":"Pregunta: ¿qué es mayor, el logaritmo de {x} en base {b} o en base 10? Una base mayor necesita una potencia menor.",
  "q1":"En la pizarra: base {b} y x = {x}. Halla y, la potencia a la que hay que elevar {b}.",
  "q2":"Halla log{b} {x}.",
  "q3":"Si log 2 = 0,301 y log 3 = 0,477, halla log {n}.",
  "q4":"Un terremoto de magnitud {m2} y otro de magnitud {m1}: ¿cuántas veces mayor es la sacudida (amplitud) del primero?",
  "s4a":"Las magnitudes difieren en {d}, y cada punto es × 10",
  "und.b":"base {b}","und.x":"x = {x}","und.db":"{d} dB","und.m":"magnitud {m}",
  "c.lin":"escala lineal","c.log":"escala logarítmica"
 },
 hi:{
   "sw.baseE":"e (एक विशेष संख्या, लगभग 2.718)","sw.v1":"वैज्ञानिक बढ़ने वाली किसी चीज़ को मापते हैं: यह 3 से शुरू होती है और x के हर कदम पर {base} से गुणा होती है। इसलिए y = 3 × {bs} × {bs} × … (x बार)।","sw.v2":"<b>लघुगणक</b> (log) घात का उल्टा है: log 1,000 = 3 क्योंकि 10 × 10 × 10 = 1,000। y का log लेने से \"हर कदम पर गुणा\" बदलकर \"हर कदम पर जोड़\" बन जाता है।","sw.v3":"x = {xv} पर: y {q} {Y}, और log y ≈ {ly}।","sw.v4":"बायाँ आलेख: बिंदु तेज़ी से ऊपर मुड़ते हैं। दायाँ आलेख (यह log y दिखाता है): वही बिंदु एक <b>सीधी रेखा</b> पर हैं जो x में हर 1 कदम पर log {bs} {q} {lb} ऊपर उठती है।","sw.v5":"करके देखो: आधार बदलो। दाईं रेखा ज़्यादा खड़ी या चपटी होती है, पर सीधी रहती है।","sw.st_quake":"एक भूकंप की तीव्रता रिक्टर पैमाने पर {y} है। हर 1 कदम का अर्थ है 10 गुना ज़्यादा कंपन।","sw.st_sound":"एक ध्वनि {db} dB (डेसिबल: ध्वनि कितनी तेज़ है) की है। हर अतिरिक्त 10 dB का अर्थ है 10 गुना ज़्यादा ध्वनि ऊर्जा।","sw.st_ph":"एक द्रव का pH {ph} है (pH बताता है कि वह कितना अम्लीय है)। हर 1 कदम का अर्थ है 10 गुना ज़्यादा या कम अम्ल।","sw.st_half1":"जीवाणुओं या पैसे की एक मात्रा {h} बार आधी होती है (यानी {y} दुगुनापन)। यह कितनी बड़ी होती है?","sw.st_halfN":"जीवाणुओं या पैसे की एक मात्रा {h} बार आधी होती है (यानी {y} दुगुनापन)। यह कितनी बड़ी होती है?","sw.st_grow1":"जीवाणुओं या पैसे की एक मात्रा {y} बार दुगुनी होती है। यह कितने गुना बड़ी होती है?","sw.st_growN":"जीवाणुओं या पैसे की एक मात्रा {y} बार दुगुनी होती है। यह कितने गुना बड़ी होती है?","sw.other":"अब आधार {base} है। बोर्ड पूछता है: {bs} की कौन-सी घात पैमाने की संख्या देती है?","sw.idea":"<b>लघुगणक</b> (log) घात का उल्टा है। यह पूछता है: किसी संख्या तक पहुँचने के लिए आधार को स्वयं से कितनी बार गुणा करना होगा?","sw.neg":"ऋणात्मक घात का अर्थ है भाग देना: {bs} की घात {y} {eqA} 1 ÷ {inv} {eq} <b>{X}</b>। इसलिए {X} का log {y} है।","sw.zero":"किसी भी आधार की घात 0 होने पर 1 मिलता है, इसलिए <b>1</b> का log 0 है।","sw.pos":"{bs} की घात {y} {eq} <b>{X}</b>। इसलिए आधार {bs} में {X} का log {y} है।","sw.posP":"{bs} की घात {y} {eq} <b>{X}</b> ({prod})। इसलिए आधार {bs} में {X} का log {y} है।","sw.o_quake":"इसलिए तीव्रता {y} एक छोटी संदर्भ तरंग से {X} गुना ज़्यादा कंपाती है। 1 ऊपर जाने का अर्थ है 10 गुना ज़्यादा कंपन।","sw.o_sound":"इसलिए {db} dB हमारी सुनी जा सकने वाली सबसे धीमी ध्वनि की ऊर्जा का {X} गुना है।","sw.soundLow":"0 dB से नीचे हम इसे बिल्कुल नहीं सुन सकते।","sw.soundLoud":"इतनी तेज़ ध्वनियाँ सुनने की क्षमता को नुकसान पहुँचाती हैं: कान की सुरक्षा पहनो।","sw.o_acid":"pH {ph} एक <b>अम्ल</b> है।","sw.o_base":"pH {ph} एक <b>क्षार</b> (क्षारीय) है।","sw.o_neutral":"pH {ph} <b>उदासीन</b> है, शुद्ध पानी की तरह।","sw.phRange":"(असली द्रव लगभग हमेशा pH 0 और 14 के बीच होते हैं।)","sw.phSafe":"घर पर अनजान द्रवों को कभी न चखो, न परखो।","sw.o_grow":"इसलिए {y} दुगुनापन इसे {X} गुना बड़ा कर देते हैं। log दुगुनेपन को गिनता है।","sw.o_growSmall":"इसलिए {y} दुगुनापन इसे {X} गुना कर देते हैं (शुरुआत से छोटा)। log दुगुनेपन को गिनता है।","sw.step":"log पैमाने पर एक कदम और ऊपर जाने से {bs} से गुणा होता है: {X} × {bs} {q} {x1}, और log {y1} हो जाता है।","sw.try":"करके देखो: y को 1 बढ़ाओ। संख्या {bs} गुना बड़ी हो जाती है।",
  "p.v":"दृश्य",
  "v.sl":"ढलान",
  "v.ic":"अंतःखंड",
  "c.lin2":"साधारण अक्ष",
  "c.semi":"अर्ध-लघुगणकीय अक्ष (log y)",
  "sl.t1":"आँकड़े y = 3 · {b}ˣ: x = {x} पर y = {Y} और log y = {ly}। साधारण अक्षों पर बिंदु तेज़ी से ऊपर मुड़ते हैं; अर्ध-लघुगणकीय अक्षों (x के सापेक्ष log y) पर वे एक सीधी रेखा पर आते हैं।",
  "sl.t2":"सीधी क्यों: log y = log 3 + x · log {b}। यह रेखा Y = c + m·x है, जिसकी ढलान m = log {b} = {lb} और अंतःखंड c = log 3 = 0.477 है।",
  "sl.t3":"उल्टा: अर्ध-लघुगणकीय रेखा से ढलान m और अंतःखंड c पढ़िए, फिर b = 10ᵐ और a = 10ᶜ। वैज्ञानिक इसी से जाँचते हैं कि आँकड़े (जीवाणु, रेडियोधर्मी गणना, बचत) सचमुच घातांकीय रूप से बढ़ते हैं या नहीं।",
  "sl.q1":"बोर्ड पर y = 3 · {b}ˣ अर्ध-लघुगणकीय अक्षों पर खींचा गया है। x = {x} पर log y, और सीधी रेखा की ढलान व अंतःखंड ज्ञात कीजिए।",
  "sl.a1":"log y = {ly}; ढलान = log {b} = {lb}; अंतःखंड = log 3 = 0.477",
  "g1":"लघुगणक के नियम: log(MN) = log M + log N, log(M ÷ N) = log M − log N, log(Mᵏ) = k log M। आधार परिवर्तन: log_b x = log x ÷ log b, इसलिए केवल log या ln वाला कैलकुलेटर किसी भी आधार का मान निकाल सकता है (log₂ 8 = log 8 ÷ log 2 = 3)।","g2":"अर्ध-लघुगणकीय आलेख: x के विरुद्ध log y आलेखित करें। घातांकीय आँकड़े y = a·bˣ सीधी रेखा बन जाते हैं, log y = log a + x log b, ढाल log b और अंतःखंड log a। जीवाणु, रेडियोसक्रियता और महामारी में इसका प्रयोग होता है।","ql1":"साधारण लघुगणक से आधार परिवर्तन नियम का प्रयोग कर log₍{b}₎ {x} ज्ञात कीजिए।","ql2":"x = 0, 1, 2, 3 पर आँकड़े: y = {y}। log y लीजिए, जाँचिए कि बिंदु एक रेखा पर हैं, और मॉडल y = a·bˣ ज्ञात कीजिए।","sl2":"log के मान हर कदम {s} बढ़ते हैं (ढाल = log b), आरंभ {c} (= log a) से",
  "t6":"a·b^(ct) = d हल करना: दोनों ओर a से भाग दीजिए, दोनों ओर लघुगणक लीजिए, तब c·t·log b = log(d ÷ a), इसलिए t = log(d ÷ a) ÷ (c·log b)। लघुगणक अज्ञात को घातांक से नीचे ले आता है।",
  "q6":"एक राशि {a} × {b}^({c}t) के अनुसार बढ़ती है, t की इकाई {u} है। वह {d} कब होगी? लघुगणक से {a} × {b}^({c}t) = {d} हल कीजिए।",
  "t5":"अवकलज: d/dx(eˣ) = eˣ और d/dx(ln x) = 1/x, इसलिए d/dx(log_b x) = 1/(x · ln b)। x = {x} पर आधार {b} वाला वक्र y = log x हर एक इकाई x पर {s} ऊपर उठता है: x जितना बड़ा, वक्र उतना सपाट।",
  "v.slope":"ढाल d/dx(log_b x)",
  "q5":"y = {a} ln x + {k} eˣ का अवकलन कीजिए और x = {x} पर dy/dx ज्ञात कीजिए।",
  "name":"लघुगणक",
  "fsub":"लघुगणक घात बताता है: log₁₀ 1000 = 3 क्योंकि 10³ = 1000; ln का आधार e ≈ 2.718 है; log(a × b) = log a + log b",
  "idea":"लघुगणक घात का उल्टा है: यह पूछता है कि किसी संख्या तक पहुँचने के लिए आधार को कितनी बार गुणा करना होगा। लघुगणकीय पैमाने पर बराबर कदम बराबर गुणा होते हैं, इसलिए बहुत बड़ा परिसर एक रेखा पर आ जाता है।",
  "p.b":"b: आधार","p.y":"y: लघुगणक (घात)",
  "ex.quake":"🌋 भूकंप (रिक्टर पैमाना)","ex.sound":"🔊 ध्वनि स्तर (डेसिबल)","ex.ph":"🧪 किसी द्रव का pH","ex.growth":"📈 वृद्धि: कितनी बार दोगुना?",
  "v.mag":"तीव्रता M","v.db":"ध्वनि स्तर","v.dbl":"दोगुना होने की संख्या","v.yrs":"10 % वार्षिक पर वर्ष",
  "t1":"लघुगणक पूछता है: {b} की कौन-सी घात {x} देती है? यहाँ {b} की घात {y} = {x}, इसलिए लघुगणक {y} है।",
  "t2":"लघुगणकीय पैमाने पर 1 का हर कदम {b} से गुणा करता है। सरल (रैखिक) पैमाने पर वही कदम लंबे होते जाते हैं और छोटी संख्याएँ 0 के पास भीड़ लगाती हैं।",
  "t3":"गुणा करने पर लघुगणक जुड़ते हैं: {x} × {b} = {x1}, और इसका लघुगणक {y} + 1 = {y1} है।",
  "t4.quake":"तीव्रता {y}: ज़मीन संदर्भ तरंग से {x} गुना अधिक हिलती है। एक अंक ऊपर = 10 गुना कंपन और लगभग 32 गुना ऊर्जा।",
  "t4.sound":"{db} dB हमारी सुनाई देने वाली सबसे धीमी ध्वनि का {x} गुना है। हर +10 dB = 10 गुना तीव्रता। पूछिए: शोर वाली जगह काम करने वाले कान की सुरक्षा क्यों पहनते हैं?",
  "t4.ph":"pH = −log[H⁺] = {ph}। pH का एक कदम = 10 गुना अधिक या कम हाइड्रोजन आयन। पूछिए: pH 3, pH 5 से कितना अधिक अम्लीय है?",
  "t4.growth":"{y} बार दोगुना होने पर राशि {x} गुना हो जाती है। 10 % वार्षिक दर पर धन हर log 2 ÷ log 1.1 ≈ 7.3 वर्ष में दोगुना होता है, इसलिए लगभग {yr} वर्ष लगेंगे।",
  "t4g":"पूछिए: कौन बड़ा है, आधार {b} में {x} का लघुगणक या आधार 10 में? बड़े आधार को छोटी घात चाहिए।",
  "q1":"बोर्ड पर: आधार {b} और x = {x}। y ज्ञात कीजिए, यानी {b} की वह घात जो x देती है।",
  "q2":"log{b} {x} ज्ञात कीजिए।",
  "q3":"यदि log 2 = 0.301 और log 3 = 0.477 है, तो log {n} ज्ञात कीजिए।",
  "q4":"तीव्रता {m2} का एक भूकंप और तीव्रता {m1} का दूसरा: पहले का कंपन (आयाम) कितने गुना बड़ा है?",
  "s4a":"तीव्रताओं का अंतर {d} है, और हर अंक × 10 है",
  "und.b":"आधार {b}","und.x":"x = {x}","und.db":"{d} dB","und.m":"तीव्रता {m}",
  "c.lin":"रैखिक पैमाना","c.log":"लघुगणकीय पैमाना"
 },
 te:{
   "sw.baseE":"e (ఒక ప్రత్యేక సంఖ్య, సుమారు 2.718)","sw.v1":"శాస్త్రవేత్తలు పెరిగే ఒక దాన్ని కొలుస్తారు: అది 3 నుంచి మొదలై x యొక్క ప్రతి అడుగుకు {base} తో గుణించబడుతుంది. కాబట్టి y = 3 × {bs} × {bs} × … (x సార్లు).","sw.v2":"<b>సంవర్గమానం</b> (log) ఘాతానికి వ్యతిరేకం: log 1,000 = 3, ఎందుకంటే 10 × 10 × 10 = 1,000. y యొక్క log తీసుకుంటే \"ప్రతి అడుగుకు గుణించు\" అనేది \"ప్రతి అడుగుకు కూడు\" గా మారుతుంది.","sw.v3":"x = {xv} వద్ద: y {q} {Y}, log y ≈ {ly}.","sw.v4":"ఎడమ గ్రాఫ్: బిందువులు నిటారుగా పైకి వంగుతాయి. కుడి గ్రాఫ్ (ఇది log y ని గీస్తుంది): అవే బిందువులు ఒక <b>సరళరేఖ</b> పై ఉంటాయి, అది x లో ప్రతి 1 అడుగుకు log {bs} {q} {lb} పైకి లేస్తుంది.","sw.v5":"ప్రయత్నించు: భూమిని మార్చు. కుడి రేఖ ఎక్కువ నిటారుగా లేదా చదునుగా మారుతుంది, కానీ సరళంగానే ఉంటుంది.","sw.st_quake":"ఒక భూకంపం రిక్టర్ స్కేలుపై తీవ్రత {y}. ప్రతి 1 అడుగు అంటే 10 రెట్లు ఎక్కువ కంపనం.","sw.st_sound":"ఒక ధ్వని {db} dB (డెసిబెల్‌లు: ధ్వని ఎంత బిగ్గరగా ఉంది). ప్రతి అదనపు 10 dB అంటే 10 రెట్లు ఎక్కువ ధ్వని శక్తి.","sw.st_ph":"ఒక ద్రవం pH {ph} (pH అది ఎంత ఆమ్లంగా ఉందో చెబుతుంది). ప్రతి 1 అడుగు అంటే 10 రెట్లు ఎక్కువ లేదా తక్కువ ఆమ్లం.","sw.st_half1":"బ్యాక్టీరియా లేదా డబ్బు మొత్తం {h} సారి సగమవుతుంది (అంటే {y} రెట్టింపులు). అది ఎంత పెద్దదవుతుంది?","sw.st_halfN":"బ్యాక్టీరియా లేదా డబ్బు మొత్తం {h} సార్లు సగమవుతుంది (అంటే {y} రెట్టింపులు). అది ఎంత పెద్దదవుతుంది?","sw.st_grow1":"బ్యాక్టీరియా లేదా డబ్బు మొత్తం {y} సారి రెట్టింపవుతుంది. అది ఎన్ని రెట్లు పెద్దదవుతుంది?","sw.st_growN":"బ్యాక్టీరియా లేదా డబ్బు మొత్తం {y} సార్లు రెట్టింపవుతుంది. అది ఎన్ని రెట్లు పెద్దదవుతుంది?","sw.other":"ఇప్పుడు భూమి {base}. బోర్డు అడుగుతుంది: {bs} యొక్క ఏ ఘాతం స్కేలుపై సంఖ్యను ఇస్తుంది?","sw.idea":"<b>సంవర్గమానం</b> (log) ఘాతానికి వ్యతిరేకం. ఇది అడుగుతుంది: ఒక సంఖ్యను చేరడానికి భూమిని దానితోనే ఎన్నిసార్లు గుణించాలి?","sw.neg":"రుణ ఘాతం అంటే భాగించడం: {bs} యొక్క ఘాతం {y} {eqA} 1 ÷ {inv} {eq} <b>{X}</b>. కాబట్టి {X} యొక్క log {y}.","sw.zero":"ఏ భూమి యొక్క ఘాతం 0 అయినా 1, కాబట్టి <b>1</b> యొక్క log 0.","sw.pos":"{bs} యొక్క ఘాతం {y} {eq} <b>{X}</b>. కాబట్టి భూమి {bs} లో {X} యొక్క log {y}.","sw.posP":"{bs} యొక్క ఘాతం {y} {eq} <b>{X}</b> ({prod}). కాబట్టి భూమి {bs} లో {X} యొక్క log {y}.","sw.o_quake":"కాబట్టి తీవ్రత {y} ఒక చిన్న ప్రామాణిక తరంగం కంటే {X} రెట్లు ఎక్కువగా కంపిస్తుంది. 1 పెరిగితే 10 రెట్లు ఎక్కువ కంపనం.","sw.o_sound":"కాబట్టి {db} dB మనం వినగలిగే అతి మెల్లని ధ్వని శక్తికి {X} రెట్లు.","sw.soundLow":"0 dB కంటే తక్కువైతే మనం దాన్ని అస్సలు వినలేం.","sw.soundLoud":"ఇంత పెద్ద ధ్వనులు వినికిడిని దెబ్బతీస్తాయి: చెవి రక్షణ వాడు.","sw.o_acid":"pH {ph} ఒక <b>ఆమ్లం</b>.","sw.o_base":"pH {ph} ఒక <b>క్షారం</b> (క్షార స్వభావం).","sw.o_neutral":"pH {ph} <b>తటస్థం</b>, శుద్ధ నీటిలా.","sw.phRange":"(నిజమైన ద్రవాలు దాదాపు ఎప్పుడూ pH 0, 14 మధ్య ఉంటాయి.)","sw.phSafe":"తెలియని ద్రవాలను ఇంట్లో ఎప్పుడూ రుచి చూడకు, పరీక్షించకు.","sw.o_grow":"కాబట్టి {y} రెట్టింపులు దాన్ని {X} రెట్లు పెద్దది చేస్తాయి. log రెట్టింపులను లెక్కిస్తుంది.","sw.o_growSmall":"కాబట్టి {y} రెట్టింపులు దాన్ని {X} రెట్లు చేస్తాయి (మొదటి కంటే చిన్నది). log రెట్టింపులను లెక్కిస్తుంది.","sw.step":"log స్కేలుపై ఇంకో అడుగు పైకి వెళ్తే {bs} తో గుణించబడుతుంది: {X} × {bs} {q} {x1}, log {y1} అవుతుంది.","sw.try":"ప్రయత్నించు: y ని 1 పెంచు. సంఖ్య {bs} రెట్లు పెద్దదవుతుంది.",
  "p.v":"దృశ్యం",
  "v.sl":"వాలు",
  "v.ic":"అంతరఖండం",
  "c.lin2":"సాధారణ అక్షాలు",
  "c.semi":"అర్ధ సంవర్గమాన అక్షాలు (log y)",
  "sl.t1":"దత్తాంశం y = 3 · {b}ˣ: x = {x} వద్ద y = {Y}, log y = {ly}. సాధారణ అక్షాలపై బిందువులు వేగంగా పైకి వంగుతాయి; అర్ధ సంవర్గమాన అక్షాలపై (x కి log y) అవి ఒక సరళరేఖపై ఉంటాయి.",
  "sl.t2":"సరళరేఖ ఎందుకు: log y = log 3 + x · log {b}. ఇది Y = c + m·x రేఖ; వాలు m = log {b} = {lb}, అంతరఖండం c = log 3 = 0.477.",
  "sl.t3":"వెనక్కి: అర్ధ సంవర్గమాన రేఖ నుండి వాలు m, అంతరఖండం c చదివితే b = 10ᵐ, a = 10ᶜ. దత్తాంశం (సూక్ష్మజీవులు, రేడియోధార్మిక గణనలు, పొదుపు) నిజంగా ఘాతీయంగా పెరుగుతోందో లేదో శాస్త్రవేత్తలు ఇలా పరీక్షిస్తారు.",
  "sl.q1":"బోర్డుపై y = 3 · {b}ˣ ను అర్ధ సంవర్గమాన అక్షాలపై గీశారు. x = {x} వద్ద log y, సరళరేఖ వాలు, అంతరఖండం కనుగొనండి.",
  "sl.a1":"log y = {ly}; వాలు = log {b} = {lb}; అంతరఖండం = log 3 = 0.477",
  "g1":"సంవర్గమాన నియమాలు: log(MN) = log M + log N, log(M ÷ N) = log M − log N, log(Mᵏ) = k log M. భూమి మార్పు: log_b x = log x ÷ log b, కాబట్టి log లేదా ln మాత్రమే ఉన్న కాలిక్యులేటర్ ఏ భూమికైనా విలువ కనుగొంటుంది (log₂ 8 = log 8 ÷ log 2 = 3).","g2":"అర్ధ-సంవర్గమాన గ్రాఫ్: x కి వ్యతిరేకంగా log y గీయండి. ఘాతాంక దత్తాంశం y = a·bˣ సరళరేఖ అవుతుంది, log y = log a + x log b, వాలు log b, అంతఃఖండం log a. బ్యాక్టీరియా, రేడియోధార్మికత, అంటువ్యాధులలో వాడతారు.","ql1":"సాధారణ సంవర్గమానాలతో భూమి మార్పు నియమం వాడి log₍{b}₎ {x} కనుగొనండి.","ql2":"x = 0, 1, 2, 3 వద్ద దత్తాంశం: y = {y}. log y తీసుకుని బిందువులు ఒక రేఖపై ఉన్నాయని సరిచూసి, నమూనా y = a·bˣ కనుగొనండి.","sl2":"log విలువలు ప్రతి అడుగుకు {s} పెరుగుతాయి (వాలు = log b), {c} (= log a) నుంచి మొదలు",
  "t6":"a·b^(ct) = d సాధించడం: రెండు వైపులా a తో భాగించి, రెండు వైపులా సంవర్గమానం తీసుకోండి; అప్పుడు c·t·log b = log(d ÷ a), కాబట్టి t = log(d ÷ a) ÷ (c·log b). సంవర్గమానం తెలియని దాన్ని ఘాతాంకం నుండి కిందికి తెస్తుంది.",
  "q6":"ఒక రాశి {a} × {b}^({c}t) గా పెరుగుతుంది, t ప్రమాణం {u}. అది {d} కి ఎప్పుడు చేరుతుంది? సంవర్గమానాలతో {a} × {b}^({c}t) = {d} సాధించండి.",
  "t5":"అవకలజాలు: d/dx(eˣ) = eˣ, d/dx(ln x) = 1/x, కాబట్టి d/dx(log_b x) = 1/(x · ln b). x = {x} వద్ద ఆధారం {b} గల వక్రం y = log x ప్రతి ఒక్క x యూనిట్‌కు {s} పెరుగుతుంది: x పెద్దదైతే వక్రం అంత చదునుగా ఉంటుంది.",
  "v.slope":"వాలు d/dx(log_b x)",
  "q5":"y = {a} ln x + {k} eˣ ను అవకలనం చేసి x = {x} వద్ద dy/dx కనుగొనండి.",
  "name":"సంవర్గమానాలు",
  "fsub":"సంవర్గమానం ఘాతాన్ని చెబుతుంది: 10³ = 1000 కాబట్టి log₁₀ 1000 = 3; ln ఆధారం e ≈ 2.718; log(a × b) = log a + log b",
  "idea":"సంవర్గమానం ఘాతానికి వ్యతిరేకం: ఒక సంఖ్యను చేరాలంటే ఆధారాన్ని ఎన్నిసార్లు గుణించాలో అడుగుతుంది. సంవర్గమాన స్కేలుపై సమాన అడుగులు సమాన గుణకారాలు, కాబట్టి చాలా పెద్ద వ్యాప్తి ఒకే గీతపై పడుతుంది.",
  "p.b":"b: ఆధారం","p.y":"y: సంవర్గమానం (ఘాతం)",
  "ex.quake":"🌋 భూకంపం (రిక్టర్ స్కేలు)","ex.sound":"🔊 శబ్ద స్థాయి (డెసిబెల్)","ex.ph":"🧪 ద్రవం pH","ex.growth":"📈 వృద్ధి: ఎన్నిసార్లు రెట్టింపు?",
  "v.mag":"పరిమాణం M","v.db":"శబ్ద స్థాయి","v.dbl":"రెట్టింపుల సంఖ్య","v.yrs":"ఏటా 10 % వద్ద సంవత్సరాలు",
  "t1":"సంవర్గమానం అడుగుతుంది: {b} యొక్క ఏ ఘాతం {x} ఇస్తుంది? ఇక్కడ {b} ఘాతం {y} = {x}, కాబట్టి సంవర్గమానం {y}.",
  "t2":"సంవర్గమాన స్కేలుపై ప్రతి 1 అడుగు {b}తో గుణిస్తుంది. సాధారణ (రేఖీయ) స్కేలుపై అవే అడుగులు పొడవవుతూ పోతాయి, చిన్న సంఖ్యలు 0 దగ్గర గుమిగూడతాయి.",
  "t3":"గుణిస్తే సంవర్గమానాలు కూడుతాయి: {x} × {b} = {x1}, దాని సంవర్గమానం {y} + 1 = {y1}.",
  "t4.quake":"పరిమాణం {y}: నేల సూచిక తరంగం కంటే {x} రెట్లు ఎక్కువ కదులుతుంది. ఒక అంకె పెరిగితే 10 రెట్లు కంపనం, దాదాపు 32 రెట్లు శక్తి.",
  "t4.sound":"{db} dB అంటే మనకు వినిపించే అతి మెల్లని శబ్దానికి {x} రెట్లు. ప్రతి +10 dB = 10 రెట్లు తీవ్రత. అడగండి: శబ్దం ఎక్కువ ఉండే చోట పనిచేసేవారు చెవి రక్షణ ఎందుకు వాడాలి?",
  "t4.ph":"pH = −log[H⁺] = {ph}. pH లో ఒక అడుగు = 10 రెట్లు ఎక్కువ లేదా తక్కువ హైడ్రోజన్ అయాన్లు. అడగండి: pH 3, pH 5 కంటే ఎన్ని రెట్లు ఎక్కువ ఆమ్లం?",
  "t4.growth":"{y} సార్లు రెట్టింపు అయితే మొత్తం {x} రెట్లు అవుతుంది. ఏటా 10 % వద్ద డబ్బు ప్రతి log 2 ÷ log 1.1 ≈ 7.3 ఏళ్లకు రెట్టింపు, కాబట్టి దాదాపు {yr} ఏళ్లు పడుతుంది.",
  "t4g":"అడగండి: ఆధారం {b} లో {x} సంవర్గమానం పెద్దదా, ఆధారం 10 లోనిదా? పెద్ద ఆధారానికి చిన్న ఘాతం సరిపోతుంది.",
  "q1":"బోర్డుపై: ఆధారం {b}, x = {x}. y కనుగొనండి, అంటే x రావడానికి {b} ఏ ఘాతానికి పెంచాలి.",
  "q2":"log{b} {x} కనుగొనండి.",
  "q3":"log 2 = 0.301, log 3 = 0.477 అయితే log {n} కనుగొనండి.",
  "q4":"పరిమాణం {m2} భూకంపం, పరిమాణం {m1} భూకంపం: మొదటిదాని కంపనం (కంపన పరిమితి) ఎన్ని రెట్లు పెద్దది?",
  "s4a":"పరిమాణాల తేడా {d}, ప్రతి అంకె × 10",
  "und.b":"ఆధారం {b}","und.x":"x = {x}","und.db":"{d} dB","und.m":"పరిమాణం {m}",
  "c.lin":"రేఖీయ స్కేలు","c.log":"సంవర్గమాన స్కేలు"
 },
 ta:{
   "sw.baseE":"e (ஒரு சிறப்பு எண், சுமார் 2.718)","sw.v1":"அறிவியலாளர்கள் வளரும் ஒன்றை அளக்கிறார்கள்: அது 3 இல் தொடங்கி x இன் ஒவ்வொரு படிக்கும் {base} ஆல் பெருக்கப்படுகிறது. எனவே y = 3 × {bs} × {bs} × … (x முறை).","sw.v2":"<b>மடக்கை</b> (log) என்பது அடுக்கின் எதிர்: log 1,000 = 3, ஏனெனில் 10 × 10 × 10 = 1,000. y இன் log எடுத்தால் \"ஒவ்வொரு படியும் பெருக்கு\" என்பது \"ஒவ்வொரு படியும் கூட்டு\" ஆக மாறுகிறது.","sw.v3":"x = {xv} இல்: y {q} {Y}, log y ≈ {ly}.","sw.v4":"இடது வரைபடம்: புள்ளிகள் செங்குத்தாக மேலே வளைகின்றன. வலது வரைபடம் (இது log y ஐ வரைகிறது): அதே புள்ளிகள் ஒரு <b>நேர்கோட்டில்</b> உள்ளன, அது x இல் ஒவ்வொரு 1 படிக்கும் log {bs} {q} {lb} உயர்கிறது.","sw.v5":"செய்து பார்: அடியை மாற்று. வலது கோடு அதிகச் செங்குத்தாகவோ தட்டையாகவோ ஆகிறது, ஆனால் நேராகவே இருக்கிறது.","sw.st_quake":"ஒரு நிலநடுக்கம் ரிக்டர் அளவுகோலில் {y} அளவு கொண்டது. ஒவ்வொரு 1 படியும் 10 மடங்கு அதிக அதிர்வு.","sw.st_sound":"ஒரு ஒலி {db} dB (டெசிபல்: ஒலி எவ்வளவு உரத்தது). ஒவ்வொரு கூடுதல் 10 dB உம் 10 மடங்கு அதிக ஒலி ஆற்றல்.","sw.st_ph":"ஒரு திரவத்தின் pH {ph} (pH அது எவ்வளவு அமிலத்தன்மை கொண்டது என்று சொல்கிறது). ஒவ்வொரு 1 படியும் 10 மடங்கு அதிக அல்லது குறைந்த அமிலம்.","sw.st_half1":"பாக்டீரியா அல்லது பணத்தின் அளவு {h} முறை பாதியாகிறது (அதாவது {y} இரட்டிப்புகள்). அது எவ்வளவு பெரியதாகிறது?","sw.st_halfN":"பாக்டீரியா அல்லது பணத்தின் அளவு {h} முறை பாதியாகிறது (அதாவது {y} இரட்டிப்புகள்). அது எவ்வளவு பெரியதாகிறது?","sw.st_grow1":"பாக்டீரியா அல்லது பணத்தின் அளவு {y} முறை இரட்டிப்பாகிறது. அது எத்தனை மடங்கு பெரியதாகிறது?","sw.st_growN":"பாக்டீரியா அல்லது பணத்தின் அளவு {y} முறை இரட்டிப்பாகிறது. அது எத்தனை மடங்கு பெரியதாகிறது?","sw.other":"இப்போது அடி {base}. பலகை கேட்கிறது: {bs} இன் எந்த அடுக்கு அளவுகோலில் உள்ள எண்ணைத் தரும்?","sw.idea":"<b>மடக்கை</b> (log) என்பது அடுக்கின் எதிர். அது கேட்கிறது: ஒரு எண்ணை அடைய அடியை அதனாலேயே எத்தனை முறை பெருக்க வேண்டும்?","sw.neg":"எதிர்மறை அடுக்கு என்றால் வகுத்தல்: {bs} இன் அடுக்கு {y} {eqA} 1 ÷ {inv} {eq} <b>{X}</b>. எனவே {X} இன் log {y}.","sw.zero":"எந்த அடியின் அடுக்கு 0 ஆனாலும் 1, எனவே <b>1</b> இன் log 0.","sw.pos":"{bs} இன் அடுக்கு {y} {eq} <b>{X}</b>. எனவே அடி {bs} இல் {X} இன் log {y}.","sw.posP":"{bs} இன் அடுக்கு {y} {eq} <b>{X}</b> ({prod}). எனவே அடி {bs} இல் {X} இன் log {y}.","sw.o_quake":"எனவே அளவு {y} ஒரு சிறிய குறிப்பு அலையை விட {X} மடங்கு அதிகம் அதிர்கிறது. 1 உயர்ந்தால் 10 மடங்கு அதிக அதிர்வு.","sw.o_sound":"எனவே {db} dB நாம் கேட்கக்கூடிய மிக மெல்லிய ஒலியின் ஆற்றலைப் போல {X} மடங்கு.","sw.soundLow":"0 dB க்குக் கீழே நம்மால் அதைக் கேட்கவே முடியாது.","sw.soundLoud":"இவ்வளவு உரத்த ஒலிகள் கேட்கும் திறனைச் சேதப்படுத்தும்: காது பாதுகாப்பு அணி.","sw.o_acid":"pH {ph} ஒரு <b>அமிலம்</b>.","sw.o_base":"pH {ph} ஒரு <b>காரம்</b> (காரத்தன்மை).","sw.o_neutral":"pH {ph} <b>நடுநிலை</b>, தூய நீர் போல.","sw.phRange":"(உண்மையான திரவங்கள் கிட்டத்தட்ட எப்போதும் pH 0 க்கும் 14 க்கும் இடையில் இருக்கும்.)","sw.phSafe":"தெரியாத திரவங்களை வீட்டில் ஒருபோதும் சுவைக்காதே, சோதிக்காதே.","sw.o_grow":"எனவே {y} இரட்டிப்புகள் அதை {X} மடங்கு பெரியதாக்குகின்றன. log இரட்டிப்புகளை எண்ணுகிறது.","sw.o_growSmall":"எனவே {y} இரட்டிப்புகள் அதை {X} மடங்காக்குகின்றன (தொடக்கத்தை விடச் சிறியது). log இரட்டிப்புகளை எண்ணுகிறது.","sw.step":"log அளவுகோலில் இன்னொரு படி மேலே சென்றால் {bs} ஆல் பெருக்கப்படும்: {X} × {bs} {q} {x1}, log {y1} ஆகிறது.","sw.try":"செய்து பார்: y ஐ 1 உயர்த்து. எண் {bs} மடங்கு பெரியதாகிறது.",
  "p.v":"காட்சி",
  "v.sl":"சாய்வு",
  "v.ic":"வெட்டுத்துண்டு",
  "c.lin2":"சாதாரண அச்சுகள்",
  "c.semi":"அரை மடக்கை அச்சுகள் (log y)",
  "sl.t1":"தரவு y = 3 · {b}ˣ: x = {x} இல் y = {Y}, log y = {ly}. சாதாரண அச்சுகளில் புள்ளிகள் வேகமாக மேல்நோக்கி வளைகின்றன; அரை மடக்கை அச்சுகளில் (x க்கு எதிராக log y) அவை ஒரு நேர்கோட்டில் அமைகின்றன.",
  "sl.t2":"ஏன் நேர்கோடு: log y = log 3 + x · log {b}. இது Y = c + m·x என்ற கோடு; சாய்வு m = log {b} = {lb}, வெட்டுத்துண்டு c = log 3 = 0.477.",
  "sl.t3":"திருப்பி: அரை மடக்கைக் கோட்டிலிருந்து சாய்வு m, வெட்டுத்துண்டு c படித்தால் b = 10ᵐ, a = 10ᶜ. தரவு (நுண்ணுயிரிகள், கதிரியக்க எண்ணிக்கை, சேமிப்பு) உண்மையில் அடுக்குக்குறியாக வளர்கிறதா என்று அறிவியலாளர்கள் இப்படிச் சோதிக்கின்றனர்.",
  "sl.q1":"பலகையில் y = 3 · {b}ˣ அரை மடக்கை அச்சுகளில் வரையப்பட்டுள்ளது. x = {x} இல் log y, நேர்கோட்டின் சாய்வு, வெட்டுத்துண்டு ஆகியவற்றைக் கண்டுபிடிக்கவும்.",
  "sl.a1":"log y = {ly}; சாய்வு = log {b} = {lb}; வெட்டுத்துண்டு = log 3 = 0.477",
  "g1":"மடக்கை விதிகள்: log(MN) = log M + log N, log(M ÷ N) = log M − log N, log(Mᵏ) = k log M. அடிமான மாற்றம்: log_b x = log x ÷ log b; எனவே log அல்லது ln மட்டும் உள்ள கணிப்பான் எந்த அடிமானத்தையும் காணும் (log₂ 8 = log 8 ÷ log 2 = 3).","g2":"அரை-மடக்கை வரைபடம்: x க்கு எதிராக log y வரையவும். அடுக்குக்குறித் தரவு y = a·bˣ நேர்கோடாகிறது, log y = log a + x log b, சாய்வு log b, வெட்டுத்துண்டு log a. பாக்டீரியா, கதிரியக்கம், கொள்ளைநோய் ஆகியவற்றில் பயன்படுகிறது.","ql1":"பொது மடக்கைகளுடன் அடிமான மாற்ற விதியைப் பயன்படுத்தி log₍{b}₎ {x} காண்க.","ql2":"x = 0, 1, 2, 3 இல் தரவு: y = {y}. log y எடுத்து, புள்ளிகள் ஒரு கோட்டில் உள்ளனவா எனச் சரிபார்த்து, மாதிரி y = a·bˣ காண்க.","sl2":"log மதிப்புகள் ஒவ்வொரு படியும் {s} கூடுகின்றன (சாய்வு = log b), {c} (= log a) இலிருந்து தொடங்கி",
  "t6":"a·b^(ct) = d ஐத் தீர்க்க: இருபுறமும் a ஆல் வகுத்து, இருபுறமும் மடக்கை எடுக்கவும்; அப்போது c·t·log b = log(d ÷ a), எனவே t = log(d ÷ a) ÷ (c·log b). மடக்கை தெரியாததை அடுக்கிலிருந்து கீழே இறக்குகிறது.",
  "q6":"ஒரு அளவு {a} × {b}^({c}t) ஆக வளர்கிறது, t இன் அலகு {u}. அது எப்போது {d} ஐ அடையும்? மடக்கைகள் மூலம் {a} × {b}^({c}t) = {d} ஐத் தீர்க்க.",
  "t5":"வகைக்கெழுக்கள்: d/dx(eˣ) = eˣ, d/dx(ln x) = 1/x, எனவே d/dx(log_b x) = 1/(x · ln b). x = {x} இல் அடிமானம் {b} உடைய வளைவு y = log x ஒவ்வொரு அலகு x க்கும் {s} உயர்கிறது: x பெரிதானால் வளைவு தட்டையாகும்.",
  "v.slope":"சாய்வு d/dx(log_b x)",
  "q5":"y = {a} ln x + {k} eˣ ஐ வகையிட்டு x = {x} இல் dy/dx காண்க.",
  "name":"மடக்கைகள்",
  "fsub":"மடக்கை அடுக்கைத் தரும்: 10³ = 1000 என்பதால் log₁₀ 1000 = 3; ln-இன் அடிமானம் e ≈ 2.718; log(a × b) = log a + log b",
  "idea":"மடக்கை என்பது அடுக்கின் எதிர்: ஓர் எண்ணை அடைய அடிமானத்தை எத்தனை முறை பெருக்க வேண்டும் எனக் கேட்கிறது. மடக்கை அளவுகோலில் சம அடிகள் சம பெருக்கல்கள்; எனவே மிகப் பெரிய வீச்சும் ஒரே கோட்டில் அடங்கும்.",
  "p.b":"b: அடிமானம்","p.y":"y: மடக்கை (அடுக்கு)",
  "ex.quake":"🌋 நிலநடுக்கம் (ரிக்டர் அளவுகோல்)","ex.sound":"🔊 ஒலி அளவு (டெசிபெல்)","ex.ph":"🧪 ஒரு திரவத்தின் pH","ex.growth":"📈 வளர்ச்சி: எத்தனை இரட்டிப்புகள்?",
  "v.mag":"அளவு M","v.db":"ஒலி அளவு","v.dbl":"இரட்டிப்புகளின் எண்ணிக்கை","v.yrs":"ஆண்டுக்கு 10 % இல் ஆண்டுகள்",
  "t1":"மடக்கை கேட்கிறது: {b}-இன் எந்த அடுக்கு {x} தரும்? இங்கு {b}-இன் அடுக்கு {y} = {x}; எனவே மடக்கை {y}.",
  "t2":"மடக்கை அளவுகோலில் ஒவ்வொரு 1 அடியும் {b}-ஆல் பெருக்குகிறது. நேரியல் அளவுகோலில் அதே அடிகள் நீண்டுகொண்டே போகும்; சிறிய எண்கள் 0 அருகே நெருங்கும்.",
  "t3":"பெருக்கினால் மடக்கைகள் கூடும்: {x} × {b} = {x1}, அதன் மடக்கை {y} + 1 = {y1}.",
  "t4.quake":"அளவு {y}: நிலம் குறிப்பு அலையை விட {x} மடங்கு அதிகம் அதிர்கிறது. ஒரு படி உயர்வு = 10 மடங்கு அதிர்வு, ஏறக்குறைய 32 மடங்கு ஆற்றல்.",
  "t4.sound":"{db} dB என்பது நாம் கேட்கும் மிக மெல்லிய ஒலியின் {x} மடங்கு. ஒவ்வொரு +10 dB = 10 மடங்கு செறிவு. கேளுங்கள்: இரைச்சலான இடங்களில் பணியாளர்கள் ஏன் காது பாதுகாப்பு அணிய வேண்டும்?",
  "t4.ph":"pH = −log[H⁺] = {ph}. pH-இல் ஒரு படி = 10 மடங்கு அதிக அல்லது குறைந்த ஹைட்ரஜன் அயனிகள். கேளுங்கள்: pH 3, pH 5-ஐ விட எத்தனை மடங்கு அதிக அமிலம்?",
  "t4.growth":"{y} இரட்டிப்புகள் தொகையை {x} மடங்காக்கும். ஆண்டுக்கு 10 % இல் பணம் ஒவ்வொரு log 2 ÷ log 1.1 ≈ 7.3 ஆண்டுகளில் இரட்டிப்பாகும்; எனவே ஏறக்குறைய {yr} ஆண்டுகள் ஆகும்.",
  "t4g":"கேளுங்கள்: அடிமானம் {b}-இல் {x}-இன் மடக்கை பெரியதா, அடிமானம் 10-இல் உள்ளதா? பெரிய அடிமானத்துக்குச் சிறிய அடுக்கு போதும்.",
  "q1":"பலகையில்: அடிமானம் {b}, x = {x}. y-ஐக் காண்க, அதாவது x கிடைக்க {b}-ஐ எந்த அடுக்குக்கு உயர்த்த வேண்டும்.",
  "q2":"log{b} {x} காண்க.",
  "q3":"log 2 = 0.301, log 3 = 0.477 எனில் log {n} காண்க.",
  "q4":"அளவு {m2} நிலநடுக்கம், அளவு {m1} நிலநடுக்கம்: முதலாவதின் அதிர்வு (வீச்சு) எத்தனை மடங்கு பெரியது?",
  "s4a":"அளவுகளின் வேறுபாடு {d}, ஒவ்வொரு படியும் × 10",
  "und.b":"அடிமானம் {b}","und.x":"x = {x}","und.db":"{d} dB","und.m":"அளவு {m}",
  "c.lin":"நேரியல் அளவுகோல்","c.log":"மடக்கை அளவுகோல்"
 },
 kn:{
   "sw.baseE":"e (ಒಂದು ವಿಶೇಷ ಸಂಖ್ಯೆ, ಸುಮಾರು 2.718)","sw.v1":"ವಿಜ್ಞಾನಿಗಳು ಬೆಳೆಯುವ ಒಂದನ್ನು ಅಳೆಯುತ್ತಾರೆ: ಅದು 3 ರಿಂದ ಆರಂಭವಾಗಿ x ನ ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ {base} ನಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ. ಆದ್ದರಿಂದ y = 3 × {bs} × {bs} × … (x ಬಾರಿ).","sw.v2":"<b>ಲಘುಗಣಕ</b> (log) ಘಾತದ ವಿರುದ್ಧ: log 1,000 = 3, ಏಕೆಂದರೆ 10 × 10 × 10 = 1,000. y ಯ log ತೆಗೆದುಕೊಂಡರೆ \"ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ ಗುಣಿಸು\" ಎಂಬುದು \"ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ ಕೂಡಿಸು\" ಆಗುತ್ತದೆ.","sw.v3":"x = {xv} ನಲ್ಲಿ: y {q} {Y}, ಮತ್ತು log y ≈ {ly}.","sw.v4":"ಎಡ ನಕ್ಷೆ: ಬಿಂದುಗಳು ಕಡಿದಾಗಿ ಮೇಲಕ್ಕೆ ಬಾಗುತ್ತವೆ. ಬಲ ನಕ್ಷೆ (ಇದು log y ಅನ್ನು ಚಿತ್ರಿಸುತ್ತದೆ): ಅದೇ ಬಿಂದುಗಳು ಒಂದು <b>ನೇರ ರೇಖೆ</b>ಯ ಮೇಲಿವೆ, ಅದು x ನಲ್ಲಿ ಪ್ರತಿ 1 ಹೆಜ್ಜೆಗೆ log {bs} {q} {lb} ಏರುತ್ತದೆ.","sw.v5":"ಮಾಡಿ ನೋಡು: ಆಧಾರವನ್ನು ಬದಲಿಸು. ಬಲ ರೇಖೆ ಹೆಚ್ಚು ಕಡಿದಾಗುತ್ತದೆ ಅಥವಾ ಚಪ್ಪಟೆಯಾಗುತ್ತದೆ, ಆದರೆ ನೇರವಾಗಿಯೇ ಇರುತ್ತದೆ.","sw.st_quake":"ಒಂದು ಭೂಕಂಪದ ತೀವ್ರತೆ ರಿಕ್ಟರ್ ಮಾಪಕದಲ್ಲಿ {y}. ಪ್ರತಿ 1 ಹೆಜ್ಜೆ ಎಂದರೆ 10 ಪಟ್ಟು ಹೆಚ್ಚು ಕಂಪನ.","sw.st_sound":"ಒಂದು ಧ್ವನಿ {db} dB (ಡೆಸಿಬೆಲ್: ಧ್ವನಿ ಎಷ್ಟು ಜೋರು). ಪ್ರತಿ ಹೆಚ್ಚುವರಿ 10 dB ಎಂದರೆ 10 ಪಟ್ಟು ಹೆಚ್ಚು ಧ್ವನಿ ಶಕ್ತಿ.","sw.st_ph":"ಒಂದು ದ್ರವದ pH {ph} (pH ಅದು ಎಷ್ಟು ಆಮ್ಲೀಯ ಎಂದು ಹೇಳುತ್ತದೆ). ಪ್ರತಿ 1 ಹೆಜ್ಜೆ ಎಂದರೆ 10 ಪಟ್ಟು ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಆಮ್ಲ.","sw.st_half1":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ಹಣದ ಪ್ರಮಾಣ {h} ಬಾರಿ ಅರ್ಧವಾಗುತ್ತದೆ (ಅಂದರೆ {y} ದ್ವಿಗುಣಗಳು). ಅದು ಎಷ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ?","sw.st_halfN":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ಹಣದ ಪ್ರಮಾಣ {h} ಬಾರಿ ಅರ್ಧವಾಗುತ್ತದೆ (ಅಂದರೆ {y} ದ್ವಿಗುಣಗಳು). ಅದು ಎಷ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ?","sw.st_grow1":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ಹಣದ ಪ್ರಮಾಣ {y} ಬಾರಿ ದ್ವಿಗುಣವಾಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ?","sw.st_growN":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ಹಣದ ಪ್ರಮಾಣ {y} ಬಾರಿ ದ್ವಿಗುಣವಾಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ?","sw.other":"ಈಗ ಆಧಾರ {base}. ಫಲಕ ಕೇಳುತ್ತದೆ: {bs} ನ ಯಾವ ಘಾತ ಮಾಪಕದ ಸಂಖ್ಯೆಯನ್ನು ಕೊಡುತ್ತದೆ?","sw.idea":"<b>ಲಘುಗಣಕ</b> (log) ಘಾತದ ವಿರುದ್ಧ. ಅದು ಕೇಳುತ್ತದೆ: ಒಂದು ಸಂಖ್ಯೆ ತಲುಪಲು ಆಧಾರವನ್ನು ಅದರಿಂದಲೇ ಎಷ್ಟು ಬಾರಿ ಗುಣಿಸಬೇಕು?","sw.neg":"ಋಣ ಘಾತ ಎಂದರೆ ಭಾಗಿಸುವುದು: {bs} ನ ಘಾತ {y} {eqA} 1 ÷ {inv} {eq} <b>{X}</b>. ಆದ್ದರಿಂದ {X} ನ log {y}.","sw.zero":"ಯಾವುದೇ ಆಧಾರದ ಘಾತ 0 ಆದರೆ 1, ಆದ್ದರಿಂದ <b>1</b> ರ log 0.","sw.pos":"{bs} ನ ಘಾತ {y} {eq} <b>{X}</b>. ಆದ್ದರಿಂದ ಆಧಾರ {bs} ನಲ್ಲಿ {X} ನ log {y}.","sw.posP":"{bs} ನ ಘಾತ {y} {eq} <b>{X}</b> ({prod}). ಆದ್ದರಿಂದ ಆಧಾರ {bs} ನಲ್ಲಿ {X} ನ log {y}.","sw.o_quake":"ಆದ್ದರಿಂದ ತೀವ್ರತೆ {y} ಒಂದು ಸಣ್ಣ ಉಲ್ಲೇಖ ಅಲೆಗಿಂತ {X} ಪಟ್ಟು ಹೆಚ್ಚು ಕಂಪಿಸುತ್ತದೆ. 1 ಏರಿದರೆ 10 ಪಟ್ಟು ಹೆಚ್ಚು ಕಂಪನ.","sw.o_sound":"ಆದ್ದರಿಂದ {db} dB ನಾವು ಕೇಳಬಲ್ಲ ಅತಿ ಮಂದ ಧ್ವನಿಯ ಶಕ್ತಿಯ {X} ಪಟ್ಟು.","sw.soundLow":"0 dB ಗಿಂತ ಕಡಿಮೆಯಾದರೆ ನಾವು ಅದನ್ನು ಕೇಳಲೇ ಆಗುವುದಿಲ್ಲ.","sw.soundLoud":"ಇಷ್ಟು ಜೋರಾದ ಧ್ವನಿಗಳು ಶ್ರವಣಕ್ಕೆ ಹಾನಿ ಮಾಡುತ್ತವೆ: ಕಿವಿ ರಕ್ಷಣೆ ಬಳಸು.","sw.o_acid":"pH {ph} ಒಂದು <b>ಆಮ್ಲ</b>.","sw.o_base":"pH {ph} ಒಂದು <b>ಪ್ರತ್ಯಾಮ್ಲ</b> (ಕ್ಷಾರೀಯ).","sw.o_neutral":"pH {ph} <b>ತಟಸ್ಥ</b>, ಶುದ್ಧ ನೀರಿನಂತೆ.","sw.phRange":"(ನಿಜವಾದ ದ್ರವಗಳು ಬಹುತೇಕ ಯಾವಾಗಲೂ pH 0 ಮತ್ತು 14 ರ ನಡುವೆ ಇರುತ್ತವೆ.)","sw.phSafe":"ಗೊತ್ತಿಲ್ಲದ ದ್ರವಗಳನ್ನು ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ರುಚಿ ನೋಡಬೇಡ, ಪರೀಕ್ಷಿಸಬೇಡ.","sw.o_grow":"ಆದ್ದರಿಂದ {y} ದ್ವಿಗುಣಗಳು ಅದನ್ನು {X} ಪಟ್ಟು ದೊಡ್ಡದಾಗಿಸುತ್ತವೆ. log ದ್ವಿಗುಣಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.o_growSmall":"ಆದ್ದರಿಂದ {y} ದ್ವಿಗುಣಗಳು ಅದನ್ನು {X} ಪಟ್ಟು ಮಾಡುತ್ತವೆ (ಆರಂಭಕ್ಕಿಂತ ಚಿಕ್ಕದು). log ದ್ವಿಗುಣಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.step":"log ಮಾಪಕದಲ್ಲಿ ಇನ್ನೊಂದು ಹೆಜ್ಜೆ ಮೇಲೆ ಹೋದರೆ {bs} ನಿಂದ ಗುಣಿಸಲ್ಪಡುತ್ತದೆ: {X} × {bs} {q} {x1}, log {y1} ಆಗುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: y ಅನ್ನು 1 ಏರಿಸು. ಸಂಖ್ಯೆ {bs} ಪಟ್ಟು ದೊಡ್ಡದಾಗುತ್ತದೆ.",
  "p.v":"ದೃಶ್ಯ",
  "v.sl":"ಇಳಿಜಾರು",
  "v.ic":"ಅಂತಃಖಂಡ",
  "c.lin2":"ಸಾಮಾನ್ಯ ಅಕ್ಷಗಳು",
  "c.semi":"ಅರೆ ಲಘುಗಣಕ ಅಕ್ಷಗಳು (log y)",
  "sl.t1":"ದತ್ತಾಂಶ y = 3 · {b}ˣ: x = {x} ನಲ್ಲಿ y = {Y}, log y = {ly}. ಸಾಮಾನ್ಯ ಅಕ್ಷಗಳಲ್ಲಿ ಬಿಂದುಗಳು ವೇಗವಾಗಿ ಮೇಲಕ್ಕೆ ಬಾಗುತ್ತವೆ; ಅರೆ ಲಘುಗಣಕ ಅಕ್ಷಗಳಲ್ಲಿ (x ಗೆ ಎದುರಾಗಿ log y) ಅವು ಒಂದು ಸರಳರೇಖೆಯ ಮೇಲೆ ಬರುತ್ತವೆ.",
  "sl.t2":"ಸರಳರೇಖೆ ಏಕೆ: log y = log 3 + x · log {b}. ಇದು Y = c + m·x ರೇಖೆ; ಇಳಿಜಾರು m = log {b} = {lb}, ಅಂತಃಖಂಡ c = log 3 = 0.477.",
  "sl.t3":"ಹಿಂದಕ್ಕೆ: ಅರೆ ಲಘುಗಣಕ ರೇಖೆಯಿಂದ ಇಳಿಜಾರು m ಮತ್ತು ಅಂತಃಖಂಡ c ಓದಿದರೆ b = 10ᵐ, a = 10ᶜ. ದತ್ತಾಂಶ (ಸೂಕ್ಷ್ಮಜೀವಿಗಳು, ವಿಕಿರಣಶೀಲ ಎಣಿಕೆ, ಉಳಿತಾಯ) ನಿಜವಾಗಿ ಘಾತೀಯವಾಗಿ ಬೆಳೆಯುತ್ತಿದೆಯೇ ಎಂದು ವಿಜ್ಞಾನಿಗಳು ಹೀಗೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "sl.q1":"ಫಲಕದಲ್ಲಿ y = 3 · {b}ˣ ಅನ್ನು ಅರೆ ಲಘುಗಣಕ ಅಕ್ಷಗಳ ಮೇಲೆ ಎಳೆಯಲಾಗಿದೆ. x = {x} ನಲ್ಲಿ log y, ಸರಳರೇಖೆಯ ಇಳಿಜಾರು ಮತ್ತು ಅಂತಃಖಂಡ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "sl.a1":"log y = {ly}; ಇಳಿಜಾರು = log {b} = {lb}; ಅಂತಃಖಂಡ = log 3 = 0.477",
  "g1":"ಲಾಗರಿದಮ್ ನಿಯಮಗಳು: log(MN) = log M + log N, log(M ÷ N) = log M − log N, log(Mᵏ) = k log M. ಆಧಾರ ಬದಲಾವಣೆ: log_b x = log x ÷ log b, ಆದ್ದರಿಂದ log ಅಥವಾ ln ಮಾತ್ರ ಇರುವ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಯಾವುದೇ ಆಧಾರದ ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಬಹುದು (log₂ 8 = log 8 ÷ log 2 = 3).","g2":"ಅರೆ-ಲಾಗ್ ನಕ್ಷೆ: x ಗೆ ವಿರುದ್ಧವಾಗಿ log y ಗುರುತಿಸಿ. ಘಾತೀಯ ದತ್ತಾಂಶ y = a·bˣ ಸರಳರೇಖೆಯಾಗುತ್ತದೆ, log y = log a + x log b, ಇಳಿಜಾರು log b, ಅಂತಃಖಂಡ log a. ಬ್ಯಾಕ್ಟೀರಿಯಾ, ವಿಕಿರಣಶೀಲತೆ, ಸಾಂಕ್ರಾಮಿಕ ರೋಗಗಳಲ್ಲಿ ಬಳಸುತ್ತಾರೆ.","ql1":"ಸಾಮಾನ್ಯ ಲಾಗರಿದಮ್‌ಗಳೊಂದಿಗೆ ಆಧಾರ ಬದಲಾವಣೆ ನಿಯಮ ಬಳಸಿ log₍{b}₎ {x} ಕಂಡುಹಿಡಿಯಿರಿ.","ql2":"x = 0, 1, 2, 3 ನಲ್ಲಿ ದತ್ತಾಂಶ: y = {y}. log y ತೆಗೆದುಕೊಂಡು ಬಿಂದುಗಳು ಒಂದು ರೇಖೆಯ ಮೇಲಿವೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ, ಮಾದರಿ y = a·bˣ ಕಂಡುಹಿಡಿಯಿರಿ.","sl2":"log ಮೌಲ್ಯಗಳು ಪ್ರತಿ ಹೆಜ್ಜೆಗೆ {s} ಹೆಚ್ಚುತ್ತವೆ (ಇಳಿಜಾರು = log b), {c} (= log a) ಯಿಂದ ಆರಂಭ",
  "t6":"a·b^(ct) = d ಬಿಡಿಸುವುದು: ಎರಡೂ ಕಡೆ a ಯಿಂದ ಭಾಗಿಸಿ, ಎರಡೂ ಕಡೆ ಲಘುಗಣಕ ತೆಗೆದುಕೊಳ್ಳಿ; ಆಗ c·t·log b = log(d ÷ a), ಆದ್ದರಿಂದ t = log(d ÷ a) ÷ (c·log b). ಲಘುಗಣಕವು ಅಜ್ಞಾತವನ್ನು ಘಾತಾಂಕದಿಂದ ಕೆಳಗೆ ತರುತ್ತದೆ.",
  "q6":"ಒಂದು ಪ್ರಮಾಣ {a} × {b}^({c}t) ಆಗಿ ಬೆಳೆಯುತ್ತದೆ, t ನ ಏಕಮಾನ {u}. ಅದು ಯಾವಾಗ {d} ತಲುಪುತ್ತದೆ? ಲಘುಗಣಕಗಳಿಂದ {a} × {b}^({c}t) = {d} ಬಿಡಿಸಿ.",
  "t5":"ಅವಕಲಜಗಳು: d/dx(eˣ) = eˣ ಮತ್ತು d/dx(ln x) = 1/x, ಆದ್ದರಿಂದ d/dx(log_b x) = 1/(x · ln b). x = {x} ನಲ್ಲಿ ಆಧಾರ {b} ಇರುವ ವಕ್ರ y = log x ಪ್ರತಿ ಒಂದು ಘಟಕ x ಗೆ {s} ಏರುತ್ತದೆ: x ದೊಡ್ಡದಾದಷ್ಟೂ ವಕ್ರ ಸಮತಟ್ಟಾಗುತ್ತದೆ.",
  "v.slope":"ಇಳಿಜಾರು d/dx(log_b x)",
  "q5":"y = {a} ln x + {k} eˣ ಅನ್ನು ಅವಕಲಿಸಿ x = {x} ನಲ್ಲಿ dy/dx ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಲಘುಗಣಕಗಳು",
  "fsub":"ಲಘುಗಣಕ ಘಾತವನ್ನು ತಿಳಿಸುತ್ತದೆ: 10³ = 1000 ಆದ್ದರಿಂದ log₁₀ 1000 = 3; ln ನ ಆಧಾರ e ≈ 2.718; log(a × b) = log a + log b",
  "idea":"ಲಘುಗಣಕ ಘಾತದ ವಿರುದ್ಧ: ಒಂದು ಸಂಖ್ಯೆಯನ್ನು ತಲುಪಲು ಆಧಾರವನ್ನು ಎಷ್ಟು ಬಾರಿ ಗುಣಿಸಬೇಕು ಎಂದು ಕೇಳುತ್ತದೆ. ಲಘುಗಣಕ ಮಾಪಕದಲ್ಲಿ ಸಮ ಹೆಜ್ಜೆಗಳು ಸಮ ಗುಣಾಕಾರಗಳು; ಆದ್ದರಿಂದ ಬಹಳ ದೊಡ್ಡ ವ್ಯಾಪ್ತಿಯೂ ಒಂದೇ ರೇಖೆಯಲ್ಲಿ ಹಿಡಿಯುತ್ತದೆ.",
  "p.b":"b: ಆಧಾರ","p.y":"y: ಲಘುಗಣಕ (ಘಾತ)",
  "ex.quake":"🌋 ಭೂಕಂಪ (ರಿಕ್ಟರ್ ಮಾಪಕ)","ex.sound":"🔊 ಶಬ್ದದ ಮಟ್ಟ (ಡೆಸಿಬೆಲ್)","ex.ph":"🧪 ದ್ರವದ pH","ex.growth":"📈 ಬೆಳವಣಿಗೆ: ಎಷ್ಟು ಬಾರಿ ದ್ವಿಗುಣ?",
  "v.mag":"ತೀವ್ರತೆ M","v.db":"ಶಬ್ದದ ಮಟ್ಟ","v.dbl":"ದ್ವಿಗುಣಗಳ ಸಂಖ್ಯೆ","v.yrs":"ವರ್ಷಕ್ಕೆ 10 % ನಲ್ಲಿ ವರ್ಷಗಳು",
  "t1":"ಲಘುಗಣಕ ಕೇಳುತ್ತದೆ: {b} ನ ಯಾವ ಘಾತ {x} ಕೊಡುತ್ತದೆ? ಇಲ್ಲಿ {b} ನ ಘಾತ {y} = {x}, ಆದ್ದರಿಂದ ಲಘುಗಣಕ {y}.",
  "t2":"ಲಘುಗಣಕ ಮಾಪಕದಲ್ಲಿ ಪ್ರತಿ 1 ಹೆಜ್ಜೆ {b} ಇಂದ ಗುಣಿಸುತ್ತದೆ. ರೇಖೀಯ ಮಾಪಕದಲ್ಲಿ ಅದೇ ಹೆಜ್ಜೆಗಳು ಉದ್ದವಾಗುತ್ತಾ ಹೋಗುತ್ತವೆ; ಚಿಕ್ಕ ಸಂಖ್ಯೆಗಳು 0 ಬಳಿ ಗುಂಪಾಗುತ್ತವೆ.",
  "t3":"ಗುಣಿಸಿದರೆ ಲಘುಗಣಕಗಳು ಕೂಡುತ್ತವೆ: {x} × {b} = {x1}, ಅದರ ಲಘುಗಣಕ {y} + 1 = {y1}.",
  "t4.quake":"ತೀವ್ರತೆ {y}: ನೆಲ ಉಲ್ಲೇಖ ತರಂಗಕ್ಕಿಂತ {x} ಪಟ್ಟು ಹೆಚ್ಚು ಅಲುಗಾಡುತ್ತದೆ. ಒಂದು ಅಂಕ ಏರಿದರೆ 10 ಪಟ್ಟು ಕಂಪನ, ಸುಮಾರು 32 ಪಟ್ಟು ಶಕ್ತಿ.",
  "t4.sound":"{db} dB ಎಂದರೆ ನಮಗೆ ಕೇಳುವ ಅತಿ ಮೆಲುವಾದ ಶಬ್ದದ {x} ಪಟ್ಟು. ಪ್ರತಿ +10 dB = 10 ಪಟ್ಟು ತೀವ್ರತೆ. ಕೇಳಿ: ಗದ್ದಲದ ಜಾಗದಲ್ಲಿ ಕೆಲಸ ಮಾಡುವವರು ಕಿವಿ ರಕ್ಷಣೆ ಏಕೆ ಧರಿಸಬೇಕು?",
  "t4.ph":"pH = −log[H⁺] = {ph}. pH ನ ಒಂದು ಹೆಜ್ಜೆ = 10 ಪಟ್ಟು ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಹೈಡ್ರೋಜನ್ ಅಯಾನುಗಳು. ಕೇಳಿ: pH 3, pH 5 ಕ್ಕಿಂತ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಆಮ್ಲೀಯ?",
  "t4.growth":"{y} ಬಾರಿ ದ್ವಿಗುಣವಾದರೆ ಮೊತ್ತ {x} ಪಟ್ಟು ಆಗುತ್ತದೆ. ವರ್ಷಕ್ಕೆ 10 % ನಲ್ಲಿ ಹಣ ಪ್ರತಿ log 2 ÷ log 1.1 ≈ 7.3 ವರ್ಷಕ್ಕೆ ದ್ವಿಗುಣ; ಆದ್ದರಿಂದ ಸುಮಾರು {yr} ವರ್ಷ ಬೇಕು.",
  "t4g":"ಕೇಳಿ: ಆಧಾರ {b} ನಲ್ಲಿ {x} ನ ಲಘುಗಣಕ ದೊಡ್ಡದೇ, ಆಧಾರ 10 ರಲ್ಲಿನದೇ? ದೊಡ್ಡ ಆಧಾರಕ್ಕೆ ಚಿಕ್ಕ ಘಾತ ಸಾಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಆಧಾರ {b}, x = {x}. y ಕಂಡುಹಿಡಿಯಿರಿ, ಅಂದರೆ x ಸಿಗಲು {b} ಅನ್ನು ಯಾವ ಘಾತಕ್ಕೆ ಏರಿಸಬೇಕು.",
  "q2":"log{b} {x} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"log 2 = 0.301, log 3 = 0.477 ಆದರೆ log {n} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ತೀವ್ರತೆ {m2} ನ ಭೂಕಂಪ ಮತ್ತು ತೀವ್ರತೆ {m1} ನ ಭೂಕಂಪ: ಮೊದಲನೆಯದರ ಕಂಪನ (ವೈಶಾಲ್ಯ) ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದು?",
  "s4a":"ತೀವ್ರತೆಗಳ ವ್ಯತ್ಯಾಸ {d}, ಪ್ರತಿ ಅಂಕ × 10",
  "und.b":"ಆಧಾರ {b}","und.x":"x = {x}","und.db":"{d} dB","und.m":"ತೀವ್ರತೆ {m}",
  "c.lin":"ರೇಖೀಯ ಮಾಪಕ","c.log":"ಲಘುಗಣಕ ಮಾಪಕ"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; logw = route boost; the other groups are read by parse()
kw:{
  en:{slw:["semi-log", "semilog", "semi log", "log-linear plot", "linearis", "lineariz"],law:["derivative of ln","derivative of log","derivative of e^x","d/dx ln","logarithm","log scale","logarithmic"],
    ex:{quake:["earthquake","richter","magnitude"],sound:["decibel scale","faintest sound","sound level"],ph:["ph scale","lemon juice","acidity"],growth:["doublings","doubling time","grows","times bigger","savings grow"]},
    param:{y:["log","power"]},
    logw:["logarithm","log scale","log base","natural log"],
    dbw:["db","decibel"],magw:["magnitude","richter"],dblw:["doubling"]},
  es:{slw:["semilogarítmic", "semilog", "linealiza"],law:["derivada del logaritmo","derivada de ln","logaritmo","escala logarítmica"],
    ex:{quake:["terremoto","sismo","richter","magnitud"],sound:["decibelios","nivel sonoro"],ph:["escala de ph","zumo de limón","acidez"],growth:["duplicaciones","crece","veces"]},
        logw:["logaritmo","escala logarítmica"],
    dbw:["db","decibel"],magw:["magnitud","richter"],dblw:["duplicacion"]},
  hi:{slw:["अर्ध-लघुगणकीय", "अर्ध लघुगणकीय"],law:["लघुगणक का अवकलज","लघुगणक","लघुगणकीय"],
    ex:{quake:["भूकंप","रिक्टर"],sound:["डेसिबल","ध्वनि स्तर"],ph:["नींबू","अम्लता"],growth:["कितनी बार दोगुना","गुना बढ़"]},
        logw:["लघुगणक"],
    dbw:["डेसिबल"],magw:["तीव्रता","रिक्टर"],dblw:["बार दोगुना"]},
  te:{slw:["అర్ధ సంవర్గమాన"],law:["సంవర్గమాన అవకలజ","సంవర్గమాన"],
    ex:{quake:["భూకంప","రిక్టర్"],sound:["డెసిబెల్","శబ్ద స్థాయి"],ph:["నిమ్మరసం","ఆమ్లత"],growth:["రెట్టింపులు","ఎన్నిసార్లు రెట్టింపు"]},
        logw:["సంవర్గమాన"],
    dbw:["డెసిబెల్"],magw:["పరిమాణం","రిక్టర్"],dblw:["రెట్టింపులు"]},
  ta:{slw:["அரை மடக்கை"],law:["மடக்கையின் வகைக்கெழு","மடக்கை"],
    ex:{quake:["நிலநடுக்க","ரிக்டர்"],sound:["டெசிபெல்","ஒலி அளவு"],ph:["எலுமிச்சை","அமிலத்தன்மை"],growth:["இரட்டிப்புகள்","மடங்கு வளர"]},
        logw:["மடக்கை"],
    dbw:["டெசிபெல்"],magw:["ரிக்டர்"],dblw:["இரட்டிப்புகள்"]},
  kn:{slw:["ಅರೆ ಲಘುಗಣಕ"],law:["ಲಘುಗಣಕದ ಅವಕಲಜ","ಲಘುಗಣಕ"],
    ex:{quake:["ಭೂಕಂಪ","ರಿಕ್ಟರ್"],sound:["ಡೆಸಿಬೆಲ್","ಶಬ್ದದ ಮಟ್ಟ"],ph:["ನಿಂಬೆ","ಆಮ್ಲೀಯತೆ"],growth:["ದ್ವಿಗುಣಗಳು","ಎಷ್ಟು ಬಾರಿ ದ್ವಿಗುಣ"]},
        logw:["ಲಘುಗಣಕ"],
    dbw:["ಡೆಸಿಬೆಲ್"],magw:["ತೀವ್ರತೆ","ರಿಕ್ಟರ್"],dblw:["ದ್ವಿಗುಣಗಳು"]}
}
});
})(window.TB);
