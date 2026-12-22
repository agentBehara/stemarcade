// Speed, Distance & Time — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='sdt', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
TB.topic({
id:ID, subj:'math', ord:19, short:"d = s × t",
hint:[],
// "how far / average speed / km in … hours": a steady-speed journey (maths), not acceleration (kinematics) or inverse proportion (ratio)
route:[{kw:'sdw',s:7}],
formula:'d = s × t',
params:{ v:{l:'p.v',u:'km/h',min:1,max:1000,step:0.5}, T:{l:'p.T',u:'h',min:0.05,max:12,step:0.05} },
examples:[
  {id:'train',set:{v:90,T:4}},
  {id:'cycle',set:{v:12,T:0.25}},
  {id:'flight',set:{v:750,T:2}},
  {id:'run',set:{v:12,T:3.5}},
  {id:'odo',set:{v:40,T:1.5}},
  {id:'motion',set:{v:60,T:2}}
],
calc(p){ const d=p.v*p.T; return {d,min:p.T*60,ms:p.v/3.6,pace:60/p.v,half:p.T/2,x:d*3}; },
vals(p,r,ex){ return [[tx('p.v'),fmt(p.v)+' km/h = '+fmt(r.ms)+' m/s'],[tx('p.T'),fmt(p.T)+' h = '+fmt(r.min)+' '+tx('u.min')],[tx('v.d')+' = s × t',fmt(r.d)+' km']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=fmt, out=[], id=ex.id, N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  const hrs=S((p.T===1?'hr1':'hrN')+(p.T<1||Math.abs(p.T-Math.round(p.T))>1e-9?'m':''),{T:f(p.T),min:f(r.min)});
  const v={v:f(p.v),T:f(p.T),hrs,d:f(r.d),e:eq(N(p.v)*N(p.T),r.d),pace:f(r.pace),ep:eq(60/N(p.v),r.pace),ms:f(r.ms),em:eq(N(p.v)/3.6,r.ms),half:f(r.half)};
  out.push(S(['train','cycle','flight','run','odo','motion'].includes(id)?id:'train',v)+' '+S('kmh'));
  out.push(S('idea'));
  out.push(S('dist',v));
  if(id==='odo') out.push(S('odoBack',v));
  else if(id==='motion') out.push(S('motionRef'));
  else if(id==='run') out.push(S('pace',v));
  else if(id==='flight') out.push(S('ms',v));
  else out.push(S('turn',v));
  out.push(id==='motion'?S('tryMotion'):id==='odo'?S('tryOdo'):S('try'));
  return out; },
talk(p,r,ex){ const o={v:fmt(p.v),T:fmt(p.T),d:fmt(r.d),mph:fmt(p.v/1.609),ms:fmt(r.ms)};
  if(ex.id==='odo') return [tx('o1',o),tx('o2'),tx('o3',o),tx('o4')];
  if(ex.id==='motion') return [tx('m1',o),tx('m2'),tx('m3'),tx('m4')];
  return [tx('t1',{v:fmt(p.v)}),tx('t2',{v:fmt(p.v),T:fmt(p.T),d:fmt(r.d)}),tx('t3',{T:fmt(p.T),m:fmt(r.min),h:fmt(r.half)}),
  tx('t4.'+ex.id,{ms:fmt(r.ms),x:fmt(r.x),d:fmt(r.d),p:fmt(r.pace)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const f=t>=999?1:clamp((t%7)/5.5,0,1), x0=90, x1=870, ty=165, nu=q=>q-0.9*Math.sin(6*Math.PI*q)/(6*Math.PI), ox=x0+(x1-x0)*(ex.id==='odo'?nu(f):f);
  c.save();
  // ---- the journey (top); the types-of-motion example shows three kinds of motion instead
  if(ex.id==='motion'){ const a=t>=999?0.6:t;
    c.fillStyle='#8d6e63'; c.fillRect(40,150,250,8); for(let k=0;k<2;k++){ const bx=60+((f*190)+k*46)%200; c.fillStyle=k?'#1e88e5':'#e53935'; rr(c,bx,120,42,28,5); c.fill(); } person(c,90+((f*190)%200),146,0.35,'#ffd54f'); label(c,tx('c.lin'),165,90,THEME.vel,13); label(c,tx('c.rest'),165,186,THEME.muted,11);
    const gx=480, gy=110; c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(gx,gy,55,0,7); c.stroke(); c.beginPath(); c.moveTo(gx-30,gy+110); c.lineTo(gx,gy); c.lineTo(gx+30,gy+110); c.stroke();
    for(let k=0;k<6;k++){ const b=a*0.8+k*Math.PI/3; c.fillStyle=['#ef5350','#ffca28','#66bb6a','#42a5f5','#ab47bc','#ff7043'][k]; c.beginPath(); c.arc(gx+55*Math.cos(b),gy+55*Math.sin(b),9,0,7); c.fill(); } label(c,tx('c.circ'),gx+130,gy-40,THEME.vel,13);
    const sx=760, sy=40, th=0.6*Math.sin(a*2.2); c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(sx-60,sy); c.lineTo(sx+60,sy); c.stroke(); c.lineWidth=2;
    const bx2=sx+110*Math.sin(th), by2=sy+110*Math.cos(th); c.beginPath(); c.moveTo(sx-12,sy); c.lineTo(bx2-12,by2); c.moveTo(sx+12,sy); c.lineTo(bx2+12,by2); c.stroke(); c.fillStyle='#8d6e63'; c.fillRect(bx2-18,by2-4,36,8); label(c,tx('c.per'),sx,186,THEME.vel,13);
  } else {
  if(ex.id==='flight'){ c.fillStyle='rgba(255,255,255,0.5)'; [[200,70],[520,50],[760,95]].forEach(([cx,cy],i)=>{ const dx=((t*12+i*150)%960); c.beginPath(); c.arc((cx+dx)%960,cy,18,0,7); c.arc((cx+dx+20)%960,cy-8,20,0,7); c.arc((cx+dx+42)%960,cy,16,0,7); c.fill(); });
    c.strokeStyle=THEME.path; c.setLineDash([8,8]); c.lineWidth=3; c.beginPath(); c.moveTo(x0,ty+20); c.quadraticCurveTo((x0+x1)/2,ty-70,x1,ty+20); c.stroke(); c.setLineDash([]); }
  else { c.fillStyle=ex.id==='train'?'#6d4c41':ex.id==='run'?'#c0583c':'#546e7a'; c.fillRect(x0-20,ty+18,x1-x0+40,ex.id==='train'?10:16);
    if(ex.id==='train'){ c.fillStyle='#8d6e63'; for(let x=x0-15;x<x1+20;x+=24) c.fillRect(x,ty+28,12,6); }
    if(ex.id==='cycle'){ c.fillStyle='#ffeb3b'; for(let x=x0;x<x1;x+=50) c.fillRect(x,ty+25,24,3); } }
  [[x0,tx('c.start')],[x1,tx('c.end')]].forEach(([x,s])=>{ c.fillStyle=THEME.ink; c.fillRect(x-2,ty-40,4,60); c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(x+2,ty-40); c.lineTo(x+24,ty-32); c.lineTo(x+2,ty-24); c.fill(); label(c,s,x,ty-60,THEME.muted,13); });
  const yy=ex.id==='flight'?ty+20-180*f*(1-f):ty;
  if(ex.id==='train'){ for(let k=0;k<3;k++){ const bx=ox-k*46; c.fillStyle=k?'#1e88e5':'#e53935'; rr(c,bx-42,ty-14,42,30,5); c.fill(); c.fillStyle='#bbdefb'; c.fillRect(bx-36,ty-8,12,10); c.fillRect(bx-20,ty-8,12,10); c.fillStyle='#222'; c.beginPath(); c.arc(bx-32,ty+17,5,0,7); c.arc(bx-10,ty+17,5,0,7); c.fill(); } }
  else if(ex.id==='flight'){ const py=yy-8; c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(ox,py,34,8,0,0,7); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(ox-4,py); c.lineTo(ox-18,py+22); c.lineTo(ox+6,py+2); c.fill(); c.beginPath(); c.moveTo(ox-26,py); c.lineTo(ox-34,py-14); c.lineTo(ox-20,py-2); c.fill(); }
  else if(ex.id==='cycle'){ const a=t*8; [ox-20,ox+20].forEach(wx=>{ c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.arc(wx,ty+4,13,0,7); c.stroke(); c.beginPath(); c.moveTo(wx,ty+4); c.lineTo(wx+13*Math.cos(a),ty+4+13*Math.sin(a)); c.stroke(); });
    c.strokeStyle='#43a047'; c.lineWidth=4; c.beginPath(); c.moveTo(ox-20,ty+4); c.lineTo(ox,ty-12); c.lineTo(ox+20,ty+4); c.stroke(); person(c,ox-2,ty+2,0.55,THEME.vel); }
  else if(ex.id==='odo'){ c.fillStyle='#ef6c00'; rr(c,ox-40,ty-16,80,26,8); c.fill(); c.fillStyle='#ffcc80'; rr(c,ox-24,ty-32,44,18,6); c.fill(); c.fillStyle='#212121'; c.beginPath(); c.arc(ox-22,ty+12,9,0,7); c.arc(ox+22,ty+12,9,0,7); c.fill(); }
  else if(ex.id==='motion'){}
  else { person(c,ox,ty+16,0.75,THEME.vel,Math.floor(t*6)%2?'push':null); }
  label(c,fmt(r.d*(ex.id==='odo'?nu(f):f))+' km',ox,ty-92,THEME.gold,16);
  }
  // ---- distance–time graph (bottom left)
  const gx=110, gy=505, gw=470, gh=230, X=s=>gx+s/p.T*gw, Y=dd=>gy-dd/Math.max(r.d,1e-9)*gh;
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=1;i<=4;i++){ c.beginPath(); c.moveTo(gx,gy-gh*i/4); c.lineTo(gx+gw,gy-gh*i/4); c.stroke(); }
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-15); c.lineTo(gx,gy); c.lineTo(gx+gw+15,gy); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(p.T*f),Y(r.d*f)); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(p.T*f),Y(r.d*f),7,0,7); c.fill();
  c.font='700 14px '+CF; c.fillStyle=THEME.muted; c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(r.d),gx-8,gy-gh); c.fillText('0',gx-8,gy);
  c.textAlign='center'; c.textBaseline='top'; c.fillText(fmt(p.T)+' h',gx+gw,gy+6);
  c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.fillText(tx('c.d')+' (km)',gx+8,gy-gh-24,300);
  c.textAlign='center'; c.fillText(tx('c.t')+' (h)',gx+gw/2,gy+12,300);
  label(c,tx('c.slope',{v:fmt(p.v)}),gx+gw*0.42,gy-gh*0.62,THEME.vel,15,'right');
  if(ex.id==='odo'){ c.strokeStyle=THEME.fric; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); for(let k=0;k<=60;k++){ const q=k/60; k?c.lineTo(X(p.T*q),Y(r.d*nu(q))):c.moveTo(X(p.T*q),Y(r.d*nu(q))); } c.stroke(); c.setLineDash([]);
    label(c,tx('c.nonu'),gx+gw*0.72,gy-gh*0.45,THEME.fric,13,'left');
    const vi=p.v*(1-0.9*Math.cos(6*Math.PI*f)), cx2=700, cy2=470, R=52, ang=Math.PI*(0.8+1.4*clamp(vi/Math.max(2*p.v,1e-9),0,1));
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(cx2,cy2,R+8,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.arc(cx2,cy2,R,Math.PI*0.8,Math.PI*2.2); c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(cx2,cy2); c.lineTo(cx2+(R-8)*Math.cos(ang),cy2+(R-8)*Math.sin(ang)); c.stroke();
    label(c,fmt(vi,0)+' km/h',cx2,cy2+30,THEME.force,13); label(c,tx('c.speedo'),cx2,cy2-74,THEME.ink,12);
    c.fillStyle='#212121'; rr(c,790,440,140,40,6); c.fill(); c.save(); c.font='800 20px monospace'; c.fillStyle='#fff59d'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(Math.floor(12450+r.d*nu(f))).padStart(6,'0'),860,460); c.restore(); label(c,tx('c.odo'),860,420,THEME.ink,12); }
  readout(c,['d = s × t',`d = ${fmt(p.v)} × ${fmt(p.T)} = ${fmt(r.d)} km`,`t = d ÷ s = ${fmt(r.d)} ÷ ${fmt(p.v)} = ${fmt(p.T)} h`,`s = d ÷ t = ${fmt(r.d)} ÷ ${fmt(p.T)} = ${fmt(p.v)} km/h`,`${fmt(p.v)} km/h × 5/18 = ${fmt(r.ms)} m/s`],620,250);
  c.restore();
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{v:fmt(p.v),T:fmt(p.T)}),steps:[`d = s × t = ${fmt(p.v)} × ${fmt(p.T)} = ${fmt(r.d)} km`,`t = ${fmt(p.T)} × 60 = ${fmt(r.min)} ${tx('u.min')}`],ans:`${fmt(r.d)} km`};
  const v2=pick([36,54,72,90,108]), t2=pick([2,3,4,5]), d2=v2*t2;
  const q2={q:tx('q2',{d:d2,t:t2}),steps:[`s = d ÷ t = ${d2} ÷ ${t2} = ${v2} km/h`,`${v2} × 5/18 = ${fmt(v2/3.6)} m/s`],ans:`${v2} km/h = ${fmt(v2/3.6)} m/s`};
  const v3=pick([10,12,15,20]), m3=pick([12,15,18,24,30]), d3=v3*m3/60;
  const q3={q:tx('q3',{d:fmt(d3),v:v3}),steps:[`t = d ÷ s = ${fmt(d3)} ÷ ${v3} = ${fmt(d3/v3,3)} h`,`${fmt(d3/v3,3)} × 60 = ${m3} ${tx('u.min')}`],ans:`${m3} ${tx('u.min')}`};
  const a4=pick([40,50,60]), b4=pick([60,80,100]), t1=pick([1,2,3]), t2b=pick([1,2]), d1=a4*t1, dd2=b4*t2b, av=(d1+dd2)/(t1+t2b);
  const q4={q:tx('q4',{d1,v1:a4,d2:dd2,v2:b4}),steps:[tx('s4a',{d1,v1:a4,t1,d2:dd2,v2:b4,t2:t2b}),tx('s4b',{d:d1+dd2,t:t1+t2b,v:fmt(av)})],ans:`${fmt(av)} km/h`};
  const [a5,u5,b5,f5]=pick([[5,'km','m',1000],[3.5,'kg','g',1000],[2,'L','mL',1000],[250,'cm','m',0.01],[10,'mi','km',1.609]]);
  const q5={q:tx('q5',{a:a5,u:u5,w:b5}),steps:[`1 ${u5} = ${fmt(f5)} ${b5}`,`${a5} × ${fmt(f5)} = ${fmt(a5*f5)}`],ans:`${fmt(a5*f5)} ${b5}`};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  let v=null,d=null,T=null;
  nums.forEach(n=>{ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart();
    if(n.kind==='speed'){ v=n.v*n.f*3.6; n.kind='used'; return; }
    const kw=(K.km||[]).find(w=>aft.startsWith(w)), mw=kw?null:(K.mw||[]).find(w=>aft.startsWith(w))||(n.kind==='length'?'m':null);
    if(kw||mw||n.u==='km'){ const rest=aft.slice((kw||mw||'').length).replace(/^\S*?(?=\s|\/|$)/,kw||mw?'':'$&').trimStart();
      if((K.perh||[]).some(w=>rest.startsWith(w))){ v=n.v*(mw?0.001:1); n.kind='used'; return; } d=n.v*(mw?0.001:1); n.kind='used'; return; }
    if((K.hw||[]).some(w=>aft.startsWith(w))){ T=(T||0)+n.v; n.kind='used'; return; }
    if((K.minw||[]).some(w=>aft.startsWith(w))){ T=(T||0)+n.v/60; n.kind='used'; return; } });
  if(v!=null&&T!=null){ setP('v',v); setP('T',T); }
  else if(d!=null&&T!=null){ setP('v',d/T,tx('und.v',{d:fmt(d),t:fmt(T),v:fmt(d/T)})); setP('T',T); }
  else if(d!=null&&v!=null){ setP('v',v); setP('T',d/v,tx('und.T',{d:fmt(d),v:fmt(v),t:fmt(d/v)})); }
  else { if(v!=null) setP('v',v); if(T!=null) setP('T',T); } },
tests:[
  ["en","a train covers 360 km in 4 hours: find its average speed","train",{"v":90,"T":4}],
  ["en","a car's odometer shows 60 km after 1.5 hours with the speedometer going up and down: average speed?","odo",{"v":40,"T":1.5}],
  ["en","types of motion: a train moving 120 km in 2 hours, a giant wheel and a swing","motion",{"v":60,"T":2}],
  ["es","el odómetro de un coche marca 60 km en 1.5 horas y el velocímetro sube y baja: ¿rapidez media?","odo",{"v":40,"T":1.5}],
  ["es","tipos de movimiento: un tren que recorre 120 km en 2 horas, una noria y un columpio","motion",{"v":60,"T":2}],
  ["hi","कार का ओडोमीटर 1.5 घंटे में 60 km दिखाता है, स्पीडोमीटर ऊपर-नीचे: औसत चाल?","odo",{"v":40,"T":1.5}],
  ["hi","गति के प्रकार: रेलगाड़ी 2 घंटे में 120 km, विशाल चक्र और झूला","motion",{"v":60,"T":2}],
  ["te","కారు ఓడోమీటర్ 1.5 గంటల్లో 60 km చూపిస్తుంది, స్పీడోమీటర్ పైకీ కిందకీ: సగటు వడి?","odo",{"v":40,"T":1.5}],
  ["te","చలన రకాలు: రైలు 2 గంటల్లో 120 km, జెయింట్ వీల్, ఊయల","motion",{"v":60,"T":2}],
  ["ta","காரின் ஓடோமீட்டர் 1.5 மணி நேரத்தில் 60 km காட்டுகிறது, வேகமானி ஏறி இறங்குகிறது: சராசரி வேகம்?","odo",{"v":40,"T":1.5}],
  ["ta","இயக்க வகைகள்: தொடர்வண்டி 2 மணி நேரத்தில் 120 km, ராட்டினம், ஊஞ்சல்","motion",{"v":60,"T":2}],
  ["kn","ಕಾರಿನ ಓಡೋಮೀಟರ್ 1.5 ಗಂಟೆಯಲ್ಲಿ 60 km ತೋರಿಸುತ್ತದೆ, ಸ್ಪೀಡೋಮೀಟರ್ ಏರಿಳಿಯುತ್ತದೆ: ಸರಾಸರಿ ಜವ?","odo",{"v":40,"T":1.5}],
  ["kn","ಚಲನೆಯ ವಿಧಗಳು: ರೈಲು 2 ಗಂಟೆಯಲ್ಲಿ 120 km, ದೈತ್ಯ ಚಕ್ರ ಮತ್ತು ಉಯ್ಯಾಲೆ","motion",{"v":60,"T":2}],
  ["en","I cycle to school, 3 km at 12 km/h: how long does it take?","cycle",{"v":12,"T":0.25}],
  ["en","flight of 1500 km at 750 km/h, how long?","flight",{"v":750,"T":2}],
  ["en","marathon runner at 12 km/h for 3.5 hours: how far?","run",{"v":12,"T":3.5}],
  ["en","cycling to school for 20 minutes at 15 km/h","cycle",{"v":15,"T":0.3333}],
  ["es","un tren recorre 360 km en 4 horas: halla su rapidez media","train",{"v":90,"T":4}],
  ["es","vuelo de 1500 km a 750 km/h, ¿cuánto tarda?","flight",{"v":750,"T":2}],
  ["hi","रेलगाड़ी 4 घंटे में 360 किमी चलती है, औसत चाल ज्ञात करो","train",{"v":90,"T":4}],
  ["hi","मैराथन धावक 12 km/h की चाल से 3.5 घंटे दौड़ता है, कितनी दूरी?","run",{"v":12,"T":3.5}],
  ["te","రైలు 4 గంటల్లో 360 కి.మీ ప్రయాణిస్తుంది, సగటు వేగం ఎంత","train",{"v":90,"T":4}],
  ["te","విమానం 750 km/h వేగంతో 1500 కి.మీ దూరం, ఎంత సమయం?","flight",{"v":750,"T":2}],
  ["ta","சைக்கிளில் பள்ளிக்கு 3 கி.மீ தூரம், 12 km/h வேகம், எவ்வளவு நேரம்?","cycle",{"v":12,"T":0.25}],
  ["ta","மாரத்தான் ஓட்டக்காரர் 12 km/h வேகத்தில் 3.5 மணி நேரம் ஓடுகிறார்","run",{"v":12,"T":3.5}],
  ["kn","ರೈಲು 4 ಗಂಟೆಯಲ್ಲಿ 360 ಕಿ.ಮೀ ಕ್ರಮಿಸುತ್ತದೆ, ಸರಾಸರಿ ವೇಗ ಎಷ್ಟು","train",{"v":90,"T":4}],
  ["kn","ವಿಮಾನ 1500 ಕಿ.ಮೀ ದೂರವನ್ನು 750 km/h ವೇಗದಲ್ಲಿ, ಎಷ್ಟು ಸಮಯ?","flight",{"v":750,"T":2}]
],
i18n:{
 en:{
  "sw.hr1":"{T} hour","sw.hrN":"{T} hours","sw.hr1m":"{T} hour ({min} minutes)","sw.hrNm":"{T} hours ({min} minutes)","sw.train":"A train runs at a steady {v} km/h for {hrs}.","sw.cycle":"You cycle to school at {v} km/h for {hrs}.","sw.flight":"A plane flies at {v} km/h for {hrs}.","sw.run":"A runner keeps up {v} km/h for {hrs}.","sw.odo":"A car trip takes {hrs}. The car speeds up and slows down, but on average it does {v} km/h.","sw.motion":"A train moves in a straight line at {v} km/h for {hrs}.","sw.kmh":"(km/h means kilometres covered in each hour.)","sw.idea":"<b>Speed</b> is how far you go in each hour. So distance = speed × time: every hour adds the same distance again.","sw.dist":"Distance: {v} × {T} {e} <b>{d} km</b>.","sw.odoBack":"Going backwards: average speed = total distance ÷ total time = {d} ÷ {T} = {v} km/h. The speedometer jumps around, but the odometer (trip counter) only cares about the total.","sw.motionRef":"Whether something \"moves\" depends on what you compare it with: a sleeping passenger is still compared to the train, but moving compared to the trees.","sw.pace":"Runners also use <b>pace</b>: minutes for each km = 60 ÷ {v} {ep} {pace} minutes.","sw.ms":"In metres per second: {v} × 1000 ÷ 3600 {em} {ms} m/s (1 km = 1000 m, 1 hour = 3600 s).","sw.turn":"Turn it round: time = distance ÷ speed. At double the speed, the same {d} km takes half the time: {half} h.","sw.tryMotion":"Try it: look at the three scenes: the train moves in a straight line, the big wheel goes round (circular), and the swing repeats (periodic).","sw.tryOdo":"Try it: change the time. The dashed curve (stop-and-go traffic) and the straight blue line always end at the same point: same total, same average.","sw.try":"Try it: move the time slider. The blue line on the graph gets longer, but its slope (steepness = speed) stays the same.",
  "name":"Speed, Distance & Time",
  "ex.odo":"🚗 Speedometer, odometer and average speed","ex.motion":"🎡 Types of motion and the reference point","o1":"The odometer shows {d} km for the trip in {T} h, so the average speed = total distance ÷ total time = {d} ÷ {T} = {v} km/h. The speedometer shows the speed at each moment, which keeps changing.","o2":"Uniform motion: equal distances in equal times (a straight distance–time line). Non-uniform motion: unequal distances in equal times, as in city traffic (the dashed curve). Both end at the same point, so the average speed is the same.","o3":"Convert units with ratios: 1 km/h = 5/18 m/s, so {v} km/h = {ms} m/s; 1 mile ≈ 1.609 km, so {v} km/h ≈ {mph} miles per hour. Also 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL.","o4":"Ask: a bus stops at 8 stops on the way. Can its average speed still be 40 km/h? Can its speedometer ever show 0?","m1":"The train moves in a straight line (linear or rectilinear motion): {d} km in {T} h at {v} km/h.","m2":"Other kinds: circular motion (a giant wheel, a fan blade, a merry-go-round) and periodic motion that repeats in equal times (a swing, a pendulum, a heartbeat). One object can show more than one: a bicycle wheel spins and also moves forward.","m3":"Rest and motion depend on the reference point: a passenger sitting in the train is at rest relative to the train, but moving relative to the platform and the trees.","m4":"Ask: is the school building at rest? (Relative to the ground, yes; relative to the Sun, no: the Earth carries it round.)","q5":"Convert {a} {u} into {w}.","c.lin":"straight line","c.rest":"passenger at rest in the train","c.circ":"circular","c.per":"periodic","c.nonu":"non-uniform (city traffic)","c.speedo":"speedometer","c.odo":"odometer",
  "fsub":"s = speed, d = distance, t = time;  s = d ÷ t,  t = d ÷ s;  average speed = total distance ÷ total time;  1 km/h = 5/18 m/s",
  "idea":"Speed tells how much distance is covered in each unit of time. At a steady speed the distance–time graph is a straight line, and its slope is the speed.",
  "p.v":"speed s","p.T":"time t",
  "ex.train":"🚆 Train between two cities","ex.cycle":"🚲 Cycling to school","ex.flight":"✈️ Flight time","ex.run":"🏃 Marathon runner",
  "v.d":"distance d","u.min":"min",
  "t1":"A speed of {v} km/h means {v} km is covered in every hour.",
  "t2":"Distance = speed × time = {v} × {T} = {d} km.",
  "t3":"{T} h is {m} minutes. Ask: at double the speed, how long would the same trip take? ({h} h)",
  "t4.train":"Real life: a train's average speed counts the stops too: total distance ÷ total time.",
  "t4.cycle":"Ask: to cover the same {d} km in 20 minutes, how fast must you ride? ({x} km/h)",
  "t4.flight":"Ask: what is that in metres per second? Multiply by 5/18: {ms} m/s.",
  "t4.run":"Runners talk in pace: 60 ÷ speed = {p} minutes for every km.",
  "q1":"On the board: speed {v} km/h for {T} h. Find the distance covered, and the time in minutes.",
  "q2":"A train covers {d} km in {t} hours. Find its average speed in km/h and in m/s.",
  "q3":"A student cycles {d} km to school at {v} km/h. How many minutes does the ride take?",
  "q4":"A bus travels {d1} km at {v1} km/h and then {d2} km at {v2} km/h. Find its average speed for the whole trip.",
  "s4a":"Times: {d1} ÷ {v1} = {t1} h and {d2} ÷ {v2} = {t2} h",
  "s4b":"Average speed = total distance ÷ total time = {d} ÷ {t} = {v} km/h (not the average of the two speeds)",
  "und.v":"speed = {d} km ÷ {t} h = {v} km/h","und.T":"time = {d} km ÷ {v} km/h = {t} h",
  "c.start":"start","c.end":"finish","c.d":"distance","c.t":"time","c.slope":"slope = speed = {v} km/h"
 },
 es:{
  "sw.hr1":"{T} hora","sw.hrN":"{T} horas","sw.hr1m":"{T} hora ({min} minutos)","sw.hrNm":"{T} horas ({min} minutos)","sw.train":"Un tren va a {v} km/h constantes durante {hrs}.","sw.cycle":"Vas en bici a la escuela a {v} km/h durante {hrs}.","sw.flight":"Un avión vuela a {v} km/h durante {hrs}.","sw.run":"Una corredora mantiene {v} km/h durante {hrs}.","sw.odo":"Un viaje en coche dura {hrs}. El coche acelera y frena, pero en promedio va a {v} km/h.","sw.motion":"Un tren se mueve en línea recta a {v} km/h durante {hrs}.","sw.kmh":"(km/h significa los kilómetros recorridos en cada hora.)","sw.idea":"La <b>rapidez</b> es cuánto avanzas en cada hora. Así que distancia = rapidez × tiempo: cada hora suma otra vez la misma distancia.","sw.dist":"Distancia: {v} × {T} {e} <b>{d} km</b>.","sw.odoBack":"Al revés: rapidez media = distancia total ÷ tiempo total = {d} ÷ {T} = {v} km/h. El velocímetro sube y baja, pero al odómetro (contador del viaje) solo le importa el total.","sw.motionRef":"Que algo \"se mueva\" depende de con qué lo comparas: un pasajero dormido está quieto respecto al tren, pero se mueve respecto a los árboles.","sw.pace":"Los corredores también usan el <b>ritmo</b>: minutos por cada km = 60 ÷ {v} {ep} {pace} minutos.","sw.ms":"En metros por segundo: {v} × 1000 ÷ 3600 {em} {ms} m/s (1 km = 1000 m, 1 hora = 3600 s).","sw.turn":"Dale la vuelta: tiempo = distancia ÷ rapidez. Al doble de rapidez, los mismos {d} km tardan la mitad: {half} h.","sw.tryMotion":"Pruébalo: mira las tres escenas: el tren se mueve en línea recta, la noria gira (circular) y el columpio se repite (periódico).","sw.tryOdo":"Pruébalo: cambia el tiempo. La curva discontinua (tráfico con paradas) y la línea azul recta siempre terminan en el mismo punto: mismo total, misma media.","sw.try":"Pruébalo: mueve el control del tiempo. La línea azul de la gráfica se alarga, pero su pendiente (inclinación = rapidez) no cambia.",
  "name":"Velocidad, distancia y tiempo",
  "ex.odo":"🚗 Velocímetro, odómetro y rapidez media","ex.motion":"🎡 Tipos de movimiento y punto de referencia","o1":"El odómetro marca {d} km en un viaje de {T} h, así que la rapidez media = distancia total ÷ tiempo total = {d} ÷ {T} = {v} km/h. El velocímetro muestra la rapidez de cada momento, que va cambiando.","o2":"Movimiento uniforme: distancias iguales en tiempos iguales (una recta en la gráfica distancia–tiempo). Movimiento no uniforme: distancias distintas en tiempos iguales, como en el tráfico de la ciudad (la curva a trazos). Los dos terminan en el mismo punto, así que la rapidez media es la misma.","o3":"Convierte unidades con razones: 1 km/h = 5/18 m/s, así que {v} km/h = {ms} m/s; 1 milla ≈ 1,609 km, así que {v} km/h ≈ {mph} millas por hora. También 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL.","o4":"Pregunta: un autobús para en 8 paradas en el camino. ¿Puede su rapidez media ser 40 km/h? ¿Puede su velocímetro marcar 0 alguna vez?","m1":"El tren se mueve en línea recta (movimiento rectilíneo): {d} km en {T} h a {v} km/h.","m2":"Otros tipos: movimiento circular (una noria, una aspa de ventilador, un tiovivo) y movimiento periódico, que se repite en tiempos iguales (un columpio, un péndulo, el latido del corazón). Un objeto puede tener varios: la rueda de una bici gira y también avanza.","m3":"El reposo y el movimiento dependen del punto de referencia: un pasajero sentado en el tren está en reposo respecto al tren, pero se mueve respecto al andén y a los árboles.","m4":"Pregunta: ¿está en reposo el edificio de la escuela? (Respecto al suelo, sí; respecto al Sol, no: la Tierra lo lleva girando.)","q5":"Convierte {a} {u} a {w}.","c.lin":"línea recta","c.rest":"pasajero en reposo en el tren","c.circ":"circular","c.per":"periódico","c.nonu":"no uniforme (tráfico)","c.speedo":"velocímetro","c.odo":"odómetro",
  "fsub":"s = rapidez, d = distancia, t = tiempo;  s = d ÷ t,  t = d ÷ s;  rapidez media = distancia total ÷ tiempo total;  1 km/h = 5/18 m/s",
  "idea":"La rapidez dice cuánta distancia se recorre en cada unidad de tiempo. Con rapidez constante, la gráfica distancia–tiempo es una recta y su pendiente es la rapidez.",
  "p.v":"rapidez s","p.T":"tiempo t",
  "ex.train":"🚆 Tren entre dos ciudades","ex.cycle":"🚲 En bici a la escuela","ex.flight":"✈️ Duración de un vuelo","ex.run":"🏃 Corredor de maratón",
  "v.d":"distancia d","u.min":"minutos",
  "t1":"Una rapidez de {v} km/h significa que se recorren {v} km en cada hora.",
  "t2":"Distancia = rapidez × tiempo = {v} × {T} = {d} km.",
  "t3":"{T} h son {m} minutos. Pregunta: con el doble de rapidez, ¿cuánto tardaría el mismo viaje? ({h} h)",
  "t4.train":"En la vida real: la rapidez media de un tren cuenta también las paradas: distancia total ÷ tiempo total.",
  "t4.cycle":"Pregunta: para recorrer los mismos {d} km en 20 minutos, ¿a qué rapidez hay que ir? ({x} km/h)",
  "t4.flight":"Pregunta: ¿cuánto es en metros por segundo? Multiplica por 5/18: {ms} m/s.",
  "t4.run":"Los corredores hablan de ritmo: 60 ÷ rapidez = {p} minutos por cada km.",
  "q1":"En la pizarra: rapidez {v} km/h durante {T} h. Halla la distancia recorrida y el tiempo en minutos.",
  "q2":"Un tren recorre {d} km en {t} horas. Halla su rapidez media en km/h y en m/s.",
  "q3":"Una estudiante va en bici {d} km hasta la escuela a {v} km/h. ¿Cuántos minutos tarda?",
  "q4":"Un autobús recorre {d1} km a {v1} km/h y luego {d2} km a {v2} km/h. Halla su rapidez media en todo el viaje.",
  "s4a":"Tiempos: {d1} ÷ {v1} = {t1} h y {d2} ÷ {v2} = {t2} h",
  "s4b":"Rapidez media = distancia total ÷ tiempo total = {d} ÷ {t} = {v} km/h (no es el promedio de las dos rapideces)",
  "und.v":"rapidez = {d} km ÷ {t} h = {v} km/h","und.T":"tiempo = {d} km ÷ {v} km/h = {t} h",
  "c.start":"salida","c.end":"llegada","c.d":"distancia","c.t":"tiempo","c.slope":"pendiente = rapidez = {v} km/h"
 },
 hi:{
  "sw.hr1":"{T} घंटा","sw.hrN":"{T} घंटे","sw.hr1m":"{T} घंटा ({min} मिनट)","sw.hrNm":"{T} घंटे ({min} मिनट)","sw.train":"एक रेलगाड़ी {hrs} तक {v} km/h की एकसमान चाल से चलती है।","sw.cycle":"आप {hrs} तक {v} km/h की चाल से साइकिल चलाकर स्कूल जाते हैं।","sw.flight":"एक विमान {hrs} तक {v} km/h की चाल से उड़ता है।","sw.run":"एक धाविका {hrs} तक {v} km/h की चाल बनाए रखती है।","sw.odo":"एक कार यात्रा में {hrs} लगते हैं। कार तेज़ और धीमी होती रहती है, पर औसतन उसकी चाल {v} km/h है।","sw.motion":"एक रेलगाड़ी {hrs} तक {v} km/h की चाल से सीधी रेखा में चलती है।","sw.kmh":"(km/h का मतलब है हर घंटे में तय किए गए किलोमीटर।)","sw.idea":"<b>चाल</b> बताती है कि आप हर घंटे में कितनी दूर जाते हैं। इसलिए दूरी = चाल × समय: हर घंटा फिर से उतनी ही दूरी जोड़ता है।","sw.dist":"दूरी: {v} × {T} {e} <b>{d} km</b>।","sw.odoBack":"उलटा चलिए: औसत चाल = कुल दूरी ÷ कुल समय = {d} ÷ {T} = {v} km/h। स्पीडोमीटर ऊपर-नीचे होता रहता है, पर ओडोमीटर (यात्रा गिनने वाला मीटर) केवल कुल दूरी देखता है।","sw.motionRef":"कोई चीज़ \"चल\" रही है या नहीं, यह इस पर निर्भर है कि आप उसकी तुलना किससे करते हैं: सोता हुआ यात्री रेलगाड़ी की तुलना में स्थिर है, पर पेड़ों की तुलना में चल रहा है।","sw.pace":"धावक <b>गति-दर (पेस)</b> भी इस्तेमाल करते हैं: हर km के मिनट = 60 ÷ {v} {ep} {pace} मिनट।","sw.ms":"मीटर प्रति सेकंड में: {v} × 1000 ÷ 3600 {em} {ms} m/s (1 km = 1000 m, 1 घंटा = 3600 s)।","sw.turn":"उलटकर देखिए: समय = दूरी ÷ चाल। दुगुनी चाल पर वही {d} km आधे समय में तय होते हैं: {half} h।","sw.tryMotion":"करके देखिए: तीनों दृश्य देखिए: रेलगाड़ी सीधी रेखा में चलती है, बड़ा झूला गोल घूमता है (वृत्तीय), और झूला बार-बार आता-जाता है (आवर्ती)।","sw.tryOdo":"करके देखिए: समय बदलिए। टूटी-टूटी वक्र रेखा (रुक-रुककर चलता ट्रैफ़िक) और सीधी नीली रेखा हमेशा एक ही बिंदु पर खत्म होती हैं: वही कुल दूरी, वही औसत।","sw.try":"करके देखिए: समय का स्लाइडर खिसकाइए। ग्राफ़ की नीली रेखा लंबी होती है, पर उसकी ढाल (खड़ापन = चाल) वही रहती है।",
  "name":"चाल, दूरी और समय",
  "ex.odo":"🚗 स्पीडोमीटर, ओडोमीटर और औसत चाल","ex.motion":"🎡 गति के प्रकार और संदर्भ बिंदु","o1":"यात्रा में {T} h के बाद ओडोमीटर {d} km दिखाता है, इसलिए औसत चाल = कुल दूरी ÷ कुल समय = {d} ÷ {T} = {v} km/h। स्पीडोमीटर हर पल की चाल दिखाता है, जो बदलती रहती है।","o2":"एकसमान गति: बराबर समय में बराबर दूरी (दूरी–समय ग्राफ में सीधी रेखा)। असमान गति: बराबर समय में अलग-अलग दूरी, जैसे शहर के ट्रैफ़िक में (बिंदुदार वक्र)। दोनों एक ही बिंदु पर पहुँचते हैं, इसलिए औसत चाल बराबर है।","o3":"अनुपात से मात्रक बदलिए: 1 km/h = 5/18 m/s, इसलिए {v} km/h = {ms} m/s; 1 मील ≈ 1.609 km, इसलिए {v} km/h ≈ {mph} मील प्रति घंटा। और 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL।","o4":"पूछिए: एक बस रास्ते में 8 स्टॉप पर रुकती है। क्या उसकी औसत चाल फिर भी 40 km/h हो सकती है? क्या उसका स्पीडोमीटर कभी 0 दिखाएगा?","m1":"रेलगाड़ी सीधी रेखा में चलती है (सरल रेखीय गति): {T} h में {d} km, {v} km/h से।","m2":"अन्य प्रकार: वृत्तीय गति (विशाल चक्र, पंखे की पंखुड़ी, चक्री झूला) और आवर्ती गति जो बराबर समय में दोहराती है (झूला, लोलक, दिल की धड़कन)। एक वस्तु में कई गतियाँ हो सकती हैं: साइकिल का पहिया घूमता भी है और आगे भी बढ़ता है।","m3":"विराम और गति संदर्भ बिंदु पर निर्भर हैं: रेलगाड़ी में बैठा यात्री रेलगाड़ी के सापेक्ष विराम में है, पर प्लेटफ़ॉर्म और पेड़ों के सापेक्ष गति में है।","m4":"पूछिए: क्या स्कूल की इमारत विराम में है? (ज़मीन के सापेक्ष हाँ; सूर्य के सापेक्ष नहीं: पृथ्वी उसे घुमाती है।)","q5":"{a} {u} को {w} में बदलिए।","c.lin":"सीधी रेखा","c.rest":"यात्री रेलगाड़ी में विराम में","c.circ":"वृत्तीय","c.per":"आवर्ती","c.nonu":"असमान (ट्रैफ़िक)","c.speedo":"स्पीडोमीटर","c.odo":"ओडोमीटर",
  "fsub":"s = चाल, d = दूरी, t = समय;  s = d ÷ t,  t = d ÷ s;  औसत चाल = कुल दूरी ÷ कुल समय;  1 km/h = 5/18 m/s",
  "idea":"चाल बताती है कि समय की हर इकाई में कितनी दूरी तय होती है। एकसमान चाल पर दूरी–समय ग्राफ़ एक सीधी रेखा होता है और उसकी ढाल ही चाल है।",
  "p.v":"चाल s","p.T":"समय t",
  "ex.train":"🚆 दो शहरों के बीच रेलगाड़ी","ex.cycle":"🚲 साइकिल से स्कूल","ex.flight":"✈️ हवाई यात्रा का समय","ex.run":"🏃 मैराथन धावक",
  "v.d":"दूरी d","u.min":"मिनट",
  "t1":"{v} km/h चाल का अर्थ है हर घंटे में {v} किमी दूरी तय होती है।",
  "t2":"दूरी = चाल × समय = {v} × {T} = {d} km।",
  "t3":"{T} घंटे = {m} मिनट। पूछिए: दोगुनी चाल से वही यात्रा कितने समय में होगी? ({h} घंटे)",
  "t4.train":"वास्तविक जीवन: रेलगाड़ी की औसत चाल में रुकने का समय भी गिना जाता है: कुल दूरी ÷ कुल समय।",
  "t4.cycle":"पूछिए: वही {d} किमी 20 मिनट में तय करने के लिए कितनी चाल चाहिए? ({x} km/h)",
  "t4.flight":"पूछिए: मीटर प्रति सेकंड में यह कितना है? 5/18 से गुणा करें: {ms} m/s।",
  "t4.run":"धावक गति को ऐसे बताते हैं: 60 ÷ चाल = हर किमी के लिए {p} मिनट।",
  "q1":"बोर्ड पर: चाल {v} km/h, समय {T} घंटे। तय की गई दूरी और मिनटों में समय ज्ञात कीजिए।",
  "q2":"एक रेलगाड़ी {t} घंटे में {d} किमी चलती है। उसकी औसत चाल km/h और m/s में ज्ञात कीजिए।",
  "q3":"एक छात्रा {v} km/h की चाल से {d} किमी साइकिल चलाकर स्कूल जाती है। कितने मिनट लगते हैं?",
  "q4":"एक बस {d1} किमी {v1} km/h से और फिर {d2} किमी {v2} km/h से चलती है। पूरी यात्रा की औसत चाल ज्ञात कीजिए।",
  "s4a":"समय: {d1} ÷ {v1} = {t1} घंटे और {d2} ÷ {v2} = {t2} घंटे",
  "s4b":"औसत चाल = कुल दूरी ÷ कुल समय = {d} ÷ {t} = {v} km/h (दोनों चालों का औसत नहीं)",
  "und.v":"चाल = {d} किमी ÷ {t} घंटे = {v} km/h","und.T":"समय = {d} किमी ÷ {v} km/h = {t} घंटे",
  "c.start":"आरंभ","c.end":"अंत","c.d":"दूरी","c.t":"समय","c.slope":"ढाल = चाल = {v} km/h"
 },
 te:{
  "sw.hr1":"{T} గంట","sw.hrN":"{T} గంటలు","sw.hr1m":"{T} గంట ({min} నిమిషాలు)","sw.hrNm":"{T} గంటలు ({min} నిమిషాలు)","sw.train":"ఒక రైలు {v} km/h స్థిర వేగంతో నడుస్తుంది. ప్రయాణ కాలం: {hrs}.","sw.cycle":"మీరు {v} km/h వేగంతో సైకిల్‌పై బడికి వెళ్తారు. ప్రయాణ కాలం: {hrs}.","sw.flight":"ఒక విమానం {v} km/h వేగంతో ఎగురుతుంది. ప్రయాణ కాలం: {hrs}.","sw.run":"ఒక పరుగు వీరురాలు {v} km/h వేగాన్ని కొనసాగిస్తుంది. పరుగు కాలం: {hrs}.","sw.odo":"ఒక కారు ప్రయాణ కాలం: {hrs}. కారు వేగం పెరుగుతూ తగ్గుతూ ఉంటుంది, కానీ సగటున అది {v} km/h.","sw.motion":"ఒక రైలు {v} km/h వేగంతో సరళ రేఖలో కదులుతుంది. ప్రయాణ కాలం: {hrs}.","sw.kmh":"(km/h అంటే ప్రతి గంటలో ప్రయాణించిన కిలోమీటర్లు.)","sw.idea":"<b>వేగం</b> అంటే ప్రతి గంటలో మీరు ఎంత దూరం వెళ్తారో. కాబట్టి దూరం = వేగం × కాలం: ప్రతి గంటా అదే దూరాన్ని మళ్లీ కలుపుతుంది.","sw.dist":"దూరం: {v} × {T} {e} <b>{d} km</b>.","sw.odoBack":"వెనక్కి లెక్కిస్తే: సగటు వేగం = మొత్తం దూరం ÷ మొత్తం కాలం = {d} ÷ {T} = {v} km/h. స్పీడోమీటర్ ముల్లు ఎగిరెగిరి పడుతుంది, కానీ ఓడోమీటర్ (ప్రయాణ దూరం లెక్కించే మీటర్) మొత్తం దూరాన్నే చూస్తుంది.","sw.motionRef":"ఏదైనా \"కదులుతోందా\" అనేది దాన్ని దేనితో పోలుస్తున్నామో దానిపై ఆధారపడుతుంది: నిద్రపోతున్న ప్రయాణికుడు రైలుతో పోలిస్తే నిశ్చలం, కానీ చెట్లతో పోలిస్తే కదులుతున్నాడు.","sw.pace":"పరుగు వీరులు <b>పేస్</b> (ప్రతి km కి పట్టే నిమిషాలు) కూడా వాడతారు: 60 ÷ {v} {ep} {pace} నిమిషాలు.","sw.ms":"సెకనుకు మీటర్లలో: {v} × 1000 ÷ 3600 {em} {ms} m/s (1 km = 1000 m, 1 గంట = 3600 s).","sw.turn":"తిప్పి చూడండి: కాలం = దూరం ÷ వేగం. రెట్టింపు వేగంతో అదే దూరం ({d} km) సగం కాలంలో పూర్తవుతుంది: {half} h.","sw.tryMotion":"ప్రయత్నించండి: మూడు దృశ్యాలు చూడండి: రైలు సరళ రేఖలో కదులుతుంది, జెయింట్ వీల్ గుండ్రంగా తిరుగుతుంది (వృత్తాకార చలనం), ఉయ్యాల మళ్లీ మళ్లీ ఊగుతుంది (ఆవర్తన చలనం).","sw.tryOdo":"ప్రయత్నించండి: కాలాన్ని మార్చండి. చుక్కల వక్రం (ఆగుతూ సాగే ట్రాఫిక్), నీలి సరళ రేఖ ఎప్పుడూ ఒకే బిందువు వద్ద ముగుస్తాయి: అదే మొత్తం దూరం, అదే సగటు.","sw.try":"ప్రయత్నించండి: కాలం స్లైడర్‌ను జరపండి. గ్రాఫ్‌పై నీలి రేఖ పొడవవుతుంది, కానీ దాని వాలు (ఏటవాలు = వేగం) మారదు.",
  "name":"వేగం, దూరం, కాలం",
  "ex.odo":"🚗 స్పీడోమీటర్, ఓడోమీటర్, సగటు వడి","ex.motion":"🎡 చలన రకాలు, నిర్దేశ బిందువు","o1":"ప్రయాణంలో {T} h తర్వాత ఓడోమీటర్ {d} km చూపిస్తుంది, కాబట్టి సగటు వడి = మొత్తం దూరం ÷ మొత్తం కాలం = {d} ÷ {T} = {v} km/h. స్పీడోమీటర్ ప్రతి క్షణం వడిని చూపిస్తుంది, అది మారుతూ ఉంటుంది.","o2":"సమ చలనం: సమాన కాలాల్లో సమాన దూరాలు (దూరం–కాలం గ్రాఫ్‌లో సరళ రేఖ). అసమ చలనం: సమాన కాలాల్లో వేర్వేరు దూరాలు, నగర ట్రాఫిక్‌లో లాగా (చుక్కల వక్రం). రెండూ ఒకే బిందువు చేరతాయి, కాబట్టి సగటు వడి ఒకటే.","o3":"నిష్పత్తులతో ప్రమాణాలు మార్చండి: 1 km/h = 5/18 m/s, కాబట్టి {v} km/h = {ms} m/s; 1 మైలు ≈ 1.609 km, కాబట్టి {v} km/h ≈ {mph} మైళ్ళు గంటకు. అలాగే 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL.","o4":"అడగండి: ఒక బస్సు దారిలో 8 స్టాపుల్లో ఆగుతుంది. అయినా దాని సగటు వడి 40 km/h కావచ్చా? దాని స్పీడోమీటర్ ఎప్పుడైనా 0 చూపిస్తుందా?","m1":"రైలు సరళ రేఖలో కదులుతుంది (సరళ రేఖీయ చలనం): {T} h లో {d} km, {v} km/h వడితో.","m2":"ఇతర రకాలు: వృత్తాకార చలనం (జెయింట్ వీల్, ఫ్యాను రెక్క, రంగులరాట్నం), సమాన కాలాల్లో పునరావృతమయ్యే ఆవర్తన చలనం (ఊయల, లోలకం, గుండె చప్పుడు). ఒక వస్తువుకు ఒకటి కంటే ఎక్కువ చలనాలు ఉండవచ్చు: సైకిల్ చక్రం తిరుగుతూ ముందుకు కూడా కదులుతుంది.","m3":"నిశ్చలత, చలనం నిర్దేశ బిందువుపై ఆధారపడతాయి: రైలులో కూర్చున్న ప్రయాణికుడు రైలుతో పోలిస్తే నిశ్చలం, కానీ ప్లాట్‌ఫారం, చెట్లతో పోలిస్తే కదులుతున్నాడు.","m4":"అడగండి: బడి భవనం నిశ్చలంగా ఉందా? (నేలతో పోలిస్తే అవును; సూర్యునితో పోలిస్తే కాదు: భూమి దాన్ని తిప్పుతుంది.)","q5":"{a} {u} ను {w} లోకి మార్చండి.","c.lin":"సరళ రేఖ","c.rest":"రైలులో ప్రయాణికుడు నిశ్చలం","c.circ":"వృత్తాకార","c.per":"ఆవర్తన","c.nonu":"అసమ (ట్రాఫిక్)","c.speedo":"స్పీడోమీటర్","c.odo":"ఓడోమీటర్",
  "fsub":"s = వేగం, d = దూరం, t = కాలం;  s = d ÷ t,  t = d ÷ s;  సగటు వేగం = మొత్తం దూరం ÷ మొత్తం కాలం;  1 km/h = 5/18 m/s",
  "idea":"ఒక్కో కాల ప్రమాణంలో ఎంత దూరం ప్రయాణిస్తామో వేగం చెబుతుంది. స్థిర వేగంలో దూర–కాల గ్రాఫ్ సరళరేఖ, దాని వాలే వేగం.",
  "p.v":"వేగం s","p.T":"కాలం t",
  "ex.train":"🚆 రెండు నగరాల మధ్య రైలు","ex.cycle":"🚲 సైకిల్‌పై బడికి","ex.flight":"✈️ విమాన ప్రయాణ సమయం","ex.run":"🏃 మారథాన్ పరుగు",
  "v.d":"దూరం d","u.min":"నిమిషాలు",
  "t1":"{v} km/h వేగం అంటే ప్రతి గంటకు {v} కి.మీ ప్రయాణం.",
  "t2":"దూరం = వేగం × కాలం = {v} × {T} = {d} km.",
  "t3":"{T} గంటలు = {m} నిమిషాలు. అడగండి: రెట్టింపు వేగంతో అదే ప్రయాణానికి ఎంత సమయం? ({h} గంటలు)",
  "t4.train":"నిజ జీవితంలో: రైలు సగటు వేగంలో ఆగిన సమయమూ లెక్కే: మొత్తం దూరం ÷ మొత్తం కాలం.",
  "t4.cycle":"అడగండి: అదే {d} కి.మీ 20 నిమిషాల్లో వెళ్లాలంటే ఎంత వేగం కావాలి? ({x} km/h)",
  "t4.flight":"అడగండి: సెకనుకు మీటర్లలో ఇది ఎంత? 5/18తో గుణించండి: {ms} m/s.",
  "t4.run":"పరుగెత్తేవారు వేగాన్ని ఇలా చెబుతారు: 60 ÷ వేగం = ప్రతి కి.మీకి {p} నిమిషాలు.",
  "q1":"బోర్డుపై: వేగం {v} km/h, కాలం {T} గంటలు. ప్రయాణించిన దూరం, నిమిషాల్లో కాలం కనుగొనండి.",
  "q2":"ఒక రైలు {t} గంటల్లో {d} కి.మీ ప్రయాణిస్తుంది. దాని సగటు వేగాన్ని km/h లోనూ m/s లోనూ కనుగొనండి.",
  "q3":"ఒక విద్యార్థిని {v} km/h వేగంతో {d} కి.మీ సైకిల్‌పై బడికి వెళ్తుంది. ఎన్ని నిమిషాలు పడుతుంది?",
  "q4":"ఒక బస్సు {d1} కి.మీ {v1} km/h వేగంతో, తర్వాత {d2} కి.మీ {v2} km/h వేగంతో వెళ్తుంది. మొత్తం ప్రయాణ సగటు వేగం కనుగొనండి.",
  "s4a":"కాలాలు: {d1} ÷ {v1} = {t1} గంటలు, {d2} ÷ {v2} = {t2} గంటలు",
  "s4b":"సగటు వేగం = మొత్తం దూరం ÷ మొత్తం కాలం = {d} ÷ {t} = {v} km/h (రెండు వేగాల సగటు కాదు)",
  "und.v":"వేగం = {d} కి.మీ ÷ {t} గంటలు = {v} km/h","und.T":"కాలం = {d} కి.మీ ÷ {v} km/h = {t} గంటలు",
  "c.start":"ప్రారంభం","c.end":"ముగింపు","c.d":"దూరం","c.t":"కాలం","c.slope":"వాలు = వేగం = {v} km/h"
 },
 ta:{
  "sw.hr1":"{T} மணி நேரம்","sw.hrN":"{T} மணி நேரம்","sw.hr1m":"{T} மணி நேரம் ({min} நிமிடங்கள்)","sw.hrNm":"{T} மணி நேரம் ({min} நிமிடங்கள்)","sw.train":"ஒரு தொடர்வண்டி {v} km/h சீரான வேகத்தில் ஓடுகிறது. பயண நேரம்: {hrs}.","sw.cycle":"நீங்கள் {v} km/h வேகத்தில் மிதிவண்டியில் பள்ளிக்குச் செல்கிறீர்கள். பயண நேரம்: {hrs}.","sw.flight":"ஒரு விமானம் {v} km/h வேகத்தில் பறக்கிறது. பயண நேரம்: {hrs}.","sw.run":"ஓர் ஓட்ட வீராங்கனை {v} km/h வேகத்தைத் தொடர்ந்து வைத்திருக்கிறார். ஓட்ட நேரம்: {hrs}.","sw.odo":"ஒரு கார் பயண நேரம்: {hrs}. கார் வேகம் கூடியும் குறைந்தும் செல்கிறது, ஆனால் சராசரியாக {v} km/h.","sw.motion":"ஒரு தொடர்வண்டி {v} km/h வேகத்தில் நேர்கோட்டில் நகர்கிறது. பயண நேரம்: {hrs}.","sw.kmh":"(km/h என்றால் ஒவ்வொரு மணி நேரத்திலும் கடக்கும் கிலோமீட்டர்கள்.)","sw.idea":"<b>வேகம்</b> என்பது ஒவ்வொரு மணி நேரத்திலும் நீங்கள் எவ்வளவு தூரம் செல்கிறீர்கள் என்பது. எனவே தூரம் = வேகம் × நேரம்: ஒவ்வொரு மணி நேரமும் அதே தூரத்தை மீண்டும் சேர்க்கிறது.","sw.dist":"தூரம்: {v} × {T} {e} <b>{d} km</b>.","sw.odoBack":"பின்னோக்கிக் கணக்கிட்டால்: சராசரி வேகம் = மொத்தத் தூரம் ÷ மொத்த நேரம் = {d} ÷ {T} = {v} km/h. வேகமானியின் முள் ஏறி இறங்கும், ஆனால் ஓடோமீட்டர் (பயணத் தூரத்தை எண்ணும் கருவி) மொத்தத்தை மட்டுமே பார்க்கிறது.","sw.motionRef":"ஒன்று \"நகர்கிறதா\" என்பது அதை எதனுடன் ஒப்பிடுகிறோம் என்பதைப் பொறுத்தது: தூங்கும் பயணி தொடர்வண்டியுடன் ஒப்பிட்டால் அசையாமல் இருக்கிறார், ஆனால் மரங்களுடன் ஒப்பிட்டால் நகர்கிறார்.","sw.pace":"ஓட்ட வீரர்கள் <b>வேகவீதம் (பேஸ்)</b> என்பதையும் பயன்படுத்துவார்கள்: ஒவ்வொரு km க்கும் ஆகும் நிமிடங்கள் = 60 ÷ {v} {ep} {pace} நிமிடங்கள்.","sw.ms":"விநாடிக்கு மீட்டரில்: {v} × 1000 ÷ 3600 {em} {ms} m/s (1 km = 1000 m, 1 மணி நேரம் = 3600 s).","sw.turn":"திருப்பிப் பாருங்கள்: நேரம் = தூரம் ÷ வேகம். இருமடங்கு வேகத்தில் அதே தூரம் ({d} km) பாதி நேரத்தில் முடியும்: {half} h.","sw.tryMotion":"முயன்று பாருங்கள்: மூன்று காட்சிகளையும் பாருங்கள்: தொடர்வண்டி நேர்கோட்டில் நகர்கிறது, ராட்டினம் வட்டமாகச் சுற்றுகிறது (வட்ட இயக்கம்), ஊஞ்சல் மீண்டும் மீண்டும் ஆடுகிறது (அலைவு இயக்கம்).","sw.tryOdo":"முயன்று பாருங்கள்: நேரத்தை மாற்றுங்கள். புள்ளிக்கோட்டு வளைவும் (நின்று நின்று செல்லும் போக்குவரத்து) நீல நேர்கோடும் எப்போதும் ஒரே புள்ளியில் முடிகின்றன: அதே மொத்தம், அதே சராசரி.","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை நகர்த்துங்கள். வரைபடத்தின் நீலக் கோடு நீளும், ஆனால் அதன் சாய்வு (செங்குத்து = வேகம்) மாறாது.",
  "name":"வேகம், தூரம், நேரம்",
  "ex.odo":"🚗 வேகமானி, ஓடோமீட்டர், சராசரி வேகம்","ex.motion":"🎡 இயக்க வகைகளும் குறிப்புப் புள்ளியும்","o1":"பயணத்தில் {T} h க்குப் பிறகு ஓடோமீட்டர் {d} km காட்டுகிறது, எனவே சராசரி வேகம் = மொத்தத் தொலைவு ÷ மொத்த நேரம் = {d} ÷ {T} = {v} km/h. வேகமானி ஒவ்வொரு கணத்தின் வேகத்தையும் காட்டுகிறது, அது மாறிக்கொண்டே இருக்கும்.","o2":"சீரான இயக்கம்: சம நேரங்களில் சம தொலைவுகள் (தொலைவு–நேர வரைபடத்தில் நேர்க்கோடு). சீரற்ற இயக்கம்: சம நேரங்களில் வெவ்வேறு தொலைவுகள், நகரப் போக்குவரத்தில் போல (புள்ளிக் கோட்டு வளைவு). இரண்டும் ஒரே புள்ளியை அடைவதால் சராசரி வேகம் ஒன்றே.","o3":"விகிதங்களால் அலகுகளை மாற்றுங்கள்: 1 km/h = 5/18 m/s, எனவே {v} km/h = {ms} m/s; 1 மைல் ≈ 1.609 km, எனவே {v} km/h ≈ மணிக்கு {mph} மைல். மேலும் 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL.","o4":"கேளுங்கள்: ஒரு பேருந்து வழியில் 8 நிறுத்தங்களில் நிற்கிறது. அதன் சராசரி வேகம் இன்னும் 40 km/h ஆக இருக்க முடியுமா? அதன் வேகமானி எப்போதாவது 0 காட்டுமா?","m1":"தொடர்வண்டி நேர்க்கோட்டில் செல்கிறது (நேர்க்கோட்டு இயக்கம்): {T} h இல் {d} km, {v} km/h வேகத்தில்.","m2":"மற்ற வகைகள்: வட்ட இயக்கம் (ராட்டினம், மின்விசிறி இறகு, குதிரை ராட்டினம்) மற்றும் சம நேரங்களில் மீண்டும் நிகழும் கால ஒழுங்கு இயக்கம் (ஊஞ்சல், ஊசல், இதயத் துடிப்பு). ஒரு பொருளுக்குப் பல இயக்கங்கள் இருக்கலாம்: மிதிவண்டிச் சக்கரம் சுழன்றுகொண்டே முன்னேறுகிறது.","m3":"ஓய்வும் இயக்கமும் குறிப்புப் புள்ளியைப் பொறுத்தவை: தொடர்வண்டியில் அமர்ந்த பயணி வண்டியைப் பொறுத்து ஓய்வில் உள்ளார், ஆனால் நடைமேடை, மரங்களைப் பொறுத்து இயங்குகிறார்.","m4":"கேளுங்கள்: பள்ளிக் கட்டடம் ஓய்வில் உள்ளதா? (நிலத்தைப் பொறுத்து ஆம்; சூரியனைப் பொறுத்து இல்லை: புவி அதைச் சுமந்து சுற்றுகிறது.)","q5":"{a} {u} ஐ {w} ஆக மாற்றவும்.","c.lin":"நேர்க்கோடு","c.rest":"வண்டியில் பயணி ஓய்வில்","c.circ":"வட்ட இயக்கம்","c.per":"கால ஒழுங்கு","c.nonu":"சீரற்றது (போக்குவரத்து)","c.speedo":"வேகமானி","c.odo":"ஓடோமீட்டர்",
  "fsub":"s = வேகம், d = தூரம், t = நேரம்;  s = d ÷ t,  t = d ÷ s;  சராசரி வேகம் = மொத்தத் தூரம் ÷ மொத்த நேரம்;  1 km/h = 5/18 m/s",
  "idea":"ஒவ்வொரு கால அலகிலும் எவ்வளவு தூரம் கடக்கப்படுகிறது என்பதை வேகம் சொல்கிறது. சீரான வேகத்தில் தூரம்–நேர வரைபடம் ஒரு நேர்கோடு; அதன் சாய்வே வேகம்.",
  "p.v":"வேகம் s","p.T":"நேரம் t",
  "ex.train":"🚆 இரு நகரங்களுக்கு இடையே தொடர்வண்டி","ex.cycle":"🚲 மிதிவண்டியில் பள்ளிக்கு","ex.flight":"✈️ விமானப் பயண நேரம்","ex.run":"🏃 மாரத்தான் ஓட்டம்",
  "v.d":"தூரம் d","u.min":"நிமிடம்",
  "t1":"{v} km/h வேகம் என்றால் ஒவ்வொரு மணி நேரத்திலும் {v} கி.மீ கடக்கப்படுகிறது.",
  "t2":"தூரம் = வேகம் × நேரம் = {v} × {T} = {d} km.",
  "t3":"{T} மணி = {m} நிமிடங்கள். கேளுங்கள்: இரு மடங்கு வேகத்தில் அதே பயணத்துக்கு எவ்வளவு நேரம்? ({h} மணி)",
  "t4.train":"நிஜ வாழ்வில்: தொடர்வண்டியின் சராசரி வேகத்தில் நிறுத்த நேரமும் சேரும்: மொத்தத் தூரம் ÷ மொத்த நேரம்.",
  "t4.cycle":"கேளுங்கள்: அதே {d} கி.மீ-ஐ 20 நிமிடத்தில் கடக்க எவ்வளவு வேகம் தேவை? ({x} km/h)",
  "t4.flight":"கேளுங்கள்: வினாடிக்கு மீட்டரில் இது எவ்வளவு? 5/18 ஆல் பெருக்குங்கள்: {ms} m/s.",
  "t4.run":"ஓட்டக்காரர்கள் வேகத்தை இப்படிச் சொல்வார்கள்: 60 ÷ வேகம் = ஒவ்வொரு கி.மீ-க்கும் {p} நிமிடங்கள்.",
  "q1":"பலகையில்: வேகம் {v} km/h, நேரம் {T} மணி. கடந்த தூரத்தையும் நிமிடங்களில் நேரத்தையும் காண்க.",
  "q2":"ஒரு தொடர்வண்டி {t} மணி நேரத்தில் {d} கி.மீ கடக்கிறது. அதன் சராசரி வேகத்தை km/h மற்றும் m/s-இல் காண்க.",
  "q3":"ஒரு மாணவி {v} km/h வேகத்தில் {d} கி.மீ மிதிவண்டியில் பள்ளிக்குச் செல்கிறாள். எத்தனை நிமிடங்கள் ஆகும்?",
  "q4":"ஒரு பேருந்து {d1} கி.மீ-ஐ {v1} km/h வேகத்திலும், பிறகு {d2} கி.மீ-ஐ {v2} km/h வேகத்திலும் கடக்கிறது. முழுப் பயணத்தின் சராசரி வேகம் காண்க.",
  "s4a":"நேரங்கள்: {d1} ÷ {v1} = {t1} மணி, {d2} ÷ {v2} = {t2} மணி",
  "s4b":"சராசரி வேகம் = மொத்தத் தூரம் ÷ மொத்த நேரம் = {d} ÷ {t} = {v} km/h (இரு வேகங்களின் சராசரி அல்ல)",
  "und.v":"வேகம் = {d} கி.மீ ÷ {t} மணி = {v} km/h","und.T":"நேரம் = {d} கி.மீ ÷ {v} km/h = {t} மணி",
  "c.start":"தொடக்கம்","c.end":"முடிவு","c.d":"தூரம்","c.t":"நேரம்","c.slope":"சாய்வு = வேகம் = {v} km/h"
 },
 kn:{
  "sw.hr1":"{T} ಗಂಟೆ","sw.hrN":"{T} ಗಂಟೆಗಳು","sw.hr1m":"{T} ಗಂಟೆ ({min} ನಿಮಿಷಗಳು)","sw.hrNm":"{T} ಗಂಟೆಗಳು ({min} ನಿಮಿಷಗಳು)","sw.train":"ಒಂದು ರೈಲು {v} km/h ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಓಡುತ್ತದೆ. ಪ್ರಯಾಣದ ಕಾಲ: {hrs}.","sw.cycle":"ನೀವು {v} km/h ವೇಗದಲ್ಲಿ ಸೈಕಲ್‌ನಲ್ಲಿ ಶಾಲೆಗೆ ಹೋಗುತ್ತೀರಿ. ಪ್ರಯಾಣದ ಕಾಲ: {hrs}.","sw.flight":"ಒಂದು ವಿಮಾನ {v} km/h ವೇಗದಲ್ಲಿ ಹಾರುತ್ತದೆ. ಪ್ರಯಾಣದ ಕಾಲ: {hrs}.","sw.run":"ಒಬ್ಬ ಓಟಗಾರ್ತಿ {v} km/h ವೇಗವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳುತ್ತಾಳೆ. ಓಟದ ಕಾಲ: {hrs}.","sw.odo":"ಒಂದು ಕಾರು ಪ್ರಯಾಣದ ಕಾಲ: {hrs}. ಕಾರು ವೇಗ ಹೆಚ್ಚಿಸುತ್ತಾ ಕಡಿಮೆ ಮಾಡುತ್ತಾ ಹೋಗುತ್ತದೆ, ಆದರೆ ಸರಾಸರಿ {v} km/h.","sw.motion":"ಒಂದು ರೈಲು {v} km/h ವೇಗದಲ್ಲಿ ಸರಳ ರೇಖೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಪ್ರಯಾಣದ ಕಾಲ: {hrs}.","sw.kmh":"(km/h ಎಂದರೆ ಪ್ರತಿ ಗಂಟೆಯಲ್ಲಿ ಕ್ರಮಿಸಿದ ಕಿಲೋಮೀಟರ್‌ಗಳು.)","sw.idea":"<b>ವೇಗ</b> ಎಂದರೆ ಪ್ರತಿ ಗಂಟೆಯಲ್ಲಿ ನೀವು ಎಷ್ಟು ದೂರ ಹೋಗುತ್ತೀರಿ ಎಂಬುದು. ಆದ್ದರಿಂದ ದೂರ = ವೇಗ × ಕಾಲ: ಪ್ರತಿ ಗಂಟೆಯೂ ಅದೇ ದೂರವನ್ನು ಮತ್ತೆ ಸೇರಿಸುತ್ತದೆ.","sw.dist":"ದೂರ: {v} × {T} {e} <b>{d} km</b>.","sw.odoBack":"ಹಿಮ್ಮುಖವಾಗಿ ಲೆಕ್ಕಿಸಿದರೆ: ಸರಾಸರಿ ವೇಗ = ಒಟ್ಟು ದೂರ ÷ ಒಟ್ಟು ಕಾಲ = {d} ÷ {T} = {v} km/h. ಸ್ಪೀಡೋಮೀಟರ್ ಮುಳ್ಳು ಏರಿಳಿಯುತ್ತದೆ, ಆದರೆ ಓಡೋಮೀಟರ್ (ಪ್ರಯಾಣದ ದೂರ ಎಣಿಸುವ ಮೀಟರ್) ಒಟ್ಟು ದೂರವನ್ನು ಮಾತ್ರ ನೋಡುತ್ತದೆ.","sw.motionRef":"ಏನಾದರೂ \"ಚಲಿಸುತ್ತಿದೆಯೇ\" ಎಂಬುದು ಅದನ್ನು ಯಾವುದರೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ: ನಿದ್ರಿಸುತ್ತಿರುವ ಪ್ರಯಾಣಿಕ ರೈಲಿಗೆ ಹೋಲಿಸಿದರೆ ನಿಶ್ಚಲ, ಆದರೆ ಮರಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಚಲಿಸುತ್ತಿದ್ದಾನೆ.","sw.pace":"ಓಟಗಾರರು <b>ಪೇಸ್</b> (ಪ್ರತಿ km ಗೆ ಬೇಕಾದ ನಿಮಿಷಗಳು) ಅನ್ನೂ ಬಳಸುತ್ತಾರೆ: 60 ÷ {v} {ep} {pace} ನಿಮಿಷಗಳು.","sw.ms":"ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್‌ಗಳಲ್ಲಿ: {v} × 1000 ÷ 3600 {em} {ms} m/s (1 km = 1000 m, 1 ಗಂಟೆ = 3600 s).","sw.turn":"ತಿರುಗಿಸಿ ನೋಡಿ: ಕಾಲ = ದೂರ ÷ ವೇಗ. ಎರಡು ಪಟ್ಟು ವೇಗದಲ್ಲಿ ಅದೇ ದೂರ ({d} km) ಅರ್ಧ ಕಾಲದಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ: {half} h.","sw.tryMotion":"ಪ್ರಯತ್ನಿಸಿ: ಮೂರು ದೃಶ್ಯಗಳನ್ನು ನೋಡಿ: ರೈಲು ಸರಳ ರೇಖೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ದೊಡ್ಡ ತೊಟ್ಟಿಲು ಚಕ್ರ ಸುತ್ತುತ್ತದೆ (ವೃತ್ತೀಯ ಚಲನೆ), ಉಯ್ಯಾಲೆ ಮತ್ತೆ ಮತ್ತೆ ತೂಗುತ್ತದೆ (ಆವರ್ತಕ ಚಲನೆ).","sw.tryOdo":"ಪ್ರಯತ್ನಿಸಿ: ಕಾಲವನ್ನು ಬದಲಿಸಿ. ಚುಕ್ಕೆ ವಕ್ರರೇಖೆ (ನಿಲ್ಲುತ್ತಾ ಸಾಗುವ ಸಂಚಾರ) ಮತ್ತು ನೀಲಿ ಸರಳ ರೇಖೆ ಯಾವಾಗಲೂ ಒಂದೇ ಬಿಂದುವಿನಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತವೆ: ಅದೇ ಒಟ್ಟು, ಅದೇ ಸರಾಸರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಕಾಲದ ಸ್ಲೈಡರ್ ಸರಿಸಿ. ನಕ್ಷೆಯ ನೀಲಿ ರೇಖೆ ಉದ್ದವಾಗುತ್ತದೆ, ಆದರೆ ಅದರ ಇಳಿಜಾರು (ಕಡಿದು = ವೇಗ) ಬದಲಾಗುವುದಿಲ್ಲ.",
  "name":"ವೇಗ, ದೂರ ಮತ್ತು ಕಾಲ",
  "ex.odo":"🚗 ಸ್ಪೀಡೋಮೀಟರ್, ಓಡೋಮೀಟರ್ ಮತ್ತು ಸರಾಸರಿ ಜವ","ex.motion":"🎡 ಚಲನೆಯ ವಿಧಗಳು ಮತ್ತು ಉಲ್ಲೇಖ ಬಿಂದು","o1":"ಪ್ರಯಾಣದಲ್ಲಿ {T} h ನಂತರ ಓಡೋಮೀಟರ್ {d} km ತೋರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸರಾಸರಿ ಜವ = ಒಟ್ಟು ದೂರ ÷ ಒಟ್ಟು ಕಾಲ = {d} ÷ {T} = {v} km/h. ಸ್ಪೀಡೋಮೀಟರ್ ಪ್ರತಿ ಕ್ಷಣದ ಜವ ತೋರಿಸುತ್ತದೆ, ಅದು ಬದಲಾಗುತ್ತಲೇ ಇರುತ್ತದೆ.","o2":"ಏಕರೂಪ ಚಲನೆ: ಸಮಾನ ಕಾಲದಲ್ಲಿ ಸಮಾನ ದೂರ (ದೂರ–ಕಾಲ ನಕ್ಷೆಯಲ್ಲಿ ನೇರ ರೇಖೆ). ಅಸಮ ಚಲನೆ: ಸಮಾನ ಕಾಲದಲ್ಲಿ ಬೇರೆ ಬೇರೆ ದೂರ, ನಗರದ ಸಂಚಾರದಲ್ಲಿರುವಂತೆ (ಚುಕ್ಕಿ ವಕ್ರ). ಎರಡೂ ಒಂದೇ ಬಿಂದು ತಲುಪುವುದರಿಂದ ಸರಾಸರಿ ಜವ ಒಂದೇ.","o3":"ಅನುಪಾತಗಳಿಂದ ಏಕಮಾನ ಬದಲಿಸಿ: 1 km/h = 5/18 m/s, ಆದ್ದರಿಂದ {v} km/h = {ms} m/s; 1 ಮೈಲಿ ≈ 1.609 km, ಆದ್ದರಿಂದ {v} km/h ≈ ಗಂಟೆಗೆ {mph} ಮೈಲಿ. ಹಾಗೆಯೇ 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL.","o4":"ಕೇಳಿ: ಒಂದು ಬಸ್ಸು ದಾರಿಯಲ್ಲಿ 8 ನಿಲ್ದಾಣಗಳಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ. ಆದರೂ ಅದರ ಸರಾಸರಿ ಜವ 40 km/h ಆಗಬಹುದೇ? ಅದರ ಸ್ಪೀಡೋಮೀಟರ್ ಎಂದಾದರೂ 0 ತೋರಿಸುತ್ತದೆಯೇ?","m1":"ರೈಲು ನೇರ ರೇಖೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ (ಸರಳರೇಖಾ ಚಲನೆ): {T} h ನಲ್ಲಿ {d} km, {v} km/h ಜವದಲ್ಲಿ.","m2":"ಇತರ ವಿಧಗಳು: ವೃತ್ತೀಯ ಚಲನೆ (ದೈತ್ಯ ಚಕ್ರ, ಫ್ಯಾನಿನ ರೆಕ್ಕೆ, ತೊಟ್ಟಿಲು ಚಕ್ರ) ಮತ್ತು ಸಮಾನ ಕಾಲದಲ್ಲಿ ಪುನರಾವರ್ತನೆಯಾಗುವ ಆವರ್ತಕ ಚಲನೆ (ಉಯ್ಯಾಲೆ, ಲೋಲಕ, ಹೃದಯ ಬಡಿತ). ಒಂದು ವಸ್ತುವಿಗೆ ಹಲವು ಚಲನೆಗಳಿರಬಹುದು: ಸೈಕಲ್ ಚಕ್ರ ತಿರುಗುತ್ತಾ ಮುಂದೆಯೂ ಸಾಗುತ್ತದೆ.","m3":"ವಿರಾಮ ಮತ್ತು ಚಲನೆ ಉಲ್ಲೇಖ ಬಿಂದುವನ್ನು ಅವಲಂಬಿಸಿವೆ: ರೈಲಿನಲ್ಲಿ ಕುಳಿತ ಪ್ರಯಾಣಿಕ ರೈಲಿಗೆ ಹೋಲಿಸಿದರೆ ವಿರಾಮದಲ್ಲಿದ್ದಾನೆ, ಆದರೆ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮತ್ತು ಮರಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಚಲಿಸುತ್ತಿದ್ದಾನೆ.","m4":"ಕೇಳಿ: ಶಾಲೆಯ ಕಟ್ಟಡ ವಿರಾಮದಲ್ಲಿದೆಯೇ? (ನೆಲಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಹೌದು; ಸೂರ್ಯನಿಗೆ ಹೋಲಿಸಿದರೆ ಇಲ್ಲ: ಭೂಮಿ ಅದನ್ನು ಸುತ್ತಿಸುತ್ತದೆ.)","q5":"{a} {u} ಅನ್ನು {w} ಗೆ ಬದಲಿಸಿ.","c.lin":"ನೇರ ರೇಖೆ","c.rest":"ರೈಲಿನಲ್ಲಿ ಪ್ರಯಾಣಿಕ ವಿರಾಮ","c.circ":"ವೃತ್ತೀಯ","c.per":"ಆವರ್ತಕ","c.nonu":"ಅಸಮ (ಸಂಚಾರ)","c.speedo":"ಸ್ಪೀಡೋಮೀಟರ್","c.odo":"ಓಡೋಮೀಟರ್",
  "fsub":"s = ವೇಗ, d = ದೂರ, t = ಕಾಲ;  s = d ÷ t,  t = d ÷ s;  ಸರಾಸರಿ ವೇಗ = ಒಟ್ಟು ದೂರ ÷ ಒಟ್ಟು ಕಾಲ;  1 km/h = 5/18 m/s",
  "idea":"ಪ್ರತಿ ಕಾಲದ ಏಕಮಾನದಲ್ಲಿ ಎಷ್ಟು ದೂರ ಕ್ರಮಿಸುತ್ತೇವೆ ಎಂದು ವೇಗ ಹೇಳುತ್ತದೆ. ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ದೂರ–ಕಾಲ ನಕ್ಷೆ ಒಂದು ಸರಳರೇಖೆ; ಅದರ ಇಳಿಜಾರೇ ವೇಗ.",
  "p.v":"ವೇಗ s","p.T":"ಕಾಲ t",
  "ex.train":"🚆 ಎರಡು ನಗರಗಳ ನಡುವೆ ರೈಲು","ex.cycle":"🚲 ಸೈಕಲ್‌ನಲ್ಲಿ ಶಾಲೆಗೆ","ex.flight":"✈️ ವಿಮಾನ ಪ್ರಯಾಣದ ಸಮಯ","ex.run":"🏃 ಮ್ಯಾರಥಾನ್ ಓಟಗಾರ",
  "v.d":"ದೂರ d","u.min":"ನಿಮಿಷ",
  "t1":"{v} km/h ವೇಗ ಎಂದರೆ ಪ್ರತಿ ಗಂಟೆಗೆ {v} ಕಿ.ಮೀ ಕ್ರಮಿಸುವುದು.",
  "t2":"ದೂರ = ವೇಗ × ಕಾಲ = {v} × {T} = {d} km.",
  "t3":"{T} ಗಂಟೆ = {m} ನಿಮಿಷ. ಕೇಳಿ: ಎರಡರಷ್ಟು ವೇಗದಲ್ಲಿ ಅದೇ ಪ್ರಯಾಣಕ್ಕೆ ಎಷ್ಟು ಸಮಯ? ({h} ಗಂಟೆ)",
  "t4.train":"ನಿಜ ಜೀವನದಲ್ಲಿ: ರೈಲಿನ ಸರಾಸರಿ ವೇಗದಲ್ಲಿ ನಿಲುಗಡೆಯ ಸಮಯವೂ ಸೇರುತ್ತದೆ: ಒಟ್ಟು ದೂರ ÷ ಒಟ್ಟು ಕಾಲ.",
  "t4.cycle":"ಕೇಳಿ: ಅದೇ {d} ಕಿ.ಮೀ ಅನ್ನು 20 ನಿಮಿಷದಲ್ಲಿ ಕ್ರಮಿಸಲು ಎಷ್ಟು ವೇಗ ಬೇಕು? ({x} km/h)",
  "t4.flight":"ಕೇಳಿ: ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್‌ನಲ್ಲಿ ಇದು ಎಷ್ಟು? 5/18 ರಿಂದ ಗುಣಿಸಿ: {ms} m/s.",
  "t4.run":"ಓಟಗಾರರು ವೇಗವನ್ನು ಹೀಗೆ ಹೇಳುತ್ತಾರೆ: 60 ÷ ವೇಗ = ಪ್ರತಿ ಕಿ.ಮೀಗೆ {p} ನಿಮಿಷ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ವೇಗ {v} km/h, ಕಾಲ {T} ಗಂಟೆ. ಕ್ರಮಿಸಿದ ದೂರ ಮತ್ತು ನಿಮಿಷಗಳಲ್ಲಿ ಕಾಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ರೈಲು {t} ಗಂಟೆಯಲ್ಲಿ {d} ಕಿ.ಮೀ ಕ್ರಮಿಸುತ್ತದೆ. ಅದರ ಸರಾಸರಿ ವೇಗವನ್ನು km/h ಮತ್ತು m/s ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿನಿ {v} km/h ವೇಗದಲ್ಲಿ {d} ಕಿ.ಮೀ ಸೈಕಲ್ ತುಳಿದು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾಳೆ. ಎಷ್ಟು ನಿಮಿಷ ಬೇಕು?",
  "q4":"ಒಂದು ಬಸ್ {d1} ಕಿ.ಮೀ ಅನ್ನು {v1} km/h ವೇಗದಲ್ಲಿ, ನಂತರ {d2} ಕಿ.ಮೀ ಅನ್ನು {v2} km/h ವೇಗದಲ್ಲಿ ಕ್ರಮಿಸುತ್ತದೆ. ಇಡೀ ಪ್ರಯಾಣದ ಸರಾಸರಿ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"ಕಾಲಗಳು: {d1} ÷ {v1} = {t1} ಗಂಟೆ, {d2} ÷ {v2} = {t2} ಗಂಟೆ",
  "s4b":"ಸರಾಸರಿ ವೇಗ = ಒಟ್ಟು ದೂರ ÷ ಒಟ್ಟು ಕಾಲ = {d} ÷ {t} = {v} km/h (ಎರಡು ವೇಗಗಳ ಸರಾಸರಿ ಅಲ್ಲ)",
  "und.v":"ವೇಗ = {d} ಕಿ.ಮೀ ÷ {t} ಗಂಟೆ = {v} km/h","und.T":"ಕಾಲ = {d} ಕಿ.ಮೀ ÷ {v} km/h = {t} ಗಂಟೆ",
  "c.start":"ಆರಂಭ","c.end":"ಮುಕ್ತಾಯ","c.d":"ದೂರ","c.t":"ಕಾಲ","c.slope":"ಇಳಿಜಾರು = ವೇಗ = {v} km/h"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; sdw = route boost; km/mw/perh/hw/minw are read by parse()
kw:{
  en:{law:["odometer","speedometer","types of motion","reference point","non-uniform motion","rest and motion","average speed","how far","time taken","km/h","kmph","speed, distance","distance and time","speed of the"],
    ex:{odo:["odometer","speedometer","car trip","non-uniform"],motion:["types of motion","giant wheel","swing","periodic","circular","at rest"],train:["train","railway","express","between two cities"],cycle:["cycle to school","cycles to school","cycling","rides to school","ride to school"],flight:["flight","plane","aeroplane","airplane","fly "],run:["marathon","runner","jogging","jogger"]},
    param:{v:["speed"],T:["time"]},
    sdw:["odometer","speedometer","types of motion","reference point","non-uniform motion","rest and motion","average speed","time taken","how long does it take","how long will it take","covers","distance covered","flight of","marathon"],
    km:["km","kilomet"],mw:["metre","meter"],perh:["/h","per hour","an hour","each hour","/hr"],hw:["hour","hr","h "],minw:["min"]},
  es:{law:["odómetro","velocímetro","tipos de movimiento","punto de referencia","movimiento no uniforme","rapidez media","velocidad media","qué tan lejos","distancia y tiempo","km/h"],
    ex:{odo:["odómetro","velocímetro","coche"],motion:["tipos de movimiento","noria","columpio","periódico"],train:["tren","ferrocarril"],cycle:["en bici","bicicleta a la escuela","pedalea"],flight:["vuelo","avión"],run:["maratón","corredor"]},
    param:{v:["velocidad","rapidez"],T:["tiempo"]},
    sdw:["odómetro","velocímetro","tipos de movimiento","punto de referencia","movimiento no uniforme","rapidez media","velocidad media","recorre","cuánto tarda","qué distancia","vuelo de"],
    km:["km","kilómetro"],mw:["metro"],perh:["por hora","/h"],hw:["hora"],minw:["minuto","min"]},
  hi:{law:["ओडोमीटर","स्पीडोमीटर","गति के प्रकार","संदर्भ बिंदु","असमान गति","अनियमित गति","औसत चाल","कितनी दूर","समय लगेगा","चाल से","चाल, दूरी"],
    ex:{odo:["ओडोमीटर","स्पीडोमीटर","कार"],motion:["गति के प्रकार","विशाल चक्र","झूला"],train:["रेलगाड़ी","ट्रेन","रेल"],cycle:["साइकिल से स्कूल","साइकिल चला"],flight:["विमान","हवाई जहाज","उड़ान"],run:["मैराथन","धावक"]},
    param:{v:["चाल"],T:["समय"]},
    sdw:["ओडोमीटर","स्पीडोमीटर","गति के प्रकार","संदर्भ बिंदु","असमान गति","अनियमित गति","औसत चाल","कितनी दूरी","कितना समय","चलती है","तय करत","दौड़ता"],
    km:["किमी","किलोमीटर","km"],mw:["मीटर"],perh:["प्रति घंटा","प्रति घंटे","/h"],hw:["घंटे","घंटा"],minw:["मिनट"]},
  te:{law:["ఓడోమీటర్","స్పీడోమీటర్","చలన రకాలు","నిర్దేశ బిందువు","అసమ చలనం","సగటు వేగం","ఎంత దూరం","ఎంత సమయం","వేగంతో"],
    ex:{odo:["ఓడోమీటర్","స్పీడోమీటర్","కారు"],motion:["చలన రకాలు","జెయింట్ వీల్","ఊయల"],train:["రైలు"],cycle:["సైకిల్‌పై బడికి","సైకిల్ తొక్కి"],flight:["విమాన"],run:["మారథాన్","పరుగు"]},
    param:{v:["వేగం"],T:["కాలం","సమయం"]},
    sdw:["ఓడోమీటర్","స్పీడోమీటర్","చలన రకాలు","నిర్దేశ బిందువు","అసమ చలనం","సగటు వేగం","ఎంత దూరం","ఎంత సమయం","ప్రయాణిస్తుంది"],
    km:["కి.మీ","కిలోమీటర్","km"],mw:["మీటర్"],perh:["గంటకు","/h"],hw:["గంట"],minw:["నిమిష"]},
  ta:{law:["ஓடோமீட்டர்","வேகமானி","இயக்க வகைகள்","குறிப்புப் புள்ளி","சீரற்ற இயக்கம்","சராசரி வேகம்","எவ்வளவு நேரம்","எவ்வளவு தூரம்","வேகத்தில்"],
    ex:{odo:["ஓடோமீட்டர்","வேகமானி","காரின்"],motion:["இயக்க வகைகள்","ராட்டினம்","ஊஞ்சல்"],train:["தொடர்வண்டி","ரயில்"],cycle:["சைக்கிளில் பள்ளிக்கு","மிதிவண்டியில்"],flight:["விமான"],run:["மாரத்தான்","ஓட்டக்காரர்"]},
    param:{v:["வேகம்"],T:["நேரம்"]},
    sdw:["ஓடோமீட்டர்","வேகமானி","இயக்க வகைகள்","குறிப்புப் புள்ளி","சீரற்ற இயக்கம்","சராசரி வேகம்","எவ்வளவு தூரம்","எவ்வளவு நேரம்","கடக்கிறது"],
    km:["கி.மீ","கிலோமீட்டர்","km"],mw:["மீட்டர்"],perh:["மணிக்கு","/h"],hw:["மணி"],minw:["நிமிட"]},
  kn:{law:["ಓಡೋಮೀಟರ್","ಸ್ಪೀಡೋಮೀಟರ್","ಚಲನೆಯ ವಿಧಗಳು","ಉಲ್ಲೇಖ ಬಿಂದು","ಅಸಮ ಚಲನೆ","ಸರಾಸರಿ ವೇಗ","ಎಷ್ಟು ದೂರ","ಎಷ್ಟು ಸಮಯ","ವೇಗದಲ್ಲಿ"],
    ex:{odo:["ಓಡೋಮೀಟರ್","ಸ್ಪೀಡೋಮೀಟರ್","ಕಾರಿನ"],motion:["ಚಲನೆಯ ವಿಧಗಳು","ದೈತ್ಯ ಚಕ್ರ","ಉಯ್ಯಾಲೆ"],train:["ರೈಲು"],cycle:["ಸೈಕಲ್‌ನಲ್ಲಿ ಶಾಲೆಗೆ","ಸೈಕಲ್ ತುಳಿ"],flight:["ವಿಮಾನ"],run:["ಮ್ಯಾರಥಾನ್","ಓಟಗಾರ"]},
    param:{v:["ವೇಗ"],T:["ಕಾಲ","ಸಮಯ"]},
    sdw:["ಓಡೋಮೀಟರ್","ಸ್ಪೀಡೋಮೀಟರ್","ಚಲನೆಯ ವಿಧಗಳು","ಉಲ್ಲೇಖ ಬಿಂದು","ಅಸಮ ಚಲನೆ","ಸರಾಸರಿ ವೇಗ","ಎಷ್ಟು ದೂರ","ಎಷ್ಟು ಸಮಯ","ಕ್ರಮಿಸು"],
    km:["ಕಿ.ಮೀ","ಕಿಲೋಮೀಟರ್","km"],mw:["ಮೀಟರ್"],perh:["ಗಂಟೆಗೆ","/h"],hw:["ಗಂಟೆ"],minw:["ನಿಮಿಷ"]}
}
});
})(window.TB);
