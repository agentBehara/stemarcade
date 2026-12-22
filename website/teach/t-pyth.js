// Pythagoras' Theorem — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='pyth', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
TB.topic({
id:ID, subj:'math', ord:1, short:"a² + b² = c²",
hint:["length"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'c = √(a² + b²)',
params:{ a:{l:'p.a',u:'m',min:0.5,max:200,step:0.5,kind:'length'}, b:{l:'p.b',u:'m',min:0.5,max:200,step:0.5,kind:'length'}, h:{l:'p.h',u:'m',min:0,max:200,step:0.5,kind:'length'} },
examples:[
  {id:'ladder',set:{a:4,b:3,h:0},obj:'ladder'},
  {id:'tv',set:{a:0.68,b:1.2,h:0},obj:'tv'},
  {id:'park',set:{a:60,b:80,h:0},obj:'park'},
  {id:'ramp',set:{a:0.5,b:6,h:0},obj:'ramp'},
  {id:'proof',set:{a:3,b:4,h:0},obj:'proof'},
  {id:'box',set:{a:4,b:3,h:12},obj:'box'}
],
calc(p){ const c=Math.hypot(p.a,p.b); return {c,A:p.a*p.a,B:p.b*p.b,C:c*c,ang:Math.atan2(p.a,p.b)/RAD}; },
vals(p,r,ex){ if(ex.id==='box') return [['a, b, h',fmt(p.a)+', '+fmt(p.b)+', '+fmt(p.h)+' m'],[tx('v.d1'),fmt(Math.hypot(p.a,p.b))+' m'],[tx('v.d3'),fmt(Math.hypot(p.a,p.b,p.h))+' m']];
  if(ex.id==='proof') return [['a, b',fmt(p.a)+', '+fmt(p.b)],['(a + b)²',fmt((p.a+p.b)**2)],['4 × ½ab',fmt(2*p.a*p.b)],['c²',fmt(r.C)]];
  return [[exT(this,ex,'la')+' a',fmt(p.a)+' m'],[exT(this,ex,'lb')+' b',fmt(p.b)+' m'],['a²',fmt(r.A)],['b²',fmt(r.B)],['a² + b² = c²',fmt(r.C)],[exT(this,ex,'lc')+' c',fmt(r.c)+' m'],[tx('v.ang'),fmt(r.ang,1)+'°']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, a=f(p.a), b=f(p.b), id=ex.id, N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  const idea=S('idea');
  if(id==='box'){ const d1=Math.hypot(p.a,p.b), d=Math.hypot(p.a,p.b,p.h), v={a,b,h:f(p.h),s2:f(p.a*p.a+p.b*p.b),d1:f(d1),eq:eq(N(d1)**2+N(p.h)**2,d*d),dd:f(d*d),d:f(d)};
    out.push(S('boxQ',v)); out.push(idea);
    out.push(S(eq(N(d1)**2,p.a*p.a+p.b*p.b)==='='?'boxFloor':'boxFloorA',v));
    out.push(p.h>0?S(Math.abs(d-N(d))<1e-9?'boxUp':'boxUpA',v):S('boxFlat'));
    out.push(S('boxTry')); return out; }
  if(id==='proof'){ const s=(p.a+p.b)**2, t=2*p.a*p.b, v={a,b,ab:f(p.a+p.b),s:f(s),t:f(t),aa:f(p.a*p.a),bb:f(p.b*p.b),C:f(r.C)};
    out.push(S('proofQ',v)); out.push(idea);
    out.push(S('proofSq',v));
    out.push(S('proofEnd',v));
    out.push(S('proofTry')); return out; }
  const v={a,b,A:f(r.A),B:f(r.B),C:f(r.C),c:f(r.c),e1:eq(N(p.a)**2,r.A),e2:eq(N(p.b)**2,r.B),e3:eq(N(r.A)+N(r.B),r.C),eq:Math.abs(r.c*r.c-r.C)<1e-9&&Math.abs(r.c-N(r.c))<1e-9?'=':'≈',ab:f(p.a+p.b),save:f(p.a+p.b-r.c),per:f(p.a/p.b*100,1)};
  out.push(S(['ladder','tv','park','ramp'].includes(id)?id:'ladder',v));
  out.push(idea);
  out.push(S('squares',v));
  out.push(S('root',v)+(id==='park'?' '+S('parkSave',v):id==='ramp'?' '+S(p.a/p.b>1/12?'rampSteep':'rampGentle',v):''));
  out.push(S('try')); return out; },
talk(p,r,ex){ if(ex.id==='proof') return [tx('t1.proof',{s:fmt((p.a+p.b)**2),t:fmt(2*p.a*p.b),C:fmt(r.C)}),tx('t2.proof'),tx('t5'),tx('t4')];
  if(ex.id==='box') return [tx('t1.box',{d1:fmt(Math.hypot(p.a,p.b)),d:fmt(Math.hypot(p.a,p.b,p.h))}),tx('t2.box'),tx('t5'),tx('t4')];
  return [tx('t1',{a:fmt(p.a),A:fmt(r.A),b:fmt(p.b),B:fmt(r.B)}),tx('t2',{A:fmt(r.A),B:fmt(r.B),C:fmt(r.C),c:fmt(r.c)}),
  tx('t3.'+ex.id,{e:fmt(p.a+p.b),s:fmt(p.a+p.b-r.c),p:fmt(p.a/p.b*100,1)}),tx('t4')]; },
drawP2(c,W,H,p,t,ex){ const fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1), a=p.a, b=p.b; sky(c,W,H,THEME.sky,THEME.sky); c.save();
  if(ex.id==='proof'){ const S=380/(a+b), A=a*S, B=b*S, x0=60, y0=80, L=A+B;
    // left: four triangles around the tilted square c²; right: the same four triangles leave a² and b²
    const tri=(pts,col)=>{ c.fillStyle=col; c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.stroke(); };
    c.fillStyle=THEME.gold; c.globalAlpha=0.35; c.fillRect(x0,y0,L,L); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x0,y0,L,L);
    const T1=[[x0,y0],[x0+A,y0],[x0,y0+B]], T2=[[x0+A,y0],[x0+L,y0],[x0+L,y0+A]], T3=[[x0+L,y0+A],[x0+L,y0+L],[x0+B,y0+L]], T4=[[x0+B,y0+L],[x0,y0+L],[x0,y0+B]];
    [T1,T2,T3,T4].forEach(T=>tri(T,'#4fc3f7')); label(c,'c²',x0+L/2,y0+L/2,THEME.ink,20);
    const x1=500, m=k; c.fillStyle=THEME.force; c.globalAlpha=0.35; c.fillRect(x1,y0,A,A); c.fillStyle=THEME.vel; c.fillRect(x1+A,y0+A,B,B); c.globalAlpha=1; c.strokeRect(x1,y0,L,L);
    tri([[x1+A,y0],[x1+L,y0],[x1+A,y0+A]],'#4fc3f7'); tri([[x1+L,y0],[x1+L,y0+A],[x1+A,y0+A]],'#4fc3f7'); tri([[x1,y0+A],[x1+A,y0+A],[x1,y0+L]],'#4fc3f7'); tri([[x1+A,y0+A],[x1+A,y0+L],[x1,y0+L]],'#4fc3f7');
    label(c,'a²',x1+A/2,y0+A/2,THEME.force,18); label(c,'b²',x1+A+B/2,y0+A+B/2,THEME.vel,18);
    label(c,'(a + b)² − 4 × ½ab',W/2,y0+L+40,THEME.ink,16); readout(c,['c² = a² + b²',fmt(a*a+b*b)+' = '+fmt(a*a)+' + '+fmt(b*b)],W-260,440*m+20*(1-m));
  } else { const h=p.h||0, d2=Math.hypot(a,b), d3=Math.hypot(a,b,h), s=Math.min(220/Math.max(a,b,h,1e-6),220/Math.max(a,b,h,1e-6)), ox=260, oy=420, dx=0.6, dy=0.4;
    const P=(x,y,z)=>[ox+x*s+y*s*dx,oy-z*s-y*s*dy];
    c.strokeStyle=THEME.ink; c.lineWidth=2; const E=[[0,0,0,a,0,0],[a,0,0,a,b,0],[a,b,0,0,b,0],[0,b,0,0,0,0],[0,0,h,a,0,h],[a,0,h,a,b,h],[a,b,h,0,b,h],[0,b,h,0,0,h],[0,0,0,0,0,h],[a,0,0,a,0,h],[a,b,0,a,b,h],[0,b,0,0,b,h]];
    E.forEach(e=>{ c.beginPath(); c.moveTo(...P(e[0],e[1],e[2])); c.lineTo(...P(e[3],e[4],e[5])); c.stroke(); });
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(...P(0,0,0)); c.lineTo(...P(a,b,0)); c.stroke(); c.setLineDash([]);
    const f=k; c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,0,0)); c.lineTo(...P(a*f,b*f,h*f)); c.stroke();
    label(c,'a = '+fmt(a)+' m',...P(a/2,0,0).map((v,i)=>i?v+20:v),THEME.ink,14); label(c,'h = '+fmt(h)+' m',P(a,0,h/2)[0]+40,P(a,0,h/2)[1],THEME.ink,14);
    readout(c,['d₁ = √(a² + b²) = '+fmt(d2)+' m','d = √(d₁² + h²) = √(a² + b² + h²)','d = '+fmt(d3)+' m'],W-380,24); }
  c.restore(); },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='proof'||ex.id==='box') return this.drawP2(c,W,H,p,t,ex);
  sky(c,W,H,THEME.sky,THEME.sky);
  const sc=Math.min(300/p.a,430/p.b), ox=190, oy=430, A=p.a*sc, B=p.b*sc;
  const ph=(t%7)/7, k=clamp((ph-0.1)/0.5,0,1);
  // context
  if(ex.obj==='ladder'){ c.fillStyle='#b5651d'; c.fillRect(ox-28,oy-A-60,28,A+60); c.fillStyle='#7cb342'; c.fillRect(0,oy,W,H-oy); c.strokeStyle='#e0c068'; c.lineWidth=8; c.beginPath(); c.moveTo(ox+B,oy); c.lineTo(ox,oy-A); c.stroke(); }
  else if(ex.obj==='tv'){ c.fillStyle='#222'; c.fillRect(ox-8,oy-A-8,B+16,A+16); const g=c.createLinearGradient(ox,oy-A,ox+B,oy); g.addColorStop(0,'#1d6fa5'); g.addColorStop(1,'#64c5ff'); c.fillStyle=g; c.fillRect(ox,oy-A,B,A); c.fillStyle='#444'; c.fillRect(ox+B/2-30,oy+8,60,24); }
  else if(ex.obj==='park'){ c.fillStyle='#4caf50'; c.fillRect(ox,oy-A,B,A); c.strokeStyle='#e8d9a8'; c.lineWidth=10; c.strokeRect(ox,oy-A,B,A); const w=(t*0.15)%1; person(c,ox+B*w,oy-A+A*w+10,0.5,'#ffd166'); }
  else { c.fillStyle='#9e9e9e'; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox+B,oy); c.lineTo(ox+B,oy-A); c.closePath(); c.fill(); c.fillStyle='#7cb342'; c.fillRect(0,oy,W,H-oy); }
  // triangle
  const P0=[ox,oy],P1=[ox+B,oy],P2=ex.obj==='ramp'?[ox+B,oy-A]:[ox,oy-A];
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(...P0); c.lineTo(...P1); c.lineTo(...P2); c.closePath(); c.stroke();
  const RA=ex.obj==='ramp'?P1:P0; c.strokeRect(RA[0]+(ex.obj==='ramp'?-16:0),RA[1]-16,16,16);
  // squares on the two short sides, filling in
  c.globalAlpha=0.28+0.25*k; c.fillStyle=THEME.force; const sa=Math.min(A,160)*(0.4+0.6*k), sb=Math.min(B,160)*(0.4+0.6*k);
  if(ex.obj==='ramp'){ c.fillRect(P1[0]+4,P1[1]-sa,sa,sa); c.fillStyle=THEME.vel; c.fillRect(P0[0]+B/2-sb/2,P0[1]+4,sb,Math.min(sb,90)); }
  else { c.fillRect(P0[0]-4-sa,P0[1]-sa,sa,sa); c.fillStyle=THEME.vel; c.fillRect(P0[0]+B/2-sb/2,P0[1]+4,sb,Math.min(sb,90)); }
  c.globalAlpha=1;
  label(c,'a = '+fmt(p.a)+' m',ex.obj==='ramp'?P1[0]+70:P0[0]-70,oy-A/2,THEME.force);
  label(c,'b = '+fmt(p.b)+' m',ox+B/2,oy+36,THEME.vel);
  const mx=(P1[0]+P2[0])/2, my=(P1[1]+P2[1])/2; label(c,'c = '+(k>=1?fmt(r.c)+' m':'?'),mx+40,my-24,THEME.gold,19);
  readout(c,[`a² = ${fmt(r.A)}`,`b² = ${fmt(r.B)}`,`a² + b² = ${k>=1?fmt(r.C):'…'}`,`c = √(a² + b²) = ${k>=1?fmt(r.c):'…'}`],W-300,24);
},
problems(p,r,ex){ if(ex.id==='proof'||ex.id==='box'){ const d3=Math.hypot(p.a,p.b,p.h); const cur=ex.id==='box'?{from:true,q:tx('q1.box',{a:fmt(p.a),b:fmt(p.b),h:fmt(p.h)}),steps:['d₁² = '+fmt(p.a)+'² + '+fmt(p.b)+'²','d² = d₁² + '+fmt(p.h)+'² = '+fmt(d3*d3)],ans:fmt(d3)+' m'}:{from:true,q:tx('q1.proof',{a:fmt(p.a),b:fmt(p.b)}),steps:['(a + b)² = c² + 4 × ½ab','a² + 2ab + b² = c² + 2ab → c² = a² + b² = '+fmt(r.C)],ans:'c = '+fmt(r.c)};
    const B=pick([[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9]]); const q2={q:tx('q5',{a:B[0],b:B[1],h:B[2]}),steps:['d² = a² + b² + h²',B[0]+'² + '+B[1]+'² + '+B[2]+'² = '+(B[3]*B[3])],ans:B[3]+' cm'};
    const T=pick([[5,12,13],[8,15,17],[7,24,25]]); const q3={q:tx('q2',{c:T[2],a:T[0]}),steps:[tx('s2a'),tx('s2b',{c:T[2],a:T[0],cc:T[2]*T[2],aa:T[0]*T[0],d:T[2]*T[2]-T[0]*T[0]})],ans:tx('a2',{h:T[1]})};
    const S=pick([[6,8],[9,12],[5,12]]), cc=Math.hypot(...S); const q4={q:tx('q3',{a:S[0],b:S[1],c:cc}),steps:[S[0]+'² + '+S[1]+'² = '+(S[0]*S[0]+S[1]*S[1]),cc+'² = '+cc*cc,tx('s3c')],ans:tx('a3')};
    return [cur,q2,q3,q4]; }

  const cur={from:true,q:tx('q1',{a:fmt(p.a),b:fmt(p.b),lc:exT(this,ex,'lc')}),steps:['c² = a² + b²',`c² = ${fmt(p.a)}² + ${fmt(p.b)}² = ${fmt(r.A)} + ${fmt(r.B)} = ${fmt(r.C)}`,`c = √${fmt(r.C)}`],ans:`c = ${fmt(r.c)} m`};
  const Tr=pick([[5,12,13],[8,15,17],[7,24,25],[9,12,15]]);
  const q2={q:tx('q2',{c:Tr[2],a:Tr[0]}),steps:[tx('s2a'),tx('s2b',{c:Tr[2],a:Tr[0],cc:Tr[2]*Tr[2],aa:Tr[0]*Tr[0],d:Tr[2]*Tr[2]-Tr[0]*Tr[0]})],ans:tx('a2',{h:Tr[1]})};
  const S2=pick([[6,8],[9,12],[12,16]]);
  const q3={q:tx('q3',{a:S2[0],b:S2[1],c:Math.hypot(...S2)}),steps:[`${S2[0]}² + ${S2[1]}² = ${S2[0]*S2[0]+S2[1]*S2[1]}`,`${Math.hypot(...S2)}² = ${Math.hypot(...S2)**2}`,tx('s3c')],ans:tx('a3')};
  const w=pick([30,40,60]), h=w*3/4;
  const q4={q:tx('q4',{w,h}),steps:[tx('s4a',{w,h,d:w*1.25}),tx('s4b',{w,h,s:w+h})],ans:tx('a4',{d:fmt(w+h-w*1.25)})};
  const B=pick([[2,3,6,7],[1,4,8,9],[2,6,9,11]]); const q5={q:tx('q5',{a:B[0],b:B[1],h:B[2]}),steps:['d² = a² + b² + h²',B[0]+'² + '+B[1]+'² + '+B[2]+'² = '+(B[3]*B[3])],ans:B[3]+' cm'};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const ex=x.ex;
  const ls=nums.filter(n=>n.kind==='length'); if(ls[0]) setP('a',ls[0].v,exT(this,ex,'la')+' = '+fmt(ls[0].v)+' m'); if(ls[1]) setP('b',ls[1].v,exT(this,ex,'lb')+' = '+fmt(ls[1].v)+' m');
  if(!ls.length){ const bare=nums.filter(n=>!n.kind); if(bare[0]) setP('a',bare[0].v); if(bare[1]) setP('b',bare[1].v); bare.slice(0,2).forEach(n=>n.kind='used'); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","ladder 4 m up a wall, foot 3 m out","ladder",{"a":4,"b":3}],
  ["en","tv screen 0.68 m high and 1.2 m wide","tv",{"a":0.68,"b":1.2}],
  ["en","park shortcut across a 60 m by 80 m field","park",{"a":60,"b":80}],
  ["en","wheelchair ramp: rise 0.5 m, run 6 m","ramp",{"a":0.5,"b":6}],
  ["es","escalera de 4 m de altura en una pared, pie a 3 m","ladder",{"a":4,"b":3}],
  ["hi","सीढ़ी दीवार पर 4 m ऊपर, नीचे का सिरा 3 m दूर","ladder",{"a":4,"b":3}],
  ["te","నిచ్చెన గోడపై 4 m ఎత్తు, అడుగు 3 m దూరం","ladder",{"a":4,"b":3}],
  ["ta","சுவரில் சாய்ந்த ஏணி 4 m உயரம், அடி 3 m தொலைவில்","ladder",{"a":4,"b":3}],
  ["kn","ಏಣಿ ಗೋಡೆಯ ಮೇಲೆ 4 m ಎತ್ತರ, ಬುಡ 3 m ದೂರ","ladder",{"a":4,"b":3}],
  ["en","proof of pythagoras with four triangles in a square, a = 3, b = 4","proof",{"a":3,"b":4}],
  ["en","space diagonal of a box 4 m by 3 m by 12 m in 3D","box",{"a":4,"b":3,"h":12}],
  ["es","demostración de pitágoras con cuatro triángulos en un cuadrado, 3 y 4","proof",{"a":3,"b":4}],
  ["hi","डिब्बे का विकर्ण 3D में: 4 मीटर, 3 मीटर, 12 मीटर","box",{"a":4,"b":3,"h":12}],
  ["te","పైథాగరస్ నిరూపణ: చతురస్రంలో నాలుగు త్రిభుజాలు, 3, 4","proof",{"a":3,"b":4}],
  ["ta","பெட்டியின் வெளி மூலைவிட்டம் 3D: 4 மீட்டர், 3 மீட்டர், 12 மீட்டர்","box",{"a":4,"b":3,"h":12}],
  ["kn","ಪೈಥಾಗೊರಸ್ ಸಾಧನೆ: ಚೌಕದಲ್ಲಿ ನಾಲ್ಕು ತ್ರಿಭುಜಗಳು, 3, 4","proof",{"a":3,"b":4}]
],
// every string, by language; keys are written without the "pyth." prefix
i18n:{
 en:{
  "sw.idea":"In a <b>right triangle</b> (one square corner), the longest side c is opposite the square corner. <b>Pythagoras</b>: a × a + b × b = c × c. (a² means a × a, \"a squared\".)","sw.boxQ":"A box is {a} m long, {b} m wide and {h} m tall. How long a pole fits from a bottom corner to the opposite top corner?","sw.boxFloor":"Floor diagonal first: {a}² + {b}² = {s2}, so it is {d1} m.","sw.boxFloorA":"Floor diagonal first: {a}² + {b}² = {s2}, so it is about {d1} m.","sw.boxUp":"Then a second right triangle stands up from the floor: {d1}² + {h}² {eq} {dd}, so the pole is <b>{d} m</b>.","sw.boxUpA":"Then a second right triangle stands up from the floor: {d1}² + {h}² {eq} {dd}, so the pole is about <b>{d} m</b>.","sw.boxFlat":"The height is 0, so the box is flat: the longest pole is just the floor diagonal.","sw.boxTry":"Try it: make the box taller. The space diagonal grows.","sw.proofQ":"Why is Pythagoras true? Take a right triangle with short sides {a} and {b}.","sw.proofSq":"Put four copies inside a big square of side {a} + {b}. Its area is ({ab})² = {s}. The four triangles together cover 4 × half × {a} × {b} = {t}.","sw.proofEnd":"Left picture: what is left is one square c × c. Right picture: the same space is a × a plus b × b. So c² = {aa} + {bb} = <b>{C}</b>.","sw.proofTry":"Try it: change a or b. The two leftover areas always match.","sw.ladder":"A ladder leans on a wall. It reaches {a} m up, with its foot {b} m from the wall. How long is the ladder?","sw.tv":"A TV screen is {a} m tall and {b} m wide. TV size is measured corner to corner. How long is that?","sw.park":"A park is {a} m by {b} m. How long is the shortcut straight across?","sw.ramp":"A ramp rises {a} m over a ground length of {b} m. How long is the ramp?","sw.squares":"{a}² {e1} {A} and {b}² {e2} {B}. Add: {A} + {B} {e3} {C}.","sw.root":"c is the square root of {C} (the number that times itself gives {C}) {eq} <b>{c} m</b>.","sw.parkSave":"Walking round the edges is {ab} m, so the shortcut saves {save} m.","sw.rampSteep":"The ramp rises {per} m for every 100 m along: steeper than the usual 1-in-12 rule for wheelchairs.","sw.rampGentle":"The ramp rises {per} m for every 100 m along: gentle enough for a wheelchair (rules say at most about 1 in 12).","sw.try":"Try it: set the sides to 5 and 12. The long side comes out exactly 13.",
  "name":"Pythagoras' Theorem",
  "fsub":"in a right-angled triangle, c is the side opposite the right angle",
  "idea":"The square on the longest side equals the two smaller squares added together.",
  "p.a":"side a","p.b":"side b",
  "ex.ladder":"🪜 Ladder on a wall","ex.tv":"📺 TV screen size","ex.park":"🌳 Park shortcut","ex.ramp":"♿ Wheelchair ramp",
  "ladder.la":"height up the wall","ladder.lb":"foot from the wall","ladder.lc":"ladder",
  "tv.la":"height","tv.lb":"width","tv.lc":"diagonal (screen size)",
  "park.la":"one side","park.lb":"other side","park.lc":"shortcut",
  "ramp.la":"rise","ramp.lb":"run","ramp.lc":"ramp length",
  "v.ang":"angle at the ground",
  "t1":"Square the two shorter sides: {a}² = {A} and {b}² = {B}.",
  "t2":"Add them: {A} + {B} = {C}, then take the square root: c = {c} m.",
  "t3.ladder":"Ask: the ladder is 5 m; how far up the wall does it reach if the foot is 3 m out? (Work backwards: √(25 − 9) = 4.)","t3.tv":"TV sizes are the diagonal: a \"55-inch\" TV is 55 inches corner to corner, not across.",
  "t3.park":"Walking the edges is {e} m; the shortcut saves {s} m.","t3.ramp":"Building rules limit how steep a ramp may be: here the rise is only {p} % of the run.",
  "t4":"Famous whole-number triples: 3-4-5, 5-12-13, 8-15-17, 6-8-10.",
  "q1":"On the board: the two shorter sides are {a} m and {b} m. How long is the {lc}?",
  "q2":"A {c} m ladder leans on a wall with its foot {a} m from the wall. How high up the wall does it reach?",
  "s2a":"height² = ladder² − foot²",
  "s2b":"height² = {c}² − {a}² = {cc} − {aa} = {d}",
  "a2":"height = {h} m",
  "q3":"Is a triangle with sides {a} cm, {b} cm and {c} cm right-angled?",
  "s3c":"They are equal",
  "a3":"Yes: it is right-angled (converse of Pythagoras)",
  "q4":"A rectangular field is {w} m by {h} m. How much shorter is walking across the diagonal than along two edges?",
  "s4a":"Diagonal = √({w}² + {h}²) = {d} m",
  "s4b":"Two edges = {w} + {h} = {s} m",
  "a4":"{d} m shorter",
  "p.h":"height h (3D box only)",
  "ex.proof":"🧩 Proof: four triangles in a square",
  "ex.box":"📦 Box in 3D: space diagonal",
  "proof.la":"a",
  "proof.lb":"b",
  "proof.lc":"c",
  "box.la":"length",
  "box.lb":"width",
  "box.lc":"space diagonal",
  "v.d1":"floor diagonal",
  "v.d3":"space diagonal",
  "t1.proof":"The big square has area (a + b)² = {s}. Take away the four triangles (4 × ½ab = {t}) in either arrangement: the left leaves c², the right leaves a² + b², so c² = a² + b² = {C}.",
  "t2.proof":"This is one of hundreds of proofs; Bhaskara and the Chinese 'Zhoubi' used rearranged pieces too. The converse also holds: if a² + b² = c², the angle is 90°.",
  "t1.box":"Use Pythagoras twice: the floor diagonal is {d1} m, then with the height the space diagonal is {d} m = √(a² + b² + h²).",
  "t2.box":"That is how to check whether a long pole fits in a box or a room.",
  "t5":"Pythagoras works in 3D, on maps (distance between two points) and in every right triangle hidden in a shape.",
  "q1.proof":"On the board: use the four-triangle picture with a = {a} and b = {b} to find c.",
  "q1.box":"On the board: a box is {a} m × {b} m × {h} m. How long is its space diagonal?",
  "q5":"Will a stick of length d fit corner to corner in a {a} cm × {b} cm × {h} cm box? Find d."
 },
 es:{
  "sw.idea":"En un <b>triángulo rectángulo</b> (con una esquina recta), el lado más largo c está frente a la esquina recta. <b>Pitágoras</b>: a × a + b × b = c × c. (a² significa a × a, \"a al cuadrado\".)","sw.boxQ":"Una caja mide {a} m de largo, {b} m de ancho y {h} m de alto. ¿Qué largo tiene la vara que cabe desde una esquina de abajo hasta la esquina de arriba opuesta?","sw.boxFloor":"Primero la diagonal del suelo: {a}² + {b}² = {s2}, así que mide {d1} m.","sw.boxFloorA":"Primero la diagonal del suelo: {a}² + {b}² = {s2}, así que mide unos {d1} m.","sw.boxUp":"Luego un segundo triángulo rectángulo se levanta desde el suelo: {d1}² + {h}² {eq} {dd}, así que la vara mide <b>{d} m</b>.","sw.boxUpA":"Luego un segundo triángulo rectángulo se levanta desde el suelo: {d1}² + {h}² {eq} {dd}, así que la vara mide unos <b>{d} m</b>.","sw.boxFlat":"La altura es 0, así que la caja es plana: la vara más larga es solo la diagonal del suelo.","sw.boxTry":"Pruébalo: haz la caja más alta. La diagonal espacial crece.","sw.proofQ":"¿Por qué es cierto Pitágoras? Toma un triángulo rectángulo con lados cortos {a} y {b}.","sw.proofSq":"Pon cuatro copias dentro de un cuadrado grande de lado {a} + {b}. Su área es ({ab})² = {s}. Los cuatro triángulos juntos cubren 4 × la mitad de {a} × {b} = {t}.","sw.proofEnd":"Dibujo de la izquierda: lo que queda es un cuadrado c × c. Dibujo de la derecha: el mismo espacio es a × a más b × b. Así que c² = {aa} + {bb} = <b>{C}</b>.","sw.proofTry":"Pruébalo: cambia a o b. Las dos áreas que sobran siempre coinciden.","sw.ladder":"Una escalera se apoya en una pared. Llega a {a} m de altura, con el pie a {b} m de la pared. ¿Cuánto mide la escalera?","sw.tv":"Una pantalla de TV mide {a} m de alto y {b} m de ancho. El tamaño de una TV se mide de esquina a esquina. ¿Cuánto es?","sw.park":"Un parque mide {a} m por {b} m. ¿Cuánto mide el atajo que lo cruza en línea recta?","sw.ramp":"Una rampa sube {a} m a lo largo de {b} m de suelo. ¿Cuánto mide la rampa?","sw.squares":"{a}² {e1} {A} y {b}² {e2} {B}. Suma: {A} + {B} {e3} {C}.","sw.root":"c es la raíz cuadrada de {C} (el número que multiplicado por sí mismo da {C}) {eq} <b>{c} m</b>.","sw.parkSave":"Rodear por los bordes son {ab} m, así que el atajo ahorra {save} m.","sw.rampSteep":"La rampa sube {per} m por cada 100 m de largo: más empinada que la regla habitual de 1 en 12 para sillas de ruedas.","sw.rampGentle":"La rampa sube {per} m por cada 100 m de largo: es lo bastante suave para una silla de ruedas (las normas piden como mucho 1 en 12).","sw.try":"Pruébalo: pon los lados en 5 y 12. El lado largo sale exactamente 13.",
  "name":"Teorema de Pitágoras",
  "fsub":"en un triángulo rectángulo, c es el lado opuesto al ángulo recto",
  "idea":"El cuadrado del lado más largo es igual a la suma de los cuadrados de los otros dos lados.",
  "p.a":"lado a","p.b":"lado b",
  "ex.ladder":"🪜 Escalera en una pared","ex.tv":"📺 Tamaño de pantalla de TV","ex.park":"🌳 Atajo por el parque","ex.ramp":"♿ Rampa para silla de ruedas",
  "ladder.la":"altura en la pared","ladder.lb":"pie desde la pared","ladder.lc":"escalera",
  "tv.la":"alto","tv.lb":"ancho","tv.lc":"diagonal (tamaño de pantalla)",
  "park.la":"un lado","park.lb":"otro lado","park.lc":"atajo",
  "ramp.la":"altura","ramp.lb":"base","ramp.lc":"largo de la rampa",
  "v.ang":"ángulo con el suelo",
  "t1":"Eleva al cuadrado los dos lados cortos: {a}² = {A} y {b}² = {B}.",
  "t2":"Súmalos: {A} + {B} = {C}, y saca la raíz cuadrada: c = {c} m.",
  "t3.ladder":"Pregunta: la escalera mide 5 m; ¿qué altura alcanza en la pared si el pie está a 3 m? (Al revés: √(25 − 9) = 4.)","t3.tv":"El tamaño de una TV es la diagonal: una TV de \"55 pulgadas\" mide 55 pulgadas de esquina a esquina, no de lado a lado.",
  "t3.park":"Por los bordes son {e} m; el atajo ahorra {s} m.","t3.ramp":"Las normas de construcción limitan la inclinación de una rampa: aquí la altura es solo el {p} % de la base.",
  "t4":"Ternas famosas de números enteros: 3-4-5, 5-12-13, 8-15-17, 6-8-10.",
  "q1":"En la pizarra: los dos lados cortos miden {a} m y {b} m. ¿Cuánto mide la hipotenusa ({lc})?",
  "q2":"Una escalera de {c} m está apoyada en una pared, con el pie a {a} m de la pared. ¿Qué altura alcanza en la pared?",
  "s2a":"altura² = escalera² − pie²",
  "s2b":"altura² = {c}² − {a}² = {cc} − {aa} = {d}",
  "a2":"altura = {h} m",
  "q3":"¿Es rectángulo un triángulo de lados {a} cm, {b} cm y {c} cm?",
  "s3c":"Son iguales",
  "a3":"Sí: es un triángulo rectángulo (recíproco del teorema de Pitágoras)",
  "q4":"Un terreno rectangular mide {w} m por {h} m. ¿Cuánto más corto es cruzar por la diagonal que ir por dos bordes?",
  "s4a":"La diagonal = √({w}² + {h}²) = {d} m",
  "s4b":"Dos bordes = {w} + {h} = {s} m",
  "a4":"{d} m más corto",
  "p.h":"altura h (solo caja 3D)",
  "ex.proof":"🧩 Demostración: cuatro triángulos en un cuadrado",
  "ex.box":"📦 Caja en 3D: diagonal espacial",
  "proof.la":"a",
  "proof.lb":"b",
  "proof.lc":"c",
  "box.la":"largo",
  "box.lb":"ancho",
  "box.lc":"diagonal espacial",
  "v.d1":"diagonal del suelo",
  "v.d3":"diagonal espacial",
  "t1.proof":"El cuadrado grande tiene área (a + b)² = {s}. Quita los cuatro triángulos (4 × ½ab = {t}) en cada disposición: a la izquierda queda c², a la derecha a² + b², así que c² = a² + b² = {C}.",
  "t2.proof":"Es una de cientos de demostraciones; Bhaskara y el libro chino «Zhoubi» también reordenaban piezas. El recíproco también vale: si a² + b² = c², el ángulo mide 90°.",
  "t1.box":"Usa Pitágoras dos veces: la diagonal del suelo mide {d1} m y, con la altura, la diagonal espacial mide {d} m = √(a² + b² + h²).",
  "t2.box":"Así se comprueba si una vara larga cabe en una caja o una habitación.",
  "t5":"Pitágoras funciona en 3D, en mapas (distancia entre dos puntos) y en cada triángulo rectángulo escondido en una figura.",
  "q1.proof":"En la pizarra: usa la figura de los cuatro triángulos con a = {a} y b = {b} para hallar c.",
  "q1.box":"En la pizarra: una caja mide {a} m × {b} m × {h} m. ¿Cuánto mide su diagonal espacial?",
  "q5":"¿Cabe una vara de longitud d de esquina a esquina en una caja de {a} cm × {b} cm × {h} cm? Halla d."
 },
 hi:{
  "sw.idea":"<b>समकोण त्रिभुज</b> (जिसका एक कोना सीधा, 90° हो) में सबसे लंबी भुजा c सीधे कोने के सामने होती है। <b>पाइथागोरस</b>: a × a + b × b = c × c। (a² का मतलब a × a, \"a का वर्ग\"।)","sw.boxQ":"एक डिब्बा {a} m लंबा, {b} m चौड़ा और {h} m ऊँचा है। नीचे के एक कोने से ऊपर के सामने वाले कोने तक कितनी लंबी छड़ आएगी?","sw.boxFloor":"पहले फ़र्श का विकर्ण: {a}² + {b}² = {s2}, इसलिए यह {d1} m है।","sw.boxFloorA":"पहले फ़र्श का विकर्ण: {a}² + {b}² = {s2}, इसलिए यह लगभग {d1} m है।","sw.boxUp":"फिर फ़र्श से ऊपर एक दूसरा समकोण त्रिभुज खड़ा होता है: {d1}² + {h}² {eq} {dd}, इसलिए छड़ <b>{d} m</b> की है।","sw.boxUpA":"फिर फ़र्श से ऊपर एक दूसरा समकोण त्रिभुज खड़ा होता है: {d1}² + {h}² {eq} {dd}, इसलिए छड़ लगभग <b>{d} m</b> की है।","sw.boxFlat":"ऊँचाई 0 है, इसलिए डिब्बा चपटा है: सबसे लंबी छड़ बस फ़र्श का विकर्ण है।","sw.boxTry":"करके देखिए: डिब्बे को ऊँचा कीजिए। अंतरिक्ष विकर्ण बढ़ता है।","sw.proofQ":"पाइथागोरस सही क्यों है? एक समकोण त्रिभुज लीजिए जिसकी छोटी भुजाएँ {a} और {b} हैं।","sw.proofSq":"इसकी चार प्रतियाँ {a} + {b} भुजा वाले एक बड़े वर्ग में रखिए। उसका क्षेत्रफल ({ab})² = {s} है। चारों त्रिभुज मिलकर 4 × आधा × {a} × {b} = {t} घेरते हैं।","sw.proofEnd":"बायाँ चित्र: बची जगह एक वर्ग c × c है। दायाँ चित्र: वही जगह a × a और b × b है। इसलिए c² = {aa} + {bb} = <b>{C}</b>।","sw.proofTry":"करके देखिए: a या b बदलिए। दोनों बची हुई जगहें हमेशा बराबर रहती हैं।","sw.ladder":"एक सीढ़ी दीवार से टिकी है। यह {a} m ऊपर तक पहुँचती है, और इसका पाँव दीवार से {b} m दूर है। सीढ़ी कितनी लंबी है?","sw.tv":"एक टीवी स्क्रीन {a} m ऊँची और {b} m चौड़ी है। टीवी का आकार एक कोने से सामने के कोने तक नापा जाता है। वह कितना है?","sw.park":"एक पार्क {a} m × {b} m का है। सीधे आर-पार का छोटा रास्ता कितना लंबा है?","sw.ramp":"एक रैंप {b} m की ज़मीनी लंबाई में {a} m ऊपर उठता है। रैंप कितना लंबा है?","sw.squares":"{a}² {e1} {A} और {b}² {e2} {B}। जोड़िए: {A} + {B} {e3} {C}।","sw.root":"c, {C} का वर्गमूल है (वह संख्या जिसे खुद से गुणा करने पर {C} बनता है) {eq} <b>{c} m</b>।","sw.parkSave":"किनारों से घूमकर जाना {ab} m है, इसलिए छोटा रास्ता {save} m बचाता है।","sw.rampSteep":"रैंप हर 100 m आगे बढ़ने पर {per} m उठता है: यह व्हीलचेयर के सामान्य 12 में 1 वाले नियम से ज़्यादा ढलवाँ है।","sw.rampGentle":"रैंप हर 100 m आगे बढ़ने पर {per} m उठता है: यह व्हीलचेयर के लिए काफ़ी हल्का है (नियम कहते हैं अधिक से अधिक लगभग 12 में 1)।","sw.try":"करके देखिए: भुजाएँ 5 और 12 रखिए। लंबी भुजा ठीक 13 आती है।",
  "name":"पाइथागोरस प्रमेय",
  "fsub":"समकोण त्रिभुज में c समकोण के सामने की भुजा (कर्ण) है",
  "idea":"सबसे लंबी भुजा पर बना वर्ग बाकी दो भुजाओं पर बने वर्गों के योग के बराबर होता है।",
  "p.a":"भुजा a","p.b":"भुजा b",
  "ex.ladder":"🪜 दीवार पर सीढ़ी","ex.tv":"📺 टीवी स्क्रीन का आकार","ex.park":"🌳 पार्क का छोटा रास्ता","ex.ramp":"♿ व्हीलचेयर रैंप",
  "ladder.la":"दीवार पर ऊँचाई","ladder.lb":"दीवार से पाँव की दूरी","ladder.lc":"सीढ़ी",
  "tv.la":"ऊँचाई","tv.lb":"चौड़ाई","tv.lc":"विकर्ण (स्क्रीन का आकार)",
  "park.la":"एक भुजा","park.lb":"दूसरी भुजा","park.lc":"छोटा रास्ता",
  "ramp.la":"ऊँचाई","ramp.lb":"क्षैतिज दूरी","ramp.lc":"रैंप की लंबाई",
  "v.ang":"ज़मीन पर कोण",
  "t1":"दोनों छोटी भुजाओं का वर्ग कीजिए: {a}² = {A} और {b}² = {B}।",
  "t2":"इन्हें जोड़िए: {A} + {B} = {C}, फिर वर्गमूल लीजिए: c = {c} m।",
  "t3.ladder":"पूछिए: सीढ़ी 5 m लंबी है; अगर उसका पाँव दीवार से 3 m दूर है, तो वह दीवार पर कितनी ऊँचाई तक पहुँचेगी? (उल्टा हल कीजिए: √(25 − 9) = 4।)","t3.tv":"टीवी का आकार उसका विकर्ण होता है: \"55 इंच\" का टीवी कोने से कोने तक 55 इंच होता है, चौड़ाई में नहीं।",
  "t3.park":"किनारों से चलने पर {e} m; छोटा रास्ता {s} m बचाता है।","t3.ramp":"भवन नियम रैंप की ढलान सीमित करते हैं: यहाँ ऊँचाई क्षैतिज दूरी का केवल {p} % है।",
  "t4":"प्रसिद्ध पूर्णांक त्रिक: 3-4-5, 5-12-13, 8-15-17, 6-8-10।",
  "q1":"बोर्ड पर: दो छोटी भुजाएँ {a} m और {b} m हैं। कर्ण ({lc}) कितना लंबा है?",
  "q2":"{c} m लंबी सीढ़ी दीवार से टिकी है और उसका पाँव दीवार से {a} m दूर है। वह दीवार पर कितनी ऊँचाई तक पहुँचती है?",
  "s2a":"ऊँचाई² = सीढ़ी² − पाँव की दूरी²",
  "s2b":"ऊँचाई² = {c}² − {a}² = {cc} − {aa} = {d}",
  "a2":"ऊँचाई = {h} m",
  "q3":"क्या {a} cm, {b} cm और {c} cm भुजाओं वाला त्रिभुज समकोण त्रिभुज है?",
  "s3c":"दोनों बराबर हैं",
  "a3":"हाँ: यह समकोण त्रिभुज है (पाइथागोरस प्रमेय का विलोम)",
  "q4":"एक आयताकार मैदान {w} m × {h} m है। दो किनारों से चलने की तुलना में विकर्ण से जाना कितना छोटा है?",
  "s4a":"विकर्ण = √({w}² + {h}²) = {d} m",
  "s4b":"दो किनारे = {w} + {h} = {s} m",
  "a4":"{d} m छोटा",
  "p.h":"ऊँचाई h (केवल 3D डिब्बा)",
  "ex.proof":"🧩 उपपत्ति: वर्ग में चार त्रिभुज",
  "ex.box":"📦 3D डिब्बा: अंतरिक्ष विकर्ण",
  "proof.la":"a",
  "proof.lb":"b",
  "proof.lc":"c",
  "box.la":"लंबाई",
  "box.lb":"चौड़ाई",
  "box.lc":"अंतरिक्ष विकर्ण",
  "v.d1":"फ़र्श का विकर्ण",
  "v.d3":"अंतरिक्ष विकर्ण",
  "t1.proof":"बड़े वर्ग का क्षेत्रफल (a + b)² = {s}। दोनों व्यवस्थाओं में चार त्रिभुज (4 × ½ab = {t}) हटाइए: बाईं ओर c² बचता है, दाईं ओर a² + b², इसलिए c² = a² + b² = {C}।",
  "t2.proof":"यह सैकड़ों उपपत्तियों में से एक है; भास्कर और चीनी 'झोउबी' ने भी टुकड़े पुनर्व्यवस्थित किए। विलोम भी सत्य है: यदि a² + b² = c², तो कोण 90° है।",
  "t1.box":"पाइथागोरस दो बार लगाइए: फ़र्श का विकर्ण {d1} m, फिर ऊँचाई के साथ अंतरिक्ष विकर्ण {d} m = √(a² + b² + h²)।",
  "t2.box":"ऐसे ही जाँचते हैं कि लंबी छड़ डिब्बे या कमरे में आएगी या नहीं।",
  "t5":"पाइथागोरस 3D में, नक्शों पर (दो बिंदुओं की दूरी) और किसी आकृति में छिपे हर समकोण त्रिभुज में काम करता है।",
  "q1.proof":"बोर्ड पर: a = {a} और b = {b} के साथ चार-त्रिभुज चित्र से c ज्ञात कीजिए।",
  "q1.box":"बोर्ड पर: एक डिब्बा {a} m × {b} m × {h} m है। उसका अंतरिक्ष विकर्ण कितना है?",
  "q5":"क्या d लंबाई की छड़ {a} cm × {b} cm × {h} cm डिब्बे में कोने से कोने तक आएगी? d ज्ञात कीजिए।"
 },
 te:{
  "sw.idea":"<b>లంబకోణ త్రిభుజం</b>లో (ఒక మూల సరిగ్గా 90°) పొడవైన భుజం c ఆ లంబ మూలకు ఎదురుగా ఉంటుంది. <b>పైథాగరస్</b>: a × a + b × b = c × c. (a² అంటే a × a, \"a వర్గం\".)","sw.boxQ":"ఒక పెట్టె పొడవు {a} m, వెడల్పు {b} m, ఎత్తు {h} m. కింది ఒక మూల నుంచి పైన ఎదురు మూల వరకు ఎంత పొడవైన కర్ర పడుతుంది?","sw.boxFloor":"ముందు నేల కర్ణం: {a}² + {b}² = {s2}, కాబట్టి అది {d1} m.","sw.boxFloorA":"ముందు నేల కర్ణం: {a}² + {b}² = {s2}, కాబట్టి అది సుమారు {d1} m.","sw.boxUp":"తర్వాత నేల నుంచి పైకి రెండో లంబకోణ త్రిభుజం నిలుస్తుంది: {d1}² + {h}² {eq} {dd}, కాబట్టి కర్ర పొడవు <b>{d} m</b>.","sw.boxUpA":"తర్వాత నేల నుంచి పైకి రెండో లంబకోణ త్రిభుజం నిలుస్తుంది: {d1}² + {h}² {eq} {dd}, కాబట్టి కర్ర పొడవు సుమారు <b>{d} m</b>.","sw.boxFlat":"ఎత్తు 0, కాబట్టి పెట్టె చదునుగా ఉంది: పొడవైన కర్ర అంటే నేల కర్ణమే.","sw.boxTry":"ప్రయత్నించండి: పెట్టెను ఇంకా ఎత్తుగా చేయండి. అంతరాళ కర్ణం పెరుగుతుంది.","sw.proofQ":"పైథాగరస్ ఎందుకు నిజం? చిన్న భుజాలు {a}, {b} ఉన్న ఒక లంబకోణ త్రిభుజాన్ని తీసుకోండి.","sw.proofSq":"దాని నాలుగు నకళ్లను {a} + {b} భుజం ఉన్న పెద్ద చతురస్రంలో పెట్టండి. దాని వైశాల్యం ({ab})² = {s}. నాలుగు త్రిభుజాలు కలిసి ఆక్రమించేది 4 × సగం × {a} × {b} = {t}.","sw.proofEnd":"ఎడమ బొమ్మ: మిగిలింది ఒక చతురస్రం c × c. కుడి బొమ్మ: అదే స్థలం a × a, b × b కలిపి. కాబట్టి c² = {aa} + {bb} = <b>{C}</b>.","sw.proofTry":"ప్రయత్నించండి: a లేదా b మార్చండి. మిగిలిన రెండు వైశాల్యాలు ఎప్పుడూ సమానంగానే ఉంటాయి.","sw.ladder":"ఒక నిచ్చెన గోడకు ఆనుకుని ఉంది. అది {a} m ఎత్తు వరకు చేరుతుంది, దాని అడుగు గోడ నుంచి {b} m దూరంలో ఉంది. నిచ్చెన పొడవు ఎంత?","sw.tv":"ఒక టీవీ తెర ఎత్తు {a} m, వెడల్పు {b} m. టీవీ పరిమాణాన్ని ఒక మూల నుంచి ఎదురు మూల వరకు కొలుస్తారు. అది ఎంత?","sw.park":"ఒక పార్కు కొలతలు {a} m × {b} m. నేరుగా అడ్డంగా వెళ్లే దగ్గరి దారి పొడవు ఎంత?","sw.ramp":"ఒక ర్యాంప్ నేలపై {b} m పొడవులో {a} m పైకి లేస్తుంది. ర్యాంప్ పొడవు ఎంత?","sw.squares":"{a}² {e1} {A}, {b}² {e2} {B}. కలపండి: {A} + {B} {e3} {C}.","sw.root":"c అంటే {C} యొక్క వర్గమూలం (తనతో తానే గుణిస్తే {C} వచ్చే సంఖ్య) {eq} <b>{c} m</b>.","sw.parkSave":"అంచుల వెంట తిరిగి నడిస్తే {ab} m, కాబట్టి దగ్గరి దారి వల్ల ఆదా అయ్యేది {save} m.","sw.rampSteep":"ముందుకు ప్రతి 100 m కి ర్యాంప్ {per} m లేస్తుంది: వీల్‌చైర్ కోసం సాధారణ 12 కి 1 నియమం కంటే ఇది ఎక్కువ ఏటవాలు.","sw.rampGentle":"ముందుకు ప్రతి 100 m కి ర్యాంప్ {per} m లేస్తుంది: వీల్‌చైర్‌కు ఇది తగినంత మెల్లని వాలు (నియమాల ప్రకారం గరిష్ఠంగా సుమారు 12 కి 1).","sw.try":"ప్రయత్నించండి: భుజాలను 5, 12 గా పెట్టండి. పొడవైన భుజం సరిగ్గా 13 వస్తుంది.",
  "name":"పైథాగరస్ సిద్ధాంతం",
  "fsub":"లంబకోణ త్రిభుజంలో c అనేది లంబకోణానికి ఎదురుగా ఉన్న భుజం (కర్ణం)",
  "idea":"పొడవైన భుజంపై చతురస్రం మిగతా రెండు భుజాలపై చతురస్రాల మొత్తానికి సమానం.",
  "p.a":"భుజం a","p.b":"భుజం b",
  "ex.ladder":"🪜 గోడకు ఆనిన నిచ్చెన","ex.tv":"📺 టీవీ తెర పరిమాణం","ex.park":"🌳 పార్కులో దగ్గరి దారి","ex.ramp":"♿ వీల్‌చైర్ ర్యాంప్",
  "ladder.la":"గోడపై ఎత్తు","ladder.lb":"గోడ నుండి అడుగు దూరం","ladder.lc":"నిచ్చెన",
  "tv.la":"ఎత్తు","tv.lb":"వెడల్పు","tv.lc":"కర్ణం (తెర పరిమాణం)",
  "park.la":"ఒక భుజం","park.lb":"మరో భుజం","park.lc":"దగ్గరి దారి",
  "ramp.la":"ఎత్తు","ramp.lb":"క్షితిజ దూరం","ramp.lc":"ర్యాంప్ పొడవు",
  "v.ang":"నేల వద్ద కోణం",
  "t1":"రెండు చిన్న భుజాల వర్గాలు: {a}² = {A}, {b}² = {B}.",
  "t2":"వాటిని కలపండి: {A} + {B} = {C}, తర్వాత వర్గమూలం తీసుకోండి: c = {c} m.",
  "t3.ladder":"అడగండి: నిచ్చెన 5 m; అడుగు గోడ నుండి 3 m దూరంలో ఉంటే అది గోడపై ఎంత ఎత్తుకు చేరుతుంది? (వెనక్కి లెక్కించండి: √(25 − 9) = 4.)","t3.tv":"టీవీ పరిమాణం అంటే దాని కర్ణం: \"55 అంగుళాల\" టీవీ ఒక మూల నుండి ఎదురు మూలకు 55 అంగుళాలు, వెడల్పు కాదు.",
  "t3.park":"అంచుల వెంట నడిస్తే {e} m; దగ్గరి దారి {s} m ఆదా చేస్తుంది.","t3.ramp":"భవన నియమాలు ర్యాంప్ వాలును పరిమితం చేస్తాయి: ఇక్కడ ఎత్తు క్షితిజ దూరంలో {p} % మాత్రమే.",
  "t4":"ప్రసిద్ధ పూర్ణాంక త్రికాలు: 3-4-5, 5-12-13, 8-15-17, 6-8-10.",
  "q1":"బోర్డుపై: రెండు చిన్న భుజాలు {a} m, {b} m. కర్ణం ({lc}) పొడవు ఎంత?",
  "q2":"{c} m నిచ్చెన గోడకు ఆని ఉంది, దాని అడుగు గోడ నుండి {a} m దూరంలో ఉంది. అది గోడపై ఎంత ఎత్తుకు చేరుతుంది?",
  "s2a":"ఎత్తు² = నిచ్చెన² − అడుగు దూరం²",
  "s2b":"ఎత్తు² = {c}² − {a}² = {cc} − {aa} = {d}",
  "a2":"ఎత్తు = {h} m",
  "q3":"{a} cm, {b} cm, {c} cm భుజాలున్న త్రిభుజం లంబకోణ త్రిభుజమా?",
  "s3c":"రెండూ సమానం",
  "a3":"అవును: ఇది లంబకోణ త్రిభుజం (పైథాగరస్ సిద్ధాంత విపర్యయం)",
  "q4":"ఒక దీర్ఘచతురస్ర మైదానం {w} m × {h} m. రెండు అంచుల వెంట నడవడం కంటే కర్ణం వెంట వెళ్తే ఎంత దూరం తగ్గుతుంది?",
  "s4a":"కర్ణం = √({w}² + {h}²) = {d} m",
  "s4b":"రెండు అంచులు = {w} + {h} = {s} m",
  "a4":"{d} m తక్కువ",
  "p.h":"ఎత్తు h (3D పెట్టెకు మాత్రమే)",
  "ex.proof":"🧩 నిరూపణ: చతురస్రంలో నాలుగు త్రిభుజాలు",
  "ex.box":"📦 3D పెట్టె: అంతరాళ కర్ణం",
  "proof.la":"a",
  "proof.lb":"b",
  "proof.lc":"c",
  "box.la":"పొడవు",
  "box.lb":"వెడల్పు",
  "box.lc":"అంతరాళ కర్ణం",
  "v.d1":"నేల కర్ణం",
  "v.d3":"అంతరాళ కర్ణం",
  "t1.proof":"పెద్ద చతురస్ర వైశాల్యం (a + b)² = {s}. రెండు అమరికల్లోనూ నాలుగు త్రిభుజాలు (4 × ½ab = {t}) తీసేయండి: ఎడమవైపు c², కుడివైపు a² + b² మిగులుతాయి, కాబట్టి c² = a² + b² = {C}.",
  "t2.proof":"ఇది వందలాది నిరూపణల్లో ఒకటి; భాస్కరుడు, చైనా 'ఝౌబి' కూడా ముక్కలను మళ్లీ అమర్చారు. విపర్యయం కూడా నిజం: a² + b² = c² అయితే కోణం 90°.",
  "t1.box":"పైథాగరస్‌ను రెండుసార్లు వాడండి: నేల కర్ణం {d1} m, తర్వాత ఎత్తుతో అంతరాళ కర్ణం {d} m = √(a² + b² + h²).",
  "t2.box":"పొడవైన కర్ర పెట్టెలో లేదా గదిలో పడుతుందో లేదో ఇలా చూస్తారు.",
  "t5":"పైథాగరస్ 3D లో, పటాలపై (రెండు బిందువుల దూరం), ఆకారంలో దాగిన ప్రతి లంబకోణ త్రిభుజంలో పనిచేస్తుంది.",
  "q1.proof":"బోర్డుపై: a = {a}, b = {b} తో నాలుగు త్రిభుజాల చిత్రం వాడి c కనుక్కోండి.",
  "q1.box":"బోర్డుపై: ఒక పెట్టె {a} m × {b} m × {h} m. దాని అంతరాళ కర్ణం ఎంత?",
  "q5":"d పొడవు కర్ర {a} cm × {b} cm × {h} cm పెట్టెలో మూల నుండి మూలకు పడుతుందా? d కనుక్కోండి."
 },
 ta:{
  "sw.idea":"<b>செங்கோண முக்கோணத்தில்</b> (ஒரு மூலை சரியாக 90°) நீளமான பக்கம் c அந்தச் செங்கோண மூலைக்கு எதிரே இருக்கும். <b>பித்தாகரஸ்</b>: a × a + b × b = c × c. (a² என்றால் a × a, \"a இன் வர்க்கம்\".)","sw.boxQ":"ஒரு பெட்டியின் நீளம் {a} m, அகலம் {b} m, உயரம் {h} m. கீழே ஒரு மூலையிலிருந்து மேலே எதிர் மூலை வரை எவ்வளவு நீளக் கம்பு பொருந்தும்?","sw.boxFloor":"முதலில் தரை மூலைவிட்டம்: {a}² + {b}² = {s2}, எனவே அது {d1} m.","sw.boxFloorA":"முதலில் தரை மூலைவிட்டம்: {a}² + {b}² = {s2}, எனவே அது சுமார் {d1} m.","sw.boxUp":"பிறகு தரையிலிருந்து மேலே இரண்டாவது செங்கோண முக்கோணம் நிற்கிறது: {d1}² + {h}² {eq} {dd}, எனவே கம்பின் நீளம் <b>{d} m</b>.","sw.boxUpA":"பிறகு தரையிலிருந்து மேலே இரண்டாவது செங்கோண முக்கோணம் நிற்கிறது: {d1}² + {h}² {eq} {dd}, எனவே கம்பின் நீளம் சுமார் <b>{d} m</b>.","sw.boxFlat":"உயரம் 0, எனவே பெட்டி தட்டையானது: நீளமான கம்பு என்பது தரை மூலைவிட்டமே.","sw.boxTry":"முயன்று பாருங்கள்: பெட்டியை உயரமாக்குங்கள். வெளி மூலைவிட்டம் வளர்கிறது.","sw.proofQ":"பித்தாகரஸ் ஏன் உண்மை? சிறிய பக்கங்கள் {a}, {b} கொண்ட ஒரு செங்கோண முக்கோணத்தை எடுங்கள்.","sw.proofSq":"அதன் நான்கு நகல்களை {a} + {b} பக்கமுள்ள பெரிய சதுரத்துக்குள் வையுங்கள். அதன் பரப்பு ({ab})² = {s}. நான்கு முக்கோணங்களும் சேர்ந்து மூடுவது 4 × பாதி × {a} × {b} = {t}.","sw.proofEnd":"இடப் படம்: மீதமிருப்பது ஒரு சதுரம் c × c. வலப் படம்: அதே இடம் a × a, b × b சேர்ந்தது. எனவே c² = {aa} + {bb} = <b>{C}</b>.","sw.proofTry":"முயன்று பாருங்கள்: a அல்லது b ஐ மாற்றுங்கள். மீதமுள்ள இரண்டு பரப்புகளும் எப்போதும் சமமாகவே இருக்கும்.","sw.ladder":"ஓர் ஏணி சுவரில் சாய்ந்துள்ளது. அது {a} m உயரம் வரை எட்டுகிறது, அதன் அடி சுவரிலிருந்து {b} m தொலைவில் உள்ளது. ஏணியின் நீளம் எவ்வளவு?","sw.tv":"ஒரு தொலைக்காட்சித் திரையின் உயரம் {a} m, அகலம் {b} m. தொலைக்காட்சி அளவை ஒரு மூலையிலிருந்து எதிர் மூலை வரை அளக்கிறார்கள். அது எவ்வளவு?","sw.park":"ஒரு பூங்காவின் அளவு {a} m × {b} m. நேராகக் குறுக்கே செல்லும் குறுக்குவழியின் நீளம் எவ்வளவு?","sw.ramp":"ஒரு சாய்வுப்பாதை தரையில் {b} m நீளத்தில் {a} m உயர்கிறது. சாய்வுப்பாதையின் நீளம் எவ்வளவு?","sw.squares":"{a}² {e1} {A}, {b}² {e2} {B}. கூட்டுங்கள்: {A} + {B} {e3} {C}.","sw.root":"c என்பது வர்க்கமூலம், அதாவது தன்னைத் தானே பெருக்கினால் {C} வரும் எண் {eq} <b>{c} m</b>.","sw.parkSave":"விளிம்புகளைச் சுற்றி நடந்தால் {ab} m, எனவே குறுக்குவழியால் மிச்சமாவது {save} m.","sw.rampSteep":"முன்னே ஒவ்வொரு 100 m க்கும் சாய்வுப்பாதை {per} m உயர்கிறது: சக்கர நாற்காலிக்கான வழக்கமான 12 க்கு 1 விதியை விட இது செங்குத்தானது.","sw.rampGentle":"முன்னே ஒவ்வொரு 100 m க்கும் சாய்வுப்பாதை {per} m உயர்கிறது: சக்கர நாற்காலிக்கு இது போதுமான மென்மையான சாய்வு (விதிகளின்படி அதிகபட்சம் சுமார் 12 க்கு 1).","sw.try":"முயன்று பாருங்கள்: பக்கங்களை 5, 12 என வையுங்கள். நீளமான பக்கம் சரியாக 13 வரும்.",
  "name":"பித்தாகரஸ் தேற்றம்",
  "fsub":"செங்கோண முக்கோணத்தில் c என்பது செங்கோணத்துக்கு எதிரே உள்ள பக்கம் (கர்ணம்)",
  "idea":"நீளமான பக்கத்தின் மீதுள்ள சதுரம் மற்ற இரண்டு பக்கங்களின் மீதுள்ள சதுரங்களின் கூட்டுத்தொகைக்குச் சமம்.",
  "p.a":"பக்கம் a","p.b":"பக்கம் b",
  "ex.ladder":"🪜 சுவரில் சாய்ந்த ஏணி","ex.tv":"📺 தொலைக்காட்சித் திரை அளவு","ex.park":"🌳 பூங்காக் குறுக்குவழி","ex.ramp":"♿ சக்கர நாற்காலிச் சாய்வுப்பாதை",
  "ladder.la":"சுவரில் உயரம்","ladder.lb":"சுவரிலிருந்து அடித் தொலைவு","ladder.lc":"ஏணி",
  "tv.la":"உயரம்","tv.lb":"அகலம்","tv.lc":"மூலைவிட்டம் (திரை அளவு)",
  "park.la":"ஒரு பக்கம்","park.lb":"மறு பக்கம்","park.lc":"குறுக்குவழி",
  "ramp.la":"உயரம்","ramp.lb":"கிடைத் தொலைவு","ramp.lc":"சாய்வுப்பாதை நீளம்",
  "v.ang":"தரையில் கோணம்",
  "t1":"இரண்டு சிறிய பக்கங்களின் வர்க்கம்: {a}² = {A}, {b}² = {B}.",
  "t2":"அவற்றைக் கூட்டுங்கள்: {A} + {B} = {C}, பிறகு வர்க்கமூலம் எடுங்கள்: c = {c} m.",
  "t3.ladder":"கேளுங்கள்: ஏணி 5 m; அதன் அடி சுவரிலிருந்து 3 m தொலைவில் இருந்தால் அது சுவரில் எவ்வளவு உயரம் எட்டும்? (பின்னோக்கிக் கணக்கிடுங்கள்: √(25 − 9) = 4.)",
  "t3.tv":"தொலைக்காட்சியின் அளவு அதன் மூலைவிட்டம்: \"55 அங்குல\" தொலைக்காட்சி ஒரு மூலையிலிருந்து எதிர் மூலைக்கு 55 அங்குலம், அகலம் அல்ல.","t3.park":"ஓரங்கள் வழியாக நடந்தால் {e} m; குறுக்குவழி {s} m மிச்சப்படுத்துகிறது.",
  "t3.ramp":"கட்டட விதிகள் சாய்வுப்பாதையின் சரிவைக் கட்டுப்படுத்துகின்றன: இங்கே உயரம் கிடைத் தொலைவில் {p} % மட்டுமே.",
  "t4":"புகழ்பெற்ற முழு எண் மூவெண்கள்: 3-4-5, 5-12-13, 8-15-17, 6-8-10.",
  "q1":"பலகையில்: இரண்டு சிறிய பக்கங்கள் {a} m, {b} m. கர்ணம் ({lc}) எவ்வளவு நீளம்?",
  "q2":"{c} m ஏணி ஒன்று சுவரில் சாய்ந்துள்ளது, அதன் அடி சுவரிலிருந்து {a} m தொலைவில் உள்ளது. அது சுவரில் எவ்வளவு உயரம் எட்டும்?",
  "s2a":"உயரம்² = ஏணி² − அடித் தொலைவு²",
  "s2b":"உயரம்² = {c}² − {a}² = {cc} − {aa} = {d}",
  "a2":"உயரம் = {h} m",
  "q3":"{a} cm, {b} cm, {c} cm பக்கங்கள் கொண்ட முக்கோணம் செங்கோண முக்கோணமா?",
  "s3c":"இரண்டும் சமம்",
  "a3":"ஆம்: இது செங்கோண முக்கோணம் (பித்தாகரஸ் தேற்றத்தின் மறுதலை)",
  "q4":"ஒரு செவ்வக மைதானம் {w} m × {h} m. இரண்டு ஓரங்கள் வழியாக நடப்பதைவிட மூலைவிட்டம் வழியாகச் சென்றால் எவ்வளவு தொலைவு குறையும்?",
  "s4a":"மூலைவிட்டம் = √({w}² + {h}²) = {d} m",
  "s4b":"இரண்டு ஓரங்கள் = {w} + {h} = {s} m",
  "a4":"{d} m குறைவு",
  "p.h":"உயரம் h (3D பெட்டிக்கு மட்டும்)",
  "ex.proof":"🧩 நிரூபணம்: சதுரத்தில் நான்கு முக்கோணங்கள்",
  "ex.box":"📦 3D பெட்டி: வெளி மூலைவிட்டம்",
  "proof.la":"a",
  "proof.lb":"b",
  "proof.lc":"c",
  "box.la":"நீளம்",
  "box.lb":"அகலம்",
  "box.lc":"வெளி மூலைவிட்டம்",
  "v.d1":"தரை மூலைவிட்டம்",
  "v.d3":"வெளி மூலைவிட்டம்",
  "t1.proof":"பெரிய சதுரத்தின் பரப்பு (a + b)² = {s}. இரண்டு அமைப்புகளிலும் நான்கு முக்கோணங்களை (4 × ½ab = {t}) நீக்குக: இடப்புறம் c², வலப்புறம் a² + b² மீதம், எனவே c² = a² + b² = {C}.",
  "t2.proof":"இது நூற்றுக்கணக்கான நிரூபணங்களில் ஒன்று; பாஸ்கரரும் சீன 'சோபி' நூலும் துண்டுகளை மறுஅமைத்தனர். மறுதலையும் உண்மை: a² + b² = c² எனில் கோணம் 90°.",
  "t1.box":"பித்தாகரஸை இருமுறை பயன்படுத்துக: தரை மூலைவிட்டம் {d1} m, பிறகு உயரத்துடன் வெளி மூலைவிட்டம் {d} m = √(a² + b² + h²).",
  "t2.box":"நீண்ட கம்பு பெட்டியில் அல்லது அறையில் பொருந்துமா என இப்படிச் சரிபார்ப்பர்.",
  "t5":"பித்தாகரஸ் 3D இலும், வரைபடங்களிலும் (இரண்டு புள்ளிகளின் தொலைவு), ஒரு வடிவத்தில் மறைந்த ஒவ்வொரு செங்கோண முக்கோணத்திலும் செயல்படும்.",
  "q1.proof":"பலகையில்: a = {a}, b = {b} உடன் நான்கு முக்கோணப் படத்தைக் கொண்டு c காண்க.",
  "q1.box":"பலகையில்: ஒரு பெட்டி {a} m × {b} m × {h} m. அதன் வெளி மூலைவிட்டம் எவ்வளவு?",
  "q5":"d நீளக் கம்பு {a} cm × {b} cm × {h} cm பெட்டியில் மூலையிலிருந்து மூலைக்குப் பொருந்துமா? d காண்க."
 },
 kn:{
  "sw.idea":"<b>ಲಂಬಕೋನ ತ್ರಿಭುಜದಲ್ಲಿ</b> (ಒಂದು ಮೂಲೆ ಸರಿಯಾಗಿ 90°) ಉದ್ದದ ಬಾಹು c ಆ ಲಂಬ ಮೂಲೆಗೆ ಎದುರಾಗಿರುತ್ತದೆ. <b>ಪೈಥಾಗೊರಸ್</b>: a × a + b × b = c × c. (a² ಎಂದರೆ a × a, \"a ವರ್ಗ\".)","sw.boxQ":"ಒಂದು ಪೆಟ್ಟಿಗೆಯ ಉದ್ದ {a} m, ಅಗಲ {b} m, ಎತ್ತರ {h} m. ಕೆಳಗಿನ ಒಂದು ಮೂಲೆಯಿಂದ ಮೇಲಿನ ಎದುರು ಮೂಲೆಯವರೆಗೆ ಎಷ್ಟು ಉದ್ದದ ಕೋಲು ಹಿಡಿಸುತ್ತದೆ?","sw.boxFloor":"ಮೊದಲು ನೆಲದ ಕರ್ಣ: {a}² + {b}² = {s2}, ಆದ್ದರಿಂದ ಅದು {d1} m.","sw.boxFloorA":"ಮೊದಲು ನೆಲದ ಕರ್ಣ: {a}² + {b}² = {s2}, ಆದ್ದರಿಂದ ಅದು ಸುಮಾರು {d1} m.","sw.boxUp":"ನಂತರ ನೆಲದಿಂದ ಮೇಲಕ್ಕೆ ಎರಡನೇ ಲಂಬಕೋನ ತ್ರಿಭುಜ ನಿಲ್ಲುತ್ತದೆ: {d1}² + {h}² {eq} {dd}, ಆದ್ದರಿಂದ ಕೋಲಿನ ಉದ್ದ <b>{d} m</b>.","sw.boxUpA":"ನಂತರ ನೆಲದಿಂದ ಮೇಲಕ್ಕೆ ಎರಡನೇ ಲಂಬಕೋನ ತ್ರಿಭುಜ ನಿಲ್ಲುತ್ತದೆ: {d1}² + {h}² {eq} {dd}, ಆದ್ದರಿಂದ ಕೋಲಿನ ಉದ್ದ ಸುಮಾರು <b>{d} m</b>.","sw.boxFlat":"ಎತ್ತರ 0, ಆದ್ದರಿಂದ ಪೆಟ್ಟಿಗೆ ಚಪ್ಪಟೆ: ಉದ್ದದ ಕೋಲು ಎಂದರೆ ನೆಲದ ಕರ್ಣವೇ.","sw.boxTry":"ಪ್ರಯತ್ನಿಸಿ: ಪೆಟ್ಟಿಗೆಯನ್ನು ಇನ್ನಷ್ಟು ಎತ್ತರ ಮಾಡಿ. ಅಂತರಿಕ್ಷ ಕರ್ಣ ಬೆಳೆಯುತ್ತದೆ.","sw.proofQ":"ಪೈಥಾಗೊರಸ್ ಏಕೆ ಸತ್ಯ? ಚಿಕ್ಕ ಬಾಹುಗಳು {a}, {b} ಇರುವ ಒಂದು ಲಂಬಕೋನ ತ್ರಿಭುಜ ತೆಗೆದುಕೊಳ್ಳಿ.","sw.proofSq":"ಅದರ ನಾಲ್ಕು ಪ್ರತಿಗಳನ್ನು {a} + {b} ಬಾಹುವಿನ ದೊಡ್ಡ ಚೌಕದೊಳಗೆ ಇಡಿ. ಅದರ ವಿಸ್ತೀರ್ಣ ({ab})² = {s}. ನಾಲ್ಕು ತ್ರಿಭುಜಗಳು ಸೇರಿ ಆವರಿಸುವುದು 4 × ಅರ್ಧ × {a} × {b} = {t}.","sw.proofEnd":"ಎಡ ಚಿತ್ರ: ಉಳಿದದ್ದು ಒಂದು ಚೌಕ c × c. ಬಲ ಚಿತ್ರ: ಅದೇ ಜಾಗ a × a ಮತ್ತು b × b ಸೇರಿ. ಆದ್ದರಿಂದ c² = {aa} + {bb} = <b>{C}</b>.","sw.proofTry":"ಪ್ರಯತ್ನಿಸಿ: a ಅಥವಾ b ಬದಲಿಸಿ. ಉಳಿದ ಎರಡು ವಿಸ್ತೀರ್ಣಗಳು ಯಾವಾಗಲೂ ಸಮವಾಗಿರುತ್ತವೆ.","sw.ladder":"ಒಂದು ಏಣಿ ಗೋಡೆಗೆ ಒರಗಿದೆ. ಅದು {a} m ಎತ್ತರದವರೆಗೆ ತಲುಪುತ್ತದೆ, ಅದರ ಬುಡ ಗೋಡೆಯಿಂದ {b} m ದೂರದಲ್ಲಿದೆ. ಏಣಿಯ ಉದ್ದ ಎಷ್ಟು?","sw.tv":"ಒಂದು ಟಿವಿ ಪರದೆಯ ಎತ್ತರ {a} m, ಅಗಲ {b} m. ಟಿವಿ ಗಾತ್ರವನ್ನು ಒಂದು ಮೂಲೆಯಿಂದ ಎದುರು ಮೂಲೆಯವರೆಗೆ ಅಳೆಯುತ್ತಾರೆ. ಅದು ಎಷ್ಟು?","sw.park":"ಒಂದು ಉದ್ಯಾನದ ಅಳತೆ {a} m × {b} m. ನೇರವಾಗಿ ಅಡ್ಡ ಹಾಯುವ ಅಡ್ಡದಾರಿಯ ಉದ್ದ ಎಷ್ಟು?","sw.ramp":"ಒಂದು ಇಳಿಜಾರು ನೆಲದ ಮೇಲೆ {b} m ಉದ್ದದಲ್ಲಿ {a} m ಏರುತ್ತದೆ. ಇಳಿಜಾರಿನ ಉದ್ದ ಎಷ್ಟು?","sw.squares":"{a}² {e1} {A}, {b}² {e2} {B}. ಕೂಡಿಸಿ: {A} + {B} {e3} {C}.","sw.root":"c ಎಂದರೆ ವರ್ಗಮೂಲ, ಅಂದರೆ ತನ್ನಿಂದ ತಾನೇ ಗುಣಿಸಿದರೆ {C} ಬರುವ ಸಂಖ್ಯೆ {eq} <b>{c} m</b>.","sw.parkSave":"ಅಂಚುಗಳ ಸುತ್ತ ನಡೆದರೆ {ab} m, ಆದ್ದರಿಂದ ಅಡ್ಡದಾರಿಯಿಂದ ಉಳಿಯುವುದು {save} m.","sw.rampSteep":"ಮುಂದೆ ಪ್ರತಿ 100 m ಗೆ ಇಳಿಜಾರು {per} m ಏರುತ್ತದೆ: ಗಾಲಿಕುರ್ಚಿಗಾಗಿ ಇರುವ ಸಾಮಾನ್ಯ 12 ಕ್ಕೆ 1 ನಿಯಮಕ್ಕಿಂತ ಇದು ಕಡಿದಾಗಿದೆ.","sw.rampGentle":"ಮುಂದೆ ಪ್ರತಿ 100 m ಗೆ ಇಳಿಜಾರು {per} m ಏರುತ್ತದೆ: ಗಾಲಿಕುರ್ಚಿಗೆ ಇದು ಸಾಕಷ್ಟು ಸೌಮ್ಯ (ನಿಯಮಗಳ ಪ್ರಕಾರ ಗರಿಷ್ಠ ಸುಮಾರು 12 ಕ್ಕೆ 1).","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬಾಹುಗಳನ್ನು 5 ಮತ್ತು 12 ಮಾಡಿ. ಉದ್ದದ ಬಾಹು ಸರಿಯಾಗಿ 13 ಬರುತ್ತದೆ.",
  "name":"ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯ",
  "fsub":"ಲಂಬಕೋನ ತ್ರಿಭುಜದಲ್ಲಿ c ಎಂಬುದು ಲಂಬಕೋನದ ಎದುರಿನ ಬಾಹು (ವಿಕರ್ಣ)",
  "idea":"ಉದ್ದದ ಬಾಹುವಿನ ಮೇಲಿನ ವರ್ಗವು ಉಳಿದ ಎರಡು ಬಾಹುಗಳ ಮೇಲಿನ ವರ್ಗಗಳ ಮೊತ್ತಕ್ಕೆ ಸಮ.",
  "p.a":"ಬಾಹು a","p.b":"ಬಾಹು b",
  "ex.ladder":"🪜 ಗೋಡೆಗೆ ಒರಗಿದ ಏಣಿ","ex.tv":"📺 ಟಿವಿ ಪರದೆಯ ಗಾತ್ರ","ex.park":"🌳 ಉದ್ಯಾನದ ಅಡ್ಡದಾರಿ","ex.ramp":"♿ ಗಾಲಿಕುರ್ಚಿ ಇಳಿಜಾರು",
  "ladder.la":"ಗೋಡೆಯ ಮೇಲಿನ ಎತ್ತರ","ladder.lb":"ಗೋಡೆಯಿಂದ ಬುಡದ ದೂರ","ladder.lc":"ಏಣಿ",
  "tv.la":"ಎತ್ತರ","tv.lb":"ಅಗಲ","tv.lc":"ಕರ್ಣ (ಪರದೆಯ ಗಾತ್ರ)",
  "park.la":"ಒಂದು ಬಾಹು","park.lb":"ಇನ್ನೊಂದು ಬಾಹು","park.lc":"ಅಡ್ಡದಾರಿ",
  "ramp.la":"ಏರಿಕೆ","ramp.lb":"ಅಡ್ಡ ದೂರ","ramp.lc":"ಇಳಿಜಾರಿನ ಉದ್ದ",
  "v.ang":"ನೆಲದಲ್ಲಿನ ಕೋನ",
  "t1":"ಎರಡು ಚಿಕ್ಕ ಬಾಹುಗಳ ವರ್ಗ: {a}² = {A} ಮತ್ತು {b}² = {B}.",
  "t2":"ಅವುಗಳನ್ನು ಕೂಡಿಸಿ: {A} + {B} = {C}, ನಂತರ ವರ್ಗಮೂಲ ತೆಗೆಯಿರಿ: c = {c} m.",
  "t3.ladder":"ಕೇಳಿ: ಏಣಿ 5 m; ಬುಡ ಗೋಡೆಯಿಂದ 3 m ದೂರವಿದ್ದರೆ ಅದು ಗೋಡೆಯ ಮೇಲೆ ಎಷ್ಟು ಎತ್ತರ ತಲುಪುತ್ತದೆ? (ಹಿಮ್ಮುಖವಾಗಿ: √(25 − 9) = 4.)","t3.tv":"ಟಿವಿಯ ಗಾತ್ರ ಅದರ ಕರ್ಣ: \"55 ಇಂಚಿನ\" ಟಿವಿ ಒಂದು ಮೂಲೆಯಿಂದ ಎದುರು ಮೂಲೆಗೆ 55 ಇಂಚು, ಅಗಲವಲ್ಲ.",
  "t3.park":"ಅಂಚುಗಳ ಮೂಲಕ ನಡೆದರೆ {e} m; ಅಡ್ಡದಾರಿ {s} m ಉಳಿಸುತ್ತದೆ.","t3.ramp":"ಕಟ್ಟಡ ನಿಯಮಗಳು ಇಳಿಜಾರಿನ ಕಡಿದಾದತೆಯನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತವೆ: ಇಲ್ಲಿ ಏರಿಕೆ ಅಡ್ಡ ದೂರದ {p} % ಮಾತ್ರ.",
  "t4":"ಪ್ರಸಿದ್ಧ ಪೂರ್ಣಾಂಕ ತ್ರಿವಳಿಗಳು: 3-4-5, 5-12-13, 8-15-17, 6-8-10.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಎರಡು ಚಿಕ್ಕ ಬಾಹುಗಳು {a} m ಮತ್ತು {b} m. ವಿಕರ್ಣ ({lc}) ಎಷ್ಟು ಉದ್ದ?",
  "q2":"{c} m ಏಣಿ ಗೋಡೆಗೆ ಒರಗಿದೆ, ಅದರ ಬುಡ ಗೋಡೆಯಿಂದ {a} m ದೂರದಲ್ಲಿದೆ. ಅದು ಗೋಡೆಯ ಮೇಲೆ ಎಷ್ಟು ಎತ್ತರ ತಲುಪುತ್ತದೆ?",
  "s2a":"ಎತ್ತರ² = ಏಣಿ² − ಬುಡದ ದೂರ²",
  "s2b":"ಎತ್ತರ² = {c}² − {a}² = {cc} − {aa} = {d}",
  "a2":"ಎತ್ತರ = {h} m",
  "q3":"{a} cm, {b} cm ಮತ್ತು {c} cm ಬಾಹುಗಳಿರುವ ತ್ರಿಭುಜ ಲಂಬಕೋನ ತ್ರಿಭುಜವೇ?",
  "s3c":"ಎರಡೂ ಸಮ",
  "a3":"ಹೌದು: ಇದು ಲಂಬಕೋನ ತ್ರಿಭುಜ (ಪೈಥಾಗೊರಸ್ ಪ್ರಮೇಯದ ವಿಲೋಮ)",
  "q4":"ಒಂದು ಆಯತಾಕಾರದ ಮೈದಾನ {w} m × {h} m. ಎರಡು ಅಂಚುಗಳ ಮೂಲಕ ನಡೆಯುವುದಕ್ಕಿಂತ ಕರ್ಣದ ಮೂಲಕ ಹೋದರೆ ಎಷ್ಟು ದೂರ ಕಡಿಮೆ?",
  "s4a":"ಕರ್ಣ = √({w}² + {h}²) = {d} m",
  "s4b":"ಎರಡು ಅಂಚುಗಳು = {w} + {h} = {s} m",
  "a4":"{d} m ಕಡಿಮೆ",
  "p.h":"ಎತ್ತರ h (3D ಪೆಟ್ಟಿಗೆಗೆ ಮಾತ್ರ)",
  "ex.proof":"🧩 ಸಾಧನೆ: ಚೌಕದಲ್ಲಿ ನಾಲ್ಕು ತ್ರಿಭುಜಗಳು",
  "ex.box":"📦 3D ಪೆಟ್ಟಿಗೆ: ಅಂತರಿಕ್ಷ ಕರ್ಣ",
  "proof.la":"a",
  "proof.lb":"b",
  "proof.lc":"c",
  "box.la":"ಉದ್ದ",
  "box.lb":"ಅಗಲ",
  "box.lc":"ಅಂತರಿಕ್ಷ ಕರ್ಣ",
  "v.d1":"ನೆಲದ ಕರ್ಣ",
  "v.d3":"ಅಂತರಿಕ್ಷ ಕರ್ಣ",
  "t1.proof":"ದೊಡ್ಡ ಚೌಕದ ವಿಸ್ತೀರ್ಣ (a + b)² = {s}. ಎರಡೂ ಜೋಡಣೆಗಳಲ್ಲಿ ನಾಲ್ಕು ತ್ರಿಭುಜಗಳನ್ನು (4 × ½ab = {t}) ತೆಗೆಯಿರಿ: ಎಡದಲ್ಲಿ c², ಬಲದಲ್ಲಿ a² + b² ಉಳಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ c² = a² + b² = {C}.",
  "t2.proof":"ಇದು ನೂರಾರು ಸಾಧನೆಗಳಲ್ಲಿ ಒಂದು; ಭಾಸ್ಕರ ಮತ್ತು ಚೀನೀ 'ಝೌಬಿ' ಕೂಡ ತುಂಡುಗಳನ್ನು ಮರುಜೋಡಿಸಿದರು. ವಿಲೋಮವೂ ಸತ್ಯ: a² + b² = c² ಆದರೆ ಕೋನ 90°.",
  "t1.box":"ಪೈಥಾಗೊರಸ್‌ನ್ನು ಎರಡು ಬಾರಿ ಬಳಸಿ: ನೆಲದ ಕರ್ಣ {d1} m, ನಂತರ ಎತ್ತರದೊಂದಿಗೆ ಅಂತರಿಕ್ಷ ಕರ್ಣ {d} m = √(a² + b² + h²).",
  "t2.box":"ಉದ್ದದ ಕೋಲು ಪೆಟ್ಟಿಗೆ ಅಥವಾ ಕೋಣೆಯಲ್ಲಿ ಹಿಡಿಸುತ್ತದೆಯೇ ಎಂದು ಹೀಗೆ ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
  "t5":"ಪೈಥಾಗೊರಸ್ 3D ಯಲ್ಲಿ, ನಕ್ಷೆಗಳಲ್ಲಿ (ಎರಡು ಬಿಂದುಗಳ ದೂರ) ಮತ್ತು ಆಕೃತಿಯಲ್ಲಿ ಅಡಗಿರುವ ಪ್ರತಿ ಲಂಬಕೋನ ತ್ರಿಭುಜದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "q1.proof":"ಫಲಕದಲ್ಲಿ: a = {a}, b = {b} ಜೊತೆ ನಾಲ್ಕು ತ್ರಿಭುಜಗಳ ಚಿತ್ರ ಬಳಸಿ c ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.box":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಪೆಟ್ಟಿಗೆ {a} m × {b} m × {h} m. ಅದರ ಅಂತರಿಕ್ಷ ಕರ್ಣ ಎಷ್ಟು?",
  "q5":"d ಉದ್ದದ ಕೋಲು {a} cm × {b} cm × {h} cm ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಮೂಲೆಯಿಂದ ಮೂಲೆಗೆ ಹಿಡಿಸುತ್ತದೆಯೇ? d ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["pythagoras","pythagorean","hypotenuse","right triangle","right-angled","right angled","diagonal","ladder","shortcut","distance between"],
    ex:{proof:["proof","four triangles","prove"],box:["space diagonal","box diagonal","3d","cuboid diagonal"],ladder:["ladder","wall","window"],tv:["tv","television","screen","monitor","inch"],park:["park","shortcut","field","across","corner"],ramp:["ramp","wheelchair","slope","incline"]},
    param:{a:["side"]}},
  es:{law:["pitágoras","hipotenusa","triángulo rectángulo","diagonal","escalera","atajo"],
    ex:{proof:["demostración","cuatro triángulos"],box:["diagonal de una caja","3d"],ladder:["escalera","pared","ventana"],tv:["televisor","televisión","pantalla","pulgadas"],park:["parque","atajo","campo","terreno","esquina"],ramp:["rampa","silla de ruedas","inclinación"]},
    param:{a:["lado"]}},
  hi:{law:["पाइथागोरस","कर्ण","समकोण","विकर्ण","सीढ़ी","सीढी","छोटा रास्ता","त्रिभुज"],
    ex:{proof:["उपपत्ति","चार त्रिभुज"],box:["डिब्बे का विकर्ण","3d"],ladder:["सीढ़ी","सीढी","दीवार","खिड़की"],tv:["टीवी","स्क्रीन","मॉनिटर","इंच"],park:["पार्क","मैदान","छोटा रास्ता","कोना"],ramp:["रैंप","व्हीलचेयर","ढलान"]},
    param:{a:["भुजा"]}},
  te:{law:["పైథాగరస్","కర్ణం","లంబకోణ","త్రిభుజ","నిచ్చెన","దగ్గరి దారి","అడ్డదారి"],
    ex:{proof:["నిరూపణ","నాలుగు త్రిభుజ"],box:["పెట్టె కర్ణం","3d"],ladder:["నిచ్చెన","గోడ","కిటికీ"],tv:["టీవీ","స్క్రీన్","మానిటర్","అంగుళ"],park:["పార్కు","పార్క్","మైదాన","దగ్గరి దారి","అడ్డదారి"],ramp:["ర్యాంప్","వీల్‌చైర్","ఏటవాలు"]},
    param:{a:["భుజం","భుజాన్ని"]}},
  ta:{law:["பித்தாகரஸ்","பைதாகரஸ்","கர்ணம்","செங்கோண","முக்கோண","மூலைவிட்ட","ஏணி","குறுக்குவழி"],
    ex:{proof:["நிரூபணம்","நான்கு முக்கோண"],box:["வெளி மூலைவிட்டம்","3d"],ladder:["ஏணி","சுவர்","சன்னல்","ஜன்னல்"],tv:["தொலைக்காட்சி","டிவி","திரை","மானிட்டர்","அங்குல"],park:["பூங்கா","குறுக்குவழி","மைதான"],ramp:["சாய்வுப்பாதை","சக்கர நாற்காலி","சரிவு"]},
    param:{a:["பக்க"]}},
  kn:{law:["ಪೈಥಾಗೊರಸ್","ಪೈಥಾಗರಸ್","ವಿಕರ್ಣ","ಲಂಬಕೋನ","ತ್ರಿಭುಜ","ಕರ್ಣ","ಏಣಿ","ಅಡ್ಡದಾರಿ"],
    ex:{proof:["ಸಾಧನೆ","ನಾಲ್ಕು ತ್ರಿಭುಜ"],box:["ಪೆಟ್ಟಿಗೆಯ ಕರ್ಣ","3d"],ladder:["ಏಣಿ","ಗೋಡೆ","ಕಿಟಕಿ"],tv:["ಟಿವಿ","ದೂರದರ್ಶನ","ಪರದೆ","ಮಾನಿಟರ್","ಇಂಚ"],park:["ಉದ್ಯಾನ","ಪಾರ್ಕ್","ಅಡ್ಡದಾರಿ","ಮೈದಾನ"],ramp:["ಇಳಿಜಾರು","ಗಾಲಿಕುರ್ಚಿ","ರ್ಯಾಂಪ್"]},
    param:{a:["ಬಾಹು"]}}
}
});
})(window.TB);
