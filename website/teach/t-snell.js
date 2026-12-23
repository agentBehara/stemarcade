// Refraction & Snell's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='snell', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const MATS=[['air',1],['water',1.33],['glass',1.5],['diamond',2.42]];
const matOf=n=>{ const m=MATS.find(([,v])=>Math.abs(v-n)<0.015); return m?m[0]:null; };
const tint=n=>'rgba(90,170,255,'+(0.06+0.3*clamp((n-1)/1.5,0,1)).toFixed(3)+')';
TB.topic({
id:ID, subj:'phy', ord:6, short:"n₁ sin θ₁ = n₂ sin θ₂",
hint:["angle"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'n₁ sin θ₁ = n₂ sin θ₂',
params:{ n1:{l:'p.n1',u:'',min:1,max:2.5,step:0.01}, n2:{l:'p.n2',u:'',min:1,max:2.5,step:0.01}, th:{l:'p.th',u:'°',min:0,max:89,step:1,kind:'angle'} },
examples:[
  {id:'pencil',set:{n1:1.33,n2:1,th:30}},
  {id:'pool',set:{n1:1.33,n2:1,th:20}},
  {id:'fibre',set:{n1:1.5,n2:1.46,th:80}},
  {id:'diamond',set:{n1:2.42,n2:1,th:35}}
],
calc(p){ const s1=Math.sin(p.th*RAD), s=p.n1*s1, s2=s/p.n2, tir=s2>1+1e-9, th2=tir?NaN:Math.asin(Math.min(1,s2))/RAD, crit=p.n1>p.n2?Math.asin(p.n2/p.n1)/RAD:NaN;
  return {s1,s,s2,tir,th2,crit,ratio:p.n2/p.n1}; },
vals(p,r,ex){ const nm=n=>{ const m=matOf(n); return m?' ('+tx('mat.'+m)+')':''; };
  return [['n₁',fmt(p.n1)+nm(p.n1)],['n₂',fmt(p.n2)+nm(p.n2)],[tx('v.th1'),fmt(p.th)+'°'],['n₁ sin θ₁',fmt(r.s,3)],['sin θ₂',r.tir?fmt(r.s2,3)+' > 1':fmt(r.s2,3)],
    [tx('v.th2'),r.tir?tx('v.tir'):fmt(r.th2,1)+'°'],[tx('v.crit'),isFinite(r.crit)?fmt(r.crit,1)+'°':tx('v.nocrit')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const n1=fmt(p.n1), n2=fmt(p.n2), th=fmt(p.th), S=(k,v)=>tx('sw.'+k,v), nm=(n,k)=>{ const m=matOf(n); return m?tx('mat.'+m):(ex.id==='fibre'?S(k?'nmCoat':'nmCore'):S('nmMat',{k:k?2:1})); }, sp=n=>fmt(Math.round(300000/n/1000)*1000), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and materials are filled in with {placeholders}.
  const id=['pencil','pool','fibre','diamond'].includes(ex.id)?ex.id:'pencil', a=nm(p.n1), b=nm(p.n2,1);
  out.push(S('ex_'+id,{a,b,th}));
  out.push(S('speed',{sa:sp(p.n1),a,n1,sb:sp(p.n2),b,n2}));
  if(Math.abs(p.n1-p.n2)<1e-9) out.push(S('same'));
  else if(p.th===0) out.push(S('zero'));
  else if(r.tir) out.push(S('tir',{b,c:fmt(r.crit,1),th}));
  else out.push(S(p.n2>p.n1?'bendT':'bendA',{b,th,t2:fmt(r.th2,1)})+(p.n1>p.n2?' '+S('past',{c:fmt(r.crit,1)}):''));
  out.push(id==='pool'?(r.ratio<1?S('poolLess',{r:fmt(r.ratio,2),n2,n1,d:fmt(2*r.ratio)}):r.ratio>1?S('poolMore',{r:fmt(r.ratio,2),n2,n1}):S('poolEq'))
    :id==='fibre'?S(r.tir?'fibreIn':'fibreLeak'):S('x_'+id));
  out.push(S(p.n1>p.n2?'tryCrit':'tryBend'));
  return out; },
talk(p,r,ex){ const n1=fmt(p.n1), n2=fmt(p.n2);
  return [r.tir?tx('t1b',{n1,th:fmt(p.th),s:fmt(r.s,3),n2,s2:fmt(r.s2,3)}):tx('t1',{n1,th:fmt(p.th),s:fmt(r.s,3),n2,s2:fmt(r.s2,3),th2:fmt(r.th2,1)}),
    p.n1<p.n2?tx('t2a',{n1,n2}):p.n1>p.n2?tx('t2b',{n1,n2,c:fmt(r.crit,1)}):tx('t2c'),
    tx('t3'), tx('t4.'+ex.id,{r:fmt(r.ratio,2),a:fmt(2*r.ratio)})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, X0=296, P=[620,300], Lr=230;
  sky(c,W,H);
  // two media: n₂ above, n₁ below (the light comes from below)
  c.fillStyle=tint(p.n2); c.fillRect(X0,0,W-X0,P[1]); c.fillStyle=tint(p.n1); c.fillRect(X0,P[1],W-X0,H-P[1]);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,P[1]); c.lineTo(W,P[1]); c.stroke();
  c.setLineDash([7,6]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(P[0],40); c.lineTo(P[0],H-10); c.stroke(); c.setLineDash([]);
  const m1=matOf(p.n1), m2=matOf(p.n2);
  label(c,'n₂ = '+fmt(p.n2)+(m2?' · '+tx('mat.'+m2):''),X0+12,30,THEME.ink,16,'left'); label(c,'n₁ = '+fmt(p.n1)+(m1?' · '+tx('mat.'+m1):''),X0+12,H-26,THEME.ink,16,'left');
  const a1=p.th*RAD, S=[P[0]-Lr*Math.sin(a1),P[1]+Lr*Math.cos(a1)], R=[P[0]+Lr*Math.sin(a1),P[1]+Lr*Math.cos(a1)];
  const a2=r.tir?0:r.th2*RAD, E=[P[0]+Lr*Math.sin(a2),P[1]-Lr*Math.cos(a2)];
  // critical angle guide
  if(isFinite(r.crit)){ const ac=r.crit*RAD; c.setLineDash([3,5]); c.strokeStyle=THEME.fric; c.lineWidth=1.5; c.beginPath(); c.moveTo(P[0],P[1]); c.lineTo(P[0]-170*Math.sin(ac),P[1]+170*Math.cos(ac)); c.stroke(); c.setLineDash([]);
    label(c,'c = '+fmt(r.crit,1)+'°',P[0]-170*Math.sin(ac)-6,P[1]+170*Math.cos(ac)+16,THEME.fric,14,'right'); }
  // rays: incident, reflected (faint unless total internal reflection), refracted
  const ray=(A,B,col,w)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); };
  ray(S,P,THEME.gold,5); c.globalAlpha=r.tir?1:0.3; ray(P,R,THEME.gold,r.tir?5:3); c.globalAlpha=1; if(!r.tir) ray(P,E,THEME.vel,5);
  // light pulses moving along the path
  const out=r.tir?R:E; for(let k=0;k<4;k++){ const u=done?(k+0.5)/4:((t*0.45+k/4)%1)*2; const Q=u<1?[S[0]+(P[0]-S[0])*u,S[1]+(P[1]-S[1])*u]:[P[0]+(out[0]-P[0])*(u-1),P[1]+(out[1]-P[1])*(u-1)];
    if(done&&k>1) continue; c.fillStyle='#fff8c4'; c.beginPath(); c.arc(Q[0],Q[1],6,0,7); c.fill(); }
  // angle arcs and values
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(P[0],P[1],56,Math.PI/2,Math.PI/2+a1,false); c.stroke();
  label(c,'θ₁ = '+fmt(p.th)+'°',P[0]-70*Math.sin(a1/2)-20,P[1]+82,THEME.gold,17,'right');
  if(!r.tir){ c.strokeStyle=THEME.vel; c.beginPath(); c.arc(P[0],P[1],56,-Math.PI/2,-Math.PI/2+a2,false); c.stroke(); label(c,'θ₂ = '+fmt(r.th2,1)+'°',P[0]+30,P[1]-84,THEME.vel,17,'left'); }
  else label(c,tx('c.tir'),P[0]+20,P[1]-60,THEME.fric,18,'left');
  // left column: the numbers, then the real-world picture
  readout(c,['n₁ sin θ₁ = '+fmt(r.s,3),'sin θ₂ = '+(r.tir?fmt(r.s2,3)+' > 1':fmt(r.s2,3)),'θ₂ = '+(r.tir?'—':fmt(r.th2,1)+'°'),'c = '+(isFinite(r.crit)?fmt(r.crit,1)+'°':'—')],12,14);
  c.fillStyle=THEME.panel; rr(c,12,150,272,376,12); c.fill();
  const ix=148, tw=t*1.3;
  if(ex.id==='pencil'||ex.id==='pool'){
    if(ex.id==='pencil'){ c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(78,220); c.lineTo(92,500); c.lineTo(204,500); c.lineTo(218,220); c.stroke();
      c.fillStyle='rgba(90,170,255,0.45)'; c.fillRect(86,320,124,178); const sh=clamp((p.n1/p.n2-1)*60,-30,40);
      c.save(); c.lineCap='round'; c.strokeStyle='#ffb300'; c.lineWidth=11; c.beginPath(); c.moveTo(230,190); c.lineTo(150,320); c.stroke(); c.beginPath(); c.moveTo(150+sh,320); c.lineTo(64+sh*1.6,460); c.stroke(); c.restore(); }
    else { c.fillStyle='#bcaaa4'; c.fillRect(24,300,248,204); c.fillStyle='rgba(60,150,230,0.7)'; c.fillRect(40,300,216,196); const ap=300+196*clamp(r.ratio,0.3,0.9);
      c.fillStyle='#4e342e'; c.fillRect(40,496,216,6); c.setLineDash([6,5]); c.strokeStyle='#fff59d'; c.lineWidth=2; c.beginPath(); c.moveTo(40,ap); c.lineTo(256,ap); c.stroke(); c.setLineDash([]);
      label(c,tx('c.real'),ix,516,THEME.ink,14); label(c,tx('c.looks'),ix,ap-14,THEME.gold,14); person(c,90,298,0.8,'#ffcc80'); }
  } else if(ex.id==='fibre'){
    c.strokeStyle='#90a4ae'; c.lineWidth=34; c.lineCap='round'; c.beginPath(); c.moveTo(40,250); c.bezierCurveTo(140,200,170,470,262,420); c.stroke(); c.strokeStyle='#e1f5fe'; c.lineWidth=18; c.stroke();
    c.lineCap='butt'; c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=40;i++){ const u=i/40, bx=(1-u)**3*40+3*(1-u)**2*u*140+3*(1-u)*u*u*170+u**3*262, by=(1-u)**3*250+3*(1-u)**2*u*200+3*(1-u)*u*u*470+u**3*420;
      const y2=by+(i%2?7:-7); i?c.lineTo(bx,y2):c.moveTo(bx,y2); } c.stroke();
    const u=done?0.5:(tw*0.25)%1, bx=(1-u)**3*40+3*(1-u)**2*u*140+3*(1-u)*u*u*170+u**3*262, by=(1-u)**3*250+3*(1-u)**2*u*200+3*(1-u)*u*u*470+u**3*420; c.fillStyle='#fff8c4'; c.beginPath(); c.arc(bx,by,6,0,7); c.fill();
  } else {
    c.fillStyle='rgba(225,245,254,0.9)'; c.strokeStyle='#4fc3f7'; c.lineWidth=2; c.beginPath(); c.moveTo(68,300); c.lineTo(228,300); c.lineTo(262,250+80); c.lineTo(148,480); c.lineTo(34,330); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(98,300); c.lineTo(148,480); c.lineTo(198,300); c.moveTo(34,330); c.lineTo(262,330); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(118,200); c.lineTo(118,300); c.lineTo(190,420); c.lineTo(100,400); c.lineTo(178,300); c.lineTo(198,210); c.stroke();
    for(let k=0;k<5;k++){ const a=k*1.26+tw*0.6, sp=done?1:0.5+0.5*Math.sin(tw*3+k*2); c.fillStyle='rgba(255,248,196,'+sp.toFixed(2)+')'; c.beginPath(); c.arc(148+80*Math.cos(a),250+40*Math.sin(a),4+3*sp,0,7); c.fill(); }
  }
  label(c,exName(this,ex),ix,176,THEME.ink,15);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{n1:fmt(p.n1),n2:fmt(p.n2),th:fmt(p.th)}),steps:['sin θ₂ = n₁ sin θ₁ ÷ n₂',`sin θ₂ = ${fmt(p.n1)} × ${fmt(r.s1,3)} ÷ ${fmt(p.n2)} = ${fmt(r.s2,3)}`],
    ans:r.tir?tx('a1.tir'):`θ₂ = ${fmt(r.th2,1)}°`};
  const M2=pick([['water',1.33],['glass',1.5]]), th2=pick([30,45,60]), s2=Math.sin(th2*RAD)/M2[1];
  const q2={q:tx('q2',{mat:tx('mat.'+M2[0]),n:M2[1],th:th2}),steps:['1 × sin θ₁ = n × sin θ₂',`sin θ₂ = ${fmt(Math.sin(th2*RAD),3)} ÷ ${M2[1]} = ${fmt(s2,3)}`],ans:`θ₂ = ${fmt(Math.asin(s2)/RAD,1)}°`};
  const M3=pick([['water',1.33],['glass',1.5],['diamond',2.42]]);
  const q3={q:tx('q3',{mat:tx('mat.'+M3[0]),n:M3[1]}),steps:['sin c = n₂ ÷ n₁',`sin c = 1 ÷ ${M3[1]} = ${fmt(1/M3[1],3)}`],ans:`c = ${fmt(Math.asin(1/M3[1])/RAD,1)}°`};
  const d4=pick([1.5,2,2.5,3,4]);
  const q4={q:tx('q4',{d:d4}),steps:[tx('s4a'),`${d4} ÷ 1.33 = ${fmt(d4/1.33)}`],ans:tx('a4',{a:fmt(d4/1.33)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const as=x.byKind('angle'); if(as[0]) setP('th',as[0].v);
  // materials in the order they are named: the first is where the light comes from
  const qq=q.replace(/glass of|glass with/g,'      ');
  const found=MATS.map(([m,n])=>{ let at=-1; ((x.KW.mat||{})[m]||[]).forEach(w=>{ const i=qq.indexOf(w); if(i>=0&&(at<0||i<at)) at=i; }); return {m,n,at}; }).filter(o=>o.at>=0).sort((a,b)=>a.at-b.at);
  const und=o=>tx('und.mat',{m:tx('mat.'+o.m),n:fmt(o.n)});
  if(found.length>=2){ setP('n1',found[0].n,'n₁: '+und(found[0])); setP('n2',found[1].n,'n₂: '+und(found[1])); }
  else if(found.length===1&&found[0].m!=='air'){ setP('n1',found[0].n,'n₁: '+und(found[0])); setP('n2',1,'n₂: '+tx('und.mat',{m:tx('mat.air'),n:'1'})); }
  // bare refractive indices (1 … 2.5) in order: n₁, then n₂
  const bare=nums.filter(n=>!n.kind&&n.v>=1&&n.v<=2.5); if(bare[0]&&found.length<2){ setP('n1',bare[0].v); bare[0].kind='used'; if(bare[1]){ setP('n2',bare[1].v); bare[1].kind='used'; } }
},
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","pencil in a glass of water: light goes from water into air at 30°","pencil",{"n1":1.33,"n2":1,"th":30}],
  ["en","why does a swimming pool look shallow? light from water to air at 20°","pool",{"n1":1.33,"n2":1,"th":20}],
  ["en","optical fibre: core 1.5, cladding 1.46, ray hits the wall at 80°","fibre",{"n1":1.5,"n2":1.46,"th":80}],
  ["en","diamond sparkle: light inside a diamond meets air at 35°","diamond",{"n1":2.42,"n2":1,"th":35}],
  ["en","refraction: light from air into glass at 45°","diamond",{"n1":1,"n2":1.5,"th":45}],
  ["es","lápiz en un vaso de agua: la luz pasa del agua al aire con 30°","pencil",{"n1":1.33,"n2":1,"th":30}],
  ["hi","पानी में पेंसिल: प्रकाश पानी से हवा में 30° पर जाता है","pencil",{"n1":1.33,"n2":1,"th":30}],
  ["te","ఈత కొలను లోతు తక్కువగా కనిపిస్తుంది: కాంతి నీటి నుండి గాలిలోకి 20° వద్ద","pool",{"n1":1.33,"n2":1,"th":20}],
  ["ta","ஒளி இழை: உள்ளகம் 1.5, உறை 1.46, கோணம் 80°","fibre",{"n1":1.5,"n2":1.46,"th":80}],
  ["kn","ವಜ್ರದ ಹೊಳಪು: ವಜ್ರದಿಂದ ಗಾಳಿಗೆ ಬೆಳಕು 35° ಕೋನದಲ್ಲಿ","diamond",{"n1":2.42,"n2":1,"th":35}]
],
// every string, by language; keys are written without the "snell." prefix
i18n:{
 en:{
   "sw.nmCoat":"the coating","sw.nmCore":"the core","sw.nmMat":"material {k}","sw.ex_pencil":"A pencil stands in a glass of water. Light from it travels to your eye, going from {a} into {b}. It hits the surface {th}° away from straight-on.","sw.ex_pool":"You look down into a swimming pool. Light from the floor travels to your eye, going from {a} into {b}. It hits the surface {th}° away from straight-on.","sw.ex_fibre":"An optical fibre is a thin glass thread that carries internet signals. Light travels along it, going from {a} into {b}. It hits the surface {th}° away from straight-on.","sw.ex_diamond":"Light bounces around inside a cut diamond, going from {a} into {b}. It hits the surface {th}° away from straight-on.","sw.speed":"Light <b>bends</b> when it changes speed. The <b>refractive index</b> says how much a material slows light: light goes 300,000 km/s ÷ index. Here: about {sa} km/s in {a} (index {n1}), about {sb} km/s in {b} (index {n2}).","sw.same":"Both sides have the same index, so the speed does not change and the light goes <b>straight on</b>.","sw.zero":"It hits the surface straight-on (0°), so it does not bend at all, it only changes speed.","sw.tir":"Going into {b}, where light is faster, it bends away from the straight-on line. Beyond {c}° (the <b>critical angle</b>) it cannot get out at all: {th}° is more, so <b>all</b> the light reflects back inside. This is <b>total internal reflection</b>.","sw.bendT":"Going into {b}, where light is slower, it bends <b>towards</b> the straight-on line: from {th}° to <b>{t2}°</b> (the board works this out with Snell's law).","sw.bendA":"Going into {b}, where light is faster, it bends <b>away from</b> the straight-on line: from {th}° to <b>{t2}°</b> (the board works this out with Snell's law).","sw.past":"Past {c}° (the critical angle) no light would get out.","sw.x_pencil":"Your eye thinks light travels in straight lines, so the part under water looks shifted: the pencil looks <b>broken</b>.","sw.poolLess":"Looking straight down, the pool looks only {r} of its real depth ({n2} ÷ {n1}): a 2 m pool looks about {d} m deep. Check the depth before jumping in!","sw.poolMore":"With these numbers the bottom would look deeper than it is: {r} times ({n2} ÷ {n1}).","sw.poolEq":"With equal indexes the pool looks exactly as deep as it is.","sw.fibreIn":"Bouncing like this again and again, the light stays inside the fibre for kilometres.","sw.fibreLeak":"Some light leaks out here, so the signal gets weaker. Fibres are made so the light always hits at a big angle.","sw.x_diamond":"Diamond's critical angle is tiny, so light bounces around inside many times before it escapes: that is the <b>sparkle</b>.","sw.tryCrit":"Try it: raise the angle slider past the critical angle and watch the ray stop leaving and reflect back.","sw.tryBend":"Try it: raise the angle slider and watch the bent ray change.",
  "name":"Refraction & Snell's Law",
  "fsub":"n = refractive index, θ = angle from the normal; light comes from medium 1",
  "idea":"Light bends when it passes from one material into another because its speed changes. Into a denser medium it bends towards the normal.",
  "p.n1":"refractive index n₁ (light comes from)","p.n2":"refractive index n₂ (light goes into)","p.th":"angle of incidence θ₁",
  "ex.pencil":"✏️ Pencil in a glass of water","ex.pool":"🏊 Pool looks shallow","ex.fibre":"💡 Optical fibre","ex.diamond":"💎 Diamond sparkle",
  "mat.air":"air","mat.water":"water","mat.glass":"glass","mat.diamond":"diamond",
  "v.th1":"angle of incidence θ₁","v.th2":"angle of refraction θ₂","v.tir":"none: total internal reflection","v.crit":"critical angle c","v.nocrit":"none (n₁ ≤ n₂)",
  "t1":"n₁ sin θ₁ = {n1} × sin {th}° = {s}. So sin θ₂ = {s} ÷ {n2} = {s2} and θ₂ = {th2}°.",
  "t1b":"n₁ sin θ₁ = {n1} × sin {th}° = {s}, and {s} ÷ {n2} = {s2} is more than 1: there is no refracted ray. All the light reflects back (total internal reflection).",
  "t2a":"From n = {n1} into n = {n2}: the light slows down and bends towards the normal.",
  "t2b":"From n = {n1} into n = {n2}: the light speeds up and bends away from the normal. Above the critical angle {c}° it cannot get out.",
  "t2c":"The same refractive index on both sides: the ray goes straight on.",
  "t3":"Ask: what happens when θ₁ = 0°? (Nothing bends: the ray goes straight through along the normal.)",
  "t4.pencil":"The pencil looks broken: light from the part under water bends as it leaves, so our eyes see that part in a different place.",
  "t4.pool":"Looking straight down, water looks only {r} of its real depth (n₂ ÷ n₁): a 2 m deep pool looks about {a} m deep. Be careful when jumping in!",
  "t4.fibre":"In an optical fibre light hits the wall above the critical angle and reflects again and again, carrying phone and internet signals for kilometres.",
  "t4.diamond":"Diamond has a tiny critical angle (about 24°), so light bounces around inside many times before it escapes: that is the sparkle.",
  "q1":"On the board: light goes from n₁ = {n1} into n₂ = {n2} with θ₁ = {th}°. Find the angle of refraction.",
  "a1.tir":"sin θ₂ > 1: total internal reflection, no refracted ray",
  "q2":"Light in air (n = 1) enters {mat} (n = {n}) at {th}° to the normal. Find the angle of refraction.",
  "q3":"Find the critical angle for light going from {mat} (n = {n}) into air.",
  "q4":"A pool is {d} m deep. Looking straight down, how deep does it seem? (n of water = 1.33)",
  "s4a":"Apparent depth = real depth ÷ n",
  "a4":"It looks about {a} m deep",
  "und.mat":"{m} (n = {n})",
  "c.tir":"total internal reflection","c.real":"real floor","c.looks":"looks here"
 },
 es:{
   "sw.nmCoat":"recubrimiento","sw.nmCore":"núcleo","sw.nmMat":"material {k}","sw.ex_pencil":"Un lápiz está dentro de un vaso de agua. La luz que sale de él viaja hasta tu ojo, pasando de {a} a {b}. Llega a la superficie a {th}° de la dirección perpendicular.","sw.ex_pool":"Miras hacia abajo en una piscina. La luz del fondo viaja hasta tu ojo, pasando de {a} a {b}. Llega a la superficie a {th}° de la dirección perpendicular.","sw.ex_fibre":"Una fibra óptica es un hilo fino de vidrio que lleva señales de internet. La luz viaja a lo largo de ella, pasando de {a} a {b}. Llega a la superficie a {th}° de la dirección perpendicular.","sw.ex_diamond":"La luz rebota dentro de un diamante tallado, pasando de {a} a {b}. Llega a la superficie a {th}° de la dirección perpendicular.","sw.speed":"La luz se <b>desvía</b> cuando cambia de velocidad. El <b>índice de refracción</b> dice cuánto frena un material a la luz: la luz va a 300,000 km/s ÷ índice. Aquí: unos {sa} km/s en {a} (índice {n1}), unos {sb} km/s en {b} (índice {n2}).","sw.same":"Los dos lados tienen el mismo índice, así que la velocidad no cambia y la luz sigue <b>recta</b>.","sw.zero":"Llega a la superficie de frente (0°), así que no se desvía nada, solo cambia de velocidad.","sw.tir":"Al entrar en {b}, donde la luz va más rápido, se aleja de la perpendicular. Más allá de {c}° (el <b>ángulo crítico</b>) no puede salir: {th}° es más, así que <b>toda</b> la luz se refleja hacia dentro. Es la <b>reflexión total interna</b>.","sw.bendT":"Al entrar en {b}, donde la luz va más despacio, se desvía <b>hacia</b> la perpendicular: de {th}° a <b>{t2}°</b> (la pizarra lo calcula con la ley de Snell).","sw.bendA":"Al entrar en {b}, donde la luz va más rápido, se <b>aleja de</b> la perpendicular: de {th}° a <b>{t2}°</b> (la pizarra lo calcula con la ley de Snell).","sw.past":"Más allá de {c}° (el ángulo crítico) no saldría nada de luz.","sw.x_pencil":"Tu ojo cree que la luz viaja en línea recta, así que la parte bajo el agua parece desplazada: el lápiz parece <b>roto</b>.","sw.poolLess":"Mirando justo hacia abajo, la piscina parece tener solo {r} de su profundidad real ({n2} ÷ {n1}): una piscina de 2 m parece de unos {d} m. ¡Comprueba la profundidad antes de tirarte!","sw.poolMore":"Con estos números el fondo parecería más hondo de lo que es: {r} veces ({n2} ÷ {n1}).","sw.poolEq":"Con índices iguales la piscina parece exactamente tan honda como es.","sw.fibreIn":"Rebotando así una y otra vez, la luz se queda dentro de la fibra durante kilómetros.","sw.fibreLeak":"Aquí se escapa algo de luz, así que la señal se debilita. Las fibras se fabrican para que la luz llegue siempre con un ángulo grande.","sw.x_diamond":"El ángulo crítico del diamante es muy pequeño, así que la luz rebota dentro muchas veces antes de salir: ese es el <b>destello</b>.","sw.tryCrit":"Pruébalo: sube el control del ángulo más allá del ángulo crítico y mira cómo el rayo deja de salir y se refleja.","sw.tryBend":"Pruébalo: sube el control del ángulo y mira cómo cambia el rayo desviado.",
  "name":"Refracción y ley de Snell",
  "fsub":"n = índice de refracción, θ = ángulo con la normal; la luz viene del medio 1",
  "idea":"La luz se desvía al pasar de un material a otro porque cambia su rapidez. Al entrar en un medio más denso se acerca a la normal.",
  "p.n1":"índice de refracción n₁ (de donde viene la luz)","p.n2":"índice de refracción n₂ (a donde entra)","p.th":"ángulo de incidencia θ₁",
  "ex.pencil":"✏️ Lápiz en un vaso de agua","ex.pool":"🏊 La piscina parece menos honda","ex.fibre":"💡 Fibra óptica","ex.diamond":"💎 Brillo del diamante",
  "mat.air":"aire","mat.water":"agua","mat.glass":"vidrio","mat.diamond":"diamante",
  "v.th1":"ángulo de incidencia θ₁","v.th2":"ángulo de refracción θ₂","v.tir":"ninguno: reflexión total interna","v.crit":"ángulo crítico c","v.nocrit":"no hay (n₁ ≤ n₂)",
  "t1":"n₁ sen θ₁ = {n1} × sen {th}° = {s}. Entonces sen θ₂ = {s} ÷ {n2} = {s2} y θ₂ = {th2}°.",
  "t1b":"n₁ sen θ₁ = {n1} × sen {th}° = {s}, y {s} ÷ {n2} = {s2} es mayor que 1: no hay rayo refractado. Toda la luz se refleja (reflexión total interna).",
  "t2a":"De n = {n1} a n = {n2}: la luz se frena y se acerca a la normal.",
  "t2b":"De n = {n1} a n = {n2}: la luz se acelera y se aleja de la normal. Por encima del ángulo crítico {c}° no puede salir.",
  "t2c":"El mismo índice a ambos lados: el rayo sigue recto.",
  "t3":"Pregunta: ¿qué pasa cuando θ₁ = 0°? (No se desvía: el rayo sigue recto por la normal.)",
  "t4.pencil":"El lápiz parece roto: la luz de la parte sumergida se desvía al salir del agua, y vemos esa parte en otro sitio.",
  "t4.pool":"Mirando desde arriba, el agua parece tener solo {r} de su profundidad real (n₂ ÷ n₁): una piscina de 2 m parece de unos {a} m. ¡Cuidado al saltar!",
  "t4.fibre":"En una fibra óptica la luz choca con la pared por encima del ángulo crítico y se refleja una y otra vez: así viajan las señales de teléfono e internet durante kilómetros.",
  "t4.diamond":"El diamante tiene un ángulo crítico muy pequeño (unos 24°): la luz rebota muchas veces dentro antes de salir, y eso es el brillo.",
  "q1":"En la pizarra: la luz pasa de n₁ = {n1} a n₂ = {n2} con θ₁ = {th}°. Halla el ángulo de refracción.",
  "a1.tir":"sen θ₂ > 1: reflexión total interna, no hay rayo refractado",
  "q2":"La luz en el aire (n = 1) entra en {mat} (n = {n}) a {th}° de la normal. Halla el ángulo de refracción.",
  "q3":"Halla el ángulo crítico para la luz que pasa de {mat} (n = {n}) al aire.",
  "q4":"Una piscina tiene {d} m de profundidad. Mirando desde arriba, ¿qué profundidad parece tener? (n del agua = 1.33)",
  "s4a":"Profundidad aparente = profundidad real ÷ n",
  "a4":"Parece tener unos {a} m",
  "und.mat":"{m} (n = {n})",
  "c.tir":"reflexión total interna","c.real":"fondo real","c.looks":"parece aquí"
 },
 hi:{
   "sw.nmCoat":"परत","sw.nmCore":"कोर","sw.nmMat":"पदार्थ {k}","sw.ex_pencil":"पानी के गिलास में एक पेंसिल खड़ी है। उससे प्रकाश तुम्हारी आँख तक जाता है; यह {a} से {b} में जाता है। यह सतह से सीधी (लंब) दिशा से {th}° हटकर टकराता है।","sw.ex_pool":"तुम तरणताल में नीचे देखते हो। तल से प्रकाश तुम्हारी आँख तक जाता है; यह {a} से {b} में जाता है। यह सतह से सीधी (लंब) दिशा से {th}° हटकर टकराता है।","sw.ex_fibre":"प्रकाशीय तंतु काँच का पतला धागा है जो इंटरनेट संकेत ले जाता है। प्रकाश उसके साथ-साथ चलता है; यह {a} से {b} में जाता है। यह सतह से सीधी (लंब) दिशा से {th}° हटकर टकराता है।","sw.ex_diamond":"तराशे हुए हीरे के अंदर प्रकाश इधर-उधर टकराता है; यह {a} से {b} में जाता है। यह सतह से सीधी (लंब) दिशा से {th}° हटकर टकराता है।","sw.speed":"चाल बदलने पर प्रकाश <b>मुड़ता</b> है। <b>अपवर्तनांक</b> बताता है कि कोई पदार्थ प्रकाश को कितना धीमा करता है: प्रकाश की चाल = 300,000 km/s ÷ अपवर्तनांक। यहाँ: {a} में लगभग {sa} km/s (अपवर्तनांक {n1}), {b} में लगभग {sb} km/s (अपवर्तनांक {n2})।","sw.same":"दोनों ओर अपवर्तनांक एक-सा है, इसलिए चाल नहीं बदलती और प्रकाश <b>सीधा</b> चला जाता है।","sw.zero":"यह सतह से सीधी टकराता है (0°), इसलिए बिल्कुल नहीं मुड़ता, केवल चाल बदलता है।","sw.tir":"{b} में जाते हुए, जहाँ प्रकाश तेज़ है, यह लंब से दूर मुड़ता है। {c}° (<b>क्रांतिक कोण</b>) से आगे यह बाहर निकल ही नहीं सकता: {th}° उससे ज़्यादा है, इसलिए <b>सारा</b> प्रकाश अंदर लौट आता है। यह <b>पूर्ण आंतरिक परावर्तन</b> है।","sw.bendT":"{b} में जाते हुए, जहाँ प्रकाश धीमा है, यह लंब की <b>ओर</b> मुड़ता है: {th}° से <b>{t2}°</b> (बोर्ड इसे स्नेल के नियम से निकालता है)।","sw.bendA":"{b} में जाते हुए, जहाँ प्रकाश तेज़ है, यह लंब से <b>दूर</b> मुड़ता है: {th}° से <b>{t2}°</b> (बोर्ड इसे स्नेल के नियम से निकालता है)।","sw.past":"{c}° (क्रांतिक कोण) से आगे कोई प्रकाश बाहर नहीं निकलेगा।","sw.x_pencil":"तुम्हारी आँख मानती है कि प्रकाश सीधी रेखा में चलता है, इसलिए पानी के नीचे का भाग खिसका दिखता है: पेंसिल <b>टूटी</b> दिखती है।","sw.poolLess":"सीधे नीचे देखने पर तरणताल अपनी असली गहराई का केवल {r} दिखता है ({n2} ÷ {n1}): 2 m गहरा ताल लगभग {d} m गहरा दिखता है। कूदने से पहले गहराई जाँच लो!","sw.poolMore":"इन संख्याओं से तल असल से गहरा दिखेगा: {r} गुना ({n2} ÷ {n1})।","sw.poolEq":"बराबर अपवर्तनांकों पर ताल ठीक उतना ही गहरा दिखता है जितना है।","sw.fibreIn":"इसी तरह बार-बार टकराते हुए प्रकाश किलोमीटरों तक तंतु के अंदर रहता है।","sw.fibreLeak":"यहाँ कुछ प्रकाश बाहर रिस जाता है, इसलिए संकेत कमज़ोर होता है। तंतु ऐसे बनाए जाते हैं कि प्रकाश हमेशा बड़े कोण पर टकराए।","sw.x_diamond":"हीरे का क्रांतिक कोण बहुत छोटा है, इसलिए प्रकाश बाहर निकलने से पहले अंदर कई बार टकराता है: यही उसकी <b>चमक</b> है।","sw.tryCrit":"करके देखो: कोण का स्लाइडर क्रांतिक कोण से आगे बढ़ाओ और देखो कि किरण बाहर जाना बंद करके वापस परावर्तित होती है।","sw.tryBend":"करके देखो: कोण का स्लाइडर बढ़ाओ और मुड़ी किरण को बदलते देखो।",
  "name":"अपवर्तन और स्नेल का नियम",
  "fsub":"n = अपवर्तनांक, θ = अभिलंब से कोण; प्रकाश माध्यम 1 से आता है",
  "idea":"एक पदार्थ से दूसरे में जाते समय प्रकाश की चाल बदलती है, इसलिए वह मुड़ता है। सघन माध्यम में जाने पर वह अभिलंब की ओर मुड़ता है।",
  "p.n1":"अपवर्तनांक n₁ (जहाँ से प्रकाश आता है)","p.n2":"अपवर्तनांक n₂ (जहाँ प्रकाश जाता है)","p.th":"आपतन कोण θ₁",
  "ex.pencil":"✏️ पानी के गिलास में पेंसिल","ex.pool":"🏊 तरण-ताल उथला दिखता है","ex.fibre":"💡 प्रकाशिक तंतु","ex.diamond":"💎 हीरे की चमक",
  "mat.air":"हवा","mat.water":"पानी","mat.glass":"काँच","mat.diamond":"हीरा",
  "v.th1":"आपतन कोण θ₁","v.th2":"अपवर्तन कोण θ₂","v.tir":"नहीं: पूर्ण आंतरिक परावर्तन","v.crit":"क्रांतिक कोण c","v.nocrit":"नहीं (n₁ ≤ n₂)",
  "t1":"n₁ sin θ₁ = {n1} × sin {th}° = {s}। इसलिए sin θ₂ = {s} ÷ {n2} = {s2} और θ₂ = {th2}°।",
  "t1b":"n₁ sin θ₁ = {n1} × sin {th}° = {s}, और {s} ÷ {n2} = {s2} एक से अधिक है: कोई अपवर्तित किरण नहीं। पूरा प्रकाश वापस परावर्तित होता है (पूर्ण आंतरिक परावर्तन)।",
  "t2a":"n = {n1} से n = {n2} में: प्रकाश धीमा होता है और अभिलंब की ओर मुड़ता है।",
  "t2b":"n = {n1} से n = {n2} में: प्रकाश तेज़ होता है और अभिलंब से दूर मुड़ता है। क्रांतिक कोण {c}° से अधिक पर वह बाहर नहीं निकल पाता।",
  "t2c":"दोनों ओर अपवर्तनांक बराबर: किरण सीधी चली जाती है।",
  "t3":"पूछिए: θ₁ = 0° होने पर क्या होता है? (कोई मोड़ नहीं: किरण अभिलंब के साथ सीधी निकल जाती है।)",
  "t4.pencil":"पेंसिल टूटी हुई दिखती है: पानी के अंदर वाले भाग से आने वाला प्रकाश बाहर निकलते समय मुड़ता है, इसलिए वह भाग हमें दूसरी जगह दिखता है।",
  "t4.pool":"ऊपर से सीधे देखने पर पानी अपनी वास्तविक गहराई का केवल {r} गुना दिखता है (n₂ ÷ n₁): 2 m गहरा तरण-ताल लगभग {a} m गहरा दिखता है। कूदते समय सावधान!",
  "t4.fibre":"प्रकाशिक तंतु में प्रकाश क्रांतिक कोण से अधिक कोण पर दीवार से टकराकर बार-बार परावर्तित होता है और फ़ोन व इंटरनेट के संकेत किलोमीटरों तक ले जाता है।",
  "t4.diamond":"हीरे का क्रांतिक कोण बहुत छोटा (लगभग 24°) है, इसलिए प्रकाश बाहर निकलने से पहले अंदर कई बार परावर्तित होता है: यही उसकी चमक है।",
  "q1":"बोर्ड पर: प्रकाश n₁ = {n1} से n₂ = {n2} में θ₁ = {th}° पर जाता है। अपवर्तन कोण ज्ञात कीजिए।",
  "a1.tir":"sin θ₂ > 1: पूर्ण आंतरिक परावर्तन, कोई अपवर्तित किरण नहीं",
  "q2":"हवा (n = 1) से प्रकाश {mat} (n = {n}) में अभिलंब से {th}° पर प्रवेश करता है। अपवर्तन कोण ज्ञात कीजिए।",
  "q3":"{mat} (n = {n}) से हवा में जाने वाले प्रकाश का क्रांतिक कोण ज्ञात कीजिए।",
  "q4":"एक तरण-ताल {d} m गहरा है। ऊपर से सीधे देखने पर वह कितना गहरा दिखेगा? (पानी का n = 1.33)",
  "s4a":"आभासी गहराई = वास्तविक गहराई ÷ n",
  "a4":"लगभग {a} m गहरा दिखता है",
  "und.mat":"{m} (n = {n})",
  "c.tir":"पूर्ण आंतरिक परावर्तन","c.real":"वास्तविक तल","c.looks":"यहाँ दिखता है"
 },
 te:{
   "sw.nmCoat":"పూత","sw.nmCore":"కోర్","sw.nmMat":"పదార్థం {k}","sw.ex_pencil":"నీటి గ్లాసులో ఒక పెన్సిల్ నిలబడి ఉంది. దాని నుంచి కాంతి నీ కంటికి ప్రయాణిస్తుంది, {a} యానకం నుంచి {b} యానకంలోకి వెళ్తూ. ఇది తలాన్ని లంబ దిశ నుంచి {th}° దూరంగా తాకుతుంది.","sw.ex_pool":"నువ్వు ఈత కొలనులోకి కిందికి చూస్తావు. అడుగు నుంచి కాంతి నీ కంటికి ప్రయాణిస్తుంది, {a} యానకం నుంచి {b} యానకంలోకి వెళ్తూ. ఇది తలాన్ని లంబ దిశ నుంచి {th}° దూరంగా తాకుతుంది.","sw.ex_fibre":"దృశా తంతువు ఇంటర్నెట్ సంకేతాలను మోసే సన్నని గాజు దారం. కాంతి దాని వెంట ప్రయాణిస్తుంది, {a} యానకం నుంచి {b} యానకంలోకి వెళ్తూ. ఇది తలాన్ని లంబ దిశ నుంచి {th}° దూరంగా తాకుతుంది.","sw.ex_diamond":"సానబెట్టిన వజ్రం లోపల కాంతి అటూ ఇటూ పరావర్తనం చెందుతుంది, {a} యానకం నుంచి {b} యానకంలోకి వెళ్తూ. ఇది తలాన్ని లంబ దిశ నుంచి {th}° దూరంగా తాకుతుంది.","sw.speed":"వేగం మారినప్పుడు కాంతి <b>వంగుతుంది</b>. ఒక పదార్థం కాంతిని ఎంత నెమ్మదిస్తుందో <b>వక్రీభవన గుణకం</b> చెబుతుంది: కాంతి వేగం = 300,000 km/s ÷ గుణకం. ఇక్కడ: {a} యానకంలో సుమారు {sa} km/s (గుణకం {n1}), {b} యానకంలో సుమారు {sb} km/s (గుణకం {n2}).","sw.same":"రెండు వైపులా గుణకం ఒకటే, కాబట్టి వేగం మారదు, కాంతి <b>నేరుగా</b> వెళ్తుంది.","sw.zero":"ఇది తలాన్ని నేరుగా తాకుతుంది (0°), కాబట్టి అసలు వంగదు, వేగం మాత్రమే మారుతుంది.","sw.tir":"కాంతి వేగంగా ఉండే {b} యానకంలోకి వెళ్తూ ఇది లంబం నుంచి దూరంగా వంగుతుంది. {c}° (<b>సందిగ్ధ కోణం</b>) దాటితే అది అసలు బయటకు రాలేదు: {th}° దాని కంటే ఎక్కువ, కాబట్టి <b>మొత్తం</b> కాంతి లోపలికే పరావర్తనం చెందుతుంది. ఇదే <b>సంపూర్ణాంతర పరావర్తనం</b>.","sw.bendT":"కాంతి నెమ్మదిగా ఉండే {b} యానకంలోకి వెళ్తూ ఇది లంబం <b>వైపు</b> వంగుతుంది: {th}° నుంచి <b>{t2}°</b> కి (బోర్డు దీన్ని స్నెల్ నియమంతో లెక్కిస్తుంది).","sw.bendA":"కాంతి వేగంగా ఉండే {b} యానకంలోకి వెళ్తూ ఇది లంబం నుంచి <b>దూరంగా</b> వంగుతుంది: {th}° నుంచి <b>{t2}°</b> కి (బోర్డు దీన్ని స్నెల్ నియమంతో లెక్కిస్తుంది).","sw.past":"{c}° (సందిగ్ధ కోణం) దాటితే కాంతి ఏదీ బయటకు రాదు.","sw.x_pencil":"కాంతి సరళ రేఖల్లో ప్రయాణిస్తుందని నీ కన్ను అనుకుంటుంది, కాబట్టి నీటి కింది భాగం జరిగినట్టు కనిపిస్తుంది: పెన్సిల్ <b>విరిగినట్టు</b> కనిపిస్తుంది.","sw.poolLess":"నేరుగా కిందికి చూస్తే కొలను తన అసలు లోతులో {r} మాత్రమే కనిపిస్తుంది ({n2} ÷ {n1}): 2 m లోతైన కొలను సుమారు {d} m లోతుగా కనిపిస్తుంది. దూకే ముందు లోతు సరిచూసుకో!","sw.poolMore":"ఈ సంఖ్యలతో అడుగు అసలు కంటే లోతుగా కనిపిస్తుంది: {r} రెట్లు ({n2} ÷ {n1}).","sw.poolEq":"గుణకాలు సమానమైతే కొలను సరిగ్గా ఎంత లోతో అంతే లోతుగా కనిపిస్తుంది.","sw.fibreIn":"ఇలా మళ్లీ మళ్లీ పరావర్తనం చెందుతూ కాంతి కిలోమీటర్ల పొడవునా తంతువు లోపలే ఉంటుంది.","sw.fibreLeak":"ఇక్కడ కొంత కాంతి బయటకు కారుతుంది, కాబట్టి సంకేతం బలహీనమవుతుంది. కాంతి ఎప్పుడూ పెద్ద కోణంలో తాకేలా తంతువులను తయారుచేస్తారు.","sw.x_diamond":"వజ్రం సందిగ్ధ కోణం చాలా చిన్నది, కాబట్టి కాంతి బయటపడే ముందు లోపల చాలాసార్లు పరావర్తనం చెందుతుంది: అదే దాని <b>మెరుపు</b>.","sw.tryCrit":"ప్రయత్నించు: కోణం స్లైడర్‌ను సందిగ్ధ కోణం దాటి పెంచి, కిరణం బయటకు వెళ్లడం ఆపి వెనక్కి పరావర్తనం చెందడం చూడు.","sw.tryBend":"ప్రయత్నించు: కోణం స్లైడర్‌ను పెంచి, వంగిన కిరణం మారడం చూడు.",
  "name":"కాంతి వక్రీభవనం, స్నెల్ నియమం",
  "fsub":"n = వక్రీభవన గుణకం, θ = లంబంతో కోణం; కాంతి యానకం 1 నుండి వస్తుంది",
  "idea":"కాంతి ఒక పదార్థం నుండి మరొకదానిలోకి వెళ్ళేటప్పుడు దాని వేగం మారుతుంది, కాబట్టి వంగుతుంది. సాంద్రతర యానకంలోకి వెళ్తే లంబం వైపు వంగుతుంది.",
  "p.n1":"వక్రీభవన గుణకం n₁ (కాంతి వచ్చే యానకం)","p.n2":"వక్రీభవన గుణకం n₂ (కాంతి వెళ్ళే యానకం)","p.th":"పతన కోణం θ₁",
  "ex.pencil":"✏️ నీటి గ్లాసులో పెన్సిల్","ex.pool":"🏊 ఈత కొలను లోతు తక్కువగా కనిపించడం","ex.fibre":"💡 దృశా తంతువు","ex.diamond":"💎 వజ్రం మెరుపు",
  "mat.air":"గాలి","mat.water":"నీరు","mat.glass":"గాజు","mat.diamond":"వజ్రం",
  "v.th1":"పతన కోణం θ₁","v.th2":"వక్రీభవన కోణం θ₂","v.tir":"లేదు: సంపూర్ణాంతర పరావర్తనం","v.crit":"సందిగ్ధ కోణం c","v.nocrit":"లేదు (n₁ ≤ n₂)",
  "t1":"n₁ sin θ₁ = {n1} × sin {th}° = {s}. కాబట్టి sin θ₂ = {s} ÷ {n2} = {s2}, θ₂ = {th2}°.",
  "t1b":"n₁ sin θ₁ = {n1} × sin {th}° = {s}, {s} ÷ {n2} = {s2} ఒకటి కంటే ఎక్కువ: వక్రీభవన కిరణం లేదు. కాంతి మొత్తం వెనక్కి పరావర్తనం చెందుతుంది (సంపూర్ణాంతర పరావర్తనం).",
  "t2a":"n = {n1} నుండి n = {n2} లోకి: కాంతి వేగం తగ్గి లంబం వైపు వంగుతుంది.",
  "t2b":"n = {n1} నుండి n = {n2} లోకి: కాంతి వేగం పెరిగి లంబం నుండి దూరంగా వంగుతుంది. సందిగ్ధ కోణం {c}° దాటితే బయటకు రాలేదు.",
  "t2c":"రెండు వైపులా ఒకే వక్రీభవన గుణకం: కిరణం నేరుగా వెళ్తుంది.",
  "t3":"అడగండి: θ₁ = 0° అయితే ఏమవుతుంది? (వంగదు: కిరణం లంబం వెంట నేరుగా వెళ్తుంది.)",
  "t4.pencil":"పెన్సిల్ విరిగినట్లు కనిపిస్తుంది: నీటిలో ఉన్న భాగం నుండి వచ్చే కాంతి బయటకు వచ్చేటప్పుడు వంగుతుంది, కాబట్టి ఆ భాగం వేరే చోట కనిపిస్తుంది.",
  "t4.pool":"పై నుండి నేరుగా చూస్తే నీరు అసలు లోతులో {r} వంతు మాత్రమే కనిపిస్తుంది (n₂ ÷ n₁): 2 m లోతు కొలను దాదాపు {a} m లోతుగా కనిపిస్తుంది. దూకేటప్పుడు జాగ్రత్త!",
  "t4.fibre":"దృశా తంతువులో కాంతి సందిగ్ధ కోణం కంటే ఎక్కువ కోణంలో గోడను తాకి మళ్ళీ మళ్ళీ పరావర్తనం చెందుతుంది; ఫోన్, ఇంటర్నెట్ సంకేతాలను కిలోమీటర్ల దూరం తీసుకెళ్తుంది.",
  "t4.diamond":"వజ్రం సందిగ్ధ కోణం చాలా చిన్నది (దాదాపు 24°), కాబట్టి కాంతి బయటకు రాకముందు లోపల చాలాసార్లు పరావర్తనం చెందుతుంది: అదే మెరుపు.",
  "q1":"బోర్డుపై: కాంతి n₁ = {n1} నుండి n₂ = {n2} లోకి θ₁ = {th}° వద్ద వెళ్తుంది. వక్రీభవన కోణం కనుక్కోండి.",
  "a1.tir":"sin θ₂ > 1: సంపూర్ణాంతర పరావర్తనం, వక్రీభవన కిరణం లేదు",
  "q2":"గాలి (n = 1) నుండి కాంతి {mat} (n = {n}) లోకి లంబంతో {th}° కోణంలో ప్రవేశిస్తుంది. వక్రీభవన కోణం కనుక్కోండి.",
  "q3":"{mat} (n = {n}) నుండి గాలిలోకి వెళ్ళే కాంతికి సందిగ్ధ కోణం కనుక్కోండి.",
  "q4":"ఒక ఈత కొలను లోతు {d} m. పై నుండి నేరుగా చూస్తే ఎంత లోతుగా కనిపిస్తుంది? (నీటి n = 1.33)",
  "s4a":"దృశ్య లోతు = అసలు లోతు ÷ n",
  "a4":"దాదాపు {a} m లోతుగా కనిపిస్తుంది",
  "und.mat":"{m} (n = {n})",
  "c.tir":"సంపూర్ణాంతర పరావర్తనం","c.real":"అసలు అడుగు","c.looks":"ఇక్కడ కనిపిస్తుంది"
 },
 ta:{
   "sw.nmCoat":"பூச்சு","sw.nmCore":"உள்ளகம்","sw.nmMat":"பொருள் {k}","sw.ex_pencil":"ஒரு கண்ணாடிக் குவளை நீரில் ஒரு பென்சில் நிற்கிறது. அதிலிருந்து ஒளி உன் கண்ணுக்குப் பயணிக்கிறது, {a} ஊடகத்திலிருந்து {b} ஊடகத்துக்குள் செல்கிறது. இது பரப்பைச் செங்குத்துத் திசையிலிருந்து {th}° விலகித் தாக்குகிறது.","sw.ex_pool":"நீ நீச்சல் குளத்தில் கீழே பார்க்கிறாய். தரையிலிருந்து ஒளி உன் கண்ணுக்குப் பயணிக்கிறது, {a} ஊடகத்திலிருந்து {b} ஊடகத்துக்குள் செல்கிறது. இது பரப்பைச் செங்குத்துத் திசையிலிருந்து {th}° விலகித் தாக்குகிறது.","sw.ex_fibre":"ஒளியிழை என்பது இணையச் சமிக்ஞைகளைக் கொண்டு செல்லும் மெல்லிய கண்ணாடி இழை. ஒளி அதன் வழியே பயணிக்கிறது, {a} ஊடகத்திலிருந்து {b} ஊடகத்துக்குள் செல்கிறது. இது பரப்பைச் செங்குத்துத் திசையிலிருந்து {th}° விலகித் தாக்குகிறது.","sw.ex_diamond":"பட்டை தீட்டிய வைரத்துக்குள் ஒளி அங்கும் இங்கும் தெறிக்கிறது, {a} ஊடகத்திலிருந்து {b} ஊடகத்துக்குள் செல்கிறது. இது பரப்பைச் செங்குத்துத் திசையிலிருந்து {th}° விலகித் தாக்குகிறது.","sw.speed":"வேகம் மாறும்போது ஒளி <b>வளைகிறது</b>. ஒரு பொருள் ஒளியை எவ்வளவு மெதுவாக்குகிறது என்பதை <b>ஒளிவிலகல் எண்</b> சொல்கிறது: ஒளியின் வேகம் = 300,000 km/s ÷ எண். இங்கே: {a} ஊடகத்தில் சுமார் {sa} km/s (எண் {n1}), {b} ஊடகத்தில் சுமார் {sb} km/s (எண் {n2}).","sw.same":"இரு பக்கமும் எண் ஒன்றே, எனவே வேகம் மாறாது, ஒளி <b>நேராகச்</b> செல்கிறது.","sw.zero":"இது பரப்பை நேராகத் தாக்குகிறது (0°), எனவே சற்றும் வளையாது, வேகம் மட்டுமே மாறுகிறது.","sw.tir":"ஒளி வேகமாகச் செல்லும் {b} ஊடகத்துக்குள் செல்லும்போது இது செங்குத்துக் கோட்டிலிருந்து விலகி வளைகிறது. {c}° (<b>மாறுநிலைக் கோணம்</b>) தாண்டினால் அது வெளியேறவே முடியாது: {th}° அதைவிட அதிகம், எனவே <b>முழு</b> ஒளியும் உள்ளே எதிரொளிக்கிறது. இதுவே <b>முழு அக எதிரொளிப்பு</b>.","sw.bendT":"ஒளி மெதுவாகச் செல்லும் {b} ஊடகத்துக்குள் செல்லும்போது இது செங்குத்துக் கோட்டை <b>நோக்கி</b> வளைகிறது: {th}° இலிருந்து <b>{t2}°</b> க்கு (பலகை இதை ஸ்நெல் விதியால் கணக்கிடுகிறது).","sw.bendA":"ஒளி வேகமாகச் செல்லும் {b} ஊடகத்துக்குள் செல்லும்போது இது செங்குத்துக் கோட்டிலிருந்து <b>விலகி</b> வளைகிறது: {th}° இலிருந்து <b>{t2}°</b> க்கு (பலகை இதை ஸ்நெல் விதியால் கணக்கிடுகிறது).","sw.past":"{c}° (மாறுநிலைக் கோணம்) தாண்டினால் எந்த ஒளியும் வெளியேறாது.","sw.x_pencil":"ஒளி நேர்கோட்டில் பயணிக்கிறது என்று உன் கண் நினைக்கிறது, எனவே நீருக்கடியில் உள்ள பகுதி நகர்ந்ததாகத் தெரிகிறது: பென்சில் <b>உடைந்ததாகத்</b> தெரிகிறது.","sw.poolLess":"நேராகக் கீழே பார்த்தால் குளம் தன் உண்மை ஆழத்தில் {r} மட்டுமே தெரிகிறது ({n2} ÷ {n1}): 2 m ஆழக் குளம் சுமார் {d} m ஆழமாகத் தெரிகிறது. குதிக்கும் முன் ஆழத்தைச் சரிபார்!","sw.poolMore":"இந்த எண்களால் தரை உண்மையை விட ஆழமாகத் தெரியும்: {r} மடங்கு ({n2} ÷ {n1}).","sw.poolEq":"எண்கள் சமமாக இருந்தால் குளம் உள்ள ஆழத்திலேயே சரியாகத் தெரிகிறது.","sw.fibreIn":"இப்படி மீண்டும் மீண்டும் தெறித்து, ஒளி கிலோமீட்டர் கணக்கில் இழைக்குள்ளேயே இருக்கிறது.","sw.fibreLeak":"இங்கே சிறிது ஒளி வெளியே கசிகிறது, எனவே சமிக்ஞை வலுவிழக்கிறது. ஒளி எப்போதும் பெரிய கோணத்தில் தாக்கும்படி இழைகள் செய்யப்படுகின்றன.","sw.x_diamond":"வைரத்தின் மாறுநிலைக் கோணம் மிகச் சிறியது, எனவே ஒளி வெளியேறும் முன் உள்ளே பலமுறை தெறிக்கிறது: அதுவே அதன் <b>மின்னல்</b>.","sw.tryCrit":"செய்து பார்: கோண நகர்த்தியை மாறுநிலைக் கோணத்துக்கு மேல் உயர்த்தி, கதிர் வெளியேறுவதை நிறுத்தித் திரும்ப எதிரொளிப்பதைப் பார்.","sw.tryBend":"செய்து பார்: கோண நகர்த்தியை உயர்த்தி, வளைந்த கதிர் மாறுவதைப் பார்.",
  "name":"ஒளி விலகல், ஸ்நெல் விதி",
  "fsub":"n = ஒளிவிலகல் எண், θ = குத்துக்கோட்டுடன் கோணம்; ஒளி ஊடகம் 1 இலிருந்து வருகிறது",
  "idea":"ஒரு பொருளிலிருந்து மற்றொன்றுக்குச் செல்லும்போது ஒளியின் வேகம் மாறுவதால் அது விலகுகிறது. அடர் ஊடகத்துக்குள் சென்றால் குத்துக்கோட்டை நோக்கி விலகும்.",
  "p.n1":"ஒளிவிலகல் எண் n₁ (ஒளி வரும் ஊடகம்)","p.n2":"ஒளிவிலகல் எண் n₂ (ஒளி செல்லும் ஊடகம்)","p.th":"படுகோணம் θ₁",
  "ex.pencil":"✏️ நீர்க் குவளையில் பென்சில்","ex.pool":"🏊 நீச்சல் குளம் ஆழம் குறைவாகத் தெரிவது","ex.fibre":"💡 ஒளி இழை","ex.diamond":"💎 வைரத்தின் மின்னல்",
  "mat.air":"காற்று","mat.water":"நீர்","mat.glass":"கண்ணாடி","mat.diamond":"வைரம்",
  "v.th1":"படுகோணம் θ₁","v.th2":"விலகு கோணம் θ₂","v.tir":"இல்லை: முழு அக எதிரொளிப்பு","v.crit":"மாறுநிலைக் கோணம் c","v.nocrit":"இல்லை (n₁ ≤ n₂)",
  "t1":"n₁ sin θ₁ = {n1} × sin {th}° = {s}. எனவே sin θ₂ = {s} ÷ {n2} = {s2}, θ₂ = {th2}°.",
  "t1b":"n₁ sin θ₁ = {n1} × sin {th}° = {s}, {s} ÷ {n2} = {s2} ஒன்றைவிட அதிகம்: விலகு கதிர் இல்லை. ஒளி முழுவதும் திரும்ப எதிரொளிக்கிறது (முழு அக எதிரொளிப்பு).",
  "t2a":"n = {n1} இலிருந்து n = {n2} க்கு: ஒளி வேகம் குறைந்து குத்துக்கோட்டை நோக்கி விலகும்.",
  "t2b":"n = {n1} இலிருந்து n = {n2} க்கு: ஒளி வேகம் கூடி குத்துக்கோட்டைவிட்டு விலகும். மாறுநிலைக் கோணம் {c}° ஐத் தாண்டினால் வெளியே வர முடியாது.",
  "t2c":"இரு பக்கமும் ஒரே ஒளிவிலகல் எண்: கதிர் நேராகச் செல்லும்.",
  "t3":"கேளுங்கள்: θ₁ = 0° ஆனால் என்ன நடக்கும்? (விலகல் இல்லை: கதிர் குத்துக்கோட்டின் வழியே நேராகச் செல்லும்.)",
  "t4.pencil":"பென்சில் உடைந்தது போலத் தெரிகிறது: நீருக்குள் உள்ள பகுதியிலிருந்து வரும் ஒளி வெளியே வரும்போது விலகுவதால் அந்தப் பகுதி வேறு இடத்தில் தெரிகிறது.",
  "t4.pool":"மேலிருந்து நேராகப் பார்த்தால் நீர் அதன் உண்மை ஆழத்தில் {r} பங்கு மட்டுமே தெரியும் (n₂ ÷ n₁): 2 m ஆழக் குளம் சுமார் {a} m ஆழமாகத் தெரியும். குதிக்கும்போது கவனம்!",
  "t4.fibre":"ஒளி இழையில் ஒளி மாறுநிலைக் கோணத்தைவிடப் பெரிய கோணத்தில் சுவரைத் தாக்கி மீண்டும் மீண்டும் எதிரொளிக்கிறது; தொலைபேசி, இணைய சமிக்ஞைகளைக் கிலோமீட்டர் தூரம் கொண்டு செல்கிறது.",
  "t4.diamond":"வைரத்தின் மாறுநிலைக் கோணம் மிகச் சிறியது (சுமார் 24°), எனவே ஒளி வெளியேறும் முன் உள்ளே பலமுறை எதிரொளிக்கிறது: அதுவே மின்னல்.",
  "q1":"பலகையில்: ஒளி n₁ = {n1} இலிருந்து n₂ = {n2} க்கு θ₁ = {th}° இல் செல்கிறது. விலகு கோணத்தைக் காண்க.",
  "a1.tir":"sin θ₂ > 1: முழு அக எதிரொளிப்பு, விலகு கதிர் இல்லை",
  "q2":"காற்றிலிருந்து (n = 1) ஒளி {mat} (n = {n}) க்குள் குத்துக்கோட்டுடன் {th}° கோணத்தில் நுழைகிறது. விலகு கோணத்தைக் காண்க.",
  "q3":"{mat} (n = {n}) இலிருந்து காற்றுக்குச் செல்லும் ஒளியின் மாறுநிலைக் கோணத்தைக் காண்க.",
  "q4":"ஒரு நீச்சல் குளம் {d} m ஆழம். மேலிருந்து நேராகப் பார்த்தால் எவ்வளவு ஆழமாகத் தெரியும்? (நீரின் n = 1.33)",
  "s4a":"தோற்ற ஆழம் = உண்மை ஆழம் ÷ n",
  "a4":"சுமார் {a} m ஆழமாகத் தெரியும்",
  "und.mat":"{m} (n = {n})",
  "c.tir":"முழு அக எதிரொளிப்பு","c.real":"உண்மைத் தரை","c.looks":"இங்கே தெரியும்"
 },
 kn:{
   "sw.nmCoat":"ಲೇಪನ","sw.nmCore":"ಒಳಭಾಗ","sw.nmMat":"ವಸ್ತು {k}","sw.ex_pencil":"ನೀರಿನ ಲೋಟದಲ್ಲಿ ಒಂದು ಪೆನ್ಸಿಲ್ ನಿಂತಿದೆ. ಅದರಿಂದ ಬೆಳಕು ನಿನ್ನ ಕಣ್ಣಿಗೆ ಸಾಗುತ್ತದೆ, {a} ಮಾಧ್ಯಮದಿಂದ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುತ್ತಾ. ಇದು ಮೇಲ್ಮೈಯನ್ನು ಲಂಬ ದಿಕ್ಕಿನಿಂದ {th}° ಓರೆಯಾಗಿ ತಾಕುತ್ತದೆ.","sw.ex_pool":"ನೀನು ಈಜುಕೊಳದೊಳಗೆ ಕೆಳಗೆ ನೋಡುತ್ತೀಯ. ತಳದಿಂದ ಬೆಳಕು ನಿನ್ನ ಕಣ್ಣಿಗೆ ಸಾಗುತ್ತದೆ, {a} ಮಾಧ್ಯಮದಿಂದ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುತ್ತಾ. ಇದು ಮೇಲ್ಮೈಯನ್ನು ಲಂಬ ದಿಕ್ಕಿನಿಂದ {th}° ಓರೆಯಾಗಿ ತಾಕುತ್ತದೆ.","sw.ex_fibre":"ಆಪ್ಟಿಕಲ್ ತಂತು ಇಂಟರ್ನೆಟ್ ಸಂಕೇತಗಳನ್ನು ಒಯ್ಯುವ ತೆಳು ಗಾಜಿನ ದಾರ. ಬೆಳಕು ಅದರ ಉದ್ದಕ್ಕೂ ಸಾಗುತ್ತದೆ, {a} ಮಾಧ್ಯಮದಿಂದ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುತ್ತಾ. ಇದು ಮೇಲ್ಮೈಯನ್ನು ಲಂಬ ದಿಕ್ಕಿನಿಂದ {th}° ಓರೆಯಾಗಿ ತಾಕುತ್ತದೆ.","sw.ex_diamond":"ಕತ್ತರಿಸಿದ ವಜ್ರದೊಳಗೆ ಬೆಳಕು ಅತ್ತಿತ್ತ ಪುಟಿಯುತ್ತದೆ, {a} ಮಾಧ್ಯಮದಿಂದ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುತ್ತಾ. ಇದು ಮೇಲ್ಮೈಯನ್ನು ಲಂಬ ದಿಕ್ಕಿನಿಂದ {th}° ಓರೆಯಾಗಿ ತಾಕುತ್ತದೆ.","sw.speed":"ವೇಗ ಬದಲಾದಾಗ ಬೆಳಕು <b>ಬಾಗುತ್ತದೆ</b>. ಒಂದು ವಸ್ತು ಬೆಳಕನ್ನು ಎಷ್ಟು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ ಎಂದು <b>ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ</b> ಹೇಳುತ್ತದೆ: ಬೆಳಕಿನ ವೇಗ = 300,000 km/s ÷ ಸೂಚ್ಯಂಕ. ಇಲ್ಲಿ: {a} ಮಾಧ್ಯಮದಲ್ಲಿ ಸುಮಾರು {sa} km/s (ಸೂಚ್ಯಂಕ {n1}), {b} ಮಾಧ್ಯಮದಲ್ಲಿ ಸುಮಾರು {sb} km/s (ಸೂಚ್ಯಂಕ {n2}).","sw.same":"ಎರಡೂ ಕಡೆ ಸೂಚ್ಯಂಕ ಒಂದೇ, ಆದ್ದರಿಂದ ವೇಗ ಬದಲಾಗುವುದಿಲ್ಲ, ಬೆಳಕು <b>ನೇರವಾಗಿ</b> ಹೋಗುತ್ತದೆ.","sw.zero":"ಇದು ಮೇಲ್ಮೈಯನ್ನು ನೇರವಾಗಿ ತಾಕುತ್ತದೆ (0°), ಆದ್ದರಿಂದ ಸ್ವಲ್ಪವೂ ಬಾಗುವುದಿಲ್ಲ, ವೇಗ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ.","sw.tir":"ಬೆಳಕು ವೇಗವಾಗಿ ಸಾಗುವ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುವಾಗ ಇದು ಲಂಬದಿಂದ ದೂರ ಬಾಗುತ್ತದೆ. {c}° (<b>ಕ್ರಾಂತಿ ಕೋನ</b>) ಮೀರಿದರೆ ಅದು ಹೊರಬರಲೇ ಆಗದು: {th}° ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ <b>ಎಲ್ಲ</b> ಬೆಳಕು ಒಳಗೇ ಪ್ರತಿಫಲಿಸುತ್ತದೆ. ಇದೇ <b>ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ</b>.","sw.bendT":"ಬೆಳಕು ನಿಧಾನವಾಗಿ ಸಾಗುವ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುವಾಗ ಇದು ಲಂಬದ <b>ಕಡೆಗೆ</b> ಬಾಗುತ್ತದೆ: {th}° ಯಿಂದ <b>{t2}°</b> ಗೆ (ಫಲಕ ಇದನ್ನು ಸ್ನೆಲ್‌ನ ನಿಯಮದಿಂದ ಲೆಕ್ಕಿಸುತ್ತದೆ).","sw.bendA":"ಬೆಳಕು ವೇಗವಾಗಿ ಸಾಗುವ {b} ಮಾಧ್ಯಮಕ್ಕೆ ಹೋಗುವಾಗ ಇದು ಲಂಬದಿಂದ <b>ದೂರ</b> ಬಾಗುತ್ತದೆ: {th}° ಯಿಂದ <b>{t2}°</b> ಗೆ (ಫಲಕ ಇದನ್ನು ಸ್ನೆಲ್‌ನ ನಿಯಮದಿಂದ ಲೆಕ್ಕಿಸುತ್ತದೆ).","sw.past":"{c}° (ಕ್ರಾಂತಿ ಕೋನ) ಮೀರಿದರೆ ಯಾವ ಬೆಳಕೂ ಹೊರಬರದು.","sw.x_pencil":"ಬೆಳಕು ನೇರ ರೇಖೆಯಲ್ಲಿ ಸಾಗುತ್ತದೆ ಎಂದು ನಿನ್ನ ಕಣ್ಣು ಭಾವಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀರಿನ ಕೆಳಗಿನ ಭಾಗ ಸರಿದಂತೆ ಕಾಣುತ್ತದೆ: ಪೆನ್ಸಿಲ್ <b>ಮುರಿದಂತೆ</b> ಕಾಣುತ್ತದೆ.","sw.poolLess":"ನೇರವಾಗಿ ಕೆಳಗೆ ನೋಡಿದರೆ ಕೊಳ ತನ್ನ ನಿಜವಾದ ಆಳದ {r} ಮಾತ್ರ ಕಾಣುತ್ತದೆ ({n2} ÷ {n1}): 2 m ಆಳದ ಕೊಳ ಸುಮಾರು {d} m ಆಳ ಕಾಣುತ್ತದೆ. ಹಾರುವ ಮೊದಲು ಆಳ ಪರಿಶೀಲಿಸು!","sw.poolMore":"ಈ ಸಂಖ್ಯೆಗಳಿಂದ ತಳ ನಿಜಕ್ಕಿಂತ ಆಳವಾಗಿ ಕಾಣುತ್ತದೆ: {r} ಪಟ್ಟು ({n2} ÷ {n1}).","sw.poolEq":"ಸೂಚ್ಯಂಕಗಳು ಸಮವಾಗಿದ್ದರೆ ಕೊಳ ಎಷ್ಟು ಆಳವೋ ಅಷ್ಟೇ ಆಳ ಕಾಣುತ್ತದೆ.","sw.fibreIn":"ಹೀಗೆ ಮತ್ತೆ ಮತ್ತೆ ಪುಟಿಯುತ್ತಾ ಬೆಳಕು ಕಿಲೋಮೀಟರ್‌ಗಟ್ಟಲೆ ತಂತುವಿನ ಒಳಗೇ ಉಳಿಯುತ್ತದೆ.","sw.fibreLeak":"ಇಲ್ಲಿ ಸ್ವಲ್ಪ ಬೆಳಕು ಹೊರಗೆ ಸೋರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಂಕೇತ ದುರ್ಬಲವಾಗುತ್ತದೆ. ಬೆಳಕು ಯಾವಾಗಲೂ ದೊಡ್ಡ ಕೋನದಲ್ಲಿ ತಾಕುವಂತೆ ತಂತುಗಳನ್ನು ಮಾಡಲಾಗುತ್ತದೆ.","sw.x_diamond":"ವಜ್ರದ ಕ್ರಾಂತಿ ಕೋನ ತುಂಬಾ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಬೆಳಕು ಹೊರಬರುವ ಮೊದಲು ಒಳಗೆ ಹಲವು ಬಾರಿ ಪುಟಿಯುತ್ತದೆ: ಅದೇ ಅದರ <b>ಹೊಳಪು</b>.","sw.tryCrit":"ಮಾಡಿ ನೋಡು: ಕೋನದ ಸ್ಲೈಡರ್ ಅನ್ನು ಕ್ರಾಂತಿ ಕೋನ ಮೀರಿ ಏರಿಸಿ, ಕಿರಣ ಹೊರಹೋಗುವುದನ್ನು ನಿಲ್ಲಿಸಿ ಹಿಂದಕ್ಕೆ ಪ್ರತಿಫಲಿಸುವುದನ್ನು ನೋಡು.","sw.tryBend":"ಮಾಡಿ ನೋಡು: ಕೋನದ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಬಾಗಿದ ಕಿರಣ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಬೆಳಕಿನ ವಕ್ರೀಭವನ, ಸ್ನೆಲ್‌ನ ನಿಯಮ",
  "fsub":"n = ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ, θ = ಲಂಬದೊಂದಿಗಿನ ಕೋನ; ಬೆಳಕು ಮಾಧ್ಯಮ 1 ರಿಂದ ಬರುತ್ತದೆ",
  "idea":"ಒಂದು ವಸ್ತುವಿನಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಹೋಗುವಾಗ ಬೆಳಕಿನ ವೇಗ ಬದಲಾಗುವುದರಿಂದ ಅದು ಬಾಗುತ್ತದೆ. ಸಾಂದ್ರ ಮಾಧ್ಯಮಕ್ಕೆ ಹೋದರೆ ಲಂಬದ ಕಡೆಗೆ ಬಾಗುತ್ತದೆ.",
  "p.n1":"ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n₁ (ಬೆಳಕು ಬರುವ ಮಾಧ್ಯಮ)","p.n2":"ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n₂ (ಬೆಳಕು ಹೋಗುವ ಮಾಧ್ಯಮ)","p.th":"ಪತನ ಕೋನ θ₁",
  "ex.pencil":"✏️ ನೀರಿನ ಲೋಟದಲ್ಲಿ ಪೆನ್ಸಿಲ್","ex.pool":"🏊 ಈಜುಕೊಳ ಆಳವಿಲ್ಲದಂತೆ ಕಾಣುವುದು","ex.fibre":"💡 ಆಪ್ಟಿಕಲ್ ಫೈಬರ್","ex.diamond":"💎 ವಜ್ರದ ಹೊಳಪು",
  "mat.air":"ಗಾಳಿ","mat.water":"ನೀರು","mat.glass":"ಗಾಜು","mat.diamond":"ವಜ್ರ",
  "v.th1":"ಪತನ ಕೋನ θ₁","v.th2":"ವಕ್ರೀಭವನ ಕೋನ θ₂","v.tir":"ಇಲ್ಲ: ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ","v.crit":"ಕ್ರಾಂತಿ ಕೋನ c","v.nocrit":"ಇಲ್ಲ (n₁ ≤ n₂)",
  "t1":"n₁ sin θ₁ = {n1} × sin {th}° = {s}. ಆದ್ದರಿಂದ sin θ₂ = {s} ÷ {n2} = {s2}, θ₂ = {th2}°.",
  "t1b":"n₁ sin θ₁ = {n1} × sin {th}° = {s}, {s} ÷ {n2} = {s2} ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು: ವಕ್ರೀಭವಿತ ಕಿರಣವಿಲ್ಲ. ಬೆಳಕು ಪೂರ್ತಿ ಹಿಂದಕ್ಕೆ ಪ್ರತಿಫಲಿಸುತ್ತದೆ (ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ).",
  "t2a":"n = {n1} ರಿಂದ n = {n2} ಗೆ: ಬೆಳಕು ನಿಧಾನವಾಗಿ ಲಂಬದ ಕಡೆಗೆ ಬಾಗುತ್ತದೆ.",
  "t2b":"n = {n1} ರಿಂದ n = {n2} ಗೆ: ಬೆಳಕು ವೇಗವಾಗಿ ಲಂಬದಿಂದ ದೂರ ಬಾಗುತ್ತದೆ. ಕ್ರಾಂತಿ ಕೋನ {c}° ದಾಟಿದರೆ ಹೊರಬರಲಾಗದು.",
  "t2c":"ಎರಡೂ ಕಡೆ ಒಂದೇ ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ: ಕಿರಣ ನೇರವಾಗಿ ಹೋಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: θ₁ = 0° ಆದರೆ ಏನಾಗುತ್ತದೆ? (ಬಾಗುವುದಿಲ್ಲ: ಕಿರಣ ಲಂಬದುದ್ದಕ್ಕೂ ನೇರವಾಗಿ ಹೋಗುತ್ತದೆ.)",
  "t4.pencil":"ಪೆನ್ಸಿಲ್ ಮುರಿದಂತೆ ಕಾಣುತ್ತದೆ: ನೀರಿನೊಳಗಿನ ಭಾಗದಿಂದ ಬರುವ ಬೆಳಕು ಹೊರಬರುವಾಗ ಬಾಗುವುದರಿಂದ ಆ ಭಾಗ ಬೇರೆ ಸ್ಥಳದಲ್ಲಿ ಕಾಣುತ್ತದೆ.",
  "t4.pool":"ಮೇಲಿನಿಂದ ನೇರವಾಗಿ ನೋಡಿದರೆ ನೀರು ತನ್ನ ನಿಜವಾದ ಆಳದ {r} ಭಾಗ ಮಾತ್ರ ಕಾಣುತ್ತದೆ (n₂ ÷ n₁): 2 m ಆಳದ ಕೊಳ ಸುಮಾರು {a} m ಆಳವಾಗಿ ಕಾಣುತ್ತದೆ. ಜಿಗಿಯುವಾಗ ಎಚ್ಚರ!",
  "t4.fibre":"ಆಪ್ಟಿಕಲ್ ಫೈಬರ್‌ನಲ್ಲಿ ಬೆಳಕು ಕ್ರಾಂತಿ ಕೋನಕ್ಕಿಂತ ದೊಡ್ಡ ಕೋನದಲ್ಲಿ ಗೋಡೆಗೆ ತಾಗಿ ಮತ್ತೆ ಮತ್ತೆ ಪ್ರತಿಫಲಿಸುತ್ತದೆ; ಫೋನ್, ಇಂಟರ್ನೆಟ್ ಸಂಕೇತಗಳನ್ನು ಕಿಲೋಮೀಟರ್‌ಗಟ್ಟಲೆ ಒಯ್ಯುತ್ತದೆ.",
  "t4.diamond":"ವಜ್ರದ ಕ್ರಾಂತಿ ಕೋನ ತುಂಬಾ ಚಿಕ್ಕದು (ಸುಮಾರು 24°), ಆದ್ದರಿಂದ ಬೆಳಕು ಹೊರಬರುವ ಮೊದಲು ಒಳಗೆ ಹಲವು ಬಾರಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ: ಅದೇ ಹೊಳಪು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಬೆಳಕು n₁ = {n1} ರಿಂದ n₂ = {n2} ಗೆ θ₁ = {th}° ನಲ್ಲಿ ಹೋಗುತ್ತದೆ. ವಕ್ರೀಭವನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1.tir":"sin θ₂ > 1: ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ, ವಕ್ರೀಭವಿತ ಕಿರಣವಿಲ್ಲ",
  "q2":"ಗಾಳಿಯಿಂದ (n = 1) ಬೆಳಕು {mat} (n = {n}) ಒಳಗೆ ಲಂಬದೊಂದಿಗೆ {th}° ಕೋನದಲ್ಲಿ ಪ್ರವೇಶಿಸುತ್ತದೆ. ವಕ್ರೀಭವನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{mat} (n = {n}) ದಿಂದ ಗಾಳಿಗೆ ಹೋಗುವ ಬೆಳಕಿನ ಕ್ರಾಂತಿ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಈಜುಕೊಳ {d} m ಆಳವಿದೆ. ಮೇಲಿನಿಂದ ನೇರವಾಗಿ ನೋಡಿದರೆ ಎಷ್ಟು ಆಳವಾಗಿ ಕಾಣುತ್ತದೆ? (ನೀರಿನ n = 1.33)",
  "s4a":"ತೋರಿಕೆಯ ಆಳ = ನಿಜವಾದ ಆಳ ÷ n",
  "a4":"ಸುಮಾರು {a} m ಆಳವಾಗಿ ಕಾಣುತ್ತದೆ",
  "und.mat":"{m} (n = {n})",
  "c.tir":"ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ","c.real":"ನಿಜವಾದ ತಳ","c.looks":"ಇಲ್ಲಿ ಕಾಣುತ್ತದೆ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, mat = parse() materials
kw:{
  en:{law:["snell","refraction","refract","refractive index","critical angle","total internal reflection","light ray","ray of light","light from","light goes","apparent depth","bends light"],
    ex:{pencil:["pencil","straw","spoon","looks broken"],pool:["pool","swimming","shallow","apparent depth"],fibre:["fibre","fiber","optical","cladding","internet cable"],diamond:["diamond","sparkle","jewel","gem"]},
    param:{th:["angle"],n1:["index"]},
    mat:{air:[" air"],water:["water"],glass:["glass"],diamond:["diamond"]}},
  es:{law:["snell","refracción","refracta","índice de refracción","ángulo crítico","reflexión total","rayo de luz","la luz pasa","la luz va"],
    ex:{pencil:["lápiz","pajita","cuchara","parece roto"],pool:["piscina","alberca","poco profunda","menos honda"],fibre:["fibra","óptica"],diamond:["diamante","joya"]},
    param:{th:["ángulo"],n1:["índice"]},
    mat:{air:["aire"],water:["agua"],glass:["vidrio","cristal"],diamond:["diamante"]}},
  hi:{law:["स्नेल","अपवर्तन","अपवर्तनांक","क्रांतिक कोण","पूर्ण आंतरिक परावर्तन","प्रकाश की किरण","किरण"],
    ex:{pencil:["पेंसिल","पेन्सिल","चम्मच"],pool:["तरण-ताल","तरणताल","स्विमिंग पूल","पूल","उथला"],fibre:["तंतु","फाइबर","ऑप्टिकल"],diamond:["हीरा","हीरे"]},
    param:{th:["कोण"],n1:["अपवर्तनांक"]},
    mat:{air:["हवा","वायु"],water:["पानी","जल"],glass:["काँच","कांच"],diamond:["हीरा","हीरे"]}},
  te:{law:["స్నెల్","వక్రీభవన","సందిగ్ధ కోణం","సంపూర్ణాంతర పరావర్తనం","కాంతి కిరణం","కిరణం"],
    ex:{pencil:["పెన్సిల్","చెంచా"],pool:["ఈత కొలను","కొలను","స్విమ్మింగ్ పూల్","లోతు తక్కువ"],fibre:["తంతువు","ఫైబర్","ఆప్టికల్"],diamond:["వజ్రం","వజ్ర"]},
    param:{th:["కోణం"],n1:["గుణకం"]},
    mat:{air:["గాలి"],water:["నీరు","నీటి","నీళ్ళ"],glass:["గాజు"],diamond:["వజ్ర"]}},
  ta:{law:["ஸ்நெல்","ஒளி விலகல்","ஒளிவிலகல்","மாறுநிலைக் கோணம்","முழு அக எதிரொளிப்பு","ஒளிக்கதிர்"],
    ex:{pencil:["பென்சில்","கரண்டி"],pool:["நீச்சல் குளம்","குளம்","ஆழம் குறைவ"],fibre:["ஒளி இழை","இழை","ஃபைபர்","உள்ளகம்"],diamond:["வைரம்","வைர"]},
    param:{th:["கோணம்"],n1:["ஒளிவிலகல் எண்"]},
    mat:{air:["காற்று","காற்றில்","காற்றுக்கு"],water:["நீர்","தண்ணீர்","நீரில்"],glass:["கண்ணாடி"],diamond:["வைர"]}},
  kn:{law:["ಸ್ನೆಲ್","ವಕ್ರೀಭವನ","ಕ್ರಾಂತಿ ಕೋನ","ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ","ಬೆಳಕಿನ ಕಿರಣ","ಕಿರಣ"],
    ex:{pencil:["ಪೆನ್ಸಿಲ್","ಚಮಚ"],pool:["ಈಜುಕೊಳ","ಕೊಳ","ಆಳವಿಲ್ಲ"],fibre:["ಫೈಬರ್","ಆಪ್ಟಿಕಲ್","ತಂತು"],diamond:["ವಜ್ರ"]},
    param:{th:["ಕೋನ"],n1:["ಸೂಚ್ಯಂಕ"]},
    mat:{air:["ಗಾಳಿ"],water:["ನೀರು","ನೀರಿನ","ನೀರಿನಿಂದ"],glass:["ಗಾಜು","ಗಾಜಿನ"],diamond:["ವಜ್ರ"]}}
}
});
})(window.TB);
