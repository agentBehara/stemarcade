// Work Done — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='work', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, F0='F = F₀', KX='F = kx', isK=p=>p&&p.fx===KX;
TB.topic({
id:ID, subj:'phy', ord:7.8, short:"W = F·d·cos θ",
hint:["force","length","angle"],
route:[{re:'work done|w\\s*=\\s*f\\s*[·×x*]?\\s*d', kw:'wb', s:9}],   // work words (any language) beat Newton's "push"/"car" and density's "suitcase"
formula:'W = F × d × cos θ',
params:{ F:{l:'p.F',u:'N',min:0,max:2000,step:1,kind:'force'}, d:{l:'p.d',u:'m',min:0,max:100,step:0.5,kind:'length'}, th:{l:'p.th',u:'°',min:0,max:90,step:1,kind:'angle'},
         T:{l:'p.T',u:'s',min:0.5,max:600,step:0.5}, fx:{l:'p.fx',choice:[F0,KX]} },
examples:[
  {id:'car',set:{F:600,d:15,th:0,T:30,fx:F0}},
  {id:'bag',set:{F:60,d:6,th:0,T:8,fx:F0}},
  {id:'suitcase',set:{F:50,d:80,th:35,T:60,fx:F0}},
  {id:'lifter',set:{F:1000,d:0,th:0,T:5,fx:F0}},
  {id:'spring',set:{F:300,d:0.5,th:0,T:1,fx:KX}}
],
calc(p){ const cs=p.th>=90?0:Math.cos(p.th*RAD), Fx=p.F*cs, Fy=p.F*Math.sin(p.th*RAD); const T=Math.max(+p.T||1,0.5); const k=isK(p)?0.5:1; return {cs,Fx,Fy,W:k*Fx*p.d,P:k*Fx*p.d/T,v:p.d/T,kx:isK(p),ks:p.d>0?Fx/p.d:0}; },
vals(p,r,ex){ return [[tx('v.F'),fmt(p.F)+' N'],[tx('v.d'),fmt(p.d)+' m'],[tx('v.th'),fmt(p.th)+'°'],[tx('v.Fx'),fmt(r.Fx)+' N'],[tx('v.W'),fmt(r.W)+' J'],[tx('v.kJ'),fmt(r.W/1000,3)+' kJ'],[tx('v.P'),fmt(r.P)+' W']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const F=fmt(p.F), d=fmt(p.d), W=fmt(r.W), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={F,d,W,th:fmt(p.th),Fx:p.th>0?fmt(r.Fx,2):fmt(r.Fx),Fk:fmt(r.Fx),T:fmt(p.T),P:fmt(r.P)};
  if(ex.id==='lifter') out.push(S(p.d===0?'lifterStill':'lifter',v));
  else if(['car','bag','suitcase','spring'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  if(p.F===0) out.push(S('noF'));
  else if(p.d===0) out.push(S('noD'));
  else if(p.th>=90) out.push(S('perp'));
  else if(r.kx) out.push(S('spring2',v));
  else out.push((p.th>0?S('angle',v)+' ':'')+S('calc',v));
  if(p.F>0&&p.d>0&&p.th<90) out.push(S('power',v));
  out.push(S(ex.id==='suitcase'?'tryAngle':'tryD'));
  return out; },
talk(p,r,ex){ return [r.kx?tx('t1k',{F:fmt(p.F),d:fmt(p.d),k:fmt(r.ks),W:fmt(r.W)}):tx('t1',{F:fmt(p.F),d:fmt(p.d),th:fmt(p.th),W:fmt(r.W)}),
  p.d===0?tx('t2z'):p.th>=90?tx('t2p'):p.th===0?tx('t2s',{F:fmt(p.F)}):tx('t2',{Fx:fmt(r.Fx),Fy:fmt(r.Fy)}),
  tx('t3'), tx('t4.'+ex.id,{F:fmt(p.F),d:fmt(p.d),th:fmt(p.th),W:fmt(r.W)}), tx('t5',{W:fmt(r.W),T:fmt(p.T),P:fmt(r.P),v:fmt(r.v)}), tx('t6',{W:fmt(r.W)}), tx('t7'), tx('t8',{F:fmt(r.Fx),v:fmt(r.v),P:fmt(r.Fx*r.v)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, u=done?1:clamp((t%5)/3.5,0,1), ink=THEME.ink, vert=ex.id==='bag'||ex.id==='lifter', gy=440;
  // ground
  c.fillStyle=ex.id==='car'?'#5d6470':ex.id==='suitcase'?'#b0a48f':ex.id==='bag'?'#8d6e63':'#4e5d6c'; c.fillRect(0,gy,600,H-gy);
  if(ex.id==='car'){ c.fillStyle='#f5f5f5'; for(let i=10;i<600;i+=90) c.fillRect(i,gy+40,46,6); }
  if(ex.id==='suitcase'){ c.strokeStyle='rgba(0,0,0,0.18)'; c.lineWidth=2; for(let i=0;i<600;i+=50){ c.beginPath(); c.moveTo(i,gy); c.lineTo(i,H); c.stroke(); } }
  const L=clamp(34+Math.log10(1+p.F)*34,24,150), dirx=vert?0:1, diry=vert?-1:0;   // motion direction
  const fx=vert?Math.sin(p.th*RAD):Math.cos(p.th*RAD), fy=vert?-Math.cos(p.th*RAD):-Math.sin(p.th*RAD); // force direction
  let ax=0, ay=0, sx=0, sy=0, ex2=0, ey2=0;  // force tail, displacement arrow start/end
  if(!vert){
    const sc=Math.min(ex.id==='spring'?600:40,360/Math.max(p.d,0.01)), mv=u*p.d*sc, x0=ex.id==='spring'?180:110, ox=x0+mv;
    if(ex.id==='spring'){
      c.fillStyle='#78909c'; c.fillRect(60,gy-200,30,200); c.strokeStyle='#9e9e9e'; c.lineWidth=4; c.beginPath(); c.moveTo(90,gy-100); const nz=14; for(let i=1;i<=nz;i++) c.lineTo(90+(ox-90)*i/nz,gy-100+(i===nz?0:(i%2?-18:18))); c.stroke();
      c.fillStyle='#ef6c00'; rr(c,ox,gy-118,16,36,5); c.fill(); person(c,ox+60,gy,1.4,'#00897b'); ax=ox+16; ay=gy-100;
    } else if(ex.id==='car'){
      c.fillStyle='#1e88e5'; rr(c,ox,gy-78,170,52,14); c.fill(); rr(c,ox+30,gy-114,105,44,14); c.fill(); c.fillStyle='#bbdefb'; rr(c,ox+42,gy-106,38,30,6); c.fill(); rr(c,ox+88,gy-106,38,30,6); c.fill();
      c.fillStyle='#212121'; [ox+34,ox+136].forEach(x=>{ c.beginPath(); c.arc(x,gy-22,22,0,7); c.fill(); }); c.fillStyle='#9e9e9e'; [ox+34,ox+136].forEach(x=>{ c.beginPath(); c.arc(x,gy-22,8,0,7); c.fill(); });
      person(c,ox-36,gy,1.45,'#ef6c00','push'); ax=ox-60; ay=gy-150;
    } else {
      c.fillStyle='#7b1fa2'; rr(c,ox,gy-92,70,80,10); c.fill(); c.fillStyle='#4a148c'; c.fillRect(ox+8,gy-82,54,4); c.fillStyle='#212121'; [ox+14,ox+56].forEach(x=>{ c.beginPath(); c.arc(x,gy-8,8,0,7); c.fill(); });
      const hx=ox+70+Math.cos(p.th*RAD)*90, hy=gy-60-Math.sin(p.th*RAD)*90; c.strokeStyle='#424242'; c.lineWidth=5; c.beginPath(); c.moveTo(ox+66,gy-60); c.lineTo(hx,hy); c.stroke();
      person(c,hx+22,gy,1.35,'#00897b'); ax=ox+70; ay=gy-60;
    }
    sx=x0; sy=gy+28; ex2=ox; ey2=gy+28;
  } else {
    const sc=Math.min(40,(ex.id==='bag'?250:120)/Math.max(p.d,0.01)), mv=u*p.d*sc;
    if(ex.id==='bag'){
      c.fillStyle='#a1887f'; for(let i=0;i<8;i++){ c.fillRect(140+i*40,gy-(i+1)*32,600-140-i*40,32); } c.fillStyle='rgba(0,0,0,0.18)'; for(let i=0;i<8;i++) c.fillRect(140+i*40,gy-(i+1)*32,600-140-i*40,3);
      const px=120+mv*40/32, py=gy-mv; person(c,px,py,1.3,'#3949ab');
      const by=py-62; c.fillStyle='#e53935'; rr(c,px+16,by,40,44,8); c.fill(); c.fillStyle='#b71c1c'; c.fillRect(px+16,by+14,40,5);
      ax=px+36; ay=by; sx=560; sy=gy-40; ex2=560; ey2=gy-40-mv;
    } else {
      c.fillStyle='#37474f'; c.fillRect(160,gy-14,300,14); const sh=done?0:Math.sin(t*40)*1.5*(p.d===0?1:0);
      const lift=mv, barY=gy-196-lift+sh; person(c,310,gy-14,2.1,'#c62828');
      c.strokeStyle='#c62828'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(296,gy-150); c.lineTo(270,barY); c.moveTo(324,gy-150); c.lineTo(350,barY); c.stroke();
      c.strokeStyle='#cfd8dc'; c.lineWidth=7; c.beginPath(); c.moveTo(180,barY); c.lineTo(440,barY); c.stroke();
      c.fillStyle='#263238'; [195,425].forEach(x=>{ rr(c,x-12,barY-42,24,84,5); c.fill(); }); c.fillStyle='#455a64'; [222,398].forEach(x=>{ rr(c,x-9,barY-30,18,60,5); c.fill(); });
      ax=310; ay=barY-6; sx=520; sy=gy-150; ex2=520; ey2=gy-150-lift;
      if(p.d===0&&!done){ const s=(t%5).toFixed(1); label(c,'⏱ '+s+' s',520,gy-210,THEME.gold,15); }
    }
  }
  // force, its parts, displacement
  const Lf=Math.min(L,ay-12); arrow(c,ax,ay,ax+fx*Lf,ay+fy*Lf,THEME.force); label(c,'F = '+fmt(p.F)+' N',clamp(ax+fx*Lf+(vert?72:0),70,560),clamp(ay+fy*Lf-(vert?0:20),20,520),THEME.force,15);
  if(p.th>0&&p.th<90&&p.F>0){ c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(ax,ay); c.lineTo(ax+dirx*L*r.cs,ay+diry*L*r.cs); c.stroke(); c.restore();
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); const a0=vert?-Math.PI/2:0, a1=a0+(vert?1:-1)*p.th*RAD; c.arc(ax,ay,34,Math.min(a0,a1),Math.max(a0,a1)); c.stroke();
    label(c,'θ = '+fmt(p.th)+'°',clamp(ax+(vert?50:60),40,560),ay+(vert?-60:-14),ink,13); }
  if(Math.hypot(ex2-sx,ey2-sy)>4) arrow(c,sx,sy,ex2,ey2,THEME.vel,null,4);
  label(c,'d = '+fmt(p.d)+' m',vert?clamp(sx,60,560):clamp((sx+Math.max(ex2,sx+60))/2,60,560),vert?gy+24:sy+26,THEME.vel,15);
  if(p.d===0) label(c,tx('c.still'),300,70,THEME.fric,17); else if(p.th>=90||p.F===0) label(c,tx('c.perp'),300,70,THEME.fric,17);
  // graph: work done against distance moved
  if(r.kx){ const gx=650, gy2=490, gw=260, gh=210, X=v=>gx+gw*clamp(v,0,1), Y=v=>gy2-gh*clamp(v,0,1)*0.85;
    c.fillStyle=THEME.panel; rr(c,gx-34,gy2-gh-44,gw+60,gh+88,12); c.fill();
    c.fillStyle='rgba(255,201,77,0.4)'; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(u),Y(0)); c.lineTo(X(u),Y(u)); c.closePath(); c.fill();
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy2-gh); c.lineTo(gx,gy2); c.lineTo(gx+gw,gy2); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(1),Y(1)); c.stroke();
    label(c,'F = '+fmt(r.Fx)+' N',X(1)-30,Y(1)-18,THEME.force,13); label(c,'W = ½ F x = '+fmt(u*u*r.W)+' J',gx+gw/2,gy2-gh-20,THEME.gold,15);
    c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.pos'),gx+gw/2,gy2+8,gw+40); c.textAlign='left'; c.fillText(tx('c.force'),gx-26,gy2-gh-2,gw); c.restore();
    readout(c,['W = ½ F x cos θ','= ½ × '+fmt(p.F)+' × '+fmt(p.d)+' × '+fmt(r.cs,3),'W = '+fmt(r.W)+' J'],W-330,12); return; }
  const gx=650, gy2=490, gw=260, gh=210, dmax=Math.max(p.d,1), wmax=Math.max(r.W,1)*1.15, X=v=>gx+gw*clamp(v/dmax,0,1), Y=v=>gy2-gh*clamp(v/wmax,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-34,gy2-gh-44,gw+60,gh+88,12); c.fill();
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy2-gh); c.lineTo(gx,gy2); c.lineTo(gx+gw,gy2); c.stroke();
  c.strokeStyle=THEME.path; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(p.d),Y(r.W)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(u*p.d),Y(u*r.W)); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(u*p.d),Y(u*r.W),7,0,7); c.fill();
  label(c,'W = '+fmt(u*r.W)+' J',gx+gw/2,gy2-gh-20,THEME.gold,15);
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.dist'),gx+gw/2,gy2+8,gw+40);
  c.textAlign='left'; c.fillText(tx('c.work'),gx-26,gy2-gh-2,gw); c.restore();
  readout(c,['W = F × d × cos θ','= '+fmt(p.F)+' × '+fmt(p.d)+' × '+fmt(r.cs,3),'W = '+fmt(r.W)+' J'],W-330,12);
},
problems(p,r,ex){
  const cur=r.kx?{from:true,q:tx('q1k',{F:fmt(p.F),d:fmt(p.d)}),steps:[tx('s1k'),`W = ½ × ${fmt(r.Fx)} × ${fmt(p.d)}`],ans:`W = ${fmt(r.W)} J · k = ${fmt(r.ks)} N/m`}:{from:true,q:tx('q1',{F:fmt(p.F),d:fmt(p.d),th:fmt(p.th)}),steps:['W = F × d × cos θ',`W = ${fmt(p.F)} × ${fmt(p.d)} × cos ${fmt(p.th)}° = ${fmt(p.F)} × ${fmt(p.d)} × ${fmt(r.cs,3)}`],ans:`W = ${fmt(r.W)} J`};
  const m2=pick([2,4,5,8,10]), h2=pick([3,4,6,9]), F2=m2*G;
  const q2={q:tx('q2',{m:m2,h:h2}),steps:[`F = mg = ${m2} × 9.8 = ${fmt(F2)} N`,`W = F × h = ${fmt(F2)} × ${h2}`],ans:`W = ${fmt(F2*h2)} J`};
  const F3=pick([40,50,80,100]), d3=pick([10,20,50]), th3=pick([30,60]), c3=Math.cos(th3*RAD);
  const q3={q:tx('q3',{F:F3,d:d3,th:th3}),steps:['W = F × d × cos θ',`W = ${F3} × ${d3} × cos ${th3}° = ${F3} × ${d3} × ${fmt(c3,3)}`],ans:`W = ${fmt(F3*d3*c3)} J`};
  const F4=pick([100,200,250,400]), d4=pick([4,6,8,12]), W4=F4*d4;
  const q4={q:tx('q4',{W:W4,F:F4}),steps:['d = W ÷ F',`d = ${W4} ÷ ${F4}`],ans:`d = ${fmt(d4)} m`};
  const m5=pick([50,100,200,250]), h5=pick([5,10,15]), t5=pick([10,20,25]), W5=m5*G*h5;
  const q5={q:tx('q5',{m:m5,h:h5,t:t5}),steps:[`W = m·g·h = ${m5} × 9.8 × ${h5} = ${fmt(W5)} J`,`P = W ÷ t = ${fmt(W5)} ÷ ${t5}`],ans:`P = ${fmt(W5/t5)} W`};
  const [m6,F6,d6]=pick([[2,10,5],[4,20,10],[5,40,5],[10,25,8],[8,16,9]]), W6=F6*d6;
  const q6={q:tx('q6',{m:m6,F:F6,d:d6}),steps:[tx('s6a',{F:F6,d:d6,W:W6}),`v = √(2W ÷ m) = √(2 × ${W6} ÷ ${m6})`],ans:`v = ${fmt(Math.sqrt(2*W6/m6))} m/s`};
  const k7=pick([200,400,500,800]), x7=pick([0.1,0.2,0.3,0.5]);
  const q7={q:tx('q7',{k:k7,x:x7}),steps:[tx('s7a'),`W = ½ k x² = ½ × ${k7} × ${x7}²`],ans:`W = ${fmt(0.5*k7*x7*x7)} J`};
  const F8=pick([400,500,600,800]), v8=pick([15,20,25,30]);
  const q8={q:tx('q8',{F:F8,v:v8}),steps:['P = F × v',`P = ${F8} × ${v8}`],ans:`P = ${fmt(F8*v8)} W = ${fmt(F8*v8/1000)} kW`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const fs=x.byKind('force'), ms=x.byKind('mass'), ls=x.byKind('length'), as=x.byKind('angle');
  if(fs[0]) setP('F',fs[0].v*fs[0].f);
  else if(ms[0]){ const m=ms[0].v*ms[0].f; setP('F',m*G,tx('und.mg',{m:fmt(m),F:fmt(m*G)})); }
  if(ls[0]) setP('d',ls[0].v*ls[0].f);
  if(as[0]) setP('th',as[0].v);
  if(x.has(q,x.KW.still||[])) setP('d',0,tx('und.still'));
  if(x.has(q,x.KW.spr||[])) setP('fx',KX,tx('und.kx'));
  const SEC=/(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|సెకండ్ల|సెకండు|வினாடி|நொடி|ಸೆಕೆಂಡ)(?![a-z])/i, sm=SEC.exec(x.raw);
  if(sm){ setP('T',+sm[1]); nums.filter(n=>n.at===sm.index&&!n.kind).forEach(n=>n.kind='used'); }
},
tests:[
  ["en", "stretching a gym chest expander spring 0.5 m, force rising to 300 N: work done", "spring", {"F": 300, "d": 0.5, "fx": "F = kx"}],
  ["es", "estirar un extensor de pecho en el gimnasio 0.5 m, la fuerza del resorte sube a 300 N: trabajo", "spring", {"F": 300, "d": 0.5}],
  ["hi", "जिम में चेस्ट एक्सपैंडर की कमानी 0.5 मीटर खींचना, बल 300 न्यूटन तक, कार्य", "spring", {"F": 300, "d": 0.5}],
  ["te", "జిమ్‌లో చెస్ట్ ఎక్స్‌పాండర్ స్ప్రింగ్‌ను 0.5 మీటర్లు సాగదీయడం, బలం 300 న్యూటన్, చేసిన పని", "spring", {"F": 300, "d": 0.5}],
  ["ta", "உடற்பயிற்சிக் கூடத்தில் மார்பு விரிவாக்கி சுருள்வில்லை 0.5 மீட்டர் நீட்டுதல், விசை 300 நியூட்டன், வேலை", "spring", {"F": 300, "d": 0.5}],
  ["kn", "ಜಿಮ್‌ನಲ್ಲಿ ಚೆಸ್ಟ್ ಎಕ್ಸ್‌ಪ್ಯಾಂಡರ್ ಸ್ಪ್ರಿಂಗ್ ಅನ್ನು 0.5 ಮೀಟರ್ ಹಿಗ್ಗಿಸುವುದು, ಬಲ 300 ನ್ಯೂಟನ್, ಮಾಡಿದ ಕೆಲಸ", "spring", {"F": 300, "d": 0.5}],
  ["en","pushing a stalled car 15 m along the road with 600 N","car",{"F":600,"d":15,"th":0}],
  ["en","lifting a 60 N school bag 6 m upstairs","bag",{"F":60,"d":6}],
  ["en","lifting a 60 N school bag 6 m upstairs in 4 s","bag",{"F":60,"d":6,"T":4}],
  ["te","60 న్యూటన్ బడి సంచిని 3 సెకన్లలో 6 మీటర్లు మెట్లపైకి ఎత్తడం","bag",{"F":60,"d":6,"T":3}],
  ["en","pulling a suitcase 80 m with 50 N at 35°","suitcase",{"F":50,"d":80,"th":35}],
  ["en","weightlifter holding 100 kg still above his head: work done?","lifter",{"F":980,"d":0}],
  ["es","empujar un coche averiado 20 m con 500 N: trabajo","car",{"F":500,"d":20,"th":0}],
  ["es","tirar de una maleta 50 m con 40 N a 30°","suitcase",{"F":40,"d":50,"th":30}],
  ["hi","6 किलो का स्कूल बस्ता सीढ़ियों से 6 मीटर ऊपर उठाना, कार्य","bag",{"F":58.8,"d":6}],
  ["hi","भारोत्तोलक 1000 न्यूटन का भार स्थिर पकड़े है, कार्य कितना","lifter",{"F":1000,"d":0}],
  ["te","ఆగిపోయిన కారును 600 న్యూటన్ బలంతో 15 మీటర్లు తోయడం, చేసిన పని","car",{"F":600,"d":15}],
  ["ta","சூட்கேஸை 50 நியூட்டன் விசையுடன் 35° கோணத்தில் 80 மீட்டர் இழுத்தல், வேலை","suitcase",{"F":50,"d":80,"th":35}],
  ["kn","60 ನ್ಯೂಟನ್ ಶಾಲಾ ಚೀಲವನ್ನು ಮೆಟ್ಟಿಲುಗಳಲ್ಲಿ 6 ಮೀಟರ್ ಮೇಲೆತ್ತುವುದು, ಮಾಡಿದ ಕೆಲಸ","bag",{"F":60,"d":6}]
],
i18n:{
 en:{
  "sw.car":"You push a stalled car {d} m (metres) with a force of {F} N (newtons: how hard you push).","sw.bag":"You lift a school bag {d} m up the stairs with a force of {F} N (newtons: how hard you lift).","sw.suitcase":"You pull a suitcase {d} m with {F} N (newtons: how hard you pull), with the handle at {th}° to the ground.","sw.lifterStill":"A weightlifter holds a bar still above his head, pushing up with {F} N (newtons: how hard he pushes).","sw.lifter":"A weightlifter pushes a bar up {d} m with {F} N (newtons: how hard he pushes).","sw.spring":"You stretch a chest expander {d} m. Its springs pull back harder the more you stretch, up to {F} N (newtons).","sw.idea":"In science, <b>work</b> is done only when a force <b>moves</b> something. Work = force × distance moved, in J (joules). Only the part of the force that points along the motion counts.","sw.noF":"With no force at all, there is no work: <b>0 J</b>.","sw.noD":"Nothing moves (0 m), so the work is <b>0 J</b>, however tiring it feels: the muscles use energy as heat.","sw.perp":"The force is at a right angle to the motion, so none of it helps: the work is <b>0 J</b>.","sw.spring2":"The force grows from 0 to {Fk} N, so on average it is half of that: ½ × {Fk} × {d} = <b>{W} J</b>.","sw.angle":"At {th}°, only {Fx} N of the pull points along the motion; the rest lifts the handle.","sw.calc":"Work = {Fx} × {d} = <b>{W} J</b>.","sw.power":"Done in {T} s, that is {W} ÷ {T} = <b>{P} W</b> of power (watts: how fast the work is done).","sw.tryAngle":"Try it: lower the angle slider and watch the work number in the box grow.","sw.tryD":"Try it: change the distance slider and watch \"W =\" in the box change.",
  "p.fx":"how the force changes","ex.spring":"💪 Stretching a gym chest expander","t1k":"A spring's force grows with stretch, F = kx, from 0 up to {F} N, so k = {k} N/m. The work is the triangle under the force–position graph: W = ½ F x = ½ k x² = {W} J.","t4.spring":"Each spring of a chest expander pulls harder the further you stretch it. Half-way out you have done only a quarter of the work, because W grows as x².","t7":"Work is the area under a force–position graph: a rectangle F × d for a steady force, a triangle ½ F x for a spring, and the counted squares for any other curve.","t8":"Power can also be written P = F v: a force of {F} N moving its point at {v} m/s delivers {P} W. A car at steady speed needs engine power = drag force × speed.","q1k":"On the board: a spring is stretched {d} m; the force grows steadily from 0 to {F} N. How much work is done, and what is the spring constant?","s1k":"Work = area of the triangle under the F–x graph = ½ × F × x","q7":"A spring with k = {k} N/m is stretched {x} m from its natural length. How much work is done?","s7a":"The force grows from 0 to kx, so W = area of the triangle = ½ × kx × x","q8":"A car moves at a steady {v} m/s against a total drag force of {F} N. What power must the engine deliver?","und.kx":"spring: F = kx","c.pos":"position x (m)","c.force":"force F (N)",
  "p.T":"time taken t",
  "v.P":"power P = W ÷ t",
  "t5":"Power is the rate of doing work: P = W ÷ t = {W} ÷ {T} = {P} W. It also equals F v cos θ with v = d ÷ t = {v} m/s. The same work done in half the time needs twice the power.",
  "t6":"Work–energy theorem: the net work done on a body equals its change in kinetic energy, W = ½mv² − ½mu². With no friction, these {W} J show up as kinetic energy (or as potential energy when lifting).",
  "q5":"A motor lifts a {m} kg load through {h} m in {t} s at a steady speed. What is its power? (g = 9.8 m/s²)",
  "q6":"A {m} kg cart starts at rest. A net force of {F} N pushes it {d} m along a smooth track. Use the work–energy theorem to find its final speed.",
  "s6a":"W = F × d = {F} × {d} = {W} J = ½mv² − 0",
  "c.P":"power P",
  "name":"Work Done",
  "fsub":"work (J) = force (N) × distance moved (m) × cos of the angle between them",
  "idea":"A force does work only when the object moves, and only the part of the force along the motion counts. No movement, or a force at right angles to the motion, means no work.",
  "p.F":"force F","p.d":"distance moved d","p.th":"angle θ between force and motion",
  "ex.car":"🚗 Pushing a stalled car","ex.bag":"🎒 Lifting a school bag upstairs","ex.suitcase":"🧳 Pulling a suitcase at an angle","ex.lifter":"🏋️ Weightlifter holding still",
  "v.F":"force F","v.d":"distance moved d","v.th":"angle θ","v.Fx":"force along the motion F cos θ","v.W":"work done W","v.kJ":"in kilojoules",
  "t1":"W = F × d × cos θ = {F} × {d} × cos {th}° = {W} J.",
  "t2":"Only the part of the force along the motion counts: F cos θ = {Fx} N. The other part ({Fy} N) does no work.",
  "t2s":"The force points along the motion (θ = 0°, cos θ = 1), so all {F} N does work.",
  "t2z":"The object does not move (d = 0), so the force does no work, however tiring it feels.",
  "t2p":"The force is at right angles to the motion: cos 90° = 0, so it does no work.",
  "t3":"Ask: a student carries a bag along a flat corridor. Does the upward force on the bag do work? (No: the force is up, the motion is sideways.)",
  "t4.car":"Pushing a stalled car {d} m with {F} N gives {W} J. Two friends pushing together share the work and the car gains the same energy sooner.",
  "t4.bag":"Lifting the bag {d} m stores {W} J as potential energy. Running up the stairs gives the same work, only faster (more power).",
  "t4.suitcase":"At {th}° part of the pull lifts the handle instead of moving the case. A lower handle angle puts more of the force into the motion.",
  "t4.lifter":"Holding the bar still does no work on it (d = 0), yet the arms tire: muscle fibres keep contracting and use food energy as heat.",
  "q1":"On the board: a force of {F} N acts at {th}° to the motion and the object moves {d} m. How much work does the force do?",
  "q2":"A student lifts a {m} kg bag straight up by {h} m at a steady speed. How much work is done? (g = 9.8 m/s²)",
  "q3":"A rope pulls a sledge {d} m with a force of {F} N at {th}° to the ground. How much work does the rope do?",
  "q4":"A worker does {W} J of work pushing a trolley with a steady horizontal force of {F} N. How far does the trolley move?",
  "und.mg":"weight = {m} kg × 9.8 = {F} N","und.still":"held still: d = 0 m",
  "c.dist":"distance moved (m)","c.work":"work done (J)","c.still":"No movement: W = 0","c.perp":"No work done"
 },
 es:{
  "sw.car":"Empujas un coche averiado {d} m (metros) con una fuerza de {F} N (newtons: cuánta fuerza haces).","sw.bag":"Subes una mochila {d} m por las escaleras con una fuerza de {F} N (newtons: cuánta fuerza haces al levantar).","sw.suitcase":"Tiras de una maleta {d} m con {F} N (newtons: cuánta fuerza haces), con el asa a {th}° del suelo.","sw.lifterStill":"Un levantador de pesas sostiene una barra quieta sobre la cabeza, empujando hacia arriba con {F} N (newtons: cuánta fuerza hace).","sw.lifter":"Un levantador de pesas sube una barra {d} m con {F} N (newtons: cuánta fuerza hace).","sw.spring":"Estiras un extensor de pecho {d} m. Sus resortes tiran más fuerte cuanto más estiras, hasta {F} N (newtons).","sw.idea":"En ciencia, se hace <b>trabajo</b> solo cuando una fuerza <b>mueve</b> algo. Trabajo = fuerza × distancia recorrida, en J (julios). Solo cuenta la parte de la fuerza que apunta en la dirección del movimiento.","sw.noF":"Sin ninguna fuerza no hay trabajo: <b>0 J</b>.","sw.noD":"Nada se mueve (0 m), así que el trabajo es <b>0 J</b>, por muy cansado que parezca: los músculos gastan energía en forma de calor.","sw.perp":"La fuerza forma un ángulo recto con el movimiento, así que nada de ella ayuda: el trabajo es <b>0 J</b>.","sw.spring2":"La fuerza crece de 0 a {Fk} N, así que de media es la mitad: ½ × {Fk} × {d} = <b>{W} J</b>.","sw.angle":"A {th}°, solo {Fx} N del tirón apuntan en la dirección del movimiento; el resto levanta el asa.","sw.calc":"Trabajo = {Fx} × {d} = <b>{W} J</b>.","sw.power":"Hecho en {T} s, eso es {W} ÷ {T} = <b>{P} W</b> de potencia (vatios: lo rápido que se hace el trabajo).","sw.tryAngle":"Pruébalo: baja el control del ángulo y mira cómo crece el número del trabajo en el cuadro.","sw.tryD":"Pruébalo: cambia el control de la distancia y mira cómo cambia \"W =\" en el cuadro.",
  "p.fx":"cómo cambia la fuerza","ex.spring":"💪 Estirar un extensor de pecho en el gimnasio","t1k":"La fuerza de un resorte crece con el estiramiento, F = kx, de 0 hasta {F} N, así que k = {k} N/m. El trabajo es el triángulo bajo la gráfica fuerza–posición: W = ½ F x = ½ k x² = {W} J.","t4.spring":"Cada resorte del extensor tira más fuerte cuanto más lo estiras. A mitad de camino solo has hecho la cuarta parte del trabajo, porque W crece como x².","t7":"El trabajo es el área bajo la gráfica fuerza–posición: un rectángulo F × d para una fuerza constante, un triángulo ½ F x para un resorte, y los cuadritos contados para cualquier otra curva.","t8":"La potencia también es P = F v: una fuerza de {F} N cuyo punto se mueve a {v} m/s entrega {P} W. Un coche a velocidad constante necesita potencia del motor = fuerza de arrastre × rapidez.","q1k":"En la pizarra: un resorte se estira {d} m; la fuerza crece uniformemente de 0 a {F} N. ¿Cuánto trabajo se hace y cuál es la constante del resorte?","s1k":"Trabajo = área del triángulo bajo la gráfica F–x = ½ × F × x","q7":"Un resorte con k = {k} N/m se estira {x} m desde su longitud natural. ¿Cuánto trabajo se hace?","s7a":"La fuerza crece de 0 a kx, así que W = área del triángulo = ½ × kx × x","q8":"Un coche va a {v} m/s constantes contra una fuerza de arrastre total de {F} N. ¿Qué potencia debe dar el motor?","und.kx":"resorte: F = kx","c.pos":"posición x (m)","c.force":"fuerza F (N)",
  "p.T":"tiempo empleado t",
  "v.P":"potencia P = W ÷ t",
  "t5":"La potencia es la rapidez con que se hace trabajo: P = W ÷ t = {W} ÷ {T} = {P} W. También vale F v cos θ con v = d ÷ t = {v} m/s. El mismo trabajo en la mitad de tiempo exige el doble de potencia.",
  "t6":"Teorema trabajo–energía: el trabajo neto sobre un cuerpo es igual al cambio de su energía cinética, W = ½mv² − ½mu². Sin fricción, estos {W} J aparecen como energía cinética (o potencial al levantar).",
  "q5":"Un motor levanta una carga de {m} kg a {h} m en {t} s con rapidez constante. ¿Cuál es su potencia? (g = 9.8 m/s²)",
  "q6":"Un carrito de {m} kg parte del reposo. Una fuerza neta de {F} N lo empuja {d} m por una vía lisa. Usa el teorema trabajo–energía para hallar su rapidez final.",
  "s6a":"W = F × d = {F} × {d} = {W} J = ½mv² − 0",
  "c.P":"potencia P",
  "name":"Trabajo mecánico",
  "fsub":"trabajo (J) = fuerza (N) × distancia recorrida (m) × coseno del ángulo entre ambas",
  "idea":"Una fuerza solo hace trabajo si el objeto se mueve, y solo cuenta la parte de la fuerza en la dirección del movimiento. Sin movimiento, o con una fuerza perpendicular al movimiento, no hay trabajo.",
  "p.F":"fuerza F","p.d":"distancia recorrida d","p.th":"ángulo θ entre fuerza y movimiento",
  "ex.car":"🚗 Empujar un coche averiado","ex.bag":"🎒 Subir la mochila por la escalera","ex.suitcase":"🧳 Tirar de una maleta en ángulo","ex.lifter":"🏋️ Pesista sosteniendo la barra quieta",
  "v.F":"fuerza F","v.d":"distancia recorrida d","v.th":"ángulo θ","v.Fx":"fuerza a lo largo del movimiento F cos θ","v.W":"trabajo W","v.kJ":"en kilojulios",
  "t1":"W = F × d × cos θ = {F} × {d} × cos {th}° = {W} J.",
  "t2":"Solo cuenta la parte de la fuerza a lo largo del movimiento: F cos θ = {Fx} N. La otra parte ({Fy} N) no hace trabajo.",
  "t2s":"La fuerza apunta en la dirección del movimiento (θ = 0°, cos θ = 1), así que los {F} N hacen trabajo.",
  "t2z":"El objeto no se mueve (d = 0): la fuerza no hace trabajo, aunque canse.",
  "t2p":"La fuerza es perpendicular al movimiento: cos 90° = 0, así que no hace trabajo.",
  "t3":"Pregunta: un alumno lleva la mochila por un pasillo plano. ¿La fuerza hacia arriba sobre la mochila hace trabajo? (No: la fuerza va hacia arriba y el movimiento es horizontal.)",
  "t4.car":"Empujar un coche averiado {d} m con {F} N da {W} J. Si empujan dos amigos, se reparten el trabajo y el coche gana la misma energía antes.",
  "t4.bag":"Subir la mochila {d} m guarda {W} J como energía potencial. Subir corriendo da el mismo trabajo, solo que más rápido (más potencia).",
  "t4.suitcase":"A {th}° parte del tirón levanta el asa en vez de mover la maleta. Un ángulo más bajo pone más fuerza en el movimiento.",
  "t4.lifter":"Sostener la barra quieta no hace trabajo sobre ella (d = 0), pero los brazos se cansan: las fibras musculares siguen contrayéndose y gastan energía de los alimentos como calor.",
  "q1":"En la pizarra: una fuerza de {F} N actúa a {th}° del movimiento y el objeto recorre {d} m. ¿Cuánto trabajo hace la fuerza?",
  "q2":"Un alumno sube una mochila de {m} kg en vertical {h} m a velocidad constante. ¿Cuánto trabajo se hace? (g = 9.8 m/s²)",
  "q3":"Una cuerda arrastra un trineo {d} m con una fuerza de {F} N a {th}° del suelo. ¿Cuánto trabajo hace la cuerda?",
  "q4":"Un trabajador hace {W} J de trabajo empujando un carrito con una fuerza horizontal constante de {F} N. ¿Cuánto se desplaza el carrito?",
  "und.mg":"peso = {m} kg × 9.8 = {F} N","und.still":"quieto: d = 0 m",
  "c.dist":"distancia recorrida (m)","c.work":"trabajo (J)","c.still":"Sin movimiento: W = 0","c.perp":"No hay trabajo"
 },
 hi:{
  "sw.car":"आप एक बंद पड़ी कार को {F} N (न्यूटन: आप कितनी ज़ोर से धकेलते हैं) के बल से {d} m (मीटर) धकेलते हैं।","sw.bag":"आप स्कूल बैग को {F} N (न्यूटन: आप कितनी ज़ोर से उठाते हैं) के बल से सीढ़ियों पर {d} m ऊपर उठाते हैं।","sw.suitcase":"आप सूटकेस को {F} N (न्यूटन: आप कितनी ज़ोर से खींचते हैं) से {d} m खींचते हैं, हत्था ज़मीन से {th}° पर है।","sw.lifterStill":"एक भारोत्तोलक छड़ को सिर के ऊपर स्थिर पकड़े रहता है, {F} N (न्यूटन: वह कितनी ज़ोर से धकेलता है) से ऊपर धकेलते हुए।","sw.lifter":"एक भारोत्तोलक छड़ को {F} N (न्यूटन: वह कितनी ज़ोर से धकेलता है) से {d} m ऊपर धकेलता है।","sw.spring":"आप चेस्ट एक्सपैंडर को {d} m खींचते हैं। जितना ज़्यादा खींचें, उसकी स्प्रिंगें उतनी ज़ोर से वापस खींचती हैं, {F} N (न्यूटन) तक।","sw.idea":"विज्ञान में <b>कार्य</b> तभी होता है जब बल किसी चीज़ को <b>हिलाता</b> है। कार्य = बल × चली गई दूरी, J (जूल) में। बल का केवल वह भाग गिना जाता है जो गति की दिशा में हो।","sw.noF":"कोई बल नहीं, तो कोई कार्य नहीं: <b>0 J</b>।","sw.noD":"कुछ नहीं हिलता (0 m), इसलिए कार्य <b>0 J</b> है, चाहे कितनी भी थकान लगे: मांसपेशियाँ ऊर्जा को ऊष्मा के रूप में खर्च करती हैं।","sw.perp":"बल गति से समकोण पर है, इसलिए उसका कोई भाग मदद नहीं करता: कार्य <b>0 J</b> है।","sw.spring2":"बल 0 से {Fk} N तक बढ़ता है, इसलिए औसतन उसका आधा है: ½ × {Fk} × {d} = <b>{W} J</b>।","sw.angle":"{th}° पर खिंचाव का केवल {Fx} N गति की दिशा में है; बाकी हत्थे को ऊपर उठाता है।","sw.calc":"कार्य = {Fx} × {d} = <b>{W} J</b>।","sw.power":"यह {T} s में हुआ, यानी {W} ÷ {T} = <b>{P} W</b> शक्ति (वाट: कार्य कितनी तेज़ी से होता है)।","sw.tryAngle":"करके देखिए: कोण का स्लाइडर घटाइए और बॉक्स में कार्य की संख्या को बढ़ते देखिए।","sw.tryD":"करके देखिए: दूरी का स्लाइडर बदलिए और बॉक्स में \"W =\" को बदलते देखिए।",
  "p.fx":"बल कैसे बदलता है","ex.spring":"💪 जिम में चेस्ट एक्सपैंडर खींचना","t1k":"कमानी का बल खिंचाव के साथ बढ़ता है, F = kx, 0 से {F} N तक, अतः k = {k} N/m। कार्य बल–स्थिति ग्राफ़ के नीचे का त्रिभुज है: W = ½ F x = ½ k x² = {W} J।","t4.spring":"चेस्ट एक्सपैंडर की हर कमानी जितना खींचो उतना ज़ोर से खींचती है। आधी दूरी पर आपने केवल चौथाई कार्य किया है, क्योंकि W, x² के अनुसार बढ़ता है।","t7":"कार्य बल–स्थिति ग्राफ़ के नीचे का क्षेत्रफल है: नियत बल के लिए आयत F × d, कमानी के लिए त्रिभुज ½ F x, और किसी अन्य वक्र के लिए गिने गए वर्ग।","t8":"शक्ति को P = F v भी लिख सकते हैं: {F} N का बल जिसका बिंदु {v} m/s से चलता है, {P} W देता है। नियत चाल वाली कार को इंजन शक्ति = प्रतिरोधी बल × चाल चाहिए।","q1k":"बोर्ड पर: एक कमानी {d} m खींची जाती है; बल 0 से {F} N तक समान रूप से बढ़ता है। कितना कार्य हुआ, और कमानी नियतांक क्या है?","s1k":"कार्य = F–x ग्राफ़ के नीचे त्रिभुज का क्षेत्रफल = ½ × F × x","q7":"k = {k} N/m की कमानी को उसकी स्वाभाविक लंबाई से {x} m खींचा जाता है। कितना कार्य हुआ?","s7a":"बल 0 से kx तक बढ़ता है, अतः W = त्रिभुज का क्षेत्रफल = ½ × kx × x","q8":"एक कार {F} N के कुल प्रतिरोधी बल के विरुद्ध {v} m/s की नियत चाल से चलती है। इंजन को कितनी शक्ति देनी होगी?","und.kx":"कमानी: F = kx","c.pos":"स्थिति x (m)","c.force":"बल F (N)",
  "p.T":"लगा समय t",
  "v.P":"शक्ति P = W ÷ t",
  "t5":"शक्ति कार्य करने की दर है: P = W ÷ t = {W} ÷ {T} = {P} W। यह F v cos θ के बराबर भी है, जहाँ v = d ÷ t = {v} m/s। वही कार्य आधे समय में करने के लिए दोगुनी शक्ति चाहिए।",
  "t6":"कार्य–ऊर्जा प्रमेय: किसी वस्तु पर किया गया कुल कार्य उसकी गतिज ऊर्जा में परिवर्तन के बराबर है, W = ½mv² − ½mu²। घर्षण न हो तो ये {W} J गतिज ऊर्जा बन जाते हैं (उठाने पर स्थितिज ऊर्जा)।",
  "q5":"एक मोटर {m} kg भार को नियत चाल से {t} s में {h} m ऊपर उठाती है। उसकी शक्ति कितनी है? (g = 9.8 m/s²)",
  "q6":"{m} kg की गाड़ी विराम में है। {F} N का परिणामी बल उसे चिकने पथ पर {d} m धकेलता है। कार्य–ऊर्जा प्रमेय से उसकी अंतिम चाल ज्ञात कीजिए।",
  "s6a":"W = F × d = {F} × {d} = {W} J = ½mv² − 0",
  "c.P":"शक्ति P",
  "name":"किया गया कार्य",
  "fsub":"कार्य (J) = बल (N) × विस्थापन (m) × दोनों के बीच के कोण का cos",
  "idea":"बल तभी कार्य करता है जब वस्तु हिलती है, और बल का केवल वही भाग गिना जाता है जो गति की दिशा में हो। वस्तु न हिले, या बल गति के लंबवत हो, तो कार्य शून्य है।",
  "p.F":"बल F","p.d":"विस्थापन d","p.th":"बल और गति के बीच कोण θ",
  "ex.car":"🚗 बंद पड़ी कार को धकेलना","ex.bag":"🎒 बस्ता सीढ़ियों से ऊपर ले जाना","ex.suitcase":"🧳 सूटकेस को तिरछा खींचना","ex.lifter":"🏋️ भारोत्तोलक भार स्थिर पकड़े",
  "v.F":"बल F","v.d":"विस्थापन d","v.th":"कोण θ","v.Fx":"गति की दिशा में बल F cos θ","v.W":"किया गया कार्य W","v.kJ":"किलोजूल में",
  "t1":"W = F × d × cos θ = {F} × {d} × cos {th}° = {W} J।",
  "t2":"केवल गति की दिशा वाला भाग गिना जाता है: F cos θ = {Fx} N। दूसरा भाग ({Fy} N) कोई कार्य नहीं करता।",
  "t2s":"बल गति की दिशा में है (θ = 0°, cos θ = 1), इसलिए पूरे {F} N कार्य करते हैं।",
  "t2z":"वस्तु नहीं हिलती (d = 0), इसलिए बल कोई कार्य नहीं करता, चाहे थकान कितनी भी हो।",
  "t2p":"बल गति के लंबवत है: cos 90° = 0, इसलिए कार्य शून्य है।",
  "t3":"पूछिए: विद्यार्थी बस्ता लेकर समतल गलियारे में चलता है। क्या बस्ते पर ऊपर की ओर लगा बल कार्य करता है? (नहीं: बल ऊपर है, गति क्षैतिज है।)",
  "t4.car":"बंद कार को {F} N से {d} m धकेलने पर {W} J कार्य होता है। दो दोस्त साथ धकेलें तो कार्य बँट जाता है और कार को वही ऊर्जा जल्दी मिलती है।",
  "t4.bag":"बस्ता {d} m ऊपर ले जाने पर {W} J स्थितिज ऊर्जा के रूप में जमा होता है। सीढ़ियाँ दौड़कर चढ़ने पर भी कार्य उतना ही है, बस जल्दी (अधिक शक्ति)।",
  "t4.suitcase":"{th}° पर खिंचाव का एक भाग हैंडल को ऊपर उठाता है, सूटकेस को आगे नहीं बढ़ाता। हैंडल नीचा रखने पर अधिक बल गति में लगता है।",
  "t4.lifter":"छड़ को स्थिर पकड़ने में उस पर कोई कार्य नहीं होता (d = 0), फिर भी बाँहें थकती हैं: मांसपेशियाँ लगातार सिकुड़ती हैं और भोजन की ऊर्जा ऊष्मा बनती है।",
  "q1":"बोर्ड पर: {F} N का बल गति से {th}° पर लगता है और वस्तु {d} m चलती है। बल कितना कार्य करता है?",
  "q2":"एक विद्यार्थी {m} kg का बस्ता एकसमान चाल से {h} m सीधा ऊपर उठाता है। कितना कार्य हुआ? (g = 9.8 m/s²)",
  "q3":"एक रस्सी {F} N बल से ज़मीन से {th}° पर एक स्लेज को {d} m खींचती है। रस्सी कितना कार्य करती है?",
  "q4":"एक मज़दूर {F} N के स्थिर क्षैतिज बल से ट्रॉली धकेलकर {W} J कार्य करता है। ट्रॉली कितनी दूर जाती है?",
  "und.mg":"भार = {m} kg × 9.8 = {F} N","und.still":"स्थिर: d = 0 m",
  "c.dist":"विस्थापन (m)","c.work":"किया गया कार्य (J)","c.still":"गति नहीं: W = 0","c.perp":"कार्य शून्य"
 },
 te:{
  "sw.car":"మీరు ఆగిపోయిన కారును {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నెడతారు) బలంతో {d} m (మీటర్లు) నెడతారు.","sw.bag":"మీరు స్కూల్ బ్యాగును {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా ఎత్తుతారు) బలంతో మెట్లపై {d} m పైకి ఎత్తుతారు.","sw.suitcase":"మీరు సూట్‌కేస్‌ను {F} N (న్యూటన్లు: మీరు ఎంత గట్టిగా లాగుతారు) తో {d} m లాగుతారు, పిడి నేలకు {th}° వద్ద ఉంది.","sw.lifterStill":"ఒక బరువులెత్తే వ్యక్తి కడ్డీని తల పైన కదలకుండా పట్టుకుంటాడు, {F} N (న్యూటన్లు: అతను ఎంత గట్టిగా నెడతాడు) తో పైకి నెడుతూ.","sw.lifter":"ఒక బరువులెత్తే వ్యక్తి కడ్డీని {F} N (న్యూటన్లు: అతను ఎంత గట్టిగా నెడతాడు) తో {d} m పైకి నెడతాడు.","sw.spring":"మీరు ఛెస్ట్ ఎక్స్‌పాండర్‌ను {d} m సాగదీస్తారు. ఎంత ఎక్కువ సాగదీస్తే దాని స్ప్రింగ్‌లు అంత గట్టిగా వెనక్కి లాగుతాయి, {F} N (న్యూటన్లు) వరకు.","sw.idea":"విజ్ఞానశాస్త్రంలో బలం దేన్నైనా <b>కదిలించినప్పుడే</b> <b>పని</b> జరుగుతుంది. పని = బలం × కదిలిన దూరం, J (జౌల్‌లు) లో. చలన దిశలో ఉన్న బల భాగం మాత్రమే లెక్కలోకి వస్తుంది.","sw.noF":"బలమే లేకపోతే పని లేదు: <b>0 J</b>.","sw.noD":"ఏదీ కదలదు (0 m), కాబట్టి ఎంత అలసటగా అనిపించినా పని <b>0 J</b>: కండరాలు శక్తిని ఉష్ణంగా వాడతాయి.","sw.perp":"బలం చలనానికి లంబ కోణంలో ఉంది, కాబట్టి దానిలో ఏ భాగమూ సహాయపడదు: పని <b>0 J</b>.","sw.spring2":"బలం 0 నుంచి {Fk} N వరకు పెరుగుతుంది, కాబట్టి సగటున అది దానిలో సగం: ½ × {Fk} × {d} = <b>{W} J</b>.","sw.angle":"{th}° వద్ద లాగుడులో కేవలం {Fx} N మాత్రమే చలన దిశలో ఉంది; మిగతాది పిడిని పైకి లేపుతుంది.","sw.calc":"పని = {Fx} × {d} = <b>{W} J</b>.","sw.power":"ఇది {T} s లో జరిగింది, అంటే {W} ÷ {T} = <b>{P} W</b> సామర్థ్యం (వాట్లు: పని ఎంత వేగంగా జరుగుతుంది).","sw.tryAngle":"ప్రయత్నించండి: కోణం స్లైడర్‌ను తగ్గించి పెట్టెలో పని సంఖ్య పెరగడం చూడండి.","sw.tryD":"ప్రయత్నించండి: దూరం స్లైడర్‌ను మార్చి పెట్టెలో \"W =\" మారడం చూడండి.",
  "p.fx":"బలం ఎలా మారుతుంది","ex.spring":"💪 జిమ్‌లో చెస్ట్ ఎక్స్‌పాండర్ లాగడం","t1k":"స్ప్రింగ్ బలం సాగుదలతో పెరుగుతుంది, F = kx, 0 నుంచి {F} N వరకు, కాబట్టి k = {k} N/m. పని బలం–స్థానం గ్రాఫ్ కింది త్రిభుజం: W = ½ F x = ½ k x² = {W} J.","t4.spring":"చెస్ట్ ఎక్స్‌పాండర్‌లో ప్రతి స్ప్రింగ్ ఎంత సాగదీస్తే అంత గట్టిగా లాగుతుంది. సగం దూరంలో మీరు చేసిన పని నాలుగో వంతే, ఎందుకంటే W, x² ప్రకారం పెరుగుతుంది.","t7":"పని బలం–స్థానం గ్రాఫ్ కింది వైశాల్యం: స్థిర బలానికి దీర్ఘచతురస్రం F × d, స్ప్రింగ్‌కు త్రిభుజం ½ F x, ఇతర వక్రాలకు లెక్కించిన చతురస్రాలు.","t8":"సామర్థ్యాన్ని P = F v గా కూడా రాయవచ్చు: {v} m/s తో కదిలే {F} N బలం {P} W ఇస్తుంది. స్థిర వేగంతో వెళ్లే కారుకు ఇంజన్ సామర్థ్యం = నిరోధక బలం × వేగం.","q1k":"బోర్డుపై: ఒక స్ప్రింగ్‌ను {d} m సాగదీశారు; బలం 0 నుంచి {F} N వరకు సమానంగా పెరుగుతుంది. ఎంత పని జరిగింది, స్ప్రింగ్ స్థిరాంకం ఎంత?","s1k":"పని = F–x గ్రాఫ్ కింది త్రిభుజ వైశాల్యం = ½ × F × x","q7":"k = {k} N/m గల స్ప్రింగ్‌ను సహజ పొడవు నుంచి {x} m సాగదీశారు. ఎంత పని జరిగింది?","s7a":"బలం 0 నుంచి kx వరకు పెరుగుతుంది, కాబట్టి W = త్రిభుజ వైశాల్యం = ½ × kx × x","q8":"ఒక కారు {F} N మొత్తం నిరోధక బలానికి వ్యతిరేకంగా {v} m/s స్థిర వేగంతో వెళ్తుంది. ఇంజన్ ఎంత సామర్థ్యం ఇవ్వాలి?","und.kx":"స్ప్రింగ్: F = kx","c.pos":"స్థానం x (m)","c.force":"బలం F (N)",
  "p.T":"పట్టిన కాలం t",
  "v.P":"సామర్థ్యం P = W ÷ t",
  "t5":"సామర్థ్యం అంటే పని చేసే రేటు: P = W ÷ t = {W} ÷ {T} = {P} W. ఇది F v cos θ కి కూడా సమానం, v = d ÷ t = {v} m/s. అదే పనిని సగం సమయంలో చేయాలంటే రెట్టింపు సామర్థ్యం కావాలి.",
  "t6":"పని–శక్తి సిద్ధాంతం: వస్తువుపై జరిగిన నికర పని దాని గతిజ శక్తిలో మార్పుకు సమానం, W = ½mv² − ½mu². ఘర్షణ లేకపోతే ఈ {W} J గతిజ శక్తిగా (ఎత్తినప్పుడు స్థితిజ శక్తిగా) మారుతుంది.",
  "q5":"ఒక మోటారు {m} kg బరువును స్థిర వేగంతో {t} s లో {h} m పైకి ఎత్తుతుంది. దాని సామర్థ్యం ఎంత? (g = 9.8 m/s²)",
  "q6":"{m} kg బండి నిశ్చలంగా ఉంది. {F} N నికర బలం దాన్ని నునుపైన దారిలో {d} m తోస్తుంది. పని–శక్తి సిద్ధాంతంతో దాని తుది వేగం కనుగొనండి.",
  "s6a":"W = F × d = {F} × {d} = {W} J = ½mv² − 0",
  "c.P":"సామర్థ్యం P",
  "name":"చేసిన పని",
  "fsub":"పని (J) = బలం (N) × స్థానభ్రంశం (m) × వాటి మధ్య కోణం యొక్క cos",
  "idea":"వస్తువు కదిలినప్పుడే బలం పని చేస్తుంది, అదీ చలన దిశలో ఉన్న బల భాగం మాత్రమే. కదలిక లేకపోయినా, బలం చలనానికి లంబంగా ఉన్నా పని శూన్యం.",
  "p.F":"బలం F","p.d":"స్థానభ్రంశం d","p.th":"బలం, చలనం మధ్య కోణం θ",
  "ex.car":"🚗 ఆగిపోయిన కారును తోయడం","ex.bag":"🎒 బడి సంచిని మెట్లపైకి మోయడం","ex.suitcase":"🧳 సూట్‌కేసును ఏటవాలుగా లాగడం","ex.lifter":"🏋️ బరువును నిశ్చలంగా పట్టిన వెయిట్‌లిఫ్టర్",
  "v.F":"బలం F","v.d":"స్థానభ్రంశం d","v.th":"కోణం θ","v.Fx":"చలన దిశలో బలం F cos θ","v.W":"చేసిన పని W","v.kJ":"కిలోజౌల్‌లలో",
  "t1":"W = F × d × cos θ = {F} × {d} × cos {th}° = {W} J.",
  "t2":"చలన దిశలోని భాగం మాత్రమే లెక్కకు వస్తుంది: F cos θ = {Fx} N. మిగిలిన భాగం ({Fy} N) పని చేయదు.",
  "t2s":"బలం చలన దిశలోనే ఉంది (θ = 0°, cos θ = 1), కాబట్టి మొత్తం {F} N పని చేస్తుంది.",
  "t2z":"వస్తువు కదలదు (d = 0), కాబట్టి ఎంత అలసట ఉన్నా బలం పని చేయదు.",
  "t2p":"బలం చలనానికి లంబంగా ఉంది: cos 90° = 0, కాబట్టి పని శూన్యం.",
  "t3":"అడగండి: విద్యార్థి సంచి పట్టుకుని సమతల వరండాలో నడుస్తాడు. సంచిపై పైకి ఉన్న బలం పని చేస్తుందా? (లేదు: బలం పైకి, చలనం అడ్డంగా.)",
  "t4.car":"ఆగిన కారును {F} N తో {d} m తోస్తే {W} J పని జరుగుతుంది. ఇద్దరు స్నేహితులు కలిసి తోస్తే పని పంచుకుంటారు, కారుకు అదే శక్తి త్వరగా వస్తుంది.",
  "t4.bag":"సంచిని {d} m పైకి తీసుకెళ్తే {W} J స్థితిజ శక్తిగా నిల్వ ఉంటుంది. మెట్లు పరుగెత్తి ఎక్కినా పని అంతే, కేవలం త్వరగా (ఎక్కువ సామర్థ్యం).",
  "t4.suitcase":"{th}° వద్ద లాగుడులో కొంత భాగం హ్యాండిల్‌ను పైకి ఎత్తుతుంది, సూట్‌కేసును ముందుకు కదపదు. హ్యాండిల్ కోణం తగ్గిస్తే ఎక్కువ బలం చలనానికి వెళ్తుంది.",
  "t4.lifter":"కడ్డీని నిశ్చలంగా పట్టుకుంటే దానిపై పని జరగదు (d = 0), అయినా చేతులు అలసిపోతాయి: కండరాలు సంకోచిస్తూనే ఉండి ఆహార శక్తిని ఉష్ణంగా ఖర్చు చేస్తాయి.",
  "q1":"బోర్డుపై: {F} N బలం చలనానికి {th}° వద్ద పనిచేస్తుంది, వస్తువు {d} m కదులుతుంది. బలం చేసిన పని ఎంత?",
  "q2":"ఒక విద్యార్థి {m} kg సంచిని స్థిర వేగంతో {h} m నిలువుగా పైకి ఎత్తుతాడు. చేసిన పని ఎంత? (g = 9.8 m/s²)",
  "q3":"ఒక తాడు {F} N బలంతో నేలకు {th}° కోణంలో ఒక జారుడు బండిని {d} m లాగుతుంది. తాడు చేసిన పని ఎంత?",
  "q4":"ఒక కూలీ {F} N స్థిర క్షితిజ సమాంతర బలంతో ట్రాలీని తోసి {W} J పని చేస్తాడు. ట్రాలీ ఎంత దూరం కదులుతుంది?",
  "und.mg":"భారం = {m} kg × 9.8 = {F} N","und.still":"నిశ్చలం: d = 0 m",
  "c.dist":"స్థానభ్రంశం (m)","c.work":"చేసిన పని (J)","c.still":"కదలిక లేదు: W = 0","c.perp":"పని శూన్యం"
 },
 ta:{
  "sw.car":"நீங்கள் நின்றுபோன காரை {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறீர்கள்) விசையுடன் {d} m (மீட்டர்) தள்ளுகிறீர்கள்.","sw.bag":"நீங்கள் பள்ளிப் பையை {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தூக்குகிறீர்கள்) விசையுடன் படிகளில் {d} m மேலே தூக்குகிறீர்கள்.","sw.suitcase":"நீங்கள் பயணப் பெட்டியை {F} N (நியூட்டன்: எவ்வளவு வலுவாக இழுக்கிறீர்கள்) விசையுடன் {d} m இழுக்கிறீர்கள், கைப்பிடி தரைக்கு {th}° இல் உள்ளது.","sw.lifterStill":"ஒரு பளுதூக்கும் வீரர் கம்பியைத் தலைக்கு மேல் அசையாமல் பிடித்திருக்கிறார், {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறார்) விசையுடன் மேலே தள்ளியபடி.","sw.lifter":"ஒரு பளுதூக்கும் வீரர் கம்பியை {F} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறார்) விசையுடன் {d} m மேலே தள்ளுகிறார்.","sw.spring":"நீங்கள் மார்பு விரிவாக்கியை {d} m நீட்டுகிறீர்கள். எவ்வளவு நீட்டுகிறீர்களோ அவ்வளவு வலுவாக அதன் சுருள்வில்கள் திரும்ப இழுக்கின்றன, {F} N (நியூட்டன்) வரை.","sw.idea":"அறிவியலில் ஒரு விசை எதையாவது <b>நகர்த்தும்போது</b> மட்டுமே <b>வேலை</b> செய்யப்படுகிறது. வேலை = விசை × நகர்ந்த தொலைவு, J (ஜூல்) இல். இயக்கத் திசையில் உள்ள விசையின் பகுதி மட்டுமே கணக்கில் வரும்.","sw.noF":"விசையே இல்லையென்றால் வேலை இல்லை: <b>0 J</b>.","sw.noD":"எதுவும் நகரவில்லை (0 m), எனவே எவ்வளவு களைப்பாக இருந்தாலும் வேலை <b>0 J</b>: தசைகள் ஆற்றலை வெப்பமாகச் செலவிடுகின்றன.","sw.perp":"விசை இயக்கத்துக்குச் செங்கோணத்தில் உள்ளது, எனவே அதன் எந்தப் பகுதியும் உதவாது: வேலை <b>0 J</b>.","sw.spring2":"விசை 0 இலிருந்து {Fk} N வரை கூடுகிறது, எனவே சராசரியாக அது அதில் பாதி: ½ × {Fk} × {d} = <b>{W} J</b>.","sw.angle":"{th}° இல், இழுப்பின் {Fx} N மட்டுமே இயக்கத் திசையில் உள்ளது; மீதி கைப்பிடியைத் தூக்குகிறது.","sw.calc":"வேலை = {Fx} × {d} = <b>{W} J</b>.","sw.power":"இது {T} s இல் செய்யப்பட்டது, அதாவது {W} ÷ {T} = <b>{P} W</b> திறன் (வாட்: வேலை எவ்வளவு வேகமாகச் செய்யப்படுகிறது).","sw.tryAngle":"முயன்று பாருங்கள்: கோண நகர்த்தியைக் குறைத்து, பெட்டியில் வேலை எண் கூடுவதைப் பாருங்கள்.","sw.tryD":"முயன்று பாருங்கள்: தொலைவு நகர்த்தியை மாற்றி, பெட்டியில் \"W =\" மாறுவதைப் பாருங்கள்.",
  "p.fx":"விசை எப்படி மாறுகிறது","ex.spring":"💪 உடற்பயிற்சிக் கூடத்தில் மார்பு விரிவாக்கியை இழுத்தல்","t1k":"சுருள்வில்லின் விசை நீட்சியுடன் கூடுகிறது, F = kx, 0 இலிருந்து {F} N வரை; எனவே k = {k} N/m. வேலை என்பது விசை–நிலை வரைபடத்தின் கீழுள்ள முக்கோணம்: W = ½ F x = ½ k x² = {W} J.","t4.spring":"மார்பு விரிவாக்கியின் ஒவ்வொரு சுருள்வில்லும் எவ்வளவு நீட்டுகிறோமோ அவ்வளவு வலுவாக இழுக்கிறது. பாதி தூரத்தில் நீங்கள் செய்தது கால் பங்கு வேலையே; ஏனெனில் W, x² படி கூடுகிறது.","t7":"வேலை என்பது விசை–நிலை வரைபடத்தின் கீழுள்ள பரப்பு: மாறா விசைக்குச் செவ்வகம் F × d, சுருள்வில்லுக்கு முக்கோணம் ½ F x, பிற வளைவுகளுக்கு எண்ணிய சதுரங்கள்.","t8":"திறனை P = F v எனவும் எழுதலாம்: {v} m/s இல் நகரும் {F} N விசை {P} W தருகிறது. மாறா வேகத்தில் செல்லும் காருக்கு எஞ்சின் திறன் = இழுவை விசை × வேகம்.","q1k":"பலகையில்: ஒரு சுருள்வில் {d} m நீட்டப்படுகிறது; விசை 0 இலிருந்து {F} N வரை சீராகக் கூடுகிறது. எவ்வளவு வேலை செய்யப்பட்டது, சுருள்வில் மாறிலி என்ன?","s1k":"வேலை = F–x வரைபடத்தின் கீழுள்ள முக்கோணப் பரப்பு = ½ × F × x","q7":"k = {k} N/m உள்ள சுருள்வில் அதன் இயல்பு நீளத்திலிருந்து {x} m நீட்டப்படுகிறது. எவ்வளவு வேலை செய்யப்பட்டது?","s7a":"விசை 0 இலிருந்து kx வரை கூடுகிறது; எனவே W = முக்கோணப் பரப்பு = ½ × kx × x","q8":"ஒரு கார் {F} N மொத்த இழுவை விசைக்கு எதிராக {v} m/s மாறா வேகத்தில் செல்கிறது. எஞ்சின் எவ்வளவு திறன் தர வேண்டும்?","und.kx":"சுருள்வில்: F = kx","c.pos":"நிலை x (m)","c.force":"விசை F (N)",
  "p.T":"எடுத்த நேரம் t",
  "v.P":"திறன் P = W ÷ t",
  "t5":"திறன் என்பது வேலை செய்யும் வீதம்: P = W ÷ t = {W} ÷ {T} = {P} W. இது F v cos θ-க்கும் சமம், v = d ÷ t = {v} m/s. அதே வேலையைப் பாதி நேரத்தில் செய்ய இரு மடங்கு திறன் தேவை.",
  "t6":"வேலை–ஆற்றல் தேற்றம்: பொருளின் மீது செய்யப்பட்ட நிகர வேலை அதன் இயக்க ஆற்றல் மாற்றத்துக்குச் சமம், W = ½mv² − ½mu². உராய்வு இல்லையெனில் இந்த {W} J இயக்க ஆற்றலாக (தூக்கும்போது நிலை ஆற்றலாக) மாறும்.",
  "q5":"ஒரு மோட்டார் {m} kg சுமையை மாறா வேகத்தில் {t} s-இல் {h} m உயர்த்துகிறது. அதன் திறன் என்ன? (g = 9.8 m/s²)",
  "q6":"{m} kg வண்டி ஓய்வில் உள்ளது. {F} N நிகர விசை அதை வழுவழுப்பான பாதையில் {d} m தள்ளுகிறது. வேலை–ஆற்றல் தேற்றத்தால் அதன் இறுதி வேகத்தைக் காண்க.",
  "s6a":"W = F × d = {F} × {d} = {W} J = ½mv² − 0",
  "c.P":"திறன் P",
  "name":"செய்யப்பட்ட வேலை",
  "fsub":"வேலை (J) = விசை (N) × இடப்பெயர்ச்சி (m) × இரண்டுக்கும் இடையிலான கோணத்தின் cos",
  "idea":"பொருள் நகர்ந்தால் மட்டுமே விசை வேலை செய்கிறது, அதுவும் இயக்கத் திசையில் உள்ள விசைப் பகுதி மட்டுமே. நகர்வு இல்லையெனில் அல்லது விசை இயக்கத்துக்குச் செங்குத்தாக இருந்தால் வேலை சுழி.",
  "p.F":"விசை F","p.d":"இடப்பெயர்ச்சி d","p.th":"விசைக்கும் இயக்கத்துக்கும் இடையே கோணம் θ",
  "ex.car":"🚗 நின்றுபோன காரைத் தள்ளுதல்","ex.bag":"🎒 பள்ளிப் பையைப் படிகளில் தூக்குதல்","ex.suitcase":"🧳 சூட்கேஸைச் சாய்வாக இழுத்தல்","ex.lifter":"🏋️ எடையை அசையாமல் பிடிக்கும் பளுதூக்குபவர்",
  "v.F":"விசை F","v.d":"இடப்பெயர்ச்சி d","v.th":"கோணம் θ","v.Fx":"இயக்கத் திசையில் விசை F cos θ","v.W":"செய்யப்பட்ட வேலை W","v.kJ":"கிலோஜூலில்",
  "t1":"W = F × d × cos θ = {F} × {d} × cos {th}° = {W} J.",
  "t2":"இயக்கத் திசைப் பகுதி மட்டுமே கணக்கில் வரும்: F cos θ = {Fx} N. மற்ற பகுதி ({Fy} N) வேலை செய்யாது.",
  "t2s":"விசை இயக்கத் திசையிலேயே உள்ளது (θ = 0°, cos θ = 1), எனவே முழு {F} N உம் வேலை செய்கிறது.",
  "t2z":"பொருள் நகரவில்லை (d = 0), எனவே எவ்வளவு களைப்பாக இருந்தாலும் விசை வேலை செய்யாது.",
  "t2p":"விசை இயக்கத்துக்குச் செங்குத்து: cos 90° = 0, எனவே வேலை சுழி.",
  "t3":"கேளுங்கள்: மாணவர் பையைப் பிடித்தபடி சமதள நடைபாதையில் நடக்கிறார். பையின் மீதான மேல்நோக்கு விசை வேலை செய்கிறதா? (இல்லை: விசை மேலே, இயக்கம் கிடைமட்டம்.)",
  "t4.car":"நின்ற காரை {F} N விசையால் {d} m தள்ளினால் {W} J வேலை. இரு நண்பர்கள் சேர்ந்து தள்ளினால் வேலை பகிரப்படும், காருக்கு அதே ஆற்றல் விரைவில் கிடைக்கும்.",
  "t4.bag":"பையை {d} m மேலே கொண்டுசென்றால் {W} J நிலை ஆற்றலாகச் சேமிக்கப்படும். படிகளில் ஓடி ஏறினாலும் வேலை அதே, வேகமாக மட்டும் (அதிகத் திறன்).",
  "t4.suitcase":"{th}° இல் இழுப்பின் ஒரு பகுதி கைப்பிடியை மேலே தூக்குகிறது, சூட்கேஸை முன்னே நகர்த்துவதில்லை. கைப்பிடிக் கோணத்தைக் குறைத்தால் அதிக விசை இயக்கத்துக்குப் போகும்.",
  "t4.lifter":"கம்பியை அசையாமல் பிடிப்பதால் அதன்மீது வேலை இல்லை (d = 0), ஆனால் கைகள் களைக்கின்றன: தசைகள் தொடர்ந்து சுருங்கி உணவு ஆற்றலை வெப்பமாகச் செலவிடுகின்றன.",
  "q1":"பலகையில்: {F} N விசை இயக்கத்துக்கு {th}° இல் செயல்படுகிறது, பொருள் {d} m நகர்கிறது. விசை செய்த வேலை என்ன?",
  "q2":"ஒரு மாணவர் {m} kg பையைச் சீரான வேகத்தில் {h} m நேராக மேலே தூக்குகிறார். செய்யப்பட்ட வேலை என்ன? (g = 9.8 m/s²)",
  "q3":"ஒரு கயிறு {F} N விசையுடன் தரைக்கு {th}° கோணத்தில் ஒரு சறுக்கு வண்டியை {d} m இழுக்கிறது. கயிறு செய்த வேலை என்ன?",
  "q4":"ஒரு தொழிலாளி {F} N நிலையான கிடைமட்ட விசையால் தள்ளுவண்டியைத் தள்ளி {W} J வேலை செய்கிறார். வண்டி எவ்வளவு தொலைவு நகரும்?",
  "und.mg":"எடை = {m} kg × 9.8 = {F} N","und.still":"அசையாமல்: d = 0 m",
  "c.dist":"இடப்பெயர்ச்சி (m)","c.work":"செய்த வேலை (J)","c.still":"நகர்வு இல்லை: W = 0","c.perp":"வேலை சுழி"
 },
 kn:{
  "sw.car":"ನೀವು ಕೆಟ್ಟು ನಿಂತ ಕಾರನ್ನು {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀರಿ) ಬಲದಿಂದ {d} m (ಮೀಟರ್) ತಳ್ಳುತ್ತೀರಿ.","sw.bag":"ನೀವು ಶಾಲಾ ಚೀಲವನ್ನು {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ಎತ್ತುತ್ತೀರಿ) ಬಲದಿಂದ ಮೆಟ್ಟಿಲುಗಳಲ್ಲಿ {d} m ಮೇಲಕ್ಕೆ ಎತ್ತುತ್ತೀರಿ.","sw.suitcase":"ನೀವು ಸೂಟ್‌ಕೇಸ್ ಅನ್ನು {F} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತೀರಿ) ಬಲದಿಂದ {d} m ಎಳೆಯುತ್ತೀರಿ, ಹಿಡಿಕೆ ನೆಲಕ್ಕೆ {th}° ನಲ್ಲಿದೆ.","sw.lifterStill":"ಒಬ್ಬ ಭಾರ ಎತ್ತುವವನು ಸರಳನ್ನು ತಲೆಯ ಮೇಲೆ ಅಲುಗಾಡದಂತೆ ಹಿಡಿದಿದ್ದಾನೆ, {F} N (ನ್ಯೂಟನ್: ಅವನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತಾನೆ) ಬಲದಿಂದ ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತಾ.","sw.lifter":"ಒಬ್ಬ ಭಾರ ಎತ್ತುವವನು ಸರಳನ್ನು {F} N (ನ್ಯೂಟನ್: ಅವನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತಾನೆ) ಬಲದಿಂದ {d} m ಮೇಲಕ್ಕೆ ತಳ್ಳುತ್ತಾನೆ.","sw.spring":"ನೀವು ಚೆಸ್ಟ್ ಎಕ್ಸ್‌ಪ್ಯಾಂಡರ್ ಅನ್ನು {d} m ಹಿಗ್ಗಿಸುತ್ತೀರಿ. ಎಷ್ಟು ಹೆಚ್ಚು ಹಿಗ್ಗಿಸುತ್ತೀರೋ ಅದರ ಸ್ಪ್ರಿಂಗ್‌ಗಳು ಅಷ್ಟು ಬಲವಾಗಿ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತವೆ, {F} N (ನ್ಯೂಟನ್) ವರೆಗೆ.","sw.idea":"ವಿಜ್ಞಾನದಲ್ಲಿ ಬಲ ಏನನ್ನಾದರೂ <b>ಚಲಿಸಿದಾಗ</b> ಮಾತ್ರ <b>ಕೆಲಸ</b> ಆಗುತ್ತದೆ. ಕೆಲಸ = ಬಲ × ಚಲಿಸಿದ ದೂರ, J (ಜೂಲ್) ನಲ್ಲಿ. ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲಿರುವ ಬಲದ ಭಾಗ ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ.","sw.noF":"ಬಲವೇ ಇಲ್ಲದಿದ್ದರೆ ಕೆಲಸವಿಲ್ಲ: <b>0 J</b>.","sw.noD":"ಏನೂ ಚಲಿಸುವುದಿಲ್ಲ (0 m), ಆದ್ದರಿಂದ ಎಷ್ಟೇ ಆಯಾಸವೆನಿಸಿದರೂ ಕೆಲಸ <b>0 J</b>: ಸ್ನಾಯುಗಳು ಶಕ್ತಿಯನ್ನು ಶಾಖವಾಗಿ ಬಳಸುತ್ತವೆ.","sw.perp":"ಬಲ ಚಲನೆಗೆ ಲಂಬ ಕೋನದಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅದರ ಯಾವ ಭಾಗವೂ ಸಹಾಯ ಮಾಡುವುದಿಲ್ಲ: ಕೆಲಸ <b>0 J</b>.","sw.spring2":"ಬಲ 0 ಯಿಂದ {Fk} N ವರೆಗೆ ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ ಸರಾಸರಿ ಅದರ ಅರ್ಧ: ½ × {Fk} × {d} = <b>{W} J</b>.","sw.angle":"{th}° ನಲ್ಲಿ ಎಳೆತದ ಕೇವಲ {Fx} N ಮಾತ್ರ ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲಿದೆ; ಉಳಿದದ್ದು ಹಿಡಿಕೆಯನ್ನು ಮೇಲೆತ್ತುತ್ತದೆ.","sw.calc":"ಕೆಲಸ = {Fx} × {d} = <b>{W} J</b>.","sw.power":"ಇದು {T} s ನಲ್ಲಿ ಆಯಿತು, ಅಂದರೆ {W} ÷ {T} = <b>{P} W</b> ಸಾಮರ್ಥ್ಯ (ವ್ಯಾಟ್: ಕೆಲಸ ಎಷ್ಟು ವೇಗವಾಗಿ ಆಗುತ್ತದೆ).","sw.tryAngle":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನದ ಸ್ಲೈಡರ್ ಅನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿನ ಕೆಲಸದ ಸಂಖ್ಯೆ ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ.","sw.tryD":"ಪ್ರಯತ್ನಿಸಿ: ದೂರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿನ \"W =\" ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "p.fx":"ಬಲ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ","ex.spring":"💪 ಜಿಮ್‌ನಲ್ಲಿ ಚೆಸ್ಟ್ ಎಕ್ಸ್‌ಪ್ಯಾಂಡರ್ ಎಳೆಯುವುದು","t1k":"ಸ್ಪ್ರಿಂಗ್‌ನ ಬಲ ಹಿಗ್ಗುವಿಕೆಯೊಂದಿಗೆ ಹೆಚ್ಚುತ್ತದೆ, F = kx, 0 ಯಿಂದ {F} N ವರೆಗೆ; ಆದ್ದರಿಂದ k = {k} N/m. ಕೆಲಸ ಬಲ–ಸ್ಥಾನ ನಕ್ಷೆಯ ಕೆಳಗಿನ ತ್ರಿಭುಜ: W = ½ F x = ½ k x² = {W} J.","t4.spring":"ಚೆಸ್ಟ್ ಎಕ್ಸ್‌ಪ್ಯಾಂಡರ್‌ನ ಪ್ರತಿ ಸ್ಪ್ರಿಂಗ್ ಎಷ್ಟು ಹಿಗ್ಗಿಸಿದರೆ ಅಷ್ಟು ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ. ಅರ್ಧ ದೂರದಲ್ಲಿ ನೀವು ಮಾಡಿದ ಕೆಲಸ ಕಾಲು ಭಾಗ ಮಾತ್ರ, ಏಕೆಂದರೆ W, x² ಪ್ರಕಾರ ಹೆಚ್ಚುತ್ತದೆ.","t7":"ಕೆಲಸ ಬಲ–ಸ್ಥಾನ ನಕ್ಷೆಯ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ: ಸ್ಥಿರ ಬಲಕ್ಕೆ ಆಯತ F × d, ಸ್ಪ್ರಿಂಗ್‌ಗೆ ತ್ರಿಭುಜ ½ F x, ಇತರ ವಕ್ರಗಳಿಗೆ ಎಣಿಸಿದ ಚೌಕಗಳು.","t8":"ಸಾಮರ್ಥ್ಯವನ್ನು P = F v ಎಂದೂ ಬರೆಯಬಹುದು: {v} m/s ನಲ್ಲಿ ಚಲಿಸುವ {F} N ಬಲ {P} W ಕೊಡುತ್ತದೆ. ಸ್ಥಿರ ವೇಗದ ಕಾರಿಗೆ ಎಂಜಿನ್ ಸಾಮರ್ಥ್ಯ = ಎಳೆತದ ಬಲ × ವೇಗ.","q1k":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಸ್ಪ್ರಿಂಗ್ ಅನ್ನು {d} m ಹಿಗ್ಗಿಸಲಾಗಿದೆ; ಬಲ 0 ಯಿಂದ {F} N ವರೆಗೆ ಏಕರೀತಿಯಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ. ಎಷ್ಟು ಕೆಲಸ ಆಯಿತು, ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ ಎಷ್ಟು?","s1k":"ಕೆಲಸ = F–x ನಕ್ಷೆಯ ಕೆಳಗಿನ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ = ½ × F × x","q7":"k = {k} N/m ಇರುವ ಸ್ಪ್ರಿಂಗ್ ಅನ್ನು ಸಹಜ ಉದ್ದದಿಂದ {x} m ಹಿಗ್ಗಿಸಲಾಗಿದೆ. ಎಷ್ಟು ಕೆಲಸ ಆಯಿತು?","s7a":"ಬಲ 0 ಯಿಂದ kx ವರೆಗೆ ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ W = ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ = ½ × kx × x","q8":"ಒಂದು ಕಾರು {F} N ಒಟ್ಟು ಎಳೆತದ ಬಲದ ವಿರುದ್ಧ {v} m/s ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಎಂಜಿನ್ ಎಷ್ಟು ಸಾಮರ್ಥ್ಯ ಕೊಡಬೇಕು?","und.kx":"ಸ್ಪ್ರಿಂಗ್: F = kx","c.pos":"ಸ್ಥಾನ x (m)","c.force":"ಬಲ F (N)",
  "p.T":"ತೆಗೆದುಕೊಂಡ ಕಾಲ t",
  "v.P":"ಸಾಮರ್ಥ್ಯ P = W ÷ t",
  "t5":"ಸಾಮರ್ಥ್ಯ ಎಂದರೆ ಕೆಲಸ ಮಾಡುವ ದರ: P = W ÷ t = {W} ÷ {T} = {P} W. ಇದು F v cos θ ಗೂ ಸಮ, v = d ÷ t = {v} m/s. ಅದೇ ಕೆಲಸವನ್ನು ಅರ್ಧ ಸಮಯದಲ್ಲಿ ಮಾಡಲು ಎರಡರಷ್ಟು ಸಾಮರ್ಥ್ಯ ಬೇಕು.",
  "t6":"ಕೆಲಸ–ಶಕ್ತಿ ಪ್ರಮೇಯ: ವಸ್ತುವಿನ ಮೇಲೆ ಮಾಡಿದ ನಿವ್ವಳ ಕೆಲಸ ಅದರ ಚಲನ ಶಕ್ತಿಯ ಬದಲಾವಣೆಗೆ ಸಮ, W = ½mv² − ½mu². ಘರ್ಷಣೆ ಇಲ್ಲದಿದ್ದರೆ ಈ {W} J ಚಲನ ಶಕ್ತಿಯಾಗಿ (ಎತ್ತುವಾಗ ಸ್ಥಿತಿ ಶಕ್ತಿಯಾಗಿ) ಬದಲಾಗುತ್ತದೆ.",
  "q5":"ಒಂದು ಮೋಟಾರ್ {m} kg ಹೊರೆಯನ್ನು ಸ್ಥಿರ ವೇಗದಲ್ಲಿ {t} s ನಲ್ಲಿ {h} m ಮೇಲೆತ್ತುತ್ತದೆ. ಅದರ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "q6":"{m} kg ಬಂಡಿ ವಿರಾಮದಲ್ಲಿದೆ. {F} N ನಿವ್ವಳ ಬಲ ಅದನ್ನು ನಯವಾದ ಹಾದಿಯಲ್ಲಿ {d} m ತಳ್ಳುತ್ತದೆ. ಕೆಲಸ–ಶಕ್ತಿ ಪ್ರಮೇಯದಿಂದ ಅದರ ಅಂತಿಮ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6a":"W = F × d = {F} × {d} = {W} J = ½mv² − 0",
  "c.P":"ಸಾಮರ್ಥ್ಯ P",
  "name":"ಮಾಡಿದ ಕೆಲಸ",
  "fsub":"ಕೆಲಸ (J) = ಬಲ (N) × ಸ್ಥಾನಪಲ್ಲಟ (m) × ಅವುಗಳ ನಡುವಿನ ಕೋನದ cos",
  "idea":"ವಸ್ತು ಚಲಿಸಿದಾಗ ಮಾತ್ರ ಬಲ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಅದೂ ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲಿರುವ ಬಲದ ಭಾಗ ಮಾತ್ರ. ಚಲನೆ ಇಲ್ಲದಿದ್ದರೆ ಅಥವಾ ಬಲ ಚಲನೆಗೆ ಲಂಬವಾಗಿದ್ದರೆ ಕೆಲಸ ಶೂನ್ಯ.",
  "p.F":"ಬಲ F","p.d":"ಸ್ಥಾನಪಲ್ಲಟ d","p.th":"ಬಲ ಮತ್ತು ಚಲನೆಯ ನಡುವಿನ ಕೋನ θ",
  "ex.car":"🚗 ಕೆಟ್ಟು ನಿಂತ ಕಾರನ್ನು ತಳ್ಳುವುದು","ex.bag":"🎒 ಶಾಲಾ ಚೀಲವನ್ನು ಮೆಟ್ಟಿಲು ಹತ್ತಿಸುವುದು","ex.suitcase":"🧳 ಸೂಟ್‌ಕೇಸ್ ಅನ್ನು ಓರೆಯಾಗಿ ಎಳೆಯುವುದು","ex.lifter":"🏋️ ಭಾರವನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿದ ಭಾರ ಎತ್ತುವವರು",
  "v.F":"ಬಲ F","v.d":"ಸ್ಥಾನಪಲ್ಲಟ d","v.th":"ಕೋನ θ","v.Fx":"ಚಲನೆಯ ದಿಕ್ಕಿನ ಬಲ F cos θ","v.W":"ಮಾಡಿದ ಕೆಲಸ W","v.kJ":"ಕಿಲೋಜೌಲ್‌ಗಳಲ್ಲಿ",
  "t1":"W = F × d × cos θ = {F} × {d} × cos {th}° = {W} J.",
  "t2":"ಚಲನೆಯ ದಿಕ್ಕಿನ ಭಾಗ ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ: F cos θ = {Fx} N. ಉಳಿದ ಭಾಗ ({Fy} N) ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "t2s":"ಬಲ ಚಲನೆಯ ದಿಕ್ಕಿನಲ್ಲೇ ಇದೆ (θ = 0°, cos θ = 1), ಆದ್ದರಿಂದ ಪೂರ್ತಿ {F} N ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t2z":"ವಸ್ತು ಚಲಿಸುವುದಿಲ್ಲ (d = 0), ಆದ್ದರಿಂದ ಎಷ್ಟೇ ಆಯಾಸವಾದರೂ ಬಲ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.",
  "t2p":"ಬಲ ಚಲನೆಗೆ ಲಂಬವಾಗಿದೆ: cos 90° = 0, ಆದ್ದರಿಂದ ಕೆಲಸ ಶೂನ್ಯ.",
  "t3":"ಕೇಳಿ: ವಿದ್ಯಾರ್ಥಿ ಚೀಲ ಹಿಡಿದು ಸಮತಟ್ಟಾದ ಕಾರಿಡಾರ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತಾನೆ. ಚೀಲದ ಮೇಲಿನ ಮೇಲ್ಮುಖ ಬಲ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ? (ಇಲ್ಲ: ಬಲ ಮೇಲಕ್ಕೆ, ಚಲನೆ ಅಡ್ಡಕ್ಕೆ.)",
  "t4.car":"ನಿಂತ ಕಾರನ್ನು {F} N ನಿಂದ {d} m ತಳ್ಳಿದರೆ {W} J ಕೆಲಸ. ಇಬ್ಬರು ಸ್ನೇಹಿತರು ಸೇರಿ ತಳ್ಳಿದರೆ ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ, ಕಾರಿಗೆ ಅದೇ ಶಕ್ತಿ ಬೇಗ ಸಿಗುತ್ತದೆ.",
  "t4.bag":"ಚೀಲವನ್ನು {d} m ಮೇಲೆ ಒಯ್ದರೆ {W} J ಸ್ಥಿತಿ ಶಕ್ತಿಯಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ. ಮೆಟ್ಟಿಲು ಓಡಿ ಹತ್ತಿದರೂ ಕೆಲಸ ಅಷ್ಟೇ, ಬೇಗ ಮಾತ್ರ (ಹೆಚ್ಚು ಸಾಮರ್ಥ್ಯ).",
  "t4.suitcase":"{th}° ನಲ್ಲಿ ಎಳೆತದ ಒಂದು ಭಾಗ ಹಿಡಿಯನ್ನು ಮೇಲೆತ್ತುತ್ತದೆ, ಸೂಟ್‌ಕೇಸ್ ಅನ್ನು ಮುಂದೆ ಸರಿಸುವುದಿಲ್ಲ. ಹಿಡಿಯ ಕೋನ ಕಡಿಮೆ ಮಾಡಿದರೆ ಹೆಚ್ಚು ಬಲ ಚಲನೆಗೆ ಹೋಗುತ್ತದೆ.",
  "t4.lifter":"ಸರಳನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿದರೆ ಅದರ ಮೇಲೆ ಕೆಲಸ ಇಲ್ಲ (d = 0), ಆದರೂ ಕೈಗಳು ದಣಿಯುತ್ತವೆ: ಸ್ನಾಯುಗಳು ಸಂಕುಚಿಸುತ್ತಲೇ ಇದ್ದು ಆಹಾರ ಶಕ್ತಿಯನ್ನು ಉಷ್ಣವಾಗಿ ವ್ಯಯಿಸುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {F} N ಬಲ ಚಲನೆಗೆ {th}° ನಲ್ಲಿ ವರ್ತಿಸುತ್ತದೆ, ವಸ್ತು {d} m ಚಲಿಸುತ್ತದೆ. ಬಲ ಮಾಡಿದ ಕೆಲಸ ಎಷ್ಟು?",
  "q2":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {m} kg ಚೀಲವನ್ನು ಸ್ಥಿರ ವೇಗದಲ್ಲಿ {h} m ನೇರವಾಗಿ ಮೇಲೆತ್ತುತ್ತಾನೆ. ಮಾಡಿದ ಕೆಲಸ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "q3":"ಒಂದು ಹಗ್ಗ {F} N ಬಲದಿಂದ ನೆಲಕ್ಕೆ {th}° ಕೋನದಲ್ಲಿ ಜಾರುಬಂಡಿಯನ್ನು {d} m ಎಳೆಯುತ್ತದೆ. ಹಗ್ಗ ಮಾಡಿದ ಕೆಲಸ ಎಷ್ಟು?",
  "q4":"ಒಬ್ಬ ಕಾರ್ಮಿಕ {F} N ಸ್ಥಿರ ಅಡ್ಡ ಬಲದಿಂದ ಟ್ರಾಲಿಯನ್ನು ತಳ್ಳಿ {W} J ಕೆಲಸ ಮಾಡುತ್ತಾನೆ. ಟ್ರಾಲಿ ಎಷ್ಟು ದೂರ ಚಲಿಸುತ್ತದೆ?",
  "und.mg":"ತೂಕ = {m} kg × 9.8 = {F} N","und.still":"ಸ್ಥಿರ: d = 0 m",
  "c.dist":"ಸ್ಥಾನಪಲ್ಲಟ (m)","c.work":"ಮಾಡಿದ ಕೆಲಸ (J)","c.still":"ಚಲನೆ ಇಲ್ಲ: W = 0","c.perp":"ಕೆಲಸ ಶೂನ್ಯ"
 }
},
kw:{
  en:{law:["work done","work is done","how much work","joule","no work","w = f","w=fd","force and distance"],
    ex:{spring:["chest expander", "gym spring", "stretching a spring"],car:["stalled car","broken-down car","push a car","pushing a car","car"],bag:["school bag","schoolbag","backpack","upstairs","stairs"],suitcase:["suitcase","trolley bag","luggage","handle"],lifter:["weightlifter","weight lifter","barbell","holding still","holds still","overhead"]},
    param:{F:["force"],d:["distance"],th:["angle"]},wb:["work done","how much work","joule","stalled","upstairs","weightlifter","holding still","holds still"],still:["holding still","holds still","held still","still above","not moving","doesn't move","without moving"],spr:["spring", "f = kx"]},
  es:{law:["trabajo mecánico","trabajo realizado","cuánto trabajo","trabajo","julio"],
    ex:{spring:["extensor de pecho", "extensor"],car:["coche averiado","coche","carro"],bag:["mochila","escalera"],suitcase:["maleta"],lifter:["pesista","halterófil","barra","levantador de pesas"]},
    param:{F:["fuerza"],d:["distancia"],th:["ángulo"]},wb:["trabajo","julio","averiado","pesista","halterófil"],still:["quieto","quieta","sin moverse","inmóvil"],spr:["resorte", "muelle"]},
  hi:{law:["किया गया कार्य","कार्य","जूल"],
    ex:{spring:["चेस्ट एक्सपैंडर", "एक्सपैंडर"],car:["बंद पड़ी कार","बंद कार","कार को"],bag:["बस्ता","बस्ते","सीढ़ि"],suitcase:["सूटकेस"],lifter:["भारोत्तोलक","वेटलिफ्टर","बारबेल"]},
    param:{F:["बल"],d:["विस्थापन","दूरी"],th:["कोण"]},wb:["किया गया कार्य","कार्य","जूल","भारोत्तोलक"],still:["स्थिर","नहीं हिल"],spr:["कमानी", "स्प्रिंग"]},
  te:{law:["చేసిన పని","పని","జౌల్"],
    ex:{spring:["చెస్ట్ ఎక్స్‌పాండర్", "ఎక్స్‌పాండర్"],car:["ఆగిపోయిన కారు","ఆగిపోయిన కారును","కారు"],bag:["బడి సంచి","సంచి","మెట్ల"],suitcase:["సూట్‌కేసు","సూట్‌కేస్"],lifter:["వెయిట్‌లిఫ్టర్","బరువులెత్తే"]},
    param:{F:["బలం"],d:["స్థానభ్రంశం","దూరం"],th:["కోణం"]},wb:["చేసిన పని","పని ఎంత","జౌల్","వెయిట్‌లిఫ్టర్"],still:["నిశ్చలం","కదలకుండా"],spr:["స్ప్రింగ్"]},
  ta:{law:["செய்யப்பட்ட வேலை","வேலை","ஜூல்"],
    ex:{spring:["மார்பு விரிவாக்கி", "விரிவாக்கி"],car:["நின்றுபோன கார்","காரை","கார்"],bag:["பள்ளிப் பை","பையை","படிகளில்"],suitcase:["சூட்கேஸ்"],lifter:["பளுதூக்கு","பளு தூக்கு"]},
    param:{F:["விசை"],d:["இடப்பெயர்ச்சி","தொலைவு"],th:["கோணம்"]},wb:["செய்யப்பட்ட வேலை","வேலை","ஜூல்","பளுதூக்கு"],still:["அசையாமல்"],spr:["சுருள்வில்"]},
  kn:{law:["ಮಾಡಿದ ಕೆಲಸ","ಕೆಲಸ","ಜೌಲ್"],
    ex:{spring:["ಚೆಸ್ಟ್ ಎಕ್ಸ್‌ಪ್ಯಾಂಡರ್", "ಎಕ್ಸ್‌ಪ್ಯಾಂಡರ್"],car:["ಕೆಟ್ಟು ನಿಂತ ಕಾರು","ಕಾರನ್ನು","ಕಾರು"],bag:["ಶಾಲಾ ಚೀಲ","ಚೀಲ","ಮೆಟ್ಟಿಲು"],suitcase:["ಸೂಟ್‌ಕೇಸ್"],lifter:["ಭಾರ ಎತ್ತುವ","ವೇಟ್‌ಲಿಫ್ಟರ್"]},
    param:{F:["ಬಲ"],d:["ಸ್ಥಾನಪಲ್ಲಟ","ದೂರ"],th:["ಕೋನ"]},wb:["ಮಾಡಿದ ಕೆಲಸ","ಕೆಲಸ","ಜೌಲ್","ಭಾರ ಎತ್ತುವ"],still:["ಸ್ಥಿರವಾಗಿ","ಅಲುಗಾಡದೆ"],spr:["ಸ್ಪ್ರಿಂಗ್"]}
}
});
})(window.TB);
