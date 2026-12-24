// Impulse & Force-Time (F·Δt = Δp) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='impulse', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8;
// a stopping time ("in 0.15 s", "50 ms"): the shared parser has no time kind
const MS_RE=/(\d+(?:\.\d+)?)\s*(ms|millisec\w*|milisegundos?|मिलीसेकंड|మిల్లీసెకన్ల|மில்லி\s?வினாடி|ಮಿಲಿಸೆಕೆಂಡ್)(?![a-z])/;
const TIME_RE=/(\d+(?:\.\d+)?)\s*(s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|సెకండ్ల|வினாடி|நொடி|ಸೆಕೆಂಡ್)(?![a-z])/;
// half-sine force pulse with average force F over Δt: peak = π/2 × F
function pulse(c,X,Y,dt,F,upto){ const n=36, Fp=Math.PI/2*F; c.beginPath(); c.moveTo(X(0),Y(0)); for(let i=0;i<=n;i++){ const tt=dt*upto*i/n; c.lineTo(X(tt),Y(Fp*Math.sin(Math.PI*tt/dt))); } c.lineTo(X(dt*upto),Y(0)); c.closePath(); }
TB.topic({
id:ID, subj:'phy', ord:7.1, short:"F·Δt = Δp",
hint:["mass","speed"],
route:[{re:'impulse|f\\s*[·×x*]?\\s*δt|δp\\s*=|force[- –]time|change (in|of) momentum|stopping time', kw:'ib', s:9}],   // impulse words beat Momentum's "momentum", Hooke's "landing" and Free Fall's "dropped"
formula:'F = Δp ÷ Δt = m·v ÷ Δt',
params:{ m:{l:'p.m',u:'kg',min:0.05,max:2000,step:0.01,kind:'mass'}, v:{l:'p.v',u:'m/s',min:0.5,max:40,step:0.5,kind:'speed'}, dt:{l:'p.dt',u:'s',min:0.001,max:2,step:0.001} },
examples:[   // hard = the stopping time without the cushion (dashboard, stiff hands, stiff legs, bare floor)
  {id:'airbag',set:{m:60,v:15,dt:0.15},hard:0.01},
  {id:'catch',set:{m:0.16,v:25,dt:0.1},hard:0.01},
  {id:'landing',set:{m:50,v:5,dt:0.3},hard:0.02},
  {id:'egg',set:{m:0.06,v:6,dt:0.05},hard:0.002}
],
calc(p){ const dp=p.m*p.v, F=dp/p.dt; return {dp,F,Wt:p.m*G,n:F/(p.m*G)}; },
vals(p,r,ex){ const h=ex.hard||0.01; return [[tx('v.dp'),fmt(r.dp)+' kg·m/s'],[tx('v.dt'),fmt(p.dt)+' s'],[tx('v.F'),fmt(r.F)+' N'],[tx('v.n'),'× '+fmt(r.n)],
  [tx('v.Fh',{h:tx('h.'+ex.id)}),fmt(r.dp/h)+' N ('+fmt(h)+' s)']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const h=ex.hard||0.01, m=fmt(p.m), v=fmt(p.v), dt=fmt(p.dt), dp=fmt(r.dp), F=fmt(r.F), pr=s=>+String(s).replace(/,/g,''), out=[], S=(k,v)=>tx('sw.'+k,v), id=['airbag','catch','landing','egg'].includes(ex.id)?ex.id:'airbag';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages).
  out.push(S('ex_'+id,{m,v,dt})+' '+S('units'));
  out.push(S('idea'));
  out.push(S('calc',{m,v,dp,dt,e:Math.abs(pr(dp)/p.dt-pr(F))<=pr(F)*1e-9+1e-9?'=':'≈',f:F,n:fmt(r.n)}));
  out.push(S('hard_'+id,{h:fmt(h),dp,fh:fmt(r.dp/h)})+(p.dt>h?S('bigger',{k:fmt(p.dt/h)}):'')+S('dot')+' '+S('why_'+id));
  if(p.dt<h) out.push(S('worse',{dt}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const h=ex.hard||0.01; return [tx('t1',{m:fmt(p.m),v:fmt(p.v),dp:fmt(r.dp),dt:fmt(p.dt),F:fmt(r.F)}),
  tx('t2',{h:tx('h.'+ex.id),th:fmt(h),Fh:fmt(r.dp/h)}), tx('t3'), tx('t4.'+ex.id,{n:fmt(r.n),F:fmt(r.F)}), tx('t5',{F:fmt(r.F),F2:fmt(r.F/2),t2:fmt(2*p.dt),d:fmt(p.v*p.dt)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, LOOP=5.5, tt=done?LOOP:t%LOOP, a=clamp(tt/1.4,0,1), s=done?1:clamp((tt-1.4)/1.6,0,1);
  const sd=clamp(14+40*Math.log10(1+p.dt*60),14,110), dpos=sd*(1-(1-s)*(1-s)), ink=THEME.ink, hard=ex.hard||0.01;
  if(ex.id==='catch'){
    c.fillStyle='#66bb6a'; c.fillRect(0,470,560,70); c.fillStyle='#e8d9a8'; c.fillRect(300,470,260,70);
    person(c,140,470,1.6,'#eceff1'); const hx=clamp(250-dpos,120,260), by=330;
    c.strokeStyle='#eceff1'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(140,355); c.lineTo(hx-4,by+6); c.stroke();
    const bx=s>0?hx+6:520-(520-hx-6)*a; c.fillStyle='#c62828'; c.beginPath(); c.arc(bx,by,12,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.beginPath(); c.arc(bx,by,12,-1,1); c.stroke();
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(hx,by+4,10,0,7); c.fill();
    if(s>0&&s<1) arrow(c,hx-20,by-30,hx-20-clamp(20+r.n,20,70),by-30,THEME.force);
  } else if(ex.id==='landing'){
    c.fillStyle='#8d6e63'; c.fillRect(0,470,560,70); c.fillStyle='#a1887f'; c.fillRect(380,250,180,220);
    const feet=470-200*(1-a), bend=s*clamp(sd/80,0.3,1), cx=260, hip=feet-74+bend*34, knee=feet-38;
    c.strokeStyle='#ff7043'; c.fillStyle='#ff7043'; c.lineWidth=7; c.lineCap='round';
    c.beginPath(); c.moveTo(cx-12,feet); c.lineTo(cx+bend*26,knee); c.lineTo(cx,hip); c.lineTo(cx+bend*10,hip-60); c.stroke();
    c.beginPath(); c.arc(cx+bend*12,hip-78,13,0,7); c.fill(); c.beginPath(); c.moveTo(cx+bend*10,hip-50); c.lineTo(cx+30,hip-30-bend*10); c.moveTo(cx+bend*10,hip-50); c.lineTo(cx-28,hip-34); c.stroke();
    if(s>0&&s<1) arrow(c,cx-60,470,cx-60,470-clamp(20+r.n*8,20,120),THEME.force);
  } else if(ex.id==='egg'){
    c.fillStyle='#8d6e63'; c.fillRect(0,470,560,70); c.fillStyle='#ffe082'; const top=400+dpos*0.5; rr(c,160,top,220,470-top,10); c.fill();
    c.strokeStyle='#ffca28'; c.lineWidth=2; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(170,top+12+i*14*(470-top)/70); c.lineTo(370,top+12+i*14*(470-top)/70); c.stroke(); }
    const ey=s>0?top-26:110+(400-26-110)*a*a; c.fillStyle='#fff8e1'; c.beginPath(); c.ellipse(270,ey,20,26,0,0,7); c.fill(); c.strokeStyle='#bcaaa4'; c.lineWidth=2; c.stroke();
    c.fillStyle='#795548'; c.fillRect(400,120,30,350); c.fillRect(380,120,90,12);
  } else {
    c.fillStyle='#455a64'; c.fillRect(0,450,560,90); c.fillStyle='#90a4ae'; rr(c,20,140,520,300,30); c.fill(); c.fillStyle='#bbdefb'; rr(c,50,160,440,110,16); c.fill();
    c.fillStyle='#37474f'; c.fillRect(460,250,70,170); c.strokeStyle='#263238'; c.lineWidth=6; c.beginPath(); c.arc(450,280,28,0,7); c.stroke();
    c.fillStyle='#6d4c41'; rr(c,100,250,36,170,10); c.fill(); rr(c,100,392,150,28,8); c.fill();
    const x=150*a+dpos; const bag=clamp((a-0.75)/0.25,0,1)*60;
    if(bag>0){ c.fillStyle='rgba(250,250,250,0.92)'; c.beginPath(); c.ellipse(430-bag*0.5,250,Math.max(6,bag*0.55-dpos*0.15),bag*0.9,0,0,7); c.fill(); c.strokeStyle='#cfd8dc'; c.lineWidth=2; c.stroke(); }
    c.save(); c.translate(x,0); c.strokeStyle='#ef6c00'; c.fillStyle='#ef6c00'; c.lineWidth=12; c.lineCap='round';
    c.beginPath(); c.moveTo(150,380); c.lineTo(178,280); c.stroke(); c.beginPath(); c.arc(186,250,20,0,7); c.fill(); c.lineWidth=8; c.beginPath(); c.moveTo(176,300); c.lineTo(230,320); c.stroke(); c.restore();
    c.strokeStyle='#212121'; c.lineWidth=5; c.beginPath(); c.moveTo(130,260); c.lineTo(190+x*0.4,390); c.stroke();
  }
  label(c,s<1?'v = '+fmt(p.v*(1-s))+' m/s':'v = 0',150,40,THEME.vel,16);
  label(c,'Δt = '+fmt(p.dt)+' s',390,40,THEME.gold,16);
  // force–time graph: the same area (Δp) for this stop and for the hard stop
  const gx=600, gw=320, gy=470, gh=210, tmax=Math.max(p.dt,hard)*1.15, Fp=Math.PI/2*r.F, Fph=Math.PI/2*r.dp/hard, Fax=Fp*1.3;
  const X=x=>gx+gw*clamp(x/tmax,0,1), Y=F=>gy-gh*clamp(F/Fax,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-40,gy-gh-58,gw+64,gh+104,12); c.fill();
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  c.save(); c.strokeStyle=THEME.fric; c.lineWidth=2.5; c.setLineDash([6,4]); c.beginPath(); c.rect(gx,gy-gh-2,gw,gh+4); c.clip(); pulse(c,X,Y,hard,r.dp/hard,1); c.stroke(); c.restore();
  if(Fph>Fax) label(c,'↑ '+fmt(r.dp/hard)+' N',clamp(X(hard/2),gx+40,gx+gw),gy-gh+12,THEME.fric,13,'left');
  c.strokeStyle=THEME.vel; c.lineWidth=2; pulse(c,X,Y,p.dt,r.F,1); c.stroke();
  if(s>0){ c.fillStyle=THEME.path; pulse(c,X,Y,p.dt,r.F,s); c.fill(); }
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(0),Y(r.F)); c.lineTo(X(p.dt),Y(r.F)); c.stroke(); c.setLineDash([]);
  label(c,'F = '+fmt(r.F)+' N',clamp(X(p.dt)+8,gx,gx+gw),Y(r.F),THEME.gold,13,'left');
  label(c,tx('c.area',{dp:fmt(r.dp)}),gx+gw/2,gy+44,THEME.vel,13);
  label(c,tx('c.this'),gx-30,gy-gh-38,THEME.vel,13,'left'); label(c,tx('h.'+ex.id),gx+gw+20,gy-gh-38,THEME.fric,13,'right');
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.time'),gx+gw/2,gy+6,gw); c.restore();
  label(c,tx('c.force'),gx-30,gy-gh-12,THEME.muted,12,'left');
  readout(c,['Δp = m·v = '+fmt(r.dp)+' kg·m/s','F = Δp ÷ Δt = '+fmt(r.F)+' N','F·Δt = '+fmt(r.dp)+' N·s'],W-330,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),v:fmt(p.v),dt:fmt(p.dt)}),steps:[`Δp = m × v = ${fmt(p.m)} × ${fmt(p.v)} = ${fmt(r.dp)} kg·m/s`,`F = Δp ÷ Δt = ${fmt(r.dp)} ÷ ${fmt(p.dt)}`],ans:`F = ${fmt(r.F)} N`};
  const F2=pick([100,200,250,400]), t2=pick([0.01,0.02,0.05]);
  const q2={q:tx('q2',{F:F2,t:t2}),steps:['J = F × Δt',`J = ${F2} × ${t2}`],ans:`J = ${fmt(F2*t2)} N·s`};
  const m3=pick([20,40,50]), v3=pick([2,3,4]), F3=pick([100,200,400]);
  const q3={q:tx('q3',{m:m3,v:v3,F:F3}),steps:[`Δp = ${m3} × ${v3} = ${m3*v3} kg·m/s`,`Δt = Δp ÷ F = ${m3*v3} ÷ ${F3}`],ans:`Δt = ${fmt(m3*v3/F3)} s`};
  const m4=pick([40,50,60]), v4=pick([4,5,6]), a4=pick([0.02,0.04]), b4=pick([0.2,0.4]), d4=m4*v4;
  const q4={q:tx('q4',{m:m4,v:v4,t1:a4,t2:b4}),steps:[`Δp = ${m4} × ${v4} = ${d4} kg·m/s`,`F₁ = ${d4} ÷ ${a4} = ${fmt(d4/a4)} N`,`F₂ = ${d4} ÷ ${b4} = ${fmt(d4/b4)} N`],ans:`F₁ = ${fmt(d4/a4)} N · F₂ = ${fmt(d4/b4)} N`};
  const m5=pick([2,5,10]), v5=pick([3,4,6]), F5=pick([100,200,500]), t5=m5*v5/F5;
  const q5={q:tx('q5',{m:m5,v:v5,F:F5}),steps:[`Δp = ${m5} × ${v5} = ${m5*v5} kg·m/s`,`Δt ≥ Δp ÷ F = ${m5*v5} ÷ ${F5} = ${fmt(t5)} s`,`d ≈ v × Δt ÷ 2 = ${v5} × ${fmt(t5)} ÷ 2 = ${fmt(v5*t5/2)} m`],ans:tx('a5',{t:fmt(t5),d:fmt(v5*t5/2)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f);
  const vs=x.byKind('speed'); if(vs[0]) setP('v',vs[0].v*vs[0].f);
  const mm=MS_RE.exec(q); if(mm){ take(+mm[1]); setP('dt',+mm[1]/1000); return; }
  const tm=TIME_RE.exec(q); if(tm){ take(+tm[1]); setP('dt',+tm[1]); }
},
tests:[
  ["en","airbag stops a 60 kg passenger moving at 15 m/s in 0.15 s","airbag",{"m":60,"v":15,"dt":0.15}],
  ["en","cricketer pulls the hands back to catch a 160 g ball at 25 m/s over 0.1 s","catch",{"m":0.16,"v":25,"dt":0.1}],
  ["en","now halve the time","catch",{"dt":0.05}],
  ["en","a 50 kg student lands at 5 m/s and bends the knees, the stop takes 0.3 s","landing",{"m":50,"v":5,"dt":0.3}],
  ["en","egg drop: a 60 g egg hits padding at 6 m/s and stops in 50 ms","egg",{"m":0.06,"v":6,"dt":0.05}],
  ["en","impulse in a car crash: what force stops a 1000 kg car at 20 m/s in 2 s","airbag",{"m":1000,"v":20,"dt":2}],
  ["es","una bolsa de aire detiene a un pasajero de 60 kg que va a 15 m/s en 0.15 s","airbag",{"m":60,"v":15,"dt":0.15}],
  ["es","huevo de 60 g cae sobre un acolchado a 6 m/s y se detiene en 0.05 segundos","egg",{"m":0.06,"v":6,"dt":0.05}],
  ["hi","कैच लेते समय हाथ पीछे खींचे: 160 g की क्रिकेट गेंद 25 m/s, 0.1 सेकंड में रुकी","catch",{"m":0.16,"v":25,"dt":0.1}],
  ["te","50 కిలోల విద్యార్థి 5 m/s వేగంతో దూకి మోకాళ్ళు వంచి 0.3 సెకన్లలో ఆగుతాడు","landing",{"m":50,"v":5,"dt":0.3}],
  ["ta","60 g முட்டை 6 m/s வேகத்தில் மெத்தை மீது விழுந்து 0.05 வினாடியில் நிற்கிறது","egg",{"m":0.06,"v":6,"dt":0.05}],
  ["kn","ಏರ್‌ಬ್ಯಾಗ್ 60 kg ಪ್ರಯಾಣಿಕನನ್ನು 15 m/s ವೇಗದಿಂದ 0.15 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ನಿಲ್ಲಿಸುತ್ತದೆ","airbag",{"m":60,"v":15,"dt":0.15}]
],
i18n:{
 en:{
   "sw.ex_airbag":"In a crash, a {m} kg person moving at {v} m/s is stopped by an airbag in {dt} s.","sw.ex_catch":"A {m} kg cricket ball at {v} m/s is caught and stopped in {dt} s.","sw.ex_landing":"A {m} kg gymnast lands at {v} m/s and bends the knees, stopping in {dt} s.","sw.ex_egg":"A {m} kg egg falls at {v} m/s onto padding and stops in {dt} s.","sw.units":"(kg: kilograms; m/s: metres each second; s: seconds.)","sw.idea":"To stop something you must take away its <b>momentum</b> (mass × speed). The <b>longer</b> the stop takes, the <b>smaller</b> the force needed.","sw.calc":"Momentum = {m} × {v} = <b>{dp}</b> kg·m/s. Force = momentum ÷ stopping time = {dp} ÷ {dt} {e} <b>{f} N</b> (newtons), which is {n} times its own weight.","sw.hard_airbag":"Hitting the dashboard it would stop in only {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_catch":"With stiff hands it would stop in only {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_landing":"With stiff legs it would stop in only {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_egg":"On a bare floor it would stop in only {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.bigger":", {k} times bigger","sw.dot":".","sw.why_airbag":"That is why airbags and seat belts save lives: always wear the belt.","sw.why_catch":"That is why you pull your hands back when you catch.","sw.why_landing":"That is why you bend your knees when you land.","sw.why_egg":"An egg shell cracks at a few tens of newtons, so the padding matters.","sw.worse":"Careful: {dt} s is even shorter than the hard stop, so the \"cushion\" here would make things worse, not better.","sw.try":"Try it: double the stopping time slider and watch the force on the graph halve.",
  "name":"Impulse & Force-Time",
  "fsub":"impulse F·Δt = change in momentum Δp: the same Δp over a longer time needs a smaller force",
  "idea":"To stop a moving object you must remove its momentum m·v. Stretch the stopping time and the force becomes smaller.",
  "p.m":"mass m","p.v":"speed before the stop v","p.dt":"stopping time Δt",
  "ex.airbag":"🚗 Airbag in a car","ex.catch":"🏏 Catching a cricket ball","ex.landing":"🤸 Landing with bent knees","ex.egg":"🥚 Egg drop with padding",
  "h.airbag":"dashboard","h.catch":"stiff hands","h.landing":"stiff legs","h.egg":"bare floor",
  "v.dp":"momentum to remove Δp","v.dt":"stopping time Δt","v.F":"average force F","v.n":"force ÷ own weight","v.Fh":"force on the {h}",
  "t1":"Δp = m × v = {m} × {v} = {dp} kg·m/s. Removing it in {dt} s needs an average force F = Δp ÷ Δt = {F} N.",
  "t2":"With a {h} the stop takes only {th} s, so F = {Fh} N. Both graphs have the same area (the same Δp): a longer stop means a smaller force.",
  "t3":"Ask: why does a cricketer pull the hands back while catching? (It makes Δt longer, so the force on the hands is smaller.)",
  "t4.airbag":"The airbag and seat belt stretch the stop to about 0.1–0.2 s. Even so the force is {n} times the person's weight: always wear the seat belt.",
  "t4.catch":"Moving the hands back with the ball spreads the stop over a longer time, so the catch stings less. The force here is {F} N.",
  "t4.landing":"Bending the knees makes the landing last longer, so the force on the legs is about {n} times body weight instead of far more.",
  "t4.egg":"Padding lets the egg slow down over a longer time. Here the force is {F} N; an egg shell usually cracks at a few tens of newtons.",
  "q1":"On the board: a {m} kg object moving at {v} m/s is stopped in {dt} s. What average force stops it?",
  "q2":"A bat pushes a ball with an average force of {F} N for {t} s. What impulse does the ball get?",
  "q3":"A {m} kg trolley moving at {v} m/s is stopped by a buffer with an average force of {F} N. How long does the stop take?",
  "q4":"A {m} kg person lands at {v} m/s. With stiff legs the stop takes {t1} s; with bent knees it takes {t2} s. Find both forces.",
  "t5":"Design and improve: to halve the force now ({F} N → {F2} N) the stop must last {t2} s, so the padding must crush over about {d} m. Engineers set a force limit, build, test (egg drop, crash test), measure, then change the material or thickness and test again.","q5":"Design a crash pad: a {m} kg package hits the floor at {v} m/s, and the force on it must stay below {F} N. What is the shortest allowed stopping time, and about how far must the foam crush (d ≈ v·Δt ÷ 2)?","a5":"Δt ≥ {t} s · foam crushes about {d} m",
  "c.time":"time (s)","c.force":"force (N)","c.this":"this stop","c.area":"area = Δp = {dp} N·s"
 },
 es:{
   "sw.ex_airbag":"En un choque, un airbag detiene en {dt} s a una persona de {m} kg que va a {v} m/s.","sw.ex_catch":"Una pelota de críquet de {m} kg a {v} m/s se atrapa y se detiene en {dt} s.","sw.ex_landing":"Una gimnasta de {m} kg aterriza a {v} m/s y dobla las rodillas, deteniéndose en {dt} s.","sw.ex_egg":"Un huevo de {m} kg cae a {v} m/s sobre un acolchado y se detiene en {dt} s.","sw.units":"(kg: kilogramos; m/s: metros cada segundo; s: segundos.)","sw.idea":"Para detener algo hay que quitarle su <b>cantidad de movimiento</b> (masa × rapidez). Cuanto <b>más</b> dura la frenada, <b>menor</b> es la fuerza necesaria.","sw.calc":"Cantidad de movimiento = {m} × {v} = <b>{dp}</b> kg·m/s. Fuerza = cantidad de movimiento ÷ tiempo de frenado = {dp} ÷ {dt} {e} <b>{f} N</b> (newtons), que es {n} veces su propio peso.","sw.hard_airbag":"Al chocar contra el salpicadero, se detendría en solo {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_catch":"Con las manos rígidas, se detendría en solo {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_landing":"Con las piernas rígidas, se detendría en solo {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_egg":"Sobre un suelo desnudo, se detendría en solo {h} s: {dp} ÷ {h} = <b>{fh} N</b>","sw.bigger":", {k} veces mayor","sw.dot":".","sw.why_airbag":"Por eso los airbags y los cinturones salvan vidas: ponte siempre el cinturón.","sw.why_catch":"Por eso echas las manos hacia atrás al atrapar.","sw.why_landing":"Por eso doblas las rodillas al aterrizar.","sw.why_egg":"La cáscara de un huevo se rompe con unas decenas de newtons, así que el acolchado importa.","sw.worse":"Cuidado: {dt} s es aún más corto que la frenada brusca, así que aquí el \"cojín\" empeoraría las cosas en vez de mejorarlas.","sw.try":"Pruébalo: duplica el control del tiempo de frenado y mira cómo la fuerza de la gráfica se reduce a la mitad.",
  "name":"Impulso y fuerza-tiempo",
  "fsub":"impulso F·Δt = cambio de momento Δp: el mismo Δp en más tiempo necesita menos fuerza",
  "idea":"Para detener un objeto hay que quitarle su momento m·v. Si el tiempo de frenado es más largo, la fuerza es más pequeña.",
  "p.m":"masa m","p.v":"rapidez antes de parar v","p.dt":"tiempo de frenado Δt",
  "ex.airbag":"🚗 Bolsa de aire del coche","ex.catch":"🏏 Atrapar una pelota de críquet","ex.landing":"🤸 Aterrizar con las rodillas dobladas","ex.egg":"🥚 Huevo que cae sobre acolchado",
  "h.airbag":"salpicadero","h.catch":"manos rígidas","h.landing":"piernas rígidas","h.egg":"suelo duro",
  "v.dp":"momento que hay que quitar Δp","v.dt":"tiempo de frenado Δt","v.F":"fuerza media F","v.n":"fuerza ÷ peso propio","v.Fh":"fuerza contra: {h}",
  "t1":"Δp = m × v = {m} × {v} = {dp} kg·m/s. Quitarlo en {dt} s necesita una fuerza media F = Δp ÷ Δt = {F} N.",
  "t2":"Contra {h} la parada dura solo {th} s, así que F = {Fh} N. Las dos gráficas tienen la misma área (el mismo Δp): parar más despacio significa menos fuerza.",
  "t3":"Pregunta: ¿por qué el jugador de críquet echa las manos hacia atrás al atrapar? (Alarga Δt, así la fuerza sobre las manos es menor.)",
  "t4.airbag":"La bolsa de aire y el cinturón alargan la parada a unos 0,1–0,2 s. Aun así la fuerza es {n} veces el peso de la persona: usa siempre el cinturón.",
  "t4.catch":"Mover las manos hacia atrás con la pelota reparte la parada en más tiempo y duele menos. Aquí la fuerza es {F} N.",
  "t4.landing":"Doblar las rodillas alarga el aterrizaje, así la fuerza en las piernas es unas {n} veces el peso del cuerpo y no mucho más.",
  "t4.egg":"El acolchado deja que el huevo frene en más tiempo. Aquí la fuerza es {F} N; una cáscara suele romperse con unas decenas de newtons.",
  "q1":"En la pizarra: un objeto de {m} kg que va a {v} m/s se detiene en {dt} s. ¿Qué fuerza media lo detiene?",
  "q2":"Un bate empuja una pelota con una fuerza media de {F} N durante {t} s. ¿Qué impulso recibe la pelota?",
  "q3":"Un carrito de {m} kg que va a {v} m/s se detiene contra un tope con una fuerza media de {F} N. ¿Cuánto dura la parada?",
  "q4":"Una persona de {m} kg aterriza a {v} m/s. Con las piernas rígidas la parada dura {t1} s; con las rodillas dobladas, {t2} s. Halla las dos fuerzas.",
  "t5":"Diseña y mejora: para reducir la fuerza a la mitad ({F} N → {F2} N) la parada debe durar {t2} s, así que el acolchado debe aplastarse unos {d} m. Los ingenieros fijan un límite de fuerza, construyen, prueban (caída de un huevo, prueba de choque), miden y luego cambian el material o el grosor y prueban otra vez.","q5":"Diseña un acolchado: un paquete de {m} kg golpea el suelo a {v} m/s y la fuerza sobre él debe quedar por debajo de {F} N. ¿Cuál es el tiempo de parada mínimo y cuánto debe aplastarse la espuma (d ≈ v·Δt ÷ 2)?","a5":"Δt ≥ {t} s · la espuma se aplasta unos {d} m",
  "c.time":"tiempo (s)","c.force":"fuerza (N)","c.this":"esta parada","c.area":"área = Δp = {dp} N·s"
 },
 hi:{
   "sw.ex_airbag":"टक्कर में {v} m/s से चल रहे {m} kg के व्यक्ति को एयरबैग {dt} s में रोक देता है।","sw.ex_catch":"{v} m/s से आती {m} kg की क्रिकेट गेंद पकड़ी जाती है और {dt} s में रुक जाती है।","sw.ex_landing":"{m} kg का एक जिमनास्ट {v} m/s से उतरता है और घुटने मोड़कर {dt} s में रुकता है।","sw.ex_egg":"{m} kg का एक अंडा {v} m/s से गद्दी पर गिरता है और {dt} s में रुकता है।","sw.units":"(kg: किलोग्राम; m/s: हर सेकंड इतने मीटर; s: सेकंड।)","sw.idea":"किसी चीज़ को रोकने के लिए उसका <b>संवेग</b> (द्रव्यमान × चाल) हटाना पड़ता है। रुकने में जितना <b>ज़्यादा</b> समय, उतना <b>कम</b> बल चाहिए।","sw.calc":"संवेग = {m} × {v} = <b>{dp}</b> kg·m/s। बल = संवेग ÷ रुकने का समय = {dp} ÷ {dt} {e} <b>{f} N</b> (न्यूटन), जो उसके अपने भार का {n} गुना है।","sw.hard_airbag":"डैशबोर्ड से टकराने पर यह सिर्फ़ {h} s में रुकता: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_catch":"सख़्त हाथों से यह सिर्फ़ {h} s में रुकता: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_landing":"सख़्त पैरों से यह सिर्फ़ {h} s में रुकता: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_egg":"नंगे फ़र्श पर यह सिर्फ़ {h} s में रुकता: {dp} ÷ {h} = <b>{fh} N</b>","sw.bigger":", {k} गुना ज़्यादा","sw.dot":"।","sw.why_airbag":"इसीलिए एयरबैग और सीट बेल्ट जान बचाते हैं: हमेशा बेल्ट लगाओ।","sw.why_catch":"इसीलिए पकड़ते समय तुम हाथ पीछे खींचते हो।","sw.why_landing":"इसीलिए उतरते समय तुम घुटने मोड़ते हो।","sw.why_egg":"अंडे का छिलका कुछ दसियों न्यूटन पर ही टूट जाता है, इसलिए गद्दी ज़रूरी है।","sw.worse":"सावधान: {dt} s तो कठोर रुकावट से भी कम है, इसलिए यहाँ \"गद्दी\" हालत सुधारने के बजाय बिगाड़ देगी।","sw.try":"करके देखो: रुकने के समय वाले स्लाइडर को दोगुना करो और ग्राफ़ पर बल को आधा होते देखो।",
  "name":"आवेग और बल-समय",
  "fsub":"आवेग F·Δt = संवेग में परिवर्तन Δp: वही Δp अधिक समय में रोकने पर कम बल लगता है",
  "idea":"किसी चलती वस्तु को रोकने के लिए उसका संवेग m·v हटाना पड़ता है। रुकने का समय बढ़ाएँ तो बल कम हो जाता है।",
  "p.m":"द्रव्यमान m","p.v":"रुकने से पहले चाल v","p.dt":"रुकने का समय Δt",
  "ex.airbag":"🚗 कार का एयरबैग","ex.catch":"🏏 क्रिकेट गेंद का कैच","ex.landing":"🤸 घुटने मोड़कर उतरना","ex.egg":"🥚 गद्दी पर गिरता अंडा",
  "h.airbag":"डैशबोर्ड","h.catch":"कड़े हाथ","h.landing":"सीधे पैर","h.egg":"कठोर फ़र्श",
  "v.dp":"हटाना है संवेग Δp","v.dt":"रुकने का समय Δt","v.F":"औसत बल F","v.n":"बल ÷ अपना भार","v.Fh":"{h} से टकराने पर बल",
  "t1":"Δp = m × v = {m} × {v} = {dp} kg·m/s. इसे {dt} s में हटाने के लिए औसत बल F = Δp ÷ Δt = {F} N चाहिए।",
  "t2":"{h} पर रुकने में केवल {th} s लगते हैं, तो F = {Fh} N. दोनों ग्राफ़ का क्षेत्रफल समान है (वही Δp): ज़्यादा समय यानी कम बल।",
  "t3":"पूछिए: कैच लेते समय क्रिकेट खिलाड़ी हाथ पीछे क्यों खींचता है? (इससे Δt बढ़ता है, इसलिए हाथों पर बल कम लगता है।)",
  "t4.airbag":"एयरबैग और सीट बेल्ट रुकने का समय लगभग 0.1–0.2 s कर देते हैं। फिर भी बल व्यक्ति के भार का {n} गुना है: सीट बेल्ट हमेशा लगाएँ।",
  "t4.catch":"गेंद के साथ हाथ पीछे ले जाने से रुकना लंबे समय में होता है, इसलिए हाथ कम चुभते हैं। यहाँ बल {F} N है।",
  "t4.landing":"घुटने मोड़ने से उतरने में ज़्यादा समय लगता है, इसलिए पैरों पर बल शरीर के भार का लगभग {n} गुना ही रहता है।",
  "t4.egg":"गद्दी अंडे को ज़्यादा समय में धीमा होने देती है। यहाँ बल {F} N है; अंडे का छिलका आमतौर पर कुछ दर्जन न्यूटन पर टूट जाता है।",
  "q1":"बोर्ड पर: {v} m/s से चल रही {m} kg की वस्तु {dt} s में रुक जाती है। उसे कितना औसत बल रोकता है?",
  "q2":"बल्ला गेंद को {t} s तक {F} N के औसत बल से धकेलता है। गेंद को कितना आवेग मिलता है?",
  "q3":"{v} m/s से चल रही {m} kg की ट्रॉली को एक बफ़र {F} N के औसत बल से रोकता है। रुकने में कितना समय लगेगा?",
  "q4":"{m} kg का व्यक्ति {v} m/s से उतरता है। सीधे पैरों से रुकने में {t1} s और घुटने मोड़कर {t2} s लगते हैं। दोनों बल ज्ञात करें।",
  "t5":"डिज़ाइन करो और सुधारो: अभी का बल आधा करने ({F} N → {F2} N) के लिए रुकना {t2} s तक चलना चाहिए, इसलिए गद्दी लगभग {d} m तक दबनी चाहिए। अभियंता बल की सीमा तय करते हैं, बनाते हैं, परखते हैं (अंडा गिराना, टक्कर परीक्षण), नापते हैं, फिर पदार्थ या मोटाई बदलकर दोबारा परखते हैं।","q5":"एक गद्दी डिज़ाइन करो: {m} kg का पार्सल {v} m/s से फ़र्श से टकराता है, और उस पर बल {F} N से कम रहना चाहिए। रुकने का न्यूनतम समय क्या है, और फ़ोम लगभग कितना दबना चाहिए (d ≈ v·Δt ÷ 2)?","a5":"Δt ≥ {t} s · फ़ोम लगभग {d} m दबे",
  "c.time":"समय (s)","c.force":"बल (N)","c.this":"यह रुकना","c.area":"क्षेत्रफल = Δp = {dp} N·s"
 },
 te:{
   "sw.ex_airbag":"ఢీకొన్నప్పుడు {v} m/s వేగంతో కదులుతున్న {m} kg వ్యక్తిని ఎయిర్‌బ్యాగ్ {dt} s లో ఆపుతుంది.","sw.ex_catch":"{v} m/s వేగంతో వస్తున్న {m} kg క్రికెట్ బంతిని పట్టుకుని {dt} s లో ఆపుతారు.","sw.ex_landing":"{m} kg జిమ్నాస్ట్ {v} m/s వేగంతో దిగి, మోకాళ్లు వంచి {dt} s లో ఆగుతాడు.","sw.ex_egg":"{m} kg గుడ్డు {v} m/s వేగంతో మెత్తటి పరుపుపై పడి {dt} s లో ఆగుతుంది.","sw.units":"(kg: కిలోగ్రాములు; m/s: ప్రతి సెకనుకు మీటర్లు; s: సెకన్లు.)","sw.idea":"ఏదైనా ఆపాలంటే దాని <b>ద్రవ్యవేగాన్ని</b> (ద్రవ్యరాశి × వడి) తొలగించాలి. ఆగడానికి ఎంత <b>ఎక్కువ</b> సమయం పడితే, అంత <b>తక్కువ</b> బలం కావాలి.","sw.calc":"ద్రవ్యవేగం = {m} × {v} = <b>{dp}</b> kg·m/s. బలం = ద్రవ్యవేగం ÷ ఆగే సమయం = {dp} ÷ {dt} {e} <b>{f} N</b> (న్యూటన్‌లు), ఇది దాని సొంత బరువుకు {n} రెట్లు.","sw.hard_airbag":"డ్యాష్‌బోర్డును ఢీకొంటే అది కేవలం {h} s లో ఆగుతుంది: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_catch":"బిగుసుకున్న చేతులతో అది కేవలం {h} s లో ఆగుతుంది: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_landing":"బిగుసుకున్న కాళ్లతో అది కేవలం {h} s లో ఆగుతుంది: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_egg":"ఖాళీ నేలపై అది కేవలం {h} s లో ఆగుతుంది: {dp} ÷ {h} = <b>{fh} N</b>","sw.bigger":", {k} రెట్లు ఎక్కువ","sw.dot":".","sw.why_airbag":"అందుకే ఎయిర్‌బ్యాగ్‌లు, సీటు బెల్టులు ప్రాణాలు కాపాడతాయి: ఎప్పుడూ బెల్టు పెట్టుకో.","sw.why_catch":"అందుకే బంతిని పట్టుకునేటప్పుడు చేతులు వెనక్కి లాగుతావు.","sw.why_landing":"అందుకే దిగేటప్పుడు మోకాళ్లు వంచుతావు.","sw.why_egg":"గుడ్డు పెంకు కొన్ని పదుల న్యూటన్‌లకే పగులుతుంది, కాబట్టి పరుపు ముఖ్యం.","sw.worse":"జాగ్రత్త: {dt} s గట్టిగా ఆగే సమయం కంటే కూడా తక్కువ, కాబట్టి ఇక్కడ \"మెత్త\" పరిస్థితిని మెరుగుపరచదు, ఇంకా పాడుచేస్తుంది.","sw.try":"ప్రయత్నించు: ఆగే సమయం స్లైడర్‌ను రెట్టింపు చేసి, గ్రాఫ్‌పై బలం సగం అవ్వడం చూడు.",
  "name":"ప్రచోదనం, బలం-కాలం",
  "fsub":"ప్రచోదనం F·Δt = ద్రవ్యవేగంలో మార్పు Δp: అదే Δp ను ఎక్కువ సమయంలో ఆపితే తక్కువ బలం చాలు",
  "idea":"కదిలే వస్తువును ఆపాలంటే దాని ద్రవ్యవేగం m·v ను తొలగించాలి. ఆగే సమయం పెంచితే బలం తగ్గుతుంది.",
  "p.m":"ద్రవ్యరాశి m","p.v":"ఆగక ముందు వడి v","p.dt":"ఆగే సమయం Δt",
  "ex.airbag":"🚗 కారులో ఎయిర్‌బ్యాగ్","ex.catch":"🏏 క్రికెట్ బంతి క్యాచ్","ex.landing":"🤸 మోకాళ్ళు వంచి దిగడం","ex.egg":"🥚 మెత్తని పరుపుపై గుడ్డు",
  "h.airbag":"డాష్‌బోర్డ్","h.catch":"బిగుసుకున్న చేతులు","h.landing":"నిటారు కాళ్ళు","h.egg":"గట్టి నేల",
  "v.dp":"తొలగించాల్సిన ద్రవ్యవేగం Δp","v.dt":"ఆగే సమయం Δt","v.F":"సగటు బలం F","v.n":"బలం ÷ సొంత బరువు","v.Fh":"{h} తో ఆగితే బలం",
  "t1":"Δp = m × v = {m} × {v} = {dp} kg·m/s. దీన్ని {dt} s లో తొలగించాలంటే సగటు బలం F = Δp ÷ Δt = {F} N కావాలి.",
  "t2":"{h} తో ఆగితే కేవలం {th} s పడుతుంది, అప్పుడు F = {Fh} N. రెండు గ్రాఫుల వైశాల్యం ఒకటే (అదే Δp): ఎక్కువ సమయం అంటే తక్కువ బలం.",
  "t3":"అడగండి: క్యాచ్ పట్టేటప్పుడు క్రికెటర్ చేతులను ఎందుకు వెనక్కి లాగుతాడు? (Δt పెరుగుతుంది, కాబట్టి చేతులపై బలం తగ్గుతుంది.)",
  "t4.airbag":"ఎయిర్‌బ్యాగ్, సీటు బెల్టు ఆగే సమయాన్ని సుమారు 0.1–0.2 s కు పెంచుతాయి. అయినా బలం వ్యక్తి బరువుకు {n} రెట్లు: సీటు బెల్టు ఎప్పుడూ పెట్టుకోండి.",
  "t4.catch":"బంతితో పాటు చేతులు వెనక్కి కదిలిస్తే ఆగడం ఎక్కువ సమయం పడుతుంది, చేతులకు తక్కువ నొప్పి. ఇక్కడ బలం {F} N.",
  "t4.landing":"మోకాళ్ళు వంచితే దిగడానికి ఎక్కువ సమయం పడుతుంది, కాబట్టి కాళ్ళపై బలం శరీర బరువుకు సుమారు {n} రెట్లు మాత్రమే.",
  "t4.egg":"మెత్తని పరుపు గుడ్డును ఎక్కువ సమయంలో నెమ్మదింపజేస్తుంది. ఇక్కడ బలం {F} N; గుడ్డు పెంకు సాధారణంగా కొన్ని పదుల న్యూటన్ల వద్ద పగులుతుంది.",
  "q1":"బోర్డుపై: {v} m/s తో కదిలే {m} kg వస్తువు {dt} s లో ఆగుతుంది. దాన్ని ఆపే సగటు బలం ఎంత?",
  "q2":"బ్యాట్ బంతిని {t} s పాటు {F} N సగటు బలంతో నెడుతుంది. బంతికి లభించే ప్రచోదనం ఎంత?",
  "q3":"{v} m/s తో కదిలే {m} kg ట్రాలీని ఒక బఫర్ {F} N సగటు బలంతో ఆపుతుంది. ఆగడానికి ఎంత సమయం పడుతుంది?",
  "q4":"{m} kg వ్యక్తి {v} m/s తో దిగుతాడు. నిటారు కాళ్ళతో ఆగడానికి {t1} s, మోకాళ్ళు వంచితే {t2} s పడుతుంది. రెండు బలాలు కనుగొనండి.",
  "t5":"డిజైన్ చేసి మెరుగుపరచండి: ఇప్పటి బలాన్ని సగం చేయాలంటే ({F} N → {F2} N) ఆగడం {t2} s పట్టాలి, కాబట్టి మెత్తని పొర సుమారు {d} m నలగాలి. ఇంజనీర్లు బల పరిమితి పెట్టి, తయారు చేసి, పరీక్షించి (గుడ్డు పడవేత, ఢీ పరీక్ష), కొలిచి, తర్వాత పదార్థం లేదా మందం మార్చి మళ్లీ పరీక్షిస్తారు.","q5":"ఒక మెత్తని ప్యాడ్ డిజైన్ చేయండి: {m} kg పార్సిల్ {v} m/s తో నేలను ఢీకొంటుంది, దానిపై బలం {F} N కంటే తక్కువగా ఉండాలి. కనీస ఆగే సమయం ఎంత, ఫోమ్ సుమారు ఎంత నలగాలి (d ≈ v·Δt ÷ 2)?","a5":"Δt ≥ {t} s · ఫోమ్ సుమారు {d} m నలగాలి",
  "c.time":"కాలం (s)","c.force":"బలం (N)","c.this":"ఈ ఆగడం","c.area":"వైశాల్యం = Δp = {dp} N·s"
 },
 ta:{
   "sw.ex_airbag":"மோதலில் {v} m/s வேகத்தில் செல்லும் {m} kg நபரை ஏர்பேக் {dt} s நேரத்தில் நிறுத்துகிறது.","sw.ex_catch":"{v} m/s வேகத்தில் வரும் {m} kg கிரிக்கெட் பந்து பிடிக்கப்பட்டு {dt} s நேரத்தில் நிறுத்தப்படுகிறது.","sw.ex_landing":"{m} kg சீருடற்பயிற்சியாளர் {v} m/s வேகத்தில் தரையிறங்கி, முழங்கால்களை மடக்கி {dt} s நேரத்தில் நிற்கிறார்.","sw.ex_egg":"{m} kg முட்டை {v} m/s வேகத்தில் மெத்தையின் மேல் விழுந்து {dt} s நேரத்தில் நிற்கிறது.","sw.units":"(kg: கிலோகிராம்; m/s: ஒவ்வொரு வினாடிக்கும் மீட்டர்; s: வினாடி.)","sw.idea":"ஒன்றை நிறுத்த அதன் <b>உந்தத்தை</b> (நிறை × வேகம்) நீக்க வேண்டும். நிற்க <b>அதிக</b> நேரம் ஆனால், <b>குறைந்த</b> விசையே தேவை.","sw.calc":"உந்தம் = {m} × {v} = <b>{dp}</b> kg·m/s. விசை = உந்தம் ÷ நிற்கும் நேரம் = {dp} ÷ {dt} {e} <b>{f} N</b> (நியூட்டன்), இது அதன் சொந்த எடையின் {n} மடங்கு.","sw.hard_airbag":"டாஷ்போர்டில் மோதினால் அது வெறும் {h} s நேரத்தில் நிற்கும்: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_catch":"விறைப்பான கைகளால் அது வெறும் {h} s நேரத்தில் நிற்கும்: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_landing":"விறைப்பான கால்களால் அது வெறும் {h} s நேரத்தில் நிற்கும்: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_egg":"வெறும் தரையில் அது வெறும் {h} s நேரத்தில் நிற்கும்: {dp} ÷ {h} = <b>{fh} N</b>","sw.bigger":", {k} மடங்கு அதிகம்","sw.dot":".","sw.why_airbag":"அதனால்தான் ஏர்பேக்குகளும் இருக்கைப் பட்டைகளும் உயிரைக் காக்கின்றன: எப்போதும் பட்டையை அணி.","sw.why_catch":"அதனால்தான் பிடிக்கும்போது கைகளைப் பின்னுக்கு இழுக்கிறாய்.","sw.why_landing":"அதனால்தான் தரையிறங்கும்போது முழங்கால்களை மடக்குகிறாய்.","sw.why_egg":"முட்டை ஓடு சில பத்து நியூட்டன்களிலேயே உடைகிறது, எனவே மெத்தை முக்கியம்.","sw.worse":"கவனம்: {dt} s என்பது கடினமாக நிற்கும் நேரத்தை விடவும் குறைவு, எனவே இங்கே \"மெத்தை\" நிலைமையைச் சீராக்காமல் மோசமாக்கும்.","sw.try":"செய்து பார்: நிற்கும் நேர நழுவியை இரு மடங்காக்கி, வரைபடத்தில் விசை பாதியாவதைப் பார்.",
  "name":"கணத்தாக்கு, விசை-நேரம்",
  "fsub":"கணத்தாக்கு F·Δt = உந்த மாற்றம் Δp: அதே Δp ஐ நீண்ட நேரத்தில் நிறுத்தினால் குறைந்த விசை போதும்",
  "idea":"நகரும் பொருளை நிறுத்த அதன் உந்தம் m·v ஐ நீக்க வேண்டும். நிற்கும் நேரத்தை நீட்டினால் விசை குறையும்.",
  "p.m":"நிறை m","p.v":"நிற்கும் முன் வேகம் v","p.dt":"நிற்கும் நேரம் Δt",
  "ex.airbag":"🚗 காரின் காற்றுப்பை","ex.catch":"🏏 கிரிக்கெட் பந்தைப் பிடித்தல்","ex.landing":"🤸 முழங்கால் மடக்கித் தரையிறங்குதல்","ex.egg":"🥚 மெத்தை மீது விழும் முட்டை",
  "h.airbag":"டாஷ்போர்டு","h.catch":"விறைப்பான கைகள்","h.landing":"நேரான கால்கள்","h.egg":"கடினத் தரை",
  "v.dp":"நீக்க வேண்டிய உந்தம் Δp","v.dt":"நிற்கும் நேரம் Δt","v.F":"சராசரி விசை F","v.n":"விசை ÷ சொந்த எடை","v.Fh":"{h} மீது மோதினால் விசை",
  "t1":"Δp = m × v = {m} × {v} = {dp} kg·m/s. இதை {dt} s இல் நீக்க சராசரி விசை F = Δp ÷ Δt = {F} N தேவை.",
  "t2":"{h} மீது நிற்க {th} s மட்டுமே ஆகும், எனவே F = {Fh} N. இரண்டு வரைபடங்களின் பரப்பும் சமம் (அதே Δp): நீண்ட நேரம் என்றால் குறைந்த விசை.",
  "t3":"கேளுங்கள்: பந்தைப் பிடிக்கும்போது கிரிக்கெட் வீரர் ஏன் கைகளைப் பின்னால் இழுக்கிறார்? (Δt நீள்கிறது, எனவே கைகளில் விசை குறைகிறது.)",
  "t4.airbag":"காற்றுப்பையும் இருக்கை பட்டையும் நிற்கும் நேரத்தை சுமார் 0.1–0.2 s ஆக நீட்டுகின்றன. அப்படியும் விசை அந்த நபரின் எடையின் {n} மடங்கு: இருக்கை பட்டையை எப்போதும் அணியுங்கள்.",
  "t4.catch":"பந்துடன் கைகளைப் பின்னால் நகர்த்தினால் நிற்பது நீண்ட நேரம் எடுக்கும், கைகளில் வலி குறையும். இங்கே விசை {F} N.",
  "t4.landing":"முழங்கால்களை மடக்கினால் தரையிறங்க அதிக நேரம் ஆகும், எனவே கால்களில் விசை உடல் எடையின் சுமார் {n} மடங்கு மட்டுமே.",
  "t4.egg":"மெத்தை முட்டையை நீண்ட நேரத்தில் மெதுவாக்குகிறது. இங்கே விசை {F} N; முட்டை ஓடு பொதுவாகச் சில பத்து நியூட்டன்களில் உடையும்.",
  "q1":"பலகையில்: {v} m/s வேகத்தில் செல்லும் {m} kg பொருள் {dt} s இல் நிற்கிறது. அதை நிறுத்தும் சராசரி விசை என்ன?",
  "q2":"மட்டை பந்தை {t} s நேரம் {F} N சராசரி விசையுடன் தள்ளுகிறது. பந்து பெறும் கணத்தாக்கு என்ன?",
  "q3":"{v} m/s வேகத்தில் செல்லும் {m} kg தள்ளுவண்டியை ஒரு தடுப்பு {F} N சராசரி விசையுடன் நிறுத்துகிறது. நிற்க எவ்வளவு நேரம் ஆகும்?",
  "q4":"{m} kg நபர் {v} m/s வேகத்தில் தரையிறங்குகிறார். நேரான கால்களுடன் நிற்க {t1} s, முழங்கால் மடக்கினால் {t2} s ஆகும். இரண்டு விசைகளையும் காண்க.",
  "t5":"வடிவமைத்து மேம்படுத்து: இப்போதைய விசையைப் பாதியாக்க ({F} N → {F2} N) நிற்பது {t2} s நீடிக்க வேண்டும், எனவே மெத்தை சுமார் {d} m நசுங்க வேண்டும். பொறியாளர்கள் விசை வரம்பை நிர்ணயித்து, உருவாக்கி, சோதித்து (முட்டை விழுதல், மோதல் சோதனை), அளந்து, பின் பொருளையோ தடிமனையோ மாற்றி மீண்டும் சோதிப்பர்.","q5":"ஒரு மெத்தையை வடிவமை: {m} kg பொதி {v} m/s வேகத்தில் தரையில் மோதுகிறது, அதன் மீது விசை {F} N ஐவிடக் குறைவாக இருக்க வேண்டும். குறைந்தபட்ச நிற்கும் நேரம் என்ன, நுரை சுமார் எவ்வளவு நசுங்க வேண்டும் (d ≈ v·Δt ÷ 2)?","a5":"Δt ≥ {t} s · நுரை சுமார் {d} m நசுங்கும்",
  "c.time":"நேரம் (s)","c.force":"விசை (N)","c.this":"இந்த நிறுத்தம்","c.area":"பரப்பு = Δp = {dp} N·s"
 },
 kn:{
   "sw.ex_airbag":"ಡಿಕ್ಕಿಯಲ್ಲಿ {v} m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತಿರುವ {m} kg ವ್ಯಕ್ತಿಯನ್ನು ಏರ್‌ಬ್ಯಾಗ್ {dt} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲಿಸುತ್ತದೆ.","sw.ex_catch":"{v} m/s ವೇಗದಲ್ಲಿ ಬರುವ {m} kg ಕ್ರಿಕೆಟ್ ಚೆಂಡನ್ನು ಹಿಡಿದು {dt} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲಿಸುತ್ತಾರೆ.","sw.ex_landing":"{m} kg ಜಿಮ್ನಾಸ್ಟ್ {v} m/s ವೇಗದಲ್ಲಿ ಇಳಿದು, ಮೊಣಕಾಲು ಬಾಗಿಸಿ {dt} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತಾನೆ.","sw.ex_egg":"{m} kg ಮೊಟ್ಟೆ {v} m/s ವೇಗದಲ್ಲಿ ಮೆತ್ತೆಯ ಮೇಲೆ ಬಿದ್ದು {dt} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.","sw.units":"(kg: ಕಿಲೋಗ್ರಾಂ; m/s: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್; s: ಸೆಕೆಂಡು.)","sw.idea":"ಯಾವುದನ್ನಾದರೂ ನಿಲ್ಲಿಸಲು ಅದರ <b>ಸಂವೇಗ</b>ವನ್ನು (ದ್ರವ್ಯರಾಶಿ × ಜವ) ತೆಗೆಯಬೇಕು. ನಿಲ್ಲಲು <b>ಹೆಚ್ಚು</b> ಸಮಯ ಹಿಡಿದಷ್ಟು <b>ಕಡಿಮೆ</b> ಬಲ ಸಾಕು.","sw.calc":"ಸಂವೇಗ = {m} × {v} = <b>{dp}</b> kg·m/s. ಬಲ = ಸಂವೇಗ ÷ ನಿಲ್ಲುವ ಸಮಯ = {dp} ÷ {dt} {e} <b>{f} N</b> (ನ್ಯೂಟನ್), ಇದು ಅದರ ಸ್ವಂತ ತೂಕದ {n} ಪಟ್ಟು.","sw.hard_airbag":"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಬಡಿದರೆ ಅದು ಕೇವಲ {h} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_catch":"ಬಿಗಿಯಾದ ಕೈಗಳಿಂದ ಅದು ಕೇವಲ {h} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_landing":"ಬಿಗಿಯಾದ ಕಾಲುಗಳಿಂದ ಅದು ಕೇವಲ {h} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ: {dp} ÷ {h} = <b>{fh} N</b>","sw.hard_egg":"ಬರಿ ನೆಲದ ಮೇಲೆ ಅದು ಕೇವಲ {h} s ಸಮಯದಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ: {dp} ÷ {h} = <b>{fh} N</b>","sw.bigger":", {k} ಪಟ್ಟು ಹೆಚ್ಚು","sw.dot":".","sw.why_airbag":"ಅದಕ್ಕೇ ಏರ್‌ಬ್ಯಾಗ್ ಮತ್ತು ಸೀಟ್ ಬೆಲ್ಟ್‌ಗಳು ಜೀವ ಉಳಿಸುತ್ತವೆ: ಯಾವಾಗಲೂ ಬೆಲ್ಟ್ ಹಾಕಿಕೋ.","sw.why_catch":"ಅದಕ್ಕೇ ಹಿಡಿಯುವಾಗ ಕೈಗಳನ್ನು ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತೀಯ.","sw.why_landing":"ಅದಕ್ಕೇ ಇಳಿಯುವಾಗ ಮೊಣಕಾಲು ಬಾಗಿಸುತ್ತೀಯ.","sw.why_egg":"ಮೊಟ್ಟೆಯ ಚಿಪ್ಪು ಕೆಲವು ಹತ್ತಾರು ನ್ಯೂಟನ್‌ಗಳಿಗೇ ಒಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೆತ್ತೆ ಮುಖ್ಯ.","sw.worse":"ಎಚ್ಚರ: {dt} s ಗಟ್ಟಿಯಾಗಿ ನಿಲ್ಲುವ ಸಮಯಕ್ಕಿಂತಲೂ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ \"ಮೆತ್ತೆ\" ಪರಿಸ್ಥಿತಿಯನ್ನು ಸುಧಾರಿಸದೆ ಹದಗೆಡಿಸುತ್ತದೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ನಿಲ್ಲುವ ಸಮಯದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ, ನಕ್ಷೆಯಲ್ಲಿ ಬಲ ಅರ್ಧವಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಆವೇಗ ಮತ್ತು ಬಲ-ಸಮಯ",
  "fsub":"ಆವೇಗ F·Δt = ಸಂವೇಗದ ಬದಲಾವಣೆ Δp: ಅದೇ Δp ಅನ್ನು ಹೆಚ್ಚು ಸಮಯದಲ್ಲಿ ನಿಲ್ಲಿಸಿದರೆ ಕಡಿಮೆ ಬಲ ಸಾಕು",
  "idea":"ಚಲಿಸುವ ವಸ್ತುವನ್ನು ನಿಲ್ಲಿಸಲು ಅದರ ಸಂವೇಗ m·v ಅನ್ನು ತೆಗೆಯಬೇಕು. ನಿಲ್ಲುವ ಸಮಯ ಹೆಚ್ಚಿಸಿದರೆ ಬಲ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.v":"ನಿಲ್ಲುವ ಮೊದಲು ಜವ v","p.dt":"ನಿಲ್ಲುವ ಸಮಯ Δt",
  "ex.airbag":"🚗 ಕಾರಿನ ಏರ್‌ಬ್ಯಾಗ್","ex.catch":"🏏 ಕ್ರಿಕೆಟ್ ಚೆಂಡಿನ ಕ್ಯಾಚ್","ex.landing":"🤸 ಮೊಣಕಾಲು ಬಾಗಿಸಿ ಇಳಿಯುವುದು","ex.egg":"🥚 ಮೆತ್ತೆಯ ಮೇಲೆ ಬೀಳುವ ಮೊಟ್ಟೆ",
  "h.airbag":"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್","h.catch":"ಬಿಗಿ ಕೈಗಳು","h.landing":"ನೇರ ಕಾಲುಗಳು","h.egg":"ಗಟ್ಟಿ ನೆಲ",
  "v.dp":"ತೆಗೆಯಬೇಕಾದ ಸಂವೇಗ Δp","v.dt":"ನಿಲ್ಲುವ ಸಮಯ Δt","v.F":"ಸರಾಸರಿ ಬಲ F","v.n":"ಬಲ ÷ ಸ್ವಂತ ತೂಕ","v.Fh":"{h} ಗೆ ಬಡಿದರೆ ಬಲ",
  "t1":"Δp = m × v = {m} × {v} = {dp} kg·m/s. ಇದನ್ನು {dt} s ನಲ್ಲಿ ತೆಗೆಯಲು ಸರಾಸರಿ ಬಲ F = Δp ÷ Δt = {F} N ಬೇಕು.",
  "t2":"{h} ಗೆ ಬಡಿದರೆ ನಿಲ್ಲಲು ಕೇವಲ {th} s, ಆಗ F = {Fh} N. ಎರಡೂ ನಕ್ಷೆಗಳ ವಿಸ್ತೀರ್ಣ ಒಂದೇ (ಅದೇ Δp): ಹೆಚ್ಚು ಸಮಯ ಎಂದರೆ ಕಡಿಮೆ ಬಲ.",
  "t3":"ಕೇಳಿ: ಕ್ಯಾಚ್ ಹಿಡಿಯುವಾಗ ಕ್ರಿಕೆಟ್ ಆಟಗಾರ ಕೈಗಳನ್ನು ಹಿಂದಕ್ಕೆ ಏಕೆ ಎಳೆಯುತ್ತಾನೆ? (Δt ಹೆಚ್ಚಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೈಗಳ ಮೇಲಿನ ಬಲ ಕಡಿಮೆ.)",
  "t4.airbag":"ಏರ್‌ಬ್ಯಾಗ್ ಮತ್ತು ಸೀಟ್ ಬೆಲ್ಟ್ ನಿಲ್ಲುವ ಸಮಯವನ್ನು ಸುಮಾರು 0.1–0.2 s ಗೆ ಹೆಚ್ಚಿಸುತ್ತವೆ. ಆದರೂ ಬಲ ವ್ಯಕ್ತಿಯ ತೂಕದ {n} ಪಟ್ಟು: ಸೀಟ್ ಬೆಲ್ಟ್ ಯಾವಾಗಲೂ ಧರಿಸಿ.",
  "t4.catch":"ಚೆಂಡಿನೊಂದಿಗೆ ಕೈಗಳನ್ನು ಹಿಂದಕ್ಕೆ ಸರಿಸಿದರೆ ನಿಲ್ಲುವುದು ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಕೈ ಕಡಿಮೆ ನೋಯುತ್ತದೆ. ಇಲ್ಲಿ ಬಲ {F} N.",
  "t4.landing":"ಮೊಣಕಾಲು ಬಾಗಿಸಿದರೆ ಇಳಿಯಲು ಹೆಚ್ಚು ಸಮಯ ಬೇಕು, ಆದ್ದರಿಂದ ಕಾಲುಗಳ ಮೇಲಿನ ಬಲ ದೇಹದ ತೂಕದ ಸುಮಾರು {n} ಪಟ್ಟು ಮಾತ್ರ.",
  "t4.egg":"ಮೆತ್ತೆ ಮೊಟ್ಟೆಯನ್ನು ಹೆಚ್ಚು ಸಮಯದಲ್ಲಿ ನಿಧಾನಗೊಳಿಸುತ್ತದೆ. ಇಲ್ಲಿ ಬಲ {F} N; ಮೊಟ್ಟೆಯ ಚಿಪ್ಪು ಸಾಮಾನ್ಯವಾಗಿ ಕೆಲವು ಹತ್ತು ನ್ಯೂಟನ್‌ಗಳಲ್ಲಿ ಒಡೆಯುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {v} m/s ಜವದಲ್ಲಿ ಚಲಿಸುವ {m} kg ವಸ್ತು {dt} s ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ. ಅದನ್ನು ನಿಲ್ಲಿಸುವ ಸರಾಸರಿ ಬಲ ಎಷ್ಟು?",
  "q2":"ಬ್ಯಾಟ್ ಚೆಂಡನ್ನು {t} s ಕಾಲ {F} N ಸರಾಸರಿ ಬಲದಿಂದ ತಳ್ಳುತ್ತದೆ. ಚೆಂಡಿಗೆ ಸಿಗುವ ಆವೇಗ ಎಷ್ಟು?",
  "q3":"{v} m/s ಜವದಲ್ಲಿ ಚಲಿಸುವ {m} kg ಟ್ರಾಲಿಯನ್ನು ಒಂದು ತಡೆ {F} N ಸರಾಸರಿ ಬಲದಿಂದ ನಿಲ್ಲಿಸುತ್ತದೆ. ನಿಲ್ಲಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "q4":"{m} kg ವ್ಯಕ್ತಿ {v} m/s ಜವದಲ್ಲಿ ಇಳಿಯುತ್ತಾನೆ. ನೇರ ಕಾಲುಗಳಿಂದ ನಿಲ್ಲಲು {t1} s, ಮೊಣಕಾಲು ಬಾಗಿಸಿದರೆ {t2} s. ಎರಡೂ ಬಲಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "t5":"ವಿನ್ಯಾಸ ಮಾಡಿ ಸುಧಾರಿಸಿ: ಈಗಿನ ಬಲವನ್ನು ಅರ್ಧ ಮಾಡಲು ({F} N → {F2} N) ನಿಲ್ಲುವಿಕೆ {t2} s ಇರಬೇಕು, ಆದ್ದರಿಂದ ಮೆತ್ತೆ ಸುಮಾರು {d} m ಜಜ್ಜಬೇಕು. ಎಂಜಿನಿಯರ್‌ಗಳು ಬಲದ ಮಿತಿ ನಿಗದಿಪಡಿಸಿ, ನಿರ್ಮಿಸಿ, ಪರೀಕ್ಷಿಸಿ (ಮೊಟ್ಟೆ ಬೀಳಿಕೆ, ಡಿಕ್ಕಿ ಪರೀಕ್ಷೆ), ಅಳೆದು, ನಂತರ ವಸ್ತು ಅಥವಾ ದಪ್ಪ ಬದಲಿಸಿ ಮತ್ತೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.","q5":"ಒಂದು ಮೆತ್ತೆ ವಿನ್ಯಾಸ ಮಾಡಿ: {m} kg ಪೊಟ್ಟಣ {v} m/s ಜವದಲ್ಲಿ ನೆಲಕ್ಕೆ ಬಡಿಯುತ್ತದೆ, ಅದರ ಮೇಲಿನ ಬಲ {F} N ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು. ಕನಿಷ್ಠ ನಿಲ್ಲುವ ಸಮಯ ಎಷ್ಟು, ಫೋಮ್ ಸುಮಾರು ಎಷ್ಟು ಜಜ್ಜಬೇಕು (d ≈ v·Δt ÷ 2)?","a5":"Δt ≥ {t} s · ಫೋಮ್ ಸುಮಾರು {d} m ಜಜ್ಜುತ್ತದೆ",
  "c.time":"ಸಮಯ (s)","c.force":"ಬಲ (N)","c.this":"ಈ ನಿಲುಗಡೆ","c.area":"ವಿಸ್ತೀರ್ಣ = Δp = {dp} N·s"
 }
},
kw:{
  en:{law:["impulse","force-time","force–time","force time graph","change in momentum","change of momentum","stopping time","f·δt","f×δt","n·s","cushion","soften the blow"],
    ex:{airbag:["airbag","air bag","dashboard","seat belt","seatbelt","car crash","passenger"],catch:["catch","catching","cricket ball","hands back","fielder"],landing:["landing","lands","bend the knees","bends the knees","bending the knees","bent knees","knees"],egg:["egg","padding"]},
    param:{m:["mass"],v:["speed"],dt:["time"]},ib:["impulse","change in momentum","change of momentum","stopping time","airbag","air bag","hands back","bends the knees","bend the knees","bent knees","egg drop","padding","cushion"]},
  es:{law:["impulso","fuerza-tiempo","cambio de momento","cambio en la cantidad de movimiento","tiempo de frenado","tiempo de parada","amortigu"],
    ex:{airbag:["bolsa de aire","airbag","salpicadero","cinturón","pasajero"],catch:["atrapar","atrapa","pelota de críquet","manos hacia atrás"],landing:["aterriza","aterrizaje","rodillas"],egg:["huevo","acolchado"]},
    param:{m:["masa"],v:["rapidez","velocidad"],dt:["tiempo"]},ib:["impulso","cambio de momento","tiempo de frenado","bolsa de aire","airbag","rodillas dobladas","acolchado"]},
  hi:{law:["आवेग","बल-समय","संवेग में परिवर्तन","रुकने का समय"],
    ex:{airbag:["एयरबैग","डैशबोर्ड","सीट बेल्ट"],catch:["कैच","हाथ पीछे","क्रिकेट गेंद","क्रिकेट की गेंद"],landing:["घुटने","उतरना","उतरता"],egg:["अंडा","अंडे","गद्दी"]},
    param:{m:["द्रव्यमान"],v:["चाल"],dt:["समय"]},ib:["आवेग","संवेग में परिवर्तन","रुकने का समय","एयरबैग","हाथ पीछे","घुटने मोड़","गद्दी"]},
  te:{law:["ప్రచోదనం","ప్రచోదన","ఆవేగం","బలం-కాలం","ద్రవ్యవేగంలో మార్పు","ఆగే సమయం"],
    ex:{airbag:["ఎయిర్‌బ్యాగ్","ఎయిర్ బ్యాగ్","డాష్‌బోర్డ్","సీటు బెల్ట్"],catch:["క్యాచ్","చేతులు వెనక్కి","క్రికెట్ బంతి"],landing:["మోకాళ్ళు","మోకాలు","దిగడం"],egg:["గుడ్డు","పరుపు"]},
    param:{m:["ద్రవ్యరాశి"],v:["వడి","వేగం"],dt:["సమయం"]},ib:["ప్రచోదన","ఆవేగం","ద్రవ్యవేగంలో మార్పు","ఆగే సమయం","ఎయిర్‌బ్యాగ్","చేతులు వెనక్కి","మోకాళ్ళు వంచి","పరుపు"]},
  ta:{law:["கணத்தாக்கு","விசை-நேர","உந்த மாற்றம்","நிற்கும் நேரம்"],
    ex:{airbag:["காற்றுப்பை","ஏர்பேக்","டாஷ்போர்டு","இருக்கை பட்டை"],catch:["கேட்ச்","கைகளைப் பின்னால்","கிரிக்கெட் பந்"],landing:["முழங்கால்","தரையிறங்கு"],egg:["முட்டை","மெத்தை"]},
    param:{m:["நிறை"],v:["வேகம்"],dt:["நேரம்"]},ib:["கணத்தாக்கு","உந்த மாற்றம்","நிற்கும் நேரம்","காற்றுப்பை","கைகளைப் பின்னால்","முழங்கால் மடக்","மெத்தை"]},
  kn:{law:["ಆವೇಗ","ಬಲ-ಸಮಯ","ಸಂವೇಗದ ಬದಲಾವಣೆ","ನಿಲ್ಲುವ ಸಮಯ"],
    ex:{airbag:["ಏರ್‌ಬ್ಯಾಗ್","ಏರ್ ಬ್ಯಾಗ್","ಡ್ಯಾಶ್‌ಬೋರ್ಡ್","ಸೀಟ್ ಬೆಲ್ಟ್"],catch:["ಕ್ಯಾಚ್","ಕೈಗಳನ್ನು ಹಿಂದಕ್ಕೆ","ಕ್ರಿಕೆಟ್ ಚೆಂಡ"],landing:["ಮೊಣಕಾಲು","ಇಳಿಯುವ"],egg:["ಮೊಟ್ಟೆ","ಮೆತ್ತೆ"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],v:["ಜವ"],dt:["ಸಮಯ"]},ib:["ಆವೇಗ","ಸಂವೇಗದ ಬದಲಾವಣೆ","ನಿಲ್ಲುವ ಸಮಯ","ಏರ್‌ಬ್ಯಾಗ್","ಕೈಗಳನ್ನು ಹಿಂದಕ್ಕೆ","ಮೊಣಕಾಲು ಬಾಗಿಸಿ","ಮೆತ್ತೆ"]}
}
});
})(window.TB);
