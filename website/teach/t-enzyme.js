// Enzymes: Temperature & pH — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,exT}=TB;
const ID='enzyme', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// classroom model: below the optimum the rate doubles every 10 °C; above it the enzyme denatures and stops 20 °C higher; pH: a bell curve around the best pH
const fT=(T,To)=>T<=To?Math.pow(2,(T-To)/10):Math.max(0,1-(T-To)/20);
const fP=(pH,Po)=>Math.exp(-Math.pow((pH-Po)/1.5,2));
const state=(T,To)=>T<To-5?'cold':T<=To+5?'opt':T<To+20?'hot':'dead';
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')})`;
TB.topic({
id:ID, subj:'bio', ord:6, short:'E + S → ES → E + P',
hint:[],
formula:'E + S → ES → E + P',
params:{ T:{l:'p.T',u:'°C',min:0,max:80,step:1}, pH:{l:'p.pH',u:'',min:1,max:13,step:0.5} },
examples:[
  {id:'saliva',set:{T:37,pH:7},To:37,Po:7},
  {id:'detergent',set:{T:40,pH:9},To:40,Po:9},
  {id:'apple',set:{T:25,pH:6},To:30,Po:6},
  {id:'fever',set:{T:40,pH:7.4},To:37,Po:7.4}
],
calc(p){ return {}; },   // the optimum belongs to the example's enzyme, so the numbers are worked out with ex (see num)
vals(p,r,ex){ const n=this.num(p,ex); return [[tx('p.T'),fmt(p.T)+' °C'],['pH',fmt(p.pH)],[tx('v.opt'),ex.To+' °C, pH '+ex.Po],[tx('v.fT'),fmt(n.t,0)+' %'],[tx('v.fP'),fmt(n.p,0)+' %'],[tx('v.A'),fmt(n.A,0)+' %'],[tx('v.st'),tx('st.'+n.st)]]; },
num(p,ex){ const t=fT(p.T,ex.To)*100, q=fP(p.pH,ex.Po)*100; return {t,p:q,A:t*q/100,st:state(p.T,ex.To)}; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const n=this.num(p,ex), out=[], T=fmt(p.T), ph=fmt(p.pH), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={T,ph,To:ex.To,Po:ex.Po,t:fmt(n.t,0),p:fmt(n.p,0),A:fmt(n.A,0),top:ex.To+20,enz:exT(this,ex,'enz'),sub:exT(this,ex,'sub')};
  out.push(S('i.'+ex.id,v)+' '+S('phNote'));
  out.push(ex.id==='fever'?S('enzF'):S('enz',v));
  out.push(S('best',v)+' '+S('st.'+n.st));
  out.push(S('ph',v)+(n.A<0.5?' '+S('stop'):''));
  out.push(S('e.'+ex.id));
  out.push(S('try',v));
  return out; },
talk(p,r,ex){ const n=this.num(p,ex); return [tx('t1',{T:fmt(p.T),ph:fmt(p.pH),fT:fmt(n.t,0),fP:fmt(n.p,0),A:fmt(n.A,0)}),tx('t2.'+n.st,{to:ex.To}),tx('t3.'+ex.id),tx('t4',{enz:exT(this,ex,'enz'),sub:exT(this,ex,'sub')}),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const n=this.num(p,ex), id=ex.id, prog=Math.min(1,((t%8)/8)*1.75*n.A/100);
  // ---- left: where the enzyme is at work
  c.fillStyle=id==='fever'?'#b0bec5':'#8d6e63'; c.fillRect(0,470,320,H-470);
  if(id==='saliva'){ c.fillStyle='#795548'; c.fillRect(70,300,150,14); c.fillRect(80,314,10,156); c.fillRect(200,314,10,156);
    c.fillStyle=mix([26,35,126],[214,160,60],prog); c.beginPath(); c.moveTo(125,250); c.lineTo(125,400); c.arc(145,400,20,Math.PI,0,true); c.lineTo(165,250); c.closePath(); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(125,180); c.lineTo(125,400); c.arc(145,400,20,Math.PI,0,true); c.lineTo(165,180); c.stroke(); }
  else if(id==='detergent'){ c.fillStyle='#eceff1'; rr(c,50,170,220,300,16); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(50,170,220,40); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(160,330,80,0,7); c.fill();
    for(let i=0;i<4;i++){ const a=t*1.5+i*1.57; c.fillStyle=['#ef5350','#fff176','#81c784','#ffffff'][i]; c.beginPath(); c.ellipse(160+Math.cos(a)*42,330+Math.sin(a)*42,26,14,a,0,7); c.fill();
      if(i===3){ c.fillStyle='rgba(121,85,72,'+(0.9*(1-prog))+')'; c.beginPath(); c.arc(160+Math.cos(a)*42,330+Math.sin(a)*42,9,0,7); c.fill(); } }
    c.strokeStyle='#607d8b'; c.lineWidth=8; c.beginPath(); c.arc(160,330,80,0,7); c.stroke(); }
  else if(id==='apple'){ c.fillStyle='#c62828'; c.beginPath(); c.arc(160,330,92,0,7); c.fill(); c.fillStyle='#fff8dc'; c.beginPath(); c.arc(160,330,82,0,7); c.fill();
    const g=c.createRadialGradient(160,330,20,160,330,82); g.addColorStop(0,'rgba(141,85,36,'+(0.35*prog)+')'); g.addColorStop(1,'rgba(141,85,36,'+(0.9*prog)+')'); c.fillStyle=g; c.beginPath(); c.arc(160,330,82,0,7); c.fill();
    c.fillStyle='#4e342e'; [[-12,-8],[12,-8],[0,14]].forEach(([a,b])=>{ c.beginPath(); c.ellipse(160+a,330+b,5,9,a/20,0,7); c.fill(); });
    if(p.pH<5){ c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(80,170,40,28,0.3,0,7); c.fill(); c.fillStyle='#fff59d'; for(let i=0;i<3;i++){ const y=210+((t*60+i*30)%60); c.beginPath(); c.arc(105+i*6,y,4,0,7); c.fill(); } } }
  else { c.fillStyle='#8d6e63'; c.fillRect(30,390,250,16); c.fillRect(30,406,10,64); c.fillRect(270,406,10,64); c.fillStyle='#e3f2fd'; c.fillRect(40,370,230,22); c.fillStyle='#fff'; rr(c,44,350,60,24,10); c.fill();
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(80,342,16,0,7); c.fill(); c.fillStyle='#64b5f6'; rr(c,96,340,170,32,12); c.fill(); }
  // thermometer (every example)
  const tx0=292, th=clamp(p.T/80,0,1)*230; c.fillStyle='#eceff1'; rr(c,tx0-9,190,18,262,9); c.fill(); c.fillStyle='#e53935'; c.fillRect(tx0-4,442-th,8,th); c.beginPath(); c.arc(tx0,450,11,0,7); c.fill();
  label(c,fmt(p.T)+' °C',tx0-10,170,THEME.ink,15);
  // ---- middle: lock and key
  const ex0=455, ey=190, R=80, S=1.15, hot=p.T>ex.To?fT(p.T,ex.To):1, q=clamp(1-hot*n.p/100,0,1);   // q = how far the active site has lost its shape
  const w=k=>Math.sin(k*3.1+t*0.7)*q*16;
  c.save(); c.translate(ex0,ey); c.scale(S,S); c.translate(-ex0,-ey);
  c.fillStyle='#7e57c2'; c.beginPath(); c.moveTo(ex0+R*Math.cos(0.4),ey+R*Math.sin(0.4)); c.arc(ex0,ey,R,0.4,2*Math.PI-0.4);
  c.lineTo(ex0+40+w(1),ey-20+w(2)*0.6); c.lineTo(ex0+40+w(3),ey+20+w(4)*0.6); c.closePath(); c.fill();
  const P=clamp(400/Math.max(n.A,8),2.5,50), u=(t/P)%1, fit=q<0.5&&n.A>=1;
  const sub=(dx,dy,part)=>{ c.fillStyle=THEME.gold; c.beginPath(); const pts=[[ex0+42,ey-18],[ex0+74,ey-30],[ex0+110,ey-30],[ex0+110,ey+30],[ex0+74,ey+30],[ex0+42,ey+18]];
    if(part){ const top=part===1; c.moveTo(ex0+42+dx,ey+(top?-18:0)+dy); c.lineTo(ex0+74+dx,ey+(top?-30:0)+dy); c.lineTo(ex0+110+dx,ey+(top?-30:0)+dy); c.lineTo(ex0+110+dx,ey+(top?0:30)+dy); c.lineTo(ex0+74+dx,ey+(top?0:30)+dy); c.lineTo(ex0+42+dx,ey+(top?0:18)+dy); }
    else pts.forEach(([x,y],i)=>i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy)); c.closePath(); c.fill(); };
  if(u<0.4){ sub((1-u/0.4)*110,0,0); }
  else if(u<0.6){ if(fit){ sub(0,0,0); c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.arc(ex0+40,ey,46,-0.9,0.9); c.stroke(); } else sub(((u-0.4)/0.2)*60+6,0,0); }
  else { const k=(u-0.6)/0.4; if(fit){ sub(20+k*60,-k*40,1); sub(20+k*60,k*40,2); } else sub(66+k*40,0,0); }
  c.restore();
  label(c,tx('c.enz'),ex0-10,ey+R*S+22,THEME.ink,15); label(c,tx('c.site'),ex0+46,ey-R*S-16,THEME.muted,13); label(c,tx('c.sub'),ex0+140,ey-66,THEME.gold,13);
  if(q>=0.5) label(c,'✗ '+tx('st.'+(n.st==='dead'||n.st==='hot'?n.st:'shape')),ex0,ey,THEME.fric,14);
  readout(c,[`A = ${fmt(n.t,0)} % × ${fmt(n.p,0)} %`,`  = ${fmt(n.A,0)} %`,tx('st.'+n.st)],345,350);
  // ---- right: activity against temperature and against pH
  const graph=(gx,g0,gw,gh,x0,x1,ticks,f,xv,xt,opt)=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,g0-gh-4); c.lineTo(gx,g0); c.lineTo(gx+gw+4,g0); c.stroke();
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; ticks.forEach(v=>c.fillText(v,gx+gw*(v-x0)/(x1-x0),g0+15)); c.fillText('100',gx-16,g0-gh+4); c.fillText('0',gx-10,g0+4);
    c.font='800 13px '+CF; c.fillText(xt,gx+gw/2,g0+31,gw);
    const ox=gx+gw*(opt-x0)/(x1-x0); c.setLineDash([5,5]); c.beginPath(); c.moveTo(ox,g0); c.lineTo(ox,g0-gh); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.good; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=60;i++){ const x=x0+(x1-x0)*i/60, y=g0-gh*f(x)/100; i?c.lineTo(gx+gw*i/60,y):c.moveTo(gx,y); } c.stroke();
    const px=gx+gw*(xv-x0)/(x1-x0), py=g0-gh*f(xv)/100; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,6+1.5*Math.sin(t*4),0,7); c.fill(); };
  graph(690,230,240,165,0,80,[0,20,40,60,80],T=>fT(T,ex.To)*n.p,p.T,tx('c.xT'),ex.To);
  graph(690,470,240,150,1,13,[1,4,7,10,13],v=>n.t*fP(v,ex.Po),p.pH,'pH',ex.Po);
  c.fillStyle=THEME.muted; c.font='800 13px '+CF; c.textAlign='center'; c.save(); c.translate(662,150); c.rotate(-Math.PI/2); c.fillText(tx('c.y'),0,0,160); c.restore(); c.save(); c.translate(662,395); c.rotate(-Math.PI/2); c.fillText(tx('c.y'),0,0,150); c.restore();
  label(c,tx('c.opt')+' '+ex.To+' °C',690+240*ex.To/80,46,THEME.muted,12);
},
problems(p,r,ex){
  const n=this.num(p,ex);
  const cur={from:true,q:tx('q1',{T:fmt(p.T),ph:fmt(p.pH),to:ex.To,po:ex.Po}),steps:[tx('s1a',{T:fmt(p.T),to:ex.To,f:fmt(n.t,0)}),tx('s1b',{ph:fmt(p.pH),po:ex.Po,f:fmt(n.p,0)}),`${fmt(n.t,0)} % × ${fmt(n.p,0)} % = ${fmt(n.A,0)} %`],ans:tx('a1',{A:fmt(n.A,0),st:tx('st.'+n.st)})};
  const x=pick([8,12,16]), t2=pick([30,40]), k=(t2-20)/10, y=x/Math.pow(2,k);
  const q2={q:tx('q2',{x,t2}),steps:[tx('s2a',{t2,d:t2-20,k}),tx('s2b',{x,f:Math.pow(2,k),y:fmt(y)})],ans:tx('a2',{y:fmt(y)})};
  const To=pick([30,40,50]), temps=[20,30,40,50,60], tm=T=>{ const f=fT(T,To); return f>0?fmt(60/f,0)+' s':'—'; };
  const q3={q:tx('q3',{list:temps.map(T=>T+' °C → '+tm(T)).join(', ')}),steps:[tx('s3a'),tx('s3b',{T:To})],ans:tx('a3',{T:To})};
  const t1=pick([20,25,40,50]), tt=pick([100,125,200,250]), p1=pick([6,7]), p2=pick([3,4]);
  const q4={q:tx('q4',{p1,t1,p2,t2:tt}),steps:[`1000 ÷ ${t1} = ${fmt(1000/t1)}`,`1000 ÷ ${tt} = ${fmt(1000/tt)}`],ans:tx('a4',{p:p1,k:fmt(tt/t1,2)})};
  const k5=pick(['ox','tr','hy','ly','is','li']);
  const q5={q:tx('q5',{d:tx('ed.'+k5)}),steps:[tx('s5a'),tx('es.'+k5)],ans:tx('en.'+k5)};
  const v6=pick([60,80,100,120]), k6=pick([2,4,5]), s6=pick([1,2,4,5,10,20]), x6=v6*s6/(k6+s6);
  const q6={q:tx('q6',{v:v6,k:k6,s:s6}),steps:[tx('s6a'),`${v6} × ${s6} ÷ (${k6} + ${s6}) = ${fmt(x6,1)}`],ans:tx('a6',{x:fmt(x6,1)})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const raw=x.raw, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase();
  const m=raw.match(/ph\s*(?:of|=|:|de|का|की)?\s*(\d+(?:\.\d+)?)/i);
  if(m){ const at=m.index+m[0].length-m[1].length; setP('pH',+m[1]); nums.forEach(n=>{ if(n.at===at) n.kind='used'; }); }
  let tSet=false; const bare=[];
  nums.forEach(n=>{ if(n.kind==='angle'){ setP('T',n.v); tSet=true; n.kind='used'; return; } if(n.kind) return; const a=aft(n);
    if(/^°?\s*f\b|^fahrenheit/.test(a)){ const c=(n.v-32)/1.8; setP('T',c,tx('p.T')+' = '+fmt(c)+' °C'); tSet=true; n.kind='used'; }
    else if(/^(°|℃|c\b|celsius|degree)/.test(a)||x.has(a.slice(0,14),x.KW.cel)){ setP('T',n.v); tSet=true; n.kind='used'; }
    else bare.push(n); });
  if(!tSet){ const b=bare.filter(n=>n.v>=15&&n.v<=80); if(b.length===1){ setP('T',b[0].v); b[0].kind='used'; } } },
tests:[
  ["en","saliva amylase digesting starch at 37 °C, pH 7: enzyme","saliva",{"T":37,"pH":7}],
  ["en","biological washing powder enzymes at 40 °C, pH 9","detergent",{"T":40,"pH":9}],
  ["en","cut apple browning at 25 °C: which enzyme?","apple",{"T":25,"pH":6}],
  ["en","fever of 40 °C and body enzymes","fever",{"T":40,"pH":7.4}],
  ["en","apple slice with lemon juice, pH 3, enzyme browning","apple",{"T":25,"pH":3}],
  ["en","high fever 104 °F: what happens to enzymes?","fever",{"T":40,"pH":7.4}],
  ["es","enzima amilasa de la saliva a 37 grados, pH 7","saliva",{"T":37,"pH":7}],
  ["hi","लार का एमाइलेज़ एंजाइम 37 डिग्री पर, pH 7","saliva",{"T":37,"pH":7}],
  ["hi","बुखार 40 डिग्री, शरीर के एंजाइम","fever",{"T":40,"pH":7.4}],
  ["te","బట్టల సబ్బు పొడిలో ఎంజైములు 40 డిగ్రీల వద్ద, pH 9","detergent",{"T":40,"pH":9}],
  ["te","కోసిన ఆపిల్ గోధుమ రంగుకు మారడం, ఎంజైము, 25 డిగ్రీలు","apple",{"T":25,"pH":6}],
  ["ta","காய்ச்சல் 40 டிகிரி, உடல் நொதிகள்","fever",{"T":40,"pH":7.4}],
  ["ta","உமிழ்நீர் அமைலேஸ் நொதி 37 டிகிரி, pH 7","saliva",{"T":37,"pH":7}],
  ["kn","ಬಟ್ಟೆ ಒಗೆಯುವ ಪುಡಿಯ ಕಿಣ್ವಗಳು 40 ಡಿಗ್ರಿ, pH 9","detergent",{"T":40,"pH":9}],
  ["kn","ಕತ್ತರಿಸಿದ ಸೇಬು ಕಂದು ಬಣ್ಣಕ್ಕೆ, ಕಿಣ್ವ, 25 ಡಿಗ್ರಿ","apple",{"T":25,"pH":6}]
],
i18n:{
 en:{
  "sw.i.saliva":"You chew bread. Saliva is at {T} °C (degrees Celsius) and pH {ph}.","sw.i.detergent":"Clothes are washed with biological powder in water at {T} °C (degrees Celsius) and pH {ph}.","sw.i.apple":"A cut apple sits out at {T} °C (degrees Celsius); its juice has pH {ph}.","sw.i.fever":"A person with a fever: the body is at {T} °C (degrees Celsius), blood pH {ph}.","sw.phNote":"(<b>pH</b> says how acidic: 7 is neutral, below 7 is acid like lemon, above 7 is basic like soap.)","sw.enzF":"An <b>enzyme</b> is a protein helper that speeds up a reaction. The body has thousands. Each has a pocket that fits only its own <b>substrate</b> (the thing it works on) like a key in a lock.","sw.enz":"An <b>enzyme</b> is a protein helper that speeds up a reaction. Here it is {enz}. Its pocket fits only its <b>substrate</b> (the thing it works on: {sub}) like a key in a lock.","sw.best":"This enzyme works best at {To} °C. At {T} °C it works at <b>{t} %</b> of its best.","sw.st.cold":"Too cold: the molecules move slowly, so it works slower.","sw.st.opt":"That is close to its best temperature.","sw.st.hot":"Too hot: the pocket starts to bend out of shape (<b>denaturing</b>).","sw.st.dead":"It is <b>denatured</b>: the pocket has lost its shape for good, and cooling will not fix it.","sw.ph":"Its best pH is {Po}. At pH {ph} it works at {p} %. Together: {p} % of {t} % = <b>{A} % activity</b>.","sw.stop":"The enzyme has stopped.","sw.e.saliva":"Amylase turns starch into sugar: that is why bread tastes sweet if you chew it long.","sw.e.detergent":"Protease breaks up protein stains. A very hot wash would denature it.","sw.e.apple":"Lemon juice (lower pH) or the fridge (cold) slows the enzyme, so the apple stays white longer.","sw.e.fever":"A high fever slows some body enzymes and can be dangerous: see a doctor.","sw.try":"Try it: move the temperature slider and watch the dot on the green temperature curve. Above {top} °C it falls to 0.",
  "t5":"Nature: almost all enzymes are proteins (a few are RNA, ribozymes). Catalytic cycle: E + S → ES complex → EP → E + P; the enzyme lowers the activation energy and comes out unchanged. Six classes: oxidoreductases, transferases, hydrolases, lyases, isomerases and ligases.",
  "t6":"Co-factors: many enzymes need a non-protein part. Prosthetic groups are tightly bound (haem in peroxidase and catalase), coenzymes bind loosely (NAD and NADP contain the vitamin niacin), and metal ions such as Zn²⁺ help carboxypeptidase. Apoenzyme + co-factor = holoenzyme. Rate rises with substrate concentration up to Vₘₐₓ; Kₘ is the substrate concentration at half Vₘₐₓ. A competitive inhibitor (malonate for succinic dehydrogenase) looks like the substrate and blocks the active site.",
  "q5":"An enzyme {d}. To which class does it belong?",
  "s5a":"Look at what happens to the bonds or groups",
  "ed.ox":"moves hydrogen or electrons from one substrate to another (oxidation-reduction)",
  "ed.tr":"moves a group such as a phosphate from one molecule to another",
  "ed.hy":"breaks a bond by adding water (amylase on starch)",
  "ed.ly":"removes a group without water, leaving a double bond",
  "ed.is":"turns a molecule into its isomer (glucose phosphate to fructose phosphate)",
  "ed.li":"joins two molecules using ATP (DNA ligase)",
  "es.ox":"electrons move → oxidoreductase",
  "es.tr":"a group is transferred → transferase",
  "es.hy":"water splits the bond → hydrolase",
  "es.ly":"a group leaves and a double bond forms → lyase",
  "es.is":"same atoms, new arrangement → isomerase",
  "es.li":"two molecules joined with ATP → ligase",
  "en.ox":"oxidoreductase (dehydrogenase)",
  "en.tr":"transferase",
  "en.hy":"hydrolase",
  "en.ly":"lyase",
  "en.is":"isomerase",
  "en.li":"ligase",
  "q6":"An enzyme has Vₘₐₓ = {v} units and Kₘ = {k} mM. What is the rate when the substrate concentration is {s} mM?",
  "s6a":"rate = Vₘₐₓ × S ÷ (Kₘ + S)",
  "a6":"{x} units",
  "name":"Enzymes: Temperature & pH",
  "fsub":"enzyme + substrate → complex → enzyme + products; fastest at the optimum, stops when denatured",
  "idea":"An enzyme is a protein that speeds up a reaction. Its active site fits one substrate like a key in a lock; heat or the wrong pH changes that shape.",
  "p.T":"temperature","p.pH":"pH",
  "ex.saliva":"🧪 Saliva digesting starch","ex.detergent":"🧺 Enzymes in washing powder","ex.apple":"🍎 Cut apple turning brown","ex.fever":"🤒 Fever and body enzymes",
  "saliva.enz":"amylase","saliva.sub":"starch",
  "detergent.enz":"protease","detergent.sub":"protein stains",
  "apple.enz":"the browning enzyme (oxidase)","apple.sub":"phenols in the fruit",
  "fever.enz":"body enzymes","fever.sub":"their own substrates",
  "v.opt":"best (optimum)","v.fT":"temperature factor","v.fP":"pH factor","v.A":"activity","v.st":"state",
  "st.cold":"too cold: slow","st.opt":"near the optimum","st.hot":"denaturing","st.dead":"denatured","st.shape":"wrong pH: poor fit",
  "t1":"At {T} °C the enzyme works at {fT} % of its best, and at pH {ph} at {fP} %: activity {A} %.",
  "t2.cold":"Below {to} °C the molecules move slowly, so fewer substrates reach the active site; warming speeds it up.",
  "t2.opt":"Near {to} °C, the optimum: the active site has the right shape and collisions are frequent.",
  "t2.hot":"Above {to} °C the active site starts to change shape (denaturing), so activity falls fast.",
  "t2.dead":"The enzyme is denatured: its active site has lost its shape, and cooling it will not bring it back.",
  "t3.saliva":"Ask: why does a piece of bread or chapati taste sweet if you chew it for a long time?",
  "t3.detergent":"Biological washing powders work best at about 30–40 °C; a very hot wash denatures their enzymes.",
  "t3.apple":"Lemon juice (low pH) or the fridge (cold) slows the enzyme, so cut apple stays white for longer.",
  "t3.fever":"A fever of 40 °C slows some body enzymes; very high fevers are dangerous, so doctors bring the temperature down.",
  "t4":"Lock and key: only the substrate ({sub}) fits the active site of {enz}.",
  "c.enz":"enzyme","c.sub":"substrate","c.site":"active site","c.xT":"temperature °C","c.y":"activity %","c.opt":"optimum",
  "q1":"On the board: {T} °C and pH {ph}. This enzyme works best at {to} °C and pH {po}. What is its activity? (Use the board's model.)",
  "s1a":"Temperature: {T} °C against the best {to} °C → {f} %",
  "s1b":"pH: {ph} against the best {po} → {f} %",
  "a1":"{A} % of its best ({st})",
  "q2":"Below the optimum, the rate roughly doubles for every 10 °C rise. Starch takes {x} minutes to disappear at 20 °C. About how long at {t2} °C?",
  "s2a":"{t2} − 20 = {d} °C → the rate doubles {k} time(s)",
  "s2b":"{x} ÷ {f} = {y} minutes",
  "a2":"about {y} minutes",
  "q3":"Time for the starch to disappear at each temperature: {list}. Which temperature is closest to the optimum?",
  "s3a":"Shortest time = fastest reaction = most active enzyme",
  "s3b":"The shortest time is at {T} °C (“—” means it never finished: denatured)",
  "a3":"about {T} °C",
  "q4":"At pH {p1} the starch disappeared in {t1} s; at pH {p2} it took {t2} s. Work out rate = 1000 ÷ time for each. Which pH is nearer the optimum?",
  "a4":"pH {p}: about {k} times faster, so nearer the optimum"
 },
 es:{
  "sw.i.saliva":"Masticas pan. La saliva está a {T} °C (grados Celsius) y tiene pH {ph}.","sw.i.detergent":"La ropa se lava con detergente biológico en agua a {T} °C (grados Celsius) y pH {ph}.","sw.i.apple":"Una manzana cortada está al aire a {T} °C (grados Celsius); su jugo tiene pH {ph}.","sw.i.fever":"Una persona con fiebre: el cuerpo está a {T} °C (grados Celsius) y la sangre tiene pH {ph}.","sw.phNote":"(El <b>pH</b> dice cuán ácido es algo: 7 es neutro, menos de 7 es ácido como el limón y más de 7 es básico como el jabón).","sw.enzF":"Una <b>enzima</b> es una proteína ayudante que acelera una reacción. El cuerpo tiene miles. Cada una tiene un hueco donde solo encaja su propio <b>sustrato</b> (aquello sobre lo que trabaja), como una llave en su cerradura.","sw.enz":"Una <b>enzima</b> es una proteína ayudante que acelera una reacción. Aquí es {enz}. En su hueco solo encaja su <b>sustrato</b> (aquello sobre lo que trabaja: {sub}), como una llave en su cerradura.","sw.best":"Esta enzima trabaja mejor a {To} °C. A {T} °C trabaja al <b>{t} %</b> de su máximo.","sw.st.cold":"Demasiado frío: las moléculas se mueven despacio, así que trabaja más lento.","sw.st.opt":"Eso está cerca de su mejor temperatura.","sw.st.hot":"Demasiado calor: el hueco empieza a deformarse (se está <b>desnaturalizando</b>).","sw.st.dead":"Está <b>desnaturalizada</b>: el hueco perdió su forma para siempre y enfriarla no lo arregla.","sw.ph":"Su mejor pH es {Po}. A pH {ph} trabaja al {p} %. En total: el {p} % del {t} % = <b>{A} % de actividad</b>.","sw.stop":"La enzima se ha detenido.","sw.e.saliva":"La amilasa convierte el almidón en azúcar: por eso el pan sabe dulce si lo masticas mucho rato.","sw.e.detergent":"La proteasa rompe las manchas de proteína. Un lavado muy caliente la desnaturalizaría.","sw.e.apple":"El jugo de limón (pH más bajo) o el refrigerador (frío) frenan la enzima, así que la manzana se mantiene blanca más tiempo.","sw.e.fever":"Una fiebre alta frena algunas enzimas del cuerpo y puede ser peligrosa: consulta a un médico.","sw.try":"Pruébalo: mueve el control de temperatura y mira el punto en la curva verde de temperatura. Por encima de {top} °C baja a 0.",
  "t5":"Naturaleza: casi todas las enzimas son proteínas (unas pocas son ARN, ribozimas). Ciclo catalítico: E + S → complejo ES → EP → E + P; la enzima baja la energía de activación y sale sin cambios. Seis clases: oxidorreductasas, transferasas, hidrolasas, liasas, isomerasas y ligasas.",
  "t6":"Cofactores: muchas enzimas necesitan una parte no proteica. Los grupos prostéticos están muy unidos (hemo en la peroxidasa y la catalasa), las coenzimas se unen débilmente (NAD y NADP contienen la vitamina niacina) y los iones metálicos como el Zn²⁺ ayudan a la carboxipeptidasa. Apoenzima + cofactor = holoenzima. La velocidad sube con la concentración de sustrato hasta Vₘₐₓ; Kₘ es la concentración de sustrato a la mitad de Vₘₐₓ. Un inhibidor competitivo (malonato para la succinato deshidrogenasa) se parece al sustrato y bloquea el sitio activo.",
  "q5":"Una enzima {d}. ¿A qué clase pertenece?",
  "s5a":"Mira qué les pasa a los enlaces o a los grupos",
  "ed.ox":"pasa hidrógeno o electrones de un sustrato a otro (oxidación-reducción)",
  "ed.tr":"pasa un grupo, como un fosfato, de una molécula a otra",
  "ed.hy":"rompe un enlace añadiendo agua (amilasa sobre el almidón)",
  "ed.ly":"quita un grupo sin agua y deja un doble enlace",
  "ed.is":"convierte una molécula en su isómero (glucosa fosfato en fructosa fosfato)",
  "ed.li":"une dos moléculas usando ATP (ADN ligasa)",
  "es.ox":"se mueven electrones → oxidorreductasa",
  "es.tr":"se transfiere un grupo → transferasa",
  "es.hy":"el agua rompe el enlace → hidrolasa",
  "es.ly":"sale un grupo y se forma un doble enlace → liasa",
  "es.is":"mismos átomos, nueva disposición → isomerasa",
  "es.li":"dos moléculas unidas con ATP → ligasa",
  "en.ox":"oxidorreductasa (deshidrogenasa)",
  "en.tr":"transferasa",
  "en.hy":"hidrolasa",
  "en.ly":"liasa",
  "en.is":"isomerasa",
  "en.li":"ligasa",
  "q6":"Una enzima tiene Vₘₐₓ = {v} unidades y Kₘ = {k} mM. ¿Cuál es la velocidad con una concentración de sustrato de {s} mM?",
  "s6a":"velocidad = Vₘₐₓ × S ÷ (Kₘ + S)",
  "a6":"{x} unidades",
  "name":"Enzimas: temperatura y pH",
  "fsub":"enzima + sustrato → complejo → enzima + productos; máxima en el óptimo, se detiene al desnaturalizarse",
  "idea":"Una enzima es una proteína que acelera una reacción. Su sitio activo encaja con un sustrato como una llave en su cerradura; el calor o un pH inadecuado cambian esa forma.",
  "p.T":"temperatura","p.pH":"pH",
  "ex.saliva":"🧪 La saliva digiere el almidón","ex.detergent":"🧺 Enzimas del detergente","ex.apple":"🍎 Manzana cortada que se oscurece","ex.fever":"🤒 La fiebre y las enzimas",
  "saliva.enz":"la amilasa","saliva.sub":"almidón",
  "detergent.enz":"la proteasa","detergent.sub":"manchas de proteína",
  "apple.enz":"la enzima del oscurecimiento (oxidasa)","apple.sub":"fenoles de la fruta",
  "fever.enz":"las enzimas del cuerpo","fever.sub":"sus propios sustratos",
  "v.opt":"óptimo","v.fT":"factor de temperatura","v.fP":"factor de pH","v.A":"actividad","v.st":"estado",
  "st.cold":"demasiado frío: lenta","st.opt":"cerca del óptimo","st.hot":"desnaturalizándose","st.dead":"desnaturalizada","st.shape":"pH inadecuado: encaje pobre",
  "t1":"A {T} °C la enzima trabaja al {fT} % de su máximo, y a pH {ph} al {fP} %: actividad {A} %.",
  "t2.cold":"Por debajo de {to} °C las moléculas se mueven despacio y llegan menos sustratos al sitio activo; al calentar se acelera.",
  "t2.opt":"Cerca de {to} °C, el óptimo: el sitio activo tiene la forma correcta y los choques son frecuentes.",
  "t2.hot":"Por encima de {to} °C el sitio activo empieza a cambiar de forma (se desnaturaliza) y la actividad cae rápido.",
  "t2.dead":"La enzima está desnaturalizada: su sitio activo perdió la forma y enfriarla no la recupera.",
  "t3.saliva":"Pregunta: ¿por qué un trozo de pan o de chapati sabe dulce si lo masticas mucho rato?",
  "t3.detergent":"Los detergentes biológicos funcionan mejor a unos 30–40 °C; un lavado muy caliente desnaturaliza sus enzimas.",
  "t3.apple":"El jugo de limón (pH bajo) o el refrigerador (frío) frenan la enzima, así que la manzana cortada tarda más en oscurecerse.",
  "t3.fever":"Una fiebre de 40 °C frena algunas enzimas del cuerpo; la fiebre muy alta es peligrosa, por eso los médicos la bajan.",
  "t4":"Llave y cerradura: solo el sustrato ({sub}) encaja en el sitio activo de {enz}.",
  "c.enz":"enzima","c.sub":"sustrato","c.site":"sitio activo","c.xT":"temperatura °C","c.y":"actividad %","c.opt":"óptimo",
  "q1":"En la pizarra: {T} °C y pH {ph}. Esta enzima trabaja mejor a {to} °C y pH {po}. ¿Cuál es su actividad? (Usa el modelo de la pizarra.)",
  "s1a":"Temperatura: {T} °C frente al óptimo de {to} °C → {f} %",
  "s1b":"pH: {ph} frente al óptimo de {po} → {f} %",
  "a1":"{A} % de su máximo ({st})",
  "q2":"Por debajo del óptimo, la velocidad casi se duplica por cada 10 °C. El almidón tarda {x} minutos en desaparecer a 20 °C. ¿Cuánto tardará a {t2} °C?",
  "s2a":"{t2} − 20 = {d} °C → la velocidad se duplica {k} vez/veces",
  "s2b":"{x} ÷ {f} = {y} minutos",
  "a2":"unos {y} minutos",
  "q3":"Tiempo para que desaparezca el almidón a cada temperatura: {list}. ¿Qué temperatura está más cerca del óptimo?",
  "s3a":"Menor tiempo = reacción más rápida = enzima más activa",
  "s3b":"El menor tiempo es a {T} °C (“—” significa que nunca terminó: desnaturalizada)",
  "a3":"cerca de {T} °C",
  "q4":"A pH {p1} el almidón desapareció en {t1} s; a pH {p2} tardó {t2} s. Calcula velocidad = 1000 ÷ tiempo en cada caso. ¿Qué pH está más cerca del óptimo?",
  "a4":"pH {p}: unas {k} veces más rápido, así que está más cerca del óptimo"
 },
 hi:{
  "sw.i.saliva":"आप ब्रेड चबाते हैं। लार {T} °C (डिग्री सेल्सियस) पर है और उसका pH {ph} है।","sw.i.detergent":"कपड़े जैविक पाउडर से {T} °C (डिग्री सेल्सियस) और pH {ph} वाले पानी में धोए जाते हैं।","sw.i.apple":"एक कटा सेब {T} °C (डिग्री सेल्सियस) पर बाहर रखा है; उसके रस का pH {ph} है।","sw.i.fever":"बुखार वाला व्यक्ति: शरीर {T} °C (डिग्री सेल्सियस) पर है, रक्त का pH {ph} है।","sw.phNote":"(<b>pH</b> बताता है कि कोई चीज़ कितनी अम्लीय है: 7 उदासीन है, 7 से कम नींबू जैसा अम्ल है, 7 से ज़्यादा साबुन जैसा क्षारीय है।)","sw.enzF":"<b>एंजाइम</b> एक प्रोटीन सहायक है जो किसी अभिक्रिया को तेज़ करता है। शरीर में हज़ारों एंजाइम हैं। हर एक में एक खाँचा होता है जिसमें केवल उसका अपना <b>क्रियाधार</b> (जिस चीज़ पर वह काम करता है) फिट होता है, जैसे ताले में चाबी।","sw.enz":"<b>एंजाइम</b> एक प्रोटीन सहायक है जो किसी अभिक्रिया को तेज़ करता है। यहाँ यह {enz} है। इसके खाँचे में केवल इसका <b>क्रियाधार</b> (जिस चीज़ पर यह काम करता है: {sub}) फिट होता है, जैसे ताले में चाबी।","sw.best":"यह एंजाइम {To} °C पर सबसे अच्छा काम करता है। {T} °C पर यह अपनी सबसे अच्छी क्षमता का <b>{t} %</b> काम करता है।","sw.st.cold":"बहुत ठंडा: अणु धीरे चलते हैं, इसलिए यह धीमा काम करता है।","sw.st.opt":"यह इसके सबसे अच्छे तापमान के पास है।","sw.st.hot":"बहुत गर्म: खाँचा अपना आकार खोने लगता है (<b>विकृतीकरण</b>)।","sw.st.dead":"यह <b>विकृत</b> हो चुका है: खाँचे का आकार हमेशा के लिए बिगड़ गया है, ठंडा करने से भी ठीक नहीं होगा।","sw.ph":"इसका सबसे अच्छा pH {Po} है। pH {ph} पर यह {p} % काम करता है। दोनों मिलाकर: {t} % का {p} % = <b>{A} % सक्रियता</b>।","sw.stop":"एंजाइम रुक गया है।","sw.e.saliva":"एमाइलेज़ मंड को शर्करा में बदलता है: इसीलिए देर तक चबाने पर ब्रेड मीठी लगती है।","sw.e.detergent":"प्रोटिएज़ प्रोटीन के दाग तोड़ता है। बहुत गर्म पानी में धुलाई इसे विकृत कर देगी।","sw.e.apple":"नींबू का रस (कम pH) या फ्रिज (ठंडक) एंजाइम को धीमा करते हैं, इसलिए सेब देर तक सफ़ेद रहता है।","sw.e.fever":"तेज़ बुखार शरीर के कुछ एंजाइम धीमे कर देता है और खतरनाक हो सकता है: डॉक्टर को दिखाइए।","sw.try":"करके देखिए: तापमान का स्लाइडर खिसकाइए और हरे तापमान वक्र पर बिंदु को देखिए। {top} °C से ऊपर यह 0 पर गिर जाता है।",
  "t5":"प्रकृति: लगभग सभी एंज़ाइम प्रोटीन हैं (कुछ आर.एन.ए. हैं, राइबोज़ाइम)। उत्प्रेरक चक्र: E + S → ES सम्मिश्र → EP → E + P; एंज़ाइम सक्रियण ऊर्जा घटाता है और अपरिवर्तित निकलता है। छह वर्ग: ऑक्सीडोरिडक्टेज़, ट्रांसफ़रेज़, हाइड्रोलेज़, लाइएज़, आइसोमरेज़ और लाइगेज़।",
  "t6":"सहकारक: अनेक एंज़ाइमों को एक अप्रोटीन भाग चाहिए। प्रोस्थेटिक समूह कसकर जुड़े होते हैं (पेरॉक्सिडेज़ और कैटालेज़ में हीम), सहएंज़ाइम ढीले जुड़ते हैं ( और  में विटामिन नियासिन होता है), और Zn²⁺ जैसे धातु आयन कार्बोक्सीपेप्टिडेज़ की सहायता करते हैं। एपोएंज़ाइम + सहकारक = होलोएंज़ाइम। अधःस्तर सांद्रता बढ़ने पर दर Vₘₐₓ तक बढ़ती है; Kₘ वह अधःस्तर सांद्रता है जिस पर दर Vₘₐₓ की आधी हो। स्पर्धी संदमक (सक्सिनिक डिहाइड्रोजिनेज़ के लिए मैलोनेट) अधःस्तर जैसा दिखता है और सक्रिय स्थल रोक देता है।",
  "q5":"एक एंज़ाइम {d}। यह किस वर्ग का है?",
  "s5a":"देखिए कि बंधों या समूहों के साथ क्या होता है",
  "ed.ox":"एक अधःस्तर से दूसरे में हाइड्रोजन या इलेक्ट्रॉन ले जाता है (ऑक्सीकरण-अपचयन)",
  "ed.tr":"फ़ॉस्फ़ेट जैसा समूह एक अणु से दूसरे में ले जाता है",
  "ed.hy":"जल जोड़कर बंध तोड़ता है (मंड पर एमाइलेज़)",
  "ed.ly":"बिना जल के एक समूह हटाता है और द्विबंध छोड़ता है",
  "ed.is":"अणु को उसके समावयवी में बदलता है (ग्लूकोज़ फ़ॉस्फ़ेट से फ़्रक्टोज़ फ़ॉस्फ़ेट)",
  "ed.li":"ए.टी.पी. से ऊर्जा लेकर दो अणु जोड़ता है (डी.एन.ए. लाइगेज़)",
  "es.ox":"इलेक्ट्रॉन हटते हैं → ऑक्सीडोरिडक्टेज़",
  "es.tr":"समूह स्थानांतरित → ट्रांसफ़रेज़",
  "es.hy":"जल बंध तोड़ता है → हाइड्रोलेज़",
  "es.ly":"समूह हटा, द्विबंध बना → लाइएज़",
  "es.is":"वही परमाणु, नई व्यवस्था → आइसोमरेज़",
  "es.li":"ए.टी.पी. से दो अणु जुड़े → लाइगेज़",
  "en.ox":"ऑक्सीडोरिडक्टेज़ (डिहाइड्रोजिनेज़)",
  "en.tr":"ट्रांसफ़रेज़",
  "en.hy":"हाइड्रोलेज़",
  "en.ly":"लाइएज़",
  "en.is":"आइसोमरेज़",
  "en.li":"लाइगेज़",
  "q6":"एक एंज़ाइम का Vₘₐₓ = {v} इकाई और Kₘ = {k} mM है। अधःस्तर सांद्रता {s} mM होने पर दर कितनी होगी?",
  "s6a":"दर = Vₘₐₓ × S ÷ (Kₘ + S)",
  "a6":"{x} इकाई",
  "name":"एंजाइम: तापमान और pH",
  "fsub":"एंजाइम + क्रियाधार → संकुल → एंजाइम + उत्पाद; इष्टतम पर सबसे तेज़, विकृत होने पर रुक जाता है",
  "idea":"एंजाइम एक प्रोटीन है जो अभिक्रिया को तेज़ करता है। उसका सक्रिय स्थल एक ही क्रियाधार पर ताले-चाबी की तरह बैठता है; ऊष्मा या गलत pH वह आकार बदल देते हैं।",
  "p.T":"तापमान","p.pH":"pH",
  "ex.saliva":"🧪 लार द्वारा मंड का पाचन","ex.detergent":"🧺 कपड़े धोने के पाउडर में एंजाइम","ex.apple":"🍎 कटा सेब भूरा होना","ex.fever":"🤒 बुखार और शरीर के एंजाइम",
  "saliva.enz":"एमाइलेज़","saliva.sub":"मंड (स्टार्च)",
  "detergent.enz":"प्रोटिएज़","detergent.sub":"प्रोटीन के दाग",
  "apple.enz":"भूरा करने वाला एंजाइम (ऑक्सीडेज़)","apple.sub":"फल के फ़ीनॉल",
  "fever.enz":"शरीर के एंजाइम","fever.sub":"उनके अपने क्रियाधार",
  "v.opt":"इष्टतम","v.fT":"तापमान का प्रभाव","v.fP":"pH का प्रभाव","v.A":"सक्रियता","v.st":"स्थिति",
  "st.cold":"बहुत ठंडा: धीमा","st.opt":"इष्टतम के पास","st.hot":"विकृत हो रहा है","st.dead":"विकृत (निष्क्रिय)","st.shape":"गलत pH: ठीक से नहीं बैठता",
  "t1":"{T} °C पर एंजाइम अपनी सर्वोत्तम क्षमता का {fT} % और pH {ph} पर {fP} % काम करता है: सक्रियता {A} %।",
  "t2.cold":"{to} °C से नीचे अणु धीरे चलते हैं, इसलिए कम क्रियाधार सक्रिय स्थल तक पहुँचते हैं; गर्म करने से गति बढ़ती है।",
  "t2.opt":"{to} °C के पास, यानी इष्टतम पर: सक्रिय स्थल का आकार सही है और टक्करें अधिक होती हैं।",
  "t2.hot":"{to} °C से ऊपर सक्रिय स्थल का आकार बदलने लगता है (विकृतीकरण), इसलिए सक्रियता तेज़ी से घटती है।",
  "t2.dead":"एंजाइम विकृत हो चुका है: सक्रिय स्थल का आकार नष्ट हो गया है, ठंडा करने से भी वह वापस नहीं आता।",
  "t3.saliva":"पूछिए: रोटी या ब्रेड को देर तक चबाने पर वह मीठी क्यों लगने लगती है?",
  "t3.detergent":"जैविक डिटर्जेंट लगभग 30–40 °C पर सबसे अच्छा काम करते हैं; बहुत गर्म पानी उनके एंजाइम को विकृत कर देता है।",
  "t3.apple":"नींबू का रस (कम pH) या फ्रिज (ठंडक) एंजाइम को धीमा करते हैं, इसलिए कटा सेब देर तक सफ़ेद रहता है।",
  "t3.fever":"40 °C का बुखार शरीर के कुछ एंजाइम धीमे कर देता है; बहुत तेज़ बुखार खतरनाक है, इसलिए डॉक्टर तापमान कम करते हैं।",
  "t4":"ताला-चाबी मॉडल: केवल क्रियाधार ({sub}) ही {enz} के सक्रिय स्थल में बैठता है।",
  "c.enz":"एंजाइम","c.sub":"क्रियाधार","c.site":"सक्रिय स्थल","c.xT":"तापमान °C","c.y":"सक्रियता %","c.opt":"इष्टतम",
  "q1":"बोर्ड पर: {T} °C और pH {ph}। यह एंजाइम {to} °C और pH {po} पर सबसे अच्छा काम करता है। इसकी सक्रियता क्या है? (बोर्ड का मॉडल लीजिए।)",
  "s1a":"तापमान: {T} °C, जबकि इष्टतम {to} °C → {f} %",
  "s1b":"pH: {ph}, जबकि इष्टतम {po} → {f} %",
  "a1":"सर्वोत्तम का {A} % ({st})",
  "q2":"इष्टतम से नीचे, हर 10 °C बढ़ने पर दर लगभग दोगुनी हो जाती है। 20 °C पर मंड {x} मिनट में गायब होता है। {t2} °C पर लगभग कितना समय लगेगा?",
  "s2a":"{t2} − 20 = {d} °C → दर {k} बार दोगुनी होती है",
  "s2b":"{x} ÷ {f} = {y} मिनट",
  "a2":"लगभग {y} मिनट",
  "q3":"हर तापमान पर मंड गायब होने का समय: {list}। कौन-सा तापमान इष्टतम के सबसे पास है?",
  "s3a":"सबसे कम समय = सबसे तेज़ अभिक्रिया = सबसे सक्रिय एंजाइम",
  "s3b":"सबसे कम समय {T} °C पर है (“—” का अर्थ है कभी पूरा नहीं हुआ: विकृत)",
  "a3":"लगभग {T} °C",
  "q4":"pH {p1} पर मंड {t1} s में गायब हुआ; pH {p2} पर {t2} s लगे। हर एक के लिए दर = 1000 ÷ समय निकालिए। कौन-सा pH इष्टतम के अधिक पास है?",
  "a4":"pH {p}: लगभग {k} गुना तेज़, इसलिए इष्टतम के अधिक पास"
 },
 te:{
  "sw.i.saliva":"మీరు బ్రెడ్ నములుతున్నారు. లాలాజలం {T} °C (డిగ్రీల సెల్సియస్) వద్ద ఉంది, దాని pH {ph}.","sw.i.detergent":"బట్టలను జీవ సబ్బు పొడితో {T} °C (డిగ్రీల సెల్సియస్), pH {ph} ఉన్న నీటిలో ఉతుకుతారు.","sw.i.apple":"కోసిన ఆపిల్ {T} °C (డిగ్రీల సెల్సియస్) వద్ద బయట ఉంది; దాని రసం pH {ph}.","sw.i.fever":"జ్వరం ఉన్న వ్యక్తి: శరీరం {T} °C (డిగ్రీల సెల్సియస్) వద్ద ఉంది, రక్తం pH {ph}.","sw.phNote":"(<b>pH</b> ఏదైనా ఎంత ఆమ్లంగా ఉందో చెబుతుంది: 7 తటస్థం, 7 కంటే తక్కువ నిమ్మలా ఆమ్లం, 7 కంటే ఎక్కువ సబ్బులా క్షారం.)","sw.enzF":"<b>ఎంజైము</b> ఒక చర్యను వేగవంతం చేసే ప్రోటీన్ సహాయకం. శరీరంలో వేలాది ఎంజైములు ఉన్నాయి. ప్రతిదానికీ ఒక గుంట ఉంటుంది, అందులో దాని సొంత <b>అధస్థ పదార్థం</b> (అది పని చేసే వస్తువు) మాత్రమే సరిపోతుంది, తాళంలో తాళంచెవిలా.","sw.enz":"<b>ఎంజైము</b> ఒక చర్యను వేగవంతం చేసే ప్రోటీన్ సహాయకం. ఇక్కడ అది {enz}. దాని గుంటలో దాని <b>అధస్థ పదార్థం</b> (అది పని చేసే వస్తువు: {sub}) మాత్రమే సరిపోతుంది, తాళంలో తాళంచెవిలా.","sw.best":"ఈ ఎంజైము {To} °C వద్ద బాగా పని చేస్తుంది. {T} °C వద్ద అది తన ఉత్తమ స్థాయిలో <b>{t} %</b> పని చేస్తుంది.","sw.st.cold":"చాలా చల్లగా ఉంది: అణువులు నెమ్మదిగా కదులుతాయి, కాబట్టి అది నెమ్మదిగా పని చేస్తుంది.","sw.st.opt":"ఇది దాని ఉత్తమ ఉష్ణోగ్రతకు దగ్గరగా ఉంది.","sw.st.hot":"చాలా వేడిగా ఉంది: గుంట ఆకారం వంగిపోవడం మొదలవుతుంది (<b>స్వభావం కోల్పోవడం</b>).","sw.st.dead":"అది <b>స్వభావం కోల్పోయింది</b>: గుంట ఆకారం శాశ్వతంగా పోయింది, చల్లబరిచినా బాగుపడదు.","sw.ph":"దాని ఉత్తమ pH {Po}. pH {ph} వద్ద అది {p} % పని చేస్తుంది. రెండూ కలిపి: {t} % లో {p} % = <b>{A} % చర్యాశీలత</b>.","sw.stop":"ఎంజైము ఆగిపోయింది.","sw.e.saliva":"అమైలేజ్ పిండిపదార్థాన్ని చక్కెరగా మారుస్తుంది: అందుకే బ్రెడ్‌ను చాలాసేపు నమిలితే తియ్యగా అనిపిస్తుంది.","sw.e.detergent":"ప్రోటియేజ్ ప్రోటీన్ మరకలను విడగొడుతుంది. చాలా వేడి నీటిలో ఉతికితే దాని స్వభావం పోతుంది.","sw.e.apple":"నిమ్మరసం (తక్కువ pH) లేదా ఫ్రిజ్ (చల్లదనం) ఎంజైమును నెమ్మది చేస్తాయి, కాబట్టి ఆపిల్ ఎక్కువసేపు తెల్లగా ఉంటుంది.","sw.e.fever":"ఎక్కువ జ్వరం కొన్ని శరీర ఎంజైములను నెమ్మది చేస్తుంది, అది ప్రమాదకరం కావచ్చు: వైద్యుడిని కలవండి.","sw.try":"ప్రయత్నించండి: ఉష్ణోగ్రత స్లైడర్‌ను కదిలించి, ఆకుపచ్చ ఉష్ణోగ్రత వక్రంపై చుక్కను చూడండి. {top} °C పైన అది 0 కి పడిపోతుంది.",
  "t5":"స్వభావం: దాదాపు అన్ని ఎంజైమ్‌లు ప్రోటీన్లు (కొన్ని ఆర్.ఎన్.ఏ., రైబోజైమ్‌లు). ఉత్ప్రేరక చక్రం: E + S → ES సంక్లిష్టం → EP → E + P; ఎంజైమ్ ఉత్తేజిత శక్తిని తగ్గిస్తుంది, మార్పు లేకుండా బయటికి వస్తుంది. ఆరు తరగతులు: ఆక్సిడోరిడక్టేజ్‌లు, ట్రాన్స్‌ఫరేజ్‌లు, హైడ్రోలేజ్‌లు, లయేజ్‌లు, ఐసోమరేజ్‌లు, లైగేజ్‌లు.",
  "t6":"సహకారకాలు: చాలా ఎంజైమ్‌లకు ప్రోటీన్ కాని భాగం అవసరం. ప్రోస్థెటిక్ సమూహాలు గట్టిగా అతుక్కుంటాయి (పెరాక్సిడేజ్, కేటలేజ్‌లో హీమ్), సహ ఎంజైమ్‌లు వదులుగా బంధిస్తాయి (, లో నియాసిన్ విటమిన్ ఉంటుంది), Zn²⁺ వంటి లోహ అయాన్లు కార్బాక్సిపెప్టిడేజ్‌కు సహాయపడతాయి. అపోఎంజైమ్ + సహకారకం = హోలోఎంజైమ్. అధఃస్తర గాఢత పెరిగే కొద్దీ వేగం Vₘₐₓ వరకు పెరుగుతుంది; Kₘ అంటే వేగం Vₘₐₓలో సగం ఉండే అధఃస్తర గాఢత. పోటీ నిరోధకం (సక్సినిక్ డీహైడ్రోజినేజ్‌కు మలోనేట్) అధఃస్తరంలా ఉండి క్రియాశీల స్థానాన్ని అడ్డుకుంటుంది.",
  "q5":"ఒక ఎంజైమ్ {d}. ఇది ఏ తరగతికి చెందుతుంది?",
  "s5a":"బంధాలు లేదా సమూహాలకు ఏమి జరుగుతుందో చూడండి",
  "ed.ox":"ఒక అధఃస్తరం నుండి మరొకదానికి హైడ్రోజన్ లేదా ఎలక్ట్రాన్లను తరలిస్తుంది (ఆక్సీకరణ-క్షయకరణ)",
  "ed.tr":"ఫాస్ఫేట్ వంటి సమూహాన్ని ఒక అణువు నుండి మరొకదానికి తరలిస్తుంది",
  "ed.hy":"నీటిని కలిపి బంధాన్ని విడగొడుతుంది (పిండిపదార్థంపై అమైలేజ్)",
  "ed.ly":"నీరు లేకుండా ఒక సమూహాన్ని తొలగించి ద్విబంధాన్ని మిగులుస్తుంది",
  "ed.is":"అణువును దాని సాదృశ్యంగా మారుస్తుంది (గ్లూకోజ్ ఫాస్ఫేట్‌ను ఫ్రక్టోజ్ ఫాస్ఫేట్‌గా)",
  "ed.li":"ఏ.టి.పి. వాడి రెండు అణువులను కలుపుతుంది (డి.ఎన్.ఏ. లైగేజ్)",
  "es.ox":"ఎలక్ట్రాన్లు కదులుతాయి → ఆక్సిడోరిడక్టేజ్",
  "es.tr":"సమూహం బదిలీ → ట్రాన్స్‌ఫరేజ్",
  "es.hy":"నీరు బంధాన్ని విడగొడుతుంది → హైడ్రోలేజ్",
  "es.ly":"సమూహం పోయి ద్విబంధం → లయేజ్",
  "es.is":"అవే పరమాణువులు, కొత్త అమరిక → ఐసోమరేజ్",
  "es.li":"ఏ.టి.పి.తో రెండు అణువుల కలయిక → లైగేజ్",
  "en.ox":"ఆక్సిడోరిడక్టేజ్ (డీహైడ్రోజినేజ్)",
  "en.tr":"ట్రాన్స్‌ఫరేజ్",
  "en.hy":"హైడ్రోలేజ్",
  "en.ly":"లయేజ్",
  "en.is":"ఐసోమరేజ్",
  "en.li":"లైగేజ్",
  "q6":"ఒక ఎంజైమ్‌కు Vₘₐₓ = {v} ప్రమాణాలు, Kₘ = {k} mM. అధఃస్తర గాఢత {s} mM ఉన్నప్పుడు వేగం ఎంత?",
  "s6a":"వేగం = Vₘₐₓ × S ÷ (Kₘ + S)",
  "a6":"{x} ప్రమాణాలు",
  "name":"ఎంజైములు: ఉష్ణోగ్రత, pH",
  "fsub":"ఎంజైము + అధస్థ పదార్థం → సంక్లిష్టం → ఎంజైము + ఉత్పన్నాలు; అనుకూలతమ స్థాయిలో అత్యంత వేగం, స్వభావం కోల్పోతే ఆగిపోతుంది",
  "idea":"ఎంజైము చర్యను వేగవంతం చేసే ప్రోటీను. దాని క్రియాశీల స్థానం ఒకే అధస్థ పదార్థానికి తాళం-చెవిలా సరిపోతుంది; వేడి లేదా తప్పు pH ఆ ఆకారాన్ని మారుస్తాయి.",
  "p.T":"ఉష్ణోగ్రత","p.pH":"pH",
  "ex.saliva":"🧪 లాలాజలం పిండిపదార్థాన్ని జీర్ణం చేయడం","ex.detergent":"🧺 సబ్బు పొడిలో ఎంజైములు","ex.apple":"🍎 కోసిన ఆపిల్ గోధుమ రంగుకు మారడం","ex.fever":"🤒 జ్వరం, శరీర ఎంజైములు",
  "saliva.enz":"అమైలేజ్","saliva.sub":"పిండిపదార్థం",
  "detergent.enz":"ప్రోటియేజ్","detergent.sub":"ప్రోటీన్ మరకలు",
  "apple.enz":"గోధుమ రంగు తెచ్చే ఎంజైము (ఆక్సిడేజ్)","apple.sub":"పండులోని ఫినాల్‌లు",
  "fever.enz":"శరీర ఎంజైములు","fever.sub":"వాటి సొంత అధస్థ పదార్థాలు",
  "v.opt":"అనుకూలతమ స్థాయి","v.fT":"ఉష్ణోగ్రత ప్రభావం","v.fP":"pH ప్రభావం","v.A":"చర్యాశీలత","v.st":"స్థితి",
  "st.cold":"చల్లగా: నెమ్మది","st.opt":"అనుకూలతమ స్థాయి దగ్గర","st.hot":"స్వభావం కోల్పోతోంది","st.dead":"స్వభావం కోల్పోయింది","st.shape":"తప్పు pH: సరిగా సరిపోదు",
  "t1":"{T} °C వద్ద ఎంజైము తన ఉత్తమ స్థాయిలో {fT} %, pH {ph} వద్ద {fP} % పని చేస్తుంది: చర్యాశీలత {A} %.",
  "t2.cold":"{to} °C కంటే తక్కువలో అణువులు నెమ్మదిగా కదులుతాయి, కాబట్టి తక్కువ అధస్థ పదార్థాలు క్రియాశీల స్థానాన్ని చేరుతాయి; వేడి చేస్తే వేగం పెరుగుతుంది.",
  "t2.opt":"{to} °C దగ్గర, అంటే అనుకూలతమ స్థాయిలో: క్రియాశీల స్థానం సరైన ఆకారంలో ఉంది, ఢీకొనడాలు ఎక్కువ.",
  "t2.hot":"{to} °C పైన క్రియాశీల స్థానం ఆకారం మారడం మొదలవుతుంది (స్వభావం కోల్పోవడం), కాబట్టి చర్యాశీలత వేగంగా తగ్గుతుంది.",
  "t2.dead":"ఎంజైము స్వభావం కోల్పోయింది: క్రియాశీల స్థానం ఆకారం పోయింది, చల్లబరిచినా తిరిగి రాదు.",
  "t3.saliva":"అడగండి: రొట్టె లేదా చపాతీని చాలాసేపు నమిలితే తియ్యగా ఎందుకు అనిపిస్తుంది?",
  "t3.detergent":"జీవ డిటర్జెంట్లు సుమారు 30–40 °C వద్ద బాగా పని చేస్తాయి; చాలా వేడి నీరు వాటి ఎంజైముల స్వభావాన్ని పోగొడుతుంది.",
  "t3.apple":"నిమ్మరసం (తక్కువ pH) లేదా ఫ్రిజ్ (చల్లదనం) ఎంజైమును నెమ్మది చేస్తాయి, కాబట్టి కోసిన ఆపిల్ ఎక్కువసేపు తెల్లగా ఉంటుంది.",
  "t3.fever":"40 °C జ్వరం కొన్ని శరీర ఎంజైములను నెమ్మది చేస్తుంది; చాలా ఎక్కువ జ్వరం ప్రమాదకరం, అందుకే వైద్యులు ఉష్ణోగ్రతను తగ్గిస్తారు.",
  "t4":"తాళం-చెవి నమూనా: అధస్థ పదార్థం ({sub}) మాత్రమే {enz} యొక్క క్రియాశీల స్థానంలో సరిపోతుంది.",
  "c.enz":"ఎంజైము","c.sub":"అధస్థ పదార్థం","c.site":"క్రియాశీల స్థానం","c.xT":"ఉష్ణోగ్రత °C","c.y":"చర్యాశీలత %","c.opt":"అనుకూలతమ",
  "q1":"బోర్డుపై: {T} °C, pH {ph}. ఈ ఎంజైము {to} °C, pH {po} వద్ద ఉత్తమంగా పని చేస్తుంది. దాని చర్యాశీలత ఎంత? (బోర్డు నమూనా వాడండి.)",
  "s1a":"ఉష్ణోగ్రత: {T} °C, ఉత్తమం {to} °C → {f} %",
  "s1b":"pH: {ph}, ఉత్తమం {po} → {f} %",
  "a1":"ఉత్తమ స్థాయిలో {A} % ({st})",
  "q2":"అనుకూలతమ స్థాయి కంటే తక్కువలో, ప్రతి 10 °C పెరుగుదలకు రేటు సుమారు రెట్టింపు అవుతుంది. 20 °C వద్ద పిండిపదార్థం {x} నిమిషాల్లో మాయమవుతుంది. {t2} °C వద్ద సుమారు ఎంత సమయం?",
  "s2a":"{t2} − 20 = {d} °C → రేటు {k} సార్లు రెట్టింపు",
  "s2b":"{x} ÷ {f} = {y} నిమిషాలు",
  "a2":"సుమారు {y} నిమిషాలు",
  "q3":"ప్రతి ఉష్ణోగ్రత వద్ద పిండిపదార్థం మాయమయ్యే సమయం: {list}. ఏ ఉష్ణోగ్రత అనుకూలతమ స్థాయికి దగ్గరగా ఉంది?",
  "s3a":"తక్కువ సమయం = వేగమైన చర్య = అత్యంత చురుకైన ఎంజైము",
  "s3b":"తక్కువ సమయం {T} °C వద్ద (“—” అంటే ఎప్పటికీ పూర్తి కాలేదు: స్వభావం కోల్పోయింది)",
  "a3":"సుమారు {T} °C",
  "q4":"pH {p1} వద్ద పిండిపదార్థం {t1} s లో మాయమైంది; pH {p2} వద్ద {t2} s పట్టింది. ప్రతిదానికీ రేటు = 1000 ÷ సమయం లెక్కించండి. ఏ pH అనుకూలతమ స్థాయికి దగ్గర?",
  "a4":"pH {p}: సుమారు {k} రెట్లు వేగం, కాబట్టి అనుకూలతమ స్థాయికి దగ్గర"
 },
 ta:{
  "sw.i.saliva":"நீங்கள் ரொட்டியை மெல்லுகிறீர்கள். உமிழ்நீரின் வெப்பநிலை {T} °C (டிகிரி செல்சியஸ்), அதன் pH {ph}.","sw.i.detergent":"துணிகள் உயிரியல் சலவைத் தூளுடன் நீரில் துவைக்கப்படுகின்றன; நீரின் வெப்பநிலை {T} °C (டிகிரி செல்சியஸ்), pH {ph}.","sw.i.apple":"வெட்டிய ஆப்பிள் வெளியே வைக்கப்பட்டுள்ளது; வெப்பநிலை {T} °C (டிகிரி செல்சியஸ்), அதன் சாற்றின் pH {ph}.","sw.i.fever":"காய்ச்சல் உள்ள ஒருவர்: உடல் வெப்பநிலை {T} °C (டிகிரி செல்சியஸ்), இரத்தத்தின் pH {ph}.","sw.phNote":"(<b>pH</b> ஒன்று எவ்வளவு அமிலத்தன்மை கொண்டது என்று சொல்கிறது: 7 நடுநிலை, 7 க்குக் கீழே எலுமிச்சை போல அமிலம், 7 க்கு மேல் சோப்பு போலக் காரம்.)","sw.enzF":"<b>நொதி</b> என்பது ஒரு வினையை வேகப்படுத்தும் புரத உதவியாளர். உடலில் ஆயிரக்கணக்கான நொதிகள் உள்ளன. ஒவ்வொன்றிலும் ஒரு குழி உண்டு; அதில் அதன் சொந்த <b>வினைபடு பொருள்</b> (அது வேலை செய்யும் பொருள்) மட்டுமே பொருந்தும், பூட்டில் சாவி போல.","sw.enz":"<b>நொதி</b> என்பது ஒரு வினையை வேகப்படுத்தும் புரத உதவியாளர். இங்கே அது: {enz}. அதன் குழியில் அதன் <b>வினைபடு பொருள்</b> (அது வேலை செய்யும் பொருள்: {sub}) மட்டுமே பொருந்தும், பூட்டில் சாவி போல.","sw.best":"இந்த நொதி சிறப்பாக வேலை செய்யும் வெப்பநிலை {To} °C. வெப்பநிலை {T} °C ஆக இருக்கும்போது அது தன் சிறந்த அளவில் <b>{t} %</b> வேலை செய்கிறது.","sw.st.cold":"மிகக் குளிர்: மூலக்கூறுகள் மெதுவாக நகர்கின்றன, எனவே அது மெதுவாக வேலை செய்கிறது.","sw.st.opt":"இது அதன் சிறந்த வெப்பநிலைக்கு அருகில் உள்ளது.","sw.st.hot":"மிகச் சூடு: குழி தன் வடிவத்தை இழக்கத் தொடங்குகிறது (<b>இயல்பிழத்தல்</b>).","sw.st.dead":"அது <b>இயல்பிழந்துவிட்டது</b>: குழி தன் வடிவத்தை நிரந்தரமாக இழந்தது, குளிர்வித்தாலும் சரியாகாது.","sw.ph":"அதன் சிறந்த pH: {Po}. pH {ph} ஆக இருக்கும்போது அது {p} % வேலை செய்கிறது. இரண்டும் சேர்ந்து: {t} % இல் {p} % = <b>{A} % செயல்திறன்</b>.","sw.stop":"நொதி நின்றுவிட்டது.","sw.e.saliva":"அமைலேஸ் ஸ்டார்ச்சைச் சர்க்கரையாக மாற்றுகிறது: அதனால்தான் ரொட்டியை நீண்ட நேரம் மென்றால் இனிக்கிறது.","sw.e.detergent":"புரோட்டியேஸ் புரதக் கறைகளை உடைக்கிறது. மிகச் சூடான நீரில் துவைத்தால் அது இயல்பிழந்துவிடும்.","sw.e.apple":"எலுமிச்சைச் சாறு (குறைந்த pH) அல்லது குளிர்சாதனப் பெட்டி (குளிர்) நொதியை மெதுவாக்குகிறது, எனவே ஆப்பிள் நீண்ட நேரம் வெண்மையாக இருக்கும்.","sw.e.fever":"அதிகக் காய்ச்சல் சில உடல் நொதிகளை மெதுவாக்குகிறது, அது ஆபத்தானதாக இருக்கலாம்: மருத்துவரைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: வெப்பநிலை நகர்த்தியை நகர்த்தி, பச்சை வெப்பநிலை வளைவில் உள்ள புள்ளியைப் பாருங்கள். வெப்பநிலை {top} °C ஐத் தாண்டினால் அது 0 ஆகிறது.",
  "t5":"இயல்பு: ஏறக்குறைய எல்லா நொதிகளும் புரதங்கள் (சில ஆர்.என்.ஏ., ரைபோசைம்கள்). வினைவேக சுழற்சி: E + S → ES கூட்டமைப்பு → EP → E + P; நொதி கிளர்வு ஆற்றலைக் குறைத்து மாறாமல் வெளிவருகிறது. ஆறு வகுப்புகள்: ஆக்சிடோரிடக்டேஸ்கள், டிரான்ஸ்ஃபரேஸ்கள், ஹைட்ரோலேஸ்கள், லையேஸ்கள், ஐசோமரேஸ்கள், லைகேஸ்கள்.",
  "t6":"துணைக் காரணிகள்: பல நொதிகளுக்குப் புரதமல்லாத பகுதி தேவை. புரோஸ்தெட்டிக் தொகுதிகள் இறுக்கமாக இணைந்தவை (பெராக்சிடேஸ், கேட்டலேஸில் ஹீம்), துணை நொதிகள் தளர்வாக இணைகின்றன (,  இல் நியாசின் வைட்டமின் உள்ளது), Zn²⁺ போன்ற உலோக அயனிகள் கார்பாக்சிபெப்டிடேஸுக்கு உதவுகின்றன. அபோநொதி + துணைக் காரணி = ஹோலோநொதி. தளப்பொருள் செறிவு கூடக் கூட வேகம் Vₘₐₓ வரை கூடுகிறது; Kₘ என்பது வேகம் Vₘₐₓ இன் பாதியாக இருக்கும் தளப்பொருள் செறிவு. போட்டித் தடுப்பான் (சக்சினிக் டிஹைட்ரோஜினேஸுக்கு மலோனேட்) தளப்பொருள் போல் இருந்து செயல்மையத்தை அடைக்கிறது.",
  "q5":"ஒரு நொதி {d}. இது எந்த வகுப்பைச் சேர்ந்தது?",
  "s5a":"பிணைப்புகளுக்கு அல்லது தொகுதிகளுக்கு என்ன நடக்கிறது எனப் பாருங்கள்",
  "ed.ox":"ஒரு தளப்பொருளிலிருந்து மற்றொன்றுக்கு ஹைட்ரஜன் அல்லது எலக்ட்ரான்களை நகர்த்துகிறது (ஆக்சிஜனேற்ற-ஒடுக்கம்)",
  "ed.tr":"பாஸ்பேட் போன்ற ஒரு தொகுதியை ஒரு மூலக்கூறிலிருந்து மற்றொன்றுக்கு நகர்த்துகிறது",
  "ed.hy":"நீரைச் சேர்த்துப் பிணைப்பை உடைக்கிறது (தரசத்தின் மீது அமைலேஸ்)",
  "ed.ly":"நீரின்றி ஒரு தொகுதியை நீக்கி இரட்டைப் பிணைப்பை விடுகிறது",
  "ed.is":"மூலக்கூறை அதன் மாற்றியமாக மாற்றுகிறது (குளுக்கோஸ் பாஸ்பேட்டை ஃப்ரக்டோஸ் பாஸ்பேட்டாக)",
  "ed.li":"ஏ.டி.பி. பயன்படுத்தி இரண்டு மூலக்கூறுகளை இணைக்கிறது (டி.என்.ஏ. லைகேஸ்)",
  "es.ox":"எலக்ட்ரான்கள் நகர்கின்றன → ஆக்சிடோரிடக்டேஸ்",
  "es.tr":"தொகுதி இடமாற்றம் → டிரான்ஸ்ஃபரேஸ்",
  "es.hy":"நீர் பிணைப்பை உடைக்கிறது → ஹைட்ரோலேஸ்",
  "es.ly":"தொகுதி நீங்கி இரட்டைப் பிணைப்பு → லையேஸ்",
  "es.is":"அதே அணுக்கள், புதிய அமைப்பு → ஐசோமரேஸ்",
  "es.li":"ஏ.டி.பி.யுடன் இரண்டு மூலக்கூறுகள் இணைவு → லைகேஸ்",
  "en.ox":"ஆக்சிடோரிடக்டேஸ் (டிஹைட்ரோஜினேஸ்)",
  "en.tr":"டிரான்ஸ்ஃபரேஸ்",
  "en.hy":"ஹைட்ரோலேஸ்",
  "en.ly":"லையேஸ்",
  "en.is":"ஐசோமரேஸ்",
  "en.li":"லைகேஸ்",
  "q6":"ஒரு நொதிக்கு Vₘₐₓ = {v} அலகுகள், Kₘ = {k} mM. தளப்பொருள் செறிவு {s} mM ஆக இருக்கும்போது வேகம் என்ன?",
  "s6a":"வேகம் = Vₘₐₓ × S ÷ (Kₘ + S)",
  "a6":"{x} அலகுகள்",
  "name":"நொதிகள்: வெப்பநிலை மற்றும் pH",
  "fsub":"நொதி + வினைபடு பொருள் → கூட்டமைப்பு → நொதி + விளைபொருள்கள்; உகந்த நிலையில் அதிக வேகம், இயல்பிழந்தால் நின்றுவிடும்",
  "idea":"நொதி என்பது வினையை வேகப்படுத்தும் ஒரு புரதம். அதன் செயல்படு தளம் ஒரே வினைபடு பொருளுக்குப் பூட்டும் சாவியும் போலப் பொருந்துகிறது; வெப்பம் அல்லது தவறான pH அந்த வடிவத்தை மாற்றுகிறது.",
  "p.T":"வெப்பநிலை","p.pH":"pH",
  "ex.saliva":"🧪 உமிழ்நீர் ஸ்டார்ச்சைச் செரித்தல்","ex.detergent":"🧺 சலவைத் தூளில் நொதிகள்","ex.apple":"🍎 வெட்டிய ஆப்பிள் பழுப்பாதல்","ex.fever":"🤒 காய்ச்சலும் உடல் நொதிகளும்",
  "saliva.enz":"அமைலேஸ்","saliva.sub":"ஸ்டார்ச்",
  "detergent.enz":"புரோட்டியேஸ்","detergent.sub":"புரதக் கறைகள்",
  "apple.enz":"பழுப்பாக்கும் நொதி (ஆக்சிடேஸ்)","apple.sub":"பழத்திலுள்ள ஃபீனால்கள்",
  "fever.enz":"உடல் நொதிகள்","fever.sub":"அவற்றின் சொந்த வினைபடு பொருள்கள்",
  "v.opt":"உகந்த நிலை","v.fT":"வெப்பநிலையின் விளைவு","v.fP":"pH இன் விளைவு","v.A":"செயல்திறன்","v.st":"நிலை",
  "st.cold":"குளிர்: மெதுவாக","st.opt":"உகந்த நிலைக்கு அருகில்","st.hot":"இயல்பிழந்து வருகிறது","st.dead":"இயல்பிழந்தது","st.shape":"தவறான pH: சரியாகப் பொருந்தாது",
  "t1":"{T} °C இல் நொதி தன் சிறந்த திறனில் {fT} %, pH {ph} இல் {fP} % செயல்படுகிறது: செயல்திறன் {A} %.",
  "t2.cold":"{to} °C க்குக் கீழே மூலக்கூறுகள் மெதுவாக நகர்கின்றன, எனவே குறைவான வினைபடு பொருள்களே செயல்படு தளத்தை அடைகின்றன; சூடாக்கினால் வேகம் கூடும்.",
  "t2.opt":"{to} °C அருகில், அதாவது உகந்த நிலையில்: செயல்படு தளம் சரியான வடிவில் உள்ளது, மோதல்கள் அதிகம்.",
  "t2.hot":"{to} °C க்கு மேல் செயல்படு தளத்தின் வடிவம் மாறத் தொடங்குகிறது (இயல்பிழத்தல்), எனவே செயல்திறன் வேகமாகக் குறைகிறது.",
  "t2.dead":"நொதி இயல்பிழந்துவிட்டது: செயல்படு தளம் வடிவத்தை இழந்தது, குளிர்வித்தாலும் திரும்பாது.",
  "t3.saliva":"கேளுங்கள்: ரொட்டி அல்லது சப்பாத்தியை நீண்ட நேரம் மென்றால் ஏன் இனிப்பாகச் சுவைக்கிறது?",
  "t3.detergent":"உயிரியல் சலவைத் தூள்கள் சுமார் 30–40 °C இல் சிறப்பாகச் செயல்படுகின்றன; மிகச் சூடான நீர் அவற்றின் நொதிகளை இயல்பிழக்கச் செய்கிறது.",
  "t3.apple":"எலுமிச்சைச் சாறு (குறைந்த pH) அல்லது குளிர்சாதனப் பெட்டி (குளிர்) நொதியை மெதுவாக்குகிறது, எனவே வெட்டிய ஆப்பிள் நீண்ட நேரம் வெண்மையாக இருக்கும்.",
  "t3.fever":"40 °C காய்ச்சல் சில உடல் நொதிகளை மெதுவாக்குகிறது; மிக அதிகக் காய்ச்சல் ஆபத்தானது, அதனால் மருத்துவர்கள் வெப்பநிலையைக் குறைக்கிறார்கள்.",
  "t4":"பூட்டு-சாவி மாதிரி: வினைபடு பொருள் ({sub}) மட்டுமே {enz} இன் செயல்படு தளத்தில் பொருந்துகிறது.",
  "c.enz":"நொதி","c.sub":"வினைபடு பொருள்","c.site":"செயல்படு தளம்","c.xT":"வெப்பநிலை °C","c.y":"செயல்திறன் %","c.opt":"உகந்த நிலை",
  "q1":"பலகையில்: {T} °C, pH {ph}. இந்த நொதி {to} °C, pH {po} இல் சிறப்பாகச் செயல்படுகிறது. அதன் செயல்திறன் என்ன? (பலகையின் மாதிரியைப் பயன்படுத்துக.)",
  "s1a":"வெப்பநிலை: {T} °C, சிறந்தது {to} °C → {f} %",
  "s1b":"pH: {ph}, சிறந்தது {po} → {f} %",
  "a1":"சிறந்த திறனில் {A} % ({st})",
  "q2":"உகந்த நிலைக்குக் கீழே, ஒவ்வொரு 10 °C உயர்வுக்கும் வீதம் ஏறக்குறைய இரு மடங்காகிறது. 20 °C இல் ஸ்டார்ச் {x} நிமிடங்களில் மறைகிறது. {t2} °C இல் ஏறக்குறைய எவ்வளவு நேரம்?",
  "s2a":"{t2} − 20 = {d} °C → வீதம் {k} முறை இரு மடங்காகிறது",
  "s2b":"{x} ÷ {f} = {y} நிமிடங்கள்",
  "a2":"சுமார் {y} நிமிடங்கள்",
  "q3":"ஒவ்வொரு வெப்பநிலையிலும் ஸ்டார்ச் மறையும் நேரம்: {list}. எந்த வெப்பநிலை உகந்த நிலைக்கு மிக அருகில் உள்ளது?",
  "s3a":"குறைந்த நேரம் = வேகமான வினை = மிகச் செயலூக்கமான நொதி",
  "s3b":"குறைந்த நேரம் {T} °C இல் (“—” என்றால் முடியவே இல்லை: இயல்பிழந்தது)",
  "a3":"சுமார் {T} °C",
  "q4":"pH {p1} இல் ஸ்டார்ச் {t1} s இல் மறைந்தது; pH {p2} இல் {t2} s ஆனது. ஒவ்வொன்றுக்கும் வீதம் = 1000 ÷ நேரம் கணக்கிடுக. எந்த pH உகந்த நிலைக்கு அருகில்?",
  "a4":"pH {p}: சுமார் {k} மடங்கு வேகம், எனவே உகந்த நிலைக்கு அருகில்"
 },
 kn:{
  "sw.i.saliva":"ನೀವು ಬ್ರೆಡ್ ಅಗಿಯುತ್ತೀರಿ. ಲಾಲಾರಸದ ತಾಪಮಾನ {T} °C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್), ಅದರ pH {ph}.","sw.i.detergent":"ಬಟ್ಟೆಗಳನ್ನು ಜೈವಿಕ ಪುಡಿಯಿಂದ ನೀರಿನಲ್ಲಿ ಒಗೆಯಲಾಗುತ್ತದೆ; ನೀರಿನ ತಾಪಮಾನ {T} °C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್), pH {ph}.","sw.i.apple":"ಕತ್ತರಿಸಿದ ಸೇಬು ಹೊರಗೆ ಇದೆ; ತಾಪಮಾನ {T} °C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್), ಅದರ ರಸದ pH {ph}.","sw.i.fever":"ಜ್ವರವಿರುವ ವ್ಯಕ್ತಿ: ದೇಹದ ತಾಪಮಾನ {T} °C (ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್), ರಕ್ತದ pH {ph}.","sw.phNote":"(<b>pH</b> ಒಂದು ವಸ್ತು ಎಷ್ಟು ಆಮ್ಲೀಯ ಎಂದು ಹೇಳುತ್ತದೆ: 7 ತಟಸ್ಥ, 7 ಕ್ಕಿಂತ ಕಡಿಮೆ ನಿಂಬೆಯಂತೆ ಆಮ್ಲ, 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಾಬೂನಿನಂತೆ ಪ್ರತ್ಯಾಮ್ಲ.)","sw.enzF":"<b>ಕಿಣ್ವ</b> ಒಂದು ಕ್ರಿಯೆಯನ್ನು ವೇಗಗೊಳಿಸುವ ಪ್ರೋಟೀನ್ ಸಹಾಯಕ. ದೇಹದಲ್ಲಿ ಸಾವಿರಾರು ಕಿಣ್ವಗಳಿವೆ. ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಒಂದು ಗುಳಿ ಇರುತ್ತದೆ; ಅದರಲ್ಲಿ ಅದರ ಸ್ವಂತ <b>ಆಧಾರ ವಸ್ತು</b> (ಅದು ಕೆಲಸ ಮಾಡುವ ವಸ್ತು) ಮಾತ್ರ ಹೊಂದುತ್ತದೆ, ಬೀಗದಲ್ಲಿ ಕೀಲಿಕೈಯಂತೆ.","sw.enz":"<b>ಕಿಣ್ವ</b> ಒಂದು ಕ್ರಿಯೆಯನ್ನು ವೇಗಗೊಳಿಸುವ ಪ್ರೋಟೀನ್ ಸಹಾಯಕ. ಇಲ್ಲಿ ಅದು: {enz}. ಅದರ ಗುಳಿಯಲ್ಲಿ ಅದರ <b>ಆಧಾರ ವಸ್ತು</b> (ಅದು ಕೆಲಸ ಮಾಡುವ ವಸ್ತು: {sub}) ಮಾತ್ರ ಹೊಂದುತ್ತದೆ, ಬೀಗದಲ್ಲಿ ಕೀಲಿಕೈಯಂತೆ.","sw.best":"ಈ ಕಿಣ್ವ ಅತ್ಯುತ್ತಮವಾಗಿ ಕೆಲಸ ಮಾಡುವ ತಾಪಮಾನ {To} °C. ತಾಪಮಾನ {T} °C ಇದ್ದಾಗ ಅದು ತನ್ನ ಅತ್ಯುತ್ತಮ ಮಟ್ಟದ <b>{t} %</b> ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.st.cold":"ತುಂಬಾ ತಣ್ಣಗೆ: ಅಣುಗಳು ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಅದು ನಿಧಾನವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.st.opt":"ಇದು ಅದರ ಅತ್ಯುತ್ತಮ ತಾಪಮಾನಕ್ಕೆ ಹತ್ತಿರವಿದೆ.","sw.st.hot":"ತುಂಬಾ ಬಿಸಿ: ಗುಳಿ ತನ್ನ ಆಕಾರ ಕಳೆದುಕೊಳ್ಳತೊಡಗುತ್ತದೆ (<b>ಸ್ವಭಾವ ನಷ್ಟ</b>).","sw.st.dead":"ಅದು <b>ಸ್ವಭಾವ ಕಳೆದುಕೊಂಡಿದೆ</b>: ಗುಳಿಯ ಆಕಾರ ಶಾಶ್ವತವಾಗಿ ಹೋಗಿದೆ, ತಣ್ಣಗೆ ಮಾಡಿದರೂ ಸರಿಯಾಗುವುದಿಲ್ಲ.","sw.ph":"ಅದರ ಅತ್ಯುತ್ತಮ pH: {Po}. pH {ph} ಇದ್ದಾಗ ಅದು {p} % ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಎರಡೂ ಸೇರಿ: {t} % ರ {p} % = <b>{A} % ಚಟುವಟಿಕೆ</b>.","sw.stop":"ಕಿಣ್ವ ನಿಂತುಹೋಗಿದೆ.","sw.e.saliva":"ಅಮೈಲೇಸ್ ಪಿಷ್ಟವನ್ನು ಸಕ್ಕರೆಯಾಗಿ ಬದಲಿಸುತ್ತದೆ: ಅದಕ್ಕೇ ಬ್ರೆಡ್ ಅನ್ನು ಬಹಳ ಹೊತ್ತು ಅಗಿದರೆ ಸಿಹಿಯಾಗುತ್ತದೆ.","sw.e.detergent":"ಪ್ರೋಟಿಯೇಸ್ ಪ್ರೋಟೀನ್ ಕಲೆಗಳನ್ನು ಒಡೆಯುತ್ತದೆ. ತುಂಬಾ ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಒಗೆದರೆ ಅದರ ಸ್ವಭಾವ ಕೆಡುತ್ತದೆ.","sw.e.apple":"ನಿಂಬೆರಸ (ಕಡಿಮೆ pH) ಅಥವಾ ಫ್ರಿಜ್ (ತಣ್ಣಗೆ) ಕಿಣ್ವವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಸೇಬು ಹೆಚ್ಚು ಹೊತ್ತು ಬಿಳಿಯಾಗಿರುತ್ತದೆ.","sw.e.fever":"ಹೆಚ್ಚು ಜ್ವರ ಕೆಲವು ದೇಹದ ಕಿಣ್ವಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಅಪಾಯಕಾರಿಯಾಗಬಹುದು: ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪಮಾನದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಹಸಿರು ತಾಪಮಾನ ವಕ್ರರೇಖೆಯ ಮೇಲಿನ ಚುಕ್ಕೆಯನ್ನು ನೋಡಿ. ತಾಪಮಾನ {top} °C ದಾಟಿದರೆ ಅದು 0 ಆಗುತ್ತದೆ.",
  "t5":"ಸ್ವಭಾವ: ಬಹುತೇಕ ಎಲ್ಲಾ ಕಿಣ್ವಗಳು ಪ್ರೋಟೀನ್‌ಗಳು (ಕೆಲವು ಆರ್.ಎನ್.ಎ., ರೈಬೋಜೈಮ್‌ಗಳು). ವೇಗವರ್ಧಕ ಚಕ್ರ: E + S → ES ಸಂಕೀರ್ಣ → EP → E + P; ಕಿಣ್ವ ಸಕ್ರಿಯಗೊಳಿಸುವ ಶಕ್ತಿಯನ್ನು ತಗ್ಗಿಸಿ ಬದಲಾಗದೆ ಹೊರಬರುತ್ತದೆ. ಆರು ವರ್ಗಗಳು: ಆಕ್ಸಿಡೋರಿಡಕ್ಟೇಸ್‌ಗಳು, ಟ್ರಾನ್ಸ್‌ಫರೇಸ್‌ಗಳು, ಹೈಡ್ರೋಲೇಸ್‌ಗಳು, ಲೈಯೇಸ್‌ಗಳು, ಐಸೋಮರೇಸ್‌ಗಳು, ಲೈಗೇಸ್‌ಗಳು.",
  "t6":"ಸಹಕಾರಕಗಳು: ಅನೇಕ ಕಿಣ್ವಗಳಿಗೆ ಪ್ರೋಟೀನ್ ಅಲ್ಲದ ಭಾಗ ಬೇಕು. ಪ್ರಾಸ್ಥೆಟಿಕ್ ಗುಂಪುಗಳು ಬಿಗಿಯಾಗಿ ಬಂಧಿತ (ಪೆರಾಕ್ಸಿಡೇಸ್, ಕೆಟಲೇಸ್‌ನಲ್ಲಿ ಹೀಮ್), ಸಹಕಿಣ್ವಗಳು ಸಡಿಲವಾಗಿ ಬಂಧಿಸುತ್ತವೆ (,  ನಲ್ಲಿ ನಿಯಾಸಿನ್ ಜೀವಸತ್ವ ಇದೆ), Zn²⁺ ನಂತಹ ಲೋಹ ಅಯಾನುಗಳು ಕಾರ್ಬಾಕ್ಸಿಪೆಪ್ಟಿಡೇಸ್‌ಗೆ ನೆರವಾಗುತ್ತವೆ. ಅಪೋಕಿಣ್ವ + ಸಹಕಾರಕ = ಹೋಲೋಕಿಣ್ವ. ಆಧಾರವಸ್ತು ಸಾರತೆ ಹೆಚ್ಚಿದಂತೆ ದರ Vₘₐₓ ವರೆಗೆ ಏರುತ್ತದೆ; Kₘ ಎಂದರೆ ದರ Vₘₐₓ ನ ಅರ್ಧ ಇರುವ ಆಧಾರವಸ್ತು ಸಾರತೆ. ಸ್ಪರ್ಧಾತ್ಮಕ ಪ್ರತಿಬಂಧಕ (ಸಕ್ಸಿನಿಕ್ ಡಿಹೈಡ್ರೋಜಿನೇಸ್‌ಗೆ ಮಲೋನೇಟ್) ಆಧಾರವಸ್ತುವಿನಂತೆ ಕಂಡು ಸಕ್ರಿಯ ತಾಣವನ್ನು ತಡೆಯುತ್ತದೆ.",
  "q5":"ಒಂದು ಕಿಣ್ವ {d}. ಇದು ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರಿದೆ?",
  "s5a":"ಬಂಧಗಳು ಅಥವಾ ಗುಂಪುಗಳಿಗೆ ಏನಾಗುತ್ತದೆ ನೋಡಿ",
  "ed.ox":"ಒಂದು ಆಧಾರವಸ್ತುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಹೈಡ್ರೋಜನ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನ್ ಸಾಗಿಸುತ್ತದೆ (ಉತ್ಕರ್ಷಣ-ಅಪಕರ್ಷಣ)",
  "ed.tr":"ಫಾಸ್ಫೇಟ್‌ನಂತಹ ಗುಂಪನ್ನು ಒಂದು ಅಣುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಸಾಗಿಸುತ್ತದೆ",
  "ed.hy":"ನೀರು ಸೇರಿಸಿ ಬಂಧ ಮುರಿಯುತ್ತದೆ (ಪಿಷ್ಟದ ಮೇಲೆ ಅಮೈಲೇಸ್)",
  "ed.ly":"ನೀರಿಲ್ಲದೆ ಒಂದು ಗುಂಪು ತೆಗೆದು ದ್ವಿಬಂಧ ಬಿಡುತ್ತದೆ",
  "ed.is":"ಅಣುವನ್ನು ಅದರ ಸಮಾಂಗಿಯಾಗಿ ಬದಲಿಸುತ್ತದೆ (ಗ್ಲೂಕೋಸ್ ಫಾಸ್ಫೇಟ್‌ನಿಂದ ಫ್ರಕ್ಟೋಸ್ ಫಾಸ್ಫೇಟ್)",
  "ed.li":"ಎ.ಟಿ.ಪಿ. ಬಳಸಿ ಎರಡು ಅಣುಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ (ಡಿ.ಎನ್.ಎ. ಲೈಗೇಸ್)",
  "es.ox":"ಎಲೆಕ್ಟ್ರಾನ್ ಚಲಿಸುತ್ತವೆ → ಆಕ್ಸಿಡೋರಿಡಕ್ಟೇಸ್",
  "es.tr":"ಗುಂಪು ವರ್ಗಾವಣೆ → ಟ್ರಾನ್ಸ್‌ಫರೇಸ್",
  "es.hy":"ನೀರು ಬಂಧ ಮುರಿಯುತ್ತದೆ → ಹೈಡ್ರೋಲೇಸ್",
  "es.ly":"ಗುಂಪು ಹೋಗಿ ದ್ವಿಬಂಧ → ಲೈಯೇಸ್",
  "es.is":"ಅದೇ ಪರಮಾಣುಗಳು, ಹೊಸ ಜೋಡಣೆ → ಐಸೋಮರೇಸ್",
  "es.li":"ಎ.ಟಿ.ಪಿ.ಯಿಂದ ಎರಡು ಅಣು ಜೋಡಣೆ → ಲೈಗೇಸ್",
  "en.ox":"ಆಕ್ಸಿಡೋರಿಡಕ್ಟೇಸ್ (ಡಿಹೈಡ್ರೋಜಿನೇಸ್)",
  "en.tr":"ಟ್ರಾನ್ಸ್‌ಫರೇಸ್",
  "en.hy":"ಹೈಡ್ರೋಲೇಸ್",
  "en.ly":"ಲೈಯೇಸ್",
  "en.is":"ಐಸೋಮರೇಸ್",
  "en.li":"ಲೈಗೇಸ್",
  "q6":"ಒಂದು ಕಿಣ್ವಕ್ಕೆ Vₘₐₓ = {v} ಘಟಕಗಳು, Kₘ = {k} mM. ಆಧಾರವಸ್ತು ಸಾರತೆ {s} mM ಇದ್ದಾಗ ದರ ಎಷ್ಟು?",
  "s6a":"ದರ = Vₘₐₓ × S ÷ (Kₘ + S)",
  "a6":"{x} ಘಟಕಗಳು",
  "name":"ಕಿಣ್ವಗಳು: ತಾಪಮಾನ ಮತ್ತು pH",
  "fsub":"ಕಿಣ್ವ + ಆಧಾರ ವಸ್ತು → ಸಂಕೀರ್ಣ → ಕಿಣ್ವ + ಉತ್ಪನ್ನಗಳು; ಅನುಕೂಲತಮ ಮಟ್ಟದಲ್ಲಿ ಅತಿ ವೇಗ, ಸ್ವಭಾವ ಕಳೆದುಕೊಂಡರೆ ನಿಲ್ಲುತ್ತದೆ",
  "idea":"ಕಿಣ್ವವು ಕ್ರಿಯೆಯನ್ನು ವೇಗಗೊಳಿಸುವ ಪ್ರೋಟೀನ್. ಅದರ ಸಕ್ರಿಯ ತಾಣ ಒಂದೇ ಆಧಾರ ವಸ್ತುವಿಗೆ ಬೀಗ-ಕೀಲಿಯಂತೆ ಹೊಂದುತ್ತದೆ; ಶಾಖ ಅಥವಾ ತಪ್ಪು pH ಆ ಆಕಾರವನ್ನು ಬದಲಿಸುತ್ತವೆ.",
  "p.T":"ತಾಪಮಾನ","p.pH":"pH",
  "ex.saliva":"🧪 ಲಾಲಾರಸ ಪಿಷ್ಟವನ್ನು ಜೀರ್ಣಿಸುವುದು","ex.detergent":"🧺 ಒಗೆಯುವ ಪುಡಿಯಲ್ಲಿ ಕಿಣ್ವಗಳು","ex.apple":"🍎 ಕತ್ತರಿಸಿದ ಸೇಬು ಕಂದಾಗುವುದು","ex.fever":"🤒 ಜ್ವರ ಮತ್ತು ದೇಹದ ಕಿಣ್ವಗಳು",
  "saliva.enz":"ಅಮೈಲೇಸ್","saliva.sub":"ಪಿಷ್ಟ",
  "detergent.enz":"ಪ್ರೋಟಿಯೇಸ್","detergent.sub":"ಪ್ರೋಟೀನ್ ಕಲೆಗಳು",
  "apple.enz":"ಕಂದುಬಣ್ಣ ತರುವ ಕಿಣ್ವ (ಆಕ್ಸಿಡೇಸ್)","apple.sub":"ಹಣ್ಣಿನ ಫಿನಾಲ್‌ಗಳು",
  "fever.enz":"ದೇಹದ ಕಿಣ್ವಗಳು","fever.sub":"ಅವುಗಳ ಸ್ವಂತ ಆಧಾರ ವಸ್ತುಗಳು",
  "v.opt":"ಅನುಕೂಲತಮ ಮಟ್ಟ","v.fT":"ತಾಪಮಾನದ ಪರಿಣಾಮ","v.fP":"pH ಪರಿಣಾಮ","v.A":"ಚಟುವಟಿಕೆ","v.st":"ಸ್ಥಿತಿ",
  "st.cold":"ತಣ್ಣಗೆ: ನಿಧಾನ","st.opt":"ಅನುಕೂಲತಮ ಮಟ್ಟದ ಹತ್ತಿರ","st.hot":"ಸ್ವಭಾವ ಕಳೆದುಕೊಳ್ಳುತ್ತಿದೆ","st.dead":"ಸ್ವಭಾವ ಕಳೆದುಕೊಂಡಿದೆ","st.shape":"ತಪ್ಪು pH: ಸರಿಯಾಗಿ ಹೊಂದುವುದಿಲ್ಲ",
  "t1":"{T} °C ನಲ್ಲಿ ಕಿಣ್ವ ತನ್ನ ಉತ್ತಮ ಮಟ್ಟದ {fT} %, pH {ph} ನಲ್ಲಿ {fP} % ಕೆಲಸ ಮಾಡುತ್ತದೆ: ಚಟುವಟಿಕೆ {A} %.",
  "t2.cold":"{to} °C ಗಿಂತ ಕಡಿಮೆಯಲ್ಲಿ ಅಣುಗಳು ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಆಧಾರ ವಸ್ತುಗಳು ಸಕ್ರಿಯ ತಾಣವನ್ನು ತಲುಪುತ್ತವೆ; ಬಿಸಿ ಮಾಡಿದರೆ ವೇಗ ಹೆಚ್ಚುತ್ತದೆ.",
  "t2.opt":"{to} °C ಹತ್ತಿರ, ಅಂದರೆ ಅನುಕೂಲತಮ ಮಟ್ಟದಲ್ಲಿ: ಸಕ್ರಿಯ ತಾಣ ಸರಿಯಾದ ಆಕಾರದಲ್ಲಿದೆ, ಡಿಕ್ಕಿಗಳು ಹೆಚ್ಚು.",
  "t2.hot":"{to} °C ಮೇಲೆ ಸಕ್ರಿಯ ತಾಣದ ಆಕಾರ ಬದಲಾಗತೊಡಗುತ್ತದೆ (ಸ್ವಭಾವ ನಷ್ಟ), ಆದ್ದರಿಂದ ಚಟುವಟಿಕೆ ವೇಗವಾಗಿ ಇಳಿಯುತ್ತದೆ.",
  "t2.dead":"ಕಿಣ್ವ ಸ್ವಭಾವ ಕಳೆದುಕೊಂಡಿದೆ: ಸಕ್ರಿಯ ತಾಣದ ಆಕಾರ ಹೋಗಿದೆ, ತಣ್ಣಗೆ ಮಾಡಿದರೂ ಮರಳುವುದಿಲ್ಲ.",
  "t3.saliva":"ಕೇಳಿ: ಬ್ರೆಡ್ ಅಥವಾ ಚಪಾತಿಯನ್ನು ಬಹಳ ಹೊತ್ತು ಅಗಿದರೆ ಏಕೆ ಸಿಹಿಯಾಗಿ ಅನಿಸುತ್ತದೆ?",
  "t3.detergent":"ಜೈವಿಕ ಒಗೆಯುವ ಪುಡಿಗಳು ಸುಮಾರು 30–40 °C ನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ತುಂಬಾ ಬಿಸಿ ನೀರು ಅವುಗಳ ಕಿಣ್ವಗಳ ಸ್ವಭಾವವನ್ನು ಕೆಡಿಸುತ್ತದೆ.",
  "t3.apple":"ನಿಂಬೆರಸ (ಕಡಿಮೆ pH) ಅಥವಾ ಫ್ರಿಜ್ (ತಣ್ಣಗೆ) ಕಿಣ್ವವನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಕತ್ತರಿಸಿದ ಸೇಬು ಹೆಚ್ಚು ಹೊತ್ತು ಬಿಳಿಯಾಗಿರುತ್ತದೆ.",
  "t3.fever":"40 °C ಜ್ವರ ಕೆಲವು ದೇಹದ ಕಿಣ್ವಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ; ಅತಿ ಹೆಚ್ಚು ಜ್ವರ ಅಪಾಯಕಾರಿ, ಆದ್ದರಿಂದ ವೈದ್ಯರು ತಾಪಮಾನವನ್ನು ಇಳಿಸುತ್ತಾರೆ.",
  "t4":"ಬೀಗ-ಕೀಲಿ ಮಾದರಿ: ಆಧಾರ ವಸ್ತು ({sub}) ಮಾತ್ರ {enz} ನ ಸಕ್ರಿಯ ತಾಣದಲ್ಲಿ ಹೊಂದುತ್ತದೆ.",
  "c.enz":"ಕಿಣ್ವ","c.sub":"ಆಧಾರ ವಸ್ತು","c.site":"ಸಕ್ರಿಯ ತಾಣ","c.xT":"ತಾಪಮಾನ °C","c.y":"ಚಟುವಟಿಕೆ %","c.opt":"ಅನುಕೂಲತಮ",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} °C ಮತ್ತು pH {ph}. ಈ ಕಿಣ್ವ {to} °C ಮತ್ತು pH {po} ನಲ್ಲಿ ಉತ್ತಮವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಅದರ ಚಟುವಟಿಕೆ ಎಷ್ಟು? (ಫಲಕದ ಮಾದರಿ ಬಳಸಿ.)",
  "s1a":"ತಾಪಮಾನ: {T} °C, ಉತ್ತಮ {to} °C → {f} %",
  "s1b":"pH: {ph}, ಉತ್ತಮ {po} → {f} %",
  "a1":"ಉತ್ತಮ ಮಟ್ಟದ {A} % ({st})",
  "q2":"ಅನುಕೂಲತಮ ಮಟ್ಟಕ್ಕಿಂತ ಕೆಳಗೆ, ಪ್ರತಿ 10 °C ಏರಿಕೆಗೆ ದರ ಸುಮಾರು ಎರಡು ಪಟ್ಟಾಗುತ್ತದೆ. 20 °C ನಲ್ಲಿ ಪಿಷ್ಟ {x} ನಿಮಿಷಗಳಲ್ಲಿ ಮಾಯವಾಗುತ್ತದೆ. {t2} °C ನಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ಸಮಯ?",
  "s2a":"{t2} − 20 = {d} °C → ದರ {k} ಬಾರಿ ಎರಡು ಪಟ್ಟು",
  "s2b":"{x} ÷ {f} = {y} ನಿಮಿಷಗಳು",
  "a2":"ಸುಮಾರು {y} ನಿಮಿಷಗಳು",
  "q3":"ಪ್ರತಿ ತಾಪಮಾನದಲ್ಲಿ ಪಿಷ್ಟ ಮಾಯವಾಗುವ ಸಮಯ: {list}. ಯಾವ ತಾಪಮಾನ ಅನುಕೂಲತಮ ಮಟ್ಟಕ್ಕೆ ಹತ್ತಿರ?",
  "s3a":"ಕಡಿಮೆ ಸಮಯ = ವೇಗದ ಕ್ರಿಯೆ = ಅತಿ ಚುರುಕಾದ ಕಿಣ್ವ",
  "s3b":"ಕಡಿಮೆ ಸಮಯ {T} °C ನಲ್ಲಿ (“—” ಎಂದರೆ ಎಂದೂ ಮುಗಿಯಲಿಲ್ಲ: ಸ್ವಭಾವ ಕಳೆದುಕೊಂಡಿದೆ)",
  "a3":"ಸುಮಾರು {T} °C",
  "q4":"pH {p1} ನಲ್ಲಿ ಪಿಷ್ಟ {t1} s ನಲ್ಲಿ ಮಾಯವಾಯಿತು; pH {p2} ನಲ್ಲಿ {t2} s ಬೇಕಾಯಿತು. ಪ್ರತಿಯೊಂದಕ್ಕೂ ದರ = 1000 ÷ ಸಮಯ ಲೆಕ್ಕಹಾಕಿ. ಯಾವ pH ಅನುಕೂಲತಮ ಮಟ್ಟಕ್ಕೆ ಹತ್ತಿರ?",
  "a4":"pH {p}: ಸುಮಾರು {k} ಪಟ್ಟು ವೇಗ, ಆದ್ದರಿಂದ ಅನುಕೂಲತಮ ಮಟ್ಟಕ್ಕೆ ಹತ್ತಿರ"
 }
},
kw:{
  en:{law:["enzyme","amylase","protease","lipase","denatur","optimum","active site","lock and key","substrate"],
    ex:{saliva:["saliva","starch","iodine","chewing"],detergent:["washing powder","detergent","biological wash","laundry","stain"],apple:["apple","browning","turning brown","cut fruit","lemon"],fever:["fever","body temperature","patient"]},
    param:{T:["temperature"],pH:["ph"]},
    cel:["celsius","degree"]},
  es:{law:["enzima","amilasa","proteasa","desnaturaliz","óptimo","sitio activo","llave y cerradura","sustrato"],
    ex:{saliva:["saliva","almidón","yodo","masticar"],detergent:["detergente","jabón en polvo","lavadora","mancha"],apple:["manzana","oscurec","pardeamiento","fruta cortada","limón"],fever:["fiebre","temperatura corporal","paciente"]},
    param:{T:["temperatura"]},
    cel:["grados","centígrados"]},
  hi:{law:["एंजाइम","एन्जाइम","किण्वक","एमाइलेज़","एमाइलेज","विकृतीकरण","इष्टतम","सक्रिय स्थल","क्रियाधार","ताला-चाबी","ताला और चाबी"],
    ex:{saliva:["लार","मंड","स्टार्च","आयोडीन"],detergent:["कपड़े धोने","डिटर्जेंट","वाशिंग पाउडर","दाग"],apple:["सेब","भूरा","कटे फल","नींबू"],fever:["बुखार","ज्वर","शरीर का तापमान","मरीज़"]},
    param:{T:["तापमान"]},
    cel:["सेल्सियस","डिग्री"]},
  te:{law:["ఎంజైము","ఎంజైమ్","అమైలేజ్","క్రియాశీల స్థానం","అధస్థ పదార్థ","తాళం-చెవి","స్వభావం కోల్పో","అనుకూలతమ"],
    ex:{saliva:["లాలాజల","పిండిపదార్థ","అయోడిన్"],detergent:["సబ్బు పొడి","డిటర్జెంట్","బట్టల","మరక"],apple:["ఆపిల్","యాపిల్","గోధుమ రంగు","నిమ్మ"],fever:["జ్వరం","జ్వర","శరీర ఉష్ణోగ్రత","రోగి"]},
    param:{T:["ఉష్ణోగ్రత"]},
    cel:["సెల్సియస్","డిగ్రీ"]},
  ta:{law:["நொதி","அமைலேஸ்","இயல்பிழ","உகந்த நிலை","செயல்படு தளம்","வினைபடு பொருள்","பூட்டு-சாவி","பூட்டும் சாவியும்"],
    ex:{saliva:["உமிழ்நீர்","ஸ்டார்ச்","அயோடின்"],detergent:["சலவைத் தூள்","சோப்புத் தூள்","சலவை","கறை"],apple:["ஆப்பிள்","பழுப்பு","எலுமிச்சை"],fever:["காய்ச்சல்","உடல் வெப்பநிலை","நோயாளி"]},
    param:{T:["வெப்பநிலை"]},
    cel:["செல்சியஸ்","டிகிரி"]},
  kn:{law:["ಕಿಣ್ವ","ಅಮೈಲೇಸ್","ಸಕ್ರಿಯ ತಾಣ","ಆಧಾರ ವಸ್ತು","ಬೀಗ-ಕೀಲಿ","ಸ್ವಭಾವ ಕಳೆದು","ಅನುಕೂಲತಮ"],
    ex:{saliva:["ಲಾಲಾರಸ","ಪಿಷ್ಟ","ಅಯೋಡಿನ್"],detergent:["ಒಗೆಯುವ ಪುಡಿ","ಡಿಟರ್ಜೆಂಟ್","ಬಟ್ಟೆ","ಕಲೆ"],apple:["ಸೇಬು","ಕಂದು","ನಿಂಬೆ"],fever:["ಜ್ವರ","ದೇಹದ ತಾಪ","ರೋಗಿ"]},
    param:{T:["ತಾಪಮಾನ"]},
    cel:["ಸೆಲ್ಸಿಯಸ್","ಡಿಗ್ರಿ"]}
}
});
})(window.TB);
