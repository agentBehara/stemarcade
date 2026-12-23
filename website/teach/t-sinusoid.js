// Sinusoidal Models (amplitude, period, frequency, midline) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='sinusoid', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const FN=['sin','cos','−cos'], TAU=2*Math.PI;
const fOf=p=>Math.max(0,FN.indexOf(p.fn));   // any unknown value → sin
const G=[Math.sin,Math.cos,x=>-Math.cos(x)];
const PK=[0.25,0,0.5];   // where the first maximum is, as a fraction of the period
// the model as text: y = A sin(2πt ÷ T) + D, y = A cos(…) + D, y = D − A cos(…)
const EQ=(i,A,T,D)=>i===2?`y = ${fmt(D)} − ${fmt(A)} cos(2πt ÷ ${fmt(T)})`:`y = ${fmt(A)} ${FN[i]}(2πt ÷ ${fmt(T)}) ${D<0?'−':'+'} ${fmt(Math.abs(D))}`;
TB.topic({
id:ID, subj:'math', ord:99.5, short:"y = A sin(2πt ÷ T) + D",
hint:[],
// "sinusoid / midline / sine curve model / amplitude and period" beat trig identities and trig equations (Ferris wheel), waves and tides
route:[{re:'sinusoid|midline|sine (curve|graph|model)|periodic (model|function|phenomen)|amplitude[^.]{0,40}(period|midline)|y\\s*=\\s*\\d*\\.?\\d*\\s*(sin|cos)\\s*\\(',kw:'sw',s:30}],
formula:'y = A·sin(2πt ÷ T) + D  ·  f = 1 ÷ T  ·  max = D + A, min = D − A',
params:{ A:{l:'p.A',u:'',min:0.1,max:100,step:0.01}, T:{l:'p.T',u:'',min:0.1,max:1000,step:0.1}, D:{l:'p.D',u:'',min:-100,max:1000,step:0.01}, fn:{l:'p.fn',choice:FN} },
examples:[
  {id:'ferris',set:{A:10,T:60,D:12,fn:'−cos'},col:'#e53935'},
  {id:'tide',set:{A:1.5,T:12.4,D:3,fn:'sin'},col:'#1e88e5'},
  {id:'daylight',set:{A:2,T:365,D:12,fn:'sin'},col:'#fbc02d'},
  {id:'pedal',set:{A:0.17,T:1,D:0.3,fn:'−cos'},col:'#43a047'}
],
calc(p){ const i=fOf(p), A=Math.max(0.01,+p.A||0.01), T=Math.max(0.1,+p.T||1), D=isFinite(+p.D)?+p.D:0;
  return {i,A,T,D,f:1/T,mx:D+A,mn:D-A,pk:PK[i]*T,y4:D+A*G[i](TAU/4),eq:EQ(i,A,T,D)}; },
vals(p,r,ex){ const u=exT(this,ex,'u'), tu=exT(this,ex,'tu'), U=s=>s?' '+s:'';
  return [[tx('v.eq'),r.eq],[tx('p.A'),fmt(r.A)+U(u)],[tx('p.T'),fmt(r.T)+U(tu)],[tx('v.f'),fmt(r.f,4)+' / '+tu],[tx('p.D'),'y = '+fmt(r.D)+U(u)],[tx('v.range'),fmt(r.mn)+' … '+fmt(r.mx)+U(u)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=ex.id, A=fmt(r.A), T=fmt(r.T), D=fmt(r.D), q=v=>Math.abs(parseFloat(fmt(v).replace(/,/g,''))-v)<1e-9?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and unit symbols are filled in with {placeholders}.
  const W={ferris:['m','s'],tide:['m','h'],daylight:['h','d'],pedal:['m','s']}[id]||['',''], u=' '+W[0], tu=' '+W[1];
  out.push(S('ex_'+(W[0]?id:'ferris'),{D,T}));
  out.push(S('idea'));
  out.push(S('amp',{A,D,qx:q(r.mx),mx:fmt(r.mx),qn:q(r.mn),mn:fmt(r.mn),u})+(r.mn<0&&id!=='tide'?' '+S('below0'):id==='daylight'&&r.mx>24?' '+S('day24'):''));
  out.push(S('half',{T,q:q(r.T/2),h:fmt(r.T/2),tu})+' '+S('start'+r.i,{pk:fmt(r.pk),tu}));
  out.push(S('try'));
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ const u=exT(this,ex,'u'), tu=exT(this,ex,'tu'), o={A:fmt(r.A),T:fmt(r.T),D:fmt(r.D),mx:fmt(r.mx),mn:fmt(r.mn),f:fmt(r.f,4),u,tu,pk:fmt(r.pk),h:fmt(r.T/2)};
  return [tx('t1',o),tx('t2',o),tx('t5',o),tx('t3.'+ex.id,o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%10)/10, u=exT(this,ex,'u'), tu=exT(this,ex,'tu'), g=G[r.i];
  // ---- the graph: two periods
  const gx=78, gw=520, top=120, bot=470, span=2*r.T, z0=r.mn>=0&&r.mn<=r.A, lo=z0?0:r.mn-0.25*r.A, hi=r.mx+0.45*r.A;   // show y = 0 only when it is close
  const X=s=>gx+gw*s/span, Y=v=>bot-(v-lo)/((hi-lo)||1)*(bot-top), yf=s=>r.D+r.A*g(TAU*s/r.T);
  c.fillStyle=THEME.panel; rr(c,20,96,600,430,14); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let k=1;k<=8;k++){ c.beginPath(); c.moveTo(X(span*k/8),top); c.lineTo(X(span*k/8),bot); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(gx,top-8); c.lineTo(gx,bot); c.moveTo(gx,Y(lo)); c.lineTo(gx+gw+6,Y(lo)); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='top';
  for(let k=0;k<=4;k++) c.fillText(fmt(span*k/4),X(span*k/4),bot+6);
  c.textAlign='right'; c.textBaseline='middle'; [r.mn,r.D,r.mx].forEach(v=>c.fillText(fmt(v),gx-6,Y(v)));
  c.textAlign='center'; c.font='800 13px '+CF; c.fillStyle=THEME.ink; c.fillText('t ('+tu+') →',gx+gw/2,bot+30,gw);
  // midline, then the curve drawn up to the moving time
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([8,6]); c.beginPath(); c.moveTo(gx,Y(r.D)); c.lineTo(gx+gw,Y(r.D)); c.stroke(); c.setLineDash([]);
  const tc=fin?r.pk:span*ph, shown=fin?span:Math.max(tc,span*0.02);
  c.strokeStyle=ex.col; c.lineWidth=4; c.beginPath(); for(let k=0;k<=160;k++){ const s=shown*k/160, xx=X(s), yy=Y(yf(s)); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
  const yc=yf(tc); c.fillStyle=THEME.force; c.beginPath(); c.arc(X(tc),Y(yc),8,0,7); c.fill();
  label(c,`t = ${fmt(tc,2)}, y = ${fmt(yc,2)}`,clamp(X(tc),130,540),Math.max(top+4,Y(yc)-26),THEME.force,13);
  // amplitude arrow at the first peak, period bracket between two peaks
  const xp=X(r.pk), xq=X(r.pk+r.T);
  arrow(c,xp,Y(r.D),xp,Y(r.mx)+2,THEME.vel,null,3); label(c,'A = '+fmt(r.A),xp+46,(Y(r.D)+Y(r.mx))/2,THEME.vel,14);
  c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(xp,Y(r.mx)-14); c.lineTo(xp,Y(r.mx)-24); c.lineTo(xq,Y(r.mx)-24); c.lineTo(xq,Y(r.mx)-14); c.stroke();
  label(c,'T = '+fmt(r.T)+' '+tu,(xp+xq)/2,Y(r.mx)-34,THEME.good,14);
  label(c,tx('c.mid',{D:fmt(r.D)}),gx+gw-80,Y(r.D)+18,THEME.gold,13);
  readout(c,[exName(this,ex),r.eq,`f = 1 ÷ ${fmt(r.T)} = ${fmt(r.f,4)} / ${tu}`],20,12);
  // ---- the real thing (right), in step with the graph
  const th=TAU*tc/r.T, px=640, py=96, pw=300, phh=430; c.fillStyle=THEME.panel; rr(c,px,py,pw,phh,14); c.fill();
  const val=yc, frac=clamp((val-r.mn)/((r.mx-r.mn)||1),0,1);
  if(ex.id==='ferris'){ const cx=px+150, cy=py+190, R=110; c.strokeStyle='#90a4ae'; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
      for(let k=0;k<8;k++){ const a=th+k*Math.PI/4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.sin(a),cy+R*Math.cos(a)); c.stroke(); }
      c.strokeStyle='#607d8b'; c.lineWidth=6; c.beginPath(); c.moveTo(cx-60,cy+R+50); c.lineTo(cx,cy); c.lineTo(cx+60,cy+R+50); c.stroke();
      c.fillStyle='#795548'; c.fillRect(px+10,cy+R+50,pw-20,8);
      const sxp=cx+R*(r.i===0?Math.cos(th):Math.sin(th)), syp=cy-(val-r.D)/r.A*R; c.fillStyle=ex.col; rr(c,sxp-14,syp-10,28,20,5); c.fill();
      label(c,fmt(val,1)+' '+u,px+150,py+40,THEME.gold,17); }
  else if(ex.id==='tide'){ const x0=px+30, yb=py+380, hh=300, lev=yb-hh*(0.15+0.7*frac);
      c.fillStyle='#8d6e63'; c.fillRect(x0,yb-hh-10,40,hh+10); c.fillStyle='rgba(30,136,229,0.55)'; c.fillRect(x0+40,lev,pw-90,yb-lev);
      c.strokeStyle='#bbdefb'; c.lineWidth=2; c.beginPath(); for(let k=0;k<=24;k++){ const xx=x0+40+k*(pw-90)/24, yy=lev+3*Math.sin(k*0.9+(fin?0:t*3)); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
      c.font='30px '+CF; c.textAlign='center'; c.textBaseline='bottom'; c.fillText('⛵',x0+170,lev+4);
      c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; [0,0.5,1].forEach(q=>c.fillText(fmt(r.mn+q*(r.mx-r.mn),1),x0-4,yb-hh*(0.15+0.7*q)));
      label(c,fmt(val,2)+' '+u,px+150,py+40,THEME.gold,17); }
  else if(ex.id==='daylight'){ const bx=px+30, by=py+150, bw=240, hrs=clamp(val,0,24), mid=12;
      c.fillStyle='#263238'; rr(c,bx,by,bw,40,8); c.fill(); c.fillStyle='#fdd835'; rr(c,bx+bw*(mid-hrs/2)/24,by,bw*hrs/24,40,8); c.fill();
      c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; [0,6,12,18,24].forEach(h=>c.fillText(h+'',bx+bw*h/24,by+46));
      const sa=Math.PI*(1-clamp(hrs/24,0,1)); c.strokeStyle='#ffb300'; c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.arc(px+150,by+260,100,Math.PI+sa/2,-sa/2); c.stroke(); c.setLineDash([]);
      c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('☀️',px+150,by+260-100*Math.sin(Math.PI/2)); c.fillStyle='#558b2f'; c.fillRect(px+20,by+262,pw-40,6);
      label(c,fmt(val,2)+' '+u,px+150,py+40,THEME.gold,17); label(c,tx('c.day',{d:fmt(tc%r.T,0)}),px+150,py+80,THEME.muted,14); }
  else { const cx=px+150, cy=py+230, R=80, a=th; c.strokeStyle='#546e7a'; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
      c.strokeStyle='#90a4ae'; c.lineWidth=6; c.beginPath(); c.moveTo(cx-120,cy-60); c.lineTo(cx,cy); c.lineTo(cx+110,cy-50); c.stroke();
      const pxp=cx+R*(r.i===0?Math.cos(a):Math.sin(a)), pyp=cy-(val-r.D)/r.A*R; c.strokeStyle=ex.col; c.lineWidth=7; c.beginPath(); c.moveTo(cx,cy); c.lineTo(pxp,pyp); c.stroke(); c.fillStyle='#212121'; c.fillRect(pxp-16,pyp-5,32,10);
      c.fillStyle='#795548'; c.fillRect(px+10,cy+R+60,pw-20,8); label(c,fmt(val,2)+' '+u,px+150,py+40,THEME.gold,17); }
},
problems(p,r,ex){ const u=exT(this,ex,'u'), tu=exT(this,ex,'tu'), t4=r.T/4;
  const cur={from:true,q:tx('q1',{e:r.eq,t:fmt(t4)}),steps:[`${tx('c.max')} = D + A = ${fmt(r.D)} + ${fmt(r.A)} = ${fmt(r.mx)},  ${tx('c.min')} = D − A = ${fmt(r.mn)}`,`f = 1 ÷ T = 1 ÷ ${fmt(r.T)} = ${fmt(r.f,4)}`,
    `t = T/4: y = ${fmt(r.D)} ${r.i===2?'−':'+'} ${fmt(r.A)} × ${r.i===0?'sin 90°':'cos 90°'} = ${fmt(r.y4)}`],ans:`${fmt(r.mx)} ${u}; ${fmt(r.mn)} ${u}; f = ${fmt(r.f,4)}; y = ${fmt(r.y4)} ${u}`};
  const M2=pick([8,10,14,20,35]), m2=M2-pick([2,4,6,10]), P2=pick([4,6,12,24]), A2=(M2-m2)/2, D2=(M2+m2)/2;
  const q2={q:tx('q2',{M:M2,m:m2,P:P2}),steps:[`A = (${M2} − ${m2}) ÷ 2 = ${fmt(A2)}`,`D = (${M2} + ${m2}) ÷ 2 = ${fmt(D2)}`],ans:`y = ${fmt(A2)} sin(2πt ÷ ${P2}) + ${fmt(D2)}`};
  const R3=pick([8,10,15,20]), H3=R3+pick([1,2,3]), P3=pick([30,40,60,120]), [fr3,cs3,an3]=pick([[1/4,0,90],[1/3,-0.5,120],[1/6,0.5,60],[1/2,-1,180]]), t3=P3*fr3, h3=H3-R3*cs3;
  const q3={q:tx('q3',{R:R3,H:H3,P:P3,t:fmt(t3)}),steps:[`h = ${H3} − ${R3} cos(2π × ${fmt(t3)} ÷ ${P3}) = ${H3} − ${R3} cos ${an3}°`,`h = ${H3} − ${R3} × ${fmt(cs3)} = ${fmt(h3)} m`],ans:`${fmt(h3)} m`};
  const [bS,P4]=pick([['πt/6',12],['πt/12',24],['πt/3',6],['πt/2',4]]), a4=pick([2,3,4,5]), d4=pick([1,5,8,10]);
  const q4={q:tx('q4',{e:`y = ${a4} sin(${bS}) + ${d4}`}),steps:[tx('s4a',{a:a4,d:d4}),`T = 2π ÷ (π/${P4/2}) = ${P4}`],ans:tx('a4',{a:a4,T:P4,d:d4})};
  const L5=pick([13.5,14,14.5,15]), S5=pick([9,9.5,10,10.5]);
  const q5={q:tx('q5',{L:fmt(L5),S:fmt(S5)}),steps:[`A = (${fmt(L5)} − ${fmt(S5)}) ÷ 2 = ${fmt((L5-S5)/2)} h`,`D = (${fmt(L5)} + ${fmt(S5)}) ÷ 2 = ${fmt((L5+S5)/2)} h`],ans:`y = ${fmt((L5-S5)/2)} sin(2πt ÷ 365) + ${fmt((L5+S5)/2)}`};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), got={};
  // y = 3 sin(2πt ÷ 12) + 5 written out
  const m=low.replace(/[−–]/g,'-').match(/y\s*=\s*(\d*\.?\d+)?\s*(sin|cos)\s*\(\s*2\s*π\s*t\s*(?:÷|\/)\s*(\d*\.?\d+)\s*\)\s*([+-])\s*(\d*\.?\d+)/);
  if(m){ setP('A',m[1]?+m[1]:1); setP('fn',m[2]); setP('T',+m[3]); setP('D',(m[4]==='-'?-1:1)*+m[5]); nums.forEach(n=>{ n.kind='used'; }); return; }
  let s=low.replace(/[,;:]/g,'|'); const clause=at=>{ const a=s.lastIndexOf('|',at)+1, e=s.indexOf('|',at); return low.slice(a,e<0?low.length:e); };
  let mx=null, mn=null;
  nums.forEach(n=>{ if(n.kind==='used') return; const cl=clause(n.at), v=n.v;
    if(x.has(cl,K.mx)&&mx==null){ mx=v; n.kind='used'; }
    else if(x.has(cl,K.mn)&&mn==null){ mn=v; n.kind='used'; }
    else if(x.has(cl,K.per)&&!got.T){ setP('T',v); got.T=1; n.kind='used'; }
    else if(x.has(cl,K.amp)&&!got.A){ setP('A',v); got.A=1; n.kind='used'; }
    else if(x.has(cl,K.mid)&&!got.D){ setP('D',v); got.D=1; n.kind='used'; } });
  if(mx!=null&&mn!=null&&mx>mn){ setP('A',(mx-mn)/2,'A = ('+fmt(mx)+' − '+fmt(mn)+') ÷ 2 = '+fmt((mx-mn)/2)); setP('D',(mx+mn)/2,'D = ('+fmt(mx)+' + '+fmt(mn)+') ÷ 2 = '+fmt((mx+mn)/2)); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","sinusoidal model of a Ferris wheel: radius 10 m, axle 12 m high, one turn every 60 s","ferris",{"A":10,"D":12,"T":60}],
  ["en","sinusoidal model of the tide: high tide 4.5 m, low tide 1.5 m, period 12.4 hours","tide",{"A":1.5,"D":3,"T":12.4}],
  ["en","daylight hours as a sine curve: longest day 14 h, shortest day 10 h, period 365 days","daylight",{"A":2,"D":12,"T":365}],
  ["en","bicycle pedal height, sinusoidal model: crank radius 0.17 m, axle 0.3 m above the ground, one turn every 1 s","pedal",{"A":0.17,"D":0.3,"T":1}],
  ["en","graph y = 3 sin(2πt ÷ 12) + 5: amplitude, period and midline","pedal",{"A":3,"T":12,"D":5,"fn":"sin"}],
  ["es","modelo sinusoidal de la marea: marea alta 5 m, marea baja 1 m, periodo 12.4 horas","tide",{"A":2,"D":3,"T":12.4}],
  ["es","sinusoide de las horas de luz: día más largo 14 h, día más corto 10 h, periodo 365 días","daylight",{"A":2,"D":12,"T":365}],
  ["hi","ज्यावक्रीय मॉडल, विशाल झूला: त्रिज्या 10 m, धुरी 12 m ऊँची, हर 60 s में एक चक्कर","ferris",{"A":10,"D":12,"T":60}],
  ["hi","ज्यावक्रीय मॉडल, ज्वार: उच्च ज्वार 4.5 m, निम्न ज्वार 1.5 m, आवर्तकाल 12.4 घंटे","tide",{"A":1.5,"D":3,"T":12.4}],
  ["te","సైన్ వక్ర నమూనా, పెద్ద రాట్నం: వ్యాసార్ధం 10 m, ఇరుసు 12 m ఎత్తు, ప్రతి 60 s కు ఒక చుట్టు","ferris",{"A":10,"D":12,"T":60}],
  ["te","సైన్ వక్ర నమూనా, సైకిల్ పెడల్: క్రాంక్ వ్యాసార్ధం 0.17 m, ఇరుసు 0.3 m ఎత్తు, ప్రతి 1 s కు ఒక చుట్టు","pedal",{"A":0.17,"D":0.3,"T":1}],
  ["ta","சைன் வளைவு மாதிரி, பகல் நேரம்: நீண்ட பகல் 14 மணி, குறுகிய பகல் 10 மணி, காலம் 365 நாள்","daylight",{"A":2,"D":12,"T":365}],
  ["ta","சைன் வளைவு மாதிரி, ராட்டினம்: ஆரம் 10 m, அச்சு 12 m உயரம், ஒவ்வொரு 60 s க்கும் ஒரு சுற்று","ferris",{"A":10,"D":12,"T":60}],
  ["kn","ಸೈನ್ ವಕ್ರ ಮಾದರಿ, ಉಬ್ಬರ: ಗರಿಷ್ಠ ಉಬ್ಬರ 4.5 m, ಕನಿಷ್ಠ 1.5 m, ಆವರ್ತಕಾಲ 12.4 ಗಂಟೆ","tide",{"A":1.5,"D":3,"T":12.4}],
  ["kn","ಸೈನ್ ವಕ್ರ ಮಾದರಿ, ಸೈಕಲ್ ಪೆಡಲ್: ಕ್ರ್ಯಾಂಕ್ ತ್ರಿಜ್ಯ 0.17 m, ಅಚ್ಚು 0.3 m ಎತ್ತರ, ಪ್ರತಿ 1 s ಗೆ ಒಂದು ಸುತ್ತು","pedal",{"A":0.17,"D":0.3,"T":1}]
],
// every string, by language; keys are written without the "sinusoid." prefix
i18n:{
 en:{
   "sw.ex_ferris":"A Ferris wheel seat goes up and down as the wheel turns. Its middle height is {D} m (metres), and one turn takes {T} s (seconds).","sw.ex_tide":"The water in a harbour rises and falls. Its middle level is {D} m (metres), and one full rise and fall takes {T} h (hours).","sw.ex_daylight":"The hours of daylight change through the year. The middle amount is {D} h (hours) a day, and the pattern repeats every {T} d (days).","sw.ex_pedal":"A bicycle pedal goes round and round. Its middle height is {D} m (metres), and one turn takes {T} s (seconds).","sw.idea":"A <b>sine curve</b> is a smooth repeating wave. Three numbers set it: the <b>midline</b> (middle level), the <b>amplitude</b> (how far it swings above and below) and the <b>period</b> (time for one cycle).","sw.amp":"Amplitude {A}: highest {D} + {A} {qx} <b>{mx}{u}</b>, lowest {D} − {A} {qn} <b>{mn}{u}</b>.","sw.below0":"(Below 0, which this real thing cannot do.)","sw.day24":"(A day only has 24 hours, so this is not real.)","sw.half":"Top to bottom takes half a period: {T} ÷ 2 {q} {h}{tu}.","sw.start0":"It starts at the midline going up, so its first top is at t = {pk}{tu}.","sw.start1":"It starts at the top, at t = {pk}{tu}.","sw.start2":"It starts at the bottom, so its first top is at t = {pk}{tu}.","sw.try":"Try it: double the period. The waves stretch out sideways, but the top and bottom stay the same.",
  "c.max":"max","c.min":"min",
  "name":"Sinusoidal Models: Amplitude, Period & Midline",
  "fsub":"amplitude A = (max − min) ÷ 2, midline D = (max + min) ÷ 2, period T = time for one full cycle, frequency f = 1 ÷ T",
  "idea":"Anything that repeats smoothly (a Ferris wheel, the tide, the length of the day) can be modelled by a sine curve: choose its midline, amplitude and period.",
  "p.A":"amplitude A","p.T":"period T","p.D":"midline D","p.fn":"curve",
  "ex.ferris":"🎡 Ferris wheel seat height","ex.tide":"🌊 Tide in a harbour","ex.daylight":"☀️ Hours of daylight in a year","ex.pedal":"🚲 Bicycle pedal height",
  "ferris.u":"m","ferris.tu":"s","tide.u":"m","tide.tu":"h","daylight.u":"h","daylight.tu":"d","pedal.u":"m","pedal.tu":"s",
  "v.eq":"model","v.f":"frequency f","v.range":"min … max",
  "t1":"Amplitude A = {A} {u}: the curve goes {A} above and below the midline y = {D} (max {mx}, min {mn}).",
  "t2":"Period T = {T} {tu}: the pattern repeats every {T} {tu}; frequency f = 1 ÷ T = {f} cycles per {tu}. Half a period ({h} {tu}) takes it from a peak to a trough.",
  "t5":"From a graph or a table: A = (max − min) ÷ 2 = ({mx} − {mn}) ÷ 2, D = (max + min) ÷ 2, T = the time between two peaks. The first peak here is at t = {pk} {tu}.",
  "t3.ferris":"Ask: the seat starts at the bottom, so why is the model D − A cos, not A sin + D?",
  "t3.tide":"Ask: high tide is now. When is the next low tide? (half a period later)",
  "t3.daylight":"Ask: where you live, is the amplitude bigger or smaller than in a city nearer the equator?",
  "t3.pedal":"Ask: if you pedal twice as fast, what happens to the period and to the frequency?",
  "t4.ferris":"Real world: engineers use this model to time the loading of each cabin.",
  "t4.tide":"Real world: harbour tide tables are built from sums of sine curves.",
  "t4.daylight":"Real world: near the equator the amplitude is small; far north or south it is large.",
  "t4.pedal":"Real world: a cyclist's cadence (turns per minute) is the frequency of this curve.",
  "c.mid":"midline y = {D}","c.day":"day {d}",
  "q1":"On the board: {e}. Find the maximum, the minimum, the frequency, and y at t = {t}.",
  "q2":"A quantity goes between a maximum of {M} and a minimum of {m} and repeats every {P} hours. Write a sine model that starts on the midline going up.",
  "q3":"A Ferris wheel of radius {R} m has its axle {H} m above the ground and turns once every {P} s. You board at the bottom. How high are you after {t} s?",
  "q4":"For {e}, find the amplitude, the period and the midline.",
  "s4a":"Compare with y = A sin(Bt) + D: A = {a}, D = {d}; the period is T = 2π ÷ B","a4":"A = {a}, T = {T}, midline y = {d}",
  "q5":"In a city the longest day has {L} hours of daylight and the shortest has {S}. Write a sine model for daylight over a year of 365 days."
 },
 es:{
   "sw.ex_ferris":"El asiento de una noria sube y baja al girar la rueda. Su altura media es {D} m (metros), y una vuelta tarda {T} s (segundos).","sw.ex_tide":"El agua de un puerto sube y baja. Su nivel medio es {D} m (metros), y una subida y bajada completas tardan {T} h (horas).","sw.ex_daylight":"Las horas de luz cambian a lo largo del año. La cantidad media es {D} h (horas) al día, y el patrón se repite cada {T} d (días).","sw.ex_pedal":"El pedal de una bici da vueltas y vueltas. Su altura media es {D} m (metros), y una vuelta tarda {T} s (segundos).","sw.idea":"Una <b>curva seno</b> es una onda suave que se repite. Tres números la fijan: la <b>línea media</b> (nivel medio), la <b>amplitud</b> (cuánto sube y baja respecto a ella) y el <b>periodo</b> (tiempo de un ciclo).","sw.amp":"Amplitud {A}: máximo {D} + {A} {qx} <b>{mx}{u}</b>, mínimo {D} − {A} {qn} <b>{mn}{u}</b>.","sw.below0":"(Por debajo de 0, algo que esto en la realidad no puede hacer.)","sw.day24":"(Un día solo tiene 24 horas, así que esto no es real.)","sw.half":"De arriba abajo tarda medio periodo: {T} ÷ 2 {q} {h}{tu}.","sw.start0":"Empieza en la línea media subiendo, así que su primer máximo está en t = {pk}{tu}.","sw.start1":"Empieza arriba, en t = {pk}{tu}.","sw.start2":"Empieza abajo, así que su primer máximo está en t = {pk}{tu}.","sw.try":"Pruébalo: duplica el periodo. Las ondas se estiran hacia los lados, pero el máximo y el mínimo siguen igual.",
  "c.max":"máx","c.min":"mín",
  "name":"Modelos sinusoidales: amplitud, periodo y línea media",
  "fsub":"amplitud A = (máx − mín) ÷ 2, línea media D = (máx + mín) ÷ 2, periodo T = tiempo de un ciclo completo, frecuencia f = 1 ÷ T",
  "idea":"Todo lo que se repite con suavidad (una noria, la marea, la duración del día) se puede modelar con una curva seno: elige su línea media, su amplitud y su periodo.",
  "p.A":"amplitud A","p.T":"periodo T","p.D":"línea media D","p.fn":"curva",
  "ex.ferris":"🎡 Altura del asiento de una noria","ex.tide":"🌊 Marea en un puerto","ex.daylight":"☀️ Horas de luz en un año","ex.pedal":"🚲 Altura del pedal de una bici",
  "ferris.u":"m","ferris.tu":"s","tide.u":"m","tide.tu":"h","daylight.u":"h","daylight.tu":"d","pedal.u":"m","pedal.tu":"s",
  "v.eq":"modelo","v.f":"frecuencia f","v.range":"mín … máx",
  "t1":"Amplitud A = {A} {u}: la curva sube y baja {A} respecto a la línea media y = {D} (máx {mx}, mín {mn}).",
  "t2":"Periodo T = {T} {tu}: el patrón se repite cada {T} {tu}; frecuencia f = 1 ÷ T = {f} ciclos por {tu}. Medio periodo ({h} {tu}) lleva de un pico a un valle.",
  "t5":"Desde una gráfica o una tabla: A = (máx − mín) ÷ 2 = ({mx} − {mn}) ÷ 2, D = (máx + mín) ÷ 2, T = tiempo entre dos picos. Aquí el primer pico está en t = {pk} {tu}.",
  "t3.ferris":"Pregunta: el asiento empieza abajo; ¿por qué el modelo es D − A cos y no A sin + D?",
  "t3.tide":"Pregunta: ahora es marea alta. ¿Cuándo será la próxima marea baja? (medio periodo después)",
  "t3.daylight":"Pregunta: donde vives, ¿la amplitud es mayor o menor que en una ciudad más cerca del ecuador?",
  "t3.pedal":"Pregunta: si pedaleas el doble de rápido, ¿qué pasa con el periodo y con la frecuencia?",
  "t4.ferris":"En la vida real: los ingenieros usan este modelo para organizar la subida a cada cabina.",
  "t4.tide":"En la vida real: las tablas de mareas de los puertos se hacen sumando curvas seno.",
  "t4.daylight":"En la vida real: cerca del ecuador la amplitud es pequeña; muy al norte o al sur es grande.",
  "t4.pedal":"En la vida real: la cadencia de un ciclista (vueltas por minuto) es la frecuencia de esta curva.",
  "c.mid":"línea media y = {D}","c.day":"día {d}",
  "q1":"En la pizarra: {e}. Halla el máximo, el mínimo, la frecuencia y el valor de y en t = {t}.",
  "q2":"Una cantidad va de un máximo de {M} a un mínimo de {m} y se repite cada {P} horas. Escribe un modelo seno que empiece en la línea media subiendo.",
  "q3":"Una noria de radio {R} m tiene el eje a {H} m del suelo y da una vuelta cada {P} s. Subes abajo del todo. ¿A qué altura estás tras {t} s?",
  "q4":"Para {e}, halla la amplitud, el periodo y la línea media.",
  "s4a":"Compara con y = A sin(Bt) + D: A = {a}, D = {d}; el periodo es T = 2π ÷ B","a4":"A = {a}, T = {T}, línea media y = {d}",
  "q5":"En una ciudad el día más largo tiene {L} horas de luz y el más corto {S}. Escribe un modelo seno de la luz diaria a lo largo de un año de 365 días."
 },
 hi:{
   "sw.ex_ferris":"विशाल झूले की सीट पहिया घूमने पर ऊपर-नीचे जाती है। उसकी मध्य ऊँचाई {D} m (मीटर) है, और एक चक्कर में {T} s (सेकंड) लगते हैं।","sw.ex_tide":"बंदरगाह का पानी चढ़ता-उतरता है। उसका मध्य स्तर {D} m (मीटर) है, और एक पूरा चढ़ाव-उतार {T} h (घंटे) लेता है।","sw.ex_daylight":"दिन के उजाले के घंटे साल भर बदलते हैं। मध्य मात्रा {D} h (घंटे) प्रतिदिन है, और यह क्रम हर {T} d (दिन) में दोहराता है।","sw.ex_pedal":"साइकिल का पैडल गोल-गोल घूमता है। उसकी मध्य ऊँचाई {D} m (मीटर) है, और एक चक्कर में {T} s (सेकंड) लगते हैं।","sw.idea":"<b>sin वक्र</b> एक चिकनी, बार-बार दोहराती लहर है। तीन संख्याएँ इसे तय करती हैं: <b>मध्य रेखा</b> (बीच का स्तर), <b>आयाम</b> (ऊपर-नीचे कितना झूलती है) और <b>आवर्तकाल</b> (एक चक्र का समय)।","sw.amp":"आयाम {A}: सबसे ऊँचा {D} + {A} {qx} <b>{mx}{u}</b>, सबसे नीचा {D} − {A} {qn} <b>{mn}{u}</b>।","sw.below0":"(0 से नीचे, जो यह असली चीज़ नहीं कर सकती।)","sw.day24":"(एक दिन में केवल 24 घंटे होते हैं, इसलिए यह असली नहीं।)","sw.half":"ऊपर से नीचे तक आधा आवर्तकाल लगता है: {T} ÷ 2 {q} {h}{tu}।","sw.start0":"यह मध्य रेखा पर ऊपर जाते हुए शुरू होती है, इसलिए इसका पहला शिखर t = {pk}{tu} पर है।","sw.start1":"यह शिखर पर शुरू होती है, t = {pk}{tu} पर।","sw.start2":"यह तल पर शुरू होती है, इसलिए इसका पहला शिखर t = {pk}{tu} पर है।","sw.try":"करके देखो: आवर्तकाल दोगुना करो। लहरें बगल में फैल जाती हैं, पर शिखर और तल वही रहते हैं।",
  "c.max":"अधिकतम","c.min":"न्यूनतम",
  "name":"ज्यावक्रीय मॉडल: आयाम, आवर्तकाल और मध्य रेखा",
  "fsub":"आयाम A = (अधिकतम − न्यूनतम) ÷ 2, मध्य रेखा D = (अधिकतम + न्यूनतम) ÷ 2, आवर्तकाल T = एक पूरे चक्र का समय, आवृत्ति f = 1 ÷ T",
  "idea":"जो कुछ भी सहजता से दोहराता है (विशाल झूला, ज्वार, दिन की लंबाई) उसे sin वक्र से दर्शाया जा सकता है: उसकी मध्य रेखा, आयाम और आवर्तकाल चुनिए।",
  "p.A":"आयाम A","p.T":"आवर्तकाल T","p.D":"मध्य रेखा D","p.fn":"वक्र",
  "ex.ferris":"🎡 विशाल झूले की सीट की ऊँचाई","ex.tide":"🌊 बंदरगाह में ज्वार","ex.daylight":"☀️ साल भर में दिन के उजाले के घंटे","ex.pedal":"🚲 साइकिल के पैडल की ऊँचाई",
  "ferris.u":"m","ferris.tu":"s","tide.u":"m","tide.tu":"h","daylight.u":"h","daylight.tu":"d","pedal.u":"m","pedal.tu":"s",
  "v.eq":"मॉडल","v.f":"आवृत्ति f","v.range":"न्यूनतम … अधिकतम",
  "t1":"आयाम A = {A} {u}: वक्र मध्य रेखा y = {D} से {A} ऊपर और उतना ही नीचे जाता है (अधिकतम {mx}, न्यूनतम {mn})।",
  "t2":"आवर्तकाल T = {T} {tu}: पैटर्न हर {T} {tu} में दोहराता है; आवृत्ति f = 1 ÷ T = प्रति {tu} {f} चक्र। आधा आवर्तकाल ({h} {tu}) शिखर से गर्त तक ले जाता है।",
  "t5":"आलेख या तालिका से: A = (अधिकतम − न्यूनतम) ÷ 2 = ({mx} − {mn}) ÷ 2, D = (अधिकतम + न्यूनतम) ÷ 2, T = दो शिखरों के बीच का समय। यहाँ पहला शिखर t = {pk} {tu} पर है।",
  "t3.ferris":"पूछिए: सीट नीचे से शुरू होती है, तो मॉडल D − A cos क्यों है, A sin + D क्यों नहीं?",
  "t3.tide":"पूछिए: अभी उच्च ज्वार है। अगला निम्न ज्वार कब होगा? (आधे आवर्तकाल बाद)",
  "t3.daylight":"पूछिए: आपके शहर में आयाम भूमध्य रेखा के पास वाले शहर से बड़ा है या छोटा?",
  "t3.pedal":"पूछिए: दोगुनी तेज़ी से पैडल चलाने पर आवर्तकाल और आवृत्ति का क्या होगा?",
  "t4.ferris":"असल जीवन: इंजीनियर हर केबिन में चढ़ने का समय तय करने के लिए यही मॉडल लेते हैं।",
  "t4.tide":"असल जीवन: बंदरगाहों की ज्वार तालिकाएँ कई sin वक्रों को जोड़कर बनती हैं।",
  "t4.daylight":"असल जीवन: भूमध्य रेखा के पास आयाम छोटा होता है; दूर उत्तर या दक्षिण में बड़ा।",
  "t4.pedal":"असल जीवन: साइकिल चालक की प्रति मिनट चक्कर की दर इसी वक्र की आवृत्ति है।",
  "c.mid":"मध्य रेखा y = {D}","c.day":"दिन {d}",
  "q1":"बोर्ड पर: {e}। अधिकतम, न्यूनतम, आवृत्ति और t = {t} पर y ज्ञात कीजिए।",
  "q2":"एक राशि अधिकतम {M} और न्यूनतम {m} के बीच बदलती है और हर {P} घंटे में दोहराती है। मध्य रेखा से ऊपर जाते हुए शुरू होने वाला sin मॉडल लिखिए।",
  "q3":"{R} m त्रिज्या वाले विशाल झूले की धुरी ज़मीन से {H} m ऊपर है और वह हर {P} s में एक चक्कर लगाता है। आप सबसे नीचे बैठते हैं। {t} s बाद आप कितनी ऊँचाई पर होंगे?",
  "q4":"{e} के लिए आयाम, आवर्तकाल और मध्य रेखा ज्ञात कीजिए।",
  "s4a":"y = A sin(Bt) + D से तुलना: A = {a}, D = {d}; आवर्तकाल T = 2π ÷ B","a4":"A = {a}, T = {T}, मध्य रेखा y = {d}",
  "q5":"एक शहर में सबसे लंबे दिन में {L} घंटे उजाला रहता है और सबसे छोटे में {S}। 365 दिनों के साल के लिए उजाले का sin मॉडल लिखिए।"
 },
 te:{
   "sw.ex_ferris":"పెద్ద రాట్నం తిరిగేటప్పుడు సీటు పైకి కిందికి కదులుతుంది. దాని మధ్య ఎత్తు {D} m (మీటర్లు), ఒక చుట్టుకు {T} s (సెకన్లు) పడుతుంది.","sw.ex_tide":"ఓడరేవులో నీరు పెరుగుతూ తగ్గుతూ ఉంటుంది. దాని మధ్య మట్టం {D} m (మీటర్లు), ఒక పూర్తి పెరుగుదల-తగ్గుదలకు {T} h (గంటలు) పడుతుంది.","sw.ex_daylight":"పగటి వెలుగు గంటలు ఏడాది పొడవునా మారతాయి. మధ్య పరిమాణం రోజుకు {D} h (గంటలు), ఈ క్రమం ప్రతి {T} d (రోజులు) కి పునరావృతమవుతుంది.","sw.ex_pedal":"సైకిల్ పెడల్ గుండ్రంగా తిరుగుతూ ఉంటుంది. దాని మధ్య ఎత్తు {D} m (మీటర్లు), ఒక చుట్టుకు {T} s (సెకన్లు) పడుతుంది.","sw.idea":"<b>sin వక్రం</b> ఒక నునుపైన, పునరావృతమయ్యే తరంగం. మూడు సంఖ్యలు దాన్ని నిర్ణయిస్తాయి: <b>మధ్యరేఖ</b> (మధ్య మట్టం), <b>కంపన పరిమితి</b> (పైకి కిందికి ఎంత ఊగుతుంది), <b>ఆవర్తనకాలం</b> (ఒక చక్రానికి పట్టే సమయం).","sw.amp":"కంపన పరిమితి {A}: అత్యధికం {D} + {A} {qx} <b>{mx}{u}</b>, అత్యల్పం {D} − {A} {qn} <b>{mn}{u}</b>.","sw.below0":"(0 కంటే కిందకు, ఈ నిజమైన వస్తువు అలా చేయలేదు.)","sw.day24":"(ఒక రోజుకు 24 గంటలే ఉంటాయి, కాబట్టి ఇది నిజం కాదు.)","sw.half":"పై నుంచి కిందికి సగం ఆవర్తనకాలం పడుతుంది: {T} ÷ 2 {q} {h}{tu}.","sw.start0":"ఇది మధ్యరేఖ వద్ద పైకి వెళ్తూ మొదలవుతుంది, కాబట్టి దాని మొదటి శిఖరం t = {pk}{tu} వద్ద.","sw.start1":"ఇది శిఖరం వద్ద మొదలవుతుంది, t = {pk}{tu} వద్ద.","sw.start2":"ఇది అడుగున మొదలవుతుంది, కాబట్టి దాని మొదటి శిఖరం t = {pk}{tu} వద్ద.","sw.try":"ప్రయత్నించు: ఆవర్తనకాలాన్ని రెట్టింపు చేయి. తరంగాలు పక్కలకు సాగుతాయి, కానీ శిఖరం, అడుగు అలాగే ఉంటాయి.",
  "c.max":"గరిష్ఠం","c.min":"కనిష్ఠం",
  "name":"సైన్ వక్ర నమూనాలు: కంపన పరిమితి, ఆవర్తనకాలం, మధ్యరేఖ",
  "fsub":"కంపన పరిమితి A = (గరిష్ఠం − కనిష్ఠం) ÷ 2, మధ్యరేఖ D = (గరిష్ఠం + కనిష్ఠం) ÷ 2, ఆవర్తనకాలం T = ఒక పూర్తి చక్రానికి సమయం, పౌనఃపున్యం f = 1 ÷ T",
  "idea":"సాఫీగా మళ్లీ మళ్లీ జరిగే దేన్నైనా (పెద్ద రాట్నం, అలలు, పగటి నిడివి) sin వక్రంతో నమూనా చేయవచ్చు: దాని మధ్యరేఖ, కంపన పరిమితి, ఆవర్తనకాలం ఎంచుకోండి.",
  "p.A":"కంపన పరిమితి A","p.T":"ఆవర్తనకాలం T","p.D":"మధ్యరేఖ D","p.fn":"వక్రం",
  "ex.ferris":"🎡 పెద్ద రాట్నం సీటు ఎత్తు","ex.tide":"🌊 ఓడరేవులో పోటు","ex.daylight":"☀️ ఏడాదిలో పగటి వెలుగు గంటలు","ex.pedal":"🚲 సైకిల్ పెడల్ ఎత్తు",
  "ferris.u":"m","ferris.tu":"s","tide.u":"m","tide.tu":"h","daylight.u":"h","daylight.tu":"d","pedal.u":"m","pedal.tu":"s",
  "v.eq":"నమూనా","v.f":"పౌనఃపున్యం f","v.range":"కనిష్ఠం … గరిష్ఠం",
  "t1":"కంపన పరిమితి A = {A} {u}: వక్రం మధ్యరేఖ y = {D} కి {A} పైకి, అంతే కిందికి వెళ్తుంది (గరిష్ఠం {mx}, కనిష్ఠం {mn}).",
  "t2":"ఆవర్తనకాలం T = {T} {tu}: నమూనా ప్రతి {T} {tu} కు మళ్లీ వస్తుంది; పౌనఃపున్యం f = 1 ÷ T = ప్రతి {tu} కు {f} చక్రాలు. సగం ఆవర్తనకాలం ({h} {tu}) శిఖరం నుండి లోయకు తీసుకెళ్తుంది.",
  "t5":"గ్రాఫ్ లేదా పట్టిక నుండి: A = (గరిష్ఠం − కనిష్ఠం) ÷ 2 = ({mx} − {mn}) ÷ 2, D = (గరిష్ఠం + కనిష్ఠం) ÷ 2, T = రెండు శిఖరాల మధ్య సమయం. ఇక్కడ మొదటి శిఖరం t = {pk} {tu} వద్ద.",
  "t3.ferris":"అడగండి: సీటు కింద నుండి మొదలవుతుంది, కాబట్టి నమూనా D − A cos ఎందుకు, A sin + D ఎందుకు కాదు?",
  "t3.tide":"అడగండి: ఇప్పుడు పోటు గరిష్ఠం. తర్వాతి పోటు కనిష్ఠం ఎప్పుడు? (సగం ఆవర్తనకాలం తర్వాత)",
  "t3.daylight":"అడగండి: మీ ఊరిలో కంపన పరిమితి భూమధ్యరేఖకు దగ్గరి నగరం కంటే ఎక్కువా, తక్కువా?",
  "t3.pedal":"అడగండి: రెట్టింపు వేగంతో పెడల్ తొక్కితే ఆవర్తనకాలం, పౌనఃపున్యం ఏమవుతాయి?",
  "t4.ferris":"నిజ జీవితం: ప్రతి క్యాబిన్ ఎక్కే సమయం నిర్ణయించడానికి ఇంజనీర్లు ఈ నమూనా వాడతారు.",
  "t4.tide":"నిజ జీవితం: ఓడరేవుల పోటు పట్టికలు చాలా sin వక్రాలను కలిపి తయారవుతాయి.",
  "t4.daylight":"నిజ జీవితం: భూమధ్యరేఖ దగ్గర కంపన పరిమితి చిన్నది; ఉత్తరం లేదా దక్షిణం దూరంగా పెద్దది.",
  "t4.pedal":"నిజ జీవితం: సైక్లిస్ట్ నిమిషానికి తిప్పే చుట్ల సంఖ్య ఈ వక్రం పౌనఃపున్యమే.",
  "c.mid":"మధ్యరేఖ y = {D}","c.day":"రోజు {d}",
  "q1":"బోర్డుపై: {e}. గరిష్ఠం, కనిష్ఠం, పౌనఃపున్యం, t = {t} వద్ద y కనుగొనండి.",
  "q2":"ఒక రాశి గరిష్ఠం {M}, కనిష్ఠం {m} మధ్య మారుతుంది, ప్రతి {P} గంటలకు మళ్లీ వస్తుంది. మధ్యరేఖ నుండి పైకి వెళ్తూ మొదలయ్యే sin నమూనా రాయండి.",
  "q3":"{R} m వ్యాసార్ధం ఉన్న పెద్ద రాట్నం ఇరుసు నేల నుండి {H} m ఎత్తులో ఉంది, ప్రతి {P} s కు ఒక చుట్టు తిరుగుతుంది. మీరు అడుగున ఎక్కారు. {t} s తర్వాత మీరు ఎంత ఎత్తులో ఉంటారు?",
  "q4":"{e} కు కంపన పరిమితి, ఆవర్తనకాలం, మధ్యరేఖ కనుగొనండి.",
  "s4a":"y = A sin(Bt) + D తో పోల్చండి: A = {a}, D = {d}; ఆవర్తనకాలం T = 2π ÷ B","a4":"A = {a}, T = {T}, మధ్యరేఖ y = {d}",
  "q5":"ఒక నగరంలో పొడవైన రోజుకు {L} గంటల వెలుగు, పొట్టి రోజుకు {S} గంటలు. 365 రోజుల ఏడాదికి పగటి వెలుగు sin నమూనా రాయండి."
 },
 ta:{
   "sw.ex_ferris":"ராட்டினம் சுழலும்போது இருக்கை மேலும் கீழும் செல்கிறது. அதன் நடு உயரம் {D} m (மீட்டர்), ஒரு சுற்றுக்கு {T} s (வினாடி) ஆகிறது.","sw.ex_tide":"துறைமுக நீர் ஏறி இறங்குகிறது. அதன் நடு மட்டம் {D} m (மீட்டர்), ஒரு முழு ஏற்ற இறக்கத்துக்கு {T} h (மணி) ஆகிறது.","sw.ex_daylight":"பகல் வெளிச்ச நேரம் ஆண்டு முழுவதும் மாறுகிறது. நடு அளவு நாளுக்கு {D} h (மணி), இந்த அமைப்பு ஒவ்வொரு {T} d (நாள்) க்கும் திரும்ப வருகிறது.","sw.ex_pedal":"மிதிவண்டி மிதி சுற்றிச் சுற்றி வருகிறது. அதன் நடு உயரம் {D} m (மீட்டர்), ஒரு சுற்றுக்கு {T} s (வினாடி) ஆகிறது.","sw.idea":"<b>sin வளைவு</b> ஒரு வழுவழுப்பான, திரும்பத் திரும்ப வரும் அலை. மூன்று எண்கள் அதைத் தீர்மானிக்கின்றன: <b>நடுக்கோடு</b> (நடு மட்டம்), <b>வீச்சு</b> (மேலும் கீழும் எவ்வளவு ஆடுகிறது), <b>அலைவுக்காலம்</b> (ஒரு சுழற்சிக்கான நேரம்).","sw.amp":"வீச்சு {A}: மிக உயர்வு {D} + {A} {qx} <b>{mx}{u}</b>, மிகத் தாழ்வு {D} − {A} {qn} <b>{mn}{u}</b>.","sw.below0":"(0 க்குக் கீழ், இந்த உண்மைப் பொருளால் அது முடியாது.)","sw.day24":"(ஒரு நாளில் 24 மணி நேரமே உண்டு, எனவே இது உண்மையல்ல.)","sw.half":"மேலிருந்து கீழ் வரை பாதி அலைவுக்காலம் ஆகிறது: {T} ÷ 2 {q} {h}{tu}.","sw.start0":"இது நடுக்கோட்டில் மேலே செல்லத் தொடங்குகிறது, எனவே அதன் முதல் உச்சி t = {pk}{tu} இல்.","sw.start1":"இது உச்சியில் தொடங்குகிறது, t = {pk}{tu} இல்.","sw.start2":"இது அடியில் தொடங்குகிறது, எனவே அதன் முதல் உச்சி t = {pk}{tu} இல்.","sw.try":"செய்து பார்: அலைவுக்காலத்தை இரு மடங்காக்கு. அலைகள் பக்கவாட்டில் நீள்கின்றன, ஆனால் உச்சியும் அடியும் அப்படியே இருக்கின்றன.",
  "c.max":"பெருமம்","c.min":"சிறுமம்",
  "name":"சைன் வளைவு மாதிரிகள்: வீச்சு, அலைவுக்காலம், நடுக்கோடு",
  "fsub":"வீச்சு A = (பெருமம் − சிறுமம்) ÷ 2, நடுக்கோடு D = (பெருமம் + சிறுமம்) ÷ 2, அலைவுக்காலம் T = ஒரு முழுச் சுழற்சிக்கான நேரம், அதிர்வெண் f = 1 ÷ T",
  "idea":"சீராகத் திரும்பத் திரும்ப நிகழும் எதையும் (ராட்டினம், ஓதம், பகலின் நீளம்) sin வளைவால் மாதிரியாக்கலாம்: அதன் நடுக்கோடு, வீச்சு, அலைவுக்காலத்தைத் தேர்ந்தெடுங்கள்.",
  "p.A":"வீச்சு A","p.T":"அலைவுக்காலம் T","p.D":"நடுக்கோடு D","p.fn":"வளைவு",
  "ex.ferris":"🎡 ராட்டின இருக்கையின் உயரம்","ex.tide":"🌊 துறைமுகத்தில் ஓதம்","ex.daylight":"☀️ ஆண்டு முழுவதும் பகல் வெளிச்ச நேரம்","ex.pedal":"🚲 மிதிவண்டி மிதியின் உயரம்",
  "ferris.u":"m","ferris.tu":"s","tide.u":"m","tide.tu":"h","daylight.u":"h","daylight.tu":"d","pedal.u":"m","pedal.tu":"s",
  "v.eq":"மாதிரி","v.f":"அதிர்வெண் f","v.range":"சிறுமம் … பெருமம்",
  "t1":"வீச்சு A = {A} {u}: வளைவு நடுக்கோடு y = {D} க்கு {A} மேலும் அதே அளவு கீழும் செல்கிறது (பெருமம் {mx}, சிறுமம் {mn}).",
  "t2":"அலைவுக்காலம் T = {T} {tu}: அமைப்பு ஒவ்வொரு {T} {tu} க்கும் மீண்டும் வருகிறது; அதிர்வெண் f = 1 ÷ T = ஒரு {tu} க்கு {f} சுழற்சிகள். பாதி அலைவுக்காலம் ({h} {tu}) முகட்டிலிருந்து அகட்டுக்குக் கொண்டு செல்லும்.",
  "t5":"வரைபடம் அல்லது அட்டவணையிலிருந்து: A = (பெருமம் − சிறுமம்) ÷ 2 = ({mx} − {mn}) ÷ 2, D = (பெருமம் + சிறுமம்) ÷ 2, T = இரண்டு முகடுகளுக்கு இடையிலான நேரம். இங்கே முதல் முகடு t = {pk} {tu} இல்.",
  "t3.ferris":"கேளுங்கள்: இருக்கை கீழிருந்து தொடங்குகிறது; எனவே மாதிரி ஏன் D − A cos, A sin + D அல்ல?",
  "t3.tide":"கேளுங்கள்: இப்போது உயர் ஓதம். அடுத்த தாழ் ஓதம் எப்போது? (பாதி அலைவுக்காலம் கழித்து)",
  "t3.daylight":"கேளுங்கள்: உங்கள் ஊரில் வீச்சு, நிலநடுக்கோட்டுக்கு அருகிலுள்ள நகரத்தை விடப் பெரியதா, சிறியதா?",
  "t3.pedal":"கேளுங்கள்: இருமடங்கு வேகத்தில் மிதித்தால் அலைவுக்காலமும் அதிர்வெண்ணும் என்ன ஆகும்?",
  "t4.ferris":"நிஜ வாழ்க்கை: ஒவ்வொரு அறையிலும் ஏறும் நேரத்தைத் திட்டமிடப் பொறியாளர்கள் இந்த மாதிரியைப் பயன்படுத்துகின்றனர்.",
  "t4.tide":"நிஜ வாழ்க்கை: துறைமுக ஓத அட்டவணைகள் பல sin வளைவுகளைக் கூட்டி உருவாக்கப்படுகின்றன.",
  "t4.daylight":"நிஜ வாழ்க்கை: நிலநடுக்கோட்டுக்கு அருகில் வீச்சு சிறியது; வடக்கே அல்லது தெற்கே தொலைவில் பெரியது.",
  "t4.pedal":"நிஜ வாழ்க்கை: மிதிவண்டி ஓட்டுநர் நிமிடத்துக்குச் சுற்றும் சுற்றுகள் இந்த வளைவின் அதிர்வெண்.",
  "c.mid":"நடுக்கோடு y = {D}","c.day":"நாள் {d}",
  "q1":"பலகையில்: {e}. பெருமம், சிறுமம், அதிர்வெண், t = {t} இல் y ஆகியவற்றைக் காண்க.",
  "q2":"ஒரு அளவு பெருமம் {M}, சிறுமம் {m} இடையே மாறி, ஒவ்வொரு {P} மணி நேரத்துக்கும் மீண்டும் வருகிறது. நடுக்கோட்டிலிருந்து மேல்நோக்கித் தொடங்கும் sin மாதிரியை எழுதுக.",
  "q3":"{R} m ஆரமுள்ள ராட்டினத்தின் அச்சு தரையிலிருந்து {H} m உயரத்தில் உள்ளது; அது ஒவ்வொரு {P} s க்கும் ஒரு சுற்று சுற்றுகிறது. நீங்கள் கீழே ஏறுகிறீர்கள். {t} s பிறகு எவ்வளவு உயரத்தில் இருப்பீர்கள்?",
  "q4":"{e} க்கு வீச்சு, அலைவுக்காலம், நடுக்கோடு ஆகியவற்றைக் காண்க.",
  "s4a":"y = A sin(Bt) + D உடன் ஒப்பிடுக: A = {a}, D = {d}; அலைவுக்காலம் T = 2π ÷ B","a4":"A = {a}, T = {T}, நடுக்கோடு y = {d}",
  "q5":"ஒரு நகரத்தில் நீண்ட பகலில் {L} மணி நேரம் வெளிச்சம், குறுகிய பகலில் {S} மணி நேரம். 365 நாள் ஆண்டுக்கான பகல் வெளிச்ச sin மாதிரியை எழுதுக."
 },
 kn:{
   "sw.ex_ferris":"ದೊಡ್ಡ ತೊಟ್ಟಿಲು ತಿರುಗುವಾಗ ಆಸನ ಮೇಲೆ ಕೆಳಗೆ ಹೋಗುತ್ತದೆ. ಅದರ ಮಧ್ಯದ ಎತ್ತರ {D} m (ಮೀಟರ್), ಒಂದು ಸುತ್ತಿಗೆ {T} s (ಸೆಕೆಂಡ್) ಹಿಡಿಯುತ್ತದೆ.","sw.ex_tide":"ಬಂದರಿನ ನೀರು ಏರಿ ಇಳಿಯುತ್ತದೆ. ಅದರ ಮಧ್ಯದ ಮಟ್ಟ {D} m (ಮೀಟರ್), ಒಂದು ಪೂರ್ಣ ಏರಿಳಿತಕ್ಕೆ {T} h (ಗಂಟೆ) ಹಿಡಿಯುತ್ತದೆ.","sw.ex_daylight":"ಹಗಲು ಬೆಳಕಿನ ಗಂಟೆಗಳು ವರ್ಷವಿಡೀ ಬದಲಾಗುತ್ತವೆ. ಮಧ್ಯದ ಪ್ರಮಾಣ ದಿನಕ್ಕೆ {D} h (ಗಂಟೆ), ಈ ಮಾದರಿ ಪ್ರತಿ {T} d (ದಿನ) ಗೆ ಮರುಕಳಿಸುತ್ತದೆ.","sw.ex_pedal":"ಸೈಕಲ್ ಪೆಡಲ್ ಸುತ್ತಿ ಸುತ್ತಿ ತಿರುಗುತ್ತದೆ. ಅದರ ಮಧ್ಯದ ಎತ್ತರ {D} m (ಮೀಟರ್), ಒಂದು ಸುತ್ತಿಗೆ {T} s (ಸೆಕೆಂಡ್) ಹಿಡಿಯುತ್ತದೆ.","sw.idea":"<b>sin ವಕ್ರ</b> ಒಂದು ನಯವಾದ, ಮರುಕಳಿಸುವ ಅಲೆ. ಮೂರು ಸಂಖ್ಯೆಗಳು ಅದನ್ನು ನಿರ್ಧರಿಸುತ್ತವೆ: <b>ಮಧ್ಯರೇಖೆ</b> (ಮಧ್ಯದ ಮಟ್ಟ), <b>ಕಂಪನ ವಿಸ್ತಾರ</b> (ಮೇಲೆ ಕೆಳಗೆ ಎಷ್ಟು ತೂಗುತ್ತದೆ) ಮತ್ತು <b>ಆವರ್ತಕಾಲ</b> (ಒಂದು ಚಕ್ರದ ಸಮಯ).","sw.amp":"ಕಂಪನ ವಿಸ್ತಾರ {A}: ಗರಿಷ್ಠ {D} + {A} {qx} <b>{mx}{u}</b>, ಕನಿಷ್ಠ {D} − {A} {qn} <b>{mn}{u}</b>.","sw.below0":"(0 ಕ್ಕಿಂತ ಕೆಳಗೆ, ಈ ನಿಜವಾದ ವಸ್ತು ಹಾಗೆ ಮಾಡಲಾರದು.)","sw.day24":"(ಒಂದು ದಿನದಲ್ಲಿ 24 ಗಂಟೆಗಳು ಮಾತ್ರ, ಆದ್ದರಿಂದ ಇದು ನಿಜವಲ್ಲ.)","sw.half":"ಮೇಲಿನಿಂದ ಕೆಳಗಿನವರೆಗೆ ಅರ್ಧ ಆವರ್ತಕಾಲ ಹಿಡಿಯುತ್ತದೆ: {T} ÷ 2 {q} {h}{tu}.","sw.start0":"ಇದು ಮಧ್ಯರೇಖೆಯಲ್ಲಿ ಮೇಲಕ್ಕೆ ಹೋಗುತ್ತಾ ಆರಂಭವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಮೊದಲ ಶಿಖರ t = {pk}{tu} ಯಲ್ಲಿ.","sw.start1":"ಇದು ಶಿಖರದಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ, t = {pk}{tu} ಯಲ್ಲಿ.","sw.start2":"ಇದು ತಳದಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಮೊದಲ ಶಿಖರ t = {pk}{tu} ಯಲ್ಲಿ.","sw.try":"ಮಾಡಿ ನೋಡು: ಆವರ್ತಕಾಲವನ್ನು ದುಪ್ಪಟ್ಟು ಮಾಡು. ಅಲೆಗಳು ಪಕ್ಕಕ್ಕೆ ಹಿಗ್ಗುತ್ತವೆ, ಆದರೆ ಶಿಖರ ಮತ್ತು ತಳ ಹಾಗೆಯೇ ಇರುತ್ತವೆ.",
  "c.max":"ಗರಿಷ್ಠ","c.min":"ಕನಿಷ್ಠ",
  "name":"ಸೈನ್ ವಕ್ರ ಮಾದರಿಗಳು: ಕಂಪನ ವಿಸ್ತಾರ, ಆವರ್ತಕಾಲ ಮತ್ತು ಮಧ್ಯರೇಖೆ",
  "fsub":"ಕಂಪನ ವಿಸ್ತಾರ A = (ಗರಿಷ್ಠ − ಕನಿಷ್ಠ) ÷ 2, ಮಧ್ಯರೇಖೆ D = (ಗರಿಷ್ಠ + ಕನಿಷ್ಠ) ÷ 2, ಆವರ್ತಕಾಲ T = ಒಂದು ಪೂರ್ಣ ಚಕ್ರದ ಸಮಯ, ಆವೃತ್ತಿ f = 1 ÷ T",
  "idea":"ಸರಾಗವಾಗಿ ಮತ್ತೆ ಮತ್ತೆ ನಡೆಯುವ ಯಾವುದನ್ನೂ (ದೊಡ್ಡ ತೊಟ್ಟಿಲು, ಉಬ್ಬರ, ಹಗಲಿನ ಉದ್ದ) sin ವಕ್ರದಿಂದ ಮಾದರಿ ಮಾಡಬಹುದು: ಅದರ ಮಧ್ಯರೇಖೆ, ಕಂಪನ ವಿಸ್ತಾರ ಮತ್ತು ಆವರ್ತಕಾಲ ಆಯ್ಕೆಮಾಡಿ.",
  "p.A":"ಕಂಪನ ವಿಸ್ತಾರ A","p.T":"ಆವರ್ತಕಾಲ T","p.D":"ಮಧ್ಯರೇಖೆ D","p.fn":"ವಕ್ರ",
  "ex.ferris":"🎡 ದೊಡ್ಡ ತೊಟ್ಟಿಲಿನ ಆಸನದ ಎತ್ತರ","ex.tide":"🌊 ಬಂದರಿನಲ್ಲಿ ಉಬ್ಬರ","ex.daylight":"☀️ ವರ್ಷವಿಡೀ ಹಗಲು ಬೆಳಕಿನ ಗಂಟೆಗಳು","ex.pedal":"🚲 ಸೈಕಲ್ ಪೆಡಲ್‌ನ ಎತ್ತರ",
  "ferris.u":"m","ferris.tu":"s","tide.u":"m","tide.tu":"h","daylight.u":"h","daylight.tu":"d","pedal.u":"m","pedal.tu":"s",
  "v.eq":"ಮಾದರಿ","v.f":"ಆವೃತ್ತಿ f","v.range":"ಕನಿಷ್ಠ … ಗರಿಷ್ಠ",
  "t1":"ಕಂಪನ ವಿಸ್ತಾರ A = {A} {u}: ವಕ್ರವು ಮಧ್ಯರೇಖೆ y = {D} ಯಿಂದ {A} ಮೇಲೆ ಮತ್ತು ಅಷ್ಟೇ ಕೆಳಗೆ ಹೋಗುತ್ತದೆ (ಗರಿಷ್ಠ {mx}, ಕನಿಷ್ಠ {mn}).",
  "t2":"ಆವರ್ತಕಾಲ T = {T} {tu}: ಮಾದರಿ ಪ್ರತಿ {T} {tu} ಗೆ ಮತ್ತೆ ಬರುತ್ತದೆ; ಆವೃತ್ತಿ f = 1 ÷ T = ಪ್ರತಿ {tu} ಗೆ {f} ಚಕ್ರಗಳು. ಅರ್ಧ ಆವರ್ತಕಾಲ ({h} {tu}) ಶಿಖರದಿಂದ ತಗ್ಗಿಗೆ ಒಯ್ಯುತ್ತದೆ.",
  "t5":"ನಕ್ಷೆ ಅಥವಾ ಕೋಷ್ಟಕದಿಂದ: A = (ಗರಿಷ್ಠ − ಕನಿಷ್ಠ) ÷ 2 = ({mx} − {mn}) ÷ 2, D = (ಗರಿಷ್ಠ + ಕನಿಷ್ಠ) ÷ 2, T = ಎರಡು ಶಿಖರಗಳ ನಡುವಿನ ಸಮಯ. ಇಲ್ಲಿ ಮೊದಲ ಶಿಖರ t = {pk} {tu} ನಲ್ಲಿದೆ.",
  "t3.ferris":"ಕೇಳಿ: ಆಸನ ಕೆಳಗಿನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ, ಹಾಗಾದರೆ ಮಾದರಿ D − A cos ಏಕೆ, A sin + D ಏಕೆ ಅಲ್ಲ?",
  "t3.tide":"ಕೇಳಿ: ಈಗ ಗರಿಷ್ಠ ಉಬ್ಬರ. ಮುಂದಿನ ಇಳಿತ ಯಾವಾಗ? (ಅರ್ಧ ಆವರ್ತಕಾಲದ ನಂತರ)",
  "t3.daylight":"ಕೇಳಿ: ನಿಮ್ಮ ಊರಿನಲ್ಲಿ ಕಂಪನ ವಿಸ್ತಾರ ಸಮಭಾಜಕ ರೇಖೆಗೆ ಹತ್ತಿರದ ನಗರಕ್ಕಿಂತ ದೊಡ್ಡದೇ, ಚಿಕ್ಕದೇ?",
  "t3.pedal":"ಕೇಳಿ: ಎರಡು ಪಟ್ಟು ವೇಗವಾಗಿ ಪೆಡಲ್ ತುಳಿದರೆ ಆವರ್ತಕಾಲ ಮತ್ತು ಆವೃತ್ತಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "t4.ferris":"ನಿಜ ಜೀವನ: ಪ್ರತಿ ಕೋಣೆಗೆ ಹತ್ತುವ ಸಮಯ ನಿರ್ಧರಿಸಲು ಎಂಜಿನಿಯರ್‌ಗಳು ಈ ಮಾದರಿ ಬಳಸುತ್ತಾರೆ.",
  "t4.tide":"ನಿಜ ಜೀವನ: ಬಂದರುಗಳ ಉಬ್ಬರ ಕೋಷ್ಟಕಗಳನ್ನು ಹಲವು sin ವಕ್ರಗಳನ್ನು ಕೂಡಿಸಿ ರಚಿಸಲಾಗುತ್ತದೆ.",
  "t4.daylight":"ನಿಜ ಜೀವನ: ಸಮಭಾಜಕ ರೇಖೆಯ ಹತ್ತಿರ ಕಂಪನ ವಿಸ್ತಾರ ಚಿಕ್ಕದು; ಉತ್ತರ ಅಥವಾ ದಕ್ಷಿಣಕ್ಕೆ ದೂರದಲ್ಲಿ ದೊಡ್ಡದು.",
  "t4.pedal":"ನಿಜ ಜೀವನ: ಸೈಕಲ್ ಸವಾರ ನಿಮಿಷಕ್ಕೆ ತಿರುಗಿಸುವ ಸುತ್ತುಗಳು ಈ ವಕ್ರದ ಆವೃತ್ತಿ.",
  "c.mid":"ಮಧ್ಯರೇಖೆ y = {D}","c.day":"ದಿನ {d}",
  "q1":"ಫಲಕದಲ್ಲಿ: {e}. ಗರಿಷ್ಠ, ಕನಿಷ್ಠ, ಆವೃತ್ತಿ ಮತ್ತು t = {t} ನಲ್ಲಿ y ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಪ್ರಮಾಣ ಗರಿಷ್ಠ {M} ಮತ್ತು ಕನಿಷ್ಠ {m} ನಡುವೆ ಬದಲಾಗುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ {P} ಗಂಟೆಗೆ ಮತ್ತೆ ಬರುತ್ತದೆ. ಮಧ್ಯರೇಖೆಯಿಂದ ಮೇಲಕ್ಕೆ ಹೋಗುತ್ತಾ ಆರಂಭವಾಗುವ sin ಮಾದರಿ ಬರೆಯಿರಿ.",
  "q3":"{R} m ತ್ರಿಜ್ಯದ ದೊಡ್ಡ ತೊಟ್ಟಿಲಿನ ಅಚ್ಚು ನೆಲದಿಂದ {H} m ಎತ್ತರದಲ್ಲಿದೆ ಮತ್ತು ಅದು ಪ್ರತಿ {P} s ಗೆ ಒಂದು ಸುತ್ತು ತಿರುಗುತ್ತದೆ. ನೀವು ಕೆಳಗೆ ಹತ್ತುತ್ತೀರಿ. {t} s ನಂತರ ನೀವು ಎಷ್ಟು ಎತ್ತರದಲ್ಲಿರುತ್ತೀರಿ?",
  "q4":"{e} ಗೆ ಕಂಪನ ವಿಸ್ತಾರ, ಆವರ್ತಕಾಲ ಮತ್ತು ಮಧ್ಯರೇಖೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"y = A sin(Bt) + D ಯೊಂದಿಗೆ ಹೋಲಿಸಿ: A = {a}, D = {d}; ಆವರ್ತಕಾಲ T = 2π ÷ B","a4":"A = {a}, T = {T}, ಮಧ್ಯರೇಖೆ y = {d}",
  "q5":"ಒಂದು ನಗರದಲ್ಲಿ ಅತಿ ಉದ್ದದ ದಿನಕ್ಕೆ {L} ಗಂಟೆ ಬೆಳಕು, ಅತಿ ಚಿಕ್ಕ ದಿನಕ್ಕೆ {S} ಗಂಟೆ. 365 ದಿನಗಳ ವರ್ಷಕ್ಕೆ ಹಗಲು ಬೆಳಕಿನ sin ಮಾದರಿ ಬರೆಯಿರಿ."
 }
},
// words a teacher may type, by language (lower case; matched as substrings)
kw:{
  en:{law:["sinusoid","sine curve","sine model","midline","periodic model","periodic function","amplitude and period"],
    ex:{ferris:["ferris wheel","big wheel"],tide:["tide","harbour","harbor"],daylight:["daylight","hours of daylight","length of day","longest day"],pedal:["pedal","bicycle","crank"]},
    param:{A:["amplitude"],T:["period"],D:["midline"]},
    sw:["sinusoid","sine curve","sine model","midline","periodic model"],
    amp:["amplitude","radius","crank"],per:["period","every","one turn","repeats"],mid:["midline","axle","average","centre","center"],mx:["high tide","longest","maximum","highest","max "],mn:["low tide","shortest","minimum","lowest","min "]},
  es:{law:["sinusoide","sinusoidal","curva seno","línea media","modelo periódico","función periódica"],
    ex:{ferris:["noria"],tide:["marea","puerto"],daylight:["horas de luz","duración del día","día más largo"],pedal:["pedal","bicicleta","bici"]},
    param:{A:["amplitud"],T:["periodo"],D:["línea media"]},
    sw:["sinusoide","sinusoidal","curva seno","línea media","modelo periódico"],
    amp:["amplitud","radio","biela"],per:["periodo","cada","una vuelta"],mid:["línea media","eje","promedio"],mx:["marea alta","más largo","máximo"],mn:["marea baja","más corto","mínimo"]},
  hi:{law:["ज्यावक्र","आवर्ती मॉडल","आवर्ती फलन"],
    ex:{ferris:["विशाल झूला","विशाल झूले","बड़ा झूला"],tide:["ज्वार","बंदरगाह"],daylight:["दिन के उजाले","उजाले के घंटे","दिन की लंबाई"],pedal:["पैडल","साइकिल"]},
    param:{A:["आयाम"],T:["आवर्तकाल"],D:["मध्य रेखा"]},
    sw:["ज्यावक्र","आवर्ती मॉडल"],
    amp:["आयाम","त्रिज्या","क्रैंक"],per:["आवर्तकाल","हर ","चक्कर"],mid:["मध्य रेखा","धुरी","औसत"],mx:["उच्च ज्वार","सबसे लंबा","अधिकतम"],mn:["निम्न ज्वार","सबसे छोटा","न्यूनतम"]},
  te:{law:["సైన్ వక్ర","ఆవర్తన నమూనా","ఆవర్తన ప్రమేయ"],
    ex:{ferris:["పెద్ద రాట్నం","రాట్నం"],tide:["పోటు","ఓడరేవు"],daylight:["పగటి వెలుగు","పగటి నిడివి"],pedal:["పెడల్","సైకిల్"]},
    param:{A:["కంపన పరిమితి"],T:["ఆవర్తనకాలం"],D:["మధ్యరేఖ"]},
    sw:["సైన్ వక్ర","ఆవర్తన నమూనా"],
    amp:["కంపన పరిమితి","వ్యాసార్ధం","క్రాంక్"],per:["ఆవర్తనకాలం","ప్రతి","చుట్టు"],mid:["మధ్యరేఖ","ఇరుసు","సగటు"],mx:["గరిష్ఠ","పొడవైన"],mn:["కనిష్ఠ","పొట్టి"]},
  ta:{law:["சைன் வளைவு","சைன் மாதிரி","காலச் சார்பு"],
    ex:{ferris:["ராட்டினம்"],tide:["ஓதம்","துறைமுக"],daylight:["பகல் நேரம்","பகல் வெளிச்ச","பகலின் நீளம்"],pedal:["மிதிவண்டி","மிதி"]},
    param:{A:["வீச்சு"],T:["அலைவுக்காலம்"],D:["நடுக்கோடு"]},
    sw:["சைன் வளைவு","சைன் மாதிரி"],
    amp:["வீச்சு","ஆரம்"],per:["அலைவுக்காலம்","காலம்","ஒவ்வொரு","சுற்று"],mid:["நடுக்கோடு","அச்சு","சராசரி"],mx:["உயர் ஓதம்","நீண்ட","பெருமம்"],mn:["தாழ் ஓதம்","குறுகிய","சிறுமம்"]},
  kn:{law:["ಸೈನ್ ವಕ್ರ","ಆವರ್ತಕ ಮಾದರಿ"],
    ex:{ferris:["ದೊಡ್ಡ ತೊಟ್ಟಿಲು","ಜೈಂಟ್ ವೀಲ್"],tide:["ಉಬ್ಬರ","ಬಂದರು"],daylight:["ಹಗಲು ಬೆಳಕು","ಹಗಲಿನ ಉದ್ದ"],pedal:["ಪೆಡಲ್","ಸೈಕಲ್"]},
    param:{A:["ಕಂಪನ ವಿಸ್ತಾರ"],T:["ಆವರ್ತಕಾಲ"],D:["ಮಧ್ಯರೇಖೆ"]},
    sw:["ಸೈನ್ ವಕ್ರ","ಆವರ್ತಕ ಮಾದರಿ"],
    amp:["ಕಂಪನ ವಿಸ್ತಾರ","ತ್ರಿಜ್ಯ","ಕ್ರ್ಯಾಂಕ್"],per:["ಆವರ್ತಕಾಲ","ಪ್ರತಿ","ಸುತ್ತು"],mid:["ಮಧ್ಯರೇಖೆ","ಅಚ್ಚು","ಸರಾಸರಿ"],mx:["ಗರಿಷ್ಠ","ಉದ್ದದ"],mn:["ಕನಿಷ್ಠ","ಚಿಕ್ಕ"]}
}
});
})(window.TB);
