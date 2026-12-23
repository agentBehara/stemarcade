// Escape & Orbital Velocity — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='escape', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const G=6.674e-11, IDS=['rocket','moon','leo','noair'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'rocket';
const vgas=(T,M)=>Math.sqrt(3*8.314*Math.max(T,1)/M);
const BODY=[[/earth|tierra|पृथ्वी|भूमि|భూమి|பூமி|புவி|ಭೂಮಿ/,5.97,6371],[/moon|luna|lunar|चंद्र|चाँद|चन्द्र|చంద్ర|சந்திர|நிலா|நிலவ|ಚಂದ್ರ/,0.0735,1737],
  [/mars|marte|मंगल|అంగారక|కుజ|செவ்வாய்|ಮಂಗಳ/,0.642,3390],[/jupiter|júpiter|बृहस्पति|బృహస్పతి|வியாழன்|ಗುರು ಗ್ರಹ/,1898,69911]];
const KM=/(\d+(?:\.\d+)?)\s*(km|किमी|किलोमीटर|కి\.మీ|కిలోమీటర|கி\.மீ|கிலோமீட்டர|ಕಿ\.ಮೀ|ಕಿಲೋಮೀಟರ)(?!\s*\/)/g, RADW=/radius|radio|त्रिज्या|వ్యాసార్థ|ஆரம்|ತ್ರಿಜ್ಯ/;
const TK=/(\d+(?:\.\d+)?)\s*(k(?![a-z])|kelvin|केल्विन|కెల్విన్|கெல்வின்|ಕೆಲ್ವಿನ್)/;
const perF=s=>!isFinite(s)?'—':s<7200?fmt(s/60,0)+' '+tx('u.min'):s<172800?fmt(s/3600,1)+' '+tx('u.hr'):fmt(s/86400,1)+' '+tx('u.day');
const hs=i=>{ const s=Math.sin(i*91.7+12.3)*43758.5453; return s-Math.floor(s); };
TB.topic({
id:ID, subj:'phy', ord:9.6, short:"vₑ = √(2GM/R)",
hint:[],
route:[{kw:'eb', s:30}],   // escape/orbital speed words beat Gravitation, Kepler, Circular Motion and Kinetic Theory
formula:'vₑ = √(2GM ÷ R) · vₒ = √(GM ÷ (R + h))',
params:{ M:{l:'p.M',u:'× 10²⁴ kg',min:0.01,max:2000,step:0.01}, R:{l:'p.R',u:'km',min:200,max:75000,step:1},
         h:{l:'p.h',u:'km',min:0,max:40000,step:1}, T:{l:'p.T',u:'K',min:30,max:1500,step:1} },
examples:[
  {id:'rocket',set:{M:5.97,R:6371,h:0,T:288},col:['#1e88e5','#43a047']},
  {id:'moon',set:{M:0.0735,R:1737,h:0,T:250},col:['#9e9e9e','#757575']},
  {id:'leo',set:{M:5.97,R:6371,h:400,T:288},col:['#1e88e5','#43a047']},
  {id:'noair',set:{M:0.0735,R:1737,h:0,T:390},col:['#bdbdbd','#8d8d8d']}
],
calc(p){ const GM=G*Math.max(p.M,1e-6)*1e24, R=Math.max(p.R,1)*1000, r=R+Math.max(p.h,0)*1000;
  const ve=Math.sqrt(2*GM/R), vs=Math.sqrt(GM/R), vo=Math.sqrt(GM/r), per=2*Math.PI*r/vo, g=GM/(R*R), vn=vgas(p.T,0.028), vh=vgas(p.T,0.002);
  return {ve,vs,vo,per,g,vn,vh,k:ve/vn,keepN:ve>6*vn,keepH:ve>6*vh}; },
vals(p,r,ex){ return [[tx('v.ve'),fmt(r.ve/1000,2)+' km/s'],[tx('v.vo'),fmt(r.vo/1000,2)+' km/s'],[tx('v.per'),perF(r.per)],[tx('v.g'),fmt(r.g,2)+' m/s²'],
  [tx('v.vn'),fmt(r.vn)+' m/s'],[tx('v.air'),tx(r.keepN?'c.keep':'c.lose')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const mr=p.M/5.97, rr=p.R/6371, f3=x=>x>=10?fmt(x):fmt(x,3), tl=s=>s<120?fmt(s)+' s':perF(s), K=Math.sqrt(2*G*5.97e24/6.371e6)/1000, ve=fmt(r.ve/1000,2), vs=fmt(r.vs/1000,2), vo=fmt(r.vo/1000,2), h=fmt(p.h);
  const earth=Math.abs(p.M-5.97)<1e-9&&Math.abs(p.R-6371)<1e-9, moon=Math.abs(p.M-0.0735)<1e-9&&Math.abs(p.R-1737)<1e-9;
  const body=earth?S('bEarth'):moon?S('bMoon'):S('bWorld',{m:f3(mr),r:f3(rr),R:fmt(p.R)});
  out.push(S('in_'+id,{body,h,T:fmt(p.T)})+' '+(earth?S('noteE',{M:fmt(p.M)}):moon?S('noteM',{M:fmt(p.M,4)}):S('noteX')));
  out.push(S('grav'));
  out.push(S('esc',{K:fmt(K,2),m:f3(mr),r:f3(rr),q:eq(pr(fmt(K,2))*Math.sqrt(pr(f3(mr))/pr(f3(rr))),ve),ve}));
  out.push(S(p.h>0?'circH':'circ0',{ve,vs,h,vo,t:tl(r.per)}));
  if(mr/(rr*rr*rr)>5) out.push(S('dense'));
  if(id==='rocket') out.push(S('rocket'));
  else if(id==='moon') out.push(earth||moon?S('moonLess',{x:fmt(11.19/(r.ve/1000))}):S('moonSmall'));
  else if(id==='leo') out.push((p.h<100?S('leoLow')+' ':'')+S('leoHigh'));
  else out.push(S('gas',{vn:fmt(r.vn),k:fmt(r.k),keep:tx(r.keepN?'c.keep':'c.lose')}));
  out.push(S(id==='noair'?'tryGas':'tryH'));
  return out; },
talk(p,r,ex){ const id=idOf(ex);
  const extra={rocket:{ve:fmt(r.ve/1000,1)},moon:{ve:fmt(r.ve/1000,2),f:fmt(11186/Math.max(r.ve,1),1)},leo:{h:fmt(p.h),per:perF(r.per),n:fmt(86400/r.per,1)},noair:{vn:fmt(r.vn),k:fmt(r.k,1),air:tx(r.keepN?'c.keep':'c.lose')}}[id];
  return [tx('t1',{ve:fmt(r.ve/1000,2),h:fmt(p.h),vo:fmt(r.vo/1000,2)}), tx('t2',{vs:fmt(r.vs/1000,2),ve:fmt(r.ve/1000,2)}), tx('t3'), tx('t4.'+id,extra)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, col=(ex&&ex.col)||['#1e88e5','#43a047'];
  sky(c,W,H,'#03061a','#101a40');
  c.fillStyle='rgba(255,255,255,0.7)'; for(let i=0;i<40;i++) c.fillRect(hs(i)*W,hs(i+50)*H,1.5,1.5);
  // the planet (radius on a log scale) and the orbit at height h (gap exaggerated so low orbits still show)
  const cx=250, cy=300, Rp=clamp(30+26*Math.log10(p.R/200),30,100), Ro=Rp+18+clamp(100*Math.log10(1+3*p.h/Math.max(p.R,1)),0,110);
  if(r.keepN&&id!=='noair'){ const g=c.createRadialGradient(cx,cy,Rp,cx,cy,Rp+14); g.addColorStop(0,'rgba(100,181,246,0.6)'); g.addColorStop(1,'rgba(100,181,246,0)'); c.fillStyle=g; c.beginPath(); c.arc(cx,cy,Rp+14,0,7); c.fill(); }
  c.fillStyle=col[0]; c.beginPath(); c.arc(cx,cy,Rp,0,7); c.fill();
  c.fillStyle=col[1]; for(let i=0;i<5;i++){ c.beginPath(); c.arc(cx+Math.cos(i*1.3)*Rp*0.5,cy+Math.sin(i*2.1)*Rp*0.45,Rp*(0.12+0.05*(i%3)),0,7); c.fill(); }
  c.save(); c.setLineDash([5,6]); c.strokeStyle=THEME.path; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,Ro,0,7); c.stroke(); c.restore();
  const tt=done?1.2:t, a=-tt*0.9;
  if(id==='leo'||id==='rocket'||id==='moon'){ const sx=cx+Ro*Math.cos(a), sy=cy+Ro*Math.sin(a);
    c.fillStyle='#cfd8dc'; c.fillRect(sx-7,sy-5,14,10); c.fillStyle='#1565c0'; c.fillRect(sx-22,sy-3,12,6); c.fillRect(sx+10,sy-3,12,6);
    arrow(c,sx,sy,sx+38*Math.sin(-a)*-1,sy+38*Math.cos(a)*-1,THEME.vel); }
  // a craft leaving at escape speed: it never comes back
  if(id==='rocket'||id==='moon'){ const s=done?0.7:(t%4)/4, ang=-0.9, d=Rp+s*(Math.min(560,W-cx-Rp-40)), rx=cx+d*Math.cos(ang), ry=cy+d*Math.sin(ang);
    c.save(); c.setLineDash([3,5]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(cx+Rp*Math.cos(ang),cy+Rp*Math.sin(ang)); c.lineTo(rx,ry); c.stroke(); c.restore();
    c.save(); c.translate(rx,ry); c.rotate(ang+Math.PI/2); c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(0,-14); c.lineTo(6,6); c.lineTo(-6,6); c.closePath(); c.fill();
    c.fillStyle='#ff7043'; c.beginPath(); c.moveTo(-4,7); c.lineTo(0,16+4*Math.sin(t*20)); c.lineTo(4,7); c.closePath(); c.fill(); c.restore(); }
  // gas molecules at the surface: kept (bounce near the ground) or lost (drift away)
  if(id==='noair'||id==='leo'){ for(let i=0;i<18;i++){ const ang=i*0.35+0.2, lost=!r.keepN&&i%2===0, ph=(done?0.5:((t*0.4+hs(i))%1));
      const d=Rp+4+(lost?ph*160:Math.abs(Math.sin((t+i)*2))*14); c.fillStyle=lost?THEME.force:THEME.vel; c.beginPath(); c.arc(cx+d*Math.cos(ang),cy+d*Math.sin(ang),3.5,0,7); c.fill(); } }
  label(c,tx('c.ex.'+id),cx,40,ink,15);
  label(c,'R = '+fmt(p.R)+' km',cx,cy+Rp+20,THEME.muted,13);
  if(p.h>0) label(c,'h = '+fmt(p.h)+' km',cx,cy-Ro-12,THEME.path,13);
  // speed bars: orbit, escape and 6 × the gas speeds (the rule for keeping a gas)
  const gx=560, gy=200, gw=330, bars=[[r.vo,THEME.vel,'c.vo'],[r.ve,THEME.gold,'c.ve'],[6*r.vn,THEME.good,'c.n2'],[6*r.vh,THEME.force,'c.h2']], mx=Math.max(...bars.map(b=>b[0]))*1.05;
  c.fillStyle=THEME.panel; rr(c,gx-20,gy-50,gw+60,bars.length*62+60,12); c.fill();
  label(c,tx('c.bars'),gx+gw/2,gy-28,THEME.muted,13);
  const grow=done?1:clamp(t/1.4,0,1);
  bars.forEach(([v,cl,k],i)=>{ const y=gy+i*62, w=Math.max(3,gw*v/mx*grow);
    c.fillStyle=THEME.grid; c.fillRect(gx,y+18,gw,18); c.fillStyle=cl; c.fillRect(gx,y+18,w,18);
    c.save(); c.font='700 13px '+CF; c.fillStyle=ink; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx(k)+' · '+fmt(v/1000,2)+' km/s',gx,y+6,gw); c.restore(); });
  readout(c,['vₑ = √(2GM ÷ R) = '+fmt(r.ve/1000,2)+' km/s','vₒ = √(GM ÷ (R + h)) = '+fmt(r.vo/1000,2)+' km/s'],W-420,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{M:fmt(p.M,4),R:fmt(p.R)}),steps:['vₑ = √(2GM ÷ R)',`vₑ = √(2 × 6.67 × 10⁻¹¹ × ${fmt(p.M,4)} × 10²⁴ ÷ ${fmt(p.R*1000)})`],ans:'vₑ = '+fmt(r.ve/1000,2)+' km/s'};
  const b2=pick([[9.8,6400],[3.7,3400],[1.6,1740],[8.9,6050]]), v2=Math.sqrt(2*b2[0]*b2[1]*1000);
  const q2={q:tx('q2',{g:b2[0],R:b2[1]}),steps:['vₑ = √(2gR)',`vₑ = √(2 × ${b2[0]} × ${b2[1]*1000})`],ans:'vₑ = '+fmt(v2/1000,2)+' km/s'};
  const k3=pick([4,9,16]), v3=pick([11.2,5,2.4]);
  const q3={q:tx('q3',{k:k3,v:v3}),steps:[tx('s3'),`vₑ = ${v3} × √${k3} = ${v3} × ${Math.sqrt(k3)}`],ans:'vₑ = '+fmt(v3*Math.sqrt(k3),1)+' km/s'};
  const v4=pick([11.2,5,2.4,60]);
  const q4={q:tx('q4',{v:v4}),steps:[tx('s4'),`vₒ = ${v4} ÷ 1.414`],ans:'vₒ = '+fmt(v4/Math.SQRT2,2)+' km/s'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v).forEach(n=>n.kind='used');
  const b=BODY.find(([re])=>re.test(q)); if(b){ setP('M',b[1],tx('und.body',{M:b[1]})); setP('R',b[2]); }
  let m; KM.lastIndex=0; while((m=KM.exec(q))){ const v=+m[1]; use(v); if(RADW.test(q.slice(Math.max(0,m.index-25),m.index))) setP('R',v); else setP('h',v); }
  const tk=TK.exec(q); if(tk){ const v=+tk[1]; use(v); setP('T',v); }
},
tests:[
  ["en","escape velocity of a rocket launched from Earth","rocket",{"M":5.97,"R":6371}],
  ["en","escape velocity from the Moon for a lander returning to orbit","moon",{"M":0.0735,"R":1737}],
  ["en","orbital velocity of a satellite in low orbit at 400 km","leo",{"h":400}],
  ["en","why the Moon has no air: escape speed and gas at 390 K","noair",{"T":390,"M":0.0735}],
  ["en","escape speed from Mars for a rocket","rocket",{"M":0.642,"R":3390}],
  ["es","velocidad de escape de un cohete desde la Tierra","rocket",{"M":5.97}],
  ["es","velocidad orbital de un satélite en órbita baja a 400 km","leo",{"h":400}],
  ["hi","पृथ्वी से रॉकेट का पलायन वेग","rocket",{"M":5.97}],
  ["te","400 కి.మీ ఎత్తులో ఉపగ్రహం కక్ష్య వేగం","leo",{"h":400}],
  ["ta","சந்திரனில் ஏன் காற்று இல்லை: விடுபடு வேகம்","noair",{"M":0.0735}],
  ["kn","ಚಂದ್ರನಿಂದ ಹಿಂತಿರುಗುವ ಲ್ಯಾಂಡರ್‌ನ ಪಲಾಯನ ವೇಗ","moon",{"M":0.0735}]
],
i18n:{
 en:{
   "sw.bEarth":"Earth","sw.bMoon":"the Moon","sw.bWorld":"a world with {m} times Earth's mass and {r} times its radius ({R} km)","sw.in_rocket":"A rocket wants to leave {body}.","sw.in_moon":"A lander wants to fly back up from {body}.","sw.in_leo":"A satellite circles {body} at a height of {h} km.","sw.in_noair":"Gas molecules sit on the surface of {body}, at {T} K (kelvin: degrees counted from absolute zero).","sw.noteE":"(The mass slider counts in 10²⁴ kg: a 1 with 24 zeros of kilograms. Earth: {M}, radius 6,371 km.)","sw.noteM":"(The mass slider counts in 10²⁴ kg: a 1 with 24 zeros of kilograms. The Moon: {M}, about 1/81 of Earth's, radius 1,737 km.)","sw.noteX":"(The mass slider counts in 10²⁴ kg: a 1 with 24 zeros of kilograms.)","sw.grav":"Gravity pulls everything back. Go fast enough sideways and you keep falling <b>around</b> the world without hitting it (orbit). Go about 1.41 times faster still and you <b>escape</b> for ever. More mass means higher speeds; a bigger radius means lower ones.","sw.esc":"Earth's escape speed is {K} km/s (kilometres every second). Here: {K} × √({m} ÷ {r}) {q} <b>{ve} km/s</b> (√ means square root).","sw.circH":"Circling just above the ground needs {ve} ÷ 1.41 ≈ {vs} km/s. At a height of {h} km it needs {vo} km/s, and one lap takes {t}.","sw.circ0":"Circling just above the ground needs {ve} ÷ 1.41 ≈ {vs} km/s, and one lap takes {t}.","sw.dense":"A world this small and heavy would be far denser than any rock: just a what-if.","sw.rocket":"A rocket does not leave the pad that fast: its engines push for many minutes, reaching orbit first.","sw.moonLess":"That is about {x} times less than Earth's, so a small rocket could lift astronauts back up.","sw.moonSmall":"A smaller escape speed means a smaller rocket can get away.","sw.leoLow":"So low, air would quickly slow it down: just a what-if.","sw.leoHigh":"Higher orbits are slower and take longer.","sw.gas":"Nitrogen (air) molecules here move at about {vn} m/s; escape speed is {k} times that. A world keeps a gas only if it is more than about 6 times, so: <b>{keep}</b>.","sw.tryGas":"Try it: raise the mass slider until \"6 × nitrogen speed\" falls below the escape-speed bar.","sw.tryH":"Try it: raise the orbit height h and watch the orbital speed bar shrink while the time for one lap grows.",
  "name":"Escape & Orbital Velocity",
  "fsub":"escape speed vₑ lets a body leave a planet of mass M and radius R for ever; orbital speed vₒ keeps it circling at height h; G = 6.67 × 10⁻¹¹ N·m²/kg²",
  "idea":"Throw something fast enough sideways and it falls round the planet without hitting it: that is an orbit. Throw it √2 times faster still and gravity can never pull it back: that is escape speed. Neither depends on the mass of the object.",
  "p.M":"mass of the planet M","p.R":"radius of the planet R","p.h":"height of the orbit h","p.T":"surface temperature T",
  "ex.rocket":"🚀 Rocket launch from Earth","ex.moon":"🌙 Lander returning from the Moon","ex.leo":"🛰️ Satellite in low orbit","ex.noair":"🌑 Why the Moon has no air",
  "v.ve":"escape speed vₑ","v.vo":"orbital speed at height h","v.per":"time for one orbit","v.g":"gravity at the surface g","v.vn":"rms speed of nitrogen at T","v.air":"can it keep an air of nitrogen?",
  "u.min":"min","u.hr":"h","u.day":"days",
  "t1":"From the surface a body needs {ve} km/s to escape for ever (ignoring air drag). To circle at height {h} km it needs only {vo} km/s.",
  "t2":"Near the surface vₑ = √2 × vₒ: {vs} × 1.414 = {ve} km/s. A heavy rocket and a small stone need the same escape speed.",
  "t3":"Ask: why are most rockets launched eastward, from sites close to the equator? (The spinning Earth already gives up to 0.46 km/s for free.)",
  "t4.rocket":"A rocket does not leave the pad at {ve} km/s: its engines push for many minutes, and it reaches orbit first. A mission to Mars needs a final speed close to escape speed.",
  "t4.moon":"The Moon's escape speed is only {ve} km/s, about {f} times smaller than Earth's. That is why a small ascent stage could carry astronauts back up to their orbiting craft.",
  "t4.leo":"At {h} km one orbit takes {per}, so a craft like the space station circles Earth about {n} times a day. Higher orbits are slower and take longer.",
  "t4.noair":"Nitrogen molecules here move at vᵣₘₛ ≈ {vn} m/s, and escape speed is only {k} times that. A body keeps a gas for billions of years only if vₑ is above about 6 × vᵣₘₛ. Verdict: {air}.",
  "q1":"On the board: a planet has mass {M} × 10²⁴ kg and radius {R} km. Find its escape speed. (G = 6.67 × 10⁻¹¹ N·m²/kg²)",
  "q2":"On a planet g = {g} m/s² and the radius is {R} km. Find the escape speed using vₑ = √(2gR).",
  "q3":"A planet has the same radius as another but {k} times its mass. The other planet's escape speed is {v} km/s. Find this planet's escape speed.",
  "s3":"vₑ = √(2GM ÷ R): with R the same, vₑ ∝ √M",
  "q4":"The escape speed from a planet's surface is {v} km/s. Find the speed of a satellite orbiting just above the surface.",
  "s4":"vₑ = √2 × vₒ, so vₒ = vₑ ÷ √2",
  "und.body":"planet → M = {M} × 10²⁴ kg",
  "c.keep":"yes, it keeps it","c.lose":"no, the gas leaks away",
  "c.vo":"orbital speed","c.ve":"escape speed","c.n2":"6 × nitrogen speed","c.h2":"6 × hydrogen speed","c.bars":"speeds compared (km/s)",
  "c.ex.rocket":"leaving Earth","c.ex.moon":"leaving the Moon","c.ex.leo":"satellite in orbit","c.ex.noair":"gas on the Moon"
 },
 es:{
   "sw.bEarth":"la Tierra","sw.bMoon":"la Luna","sw.bWorld":"un mundo con {m} veces la masa de la Tierra y {r} veces su radio ({R} km)","sw.in_rocket":"Un cohete quiere salir de {body}.","sw.in_moon":"Un módulo de aterrizaje quiere volver a despegar de {body}.","sw.in_leo":"Un satélite da vueltas alrededor de {body} a {h} km de altura.","sw.in_noair":"Hay moléculas de gas sobre la superficie de {body}, a {T} K (kelvin: grados contados desde el cero absoluto).","sw.noteE":"(El deslizador de masa cuenta en 10²⁴ kg: un 1 con 24 ceros de kilogramos. La Tierra: {M}, radio 6,371 km.)","sw.noteM":"(El deslizador de masa cuenta en 10²⁴ kg: un 1 con 24 ceros de kilogramos. La Luna: {M}, cerca de 1/81 de la de la Tierra, radio 1,737 km.)","sw.noteX":"(El deslizador de masa cuenta en 10²⁴ kg: un 1 con 24 ceros de kilogramos.)","sw.grav":"La gravedad tira de todo hacia atrás. Si vas lo bastante rápido de lado, sigues cayendo <b>alrededor</b> del mundo sin chocar (órbita). Si vas unas 1.41 veces más rápido aún, <b>escapas</b> para siempre. Más masa significa velocidades mayores; un radio mayor, velocidades menores.","sw.esc":"La velocidad de escape de la Tierra es {K} km/s (kilómetros cada segundo). Aquí: {K} × √({m} ÷ {r}) {q} <b>{ve} km/s</b> (√ significa raíz cuadrada).","sw.circH":"Dar vueltas justo sobre el suelo necesita {ve} ÷ 1.41 ≈ {vs} km/s. A {h} km de altura necesita {vo} km/s, y una vuelta dura {t}.","sw.circ0":"Dar vueltas justo sobre el suelo necesita {ve} ÷ 1.41 ≈ {vs} km/s, y una vuelta dura {t}.","sw.dense":"Un mundo tan pequeño y pesado sería mucho más denso que cualquier roca: es solo un \"¿y si…?\".","sw.rocket":"Un cohete no sale de la plataforma tan rápido: sus motores empujan durante muchos minutos y primero llegan a la órbita.","sw.moonLess":"Eso es unas {x} veces menos que la de la Tierra, así que un cohete pequeño podría subir de nuevo a los astronautas.","sw.moonSmall":"Una velocidad de escape menor significa que un cohete más pequeño puede escapar.","sw.leoLow":"Tan bajo, el aire lo frenaría enseguida: es solo un \"¿y si…?\".","sw.leoHigh":"Las órbitas más altas son más lentas y duran más.","sw.gas":"Aquí las moléculas de nitrógeno (aire) se mueven a unos {vn} m/s; la velocidad de escape es {k} veces eso. Un mundo retiene un gas solo si es más de unas 6 veces, así que: <b>{keep}</b>.","sw.tryGas":"Pruébalo: sube el deslizador de masa hasta que \"6 × velocidad del nitrógeno\" quede por debajo de la barra de velocidad de escape.","sw.tryH":"Pruébalo: sube la altura de la órbita h y mira cómo se encoge la barra de velocidad orbital mientras crece el tiempo de una vuelta.",
  "name":"Velocidad de escape y velocidad orbital",
  "fsub":"la velocidad de escape vₑ permite dejar para siempre un planeta de masa M y radio R; la velocidad orbital vₒ lo mantiene girando a una altura h; G = 6,67 × 10⁻¹¹ N·m²/kg²",
  "idea":"Si lanzas algo de lado con suficiente rapidez, cae alrededor del planeta sin tocarlo: eso es una órbita. Lánzalo √2 veces más rápido y la gravedad ya no puede traerlo de vuelta: es la velocidad de escape. Ninguna depende de la masa del objeto.",
  "p.M":"masa del planeta M","p.R":"radio del planeta R","p.h":"altura de la órbita h","p.T":"temperatura de la superficie T",
  "ex.rocket":"🚀 Lanzamiento de un cohete desde la Tierra","ex.moon":"🌙 Módulo que regresa de la Luna","ex.leo":"🛰️ Satélite en órbita baja","ex.noair":"🌑 Por qué la Luna no tiene aire",
  "v.ve":"velocidad de escape vₑ","v.vo":"velocidad orbital a la altura h","v.per":"tiempo de una vuelta","v.g":"gravedad en la superficie g","v.vn":"velocidad cuadrática media del nitrógeno a T","v.air":"¿puede retener una atmósfera de nitrógeno?",
  "u.min":"min","u.hr":"h","u.day":"días",
  "t1":"Desde la superficie un cuerpo necesita {ve} km/s para escapar para siempre (sin contar el aire). Para girar a {h} km de altura le bastan {vo} km/s.",
  "t2":"Cerca de la superficie vₑ = √2 × vₒ: {vs} × 1,414 = {ve} km/s. Un cohete pesado y una piedra pequeña necesitan la misma velocidad de escape.",
  "t3":"Pregunta: ¿por qué casi todos los cohetes se lanzan hacia el este y desde sitios cerca del ecuador? (La Tierra al girar ya regala hasta 0,46 km/s.)",
  "t4.rocket":"Un cohete no sale de la plataforma a {ve} km/s: sus motores empujan durante muchos minutos y primero llega a la órbita. Una misión a Marte necesita al final una velocidad cercana a la de escape.",
  "t4.moon":"La velocidad de escape de la Luna es solo {ve} km/s, unas {f} veces menor que la de la Tierra. Por eso una pequeña etapa de ascenso pudo devolver a los astronautas a su nave en órbita.",
  "t4.leo":"A {h} km una vuelta tarda {per}, así que una nave como la estación espacial da unas {n} vueltas a la Tierra al día. Las órbitas más altas son más lentas y tardan más.",
  "t4.noair":"Aquí las moléculas de nitrógeno van a vᵣₘₛ ≈ {vn} m/s, y la velocidad de escape es solo {k} veces eso. Un cuerpo retiene un gas miles de millones de años solo si vₑ supera unas 6 × vᵣₘₛ. Resultado: {air}.",
  "q1":"En la pizarra: un planeta tiene masa {M} × 10²⁴ kg y radio {R} km. Halla su velocidad de escape. (G = 6,67 × 10⁻¹¹ N·m²/kg²)",
  "q2":"En un planeta g = {g} m/s² y el radio es {R} km. Halla la velocidad de escape con vₑ = √(2gR).",
  "q3":"Un planeta tiene el mismo radio que otro pero {k} veces su masa. La velocidad de escape del otro es {v} km/s. Halla la de este planeta.",
  "s3":"vₑ = √(2GM ÷ R): con el mismo R, vₑ ∝ √M",
  "q4":"La velocidad de escape desde la superficie de un planeta es {v} km/s. Halla la velocidad de un satélite que gira justo sobre la superficie.",
  "s4":"vₑ = √2 × vₒ, así que vₒ = vₑ ÷ √2",
  "und.body":"planeta → M = {M} × 10²⁴ kg",
  "c.keep":"sí, lo retiene","c.lose":"no, el gas se escapa",
  "c.vo":"velocidad orbital","c.ve":"velocidad de escape","c.n2":"6 × velocidad del nitrógeno","c.h2":"6 × velocidad del hidrógeno","c.bars":"velocidades comparadas (km/s)",
  "c.ex.rocket":"saliendo de la Tierra","c.ex.moon":"saliendo de la Luna","c.ex.leo":"satélite en órbita","c.ex.noair":"gas en la Luna"
 },
 hi:{
   "sw.bEarth":"पृथ्वी","sw.bMoon":"चंद्रमा","sw.bWorld":"एक ऐसा संसार जिसका द्रव्यमान पृथ्वी का {m} गुना और त्रिज्या {r} गुना ({R} km) है","sw.in_rocket":"एक रॉकेट {body} को छोड़ना चाहता है।","sw.in_moon":"एक लैंडर {body} से वापस ऊपर उड़ना चाहता है।","sw.in_leo":"एक उपग्रह {body} के चारों ओर {h} km की ऊँचाई पर घूमता है।","sw.in_noair":"गैस के अणु {body} की सतह पर हैं, {T} K पर (केल्विन: परम शून्य से गिनी गई डिग्री)।","sw.noteE":"(द्रव्यमान स्लाइडर 10²⁴ kg में गिनता है: 1 के बाद 24 शून्य जितने किलोग्राम। पृथ्वी: {M}, त्रिज्या 6,371 km।)","sw.noteM":"(द्रव्यमान स्लाइडर 10²⁴ kg में गिनता है: 1 के बाद 24 शून्य जितने किलोग्राम। चंद्रमा: {M}, पृथ्वी का लगभग 1/81, त्रिज्या 1,737 km।)","sw.noteX":"(द्रव्यमान स्लाइडर 10²⁴ kg में गिनता है: 1 के बाद 24 शून्य जितने किलोग्राम।)","sw.grav":"गुरुत्व हर चीज़ को वापस खींचता है। बगल की ओर काफ़ी तेज़ जाओ तो तुम संसार से टकराए बिना उसके <b>चारों ओर</b> गिरते रहते हो (कक्षा)। इससे लगभग 1.41 गुना और तेज़ जाओ तो तुम हमेशा के लिए <b>पलायन</b> कर जाते हो। ज़्यादा द्रव्यमान से वेग बढ़ते हैं; बड़ी त्रिज्या से घटते हैं।","sw.esc":"पृथ्वी का पलायन वेग {K} km/s है (हर सेकंड किलोमीटर)। यहाँ: {K} × √({m} ÷ {r}) {q} <b>{ve} km/s</b> (√ का अर्थ वर्गमूल)।","sw.circH":"ज़मीन के ठीक ऊपर घूमने के लिए {ve} ÷ 1.41 ≈ {vs} km/s चाहिए। {h} km की ऊँचाई पर {vo} km/s चाहिए, और एक चक्कर में {t} लगते हैं।","sw.circ0":"ज़मीन के ठीक ऊपर घूमने के लिए {ve} ÷ 1.41 ≈ {vs} km/s चाहिए, और एक चक्कर में {t} लगते हैं।","sw.dense":"इतना छोटा और भारी संसार किसी भी चट्टान से कहीं ज़्यादा घना होगा: यह बस एक \"अगर ऐसा हो तो\" है।","sw.rocket":"रॉकेट लॉन्च पैड से इतनी तेज़ी से नहीं निकलता: उसके इंजन कई मिनट तक धकेलते हैं और पहले कक्षा तक पहुँचते हैं।","sw.moonLess":"यह पृथ्वी के पलायन वेग से लगभग {x} गुना कम है, इसलिए एक छोटा रॉकेट अंतरिक्ष यात्रियों को वापस ऊपर ले जा सकता है।","sw.moonSmall":"कम पलायन वेग का अर्थ है कि छोटा रॉकेट भी निकल सकता है।","sw.leoLow":"इतना नीचे हवा उसे जल्दी धीमा कर देगी: यह बस एक \"अगर ऐसा हो तो\" है।","sw.leoHigh":"ऊँची कक्षाएँ धीमी होती हैं और ज़्यादा समय लेती हैं।","sw.gas":"यहाँ नाइट्रोजन (हवा) के अणु लगभग {vn} m/s से चलते हैं; पलायन वेग उसका {k} गुना है। कोई संसार गैस तभी रोक पाता है जब यह लगभग 6 गुना से ज़्यादा हो, इसलिए: <b>{keep}</b>।","sw.tryGas":"करके देखो: द्रव्यमान स्लाइडर तब तक बढ़ाओ जब तक \"6 × नाइट्रोजन चाल\" पलायन-वेग पट्टी से नीचे न आ जाए।","sw.tryH":"करके देखो: कक्षा की ऊँचाई h बढ़ाओ और कक्षीय वेग की पट्टी घटते और एक चक्कर का समय बढ़ते देखो।",
  "name":"पलायन वेग और कक्षीय वेग",
  "fsub":"पलायन वेग vₑ से कोई पिंड M द्रव्यमान और R त्रिज्या वाले ग्रह को सदा के लिए छोड़ देता है; कक्षीय वेग vₒ उसे h ऊँचाई पर घुमाता रहता है; G = 6.67 × 10⁻¹¹ N·m²/kg²",
  "idea":"किसी चीज़ को पर्याप्त तेज़ी से बगल की ओर फेंकें तो वह ग्रह से टकराए बिना उसके चारों ओर गिरती रहती है: यही कक्षा है। उससे √2 गुना तेज़ फेंकें तो गुरुत्व उसे कभी वापस नहीं खींच पाता: यही पलायन वेग है। दोनों वस्तु के द्रव्यमान पर निर्भर नहीं करते।",
  "p.M":"ग्रह का द्रव्यमान M","p.R":"ग्रह की त्रिज्या R","p.h":"कक्षा की ऊँचाई h","p.T":"सतह का ताप T",
  "ex.rocket":"🚀 पृथ्वी से रॉकेट प्रक्षेपण","ex.moon":"🌙 चंद्रमा से लौटता यान","ex.leo":"🛰️ निचली कक्षा में उपग्रह","ex.noair":"🌑 चंद्रमा पर वायु क्यों नहीं",
  "v.ve":"पलायन वेग vₑ","v.vo":"h ऊँचाई पर कक्षीय वेग","v.per":"एक चक्कर का समय","v.g":"सतह पर गुरुत्वीय त्वरण g","v.vn":"T पर नाइट्रोजन की वर्ग माध्य मूल चाल","v.air":"क्या नाइट्रोजन का वायुमंडल टिकेगा?",
  "u.min":"मिनट","u.hr":"घंटे","u.day":"दिन",
  "t1":"सतह से किसी पिंड को सदा के लिए निकलने हेतु {ve} km/s चाहिए (वायु का घर्षण छोड़कर)। {h} km ऊँचाई पर चक्कर लगाने के लिए केवल {vo} km/s चाहिए।",
  "t2":"सतह के पास vₑ = √2 × vₒ: {vs} × 1.414 = {ve} km/s। भारी रॉकेट और छोटे पत्थर, दोनों को एक ही पलायन वेग चाहिए।",
  "t3":"पूछिए: अधिकतर रॉकेट पूर्व दिशा में और भूमध्य रेखा के पास से क्यों छोड़े जाते हैं? (घूमती पृथ्वी मुफ़्त में 0.46 km/s तक दे देती है।)",
  "t4.rocket":"रॉकेट प्रक्षेपण स्थल से {ve} km/s पर नहीं निकलता: उसके इंजन कई मिनट धक्का देते हैं और वह पहले कक्षा में पहुँचता है। मंगल अभियान को अंत में लगभग पलायन वेग चाहिए।",
  "t4.moon":"चंद्रमा का पलायन वेग केवल {ve} km/s है, पृथ्वी से लगभग {f} गुना कम। इसीलिए एक छोटा आरोहण यान अंतरिक्ष यात्रियों को कक्षा में घूमते यान तक वापस ले जा सका।",
  "t4.leo":"{h} km पर एक चक्कर में {per} लगते हैं, इसलिए अंतरिक्ष स्टेशन जैसा यान दिन में लगभग {n} बार पृथ्वी की परिक्रमा करता है। ऊँची कक्षाएँ धीमी होती हैं और अधिक समय लेती हैं।",
  "t4.noair":"यहाँ नाइट्रोजन अणु vᵣₘₛ ≈ {vn} m/s से चलते हैं और पलायन वेग उसका केवल {k} गुना है। कोई पिंड गैस को अरबों वर्ष तभी रोकता है जब vₑ लगभग 6 × vᵣₘₛ से अधिक हो। निष्कर्ष: {air}।",
  "q1":"बोर्ड पर: एक ग्रह का द्रव्यमान {M} × 10²⁴ kg और त्रिज्या {R} km है। उसका पलायन वेग ज्ञात करें। (G = 6.67 × 10⁻¹¹ N·m²/kg²)",
  "q2":"किसी ग्रह पर g = {g} m/s² और त्रिज्या {R} km है। vₑ = √(2gR) से पलायन वेग ज्ञात करें।",
  "q3":"एक ग्रह की त्रिज्या दूसरे के बराबर है पर द्रव्यमान {k} गुना है। दूसरे ग्रह का पलायन वेग {v} km/s है। इस ग्रह का पलायन वेग ज्ञात करें।",
  "s3":"vₑ = √(2GM ÷ R): R समान हो तो vₑ ∝ √M",
  "q4":"किसी ग्रह की सतह से पलायन वेग {v} km/s है। सतह के ठीक ऊपर घूमते उपग्रह की चाल ज्ञात करें।",
  "s4":"vₑ = √2 × vₒ, इसलिए vₒ = vₑ ÷ √2",
  "und.body":"ग्रह → M = {M} × 10²⁴ kg",
  "c.keep":"हाँ, टिकेगा","c.lose":"नहीं, गैस निकल जाती है",
  "c.vo":"कक्षीय वेग","c.ve":"पलायन वेग","c.n2":"6 × नाइट्रोजन चाल","c.h2":"6 × हाइड्रोजन चाल","c.bars":"वेगों की तुलना (km/s)",
  "c.ex.rocket":"पृथ्वी छोड़ते हुए","c.ex.moon":"चंद्रमा छोड़ते हुए","c.ex.leo":"कक्षा में उपग्रह","c.ex.noair":"चंद्रमा पर गैस"
 },
 te:{
   "sw.bEarth":"భూమి","sw.bMoon":"చంద్రుడు","sw.bWorld":"భూమి ద్రవ్యరాశికి {m} రెట్లు, వ్యాసార్థానికి {r} రెట్లు ({R} km) ఉన్న ఒక లోకం","sw.in_rocket":"ఒక రాకెట్ ఈ లోకాన్ని వదిలి వెళ్లాలనుకుంటోంది: {body}.","sw.in_moon":"ఒక ల్యాండర్ తిరిగి పైకి ఎగరాలనుకుంటోంది, బయలుదేరే చోటు: {body}.","sw.in_leo":"ఒక ఉపగ్రహం {h} km ఎత్తులో తిరుగుతోంది, చుట్టూ తిరిగేది: {body}.","sw.in_noair":"వాయు అణువులు ఉపరితలం మీద ఉన్నాయి: {body}; ఉష్ణోగ్రత {T} K (కెల్విన్: పరమ శూన్యం నుంచి లెక్కించిన డిగ్రీలు).","sw.noteE":"(ద్రవ్యరాశి స్లైడర్ 10²⁴ kg లలో లెక్కిస్తుంది: 1 తర్వాత 24 సున్నాలు అన్ని కిలోగ్రాములు. భూమి: {M}, వ్యాసార్థం 6,371 km.)","sw.noteM":"(ద్రవ్యరాశి స్లైడర్ 10²⁴ kg లలో లెక్కిస్తుంది: 1 తర్వాత 24 సున్నాలు అన్ని కిలోగ్రాములు. చంద్రుడు: {M}, భూమిలో సుమారు 1/81, వ్యాసార్థం 1,737 km.)","sw.noteX":"(ద్రవ్యరాశి స్లైడర్ 10²⁴ kg లలో లెక్కిస్తుంది: 1 తర్వాత 24 సున్నాలు అన్ని కిలోగ్రాములు.)","sw.grav":"గురుత్వం ప్రతిదాన్నీ వెనక్కి లాగుతుంది. పక్కకు తగినంత వేగంగా వెళ్తే, లోకాన్ని ఢీకొట్టకుండా దాని <b>చుట్టూ</b> పడుతూనే ఉంటావు (కక్ష్య). ఇంకా సుమారు 1.41 రెట్లు వేగంగా వెళ్తే శాశ్వతంగా <b>తప్పించుకుంటావు</b>. ద్రవ్యరాశి ఎక్కువైతే వేగాలు ఎక్కువ; వ్యాసార్థం పెద్దదైతే వేగాలు తక్కువ.","sw.esc":"భూమి పలాయన వేగం {K} km/s (ప్రతి సెకనుకు కిలోమీటర్లు). ఇక్కడ: {K} × √({m} ÷ {r}) {q} <b>{ve} km/s</b> (√ అంటే వర్గమూలం).","sw.circH":"నేలకు కొంచెం పైన తిరగడానికి {ve} ÷ 1.41 ≈ {vs} km/s కావాలి. {h} km ఎత్తులో {vo} km/s కావాలి, ఒక చుట్టుకు పట్టే సమయం {t}.","sw.circ0":"నేలకు కొంచెం పైన తిరగడానికి {ve} ÷ 1.41 ≈ {vs} km/s కావాలి, ఒక చుట్టుకు పట్టే సమయం {t}.","sw.dense":"ఇంత చిన్నదైన, బరువైన లోకం ఏ రాయి కంటే అయినా చాలా ఎక్కువ సాంద్రంగా ఉంటుంది: ఇది కేవలం \"ఇలా అయితే\" అనే ఊహ.","sw.rocket":"రాకెట్ లాంచ్ ప్యాడ్ నుంచి అంత వేగంగా బయలుదేరదు: దాని ఇంజన్లు చాలా నిమిషాలు నెడతాయి, ముందు కక్ష్యను చేరతాయి.","sw.moonLess":"ఇది భూమి పలాయన వేగం కంటే సుమారు {x} రెట్లు తక్కువ, కాబట్టి చిన్న రాకెట్ కూడా వ్యోమగాములను తిరిగి పైకి తీసుకెళ్లగలదు.","sw.moonSmall":"పలాయన వేగం తక్కువ అంటే చిన్న రాకెట్ కూడా తప్పించుకోగలదు.","sw.leoLow":"ఇంత కిందుగా ఉంటే గాలి దాన్ని త్వరగా నెమ్మదింపజేస్తుంది: ఇది కేవలం \"ఇలా అయితే\" అనే ఊహ.","sw.leoHigh":"ఎత్తైన కక్ష్యలు నెమ్మదిగా ఉంటాయి, ఎక్కువ సమయం తీసుకుంటాయి.","sw.gas":"ఇక్కడ నైట్రోజన్ (గాలి) అణువులు సుమారు {vn} m/s వేగంతో కదులుతాయి; పలాయన వేగం దానికి {k} రెట్లు. అది సుమారు 6 రెట్ల కంటే ఎక్కువ అయితేనే లోకం వాయువును నిలుపుకుంటుంది, కాబట్టి: <b>{keep}</b>.","sw.tryGas":"ప్రయత్నించు: \"6 × నైట్రోజన్ వడి\" పలాయన వేగ పట్టీ కంటే కిందకు వచ్చేవరకు ద్రవ్యరాశి స్లైడర్ పెంచు.","sw.tryH":"ప్రయత్నించు: కక్ష్య ఎత్తు h పెంచి, కక్ష్య వేగం పట్టీ తగ్గడం, ఒక చుట్టు సమయం పెరగడం చూడు.",
  "name":"పలాయన వేగం, కక్ష్య వేగం",
  "fsub":"పలాయన వేగం vₑ తో ఒక వస్తువు M ద్రవ్యరాశి, R వ్యాసార్థం గల గ్రహాన్ని శాశ్వతంగా వదిలిపోతుంది; కక్ష్య వేగం vₒ దాన్ని h ఎత్తులో తిరుగుతూ ఉంచుతుంది; G = 6.67 × 10⁻¹¹ N·m²/kg²",
  "idea":"ఏదైనా వస్తువును తగినంత వేగంగా పక్కకు విసిరితే అది గ్రహాన్ని తాకకుండా దాని చుట్టూ పడుతూనే ఉంటుంది: అదే కక్ష్య. దానికంటే √2 రెట్లు వేగంగా విసిరితే గురుత్వం దాన్ని ఎప్పటికీ వెనక్కి లాగలేదు: అదే పలాయన వేగం. రెండూ వస్తువు ద్రవ్యరాశిపై ఆధారపడవు.",
  "p.M":"గ్రహ ద్రవ్యరాశి M","p.R":"గ్రహ వ్యాసార్థం R","p.h":"కక్ష్య ఎత్తు h","p.T":"ఉపరితల ఉష్ణోగ్రత T",
  "ex.rocket":"🚀 భూమి నుండి రాకెట్ ప్రయోగం","ex.moon":"🌙 చంద్రుని నుండి తిరిగివచ్చే వాహనం","ex.leo":"🛰️ దిగువ కక్ష్యలో ఉపగ్రహం","ex.noair":"🌑 చంద్రునిపై గాలి ఎందుకు లేదు",
  "v.ve":"పలాయన వేగం vₑ","v.vo":"h ఎత్తులో కక్ష్య వేగం","v.per":"ఒక పరిభ్రమణ కాలం","v.g":"ఉపరితలంపై గురుత్వ త్వరణం g","v.vn":"T వద్ద నైట్రోజన్ వర్గ మధ్యమ మూల వడి","v.air":"నైట్రోజన్ వాతావరణం నిలుస్తుందా?",
  "u.min":"నిమిషాలు","u.hr":"గంటలు","u.day":"రోజులు",
  "t1":"ఉపరితలం నుండి శాశ్వతంగా తప్పించుకోవడానికి {ve} km/s కావాలి (గాలి ఘర్షణ వదిలేస్తే). {h} km ఎత్తులో తిరగడానికి కేవలం {vo} km/s చాలు.",
  "t2":"ఉపరితలం దగ్గర vₑ = √2 × vₒ: {vs} × 1.414 = {ve} km/s. బరువైన రాకెట్‌కు, చిన్న రాయికి ఒకే పలాయన వేగం కావాలి.",
  "t3":"అడగండి: చాలా రాకెట్లను తూర్పు దిశగా, భూమధ్య రేఖకు దగ్గరి ప్రదేశాల నుండి ఎందుకు ప్రయోగిస్తారు? (తిరిగే భూమి 0.46 km/s వరకు ఉచితంగా ఇస్తుంది.)",
  "t4.rocket":"రాకెట్ ప్రయోగ వేదిక నుండి {ve} km/s తో బయలుదేరదు: దాని ఇంజిన్లు చాలా నిమిషాలు నెడతాయి, మొదట అది కక్ష్య చేరుతుంది. అంగారక యాత్రకు చివరికి దాదాపు పలాయన వేగం కావాలి.",
  "t4.moon":"చంద్రుని పలాయన వేగం కేవలం {ve} km/s, భూమి కంటే సుమారు {f} రెట్లు తక్కువ. అందుకే చిన్న ఆరోహణ వాహనం వ్యోమగాములను కక్ష్యలోని నౌకకు తిరిగి చేర్చగలిగింది.",
  "t4.leo":"{h} km వద్ద ఒక పరిభ్రమణానికి {per} పడుతుంది, కాబట్టి అంతరిక్ష కేంద్రం లాంటి నౌక రోజుకు సుమారు {n} సార్లు భూమి చుట్టూ తిరుగుతుంది. ఎత్తైన కక్ష్యలు నెమ్మదిగా, ఎక్కువ కాలం తీసుకుంటాయి.",
  "t4.noair":"ఇక్కడ నైట్రోజన్ అణువులు vᵣₘₛ ≈ {vn} m/s తో కదులుతాయి, పలాయన వేగం దానికి కేవలం {k} రెట్లు. vₑ సుమారు 6 × vᵣₘₛ కంటే ఎక్కువైతేనే వస్తువు వాయువును కోట్ల సంవత్సరాలు నిలుపుకుంటుంది. ఫలితం: {air}.",
  "q1":"బోర్డుపై: ఒక గ్రహ ద్రవ్యరాశి {M} × 10²⁴ kg, వ్యాసార్థం {R} km. దాని పలాయన వేగం కనుగొనండి. (G = 6.67 × 10⁻¹¹ N·m²/kg²)",
  "q2":"ఒక గ్రహంపై g = {g} m/s², వ్యాసార్థం {R} km. vₑ = √(2gR) తో పలాయన వేగం కనుగొనండి.",
  "q3":"ఒక గ్రహ వ్యాసార్థం మరొకదానికి సమానం, కానీ ద్రవ్యరాశి {k} రెట్లు. రెండవ గ్రహ పలాయన వేగం {v} km/s. ఈ గ్రహ పలాయన వేగం కనుగొనండి.",
  "s3":"vₑ = √(2GM ÷ R): R సమానమైతే vₑ ∝ √M",
  "q4":"ఒక గ్రహ ఉపరితలం నుండి పలాయన వేగం {v} km/s. ఉపరితలానికి కొంచెం పైన తిరిగే ఉపగ్రహ వేగం కనుగొనండి.",
  "s4":"vₑ = √2 × vₒ, కాబట్టి vₒ = vₑ ÷ √2",
  "und.body":"గ్రహం → M = {M} × 10²⁴ kg",
  "c.keep":"అవును, నిలుస్తుంది","c.lose":"లేదు, వాయువు తప్పించుకుంటుంది",
  "c.vo":"కక్ష్య వేగం","c.ve":"పలాయన వేగం","c.n2":"6 × నైట్రోజన్ వడి","c.h2":"6 × హైడ్రోజన్ వడి","c.bars":"వేగాల పోలిక (km/s)",
  "c.ex.rocket":"భూమిని వదులుతూ","c.ex.moon":"చంద్రుని వదులుతూ","c.ex.leo":"కక్ష్యలో ఉపగ్రహం","c.ex.noair":"చంద్రునిపై వాయువు"
 },
 ta:{
   "sw.bEarth":"பூமி","sw.bMoon":"நிலா","sw.bWorld":"பூமியின் நிறையைப் போல் {m} மடங்கும் ஆரத்தைப் போல் {r} மடங்கும் ({R} km) உள்ள ஓர் உலகம்","sw.in_rocket":"ஒரு ராக்கெட் இந்த உலகை விட்டுச் செல்ல விரும்புகிறது: {body}.","sw.in_moon":"ஒரு தரையிறங்கி மீண்டும் மேலே பறக்க விரும்புகிறது, புறப்படும் இடம்: {body}.","sw.in_leo":"ஒரு செயற்கைக்கோள் {h} km உயரத்தில் சுற்றுகிறது, சுற்றப்படுவது: {body}.","sw.in_noair":"வாயு மூலக்கூறுகள் மேற்பரப்பில் உள்ளன: {body}; வெப்பநிலை {T} K (கெல்வின்: தனிச்சுழியிலிருந்து எண்ணும் டிகிரிகள்).","sw.noteE":"(நிறை நழுவி 10²⁴ kg அலகில் எண்ணுகிறது: 1-க்குப் பின் 24 சுழிகள் அளவு கிலோகிராம். பூமி: {M}, ஆரம் 6,371 km.)","sw.noteM":"(நிறை நழுவி 10²⁴ kg அலகில் எண்ணுகிறது: 1-க்குப் பின் 24 சுழிகள் அளவு கிலோகிராம். நிலா: {M}, பூமியின் சுமார் 1/81, ஆரம் 1,737 km.)","sw.noteX":"(நிறை நழுவி 10²⁴ kg அலகில் எண்ணுகிறது: 1-க்குப் பின் 24 சுழிகள் அளவு கிலோகிராம்.)","sw.grav":"ஈர்ப்பு எல்லாவற்றையும் திரும்ப இழுக்கிறது. பக்கவாட்டில் போதுமான வேகத்தில் சென்றால், உலகின் மீது மோதாமல் அதைச் <b>சுற்றி</b> விழுந்துகொண்டே இருப்பாய் (சுற்றுப்பாதை). இன்னும் சுமார் 1.41 மடங்கு வேகமாகச் சென்றால் நிரந்தரமாக <b>விடுபடுவாய்</b>. நிறை அதிகமானால் வேகங்கள் அதிகம்; ஆரம் பெரிதானால் வேகங்கள் குறைவு.","sw.esc":"பூமியின் விடுபடு வேகம் {K} km/s (ஒவ்வொரு விநாடியும் கிலோமீட்டர்). இங்கே: {K} × √({m} ÷ {r}) {q} <b>{ve} km/s</b> (√ என்றால் வர்க்கமூலம்).","sw.circH":"தரைக்குச் சற்று மேலே சுற்ற {ve} ÷ 1.41 ≈ {vs} km/s வேண்டும். {h} km உயரத்தில் {vo} km/s வேண்டும், ஒரு சுற்றுக்கு ஆகும் நேரம் {t}.","sw.circ0":"தரைக்குச் சற்று மேலே சுற்ற {ve} ÷ 1.41 ≈ {vs} km/s வேண்டும், ஒரு சுற்றுக்கு ஆகும் நேரம் {t}.","sw.dense":"இவ்வளவு சிறிய, கனமான உலகம் எந்தப் பாறையையும்விட மிக அடர்த்தியாக இருக்கும்: இது வெறும் \"இப்படி நடந்தால்\" என்ற கற்பனை.","sw.rocket":"ராக்கெட் ஏவுதளத்திலிருந்து அவ்வளவு வேகமாகப் புறப்படுவதில்லை: அதன் இயந்திரங்கள் பல நிமிடங்கள் தள்ளி, முதலில் சுற்றுப்பாதையை அடைகின்றன.","sw.moonLess":"இது பூமியின் விடுபடு வேகத்தைவிடச் சுமார் {x} மடங்கு குறைவு, எனவே சிறிய ராக்கெட்டே விண்வெளி வீரர்களை மீண்டும் மேலே தூக்க முடியும்.","sw.moonSmall":"விடுபடு வேகம் குறைவு என்றால் சிறிய ராக்கெட்டும் தப்பிச் செல்ல முடியும்.","sw.leoLow":"இவ்வளவு தாழ்வில் காற்று அதை விரைவில் மெதுவாக்கும்: இது வெறும் \"இப்படி நடந்தால்\" என்ற கற்பனை.","sw.leoHigh":"உயரமான சுற்றுப்பாதைகள் மெதுவானவை, அதிக நேரம் எடுக்கும்.","sw.gas":"இங்கே நைட்ரஜன் (காற்று) மூலக்கூறுகள் சுமார் {vn} m/s வேகத்தில் நகர்கின்றன; விடுபடு வேகம் அதைப் போல் {k} மடங்கு. அது சுமார் 6 மடங்குக்கு மேல் இருந்தால் மட்டுமே உலகம் வாயுவைத் தக்கவைக்கும், எனவே: <b>{keep}</b>.","sw.tryGas":"முயன்று பார்: \"6 × நைட்ரஜன் வேகம்\" விடுபடு வேகப் பட்டைக்குக் கீழே வரும் வரை நிறை நழுவியை உயர்த்து.","sw.tryH":"முயன்று பார்: சுற்றுப்பாதை உயரம் h-ஐ உயர்த்தி, சுற்றுப்பாதை வேகப் பட்டை சுருங்குவதையும் ஒரு சுற்று நேரம் கூடுவதையும் பார்.",
  "name":"விடுபடு வேகமும் சுற்றுப்பாதை வேகமும்",
  "fsub":"விடுபடு வேகம் vₑ இல் ஒரு பொருள் M நிறையும் R ஆரமும் உள்ள கோளை நிரந்தரமாக விட்டுச் செல்லும்; சுற்றுப்பாதை வேகம் vₒ அதை h உயரத்தில் சுற்ற வைக்கும்; G = 6.67 × 10⁻¹¹ N·m²/kg²",
  "idea":"ஒரு பொருளைப் போதுமான வேகத்தில் பக்கவாட்டில் எறிந்தால் அது கோளைத் தொடாமல் அதைச் சுற்றி விழுந்துகொண்டே இருக்கும்: அதுவே சுற்றுப்பாதை. அதைவிட √2 மடங்கு வேகமாக எறிந்தால் ஈர்ப்பு அதை ஒருபோதும் திரும்ப இழுக்காது: அதுவே விடுபடு வேகம். இரண்டும் பொருளின் நிறையைச் சார்ந்தவை அல்ல.",
  "p.M":"கோளின் நிறை M","p.R":"கோளின் ஆரம் R","p.h":"சுற்றுப்பாதையின் உயரம் h","p.T":"மேற்பரப்பு வெப்பநிலை T",
  "ex.rocket":"🚀 புவியிலிருந்து ஏவூர்தி ஏவுதல்","ex.moon":"🌙 சந்திரனிலிருந்து திரும்பும் கலம்","ex.leo":"🛰️ தாழ் சுற்றுப்பாதையில் செயற்கைக்கோள்","ex.noair":"🌑 சந்திரனில் ஏன் காற்று இல்லை",
  "v.ve":"விடுபடு வேகம் vₑ","v.vo":"h உயரத்தில் சுற்றுப்பாதை வேகம்","v.per":"ஒரு சுற்றுக்கான நேரம்","v.g":"மேற்பரப்பில் ஈர்ப்பு முடுக்கம் g","v.vn":"T இல் நைட்ரஜனின் சராசரி இருமடி மூல வேகம்","v.air":"நைட்ரஜன் வளிமண்டலம் நிலைக்குமா?",
  "u.min":"நிமிடம்","u.hr":"மணி","u.day":"நாள்",
  "t1":"மேற்பரப்பிலிருந்து நிரந்தரமாக விடுபட {ve} km/s தேவை (காற்றின் உராய்வைத் தவிர்த்து). {h} km உயரத்தில் சுற்ற {vo} km/s போதும்.",
  "t2":"மேற்பரப்பின் அருகில் vₑ = √2 × vₒ: {vs} × 1.414 = {ve} km/s. கனமான ஏவூர்திக்கும் சிறு கல்லுக்கும் ஒரே விடுபடு வேகம் தேவை.",
  "t3":"கேளுங்கள்: பெரும்பாலான ஏவூர்திகள் ஏன் கிழக்கு நோக்கி, நிலநடுக்கோட்டுக்கு அருகிலிருந்து ஏவப்படுகின்றன? (சுழலும் புவி 0.46 km/s வரை இலவசமாகத் தருகிறது.)",
  "t4.rocket":"ஏவூர்தி ஏவுதளத்திலிருந்து {ve} km/s இல் கிளம்புவதில்லை: அதன் எஞ்சின்கள் பல நிமிடங்கள் தள்ளுகின்றன, முதலில் அது சுற்றுப்பாதையை அடைகிறது. செவ்வாய்ப் பயணத்துக்கு இறுதியில் ஏறக்குறைய விடுபடு வேகம் தேவை.",
  "t4.moon":"சந்திரனின் விடுபடு வேகம் {ve} km/s மட்டுமே, புவியைவிட சுமார் {f} மடங்கு குறைவு. அதனால்தான் ஒரு சிறிய ஏற்றக் கலம் விண்வெளி வீரர்களைச் சுற்றும் கலத்துக்குத் திரும்பக் கொண்டு சென்றது.",
  "t4.leo":"{h} km உயரத்தில் ஒரு சுற்றுக்கு {per} ஆகிறது; எனவே விண்வெளி நிலையம் போன்ற கலம் நாளுக்கு சுமார் {n} முறை புவியைச் சுற்றுகிறது. உயரமான சுற்றுப்பாதைகள் மெதுவானவை, அதிக நேரம் எடுக்கும்.",
  "t4.noair":"இங்கு நைட்ரஜன் மூலக்கூறுகள் vᵣₘₛ ≈ {vn} m/s வேகத்தில் இயங்குகின்றன; விடுபடு வேகம் அதன் {k} மடங்கு மட்டுமே. vₑ சுமார் 6 × vᵣₘₛ ஐ விட அதிகமானால் மட்டுமே ஒரு பொருள் வாயுவைக் கோடிக்கணக்கான ஆண்டுகள் தக்கவைக்கும். முடிவு: {air}.",
  "q1":"பலகையில்: ஒரு கோளின் நிறை {M} × 10²⁴ kg, ஆரம் {R} km. அதன் விடுபடு வேகத்தைக் காண்க. (G = 6.67 × 10⁻¹¹ N·m²/kg²)",
  "q2":"ஒரு கோளில் g = {g} m/s², ஆரம் {R} km. vₑ = √(2gR) மூலம் விடுபடு வேகத்தைக் காண்க.",
  "q3":"ஒரு கோளின் ஆரம் மற்றொன்றுக்குச் சமம், ஆனால் நிறை {k} மடங்கு. மற்றக் கோளின் விடுபடு வேகம் {v} km/s. இக்கோளின் விடுபடு வேகத்தைக் காண்க.",
  "s3":"vₑ = √(2GM ÷ R): R சமமெனில் vₑ ∝ √M",
  "q4":"ஒரு கோளின் மேற்பரப்பிலிருந்து விடுபடு வேகம் {v} km/s. மேற்பரப்புக்குச் சற்று மேலே சுற்றும் செயற்கைக்கோளின் வேகத்தைக் காண்க.",
  "s4":"vₑ = √2 × vₒ, எனவே vₒ = vₑ ÷ √2",
  "und.body":"கோள் → M = {M} × 10²⁴ kg",
  "c.keep":"ஆம், நிலைக்கும்","c.lose":"இல்லை, வாயு தப்பிவிடும்",
  "c.vo":"சுற்றுப்பாதை வேகம்","c.ve":"விடுபடு வேகம்","c.n2":"6 × நைட்ரஜன் வேகம்","c.h2":"6 × ஹைட்ரஜன் வேகம்","c.bars":"வேக ஒப்பீடு (km/s)",
  "c.ex.rocket":"புவியை விட்டு","c.ex.moon":"சந்திரனை விட்டு","c.ex.leo":"சுற்றும் செயற்கைக்கோள்","c.ex.noair":"சந்திரனில் வாயு"
 },
 kn:{
   "sw.bEarth":"ಭೂಮಿ","sw.bMoon":"ಚಂದ್ರ","sw.bWorld":"ಭೂಮಿಯ ರಾಶಿಯ {m} ಪಟ್ಟು ಮತ್ತು ತ್ರಿಜ್ಯದ {r} ಪಟ್ಟು ({R} km) ಇರುವ ಒಂದು ಲೋಕ","sw.in_rocket":"ಒಂದು ರಾಕೆಟ್ ಈ ಲೋಕವನ್ನು ಬಿಟ್ಟು ಹೋಗಲು ಬಯಸುತ್ತದೆ: {body}.","sw.in_moon":"ಒಂದು ಲ್ಯಾಂಡರ್ ಮತ್ತೆ ಮೇಲೆ ಹಾರಲು ಬಯಸುತ್ತದೆ, ಹೊರಡುವ ಸ್ಥಳ: {body}.","sw.in_leo":"ಒಂದು ಉಪಗ್ರಹ {h} km ಎತ್ತರದಲ್ಲಿ ಸುತ್ತುತ್ತಿದೆ, ಸುತ್ತುವುದು ಇದರ ಸುತ್ತ: {body}.","sw.in_noair":"ಅನಿಲ ಅಣುಗಳು ಮೇಲ್ಮೈಯಲ್ಲಿವೆ: {body}; ತಾಪಮಾನ {T} K (ಕೆಲ್ವಿನ್: ಪರಮ ಶೂನ್ಯದಿಂದ ಎಣಿಸಿದ ಡಿಗ್ರಿಗಳು).","sw.noteE":"(ರಾಶಿ ಸ್ಲೈಡರ್ 10²⁴ kg ಘಟಕದಲ್ಲಿ ಎಣಿಸುತ್ತದೆ: 1 ರ ನಂತರ 24 ಸೊನ್ನೆಗಳಷ್ಟು ಕಿಲೋಗ್ರಾಂ. ಭೂಮಿ: {M}, ತ್ರಿಜ್ಯ 6,371 km.)","sw.noteM":"(ರಾಶಿ ಸ್ಲೈಡರ್ 10²⁴ kg ಘಟಕದಲ್ಲಿ ಎಣಿಸುತ್ತದೆ: 1 ರ ನಂತರ 24 ಸೊನ್ನೆಗಳಷ್ಟು ಕಿಲೋಗ್ರಾಂ. ಚಂದ್ರ: {M}, ಭೂಮಿಯ ಸುಮಾರು 1/81, ತ್ರಿಜ್ಯ 1,737 km.)","sw.noteX":"(ರಾಶಿ ಸ್ಲೈಡರ್ 10²⁴ kg ಘಟಕದಲ್ಲಿ ಎಣಿಸುತ್ತದೆ: 1 ರ ನಂತರ 24 ಸೊನ್ನೆಗಳಷ್ಟು ಕಿಲೋಗ್ರಾಂ.)","sw.grav":"ಗುರುತ್ವ ಎಲ್ಲವನ್ನೂ ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ. ಪಕ್ಕಕ್ಕೆ ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ಹೋದರೆ, ಲೋಕಕ್ಕೆ ಢಿಕ್ಕಿ ಹೊಡೆಯದೆ ಅದರ <b>ಸುತ್ತ</b> ಬೀಳುತ್ತಲೇ ಇರುತ್ತೀಯ (ಕಕ್ಷೆ). ಇನ್ನೂ ಸುಮಾರು 1.41 ಪಟ್ಟು ವೇಗವಾಗಿ ಹೋದರೆ ಶಾಶ್ವತವಾಗಿ <b>ಪಲಾಯನ</b> ಮಾಡುತ್ತೀಯ. ರಾಶಿ ಹೆಚ್ಚಾದರೆ ವೇಗಗಳು ಹೆಚ್ಚು; ತ್ರಿಜ್ಯ ದೊಡ್ಡದಾದರೆ ವೇಗಗಳು ಕಡಿಮೆ.","sw.esc":"ಭೂಮಿಯ ಪಲಾಯನ ವೇಗ {K} km/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಕಿಲೋಮೀಟರ್). ಇಲ್ಲಿ: {K} × √({m} ÷ {r}) {q} <b>{ve} km/s</b> (√ ಎಂದರೆ ವರ್ಗಮೂಲ).","sw.circH":"ನೆಲದ ಸ್ವಲ್ಪ ಮೇಲೆ ಸುತ್ತಲು {ve} ÷ 1.41 ≈ {vs} km/s ಬೇಕು. {h} km ಎತ್ತರದಲ್ಲಿ {vo} km/s ಬೇಕು, ಒಂದು ಸುತ್ತಿಗೆ ಹಿಡಿಯುವ ಸಮಯ {t}.","sw.circ0":"ನೆಲದ ಸ್ವಲ್ಪ ಮೇಲೆ ಸುತ್ತಲು {ve} ÷ 1.41 ≈ {vs} km/s ಬೇಕು, ಒಂದು ಸುತ್ತಿಗೆ ಹಿಡಿಯುವ ಸಮಯ {t}.","sw.dense":"ಇಷ್ಟು ಚಿಕ್ಕ ಮತ್ತು ಭಾರವಾದ ಲೋಕ ಯಾವುದೇ ಬಂಡೆಗಿಂತ ತುಂಬಾ ಹೆಚ್ಚು ಸಾಂದ್ರವಾಗಿರುತ್ತದೆ: ಇದು ಕೇವಲ \"ಹೀಗಾದರೆ\" ಎಂಬ ಊಹೆ.","sw.rocket":"ರಾಕೆಟ್ ಉಡಾವಣಾ ವೇದಿಕೆಯಿಂದ ಅಷ್ಟು ವೇಗವಾಗಿ ಹೊರಡುವುದಿಲ್ಲ: ಅದರ ಎಂಜಿನ್‌ಗಳು ಹಲವು ನಿಮಿಷ ತಳ್ಳಿ, ಮೊದಲು ಕಕ್ಷೆಯನ್ನು ತಲುಪುತ್ತವೆ.","sw.moonLess":"ಇದು ಭೂಮಿಯ ಪಲಾಯನ ವೇಗಕ್ಕಿಂತ ಸುಮಾರು {x} ಪಟ್ಟು ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಸಣ್ಣ ರಾಕೆಟ್ ಕೂಡ ಗಗನಯಾತ್ರಿಗಳನ್ನು ಮತ್ತೆ ಮೇಲೆ ಎತ್ತಬಲ್ಲದು.","sw.moonSmall":"ಪಲಾಯನ ವೇಗ ಕಡಿಮೆ ಎಂದರೆ ಸಣ್ಣ ರಾಕೆಟ್ ಕೂಡ ತಪ್ಪಿಸಿಕೊಳ್ಳಬಲ್ಲದು.","sw.leoLow":"ಇಷ್ಟು ಕೆಳಗೆ ಗಾಳಿ ಅದನ್ನು ಬೇಗನೆ ನಿಧಾನಗೊಳಿಸುತ್ತದೆ: ಇದು ಕೇವಲ \"ಹೀಗಾದರೆ\" ಎಂಬ ಊಹೆ.","sw.leoHigh":"ಎತ್ತರದ ಕಕ್ಷೆಗಳು ನಿಧಾನ ಮತ್ತು ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.","sw.gas":"ಇಲ್ಲಿ ಸಾರಜನಕ (ಗಾಳಿ) ಅಣುಗಳು ಸುಮಾರು {vn} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ; ಪಲಾಯನ ವೇಗ ಅದರ {k} ಪಟ್ಟು. ಅದು ಸುಮಾರು 6 ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚಾದರೆ ಮಾತ್ರ ಲೋಕ ಅನಿಲವನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ: <b>{keep}</b>.","sw.tryGas":"ಪ್ರಯತ್ನಿಸು: \"6 × ಸಾರಜನಕ ವೇಗ\" ಪಲಾಯನ ವೇಗದ ಪಟ್ಟಿಗಿಂತ ಕೆಳಗೆ ಬರುವವರೆಗೆ ರಾಶಿ ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸು.","sw.tryH":"ಪ್ರಯತ್ನಿಸು: ಕಕ್ಷೆಯ ಎತ್ತರ h ಹೆಚ್ಚಿಸಿ, ಕಕ್ಷೀಯ ವೇಗದ ಪಟ್ಟಿ ಕುಗ್ಗುವುದನ್ನು ಮತ್ತು ಒಂದು ಸುತ್ತಿನ ಸಮಯ ಹೆಚ್ಚುವುದನ್ನು ನೋಡು.",
  "name":"ಪಲಾಯನ ವೇಗ ಮತ್ತು ಕಕ್ಷೀಯ ವೇಗ",
  "fsub":"ಪಲಾಯನ ವೇಗ vₑ ಯಿಂದ ಒಂದು ಕಾಯ M ರಾಶಿ ಮತ್ತು R ತ್ರಿಜ್ಯದ ಗ್ರಹವನ್ನು ಶಾಶ್ವತವಾಗಿ ಬಿಟ್ಟುಹೋಗುತ್ತದೆ; ಕಕ್ಷೀಯ ವೇಗ vₒ ಅದನ್ನು h ಎತ್ತರದಲ್ಲಿ ಸುತ್ತುವಂತೆ ಇಡುತ್ತದೆ; G = 6.67 × 10⁻¹¹ N·m²/kg²",
  "idea":"ಯಾವುದನ್ನಾದರೂ ಸಾಕಷ್ಟು ವೇಗವಾಗಿ ಪಕ್ಕಕ್ಕೆ ಎಸೆದರೆ ಅದು ಗ್ರಹವನ್ನು ತಾಕದೆ ಅದರ ಸುತ್ತ ಬೀಳುತ್ತಲೇ ಇರುತ್ತದೆ: ಅದೇ ಕಕ್ಷೆ. ಅದಕ್ಕಿಂತ √2 ಪಟ್ಟು ವೇಗವಾಗಿ ಎಸೆದರೆ ಗುರುತ್ವ ಅದನ್ನು ಎಂದಿಗೂ ಹಿಂದಕ್ಕೆ ಎಳೆಯಲಾರದು: ಅದೇ ಪಲಾಯನ ವೇಗ. ಎರಡೂ ವಸ್ತುವಿನ ರಾಶಿಯನ್ನು ಅವಲಂಬಿಸುವುದಿಲ್ಲ.",
  "p.M":"ಗ್ರಹದ ರಾಶಿ M","p.R":"ಗ್ರಹದ ತ್ರಿಜ್ಯ R","p.h":"ಕಕ್ಷೆಯ ಎತ್ತರ h","p.T":"ಮೇಲ್ಮೈ ತಾಪ T",
  "ex.rocket":"🚀 ಭೂಮಿಯಿಂದ ರಾಕೆಟ್ ಉಡಾವಣೆ","ex.moon":"🌙 ಚಂದ್ರನಿಂದ ಹಿಂತಿರುಗುವ ನೌಕೆ","ex.leo":"🛰️ ಕೆಳ ಕಕ್ಷೆಯಲ್ಲಿ ಉಪಗ್ರಹ","ex.noair":"🌑 ಚಂದ್ರನಲ್ಲಿ ಗಾಳಿ ಏಕಿಲ್ಲ",
  "v.ve":"ಪಲಾಯನ ವೇಗ vₑ","v.vo":"h ಎತ್ತರದಲ್ಲಿ ಕಕ್ಷೀಯ ವೇಗ","v.per":"ಒಂದು ಸುತ್ತಿನ ಸಮಯ","v.g":"ಮೇಲ್ಮೈಯಲ್ಲಿ ಗುರುತ್ವ ವೇಗೋತ್ಕರ್ಷ g","v.vn":"T ನಲ್ಲಿ ಸಾರಜನಕದ ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ","v.air":"ಸಾರಜನಕದ ವಾತಾವರಣ ಉಳಿಯುತ್ತದೆಯೇ?",
  "u.min":"ನಿಮಿಷ","u.hr":"ಗಂಟೆ","u.day":"ದಿನ",
  "t1":"ಮೇಲ್ಮೈಯಿಂದ ಶಾಶ್ವತವಾಗಿ ತಪ್ಪಿಸಿಕೊಳ್ಳಲು {ve} km/s ಬೇಕು (ಗಾಳಿಯ ಘರ್ಷಣೆ ಬಿಟ್ಟು). {h} km ಎತ್ತರದಲ್ಲಿ ಸುತ್ತಲು ಕೇವಲ {vo} km/s ಸಾಕು.",
  "t2":"ಮೇಲ್ಮೈ ಬಳಿ vₑ = √2 × vₒ: {vs} × 1.414 = {ve} km/s. ಭಾರಿ ರಾಕೆಟ್‌ಗೂ ಸಣ್ಣ ಕಲ್ಲಿಗೂ ಒಂದೇ ಪಲಾಯನ ವೇಗ ಬೇಕು.",
  "t3":"ಕೇಳಿ: ಹೆಚ್ಚಿನ ರಾಕೆಟ್‌ಗಳನ್ನು ಏಕೆ ಪೂರ್ವದ ಕಡೆಗೆ, ಸಮಭಾಜಕ ವೃತ್ತದ ಸಮೀಪದಿಂದ ಉಡಾಯಿಸುತ್ತಾರೆ? (ತಿರುಗುವ ಭೂಮಿ 0.46 km/s ವರೆಗೆ ಉಚಿತವಾಗಿ ನೀಡುತ್ತದೆ.)",
  "t4.rocket":"ರಾಕೆಟ್ ಉಡಾವಣಾ ವೇದಿಕೆಯಿಂದ {ve} km/s ನಲ್ಲಿ ಹೊರಡುವುದಿಲ್ಲ: ಅದರ ಎಂಜಿನ್‌ಗಳು ಹಲವು ನಿಮಿಷ ತಳ್ಳುತ್ತವೆ, ಮೊದಲು ಅದು ಕಕ್ಷೆ ತಲುಪುತ್ತದೆ. ಮಂಗಳ ಯಾನಕ್ಕೆ ಕೊನೆಗೆ ಬಹುತೇಕ ಪಲಾಯನ ವೇಗ ಬೇಕು.",
  "t4.moon":"ಚಂದ್ರನ ಪಲಾಯನ ವೇಗ ಕೇವಲ {ve} km/s, ಭೂಮಿಗಿಂತ ಸುಮಾರು {f} ಪಟ್ಟು ಕಡಿಮೆ. ಆದ್ದರಿಂದಲೇ ಸಣ್ಣ ಆರೋಹಣ ನೌಕೆ ಗಗನಯಾತ್ರಿಗಳನ್ನು ಕಕ್ಷೆಯಲ್ಲಿರುವ ನೌಕೆಗೆ ಮರಳಿ ಒಯ್ಯಿತು.",
  "t4.leo":"{h} km ನಲ್ಲಿ ಒಂದು ಸುತ್ತಿಗೆ {per} ಬೇಕು; ಆದ್ದರಿಂದ ಬಾಹ್ಯಾಕಾಶ ನಿಲ್ದಾಣದಂತಹ ನೌಕೆ ದಿನಕ್ಕೆ ಸುಮಾರು {n} ಬಾರಿ ಭೂಮಿಯನ್ನು ಸುತ್ತುತ್ತದೆ. ಎತ್ತರದ ಕಕ್ಷೆಗಳು ನಿಧಾನ, ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.",
  "t4.noair":"ಇಲ್ಲಿ ಸಾರಜನಕ ಅಣುಗಳು vᵣₘₛ ≈ {vn} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ; ಪಲಾಯನ ವೇಗ ಅದರ ಕೇವಲ {k} ಪಟ್ಟು. vₑ ಸುಮಾರು 6 × vᵣₘₛ ಗಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಮಾತ್ರ ಕಾಯ ಅನಿಲವನ್ನು ಶತಕೋಟಿ ವರ್ಷ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ. ತೀರ್ಮಾನ: {air}.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಗ್ರಹದ ರಾಶಿ {M} × 10²⁴ kg, ತ್ರಿಜ್ಯ {R} km. ಅದರ ಪಲಾಯನ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. (G = 6.67 × 10⁻¹¹ N·m²/kg²)",
  "q2":"ಒಂದು ಗ್ರಹದಲ್ಲಿ g = {g} m/s², ತ್ರಿಜ್ಯ {R} km. vₑ = √(2gR) ಬಳಸಿ ಪಲಾಯನ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಗ್ರಹದ ತ್ರಿಜ್ಯ ಇನ್ನೊಂದಕ್ಕೆ ಸಮ, ಆದರೆ ರಾಶಿ {k} ಪಟ್ಟು. ಇನ್ನೊಂದು ಗ್ರಹದ ಪಲಾಯನ ವೇಗ {v} km/s. ಈ ಗ್ರಹದ ಪಲಾಯನ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"vₑ = √(2GM ÷ R): R ಸಮವಾದರೆ vₑ ∝ √M",
  "q4":"ಒಂದು ಗ್ರಹದ ಮೇಲ್ಮೈಯಿಂದ ಪಲಾಯನ ವೇಗ {v} km/s. ಮೇಲ್ಮೈಯ ಸ್ವಲ್ಪ ಮೇಲೆ ಸುತ್ತುವ ಉಪಗ್ರಹದ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"vₑ = √2 × vₒ, ಆದ್ದರಿಂದ vₒ = vₑ ÷ √2",
  "und.body":"ಗ್ರಹ → M = {M} × 10²⁴ kg",
  "c.keep":"ಹೌದು, ಉಳಿಯುತ್ತದೆ","c.lose":"ಇಲ್ಲ, ಅನಿಲ ಸೋರಿಹೋಗುತ್ತದೆ",
  "c.vo":"ಕಕ್ಷೀಯ ವೇಗ","c.ve":"ಪಲಾಯನ ವೇಗ","c.n2":"6 × ಸಾರಜನಕ ವೇಗ","c.h2":"6 × ಹೈಡ್ರೋಜನ್ ವೇಗ","c.bars":"ವೇಗಗಳ ಹೋಲಿಕೆ (km/s)",
  "c.ex.rocket":"ಭೂಮಿ ಬಿಡುತ್ತಾ","c.ex.moon":"ಚಂದ್ರನನ್ನು ಬಿಡುತ್ತಾ","c.ex.leo":"ಕಕ್ಷೆಯಲ್ಲಿ ಉಪಗ್ರಹ","c.ex.noair":"ಚಂದ್ರನಲ್ಲಿ ಅನಿಲ"
 }
},
kw:{
  en:{law:["escape velocity","escape speed","orbital velocity","orbital speed","speed to orbit","√(2gr)","2gm/r","leave the earth","leave earth"],
    ex:{rocket:["rocket","launch","launched"],moon:["lander","moon landing","returning","return from the moon","ascent"],leo:["satellite","low orbit","space station","iss"],noair:["no air","no atmosphere","keep its air","keeps its air","lost its air"]},
    param:{M:["mass"],R:["radius"],h:["height"],T:["temperature"]},
    eb:["escape velocity","escape speed","orbital velocity","orbital speed","speed to orbit","escape from","no air","no atmosphere","keep its air","keeps its air","lost its air","leave the earth"]},
  es:{law:["velocidad de escape","velocidad orbital","rapidez de escape","escapar de la tierra"],
    ex:{rocket:["cohete","lanzamiento"],moon:["módulo","alunizaje","regresa de la luna","ascenso"],leo:["satélite","órbita baja","estación espacial"],noair:["sin aire","no tiene aire","sin atmósfera","no tiene atmósfera"]},
    param:{M:["masa"],R:["radio"],h:["altura"],T:["temperatura"]},
    eb:["velocidad de escape","velocidad orbital","rapidez de escape","no tiene aire","sin atmósfera","no tiene atmósfera"]},
  hi:{law:["पलायन वेग","पलायन चाल","कक्षीय वेग","कक्षीय चाल"],
    ex:{rocket:["रॉकेट","प्रक्षेपण"],moon:["लौटता यान","चंद्रमा से लौट","आरोहण"],leo:["उपग्रह","निचली कक्षा","अंतरिक्ष स्टेशन"],noair:["वायु क्यों नहीं","हवा क्यों नहीं","वायुमंडल नहीं","हवा नहीं"]},
    param:{M:["द्रव्यमान"],R:["त्रिज्या"],h:["ऊँचाई"],T:["ताप"]},
    eb:["पलायन वेग","पलायन चाल","कक्षीय वेग","कक्षीय चाल","वायुमंडल नहीं","हवा नहीं"]},
  te:{law:["పలాయన వేగం","పలాయన వేగ","కక్ష్య వేగం","కక్ష్యా వేగం"],
    ex:{rocket:["రాకెట్","ప్రయోగం"],moon:["తిరిగివచ్చే","చంద్రుని నుండి తిరిగ","ఆరోహణ"],leo:["ఉపగ్రహం","దిగువ కక్ష్య","అంతరిక్ష కేంద్రం"],noair:["గాలి ఎందుకు లేదు","గాలి లేదు","వాతావరణం లేదు"]},
    param:{M:["ద్రవ్యరాశి"],R:["వ్యాసార్థం"],h:["ఎత్తు"],T:["ఉష్ణోగ్రత"]},
    eb:["పలాయన వేగ","కక్ష్య వేగ","కక్ష్యా వేగ","గాలి లేదు","వాతావరణం లేదు"]},
  ta:{law:["விடுபடு வேகம்","விடுபடு திசைவேகம்","சுற்றுப்பாதை வேகம்","சுற்றியக்க வேகம்"],
    ex:{rocket:["ஏவூர்தி","ராக்கெட்","ஏவுதல்"],moon:["திரும்பும் கலம்","சந்திரனிலிருந்து திரும்","ஏற்றக் கலம்"],leo:["செயற்கைக்கோள்","தாழ் சுற்றுப்பாதை","விண்வெளி நிலையம்"],noair:["காற்று இல்லை","வளிமண்டலம் இல்லை"]},
    param:{M:["நிறை"],R:["ஆரம்"],h:["உயரம்"],T:["வெப்பநிலை"]},
    eb:["விடுபடு வேக","விடுபடு திசைவேக","சுற்றுப்பாதை வேக","சுற்றியக்க வேக","காற்று இல்லை","வளிமண்டலம் இல்லை"]},
  kn:{law:["ಪಲಾಯನ ವೇಗ","ಕಕ್ಷೀಯ ವೇಗ","ಕಕ್ಷಾ ವೇಗ"],
    ex:{rocket:["ರಾಕೆಟ್","ಉಡಾವಣೆ"],moon:["ಲ್ಯಾಂಡರ್","ಹಿಂತಿರುಗುವ","ಆರೋಹಣ"],leo:["ಉಪಗ್ರಹ","ಕೆಳ ಕಕ್ಷೆ","ಬಾಹ್ಯಾಕಾಶ ನಿಲ್ದಾಣ"],noair:["ಗಾಳಿ ಏಕಿಲ್ಲ","ಗಾಳಿ ಇಲ್ಲ","ವಾತಾವರಣ ಇಲ್ಲ"]},
    param:{M:["ರಾಶಿ"],R:["ತ್ರಿಜ್ಯ"],h:["ಎತ್ತರ"],T:["ತಾಪ"]},
    eb:["ಪಲಾಯನ ವೇಗ","ಕಕ್ಷೀಯ ವೇಗ","ಕಕ್ಷಾ ವೇಗ","ಗಾಳಿ ಇಲ್ಲ","ವಾತಾವರಣ ಇಲ್ಲ"]}
}
});
})(window.TB);
