// Simple Pendulum — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='pendulum', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const TP=2*Math.PI, per=(L,g)=>TP*Math.sqrt(L/g);
TB.topic({
id:ID, subj:'phy', ord:8.2, short:"T = 2π√(L/g)",
hint:["length"],
route:[{re:'(pendul|swing|bell|péndulo|columpio|campana|लोलक|झूल|घंटी|లోలక|ఊయల|గుడి గంట|ஊசல|ஊஞ்சல|கோயில் மணி|ಲೋಲಕ|ಉಯ್ಯಾಲೆ|ದೇವಸ್ಥಾನದ ಗಂಟೆ)[\\s\\S]*(period|oscillat|second|\\d\\s*s\\b|tick|periodo|segundo|oscila|आवर्त|सेकंड|दोलन|ఆవర్తన|సెకన|డోలన|அலைவு|வினாடி|ಆವರ್ತ|ಸೆಕೆಂಡ|ಆಂದೋಲನ)|(period|periodo|आवर्त|ఆవర్తన|அலைவு நேர|ಆವರ್ತ)[\\s\\S]*(pendul|swing|péndulo|columpio|लोलक|झूल|లోలక|ఊయల|ஊசல|ஊஞ்சல|ಲೋಲಕ|ಉಯ್ಯಾಲೆ)', kw:'pb', s:8}],   // a swing + "period" beats Energy's pendulum (PE ↔ KE)
formula:'T = 2π √(L ÷ g)',
params:{ L:{l:'p.L',u:'m',min:0.05,max:30,step:0.01,kind:'length'}, g:{l:'p.g',u:'m/s²',min:1,max:25,step:0.01,kind:'g'} },
examples:[
  {id:'swing',set:{L:2.5,g:9.8}},
  {id:'clock',set:{L:0.99,g:9.8}},
  {id:'moon',set:{L:1,g:1.62}},
  {id:'bell',set:{L:1.5,g:9.8}}
],
calc(p){ const T=per(p.L,p.g); return {T,f:1/T,n:60/T,TE:per(p.L,9.8)}; },
vals(p,r,ex){ return [[tx('v.T'),fmt(r.T)+' s'],[tx('v.f'),fmt(r.f)+' Hz'],[tx('v.n'),fmt(r.n)],[tx('v.TE'),fmt(r.TE)+' s']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const L=fmt(p.L), g=fmt(p.g), out=[], S=(k,v)=>tx('sw.'+k,v), v={L,g,x:fmt(p.L/p.g),sq:fmt(Math.sqrt(p.L/p.g)),T:fmt(r.T),n:fmt(r.n),TE:fmt(r.TE)};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(['swing','clock','moon','bell'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea',v));
  out.push(S('calc',v));
  out.push(S('perMin',v)+(ex.id==='moon'?' '+S('earth',v):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={L:fmt(p.L),g:fmt(p.g),T:fmt(r.T),n:fmt(r.n),T4:fmt(2*r.T),L4:fmt(4*p.L),TE:fmt(r.TE)};
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o),tx('t5'),tx('t6',o)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, Tv=clamp(r.T,0.6,8), th0=0.38, th=done?th0:th0*Math.cos(TP*t/Tv);
  const px=290, py=id==='clock'?150:118, Lp=clamp(90+250*Math.log(p.L/0.05)/Math.log(600),80,id==='clock'?320:370);
  const bx=px+Lp*Math.sin(th), by=py+Lp*Math.cos(th);
  if(id==='moon'){ c.fillStyle='#070b1e'; c.fillRect(0,0,W,H); c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<50;k++) c.fillRect((k*151)%W,(k*67)%420,2,2);
    c.fillStyle='#1e88e5'; c.beginPath(); c.arc(500,150,34,0,7); c.fill(); c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(492,144,12,9,0.4,0,7); c.fill();
    c.fillStyle='#9e9e9e'; c.fillRect(0,500,W,40); c.fillStyle='#757575'; [[80,515,18],[420,520,12],[200,525,8]].forEach(([x,y,s])=>{ c.beginPath(); c.ellipse(x,y,s*2,s*0.6,0,0,7); c.fill(); }); }
  else sky(c,W,H, id==='swing'?'#81d4fa':null, id==='swing'?'#e1f5fe':null);
  if(id==='swing'){ c.fillStyle='#7cb342'; c.fillRect(0,500,W,40); c.strokeStyle='#d84315'; c.lineWidth=10; c.beginPath(); c.moveTo(150,500); c.lineTo(210,py); c.lineTo(370,py); c.lineTo(430,500); c.stroke(); }
  else if(id==='clock'){ c.fillStyle='#6d4c41'; rr(c,190,40,200,480,16); c.fill(); c.fillStyle='#8d6e63'; rr(c,206,150,168,350,10); c.fill(); c.fillStyle='rgba(255,255,255,0.12)'; rr(c,212,156,156,338,8); c.fill();
    c.fillStyle='#fff8e1'; c.beginPath(); c.arc(px,96,42,0,7); c.fill(); c.strokeStyle='#3e2723'; c.lineWidth=3; c.stroke();
    const hm=done?1:t/Tv; [[30,hm*TP/12],[22,hm*TP/144]].forEach(([l,a])=>{ c.beginPath(); c.moveTo(px,96); c.lineTo(px+l*Math.sin(a),96-l*Math.cos(a)); c.stroke(); }); }
  else if(id==='moon'){ c.strokeStyle='#b0bec5'; c.lineWidth=6; c.beginPath(); c.moveTo(150,500); c.lineTo(150,py); c.lineTo(px+20,py); c.stroke(); }
  else { c.fillStyle='#bcaaa4'; c.fillRect(0,500,W,40); c.fillStyle='#a1887f'; c.fillRect(120,py-10,24,400); c.fillRect(436,py-10,24,400); c.fillStyle='#8d6e63'; c.fillRect(100,py-24,380,20);
    c.fillStyle='#d7ccc8'; c.beginPath(); c.moveTo(170,py-24); c.lineTo(290,py-78); c.lineTo(410,py-24); c.closePath(); c.fill(); c.fillStyle='#ff7043'; c.beginPath(); c.arc(290,py-46,8,0,7); c.fill(); }
  // dashed rest line and the swing arc
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([5,5]); c.beginPath(); c.moveTo(px,py); c.lineTo(px,py+Lp+20); c.stroke();
  c.beginPath(); c.arc(px,py,Lp,Math.PI/2-th0,Math.PI/2+th0); c.stroke(); c.setLineDash([]);
  // string / chain / rope and the bob
  if(id==='swing'){ c.strokeStyle='#607d8b'; c.lineWidth=3; c.beginPath(); c.moveTo(px-18,py); c.lineTo(bx-18*Math.cos(th),by+18*Math.sin(th)); c.moveTo(px+18,py); c.lineTo(bx+18*Math.cos(th),by-18*Math.sin(th)); c.stroke();
    c.save(); c.translate(bx,by); c.rotate(-th); c.fillStyle='#5d4037'; c.fillRect(-30,-4,60,9); person(c,0,-2,0.55,'#ef6c00'); c.restore(); }
  else { c.strokeStyle=id==='bell'?'#8d6e63':id==='clock'?'#ffca28':'#eceff1'; c.lineWidth=id==='bell'?5:3; c.beginPath(); c.moveTo(px,py); c.lineTo(bx,by); c.stroke();
    if(id==='bell'){ c.save(); c.translate(bx,by); c.rotate(-th); c.fillStyle='#c79100'; c.beginPath(); c.moveTo(-10,0); c.quadraticCurveTo(-14,26,-30,42); c.lineTo(30,42); c.quadraticCurveTo(14,26,10,0); c.closePath(); c.fill(); c.fillStyle='#8d6e00'; c.beginPath(); c.arc(0,46,6,0,7); c.fill(); c.restore(); }
    else { c.fillStyle=id==='clock'?'#ffb300':'#cfd8dc'; c.beginPath(); c.arc(bx,by,id==='clock'?22:16,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=2; c.stroke(); } }
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(px,py,5,0,7); c.fill();
  label(c,'L = '+fmt(p.L)+' m',px+70,py+Lp/2,THEME.vel,15,'left');
  // stopwatch: elapsed time and swings counted
  const ts=done?3*r.T:(t%(3*Tv))*r.T/Tv, n=done?3:Math.floor(ts/r.T+1e-9);
  label(c,'⏱ '+fmt(ts,1)+' s · '+tx('c.n',{n}),px,id==='clock'?528:Math.min(py+Lp+64,520),THEME.gold,16);
  if(id==='moon') label(c,tx('c.moon',{g:fmt(p.g)}),520,214,THEME.ink,14);
  // T against L for this g (and Earth, dashed)
  const gx=640, gy=440, gw=270, gh=250, Lm=Math.max(2*p.L,1), Tm=Math.max(per(Lm,Math.min(p.g,9.8)),0.5)*1.1, X=L=>gx+gw*L/Lm, Y=T=>gy-gh*T/Tm, k=done?1:clamp((t%6)/4,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-36,gy-gh-44,gw+60,gh+108,12); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  const curve=(g,col,dash)=>{ c.strokeStyle=col; c.lineWidth=3; c.setLineDash(dash); c.beginPath(); for(let i=0;i<=40;i++){ const L=Lm*i/40, y=Math.max(Y(per(L,g)),gy-gh); i?c.lineTo(X(L),y):c.moveTo(X(L),y); } c.stroke(); c.setLineDash([]); };
  if(Math.abs(p.g-9.8)>0.05){ curve(9.8,THEME.muted,[6,5]); label(c,tx('c.earth'),gx+gw-40,Math.max(Y(per(Lm,9.8)),gy-gh)-16,THEME.muted,12); }
  curve(p.g,THEME.force,[]);
  const Ln=p.L*k, Tn=per(Ln,p.g); c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(Ln),Math.max(Y(Tn),gy-gh),8,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.setLineDash([3,4]); c.lineWidth=1.2; c.beginPath(); c.moveTo(X(p.L),gy); c.lineTo(X(p.L),Y(r.T)); c.lineTo(gx,Y(r.T)); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(fmt(r.T),gx-6,Y(r.T)); c.fillText('0',gx-6,gy); c.textAlign='center'; c.fillText(fmt(p.L),X(p.L),gy+14);
  label(c,tx('c.L')+' →',gx+gw/2,gy+40,THEME.ink,14); label(c,tx('c.T'),gx-26,gy-gh-24,THEME.ink,14,'left');
  readout(c,['T = 2π √(L ÷ g)','= 2π √('+fmt(p.L)+' ÷ '+fmt(p.g)+')','= '+fmt(r.T)+' s'],14,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{L:fmt(p.L),g:fmt(p.g)}),steps:['T = 2π √(L ÷ g)',`T = 2 × 3.14 × √(${fmt(p.L)} ÷ ${fmt(p.g)}) = 6.28 × ${fmt(Math.sqrt(p.L/p.g),3)}`],ans:`T = ${fmt(r.T)} s`};
  const L2=pick([0.25,1,4,9]);
  const q2={q:tx('q2',{L:L2}),steps:['T = 2π √(L ÷ g)',`T = 6.28 × √(${L2} ÷ 9.8) = 6.28 × ${fmt(Math.sqrt(L2/9.8),3)}`],ans:`T = ${fmt(per(L2,9.8))} s`};
  const T3=pick([1,2,3]), L3=9.8*T3*T3/(TP*TP);
  const q3={q:tx('q3',{T:T3}),steps:['L = g × T² ÷ (4π²)',`L = 9.8 × ${T3*T3} ÷ 39.5`],ans:`L = ${fmt(L3)} m`};
  const T4=pick([1,1.5,2]), k4=Math.sqrt(9.8/1.62);
  const q4={q:tx('q4',{T:T4}),steps:[tx('s4'),`T = ${T4} × √(9.8 ÷ 1.62) = ${T4} × ${fmt(k4)}`],ans:`T = ${fmt(T4*k4)} s`};
  return [cur,q2,q3,q4];
},
pickEx(x){ return TB.has(x.q,this.KW.moonw||[])?this.examples[2]:null; },   // "… on the Moon" shows the Moon scene
parse(q,nums,setP,x){
  const K=x.KW;
  const cm=/(\d+(?:\.\d+)?)\s*(cm|सेमी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ|centímetro)/.exec(q), ls=x.byKind('length');
  let Lv=null; if(cm){ Lv=+cm[1]/100; nums.filter(n=>!n.kind&&n.v===+cm[1]).forEach(n=>n.kind='used'); } else if(ls[0]) Lv=ls[0].v*ls[0].f;
  if(Lv!=null) setP('L',Lv);
  else { const tm=/(\d+(?:\.\d+)?)\s*(s|sec|secs|second|seconds|seg|segundos?|सेकंड|सेकेंड|సెకన్|సెకను|సెకన్ల|வினாடி|விநாடி|ಸೆಕೆಂಡ್|ಸೆಕೆಂಡು)(?![a-z])/.exec(q);
    const T=tm?+tm[1]:x.has(q,K.secpend||[])?2:null;
    if(T){ const g=x.has(q,K.moonw||[])?1.62:x.p.g, L=g*T*T/(TP*TP); if(tm) nums.filter(n=>!n.kind&&n.v===T).forEach(n=>n.kind='used'); setP('L',L,tx('und.T',{T:fmt(T),L:fmt(L)})); } }
},
tests:[
  ["en","a simple pendulum with a period of 2 s","swing",{"L":0.9929,"g":9.8}],
  ["en","playground swing with 2.5 m chains: what is its time period?","swing",{"L":2.5,"g":9.8}],
  ["en","grandfather clock pendulum 0.99 m long, period of one tick-tock","clock",{"L":0.99,"g":9.8}],
  ["en","a 1 m pendulum on the Moon: what is its period?","moon",{"L":1,"g":1.62}],
  ["en","temple bell hanging on a 1.5 m rope swings back and forth: period","bell",{"L":1.5,"g":9.8}],
  ["es","columpio del parque con cadenas de 2.5 m: ¿cuál es el periodo?","swing",{"L":2.5,"g":9.8}],
  ["es","péndulo de 1 m en la Luna: periodo","moon",{"L":1,"g":1.62}],
  ["hi","लोलक घड़ी का लोलक 0.99 मीटर लंबा है, आवर्तकाल कितना है?","clock",{"L":0.99,"g":9.8}],
  ["hi","मंदिर की घंटी 1.5 मीटर रस्सी पर झूलती है, आवर्तकाल","bell",{"L":1.5,"g":9.8}],
  ["te","చంద్రునిపై 1 మీటర్ లోలకం ఆవర్తన కాలం ఎంత?","moon",{"L":1,"g":1.62}],
  ["te","పార్కులో ఊయల 2.5 మీటర్ల గొలుసులు, ఆవర్తన కాలం","swing",{"L":2.5,"g":9.8}],
  ["ta","கோயில் மணி 1.5 மீட்டர் கயிற்றில் ஊசலாடுகிறது, அலைவு நேரம் என்ன?","bell",{"L":1.5,"g":9.8}],
  ["ta","ஊசல் கடிகாரம்: 0.99 மீட்டர் ஊசல், அலைவு நேரம்","clock",{"L":0.99,"g":9.8}],
  ["kn","ಆಟದ ಮೈದಾನದ ಉಯ್ಯಾಲೆ 2.5 ಮೀಟರ್ ಸರಪಳಿ, ಆವರ್ತ ಕಾಲ ಎಷ್ಟು?","swing",{"L":2.5,"g":9.8}],
  ["kn","ಚಂದ್ರನ ಮೇಲೆ 1 ಮೀಟರ್ ಲೋಲಕದ ಆವರ್ತ ಕಾಲ","moon",{"L":1,"g":1.62}]
],
i18n:{
 en:{
  "sw.swing":"A playground swing hangs on ropes {L} m (metres) long.","sw.clock":"A grandfather clock has a pendulum {L} m long.","sw.moon":"A pendulum {L} m long swings on the Moon, where gravity is weak.","sw.bell":"A temple bell hangs on a rope {L} m long.","sw.idea":"A pendulum's <b>period</b> is the time for one full swing, there and back. It depends only on the <b>length</b> and on gravity (g = {g} m/s² here), not on how heavy it is.","sw.calc":"Working: {L} ÷ {g} = {x}. Its square root is {sq}. Times 6.28 (that is 2 × π) gives <b>{T} s</b> (seconds) for one swing.","sw.perMin":"So it makes about {n} full swings every minute. A longer pendulum swings more slowly; four times the length doubles the time.","sw.earth":"On Earth the same pendulum would take only {TE} s.","sw.try":"Try it: make the length longer and watch the ⏱ timer count fewer swings.",
  "name":"Simple Pendulum",
  "t5":"Before pendulum clocks, people used sundials (the shadow of a stick), water clocks (water dripping from a pot, like India's ghati) and sand-glasses. Galileo saw that a swinging lamp always takes the same time; pendulum clocks came from this.","t6":"Units of time: 60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day. The SI unit of time is the second (s). This pendulum: {T} s per swing, {n} swings a minute.",
  "fsub":"T = time period for one full swing, there and back (s) · L = length from the pivot to the centre of the bob (m) · g = gravity (m/s²)",
  "idea":"A pendulum's swing time depends only on its length and on gravity: a longer pendulum swings more slowly, stronger gravity swings it faster. For small swings the mass of the bob and the size of the swing do not change the period.",
  "p.L":"length L",
  "ex.swing":"🛝 Playground swing","ex.clock":"🕰️ Grandfather clock","ex.moon":"🌙 Pendulum on the Moon","ex.bell":"🔔 Temple bell on a rope",
  "v.T":"time period T","v.f":"frequency f = 1/T","v.n":"full swings in one minute","v.TE":"same length on Earth (g = 9.8)",
  "t1":"T = 2π √(L ÷ g) = 2π √({L} ÷ {g}) = {T} s for one full swing, there and back.",
  "t2":"That is {n} swings a minute. Four times the length ({L4} m) doubles the period to {T4} s.",
  "t3.swing":"Ask: does a heavy adult on the same swing go back and forth faster than a small child?",
  "t3.clock":"Ask: a clock is running slow. Should the bob be moved up or down?",
  "t3.moon":"Ask: would a grandfather clock taken to the Moon run fast or slow?",
  "t3.bell":"Ask: how can a small pull on the rope, given at the right moment each time, make the bell swing high?",
  "t4.swing":"To swing higher, push or pump in time with the swing's own period of {T} s.",
  "t4.clock":"A pendulum with T close to 2 s ticks once every second; this one gives T = {T} s. Clocks are set by moving the bob a little up or down.",
  "t4.moon":"Gravity on the Moon is about one sixth of Earth's, so the same pendulum takes {T} s instead of {TE} s.",
  "t4.bell":"The bell swings with T = {T} s. Pulling in step with this period builds up big swings: this is resonance.",
  "q1":"On the board: a pendulum {L} m long swings where g = {g} m/s². What is its time period?",
  "q2":"A simple pendulum is {L} m long. What is its time period on Earth (g = 9.8 m/s²)?",
  "q3":"How long must a pendulum be to have a period of {T} s on Earth (g = 9.8 m/s²)?",
  "q4":"A pendulum has a period of {T} s on Earth. What will its period be on the Moon (g = 1.62 m/s²)?",
  "s4":"same length, so T changes with √(1 ÷ g)",
  "und.T":"T = {T} s → L = {L} m",
  "c.n":"{n} swings","c.moon":"Moon: g = {g} m/s²","c.earth":"Earth","c.L":"length L (m)","c.T":"period T (s)"
 },
 es:{
  "sw.swing":"Un columpio del parque cuelga de cuerdas de {L} m (metros) de largo.","sw.clock":"Un reloj de pie tiene un péndulo de {L} m de largo.","sw.moon":"Un péndulo de {L} m de largo oscila en la Luna, donde la gravedad es débil.","sw.bell":"Una campana de templo cuelga de una cuerda de {L} m de largo.","sw.idea":"El <b>período</b> de un péndulo es el tiempo de una oscilación completa, ida y vuelta. Depende solo de la <b>longitud</b> y de la gravedad (aquí g = {g} m/s²), no de cuánto pesa.","sw.calc":"Cálculo: {L} ÷ {g} = {x}. Su raíz cuadrada es {sq}. Por 6,28 (es decir, 2 × π) da <b>{T} s</b> (segundos) por oscilación.","sw.perMin":"Así que hace unas {n} oscilaciones completas cada minuto. Un péndulo más largo oscila más despacio; cuatro veces la longitud duplica el tiempo.","sw.earth":"En la Tierra el mismo péndulo tardaría solo {TE} s.","sw.try":"Pruébalo: haz más larga la longitud y mira cómo el cronómetro ⏱ cuenta menos oscilaciones.",
  "name":"Péndulo simple",
  "t5":"Antes de los relojes de péndulo se usaban relojes de sol (la sombra de un palo), relojes de agua (agua que gotea de una vasija, como el ghati de la India) y relojes de arena. Galileo vio que una lámpara que oscila tarda siempre lo mismo; de ahí nacieron los relojes de péndulo.","t6":"Unidades de tiempo: 60 segundos = 1 minuto, 60 minutos = 1 hora, 24 horas = 1 día. La unidad SI de tiempo es el segundo (s). Este péndulo: {T} s por oscilación, {n} oscilaciones por minuto.",
  "fsub":"T = periodo de una oscilación completa, ida y vuelta (s) · L = longitud del punto de giro al centro de la masa (m) · g = gravedad (m/s²)",
  "idea":"El tiempo de oscilación de un péndulo solo depende de su longitud y de la gravedad: un péndulo más largo oscila más despacio y una gravedad mayor lo hace más rápido. Para oscilaciones pequeñas, ni la masa ni la amplitud cambian el periodo.",
  "p.L":"longitud L",
  "ex.swing":"🛝 Columpio del parque","ex.clock":"🕰️ Reloj de péndulo","ex.moon":"🌙 Péndulo en la Luna","ex.bell":"🔔 Campana de templo con cuerda",
  "v.T":"periodo T","v.f":"frecuencia f = 1/T","v.n":"oscilaciones completas en un minuto","v.TE":"misma longitud en la Tierra (g = 9.8)",
  "t1":"T = 2π √(L ÷ g) = 2π √({L} ÷ {g}) = {T} s por oscilación completa, ida y vuelta.",
  "t2":"Son {n} oscilaciones por minuto. Con el cuádruple de longitud ({L4} m) el periodo se duplica a {T4} s.",
  "t3.swing":"Pregunta: en el mismo columpio, ¿un adulto pesado va y viene más rápido que un niño pequeño?",
  "t3.clock":"Pregunta: un reloj se atrasa. ¿Hay que subir o bajar la masa del péndulo?",
  "t3.moon":"Pregunta: un reloj de péndulo llevado a la Luna, ¿se adelantaría o se atrasaría?",
  "t3.bell":"Pregunta: ¿cómo puede un tirón pequeño de la cuerda, dado en el momento justo cada vez, hacer que la campana oscile muy alto?",
  "t4.swing":"Para subir más, empuja o impúlsate al ritmo del periodo propio del columpio, {T} s.",
  "t4.clock":"Un péndulo con T cercano a 2 s marca cada segundo; este da T = {T} s. Los relojes se ajustan subiendo o bajando un poco la masa.",
  "t4.moon":"La gravedad en la Luna es una sexta parte de la terrestre, así que el mismo péndulo tarda {T} s en vez de {TE} s.",
  "t4.bell":"La campana oscila con T = {T} s. Tirar al ritmo de este periodo hace crecer las oscilaciones: es la resonancia.",
  "q1":"En la pizarra: un péndulo de {L} m oscila donde g = {g} m/s². ¿Cuál es su periodo?",
  "q2":"Un péndulo simple mide {L} m. ¿Cuál es su periodo en la Tierra (g = 9.8 m/s²)?",
  "q3":"¿Qué longitud debe tener un péndulo para que su periodo sea {T} s en la Tierra (g = 9.8 m/s²)?",
  "q4":"Un péndulo tiene un periodo de {T} s en la Tierra. ¿Cuál será su periodo en la Luna (g = 1.62 m/s²)?",
  "s4":"misma longitud, así que T cambia con √(1 ÷ g)",
  "und.T":"T = {T} s → L = {L} m",
  "c.n":"{n} oscilaciones","c.moon":"Luna: g = {g} m/s²","c.earth":"Tierra","c.L":"longitud L (m)","c.T":"periodo T (s)"
 },
 hi:{
  "sw.swing":"खेल के मैदान का झूला {L} m (मीटर) लंबी रस्सियों पर लटका है।","sw.clock":"एक बड़ी दीवार-घड़ी का लोलक {L} m लंबा है।","sw.moon":"{L} m लंबा लोलक चंद्रमा पर झूलता है, जहाँ गुरुत्व कमज़ोर है।","sw.bell":"मंदिर की घंटी {L} m लंबी रस्सी पर लटकी है।","sw.idea":"लोलक का <b>आवर्तकाल</b> एक पूरे दोलन, जाने और लौटने, का समय है। यह केवल <b>लंबाई</b> और गुरुत्व (यहाँ g = {g} m/s²) पर निर्भर करता है, इस पर नहीं कि वह कितना भारी है।","sw.calc":"हल: {L} ÷ {g} = {x}। इसका वर्गमूल {sq} है। 6.28 (यानी 2 × π) से गुणा करने पर एक दोलन के लिए <b>{T} s</b> (सेकंड) मिलते हैं।","sw.perMin":"यानी यह हर मिनट लगभग {n} पूरे दोलन करता है। लंबा लोलक धीरे झूलता है; चार गुना लंबाई से समय दोगुना होता है।","sw.earth":"पृथ्वी पर यही लोलक केवल {TE} s लेता।","sw.try":"करके देखिए: लंबाई बढ़ाइए और ⏱ टाइमर को कम दोलन गिनते देखिए।",
  "name":"सरल लोलक",
  "t5":"लोलक घड़ियों से पहले लोग धूपघड़ी (छड़ी की छाया), जलघड़ी (घड़े से टपकता पानी, जैसे भारत की घटिका) और रेतघड़ी से समय नापते थे। गैलीलियो ने देखा कि झूलता दीपक हर बार बराबर समय लेता है; इसी से लोलक घड़ियाँ बनीं।","t6":"समय के मात्रक: 60 सेकंड = 1 मिनट, 60 मिनट = 1 घंटा, 24 घंटे = 1 दिन। समय का SI मात्रक सेकंड (s) है। यह लोलक: एक दोलन {T} s, एक मिनट में {n} दोलन।",
  "fsub":"T = एक पूरे दोलन (जाना और लौटना) का आवर्तकाल (s) · L = धुरी से गोलक के केंद्र तक लंबाई (m) · g = गुरुत्वीय त्वरण (m/s²)",
  "idea":"लोलक का दोलन-समय केवल उसकी लंबाई और गुरुत्व पर निर्भर करता है: लंबा लोलक धीरे दोलन करता है, अधिक गुरुत्व उसे तेज़ करता है। छोटे दोलनों में गोलक का द्रव्यमान और दोलन का आयाम आवर्तकाल नहीं बदलते।",
  "p.L":"लंबाई L",
  "ex.swing":"🛝 खेल के मैदान का झूला","ex.clock":"🕰️ लोलक घड़ी","ex.moon":"🌙 चंद्रमा पर लोलक","ex.bell":"🔔 रस्सी पर मंदिर की घंटी",
  "v.T":"आवर्तकाल T","v.f":"आवृत्ति f = 1/T","v.n":"एक मिनट में पूरे दोलन","v.TE":"इसी लंबाई का पृथ्वी पर (g = 9.8)",
  "t1":"T = 2π √(L ÷ g) = 2π √({L} ÷ {g}) = {T} s एक पूरे दोलन (जाना और लौटना) के लिए।",
  "t2":"यानी एक मिनट में {n} दोलन। चार गुनी लंबाई ({L4} m) से आवर्तकाल दोगुना होकर {T4} s हो जाता है।",
  "t3.swing":"पूछिए: उसी झूले पर एक भारी वयस्क क्या छोटे बच्चे से तेज़ आगे-पीछे जाएगा?",
  "t3.clock":"पूछिए: घड़ी धीमी चल रही है। गोलक को ऊपर करें या नीचे?",
  "t3.moon":"पूछिए: लोलक घड़ी को चंद्रमा पर ले जाएँ तो वह तेज़ चलेगी या धीमी?",
  "t3.bell":"पूछिए: हर बार सही समय पर रस्सी को हल्का-सा खींचने से घंटी इतनी ऊँची कैसे झूलने लगती है?",
  "t4.swing":"ऊँचा झूलने के लिए झूले के अपने आवर्तकाल {T} s की लय में धक्का दें या पैर चलाएँ।",
  "t4.clock":"लगभग 2 s आवर्तकाल वाला लोलक हर सेकंड टिक करता है; इसका T = {T} s है। घड़ी को गोलक थोड़ा ऊपर या नीचे करके ठीक किया जाता है।",
  "t4.moon":"चंद्रमा पर गुरुत्व पृथ्वी का लगभग छठा भाग है, इसलिए वही लोलक {TE} s की जगह {T} s लेता है।",
  "t4.bell":"घंटी T = {T} s से झूलती है। इसी लय में खींचने से दोलन बढ़ते जाते हैं: यही अनुनाद है।",
  "q1":"बोर्ड पर: {L} m लंबा लोलक वहाँ दोलन करता है जहाँ g = {g} m/s² है। उसका आवर्तकाल कितना है?",
  "q2":"एक सरल लोलक {L} m लंबा है। पृथ्वी पर (g = 9.8 m/s²) उसका आवर्तकाल कितना है?",
  "q3":"पृथ्वी पर (g = 9.8 m/s²) {T} s आवर्तकाल के लिए लोलक कितना लंबा होना चाहिए?",
  "q4":"एक लोलक का पृथ्वी पर आवर्तकाल {T} s है। चंद्रमा पर (g = 1.62 m/s²) उसका आवर्तकाल कितना होगा?",
  "s4":"लंबाई वही, इसलिए T, √(1 ÷ g) के साथ बदलता है",
  "und.T":"T = {T} s → L = {L} m",
  "c.n":"{n} दोलन","c.moon":"चंद्रमा: g = {g} m/s²","c.earth":"पृथ्वी","c.L":"लंबाई L (m)","c.T":"आवर्तकाल T (s)"
 },
 te:{
  "sw.swing":"ఆటస్థలంలోని ఊయల {L} m (మీటర్లు) పొడవైన తాళ్ళకు వేలాడుతోంది.","sw.clock":"ఒక పెద్ద గోడ గడియారం లోలకం {L} m పొడవు.","sw.moon":"{L} m పొడవైన లోలకం గురుత్వం బలహీనంగా ఉండే చంద్రునిపై ఊగుతుంది.","sw.bell":"ఒక గుడి గంట {L} m పొడవైన తాడుకు వేలాడుతోంది.","sw.idea":"లోలకం <b>ఆవర్తన కాలం</b> అంటే ఒక పూర్తి డోలనానికి, అటు వెళ్ళి తిరిగి రావడానికి, పట్టే కాలం. అది <b>పొడవు</b> మీద, గురుత్వం (ఇక్కడ g = {g} m/s²) మీద మాత్రమే ఆధారపడుతుంది, అది ఎంత బరువుందో దానిపై కాదు.","sw.calc":"లెక్క: {L} ÷ {g} = {x}. దాని వర్గమూలం {sq}. 6.28 (అంటే 2 × π) తో గుణిస్తే ఒక డోలనానికి <b>{T} s</b> (సెకన్లు) వస్తుంది.","sw.perMin":"కాబట్టి అది ప్రతి నిమిషం సుమారు {n} పూర్తి డోలనాలు చేస్తుంది. పొడవైన లోలకం నెమ్మదిగా ఊగుతుంది; నాలుగు రెట్ల పొడవు కాలాన్ని రెట్టింపు చేస్తుంది.","sw.earth":"భూమిపై అదే లోలకానికి కేవలం {TE} s పడుతుంది.","sw.try":"ప్రయత్నించండి: పొడవును పెంచి ⏱ టైమర్ తక్కువ డోలనాలు లెక్కించడం చూడండి.",
  "name":"లఘు లోలకం",
  "t5":"లోలక గడియారాల కంటే ముందు ప్రజలు సూర్య గడియారం (కర్ర నీడ), నీటి గడియారం (కుండ నుండి కారే నీరు, మన ఘటిక) మరియు ఇసుక గడియారంతో కాలాన్ని కొలిచేవారు. ఊగే దీపం ప్రతిసారీ సమాన కాలం తీసుకుంటుందని గెలీలియో గమనించాడు; దాని నుండే లోలక గడియారాలు వచ్చాయి.","t6":"కాలానికి ప్రమాణాలు: 60 సెకన్లు = 1 నిమిషం, 60 నిమిషాలు = 1 గంట, 24 గంటలు = 1 రోజు. కాలానికి SI ప్రమాణం సెకను (s). ఈ లోలకం: ఒక డోలనానికి {T} s, నిమిషానికి {n} డోలనాలు.",
  "fsub":"T = ఒక పూర్తి డోలనానికి (వెళ్ళి తిరిగి రావడం) ఆవర్తన కాలం (s) · L = ఆధార బిందువు నుండి గోళం కేంద్రం వరకు పొడవు (m) · g = గురుత్వ త్వరణం (m/s²)",
  "idea":"లోలకం ఊగే సమయం దాని పొడవు, గురుత్వంపై మాత్రమే ఆధారపడుతుంది: పొడవైన లోలకం నెమ్మదిగా ఊగుతుంది, ఎక్కువ గురుత్వం దాన్ని వేగంగా ఊపుతుంది. చిన్న డోలనాలకు గోళం ద్రవ్యరాశి, డోలన పరిమితి ఆవర్తన కాలాన్ని మార్చవు.",
  "p.L":"పొడవు L",
  "ex.swing":"🛝 ఆటస్థలంలో ఊయల","ex.clock":"🕰️ లోలక గడియారం","ex.moon":"🌙 చంద్రునిపై లోలకం","ex.bell":"🔔 తాడుకు వేలాడే గుడి గంట",
  "v.T":"ఆవర్తన కాలం T","v.f":"పౌనఃపున్యం f = 1/T","v.n":"ఒక నిమిషంలో పూర్తి డోలనాలు","v.TE":"అదే పొడవు భూమిపై (g = 9.8)",
  "t1":"T = 2π √(L ÷ g) = 2π √({L} ÷ {g}) = {T} s ఒక పూర్తి డోలనానికి, వెళ్ళి తిరిగి రావడానికి.",
  "t2":"అంటే నిమిషానికి {n} డోలనాలు. నాలుగు రెట్ల పొడవు ({L4} m) ఆవర్తన కాలాన్ని రెట్టింపు చేసి {T4} s చేస్తుంది.",
  "t3.swing":"అడగండి: అదే ఊయలపై బరువైన పెద్దవారు చిన్న పిల్లవాడి కంటే వేగంగా ఊగుతారా?",
  "t3.clock":"అడగండి: గడియారం నెమ్మదిగా నడుస్తోంది. గోళాన్ని పైకి జరపాలా, కిందికా?",
  "t3.moon":"అడగండి: లోలక గడియారాన్ని చంద్రునిపైకి తీసుకెళ్తే అది వేగంగా నడుస్తుందా, నెమ్మదిగానా?",
  "t3.bell":"అడగండి: ప్రతిసారీ సరైన సమయంలో తాడును కొంచెం లాగితే గంట అంత ఎత్తుకు ఎలా ఊగుతుంది?",
  "t4.swing":"ఎక్కువ ఎత్తుకు ఊగాలంటే ఊయల సొంత ఆవర్తన కాలం {T} s లయలో నెట్టండి లేదా కాళ్ళు ఊపండి.",
  "t4.clock":"సుమారు 2 s ఆవర్తన కాలం గల లోలకం ప్రతి సెకనుకు ఒకసారి టిక్ అంటుంది; దీని T = {T} s. గోళాన్ని కొంచెం పైకి లేదా కిందికి జరిపి గడియారాన్ని సరిచేస్తారు.",
  "t4.moon":"చంద్రునిపై గురుత్వం భూమిపై ఉన్నదానిలో సుమారు ఆరో వంతు, కాబట్టి అదే లోలకానికి {TE} s బదులు {T} s పడుతుంది.",
  "t4.bell":"గంట T = {T} s తో ఊగుతుంది. ఈ లయలో లాగితే డోలనాలు పెరుగుతాయి: ఇదే అనునాదం.",
  "q1":"బోర్డుపై: {L} m పొడవైన లోలకం g = {g} m/s² ఉన్న చోట ఊగుతుంది. దాని ఆవర్తన కాలం ఎంత?",
  "q2":"ఒక లఘు లోలకం పొడవు {L} m. భూమిపై (g = 9.8 m/s²) దాని ఆవర్తన కాలం ఎంత?",
  "q3":"భూమిపై (g = 9.8 m/s²) {T} s ఆవర్తన కాలం కావాలంటే లోలకం పొడవు ఎంత ఉండాలి?",
  "q4":"ఒక లోలకం ఆవర్తన కాలం భూమిపై {T} s. చంద్రునిపై (g = 1.62 m/s²) అది ఎంత అవుతుంది?",
  "s4":"పొడవు అదే, కాబట్టి T, √(1 ÷ g) తో మారుతుంది",
  "und.T":"T = {T} s → L = {L} m",
  "c.n":"{n} డోలనాలు","c.moon":"చంద్రుడు: g = {g} m/s²","c.earth":"భూమి","c.L":"పొడవు L (m)","c.T":"ఆవర్తన కాలం T (s)"
 },
 ta:{
  "sw.swing":"விளையாட்டு மைதான ஊஞ்சல் {L} m (மீட்டர்) நீளக் கயிறுகளில் தொங்குகிறது.","sw.clock":"ஒரு பெரிய சுவர்க் கடிகாரத்தின் ஊசல் {L} m நீளம்.","sw.moon":"{L} m நீள ஊசல் ஈர்ப்பு பலவீனமான நிலவில் ஆடுகிறது.","sw.bell":"ஒரு கோயில் மணி {L} m நீளக் கயிற்றில் தொங்குகிறது.","sw.idea":"ஊசலின் <b>அலைவு நேரம்</b> என்பது ஒரு முழு அலைவுக்கு, போய்த் திரும்ப, ஆகும் நேரம். அது <b>நீளத்தையும்</b> ஈர்ப்பையும் (இங்கே g = {g} m/s²) மட்டுமே சார்ந்தது, அது எவ்வளவு கனம் என்பதை அல்ல.","sw.calc":"கணக்கு: {L} ÷ {g} = {x}. அதன் வர்க்கமூலம் {sq}. 6.28 (அதாவது 2 × π) ஆல் பெருக்கினால் ஓர் அலைவுக்கு <b>{T} s</b> (விநாடி) கிடைக்கிறது.","sw.perMin":"எனவே அது ஒவ்வொரு நிமிடமும் சுமார் {n} முழு அலைவுகள் செய்கிறது. நீளமான ஊசல் மெதுவாக ஆடுகிறது; நான்கு மடங்கு நீளம் நேரத்தை இரு மடங்காக்கும்.","sw.earth":"பூமியில் அதே ஊசலுக்கு {TE} s மட்டுமே ஆகும்.","sw.try":"முயன்று பாருங்கள்: நீளத்தைக் கூட்டி, ⏱ நேரமானி குறைவான அலைவுகளை எண்ணுவதைப் பாருங்கள்.",
  "name":"தனி ஊசல்",
  "t5":"ஊசல் கடிகாரங்களுக்கு முன், மக்கள் சூரியக் கடிகாரம் (குச்சியின் நிழல்), நீர்க் கடிகாரம் (பானையிலிருந்து சொட்டும் நீர், நம் நாழிகை வட்டில்), மணல் கடிகாரம் ஆகியவற்றால் நேரத்தை அளந்தனர். ஆடும் விளக்கு ஒவ்வொரு முறையும் சம நேரம் எடுப்பதைக் கலிலியோ கவனித்தார்; அதிலிருந்து ஊசல் கடிகாரங்கள் வந்தன.","t6":"நேர அலகுகள்: 60 விநாடிகள் = 1 நிமிடம், 60 நிமிடங்கள் = 1 மணி, 24 மணி = 1 நாள். நேரத்தின் SI அலகு விநாடி (s). இந்த ஊசல்: ஓர் அலைவுக்கு {T} s, நிமிடத்திற்கு {n} அலைவுகள்.",
  "fsub":"T = ஒரு முழு அலைவுக்கான (சென்று திரும்புதல்) அலைவு நேரம் (s) · L = தொங்கு புள்ளியிலிருந்து குண்டின் மையம் வரை நீளம் (m) · g = ஈர்ப்பு முடுக்கம் (m/s²)",
  "idea":"ஊசல் ஆடும் நேரம் அதன் நீளத்தையும் ஈர்ப்பையும் மட்டுமே சார்ந்தது: நீளமான ஊசல் மெதுவாக ஆடும், அதிக ஈர்ப்பு அதை வேகமாக ஆட்டும். சிறிய அலைவுகளுக்கு குண்டின் நிறையும் அலைவின் வீச்சும் அலைவு நேரத்தை மாற்றுவதில்லை.",
  "p.L":"நீளம் L",
  "ex.swing":"🛝 விளையாட்டுத் திடல் ஊஞ்சல்","ex.clock":"🕰️ ஊசல் கடிகாரம்","ex.moon":"🌙 நிலவில் ஊசல்","ex.bell":"🔔 கயிற்றில் கோயில் மணி",
  "v.T":"அலைவு நேரம் T","v.f":"அதிர்வெண் f = 1/T","v.n":"ஒரு நிமிடத்தில் முழு அலைவுகள்","v.TE":"அதே நீளம் பூமியில் (g = 9.8)",
  "t1":"T = 2π √(L ÷ g) = 2π √({L} ÷ {g}) = {T} s ஒரு முழு அலைவுக்கு, சென்று திரும்ப.",
  "t2":"அதாவது நிமிடத்துக்கு {n} அலைவுகள். நான்கு மடங்கு நீளம் ({L4} m) அலைவு நேரத்தை இரு மடங்காக்கி {T4} s ஆக்கும்.",
  "t3.swing":"கேளுங்கள்: அதே ஊஞ்சலில் கனமான பெரியவர் சிறு குழந்தையைவிட வேகமாக முன்னும் பின்னும் ஆடுவாரா?",
  "t3.clock":"கேளுங்கள்: கடிகாரம் மெதுவாக ஓடுகிறது. குண்டை மேலே நகர்த்த வேண்டுமா, கீழேயா?",
  "t3.moon":"கேளுங்கள்: ஊசல் கடிகாரத்தை நிலவுக்கு எடுத்துச் சென்றால் அது வேகமாக ஓடுமா, மெதுவாகவா?",
  "t3.bell":"கேளுங்கள்: ஒவ்வொரு முறையும் சரியான நேரத்தில் கயிற்றைச் சற்று இழுத்தால் மணி எப்படி அவ்வளவு உயரம் ஆடுகிறது?",
  "t4.swing":"உயரமாக ஆட, ஊஞ்சலின் சொந்த அலைவு நேரமான {T} s தாளத்தில் தள்ளுங்கள் அல்லது கால்களை வீசுங்கள்.",
  "t4.clock":"சுமார் 2 s அலைவு நேரம் கொண்ட ஊசல் ஒவ்வொரு வினாடிக்கும் ஒருமுறை டிக் அடிக்கும்; இதன் T = {T} s. குண்டைச் சற்று மேலோ கீழோ நகர்த்திக் கடிகாரம் சரிசெய்யப்படுகிறது.",
  "t4.moon":"நிலவின் ஈர்ப்பு பூமியின் ஈர்ப்பில் சுமார் ஆறில் ஒரு பங்கு, அதனால் அதே ஊசலுக்கு {TE} s க்குப் பதிலாக {T} s ஆகிறது.",
  "t4.bell":"மணி T = {T} s உடன் ஆடுகிறது. இந்தத் தாளத்தில் இழுத்தால் அலைவுகள் பெரிதாகின்றன: இதுவே ஒத்ததிர்வு.",
  "q1":"பலகையில்: {L} m நீள ஊசல் g = {g} m/s² உள்ள இடத்தில் ஆடுகிறது. அதன் அலைவு நேரம் என்ன?",
  "q2":"ஒரு தனி ஊசலின் நீளம் {L} m. பூமியில் (g = 9.8 m/s²) அதன் அலைவு நேரம் என்ன?",
  "q3":"பூமியில் (g = 9.8 m/s²) {T} s அலைவு நேரம் பெற ஊசலின் நீளம் எவ்வளவு இருக்க வேண்டும்?",
  "q4":"ஒரு ஊசலின் அலைவு நேரம் பூமியில் {T} s. நிலவில் (g = 1.62 m/s²) அது எவ்வளவு இருக்கும்?",
  "s4":"நீளம் அதே, அதனால் T, √(1 ÷ g) உடன் மாறுகிறது",
  "und.T":"T = {T} s → L = {L} m",
  "c.n":"{n} அலைவுகள்","c.moon":"நிலவு: g = {g} m/s²","c.earth":"பூமி","c.L":"நீளம் L (m)","c.T":"அலைவு நேரம் T (s)"
 },
 kn:{
  "sw.swing":"ಆಟದ ಮೈದಾನದ ಉಯ್ಯಾಲೆ {L} m (ಮೀಟರ್) ಉದ್ದದ ಹಗ್ಗಗಳಿಗೆ ನೇತಾಡುತ್ತಿದೆ.","sw.clock":"ಒಂದು ದೊಡ್ಡ ಗೋಡೆ ಗಡಿಯಾರದ ಲೋಲಕ {L} m ಉದ್ದ.","sw.moon":"{L} m ಉದ್ದದ ಲೋಲಕ ಗುರುತ್ವ ದುರ್ಬಲವಾಗಿರುವ ಚಂದ್ರನ ಮೇಲೆ ತೂಗಾಡುತ್ತದೆ.","sw.bell":"ಒಂದು ದೇವಾಲಯದ ಗಂಟೆ {L} m ಉದ್ದದ ಹಗ್ಗಕ್ಕೆ ನೇತಾಡುತ್ತಿದೆ.","sw.idea":"ಲೋಲಕದ <b>ಆವರ್ತ ಕಾಲ</b> ಎಂದರೆ ಒಂದು ಪೂರ್ಣ ಆಂದೋಲನಕ್ಕೆ, ಹೋಗಿ ಹಿಂದಿರುಗಲು, ಬೇಕಾದ ಸಮಯ. ಅದು <b>ಉದ್ದ</b> ಮತ್ತು ಗುರುತ್ವದ (ಇಲ್ಲಿ g = {g} m/s²) ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿಸಿದೆ, ಅದು ಎಷ್ಟು ಭಾರ ಎಂಬುದರ ಮೇಲಲ್ಲ.","sw.calc":"ಲೆಕ್ಕ: {L} ÷ {g} = {x}. ಅದರ ವರ್ಗಮೂಲ {sq}. 6.28 (ಅಂದರೆ 2 × π) ರಿಂದ ಗುಣಿಸಿದರೆ ಒಂದು ಆಂದೋಲನಕ್ಕೆ <b>{T} s</b> (ಸೆಕೆಂಡು) ಸಿಗುತ್ತದೆ.","sw.perMin":"ಆದ್ದರಿಂದ ಅದು ಪ್ರತಿ ನಿಮಿಷ ಸುಮಾರು {n} ಪೂರ್ಣ ಆಂದೋಲನಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಉದ್ದದ ಲೋಲಕ ನಿಧಾನವಾಗಿ ತೂಗುತ್ತದೆ; ನಾಲ್ಕು ಪಟ್ಟು ಉದ್ದ ಸಮಯವನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ.","sw.earth":"ಭೂಮಿಯ ಮೇಲೆ ಅದೇ ಲೋಲಕಕ್ಕೆ ಕೇವಲ {TE} s ಬೇಕಾಗುತ್ತಿತ್ತು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಉದ್ದವನ್ನು ಹೆಚ್ಚಿಸಿ ⏱ ಟೈಮರ್ ಕಡಿಮೆ ಆಂದೋಲನಗಳನ್ನು ಎಣಿಸುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸರಳ ಲೋಲಕ",
  "t5":"ಲೋಲಕ ಗಡಿಯಾರಗಳಿಗಿಂತ ಮೊದಲು ಜನರು ಸೂರ್ಯ ಗಡಿಯಾರ (ಕೋಲಿನ ನೆರಳು), ನೀರಿನ ಗಡಿಯಾರ (ಮಡಕೆಯಿಂದ ತೊಟ್ಟಿಕ್ಕುವ ನೀರು, ನಮ್ಮ ಘಟಿಕೆ) ಮತ್ತು ಮರಳು ಗಡಿಯಾರದಿಂದ ಸಮಯ ಅಳೆಯುತ್ತಿದ್ದರು. ತೂಗಾಡುವ ದೀಪ ಪ್ರತಿ ಬಾರಿ ಸಮಾನ ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ಗೆಲಿಲಿಯೋ ಗಮನಿಸಿದರು; ಅದರಿಂದ ಲೋಲಕ ಗಡಿಯಾರಗಳು ಬಂದವು.","t6":"ಸಮಯದ ಏಕಮಾನಗಳು: 60 ಸೆಕೆಂಡು = 1 ನಿಮಿಷ, 60 ನಿಮಿಷ = 1 ಗಂಟೆ, 24 ಗಂಟೆ = 1 ದಿನ. ಸಮಯದ SI ಏಕಮಾನ ಸೆಕೆಂಡು (s). ಈ ಲೋಲಕ: ಒಂದು ಆಂದೋಲನಕ್ಕೆ {T} s, ನಿಮಿಷಕ್ಕೆ {n} ಆಂದೋಲನಗಳು.",
  "fsub":"T = ಒಂದು ಪೂರ್ಣ ಆಂದೋಲನದ (ಹೋಗಿ ಹಿಂತಿರುಗುವುದು) ಆವರ್ತ ಕಾಲ (s) · L = ತೂಗುಬಿಂದುವಿನಿಂದ ಗುಂಡಿನ ಕೇಂದ್ರದವರೆಗಿನ ಉದ್ದ (m) · g = ಗುರುತ್ವ ವೇಗೋತ್ಕರ್ಷ (m/s²)",
  "idea":"ಲೋಲಕ ತೂಗಾಡುವ ಸಮಯ ಅದರ ಉದ್ದ ಮತ್ತು ಗುರುತ್ವವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸುತ್ತದೆ: ಉದ್ದದ ಲೋಲಕ ನಿಧಾನವಾಗಿ ತೂಗಾಡುತ್ತದೆ, ಹೆಚ್ಚು ಗುರುತ್ವ ಅದನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ. ಸಣ್ಣ ಆಂದೋಲನಗಳಿಗೆ ಗುಂಡಿನ ರಾಶಿ ಮತ್ತು ಆಂದೋಲನದ ಅಗಲ ಆವರ್ತ ಕಾಲವನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.",
  "p.L":"ಉದ್ದ L",
  "ex.swing":"🛝 ಆಟದ ಮೈದಾನದ ಉಯ್ಯಾಲೆ","ex.clock":"🕰️ ಲೋಲಕ ಗಡಿಯಾರ","ex.moon":"🌙 ಚಂದ್ರನ ಮೇಲೆ ಲೋಲಕ","ex.bell":"🔔 ಹಗ್ಗದಲ್ಲಿ ದೇವಸ್ಥಾನದ ಗಂಟೆ",
  "v.T":"ಆವರ್ತ ಕಾಲ T","v.f":"ಆವರ್ತನ f = 1/T","v.n":"ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಪೂರ್ಣ ಆಂದೋಲನಗಳು","v.TE":"ಇದೇ ಉದ್ದ ಭೂಮಿಯ ಮೇಲೆ (g = 9.8)",
  "t1":"T = 2π √(L ÷ g) = 2π √({L} ÷ {g}) = {T} s ಒಂದು ಪೂರ್ಣ ಆಂದೋಲನಕ್ಕೆ, ಹೋಗಿ ಹಿಂತಿರುಗಲು.",
  "t2":"ಅಂದರೆ ನಿಮಿಷಕ್ಕೆ {n} ಆಂದೋಲನಗಳು. ನಾಲ್ಕರಷ್ಟು ಉದ್ದ ({L4} m) ಆವರ್ತ ಕಾಲವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ {T4} s ಮಾಡುತ್ತದೆ.",
  "t3.swing":"ಕೇಳಿ: ಅದೇ ಉಯ್ಯಾಲೆಯಲ್ಲಿ ಭಾರವಾದ ವಯಸ್ಕರು ಸಣ್ಣ ಮಗುವಿಗಿಂತ ವೇಗವಾಗಿ ಮುಂದೆ-ಹಿಂದೆ ತೂಗುತ್ತಾರೆಯೇ?",
  "t3.clock":"ಕೇಳಿ: ಗಡಿಯಾರ ನಿಧಾನವಾಗಿ ನಡೆಯುತ್ತಿದೆ. ಗುಂಡನ್ನು ಮೇಲಕ್ಕೆ ಸರಿಸಬೇಕೇ, ಕೆಳಕ್ಕೆಯೇ?",
  "t3.moon":"ಕೇಳಿ: ಲೋಲಕ ಗಡಿಯಾರವನ್ನು ಚಂದ್ರನಿಗೆ ಒಯ್ದರೆ ಅದು ವೇಗವಾಗಿ ನಡೆಯುತ್ತದೆಯೇ, ನಿಧಾನವಾಗಿಯೇ?",
  "t3.bell":"ಕೇಳಿ: ಪ್ರತಿ ಬಾರಿ ಸರಿಯಾದ ಕ್ಷಣದಲ್ಲಿ ಹಗ್ಗವನ್ನು ಸ್ವಲ್ಪ ಎಳೆದರೆ ಗಂಟೆ ಅಷ್ಟು ಎತ್ತರಕ್ಕೆ ಹೇಗೆ ತೂಗಾಡುತ್ತದೆ?",
  "t4.swing":"ಎತ್ತರಕ್ಕೆ ತೂಗಲು ಉಯ್ಯಾಲೆಯ ಸ್ವಂತ ಆವರ್ತ ಕಾಲ {T} s ಲಯದಲ್ಲಿ ತಳ್ಳಿ ಅಥವಾ ಕಾಲು ಬೀಸಿ.",
  "t4.clock":"ಸುಮಾರು 2 s ಆವರ್ತ ಕಾಲದ ಲೋಲಕ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಒಮ್ಮೆ ಟಿಕ್ ಎನ್ನುತ್ತದೆ; ಇದರ T = {T} s. ಗುಂಡನ್ನು ಸ್ವಲ್ಪ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಸರಿಸಿ ಗಡಿಯಾರವನ್ನು ಸರಿಪಡಿಸುತ್ತಾರೆ.",
  "t4.moon":"ಚಂದ್ರನ ಮೇಲೆ ಗುರುತ್ವ ಭೂಮಿಯದರ ಸುಮಾರು ಆರನೇ ಒಂದು ಭಾಗ, ಹಾಗಾಗಿ ಅದೇ ಲೋಲಕಕ್ಕೆ {TE} s ಬದಲು {T} s ಬೇಕಾಗುತ್ತದೆ.",
  "t4.bell":"ಗಂಟೆ T = {T} s ನೊಂದಿಗೆ ತೂಗಾಡುತ್ತದೆ. ಈ ಲಯದಲ್ಲಿ ಎಳೆದರೆ ಆಂದೋಲನಗಳು ಬೆಳೆಯುತ್ತವೆ: ಇದೇ ಅನುರಣನ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} m ಉದ್ದದ ಲೋಲಕ g = {g} m/s² ಇರುವಲ್ಲಿ ತೂಗಾಡುತ್ತದೆ. ಅದರ ಆವರ್ತ ಕಾಲ ಎಷ್ಟು?",
  "q2":"ಒಂದು ಸರಳ ಲೋಲಕದ ಉದ್ದ {L} m. ಭೂಮಿಯ ಮೇಲೆ (g = 9.8 m/s²) ಅದರ ಆವರ್ತ ಕಾಲ ಎಷ್ಟು?",
  "q3":"ಭೂಮಿಯ ಮೇಲೆ (g = 9.8 m/s²) {T} s ಆವರ್ತ ಕಾಲ ಬೇಕಾದರೆ ಲೋಲಕ ಎಷ್ಟು ಉದ್ದವಿರಬೇಕು?",
  "q4":"ಒಂದು ಲೋಲಕದ ಆವರ್ತ ಕಾಲ ಭೂಮಿಯ ಮೇಲೆ {T} s. ಚಂದ್ರನ ಮೇಲೆ (g = 1.62 m/s²) ಅದು ಎಷ್ಟಾಗುತ್ತದೆ?",
  "s4":"ಉದ್ದ ಅದೇ, ಹಾಗಾಗಿ T, √(1 ÷ g) ಯೊಂದಿಗೆ ಬದಲಾಗುತ್ತದೆ",
  "und.T":"T = {T} s → L = {L} m",
  "c.n":"{n} ಆಂದೋಲನಗಳು","c.moon":"ಚಂದ್ರ: g = {g} m/s²","c.earth":"ಭೂಮಿ","c.L":"ಉದ್ದ L (m)","c.T":"ಆವರ್ತ ಕಾಲ T (s)"
 }
},
kw:{
  en:{law:["simple pendulum","pendulum","time period","period of a pendulum","oscillation","2π√"],
    ex:{swing:["playground swing","swing chains","on a swing","swing with"],clock:["grandfather clock","pendulum clock","tick-tock","clock pendulum"],moon:["pendulum on the moon","moon pendulum"],bell:["temple bell","church bell","bell rope","bell hanging","bell"]},
    param:{L:["length"]},pb:["simple pendulum","time period","grandfather clock","pendulum clock","temple bell","seconds pendulum","oscillation","one swing","each swing"],
    secpend:["seconds pendulum"],moonw:["moon","luna"]},
  es:{law:["péndulo simple","péndulo","periodo de oscilación","oscilación"],
    ex:{swing:["columpio"],clock:["reloj de péndulo","reloj de pared","reloj del abuelo"],moon:["péndulo en la luna"],bell:["campana del templo","campana"]},
    param:{L:["longitud"]},pb:["péndulo simple","reloj de péndulo","periodo de oscilación","campana del templo"],secpend:["péndulo de segundos"],moonw:[]},
  hi:{law:["सरल लोलक","लोलक","आवर्तकाल","दोलन"],
    ex:{swing:["झूला","झूले"],clock:["लोलक घड़ी","दीवार घड़ी","घड़ी का लोलक"],moon:["चंद्रमा पर लोलक","चाँद पर लोलक"],bell:["मंदिर की घंटी","घंटी"]},
    param:{L:["लंबाई"]},pb:["सरल लोलक","लोलक घड़ी","आवर्तकाल","मंदिर की घंटी"],secpend:["सेकंड लोलक"],moonw:["चंद्र","चाँद","चांद"]},
  te:{law:["లఘు లోలక","లోలక","ఆవర్తన కాల","డోలన"],
    ex:{swing:["ఊయల","ఉయ్యాల"],clock:["లోలక గడియార","గోడ గడియార"],moon:["చంద్రునిపై లోలక","చంద్రుడిపై లోలక"],bell:["గుడి గంట","ఆలయ గంట"]},
    param:{L:["పొడవు"]},pb:["లఘు లోలక","లోలక గడియార","ఆవర్తన కాల","గుడి గంట"],secpend:["సెకన్ల లోలక"],moonw:["చంద్ర"]},
  ta:{law:["தனி ஊசல","ஊசல","அலைவு நேர","அலைவு"],
    ex:{swing:["ஊஞ்சல"],clock:["ஊசல் கடிகார","சுவர் கடிகார"],moon:["நிலவில் ஊசல","சந்திரனில் ஊசல"],bell:["கோயில் மணி","ஆலய மணி"]},
    param:{L:["நீளம்"]},pb:["தனி ஊசல","ஊசல் கடிகார","அலைவு நேர","கோயில் மணி"],secpend:["வினாடி ஊசல"],moonw:["நிலவ","நிலா","சந்திர"]},
  kn:{law:["ಸರಳ ಲೋಲಕ","ಲೋಲಕ","ಆವರ್ತ ಕಾಲ","ಆಂದೋಲನ"],
    ex:{swing:["ಉಯ್ಯಾಲೆ","ಜೋಕಾಲಿ"],clock:["ಲೋಲಕ ಗಡಿಯಾರ","ಗೋಡೆ ಗಡಿಯಾರ"],moon:["ಚಂದ್ರನ ಮೇಲೆ ಲೋಲಕ"],bell:["ದೇವಸ್ಥಾನದ ಗಂಟೆ","ದೇವಾಲಯದ ಗಂಟೆ"]},
    param:{L:["ಉದ್ದ"]},pb:["ಸರಳ ಲೋಲಕ","ಲೋಲಕ ಗಡಿಯಾರ","ಆವರ್ತ ಕಾಲ","ದೇವಸ್ಥಾನದ ಗಂಟೆ"],secpend:["ಸೆಕೆಂಡ್ ಲೋಲಕ"],moonw:["ಚಂದ್ರ"]}
}
});
})(window.TB);
