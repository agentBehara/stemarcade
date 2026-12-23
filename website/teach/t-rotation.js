// Torque & Moment of Inertia (τ = Iα) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='rotation', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const KS={door:1/3,top:0.3,fly:0.5,cycle:1,fan:1/3};
const B0='τ = Iα', UP='ω = ω₀ + αt', BRK='ω = ω₀ − αt', SEC=/(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|సెకండ్ల|வினாடி|நொடி|ಸೆಕೆಂಡ)(?![a-z²])/i;          // I = k·m·R²: door on a hinge, cone, solid disc, ring (rim)
const kOf=ex=>KS[ex&&ex.id]||0.5;
const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(Math.max(v,1e-9)))); return [1,2,2.5,5,10].map(f=>f*e).find(x=>x>=v)||10*e; };
// lengths in a prompt: R words (radius, width) or r words (hinge, axis) next to the number
const RW=['radius','wide','width','across','radio','ancho','त्रिज्या','चौड़','చౌడ','వ్యాసార్థ','వెడల్పు','ஆரம்','ஆரத்','அகல','ತ್ರಿಜ್ಯ','ಅಗಲ'];
const LW=['hinge','axis','axle','centre','center','handle','lever arm','bisagra','eje','centro','manija','कब्ज','धुरी','अक्ष','केंद्र','కీలు','అక్షం','కేంద్ర','ఇరుసు','கீல','அச்சு','மைய','ಕೀಲು','ಅಕ್ಷ','ಕೇಂದ್ರ'];
TB.topic({
id:ID, subj:'phy', ord:12.6, short:"τ = F·r = Iα",
hint:[],
route:[{re:'\\d\\s*(kg\\s*[·.]?\\s*m\\s*(²|\\^\\s*2|2\\b))|τ\\s*=\\s*i\\s*α|rad\\s*/\\s*s\\s*(²|\\^?\\s*2)', s:9},{kw:'rb', s:30}],   // inertia words beat Moments' "torque/door/hinge"
formula:'τ = F·r = I·α',
params:{ F:{l:'p.F',u:'N',min:1,max:2000,step:1,kind:'force'}, r:{l:'p.r',u:'m',min:0.01,max:3,step:0.01,kind:'length'},
         m:{l:'p.m',u:'kg',min:0.05,max:500,step:0.05,kind:'mass'}, R:{l:'p.R',u:'m',min:0.02,max:3,step:0.01,kind:'length'},
         md:{l:'p.md',choice:[B0,UP,BRK]}, w0:{l:'p.w0',u:'',min:0,max:500,step:0.5}, ts:{l:'p.ts',u:'s',min:0.1,max:120,step:0.1} },
examples:[
  {id:'door',set:{F:20,r:0.8,m:30,R:0.9,md:B0,w0:0,ts:2},ws:8},
  {id:'top',set:{F:5,r:0.01,m:0.1,R:0.04,md:B0,w0:0,ts:2},ws:2500},
  {id:'fly',set:{F:200,r:0.1,m:50,R:0.4,md:B0,w0:0,ts:2},ws:20},
  {id:'cycle',set:{F:300,r:0.04,m:1.5,R:0.34,md:B0,w0:0,ts:2},ws:200},
  {id:'fan',set:{F:2,r:0.05,m:3,R:0.6,md:BRK,w0:25,ts:60},ws:30}
],
calc(p){ return {tau:p.F*p.r}; },   // the rest depends on the example's shape factor: see full()
vals(p,r0,ex){ const r=this.full(p,ex); return [[tx('v.tau'),fmt(r.tau)+' N·m'],[tx('v.k'),fmt(r.k,2)+' ('+tx('k.'+ex.id)+')'],[tx('v.I'),fmt(r.I,r.I<0.01?6:3)+' kg·m²'],
  [tx('v.a'),fmt(r.a)+' '+tx('u.a')],[tx('v.w'),fmt(r.a)+' '+tx('u.w')],[tx('v.f'),fmt(r.a/(2*Math.PI))]]; },
full(p,ex){ const k=kOf(ex), tau=p.F*p.r, I=k*p.m*p.R*p.R, a=I>0?tau/I:0, md=p.md===UP?1:p.md===BRK?2:0, w0=+p.w0||0, ts=Math.max(+p.ts||0.1,0.1);
  const tstop=md===2&&a>0?w0/a:Infinity, te=Math.min(ts,tstop), we=md===2?Math.max(0,w0-a*te):w0+a*ts, th=md===2?w0*te-0.5*a*te*te:w0*ts+0.5*a*ts*ts;
  return {k,tau,I,a,md,w0,ts,te,tstop,we,th,n:th/(2*Math.PI),Wk:tau*th}; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,ex){ const r=this.full(p,ex), id=ex.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const F=fmt(p.F), rr=fmt(p.r), m=p.m<1?fmt(p.m*1000)+' g':fmt(p.m)+' kg', R=fmt(p.R), tau=fmt(r.tau), I=fmt(r.I,r.I<0.01?6:3), a=fmt(r.a);
  const w={F,rr,m,R,tau,I,a,eqT:eq(p.F*p.r,tau),k:fmt(r.k,2),kn:tx('k.'+id),mm:fmt(p.m),eqI:eq(pr(fmt(r.k,2))*p.m*p.R*p.R,I),eqA:eq(pr(tau)/pr(I),a),w0:fmt(r.w0),tstop:fmt(r.tstop),eqS:eq(pr(fmt(r.w0))/pr(a),fmt(r.tstop)),n:fmt(r.n),ts:fmt(r.ts),we:fmt(r.we),eqW:eq(pr(fmt(r.w0))+pr(a)*pr(fmt(r.ts)),fmt(r.we)),tps:fmt(r.a/(2*Math.PI))};
  out.push(S({door:'door',top:'top',fly:'fly',cycle:'cycle',fan:'fan'}[id]||'gen',w));
  out.push(S('idea'));
  out.push(S('calc',w));
  out.push(S(r.md===2?'rateDown':'rateUp',w));
  if(r.md===2) out.push(S(r.tstop<=r.ts?'stop':'still',w));
  else if(r.md===1) out.push(S('after',w));
  else out.push(S('one',w));
  if(id==='door'&&(p.r>p.R||p.F>1500)) out.push(S(p.r>p.R?'wiFar':'wiHard',w));
  out.push(S(id==='door'?'tryDoor':r.md===2?'tryStop':'try'));
  return out; },
talk(p,r0,ex){ const r=this.full(p,ex);
  return [tx('t1',{F:fmt(p.F),r:fmt(p.r),tau:fmt(r.tau)}), tx('t2',{k:fmt(r.k,2),m:fmt(p.m),R:fmt(p.R),I:fmt(r.I,r.I<0.01?6:3),a:fmt(r.a),w:fmt(r.a),f:fmt(r.a/(2*Math.PI))}),
    tx('t3',{half:fmt(r.tau/2),a2:fmt(r.a/2)}), tx('t4.'+(KS[ex.id]?ex.id:'fly'),{f:fmt(r.a/(2*Math.PI))}),
    tx('t5',{kg:fmt(Math.sqrt(r.k)*p.R,3),m:fmt(p.m)}), tx('t6',{w:fmt(r.a),E:fmt(0.5*r.I*r.a*r.a)}), tx('t7',{mR2:fmt(p.m*p.R*p.R,3)})]
    .concat(r.md===0?[tx('t8z')]:[tx(r.md===2?(r.tstop<=r.ts?'t8s':'t8b'):'t8',{w0:fmt(r.w0),a:fmt(r.a,3),t:fmt(r.ts),w:fmt(r.we),th:fmt(r.th),n:fmt(r.n),ts:fmt(r.tstop),W:fmt(r.Wk),tau:fmt(r.tau,3)})]); },
draw(c,W,H,p,r0,t,ex){
  const r=this.full(p,ex), done=t>=999, s=done?2:(t%4)/2, ink=THEME.ink, id=KS[ex.id]?ex.id:'fly';
  sky(c,W,H);
  const wEnd=clamp(1.5+2*Math.log10(1+r.a),1,9), th=r.md===2?(done?0.3:2.2*(s-0.25*s*s)):r.md===1?(done?0.3:1.2*s+0.25*wEnd*s*s):0.25*wEnd*s*s;   // drawn spin: speeds up steadily (constant α)
  const cx=290, cy=300, Rv=70+110*Math.sqrt(clamp(p.R/3,0,1)), rv=clamp(Rv*p.r/Math.max(p.R,0.01),8,215);
  if(id==='door'){
    // top view: wall, hinge, door swinging open
    const hx=110, hy=440, Lv=150+250*Math.sqrt(clamp(p.R/3,0,1)), rv=clamp(Lv*p.r/Math.max(p.R,0.01),8,Lv+40), ph=-clamp(th*0.35,0,1.4), dx=Math.cos(ph), dy=Math.sin(ph);
    c.fillStyle='#8d6e63'; c.fillRect(20,hy+8,hx-20,18); c.fillRect(hx+Lv+6,hy+8,Math.max(0,560-hx-Lv),18);
    c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(hx,hy,Lv,-1.45,0); c.stroke(); c.restore();
    c.save(); c.translate(hx,hy); c.rotate(ph); c.fillStyle='#a1662f'; c.fillRect(0,-9,Lv,18); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(Math.min(rv,Lv-6),-12,6,0,7); c.fill(); c.restore();
    c.fillStyle=ink; c.beginPath(); c.arc(hx,hy,9,0,7); c.fill(); label(c,tx('c.hinge'),hx,hy+50,ink,14);
    const px=hx+dx*rv, py=hy+dy*rv; arrow(c,px-dy*0,py,px+dy*80*1,py-dx*80,THEME.force);
    label(c,'F = '+fmt(p.F)+' N',px+dy*80+60,py-dx*80-14,THEME.force,15);
    c.save(); c.setLineDash([4,4]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(hx,hy+22); c.lineTo(hx+rv,hy+22); c.stroke(); c.restore();
    label(c,'r = '+fmt(p.r)+' m',hx+rv/2,hy+76,THEME.gold,14);
  } else {
    // face-on wheel: top (seen from above), flywheel, cycle wheel
    c.save(); c.translate(cx,cy);
    if(id==='top'){ const cols=['#e53935','#fdd835','#43a047','#1e88e5']; for(let i=0;i<8;i++){ c.fillStyle=cols[i%4]; c.beginPath(); c.moveTo(0,0); c.arc(0,0,Rv,th+i*Math.PI/4,th+(i+1)*Math.PI/4); c.closePath(); c.fill(); } c.fillStyle='#6d4c41'; c.beginPath(); c.arc(0,0,Math.max(6,Rv*0.12),0,7); c.fill(); }
    else if(id==='fly'){ c.fillStyle='#78909c'; c.beginPath(); c.arc(0,0,Rv,0,7); c.fill(); c.fillStyle='#546e7a'; c.beginPath(); c.arc(0,0,Rv*0.82,0,7); c.fill(); c.fillStyle=THEME.sky;
      for(let i=0;i<5;i++){ const a=th+i*1.2566; c.beginPath(); c.arc(Math.cos(a)*Rv*0.5,Math.sin(a)*Rv*0.5,Rv*0.14,0,7); c.fill(); } c.fillStyle='#37474f'; c.beginPath(); c.arc(0,0,Math.max(5,rv>Rv?10:rv),0,7); c.fill(); }
    else if(id==='fan'){ c.fillStyle='#a1887f'; for(let i=0;i<3;i++){ c.save(); c.rotate(th+i*2.094); c.beginPath(); c.ellipse(Rv*0.55,0,Rv*0.5,Rv*0.11,0,0,7); c.fill(); c.restore(); } c.fillStyle='#5d4037'; c.beginPath(); c.arc(0,0,Math.max(10,Rv*0.12),0,7); c.fill(); }
    else { c.strokeStyle='#212121'; c.lineWidth=12; c.beginPath(); c.arc(0,0,Rv,0,7); c.stroke(); c.strokeStyle='#b0bec5'; c.lineWidth=4; c.beginPath(); c.arc(0,0,Rv-9,0,7); c.stroke();
      c.lineWidth=1.5; c.strokeStyle='#cfd8dc'; for(let i=0;i<16;i++){ const a=th+i*Math.PI/8; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*(Rv-10),Math.sin(a)*(Rv-10)); c.stroke(); }
      c.fillStyle='#455a64'; c.beginPath(); c.arc(0,0,Math.max(6,Math.min(rv,Rv*0.9)),0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.setLineDash([3,3]); c.lineDashOffset=-th*20; c.beginPath(); c.arc(0,0,Math.max(6,Math.min(rv,Rv*0.9))+2,0,7); c.stroke(); c.setLineDash([]); }
    c.fillStyle=ink; c.beginPath(); c.arc(0,0,4,0,7); c.fill();
    c.restore();
    // lever arm and force (tangent, pointing up at distance r right of the axis)
    c.save(); c.setLineDash([5,4]); c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+rv,cy); c.stroke(); c.restore();
    label(c,'r = '+fmt(p.r)+' m',rv<70?cx+Rv+60:cx+rv/2,cy+22,THEME.gold,14);
    arrow(c,cx+rv,cy,cx+rv,cy-95,THEME.force); label(c,'F = '+fmt(p.F)+' N',cx+rv+12,cy-110,THEME.force,15,'left');
    label(c,'R = '+fmt(p.R)+' m',cx,cy+Rv+28>505?505:cy+Rv+28,ink,14);
    // turning arrow for α
    c.save(); c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,Math.min(Rv+22,240),-2.6,-1.9,false); c.stroke(); c.restore();
    const ea=-1.9, eR=Math.min(Rv+22,240); arrow(c,cx+Math.cos(ea-0.15)*eR,cy+Math.sin(ea-0.15)*eR,cx+Math.cos(ea+0.05)*eR,cy+Math.sin(ea+0.05)*eR,THEME.vel);
    label(c,tx('c.ex.'+id),cx,40+(id==='top'?0:0),ink,15);
  }
  if(r.md){ const gx=640, gw=270, gy=490, gh=230, wmax=Math.max(r.w0,r.we,1e-6)*1.1, T=r.ts, X=u=>gx+gw*clamp(u/T,0,1), Y=w=>gy-gh*clamp(w/wmax,0,1), k=done?1:clamp(s/2,0,1), tk=T*k;
    const wa=u=>r.md===2?Math.max(0,r.w0-r.a*u):r.w0+r.a*u;
    c.fillStyle=THEME.panel; rr(c,gx-46,gy-gh-44,gw+70,gh+84,12); c.fill();
    c.fillStyle='rgba(255,201,77,0.35)'; c.beginPath(); c.moveTo(X(0),gy); for(let j=0;j<=40;j++){ const u=tk*j/40; c.lineTo(X(u),Y(wa(u))); } c.lineTo(X(tk),gy); c.closePath(); c.fill();
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let j=0;j<=60;j++){ const u=T*j/60; j?c.lineTo(X(u),Y(wa(u))):c.moveTo(X(u),Y(wa(u))); } c.stroke();
    c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textBaseline='top'; c.textAlign='left'; c.fillText('0',gx-4,gy+6); c.textAlign='right'; c.fillText(fmt(T)+' s',gx+gw,gy+6); c.textAlign='center'; c.fillText(tx('c.time'),gx+gw/2,gy+6,150); c.restore();
    label(c,'ω ('+tx('u.w')+')',gx-40,gy-gh-24,THEME.muted,12,'left'); label(c,'θ = '+fmt(r.th)+' '+tx('u.r'),gx+gw/2,gy-26,THEME.gold,14);
    readout(c,[(r.md===2?'ω = ω₀ − αt = ':'ω = ω₀ + αt = ')+fmt(r.we)+' '+tx('u.w'),(r.md===2?'θ = ω₀t − ½αt² = ':'θ = ω₀t + ½αt² = ')+fmt(r.th)+' '+tx('u.r'),'n = θ ÷ 2π = '+fmt(r.n),'W = τθ = '+fmt(r.Wk)+' J'],W-360,12);
    return; }
  // ω–time graph: a straight line, slope α
  const gx=640, gw=270, gy=490, gh=230, ys=Math.max(ex.ws||10,0)>=2*r.a?(ex.ws||10):nice(2*r.a);
  c.fillStyle=THEME.panel; rr(c,gx-46,gy-gh-44,gw+70,gh+84,12); c.fill();
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  const X=u=>gx+gw*u/2, Y=w=>gy-gh*clamp(w/ys,0,1);
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(s),Y(r.a*s)); c.stroke();
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(s),Y(r.a*s),6,0,7); c.fill();
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textBaseline='top'; c.textAlign='left'; c.fillText('0',gx-4,gy+6); c.textAlign='right'; c.fillText('2 s',gx+gw,gy+6);
  c.textAlign='center'; c.fillText(tx('c.time'),gx+gw/2,gy+6,150); c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(ys),gx-6,gy-gh,40); c.restore();
  label(c,'ω ('+tx('u.w')+')',gx-40,gy-gh-24,THEME.muted,12,'left');
  label(c,'ω = '+fmt(r.a*s)+' '+tx('u.w'),gx+gw/2+10,gy-gh/2+(r.a*s>ys*0.5?50:-60),THEME.vel,14);
  readout(c,['τ = F × r = '+fmt(r.tau)+' N·m','I = k·m·R² = '+fmt(r.I,r.I<0.01?6:3)+' kg·m²','α = τ ÷ I = '+fmt(r.a)+' '+tx('u.a')],W-360,12);
},
problems(p,r0,ex){
  const r=this.full(p,ex);
  const curK=r.md?{from:true,q:tx(r.md===2?'q1b':'q1u',{F:fmt(p.F),r:fmt(p.r),I:fmt(r.I,r.I<0.01?6:3),w0:fmt(r.w0),t:fmt(r.ts)}),steps:[`α = τ ÷ I = ${fmt(r.tau,3)} ÷ ${fmt(r.I,r.I<0.01?6:3)} = ${fmt(r.a,3)} ${tx('u.a')}`,(r.md===2?`ω = ω₀ − αt = ${fmt(r.w0)} − ${fmt(r.a,3)} × ${fmt(r.te)}`:`ω = ω₀ + αt = ${fmt(r.w0)} + ${fmt(r.a,3)} × ${fmt(r.ts)}`),(r.md===2?`θ = ω₀t − ½αt² = ${fmt(r.th)} ${tx('u.r')}`:`θ = ω₀t + ½αt² = ${fmt(r.th)} ${tx('u.r')}`)],ans:`ω = ${fmt(r.we)} ${tx('u.w')} · n = ${fmt(r.n)} · W = τθ = ${fmt(r.Wk)} J`}:null;
  const cur0={from:true,q:tx('q1',{F:fmt(p.F),r:fmt(p.r),m:fmt(p.m),R:fmt(p.R),k:fmt(r.k,2)}),steps:[`τ = F × r = ${fmt(p.F)} × ${fmt(p.r)} = ${fmt(r.tau)} N·m`,`I = k·m·R² = ${fmt(r.k,2)} × ${fmt(p.m)} × ${fmt(p.R)}² = ${fmt(r.I,r.I<0.01?6:3)} kg·m²`,`α = τ ÷ I = ${fmt(r.tau)} ÷ ${fmt(r.I,r.I<0.01?6:3)}`],ans:'α = '+fmt(r.a)+' '+tx('u.a')};
  const cur=curK||cur0;
  const L2=pick([0.2,0.25,0.3,0.4]), F2=pick([40,50,60,80,100]);
  const q2={q:tx('q2',{L:L2,F:F2}),steps:[tx('s2'),`τ = ${F2} × ${L2}`],ans:`τ = ${fmt(F2*L2)} N·m`};
  const m3=pick([2,4,8]), R3=pick([0.5,1]), t3=pick([1,2,4,6]), I3=0.5*m3*R3*R3;
  const q3={q:tx('q3',{m:m3,R:R3,tau:t3}),steps:[`I = ½ × ${m3} × ${R3}² = ${fmt(I3)} kg·m²`,`α = τ ÷ I = ${t3} ÷ ${fmt(I3)}`],ans:'α = '+fmt(t3/I3)+' '+tx('u.a')};
  const I4=pick([0.5,2,4,10]), a4=pick([3,5,6,10]);
  const q4={q:tx('q4',{I:I4,a:a4}),steps:[tx('s4'),`τ = ${I4} × ${a4}`],ans:`τ = ${fmt(I4*a4)} N·m`};
  const [m5,k5]=pick([[20,0.3],[50,0.4],[10,0.5],[80,0.25]]), I5=m5*k5*k5;
  const q5={q:tx('q5',{m:m5,I:fmt(I5)}),steps:['I = M k² → k = √(I ÷ M)',`k = √(${fmt(I5)} ÷ ${m5})`],ans:`k = ${fmt(k5)} m`};
  const M6=pick([1,2,3,6]), L6=pick([1,2,3]);
  const q6={q:tx('q6',{M:M6,L:L6}),steps:[`I = I_cm + M d², d = L ÷ 2 = ${fmt(L6/2)} m`,`I = ${M6} × ${L6}² ÷ 12 + ${M6} × ${fmt(L6/2)}² = ${fmt(M6*L6*L6/12,3)} + ${fmt(M6*L6*L6/4,3)}`],ans:`I = ML² ÷ 3 = ${fmt(M6*L6*L6/3,3)} kg·m²`};
  const I7=pick([0.5,1,2,4]), n7=pick([5,10,20]), w7=2*Math.PI*n7;
  const q7={q:tx('q7',{I:I7,n:n7}),steps:[`ω = 2πn = 2π × ${n7} = ${fmt(w7)} ${tx('u.w')}`,`KE = ½Iω² = ½ × ${I7} × ${fmt(w7)}²`],ans:`KE = ${fmt(0.5*I7*w7*w7)} J`};
  const a8=pick([2,4,5,10]), t8=pick([2,3,4,6]), tau8=pick([5,8,10,20]), th8=0.5*a8*t8*t8;
  const q8={q:tx('q8',{a:a8,t:t8,tau:tau8}),steps:[`θ = ½αt² = ½ × ${a8} × ${t8}² = ${fmt(th8)} ${tx('u.r')}`,`n = θ ÷ 2π = ${fmt(th8/(2*Math.PI))}`,`W = τθ = ${tau8} × ${fmt(th8)}`],ans:`n = ${fmt(th8/(2*Math.PI))} · W = ${fmt(tau8*th8)} J`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
pickEx(x){ const K=this.KW||{}, q=x.q, h=l=>(l||[]).some(w=>q.includes(w)); return h(K.xfan)?this.examples[4]:h(K.xdoor)?this.examples[0]:h(K.xtop)?this.examples[1]:h(K.xfly)?this.examples[2]:h(K.xcycle)?this.examples[3]:null; },
parse(q,nums,setP,x){
  const KW=x.KW||{}; if(x.has(q,KW.brk||[])) setP('md',BRK,tx('und.brk')); else if(x.has(q,KW.up||[])) setP('md',UP,tx('und.up'));
  const W0=/(\d+(?:\.\d+)?)\s*rad\s*\/\s*s(?!\s*(²|\^|2))/.exec(q), RPM=/(\d+(?:\.\d+)?)\s*(rpm|आरपीएम)/.exec(q);
  if(W0){ setP('w0',+W0[1]); nums.filter(n=>n.v===+W0[1]&&!n.kind).forEach(n=>n.kind='used'); }
  else if(RPM){ const w=+RPM[1]*2*Math.PI/60; setP('w0',w,'ω₀ = '+RPM[1]+' rpm = '+fmt(w)+' '+tx('u.w')); nums.filter(n=>n.v===+RPM[1]&&!n.kind).forEach(n=>n.kind='used'); }
  const sm=SEC.exec(x.raw); if(sm){ setP('ts',+sm[1]); nums.filter(n=>n.at===sm.index&&!n.kind).forEach(n=>n.kind='used'); }
  const f=x.byKind('force'); if(f[0]) setP('F',f[0].v*f[0].f);
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f);
  // lengths: metres, or cm (the shared parser leaves "cm" without a unit)
  const raw=x.raw.toLowerCase(), all=nums.slice().sort((a,b)=>a.at-b.at), L=[];
  all.forEach((n,i)=>{ const after=raw.slice(n.at+String(n.v).length).replace(/^\s+/,''); let v=null;
    if(n.kind==='length') v=n.v*n.f; else if(!n.kind&&/^(cm|सेमी|సెం|செ\.?மீ|ಸೆಂ|cent)/.test(after)){ v=n.v/100; n.kind='used'; }
    if(v==null) return; const prev=i?all[i-1].at+String(all[i-1].v).length:0, nxt=i<all.length-1?all[i+1].at:raw.length;
    const before=raw.slice(prev,n.at), aft=raw.slice(n.at,nxt), isR=s=>RW.some(w=>s.includes(w)), isL=s=>LW.some(w=>s.includes(w));
    L.push({v,w:isR(before)?'R':isL(before)?'r':isR(aft)?'R':isL(aft)?'r':''}); });
  let gotr=false, gotR=false;
  L.forEach(o=>{ if(o.w==='R'&&!gotR){ setP('R',o.v); gotR=true; } else if(o.w==='r'&&!gotr){ setP('r',o.v); gotr=true; } });
  L.filter(o=>!o.w).forEach(o=>{ if(!gotr){ setP('r',o.v); gotr=true; } else if(!gotR){ setP('R',o.v); gotR=true; } });
},
tests:[
  ["en", "ceiling fan switched off at 25 rad/s slows down: friction torque 2 N at 0.05 m, blades 3 kg, 0.6 m radius, after 60 s", "fan", {"F": 2, "r": 0.05, "m": 3, "R": 0.6, "w0": 25, "ts": 60, "md": "ω = ω₀ − αt"}],
  ["en", "flywheel of 50 kg and radius 0.4 m spins up from 10 rad/s with a torque from 200 N at 0.1 m for 3 s: angle turned", "fly", {"m": 50, "R": 0.4, "w0": 10, "ts": 3, "md": "ω = ω₀ + αt"}],
  ["es", "ventilador de techo apagado a 25 rad/s frena: fricción de 2 N a 0.05 m, aspas de 3 kg y radio 0.6 m", "fan", {"F": 2, "m": 3, "w0": 25, "md": "ω = ω₀ − αt"}],
  ["hi", "बंद करने के बाद धीमा होता छत का पंखा, 25 rad/s, घर्षण 2 न्यूटन, पंखुड़ियाँ 3 किलो", "fan", {"F": 2, "m": 3, "w0": 25}],
  ["te", "స్విచ్ ఆపాక నెమ్మదించే సీలింగ్ ఫ్యాన్, 25 rad/s, ఘర్షణ 2 న్యూటన్, రెక్కలు 3 కిలోలు", "fan", {"F": 2, "m": 3, "w0": 25}],
  ["ta", "அணைத்த பின் மெதுவாகும் கூரை மின்விசிறி, 25 rad/s, உராய்வு 2 நியூட்டன், இறக்கைகள் 3 கிலோ", "fan", {"F": 2, "m": 3, "w0": 25}],
  ["kn", "ಸ್ವಿಚ್ ಆರಿಸಿದ ನಂತರ ನಿಧಾನವಾಗುವ ಸೀಲಿಂಗ್ ಫ್ಯಾನ್, 25 rad/s, ಘರ್ಷಣೆ 2 ನ್ಯೂಟನ್, ರೆಕ್ಕೆಗಳು 3 ಕಿಲೋ", "fan", {"F": 2, "m": 3, "w0": 25}],
  ["en","moment of inertia of a heavy door: 30 kg, 0.9 m wide, pushed with 20 N at 0.8 m from the hinge","door",{"F":20,"r":0.8,"m":30,"R":0.9}],
  ["en","angular acceleration of a spinning top 0.1 kg, radius 0.04 m, string pulled with 5 N at 0.01 m","top",{"F":5,"r":0.01,"m":0.1,"R":0.04}],
  ["en","flywheel of 50 kg and radius 0.4 m, a torque from 200 N at 0.1 m: how fast does it speed up?","fly",{"F":200,"r":0.1,"m":50,"R":0.4}],
  ["en","bicycle wheel rim 1.5 kg, radius 0.34 m, chain pulls the sprocket with 300 N at 4 cm: angular acceleration","cycle",{"F":300,"r":0.04,"m":1.5,"R":0.34}],
  ["en","τ = Iα for a heavy door pushed with 40 N","door",{"F":40}],
  ["es","momento de inercia de una rueda de bicicleta de 1.5 kg y radio 0.34 m, la cadena tira con 300 N","cycle",{"F":300,"m":1.5,"R":0.34}],
  ["es","aceleración angular de un volante de inercia de 50 kg","fly",{"m":50}],
  ["hi","भारी दरवाज़े का जड़त्व आघूर्ण: 30 किलो, चौड़ाई 0.9 मीटर, कब्ज़े से 0.8 मीटर पर 20 न्यूटन बल","door",{"F":20,"r":0.8,"m":30,"R":0.9}],
  ["te","బొంగరం జడత్వ భ్రామకం, ద్రవ్యరాశి 0.1 కిలో, దారం 5 న్యూటన్ బలంతో లాగారు","top",{"F":5,"m":0.1}],
  ["ta","50 கிலோ சுழல் சக்கரம், ஆரம் 0.4 மீட்டர், நிலைமத் திருப்புத்திறன் மற்றும் கோண முடுக்கம்","fly",{"m":50,"R":0.4}],
  ["kn","ಸೈಕಲ್ ಚಕ್ರ 1.5 ಕಿಲೋ, ತ್ರಿಜ್ಯ 0.34 ಮೀಟರ್, ಜಡತ್ವದ ಭ್ರಾಮಕ ಮತ್ತು ಕೋನೀಯ ವೇಗೋತ್ಕರ್ಷ","cycle",{"m":1.5,"R":0.34}]
],
i18n:{
 en:{
   "sw.door":"You push a {m} door, {R} m wide, with {F} N (newtons: how hard you push), {rr} m from the hinge.","sw.top":"A string pulls with {F} N (newtons) on a top's stem, {rr} m from its middle. The top is {m}, {R} m from middle to edge.","sw.fly":"A {m} flywheel, {R} m from middle to rim, is pushed with {F} N (newtons) at {rr} m from its axle.","sw.cycle":"The chain pulls with {F} N (newtons) on the sprocket, {rr} m from the axle of a {m} wheel of radius {R} m.","sw.fan":"After switch-off, friction of {F} N (newtons) acts {rr} m from the middle of a {m} fan with {R} m blades.","sw.gen":"A force of {F} N acts {rr} m from the axis of a {m} body, {R} m in size.","sw.idea":"A <b>torque</b> is a turning push: force × distance from the turning point. A body's <b>moment of inertia</b> says how hard it is to spin: more mass, or mass further out, makes it harder. Spin-up rate = torque ÷ moment of inertia.","sw.calc":"Torque = {F} × {rr} {eqT} <b>{tau} N·m</b> (newton-metres). Moment of inertia = {k} (shape factor: {kn}) × {mm} × {R} × {R} {eqI} {I} kg·m².","sw.rateUp":"Spin-up rate = {tau} ÷ {I} {eqA} <b>{a} radians per second, every second</b> (1 turn = 6.28 radians).","sw.rateDown":"Slow-down rate = {tau} ÷ {I} {eqA} <b>{a} radians per second, every second</b> (1 turn = 6.28 radians).","sw.stop":"Here it is a slow-down: starting at {w0} rad/s, it stops after {w0} ÷ {a} {eqS} <b>{tstop} s</b>, turning about {n} times on the way.","sw.still":"Here it is a slow-down: starting at {w0} rad/s, after {ts} s it still spins at {we} rad/s, having turned about {n} times.","sw.after":"Starting at {w0} rad/s, after {ts} s it spins at {w0} + {a} × {ts} {eqW} <b>{we} rad/s</b>, having turned about {n} times.","sw.one":"So after 1 second it spins at {a} rad/s, about {tps} turns per second.","sw.wiFar":"Pushing {rr} m from the hinge, beyond the door's {R} m edge, is just a what-if.","sw.wiHard":"No person can push that hard (about 1,500 N at most): just a what-if.","sw.tryDoor":"Try it: push nearer the hinge (smaller lever arm r) and watch the door swing open more slowly.","sw.tryStop":"Try it: make the force F smaller and watch it take longer to stop.","sw.try":"Try it: make the radius R twice as big and watch the spin-up rate drop to a quarter.",
  "p.md":"what is asked","p.w0":"starting angular speed ω₀ (rad/s)","p.ts":"time t","ex.fan":"🌀 Ceiling fan slowing down after switch-off","k.fan":"three blades (rods)","c.ex.fan":"ceiling fan seen from below","t4.fan":"Switched off, the fan's bearing friction gives a small steady torque against the motion, so ω falls in a straight line and the blades still make many turns before stopping.","t8":"Rotational kinematics, like s = ut + ½at²: ω = ω₀ + αt = {w0} + {a} × {t} = {w} rad/s and θ = ω₀t + ½αt² = {th} rad = {n} turns. The torque does work W = τθ = {W} J, which equals the gain in ½Iω².","t8b":"Slowing down: α = {a} rad/s² against the spin. After {t} s, ω = ω₀ − αt = {w} rad/s and it has turned θ = {th} rad = {n} turns. The braking torque has taken W = τθ = {W} J of rotational KE.","t8s":"It stops at t = ω₀ ÷ α = {ts} s, after turning θ = ω₀² ÷ (2α) = {th} rad = {n} turns. The friction torque {tau} N·m did W = τθ = {W} J, all of the starting ½Iω₀².","t8z":"Choose ω = ω₀ + αt or ω = ω₀ − αt to use the rotational equations of motion (angle turned, revolutions, and work W = τθ).","q1u":"On the board: a torque from {F} N at {r} m acts on a wheel with I = {I} kg·m², spinning at {w0} rad/s. Find ω after {t} s, the number of turns, and the work done by the torque.","q1b":"On the board: a braking torque from {F} N at {r} m acts on a wheel with I = {I} kg·m², spinning at {w0} rad/s. Find ω after {t} s (or when it stops), the turns made, and the work done by the brake.","q8":"A grinding wheel starts from rest with α = {a} rad/s² for {t} s, driven by a torque of {tau} N·m. How many revolutions does it make, and how much work does the torque do?","u.r":"rad","und.brk":"slowing down: ω = ω₀ − αt","und.up":"speeding up: ω = ω₀ + αt",
  "t5":"Radius of gyration: I = M k² with k = √(I ÷ M) = {kg} m. Putting all {m} kg in a thin ring of radius {kg} m would give the same moment of inertia.",
  "t6":"Rotational kinetic energy: after 1 s, ω = {w} rad/s and KE = ½Iω² = {E} J. That is exactly the work done by the torque, τ × angle turned.",
  "t7":"Axis theorems: parallel axes I = I_cm + Md² (moving this axis out by R would add mR² = {mR2} kg·m²); perpendicular axes for a flat body I_z = I_x + I_y, so a ring or disc about a diameter has half its I about the central axis.",
  "q5":"A flywheel of mass {m} kg has a moment of inertia of {I} kg·m². Find its radius of gyration.",
  "q6":"A uniform rod of mass {M} kg and length {L} m has I = ML² ÷ 12 about its centre. Use the parallel-axis theorem to find I about one end.",
  "q7":"A flywheel with I = {I} kg·m² spins at {n} turns per second. Find its rotational kinetic energy.",
  "name":"Torque & Moment of Inertia",
  "fsub":"a force F at distance r from the axis gives torque τ = F·r; the moment of inertia I = k·m·R² resists turning, so α = τ ÷ I",
  "idea":"Torque is the turning effect of a force. The same torque spins a light, small object fast but a heavy, wide one slowly: mass far from the axis is harder to turn. That resistance is the moment of inertia.",
  "p.F":"force F","p.r":"lever arm r (distance from the axis)","p.m":"mass m","p.R":"radius or width R",
  "ex.door":"🚪 Opening a heavy door","ex.top":"🌀 Spinning a top","ex.fly":"⚙️ Flywheel in a machine","ex.cycle":"🚲 Cycle wheel and axle",
  "v.tau":"torque τ = F × r","v.k":"shape factor k","v.I":"moment of inertia I = k·m·R²","v.a":"angular acceleration α","v.w":"spin after 1 s, ω","v.f":"turns per second after 1 s",
  "u.a":"rad/s²","u.w":"rad/s",
  "k.door":"door on a hinge","k.top":"cone","k.fly":"solid disc","k.cycle":"ring (rim)",
  "t1":"Torque τ = F × r = {F} N × {r} m = {tau} N·m.",
  "t2":"Moment of inertia I = {k} × {m} × {R}² = {I} kg·m², so α = τ ÷ I = {a} rad/s². After 1 s it turns at {w} rad/s, about {f} turns per second.",
  "t3":"Ask: what if you push at half the distance from the axis? The torque halves to {half} N·m, and α halves to {a2} rad/s².",
  "t4.door":"Pushing a heavy door near its hinge feels almost impossible: the lever arm is tiny. That is why the handle is on the far edge.",
  "t4.top":"The string is wound on a thin stem, so the lever arm is tiny, but the top's I is tiny too: a light pull gives about {f} turns per second after 1 s.",
  "t4.fly":"A flywheel is made heavy and wide on purpose: its large I keeps a machine turning smoothly between pushes, as in a sewing machine, a potter's wheel or an engine.",
  "t4.cycle":"The chain pulls on a small sprocket: a short lever arm. A light rim (small I) speeds up easily, which is why racing wheels have light rims.",
  "q1":"On the board: a force of {F} N acts {r} m from the axis. Mass {m} kg, R = {R} m, shape factor k = {k}. Find the angular acceleration α.",
  "q2":"A spanner {L} m long is pushed with {F} N at its end, at right angles. What torque does it give?",
  "s2":"Torque = force × perpendicular distance from the axis",
  "q3":"A solid disc (I = ½mR²) has mass {m} kg and radius {R} m. A torque of {tau} N·m acts on it. Find its angular acceleration.",
  "q4":"A wheel has I = {I} kg·m². It must speed up with α = {a} rad/s². What torque is needed?",
  "s4":"τ = I × α",
  "c.hinge":"hinge","c.time":"time (s)","c.ex.top":"top seen from above","c.ex.fly":"flywheel","c.ex.cycle":"wheel on a stand: chain on the sprocket"
 },
 es:{
   "sw.door":"Empujas una puerta de {m}, de {R} m de ancho, con {F} N (newtons: con qué fuerza empujas), a {rr} m de la bisagra.","sw.top":"Una cuerda tira con {F} N (newtons) del eje de una peonza, a {rr} m de su centro. La peonza pesa {m} y mide {R} m del centro al borde.","sw.fly":"Un volante de inercia de {m}, de {R} m del centro al borde, se empuja con {F} N (newtons) a {rr} m de su eje.","sw.cycle":"La cadena tira con {F} N (newtons) del piñón, a {rr} m del eje de una rueda de {m} y radio {R} m.","sw.fan":"Al apagarlo, un rozamiento de {F} N (newtons) actúa a {rr} m del centro de un ventilador de {m} con aspas de {R} m.","sw.gen":"Una fuerza de {F} N actúa a {rr} m del eje de un cuerpo de {m} y {R} m de tamaño.","sw.idea":"Un <b>momento de torsión</b> es un empujón que hace girar: fuerza × distancia al punto de giro. El <b>momento de inercia</b> de un cuerpo dice lo difícil que es hacerlo girar: más masa, o masa más lejos, lo hace más difícil. Ritmo de aceleración del giro = momento de torsión ÷ momento de inercia.","sw.calc":"Momento de torsión = {F} × {rr} {eqT} <b>{tau} N·m</b> (newton-metros). Momento de inercia = {k} (factor de forma: {kn}) × {mm} × {R} × {R} {eqI} {I} kg·m².","sw.rateUp":"Ritmo de aceleración del giro = {tau} ÷ {I} {eqA} <b>{a} radianes por segundo, cada segundo</b> (1 vuelta = 6.28 radianes).","sw.rateDown":"Ritmo de frenado = {tau} ÷ {I} {eqA} <b>{a} radianes por segundo, cada segundo</b> (1 vuelta = 6.28 radianes).","sw.stop":"Aquí es un frenado: empezando a {w0} rad/s, se detiene tras {w0} ÷ {a} {eqS} <b>{tstop} s</b>, dando unas {n} vueltas por el camino.","sw.still":"Aquí es un frenado: empezando a {w0} rad/s, tras {ts} s aún gira a {we} rad/s, después de dar unas {n} vueltas.","sw.after":"Empezando a {w0} rad/s, tras {ts} s gira a {w0} + {a} × {ts} {eqW} <b>{we} rad/s</b>, después de dar unas {n} vueltas.","sw.one":"Así que tras 1 segundo gira a {a} rad/s, unas {tps} vueltas por segundo.","sw.wiFar":"Empujar a {rr} m de la bisagra, más allá del borde de la puerta de {R} m, es solo un «¿y si...?».","sw.wiHard":"Nadie puede empujar tan fuerte (unos 1,500 N como mucho): es solo un «¿y si...?».","sw.tryDoor":"Pruébalo: empuja más cerca de la bisagra (brazo de palanca r más corto) y mira cómo la puerta se abre más despacio.","sw.tryStop":"Pruébalo: haz la fuerza F más pequeña y mira cómo tarda más en pararse.","sw.try":"Pruébalo: haz el radio R el doble de grande y mira cómo el ritmo de aceleración del giro baja a la cuarta parte.",
  "p.md":"qué se pregunta","p.w0":"rapidez angular inicial ω₀ (radianes/s)","p.ts":"tiempo t","ex.fan":"🌀 Ventilador de techo frenando al apagarlo","k.fan":"tres aspas (varillas)","c.ex.fan":"ventilador visto desde abajo","t4.fan":"Al apagarlo, la fricción de los cojinetes da un pequeño par constante contra el giro, así que ω baja en línea recta y las aspas aún dan muchas vueltas antes de parar.","t8":"Cinemática de rotación, como s = ut + ½at²: ω = ω₀ + αt = {w0} + {a} × {t} = {w} radianes/s y θ = ω₀t + ½αt² = {th} radianes = {n} vueltas. El par hace un trabajo W = τθ = {W} J, igual a la ganancia de ½Iω².","t8b":"Frenando: α = {a} radianes/s² contra el giro. Tras {t} s, ω = ω₀ − αt = {w} radianes/s y ha girado θ = {th} radianes = {n} vueltas. El par de frenado ha quitado W = τθ = {W} J de energía cinética de rotación.","t8s":"Se detiene en t = ω₀ ÷ α = {ts} s, tras girar θ = ω₀² ÷ (2α) = {th} radianes = {n} vueltas. El par de fricción de {tau} N·m hizo W = τθ = {W} J, todo el ½Iω₀² inicial.","t8z":"Elige ω = ω₀ + αt u ω = ω₀ − αt para usar las ecuaciones del movimiento de rotación (ángulo girado, vueltas y trabajo W = τθ).","q1u":"En la pizarra: un par de {F} N a {r} m actúa sobre una rueda con I = {I} kg·m² que gira a {w0} radianes/s. Halla ω a los {t} s, el número de vueltas y el trabajo del par.","q1b":"En la pizarra: un par de frenado de {F} N a {r} m actúa sobre una rueda con I = {I} kg·m² que gira a {w0} radianes/s. Halla ω a los {t} s (o cuando se detiene), las vueltas dadas y el trabajo del freno.","q8":"Una muela parte del reposo con α = {a} radianes/s² durante {t} s, movida por un par de {tau} N·m. ¿Cuántas vueltas da y cuánto trabajo hace el par?","u.r":"radianes","und.brk":"frenando: ω = ω₀ − αt","und.up":"acelerando: ω = ω₀ + αt",
  "t5":"Radio de giro: I = M k² con k = √(I ÷ M) = {kg} m. Si los {m} kg estuvieran en un aro fino de radio {kg} m, el momento de inercia sería el mismo.",
  "t6":"Energía cinética de rotación: tras 1 s, ω = {w} rad/s y EC = ½Iω² = {E} J. Es justo el trabajo hecho por el torque, τ × ángulo girado.",
  "t7":"Teoremas de ejes: ejes paralelos I = I_cm + Md² (alejar este eje una distancia R sumaría mR² = {mR2} kg·m²); ejes perpendiculares para un cuerpo plano I_z = I_x + I_y, así que un aro o disco respecto a un diámetro tiene la mitad de su I respecto al eje central.",
  "q5":"Un volante de {m} kg tiene un momento de inercia de {I} kg·m². Halla su radio de giro.",
  "q6":"Una varilla uniforme de {M} kg y {L} m tiene I = ML² ÷ 12 respecto a su centro. Usa el teorema de ejes paralelos para hallar I respecto a un extremo.",
  "q7":"Un volante con I = {I} kg·m² gira a {n} vueltas por segundo. Halla su energía cinética de rotación.",
  "name":"Momento de torsión y momento de inercia",
  "fsub":"una fuerza F a una distancia r del eje da un momento τ = F·r; el momento de inercia I = k·m·R² se opone al giro, así que α = τ ÷ I",
  "idea":"El momento de torsión es el efecto de giro de una fuerza. El mismo momento hace girar rápido un objeto ligero y pequeño, pero despacio uno pesado y ancho: la masa lejos del eje cuesta más de girar. Esa resistencia es el momento de inercia.",
  "p.F":"fuerza F","p.r":"brazo de palanca r (distancia al eje)","p.m":"masa m","p.R":"radio o ancho R",
  "ex.door":"🚪 Abrir una puerta pesada","ex.top":"🌀 Hacer girar un trompo","ex.fly":"⚙️ Volante de inercia de una máquina","ex.cycle":"🚲 Rueda y eje de bicicleta",
  "v.tau":"momento τ = F × r","v.k":"factor de forma k","v.I":"momento de inercia I = k·m·R²","v.a":"aceleración angular α","v.w":"giro tras 1 s, ω","v.f":"vueltas por segundo tras 1 s",
  "u.a":"radianes/s²","u.w":"radianes/s",
  "k.door":"puerta en su bisagra","k.top":"cono","k.fly":"disco macizo","k.cycle":"aro (llanta)",
  "t1":"Momento τ = F × r = {F} N × {r} m = {tau} N·m.",
  "t2":"Momento de inercia I = {k} × {m} × {R}² = {I} kg·m², así que α = τ ÷ I = {a} rad/s². Tras 1 s gira a {w} rad/s, unas {f} vueltas por segundo.",
  "t3":"Pregunta: ¿y si empujas a la mitad de distancia del eje? El momento baja a la mitad, {half} N·m, y α también: {a2} rad/s².",
  "t4.door":"Empujar una puerta pesada cerca de la bisagra parece imposible: el brazo de palanca es diminuto. Por eso la manija está en el borde lejano.",
  "t4.top":"La cuerda se enrolla en un eje delgado, así que el brazo es pequeñísimo, pero la I del trompo también: un tirón suave da unas {f} vueltas por segundo tras 1 s.",
  "t4.fly":"El volante de inercia se hace pesado y ancho a propósito: su gran I mantiene la máquina girando suave entre impulsos, como en una máquina de coser, un torno de alfarero o un motor.",
  "t4.cycle":"La cadena tira de un piñón pequeño: un brazo corto. Una llanta ligera (I pequeña) acelera con facilidad; por eso las ruedas de carreras tienen llantas ligeras.",
  "q1":"En la pizarra: una fuerza de {F} N actúa a {r} m del eje. Masa {m} kg, R = {R} m, factor de forma k = {k}. Halla la aceleración angular α.",
  "q2":"Una llave de {L} m se empuja con {F} N en su extremo, en ángulo recto. ¿Qué momento produce?",
  "s2":"Momento = fuerza × distancia perpendicular al eje",
  "q3":"Un disco macizo (I = ½mR²) tiene masa {m} kg y radio {R} m. Actúa sobre él un momento de {tau} N·m. Halla su aceleración angular.",
  "q4":"Una rueda tiene I = {I} kg·m². Debe acelerar con α = {a} rad/s². ¿Qué momento hace falta?",
  "s4":"τ = I × α",
  "c.hinge":"bisagra","c.time":"tiempo (s)","c.ex.top":"trompo visto desde arriba","c.ex.fly":"volante de inercia","c.ex.cycle":"rueda en soporte: cadena en el piñón"
 },
 hi:{
   "sw.door":"तुम {R} m चौड़े, {m} के दरवाज़े को कब्ज़े से {rr} m दूर {F} N (न्यूटन: कितनी ज़ोर से धकेलते हो) से धकेलते हो।","sw.top":"एक डोरी लट्टू की डंडी को उसके बीच से {rr} m पर {F} N (न्यूटन) से खींचती है। लट्टू {m} का है, बीच से किनारे तक {R} m।","sw.fly":"{m} का एक गतिपालक चक्र, बीच से किनारे तक {R} m, अपनी धुरी से {rr} m पर {F} N (न्यूटन) से धकेला जाता है।","sw.cycle":"चेन {F} N (न्यूटन) से दाँतेदार पहिये को खींचती है, जो {R} m त्रिज्या और {m} वाले पहिये की धुरी से {rr} m पर है।","sw.fan":"बंद करने के बाद {F} N (न्यूटन) का घर्षण {R} m पंखुड़ियों वाले {m} के पंखे के बीच से {rr} m पर लगता है।","sw.gen":"{F} N का बल {m} और {R} m आकार वाली वस्तु के अक्ष से {rr} m पर लगता है।","sw.idea":"<b>बल आघूर्ण</b> घुमाने वाला धक्का है: बल × घूमने के बिंदु से दूरी। किसी वस्तु का <b>जड़त्व आघूर्ण</b> बताता है कि उसे घुमाना कितना कठिन है: ज़्यादा द्रव्यमान, या दूर रखा द्रव्यमान, इसे कठिन बनाता है। घूमने की तेज़ी बढ़ने की दर = बल आघूर्ण ÷ जड़त्व आघूर्ण।","sw.calc":"बल आघूर्ण = {F} × {rr} {eqT} <b>{tau} N·m</b> (न्यूटन-मीटर)। जड़त्व आघूर्ण = {k} (आकार गुणांक: {kn}) × {mm} × {R} × {R} {eqI} {I} kg·m²।","sw.rateUp":"घूमने की तेज़ी बढ़ने की दर = {tau} ÷ {I} {eqA} <b>हर सेकंड {a} रेडियन प्रति सेकंड</b> (1 चक्कर = 6.28 रेडियन)।","sw.rateDown":"धीमा होने की दर = {tau} ÷ {I} {eqA} <b>हर सेकंड {a} रेडियन प्रति सेकंड</b> (1 चक्कर = 6.28 रेडियन)।","sw.stop":"यहाँ यह धीमा होना है: {w0} rad/s से शुरू होकर यह {w0} ÷ {a} {eqS} <b>{tstop} s</b> बाद रुकता है, रास्ते में लगभग {n} चक्कर लगाते हुए।","sw.still":"यहाँ यह धीमा होना है: {w0} rad/s से शुरू होकर {ts} s बाद भी यह {we} rad/s से घूमता है, लगभग {n} चक्कर लगा चुका है।","sw.after":"{w0} rad/s से शुरू होकर {ts} s बाद यह {w0} + {a} × {ts} {eqW} <b>{we} rad/s</b> से घूमता है, लगभग {n} चक्कर लगा चुका है।","sw.one":"तो 1 सेकंड बाद यह {a} rad/s से घूमता है, लगभग {tps} चक्कर प्रति सेकंड।","sw.wiFar":"कब्ज़े से {rr} m पर, दरवाज़े के {R} m किनारे से आगे धकेलना बस एक कल्पना है।","sw.wiHard":"कोई इंसान इतनी ज़ोर से नहीं धकेल सकता (अधिकतम लगभग 1,500 N): यह बस एक कल्पना है।","sw.tryDoor":"करके देखो: कब्ज़े के पास धकेलो (छोटी उत्तोलक भुजा r) और दरवाज़े को धीरे खुलता देखो।","sw.tryStop":"करके देखो: बल F छोटा करो और उसे रुकने में ज़्यादा समय लगता देखो।","sw.try":"करके देखो: त्रिज्या R दोगुनी करो और घूमने की तेज़ी बढ़ने की दर को चौथाई होता देखो।",
  "p.md":"क्या पूछा गया है","p.w0":"प्रारंभिक कोणीय चाल ω₀ (रेडियन/s)","p.ts":"समय t","ex.fan":"🌀 बंद करने के बाद धीमा होता छत का पंखा","k.fan":"तीन पंखुड़ियाँ (छड़ें)","c.ex.fan":"नीचे से छत का पंखा","t4.fan":"बंद करने पर बेयरिंग का घर्षण घूर्णन के विरुद्ध छोटा नियत बल आघूर्ण देता है, इसलिए ω सीधी रेखा में घटता है और रुकने से पहले पंखुड़ियाँ कई चक्कर लगाती हैं।","t8":"घूर्णी शुद्धगतिकी, s = ut + ½at² जैसी: ω = ω₀ + αt = {w0} + {a} × {t} = {w} रेडियन/s और θ = ω₀t + ½αt² = {th} रेडियन = {n} चक्कर। बल आघूर्ण का कार्य W = τθ = {W} J, जो ½Iω² की वृद्धि के बराबर है।","t8b":"धीमा होना: α = {a} रेडियन/s² घूर्णन के विरुद्ध। {t} s बाद ω = ω₀ − αt = {w} रेडियन/s और घूमा कोण θ = {th} रेडियन = {n} चक्कर। ब्रेक बल आघूर्ण ने W = τθ = {W} J घूर्णी गतिज ऊर्जा ले ली।","t8s":"यह t = ω₀ ÷ α = {ts} s पर रुकता है, θ = ω₀² ÷ (2α) = {th} रेडियन = {n} चक्कर घूमकर। {tau} N·m के घर्षण बल आघूर्ण ने W = τθ = {W} J कार्य किया, पूरी प्रारंभिक ½Iω₀²।","t8z":"घूर्णी गति के समीकरण (घूमा कोण, चक्कर और कार्य W = τθ) के लिए ω = ω₀ + αt या ω = ω₀ − αt चुनिए।","q1u":"बोर्ड पर: {r} m पर {F} N का बल आघूर्ण I = {I} kg·m² वाले पहिये पर लगता है, जो {w0} रेडियन/s से घूम रहा है। {t} s बाद ω, चक्करों की संख्या और बल आघूर्ण का कार्य ज्ञात कीजिए।","q1b":"बोर्ड पर: {r} m पर {F} N का ब्रेक बल आघूर्ण I = {I} kg·m² वाले पहिये पर लगता है, जो {w0} रेडियन/s से घूम रहा है। {t} s बाद (या रुकने पर) ω, लगाए चक्कर और ब्रेक का कार्य ज्ञात कीजिए।","q8":"एक सान का पहिया विराम से α = {a} रेडियन/s² से {t} s तक घूमता है, {tau} N·m बल आघूर्ण से चलित। वह कितने चक्कर लगाता है और बल आघूर्ण कितना कार्य करता है?","u.r":"रेडियन","und.brk":"धीमा होना: ω = ω₀ − αt","und.up":"तेज़ होना: ω = ω₀ + αt",
  "t5":"घूर्णन त्रिज्या: I = M k², जहाँ k = √(I ÷ M) = {kg} m। पूरा {m} kg यदि {kg} m त्रिज्या के पतले छल्ले में हो तो जड़त्व आघूर्ण वही रहेगा।",
  "t6":"घूर्णी गतिज ऊर्जा: 1 s बाद ω = {w} रेडियन/s और गतिज ऊर्जा = ½Iω² = {E} J। यह ठीक बल आघूर्ण द्वारा किया गया कार्य है, τ × घूमा हुआ कोण।",
  "t7":"अक्ष प्रमेय: समांतर अक्ष I = I_cm + Md² (इस अक्ष को R दूर ले जाने पर mR² = {mR2} kg·m² जुड़ेगा); लंब अक्ष, समतल वस्तु के लिए I_z = I_x + I_y, इसलिए छल्ले या चकती का व्यास के परितः I, केंद्रीय अक्ष वाले का आधा होता है।",
  "q5":"{m} kg के गतिपालक चक्र का जड़त्व आघूर्ण {I} kg·m² है। उसकी घूर्णन त्रिज्या ज्ञात कीजिए।",
  "q6":"{M} kg द्रव्यमान और {L} m लंबाई की एकसमान छड़ का केंद्र के परितः I = ML² ÷ 12 है। समांतर अक्ष प्रमेय से एक सिरे के परितः I ज्ञात कीजिए।",
  "q7":"I = {I} kg·m² वाला गतिपालक चक्र प्रति सेकंड {n} चक्कर लगाता है। उसकी घूर्णी गतिज ऊर्जा ज्ञात कीजिए।",
  "name":"बल आघूर्ण और जड़त्व आघूर्ण",
  "fsub":"अक्ष से r दूरी पर लगा बल F बल आघूर्ण τ = F·r देता है; जड़त्व आघूर्ण I = k·m·R² घूमने का विरोध करता है, इसलिए α = τ ÷ I",
  "idea":"बल आघूर्ण बल का घुमाने वाला प्रभाव है। वही बल आघूर्ण हल्की, छोटी वस्तु को तेज़ी से घुमाता है पर भारी, चौड़ी वस्तु को धीरे: अक्ष से दूर का द्रव्यमान घुमाना कठिन है। यही विरोध जड़त्व आघूर्ण है।",
  "p.F":"बल F","p.r":"आघूर्ण भुजा r (अक्ष से दूरी)","p.m":"द्रव्यमान m","p.R":"त्रिज्या या चौड़ाई R",
  "ex.door":"🚪 भारी दरवाज़ा खोलना","ex.top":"🌀 लट्टू घुमाना","ex.fly":"⚙️ मशीन का गतिपालक चक्र","ex.cycle":"🚲 साइकिल का पहिया और धुरी",
  "v.tau":"बल आघूर्ण τ = F × r","v.k":"आकार गुणांक k","v.I":"जड़त्व आघूर्ण I = k·m·R²","v.a":"कोणीय त्वरण α","v.w":"1 s बाद घूर्णन, ω","v.f":"1 s बाद प्रति सेकंड चक्कर",
  "u.a":"रेडियन/s²","u.w":"रेडियन/s",
  "k.door":"कब्ज़े पर दरवाज़ा","k.top":"शंकु","k.fly":"ठोस चकती","k.cycle":"छल्ला (रिम)",
  "t1":"बल आघूर्ण τ = F × r = {F} N × {r} m = {tau} N·m।",
  "t2":"जड़त्व आघूर्ण I = {k} × {m} × {R}² = {I} kg·m², इसलिए α = τ ÷ I = {a} रेडियन/s²। 1 s बाद यह {w} रेडियन/s से घूमता है, लगभग {f} चक्कर प्रति सेकंड।",
  "t3":"पूछिए: अगर अक्ष से आधी दूरी पर धक्का दें तो? बल आघूर्ण आधा होकर {half} N·m रह जाता है और α भी आधा: {a2} रेडियन/s²।",
  "t4.door":"भारी दरवाज़े को कब्ज़े के पास धकेलना लगभग असंभव लगता है: आघूर्ण भुजा बहुत छोटी है। इसीलिए हत्था दूर वाले किनारे पर होता है।",
  "t4.top":"डोरी पतली डंडी पर लिपटी होती है, इसलिए आघूर्ण भुजा बहुत छोटी है, पर लट्टू का I भी बहुत छोटा है: हल्का खिंचाव 1 s बाद लगभग {f} चक्कर प्रति सेकंड देता है।",
  "t4.fly":"गतिपालक चक्र जानबूझकर भारी और चौड़ा बनाया जाता है: बड़ा I मशीन को धक्कों के बीच भी समान रूप से घुमाता रहता है, जैसे सिलाई मशीन, कुम्हार के चाक या इंजन में।",
  "t4.cycle":"चेन छोटे दाँतेदार पहिये को खींचती है: छोटी आघूर्ण भुजा। हल्का रिम (छोटा I) आसानी से गति पकड़ता है; इसीलिए दौड़ वाली साइकिलों के रिम हल्के होते हैं।",
  "q1":"बोर्ड पर: अक्ष से {r} m पर {F} N बल लगता है। द्रव्यमान {m} kg, R = {R} m, आकार गुणांक k = {k}। कोणीय त्वरण α ज्ञात करें।",
  "q2":"{L} m लंबे पाने के सिरे पर समकोण पर {F} N बल लगाया गया। बल आघूर्ण कितना है?",
  "s2":"बल आघूर्ण = बल × अक्ष से लंबवत दूरी",
  "q3":"एक ठोस चकती (I = ½mR²) का द्रव्यमान {m} kg और त्रिज्या {R} m है। उस पर {tau} N·m बल आघूर्ण लगता है। कोणीय त्वरण ज्ञात करें।",
  "q4":"एक पहिये का I = {I} kg·m² है। उसे α = {a} रेडियन/s² से गति पकड़नी है। कितना बल आघूर्ण चाहिए?",
  "s4":"τ = I × α",
  "c.hinge":"कब्ज़ा","c.time":"समय (s)","c.ex.top":"ऊपर से दिखता लट्टू","c.ex.fly":"गतिपालक चक्र","c.ex.cycle":"स्टैंड पर पहिया: दाँतेदार पहिये पर चेन"
 },
 te:{
   "sw.door":"నువ్వు {R} m వెడల్పు, {m} బరువున్న తలుపును బందు నుంచి {rr} m దూరంలో {F} N (న్యూటన్లు: ఎంత గట్టిగా నెడతావో) తో నెడతావు.","sw.top":"ఒక దారం బొంగరం కాడను దాని మధ్య నుంచి {rr} m దూరంలో {F} N (న్యూటన్లు) తో లాగుతుంది. బొంగరం {m}, మధ్య నుంచి అంచు వరకు {R} m.","sw.fly":"{m} గల ఒక ఫ్లైవీల్, మధ్య నుంచి అంచు వరకు {R} m, దాని ఇరుసు నుంచి {rr} m దూరంలో {F} N (న్యూటన్లు) తో నెట్టబడుతుంది.","sw.cycle":"గొలుసు {F} N (న్యూటన్లు) తో పళ్ల చక్రాన్ని లాగుతుంది, ఇది {R} m వ్యాసార్ధం, {m} ఉన్న చక్రం ఇరుసు నుంచి {rr} m దూరంలో ఉంది.","sw.fan":"స్విచ్ ఆపిన తర్వాత {F} N (న్యూటన్లు) ఘర్షణ {R} m రెక్కలు, {m} ఉన్న ఫ్యాన్ మధ్య నుంచి {rr} m దూరంలో పనిచేస్తుంది.","sw.gen":"{F} N బలం {m}, {R} m పరిమాణం గల వస్తువు అక్షం నుంచి {rr} m దూరంలో పనిచేస్తుంది.","sw.idea":"<b>బల భ్రామకం</b> అంటే తిప్పే తోపు: బలం × తిరిగే బిందువు నుంచి దూరం. వస్తువు <b>జడత్వ భ్రామకం</b> దాన్ని తిప్పడం ఎంత కష్టమో చెబుతుంది: ఎక్కువ ద్రవ్యరాశి, లేదా దూరంగా ఉన్న ద్రవ్యరాశి, దాన్ని కష్టం చేస్తుంది. తిరుగుడు పెరిగే రేటు = బల భ్రామకం ÷ జడత్వ భ్రామకం.","sw.calc":"బల భ్రామకం = {F} × {rr} {eqT} <b>{tau} N·m</b> (న్యూటన్-మీటర్లు). జడత్వ భ్రామకం = {k} (ఆకార కారకం: {kn}) × {mm} × {R} × {R} {eqI} {I} kg·m².","sw.rateUp":"తిరుగుడు పెరిగే రేటు = {tau} ÷ {I} {eqA} <b>ప్రతి సెకనుకు సెకనుకు {a} రేడియన్లు</b> (1 చుట్టు = 6.28 రేడియన్లు).","sw.rateDown":"నెమ్మదించే రేటు = {tau} ÷ {I} {eqA} <b>ప్రతి సెకనుకు సెకనుకు {a} రేడియన్లు</b> (1 చుట్టు = 6.28 రేడియన్లు).","sw.stop":"ఇక్కడ ఇది నెమ్మదించడం: {w0} rad/s వద్ద మొదలై, {w0} ÷ {a} {eqS} <b>{tstop} s</b> తర్వాత ఆగుతుంది, దారిలో సుమారు {n} సార్లు తిరుగుతుంది.","sw.still":"ఇక్కడ ఇది నెమ్మదించడం: {w0} rad/s వద్ద మొదలై, {ts} s తర్వాత కూడా {we} rad/s వద్ద తిరుగుతుంది, సుమారు {n} సార్లు తిరిగింది.","sw.after":"{w0} rad/s వద్ద మొదలై, {ts} s తర్వాత {w0} + {a} × {ts} {eqW} <b>{we} rad/s</b> వద్ద తిరుగుతుంది, సుమారు {n} సార్లు తిరిగింది.","sw.one":"కాబట్టి 1 సెకను తర్వాత అది {a} rad/s వద్ద తిరుగుతుంది, సెకనుకు సుమారు {tps} చుట్లు.","sw.wiFar":"బందు నుంచి {rr} m దూరంలో, తలుపు {R} m అంచు దాటి నెట్టడం కేవలం ఊహ.","sw.wiHard":"ఏ మనిషీ అంత గట్టిగా నెట్టలేడు (గరిష్ఠంగా సుమారు 1,500 N): ఇది కేవలం ఊహ.","sw.tryDoor":"ప్రయత్నించు: బందుకు దగ్గరగా నెట్టు (చిన్న మీట చేయి r), తలుపు నెమ్మదిగా తెరుచుకోవడం చూడు.","sw.tryStop":"ప్రయత్నించు: బలం F తగ్గించు, అది ఆగడానికి ఎక్కువ సమయం పట్టడం చూడు.","sw.try":"ప్రయత్నించు: వ్యాసార్ధం R ను రెట్టింపు చేయి, తిరుగుడు పెరిగే రేటు నాలుగో వంతుకు పడిపోవడం చూడు.",
  "p.md":"ఏమి అడిగారు","p.w0":"ప్రారంభ కోణీయ వేగం ω₀ (రేడియన్/s)","p.ts":"కాలం t","ex.fan":"🌀 స్విచ్ ఆపాక నెమ్మదించే సీలింగ్ ఫ్యాన్","k.fan":"మూడు రెక్కలు (కడ్డీలు)","c.ex.fan":"కింది నుంచి సీలింగ్ ఫ్యాన్","t4.fan":"ఆపగానే బేరింగ్ ఘర్షణ భ్రమణానికి వ్యతిరేకంగా చిన్న స్థిర బల భ్రామకం ఇస్తుంది, కాబట్టి ω సరళరేఖలో తగ్గుతుంది, ఆగే ముందు రెక్కలు చాలా చుట్లు తిరుగుతాయి.","t8":"భ్రమణ గతిశాస్త్రం, s = ut + ½at² లాగే: ω = ω₀ + αt = {w0} + {a} × {t} = {w} రేడియన్/s, θ = ω₀t + ½αt² = {th} రేడియన్ = {n} చుట్లు. బల భ్రామకం చేసిన పని W = τθ = {W} J, ఇది ½Iω² లో పెరుగుదలకు సమానం.","t8b":"నెమ్మదించడం: భ్రమణానికి వ్యతిరేకంగా α = {a} రేడియన్/s². {t} s తర్వాత ω = ω₀ − αt = {w} రేడియన్/s, తిరిగిన కోణం θ = {th} రేడియన్ = {n} చుట్లు. బ్రేక్ బల భ్రామకం W = τθ = {W} J భ్రమణ గతిజ శక్తిని తీసుకుంది.","t8s":"ఇది t = ω₀ ÷ α = {ts} s వద్ద ఆగుతుంది, θ = ω₀² ÷ (2α) = {th} రేడియన్ = {n} చుట్లు తిరిగాక. {tau} N·m ఘర్షణ బల భ్రామకం W = τθ = {W} J పని చేసింది, ప్రారంభ ½Iω₀² మొత్తం.","t8z":"భ్రమణ గమన సమీకరణాల (తిరిగిన కోణం, చుట్లు, పని W = τθ) కోసం ω = ω₀ + αt లేదా ω = ω₀ − αt ఎంచుకోండి.","q1u":"బోర్డుపై: {r} m వద్ద {F} N బల భ్రామకం I = {I} kg·m² గల చక్రంపై పనిచేస్తుంది, అది {w0} రేడియన్/s తో తిరుగుతోంది. {t} s తర్వాత ω, చుట్ల సంఖ్య, బల భ్రామకం చేసిన పని కనుగొనండి.","q1b":"బోర్డుపై: {r} m వద్ద {F} N బ్రేక్ బల భ్రామకం I = {I} kg·m² గల చక్రంపై పనిచేస్తుంది, అది {w0} రేడియన్/s తో తిరుగుతోంది. {t} s తర్వాత (లేదా ఆగినప్పుడు) ω, చేసిన చుట్లు, బ్రేక్ చేసిన పని కనుగొనండి.","q8":"ఒక సాన చక్రం నిశ్చల స్థితి నుంచి α = {a} రేడియన్/s² తో {t} s తిరుగుతుంది, {tau} N·m బల భ్రామకంతో. అది ఎన్ని చుట్లు తిరుగుతుంది, బల భ్రామకం ఎంత పని చేస్తుంది?","u.r":"రేడియన్","und.brk":"నెమ్మదించడం: ω = ω₀ − αt","und.up":"వేగం పెరగడం: ω = ω₀ + αt",
  "t5":"భ్రమణ వ్యాసార్ధం: I = M k², ఇక్కడ k = √(I ÷ M) = {kg} m. మొత్తం {m} kg ను {kg} m వ్యాసార్ధం గల సన్నని వలయంలో ఉంచితే జడత్వ భ్రామకం అదే ఉంటుంది.",
  "t6":"భ్రమణ గతిజ శక్తి: 1 s తర్వాత ω = {w} రేడియన్/s, గతిజ శక్తి = ½Iω² = {E} J. ఇది సరిగ్గా టార్క్ చేసిన పని, τ × తిరిగిన కోణం.",
  "t7":"అక్ష సిద్ధాంతాలు: సమాంతర అక్షాలు I = I_cm + Md² (ఈ అక్షాన్ని R దూరం జరిపితే mR² = {mR2} kg·m² కలుస్తుంది); లంబ అక్షాలు, సమతల వస్తువుకు I_z = I_x + I_y, కాబట్టి వలయం లేదా పళ్ళెం వ్యాసం పరంగా I, కేంద్ర అక్షం పరంగా ఉన్న దానిలో సగం.",
  "q5":"{m} kg గల ఫ్లైవీల్ జడత్వ భ్రామకం {I} kg·m². దాని భ్రమణ వ్యాసార్ధం కనుగొనండి.",
  "q6":"{M} kg ద్రవ్యరాశి, {L} m పొడవు గల ఏకరీతి కడ్డీకి కేంద్రం పరంగా I = ML² ÷ 12. సమాంతర అక్ష సిద్ధాంతంతో ఒక చివర పరంగా I కనుగొనండి.",
  "q7":"I = {I} kg·m² గల ఫ్లైవీల్ సెకనుకు {n} చుట్లు తిరుగుతుంది. దాని భ్రమణ గతిజ శక్తి కనుగొనండి.",
  "name":"బల భ్రామకం, జడత్వ భ్రామకం",
  "fsub":"అక్షం నుండి r దూరంలో బలం F బల భ్రామకం τ = F·r ఇస్తుంది; జడత్వ భ్రామకం I = k·m·R² తిరగడాన్ని వ్యతిరేకిస్తుంది, కాబట్టి α = τ ÷ I",
  "idea":"బల భ్రామకం అంటే బలం యొక్క తిప్పే ప్రభావం. అదే బల భ్రామకం తేలికైన చిన్న వస్తువును వేగంగా, బరువైన వెడల్పాటి వస్తువును నెమ్మదిగా తిప్పుతుంది: అక్షానికి దూరంగా ఉన్న ద్రవ్యరాశిని తిప్పడం కష్టం. ఆ వ్యతిరేకతే జడత్వ భ్రామకం.",
  "p.F":"బలం F","p.r":"భ్రామక భుజం r (అక్షం నుండి దూరం)","p.m":"ద్రవ్యరాశి m","p.R":"వ్యాసార్థం లేదా వెడల్పు R",
  "ex.door":"🚪 బరువైన తలుపు తెరవడం","ex.top":"🌀 బొంగరం తిప్పడం","ex.fly":"⚙️ యంత్రంలో గతిపాలక చక్రం","ex.cycle":"🚲 సైకిల్ చక్రం, ఇరుసు",
  "v.tau":"బల భ్రామకం τ = F × r","v.k":"ఆకార గుణకం k","v.I":"జడత్వ భ్రామకం I = k·m·R²","v.a":"కోణీయ త్వరణం α","v.w":"1 s తర్వాత భ్రమణం, ω","v.f":"1 s తర్వాత సెకనుకు చుట్లు",
  "u.a":"రేడియన్/s²","u.w":"రేడియన్/s",
  "k.door":"బందుపై తలుపు","k.top":"శంకువు","k.fly":"ఘన పళ్ళెం","k.cycle":"ఉంగరం (రిమ్)",
  "t1":"బల భ్రామకం τ = F × r = {F} N × {r} m = {tau} N·m.",
  "t2":"జడత్వ భ్రామకం I = {k} × {m} × {R}² = {I} kg·m², కాబట్టి α = τ ÷ I = {a} రేడియన్/s². 1 s తర్వాత అది {w} రేడియన్/s తో తిరుగుతుంది, సుమారు సెకనుకు {f} చుట్లు.",
  "t3":"అడగండి: అక్షం నుండి సగం దూరంలో నెడితే? బల భ్రామకం సగమై {half} N·m అవుతుంది, α కూడా సగం: {a2} రేడియన్/s².",
  "t4.door":"బరువైన తలుపును బందు దగ్గర నెట్టడం దాదాపు అసాధ్యం అనిపిస్తుంది: భ్రామక భుజం చాలా చిన్నది. అందుకే పిడి దూరపు అంచున ఉంటుంది.",
  "t4.top":"దారం సన్నని కాడపై చుట్టి ఉంటుంది, కాబట్టి భ్రామక భుజం చాలా చిన్నది, కానీ బొంగరం I కూడా చాలా చిన్నది: తేలికపాటి లాగుడు 1 s తర్వాత సెకనుకు సుమారు {f} చుట్లు ఇస్తుంది.",
  "t4.fly":"గతిపాలక చక్రాన్ని కావాలనే బరువుగా, వెడల్పుగా చేస్తారు: దాని పెద్ద I నెట్టుల మధ్య కూడా యంత్రాన్ని సాఫీగా తిప్పుతుంది, కుట్టు మిషన్, కుమ్మరి సారె, ఇంజిన్ లాగా.",
  "t4.cycle":"గొలుసు చిన్న పళ్ళ చక్రాన్ని లాగుతుంది: చిన్న భ్రామక భుజం. తేలికైన రిమ్ (చిన్న I) సులభంగా వేగం పుంజుకుంటుంది; అందుకే పందెం సైకిళ్ళ రిమ్‌లు తేలికగా ఉంటాయి.",
  "q1":"బోర్డుపై: అక్షం నుండి {r} m వద్ద {F} N బలం పనిచేస్తుంది. ద్రవ్యరాశి {m} kg, R = {R} m, ఆకార గుణకం k = {k}. కోణీయ త్వరణం α కనుగొనండి.",
  "q2":"{L} m పొడవైన స్పానర్ చివర లంబకోణంలో {F} N బలంతో నెట్టారు. బల భ్రామకం ఎంత?",
  "s2":"బల భ్రామకం = బలం × అక్షం నుండి లంబ దూరం",
  "q3":"ఘన పళ్ళెం (I = ½mR²) ద్రవ్యరాశి {m} kg, వ్యాసార్థం {R} m. దానిపై {tau} N·m బల భ్రామకం పనిచేస్తుంది. కోణీయ త్వరణం కనుగొనండి.",
  "q4":"ఒక చక్రం I = {I} kg·m². అది α = {a} రేడియన్/s² తో వేగం పుంజుకోవాలి. ఎంత బల భ్రామకం కావాలి?",
  "s4":"τ = I × α",
  "c.hinge":"బందు","c.time":"కాలం (s)","c.ex.top":"పై నుండి బొంగరం","c.ex.fly":"గతిపాలక చక్రం","c.ex.cycle":"స్టాండ్‌పై చక్రం: పళ్ళ చక్రంపై గొలుసు"
 },
 ta:{
   "sw.door":"நீ {R} m அகலமும் {m} நிறையும் கொண்ட கதவைக் கீலிலிருந்து {rr} m தொலைவில் {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறாய்) விசையால் தள்ளுகிறாய்.","sw.top":"ஒரு கயிறு பம்பரத்தின் தண்டை அதன் நடுவிலிருந்து {rr} m தொலைவில் {F} N (நியூட்டன்) விசையால் இழுக்கிறது. பம்பரம் {m}, நடுவிலிருந்து விளிம்பு வரை {R} m.","sw.fly":"{m} நிறையுள்ள ஒரு சுழல்சக்கரம், நடுவிலிருந்து விளிம்பு வரை {R} m, அதன் அச்சிலிருந்து {rr} m தொலைவில் {F} N (நியூட்டன்) விசையால் தள்ளப்படுகிறது.","sw.cycle":"சங்கிலி {F} N (நியூட்டன்) விசையால் பல்சக்கரத்தை இழுக்கிறது; அது {R} m ஆரமும் {m} நிறையும் கொண்ட சக்கரத்தின் அச்சிலிருந்து {rr} m தொலைவில் உள்ளது.","sw.fan":"அணைத்த பிறகு {F} N (நியூட்டன்) உராய்வு {R} m இறக்கைகளும் {m} நிறையும் கொண்ட மின்விசிறியின் நடுவிலிருந்து {rr} m தொலைவில் செயல்படுகிறது.","sw.gen":"{F} N விசை {m} நிறையும் {R} m அளவும் கொண்ட பொருளின் அச்சிலிருந்து {rr} m தொலைவில் செயல்படுகிறது.","sw.idea":"<b>திருப்புவிசை</b> என்பது திருப்பும் தள்ளு: விசை × திரும்பும் புள்ளியிலிருந்து தொலைவு. ஒரு பொருளின் <b>நிலைமத் திருப்புத்திறன்</b> அதைச் சுழற்றுவது எவ்வளவு கடினம் எனச் சொல்கிறது: அதிக நிறை, அல்லது தொலைவில் உள்ள நிறை, அதைக் கடினமாக்குகிறது. சுழற்சி கூடும் வீதம் = திருப்புவிசை ÷ நிலைமத் திருப்புத்திறன்.","sw.calc":"திருப்புவிசை = {F} × {rr} {eqT} <b>{tau} N·m</b> (நியூட்டன்-மீட்டர்). நிலைமத் திருப்புத்திறன் = {k} (வடிவக் காரணி: {kn}) × {mm} × {R} × {R} {eqI} {I} kg·m².","sw.rateUp":"சுழற்சி கூடும் வீதம் = {tau} ÷ {I} {eqA} <b>ஒவ்வொரு வினாடியும் வினாடிக்கு {a} ரேடியன்</b> (1 சுற்று = 6.28 ரேடியன்).","sw.rateDown":"சுழற்சி குறையும் வீதம் = {tau} ÷ {I} {eqA} <b>ஒவ்வொரு வினாடியும் வினாடிக்கு {a} ரேடியன்</b> (1 சுற்று = 6.28 ரேடியன்).","sw.stop":"இங்கே இது வேகம் குறைதல்: {w0} rad/s இல் தொடங்கி, {w0} ÷ {a} {eqS} <b>{tstop} s</b> க்குப் பிறகு நிற்கிறது, வழியில் சுமார் {n} முறை சுற்றுகிறது.","sw.still":"இங்கே இது வேகம் குறைதல்: {w0} rad/s இல் தொடங்கி, {ts} s க்குப் பிறகும் {we} rad/s இல் சுழல்கிறது, சுமார் {n} முறை சுற்றியுள்ளது.","sw.after":"{w0} rad/s இல் தொடங்கி, {ts} s க்குப் பிறகு {w0} + {a} × {ts} {eqW} <b>{we} rad/s</b> இல் சுழல்கிறது, சுமார் {n} முறை சுற்றியுள்ளது.","sw.one":"எனவே 1 வினாடிக்குப் பிறகு அது {a} rad/s இல் சுழல்கிறது, வினாடிக்குச் சுமார் {tps} சுற்றுகள்.","sw.wiFar":"கீலிலிருந்து {rr} m தொலைவில், கதவின் {R} m விளிம்புக்கு அப்பால் தள்ளுவது வெறும் கற்பனை.","sw.wiHard":"எந்த மனிதரும் அவ்வளவு வலுவாகத் தள்ள முடியாது (அதிகபட்சம் சுமார் 1,500 N): இது வெறும் கற்பனை.","sw.tryDoor":"செய்து பார்: கீலுக்கு அருகில் தள்ளு (சிறிய நெம்புகோல் கை r), கதவு மெதுவாகத் திறப்பதைப் பார்.","sw.tryStop":"செய்து பார்: விசை F ஐக் குறைத்து, அது நிற்க அதிக நேரம் ஆவதைப் பார்.","sw.try":"செய்து பார்: ஆரம் R ஐ இரு மடங்காக்கி, சுழற்சி கூடும் வீதம் கால் பங்காகக் குறைவதைப் பார்.",
  "p.md":"என்ன கேட்கப்படுகிறது","p.w0":"தொடக்கக் கோண வேகம் ω₀ (ரேடியன்/s)","p.ts":"நேரம் t","ex.fan":"🌀 அணைத்த பின் மெதுவாகும் கூரை மின்விசிறி","k.fan":"மூன்று இறக்கைகள் (கம்பிகள்)","c.ex.fan":"கீழிருந்து கூரை மின்விசிறி","t4.fan":"அணைத்ததும் தாங்கி உராய்வு சுழற்சிக்கு எதிராகச் சிறிய மாறாத் திருப்புவிசை தருகிறது; எனவே ω நேர்கோட்டில் குறைகிறது, நிற்கும் முன் இறக்கைகள் பல சுற்றுகள் சுற்றுகின்றன.","t8":"சுழற்சி இயக்கவியல், s = ut + ½at² போலவே: ω = ω₀ + αt = {w0} + {a} × {t} = {w} ரேடியன்/s, θ = ω₀t + ½αt² = {th} ரேடியன் = {n} சுற்றுகள். திருப்புவிசை செய்யும் வேலை W = τθ = {W} J; இது ½Iω² இன் அதிகரிப்புக்குச் சமம்.","t8b":"மெதுவாதல்: சுழற்சிக்கு எதிராக α = {a} ரேடியன்/s². {t} s க்குப் பின் ω = ω₀ − αt = {w} ரேடியன்/s, சுற்றிய கோணம் θ = {th} ரேடியன் = {n} சுற்றுகள். தடுப்புத் திருப்புவிசை W = τθ = {W} J சுழல் இயக்க ஆற்றலை எடுத்துள்ளது.","t8s":"இது t = ω₀ ÷ α = {ts} s இல் நிற்கிறது, θ = ω₀² ÷ (2α) = {th} ரேடியன் = {n} சுற்றுகள் சுற்றிய பின். {tau} N·m உராய்வுத் திருப்புவிசை W = τθ = {W} J வேலை செய்தது, தொடக்க ½Iω₀² முழுவதும்.","t8z":"சுழற்சி இயக்கச் சமன்பாடுகளுக்கு (சுற்றிய கோணம், சுற்றுகள், வேலை W = τθ) ω = ω₀ + αt அல்லது ω = ω₀ − αt ஐத் தேர்ந்தெடுக்கவும்.","q1u":"பலகையில்: {r} m இல் {F} N திருப்புவிசை I = {I} kg·m² உள்ள சக்கரத்தின் மீது செயல்படுகிறது; அது {w0} ரேடியன்/s இல் சுழல்கிறது. {t} s க்குப் பின் ω, சுற்றுகளின் எண்ணிக்கை, திருப்புவிசையின் வேலை காண்க.","q1b":"பலகையில்: {r} m இல் {F} N தடுப்புத் திருப்புவிசை I = {I} kg·m² உள்ள சக்கரத்தின் மீது செயல்படுகிறது; அது {w0} ரேடியன்/s இல் சுழல்கிறது. {t} s க்குப் பின் (அல்லது நிற்கும்போது) ω, சுற்றுகள், தடுப்பின் வேலை காண்க.","q8":"ஒரு சாணைச் சக்கரம் ஓய்விலிருந்து α = {a} ரேடியன்/s² உடன் {t} s சுழல்கிறது, {tau} N·m திருப்புவிசையால். அது எத்தனை சுற்றுகள் சுற்றும், திருப்புவிசை எவ்வளவு வேலை செய்யும்?","u.r":"ரேடியன்","und.brk":"மெதுவாதல்: ω = ω₀ − αt","und.up":"வேகமாதல்: ω = ω₀ + αt",
  "t5":"சுழற்சி ஆரம்: I = M k², இங்கு k = √(I ÷ M) = {kg} m. முழு {m} kg-ஐயும் {kg} m ஆரமுள்ள மெல்லிய வளையத்தில் வைத்தால் நிலைமத் திருப்புத்திறன் அதே.",
  "t6":"சுழற்சி இயக்க ஆற்றல்: 1 s பின் ω = {w} ரேடியன்/s, இயக்க ஆற்றல் = ½Iω² = {E} J. இது திருப்பு விசை செய்த வேலைக்குச் சரியாகச் சமம், τ × சுழன்ற கோணம்.",
  "t7":"அச்சுத் தேற்றங்கள்: இணை அச்சு I = I_cm + Md² (இந்த அச்சை R தள்ளினால் mR² = {mR2} kg·m² கூடும்); செங்குத்து அச்சு, தட்டையான பொருளுக்கு I_z = I_x + I_y, எனவே வளையம் அல்லது வட்டத்தட்டின் விட்டம் பற்றிய I, மைய அச்சு பற்றியதில் பாதி.",
  "q5":"{m} kg சுழல் சக்கரத்தின் நிலைமத் திருப்புத்திறன் {I} kg·m². அதன் சுழற்சி ஆரத்தைக் காண்க.",
  "q6":"{M} kg நிறையும் {L} m நீளமும் கொண்ட சீரான தண்டுக்கு மையம் பற்றி I = ML² ÷ 12. இணை அச்சுத் தேற்றத்தால் ஒரு முனை பற்றிய I-ஐக் காண்க.",
  "q7":"I = {I} kg·m² கொண்ட சுழல் சக்கரம் வினாடிக்கு {n} சுற்றுகள் சுழல்கிறது. அதன் சுழற்சி இயக்க ஆற்றலைக் காண்க.",
  "name":"திருப்புவிசையும் நிலைமத் திருப்புத்திறனும்",
  "fsub":"அச்சிலிருந்து r தொலைவில் விசை F திருப்புவிசை τ = F·r தருகிறது; நிலைமத் திருப்புத்திறன் I = k·m·R² சுழற்சியை எதிர்க்கிறது, எனவே α = τ ÷ I",
  "idea":"திருப்புவிசை என்பது விசையின் சுழற்றும் விளைவு. அதே திருப்புவிசை இலேசான சிறிய பொருளை வேகமாகவும், கனமான அகலமான பொருளை மெதுவாகவும் சுழற்றுகிறது: அச்சிலிருந்து தொலைவிலுள்ள நிறையைச் சுழற்றுவது கடினம். அந்த எதிர்ப்பே நிலைமத் திருப்புத்திறன்.",
  "p.F":"விசை F","p.r":"திருப்புக் கை r (அச்சிலிருந்து தொலைவு)","p.m":"நிறை m","p.R":"ஆரம் அல்லது அகலம் R",
  "ex.door":"🚪 கனமான கதவைத் திறத்தல்","ex.top":"🌀 பம்பரம் சுழற்றுதல்","ex.fly":"⚙️ இயந்திரத்தின் சுழல் சக்கரம்","ex.cycle":"🚲 மிதிவண்டிச் சக்கரமும் அச்சும்",
  "v.tau":"திருப்புவிசை τ = F × r","v.k":"வடிவக் காரணி k","v.I":"நிலைமத் திருப்புத்திறன் I = k·m·R²","v.a":"கோண முடுக்கம் α","v.w":"1 s பின் சுழற்சி, ω","v.f":"1 s பின் வினாடிக்குச் சுற்றுகள்",
  "u.a":"ரேடியன்/s²","u.w":"ரேடியன்/s",
  "k.door":"கீலில் கதவு","k.top":"கூம்பு","k.fly":"திண்ம வட்டு","k.cycle":"வளையம் (விளிம்பு)",
  "t1":"திருப்புவிசை τ = F × r = {F} N × {r} m = {tau} N·m.",
  "t2":"நிலைமத் திருப்புத்திறன் I = {k} × {m} × {R}² = {I} kg·m², எனவே α = τ ÷ I = {a} ரேடியன்/s². 1 s பின் அது {w} ரேடியன்/s இல் சுழல்கிறது, வினாடிக்குச் சுமார் {f} சுற்றுகள்.",
  "t3":"கேளுங்கள்: அச்சிலிருந்து பாதித் தொலைவில் தள்ளினால்? திருப்புவிசை பாதியாகி {half} N·m, α வும் பாதி: {a2} ரேடியன்/s².",
  "t4.door":"கனமான கதவைக் கீலுக்கு அருகில் தள்ளுவது ஏறக்குறைய முடியாதது போலத் தோன்றும்: திருப்புக் கை மிகச் சிறியது. அதனால்தான் கைப்பிடி தொலைவான ஓரத்தில் உள்ளது.",
  "t4.top":"கயிறு மெல்லிய காம்பில் சுற்றப்படுவதால் திருப்புக் கை மிகச் சிறியது, ஆனால் பம்பரத்தின் I உம் மிகச் சிறியது: இலேசான இழுப்பு 1 s பின் வினாடிக்குச் சுமார் {f} சுற்றுகள் தருகிறது.",
  "t4.fly":"சுழல் சக்கரம் வேண்டுமென்றே கனமாகவும் அகலமாகவும் செய்யப்படுகிறது: அதன் பெரிய I தள்ளல்களுக்கு இடையிலும் இயந்திரத்தைச் சீராகச் சுழல வைக்கிறது, தையல் இயந்திரம், குயவர் சக்கரம், எஞ்சின் போல.",
  "t4.cycle":"சங்கிலி சிறிய பல்சக்கரத்தை இழுக்கிறது: குறுகிய திருப்புக் கை. இலேசான விளிம்பு (சிறிய I) எளிதில் வேகமெடுக்கிறது; அதனால்தான் பந்தய மிதிவண்டிகளின் விளிம்புகள் இலேசானவை.",
  "q1":"பலகையில்: அச்சிலிருந்து {r} m இல் {F} N விசை செயல்படுகிறது. நிறை {m} kg, R = {R} m, வடிவக் காரணி k = {k}. கோண முடுக்கம் α ஐக் காண்க.",
  "q2":"{L} m நீளமுள்ள திருகுச் சாவியின் முனையில் செங்குத்தாக {F} N விசையால் தள்ளப்படுகிறது. திருப்புவிசை என்ன?",
  "s2":"திருப்புவிசை = விசை × அச்சிலிருந்து செங்குத்துத் தொலைவு",
  "q3":"ஒரு திண்ம வட்டின் (I = ½mR²) நிறை {m} kg, ஆரம் {R} m. அதன் மீது {tau} N·m திருப்புவிசை செயல்படுகிறது. கோண முடுக்கத்தைக் காண்க.",
  "q4":"ஒரு சக்கரத்தின் I = {I} kg·m². அது α = {a} ரேடியன்/s² இல் வேகமெடுக்க வேண்டும். எவ்வளவு திருப்புவிசை தேவை?",
  "s4":"τ = I × α",
  "c.hinge":"கீல்","c.time":"நேரம் (s)","c.ex.top":"மேலிருந்து பம்பரம்","c.ex.fly":"சுழல் சக்கரம்","c.ex.cycle":"தாங்கியில் சக்கரம்: பல்சக்கரத்தில் சங்கிலி"
 },
 kn:{
   "sw.door":"ನೀನು {R} m ಅಗಲದ, {m} ಬಾಗಿಲನ್ನು ಕೀಲಿನಿಂದ {rr} m ದೂರದಲ್ಲಿ {F} N (ನ್ಯೂಟನ್: ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀಯ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀಯ.","sw.top":"ಒಂದು ದಾರ ಬುಗುರಿಯ ಕಾಂಡವನ್ನು ಅದರ ಮಧ್ಯದಿಂದ {rr} m ದೂರದಲ್ಲಿ {F} N (ನ್ಯೂಟನ್) ಬಲದಿಂದ ಎಳೆಯುತ್ತದೆ. ಬುಗುರಿ {m}, ಮಧ್ಯದಿಂದ ಅಂಚಿನವರೆಗೆ {R} m.","sw.fly":"{m} ಇರುವ ಒಂದು ಫ್ಲೈವೀಲ್, ಮಧ್ಯದಿಂದ ಅಂಚಿನವರೆಗೆ {R} m, ಅದರ ಅಚ್ಚಿನಿಂದ {rr} m ದೂರದಲ್ಲಿ {F} N (ನ್ಯೂಟನ್) ಬಲದಿಂದ ತಳ್ಳಲ್ಪಡುತ್ತದೆ.","sw.cycle":"ಸರಪಳಿ {F} N (ನ್ಯೂಟನ್) ಬಲದಿಂದ ಹಲ್ಲುಚಕ್ರವನ್ನು ಎಳೆಯುತ್ತದೆ; ಅದು {R} m ತ್ರಿಜ್ಯದ, {m} ಚಕ್ರದ ಅಚ್ಚಿನಿಂದ {rr} m ದೂರದಲ್ಲಿದೆ.","sw.fan":"ಸ್ವಿಚ್ ಆರಿಸಿದ ನಂತರ {F} N (ನ್ಯೂಟನ್) ಘರ್ಷಣೆ {R} m ರೆಕ್ಕೆಗಳ, {m} ಫ್ಯಾನಿನ ಮಧ್ಯದಿಂದ {rr} m ದೂರದಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ.","sw.gen":"{F} N ಬಲ {m}, {R} m ಗಾತ್ರದ ವಸ್ತುವಿನ ಅಕ್ಷದಿಂದ {rr} m ದೂರದಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ.","sw.idea":"<b>ಬಲಭ್ರಾಮಕ</b> ಎಂದರೆ ತಿರುಗಿಸುವ ತಳ್ಳು: ಬಲ × ತಿರುಗುವ ಬಿಂದುವಿನಿಂದ ದೂರ. ವಸ್ತುವಿನ <b>ಜಡತ್ವದ ಭ್ರಾಮಕ</b> ಅದನ್ನು ತಿರುಗಿಸುವುದು ಎಷ್ಟು ಕಷ್ಟ ಎಂದು ಹೇಳುತ್ತದೆ: ಹೆಚ್ಚು ದ್ರವ್ಯರಾಶಿ, ಅಥವಾ ದೂರದಲ್ಲಿರುವ ದ್ರವ್ಯರಾಶಿ, ಅದನ್ನು ಕಷ್ಟಗೊಳಿಸುತ್ತದೆ. ತಿರುಗುವಿಕೆ ಹೆಚ್ಚುವ ದರ = ಬಲಭ್ರಾಮಕ ÷ ಜಡತ್ವದ ಭ್ರಾಮಕ.","sw.calc":"ಬಲಭ್ರಾಮಕ = {F} × {rr} {eqT} <b>{tau} N·m</b> (ನ್ಯೂಟನ್-ಮೀಟರ್). ಜಡತ್ವದ ಭ್ರಾಮಕ = {k} (ಆಕಾರ ಅಂಶ: {kn}) × {mm} × {R} × {R} {eqI} {I} kg·m².","sw.rateUp":"ತಿರುಗುವಿಕೆ ಹೆಚ್ಚುವ ದರ = {tau} ÷ {I} {eqA} <b>ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಸೆಕೆಂಡಿಗೆ {a} ರೇಡಿಯನ್</b> (1 ಸುತ್ತು = 6.28 ರೇಡಿಯನ್).","sw.rateDown":"ನಿಧಾನವಾಗುವ ದರ = {tau} ÷ {I} {eqA} <b>ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಸೆಕೆಂಡಿಗೆ {a} ರೇಡಿಯನ್</b> (1 ಸುತ್ತು = 6.28 ರೇಡಿಯನ್).","sw.stop":"ಇಲ್ಲಿ ಇದು ನಿಧಾನವಾಗುವಿಕೆ: {w0} rad/s ನಿಂದ ಆರಂಭಿಸಿ, {w0} ÷ {a} {eqS} <b>{tstop} s</b> ನಂತರ ನಿಲ್ಲುತ್ತದೆ, ದಾರಿಯಲ್ಲಿ ಸುಮಾರು {n} ಸಲ ಸುತ್ತುತ್ತದೆ.","sw.still":"ಇಲ್ಲಿ ಇದು ನಿಧಾನವಾಗುವಿಕೆ: {w0} rad/s ನಿಂದ ಆರಂಭಿಸಿ, {ts} s ನಂತರವೂ {we} rad/s ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ, ಸುಮಾರು {n} ಸಲ ಸುತ್ತಿದೆ.","sw.after":"{w0} rad/s ನಿಂದ ಆರಂಭಿಸಿ, {ts} s ನಂತರ {w0} + {a} × {ts} {eqW} <b>{we} rad/s</b> ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ, ಸುಮಾರು {n} ಸಲ ಸುತ್ತಿದೆ.","sw.one":"ಆದ್ದರಿಂದ 1 ಸೆಕೆಂಡಿನ ನಂತರ ಅದು {a} rad/s ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ, ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು {tps} ಸುತ್ತುಗಳು.","sw.wiFar":"ಕೀಲಿನಿಂದ {rr} m ದೂರದಲ್ಲಿ, ಬಾಗಿಲಿನ {R} m ಅಂಚಿನಾಚೆ ತಳ್ಳುವುದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.wiHard":"ಯಾವ ಮನುಷ್ಯನೂ ಅಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳಲಾರ (ಗರಿಷ್ಠ ಸುಮಾರು 1,500 N): ಇದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.tryDoor":"ಮಾಡಿ ನೋಡು: ಕೀಲಿನ ಹತ್ತಿರ ತಳ್ಳು (ಚಿಕ್ಕ ಸನ್ನೆ ತೋಳು r), ಬಾಗಿಲು ನಿಧಾನವಾಗಿ ತೆರೆಯುವುದನ್ನು ನೋಡು.","sw.tryStop":"ಮಾಡಿ ನೋಡು: ಬಲ F ಕಡಿಮೆ ಮಾಡು, ಅದು ನಿಲ್ಲಲು ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ನೋಡು.","sw.try":"ಮಾಡಿ ನೋಡು: ತ್ರಿಜ್ಯ R ಎರಡು ಪಟ್ಟು ಮಾಡು, ತಿರುಗುವಿಕೆ ಹೆಚ್ಚುವ ದರ ಕಾಲು ಭಾಗಕ್ಕೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "p.md":"ಏನು ಕೇಳಲಾಗಿದೆ","p.w0":"ಆರಂಭಿಕ ಕೋನೀಯ ವೇಗ ω₀ (ರೇಡಿಯನ್/s)","p.ts":"ಸಮಯ t","ex.fan":"🌀 ಸ್ವಿಚ್ ಆರಿಸಿದ ನಂತರ ನಿಧಾನವಾಗುವ ಸೀಲಿಂಗ್ ಫ್ಯಾನ್","k.fan":"ಮೂರು ರೆಕ್ಕೆಗಳು (ಸರಳುಗಳು)","c.ex.fan":"ಕೆಳಗಿನಿಂದ ಸೀಲಿಂಗ್ ಫ್ಯಾನ್","t4.fan":"ಆರಿಸಿದಾಗ ಬೇರಿಂಗ್ ಘರ್ಷಣೆ ಭ್ರಮಣದ ವಿರುದ್ಧ ಚಿಕ್ಕ ಸ್ಥಿರ ಬಲಭ್ರಾಮಕ ಕೊಡುತ್ತದೆ; ಆದ್ದರಿಂದ ω ಸರಳರೇಖೆಯಲ್ಲಿ ಇಳಿಯುತ್ತದೆ, ನಿಲ್ಲುವ ಮೊದಲು ರೆಕ್ಕೆಗಳು ಅನೇಕ ಸುತ್ತು ತಿರುಗುತ್ತವೆ.","t8":"ಭ್ರಮಣ ಚಲನಶಾಸ್ತ್ರ, s = ut + ½at² ನಂತೆಯೇ: ω = ω₀ + αt = {w0} + {a} × {t} = {w} ರೇಡಿಯನ್/s, θ = ω₀t + ½αt² = {th} ರೇಡಿಯನ್ = {n} ಸುತ್ತುಗಳು. ಬಲಭ್ರಾಮಕದ ಕೆಲಸ W = τθ = {W} J; ಇದು ½Iω² ನ ಏರಿಕೆಗೆ ಸಮ.","t8b":"ನಿಧಾನವಾಗುವುದು: ಭ್ರಮಣದ ವಿರುದ್ಧ α = {a} ರೇಡಿಯನ್/s². {t} s ನಂತರ ω = ω₀ − αt = {w} ರೇಡಿಯನ್/s, ತಿರುಗಿದ ಕೋನ θ = {th} ರೇಡಿಯನ್ = {n} ಸುತ್ತುಗಳು. ತಡೆ ಬಲಭ್ರಾಮಕ W = τθ = {W} J ಭ್ರಮಣ ಚಲನ ಶಕ್ತಿಯನ್ನು ತೆಗೆದುಕೊಂಡಿದೆ.","t8s":"ಇದು t = ω₀ ÷ α = {ts} s ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ, θ = ω₀² ÷ (2α) = {th} ರೇಡಿಯನ್ = {n} ಸುತ್ತು ತಿರುಗಿದ ನಂತರ. {tau} N·m ಘರ್ಷಣಾ ಬಲಭ್ರಾಮಕ W = τθ = {W} J ಕೆಲಸ ಮಾಡಿತು, ಆರಂಭಿಕ ½Iω₀² ಸಂಪೂರ್ಣ.","t8z":"ಭ್ರಮಣ ಚಲನೆಯ ಸಮೀಕರಣಗಳಿಗೆ (ತಿರುಗಿದ ಕೋನ, ಸುತ್ತುಗಳು, ಕೆಲಸ W = τθ) ω = ω₀ + αt ಅಥವಾ ω = ω₀ − αt ಆರಿಸಿ.","q1u":"ಫಲಕದಲ್ಲಿ: {r} m ನಲ್ಲಿ {F} N ಬಲಭ್ರಾಮಕ I = {I} kg·m² ಇರುವ ಚಕ್ರದ ಮೇಲೆ ವರ್ತಿಸುತ್ತದೆ; ಅದು {w0} ರೇಡಿಯನ್/s ನಲ್ಲಿ ತಿರುಗುತ್ತಿದೆ. {t} s ನಂತರ ω, ಸುತ್ತುಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಬಲಭ್ರಾಮಕದ ಕೆಲಸ ಕಂಡುಹಿಡಿಯಿರಿ.","q1b":"ಫಲಕದಲ್ಲಿ: {r} m ನಲ್ಲಿ {F} N ತಡೆ ಬಲಭ್ರಾಮಕ I = {I} kg·m² ಇರುವ ಚಕ್ರದ ಮೇಲೆ ವರ್ತಿಸುತ್ತದೆ; ಅದು {w0} ರೇಡಿಯನ್/s ನಲ್ಲಿ ತಿರುಗುತ್ತಿದೆ. {t} s ನಂತರ (ಅಥವಾ ನಿಂತಾಗ) ω, ಸುತ್ತುಗಳು ಮತ್ತು ತಡೆಯ ಕೆಲಸ ಕಂಡುಹಿಡಿಯಿರಿ.","q8":"ಒಂದು ಸಾಣೆ ಚಕ್ರ ವಿರಾಮದಿಂದ α = {a} ರೇಡಿಯನ್/s² ನೊಂದಿಗೆ {t} s ತಿರುಗುತ್ತದೆ, {tau} N·m ಬಲಭ್ರಾಮಕದಿಂದ. ಅದು ಎಷ್ಟು ಸುತ್ತು ತಿರುಗುತ್ತದೆ, ಬಲಭ್ರಾಮಕ ಎಷ್ಟು ಕೆಲಸ ಮಾಡುತ್ತದೆ?","u.r":"ರೇಡಿಯನ್","und.brk":"ನಿಧಾನವಾಗುವುದು: ω = ω₀ − αt","und.up":"ವೇಗ ಹೆಚ್ಚುವುದು: ω = ω₀ + αt",
  "t5":"ಭ್ರಮಣ ತ್ರಿಜ್ಯ: I = M k², ಇಲ್ಲಿ k = √(I ÷ M) = {kg} m. ಎಲ್ಲಾ {m} kg ಅನ್ನು {kg} m ತ್ರಿಜ್ಯದ ತೆಳು ಉಂಗುರದಲ್ಲಿಟ್ಟರೆ ಜಡತ್ವ ಭ್ರಾಮಕ ಅದೇ ಇರುತ್ತದೆ.",
  "t6":"ಭ್ರಮಣ ಚಲನ ಶಕ್ತಿ: 1 s ನಂತರ ω = {w} ರೇಡಿಯನ್/s ಮತ್ತು ಚಲನ ಶಕ್ತಿ = ½Iω² = {E} J. ಇದು ಸರಿಯಾಗಿ ಟಾರ್ಕ್ ಮಾಡಿದ ಕೆಲಸ, τ × ತಿರುಗಿದ ಕೋನ.",
  "t7":"ಅಕ್ಷ ಪ್ರಮೇಯಗಳು: ಸಮಾಂತರ ಅಕ್ಷ I = I_cm + Md² (ಈ ಅಕ್ಷವನ್ನು R ದೂರ ಸರಿಸಿದರೆ mR² = {mR2} kg·m² ಸೇರುತ್ತದೆ); ಲಂಬ ಅಕ್ಷ, ಸಮತಟ್ಟಾದ ವಸ್ತುವಿಗೆ I_z = I_x + I_y, ಆದ್ದರಿಂದ ಉಂಗುರ ಅಥವಾ ಬಿಲ್ಲೆಯ ವ್ಯಾಸದ ಸುತ್ತಲಿನ I, ಕೇಂದ್ರ ಅಕ್ಷದ ಸುತ್ತಲಿನದರ ಅರ್ಧ.",
  "q5":"{m} kg ಫ್ಲೈವೀಲ್‌ನ ಜಡತ್ವ ಭ್ರಾಮಕ {I} kg·m². ಅದರ ಭ್ರಮಣ ತ್ರಿಜ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"{M} kg ದ್ರವ್ಯರಾಶಿ ಮತ್ತು {L} m ಉದ್ದದ ಏಕರೂಪ ಸರಳಿಗೆ ಕೇಂದ್ರದ ಸುತ್ತ I = ML² ÷ 12. ಸಮಾಂತರ ಅಕ್ಷ ಪ್ರಮೇಯದಿಂದ ಒಂದು ತುದಿಯ ಸುತ್ತ I ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q7":"I = {I} kg·m² ಇರುವ ಫ್ಲೈವೀಲ್ ಸೆಕೆಂಡಿಗೆ {n} ಸುತ್ತು ತಿರುಗುತ್ತದೆ. ಅದರ ಭ್ರಮಣ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಬಲಭ್ರಾಮಕ ಮತ್ತು ಜಡತ್ವದ ಭ್ರಾಮಕ",
  "fsub":"ಅಕ್ಷದಿಂದ r ದೂರದಲ್ಲಿ ಬಲ F ಬಲಭ್ರಾಮಕ τ = F·r ನೀಡುತ್ತದೆ; ಜಡತ್ವದ ಭ್ರಾಮಕ I = k·m·R² ತಿರುಗುವಿಕೆಯನ್ನು ವಿರೋಧಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ α = τ ÷ I",
  "idea":"ಬಲಭ್ರಾಮಕ ಎಂದರೆ ಬಲದ ತಿರುಗಿಸುವ ಪರಿಣಾಮ. ಅದೇ ಬಲಭ್ರಾಮಕ ಹಗುರ ಸಣ್ಣ ವಸ್ತುವನ್ನು ವೇಗವಾಗಿ, ಭಾರವಾದ ಅಗಲವಾದ ವಸ್ತುವನ್ನು ನಿಧಾನವಾಗಿ ತಿರುಗಿಸುತ್ತದೆ: ಅಕ್ಷದಿಂದ ದೂರದ ದ್ರವ್ಯರಾಶಿಯನ್ನು ತಿರುಗಿಸುವುದು ಕಷ್ಟ. ಆ ವಿರೋಧವೇ ಜಡತ್ವದ ಭ್ರಾಮಕ.",
  "p.F":"ಬಲ F","p.r":"ಭ್ರಾಮಕ ತೋಳು r (ಅಕ್ಷದಿಂದ ದೂರ)","p.m":"ದ್ರವ್ಯರಾಶಿ m","p.R":"ತ್ರಿಜ್ಯ ಅಥವಾ ಅಗಲ R",
  "ex.door":"🚪 ಭಾರವಾದ ಬಾಗಿಲು ತೆರೆಯುವುದು","ex.top":"🌀 ಬುಗುರಿ ತಿರುಗಿಸುವುದು","ex.fly":"⚙️ ಯಂತ್ರದ ಗತಿಪಾಲಕ ಚಕ್ರ","ex.cycle":"🚲 ಸೈಕಲ್ ಚಕ್ರ ಮತ್ತು ಅಚ್ಚು",
  "v.tau":"ಬಲಭ್ರಾಮಕ τ = F × r","v.k":"ಆಕಾರ ಗುಣಾಂಕ k","v.I":"ಜಡತ್ವದ ಭ್ರಾಮಕ I = k·m·R²","v.a":"ಕೋನೀಯ ವೇಗೋತ್ಕರ್ಷ α","v.w":"1 s ನಂತರ ತಿರುಗುವಿಕೆ, ω","v.f":"1 s ನಂತರ ಸೆಕೆಂಡಿಗೆ ಸುತ್ತುಗಳು",
  "u.a":"ರೇಡಿಯನ್/s²","u.w":"ರೇಡಿಯನ್/s",
  "k.door":"ಕೀಲಿನ ಮೇಲೆ ಬಾಗಿಲು","k.top":"ಶಂಕು","k.fly":"ಘನ ತಟ್ಟೆ","k.cycle":"ಉಂಗುರ (ರಿಮ್)",
  "t1":"ಬಲಭ್ರಾಮಕ τ = F × r = {F} N × {r} m = {tau} N·m.",
  "t2":"ಜಡತ್ವದ ಭ್ರಾಮಕ I = {k} × {m} × {R}² = {I} kg·m², ಆದ್ದರಿಂದ α = τ ÷ I = {a} ರೇಡಿಯನ್/s². 1 s ನಂತರ ಅದು {w} ರೇಡಿಯನ್/s ನಲ್ಲಿ ತಿರುಗುತ್ತದೆ, ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು {f} ಸುತ್ತುಗಳು.",
  "t3":"ಕೇಳಿ: ಅಕ್ಷದಿಂದ ಅರ್ಧ ದೂರದಲ್ಲಿ ತಳ್ಳಿದರೆ? ಬಲಭ್ರಾಮಕ ಅರ್ಧವಾಗಿ {half} N·m, α ಕೂಡ ಅರ್ಧ: {a2} ರೇಡಿಯನ್/s².",
  "t4.door":"ಭಾರವಾದ ಬಾಗಿಲನ್ನು ಕೀಲಿನ ಹತ್ತಿರ ತಳ್ಳುವುದು ಬಹುತೇಕ ಅಸಾಧ್ಯವೆನಿಸುತ್ತದೆ: ಭ್ರಾಮಕ ತೋಳು ತುಂಬಾ ಚಿಕ್ಕದು. ಅದಕ್ಕೇ ಹಿಡಿಕೆ ದೂರದ ಅಂಚಿನಲ್ಲಿರುತ್ತದೆ.",
  "t4.top":"ದಾರ ತೆಳ್ಳನೆಯ ಕಾಂಡಕ್ಕೆ ಸುತ್ತಿರುವುದರಿಂದ ಭ್ರಾಮಕ ತೋಳು ತುಂಬಾ ಚಿಕ್ಕದು, ಆದರೆ ಬುಗುರಿಯ I ಕೂಡ ತುಂಬಾ ಚಿಕ್ಕದು: ಹಗುರ ಎಳೆತ 1 s ನಂತರ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು {f} ಸುತ್ತುಗಳನ್ನು ನೀಡುತ್ತದೆ.",
  "t4.fly":"ಗತಿಪಾಲಕ ಚಕ್ರವನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಭಾರ ಮತ್ತು ಅಗಲವಾಗಿ ಮಾಡುತ್ತಾರೆ: ಅದರ ದೊಡ್ಡ I ತಳ್ಳುವಿಕೆಗಳ ನಡುವೆಯೂ ಯಂತ್ರವನ್ನು ಸರಾಗವಾಗಿ ತಿರುಗಿಸುತ್ತದೆ, ಹೊಲಿಗೆ ಯಂತ್ರ, ಕುಂಬಾರನ ಚಕ್ರ, ಎಂಜಿನ್‌ನಂತೆ.",
  "t4.cycle":"ಸರಪಳಿ ಸಣ್ಣ ಹಲ್ಲುಚಕ್ರವನ್ನು ಎಳೆಯುತ್ತದೆ: ಚಿಕ್ಕ ಭ್ರಾಮಕ ತೋಳು. ಹಗುರ ರಿಮ್ (ಸಣ್ಣ I) ಸುಲಭವಾಗಿ ವೇಗ ಪಡೆಯುತ್ತದೆ; ಅದಕ್ಕೇ ಓಟದ ಸೈಕಲ್‌ಗಳ ರಿಮ್‌ಗಳು ಹಗುರ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಅಕ್ಷದಿಂದ {r} m ನಲ್ಲಿ {F} N ಬಲ ವರ್ತಿಸುತ್ತದೆ. ದ್ರವ್ಯರಾಶಿ {m} kg, R = {R} m, ಆಕಾರ ಗುಣಾಂಕ k = {k}. ಕೋನೀಯ ವೇಗೋತ್ಕರ್ಷ α ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{L} m ಉದ್ದದ ಸ್ಪ್ಯಾನರ್‌ನ ತುದಿಯಲ್ಲಿ ಲಂಬಕೋನದಲ್ಲಿ {F} N ಬಲದಿಂದ ತಳ್ಳಲಾಗಿದೆ. ಬಲಭ್ರಾಮಕ ಎಷ್ಟು?",
  "s2":"ಬಲಭ್ರಾಮಕ = ಬಲ × ಅಕ್ಷದಿಂದ ಲಂಬ ದೂರ",
  "q3":"ಒಂದು ಘನ ತಟ್ಟೆಯ (I = ½mR²) ದ್ರವ್ಯರಾಶಿ {m} kg, ತ್ರಿಜ್ಯ {R} m. ಅದರ ಮೇಲೆ {tau} N·m ಬಲಭ್ರಾಮಕ ವರ್ತಿಸುತ್ತದೆ. ಕೋನೀಯ ವೇಗೋತ್ಕರ್ಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಚಕ್ರದ I = {I} kg·m². ಅದು α = {a} ರೇಡಿಯನ್/s² ನಲ್ಲಿ ವೇಗ ಪಡೆಯಬೇಕು. ಎಷ್ಟು ಬಲಭ್ರಾಮಕ ಬೇಕು?",
  "s4":"τ = I × α",
  "c.hinge":"ಕೀಲು","c.time":"ಸಮಯ (s)","c.ex.top":"ಮೇಲಿನಿಂದ ಬುಗುರಿ","c.ex.fly":"ಗತಿಪಾಲಕ ಚಕ್ರ","c.ex.cycle":"ಸ್ಟ್ಯಾಂಡ್ ಮೇಲೆ ಚಕ್ರ: ಹಲ್ಲುಚಕ್ರದ ಮೇಲೆ ಸರಪಳಿ"
 }
},
// rb = words that win this topic over Moments (torque/door/hinge); xdoor … = example words used by pickEx once the topic is chosen
kw:{
  en:{law:["moment of inertia","rotational inertia","angular acceleration","τ = iα","τ=iα","rotational dynamics"],
    ex:{fan:["ceiling fan slow", "fan switched off", "fan blades"],door:["heavy door","door swing"],top:["spinning top","top spin"],fly:["flywheel","fly wheel"],cycle:["bicycle wheel","cycle wheel","sprocket","wheel and axle"]},
    param:{F:["force"],r:["distance"],m:["mass"],R:["radius"]},
    rb:["ceiling fan slow","fan switched off","angular deceleration","rotational kinematics","work done by a torque","work done by torque","spins up from","moment of inertia","rotational inertia","angular acceleration","flywheel","spinning top","sprocket","wheel and axle"],
    xdoor:["door","hinge"],xtop:[" top "],xfly:["flywheel","fly wheel"],xcycle:["bicycle","cycle","sprocket","axle","chain"],brk:["switched off", "slows down", "slowing down", "spins down", "brake", "braking"],up:["spins up", "speeds up from", "starts from rest", "angle turned"],xfan:["ceiling fan", "fan switched"]},
  es:{law:["momento de inercia","inercia rotacional","aceleración angular","dinámica de rotación","momento de torsión"],
    ex:{fan:["ventilador de techo", "ventilador apagado"],door:["puerta pesada"],top:["trompo","peonza"],fly:["volante de inercia"],cycle:["rueda de bicicleta","piñón","rueda y eje"]},
    param:{F:["fuerza"],r:["brazo"],m:["masa"],R:["radio"]},
    rb:["ventilador de techo apagado","desaceleración angular","cinemática de rotación","trabajo de un par","momento de inercia","inercia rotacional","aceleración angular","volante de inercia","trompo","peonza","momento de torsión"],
    xdoor:["puerta","bisagra"],xtop:["trompo","peonza"],xfly:["volante"],xcycle:["bicicleta","piñón","cadena"],brk:["apagado", "frena", "frenando", "se detiene"],up:["acelera desde", "parte del reposo"],xfan:["ventilador"]},
  hi:{law:["जड़त्व आघूर्ण","जड़त्व-आघूर्ण","कोणीय त्वरण","घूर्णी गति","बल आघूर्ण"],
    ex:{fan:["छत का पंखा", "पंखुड़ियाँ"],door:["भारी दरवाज़"],top:["लट्टू"],fly:["गतिपालक","फ्लाईव्हील"],cycle:["साइकिल का पहिया","साइकिल के पहिये"]},
    param:{F:["बल"],r:["आघूर्ण भुजा"],m:["द्रव्यमान"],R:["त्रिज्या"]},
    rb:["धीमा होता छत का पंखा","घूर्णी शुद्धगतिकी","बल आघूर्ण का कार्य","जड़त्व आघूर्ण","जड़त्व-आघूर्ण","कोणीय त्वरण","लट्टू","गतिपालक","फ्लाईव्हील"],
    xdoor:["दरवाज़","दरवाज","कब्ज़"],xtop:["लट्टू"],xfly:["गतिपालक","फ्लाईव्हील"],xcycle:["साइकिल","चेन"],brk:["बंद करने", "धीमा होता", "ब्रेक"],up:["विराम से", "तेज़ होता"],xfan:["पंखा", "पंखे"]},
  te:{law:["జడత్వ భ్రామక","కోణీయ త్వరణ","బల భ్రామక","భ్రమణ గతి"],
    ex:{fan:["సీలింగ్ ఫ్యాన్", "ఫ్యాన్ రెక్కలు"],door:["బరువైన తలుపు"],top:["బొంగర"],fly:["గతిపాలక","ఫ్లైవీల్"],cycle:["సైకిల్ చక్ర"]},
    param:{F:["బలం"],r:["భ్రామక భుజం"],m:["ద్రవ్యరాశి"],R:["వ్యాసార్థం"]},
    rb:["నెమ్మదించే సీలింగ్ ఫ్యాన్","భ్రమణ గతిశాస్త్ర","బల భ్రామకం చేసిన పని","జడత్వ భ్రామక","కోణీయ త్వరణ","బొంగర","గతిపాలక","ఫ్లైవీల్"],
    xdoor:["తలుపు","బందు"],xtop:["బొంగర"],xfly:["గతిపాలక","ఫ్లైవీల్"],xcycle:["సైకిల్","గొలుసు"],brk:["స్విచ్ ఆపాక", "నెమ్మదించ", "బ్రేక్"],up:["నిశ్చల స్థితి నుంచి", "వేగం పెరుగ"],xfan:["ఫ్యాన్"]},
  ta:{law:["நிலைமத் திருப்புத்திறன்","கோண முடுக்கம்","திருப்புவிசை","சுழற்சி இயக்கம்"],
    ex:{fan:["கூரை மின்விசிறி", "மின்விசிறி இறக்கை"],door:["கனமான கதவு"],top:["பம்பர"],fly:["சுழல் சக்கர","ஃப்ளைவீல்"],cycle:["மிதிவண்டிச் சக்கர","சைக்கிள் சக்கர"]},
    param:{F:["விசை"],r:["திருப்புக் கை"],m:["நிறை"],R:["ஆரம்"]},
    rb:["மெதுவாகும் கூரை மின்விசிறி","சுழற்சி இயக்கவியல்","திருப்புவிசையின் வேலை","நிலைமத் திருப்புத்திறன்","கோண முடுக்கம்","பம்பர","சுழல் சக்கர","ஃப்ளைவீல்"],
    xdoor:["கதவு","கதவை","கீல"],xtop:["பம்பர"],xfly:["சுழல் சக்கர","ஃப்ளைவீல்"],xcycle:["மிதிவண்டி","சைக்கிள்","சங்கிலி"],brk:["அணைத்த", "மெதுவாகும்", "தடுப்பு"],up:["ஓய்விலிருந்து", "வேகமாகும்"],xfan:["மின்விசிறி"]},
  kn:{law:["ಜಡತ್ವದ ಭ್ರಾಮಕ","ಕೋನೀಯ ವೇಗೋತ್ಕರ್ಷ","ಬಲಭ್ರಾಮಕ","ಭ್ರಮಣ ಚಲನೆ"],
    ex:{fan:["ಸೀಲಿಂಗ್ ಫ್ಯಾನ್", "ಫ್ಯಾನ್ ರೆಕ್ಕೆ"],door:["ಭಾರವಾದ ಬಾಗಿಲು"],top:["ಬುಗುರಿ"],fly:["ಗತಿಪಾಲಕ","ಫ್ಲೈವೀಲ್"],cycle:["ಸೈಕಲ್ ಚಕ್ರ"]},
    param:{F:["ಬಲ"],r:["ಭ್ರಾಮಕ ತೋಳು"],m:["ದ್ರವ್ಯರಾಶಿ"],R:["ತ್ರಿಜ್ಯ"]},
    rb:["ನಿಧಾನವಾಗುವ ಸೀಲಿಂಗ್ ಫ್ಯಾನ್","ಭ್ರಮಣ ಚಲನಶಾಸ್ತ್ರ","ಬಲಭ್ರಾಮಕದ ಕೆಲಸ","ಜಡತ್ವದ ಭ್ರಾಮಕ","ಕೋನೀಯ ವೇಗೋತ್ಕರ್ಷ","ಬುಗುರಿ","ಗತಿಪಾಲಕ","ಫ್ಲೈವೀಲ್"],
    xdoor:["ಬಾಗಿಲ","ಕೀಲು"],xtop:["ಬುಗುರಿ"],xfly:["ಗತಿಪಾಲಕ","ಫ್ಲೈವೀಲ್"],xcycle:["ಸೈಕಲ್","ಸರಪಳಿ"],brk:["ಸ್ವಿಚ್ ಆರಿಸಿದ", "ನಿಧಾನವಾಗುವ", "ತಡೆ"],up:["ವಿರಾಮದಿಂದ", "ವೇಗ ಹೆಚ್ಚು"],xfan:["ಫ್ಯಾನ್"]}
}
});
})(window.TB);
