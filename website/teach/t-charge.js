// Current & Charge — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='charge', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const E=1.602e-19, NCU=8.5e28, AW=1.5e-6, RHO=1.7e-8, ME=9.11e-31;   // copper: free electrons per m³, house wire 1.5 mm², resistivity; electron mass
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(ch=>ch==='-'?'⁻':SUP[+ch]).join('');
const sci=x=>{ if(!(x>0)||!isFinite(x)) return fmt(x); const e=Math.floor(Math.log10(x)); if(e<5) return fmt(x); let m=x/Math.pow(10,e); if(+m.toFixed(2)>=10){ m/=10; return fmt(m,2)+' × 10'+sup(e+1); } return fmt(m,2)+' × 10'+sup(e); };
const NUM='(\\d+(?:\\.\\d+)?)';
const T_US=new RegExp(NUM+'\\s*(μs|µs|microsec\\w*|microsegundos?)'), T_MS=new RegExp(NUM+'\\s*(ms|millisec\\w*|milisegundos?|मिलीसेकंड|మిల్లీసెకన\\S*|மில்லி\\s?வினாடி|ಮಿಲಿಸೆಕೆಂಡ\\S*)(?![a-z])');
const T_S=new RegExp(NUM+'\\s*(s|secs?|seconds?|segundos?|सेकंड|सेकेंड|సెకన\\S*|సెకను\\S*|வினாடி\\S*|விநாடி\\S*|ಸೆಕೆಂಡ\\S*)(?![a-z])');
const T_MIN=new RegExp(NUM+'\\s*(min|mins|minutes?|minutos?|मिनट|నిమిష\\S*|நிமிட\\S*|ನಿಮಿಷ\\S*)(?![a-z])');
const T_H=new RegExp(NUM+'\\s*(h|hrs?|hours?|horas?|घंटे|घंटा|గంట\\S*|மணி\\S*|ಗಂಟೆ\\S*)(?![a-z])');
const MAH=new RegExp(NUM+'\\s*(mah|ma·h|ma h)(?![a-z])'), COUL=new RegExp(NUM+'\\s*(c|coulombs?|culombios?|कूलॉम|कूलाम|కూలుం\\S*|కూలూం\\S*|கூலூம்|ಕೂಲಂ\\S*)(?![a-z])');
const AMPW=new RegExp(NUM+'\\s*(ka|amperios?|एम्पियर|ऐम्पियर|ఆంపియర్\\S*|ஆம்பியர்|ಆಂಪಿಯರ್)(?![a-z])');
function cloud(c,x,y,s,col){ c.fillStyle=col; [[0,0,40],[36,-16,46],[80,0,40],[40,14,38]].forEach(([dx,dy,R])=>{ c.beginPath(); c.arc(x+dx*s,y+dy*s,R*s,0,7); c.fill(); }); }
TB.topic({
id:ID, subj:'phy', ord:2.9, short:"Q = It",
hint:["amp"],
route:[{re:'\\d\\s*(mah|ma·h|ma h|coulombs?|culombios?|c)(?![a-z])|coulomb|culombio|q\\s*=\\s*i\\s*[×x*·]?\\s*t', s:7},{kw:'cb', s:6}],
formula:'Q = I × t',
params:{ I:{l:'p.I',u:'A',min:0.01,max:40000,step:0.01,kind:'amp'}, t:{l:'p.t',u:'s',min:0.0001,max:36000,step:0.0001} },
examples:[
  {id:'phone',set:{I:1.5,t:7200}},
  {id:'torch',set:{I:0.3,t:10800}},
  {id:'car',set:{I:200,t:3}},
  {id:'lightning',set:{I:30000,t:0.0002}},
  {id:'drift',set:{I:10,t:60},drift:true}
],
calc(p){ const Q=p.I*p.t, vd=p.I/(NCU*AW*E), Ew=RHO*p.I/AW, mu=vd/Ew;
  return {Q,mah:Q/3.6,N:Q/E,h:p.t/3600,vd,Ew,mu,tau:mu*ME/E,tm:1/vd,dx:vd*p.t}; },
vals(p,r,ex){
  if(ex&&ex.drift) return [[tx('v.I'),fm(p.I)+' A'],[tx('v.vd'),fm(r.vd*1000)+' mm/s'],[tx('v.Ew'),fm(r.Ew)+' V/m'],[tx('v.mu'),fm(r.mu)+' m²/(V·s)'],[tx('v.tau'),fm(r.tau*1e14)+' × 10⁻¹⁴ s'],[tx('v.dx'),fm(r.dx*1000)+' mm'],[tx('v.Q'),fm(r.Q)+' C']];
  return [[tx('v.I'),fm(p.I)+' A'+(p.I<1?' ('+fmt(p.I*1000)+' mA)':'')],[tx('v.t'),fm(p.t)+' s'+(p.t>=60?' = '+fm(r.h)+' h':'')],[tx('v.Q'),fm(r.Q)+' C'],[tx('v.mah'),fm(r.mah)+' mA·h'],[tx('v.N'),sci(r.N)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=fm(p.I), t=fm(p.t), Q=fm(r.Q), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex&&ex.drift){ const v={I,t,vd:fm(r.vd*1000),min:fmt(r.tm/60),dx:fm(r.dx*1000)};
    out.push(S('d1',v)); out.push(S('d2')); out.push(S('d3',v)); out.push(S('d4')); out.push(S('dSafe')); out.push(S('dTry')); return out; }
  const v={I,t,Q,h:fm(r.h),N:sci(r.N),mah:fmt(r.mah)};
  if(['phone','torch','car','lightning'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S('calc',v));
  if(ex.id==='lightning') out.push(S(r.Q<10800?'light2s':'light2b',v));
  else if(['phone','torch','car'].includes(ex.id)) out.push(S(ex.id+'2',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){
  if(ex&&ex.drift) return [tx('t1d',{I:fm(p.I),vd:fm(r.vd*1000),tm:fmt(r.tm/60)}), tx('t2d',{mu:fm(r.mu),E:fm(r.Ew),tau:fm(r.tau*1e14)}), tx('t3d',{vd:fm(r.vd*1000)}), tx('t4.drift'), tx('t5d',{t:fm(p.t),dx:fm(r.dx*1000),Q:fm(r.Q)})];
  return [tx('t1',{I:fm(p.I),t:fm(p.t),Q:fm(r.Q)}), tx('t2',{N:sci(r.N)}), tx('t3',{Q:fm(r.Q)}), tx('t4.'+ex.id,{mah:fmt(r.mah),Q:fm(r.Q)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, u=done?1:clamp((t%6)/4.5,0,1), ink=THEME.ink;
  // the example object, top left
  if(ex.id==='phone'){
    c.fillStyle='#8d6e63'; c.fillRect(0,330,560,14);
    c.fillStyle='#263238'; rr(c,150,110,110,210,16); c.fill(); c.fillStyle='#0d47a1'; rr(c,160,124,90,176,8); c.fill();
    const f=clamp(0.15+0.85*u,0,1); c.fillStyle='#eceff1'; rr(c,182,160,46,100,6); c.fill(); c.fillStyle=f>0.99?'#43a047':'#ffca28'; c.fillRect(186,256-92*f,38,92*f); c.fillStyle='#eceff1'; c.fillRect(196,152,18,8);
    c.strokeStyle='#eceff1'; c.lineWidth=5; c.beginPath(); c.moveTo(205,320); c.quadraticCurveTo(230,345,330,318); c.lineTo(400,310); c.stroke(); c.fillStyle='#fafafa'; rr(c,400,290,46,40,6); c.fill();
    label(c,fmt(r.mah)+' mA·h',360,140,THEME.gold,18);
  } else if(ex.id==='torch'){
    c.fillStyle='#1b5e20'; c.fillRect(0,330,560,14);
    const b=clamp((Math.log10(p.I)+2)/4,0.15,1)*(done?1:0.85+0.15*Math.sin(t*9)); const g=c.createLinearGradient(260,200,520,200); g.addColorStop(0,`rgba(255,241,118,${0.8*b})`); g.addColorStop(1,'rgba(255,241,118,0)');
    c.fillStyle=g; c.beginPath(); c.moveTo(262,190); c.lineTo(540,110); c.lineTo(540,290); c.lineTo(262,214); c.closePath(); c.fill();
    c.fillStyle='#546e7a'; rr(c,90,180,150,44,10); c.fill(); c.fillStyle='#78909c'; c.beginPath(); c.moveTo(236,176); c.lineTo(266,166); c.lineTo(266,238); c.lineTo(236,228); c.closePath(); c.fill();
    const f=clamp(1-0.8*u,0.05,1); c.fillStyle='#212121'; rr(c,100,250,120,30,6); c.fill(); c.fillStyle=f<0.3?'#e53935':'#43a047'; c.fillRect(104,254,112*f,22);
  } else if(ex.id==='car'){
    c.fillStyle='#424242'; c.fillRect(0,330,560,14);
    c.fillStyle='#37474f'; rr(c,70,170,170,120,10); c.fill(); c.fillStyle='#e53935'; c.fillRect(95,150,26,22); c.fillStyle='#212121'; c.fillRect(190,150,26,22);
    label(c,'+',108,190,'#ff8a80',18); label(c,'−',203,190,'#b0bec5',18);
    c.strokeStyle='#e53935'; c.lineWidth=6; c.beginPath(); c.moveTo(108,150); c.quadraticCurveTo(200,90,360,170); c.stroke();
    c.save(); c.translate(400,220); c.rotate(done?0:t*12*clamp(Math.log10(p.I)/2.3,0.2,1.5)); c.fillStyle='#90a4ae'; for(let i=0;i<10;i++){ c.rotate(Math.PI/5); c.fillRect(-7,-62,14,18); } c.beginPath(); c.arc(0,0,48,0,7); c.fill(); c.fillStyle='#607d8b'; c.beginPath(); c.arc(0,0,16,0,7); c.fill(); c.restore();
  } else if(ex.drift){
    c.fillStyle='#efebe9'; c.fillRect(0,60,560,270); c.fillStyle='#bcaaa4'; c.fillRect(0,330,560,14);
    c.fillStyle='#fafafa'; rr(c,80,170,60,90,8); c.fill(); c.strokeStyle='#9e9e9e'; c.lineWidth=2; c.stroke(); c.fillStyle='#616161'; rr(c,100,190,20,30,4); c.fill();
    c.strokeStyle='#e65100'; c.lineWidth=4; c.beginPath(); c.moveTo(140,215); c.lineTo(330,215); c.lineTo(330,120); c.stroke();
    const glow=done?1:0.8+0.2*Math.sin(t*4); c.fillStyle=`rgba(255,235,59,${0.35*glow})`; c.beginPath(); c.arc(330,150,60,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.arc(330,150,22,0,7); c.fill();
    label(c,'v_d = '+fm(r.vd*1000)+' mm/s',420,250,THEME.vel,15);
  } else {
    sky(c,W,H,'#263238','#546e7a'); c.fillStyle='#2e7d32'; c.fillRect(0,330,560,14);
    cloud(c,160,110,1.3,'#455a64'); const on=done||(t%2)<0.35;
    if(on){ c.strokeStyle='#fff59d'; c.lineWidth=7; c.beginPath(); c.moveTo(250,150); c.lineTo(215,230); c.lineTo(250,236); c.lineTo(205,330); c.stroke(); c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=2; c.stroke(); }
    c.fillStyle='#5d4037'; c.fillRect(410,250,16,80); c.fillStyle='#388e3c'; c.beginPath(); c.arc(418,240,40,0,7); c.fill();
  }
  // the wire, electrons and the counter
  const y=420, x1=40, x2=560, gx=300; c.fillStyle='#b87333'; rr(c,x1,y-16,x2-x1,32,16); c.fill(); c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(x1+10,y+6,x2-x1-20,6);
  const sp=clamp(Math.log10(p.I)+3,0.6,8)*18, gap=34;
  const dr=!!(ex&&ex.drift), sp2=dr?clamp(r.vd*2e4,2,40):sp;
  for(let i=0;i<16;i++){ let ex2=x2-10-((i*gap+(done?0:t*sp2))%(x2-x1-20))+(dr&&!done?7*Math.sin(t*11+i*2.3):0); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(ex2,y+((i%3)-1)*7,5,0,7); c.fill(); }
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,4]); c.beginPath(); c.moveTo(gx,y-40); c.lineTo(gx,y+40); c.stroke(); c.setLineDash([]);
  arrow(c,120,y-30,220,y-30,THEME.force); label(c,tx('c.cur')+' I = '+fm(p.I)+' A',170,y-56,THEME.force,15);
  arrow(c,520,y+52,420,y+52,'#4fc3f7'); label(c,tx('c.e'),470,y+78,'#4fc3f7',15);
  label(c,tx('c.count')+': '+sci(r.N*u),gx,y+64,THEME.gold,15);
  // Q–t graph
  const gx0=620, gy0=470, gw=290, gh=230, X=v=>gx0+gw*v, Y=v=>gy0-gh*v;
  c.fillStyle=THEME.panel; rr(c,gx0-30,gy0-gh-40,gw+60,gh+100,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=4;i++){ c.beginPath(); c.moveTo(gx0,gy0-gh*i/4); c.lineTo(gx0+gw,gy0-gh*i/4); c.stroke(); }
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0-gh); c.lineTo(gx0,gy0); c.lineTo(gx0+gw,gy0); c.stroke();
  c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(u),Y(u)); c.stroke();
  c.setLineDash([4,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X(u),Y(u)); c.lineTo(X(1),Y(1)); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(u),Y(u),8,0,7); c.fill();
  label(c,fm(r.Q)+' C',gx0+8,Y(1),THEME.gold,14,'left'); label(c,fm(p.t)+' s',X(1),gy0+18,ink,14,'right');
  label(c,tx('c.time'),gx0+gw/2,gy0+46,ink,14); label(c,tx('c.charge'),gx0-20,gy0-gh-22,ink,14,'left');
  if(dr){ readout(c,['v_d = I ÷ (n·A·e)','= '+fm(r.vd*1000)+' mm/s','μ = v_d ÷ E = '+fm(r.mu)+' m²/(V·s)'],W-300,12); return; }
  readout(c,['I = '+fm(p.I)+' A','t = '+fm(p.t)+' s','Q = I × t = '+fm(r.Q)+' C','= '+fmt(r.mah)+' mA·h'],W-300,12);
},
problems(p,r,ex){
  const cur=ex&&ex.drift?{from:true,q:tx('q1d',{I:fm(p.I)}),steps:['v_d = I ÷ (n·A·e)',`v_d = ${fm(p.I)} ÷ (8.5 × 10²⁸ × 1.5 × 10⁻⁶ × 1.6 × 10⁻¹⁹)`,`v_d = ${fm(r.vd)} m/s = ${fm(r.vd*1000)} mm/s`],ans:`v_d = ${fm(r.vd*1000)} mm/s`}:{from:true,q:tx('q1',{I:fm(p.I),t:fm(p.t)}),steps:['Q = I × t',`Q = ${fm(p.I)} × ${fm(p.t)} = ${fm(r.Q)} C`,tx('s1c',{Q:fm(r.Q),mah:fmt(r.mah)})],ans:`Q = ${fm(r.Q)} C (${fmt(r.mah)} mA·h)`};
  const m2=pick([3000,4000,5000,6000]), I2=pick([1,2]), Q2=m2*3.6, t2=Q2/I2;
  const q2={q:tx('q2',{mah:m2,I:I2}),steps:[tx('s2a',{mah:m2,Q:fmt(Q2)}),'t = Q ÷ I',`t = ${fmt(Q2)} ÷ ${I2} = ${fmt(t2)} s`],ans:`t = ${fmt(t2)} s = ${fmt(t2/3600)} h`};
  const Q3=pick([60,120,600,1200]), t3=pick([30,60,120]);
  const q3={q:tx('q3',{Q:Q3,t:t3}),steps:['I = Q ÷ t',`I = ${Q3} ÷ ${t3}`],ans:`I = ${fmt(Q3/t3)} A`};
  const Q4=pick([1,2,4,8]);
  const q4={q:tx('q4',{Q:Q4}),steps:['N = Q ÷ e',`N = ${Q4} ÷ (1.6 × 10⁻¹⁹)`],ans:`N = ${sci(Q4/1.6e-19)}`};
  const I5=pick([5,10,20]), A5=pick([1,2.5,4]), v5=I5/(NCU*A5*1e-6*E);
  const q5={q:tx('q5',{I:I5,A:A5}),steps:['v_d = I ÷ (n·A·e)',`v_d = ${I5} ÷ (8.5 × 10²⁸ × ${A5} × 10⁻⁶ × 1.6 × 10⁻¹⁹)`],ans:`v_d = ${fm(v5*1000)} mm/s`};
  const v6=pick([0.2,0.4,0.5]), E6=pick([0.1,0.2]);
  const q6={q:tx('q6',{v:v6,E:E6}),steps:['μ = v_d ÷ E',`μ = ${v6} × 10⁻³ ÷ ${E6}`],ans:`μ = ${fm(v6*1e-3/E6)} m²/(V·s)`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let I=null, t=null, Q=null, m;
  const as=x.byKind('amp'); if(as[0]) I=as[0].v*as[0].f; else if((m=AMPW.exec(q))){ I=+m[1]*(m[2]==='ka'?1000:1); take(+m[1]); }
  if((m=T_US.exec(q))){ t=+m[1]/1e6; take(+m[1]); } else if((m=T_MS.exec(q))){ t=+m[1]/1000; take(+m[1]); }
  else if((m=T_H.exec(q))){ t=+m[1]*3600; take(+m[1]); } else if((m=T_MIN.exec(q))){ t=+m[1]*60; take(+m[1]); } else if((m=T_S.exec(q))){ t=+m[1]; take(+m[1]); }
  if((m=MAH.exec(q))){ Q=+m[1]*3.6; take(+m[1]); } else if((m=COUL.exec(q))){ Q=+m[1]; take(Q); }
  if(I!=null) setP('I',I); if(t!=null) setP('t',t);
  if(Q!=null){ if(I!=null&&t==null) setP('t',Q/I,tx('und.t',{Q:fm(Q),t:fm(Q/I)})); else if(t!=null&&I==null) setP('I',Q/t,tx('und.I',{Q:fm(Q),I:fm(Q/t)}));
    else if(I==null&&t==null) setP('t',Q/x.p.I,tx('und.t',{Q:fm(Q),t:fm(Q/x.p.I)})); }
},
tests:[
  ["en","a phone battery of 3000 mAh charging at 1.5 A","phone",{"I":1.5,"t":7200}],
  ["en","how much charge flows when a torch draws 0.3 A for 3 hours?","torch",{"I":0.3,"t":10800}],
  ["en","car battery cranking the engine: 200 A for 3 seconds","car",{"I":200,"t":3}],
  ["en","a lightning stroke of 30000 A lasting 0.2 ms","lightning",{"I":30000,"t":0.0002}],
  ["es","un celular de 4000 mAh se carga con 2 A","phone",{"I":2,"t":7200}],
  ["es","un rayo de 30000 A durante 0.2 ms: ¿cuánta carga eléctrica?","lightning",{"I":30000,"t":0.0002}],
  ["hi","मोबाइल की 3000 mAh बैटरी 1.5 A से चार्ज होती है","phone",{"I":1.5,"t":7200}],
  ["hi","टॉर्च में 0.3 A धारा 3 घंटे बहती है, आवेश कितना?","torch",{"I":0.3,"t":10800}],
  ["te","కారు బ్యాటరీ స్టార్టర్‌కు 200 A, 3 సెకన్లు","car",{"I":200,"t":3}],
  ["te","పిడుగులో 30000 A ప్రవాహం 0.2 ms ఉంటుంది","lightning",{"I":30000,"t":0.0002}],
  ["ta","கைப்பேசி 3000 mAh மின்கலம், 1.5 A மின்னோட்டத்தில் சார்ஜ்","phone",{"I":1.5,"t":7200}],
  ["ta","டார்ச்சில் 0.3 A மின்னோட்டம் 3 மணி நேரம், மின்னூட்டம் எவ்வளவு?","torch",{"I":0.3,"t":10800}],
  ["kn","ಕಾರಿನ ಬ್ಯಾಟರಿ ಸ್ಟಾರ್ಟರ್‌ಗೆ 200 A, 3 ಸೆಕೆಂಡ್","car",{"I":200,"t":3}],
  ["kn","ಸಿಡಿಲಿನಲ್ಲಿ 30000 A ಪ್ರವಾಹ 0.2 ms","lightning",{"I":30000,"t":0.0002}],
  ["en","drift velocity of electrons in house wiring carrying 10 A","drift",{"I":10}],
  ["es","velocidad de deriva de los electrones en la instalación eléctrica de casa con 10 A","drift",{"I":10}],
  ["hi","घर की वायरिंग में 10 A धारा पर इलेक्ट्रॉनों का अपवाह वेग","drift",{"I":10}],
  ["te","ఇంటి వైరింగ్‌లో 10 A ప్రవాహంలో ఎలక్ట్రాన్ల అపసర వేగం","drift",{"I":10}],
  ["ta","வீட்டு மின்வடத்தில் 10 A மின்னோட்டத்தில் எலக்ட்ரான்களின் இழுப்புத் திசைவேகம்","drift",{"I":10}],
  ["kn","ಮನೆಯ ವೈರಿಂಗ್‌ನಲ್ಲಿ 10 A ಪ್ರವಾಹದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಅಪವಾಹ ವೇಗ","drift",{"I":10}]
],
i18n:{
 en:{
  "sw.d1":"A copper wire in a house carries a current of {I} A (amperes: how much electricity flows each second).","sw.d2":"Electricity is a flow of tiny <b>electrons</b>. A wire is packed full of them, so each one only needs to creep along slowly.","sw.d3":"Here they creep at just <b>{vd} mm/s</b> (millimetres each second): about {min} minutes to move 1 m. In {t} s they move only {dx} mm.","sw.d4":"The lamp still lights at once, because the push travels down the wire almost as fast as light and moves every electron together.","sw.dSafe":"Safety: only a licensed electrician should work on house wiring.","sw.dTry":"Try it: raise the current slider and watch the \"v_d\" drift speed grow.","sw.phone":"A phone charges with a current of {I} A (amperes: how much electricity flows each second) for {t} s ({h} hours).","sw.torch":"A torch bulb draws {I} A (amperes: how much electricity flows each second) for {t} s ({h} hours).","sw.car":"Starting a car draws a huge {I} A (amperes: how much electricity flows each second) for {t} s.","sw.lightning":"A lightning stroke carries {I} A (amperes: how much electricity flows each second), but only for {t} s.","sw.idea":"<b>Charge</b> is the amount of electricity that flows, counted in C (coulombs). <b>Current</b> is how fast it flows. 1 A means 1 C passing every second.","sw.calc":"Charge = current × time: {I} × {t} = <b>{Q} C</b>. That is about {N} electrons: a huge number!","sw.phone2":"Phone batteries use mA·h: {Q} C is the same as {mah} mA·h.","sw.torch2":"When the cells run out of stored charge, the torch goes dim.","sw.car2":"A big current for a short time; the car refills the battery as it drives.","sw.light2s":"A huge current for a tiny time carries only {Q} C, less than a phone battery holds. Stay indoors in a thunderstorm.","sw.light2b":"That is a lot of charge in one flash. Stay indoors in a thunderstorm.","sw.try":"Try it: double the time slider and watch the charge \"Q =\" double.",
  "ex.drift":"🏠 House wiring: electron drift speed","v.vd":"drift speed v_d","v.Ew":"field in the wire E = ρI ÷ A","v.mu":"mobility μ = v_d ÷ E","v.tau":"relaxation time τ","v.dx":"distance drifted in time t","t1d":"In a 1.5 mm² copper wire carrying {I} A, the electrons drift at only v_d = I ÷ (n·A·e) = {vd} mm/s: about {tm} minutes to move 1 m.","t2d":"The field in the wire is only {E} V/m, so the mobility is μ = v_d ÷ E = {mu} m²/(V·s). Between collisions an electron moves freely for about τ = {tau} × 10⁻¹⁴ s; more collisions mean more resistivity, ρ = m ÷ (ne²τ).","t3d":"Ask: if electrons crawl at {vd} mm/s, why does the lamp light the moment you press the switch? (The field travels along the wire almost at the speed of light and pushes every electron at once.)","t4.drift":"Only a licensed electrician should work on house wiring. A thicker wire (bigger A) gives a slower drift and less heating for the same current.","t5d":"In {t} s the electrons drift just {dx} mm, yet {Q} C of charge passes every point of the wire.","q1d":"On the board: a copper wire of cross-section 1.5 mm² carries {I} A. Find the drift speed of its electrons. (n = 8.5 × 10²⁸ electrons per m³, e = 1.6 × 10⁻¹⁹ C)","q5":"A copper wire of cross-section {A} mm² carries {I} A. Find the drift speed. (n = 8.5 × 10²⁸ /m³, e = 1.6 × 10⁻¹⁹ C)","q6":"Electrons in a wire drift at {v} mm/s when the field inside is {E} V/m. Find their mobility.",
  "name":"Current & Charge",
  "fsub":"charge Q (coulombs) = current I (amperes) × time t (seconds)",
  "idea":"Current is the rate at which charge flows. One ampere means one coulomb (about 6.24 × 10¹⁸ electrons) passing a point every second.",
  "p.I":"current I","p.t":"time t",
  "ex.phone":"📱 Charging a phone","ex.torch":"🔦 Torch battery","ex.car":"🚗 Starting a car","ex.lightning":"🌩️ Lightning stroke",
  "v.I":"current","v.t":"time","v.Q":"charge Q","v.mah":"same as","v.N":"electrons passing",
  "t1":"Q = I × t = {I} A × {t} s = {Q} C: that much charge flows past every point of the wire.",
  "t2":"One coulomb is about 6.24 × 10¹⁸ electrons, so {N} electrons pass the counter.",
  "t3":"Ask: if the current doubles and the time halves, what happens to the charge? (Nothing: Q = It is still {Q} C.)",
  "t4.phone":"Battery capacity is printed in mA·h: 1 mA·h = 3.6 C, so {mah} mA·h is {Q} C of charge.",
  "t4.torch":"A torch goes dim when its cells have given out their stored charge. A smaller current (a dimmer bulb or an LED) makes the same charge last longer.",
  "t4.car":"Starting an engine needs a huge current for a few seconds ({Q} C). While you drive, the alternator puts that charge back into the battery.",
  "t4.lightning":"A lightning stroke has an enormous current but lasts a tiny time, so it carries only about {Q} C, less than a phone battery holds. Stay indoors in a thunderstorm.",
  "q1":"On the board: a current of {I} A flows for {t} s. How much charge passes?",
  "s1c":"1 mA·h = 3.6 C, so {Q} C = {mah} mA·h",
  "q2":"A {mah} mA·h phone battery is charged with a steady {I} A. How long does a full charge take (from empty)?",
  "s2a":"Q = {mah} mA·h × 3.6 = {Q} C",
  "q3":"{Q} C of charge flows through a lamp in {t} s. What is the current?",
  "q4":"How many electrons make up a charge of {Q} C? (charge of one electron e = 1.6 × 10⁻¹⁹ C)",
  "und.t":"charge {Q} C → t = Q ÷ I = {t} s","und.I":"charge {Q} C → I = Q ÷ t = {I} A",
  "c.cur":"current","c.e":"electrons","c.count":"counted","c.time":"time t (s)","c.charge":"charge Q (C)"
 },
 es:{
  "sw.d1":"Un cable de cobre de una casa lleva una corriente de {I} A (amperios: cuánta electricidad pasa cada segundo).","sw.d2":"La electricidad es un flujo de diminutos <b>electrones</b>. Un cable está lleno de ellos, así que cada uno solo necesita avanzar muy despacio.","sw.d3":"Aquí avanzan a solo <b>{vd} mm/s</b> (milímetros cada segundo): unos {min} minutos para moverse 1 m. En {t} s se mueven solo {dx} mm.","sw.d4":"Aun así la lámpara se enciende al instante, porque el empuje viaja por el cable casi tan rápido como la luz y mueve todos los electrones a la vez.","sw.dSafe":"Seguridad: solo un electricista autorizado debe trabajar en la instalación eléctrica de una casa.","sw.dTry":"Pruébalo: sube el control de la corriente y mira cómo crece la velocidad de deriva \"v_d\".","sw.phone":"Un celular se carga con una corriente de {I} A (amperios: cuánta electricidad pasa cada segundo) durante {t} s ({h} horas).","sw.torch":"La bombilla de una linterna usa {I} A (amperios: cuánta electricidad pasa cada segundo) durante {t} s ({h} horas).","sw.car":"Arrancar un coche usa unos enormes {I} A (amperios: cuánta electricidad pasa cada segundo) durante {t} s.","sw.lightning":"Un rayo lleva {I} A (amperios: cuánta electricidad pasa cada segundo), pero solo durante {t} s.","sw.idea":"La <b>carga</b> es la cantidad de electricidad que pasa, contada en C (culombios). La <b>corriente</b> es lo rápido que pasa. 1 A significa que pasa 1 C cada segundo.","sw.calc":"Carga = corriente × tiempo: {I} × {t} = <b>{Q} C</b>. Eso son unos {N} electrones: ¡un número enorme!","sw.phone2":"Las baterías de celular usan mA·h: {Q} C es lo mismo que {mah} mA·h.","sw.torch2":"Cuando las pilas se quedan sin carga guardada, la linterna se apaga poco a poco.","sw.car2":"Una corriente grande durante poco tiempo; el coche vuelve a cargar la batería mientras anda.","sw.light2s":"Una corriente enorme durante un instante lleva solo {Q} C, menos de lo que guarda la batería de un celular. Quédate bajo techo durante una tormenta eléctrica.","sw.light2b":"Es mucha carga en un solo destello. Quédate bajo techo durante una tormenta eléctrica.","sw.try":"Pruébalo: duplica el control del tiempo y mira cómo la carga \"Q =\" se duplica.",
  "ex.drift":"🏠 Instalación eléctrica de casa: velocidad de deriva","v.vd":"velocidad de deriva v_d","v.Ew":"campo en el cable E = ρI ÷ A","v.mu":"movilidad μ = v_d ÷ E","v.tau":"tiempo de relajación τ","v.dx":"distancia recorrida en el tiempo t","t1d":"En un cable de cobre de 1,5 mm² con {I} A, los electrones derivan a solo v_d = I ÷ (n·A·e) = {vd} mm/s: unos {tm} minutos para avanzar 1 m.","t2d":"El campo en el cable es de solo {E} V/m, así que la movilidad es μ = v_d ÷ E = {mu} m²/(V·s). Entre choques un electrón se mueve libre unos τ = {tau} × 10⁻¹⁴ s; más choques significan más resistividad, ρ = m ÷ (ne²τ).","t3d":"Pregunta: si los electrones avanzan a {vd} mm/s, ¿por qué la lámpara se enciende en cuanto pulsas el interruptor? (El campo viaja por el cable casi a la velocidad de la luz y empuja a todos los electrones a la vez.)","t4.drift":"Solo un electricista autorizado debe trabajar en la instalación de una casa. Un cable más grueso (A mayor) da una deriva más lenta y menos calor con la misma corriente.","t5d":"En {t} s los electrones avanzan apenas {dx} mm, y aun así pasan {Q} C de carga por cada punto del cable.","q1d":"En la pizarra: un cable de cobre de 1,5 mm² de sección lleva {I} A. Halla la velocidad de deriva de sus electrones. (n = 8,5 × 10²⁸ electrones por m³, e = 1,6 × 10⁻¹⁹ C)","q5":"Un cable de cobre de {A} mm² de sección lleva {I} A. Halla la velocidad de deriva. (n = 8,5 × 10²⁸ /m³, e = 1,6 × 10⁻¹⁹ C)","q6":"Los electrones de un cable derivan a {v} mm/s cuando el campo dentro es {E} V/m. Halla su movilidad.",
  "name":"Corriente y carga",
  "fsub":"carga Q (culombios) = corriente I (amperios) × tiempo t (segundos)",
  "idea":"La corriente es el ritmo al que fluye la carga. Un amperio es un culombio (unos 6.24 × 10¹⁸ electrones) que pasa por un punto cada segundo.",
  "p.I":"corriente I","p.t":"tiempo t",
  "ex.phone":"📱 Cargar un celular","ex.torch":"🔦 Pila de linterna","ex.car":"🚗 Arrancar un coche","ex.lightning":"🌩️ Descarga de un rayo",
  "v.I":"corriente","v.t":"tiempo","v.Q":"carga Q","v.mah":"equivale a","v.N":"electrones que pasan",
  "t1":"Q = I × t = {I} A × {t} s = {Q} C: esa carga pasa por cada punto del cable.",
  "t2":"Un culombio son unos 6.24 × 10¹⁸ electrones, así que por el contador pasan {N} electrones.",
  "t3":"Pregunta: si la corriente se duplica y el tiempo se reduce a la mitad, ¿qué pasa con la carga? (Nada: Q = It sigue siendo {Q} C.)",
  "t4.phone":"La capacidad de la batería se indica en mA·h: 1 mA·h = 3.6 C, así que {mah} mA·h son {Q} C de carga.",
  "t4.torch":"Una linterna se apaga poco a poco cuando sus pilas han entregado la carga guardada. Con menos corriente (un foco más débil o un LED) la misma carga dura más.",
  "t4.car":"Arrancar un motor exige una corriente enorme durante unos segundos ({Q} C). Mientras conduces, el alternador devuelve esa carga a la batería.",
  "t4.lightning":"Un rayo tiene una corriente enorme pero dura muy poco, así que solo lleva unos {Q} C, menos de lo que guarda la batería de un celular. Quédate bajo techo durante una tormenta.",
  "q1":"En la pizarra: una corriente de {I} A circula durante {t} s. ¿Cuánta carga pasa?",
  "s1c":"1 mA·h = 3.6 C, así que {Q} C = {mah} mA·h",
  "q2":"Una batería de celular de {mah} mA·h se carga con {I} A constantes. ¿Cuánto tarda una carga completa (desde vacía)?",
  "s2a":"Q = {mah} mA·h × 3.6 = {Q} C",
  "q3":"Por una lámpara pasan {Q} C de carga en {t} s. ¿Cuál es la corriente?",
  "q4":"¿Cuántos electrones forman una carga de {Q} C? (carga de un electrón e = 1.6 × 10⁻¹⁹ C)",
  "und.t":"carga {Q} C → t = Q ÷ I = {t} s","und.I":"carga {Q} C → I = Q ÷ t = {I} A",
  "c.cur":"corriente","c.e":"electrones","c.count":"contados","c.time":"tiempo t (s)","c.charge":"carga Q (C)"
 },
 hi:{
  "sw.d1":"घर का एक तांबे का तार {I} A (एम्पियर: हर सेकंड कितनी बिजली बहती है) की धारा ले जाता है।","sw.d2":"बिजली बहुत छोटे <b>इलेक्ट्रॉनों</b> का बहाव है। तार उनसे भरा होता है, इसलिए हर एक को बस धीरे-धीरे खिसकना होता है।","sw.d3":"यहाँ वे केवल <b>{vd} mm/s</b> (हर सेकंड मिलीमीटर) से खिसकते हैं: 1 m चलने में लगभग {min} मिनट। {t} s में वे केवल {dx} mm चलते हैं।","sw.d4":"फिर भी बल्ब तुरंत जलता है, क्योंकि धक्का तार में लगभग प्रकाश जितनी तेज़ी से जाता है और सभी इलेक्ट्रॉनों को एक साथ चलाता है।","sw.dSafe":"सुरक्षा: घर की वायरिंग पर केवल लाइसेंस वाला बिजली मिस्त्री ही काम करे।","sw.dTry":"करके देखिए: धारा का स्लाइडर बढ़ाइए और \"v_d\" अपवाह वेग को बढ़ते देखिए।","sw.phone":"एक फ़ोन {I} A (एम्पियर: हर सेकंड कितनी बिजली बहती है) की धारा से {t} s ({h} घंटे) तक चार्ज होता है।","sw.torch":"टॉर्च का बल्ब {t} s ({h} घंटे) तक {I} A (एम्पियर: हर सेकंड कितनी बिजली बहती है) लेता है।","sw.car":"कार स्टार्ट करने में {t} s तक भारी {I} A (एम्पियर: हर सेकंड कितनी बिजली बहती है) लगते हैं।","sw.lightning":"आकाशीय बिजली {I} A (एम्पियर: हर सेकंड कितनी बिजली बहती है) ले जाती है, पर केवल {t} s के लिए।","sw.idea":"<b>आवेश</b> बहने वाली बिजली की मात्रा है, जिसे C (कूलॉम) में गिनते हैं। <b>धारा</b> बताती है कि वह कितनी तेज़ी से बहती है। 1 A का मतलब है हर सेकंड 1 C गुज़रना।","sw.calc":"आवेश = धारा × समय: {I} × {t} = <b>{Q} C</b>। यह लगभग {N} इलेक्ट्रॉन हैं: बहुत बड़ी संख्या!","sw.phone2":"फ़ोन की बैटरी mA·h में नापी जाती है: {Q} C, {mah} mA·h के बराबर है।","sw.torch2":"जब सेलों का जमा आवेश खत्म होने लगता है, तो टॉर्च धीमी हो जाती है।","sw.car2":"थोड़े समय के लिए बड़ी धारा; कार चलते समय बैटरी को फिर से भर देती है।","sw.light2s":"बहुत थोड़े समय की बहुत बड़ी धारा केवल {Q} C ले जाती है, जो फ़ोन की बैटरी से भी कम है। आँधी-तूफ़ान में घर के अंदर रहिए।","sw.light2b":"एक ही चमक में यह बहुत सारा आवेश है। आँधी-तूफ़ान में घर के अंदर रहिए।","sw.try":"करके देखिए: समय का स्लाइडर दोगुना कीजिए और आवेश \"Q =\" को दोगुना होते देखिए।",
  "ex.drift":"🏠 घर की वायरिंग: इलेक्ट्रॉनों का अपवाह वेग","v.vd":"अपवाह वेग v_d","v.Ew":"तार में क्षेत्र E = ρI ÷ A","v.mu":"गतिशीलता μ = v_d ÷ E","v.tau":"विश्रांति काल τ","v.dx":"समय t में अपवाह दूरी","t1d":"{I} A धारा वाले 1.5 mm² ताँबे के तार में इलेक्ट्रॉन केवल v_d = I ÷ (n·A·e) = {vd} mm/s से अपवाहित होते हैं: 1 m चलने में लगभग {tm} मिनट।","t2d":"तार में क्षेत्र केवल {E} V/m है, इसलिए गतिशीलता μ = v_d ÷ E = {mu} m²/(V·s)। दो टक्करों के बीच इलेक्ट्रॉन लगभग τ = {tau} × 10⁻¹⁴ s स्वतंत्र चलता है; अधिक टक्कर यानी अधिक प्रतिरोधकता, ρ = m ÷ (ne²τ)।","t3d":"पूछिए: यदि इलेक्ट्रॉन {vd} mm/s से रेंगते हैं, तो स्विच दबाते ही बल्ब क्यों जल उठता है? (क्षेत्र तार में लगभग प्रकाश की चाल से फैलता है और हर इलेक्ट्रॉन को एक साथ धकेलता है।)","t4.drift":"घर की वायरिंग पर केवल लाइसेंसधारी बिजली मिस्त्री ही काम करें। मोटा तार (बड़ा A) उसी धारा पर धीमा अपवाह और कम ऊष्मा देता है।","t5d":"{t} s में इलेक्ट्रॉन केवल {dx} mm खिसकते हैं, फिर भी तार के हर बिंदु से {Q} C आवेश गुज़र जाता है।","q1d":"बोर्ड पर: 1.5 mm² अनुप्रस्थ काट वाले ताँबे के तार में {I} A धारा है। इलेक्ट्रॉनों का अपवाह वेग ज्ञात करें। (n = 8.5 × 10²⁸ इलेक्ट्रॉन प्रति m³, e = 1.6 × 10⁻¹⁹ C)","q5":"{A} mm² अनुप्रस्थ काट वाले ताँबे के तार में {I} A धारा है। अपवाह वेग ज्ञात करें। (n = 8.5 × 10²⁸ /m³, e = 1.6 × 10⁻¹⁹ C)","q6":"किसी तार में भीतर का क्षेत्र {E} V/m होने पर इलेक्ट्रॉन {v} mm/s से अपवाहित होते हैं। उनकी गतिशीलता ज्ञात करें।",
  "name":"विद्युत धारा और आवेश",
  "fsub":"आवेश Q (कूलॉम) = धारा I (एम्पियर) × समय t (सेकंड)",
  "idea":"आवेश के प्रवाह की दर को धारा कहते हैं। एक एम्पियर का अर्थ है हर सेकंड किसी बिंदु से एक कूलॉम (लगभग 6.24 × 10¹⁸ इलेक्ट्रॉन) गुज़रना।",
  "p.I":"धारा I","p.t":"समय t",
  "ex.phone":"📱 फ़ोन चार्ज करना","ex.torch":"🔦 टॉर्च की बैटरी","ex.car":"🚗 कार स्टार्ट करना","ex.lightning":"🌩️ आकाशीय बिजली",
  "v.I":"धारा","v.t":"समय","v.Q":"आवेश Q","v.mah":"इसके बराबर","v.N":"गुज़रे इलेक्ट्रॉन",
  "t1":"Q = I × t = {I} A × {t} s = {Q} C: तार के हर बिंदु से इतना आवेश गुज़रता है।",
  "t2":"एक कूलॉम में लगभग 6.24 × 10¹⁸ इलेक्ट्रॉन होते हैं, इसलिए गिनती बिंदु से {N} इलेक्ट्रॉन गुज़रते हैं।",
  "t3":"पूछिए: धारा दोगुनी और समय आधा कर दें तो आवेश का क्या होगा? (कुछ नहीं: Q = It अब भी {Q} C है।)",
  "t4.phone":"बैटरी की क्षमता mA·h में लिखी होती है: 1 mA·h = 3.6 C, इसलिए {mah} mA·h = {Q} C आवेश।",
  "t4.torch":"जब सेल अपना संचित आवेश दे चुकते हैं तो टॉर्च मंद पड़ जाती है। कम धारा (मंद बल्ब या एलईडी) से वही आवेश ज़्यादा देर चलता है।",
  "t4.car":"इंजन स्टार्ट करने में कुछ सेकंड के लिए बहुत बड़ी धारा ({Q} C) लगती है। गाड़ी चलते समय ऑल्टरनेटर वह आवेश बैटरी में लौटा देता है।",
  "t4.lightning":"तड़ित में धारा बहुत बड़ी होती है पर समय बहुत कम, इसलिए आवेश केवल लगभग {Q} C होता है, फ़ोन की बैटरी से भी कम। आँधी-तूफ़ान में घर के अंदर रहें।",
  "q1":"बोर्ड पर: {I} A की धारा {t} s तक बहती है। कितना आवेश गुज़रता है?",
  "s1c":"1 mA·h = 3.6 C, इसलिए {Q} C = {mah} mA·h",
  "q2":"{mah} mA·h की फ़ोन बैटरी को {I} A की स्थिर धारा से चार्ज किया जाता है। ख़ाली से पूरा चार्ज होने में कितना समय लगेगा?",
  "s2a":"Q = {mah} mA·h × 3.6 = {Q} C",
  "q3":"एक लैंप से {t} s में {Q} C आवेश गुज़रता है। धारा कितनी है?",
  "q4":"{Q} C आवेश में कितने इलेक्ट्रॉन होते हैं? (एक इलेक्ट्रॉन का आवेश e = 1.6 × 10⁻¹⁹ C)",
  "und.t":"आवेश {Q} C → t = Q ÷ I = {t} s","und.I":"आवेश {Q} C → I = Q ÷ t = {I} A",
  "c.cur":"धारा","c.e":"इलेक्ट्रॉन","c.count":"गिने गए","c.time":"समय t (s)","c.charge":"आवेश Q (C)"
 },
 te:{
  "sw.d1":"ఇంట్లోని ఒక రాగి తీగ {I} A (ఆంపియర్లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ప్రవహిస్తుంది) విద్యుత్ ప్రవాహాన్ని మోస్తుంది.","sw.d2":"విద్యుత్ అంటే చాలా చిన్న <b>ఎలక్ట్రాన్ల</b> ప్రవాహం. తీగ వాటితో నిండి ఉంటుంది, కాబట్టి ఒక్కొక్కటి నెమ్మదిగా పాకితే చాలు.","sw.d3":"ఇక్కడ అవి కేవలం <b>{vd} mm/s</b> (ప్రతి సెకనుకు మిల్లీమీటర్లు) వేగంతో పాకుతాయి: 1 m కదలడానికి సుమారు {min} నిమిషాలు. {t} s లో అవి కేవలం {dx} mm కదులుతాయి.","sw.d4":"అయినా దీపం వెంటనే వెలుగుతుంది, ఎందుకంటే తోపు తీగ వెంట దాదాపు కాంతి అంత వేగంగా ప్రయాణించి అన్ని ఎలక్ట్రాన్లనూ ఒకేసారి కదిలిస్తుంది.","sw.dSafe":"భద్రత: ఇంటి వైరింగ్‌పై లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే పని చేయాలి.","sw.dTry":"ప్రయత్నించండి: విద్యుత్ ప్రవాహం స్లైడర్‌ను పెంచి \"v_d\" అపసర వేగం పెరగడం చూడండి.","sw.phone":"ఒక ఫోన్ {I} A (ఆంపియర్లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ప్రవహిస్తుంది) ప్రవాహంతో {t} s ({h} గంటలు) ఛార్జ్ అవుతుంది.","sw.torch":"టార్చ్ బల్బు {t} s ({h} గంటలు) పాటు {I} A (ఆంపియర్లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ప్రవహిస్తుంది) తీసుకుంటుంది.","sw.car":"కారు స్టార్ట్ చేయడానికి {t} s పాటు భారీగా {I} A (ఆంపియర్లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ప్రవహిస్తుంది) కావాలి.","sw.lightning":"పిడుగు {I} A (ఆంపియర్లు: ప్రతి సెకనుకు ఎంత విద్యుత్ ప్రవహిస్తుంది) మోస్తుంది, కానీ కేవలం {t} s మాత్రమే.","sw.idea":"<b>ఆవేశం</b> అంటే ప్రవహించే విద్యుత్ మొత్తం, దాన్ని C (కూలుంబ్‌లు) లో లెక్కిస్తాం. <b>విద్యుత్ ప్రవాహం</b> అంటే అది ఎంత వేగంగా ప్రవహిస్తుంది. 1 A అంటే ప్రతి సెకనుకు 1 C వెళ్లడం.","sw.calc":"ఆవేశం = విద్యుత్ ప్రవాహం × కాలం: {I} × {t} = <b>{Q} C</b>. అంటే సుమారు {N} ఎలక్ట్రాన్లు: చాలా పెద్ద సంఖ్య!","sw.phone2":"ఫోన్ బ్యాటరీలు mA·h వాడతాయి: {Q} C అంటే {mah} mA·h కు సమానం.","sw.torch2":"సెల్స్‌లో నిల్వ ఉన్న ఆవేశం అయిపోతున్నప్పుడు టార్చ్ మసకబారుతుంది.","sw.car2":"కొద్ది సేపు పెద్ద ప్రవాహం; కారు నడుస్తున్నప్పుడు బ్యాటరీని మళ్ళీ నింపుతుంది.","sw.light2s":"చాలా కొద్ది సేపు చాలా పెద్ద ప్రవాహం కేవలం {Q} C మోస్తుంది, ఫోన్ బ్యాటరీలో ఉండేదానికంటే తక్కువ. ఉరుములతో కూడిన వానలో ఇంట్లోనే ఉండండి.","sw.light2b":"ఒక్క మెరుపులో ఇది చాలా ఆవేశం. ఉరుములతో కూడిన వానలో ఇంట్లోనే ఉండండి.","sw.try":"ప్రయత్నించండి: కాలం స్లైడర్‌ను రెట్టింపు చేసి ఆవేశం \"Q =\" రెట్టింపు కావడం చూడండి.",
  "ex.drift":"🏠 ఇంటి వైరింగ్: ఎలక్ట్రాన్ల అపసర వేగం","v.vd":"అపసర వేగం v_d","v.Ew":"తీగలో క్షేత్రం E = ρI ÷ A","v.mu":"చలనశీలత μ = v_d ÷ E","v.tau":"విశ్రాంతి కాలం τ","v.dx":"కాలం t లో అపసర దూరం","t1d":"{I} A ప్రవహించే 1.5 mm² రాగి తీగలో ఎలక్ట్రాన్లు కేవలం v_d = I ÷ (n·A·e) = {vd} mm/s తో అపసరిస్తాయి: 1 m కదలడానికి సుమారు {tm} నిమిషాలు.","t2d":"తీగలో క్షేత్రం కేవలం {E} V/m, కాబట్టి చలనశీలత μ = v_d ÷ E = {mu} m²/(V·s). రెండు అభిఘాతాల మధ్య ఎలక్ట్రాన్ సుమారు τ = {tau} × 10⁻¹⁴ s స్వేచ్ఛగా కదులుతుంది; ఎక్కువ అభిఘాతాలు అంటే ఎక్కువ విశిష్ట నిరోధం, ρ = m ÷ (ne²τ).","t3d":"అడగండి: ఎలక్ట్రాన్లు {vd} mm/s తో పాకుతుంటే, స్విచ్ నొక్కగానే బల్బు ఎందుకు వెలుగుతుంది? (క్షేత్రం తీగ వెంట దాదాపు కాంతి వేగంతో వ్యాపించి ప్రతి ఎలక్ట్రాన్‌ను ఒకేసారి నెడుతుంది.)","t4.drift":"ఇంటి వైరింగ్‌పై లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్ మాత్రమే పని చేయాలి. మందమైన తీగ (పెద్ద A) అదే ప్రవాహానికి నెమ్మదైన అపసరం, తక్కువ వేడి ఇస్తుంది.","t5d":"{t} s లో ఎలక్ట్రాన్లు కేవలం {dx} mm అపసరిస్తాయి, అయినా తీగలోని ప్రతి బిందువు గుండా {Q} C ఆవేశం వెళ్తుంది.","q1d":"బోర్డుపై: 1.5 mm² అడ్డుకోత గల రాగి తీగలో {I} A ప్రవాహం. దాని ఎలక్ట్రాన్ల అపసర వేగం కనుగొనండి. (n = 8.5 × 10²⁸ ఎలక్ట్రాన్లు/m³, e = 1.6 × 10⁻¹⁹ C)","q5":"{A} mm² అడ్డుకోత గల రాగి తీగలో {I} A ప్రవాహం. అపసర వేగం కనుగొనండి. (n = 8.5 × 10²⁸ /m³, e = 1.6 × 10⁻¹⁹ C)","q6":"ఒక తీగలో లోపలి క్షేత్రం {E} V/m ఉన్నప్పుడు ఎలక్ట్రాన్లు {v} mm/s తో అపసరిస్తాయి. వాటి చలనశీలత కనుగొనండి.",
  "name":"విద్యుత్ ప్రవాహం, ఆవేశం",
  "fsub":"ఆవేశం Q (కూలుంబ్‌లు) = విద్యుత్ ప్రవాహం I (ఆంపియర్‌లు) × కాలం t (సెకన్లు)",
  "idea":"ఆవేశం ప్రవహించే రేటే విద్యుత్ ప్రవాహం. ఒక ఆంపియర్ అంటే ప్రతి సెకనుకు ఒక బిందువు గుండా ఒక కూలుంబ్ (సుమారు 6.24 × 10¹⁸ ఎలక్ట్రాన్లు) వెళ్లడం.",
  "p.I":"విద్యుత్ ప్రవాహం I","p.t":"కాలం t",
  "ex.phone":"📱 ఫోన్ ఛార్జింగ్","ex.torch":"🔦 టార్చ్ బ్యాటరీ","ex.car":"🚗 కారు స్టార్ట్ చేయడం","ex.lightning":"🌩️ పిడుగు",
  "v.I":"విద్యుత్ ప్రవాహం","v.t":"కాలం","v.Q":"ఆవేశం Q","v.mah":"దీనికి సమానం","v.N":"వెళ్లిన ఎలక్ట్రాన్లు",
  "t1":"Q = I × t = {I} A × {t} s = {Q} C: తీగలోని ప్రతి బిందువు గుండా ఇంత ఆవేశం వెళ్తుంది.",
  "t2":"ఒక కూలుంబ్ అంటే సుమారు 6.24 × 10¹⁸ ఎలక్ట్రాన్లు, కాబట్టి లెక్కించే బిందువు గుండా {N} ఎలక్ట్రాన్లు వెళ్తాయి.",
  "t3":"అడగండి: ప్రవాహం రెట్టింపై కాలం సగమైతే ఆవేశానికి ఏమవుతుంది? (ఏమీ కాదు: Q = It ఇంకా {Q} C.)",
  "t4.phone":"బ్యాటరీ సామర్థ్యం mA·h లో ఉంటుంది: 1 mA·h = 3.6 C, కాబట్టి {mah} mA·h అంటే {Q} C ఆవేశం.",
  "t4.torch":"ఘటాలు నిల్వ ఉన్న ఆవేశాన్ని ఇచ్చేశాక టార్చ్ మసకబారుతుంది. తక్కువ ప్రవాహం (మసక బల్బు లేదా ఎల్ఈడీ) అయితే అదే ఆవేశం ఎక్కువసేపు వస్తుంది.",
  "t4.car":"ఇంజిన్ స్టార్ట్ కావడానికి కొన్ని సెకన్లు భారీ ప్రవాహం ({Q} C) కావాలి. నడుపుతున్నప్పుడు ఆల్టర్నేటర్ ఆ ఆవేశాన్ని బ్యాటరీలోకి తిరిగి నింపుతుంది.",
  "t4.lightning":"పిడుగులో ప్రవాహం చాలా పెద్దది కానీ కాలం చాలా తక్కువ, కాబట్టి ఆవేశం సుమారు {Q} C మాత్రమే, ఫోన్ బ్యాటరీ కంటే తక్కువ. ఉరుముల వానలో ఇంట్లోనే ఉండండి.",
  "q1":"బోర్డుపై: {I} A ప్రవాహం {t} s పాటు ప్రవహిస్తుంది. ఎంత ఆవేశం వెళ్తుంది?",
  "s1c":"1 mA·h = 3.6 C, కాబట్టి {Q} C = {mah} mA·h",
  "q2":"{mah} mA·h ఫోన్ బ్యాటరీని {I} A స్థిర ప్రవాహంతో ఛార్జ్ చేస్తారు. ఖాళీ నుంచి పూర్తిగా నిండటానికి ఎంత సమయం పడుతుంది?",
  "s2a":"Q = {mah} mA·h × 3.6 = {Q} C",
  "q3":"ఒక దీపం గుండా {t} s లో {Q} C ఆవేశం వెళ్తుంది. ప్రవాహం ఎంత?",
  "q4":"{Q} C ఆవేశంలో ఎన్ని ఎలక్ట్రాన్లు ఉంటాయి? (ఒక ఎలక్ట్రాన్ ఆవేశం e = 1.6 × 10⁻¹⁹ C)",
  "und.t":"ఆవేశం {Q} C → t = Q ÷ I = {t} s","und.I":"ఆవేశం {Q} C → I = Q ÷ t = {I} A",
  "c.cur":"ప్రవాహం","c.e":"ఎలక్ట్రాన్లు","c.count":"లెక్కించినవి","c.time":"కాలం t (s)","c.charge":"ఆవేశం Q (C)"
 },
 ta:{
  "sw.d1":"வீட்டில் உள்ள ஒரு செப்புக் கம்பி {I} A (ஆம்பியர்: ஒவ்வொரு விநாடியும் எவ்வளவு மின்சாரம் பாய்கிறது) மின்னோட்டத்தைக் கொண்டு செல்கிறது.","sw.d2":"மின்சாரம் என்பது மிகச் சிறிய <b>எலக்ட்ரான்களின்</b> ஓட்டம். கம்பி அவற்றால் நிறைந்துள்ளது, எனவே ஒவ்வொன்றும் மெதுவாக நகர்ந்தாலே போதும்.","sw.d3":"இங்கே அவை வெறும் <b>{vd} mm/s</b> (ஒவ்வொரு விநாடிக்கும் மில்லிமீட்டர்) வேகத்தில் நகர்கின்றன: 1 m நகர சுமார் {min} நிமிடங்கள். {t} s இல் அவை வெறும் {dx} mm நகர்கின்றன.","sw.d4":"இருந்தாலும் விளக்கு உடனே எரிகிறது, ஏனெனில் தள்ளல் கம்பியில் ஏறக்குறைய ஒளியின் வேகத்தில் பயணித்து எல்லா எலக்ட்ரான்களையும் ஒன்றாக நகர்த்துகிறது.","sw.dSafe":"பாதுகாப்பு: வீட்டு மின்வடத்தில் உரிமம் பெற்ற மின் பணியாளர் மட்டுமே வேலை செய்ய வேண்டும்.","sw.dTry":"முயன்று பாருங்கள்: மின்னோட்ட நகர்த்தியை உயர்த்தி, \"v_d\" இழுப்புத் திசைவேகம் கூடுவதைப் பாருங்கள்.","sw.phone":"ஒரு கைப்பேசி {I} A (ஆம்பியர்: ஒவ்வொரு விநாடியும் எவ்வளவு மின்சாரம் பாய்கிறது) மின்னோட்டத்துடன் {t} s ({h} மணி நேரம்) மின்னேற்றம் பெறுகிறது.","sw.torch":"டார்ச் விளக்கு {t} s ({h} மணி நேரம்) {I} A (ஆம்பியர்: ஒவ்வொரு விநாடியும் எவ்வளவு மின்சாரம் பாய்கிறது) எடுக்கிறது.","sw.car":"காரை இயக்கத் தொடங்க {t} s க்கு மிகப் பெரிய {I} A (ஆம்பியர்: ஒவ்வொரு விநாடியும் எவ்வளவு மின்சாரம் பாய்கிறது) தேவை.","sw.lightning":"மின்னல் {I} A (ஆம்பியர்: ஒவ்வொரு விநாடியும் எவ்வளவு மின்சாரம் பாய்கிறது) கொண்டு செல்கிறது, ஆனால் {t} s க்கு மட்டுமே.","sw.idea":"<b>மின்னூட்டம்</b> என்பது பாயும் மின்சாரத்தின் அளவு, அது C (கூலூம்) இல் எண்ணப்படுகிறது. <b>மின்னோட்டம்</b> என்பது அது எவ்வளவு வேகமாகப் பாய்கிறது என்பது. 1 A என்றால் ஒவ்வொரு விநாடியும் 1 C கடக்கிறது.","sw.calc":"மின்னூட்டம் = மின்னோட்டம் × நேரம்: {I} × {t} = <b>{Q} C</b>. இது சுமார் {N} எலக்ட்ரான்கள்: மிகப் பெரிய எண்!","sw.phone2":"கைப்பேசி மின்கலங்கள் mA·h பயன்படுத்துகின்றன: {Q} C என்பது {mah} mA·h க்குச் சமம்.","sw.torch2":"மின்கலங்களில் சேமித்த மின்னூட்டம் தீரும்போது டார்ச் மங்குகிறது.","sw.car2":"குறுகிய நேரத்துக்குப் பெரிய மின்னோட்டம்; கார் ஓடும்போது மின்கலத்தை மீண்டும் நிரப்புகிறது.","sw.light2s":"மிகக் குறுகிய நேரத்துக்கு மிகப் பெரிய மின்னோட்டம் வெறும் {Q} C மட்டுமே கொண்டு செல்கிறது, கைப்பேசி மின்கலத்தில் இருப்பதை விடக் குறைவு. இடியுடன் கூடிய புயலில் வீட்டுக்குள்ளேயே இருங்கள்.","sw.light2b":"ஒரே மின்னலில் இது நிறைய மின்னூட்டம். இடியுடன் கூடிய புயலில் வீட்டுக்குள்ளேயே இருங்கள்.","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை இரு மடங்காக்கி, மின்னூட்டம் \"Q =\" இரு மடங்காவதைப் பாருங்கள்.",
  "ex.drift":"🏠 வீட்டு மின்வடம்: எலக்ட்ரான்களின் இழுப்புத் திசைவேகம்","v.vd":"இழுப்புத் திசைவேகம் v_d","v.Ew":"கம்பியில் புலம் E = ρI ÷ A","v.mu":"இயக்க எண் μ = v_d ÷ E","v.tau":"தளர்வு நேரம் τ","v.dx":"நேரம் t இல் நகர்ந்த தொலைவு","t1d":"{I} A பாயும் 1.5 mm² செப்புக் கம்பியில் எலக்ட்ரான்கள் வெறும் v_d = I ÷ (n·A·e) = {vd} mm/s வேகத்தில் நகர்கின்றன: 1 m செல்ல சுமார் {tm} நிமிடங்கள்.","t2d":"கம்பியில் புலம் வெறும் {E} V/m, எனவே இயக்க எண் μ = v_d ÷ E = {mu} m²/(V·s). இரு மோதல்களுக்கு இடையே எலக்ட்ரான் சுமார் τ = {tau} × 10⁻¹⁴ s தடையின்றி நகர்கிறது; அதிக மோதல்கள் என்றால் அதிக மின்தடை எண், ρ = m ÷ (ne²τ).","t3d":"கேளுங்கள்: எலக்ட்ரான்கள் {vd} mm/s இல் ஊர்ந்தால், சுவிட்சை அழுத்தியதும் விளக்கு ஏன் உடனே எரிகிறது? (புலம் கம்பி வழியே ஏறத்தாழ ஒளியின் வேகத்தில் பரவி எல்லா எலக்ட்ரான்களையும் ஒரே நேரத்தில் தள்ளுகிறது.)","t4.drift":"வீட்டு மின்வடத்தில் உரிமம் பெற்ற மின்பணியாளர் மட்டுமே வேலை செய்ய வேண்டும். தடிமனான கம்பி (பெரிய A) அதே மின்னோட்டத்துக்கு மெதுவான இழுப்பும் குறைந்த வெப்பமும் தரும்.","t5d":"{t} s இல் எலக்ட்ரான்கள் வெறும் {dx} mm நகர்கின்றன, ஆனாலும் கம்பியின் ஒவ்வொரு புள்ளி வழியாகவும் {Q} C மின்னூட்டம் செல்கிறது.","q1d":"பலகையில்: 1.5 mm² குறுக்குவெட்டுள்ள செப்புக் கம்பியில் {I} A பாய்கிறது. அதன் எலக்ட்ரான்களின் இழுப்புத் திசைவேகத்தைக் காண்க. (n = 8.5 × 10²⁸ எலக்ட்ரான்/m³, e = 1.6 × 10⁻¹⁹ C)","q5":"{A} mm² குறுக்குவெட்டுள்ள செப்புக் கம்பியில் {I} A பாய்கிறது. இழுப்புத் திசைவேகத்தைக் காண்க. (n = 8.5 × 10²⁸ /m³, e = 1.6 × 10⁻¹⁹ C)","q6":"ஒரு கம்பியில் உள்ளே புலம் {E} V/m ஆக இருக்கும்போது எலக்ட்ரான்கள் {v} mm/s இல் நகர்கின்றன. அவற்றின் இயக்க எண்ணைக் காண்க.",
  "name":"மின்னோட்டமும் மின்னூட்டமும்",
  "fsub":"மின்னூட்டம் Q (கூலூம்) = மின்னோட்டம் I (ஆம்பியர்) × நேரம் t (வினாடி)",
  "idea":"மின்னூட்டம் பாயும் வீதமே மின்னோட்டம். ஒரு ஆம்பியர் என்றால் ஒவ்வொரு வினாடியும் ஒரு புள்ளியைக் கடந்து ஒரு கூலூம் (சுமார் 6.24 × 10¹⁸ எலக்ட்ரான்கள்) செல்வது.",
  "p.I":"மின்னோட்டம் I","p.t":"நேரம் t",
  "ex.phone":"📱 கைப்பேசியை மின்னேற்றுதல்","ex.torch":"🔦 டார்ச் மின்கலம்","ex.car":"🚗 காரை இயக்கத் தொடங்குதல்","ex.lightning":"🌩️ மின்னல்",
  "v.I":"மின்னோட்டம்","v.t":"நேரம்","v.Q":"மின்னூட்டம் Q","v.mah":"இதற்குச் சமம்","v.N":"கடந்த எலக்ட்ரான்கள்",
  "t1":"Q = I × t = {I} A × {t} s = {Q} C: கம்பியின் ஒவ்வொரு புள்ளியையும் இவ்வளவு மின்னூட்டம் கடக்கிறது.",
  "t2":"ஒரு கூலூம் என்பது சுமார் 6.24 × 10¹⁸ எலக்ட்ரான்கள், எனவே எண்ணும் புள்ளியை {N} எலக்ட்ரான்கள் கடக்கின்றன.",
  "t3":"கேளுங்கள்: மின்னோட்டம் இருமடங்காகி நேரம் பாதியானால் மின்னூட்டம் என்ன ஆகும்? (மாறாது: Q = It இன்னும் {Q} C.)",
  "t4.phone":"மின்கலத் திறன் mA·h இல் குறிக்கப்படுகிறது: 1 mA·h = 3.6 C, எனவே {mah} mA·h என்பது {Q} C மின்னூட்டம்.",
  "t4.torch":"மின்கலங்கள் சேமித்த மின்னூட்டத்தைக் கொடுத்து முடித்ததும் டார்ச் மங்குகிறது. குறைந்த மின்னோட்டம் (மங்கலான விளக்கு அல்லது எல்இடி) அதே மின்னூட்டத்தை நீண்ட நேரம் நீடிக்கச் செய்யும்.",
  "t4.car":"இயந்திரத்தைத் தொடங்க சில வினாடிகள் மிகப் பெரிய மின்னோட்டம் ({Q} C) தேவை. ஓட்டும்போது ஆல்டர்னேட்டர் அந்த மின்னூட்டத்தை மின்கலத்தில் மீண்டும் நிரப்புகிறது.",
  "t4.lightning":"மின்னலில் மின்னோட்டம் மிகப் பெரியது ஆனால் நேரம் மிகக் குறைவு, எனவே அது சுமார் {Q} C மட்டுமே கொண்டு செல்கிறது, கைப்பேசி மின்கலத்தைவிடக் குறைவு. இடிமழையில் வீட்டுக்குள்ளேயே இருங்கள்.",
  "q1":"பலகையில்: {I} A மின்னோட்டம் {t} s பாய்கிறது. எவ்வளவு மின்னூட்டம் கடக்கிறது?",
  "s1c":"1 mA·h = 3.6 C, எனவே {Q} C = {mah} mA·h",
  "q2":"{mah} mA·h கைப்பேசி மின்கலம் நிலையான {I} A மின்னோட்டத்தில் மின்னேற்றப்படுகிறது. காலியிலிருந்து முழுமையாக நிரம்ப எவ்வளவு நேரம் ஆகும்?",
  "s2a":"Q = {mah} mA·h × 3.6 = {Q} C",
  "q3":"ஒரு விளக்கின் வழியே {t} s இல் {Q} C மின்னூட்டம் பாய்கிறது. மின்னோட்டம் என்ன?",
  "q4":"{Q} C மின்னூட்டத்தில் எத்தனை எலக்ட்ரான்கள் உள்ளன? (ஒரு எலக்ட்ரானின் மின்னூட்டம் e = 1.6 × 10⁻¹⁹ C)",
  "und.t":"மின்னூட்டம் {Q} C → t = Q ÷ I = {t} s","und.I":"மின்னூட்டம் {Q} C → I = Q ÷ t = {I} A",
  "c.cur":"மின்னோட்டம்","c.e":"எலக்ட்ரான்கள்","c.count":"எண்ணியவை","c.time":"நேரம் t (s)","c.charge":"மின்னூட்டம் Q (C)"
 },
 kn:{
  "sw.d1":"ಮನೆಯ ಒಂದು ತಾಮ್ರದ ತಂತಿ {I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ) ವಿದ್ಯುತ್ ಪ್ರವಾಹವನ್ನು ಒಯ್ಯುತ್ತದೆ.","sw.d2":"ವಿದ್ಯುತ್ ಎಂದರೆ ತುಂಬಾ ಸಣ್ಣ <b>ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ</b> ಹರಿವು. ತಂತಿ ಅವುಗಳಿಂದ ತುಂಬಿದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದೂ ನಿಧಾನವಾಗಿ ತೆವಳಿದರೆ ಸಾಕು.","sw.d3":"ಇಲ್ಲಿ ಅವು ಕೇವಲ <b>{vd} mm/s</b> (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮಿಲಿಮೀಟರ್) ವೇಗದಲ್ಲಿ ತೆವಳುತ್ತವೆ: 1 m ಚಲಿಸಲು ಸುಮಾರು {min} ನಿಮಿಷ. {t} s ನಲ್ಲಿ ಅವು ಕೇವಲ {dx} mm ಚಲಿಸುತ್ತವೆ.","sw.d4":"ಆದರೂ ದೀಪ ತಕ್ಷಣ ಉರಿಯುತ್ತದೆ, ಏಕೆಂದರೆ ತಳ್ಳುವಿಕೆ ತಂತಿಯಲ್ಲಿ ಸುಮಾರು ಬೆಳಕಿನಷ್ಟು ವೇಗವಾಗಿ ಸಾಗಿ ಎಲ್ಲ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಟ್ಟಿಗೆ ಚಲಿಸುತ್ತದೆ.","sw.dSafe":"ಸುರಕ್ಷತೆ: ಮನೆಯ ವೈರಿಂಗ್ ಮೇಲೆ ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಕೆಲಸ ಮಾಡಬೇಕು.","sw.dTry":"ಪ್ರಯತ್ನಿಸಿ: ವಿದ್ಯುತ್ ಪ್ರವಾಹದ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ \"v_d\" ಅಪವಾಹ ವೇಗ ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ.","sw.phone":"ಒಂದು ಫೋನ್ {I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ) ಪ್ರವಾಹದಿಂದ {t} s ({h} ಗಂಟೆ) ಚಾರ್ಜ್ ಆಗುತ್ತದೆ.","sw.torch":"ಟಾರ್ಚ್ ಬಲ್ಬು {t} s ({h} ಗಂಟೆ) {I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ) ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.car":"ಕಾರು ಸ್ಟಾರ್ಟ್ ಮಾಡಲು {t} s ವರೆಗೆ ಭಾರೀ {I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ) ಬೇಕು.","sw.lightning":"ಸಿಡಿಲು {I} A (ಆಂಪಿಯರ್: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ) ಒಯ್ಯುತ್ತದೆ, ಆದರೆ ಕೇವಲ {t} s ಮಾತ್ರ.","sw.idea":"<b>ಆವೇಶ</b> ಎಂದರೆ ಹರಿಯುವ ವಿದ್ಯುತ್ತಿನ ಪ್ರಮಾಣ, ಅದನ್ನು C (ಕೂಲಂಬ್) ನಲ್ಲಿ ಎಣಿಸುತ್ತೇವೆ. <b>ವಿದ್ಯುತ್ ಪ್ರವಾಹ</b> ಎಂದರೆ ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಹರಿಯುತ್ತದೆ. 1 A ಎಂದರೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 1 C ಹಾದುಹೋಗುವುದು.","sw.calc":"ಆವೇಶ = ವಿದ್ಯುತ್ ಪ್ರವಾಹ × ಸಮಯ: {I} × {t} = <b>{Q} C</b>. ಇದು ಸುಮಾರು {N} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: ತುಂಬಾ ದೊಡ್ಡ ಸಂಖ್ಯೆ!","sw.phone2":"ಫೋನ್ ಬ್ಯಾಟರಿಗಳು mA·h ಬಳಸುತ್ತವೆ: {Q} C ಎಂದರೆ {mah} mA·h ಗೆ ಸಮ.","sw.torch2":"ಸೆಲ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾದ ಆವೇಶ ಮುಗಿಯುತ್ತಿದ್ದಂತೆ ಟಾರ್ಚ್ ಮಂದವಾಗುತ್ತದೆ.","sw.car2":"ಸ್ವಲ್ಪ ಸಮಯಕ್ಕೆ ದೊಡ್ಡ ಪ್ರವಾಹ; ಕಾರು ಓಡುವಾಗ ಬ್ಯಾಟರಿಯನ್ನು ಮತ್ತೆ ತುಂಬಿಸುತ್ತದೆ.","sw.light2s":"ತುಂಬಾ ಕಡಿಮೆ ಸಮಯದ ಭಾರೀ ಪ್ರವಾಹ ಕೇವಲ {Q} C ಒಯ್ಯುತ್ತದೆ, ಫೋನ್ ಬ್ಯಾಟರಿಯಲ್ಲಿರುವುದಕ್ಕಿಂತ ಕಡಿಮೆ. ಗುಡುಗು ಸಹಿತ ಮಳೆಯಲ್ಲಿ ಮನೆಯೊಳಗೇ ಇರಿ.","sw.light2b":"ಒಂದೇ ಮಿಂಚಿನಲ್ಲಿ ಇದು ತುಂಬಾ ಆವೇಶ. ಗುಡುಗು ಸಹಿತ ಮಳೆಯಲ್ಲಿ ಮನೆಯೊಳಗೇ ಇರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಆವೇಶ \"Q =\" ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.",
  "ex.drift":"🏠 ಮನೆಯ ವೈರಿಂಗ್: ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಅಪವಾಹ ವೇಗ","v.vd":"ಅಪವಾಹ ವೇಗ v_d","v.Ew":"ತಂತಿಯಲ್ಲಿ ಕ್ಷೇತ್ರ E = ρI ÷ A","v.mu":"ಚಲನಶೀಲತೆ μ = v_d ÷ E","v.tau":"ವಿಶ್ರಾಂತಿ ಕಾಲ τ","v.dx":"ಕಾಲ t ಯಲ್ಲಿ ಅಪವಾಹ ದೂರ","t1d":"{I} A ಹರಿಯುವ 1.5 mm² ತಾಮ್ರದ ತಂತಿಯಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕೇವಲ v_d = I ÷ (n·A·e) = {vd} mm/s ವೇಗದಲ್ಲಿ ಅಪವಾಹಗೊಳ್ಳುತ್ತವೆ: 1 m ಸಾಗಲು ಸುಮಾರು {tm} ನಿಮಿಷ.","t2d":"ತಂತಿಯಲ್ಲಿ ಕ್ಷೇತ್ರ ಕೇವಲ {E} V/m, ಆದ್ದರಿಂದ ಚಲನಶೀಲತೆ μ = v_d ÷ E = {mu} m²/(V·s). ಎರಡು ಡಿಕ್ಕಿಗಳ ನಡುವೆ ಎಲೆಕ್ಟ್ರಾನ್ ಸುಮಾರು τ = {tau} × 10⁻¹⁴ s ಮುಕ್ತವಾಗಿ ಚಲಿಸುತ್ತದೆ; ಹೆಚ್ಚು ಡಿಕ್ಕಿ ಎಂದರೆ ಹೆಚ್ಚು ರೋಧಶೀಲತೆ, ρ = m ÷ (ne²τ).","t3d":"ಕೇಳಿ: ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {vd} mm/s ನಲ್ಲಿ ತೆವಳುತ್ತಿದ್ದರೆ, ಸ್ವಿಚ್ ಒತ್ತಿದ ಕೂಡಲೇ ಬಲ್ಬ್ ಏಕೆ ಬೆಳಗುತ್ತದೆ? (ಕ್ಷೇತ್ರ ತಂತಿಯುದ್ದಕ್ಕೂ ಬಹುತೇಕ ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ ಹರಡಿ ಎಲ್ಲ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಮ್ಮೆಗೇ ತಳ್ಳುತ್ತದೆ.)","t4.drift":"ಮನೆಯ ವೈರಿಂಗ್ ಮೇಲೆ ಪರವಾನಗಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮಾತ್ರ ಕೆಲಸ ಮಾಡಬೇಕು. ದಪ್ಪ ತಂತಿ (ದೊಡ್ಡ A) ಅದೇ ಪ್ರವಾಹಕ್ಕೆ ನಿಧಾನ ಅಪವಾಹ ಮತ್ತು ಕಡಿಮೆ ಉಷ್ಣ ಕೊಡುತ್ತದೆ.","t5d":"{t} s ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕೇವಲ {dx} mm ಸರಿಯುತ್ತವೆ, ಆದರೂ ತಂತಿಯ ಪ್ರತಿ ಬಿಂದುವಿನ ಮೂಲಕ {Q} C ಆವೇಶ ಹಾದುಹೋಗುತ್ತದೆ.","q1d":"ಫಲಕದಲ್ಲಿ: 1.5 mm² ಅಡ್ಡಛೇದದ ತಾಮ್ರದ ತಂತಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹ. ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಅಪವಾಹ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. (n = 8.5 × 10²⁸ ಎಲೆಕ್ಟ್ರಾನ್/m³, e = 1.6 × 10⁻¹⁹ C)","q5":"{A} mm² ಅಡ್ಡಛೇದದ ತಾಮ್ರದ ತಂತಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹ. ಅಪವಾಹ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. (n = 8.5 × 10²⁸ /m³, e = 1.6 × 10⁻¹⁹ C)","q6":"ಒಂದು ತಂತಿಯೊಳಗೆ ಕ್ಷೇತ್ರ {E} V/m ಇದ್ದಾಗ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {v} mm/s ನಲ್ಲಿ ಅಪವಾಹಗೊಳ್ಳುತ್ತವೆ. ಅವುಗಳ ಚಲನಶೀಲತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ ಮತ್ತು ಆವೇಶ",
  "fsub":"ಆವೇಶ Q (ಕೂಲಂ) = ವಿದ್ಯುತ್ ಪ್ರವಾಹ I (ಆಂಪಿಯರ್) × ಸಮಯ t (ಸೆಕೆಂಡ್)",
  "idea":"ಆವೇಶ ಹರಿಯುವ ದರವೇ ವಿದ್ಯುತ್ ಪ್ರವಾಹ. ಒಂದು ಆಂಪಿಯರ್ ಎಂದರೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಒಂದು ಬಿಂದುವಿನ ಮೂಲಕ ಒಂದು ಕೂಲಂ (ಸುಮಾರು 6.24 × 10¹⁸ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು) ಹಾದುಹೋಗುವುದು.",
  "p.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I","p.t":"ಸಮಯ t",
  "ex.phone":"📱 ಫೋನ್ ಚಾರ್ಜ್ ಮಾಡುವುದು","ex.torch":"🔦 ಟಾರ್ಚ್ ಬ್ಯಾಟರಿ","ex.car":"🚗 ಕಾರು ಸ್ಟಾರ್ಟ್ ಮಾಡುವುದು","ex.lightning":"🌩️ ಸಿಡಿಲು",
  "v.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ","v.t":"ಸಮಯ","v.Q":"ಆವೇಶ Q","v.mah":"ಇದಕ್ಕೆ ಸಮ","v.N":"ಹಾದುಹೋದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು",
  "t1":"Q = I × t = {I} A × {t} s = {Q} C: ತಂತಿಯ ಪ್ರತಿ ಬಿಂದುವಿನ ಮೂಲಕ ಇಷ್ಟು ಆವೇಶ ಹಾದುಹೋಗುತ್ತದೆ.",
  "t2":"ಒಂದು ಕೂಲಂ ಸುಮಾರು 6.24 × 10¹⁸ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು, ಆದ್ದರಿಂದ ಎಣಿಕೆಯ ಬಿಂದುವಿನ ಮೂಲಕ {N} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹಾದುಹೋಗುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಪ್ರವಾಹ ಎರಡರಷ್ಟಾಗಿ ಸಮಯ ಅರ್ಧವಾದರೆ ಆವೇಶಕ್ಕೆ ಏನಾಗುತ್ತದೆ? (ಏನೂ ಇಲ್ಲ: Q = It ಇನ್ನೂ {Q} C.)",
  "t4.phone":"ಬ್ಯಾಟರಿ ಸಾಮರ್ಥ್ಯವನ್ನು mA·h ನಲ್ಲಿ ಬರೆಯುತ್ತಾರೆ: 1 mA·h = 3.6 C, ಆದ್ದರಿಂದ {mah} mA·h ಎಂದರೆ {Q} C ಆವೇಶ.",
  "t4.torch":"ಕೋಶಗಳು ಸಂಗ್ರಹಿಸಿದ ಆವೇಶವನ್ನು ಕೊಟ್ಟು ಮುಗಿಸಿದಾಗ ಟಾರ್ಚ್ ಮಂದವಾಗುತ್ತದೆ. ಕಡಿಮೆ ಪ್ರವಾಹ (ಮಂದ ಬಲ್ಬ್ ಅಥವಾ ಎಲ್ಇಡಿ) ಅದೇ ಆವೇಶವನ್ನು ಹೆಚ್ಚು ಹೊತ್ತು ಬಾಳಿಸುತ್ತದೆ.",
  "t4.car":"ಎಂಜಿನ್ ಸ್ಟಾರ್ಟ್ ಆಗಲು ಕೆಲವು ಸೆಕೆಂಡ್ ಭಾರಿ ಪ್ರವಾಹ ({Q} C) ಬೇಕು. ಓಡಿಸುವಾಗ ಆಲ್ಟರ್ನೇಟರ್ ಆ ಆವೇಶವನ್ನು ಬ್ಯಾಟರಿಗೆ ಮರಳಿ ತುಂಬುತ್ತದೆ.",
  "t4.lightning":"ಸಿಡಿಲಿನಲ್ಲಿ ಪ್ರವಾಹ ಅಗಾಧ, ಆದರೆ ಸಮಯ ಬಹಳ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅದು ಸುಮಾರು {Q} C ಮಾತ್ರ ಒಯ್ಯುತ್ತದೆ, ಫೋನ್ ಬ್ಯಾಟರಿಗಿಂತ ಕಡಿಮೆ. ಗುಡುಗು ಮಳೆಯಲ್ಲಿ ಮನೆಯೊಳಗೇ ಇರಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {I} A ಪ್ರವಾಹ {t} s ಹರಿಯುತ್ತದೆ. ಎಷ್ಟು ಆವೇಶ ಹಾದುಹೋಗುತ್ತದೆ?",
  "s1c":"1 mA·h = 3.6 C, ಆದ್ದರಿಂದ {Q} C = {mah} mA·h",
  "q2":"{mah} mA·h ಫೋನ್ ಬ್ಯಾಟರಿಯನ್ನು ಸ್ಥಿರ {I} A ಪ್ರವಾಹದಿಂದ ಚಾರ್ಜ್ ಮಾಡಲಾಗುತ್ತದೆ. ಖಾಲಿಯಿಂದ ಪೂರ್ಣ ಚಾರ್ಜ್‌ಗೆ ಎಷ್ಟು ಸಮಯ?",
  "s2a":"Q = {mah} mA·h × 3.6 = {Q} C",
  "q3":"ಒಂದು ದೀಪದ ಮೂಲಕ {t} s ನಲ್ಲಿ {Q} C ಆವೇಶ ಹರಿಯುತ್ತದೆ. ಪ್ರವಾಹ ಎಷ್ಟು?",
  "q4":"{Q} C ಆವೇಶದಲ್ಲಿ ಎಷ್ಟು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿವೆ? (ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್‌ನ ಆವೇಶ e = 1.6 × 10⁻¹⁹ C)",
  "und.t":"ಆವೇಶ {Q} C → t = Q ÷ I = {t} s","und.I":"ಆವೇಶ {Q} C → I = Q ÷ t = {I} A",
  "c.cur":"ಪ್ರವಾಹ","c.e":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","c.count":"ಎಣಿಸಿದವು","c.time":"ಸಮಯ t (s)","c.charge":"ಆವೇಶ Q (C)"
 }
},
kw:{
  en:{law:["drift velocity","drift speed","electric charge","coulomb","flow of charge","amount of charge","how much charge","electrons pass","q = it","q=it"],
    ex:{drift:["drift velocity","drift speed","mobility","house wiring","relaxation time"],phone:["phone","mobile","smartphone","power bank"],torch:["torch","flashlight"],car:["car battery","cranking","starter motor","crank"],lightning:["lightning","stroke","bolt"]},
    param:{I:["current"],t:["time"]},cb:["drift velocity","drift speed","mobility of electrons","relaxation time","electric charge","how much charge","charge flow","charge pass","the charge","coulomb","electrons","mah"]},
  es:{law:["velocidad de deriva","carga eléctrica","culombio","cuánta carga","electrones"],
    ex:{drift:["velocidad de deriva","movilidad","instalación eléctrica","tiempo de relajación"],phone:["teléfono","celular","móvil","batería externa"],torch:["linterna"],car:["batería del coche","batería del carro","arranque","arrancar"],lightning:["rayo","relámpago"]},
    param:{I:["corriente"],t:["tiempo"]},cb:["velocidad de deriva","movilidad de los electrones","carga eléctrica","culombio","cuánta carga","electrones"]},
  hi:{law:["अपवाह वेग","आवेश","कूलॉम","कूलाम","इलेक्ट्रॉन"],
    ex:{drift:["अपवाह वेग","गतिशीलता","घर की वायरिंग","विश्रांति काल"],phone:["फ़ोन","फोन","मोबाइल"],torch:["टॉर्च"],car:["कार की बैटरी","स्टार्टर","स्टार्ट"],lightning:["तड़ित","आकाशीय बिजली","बिजली गिर"]},
    param:{I:["धारा"],t:["समय"]},cb:["अपवाह वेग","आवेश","कूलॉम","कूलाम","इलेक्ट्रॉन"]},
  te:{law:["అపసర వేగ","ఆవేశ","కూలుంబ్","కూలూంబ్","ఎలక్ట్రాన్"],
    ex:{drift:["అపసర వేగ","చలనశీలత","ఇంటి వైరింగ్","విశ్రాంతి కాల"],phone:["ఫోన్","మొబైల్"],torch:["టార్చ్"],car:["కారు బ్యాటరీ","స్టార్టర్","స్టార్ట్"],lightning:["పిడుగు"]},
    param:{I:["ప్రవాహం"],t:["కాలం","సమయం"]},cb:["అపసర వేగ","ఆవేశ","కూలుంబ్","కూలూంబ్","ఎలక్ట్రాన్"]},
  ta:{law:["இழுப்புத் திசைவேக","மின்னூட்டம்","கூலூம்","எலக்ட்ரான்"],
    ex:{drift:["இழுப்புத் திசைவேக","இயக்க எண்","வீட்டு மின்வட","தளர்வு நேர"],phone:["கைப்பேசி","மொபைல்","போன்"],torch:["டார்ச்","கைவிளக்கு"],car:["கார் மின்கல","கார் பேட்டரி","ஸ்டார்ட்டர்"],lightning:["மின்னல்"]},
    param:{I:["மின்னோட்டம்"],t:["நேரம்"]},cb:["இழுப்புத் திசைவேக","மின்னூட்டம்","கூலூம்","எலக்ட்ரான்"]},
  kn:{law:["ಅಪವಾಹ ವೇಗ","ಆವೇಶ","ಕೂಲಂ","ಎಲೆಕ್ಟ್ರಾನ್"],
    ex:{drift:["ಅಪವಾಹ ವೇಗ","ಚಲನಶೀಲತೆ","ಮನೆಯ ವೈರಿಂಗ್","ವಿಶ್ರಾಂತಿ ಕಾಲ"],phone:["ಫೋನ್","ಮೊಬೈಲ್"],torch:["ಟಾರ್ಚ್"],car:["ಕಾರಿನ ಬ್ಯಾಟರಿ","ಸ್ಟಾರ್ಟರ್","ಸ್ಟಾರ್ಟ್"],lightning:["ಸಿಡಿಲ"]},
    param:{I:["ಪ್ರವಾಹ"],t:["ಸಮಯ","ಕಾಲ"]},cb:["ಅಪವಾಹ ವೇಗ","ಆವೇಶ","ಕೂಲಂ","ಎಲೆಕ್ಟ್ರಾನ್"]}
}
});
})(window.TB);
