// Friction — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='friction', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8;
// surface words → μ (only used when the prompt gives no μ)
const SURF=[['wet',0.4],['dry',0.7],['ice',0.02]];
const MU=/(?:μ|\bmu\b|coefficient(?: of friction)?|coeficiente(?: de (?:fricción|rozamiento))?|गुणांक|గుణకం|குணகம்|ಗುಣಾಂಕ)\s*(?:=|of|is|:|de)?\s*(\d*\.?\d+)/;
TB.topic({
id:ID, subj:'phy', ord:1.2, short:"F = μN",
hint:["mass","force"],
route:[{re:'(μ|\\bmu\\s*=|coefficient|coeficiente|friction|fricción|rozamiento|\\bgrip|\\bskid)', s:7},{kw:'fb', s:7}],
formula:'F<sub>max</sub> = μ × N',
params:{ m:{l:'p.m',u:'kg',min:1,max:2000,step:1,kind:'mass'}, mu:{l:'p.mu',u:'',min:0.01,max:1.2,step:0.01}, P:{l:'p.P',u:'N',min:0,max:20000,step:1,kind:'force'} },
examples:[
  {id:'car',set:{m:1000,mu:0.7,P:5000}},
  {id:'almirah',set:{m:150,mu:0.4,P:500}},
  {id:'shoe',set:{m:60,mu:0.8,P:400}},
  {id:'skate',set:{m:50,mu:0.02,P:20}}
],
calc(p){ const N=p.m*G, F=p.mu*N, mv=p.P>F; return {N,F,mv,f:mv?F:p.P,a:mv?(p.P-F)/p.m:0,dec:p.mu*G}; },
vals(p,r,ex){ return [[tx('v.N'),fmt(r.N)+' N'],[tx('v.F'),fmt(r.F)+' N'],[tx('v.P'),fmt(p.P)+' N'],[tx('v.f'),fmt(r.f)+' N'],[tx('v.state'),r.mv?tx('v.slide'):tx('v.hold')],[tx('v.a'),fmt(r.a)+' m/s²']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), mu=fmt(p.mu), P=fmt(p.P), F=fmt(r.F), N=fmt(r.N), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m,mu,P,F,N,extra:fmt(p.P-r.F),a:fmt(r.a)};
  if(['car','almirah','shoe','skate'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S('limit',v));
  out.push(r.mv?(ex.id==='car'?S('skid',v):S('slide',v)):S((p.P===r.F?'holdEq':'holdLt')+(ex.id==='car'?'Car':ex.id==='shoe'?'Shoe':''),v));
  out.push(S(r.mv?'tryUp':'tryDown'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(p.m),mu:fmt(p.mu),N:fmt(r.N),F:fmt(r.F)}),
  r.mv?tx('t2s',{P:fmt(p.P),F:fmt(r.F),X:fmt(p.P-r.F),a:fmt(r.a)}):tx('t2h',{P:fmt(p.P),F:fmt(r.F)}),
  tx('t3'), tx('t4.'+ex.id,{dec:fmt(r.dec),P:fmt(p.P)}), tx('t5',{m:fmt(p.m),Fr:fmt(0.015*r.N),F:fmt(r.F)})]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, tt=done?99:t%6, ramp=clamp(tt/2.5,0,1), Pn=p.P*ramp, fn=Math.min(Pn,r.F), slid=Pn>r.F&&p.P>0, ink=THEME.ink;
  const tc=p.P>0?2.5*r.F/p.P:99, ds=done?(r.mv?120:0):(slid?clamp(0.5*clamp(r.a,0.3,3)*30*Math.pow(Math.max(0,tt-tc),2),0,180):0);
  const gy=380; let ox=140+ds, top=gy-120, w=120;
  if(ex.id==='car'){
    const wet=p.mu<0.5; c.fillStyle=wet?'#455a64':'#616161'; c.fillRect(0,gy,580,160); if(wet){ c.fillStyle='rgba(144,202,249,0.35)'; for(let i=0;i<6;i++) c.fillRect(30+i*90,gy+30+(i%2)*40,60,8); }
    c.fillStyle='#fafafa'; for(let i=0;i<580;i+=80) c.fillRect(i,gy+70,40,6);
    if(slid||(done&&r.mv)){ c.fillStyle='#212121'; c.fillRect(60,gy-4,ox-20,6); }
    c.fillStyle='#c62828'; rr(c,ox-40,gy-100,240,60,14); c.fill(); rr(c,ox+10,gy-140,130,50,14); c.fill(); c.fillStyle='#9fd8ff'; rr(c,ox+22,gy-132,50,36,6); c.fill(); rr(c,ox+80,gy-132,50,36,6); c.fill();
    c.fillStyle='#212121'; [ox,ox+150].forEach(x=>{ c.beginPath(); c.arc(x,gy-22,24,0,7); c.fill(); }); c.fillStyle='#9e9e9e'; [ox,ox+150].forEach(x=>{ c.beginPath(); c.arc(x,gy-22,9,0,7); c.fill(); });
    top=gy-140; w=240; ox-=40;
  } else if(ex.id==='almirah'){
    c.fillStyle='#d7ccc8'; c.fillRect(0,gy,580,160); c.fillStyle='#a1887f'; for(let i=0;i<580;i+=60) c.fillRect(i,gy,2,160);
    c.fillStyle='#6d4c41'; rr(c,ox,gy-210,130,210,6); c.fill(); c.strokeStyle='#4e342e'; c.lineWidth=3; c.beginPath(); c.moveTo(ox+65,gy-205); c.lineTo(ox+65,gy-6); c.stroke(); c.fillStyle='#ffca28'; c.fillRect(ox+54,gy-110,6,18); c.fillRect(ox+70,gy-110,6,18);
    person(c,ox-34,gy,1.5,'#42a5f5','push'); top=gy-210; w=130;
  } else if(ex.id==='shoe'){
    c.fillStyle='#d4a373'; c.fillRect(0,gy,580,160); c.strokeStyle='rgba(120,70,20,0.5)'; c.lineWidth=2; for(let i=0;i<580;i+=40){ c.beginPath(); c.moveTo(i,gy); c.lineTo(i,gy+160); c.stroke(); }
    c.strokeStyle='#e65100'; c.lineWidth=5; c.beginPath(); c.moveTo(0,gy+60); c.lineTo(580,gy+60); c.stroke();
    c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(ox,gy-14); c.lineTo(ox,gy-80); c.quadraticCurveTo(ox+40,gy-110,ox+70,gy-80); c.lineTo(ox+160,gy-50); c.quadraticCurveTo(ox+190,gy-40,ox+190,gy-14); c.closePath(); c.fill();
    c.fillStyle='#1565c0'; c.fillRect(ox,gy-14,190,14); c.strokeStyle='#90a4ae'; c.lineWidth=2; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(ox+60+k*16,gy-86+k*8); c.lineTo(ox+80+k*16,gy-78+k*8); c.stroke(); }
    c.fillStyle='#ff7043'; c.beginPath(); c.arc(480,gy-150,26,0,7); c.fill(); c.strokeStyle='#4e342e'; c.lineWidth=2; c.beginPath(); c.arc(480,gy-150,26,0,7); c.moveTo(454,gy-150); c.lineTo(506,gy-150); c.moveTo(480,gy-176); c.lineTo(480,gy-124); c.stroke();
    top=gy-110; w=190;
  } else {
    c.fillStyle='#e1f5fe'; c.fillRect(0,gy,580,160); c.fillStyle='rgba(255,255,255,0.8)'; for(let i=0;i<8;i++) c.fillRect((i*83)%560,gy+20+(i*37)%110,50,3);
    person(c,ox+50,gy-8,1.6,'#ab47bc'); c.strokeStyle='#455a64'; c.lineWidth=4; c.beginPath(); c.moveTo(ox+20,gy-4); c.lineTo(ox+80,gy-4); c.stroke();
    if(slid||(done&&r.mv)){ c.strokeStyle='rgba(120,144,156,0.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(40,gy+2); c.lineTo(ox+20,gy+2); c.stroke(); } top=gy-150; w=100;
  }
  // forces on the object
  const cx=ox+w/2, my=(top+gy)/2, sc=v=>clamp(20+Math.log10(1+v)*28,12,150);
  arrow(c,cx,gy-4,cx,gy-4-sc(r.N)*0.8,THEME.good); label(c,'N = '+fmt(r.N)+' N',cx+16,gy-30-sc(r.N)*0.8,THEME.good,14,'left');
  if(Pn>0){ const L=sc(Pn);
    if(ex.id==='car'){ const x1=ox+w-30; arrow(c,x1,my-20,x1+L,my-20,THEME.force); label(c,'P = '+fmt(Pn)+' N',x1+L/2,my-46,THEME.force,15); }
    else { const xe=ex.id==='almirah'?ox-60:ox-10, xs=Math.max(8,xe-L); arrow(c,xs,my,xe,my,THEME.force); label(c,'P = '+fmt(Pn)+' N',Math.max(70,(xs+xe)/2),my-26,THEME.force,15); } }
  if(fn>0){ const L=sc(fn); arrow(c,ox+w/2,gy+14,ox+w/2-L,gy+14,THEME.fric); label(c,'f = '+fmt(fn)+' N',ox+w/2-L/2,gy+42,THEME.fric,15); }
  label(c,slid||(done&&r.mv)?tx('c.slide'):tx('c.hold'),290,60,slid||(done&&r.mv)?THEME.fric:THEME.good,18);
  // friction vs push graph: static (friction = push) up to μN, then sliding (friction stays μN)
  const gx=620, gy2=470, gw=290, gh=220, Pax=Math.max(p.P,r.F,1)*1.25, Yax=Math.max(r.F,1e-9)*1.3, X=v=>gx+gw*clamp(v/Pax,0,1), Y=v=>gy2-gh*clamp(v/Yax,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-30,gy2-gh-46,gw+56,gh+104,12); c.fill();
  c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy2-gh); c.lineTo(gx,gy2); c.lineTo(gx+gw,gy2); c.stroke();
  c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(X(r.F),Y(r.F)); c.stroke();
  c.strokeStyle=THEME.fric; c.beginPath(); c.moveTo(X(r.F),Y(r.F)); c.lineTo(X(Pax),Y(r.F)); c.stroke();
  c.setLineDash([4,4]); c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,Y(r.F)); c.lineTo(X(r.F),Y(r.F)); c.stroke(); c.setLineDash([]);
  label(c,'μN = '+fmt(r.F)+' N',gx+6,Y(r.F)-18,THEME.fric,13,'left');
  label(c,tx('c.static'),X(r.F*0.5)+8,Y(r.F*0.5)+16,THEME.good,12,'left'); if(r.F<Pax*0.75) label(c,tx('c.sliding'),X((r.F+Pax)/2),Y(r.F)+18,THEME.fric,12);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(Pn),Y(fn),8,0,7); c.fill();
  label(c,tx('c.push'),gx+gw/2,gy2+22,ink,13); label(c,tx('c.fric'),gx-20,gy2-gh-24,ink,13,'left');
  readout(c,['N = mg = '+fmt(r.N)+' N','F = μN = '+fmt(r.F)+' N','P = '+fmt(p.P)+' N',r.mv?'a = '+fmt(r.a)+' m/s²':'f = P = '+fmt(p.P)+' N'],W-300,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m),mu:fmt(p.mu),P:fmt(p.P)}),steps:[`N = mg = ${fmt(p.m)} × 9.8 = ${fmt(r.N)} N`,`F = μN = ${fmt(p.mu)} × ${fmt(r.N)} = ${fmt(r.F)} N`,tx(r.mv?'s1m':'s1h',{P:fmt(p.P),F:fmt(r.F)})],
    ans:r.mv?tx('a1m',{a:fmt(r.a)}):tx('a1h',{P:fmt(p.P)})};
  const m2=pick([10,20,50]), mu2=pick([0.2,0.3,0.5]);
  const q2={q:tx('q2',{m:m2,mu:mu2}),steps:[`N = mg = ${m2} × 9.8 = ${fmt(m2*G)} N`,`F = μN = ${mu2} × ${fmt(m2*G)}`],ans:`F = ${fmt(mu2*m2*G)} N`};
  const N3=pick([100,200,400]), mu3=pick([0.25,0.3,0.5]), P3=N3*mu3;
  const q3={q:tx('q3',{N:N3,P:fmt(P3)}),steps:['μ = F ÷ N',`μ = ${fmt(P3)} ÷ ${N3}`],ans:`μ = ${fmt(mu3)}`};
  const mu4=pick([0.4,0.5,0.7,0.8]), v4=pick([10,15,20]), a4=mu4*G;
  const q4={q:tx('q4',{mu:mu4,v:v4}),steps:[`a = μg = ${mu4} × 9.8 = ${fmt(a4)} m/s²`,`d = v² ÷ 2a = ${v4}² ÷ (2 × ${fmt(a4)})`],ans:`d = ${fmt(v4*v4/(2*a4))} m`};
  const m5=pick([100,200,500]), mk5=pick([0.3,0.4,0.5]), mr5=pick([0.01,0.02]), N5=m5*G;
  const q5={q:tx('q5',{m:m5,mk:mk5,mr:mr5}),steps:[`N = ${m5} × 9.8 = ${fmt(N5)} N`,`fₖ = μₖN = ${mk5} × ${fmt(N5)} ;  fᵣ = μᵣN = ${mr5} × ${fmt(N5)}`],ans:tx('a5',{fk:fmt(mk5*N5),fr:fmt(mr5*N5),k:fmt(mk5/mr5)})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const ms=x.byKind('mass'), fs=x.byKind('force');
  if(ms[0]) setP('m',ms[0].v*ms[0].f); if(fs[0]) setP('P',fs[0].v*fs[0].f);
  const mm=MU.exec(q); if(mm){ setP('mu',+mm[1]); take(+mm[1]); }
  else { const s=SURF.find(([k])=>x.has(q,(x.KW.surf||{})[k]||[])); if(s) setP('mu',s[1],tx('und.surf',{s:tx('s.'+s[0]),mu:s[1]})); }
},
tests:[
  ["en","car braking on a dry road: 1000 kg, μ = 0.7, the brakes ask for 5000 N","car",{"m":1000,"mu":0.7,"P":5000}],
  ["en","the same car on a wet road","car",{"m":1000,"mu":0.4,"P":5000}],
  ["en","push a 150 kg almirah with 500 N, μ = 0.4","almirah",{"m":150,"mu":0.4,"P":500}],
  ["en","basketball shoe on the court: a 60 kg player, μ 0.8, sideways push of 400 N","shoe",{"m":60,"mu":0.8,"P":400}],
  ["en","ice skating: a 50 kg skater, friction coefficient 0.02, pushed with 20 N","skate",{"m":50,"mu":0.02,"P":20}],
  ["es","frenar un coche en carretera mojada: 1000 kg, μ = 0.4, 5000 N","car",{"m":1000,"mu":0.4,"P":5000}],
  ["es","empujar un armario de 150 kg con 500 N, coeficiente de rozamiento 0.4","almirah",{"m":150,"mu":0.4,"P":500}],
  ["hi","150 किलो की अलमारी को 500 न्यूटन से धकेलना, घर्षण गुणांक 0.4","almirah",{"m":150,"mu":0.4,"P":500}],
  ["hi","गीली सड़क पर कार का ब्रेक: 1000 किलो, 5000 न्यूटन","car",{"m":1000,"mu":0.4,"P":5000}],
  ["te","150 కిలోల బీరువాను 500 న్యూటన్ బలంతో తోయడం, ఘర్షణ గుణకం 0.4","almirah",{"m":150,"mu":0.4,"P":500}],
  ["ta","கூடைப்பந்து மைதானத்தில் ஷூ: 60 கிலோ வீரர், உராய்வுக் குணகம் 0.8, 400 நியூட்டன் தள்ளல்","shoe",{"m":60,"mu":0.8,"P":400}],
  ["kn","ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಸ್ಕೇಟಿಂಗ್: 50 ಕಿಲೋ, ಘರ್ಷಣಾ ಗುಣಾಂಕ 0.02, 20 ನ್ಯೂಟನ್","skate",{"m":50,"mu":0.02,"P":20}]
],
i18n:{
 en:{
  "sw.car":"A {m} kg car brakes on a road. The brakes ask the tyres for {P} N (newtons: how hard the push is).","sw.almirah":"You push a {m} kg almirah (a heavy cupboard) with {P} N (newtons: how hard you push).","sw.shoe":"A {m} kg player pushes sideways on the court with {P} N (newtons: how hard the push is) to stop and turn.","sw.skate":"A {m} kg skater on ice gets a push of {P} N (newtons: how hard the push is).","sw.idea":"<b>Friction</b> is the grip between two surfaces. It holds things still up to a limit; push harder and it <b>slides</b>.","sw.limit":"The surface presses back up with mass × 9.8 = {m} × 9.8 = {N} N. The grip number (μ, how grippy the surfaces are) is {mu}, so the limit is {mu} × {N} = <b>{F} N</b>.","sw.skid":"{P} N is more than the {F} N limit, so the tyres <b>skid</b>. A skidding car is harder to steer and stop.","sw.slide":"{P} N is more than the {F} N limit, so it <b>slides</b>. The extra {extra} N makes it speed up by {a} m/s² (metres per second, each second).","sw.holdEqCar":"{P} N is just equal to the {F} N limit, so friction matches the push exactly and the tyres <b>grip</b> without skidding.","sw.holdEqShoe":"{P} N is just equal to the {F} N limit, so friction matches the push exactly and the shoes <b>grip</b> without slipping.","sw.holdEq":"{P} N is just equal to the {F} N limit, so friction matches the push exactly and it <b>holds still</b>.","sw.holdLtCar":"{P} N is less than the {F} N limit, so friction matches the push exactly and the tyres <b>grip</b> without skidding.","sw.holdLtShoe":"{P} N is less than the {F} N limit, so friction matches the push exactly and the shoes <b>grip</b> without slipping.","sw.holdLt":"{P} N is less than the {F} N limit, so friction matches the push exactly and it <b>holds still</b>.","sw.tryUp":"Try it: raise the grip number slider and watch the label at the top change to \"holds\".","sw.tryDown":"Try it: lower the grip number slider (like a wet or icy surface) and watch the label at the top change to \"slides!\".",
  "t5":"Rolling friction is much smaller: on wheels the same {m} kg needs only about μᵣN with μᵣ ≈ 0.015, i.e. {Fr} N instead of {F} N. Static friction adjusts itself up to μₛN; kinetic (sliding) friction μₖN is a bit smaller; rolling friction μᵣN is smaller still. That is why we use wheels and ball bearings.",
  "q5":"A {m} kg load is moved across a factory floor. Sliding, μₖ = {mk}; on a wheeled trolley, rolling friction μᵣ = {mr}. Find both friction forces. (g = 9.8 m/s²)",
  "a5":"sliding {fk} N · rolling {fr} N (about {k} times less)",
  "name":"Friction",
  "fsub":"the largest friction a surface can give = μ × normal force N (N = mg on flat ground)",
  "idea":"Friction holds an object still until the push reaches μN. Beyond that the object slides, and friction stays at about μN.",
  "p.m":"mass m","p.mu":"coefficient of friction μ","p.P":"push (or braking) force P",
  "ex.car":"🚗 Car braking: wet vs dry road","ex.almirah":"🗄️ Pushing a heavy almirah","ex.shoe":"🏀 Shoe grip on a court","ex.skate":"⛸️ Ice skating",
  "v.N":"normal force N = mg","v.F":"largest friction μN","v.P":"push P","v.f":"friction now f","v.state":"what happens","v.hold":"holds still (static friction)","v.slide":"slides","v.a":"acceleration",
  "t1":"N = mg = {m} × 9.8 = {N} N, so the most friction can give is F = μN = {mu} × {N} = {F} N.",
  "t2h":"The push ({P} N) is less than {F} N, so static friction matches it exactly ({P} N) and nothing slides.",
  "t2s":"The push ({P} N) is more than {F} N, so it slides. Friction stays at about {F} N and the extra {X} N gives an acceleration of {a} m/s².",
  "t3":"Ask: why is it easier to keep a heavy box moving than to start it? (Sliding friction is usually a little less than the largest static friction.)",
  "t4.car":"Dry road μ ≈ 0.7, wet road μ ≈ 0.4: on a wet road the tyres give only about half the braking force before they skid. Here the best braking is μg = {dec} m/s².",
  "t4.almirah":"Taking things out of the almirah lowers its mass and so N; the friction to beat falls in step. A cloth or rollers under the legs lower μ.",
  "t4.shoe":"Rubber soles on a clean court have a high μ, so players can stop and turn fast. Dust on the court lowers μ and players slip.",
  "t4.skate":"Ice has a very low μ (about 0.02), so even a {P} N push keeps a skater gliding. Skaters stop by turning their blades sideways.",
  "q1":"On the board: a {m} kg object rests on a flat surface with μ = {mu}. A force of {P} N pushes it sideways. Does it slide? (g = 9.8 m/s²)",
  "s1h":"{P} N is less than {F} N: static friction holds it",
  "s1m":"{P} N is more than {F} N: it slides; a = (P − F) ÷ m",
  "a1h":"It does not slide: friction = {P} N","a1m":"It slides with a = {a} m/s²",
  "q2":"A {m} kg box rests on a floor with μ = {mu}. What is the largest friction force? (g = 9.8 m/s²)",
  "q3":"A crate presses on the floor with a normal force of {N} N. It just starts to slide when pushed with {P} N. What is μ?",
  "q4":"A car moving at {v} m/s brakes hard on a road with μ = {mu} without skidding. What is its stopping distance? (g = 9.8 m/s²)",
  "und.surf":"surface: {s} (μ = {mu})","s.wet":"wet road","s.dry":"dry road","s.ice":"ice",
  "c.hold":"✔ holds: static friction","c.slide":"➜ slides!","c.static":"static","c.sliding":"sliding","c.push":"push P (N)","c.fric":"friction f (N)"
 },
 es:{
  "sw.car":"Un auto de {m} kg frena en una carretera. Los frenos piden a las ruedas {P} N (newtons: cuánta fuerza tiene el empuje).","sw.almirah":"Empujas un armario pesado de {m} kg con {P} N (newtons: cuánta fuerza haces).","sw.shoe":"Un jugador de {m} kg empuja de lado sobre la cancha con {P} N (newtons: cuánta fuerza tiene el empuje) para frenar y girar.","sw.skate":"Un patinador de {m} kg sobre hielo recibe un empujón de {P} N (newtons: cuánta fuerza tiene el empuje).","sw.idea":"La <b>fricción</b> es el agarre entre dos superficies. Mantiene las cosas quietas hasta un límite; si empujas más fuerte, <b>desliza</b>.","sw.limit":"La superficie empuja hacia arriba con masa × 9,8 = {m} × 9,8 = {N} N. El número de agarre (μ, cuánto se agarran las superficies) es {mu}, así que el límite es {mu} × {N} = <b>{F} N</b>.","sw.skid":"{P} N es más que el límite de {F} N, así que las ruedas <b>derrapan</b>. Un auto que derrapa es más difícil de dirigir y de detener.","sw.slide":"{P} N es más que el límite de {F} N, así que <b>desliza</b>. Los {extra} N que sobran lo aceleran {a} m/s² (metros por segundo, cada segundo).","sw.holdEqCar":"{P} N es justo igual al límite de {F} N, así que la fricción iguala exactamente el empuje y las ruedas <b>se agarran</b> sin derrapar.","sw.holdEqShoe":"{P} N es justo igual al límite de {F} N, así que la fricción iguala exactamente el empuje y las zapatillas <b>se agarran</b> sin resbalar.","sw.holdEq":"{P} N es justo igual al límite de {F} N, así que la fricción iguala exactamente el empuje y <b>se queda quieto</b>.","sw.holdLtCar":"{P} N es menos que el límite de {F} N, así que la fricción iguala exactamente el empuje y las ruedas <b>se agarran</b> sin derrapar.","sw.holdLtShoe":"{P} N es menos que el límite de {F} N, así que la fricción iguala exactamente el empuje y las zapatillas <b>se agarran</b> sin resbalar.","sw.holdLt":"{P} N es menos que el límite de {F} N, así que la fricción iguala exactamente el empuje y <b>se queda quieto</b>.","sw.tryUp":"Pruébalo: sube el control del número de agarre y mira cómo la etiqueta de arriba cambia a \"quieto\".","sw.tryDown":"Pruébalo: baja el control del número de agarre (como una superficie mojada o con hielo) y mira cómo la etiqueta de arriba cambia a \"¡desliza!\".",
  "t5":"La fricción de rodadura es mucho menor: sobre ruedas los mismos {m} kg necesitan solo μᵣN con μᵣ ≈ 0.015, es decir {Fr} N en vez de {F} N. La fricción estática se ajusta hasta μₛN; la cinética (deslizamiento) μₖN es algo menor; la de rodadura μᵣN es aún menor. Por eso usamos ruedas y rodamientos.",
  "q5":"Una carga de {m} kg se mueve por el piso de una fábrica. Deslizando, μₖ = {mk}; sobre un carrito con ruedas, μᵣ = {mr}. Halla ambas fuerzas de fricción. (g = 9.8 m/s²)",
  "a5":"deslizamiento {fk} N · rodadura {fr} N (unas {k} veces menos)",
  "name":"Fricción",
  "fsub":"la mayor fricción que da una superficie = μ × fuerza normal N (N = mg en suelo plano)",
  "idea":"La fricción mantiene quieto un objeto hasta que el empuje llega a μN. Pasado eso, el objeto desliza y la fricción se queda en unos μN.",
  "p.m":"masa m","p.mu":"coeficiente de fricción μ","p.P":"fuerza de empuje (o de frenado) P",
  "ex.car":"🚗 Frenar en carretera mojada o seca","ex.almirah":"🗄️ Empujar un armario pesado","ex.shoe":"🏀 Agarre de la zapatilla en la cancha","ex.skate":"⛸️ Patinaje sobre hielo",
  "v.N":"fuerza normal N = mg","v.F":"fricción máxima μN","v.P":"empuje P","v.f":"fricción ahora f","v.state":"qué pasa","v.hold":"queda quieto (fricción estática)","v.slide":"desliza","v.a":"aceleración",
  "t1":"N = mg = {m} × 9.8 = {N} N, así que la fricción puede dar como mucho F = μN = {mu} × {N} = {F} N.",
  "t2h":"El empuje ({P} N) es menor que {F} N: la fricción estática lo iguala exactamente ({P} N) y nada desliza.",
  "t2s":"El empuje ({P} N) es mayor que {F} N: desliza. La fricción se queda en unos {F} N y los {X} N de más dan una aceleración de {a} m/s².",
  "t3":"Pregunta: ¿por qué cuesta menos mantener en movimiento una caja pesada que arrancarla? (La fricción al deslizar suele ser algo menor que la estática máxima.)",
  "t4.car":"Carretera seca μ ≈ 0.7, mojada μ ≈ 0.4: en mojado los neumáticos dan solo la mitad de la fuerza de frenado antes de derrapar. Aquí la mejor frenada es μg = {dec} m/s².",
  "t4.almirah":"Sacar cosas del armario baja su masa y por tanto N; la fricción a vencer baja igual. Un trapo o ruedas bajo las patas bajan μ.",
  "t4.shoe":"Las suelas de goma en una cancha limpia tienen μ alto: los jugadores frenan y giran rápido. El polvo en la cancha baja μ y resbalan.",
  "t4.skate":"El hielo tiene un μ muy bajo (unos 0.02): incluso un empuje de {P} N mantiene al patinador deslizando. Para frenar giran las cuchillas de lado.",
  "q1":"En la pizarra: un objeto de {m} kg está sobre una superficie plana con μ = {mu}. Una fuerza de {P} N lo empuja de lado. ¿Desliza? (g = 9.8 m/s²)",
  "s1h":"{P} N es menor que {F} N: la fricción estática lo sujeta",
  "s1m":"{P} N es mayor que {F} N: desliza; a = (P − F) ÷ m",
  "a1h":"No desliza: fricción = {P} N","a1m":"Desliza con a = {a} m/s²",
  "q2":"Una caja de {m} kg está sobre un suelo con μ = {mu}. ¿Cuál es la fuerza de fricción máxima? (g = 9.8 m/s²)",
  "q3":"Un cajón aprieta el suelo con una fuerza normal de {N} N. Empieza justo a deslizar al empujarlo con {P} N. ¿Cuánto vale μ?",
  "q4":"Un coche a {v} m/s frena a fondo sin derrapar en una carretera con μ = {mu}. ¿Cuál es su distancia de frenado? (g = 9.8 m/s²)",
  "und.surf":"superficie: {s} (μ = {mu})","s.wet":"carretera mojada","s.dry":"carretera seca","s.ice":"hielo",
  "c.hold":"✔ quieto: fricción estática","c.slide":"➜ ¡desliza!","c.static":"estática","c.sliding":"deslizando","c.push":"empuje P (N)","c.fric":"fricción f (N)"
 },
 hi:{
  "sw.car":"{m} kg की कार सड़क पर ब्रेक लगाती है। ब्रेक टायरों से {P} N (न्यूटन: धक्का कितना ज़ोरदार है) माँगते हैं।","sw.almirah":"आप {m} kg की भारी अलमारी को {P} N (न्यूटन: आप कितनी ज़ोर से धकेलते हैं) से धकेलते हैं।","sw.shoe":"{m} kg का खिलाड़ी रुकने और मुड़ने के लिए कोर्ट पर {P} N (न्यूटन: धक्का कितना ज़ोरदार है) से बगल की ओर धकेलता है।","sw.skate":"बर्फ पर {m} kg के स्केटर को {P} N (न्यूटन: धक्का कितना ज़ोरदार है) का धक्का मिलता है।","sw.idea":"<b>घर्षण</b> दो सतहों के बीच की पकड़ है। यह एक सीमा तक चीज़ों को स्थिर रखता है; और ज़ोर से धकेलें तो वह <b>फिसलती है</b>।","sw.limit":"सतह ऊपर की ओर द्रव्यमान × 9.8 = {m} × 9.8 = {N} N से दबाती है। पकड़ संख्या (μ, सतहें कितना पकड़ती हैं) {mu} है, इसलिए सीमा {mu} × {N} = <b>{F} N</b> है।","sw.skid":"{P} N, {F} N की सीमा से ज़्यादा है, इसलिए टायर <b>फिसलते हैं</b>। फिसलती कार को मोड़ना और रोकना मुश्किल होता है।","sw.slide":"{P} N, {F} N की सीमा से ज़्यादा है, इसलिए वह <b>फिसलती है</b>। बचे हुए {extra} N उसे {a} m/s² (हर सेकंड, मीटर प्रति सेकंड) से तेज़ करते हैं।","sw.holdEqCar":"{P} N, {F} N की सीमा के ठीक बराबर है, इसलिए घर्षण धक्के के बिल्कुल बराबर हो जाता है और टायर बिना फिसले <b>पकड़ बनाए रखते हैं</b>।","sw.holdEqShoe":"{P} N, {F} N की सीमा के ठीक बराबर है, इसलिए घर्षण धक्के के बिल्कुल बराबर हो जाता है और जूते बिना फिसले <b>पकड़ बनाए रखते हैं</b>।","sw.holdEq":"{P} N, {F} N की सीमा के ठीक बराबर है, इसलिए घर्षण धक्के के बिल्कुल बराबर हो जाता है और वह <b>स्थिर रहती है</b>।","sw.holdLtCar":"{P} N, {F} N की सीमा से कम है, इसलिए घर्षण धक्के के बिल्कुल बराबर हो जाता है और टायर बिना फिसले <b>पकड़ बनाए रखते हैं</b>।","sw.holdLtShoe":"{P} N, {F} N की सीमा से कम है, इसलिए घर्षण धक्के के बिल्कुल बराबर हो जाता है और जूते बिना फिसले <b>पकड़ बनाए रखते हैं</b>।","sw.holdLt":"{P} N, {F} N की सीमा से कम है, इसलिए घर्षण धक्के के बिल्कुल बराबर हो जाता है और वह <b>स्थिर रहती है</b>।","sw.tryUp":"करके देखिए: पकड़ संख्या का स्लाइडर बढ़ाइए और ऊपर का लेबल \"स्थिर\" में बदलते देखिए।","sw.tryDown":"करके देखिए: पकड़ संख्या का स्लाइडर घटाइए (जैसे गीली या बर्फीली सतह) और ऊपर का लेबल \"फिसल रही है!\" में बदलते देखिए।",
  "t5":"लोटनिक घर्षण बहुत कम होता है: पहियों पर वही {m} kg केवल μᵣN माँगता है, μᵣ ≈ 0.015, अर्थात {F} N की जगह {Fr} N। स्थैतिक घर्षण μₛN तक स्वयं समायोजित होता है; गतिज (सर्पी) घर्षण μₖN थोड़ा कम है; लोटनिक घर्षण μᵣN और भी कम। इसीलिए पहिये और बॉल-बेयरिंग उपयोग होते हैं।",
  "q5":"{m} kg का भार कारखाने के फ़र्श पर ले जाया जाता है। फिसलाने पर μₖ = {mk}; पहियों वाली ट्रॉली पर लोटनिक घर्षण μᵣ = {mr}। दोनों घर्षण बल ज्ञात कीजिए। (g = 9.8 m/s²)",
  "a5":"सर्पी {fk} N · लोटनिक {fr} N (लगभग {k} गुना कम)",
  "name":"घर्षण",
  "fsub":"सतह द्वारा दिया जा सकने वाला अधिकतम घर्षण = μ × अभिलंब बल N (समतल पर N = mg)",
  "idea":"घर्षण वस्तु को तब तक रोके रखता है जब तक धक्का μN तक न पहुँचे। उसके बाद वस्तु फिसलती है और घर्षण लगभग μN पर बना रहता है।",
  "p.m":"द्रव्यमान m","p.mu":"घर्षण गुणांक μ","p.P":"धक्का (या ब्रेक) बल P",
  "ex.car":"🚗 गीली या सूखी सड़क पर ब्रेक","ex.almirah":"🗄️ भारी अलमारी खिसकाना","ex.shoe":"🏀 कोर्ट पर जूते की पकड़","ex.skate":"⛸️ बर्फ़ पर स्केटिंग",
  "v.N":"अभिलंब बल N = mg","v.F":"अधिकतम घर्षण μN","v.P":"धक्का P","v.f":"अभी घर्षण f","v.state":"क्या होता है","v.hold":"स्थिर रहती है (स्थैतिक घर्षण)","v.slide":"फिसलती है","v.a":"त्वरण",
  "t1":"N = mg = {m} × 9.8 = {N} N, इसलिए घर्षण अधिक से अधिक F = μN = {mu} × {N} = {F} N दे सकता है।",
  "t2h":"धक्का ({P} N) {F} N से कम है, इसलिए स्थैतिक घर्षण ठीक उतना ही ({P} N) होकर उसे संतुलित करता है और कुछ नहीं फिसलता।",
  "t2s":"धक्का ({P} N) {F} N से अधिक है, इसलिए वस्तु फिसलती है। घर्षण लगभग {F} N रहता है और बचे {X} N से {a} m/s² का त्वरण मिलता है।",
  "t3":"पूछिए: भारी डिब्बे को चलाना शुरू करने से ज़्यादा आसान उसे चलते रखना क्यों है? (सर्पी घर्षण प्रायः अधिकतम स्थैतिक घर्षण से थोड़ा कम होता है।)",
  "t4.car":"सूखी सड़क μ ≈ 0.7, गीली सड़क μ ≈ 0.4: गीली सड़क पर टायर फिसलने से पहले लगभग आधा ब्रेक बल ही दे पाते हैं। यहाँ अधिकतम मंदन μg = {dec} m/s² है।",
  "t4.almirah":"अलमारी से सामान निकालने पर उसका द्रव्यमान और N घटते हैं, इसलिए जीतने वाला घर्षण भी उसी अनुपात में घटता है। पायों के नीचे कपड़ा या पहिए μ घटाते हैं।",
  "t4.shoe":"साफ़ कोर्ट पर रबर के तलवों का μ अधिक होता है, इसलिए खिलाड़ी तेज़ी से रुक और मुड़ पाते हैं। कोर्ट पर धूल μ घटाती है और खिलाड़ी फिसलते हैं।",
  "t4.skate":"बर्फ़ का μ बहुत कम (लगभग 0.02) है, इसलिए {P} N का धक्का भी स्केटर को सरकाता रहता है। स्केटर ब्लेड तिरछे करके रुकते हैं।",
  "q1":"बोर्ड पर: {m} kg की वस्तु μ = {mu} वाली समतल सतह पर रखी है। {P} N का बल उसे बगल से धकेलता है। क्या वह फिसलेगी? (g = 9.8 m/s²)",
  "s1h":"{P} N, {F} N से कम है: स्थैतिक घर्षण उसे रोके रखता है",
  "s1m":"{P} N, {F} N से अधिक है: वह फिसलती है; a = (P − F) ÷ m",
  "a1h":"नहीं फिसलती: घर्षण = {P} N","a1m":"फिसलती है, a = {a} m/s²",
  "q2":"{m} kg का डिब्बा μ = {mu} वाले फ़र्श पर रखा है। अधिकतम घर्षण बल कितना है? (g = 9.8 m/s²)",
  "q3":"एक पेटी फ़र्श पर {N} N अभिलंब बल लगाती है। {P} N से धकेलने पर वह ठीक फिसलना शुरू करती है। μ कितना है?",
  "q4":"{v} m/s से चलती कार μ = {mu} वाली सड़क पर बिना फिसले पूरा ब्रेक लगाती है। रुकने की दूरी कितनी है? (g = 9.8 m/s²)",
  "und.surf":"सतह: {s} (μ = {mu})","s.wet":"गीली सड़क","s.dry":"सूखी सड़क","s.ice":"बर्फ़",
  "c.hold":"✔ स्थिर: स्थैतिक घर्षण","c.slide":"➜ फिसल रही है!","c.static":"स्थैतिक","c.sliding":"सर्पी","c.push":"धक्का P (N)","c.fric":"घर्षण f (N)"
 },
 te:{
  "sw.car":"{m} kg కారు రోడ్డుపై బ్రేక్ వేస్తుంది. బ్రేకులు టైర్ల నుంచి {P} N (న్యూటన్లు: తోపుడు ఎంత గట్టిది) అడుగుతాయి.","sw.almirah":"మీరు {m} kg బీరువాను (బరువైన అలమరా) {P} N (న్యూటన్లు: మీరు ఎంత గట్టిగా నెడతారు) తో నెడతారు.","sw.shoe":"{m} kg ఆటగాడు ఆగి తిరగడానికి కోర్టుపై {P} N (న్యూటన్లు: తోపుడు ఎంత గట్టిది) తో పక్కకు నెడతాడు.","sw.skate":"మంచుపై {m} kg స్కేటర్‌కు {P} N (న్యూటన్లు: తోపుడు ఎంత గట్టిది) తోపుడు అందుతుంది.","sw.idea":"<b>ఘర్షణ</b> అంటే రెండు ఉపరితలాల మధ్య పట్టు. అది ఒక హద్దు వరకు వస్తువులను కదలకుండా ఉంచుతుంది; ఇంకా గట్టిగా నెడితే అది <b>జారుతుంది</b>.","sw.limit":"ఉపరితలం పైకి ద్రవ్యరాశి × 9.8 = {m} × 9.8 = {N} N తో నెడుతుంది. పట్టు సంఖ్య (μ, ఉపరితలాలు ఎంత పట్టుకుంటాయి) {mu}, కాబట్టి హద్దు {mu} × {N} = <b>{F} N</b>.","sw.skid":"{P} N అనేది {F} N హద్దు కంటే ఎక్కువ, కాబట్టి టైర్లు <b>జారుతాయి</b>. జారే కారును తిప్పడం, ఆపడం కష్టం.","sw.slide":"{P} N అనేది {F} N హద్దు కంటే ఎక్కువ, కాబట్టి అది <b>జారుతుంది</b>. మిగిలిన {extra} N దాన్ని {a} m/s² (ప్రతి సెకనుకు, సెకనుకు మీటర్లు) వేగవంతం చేస్తాయి.","sw.holdEqCar":"{P} N అనేది {F} N హద్దుకు సరిగ్గా సమానం, కాబట్టి ఘర్షణ తోపుడుకు సరిగ్గా సమానమవుతుంది, టైర్లు జారకుండా <b>పట్టుకుంటాయి</b>.","sw.holdEqShoe":"{P} N అనేది {F} N హద్దుకు సరిగ్గా సమానం, కాబట్టి ఘర్షణ తోపుడుకు సరిగ్గా సమానమవుతుంది, బూట్లు జారకుండా <b>పట్టుకుంటాయి</b>.","sw.holdEq":"{P} N అనేది {F} N హద్దుకు సరిగ్గా సమానం, కాబట్టి ఘర్షణ తోపుడుకు సరిగ్గా సమానమవుతుంది, అది <b>కదలకుండా ఉంటుంది</b>.","sw.holdLtCar":"{P} N అనేది {F} N హద్దు కంటే తక్కువ, కాబట్టి ఘర్షణ తోపుడుకు సరిగ్గా సమానమవుతుంది, టైర్లు జారకుండా <b>పట్టుకుంటాయి</b>.","sw.holdLtShoe":"{P} N అనేది {F} N హద్దు కంటే తక్కువ, కాబట్టి ఘర్షణ తోపుడుకు సరిగ్గా సమానమవుతుంది, బూట్లు జారకుండా <b>పట్టుకుంటాయి</b>.","sw.holdLt":"{P} N అనేది {F} N హద్దు కంటే తక్కువ, కాబట్టి ఘర్షణ తోపుడుకు సరిగ్గా సమానమవుతుంది, అది <b>కదలకుండా ఉంటుంది</b>.","sw.tryUp":"ప్రయత్నించండి: పట్టు సంఖ్య స్లైడర్‌ను పెంచి, పైన ఉన్న లేబుల్ \"కదలదు\" గా మారడం చూడండి.","sw.tryDown":"ప్రయత్నించండి: పట్టు సంఖ్య స్లైడర్‌ను తగ్గించి (తడి లేదా మంచు ఉపరితలం లాగా), పైన ఉన్న లేబుల్ \"జారుతోంది!\" గా మారడం చూడండి.",
  "t5":"దొర్లుడు ఘర్షణ చాలా తక్కువ: చక్రాలపై అదే {m} kg కి μᵣN మాత్రమే చాలు, μᵣ ≈ 0.015, అంటే {F} N బదులు {Fr} N. స్థితిక ఘర్షణ μₛN వరకు తనంతట తానే సర్దుకుంటుంది; గతిక (జారుడు) ఘర్షణ μₖN కొంచెం తక్కువ; దొర్లుడు ఘర్షణ μᵣN ఇంకా తక్కువ. అందుకే చక్రాలు, బాల్ బేరింగ్‌లు వాడతాం.",
  "q5":"{m} kg బరువును కర్మాగారం నేలపై కదిలిస్తున్నారు. జారిస్తే μₖ = {mk}; చక్రాల ట్రాలీపై దొర్లుడు ఘర్షణ μᵣ = {mr}. రెండు ఘర్షణ బలాలు కనుగొనండి. (g = 9.8 m/s²)",
  "a5":"జారుడు {fk} N · దొర్లుడు {fr} N (సుమారు {k} రెట్లు తక్కువ)",
  "name":"ఘర్షణ",
  "fsub":"తలం ఇవ్వగల గరిష్ఠ ఘర్షణ = μ × అభిలంబ బలం N (సమతలంపై N = mg)",
  "idea":"తోపు μN చేరే వరకు ఘర్షణ వస్తువును కదలకుండా ఆపుతుంది. ఆ తర్వాత వస్తువు జారుతుంది, ఘర్షణ దాదాపు μN వద్దే ఉంటుంది.",
  "p.m":"ద్రవ్యరాశి m","p.mu":"ఘర్షణ గుణకం μ","p.P":"తోపు (లేదా బ్రేక్) బలం P",
  "ex.car":"🚗 తడి, పొడి రోడ్డుపై బ్రేక్","ex.almirah":"🗄️ బరువైన బీరువాను జరపడం","ex.shoe":"🏀 కోర్టుపై బూటు పట్టు","ex.skate":"⛸️ మంచుపై స్కేటింగ్",
  "v.N":"అభిలంబ బలం N = mg","v.F":"గరిష్ఠ ఘర్షణ μN","v.P":"తోపు P","v.f":"ఇప్పటి ఘర్షణ f","v.state":"ఏమవుతుంది","v.hold":"కదలదు (స్థైతిక ఘర్షణ)","v.slide":"జారుతుంది","v.a":"త్వరణం",
  "t1":"N = mg = {m} × 9.8 = {N} N, కాబట్టి ఘర్షణ గరిష్ఠంగా F = μN = {mu} × {N} = {F} N ఇవ్వగలదు.",
  "t2h":"తోపు ({P} N), {F} N కంటే తక్కువ, కాబట్టి స్థైతిక ఘర్షణ సరిగ్గా అంతే ({P} N) అయి సమతుల్యం చేస్తుంది, ఏదీ జారదు.",
  "t2s":"తోపు ({P} N), {F} N కంటే ఎక్కువ, కాబట్టి వస్తువు జారుతుంది. ఘర్షణ దాదాపు {F} N వద్ద ఉంటుంది, మిగిలిన {X} N వల్ల {a} m/s² త్వరణం వస్తుంది.",
  "t3":"అడగండి: బరువైన పెట్టెను కదిలించడం కంటే కదులుతూ ఉంచడం ఎందుకు తేలిక? (జారుడు ఘర్షణ సాధారణంగా గరిష్ఠ స్థైతిక ఘర్షణ కంటే కొంచెం తక్కువ.)",
  "t4.car":"పొడి రోడ్డు μ ≈ 0.7, తడి రోడ్డు μ ≈ 0.4: తడి రోడ్డుపై జారిపోకముందు టైర్లు సుమారు సగం బ్రేక్ బలమే ఇవ్వగలవు. ఇక్కడ గరిష్ఠ మందనం μg = {dec} m/s².",
  "t4.almirah":"బీరువా నుంచి సామాన్లు తీస్తే దాని ద్రవ్యరాశి, N తగ్గుతాయి; అధిగమించాల్సిన ఘర్షణ కూడా అదే నిష్పత్తిలో తగ్గుతుంది. కాళ్ల కింద గుడ్డ లేదా చక్రాలు μ ను తగ్గిస్తాయి.",
  "t4.shoe":"శుభ్రమైన కోర్టుపై రబ్బరు అడుగుల μ ఎక్కువ, కాబట్టి ఆటగాళ్లు వేగంగా ఆగి తిరగగలరు. కోర్టుపై దుమ్ము μ ను తగ్గిస్తుంది, ఆటగాళ్లు జారతారు.",
  "t4.skate":"మంచు μ చాలా తక్కువ (సుమారు 0.02), కాబట్టి {P} N తోపు కూడా స్కేటర్‌ను జారుతూ ఉంచుతుంది. స్కేటర్లు బ్లేడ్లను అడ్డంగా తిప్పి ఆగుతారు.",
  "q1":"బోర్డుపై: {m} kg వస్తువు μ = {mu} గల సమతలంపై ఉంది. {P} N బలం దాన్ని పక్కకు తోస్తుంది. అది జారుతుందా? (g = 9.8 m/s²)",
  "s1h":"{P} N, {F} N కంటే తక్కువ: స్థైతిక ఘర్షణ దాన్ని ఆపుతుంది",
  "s1m":"{P} N, {F} N కంటే ఎక్కువ: అది జారుతుంది; a = (P − F) ÷ m",
  "a1h":"జారదు: ఘర్షణ = {P} N","a1m":"జారుతుంది, a = {a} m/s²",
  "q2":"{m} kg పెట్టె μ = {mu} గల నేలపై ఉంది. గరిష్ఠ ఘర్షణ బలం ఎంత? (g = 9.8 m/s²)",
  "q3":"ఒక పెట్టె నేలపై {N} N అభిలంబ బలం కలిగిస్తుంది. {P} N తో తోస్తే అది సరిగ్గా జారడం మొదలుపెడుతుంది. μ ఎంత?",
  "q4":"{v} m/s వేగంతో వెళ్తున్న కారు μ = {mu} గల రోడ్డుపై జారకుండా గట్టిగా బ్రేక్ వేస్తుంది. ఆగే దూరం ఎంత? (g = 9.8 m/s²)",
  "und.surf":"తలం: {s} (μ = {mu})","s.wet":"తడి రోడ్డు","s.dry":"పొడి రోడ్డు","s.ice":"మంచు",
  "c.hold":"✔ కదలదు: స్థైతిక ఘర్షణ","c.slide":"➜ జారుతోంది!","c.static":"స్థైతిక","c.sliding":"జారుడు","c.push":"తోపు P (N)","c.fric":"ఘర్షణ f (N)"
 },
 ta:{
  "sw.car":"{m} kg கார் சாலையில் தடை போடுகிறது. தடைகள் டயர்களிடம் {P} N (நியூட்டன்: தள்ளுதல் எவ்வளவு வலுவானது) கேட்கின்றன.","sw.almirah":"நீங்கள் {m} kg பீரோவை (கனமான அலமாரி) {P} N (நியூட்டன்: எவ்வளவு வலுவாகத் தள்ளுகிறீர்கள்) விசையுடன் தள்ளுகிறீர்கள்.","sw.shoe":"{m} kg விளையாட்டு வீரர் நின்று திரும்புவதற்காக மைதானத்தில் {P} N (நியூட்டன்: தள்ளுதல் எவ்வளவு வலுவானது) விசையுடன் பக்கவாட்டில் தள்ளுகிறார்.","sw.skate":"பனியில் {m} kg சறுக்கு வீரருக்கு {P} N (நியூட்டன்: தள்ளுதல் எவ்வளவு வலுவானது) தள்ளுதல் கிடைக்கிறது.","sw.idea":"<b>உராய்வு</b> என்பது இரண்டு பரப்புகளுக்கு இடையிலான பிடிப்பு. அது ஓர் எல்லை வரை பொருள்களை அசையாமல் வைக்கிறது; இன்னும் வலுவாகத் தள்ளினால் அது <b>வழுக்குகிறது</b>.","sw.limit":"பரப்பு மேல்நோக்கி நிறை × 9.8 = {m} × 9.8 = {N} N விசையுடன் தள்ளுகிறது. பிடிப்பு எண் (μ, பரப்புகள் எவ்வளவு பிடிக்கின்றன) {mu}, எனவே எல்லை {mu} × {N} = <b>{F} N</b>.","sw.skid":"{P} N என்பது {F} N எல்லையை விட அதிகம், எனவே டயர்கள் <b>சறுக்குகின்றன</b>. சறுக்கும் காரைத் திருப்புவதும் நிறுத்துவதும் கடினம்.","sw.slide":"{P} N என்பது {F} N எல்லையை விட அதிகம், எனவே அது <b>வழுக்குகிறது</b>. மீதமுள்ள {extra} N அதை {a} m/s² (ஒவ்வொரு விநாடியும், விநாடிக்கு மீட்டர்) வேகப்படுத்துகிறது.","sw.holdEqCar":"{P} N என்பது {F} N எல்லைக்குச் சரியாகச் சமம், எனவே உராய்வு தள்ளுதலுக்குச் சரியாகச் சமமாகி, டயர்கள் சறுக்காமல் <b>பிடித்துக்கொள்கின்றன</b>.","sw.holdEqShoe":"{P} N என்பது {F} N எல்லைக்குச் சரியாகச் சமம், எனவே உராய்வு தள்ளுதலுக்குச் சரியாகச் சமமாகி, காலணிகள் வழுக்காமல் <b>பிடித்துக்கொள்கின்றன</b>.","sw.holdEq":"{P} N என்பது {F} N எல்லைக்குச் சரியாகச் சமம், எனவே உராய்வு தள்ளுதலுக்குச் சரியாகச் சமமாகி, அது <b>அசையாமல் நிற்கிறது</b>.","sw.holdLtCar":"{P} N என்பது {F} N எல்லையை விடக் குறைவு, எனவே உராய்வு தள்ளுதலுக்குச் சரியாகச் சமமாகி, டயர்கள் சறுக்காமல் <b>பிடித்துக்கொள்கின்றன</b>.","sw.holdLtShoe":"{P} N என்பது {F} N எல்லையை விடக் குறைவு, எனவே உராய்வு தள்ளுதலுக்குச் சரியாகச் சமமாகி, காலணிகள் வழுக்காமல் <b>பிடித்துக்கொள்கின்றன</b>.","sw.holdLt":"{P} N என்பது {F} N எல்லையை விடக் குறைவு, எனவே உராய்வு தள்ளுதலுக்குச் சரியாகச் சமமாகி, அது <b>அசையாமல் நிற்கிறது</b>.","sw.tryUp":"முயன்று பாருங்கள்: பிடிப்பு எண் நகர்த்தியை உயர்த்தி, மேலே உள்ள குறிப்பு \"அசையாது\" என மாறுவதைப் பாருங்கள்.","sw.tryDown":"முயன்று பாருங்கள்: பிடிப்பு எண் நகர்த்தியைக் குறைத்து (ஈரமான அல்லது பனிப் பரப்பு போல), மேலே உள்ள குறிப்பு \"வழுக்குகிறது!\" என மாறுவதைப் பாருங்கள்.",
  "t5":"உருளும் உராய்வு மிகக் குறைவு: சக்கரங்களில் அதே {m} kg-க்கு μᵣN போதும், μᵣ ≈ 0.015, அதாவது {F} N க்குப் பதில் {Fr} N. நிலை உராய்வு μₛN வரை தானாகச் சரிசெய்யும்; இயக்க (சறுக்கு) உராய்வு μₖN சற்றுக் குறைவு; உருளும் உராய்வு μᵣN இன்னும் குறைவு. அதனால்தான் சக்கரங்களும் பந்துத் தாங்கிகளும்.",
  "q5":"{m} kg சுமை தொழிற்சாலைத் தரையில் நகர்த்தப்படுகிறது. சறுக்கினால் μₖ = {mk}; சக்கரத் தள்ளுவண்டியில் உருளும் உராய்வு μᵣ = {mr}. இரண்டு உராய்வு விசைகளையும் காண்க. (g = 9.8 m/s²)",
  "a5":"சறுக்கு {fk} N · உருளும் {fr} N (ஏறக்குறைய {k} மடங்கு குறைவு)",
  "name":"உராய்வு",
  "fsub":"பரப்பு தரக்கூடிய பெரும உராய்வு = μ × செங்குத்து விசை N (சமதளத்தில் N = mg)",
  "idea":"தள்ளும் விசை μN ஐ அடையும் வரை உராய்வு பொருளை அசையாமல் பிடிக்கிறது. அதன் பின் பொருள் வழுக்கிச் செல்கிறது, உராய்வு சுமார் μN இலேயே இருக்கும்.",
  "p.m":"நிறை m","p.mu":"உராய்வுக் குணகம் μ","p.P":"தள்ளும் (அல்லது தடுக்கும்) விசை P",
  "ex.car":"🚗 ஈர, உலர்ந்த சாலையில் பிரேக்","ex.almirah":"🗄️ கனமான அலமாரியைத் தள்ளுதல்","ex.shoe":"🏀 மைதானத்தில் காலணிப் பிடிப்பு","ex.skate":"⛸️ பனிச்சறுக்கு",
  "v.N":"செங்குத்து விசை N = mg","v.F":"பெரும உராய்வு μN","v.P":"தள்ளும் விசை P","v.f":"இப்போதைய உராய்வு f","v.state":"என்ன நடக்கிறது","v.hold":"அசையாது (நிலை உராய்வு)","v.slide":"வழுக்குகிறது","v.a":"முடுக்கம்",
  "t1":"N = mg = {m} × 9.8 = {N} N, எனவே உராய்வு அதிகபட்சம் F = μN = {mu} × {N} = {F} N தர முடியும்.",
  "t2h":"தள்ளும் விசை ({P} N) {F} N ஐவிடக் குறைவு, எனவே நிலை உராய்வு அதற்குச் சரியாகச் சமமாகி ({P} N) எதுவும் வழுக்காது.",
  "t2s":"தள்ளும் விசை ({P} N) {F} N ஐவிட அதிகம், எனவே பொருள் வழுக்குகிறது. உராய்வு சுமார் {F} N இல் இருக்கும், மீதி {X} N ஆல் {a} m/s² முடுக்கம் கிடைக்கிறது.",
  "t3":"கேளுங்கள்: கனமான பெட்டியை நகர்த்தத் தொடங்குவதைவிட நகர்ந்துகொண்டே இருக்கச் செய்வது ஏன் எளிது? (வழுக்கு உராய்வு பொதுவாகப் பெரும நிலை உராய்வைவிடச் சற்றுக் குறைவு.)",
  "t4.car":"உலர்ந்த சாலை μ ≈ 0.7, ஈரச் சாலை μ ≈ 0.4: ஈரச் சாலையில் வழுக்கும் முன் டயர்கள் சுமார் பாதி பிரேக் விசையையே தரும். இங்கே சிறந்த எதிர்முடுக்கம் μg = {dec} m/s².",
  "t4.almirah":"அலமாரியிலிருந்து பொருள்களை எடுத்தால் அதன் நிறையும் N உம் குறையும்; வெல்ல வேண்டிய உராய்வும் அதே விகிதத்தில் குறையும். கால்களுக்குக் கீழ் துணி அல்லது சக்கரங்கள் μ ஐக் குறைக்கும்.",
  "t4.shoe":"சுத்தமான மைதானத்தில் ரப்பர் அடிப்பாகத்தின் μ அதிகம், எனவே வீரர்கள் வேகமாக நின்று திரும்ப முடியும். மைதானத்தில் தூசி μ ஐக் குறைத்து வீரர்களை வழுக்கச் செய்யும்.",
  "t4.skate":"பனிக்கட்டியின் μ மிகக் குறைவு (சுமார் 0.02), எனவே {P} N தள்ளலே சறுக்குபவரை வழுக்கிச் செல்ல வைக்கும். சறுக்குபவர்கள் கத்திகளைப் பக்கவாட்டில் திருப்பி நிற்கின்றனர்.",
  "q1":"பலகையில்: {m} kg பொருள் μ = {mu} கொண்ட சமதளத்தில் உள்ளது. {P} N விசை அதைப் பக்கவாட்டில் தள்ளுகிறது. அது வழுக்குமா? (g = 9.8 m/s²)",
  "s1h":"{P} N, {F} N ஐவிடக் குறைவு: நிலை உராய்வு அதைப் பிடிக்கிறது",
  "s1m":"{P} N, {F} N ஐவிட அதிகம்: அது வழுக்குகிறது; a = (P − F) ÷ m",
  "a1h":"வழுக்காது: உராய்வு = {P} N","a1m":"வழுக்குகிறது, a = {a} m/s²",
  "q2":"{m} kg பெட்டி μ = {mu} கொண்ட தரையில் உள்ளது. பெரும உராய்வு விசை என்ன? (g = 9.8 m/s²)",
  "q3":"ஒரு பெட்டி தரையின் மீது {N} N செங்குத்து விசையைச் செலுத்துகிறது. {P} N விசையால் தள்ளும்போது அது வழுக்கத் தொடங்குகிறது. μ என்ன?",
  "q4":"{v} m/s வேகத்தில் செல்லும் கார் μ = {mu} கொண்ட சாலையில் வழுக்காமல் முழு பிரேக் இடுகிறது. நிற்கும் தொலைவு என்ன? (g = 9.8 m/s²)",
  "und.surf":"பரப்பு: {s} (μ = {mu})","s.wet":"ஈரச் சாலை","s.dry":"உலர்ந்த சாலை","s.ice":"பனிக்கட்டி",
  "c.hold":"✔ அசையாது: நிலை உராய்வு","c.slide":"➜ வழுக்குகிறது!","c.static":"நிலை","c.sliding":"வழுக்கு","c.push":"தள்ளல் P (N)","c.fric":"உராய்வு f (N)"
 },
 kn:{
  "sw.car":"{m} kg ಕಾರು ರಸ್ತೆಯಲ್ಲಿ ಬ್ರೇಕ್ ಹಾಕುತ್ತದೆ. ಬ್ರೇಕುಗಳು ಟೈರುಗಳಿಂದ {P} N (ನ್ಯೂಟನ್: ತಳ್ಳುವಿಕೆ ಎಷ್ಟು ಬಲವಾಗಿದೆ) ಕೇಳುತ್ತವೆ.","sw.almirah":"ನೀವು {m} kg ಬೀರುವನ್ನು (ಭಾರವಾದ ಕಪಾಟು) {P} N (ನ್ಯೂಟನ್: ನೀವು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತೀರಿ) ಬಲದಿಂದ ತಳ್ಳುತ್ತೀರಿ.","sw.shoe":"{m} kg ಆಟಗಾರ ನಿಲ್ಲಲು ಮತ್ತು ತಿರುಗಲು ಅಂಕಣದಲ್ಲಿ {P} N (ನ್ಯೂಟನ್: ತಳ್ಳುವಿಕೆ ಎಷ್ಟು ಬಲವಾಗಿದೆ) ಬಲದಿಂದ ಪಕ್ಕಕ್ಕೆ ತಳ್ಳುತ್ತಾನೆ.","sw.skate":"ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ {m} kg ಸ್ಕೇಟರ್‌ಗೆ {P} N (ನ್ಯೂಟನ್: ತಳ್ಳುವಿಕೆ ಎಷ್ಟು ಬಲವಾಗಿದೆ) ತಳ್ಳುವಿಕೆ ಸಿಗುತ್ತದೆ.","sw.idea":"<b>ಘರ್ಷಣೆ</b> ಎಂದರೆ ಎರಡು ಮೇಲ್ಮೈಗಳ ನಡುವಿನ ಹಿಡಿತ. ಅದು ಒಂದು ಮಿತಿಯವರೆಗೆ ವಸ್ತುಗಳನ್ನು ಚಲಿಸದಂತೆ ಹಿಡಿಯುತ್ತದೆ; ಇನ್ನೂ ಬಲವಾಗಿ ತಳ್ಳಿದರೆ ಅದು <b>ಜಾರುತ್ತದೆ</b>.","sw.limit":"ಮೇಲ್ಮೈ ಮೇಲಕ್ಕೆ ದ್ರವ್ಯರಾಶಿ × 9.8 = {m} × 9.8 = {N} N ಬಲದಿಂದ ಒತ್ತುತ್ತದೆ. ಹಿಡಿತ ಸಂಖ್ಯೆ (μ, ಮೇಲ್ಮೈಗಳು ಎಷ್ಟು ಹಿಡಿಯುತ್ತವೆ) {mu}, ಆದ್ದರಿಂದ ಮಿತಿ {mu} × {N} = <b>{F} N</b>.","sw.skid":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಟೈರುಗಳು <b>ಜಾರುತ್ತವೆ</b>. ಜಾರುವ ಕಾರನ್ನು ತಿರುಗಿಸುವುದು ಮತ್ತು ನಿಲ್ಲಿಸುವುದು ಕಷ್ಟ.","sw.slide":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದು <b>ಜಾರುತ್ತದೆ</b>. ಉಳಿದ {extra} N ಅದನ್ನು {a} m/s² (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ, ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗಗೊಳಿಸುತ್ತದೆ.","sw.holdEqCar":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗೆ ಸರಿಯಾಗಿ ಸಮ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸರಿಯಾಗಿ ಸಮವಾಗುತ್ತದೆ ಮತ್ತು ಟೈರುಗಳು ಜಾರದೆ <b>ಹಿಡಿದುಕೊಳ್ಳುತ್ತವೆ</b>.","sw.holdEqShoe":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗೆ ಸರಿಯಾಗಿ ಸಮ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸರಿಯಾಗಿ ಸಮವಾಗುತ್ತದೆ ಮತ್ತು ಶೂಗಳು ಜಾರದೆ <b>ಹಿಡಿದುಕೊಳ್ಳುತ್ತವೆ</b>.","sw.holdEq":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗೆ ಸರಿಯಾಗಿ ಸಮ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸರಿಯಾಗಿ ಸಮವಾಗುತ್ತದೆ ಮತ್ತು ಅದು <b>ಚಲಿಸದೆ ನಿಲ್ಲುತ್ತದೆ</b>.","sw.holdLtCar":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸರಿಯಾಗಿ ಸಮವಾಗುತ್ತದೆ ಮತ್ತು ಟೈರುಗಳು ಜಾರದೆ <b>ಹಿಡಿದುಕೊಳ್ಳುತ್ತವೆ</b>.","sw.holdLtShoe":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸರಿಯಾಗಿ ಸಮವಾಗುತ್ತದೆ ಮತ್ತು ಶೂಗಳು ಜಾರದೆ <b>ಹಿಡಿದುಕೊಳ್ಳುತ್ತವೆ</b>.","sw.holdLt":"{P} N ಎಂಬುದು {F} N ಮಿತಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ತಳ್ಳುವಿಕೆಗೆ ಸರಿಯಾಗಿ ಸಮವಾಗುತ್ತದೆ ಮತ್ತು ಅದು <b>ಚಲಿಸದೆ ನಿಲ್ಲುತ್ತದೆ</b>.","sw.tryUp":"ಪ್ರಯತ್ನಿಸಿ: ಹಿಡಿತ ಸಂಖ್ಯೆ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಮೇಲಿನ ಗುರುತು \"ಚಲಿಸದು\" ಎಂದು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸಿ: ಹಿಡಿತ ಸಂಖ್ಯೆ ಸ್ಲೈಡರ್ ಅನ್ನು ಕಡಿಮೆ ಮಾಡಿ (ಒದ್ದೆ ಅಥವಾ ಮಂಜಿನ ಮೇಲ್ಮೈಯಂತೆ), ಮೇಲಿನ ಗುರುತು \"ಜಾರುತ್ತಿದೆ!\" ಎಂದು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಉರುಳುವ ಘರ್ಷಣೆ ತುಂಬಾ ಕಡಿಮೆ: ಚಕ್ರಗಳ ಮೇಲೆ ಅದೇ {m} kg ಗೆ μᵣN ಸಾಕು, μᵣ ≈ 0.015, ಅಂದರೆ {F} N ಬದಲು {Fr} N. ಸ್ಥಿರ ಘರ್ಷಣೆ μₛN ವರೆಗೆ ತಾನೇ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ; ಚಲನ (ಜಾರುವ) ಘರ್ಷಣೆ μₖN ಸ್ವಲ್ಪ ಕಡಿಮೆ; ಉರುಳುವ ಘರ್ಷಣೆ μᵣN ಇನ್ನೂ ಕಡಿಮೆ. ಅದಕ್ಕೇ ಚಕ್ರಗಳು ಮತ್ತು ಬಾಲ್ ಬೇರಿಂಗ್‌ಗಳು.",
  "q5":"{m} kg ಹೊರೆಯನ್ನು ಕಾರ್ಖಾನೆಯ ನೆಲದ ಮೇಲೆ ಸಾಗಿಸಲಾಗುತ್ತದೆ. ಜಾರಿಸಿದರೆ μₖ = {mk}; ಚಕ್ರದ ಟ್ರಾಲಿಯ ಮೇಲೆ ಉರುಳುವ ಘರ್ಷಣೆ μᵣ = {mr}. ಎರಡೂ ಘರ್ಷಣಾ ಬಲಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "a5":"ಜಾರುವ {fk} N · ಉರುಳುವ {fr} N (ಸುಮಾರು {k} ಪಟ್ಟು ಕಡಿಮೆ)",
  "name":"ಘರ್ಷಣೆ",
  "fsub":"ಮೇಲ್ಮೈ ಕೊಡಬಲ್ಲ ಗರಿಷ್ಠ ಘರ್ಷಣೆ = μ × ಲಂಬ ಬಲ N (ಸಮತಟ್ಟಿನಲ್ಲಿ N = mg)",
  "idea":"ತಳ್ಳುವ ಬಲ μN ತಲುಪುವವರೆಗೆ ಘರ್ಷಣೆ ವಸ್ತುವನ್ನು ಚಲಿಸದಂತೆ ಹಿಡಿಯುತ್ತದೆ. ನಂತರ ವಸ್ತು ಜಾರುತ್ತದೆ, ಘರ್ಷಣೆ ಸುಮಾರು μN ನಲ್ಲೇ ಇರುತ್ತದೆ.",
  "p.m":"ದ್ರವ್ಯರಾಶಿ m","p.mu":"ಘರ್ಷಣಾ ಗುಣಾಂಕ μ","p.P":"ತಳ್ಳುವ (ಅಥವಾ ಬ್ರೇಕ್) ಬಲ P",
  "ex.car":"🚗 ಒದ್ದೆ, ಒಣ ರಸ್ತೆಯಲ್ಲಿ ಬ್ರೇಕ್","ex.almirah":"🗄️ ಭಾರವಾದ ಬೀರು ಸರಿಸುವುದು","ex.shoe":"🏀 ಅಂಗಣದಲ್ಲಿ ಶೂ ಹಿಡಿತ","ex.skate":"⛸️ ಮಂಜುಗಡ್ಡೆಯ ಮೇಲೆ ಸ್ಕೇಟಿಂಗ್",
  "v.N":"ಲಂಬ ಬಲ N = mg","v.F":"ಗರಿಷ್ಠ ಘರ್ಷಣೆ μN","v.P":"ತಳ್ಳುವ ಬಲ P","v.f":"ಈಗಿನ ಘರ್ಷಣೆ f","v.state":"ಏನಾಗುತ್ತದೆ","v.hold":"ಚಲಿಸದು (ಸ್ಥಿರ ಘರ್ಷಣೆ)","v.slide":"ಜಾರುತ್ತದೆ","v.a":"ವೇಗೋತ್ಕರ್ಷ",
  "t1":"N = mg = {m} × 9.8 = {N} N, ಆದ್ದರಿಂದ ಘರ್ಷಣೆ ಹೆಚ್ಚೆಂದರೆ F = μN = {mu} × {N} = {F} N ಕೊಡಬಲ್ಲದು.",
  "t2h":"ತಳ್ಳುವ ಬಲ ({P} N) {F} N ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಸ್ಥಿರ ಘರ್ಷಣೆ ಅದಕ್ಕೆ ಸರಿಯಾಗಿ ಸಮವಾಗಿ ({P} N) ಏನೂ ಜಾರುವುದಿಲ್ಲ.",
  "t2s":"ತಳ್ಳುವ ಬಲ ({P} N) {F} N ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ವಸ್ತು ಜಾರುತ್ತದೆ. ಘರ್ಷಣೆ ಸುಮಾರು {F} N ನಲ್ಲಿರುತ್ತದೆ, ಉಳಿದ {X} N ನಿಂದ {a} m/s² ವೇಗೋತ್ಕರ್ಷ ಸಿಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಭಾರದ ಪೆಟ್ಟಿಗೆಯನ್ನು ಚಲಿಸಲು ಆರಂಭಿಸುವುದಕ್ಕಿಂತ ಚಲಿಸುತ್ತಲೇ ಇಡುವುದು ಏಕೆ ಸುಲಭ? (ಜಾರುವ ಘರ್ಷಣೆ ಸಾಮಾನ್ಯವಾಗಿ ಗರಿಷ್ಠ ಸ್ಥಿರ ಘರ್ಷಣೆಗಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ.)",
  "t4.car":"ಒಣ ರಸ್ತೆ μ ≈ 0.7, ಒದ್ದೆ ರಸ್ತೆ μ ≈ 0.4: ಒದ್ದೆ ರಸ್ತೆಯಲ್ಲಿ ಜಾರುವ ಮೊದಲು ಟೈರ್‌ಗಳು ಸುಮಾರು ಅರ್ಧ ಬ್ರೇಕ್ ಬಲ ಮಾತ್ರ ಕೊಡುತ್ತವೆ. ಇಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಮಂದನ μg = {dec} m/s².",
  "t4.almirah":"ಬೀರುವಿನಿಂದ ವಸ್ತುಗಳನ್ನು ತೆಗೆದರೆ ಅದರ ದ್ರವ್ಯರಾಶಿ ಮತ್ತು N ಕಡಿಮೆಯಾಗುತ್ತವೆ; ಗೆಲ್ಲಬೇಕಾದ ಘರ್ಷಣೆಯೂ ಅದೇ ಪ್ರಮಾಣದಲ್ಲಿ ಇಳಿಯುತ್ತದೆ. ಕಾಲುಗಳ ಕೆಳಗೆ ಬಟ್ಟೆ ಅಥವಾ ಚಕ್ರಗಳು μ ಇಳಿಸುತ್ತವೆ.",
  "t4.shoe":"ಸ್ವಚ್ಛ ಅಂಗಣದಲ್ಲಿ ರಬ್ಬರ್ ಅಡಿಭಾಗದ μ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಆಟಗಾರರು ಬೇಗ ನಿಂತು ತಿರುಗಬಲ್ಲರು. ಅಂಗಣದ ಧೂಳು μ ಇಳಿಸಿ ಆಟಗಾರರನ್ನು ಜಾರಿಸುತ್ತದೆ.",
  "t4.skate":"ಮಂಜುಗಡ್ಡೆಯ μ ಬಹಳ ಕಡಿಮೆ (ಸುಮಾರು 0.02), ಆದ್ದರಿಂದ {P} N ತಳ್ಳುವಿಕೆಯೂ ಸ್ಕೇಟರ್ ಅನ್ನು ಜಾರುತ್ತಲೇ ಇಡುತ್ತದೆ. ಸ್ಕೇಟರ್‌ಗಳು ಬ್ಲೇಡ್ ಅಡ್ಡ ತಿರುಗಿಸಿ ನಿಲ್ಲುತ್ತಾರೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ವಸ್ತು μ = {mu} ಇರುವ ಸಮತಟ್ಟಾದ ಮೇಲ್ಮೈಯಲ್ಲಿದೆ. {P} N ಬಲ ಅದನ್ನು ಪಕ್ಕಕ್ಕೆ ತಳ್ಳುತ್ತದೆ. ಅದು ಜಾರುತ್ತದೆಯೇ? (g = 9.8 m/s²)",
  "s1h":"{P} N, {F} N ಗಿಂತ ಕಡಿಮೆ: ಸ್ಥಿರ ಘರ್ಷಣೆ ಅದನ್ನು ಹಿಡಿಯುತ್ತದೆ",
  "s1m":"{P} N, {F} N ಗಿಂತ ಹೆಚ್ಚು: ಅದು ಜಾರುತ್ತದೆ; a = (P − F) ÷ m",
  "a1h":"ಜಾರುವುದಿಲ್ಲ: ಘರ್ಷಣೆ = {P} N","a1m":"ಜಾರುತ್ತದೆ, a = {a} m/s²",
  "q2":"{m} kg ಪೆಟ್ಟಿಗೆ μ = {mu} ಇರುವ ನೆಲದ ಮೇಲಿದೆ. ಗರಿಷ್ಠ ಘರ್ಷಣಾ ಬಲ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "q3":"ಒಂದು ಪೆಟ್ಟಿಗೆ ನೆಲದ ಮೇಲೆ {N} N ಲಂಬ ಬಲ ಹಾಕುತ್ತದೆ. {P} N ನಿಂದ ತಳ್ಳಿದಾಗ ಅದು ಸರಿಯಾಗಿ ಜಾರಲು ಆರಂಭಿಸುತ್ತದೆ. μ ಎಷ್ಟು?",
  "q4":"{v} m/s ವೇಗದ ಕಾರು μ = {mu} ಇರುವ ರಸ್ತೆಯಲ್ಲಿ ಜಾರದೆ ಪೂರ್ಣ ಬ್ರೇಕ್ ಹಾಕುತ್ತದೆ. ನಿಲ್ಲುವ ದೂರ ಎಷ್ಟು? (g = 9.8 m/s²)",
  "und.surf":"ಮೇಲ್ಮೈ: {s} (μ = {mu})","s.wet":"ಒದ್ದೆ ರಸ್ತೆ","s.dry":"ಒಣ ರಸ್ತೆ","s.ice":"ಮಂಜುಗಡ್ಡೆ",
  "c.hold":"✔ ಚಲಿಸದು: ಸ್ಥಿರ ಘರ್ಷಣೆ","c.slide":"➜ ಜಾರುತ್ತಿದೆ!","c.static":"ಸ್ಥಿರ","c.sliding":"ಜಾರುವ","c.push":"ತಳ್ಳುವಿಕೆ P (N)","c.fric":"ಘರ್ಷಣೆ f (N)"
 }
},
kw:{
  en:{law:["friction","coefficient of friction","limiting friction","static friction","kinetic friction","sliding friction","grip","skid","wet road","dry road"],
    ex:{car:["braking","brakes","wet road","dry road","tyre","tire","car","road"],almirah:["almirah","cupboard","wardrobe"],shoe:["shoe","sneaker","basketball","court"],skate:["ice skat","skating","skate","rink"]},
    param:{m:["mass"],mu:["coefficient","friction"],P:["push","force"]},fb:["friction","almirah","cupboard","wardrobe"],
    surf:{wet:["wet road","wet"],dry:["dry road","dry"],ice:[" ice","rink"]}},
  es:{law:["fricción","rozamiento","coeficiente de","adherencia","derrap","carretera mojada","carretera seca"],
    ex:{car:["frena","frenado","carretera mojada","carretera seca","neumático","llanta","coche"],almirah:["armario","ropero"],shoe:["zapatilla","baloncesto","básquet","cancha"],skate:["patina","pista de hielo"]},
    param:{m:["masa"],mu:["coeficiente"],P:["empuje","fuerza"]},fb:["fricción","rozamiento","armario","ropero"],
    surf:{wet:["mojad"],dry:["seca"],ice:["hielo"]}},
  hi:{law:["घर्षण","घर्षण गुणांक","सीमांत घर्षण","स्थैतिक घर्षण","सर्पी घर्षण","गीली सड़क","सूखी सड़क"],
    ex:{car:["ब्रेक","गीली सड़क","सूखी सड़क","टायर","कार"],almirah:["अलमारी"],shoe:["जूते","जूता","बास्केटबॉल","कोर्ट"],skate:["स्केटिंग","स्केट"]},
    param:{m:["द्रव्यमान"],mu:["गुणांक"],P:["धक्का","बल"]},fb:["घर्षण","अलमारी"],
    surf:{wet:["गीली"],dry:["सूखी"],ice:["बर्फ"]}},
  te:{law:["ఘర్షణ","ఘర్షణ గుణకం","స్థైతిక ఘర్షణ","జారుడు ఘర్షణ","తడి రోడ్డు","పొడి రోడ్డు"],
    ex:{car:["బ్రేక్","తడి రోడ్డు","పొడి రోడ్డు","టైర్","కారు"],almirah:["బీరువా","అల్మారా"],shoe:["బూటు","షూ","బాస్కెట్‌బాల్","కోర్టు"],skate:["స్కేటింగ్","స్కేట్"]},
    param:{m:["ద్రవ్యరాశి"],mu:["గుణకం"],P:["తోపు","బలం"]},fb:["ఘర్షణ","బీరువా","అల్మారా"],
    surf:{wet:["తడి"],dry:["పొడి"],ice:["మంచు"]}},
  ta:{law:["உராய்வு","உராய்வுக் குணகம்","நிலை உராய்வு","வழுக்கு உராய்வு","ஈரச் சாலை","உலர்ந்த சாலை"],
    ex:{car:["பிரேக்","ஈரச் சாலை","ஈரமான சாலை","உலர்ந்த சாலை","டயர்"],almirah:["அலமாரி","பீரோ"],shoe:["ஷூ","கூடைப்பந்து"],skate:["ஸ்கேட்டிங்","பனிச்சறுக்கு"]},
    param:{m:["நிறை"],mu:["குணகம்"],P:["தள்ளல்","விசை"]},fb:["உராய்வு","அலமாரி","பீரோ"],
    surf:{wet:["ஈர"],dry:["உலர்ந்த"],ice:["பனிக்கட்டி"]}},
  kn:{law:["ಘರ್ಷಣ","ಘರ್ಷಣಾ ಗುಣಾಂಕ","ಸ್ಥಿರ ಘರ್ಷಣೆ","ಜಾರುವ ಘರ್ಷಣೆ","ಒದ್ದೆ ರಸ್ತೆ","ಒಣ ರಸ್ತೆ"],
    ex:{car:["ಬ್ರೇಕ್","ಒದ್ದೆ ರಸ್ತೆ","ಒಣ ರಸ್ತೆ","ಟೈರ್","ಕಾರು"],almirah:["ಬೀರು","ಕಪಾಟು","ಅಲ್ಮೆರಾ"],shoe:["ಶೂ","ಬೂಟು","ಬ್ಯಾಸ್ಕೆಟ್‌ಬಾಲ್","ಅಂಗಣ"],skate:["ಸ್ಕೇಟಿಂಗ್","ಸ್ಕೇಟ್"]},
    param:{m:["ದ್ರವ್ಯರಾಶಿ"],mu:["ಗುಣಾಂಕ"],P:["ತಳ್ಳು","ಬಲ"]},fb:["ಘರ್ಷಣ","ಬೀರು","ಕಪಾಟು"],
    surf:{wet:["ಒದ್ದೆ"],dry:["ಒಣ"],ice:["ಮಂಜುಗಡ್ಡೆ"]}}
}
});
})(window.TB);
