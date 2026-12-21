// Specific Heat Capacity — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='heat', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const CW=4200, PH=2000, MC=10;   // MC = mass of the cold water (kg) in the mixing example   // c of water (J/(kg·°C)); the comparison heater (W)
const MAT={water:4200,sand:800,oil:2000,iron:450,copper:390,alu:900,coolant:3600};
const ease=u=>u*u*(3-2*u);
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// a thermometer from yt (top) to yb (bulb), scale lo…hi, liquid at T
function therm(c,x,yt,yb,T,lo,hi,col){
  c.save(); c.fillStyle='rgba(255,255,255,0.85)'; rr(c,x-9,yt-6,18,yb-yt+6,9); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke();
  const f=clamp((T-lo)/Math.max(1e-9,hi-lo),0,1), y=yb-(yb-yt-8)*f; c.fillStyle=col; c.fillRect(x-4,y,8,yb-y); c.beginPath(); c.arc(x,yb+8,14,0,7); c.fill();
  c.strokeStyle='#546e7a'; c.lineWidth=1; for(let k=0;k<=5;k++){ const yy=yb-(yb-yt-8)*k/5; c.beginPath(); c.moveTo(x+9,yy); c.lineTo(x+15,yy); c.stroke(); } c.restore(); }
// the heat bar: fills to Q as the scene runs
function bar(c,x,yt,yb,f,Q,col){ c.fillStyle=THEME.grid; c.fillRect(x,yt,54,yb-yt); c.fillStyle=col; const h=(yb-yt)*clamp(f,0,1); c.fillRect(x,yb-h,54,h);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x,yt,54,yb-yt); label(c,'Q = '+fmt(Q*f/1000)+' kJ',x+27,yt-20,col,15); label(c,tx('c.Q'),x+27,yb+22,THEME.ink,14); }
TB.topic({
id:ID, subj:'phy', ord:8.5, short:"Q = m·c·ΔT",
hint:["mass"],
route:[{re:'^(?=[\\s\\S]*(?:°|℃|celsius|degree|grados|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ))(?=[\\s\\S]*(?:water|agua|sand|arena|oil|aceite|पानी|रेत|तेल|నీర|నీట|నీళ్ళ|ఇసుక|నూనె|நீர|தண்ணீர|மணல|எண்ணெய|ನೀರ|ಮರಳ|ಎಣ್ಣೆ))', s:4},{re:'j\\s*/\\s*\\(?\\s*kg|j/kg|mcδt|m·c·δt|m c δt|specific heat|calor específico', s:6},{kw:'hb', s:5}],
formula:'Q = m · c · ΔT',
params:{ m:{l:'p.m',u:'kg',min:0.1,max:500,step:0.1,kind:'mass'}, c:{l:'p.c',u:'J/(kg·°C)',min:100,max:5000,step:10}, T1:{l:'p.T1',u:'°C',min:-20,max:200,step:1}, T2:{l:'p.T2',u:'°C',min:-20,max:300,step:1} },
examples:[
  {id:'bath',set:{m:20,c:4200,T1:25,T2:45}},
  {id:'beach',set:{m:10,c:800,T1:25,T2:45}},
  {id:'radiator',set:{m:6,c:3600,T1:30,T2:90}},
  {id:'stove',set:{m:0.5,c:2000,T1:25,T2:165}},
  {id:'mix',set:{m:5,c:4200,T1:20,T2:80}}
],
calc(p){ const dT=p.T2-p.T1, Q=p.m*p.c*dT, dTw=p.c*dT/CW, s=Math.abs(Q)/PH, Tf=(p.m*p.c*p.T2+MC*CW*p.T1)/(p.m*p.c+MC*CW), Qx=p.m*p.c*(p.T2-Tf);
  return {dT,Q,kJ:Q/1000,dTw,Tw:p.T1+dTw,s,min:s/60,Tf,Qx}; },
vals(p,r,ex){ if(ex.id==='mix') return [[tx('v.dT'),fmt(r.dT)+' °C'],[tx('v.Tf'),fmt(r.Tf)+' °C'],[tx('v.Ql'),fmt(r.Qx/1000)+' kJ']];
  return [[tx('v.dT'),fmt(r.dT)+' °C'],[tx('v.Q'),fmt(r.kJ)+' kJ'],[tx('v.w'),fmt(r.dTw)+' °C'],[tx('v.t'),fmt(r.min)+' '+tx('u.min')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), c=fmt(p.c), T1=fmt(p.T1), T2=fmt(p.T2), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex.id==='mix'){ const Tf=fmt(r.Tf), v={m,T1,T2,MC,Tf,Tc:MC*CW>p.m*p.c?T1:T2,kJ:fmt(Math.abs(r.Qx/1000))};
    out.push(S('mix1',v));
    out.push(S('mix2'));
    out.push(r.dT===0?S('mixSame',v):S(Math.abs(p.m*p.c-MC*CW)<1e-6?'mixHalf':'mixCloser',v));
    if(r.dT!==0) out.push(S(r.dT>0?'mixGive':'mixTake',v));
    out.push(S('mixTry')); return out; }
  const o=tx(ex.id+'.o'), v={m,c,T1,T2,o,d:fmt(Math.abs(r.dT)),cw:fmt(CW),Q:fmt(Math.abs(r.Q)),kJ:fmt(Math.abs(r.kJ)),min:fmt(r.min),dTw:fmt(Math.abs(r.dTw))};
  out.push(S(r.dT>0?'warm':r.dT<0?'cool':'steady',v));
  out.push(S('shc',v)+' '+(ex.id==='bath'?S('bathNote'):S('waterIs',v)));
  out.push(r.dT===0?S('calc0'):S(r.dT>0?'calcIn':'calcOut',v));
  if(r.dT!==0) out.push(ex.id==='bath'?S('bathTime',v):S(p.c<CW?'wLess':p.c>CW?'wMore':'wSame',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={m:fmt(p.m),c:fmt(p.c),dT:fmt(r.dT),Q:fmt(r.Q),kJ:fmt(Math.abs(r.kJ)),dTw:fmt(r.dTw),min:fmt(r.min)};
  if(ex.id==='mix'){ const m={m:fmt(p.m),c:fmt(p.c),T1:fmt(p.T1),T2:fmt(p.T2),Tf:fmt(r.Tf),kJ:fmt(Math.abs(r.Qx/1000))}; return [tx('m1',m),tx(r.dT<0?'m2c':'m2',m),tx('t3.mix'),tx('t4.mix'),tx('t5')]; }
  return [tx(r.dT<0?'t1c':'t1h',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%6)/4,0,1)), Tn=p.T1+r.dT*e, Twn=p.T1+r.dTw*e;
  const lo=Math.floor((Math.min(p.T1,p.T2,id==='bath'?p.T1:r.Tw)-5)/10)*10, hi=Math.ceil((Math.max(p.T1,p.T2,id==='bath'?p.T2:Math.min(r.Tw,id==='stove'?100:1e9))+5)/10)*10;
  const hot=r.dT>=0?THEME.force:THEME.vel, red='#e53935';
  sky(c,W,H, id==='beach'?'#4fc3f7':null, id==='beach'?'#e1f5fe':null);
  if(id==='mix'){   // hot part + 10 kg cold water → one final temperature
    const lo2=Math.floor((Math.min(p.T1,p.T2)-5)/10)*10, hi2=Math.ceil((Math.max(p.T1,p.T2)+5)/10)*10, Th=p.T2+(r.Tf-p.T2)*e, Tc=p.T1+(r.Tf-p.T1)*e;
    const col=T=>{ const k=clamp((T-lo2)/Math.max(1,hi2-lo2),0,1); return `rgb(${Math.round(60+190*k)},${Math.round(150-60*k)},${Math.round(235-175*k)})`; };
    c.fillStyle='#a1887f'; c.fillRect(0,450,W,H-450);
    const hw=clamp(40+Math.sqrt(p.m)*22,50,150);
    c.fillStyle='rgba(255,255,255,0.25)'; rr(c,150-hw/2,250,hw,200,10); c.fill(); c.fillStyle=col(Th); c.fillRect(150-hw/2+6,290,hw-12,154);
    c.fillStyle='rgba(255,255,255,0.25)'; rr(c,380,220,250,230,14); c.fill(); c.fillStyle=col(Tc); c.fillRect(388,260,234,184);
    for(let j=0;j<4;j++){ const ph=((done?0.5:t*0.5)+j/4)%1, a=clamp((Th-35)/40,0,0.6)*(1-ph); c.strokeStyle='rgba(255,255,255,'+a+')'; c.lineWidth=4; c.beginPath(); const x0=130+j*14; c.moveTo(x0,280-70*ph); c.quadraticCurveTo(x0+12,262-70*ph,x0,244-70*ph); c.stroke(); }
    const fl=1-e; if(fl>0.02) arrow(c,272,330,375,330,THEME.force,'Q',4+4*fl);
    therm(c,252,175,400,Th,lo2,hi2,'#e53935'); label(c,fmt(Th)+' °C',252,150,THEME.ink,16);
    therm(c,690,175,400,Tc,lo2,hi2,'#e53935'); label(c,fmt(Tc)+' °C',690,150,THEME.ink,16);
    label(c,tx('c.hot')+' '+fmt(p.m)+' kg',150,476,THEME.force,15); label(c,tx('c.cold'),505,476,THEME.vel,15);
    label(c,tx('c.final')+' '+fmt(r.Tf)+' °C',505,512,THEME.gold,16);
    readout(c,[tx('c.lostgain'),`${fmt(p.m)} × ${fmt(p.c)} × (${fmt(p.T2)} − Tf)`,`= ${MC} × ${fmt(CW)} × (Tf − ${fmt(p.T1)})`,`Tf = ${fmt(r.Tf)} °C`],W-300,12);
    return;
  }
  if(id==='bath'){
    c.fillStyle='#b0bec5'; c.fillRect(0,440,W,H-440); c.strokeStyle='#90a4ae'; c.lineWidth=1; for(let x=0;x<W;x+=60){ c.beginPath(); c.moveTo(x,440); c.lineTo(x,H); c.stroke(); }
    c.fillStyle='#eceff1'; rr(c,110,90,110,170,24); c.fill(); c.fillStyle='#ef5350'; c.beginPath(); c.arc(165,130,8,0,7); c.fill();
    c.strokeStyle='#78909c'; c.lineWidth=8; c.beginPath(); c.moveTo(165,260); c.lineTo(165,290); c.lineTo(255,290); c.stroke();
    c.strokeStyle='rgba(100,181,246,0.9)'; c.lineWidth=5; c.setLineDash([8,6]); c.lineDashOffset=done?0:-t*40; c.beginPath(); c.moveTo(258,294); c.lineTo(262,350); c.stroke(); c.setLineDash([]);
    const k=clamp((Tn-lo)/Math.max(1,hi-lo),0,1); c.fillStyle='#1565c0'; c.beginPath(); c.moveTo(195,330); c.lineTo(405,330); c.lineTo(385,440); c.lineTo(215,440); c.closePath(); c.fill();
    c.fillStyle=`rgb(${Math.round(80+160*k)},${Math.round(160-40*k)},${Math.round(230-150*k)})`; c.fillRect(203,350,194,86);
    for(let j=0;j<4;j++){ const ph=((done?0.5:t*0.5)+j/4)%1, a=clamp((Tn-30)/40,0,0.6)*(1-ph); c.strokeStyle='rgba(255,255,255,'+a+')'; c.lineWidth=4; c.beginPath(); const x0=240+j*40; c.moveTo(x0,340-90*ph); c.quadraticCurveTo(x0+15,320-90*ph,x0,300-90*ph); c.stroke(); }
    therm(c,470,150,420,Tn,lo,hi,red); label(c,fmt(Tn)+' °C',470,126,THEME.ink,16); label(c,tx('bath.o'),300,470,THEME.ink,15);
    const cx=640, cy=260; c.fillStyle=THEME.panel; c.beginPath(); c.arc(cx,cy,62,0,7); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke();
    const a=-Math.PI/2+2*Math.PI*e; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+48*Math.cos(a),cy+48*Math.sin(a)); c.stroke();
    label(c,tx('c.heater'),cx,cy-90,THEME.ink,14); label(c,fmt(r.min*e)+' '+tx('u.min'),cx,cy+92,THEME.gold,16);
    bar(c,820,150,420,e,r.Q,hot);
  } else if(id==='beach'){
    c.fillStyle='#fdd835'; c.beginPath(); c.arc(90,80,40,0,7); c.fill(); c.strokeStyle='rgba(253,216,53,0.7)'; c.lineWidth=3;
    for(let k=0;k<5;k++){ const ph=((done?0:t*0.6)+k/5)%1, y=140+200*ph; c.beginPath(); c.moveTo(150+60*k-40*ph,y); c.lineTo(170+60*k-40*ph,y+22); c.stroke(); }
    c.fillStyle='#ffe082'; c.fillRect(0,360,440,H-360); c.fillStyle='#ffca28'; for(let k=0;k<12;k++) c.fillRect(20+k*35,380+(k%3)*25,8,3);
    c.fillStyle='#1e88e5'; c.fillRect(440,350,360,H-350); c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=3; c.beginPath();
    for(let x=440;x<=800;x+=6){ const y=352+4*Math.sin(x/22+(done?0:t*2.5)); x>440?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    therm(c,230,150,370,Tn,lo,hi,red); label(c,fmt(Tn)+' °C',230,126,THEME.ink,16); label(c,tx('c.sand'),230,480,THEME.ink,15);
    therm(c,620,150,370,Twn,lo,hi,red); label(c,fmt(Twn)+' °C',620,126,THEME.ink,16); label(c,tx('c.sea')+' (c = 4200)',620,480,THEME.ink,15);
    bar(c,850,150,420,e,r.Q,hot);
  } else if(id==='radiator'){
    c.fillStyle='#607d8b'; c.fillRect(0,450,W,H-450);
    c.fillStyle='#8d6e63'; rr(c,110,250,220,170,14); c.fill(); c.fillStyle='#6d4c41'; for(let k=0;k<4;k++) rr(c,128+k*50,226,36,30,6), c.fill();
    const glow=clamp((Tn-lo)/Math.max(1,hi-lo),0,1); c.fillStyle='rgba(255,87,34,'+(0.15+0.5*glow)+')'; rr(c,110,250,220,170,14); c.fill();
    c.fillStyle='#455a64'; rr(c,520,170,160,250,8); c.fill(); c.strokeStyle='#b0bec5'; c.lineWidth=2; for(let y=184;y<412;y+=12){ c.beginPath(); c.moveTo(528,y); c.lineTo(672,y); c.stroke(); }
    c.strokeStyle='#263238'; c.lineWidth=14; c.beginPath(); c.moveTo(330,290); c.lineTo(520,200); c.moveTo(520,390); c.lineTo(330,390); c.stroke();
    const loop=[[330,290],[520,200],[600,200],[600,390],[520,390],[330,390]], seg=[]; let Ltot=0; for(let k=0;k<loop.length;k++){ const a=loop[k], b=loop[(k+1)%loop.length], L=Math.hypot(b[0]-a[0],b[1]-a[1]); seg.push([a,b,L]); Ltot+=L; }
    for(let j=0;j<14;j++){ let d=((done?0:t*90)+j*Ltot/14)%Ltot; for(const [a,b,L] of seg){ if(d<=L){ const q=d/L; c.fillStyle=a[1]<b[1]||a[0]>b[0]?'#4fc3f7':'#ff7043'; c.beginPath(); c.arc(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,4,0,7); c.fill(); break; } d-=L; } }
    c.save(); c.translate(735,295); c.rotate(done?0:t*6); c.fillStyle='#90a4ae'; for(let k=0;k<4;k++){ c.rotate(Math.PI/2); c.beginPath(); c.ellipse(0,-26,10,26,0,0,7); c.fill(); } c.restore();
    therm(c,430,250,360,Tn,lo,hi,red); label(c,fmt(Tn)+' °C',430,226,THEME.ink,16); label(c,tx('c.coolant'),430,480,THEME.ink,15);
    bar(c,850,150,420,e,r.Q,hot);
  } else {
    c.fillStyle='#8d6e63'; c.fillRect(0,440,W,H-440); c.fillStyle='#37474f'; rr(c,110,400,560,50,8); c.fill();
    [[240,'#ffb300',Tn,tx('c.oil'),false],[540,'#42a5f5',Math.min(Twn,100),tx('c.water'),r.Tw>=100]].forEach(([x,col,T,nm,boil])=>{
      for(let k=0;k<5;k++){ const fl=done?1:0.75+0.25*Math.sin(t*12+k*1.7+x); c.fillStyle='rgba(66,165,245,0.9)'; c.beginPath(); c.moveTo(x-50+k*25,400); c.lineTo(x-40+k*25,400-22*fl); c.lineTo(x-30+k*25,400); c.fill(); }
      c.fillStyle='#424242'; c.beginPath(); c.moveTo(x-95,330); c.lineTo(x+95,330); c.lineTo(x+80,385); c.lineTo(x-80,385); c.closePath(); c.fill(); c.fillRect(x+95,334,70,8);
      c.fillStyle=col; c.fillRect(x-86,340,172,14);
      if(boil&&T>=99.5&&!done){ for(let k=0;k<6;k++){ const ph=(t*1.5+k/6)%1; c.fillStyle='rgba(255,255,255,'+(1-ph)+')'; c.beginPath(); c.arc(x-70+k*28,336-20*ph,3+2*ph,0,7); c.fill(); } }
      therm(c,x,110,300,T,lo,hi,red); label(c,fmt(T)+' °C',x,86,THEME.ink,16); label(c,nm,x,480,THEME.ink,15);
      if(boil) label(c,tx('c.boil'),x,512,THEME.gold,14); });
    bar(c,850,150,420,e,r.Q,hot);
  }
  readout(c,['Q = m · c · ΔT',`= ${fmt(p.m)} × ${fmt(p.c)} × ${fmt(r.dT)}`,`= ${fmt(r.kJ)} kJ`],id==='beach'||id==='bath'?W-330:14,12);
},
problems(p,r,ex){
  const cur=ex.id==='mix'?{from:true,q:tx('q1m',{m:fmt(p.m),c:fmt(p.c),T1:fmt(p.T1),T2:fmt(p.T2)}),
    steps:[tx('c.lostgain'),`${fmt(p.m)} × ${fmt(p.c)} × (${fmt(p.T2)} − Tf) = ${MC} × ${fmt(CW)} × (Tf − ${fmt(p.T1)})`,`Tf = (${fmt(p.m*p.c)} × ${fmt(p.T2)} + ${fmt(MC*CW)} × ${fmt(p.T1)}) ÷ (${fmt(p.m*p.c)} + ${fmt(MC*CW)})`],ans:`Tf = ${fmt(r.Tf)} °C`}:{from:true,q:tx(r.dT<0?'q1c':'q1h',{m:fmt(p.m),o:tx(ex.id+'.o'),c:fmt(p.c),T1:fmt(p.T1),T2:fmt(p.T2)}),
    steps:[`ΔT = ${fmt(p.T2)} − (${fmt(p.T1)}) = ${fmt(r.dT)} °C`,`Q = m × c × ΔT = ${fmt(p.m)} × ${fmt(p.c)} × ${fmt(r.dT)} = ${fmt(r.Q)} J`],ans:`Q = ${fmt(r.kJ)} kJ`};
  const m2=pick([1,2,5]), d2=pick([10,20,25,40]), Q2=m2*4.2*d2;
  const q2={q:tx('q2',{Q:fmt(Q2),m:m2}),steps:['ΔT = Q ÷ (m × c)',`ΔT = ${fmt(Q2*1000)} ÷ (${m2} × 4200)`],ans:`ΔT = ${d2} °C`};
  const m3=pick([2,4,5]), c3=pick([390,450,900]), d3=pick([10,20]), Q3=m3*c3*d3;
  const q3={q:tx('q3',{Q:fmt(Q3),m:m3,d:d3}),steps:['c = Q ÷ (m × ΔT)',`c = ${fmt(Q3)} ÷ (${m3} × ${d3})`],ans:`c = ${c3} J/(kg·°C)`};
  const P4=pick([1000,1500,2000]), m4=pick([0.5,1,1.5]), T4=pick([20,25,30]), Q4=m4*4200*(100-T4), s4=Q4/P4;
  const q4={q:tx('q4',{P:P4,m:m4,T:T4}),steps:[`Q = ${m4} × 4200 × (100 − ${T4}) = ${fmt(Q4)} J`,tx('s4'),`t = ${fmt(Q4)} ÷ ${P4}`],ans:`t = ${fmt(s4)} s (${fmt(s4/60)} ${tx('u.min')})`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW, temps=[];
  const cm=/(\d+(?:\.\d+)?)\s*j\s*\/\s*\(?\s*kg/.exec(q)||/\bc\s*=\s*(\d+(?:\.\d+)?)/.exec(q);
  if(cm){ setP('c',+cm[1]); nums.filter(n=>n.v===+cm[1]&&!n.kind).forEach(n=>n.kind='used'); }
  nums.forEach(n=>{ if(n.kind==='used') return; const a=after(x,n);
    if(/^(°\s*c|℃|celsius|grados)/.test(a)||n.kind==='angle'||x.has(a.slice(0,14),K.temp||[])){ temps.push(n.v); n.kind=n.kind||'used'; } });
  if(temps.length>=2){ const mx=x.ex&&x.ex.id==='mix', a=mx?Math.min(temps[0],temps[1]):temps[0], b=mx?Math.max(temps[0],temps[1]):temps[1]; setP('T1',a); setP('T2',b); } else if(temps.length===1) setP('T2',temps[0]);
  let mat=null, at=1e9; Object.entries(MAT).forEach(([k])=>{ (K['m'+k]||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0&&i<at){ at=i; mat=k; } }); });
  if(mat&&!cm) setP('c',MAT[mat],tx('und.mat',{w:tx('mat.'+mat),c:MAT[mat]}));
  const ms=x.byKind('mass'), vs=x.byKind('volume');
  if(ms[0]) setP('m',ms[0].v*ms[0].f);
  else { let L=vs[0]?vs[0].v*vs[0].f/1000:null;
    if(L==null){ const n=nums.find(n=>!n.kind&&x.has(after(x,n).slice(0,12),K.litre||[])); if(n){ L=n.v; n.kind='used'; } }
    if(L!=null){ const d=mat==='oil'?0.92:1; setP('m',L*d,tx('und.L',{L:fmt(L),m:fmt(L*d)})); } }
},
tests:[
  ["en","heating 20 L of bath water from 25 °C to 45 °C with a geyser","bath",{"m":20,"c":4200,"T1":25,"T2":45}],
  ["en","10 kg of sand on the beach warms from 25 °C to 45 °C in the sun","beach",{"m":10,"c":800,"T1":25,"T2":45}],
  ["en","car radiator: 6 kg of coolant heats from 30 °C to 90 °C","radiator",{"m":6,"T1":30,"T2":90}],
  ["en","0.5 kg of cooking oil in a frying pan on the stove from 25 °C to 165 °C","stove",{"m":0.5,"c":2000,"T1":25,"T2":165}],
  ["en","specific heat: 2 kg of iron, c = 450 J/kg°C, from 20 °C to 120 °C","stove",{"m":2,"c":450,"T1":20,"T2":120}],
  ["es","calentar 20 litros de agua para el baño de 25 °C a 45 °C","bath",{"m":20,"c":4200,"T1":25,"T2":45}],
  ["es","aceite de cocina 0.5 kg en la estufa de 25 °C a 165 °C","stove",{"m":0.5,"c":2000,"T1":25,"T2":165}],
  ["hi","नहाने के लिए 20 लीटर पानी गीज़र से 25 डिग्री से 45 डिग्री तक गरम","bath",{"m":20,"c":4200,"T1":25,"T2":45}],
  ["hi","समुद्र तट पर 10 किलो रेत धूप में 25 °C से 45 °C तक गरम होती है","beach",{"m":10,"c":800,"T1":25,"T2":45}],
  ["te","కారు రేడియేటర్‌లో 6 కిలోల కూలెంట్ 30 °C నుండి 90 °C కి వేడెక్కుతుంది","radiator",{"m":6,"T1":30,"T2":90}],
  ["te","స్టవ్‌పై 0.5 కిలోల వంట నూనె 25 డిగ్రీల నుండి 165 డిగ్రీలకు","stove",{"m":0.5,"c":2000,"T1":25,"T2":165}],
  ["ta","கடற்கரையில் 10 கிலோ மணல் வெயிலில் 25 °C இலிருந்து 45 °C ஆகிறது","beach",{"m":10,"c":800,"T1":25,"T2":45}],
  ["ta","குளிக்க 20 லிட்டர் நீரை கீசரில் 25 டிகிரியிலிருந்து 45 டிகிரிக்கு சூடாக்குதல்","bath",{"m":20,"c":4200,"T1":25,"T2":45}],
  ["kn","ಕಾರಿನ ರೇಡಿಯೇಟರ್‌ನಲ್ಲಿ 6 ಕಿಲೋ ಕೂಲೆಂಟ್ 30 °C ಇಂದ 90 °C ಗೆ ಬಿಸಿಯಾಗುತ್ತದೆ","radiator",{"m":6,"T1":30,"T2":90}],
  ["kn","ಒಲೆಯ ಮೇಲೆ 0.5 ಕಿಲೋ ಅಡುಗೆ ಎಣ್ಣೆ 25 ಡಿಗ್ರಿಯಿಂದ 165 ಡಿಗ್ರಿಗೆ","stove",{"m":0.5,"c":2000,"T1":25,"T2":165}],
  ["en","mix 5 kg of hot water at 80 °C with cold water at 20 °C: final temperature?","mix",{"m":5,"T1":20,"T2":80}],
  ["es","mezclar 5 kg de agua caliente a 80 °C con agua fría a 20 °C: ¿temperatura final?","mix",{"m":5,"T1":20,"T2":80}],
  ["hi","80 °C के 5 किलो गरम पानी को 20 °C के ठंडे पानी में मिलाया: अंतिम ताप?","mix",{"m":5,"T1":20,"T2":80}],
  ["te","80 °C వద్ద 5 కిలోల వేడి నీటిని 20 °C చల్లని నీటితో కలిపితే తుది ఉష్ణోగ్రత?","mix",{"m":5,"T1":20,"T2":80}],
  ["ta","80 °C உள்ள 5 கிலோ சுடுநீரை 20 °C குளிர்ந்த நீருடன் கலந்தால் இறுதி வெப்பநிலை?","mix",{"m":5,"T1":20,"T2":80}],
  ["kn","80 °C ಇರುವ 5 ಕಿಲೋ ಬಿಸಿ ನೀರನ್ನು 20 °C ತಣ್ಣೀರಿನೊಂದಿಗೆ ಬೆರೆಸಿದರೆ ಅಂತಿಮ ತಾಪ?","mix",{"m":5,"T1":20,"T2":80}]
],
i18n:{
 en:{
  "sw.mix1":"{m} kg (kilograms) of water at {T2} °C is poured into {MC} kg of water at {T1} °C.","sw.mix2":"When they mix, heat flows from the warmer water to the cooler water until both reach the <b>same temperature</b>. The heat one side gives out, the other side takes in.","sw.mixSame":"Both start at {T1} °C, so nothing changes: the mix stays at {Tf} °C.","sw.mixHalf":"The bigger amount of water changes its temperature less. Here the mix ends at <b>{Tf} °C</b>, exactly halfway.","sw.mixCloser":"The bigger amount of water changes its temperature less. Here the mix ends at <b>{Tf} °C</b>, closer to {Tc} °C because that water holds more heat per degree.","sw.mixGive":"The {m} kg of water gives out {kJ} kJ (kilojoules: units of heat energy) on the way.","sw.mixTake":"The {m} kg of water takes in {kJ} kJ (kilojoules: units of heat energy) on the way.","sw.mixTry":"Try it: change the mass slider and watch the gold \"final\" temperature move.","sw.warm":"{m} kg (kilograms) of {o} warms from {T1} °C to {T2} °C: a rise of {d} °C.","sw.cool":"{m} kg (kilograms) of {o} cools from {T1} °C to {T2} °C: a drop of {d} °C.","sw.steady":"{m} kg (kilograms) of {o} starts and ends at {T1} °C.","sw.shc":"<b>Specific heat capacity</b> is how much heat it takes to warm 1 kg by 1 °C. For this {o} it is {c} J (joules, units of energy).","sw.bathNote":"Water's is high, so water is slow to heat up and slow to cool.","sw.waterIs":"Water's is {cw} J.","sw.calc0":"The temperature does not change, so no heat goes in or out: 0 J.","sw.calcIn":"Heat = mass × heat capacity × change: {m} × {c} × {d} = <b>{Q} J</b>, that is {kJ} kJ (1 kJ = 1000 J), taken in.","sw.calcOut":"Heat = mass × heat capacity × change: {m} × {c} × {d} = <b>{Q} J</b>, that is {kJ} kJ (1 kJ = 1000 J), given out.","sw.bathTime":"A 2 kW heater would need about {min} minutes for this, if no heat is lost.","sw.wLess":"The same heat in {m} kg of water would change it by {dTw} °C: less, because water needs more heat.","sw.wMore":"The same heat in {m} kg of water would change it by {dTw} °C: more, because this {o} needs even more heat than water.","sw.wSame":"The same heat in {m} kg of water would change it by {dTw} °C: the same, because this is like water.","sw.try":"Try it: change the heat capacity slider and watch the \"Q =\" heat bar grow or shrink.",
  "name":"Specific Heat Capacity",
  "ex.mix":"🪣 Mixing hot and cold water","mix.o":"hot water","t3.mix":"Ask: equal masses of water at 80 °C and 20 °C are poured together. What is the final temperature? (50 °C, the average.)","t4.mix":"This is how a bucket bath is made just right: hot water from the stove or geyser is mixed with cold tap water.","t5":"Temperature tells how hot something is; thermal energy is the total energy of all its particles. A full bath at 40 °C holds far more thermal energy than a cup of tea at 70 °C, because it has much more water. Heat always flows from hotter to colder.","m1":"The hot part ({m} kg, c = {c} J/(kg·°C)) at {T2} °C and 10 kg of cold water at {T1} °C end at one temperature: {Tf} °C.","m2":"Heat lost by the hot part = heat gained by the cold water = {kJ} kJ (if no heat escapes). Heat flows from hot to cold until both temperatures are equal.","m2c":"Here the added part is the colder one: it gains {kJ} kJ and the water loses the same amount. Heat always flows from hot to cold until both temperatures are equal.","v.Tf":"final temperature","v.Ql":"heat lost = heat gained","q1m":"On the board: {m} kg of a hot liquid (c = {c} J/(kg·°C)) at {T2} °C is mixed with 10 kg of water at {T1} °C. What is the final temperature?","c.hot":"hot","c.cold":"cold water 10 kg","c.final":"final","c.lostgain":"heat lost = heat gained",
  "fsub":"Q = heat (J) · m = mass (kg) · c = specific heat capacity (J/(kg·°C)) · ΔT = temperature change (°C)",
  "idea":"The heat needed to warm something depends on its mass, on what it is made of, and on how much its temperature changes. Water needs about 4200 J to warm 1 kg by 1 °C, far more than sand or oil.",
  "p.m":"mass m","p.c":"specific heat capacity c","p.T1":"start temperature T₁","p.T2":"final temperature T₂",
  "ex.bath":"🛁 Heating water for a bath","ex.beach":"🏖️ Sand vs sea at the beach","ex.radiator":"🚗 Car radiator coolant","ex.stove":"🍳 Cooking oil vs water on a stove",
  "bath.o":"water","beach.o":"sand","radiator.o":"coolant","stove.o":"cooking oil",
  "v.dT":"temperature change ΔT","v.Q":"heat Q = m·c·ΔT","v.w":"same heat into the same mass of water: ΔT","v.t":"time with a 2 kW heater",
  "t1h":"Q = m × c × ΔT = {m} × {c} × {dT} = {Q} J, so {kJ} kJ of heat goes in.",
  "t1c":"Q = m × c × ΔT = {m} × {c} × ({dT}) = {Q} J: negative, so {kJ} kJ of heat comes out as it cools.",
  "t2":"Water's c is 4200 J/(kg·°C), so the same heat would change {m} kg of water by {dTw} °C.",
  "t3.bath":"Ask: why does a bucket of bath water take minutes to heat, while a steel spoon in hot tea warms in seconds?",
  "t3.beach":"Ask: at noon the sand burns your feet but the sea feels cool, after the same sunshine. Why?",
  "t3.radiator":"Ask: why is the coolant mostly water, and not oil?",
  "t3.stove":"Ask: the oil and the water get the same heat from their burners. Which gets hot first, and why?",
  "t4.bath":"A 2 kW geyser needs about {min} minutes for this, if no heat is lost. Lagged tanks and pipes waste less.",
  "t4.beach":"Land warms and cools fast, the sea slowly. By day warm air rises over the land and a cool sea breeze blows in; at night the breeze turns round.",
  "t4.radiator":"The coolant carries heat from the hot engine to the radiator, where air pushed by the fan takes it away. Never open a hot radiator cap.",
  "t4.stove":"Oil has about half the c of water and does not boil until far above 100 °C, so it is used for frying. Never pour water into hot oil.",
  "q1h":"On the board: {m} kg of {o} (c = {c} J/(kg·°C)) is heated from {T1} °C to {T2} °C. How much heat does it take in?",
  "q1c":"On the board: {m} kg of {o} (c = {c} J/(kg·°C)) cools from {T1} °C to {T2} °C. How much heat does it give out?",
  "q2":"{Q} kJ of heat goes into {m} kg of water (c = 4200 J/(kg·°C)). By how much does its temperature rise?",
  "q3":"It takes {Q} J to warm a {m} kg metal block by {d} °C. What is the specific heat capacity of the metal?",
  "q4":"A {P} W kettle heats {m} kg of water from {T} °C to 100 °C. How long does it take if no heat is lost? (c = 4200 J/(kg·°C))",
  "s4":"time = heat ÷ power",
  "u.min":"min",
  "mat.water":"water","mat.sand":"sand","mat.oil":"oil","mat.iron":"iron","mat.copper":"copper","mat.alu":"aluminium","mat.coolant":"coolant",
  "und.mat":"{w} → c = {c} J/(kg·°C)","und.L":"{L} L → m ≈ {m} kg",
  "c.Q":"heat Q","c.heater":"2 kW heater","c.sand":"sand","c.sea":"sea","c.coolant":"coolant","c.oil":"oil","c.water":"water","c.boil":"boils at 100 °C"
 },
 es:{
  "sw.mix1":"Se vierten {m} kg (kilogramos) de agua a {T2} °C en {MC} kg de agua a {T1} °C.","sw.mix2":"Al mezclarse, el calor pasa del agua más caliente a la más fría hasta que las dos llegan a la <b>misma temperatura</b>. El calor que da un lado lo recibe el otro.","sw.mixSame":"Las dos empiezan a {T1} °C, así que nada cambia: la mezcla se queda a {Tf} °C.","sw.mixHalf":"La cantidad mayor de agua cambia menos su temperatura. Aquí la mezcla termina a <b>{Tf} °C</b>, justo a mitad de camino.","sw.mixCloser":"La cantidad mayor de agua cambia menos su temperatura. Aquí la mezcla termina a <b>{Tf} °C</b>, más cerca de {Tc} °C porque esa agua guarda más calor por cada grado.","sw.mixGive":"Los {m} kg de agua dan {kJ} kJ (kilojulios: unidades de energía térmica) por el camino.","sw.mixTake":"Los {m} kg de agua reciben {kJ} kJ (kilojulios: unidades de energía térmica) por el camino.","sw.mixTry":"Pruébalo: cambia el control de la masa y mira cómo se mueve la temperatura dorada \"final\".","sw.warm":"{m} kg (kilogramos) de {o} se calientan de {T1} °C a {T2} °C: una subida de {d} °C.","sw.cool":"{m} kg (kilogramos) de {o} se enfrían de {T1} °C a {T2} °C: una bajada de {d} °C.","sw.steady":"{m} kg (kilogramos) de {o} empiezan y terminan a {T1} °C.","sw.shc":"El <b>calor específico</b> es cuánto calor hace falta para calentar 1 kg en 1 °C. Para esta sustancia ({o}) es {c} J (julios, unidades de energía).","sw.bathNote":"El del agua es alto, así que el agua tarda en calentarse y tarda en enfriarse.","sw.waterIs":"El del agua es {cw} J.","sw.calc0":"La temperatura no cambia, así que no entra ni sale calor: 0 J.","sw.calcIn":"Calor = masa × calor específico × cambio: {m} × {c} × {d} = <b>{Q} J</b>, es decir, {kJ} kJ (1 kJ = 1000 J), recibidos.","sw.calcOut":"Calor = masa × calor específico × cambio: {m} × {c} × {d} = <b>{Q} J</b>, es decir, {kJ} kJ (1 kJ = 1000 J), cedidos.","sw.bathTime":"Un calentador de 2 kW necesitaría unos {min} minutos para esto, si no se pierde calor.","sw.wLess":"El mismo calor en {m} kg de agua la cambiaría {dTw} °C: menos, porque el agua necesita más calor.","sw.wMore":"El mismo calor en {m} kg de agua la cambiaría {dTw} °C: más, porque esta sustancia ({o}) necesita aún más calor que el agua.","sw.wSame":"El mismo calor en {m} kg de agua la cambiaría {dTw} °C: lo mismo, porque esto es como el agua.","sw.try":"Pruébalo: cambia el control del calor específico y mira cómo crece o se encoge la barra de calor \"Q =\".",
  "name":"Calor específico",
  "ex.mix":"🪣 Mezclar agua caliente y fría","mix.o":"agua caliente","t3.mix":"Pregunta: se juntan masas iguales de agua a 80 °C y a 20 °C. ¿Cuál es la temperatura final? (50 °C, el promedio.)","t4.mix":"Así se prepara un baño de cubeta a la temperatura justa: agua caliente de la estufa o del calentador mezclada con agua fría del grifo.","t5":"La temperatura dice qué tan caliente está algo; la energía térmica es la energía total de todas sus partículas. Una bañera llena a 40 °C guarda mucha más energía térmica que una taza de té a 70 °C, porque tiene mucha más agua. El calor siempre pasa de lo más caliente a lo más frío.","m1":"La parte caliente ({m} kg, c = {c} J/(kg·°C)) a {T2} °C y 10 kg de agua fría a {T1} °C terminan a una sola temperatura: {Tf} °C.","m2":"Calor perdido por la parte caliente = calor ganado por el agua fría = {kJ} kJ (si no se escapa calor). El calor pasa de lo caliente a lo frío hasta que las temperaturas se igualan.","m2c":"Aquí la parte añadida es la más fría: gana {kJ} kJ y el agua pierde lo mismo. El calor siempre pasa de lo caliente a lo frío hasta que las temperaturas se igualan.","v.Tf":"temperatura final","v.Ql":"calor perdido = calor ganado","q1m":"En la pizarra: {m} kg de un líquido caliente (c = {c} J/(kg·°C)) a {T2} °C se mezclan con 10 kg de agua a {T1} °C. ¿Cuál es la temperatura final?","c.hot":"caliente","c.cold":"agua fría 10 kg","c.final":"al final","c.lostgain":"calor perdido = calor ganado",
  "fsub":"Q = calor (J) · m = masa (kg) · c = calor específico (J/(kg·°C)) · ΔT = cambio de temperatura (°C)",
  "idea":"El calor necesario para calentar algo depende de su masa, del material y de cuánto cambia su temperatura. El agua necesita unos 4200 J para calentar 1 kg en 1 °C, mucho más que la arena o el aceite.",
  "p.m":"masa m","p.c":"calor específico c","p.T1":"temperatura inicial T₁","p.T2":"temperatura final T₂",
  "ex.bath":"🛁 Calentar agua para el baño","ex.beach":"🏖️ Arena y mar en la playa","ex.radiator":"🚗 Refrigerante del radiador","ex.stove":"🍳 Aceite y agua en la estufa",
  "bath.o":"agua","beach.o":"arena","radiator.o":"refrigerante","stove.o":"aceite de cocina",
  "v.dT":"cambio de temperatura ΔT","v.Q":"calor Q = m·c·ΔT","v.w":"el mismo calor en la misma masa de agua: ΔT","v.t":"tiempo con un calentador de 2 kW",
  "t1h":"Q = m × c × ΔT = {m} × {c} × {dT} = {Q} J, así que entran {kJ} kJ de calor.",
  "t1c":"Q = m × c × ΔT = {m} × {c} × ({dT}) = {Q} J: negativo, así que salen {kJ} kJ de calor al enfriarse.",
  "t2":"El c del agua es 4200 J/(kg·°C), así que el mismo calor cambiaría {m} kg de agua en {dTw} °C.",
  "t3.bath":"Pregunta: ¿por qué una cubeta de agua tarda minutos en calentarse, y una cuchara de acero en el té caliente se calienta en segundos?",
  "t3.beach":"Pregunta: a mediodía la arena quema los pies pero el mar se siente fresco, con el mismo sol. ¿Por qué?",
  "t3.radiator":"Pregunta: ¿por qué el refrigerante es sobre todo agua y no aceite?",
  "t3.stove":"Pregunta: el aceite y el agua reciben el mismo calor de sus quemadores. ¿Cuál se calienta primero y por qué?",
  "t4.bath":"Un calentador de 2 kW tarda unos {min} minutos en esto, si no se pierde calor. Los tanques y tubos aislados desperdician menos.",
  "t4.beach":"La tierra se calienta y se enfría rápido, el mar despacio. De día el aire caliente sube sobre la tierra y entra una brisa fresca del mar; de noche la brisa cambia de sentido.",
  "t4.radiator":"El refrigerante lleva el calor del motor caliente al radiador, donde el aire que empuja el ventilador se lo lleva. Nunca abras el tapón de un radiador caliente.",
  "t4.stove":"El aceite tiene más o menos la mitad del c del agua y no hierve hasta muy por encima de 100 °C, por eso sirve para freír. Nunca eches agua en aceite caliente.",
  "q1h":"En la pizarra: {m} kg de {o} (c = {c} J/(kg·°C)) se calientan de {T1} °C a {T2} °C. ¿Cuánto calor absorben?",
  "q1c":"En la pizarra: {m} kg de {o} (c = {c} J/(kg·°C)) se enfrían de {T1} °C a {T2} °C. ¿Cuánto calor ceden?",
  "q2":"Entran {Q} kJ de calor en {m} kg de agua (c = 4200 J/(kg·°C)). ¿Cuánto sube su temperatura?",
  "q3":"Se necesitan {Q} J para calentar {d} °C un bloque de metal de {m} kg. ¿Cuál es el calor específico del metal?",
  "q4":"Un hervidor de {P} W calienta {m} kg de agua de {T} °C a 100 °C. ¿Cuánto tarda si no se pierde calor? (c = 4200 J/(kg·°C))",
  "s4":"tiempo = calor ÷ potencia",
  "u.min":"minutos",
  "mat.water":"agua","mat.sand":"arena","mat.oil":"aceite","mat.iron":"hierro","mat.copper":"cobre","mat.alu":"aluminio","mat.coolant":"refrigerante",
  "und.mat":"{w} → c = {c} J/(kg·°C)","und.L":"{L} L → m ≈ {m} kg",
  "c.Q":"calor Q","c.heater":"calentador 2 kW","c.sand":"arena","c.sea":"mar","c.coolant":"refrigerante","c.oil":"aceite","c.water":"agua","c.boil":"hierve a 100 °C"
 },
 hi:{
  "sw.mix1":"{T2} °C का {m} kg (किलोग्राम) पानी {T1} °C के {MC} kg पानी में डाला जाता है।","sw.mix2":"मिलने पर ऊष्मा गरम पानी से ठंडे पानी की ओर बहती है, जब तक दोनों का <b>ताप एक जैसा</b> न हो जाए। एक तरफ़ जितनी ऊष्मा देती है, दूसरी तरफ़ उतनी लेती है।","sw.mixSame":"दोनों {T1} °C से शुरू होते हैं, इसलिए कुछ नहीं बदलता: मिश्रण {Tf} °C पर रहता है।","sw.mixHalf":"ज़्यादा मात्रा वाले पानी का ताप कम बदलता है। यहाँ मिश्रण <b>{Tf} °C</b> पर पहुँचता है, ठीक बीच में।","sw.mixCloser":"ज़्यादा मात्रा वाले पानी का ताप कम बदलता है। यहाँ मिश्रण <b>{Tf} °C</b> पर पहुँचता है, {Tc} °C के ज़्यादा पास, क्योंकि वह पानी हर डिग्री पर ज़्यादा ऊष्मा रखता है।","sw.mixGive":"{m} kg पानी इस दौरान {kJ} kJ (किलोजूल: ऊष्मा ऊर्जा की इकाई) देता है।","sw.mixTake":"{m} kg पानी इस दौरान {kJ} kJ (किलोजूल: ऊष्मा ऊर्जा की इकाई) लेता है।","sw.mixTry":"करके देखिए: द्रव्यमान का स्लाइडर बदलिए और सुनहरे \"अंतिम\" ताप को खिसकते देखिए।","sw.warm":"{m} kg (किलोग्राम) {o} का ताप {T1} °C से {T2} °C तक बढ़ता है: {d} °C की बढ़त।","sw.cool":"{m} kg (किलोग्राम) {o} का ताप {T1} °C से {T2} °C तक घटता है: {d} °C की गिरावट।","sw.steady":"{m} kg (किलोग्राम) {o} का ताप {T1} °C पर शुरू होता है और वहीं रहता है।","sw.shc":"<b>विशिष्ट ऊष्मा धारिता</b> बताती है कि 1 kg को 1 °C गरम करने में कितनी ऊष्मा लगती है। इस {o} के लिए यह {c} J (जूल, ऊर्जा की इकाई) है।","sw.bathNote":"पानी की यह बहुत ज़्यादा है, इसलिए पानी धीरे गरम होता है और धीरे ठंडा होता है।","sw.waterIs":"पानी की {cw} J है।","sw.calc0":"ताप नहीं बदलता, इसलिए कोई ऊष्मा अंदर या बाहर नहीं जाती: 0 J।","sw.calcIn":"ऊष्मा = द्रव्यमान × ऊष्मा धारिता × बदलाव: {m} × {c} × {d} = <b>{Q} J</b>, यानी {kJ} kJ (1 kJ = 1000 J), जो ली गई।","sw.calcOut":"ऊष्मा = द्रव्यमान × ऊष्मा धारिता × बदलाव: {m} × {c} × {d} = <b>{Q} J</b>, यानी {kJ} kJ (1 kJ = 1000 J), जो दी गई।","sw.bathTime":"अगर कोई ऊष्मा न खोए, तो 2 kW के हीटर को इसके लिए लगभग {min} मिनट लगेंगे।","sw.wLess":"यही ऊष्मा {m} kg पानी का ताप {dTw} °C बदलती: कम, क्योंकि पानी को ज़्यादा ऊष्मा चाहिए।","sw.wMore":"यही ऊष्मा {m} kg पानी का ताप {dTw} °C बदलती: ज़्यादा, क्योंकि इस {o} को पानी से भी ज़्यादा ऊष्मा चाहिए।","sw.wSame":"यही ऊष्मा {m} kg पानी का ताप {dTw} °C बदलती: उतना ही, क्योंकि यह पानी जैसा है।","sw.try":"करके देखिए: ऊष्मा धारिता का स्लाइडर बदलिए और \"Q =\" ऊष्मा पट्टी को बढ़ते या घटते देखिए।",
  "name":"विशिष्ट ऊष्मा धारिता",
  "ex.mix":"🪣 गरम और ठंडा पानी मिलाना","mix.o":"गरम पानी","t3.mix":"पूछिए: 80 °C और 20 °C के बराबर द्रव्यमान वाले पानी को मिलाया गया। अंतिम ताप क्या होगा? (50 °C, औसत।)","t4.mix":"बाल्टी में नहाने का पानी ऐसे ही ठीक किया जाता है: चूल्हे या गीज़र का गरम पानी नल के ठंडे पानी में मिलाया जाता है।","t5":"ताप बताता है कि वस्तु कितनी गरम है; तापीय ऊर्जा उसके सभी कणों की कुल ऊर्जा है। 40 °C के पानी से भरे टब में 70 °C की एक कप चाय से कहीं अधिक तापीय ऊर्जा होती है, क्योंकि उसमें पानी बहुत ज़्यादा है। ऊष्मा हमेशा गरम से ठंडे की ओर बहती है।","m1":"गरम भाग ({m} kg, c = {c} J/(kg·°C)) {T2} °C पर और 10 kg ठंडा पानी {T1} °C पर, अंत में एक ही ताप पर आते हैं: {Tf} °C।","m2":"गरम भाग द्वारा खोई ऊष्मा = ठंडे पानी द्वारा ली गई ऊष्मा = {kJ} kJ (यदि ऊष्मा बाहर न जाए)। ताप बराबर होने तक ऊष्मा गरम से ठंडे की ओर बहती है।","m2c":"यहाँ मिलाया गया भाग ठंडा है: वह {kJ} kJ लेता है और पानी उतनी ही ऊष्मा खोता है। ताप बराबर होने तक ऊष्मा हमेशा गरम से ठंडे की ओर बहती है।","v.Tf":"अंतिम ताप","v.Ql":"खोई ऊष्मा = ली गई ऊष्मा","q1m":"बोर्ड पर: {T2} °C के {m} kg गरम द्रव (c = {c} J/(kg·°C)) को {T1} °C के 10 kg पानी में मिलाया गया। अंतिम ताप क्या है?","c.hot":"गरम","c.cold":"ठंडा पानी 10 kg","c.final":"अंतिम","c.lostgain":"खोई ऊष्मा = ली गई ऊष्मा",
  "fsub":"Q = ऊष्मा (J) · m = द्रव्यमान (kg) · c = विशिष्ट ऊष्मा धारिता (J/(kg·°C)) · ΔT = ताप में परिवर्तन (°C)",
  "idea":"किसी वस्तु को गरम करने के लिए चाहिए ऊष्मा उसके द्रव्यमान, उसके पदार्थ और ताप में परिवर्तन पर निर्भर करती है। 1 kg पानी को 1 °C गरम करने में लगभग 4200 J लगते हैं, जो रेत या तेल से कहीं अधिक है।",
  "p.m":"द्रव्यमान m","p.c":"विशिष्ट ऊष्मा धारिता c","p.T1":"प्रारंभिक ताप T₁","p.T2":"अंतिम ताप T₂",
  "ex.bath":"🛁 नहाने का पानी गरम करना","ex.beach":"🏖️ समुद्र तट पर रेत और समुद्र","ex.radiator":"🚗 कार के रेडिएटर का कूलेंट","ex.stove":"🍳 चूल्हे पर खाना पकाने का तेल और पानी",
  "bath.o":"पानी","beach.o":"रेत","radiator.o":"कूलेंट","stove.o":"खाना पकाने का तेल",
  "v.dT":"ताप में परिवर्तन ΔT","v.Q":"ऊष्मा Q = m·c·ΔT","v.w":"उतने ही द्रव्यमान के पानी में वही ऊष्मा: ΔT","v.t":"2 kW हीटर से लगने वाला समय",
  "t1h":"Q = m × c × ΔT = {m} × {c} × {dT} = {Q} J, यानी {kJ} kJ ऊष्मा अंदर जाती है।",
  "t1c":"Q = m × c × ΔT = {m} × {c} × ({dT}) = {Q} J: ऋणात्मक, यानी ठंडा होते समय {kJ} kJ ऊष्मा बाहर निकलती है।",
  "t2":"पानी का c = 4200 J/(kg·°C) है, इसलिए वही ऊष्मा {m} kg पानी का ताप केवल {dTw} °C बदलेगी।",
  "t3.bath":"पूछिए: बाल्टी भर पानी गरम होने में मिनटों क्यों लगते हैं, जबकि गरम चाय में स्टील का चम्मच सेकंडों में गरम हो जाता है?",
  "t3.beach":"पूछिए: दोपहर में एक जैसी धूप के बाद भी रेत पैर जलाती है पर समुद्र ठंडा लगता है। क्यों?",
  "t3.radiator":"पूछिए: कूलेंट में ज़्यादातर पानी क्यों होता है, तेल क्यों नहीं?",
  "t3.stove":"पूछिए: तेल और पानी को बर्नर से एक जैसी ऊष्मा मिलती है। पहले कौन गरम होगा, और क्यों?",
  "t4.bath":"2 kW का गीज़र इसके लिए लगभग {min} मिनट लेता है, अगर ऊष्मा बर्बाद न हो। ढकी हुई टंकी और पाइप कम ऊष्मा गँवाते हैं।",
  "t4.beach":"ज़मीन जल्दी गरम और जल्दी ठंडी होती है, समुद्र धीरे-धीरे। दिन में ज़मीन के ऊपर गरम हवा उठती है और समुद्र से ठंडी समुद्री समीर आती है; रात में हवा उलटी बहती है।",
  "t4.radiator":"कूलेंट गरम इंजन से ऊष्मा रेडिएटर तक ले जाता है, जहाँ पंखे की हवा उसे बाहर ले जाती है। गरम रेडिएटर का ढक्कन कभी न खोलें।",
  "t4.stove":"तेल का c पानी का लगभग आधा है और वह 100 °C से बहुत ऊपर जाकर ही उबलता है, इसलिए तलने में काम आता है। गरम तेल में कभी पानी न डालें।",
  "q1h":"बोर्ड पर: {m} kg {o} (c = {c} J/(kg·°C)) को {T1} °C से {T2} °C तक गरम किया जाता है। यह कितनी ऊष्मा लेता है?",
  "q1c":"बोर्ड पर: {m} kg {o} (c = {c} J/(kg·°C)) {T1} °C से {T2} °C तक ठंडा होता है। यह कितनी ऊष्मा छोड़ता है?",
  "q2":"{m} kg पानी (c = 4200 J/(kg·°C)) को {Q} kJ ऊष्मा दी जाती है। उसका ताप कितना बढ़ेगा?",
  "q3":"{m} kg के धातु के गुटके को {d} °C गरम करने में {Q} J लगते हैं। धातु की विशिष्ट ऊष्मा धारिता कितनी है?",
  "q4":"{P} W की केतली {m} kg पानी को {T} °C से 100 °C तक गरम करती है। ऊष्मा बर्बाद न हो तो कितना समय लगेगा? (c = 4200 J/(kg·°C))",
  "s4":"समय = ऊष्मा ÷ शक्ति",
  "u.min":"मिनट",
  "mat.water":"पानी","mat.sand":"रेत","mat.oil":"तेल","mat.iron":"लोहा","mat.copper":"ताँबा","mat.alu":"ऐलुमिनियम","mat.coolant":"कूलेंट",
  "und.mat":"{w} → c = {c} J/(kg·°C)","und.L":"{L} L → m ≈ {m} kg",
  "c.Q":"ऊष्मा Q","c.heater":"2 kW हीटर","c.sand":"रेत","c.sea":"समुद्र","c.coolant":"कूलेंट","c.oil":"तेल","c.water":"पानी","c.boil":"100 °C पर उबलता है"
 },
 te:{
  "sw.mix1":"{T2} °C వద్ద ఉన్న {m} kg (కిలోగ్రాములు) నీటిని {T1} °C వద్ద ఉన్న {MC} kg నీటిలో పోస్తారు.","sw.mix2":"కలిసినప్పుడు రెండూ <b>ఒకే ఉష్ణోగ్రతకు</b> వచ్చే వరకు ఉష్ణం వేడి నీటి నుంచి చల్లని నీటికి ప్రవహిస్తుంది. ఒక వైపు ఇచ్చే ఉష్ణాన్ని మరో వైపు తీసుకుంటుంది.","sw.mixSame":"రెండూ {T1} °C వద్ద మొదలవుతాయి, కాబట్టి ఏమీ మారదు: మిశ్రమం {Tf} °C వద్దే ఉంటుంది.","sw.mixHalf":"ఎక్కువ నీరు తన ఉష్ణోగ్రతను తక్కువగా మార్చుకుంటుంది. ఇక్కడ మిశ్రమం <b>{Tf} °C</b> వద్ద ఆగుతుంది, సరిగ్గా మధ్యలో.","sw.mixCloser":"ఎక్కువ నీరు తన ఉష్ణోగ్రతను తక్కువగా మార్చుకుంటుంది. ఇక్కడ మిశ్రమం <b>{Tf} °C</b> వద్ద ఆగుతుంది, {Tc} °C కు దగ్గరగా, ఎందుకంటే ఆ నీరు ప్రతి డిగ్రీకి ఎక్కువ ఉష్ణాన్ని పట్టుకుంటుంది.","sw.mixGive":"{m} kg నీరు ఈ క్రమంలో {kJ} kJ (కిలోజౌల్‌లు: ఉష్ణ శక్తి ప్రమాణాలు) ఇస్తుంది.","sw.mixTake":"{m} kg నీరు ఈ క్రమంలో {kJ} kJ (కిలోజౌల్‌లు: ఉష్ణ శక్తి ప్రమాణాలు) తీసుకుంటుంది.","sw.mixTry":"ప్రయత్నించండి: ద్రవ్యరాశి స్లైడర్‌ను మార్చి బంగారు రంగు \"తుది\" ఉష్ణోగ్రత కదలడం చూడండి.","sw.warm":"{m} kg (కిలోగ్రాములు) {o} {T1} °C నుంచి {T2} °C కు వేడెక్కుతుంది: {d} °C పెరుగుదల.","sw.cool":"{m} kg (కిలోగ్రాములు) {o} {T1} °C నుంచి {T2} °C కు చల్లబడుతుంది: {d} °C తగ్గుదల.","sw.steady":"{m} kg (కిలోగ్రాములు) {o} {T1} °C వద్ద మొదలై అక్కడే ఉంటుంది.","sw.shc":"<b>విశిష్టోష్ణం</b> అంటే 1 kg ని 1 °C వేడి చేయడానికి ఎంత ఉష్ణం కావాలి. ఈ {o} కు అది {c} J (జౌల్‌లు, శక్తి ప్రమాణాలు).","sw.bathNote":"నీటిది ఎక్కువ, కాబట్టి నీరు నెమ్మదిగా వేడెక్కుతుంది, నెమ్మదిగా చల్లబడుతుంది.","sw.waterIs":"నీటిది {cw} J.","sw.calc0":"ఉష్ణోగ్రత మారదు, కాబట్టి ఉష్ణం లోపలికీ బయటికీ పోదు: 0 J.","sw.calcIn":"ఉష్ణం = ద్రవ్యరాశి × విశిష్టోష్ణం × మార్పు: {m} × {c} × {d} = <b>{Q} J</b>, అంటే {kJ} kJ (1 kJ = 1000 J), తీసుకున్నది.","sw.calcOut":"ఉష్ణం = ద్రవ్యరాశి × విశిష్టోష్ణం × మార్పు: {m} × {c} × {d} = <b>{Q} J</b>, అంటే {kJ} kJ (1 kJ = 1000 J), ఇచ్చినది.","sw.bathTime":"ఉష్ణం పోకపోతే, 2 kW హీటర్‌కు దీనికి సుమారు {min} నిమిషాలు పడుతుంది.","sw.wLess":"అదే ఉష్ణం {m} kg నీటిని {dTw} °C మారుస్తుంది: తక్కువ, ఎందుకంటే నీటికి ఎక్కువ ఉష్ణం కావాలి.","sw.wMore":"అదే ఉష్ణం {m} kg నీటిని {dTw} °C మారుస్తుంది: ఎక్కువ, ఎందుకంటే ఈ {o} కు నీటి కంటే కూడా ఎక్కువ ఉష్ణం కావాలి.","sw.wSame":"అదే ఉష్ణం {m} kg నీటిని {dTw} °C మారుస్తుంది: అంతే, ఎందుకంటే ఇది నీటి లాంటిదే.","sw.try":"ప్రయత్నించండి: విశిష్టోష్ణం స్లైడర్‌ను మార్చి \"Q =\" ఉష్ణ పట్టీ పెరగడం లేదా తగ్గడం చూడండి.",
  "name":"విశిష్టోష్ణం",
  "ex.mix":"🪣 వేడి, చల్లని నీటిని కలపడం","mix.o":"వేడి నీరు","t3.mix":"అడగండి: 80 °C, 20 °C వద్ద ఉన్న సమాన ద్రవ్యరాశుల నీటిని కలిపారు. తుది ఉష్ణోగ్రత ఎంత? (50 °C, సగటు.)","t4.mix":"బకెట్ స్నానానికి నీళ్ళు ఇలాగే సరిచేస్తాం: పొయ్యి లేదా గీజర్ వేడి నీటిని కుళాయి చల్లని నీటితో కలుపుతాం.","t5":"ఉష్ణోగ్రత వస్తువు ఎంత వేడిగా ఉందో చెబుతుంది; ఉష్ణ శక్తి దానిలోని అన్ని కణాల మొత్తం శక్తి. 40 °C నీటితో నిండిన తొట్టిలో 70 °C ఉన్న ఒక కప్పు టీ కంటే చాలా ఎక్కువ ఉష్ణ శక్తి ఉంటుంది, ఎందుకంటే అందులో నీరు చాలా ఎక్కువ. ఉష్ణం ఎప్పుడూ వేడి నుండి చల్లని వైపు ప్రవహిస్తుంది.","m1":"వేడి భాగం ({m} kg, c = {c} J/(kg·°C)) {T2} °C వద్ద, 10 kg చల్లని నీరు {T1} °C వద్ద, చివరకు ఒకే ఉష్ణోగ్రతకు వస్తాయి: {Tf} °C.","m2":"వేడి భాగం కోల్పోయిన ఉష్ణం = చల్లని నీరు పొందిన ఉష్ణం = {kJ} kJ (ఉష్ణం బయటకు పోకపోతే). ఉష్ణోగ్రతలు సమానమయ్యే వరకు ఉష్ణం వేడి నుండి చల్లని వైపు ప్రవహిస్తుంది.","m2c":"ఇక్కడ కలిపిన భాగమే చల్లనిది: అది {kJ} kJ పొందుతుంది, నీరు అంతే కోల్పోతుంది. ఉష్ణోగ్రతలు సమానమయ్యే వరకు ఉష్ణం ఎప్పుడూ వేడి నుండి చల్లని వైపు ప్రవహిస్తుంది.","v.Tf":"తుది ఉష్ణోగ్రత","v.Ql":"కోల్పోయిన ఉష్ణం = పొందిన ఉష్ణం","q1m":"బోర్డుపై: {T2} °C వద్ద ఉన్న {m} kg వేడి ద్రవాన్ని (c = {c} J/(kg·°C)) {T1} °C వద్ద ఉన్న 10 kg నీటితో కలిపారు. తుది ఉష్ణోగ్రత ఎంత?","c.hot":"వేడి","c.cold":"చల్లని నీరు 10 kg","c.final":"తుది","c.lostgain":"కోల్పోయిన ఉష్ణం = పొందిన ఉష్ణం",
  "fsub":"Q = ఉష్ణం (J) · m = ద్రవ్యరాశి (kg) · c = విశిష్టోష్ణం (J/(kg·°C)) · ΔT = ఉష్ణోగ్రతలో మార్పు (°C)",
  "idea":"ఒక వస్తువును వేడి చేయడానికి కావలసిన ఉష్ణం దాని ద్రవ్యరాశి, అది ఏ పదార్థం, ఉష్ణోగ్రత ఎంత మారుతుంది అనే వాటిపై ఆధారపడుతుంది. 1 kg నీటిని 1 °C వేడి చేయడానికి సుమారు 4200 J కావాలి, ఇసుక లేదా నూనె కంటే చాలా ఎక్కువ.",
  "p.m":"ద్రవ్యరాశి m","p.c":"విశిష్టోష్ణం c","p.T1":"తొలి ఉష్ణోగ్రత T₁","p.T2":"తుది ఉష్ణోగ్రత T₂",
  "ex.bath":"🛁 స్నానానికి నీళ్ళు వేడి చేయడం","ex.beach":"🏖️ సముద్ర తీరంలో ఇసుక, సముద్రం","ex.radiator":"🚗 కారు రేడియేటర్ కూలెంట్","ex.stove":"🍳 స్టవ్‌పై వంట నూనె, నీరు",
  "bath.o":"నీరు","beach.o":"ఇసుక","radiator.o":"కూలెంట్","stove.o":"వంట నూనె",
  "v.dT":"ఉష్ణోగ్రతలో మార్పు ΔT","v.Q":"ఉష్ణం Q = m·c·ΔT","v.w":"అంతే ద్రవ్యరాశి నీటికి అదే ఉష్ణం: ΔT","v.t":"2 kW హీటర్‌తో పట్టే సమయం",
  "t1h":"Q = m × c × ΔT = {m} × {c} × {dT} = {Q} J, అంటే {kJ} kJ ఉష్ణం లోపలికి వెళ్తుంది.",
  "t1c":"Q = m × c × ΔT = {m} × {c} × ({dT}) = {Q} J: రుణాత్మకం, అంటే చల్లబడేటప్పుడు {kJ} kJ ఉష్ణం బయటకు వస్తుంది.",
  "t2":"నీటి c = 4200 J/(kg·°C), కాబట్టి అదే ఉష్ణం {m} kg నీటి ఉష్ణోగ్రతను {dTw} °C మాత్రమే మారుస్తుంది.",
  "t3.bath":"అడగండి: బకెట్ నీళ్ళు వేడెక్కడానికి నిమిషాలు ఎందుకు పడతాయి, వేడి టీలో స్టీలు చెంచా సెకన్లలో ఎందుకు వేడెక్కుతుంది?",
  "t3.beach":"అడగండి: మధ్యాహ్నం ఒకే ఎండ తగిలినా ఇసుక కాళ్ళను కాలుస్తుంది, సముద్రం చల్లగా ఉంటుంది. ఎందుకు?",
  "t3.radiator":"అడగండి: కూలెంట్‌లో ఎక్కువగా నీరే ఎందుకు ఉంటుంది, నూనె ఎందుకు కాదు?",
  "t3.stove":"అడగండి: నూనెకు, నీటికి బర్నర్ల నుండి ఒకే ఉష్ణం అందుతుంది. ఏది ముందుగా వేడెక్కుతుంది, ఎందుకు?",
  "t4.bath":"2 kW గీజర్‌కు దీనికి సుమారు {min} నిమిషాలు పడుతుంది, ఉష్ణం వృథా కాకపోతే. కప్పిన ట్యాంకులు, పైపులు తక్కువ వృథా చేస్తాయి.",
  "t4.beach":"నేల త్వరగా వేడెక్కి త్వరగా చల్లబడుతుంది, సముద్రం నెమ్మదిగా. పగలు నేలపై వేడి గాలి పైకి లేస్తుంది, సముద్రం నుండి చల్లని సముద్రపు గాలి వీస్తుంది; రాత్రి గాలి దిశ మారుతుంది.",
  "t4.radiator":"కూలెంట్ వేడి ఇంజిన్ నుండి ఉష్ణాన్ని రేడియేటర్‌కు తీసుకెళ్తుంది, అక్కడ ఫ్యాన్ గాలి దాన్ని బయటకు తీసుకుపోతుంది. వేడిగా ఉన్న రేడియేటర్ మూతను ఎప్పుడూ తెరవకండి.",
  "t4.stove":"నూనె c నీటి c లో దాదాపు సగం, అది 100 °C కంటే చాలా ఎక్కువ ఉష్ణోగ్రత వరకు మరగదు, అందుకే వేయించడానికి వాడతాం. వేడి నూనెలో ఎప్పుడూ నీళ్ళు పోయకండి.",
  "q1h":"బోర్డుపై: {m} kg {o} (c = {c} J/(kg·°C)) ను {T1} °C నుండి {T2} °C వరకు వేడి చేశారు. అది ఎంత ఉష్ణం గ్రహిస్తుంది?",
  "q1c":"బోర్డుపై: {m} kg {o} (c = {c} J/(kg·°C)) {T1} °C నుండి {T2} °C కి చల్లబడుతుంది. అది ఎంత ఉష్ణం విడుదల చేస్తుంది?",
  "q2":"{m} kg నీటికి (c = 4200 J/(kg·°C)) {Q} kJ ఉష్ణం ఇచ్చారు. దాని ఉష్ణోగ్రత ఎంత పెరుగుతుంది?",
  "q3":"{m} kg లోహపు దిమ్మెను {d} °C వేడి చేయడానికి {Q} J పట్టింది. ఆ లోహపు విశిష్టోష్ణం ఎంత?",
  "q4":"{P} W కెటిల్ {m} kg నీటిని {T} °C నుండి 100 °C వరకు వేడి చేస్తుంది. ఉష్ణం వృథా కాకపోతే ఎంత సమయం పడుతుంది? (c = 4200 J/(kg·°C))",
  "s4":"సమయం = ఉష్ణం ÷ సామర్థ్యం",
  "u.min":"నిమిషాలు",
  "mat.water":"నీరు","mat.sand":"ఇసుక","mat.oil":"నూనె","mat.iron":"ఇనుము","mat.copper":"రాగి","mat.alu":"అల్యూమినియం","mat.coolant":"కూలెంట్",
  "und.mat":"{w} → c = {c} J/(kg·°C)","und.L":"{L} L → m ≈ {m} kg",
  "c.Q":"ఉష్ణం Q","c.heater":"2 kW హీటర్","c.sand":"ఇసుక","c.sea":"సముద్రం","c.coolant":"కూలెంట్","c.oil":"నూనె","c.water":"నీరు","c.boil":"100 °C వద్ద మరుగుతుంది"
 },
 ta:{
  "sw.mix1":"{T2} °C இல் உள்ள {m} kg (கிலோகிராம்) நீர் {T1} °C இல் உள்ள {MC} kg நீரில் ஊற்றப்படுகிறது.","sw.mix2":"கலக்கும்போது இரண்டும் <b>ஒரே வெப்பநிலையை</b> அடையும் வரை வெப்பம் சூடான நீரிலிருந்து குளிர்ந்த நீருக்குப் பாய்கிறது. ஒரு பக்கம் தரும் வெப்பத்தை மறு பக்கம் பெறுகிறது.","sw.mixSame":"இரண்டும் {T1} °C இல் தொடங்குகின்றன, எனவே எதுவும் மாறாது: கலவை {Tf} °C இலேயே இருக்கும்.","sw.mixHalf":"அதிக அளவு நீர் தன் வெப்பநிலையைக் குறைவாக மாற்றுகிறது. இங்கே கலவை <b>{Tf} °C</b> இல் முடிகிறது, சரியாகப் பாதி வழியில்.","sw.mixCloser":"அதிக அளவு நீர் தன் வெப்பநிலையைக் குறைவாக மாற்றுகிறது. இங்கே கலவை <b>{Tf} °C</b> இல் முடிகிறது, {Tc} °C க்கு அருகில், ஏனெனில் அந்த நீர் ஒவ்வொரு பாகைக்கும் அதிக வெப்பத்தை வைத்திருக்கிறது.","sw.mixGive":"{m} kg நீர் இதில் {kJ} kJ (கிலோஜூல்: வெப்ப ஆற்றலின் அலகு) தருகிறது.","sw.mixTake":"{m} kg நீர் இதில் {kJ} kJ (கிலோஜூல்: வெப்ப ஆற்றலின் அலகு) பெறுகிறது.","sw.mixTry":"முயன்று பாருங்கள்: நிறை நகர்த்தியை மாற்றி, தங்க நிற \"இறுதி\" வெப்பநிலை நகர்வதைப் பாருங்கள்.","sw.warm":"{m} kg (கிலோகிராம்) {o} {T1} °C இலிருந்து {T2} °C க்குச் சூடாகிறது: {d} °C உயர்வு.","sw.cool":"{m} kg (கிலோகிராம்) {o} {T1} °C இலிருந்து {T2} °C க்குக் குளிர்கிறது: {d} °C இறக்கம்.","sw.steady":"{m} kg (கிலோகிராம்) {o} {T1} °C இல் தொடங்கி அங்கேயே முடிகிறது.","sw.shc":"<b>தன் வெப்ப ஏற்புத்திறன்</b> என்பது 1 kg ஐ 1 °C சூடாக்க எவ்வளவு வெப்பம் தேவை என்பது. இந்த {o} க்கு அது {c} J (ஜூல், ஆற்றலின் அலகு).","sw.bathNote":"நீருக்கு இது அதிகம், எனவே நீர் மெதுவாகச் சூடாகி மெதுவாகக் குளிர்கிறது.","sw.waterIs":"நீருக்கு இது {cw} J.","sw.calc0":"வெப்பநிலை மாறவில்லை, எனவே வெப்பம் உள்ளேயோ வெளியேயோ செல்லவில்லை: 0 J.","sw.calcIn":"வெப்பம் = நிறை × வெப்ப ஏற்புத்திறன் × மாற்றம்: {m} × {c} × {d} = <b>{Q} J</b>, அதாவது {kJ} kJ (1 kJ = 1000 J), பெறப்பட்டது.","sw.calcOut":"வெப்பம் = நிறை × வெப்ப ஏற்புத்திறன் × மாற்றம்: {m} × {c} × {d} = <b>{Q} J</b>, அதாவது {kJ} kJ (1 kJ = 1000 J), தரப்பட்டது.","sw.bathTime":"வெப்பம் இழக்கப்படாவிட்டால், 2 kW சூடாக்கிக்கு இதற்குச் சுமார் {min} நிமிடங்கள் ஆகும்.","sw.wLess":"அதே வெப்பம் {m} kg நீரை {dTw} °C மாற்றும்: குறைவு, ஏனெனில் நீருக்கு அதிக வெப்பம் தேவை.","sw.wMore":"அதே வெப்பம் {m} kg நீரை {dTw} °C மாற்றும்: அதிகம், ஏனெனில் இந்த {o} க்கு நீரை விடவும் அதிக வெப்பம் தேவை.","sw.wSame":"அதே வெப்பம் {m} kg நீரை {dTw} °C மாற்றும்: அதே அளவு, ஏனெனில் இது நீர் போன்றது.","sw.try":"முயன்று பாருங்கள்: வெப்ப ஏற்புத்திறன் நகர்த்தியை மாற்றி, \"Q =\" வெப்பப் பட்டை வளர்வதை அல்லது சுருங்குவதைப் பாருங்கள்.",
  "name":"தன் வெப்ப ஏற்புத்திறன்",
  "ex.mix":"🪣 சுடுநீரும் குளிர்நீரும் கலத்தல்","mix.o":"சுடுநீர்","t3.mix":"கேளுங்கள்: 80 °C மற்றும் 20 °C இல் உள்ள சம நிறையுள்ள நீர் கலக்கப்படுகிறது. இறுதி வெப்பநிலை என்ன? (50 °C, சராசரி.)","t4.mix":"வாளிக் குளியலுக்கு நீர் இப்படித்தான் சரிசெய்யப்படுகிறது: அடுப்பு அல்லது கீசரின் சுடுநீர் குழாயின் குளிர்நீருடன் கலக்கப்படுகிறது.","t5":"வெப்பநிலை ஒரு பொருள் எவ்வளவு சூடாக உள்ளது என்பதைக் காட்டுகிறது; வெப்ப ஆற்றல் அதன் எல்லாத் துகள்களின் மொத்த ஆற்றல். 40 °C நீர் நிறைந்த தொட்டியில் 70 °C உள்ள ஒரு கோப்பைத் தேநீரை விட மிக அதிக வெப்ப ஆற்றல் உள்ளது, ஏனெனில் அதில் நீர் மிக அதிகம். வெப்பம் எப்போதும் சூடானதிலிருந்து குளிர்ந்ததற்குப் பாய்கிறது.","m1":"சூடான பகுதி ({m} kg, c = {c} J/(kg·°C)) {T2} °C இலும் 10 kg குளிர்நீர் {T1} °C இலும் இருந்து, இறுதியில் ஒரே வெப்பநிலைக்கு வருகின்றன: {Tf} °C.","m2":"சூடான பகுதி இழந்த வெப்பம் = குளிர்நீர் பெற்ற வெப்பம் = {kJ} kJ (வெப்பம் வெளியேறாவிட்டால்). வெப்பநிலைகள் சமமாகும் வரை வெப்பம் சூடானதிலிருந்து குளிர்ந்ததற்குப் பாய்கிறது.","m2c":"இங்கே சேர்க்கப்பட்ட பகுதியே குளிர்ந்தது: அது {kJ} kJ பெறுகிறது, நீர் அதே அளவு இழக்கிறது. வெப்பநிலைகள் சமமாகும் வரை வெப்பம் எப்போதும் சூடானதிலிருந்து குளிர்ந்ததற்குப் பாய்கிறது.","v.Tf":"இறுதி வெப்பநிலை","v.Ql":"இழந்த வெப்பம் = பெற்ற வெப்பம்","q1m":"பலகையில்: {T2} °C இல் உள்ள {m} kg சூடான திரவம் (c = {c} J/(kg·°C)) {T1} °C இல் உள்ள 10 kg நீருடன் கலக்கப்படுகிறது. இறுதி வெப்பநிலை என்ன?","c.hot":"சூடானது","c.cold":"குளிர்நீர் 10 kg","c.final":"இறுதி","c.lostgain":"இழந்த வெப்பம் = பெற்ற வெப்பம்",
  "fsub":"Q = வெப்பம் (J) · m = நிறை (kg) · c = தன் வெப்ப ஏற்புத்திறன் (J/(kg·°C)) · ΔT = வெப்பநிலை மாற்றம் (°C)",
  "idea":"ஒரு பொருளைச் சூடாக்கத் தேவையான வெப்பம் அதன் நிறை, அது எந்தப் பொருள், வெப்பநிலை எவ்வளவு மாறுகிறது என்பவற்றைச் சார்ந்தது. 1 kg நீரை 1 °C சூடாக்க சுமார் 4200 J தேவை; இது மணல் அல்லது எண்ணெயைவிட மிக அதிகம்.",
  "p.m":"நிறை m","p.c":"தன் வெப்ப ஏற்புத்திறன் c","p.T1":"தொடக்க வெப்பநிலை T₁","p.T2":"இறுதி வெப்பநிலை T₂",
  "ex.bath":"🛁 குளிக்க நீரைச் சூடாக்குதல்","ex.beach":"🏖️ கடற்கரையில் மணலும் கடலும்","ex.radiator":"🚗 கார் ரேடியேட்டர் குளிர்விப்பான்","ex.stove":"🍳 அடுப்பில் சமையல் எண்ணெயும் நீரும்",
  "bath.o":"நீர்","beach.o":"மணல்","radiator.o":"குளிர்விப்பான்","stove.o":"சமையல் எண்ணெய்",
  "v.dT":"வெப்பநிலை மாற்றம் ΔT","v.Q":"வெப்பம் Q = m·c·ΔT","v.w":"அதே நிறை நீருக்கு அதே வெப்பம்: ΔT","v.t":"2 kW சூடாக்கியால் ஆகும் நேரம்",
  "t1h":"Q = m × c × ΔT = {m} × {c} × {dT} = {Q} J, அதாவது {kJ} kJ வெப்பம் உள்ளே செல்கிறது.",
  "t1c":"Q = m × c × ΔT = {m} × {c} × ({dT}) = {Q} J: எதிர்க்குறி, அதாவது குளிரும்போது {kJ} kJ வெப்பம் வெளியேறுகிறது.",
  "t2":"நீரின் c = 4200 J/(kg·°C), எனவே அதே வெப்பம் {m} kg நீரின் வெப்பநிலையை {dTw} °C மட்டுமே மாற்றும்.",
  "t3.bath":"கேளுங்கள்: ஒரு வாளி நீர் சூடாக ஏன் நிமிடங்கள் ஆகின்றன, சூடான தேநீரில் எஃகுக் கரண்டி ஏன் நொடிகளில் சூடாகிறது?",
  "t3.beach":"கேளுங்கள்: மதியம் ஒரே வெயில் பட்டாலும் மணல் காலைச் சுடுகிறது, கடல் குளிர்ச்சியாக இருக்கிறது. ஏன்?",
  "t3.radiator":"கேளுங்கள்: குளிர்விப்பானில் பெரும்பாலும் நீரே ஏன் இருக்கிறது, எண்ணெய் ஏன் இல்லை?",
  "t3.stove":"கேளுங்கள்: எண்ணெய்க்கும் நீருக்கும் அடுப்பிலிருந்து ஒரே அளவு வெப்பம் கிடைக்கிறது. எது முதலில் சூடாகும், ஏன்?",
  "t4.bath":"2 kW கீசருக்கு இதற்குச் சுமார் {min} நிமிடம் ஆகும், வெப்பம் வீணாகாவிட்டால். மூடிய தொட்டிகளும் குழாய்களும் குறைவாக வீணாக்கும்.",
  "t4.beach":"நிலம் விரைவாகச் சூடாகி விரைவாகக் குளிர்கிறது, கடல் மெதுவாக. பகலில் நிலத்தின் மேல் சூடான காற்று உயர, கடலிலிருந்து குளிர்ந்த கடற்காற்று வீசுகிறது; இரவில் காற்றின் திசை மாறுகிறது.",
  "t4.radiator":"குளிர்விப்பான் சூடான எஞ்சினிலிருந்து வெப்பத்தை ரேடியேட்டருக்குக் கொண்டு செல்கிறது; அங்கே விசிறிக் காற்று அதை வெளியேற்றுகிறது. சூடான ரேடியேட்டர் மூடியை ஒருபோதும் திறக்காதீர்கள்.",
  "t4.stove":"எண்ணெயின் c நீரின் c இல் சுமார் பாதி; அது 100 °C க்கு மிக மேலே சென்றுதான் கொதிக்கும், அதனால் பொரிக்கப் பயன்படுகிறது. சூடான எண்ணெயில் ஒருபோதும் நீர் ஊற்றாதீர்கள்.",
  "q1h":"பலகையில்: {m} kg {o} (c = {c} J/(kg·°C)) {T1} °C இலிருந்து {T2} °C வரை சூடாக்கப்படுகிறது. அது எவ்வளவு வெப்பத்தை ஏற்கிறது?",
  "q1c":"பலகையில்: {m} kg {o} (c = {c} J/(kg·°C)) {T1} °C இலிருந்து {T2} °C க்குக் குளிர்கிறது. அது எவ்வளவு வெப்பத்தை வெளியிடுகிறது?",
  "q2":"{m} kg நீருக்கு (c = 4200 J/(kg·°C)) {Q} kJ வெப்பம் தரப்படுகிறது. அதன் வெப்பநிலை எவ்வளவு உயரும்?",
  "q3":"{m} kg உலோகக் கட்டியை {d} °C சூடாக்க {Q} J தேவைப்படுகிறது. அந்த உலோகத்தின் தன் வெப்ப ஏற்புத்திறன் என்ன?",
  "q4":"{P} W கெட்டில் {m} kg நீரை {T} °C இலிருந்து 100 °C வரை சூடாக்குகிறது. வெப்பம் வீணாகாவிட்டால் எவ்வளவு நேரம் ஆகும்? (c = 4200 J/(kg·°C))",
  "s4":"நேரம் = வெப்பம் ÷ திறன்",
  "u.min":"நிமிடம்",
  "mat.water":"நீர்","mat.sand":"மணல்","mat.oil":"எண்ணெய்","mat.iron":"இரும்பு","mat.copper":"செம்பு","mat.alu":"அலுமினியம்","mat.coolant":"குளிர்விப்பான்",
  "und.mat":"{w} → c = {c} J/(kg·°C)","und.L":"{L} L → m ≈ {m} kg",
  "c.Q":"வெப்பம் Q","c.heater":"2 kW சூடாக்கி","c.sand":"மணல்","c.sea":"கடல்","c.coolant":"குளிர்விப்பான்","c.oil":"எண்ணெய்","c.water":"நீர்","c.boil":"100 °C இல் கொதிக்கும்"
 },
 kn:{
  "sw.mix1":"{T2} °C ನಲ್ಲಿರುವ {m} kg (ಕಿಲೋಗ್ರಾಂ) ನೀರನ್ನು {T1} °C ನಲ್ಲಿರುವ {MC} kg ನೀರಿಗೆ ಸುರಿಯಲಾಗುತ್ತದೆ.","sw.mix2":"ಬೆರೆತಾಗ ಎರಡೂ <b>ಒಂದೇ ತಾಪ</b> ತಲುಪುವವರೆಗೆ ಉಷ್ಣ ಬಿಸಿ ನೀರಿನಿಂದ ತಣ್ಣಗಿನ ನೀರಿಗೆ ಹರಿಯುತ್ತದೆ. ಒಂದು ಕಡೆ ಕೊಡುವ ಉಷ್ಣವನ್ನು ಇನ್ನೊಂದು ಕಡೆ ಪಡೆಯುತ್ತದೆ.","sw.mixSame":"ಎರಡೂ {T1} °C ನಲ್ಲಿ ಶುರುವಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ: ಮಿಶ್ರಣ {Tf} °C ನಲ್ಲೇ ಇರುತ್ತದೆ.","sw.mixHalf":"ಹೆಚ್ಚು ಪ್ರಮಾಣದ ನೀರು ತನ್ನ ತಾಪವನ್ನು ಕಡಿಮೆ ಬದಲಿಸುತ್ತದೆ. ಇಲ್ಲಿ ಮಿಶ್ರಣ <b>{Tf} °C</b> ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ, ಸರಿಯಾಗಿ ಅರ್ಧದಾರಿಯಲ್ಲಿ.","sw.mixCloser":"ಹೆಚ್ಚು ಪ್ರಮಾಣದ ನೀರು ತನ್ನ ತಾಪವನ್ನು ಕಡಿಮೆ ಬದಲಿಸುತ್ತದೆ. ಇಲ್ಲಿ ಮಿಶ್ರಣ <b>{Tf} °C</b> ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ, {Tc} °C ಗೆ ಹತ್ತಿರ, ಏಕೆಂದರೆ ಆ ನೀರು ಪ್ರತಿ ಡಿಗ್ರಿಗೆ ಹೆಚ್ಚು ಉಷ್ಣ ಹಿಡಿದಿಡುತ್ತದೆ.","sw.mixGive":"{m} kg ನೀರು ಈ ದಾರಿಯಲ್ಲಿ {kJ} kJ (ಕಿಲೋಜೂಲ್: ಉಷ್ಣ ಶಕ್ತಿಯ ಏಕಮಾನ) ಕೊಡುತ್ತದೆ.","sw.mixTake":"{m} kg ನೀರು ಈ ದಾರಿಯಲ್ಲಿ {kJ} kJ (ಕಿಲೋಜೂಲ್: ಉಷ್ಣ ಶಕ್ತಿಯ ಏಕಮಾನ) ಪಡೆಯುತ್ತದೆ.","sw.mixTry":"ಪ್ರಯತ್ನಿಸಿ: ದ್ರವ್ಯರಾಶಿ ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ ಚಿನ್ನದ ಬಣ್ಣದ \"ಅಂತಿಮ\" ತಾಪ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.warm":"{m} kg (ಕಿಲೋಗ್ರಾಂ) {o} {T1} °C ಯಿಂದ {T2} °C ಗೆ ಬಿಸಿಯಾಗುತ್ತದೆ: {d} °C ಏರಿಕೆ.","sw.cool":"{m} kg (ಕಿಲೋಗ್ರಾಂ) {o} {T1} °C ಯಿಂದ {T2} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ: {d} °C ಇಳಿಕೆ.","sw.steady":"{m} kg (ಕಿಲೋಗ್ರಾಂ) {o} {T1} °C ನಲ್ಲಿ ಶುರುವಾಗಿ ಅಲ್ಲೇ ಇರುತ್ತದೆ.","sw.shc":"<b>ವಿಶಿಷ್ಟ ಉಷ್ಣ ಧಾರಕತೆ</b> ಎಂದರೆ 1 kg ಅನ್ನು 1 °C ಬಿಸಿ ಮಾಡಲು ಎಷ್ಟು ಉಷ್ಣ ಬೇಕು. ಈ {o} ಗೆ ಅದು {c} J (ಜೂಲ್, ಶಕ್ತಿಯ ಏಕಮಾನ).","sw.bathNote":"ನೀರಿನದು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ನೀರು ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗುತ್ತದೆ, ನಿಧಾನವಾಗಿ ತಣ್ಣಗಾಗುತ್ತದೆ.","sw.waterIs":"ನೀರಿನದು {cw} J.","sw.calc0":"ತಾಪ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಉಷ್ಣ ಒಳಗೂ ಹೊರಗೂ ಹೋಗುವುದಿಲ್ಲ: 0 J.","sw.calcIn":"ಉಷ್ಣ = ದ್ರವ್ಯರಾಶಿ × ಉಷ್ಣ ಧಾರಕತೆ × ಬದಲಾವಣೆ: {m} × {c} × {d} = <b>{Q} J</b>, ಅಂದರೆ {kJ} kJ (1 kJ = 1000 J), ಪಡೆದದ್ದು.","sw.calcOut":"ಉಷ್ಣ = ದ್ರವ್ಯರಾಶಿ × ಉಷ್ಣ ಧಾರಕತೆ × ಬದಲಾವಣೆ: {m} × {c} × {d} = <b>{Q} J</b>, ಅಂದರೆ {kJ} kJ (1 kJ = 1000 J), ಕೊಟ್ಟದ್ದು.","sw.bathTime":"ಉಷ್ಣ ನಷ್ಟವಾಗದಿದ್ದರೆ, 2 kW ಹೀಟರ್‌ಗೆ ಇದಕ್ಕೆ ಸುಮಾರು {min} ನಿಮಿಷ ಬೇಕು.","sw.wLess":"ಅದೇ ಉಷ್ಣ {m} kg ನೀರನ್ನು {dTw} °C ಬದಲಿಸುತ್ತದೆ: ಕಡಿಮೆ, ಏಕೆಂದರೆ ನೀರಿಗೆ ಹೆಚ್ಚು ಉಷ್ಣ ಬೇಕು.","sw.wMore":"ಅದೇ ಉಷ್ಣ {m} kg ನೀರನ್ನು {dTw} °C ಬದಲಿಸುತ್ತದೆ: ಹೆಚ್ಚು, ಏಕೆಂದರೆ ಈ {o} ಗೆ ನೀರಿಗಿಂತಲೂ ಹೆಚ್ಚು ಉಷ್ಣ ಬೇಕು.","sw.wSame":"ಅದೇ ಉಷ್ಣ {m} kg ನೀರನ್ನು {dTw} °C ಬದಲಿಸುತ್ತದೆ: ಅಷ್ಟೇ, ಏಕೆಂದರೆ ಇದು ನೀರಿನಂತೆಯೇ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಉಷ್ಣ ಧಾರಕತೆ ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ \"Q =\" ಉಷ್ಣ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ಅಥವಾ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿಶಿಷ್ಟ ಉಷ್ಣ ಧಾರಕತೆ",
  "ex.mix":"🪣 ಬಿಸಿ ಮತ್ತು ತಣ್ಣೀರು ಬೆರೆಸುವುದು","mix.o":"ಬಿಸಿ ನೀರು","t3.mix":"ಕೇಳಿ: 80 °C ಮತ್ತು 20 °C ಇರುವ ಸಮಾನ ರಾಶಿಯ ನೀರನ್ನು ಬೆರೆಸಲಾಗಿದೆ. ಅಂತಿಮ ತಾಪ ಎಷ್ಟು? (50 °C, ಸರಾಸರಿ.)","t4.mix":"ಬಕೆಟ್ ಸ್ನಾನದ ನೀರನ್ನು ಹೀಗೆಯೇ ಸರಿಪಡಿಸುತ್ತೇವೆ: ಒಲೆ ಅಥವಾ ಗೀಸರ್‌ನ ಬಿಸಿ ನೀರನ್ನು ನಲ್ಲಿಯ ತಣ್ಣೀರಿನೊಂದಿಗೆ ಬೆರೆಸುತ್ತೇವೆ.","t5":"ತಾಪ ವಸ್ತು ಎಷ್ಟು ಬಿಸಿ ಎಂದು ಹೇಳುತ್ತದೆ; ಉಷ್ಣ ಶಕ್ತಿ ಅದರ ಎಲ್ಲಾ ಕಣಗಳ ಒಟ್ಟು ಶಕ್ತಿ. 40 °C ನೀರು ತುಂಬಿದ ತೊಟ್ಟಿಯಲ್ಲಿ 70 °C ಇರುವ ಒಂದು ಕಪ್ ಚಹಾಕ್ಕಿಂತ ಬಹಳ ಹೆಚ್ಚು ಉಷ್ಣ ಶಕ್ತಿ ಇರುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರಲ್ಲಿ ನೀರು ತುಂಬಾ ಹೆಚ್ಚು. ಉಷ್ಣ ಯಾವಾಗಲೂ ಬಿಸಿಯಿಂದ ತಣ್ಣನೆಯ ಕಡೆಗೆ ಹರಿಯುತ್ತದೆ.","m1":"ಬಿಸಿ ಭಾಗ ({m} kg, c = {c} J/(kg·°C)) {T2} °C ನಲ್ಲಿ ಮತ್ತು 10 kg ತಣ್ಣೀರು {T1} °C ನಲ್ಲಿ, ಕೊನೆಗೆ ಒಂದೇ ತಾಪಕ್ಕೆ ಬರುತ್ತವೆ: {Tf} °C.","m2":"ಬಿಸಿ ಭಾಗ ಕಳೆದುಕೊಂಡ ಉಷ್ಣ = ತಣ್ಣೀರು ಪಡೆದ ಉಷ್ಣ = {kJ} kJ (ಉಷ್ಣ ಹೊರಹೋಗದಿದ್ದರೆ). ತಾಪಗಳು ಸಮವಾಗುವವರೆಗೆ ಉಷ್ಣ ಬಿಸಿಯಿಂದ ತಣ್ಣನೆಯ ಕಡೆಗೆ ಹರಿಯುತ್ತದೆ.","m2c":"ಇಲ್ಲಿ ಸೇರಿಸಿದ ಭಾಗವೇ ತಣ್ಣಗಿದೆ: ಅದು {kJ} kJ ಪಡೆಯುತ್ತದೆ, ನೀರು ಅಷ್ಟೇ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ತಾಪಗಳು ಸಮವಾಗುವವರೆಗೆ ಉಷ್ಣ ಯಾವಾಗಲೂ ಬಿಸಿಯಿಂದ ತಣ್ಣನೆಯ ಕಡೆಗೆ ಹರಿಯುತ್ತದೆ.","v.Tf":"ಅಂತಿಮ ತಾಪ","v.Ql":"ಕಳೆದುಕೊಂಡ ಉಷ್ಣ = ಪಡೆದ ಉಷ್ಣ","q1m":"ಫಲಕದಲ್ಲಿ: {T2} °C ಇರುವ {m} kg ಬಿಸಿ ದ್ರವವನ್ನು (c = {c} J/(kg·°C)) {T1} °C ಇರುವ 10 kg ನೀರಿನೊಂದಿಗೆ ಬೆರೆಸಲಾಗಿದೆ. ಅಂತಿಮ ತಾಪ ಎಷ್ಟು?","c.hot":"ಬಿಸಿ","c.cold":"ತಣ್ಣೀರು 10 kg","c.final":"ಅಂತಿಮ","c.lostgain":"ಕಳೆದುಕೊಂಡ ಉಷ್ಣ = ಪಡೆದ ಉಷ್ಣ",
  "fsub":"Q = ಉಷ್ಣ (J) · m = ದ್ರವ್ಯರಾಶಿ (kg) · c = ವಿಶಿಷ್ಟ ಉಷ್ಣ ಧಾರಕತೆ (J/(kg·°C)) · ΔT = ತಾಪದಲ್ಲಿ ಬದಲಾವಣೆ (°C)",
  "idea":"ಒಂದು ವಸ್ತುವನ್ನು ಬಿಸಿ ಮಾಡಲು ಬೇಕಾದ ಉಷ್ಣ ಅದರ ದ್ರವ್ಯರಾಶಿ, ಅದು ಯಾವ ಪದಾರ್ಥ ಮತ್ತು ತಾಪ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ. 1 kg ನೀರನ್ನು 1 °C ಬಿಸಿ ಮಾಡಲು ಸುಮಾರು 4200 J ಬೇಕು; ಇದು ಮರಳು ಅಥವಾ ಎಣ್ಣೆಗಿಂತ ತುಂಬಾ ಹೆಚ್ಚು.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.c":"ವಿಶಿಷ್ಟ ಉಷ್ಣ ಧಾರಕತೆ c","p.T1":"ಆರಂಭಿಕ ತಾಪ T₁","p.T2":"ಅಂತಿಮ ತಾಪ T₂",
  "ex.bath":"🛁 ಸ್ನಾನಕ್ಕೆ ನೀರು ಬಿಸಿ ಮಾಡುವುದು","ex.beach":"🏖️ ಕಡಲತೀರದಲ್ಲಿ ಮರಳು ಮತ್ತು ಸಮುದ್ರ","ex.radiator":"🚗 ಕಾರಿನ ರೇಡಿಯೇಟರ್ ಕೂಲೆಂಟ್","ex.stove":"🍳 ಒಲೆಯ ಮೇಲೆ ಅಡುಗೆ ಎಣ್ಣೆ ಮತ್ತು ನೀರು",
  "bath.o":"ನೀರು","beach.o":"ಮರಳು","radiator.o":"ಕೂಲೆಂಟ್","stove.o":"ಅಡುಗೆ ಎಣ್ಣೆ",
  "v.dT":"ತಾಪದಲ್ಲಿ ಬದಲಾವಣೆ ΔT","v.Q":"ಉಷ್ಣ Q = m·c·ΔT","v.w":"ಅಷ್ಟೇ ದ್ರವ್ಯರಾಶಿಯ ನೀರಿಗೆ ಅದೇ ಉಷ್ಣ: ΔT","v.t":"2 kW ಹೀಟರ್‌ನಿಂದ ಬೇಕಾಗುವ ಸಮಯ",
  "t1h":"Q = m × c × ΔT = {m} × {c} × {dT} = {Q} J, ಅಂದರೆ {kJ} kJ ಉಷ್ಣ ಒಳಗೆ ಹೋಗುತ್ತದೆ.",
  "t1c":"Q = m × c × ΔT = {m} × {c} × ({dT}) = {Q} J: ಋಣಾತ್ಮಕ, ಅಂದರೆ ತಣ್ಣಗಾಗುವಾಗ {kJ} kJ ಉಷ್ಣ ಹೊರಬರುತ್ತದೆ.",
  "t2":"ನೀರಿನ c = 4200 J/(kg·°C), ಆದ್ದರಿಂದ ಅದೇ ಉಷ್ಣ {m} kg ನೀರಿನ ತಾಪವನ್ನು {dTw} °C ಮಾತ್ರ ಬದಲಿಸುತ್ತದೆ.",
  "t3.bath":"ಕೇಳಿ: ಒಂದು ಬಕೆಟ್ ನೀರು ಬಿಸಿಯಾಗಲು ನಿಮಿಷಗಳೇಕೆ ಬೇಕು, ಬಿಸಿ ಚಹಾದಲ್ಲಿ ಉಕ್ಕಿನ ಚಮಚ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಏಕೆ ಬಿಸಿಯಾಗುತ್ತದೆ?",
  "t3.beach":"ಕೇಳಿ: ಮಧ್ಯಾಹ್ನ ಒಂದೇ ಬಿಸಿಲು ಬಿದ್ದರೂ ಮರಳು ಕಾಲು ಸುಡುತ್ತದೆ, ಸಮುದ್ರ ತಂಪಾಗಿರುತ್ತದೆ. ಏಕೆ?",
  "t3.radiator":"ಕೇಳಿ: ಕೂಲೆಂಟ್‌ನಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ನೀರೇ ಏಕೆ ಇರುತ್ತದೆ, ಎಣ್ಣೆ ಏಕಿಲ್ಲ?",
  "t3.stove":"ಕೇಳಿ: ಎಣ್ಣೆ ಮತ್ತು ನೀರಿಗೆ ಬರ್ನರ್‌ಗಳಿಂದ ಒಂದೇ ಉಷ್ಣ ಸಿಗುತ್ತದೆ. ಯಾವುದು ಮೊದಲು ಬಿಸಿಯಾಗುತ್ತದೆ, ಏಕೆ?",
  "t4.bath":"2 kW ಗೀಸರ್‌ಗೆ ಇದಕ್ಕೆ ಸುಮಾರು {min} ನಿಮಿಷ ಬೇಕು, ಉಷ್ಣ ವ್ಯರ್ಥವಾಗದಿದ್ದರೆ. ಮುಚ್ಚಿದ ತೊಟ್ಟಿ ಮತ್ತು ಕೊಳವೆಗಳು ಕಡಿಮೆ ವ್ಯರ್ಥ ಮಾಡುತ್ತವೆ.",
  "t4.beach":"ನೆಲ ಬೇಗ ಬಿಸಿಯಾಗಿ ಬೇಗ ತಣ್ಣಗಾಗುತ್ತದೆ, ಸಮುದ್ರ ನಿಧಾನವಾಗಿ. ಹಗಲಿನಲ್ಲಿ ನೆಲದ ಮೇಲೆ ಬಿಸಿ ಗಾಳಿ ಮೇಲೇರುತ್ತದೆ, ಸಮುದ್ರದಿಂದ ತಂಪಾದ ಕಡಲ್ಗಾಳಿ ಬೀಸುತ್ತದೆ; ರಾತ್ರಿ ಗಾಳಿಯ ದಿಕ್ಕು ಬದಲಾಗುತ್ತದೆ.",
  "t4.radiator":"ಕೂಲೆಂಟ್ ಬಿಸಿ ಎಂಜಿನ್‌ನಿಂದ ಉಷ್ಣವನ್ನು ರೇಡಿಯೇಟರ್‌ಗೆ ಒಯ್ಯುತ್ತದೆ; ಅಲ್ಲಿ ಫ್ಯಾನ್‌ನ ಗಾಳಿ ಅದನ್ನು ಹೊರಗೆ ಒಯ್ಯುತ್ತದೆ. ಬಿಸಿ ರೇಡಿಯೇಟರ್‌ನ ಮುಚ್ಚಳವನ್ನು ಎಂದೂ ತೆರೆಯಬೇಡಿ.",
  "t4.stove":"ಎಣ್ಣೆಯ c ನೀರಿನ c ಯ ಸುಮಾರು ಅರ್ಧ; ಅದು 100 °C ಗಿಂತ ತುಂಬಾ ಮೇಲೆ ಹೋದ ಮೇಲೆಯೇ ಕುದಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕರಿಯಲು ಬಳಸುತ್ತೇವೆ. ಬಿಸಿ ಎಣ್ಣೆಗೆ ಎಂದೂ ನೀರು ಹಾಕಬೇಡಿ.",
  "q1h":"ಫಲಕದಲ್ಲಿ: {m} kg {o} (c = {c} J/(kg·°C)) ಅನ್ನು {T1} °C ಇಂದ {T2} °C ವರೆಗೆ ಬಿಸಿ ಮಾಡಲಾಗಿದೆ. ಅದು ಎಷ್ಟು ಉಷ್ಣ ಹೀರುತ್ತದೆ?",
  "q1c":"ಫಲಕದಲ್ಲಿ: {m} kg {o} (c = {c} J/(kg·°C)) {T1} °C ಇಂದ {T2} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಉಷ್ಣ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ?",
  "q2":"{m} kg ನೀರಿಗೆ (c = 4200 J/(kg·°C)) {Q} kJ ಉಷ್ಣ ನೀಡಲಾಗಿದೆ. ಅದರ ತಾಪ ಎಷ್ಟು ಏರುತ್ತದೆ?",
  "q3":"{m} kg ಲೋಹದ ತುಂಡನ್ನು {d} °C ಬಿಸಿ ಮಾಡಲು {Q} J ಬೇಕಾಯಿತು. ಆ ಲೋಹದ ವಿಶಿಷ್ಟ ಉಷ್ಣ ಧಾರಕತೆ ಎಷ್ಟು?",
  "q4":"{P} W ಕೆಟಲ್ {m} kg ನೀರನ್ನು {T} °C ಇಂದ 100 °C ವರೆಗೆ ಬಿಸಿ ಮಾಡುತ್ತದೆ. ಉಷ್ಣ ವ್ಯರ್ಥವಾಗದಿದ್ದರೆ ಎಷ್ಟು ಸಮಯ ಬೇಕು? (c = 4200 J/(kg·°C))",
  "s4":"ಸಮಯ = ಉಷ್ಣ ÷ ಸಾಮರ್ಥ್ಯ",
  "u.min":"ನಿಮಿಷ",
  "mat.water":"ನೀರು","mat.sand":"ಮರಳು","mat.oil":"ಎಣ್ಣೆ","mat.iron":"ಕಬ್ಬಿಣ","mat.copper":"ತಾಮ್ರ","mat.alu":"ಅಲ್ಯೂಮಿನಿಯಂ","mat.coolant":"ಕೂಲೆಂಟ್",
  "und.mat":"{w} → c = {c} J/(kg·°C)","und.L":"{L} L → m ≈ {m} kg",
  "c.Q":"ಉಷ್ಣ Q","c.heater":"2 kW ಹೀಟರ್","c.sand":"ಮರಳು","c.sea":"ಸಮುದ್ರ","c.coolant":"ಕೂಲೆಂಟ್","c.oil":"ಎಣ್ಣೆ","c.water":"ನೀರು","c.boil":"100 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ"
 }
},
kw:{
  en:{law:["specific heat","heat capacity","j/kg","mcδt","heat needed","heat energy","how much heat"],
    ex:{mix:["mix hot","mixing hot","mixed with cold","with cold water","final temperature","heat lost","heat gained"],bath:["bath","bucket","geyser","water heater","immersion"],beach:["beach","sand","seaside","sea breeze","sand and sea","hot sand"],radiator:["radiator","coolant","antifreeze"],stove:["cooking oil","frying","stove","pan of oil","deep fry"]},
    param:{m:["mass"],c:["capacity"]},hb:["geyser","radiator","coolant","frying","cooking oil","heat needed","how much heat","hot sand"],temp:["degree","deg c"],litre:["litre","liter"],
    mwater:["water"],msand:["sand"],moil:["oil"],miron:["iron"],mcopper:["copper"],malu:["aluminium","aluminum"],mcoolant:["coolant","antifreeze"]},
  es:{law:["calor específico","capacidad calorífica","cuánto calor","energía térmica"],
    ex:{mix:["con agua fría","agua caliente con","temperatura final","calor perdido","calor ganado"],bath:["baño","cubeta","calentador de agua","boiler"],beach:["playa","brisa marina","arena caliente"],radiator:["radiador","refrigerante","anticongelante"],stove:["aceite de cocina","freír","estufa","aceite"]},
    param:{m:["masa"],c:["calor específico"]},hb:["calentador de agua","radiador","refrigerante","freír","aceite de cocina","cuánto calor","calor específico"],temp:["grados"],litre:["litro"],
    mwater:["agua"],msand:["arena"],moil:["aceite"],miron:["hierro"],mcopper:["cobre"],malu:["aluminio"],mcoolant:["refrigerante","anticongelante"]},
  hi:{law:["विशिष्ट ऊष्मा","ऊष्मा धारिता","कितनी ऊष्मा","ऊष्मा ऊर्जा"],
    ex:{mix:["ठंडे पानी में मिला","अंतिम ताप","मिलाया","गरम और ठंडा"],bath:["नहाने","बाल्टी","गीज़र","गीजर","इमर्शन रॉड"],beach:["रेत","समुद्र तट","समुद्री समीर","तट पर रेत"],radiator:["रेडिएटर","कूलेंट"],stove:["खाना पकाने का तेल","तलने","तलना","चूल्हे पर"]},
    param:{m:["द्रव्यमान"],c:["विशिष्ट ऊष्मा"]},hb:["गीज़र","गीजर","रेडिएटर","कूलेंट","तलने","कितनी ऊष्मा","विशिष्ट ऊष्मा"],temp:["डिग्री","सेल्सियस"],litre:["लीटर","लिटर"],
    mwater:["पानी","जल"],msand:["रेत"],moil:["तेल"],miron:["लोहा","लोहे"],mcopper:["ताँबा","तांबा","ताँबे"],malu:["ऐलुमिनियम","एल्युमिनियम"],mcoolant:["कूलेंट"]},
  te:{law:["విశిష్టోష్ణ","ఉష్ణ సామర్థ్య","ఎంత ఉష్ణం","ఉష్ణ శక్తి"],
    ex:{mix:["చల్లని నీటితో కలిప","తుది ఉష్ణోగ్రత","కలిపితే"],bath:["స్నాన","బకెట","గీజర","వాటర్ హీటర"],beach:["సముద్ర తీర","సముద్రపు గాలి","తీరంలో ఇసుక"],radiator:["రేడియేటర","కూలెంట"],stove:["వంట నూనె","వేయించ","స్టవ","పొయ్యి మీద"]},
    param:{m:["ద్రవ్యరాశి"],c:["విశిష్టోష్ణం"]},hb:["గీజర","రేడియేటర","కూలెంట","వేయించ","వంట నూనె","ఎంత ఉష్ణం","విశిష్టోష్ణ"],temp:["డిగ్రీ","సెల్సియస"],litre:["లీటర"],
    mwater:["నీరు","నీటి","నీళ్ళ"],msand:["ఇసుక"],moil:["నూనె"],miron:["ఇనుము","ఇనుప"],mcopper:["రాగి"],malu:["అల్యూమినియం"],mcoolant:["కూలెంట"]},
  ta:{law:["தன் வெப்ப ஏற்பு","வெப்ப ஏற்புத்திறன்","எவ்வளவு வெப்பம்","வெப்ப ஆற்றல்"],
    ex:{mix:["குளிர்ந்த நீருடன் கல","இறுதி வெப்பநிலை","கலந்தால்"],bath:["குளிக்க","குளியல்","வாளி","கீசர","வாட்டர் ஹீட்டர"],beach:["கடற்கரை","கடற்காற்று"],radiator:["ரேடியேட்டர","குளிர்விப்பான","கூலன்ட"],stove:["சமையல் எண்ணெய","பொரிக்க","அடுப்பில"]},
    param:{m:["நிறை"],c:["ஏற்புத்திறன்"]},hb:["கீசர","ரேடியேட்டர","குளிர்விப்பான","பொரிக்க","சமையல் எண்ணெய","எவ்வளவு வெப்பம்","வெப்ப ஏற்புத்திறன்"],temp:["டிகிரி","செல்சியஸ்"],litre:["லிட்டர"],
    mwater:["நீர","தண்ணீர"],msand:["மணல"],moil:["எண்ணெய"],miron:["இரும்பு"],mcopper:["செம்பு"],malu:["அலுமினியம"],mcoolant:["குளிர்விப்பான","கூலன்ட"]},
  kn:{law:["ವಿಶಿಷ್ಟ ಉಷ್ಣ","ವಿಶಿಷ್ಟೋಷ್ಣ","ಉಷ್ಣ ಧಾರಕತೆ","ಎಷ್ಟು ಉಷ್ಣ"],
    ex:{mix:["ತಣ್ಣೀರಿನೊಂದಿಗೆ ಬೆರೆಸ","ಅಂತಿಮ ತಾಪ","ಬೆರೆಸಿದರೆ"],bath:["ಸ್ನಾನ","ಬಕೆಟ","ಗೀಸರ","ವಾಟರ್ ಹೀಟರ"],beach:["ಕಡಲತೀರ","ಕಡಲ ತೀರ","ಕಡಲ್ಗಾಳಿ"],radiator:["ರೇಡಿಯೇಟರ","ಕೂಲೆಂಟ"],stove:["ಅಡುಗೆ ಎಣ್ಣೆ","ಕರಿಯ","ಒಲೆಯ ಮೇಲೆ"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],c:["ಉಷ್ಣ ಧಾರಕತೆ"]},hb:["ಗೀಸರ","ರೇಡಿಯೇಟರ","ಕೂಲೆಂಟ","ಕರಿಯ","ಅಡುಗೆ ಎಣ್ಣೆ","ಎಷ್ಟು ಉಷ್ಣ","ವಿಶಿಷ್ಟ ಉಷ್ಣ"],temp:["ಡಿಗ್ರಿ","ಸೆಲ್ಸಿಯಸ್"],litre:["ಲೀಟರ"],
    mwater:["ನೀರು","ನೀರಿನ"],msand:["ಮರಳು","ಮರಳಿನ"],moil:["ಎಣ್ಣೆ"],miron:["ಕಬ್ಬಿಣ"],mcopper:["ತಾಮ್ರ"],malu:["ಅಲ್ಯೂಮಿನಿಯ"],mcoolant:["ಕೂಲೆಂಟ"]}
}
});
})(window.TB);
