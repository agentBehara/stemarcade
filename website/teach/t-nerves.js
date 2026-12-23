// Nervous System & Reflex Arc — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='nerves', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, CAR=10;   // a dropped ruler falls ½·g·t²; a car at 36 km/h = 10 m/s goes 10·t before the foot moves
// the arc on the canvas: receptor → sensory neuron → spinal cord / brain → motor neuron → muscle
const ARC=[[70,410],[150,330],[400,330],[480,330],[560,330],[810,330],[890,410]];
const seg=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
const along=(pts,f)=>{ const L=[]; let T=0; for(let i=0;i<pts.length-1;i++){ const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]); L.push(l); T+=l; }
  let s=clamp(f,0,1)*T; for(let i=0;i<L.length;i++){ if(s<=L[i]) return seg(pts[i],pts[i+1],s/L[i]); s-=L[i]; } return pts[pts.length-1]; };
const MD=['⚡','📈','🧠'], mi=p=>Math.max(0,MD.indexOf(p.md));
// membrane potential (mV) of one action potential, time in ms: rest −70, threshold −55, peak +30, undershoot −80
const sm=(a,b,f)=>a+(b-a)*(1-Math.cos(Math.PI*clamp(f,0,1)))/2;
const AP=m=>m<1?-70:m<1.2?sm(-70,-55,(m-1)/0.2):m<1.7?sm(-55,30,(m-1.2)/0.5):m<2.5?sm(30,-80,(m-1.7)/0.8):m<4?sm(-80,-70,(m-2.5)/1.5):-70;
TB.topic({
id:ID, subj:'bio', ord:13, short:'t = d ÷ v',
hint:[],
route:[{kw:'nrv',s:6},{kw:'apw',s:32},{kw:'brw',s:10}],   // reflex / reaction time / neuron words: beat car-braking and motion words of other topics
formula:'t = d ÷ v + delay',
params:{ md:{l:'p.md',choice:MD}, d:{l:'p.d',u:'m',min:0.1,max:3,step:0.05,kind:'length'}, v:{l:'p.v',u:'m/s',min:0.5,max:120,step:0.5,kind:'speed'}, dl:{l:'p.dl',u:'ms',min:0,max:1000,step:5} },
examples:[
  {id:'pan',set:{md:'⚡',d:1,v:60,dl:20},cns:'spine'},
  {id:'ruler',set:{md:'⚡',d:1.3,v:60,dl:180},cns:'brain'},
  {id:'knee',set:{md:'⚡',d:1,v:80,dl:5},cns:'spine'},
  {id:'ball',set:{md:'⚡',d:1.5,v:60,dl:700},cns:'brain'}
],
calc(p){ const tr=p.d/p.v*1000, T=tr+p.dl, s=T/1000; return {tr,T,ruler:0.5*G*s*s*100,car:CAR*s,m:mi(p)}; },
vals(p,r){ return [[tx('p.md'),tx('m.'+r.m)],[tx('p.d'),fmt(p.d)+' m'],[tx('p.v'),fmt(p.v)+' m/s'],[tx('v.tr'),fmt(r.tr,1)+' ms'],[tx('p.dl'),fmt(p.dl)+' ms'],[tx('v.T'),fmt(r.T,1)+' ms'],[tx('v.ruler'),fmt(r.ruler,1)+' cm'],[tx('v.car'),fmt(r.car,2)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], sp=ex.cns==='spine', S=(k,v)=>tx('sw.'+k,v), id=['pan','ruler','knee','ball'].includes(ex.id)?ex.id:'pan';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+id)+' '+S('trav',{d:fmt(p.d),v:fmt(p.v)}));
  out.push(S('arc')+' '+S(sp?'reflex':'brain'));
  out.push(S('time',{d:fmt(p.d),v:fmt(p.v),tr:fmt(r.tr,1)}));
  out.push(S(sp?'totSp':'totBr',{dl:fmt(p.dl),tr:fmt(r.tr,1),T:fmt(r.T,1),ruler:fmt(r.ruler,1),car:fmt(r.car,2)}));
  out.push(S('x_'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{d:fmt(p.d),v:fmt(p.v),tr:fmt(r.tr,1)}),tx('t2.'+ex.cns,{dl:fmt(p.dl),T:fmt(r.T,1)}),tx('t3.'+ex.id),tx('t4',{T:fmt(r.T,1),h:fmt(r.ruler,1),m:fmt(r.car,2)}),tx('t5.'+r.m,{v:fmt(p.v)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, f=fin?1:clamp((t%3.2)/2.6,0,1), tau=f*r.T, half=r.tr/2;   // tau = real time (ms) shown in this frame
  const done=tau>=r.T-1e-9, mv=done?1:0;
  // ---- top left: the situation (the response starts only when the signal reaches the muscle)
  c.save(); rr(c,10,48,440,212,14); c.clip();
  if(id==='pan'){ c.fillStyle='#eceff1'; c.fillRect(10,48,440,212); c.fillStyle='#546e7a'; c.fillRect(60,200,240,60); c.fillStyle='#ff7043'; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(110+i*20,200); c.quadraticCurveTo(120+i*20,180-6*Math.sin(t*9+i),130+i*20,200); c.fill(); }
    c.fillStyle='#37474f'; rr(c,80,170,140,30,8); c.fill(); c.fillRect(220,180,90,10);
    c.strokeStyle='rgba(176,190,197,0.8)'; c.lineWidth=3; for(let i=0;i<3;i++){ const y=150-((t*40+i*25)%60); c.beginPath(); c.moveTo(120+i*30,y+20); c.quadraticCurveTo(130+i*30,y+10,120+i*30,y); c.stroke(); }
    const hx=done?400:320; c.fillStyle='#ffcc80'; rr(c,hx,160,56,30,12); c.fill(); c.fillRect(hx+50,166,90,20); }
  else if(id==='ruler'){ c.fillStyle='#fff8e1'; c.fillRect(10,48,440,212); const fs=Math.min(tau,r.T)/1000, yy=44+Math.min(0.5*G*fs*fs*100,32)*6;   // 6 px per cm; 0 cm mark starts at the fingers
    c.fillStyle='#ffd54f'; c.fillRect(200,yy,36,180); c.fillStyle='#5d4037'; c.font='700 10px '+CF; c.textAlign='left';
    for(let k=0;k<=30;k+=5){ c.fillRect(200,yy+180-k*6,10,2); c.fillText(String(k),212,yy+180-k*6+4); }
    c.fillStyle='#ffcc80'; rr(c,done?150:140,215,50,18,8); c.fill(); rr(c,done?236:246,215,50,18,8); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(130,224); c.lineTo(310,224); c.stroke(); c.setLineDash([]); }
  else if(id==='knee'){ c.fillStyle='#e0f2f1'; c.fillRect(10,48,440,212); c.fillStyle='#8d6e63'; c.fillRect(60,150,200,16); c.fillRect(70,166,12,90); c.fillRect(240,166,12,90);
    c.fillStyle='#5c6bc0'; rr(c,80,110,170,34,12); c.fill(); const ang=done?-0.9:0; c.save(); c.translate(250,128); c.rotate(ang); c.fillStyle='#ffcc80'; rr(c,-12,0,26,110,10); c.fill(); c.fillStyle='#424242'; rr(c,-16,100,40,16,6); c.fill(); c.restore();
    const hs=fin?0:Math.max(0,0.6-f*3); c.save(); c.translate(330,80); c.rotate(-0.5+hs); c.fillStyle='#b0bec5'; c.fillRect(-4,0,8,70); c.fillStyle='#e57373'; rr(c,-22,62,44,16,6); c.fill(); c.restore(); }
  else { c.fillStyle='#81c784'; c.fillRect(10,48,440,212); c.fillStyle='#616161'; c.fillRect(10,130,440,100); c.strokeStyle='#fff'; c.lineWidth=3; c.setLineDash([20,14]); c.beginPath(); c.moveTo(10,180); c.lineTo(450,180); c.stroke(); c.setLineDash([]);
    const cx=40+clamp(Math.min(tau,r.T)/1000*CAR*14,0,260); c.fillStyle='#e53935'; rr(c,cx,190,90,30,8); c.fill(); rr(c,cx+18,172,50,22,6); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(cx+20,222,9,0,7); c.arc(cx+70,222,9,0,7); c.fill();
    const bx=400-60*f; c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(bx,150,12,0,7); c.fill(); c.strokeStyle='#f57f17'; c.lineWidth=2; c.beginPath(); c.arc(bx,150,12,t*4,t*4+2); c.stroke(); }
  c.restore();
  label(c,tx('c.timer',{t:fmt(Math.min(tau,r.T),0)}),230,30,done?THEME.good:THEME.ink,16);
  // ---- top right: the numbers
  const extra=id==='ruler'?tx('c.ruler',{h:fmt(r.ruler,1)}):id==='ball'?tx('c.car',{m:fmt(r.car,2)}):tx('c.total',{t:fmt(r.T,1)});
  readout(c,['t = d ÷ v + '+tx('c.delayw'),`${fmt(p.d)} m ÷ ${fmt(p.v)} m/s = ${fmt(r.tr,1)} ms`,`${fmt(r.tr,1)} + ${fmt(p.dl)} = ${fmt(r.T,1)} ms`,extra],470,40);
  if(r.m===1){ // ---- action potential: graph (left) and the impulse moving along an axon (right)
    c.fillStyle=THEME.panel; rr(c,10,272,470,262,12); c.fill(); rr(c,490,272,460,262,12); c.fill();
    const X0=70, X1=460, yV=V=>300+(40-V)/130*196, xm=m=>X0+(X1-X0)*m/5, cur=fin?1.75:(t%3.2)/3.2*5;
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(X0,292); c.lineTo(X0,500); c.lineTo(X1,500); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; for(const V of [30,0,-55,-70]){ c.fillText(String(V).replace('-','−'),X0-6,yV(V)+4); }
    c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(X0,yV(-70)); c.lineTo(X1,yV(-70)); c.moveTo(X0,yV(-55)); c.lineTo(X1,yV(-55)); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); for(let m=0;m<=5.001;m+=0.05){ const x=xm(m), y=yV(AP(m)); m?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(xm(cur),yV(AP(cur)),6,0,7); c.fill();
    c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='left'; c.fillText(tx('c.mv'),X0+4,286,380); c.textAlign='right'; c.fillText(tx('c.ms'),X1,518,300);
    label(c,tx('c.rest'),150,yV(-70)+16,THEME.muted,11); label(c,tx('c.thr'),400,yV(-55)-12,THEME.muted,11);
    label(c,tx('c.dep'),xm(1.45)-70,yV(5),THEME.gold,12); label(c,tx('c.rep'),xm(2.1)+80,yV(-20),THEME.vel,12);
    // axon: + and − on both sides of the membrane; the impulse zone (inside +) runs along it
    const ax0=510, ax1=930, xp=ax0+(fin?0.5:((t*Math.min(1.2,0.15+p.v/100))%1.3)/1.3)*(ax1-ax0+80)-40;
    c.fillStyle='#ffe0b2'; rr(c,ax0,352,ax1-ax0,56,26); c.fill(); c.fillStyle='#fff3e0'; rr(c,ax0,362,ax1-ax0,36,16); c.fill();
    c.fillStyle='rgba(255,213,79,0.55)'; c.fillRect(clamp(xp-22,ax0,ax1),352,clamp(xp+22,ax0,ax1)-clamp(xp-22,ax0,ax1),56);
    c.font='900 15px '+CF; c.textAlign='center'; c.textBaseline='middle';
    for(let x=ax0+16;x<ax1;x+=28){ const on=Math.abs(x-xp)<24; c.fillStyle=on?THEME.vel:THEME.force; c.fillText(on?'−':'+',x,340); c.fillText(on?'−':'+',x,420); c.fillStyle=on?THEME.force:THEME.vel; c.fillText(on?'+':'−',x,372); c.fillText(on?'+':'−',x,388); }
    c.textBaseline='alphabetic'; c.lineWidth=3;
    if(xp>ax0&&xp<ax1){ c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(xp,312); c.lineTo(xp,350); c.lineTo(xp-5,342); c.moveTo(xp,350); c.lineTo(xp+5,342); c.stroke(); c.fillStyle=THEME.gold; c.font='800 12px '+CF; c.fillText('Na⁺',xp,306); }
    if(xp-40>ax0&&xp-40<ax1){ c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(xp-40,412); c.lineTo(xp-40,448); c.lineTo(xp-45,440); c.moveTo(xp-40,448); c.lineTo(xp-35,440); c.stroke(); c.fillStyle=THEME.vel; c.font='800 12px '+CF; c.fillText('K⁺',xp-40,462); }
    label(c,tx('c.axon',{v:fmt(p.v)}),720,290,THEME.ink,13); label(c,tx('c.inout'),720,500,THEME.muted,11);
    return; }
  if(r.m===2){ // ---- human brain (side view) and the divisions of the nervous system
    c.fillStyle=THEME.panel; rr(c,10,272,470,262,12); c.fill(); rr(c,490,272,460,262,12); c.fill();
    const k=fin?-1:Math.floor(t/1.1)%9, glow=i=>k===i?THEME.gold:null, F='#f48fb1', Mi='#ffb74d', Hb='#81c784';
    c.fillStyle='#bdbdbd'; c.fillRect(268,470,16,60);
    c.fillStyle=glow(0)||F; c.beginPath(); c.ellipse(215,370,150,78,0,0,7); c.fill();
    c.strokeStyle='rgba(120,40,80,0.45)'; c.lineWidth=2; for(let i=0;i<6;i++){ c.beginPath(); c.arc(120+i*36,345+(i%2)*20,18,3.6,5.9); c.stroke(); }
    c.strokeStyle=glow(1)||'#ad1457'; c.lineWidth=6; c.beginPath(); c.arc(220,420,60,3.5,5.9); c.stroke();
    c.fillStyle=glow(2)||'#ce93d8'; c.beginPath(); c.ellipse(232,402,20,12,0,0,7); c.fill();
    c.fillStyle=glow(3)||'#ba68c8'; c.beginPath(); c.ellipse(222,428,16,9,0,0,7); c.fill();
    c.fillStyle=glow(4)||Mi; c.beginPath(); c.ellipse(262,432,16,11,0,0,7); c.fill();
    c.fillStyle=glow(5)||Hb; c.beginPath(); c.ellipse(272,455,18,12,0,0,7); c.fill();
    c.fillStyle=glow(6)||'#66bb6a'; c.beginPath(); c.ellipse(345,452,48,30,0,0,7); c.fill(); c.strokeStyle='rgba(27,94,32,0.6)'; c.lineWidth=1.5; for(let i=0;i<5;i++){ c.beginPath(); c.arc(345,452,10+i*7,3.4,5.2); c.stroke(); }
    c.fillStyle=glow(7)||'#43a047'; rr(c,266,466,22,28,8); c.fill();
    c.fillStyle=glow(8)||'#bdbdbd'; c.fillRect(268,494,16,36);
    const L=[[0,'br.cer',150,330,80,292],[1,'br.cc',200,392,60,400],[2,'br.thal',232,402,110,440],[3,'br.hyp',222,428,110,470],[4,'br.mid',262,432,420,300],[5,'br.pons',272,455,420,330],[6,'br.cbl',360,440,420,362],[7,'br.med',277,480,420,470],[8,'br.sc',276,515,420,505]];
    L.forEach(([i,key,ax,ay,lx,ly])=>{ c.strokeStyle=k===i?THEME.gold:THEME.muted; c.lineWidth=1.3; c.beginPath(); c.moveTo(ax,ay); c.lineTo(lx,ly); c.stroke(); label(c,tx(key),lx,ly,k===i?THEME.gold:THEME.ink,11); });
    c.font='700 11px '+CF; c.textAlign='left'; [['br.F',F],['br.M',Mi],['br.H',Hb]].forEach(([key,col],i)=>{ c.fillStyle=col; rr(c,22+i*150,512,12,12,3); c.fill(); c.fillStyle=THEME.ink; c.fillText(tx(key),38+i*150,522,108); });
    // tree of divisions
    const B=(key,x,y,w,col)=>{ c.fillStyle=col; rr(c,x-w/2,y-15,w,30,8); c.fill(); c.fillStyle='#10233f'; c.font='800 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx(key),x,y,w-8); c.textBaseline='alphabetic'; };
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(720,310); c.lineTo(605,350); c.moveTo(720,310); c.lineTo(835,350); c.moveTo(835,365); c.lineTo(700,410); c.moveTo(835,365); c.lineTo(860,410); c.moveTo(860,425); c.lineTo(800,470); c.moveTo(860,425); c.lineTo(900,470); c.stroke();
    B('ns.ns',720,300,220,'#b0bec5'); B('ns.cns',605,355,210,'#f48fb1'); B('ns.pns',835,355,210,'#90caf9'); B('ns.som',690,420,150,'#a5d6a7'); B('ns.ans',860,420,140,'#ffe082'); B('ns.sym',800,485,100,'#ffcc80'); B('ns.par',900,485,96,'#ffcc80');
    const pf=fin?0.6:(t*0.4)%1; c.fillStyle=THEME.force; c.beginPath(); c.arc(605+pf*230,370+Math.sin(pf*Math.PI)*22,5,0,7); c.fill();
    return; }
  // ---- middle: the reflex arc; the signal runs in, waits at the synapses, runs out
  c.lineCap='round'; c.lineWidth=7; c.strokeStyle=THEME.vel; c.beginPath(); ARC.slice(0,3).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke();
  c.strokeStyle=THEME.force; c.beginPath(); ARC.slice(4).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke();
  c.fillStyle=ex.cns==='brain'?'#f48fb1':'#ffe082'; rr(c,400,290,160,80,30); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
  c.fillStyle='#ffcc80'; c.beginPath(); c.arc(70,410,18,0,7); c.fill(); c.fillStyle='#ef9a9a'; c.beginPath(); c.ellipse(890,410,30,18,0,0,7); c.fill();
  let pos; if(tau<half) pos=along(ARC.slice(0,3),half>0?tau/half:1); else if(tau<half+p.dl) pos=[480+22*Math.sin(t*14),330]; else pos=along(ARC.slice(4),half>0?(tau-half-p.dl)/half:1);
  c.fillStyle=THEME.gold; c.shadowColor=THEME.gold; c.shadowBlur=16; c.beginPath(); c.arc(pos[0],pos[1],10,0,7); c.fill(); c.shadowBlur=0;
  label(c,tx('c.'+ex.cns),480,300,THEME.ink,15); label(c,tx('c.sens'),270,306,THEME.vel,14); label(c,tx('c.motor'),690,306,THEME.force,14);
  label(c,tx('c.rec.'+id),110,438,THEME.ink,14); label(c,tx('c.eff.'+id),850,438,THEME.ink,14);
  label(c,tx('c.dist',{d:fmt(p.d)}),480,392,THEME.muted,13);
  // ---- bottom: time line — travel in, delay, travel out
  const bx=40, bw=880, by=488, sc=bw/Math.max(r.T,1e-6), w1=half*sc, w2=p.dl*sc;
  c.fillStyle=THEME.panel; rr(c,bx-6,by-6,bw+12,30,8); c.fill();
  c.fillStyle=THEME.vel; c.fillRect(bx,by,w1,18); c.fillStyle=THEME.gold; c.fillRect(bx+w1,by,w2,18); c.fillStyle=THEME.force; c.fillRect(bx+w1+w2,by,w1,18);
  c.fillStyle=THEME.ink; c.fillRect(bx+Math.min(tau,r.T)*sc-2,by-8,4,34);
  label(c,tx('c.travel',{t:fmt(r.tr,1)}),180,467,THEME.vel,13); label(c,tx('c.delay',{t:fmt(p.dl)}),480,467,THEME.gold,13); label(c,tx('c.total',{t:fmt(r.T,1)}),790,467,THEME.ink,13);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{d:fmt(p.d),v:fmt(p.v),dl:fmt(p.dl)}),steps:[tx('s1a',{d:fmt(p.d),v:fmt(p.v),tr:fmt(r.tr,1)}),tx('s1b',{tr:fmt(r.tr,1),dl:fmt(p.dl),T:fmt(r.T,1)})],ans:tx('a1',{tr:fmt(r.tr,1),T:fmt(r.T,1)})};
  const [d2,v2]=pick([[1,50],[1.2,60],[1.5,50],[0.8,40],[1.2,80],[0.9,60]]), t2=fmt(d2/v2*1000,1);
  const q2={q:tx('q2',{d:d2,v:v2}),steps:[tx('s2a'),`${d2} ÷ ${v2} = ${fmt(d2/v2,3)} s = ${t2} ms`],ans:tx('a2',{t:t2})};
  const h3=pick([5,10,15,20,25]), s3=Math.sqrt(2*h3/100/G);
  const q3={q:tx('q3',{h:h3}),steps:[tx('s3a'),`t = √(2 × ${fmt(h3/100,2)} ÷ 9.8) = ${fmt(s3,3)} s`],ans:tx('a3',{t:fmt(s3*1000,0)})};
  const t4=pick([0.5,0.6,0.7,0.8,1]), v4=pick([10,15,20,25]);
  const q4={q:tx('q4',{t:t4,v:v4,k:fmt(v4*3.6)}),steps:[tx('s4a'),`${v4} × ${t4} = ${fmt(v4*t4,1)} m`],ans:tx('a4',{m:fmt(v4*t4,1)})};
  const r5=pick([-60,-65,-70,-75]), k5=pick([30,35,40]);
  const q5={q:tx('q5',{r:r5,k:k5}),steps:[tx('s5a'),`${k5} − (${r5}) = ${k5-r5} mV`],ans:tx('a5',{x:k5-r5})};
  const n6=pick([1,2,3,4,5]), d6=pick([0.5,1]);
  const q6={q:tx('q6',{n:n6,d:d6}),steps:[tx('s6a'),`${n6} × ${d6} ms = ${fmt(n6*d6,1)} ms`],ans:tx('a6',{t:fmt(n6*d6,1)})};
  const b7=pick([0,1,2,3,4,5]);
  const q7={q:tx('q7',{fn:tx('fn.'+b7)}),steps:[tx('s7a'),tx('fa.'+b7)],ans:tx('fa.'+b7)};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase().slice(0,16);
  nums.forEach(n=>{ if(n.kind==='speed'){ setP('v',n.v*n.f); n.kind='used'; } else if(n.kind==='length'&&n.f===1&&n.v<=3){ setP('d',n.v); n.kind='used'; } });
  if(x.has(q,x.KW.apw||[])) setP('md',MD[1],tx('m.1')); else if(x.has(q,x.KW.brw||[])) setP('md',MD[2],tx('m.2'));
  const tr=()=>x.p.d/x.p.v*1000;
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(/^ms\b/.test(a)||x.has(a,x.KW.msw)){ setP('dl',n.v); n.kind='used'; }
    else if(/^cm\b/.test(a)||x.has(a,x.KW.cmw)){ const T=Math.sqrt(2*n.v/100/G)*1000; setP('dl',Math.max(0,Math.round(T-tr())),tx('und.cm',{h:fmt(n.v),T:fmt(T,0)})); n.kind='used'; }
    else if(/^(s|sec|second)/.test(a)||x.has(a,x.KW.secw)){ const T=n.v*1000; setP('dl',Math.max(0,Math.round(T-tr())),tx('und.s',{T:fmt(T,0)})); n.kind='used'; } }); },
tests:[
  ["en","touching a hot pan: nerve signal at 60 m/s along 1 m, 20 ms delay in the spinal cord","pan",{"d":1,"v":60,"dl":20}],
  ["en","ruler drop reaction test: signal 1.3 m at 60 m/s, the brain takes 180 ms","ruler",{"d":1.3,"v":60,"dl":180}],
  ["en","knee-jerk reflex at the doctor: 1 m of neurons at 80 m/s, 5 ms","knee",{"d":1,"v":80,"dl":5}],
  ["en","driver's reaction time when a ball rolls onto the road: 1.5 m, 60 m/s, 700 ms","ball",{"d":1.5,"v":60,"dl":700}],
  ["es","toco una sartén caliente: impulso nervioso a 60 m/s por 1 m, 20 ms en la médula espinal","pan",{"d":1,"v":60,"dl":20}],
  ["es","prueba de la regla que cae: tiempo de reacción, 1.3 m a 60 m/s, cerebro 180 ms","ruler",{"d":1.3,"v":60,"dl":180}],
  ["hi","घुटने की प्रतिवर्ती क्रिया: 1 मीटर तंत्रिका, 80 m/s, 5 ms","knee",{"d":1,"v":80,"dl":5}],
  ["hi","गर्म तवा छूना: तंत्रिका आवेग 60 m/s, 1 मीटर, मेरुरज्जु में 20 ms","pan",{"d":1,"v":60,"dl":20}],
  ["te","స్కేలు పడే ప్రతిస్పందన పరీక్ష: సంకేతం 1.3 మీటర్లు, 60 m/s, మెదడు 180 ms","ruler",{"d":1.3,"v":60,"dl":180}],
  ["te","రోడ్డుపైకి బంతి వచ్చినప్పుడు డ్రైవర్ ప్రతిస్పందన కాలం: 1.5 మీటర్లు, 60 m/s, 700 ms","ball",{"d":1.5,"v":60,"dl":700}],
  ["ta","சூடான வாணலியைத் தொடுதல்: நரம்புத் தூண்டல் 60 m/s, 1 மீட்டர், தண்டுவடத்தில் 20 ms","pan",{"d":1,"v":60,"dl":20}],
  ["ta","முழங்கால் அனிச்சை செயல்: 1 மீட்டர் நரம்பு, 80 m/s, 5 ms","knee",{"d":1,"v":80,"dl":5}],
  ["kn","ರಸ್ತೆಗೆ ಚೆಂಡು ಉರುಳಿದಾಗ ಚಾಲಕನ ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ: 1.5 ಮೀಟರ್, 60 m/s, 700 ms","ball",{"d":1.5,"v":60,"dl":700}],
  ["kn","ಬೀಳುವ ಅಳತೆಪಟ್ಟಿ ಪರೀಕ್ಷೆ: ನರಕೋಶ ಸಂದೇಶ 1.3 ಮೀಟರ್, 60 m/s, ಮೆದುಳು 180 ms","ruler",{"d":1.3,"v":60,"dl":180}],
  ["en","ruler fell 20 cm in the reaction test, signal 1.3 m at 60 m/s","ruler",{"d":1.3,"v":60,"dl":180}],
  ["en","action potential of the knee-jerk reflex: nerve impulse at 80 m/s","knee",{"md":"📈","v":80}],
  ["en","parts of the brain: forebrain, midbrain and hindbrain, in the ruler drop test","ruler",{"md":"🧠"}],
  ["es","potencial de acción en el reflejo de la rodilla, impulso a 80 m/s","knee",{"md":"📈","v":80}],
  ["es","partes del encéfalo: cerebro anterior, medio y posterior, prueba de la regla","ruler",{"md":"🧠"}],
  ["hi","घुटने की प्रतिवर्ती क्रिया में क्रिया विभव, 80 m/s","knee",{"md":"📈","v":80}],
  ["hi","मस्तिष्क के भाग: अग्रमस्तिष्क, मध्यमस्तिष्क, पश्चमस्तिष्क — गेंद सड़क पर","ball",{"md":"🧠"}],
  ["te","మోకాలి ప్రతీకార చర్యలో క్రియా శక్మం, 80 m/s","knee",{"md":"📈","v":80}],
  ["te","మెదడు భాగాలు: ముందు మెదడు, మధ్య మెదడు, వెనుక మెదడు — స్కేలు పరీక్ష","ruler",{"md":"🧠"}],
  ["ta","முழங்கால் அனிச்சையில் செயல் மின்னழுத்தம், 80 m/s","knee",{"md":"📈","v":80}],
  ["ta","மூளையின் பகுதிகள்: முன்மூளை, நடுமூளை, பின்மூளை — அளவுகோல் சோதனை","ruler",{"md":"🧠"}],
  ["kn","ಮೊಣಕಾಲಿನ ಪ್ರತಿವರ್ತನದಲ್ಲಿ ಕ್ರಿಯಾ ವಿಭವ, 80 m/s","knee",{"md":"📈","v":80}],
  ["kn","ಮಿದುಳಿನ ಭಾಗಗಳು: ಮುಮ್ಮಿದುಳು, ಮಧ್ಯಮಿದುಳು, ಹಿಮ್ಮಿದುಳು — ಅಳತೆಪಟ್ಟಿ ಪರೀಕ್ಷೆ","ruler",{"md":"🧠"}]
],
i18n:{
 en:{
   "sw.ex_pan":"You touch a hot pan by mistake, and your hand jerks away.","sw.ex_ruler":"A friend drops a ruler, and you try to catch it.","sw.ex_knee":"A doctor taps just below your knee, and your leg kicks.","sw.ex_ball":"A ball rolls onto the road, and a driver must brake.","sw.trav":"The signal travels {d} m (metres) along the nerves at {v} m/s (metres each second).","sw.arc":"A <b>receptor</b> senses the change, a sensory nerve cell carries the signal in, and a motor nerve cell carries the order out to a muscle.","sw.reflex":"This is a <b>reflex</b>: it goes only through the spinal cord, so it is very fast.","sw.brain":"Here the signal goes to the <b>brain</b>, which must see and decide, so it is slower.","sw.time":"Time on the nerves: {d} ÷ {v} × 1000 = <b>{tr} ms</b> (ms: thousandths of a second).","sw.totSp":"Add {dl} ms of delay where nerve cells pass the signal on in the spinal cord: {tr} + {dl} = <b>{T} ms</b>. In that time a dropped ruler falls {ruler} cm, and a car at 36 km/h moves {car} m.","sw.totBr":"Add {dl} ms of delay for the brain to see and decide: {tr} + {dl} = <b>{T} ms</b>. In that time a dropped ruler falls {ruler} cm, and a car at 36 km/h moves {car} m.","sw.x_pan":"The hand pulls away before you feel the pain. For a small burn, cool it under running water and tell an adult.","sw.x_ruler":"The shorter the drop, the quicker your reaction. Thinking is the slow part.","sw.x_knee":"Doctors use this to check that the nerves and spinal cord work.","sw.x_ball":"A child may follow the ball, so drivers slow down near schools.","sw.try":"Try it: change the \"delay\" slider and watch the timer and the \"total\" label at the bottom.",
  "p.md":"view","m.0":"reflex arc","m.1":"nerve impulse (action potential)","m.2":"brain and nervous system","c.mv":"membrane potential (mV)","c.ms":"time (ms)","c.rest":"resting potential","c.thr":"threshold","c.dep":"depolarisation: Na⁺ in","c.rep":"repolarisation: K⁺ out","c.axon":"axon: impulse at {v} m/s","c.inout":"outside / membrane / inside","br.cer":"cerebrum","br.cc":"corpus callosum","br.thal":"thalamus","br.hyp":"hypothalamus","br.mid":"midbrain","br.pons":"pons","br.cbl":"cerebellum","br.med":"medulla oblongata","br.sc":"spinal cord","br.F":"forebrain","br.M":"midbrain","br.H":"hindbrain","ns.ns":"nervous system","ns.cns":"CNS: brain + spinal cord","ns.pns":"PNS: cranial + spinal nerves","ns.som":"somatic: skeletal muscles","ns.ans":"autonomic: organs","ns.sym":"sympathetic","ns.par":"parasympathetic","t5.0":"The neuron is the unit of the nervous system: dendrites bring signals to the cell body (cyton), and the axon carries them away to synaptic knobs. Myelinated axons, with gaps called nodes of Ranvier, conduct faster than non-myelinated ones.","t5.1":"At rest the axon membrane is polarised: inside −70 mV, with more K⁺ inside and more Na⁺ outside (kept by the Na⁺/K⁺ pump). A stimulus opens Na⁺ channels: Na⁺ rushes in and the inside becomes about +30 mV (depolarisation, the action potential). K⁺ then flows out (repolarisation). This wave moves along the axon at {v} m/s.","t5.2":"Forebrain: cerebrum (thinking, memory, voluntary actions; two hemispheres joined by the corpus callosum), thalamus (relay of sensory signals), hypothalamus (temperature, hunger, thirst, hormones). Midbrain: reflexes of sight and hearing. Hindbrain: pons, cerebellum (balance, posture) and medulla (breathing, heartbeat, blood pressure).","t6":"Synapses: at an electrical synapse current passes directly between touching membranes (very fast, rare in humans). At a chemical synapse the axon terminal releases a neurotransmitter (such as acetylcholine) into the synaptic cleft; it binds receptors on the next neuron — this is why every synapse adds a short delay.","t7":"Divisions: the CNS (brain and spinal cord) processes information; the PNS (cranial and spinal nerves) carries it. Somatic nerves go to skeletal muscles; autonomic nerves (sympathetic and parasympathetic) go to the heart, gut and glands. The visceral nervous system links the CNS with the internal organs.","q5":"An axon has a resting potential of {r} mV. During the action potential the inside reaches +{k} mV. By how much does the membrane potential change?","s5a":"Change = peak − resting potential","a5":"{x} mV","q6":"A reflex pathway has {n} chemical synapses, each with a delay of {d} ms. What is the total synaptic delay?","s6a":"At each chemical synapse a neurotransmitter must cross the cleft and bind receptors, so the delays add up.","a6":"{t} ms","q7":"Which part of the brain {fn}?","s7a":"Recall the forebrain, midbrain and hindbrain and the jobs of their parts.","fn.0":"keeps balance and posture while you ride a bicycle","fn.1":"controls breathing, heartbeat and blood pressure","fn.2":"controls body temperature, hunger and thirst and the pituitary gland","fn.3":"is used for thinking, memory and voluntary movement","fn.4":"controls reflexes of sight and hearing, like turning towards a sound","fn.5":"joins the left and right cerebral hemispheres","fa.0":"the cerebellum (hindbrain)","fa.1":"the medulla oblongata (hindbrain)","fa.2":"the hypothalamus (forebrain)","fa.3":"the cerebrum (forebrain)","fa.4":"the midbrain","fa.5":"the corpus callosum (forebrain)",
  "name":"Nervous System & Reflex Arc",
  "fsub":"time = distance along the nerves ÷ speed of the signal + delay at the synapses",
  "idea":"A receptor senses a change, a sensory neuron carries the signal to the spinal cord or brain, and a motor neuron carries the order to a muscle. A reflex goes through the spinal cord, so it is very fast; a decision in the brain takes longer.",
  "p.d":"length of the nerve path","p.v":"signal speed","p.dl":"delay at synapses / brain",
  "ex.pan":"🍳 Touching a hot pan","ex.ruler":"📏 Ruler-drop reaction test","ex.knee":"🦵 Knee-jerk test at the doctor","ex.ball":"⚽ Ball rolls onto the road",
  "v.tr":"time on the nerves","v.T":"total time","v.ruler":"a dropped ruler falls","v.car":"a car at 36 km/h moves",
  "c.timer":"⏱ {t} ms","c.delayw":"delay","c.ruler":"ruler falls {h} cm","c.car":"car moves {m} m","c.total":"total {t} ms","c.travel":"on nerves {t} ms","c.delay":"delay {t} ms",
  "c.spine":"spinal cord","c.brain":"brain","c.sens":"sensory neuron","c.motor":"motor neuron","c.dist":"path {d} m",
  "c.rec.pan":"skin of the hand","c.eff.pan":"arm muscle","c.rec.ruler":"eyes","c.eff.ruler":"finger muscles","c.rec.knee":"knee tendon","c.eff.knee":"thigh muscle","c.rec.ball":"eyes","c.eff.ball":"leg muscle",
  "t1":"The signal runs {d} m along the nerves at {v} m/s: that takes {tr} ms.",
  "t2.spine":"Add {dl} ms at the synapses in the spinal cord → the muscle moves after {T} ms. The brain is told only afterwards.",
  "t2.brain":"Add {dl} ms for the brain to see and decide → the muscle moves after {T} ms. Thinking is the slow part.",
  "t3.pan":"The hand pulls away before you even feel the pain. For a small burn: cool it under running water and tell an adult.",
  "t3.ruler":"Ask: catch a falling ruler. The shorter the drop, the quicker your reaction. Does practice help?",
  "t3.knee":"Doctors tap below the knee to check that the nerves and spinal cord work: the leg kicks without you choosing to.",
  "t3.ball":"Where there is one ball, a child may follow. Drivers slow down near schools because the brain needs time to react.",
  "t4":"In {T} ms a dropped ruler falls {h} cm, and a car at 36 km/h moves {m} m.",
  "und.cm":"ruler fell {h} cm → total ≈ {T} ms","und.s":"total time {T} ms",
  "q1":"On the board: nerve path {d} m, signal speed {v} m/s, delay {dl} ms. Find the time on the nerves and the total time.",
  "s1a":"Time on the nerves = {d} ÷ {v} = {tr} ms",
  "s1b":"Total = {tr} + {dl} = {T} ms",
  "a1":"{tr} ms on the nerves; {T} ms in total",
  "q2":"A nerve signal travels {d} m at {v} m/s. How long does it take, in milliseconds?",
  "s2a":"time = distance ÷ speed",
  "a2":"{t} ms",
  "q3":"In the ruler-drop test the ruler falls {h} cm before it is caught. What is the reaction time? (h = ½·g·t², g = 9.8 m/s²)",
  "s3a":"t = √(2h ÷ g)",
  "a3":"about {t} ms",
  "q4":"A driver's reaction time is {t} s. The car moves at {v} m/s ({k} km/h). How far does it go before the foot reaches the brake?",
  "s4a":"distance = speed × reaction time",
  "a4":"{m} m"
 },
 es:{
   "sw.ex_pan":"Tocas una sartén caliente sin querer y apartas la mano de golpe.","sw.ex_ruler":"Un amigo suelta una regla y tú intentas atraparla.","sw.ex_knee":"Un médico da un golpecito justo debajo de tu rodilla y tu pierna da una patada.","sw.ex_ball":"Una pelota rueda a la carretera y un conductor tiene que frenar.","sw.trav":"La señal recorre {d} m (metros) por los nervios a {v} m/s (metros cada segundo).","sw.arc":"Un <b>receptor</b> nota el cambio, una neurona sensitiva lleva la señal hacia dentro y una neurona motora lleva la orden a un músculo.","sw.reflex":"Es un <b>reflejo</b>: solo pasa por la médula espinal, así que es muy rápido.","sw.brain":"Aquí la señal va al <b>cerebro</b>, que tiene que ver y decidir, así que es más lento.","sw.time":"Tiempo en los nervios: {d} ÷ {v} × 1000 = <b>{tr} ms</b> (ms: milésimas de segundo).","sw.totSp":"Suma {dl} ms de retraso donde las neuronas pasan la señal en la médula espinal: {tr} + {dl} = <b>{T} ms</b>. En ese tiempo una regla que cae baja {ruler} cm, y un coche a 36 km/h avanza {car} m.","sw.totBr":"Suma {dl} ms de retraso para que el cerebro vea y decida: {tr} + {dl} = <b>{T} ms</b>. En ese tiempo una regla que cae baja {ruler} cm, y un coche a 36 km/h avanza {car} m.","sw.x_pan":"La mano se aparta antes de sentir el dolor. Si es una quemadura pequeña, enfríala con agua corriente y avisa a un adulto.","sw.x_ruler":"Cuanto más corta la caída, más rápida tu reacción. Pensar es la parte lenta.","sw.x_knee":"Los médicos usan esto para comprobar que los nervios y la médula espinal funcionan.","sw.x_ball":"Un niño puede ir detrás de la pelota, así que los conductores van despacio cerca de las escuelas.","sw.try":"Pruébalo: cambia el control \"retraso\" y mira el cronómetro y la etiqueta \"total\" de abajo.",
  "p.md":"vista","m.0":"arco reflejo","m.1":"impulso nervioso (potencial de acción)","m.2":"encéfalo y sistema nervioso","c.mv":"potencial de membrana (mV)","c.ms":"tiempo (ms)","c.rest":"potencial de reposo","c.thr":"umbral","c.dep":"despolarización: entra Na⁺","c.rep":"repolarización: sale K⁺","c.axon":"axón: impulso a {v} m/s","c.inout":"fuera / membrana / dentro","br.cer":"cerebro","br.cc":"cuerpo calloso","br.thal":"tálamo","br.hyp":"hipotálamo","br.mid":"mesencéfalo","br.pons":"puente","br.cbl":"cerebelo","br.med":"bulbo raquídeo","br.sc":"médula espinal","br.F":"prosencéfalo","br.M":"mesencéfalo","br.H":"rombencéfalo","ns.ns":"sistema nervioso","ns.cns":"SNC: encéfalo + médula","ns.pns":"SNP: nervios craneales y espinales","ns.som":"somático: músculos esqueléticos","ns.ans":"autónomo: órganos","ns.sym":"simpático","ns.par":"parasimpático","t5.0":"La neurona es la unidad del sistema nervioso: las dendritas llevan señales al cuerpo celular y el axón las conduce hasta los botones sinápticos. Los axones mielinizados, con espacios llamados nódulos de Ranvier, conducen más rápido que los no mielinizados.","t5.1":"En reposo la membrana del axón está polarizada: dentro −70 mV, con más K⁺ dentro y más Na⁺ fuera (lo mantiene la bomba Na⁺/K⁺). Un estímulo abre canales de Na⁺: el Na⁺ entra y el interior llega a unos +30 mV (despolarización, potencial de acción). Luego sale K⁺ (repolarización). Esta onda recorre el axón a {v} m/s.","t5.2":"Prosencéfalo: cerebro (pensamiento, memoria, actos voluntarios; dos hemisferios unidos por el cuerpo calloso), tálamo (relevo de señales sensoriales), hipotálamo (temperatura, hambre, sed, hormonas). Mesencéfalo: reflejos visuales y auditivos. Rombencéfalo: puente, cerebelo (equilibrio, postura) y bulbo raquídeo (respiración, latido, presión arterial).","t6":"Sinapsis: en una sinapsis eléctrica la corriente pasa directamente entre membranas en contacto (muy rápida, rara en humanos). En una sinapsis química el terminal del axón libera un neurotransmisor (como la acetilcolina) en la hendidura sináptica, que se une a receptores de la neurona siguiente: por eso cada sinapsis añade un pequeño retraso.","t7":"Divisiones: el SNC (encéfalo y médula espinal) procesa la información; el SNP (nervios craneales y espinales) la transporta. Los nervios somáticos van a los músculos esqueléticos; los autónomos (simpático y parasimpático), al corazón, el intestino y las glándulas. El sistema nervioso visceral une el SNC con los órganos internos.","q5":"Un axón tiene un potencial de reposo de {r} mV. Durante el potencial de acción el interior llega a +{k} mV. ¿Cuánto cambia el potencial de membrana?","s5a":"Cambio = pico − potencial de reposo","a5":"{x} mV","q6":"Una vía refleja tiene {n} sinapsis químicas, cada una con un retraso de {d} ms. ¿Cuál es el retraso sináptico total?","s6a":"En cada sinapsis química el neurotransmisor debe cruzar la hendidura y unirse a receptores, así que los retrasos se suman.","a6":"{t} ms","q7":"¿Qué parte del encéfalo {fn}?","s7a":"Recuerda el prosencéfalo, el mesencéfalo y el rombencéfalo y la función de sus partes.","fn.0":"mantiene el equilibrio y la postura al andar en bicicleta","fn.1":"controla la respiración, el latido y la presión arterial","fn.2":"controla la temperatura, el hambre, la sed y la hipófisis","fn.3":"se usa para pensar, recordar y moverse a voluntad","fn.4":"controla reflejos visuales y auditivos, como girarse hacia un sonido","fn.5":"une los hemisferios cerebrales izquierdo y derecho","fa.0":"el cerebelo (rombencéfalo)","fa.1":"el bulbo raquídeo (rombencéfalo)","fa.2":"el hipotálamo (prosencéfalo)","fa.3":"el cerebro (prosencéfalo)","fa.4":"el mesencéfalo","fa.5":"el cuerpo calloso (prosencéfalo)",
  "name":"Sistema nervioso y arco reflejo",
  "fsub":"tiempo = distancia por los nervios ÷ velocidad del impulso + retraso en las sinapsis",
  "idea":"Un receptor detecta un cambio, una neurona sensitiva lleva el impulso a la médula espinal o al cerebro, y una neurona motora lleva la orden a un músculo. Un reflejo pasa por la médula espinal y es muy rápido; una decisión del cerebro tarda más.",
  "p.d":"longitud del camino nervioso","p.v":"velocidad del impulso","p.dl":"retraso en sinapsis / cerebro",
  "ex.pan":"🍳 Tocar una sartén caliente","ex.ruler":"📏 Prueba de la regla que cae","ex.knee":"🦵 Reflejo de la rodilla en el médico","ex.ball":"⚽ Un balón rueda a la calle",
  "v.tr":"tiempo en los nervios","v.T":"tiempo total","v.ruler":"una regla que cae baja","v.car":"un coche a 36 km/h avanza",
  "c.timer":"⏱ {t} ms","c.delayw":"retraso","c.ruler":"la regla cae {h} cm","c.car":"el coche avanza {m} m","c.total":"total {t} ms","c.travel":"en nervios {t} ms","c.delay":"retraso {t} ms",
  "c.spine":"médula espinal","c.brain":"cerebro","c.sens":"neurona sensitiva","c.motor":"neurona motora","c.dist":"camino {d} m",
  "c.rec.pan":"piel de la mano","c.eff.pan":"músculo del brazo","c.rec.ruler":"ojos","c.eff.ruler":"músculos de los dedos","c.rec.knee":"tendón de la rodilla","c.eff.knee":"músculo del muslo","c.rec.ball":"ojos","c.eff.ball":"músculo de la pierna",
  "t1":"El impulso recorre {d} m por los nervios a {v} m/s: tarda {tr} ms.",
  "t2.spine":"Suma {dl} ms en las sinapsis de la médula espinal → el músculo se mueve a los {T} ms. El cerebro se entera después.",
  "t2.brain":"Suma {dl} ms para que el cerebro vea y decida → el músculo se mueve a los {T} ms. Pensar es la parte lenta.",
  "t3.pan":"La mano se aparta antes de sentir el dolor. Ante una quemadura pequeña: enfríala con agua del grifo y avisa a un adulto.",
  "t3.ruler":"Pregunta: atrapa una regla que cae. Cuanto menos baje, más rápida es tu reacción. ¿Ayuda practicar?",
  "t3.knee":"El médico golpea bajo la rodilla para comprobar que los nervios y la médula espinal funcionan: la pierna se mueve sin que lo decidas.",
  "t3.ball":"Detrás de un balón puede venir un niño. Los conductores van despacio cerca de las escuelas porque el cerebro necesita tiempo para reaccionar.",
  "t4":"En {T} ms una regla que cae baja {h} cm, y un coche a 36 km/h avanza {m} m.",
  "und.cm":"la regla cayó {h} cm → total ≈ {T} ms","und.s":"tiempo total {T} ms",
  "q1":"En la pizarra: camino nervioso {d} m, velocidad del impulso {v} m/s, retraso {dl} ms. Halla el tiempo en los nervios y el tiempo total.",
  "s1a":"Tiempo en los nervios = {d} ÷ {v} = {tr} ms",
  "s1b":"Tiempo total = {tr} + {dl} = {T} ms",
  "a1":"{tr} ms en los nervios; {T} ms en total",
  "q2":"Un impulso nervioso recorre {d} m a {v} m/s. ¿Cuánto tarda, en milisegundos?",
  "s2a":"tiempo = distancia ÷ velocidad",
  "a2":"{t} ms",
  "q3":"En la prueba de la regla, la regla cae {h} cm antes de atraparla. ¿Cuál es el tiempo de reacción? (h = ½·g·t², g = 9.8 m/s²)",
  "s3a":"t = √(2h ÷ g)",
  "a3":"unos {t} ms",
  "q4":"El tiempo de reacción de un conductor es {t} s. El coche va a {v} m/s ({k} km/h). ¿Cuánto avanza antes de que el pie llegue al freno?",
  "s4a":"distancia = velocidad × tiempo de reacción",
  "a4":"{m} m"
 },
 hi:{
   "sw.ex_pan":"तुम गलती से गरम कड़ाही छू लेते हो, और हाथ झटके से हट जाता है।","sw.ex_ruler":"एक दोस्त पैमाना गिराता है, और तुम उसे पकड़ने की कोशिश करते हो।","sw.ex_knee":"डॉक्टर तुम्हारे घुटने के ठीक नीचे थपथपाते हैं, और पैर उछल जाता है।","sw.ex_ball":"एक गेंद सड़क पर लुढ़क आती है, और चालक को ब्रेक लगाना पड़ता है।","sw.trav":"संकेत तंत्रिकाओं के साथ {v} m/s (मीटर प्रति सेकंड) से {d} m (मीटर) चलता है।","sw.arc":"एक <b>ग्राही</b> बदलाव को महसूस करता है, संवेदी तंत्रिका कोशिका संकेत अंदर ले जाती है, और प्रेरक तंत्रिका कोशिका आदेश बाहर पेशी तक ले जाती है।","sw.reflex":"यह <b>प्रतिवर्ती क्रिया</b> है: यह केवल मेरुरज्जु से होकर जाती है, इसलिए बहुत तेज़ है।","sw.brain":"यहाँ संकेत <b>मस्तिष्क</b> तक जाता है, जिसे देखना और निर्णय लेना होता है, इसलिए यह धीमा है।","sw.time":"तंत्रिकाओं पर समय: {d} ÷ {v} × 1000 = <b>{tr} ms</b> (ms: सेकंड का हज़ारवाँ भाग)।","sw.totSp":"मेरुरज्जु में जहाँ तंत्रिका कोशिकाएँ संकेत आगे देती हैं, वहाँ की {dl} ms की देरी जोड़ो: {tr} + {dl} = <b>{T} ms</b>। इतने समय में गिरता पैमाना {ruler} cm गिरता है, और 36 km/h की कार {car} m चलती है।","sw.totBr":"मस्तिष्क के देखने और निर्णय लेने की {dl} ms की देरी जोड़ो: {tr} + {dl} = <b>{T} ms</b>। इतने समय में गिरता पैमाना {ruler} cm गिरता है, और 36 km/h की कार {car} m चलती है।","sw.x_pan":"दर्द महसूस होने से पहले ही हाथ हट जाता है। छोटी जलन हो तो बहते पानी में ठंडा करो और किसी बड़े को बताओ।","sw.x_ruler":"जितना कम गिरे, उतनी तेज़ तुम्हारी प्रतिक्रिया। सोचना धीमा हिस्सा है।","sw.x_knee":"डॉक्टर इससे जाँचते हैं कि तंत्रिकाएँ और मेरुरज्जु ठीक काम कर रहे हैं।","sw.x_ball":"कोई बच्चा गेंद के पीछे आ सकता है, इसलिए चालक स्कूलों के पास धीमे चलते हैं।","sw.try":"करके देखो: \"देरी\" स्लाइडर बदलो और नीचे टाइमर और \"कुल\" लेबल देखो।",
  "p.md":"दृश्य","m.0":"प्रतिवर्ती चाप","m.1":"तंत्रिका आवेग (क्रिया विभव)","m.2":"मस्तिष्क और तंत्रिका तंत्र","c.mv":"झिल्ली विभव (mV)","c.ms":"समय (ms)","c.rest":"विश्राम विभव","c.thr":"देहली","c.dep":"विध्रुवण: Na⁺ भीतर","c.rep":"पुनर्ध्रुवण: K⁺ बाहर","c.axon":"तंत्रिकाक्ष: आवेग {v} m/s","c.inout":"बाहर / झिल्ली / भीतर","br.cer":"प्रमस्तिष्क","br.cc":"महासंयोजिका","br.thal":"थैलेमस","br.hyp":"हाइपोथैलेमस","br.mid":"मध्यमस्तिष्क","br.pons":"पोंस","br.cbl":"अनुमस्तिष्क","br.med":"मेडुला","br.sc":"मेरुरज्जु","br.F":"अग्रमस्तिष्क","br.M":"मध्यमस्तिष्क","br.H":"पश्चमस्तिष्क","ns.ns":"तंत्रिका तंत्र","ns.cns":"केंद्रीय: मस्तिष्क + मेरुरज्जु","ns.pns":"परिधीय: कपाल + मेरु तंत्रिकाएँ","ns.som":"कायिक: कंकाल पेशियाँ","ns.ans":"स्वायत्त: अंग","ns.sym":"अनुकंपी","ns.par":"परानुकंपी","t5.0":"तंत्रिका कोशिका (न्यूरॉन) तंत्रिका तंत्र की इकाई है: द्रुमिकाएँ संकेत कोशिकाकाय तक लाती हैं और तंत्रिकाक्ष उन्हें सिनैप्टिक घुंडियों तक ले जाता है। रैनवियर पर्वों वाले माइलिनयुक्त तंत्रिकाक्ष माइलिनरहित से तेज़ संचरण करते हैं।","t5.1":"विश्राम में तंत्रिकाक्ष की झिल्ली ध्रुवित है: भीतर −70 mV, भीतर K⁺ अधिक और बाहर Na⁺ अधिक (सोडियम-पोटैशियम पंप बनाए रखता है)। उद्दीपन Na⁺ के द्वार खोलता है: Na⁺ भीतर घुसता है और भीतर लगभग +30 mV हो जाता है (विध्रुवण, क्रिया विभव)। फिर K⁺ बाहर निकलता है (पुनर्ध्रुवण)। यह तरंग तंत्रिकाक्ष पर {v} m/s से चलती है।","t5.2":"अग्रमस्तिष्क: प्रमस्तिष्क (सोचना, स्मृति, ऐच्छिक क्रियाएँ; दो गोलार्ध महासंयोजिका से जुड़े), थैलेमस (संवेदी संकेतों का केंद्र), हाइपोथैलेमस (ताप, भूख, प्यास, हॉर्मोन)। मध्यमस्तिष्क: देखने और सुनने की प्रतिवर्ती क्रियाएँ। पश्चमस्तिष्क: पोंस, अनुमस्तिष्क (संतुलन, मुद्रा) और मेडुला (श्वसन, हृदय गति, रक्तदाब)।","t6":"सिनैप्स: विद्युत सिनैप्स में धारा सीधे सटी झिल्लियों से गुज़रती है (बहुत तेज़, मनुष्य में कम)। रासायनिक सिनैप्स में तंत्रिकाक्ष का सिरा सिनैप्टिक दरार में तंत्रिकाप्रेषी (जैसे ऐसीटिलकोलीन) छोड़ता है, जो अगली तंत्रिका कोशिका के ग्राहियों से जुड़ता है — इसीलिए हर सिनैप्स थोड़ी देरी जोड़ता है।","t7":"विभाजन: केंद्रीय तंत्रिका तंत्र (मस्तिष्क और मेरुरज्जु) सूचना संसाधित करता है; परिधीय तंत्रिका तंत्र (कपाल और मेरु तंत्रिकाएँ) उसे पहुँचाता है। कायिक तंत्रिकाएँ कंकाल पेशियों तक, स्वायत्त तंत्रिकाएँ (अनुकंपी और परानुकंपी) हृदय, आहार नाल और ग्रंथियों तक जाती हैं। आंतरांग तंत्रिका तंत्र केंद्रीय तंत्र को भीतरी अंगों से जोड़ता है।","q5":"एक तंत्रिकाक्ष का विश्राम विभव {r} mV है। क्रिया विभव में भीतर +{k} mV हो जाता है। झिल्ली विभव कितना बदलता है?","s5a":"परिवर्तन = शिखर − विश्राम विभव","a5":"{x} mV","q6":"एक प्रतिवर्ती पथ में {n} रासायनिक सिनैप्स हैं, हर एक में {d} ms की देरी। कुल सिनैप्टिक देरी कितनी है?","s6a":"हर रासायनिक सिनैप्स पर तंत्रिकाप्रेषी को दरार पार करके ग्राहियों से जुड़ना होता है, इसलिए देरियाँ जुड़ती हैं।","a6":"{t} ms","q7":"मस्तिष्क का कौन-सा भाग {fn}?","s7a":"अग्र, मध्य और पश्च मस्तिष्क और उनके भागों के कार्य याद कीजिए।","fn.0":"साइकिल चलाते समय संतुलन और मुद्रा बनाए रखता है","fn.1":"श्वसन, हृदय गति और रक्तदाब नियंत्रित करता है","fn.2":"शरीर का ताप, भूख, प्यास और पीयूष ग्रंथि नियंत्रित करता है","fn.3":"सोचने, याद रखने और ऐच्छिक गति के काम आता है","fn.4":"देखने और सुनने की प्रतिवर्ती क्रियाएँ, जैसे आवाज़ की ओर मुड़ना, नियंत्रित करता है","fn.5":"बाएँ और दाएँ प्रमस्तिष्क गोलार्धों को जोड़ता है","fa.0":"अनुमस्तिष्क (पश्चमस्तिष्क)","fa.1":"मेडुला (पश्चमस्तिष्क)","fa.2":"हाइपोथैलेमस (अग्रमस्तिष्क)","fa.3":"प्रमस्तिष्क (अग्रमस्तिष्क)","fa.4":"मध्यमस्तिष्क","fa.5":"महासंयोजिका (अग्रमस्तिष्क)",
  "name":"तंत्रिका तंत्र और प्रतिवर्ती चाप",
  "fsub":"समय = तंत्रिकाओं में दूरी ÷ आवेग की चाल + सिनैप्स पर देरी",
  "idea":"ग्राही किसी बदलाव को महसूस करता है, संवेदी तंत्रिका कोशिका आवेग को मेरुरज्जु या मस्तिष्क तक ले जाती है, और प्रेरक तंत्रिका कोशिका आदेश को पेशी तक ले जाती है। प्रतिवर्ती क्रिया मेरुरज्जु से होती है, इसलिए बहुत तेज़ होती है; मस्तिष्क का निर्णय अधिक समय लेता है।",
  "p.d":"तंत्रिका पथ की लंबाई","p.v":"आवेग की चाल","p.dl":"सिनैप्स / मस्तिष्क में देरी",
  "ex.pan":"🍳 गर्म तवा छूना","ex.ruler":"📏 गिरता पैमाना: प्रतिक्रिया परीक्षण","ex.knee":"🦵 डॉक्टर के पास घुटने की जाँच","ex.ball":"⚽ सड़क पर गेंद आ जाना",
  "v.tr":"तंत्रिकाओं में समय","v.T":"कुल समय","v.ruler":"गिरता पैमाना नीचे आता है","v.car":"36 km/h पर कार चलती है",
  "c.timer":"⏱ {t} ms","c.delayw":"देरी","c.ruler":"पैमाना {h} cm गिरा","c.car":"कार {m} m चली","c.total":"कुल {t} ms","c.travel":"तंत्रिकाओं में {t} ms","c.delay":"देरी {t} ms",
  "c.spine":"मेरुरज्जु","c.brain":"मस्तिष्क","c.sens":"संवेदी तंत्रिका कोशिका","c.motor":"प्रेरक तंत्रिका कोशिका","c.dist":"पथ {d} m",
  "c.rec.pan":"हाथ की त्वचा","c.eff.pan":"बाँह की पेशी","c.rec.ruler":"आँखें","c.eff.ruler":"उँगलियों की पेशियाँ","c.rec.knee":"घुटने का कंडरा","c.eff.knee":"जाँघ की पेशी","c.rec.ball":"आँखें","c.eff.ball":"पैर की पेशी",
  "t1":"आवेग तंत्रिकाओं में {d} m की दूरी {v} m/s की चाल से तय करता है: इसमें {tr} ms लगते हैं।",
  "t2.spine":"मेरुरज्जु के सिनैप्स पर {dl} ms जोड़िए → पेशी {T} ms बाद हिलती है। मस्तिष्क को सूचना बाद में मिलती है।",
  "t2.brain":"मस्तिष्क के देखने और निर्णय लेने के {dl} ms जोड़िए → पेशी {T} ms बाद हिलती है। सोचना ही धीमा भाग है।",
  "t3.pan":"दर्द महसूस होने से पहले ही हाथ हट जाता है। छोटी जलन पर: बहते पानी में ठंडा करें और किसी बड़े को बताएँ।",
  "t3.ruler":"पूछिए: गिरते पैमाने को पकड़िए। जितना कम गिरे, प्रतिक्रिया उतनी तेज़। क्या अभ्यास से फ़र्क पड़ता है?",
  "t3.knee":"डॉक्टर घुटने के नीचे थपकी देकर जाँचते हैं कि तंत्रिकाएँ और मेरुरज्जु ठीक काम कर रहे हैं: पैर अपने आप उछलता है।",
  "t3.ball":"गेंद के पीछे कोई बच्चा भी आ सकता है। स्कूल के पास चालक धीमे चलते हैं क्योंकि मस्तिष्क को प्रतिक्रिया में समय लगता है।",
  "t4":"{T} ms में गिरता पैमाना {h} cm नीचे आता है, और 36 km/h पर कार {m} m चल जाती है।",
  "und.cm":"पैमाना {h} cm गिरा → कुल ≈ {T} ms","und.s":"कुल समय {T} ms",
  "q1":"बोर्ड पर: तंत्रिका पथ {d} m, आवेग की चाल {v} m/s, देरी {dl} ms। तंत्रिकाओं में लगा समय और कुल समय ज्ञात कीजिए।",
  "s1a":"तंत्रिकाओं में समय = {d} ÷ {v} = {tr} ms",
  "s1b":"कुल = {tr} + {dl} = {T} ms",
  "a1":"तंत्रिकाओं में {tr} ms; कुल {T} ms",
  "q2":"एक तंत्रिका आवेग {v} m/s की चाल से {d} m चलता है। इसमें कितने मिलीसेकंड लगेंगे?",
  "s2a":"समय = दूरी ÷ चाल",
  "a2":"{t} ms",
  "q3":"पैमाना-गिराने के परीक्षण में पकड़ने से पहले पैमाना {h} cm गिरता है। प्रतिक्रिया समय क्या है? (h = ½·g·t², g = 9.8 m/s²)",
  "s3a":"t = √(2h ÷ g)",
  "a3":"लगभग {t} ms",
  "q4":"एक चालक का प्रतिक्रिया समय {t} s है। कार {v} m/s ({k} km/h) से चल रही है। पैर ब्रेक तक पहुँचने से पहले कार कितनी दूर जाएगी?",
  "s4a":"दूरी = चाल × प्रतिक्रिया समय",
  "a4":"{m} m"
 },
 te:{
   "sw.ex_pan":"నువ్వు పొరపాటున వేడి పెనాన్ని తాకుతావు, చేయి వెంటనే వెనక్కి లాగుతుంది.","sw.ex_ruler":"ఒక స్నేహితుడు స్కేలును వదులుతాడు, నువ్వు దాన్ని పట్టుకోవడానికి ప్రయత్నిస్తావు.","sw.ex_knee":"వైద్యుడు నీ మోకాలి కింద తడతారు, నీ కాలు తన్నుతుంది.","sw.ex_ball":"ఒక బంతి రోడ్డు మీదికి దొర్లుతుంది, డ్రైవర్ బ్రేక్ వేయాలి.","sw.trav":"సంకేతం నాడుల వెంట {v} m/s (సెకనుకు మీటర్లు) వేగంతో {d} m (మీటర్లు) ప్రయాణిస్తుంది.","sw.arc":"ఒక <b>గ్రాహకం</b> మార్పును గ్రహిస్తుంది, జ్ఞాన నాడీ కణం సంకేతాన్ని లోపలికి తీసుకెళ్తుంది, చాలక నాడీ కణం ఆదేశాన్ని బయట కండరానికి తీసుకెళ్తుంది.","sw.reflex":"ఇది <b>ప్రతీకార చర్య</b>: ఇది వెన్నుపాము గుండా మాత్రమే వెళ్తుంది, కాబట్టి చాలా వేగంగా ఉంటుంది.","sw.brain":"ఇక్కడ సంకేతం <b>మెదడుకు</b> వెళ్తుంది, అది చూసి నిర్ణయించాలి, కాబట్టి నెమ్మదిగా ఉంటుంది.","sw.time":"నాడులపై సమయం: {d} ÷ {v} × 1000 = <b>{tr} ms</b> (ms: సెకనులో వెయ్యో వంతు).","sw.totSp":"వెన్నుపాములో నాడీ కణాలు సంకేతాన్ని అందించే చోట {dl} ms ఆలస్యాన్ని కలుపు: {tr} + {dl} = <b>{T} ms</b>. ఆ సమయంలో పడిపోతున్న స్కేలు {ruler} cm పడుతుంది, 36 km/h వేగంతో కారు {car} m కదులుతుంది.","sw.totBr":"మెదడు చూసి నిర్ణయించడానికి {dl} ms ఆలస్యాన్ని కలుపు: {tr} + {dl} = <b>{T} ms</b>. ఆ సమయంలో పడిపోతున్న స్కేలు {ruler} cm పడుతుంది, 36 km/h వేగంతో కారు {car} m కదులుతుంది.","sw.x_pan":"నొప్పి తెలియకముందే చేయి వెనక్కి వస్తుంది. చిన్న కాలిన గాయానికి పారే నీటిలో చల్లబరచి పెద్దవారికి చెప్పు.","sw.x_ruler":"పడిన దూరం ఎంత తక్కువైతే నీ ప్రతిచర్య అంత వేగం. ఆలోచించడమే నెమ్మదైన భాగం.","sw.x_knee":"నాడులు, వెన్నుపాము పనిచేస్తున్నాయో లేదో చూడటానికి వైద్యులు దీన్ని వాడతారు.","sw.x_ball":"ఒక పిల్లవాడు బంతి వెంట రావచ్చు, అందుకే డ్రైవర్లు పాఠశాలల దగ్గర నెమ్మదిగా వెళ్తారు.","sw.try":"ప్రయత్నించు: \"ఆలస్యం\" స్లైడర్‌ను మార్చి, కింద టైమర్, \"మొత్తం\" గుర్తు చూడు.",
  "p.md":"దృశ్యం","m.0":"ప్రతీకార చాపం","m.1":"నాడీ ప్రచోదనం (క్రియా శక్మం)","m.2":"మెదడు, నాడీ వ్యవస్థ","c.mv":"త్వచ శక్మం (mV)","c.ms":"కాలం (ms)","c.rest":"విరామ శక్మం","c.thr":"ప్రారంభ స్థాయి","c.dep":"విధ్రువణం: Na⁺ లోపలికి","c.rep":"పునర్ధ్రువణం: K⁺ బయటికి","c.axon":"తంత్రికాక్షం: ప్రచోదనం {v} m/s","c.inout":"బయట / త్వచం / లోపల","br.cer":"మస్తిష్కం","br.cc":"కార్పస్ కల్లోసం","br.thal":"థలామస్","br.hyp":"హైపోథలామస్","br.mid":"మధ్య మెదడు","br.pons":"పాన్స్","br.cbl":"అనుమస్తిష్కం","br.med":"మజ్జాముఖం","br.sc":"వెన్నుపాము","br.F":"ముందు మెదడు","br.M":"మధ్య మెదడు","br.H":"వెనుక మెదడు","ns.ns":"నాడీ వ్యవస్థ","ns.cns":"కేంద్ర: మెదడు + వెన్నుపాము","ns.pns":"పరిధీయ: కపాల + వెన్ను నాడులు","ns.som":"దైహిక: అస్థి కండరాలు","ns.ans":"స్వయంచోదిత: అవయవాలు","ns.sym":"సహానుభూత","ns.par":"సహానుభూత పర","t5.0":"నాడీకణం (న్యూరాన్) నాడీ వ్యవస్థ ప్రమాణం: డెండ్రైట్లు సంకేతాలను కణదేహానికి తెస్తాయి, తంత్రికాక్షం వాటిని సినాప్టిక్ గుబ్బలకు తీసుకెళ్తుంది. రాన్వియర్ కణుపులతో ఉన్న మయలిన్ తొడుగు తంత్రికాక్షాలు మయలిన్ లేనివాటి కంటే వేగంగా ప్రసారం చేస్తాయి.","t5.1":"విరామంలో తంత్రికాక్ష త్వచం ధ్రువిత స్థితిలో ఉంటుంది: లోపల −70 mV, లోపల K⁺ ఎక్కువ, బయట Na⁺ ఎక్కువ (సోడియం-పొటాషియం పంపు కాపాడుతుంది). ఉద్దీపనం Na⁺ మార్గాలను తెరుస్తుంది: Na⁺ లోపలికి దూసుకొస్తుంది, లోపల సుమారు +30 mV అవుతుంది (విధ్రువణం, క్రియా శక్మం). తర్వాత K⁺ బయటికి వెళ్తుంది (పునర్ధ్రువణం). ఈ తరంగం తంత్రికాక్షం వెంట {v} m/s వేగంతో కదులుతుంది.","t5.2":"ముందు మెదడు: మస్తిష్కం (ఆలోచన, జ్ఞాపకం, ఐచ్ఛిక చర్యలు; రెండు అర్ధగోళాలను కార్పస్ కల్లోసం కలుపుతుంది), థలామస్ (జ్ఞాన సంకేతాల మార్పిడి), హైపోథలామస్ (ఉష్ణోగ్రత, ఆకలి, దాహం, హార్మోన్లు). మధ్య మెదడు: దృష్టి, వినికిడి ప్రతీకారాలు. వెనుక మెదడు: పాన్స్, అనుమస్తిష్కం (సమతుల్యత, భంగిమ), మజ్జాముఖం (శ్వాస, గుండె స్పందన, రక్తపోటు).","t6":"సినాప్స్‌లు: విద్యుత్ సినాప్స్‌లో ప్రవాహం తాకుతున్న త్వచాల ద్వారా నేరుగా వెళ్తుంది (చాలా వేగం, మనుషుల్లో అరుదు). రసాయన సినాప్స్‌లో తంత్రికాక్ష కొన సినాప్టిక్ చీలికలోకి నాడీ ప్రేషకాన్ని (ఎసిటైల్ కోలిన్ వంటిది) విడుదల చేస్తుంది; అది తర్వాతి నాడీకణ గ్రాహకాలకు అతుక్కుంటుంది — అందుకే ప్రతి సినాప్స్ కొంచెం ఆలస్యం కలుపుతుంది.","t7":"విభాగాలు: కేంద్ర నాడీ వ్యవస్థ (మెదడు, వెన్నుపాము) సమాచారాన్ని విశ్లేషిస్తుంది; పరిధీయ నాడీ వ్యవస్థ (కపాల, వెన్ను నాడులు) దాన్ని చేరవేస్తుంది. దైహిక నాడులు అస్థి కండరాలకు, స్వయంచోదిత నాడులు (సహానుభూత, సహానుభూత పర) గుండె, ఆహారనాళం, గ్రంథులకు వెళ్తాయి. అంతరాంగ నాడీ వ్యవస్థ కేంద్ర వ్యవస్థను లోపలి అవయవాలతో కలుపుతుంది.","q5":"ఒక తంత్రికాక్ష విరామ శక్మం {r} mV. క్రియా శక్మంలో లోపల +{k} mV చేరుతుంది. త్వచ శక్మం ఎంత మారుతుంది?","s5a":"మార్పు = శిఖరం − విరామ శక్మం","a5":"{x} mV","q6":"ఒక ప్రతీకార మార్గంలో {n} రసాయన సినాప్స్‌లు ఉన్నాయి, ఒక్కోదానిలో {d} ms ఆలస్యం. మొత్తం సినాప్టిక్ ఆలస్యం ఎంత?","s6a":"ప్రతి రసాయన సినాప్స్ వద్ద నాడీ ప్రేషకం చీలికను దాటి గ్రాహకాలకు అతుక్కోవాలి, కాబట్టి ఆలస్యాలు కలుస్తాయి.","a6":"{t} ms","q7":"మెదడులోని ఏ భాగం {fn}?","s7a":"ముందు, మధ్య, వెనుక మెదడు భాగాలు, వాటి పనులు గుర్తు చేసుకోండి.","fn.0":"సైకిల్ తొక్కేటప్పుడు సమతుల్యత, భంగిమను కాపాడుతుంది","fn.1":"శ్వాస, గుండె స్పందన, రక్తపోటును నియంత్రిస్తుంది","fn.2":"శరీర ఉష్ణోగ్రత, ఆకలి, దాహం, పీయూష గ్రంథిని నియంత్రిస్తుంది","fn.3":"ఆలోచన, జ్ఞాపకం, ఐచ్ఛిక కదలికలకు ఉపయోగపడుతుంది","fn.4":"శబ్దం వైపు తిరగడం వంటి దృష్టి, వినికిడి ప్రతీకారాలను నియంత్రిస్తుంది","fn.5":"ఎడమ, కుడి మస్తిష్క అర్ధగోళాలను కలుపుతుంది","fa.0":"అనుమస్తిష్కం (వెనుక మెదడు)","fa.1":"మజ్జాముఖం (వెనుక మెదడు)","fa.2":"హైపోథలామస్ (ముందు మెదడు)","fa.3":"మస్తిష్కం (ముందు మెదడు)","fa.4":"మధ్య మెదడు","fa.5":"కార్పస్ కల్లోసం (ముందు మెదడు)",
  "name":"నాడీ వ్యవస్థ, ప్రతీకార చర్యా చాపం",
  "fsub":"కాలం = నాడుల వెంట దూరం ÷ సంకేత వేగం + సైనాప్సుల వద్ద ఆలస్యం",
  "idea":"గ్రాహకం ఒక మార్పును గుర్తిస్తుంది, జ్ఞాన నాడీకణం సంకేతాన్ని వెన్నుపాముకు లేదా మెదడుకు తీసుకెళ్తుంది, చాలక నాడీకణం ఆజ్ఞను కండరానికి తీసుకెళ్తుంది. ప్రతీకార చర్య వెన్నుపాము ద్వారా జరుగుతుంది కాబట్టి చాలా వేగంగా ఉంటుంది; మెదడు నిర్ణయానికి ఎక్కువ సమయం పడుతుంది.",
  "p.d":"నాడీ మార్గం పొడవు","p.v":"సంకేత వేగం","p.dl":"సైనాప్సులు / మెదడు వద్ద ఆలస్యం",
  "ex.pan":"🍳 వేడి పెనం తాకడం","ex.ruler":"📏 పడే స్కేలు ప్రతిస్పందన పరీక్ష","ex.knee":"🦵 వైద్యుని వద్ద మోకాలి పరీక్ష","ex.ball":"⚽ రోడ్డుపైకి బంతి",
  "v.tr":"నాడుల్లో సమయం","v.T":"మొత్తం సమయం","v.ruler":"పడే స్కేలు దిగే దూరం","v.car":"36 km/h కారు కదిలే దూరం",
  "c.timer":"⏱ {t} ms","c.delayw":"ఆలస్యం","c.ruler":"స్కేలు {h} cm పడింది","c.car":"కారు {m} m కదిలింది","c.total":"మొత్తం {t} ms","c.travel":"నాడుల్లో {t} ms","c.delay":"ఆలస్యం {t} ms",
  "c.spine":"వెన్నుపాము","c.brain":"మెదడు","c.sens":"జ్ఞాన నాడీకణం","c.motor":"చాలక నాడీకణం","c.dist":"మార్గం {d} m",
  "c.rec.pan":"చేతి చర్మం","c.eff.pan":"చేతి కండరం","c.rec.ruler":"కళ్ళు","c.eff.ruler":"వేళ్ళ కండరాలు","c.rec.knee":"మోకాలి స్నాయుబంధనం","c.eff.knee":"తొడ కండరం","c.rec.ball":"కళ్ళు","c.eff.ball":"కాలి కండరం",
  "t1":"సంకేతం నాడుల వెంట {d} m దూరాన్ని {v} m/s వేగంతో ప్రయాణిస్తుంది: దానికి {tr} ms పడుతుంది.",
  "t2.spine":"వెన్నుపాములోని సైనాప్సుల వద్ద {dl} ms కలపండి → కండరం {T} ms తర్వాత కదులుతుంది. మెదడుకు తర్వాతే తెలుస్తుంది.",
  "t2.brain":"మెదడు చూసి నిర్ణయించడానికి {dl} ms కలపండి → కండరం {T} ms తర్వాత కదులుతుంది. ఆలోచించడమే నెమ్మదైన భాగం.",
  "t3.pan":"నొప్పి తెలియకముందే చేయి వెనక్కి వస్తుంది. చిన్న కాలిన గాయానికి: పారే నీటిలో చల్లబరిచి, పెద్దవారికి చెప్పండి.",
  "t3.ruler":"అడగండి: పడుతున్న స్కేలును పట్టుకోండి. ఎంత తక్కువ పడితే అంత వేగమైన ప్రతిస్పందన. సాధన ఉపయోగపడుతుందా?",
  "t3.knee":"నాడులు, వెన్నుపాము సరిగా పనిచేస్తున్నాయో చూడటానికి వైద్యులు మోకాలి కింద తడతారు: మనం అనుకోకుండానే కాలు ఎగురుతుంది.",
  "t3.ball":"బంతి వెనకే పిల్లవాడు రావచ్చు. మెదడు ప్రతిస్పందించడానికి సమయం కావాలి కాబట్టి పాఠశాలల దగ్గర డ్రైవర్లు నెమ్మదిగా వెళ్తారు.",
  "t4":"{T} ms లో పడే స్కేలు {h} cm దిగుతుంది, 36 km/h వేగంతో కారు {m} m కదులుతుంది.",
  "und.cm":"స్కేలు {h} cm పడింది → మొత్తం ≈ {T} ms","und.s":"మొత్తం సమయం {T} ms",
  "q1":"బోర్డుపై: నాడీ మార్గం {d} m, సంకేత వేగం {v} m/s, ఆలస్యం {dl} ms. నాడుల్లో సమయం, మొత్తం సమయం కనుగొనండి.",
  "s1a":"నాడుల్లో సమయం = {d} ÷ {v} = {tr} ms",
  "s1b":"మొత్తం = {tr} + {dl} = {T} ms",
  "a1":"నాడుల్లో {tr} ms; మొత్తం {T} ms",
  "q2":"ఒక నాడీ సంకేతం {v} m/s వేగంతో {d} m ప్రయాణిస్తుంది. ఎన్ని మిల్లీసెకన్లు పడుతుంది?",
  "s2a":"కాలం = దూరం ÷ వేగం",
  "a2":"{t} ms",
  "q3":"స్కేలు పడే పరీక్షలో పట్టుకునేలోపు స్కేలు {h} cm పడింది. ప్రతిస్పందన కాలం ఎంత? (h = ½·g·t², g = 9.8 m/s²)",
  "s3a":"t = √(2h ÷ g)",
  "a3":"సుమారు {t} ms",
  "q4":"ఒక డ్రైవర్ ప్రతిస్పందన కాలం {t} s. కారు {v} m/s ({k} km/h) వేగంతో వెళ్తోంది. కాలు బ్రేకును చేరేలోపు కారు ఎంత దూరం వెళ్తుంది?",
  "s4a":"దూరం = వేగం × ప్రతిస్పందన కాలం",
  "a4":"{m} m"
 },
 ta:{
   "sw.ex_pan":"நீ தவறுதலாகச் சூடான வாணலியைத் தொடுகிறாய், கை சட்டென்று விலகுகிறது.","sw.ex_ruler":"ஒரு நண்பர் அளவுகோலைக் கீழே விடுகிறார், நீ அதைப் பிடிக்க முயல்கிறாய்.","sw.ex_knee":"மருத்துவர் உன் முழங்காலுக்குச் சற்றுக் கீழே தட்டுகிறார், உன் கால் உதைக்கிறது.","sw.ex_ball":"ஒரு பந்து சாலைக்கு உருண்டு வருகிறது, ஓட்டுநர் நிறுத்த வேண்டும்.","sw.trav":"சமிக்ஞை நரம்புகள் வழியே {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் {d} m (மீட்டர்) பயணிக்கிறது.","sw.arc":"ஒரு <b>உணர்வேற்பி</b> மாற்றத்தை உணர்கிறது, உணர்வு நரம்பு செல் சமிக்ஞையை உள்ளே கொண்டு செல்கிறது, இயக்க நரம்பு செல் கட்டளையை வெளியே தசைக்குக் கொண்டு செல்கிறது.","sw.reflex":"இது <b>அனிச்சைச் செயல்</b>: இது தண்டுவடம் வழியாக மட்டுமே செல்கிறது, எனவே மிக வேகமானது.","sw.brain":"இங்கே சமிக்ஞை <b>மூளைக்குச்</b> செல்கிறது, அது பார்த்து முடிவெடுக்க வேண்டும், எனவே மெதுவானது.","sw.time":"நரம்புகளில் நேரம்: {d} ÷ {v} × 1000 = <b>{tr} ms</b> (ms: வினாடியில் ஆயிரத்தில் ஒரு பங்கு).","sw.totSp":"தண்டுவடத்தில் நரம்பு செல்கள் சமிக்ஞையைக் கடத்தும் இடத்தில் {dl} ms தாமதத்தைச் சேர்: {tr} + {dl} = <b>{T} ms</b>. அந்த நேரத்தில் விழும் அளவுகோல் {ruler} cm விழுகிறது, 36 km/h வேகத்தில் கார் {car} m நகர்கிறது.","sw.totBr":"மூளை பார்த்து முடிவெடுக்க {dl} ms தாமதத்தைச் சேர்: {tr} + {dl} = <b>{T} ms</b>. அந்த நேரத்தில் விழும் அளவுகோல் {ruler} cm விழுகிறது, 36 km/h வேகத்தில் கார் {car} m நகர்கிறது.","sw.x_pan":"வலியை உணரும் முன்பே கை விலகிவிடுகிறது. சிறிய தீக்காயம் என்றால் ஓடும் நீரில் குளிர்வித்து ஒரு பெரியவரிடம் சொல்.","sw.x_ruler":"விழும் தூரம் குறைவாக இருந்தால் உன் எதிர்வினை வேகமானது. சிந்திப்பதே மெதுவான பகுதி.","sw.x_knee":"நரம்புகளும் தண்டுவடமும் வேலை செய்கின்றனவா என்று சரிபார்க்க மருத்துவர்கள் இதைப் பயன்படுத்துகிறார்கள்.","sw.x_ball":"ஒரு குழந்தை பந்தைப் பின்தொடரலாம், எனவே ஓட்டுநர்கள் பள்ளிகளுக்கு அருகே மெதுவாகச் செல்கிறார்கள்.","sw.try":"செய்து பார்: \"தாமதம்\" நகர்த்தியை மாற்றி, கீழே உள்ள நேரமானியையும் \"மொத்தம்\" குறியையும் பார்.",
  "p.md":"காட்சி","m.0":"அனிச்சை வில்","m.1":"நரம்புத் தூண்டல் (செயல் மின்னழுத்தம்)","m.2":"மூளையும் நரம்பு மண்டலமும்","c.mv":"சவ்வு மின்னழுத்தம் (mV)","c.ms":"நேரம் (ms)","c.rest":"ஓய்வு மின்னழுத்தம்","c.thr":"தூண்டு வரம்பு","c.dep":"முனைவு நீக்கம்: Na⁺ உள்ளே","c.rep":"மீள் முனைவு: K⁺ வெளியே","c.axon":"ஆக்சான்: தூண்டல் {v} m/s","c.inout":"வெளியே / சவ்வு / உள்ளே","br.cer":"பெருமூளை","br.cc":"கார்பஸ் கலோசம்","br.thal":"தலாமஸ்","br.hyp":"ஹைப்போதலாமஸ்","br.mid":"நடுமூளை","br.pons":"பான்ஸ்","br.cbl":"சிறுமூளை","br.med":"முகுளம்","br.sc":"தண்டுவடம்","br.F":"முன்மூளை","br.M":"நடுமூளை","br.H":"பின்மூளை","ns.ns":"நரம்பு மண்டலம்","ns.cns":"மைய: மூளை + தண்டுவடம்","ns.pns":"புற: மூளை + தண்டுவட நரம்புகள்","ns.som":"உடல்சார்: எலும்புத் தசைகள்","ns.ans":"தன்னியக்க: உறுப்புகள்","ns.sym":"பரிவு","ns.par":"இணைப்பரிவு","t5.0":"நியூரான் நரம்பு மண்டலத்தின் அலகு: டென்ட்ரைட்டுகள் சமிக்ஞைகளைச் செல் உடலுக்குக் கொண்டுவருகின்றன, ஆக்சான் அவற்றை சினாப்டிக் குமிழ்களுக்கு எடுத்துச் செல்கிறது. ரான்வியர் கணுக்கள் கொண்ட மயலின் உறை ஆக்சான்கள் மயலின் இல்லாதவற்றை விட வேகமாகக் கடத்துகின்றன.","t5.1":"ஓய்வில் ஆக்சான் சவ்வு முனைவுற்றுள்ளது: உள்ளே −70 mV, உள்ளே K⁺ அதிகம், வெளியே Na⁺ அதிகம் (சோடியம்-பொட்டாசியம் பம்பு காக்கிறது). தூண்டல் Na⁺ வாயில்களைத் திறக்கிறது: Na⁺ உள்ளே பாய்ந்து உள்ளே சுமார் +30 mV ஆகிறது (முனைவு நீக்கம், செயல் மின்னழுத்தம்). பின் K⁺ வெளியேறுகிறது (மீள் முனைவு). இந்த அலை ஆக்சான் வழியே {v} m/s வேகத்தில் செல்கிறது.","t5.2":"முன்மூளை: பெருமூளை (சிந்தனை, நினைவு, விருப்பச் செயல்கள்; இரு அரைக்கோளங்களை கார்பஸ் கலோசம் இணைக்கிறது), தலாமஸ் (உணர்வுச் சமிக்ஞைகளின் இடைநிலையம்), ஹைப்போதலாமஸ் (வெப்பநிலை, பசி, தாகம், ஹார்மோன்கள்). நடுமூளை: பார்வை, கேட்டல் அனிச்சைகள். பின்மூளை: பான்ஸ், சிறுமூளை (சமநிலை, நிலை), முகுளம் (சுவாசம், இதயத் துடிப்பு, இரத்த அழுத்தம்).","t6":"சினாப்ஸ்கள்: மின் சினாப்ஸில் மின்னோட்டம் தொட்டுக்கொண்டிருக்கும் சவ்வுகள் வழியே நேரடியாகச் செல்கிறது (மிக வேகம், மனிதரில் அரிது). வேதி சினாப்ஸில் ஆக்சான் முனை சினாப்டிக் பிளவில் நரம்புக் கடத்தியை (அசிட்டைல்கோலின் போன்றது) வெளியிடுகிறது; அது அடுத்த நியூரானின் ஏற்பிகளுடன் இணைகிறது — எனவே ஒவ்வொரு சினாப்ஸும் சிறிது தாமதம் சேர்க்கிறது.","t7":"பிரிவுகள்: மைய நரம்பு மண்டலம் (மூளை, தண்டுவடம்) தகவலைச் செயலாக்குகிறது; புற நரம்பு மண்டலம் (மூளை, தண்டுவட நரம்புகள்) அதைக் கடத்துகிறது. உடல்சார் நரம்புகள் எலும்புத் தசைகளுக்கு, தன்னியக்க நரம்புகள் (பரிவு, இணைப்பரிவு) இதயம், உணவுப்பாதை, சுரப்பிகளுக்குச் செல்கின்றன. உள்ளுறுப்பு நரம்பு மண்டலம் மைய மண்டலத்தை உள் உறுப்புகளுடன் இணைக்கிறது.","q5":"ஒரு ஆக்சானின் ஓய்வு மின்னழுத்தம் {r} mV. செயல் மின்னழுத்தத்தின்போது உள்ளே +{k} mV ஆகிறது. சவ்வு மின்னழுத்தம் எவ்வளவு மாறுகிறது?","s5a":"மாற்றம் = உச்சம் − ஓய்வு மின்னழுத்தம்","a5":"{x} mV","q6":"ஓர் அனிச்சைப் பாதையில் {n} வேதி சினாப்ஸ்கள் உள்ளன; ஒவ்வொன்றிலும் {d} ms தாமதம். மொத்த சினாப்டிக் தாமதம் என்ன?","s6a":"ஒவ்வொரு வேதி சினாப்ஸிலும் நரம்புக் கடத்தி பிளவைக் கடந்து ஏற்பிகளுடன் இணைய வேண்டும்; எனவே தாமதங்கள் கூடுகின்றன.","a6":"{t} ms","q7":"மூளையின் எந்தப் பகுதி {fn}?","s7a":"முன், நடு, பின் மூளையையும் அவற்றின் பகுதிகளின் வேலைகளையும் நினைவுகூருங்கள்.","fn.0":"மிதிவண்டி ஓட்டும்போது சமநிலையையும் நிலையையும் காக்கிறது","fn.1":"சுவாசம், இதயத் துடிப்பு, இரத்த அழுத்தத்தைக் கட்டுப்படுத்துகிறது","fn.2":"உடல் வெப்பநிலை, பசி, தாகம், பிட்யூட்டரி சுரப்பியைக் கட்டுப்படுத்துகிறது","fn.3":"சிந்திக்க, நினைவில் வைக்க, விருப்ப இயக்கத்துக்குப் பயன்படுகிறது","fn.4":"ஒலியை நோக்கித் திரும்புவது போன்ற பார்வை, கேட்டல் அனிச்சைகளைக் கட்டுப்படுத்துகிறது","fn.5":"இடது, வலது பெருமூளை அரைக்கோளங்களை இணைக்கிறது","fa.0":"சிறுமூளை (பின்மூளை)","fa.1":"முகுளம் (பின்மூளை)","fa.2":"ஹைப்போதலாமஸ் (முன்மூளை)","fa.3":"பெருமூளை (முன்மூளை)","fa.4":"நடுமூளை","fa.5":"கார்பஸ் கலோசம் (முன்மூளை)",
  "name":"நரம்பு மண்டலம் மற்றும் அனிச்சை வில்",
  "fsub":"நேரம் = நரம்புகள் வழியே தூரம் ÷ தூண்டலின் வேகம் + நரம்பு இணைப்புகளில் தாமதம்",
  "idea":"உணர் உறுப்பு ஒரு மாற்றத்தை உணர்கிறது, உணர்ச்சி நியூரான் தூண்டலைத் தண்டுவடம் அல்லது மூளைக்குக் கொண்டு செல்கிறது, இயக்க நியூரான் கட்டளையைத் தசைக்குக் கொண்டு செல்கிறது. அனிச்சை செயல் தண்டுவடத்தின் வழியே நடப்பதால் மிக வேகமானது; மூளையின் முடிவுக்கு அதிக நேரம் ஆகும்.",
  "p.d":"நரம்புப் பாதையின் நீளம்","p.v":"தூண்டலின் வேகம்","p.dl":"நரம்பு இணைப்பு / மூளையில் தாமதம்",
  "ex.pan":"🍳 சூடான வாணலியைத் தொடுதல்","ex.ruler":"📏 விழும் அளவுகோல் சோதனை","ex.knee":"🦵 மருத்துவரிடம் முழங்கால் சோதனை","ex.ball":"⚽ சாலையில் பந்து உருளுதல்",
  "v.tr":"நரம்புகளில் நேரம்","v.T":"மொத்த நேரம்","v.ruler":"விழும் அளவுகோல் இறங்குவது","v.car":"36 km/h கார் நகர்வது",
  "c.timer":"⏱ {t} ms","c.delayw":"தாமதம்","c.ruler":"அளவுகோல் {h} cm விழுந்தது","c.car":"கார் {m} m நகர்ந்தது","c.total":"மொத்தம் {t} ms","c.travel":"நரம்புகளில் {t} ms","c.delay":"தாமதம் {t} ms",
  "c.spine":"தண்டுவடம்","c.brain":"மூளை","c.sens":"உணர்ச்சி நியூரான்","c.motor":"இயக்க நியூரான்","c.dist":"பாதை {d} m",
  "c.rec.pan":"கைத் தோல்","c.eff.pan":"கைத் தசை","c.rec.ruler":"கண்கள்","c.eff.ruler":"விரல் தசைகள்","c.rec.knee":"முழங்கால் தசைநாண்","c.eff.knee":"தொடைத் தசை","c.rec.ball":"கண்கள்","c.eff.ball":"கால் தசை",
  "t1":"தூண்டல் நரம்புகள் வழியே {d} m தூரத்தை {v} m/s வேகத்தில் கடக்கிறது: அதற்கு {tr} ms ஆகிறது.",
  "t2.spine":"தண்டுவடத்தின் நரம்பு இணைப்புகளில் {dl} ms சேர்க்கவும் → தசை {T} ms பிறகு நகர்கிறது. மூளைக்குப் பிறகுதான் தெரியும்.",
  "t2.brain":"மூளை பார்த்து முடிவெடுக்க {dl} ms சேர்க்கவும் → தசை {T} ms பிறகு நகர்கிறது. சிந்திப்பதே மெதுவான பகுதி.",
  "t3.pan":"வலியை உணர்வதற்கு முன்பே கை விலகிவிடுகிறது. சிறிய சூட்டுக் காயத்துக்கு: ஓடும் நீரில் குளிர்வித்து, பெரியவரிடம் சொல்லுங்கள்.",
  "t3.ruler":"கேளுங்கள்: விழும் அளவுகோலைப் பிடியுங்கள். குறைவாக விழுந்தால் எதிர்வினை வேகம். பயிற்சி உதவுமா?",
  "t3.knee":"நரம்புகளும் தண்டுவடமும் சரியாக வேலை செய்கின்றனவா என்று பார்க்க மருத்துவர் முழங்காலுக்குக் கீழே தட்டுகிறார்: நாம் நினைக்காமலேயே கால் துள்ளுகிறது.",
  "t3.ball":"பந்தின் பின்னால் ஒரு குழந்தை வரலாம். மூளைக்கு எதிர்வினையாற்ற நேரம் தேவை என்பதால் பள்ளிகளுக்கு அருகில் ஓட்டுநர்கள் மெதுவாகச் செல்கிறார்கள்.",
  "t4":"{T} ms இல் விழும் அளவுகோல் {h} cm இறங்குகிறது, 36 km/h வேகத்தில் கார் {m} m நகர்கிறது.",
  "und.cm":"அளவுகோல் {h} cm விழுந்தது → மொத்தம் ≈ {T} ms","und.s":"மொத்த நேரம் {T} ms",
  "q1":"பலகையில்: நரம்புப் பாதை {d} m, தூண்டலின் வேகம் {v} m/s, தாமதம் {dl} ms. நரம்புகளில் நேரத்தையும் மொத்த நேரத்தையும் காண்க.",
  "s1a":"நரம்புகளில் நேரம் = {d} ÷ {v} = {tr} ms",
  "s1b":"மொத்தம் = {tr} + {dl} = {T} ms",
  "a1":"நரம்புகளில் {tr} ms; மொத்தம் {T} ms",
  "q2":"ஒரு நரம்புத் தூண்டல் {v} m/s வேகத்தில் {d} m செல்கிறது. எத்தனை மில்லிவினாடிகள் ஆகும்?",
  "s2a":"நேரம் = தூரம் ÷ வேகம்",
  "a2":"{t} ms",
  "q3":"அளவுகோல் சோதனையில் பிடிப்பதற்கு முன் அளவுகோல் {h} cm விழுகிறது. எதிர்வினை நேரம் என்ன? (h = ½·g·t², g = 9.8 m/s²)",
  "s3a":"t = √(2h ÷ g)",
  "a3":"சுமார் {t} ms",
  "q4":"ஒரு ஓட்டுநரின் எதிர்வினை நேரம் {t} s. கார் {v} m/s ({k} km/h) வேகத்தில் செல்கிறது. கால் பிரேக்கை அடைவதற்குள் கார் எவ்வளவு தூரம் செல்லும்?",
  "s4a":"தூரம் = வேகம் × எதிர்வினை நேரம்",
  "a4":"{m} m"
 },
 kn:{
   "sw.ex_pan":"ನೀನು ತಪ್ಪಿ ಬಿಸಿ ಬಾಣಲೆಯನ್ನು ಮುಟ್ಟುತ್ತೀಯ, ಕೈ ತಕ್ಷಣ ಹಿಂದೆ ಸರಿಯುತ್ತದೆ.","sw.ex_ruler":"ಒಬ್ಬ ಸ್ನೇಹಿತ ಅಳತೆಪಟ್ಟಿಯನ್ನು ಬಿಡುತ್ತಾನೆ, ನೀನು ಅದನ್ನು ಹಿಡಿಯಲು ಪ್ರಯತ್ನಿಸುತ್ತೀಯ.","sw.ex_knee":"ವೈದ್ಯರು ನಿನ್ನ ಮೊಣಕಾಲಿನ ಸ್ವಲ್ಪ ಕೆಳಗೆ ತಟ್ಟುತ್ತಾರೆ, ನಿನ್ನ ಕಾಲು ಒದೆಯುತ್ತದೆ.","sw.ex_ball":"ಒಂದು ಚೆಂಡು ರಸ್ತೆಗೆ ಉರುಳುತ್ತದೆ, ಚಾಲಕ ಬ್ರೇಕ್ ಹಾಕಬೇಕು.","sw.trav":"ಸಂಕೇತ ನರಗಳ ಉದ್ದಕ್ಕೂ {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ {d} m (ಮೀಟರ್) ಸಾಗುತ್ತದೆ.","sw.arc":"ಒಂದು <b>ಗ್ರಾಹಕ</b> ಬದಲಾವಣೆಯನ್ನು ಗ್ರಹಿಸುತ್ತದೆ, ಸಂವೇದನಾ ನರಕೋಶ ಸಂಕೇತವನ್ನು ಒಳಗೆ ಒಯ್ಯುತ್ತದೆ, ಚಾಲಕ ನರಕೋಶ ಆದೇಶವನ್ನು ಹೊರಗೆ ಸ್ನಾಯುವಿಗೆ ಒಯ್ಯುತ್ತದೆ.","sw.reflex":"ಇದು <b>ಪ್ರತಿವರ್ತನ</b>: ಇದು ಬೆನ್ನುಹುರಿಯ ಮೂಲಕ ಮಾತ್ರ ಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ತುಂಬಾ ವೇಗ.","sw.brain":"ಇಲ್ಲಿ ಸಂಕೇತ <b>ಮಿದುಳಿಗೆ</b> ಹೋಗುತ್ತದೆ, ಅದು ನೋಡಿ ನಿರ್ಧರಿಸಬೇಕು, ಆದ್ದರಿಂದ ನಿಧಾನ.","sw.time":"ನರಗಳಲ್ಲಿ ಸಮಯ: {d} ÷ {v} × 1000 = <b>{tr} ms</b> (ms: ಸೆಕೆಂಡಿನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.totSp":"ಬೆನ್ನುಹುರಿಯಲ್ಲಿ ನರಕೋಶಗಳು ಸಂಕೇತವನ್ನು ದಾಟಿಸುವಲ್ಲಿನ {dl} ms ವಿಳಂಬವನ್ನು ಸೇರಿಸು: {tr} + {dl} = <b>{T} ms</b>. ಆ ಸಮಯದಲ್ಲಿ ಬೀಳುವ ಅಳತೆಪಟ್ಟಿ {ruler} cm ಬೀಳುತ್ತದೆ, 36 km/h ವೇಗದ ಕಾರು {car} m ಚಲಿಸುತ್ತದೆ.","sw.totBr":"ಮಿದುಳು ನೋಡಿ ನಿರ್ಧರಿಸಲು {dl} ms ವಿಳಂಬವನ್ನು ಸೇರಿಸು: {tr} + {dl} = <b>{T} ms</b>. ಆ ಸಮಯದಲ್ಲಿ ಬೀಳುವ ಅಳತೆಪಟ್ಟಿ {ruler} cm ಬೀಳುತ್ತದೆ, 36 km/h ವೇಗದ ಕಾರು {car} m ಚಲಿಸುತ್ತದೆ.","sw.x_pan":"ನೋವು ಅನಿಸುವ ಮೊದಲೇ ಕೈ ಹಿಂದೆ ಸರಿಯುತ್ತದೆ. ಸಣ್ಣ ಸುಟ್ಟ ಗಾಯಕ್ಕೆ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತಣ್ಣಗಾಗಿಸಿ ದೊಡ್ಡವರಿಗೆ ತಿಳಿಸು.","sw.x_ruler":"ಬೀಳುವ ದೂರ ಕಡಿಮೆಯಾದಷ್ಟೂ ನಿನ್ನ ಪ್ರತಿಕ್ರಿಯೆ ವೇಗ. ಯೋಚಿಸುವುದೇ ನಿಧಾನದ ಭಾಗ.","sw.x_knee":"ನರಗಳು ಮತ್ತು ಬೆನ್ನುಹುರಿ ಕೆಲಸ ಮಾಡುತ್ತಿವೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸಲು ವೈದ್ಯರು ಇದನ್ನು ಬಳಸುತ್ತಾರೆ.","sw.x_ball":"ಮಗು ಚೆಂಡಿನ ಹಿಂದೆ ಬರಬಹುದು, ಆದ್ದರಿಂದ ಚಾಲಕರು ಶಾಲೆಗಳ ಬಳಿ ನಿಧಾನವಾಗಿ ಹೋಗುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡು: \"ವಿಳಂಬ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ, ಕೆಳಗಿನ ಟೈಮರ್ ಮತ್ತು \"ಒಟ್ಟು\" ಗುರುತನ್ನು ನೋಡು.",
  "p.md":"ನೋಟ","m.0":"ಪ್ರತಿವರ್ತನ ಚಾಪ","m.1":"ನರ ಪ್ರಚೋದನೆ (ಕ್ರಿಯಾ ವಿಭವ)","m.2":"ಮಿದುಳು ಮತ್ತು ನರಮಂಡಲ","c.mv":"ಪೊರೆಯ ವಿಭವ (mV)","c.ms":"ಸಮಯ (ms)","c.rest":"ವಿಶ್ರಾಂತ ವಿಭವ","c.thr":"ಮಿತಿ","c.dep":"ಧ್ರುವ ನಿವಾರಣೆ: Na⁺ ಒಳಗೆ","c.rep":"ಮರು ಧ್ರುವೀಕರಣ: K⁺ ಹೊರಗೆ","c.axon":"ಆಕ್ಸಾನ್: ಪ್ರಚೋದನೆ {v} m/s","c.inout":"ಹೊರಗೆ / ಪೊರೆ / ಒಳಗೆ","br.cer":"ಮಹಾಮಸ್ತಿಷ್ಕ","br.cc":"ಕಾರ್ಪಸ್ ಕೆಲೋಸಮ್","br.thal":"ಥಲಾಮಸ್","br.hyp":"ಹೈಪೋಥಲಾಮಸ್","br.mid":"ಮಧ್ಯಮಿದುಳು","br.pons":"ಪಾನ್ಸ್","br.cbl":"ಅನುಮಸ್ತಿಷ್ಕ","br.med":"ಮೆಡುಲ್ಲಾ","br.sc":"ಮಿದುಳು ಬಳ್ಳಿ","br.F":"ಮುಮ್ಮಿದುಳು","br.M":"ಮಧ್ಯಮಿದುಳು","br.H":"ಹಿಮ್ಮಿದುಳು","ns.ns":"ನರಮಂಡಲ","ns.cns":"ಕೇಂದ್ರ: ಮಿದುಳು + ಮಿದುಳು ಬಳ್ಳಿ","ns.pns":"ಪರಿಧಿಯ: ಕಪಾಲ + ಬೆನ್ನು ನರಗಳು","ns.som":"ದೈಹಿಕ: ಅಸ್ಥಿ ಸ್ನಾಯುಗಳು","ns.ans":"ಸ್ವಾಯತ್ತ: ಅಂಗಗಳು","ns.sym":"ಅನುವೇದನ","ns.par":"ಪರಾನುವೇದನ","t5.0":"ನರಕೋಶ (ನ್ಯೂರಾನ್) ನರಮಂಡಲದ ಘಟಕ: ಡೆಂಡ್ರೈಟ್‌ಗಳು ಸಂಕೇತಗಳನ್ನು ಕೋಶಕಾಯಕ್ಕೆ ತರುತ್ತವೆ, ಆಕ್ಸಾನ್ ಅವನ್ನು ಸಿನಾಪ್ಟಿಕ್ ಗುಬ್ಬಿಗಳಿಗೆ ಒಯ್ಯುತ್ತದೆ. ರ‍್ಯಾನ್ವಿಯರ್ ಗಂಟುಗಳಿರುವ ಮಯಲಿನ್ ಹೊದಿಕೆಯ ಆಕ್ಸಾನ್‌ಗಳು ಮಯಲಿನ್ ಇಲ್ಲದವಕ್ಕಿಂತ ವೇಗವಾಗಿ ಸಾಗಿಸುತ್ತವೆ.","t5.1":"ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಆಕ್ಸಾನ್ ಪೊರೆ ಧ್ರುವೀಕೃತವಾಗಿದೆ: ಒಳಗೆ −70 mV, ಒಳಗೆ K⁺ ಹೆಚ್ಚು, ಹೊರಗೆ Na⁺ ಹೆಚ್ಚು (ಸೋಡಿಯಂ-ಪೊಟ್ಯಾಸಿಯಂ ಪಂಪ್ ಕಾಯುತ್ತದೆ). ಪ್ರಚೋದನೆ Na⁺ ದ್ವಾರಗಳನ್ನು ತೆರೆಯುತ್ತದೆ: Na⁺ ಒಳನುಗ್ಗಿ ಒಳಗೆ ಸುಮಾರು +30 mV ಆಗುತ್ತದೆ (ಧ್ರುವ ನಿವಾರಣೆ, ಕ್ರಿಯಾ ವಿಭವ). ನಂತರ K⁺ ಹೊರಹೋಗುತ್ತದೆ (ಮರು ಧ್ರುವೀಕರಣ). ಈ ಅಲೆ ಆಕ್ಸಾನ್ ಉದ್ದಕ್ಕೂ {v} m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ.","t5.2":"ಮುಮ್ಮಿದುಳು: ಮಹಾಮಸ್ತಿಷ್ಕ (ಯೋಚನೆ, ನೆನಪು, ಐಚ್ಛಿಕ ಕ್ರಿಯೆಗಳು; ಎರಡು ಅರ್ಧಗೋಳಗಳನ್ನು ಕಾರ್ಪಸ್ ಕೆಲೋಸಮ್ ಜೋಡಿಸುತ್ತದೆ), ಥಲಾಮಸ್ (ಸಂವೇದನಾ ಸಂಕೇತಗಳ ಪ್ರಸಾರ), ಹೈಪೋಥಲಾಮಸ್ (ತಾಪ, ಹಸಿವು, ಬಾಯಾರಿಕೆ, ಹಾರ್ಮೋನುಗಳು). ಮಧ್ಯಮಿದುಳು: ದೃಷ್ಟಿ, ಶ್ರವಣ ಪ್ರತಿವರ್ತನಗಳು. ಹಿಮ್ಮಿದುಳು: ಪಾನ್ಸ್, ಅನುಮಸ್ತಿಷ್ಕ (ಸಮತೋಲನ, ಭಂಗಿ), ಮೆಡುಲ್ಲಾ (ಉಸಿರಾಟ, ಹೃದಯ ಬಡಿತ, ರಕ್ತದೊತ್ತಡ).","t6":"ಸಿನಾಪ್ಸ್‌ಗಳು: ವಿದ್ಯುತ್ ಸಿನಾಪ್ಸ್‌ನಲ್ಲಿ ಪ್ರವಾಹ ತಾಗಿರುವ ಪೊರೆಗಳ ಮೂಲಕ ನೇರವಾಗಿ ಹರಿಯುತ್ತದೆ (ಬಹಳ ವೇಗ, ಮಾನವರಲ್ಲಿ ಅಪರೂಪ). ರಾಸಾಯನಿಕ ಸಿನಾಪ್ಸ್‌ನಲ್ಲಿ ಆಕ್ಸಾನ್ ತುದಿ ಸಿನಾಪ್ಟಿಕ್ ಸೀಳಿಗೆ ನರಪ್ರೇಷಕವನ್ನು (ಅಸಿಟೈಲ್‌ಕೋಲಿನ್‌ನಂತಹದು) ಬಿಡುತ್ತದೆ; ಅದು ಮುಂದಿನ ನರಕೋಶದ ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟುತ್ತದೆ — ಆದ್ದರಿಂದ ಪ್ರತಿ ಸಿನಾಪ್ಸ್ ಸ್ವಲ್ಪ ವಿಳಂಬ ಸೇರಿಸುತ್ತದೆ.","t7":"ವಿಭಾಗಗಳು: ಕೇಂದ್ರ ನರಮಂಡಲ (ಮಿದುಳು, ಮಿದುಳು ಬಳ್ಳಿ) ಮಾಹಿತಿ ಸಂಸ್ಕರಿಸುತ್ತದೆ; ಪರಿಧಿಯ ನರಮಂಡಲ (ಕಪಾಲ, ಬೆನ್ನು ನರಗಳು) ಅದನ್ನು ಸಾಗಿಸುತ್ತದೆ. ದೈಹಿಕ ನರಗಳು ಅಸ್ಥಿ ಸ್ನಾಯುಗಳಿಗೆ, ಸ್ವಾಯತ್ತ ನರಗಳು (ಅನುವೇದನ, ಪರಾನುವೇದನ) ಹೃದಯ, ಆಹಾರನಾಳ, ಗ್ರಂಥಿಗಳಿಗೆ ಹೋಗುತ್ತವೆ. ಒಳಾಂಗ ನರಮಂಡಲ ಕೇಂದ್ರ ಮಂಡಲವನ್ನು ಒಳ ಅಂಗಗಳೊಂದಿಗೆ ಜೋಡಿಸುತ್ತದೆ.","q5":"ಒಂದು ಆಕ್ಸಾನ್‌ನ ವಿಶ್ರಾಂತ ವಿಭವ {r} mV. ಕ್ರಿಯಾ ವಿಭವದಲ್ಲಿ ಒಳಗೆ +{k} mV ತಲುಪುತ್ತದೆ. ಪೊರೆಯ ವಿಭವ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ?","s5a":"ಬದಲಾವಣೆ = ಗರಿಷ್ಠ − ವಿಶ್ರಾಂತ ವಿಭವ","a5":"{x} mV","q6":"ಒಂದು ಪ್ರತಿವರ್ತನ ಮಾರ್ಗದಲ್ಲಿ {n} ರಾಸಾಯನಿಕ ಸಿನಾಪ್ಸ್‌ಗಳಿವೆ, ಪ್ರತಿಯೊಂದರಲ್ಲಿ {d} ms ವಿಳಂಬ. ಒಟ್ಟು ಸಿನಾಪ್ಟಿಕ್ ವಿಳಂಬ ಎಷ್ಟು?","s6a":"ಪ್ರತಿ ರಾಸಾಯನಿಕ ಸಿನಾಪ್ಸ್‌ನಲ್ಲಿ ನರಪ್ರೇಷಕ ಸೀಳನ್ನು ದಾಟಿ ಗ್ರಾಹಕಗಳಿಗೆ ಅಂಟಬೇಕು; ಆದ್ದರಿಂದ ವಿಳಂಬಗಳು ಕೂಡುತ್ತವೆ.","a6":"{t} ms","q7":"ಮಿದುಳಿನ ಯಾವ ಭಾಗ {fn}?","s7a":"ಮುಂ, ಮಧ್ಯ, ಹಿಂ ಮಿದುಳು ಮತ್ತು ಅವುಗಳ ಭಾಗಗಳ ಕೆಲಸ ನೆನಪಿಸಿಕೊಳ್ಳಿ.","fn.0":"ಸೈಕಲ್ ಓಡಿಸುವಾಗ ಸಮತೋಲನ ಮತ್ತು ಭಂಗಿ ಕಾಯುತ್ತದೆ","fn.1":"ಉಸಿರಾಟ, ಹೃದಯ ಬಡಿತ, ರಕ್ತದೊತ್ತಡ ನಿಯಂತ್ರಿಸುತ್ತದೆ","fn.2":"ದೇಹದ ತಾಪ, ಹಸಿವು, ಬಾಯಾರಿಕೆ ಮತ್ತು ಪಿಟ್ಯುಟರಿ ಗ್ರಂಥಿ ನಿಯಂತ್ರಿಸುತ್ತದೆ","fn.3":"ಯೋಚನೆ, ನೆನಪು, ಐಚ್ಛಿಕ ಚಲನೆಗೆ ಬಳಕೆಯಾಗುತ್ತದೆ","fn.4":"ಶಬ್ದದ ಕಡೆ ತಿರುಗುವಂತಹ ದೃಷ್ಟಿ, ಶ್ರವಣ ಪ್ರತಿವರ್ತನಗಳನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ","fn.5":"ಎಡ ಮತ್ತು ಬಲ ಮಹಾಮಸ್ತಿಷ್ಕ ಅರ್ಧಗೋಳಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ","fa.0":"ಅನುಮಸ್ತಿಷ್ಕ (ಹಿಮ್ಮಿದುಳು)","fa.1":"ಮೆಡುಲ್ಲಾ (ಹಿಮ್ಮಿದುಳು)","fa.2":"ಹೈಪೋಥಲಾಮಸ್ (ಮುಮ್ಮಿದುಳು)","fa.3":"ಮಹಾಮಸ್ತಿಷ್ಕ (ಮುಮ್ಮಿದುಳು)","fa.4":"ಮಧ್ಯಮಿದುಳು","fa.5":"ಕಾರ್ಪಸ್ ಕೆಲೋಸಮ್ (ಮುಮ್ಮಿದುಳು)",
  "name":"ನರಮಂಡಲ ಮತ್ತು ಪ್ರತಿವರ್ತನ ಚಾಪ",
  "fsub":"ಸಮಯ = ನರಗಳ ಉದ್ದಕ್ಕೂ ದೂರ ÷ ಸಂದೇಶದ ವೇಗ + ನರಕೋಶ ಸಂಧಿಗಳಲ್ಲಿ ವಿಳಂಬ",
  "idea":"ಗ್ರಾಹಕ ಒಂದು ಬದಲಾವಣೆಯನ್ನು ಗ್ರಹಿಸುತ್ತದೆ, ಸಂವೇದನಾ ನರಕೋಶ ಸಂದೇಶವನ್ನು ಮಿದುಳು ಬಳ್ಳಿ ಅಥವಾ ಮಿದುಳಿಗೆ ಒಯ್ಯುತ್ತದೆ, ಚಾಲಕ ನರಕೋಶ ಆಜ್ಞೆಯನ್ನು ಸ್ನಾಯುವಿಗೆ ಒಯ್ಯುತ್ತದೆ. ಪ್ರತಿವರ್ತನ ಕ್ರಿಯೆ ಮಿದುಳು ಬಳ್ಳಿಯ ಮೂಲಕ ನಡೆಯುವುದರಿಂದ ತುಂಬಾ ವೇಗ; ಮಿದುಳಿನ ನಿರ್ಧಾರಕ್ಕೆ ಹೆಚ್ಚು ಸಮಯ ಬೇಕು.",
  "p.d":"ನರ ಮಾರ್ಗದ ಉದ್ದ","p.v":"ಸಂದೇಶದ ವೇಗ","p.dl":"ಸಂಧಿ / ಮಿದುಳಿನಲ್ಲಿ ವಿಳಂಬ",
  "ex.pan":"🍳 ಬಿಸಿ ಬಾಣಲೆ ಮುಟ್ಟುವುದು","ex.ruler":"📏 ಬೀಳುವ ಅಳತೆಪಟ್ಟಿ ಪರೀಕ್ಷೆ","ex.knee":"🦵 ವೈದ್ಯರ ಬಳಿ ಮೊಣಕಾಲು ಪರೀಕ್ಷೆ","ex.ball":"⚽ ರಸ್ತೆಗೆ ಉರುಳಿದ ಚೆಂಡು",
  "v.tr":"ನರಗಳಲ್ಲಿ ಸಮಯ","v.T":"ಒಟ್ಟು ಸಮಯ","v.ruler":"ಬೀಳುವ ಅಳತೆಪಟ್ಟಿ ಇಳಿಯುವುದು","v.car":"36 km/h ಕಾರು ಚಲಿಸುವುದು",
  "c.timer":"⏱ {t} ms","c.delayw":"ವಿಳಂಬ","c.ruler":"ಅಳತೆಪಟ್ಟಿ {h} cm ಬಿತ್ತು","c.car":"ಕಾರು {m} m ಚಲಿಸಿತು","c.total":"ಒಟ್ಟು {t} ms","c.travel":"ನರಗಳಲ್ಲಿ {t} ms","c.delay":"ವಿಳಂಬ {t} ms",
  "c.spine":"ಮಿದುಳು ಬಳ್ಳಿ","c.brain":"ಮಿದುಳು","c.sens":"ಸಂವೇದನಾ ನರಕೋಶ","c.motor":"ಚಾಲಕ ನರಕೋಶ","c.dist":"ಮಾರ್ಗ {d} m",
  "c.rec.pan":"ಕೈಯ ಚರ್ಮ","c.eff.pan":"ತೋಳಿನ ಸ್ನಾಯು","c.rec.ruler":"ಕಣ್ಣುಗಳು","c.eff.ruler":"ಬೆರಳಿನ ಸ್ನಾಯುಗಳು","c.rec.knee":"ಮೊಣಕಾಲಿನ ಸ್ನಾಯುರಜ್ಜು","c.eff.knee":"ತೊಡೆಯ ಸ್ನಾಯು","c.rec.ball":"ಕಣ್ಣುಗಳು","c.eff.ball":"ಕಾಲಿನ ಸ್ನಾಯು",
  "t1":"ಸಂದೇಶ ನರಗಳ ಉದ್ದಕ್ಕೂ {d} m ದೂರವನ್ನು {v} m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ: ಅದಕ್ಕೆ {tr} ms ಬೇಕು.",
  "t2.spine":"ಮಿದುಳು ಬಳ್ಳಿಯ ಸಂಧಿಗಳಲ್ಲಿ {dl} ms ಸೇರಿಸಿ → ಸ್ನಾಯು {T} ms ನಂತರ ಚಲಿಸುತ್ತದೆ. ಮಿದುಳಿಗೆ ನಂತರವೇ ತಿಳಿಯುತ್ತದೆ.",
  "t2.brain":"ಮಿದುಳು ನೋಡಿ ನಿರ್ಧರಿಸಲು {dl} ms ಸೇರಿಸಿ → ಸ್ನಾಯು {T} ms ನಂತರ ಚಲಿಸುತ್ತದೆ. ಯೋಚಿಸುವುದೇ ನಿಧಾನದ ಭಾಗ.",
  "t3.pan":"ನೋವು ತಿಳಿಯುವ ಮೊದಲೇ ಕೈ ಹಿಂದೆ ಸರಿಯುತ್ತದೆ. ಸಣ್ಣ ಸುಟ್ಟ ಗಾಯಕ್ಕೆ: ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತಣ್ಣಗಾಗಿಸಿ, ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ.",
  "t3.ruler":"ಕೇಳಿ: ಬೀಳುವ ಅಳತೆಪಟ್ಟಿಯನ್ನು ಹಿಡಿಯಿರಿ. ಕಡಿಮೆ ಬಿದ್ದಷ್ಟೂ ಪ್ರತಿಕ್ರಿಯೆ ವೇಗ. ಅಭ್ಯಾಸ ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?",
  "t3.knee":"ನರಗಳು ಮತ್ತು ಮಿದುಳು ಬಳ್ಳಿ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿವೆಯೇ ಎಂದು ನೋಡಲು ವೈದ್ಯರು ಮೊಣಕಾಲಿನ ಕೆಳಗೆ ತಟ್ಟುತ್ತಾರೆ: ನಾವು ಬಯಸದೆಯೇ ಕಾಲು ಚಿಮ್ಮುತ್ತದೆ.",
  "t3.ball":"ಚೆಂಡಿನ ಹಿಂದೆ ಮಗು ಬರಬಹುದು. ಮಿದುಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು ಸಮಯ ಬೇಕಾದ್ದರಿಂದ ಶಾಲೆಗಳ ಬಳಿ ಚಾಲಕರು ನಿಧಾನವಾಗಿ ಹೋಗುತ್ತಾರೆ.",
  "t4":"{T} ms ನಲ್ಲಿ ಬೀಳುವ ಅಳತೆಪಟ್ಟಿ {h} cm ಇಳಿಯುತ್ತದೆ, 36 km/h ವೇಗದ ಕಾರು {m} m ಚಲಿಸುತ್ತದೆ.",
  "und.cm":"ಅಳತೆಪಟ್ಟಿ {h} cm ಬಿತ್ತು → ಒಟ್ಟು ≈ {T} ms","und.s":"ಒಟ್ಟು ಸಮಯ {T} ms",
  "q1":"ಫಲಕದ ಮೇಲೆ: ನರ ಮಾರ್ಗ {d} m, ಸಂದೇಶದ ವೇಗ {v} m/s, ವಿಳಂಬ {dl} ms. ನರಗಳಲ್ಲಿನ ಸಮಯ ಮತ್ತು ಒಟ್ಟು ಸಮಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ನರಗಳಲ್ಲಿ ಸಮಯ = {d} ÷ {v} = {tr} ms",
  "s1b":"ಒಟ್ಟು = {tr} + {dl} = {T} ms",
  "a1":"ನರಗಳಲ್ಲಿ {tr} ms; ಒಟ್ಟು {T} ms",
  "q2":"ಒಂದು ನರ ಸಂದೇಶ {v} m/s ವೇಗದಲ್ಲಿ {d} m ಸಾಗುತ್ತದೆ. ಎಷ್ಟು ಮಿಲಿಸೆಕೆಂಡ್ ಬೇಕು?",
  "s2a":"ಸಮಯ = ದೂರ ÷ ವೇಗ",
  "a2":"{t} ms",
  "q3":"ಅಳತೆಪಟ್ಟಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಹಿಡಿಯುವ ಮೊದಲು ಅಳತೆಪಟ್ಟಿ {h} cm ಬೀಳುತ್ತದೆ. ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ ಎಷ್ಟು? (h = ½·g·t², g = 9.8 m/s²)",
  "s3a":"t = √(2h ÷ g)",
  "a3":"ಸುಮಾರು {t} ms",
  "q4":"ಒಬ್ಬ ಚಾಲಕನ ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ {t} s. ಕಾರು {v} m/s ({k} km/h) ವೇಗದಲ್ಲಿದೆ. ಕಾಲು ಬ್ರೇಕ್ ತಲುಪುವ ಮೊದಲು ಕಾರು ಎಷ್ಟು ದೂರ ಹೋಗುತ್ತದೆ?",
  "s4a":"ದೂರ = ವೇಗ × ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ",
  "a4":"{m} m"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words,
// nrv = route-boost words; msw / cmw / secw = words after a number meaning milliseconds / centimetres / seconds
kw:{
  en:{apw:["action potential","resting potential","depolari","repolari","membrane potential"],brw:["forebrain","midbrain","hindbrain","cerebrum","cerebellum","medulla","parts of the brain","brain parts","human brain","cns and pns"],
    law:["action potential","resting potential","forebrain","hindbrain","cerebellum","nerve impulse","reflex","nerve","neuron","neurone","nervous system","reaction time","spinal cord","synapse","sensory","motor neuron","reaction test","reaction speed"],
    ex:{pan:["hot pan","frying pan","hot plate","tawa"],ruler:["ruler","ruler drop","ruler-drop","drop test","catch"],knee:["knee","tendon","hammer","doctor"],ball:["ball rolls","onto the road","driver","thinking distance","reaction distance"]},
    param:{d:["path"],v:["signal"],dl:["delay"]},
    nrv:["reflex","nerve","neuron","reaction time","reaction test","spinal cord","synapse"],
    msw:["millisecond"],cmw:["centimet"],secw:["second"]},
  es:{apw:["potencial de acción","potencial de reposo","despolariz","repolariz"],brw:["encéfalo","cerebelo","bulbo raquídeo","partes del cerebro","mesencéfalo"],
    law:["potencial de acción","encéfalo","cerebelo","reflejo","nervio","neurona","sistema nervioso","tiempo de reacción","médula espinal","sinapsis","impulso nervioso"],
    ex:{pan:["sartén"],ruler:["regla","atrapar"],knee:["rodilla","martillo","tendón","médico"],ball:["balón","pelota","conductor","a la calle"]},
    param:{d:["camino"],v:["impulso"],dl:["retraso"]},
    nrv:["reflejo","nervio","neurona","tiempo de reacción","médula espinal","sinapsis"],
    msw:["milisegundo"],cmw:["centímetro"],secw:["segundo"]},
  hi:{apw:["क्रिया विभव","विश्राम विभव","विध्रुवण"],brw:["अग्रमस्तिष्क","मध्यमस्तिष्क","पश्चमस्तिष्क","अनुमस्तिष्क","मस्तिष्क के भाग","प्रमस्तिष्क"],
    law:["क्रिया विभव","अग्रमस्तिष्क","पश्चमस्तिष्क","अनुमस्तिष्क","प्रतिवर्ती","तंत्रिका","न्यूरॉन","तंत्रिका तंत्र","प्रतिक्रिया समय","मेरुरज्जु","सिनैप्स","तंत्रिका आवेग"],
    ex:{pan:["तवा","कड़ाही"],ruler:["पैमाना","स्केल","पकड़"],knee:["घुटन","हथौड़","डॉक्टर"],ball:["गेंद","सड़क","चालक","ड्राइवर"]},
    param:{d:["पथ"],v:["आवेग की चाल"],dl:["देरी"]},
    nrv:["प्रतिवर्ती","तंत्रिका","न्यूरॉन","प्रतिक्रिया समय","मेरुरज्जु"],
    msw:["मिलीसेकंड"],cmw:["सेमी","सेंटीमीटर"],secw:["सेकंड"]},
  te:{apw:["క్రియా శక్మం","విరామ శక్మం","విధ్రువణ"],brw:["ముందు మెదడు","మధ్య మెదడు","వెనుక మెదడు","అనుమస్తిష్క","మెదడు భాగాలు"],
    law:["క్రియా శక్మం","ముందు మెదడు","వెనుక మెదడు","అనుమస్తిష్క","ప్రతీకార చర్య","నాడీకణ","నాడీ వ్యవస్థ","ప్రతిస్పందన","వెన్నుపాము","సైనాప్స్","నాడీ సంకేత","న్యూరాన్"],
    ex:{pan:["పెనం","బాణలి"],ruler:["స్కేలు","రూలర్"],knee:["మోకాలి","మోకాలు","సుత్తి","వైద్యు"],ball:["బంతి","రోడ్డు","డ్రైవర్"]},
    param:{d:["మార్గం"],v:["సంకేత వేగం"],dl:["ఆలస్యం"]},
    nrv:["ప్రతీకార","నాడీకణ","నాడీ వ్యవస్థ","ప్రతిస్పందన","వెన్నుపాము","న్యూరాన్"],
    msw:["మిల్లీసెకన్"],cmw:["సెం.మీ","సెంటీమీటర్"],secw:["సెకన్"]},
  ta:{apw:["செயல் மின்னழுத்த","ஓய்வு மின்னழுத்த","முனைவு நீக்க"],brw:["முன்மூளை","நடுமூளை","பின்மூளை","சிறுமூளை","மூளையின் பகுதி"],
    law:["செயல் மின்னழுத்த","முன்மூளை","பின்மூளை","சிறுமூளை","அனிச்சை","நரம்பு","நியூரான்","நரம்பு மண்டலம்","எதிர்வினை நேரம்","தண்டுவட","நரம்புத் தூண்டல்"],
    ex:{pan:["வாணலி","தோசைக்கல்"],ruler:["அளவுகோல்"],knee:["முழங்கால்","சுத்தி","மருத்துவர்"],ball:["பந்து","சாலை","ஓட்டுநர்"]},
    param:{d:["பாதை"],v:["தூண்டலின் வேகம்"],dl:["தாமதம்"]},
    nrv:["அனிச்சை","நரம்பு","நியூரான்","எதிர்வினை நேரம்","தண்டுவட"],
    msw:["மில்லிவினாடி"],cmw:["செ.மீ","சென்டிமீட்டர்"],secw:["வினாடி"]},
  kn:{apw:["ಕ್ರಿಯಾ ವಿಭವ","ವಿಶ್ರಾಂತ ವಿಭವ","ಧ್ರುವ ನಿವಾರಣೆ"],brw:["ಮುಮ್ಮಿದುಳು","ಮಧ್ಯಮಿದುಳು","ಹಿಮ್ಮಿದುಳು","ಅನುಮಸ್ತಿಷ್ಕ","ಮಿದುಳಿನ ಭಾಗ"],
    law:["ಕ್ರಿಯಾ ವಿಭವ","ಮುಮ್ಮಿದುಳು","ಹಿಮ್ಮಿದುಳು","ಅನುಮಸ್ತಿಷ್ಕ","ಪ್ರತಿವರ್ತನ","ನರಕೋಶ","ನರಮಂಡಲ","ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ","ಮಿದುಳು ಬಳ್ಳಿ","ನರ ಸಂದೇಶ","ನ್ಯೂರಾನ್"],
    ex:{pan:["ಬಾಣಲೆ","ಕಾವಲಿ"],ruler:["ಅಳತೆಪಟ್ಟಿ","ಸ್ಕೇಲ್"],knee:["ಮೊಣಕಾಲು","ಮೊಣಕಾಲಿನ","ಸುತ್ತಿಗೆ","ವೈದ್ಯ"],ball:["ಚೆಂಡು","ರಸ್ತೆ","ಚಾಲಕ"]},
    param:{d:["ಮಾರ್ಗ"],v:["ಸಂದೇಶದ ವೇಗ"],dl:["ವಿಳಂಬ"]},
    nrv:["ಪ್ರತಿವರ್ತನ","ನರಕೋಶ","ನರಮಂಡಲ","ಪ್ರತಿಕ್ರಿಯಾ ಸಮಯ","ಮಿದುಳು ಬಳ್ಳಿ"],
    msw:["ಮಿಲಿಸೆಕೆಂಡ್"],cmw:["ಸೆಂ.ಮೀ","ಸೆಂಟಿಮೀಟರ್"],secw:["ಸೆಕೆಂಡ್"]}
}
});
})(window.TB);
