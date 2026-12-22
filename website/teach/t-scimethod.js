// How Science Works: Fair Tests & Variables — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint,exT}=TB;
const ID='scimethod', tx=TB.tr(ID);
const FAIR=['✅ =','❌ ≠'];                       // fair test (one change) / unfair test (two changes)
const ERR=[0.04,-0.03,0.02,-0.05,0.03];          // small, repeatable trial-to-trial scatter
// each investigation: level 1–10 → value of the changed variable, and the measured result
const M={plant:{x:l=>l,f:x=>3+1.5*x},ball:{x:l=>20*l,f:x=>0.55*x},sugar:{x:l=>10+8*l,f:x=>4800/(x+20)},towel:{x:l=>l,f:x=>7*x}};
const r1=v=>Math.round(v*10)/10;
function res(p,ex,lv){ const m=M[ex.id]||M.plant, L=lv==null?p.lv:lv, x=m.x(L), bias=p.fair===FAIR[1]?1+0.05*L:1, n=clamp(Math.round(p.tr),1,5);
  const reads=[]; for(let i=0;i<n;i++) reads.push(r1(m.f(x)*bias*(1+ERR[i])));
  const sum=r1(reads.reduce((a,b)=>a+b,0)); return {x,reads,sum,n,mean:sum/n}; }
function wrap(c,s,x,y,w,lh,max){ const words=String(s).split(' '); let line='', n=0;
  for(const wd of words){ const tst=line?line+' '+wd:wd; if(c.measureText(tst).width>w&&line&&n<max-1){ c.fillText(line,x,y+n*lh,w); n++; line=wd; } else line=tst; }
  c.fillText(line,x,y+n*lh,w); }
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
TB.topic({
id:ID, subj:'bio', ord:1, short:'❓→💡→⚖️→📊→✅',
hint:[],
route:[{kw:'sm',s:10}],
formula:'mean = (r₁ + r₂ + … + rₙ) ÷ n',
params:{ lv:{l:'p.lv',u:'',min:1,max:10,step:1}, tr:{l:'p.tr',u:'',min:1,max:5,step:1}, fair:{l:'p.fair',choice:FAIR} },
examples:[
  {id:'plant',set:{lv:6,tr:3,fair:FAIR[0]}},
  {id:'ball',set:{lv:5,tr:3,fair:FAIR[0]}},
  {id:'sugar',set:{lv:5,tr:3,fair:FAIR[0]}},
  {id:'towel',set:{lv:3,tr:3,fair:FAIR[0]}}
],
calc(p){ return {n:clamp(Math.round(p.tr),1,5)}; },
vals(p,r,ex){ const R=res(p,ex), u=exT(this,ex,'u'), du=exT(this,ex,'du');
  return [[exT(this,ex,'iv'),fmt(R.x)+' '+u],[tx('v.m'),fmt(R.mean)+' '+du],[tx('v.n'),fmt(R.n)],[tx('v.test'),tx(p.fair===FAIR[1]?'v.unfair':'v.fair')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), R=res(p,ex), unfair=p.fair===FAIR[1], du=exT(this,ex,'du'), iv=exT(this,ex,'iv'), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['plant','ball','sugar','towel'].includes(ex.id)?ex.id:'plant', x=fmt(R.x);
  out.push(S('i.'+id+((id==='plant'||id==='towel')?(R.x===1?'1':'N'):''),{x}));
  out.push(S('fair',{iv}));
  out.push(unfair?S('unfair',{other:exT(this,ex,'other')}):S('isfair',{keep:exT(this,ex,'keep'),iv}));
  if(R.n===1) out.push(S('once',{r:fmt(R.reads[0]),du}));
  else out.push(S('mean',{n:R.n,reads:R.reads.map(v=>fmt(v)).join(', '),sum:fmt(R.sum,1),mean:fmt(R.mean),du}));
  out.push(unfair?S('tryFix',{bad:tx('c.bad'),ok:tx('c.ok')}):S('try'));
  return out; },
talk(p,r,ex){ const R=res(p,ex), u=exT(this,ex,'u'), du=exT(this,ex,'du'), iv=exT(this,ex,'iv');
  return [tx('t1',{iv,x:fmt(R.x)+' '+u,dv:exT(this,ex,'dv'),n:fmt(R.n),m:fmt(R.mean)+' '+du}),
    p.fair===FAIR[1]?tx('t2u',{other:exT(this,ex,'other')}):tx('t2f',{iv,keep:exT(this,ex,'keep')}),
    tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5',{n:fmt(R.n)}),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, R=res(p,ex), fin=t>=999, unfair=p.fair===FAIR[1], u=exT(this,ex,'u'), du=exT(this,ex,'du');
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- the investigation cycle (top left): the steps light up one by one
  const st=fin?5:Math.floor(t/1.2)%6, cx=165, cy=158, rad=108, K=['c.q','c.h','c.f','c.d','c.c'];
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.setLineDash([6,6]); c.beginPath(); c.arc(cx,cy,rad,0,7); c.stroke(); c.setLineDash([]);
  const a0=fin?-Math.PI/2:-Math.PI/2+t*1.05; c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx+rad*Math.cos(a0),cy+rad*Math.sin(a0),6,0,7); c.fill();
  for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5, lit=st===5||i<=st; label(c,tx(K[i]),cx+rad*Math.cos(a),cy+rad*Math.sin(a),lit?(i===2&&unfair?THEME.force:THEME.gold):THEME.muted,14); }
  c.font='800 30px '+CF; c.textAlign='center'; c.fillText('🔬',cx,cy+10);
  // ---- the set-up (middle panel)
  c.fillStyle=THEME.panel; rr(c,332,14,296,290,14); c.fill();
  const grow=fin?1:clamp((t%6)/3,0,1);
  c.save(); rr(c,332,14,296,290,14); c.clip();
  if(id==='plant'){ const lamp=0.25+0.075*p.lv; c.fillStyle='#ffd54f'; c.globalAlpha=lamp; c.beginPath(); c.moveTo(440,52); c.lineTo(520,52); c.lineTo(580,230); c.lineTo(380,230); c.fill(); c.globalAlpha=1;
    c.fillStyle='#455a64'; rr(c,438,34,84,20,6); c.fill(); c.fillStyle='#fff59d'; c.fillRect(452,52,56,6);
    const h=clamp(R.mean*8,14,160)*grow; c.strokeStyle='#2e7d32'; c.lineWidth=5; c.beginPath(); c.moveTo(480,250); c.lineTo(480,250-h); c.stroke();
    c.fillStyle='#43a047'; for(let k=1;k<=4;k++){ const y=250-h*k/4.4; c.beginPath(); c.ellipse(480+(k%2?16:-16),y,15,6,k%2?-0.4:0.4,0,7); c.fill(); }
    if(unfair){ c.font='26px '+CF; c.textAlign='center'; c.fillText('🚿',560,120); }
    c.fillStyle='#8d4f2a'; c.beginPath(); c.moveTo(446,250); c.lineTo(514,250); c.lineTo(504,292); c.lineTo(456,292); c.closePath(); c.fill(); }
  else if(id==='ball'){ const s=1.12, fl=286; c.fillStyle=unfair?'#a1887f':'#2e7d32'; c.fillRect(332,fl,296,18);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(370,fl); c.lineTo(370,fl-226); c.stroke(); c.font='700 11px '+CF; c.fillStyle=THEME.muted; c.textAlign='right';
    for(let k=0;k<=200;k+=50){ c.fillText(String(k),364,fl-k*s+4); c.beginPath(); c.moveTo(366,fl-k*s); c.lineTo(374,fl-k*s); c.stroke(); }
    const yd=fl-R.x*s, yb=fl-R.mean*s, ph=fin?1:(t%2.4)/2.4; let y;
    if(ph<0.5){ const k=ph/0.5; y=yd+(fl-12-yd)*k*k; } else { const k=(ph-0.5)/0.5; y=fl-12-(fl-12-yb)*(1-(1-k)*(1-k)); }
    c.setLineDash([5,5]); c.strokeStyle=THEME.vel; c.beginPath(); c.moveTo(380,yd); c.lineTo(600,yd); c.stroke(); c.strokeStyle=THEME.gold; c.beginPath(); c.moveTo(380,yb); c.lineTo(600,yb); c.stroke(); c.setLineDash([]);
    c.fillStyle='#ef6c00'; c.beginPath(); c.arc(480,Math.min(y,fl-12),12,0,7); c.fill(); c.strokeStyle='#5d2a00'; c.lineWidth=1.5; c.beginPath(); c.moveTo(468,Math.min(y,fl-12)); c.lineTo(492,Math.min(y,fl-12)); c.stroke(); }
  else if(id==='sugar'){ const hot=(R.x-18)/72; c.fillStyle=`rgb(${Math.round(120+130*hot)},${Math.round(180-60*hot)},${Math.round(240-150*hot)})`; c.globalAlpha=0.55; c.fillRect(424,140,112,140); c.globalAlpha=1;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(420,110); c.lineTo(424,284); c.lineTo(536,284); c.lineTo(540,110); c.stroke();
    const left=fin?0:clamp(1-((t%8)*15)/R.mean,0,1); c.fillStyle='#ffffff'; for(let k=0;k<Math.round(22*left);k++){ c.fillRect(434+(k*37)%90,270-(k%3)*6,5,5); }
    c.strokeStyle='#9e9e9e'; c.lineWidth=4; const sw=fin?0:Math.sin(t*4)*14; c.beginPath(); c.moveTo(480+sw,96); c.lineTo(470+sw*0.6,250); c.stroke();
    c.fillStyle='#eeeeee'; rr(c,568,70,16,200,8); c.fill(); c.fillStyle='#e53935'; const th=clamp(R.x/100,0,1)*180; c.fillRect(572,262-th,8,th); c.beginPath(); c.arc(576,266,11,0,7); c.fill();
    if(unfair){ c.font='24px '+CF; c.textAlign='center'; c.fillText('🌀',380,150); } }
  else { c.fillStyle='#b0bec5'; rr(c,360,240,160,34,6); c.fill(); c.fillStyle='rgba(41,182,246,0.6)'; c.fillRect(366,250,148,18);
    const nl=Math.round(p.lv); for(let k=0;k<nl;k++){ c.fillStyle=k%2?'#fafafa':'#eceff1'; c.fillRect(380,234-k*8,120,7); c.fillStyle='rgba(41,182,246,0.5)'; c.fillRect(380,234-k*8,120*grow,7); }
    if(unfair){ c.fillStyle='#ffcc80'; c.fillRect(380,226-nl*8,120,6); }
    c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.strokeRect(560,80,40,200); const lv=clamp(R.mean/80,0,1)*196*grow; c.fillStyle='rgba(41,182,246,0.75)'; c.fillRect(562,278-lv,36,lv);
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; for(let k=0;k<=80;k+=20){ c.fillText(String(k),554,282-k/80*196); } }
  c.restore();
  label(c,exT(this,ex,'iv')+': '+fmt(R.x)+' '+u,480,30,THEME.vel,13);
  label(c,exT(this,ex,'dv')+': '+fmt(R.mean)+' '+du,480,288,THEME.gold,13);
  // ---- data: the mean result at every level of the changed variable
  c.fillStyle=THEME.panel; rr(c,640,14,310,290,14); c.fill();
  const x0=684, x1=930, y0=250, y1=52; let ymax=0; const pts=[];
  for(let L=1;L<=10;L++){ const q=res(p,ex,L); pts.push([L,q.mean,q.x]); ymax=Math.max(ymax,q.mean); } ymax*=1.12;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y1); c.lineTo(x0,y0); c.lineTo(x1,y0); c.stroke();
  c.font='700 11px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; [0,0.5,1].forEach(f=>c.fillText(fmt(ymax*f,0),x0-5,y0-(y0-y1)*f+4));
  c.textAlign='center'; [1,5,10].forEach(L=>c.fillText(fmt(pts[L-1][2]),x0+(x1-x0)*(L-1)/9,y0+16));
  const show=fin?10:clamp(Math.floor(t*2.5)%14,1,10);
  c.strokeStyle=THEME.path; c.lineWidth=2; c.beginPath(); pts.slice(0,show).forEach(([L,m],i)=>{ const X=x0+(x1-x0)*(L-1)/9, Y=y0-(y0-y1)*m/ymax; i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.stroke();
  pts.forEach(([L,m])=>{ if(L>show&&L!==p.lv) return; const X=x0+(x1-x0)*(L-1)/9, Y=y0-(y0-y1)*m/ymax, me=L===Math.round(p.lv);
    c.fillStyle=me?THEME.gold:THEME.vel; c.beginPath(); c.arc(X,Y,me?8:5,0,7); c.fill(); });
  c.font='700 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='center'; c.fillText(exT(this,ex,'iv')+' ('+u+')',(x0+x1)/2,y0+36,280);
  c.textAlign='left'; c.fillText(exT(this,ex,'dv')+' ('+du+')',x0-30,34,270);
  // ---- variable cards
  const card=(x,w,col,title)=>{ c.fillStyle=THEME.panel; rr(c,x,318,w,212,12); c.fill(); c.strokeStyle=col; c.lineWidth=2.5; rr(c,x,318,w,212,12); c.stroke();
    c.fillStyle=col; c.font='800 16px '+CF; c.textAlign='left'; c.fillText(title,x+14,344,w-28); };
  card(10,300,THEME.vel,tx('c.chg')); c.fillStyle=THEME.ink; c.font='700 15px '+CF; wrap(c,exT(this,ex,'iv'),24,374,272,20,2);
  c.font='800 26px '+CF; c.fillStyle=THEME.vel; c.fillText(fmt(R.x)+' '+u,24,438,272);
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.fillText(tx('c.lv',{n:fmt(p.lv)}),24,470,272);
  card(320,320,THEME.gold,tx('c.meas')); c.fillStyle=THEME.ink; c.font='700 15px '+CF; wrap(c,exT(this,ex,'dv'),334,374,292,20,2);
  c.font='700 14px '+CF; const nShow=fin?R.n:clamp(Math.floor(t*1.5)%(R.n+3)+1,1,R.n);
  c.fillText(R.reads.slice(0,nShow).map(v=>fmt(v)).join(', ')+' '+du,334,428,292);
  c.font='800 20px '+CF; c.fillStyle=THEME.gold; c.fillText(tx('c.mean',{m:fmt(R.mean)+' '+du}),334,468,292);
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.fillText(tx('c.trials',{n:fmt(R.n)}),334,500,292);
  card(650,300,unfair?THEME.force:THEME.good,tx(unfair?'c.also':'c.keep')); c.fillStyle=THEME.ink; c.font='700 15px '+CF;
  wrap(c,exT(this,ex,unfair?'other':'keep'),664,374,272,21,4);
  c.font='800 15px '+CF; c.fillStyle=unfair?THEME.force:THEME.good; c.fillText(tx(unfair?'c.bad':'c.ok'),664,500,272);
},
problems(p,r,ex){ const R=res(p,ex), u=exT(this,ex,'u'), du=exT(this,ex,'du');
  const cur={from:true,q:tx('q1',{n:fmt(R.n),dv:exT(this,ex,'dv'),iv:exT(this,ex,'iv'),x:fmt(R.x)+' '+u,list:R.reads.map(v=>fmt(v)).join(', ')+' '+du}),
    steps:[tx('s1a',{sum:R.reads.map(v=>fmt(v)).join(' + ')+' = '+fmt(R.sum)+' '+du}),tx('s1b',{sum:fmt(R.sum),n:fmt(R.n),m:fmt(R.mean)+' '+du})],ans:tx('a1',{m:fmt(R.mean)+' '+du})};
  const k=pick([1,2,3]);
  const q2={q:tx('q2',{inv:tx('inv.'+k)}),steps:[tx('s2a',{a:tx('ch.'+k)}),tx('s2b',{b:tx('me.'+k)})],ans:tx('a2',{c:tx('ke.'+k)})};
  const b=pick([60,64,70,72,75,80,90]), h=b*60, d=h*24, e=Math.round(Math.log10(d));
  const q3={q:tx('q3',{b}),steps:[tx('s3a',{b,h:fmt(h)}),tx('s3b',{h:fmt(h),d:fmt(d)})],ans:tx('a3',{d:fmt(d),e:'10'+String(e).split('').map(ch=>SUP[ch]).join('')})};
  const h1=rint(2,5), h2=h1+rint(2,6), w1=pick([100,150,200]), same=pick([true,false]), w2=same?w1:w1+pick([50,100]);
  const q4={q:tx('q4',{h1,h2,w1,w2}),steps:[tx('s4a',{h1,h2}),tx(same?'s4s':'s4d',{w1,w2})],ans:tx(same?'a4y':'a4n')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=x.raw.toLowerCase(), id=(x.ex&&x.ex.id)||'plant', law=x.law;
  const aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,16);
  if(x.has(q,x.KW.unfair)) setP('fair',FAIR[1],tx('v.unfair')); else if(x.has(q,x.KW.fairw)) setP('fair',FAIR[0],tx('v.fair'));
  let done=false;
  nums.forEach(n=>{ if(n.kind==='used') return; const a=aft(n);
    if(x.has(' '+a.split(/[,;:.]/)[0].slice(0,10),x.KW.trial)){ setP('tr',n.v,tx('p.tr')+' = '+fmt(n.v)); n.kind='used'; return; }
    if(done) return; let v=n.v, lv;
    if(id==='ball'){ if(/^m(?![m])/.test(a)||v<=3) v*=100; lv=v/20; } else if(id==='sugar') lv=(v-10)/8; else lv=v;
    lv=clamp(Math.round(lv),1,10); const m=M[id]||M.plant;
    setP('lv',lv,TB.T(ID+'.'+id+'.iv')+' = '+fmt(m.x(lv))+' '+TB.T(ID+'.'+id+'.u')); n.kind='used'; done=true; }); },
tests:[
  ["en","fair test: does light help plants grow? 6 hours of light, 3 trials","plant",{"lv":6,"tr":3,"fair":"✅ ="}],
  ["en","fair test with a bouncing ball: drop height 100 cm, measure the bounce height, 5 trials","ball",{"lv":5,"tr":5,"fair":"✅ ="}],
  ["en","scientific method: does hot water dissolve sugar faster? water at 50 degrees","sugar",{"lv":5,"tr":3,"fair":"✅ ="}],
  ["en","variables investigation: paper towel layers, 4 layers, water soaked up","towel",{"lv":4,"tr":3,"fair":"✅ ="}],
  ["en","unfair test: the plants with more light also got more water","plant",{"lv":6,"tr":3,"fair":"❌ ≠"}],
  ["es","prueba justa: ¿la luz ayuda a crecer a las plantas? 8 horas de luz, 2 ensayos","plant",{"lv":8,"tr":2,"fair":"✅ ="}],
  ["es","método científico: altura de rebote de una pelota soltada desde 60 cm","ball",{"lv":3,"tr":3,"fair":"✅ ="}],
  ["hi","निष्पक्ष परीक्षण: क्या प्रकाश से पौधे बढ़ते हैं? 4 घंटे प्रकाश, 3 बार","plant",{"lv":4,"tr":3,"fair":"✅ ="}],
  ["hi","वैज्ञानिक विधि: गर्म पानी में चीनी जल्दी घुलती है? 74 डिग्री","sugar",{"lv":8,"tr":3,"fair":"✅ ="}],
  ["te","న్యాయమైన పరీక్ష: కాగితపు తువ్వాలు పొరలు 5, పీల్చిన నీరు","towel",{"lv":5,"tr":3,"fair":"✅ ="}],
  ["te","శాస్త్రీయ పద్ధతి: మొక్కల పెరుగుదలకు వెలుతురు, 7 గంటలు, 4 సార్లు","plant",{"lv":7,"tr":4,"fair":"✅ ="}],
  ["ta","நியாயமான சோதனை: பந்து 140 cm உயரத்திலிருந்து விழும் போது துள்ளும் உயரம்","ball",{"lv":7,"tr":3,"fair":"✅ ="}],
  ["ta","அறிவியல் முறை: சூடான நீரில் சர்க்கரை கரைதல், 26 டிகிரி","sugar",{"lv":2,"tr":3,"fair":"✅ ="}],
  ["kn","ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ: ಕಾಗದದ ಟವೆಲ್ ಪದರಗಳು 6, ಹೀರಿದ ನೀರು","towel",{"lv":6,"tr":3,"fair":"✅ ="}],
  ["kn","ಅನ್ಯಾಯದ ಪರೀಕ್ಷೆ: ಹೆಚ್ಚು ಬೆಳಕು ಪಡೆದ ಸಸ್ಯಗಳಿಗೆ ಹೆಚ್ಚು ನೀರು ಕೂಡ","plant",{"lv":6,"tr":3,"fair":"❌ ≠"}]
],
i18n:{
 en:{
  "sw.i.plant1":"We give a plant {x} hour of light every day, then measure how tall it is after 3 weeks, in cm (centimetres).","sw.i.plantN":"We give a plant {x} hours of light every day, then measure how tall it is after 3 weeks, in cm (centimetres).","sw.i.ball":"We drop a ball from {x} cm (centimetres) high and measure how high it bounces back.","sw.i.sugar":"We put a spoon of sugar in water at {x} °C (degrees: how hot it is) and time how many seconds (s) it takes to disappear.","sw.i.towel1":"We put {x} layer of paper towel on a spill and measure how much water they soak up, in mL (millilitres).","sw.i.towelN":"We put {x} layers of paper towel on a spill and measure how much water they soak up, in mL (millilitres).","sw.fair":"A <b>fair test</b> changes only <b>one</b> thing (here, the {iv}), measures one thing, and keeps everything else the same.","sw.unfair":"This test is <b>not fair</b>: {other}. Two things changed, so we cannot tell which one caused the result.","sw.isfair":"This test is fair: we keep {keep}. So if the result changes, the {iv} caused it.","sw.once":"We tried it only <b>once</b> and got {r} {du}. One try can be a fluke (a lucky or unlucky accident), so it is safer to repeat it.","sw.mean":"We tried it {n} times: {reads}. Add them: {sum}. Divide by the {n} tries: {sum} ÷ {n} = <b>{mean} {du}</b>. This is the <b>mean</b> (average).","sw.tryFix":"Try it: set the test back to ✅ and the red \"{bad}\" card turns into a green \"{ok}\".","sw.try":"Try it: move the level slider and watch the big gold dot on the graph move along the line.",
  "name":"How Science Works: Fair Tests & Variables",
  "fsub":"change one thing, measure one thing, keep everything else the same",
  "idea":"Science starts with a question. We make a prediction (hypothesis), test it fairly by changing only one variable, collect data from repeated trials, and draw a conclusion from the evidence.",
  "p.lv":"level of the changed variable","p.tr":"trials (repeats)","p.fair":"test",
  "ex.plant":"🌱 School garden: light and plant growth","ex.ball":"🏀 Sports field: drop height and bounce","ex.sugar":"🍵 Kitchen: warm water and dissolving sugar","ex.towel":"🧻 Home: towel layers and a spill",
  "plant.iv":"hours of light per day","plant.dv":"plant height after 3 weeks","plant.u":"h","plant.du":"cm","plant.keep":"same seeds, same soil, same pot, same water","plant.other":"the plants with more light also got more water",
  "ball.iv":"drop height","ball.dv":"bounce height","ball.u":"cm","ball.du":"cm","ball.keep":"same ball, same floor, same air pressure in the ball","ball.other":"the higher drops were done on a softer floor",
  "sugar.iv":"water temperature","sugar.dv":"time for sugar to dissolve","sugar.u":"°C","sugar.du":"s","sugar.keep":"same amount of water, same spoon of sugar, same stirring","sugar.other":"the warmer glasses were also stirred faster",
  "towel.iv":"layers of paper towel","towel.dv":"water soaked up","towel.u":"layers","towel.du":"mL","towel.keep":"same towel brand, same spill, same soaking time","towel.other":"a different towel brand was used for the thick stacks",
  "v.m":"mean result","v.n":"trials","v.test":"test","v.fair":"fair: one change","v.unfair":"unfair: two changes",
  "t1":"We change {iv} to {x} and measure the {dv}: the mean of {n} trials is {m}.",
  "t2f":"Fair test: only the {iv} changes; we keep {keep}. So a change in the result is caused by the {iv}.",
  "t2u":"Unfair test: {other}. Two things changed, so we cannot tell which one caused the result. Change only one thing!",
  "t3.plant":"Ask: write your prediction as 'If plants get more light, then they will grow taller'. Does the data agree?",
  "t3.ball":"Ask: predict the bounce from 200 cm before you test it. Was your prediction right?",
  "t3.sugar":"Ask: which variable did we change, which did we measure, and what did we keep the same?",
  "t3.towel":"Ask: why do we repeat each test instead of doing it only once?",
  "t4.plant":"J. C. Bose built the crescograph to measure very small amounts of plant growth: careful measuring made his discoveries possible.",
  "t4.ball":"Sports bodies test balls this way: a tennis ball dropped from 254 cm must bounce back between 135 and 147 cm.",
  "t4.sugar":"Warm water dissolves sugar faster because its particles move faster: the same idea is used when making tea or sweets.",
  "t4.towel":"Factories test products the same way: same spill, same time, only one change. This is quality testing.",
  "t5":"One reading can be a fluke. Repeat the trial ({n} now) and take the mean: more trials give a result you can trust.",
  "t6":"Ideas change with new evidence: the atom model changed from Dalton to Thomson to Rutherford to Bohr, and germ theory replaced the old idea that 'bad air' causes disease.",
  "t7":"A law says what always happens (Newton's laws of motion); a theory explains why and is backed by many tests (cell theory, germ theory); a principle is a rule we use (Archimedes' principle). A model, like a globe, helps us predict.",
  "t8":"Scientific temper means trusting evidence over belief or rumour: ask 'How do you know?' and test it. India's Constitution asks every citizen to develop it.",
  "c.q":"❓ question","c.h":"💡 prediction","c.f":"⚖️ fair test","c.d":"📊 data","c.c":"✅ conclusion",
  "c.chg":"changed (independent)","c.meas":"measured (dependent)","c.keep":"kept the same (controlled)","c.also":"⚠️ also changed!","c.ok":"✔ fair test","c.bad":"✘ not a fair test",
  "c.lv":"level {n} of 10","c.mean":"mean = {m}","c.trials":"{n} trial(s)",
  "q1":"On the board: {n} trial(s) of the {dv} at {iv} = {x}. Readings: {list}. What is the mean?",
  "s1a":"Add the readings: {sum}","s1b":"Divide by the number of trials: {sum} ÷ {n} = {m}","a1":"mean = {m}",
  "q2":"Investigation: {inv} Name the variable you change, the variable you measure, and one you keep the same.",
  "inv.1":"Does salt make ice melt faster?","ch.1":"amount of salt","me.1":"time for the ice to melt","ke.1":"same size of ice cubes",
  "inv.2":"Do heavier paper planes fly farther?","ch.2":"mass of the paper plane","me.2":"distance flown","ke.2":"same throw, same plane shape",
  "inv.3":"Do seeds need water to sprout?","ch.3":"amount of water","me.3":"number of seeds that sprout","ke.3":"same seeds, same soil, same warmth",
  "s2a":"Changed (independent variable): {a}","s2b":"Measured (dependent variable): {b}","a2":"Kept the same (controlled): {c}",
  "q3":"Estimate: about how many times does a heart beat in one day at {b} beats per minute? Give the order of magnitude.",
  "s3a":"Beats in one hour: {b} × 60 = {h}","s3b":"Beats in one day: {h} × 24 = {d}","a3":"about {d}, order of magnitude {e}",
  "q4":"Riya tests whether light helps plants grow. Pot A: {h1} h of light and {w1} mL of water a day. Pot B: {h2} h of light and {w2} mL of water a day. Is this a fair test?",
  "s4a":"Light: {h1} h and {h2} h, the variable being tested","s4s":"Water: {w1} mL and {w2} mL, the same, so water is controlled","s4d":"Water: {w1} mL and {w2} mL, different, so two things changed",
  "a4y":"Yes, a fair test: only the light changes","a4n":"No, not fair: both light and water change"
 },
 es:{
  "sw.i.plant1":"Damos a una planta {x} hora de luz cada día y medimos su altura a las 3 semanas, en cm (centímetros).","sw.i.plantN":"Damos a una planta {x} horas de luz cada día y medimos su altura a las 3 semanas, en cm (centímetros).","sw.i.ball":"Dejamos caer una pelota desde {x} cm (centímetros) de altura y medimos cuánto rebota.","sw.i.sugar":"Echamos una cucharada de azúcar en agua a {x} °C (grados: lo caliente que está) y cronometramos cuántos segundos (s) tarda en desaparecer.","sw.i.towel1":"Ponemos {x} capa de papel de cocina sobre un derrame y medimos cuánta agua absorbe, en mL (mililitros).","sw.i.towelN":"Ponemos {x} capas de papel de cocina sobre un derrame y medimos cuánta agua absorben, en mL (mililitros).","sw.fair":"Una <b>prueba justa</b> cambia solo <b>una</b> cosa (aquí: {iv}), mide una cosa y mantiene todo lo demás igual.","sw.unfair":"Esta prueba <b>no es justa</b>: {other}. Cambiaron dos cosas, así que no podemos saber cuál causó el resultado.","sw.isfair":"Esta prueba es justa: mantenemos {keep}. Así que si el resultado cambia, lo causó esto: {iv}.","sw.once":"Lo probamos solo <b>una vez</b> y salió {r} {du}. Una sola prueba puede ser una casualidad (un accidente con suerte o sin ella), así que es mejor repetirla.","sw.mean":"Lo probamos {n} veces: {reads}. Súmalos: {sum}. Divide entre las {n} pruebas: {sum} ÷ {n} = <b>{mean} {du}</b>. Esta es la <b>media</b> (el promedio).","sw.tryFix":"Pruébalo: vuelve a poner la prueba en ✅ y la tarjeta roja \"{bad}\" se convierte en una verde \"{ok}\".","sw.try":"Pruébalo: mueve el control del nivel y mira cómo el punto dorado grande de la gráfica se mueve por la línea.",
  "name":"Cómo funciona la ciencia: pruebas justas y variables",
  "fsub":"cambia una cosa, mide una cosa y mantén todo lo demás igual",
  "idea":"La ciencia empieza con una pregunta. Hacemos una predicción (hipótesis), la probamos de forma justa cambiando solo una variable, reunimos datos de ensayos repetidos y sacamos una conclusión a partir de la evidencia.",
  "p.lv":"nivel de la variable que cambia","p.tr":"ensayos (repeticiones)","p.fair":"prueba",
  "ex.plant":"🌱 Huerto escolar: luz y crecimiento de plantas","ex.ball":"🏀 Cancha: altura de caída y rebote","ex.sugar":"🍵 Cocina: agua tibia y azúcar que se disuelve","ex.towel":"🧻 Casa: capas de toalla y un derrame",
  "plant.iv":"horas de luz al día","plant.dv":"altura de la planta a las 3 semanas","plant.u":"h","plant.du":"cm","plant.keep":"mismas semillas, misma tierra, misma maceta, misma agua","plant.other":"las plantas con más luz también recibieron más agua",
  "ball.iv":"altura de caída","ball.dv":"altura del rebote","ball.u":"cm","ball.du":"cm","ball.keep":"misma pelota, mismo suelo, misma presión de aire","ball.other":"las caídas más altas se hicieron sobre un suelo más blando",
  "sugar.iv":"temperatura del agua","sugar.dv":"tiempo en disolverse el azúcar","sugar.u":"°C","sugar.du":"s","sugar.keep":"misma cantidad de agua, misma cucharada de azúcar, mismo removido","sugar.other":"los vasos más calientes también se removieron más rápido",
  "towel.iv":"capas de toalla de papel","towel.dv":"agua absorbida","towel.u":"capas","towel.du":"mL","towel.keep":"misma marca de toalla, mismo derrame, mismo tiempo","towel.other":"para las pilas gruesas se usó otra marca de toalla",
  "v.m":"resultado medio","v.n":"ensayos","v.test":"prueba","v.fair":"justa: un cambio","v.unfair":"injusta: dos cambios",
  "t1":"Cambiamos la {iv} a {x} y medimos la {dv}: la media de {n} ensayos es {m}.",
  "t2f":"Prueba justa: solo cambia la {iv}; mantenemos {keep}. Así, un cambio en el resultado se debe a la {iv}.",
  "t2u":"Prueba injusta: {other}. Cambiaron dos cosas, así que no sabemos cuál causó el resultado. ¡Cambia solo una cosa!",
  "t3.plant":"Pregunta: escribe tu predicción como «Si las plantas reciben más luz, entonces crecerán más». ¿Coinciden los datos?",
  "t3.ball":"Pregunta: predice el rebote desde 200 cm antes de probarlo. ¿Acertaste?",
  "t3.sugar":"Pregunta: ¿qué variable cambiamos, cuál medimos y qué mantuvimos igual?",
  "t3.towel":"Pregunta: ¿por qué repetimos cada prueba en lugar de hacerla una sola vez?",
  "t4.plant":"J. C. Bose construyó el crescógrafo para medir crecimientos muy pequeños de las plantas: medir con cuidado hizo posibles sus descubrimientos.",
  "t4.ball":"Las federaciones prueban las pelotas así: una pelota de tenis soltada desde 254 cm debe rebotar entre 135 y 147 cm.",
  "t4.sugar":"El agua tibia disuelve el azúcar más rápido porque sus partículas se mueven más rápido: la misma idea se usa al preparar té o dulces.",
  "t4.towel":"Las fábricas prueban sus productos igual: mismo derrame, mismo tiempo, un solo cambio. Eso es control de calidad.",
  "t5":"Una lectura puede ser casualidad. Repite el ensayo ({n} ahora) y calcula la media: más ensayos dan un resultado fiable.",
  "t6":"Las ideas cambian con nuevas pruebas: el modelo atómico pasó de Dalton a Thomson, Rutherford y Bohr, y la teoría de los gérmenes reemplazó la vieja idea de que el «mal aire» causa enfermedades.",
  "t7":"Una ley dice lo que siempre ocurre (leyes del movimiento de Newton); una teoría explica por qué y está respaldada por muchas pruebas (teoría celular, teoría de los gérmenes); un principio es una regla que usamos (principio de Arquímedes). Un modelo, como un globo terráqueo, nos ayuda a predecir.",
  "t8":"El pensamiento científico significa confiar en la evidencia más que en creencias o rumores: pregunta «¿Cómo lo sabes?» y compruébalo.",
  "c.q":"❓ pregunta","c.h":"💡 predicción","c.f":"⚖️ prueba justa","c.d":"📊 datos","c.c":"✅ conclusión",
  "c.chg":"cambia (independiente)","c.meas":"se mide (dependiente)","c.keep":"igual (controlada)","c.also":"⚠️ ¡también cambió!","c.ok":"✔ prueba justa","c.bad":"✘ prueba no justa",
  "c.lv":"nivel {n} de 10","c.mean":"media = {m}","c.trials":"{n} ensayo(s)",
  "q1":"En la pizarra: {n} ensayo(s) de la {dv} con {iv} = {x}. Lecturas: {list}. ¿Cuál es la media?",
  "s1a":"Suma las lecturas: {sum}","s1b":"Divide entre el número de ensayos: {sum} ÷ {n} = {m}","a1":"media = {m}",
  "q2":"Investigación: {inv} Nombra la variable que cambias, la que mides y una que mantienes igual.",
  "inv.1":"¿La sal hace que el hielo se derrita más rápido?","ch.1":"cantidad de sal","me.1":"tiempo en derretirse el hielo","ke.1":"cubitos del mismo tamaño",
  "inv.2":"¿Los aviones de papel más pesados vuelan más lejos?","ch.2":"masa del avión de papel","me.2":"distancia recorrida","ke.2":"mismo lanzamiento, misma forma",
  "inv.3":"¿Las semillas necesitan agua para germinar?","ch.3":"cantidad de agua","me.3":"número de semillas que germinan","ke.3":"mismas semillas, misma tierra, mismo calor",
  "s2a":"Cambia (variable independiente): {a}","s2b":"Se mide (variable dependiente): {b}","a2":"Se mantiene igual (controlada): {c}",
  "q3":"Estima: ¿cuántas veces late un corazón en un día a {b} latidos por minuto? Da el orden de magnitud.",
  "s3a":"Latidos en una hora: {b} × 60 = {h}","s3b":"Latidos en un día: {h} × 24 = {d}","a3":"unos {d}, orden de magnitud {e}",
  "q4":"Riya prueba si la luz ayuda a crecer a las plantas. Maceta A: {h1} h de luz y {w1} mL de agua al día. Maceta B: {h2} h de luz y {w2} mL de agua al día. ¿Es una prueba justa?",
  "s4a":"Luz: {h1} h y {h2} h, la variable que se prueba","s4s":"Agua: {w1} mL y {w2} mL, igual, así que el agua está controlada","s4d":"Agua: {w1} mL y {w2} mL, distinta, así que cambiaron dos cosas",
  "a4y":"Sí, es justa: solo cambia la luz","a4n":"No es justa: cambian la luz y el agua"
 },
 hi:{
  "sw.i.plant1":"हम एक पौधे को हर दिन {x} घंटे रोशनी देते हैं, फिर 3 सप्ताह बाद उसकी ऊँचाई cm (सेंटीमीटर) में मापते हैं।","sw.i.plantN":"हम एक पौधे को हर दिन {x} घंटे रोशनी देते हैं, फिर 3 सप्ताह बाद उसकी ऊँचाई cm (सेंटीमीटर) में मापते हैं।","sw.i.ball":"हम एक गेंद {x} cm (सेंटीमीटर) की ऊँचाई से गिराते हैं और मापते हैं कि वह कितनी ऊँची उछलती है।","sw.i.sugar":"हम {x} °C (डिग्री: कितना गरम) के पानी में एक चम्मच चीनी डालते हैं और देखते हैं कि गायब होने में कितने सेकंड (s) लगते हैं।","sw.i.towel1":"हम गिरे पानी पर पेपर टॉवल की {x} परत रखते हैं और मापते हैं कि वह कितना पानी सोखती है, mL (मिलीलीटर) में।","sw.i.towelN":"हम गिरे पानी पर पेपर टॉवल की {x} परतें रखते हैं और मापते हैं कि वे कितना पानी सोखती हैं, mL (मिलीलीटर) में।","sw.fair":"<b>निष्पक्ष परीक्षण</b> सिर्फ़ <b>एक</b> चीज़ बदलता है (यहाँ, {iv}), एक चीज़ मापता है, और बाक़ी सब एक जैसा रखता है।","sw.unfair":"यह परीक्षण <b>निष्पक्ष नहीं</b> है: {other}। दो चीज़ें बदलीं, इसलिए हम नहीं बता सकते कि नतीजा किसकी वजह से आया।","sw.isfair":"यह परीक्षण निष्पक्ष है: हम {keep} रखते हैं। इसलिए अगर नतीजा बदले, तो उसका कारण है: {iv}।","sw.once":"हमने इसे सिर्फ़ <b>एक बार</b> करके देखा और {r} {du} मिला। एक बार का नतीजा संयोग (अच्छी या बुरी किस्मत) हो सकता है, इसलिए दोहराना ज़्यादा सुरक्षित है।","sw.mean":"हमने इसे {n} बार करके देखा: {reads}। इन्हें जोड़िए: {sum}। {n} प्रयासों से भाग दीजिए: {sum} ÷ {n} = <b>{mean} {du}</b>। यह <b>माध्य</b> (औसत) है।","sw.tryFix":"करके देखिए: परीक्षण को फिर से ✅ पर रखिए और लाल \"{bad}\" कार्ड हरे \"{ok}\" में बदल जाता है।","sw.try":"करके देखिए: स्तर वाला स्लाइडर खिसकाइए और ग्राफ़ पर बड़े सुनहरे बिंदु को रेखा पर चलते देखिए।",
  "name":"विज्ञान कैसे काम करता है: निष्पक्ष परीक्षण और चर",
  "fsub":"एक चीज़ बदलो, एक चीज़ मापो, बाकी सब समान रखो",
  "idea":"विज्ञान एक प्रश्न से शुरू होता है। हम एक अनुमान (परिकल्पना) बनाते हैं, केवल एक चर बदलकर उसका निष्पक्ष परीक्षण करते हैं, बार-बार किए प्रयोगों से आँकड़े जुटाते हैं और प्रमाण से निष्कर्ष निकालते हैं।",
  "p.lv":"बदले गए चर का स्तर","p.tr":"प्रयास (दोहराव)","p.fair":"परीक्षण",
  "ex.plant":"🌱 विद्यालय का बगीचा: प्रकाश और पौधे की वृद्धि","ex.ball":"🏀 खेल का मैदान: गिराने की ऊँचाई और उछाल","ex.sugar":"🍵 रसोई: गुनगुना पानी और घुलती चीनी","ex.towel":"🧻 घर: तौलिये की परतें और गिरा पानी",
  "plant.iv":"प्रतिदिन प्रकाश के घंटे","plant.dv":"3 सप्ताह बाद पौधे की ऊँचाई","plant.u":"h","plant.du":"cm","plant.keep":"वही बीज, वही मिट्टी, वही गमला, उतना ही पानी","plant.other":"अधिक प्रकाश वाले पौधों को पानी भी अधिक मिला",
  "ball.iv":"गिराने की ऊँचाई","ball.dv":"उछाल की ऊँचाई","ball.u":"cm","ball.du":"cm","ball.keep":"वही गेंद, वही फ़र्श, गेंद में उतनी ही हवा","ball.other":"ऊँचे से गिराने वाले प्रयोग नरम फ़र्श पर हुए",
  "sugar.iv":"पानी का ताप","sugar.dv":"चीनी घुलने का समय","sugar.u":"°C","sugar.du":"s","sugar.keep":"उतना ही पानी, एक चम्मच चीनी, एक जैसा घोलना","sugar.other":"गर्म गिलासों को तेज़ी से भी चलाया गया",
  "towel.iv":"कागज़ी तौलिये की परतें","towel.dv":"सोखा गया पानी","towel.u":"परतें","towel.du":"mL","towel.keep":"एक ही ब्रांड का तौलिया, उतना ही गिरा पानी, उतना ही समय","towel.other":"मोटी परतों के लिए दूसरे ब्रांड का तौलिया लिया गया",
  "v.m":"औसत परिणाम","v.n":"प्रयास","v.test":"परीक्षण","v.fair":"निष्पक्ष: एक बदलाव","v.unfair":"अनुचित: दो बदलाव",
  "t1":"हम {iv} को {x} करते हैं और {dv} मापते हैं: {n} प्रयासों का औसत {m} है।",
  "t2f":"निष्पक्ष परीक्षण: केवल {iv} बदलता है; हम {keep} रखते हैं। इसलिए परिणाम में बदलाव {iv} के कारण है।",
  "t2u":"अनुचित परीक्षण: {other}। दो चीज़ें बदलीं, इसलिए पता नहीं चलता कि परिणाम किससे आया। केवल एक चीज़ बदलो!",
  "t3.plant":"पूछिए: अपना अनुमान ऐसे लिखो 'यदि पौधों को अधिक प्रकाश मिले, तो वे अधिक बढ़ेंगे'। क्या आँकड़े सहमत हैं?",
  "t3.ball":"पूछिए: परीक्षण से पहले 200 cm से गिरी गेंद का उछाल अनुमान करो। क्या अनुमान सही निकला?",
  "t3.sugar":"पूछिए: हमने कौन-सा चर बदला, कौन-सा मापा और क्या समान रखा?",
  "t3.towel":"पूछिए: हम हर परीक्षण एक बार के बजाय बार-बार क्यों करते हैं?",
  "t4.plant":"जगदीश चंद्र बोस ने पौधों की बहुत छोटी वृद्धि मापने के लिए क्रेस्कोग्राफ बनाया: सावधानी से मापने से उनकी खोजें संभव हुईं।",
  "t4.ball":"खेल संस्थाएँ गेंदों की जाँच ऐसे करती हैं: 254 cm से गिराई गई टेनिस गेंद को 135 से 147 cm तक उछलना चाहिए।",
  "t4.sugar":"गुनगुने पानी में चीनी जल्दी घुलती है क्योंकि उसके कण तेज़ चलते हैं: चाय या मिठाई बनाते समय यही विचार काम आता है।",
  "t4.towel":"कारखाने भी उत्पादों की जाँच ऐसे ही करते हैं: वही गिरा पानी, वही समय, केवल एक बदलाव। यही गुणवत्ता जाँच है।",
  "t5":"एक पाठ्यांक संयोग हो सकता है। प्रयास दोहराओ (अभी {n}) और औसत लो: अधिक प्रयासों से भरोसेमंद परिणाम मिलता है।",
  "t6":"नए प्रमाण से विचार बदलते हैं: परमाणु मॉडल डाल्टन से टॉमसन, रदरफ़ोर्ड और बोर तक बदला, और रोगाणु सिद्धांत ने 'दूषित हवा से रोग' वाले पुराने विचार की जगह ली।",
  "t7":"नियम बताता है कि हमेशा क्या होता है (न्यूटन के गति के नियम); सिद्धांत बताता है कि क्यों, और कई परीक्षणों से पुष्ट होता है (कोशिका सिद्धांत, रोगाणु सिद्धांत); सिद्धांत-नियम (प्रिंसिपल) एक उपयोगी नियम है (आर्किमिडीज़ का सिद्धांत)। ग्लोब जैसा मॉडल हमें अनुमान लगाने में मदद करता है।",
  "t8":"वैज्ञानिक दृष्टिकोण का अर्थ है विश्वास या अफ़वाह के बजाय प्रमाण पर भरोसा: पूछो 'तुम्हें कैसे पता?' और जाँचो। भारत का संविधान हर नागरिक से इसे विकसित करने को कहता है।",
  "c.q":"❓ प्रश्न","c.h":"💡 अनुमान","c.f":"⚖️ निष्पक्ष परीक्षण","c.d":"📊 आँकड़े","c.c":"✅ निष्कर्ष",
  "c.chg":"बदला गया (स्वतंत्र)","c.meas":"मापा गया (आश्रित)","c.keep":"समान रखा (नियंत्रित)","c.also":"⚠️ यह भी बदला!","c.ok":"✔ निष्पक्ष परीक्षण","c.bad":"✘ निष्पक्ष नहीं",
  "c.lv":"स्तर {n} / 10","c.mean":"औसत = {m}","c.trials":"{n} प्रयास",
  "q1":"बोर्ड पर: {iv} = {x} पर {dv} के {n} प्रयास। पाठ्यांक: {list}। औसत क्या है?",
  "s1a":"पाठ्यांक जोड़ो: {sum}","s1b":"प्रयासों की संख्या से भाग दो: {sum} ÷ {n} = {m}","a1":"औसत = {m}",
  "q2":"जाँच: {inv} वह चर बताओ जिसे बदलोगे, जिसे मापोगे, और एक जिसे समान रखोगे।",
  "inv.1":"क्या नमक से बर्फ़ जल्दी पिघलती है?","ch.1":"नमक की मात्रा","me.1":"बर्फ़ पिघलने का समय","ke.1":"बर्फ़ के टुकड़ों का समान आकार",
  "inv.2":"क्या भारी कागज़ी हवाई जहाज़ अधिक दूर उड़ते हैं?","ch.2":"कागज़ी जहाज़ का द्रव्यमान","me.2":"उड़ान की दूरी","ke.2":"एक जैसा फेंकना, एक जैसा आकार",
  "inv.3":"क्या बीजों को अंकुरित होने के लिए पानी चाहिए?","ch.3":"पानी की मात्रा","me.3":"अंकुरित बीजों की संख्या","ke.3":"वही बीज, वही मिट्टी, उतनी ही गर्मी",
  "s2a":"बदला गया (स्वतंत्र चर): {a}","s2b":"मापा गया (आश्रित चर): {b}","a2":"समान रखा (नियंत्रित): {c}",
  "q3":"अनुमान लगाओ: {b} धड़कन प्रति मिनट पर हृदय एक दिन में लगभग कितनी बार धड़कता है? परिमाण की कोटि बताओ।",
  "s3a":"एक घंटे में धड़कनें: {b} × 60 = {h}","s3b":"एक दिन में धड़कनें: {h} × 24 = {d}","a3":"लगभग {d}, परिमाण की कोटि {e}",
  "q4":"रिया जाँचती है कि क्या प्रकाश से पौधे बढ़ते हैं। गमला A: प्रतिदिन {h1} h प्रकाश और {w1} mL पानी। गमला B: प्रतिदिन {h2} h प्रकाश और {w2} mL पानी। क्या यह निष्पक्ष परीक्षण है?",
  "s4a":"प्रकाश: {h1} h और {h2} h, यही जाँचा जा रहा चर है","s4s":"पानी: {w1} mL और {w2} mL, समान, इसलिए पानी नियंत्रित है","s4d":"पानी: {w1} mL और {w2} mL, अलग, इसलिए दो चीज़ें बदलीं",
  "a4y":"हाँ, निष्पक्ष: केवल प्रकाश बदलता है","a4n":"नहीं, निष्पक्ष नहीं: प्रकाश और पानी दोनों बदलते हैं"
 },
 te:{
  "sw.i.plant1":"ఒక మొక్కకు ప్రతి రోజు {x} గంట వెలుతురు ఇస్తాం, తర్వాత 3 వారాలకు దాని ఎత్తును cm (సెంటీమీటర్లు) లో కొలుస్తాం.","sw.i.plantN":"ఒక మొక్కకు ప్రతి రోజు {x} గంటలు వెలుతురు ఇస్తాం, తర్వాత 3 వారాలకు దాని ఎత్తును cm (సెంటీమీటర్లు) లో కొలుస్తాం.","sw.i.ball":"ఒక బంతిని {x} cm (సెంటీమీటర్లు) ఎత్తు నుంచి వదిలి అది ఎంత ఎత్తుకు తిరిగి ఎగురుతుందో కొలుస్తాం.","sw.i.sugar":"{x} °C (డిగ్రీలు: ఎంత వేడి) నీటిలో ఒక చెంచా చక్కెర వేసి అది కనిపించకుండా పోవడానికి ఎన్ని సెకన్లు (s) పడుతుందో లెక్కిస్తాం.","sw.i.towel1":"ఒలికిన నీటిపై {x} పొర పేపర్ టవల్ వేసి అది ఎంత నీటిని పీల్చుకుంటుందో mL (మిల్లీలీటర్లు) లో కొలుస్తాం.","sw.i.towelN":"ఒలికిన నీటిపై {x} పొరల పేపర్ టవల్ వేసి అవి ఎంత నీటిని పీల్చుకుంటాయో mL (మిల్లీలీటర్లు) లో కొలుస్తాం.","sw.fair":"<b>న్యాయమైన పరీక్ష</b> కేవలం <b>ఒక</b> విషయాన్నే మారుస్తుంది (ఇక్కడ, {iv}), ఒక విషయాన్ని కొలుస్తుంది, మిగతావన్నీ ఒకేలా ఉంచుతుంది.","sw.unfair":"ఈ పరీక్ష <b>న్యాయమైనది కాదు</b>: {other}. రెండు విషయాలు మారాయి, కాబట్టి ఫలితానికి ఏది కారణమో చెప్పలేం.","sw.isfair":"ఈ పరీక్ష న్యాయమైనది: మనం {keep} ఉంచుతాం. కాబట్టి ఫలితం మారితే, దానికి కారణం: {iv}.","sw.once":"మనం దీన్ని <b>ఒక్కసారే</b> చేసి {r} {du} పొందాం. ఒక్క ప్రయత్నం యాదృచ్ఛికం (అదృష్టం లేదా దురదృష్టం) కావచ్చు, కాబట్టి మళ్లీ చేయడం సురక్షితం.","sw.mean":"మనం దీన్ని {n} సార్లు చేశాం: {reads}. వాటిని కలపండి: {sum}. {n} ప్రయత్నాలతో భాగించండి: {sum} ÷ {n} = <b>{mean} {du}</b>. ఇదే <b>సగటు</b> (మధ్యమం).","sw.tryFix":"ప్రయత్నించండి: పరీక్షను మళ్లీ ✅ కి మార్చండి, ఎర్రని \"{bad}\" కార్డు ఆకుపచ్చ \"{ok}\" గా మారుతుంది.","sw.try":"ప్రయత్నించండి: స్థాయి స్లైడర్‌ను కదిలించి గ్రాఫ్‌పై పెద్ద బంగారు చుక్క రేఖ వెంట కదలడం చూడండి.",
  "name":"విజ్ఞానం ఎలా పనిచేస్తుంది: న్యాయమైన పరీక్షలు, చరరాశులు",
  "fsub":"ఒకటి మార్చు, ఒకటి కొలువు, మిగతావన్నీ ఒకేలా ఉంచు",
  "idea":"విజ్ఞానం ఒక ప్రశ్నతో మొదలవుతుంది. మనం ఒక ఊహ (పరికల్పన) చేస్తాం, ఒకే చరరాశిని మార్చి న్యాయంగా పరీక్షిస్తాం, మళ్లీ మళ్లీ చేసిన ప్రయత్నాల నుంచి దత్తాంశం సేకరిస్తాం, ఆధారాలతో నిర్ధారణకు వస్తాం.",
  "p.lv":"మార్చిన చరరాశి స్థాయి","p.tr":"ప్రయత్నాలు (పునరావృతం)","p.fair":"పరీక్ష",
  "ex.plant":"🌱 పాఠశాల తోట: వెలుతురు, మొక్క పెరుగుదల","ex.ball":"🏀 ఆటస్థలం: జారవిడిచే ఎత్తు, ఎగురు ఎత్తు","ex.sugar":"🍵 వంటగది: గోరువెచ్చని నీరు, కరిగే చక్కెర","ex.towel":"🧻 ఇల్లు: తువ్వాలు పొరలు, ఒలికిన నీరు",
  "plant.iv":"రోజుకు వెలుతురు గంటలు","plant.dv":"3 వారాల తర్వాత మొక్క ఎత్తు","plant.u":"h","plant.du":"cm","plant.keep":"అవే విత్తనాలు, అదే మట్టి, అదే కుండీ, అంతే నీరు","plant.other":"ఎక్కువ వెలుతురు ఉన్న మొక్కలకు నీరు కూడా ఎక్కువ ఇచ్చారు",
  "ball.iv":"జారవిడిచే ఎత్తు","ball.dv":"ఎగురు ఎత్తు","ball.u":"cm","ball.du":"cm","ball.keep":"అదే బంతి, అదే నేల, బంతిలో అంతే గాలి","ball.other":"ఎత్తు నుంచి వేసినవి మెత్తని నేలపై వేశారు",
  "sugar.iv":"నీటి ఉష్ణోగ్రత","sugar.dv":"చక్కెర కరగడానికి పట్టే సమయం","sugar.u":"°C","sugar.du":"s","sugar.keep":"అంతే నీరు, ఒక చెంచా చక్కెర, ఒకేలా కలపడం","sugar.other":"వేడి గ్లాసులను వేగంగా కూడా కలిపారు",
  "towel.iv":"కాగితపు తువ్వాలు పొరలు","towel.dv":"పీల్చిన నీరు","towel.u":"పొరలు","towel.du":"mL","towel.keep":"అదే రకం తువ్వాలు, అంతే ఒలికిన నీరు, అంతే సమయం","towel.other":"మందమైన పొరలకు వేరే రకం తువ్వాలు వాడారు",
  "v.m":"సగటు ఫలితం","v.n":"ప్రయత్నాలు","v.test":"పరీక్ష","v.fair":"న్యాయమైనది: ఒక మార్పు","v.unfair":"అన్యాయమైనది: రెండు మార్పులు",
  "t1":"మనం {iv}ను {x}కి మారుస్తాం, {dv} కొలుస్తాం: {n} ప్రయత్నాల సగటు {m}.",
  "t2f":"న్యాయమైన పరీక్ష: {iv} మాత్రమే మారుతుంది; {keep} ఉంచుతాం. కాబట్టి ఫలితంలో మార్పుకు కారణం {iv}.",
  "t2u":"అన్యాయమైన పరీక్ష: {other}. రెండు మారాయి, కాబట్టి ఫలితానికి ఏది కారణమో చెప్పలేం. ఒక్కటే మార్చండి!",
  "t3.plant":"అడగండి: మీ ఊహను 'మొక్కలకు ఎక్కువ వెలుతురు అందితే అవి ఎక్కువ పెరుగుతాయి' అని రాయండి. దత్తాంశం అంగీకరిస్తుందా?",
  "t3.ball":"అడగండి: పరీక్షించే ముందు 200 cm నుంచి వేసిన బంతి ఎంత ఎగురుతుందో ఊహించండి. ఊహ సరైందా?",
  "t3.sugar":"అడగండి: ఏ చరరాశిని మార్చాం, దేన్ని కొలిచాం, వేటిని ఒకేలా ఉంచాం?",
  "t3.towel":"అడగండి: ప్రతి పరీక్షను ఒక్కసారి కాకుండా మళ్లీ మళ్లీ ఎందుకు చేస్తాం?",
  "t4.plant":"జగదీశ్ చంద్ర బోస్ మొక్కల అతి చిన్న పెరుగుదలను కొలవడానికి క్రెస్కోగ్రాఫ్ తయారుచేశారు: జాగ్రత్తగా కొలవడం వల్లే ఆయన ఆవిష్కరణలు సాధ్యమయ్యాయి.",
  "t4.ball":"క్రీడా సంస్థలు బంతులను ఇలాగే పరీక్షిస్తాయి: 254 cm నుంచి వేసిన టెన్నిస్ బంతి 135 నుంచి 147 cm వరకు ఎగరాలి.",
  "t4.sugar":"గోరువెచ్చని నీటిలో కణాలు వేగంగా కదులుతాయి కాబట్టి చక్కెర త్వరగా కరుగుతుంది: టీ, మిఠాయిలు చేసేటప్పుడు ఇదే ఆలోచన.",
  "t4.towel":"కర్మాగారాలు కూడా ఇలాగే పరీక్షిస్తాయి: అంతే ఒలికిన నీరు, అంతే సమయం, ఒకే మార్పు. ఇదే నాణ్యత పరీక్ష.",
  "t5":"ఒక్క రీడింగ్ యాదృచ్ఛికం కావచ్చు. ప్రయత్నం మళ్లీ చేసి (ఇప్పుడు {n}) సగటు తీసుకోండి: ఎక్కువ ప్రయత్నాలు నమ్మదగిన ఫలితం ఇస్తాయి.",
  "t6":"కొత్త ఆధారాలతో ఆలోచనలు మారుతాయి: పరమాణు నమూనా డాల్టన్ నుంచి థామ్సన్, రూథర్‌ఫర్డ్, బోర్ వరకు మారింది; 'చెడు గాలి వల్ల రోగాలు' అనే పాత ఆలోచన స్థానంలో సూక్ష్మజీవి సిద్ధాంతం వచ్చింది.",
  "t7":"నియమం ఎప్పుడూ ఏం జరుగుతుందో చెబుతుంది (న్యూటన్ గమన నియమాలు); సిద్ధాంతం ఎందుకో వివరిస్తుంది, ఎన్నో పరీక్షలు దాన్ని బలపరుస్తాయి (కణ సిద్ధాంతం, సూక్ష్మజీవి సిద్ధాంతం); సూత్రం మనం వాడే నియమం (ఆర్కిమెడిస్ సూత్రం). గ్లోబు లాంటి నమూనా ఊహించడానికి సహాయపడుతుంది.",
  "t8":"శాస్త్రీయ దృక్పథం అంటే నమ్మకాలు, పుకార్ల కంటే ఆధారాలను నమ్మడం: 'మీకెలా తెలుసు?' అని అడిగి పరీక్షించండి. భారత రాజ్యాంగం ప్రతి పౌరుడిని దీన్ని పెంపొందించుకోమంటుంది.",
  "c.q":"❓ ప్రశ్న","c.h":"💡 ఊహ","c.f":"⚖️ న్యాయమైన పరీక్ష","c.d":"📊 దత్తాంశం","c.c":"✅ నిర్ధారణ",
  "c.chg":"మార్చినది (స్వతంత్ర)","c.meas":"కొలిచినది (ఆధారిత)","c.keep":"ఒకేలా ఉంచినవి (నియంత్రిత)","c.also":"⚠️ ఇది కూడా మారింది!","c.ok":"✔ న్యాయమైన పరీక్ష","c.bad":"✘ న్యాయమైనది కాదు",
  "c.lv":"స్థాయి {n} / 10","c.mean":"సగటు = {m}","c.trials":"{n} ప్రయత్నాలు",
  "q1":"బోర్డుపై: {iv} = {x} వద్ద {dv} {n} ప్రయత్నాలు. రీడింగులు: {list}. సగటు ఎంత?",
  "s1a":"రీడింగులు కలపండి: {sum}","s1b":"ప్రయత్నాల సంఖ్యతో భాగించండి: {sum} ÷ {n} = {m}","a1":"సగటు = {m}",
  "q2":"పరిశోధన: {inv} మీరు మార్చే చరరాశి, కొలిచే చరరాశి, ఒకేలా ఉంచే ఒకదాన్ని చెప్పండి.",
  "inv.1":"ఉప్పు వల్ల మంచు త్వరగా కరుగుతుందా?","ch.1":"ఉప్పు పరిమాణం","me.1":"మంచు కరగడానికి పట్టే సమయం","ke.1":"మంచు ముక్కల ఒకే పరిమాణం",
  "inv.2":"బరువైన కాగితపు విమానాలు ఎక్కువ దూరం ఎగురుతాయా?","ch.2":"కాగితపు విమానం ద్రవ్యరాశి","me.2":"ఎగిరిన దూరం","ke.2":"ఒకేలా విసరడం, ఒకే ఆకారం",
  "inv.3":"విత్తనాలు మొలకెత్తడానికి నీరు కావాలా?","ch.3":"నీటి పరిమాణం","me.3":"మొలకెత్తిన విత్తనాల సంఖ్య","ke.3":"అవే విత్తనాలు, అదే మట్టి, అంతే వెచ్చదనం",
  "s2a":"మార్చినది (స్వతంత్ర చరరాశి): {a}","s2b":"కొలిచినది (ఆధారిత చరరాశి): {b}","a2":"ఒకేలా ఉంచినది (నియంత్రిత): {c}",
  "q3":"అంచనా వేయండి: నిమిషానికి {b} సార్లు కొట్టుకునే గుండె ఒక రోజులో సుమారు ఎన్నిసార్లు కొట్టుకుంటుంది? పరిమాణ క్రమం చెప్పండి.",
  "s3a":"ఒక గంటలో: {b} × 60 = {h}","s3b":"ఒక రోజులో: {h} × 24 = {d}","a3":"సుమారు {d}, పరిమాణ క్రమం {e}",
  "q4":"రియా వెలుతురు మొక్కల పెరుగుదలకు సహాయపడుతుందా అని పరీక్షిస్తుంది. కుండీ A: రోజుకు {h1} h వెలుతురు, {w1} mL నీరు. కుండీ B: రోజుకు {h2} h వెలుతురు, {w2} mL నీరు. ఇది న్యాయమైన పరీక్షా?",
  "s4a":"వెలుతురు: {h1} h, {h2} h, ఇదే పరీక్షించే చరరాశి","s4s":"నీరు: {w1} mL, {w2} mL, ఒకటే, కాబట్టి నీరు నియంత్రితం","s4d":"నీరు: {w1} mL, {w2} mL, వేరు, కాబట్టి రెండు మారాయి",
  "a4y":"అవును, న్యాయమైనది: వెలుతురు మాత్రమే మారుతుంది","a4n":"కాదు, న్యాయమైనది కాదు: వెలుతురు, నీరు రెండూ మారాయి"
 },
 ta:{
  "sw.i.plant1":"ஒரு செடிக்கு ஒவ்வொரு நாளும் {x} மணிநேரம் ஒளி தருகிறோம், பிறகு 3 வாரங்களில் அதன் உயரத்தை cm (சென்டிமீட்டர்) இல் அளக்கிறோம்.","sw.i.plantN":"ஒரு செடிக்கு ஒவ்வொரு நாளும் {x} மணிநேரம் ஒளி தருகிறோம், பிறகு 3 வாரங்களில் அதன் உயரத்தை cm (சென்டிமீட்டர்) இல் அளக்கிறோம்.","sw.i.ball":"ஒரு பந்தை {x} cm (சென்டிமீட்டர்) உயரத்திலிருந்து போட்டு, அது எவ்வளவு உயரம் திரும்பத் துள்ளுகிறது என்று அளக்கிறோம்.","sw.i.sugar":"{x} °C (டிகிரி: எவ்வளவு சூடு) நீரில் ஒரு கரண்டி சர்க்கரை போட்டு, அது மறைய எத்தனை விநாடிகள் (s) ஆகிறது என்று நேரம் பார்க்கிறோம்.","sw.i.towel1":"சிந்திய நீரின் மீது {x} அடுக்கு காகிதத் துண்டை வைத்து, அது எவ்வளவு நீரை உறிஞ்சுகிறது என்று mL (மில்லிலிட்டர்) இல் அளக்கிறோம்.","sw.i.towelN":"சிந்திய நீரின் மீது {x} அடுக்குக் காகிதத் துண்டுகளை வைத்து, அவை எவ்வளவு நீரை உறிஞ்சுகின்றன என்று mL (மில்லிலிட்டர்) இல் அளக்கிறோம்.","sw.fair":"<b>நியாயமான சோதனை</b> <b>ஒரே ஒரு</b> விஷயத்தை மட்டும் மாற்றுகிறது (இங்கே, {iv}), ஒன்றை அளக்கிறது, மற்ற அனைத்தையும் அப்படியே வைக்கிறது.","sw.unfair":"இந்தச் சோதனை <b>நியாயமானது அல்ல</b>: {other}. இரண்டு விஷயங்கள் மாறின, எனவே எது முடிவை ஏற்படுத்தியது என்று சொல்ல முடியாது.","sw.isfair":"இந்தச் சோதனை நியாயமானது: நாம் {keep} வைக்கிறோம். எனவே முடிவு மாறினால், அதற்குக் காரணம்: {iv}.","sw.once":"நாம் இதை <b>ஒருமுறை</b> மட்டுமே செய்து {r} {du} பெற்றோம். ஒரு முயற்சி தற்செயலாக (அதிர்ஷ்டம் அல்லது துரதிர்ஷ்டம்) இருக்கலாம், எனவே மீண்டும் செய்வது பாதுகாப்பானது.","sw.mean":"நாம் இதை {n} முறை செய்தோம்: {reads}. அவற்றைக் கூட்டுங்கள்: {sum}. {n} முயற்சிகளால் வகுங்கள்: {sum} ÷ {n} = <b>{mean} {du}</b>. இதுவே <b>சராசரி</b>.","sw.tryFix":"முயன்று பாருங்கள்: சோதனையை மீண்டும் ✅ க்கு மாற்றுங்கள், சிவப்பு \"{bad}\" அட்டை பச்சை \"{ok}\" ஆக மாறும்.","sw.try":"முயன்று பாருங்கள்: நிலை நகர்த்தியை நகர்த்தி, வரைபடத்தில் பெரிய தங்கப் புள்ளி கோட்டின் வழியே நகர்வதைப் பாருங்கள்.",
  "name":"அறிவியல் எப்படி இயங்குகிறது: நியாயமான சோதனைகளும் மாறிகளும்",
  "fsub":"ஒன்றை மாற்று, ஒன்றை அளவிடு, மற்ற அனைத்தையும் மாறாமல் வை",
  "idea":"அறிவியல் ஒரு கேள்வியுடன் தொடங்குகிறது. நாம் ஒரு கணிப்பு (கருதுகோள்) செய்கிறோம், ஒரே ஒரு மாறியை மாற்றி நியாயமாகச் சோதிக்கிறோம், பலமுறை செய்த சோதனைகளில் இருந்து தரவு சேகரிக்கிறோம், சான்றுகளில் இருந்து முடிவுக்கு வருகிறோம்.",
  "p.lv":"மாற்றிய மாறியின் நிலை","p.tr":"முயற்சிகள் (மீண்டும்)","p.fair":"சோதனை",
  "ex.plant":"🌱 பள்ளித் தோட்டம்: ஒளியும் தாவர வளர்ச்சியும்","ex.ball":"🏀 விளையாட்டுத் திடல்: விழும் உயரமும் துள்ளலும்","ex.sugar":"🍵 சமையலறை: வெதுவெதுப்பான நீரும் கரையும் சர்க்கரையும்","ex.towel":"🧻 வீடு: துண்டு அடுக்குகளும் சிந்திய நீரும்",
  "plant.iv":"நாளொன்றுக்கு ஒளி மணிநேரம்","plant.dv":"3 வாரங்களுக்குப் பின் தாவர உயரம்","plant.u":"h","plant.du":"cm","plant.keep":"அதே விதைகள், அதே மண், அதே தொட்டி, அதே அளவு நீர்","plant.other":"அதிக ஒளி பெற்ற தாவரங்களுக்கு நீரும் அதிகம் கொடுத்தனர்",
  "ball.iv":"விழும் உயரம்","ball.dv":"துள்ளும் உயரம்","ball.u":"cm","ball.du":"cm","ball.keep":"அதே பந்து, அதே தரை, பந்தில் அதே காற்று","ball.other":"உயரமான வீச்சுகள் மென்மையான தரையில் செய்யப்பட்டன",
  "sugar.iv":"நீரின் வெப்பநிலை","sugar.dv":"சர்க்கரை கரையும் நேரம்","sugar.u":"°C","sugar.du":"s","sugar.keep":"அதே அளவு நீர், ஒரு கரண்டி சர்க்கரை, ஒரே மாதிரி கலக்குதல்","sugar.other":"சூடான குவளைகள் வேகமாகவும் கலக்கப்பட்டன",
  "towel.iv":"காகிதத் துண்டு அடுக்குகள்","towel.dv":"உறிஞ்சிய நீர்","towel.u":"அடுக்குகள்","towel.du":"mL","towel.keep":"அதே வகைத் துண்டு, அதே அளவு சிந்தல், அதே நேரம்","towel.other":"தடித்த அடுக்குகளுக்கு வேறு வகைத் துண்டு பயன்படுத்தப்பட்டது",
  "v.m":"சராசரி முடிவு","v.n":"முயற்சிகள்","v.test":"சோதனை","v.fair":"நியாயமானது: ஒரு மாற்றம்","v.unfair":"நியாயமற்றது: இரண்டு மாற்றங்கள்",
  "t1":"நாம் {iv} ஐ {x} ஆக மாற்றி {dv} ஐ அளவிடுகிறோம்: {n} முயற்சிகளின் சராசரி {m}.",
  "t2f":"நியாயமான சோதனை: {iv} மட்டும் மாறுகிறது; {keep} வைக்கிறோம். எனவே முடிவில் மாற்றத்துக்குக் காரணம் {iv}.",
  "t2u":"நியாயமற்ற சோதனை: {other}. இரண்டு மாறின, எனவே எது காரணம் என்று சொல்ல முடியாது. ஒன்றை மட்டும் மாற்றுங்கள்!",
  "t3.plant":"கேளுங்கள்: உங்கள் கணிப்பை 'தாவரங்களுக்கு அதிக ஒளி கிடைத்தால் அவை உயரமாக வளரும்' என்று எழுதுங்கள். தரவு ஒத்துப்போகிறதா?",
  "t3.ball":"கேளுங்கள்: சோதிக்கும் முன் 200 cm இலிருந்து விழும் பந்தின் துள்ளலைக் கணியுங்கள். கணிப்பு சரியா?",
  "t3.sugar":"கேளுங்கள்: எந்த மாறியை மாற்றினோம், எதை அளந்தோம், எவற்றை மாறாமல் வைத்தோம்?",
  "t3.towel":"கேளுங்கள்: ஒவ்வொரு சோதனையையும் ஒருமுறை மட்டும் செய்யாமல் ஏன் மீண்டும் செய்கிறோம்?",
  "t4.plant":"ஜெகதீஷ் சந்திர போஸ் தாவரங்களின் மிகச் சிறிய வளர்ச்சியை அளக்க கிரெஸ்கோகிராஃப் கருவியை உருவாக்கினார்: கவனமாக அளந்ததால் அவரின் கண்டுபிடிப்புகள் சாத்தியமாயின.",
  "t4.ball":"விளையாட்டு அமைப்புகள் பந்துகளை இப்படியே சோதிக்கின்றன: 254 cm இலிருந்து போடப்படும் டென்னிஸ் பந்து 135 முதல் 147 cm வரை துள்ள வேண்டும்.",
  "t4.sugar":"வெதுவெதுப்பான நீரில் துகள்கள் வேகமாக நகர்வதால் சர்க்கரை விரைவாகக் கரைகிறது: தேநீர், இனிப்பு செய்யும்போதும் இதே கருத்து.",
  "t4.towel":"தொழிற்சாலைகளும் இப்படியே சோதிக்கின்றன: அதே சிந்தல், அதே நேரம், ஒரே மாற்றம். இதுவே தரச் சோதனை.",
  "t5":"ஒரு அளவீடு தற்செயலாக இருக்கலாம். முயற்சியை மீண்டும் செய்து (இப்போது {n}) சராசரி எடுங்கள்: அதிக முயற்சிகள் நம்பத்தக்க முடிவைத் தரும்.",
  "t6":"புதிய சான்றுகளால் கருத்துகள் மாறுகின்றன: அணு மாதிரி டால்டனிலிருந்து தாம்சன், ரூதர்ஃபோர்டு, போர் என மாறியது; 'கெட்ட காற்றால் நோய்' என்ற பழைய கருத்துக்குப் பதிலாக நுண்ணுயிரிக் கொள்கை வந்தது.",
  "t7":"விதி எப்போதும் என்ன நடக்கும் என்று சொல்கிறது (நியூட்டனின் இயக்க விதிகள்); கொள்கை ஏன் என்று விளக்குகிறது, பல சோதனைகள் அதை உறுதிப்படுத்துகின்றன (செல் கொள்கை, நுண்ணுயிரிக் கொள்கை); தத்துவம் நாம் பயன்படுத்தும் விதிமுறை (ஆர்க்கிமிடிஸ் தத்துவம்). உலக உருண்டை போன்ற மாதிரி கணிக்க உதவுகிறது.",
  "t8":"அறிவியல் மனப்பான்மை என்பது நம்பிக்கை, வதந்தியை விடச் சான்றுகளை நம்புவது: 'உங்களுக்கு எப்படித் தெரியும்?' என்று கேட்டுச் சோதியுங்கள். இந்திய அரசியலமைப்பு ஒவ்வொரு குடிமகனும் இதை வளர்க்கக் கேட்கிறது.",
  "c.q":"❓ கேள்வி","c.h":"💡 கணிப்பு","c.f":"⚖️ நியாயமான சோதனை","c.d":"📊 தரவு","c.c":"✅ முடிவு",
  "c.chg":"மாற்றியது (சார்பற்ற)","c.meas":"அளந்தது (சார்ந்த)","c.keep":"மாறாமல் வைத்தவை (கட்டுப்படுத்திய)","c.also":"⚠️ இதுவும் மாறியது!","c.ok":"✔ நியாயமான சோதனை","c.bad":"✘ நியாயமற்றது",
  "c.lv":"நிலை {n} / 10","c.mean":"சராசரி = {m}","c.trials":"{n} முயற்சி(கள்)",
  "q1":"பலகையில்: {iv} = {x} இல் {dv} க்கு {n} முயற்சி(கள்). அளவீடுகள்: {list}. சராசரி என்ன?",
  "s1a":"அளவீடுகளைக் கூட்டுங்கள்: {sum}","s1b":"முயற்சிகளின் எண்ணிக்கையால் வகுங்கள்: {sum} ÷ {n} = {m}","a1":"சராசரி = {m}",
  "q2":"ஆய்வு: {inv} நீங்கள் மாற்றும் மாறி, அளக்கும் மாறி, மாறாமல் வைக்கும் ஒன்றைச் சொல்லுங்கள்.",
  "inv.1":"உப்பு பனிக்கட்டியை விரைவாக உருக்குமா?","ch.1":"உப்பின் அளவு","me.1":"பனிக்கட்டி உருகும் நேரம்","ke.1":"பனிக்கட்டிகளின் ஒரே அளவு",
  "inv.2":"கனமான காகித விமானங்கள் அதிக தூரம் பறக்குமா?","ch.2":"காகித விமானத்தின் நிறை","me.2":"பறந்த தூரம்","ke.2":"ஒரே மாதிரி வீச்சு, ஒரே வடிவம்",
  "inv.3":"விதைகள் முளைக்க நீர் தேவையா?","ch.3":"நீரின் அளவு","me.3":"முளைத்த விதைகளின் எண்ணிக்கை","ke.3":"அதே விதைகள், அதே மண், அதே வெப்பம்",
  "s2a":"மாற்றியது (சார்பற்ற மாறி): {a}","s2b":"அளந்தது (சார்ந்த மாறி): {b}","a2":"மாறாமல் வைத்தது (கட்டுப்படுத்திய): {c}",
  "q3":"மதிப்பிடுங்கள்: நிமிடத்துக்கு {b} முறை துடிக்கும் இதயம் ஒரு நாளில் ஏறக்குறைய எத்தனை முறை துடிக்கும்? அளவின் வரிசையைச் சொல்லுங்கள்.",
  "s3a":"ஒரு மணிநேரத்தில்: {b} × 60 = {h}","s3b":"ஒரு நாளில்: {h} × 24 = {d}","a3":"ஏறக்குறைய {d}, அளவின் வரிசை {e}",
  "q4":"ஒளி தாவர வளர்ச்சிக்கு உதவுமா என்று ரியா சோதிக்கிறாள். தொட்டி A: நாளொன்றுக்கு {h1} h ஒளி, {w1} mL நீர். தொட்டி B: நாளொன்றுக்கு {h2} h ஒளி, {w2} mL நீர். இது நியாயமான சோதனையா?",
  "s4a":"ஒளி: {h1} h, {h2} h, இதுவே சோதிக்கப்படும் மாறி","s4s":"நீர்: {w1} mL, {w2} mL, ஒன்றே, எனவே நீர் கட்டுப்படுத்தப்பட்டது","s4d":"நீர்: {w1} mL, {w2} mL, வேறுபடுகிறது, எனவே இரண்டு மாறின",
  "a4y":"ஆம், நியாயமானது: ஒளி மட்டும் மாறுகிறது","a4n":"இல்லை, நியாயமற்றது: ஒளியும் நீரும் மாறுகின்றன"
 },
 kn:{
  "sw.i.plant1":"ಒಂದು ಸಸ್ಯಕ್ಕೆ ಪ್ರತಿ ದಿನ {x} ಗಂಟೆ ಬೆಳಕು ಕೊಡುತ್ತೇವೆ, ನಂತರ 3 ವಾರಗಳ ಮೇಲೆ ಅದರ ಎತ್ತರವನ್ನು cm (ಸೆಂಟಿಮೀಟರ್) ನಲ್ಲಿ ಅಳೆಯುತ್ತೇವೆ.","sw.i.plantN":"ಒಂದು ಸಸ್ಯಕ್ಕೆ ಪ್ರತಿ ದಿನ {x} ಗಂಟೆಗಳ ಬೆಳಕು ಕೊಡುತ್ತೇವೆ, ನಂತರ 3 ವಾರಗಳ ಮೇಲೆ ಅದರ ಎತ್ತರವನ್ನು cm (ಸೆಂಟಿಮೀಟರ್) ನಲ್ಲಿ ಅಳೆಯುತ್ತೇವೆ.","sw.i.ball":"ಒಂದು ಚೆಂಡನ್ನು {x} cm (ಸೆಂಟಿಮೀಟರ್) ಎತ್ತರದಿಂದ ಬೀಳಿಸಿ, ಅದು ಎಷ್ಟು ಎತ್ತರ ಪುಟಿಯುತ್ತದೆ ಎಂದು ಅಳೆಯುತ್ತೇವೆ.","sw.i.sugar":"{x} °C (ಡಿಗ್ರಿ: ಎಷ್ಟು ಬಿಸಿ) ನೀರಿಗೆ ಒಂದು ಚಮಚ ಸಕ್ಕರೆ ಹಾಕಿ, ಅದು ಮಾಯವಾಗಲು ಎಷ್ಟು ಸೆಕೆಂಡ್ (s) ಬೇಕು ಎಂದು ಸಮಯ ನೋಡುತ್ತೇವೆ.","sw.i.towel1":"ಚೆಲ್ಲಿದ ನೀರಿನ ಮೇಲೆ {x} ಪದರ ಕಾಗದದ ಟವೆಲ್ ಇಟ್ಟು, ಅದು ಎಷ್ಟು ನೀರು ಹೀರುತ್ತದೆ ಎಂದು mL (ಮಿಲಿಲೀಟರ್) ನಲ್ಲಿ ಅಳೆಯುತ್ತೇವೆ.","sw.i.towelN":"ಚೆಲ್ಲಿದ ನೀರಿನ ಮೇಲೆ {x} ಪದರಗಳ ಕಾಗದದ ಟವೆಲ್ ಇಟ್ಟು, ಅವು ಎಷ್ಟು ನೀರು ಹೀರುತ್ತವೆ ಎಂದು mL (ಮಿಲಿಲೀಟರ್) ನಲ್ಲಿ ಅಳೆಯುತ್ತೇವೆ.","sw.fair":"<b>ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ</b> ಕೇವಲ <b>ಒಂದು</b> ವಿಷಯವನ್ನು ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ (ಇಲ್ಲಿ, {iv}), ಒಂದನ್ನು ಅಳೆಯುತ್ತದೆ, ಉಳಿದೆಲ್ಲವನ್ನೂ ಹಾಗೆಯೇ ಇಡುತ್ತದೆ.","sw.unfair":"ಈ ಪರೀಕ್ಷೆ <b>ನ್ಯಾಯಯುತವಲ್ಲ</b>: {other}. ಎರಡು ವಿಷಯಗಳು ಬದಲಾದವು, ಆದ್ದರಿಂದ ಫಲಿತಾಂಶಕ್ಕೆ ಯಾವುದು ಕಾರಣ ಎಂದು ಹೇಳಲಾಗದು.","sw.isfair":"ಈ ಪರೀಕ್ಷೆ ನ್ಯಾಯಯುತ: ನಾವು {keep} ಇಡುತ್ತೇವೆ. ಆದ್ದರಿಂದ ಫಲಿತಾಂಶ ಬದಲಾದರೆ, ಅದಕ್ಕೆ ಕಾರಣ: {iv}.","sw.once":"ನಾವು ಇದನ್ನು <b>ಒಮ್ಮೆ</b> ಮಾತ್ರ ಮಾಡಿ {r} {du} ಪಡೆದೆವು. ಒಂದು ಪ್ರಯತ್ನ ಆಕಸ್ಮಿಕ (ಅದೃಷ್ಟ ಅಥವಾ ದುರದೃಷ್ಟ) ಆಗಿರಬಹುದು, ಆದ್ದರಿಂದ ಮತ್ತೆ ಮಾಡುವುದು ಸುರಕ್ಷಿತ.","sw.mean":"ನಾವು ಇದನ್ನು {n} ಬಾರಿ ಮಾಡಿದೆವು: {reads}. ಅವನ್ನು ಕೂಡಿಸಿ: {sum}. {n} ಪ್ರಯತ್ನಗಳಿಂದ ಭಾಗಿಸಿ: {sum} ÷ {n} = <b>{mean} {du}</b>. ಇದೇ <b>ಸರಾಸರಿ</b>.","sw.tryFix":"ಪ್ರಯತ್ನಿಸಿ: ಪರೀಕ್ಷೆಯನ್ನು ಮತ್ತೆ ✅ ಗೆ ಬದಲಿಸಿ, ಕೆಂಪು \"{bad}\" ಕಾರ್ಡ್ ಹಸಿರು \"{ok}\" ಆಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಮಟ್ಟದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ ದೊಡ್ಡ ಚಿನ್ನದ ಚುಕ್ಕೆ ರೇಖೆಯ ಮೇಲೆ ಚಲಿಸುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿಜ್ಞಾನ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ: ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಚರಗಳು",
  "fsub":"ಒಂದನ್ನು ಬದಲಿಸಿ, ಒಂದನ್ನು ಅಳೆಯಿರಿ, ಉಳಿದೆಲ್ಲವನ್ನೂ ಒಂದೇ ರೀತಿ ಇಡಿ",
  "idea":"ವಿಜ್ಞಾನ ಒಂದು ಪ್ರಶ್ನೆಯಿಂದ ಆರಂಭವಾಗುತ್ತದೆ. ನಾವು ಒಂದು ಊಹೆ (ಪರಿಕಲ್ಪನೆ) ಮಾಡುತ್ತೇವೆ, ಒಂದೇ ಚರವನ್ನು ಬದಲಿಸಿ ನ್ಯಾಯಯುತವಾಗಿ ಪರೀಕ್ಷಿಸುತ್ತೇವೆ, ಪುನರಾವರ್ತಿತ ಪ್ರಯತ್ನಗಳಿಂದ ದತ್ತಾಂಶ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ ಮತ್ತು ಪುರಾವೆಯಿಂದ ತೀರ್ಮಾನಕ್ಕೆ ಬರುತ್ತೇವೆ.",
  "p.lv":"ಬದಲಿಸಿದ ಚರದ ಮಟ್ಟ","p.tr":"ಪ್ರಯತ್ನಗಳು (ಪುನರಾವರ್ತನೆ)","p.fair":"ಪರೀಕ್ಷೆ",
  "ex.plant":"🌱 ಶಾಲಾ ತೋಟ: ಬೆಳಕು ಮತ್ತು ಸಸ್ಯ ಬೆಳವಣಿಗೆ","ex.ball":"🏀 ಆಟದ ಮೈದಾನ: ಬೀಳಿಸುವ ಎತ್ತರ ಮತ್ತು ಪುಟಿತ","ex.sugar":"🍵 ಅಡುಗೆಮನೆ: ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರು ಮತ್ತು ಕರಗುವ ಸಕ್ಕರೆ","ex.towel":"🧻 ಮನೆ: ಟವೆಲ್ ಪದರಗಳು ಮತ್ತು ಚೆಲ್ಲಿದ ನೀರು",
  "plant.iv":"ದಿನಕ್ಕೆ ಬೆಳಕಿನ ಗಂಟೆಗಳು","plant.dv":"3 ವಾರಗಳ ನಂತರ ಸಸ್ಯದ ಎತ್ತರ","plant.u":"h","plant.du":"cm","plant.keep":"ಅದೇ ಬೀಜ, ಅದೇ ಮಣ್ಣು, ಅದೇ ಕುಂಡ, ಅಷ್ಟೇ ನೀರು","plant.other":"ಹೆಚ್ಚು ಬೆಳಕು ಪಡೆದ ಸಸ್ಯಗಳಿಗೆ ನೀರೂ ಹೆಚ್ಚು ಕೊಟ್ಟರು",
  "ball.iv":"ಬೀಳಿಸುವ ಎತ್ತರ","ball.dv":"ಪುಟಿತದ ಎತ್ತರ","ball.u":"cm","ball.du":"cm","ball.keep":"ಅದೇ ಚೆಂಡು, ಅದೇ ನೆಲ, ಚೆಂಡಿನಲ್ಲಿ ಅಷ್ಟೇ ಗಾಳಿ","ball.other":"ಎತ್ತರದಿಂದ ಬೀಳಿಸಿದವುಗಳನ್ನು ಮೃದುವಾದ ನೆಲದ ಮೇಲೆ ಮಾಡಿದರು",
  "sugar.iv":"ನೀರಿನ ತಾಪ","sugar.dv":"ಸಕ್ಕರೆ ಕರಗುವ ಸಮಯ","sugar.u":"°C","sugar.du":"s","sugar.keep":"ಅಷ್ಟೇ ನೀರು, ಒಂದು ಚಮಚ ಸಕ್ಕರೆ, ಒಂದೇ ರೀತಿ ಕಲಕುವುದು","sugar.other":"ಬಿಸಿ ಲೋಟಗಳನ್ನು ವೇಗವಾಗಿಯೂ ಕಲಕಿದರು",
  "towel.iv":"ಕಾಗದದ ಟವೆಲ್ ಪದರಗಳು","towel.dv":"ಹೀರಿದ ನೀರು","towel.u":"ಪದರಗಳು","towel.du":"mL","towel.keep":"ಅದೇ ಬಗೆಯ ಟವೆಲ್, ಅಷ್ಟೇ ಚೆಲ್ಲಿದ ನೀರು, ಅಷ್ಟೇ ಸಮಯ","towel.other":"ದಪ್ಪ ಪದರಗಳಿಗೆ ಬೇರೆ ಬಗೆಯ ಟವೆಲ್ ಬಳಸಿದರು",
  "v.m":"ಸರಾಸರಿ ಫಲಿತಾಂಶ","v.n":"ಪ್ರಯತ್ನಗಳು","v.test":"ಪರೀಕ್ಷೆ","v.fair":"ನ್ಯಾಯಯುತ: ಒಂದು ಬದಲಾವಣೆ","v.unfair":"ಅನ್ಯಾಯದ: ಎರಡು ಬದಲಾವಣೆಗಳು",
  "t1":"ನಾವು {iv} ಅನ್ನು {x} ಗೆ ಬದಲಿಸಿ {dv} ಅಳೆಯುತ್ತೇವೆ: {n} ಪ್ರಯತ್ನಗಳ ಸರಾಸರಿ {m}.",
  "t2f":"ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ: {iv} ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ; {keep} ಇಡುತ್ತೇವೆ. ಆದ್ದರಿಂದ ಫಲಿತಾಂಶದ ಬದಲಾವಣೆಗೆ ಕಾರಣ {iv}.",
  "t2u":"ಅನ್ಯಾಯದ ಪರೀಕ್ಷೆ: {other}. ಎರಡು ಬದಲಾದವು, ಆದ್ದರಿಂದ ಯಾವುದು ಕಾರಣ ಎಂದು ಹೇಳಲಾಗದು. ಒಂದನ್ನು ಮಾತ್ರ ಬದಲಿಸಿ!",
  "t3.plant":"ಕೇಳಿ: ನಿಮ್ಮ ಊಹೆಯನ್ನು 'ಸಸ್ಯಗಳಿಗೆ ಹೆಚ್ಚು ಬೆಳಕು ಸಿಕ್ಕರೆ ಅವು ಎತ್ತರವಾಗಿ ಬೆಳೆಯುತ್ತವೆ' ಎಂದು ಬರೆಯಿರಿ. ದತ್ತಾಂಶ ಒಪ್ಪುತ್ತದೆಯೇ?",
  "t3.ball":"ಕೇಳಿ: ಪರೀಕ್ಷಿಸುವ ಮೊದಲು 200 cm ನಿಂದ ಬೀಳಿಸಿದ ಚೆಂಡಿನ ಪುಟಿತ ಊಹಿಸಿ. ಊಹೆ ಸರಿಯೇ?",
  "t3.sugar":"ಕೇಳಿ: ಯಾವ ಚರವನ್ನು ಬದಲಿಸಿದೆವು, ಯಾವುದನ್ನು ಅಳೆದೆವು, ಯಾವುವನ್ನು ಒಂದೇ ರೀತಿ ಇಟ್ಟೆವು?",
  "t3.towel":"ಕೇಳಿ: ಪ್ರತಿ ಪರೀಕ್ಷೆಯನ್ನು ಒಮ್ಮೆ ಮಾತ್ರವಲ್ಲದೆ ಮತ್ತೆ ಮತ್ತೆ ಏಕೆ ಮಾಡುತ್ತೇವೆ?",
  "t4.plant":"ಜಗದೀಶ್ ಚಂದ್ರ ಬೋಸ್ ಸಸ್ಯಗಳ ಅತಿ ಸಣ್ಣ ಬೆಳವಣಿಗೆ ಅಳೆಯಲು ಕ್ರೆಸ್ಕೋಗ್ರಾಫ್ ನಿರ್ಮಿಸಿದರು: ಎಚ್ಚರಿಕೆಯ ಅಳತೆಯಿಂದ ಅವರ ಸಂಶೋಧನೆಗಳು ಸಾಧ್ಯವಾದವು.",
  "t4.ball":"ಕ್ರೀಡಾ ಸಂಸ್ಥೆಗಳು ಚೆಂಡುಗಳನ್ನು ಹೀಗೆಯೇ ಪರೀಕ್ಷಿಸುತ್ತವೆ: 254 cm ನಿಂದ ಬೀಳಿಸಿದ ಟೆನ್ನಿಸ್ ಚೆಂಡು 135 ರಿಂದ 147 cm ವರೆಗೆ ಪುಟಿಯಬೇಕು.",
  "t4.sugar":"ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರಿನಲ್ಲಿ ಕಣಗಳು ವೇಗವಾಗಿ ಚಲಿಸುವುದರಿಂದ ಸಕ್ಕರೆ ಬೇಗ ಕರಗುತ್ತದೆ: ಚಹಾ, ಸಿಹಿ ಮಾಡುವಾಗಲೂ ಇದೇ ಕಲ್ಪನೆ.",
  "t4.towel":"ಕಾರ್ಖಾನೆಗಳೂ ಹೀಗೆಯೇ ಪರೀಕ್ಷಿಸುತ್ತವೆ: ಅಷ್ಟೇ ಚೆಲ್ಲಿದ ನೀರು, ಅಷ್ಟೇ ಸಮಯ, ಒಂದೇ ಬದಲಾವಣೆ. ಇದೇ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ.",
  "t5":"ಒಂದು ಓದು ಆಕಸ್ಮಿಕವಾಗಿರಬಹುದು. ಪ್ರಯತ್ನವನ್ನು ಪುನರಾವರ್ತಿಸಿ (ಈಗ {n}) ಸರಾಸರಿ ತೆಗೆದುಕೊಳ್ಳಿ: ಹೆಚ್ಚು ಪ್ರಯತ್ನಗಳು ನಂಬಲರ್ಹ ಫಲಿತಾಂಶ ಕೊಡುತ್ತವೆ.",
  "t6":"ಹೊಸ ಪುರಾವೆಯಿಂದ ಕಲ್ಪನೆಗಳು ಬದಲಾಗುತ್ತವೆ: ಪರಮಾಣು ಮಾದರಿ ಡಾಲ್ಟನ್‌ನಿಂದ ಥಾಮ್ಸನ್, ರುದರ್‌ಫರ್ಡ್, ಬೋರ್ ವರೆಗೆ ಬದಲಾಯಿತು; 'ಕೆಟ್ಟ ಗಾಳಿಯಿಂದ ರೋಗ' ಎಂಬ ಹಳೆಯ ಕಲ್ಪನೆಯ ಬದಲು ರೋಗಾಣು ಸಿದ್ಧಾಂತ ಬಂತು.",
  "t7":"ನಿಯಮ ಯಾವಾಗಲೂ ಏನಾಗುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ (ನ್ಯೂಟನ್‌ನ ಚಲನೆಯ ನಿಯಮಗಳು); ಸಿದ್ಧಾಂತ ಏಕೆ ಎಂದು ವಿವರಿಸುತ್ತದೆ, ಅನೇಕ ಪರೀಕ್ಷೆಗಳು ಅದನ್ನು ದೃಢಪಡಿಸುತ್ತವೆ (ಜೀವಕೋಶ ಸಿದ್ಧಾಂತ, ರೋಗಾಣು ಸಿದ್ಧಾಂತ); ತತ್ವ ನಾವು ಬಳಸುವ ನಿಯಮ (ಆರ್ಕಿಮಿಡೀಸ್ ತತ್ವ). ಗ್ಲೋಬ್‌ನಂತಹ ಮಾದರಿ ಊಹಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "t8":"ವೈಜ್ಞಾನಿಕ ಮನೋಭಾವ ಎಂದರೆ ನಂಬಿಕೆ ಅಥವಾ ವದಂತಿಗಿಂತ ಪುರಾವೆಯನ್ನು ನಂಬುವುದು: 'ನಿಮಗೆ ಹೇಗೆ ಗೊತ್ತು?' ಎಂದು ಕೇಳಿ ಪರೀಕ್ಷಿಸಿ. ಭಾರತದ ಸಂವಿಧಾನ ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನೂ ಇದನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳಬೇಕೆಂದು ಹೇಳುತ್ತದೆ.",
  "c.q":"❓ ಪ್ರಶ್ನೆ","c.h":"💡 ಊಹೆ","c.f":"⚖️ ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ","c.d":"📊 ದತ್ತಾಂಶ","c.c":"✅ ತೀರ್ಮಾನ",
  "c.chg":"ಬದಲಿಸಿದ್ದು (ಸ್ವತಂತ್ರ)","c.meas":"ಅಳೆದದ್ದು (ಅವಲಂಬಿತ)","c.keep":"ಒಂದೇ ರೀತಿ ಇಟ್ಟವು (ನಿಯಂತ್ರಿತ)","c.also":"⚠️ ಇದೂ ಬದಲಾಯಿತು!","c.ok":"✔ ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ","c.bad":"✘ ನ್ಯಾಯಯುತವಲ್ಲ",
  "c.lv":"ಮಟ್ಟ {n} / 10","c.mean":"ಸರಾಸರಿ = {m}","c.trials":"{n} ಪ್ರಯತ್ನ(ಗಳು)",
  "q1":"ಫಲಕದಲ್ಲಿ: {iv} = {x} ನಲ್ಲಿ {dv} ನ {n} ಪ್ರಯತ್ನ(ಗಳು). ಓದುಗಳು: {list}. ಸರಾಸರಿ ಎಷ್ಟು?",
  "s1a":"ಓದುಗಳನ್ನು ಕೂಡಿಸಿ: {sum}","s1b":"ಪ್ರಯತ್ನಗಳ ಸಂಖ್ಯೆಯಿಂದ ಭಾಗಿಸಿ: {sum} ÷ {n} = {m}","a1":"ಸರಾಸರಿ = {m}",
  "q2":"ತನಿಖೆ: {inv} ನೀವು ಬದಲಿಸುವ ಚರ, ಅಳೆಯುವ ಚರ ಮತ್ತು ಒಂದೇ ರೀತಿ ಇಡುವ ಒಂದನ್ನು ಹೆಸರಿಸಿ.",
  "inv.1":"ಉಪ್ಪಿನಿಂದ ಮಂಜುಗಡ್ಡೆ ಬೇಗ ಕರಗುತ್ತದೆಯೇ?","ch.1":"ಉಪ್ಪಿನ ಪ್ರಮಾಣ","me.1":"ಮಂಜುಗಡ್ಡೆ ಕರಗುವ ಸಮಯ","ke.1":"ಮಂಜುಗಡ್ಡೆ ತುಂಡುಗಳ ಒಂದೇ ಗಾತ್ರ",
  "inv.2":"ಭಾರವಾದ ಕಾಗದದ ವಿಮಾನಗಳು ಹೆಚ್ಚು ದೂರ ಹಾರುತ್ತವೆಯೇ?","ch.2":"ಕಾಗದದ ವಿಮಾನದ ರಾಶಿ","me.2":"ಹಾರಿದ ದೂರ","ke.2":"ಒಂದೇ ರೀತಿ ಎಸೆತ, ಒಂದೇ ಆಕಾರ",
  "inv.3":"ಬೀಜಗಳು ಮೊಳಕೆಯೊಡೆಯಲು ನೀರು ಬೇಕೇ?","ch.3":"ನೀರಿನ ಪ್ರಮಾಣ","me.3":"ಮೊಳಕೆಯೊಡೆದ ಬೀಜಗಳ ಸಂಖ್ಯೆ","ke.3":"ಅದೇ ಬೀಜ, ಅದೇ ಮಣ್ಣು, ಅಷ್ಟೇ ಬೆಚ್ಚಗೆ",
  "s2a":"ಬದಲಿಸಿದ್ದು (ಸ್ವತಂತ್ರ ಚರ): {a}","s2b":"ಅಳೆದದ್ದು (ಅವಲಂಬಿತ ಚರ): {b}","a2":"ಒಂದೇ ರೀತಿ ಇಟ್ಟದ್ದು (ನಿಯಂತ್ರಿತ): {c}",
  "q3":"ಅಂದಾಜು ಮಾಡಿ: ನಿಮಿಷಕ್ಕೆ {b} ಬಾರಿ ಬಡಿಯುವ ಹೃದಯ ಒಂದು ದಿನದಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಬಾರಿ ಬಡಿಯುತ್ತದೆ? ಪರಿಮಾಣದ ಕ್ರಮ ತಿಳಿಸಿ.",
  "s3a":"ಒಂದು ಗಂಟೆಯಲ್ಲಿ: {b} × 60 = {h}","s3b":"ಒಂದು ದಿನದಲ್ಲಿ: {h} × 24 = {d}","a3":"ಸುಮಾರು {d}, ಪರಿಮಾಣದ ಕ್ರಮ {e}",
  "q4":"ಬೆಳಕು ಸಸ್ಯ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ ಎಂದು ರಿಯಾ ಪರೀಕ್ಷಿಸುತ್ತಾಳೆ. ಕುಂಡ A: ದಿನಕ್ಕೆ {h1} h ಬೆಳಕು, {w1} mL ನೀರು. ಕುಂಡ B: ದಿನಕ್ಕೆ {h2} h ಬೆಳಕು, {w2} mL ನೀರು. ಇದು ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆಯೇ?",
  "s4a":"ಬೆಳಕು: {h1} h, {h2} h, ಇದೇ ಪರೀಕ್ಷಿಸುತ್ತಿರುವ ಚರ","s4s":"ನೀರು: {w1} mL, {w2} mL, ಒಂದೇ, ಆದ್ದರಿಂದ ನೀರು ನಿಯಂತ್ರಿತ","s4d":"ನೀರು: {w1} mL, {w2} mL, ಬೇರೆ, ಆದ್ದರಿಂದ ಎರಡು ಬದಲಾದವು",
  "a4y":"ಹೌದು, ನ್ಯಾಯಯುತ: ಬೆಳಕು ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ","a4n":"ಇಲ್ಲ, ನ್ಯಾಯಯುತವಲ್ಲ: ಬೆಳಕು ಮತ್ತು ನೀರು ಎರಡೂ ಬದಲಾಗುತ್ತವೆ"
 }
},
kw:{
  en:{law:["fair test","scientific method","hypothesis","independent variable","dependent variable","controlled variable","how science works","investigation","scientific temper","law vs theory","law and theory"],
    sm:["fair test","scientific method","hypothes","variable","investigation","scientific temper","how science works"],
    ex:{plant:["light and plant","plants grow","plant growth","hours of light","more light"],ball:["bounce height","drop height","bouncing ball"],sugar:["dissolve sugar","sugar dissolv","hot water dissolve"],towel:["paper towel","towel layers","soaked up"]},
    trial:["trial","times","repeat"],unfair:["unfair","not fair","not a fair"],fairw:["fair test"],param:{lv:["level"],tr:["trials"]}},
  es:{law:["prueba justa","método científico","hipótesis","variable independiente","variable dependiente","variable controlada","investigación científica","pensamiento científico"],
    sm:["prueba justa","método científico","hipótesis","variable","pensamiento científico"],
    ex:{plant:["luz ayuda","crecer a las plantas","crecimiento de plantas","horas de luz"],ball:["rebote","altura de caída"],sugar:["disolver azúcar","disuelve el azúcar","azúcar"],towel:["toalla de papel","capas de toalla"]},
    trial:["ensayo","veces","repetic"],unfair:["injusta","no es justa","no justa"],fairw:["prueba justa"],param:{lv:["nivel"],tr:["ensayos"]}},
  hi:{law:["निष्पक्ष परीक्षण","वैज्ञानिक विधि","परिकल्पना","स्वतंत्र चर","आश्रित चर","नियंत्रित चर","वैज्ञानिक दृष्टिकोण"],
    sm:["निष्पक्ष परीक्षण","वैज्ञानिक विधि","परिकल्पना","वैज्ञानिक दृष्टिकोण"],
    ex:{plant:["पौधे बढ़","पौधे की वृद्धि","प्रकाश के घंटे"],ball:["उछाल","गिराने की ऊँचाई"],sugar:["चीनी","घुलती"],towel:["तौलिय"]},
    trial:["बार","प्रयास"],unfair:["अनुचित","निष्पक्ष नहीं"],fairw:["निष्पक्ष परीक्षण"],param:{lv:["स्तर"],tr:["प्रयास"]}},
  te:{law:["న్యాయమైన పరీక్ష","శాస్త్రీయ పద్ధతి","పరికల్పన","స్వతంత్ర చరరాశి","ఆధారిత చరరాశి","నియంత్రిత చరరాశి","శాస్త్రీయ దృక్పథం"],
    sm:["న్యాయమైన పరీక్ష","శాస్త్రీయ పద్ధతి","పరికల్పన","చరరాశి","శాస్త్రీయ దృక్పథం"],
    ex:{plant:["మొక్కల పెరుగుదల","వెలుతురు గంటలు"],ball:["ఎగురు","జారవిడి"],sugar:["చక్కెర కరగ","చక్కెర"],towel:["తువ్వాలు"]},
    trial:["సార్లు","ప్రయత్న"],unfair:["అన్యాయ"],fairw:["న్యాయమైన"],param:{lv:["స్థాయి"],tr:["ప్రయత్నాలు"]}},
  ta:{law:["நியாயமான சோதனை","அறிவியல் முறை","கருதுகோள்","சார்பற்ற மாறி","சார்ந்த மாறி","கட்டுப்படுத்திய மாறி","அறிவியல் மனப்பான்மை"],
    sm:["நியாயமான சோதனை","அறிவியல் முறை","கருதுகோள்","அறிவியல் மனப்பான்மை"],
    ex:{plant:["தாவர வளர்ச்சி","ஒளி மணிநேர"],ball:["துள்ளும்","துள்ளல்"],sugar:["சர்க்கரை கரை","சர்க்கரை"],towel:["துண்டு அடுக்கு","காகிதத் துண்டு"]},
    trial:["முறை","முயற்சி"],unfair:["நியாயமற்ற"],fairw:["நியாயமான"],param:{lv:["நிலை"],tr:["முயற்சிகள்"]}},
  kn:{law:["ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ","ವೈಜ್ಞಾನಿಕ ವಿಧಾನ","ಪರಿಕಲ್ಪನೆ","ಸ್ವತಂತ್ರ ಚರ","ಅವಲಂಬಿತ ಚರ","ನಿಯಂತ್ರಿತ ಚರ","ವೈಜ್ಞಾನಿಕ ಮನೋಭಾವ","ಅನ್ಯಾಯದ ಪರೀಕ್ಷೆ"],
    sm:["ನ್ಯಾಯಯುತ ಪರೀಕ್ಷೆ","ವೈಜ್ಞಾನಿಕ ವಿಧಾನ","ಪರಿಕಲ್ಪನೆ","ಅನ್ಯಾಯದ ಪರೀಕ್ಷೆ","ವೈಜ್ಞಾನಿಕ ಮನೋಭಾವ"],
    ex:{plant:["ಸಸ್ಯಗಳಿಗೆ","ಸಸ್ಯ ಬೆಳವಣಿಗೆ","ಬೆಳಕಿನ ಗಂಟೆ"],ball:["ಪುಟಿತ","ಬೀಳಿಸುವ"],sugar:["ಸಕ್ಕರೆ"],towel:["ಟವೆಲ್"]},
    trial:["ಬಾರಿ","ಪ್ರಯತ್ನ"],unfair:["ಅನ್ಯಾಯ"],fairw:["ನ್ಯಾಯಯುತ"],param:{lv:["ಮಟ್ಟ"],tr:["ಪ್ರಯತ್ನಗಳು"]}}
}
});
})(window.TB);
